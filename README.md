# Da Me

App per la gestione di cene ed eventi tra amici (ricette, allergie, carrello, conti).
Pagina unica `index.html`, senza server: i dati restano nel browser.

## Versione di riferimento
- File: `index.html` (ex `amici-a-tavola.html`)
- SHA-256: `2f12e5b9b37fe15b33d736bf62d262d3beaad24177a8425d67a215e0c3ab3e03`
- Ramo: `fase6`, creato da `fase5` (commit `ca73144`, impronta `49bf8dda…1201`): contiene la **Fase 6** sopra la Fase 5 (con la 5-bis), che a sua volta contiene la Fase 4 e le Fasi 1, 1-bis, 2, 3a, 3b e 3c, 21/12/2026. Non ancora unito in `main`.
- Il commit iniziale era `ac59e98` (`eea4fd1c…71ee`).
- Ultima modifica del file originale: 31/10/2026

Prima di ogni modifica, ricalcolare l'impronta (`sha256sum index.html`) e confrontarla con questa riga; aggiornarla dopo ogni modifica.

## Struttura (Fase 4)
- Barra in basso: **Cene** (apertura) · **Ricette** · **Verifica** · **Amici** · **Spesa**. Dalla Fase 6 il dizionario ingredienti è la linguetta **Ricette › Ingredienti** (da Impostazioni c'è ancora "Apri il dizionario").
- Ogni cena ha una pagina con 7 sezioni in ordine di tempo: Quando, Chi viene, Menù per portate, Quantità e spesa, Chi porta cosa, Invito, Conto.
- Nuovi campi salvati (compatibili con i backup v3): `dish.course`, `dish.ready`, `dish.qtyManual`, `event.bring`, `event.tempGuests`, `event.weather`, `event.autoTitle`, `event.autoQty`.

## Fase 5
- **Bambini per fasce d'età.** Amici e ospiti temporanei segnati come bambino/a hanno un anno di nascita facoltativo (`friend.birthYear`). L'età si calcola alla data della cena (senza data: oggi).
- **Regola delle fasce** (Impostazioni → "Bambini: quote e porzioni", `settings.ageBands`):
  - sotto i 6 anni: quota del conto 0%, porzione 50%;
  - da 6 a 16 anni: quota del conto 50%, porzione 75%;
  - da 17 anni in su: 100% e 100%;
  - bambino senza anno (Fase 5-bis, scelta dell'utente): **non paga** finché non si aggiunge l'anno ("Nina (età da indicare): non paga — aggiungi l'anno per la fascia"); per le porzioni conta nella fascia di mezzo (75%).
  I limiti di età e le percentuali si cambiano in Impostazioni; i valori delle porzioni sono una proposta da confermare.
- **Conto:** quote pesate per fascia (piatti e spese comuni), insieme all'esclusione di chi non può mangiare un piatto e a "Partecipa comunque"; centesimi esatti con i resti più grandi; il motivo è scritto nelle righe ("Leo (4 anni): non paga", "Giulia (10 anni): metà quota"). Senza bambini il calcolo è quello di prima.
- **Porzioni e spesa** pesate per fascia (porzioni automatiche, "Quanto serve?", Verifica, componenti serviti a parte); si ricalcolano da sole quando cambiano invitati, anni, data o fasce; le porzioni scritte a mano (`dish.qtyManual`) restano, con un avviso.
- **Spesa → "Al supermercato":** principale e carrelli delle cene aperte insieme, senza copiarli; reparti, voci uguali sommate, spunta che passa alle voci di origine, prese in fondo, "Annulla" (`settings.shopModeOn`, `settings.shopExcludedCarts`).
- Rosso a ≥ 4,5:1 in tutti i temi; ricetta nuova dal foglio "Aggiungi" subito nella cena; eliminazione guidata di un componente usato; invito con il riepilogo del ramen; plurali accordati anche nei passi.
- Backup, codici di condivisione e importazione portano l'anno di nascita; il backup porta anche le fasce. Codici e backup vecchi si importano come prima.
- **Backup robusto (5-bis):** "Scegli file da importare" accetta qualsiasi file e ne verifica il contenuto (JSON valido con dati di Da Me), con un errore chiaro; "Incolla il testo del backup" fa la stessa verifica e la stessa anteprima con conferma; dopo "Scarica backup completo" ci sono "Copia il backup negli appunti" e "Mostra il testo", per quando il download è bloccato (per esempio nella versione di prova dentro l'app Claude).

## Fase 6
- **Correzioni:** le icone Ricette (il libro si apre, compare il segnalibro) e Verifica (la spunta si ridisegna) si animano allo stato attivo come le altre; in "Chi viene" spuntando una persona si spuntano anche i suoi bambini al seguito (`linkedChildrenIds`) e chi è "Sempre con" lei (`partnerId`), che restano deselezionabili.
- **Portate:**
  - "+ Aggiungi primo" mostra solo i primi (pillole Antipasto · Primo · Secondo · Contorno · Dolce · Tutte, già sulla portata del pulsante); le ricette bloccate restano visibili in rosso; in fondo "Senza portata (n)", chiusa, e "Mostra tutte le portate (n)"; la ricerca guarda in tutte le portate.
  - Una ricetta senza portata aggiunta da "+ Aggiungi primo" riceve il tag "Primo", con avviso e "Annulla".
  - Se la portata scelta non ha ricette, "Senza portata" si apre da sola (nel foglio "Aggiungi" e nelle pillole di Ricette), con l'invito "Assegna portate ›".
  - Ricette: pillole Tutte · Antipasti · Primi · Secondi · Contorni · Dolci · Senza portata, con i numeri; l'ultima scelta resta (`settings.recipeTabCourse`). `coursesFromRecipe` legge tutti i tag di portata (anche "primi", "dessert"…).
  - Modalità **"Assegna portate"** (menu ⋯ di Ricette, o l'invito "N ricette senza portata"): una riga per ricetta, un tocco su una portata la assegna o la toglie, salvataggio immediato.
- **Amici › Riepilogo:** linguette `Elenco | Riepilogo`; esigenze per problema ("Glutine — Sara, Marco"): Allergie e Intolleranze in rosso, Diete in giallo, Non ama in grigio; anche le voci scritte a mano; barra dei gruppi; un tocco su una riga filtra l'elenco ("Solo: Glutine (intolleranza) · Mostra tutti ✕"). Testo prudente: "Nessuna esigenza segnata", mai "nessuna allergia".
- **Ricette › Ingredienti:** stessa vista del dizionario, a righe chiuse (nome e allergeni); un tocco apre la scheda in sola lettura con "Modifica"; "+ Aggiungi ingrediente o salsa" nel menu ⋯; ricerca vuota → "Aggiungilo al dizionario".
- **Dizionario v7 (salse):**
  - filtro "Salse" (`ingredient.kind = 'salsa'`); campi `composition` (elenco) e `caution` (testo) **solo informativi**: non entrano nel riconoscimento e non cambiano i semafori. La scheda mostra Allergeni · Di solito contiene (i componenti noti aprono la loro scheda) · Attenzione/varianti · "Controlla l'etichetta"; se la composizione fa pensare ad allergeni non segnati lo dice, senza cambiare nulla;
  - 27 salse nuove (ragù, sugo al pomodoro, hummus, tzatziki, guacamole, aioli, salsa rosa, tartara, tonnata, salsa verde, bagna cauda, ponzu, sriracha, curry, pasta di curry thai, satay, gochujang, wasabi, mostarda di frutta, olandese, caesar, salsa yogurt, agrodolce, chimichurri, harissa, tabasco, gravy) e composizione per le 14 già presenti;
  - curry voce a sé (Senape, Sedano; tolto dai sinonimi di "Erbe aromatiche"); Ketchup +Sedano e Maionese +Senape, solo se l'utente non li aveva cambiati;
  - **6-bis, dizionario v8 (revisione delle coperture):** tolti i sinonimi "Capperi sott'aceto" (ora la riga riconosce Capperi + Aceto, cioè i solfiti) e "Tagliolini cinesi" (ora Tagliolini: uova e glutine); Mirin +Solfiti, Ponzu +Solfiti (contiene mirin), Cioccolato fondente +Lattosio, solo se l'utente non li aveva cambiati. Le altre coperture sono volute (alternative senza glutine o senza latte, lettere in comune come «melograno»/«grano») e sono elencate con il motivo nel test;
  - **6-ter, dizionario v9:** quello che la composizione faceva pensare diventa allergene dichiarato: +Solfiti a maionese, senape, ketchup, Worcestershire, hoisin, teriyaki e alle salse che le contengono (salsa rosa, tonnata, caesar, aioli, wasabi, curry, pasta di curry thai); salsa barbecue +Pesce e regime «pesce». Solo dove l'utente non aveva cambiato allergeni o regime;
  - **6-quater, dizionario v10 (stress test finale):** voci nuove e prudenti per parole generiche che nascondevano un allergene: "Frutta a guscio" (frutta a guscio, arachidi), "Frutta secca" (frutta a guscio, arachidi, solfiti), "Frutta disidratata" (uvetta, uva passa, albicocche/prugne/fichi secchi: solfiti), Pan di Spagna, Crema pasticcera, Salumi/insaccati (con il salame), Mortadella, Wurstel, Insalata russa, Bastoncini di pesce, Surimi, Olive all'ascolana, Olive ripiene; Biscotti +uova +latte/lattosio e Dado da brodo +glutine +lattosio (solo se non personalizzati);
  - migrazione per versione (`ingredient-seed-version` = 10). Le voci iniziali cancellate **prima** della Fase 6 (main non le registrava) possono ricomparire, con gli allergeni prudenti: non si possono distinguere da quelle mai cancellate;: i campi nuovi si aggiungono solo se mancano; le personalizzazioni restano;
  - **voci iniziali eliminate o rinominate dall'utente non ricompaiono** (`ingredient-seed-deleted`, anche nel backup come `dictionarySeedDeleted`); importando un backup di un dizionario precedente, il dizionario si aggiorna come al caricamento.

- **Conto (6-quater):** chi è segnato come saldato ha l'importo registrato (`billSplit.paidCents`); se la quota poi cambia, la riga lo dice ("saldato 0,80 € · nuova quota 0,92 € (differenza 0,12 €)") con "Segna la nuova quota come saldata". Un bambino al seguito (`linkedChildrenIds` di un adulto presente, il primo) non dà soldi a nessuno: la sua quota passa all'adulto ("Giulia (con Emma)").
- **Porzioni (6-quater):** se i piatti sono per un numero di porzioni diverso da quello degli ospiti (per esempio cene migrate con bambini), un avviso offre "Aggiorna porzioni".
- **Supermercato (6-quater):** una voce presa in parte mostra solo quanto manca; le salse pronte stanno in Dispensa.

## File
- `index.html`: l'app.
- `manifest.webmanifest`: installazione come app (icone in `icone/`).
- `qrcode.min.js`: qrcodejs 1.0.0 (davidshimjs, licenza MIT in `qrcode.LICENSE`), copia locale per i QR offline.
- `sw.js`: uso offline (attivo solo su http/https). **A ogni rilascio** aggiornare `VERSION` in `sw.js` con le prime 12 cifre dello SHA-256 di `index.html`.
