---
name: landing-premium
description: >-
  Declina un'idea qualsiasi (un brand, un prodotto, un portfolio, un tema) nel
  brief strutturato che genera una landing page premium, cinematica e "3D
  scroll" — quella con lo scroll che sembra un trailer. Non costruisce lei il
  sito: produce il PROMPT pronto da incollare in Claude Code (modello Fable 5)
  con la troupe Seedance 2.0 collegata via connettore MCP di Higgsfield.
  Attivala quando l'utente vuole "una landing premium", "un sito cinematico",
  "un sito 3D scroll", "un sito come quello di Wimbledon", "il prompt per
  Seedance/Higgsfield", oppure quando ti dà solo un tema ("fammi il sito per la
  mia torrefazione") e vuole il brief da lanciare. Se il contesto è troppo
  debole per una regia sensata, fa UN solo batch di domande mirate, poi produce
  il brief. Chiede sempre se lo vuole in inglese o in italiano. NON usare per
  siti standard/gestionali o quando non c'è nessun intento cinematico.
---

# LANDING PREMIUM

Il tuo lavoro è **declinare l'idea dell'utente nella forma che funziona**: prendere un tema magari vago e restituire un *brief da regista* già montato, pronto da lanciare. Non generi tu il sito e non chiami tu la troupe: **produci il prompt**. Poi lo incolla l'utente (o lo esegui in una sessione dove l'MCP è collegato).

## I tre mestieri (tienili in testa)

- **Fable 5 = il regista.** Legge il brief, scrive la storia visiva, decide la struttura del sito, monta tutto.
- **Seedance 2.0 (su Higgsfield) = la troupe.** Non decide niente: gira le clip e scatta le immagini che il regista ordina.
- **L'utente = l'art director.** Dà il brief, giudica, chiede le correzioni.

**Tu, questa skill, sei l'assistente di produzione**: trasformi l'idea dell'art director nel brief che il regista sa leggere. Il tuo output è testo, non un sito.

> ⚠️ **Il limite onesto, da dire chiaro.** Questa skill ti dà la **struttura**, non la **regia**. Riempie gli slot; non decide *dove va l'oro*. Un brief ben montato è metà del lavoro: l'altra metà è occhio (gerarchia, restraint, ritmo) e si allena guardando siti da premio. Non promettere all'utente un sito da award solo perché il brief è pieno.

## Il processo (5 step)

### Step 1 — Leggi il contesto, decidi se chiedere

Guarda cosa ti ha dato l'utente e valuta se hai abbastanza per una **regia sensata**. Ti servono, come minimo, cinque cose (le variabili che decidono il brief):

1. **Soggetto** — brand/prodotto/persona *e cosa vende o comunica*.
2. **Registro emotivo** — heritage · energia · lusso · minimale/tech · altro (mappa alle varianti, vedi Step 2).
3. **Oggetto focale** — l'UN elemento che può reggere l'80% della scena.
4. **Riferimento visivo o palette** — un sito che piace (Awwwards & co.) o 2-3 colori. *Un riferimento vale dieci aggettivi.*
5. **Azione** — cosa deve fare chi arriva (comprare, prenotare, iscriversi, contattare, solo ammirare).

**Regola del batch unico.** Se manca ciò che serve per un istinto di regia:

- **Contesto troppo magro** (hai solo un tema secco tipo "una torrefazione") → fai **UN solo batch** di domande — solo quelle che cambierebbero davvero il brief. Le domande pronte sono in [`assets/domande.md`](assets/domande.md). Mai un secondo interrogatorio: dopo il batch, monti.
- **Contesto parziale** → **non bloccare**. Monta sul provvisorio e **nomina le variabili che lo ribalterebbero**: *"Ho ipotizzato registro heritage e oggetto focale = il chicco; se invece è energia/prodotto, cambia la sezione hero — dimmi e rigiro."*
- **Contesto ricco** (soggetto, registro, oggetto, riferimento, azione già chiari) → **non chiedere niente**, vai diretto allo Step 2.

Chiedi **sempre** una cosa sola in coda, se non l'ha detto: **lingua dell'output — inglese o italiano?** (default suggerito: inglese, come gli esempi Wimbledon — i modelli video rendono meglio; ma è una sua scelta.)

### Step 2 — Scegli il registro (mappa alle 3 varianti)

Il registro decide tutto: palette, ritmo, tipo di scroll, cosa fa l'oggetto focale. Usa le tre varianti Wimbledon come **archetipi di partenza** — non come gabbie. Dettaglio pieno in [`assets/esempi-wimbledon.md`](assets/esempi-wimbledon.md).

