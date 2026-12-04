import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { firebaseConfig } from './firebaseConfig';
import { authenticateRequest, type DecodedFirebaseToken } from './auth';
import {
  appendSetCookie,
  getAppBaseUrl,
  getFirstHeader,
  readJsonBody,
  sendHtml,
  sendJson,
} from './httpUtils';

interface GithubSession {
  accessToken: string;
  username: string;
  avatarUrl: string;
  connectedAt: string;
}

interface PendingState {
  uid: string;
  expiresAt: number;
}

function getEncryptionKey(): Buffer {
  const fallback = crypto
    .createHmac('sha256', `${firebaseConfig.projectId}:github:${firebaseConfig.apiKey}`)
    .update('cma-github-session-key')
    .digest('hex');
  const secret =
    process.env.GITHUB_TOKEN_SECRET || process.env.SESSION_SECRET || fallback;
  return crypto.createHash('sha256').update(secret).digest();
}

const COOKIE_NAME = 'cma_gh_session';

// Server-side in-memory store keyed by Firebase UID + encrypted cookie persistence
const githubSessions = new Map<string, GithubSession>();
const pendingOAuthStates = new Map<string, PendingState>();

function encryptSession(payload: GithubSession & { uid: string }): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getEncryptionKey(), iv);
  const plaintext = JSON.stringify(payload);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString('base64url');
}

function decryptSession(token: string): (GithubSession & { uid: string }) | null {
  try {
    const raw = Buffer.from(token, 'base64url');
    if (raw.length < 28) return null;
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const data = raw.subarray(28);
    const decipher = crypto.createDecipheriv('aes-256-gcm', getEncryptionKey(), iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
    return JSON.parse(decrypted);
  } catch {
    return null;
  }
}

function parseCookies(req: IncomingMessage): Record<string, string> {
  const header = getFirstHeader(req, 'cookie');
  if (!header) return {};
  const result: Record<string, string> = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      try {
        result[k] = decodeURIComponent(v);
      } catch {
        result[k] = v;
      }
    }
  }
  return result;
}

function getSessionForUser(req: IncomingMessage, user: DecodedFirebaseToken): GithubSession | null {
  const uid = user.uid;
  if (!uid) return null;
  const cached = githubSessions.get(uid);
  if (cached) return cached;

  const cookies = parseCookies(req);
  const rawCookie = cookies[COOKIE_NAME];
  if (rawCookie) {
    const parsed = decryptSession(rawCookie);
    if (parsed && parsed.uid === uid && parsed.accessToken) {
      const session: GithubSession = {
        accessToken: parsed.accessToken,
        username: parsed.username,
        avatarUrl: parsed.avatarUrl,
        connectedAt: parsed.connectedAt,
      };
      githubSessions.set(uid, session);
      return session;
    }
  }
  return null;
}

function setSessionCookie(res: ServerResponse, uid: string, session: GithubSession): void {
  const encoded = encryptSession({ uid, ...session });
  appendSetCookie(
    res,
    `${COOKIE_NAME}=${encodeURIComponent(encoded)}; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=2592000`
  );
}

