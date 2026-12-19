/* KabelbauMeister service worker (build 127)
   Keeps the app working offline and installs updates only when the user presses "Install and restart".
   A new copy of this file is downloaded in the background; it waits (no skipWaiting on install) until the page asks. */
const BUILD = 127;
const CACHE = 'kbm-shell-' + BUILD;
const EXTRA = ['./manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon-32.png'];

/* The page is downloaded once (it is 5 MB) and kept under both its names, with a few tries if the network hiccups.
   The icons are nice to have: a failed icon never stops an update from installing. */
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    let err = null;
    for (let i = 0; i < 4; i++) {
      try {
        const r = await fetch(new Request('./index.html', { cache: 'reload' }));
        if (!r.ok) throw new Error('index.html answered ' + r.status);
        await c.put('./index.html', r.clone()); await c.put('./', r); err = null; break;
      } catch (x) { err = x; await new Promise(res => setTimeout(res, 1500 * (i + 1))); }
    }
    if (err) throw err;
    await Promise.all(EXTRA.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
  })());
});
self.addEventListener('message', e => {
  const d = e.data;
  if (d === 'SKIP_WAITING' || (d && d.type === 'SKIP_WAITING')) self.skipWaiting();
  else if (d && d.type === 'GET_BUILD' && e.source) e.source.postMessage({ type: 'BUILD', build: BUILD });
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('kbm-shell-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;                         // the database, fonts and vendor sites go straight to the network
  if (/\/(version\.json|sw\.js)$/.test(u.pathname)) return;               // never cached: this is how a new build is noticed
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
