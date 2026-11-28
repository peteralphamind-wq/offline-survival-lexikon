# offline-survival-lexikon
Offline-Survival-App: ein netzunabhängiges Lexikon als Survival-Kit für eine Zeit ohne Technik. Kein Rettungsdienst, kein Laden, kein Strom aus der Steckdose: Wasser, Nahrung, Tiere, Jagd, Vorrat, Medizin, Feuer, Unterschlupf, Werkzeug, Energie selbst erzeugen, Orientierung und Zusammenleben.

## Die App

Das Lexikon ist eine installierbare Web-App (PWA). Ein Code für iOS und Android, ohne App-Store, ohne Build-Schritt.

- `index.html`, `css/app.css`, `js/app.js` – die Oberfläche
- `js/data.js` – Kapitel und Themen
- `js/inhalt/<kapitel>.js` – die Artikel (163 Artikel in 19 Kapiteln)
- `js/bilder/*.js` – rund 480 Zeichnungen als SVG, `fotos/` – rund 90 Fotos von Wikimedia Commons mit Autor und Lizenz (in der App unter «Quellen»)
- `js/icons.js` – die Symbole
- `sw.js` – speichert beim ersten Öffnen alles auf dem Gerät, danach läuft die App ohne Netz
- `manifest.webmanifest`, `icons/` – damit sie sich auf den Startbildschirm legen lässt
- `INHALT.md` – Schreibregeln für Artikel, `BILDER.md` – Regeln für Zeichnungen und Fotos, `tools/pruefen.mjs` – prüft Format, Bilder und Vollständigkeit
- `FACHPRUEFUNG.md` – was vor dem Ernstfall noch von Fachleuten geprüft werden muss

**Lokal ansehen:** `python3 -m http.server 8000` im Projektordner starten und `http://localhost:8000` öffnen.

**Artikel ändern oder ergänzen:** Datei in `js/inhalt/` bearbeiten (Regeln in `INHALT.md`), mit `node tools/pruefen.mjs` prüfen und in `sw.js` die `VERSION` hochzählen, damit installierte Geräte die neue Fassung holen.

**Veröffentlichen:** Ein Push auf `main` prüft die Inhalte und stellt die App über den Branch `gh-pages` auf GitHub Pages.

**Wichtig:** Artikel und Zeichnungen wurden von KI-Agents erstellt und in drei Runden von KI-Prüfern durchgespielt, aber noch von keiner Fachperson geprüft. Vor allem die Medikamenten-Tabellen, die Pflanzenbestimmung und die Elektrik müssen Menschen vom Fach gegenlesen. Siehe `FACHPRUEFUNG.md`.
