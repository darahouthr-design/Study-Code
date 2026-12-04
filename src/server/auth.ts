import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { firebaseConfig } from './firebaseConfig';
import { appendSetCookie, getFirstHeader, sendJson } from './httpUtils';

export interface DecodedFirebaseToken {
  uid: string;
  email?: string;
  email_verified?: boolean;
  [key: string]: unknown;
}

export const BOOTSTRAPPED_ADMIN_EMAIL = 'otpcambodia@gmail.com';

// SHA-256 digest of the default Master Admin access key when ADMIN_ACCESS_KEY is unset in env.
const DEFAULT_ADMIN_KEY_SHA256 =
  '53fc787730462dd4f3f090788a2b61506ca995558b1355a49addcb4c57c3cead';

function getAdminSessionSecret(): string {
  if (process.env.ADMIN_SESSION_SECRET) return process.env.ADMIN_SESSION_SECRET;
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  return crypto
    .createHmac('sha256', `${firebaseConfig.projectId}:${firebaseConfig.apiKey}`)
    .update(DEFAULT_ADMIN_KEY_SHA256)
    .digest('hex');
}

const SESSION_MODE_COOKIE = 'cma_session_mode';

// Cached Google public certificates for zero-dependency Firebase JWT fallback
const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
let cachedCerts: { certs: Record<string, string>; expiresAt: number } | null = null;

async function fetchGooglePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  if (!forceRefresh && cachedCerts && cachedCerts.expiresAt > Date.now()) {
    return cachedCerts.certs;
  }

  const res = await fetch(FIREBASE_CERTS_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch Firebase public keys (${res.status})`);
  }

  const certs = (await res.json()) as Record<string, string>;
  const cacheControl = res.headers.get('cache-control') || '';
  const match = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = match ? Number(match[1]) : 3600;
  cachedCerts = {
    certs,
    expiresAt: Date.now() + Math.max(60, maxAgeSec) * 1000,
  };
  return certs;
}

async function verifyFirebaseJwtWithGoogleCerts(token: string): Promise<DecodedFirebaseToken> {
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed JWT.');
  }
  const [headerB64, payloadB64, sigB64] = parts;
  if (!headerB64 || !payloadB64 || !sigB64) {
    throw new Error('Incomplete JWT.');
  }

  const header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf8')) as {
    alg?: string;
    kid?: string;
  };
  if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid) {
    throw new Error('Unsupported JWT algorithm or missing key ID.');
  }

  let certs = await fetchGooglePublicCerts(false);
  let pem = certs[header.kid];
  if (!pem) {
    certs = await fetchGooglePublicCerts(true);
    pem = certs[header.kid];
  }
  if (!pem) {
    throw new Error('Signing certificate not found for Firebase token.');
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const signature = Buffer.from(sigB64, 'base64url');
  if (!verifier.verify(pem, signature)) {
    throw new Error('Invalid Firebase token signature.');
  }

  const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as Record<
    string,
    unknown
  >;
  const nowSec = Math.floor(Date.now() / 1000);
  const projectId = firebaseConfig.projectId;
  const expectedIssuer = `https://securetoken.google.com/${projectId}`;

  if (payload.aud !== projectId) {
    throw new Error('Firebase token audience mismatch.');
  }
  if (payload.iss !== expectedIssuer) {
    throw new Error('Firebase token issuer mismatch.');
  }
  if (typeof payload.sub !== 'string' || payload.sub.length === 0 || payload.sub.length > 128) {
    throw new Error('Invalid Firebase token subject.');
  }
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
    throw new Error('Firebase token expired.');
  }
  if (typeof payload.iat !== 'number' || payload.iat > nowSec + 300) {
    throw new Error('Firebase token issued in the future.');
  }
  if (typeof payload.auth_time === 'number' && payload.auth_time > nowSec + 300) {
    throw new Error('Firebase auth_time is in the future.');
  }

  return {
    ...payload,
    uid: payload.sub,
    email: typeof payload.email === 'string' ? payload.email : undefined,
    email_verified: payload.email_verified === true,
  };
}

