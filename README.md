# Da Me

App per la gestione di cene ed eventi tra amici (ricette, allergie, carrello, conti).
Pagina unica `index.html`, senza server: i dati restano nel browser.

## Versione di riferimento
- File: `index.html` (ex `amici-a-tavola.html`)
- SHA-256: `d0a8697bb47932c733f9a010fe0e7914f558b5fe904def2603017f6a649431ab`
- Ramo: `revisione` — Fasi 1, 1-bis, 2, 3a, 3b e 3c (sicurezza allergeni, modalità Ramen, dati al sicuro, GitHub Pages, correzioni pratiche, componenti a gruppi e conto per piatto, correzioni dello stress test finale), 20/12/2026. Su `main` resta `eea4fd1c…71ee` finché il ramo non viene unito.
- Ultima modifica del file originale: 31/10/2026

Prima di ogni modifica, ricalcolare l'impronta (`sha256sum index.html`) e confrontarla con questa riga; aggiornarla dopo ogni modifica.

## File
- `index.html`: l'app.
- `manifest.webmanifest`: installazione come app (icone in `icone/`).
- `qrcode.min.js`: qrcodejs 1.0.0 (davidshimjs, licenza MIT in `qrcode.LICENSE`), copia locale per i QR offline.
- `sw.js`: uso offline (attivo solo su http/https). **A ogni rilascio** aggiornare `VERSION` in `sw.js` con le prime 12 cifre dello SHA-256 di `index.html`.
