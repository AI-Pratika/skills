# Build guide — montare il sito

Riusa lo scaffold: **non riscrivere il motore da zero.** L'engine scroll-scrub è
delicato (damping, DPR, fallback, visibilità) e quello in `assets/engine.js` è già
collaudato. Il tuo lavoro è: copiare lo scaffold, impostare la palette, scrivere il
copy, comporre le sezioni con gli hook giusti, cablare gli asset.

## 1. Scaffold

Nella cartella del progetto:
```
cp <skill>/assets/engine.js   main.js
cp <skill>/assets/styles.css  styles.css
cp <skill>/assets/index.html  index.html      # scheletro di partenza
cp <skill>/assets/process.sh  tools/process.sh
cp <skill>/assets/launch.json .claude/launch.json   # o aggiungi la config
```
Poi personalizza `index.html` e `styles.css`. `main.js` di solito **non si tocca**:
funziona per convenzione sugli hook del DOM (sotto).

## 2. Design tokens (palette & font)

In cima a `styles.css` c'è un blocco `:root` con variabili. Cambia **solo quelle**
per ri-vestire tutto il sito:
```css
:root{
  --lux-1:#f7f1e4; --lux-2:#e7d6ac; --gold:#b8933f;   /* strato lusso */
  --frame-1:#06231a; --frame-2:#3d2360;               /* cornice istituzionale */
  --accent:#b8933f;                                    /* CTA/dettagli */
  --ink:#23180d; --paper:#f7f1e4;                      /* testo/carta */
  --serif:"<display serif>",Georgia,serif;
  --sans:"<UI sans>",system-ui,sans-serif;
}
```
Font: se hai OTF/WOFF del brand, mettili in `assets/fonts/` e dichiara gli
`@font-face` in cima (ci sono già i placeholder). Se non hai font locali, usa una
buona coppia serif+sans di sistema o un font pairing noto.

## 3. Catalogo sezioni (gli hook che l'engine si aspetta)

L'engine lavora **per convenzione**: usa questi id/classe/attributi e funziona da
solo. Ogni sezione è opzionale — usa quelle che servono al brief.

### Hero scroll-scrub (obbligatoria)
```html
<section id="hero">                          <!-- alto ~340vh in CSS -->
  <div class="hero-sticky">                  <!-- sticky top:0; height:100vh -->
    <img class="hero-poster" id="heroPoster" src="assets/posters/hero.jpg" alt="…">
    <canvas id="heroCanvas"></canvas>
    <div class="hero-scrim"></div>
    <div class="hero-copy" id="heroCopy">
      <span class="hero-kicker">KICKER</span>
      <h1 class="hero-title">TITOLO</h1>
      <p class="hero-sub">Sottotitolo.</p>
    </div>
    <div class="scrollcue" id="scrollcue"><span>Scroll</span><div class="cue-line"></div></div>
  </div>
</section>
```
L'engine carica `assets/frames/hero/manifest.json` + i frame e li "scrubba" sul
canvas mentre scrolli dentro `#hero`; la copy si dissolve con parallasse. **Se i
frame mancano, resta il poster** (fallback pulito) — utile per costruire prima di
avere gli asset.

### Sezione cinema (full-bleed, video + parallasse)
```html
<section class="cinema" id="ritual">
  <div class="cinema-bg" data-parallax="0.18">
    <video muted loop playsinline preload="none" poster="assets/posters/ritual.jpg">
      <source src="assets/video/clip2.mp4" type="video/mp4"></video>
  </div>
  <div class="cinema-scrim left"></div>              <!-- left|center|right -->
  <div class="cinema-inner left">
    <div class="block">
      <span class="eyebrow reveal">KICKER</span>
      <h2 class="display reveal d1">Frase <span class="italic">display.</span></h2>
      <p class="lede reveal d2">Lede sensoriale…</p>
    </div>
  </div>
</section>
```
L'engine fa **lazy-load + autoplay quando in vista** (IntersectionObserver) e
**parallasse** sul `data-parallax`. Alterna `left`/`center`/`right` fra le sezioni.

### Sezione editoriale (chiara) + griglia di card con hover autoplay
```html
<section class="editorial" id="tiers-sec">
  <div class="sec-head">
    <span class="eyebrow reveal">HOSPITALITY</span>
    <h2 class="sec-title reveal d1">Titolo <span class="italic">sezione.</span></h2>
    <p class="sec-sub reveal d2">Sottotitolo.</p><div class="rule reveal d3"></div>
  </div>
  <div class="tiers" id="tiers">
    <article class="tier reveal" data-clip="assets/video/card-terrace.mp4">
      <div class="tier-media">
        <img src="assets/posters/terrace.jpg" alt="…">
        <video muted loop playsinline preload="none"></video>
        <span class="tier-tag">Tag</span>
      </div>
      <div class="tier-body">
        <h3 class="tier-name">Nome</h3>
        <p class="tier-pitch">Pitch di una riga.</p>
        <div class="tier-foot">
          <div class="tier-price">€1.450<small>per …</small></div>
          <a class="tier-cta" href="#form">Enquire <span class="arw">→</span></a>
        </div>
      </div>
    </article>
    <!-- altre card… -->
  </div>
  <p class="swipe-hint">← Swipe →</p>
</section>
```
L'engine arma il `<video>` dal `data-clip` **al primo hover** (lazy) e lo mostra
sopra il poster; su touch fa autoplay della card centrata nel carosello. In mobile
la griglia diventa **rail orizzontale con scroll-snap** (già nel CSS) e appare
`.swipe-hint`.

