# Playwright con TypeScript e GitHub Actions

Un piccolo progetto end-to-end per provare Playwright su Chromium. Il primo test apre una libreria demo, aggiunge due copie di un quaderno al carrello e verifica il conteggio dopo ogni clic.

## Primo avvio

Installa Node.js 24 con npm, apri un terminale nella cartella del progetto ed esegui questi comandi.

```sh
npm ci
npx playwright install chromium
npm test
```

Su Linux puoi installare anche le librerie di sistema con `npx playwright install --with-deps chromium`. Playwright avvia la demo sulla porta 4173 e la chiude al termine del test.

Per rivedere il risultato, esegui `npm run report`. Per seguire i clic e le verifiche passo dopo passo, usa `npm run test:ui`.

## Scrivi un test per la tua applicazione

1. Apri `tests/carrello.spec.ts` e sostituisci le azioni e i testi attesi con quelli del tuo flusso.
2. Imposta la variabile d'ambiente `BASE_URL` con l'indirizzo della tua applicazione. In PowerShell usa `$env:BASE_URL = 'http://localhost:3000'`. In Bash usa `export BASE_URL=http://localhost:3000`.
3. Avvia la tua applicazione ed esegui `npm test`. La chiamata `page.goto('/')` aprirà la sua pagina iniziale.

## Esecuzione su GitHub

Il workflow `Playwright` parte a ogni push e pull request. Puoi anche avviarlo dalla scheda **Actions → Playwright → Run workflow**. Per usare la tua applicazione in CI, imposta `BASE_URL` nel job e assicurati che l'indirizzo sia raggiungibile dal runner.

Al termine della run, scarica `playwright-report` dalla sezione **Artifacts**. Estrai lo ZIP e apri il report con `npx playwright show-report <cartella-estratta>`. Se un test fallisce, il report include screenshot e traccia dei passaggi. GitHub conserva il report per sette giorni.

## Guida di approfondimento

Per proseguire dopo il primo test, consulta il [libro consigliato su Amazon](https://link.amazon/B02kPkrQX).
