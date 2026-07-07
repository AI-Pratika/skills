# Prompt recipe — dal brief agli asset

Qui trasformi le risposte dell'intake in **un unico brief operativo**. Il brief
non è prosa: è lo schema da cui derivi (a) il prompt della hero image, (b) i
prompt delle clip, (c) la struttura delle sezioni e il copy. Compilalo, mostralo
all'utente in forma sintetica, ottieni l'ok, poi genera.

## Lo schema del brief

```
PROGETTO: <nome> — <tagline di una riga>
SETTORE: <registro visivo>
OBIETTIVO / CTA: <cosa fa il visitatore + tipo di form>
LINGUA / TONO: <IT|EN> — <registro>, parole da usare / evitare

PALETTE (2 strati)
  Lusso:        <2-3 colori caldi/materici, con HEX>
  Istituzionale:<2 scuri decisi, con HEX>
  Accento:      <1 colore per CTA/dettagli>

TIPOGRAFIA
  Display serif: <font>   UI sans: <font>

HERO IMAGE (il seme del mondo — 16:9, fotoreale, cinematografica)
  <descrizione ricca: soggetto in primo piano nitido, sfondo in bokeh che
   colloca il luogo, luce (golden hour?), palette, dettagli materici, "no text">

CLIP (ognuna referenzia la hero image; 8s, 1080p, 16:9, no audio)
  1. <NOME> — <regia: movimento macchina + soggetto + luce>   [uso: hero scrub]
  2. <NOME> — <regia>                                          [uso: sezione X]
  3. <NOME> — <regia>                                          [uso: sezione Y]
  4. <NOME> — <regia>                                          [uso: sezione Z / card]

SEZIONI (in ordine)
  - Hero: titolo "<…>" + sottotitolo "<…>"
  - <Sezione>: kicker "<…>" + frase-display "<…>" + lede "<…>"
  - Griglia: <N card: nome / pitch 1 riga / prezzo>
  - <Sezione esperienza>: …
  - CTA/Form: titolo + campi
  - Footer: tagline + disclaimer se serve
```

## Regole per scrivere i prompt visivi

**Hero image (il seme).** È l'immagine più importante: definisce luce, palette e
"set" per tutto il resto. Scrivila come una foto editoriale:
- soggetto in **primo piano nitido** (il prodotto/oggetto-eroe),
- **sfondo in bokeh** che colloca il luogo senza distrarre,
- una **luce precisa** (spesso golden hour: calda, radente, ombre lunghe),
- i **colori della palette** citati esplicitamente,
- dettagli materici (condensa, grana del legno, lino, riflessi),
- chiudi con **"no text, no watermark"**.
Genera 2 varianti (`count: 2`) e scegli la più cinematografica.

**Clip (la regia).** Ogni clip parte dallo stesso mondo. Per ognuna specifica:
- **movimento macchina** ("slow dolly push", "macro slow motion", "over-the-shoulder
  tracking", "slow drift"), sempre **lento**;
- **soggetto e azione**;
- **coerenza**: stessa luce/palette della hero;
- chiudi con "shallow depth of field, cinematic, no text, no captions".
Assegna a ogni clip un **uso** nel sito (hero scrub / background sezione / loop card).
Mappa consigliata di partenza:
- Clip 1 = movimento d'insieme sul soggetto → diventa lo **scroll-scrub della hero**.
- Clip 2 = un dettaglio macro sensoriale → sezione "rituale/manifesto".
- Clip 3 = una figura umana / arrivo / gesto → sezione "esperienza".
- Clip 4 = una veduta ampia / il "colpo d'occhio" → sezione finale o card.
Le clip si **riusano**: la stessa clip può fare da background di una sezione e da
loop di una card. 3-4 clip bastano per una landing ricca.

## Regole per il copy

- **Sensoriale e breve.** Frasi-display di 3-7 parole, con una parola in corsivo/
  accento. Es. "Strawberries. Cream. *Nothing rushed.*"
- **Kicker** in maiuscoletto (2-4 parole): "THE RITUAL", "GOLDEN HOUR".
- **Lede** di 2-3 righe, concrete e sensoriali, mai markettare.
- **CTA** che promette un gesto, non un acquisto sfacciato: "Request an Invitation",
  "Reserve the Weekend", "Enter the Atelier".
- Adatta alla lingua scelta. Il copy è metà del risultato: curalo come il visivo.

## Esempio compilato (fittizio, per capire il livello di dettaglio)

```
PROGETTO: LES HEURES — atelier di profumi, "Il tempo, imbottigliato."
SETTORE: Beauty / atelier editoriale
OBIETTIVO/CTA: lista d'attesa privata → form "Join the List"
LINGUA/TONO: EN — sobrio, sensoriale; parole: hush, trace, hours; evita: "buy now"
PALETTE  Lusso: cipria #EAD9D2, perla #F3ECE4, oro rosa #C9A27E
         Istituzionale: inchiostro #17141C, prugna #3A2233   Accento: #C9A27E
TIPOGRAFIA  Display: "Canela"/serif   UI: "Söhne"/sans

HERO IMAGE: A single crystal perfume flacon on a travertine ledge, golden-hour
window light raking across, powder-pink and pearl tones, soft plaster wall in
deep bokeh behind, a trace of silk, shallow depth of field, editorial still
life, no text, no watermark.

CLIP
  1. THE FLACON — slow dolly push toward the flacon, light shifting across facets   [hero scrub]
  2. THE DROP — macro slow motion, a drop falling into oil, ripples, warm light     [rituale]
  3. THE TRACE — over-the-shoulder of a woman lifting her wrist to the light         [esperienza]
  4. THE ATELIER — slow drift across shelves of amber bottles, dust in sunbeams      [finale/card]

SEZIONI
  - Hero: "LES HEURES" / "The hours, bottled."
  - Il gesto (clip2): "One drop. *A whole afternoon.*"
  - Griglia 3 profumi: Onze Heures / Le Crépuscule / Minuit — nota olfattiva + prezzo
  - L'atelier (clip4): "Made slowly, in small hours."
  - CTA: "Join the List" (nome, email, nota)
  - Footer: tribute disclaimer se serve
```

Con un brief a questo livello, la Fase 2 (generazione) e la Fase 3 (build)
diventano quasi meccaniche.
