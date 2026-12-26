// SECRET BOX API — Cloudflare Pages Function, D1 storage.
// Rules baked in: no identity reveal for money, no fake messages, no claim of full anonymity
// to the platform (a hashed IP + device token are kept for abuse only), reporting + blocking.

const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
const MAX_BODY = 500;
const CATEGORIES = new Set(['confession','crush','question','advice','opinion','joke','random']);

function rid(len) {
  const a = new Uint8Array(len); crypto.getRandomValues(a);
  let s = ''; for (const b of a) s += ALPHABET[b % ALPHABET.length]; return s;
}
async function sha256hex(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function b64url(bytes) {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function context_purge(env) { maybePurge(env); }
function json(obj, status = 200, extra = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });
}

let PEPPER = null;
async function pepper(env) {
  if (PEPPER) return PEPPER;
  let row = await env.DB.prepare('SELECT v FROM meta WHERE k=?').bind('pepper').first();
  if (!row) {
    const v = rid(32);
    await env.DB.prepare('INSERT OR IGNORE INTO meta(k,v) VALUES(?,?)').bind('pepper', v).run();
    row = await env.DB.prepare('SELECT v FROM meta WHERE k=?').bind('pepper').first();
  }
  PEPPER = row ? row.v : 'x';
  return PEPPER;
}
async function ipHash(env, request) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const p = await pepper(env);
  return (await sha256hex(p + '|' + ip)).slice(0, 20);
}

// Sliding-window-ish counter. Returns true when the action is allowed.
async function allow(env, key, limit, windowSec) {
  const now = Date.now();
  const row = await env.DB.prepare('SELECT n, ts FROM rate WHERE k=?').bind(key).first();
  if (!row || now - row.ts > windowSec * 1000) {
    await env.DB.prepare('INSERT INTO rate(k,n,ts) VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=1, ts=?')
      .bind(key, now, now).run();
    return true;
  }
  if (row.n >= limit) return false;
  await env.DB.prepare('UPDATE rate SET n=n+1 WHERE k=?').bind(key).run();
  return true;
}

const THREAT = [
  'اقتلك','هقتلك','هذبحك','هحرقك','اقطعك','انتحر','اقتل نفسك',
  'kill yourself','kys','i will kill you',
];
const SLUR = [
  'كسمك','شرموط','عرص','خول','قحبة','نيك','كلب','حمار','غبي','حقير',
  'nigger','faggot','retard','whore','slut','bitch','cunt','motherfucker',
];
const URL_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|ly|me|co|app|dev|xyz|link|info|shop|site)\b)/i;

function cleanBody(raw) {
  let s = String(raw || '').replace(/\r\n/g, '\n');
  s = s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
  s = s.replace(/[ \t]{3,}/g, '  ');
  s = s.replace(/\n{4,}/g, '\n\n\n').trim();
  return s;
}
function screen(text) {
  const low = text.toLowerCase();
  if (URL_RE.test(text)) return 'links';
  for (const w of THREAT) if (low.includes(w)) return 'threat';
  for (const w of SLUR) if (low.includes(w)) return 'slur';
  const letters = text.replace(/[^A-Za-z\u0600-\u06FF]/g, '');
  if (letters.length > 12) {
    const uniq = new Set(letters.toLowerCase()).size;
    if (uniq <= 3) return 'spam';
  }
  return null;
}


// Opportunistic retention purge: hashed IPs and device ids go after 30 days,
// rate counters after two days. Runs on a small fraction of requests so the
// privacy page's retention claim stays true without a cron.
async function maybePurge(env) {
  if (Math.random() > 0.04) return;
  const now = Date.now();
  try {
    await env.DB.prepare('UPDATE messages SET ip_hash=NULL, device=NULL WHERE created_at < ? AND ip_hash IS NOT NULL')
      .bind(now - 30 * 86400 * 1000).run();
    await env.DB.prepare('UPDATE boxes SET ip_hash=NULL WHERE created_at < ? AND ip_hash IS NOT NULL')
      .bind(now - 30 * 86400 * 1000).run();
    await env.DB.prepare('DELETE FROM rate WHERE ts < ?').bind(now - 2 * 86400 * 1000).run();
  } catch (e) { /* purge must never break a send */ }
}