function clearSessionCookie(res: ServerResponse): void {
  appendSetCookie(
    res,
    `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=0`
  );
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function githubFetchWithHeaders(token: string, urlPath: string, options: RequestInit = {}) {
  const res = await fetch(`https://api.github.com${urlPath}`, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'User-Agent': 'CodeMasterAcademy/1.0',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { message: text };
  }
  if (!res.ok) {
    const msg =
      typeof json === 'object' && json !== null && 'message' in json
        ? String((json as { message: unknown }).message)
        : `GitHub API error (${res.status})`;
    const err = new Error(msg) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return { data: json, headers: res.headers };
}

async function githubFetch(token: string, urlPath: string, options: RequestInit = {}) {
  const { data } = await githubFetchWithHeaders(token, urlPath, options);
  return data;
}

export async function handleGithubRoute(
  method: string,
  pathname: string,
  searchParams: URLSearchParams,
  req: IncomingMessage,
  res: ServerResponse
): Promise<boolean> {
  if (method === 'GET' && pathname === '/api/github/config') {
    const baseUrl = getAppBaseUrl(req);
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    sendJson(res, 200, {
      oauthConfigured: Boolean(clientId && clientSecret),
      callbackUrl: `${baseUrl}/auth/github/callback`,
    });
    return true;
  }

  if (method === 'GET' && pathname === '/api/github/auth-url') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    if (!clientId || !clientSecret) {
      sendJson(res, 400, {
        error:
          'GitHub OAuth credentials (GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET) are not configured on the server yet.',
        callbackUrl: `${getAppBaseUrl(req)}/auth/github/callback`,
      });
      return true;
    }

    const state = crypto.randomBytes(24).toString('hex');
    pendingOAuthStates.set(state, {
      uid: user.uid,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });

    const redirectUri = `${getAppBaseUrl(req)}/auth/github/callback`;
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: 'repo read:user',
      state,
    });

    sendJson(res, 200, {
      url: `https://github.com/login/oauth/authorize?${params.toString()}`,
    });
    return true;
  }

  if (method === 'GET' && pathname === '/auth/github/callback') {
    const code = searchParams.get('code') || '';
    const state = searchParams.get('state') || '';

    const pending = pendingOAuthStates.get(state);
    pendingOAuthStates.delete(state);

    if (!code || !pending || pending.expiresAt < Date.now()) {
      sendHtml(
        res,
        400,
        `<html><body style="font-family:sans-serif;padding:24px;background:#0D1117;color:#F0F6FC;">
          <h3>GitHub Authorization Failed</h3>
          <p>Invalid or expired OAuth state. Please close this window and try again.</p>
        </body></html>`
      );
      return true;
    }

    try {
      const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: `${getAppBaseUrl(req)}/auth/github/callback`,
        }),
      });
      const tokenJson = (await tokenRes.json()) as {
        access_token?: string;
        error_description?: string;
      };
      if (!tokenJson.access_token) {
        throw new Error(tokenJson.error_description || 'Token exchange failed');
      }

      const ghUser = (await githubFetch(tokenJson.access_token, '/user')) as {
        login: string;
        avatar_url: string;
      };

      const session: GithubSession = {
        accessToken: tokenJson.access_token,
        username: ghUser.login,
        avatarUrl: ghUser.avatar_url,
        connectedAt: new Date().toISOString(),
      };
      githubSessions.set(pending.uid, session);
      setSessionCookie(res, pending.uid, session);

      sendHtml(
        res,
        200,
        `<html>
          <body style="font-family:sans-serif;padding:24px;background:#0D1117;color:#F0F6FC;">
            <script>
              if (window.opener) {
                window.opener.postMessage({
                  type: 'GITHUB_OAUTH_SUCCESS',
                  username: ${JSON.stringify(ghUser.login)},
                  avatarUrl: ${JSON.stringify(ghUser.avatar_url)}
                }, window.location.origin);
                window.close();
              } else {
                window.location.href = '/github';
              }
            </script>
            <p>GitHub connected as ${escapeHtml(ghUser.login)}. Closing window...</p>
          </body>
        </html>`
      );
    } catch (error) {
      console.error('GitHub OAuth callback error:', error);
      sendHtml(
        res,
        500,
        `<html><body style="font-family:sans-serif;padding:24px;background:#0D1117;color:#F0F6FC;">
          <h3>GitHub Connection Error</h3>
          <p>Could not complete GitHub authorization. Close this window and retry.</p>
        </body></html>`
      );
    }
    return true;
  }

  if (method === 'POST' && pathname === '/api/github/connect-token') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    const body = await readJsonBody(req);
    const token = typeof body.token === 'string' ? body.token.trim() : '';
    if (!token || token.length < 10) {
      sendJson(res, 400, { error: 'Please provide a valid GitHub Personal Access Token.' });
      return true;
    }

    try {
      const { data, headers } = await githubFetchWithHeaders(token, '/user');
      const ghUser = data as { login: string; avatar_url: string; name?: string | null };
      const scopes = headers.get('x-oauth-scopes') || '';
      const session: GithubSession = {
        accessToken: token,
        username: ghUser.login,
        avatarUrl: ghUser.avatar_url,
        connectedAt: new Date().toISOString(),
      };
      githubSessions.set(user.uid, session);
      setSessionCookie(res, user.uid, session);
      sendJson(res, 200, {
        connected: true,
        username: session.username,
        avatarUrl: session.avatarUrl,
        name: ghUser.name || ghUser.login,
        scopes,
        connectedAt: session.connectedAt,
      });
    } catch (error) {
      sendJson(res, 401, {
        error: error instanceof Error ? error.message : 'GitHub token verification failed.',
      });
    }
    return true;
  }

  if (method === 'POST' && pathname === '/api/github/disconnect') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    githubSessions.delete(user.uid);
    clearSessionCookie(res);
    sendJson(res, 200, { connected: false });
    return true;
  }

  if (method === 'GET' && pathname === '/api/github/status') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 200, { connected: false });
      return true;
    }
    sendJson(res, 200, {
      connected: true,
      username: session.username,
      avatarUrl: session.avatarUrl,
      connectedAt: session.connectedAt,
    });
    return true;
  }

  if (method === 'GET' && pathname === '/api/github/repos') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: 'GitHub account is not connected.' });
      return true;
    }
    try {
      const repos = (await githubFetch(
        session.accessToken,
        '/user/repos?sort=updated&per_page=50'
      )) as Array<{
        id: number;
        name: string;
        full_name: string;
        private: boolean;
        default_branch: string;
        html_url: string;
        description: string | null;
        updated_at: string;
      }>;
      sendJson(res, 200, {
        repos: repos.map((r) => ({
          id: r.id,
          name: r.name,
          fullName: r.full_name,
          isPrivate: r.private,
          defaultBranch: r.default_branch,
          htmlUrl: r.html_url,
          description: r.description || '',
          updatedAt: r.updated_at,
        })),
      });
    } catch (error) {
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : 'Failed to fetch repositories.',
      });
    }
    return true;
  }

  if (method === 'POST' && pathname === '/api/github/repos/create') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: 'GitHub account is not connected.' });
      return true;
    }
    const body = await readJsonBody(req);
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    const isPrivate = Boolean(body.isPrivate);
    if (!name || !/^[a-zA-Z0-9._-]+$/.test(name)) {
      sendJson(res, 400, {
        error: 'Invalid repository name. Use letters, numbers, dots, underscores, or hyphens.',
      });
      return true;
    }
    try {
      const created = (await githubFetch(session.accessToken, '/user/repos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          description,
          private: isPrivate,
          auto_init: true,
        }),
      })) as {
        id: number;
        name: string;
        full_name: string;
        private: boolean;
        default_branch: string;
        html_url: string;
        description: string | null;
      };
      sendJson(res, 200, {
        repo: {
          id: created.id,
          name: created.name,
          fullName: created.full_name,
          isPrivate: created.private,
          defaultBranch: created.default_branch || 'main',
          htmlUrl: created.html_url,
          description: created.description || '',
        },
      });
    } catch (error) {
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : 'Failed to create repository.',
      });
    }
    return true;
  }

  if (method === 'GET' && pathname === '/api/github/branches') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: 'GitHub account is not connected.' });
      return true;
    }
    const repoFullName = (searchParams.get('repo') || '').trim();
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      sendJson(res, 400, { error: 'Invalid repository identifier.' });
      return true;
    }
    try {
      const branches = (await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/branches`
      )) as Array<{ name: string }>;
      sendJson(res, 200, { branches: branches.map((b) => b.name) });
    } catch (error) {
      const status = (error as Error & { status?: number }).status;
      if (status === 404 || status === 409) {
        sendJson(res, 200, { branches: [] });
        return true;
      }
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : 'Failed to load branches.',
      });
    }
    return true;
  }

  if (method === 'GET' && pathname === '/api/github/commits') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: 'GitHub account is not connected.' });
      return true;
    }
    const repoFullName = (searchParams.get('repo') || '').trim();
    const branch = (searchParams.get('branch') || '').trim() || 'main';
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      sendJson(res, 400, { error: 'Invalid repository identifier.' });
      return true;
    }
    try {
      const commits = (await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/commits?sha=${encodeURIComponent(branch)}&per_page=15`
      )) as Array<{
        sha: string;
        commit: { message: string; author: { name: string; date: string } };
        html_url: string;
      }>;
      sendJson(res, 200, {
        commits: commits.map((c) => ({
          sha: c.sha.slice(0, 7),
          fullSha: c.sha,
          message: c.commit.message,
          author: c.commit.author.name,
          date: c.commit.author.date,
          url: c.html_url,
        })),
      });
    } catch (error) {
      const status = (error as Error & { status?: number }).status;
      if (status === 404 || status === 409) {
        sendJson(res, 200, { commits: [] });
        return true;
      }
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : 'Failed to fetch commits.',
      });
    }
    return true;
  }

  if (method === 'POST' && pathname === '/api/github/push') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: 'GitHub account is not connected.' });
      return true;
    }

    const body = await readJsonBody(req);
    const repoFullName = typeof body.repoFullName === 'string' ? body.repoFullName.trim() : '';
    const branch =
      typeof body.branch === 'string' && body.branch.trim() ? body.branch.trim() : 'main';
    const commitMessage =
      typeof body.commitMessage === 'string' && body.commitMessage.trim()
        ? body.commitMessage.trim()
        : 'Sync project from Code Master Academy';
    const files = Array.isArray(body.files)
      ? (body.files as Array<{ path: string; content: string }>).filter(
          (f) => typeof f.path === 'string' && typeof f.content === 'string' && !f.path.includes('..')
        )
      : [];

    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      sendJson(res, 400, { error: 'Invalid repository name.' });
      return true;
    }
    if (files.length === 0) {
      sendJson(res, 400, { error: 'No files to push.' });
      return true;
    }

    try {
      let baseCommitSha: string;
      let baseTreeSha: string;
      try {
        const refData = (await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/git/ref/heads/${encodeURIComponent(branch)}`
        )) as { object: { sha: string } };
        baseCommitSha = refData.object.sha;
        const commitData = (await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/git/commits/${baseCommitSha}`
        )) as { tree: { sha: string } };
        baseTreeSha = commitData.tree.sha;
      } catch {
        const initRes = (await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/contents/README.md`,
          {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: 'Initial commit from Code Master Academy',
              content: Buffer.from(`# ${repoFullName.split('/')[1]}\n`).toString('base64'),
              branch,
            }),
          }
        )) as { commit: { sha: string } };
        baseCommitSha = initRes.commit.sha;
        const commitData = (await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/git/commits/${baseCommitSha}`
        )) as { tree: { sha: string } };
        baseTreeSha = commitData.tree.sha;
      }

      const treeEntries: Array<{ path: string; mode: string; type: string; sha: string }> = [];
      for (const file of files) {
        const cleanPath = file.path.replace(/^\/+/, '');
        const blob = (await githubFetch(session.accessToken, `/repos/${repoFullName}/git/blobs`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: file.content,
            encoding: 'utf-8',
          }),
        })) as { sha: string };
        treeEntries.push({
          path: cleanPath,
          mode: '100644',
          type: 'blob',
          sha: blob.sha,
        });
      }

      const newTree = (await githubFetch(session.accessToken, `/repos/${repoFullName}/git/trees`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base_tree: baseTreeSha,
          tree: treeEntries,
        }),
      })) as { sha: string };

      const newCommit = (await githubFetch(session.accessToken, `/repos/${repoFullName}/git/commits`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: commitMessage,
          tree: newTree.sha,
          parents: [baseCommitSha],
        }),
      })) as { sha: string; html_url: string };

      await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/git/refs/heads/${encodeURIComponent(branch)}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sha: newCommit.sha }),
        }
      );

      sendJson(res, 200, {
        success: true,
        commitSha: newCommit.sha,
        commitUrl: newCommit.html_url,
        filesSynced: treeEntries.length,
        syncedAt: new Date().toISOString(),
      });
    } catch (error) {
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : 'GitHub push failed.',
      });
    }
    return true;
  }

  if (method === 'POST' && pathname === '/api/github/pull') {
    const user = await authenticateRequest(req, res);
    if (!user) return true;

    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: 'GitHub account is not connected.' });
      return true;
    }

    const body = await readJsonBody(req);
    const repoFullName = typeof body.repoFullName === 'string' ? body.repoFullName.trim() : '';
    const branch =
      typeof body.branch === 'string' && body.branch.trim() ? body.branch.trim() : 'main';
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      sendJson(res, 400, { error: 'Invalid repository name.' });
      return true;
    }

    try {
      const treeData = (await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/git/trees/${encodeURIComponent(branch)}?recursive=1`
      )) as {
        tree: Array<{ path: string; type: string; sha: string; size?: number }>;
      };

      const blobs = treeData.tree
        .filter((node) => node.type === 'blob' && (node.size || 0) <= 200_000)
        .slice(0, 40);

      const pulledFiles: Array<{ path: string; content: string }> = [];
      for (const blob of blobs) {
        const blobData = (await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/git/blobs/${blob.sha}`
        )) as { content: string; encoding: string };
        const decoded =
          blobData.encoding === 'base64'
            ? Buffer.from(blobData.content.replace(/\n/g, ''), 'base64').toString('utf8')
            : blobData.content;
        pulledFiles.push({
          path: blob.path,
          content: decoded,
        });
      }

      sendJson(res, 200, {
        success: true,
        files: pulledFiles,
        pulledAt: new Date().toISOString(),
      });
    } catch (error) {
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : 'GitHub pull failed.',
      });
    }
    return true;
  }

  return false;
}
