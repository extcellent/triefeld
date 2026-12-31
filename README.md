# Triefeld

Deutschsprachiges Partyspiel für ein gemeinsames Handy. Wählt Solo oder Teams, gebt die Namen ein und legt das Handy in die Mitte. Im Menü „Regeln“ findet ihr die Spielregeln.

## Vercel

1. In Vercel über „Add New → Project“ das Repository `extcellent/triefeld` importieren.
2. Als Framework „Other“ auswählen. Das Stammverzeichnis bleibt `./`. Kein Build-Befehl, kein Installationsschritt, keine Umgebungsvariablen. Falls ein Ausgabeverzeichnis abgefragt wird, `.` verwenden.
3. Deploy starten. Die HTTPS-Adresse auf dem Handy öffnen. Für den Offline-Modus den ersten Ladevorgang abwarten.

## Inhalt und Daten

- 3.655 Karten, 60 Minispiele und 15 Ereignisse. Die ursprünglichen 650 Karten und 20 Spiele behalten ihre IDs. Hinzu kommen 2.505 allgemeine Karten, 400 Bilderrätsel und 100 zusätzliche Superkarten. Die 15 neuen Superflaggen zählen zu den 100 Superkarten. Varianten, etwa Regie, Rolle oder Erscheinungsjahr eines Films, zählen als einzelne Fragen.
- Mit „Eigene Karten“ lassen sich Bilder, Ausschnitte und Lösungen hinzufügen. Die Daten bleiben im lokalen Browserspeicher der jeweiligen Adresse. Ein anderer Browser oder eine andere Domain hat einen eigenen Spielstand. Beim Löschen der Websitedaten gehen auch eigene Karten verloren.
- XP, Ranglisten und die letzten 30 Partien bleiben auf dem Gerät. Die Karriere ordnet Spieler über ihren Namen zu.
- Alkohol ist optional. Standardmäßig ist die alkoholfreie Variante aktiv. Im Party-Modus sind Trinkaktionen freiwillig und einzeln überspringbar. Double verdoppelt Schlücke oder Minuspunkte. Challenges, Zungenbrecher und Shots werden bei Double durch zwei freiwillige Schlücke ersetzt.
- Die Web-App nutzt HTML, CSS und JavaScript ohne Backend. Die Inhalte in `deck.js` bleiben unverändert. Neue Pakete in `packs/` vor `game.js` einbinden und im Offline-Cache registrieren. Die IDs setzen sich aus Paketkennung und Position zusammen. Bestehende Reihenfolgen daher beibehalten. Bei Änderungen den Cache-Namen in `sw.js` erhöhen.

## Rotation und Spielstände

- Der Browser merkt sich gesehene Karten, zuletzt verwendete Kategorien, verwandte Fragen, Antworten, Minispiele und Varianten. Unter Einstellungen setzt „Fragen wiederholen“ diese Listen zurück. Ein Spielwechsel löscht sie nicht.
- Bei Auswahl einer bestimmten Kategorie oder Schwierigkeit zählt die passende Teilmenge. Erst wenn sie erschöpft ist, wird sie neu gemischt. Bei sehr engen Filtern können Wiederholungen unvermeidbar sein. Verwandte Fragen und gleiche Antworten erhalten nach Möglichkeit Abstand.
- Bei vollständiger alter Standardauswahl werden die fünf neuen Themen mit aktiviert. Eine eingeschränkte Auswahl wird übernommen. Eigene Karten bleiben bei Kategorie 12.
- Die 7,5 % für Superfragen gelten wie bisher nur bei geeigneten Karten. Spezialkarten und die bereits vorhandenen schweren Fragen sind gemeinsam spielbar. Die 100 neuen Superkarten erscheinen ausschließlich in Superrunden. Das Spielmenü zeigt die Zahl der normalen Karten für den aktuellen Filter.
- Die zusätzlichen Spiele enthalten manuell bewertete Duelle, Aufgaben mit Zeitlimit, Themen-Pingpong und fünf automatisch ausgewertete Bildschirmspiele. Innerhalb eines vollständigen Durchlaufs wird jedes Minispiel einmal angeboten.

## Tests

Mit Node.js und Microsoft Edge im Projektordner ausführen. Die Testabhängigkeit wird nur lokal benötigt.

```sh
node tests/rotation.cjs
npm install --no-save --no-package-lock playwright-core@1.66.1
node tests/browser.cjs
```

Der lokale Browser-Test erzeugt Screenshots unter `tools/`, rendert den Kartenbestand und prüft unter anderem Offline-Neuladen, Duelle, Double, Rückgängig, Superglas, Spielende und den Bildeditor. Er prüft keine faktische Richtigkeit der Quizantworten.

`tests/rotation.cjs` kontrolliert Kartenzahlen, IDs, identische Aufgaben und Antwortoptionen und simuliert zehn Partien mit je 50 Zügen. Die Simulation nutzt eine feste Zufallsfolge, damit Fehler reproduzierbar bleiben.

## Daten und Quellen

- Vereinfachte Umrisse aus [Natural Earth, Admin 0 Countries 1:110m](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/) (Public Domain). Die Quizumrisse veranschaulichen die Form und sind keine verbindliche Grenzdarstellung. Die Sehenswürdigkeiten sind eigene schematische SVG-Zeichnungen.
- Länderdaten zu Flächen, Endungen und Nachbarn aus [mledoze/countries](https://github.com/mledoze/countries), verfügbar unter [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Die abgeleiteten Länder-Datentabellen in `packs/atlas.js`, `packs/vergleiche.js` und `packs/schaetzen.js` werden ebenfalls unter ODbL 1.0 bereitgestellt. Auszüge, Rundungen, lokalisierte Namen und daraus berechnete Vergleiche.
- [OurAirports](https://ourairports.com/data/) für IATA-Codes, Koordinaten und Höhen. Distanzen sind Näherungen mit Kugelmodell.
- [International football results](https://github.com/martj42/international_results) für Endspiele und berechnete Torzahlen. Das Turnier 1950 mit seiner Finalgruppe ist aus der Endspielreihe ausgenommen.
- [PubChem](https://pubchem.ncbi.nlm.nih.gov/ptable/) für Elementsymbole und Ordnungszahlen. Weitere Referenzen für Stichproben sind [Olympedia](https://www.olympedia.org/editions/results) und die [Academy](https://awardsdatabase.oscars.org/).

## Grafiken und Schriften

Die Bildkarten nutzen [Twemoji](https://github.com/jdecked/twemoji) von Twitter, Inc. und Mitwirkenden unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), bezogen als optimierte SVGs aus [@twemoji/svg](https://www.npmjs.com/package/@twemoji/svg) 15.0.0. Die Anwendung kombiniert die Motive, zeigt Ausschnitte und verpixelt sie. Die Paketlizenz liegt unter `assets/`. Dort stehen auch die Lizenztexte für Lucide, Anton und Outfit.
