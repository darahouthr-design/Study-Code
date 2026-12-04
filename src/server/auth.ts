import crypto from 'node:crypto';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth, type Auth, type DecodedIdToken } from 'firebase-admin/auth';
import { getFirestore, FieldValue, type Firestore } from 'firebase-admin/firestore';
import type { Request, Response, NextFunction } from 'express';
import { firebaseConfig } from './firebaseConfig';

function getFirebaseAdminApp() {
  if (!getApps().length) {
    return initializeApp({
      projectId: firebaseConfig.projectId,
    });
  }
  return getApps()[0];
}

export function getAdminAuth(): Auth {
  return getAuth(getFirebaseAdminApp());
}

export function getAdminDb(): Firestore {
  return getFirestore(getFirebaseAdminApp(), firebaseConfig.firestoreDatabaseId);
}

export const BOOTSTRAPPED_ADMIN_EMAIL = 'otpcambodia@gmail.com';

// SHA-256 digest of the default Master Admin access key when ADMIN_ACCESS_KEY is unset in env.
const DEFAULT_ADMIN_KEY_SHA256 =
  '53fc787730462dd4f3f090788a2b61506ca995558b1355a49addcb4c57c3cead';

const FALLBACK_AUTH_SECRET = crypto
  .createHmac('sha256', `${firebaseConfig.projectId}:${firebaseConfig.apiKey}`)
  .update(DEFAULT_ADMIN_KEY_SHA256)
  .digest('hex');

const ADMIN_SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  process.env.SESSION_SECRET ||
  FALLBACK_AUTH_SECRET;

const SESSION_MODE_COOKIE = 'cma_session_mode';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
}

export function verifyMasterAdminKey(candidateKey: string): boolean {
  const trimmed = candidateKey.trim();
  if (!trimmed) return false;
  const candidateDigest = crypto.createHash('sha256').update(trimmed).digest();
  const envKey = (process.env.ADMIN_ACCESS_KEY || '').trim();
  const expectedDigest = envKey
    ? crypto.createHash('sha256').update(envKey).digest()
    : Buffer.from(DEFAULT_ADMIN_KEY_SHA256, 'hex');
  if (candidateDigest.length !== expectedDigest.length) return false;
  return crypto.timingSafeEqual(candidateDigest, expectedDigest);
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac('sha256', ADMIN_SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');
}

export function createAdminUnlockToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      scope: 'master_admin_unlock',
      exp: Date.now() + 12 * 60 * 60 * 1000,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  return `${payload}.${signPayload(payload)}`;
}

export function verifyAdminUnlockToken(token: string | undefined): boolean {
  if (!token || typeof token !== 'string' || !token.includes('.')) return false;
  const [payloadB64, sig] = token.split('.');
  if (!payloadB64 || !sig) return false;
  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    return parsed.scope === 'master_admin_unlock' && Number(parsed.exp) > Date.now();
  } catch {
    return false;
  }
}

export function createAdminSessionToken(uid: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      scope: 'master_admin_session',
      uid,
      exp: Date.now() + 12 * 60 * 60 * 1000,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  return `${payload}.${signPayload(payload)}`;
}

export function verifyAdminSessionToken(token: string | undefined, expectedUid: string): boolean {
  if (!token || typeof token !== 'string' || !token.includes('.')) return false;
  const [payloadB64, sig] = token.split('.');
  if (!payloadB64 || !sig) return false;
  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    return (
      parsed.scope === 'master_admin_session' &&
      parsed.uid === expectedUid &&
      Number(parsed.exp) > Date.now()
    );
  } catch {
    return false;
  }
}

export function createSessionModeCookieValue(mode: 'student' | 'admin', uid: string): string {
  const payload = Buffer.from(
    JSON.stringify({ mode, uid, exp: Date.now() + 12 * 60 * 60 * 1000 })
  ).toString('base64url');
  return `${payload}.${signPayload(payload)}`;
}

export function readSessionModeFromCookies(
  cookieHeader: string | undefined,
  expectedUid: string
): 'student' | 'admin' | null {
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(';').map((c) => c.trim());
  const entry = cookies.find((c) => c.startsWith(`${SESSION_MODE_COOKIE}=`));
  if (!entry) return null;
  const raw = decodeURIComponent(entry.slice(SESSION_MODE_COOKIE.length + 1));
  if (!raw.includes('.')) return null;
  const [payloadB64, sig] = raw.split('.');
  if (!payloadB64 || !sig) return null;
  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (parsed.uid !== expectedUid || Number(parsed.exp) <= Date.now()) return null;
    return parsed.mode === 'admin' ? 'admin' : parsed.mode === 'student' ? 'student' : null;
  } catch {
    return null;
  }
}

export function setSessionModeCookie(res: Response, mode: 'student' | 'admin', uid: string) {
  const value = encodeURIComponent(createSessionModeCookieValue(mode, uid));
  const maxAgeSec = 12 * 60 * 60;
  res.append(
    'Set-Cookie',
    `${SESSION_MODE_COOKIE}=${value}; Path=/; Max-Age=${maxAgeSec}; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}

export function clearSessionModeCookie(res: Response) {
  res.append(
    'Set-Cookie',
    `${SESSION_MODE_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}

export async function provisionAdminRecord(uid: string, email: string) {
  try {
    const db = getAdminDb();
    await db.collection('admins').doc(uid).set(
      {
        uid,
        email,
        grantedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
    await db.collection('users').doc(uid).set(
      {
        uid,
        role: 'admin',
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    // Serverless or preview containers may not have Firestore Admin IAM; client SDK & signed server tokens remain active.
    console.warn('Non-fatal adminDb provisioning skip:', err instanceof Error ? err.message : err);
  }
}

export async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required. Missing Bearer token.' });
    return;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    res.status(401).json({ error: 'Authentication required. Empty token.' });
    return;
  }

  try {
    const decoded = await getAdminAuth().verifyIdToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    console.error('Firebase ID token verification failed:', error);
    res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}

export async function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (!req.user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const isVerified = req.user.email_verified === true;
  if (!isVerified) {
    res.status(403).json({ error: 'Verified email required for Master Admin access.' });
    return;
  }

  const cookieMode = readSessionModeFromCookies(req.headers.cookie, req.user.uid);
  const unlockHeader = typeof req.headers['x-admin-unlock'] === 'string'
    ? req.headers['x-admin-unlock']
    : undefined;
  const sessionHeader = typeof req.headers['x-admin-session'] === 'string'
    ? req.headers['x-admin-session']
    : undefined;

  const hasUnlockToken = verifyAdminUnlockToken(unlockHeader);
  const hasSessionToken = verifyAdminSessionToken(sessionHeader, req.user.uid);

  if (cookieMode === 'student' && !hasUnlockToken && !hasSessionToken) {
    res.status(403).json({ error: 'Session is in Student mode. Sign in via Master Admin with key.' });
    return;
  }

  if (hasUnlockToken || hasSessionToken || cookieMode === 'admin') {
    next();
    return;
  }

  res.status(403).json({ error: 'Master Admin privileges and active key verification required.' });
}
