import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  authenticateRequest,
  authorizeAdminRequest,
  clearSessionModeCookie,
  createAdminSessionToken,
  createAdminUnlockToken,
  provisionAdminRecord,
  setSessionModeCookie,
  verifyAdminUnlockToken,
  verifyMasterAdminKey,
} from './auth';
import { handleGithubRoute } from './github';
import {
  HttpRequestError,
  getClientIp,
  getFirstHeader,
  readJsonBody,
  resolveApiRequestUrl,
  sendJson,
} from './httpUtils';

function hasValidSameOriginOrHeader(req: IncomingMessage): boolean {
  if (getFirstHeader(req, 'x-requested-with') === 'XMLHttpRequest') return true;
  const origin = getFirstHeader(req, 'origin');
  const host = getFirstHeader(req, 'x-forwarded-host') || getFirstHeader(req, 'host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === String(host);
  } catch {
    return false;
  }
}

// Simple per-user / per-IP rate limiter for code execution
const execRateMap = new Map<string, { count: number; resetAt: number }>();
function checkExecRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = execRateMap.get(key);
  if (!entry || entry.resetAt < now) {
    execRateMap.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 40) return false;
  entry.count += 1;
  return true;
}

export async function handleApiRequest(
  req: IncomingMessage,
  res: ServerResponse
): Promise<boolean> {
  const method = (req.method || 'GET').toUpperCase();
  const { pathname, searchParams } = resolveApiRequestUrl(req);

  const isApiOrOAuthRoute =
    pathname === '/api' ||
    pathname.startsWith('/api/') ||
    pathname === '/auth/github/callback';

  if (!isApiOrOAuthRoute) {
    return false;
  }

  try {
    if (method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, { ok: true, timestamp: new Date().toISOString() });
      return true;
    }

    // Verify Master Admin entry key on the server (never exposed in client bundle)
    if (method === 'POST' && pathname === '/api/auth/verify-admin-key') {
      const body = await readJsonBody(req);
      const key = typeof body.key === 'string' ? body.key : '';
      if (!verifyMasterAdminKey(key)) {
        sendJson(res, 403, { error: 'Invalid Master Admin access key.' });
        return true;
      }
      const adminKeyToken = createAdminUnlockToken();
      sendJson(res, 200, { unlocked: true, adminKeyToken });
      return true;
    }

    // Explicitly lock session to Student-only mode
    if (method === 'POST' && pathname === '/api/auth/student-session') {
      const user = await authenticateRequest(req, res);
      if (!user) return true;
      setSessionModeCookie(res, 'student', user.uid);
      sendJson(res, 200, { mode: 'student', uid: user.uid });
      return true;
    }

    // Activate Master Admin session after Firebase Auth + verified adminKeyToken
    if (method === 'POST' && pathname === '/api/auth/activate-admin-session') {
      const user = await authenticateRequest(req, res);
      if (!user) return true;
      if (user.email_verified !== true) {
        sendJson(res, 403, { error: 'Verified Firebase account required.' });
        return true;
      }

      const body = await readJsonBody(req);
      const headerUnlock = getFirstHeader(req, 'x-admin-unlock');
      const adminKeyToken =
        typeof body.adminKeyToken === 'string' ? body.adminKeyToken : headerUnlock;

      if (!verifyAdminUnlockToken(adminKeyToken)) {
        sendJson(res, 403, { error: 'Valid Master Admin key verification required.' });
        return true;
      }

      await provisionAdminRecord(user.uid, user.email || '');
      setSessionModeCookie(res, 'admin', user.uid);
      const adminSessionToken = createAdminSessionToken(user.uid);
      sendJson(res, 200, {
        authorized: true,
        mode: 'admin',
        adminSessionToken,
        uid: user.uid,
        email: user.email,
      });
      return true;
    }

    // Clear session mode cookie on logout
    if (method === 'POST' && pathname === '/api/auth/logout') {
      if (!hasValidSameOriginOrHeader(req)) {
        sendJson(res, 403, { error: 'Invalid request origin.' });
        return true;
      }
      clearSessionModeCookie(res);
      sendJson(res, 200, { ok: true });
      return true;
    }

    // Isolated server-side code execution (Python, JS, TS, C, C++)
    if (method === 'POST' && pathname === '/api/execute') {
      const clientKey = getClientIp(req);
      if (!checkExecRateLimit(clientKey)) {
        sendJson(res, 429, {
          error: 'Execution rate limit reached. Please wait a few seconds.',
        });
        return true;
      }

      const body = await readJsonBody(req);
      const language = typeof body.language === 'string' ? body.language : '';
      const code = typeof body.code === 'string' ? body.code : '';
      const stdin = typeof body.stdin === 'string' ? body.stdin : undefined;
      const timeoutMs = typeof body.timeoutMs === 'number' ? body.timeoutMs : 3000;
      const rawFiles =
        body.files && typeof body.files === 'object' && !Array.isArray(body.files)
          ? (body.files as Record<string, unknown>)
          : undefined;
      const files: Record<string, string> | undefined = rawFiles
        ? Object.fromEntries(
            Object.entries(rawFiles)
              .filter(([k, v]) => typeof k === 'string' && typeof v === 'string')
              .slice(0, 30)
              .map(([k, v]) => [k, (v as string).slice(0, 50_000)])
          )
        : undefined;

      if (!language || !code.trim()) {
        sendJson(res, 400, { error: 'Both language and non-empty code are required.' });
        return true;
      }

      try {
        const { executeSandboxedCode } = await import('./executor');
        const result = await executeSandboxedCode({ language, code, stdin, timeoutMs, files });
        sendJson(res, 200, result);
      } catch (error) {
        sendJson(res, 400, {
          error: error instanceof Error ? error.message : 'Code execution failed.',
        });
      }
      return true;
    }

    // Server-side Master Admin verification endpoint
    if (method === 'GET' && pathname === '/api/admin/verify') {
      const user = await authenticateRequest(req, res);
      if (!user) return true;
      if (!authorizeAdminRequest(req, res, user)) return true;

      sendJson(res, 200, {
        authorized: true,
        email: user.email,
        uid: user.uid,
      });
      return true;
    }

    const handledByGithub = await handleGithubRoute(method, pathname, searchParams, req, res);
    if (handledByGithub) return true;

    sendJson(res, 404, { error: `API route not found: ${pathname}` });
    return true;
  } catch (error) {
    if (error instanceof HttpRequestError) {
      sendJson(res, error.status, { error: error.message });
      return true;
    }
    console.error('Unhandled API error:', error);
    sendJson(res, 500, {
      error: error instanceof Error ? error.message : 'Internal server error.',
    });
    return true;
  }
}
