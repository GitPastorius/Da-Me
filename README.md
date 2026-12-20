# Da Me

App per la gestione di cene ed eventi tra amici (ricette, allergie, carrello, conti).
Pagina unica `index.html`, senza server: i dati restano nel browser.

## Versione di riferimento
- File: `index.html` (ex `amici-a-tavola.html`)
- SHA-256: `ead1fba97c6de9796c425583df16fe84e1935cb7740a3ff7a57d937d6c3bf126`
- Ramo: `revisione-cena` — la **Fase 4** (nuova struttura: barra Cene · Ricette · Verifica · Amici · Spesa e pagina della cena) **sopra la Fase 3c** del ramo `revisione` (commit fd1e159, `d0a8697b…31ab`): contiene quindi le Fasi 1, 1-bis, 2, 3a, 3b, 3c e 4, 20/12/2026. Su `main` resta `eea4fd1c…71ee` finché il ramo non viene unito.
- Ultima modifica del file originale: 31/10/2026

Prima di ogni modifica, ricalcolare l'impronta (`sha256sum index.html`) e confrontarla con questa riga; aggiornarla dopo ogni modifica.

## Struttura (Fase 4)
- Barra in basso: **Cene** (apertura) · **Ricette** · **Verifica** · **Amici** · **Spesa**. Il dizionario ingredienti è in Impostazioni.
- Ogni cena ha una pagina con 7 sezioni in ordine di tempo: Quando, Chi viene, Menù per portate, Quantità e spesa, Chi porta cosa, Invito, Conto.
- Nuovi campi salvati (compatibili con i backup v3): `dish.course`, `dish.ready`, `dish.qtyManual`, `event.bring`, `event.tempGuests`, `event.weather`, `event.autoTitle`, `event.autoQty`.

## File
- `index.html`: l'app.
- `manifest.webmanifest`: installazione come app (icone in `icone/`).
- `qrcode.min.js`: qrcodejs 1.0.0 (davidshimjs, licenza MIT in `qrcode.LICENSE`), copia locale per i QR offline.
- `sw.js`: uso offline (attivo solo su http/https). **A ogni rilascio** aggiornare `VERSION` in `sw.js` con le prime 12 cifre dello SHA-256 di `index.html`.
