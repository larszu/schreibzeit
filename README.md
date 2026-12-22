<h1 align="center">✏️ Schreibzeit</h1>

<p align="center">
  Lernwörter-Kartei, Knickblätter &amp; KI-Übungstexte für Grundschullehrkräfte
</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Web%20%7C%20macOS%20%7C%20Windows-blue" />
  <img src="https://img.shields.io/badge/offline-ready-success" />
  <img src="https://img.shields.io/badge/DSGVO-local--first-success" />
  <img src="https://img.shields.io/badge/license-MIT-lightgrey" />
</p>

<p align="center">
  Pro Kind eine Lernwörter-Kartei führen und daraus per Klick druckfertige Knickblätter,
  Wortkarten und passende Übungstexte erzeugen – komplett offline.

<!-- HERO-BILD — siehe docs/screenshots/README.md für Aufnahme- & Anonymisierungs-Leitfaden -->
<p align="center">
  <img src="docs/screenshots/hero.png" alt="Schreibzeit — Lernwörter-Kartei und Knickblatt-Vorschau" width="860" />
  <br />
  <sub><i>Kind-Kartei links, Knickblatt-Generator mit Live-Vorschau rechts.</i></sub>
</p>

---

## ✨ Überblick

**Schreibzeit** ist ein Werkzeug für Grundschullehrkräfte, um die individuellen **Lernwörter** jedes Kindes zu sammeln und daraus automatisch **Übungsmaterial** zu erstellen.
Gebaut mit **React, TypeScript und Electron** – als reine Web-App (PWA) und als Desktop-App aus **einer gemeinsamen Codebasis**.

Entwickelt für den realen Schulalltag: schnell, ruhig, professionell – und **datenschutzfreundlich**, weil alle Daten lokal auf dem Gerät bleiben.

✔ Vollständig offline nutzbar (Kartei, Knickblatt, Wortkarten, Druck)
✔ Web/PWA **und** macOS &amp; Windows
✔ **Ohne Adminrechte** (Web/PWA + Windows-Portable-.exe)
✔ Local-first &amp; DSGVO-freundlich – kein Tracking, keine Telemetrie

---

## 🚀 Loslegen – ganz ohne Technikkenntnisse

Sie brauchen **nichts zu installieren, was Adminrechte erfordert**, und keine Programmiererfahrung. Wählen Sie einfach einen der drei Wege:

### A) Windows-PC (z. B. Schulrechner) – die einfachste Variante

1. Oben auf dieser Seite auf **„Releases"** klicken (rechte Spalte, „Releases").
2. Bei der neuesten Version unter **„Assets"** die Datei **`Schreibzeit-Portable-….exe`** herunterladen.
3. Die heruntergeladene Datei per **Doppelklick** starten – fertig. Es wird **nichts installiert**, keine Adminrechte nötig.
   - Falls Windows eine blaue Warnung („Der Computer wurde geschützt") zeigt: auf **„Weitere Informationen" → „Trotzdem ausführen"** klicken (das erscheint nur, weil die Datei neu ist).
4. Tipp: Legen Sie die `.exe` z. B. auf einen USB-Stick oder in Ihren Dokumente-Ordner. Beim nächsten Mal wieder doppelklicken.

> Möchten Sie es lieber „richtig" installieren? Dann stattdessen die Datei **`Schreibzeit-Setup-….exe`** wählen.

### B) Mac

1. Auf **„Releases"** klicken und die Datei **`Schreibzeit-….dmg`** herunterladen.
2. Die `.dmg` öffnen und **Schreibzeit** in den Ordner **„Programme"** ziehen.
3. **Schreibzeit** in „Programme" doppelklicken. Die App ist signiert und von Apple geprüft; macOS fragt beim ersten Mal nur, ob du sie öffnen möchtest.

### C) Web-Version – als klickbaren Link bereitstellen (GitHub Pages)

Die App lässt sich mit einem Klick als Webseite veröffentlichen:

1. Im Repository **Settings → Pages → Source: „GitHub Actions"** auswählen (einmalig).
2. Der enthaltene Workflow **„Web-Version veröffentlichen"** baut und veröffentlicht die App bei
   jedem Push auf `main` automatisch.
3. Danach ist sie unter **`https://<benutzer>.github.io/schreibzeit/`** (hier:
   `https://larszu.github.io/schreibzeit/`) **klickbar** erreichbar – einfach den Link teilen.
4. Im Browser über **„Installieren"/„Zum Startbildschirm hinzufügen"** wird daraus eine App, die
   danach **offline** läuft.

> Die Release-Datei **`Schreibzeit-Web-….zip`** ist hingegen **nicht zum Doppelklicken** – sie ist
> nur für eigenes Hosting (z. B. Schul-Intranet). Für ein einzelnes Gerät ohne Server ist
> **A) Windows-Portable** bzw. **B) Mac** der einfachste Weg.




