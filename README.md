# Divisione spese

App per dividere le spese di casa **in proporzione** ai due stipendi, invece che a metà esatta.
Chi guadagna di più contribuisce di più, così entrambi sentono lo stesso peso.

## Cosa fa

- Inserisci i due stipendi netti mensili (Simon e Minix, nomi modificabili).
- Calcola la percentuale di equilibrio, arrotondata all'intero (la somma fa sempre 100%).
- Divide ogni spesa secondo quella percentuale e tiene il totale per persona.
- Mostra quanto risparmia chi guadagna meno rispetto a una divisione 50/50.
- Salvataggio automatico sul dispositivo: riaprendola ritrovi stipendi e spese.

## Come si usa

È un singolo file HTML, funziona **offline**, senza internet e senza installare nulla.

- **Android / computer:** apri `index.html` con un browser (Chrome).
- **iPhone:** aprilo tramite l'app *Documents (di Readdle)*, perché Safari da solo
  non esegue bene i file HTML locali.

In alternativa, attivando **GitHub Pages** su questo repo (branch `main`, cartella root),
l'app diventa un link che si apre in un tocco da qualsiasi telefono.

## File

- `index.html` — l'app completa e autonoma (offline).
- `divisione-spese.jsx` — il prototipo originale in React, tenuto come riferimento.

## Nota sui font

Il carattere elegante dei numeri si scarica dal web: offline viene sostituito
da un font di sistema. Sostanza, calcoli e colori restano identici.
