# offline-survival-lexikon
Offline-Survival-App: Ein vollständiges, netzunabhängiges Lexikon für Selbstversorgung — Wasser, Nahrung, Tiere, Heilpflanzen, Feuer, Fallen, Unterschlupf, Ausrüstung, Orientierung und Psychologie.

## Die App

Das Lexikon ist eine installierbare Web-App (PWA). Ein Code für iOS und Android, ohne App-Store, ohne Build-Schritt.

- `index.html`, `css/app.css`, `js/app.js` – die Oberfläche
- `js/data.js` – alle Kapitel, Themen und Artikel (hier kommen neue Texte hinein)
- `js/icons.js` – die Symbole
- `sw.js` – speichert beim ersten Öffnen alles auf dem Gerät, danach läuft die App ohne Netz
- `manifest.webmanifest`, `icons/` – damit sie sich auf den Startbildschirm legen lässt

**Lokal ansehen:** `python3 -m http.server 8000` im Projektordner starten und `http://localhost:8000` öffnen.

**Neuen Artikel schreiben:** in `js/data.js` bei `ARTIKEL` einen Eintrag mit dem Schlüssel `kapitel-id/thema` ergänzen (Vorlage: `wasser/kochen`). Danach in `sw.js` die `VERSION` hochzählen, damit installierte Geräte die neue Fassung holen.
