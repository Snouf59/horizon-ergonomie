/* Horizon Ergonomie : cache hors ligne. Changer V a chaque publication pour forcer la mise a jour. */
const V = 'horizon-2026-12-30a';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // annuaire et Ameli : jamais mis en cache
  if (r.mode === 'navigate') { // page : la plus recente si le reseau repond, sinon la copie
    e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(V).then(k => k.put('index.html', c)); return x; }).catch(() => caches.match('index.html')));
    return;
  }
  // moteur de mesure (15 Mo) et lecteur PDF : gardes apres le premier usage
  e.respondWith(caches.match(r).then(h => h || fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(k => k.put(r, c)); } return x; })));
});
