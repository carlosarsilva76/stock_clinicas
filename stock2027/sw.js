/* Stock Clínicas 2027 · service worker
   Rede primeiro: abre sempre a versão mais recente quando há internet
   (acaba o problema "a app não atualiza"); sem internet mostra a última
   versão guardada. Os dados vêm sempre do Supabase (não ficam em cache). */
const CACHE = 'stock2027-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); }
    return res;
  }).catch(() => caches.match(r)));
});
