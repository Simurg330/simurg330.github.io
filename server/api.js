import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MESSAGES_FILE = path.join(__dirname, 'messages.json');

function readMessages() {
  try {
    if (!fs.existsSync(MESSAGES_FILE)) return [];
    return JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

function saveMessage(entry) {
  const list = readMessages();
  list.unshift(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

/**
 * Node.js API Layer Middleware
 * Works both inside Vite Dev Server (`npm run dev`) and standalone Node HTTP Server (`npm start`)
 */
export function createApiMiddleware() {
  return (req, res, next) => {
    if (!req.url || !req.url.startsWith('/api/')) {
      return next();
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method === 'GET' && req.url === '/api/health') {
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          status: 'ok',
          service: 'Simurg Node.js API Layer',
          architecture: 'Layered Frontend + Node.js Runtime',
          timestamp: new Date().toISOString()
        })
      );
      return;
    }

    if (req.method === 'GET' && req.url === '/api/messages') {
      res.statusCode = 200;
      res.end(JSON.stringify({ count: readMessages().length }));
      return;
    }

    if (req.method === 'POST' && req.url === '/api/contact') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk.toString();
      });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body || '{}');
          const name = (payload.name || '').trim();
          const email = (payload.email || '').trim();
          const subject = (payload.subject || 'Genel İletişim').trim();
          const message = (payload.message || '').trim();

          if (!name || !email || !message) {
            res.statusCode = 400;
            res.end(
              JSON.stringify({
                success: false,
                error: 'Lütfen ad, e-posta ve mesaj alanlarını doldurun.'
              })
            );
            return;
          }

          const record = {
            id: `msg_${Date.now()}`,
            name,
            email,
            subject,
            message,
            createdAt: new Date().toISOString()
          };

          saveMessage(record);

          res.statusCode = 200;
          res.end(
            JSON.stringify({
              success: true,
              message: 'Mesajınız Node.js katmanı üzerinden başarıyla kaydedildi.',
              data: { id: record.id, createdAt: record.createdAt }
            })
          );
        } catch {
          res.statusCode = 400;
          res.end(
            JSON.stringify({
              success: false,
              error: 'Geçersiz istek formatı.'
            })
          );
        }
      });
      return;
    }

    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'API endpoint bulunamadı.' }));
  };
}
