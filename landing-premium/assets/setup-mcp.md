# Setup — prima di lanciare il brief

Il brief più bello non produce niente se la troupe non è collegata al regista. Quattro cose sul tavolo, poi il collegamento MCP.

## Le quattro cose sul tavolo

1. **Claude Code** aperto, **sessione nuova** (l'app desktop di Claude).
2. Modello impostato su **Fable 5**.
3. **Ragionamento (effort) su extra o max** — serve testa per orchestrare regia e troupe.
4. Account **Higgsfield** con un minimo di **credito** — le riprese si pagano (ogni clip e ogni immagine consuma crediti, iterazioni incluse).

## Collegare la troupe al regista (connettore MCP)

È il pezzo più delicato: dare a Fable il "telefono" di Seedance.

1. In Claude Code: `+` → **Connettori** → **Gestisci connettori**.
2. `+` → **Aggiungi connettore custom**.
3. Nome: `Higgsfield`.
4. Incolla l'**URL del server MCP** (lo prendi dalla pagina MCP del tuo account Higgsfield).
5. **Aggiungi** → ti manda su Higgsfield ad autenticarti: dai il consenso.
6. Torna su `+` → **Connettori** e verifica il **toggle ON**.

> ⚠️ **L'errore numero uno:** lasciare il connettore **spento**. Se "Fable non genera immagini", nel 90% dei casi è il toggle off. Senza connessione, il regista non ha il telefono della troupe. 📞

## Costi — dillo con onestà (i video non lo fanno mai)

Ogni clip e ogni immagine Seedance consuma crediti, **e le iterazioni pure**. Prima di dare un prezzo a un cliente, fai la stima:

```
(numero clip × costo clip) + (numero immagini × costo immagine) + margine iterazioni
```

Due cose sul modello, importanti:

- **Fable 5 si pagherà a breve.** L'accesso incluso è una finestra temporanea: sfruttala per esercitarti ora, ma progetta sapendo che diventerà un costo a consumo.
- **Non sei obbligato a usare Fable.** La stessa cosa si può fare con **Opus 4.8** — serve solo qualche prompt in più, perché va guidato un po' più a mano dove Fable arriva da solo. Se Fable diventa caro o non è disponibile, la strada resta aperta.

## Dopo il lancio

- Un solo prompt → un sito live su `localhost`. Il tuo sarà **unico**: Seedance non fotocopia, ogni generazione è diversa. È previsto.
- **Non ripartire da zero: itera.** Fable è bravissimo a correggere ciò che ha già fatto. Prova: *"rendi la palette più calda"*, *"accorcia la hero"*, *"aggiungi una sezione prezzi"*.
