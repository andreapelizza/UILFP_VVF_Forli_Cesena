# UIL FP Vigili del Fuoco Forlì-Cesena

Strumenti della Segreteria Provinciale UIL FP VV.F. Forlì-Cesena, pubblicati con GitHub Pages.

## Area riservata (`area.html`, `area.js`)
Si entra con email e password; il codice inviato da Pel serve una volta sola, per creare la password. Li verifica un servizio Google Apps Script, collegato a un Foglio Google privato. Il pannello di Pel crea, rigenera e revoca i codici. L'indirizzo del servizio è `URL_SERVIZIO` in `area.js`.
Questo repo è pubblico: qui non vanno mai password, codici o dati riservati.

## Invio nota via PEC (`pec.html`, solo area personale)
Prepara una PEC per una nota sindacale: dati della nota (data, protocollo, oggetto), destinatari standard, oggetto e testo della PEC, nome del file PDF.
Ogni campo ha il pulsante **Copia** da incollare nella PEC Aruba; il pulsante **Apri bozza** usa un link `mailto:`.
L'allegato (PDF firmato digitalmente) si aggiunge a mano.

## Formazione (`formazione.html`)
Contiene Corsi, e dentro ogni anno (ora 2027): scadenze, calendario e documento ufficiale. `circolare-formazione-2027.html` è il testo integrale accessibile; `doc/attivita-formativa-2027.pdf` è la copia per consultazione, senza la firma autografa.

## Iscriviti (`iscriviti.html`) e Convenzioni (`convenzioni.html`)
Vantaggi della tessera, polizza inclusa, confronto fra le sigle e modulo di delega; convenzioni nazionali e locali. Dati controllati a dicembre 2026: ricontrollare massimali, scadenze e sconti almeno ogni sei mesi.

## Corsi 2027 (`corsi-2027.html`)
I 56 corsi della programmazione didattica regionale 2027, in vista mese, anno o elenco. Toccando un corso si apre la scheda con posti, date e aggiunta al calendario; ogni scheda ha un link proprio (es. `corsi-2027.html#corso-038`).
I colori per tipo di corso sono nell'oggetto `F` dello script.
I dati sono nell'array `D` dello script: per una variazione di date o posti si modifica la riga del corso.

Nessun dato viene inviato a server esterni: le preferenze (ultimo protocollo, destinatari aggiunti) restano solo nel browser.

## App installabile
`app.webmanifest`, `sw.js`, `app.js` e `app.css` rendono il sito installabile dal browser, senza APK. Le pagine si aprono subito dalla copia salvata e si aggiornano in sottofondo; se cambiano compare un avviso. Se si aggiunge una pagina, inserirla in `BASE` dentro `sw.js` e aumentare il numero in `NOME`.
