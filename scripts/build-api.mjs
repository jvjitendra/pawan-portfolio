import { build } from 'esbuild';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

await build({
  stdin: {
    contents: `
import { handleKairoHttp, type HttpReqLike, type HttpResLike } from './src/server/kairoHandler.ts';

export default async function handler(req: HttpReqLike, res: HttpResLike) {
  try {
    await handleKairoHttp(req, res);
  } catch (err) {
    console.error('[KAIRO] Unhandled API route error:', err instanceof Error ? err.message : String(err));
    try {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Unable to process Kairo request right now.' }));
    } catch {
      try {
        res.end();
      } catch {
        // Response already closed
      }
    }
  }
}
`,
    resolveDir: rootDir,
    loader: 'ts'
  },
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'esm',
  minifySyntax: true,
  minifyWhitespace: true,
  banner: {
    js: '// Generated from src/server/kairoHandler.ts via scripts/build-api.mjs — pure ESM bundle for Vercel Node.js runtime.'
  },
  outfile: resolve(rootDir, 'api', 'kairo.mjs')
});

console.log('Built pure ESM Vercel serverless bundle: api/kairo.mjs');
