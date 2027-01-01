# Idee di sviluppo

Raccolta delle idee discusse con l'utente. Le prime quattro sono **realizzate nella Fase 11** (ramo `fase11`); aiuto alla compilazione, alternative (passi 1–3) e inglese (tappa 1) nella **Fase 12** (ramo `fase12`, vedi il README); le altre sono decisioni di progetto da rileggere prima di scrivere codice.
Ultimo aggiornamento: 01/01/2027.

## Come usarlo
- Chi lavora su una fase nuova legge qui le idee collegate, aggiorna lo stato e scrive le decisioni prese.
- Regole dell'utente che valgono sempre: l'app non deve appesantirsi (niente schermate nuove se basta una riga), piccole aggiunte con un tocco, tutto deve funzionare anche da telefono.

## Stato in breve
| Idea | Stato |
|---|---|
| Varianti delle ricette: «versioni» e «opzioni» (sotto) | **Fatta** (Fase 11); il gruppo «una sola a scelta» è **rimandato** |
| Piatti per bambini (sotto) | **Fatta** (Fase 11) |
| Aiuto alla compilazione: scorciatoie per ingredienti e procedimento (sotto) | **Fatta** (Fase 12) nei punti 1–3; «Dividi in passi» e suggerimento del nome standard **da fare** |
| Revisione grafica della pagina di modifica ricetta da parte di un designer (sotto) | **Prossimo passo**: proposta del designer (le scorciatoie della Fase 12 hanno un aspetto provvisorio) |
| Lingua inglese (sotto) | Tappa 1 **fatta** (Fase 12: ricette in inglese riconosciute); tappe 2–5 dopo il designer |
| Alternative agli ingredienti non idonei: più precise e personalizzabili (sotto) | **Fatta** (Fase 12) nei passi 1–3; passo 4 (per persona) non ora; passo 5 con la sostituzione |
| Componenti mostrati nella loro portata (sotto) | **Fatta** (Fase 11), con casella «pronto» propria |
| Stampa menù (sotto) | **Fatta** (Fase 11) |
| "Menu per più cene" | **Scartata** (30/12): nemmeno l'utente ricorda a cosa si riferisse |
| Sostituire un ingrediente (togli 50 g di X, l'app propone Y) | **In pausa** |
| Prompt pronto per un assistente IA ("Copia prompt": ricetta + domanda, da incollare in Claude/Gemini/ChatGPT) | **In pausa**; chiave API personale solo più avanti e mai come unico modo |
| Valori nutrizionali (tabella propria solo per ~40 ingredienti comuni, oppure stima IA) | **In pausa** |
| Dispensa | Accantonata (troppo difficile da tenere aggiornata) |
| Promemoria | Non serve |

Già fatte (per non riproporle): timer nei passi e nella modalità cucina, esclusioni alimentari con preset delle tradizioni (Fase 9); prove delle ricette (Fase 10); piano di cottura (Fase 10, altra chat); modalità supermercato (Fase 5B).

---

## Varianti delle ricette

### Decisioni della Fase 11 (tavolo a tre, 30/12/2026)
- **Nomi in interfaccia**: «versioni» (tipo B) e «opzioni» (tipo A); «varianti» resta solo per «Marco senza Chashu». Rinominati anche il banner «Variante per «cena»» → «Per «cena»» e il campo «Attenzione / varianti» → «Attenzione / alternative».
- **Domanda 1 — prefisso**: `[Nome] …` / `[senza Nome] …` a inizio riga (regola `^\[(senza\s+)?([^\]]{1,24})\]\s+`), con i chip «+ Opzione» nel modulo. Niente selettore per riga.
- **Domanda 2**: ogni versione ha le sue opzioni («Crea versione» le copia, poi vivono da sole).
- **Domanda 3 — peso**: nella scheda una sola riga di chip scorrevole (versioni · opzioni), nascosta se non serve; nel piatto della cena una riga chiusa «Versione: X · senza Vino ▾» che si apre al tocco.
- **Da decidere → deciso**: opzioni **accese** di partenza (la ricetta come è scritta), l'app ricorda l'ultima scelta; righe spente **barrate e grigie** negli ingredienti della scheda, nascoste in passi, carrello, modalità cucina e piano; «Consigliata» anche con una sola persona.
- **Sicurezza**: fuori da una cena il controllo legge tutte le righe (caso peggiore) e dice cosa porta un'opzione; nella cena filtra solo con `dish.optionsOn` salvato (nomi sconosciuti o mancanti → caso peggiore); una riga con un'etichetta che il piatto non conosce conta sempre. I testi esistenti con `[qualcosa]` a inizio riga sono elencati una volta in un avviso.
- **Rimandato**: il gruppo di opzioni «una sola a scelta» (vino **oppure** gorgonzola, sintassi possibile `[Vino|Gorgonzola]`, da costruire come `componentGroups` modo `one`). Per ora si fanno con due opzioni o con due versioni.

Non sono le **prove** (quelle sono versioni nel tempo della stessa ricetta, con una "principale"). Le varianti sono versioni **parallele**, tutte valide: si sceglie quale usare ogni volta. Esempio: «Risotto al radicchio» con vino, con gorgonzola, senza nessuno dei due.

### Due tipi di variante (decisione dell'utente)
**Tipo A — stessa ricetta con un ingrediente in più (opzione).** Gli ingredienti che si possono mettere o no sono segnati come opzionali; quando l'opzione è accesa entrano nell'elenco ingredienti, nel carrello **e nel procedimento** (il passo "sfuma con il vino" compare solo se c'è il vino).

**Tipo B — ricette diverse, scollegate nei contenuti.** Se senza gorgonzola serve più grana, un brodo più saporito, quantità diverse di riso, brodo o radicchio, è una ricetta a sé. Le varianti B restano **separate** e non cambiano insieme: la modifica della base non si propaga (decisione dell'utente). Al massimo un avviso: «Ci sono altre 2 varianti: vuoi controllarle?».

Regola pratica: se cambiano poche righe, opzione (A); se cambiano quantità di base o procedimento in modo ampio, variante separata (B).

### Come potrebbero stare insieme
- **B = ricette vere collegate.** Ogni variante B è una ricetta normale con un legame alla ricetta di base (es. `variantOf` o un identificativo di famiglia). Tutto il resto funziona senza modifiche: carrello, cene, controllo allergie, prove (ogni variante ha le sue), backup. Nella lista ricette una sola scheda per famiglia («Risotto al radicchio · 3 versioni»). Un pulsante «Crea variante» copia la ricetta e chiede il nome.
- **A = opzioni dentro la ricetta.** Proposta di scrittura, da confermare: righe etichettate nel testo con un prefisso tra parentesi quadre, sia negli ingredienti sia nel procedimento:
  ```
  [Vino] 100 ml vino bianco
  [Gorgonzola] 80 g gorgonzola
  [senza Gorgonzola] 40 g grana in più
  ...
  [Vino] Sfuma con il vino e lascia evaporare.
  ```
  Il prefisso `[Nome]` vuol dire «solo se l'opzione Nome è accesa»; `[senza Nome]` vuol dire «solo se è spenta» (così si copre anche il caso «se non metto il gorgonzola metto più grana» senza una ricetta separata). Vantaggi: il testo resta leggibile e condivisibile, il backup non cambia, le prove copiano le etichette da sole, le quantità si scalano come ora. Un aiuto nel modulo di modifica (pulsante per inserire l'etichetta) evita di scriverla a mano.
  Alternativa da valutare: scelta per riga con un selettore «Solo con…» invece del prefisso.
- Un gruppo di opzioni «una sola a scelta» (vino **oppure** gorgonzola) è la stessa idea dei gruppi già presenti nei componenti (`componentGroups`, modo `one`/`many`): riusare quel concetto.
- I **componenti** esistenti restano per piatti composti da più pezzi (ramen: brodo, noodles, topping). Le varianti servono per scegliere una versione intera.

### Cosa deve fare l'interfaccia
Niente schermate nuove.
1. **Cucino per me o la famiglia.** Apro la ricetta: in alto una riga «Versione: Classica · Con gorgonzola · Per chi evita il latte» (varianti B) e sotto gli interruttori delle opzioni (A). Scelgo, imposto le persone, avvio i passi. L'app ricorda l'ultima scelta. Facoltativo: se esiste un gruppo «Famiglia», segnare quale versione va bene per tutti.
2. **Cena con ospiti.** Scelgo gli ospiti e aggiungo il piatto. L'app valuta ogni variante e ogni combinazione di opzioni con le regole già presenti (allergie, intolleranze, diete, esclusioni come alcol e maiale) e propone una versione: «Consigliata: Con gorgonzola (va bene per tutti)», da confermare con un tocco. Ordine: prima nessun rosso e nessun giallo, poi solo gialli («Da verificare»), poi la meno problematica. A parità, la variante con più stelle nelle prove, poi l'ultima usata. Le altre restano scelte possibili con il motivo: «Con vino: Marco non beve alcol». Per le opzioni (A) la proposta spegne quelle che creano un rosso. Se nessuna va bene a tutti, propone la meno problematica e dice per chi; può offrire di creare una nuova variante dalla più vicina.
3. **Qualcuno arriva all'ultimo.** Aggiunto l'ospite, sotto il piatto compare: «Con Marco la versione «Con vino» non va. Spegni il vino / passa a «Con gorgonzola»?». Un tocco, e quantità e spesa si ricalcolano. Va risolto insieme al punto già aperto nel piano: se la spesa era già fatta, mostrare cosa cambia (cosa aggiungere, cosa non serve più) — è lo stesso problema di «ricalcolo spesa quando cambiano gli ospiti».

### Dati (da definire)
- Il piatto in cena salva già una copia del testo della ricetta (`ingredientsText`, `baselineText`) e `recipeId`; per le varianti servirebbe: l'`recipeId` della variante B scelta e l'elenco delle opzioni A accese (come già avviene per `componentRecipeIds`).
- Le opzioni A vanno lette ovunque si leggono ingredienti e passi: `parseRecipe` / `evaluateFriend` (controllo ospiti), `getRecipeSteps` / `buildCookPlan` (passi, modalità cucina, timer), scalatura quantità, `autoApplyEventQuantities` e carrello, condivisione e backup (il testo con le etichette viaggia già così).
- Da decidere: opzioni accese o spente di partenza; come si mostra una riga disattivata nella lista ingredienti (nascosta o barrata); se una variante A può essere «consigliata» anche con una sola persona selezionata.

### Domande aperte
1. Prefisso `[Nome]` nel testo oppure selettore per riga?
2. Le opzioni di una ricetta valgono anche nelle varianti B, o ogni variante ha le sue?
3. Quanto pesa la riga di scelta nella scheda ricetta e nel piatto della cena? (vincolo: restare leggera)

---

## Piatti per bambini

**Decisioni della Fase 11 (fatto):** il segno è il tag «Bambini» (badge 🧒, nessun campo nuovo); mettendo il tag le persone della ricetta diventano 1. La riga «Per i bambini (N): … +» compare sotto il menù solo con un bambino in una fascia a porzione 0%, con il verdetto per quei bambini, ordinata per più usate e più stelle; non si aggiunge da sola. Quantità = ricetta per 1 bambino × bambini delle fasce a 0%.

**Punto di partenza (verificato nel codice, `main` f6f25f3):** i bambini oggi **contano** nelle quantità con un peso per fascia d'età (`getPersonAgeBand`, `eventPortionCount`, `portionCountOf`). Valori di partenza (`AGE_BANDS_DEFAULT`): sotto 6 anni porzione 50% e quota 0%; da 6 a 16 anni porzione 75% e quota 50%; oltre diventa adulto (100%). Le soglie e le percentuali si cambiano nelle impostazioni (fasce d'età). Quota da pagare e porzioni sono due calcoli separati. **Questo calcolo non si tocca.**

**Regola decisa dall'utente:** una fascia con porzione sugli ingredienti **0%** significa che quei bambini non mangiano i piatti degli adulti e quindi mangiano il **piatto per bambini**; con una porzione maggiore di 0% mangiano i piatti degli adulti ridotti e non serve il piatto per bambini. Nessuna soglia nuova da gestire: si usano le fasce esistenti.

Come funzionerebbe:
- Una ricetta normale con un segno «Piatto per bambini» (pollo semplice, wurstel, pasta in bianco…). Può essere un primo o un secondo (usa la portata della ricetta). Ricette, carrello, controllo allergie e piano di cottura funzionano già.
- Nel menù della cena, solo se c'è almeno un bambino in una fascia a 0%, compare una riga «Per i bambini (2): Pollo e patatine · Wurstel…» con un tocco per aggiungere. Non si aggiunge da solo: si propone. All'inizio il piatto più usato o con più stelle (vedi prove).
- Quantità del piatto per bambini: la ricetta è per «1 bambino» e si moltiplica per i bambini in fasce a 0%.
- Il bambino che mangia il piatto per bambini continua a contare con il peso della sua fascia negli altri piatti (primo, ecc.): se la fascia è a 0% è proprio lo 0%.
- Allergie ed esclusioni (maiale, alcol…) valgono anche per questi piatti: se i wurstel non vanno, l'app può proporne un altro.
- Con le impostazioni di partenza (50% e 75%) la funzione non compare: l'utente la attiva mettendo 0% a una fascia.

---

## Componenti mostrati nella loro portata

**Decisioni della Fase 11 (fatto):** riga leggera rientrata nella portata del componente con verdetto in una riga; tocco → scelta componenti del principale; **casella «pronto» propria** (il coleslaw si prepara il giorno prima); conta nel «c'è un piatto per tutti» della portata; nell'invito «Coleslaw (con Pulled Pork)». Basi e salse restano dentro il piatto.

**Situazione (screenshot dell'utente, cena con Pulled Pork):** Coleslaw Cremoso è un componente collegato a Pulled Pork. Appare dentro la scheda del secondo, con «Non va bene per: Enrica» e «Nessuna variante: tutti mangiano lo stesso piatto». Non compare tra i **contorni**, non conta per «c'è un piatto per tutti» del contorno e **non è nell'invito**. Nell'invito oggi (`dishInviteName`) un componente entra solo se la ricetta ha gruppi di scelta dichiarati; un componente «parte della ricetta» non viene nominato.

**Proposta (solo visualizzazione, nessun cambio di dati):**
- Se la ricetta del componente ha un tag di portata (Contorno, Dolce…), la cena lo mostra anche nel blocco di quella portata, come riga più leggera: «🥬 Coleslaw Cremoso · con Pulled Pork», con il suo controllo allergie («Va bene per 14 su 15», «Non va bene per: Enrica»). Toccandola si apre la scelta dei componenti del piatto principale.
- Nella scheda del piatto principale la scelta dei componenti resta (è lì che si decide), ma il verdetto lungo può ridursi a una riga.
- Il «c'è un piatto per tutti / niente per…» della portata (`course-cover`) considera anche questi componenti.
- L'invito elenca il componente nella sua portata, con «(con Pulled Pork)».
- Basi e salse senza portata (brodo, sugo: `recipeIsBaseOnly`) restano dentro il piatto, come adesso.
- Quantità, carrello e costi non cambiano. Se si toglie il piatto principale, sparisce anche la riga del componente.
- Da decidere: se la riga del componente ha la casella «pronto» propria o segue quella del piatto principale.
- Alternativa scartata: trasformare il componente in un piatto separato (più invasiva, doppioni nel carrello e nelle quantità).

**Attenzione ai nomi:** nella cena «varianti» indica già un'altra cosa (chi mangia il piatto senza un componente, «Marco senza Chashu»). Per le versioni di ricetta descritte sopra conviene usare un altro nome nell'interfaccia (per esempio «versioni»).

---

## Stampa menù

**Decisioni della Fase 11 (fatto):** voce «Stampa menù» nel menu ⋯ della cena, anteprima e `@media print` (solo testo, verticale): titolo, data, persone, portate come titoletti, piatto in grassetto con versione e opzioni in corsivo, componenti rientrati, sezione «Per i bambini». Interruttore «Includi allergeni» spento di partenza: numeri dei 14 allergeni accanto ai piatti, legenda e nota fissa sulle tracce. Mai nomi degli ospiti né «non va bene per». Usa lo stesso testo filtrato (versione e opzioni) del carrello. Dal telefono `window.print` → «Salva come PDF»; se non c'è, istruzioni.

---

## Menu per più cene — scartata

Nella Fase 11 il tavolo non ha capito cosa si intende: un piatto cucinato una volta e servito in più cene (avanzi, «Avanza per: …»), oppure un promemoria per non ripetere un piatto agli stessi amici («Già servito a: Cena 12/10, stessi 3 ospiti»)? **Scartata il 30/12/2026**: l'utente non ricorda a cosa si riferisse e preferisce ignorarla. Si può riprendere se torna utile. Vincolo già noto: solo una riga piccola sotto il piatto, nessuna schermata nuova.

---

## Aiuto alla compilazione (ingredienti e procedimento)

**Richiesta dell'utente (01/01/2027):** mentre scrive una ricetta vuole pulsanti che mettano subito nella riga `q.b.`, `1 cucchiaio`, `100 g`, `100 ml` e simili, per poi correggere solo il numero; serve a scrivere più in fretta e a **omogeneizzare** le ricette. Lo stesso per il procedimento (per esempio l'elenco puntato o numerato). **L'interfaccia deve restare pulita.**

### Cosa fa oggi il codice (verificato su `main` 1a1ff41)
- Il modulo di modifica ha due campi di testo semplice: `recipeEditIngredientsInput` (una riga per ingrediente) e `recipeEditStepsInput`. Sotto ciascuno c'è già una riga di chip scorrevole per le opzioni (`.opt-chips`, funzione `insertOptionLabel`, che scrive sulla riga dove sta il cursore): le scorciatoie nuove devono riusare questo meccanismo e non aggiungere una seconda barra.
- `parseIngredientLine` capisce `100 g farina`, `1 cucchiaio olio`, `3 spicchi aglio`, `1 l latte`, anche `100 gr` / `100 grammi` / `1 lt` (sinonimi scritti in modi diversi, quindi niente uniformità).
- **`q.b.` non è una quantità**: resta dentro al nome («sale q.b.»). Il dizionario riconosce comunque «sale q.b.», «q.b. sale», «sale qb», «Sale Q.B.» (il controllo allergeni non è a rischio), ma la spesa potrebbe trattare forme diverse come voci diverse: **da verificare**.
- `1 cucchiaio di olio` dà nome «di olio» (il «di» resta nel nome). Da decidere se uniformare togliendolo.
- **Il procedimento: `getRecipeSteps` toglie «1.» e «2)» ma NON i puntini** («- », «• », «* » restano nel testo della scheda). Quindi un elenco puntato oggi si vedrebbe con il trattino dentro le schede dei passi.