> **Erster Start:** App öffnen → links **„Kind anlegen"** (beim ersten Kind legen Sie gleich eine
> Klasse an) → Lernwörter eintippen oder per Foto/Text einfügen → Tab **„Knickblatt"** →
> **„Drucken / als PDF"**. Über **Datei → Speichern** sichern Sie alle Daten in eine Datei;
> **Datei → Öffnen** lädt sie wieder.

---

## 🔄 Updates (Desktop-App)

Die Desktop-App sucht beim Start nach einer neuen Version und auf Wunsch über **Hilfe → Nach
Updates suchen**; die Suche beim Start lässt sich im selben Menü abschalten. Es wird nichts
ungefragt geladen oder installiert:

- **Windows-Setup:** Version und Änderungen ansehen, *Herunterladen*, später *Jetzt neu starten*.
  Den Fortschritt zeigt die Taskleiste; erneutes Suchen zeigt ihn an und bietet den Abbruch.
- **Windows-Portable und macOS:** Die App öffnet die Release-Seite, die Datei wird von Hand ersetzt.
- **Offline oder bei Fehlern** läuft die installierte Version unverändert weiter.

Geprüft wird die Prüfsumme (SHA-512) aus den Release-Dateien. Ein zusätzlich signiertes
Manifest gibt es noch nicht.

## 📸 Screenshots

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/kartei.png" alt="Lernwörter-Kartei mit Status, Silbentrennung und Merkstellen" width="420" /><br />
      <b>Lernwörter-Kartei</b>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/wort-editor.png" alt="Wort-Editor mit klickbarer Silben- und Merkstellen-Bearbeitung" width="420" /><br />
      <b>Wort-Editor (Silben &amp; Merkstellen)</b>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/knickblatt.png" alt="Knickblatt-Generator A4 quer mit Falzlinie und Lineatur" width="420" /><br />
      <b>Knickblatt-Generator</b>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/uebungstext.png" alt="KI-Übungstext und Lückentext mit Lösungswörtern" width="420" /><br />
      <b>KI-Übungstexte &amp; Lückentext</b>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/wortkarten.png" alt="Druckbare Wortkarten zum Ausschneiden" width="420" /><br />
      <b>Wortkarten zum Ausschneiden</b>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/einstellungen.png" alt="Einstellungen mit KI-Schlüsseln und Datensicherung" width="420" /><br />
      <b>Einstellungen &amp; Datensicherung</b>
    </td>
  </tr>
</table>

---

## ✨ Hauptfunktionen

### 🗂️ Lernwörter-Kartei pro Kind
- Klassen &amp; Kinder verwalten, Lernstand (Klasse 1–4, Förderbedarf, LRS)
- Pro Wort: Artikel, Wortart, **Silbentrennung**, **Merkstellen**, Status, Quelle, Notiz
- Status `neu` · `wird geübt` · `sitzt` mit Filter &amp; Sortierung
- Hinzufügen, bearbeiten, löschen, duplizieren, Massenaktionen
- **Teilbarer Übungslink pro Kind**: erzeugt einen Link, der den kindgerechten **Schüler-Übungsmodus** öffnet – die Lernwörter stecken im Link selbst (offline, ohne Server/Konto, nichts wird hochgeladen)
- **Elternblatt** drucken: A4-quer-Wochenblatt mit kurzer FRESCH-Anleitung, Vorlage je Wort + Schreibzeilen + Unterschrift – fertig zum Mitgeben nach Hause
- **Lernstands-Übersicht drucken** (für Elterngespräche/Doku)
- Durchsuchbare Sidebar, schnelles Umschalten zwischen Kindern

---

