// Adapts Node's IncomingMessage/ServerResponse (Vercel Node runtime, Vite
// middleware) to the framework-free handler.

import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleWaitlist, MAX_BODY_BYTES } from './handler';

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    // Keep at most a little past the limit (so the handler can answer 413),
    // slicing a large chunk rather than dropping it.
    const cap = MAX_BODY_BYTES + 1024;
    let kept = 0;
    const chunks: Buffer[] = [];
    req.on('data', (c: Buffer) => {
      if (kept >= cap) return;
      const part = c.length > cap - kept ? c.subarray(0, cap - kept) : c;
      chunks.push(part);
      kept += part.length;
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

export async function nodeWaitlist(req: IncomingMessage, res: ServerResponse) {
  const fwd = req.headers['x-forwarded-for'];
  const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
  // Vercel may have already parsed the body; prefer the raw stream when available.
  const pre = (req as IncomingMessage & { body?: unknown }).body;
  let rawBody: string;
  if (typeof pre === 'string') rawBody = pre;
  else if (pre && typeof pre === 'object' && !Buffer.isBuffer(pre)) {
    const ct = String(req.headers['content-type'] ?? '');
    rawBody = ct.includes('json') ? JSON.stringify(pre) : new URLSearchParams(pre as Record<string, string>).toString();
  } else if (Buffer.isBuffer(pre)) rawBody = pre.toString('utf8');
  else rawBody = await readBody(req);

  const out = await handleWaitlist({
    method: req.method ?? 'GET',
    contentType: String(req.headers['content-type'] ?? ''),
    accept: String(req.headers.accept ?? ''),
    ip,
    rawBody,
  });
  res.statusCode = out.status;
  for (const [k, v] of Object.entries(out.headers)) res.setHeader(k, v);
  res.end(out.body);
}
