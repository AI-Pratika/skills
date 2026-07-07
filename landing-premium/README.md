# LANDING PREMIUM

Uno **studio creativo in una skill**: costruisce landing page cinematografiche
premium (stile award-winning) **end-to-end**. Non ti dà solo il brief — intervista
il cliente, scrive il prompt, **genera gli asset AI, monta il sito e lo collauda su
localhost**. Tu dai un tema; lei ti consegna il sito che gira.

> È un esecutore, non un generatore di brief: fa le domande, chiama la troupe
> Seedance, processa i video, scrive HTML/CSS/JS e verifica il risultato nel browser.

## Come funziona (5 fasi)

1. **Intake** — domande guidate (con `AskUserQuestion`): soggetto, settore,
   obiettivo/CTA, mood & palette (6 preset pronti), sezioni, griglia card, numero
   clip, font, tono. Se hai già un brief, lo estrae e chiede solo i buchi.
2. **Brief** — compone lo schema del prompt (hero image + regia delle clip +
   sezioni + copy), lo mostra e chiede l'ok prima di spendere crediti.
3. **Asset** — genera **1 hero image di riferimento** + N clip Seedance 2.0 che
   **la referenziano** (la regola d'oro della coerenza), poi la pipeline ffmpeg
   (frame per lo scroll-scrub, video background ottimizzati, loop hover, poster).
4. **Build** — riusa un **engine** e un **design-system** già collaudati: basta
   cambiare i token di palette e il copy.
5. **Verifica** — localhost + checklist, con documentato il **gotcha headless**
   (`document.hidden` congela video/transizioni; gli screenshot rendono solo a
   `scrollY=0`) e il metodo giusto per aggirarlo.

## La regola d'oro

**Prima UNA hero image di riferimento, poi TUTTE le clip la referenziano.** È
questo che rende il sito un mondo coerente — una luce, una palette, un set —
invece di un collage di generazioni scollegate.

## Struttura

```
landing-premium/
├── SKILL.md                      # l'orchestratore (le 5 fasi + principi di design)
├── README.md                     # questo file
├── references/
│   ├── intake-questions.md       # le domande + 6 preset mood/palette
│   ├── prompt-recipe.md          # schema brief → asset (con esempio completo)
│   ├── asset-generation.md       # workflow MCP: hero ref → clip, costi, gotcha
│   └── build-guide.md            # catalogo sezioni + hook + verifica + gotcha headless
└── assets/
    ├── engine.js                 # motore scroll-scrub/grain/parallax/hover/form
    ├── styles.css                # design-system: ri-vesti tutto coi :root token
    ├── index.html                # scaffold con tutte le sezioni cablate
    ├── process.sh                # pipeline ffmpeg (mappa clip→slot editabile)
    └── launch.json               # template server di preview
```

## Requisiti

- **Claude Code** con i preview tools (per lanciare e verificare su localhost).
- **MCP Higgsfield/Seedance 2.0** collegato (per generare hero image + clip).
- **ffmpeg** nel PATH (per la pipeline degli asset).
- Account Higgsfield con credito (le riprese si pagano; la skill fa il preflight).

Se il MCP media non è collegato, la skill costruisce comunque il sito con asset
placeholder e spiega cosa manca.

---

Parte del corso **"Landing Page Premium"** di [AI Pratika](https://aipratika.com).
