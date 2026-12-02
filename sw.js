// Service worker do Portal de Automações (PWA)
// Páginas: rede primeiro (sempre a versão mais nova); sem internet, usa a última cópia salva.
// Chamadas ao Power Automate e a outros sites NÃO passam por aqui (dados sempre ao vivo).
const VERSAO = 'trc-v1';
const BASE = ['./', './main.html', './compras-trc.html', './rateio-trc.html', './almoxarifado-trc.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(VERSAO).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./main.html')))
  );
});
