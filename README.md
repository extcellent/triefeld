# Triefeld

Deutschsprachiges Partyspiel für ein gemeinsames Handy. Wählt Solo oder Teams, gebt die Namen ein und legt das Handy in die Mitte. Im Menü „Regeln“ findet ihr die Spielregeln.

## Vercel

1. In Vercel über „Add New → Project“ das Repository `extcellent/triefeld` importieren.
2. Als Framework „Other“ auswählen. Das Stammverzeichnis bleibt `./`. Kein Build-Befehl, kein Installationsschritt, keine Umgebungsvariablen. Falls ein Ausgabeverzeichnis abgefragt wird, `.` verwenden.
3. Deploy starten. Die HTTPS-Adresse auf dem Handy öffnen. Für den Offline-Modus den ersten Ladevorgang abwarten.

## Inhalt und Daten

- 650 Karten, 20 Battles und 15 Ereignisse. Enthalten sind auch Varianten wie Land → Hauptstadt und Hauptstadt → Land.
- Mit „Eigene Karten“ lassen sich Bilder, Ausschnitte und Lösungen hinzufügen. Die Daten bleiben im lokalen Browserspeicher der jeweiligen Adresse. Ein anderer Browser oder eine andere Domain hat einen eigenen Spielstand. Beim Löschen der Websitedaten gehen auch eigene Karten verloren.
- XP, Ranglisten und die letzten 30 Partien bleiben auf dem Gerät. Die Karriere ordnet Spieler über ihren Namen zu.
- Alkohol ist optional. Standardmäßig ist die alkoholfreie Variante aktiv. Im Party-Modus sind Trinkaktionen freiwillig und einzeln überspringbar. Double verdoppelt Schlücke oder Minuspunkte. Challenges, Zungenbrecher und Shots werden bei Double durch zwei freiwillige Schlücke ersetzt.
- Die Web-App nutzt HTML, CSS und JavaScript ohne Backend. Neue Standardkarten in `deck.js` unten anhängen, damit die über den Index vergebenen Karten-IDs stabil bleiben. Bei Änderungen den Cache-Namen in `sw.js` erhöhen.

## Tests

Mit Node.js und Microsoft Edge im Projektordner ausführen. Die Testabhängigkeit wird nur lokal benötigt.

```sh
npm install --no-save --no-package-lock playwright-core@1.66.1
node tests/browser.cjs
```

Der lokale Browser-Test erzeugt Screenshots unter `tools/`, rendert den Kartenbestand und prüft unter anderem Offline-Neuladen, Duelle, Double, Rückgängig, Superglas, Spielende und den Bildeditor. Er prüft keine faktische Richtigkeit der Quizantworten.

## Grafiken und Schriften

Die Bildkarten nutzen [Twemoji](https://github.com/jdecked/twemoji) von Twitter, Inc. und Mitwirkenden unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), bezogen als optimierte SVGs aus [@twemoji/svg](https://www.npmjs.com/package/@twemoji/svg) 15.0.0. Die Anwendung kombiniert die Motive, zeigt Ausschnitte und verpixelt sie. Die Paketlizenz liegt unter `assets/`. Dort stehen auch die Lizenztexte für Lucide, Anton und Outfit.
