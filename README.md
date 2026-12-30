# Sito di Giovanni Fabrizi

Portfolio per l'orale dell'Esame di Stato 2026/2027 (5ª Informatica, IIS Marconi Pieralisi, Jesi).
HTML, CSS e JavaScript, senza framework né dipendenze.

**Link:** <https://classi-pallotta.github.io/pcto-giovanni-fabrizi/>

## Pagine

| File | Contenuto |
|---|---|
| `index.html` | Copertina, chi sono, competenze, lingue, tappe principali |
| `fsl.html` | Formazione Scuola Lavoro a i-Labs Industry e quattro progetti, con Lorenzo Federici |
| `extra.html` | Certificazione Cambridge B2 ed Erasmus+ a Dublino |
| `progettiScolastici.html` | The Way Of The Warrior, videogioco in C# con Lorenzo Borzì |
| `futuro.html` | Sport, Fisioterapia, link utili |
| `curriculum.html`, `certificato-b2.html` | Visualizzatori dei PDF |

## Struttura

```
├── *.html                    pagine
├── css/variables.css         colori, font, misure
├── css/layout.css            impaginazione e componenti
├── src/app.js                menu laterale e pagina attiva
├── assets/img/               foto, loghi, screenshot
├── documenti/                curriculum e certificato B2 in PDF
├── data/catalogo.json        dal template, non usato
├── docs/verbali-di-riunione/ scelte di progetto
└── sitemap.xml
```

Le scelte sono spiegate nel [Verbale 01](docs/verbali-di-riunione/verbale-01.md).

## Uso in locale

Doppio clic su `index.html`: funziona anche senza connessione, tranne i link esterni.

## Pubblicazione

GitHub Pages pubblica il ramo `main`: ogni push aggiorna il sito, senza build.

```sh
git add -A
git commit -m "Descrizione della modifica"
git push
```

## Crediti

Sfondi di terzi visibili negli screenshot di SgrunfRunner: *Warped City* (Ansimuz),
*Night City* (Stext25), *Ancient Forest* (Sismodyn).

## Note

La cartella del progetto è stata rinominata da `Sito_PCTO` a `Fabrizi_SitoPCTO`, con il cognome dello studente.
