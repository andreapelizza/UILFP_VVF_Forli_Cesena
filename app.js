// Installazione come app e avviso quando manca la rete.
(function () {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (e.data !== 'nuova-versione' || document.getElementById('avviso-nuovo')) return;
      var n = document.createElement('button'); n.id = 'avviso-nuovo'; n.type = 'button'; n.textContent = 'Pagina aggiornata: tocca per vederla';
      n.addEventListener('click', function () { location.reload(); }); document.body.append(n);
    });
    navigator.serviceWorker.startMessages();
  }
  var a = document.createElement('div'); a.id = 'avviso-rete'; a.setAttribute('role', 'status'); a.textContent = 'Sei senza rete: vedi l’ultima copia salvata.';
  a.hidden = navigator.onLine; document.body.append(a);
  addEventListener('offline', function () { a.hidden = false; }); addEventListener('online', function () { a.hidden = true; });

  var box = document.getElementById('installa'); if (!box) return;
  var b = document.getElementById('b-installa'), come = document.getElementById('come'), invito = null;
  if (matchMedia('(display-mode:standalone)').matches || navigator.standalone) { box.hidden = true; return; }
  var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); invito = e; come.hidden = true; });
  addEventListener('appinstalled', function () { invito = null; b.hidden = true; come.hidden = false; come.textContent = 'App installata: la trovi tra le tue app.'; });
  b.addEventListener('click', async function () {
    if (invito) { var i = invito; invito = null; i.prompt(); await i.userChoice; return; }
    come.hidden = false;
    come.textContent = ios ? 'Su iPhone: apri questa pagina in Safari, tocca Condividi e poi “Aggiungi alla schermata Home”.'
      : 'Apri il menu del browser (i tre puntini in Chrome) e scegli “Installa app” o “Aggiungi a schermata Home”. Se hai aperto il link da WhatsApp o da un’altra app, aprilo prima in Chrome.';
  });
})();
