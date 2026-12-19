# Divisione in Proporzione

App per dividere le spese di casa **in proporzione** ai due stipendi, invece che a metà esatta.
Chi guadagna di più contribuisce di più, così entrambi sentono lo stesso peso.

## Cosa fa

- Inserisci i due stipendi netti mensili (Simon e Minix, nomi modificabili).
- Calcola la percentuale di equilibrio, arrotondata all'intero (la somma fa sempre 100%).
- Divide ogni spesa secondo quella percentuale e tiene il totale per persona.
- Mostra quanto risparmia chi guadagna meno rispetto a una divisione 50/50.
- Salvataggio automatico sul dispositivo: riaprendola ritrovi stipendi e spese.

## Installazione (come un'app vera)

È una **PWA**: pubblicata online si installa sulla home del telefono e funziona offline.

1. Attiva **GitHub Pages** su questo repo: *Settings → Pages → Branch `main`, cartella `/ (root)` → Save*.
2. Apri il link che GitHub genera (es. `https://z7wireless7z.github.io/divisione-spese/`).
3. Su Android, dal menu di Chrome scegli **"Installa app"** (su iPhone: *Condividi → Aggiungi a Home*).

Dopo l'installazione resta sul telefono con la sua icona e funziona anche senza rete.

## File

- `index.html` — l'app completa e autonoma.
- `manifest.webmanifest` — dati dell'app per l'installazione.
- `sw.js` — service worker, gestisce il funzionamento offline.
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — icone dell'app.
- `divisione-spese.jsx` — il prototipo originale in React, tenuto come riferimento.

## Nota sui font

Il carattere elegante dei numeri si scarica dal web: offline viene sostituito
da un font di sistema. Sostanza, calcoli e colori restano identici.
