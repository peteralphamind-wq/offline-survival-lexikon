# offline-survival-lexikon
Offline-Survival-App: Ein vollständiges, netzunabhängiges Lexikon für Selbstversorgung — Wasser, Nahrung, Tiere, Heilpflanzen, Feuer, Fallen, Unterschlupf, Ausrüstung, Orientierung und Psychologie.

## Die App

Das Lexikon ist eine installierbare Web-App (PWA). Ein Code für iOS und Android, ohne App-Store, ohne Build-Schritt.

- `index.html`, `css/app.css`, `js/app.js` – die Oberfläche
- `js/data.js` – Kapitel und Themen
- `js/inhalt/<kapitel>.js` – die Artikel, eine Datei pro Kapitel (118 Artikel in 18 Kapiteln)
- `js/icons.js` – die Symbole
- `sw.js` – speichert beim ersten Öffnen alles auf dem Gerät, danach läuft die App ohne Netz
- `manifest.webmanifest`, `icons/` – damit sie sich auf den Startbildschirm legen lässt
- `INHALT.md` – Schreibregeln für Artikel, `tools/pruefen.mjs` – prüft das Format
- `FACHPRUEFUNG.md` – was vor dem Ernstfall noch von Fachleuten geprüft werden muss

**Lokal ansehen:** `python3 -m http.server 8000` im Projektordner starten und `http://localhost:8000` öffnen.

**Artikel ändern oder ergänzen:** Datei in `js/inhalt/` bearbeiten (Regeln in `INHALT.md`), mit `node tools/pruefen.mjs` prüfen und in `sw.js` die `VERSION` hochzählen, damit installierte Geräte die neue Fassung holen.

**Wichtig:** Die Artikel wurden von KI-Agents geschrieben und gegengelesen, aber noch von keiner Fachperson geprüft. Siehe `FACHPRUEFUNG.md`.
