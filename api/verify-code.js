/**
 * api/verify-code.js
 * Vercel 无服务器函数：一次性邀请码验证（Supabase 数据库版）。
 *
 * 环境变量（在 Vercel 项目 Settings → Environment Variables 里配置）：
 *   SUPABASE_URL      形如 https://xxxx.supabase.co
 *   SUPABASE_ANON_KEY 你的项目 anon public key
 *
 * 前端会 POST { code } 到这里，返回 { ok, reason }。
 * reason: 'invalid' | 'used' | 'ok' | 'setup'
 */
export default async function handler(req, res) {
  // 只接受 POST
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, reason: 'invalid' });
    return;
  }

  const { SUPABASE_URL, SUPABASE_ANON_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    res.status(200).json({ ok: false, reason: 'setup' });
    return;
  }

  let body = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  } catch {
    body = {};
  }
  const code = String(body.code || '').trim().toUpperCase();
  if (!code) {
    res.status(200).json({ ok: false, reason: 'invalid' });
    return;
  }

  const headers = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
  };
  const base = `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/invite_codes`;

  try {
    // 1) 查询这个码
    const q = await fetch(`${base}?code=eq.${encodeURIComponent(code)}&select=code,used`, { headers });
    const rows = await q.json().catch(() => []);
    const entry = Array.isArray(rows) ? rows[0] : null;

    if (!entry) {
      res.status(200).json({ ok: false, reason: 'invalid' });
      return;
    }
    if (entry.used) {
      res.status(200).json({ ok: false, reason: 'used' });
      return;
    }

    // 2) 标记为已用（一次性）
    await fetch(`${base}?code=eq.${encodeURIComponent(code)}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ used: true, used_at: new Date().toISOString() }),
    });

    res.status(200).json({ ok: true, reason: 'ok' });
  } catch {
    res.status(200).json({ ok: false, reason: 'setup' });
  }
}