async function getFirebaseAdminApp() {
  const { getApps, initializeApp } = await import('firebase-admin/app');
  if (!getApps().length) {
    return initializeApp({
      projectId: firebaseConfig.projectId,
    });
  }
  return getApps()[0];
}

export async function verifyFirebaseIdToken(token: string): Promise<DecodedFirebaseToken> {
  let adminAuthModule: typeof import('firebase-admin/auth') | null = null;
  let adminApp: Awaited<ReturnType<typeof getFirebaseAdminApp>> | null = null;

  try {
    adminApp = await getFirebaseAdminApp();
    adminAuthModule = await import('firebase-admin/auth');
  } catch (sdkLoadError) {
    console.warn(
      'firebase-admin SDK unavailable in this runtime, using pure crypto JWT verification:',
      sdkLoadError instanceof Error ? sdkLoadError.message : sdkLoadError
    );
    return verifyFirebaseJwtWithGoogleCerts(token);
  }

  const decoded = await adminAuthModule.getAuth(adminApp).verifyIdToken(token);
  return decoded as unknown as DecodedFirebaseToken;
}

export async function provisionAdminRecord(uid: string, email: string): Promise<void> {
  try {
    const app = await getFirebaseAdminApp();
    const { getFirestore, FieldValue } = await import('firebase-admin/firestore');
    const db =
      firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)'
        ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
        : getFirestore(app);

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
    // Serverless or Starter-Tier containers may not have Firestore Admin IAM; client SDK & signed server tokens remain active.
    console.warn('Non-fatal adminDb provisioning skip:', err instanceof Error ? err.message : err);
  }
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
    .createHmac('sha256', getAdminSessionSecret())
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

export function setSessionModeCookie(res: ServerResponse, mode: 'student' | 'admin', uid: string): void {
  const value = encodeURIComponent(createSessionModeCookieValue(mode, uid));
  const maxAgeSec = 12 * 60 * 60;
  appendSetCookie(
    res,
    `${SESSION_MODE_COOKIE}=${value}; Path=/; Max-Age=${maxAgeSec}; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}

export function clearSessionModeCookie(res: ServerResponse): void {
  appendSetCookie(
    res,
    `${SESSION_MODE_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}

export async function authenticateRequest(
  req: IncomingMessage,
  res: ServerResponse
): Promise<DecodedFirebaseToken | null> {
  const authHeader = getFirstHeader(req, 'authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    sendJson(res, 401, { error: 'Authentication required. Missing Bearer token.' });
    return null;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    sendJson(res, 401, { error: 'Authentication required. Empty token.' });
    return null;
  }

  try {
    return await verifyFirebaseIdToken(token);
  } catch (error) {
    console.error('Firebase ID token verification failed:', error);
    sendJson(res, 401, { error: 'Invalid or expired authentication token.' });
    return null;
  }
}

export function authorizeAdminRequest(
  req: IncomingMessage,
  res: ServerResponse,
  user: DecodedFirebaseToken
): boolean {
  if (user.email_verified !== true) {
    sendJson(res, 403, { error: 'Verified email required for Master Admin access.' });
    return false;
  }

  const cookieMode = readSessionModeFromCookies(getFirstHeader(req, 'cookie') || undefined, user.uid);
  const unlockHeader = getFirstHeader(req, 'x-admin-unlock') || undefined;
  const sessionHeader = getFirstHeader(req, 'x-admin-session') || undefined;

  const hasUnlockToken = verifyAdminUnlockToken(unlockHeader);
  const hasSessionToken = verifyAdminSessionToken(sessionHeader, user.uid);

  if (cookieMode === 'student' && !hasUnlockToken && !hasSessionToken) {
    sendJson(res, 403, {
      error: 'Session is in Student mode. Sign in via Master Admin with key.',
    });
    return false;
  }

  if (hasUnlockToken || hasSessionToken || cookieMode === 'admin') {
    return true;
  }

  sendJson(res, 403, {
    error: 'Master Admin privileges and active key verification required.',
  });
  return false;
}
