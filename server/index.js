import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApiMiddleware } from './api.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const ROOT_DIR = path.resolve(__dirname, '..');
const PORT = process.env.PORT || 3000;

const apiMiddleware = createApiMiddleware();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  apiMiddleware(req, res, () => {
    const baseDir = fs.existsSync(DIST_DIR) ? DIST_DIR : ROOT_DIR;
    const cleanUrl = (req.url || '/').split('?')[0];
    const targetPath = path.join(baseDir, cleanUrl === '/' ? 'index.html' : cleanUrl);

    if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
      const ext = path.extname(targetPath).toLowerCase();
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
      fs.createReadStream(targetPath).pipe(res);
    } else {
      const fallback = path.join(baseDir, 'index.html');
      if (fs.existsSync(fallback)) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        fs.createReadStream(fallback).pipe(res);
      } else {
        res.statusCode = 404;
        res.end('Not Found');
      }
    }
  });
});

server.listen(PORT, () => {
  console.log(`✦ Simurg Node.js Sunucusu çalışıyor: http://localhost:${PORT}`);
});