### 🧒 Schüler-Übungsmodus (per teilbarem Link)
- In der Kartei pro Kind einen **Übungslink** erzeugen und teilen (kopieren oder Vorschau öffnen)
- Der Link öffnet eine eigene, **kindgerechte Oberfläche** – getrennt von der Lehrer-App
- Übungsmethode **„Anschauen – Abdecken – Schreiben – Vergleichen"**: Wort mit Silbenbögen &amp; Merkstellen ansehen, abdecken, auf Papier schreiben, aufdecken und selbst kontrollieren
- **Spaced-Repetition** (Leitner-5-Fächer, Intervalle 1/3/7/16 Tage): richtig Geschriebenes kommt später wieder, Wackliges sofort – der Lernfortschritt wird **lokal auf dem Schülergerät** gespeichert
- Voll offline &amp; ohne Server: die Wörter sind im Link codiert, es wird nichts hochgeladen

---

### 🔎 Wörter aus Text herauspicken
- Kindertext einfügen **oder Foto hochladen** → Wörter anklicken → in die Kartei übernehmen
- **Foto-Texterkennung (OCR):** Standard über Gemini, optional über **Claude Vision** (besonders gut bei Handschrift, in den Einstellungen aktivierbar)
- **Dublettenprüfung** gegen die vorhandene Kartei (bereits vorhandene Wörter markiert)
- **„Alle übernehmen"** für ganze Listen; automatischer Silben-, Artikel- &amp; Merkstellen-Vorschlag
- **Aus offiziellem Grundwortschatz** (Bayern 1/2 &amp; 3/4, NRW) gezielt Wörter übernehmen

---

### ✏️ Automatische Hilfen (immer editierbar)
- **Wörterbuch-Silbentrennung** (offline, deutsche Trennmuster) – z. B. *Ap-fel*, *Som-mer*, *Erd-bee-re*
- **Artikel-Vorschlag** (der/die/das) beim Tippen – aus einem Wörterbuch mit **~90.000 Nomen** (deutsches Wiktionary) plus geprüftem Grundwortschatz; offline verfügbar
- **Merkstellen-Vorschlag**: Doppelkonsonanten, *ie/ck/tz/ß*, Dehnungs-h, *v*, Umlaute, Diphthonge
- Trennstellen &amp; Merkstellen per Klick korrigieren

---

### 📄 Knickblatt-Generator (Herzstück)
- DIN **A4 quer**, Zeilen = Lernwörter (Anzahl einstellbar, Standard 10)
- Spalten = Übungsstrategien, an-/abschaltbar &amp; sortierbar:
  - **Lernwort (Vorlage)** · **Silben schwingen** · **Stellen markieren** · **Auswendig schreiben** (mit gestrichelter **Falzlinie**) · **Partner diktiert**
