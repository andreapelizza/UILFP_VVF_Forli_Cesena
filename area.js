// Collegamento al servizio dei codici (Google Apps Script). L'indirizzo non è segreto: senza un codice valido non restituisce nulla.
window.Area = (function () {
  var URL_SERVIZIO = 'https://script.google.com/macros/s/AKfycbwqi-PaDVIDrUfSi3PfcV4Qmmf_kcQDQYuj7MMbF-eSa3g1tz4TounCor4IfPJAX5XW/exec';
  var K = 'uilfp-fc-area', mem = null;
  function token() { try { return localStorage.getItem(K) || mem; } catch (e) { return mem; } }
  function salva(t) { mem = t; try { t ? localStorage.setItem(K, t) : localStorage.removeItem(K); } catch (e) {} }
  async function chiama(azione, dati) {
    var r;
    try {
      r = await fetch(URL_SERVIZIO, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({}, dati, { azione: azione, token: token() })) });
      r = await r.json();
    } catch (e) { return { ok: false, errore: 'rete', testo: 'Servizio non raggiungibile. Controlla la connessione e riprova.' }; }
    if (r.errore === 'accesso') salva(null);
    if (r.token) salva(r.token);
    return r;
  }
  return { pronto: function () { return !!URL_SERVIZIO; }, dentro: function () { return !!token(); }, chiama: chiama,
    esci: async function () { await chiama('esci'); salva(null); } };
})();
