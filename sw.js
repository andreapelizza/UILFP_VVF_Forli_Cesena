// Fa funzionare il sito come app: apre subito la copia salvata e intanto la aggiorna dalla rete; se la pagina è cambiata, avvisa.
// Salva solo le pagine pubbliche di questo sito: mai le risposte del servizio dell'area riservata.
const NOME = 'uilfp-fc-3';
const BASE = ['index.html', 'formazione.html', 'iscriviti.html', 'convenzioni.html', 'corsi-2027.html', 'circolare-formazione-2027.html', 'area.html', 'pec.html', 'area.js', 'app.js', 'app.css', 'app.webmanifest', 'img/logo-uilfp.png', 'img/obiettivo-salute.jpg', 'img/icon-256.png', 'img/app-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NOME).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('uilfp-fc-') && n !== NOME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || q.headers.has('range') || u.pathname.endsWith('.pdf')) return;
  const chiave = u.pathname.endsWith('/') ? u.origin + u.pathname + 'index.html' : u.origin + u.pathname;
  const copia = caches.open(NOME).then(c => c.match(chiave));
  const rete = (async () => {
    const vecchia = await copia;
    const r = await fetch(chiave, { cache: 'no-cache' });
    if (r.status !== 200) return r;
    const nuova = r.clone(), confronto = vecchia && q.mode === 'navigate' ? [vecchia.clone().text(), r.clone().text()] : null;
    await (await caches.open(NOME)).put(chiave, nuova);
    if (confronto) {
      const [a, b] = await Promise.all(confronto);
      if (a !== b) for (const c of await self.clients.matchAll()) if (c.url.split(/[?#]/)[0] === u.origin + u.pathname) c.postMessage('nuova-versione');
    }
    return r;
  })();
  e.waitUntil(rete.catch(() => {}));
  e.respondWith(copia.then(c => c ? c.clone() : rete));
});
