---
name: landing-premium
description: >-
  Costruisce landing page e siti-esperienza cinematografici premium (stile
  award-winning) end-to-end. Fa domande guidate all'utente, compone un brief
  creativo, genera gli asset visivi (1 hero image di riferimento + N clip video
  coerenti via MCP Higgsfield/Seedance), li processa con ffmpeg (frame per lo
  scroll-scrub su canvas, video background ottimizzati, loop hover per le card,
  poster still), costruisce il sito (hero scroll-scrub, sezioni full-bleed con
  parallasse, griglia di card con autoplay all'hover, form/CTA, grana pellicola,
  reveal on-scroll, versione mobile con card swipe) e lo verifica su localhost.
  USA SEMPRE questa skill quando l'utente vuole una landing page, una one-page,
  un sito vetrina, un sito-esperienza, una hero cinematografica, un sito
  "premium / di lusso / award-winning", oppure incolla un prompt che descrive un
  sito con video, scroll animato o effetti — anche senza dire esplicitamente
  "landing". Triggera con frasi come "fammi una landing per X", "sito
  cinematografico", "landing di lusso con video", "one-page animata", "hero a
  scroll", "un sito-esperienza per il brand Y", "costruisci il sito da questo
  brief". NON usarla per semplici ritocchi a siti esistenti, blog su CMS, o web
  app applicative con logica di business.
compatibility: >-
  Richiede il MCP di generazione media Higgsfield/Seedance (generate_image,
  generate_video, models_explore, balance, job_display) per gli asset, ffmpeg
  nel PATH per il processing, e i preview tools (preview_start/eval/screenshot)
  per la verifica su localhost. Se il MCP media non è collegato, la skill può
  comunque costruire il sito con asset placeholder e spiegarlo all'utente.
---

# Landing Premium

Costruisce **landing page cinematografiche da premio** — il tipo di sito che sembra
uscito da Awwwards: hero che si "scrub-a" con lo scroll come un film, sezioni
full-bleed con parallasse, card che si animano all'hover, tipografia editoriale,
grana pellicola, e un mondo visivo coerente generato apposta con l'AI.

La regola d'oro di questa skill: **prima si genera UNA hero image di riferimento,
poi TUTTE le clip video la referenziano.** È questo che rende il sito coerente
invece di un collage di generazioni scollegate. Un mondo, una luce, una palette.

Non è un generatore di template. È un piccolo studio creativo: intervista il
cliente, scrive un brief, produce gli asset, monta il sito e lo collauda.

## Il flusso (5 fasi)

Segui le fasi in ordine. Ogni fase ha un file di riferimento da leggere **quando
ci arrivi** (non tutti in una volta — carica il contesto che serve, quando serve).

### Fase 0 — Intake: intervista il cliente
Non partire mai a costruire "a sensazione". Fai domande mirate.
→ Leggi `references/intake-questions.md` per il set di domande e come porle bene
(con lo strumento `AskUserQuestion` quando disponibile, per rendere le scelte
comode). Copri: soggetto/brand, settore, obiettivo, mood & palette, sezioni,
se c'è una griglia prodotti/tier, tipo di CTA/form, quante clip video (⇒ budget),
tipografia, tono di voce.

Se l'utente ti ha già dato un brief dettagliato (come un prompt lungo), **non
ri-interrogarlo su tutto**: estrai le risposte dal brief, poi chiedi solo i 2-3
buchi che restano e conferma.

### Fase 1 — Brief: componi ed esegui il prompt creativo
Trasforma le risposte in un unico **brief creativo** strutturato (soggetto,
palette, sezioni, copy di riferimento, elenco delle clip con la loro regia).
→ Leggi `references/prompt-recipe.md` per lo schema esatto.
Mostralo all'utente in forma breve e chiedi l'ok prima di spendere crediti.

### Fase 2 — Asset: genera hero + clip
Genera **1 hero image** (still di riferimento, 16:9, alta risoluzione) e poi
**N clip** Seedance che la referenziano.
→ Leggi `references/asset-generation.md` per modelli, parametri, controllo costi,
la tecnica del reference-image, e i trucchi di regia.
Poi scarica le clip e lancia la pipeline ffmpeg (`assets/process.sh`).

