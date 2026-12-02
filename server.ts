import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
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
} from './src/server/auth.ts';
import { executeSandboxedCode } from './src/server/executor.ts';
import { registerGithubRoutes } from './src/server/github.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('trust proxy', 1);
app.use(express.json({ limit: '5mb' }));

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

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Code Master Academy server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