### Form / CTA (lead)
```html
<section id="form"><div class="inv-wrap">
  <div class="inv-lead"> … titolo + lede … </div>
  <form class="lead-form" id="leadForm" novalidate>
    <div class="lead-fields">
      <div class="field"><label for="f-name">Nome</label>
        <input id="f-name" name="name" required placeholder="…"></div>
      <div class="field"><label for="f-email">Email</label>
        <input id="f-email" name="email" type="email" required placeholder="…"></div>
      <!-- select/textarea opzionali; name="tier" o "plan" abilita la personalizzazione -->
      <button class="submit" type="submit"><span>CTA</span></button>
    </div>
    <div class="lead-success">
      <div class="tick">✓</div><h3>Ricevuto.</h3>
      <p data-success-line>Grazie, ti scriviamo presto.</p>
    </div>
  </form>
</div></section>
```
L'engine valida i campi `[required]` (email col pattern), su successo aggiunge
`.sent` al form (nasconde i campi, mostra `.lead-success`) e riempie
`[data-success-line]` con un messaggio personalizzato dal nome (e dal tier/plan se
presente). Nessun backend: è una conferma elegante lato client.

### Altri hook utili
- `#grain` (div vuoto) → grana pellicola animata.
- `.reveal` + `.d1..d4` → entrata on-scroll con ritardi scaglionati.
- `#topbar` → diventa `.solid` dopo l'hero.

## 4. Cablare gli asset

Gli `src`/`poster` nell'HTML devono combaciare con l'output di `process.sh`
(`assets/video/clip*.mp4`, `assets/video/card-*.mp4`, `assets/posters/*.jpg`,
`assets/frames/hero/…`). Progetta gli hook prima, genera gli asset con gli stessi
nomi, e il cablaggio è automatico. Mappa le clip agli slot secondo il brief
(riusando le clip dove serve).

## 5. Verifica su localhost — e il gotcha headless

Lancia con i preview tools (`preview_start` su una config statica, es.
`python3 -m http.server <porta> --directory <cartella>`). Poi **verifica davvero i
tre punti critici**. Ma attenzione a come si comporta l'ambiente di preview:

> **⚠️ Gotcha headless (importantissimo).** La pagina di preview gira spesso con
> `document.hidden = true`. Conseguenze:
> 1. i `<video>` muti **non avanzano** (`currentTime` resta 0) anche se `play()`
>    risolve;
> 2. le **transizioni CSS si congelano** a metà (una opacity in transizione legge 0);
> 3. gli **screenshot dipingono in modo affidabile solo a `scrollY = 0`**, e una
>    hero `sticky` molto alta confonde ancora di più la cattura.
>
> Quindi **non fidarti dei soli screenshot**. Verifica lo **stato del DOM via
> `preview_eval`**: classi applicate, `play()` promise risolta, `getComputedStyle`,
> il pixel centrale del canvas, `scrollWidth ≤ clientWidth` dei titoli.

Metodo che funziona:
- **Hero scrub:** con `preview_eval` scrolla dentro `#hero` e leggi che (a) il pixel
  centrale del canvas cambia rispetto a `scrollY=0`, (b) `#heroCopy` opacity → 0 e
  ha un `transform` di lift. Questo prova lo scrub anche se lo screenshot non lo mostra.
- **Hover autoplay:** dispatcha `mouseenter` su una `.tier`, verifica che compaia
  `.playing`, che il `<video>` prenda `src` dal `data-clip`, e che `video.play()`
  risolva ("played"). L'assenza di avanzamento è solo l'ambiente hidden.
- **Form:** compila i campi via eval, `requestSubmit()`, verifica `form.classList
  .contains('sent')` e il testo di `[data-success-line]`.
- **Vedere le sezioni sotto la piega:** siccome gli screenshot rendono bene solo a
  `scrollY=0`, **issa la sezione in cima** temporaneamente (nascondi via
  `style.display='none'` le sezioni precedenti, `scrollTo(0,0)`, screenshot). Così
  ottieni immagini pulite di griglia/sezioni/form.
- **Mobile:** `preview_resize` preset mobile; verifica che i titoli non debordino
  (`scrollWidth ≤ clientWidth`) e che `.tiers` sia `grid-auto-flow:column` +
  `overflow-x:auto` (carosello swipe).
- **Cache CSS:** se modifichi `styles.css` e ricarichi, il `<link>` può restare in
  cache — forza il refresh cambiando l'href: `link.href='styles.css?v='+Date.now()`.
- **Console pulita** e asset **200 OK** (un `ERR_ABORTED` sui video dopo un reload è
  normale: è il caricamento lazy annullato dalla navigazione, non un errore).

**Checklist finale (non dire "fatto" senza):**
- [ ] Hero: scrub confermato via eval + poster fallback ok
- [ ] Almeno una sezione cinema con video di background che parte in vista
- [ ] Griglia card: hover autoplay confermato (classe + play() risolta)
- [ ] Form: submit → stato di conferma personalizzato
- [ ] Mobile: titoli non debordano, griglia in carosello swipe
- [ ] Console pulita, asset serviti 200
- [ ] Footer con disclaimer se il soggetto evoca un brand reale