### Ingredienti: chip di quantità
- Proposta di partenza (da confermare): `q.b.` · `1 cucchiaio` · `1 cucchiaino` · `100 g` · `100 ml` · `1 pizzico` · `1 spicchio` · `1` (pezzo), più un «Altro ▾» (kg, l, manciata, fetta, rametto, foglia, bicchiere, tazza…). Ordine per frequenza d'uso nelle ricette già salvate, così la riga si adatta all'utente.
- Comportamento di un tocco, sulla riga dove sta il cursore:
  - riga vuota: scrive `100 g ` e **seleziona solo il numero**, così si digita la quantità al volo e si continua con il nome;
  - riga con il solo nome («farina»): antepone `100 g `;
  - riga con già quantità e unità («200 g farina»): **sostituisce l'unità**, non ne aggiunge una seconda;
  - `q.b.`: va in fondo alla riga («sale q.b.»), un'unica forma.
- I chip non devono togliere il fuoco al campo: sul telefono la tastiera non si deve chiudere (stessa cura di `insertOptionLabel`).
- **«Uniforma righe»** (pulsante piccolo, mai automatico, con anteprima «prima → dopo»): `gr`/`grammi` → `g`, `lt`/`litri` → `l`, `qb`/`Q.B.` → `q.b.` in coda, `1 cucchiai` → `1 cucchiaio`, `2 cucchiaio` → `2 cucchiai`. Per tutte le ricette insieme solo da Impostazioni, con anteprima e invito a fare prima il backup. Tocca dati dell'utente: quindi anteprima e conferma sempre.
- Idea successiva, non ora: suggerire il **nome standard** dal dizionario mentre si scrive (allergeni e spesa più precisi).

