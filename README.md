# LiyaVille

Ein digitales 3D-Puppenhaus zum freien Spielen. Es läuft auf der Meta Quest (WebXR, Controller oder Handtracking), am Handy und am PC.

Das Spiel steckt in `index.html`, dazu kommen `sprachen.js`, `aufgaben.js`, `online.js` und `config.json`. Es gibt keinen Build-Schritt. Three.js 0.170.0 und die Schriften liegen in `lib/`, das Spiel lädt nichts von fremden Servern.

## Spielen

- **Ziehen:** Figuren, Möbel und Dinge bewegen
- **Antippen:** benutzen (Herd, Kühlschrank, Lampen, Schaukel …)
- **Ansicht:** im Puppenhaus immer von vorn. Zwischen Ortsauswahl, Karte, Gebäude und Zimmer wechselt man nur durch Hinein- und Herauszoomen (Mausrad oder zwei Finger, in der Brille Stick vor und zurück). Ein Zimmer oder eine Tür antippen geht auch
- **Meine Figur:** ist in jedem Ort dabei (roter Pfeil). Ein Tipp auf den Boden schickt sie los, ohne Auswahl. Andere Figuren lassen sich nur ziehen, Antippen heißt ansprechen. Ausgewählt werden nur Gegenstände und Tiere
- **Aufgaben lösen:** „!“ = hat eine Aufgabe. Gesuchtes antippen, dann nimmt die Figur es in die Hand. Danach den Auftraggeber (grünes ✓) antippen, sie bringt es hin
- **Start:** Titelbild mit lebender Karte. „Spielen“ führt direkt dorthin, wo man zuletzt war. Beim ersten Mal wählt man mit Pfeilen aus zehn Figuren (fünf Mädchen, fünf Jungen) und gibt ihr einen Namen, danach zeigt Oma Rosi die Steuerung
- **Freundebuch:** gelöste Aufgaben bringen Herzen. Bei drei und fünf Herzen gibt es Sterne. Ein Porträt antippen führt zu der Person
- **Kamera:** Fotos mit Rahmen, Posen und Filme bis 15 Sekunden. Alles bleibt auf dem Gerät, bis man selbst teilt
- **Himmel und Ortsgeräusche:** Tag, Abend, Nacht und Regen wechseln von selbst. Statt Musik hat jeder Ort leise, typische Geräusche, zum Beispiel Gemurmel und Geschirr im Restaurant. Beides unter „Mehr“ einstellbar
- **Reingehen / Puppenhaus:** zwischen lebensgroß und Puppenhaus wechseln
- **Orte und Landkarten:** Start mit der Ortsauswahl (Hometown, Sonnenbucht, freischaltbar Schneetal). Jeder Ort ist eine Karte mit Straßen, Verkehr und Leuten; ein Gebäude antippen und die eigene Figur fährt mit ihrem Auto hin und sammelt Münzen ein (zweiter Tipp überspringt die Fahrt, Auto antippen hupt und wechselt die Farbe)
- **Sterne:** liegen in Schubladen, Schränken und Truhen, es kommen nach und nach neue dazu. Damit kauft man Tiere und schaltet Orte frei
- **Aufgaben:** Hauptfiguren antippen oder berühren, sie bitten per Sprechblase um Hilfe (82 Aufgaben, zufällig). Dafür gibt es Münzen. Sprechblasen lassen sich vorlesen
- **Polizeistation:** Sechs Räume auf zwei Stockwerken: Wache, Empfang mit Fundbüro, Garage mit Streifenwagen, Motorrad und Polizeihund, Zellen mit Fotowand, Leitstelle, Spurenlabor. Fast alles lässt sich benutzen.
- **Supermarkt und Tierladen:** Sechs Abteilungen auf zwei Stockwerken: Obst und Gemüse, Kasse, Kühl und gefroren, oben Lebensmittel, Süßes und Schreibwaren, Haushalt und Pflege. Fach antippen oder etwas herausziehen, in den Wagen legen, an der Kasse mit Münzen bezahlen. Dazu Brotregal, Blumen, Süßigkeitenständer, Postkarten, Zeitschriften und Angebote. Sterne lassen sich in Münzen tauschen
- **Tierladen:** Sechs Abteilungen auf zwei Stockwerken mit 15 Tierarten in Gehegen, Käfigen und Volieren, dazu Aquarien, Futter und Spielzeug. Gehege antippen, „Kaufen“, nachfragen, bezahlen mit Sternen. Das neue Tier folgt gleich
- **Tiere:** 15 Arten, gezeichnet mit Umriss im selben Stil wie die Figuren, jede mit natürlicher Körperform und beweglichem Kopf
- **Menü „Tiere“:** alle eigenen Tiere auf einen Blick. Zu sich holen, folgen lassen, füttern, bürsten, umbenennen, einpacken, einzeln oder alle zusammen
- **Tierpflege:** Tiere brauchen das passende Futter und eine Bürste. Vernachlässigte Tiere nimmt Rana in den Tierladen, dort kann man sie zurückholen. Gezählt wird nur Spielzeit
- **Tiertricks:** Herzen gibt es fürs Füttern, Bürsten und Ballspielen. Futter, Bürsten und Bälle werden dabei verbraucht. Neue gibt es für Münzen im Tierladen und im Shop, manchmal findet man sie in Büschen und Kartons. Streicheln zählt nur ein paar Mal in zehn Minuten
- **Sprachen:** Deutsch, Englisch, Türkisch, Spanisch, Arabisch
- **Eigene Figuren:** eine zu Beginn, zwei weitere Plätze für 10 und 20 Sterne. Nur sie lassen sich gestalten
- **Bewohner:** Lehrer, Schüler, Polizei, Ärztin, Verkäufer und andere gehen ihren Aufgaben nach und lassen sich bewegen
- **Bittys:** dreizehn kleine Fantasiewesen verstecken sich in Büschen, Kartons und hohlen Bäumen. Gefundene kann man mitnehmen und zu Hause aufstellen
- **Aushelfen:** im Friseursalon, im Restaurant und in der Strandpraxis kommen fünf Leute nacheinander und zeigen in einer Blase, was sie brauchen. Dafür braucht man erst die passende Berufskleidung aus dem Spind. Beim Kellnern verschwindet die Bestellung nach fünf Sekunden, dann serviert man aus dem Kopf. Auch die Wunschfrisur im Friseursalon und der Behandlungsplan beim Arzt sind nur kurz zu sehen. Kleine Fehler darf man ausbessern, der Punkt zählt, sobald alles stimmt. Alle Merkzeiten stehen im Admin-Menü unter „Kleine Spiele“.
- **Malen:** Tafeln und Staffeleien antippen, mit Kreide, Stiften, Pinsel, Sprühfarbe und Farbeimer malen, herauszoomen zeigt das Bild im Raum. Spielen geht immer, Münzen gibt es je Spiel höchstens sechs in zehn Minuten (im Admin-Menü einstellbar)
- **Geheime Räume:** in fünf Gebäuden steckt ein seltsames Ding. Dreimal antippen öffnet ein verstecktes Zimmer, Hinweise stehen im Freundebuch
- **Eventday:** im Admin-Menü mit Datum, Motto und Geschenk planen, mit Historie. An diesen Tagen ist die Welt geschmückt, und jeder bekommt einmal das Geschenk. Für alle Spieler: „Für alle speichern“
- **Quatsch:** Gummihuhn, Pupskissen, Froschkönig, Tanzkaktus und mehr reagieren beim Antippen, Figuren in der Nähe lachen mit
- **Spiegel:** zeigen drinnen die eigene Figur, in der Brille mit Kopf- und Armbewegung
- **Figuren losschicken:** im Puppenhaus Figur oder Tier antippen, dann ein Ziel. Sie laufen um Möbel herum, über Treppen, setzen sich auf Stühle und legen sich ins Bett
- **Zimmeransicht:** die Kamera steht an der offenen Vorderwand, das Zimmer füllt das ganze Bild. Am Handy zieht man seitlich, die Kamera folgt der eigenen Figur
- **Sprache:** startet auf Englisch, umschaltbar auf der Startseite und unter „Mehr“
- **Zurück:** der gelbe Pfeil neben dem Ortsnamen führt eine Ebene hinaus, wie Herauszoomen
- **Umkleide:** eigene Bühne mit Vorschaubildern für Haare, Kleidung und Gesicht, dazu ein Überraschungsknopf. Mädchen oder Junge, acht Gesichter und acht Münder, Frisuren und Kleidung lassen sich frei mischen
- **Einrichten:** nur im eigenen Zuhause. Alle anderen Orte sind fest gebaut, dort bewegt man Gebrauchsgegenstände (Vasen, Kisten, Einkaufswagen, Aufgabendinge) und alles, was man selbst mitgebracht oder gekauft hat
- **Haus ausbauen:** unter „Haus“ gibt es für 10, 15 und 20 Sterne neue Stockwerke (höchstens sechs Etagen) und für 15 Sterne einen Fahrstuhl
- **In die Hand:** Kleine Dinge antippen und „In die Hand“ wählen, oder im Rucksack antippen. Die Figur trägt sie sichtbar und gibt sie von selbst ab, sobald sie bei jemandem steht, der sie haben möchte. Nimmt sie etwas Neues, wandert das Alte in den Rucksack
- **Stoffe:** Alles Tragbare verhält sich wie in echt. Pudding wackelt, ein Squishy gibt nach, Wasser schwappt im Glas, das Handy leuchtet, die Schneekugel schneit, Pokal und Krone glitzern, warmes Essen dampft, Kekse klappern. Mützen, Hüte und alles Feste bleiben starr
- **Eigene Grundstücke:** auf der Karte kaufen und frei einrichten. Garten (30 Sterne) und Schloss (2500 Münzen). Alle Preise stehen in der Verwaltung
- **Hometown als Hügelstadt:** Häuser in Stufen mit großen Wahrzeichen auf dem Dach, dazwischen eine Straße in Schlangenform bis zum Schloss
- **Große Räume:** Das Restaurant ist eine Pizzeria mit hoher Balkendecke, Bogenfenstern und offener Küche. Das Strandcafé hat ein Glasdach, eine Glaswand zum Meer und eine Treppe zur Empore. Beide sind ein einziger Saal ohne Zwischenwand
- **Sonnenbucht am Meer:** im selben Stil mit Balkonhäusern, Hotel auf dem Hügel und Palmen. Strand mit fünf Buchten (Wellen, Sport mit Volleyballnetz und Rettungsturm, Sandstrand, Palmen, Felsen mit Tretbooten), Strandclub mit Strandbar und Tanzfläche, Café, Kletterpark mit Kletterwand, Hängebrücke und Seilrutsche, Hafen mit Leuchtturm. Im Café und im Strandclub kann man kellnern
- **Themenmöbel:** in der Kiste fünf Welten mit je sieben Möbeln für 8 Sterne: Regenbogen, Schloss, Weltraum, Dschungel, Süßigkeiten
- **Möbelpakete:** Boho, Neon, Landhaus, Samt und Gold, je mit Möbeln für alle Zimmer. Im Kaufhaus stehen sie als Prospekte im Regal: öffnen, blättern, kaufen. Unter „Haus“, „Motto“ richtet ein Tipp ein ganzes Zimmer ein
- **Einrichtungswünsche:** Freunde wünschen sich etwas für dein Zuhause, erfüllt gibt es Sterne
- **Färben:** eigene Möbel und Sachen antippen, dann „Färben“. Dort gibt es auch Muster für Stoff und Flächen und anderes Holz, gekauft mit Münzen oder Sternen
- **Outfits, Gefühle, Alter:** Oberteil, Hose, Schuhe und Schmuck mischen und als Outfit merken, acht Gefühle, fünf Altersstufen vom Baby bis zu den Großeltern
- **Fahrstuhl:** Schacht oder gelbes Schild antippen und das Stockwerk wählen. Kaufhaus, Strandpraxis und Hotel haben ihn schon
- **Malen:** unter „Haus“ Farbe, Tapete oder Boden wählen und auf ein Zimmer tippen
- **Kochen:** Herd antippen, bis zu drei Zutaten in den Topf, 14 Rezepte fürs Kochbuch
- **Wünsche:** Bewohner zeigen in Denkblasen, was sie gern hätten. Wer es ihnen bringt, bekommt Münzen und ein Herz
- **Post:** jeden Tag ein Brief mit Geschenk und Briefmarke, verpasste Tage kosten nichts
- **Kleine Spiele:** Elfmeterschießen am Fußballtor, Angeln am Teich, Kuscheln und Tricks mit den Tieren
- **Zielen in der Brille:** Am Ende des Strahls sitzt ein Punkt. Was sich auswählen lässt, leuchtet mit Rand: Gegenstände, Figuren, Zimmer, Regalfächer, auf der Karte das ganze Gebäude
- **Bewegen und Greifen in der Brille:** Zeigefinger-Knopf halten und sich vorwärts ziehen, mit Schwung gleitet man weiter. Auf einem Ding greift derselbe Knopf. Kleines bleibt in der Hand, bis man Y oder B drückt (ablegen) oder X oder A (in den Rucksack). Mit leerer Hand benutzen A und X, worauf man zeigt, B und Y schließen Offenes oder gehen einen Schritt zurück, Stick drücken wechselt zwischen Puppenhaus und Brille. Beim Betreten eines Ortes fragen zwei große Symbole: Puppenhaus (X) oder Brille (A). Meldungen sind kurze Symbole statt Text (Admin-Menü, Gruppe Brille). Mit Schwung wirft man, und man kann Dinge von Hand zu Hand geben. Links im Blickfeld sind immer Zurück, Brille an oder aus und Menü, nur in Spielen nicht. Türen und Schubladen anfassen und ziehen
- **Tragen, schieben, ziehen:** in jeder Hand ein Ding. Einkaufswagen und Rollstuhl antippen und „Schieben“ wählen, Schlitten „Am Band ziehen“. In der Brille mit dem Zeigefinger-Knopf greifen, loslassen mit Y oder B
- **Menüs:** liegen rechts neben dem Bild, das Zimmer bleibt sichtbar
- **Menü unten:** ist eingeklappt, der runde Knopf in der Ecke öffnet es. Es klappt von selbst wieder zu (Dauer und Abschalten im Admin-Menü)
- **Wasserpark, Bobbahn, Rodelbahn:** runden Knopf im Ort oder die Bahn selbst antippen, mit dem gläsernen Fahrstuhl hochfahren (oder „Gleich oben“) und losfahren. Lenken mit Finger, Pfeiltasten, Kopfneigen oder Stick, Sterne einsammeln, beim Rodeln dazu durch Tore, um Hütchen und über Schanzen. „Eigene Sicht“ wechselt am Bildschirm zur Fahrersicht. Fürs Rodeln zuerst einen Schlitten ans Band nehmen
- **Schneefestung im Schneetal:** Burg aus Schnee und Eis mit Burghof, Eisgang und Eisrutsche. Der runde Knopf startet die Schneeballschlacht: eine Minute lang auf die Kinder hinter der Mauer tippen, anfliegende Bälle antippen wehrt sie ab, fünf Treffer in Folge zählen extra. In der Brille Knopf halten, ausholen und loslassen, ausweichen und wegschlagen geht auch
- **Winterspiele im Schneetal:** Tafel im Burghof antippen, dann Skispringen (am Anlauf schnell tippen, in der Luft halten und zu den Ringen lenken), Eislauf (abwechselnd links und rechts) oder Curling (nach unten ziehen, loslassen, vor dem Stein wischen). In der Brille mit den Armen schwingen, ausbreiten und den Stein wirklich anschieben. Die Tafel zeigt Bestwerte und Gesamtwertung, die Hütte ist voller Ausrüstung.
- **Gondelbahn:** An der Talstation oder Bergstation einsteigen und über das ganze Schneetal fahren, umschauen durch Ziehen. Wer sich vorher die versteckten Farben merkt und unterwegs beide Hebel zieht, bekommt ein Geschenk.
- **Gegenstände:** antippen, dann erscheinen die Symbole direkt daran: in die Hand, färben, einpacken. Die gelben gebogenen Pfeile am Kreis drehen (tippen, halten oder ziehen), Ziehen am Gegenstand selbst verschiebt. In der Brille schweben dieselben Symbole am Gegenstand.
- **Bitty-Haus:** das rosa Haus neben dem Zuhause. Dort stehen alle gefundenen Bittys im Regal, antippen holt sie heraus. Jeden Tag verstecken sich neue.
- **Spiele in der Brille:** Elfmeter mit Armschwung (die Hand führt den Schuh), selbst im Tor halten, Angeln mit der Angel in der Hand, Tiere mit der Hand streicheln. Futter, Ball und Bürste schweben mit Anzahl neben dem Tier, greifen und hinbringen. Kunststücke mit A, B, X, Y. B oder Y lang drücken beendet ein Spiel
- **Party:** im Freundebuch, für fünf Münzen kommen Freunde zum Tanzen
- **Haustiere:** zehn Tiere aus dem Shop, jedes gibt es einmal. Sie lassen sich rufen, benennen, füttern und folgen einer Figur
- **In eine eigene Figur schlüpfen (nicht in Bewohner):** Figur antippen, dann „Als Liya rein“. Man sieht aus ihren Augen und nur die eigenen Hände. Laufen: Handy mit dem Laufkreis, PC mit `WASD`, Quest mit Armschwung, Griffknopf (Festhalten und Ziehen), Stick oder Sprung auf den Boden
- **Rucksack:** nimmt eigene kleine Sachen an andere Orte mit, keine Möbel und keine Figuren
- **Rückgängig:** Pfeilknopf oben (bis zu 60 Schritte, solange das Spiel offen ist), am PC auch `Strg+Z`, in der Brille über das Menü
- **PC:** Mausrad zoomt, `R` dreht das ausgewählte Ding, `WASD` läuft in der lebensgroßen Ansicht
- **Quest:** Trigger oder Pinch greift. Der Griffknopf im Leeren verschiebt das Haus, heranziehen vergrößert. A, B, X, Y oder der rote Knopf am linken Handgelenk öffnen das Menü.