### Fase 3 — Build: monta il sito
Costruisci il sito riusando l'engine e il design-system già pronti.
→ Leggi `references/build-guide.md`. Parti da `assets/engine.js`,
`assets/styles.css` e `assets/index.html` come scaffold, poi personalizza
palette, copy e sezioni. Non riscrivere il motore scroll-scrub da zero: è
delicato (damping, DPR, fallback) e quello nell'asset è già collaudato.

### Fase 4 — Verifica: localhost + checklist
Lancia su localhost e **verifica davvero** i tre punti critici: hero scroll-scrub,
hover autoplay delle card, form/CTA.
→ La sezione "Verifica" di `references/build-guide.md` spiega il metodo e — cosa
fondamentale — il **gotcha dell'ambiente headless** (la preview è `document.hidden`,
quindi i video muti non avanzano e le transizioni CSS si congelano; gli screenshot
dipingono in modo affidabile solo a `scrollY = 0`). Verifica via `eval` sullo
stato del DOM, non solo con gli screenshot. Non dire "fatto" senza aver
controllato questi tre punti.

## Principi di design (la stella polare)

Questi valgono per ogni landing, qualunque brand:

- **Coerenza del mondo visivo.** Un'unica hero image di riferimento alimenta ogni
  clip. Stessa luce, stessa palette, stesso "set". È la differenza tra un film e
  un collage.
- **Due strati di colore.** Uno strato "lusso" (i colori caldi/materici del brand:
  crema, oro, champagne, avorio…) e una "cornice istituzionale" (2 colori scuri e
  decisi che fanno da struttura). Il lusso respira, la cornice contiene.
- **Tipografia editoriale.** Un serif da display per le frasi grandi + un sans
  pulito per label/kicker/UI (maiuscoletto, tracking largo). Mai un solo font.
- **Aria.** Whitespace generoso. Il lusso è ciò che *non* metti.
- **Movimento lento.** Push lenti, dissolvenze, parallasse gentile. Niente
  animazioni "nervose". La calma è premium.
- **Grana + vignettatura.** Un filo di grana pellicola e una vignettatura leggera
  legano gli asset AI e tolgono il "sapore digitale".
- **Copy sensoriale, mai urlato.** Frasi brevi, evocative, sicure di sé. L'esclusività
  si suggerisce, non si strilla.
- **Mobile vero.** Le griglie diventano caroselli swipe con scroll-snap; i titoli
  non devono mai debordare (verifica `scrollWidth ≤ clientWidth`).

## Struttura dell'output

Crea il sito in una cartella dedicata (es. `nome-progetto/`) con questa forma:

```
nome-progetto/
├── index.html
├── styles.css
├── main.js
├── tools/process.sh
└── assets/
    ├── fonts/            (se hai font locali da riusare)
    ├── hero.png          (master della hero image)
    ├── video/
    │   ├── raw/clip1..N.mp4      (originali scaricati, non serviti)
    │   ├── clip*.mp4             (background ottimizzati)
    │   └── card-*.mp4            (loop per hover)
    ├── frames/hero/f_0001.jpg…  + manifest.json   (scroll-scrub)
    └── posters/*.jpg     (still per card, sezioni, poster dei video)
```

## Note importanti

- **Crediti.** Le clip Seedance costano (verifica con `balance` e `get_cost` prima).
  Chiedi conferma all'utente prima di generare N clip. Tipicamente 3-4 clip bastano
  per una landing ricca; riusa le stesse clip su più sezioni/card se serve.
- **Fallback senza MCP media.** Se il MCP di generazione non è collegato, costruisci
  comunque il sito con immagini/gradient placeholder e di' chiaramente all'utente
  cosa manca e come collegarlo.
- **Disclaimer.** Se il soggetto evoca un marchio reale (evento, club, azienda),
  metti in footer una riga che chiarisce che è un tributo/omaggio creativo
  indipendente, non affiliato. Non usare loghi/font protetti oltre la demo.
- **Riuso.** Se in un progetto precedente esistono già font, loghi o un engine
  adatto (es. una landing sorella nella stessa cartella), riusali invece di
  ripartire da zero.
- **Non overtriggerare.** Per un ritocco a un sito esistente o una web app
  applicativa, non serve tutta questa macchina: fallo direttamente.
```
