# Seitenweise – Anleitung

Die App läuft komplett auf dem Handy. Die Daten liegen nur im Speicher des Handys.
Sie werden an keinen Server und nicht an Claude geschickt.

## Einmalig: App ins Netz stellen (kostenlos, GitHub Pages)
Du willst die App einfach nur nutzen? Dann überspringe diesen Abschnitt und öffne
https://laja-cloud.github.io/leseliste/ direkt auf dem Handy.

Der Abschnitt ist nur für dich, wenn du eine eigene Kopie der App ins Netz stellen willst.
Die Webadresse brauchst du nur, um die App einmal aufs Handy zu laden.
Deine Bücher landen dabei **nicht** auf GitHub.

1. Auf github.com ein kostenloses Konto anlegen.
2. Oben rechts **+** → **New repository**, Name z. B. `seitenweise`, **Public**, **Create**.
3. **uploading an existing file** wählen und diese 7 App-Dateien auswählen:
   index.html, sw.js, manifest.webmanifest, icon.svg, icon-192.png, icon-512.png, apple-touch-icon.png
   → **Commit changes**.
   Optional, aber empfohlen: README.md, LICENSE und ANLEITUNG.md – für die App selbst sind sie nicht nötig.
4. **Settings** → **Pages** → Source: *Deploy from a branch*, Branch: *main* / *(root)* → **Save**.
5. Nach 1–2 Minuten ist die App erreichbar unter `https://DEINNAME.github.io/seitenweise/`.

## Auf dem Handy installieren
- **Android (Chrome):** Adresse öffnen → Menü ⋮ → **Zum Startbildschirm hinzufügen** / **App installieren**.
- **iPhone (Safari):** Adresse öffnen → Teilen-Symbol → **Zum Home-Bildschirm**.

Danach immer über das Symbol auf dem Startbildschirm starten. Die App funktioniert dann auch ohne Internet.
Wichtig fürs iPhone: Die Daten gehören zu dem Symbol auf dem Home-Bildschirm,
nicht zum normalen Safari-Tab. Trage die Bücher also nur in der installierten App ein.

## Bisherige Liste übernehmen
In der App auf **⋯** → **Sicherung / Liste importieren** tippen und eine Datei wählen:
die JSON-Sicherung oder den CSV-Export der alten PC-Version.
Die Spalten werden automatisch erkannt (Titel, Autor, Begonnen, Beendet, Seiten, Status, Notiz).
Unklare Angaben wie „8xx“ landen in der Notiz, und der Eintrag wird mit **⚠ prüfen** markiert.

## Sicherung
**⋯** → **Sicherung erstellen** speichert eine Datei, die du z. B. per Mail oder in deinen Cloud-Speicher schicken kannst.
Wenn du länger nicht gesichert hast, erinnert dich die App daran.
Ohne Sicherung sind die Daten weg, wenn du die Browserdaten löschst oder das Handy wechselst.