async function readJson(request) {
  try { return await request.json(); } catch { return null; }
}

async function createBox(request, env) {
  const body = await readJson(request);
  if (!body) return json({ error: 'bad_request' }, 400);
  if (body.age !== 1) return json({ error: 'age' }, 403);
  const ip = await ipHash(env, request);
  if (!(await allow(env, 'cb:' + ip, 8, 3600))) return json({ error: 'slow_down' }, 429);

  let name = String(body.name || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 40);
  if (name.length && name.length < 2) name = '';
  const id = rid(8);
  const ownerKey = b64url(crypto.getRandomValues(new Uint8Array(24)));
  const ownerHash = await sha256hex(ownerKey);
  await env.DB.prepare('INSERT INTO boxes(id,name,owner_hash,created_at,closed,msg_count,ip_hash) VALUES(?,?,?,?,0,0,?)')
    .bind(id, name, ownerHash, Date.now(), ip).run();
  return json({ ok: true, id, name, ownerKey });
}

async function getBox(id, env) {
  const b = await env.DB.prepare('SELECT id,name,closed,msg_count,created_at FROM boxes WHERE id=?').bind(id).first();
  if (!b) return json({ error: 'not_found' }, 404);
  return json({ ok: true, box: { id: b.id, name: b.name, closed: !!b.closed, count: b.msg_count } });
}

async function sendMessage(request, env) {
  const body = await readJson(request);
  if (!body) return json({ error: 'bad_request' }, 400);
  if (body.age !== 1) return json({ error: 'age' }, 403);
  const boxId = String(body.boxId || '').slice(0, 32);
  const device = String(body.device || '').replace(/[^a-z0-9]/gi, '').slice(0, 40);
  const category = CATEGORIES.has(body.category) ? body.category : 'random';
  const text = cleanBody(body.body);
  if (!text) return json({ error: 'empty' }, 400);
  if (text.length > MAX_BODY) return json({ error: 'too_long', max: MAX_BODY }, 400);

  const box = await env.DB.prepare('SELECT id,closed FROM boxes WHERE id=?').bind(boxId).first();
  if (!box) return json({ error: 'not_found' }, 404);
  if (box.closed) return json({ error: 'closed' }, 403);

  const ip = await ipHash(env, request);
  if (device) {
    const blk = await env.DB.prepare('SELECT 1 AS b FROM blocked WHERE box_id=? AND device=?').bind(boxId, device).first();
    if (blk) return json({ error: 'blocked' }, 403);
  }
  const why = screen(text);
  if (why) return json({ error: why }, 400);

  if (!(await allow(env, `m:${boxId}:${ip}`, 5, 600))) return json({ error: 'slow_down' }, 429);
  if (!(await allow(env, `mi:${ip}`, 30, 3600))) return json({ error: 'slow_down' }, 429);
  if (!(await allow(env, `md:${boxId}`, 400, 86400))) return json({ error: 'box_full_today' }, 429);

  const mid = rid(14);
  await env.DB.prepare('INSERT INTO messages(id,box_id,body,category,created_at,ip_hash,device,status) VALUES(?,?,?,?,?,?,?,?)')
    .bind(mid, boxId, text, category, Date.now(), ip, device || '', 'ok').run();
  await env.DB.prepare('UPDATE boxes SET msg_count=msg_count+1 WHERE id=?').bind(boxId).run();
  context_purge(env);
  return json({ ok: true, id: mid });
}

async function ownerBox(body, env) {
  const boxId = String(body.boxId || '').slice(0, 32);
  const key = String(body.ownerKey || '');
  if (!boxId || !key) return null;
  const b = await env.DB.prepare('SELECT * FROM boxes WHERE id=?').bind(boxId).first();
  if (!b) return null;
  if ((await sha256hex(key)) !== b.owner_hash) return null;
  return b;
}

