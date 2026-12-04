var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/server/executor.ts
var executor_exports = {};
__export(executor_exports, {
  executeSandboxedCode: () => executeSandboxedCode
});
import { execFile } from "node:child_process";
import fs2 from "node:fs/promises";
import os from "node:os";
import path2 from "node:path";
import { promisify } from "node:util";
function sanitizeErrorText(text, tempDir) {
  return text.split(tempDir).join("/workspace");
}
async function runProcess(command, args, cwd, timeoutMs, stdin) {
  return new Promise((resolve) => {
    const child = execFile(
      command,
      args,
      {
        cwd,
        env: SAFE_ENV,
        timeout: timeoutMs,
        maxBuffer: MAX_OUTPUT_BYTES
      },
      (error, stdout, stderr) => {
        if (error) {
          const errAny = error;
          const timedOut = Boolean(errAny.killed && errAny.signal === "SIGTERM");
          const exitCode = typeof errAny.code === "number" ? errAny.code : 1;
          resolve({
            stdout: stdout || "",
            stderr: timedOut ? `${stderr ? stderr + "\n" : ""}Execution timed out after ${timeoutMs}ms.` : stderr || error.message,
            exitCode,
            timedOut
          });
          return;
        }
        resolve({
          stdout: stdout || "",
          stderr: stderr || "",
          exitCode: 0,
          timedOut: false
        });
      }
    );
    if (stdin && child.stdin) {
      child.stdin.write(stdin);
      child.stdin.end();
    }
  });
}
async function executeSandboxedCode(req) {
  const lang = req.language.toLowerCase().trim();
  const code = req.code ?? "";
  const timeoutMs = Math.min(Math.max(req.timeoutMs ?? 3e3, 500), 6e3);
  if (typeof code !== "string" || Buffer.byteLength(code, "utf8") > MAX_CODE_BYTES) {
    throw new Error("Code payload exceeds 100KB safety limit.");
  }
  const startedAt = Date.now();
  const tempDir = await fs2.mkdtemp(path2.join(os.tmpdir(), "cma-exec-"));
  try {
    if (lang === "python" || lang === "py") {
      const entry = path2.join(tempDir, "main.py");
      await fs2.writeFile(entry, code, "utf8");
      const res = await runProcess("/usr/bin/python3", ["-I", entry], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(res.stdout, tempDir),
        stderr: sanitizeErrorText(res.stderr, tempDir),
        exitCode: res.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: res.timedOut,
        runtime: "Python 3 (Isolated)"
      };
    }
    if (lang === "javascript" || lang === "js") {
      const entry = path2.join(tempDir, "main.cjs");
      await fs2.writeFile(entry, code, "utf8");
      const res = await runProcess(process.execPath, [entry], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(res.stdout, tempDir),
        stderr: sanitizeErrorText(res.stderr, tempDir),
        exitCode: res.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: res.timedOut,
        runtime: "Node.js Sandbox"
      };
    }
    if (lang === "typescript" || lang === "ts") {
      const { transform } = await import("esbuild");
      const compiled = await transform(code, { loader: "ts", format: "cjs" });
      const entry = path2.join(tempDir, "main.cjs");
      await fs2.writeFile(entry, compiled.code, "utf8");
      const res = await runProcess(process.execPath, [entry], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(res.stdout, tempDir),
        stderr: sanitizeErrorText(res.stderr, tempDir),
        exitCode: res.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: res.timedOut,
        runtime: "TypeScript (esbuild + Node)"
      };
    }
    if (lang === "c") {
      const source = path2.join(tempDir, "main.c");
      const binary = path2.join(tempDir, "main");
      await fs2.writeFile(source, code, "utf8");
      const compileRes = await runProcess("/usr/bin/gcc", [source, "-O2", "-Wall", "-o", binary], tempDir, 5e3);
      if (compileRes.exitCode !== 0) {
        return {
          stdout: sanitizeErrorText(compileRes.stdout, tempDir),
          stderr: sanitizeErrorText(compileRes.stderr, tempDir),
          exitCode: compileRes.exitCode,
          durationMs: Date.now() - startedAt,
          timedOut: compileRes.timedOut,
          runtime: "GCC C Compiler"
        };
      }
      const runRes = await runProcess(binary, [], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(runRes.stdout, tempDir),
        stderr: sanitizeErrorText(runRes.stderr, tempDir),
        exitCode: runRes.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: runRes.timedOut,
        runtime: "GCC C Binary"
      };
    }
    if (lang === "cpp" || lang === "c++") {
      const source = path2.join(tempDir, "main.cpp");
      const binary = path2.join(tempDir, "main");
      await fs2.writeFile(source, code, "utf8");
      const compileRes = await runProcess("/usr/bin/g++", ["-std=c++17", source, "-O2", "-Wall", "-o", binary], tempDir, 5e3);
      if (compileRes.exitCode !== 0) {
        return {
          stdout: sanitizeErrorText(compileRes.stdout, tempDir),
          stderr: sanitizeErrorText(compileRes.stderr, tempDir),
          exitCode: compileRes.exitCode,
          durationMs: Date.now() - startedAt,
          timedOut: compileRes.timedOut,
          runtime: "G++ C++17 Compiler"
        };
      }
      const runRes = await runProcess(binary, [], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(runRes.stdout, tempDir),
        stderr: sanitizeErrorText(runRes.stderr, tempDir),
        exitCode: runRes.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: runRes.timedOut,
        runtime: "G++ C++17 Binary"
      };
    }
    if (lang === "php") {
      try {
        await execFileAsync("which", ["php"]);
        const entry = path2.join(tempDir, "main.php");
        await fs2.writeFile(entry, code, "utf8");
        const res = await runProcess("php", [entry], tempDir, timeoutMs, req.stdin);
        return {
          stdout: sanitizeErrorText(res.stdout, tempDir),
          stderr: sanitizeErrorText(res.stderr, tempDir),
          exitCode: res.exitCode,
          durationMs: Date.now() - startedAt,
          timedOut: res.timedOut,
          runtime: "PHP CLI"
        };
      } catch {
        return {
          stdout: "",
          stderr: "PHP runtime is not installed in this container. Switch to JavaScript, TypeScript, Python, C, or C++ for native execution.",
          exitCode: 1,
          durationMs: Date.now() - startedAt,
          timedOut: false,
          runtime: "PHP (Unavailable)"
        };
      }
    }
    return {
      stdout: "",
      stderr: `Server execution for "${lang}" requires a dedicated runtime plugin. HTML, CSS, JavaScript, TypeScript, Python, C, and C++ are active natively.`,
      exitCode: 1,
      durationMs: Date.now() - startedAt,
      timedOut: false,
      runtime: lang
    };
  } finally {
    await fs2.rm(tempDir, { recursive: true, force: true }).catch(() => {
    });
  }
}
var execFileAsync, MAX_CODE_BYTES, MAX_OUTPUT_BYTES, SAFE_ENV;
var init_executor = __esm({
  "src/server/executor.ts"() {
    execFileAsync = promisify(execFile);
    MAX_CODE_BYTES = 1e5;
    MAX_OUTPUT_BYTES = 128 * 1024;
    SAFE_ENV = {
      PATH: "/usr/local/bin:/usr/bin:/bin",
      LANG: "C.UTF-8"
    };
  }
});

