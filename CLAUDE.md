# Seitenweise – Projektanleitung für Claude

## Was die App ist
**Seitenweise** (früher „Leseliste“) ist eine persönliche Leseliste als offline-fähige Web-App (PWA)
für das Handy, vor allem für das iPhone (Safari → „Zum Home-Bildschirm“).

- Live-Adresse: https://laja-cloud.github.io/leseliste/ (GitHub Pages, Branch `main`, Root)
- Ohne Anmeldung, ohne Server, ohne Tracking, kostenlos und werbefrei. Die App soll auch anderen Menschen zur Verfügung stehen.
- Lizenz: MIT (Copyright laja-cloud)
- Oberfläche und Texte: **Deutsch**. Der Nutzer ist kein Programmierer, also bitte Erklärungen in einfachem Deutsch.

## Dateien (flache Struktur, keine Unterordner)
| Datei | Zweck |
|---|---|
| `index.html` | Die ganze App: HTML, CSS und JavaScript in einer Datei |
| `sw.js` | Service Worker: Offline-Cache, Updates |
| `manifest.webmanifest` | App-Name, Farben, Symbole für „Zum Startbildschirm“ |
| `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App-Symbole (Buch + Lesezeichen) |
| `ANLEITUNG.md` | Anleitung zum Einrichten und Installieren |
| `CLAUDE.md` | Diese Datei |

**Keine Unterordner anlegen.** Der Nutzer lädt Dateien bisher vom iPhone über GitHub „Add file → Upload files“ hoch, und das funktioniert nur mit flachen Dateien.

## Wichtige Stellen in `index.html`
- Daten: `localStorage`, Schlüssel `leseliste.v1` (Bücher) und `leseliste.meta` (Einstellungen, Sicherungsdatum, …).
  **Diese Schlüssel nie umbenennen**, sonst verlieren Nutzer ihre Liste. Bei Datenformat-Änderungen alte Einträge beim Laden migrieren.
- `APP_VERSION`: wird in der Hilfe angezeigt. Bei jeder Änderung erhöhen.
- `DONATE_URL`: Ko-fi-Link für den „Unterstützen“-Knopf. Leer bedeutet ausgeblendet.
- `APP_URL`: wird beim „App weiterempfehlen“ geteilt.
- Export/Sicherung als JSON (`{ app: 'Seitenweise', version: 1, exported, books }`) und CSV, Import erkennt JSON und CSV.

## Funktionen (Stand Dez. 2026, Version 1.2)
- Kartenliste nach Jahr gruppiert
- Status: lese / gelesen / abgebrochen / geplant / unklar
- Markierung „⚠ prüfen“ für unklare Angaben (z. B. „8xx“ Seiten landen in der Notiz)
- JSON/CSV-Import und -Export, Erinnerung an Sicherungen
- Statistik-Reiter: Bücher pro Jahr/Monat (nach Abschlussmonat); Seiten wahlweise im Abschlussmonat oder über die Lesezeit verteilt
- Hilfe-Bildschirm, „App weiterempfehlen“, „Seitenweise unterstützen“

## Regeln bei jeder Änderung
1. **Keine Buchdaten ins Repo.** Das Repo ist öffentlich, die Bücher des Nutzers liegen nur auf seinem Handy. Keine Beispiel-Exporte mit echten Daten hochladen.
2. **Cache-Namen in `sw.js` erhöhen** (`leseliste-v5` → `leseliste-v6` …), sobald sich eine gecachte Datei ändert. Sonst sehen Nutzer die neue Version eventuell nicht.
3. **`APP_VERSION` in `index.html` erhöhen.**
4. Alles muss **offline** funktionieren: keine externen Bibliotheken, Schriften oder CDNs, keine Server-Aufrufe.
5. Auf dem **iPhone in Safari** denken: Touch-Bedienung, Safe-Area, kleiner Bildschirm.
6. Am Ende dem Nutzer sagen, **welche Dateien** er hochladen muss.

## Offene Punkte / Aufräumen
- `manifest.webmanifest` heißt noch „Leseliste“ und sollte auf „Seitenweise“ umgestellt werden (`name`, `short_name`, `description`).
- `README.md` und `LICENSE` (MIT) fehlen im Repo, obwohl sie erstellt wurden. Sie müssten noch hochgeladen werden.
- Datei `leseliste_app` ist ein leerer Überrest und kann gelöscht werden.
- `ANLEITUNG.md` spricht noch von „Leseliste“ und „7 Dateien“, beides prüfen und aktualisieren.

## Ideen für Erweiterungen
- Bewertungen (Sterne)
- Genres / Schlagwörter
- Jahresleseziel mit Fortschritt
- Wunschliste („will ich lesen“)
