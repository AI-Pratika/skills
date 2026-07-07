# Asset generation — hero image + clip coerenti

Obiettivo: **1 hero image di riferimento** e **N clip** che la referenziano, così
il sito ha un mondo visivo unico. Poi processare tutto con ffmpeg.

## 0. Carica i tool e controlla il budget

I tool del MCP media sono spesso *deferred*: caricali con `ToolSearch` prima di usarli.

```
ToolSearch "select:<prefix>generate_image,<prefix>generate_video,<prefix>models_explore,<prefix>balance,<prefix>job_display"
```

Il `<prefix>` è quello del server media collegato (es. `mcp__<serverid>__`). Se non
lo conosci, cerca `ToolSearch "generate_video seedance"` e leggi il nome completo.

Poi: chiama `balance` (crediti disponibili) e fai un **preflight costi** con
`get_cost: true` su una generazione fittizia prima di lanciare sul serio. Ordine
di grandezza: una clip Seedance 8s 1080p `std` ≈ ~70 crediti; una hero image ≈
pochi crediti. **Chiedi conferma all'utente** prima di generare N clip.

## 1. Hero image (il seme del mondo)

Modello consigliato: **`nano_banana_pro`** (fotoreale, ottimo per still di prodotto/
scena, gestisce risoluzioni alte). In alternativa `soul_2` per ritratti/editoriale.

```
generate_image {
  model: "nano_banana_pro",
  count: 2,                 // due varianti, poi scegli la migliore
  aspect_ratio: "16:9",
  resolution: "2k",         // reference nitida per i frame dello scrub
  prompt: "<HERO IMAGE dal brief> … no text, no watermark."
}
```

Fai `job_display` sui job id finché `status: completed`, scarica entrambe le
varianti (`curl` sull'`rawUrl`), **guardale** (Read sull'immagine) e scegli la più
cinematografica. Salva la scelta come `assets/hero.png` e crea un poster
ridimensionato `assets/posters/hero.jpg`. **Annota il job id della hero scelta**:
serve per referenziarla nelle clip.

## 2. Clip Seedance (referenziano la hero)

La chiave della coerenza: passa il **job id della hero image** come media di
riferimento in ogni clip.
- Clip che *è* lo stesso set della hero (es. push d'insieme) → ruolo **`start_image`**
  (parte esattamente dall'inquadratura della hero).
- Clip in un'altra scena dello stesso mondo → ruolo **`image_references`**
  (eredita mondo/palette/identità senza bloccare il primo frame).

```
generate_video {
  model: "seedance_2_0",
  duration: 8,
  aspect_ratio: "16:9",
  resolution: "1080p",
  mode: "std",              // std richiesto per 1080p/4k
  bitrate_mode: "high",     // frame più puliti per lo scrub
  generate_audio: false,    // niente audio
  genre: "auto",
  medias: [{ value: "<HERO_JOB_ID>", role: "image_references" }],  // o start_image per la clip 1
  prompt: "<regia della clip dal brief> … shallow depth of field, cinematic, no text, no captions."
}
```

Lancia le N clip **in parallelo** (una tool call ciascuna nello stesso turno).

### Gotcha: notice "preset_recommendation"
A volte `generate_video` non genera e restituisce un `notice` che suggerisce un
"Higgsfield preset". Per generare **letteralmente** il tuo prompt, ri-lancia la
stessa chiamata aggiungendo `declined_preset_id: "<l'id del preset suggerito>"`.

### Attesa e download
`job_display` su ogni job id finché `completed`. Poi scarica gli mp4 (`curl`
sull'`rawUrl`) in `assets/video/raw/clip1.mp4 … clipN.mp4`. Sono 1920×1080 ~8s.

## 3. Pipeline ffmpeg

Con i raw in `assets/video/raw/`, lancia lo script bundle `tools/process.sh`
(copialo da `assets/process.sh` della skill e adatta le mappe clip→uso). Produce:
- **`assets/frames/hero/f_*.jpg` + `manifest.json`** — frame per lo scroll-scrub
  (dalla clip 1; ~18fps, larghezza ~1366px, ~140 frame).
- **`assets/video/clip*.mp4`** — background ottimizzati (1280px, H.264, `+faststart`,
  `-an`, ~0.8-1.2MB l'uno).
- **`assets/video/card-*.mp4`** — loop leggeri per l'hover delle card (~760px).
- **`assets/posters/*.jpg`** — still per card, sezioni e poster dei `<video>`.

Verifica sempre il conteggio frame e che i file esistano prima di passare al build.

## Consigli di regia (per clip che "reggono")

- **Sempre lento.** Push/drift lenti leggono come cinema; movimenti rapidi come stock.
- **Un soggetto per clip.** Il macro sensoriale (il versare, la goccia, il gesto)
  è quasi sempre la clip più forte: mettine almeno una.
- **Riusa.** La stessa clip può fare da background di una sezione *e* da loop di
  una card. Non generare una clip per ogni slot: 3-4 clip ben fatte bastano.
- **Coerenza > quantità.** Meglio 3 clip nello stesso mondo che 6 scollegate.
- **Se una clip esce male**, ri-generala cambiando solo la regia (movimento macchina
  o inquadratura), tenendo la stessa reference image.
