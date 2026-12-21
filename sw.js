// Service worker di Da Me (Fase 2) — uso offline quando l'app è servita via http/https (es. GitHub Pages).
// VERSIONE: le prime 12 cifre dello SHA-256 di index.html. Va aggiornata a ogni rilascio, insieme al README:
//   sha256sum index.html | cut -c1-12
const VERSION = '4f6adb58b8c9';
const CACHE = 'da-me-' + VERSION;

// File dell'app da avere offline. index.html è "prima la rete": gli aggiornamenti arrivano subito,
// la copia in cache serve solo quando si è senza connessione. Le icone e il manifest sono "prima la cache".
const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icone/icona-16.png',
  'icone/icona-32.png',
  'icone/icona-180.png',
  'icone/icona-192.png',
  'icone/icona-512.png',
  'qrcode.min.js'
];

self.addEventListener('install', (event)=>{
  event.waitUntil(
    caches.open(CACHE).then(cache => Promise.all(
      // uno per uno: se un file manca, gli altri vengono comunque salvati
      PRECACHE.map(url => cache.add(new Request(url, { cache: 'reload' })).catch(() => null))
    )).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event)=>{
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('da-me-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event)=>{
  const req = event.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return; // font, librerie esterne e meteo: lasciati alla rete

  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if(isPage){
    // prima la rete, poi la copia salvata
    event.respondWith(
      fetch(req).then(res => {
        if(res && res.ok){
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put('index.html', copy));
        }
        return res;
      }).catch(() => caches.match('index.html').then(r => r || caches.match('./')))
    );
    return;
  }
  // icone, manifest e altri file dell'app: prima la cache, poi la rete (e li salvo)
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      if(res && res.ok && (url.pathname.includes('/icone/') || url.pathname.endsWith('.webmanifest') || url.pathname.endsWith('.js'))){
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(req, copy));
      }
      return res;
    }))
  );
});