## Aussehen

- **Echt** (Vorgabe): Fotos echter Oberflächen, tagsüber blauer Himmel, abends Sonnenuntergang, nachts Neonlicht und nasse Straßen. Unter „Mehr“ gibt es „Von selbst“, „Tag“, „Abend“ und „Nacht“
- **Comic:** der frühere gezeichnete Stil, Umschalter unter „Mehr“
- Die Fotos sind gemeinfrei, Herkunft in `texturen/LIES_MICH.md`. Ruckelt ein Gerät, rechnet das Spiel von selbst mit weniger Bildpunkten

## Figuren

- Figuren im gezeichneten Anime-Stil mit großem Kopf, fünf Altersstufen vom Baby bis zu den Großeltern, 15 Frisuren (Kurz und Locken sehen bei Mädchen und Jungen verschieden aus)
- Im Kleiderschrank lassen sich Oberteil, Hose oder Rock, Schuhe, Socken, Schmuck und alle Farben einzeln wählen

## Kostüme, Statisten, Umzug

- **Kostüme:** 21 Stück, versteckt in Kostümkisten, Spinden und Müllcontainern. Antippen öffnet, dann auf sich oder einen Bewohner ziehen. Bewohner sehen nach dem Ausziehen wieder aus wie vorher. Bei der eigenen Figur bleibt die alte Kleidung am Fundort liegen. Eigene Kostüme gibt es im Shop, sobald man sie einmal gefunden hat, oder mit der Post
- **Umkleideraum:** schwebende Bühne mit Regal, Podest und Kleiderstange, am Handy, am PC und in der Brille
- **Statisten:** bis zu zehn, unter „Figur“ → „Figuren“
- **Spiel-ID:** steht unter „Mehr“ und in der Spielerliste der Verwaltung
- **Umzug:** als Datei immer, mit Umzugscode nur mit eingerichtetem Supabase (`supabase-setup.sql` erneut ausführen). Ein Code gilt sieben Tage und genau einmal

