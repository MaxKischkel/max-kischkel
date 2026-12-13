# Verdienstrechner Vertrieb · Kischkel Personal

Einseitige Web-App, mit der Bewerberinnen und Bewerber im Vertrieb ihren möglichen Verdienst
(Tagesfixum plus Provision) live durchrechnen. Ohne Backend, ohne Datenbank, ohne Login.

## Wo die Seite läuft

Live unter **https://kischkel-personal.de/vertriebs-rechner** (nur per Link).
Der fertige Build (`dist/`) liegt dafür in der Website unter
`artifacts/recruiting-ohne-agentur/public/vertriebs-rechner/`; in `artifact.toml` leiten zwei
Rewrites `/vertriebs-rechner` und `/vertriebs-rechner/` auf dessen `index.html`.
Nach Änderungen hier: `SITE_URL=https://kischkel-personal.de npm run build` und den Inhalt von
`dist/` dorthin kopieren (alte Dateien in `assets/` vorher löschen).

## Als eigene Replit-App veröffentlichen (optional)

Achtung: `base` in `vite.config.ts` steht auf `/vertriebs-rechner/`. Für eine eigene Domain auf `/` zurückstellen.

1. Projekt in Replit öffnen. Die Datei `.replit` ist schon eingerichtet.
2. Oben rechts auf **Deploy** (bzw. **Publish**) klicken und **Static** wählen.
   Build-Befehl (`npm ci && npm run build`) und Ausgabeordner (`dist`) sind bereits hinterlegt.
3. Fertig. Die Adresse lautet dann etwa `https://<name>.replit.app`.

**Vorschaubild für WhatsApp:** Damit WhatsApp das Bild sicher findet, muss die Adresse absolut sein.
Nach dem ersten Deploy in Replit unter *Deployments → Settings → Build command* ergänzen:

```
npm ci && SITE_URL=https://<name>.replit.app npm run build
```

und erneut deployen.

## Nicht öffentlich auffindbar

Die Seite ist nur über den Link erreichbar:

- `<meta name="robots" content="noindex, nofollow">` im HTML
- zusätzlich der HTTP-Header `X-Robots-Tag: noindex, nofollow` (in `.replit`)
- keine Sitemap, keine Verlinkung von kischkel-personal.de

Bewusst **keine** `robots.txt` mit `Disallow`: Sonst könnten Google den Noindex-Hinweis und
WhatsApp das Vorschaubild nicht lesen.

## Logo

Datei `logo.png` in den Ordner `public/` legen (am besten transparent, ca. 400 × 88 px).
Solange sie fehlt, steht dort „Kischkel Personal“ als Text.

## Werte teilen

Alle Eingaben stehen in der Adresse, z. B.
`/?tage=20&ziel=20&fixum=100&termine=5&quote=10&provision=520`.
Der Knopf **Link kopieren** kopiert genau diese Adresse, etwa für WhatsApp.

## Rechnung

| Größe | Formel |
| --- | --- |
| Fixum | Tage mit Tagesziel × Tagesfixum |
| Termine / Monat | Arbeitstage × Termine pro Tag |
| Abschlüsse / Monat | Termine × Quote, auf 1 Nachkommastelle gerundet |
| Provision | Abschlüsse × Provision pro Abschluss |
| Gesamt | Fixum + Provision |
| Jahr | Gesamt × 12 |

Beispiel (Unit-Test): 20 Tage, 100 € Fixum, 5 Termine/Tag, 10 %, 520 € → 7.200 € / Monat, 86.400 € / Jahr.

Standardwerte und Szenarien stehen in `src/calc.ts`.

## Lokal

```
npm install
npm run dev     # Entwicklung
npm test        # Unit-Tests
npm run build   # Ausgabe in dist/
```
