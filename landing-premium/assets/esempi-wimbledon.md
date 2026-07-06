# Gli esempi gold — le tre varianti Wimbledon

Stesso brand, stessa Seedance, stesso metodo → **tre film completamente diversi**. La differenza non è il tool: è il registro (e la regia). Usa questi tre come **archetipi di partenza**: prendi il più vicino al soggetto dell'utente e ri-vestilo (il "chicco" al posto della pallina, la "degustazione" al posto del palco sul Centre Court).

Sono anche il miglior materiale d'allenamento dell'occhio: leggili notando *dove* mettono l'accent, *come* nominano le sezioni, *quando* fanno respirare lo scroll.

---

## Variante 1 — "HALLOWED GROUND" 🌿 (heritage / cattedrale d'erba)

**Quando usarla:** brand film, storytelling istituzionale, il registro "orologio di lusso" applicato a un luogo sacro. È la più silenziosa e reverenziale delle tre.

**Cosa la rende premium:** lo scroll è un pellegrinaggio — quattro clip concatenate che ti portano dai cancelli d'edera fino al Centre Court all'alba, vuoto, con la rugiada sull'erba. L'oro usato esattamente tre volte in tutto il sito è la mossa da director: la scarsità è ciò che comunica prestigio.

```
Build me an award-winning cinematic "3D scroll" website for WIMBLEDON — a reverent heritage tribute to the world's most storied tennis championship. The register is quiet, sacred, and expensive: this is a cathedral of grass, not a sports page.

VISUALS — generate with the Seedance 2.0 model on the Higgsfield MCP (std mode, 1080p, 16:9, no audio, ~8-10s per clip). First generate ONE hero image — the empty Centre Court at first light, dew on flawless 8mm grass, ivy-covered walls, deep green and royal purple in the shadows, the clock catching the dawn — and pass it as an image reference to every clip so the ground is identical throughout. Generate clips in order and use each clip's FINAL frame as the START image of the next so the walk is one unbroken pilgrimage:
1. THE GATES — dawn light filtering through the ivy-clad entrance, purple-and-green banners hanging still, camera gliding slowly inward.
2. THE THRESHOLD — moving through the players' tunnel toward the light of the court, an engraved inscription passing overhead in shadow.
3. HALLOWED GROUND — emerging onto the empty Centre Court, dew shimmering, the roof open to a pink-gold sky, no crowd, total silence.
4. THE BLADE — extreme macro traveling across perfect grass blades and one trembling dewdrop, a crisp white chalk line cutting through.
Then, separately, generate:
5. THE TROPHY — a golden trophy on a dark plinth, a single shaft of light, engraving in sharp detail, gold against black.

WEBSITE — concatenate clips 1-4 and scroll-scrub the pilgrimage as a canvas frame sequence: scrolling down walks the visitor from the gates onto Centre Court. Fixed elegant progress indicator naming each space (The Gates · The Threshold · Centre Court · The Grass). Lenis smooth scroll, text reveals pinned to scroll position. Sections: cinematic hero with "WIMBLEDON" tracking in letter by letter and "Since 1877" beneath → "Where Legends Are Made" heritage story in restrained copy → the grass macro scrubbing clip 4 with a single line ("Eight millimetres. Cut to perfection.") → a champions' honour-roll scroll → the trophy reveal (clip 5) rendered in reverent gold → "The Championships · Every July" closing → a single understated CTA. Deep Wimbledon green background, royal purple accents, cream typography, gold used exactly three times on the entire site. High-contrast heritage serif for display + minimal sans for details. Copy tone: reverent, sparse, timeless — very few words. Launch on localhost and verify every scroll animation and the pilgrimage scrub work before telling me it's done.
```

---

## Variante 2 — "MATCH POINT" 🎾 (la pallina come hero object)

**Quando usarla:** quando vuoi energia e wow immediato. È la versione più dinamica: una singola pallina come protagonista, la fisica del gioco al rallentatore.

**Cosa la rende premium:** l'orbita scroll-scrub della pallina (fuzz controluce) è l'80% dell'effetto, poi lo scroll lancia la pallina in un volo concatenato — impatto sulle corde → volo sopra la rete → chalk che esplode sulla riga → quiete sull'erba. Due tocchi da director: l'HUD velocità di servizio (0→150 mph legato allo scroll) e i punteggi del tennis come marcatori di sezione (Fifteen · Thirty · Forty · Game).

