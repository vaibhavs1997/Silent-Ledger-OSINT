import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve('dist');
const configPath = fileURLToPath(new URL('../vercel.json', import.meta.url));
const config = JSON.parse(await readFile(configPath, 'utf8'));
const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpeg', 'image/jpeg'],
  ['.jpg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.webp', 'image/webp'],
  ['.woff', 'font/woff'],
  ['.woff2', 'font/woff2'],
  ['.xml', 'application/xml; charset=utf-8'],
]);

const server = createServer(async (request, response) => {
  // HSTS is configured at the Vercel project layer and confirmed on production.
  response.setHeader('Strict-Transport-Security', 'max-age=63072000');
  response.setHeader('Cache-Control', 'no-store');

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let requestedPath;
  try {
    requestedPath = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  for (const rule of config.headers) {
    if (rule.source === '/(.*)' || rule.source === requestedPath) {
      for (const header of rule.headers) response.setHeader(header.key, header.value);
    }
  }

  if (!requestedPath.endsWith('/') && !path.extname(requestedPath)) {
    response
      .writeHead(308, {
        Location: `${requestedPath}/${request.url?.includes('?') ? request.url.slice(request.url.indexOf('?')) : ''}`,
      })
      .end();
    return;
  }

  let filePath = path.resolve(root, `.${requestedPath}`);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403).end();
    return;
  }

  try {
    const info = await stat(filePath);
    if (info.isDirectory()) filePath = path.join(filePath, 'index.html');
    else if (!info.isFile()) throw new Error('Requested path is not a file.');
    await stat(filePath);
    if (!response.hasHeader('Content-Type')) {
      response.setHeader(
        'Content-Type',
        contentTypes.get(path.extname(filePath)) ?? 'application/octet-stream',
      );
    }
    response.writeHead(200);
  } catch {
    filePath = path.join(root, '404.html');
    try {
      await stat(filePath);
    } catch {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(404, { 'Content-Type': contentTypes.get('.html') });
  }

  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(filePath).pipe(response);
});

const port = Number(process.env.PORT ?? 4173);
server.listen(port, '127.0.0.1', () => {
  process.stdout.write(`Candidate static site listening on http://127.0.0.1:${port}\n`);
});
