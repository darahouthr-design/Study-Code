import express, { type Express } from 'express';
import dotenv from 'dotenv';
import {
  clearSessionModeCookie,
  createAdminSessionToken,
  createAdminUnlockToken,
  provisionAdminRecord,
  requireAdmin,
  requireAuth,
  setSessionModeCookie,
  verifyAdminUnlockToken,
  verifyMasterAdminKey,
  type AuthRequest,
} from './auth';
import { registerGithubRoutes } from './github';

dotenv.config();

function hasValidSameOriginOrHeader(req: express.Request): boolean {
  if (req.headers['x-requested-with'] === 'XMLHttpRequest') return true;
  const origin = req.headers.origin;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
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

export function registerApiRoutes(app: Express): void {
  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  // Verify Master Admin entry key on the server (never exposed in client bundle)
  app.post('/api/auth/verify-admin-key', (req, res) => {
    const key = typeof req.body?.key === 'string' ? req.body.key : '';
    if (!verifyMasterAdminKey(key)) {
      res.status(403).json({ error: 'Invalid Master Admin access key.' });
      return;
    }
    const adminKeyToken = createAdminUnlockToken();
    res.json({ unlocked: true, adminKeyToken });
  });

  // Explicitly lock session to Student-only mode
  app.post('/api/auth/student-session', requireAuth, (req: AuthRequest, res) => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    setSessionModeCookie(res, 'student', req.user.uid);
    res.json({ mode: 'student', uid: req.user.uid });
  });

  // Activate Master Admin session after Firebase Auth + verified adminKeyToken
  app.post('/api/auth/activate-admin-session', requireAuth, async (req: AuthRequest, res) => {
    if (!req.user || req.user.email_verified !== true) {
      res.status(403).json({ error: 'Verified Firebase account required.' });
      return;
    }
    const adminKeyToken =
      typeof req.body?.adminKeyToken === 'string'
        ? req.body.adminKeyToken
        : typeof req.headers['x-admin-unlock'] === 'string'
        ? req.headers['x-admin-unlock']
        : '';

    if (!verifyAdminUnlockToken(adminKeyToken)) {
      res.status(403).json({ error: 'Valid Master Admin key verification required.' });
      return;
    }

    await provisionAdminRecord(req.user.uid, req.user.email || '');
    setSessionModeCookie(res, 'admin', req.user.uid);
    const adminSessionToken = createAdminSessionToken(req.user.uid);
    res.json({
      authorized: true,
      mode: 'admin',
      adminSessionToken,
      uid: req.user.uid,
      email: req.user.email,
    });
  });

  // Clear session mode cookie on logout
  app.post('/api/auth/logout', (req, res) => {
    if (!hasValidSameOriginOrHeader(req)) {
      res.status(403).json({ error: 'Invalid request origin.' });
      return;
    }
    clearSessionModeCookie(res);
    res.json({ ok: true });
  });

  // Isolated server-side code execution (Python, JS, TS, C, C++)
  app.post('/api/execute', async (req: AuthRequest, res) => {
    const clientKey = req.ip || 'anonymous';
    if (!checkExecRateLimit(clientKey)) {
      res.status(429).json({ error: 'Execution rate limit reached. Please wait a few seconds.' });
      return;
    }

    const language = typeof req.body?.language === 'string' ? req.body.language : '';
    const code = typeof req.body?.code === 'string' ? req.body.code : '';
    const stdin = typeof req.body?.stdin === 'string' ? req.body.stdin : undefined;
    const timeoutMs = typeof req.body?.timeoutMs === 'number' ? req.body.timeoutMs : 3000;

    if (!language || !code.trim()) {
      res.status(400).json({ error: 'Both language and non-empty code are required.' });
      return;
    }

    try {
      const { executeSandboxedCode } = await import('./executor');
      const result = await executeSandboxedCode({ language, code, stdin, timeoutMs });
      res.json(result);
    } catch (error) {
      res.status(400).json({
        error: error instanceof Error ? error.message : 'Code execution failed.',
      });
    }
  });

  // Server-side Master Admin verification endpoint
  app.get('/api/admin/verify', requireAuth, requireAdmin, (req: AuthRequest, res) => {
    res.json({
      authorized: true,
      email: req.user?.email,
      uid: req.user?.uid,
    });
  });

  // GitHub OAuth & Repository Sync routes
  registerGithubRoutes(app);
}

export function createApiApp(): Express {
  const app = express();
  app.set('trust proxy', 1);

  // If serverless runtime already parsed req.body before Express runs, prevent body-parser from re-reading stream
  app.use((req, _res, next) => {
    if (typeof req.body === 'string') {
      try {
        req.body = req.body.trim() ? JSON.parse(req.body) : {};
      } catch {
        // Leave non-JSON string intact
      }
      (req as express.Request & { _body?: boolean })._body = true;
    } else if (req.body !== undefined) {
      (req as express.Request & { _body?: boolean })._body = true;
    }
    next();
  });

  app.use(express.json({ limit: '5mb' }));

  // Normalize Vercel rewrite query (?__path=/auth/verify-admin-key) back to /api/* path
  app.use((req, _res, next) => {
    const rawParam = req.query?.__path;
    const rawPath = Array.isArray(rawParam) ? rawParam.join('/') : rawParam;
    if (typeof rawPath === 'string' && rawPath.length > 0) {
      const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
      const params = new URLSearchParams();
      for (const [k, v] of Object.entries(req.query)) {
        if (k === '__path') continue;
        if (Array.isArray(v)) {
          for (const item of v) params.append(k, String(item));
        } else if (v !== undefined) {
          params.append(k, String(v));
        }
      }
      const qs = params.toString();
      req.url = `/api${normalized}${qs ? `?${qs}` : ''}`;
    }
    next();
  });

  registerApiRoutes(app);

  // Ensure unexpected server errors return structured JSON instead of crashing the invocation
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Unhandled API error:', err);
    if (res.headersSent) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Internal server error.',
    });
  });

  return app;
}