```
Build me an award-winning cinematic "3D scroll" website for WIMBLEDON — "The Ball," a premium tribute built around a single tennis ball as the hero object and the physics of the sport rendered in extreme slow motion.

VISUALS — Seedance 2.0 on the Higgsfield MCP (std mode, 1080p, 16:9, no audio, ~8s per clip). First generate ONE hero image of a single tennis-yellow ball, macro, backlit so every fuzz fibre glows, floating in a deep green-to-black void with a royal-purple rim light — and reference it in every clip so the ball is identical throughout. For clips 2-5, use each clip's FINAL frame as the START frame of the next so the ball's flight is one continuous shot:
1. HERO ORBIT — a slow, perfectly smooth 360 turntable of the ball floating in the green-black void, purple rim light, fuzz catching the light, faint chalk dust drifting.
2. THE STRIKE — extreme slow motion: the ball meets the strings, strings deforming, the ball compressing, fuzz and chalk spraying outward.
3. THE FLIGHT — the ball arcs over the net in slow motion, the grass court blurred beneath, green-and-purple stands as bokeh.
4. THE MARK — the ball slams the baseline, white chalk exploding upward in slow motion against the green.
5. AT REST — the ball settles on flawless grass beside a crisp white line, dew catching the light, everything still.

WEBSITE — scroll-scrub the hero orbit (clip 1) as a canvas frame sequence so scrolling rotates the ball, then hand off to the chained flight (clips 2-5) so scrolling launches it across the court. Fixed HUD in the corner: a serve-speed counter climbing 0 → 150 mph tied to scroll progress. Sections labelled with tennis scoring as you descend (Fifteen · Thirty · Forty · Game): hero "WIMBLEDON" in massive type with "Advantage, always" beneath → the strike section over clip 2 with one line ("The moment of contact") → the flight with a stats strip counting up (147 years · one lawn · zero compromise) → the chalk mark over clip 4 ("In. Every time.") → at-rest finale over clip 5 → a single CTA. Deep green and royal purple, crisp chalk-white accent, bold condensed display + refined serif, subtle motion blur on transitions, film grain. Launch on localhost and verify the orbit scrub, the flight chain, and the speed HUD sync before telling me it's done.
```

---

## Variante 3 — "THE FORTNIGHT" 🥂🍓 (lifestyle / hospitality luxury)

**Quando usarla:** è la più vendibile. Registro e-commerce/esperienza — fragole con panna, champagne, lino, il palco privato. Mappa direttamente su un business reale (hospitality, debentures, pacchetti premium).

**Cosa la rende premium:** aggiunge un layer crema + oro champagne sopra il frame istituzionale verde/viola, spostando il tono da "sport" a "club esclusivo". La griglia a tre tier (The Terrace / Rooftop Garden / Centre Court Debenture) con autoplay in hover è la parte monetizzabile.

```
Build me an award-winning cinematic e-commerce / experience website for WIMBLEDON — "The Fortnight," a luxury hospitality tribute selling the most exclusive summer experience in sport: strawberries and cream, champagne, linen, and a seat above Centre Court.

VISUALS — Seedance 2.0 on the Higgsfield MCP (std mode, 1080p, 16:9, no audio, ~8s per clip). First generate ONE hero image — a coupe of champagne and a bowl of strawberries and cream on a linen-draped table, Centre Court softly out of focus behind, golden-hour light, green-and-purple bunting — and reference it in every clip for a consistent world:
1. HERO — a slow push across the hospitality terrace at golden hour: champagne being poured, strawberries glistening, the court glowing beyond, elegant guests in soft bokeh.
2. THE POUR — macro slow motion of champagne filling a coupe, bubbles rising, condensation on the glass, warm gold light.
3. THE ARRIVAL — a guest in soft linen walking the ivy-lined concourse toward a private box, camera following at their shoulder.
4. GOLDEN HOUR — the view from the box: the match in soft focus below, the green court glowing, royal-purple shadows lengthening across the grass.

WEBSITE — hero scroll-scrubs the terrace push (clip 1) with "THE FORTNIGHT" in an elegant serif tracking in and "Wimbledon, as few ever see it" beneath. Sections: the ritual section over clip 2 with sensory copy ("Strawberries. Cream. Nothing rushed.") → a hospitality-tiers grid of three cards (The Terrace / Rooftop Garden / Centre Court Debenture), each with an image, one-line pitch, and price, autoplaying a subtle clip on hover → the arrival section over clip 3 → the view from the box over clip 4 → "By invitation only" with a "Request an Invitation" form. Design: cream and champagne-gold as the luxury layer, deep Wimbledon green and royal purple as the institutional frame, editorial serif, generous whitespace, film grain, slow parallax on section images. Copy tone: indulgent, sensory, exclusive — never loud. Mobile pass: hospitality grid becomes swipeable cards. Launch on localhost and verify the hero scrub, hover autoplay, and the invitation form render correctly before telling me it's done.
```

---

### Come leggerli (allena l'occhio)

- **Stesso frame istituzionale** (verde Wimbledon + viola) in tutte e tre → coerenza di brand.
- **Cambia la dominante**: reverenza (1) · energia (2) · lusso (3). Un registro domina sempre.
- **L'accent è sempre scarso**: l'oro tre volte, il chalk-white come unico contrasto, l'oro champagne come layer.
- **I marcatori raccontano**: luoghi, punteggi, tier. Non sono etichette: sono la struttura della storia.
- **La chiusura chiede sempre di verificare** ("verify … before telling me it's done"): è ciò che tiene onesto il regista.
