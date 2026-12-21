# Da Me

App per la gestione di cene ed eventi tra amici (ricette, allergie, carrello, conti).
Pagina unica `index.html`, senza server: i dati restano nel browser.

## Versione di riferimento
- File: `index.html` (ex `amici-a-tavola.html`)
- SHA-256: `4f6adb58b8c9dea80afc62d03f46de8e42156017ed6450f8399faaf119ede477`
- Ramo: `fase5`, creato da `main` (commit `e8ae728`, impronta `c56fd23d…2655`): contiene la **Fase 5** sopra la Fase 4 (che a sua volta contiene le Fasi 1, 1-bis, 2, 3a, 3b e 3c), 21/12/2026. Non ancora unito in `main`.
- Il commit iniziale era `ac59e98` (`eea4fd1c…71ee`).
- Ultima modifica del file originale: 31/10/2026

Prima di ogni modifica, ricalcolare l'impronta (`sha256sum index.html`) e confrontarla con questa riga; aggiornarla dopo ogni modifica.

## Struttura (Fase 4)
- Barra in basso: **Cene** (apertura) · **Ricette** · **Verifica** · **Amici** · **Spesa**. Il dizionario ingredienti è in Impostazioni.
- Ogni cena ha una pagina con 7 sezioni in ordine di tempo: Quando, Chi viene, Menù per portate, Quantità e spesa, Chi porta cosa, Invito, Conto.
- Nuovi campi salvati (compatibili con i backup v3): `dish.course`, `dish.ready`, `dish.qtyManual`, `event.bring`, `event.tempGuests`, `event.weather`, `event.autoTitle`, `event.autoQty`.

## Fase 5
- **Bambini per fasce d'età.** Amici e ospiti temporanei segnati come bambino/a hanno un anno di nascita facoltativo (`friend.birthYear`). L'età si calcola alla data della cena (senza data: oggi).
- **Regola delle fasce** (Impostazioni → "Bambini: quote e porzioni", `settings.ageBands`):
  - sotto i 6 anni: quota del conto 0%, porzione 50%;
  - da 6 a 16 anni: quota del conto 50%, porzione 75%;
  - da 17 anni in su: 100% e 100%;
  - bambino senza anno: fascia 6–16, con il suggerimento "Aggiungi l'anno di nascita per calcolare la fascia".
  I limiti di età e le percentuali si cambiano in Impostazioni; i valori delle porzioni sono una proposta da confermare.
- **Conto:** quote pesate per fascia (piatti e spese comuni), insieme all'esclusione di chi non può mangiare un piatto e a "Partecipa comunque"; centesimi esatti con i resti più grandi; il motivo è scritto nelle righe ("Leo (4 anni): non paga", "Giulia (10 anni): metà quota"). Senza bambini il calcolo è quello di prima.
- **Porzioni e spesa** pesate per fascia (porzioni automatiche, "Quanto serve?", Verifica, componenti serviti a parte); si ricalcolano da sole quando cambiano invitati, anni, data o fasce; le porzioni scritte a mano (`dish.qtyManual`) restano, con un avviso.
- **Spesa → "Al supermercato":** principale e carrelli delle cene aperte insieme, senza copiarli; reparti, voci uguali sommate, spunta che passa alle voci di origine, prese in fondo, "Annulla" (`settings.shopModeOn`, `settings.shopExcludedCarts`).
- Rosso a ≥ 4,5:1 in tutti i temi; ricetta nuova dal foglio "Aggiungi" subito nella cena; eliminazione guidata di un componente usato; invito con il riepilogo del ramen; plurali accordati anche nei passi.
- Backup, codici di condivisione e importazione portano l'anno di nascita; il backup porta anche le fasce. Codici e backup vecchi si importano come prima.

## File
- `index.html`: l'app.
- `manifest.webmanifest`: installazione come app (icone in `icone/`).
- `qrcode.min.js`: qrcodejs 1.0.0 (davidshimjs, licenza MIT in `qrcode.LICENSE`), copia locale per i QR offline.
- `sw.js`: uso offline (attivo solo su http/https). **A ogni rilascio** aggiornare `VERSION` in `sw.js` con le prime 12 cifre dello SHA-256 di `index.html`.