// src/server/auth.ts
import crypto from "node:crypto";

// src/server/firebaseConfig.ts
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
var DEFAULT_CONFIG = {
  projectId: "gen-lang-client-0040046163",
  apiKey: "",
  firestoreDatabaseId: "ai-studio-578135c2-33f8-4945-926d-6fc06549f759"
};
function loadFirebaseConfig() {
  const candidates = [path.resolve(process.cwd(), "firebase-applet-config.json")];
  try {
    if (typeof import.meta?.url === "string") {
      candidates.push(
        path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../firebase-applet-config.json")
      );
    }
  } catch {
  }
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, "utf8");
        const parsed = JSON.parse(raw);
        if (parsed.projectId) {
          return {
            projectId: parsed.projectId,
            apiKey: parsed.apiKey || "",
            firestoreDatabaseId: parsed.firestoreDatabaseId || DEFAULT_CONFIG.firestoreDatabaseId
          };
        }
      }
    } catch {
    }
  }
  return {
    projectId: process.env.FIREBASE_PROJECT_ID || DEFAULT_CONFIG.projectId,
    apiKey: process.env.FIREBASE_API_KEY || DEFAULT_CONFIG.apiKey,
    firestoreDatabaseId: process.env.FIRESTORE_DATABASE_ID || DEFAULT_CONFIG.firestoreDatabaseId
  };
}
var firebaseConfig = loadFirebaseConfig();

