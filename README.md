# Klitzeklein

Ein digitales 3D-Puppenhaus zum freien Spielen, ohne Punkte und ohne Verlieren. Es läuft auf der Meta Quest (WebXR, Controller oder Handtracking), am Handy und am PC.

Das Spiel steckt komplett in `index.html`. Es gibt keinen Build-Schritt. Three.js 0.170.0 wird von jsDelivr geladen.

## Spielen

- **Ziehen:** Figuren, Möbel und Dinge bewegen
- **Antippen:** benutzen (Herd, Kühlschrank, Lampen, Schaukel …)
- **Reingehen / Puppenhaus:** zwischen lebensgroß und Puppenhaus wechseln
- **Orte und Landkarten:** Start mit der Ortsauswahl (Hometown, Sonnenbucht, freischaltbar Schneetal). Jeder Ort ist eine Karte mit Straßen, Verkehr und Leuten; ein Gebäude antippen zoomt hinein
- **Sterne:** liegen in Schubladen, Schränken und Truhen, es kommen nach und nach neue dazu. Damit kauft man Tiere und schaltet Orte frei
- **Eigene Figuren:** eine zu Beginn, zwei weitere Plätze für 10 und 20 Sterne. Nur sie lassen sich gestalten
- **Bewohner:** Lehrer, Schüler, Polizei, Ärztin, Verkäufer und andere gehen ihren Aufgaben nach und lassen sich bewegen
- **Versteckte Puppen:** zehn Puppen warten in Büschen, Kartons und hohlen Bäumen
- **Spiegel:** zeigen drinnen die eigene Figur, in der Brille mit Kopf- und Armbewegung
- **Figuren losschicken:** im Puppenhaus Figur oder Tier antippen, dann ein Ziel. Sie laufen um Möbel herum, über Treppen, setzen sich auf Stühle und legen sich ins Bett
- **Bauen:** neue Zimmer, Stockwerke und Felder anlegen, Wände und Böden wechseln, wieder abreißen
- **Haustiere:** zehn Tiere aus dem Shop, jedes gibt es einmal. Sie lassen sich rufen, benennen, füttern und folgen einer Figur
- **In eine Figur schlüpfen:** Figur antippen, dann „Als Mila rein“. Man sieht aus ihren Augen und nur die eigenen Hände. Laufen: Handy mit dem Laufkreis, PC mit `WASD`, Quest mit Armschwung, Griffknopf (Festhalten und Ziehen), Stick oder Sprung auf den Boden
- **Aussehen der Figuren:** Anime (Standard) oder Puppe, umschaltbar unter „Mehr“
- **Rucksack:** nimmt Figuren und kleine Sachen an andere Orte mit, keine Möbel
- **Rückgängig:** Pfeilknopf oben (bis zu 60 Schritte, solange das Spiel offen ist), am PC auch `Strg+Z`, in der Brille über das Menü
- **PC:** Mausrad zoomt, `R` dreht das ausgewählte Ding, `WASD` läuft in der lebensgroßen Ansicht
- **Quest:** Trigger oder Pinch greift. Der Griffknopf im Leeren verschiebt das Haus. A, B, X, Y oder der rote Knopf am linken Handgelenk öffnen das Menü.

## Lokal starten

```sh
npm install
npm start
```

Danach `http://localhost:8080` öffnen. In der Brille braucht WebXR eine HTTPS-Adresse, zum Beispiel GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Tests

```sh
npx playwright install chromium
npm test
```

`tests/spiel.mjs` prüft die Spielregeln am Bildschirm, `tests/vr.mjs` die VR-Bedienung in einer simulierten Quest 3 (IWER), `tests/welt.mjs` Laufen, Bauen, Haustiere und den Umzug alter Spielstände, `tests/leben.mjs` Bewohner und eigene Figuren, `tests/karte.mjs` Karten, Sterne, Shop und Spiegel, `tests/figur.mjs` das Spielen aus der Sicht einer Figur. Einen anderen Browser gibt man mit der Umgebungsvariable `CHROME` an.

## Aufbau von `index.html`

| Abschnitt | Inhalt |
| --- | --- |
| 1 | Weltzustand als JSON, `dispatch(op)`, Transport `net` |
| 2 | Baukasten für die 3D-Formen |
| 3 | Gegenstände und Figuren (`def(...)`) |
| 4 | Raster der Orte (`W.rooms`), Zimmerarten (`RT`), Orte (`P`), Bauen |
| 5–6 | Szene, Effekte, Ton |
| 7 | Spielregeln: greifen, ablegen, benutzen, kochen |
| 7e | Bewohner: Rollen (`ROLLE`), Namen und Berufe (`BEWOHNER`) |
| 7c–7d | Landkarten, Sterne, Shop, versteckte Puppen, Spiegel |
| 7b | Laufen (A* je Stockwerk, Treppen) und Haustiere |
| 8–10 | Bildschirmsteuerung, Menü, WebXR |
| 11 | Hauptschleife |

Ein neues Zimmer ist ein neuer `RT`-Eintrag mit Ausstattung, der Name kommt zusätzlich in `arten`. Ein neuer Gegenstand ist ein neuer `def`-Eintrag. Seine Eigenschaften (`food`, `cook`, `seats`, `wear`, `toggle`, `lamp` …) bestimmen das Verhalten.

## Stand

- [x] Prototyp mit greifbaren Figuren und Dingen
- [x] Kochen, Füttern, Licht, Verkleiden
- [x] Figuren-Editor, Orte, Speichern
- [x] Rückgängig
- [x] Anime-Figuren mit Mimik
- [x] Aus der Sicht einer Figur spielen
- [x] Größere Orte, Ausbauen, Laufbefehle, Haustiere
- [x] Landkarten, Sterne, Shop, versteckte Puppen, Spiegel
- [x] Drei eigene Figuren, Bewohner mit Berufen
- [ ] Test und Feinschliff auf echter Quest 3S
- [ ] Multiplayer: Server, Raumcode, Avatare

Für Multiplayer laufen alle Weltänderungen schon als Nachrichten durch `dispatch(op)`. Ein Server-Transport ersetzt `net.send` und `net.live` und gibt ankommende Nachrichten an `receive(op)`.
