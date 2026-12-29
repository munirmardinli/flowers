# Blumen Knorr

Mehrsprachige Website für Blumen Knorr in Gütersloh. Standard-Sprache ist Deutsch, Englisch liegt unter `/en/`.

## Technik

- Next.js (App Router), React, Material UI
- Statischer Export: `output: "export"`
- Wiederverwendbare Module unter `src/components`
- Typen und Interfaces unter `modular/types.ts`

## Entwicklung

```bash
npm install
npm run dev
```

## Statischer Export

```bash
npm run build
```

Die fertigen Dateien liegen danach in `out/` und können auf jedem statischen Hosting (zum Beispiel IONOS) veröffentlicht werden.

## Sprachen

- Deutsch: `/`, `/unsere-leistungen/`, `/kontakt/` …
- Englisch: `/en/`, `/en/services/`, `/en/contact/` …