// src/server/httpUtils.ts
var HttpRequestError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
function sendJson(res, status, payload) {
  if (res.headersSent) return;
  const body = JSON.stringify(payload);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(body);
}
function sendHtml(res, status, html) {
  if (res.headersSent) return;
  res.statusCode = status;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(html);
}
function appendSetCookie(res, cookieValue) {
  const existing = res.getHeader("Set-Cookie");
  if (!existing) {
    res.setHeader("Set-Cookie", [cookieValue]);
    return;
  }
  if (Array.isArray(existing)) {
    res.setHeader("Set-Cookie", [...existing.map(String), cookieValue]);
    return;
  }
  res.setHeader("Set-Cookie", [String(existing), cookieValue]);
}
function getFirstHeader(req, name) {
  const val = req.headers[name.toLowerCase()];
  if (Array.isArray(val)) return val[0] || "";
  return typeof val === "string" ? val : "";
}
function getClientIp(req) {
  const forwarded = getFirstHeader(req, "x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = getFirstHeader(req, "x-real-ip");
  if (realIp) return realIp.trim();
  return req.socket?.remoteAddress || "anonymous";
}
function getAppBaseUrl(req) {
  if (process.env.APP_URL && process.env.APP_URL !== "MY_APP_URL") {
    return process.env.APP_URL.replace(/\/$/, "");
  }
  const forwardedProto = getFirstHeader(req, "x-forwarded-proto").split(",")[0]?.trim();
  const proto = forwardedProto || (req.headers.host?.includes("localhost") ? "http" : "https");
  const host = getFirstHeader(req, "x-forwarded-host").split(",")[0]?.trim() || getFirstHeader(req, "host") || "localhost:3000";
  return `${proto}://${host}`;
}
function resolveApiRequestUrl(req) {
  const rawUrl = req.url || "/";
  const parsed = new URL(rawUrl, "http://localhost");
  const searchParams = new URLSearchParams(parsed.searchParams);
  const rawOverride = searchParams.get("__path");
  if (rawOverride !== null) {
    searchParams.delete("__path");
    const cleaned = rawOverride.trim().replace(/^\/+/, "/");
    if (cleaned === "/__github_callback" || cleaned === "__github_callback") {
      return { pathname: "/auth/github/callback", searchParams };
    }
    const normalized = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
    const trimmed = normalized.length > 1 ? normalized.replace(/\/+$/, "") : normalized;
    const pathname2 = trimmed.startsWith("/api/") || trimmed === "/api" ? trimmed : `/api${trimmed}`;
    return { pathname: pathname2, searchParams };
  }
  const pathname = parsed.pathname.length > 1 ? parsed.pathname.replace(/\/+$/, "") : parsed.pathname;
  return { pathname, searchParams };
}
async function readJsonBody(req, maxBytes = 5 * 1024 * 1024) {
  try {
    const maybeBody = req.body;
    if (maybeBody !== void 0) {
      if (maybeBody === null) return {};
      if (typeof maybeBody === "string") {
        const trimmed = maybeBody.trim();
        if (!trimmed) return {};
        const parsed = JSON.parse(trimmed);
        return parsed && typeof parsed === "object" ? parsed : {};
      }
      if (Buffer.isBuffer(maybeBody)) {
        const text = maybeBody.toString("utf8").trim();
        if (!text) return {};
        const parsed = JSON.parse(text);
        return parsed && typeof parsed === "object" ? parsed : {};
      }
      if (typeof maybeBody === "object") {
        return maybeBody;
      }
    }
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new HttpRequestError(400, "Invalid JSON request body.");
    }
  }
  if (req.readableEnded) {
    return {};
  }
  const chunks = [];
  let totalBytes = 0;
  try {
    for await (const chunk of req) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > maxBytes) {
        throw new HttpRequestError(413, "Request payload too large.");
      }
      chunks.push(buf);
    }
  } catch (err) {
    if (err instanceof HttpRequestError) throw err;
    return {};
  }
  if (chunks.length === 0) return {};
  const rawText = Buffer.concat(chunks).toString("utf8").trim();
  if (!rawText) return {};
  try {
    const parsed = JSON.parse(rawText);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    throw new HttpRequestError(400, "Invalid JSON request body.");
  }
}