### Procedimento
- **Numerazione**: pulsanti «1. 2. 3.» (numera le righe selezionate o tutte) e «Togli numeri»; **Invio** in fondo a «3. testo» inserisce già «4. »; Invio su una riga con solo il numero chiude l'elenco.
- **Elenco puntato**: il pulsante mette «• » a inizio riga **e** `getRecipeSteps` impara a togliere «- », «• », «* » (piccola modifica), così le schede e la modalità cucina mostrano comunque i passi numerati dall'app. Da decidere con l'utente se il numerato resta l'impostazione predefinita (è quello che i passi mostrano già).
- **Tempi e temperature**: chip `⏱ 10 minuti`, `⏱ 30 minuti`, `1 ora`, `🌡 180 °C`. Inseriscono le forme che il timer (Fase 9) riconosce, quindi compare il pulsante «Avvia»; servono anche a scrivere i tempi sempre nello stesso modo.
- **«Dividi in passi»**: si incolla un paragrafo (da un sito o dall'OCR) e l'app propone i passi separati, con anteprima e conferma con un tocco. Priorità media.
- Al massimo 5–6 chip visibili e un «Altro ▾».

### Stato (Fase 12, 01/01/2027)
- **Fatti i punti 1–3** dell'ordine qui sotto, in una sola riga di chip per campo insieme alle opzioni (5 visibili + «Altro ▾»). I chip di quantità si ordinano per uso nelle ricette salvate; «Uniforma righe» è in «Altro ▾» (anteprima e conferma) e, per tutte le ricette, solo in Impostazioni con invito al backup.
- Decisioni prese: il numerato resta la forma predefinita (i passi mostrano già i numeri); il «di» dopo l'unità resta nel nome («1 cucchiaio di olio»); `q.b.` con una quantità la toglie («100 g sale» → «sale q.b.»); la spesa unisce «sale q.b.», «q.b. sale», «sale qb» (verificato). Aspetto provvisorio: posizione e disegno della riga li decide il designer, la logica è separata (`applyQtyChip`, `uniformIngredientsText`, `numberStepsText`, `stepEnterContinuation`).
- Da fare: punto 4 («Dividi in passi», nome standard suggerito).

### Ordine di lavoro proposto
1. Chip di quantità + «Uniforma righe» (valore più alto).
2. Numerazione, continuazione dell'elenco e riconoscimento dei puntini (costo basso).
3. Chip di tempi e temperature.
4. «Dividi in passi» e suggerimenti di nome.

La logica (inserire sulla riga del cursore, uniformare, rinumerare) **non dipende dal disegno**: si può costruire con una semplice riga di chip e sistemare posizione e aspetto dopo la revisione del designer.

---

## Revisione grafica della pagina di modifica ricetta (designer)

**Prossimo passo (dopo la Fase 12):** il designer fa la proposta di revisione della pagina ricette. Ci penserà il designer; da portargli anche la riga di chip della Fase 12 (scorciatoie di quantità, tempi e temperature, «Altro ▾», «Uniforma righe») e i suggerimenti toccabili delle alternative («★ Preferita» / «Non proporre più»), che oggi hanno un aspetto provvisorio.

**Decisione dell'utente (01/01/2027):** la pagina di modifica ricetta sarà rivista da un **designer**. Motivo: cresce (tag, provenienza, ingredienti con riga di chip delle opzioni e testo di spiegazione, componenti, procedimento con la sua riga di chip, pulsanti per versioni e prove) e ora si aggiungono le scorciatoie.

Da portare al designer:
- lunghezza e ordine dei campi sul telefono; campi facoltativi nascosti sotto «Altro»;
- **una sola barra di chip per campo**, visibile quando il campo è attivo, con opzioni, quantità e tempi insieme e un «Altro ▾»; posizione sopra la tastiera oppure subito sotto il campo;
- testi di aiuto lunghi (come la nota sulle opzioni `[Nome]`) dentro un «?» che si apre;
- aree di tocco di almeno 44 px, testo dei campi di almeno 16 px (niente zoom su iPhone), contrasto;
- coerenza con le altre pagine di modifica (amico, ingrediente);
- non decisi: se ingredienti e passi restano campi di testo semplice (scelta attuale, tiene i dati semplici e condivisibili) oppure diventano elenchi di righe.

Vincoli dell'utente: l'interfaccia resta **pulita**, nessuna schermata nuova, un tocco per le cose frequenti.

---

## Lingua inglese

**Richiesta dell'utente (01/01/2027):** aggiungere la lingua inglese all'app. Non ha ancora detto per chi (da chiedere: cambia l'ambito, vedi sotto).

### Che cosa c'è da tradurre (verificato su `main` be32153, ~18.000 righe in un solo `index.html`)
1. **Interfaccia**: etichette, pulsanti, suggerimenti, messaggi (`showToast`, circa 177 chiamate), testi scritti direttamente nell'HTML e nelle funzioni che disegnano le schede. Attributo `lang="it"`, manifest e nome dell'app.
2. **Testi generati**: invito (con date), testo per WhatsApp, stampa menù, riepiloghi della cena, frasi composte come «Va bene per 14 su 15 — Enrica: carne» (servono plurali e ordine delle parole).
3. **Date e numeri**: `toLocaleDateString('it-IT')` (10 punti) e simili; virgola decimale nelle quantità.
4. **Dizionario degli ingredienti**: oltre cento voci con nomi e sinonimi italiani, allergeni, intolleranze, diete, esclusioni (Fase 9), portate, unità di misura. Senza l'inglese qui una ricetta scritta in inglese («2 tbsp olive oil, 1 cup flour») non viene riconosciuta né dal controllo allergeni né dalla spesa.
5. **Unità e quantità** in inglese: `tbsp`, `tsp`, `cup`, `oz`, `lb`, `pinch`, `to taste` (il corrispettivo di `q.b.`), con eventuali conversioni (`cup` → ml, `oz` → g) decise dall'utente.
6. **Contenuti dell'utente** (nomi delle ricette, passi, note): non si traducono da soli; restano come scritti.

### Punto di architettura da decidere prima di tutto
Nei dati dell'utente (amici, ricette, cene, backup) ci sono valori scritti **in italiano come codici interni**: diete («Onnivoro», «Vegetariano»), allergie e intolleranze («Glutine», «Lattosio»), esclusioni («Alcol», «Maiale»), portate, tag. Se l'interfaccia cambiasse lingua traducendo anche questi valori, un backup fatto in italiano non si leggerebbe più in inglese e viceversa. Regola proposta: **i valori salvati restano quelli di oggi** (chiavi interne), e si traduce solo l'etichetta mostrata. Stessa cosa per i testi in `RESTRICTION_EQUIVALENTS` e `COURSE_TAG_MAP`, che oggi sono chiavi italiane.

### Proposta a tappe (indipendenti)
1. **Riconoscere le ricette in inglese** (costa poco, serve subito anche con l'app in italiano, per esempio per ricette copiate da siti inglesi): aggiungere i nomi inglesi come sinonimi alle voci del dizionario già esistenti, e le unità inglesi (`tbsp`, `tsp`, `cup`, `oz`, `lb`, `pinch`, `to taste`) a `isKnownIngredientUnit` e alla tabella delle unità. Non cambia nulla per chi scrive in italiano.
2. **Tabella delle traduzioni** con una funzione `t('chiave')` e, nell'HTML, `data-i18n`; lingua scelta in Impostazioni (predefinita: quella del telefono, modificabile) e salvata in `appSettings`. Da subito **ogni nuovo testo** va scritto con `t()` anche se esiste solo l'italiano, così il debito non cresce; i testi vecchi si spostano a gruppi (una scheda alla volta).
3. **Traduzione dell'interfaccia** scheda per scheda, con frasi composte e plurali fatti con modelli e non con testo incollato.
4. **Testi generati e date** nella lingua scelta. L'**invito** ha una lingua sua (può restare italiano anche se l'app è in inglese, e viceversa): scelta nella bozza dell'invito.
5. **Controlli**: ripetere i test delle schede in entrambe le lingue; testi inglesi più lunghi o più corti non devono rompere le schede su schermo stretto.

### Stato (Fase 12, 01/01/2027)
- **Tappa 1 fatta** (dizionario v13): ~640 nomi inglesi come sinonimi delle voci esistenti, allergeni compresi; valgono solo a parola intera (con plurale in -s) e non si aggiungono se la parola esiste già in italiano. Esclusi di proposito «chili» (in italiano i chilogrammi), «sole», «date», «port», «ale», «shellfish» (crostacei e molluschi insieme: meglio «da verificare»), «pepperoni». Unità `tbsp`, `tsp`, `cup`, `oz`, `lb`, `pinch` (e forme lunghe/plurali), «to taste» come `q.b.`: **nessuna conversione**. Allergie scritte in inglese nella scheda amico valgono come le italiane. Controllo delle coperture: nessuna parola italiana perde un allergene; le eccezioni nuove (sesame paste, tomato paste, oat cream, pine nuts, asparagus/ragù, pomegranate/grana, funghi ostrica, pasta sauce) sono elencate con il motivo nel test.
- La verifica da parte di una persona attenta ai nomi inglesi degli allergeni resta consigliata.

### Momento giusto
Tradurre **dopo la revisione grafica della pagina ricetta (designer)**: i testi di quelle pagine cambieranno e si tradurrebbero due volte. La tappa 1 (riconoscimento di ricette in inglese) e la regola «nuovo testo con `t()`» si possono fare prima.

### Da chiedere all'utente
- Per chi è l'inglese? Solo per lui, per amici che usano l'app, o per condividerla in giro? Se serve solo a leggere ricette inglesi basta la tappa 1; se si vuole l'app in inglese serve tutto.
- Il dizionario degli ingredienti in inglese va verificato da una persona madrelingua o comunque attenta (nomi degli allergeni inclusi).
- Altre lingue in futuro? Se sì conviene progettare le tabelle per più di due lingue fin da subito (costa poco).

---

## Alternative agli ingredienti non idonei: più precise e personalizzabili

**Richiesta dell'utente (01/01/2027):** oggi l'app decide da sola cosa proporre al posto di un ingrediente non idoneo: si può personalizzare?

### Come funziona oggi (verificato su `main` a1ed925)
- Ogni ingrediente del dizionario ha **una sola lista** `alternatives` (nel codice `SEED_INGREDIENTS`, riga ~3629 in poi). Si può già modificare a mano nella scheda ingrediente, campo «Alternative suggerite» (tag `ingredientAltTags`); un'alternativa personalizzata resta salvata nell'ingrediente.
- Le funzioni `buildAllergenProblem`, `buildIntoleranceProblem` e `buildDietProblem` raccolgono **tutte** le alternative degli ingredienti che causano il problema, senza distinguere il motivo. Si mostrano nei risultati di Verifica e nella cena (righe `reason-alt`).
- **Errore trovato:** per `Latte` l'elenco è «Latte di soia, Latte d'avena, Latte di riso, Latte delattosato» e compare **identico** sia per l'intolleranza al Lattosio (dove il delattosato va bene) sia per l'allergia al Latte (dove **non va bene**: contiene ancora le proteine del latte). Non è una modifica dell'utente: è il dato di partenza.
- Le alternative **non vengono controllate sugli altri ospiti**: il latte di soia può comparire anche se a tavola c'è un allergico alla soia.
- Nota per le correzioni dei dati: quando il dizionario di partenza cambia, le liste modificate dall'utente non vanno sovrascritte (`SEED_INTOLERANCE_UPDATES` agisce solo se l'elenco dell'utente è uguale al vecchio).

### Proposta a gradini
1. **Correzione (da fare presto, solo dati e filtro).** Un'alternativa vale per il **tipo di problema** giusto: «Latte delattosato» solo per il Lattosio, «Seitan» mai a chi è celiaco o ha l'allergia al glutine, e così via. Proposta tecnica: un'alternativa può portare una nota interna («non per allergia X / non per intolleranza Y»), assegnata dall'app con regole semplici e rivista a mano sulle voci a rischio (latte, uova, glutine, soia, frutta a guscio); l'utente può ancora modificare la lista senza vedere questa parte. Da controllare una per una le voci già presenti.
2. **Controllo sugli ospiti della cena.** Ogni alternativa viene valutata con le stesse regole delle ricette (`evaluateFriend`) su **tutti** gli ospiti: se crea un problema a qualcuno si nasconde o compare «non va bene per Lucia (soia)». Un'alternativa che non è nel dizionario compare come **«non verificata»**, mai come sicura.
3. **Preferenze con un tocco, sul suggerimento stesso:** «Preferita» (sale in cima), «Non proporre più» (si nasconde). Nessuna schermata nuova, niente che richieda di aprire la scheda ingrediente. Salvate con l'ingrediente (ordine della lista + elenco delle alternative nascoste, che si può riattivare dalla scheda ingrediente).
4. **Preferenze per persona:** si usano i campi «piace / non piace» che ogni amico ha già: prima ciò che piace, mai ciò che non piace.
5. **Scelta salvata nella cena** («latte di soia per Lucia»): resta scritta nella cena, nella stampa del menù e nel «chi porta cosa», e la spesa aggiunge l'ingrediente. Si lega all'idea **in pausa** «Sostituire un ingrediente con la quantità giusta»: conviene farle **insieme**.

### Cosa tenere semplice
- Una sola lista per ingrediente: le etichette «allergia / intolleranza / dieta» le assegna l'app; tre liste da compilare per ogni ingrediente sarebbero troppo pesanti.
- I nuovi pulsanti («Preferita», «Non proporre più») stanno dentro il suggerimento che già si vede; l'aspetto finale è da definire con il designer.

### Ordine consigliato
Passo 1 subito (correzione), poi 2 e 3; 4 dopo; 5 insieme alla sostituzione con le quantità.

### Stato e decisioni (Fase 12, 01/01/2027)
- **Passo 1 fatto**: ogni alternativa del dizionario di partenza ha una scheda interna (`ALT_INFO_LIST`: cosa contiene, regime, «da controllare sull'etichetta»), rivista a mano; le regole sul testo (`ALT_TEXT_RULES`) coprono latte, uova, glutine, soia, frutta a guscio, arachidi, pesce, crostacei, sesamo anche nelle liste scritte dall'utente, che non vengono sovrascritte. Trovati e corretti nel dizionario: «funghi ostrica» riconosciuti come ostriche, «panna d'avena» come panna.
- **Passo 2 fatto**: ogni alternativa si valuta con `evaluateFriend` su tutti gli ospiti; nascosta se non va bene per chi ha il problema, «non va bene per Lucia (soia)» se non va bene per altri, «non verificata» se il dizionario non la conosce o se dice «senza/vegetale/certificato».
- **Passo 3 fatto**, decisione: preferenze **globali** («★ Preferita», «Non proporre più»), salvate con l'ingrediente (`altFav`, `altHidden`), riattivabili dalla scheda ingrediente.
- Passo 4 (per persona) **non ora**; passo 5 insieme alla sostituzione con le quantità (in pausa).

### Decise con l'utente
- Preferenze per tutta l'app (non per persona); passo 1 fatto insieme ai passi 2 e 3 nella Fase 12.
