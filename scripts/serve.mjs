// Serves the exported site from ./out the way a static host would.
// The Playwright tests start it, and it is handy for a last look before deploying.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = resolve(process.argv[2] ?? 'out');
const port = Number(process.env.PORT ?? 4173);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};
const textTypes = new Set(['.html', '.css', '.js', '.json', '.txt', '.xml', '.svg']);

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

async function send(req, res, status, file) {
  const ext = extname(file);
  let body = await readFile(file);
  const headers = {
    'Content-Type': types[ext] ?? 'application/octet-stream',
    'Cache-Control': file.includes(`${sep}_next${sep}static${sep}`)
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=0, must-revalidate',
  };
  if (textTypes.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')) {
    body = gzipSync(body);
    headers['Content-Encoding'] = 'gzip';
    headers['Vary'] = 'Accept-Encoding';
  }
  res.writeHead(status, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const target = resolve(join(root, decodeURIComponent(pathname)));

  if (target !== root && !target.startsWith(root + sep)) {
    res.writeHead(403).end();
    return;
  }

  if (await isFile(target)) return send(req, res, 200, target);

  const index = join(target, 'index.html');
  if (await isFile(index)) {
    if (!pathname.endsWith('/')) {
      res.writeHead(308, { Location: `${pathname}/` }).end();
      return;
    }
    return send(req, res, 200, index);
  }

  return send(req, res, 404, join(root, '404.html'));
}).listen(port, () => {
  console.log(`Serving ${root} at http://localhost:${port}`);
});