async function inbox(request, env) {
  const body = await readJson(request);
  if (!body) return json({ error: 'bad_request' }, 400);
  const b = await ownerBox(body, env);
  if (!b) return json({ error: 'denied' }, 403);
  const rows = await env.DB.prepare(
    'SELECT id,body,category,created_at,status FROM messages WHERE box_id=? AND status != ? ORDER BY created_at DESC LIMIT 300'
  ).bind(b.id, 'deleted').all();
  const out = (rows.results || []).map(m => ({
    id: m.id, body: m.body, category: m.category, at: m.created_at, status: m.status,
  }));
  return json({ ok: true, box: { id: b.id, name: b.name, closed: !!b.closed, count: b.msg_count }, messages: out });
}

async function ownerAction(request, env) {
  const body = await readJson(request);
  if (!body) return json({ error: 'bad_request' }, 400);
  const b = await ownerBox(body, env);
  if (!b) return json({ error: 'denied' }, 403);
  const action = String(body.action || '');

  if (action === 'rename') {
    let name = String(body.name || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 40);
    await env.DB.prepare('UPDATE boxes SET name=? WHERE id=?').bind(name, b.id).run();
    return json({ ok: true, name });
  }
  if (action === 'close') {
    const closed = body.closed ? 1 : 0;
    await env.DB.prepare('UPDATE boxes SET closed=? WHERE id=?').bind(closed, b.id).run();
    return json({ ok: true, closed: !!closed });
  }
  if (action === 'delete' || action === 'report' || action === 'block') {
    const mid = String(body.messageId || '').slice(0, 32);
    const m = await env.DB.prepare('SELECT id,device,status FROM messages WHERE id=? AND box_id=?').bind(mid, b.id).first();
    if (!m) return json({ error: 'not_found' }, 404);
    if (action === 'delete') {
      await env.DB.prepare('DELETE FROM messages WHERE id=?').bind(mid).run();
      return json({ ok: true, deleted: true });
    }
    if (action === 'report') {
      await env.DB.prepare('UPDATE messages SET status=? WHERE id=?').bind('reported', mid).run();
      if (m.device) {
        await env.DB.prepare('INSERT OR IGNORE INTO blocked(box_id,device,created_at) VALUES(?,?,?)')
          .bind(b.id, m.device, Date.now()).run();
      }
      return json({ ok: true, reported: true, blockedSender: !!m.device });
    }
    // block: block the sender device on this box and drop the message
    if (m.device) {
      await env.DB.prepare('INSERT OR IGNORE INTO blocked(box_id,device,created_at) VALUES(?,?,?)')
        .bind(b.id, m.device, Date.now()).run();
    }
    await env.DB.prepare('DELETE FROM messages WHERE id=?').bind(mid).run();
    return json({ ok: true, blocked: !!m.device });
  }
  return json({ error: 'unknown_action' }, 400);
}

async function stats(env) {
  const b = await env.DB.prepare('SELECT COUNT(*) AS n FROM boxes').first();
  const m = await env.DB.prepare('SELECT COUNT(*) AS n FROM messages').first();
  return json({ ok: true, boxes: b ? b.n : 0, messages: m ? m.n : 0 }, 200, { 'cache-control': 'public, max-age=60' });
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api/, '').replace(/\/+$/, '') || '/';
  const method = request.method;
  try {
    if (method === 'POST' && path === '/box') return await createBox(request, env);
    if (method === 'POST' && path === '/msg') return await sendMessage(request, env);
    if (method === 'POST' && path === '/inbox') return await inbox(request, env);
    if (method === 'POST' && path === '/owner') return await ownerAction(request, env);
    if (method === 'GET' && path === '/stats') return await stats(env);
    const m = path.match(/^\/box\/([a-z0-9]{4,32})$/);
    if (method === 'GET' && m) return await getBox(m[1], env);
    return json({ error: 'not_found' }, 404);
  } catch (e) {
    return json({ error: 'server', detail: String(e && e.message || e).slice(0, 200) }, 500);
  }
}
