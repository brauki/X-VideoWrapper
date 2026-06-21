# X-VideoWrapper 🎥✨

Ein modernes, schnelles und benutzerfreundliches Web-Tool zum direkten Herunterladen von Videos aus X (ehemals Twitter). 

## ✨ Features

- **Einfache Bedienung:** Füge einfach den Link eines X/Twitter-Beitrags ein und lade das Video direkt herunter.
- **Modernes Design:** Ansprechende UI mit Glassmorphism-Effekten und flüssigen Animationen.
- **Feedback in Echtzeit:** Lade-Indikatoren und klare Erfolgs- bzw. Fehlermeldungen für ein optimales Nutzererlebnis.
- **Datenschutzorientiert:** Keine Anmeldung erforderlich, Videos werden serverseitig verarbeitet und direkt an den Client weitergegeben.

## 🚀 Technologien (Tech Stack)

Dieses Projekt wurde mit modernsten Web-Technologien entwickelt:

- **Framework:** [Next.js 16](https://nextjs.org/) (React 19)
- **Styling:** Vanilla CSS Modules für ein leichtgewichtiges, reaktionsschnelles und modulares Design.
- **Sprache:** TypeScript für sicheren und fehlerfreien Code.
- **Backend:** Next.js API Routes (Serverless Functions) für die Verarbeitung der Video-Downloads.

## 📦 Installation & Setup

Befolge diese Schritte, um das Projekt lokal auf deinem Rechner auszuführen.

### Voraussetzungen

- [Node.js](https://nodejs.org/) (Version 18 oder neuer wird empfohlen)
- `npm` (wird standardmäßig mit Node.js installiert)

### Lokale Entwicklungsumgebung starten

1. **Repository klonen**
   ```bash
   git clone https://github.com/brauki/X-VideoWrapper.git
   cd X-VideoWrapper
   ```

2. **Abhängigkeiten installieren**
   Wechsle in das Verzeichnis der Next.js-Applikation und installiere die benötigten Pakete:
   ```bash
   cd x-video-app
   npm install
   ```

3. **Entwicklungsserver starten**
   ```bash
   npm run dev
   ```
   Der Server sollte nun laufen. Öffne [http://localhost:3000](http://localhost:3000) in deinem Browser, um die Anwendung zu sehen.

## 💻 Nutzung

1. Gehe auf [X (Twitter)](https://x.com) und suche einen Beitrag, der ein Video enthält.
2. Kopiere die URL des Beitrags (z.B. `https://x.com/username/status/123456789...`).
3. Füge die URL in das Eingabefeld von **X-VideoWrapper** ein.
4. Klicke auf "Video herunterladen".
5. Das Video wird verarbeitet und der Download startet automatisch als MP4-Datei.

## 📁 Projektstruktur

```
X-VideoWrapper/
├── .agent/              # Konfigurationen für Agentic Workflows
├── x-video-app/         # Haupt-Applikation (Next.js)
│   ├── public/          # Statische Assets (Icons, Bilder)
│   ├── src/
│   │   └── app/         # Next.js App Router (Frontend Pages & Backend API)
│   ├── package.json     # Node-Abhängigkeiten und Scripts
│   └── ...
└── README.md            # Diese Dokumentation
```

## 📝 Lizenz

Dieses Projekt ist für den privaten Gebrauch konzipiert.
