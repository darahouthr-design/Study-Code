import crypto from 'node:crypto';
import type { Express, Request, Response } from 'express';
import firebaseConfig from '../../firebase-applet-config.json';
import { requireAuth, type AuthRequest } from './auth.ts';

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

const FALLBACK_GH_SECRET = crypto
  .createHmac('sha256', `${firebaseConfig.projectId}:github:${firebaseConfig.apiKey}`)
  .update('cma-github-session-key')
  .digest('hex');

const SESSION_SECRET =
  process.env.GITHUB_TOKEN_SECRET ||
  process.env.SESSION_SECRET ||
  FALLBACK_GH_SECRET;
const ENCRYPTION_KEY = crypto.createHash('sha256').update(SESSION_SECRET).digest();
const COOKIE_NAME = 'cma_gh_session';

// Server-side in-memory store keyed by Firebase UID + encrypted cookie persistence
const githubSessions = new Map<string, GithubSession>();
const pendingOAuthStates = new Map<string, PendingState>();

function encryptSession(payload: GithubSession & { uid: string }): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', ENCRYPTION_KEY, iv);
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
    const decipher = crypto.createDecipheriv('aes-256-gcm', ENCRYPTION_KEY, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
    return JSON.parse(decrypted);
  } catch {
    return null;
  }
}

function parseCookies(req: Request): Record<string, string> {
  const header = req.headers.cookie;
  if (!header) return {};
  const result: Record<string, string> = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      result[k] = decodeURIComponent(v);
    }
  }
  return result;
}

