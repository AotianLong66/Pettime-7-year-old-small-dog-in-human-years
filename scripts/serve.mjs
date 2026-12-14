import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public', import.meta.url));
const port = Number(process.env.PORT || 3000);
const host = process.env.PAWYEARS_BIND || '127.0.0.1';
const types = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.zip': 'application/zip',
};

const server = createServer(async (request, response) => {
  const send = (path, status = 200, headers = {}) => {
    response.writeHead(status, {
      'Content-Type': types[extname(path)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-cache',
      ...headers,
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(path).on('error', () => response.destroy()).pipe(response);
  };

  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  try {
    const url = new URL(request.url, 'http://localhost');
    const path = decodeURIComponent(url.pathname);
    const archive = process.env.PAWYEARS_SOURCE_ZIP;
    if (path === '/downloads/pawyears.zip' && archive && (await stat(archive)).isFile()) {
      send(archive, 200, { 'Content-Disposition': 'attachment; filename="pawyears.zip"' });
      return;
    }

    const target = resolve(root, `.${path}`);
    if (target !== root && !target.startsWith(root + sep)) throw new Error('Path outside the site.');
    if (['_headers', '_redirects'].includes(path.slice(1))) throw new Error('Deployment config.');
    const info = await stat(target);

    if (info.isDirectory() && !url.pathname.endsWith('/')) {
      response.writeHead(308, { Location: url.pathname + '/' + url.search }).end();
    } else if (info.isFile() && path.endsWith('/index.html')) {
      response.writeHead(308, { Location: url.pathname.slice(0, -10) + url.search }).end();
    } else if (info.isFile()) {
      send(target, path === '/404.html' ? 404 : 200);
    } else if ((await stat(resolve(target, 'index.html'))).isFile()) {
      send(resolve(target, 'index.html'));
    } else {
      throw new Error('Page missing.');
    }
  } catch {
    send(resolve(root, '404.html'), 404);
  }
});

server.listen(port, host, () => console.log(`PawYears is listening on http://${host}:${port}/`));
