// Guarda la app en el teléfono para abrirla sin internet
const C = 'ft-app-12c5d59b58', F = ['./', 'app.js?v=afbc77f3bd', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('ft-app-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('datos.bin')) return;
  // la página: primero la red, para recibir mejoras; sin red, la copia guardada
  if (r.mode === 'navigate') return e.respondWith(fetch(r).catch(() => caches.open(C).then(c => c.match('./'))));
  e.respondWith(caches.open(C).then(c => c.match(r)).then(x => x || fetch(r)));
});
