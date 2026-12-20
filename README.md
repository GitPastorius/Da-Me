# Da Me

App per la gestione di cene ed eventi tra amici (ricette, allergie, carrello, conti).
Pagina unica `index.html`, senza server: i dati restano nel browser.

## Versione di riferimento
- File: `index.html` (ex `amici-a-tavola.html`)
- SHA-256: `a2f54ac827f19adedfff362b8b381d1e02170f9d8460546aed5ccec9e209cb72`
- Ramo: `revisione-cena` (da `revisione`) — Fasi 1, 1-bis, 2, 3a, 3b e 4 (sicurezza allergeni, modalità Ramen, dati al sicuro, GitHub Pages, correzioni pratiche, componenti a gruppi e conto per piatto, nuova struttura: barra Cene · Ricette · Verifica · Amici · Spesa e pagina della cena), 20/12/2026. Su `main` resta `eea4fd1c…71ee` finché il ramo non viene unito.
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