- FRESCH-Presets: **Verlängern**, **Ableiten**, **Merkwort**
- **Eigene Spalten** hinzufügen, vorhandene **umbenennen, löschen** und sortieren
- **Schnellvorlagen** (Standard / „LRS · leicht") und **Stapeldruck für die ganze Klasse** (ein Blattsatz je Kind)
- Echte **Grundschul-Lineatur** (Klasse 1–4 / Haus-Lineatur mit Mittelband), mm-genau
- **Eigene Lineaturen** anlegen, **eigene Schriftarten** laden &amp; für die Vorlage wählen, **Spalten-Symbole** frei konfigurierbar
- **Differenzierung**: Vorlage mit vorgedruckten Silbenbögen, markierten Merkstellen und/oder als **Umriss zum Nachspuren**
- Wortauswahl per Filter (Status, neueste, Zufall) · **Live-Vorschau** · Druck/PDF

---

### 🃏 Wortkarten
- Raster mehrerer Kärtchen pro A4-Seite zum Ausschneiden für den Karteikasten
- Mit Artikel und markierten Merkstellen, Spaltenzahl einstellbar

---

### 🤖 KI-Übungstexte (Google Gemini)
- Kurze Geschichte, **Lückentext** oder Quatschsätze mit den Lernwörtern des Kindes
- Lernstandsgerecht (Klasse 1–4 / Förderbedarf / LRS), Thema optional
- Lückentext mit automatischer **Lösungswörter-Liste**
- Texte bearbeiten, am Kind speichern und drucken
- Verständliche deutsche Fehlermeldungen (kein Schlüssel, Limit, Netzwerk, Safety-Filter)

---

### 💾 Backup &amp; Datenportabilität
- **Datei-Menü** (im UI-Design): **Öffnen**, **Speichern**, **Speichern unter …** (Tastenkürzel `Strg/⌘+S`, `Strg/⌘+O`) – wo möglich mit echter Datei (sonst Download)
- Export aller Daten als **JSON** (Backup, Umzug zwischen Schul-PCs)
- Import mit **Zusammenführen** oder **Ersetzen** (mit Sicherheitsabfrage)
- **Hilfe → Über Schreibzeit** zeigt Version &amp; Infos

---

## 🗂️ Grundwortschatz-Listen (Bundesländer)

Mehrere Bundesländer geben offizielle Grundwortschätze heraus. **Mitgeliefert** sind aktuell:

- **Bayern** (LehrplanPLUS) – Jgst. **1/2** und **3/4**
- **Nordrhein-Westfalen** – Grundwortschatz (533 Wörter)

**Hessen** und **Baden-Württemberg** haben ebenfalls Grundwortschätze; diese lassen sich als
zusätzliche Listen ergänzen (gleiches JSON-Format unter `public/data/grundwortschatz/`).

**Vorauswählen:** in **Einstellungen → Grundwortschatz (Bundesland)** eine Liste wählen. In der
Kartei eines Kindes dann **„Aus Grundwortschatz"** öffnen → einzelne Wörter anklicken oder
**„Alle übernehmen"**. Quelle/Format: siehe [`public/data/grundwortschatz/QUELLE.md`](public/data/grundwortschatz/QUELLE.md).

---

## 🔐 Datenschutz (DSGVO)
- **Local-first:** alle Daten ausschließlich lokal (IndexedDB) auf dem Gerät
- **Keine Telemetrie, kein Tracking, keine externen Aufrufe** – Ausnahmen: die bewusst ausgelösten KI-Funktionen (Übungstext/Foto-Texterkennung) und in der Desktop-App die abschaltbare Update-Suche bei GitHub (ohne App-Daten)
- Option **„nur Initialen/Spitznamen statt Klarnamen"**
- **Pseudonym-Workflow:** Kinder nur mit **Nummern/Decknamen** anlegen und den **Klarnamen über „Namensschlüssel drucken"** auf Papier festhalten (offline &amp; sicher aufbewahren) – so liegt **kein Klarname in der App**
- **„Alle Daten löschen"** entfernt sämtliche Daten unwiderruflich

> Ausführliche Einschätzung inkl. der Pflichten der Schule bei KI-Nutzung: **[`docs/DSGVO.md`](docs/DSGVO.md)**.

---

## 🛠️ Tech-Stack

| Ebene | Technologie |
| ----- | ----------- |
| Desktop-Shell | **Electron** + electron-builder (dmg · nsis · **portable**) |
| UI | **React 19** + **TypeScript** |
| Styling | **Tailwind CSS v4** (token-basiertes, papierhaftes Theme) |
| State | **Zustand** + reaktive **Dexie** Live-Queries |
| Persistenz | **IndexedDB** via Dexie.js (austauschbare Repository-Abstraktion) |
| PWA | Service Worker + Manifest (offline, installierbar) |
| Druck/PDF | dediziertes Print-CSS (A4 quer, mm-Lineatur, Falzlinie) → Browser-Druck |
| KI | **Google Gemini** (Text &amp; OCR) und optional **Claude Vision** (OCR) über `fetch` |
| Wörterbuch | Offline-Silbentrennung über deutsche Trennmuster (`hyphen`) + kuratierte Artikel-Liste |
| Build | **Vite** · Tests mit **Vitest** |

Die App ist **offline-first**: jedes Projekt liegt lokal, der gesamte State bleibt auf dem Gerät, und die KI-Integration ist **opt-in**.

---

## 🧑‍💻 Für Entwickler (selbst bauen)

> Nur nötig, wenn Sie die App **selbst aus dem Quellcode** bauen möchten. Zum reinen Nutzen siehe [„Loslegen"](#-loslegen--ganz-ohne-technikkenntnisse) oben.

**Voraussetzung:** [Node.js](https://nodejs.org/) **22+** und npm (Vite 8 benötigt Node ≥ 22.12).

```bash
# 1. Abhängigkeiten installieren
npm install

# 2. Entwicklungsserver (Web, Hot-Reload → localhost:5173)
npm run dev

# 3. Typecheck, Lint & Tests
npm run lint
npm test

# 4. Produktionsbuild (Web/PWA → dist/)
npm run build

# 5. Desktop bauen
npm run electron:dev    # App im Electron-Fenster (Dev)
npm run build:win       # Windows: NSIS-Installer + Portable-.exe
npm run build:mac       # macOS: .dmg
```

> **App-Symbol:** kommt aus [larszu/lz-icons](https://github.com/larszu/lz-icons)
> (`build/`, `public/favicon.svg`, `public/icons/`) – von dort kopieren, nicht neu zeichnen.

> **Ohne Adminrechte an Schul-PCs:** entweder die gehostete **Web/PWA**-Version
> (über „Installieren" zum Startbildschirm) oder die **Windows-Portable-.exe**
> aus den [Releases](../../releases) – einfach doppelklicken, keine Installation.

> **CORS-Hinweis:** Aus einer als reine Datei (`file://`) geöffneten Seite kann
> der Browser den Gemini-Aufruf wegen „null origin" blockieren. Kartei,
> Knickblatt, Wortkarten und Druck laufen dann trotzdem vollständig offline.
> Die KI-Funktion arbeitet zuverlässig in der Web/PWA- und der Desktop-Version.

---

## 🤖 Gemini-Schlüssel einrichten

1. Kostenlosen API-Schlüssel holen: <https://aistudio.google.com/apikey> (ohne Kreditkarte)
2. In Schreibzeit: **Einstellungen → KI-Textfunktion → API-Schlüssel** einfügen
3. Standardmodell **`gemini-2.5-flash`** (Free-Tier); Modellname frei änderbar

Der Schlüssel wird nur lokal gespeichert. Übertragen werden ausschließlich die ausgewählten **Lernwörter** und die Aufgabenbeschreibung – **keine Kindernamen**.

**Optional – bessere Foto-Texterkennung mit Claude Vision:** In den Einstellungen aktivierbar; benötigt einen Claude-Schlüssel von [console.anthropic.com](https://console.anthropic.com/settings/keys) (Standardmodell `claude-opus-4-8`, frei änderbar). Ohne Claude-Schlüssel wird die Foto-Texterkennung über Gemini ausgeführt. Foto-Uploads gehen nur beim Erkennen an die KI.

---

## 📚 Dokumentation

- [`docs/DSGVO.md`](docs/DSGVO.md) — ehrliche Datenschutz-/DSGVO-Einschätzung (auch mit KI)
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — Recherche zu Lehrkräfte-Wünschen, 20 Feature-Ideen &amp; „CRM"-Einordnung
- [`docs/app-structure.html`](docs/app-structure.html) — interaktive Modul-/Architektur-Übersicht (im Browser öffnen)
- [`docs/screenshots/README.md`](docs/screenshots/README.md) — Leitfaden zum Aufnehmen &amp; Anonymisieren der Screenshots
- Quellstruktur: `src/core` (Logik) · `src/db` (Persistenz) · `src/services` (Backup, Gemini, Claude, OCR, Wörterbuch, Datei) · `src/views` (Oberfläche) · `electron/` (Desktop)

---

## 🧩 Erweiterbar gebaut

Modular &amp; datengetrieben, damit Erweiterungen ohne Umbau der Kernlogik möglich sind:

- Weitere **Blatt-/Diktatformen** (Spaltendiktat, Dosendiktat, Laufdiktat) als zusätzliche Generatoren
- Neue **Knickblatt-Spalten** rein datengetrieben über `SPALTEN_DEFS`
- **Cloud-Sync** später über die `Repository`-Abstraktion andockbar
- **i18n** vorbereitet (Auslieferung aktuell Deutsch)

---

## 👤 Autor

Entwickelt und gepflegt von **Lars Zumpe**

---

## ❤️ Unterstützen / Spenden

Wenn dir Schreibzeit Vorbereitungszeit spart, freue ich mich über einen Kaffee:

<p>
  <a href="https://paypal.me/larszumpe">
    <img src="https://img.shields.io/badge/PayPal-larszumpe-00457C?logo=paypal&logoColor=white" alt="Spenden via PayPal" />
  </a>
</p>

Spenden sind völlig optional — die App bleibt so oder so MIT-lizenziert und kostenlos. 🙌

---

## 📄 Lizenz

[MIT](./LICENSE)
