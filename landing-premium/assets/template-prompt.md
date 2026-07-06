# Il template a 5 blocchi (annotato)

Il prompt è un **brief**, non un incantesimo. Non deve essere lungo: deve essere **strutturato**. Sempre gli stessi cinque blocchi, nell'ordine. Sotto: lo scheletro, cosa mettere in ogni slot, e uno slot-fill di esempio (una torrefazione) in inglese e in italiano.

---

## Lo scheletro

```
① COSA + LIVELLO
Build me an award-winning cinematic "3D scroll" website for [SOGGETTO] —
[una riga di concept che dà il registro]. The register is [aggettivi del tono].

② CHI — IL BRAND / CONCEPT
[Brand + concept concreto: cosa vende/comunica, il mondo, l'atmosfera in 2-3 righe.]

③ COME SI VEDE
Tipografia: [display + body].
Palette: [2-3 colori] + un accento [colore] usato ESATTAMENTE 3 volte in tutta la pagina.
Riferimento visivo: [URL Awwwards / brand di riferimento].

④ COME SI MUOVE  ← il blocco che fa la differenza
VISUALS — genera con Seedance 2.0 su Higgsfield. Prima UNA hero image di
[oggetto focale + mondo], e passala come reference a OGNI clip.
Genera le clip in ordine e usa il FRAME FINALE di ognuna come frame iniziale
della successiva (concatenazione), così lo scroll è un'unica ripresa:
1. [SEZIONE] — [cosa succede nella clip]
2. [SEZIONE] — [...]
3. [SEZIONE] — [...]
4. [SEZIONE] — [...]

WEBSITE — scroll-scrub delle clip come canvas frame sequence (scrollando avanza
la ripresa). Marcatori di sezione: [nomi degli spazi/momenti].
Sezioni: hero [...] → [...] → [...] → CTA.
[Eventuale mossa extra: HUD, contatore, griglia tier...]

⑤ CHI GIRA
Seedance 2.0 on the Higgsfield MCP (std mode, 1080p, 16:9, no audio, ~8s/clip).
Launch on localhost and verify [gli effetti chiave] before telling me it's done.
```

> **Regola:** le mosse da director (reference a ogni clip · concatenazione · scroll-scrub · marcatori · accent 3 volte) vivono dentro ④ e ⑤. Se le togli, resta una landing ferma. Dettaglio in [`mosse-da-director.md`](mosse-da-director.md).

---

## Slot-fill di esempio — "una torrefazione" (registro heritage)

### Versione inglese (consigliata)

```
Build me an award-winning cinematic "3D scroll" website for ATELIER NERO, a
specialty coffee roastery — a reverent tribute to the craft of the single-origin
bean. The register is quiet, warm, and expensive: this is an atelier, not a shop.

VISUALS — generate with the Seedance 2.0 model on the Higgsfield MCP (std mode,
1080p, 16:9, no audio, ~8s per clip). First generate ONE hero image — a single
roasted coffee bean, macro, backlit so the oils glow, floating in a warm
brown-to-black void with an amber rim light — and pass it as an image reference
to every clip so the world is identical throughout. Generate clips in order and
use each clip's FINAL frame as the START frame of the next so the journey is one
unbroken shot:
1. THE BEAN — a slow 360 turntable of one glistening bean in the warm void,
   amber rim light, faint smoke drifting.
2. THE ROAST — extreme slow motion: beans tumbling in the drum, first crack,
   embers glowing, smoke curling.
3. THE POUR — macro of a slow pour-over, the bloom rising, steam catching amber
   light.
4. THE CUP — the finished cup on raw linen, steam settling, everything still.

WEBSITE — scroll-scrub the bean turntable (clip 1) as a canvas frame sequence so
scrolling rotates the bean, then hand off to the chained journey (clips 2-4) so
scrolling walks the visitor from roast to cup. Fixed elegant progress indicator
naming each stage (The Bean, The Roast, The Pour, The Cup). Sections: cinematic
hero with "ATELIER NERO" tracking in and "Single origin. Nothing rushed."
beneath, the roast over clip 2 with one line, a provenance strip counting up
(1 farm, 1,400 m, 0 shortcuts), the pour over clip 3, the cup finale, a single
"Shop the harvest" CTA. Deep espresso-brown background, warm cream typography,
amber accent used exactly three times on the entire site. High-contrast serif
for display, minimal sans for details. Copy tone: warm, sparse, artisanal — very
few words.

Seedance 2.0 on the Higgsfield MCP (std mode, 1080p, 16:9, no audio, ~8s/clip).
Launch on localhost and verify the bean turntable scrub and the roast-to-cup
chain work before telling me it's done.
```

### Versione italiana

```
Costruiscimi un sito "3D scroll" cinematico e da premio per ATELIER NERO, una
torrefazione specialty — un tributo reverenziale al mestiere del chicco single
origin. Il registro è silenzioso, caldo e costoso: è un atelier, non un negozio.

VISUALS — genera con il modello Seedance 2.0 sull'MCP di Higgsfield (std mode,
1080p, 16:9, senza audio, ~8s per clip). Prima genera UNA hero image — un singolo
chicco tostato, macro, in controluce così gli oli brillano, sospeso in un vuoto
caldo bruno-nero con una luce di taglio ambra — e passala come riferimento a
OGNI clip, così il mondo resta identico. Genera le clip in ordine e usa il FRAME
FINALE di ognuna come frame iniziale della successiva, così il viaggio è
un'unica ripresa continua:
1. IL CHICCO — lento turntable a 360 di un chicco che luccica nel vuoto caldo,
   luce di taglio ambra, un filo di fumo.
2. LA TOSTATURA — slow motion estremo: i chicchi che rotolano nel tamburo, il
   first crack, le braci accese, il fumo che sale.
3. L'ESTRAZIONE — macro di un pour-over lento, la fioritura che si gonfia, il
   vapore che cattura la luce ambra.
4. LA TAZZA — la tazza finita su lino grezzo, il vapore che si posa, tutto fermo.

WEBSITE — scroll-scrub del turntable del chicco (clip 1) come canvas frame
sequence: scrollando il chicco ruota; poi passa al viaggio concatenato (clip
2-4), così scrollando si va dalla tostatura alla tazza. Indicatore di avanzamento
elegante e fisso che nomina ogni fase (Il Chicco, La Tostatura, L'Estrazione, La
Tazza). Sezioni: hero cinematica con "ATELIER NERO" che entra in tracking e
"Single origin. Niente fretta." sotto → la tostatura su clip 2 con una riga → una
striscia di provenienza che conta (1 fattoria, 1.400 m, 0 scorciatoie) →
l'estrazione su clip 3 → il finale con la tazza → una sola CTA "Scopri il
raccolto". Sfondo bruno espresso, tipografia crema calda, accento ambra usato
esattamente tre volte in tutto il sito. Serif ad alto contrasto per i display,
sans minimale per i dettagli. Tono: caldo, essenziale, artigianale — pochissime
parole.

Seedance 2.0 sull'MCP di Higgsfield (std mode, 1080p, 16:9, senza audio, ~8s a
clip). Lancia su localhost e verifica che lo scrub del turntable e la catena
tostatura-tazza funzionino prima di dirmi che è pronto.
```

> Nota: lo stesso soggetto (la torrefazione) in registro **energia** avrebbe il chicco che *esplode* nel tamburo con lo scroll (come la pallina di *Match Point*); in registro **lusso** avrebbe una sala di degustazione con griglia di abbonamenti/box (come *The Fortnight*). Il registro cambia la regia, non il soggetto.
