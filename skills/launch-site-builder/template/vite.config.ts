import { defineConfig, type Plugin, type Connect } from 'vite';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { nodeWaitlist } from './api/_lib/node';
import { resetRateLimit } from './api/_lib/handler';
import { getStore, MemoryStore } from './api/_lib/store';

// Serves the Vercel Function locally (vite dev and vite preview), so the
// waitlist form works end to end without the Vercel CLI.
function waitlistApi(mode: string): Plugin {
  const mw: Connect.NextHandleFunction = (req, res, next) => {
    const url = req.url ?? '';
    if (url.startsWith('/api/waitlist')) {
      nodeWaitlist(req, res).catch(next);
      return;
    }
    // Test-only helper to reset state between Playwright tests.
    if (mode !== 'production' && url.startsWith('/api/__test/reset') && req.method === 'POST') {
      resetRateLimit();
      const store = getStore();
      if (url.includes('store=1') && store instanceof MemoryStore) store.clear();
      res.statusCode = 204;
      res.end();
      return;
    }
    // Test-only: read what the in-memory store holds.
    if (mode !== 'production' && url.startsWith('/api/__test/entries') && req.method === 'GET') {
      const store = getStore();
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(store instanceof MemoryStore ? store.all() : []));
      return;
    }
    next();
  };
  return {
    name: 'tokenometer-waitlist-api',
    configureServer(server) {
      server.middlewares.use(mw);
    },
    configurePreviewServer(server) {
      server.middlewares.use(mw);
    },
  };
}

// `vite preview` serves files uncompressed; real hosts (Vercel) send gzip/brotli.
// Compress text assets in preview so local Lighthouse and traces match production.
function previewCompression(): Plugin {
  const cache = new Map<string, Buffer>();
  const types: Record<string, string> = {
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
  };
  return {
    name: 'tokenometer-preview-gzip',
    configurePreviewServer(server) {
      const root = resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' || !String(req.headers['accept-encoding'] ?? '').includes('gzip')) return next();
        const path = (req.url ?? '/').split(/[?#]/)[0];
        const file = path === '/' ? '/index.html' : path;
        const ext = extname(file);
        if (!types[ext] || file.includes('..')) return next();
        const abs = join(root, file);
        if (!existsSync(abs)) return next();
        const key = `${abs}:${statSync(abs).mtimeMs}`;
        let gz = cache.get(key);
        if (!gz) {
          gz = gzipSync(readFileSync(abs), { level: 9 });
          cache.set(key, gz);
        }
        res.setHeader('Content-Type', types[ext]);
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Vary', 'Accept-Encoding');
        res.setHeader('Cache-Control', file.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache');
        res.end(gz);
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [waitlistApi(mode), previewCompression()],
  define: {
    // Test hooks (window.__tkm) exist in dev and test builds only.
    __TEST_HOOKS__: JSON.stringify(mode !== 'production'),
  },
  build: {
    target: 'es2022',
    modulePreload: { polyfill: false },
    assetsInlineLimit: 0,
    reportCompressedSize: true,
  },
  server: { port: 5173 },
}));
