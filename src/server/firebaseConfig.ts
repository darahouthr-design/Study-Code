import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export interface ServerFirebaseConfig {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId: string;
}

const DEFAULT_CONFIG: ServerFirebaseConfig = {
  projectId: 'gen-lang-client-0040046163',
  apiKey: '',
  firestoreDatabaseId: 'ai-studio-578135c2-33f8-4945-926d-6fc06549f759',
};

function loadFirebaseConfig(): ServerFirebaseConfig {
  const candidates = [path.resolve(process.cwd(), 'firebase-applet-config.json')];
  try {
    if (typeof import.meta?.url === 'string') {
      candidates.push(
        path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../firebase-applet-config.json')
      );
    }
  } catch {
    // Ignore in bundled CJS environments where import.meta.url is unavailable
  }

  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(raw) as Partial<ServerFirebaseConfig>;
        if (parsed.projectId) {
          return {
            projectId: parsed.projectId,
            apiKey: parsed.apiKey || '',
            firestoreDatabaseId: parsed.firestoreDatabaseId || DEFAULT_CONFIG.firestoreDatabaseId,
          };
        }
      }
    } catch {
      // Try next candidate path or fallback
    }
  }

  return {
    projectId: process.env.FIREBASE_PROJECT_ID || DEFAULT_CONFIG.projectId,
    apiKey: process.env.FIREBASE_API_KEY || DEFAULT_CONFIG.apiKey,
    firestoreDatabaseId: process.env.FIRESTORE_DATABASE_ID || DEFAULT_CONFIG.firestoreDatabaseId,
  };
}

export const firebaseConfig: ServerFirebaseConfig = loadFirebaseConfig();
