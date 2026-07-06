# LANDING PREMIUM

Una skill che **declina un'idea qualsiasi nel brief che genera una landing page premium** — quella cinematica, "3D scroll", con lo scroll che sembra un trailer. Tu dai un tema ("una torrefazione", "il mio portfolio", "un brand di gioielli"); lei ti restituisce il **prompt già montato**, pronto da incollare in Claude Code.

Non costruisce lei il sito: produce il **brief da regista**. Poi lo lanci tu.

## Il modello mentale: tre mestieri

- **Fable 5 = il regista** — legge il brief, scrive la storia visiva, decide la struttura, monta.
- **Seedance 2.0 (su Higgsfield) = la troupe** — gira le clip e scatta le immagini che il regista ordina.
- **Tu = l'art director** — dai il brief, giudichi, chiedi le correzioni.

La skill è l'**assistente di produzione**: trasforma la tua idea nel brief che il regista sa leggere.

## Come funziona

1. **Legge il contesto.** Se è troppo debole per una regia sensata, fa **un solo batch** di domande mirate (soggetto, registro, oggetto focale, riferimento, azione, lingua). Mai un secondo interrogatorio.
2. **Sceglie il registro** mappandolo a uno dei tre archetipi Wimbledon (heritage · energia · lusso) e lo ri-veste sul tuo soggetto.
3. **Monta i 5 blocchi** del brief: ① cosa+livello · ② brand+concept · ③ come si vede · ④ come si muove (lo scroll narrative) · ⑤ chi gira.
4. **Applica le mosse da director**: reference a ogni clip, concatenazione, scroll-scrub, marcatori di sezione, l'accent usato esattamente 3 volte.
5. **Consegna** il prompt (in inglese o italiano, a tua scelta) + la checklist di setup + le frasi per iterare.

## Cosa copre (scope end-to-end)

Oltre a generare il prompt, include il **setup**: modello su Fable 5, effort su extra/max, connettore **Higgsfield MCP** e verifica del toggle (l'errore n.1 è lasciarlo spento), più la formula per stimare i costi in crediti.

## Il limite onesto

La skill ti dà la **struttura**, non la **regia**. Riempie gli slot; non decide *dove va l'oro*. Un brief pulito è metà del lavoro — l'altra metà è occhio (gerarchia, restraint, ritmo), e si allena guardando siti da premio. Lo strumento dà la macchina da presa, non l'occhio.

## Struttura

```
landing-premium/
├── SKILL.md                      # le istruzioni operative (il processo)
├── README.md                     # questo file
└── assets/
    ├── domande.md                # il batch unico di intake
    ├── template-prompt.md        # lo scheletro dei 5 blocchi + esempio slot-fill
    ├── mosse-da-director.md      # le mosse tecniche + le 5 decisioni di regia
    ├── esempi-wimbledon.md       # i 3 prompt gold (archetipi)
    └── setup-mcp.md              # checklist Fable 5 + connettore Higgsfield MCP
```

## Requisiti

- Claude Code (app desktop) con modello **Fable 5** (o Opus 4.8, con qualche prompt in più).
- Account **Higgsfield** con credito e il connettore **MCP** collegato.

---

Parte del corso **"Landing Page Premium con Fable 5"** di [AI Pratika](https://aipratika.com).