## Verwaltung

`admin.html` ist im Spiel nicht verlinkt. Siebenmal schnell auf den Schriftzug „LiyaVille“ tippen öffnet sie. Beim ersten Mal legt man eine PIN fest.

- **Ohne Server:** Einstellungen, Spielerdaten, Geschenke und Codes gelten auf dem eigenen Gerät. Die PIN hält Mitspieler ab, ist aber kein echter Schutz, denn die Seite ist öffentlich. Einstellungen und Codes für alle: unter „Einstellungen“ auf „Für alle speichern“. Dafür einmal einen GitHub-Schlüssel (fine-grained token, nur dieses Repository, Contents: Read and write) in der Verwaltung eintragen. Er bleibt in diesem Browser. Von Hand geht es weiter mit `config.json` herunterladen und hier ablegen. Codes stehen darin nur als Prüfsumme. Ob andere Geräte sie benutzt haben, sieht man ohne Server nicht.
- **Verkauf mit echtem Geld:** unter „Einstellungen“, ganz unten. Ausgeschaltet ist alles offen. „Auf diesem Gerät ausprobieren“ zeigt Schlösser und Kauffenster mit gespielten Käufen. „Echten Kauf auf diesem Gerät testen“ kauft in der App aus dem Store wirklich, ohne dass für andere etwas gesperrt wird. In der Brille kommt man zu denselben Schaltern, wenn man auf der Karten-Auswahl siebenmal auf den Schriftzug zielt und drückt Ein Code „Alles offen“ schaltet auf dem eigenen Gerät alles frei
- **Töne:** Unter „Töne“ jeden Klang und jede Stimme anhören, leiser stellen, stummschalten, durch eine Datei ersetzen oder selbst aufnehmen. Gilt zuerst auf dem eigenen Gerät. Für alle: „Für alle speichern“. Die Datei ist öffentlich
- **Mit Supabase:** `supabase-setup.sql` im SQL Editor ausführen, einen Benutzer anlegen, ihn mit der letzten Zeile der Datei zum Admin machen, URL und anon-Key unter „Server“ eintragen, `config.json` herunterladen und einchecken. Dann sieht man alle Spieler, die Online eingeschaltet haben, kann ihnen schenken, und Codes gelten weltweit nur so oft wie erlaubt. Den service_role-Key niemals eintragen.

