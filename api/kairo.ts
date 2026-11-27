import { handleKairoHttp, type HttpReqLike, type HttpResLike } from '../src/server/kairoHandler';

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
        // Response stream already closed
      }
    }
  }
}
