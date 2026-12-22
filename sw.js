// Fa funzionare il sito come app: prima la rete (contenuti sempre aggiornati), poi la copia salvata se manca la connessione.
// Salva solo le pagine pubbliche di questo sito: mai le risposte del servizio dell'area riservata.
const NOME = 'uilfp-fc-2';
const BASE = ['index.html', 'formazione.html', 'iscriviti.html', 'convenzioni.html', 'corsi-2027.html', 'circolare-formazione-2027.html', 'area.html', 'pec.html', 'area.js', 'app.js', 'app.css', 'app.webmanifest', 'img/logo-uilfp.png', 'img/obiettivo-salute.jpg', 'img/icon-256.png', 'img/app-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NOME).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('uilfp-fc-') && n !== NOME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || q.headers.has('range')) return;
  const chiave = u.pathname.endsWith('/') ? u.origin + u.pathname + 'index.html' : u.origin + u.pathname;
  const rete = fetch(q).then(async r => {
    if (r.status === 200) { const copia = r.clone(); await (await caches.open(NOME)).put(chiave, copia); }
    return r;
  });
  e.waitUntil(rete.catch(() => {}));
  e.respondWith((async () => {
    const salvata = await caches.match(chiave);
    if (!salvata) return rete;
    const attesa = new Promise(ok => setTimeout(() => ok(salvata), 4000));
    return Promise.race([rete.catch(() => salvata), attesa]);
  })());
});
