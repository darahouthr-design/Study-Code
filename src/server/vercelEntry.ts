import type { IncomingMessage, ServerResponse } from 'node:http';
import { createApiApp } from './app';

let cachedApp: ReturnType<typeof createApiApp> | null = null;

export default function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    if (!cachedApp) {
      cachedApp = createApiApp();
    }
    return cachedApp(req as never, res as never);
  } catch (error) {
    console.error('Serverless API invocation error:', error);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(
        JSON.stringify({
          error: error instanceof Error ? error.message : 'Internal server error.',
        })
      );
    }
  }
}
