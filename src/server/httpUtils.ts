import type { IncomingMessage, ServerResponse } from 'node:http';

export class HttpRequestError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  if (res.headersSent) return;
  const body = JSON.stringify(payload);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(body);
}

export function sendHtml(res: ServerResponse, status: number, html: string): void {
  if (res.headersSent) return;
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(html);
}

export function appendSetCookie(res: ServerResponse, cookieValue: string): void {
  const existing = res.getHeader('Set-Cookie');
  if (!existing) {
    res.setHeader('Set-Cookie', [cookieValue]);
    return;
  }
  if (Array.isArray(existing)) {
    res.setHeader('Set-Cookie', [...existing.map(String), cookieValue]);
    return;
  }
  res.setHeader('Set-Cookie', [String(existing), cookieValue]);
}

export function getFirstHeader(req: IncomingMessage, name: string): string {
  const val = req.headers[name.toLowerCase()];
  if (Array.isArray(val)) return val[0] || '';
  return typeof val === 'string' ? val : '';
}

export function getClientIp(req: IncomingMessage): string {
  const forwarded = getFirstHeader(req, 'x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = getFirstHeader(req, 'x-real-ip');
  if (realIp) return realIp.trim();
  return req.socket?.remoteAddress || 'anonymous';
}

export function getAppBaseUrl(req: IncomingMessage): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/$/, '');
  }
  const forwardedProto = getFirstHeader(req, 'x-forwarded-proto').split(',')[0]?.trim();
  const proto = forwardedProto || (req.headers.host?.includes('localhost') ? 'http' : 'https');
  const host =
    getFirstHeader(req, 'x-forwarded-host').split(',')[0]?.trim() ||
    getFirstHeader(req, 'host') ||
    'localhost:3000';
  return `${proto}://${host}`;
}

export function resolveApiRequestUrl(req: IncomingMessage): {
  pathname: string;
  searchParams: URLSearchParams;
} {
  const rawUrl = req.url || '/';
  const parsed = new URL(rawUrl, 'http://localhost');
  const searchParams = new URLSearchParams(parsed.searchParams);

  const rawOverride = searchParams.get('__path');
  if (rawOverride !== null) {
    searchParams.delete('__path');
    const cleaned = rawOverride.trim().replace(/^\/+/, '/');
    if (cleaned === '/__github_callback' || cleaned === '__github_callback') {
      return { pathname: '/auth/github/callback', searchParams };
    }
    const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
    const trimmed = normalized.length > 1 ? normalized.replace(/\/+$/, '') : normalized;
    const pathname = trimmed.startsWith('/api/') || trimmed === '/api' ? trimmed : `/api${trimmed}`;
    return { pathname, searchParams };
  }

  const pathname = parsed.pathname.length > 1 ? parsed.pathname.replace(/\/+$/, '') : parsed.pathname;
  return { pathname, searchParams };
}

/**
 * Safely reads and parses a JSON request body without ever mutating read-only
 * getters (such as VercelRequest.body) or failing if the runtime already parsed the body.
 */
export async function readJsonBody(
  req: IncomingMessage,
  maxBytes = 5 * 1024 * 1024
): Promise<Record<string, unknown>> {
  // Check if the hosting runtime (e.g. Vercel or Express) already parsed req.body.
  try {
    const maybeBody = (req as IncomingMessage & { body?: unknown }).body;
    if (maybeBody !== undefined) {
      if (maybeBody === null) return {};
      if (typeof maybeBody === 'string') {
        const trimmed = maybeBody.trim();
        if (!trimmed) return {};
        const parsed = JSON.parse(trimmed);
        return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
      }
      if (Buffer.isBuffer(maybeBody)) {
        const text = maybeBody.toString('utf8').trim();
        if (!text) return {};
        const parsed = JSON.parse(text);
        return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
      }
      if (typeof maybeBody === 'object') {
        return maybeBody as Record<string, unknown>;
      }
    }
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new HttpRequestError(400, 'Invalid JSON request body.');
    }
    // If accessing req.body getter itself failed, fall back to reading raw stream if readable.
  }

  if (req.readableEnded) {
    return {};
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  try {
    for await (const chunk of req) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > maxBytes) {
        throw new HttpRequestError(413, 'Request payload too large.');
      }
      chunks.push(buf);
    }
  } catch (err) {
    if (err instanceof HttpRequestError) throw err;
    return {};
  }

  if (chunks.length === 0) return {};
  const rawText = Buffer.concat(chunks).toString('utf8').trim();
  if (!rawText) return {};

  try {
    const parsed = JSON.parse(rawText);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
  } catch {
    throw new HttpRequestError(400, 'Invalid JSON request body.');
  }
}
