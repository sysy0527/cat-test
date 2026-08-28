// 零依赖静态文件服务器 + 一次性邀请码验证接口（MVP）
// 启动：node serve.js （默认端口 4174）
import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = process.env.PORT || 4174;
const CODES_FILE = process.env.CODES_FILE || join(root, 'data', 'codes.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

// ---------- 邀请码存储 ----------
async function readCodes() {
  try {
    const raw = await readFile(CODES_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return { codes: [] };
  }
}

async function writeCodes(data) {
  await mkdir(dirname(CODES_FILE), { recursive: true });
  await writeFile(CODES_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// ---------- 验证邀请码 ----------
async function verifyCode(code, oneTimeUse) {
  const db = await readCodes();
  const upper = String(code || '').trim().toUpperCase();
  const entry = db.codes.find((c) => c.code === upper);
  if (!entry) return { ok: false, reason: 'invalid' };
  if (entry.used) return { ok: false, reason: 'used' };
  if (oneTimeUse) {
    entry.used = true;
    entry.usedAt = new Date().toISOString();
    await writeCodes(db);
  }
  return { ok: true, reason: 'ok' };
}

function sendJSON(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

async function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (chunk) => { data += chunk; if (data.length > 1e6) req.destroy(); });
    req.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); }
    });
    req.on('error', () => resolve({}));
  });
}

// ---------- HTTP 服务 ----------
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = decodeURIComponent(url.pathname);

    // 邀请码验证接口
    if (pathname === '/api/verify-code' && req.method === 'POST') {
      const body = await readBody(req);
      const result = await verifyCode(body.code, true); // MVP 固定一次性
      sendJSON(res, 200, result);
      return;
    }

    let filePath = pathname;
    if (filePath === '/') filePath = '/index.html';
    const resolved = normalize(join(root, filePath));
    if (!resolved.startsWith(root)) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    const data = await readFile(resolved);
    res.writeHead(200, {
      'Content-Type': MIME[extname(resolved)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
    } else {
      console.error(err);
      res.writeHead(500);
      res.end('Server Error');
    }
  }
});

server.listen(port, () => {
  console.log(`🐾 服务已启动: http://localhost:${port}`);
  console.log(`   邀请码文件: ${CODES_FILE}`);
});