Online ist für Spieler zunächst aus. Übertragen werden nur ein freiwilliger Spielername, Zahlen zum Spielstand, Sprache und Geräteart. Für ein öffentliches Angebot an Kinder braucht es eine Datenschutzerklärung und in der Regel die Einwilligung der Eltern.

## Stores

`store/` baut die Pakete für Meta Horizon Store, Google Play und App Store, der Lauf „Store-Pakete“ auf GitHub macht das ohne Unterschrift. Die Apps für Quest und Android öffnen das Spiel im Netz, neue Versionen kommen dort von selbst an. Das iPhone-Paket enthält das Spiel. Nummer hochzählen in `store/version.json`. Datenschutz: `datenschutz.html`, muss stimmen, sobald Online oder ein Server dazukommt.

## Lokal starten

```sh
npm install
npm start
```

Danach `http://localhost:8080` öffnen. In der Brille braucht WebXR eine HTTPS-Adresse, zum Beispiel GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Tests

```sh
npx playwright install chromium
npm test                       # alle
npm run test:eins hand karte   # einzelne
npm run bild "home,h_home"     # Bilder nach bilder/
```

`tests/spiel.mjs` prüft die Spielregeln am Bildschirm, `tests/fahrstuhl.mjs` den Fahrstuhl in der Brille, `tests/vr.mjs` die VR-Bedienung in einer simulierten Quest 3 (IWER), `tests/welt.mjs` Laufen, Malen, Haustiere und den Umzug alter Spielstände, `tests/leben.mjs` Bewohner und eigene Figuren, `tests/karte.mjs` Karten, Sterne, Shop und Spiegel, `tests/figur.mjs` das Spielen aus der Sicht einer Figur. `tests/anfang.mjs` prüft Figurenwahl und Auto, `tests/stoffe.mjs` prüft, wie sich Dinge bewegen, `tests/hand.mjs` prüft In-die-Hand-Nehmen und Übergeben, `tests/ablegen.mjs` das Ablegen dort, wo man hinschaut, `tests/start.mjs` prüft Titelbild und erste Minute, `tests/album.mjs` Freundebuch, Kamera und Tageszeiten, `tests/umgebung.mjs` die Ortsgeräusche, `tests/ebenen.mjs` zoomt durch alle Ebenen, Türen und Treppen, `tests/frontal.mjs` prüft Ansicht, Zoom und Steuern der Figuren, `tests/aufgaben.mjs` löst jede Aufgabe, `tests/laden.mjs` prüft Kasse, Münzen und Tierpflege, `tests/sprachen.mjs` alle Texte, `tests/brille.mjs` Sprechblasen in VR, `tests/haende.mjs` die Anime-Hände, `tests/admin.mjs` und `tests/server.mjs` Verwaltung und Datenbankrechte, `tests/dauer.mjs` spielt lange zufällig. Einen anderen Browser gibt man mit der Umgebungsvariable `CHROME` an.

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
| 7c–7d | Landkarten, Sterne, Shop, versteckte Bittys, Spiegel |
| 7f–7h | Münzen, Einkaufen, Codes, Sprechblasen, Aufgaben, Tierpflege |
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
- [x] Landkarten, Sterne, Shop, versteckte Bittys, Spiegel
- [x] Drei eigene Figuren, Bewohner mit Berufen
- [x] Supermarkt, Münzen, Aufgaben, Tierpflege, fünf Sprachen, Verwaltung
- [ ] Test und Feinschliff auf echter Quest 3S
- [ ] Multiplayer: Server, Raumcode, Avatare

Für Multiplayer laufen alle Weltänderungen schon als Nachrichten durch `dispatch(op)`. Ein Server-Transport ersetzt `net.send` und `net.live` und gibt ankommende Nachrichten an `receive(op)`.