function getSessionForUser(req: AuthRequest): GithubSession | null {
  const uid = req.user?.uid;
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

function setSessionCookie(res: Response, uid: string, session: GithubSession) {
  const encoded = encryptSession({ uid, ...session });
  res.append(
    'Set-Cookie',
    `${COOKIE_NAME}=${encodeURIComponent(encoded)}; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=2592000`
  );
}

function clearSessionCookie(res: Response) {
  res.append(
    'Set-Cookie',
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

function getAppBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string) || req.headers.host || 'localhost:3000';
  return `${proto}://${host}`;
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

export function registerGithubRoutes(app: Express) {
  // Configuration status (safe metadata only)
  app.get('/api/github/config', (req, res) => {
    const baseUrl = getAppBaseUrl(req);
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    res.json({
      oauthConfigured: Boolean(clientId && clientSecret),
      callbackUrl: `${baseUrl}/auth/github/callback`,
    });
  });

  // Step 1-2: Return GitHub OAuth URL for popup window
  app.get('/api/github/auth-url', requireAuth, (req: AuthRequest, res) => {
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    if (!clientId || !clientSecret) {
      res.status(400).json({
        error: 'GitHub OAuth credentials (GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET) are not configured on the server yet.',
        callbackUrl: `${getAppBaseUrl(req)}/auth/github/callback`,
      });
      return;
    }

    const state = crypto.randomBytes(24).toString('hex');
    pendingOAuthStates.set(state, {
      uid: req.user!.uid,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });

    const redirectUri = `${getAppBaseUrl(req)}/auth/github/callback`;
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: 'repo read:user',
      state,
    });

    res.json({
      url: `https://github.com/login/oauth/authorize?${params.toString()}`,
    });
  });

  // Step 3-4: OAuth Callback Handler (handles trailing slash too)
  const callbackHandler = async (req: Request, res: Response) => {
    const code = typeof req.query.code === 'string' ? req.query.code : '';
    const state = typeof req.query.state === 'string' ? req.query.state : '';

    const pending = pendingOAuthStates.get(state);
    pendingOAuthStates.delete(state);

    if (!code || !pending || pending.expiresAt < Date.now()) {
      res.status(400).send(`
        <html><body style="font-family:sans-serif;padding:24px;background:#0D1117;color:#F0F6FC;">
          <h3>GitHub Authorization Failed</h3>
          <p>Invalid or expired OAuth state. Please close this window and try again.</p>
        </body></html>
      `);
      return;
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
      const tokenJson = (await tokenRes.json()) as { access_token?: string; error_description?: string };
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

      res.send(`
        <html>
          <body style="font-family:sans-serif;padding:24px;background:#0D1117;color:#F0F6FC;">
            <script>
              if (window.opener) {
                window.opener.postMessage({
                  type: 'GITHUB_OAUTH_SUCCESS',
                  username: ${JSON.stringify(ghUser.login)},
                  avatarUrl: ${JSON.stringify(ghUser.avatar_url)}
                }, '*');
                window.close();
              } else {
                window.location.href = '/github';
              }
            </script>
            <p>GitHub connected as ${escapeHtml(ghUser.login)}. Closing window...</p>
          </body>
        </html>
      `);
    } catch (error) {
      console.error('GitHub OAuth callback error:', error);
      res.status(500).send(`
        <html><body style="font-family:sans-serif;padding:24px;background:#0D1117;color:#F0F6FC;">
          <h3>GitHub Connection Error</h3>
          <p>Could not complete GitHub authorization. Close this window and retry.</p>
        </body></html>
      `);
    }
  };

  app.get(['/auth/github/callback', '/auth/github/callback/'], callbackHandler);

  // Connect via Personal Access Token (server-side verified & encrypted; token never returned)
  app.post('/api/github/connect-token', requireAuth, async (req: AuthRequest, res) => {
    const token = typeof req.body?.token === 'string' ? req.body.token.trim() : '';
    if (!token || token.length < 10) {
      res.status(400).json({ error: 'Please provide a valid GitHub Personal Access Token.' });
      return;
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
      githubSessions.set(req.user!.uid, session);
      setSessionCookie(res, req.user!.uid, session);
      res.json({
        connected: true,
        username: session.username,
        avatarUrl: session.avatarUrl,
        name: ghUser.name || ghUser.login,
        scopes,
        connectedAt: session.connectedAt,
      });
    } catch (error) {
      res.status(401).json({
        error: error instanceof Error ? error.message : 'GitHub token verification failed.',
      });
    }
  });

  app.post('/api/github/disconnect', requireAuth, (req: AuthRequest, res) => {
    githubSessions.delete(req.user!.uid);
    clearSessionCookie(res);
    res.json({ connected: false });
  });

  app.get('/api/github/status', requireAuth, (req: AuthRequest, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.json({ connected: false });
      return;
    }
    res.json({
      connected: true,
      username: session.username,
      avatarUrl: session.avatarUrl,
      connectedAt: session.connectedAt,
    });
  });

  app.get('/api/github/repos', requireAuth, async (req: AuthRequest, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: 'GitHub account is not connected.' });
      return;
    }
    try {
      const repos = (await githubFetch(session.accessToken, '/user/repos?sort=updated&per_page=50')) as Array<{
        id: number;
        name: string;
        full_name: string;
        private: boolean;
        default_branch: string;
        html_url: string;
        description: string | null;
        updated_at: string;
      }>;
      res.json({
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
      res.status(502).json({ error: error instanceof Error ? error.message : 'Failed to fetch repositories.' });
    }
  });

  app.post('/api/github/repos/create', requireAuth, async (req: AuthRequest, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: 'GitHub account is not connected.' });
      return;
    }
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const description = typeof req.body?.description === 'string' ? req.body.description.trim() : '';
    const isPrivate = Boolean(req.body?.isPrivate);
    if (!name || !/^[a-zA-Z0-9._-]+$/.test(name)) {
      res.status(400).json({ error: 'Invalid repository name. Use letters, numbers, dots, underscores, or hyphens.' });
      return;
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
      res.json({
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
      res.status(502).json({ error: error instanceof Error ? error.message : 'Failed to create repository.' });
    }
  });

  app.get('/api/github/branches', requireAuth, async (req: AuthRequest, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: 'GitHub account is not connected.' });
      return;
    }
    const repoFullName = typeof req.query.repo === 'string' ? req.query.repo.trim() : '';
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      res.status(400).json({ error: 'Invalid repository identifier.' });
      return;
    }
    try {
      const branches = (await githubFetch(session.accessToken, `/repos/${repoFullName}/branches`)) as Array<{
        name: string;
      }>;
      res.json({ branches: branches.map((b) => b.name) });
    } catch (error) {
      const status = (error as Error & { status?: number }).status;
      if (status === 404 || status === 409) {
        res.json({ branches: [] });
        return;
      }
      res.status(502).json({ error: error instanceof Error ? error.message : 'Failed to load branches.' });
    }
  });

  app.get('/api/github/commits', requireAuth, async (req: AuthRequest, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: 'GitHub account is not connected.' });
      return;
    }
    const repoFullName = typeof req.query.repo === 'string' ? req.query.repo.trim() : '';
    const branch = typeof req.query.branch === 'string' ? req.query.branch.trim() : 'main';
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      res.status(400).json({ error: 'Invalid repository identifier.' });
      return;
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
      res.json({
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
        res.json({ commits: [] });
        return;
      }
      res.status(502).json({ error: error instanceof Error ? error.message : 'Failed to fetch commits.' });
    }
  });

  // Push project files to GitHub using Git Data API for atomic multi-file commits
  app.post('/api/github/push', requireAuth, async (req: AuthRequest, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: 'GitHub account is not connected.' });
      return;
    }

    const repoFullName = typeof req.body?.repoFullName === 'string' ? req.body.repoFullName.trim() : '';
    const branch = typeof req.body?.branch === 'string' && req.body.branch.trim() ? req.body.branch.trim() : 'main';
    const commitMessage =
      typeof req.body?.commitMessage === 'string' && req.body.commitMessage.trim()
        ? req.body.commitMessage.trim()
        : 'Sync project from Code Master Academy';
    const files = Array.isArray(req.body?.files)
      ? (req.body.files as Array<{ path: string; content: string }>).filter(
          (f) => typeof f.path === 'string' && typeof f.content === 'string' && !f.path.includes('..')
        )
      : [];

    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      res.status(400).json({ error: 'Invalid repository name.' });
      return;
    }
    if (files.length === 0) {
      res.status(400).json({ error: 'No files to push.' });
      return;
    }

    try {
      // Ensure repo has an initial commit if empty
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
        // Initialize empty repo with README.md
        const initRes = (await githubFetch(session.accessToken, `/repos/${repoFullName}/contents/README.md`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: 'Initial commit from Code Master Academy',
            content: Buffer.from(`# ${repoFullName.split('/')[1]}\n`).toString('base64'),
            branch,
          }),
        })) as { commit: { sha: string } };
        baseCommitSha = initRes.commit.sha;
        const commitData = (await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/git/commits/${baseCommitSha}`
        )) as { tree: { sha: string } };
        baseTreeSha = commitData.tree.sha;
      }

      // Create blobs for each file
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

      res.json({
        success: true,
        commitSha: newCommit.sha,
        commitUrl: newCommit.html_url,
        filesSynced: treeEntries.length,
        syncedAt: new Date().toISOString(),
      });
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'GitHub push failed.',
      });
    }
  });

  // Pull files from GitHub repository
  app.post('/api/github/pull', requireAuth, async (req: AuthRequest, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: 'GitHub account is not connected.' });
      return;
    }

    const repoFullName = typeof req.body?.repoFullName === 'string' ? req.body.repoFullName.trim() : '';
    const branch = typeof req.body?.branch === 'string' && req.body.branch.trim() ? req.body.branch.trim() : 'main';
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      res.status(400).json({ error: 'Invalid repository name.' });
      return;
    }

    try {
      const treeData = (await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/git/trees/${encodeURIComponent(branch)}?recursive=1`
      )) as {
        tree: Array<{ path: string; type: string; sha: string; size?: number }>;
      };

      const blobs = treeData.tree.filter(
        (node) => node.type === 'blob' && (node.size || 0) <= 200_000
      ).slice(0, 40);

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

      res.json({
        success: true,
        files: pulledFiles,
        pulledAt: new Date().toISOString(),
      });
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'GitHub pull failed.',
      });
    }
  });
}
