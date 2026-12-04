import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleApiRequest } from './app';
import { sendJson } from './httpUtils';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    const handled = await handleApiRequest(req, res);
    if (!handled && !res.headersSent) {
      sendJson(res, 404, { error: 'API route not found.' });
    }
  } catch (error) {
    console.error('Serverless API invocation error:', error);
    if (!res.headersSent) {
      sendJson(res, 500, {
        error: error instanceof Error ? error.message : 'Internal server error.',
      });
    }
  }
}
