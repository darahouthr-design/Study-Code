var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/server/executor.ts
var executor_exports = {};
__export(executor_exports, {
  executeSandboxedCode: () => executeSandboxedCode
});
function sanitizeErrorText(text, tempDir) {
  return text.split(tempDir).join("/workspace");
}
async function runProcess(command, args, cwd, timeoutMs, stdin) {
  return new Promise((resolve) => {
    const child = (0, import_node_child_process.execFile)(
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
  const tempDir = await import_promises.default.mkdtemp(import_node_path2.default.join(import_node_os.default.tmpdir(), "cma-exec-"));
  try {
    if (lang === "python" || lang === "py") {
      const entry = import_node_path2.default.join(tempDir, "main.py");
      await import_promises.default.writeFile(entry, code, "utf8");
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
      const entry = import_node_path2.default.join(tempDir, "main.cjs");
      await import_promises.default.writeFile(entry, code, "utf8");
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
      const entry = import_node_path2.default.join(tempDir, "main.cjs");
      await import_promises.default.writeFile(entry, compiled.code, "utf8");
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
      const source = import_node_path2.default.join(tempDir, "main.c");
      const binary = import_node_path2.default.join(tempDir, "main");
      await import_promises.default.writeFile(source, code, "utf8");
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
      const source = import_node_path2.default.join(tempDir, "main.cpp");
      const binary = import_node_path2.default.join(tempDir, "main");
      await import_promises.default.writeFile(source, code, "utf8");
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
        const entry = import_node_path2.default.join(tempDir, "main.php");
        await import_promises.default.writeFile(entry, code, "utf8");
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
    await import_promises.default.rm(tempDir, { recursive: true, force: true }).catch(() => {
    });
  }
}
var import_node_child_process, import_promises, import_node_os, import_node_path2, import_node_util, execFileAsync, MAX_CODE_BYTES, MAX_OUTPUT_BYTES, SAFE_ENV;
var init_executor = __esm({
  "src/server/executor.ts"() {
    import_node_child_process = require("node:child_process");
    import_promises = __toESM(require("node:fs/promises"), 1);
    import_node_os = __toESM(require("node:os"), 1);
    import_node_path2 = __toESM(require("node:path"), 1);
    import_node_util = require("node:util");
    execFileAsync = (0, import_node_util.promisify)(import_node_child_process.execFile);
    MAX_CODE_BYTES = 1e5;
    MAX_OUTPUT_BYTES = 128 * 1024;
    SAFE_ENV = {
      PATH: "/usr/local/bin:/usr/bin:/bin",
      LANG: "C.UTF-8"
    };
  }
});

// src/server/vercelEntry.ts
var vercelEntry_exports = {};
__export(vercelEntry_exports, {
  default: () => handler
});
module.exports = __toCommonJS(vercelEntry_exports);

// src/server/app.ts
var import_express = __toESM(require("express"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);

// src/server/auth.ts
var import_node_crypto = __toESM(require("node:crypto"), 1);
var import_app = require("firebase-admin/app");
var import_auth = require("firebase-admin/auth");
var import_firestore = require("firebase-admin/firestore");

// src/server/firebaseConfig.ts
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);
var import_node_url = require("node:url");
var import_meta = {};
var DEFAULT_CONFIG = {
  projectId: "gen-lang-client-0040046163",
  apiKey: "",
  firestoreDatabaseId: "ai-studio-578135c2-33f8-4945-926d-6fc06549f759"
};
function loadFirebaseConfig() {
  const candidates = [import_node_path.default.resolve(process.cwd(), "firebase-applet-config.json")];
  try {
    if (typeof import_meta?.url === "string") {
      candidates.push(
        import_node_path.default.resolve(import_node_path.default.dirname((0, import_node_url.fileURLToPath)(import_meta.url)), "../../firebase-applet-config.json")
      );
    }
  } catch {
  }
  for (const filePath of candidates) {
    try {
      if (import_node_fs.default.existsSync(filePath)) {
        const raw = import_node_fs.default.readFileSync(filePath, "utf8");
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

// src/server/auth.ts
function getFirebaseAdminApp() {
  if (!(0, import_app.getApps)().length) {
    return (0, import_app.initializeApp)({
      projectId: firebaseConfig.projectId
    });
  }
  return (0, import_app.getApps)()[0];
}
function getAdminAuth() {
  return (0, import_auth.getAuth)(getFirebaseAdminApp());
}
function getAdminDb() {
  return (0, import_firestore.getFirestore)(getFirebaseAdminApp(), firebaseConfig.firestoreDatabaseId);
}
var DEFAULT_ADMIN_KEY_SHA256 = "53fc787730462dd4f3f090788a2b61506ca995558b1355a49addcb4c57c3cead";
var FALLBACK_AUTH_SECRET = import_node_crypto.default.createHmac("sha256", `${firebaseConfig.projectId}:${firebaseConfig.apiKey}`).update(DEFAULT_ADMIN_KEY_SHA256).digest("hex");
var ADMIN_SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || process.env.SESSION_SECRET || FALLBACK_AUTH_SECRET;
var SESSION_MODE_COOKIE = "cma_session_mode";
function verifyMasterAdminKey(candidateKey) {
  const trimmed = candidateKey.trim();
  if (!trimmed) return false;
  const candidateDigest = import_node_crypto.default.createHash("sha256").update(trimmed).digest();
  const envKey = (process.env.ADMIN_ACCESS_KEY || "").trim();
  const expectedDigest = envKey ? import_node_crypto.default.createHash("sha256").update(envKey).digest() : Buffer.from(DEFAULT_ADMIN_KEY_SHA256, "hex");
  if (candidateDigest.length !== expectedDigest.length) return false;
  return import_node_crypto.default.timingSafeEqual(candidateDigest, expectedDigest);
}
function signPayload(payloadB64) {
  return import_node_crypto.default.createHmac("sha256", ADMIN_SESSION_SECRET).update(payloadB64).digest("base64url");
}
function createAdminUnlockToken() {
  const payload = Buffer.from(
    JSON.stringify({
      scope: "master_admin_unlock",
      exp: Date.now() + 12 * 60 * 60 * 1e3,
      nonce: import_node_crypto.default.randomBytes(8).toString("hex")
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
  if (sigBuf.length !== expBuf.length || !import_node_crypto.default.timingSafeEqual(sigBuf, expBuf)) {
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
      nonce: import_node_crypto.default.randomBytes(8).toString("hex")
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
  if (sigBuf.length !== expBuf.length || !import_node_crypto.default.timingSafeEqual(sigBuf, expBuf)) {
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
  if (sigBuf.length !== expBuf.length || !import_node_crypto.default.timingSafeEqual(sigBuf, expBuf)) {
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
  res.append(
    "Set-Cookie",
    `${SESSION_MODE_COOKIE}=${value}; Path=/; Max-Age=${maxAgeSec}; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}
function clearSessionModeCookie(res) {
  res.append(
    "Set-Cookie",
    `${SESSION_MODE_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}
async function provisionAdminRecord(uid, email) {
  try {
    const db = getAdminDb();
    await db.collection("admins").doc(uid).set(
      {
        uid,
        email,
        grantedAt: import_firestore.FieldValue.serverTimestamp()
      },
      { merge: true }
    );
    await db.collection("users").doc(uid).set(
      {
        uid,
        role: "admin",
        updatedAt: import_firestore.FieldValue.serverTimestamp()
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("Non-fatal adminDb provisioning skip:", err instanceof Error ? err.message : err);
  }
}
async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Authentication required. Missing Bearer token." });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    res.status(401).json({ error: "Authentication required. Empty token." });
    return;
  }
  try {
    const decoded = await getAdminAuth().verifyIdToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Firebase ID token verification failed:", error);
    res.status(401).json({ error: "Invalid or expired authentication token." });
  }
}
async function requireAdmin(req, res, next) {
  if (!req.user) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  const isVerified = req.user.email_verified === true;
  if (!isVerified) {
    res.status(403).json({ error: "Verified email required for Master Admin access." });
    return;
  }
  const cookieMode = readSessionModeFromCookies(req.headers.cookie, req.user.uid);
  const unlockHeader = typeof req.headers["x-admin-unlock"] === "string" ? req.headers["x-admin-unlock"] : void 0;
  const sessionHeader = typeof req.headers["x-admin-session"] === "string" ? req.headers["x-admin-session"] : void 0;
  const hasUnlockToken = verifyAdminUnlockToken(unlockHeader);
  const hasSessionToken = verifyAdminSessionToken(sessionHeader, req.user.uid);
  if (cookieMode === "student" && !hasUnlockToken && !hasSessionToken) {
    res.status(403).json({ error: "Session is in Student mode. Sign in via Master Admin with key." });
    return;
  }
  if (hasUnlockToken || hasSessionToken || cookieMode === "admin") {
    next();
    return;
  }
  res.status(403).json({ error: "Master Admin privileges and active key verification required." });
}

// src/server/github.ts
var import_node_crypto2 = __toESM(require("node:crypto"), 1);
var FALLBACK_GH_SECRET = import_node_crypto2.default.createHmac("sha256", `${firebaseConfig.projectId}:github:${firebaseConfig.apiKey}`).update("cma-github-session-key").digest("hex");
var SESSION_SECRET = process.env.GITHUB_TOKEN_SECRET || process.env.SESSION_SECRET || FALLBACK_GH_SECRET;
var ENCRYPTION_KEY = import_node_crypto2.default.createHash("sha256").update(SESSION_SECRET).digest();
var COOKIE_NAME = "cma_gh_session";
var githubSessions = /* @__PURE__ */ new Map();
var pendingOAuthStates = /* @__PURE__ */ new Map();
function encryptSession(payload) {
  const iv = import_node_crypto2.default.randomBytes(12);
  const cipher = import_node_crypto2.default.createCipheriv("aes-256-gcm", ENCRYPTION_KEY, iv);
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
    const decipher = import_node_crypto2.default.createDecipheriv("aes-256-gcm", ENCRYPTION_KEY, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
    return JSON.parse(decrypted);
  } catch {
    return null;
  }
}
function parseCookies(req) {
  const header = req.headers.cookie;
  if (!header) return {};
  const result = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      result[k] = decodeURIComponent(v);
    }
  }
  return result;
}
function getSessionForUser(req) {
  const uid = req.user?.uid;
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
  res.append(
    "Set-Cookie",
    `${COOKIE_NAME}=${encodeURIComponent(encoded)}; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=2592000`
  );
}
function clearSessionCookie(res) {
  res.append(
    "Set-Cookie",
    `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=0`
  );
}
function escapeHtml(input) {
  return input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function getAppBaseUrl(req) {
  if (process.env.APP_URL && process.env.APP_URL !== "MY_APP_URL") {
    return process.env.APP_URL.replace(/\/$/, "");
  }
  const proto = req.headers["x-forwarded-proto"] || req.protocol || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:3000";
  return `${proto}://${host}`;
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
function registerGithubRoutes(app) {
  app.get("/api/github/config", (req, res) => {
    const baseUrl = getAppBaseUrl(req);
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    res.json({
      oauthConfigured: Boolean(clientId && clientSecret),
      callbackUrl: `${baseUrl}/auth/github/callback`
    });
  });
  app.get("/api/github/auth-url", requireAuth, (req, res) => {
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    if (!clientId || !clientSecret) {
      res.status(400).json({
        error: "GitHub OAuth credentials (GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET) are not configured on the server yet.",
        callbackUrl: `${getAppBaseUrl(req)}/auth/github/callback`
      });
      return;
    }
    const state = import_node_crypto2.default.randomBytes(24).toString("hex");
    pendingOAuthStates.set(state, {
      uid: req.user.uid,
      expiresAt: Date.now() + 10 * 60 * 1e3
    });
    const redirectUri = `${getAppBaseUrl(req)}/auth/github/callback`;
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: "repo read:user",
      state
    });
    res.json({
      url: `https://github.com/login/oauth/authorize?${params.toString()}`
    });
  });
  const callbackHandler = async (req, res) => {
    const code = typeof req.query.code === "string" ? req.query.code : "";
    const state = typeof req.query.state === "string" ? req.query.state : "";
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
      console.error("GitHub OAuth callback error:", error);
      res.status(500).send(`
        <html><body style="font-family:sans-serif;padding:24px;background:#0D1117;color:#F0F6FC;">
          <h3>GitHub Connection Error</h3>
          <p>Could not complete GitHub authorization. Close this window and retry.</p>
        </body></html>
      `);
    }
  };
  app.get(["/auth/github/callback", "/auth/github/callback/"], callbackHandler);
  app.post("/api/github/connect-token", requireAuth, async (req, res) => {
    const token = typeof req.body?.token === "string" ? req.body.token.trim() : "";
    if (!token || token.length < 10) {
      res.status(400).json({ error: "Please provide a valid GitHub Personal Access Token." });
      return;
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
      githubSessions.set(req.user.uid, session);
      setSessionCookie(res, req.user.uid, session);
      res.json({
        connected: true,
        username: session.username,
        avatarUrl: session.avatarUrl,
        name: ghUser.name || ghUser.login,
        scopes,
        connectedAt: session.connectedAt
      });
    } catch (error) {
      res.status(401).json({
        error: error instanceof Error ? error.message : "GitHub token verification failed."
      });
    }
  });
  app.post("/api/github/disconnect", requireAuth, (req, res) => {
    githubSessions.delete(req.user.uid);
    clearSessionCookie(res);
    res.json({ connected: false });
  });
  app.get("/api/github/status", requireAuth, (req, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.json({ connected: false });
      return;
    }
    res.json({
      connected: true,
      username: session.username,
      avatarUrl: session.avatarUrl,
      connectedAt: session.connectedAt
    });
  });
  app.get("/api/github/repos", requireAuth, async (req, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: "GitHub account is not connected." });
      return;
    }
    try {
      const repos = await githubFetch(session.accessToken, "/user/repos?sort=updated&per_page=50");
      res.json({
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
      res.status(502).json({ error: error instanceof Error ? error.message : "Failed to fetch repositories." });
    }
  });
  app.post("/api/github/repos/create", requireAuth, async (req, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: "GitHub account is not connected." });
      return;
    }
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const description = typeof req.body?.description === "string" ? req.body.description.trim() : "";
    const isPrivate = Boolean(req.body?.isPrivate);
    if (!name || !/^[a-zA-Z0-9._-]+$/.test(name)) {
      res.status(400).json({ error: "Invalid repository name. Use letters, numbers, dots, underscores, or hyphens." });
      return;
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
      res.json({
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
      res.status(502).json({ error: error instanceof Error ? error.message : "Failed to create repository." });
    }
  });
  app.get("/api/github/branches", requireAuth, async (req, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: "GitHub account is not connected." });
      return;
    }
    const repoFullName = typeof req.query.repo === "string" ? req.query.repo.trim() : "";
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      res.status(400).json({ error: "Invalid repository identifier." });
      return;
    }
    try {
      const branches = await githubFetch(session.accessToken, `/repos/${repoFullName}/branches`);
      res.json({ branches: branches.map((b) => b.name) });
    } catch (error) {
      const status = error.status;
      if (status === 404 || status === 409) {
        res.json({ branches: [] });
        return;
      }
      res.status(502).json({ error: error instanceof Error ? error.message : "Failed to load branches." });
    }
  });
  app.get("/api/github/commits", requireAuth, async (req, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: "GitHub account is not connected." });
      return;
    }
    const repoFullName = typeof req.query.repo === "string" ? req.query.repo.trim() : "";
    const branch = typeof req.query.branch === "string" ? req.query.branch.trim() : "main";
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      res.status(400).json({ error: "Invalid repository identifier." });
      return;
    }
    try {
      const commits = await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/commits?sha=${encodeURIComponent(branch)}&per_page=15`
      );
      res.json({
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
        res.json({ commits: [] });
        return;
      }
      res.status(502).json({ error: error instanceof Error ? error.message : "Failed to fetch commits." });
    }
  });
  app.post("/api/github/push", requireAuth, async (req, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: "GitHub account is not connected." });
      return;
    }
    const repoFullName = typeof req.body?.repoFullName === "string" ? req.body.repoFullName.trim() : "";
    const branch = typeof req.body?.branch === "string" && req.body.branch.trim() ? req.body.branch.trim() : "main";
    const commitMessage = typeof req.body?.commitMessage === "string" && req.body.commitMessage.trim() ? req.body.commitMessage.trim() : "Sync project from Code Master Academy";
    const files = Array.isArray(req.body?.files) ? req.body.files.filter(
      (f) => typeof f.path === "string" && typeof f.content === "string" && !f.path.includes("..")
    ) : [];
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      res.status(400).json({ error: "Invalid repository name." });
      return;
    }
    if (files.length === 0) {
      res.status(400).json({ error: "No files to push." });
      return;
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
        const initRes = await githubFetch(session.accessToken, `/repos/${repoFullName}/contents/README.md`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: "Initial commit from Code Master Academy",
            content: Buffer.from(`# ${repoFullName.split("/")[1]}
`).toString("base64"),
            branch
          })
        });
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
      res.json({
        success: true,
        commitSha: newCommit.sha,
        commitUrl: newCommit.html_url,
        filesSynced: treeEntries.length,
        syncedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : "GitHub push failed."
      });
    }
  });
  app.post("/api/github/pull", requireAuth, async (req, res) => {
    const session = getSessionForUser(req);
    if (!session) {
      res.status(401).json({ error: "GitHub account is not connected." });
      return;
    }
    const repoFullName = typeof req.body?.repoFullName === "string" ? req.body.repoFullName.trim() : "";
    const branch = typeof req.body?.branch === "string" && req.body.branch.trim() ? req.body.branch.trim() : "main";
    if (!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(repoFullName)) {
      res.status(400).json({ error: "Invalid repository name." });
      return;
    }
    try {
      const treeData = await githubFetch(
        session.accessToken,
        `/repos/${repoFullName}/git/trees/${encodeURIComponent(branch)}?recursive=1`
      );
      const blobs = treeData.tree.filter(
        (node) => node.type === "blob" && (node.size || 0) <= 2e5
      ).slice(0, 40);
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
      res.json({
        success: true,
        files: pulledFiles,
        pulledAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : "GitHub pull failed."
      });
    }
  });
}

// src/server/app.ts
import_dotenv.default.config();
function hasValidSameOriginOrHeader(req) {
  if (req.headers["x-requested-with"] === "XMLHttpRequest") return true;
  const origin = req.headers.origin;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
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
function registerApiRoutes(app) {
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app.post("/api/auth/verify-admin-key", (req, res) => {
    const key = typeof req.body?.key === "string" ? req.body.key : "";
    if (!verifyMasterAdminKey(key)) {
      res.status(403).json({ error: "Invalid Master Admin access key." });
      return;
    }
    const adminKeyToken = createAdminUnlockToken();
    res.json({ unlocked: true, adminKeyToken });
  });
  app.post("/api/auth/student-session", requireAuth, (req, res) => {
    if (!req.user) {
      res.status(401).json({ error: "Authentication required." });
      return;
    }
    setSessionModeCookie(res, "student", req.user.uid);
    res.json({ mode: "student", uid: req.user.uid });
  });
  app.post("/api/auth/activate-admin-session", requireAuth, async (req, res) => {
    if (!req.user || req.user.email_verified !== true) {
      res.status(403).json({ error: "Verified Firebase account required." });
      return;
    }
    const adminKeyToken = typeof req.body?.adminKeyToken === "string" ? req.body.adminKeyToken : typeof req.headers["x-admin-unlock"] === "string" ? req.headers["x-admin-unlock"] : "";
    if (!verifyAdminUnlockToken(adminKeyToken)) {
      res.status(403).json({ error: "Valid Master Admin key verification required." });
      return;
    }
    await provisionAdminRecord(req.user.uid, req.user.email || "");
    setSessionModeCookie(res, "admin", req.user.uid);
    const adminSessionToken = createAdminSessionToken(req.user.uid);
    res.json({
      authorized: true,
      mode: "admin",
      adminSessionToken,
      uid: req.user.uid,
      email: req.user.email
    });
  });
  app.post("/api/auth/logout", (req, res) => {
    if (!hasValidSameOriginOrHeader(req)) {
      res.status(403).json({ error: "Invalid request origin." });
      return;
    }
    clearSessionModeCookie(res);
    res.json({ ok: true });
  });
  app.post("/api/execute", async (req, res) => {
    const clientKey = req.ip || "anonymous";
    if (!checkExecRateLimit(clientKey)) {
      res.status(429).json({ error: "Execution rate limit reached. Please wait a few seconds." });
      return;
    }
    const language = typeof req.body?.language === "string" ? req.body.language : "";
    const code = typeof req.body?.code === "string" ? req.body.code : "";
    const stdin = typeof req.body?.stdin === "string" ? req.body.stdin : void 0;
    const timeoutMs = typeof req.body?.timeoutMs === "number" ? req.body.timeoutMs : 3e3;
    if (!language || !code.trim()) {
      res.status(400).json({ error: "Both language and non-empty code are required." });
      return;
    }
    try {
      const { executeSandboxedCode: executeSandboxedCode2 } = await Promise.resolve().then(() => (init_executor(), executor_exports));
      const result = await executeSandboxedCode2({ language, code, stdin, timeoutMs });
      res.json(result);
    } catch (error) {
      res.status(400).json({
        error: error instanceof Error ? error.message : "Code execution failed."
      });
    }
  });
  app.get("/api/admin/verify", requireAuth, requireAdmin, (req, res) => {
    res.json({
      authorized: true,
      email: req.user?.email,
      uid: req.user?.uid
    });
  });
  registerGithubRoutes(app);
}
function createApiApp() {
  const app = (0, import_express.default)();
  app.set("trust proxy", 1);
  app.use((req, _res, next) => {
    if (typeof req.body === "string") {
      try {
        req.body = req.body.trim() ? JSON.parse(req.body) : {};
      } catch {
      }
      req._body = true;
    } else if (req.body !== void 0) {
      req._body = true;
    }
    next();
  });
  app.use(import_express.default.json({ limit: "5mb" }));
  app.use((req, _res, next) => {
    const rawParam = req.query?.__path;
    const rawPath = Array.isArray(rawParam) ? rawParam.join("/") : rawParam;
    if (typeof rawPath === "string" && rawPath.length > 0) {
      const normalized = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
      const params = new URLSearchParams();
      for (const [k, v] of Object.entries(req.query)) {
        if (k === "__path") continue;
        if (Array.isArray(v)) {
          for (const item of v) params.append(k, String(item));
        } else if (v !== void 0) {
          params.append(k, String(v));
        }
      }
      const qs = params.toString();
      req.url = `/api${normalized}${qs ? `?${qs}` : ""}`;
    }
    next();
  });
  registerApiRoutes(app);
  app.use((err, _req, res, _next) => {
    console.error("Unhandled API error:", err);
    if (res.headersSent) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : "Internal server error."
    });
  });
  return app;
}

// src/server/vercelEntry.ts
var cachedApp = null;
function handler(req, res) {
  try {
    if (!cachedApp) {
      cachedApp = createApiApp();
    }
    return cachedApp(req, res);
  } catch (error) {
    console.error("Serverless API invocation error:", error);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(
        JSON.stringify({
          error: error instanceof Error ? error.message : "Internal server error."
        })
      );
    }
  }
}
if (module.exports && module.exports.default) { const fn = module.exports.default; Object.assign(fn, module.exports); module.exports = fn; }
