import { handleKairoHttp, type HttpReqLike, type HttpResLike } from '../src/server/kairoHandler';

export default async function handler(req: HttpReqLike, res: HttpResLike) {
  await handleKairoHttp(req, res);
}
