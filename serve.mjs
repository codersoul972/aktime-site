// Aperçu local : sert dist/ comme GitHub Pages (`/privacy` → `privacy.html`, dossier → `index.html`, sinon `404.html`).
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const distDir = join(dirname(fileURLToPath(import.meta.url)), 'dist');
const port = Number(process.env.PORT ?? 4173);

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

function isFile(file) {
  return existsSync(file) && statSync(file).isFile();
}

function findFile(urlPath) {
  const requested = join(distDir, normalize(decodeURIComponent(urlPath)));
  if (!requested.startsWith(distDir)) return null;

  const candidates = urlPath.endsWith('/')
    ? [join(requested, 'index.html')]
    : [requested, `${requested}.html`, join(requested, 'index.html')];
  return candidates.find(isFile) ?? null;
}

const server = createServer((request, response) => {
  const urlPath = new URL(request.url, 'http://localhost').pathname;
  const file = findFile(urlPath);
  const servedFile = file ?? join(distDir, '404.html');

  response.writeHead(file ? 200 : 404, {
    'Content-Type': contentTypes[extname(servedFile)] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  response.end(readFileSync(servedFile));
});

server.listen(port, () => {
  console.log(`Aperçu du site : http://localhost:${port}`);
});
