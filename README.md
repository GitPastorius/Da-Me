# Da Me

App per la gestione di cene ed eventi tra amici (ricette, allergie, carrello, conti).
Pagina unica `index.html`, senza server: i dati restano nel browser.

## Versione di riferimento
- File: `index.html` (ex `amici-a-tavola.html`)
- SHA-256: `8767847c01e00c17d5653ccc8d36a0e12f95c88094248a231738d80c6534691d`
- Ramo: `revisione` — Fasi 1, 1-bis e 2 (sicurezza allergeni, modalità Ramen, dati al sicuro, pronta per GitHub Pages), 20/12/2026. Su `main` resta `eea4fd1c…71ee` finché il ramo non viene unito.
- Ultima modifica del file originale: 31/10/2026

Prima di ogni modifica, ricalcolare l'impronta (`sha256sum index.html`) e confrontarla con questa riga; aggiornarla dopo ogni modifica.

## File
- `index.html`: l'app.
- `manifest.webmanifest`: installazione come app (icone in `icone/`).
- `sw.js`: uso offline (attivo solo su http/https). **A ogni rilascio** aggiornare `VERSION` in `sw.js` con le prime 12 cifre dello SHA-256 di `index.html`.