// src/server/auth.ts
var DEFAULT_ADMIN_KEY_SHA256 = "53fc787730462dd4f3f090788a2b61506ca995558b1355a49addcb4c57c3cead";
function getAdminSessionSecret() {
  if (process.env.ADMIN_SESSION_SECRET) return process.env.ADMIN_SESSION_SECRET;
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  return crypto.createHmac("sha256", `${firebaseConfig.projectId}:${firebaseConfig.apiKey}`).update(DEFAULT_ADMIN_KEY_SHA256).digest("hex");
}
var SESSION_MODE_COOKIE = "cma_session_mode";
var FIREBASE_CERTS_URL = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";
var cachedCerts = null;
async function fetchGooglePublicCerts(forceRefresh = false) {
  if (!forceRefresh && cachedCerts && cachedCerts.expiresAt > Date.now()) {
    return cachedCerts.certs;
  }
  const res = await fetch(FIREBASE_CERTS_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch Firebase public keys (${res.status})`);
  }
  const certs = await res.json();
  const cacheControl = res.headers.get("cache-control") || "";
  const match = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = match ? Number(match[1]) : 3600;
  cachedCerts = {
    certs,
    expiresAt: Date.now() + Math.max(60, maxAgeSec) * 1e3
  };
  return certs;
}
async function verifyFirebaseJwtWithGoogleCerts(token) {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new Error("Malformed JWT.");
  }
  const [headerB64, payloadB64, sigB64] = parts;
  if (!headerB64 || !payloadB64 || !sigB64) {
    throw new Error("Incomplete JWT.");
  }
  const header = JSON.parse(Buffer.from(headerB64, "base64url").toString("utf8"));
  if (header.alg !== "RS256" || typeof header.kid !== "string" || !header.kid) {
    throw new Error("Unsupported JWT algorithm or missing key ID.");
  }
  let certs = await fetchGooglePublicCerts(false);
  let pem = certs[header.kid];
  if (!pem) {
    certs = await fetchGooglePublicCerts(true);
    pem = certs[header.kid];
  }
  if (!pem) {
    throw new Error("Signing certificate not found for Firebase token.");
  }
  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const signature = Buffer.from(sigB64, "base64url");
  if (!verifier.verify(pem, signature)) {
    throw new Error("Invalid Firebase token signature.");
  }
  const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  const nowSec = Math.floor(Date.now() / 1e3);
  const projectId = firebaseConfig.projectId;
  const expectedIssuer = `https://securetoken.google.com/${projectId}`;
  if (payload.aud !== projectId) {
    throw new Error("Firebase token audience mismatch.");
  }
  if (payload.iss !== expectedIssuer) {
    throw new Error("Firebase token issuer mismatch.");
  }
  if (typeof payload.sub !== "string" || payload.sub.length === 0 || payload.sub.length > 128) {
    throw new Error("Invalid Firebase token subject.");
  }
  if (typeof payload.exp !== "number" || payload.exp <= nowSec) {
    throw new Error("Firebase token expired.");
  }
  if (typeof payload.iat !== "number" || payload.iat > nowSec + 300) {
    throw new Error("Firebase token issued in the future.");
  }
  if (typeof payload.auth_time === "number" && payload.auth_time > nowSec + 300) {
    throw new Error("Firebase auth_time is in the future.");
  }
  return {
    ...payload,
    uid: payload.sub,
    email: typeof payload.email === "string" ? payload.email : void 0,
    email_verified: payload.email_verified === true
  };
}
async function getFirebaseAdminApp() {
  const { getApps, initializeApp } = await import("firebase-admin/app");
  if (!getApps().length) {
    return initializeApp({
      projectId: firebaseConfig.projectId
    });
  }
  return getApps()[0];
}
async function verifyFirebaseIdToken(token) {
  let adminAuthModule = null;
  let adminApp = null;
  try {
    adminApp = await getFirebaseAdminApp();
    adminAuthModule = await import("firebase-admin/auth");
  } catch (sdkLoadError) {
    console.warn(
      "firebase-admin SDK unavailable in this runtime, using pure crypto JWT verification:",
      sdkLoadError instanceof Error ? sdkLoadError.message : sdkLoadError
    );
    return verifyFirebaseJwtWithGoogleCerts(token);
  }
  const decoded = await adminAuthModule.getAuth(adminApp).verifyIdToken(token);
  return decoded;
}
async function provisionAdminRecord(uid, email) {
  try {
    const app = await getFirebaseAdminApp();
    const { getFirestore, FieldValue } = await import("firebase-admin/firestore");
    const db = firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== "(default)" ? getFirestore(app, firebaseConfig.firestoreDatabaseId) : getFirestore(app);
    await db.collection("admins").doc(uid).set(
      {
        uid,
        email,
        grantedAt: FieldValue.serverTimestamp()
      },
      { merge: true }
    );
    await db.collection("users").doc(uid).set(
      {
        uid,
        role: "admin",
        updatedAt: FieldValue.serverTimestamp()
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("Non-fatal adminDb provisioning skip:", err instanceof Error ? err.message : err);
  }
}
function verifyMasterAdminKey(candidateKey) {
  const trimmed = candidateKey.trim();
  if (!trimmed) return false;
  const candidateDigest = crypto.createHash("sha256").update(trimmed).digest();
  const envKey = (process.env.ADMIN_ACCESS_KEY || "").trim();
  const expectedDigest = envKey ? crypto.createHash("sha256").update(envKey).digest() : Buffer.from(DEFAULT_ADMIN_KEY_SHA256, "hex");
  if (candidateDigest.length !== expectedDigest.length) return false;
  return crypto.timingSafeEqual(candidateDigest, expectedDigest);
}
function signPayload(payloadB64) {
  return crypto.createHmac("sha256", getAdminSessionSecret()).update(payloadB64).digest("base64url");
}
function createAdminUnlockToken() {
  const payload = Buffer.from(
    JSON.stringify({
      scope: "master_admin_unlock",
      exp: Date.now() + 12 * 60 * 60 * 1e3,
      nonce: crypto.randomBytes(8).toString("hex")
    })
  ).toString("base64url");
  return `${payload}.${signPayload(payload)}`;
}
function verifyAdminUnlockToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) return false;
  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    return parsed.scope === "master_admin_unlock" && Number(parsed.exp) > Date.now();
  } catch {
    return false;
  }
}
function createAdminSessionToken(uid) {
  const payload = Buffer.from(
    JSON.stringify({
      scope: "master_admin_session",
      uid,
      exp: Date.now() + 12 * 60 * 60 * 1e3,
      nonce: crypto.randomBytes(8).toString("hex")
    })
  ).toString("base64url");
  return `${payload}.${signPayload(payload)}`;
}
function verifyAdminSessionToken(token, expectedUid) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) return false;
  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    return parsed.scope === "master_admin_session" && parsed.uid === expectedUid && Number(parsed.exp) > Date.now();
  } catch {
    return false;
  }
}
function createSessionModeCookieValue(mode, uid) {
  const payload = Buffer.from(
    JSON.stringify({ mode, uid, exp: Date.now() + 12 * 60 * 60 * 1e3 })
  ).toString("base64url");
  return `${payload}.${signPayload(payload)}`;
}
function readSessionModeFromCookies(cookieHeader, expectedUid) {
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(";").map((c) => c.trim());
  const entry = cookies.find((c) => c.startsWith(`${SESSION_MODE_COOKIE}=`));
  if (!entry) return null;
  const raw = decodeURIComponent(entry.slice(SESSION_MODE_COOKIE.length + 1));
  if (!raw.includes(".")) return null;
  const [payloadB64, sig] = raw.split(".");
  if (!payloadB64 || !sig) return null;
  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (parsed.uid !== expectedUid || Number(parsed.exp) <= Date.now()) return null;
    return parsed.mode === "admin" ? "admin" : parsed.mode === "student" ? "student" : null;
  } catch {
    return null;
  }
}
function setSessionModeCookie(res, mode, uid) {
  const value = encodeURIComponent(createSessionModeCookieValue(mode, uid));
  const maxAgeSec = 12 * 60 * 60;
  appendSetCookie(
    res,
    `${SESSION_MODE_COOKIE}=${value}; Path=/; Max-Age=${maxAgeSec}; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}
function clearSessionModeCookie(res) {
  appendSetCookie(
    res,
    `${SESSION_MODE_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}
async function authenticateRequest(req, res) {
  const authHeader = getFirstHeader(req, "authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    sendJson(res, 401, { error: "Authentication required. Missing Bearer token." });
    return null;
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    sendJson(res, 401, { error: "Authentication required. Empty token." });
    return null;
  }
  try {
    return await verifyFirebaseIdToken(token);
  } catch (error) {
    console.error("Firebase ID token verification failed:", error);
    sendJson(res, 401, { error: "Invalid or expired authentication token." });
    return null;
  }
}
function authorizeAdminRequest(req, res, user) {
  if (user.email_verified !== true) {
    sendJson(res, 403, { error: "Verified email required for Master Admin access." });
    return false;
  }
  const cookieMode = readSessionModeFromCookies(getFirstHeader(req, "cookie") || void 0, user.uid);
  const unlockHeader = getFirstHeader(req, "x-admin-unlock") || void 0;
  const sessionHeader = getFirstHeader(req, "x-admin-session") || void 0;
  const hasUnlockToken = verifyAdminUnlockToken(unlockHeader);
  const hasSessionToken = verifyAdminSessionToken(sessionHeader, user.uid);
  if (cookieMode === "student" && !hasUnlockToken && !hasSessionToken) {
    sendJson(res, 403, {
      error: "Session is in Student mode. Sign in via Master Admin with key."
    });
    return false;
  }
  if (hasUnlockToken || hasSessionToken || cookieMode === "admin") {
    return true;
  }
  sendJson(res, 403, {
    error: "Master Admin privileges and active key verification required."
  });
  return false;
}

// src/server/github.ts
import crypto2 from "node:crypto";
function getEncryptionKey() {
  const fallback = crypto2.createHmac("sha256", `${firebaseConfig.projectId}:github:${firebaseConfig.apiKey}`).update("cma-github-session-key").digest("hex");
  const secret = process.env.GITHUB_TOKEN_SECRET || process.env.SESSION_SECRET || fallback;
  return crypto2.createHash("sha256").update(secret).digest();
}
var COOKIE_NAME = "cma_gh_session";
var githubSessions = /* @__PURE__ */ new Map();
var pendingOAuthStates = /* @__PURE__ */ new Map();
function encryptSession(payload) {
  const iv = crypto2.randomBytes(12);
  const cipher = crypto2.createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const plaintext = JSON.stringify(payload);
  const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64url");
}
function decryptSession(token) {
  try {
    const raw = Buffer.from(token, "base64url");
    if (raw.length < 28) return null;
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const data = raw.subarray(28);
    const decipher = crypto2.createDecipheriv("aes-256-gcm", getEncryptionKey(), iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
    return JSON.parse(decrypted);
  } catch {
    return null;
  }
}
function parseCookies(req) {
  const header = getFirstHeader(req, "cookie");
  if (!header) return {};
  const result = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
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
function getSessionForUser(req, user) {
  const uid = user.uid;
  if (!uid) return null;
  const cached = githubSessions.get(uid);
  if (cached) return cached;
  const cookies = parseCookies(req);
  const rawCookie = cookies[COOKIE_NAME];
  if (rawCookie) {
    const parsed = decryptSession(rawCookie);
    if (parsed && parsed.uid === uid && parsed.accessToken) {
      const session = {
        accessToken: parsed.accessToken,
        username: parsed.username,
        avatarUrl: parsed.avatarUrl,
        connectedAt: parsed.connectedAt
      };
      githubSessions.set(uid, session);
      return session;
    }
  }
  return null;
}
function setSessionCookie(res, uid, session) {
  const encoded = encryptSession({ uid, ...session });
  appendSetCookie(
    res,
    `${COOKIE_NAME}=${encodeURIComponent(encoded)}; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=2592000`
  );
}
function clearSessionCookie(res) {
  appendSetCookie(
    res,
    `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=0`
  );
}
function escapeHtml(input) {
  return input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
async function githubFetchWithHeaders(token, urlPath, options = {}) {
  const res = await fetch(`https://api.github.com${urlPath}`, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "CodeMasterAcademy/1.0",
      "X-GitHub-Api-Version": "2022-11-28",
      ...options.headers || {}
    }
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { message: text };
  }
  if (!res.ok) {
    const msg = typeof json === "object" && json !== null && "message" in json ? String(json.message) : `GitHub API error (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return { data: json, headers: res.headers };
}
async function githubFetch(token, urlPath, options = {}) {
  const { data } = await githubFetchWithHeaders(token, urlPath, options);
  return data;
}
async function handleGithubRoute(method, pathname, searchParams, req, res) {
  if (method === "GET" && pathname === "/api/github/config") {
    const baseUrl = getAppBaseUrl(req);
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    sendJson(res, 200, {
      oauthConfigured: Boolean(clientId && clientSecret),
      callbackUrl: `${baseUrl}/auth/github/callback`
    });
    return true;
  }
  if (method === "GET" && pathname === "/api/github/auth-url") {
    const user = await authenticateRequest(req, res);
    if (!user) return true;
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    if (!clientId || !clientSecret) {
      sendJson(res, 400, {
        error: "GitHub OAuth credentials (GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET) are not configured on the server yet.",
        callbackUrl: `${getAppBaseUrl(req)}/auth/github/callback`
      });
      return true;
    }
    const state = crypto2.randomBytes(24).toString("hex");
    pendingOAuthStates.set(state, {
      uid: user.uid,
      expiresAt: Date.now() + 10 * 60 * 1e3
    });
    const redirectUri = `${getAppBaseUrl(req)}/auth/github/callback`;
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: "repo read:user",
      state
    });
    sendJson(res, 200, {
      url: `https://github.com/login/oauth/authorize?${params.toString()}`
    });
    return true;
  }
  if (method === "GET" && pathname === "/auth/github/callback") {
    const code = searchParams.get("code") || "";
    const state = searchParams.get("state") || "";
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
      const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: `${getAppBaseUrl(req)}/auth/github/callback`
        })
      });
      const tokenJson = await tokenRes.json();
      if (!tokenJson.access_token) {
        throw new Error(tokenJson.error_description || "Token exchange failed");
      }
      const ghUser = await githubFetch(tokenJson.access_token, "/user");
      const session = {
        accessToken: tokenJson.access_token,
        username: ghUser.login,
        avatarUrl: ghUser.avatar_url,
        connectedAt: (/* @__PURE__ */ new Date()).toISOString()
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
      console.error("GitHub OAuth callback error:", error);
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
  if (method === "POST" && pathname === "/api/github/connect-token") {
    const user = await authenticateRequest(req, res);
    if (!user) return true;
    const body = await readJsonBody(req);
    const token = typeof body.token === "string" ? body.token.trim() : "";
    if (!token || token.length < 10) {
      sendJson(res, 400, { error: "Please provide a valid GitHub Personal Access Token." });
      return true;
    }
    try {
      const { data, headers } = await githubFetchWithHeaders(token, "/user");
      const ghUser = data;
      const scopes = headers.get("x-oauth-scopes") || "";
      const session = {
        accessToken: token,
        username: ghUser.login,
        avatarUrl: ghUser.avatar_url,
        connectedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      githubSessions.set(user.uid, session);
      setSessionCookie(res, user.uid, session);
      sendJson(res, 200, {
        connected: true,
        username: session.username,
        avatarUrl: session.avatarUrl,
        name: ghUser.name || ghUser.login,
        scopes,
        connectedAt: session.connectedAt
      });
    } catch (error) {
      sendJson(res, 401, {
        error: error instanceof Error ? error.message : "GitHub token verification failed."
      });
    }
    return true;
  }
  if (method === "POST" && pathname === "/api/github/disconnect") {
    const user = await authenticateRequest(req, res);
    if (!user) return true;
    githubSessions.delete(user.uid);
    clearSessionCookie(res);
    sendJson(res, 200, { connected: false });
    return true;
  }
  if (method === "GET" && pathname === "/api/github/status") {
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
      connectedAt: session.connectedAt
    });
    return true;
  }
  if (method === "GET" && pathname === "/api/github/repos") {
    const user = await authenticateRequest(req, res);
    if (!user) return true;
    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: "GitHub account is not connected." });
      return true;
    }
    try {
      const repos = await githubFetch(
        session.accessToken,
        "/user/repos?sort=updated&per_page=50"
      );
      sendJson(res, 200, {
        repos: repos.map((r) => ({
          id: r.id,
          name: r.name,
          fullName: r.full_name,
          isPrivate: r.private,
          defaultBranch: r.default_branch,
          htmlUrl: r.html_url,
          description: r.description || "",
          updatedAt: r.updated_at
        }))
      });
    } catch (error) {
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : "Failed to fetch repositories."
      });
    }
    return true;
  }
  if (method === "POST" && pathname === "/api/github/repos/create") {
    const user = await authenticateRequest(req, res);
    if (!user) return true;
    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: "GitHub account is not connected." });
      return true;
    }
    const body = await readJsonBody(req);
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const isPrivate = Boolean(body.isPrivate);
    if (!name || !/^[a-zA-Z0-9._-]+$/.test(name)) {
      sendJson(res, 400, {
        error: "Invalid repository name. Use letters, numbers, dots, underscores, or hyphens."
      });
      return true;
    }
    try {
      const created = await githubFetch(session.accessToken, "/user/repos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          private: isPrivate,
          auto_init: true
        })
      });
      sendJson(res, 200, {
        repo: {
          id: created.id,
          name: created.name,
          fullName: created.full_name,
          isPrivate: created.private,
          defaultBranch: created.default_branch || "main",
          htmlUrl: created.html_url,
          description: created.description || ""
        }
      });
    } catch (error) {
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : "Failed to create repository."
      });
    }
    return true;
  }
  if (method === "GET" && pathname === "/api/github/branches") {
    const user = await authenticateRequest(req, res);
    if (!user) return true;
    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: "GitHub account is not connected." });
      return true;
    }
    const repoFullName = (searchParams.get("repo") || "").trim();
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      sendJson(res, 400, { error: "Invalid repository identifier." });
      return true;
    }
    try {
      const branches = await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/branches`
      );
      sendJson(res, 200, { branches: branches.map((b) => b.name) });
    } catch (error) {
      const status = error.status;
      if (status === 404 || status === 409) {
        sendJson(res, 200, { branches: [] });
        return true;
      }
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : "Failed to load branches."
      });
    }
    return true;
  }
  if (method === "GET" && pathname === "/api/github/commits") {
    const user = await authenticateRequest(req, res);
    if (!user) return true;
    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: "GitHub account is not connected." });
      return true;
    }
    const repoFullName = (searchParams.get("repo") || "").trim();
    const branch = (searchParams.get("branch") || "").trim() || "main";
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      sendJson(res, 400, { error: "Invalid repository identifier." });
      return true;
    }
    try {
      const commits = await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/commits?sha=${encodeURIComponent(branch)}&per_page=15`
      );
      sendJson(res, 200, {
        commits: commits.map((c) => ({
          sha: c.sha.slice(0, 7),
          fullSha: c.sha,
          message: c.commit.message,
          author: c.commit.author.name,
          date: c.commit.author.date,
          url: c.html_url
        }))
      });
    } catch (error) {
      const status = error.status;
      if (status === 404 || status === 409) {
        sendJson(res, 200, { commits: [] });
        return true;
      }
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : "Failed to fetch commits."
      });
    }
    return true;
  }
  if (method === "POST" && pathname === "/api/github/push") {
    const user = await authenticateRequest(req, res);
    if (!user) return true;
    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: "GitHub account is not connected." });
      return true;
    }
    const body = await readJsonBody(req);
    const repoFullName = typeof body.repoFullName === "string" ? body.repoFullName.trim() : "";
    const branch = typeof body.branch === "string" && body.branch.trim() ? body.branch.trim() : "main";
    const commitMessage = typeof body.commitMessage === "string" && body.commitMessage.trim() ? body.commitMessage.trim() : "Sync project from Code Master Academy";
    const files = Array.isArray(body.files) ? body.files.filter(
      (f) => typeof f.path === "string" && typeof f.content === "string" && !f.path.includes("..")
    ) : [];
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      sendJson(res, 400, { error: "Invalid repository name." });
      return true;
    }
    if (files.length === 0) {
      sendJson(res, 400, { error: "No files to push." });
      return true;
    }
    try {
      let baseCommitSha;
      let baseTreeSha;
      try {
        const refData = await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/git/ref/heads/${encodeURIComponent(branch)}`
        );
        baseCommitSha = refData.object.sha;
        const commitData = await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/git/commits/${baseCommitSha}`
        );
        baseTreeSha = commitData.tree.sha;
      } catch {
        const initRes = await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/contents/README.md`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: "Initial commit from Code Master Academy",
              content: Buffer.from(`# ${repoFullName.split("/")[1]}
`).toString("base64"),
              branch
            })
          }
        );
        baseCommitSha = initRes.commit.sha;
        const commitData = await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/git/commits/${baseCommitSha}`
        );
        baseTreeSha = commitData.tree.sha;
      }
      const treeEntries = [];
      for (const file of files) {
        const cleanPath = file.path.replace(/^\/+/, "");
        const blob = await githubFetch(session.accessToken, `/repos/${repoFullName}/git/blobs`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: file.content,
            encoding: "utf-8"
          })
        });
        treeEntries.push({
          path: cleanPath,
          mode: "100644",
          type: "blob",
          sha: blob.sha
        });
      }
      const newTree = await githubFetch(session.accessToken, `/repos/${repoFullName}/git/trees`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          base_tree: baseTreeSha,
          tree: treeEntries
        })
      });
      const newCommit = await githubFetch(session.accessToken, `/repos/${repoFullName}/git/commits`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: commitMessage,
          tree: newTree.sha,
          parents: [baseCommitSha]
        })
      });
      await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/git/refs/heads/${encodeURIComponent(branch)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sha: newCommit.sha })
        }
      );
      sendJson(res, 200, {
        success: true,
        commitSha: newCommit.sha,
        commitUrl: newCommit.html_url,
        filesSynced: treeEntries.length,
        syncedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    } catch (error) {
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : "GitHub push failed."
      });
    }
    return true;
  }
  if (method === "POST" && pathname === "/api/github/pull") {
    const user = await authenticateRequest(req, res);
    if (!user) return true;
    const session = getSessionForUser(req, user);
    if (!session) {
      sendJson(res, 401, { error: "GitHub account is not connected." });
      return true;
    }
    const body = await readJsonBody(req);
    const repoFullName = typeof body.repoFullName === "string" ? body.repoFullName.trim() : "";
    const branch = typeof body.branch === "string" && body.branch.trim() ? body.branch.trim() : "main";
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      sendJson(res, 400, { error: "Invalid repository name." });
      return true;
    }
    try {
      const treeData = await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/git/trees/${encodeURIComponent(branch)}?recursive=1`
      );
      const blobs = treeData.tree.filter((node) => node.type === "blob" && (node.size || 0) <= 2e5).slice(0, 40);
      const pulledFiles = [];
      for (const blob of blobs) {
        const blobData = await githubFetch(
          session.accessToken,
          `/repos/${repoFullName}/git/blobs/${blob.sha}`
        );
        const decoded = blobData.encoding === "base64" ? Buffer.from(blobData.content.replace(/\n/g, ""), "base64").toString("utf8") : blobData.content;
        pulledFiles.push({
          path: blob.path,
          content: decoded
        });
      }
      sendJson(res, 200, {
        success: true,
        files: pulledFiles,
        pulledAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    } catch (error) {
      sendJson(res, 502, {
        error: error instanceof Error ? error.message : "GitHub pull failed."
      });
    }
    return true;
  }
  return false;
}

// src/server/app.ts
function hasValidSameOriginOrHeader(req) {
  if (getFirstHeader(req, "x-requested-with") === "XMLHttpRequest") return true;
  const origin = getFirstHeader(req, "origin");
  const host = getFirstHeader(req, "x-forwarded-host") || getFirstHeader(req, "host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === String(host);
  } catch {
    return false;
  }
}
var execRateMap = /* @__PURE__ */ new Map();
function checkExecRateLimit(key) {
  const now = Date.now();
  const entry = execRateMap.get(key);
  if (!entry || entry.resetAt < now) {
    execRateMap.set(key, { count: 1, resetAt: now + 6e4 });
    return true;
  }
  if (entry.count >= 40) return false;
  entry.count += 1;
  return true;
}
async function handleApiRequest(req, res) {
  const method = (req.method || "GET").toUpperCase();
  const { pathname, searchParams } = resolveApiRequestUrl(req);
  const isApiOrOAuthRoute = pathname === "/api" || pathname.startsWith("/api/") || pathname === "/auth/github/callback";
  if (!isApiOrOAuthRoute) {
    return false;
  }
  try {
    if (method === "GET" && pathname === "/api/health") {
      sendJson(res, 200, { ok: true, timestamp: (/* @__PURE__ */ new Date()).toISOString() });
      return true;
    }
    if (method === "POST" && pathname === "/api/auth/verify-admin-key") {
      const body = await readJsonBody(req);
      const key = typeof body.key === "string" ? body.key : "";
      if (!verifyMasterAdminKey(key)) {
        sendJson(res, 403, { error: "Invalid Master Admin access key." });
        return true;
      }
      const adminKeyToken = createAdminUnlockToken();
      sendJson(res, 200, { unlocked: true, adminKeyToken });
      return true;
    }
    if (method === "POST" && pathname === "/api/auth/student-session") {
      const user = await authenticateRequest(req, res);
      if (!user) return true;
      setSessionModeCookie(res, "student", user.uid);
      sendJson(res, 200, { mode: "student", uid: user.uid });
      return true;
    }
    if (method === "POST" && pathname === "/api/auth/activate-admin-session") {
      const user = await authenticateRequest(req, res);
      if (!user) return true;
      if (user.email_verified !== true) {
        sendJson(res, 403, { error: "Verified Firebase account required." });
        return true;
      }
      const body = await readJsonBody(req);
      const headerUnlock = getFirstHeader(req, "x-admin-unlock");
      const adminKeyToken = typeof body.adminKeyToken === "string" ? body.adminKeyToken : headerUnlock;
      if (!verifyAdminUnlockToken(adminKeyToken)) {
        sendJson(res, 403, { error: "Valid Master Admin key verification required." });
        return true;
      }
      await provisionAdminRecord(user.uid, user.email || "");
      setSessionModeCookie(res, "admin", user.uid);
      const adminSessionToken = createAdminSessionToken(user.uid);
      sendJson(res, 200, {
        authorized: true,
        mode: "admin",
        adminSessionToken,
        uid: user.uid,
        email: user.email
      });
      return true;
    }
    if (method === "POST" && pathname === "/api/auth/logout") {
      if (!hasValidSameOriginOrHeader(req)) {
        sendJson(res, 403, { error: "Invalid request origin." });
        return true;
      }
      clearSessionModeCookie(res);
      sendJson(res, 200, { ok: true });
      return true;
    }
    if (method === "POST" && pathname === "/api/execute") {
      const clientKey = getClientIp(req);
      if (!checkExecRateLimit(clientKey)) {
        sendJson(res, 429, {
          error: "Execution rate limit reached. Please wait a few seconds."
        });
        return true;
      }
      const body = await readJsonBody(req);
      const language = typeof body.language === "string" ? body.language : "";
      const code = typeof body.code === "string" ? body.code : "";
      const stdin = typeof body.stdin === "string" ? body.stdin : void 0;
      const timeoutMs = typeof body.timeoutMs === "number" ? body.timeoutMs : 3e3;
      if (!language || !code.trim()) {
        sendJson(res, 400, { error: "Both language and non-empty code are required." });
        return true;
      }
      try {
        const { executeSandboxedCode: executeSandboxedCode2 } = await Promise.resolve().then(() => (init_executor(), executor_exports));
        const result = await executeSandboxedCode2({ language, code, stdin, timeoutMs });
        sendJson(res, 200, result);
      } catch (error) {
        sendJson(res, 400, {
          error: error instanceof Error ? error.message : "Code execution failed."
        });
      }
      return true;
    }
    if (method === "GET" && pathname === "/api/admin/verify") {
      const user = await authenticateRequest(req, res);
      if (!user) return true;
      if (!authorizeAdminRequest(req, res, user)) return true;
      sendJson(res, 200, {
        authorized: true,
        email: user.email,
        uid: user.uid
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
    console.error("Unhandled API error:", error);
    sendJson(res, 500, {
      error: error instanceof Error ? error.message : "Internal server error."
    });
    return true;
  }
}

// src/server/vercelEntry.ts
async function handler(req, res) {
  try {
    const handled = await handleApiRequest(req, res);
    if (!handled && !res.headersSent) {
      sendJson(res, 404, { error: "API route not found." });
    }
  } catch (error) {
    console.error("Serverless API invocation error:", error);
    if (!res.headersSent) {
      sendJson(res, 500, {
        error: error instanceof Error ? error.message : "Internal server error."
      });
    }
  }
}
export {
  handler as default
};