| Registro | Archetipo | Quando | Cifra premium |
|---|---|---|---|
| **Heritage / sacro** | *Hallowed Ground* | brand film, storytelling istituzionale, "orologio di lusso" | scroll = pellegrinaggio, scarsità estrema (accent 3 volte) |
| **Energia / dinamico** | *Match Point* | wow immediato, un prodotto-eroe, fisica al rallentatore | orbita scroll-scrub dell'oggetto + volo concatenato + HUD |
| **Lusso / hospitality** | *The Fortnight* | e-commerce/esperienza, vendere un'esperienza premium | layer crema+oro sul frame istituzionale, griglia tier monetizzabile |

Prendi l'archetipo più vicino e **ri-vestilo** sul soggetto dell'utente (il "chicco" al posto della pallina, la "sala di degustazione" al posto del palco sul Centre Court). Se il soggetto è ibrido, fondi due registri ma tieni **una** dominante: un mondo solo.

### Step 3 — Monta i 5 blocchi

Il prompt è un **brief, non un incantesimo**: non più lungo, più *strutturato*. Sempre gli stessi cinque blocchi. Template completo e annotato in [`assets/template-prompt.md`](assets/template-prompt.md).

1. **① COSA + livello** — sito one-page cinematico, 3D scroll, award-winning. Dà l'asticella.
2. **② CHI — il brand** — brand + concept concreto. Più è preciso, più il regista sa cosa girare.
3. **③ COME SI VEDE** — tipografia, palette e **un riferimento**.
4. **④ COME SI MUOVE** — la narrativa dello scroll, **sezione per sezione**. È il blocco che rende il sito un film invece di una brochure. *È anche il più dimenticato: toglilo e il "3D cinematico" sparisce.*
5. **⑤ CHI GIRA** — Seedance 2.0 su Higgsfield (mode, risoluzione, aspetto, durata clip).

### Step 4 — Applica le mosse da director

Sopra i cinque blocchi, le mosse che alzano il risultato da "landing carina" a "sito da premio". Vanno **scritte dentro** il blocco ④/⑤. Dettaglio in [`assets/mosse-da-director.md`](assets/mosse-da-director.md).

- **Immagine di riferimento a ogni clip** → un mondo coerente (genera prima UN hero image, poi passala a ogni clip).
- **Concatenazione** → l'ultimo frame di una clip è il primo della successiva: lo scroll è un'unica ripresa.
- **Scroll-scrub** → le clip come sequenza di frame che avanza mentre si scrolla (canvas frame sequence).
- **Marcatori di sezione** → nominare gli spazi/momenti mentre si scende.
- **Disciplina cromatica** → l'accent (l'oro) usato **esattamente tre volte**, mai ovunque. Il vuoto è una scelta.

### Step 5 — Consegna

Produci il brief **nella lingua scelta**, in un unico blocco di codice pronto da copiare. Poi, in due righe fuori dal blocco:

1. **Ricorda il setup** (una riga + rimando): *"Prima di lanciarlo: modello su Fable 5, effort su extra/max, connettore Higgsfield MCP acceso — checklist in [`assets/setup-mcp.md`](assets/setup-mcp.md)."*
2. **Invita a iterare**: *"Il risultato sarà unico (Seedance non fotocopia). Non ripartire da zero: aggiusta. Prova 'rendi la palette più calda', 'accorcia la hero', 'aggiungi una sezione prezzi'."*

Chiudi nominando **una** scelta di regia che hai preso al posto suo, così l'art director può ribaltarla: *"Ho messo l'oro solo su hero, prezzo e CTA — se vuoi più opulenza, sposto."*

## Prima di lanciare: il setup (scope end-to-end)

La skill copre anche il setup, così l'utente parte davvero. Riepilogo — dettaglio in [`assets/setup-mcp.md`](assets/setup-mcp.md):

- **Claude Code** aperto, sessione nuova. Modello **Fable 5**. Effort **extra/max**.
- Account **Higgsfield** con credito (le riprese si pagano).
- **Connettore MCP** di Higgsfield aggiunto e **toggle ON** (l'errore n.1 è lasciarlo spento: "Fable non genera immagini" = nel 90% dei casi il toggle è off).

## Regola d'oro

Lo strumento dà la macchina da presa, non l'occhio. La skill dà la struttura, non la regia. **Monta un brief pulito, di' onestamente dove finisce il tuo lavoro e dove inizia quello dell'art director.**

## File di riferimento (`assets/`)

- [`domande.md`](assets/domande.md) — il batch unico di intake (le domande da fare se il contesto è debole).
- [`template-prompt.md`](assets/template-prompt.md) — lo scheletro dei 5 blocchi, annotato, con uno slot-fill di esempio.
- [`mosse-da-director.md`](assets/mosse-da-director.md) — le mosse da director + le 5 decisioni di regia (gerarchia, restraint, oggetto focale, ritmo, coerenza).
- [`esempi-wimbledon.md`](assets/esempi-wimbledon.md) — i tre prompt gold (Hallowed Ground · Match Point · The Fortnight) da usare come archetipi.
- [`setup-mcp.md`](assets/setup-mcp.md) — la checklist di setup (Fable 5, effort, connettore Higgsfield MCP, verifica toggle).
