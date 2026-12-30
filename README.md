# Da Me

App per la gestione di cene ed eventi tra amici (ricette, allergie, carrello, conti).
Pagina unica `index.html`, senza server: i dati restano nel browser.

Idee e sviluppi futuri (non ancora realizzati): [`docs/idee-sviluppo.md`](docs/idee-sviluppo.md).

## Fase 9 (26/12/2026)
- **Scelte alimentari**: nuove esclusioni Alcol, Maiale, Manzo, Aglio e cipolla (nella scheda amico e negli ingredienti), salvate insieme alle intolleranze. "Preimposta da…" (Islam, Ebraismo, Induismo, Giainismo, Avventisti, Mormoni) spunta solo le esclusioni: il nome della tradizione non viene salvato. Ingredienti che *possono* contenerle (gelatina, ragù, dado…) danno un avviso giallo "Da verificare". Dizionario v11 (Liquore, Porro).
- **Timer**: i tempi scritti nei passi ("10 minuti", "1 ora e 30", "mezz'ora", "8-10 min") diventano un pulsante "Avvia". Più timer insieme, barra sempre visibile (anche in modalità cucina, dove c'è anche un timer manuale), suono e vibrazione alla fine, +1 minuto, restano dopo la chiusura dell'app (il conto usa l'ora di fine).

## Fase 10 (28/12/2026)
- **Prove delle ricette**: pulsante "🧪 Prove della ricetta" nella scheda. "Nuova prova" apre la modifica e salva la ricetta cambiata come prova successiva (diventa la principale). Ogni prova conserva ingredienti, procedimento, porzioni e tempi, con data, voto a stelle e nota ("Com'è andata"). "Usa come principale" riporta una prova precedente senza perdere le altre; l'elenco mostra anche cosa è cambiato rispetto alla prova prima. I campi della ricetta restano quelli della principale, quindi cene, carrello e condivisione non cambiano; le cene già composte tengono il testo che avevano. Le prove sono nel backup (`recipes[].trials`, `trialId`), senza cambiare lo schema.

## Fase 10 — revisione (28/12/2026)
Revisione a tre (utilizzatore, designer, programmatore) delle Fasi 9 e 10, prima di pubblicare la 10. Test: `t20` (Fase 9) e `t21` (Fase 10).
- **Sicurezza, dizionario v12** (migrazione per versione: personalizzazioni e voci cancellate rispettate; anche per «Importa solo ingredienti» da un dizionario vecchio):
  - salamella, capocollo e testa in cassetta tornano tra i **Salumi** con i loro allergeni (nella v11 erano sotto Maiale, senza allergeni: verdi per chi è allergico al latte);
  - **Liquore** prudente (frutta a guscio, latte, uova: amaretto, nocino, crema di whisky, zabov…) e **Distillato** a sé (rum, grappa, gin, vodka… solo alcol); «rum» e «gin» solo a parola intera (niente «crumble», «ginger»), «porri» non è «porridge»;
  - **Carne macinata** a sé, gialla per maiale e manzo; **Dado di carne** e **Dado di pesce** a sé; il dado generico e il brodo pronto sono gialli («può contenere carne») per vegetariani, vegani e pescetariani; erba cipollina = cipolla; «forse» anche per ketchup, curry, barbecue;
  - rete di sicurezza sul testo delle righe per le scelte alimentari («brodo di maiale», «macinato di manzo e maiale»: rosso; «senza aglio» no).
- **Scelte alimentari**: un solo nome («Scelta alimentare: Maiale (da Pancetta)»); rosso «Senza maiale» ovunque (scheda, Chi viene, Riepilogo), giallo per «può contenere»; forma canonica («alcool», «suino», «alcolici»); **Uova** e **Miele** (Giainismo: aglio e cipolla, uova, miele, vegetariano); il «può contenere» si vede a parte nella scheda dell'ingrediente e si modifica; i gialli restano visibili sotto un rosso (cena, Quale ricetta); il prezzo nell'invito è un intervallo quando le quote sono diverse.
- **Timer**: «1 ora e 30», «1 ora e mezza», «2 ore e mezza», «25'», «30''», «dieci minuti», «2 minuti e 30 secondi»; gli intervalli partono dal massimo e lo dicono («10 min (8–10)»); doppio tocco senza doppioni; barra compatta su una riga (+N) con spazio riservato (`--timer-h`); un timer finito resta rosso finché non tocchi **Fermato**; ✕ con **Annulla**; i timer finiti ad app chiusa danno un avviso solo; l'audio si sblocca al primo tocco; schermo acceso finché c'è un timer in corso; modalità cucina con sfondo scuro fisso.
- **Prove**: la prova 1 nasce solo alla prima «Nuova prova»; componenti e gruppi entrano nella prova; «Cosa è cambiato» confronta con la prova di partenza (`trials[].from`); le **cene tengono la loro prova** (`dish.trialId`): semaforo, spesa, componenti e scheda aperta dalla cena usano la stessa versione, con «Aggiorna alla prova principale»; un codice o «Importa solo ricette» su una ricetta con prove crea una **prova nuova** invece di sovrascrivere; durante «Nuova prova» non c'è «Elimina ricetta» e «Annulla» torna alle Prove.
- **Riverifica**: «1 ora e 30.» a fine frase (anche «,», «)», «!») dà 1 h 30 («1.5 ore» resta decimale); «amaretto» al singolare è il liquore (alcol, frutta a guscio), «amaretti» i biscotti; vin santo, passito, madeira, sherry sono vino; un timer che suona adesso sta in testa alla barra anche con l'avviso dei finiti ad app chiusa; dopo «Fermato» i timer si tolgono da soli dopo un minuto; «Timer annullato · Annulla» compare in alto e non copre i pulsanti fissi.
- **Contrasti**: grigi del tema b ≥ 4,9:1; pulsanti primari del tema scuro con testo scuro; pulsanti del banner da 44 px.
- Nuovi campi (facoltativi, schema del backup invariato): `ingredient.maybe` modificabile, `dish.trialId`, `recipe.trials[].from`, `.created`, `.snap.components`, `.snap.componentGroups`. Il backup si chiama `da-me-backup-….json`.

## Fase 10 — Piano di cottura (28/12/2026)
Nella pagina della cena c'è la sezione **7 · Piano di cottura**, dopo «Invito» e prima del «Conto» (che diventa l'8). Riferimento: l'anteprima approvata `revisione/preview_piano/`. Test: `t22`.
- **Calcolo all'indietro** dall'orario della cena: le portate escono una dopo l'altra (antipasto, primo, secondo e contorno insieme, dolce) con un **intervallo scelto per ogni cena** (35 minuti all'inizio, ±5). «Si mangia alle» ±15 cambia l'ora della cena e ricalcola tutto. Gli orari si arrotondano ai 5 minuti, verso prima.
- **Tempi dai passi** delle ricette, con lo stesso lettore dei timer (intervalli al massimo, «1 ora e mezza», numeri in lettere). Usa la **prova che la cena tiene** e i **componenti o gruppi scelti** (ramen: brodo e uova sì, chashu solo se scelto): ogni componente è una catena che deve essere pronta prima che cominci la ricetta base.
- **Attivo o passivo dal verbo** vicino al tempo: riposare, in forno, marinare, in frigo, lievitare, sobbollire, «lascia…/fai…» vanno da soli (con 2 minuti per «mettere su»); tagliare, tritare, impastare, mescolare, servire sono attivi; cuocere e bollire sono passivi da 10 minuti in su (sotto resti ai fornelli). Nel dubbio, attivo.
- **Passi senza tempo**: stima «≈» (tagliare 10 min, +50% oltre 8 persone; scolare 3; servire 5; preriscaldare 15 e portare a bollore 10, passivi; altro 5). Il foglio «≈ stima · modifica» (o «✎ Tempo e tipo» su ogni azione) cambia i minuti di lavoro e di attesa e **li salva nella ricetta**, nella prova principale, come dato del passo (`recipe.stepTimes`, chiave dal testo del passo): il testo non cambia. Se la cena tiene una prova vecchia, il tempo va comunque nella principale e vale per i passi con lo stesso testo; il foglio lo dice.
- **Il giorno prima** in evidenza (riquadro senape 📌): le ricette con 4 ore o più di attesa o che dicono «giorno prima» si fanno il giorno prima, in avanti dall'ora scelta (18:00, ±30); l'ultimo passo da servire resta il giorno della cena.
- **Sovrapposizioni** solo sui tempi attivi: «Da solo» basta che due azioni si tocchino, «Siamo in due» ne servono tre. L'avviso propone «Anticipa X alle…» (il primo orario libero prima) e «Siamo in due».
- **Spostamenti a mano** (−15, −5, +5 fino al calcolato, «Ripristina»): **restano** quando cambia l'orario della cena; la riga mostra «↕ spostato a mano». I passi legati al servizio (l'ultimo, scolare, mantecare…) si spostano solo con l'orario.
- **Su ogni azione**: i timer del passo (quelli della Fase 9), «Modalità cucina» su quel passo (con «Dal piano: 18:05 · poi 2 h da solo»; la spunta «Fatto» è quella del piano), spunta «fatto» salvata nella cena, card **prossima azione** e riga rossa **adesso**. Due viste: «In ordine di tempo» (con la panoramica della giornata) e «Per piatto» (con «Togli dal piano» / «Rimetti»).
- **Piatti portati dagli ospiti** fuori dal piano: una voce di «Chi porta cosa» legata al piatto che ne ripete il nome («Tiramisù — Luca»); gli extra (vino) sono elencati in «Non nel piano».
- **Promemoria dentro l'app**: banner «Oggi si cucina» in cima alla cena e nell'elenco Cene (il giorno prima «Domani c'è la cena · oggi si prepara»), card «prossima azione», un avviso all'ora di ogni azione e, se l'utente la permette, una notifica di sistema **solo con l'app aperta**. Nel calendario solo su richiesta: «📅 Aggiungi al calendario» crea un `.ics` con le sole azioni del giorno prima, ognuna con un avviso 10 minuti prima (VALARM). Niente promemoria automatici.
- **Conto alla rovescia dentro il passo**: in modalità cucina, nei passi della scheda e nel piano, un passo con un timer in corso mostra «⏱ 12:40 rimasti» sotto il testo; alla fine diventa rosso come la barra, con «Fermato». I timer ricordano il passo (`timer.key`).
- **Dopo la verifica dell'utilizzatore:**
  - «⏱ Avvia» nelle azioni del piano ora avvia il timer;
  - il banner del giorno prima resta finché le azioni del giorno prima non sono fatte, anche dopo il loro orario;
  - toccando il banner, la testata del piano non finisce sotto la barra dei timer (`scroll-margin-top` da `--timer-h`);
  - in una cena senza data non c'è più «il giorno della cena» ripetuto;
  - nel riassunto di «Quando» i giorni sono Lun, Mar, Mer, Gio, Ven, Sab, Dom (prima «Marì», «Lunì»);
  - il timer non spunta da solo «fatto»: quando il timer viene da un'azione del piano (`timer.plan`), sulla pastiglia rossa c'è anche **«Fermato · segna fatto»**;
  - nella vista in ordine di tempo le azioni fatte stanno in una riga chiusa **«✓ N fatte ›»**, che si apre con un tocco.
- Dati nuovi, facoltativi (schema del backup invariato): `event.cookPlan = { gap, cooks, prevAt, shifts, done, skip }`, `recipe.stepTimes` (anche nelle prove, nel backup, nell'importazione e nei codici di condivisione). Le cene senza piano funzionano con i valori predefiniti e non scrivono niente finché non si tocca il piano.

## Fase 11 (30/12/2026)
Versioni e opzioni delle ricette, piatti per bambini, componenti nella loro portata, stampa del menù. Decisioni: `docs/idee-sviluppo.md`. Test: `t23` (una prova per decisione) e regressione `t1`–`t22`.
- **Nomi**: «versioni» (ricette collegate) e «opzioni» (righe da accendere o spegnere). «Varianti» resta solo per «Marco senza Chashu». Il banner della scheda aperta da una cena dice «Per «cena»»; il campo dell'ingrediente è «Attenzione / alternative».
- **Opzioni (tipo A)**: in ingredienti e passi una riga che comincia con `[Vino] ` vale solo con l'opzione accesa, `[senza Vino] ` solo con l'opzione spenta (regola `^\[(senza\s+)?([^\]]{1,24})\]\s+`; una parentesi a metà riga è testo). Un solo filtro, `applyRecipeOptions(text, onSet, known)`, usato da passi (`getRecipeSteps`), stato della scheda (scalatura, carrello, modalità cucina), piano di cottura, carrello della cena e controllo del piatto (`getDishCheckText`). `parseRecipe` e `parseIngredientLine` tolgono il prefisso prima di riconoscere l'ingrediente; la scala lo lascia davanti. Di partenza le opzioni sono accese; la scheda ricorda l'ultima scelta (`appSettings.recipeOptionsOff`). Righe spente barrate e grigie negli ingredienti della scheda, nascoste in passi, carrello, modalità cucina e piano. Nel modulo, i chip «+ Opzione», «[Vino]», «[senza Vino]» mettono l'etichetta sulla riga dove sei.
- **Sicurezza**: fuori da una cena (scheda, lista, Quale ricetta) il controllo allergie legge tutte le righe e la scheda dice cosa porta ogni opzione («Con Vino: solfiti, alcol»). Nel piatto di una cena si filtra solo con `dish.optionsOn` e `dish.optionsKnown` salvati; se mancano o nominano un'opzione che non c'è più vale il caso peggiore; una riga con un'etichetta che il piatto non conosce conta sempre. Le ricette che avevano già righe `[qualcosa]` sono elencate una volta sola in un avviso.
- **Versioni (tipo B)**: «⧉ Crea versione» nella scheda copia la ricetta (opzioni comprese), chiede il nome e la collega con `familyId` (la base diventa «Classica»); poi ogni versione va per conto suo. Salvando una ricetta della famiglia: «Ci sono altre N versioni: vuoi controllarle?». In Ricette una scheda per famiglia («Risotto al radicchio · 2 versioni»), aperta sull'ultima usata. Prove, carrello, cene e backup invariati; condivisione e importazione portano `familyId` e `versionName`.
- **Interfaccia**: nella scheda una sola riga scorrevole «versioni · opzioni», nascosta se non servono. Nel piatto della cena una riga chiusa «Versione: Classica · senza Vino ▾»; aperta mostra la **Consigliata** per gli ospiti (ogni versione × combinazione di opzioni, fino a 16; oltre, una opzione alla volta; ordine: nessun problema, poi solo gialli, poi la meno problematica; a parità più stelle nelle prove, poi l'ultima usata), con «Spento: Vino, per Marco», le versioni con il motivo e gli interruttori. Con un ospite aggiunto all'ultimo: «Con Anna la versione «Classica» non va.» con «Spegni noci» / «Passa a …»; un tocco ricalcola quantità e spesa e, se la spesa era già spuntata, dice cosa aggiungere e cosa non serve più.
- **Piatti per bambini**: tag «Bambini» (badge 🧒; mettendolo, persone = 1). Solo se nella cena c'è un bambino in una fascia con porzione 0%, sotto il menù compare «Per i bambini (N)» con le ricette taggate (più usate, poi più stelle) e il verdetto per quei bambini; un tocco le aggiunge. Quantità: 1 a bambino delle fasce a 0%; il calcolo delle fasce non cambia.
- **Componenti nella loro portata**: un componente con un tag di portata (Coleslaw, contorno del Pulled Pork) compare anche lì come riga leggera «🥬 Coleslaw cremoso · con Pulled Pork» con il verdetto e la sua casella «pronto» (`dish.compReady`); conta per «c'è un piatto per tutti» della portata ed entra nell'invito come «Coleslaw cremoso (con Pulled Pork)». Basi e salse restano dentro il piatto. Quantità, carrello e costi invariati.
- **Stampa menù**: voce nel menu ⋯ della cena; anteprima con «Includi allergeni» (spento di partenza: numeri dei 14 allergeni, legenda e nota fissa sulle tracce), poi `window.print` (dal telefono «Salva come PDF»). `@media print`: solo testo, titolo, data, persone, portate, versione e opzioni in corsivo, componenti, «Per i bambini». Mai nomi degli ospiti; gli allergeni vengono dallo stesso testo filtrato del controllo e della spesa.
- **Dopo la verifica dell'utilizzatore** (`revisione/tavolo11/verifica.md`):
  - quando un piatto si ricalcola (ospite aggiunto, opzione spenta, altra versione) le spunte della spesa **restano** sulle voci che restano; sotto il piatto compare «Da aggiungere: riso: 80 g in più» o «Non serve più: vino bianco» (per tutti i piatti, non solo quelli con versioni);
  - il piatto mostra solo le opzioni che la sua copia contiene (`dishVisibleOptions`): un'opzione aggiunta dopo alla ricetta non compare (se la sua riga è nel piatto, conta sempre);
  - l'avviso «Novità: opzioni» ha solo «Ho capito»; la riga dei bambini dice «Già nel menù: …»; la Consigliata dice anche cosa riaccende («Acceso: Vino»).
- **Non fatto**: «Menu per più cene» (da chiarire con l'utente) e il gruppo di opzioni «una sola a scelta» (rimandato).
- Dati nuovi, facoltativi (schema del backup invariato): `recipe.familyId`, `recipe.versionName`, `dish.optionsOn`, `dish.optionsKnown`, `dish.compReady`, `dish.cartChange`, `appSettings.recipeOptionsOff`, `appSettings.familyLast`, `appSettings.optionLabelsNoticeShown`.

## Versione di riferimento
- File: `index.html` (ex `amici-a-tavola.html`)
- SHA-256: `88df23bc2b5977ea209137c027eaeabf2e19ea302ea281a2be52243010f0cb40`
- Ramo: `fase11`, creato da `main` (`e6000e7`, Fasi 1–10): aggiunge la **Fase 11** (versioni e opzioni, piatti per bambini, componenti nella portata, stampa menù). Non ancora unito in `main`.
- Il commit iniziale era `ac59e98` (`eea4fd1c…71ee`).
- Ultima modifica del file originale: 31/10/2026

Prima di ogni modifica, ricalcolare l'impronta (`sha256sum index.html`) e confrontarla con questa riga; aggiornarla dopo ogni modifica.

## Struttura (Fase 4)
- Barra in basso: **Cene** (apertura) · **Ricette** · **Verifica** · **Amici** · **Spesa**. Dalla Fase 6 il dizionario ingredienti è la linguetta **Ricette › Ingredienti** (da Impostazioni c'è ancora "Apri il dizionario").
- Ogni cena ha una pagina con 7 sezioni in ordine di tempo: Quando, Chi viene, Menù per portate, Quantità e spesa, Chi porta cosa, Invito, Conto (dalla Fase 10 c'è anche il Piano di cottura, tra Invito e Conto: 8 sezioni).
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

## Fase 7
- **Emoji delle ricette.**
  - Dizionario molto più ampio (circa 150 gruppi, oltre 1.200 parole: piatti italiani e internazionali, carne, pesce, verdure, frutta, latticini, dolci, pane, salse, bevande).
  - Abbinamento per **parole intere**, senza accenti, con singolare e plurale ("pizze", "funghi", "pesche"); vince la parola più specifica (piatti, bevande e basi prima degli ingredienti, gli ingredienti prima delle parole generiche; a parità, la prima parola del nome). "Pizza per 100g" → 🍕, "Pesto" → 🌿 (non 🍝), "Brodo Tonkotsu" → 🍲, "Pollo al sugo" → 🍗. Se il nome non basta, conta la prima riga utile degli ingredienti (sale, olio, acqua non contano).
  - Selettore: suggerimenti che scorrono e **"Altre…"** sempre visibile a destra (anche un tocco sull'anteprima), che apre una griglia per categorie e un campo dove scrivere qualsiasi emoji con la tastiera (accetta un'emoji sola).
  - Un'emoji **scelta a mano** si salva come tale (`emojiManual`) e non viene mai cambiata in automatico; un'emoji vuota o di default 🍽️ non scelta a mano si deduce al salvataggio.
  - **"Suggerisci emoji"** nel menu ⋯ di Ricette e di Ingredienti: anteprima per le voci con emoji vuota o 🍽️, da accettare o cambiare una per una, più "Applica tutte"; in un gruppo a parte ("Forse da cambiare", esclusi da "Applica tutte") quelle con un'emoji che non c'entra né col nome né con gli ingredienti (per esempio "Pesto" con 🍝).
  - Stesso meccanismo per gli ingredienti del dizionario e le voci della spesa (gli amici non hanno emoji).
- **Basi e salse fuori dalle portate.**
  - Sono basi le ricette con tag Base, Salsa, Condimento, Brodo, Sugo, Impasto o Componente (anche al plurale) e quelle usate come componente di un'altra ricetta.
  - "Assegna portate": chip **"Base / salsa"** (tag "Base"); le basi senza portata sono in fondo nella sezione chiusa **"Basi e salse (n)"**, dove si possono riassegnare; non contano in "Senza portata".
  - Ricette: pillola **"Basi e salse"**; "Senza portata" e l'invito "N ricette senza portata" non le contano.
  - Foglio "+ Aggiungi primo": le basi compaiono solo con "Tutte"/"Mostra tutte le portate", in fondo sotto "Basi e salse", o cercandole per nome; aggiungerne una non le dà il tag della portata. Tolta la casella "Mostra anche le ricette usate come componenti".
  - Una ricetta che è sia base sia portata (un sugo che è anche un primo) resta nella sua portata.

## File
- `index.html`: l'app.
- `manifest.webmanifest`: installazione come app (icone in `icone/`).
- `qrcode.min.js`: qrcodejs 1.0.0 (davidshimjs, licenza MIT in `qrcode.LICENSE`), copia locale per i QR offline.
- `sw.js`: uso offline (attivo solo su http/https). **A ogni rilascio** aggiornare `VERSION` in `sw.js` con le prime 12 cifre dello SHA-256 di `index.html`.

## Fase 8 (25/12/2026)
- Avviso "È pronta una nuova versione" con il pulsante Aggiorna: l'app controlla gli aggiornamenti all'apertura, quando torna in primo piano e ogni ora.
