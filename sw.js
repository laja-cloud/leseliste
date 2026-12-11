const CACHE = 'leseliste-v2';
const FILES = ['./', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png', './icon.svg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Die App selbst: erst kurz im Netz nach einer neuen Version schauen, sonst aus dem Speicher (offline).
// Deine Bücher liegen NICHT hier, sondern im lokalen Speicher – sie sind davon nicht betroffen.
function fromNetwork(req, ms){
  return new Promise((resolve, reject) => {
    const t = setTimeout(reject, ms);
    fetch(req).then(res => { clearTimeout(t); res.ok ? resolve(res) : reject(); }, () => { clearTimeout(t); reject(); });
  });
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate'){
    e.respondWith(fromNetwork(req, 3000).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
