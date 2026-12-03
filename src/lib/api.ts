/**
 * Safely parse a fetch Response body as JSON.
 * Prevents cryptic `SyntaxError: Unexpected token ... is not valid JSON`
 * when a proxy, CDN, or static host returns HTML or plain text (e.g. 404/502).
 */
export async function readApiJson<T = Record<string, unknown>>(res: Response): Promise<T> {
  const text = await res.text();
  if (!text) {
    return {} as T;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    const trimmed = text.trim();
    const isHtmlOr404 =
      trimmed.startsWith('<') ||
      trimmed.toLowerCase().includes('page could not be found') ||
      res.status === 404;

    if (isHtmlOr404) {
      throw new Error(
        `Backend API route is unavailable on this host (HTTP ${res.status}). Deploy the /api server handler or redeploy with vercel.json.`
      );
    }

    throw new Error(`Unexpected server response (HTTP ${res.status}): ${trimmed.slice(0, 120)}`);
  }
}
