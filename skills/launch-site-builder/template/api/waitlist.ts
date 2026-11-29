// Vercel Function: POST /api/waitlist
import type { IncomingMessage, ServerResponse } from 'node:http';
import { nodeWaitlist } from './_lib/node';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  return nodeWaitlist(req, res);
}
