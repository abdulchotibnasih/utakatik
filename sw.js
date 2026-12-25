/* UtakAtik: opens without internet. The page itself always comes fresh from the network when there is one; versioned libraries and font files are kept. */
const APP = 'utakatik-app-1', LIB = 'utakatik-lib-1';
const CORE = [
  'https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js',
  'https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js',
  'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.1.11/dist/index.global.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/4.2.1/jspdf.umd.min.js',
  'https://cdn.jsdelivr.net/npm/qrcode-generator@2.0.4/dist/qrcode.js',
  'https://cdn.jsdelivr.net/npm/pptxgenjs@4.0.1/dist/pptxgen.bundle.js',
  'https://cdn.jsdelivr.net/npm/mp4-muxer@5.2.2/build/mp4-muxer.js'
];
const KEEP = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'unpkg.com', 'fonts.gstatic.com'];
const far = u => fetch(new Request(u, { mode: 'cors', credentials: 'omit' }));
self.addEventListener('install', e => e.waitUntil((async () => {
  const app = await caches.open(APP), lib = await caches.open(LIB);
  await app.put('./', await fetch('./', { cache: 'no-cache' }));
  await Promise.all(CORE.map(async u => { try { if (!await lib.match(u)) { const r = await far(u); if (r.ok) await lib.put(u, r); } } catch (x) {} }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('utakatik-') && k !== APP && k !== LIB) await caches.delete(k);
  await self.clients.claim();
})()));
const soon = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('slow')), ms))]);
async function fresh(req, key) {
  const c = await caches.open(APP), had = await c.match(key), net = fetch(req, { cache: 'no-cache' }).then(async r => { if (r.ok) await c.put(key, r.clone()); return r; });
  net.catch(() => {});
  try { return await (had ? soon(net, 6000) : net); } catch (x) { if (had) return had; throw x; }
}
async function kept(u) { const c = await caches.open(LIB), had = await c.match(u); if (had) return had; const r = await far(u); if (r.ok) c.put(u, r.clone()); return r; }
async function sheet(u) { const c = await caches.open(LIB), had = await c.match(u), net = far(u).then(r => { if (r.ok) c.put(u, r.clone()); return r; }); if (!had) return net; net.catch(() => {}); return had; }
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || r.headers.has('range')) return;
  if (r.mode === 'navigate' && u.origin === location.origin) return e.respondWith(fresh('./', './'));
  if (u.origin === location.origin) return /\/hapus-latar\//.test(u.pathname) ? undefined : e.respondWith(fresh(u.href, u.pathname));
  if (u.host === 'fonts.googleapis.com') return e.respondWith(sheet(u.href));
  if (KEEP.includes(u.host)) return e.respondWith(kept(u.href));
});
