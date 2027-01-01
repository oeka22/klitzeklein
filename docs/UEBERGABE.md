# Übergabe

Stand: 27. Dezember 2026. Fasst zusammen, was im bisherigen Chat entstanden ist und entschieden wurde.

## Idee

Ein Spiel wie Toca Boca, aber als 3D-Puppenhaus mit Sammelpuppen, das in der Quest 3S, am Handy und am PC läuft. Man wechselt zwischen Puppenhausblick und lebensgroß aus der Sicht der eigenen Figur. Multiplayer soll später dazukommen.

## Was fertig ist

- **Welt:** drei Karten (Hometown, Sonnenbucht, Schneetal), Gebäude, Fahrstühle, Tageszeiten, Wetter, Musik
- **Zuhause:** einrichten, malen, färben, Stockwerke und Fahrstuhl gegen Sterne, eigener Garten
- **Figuren:** Puppen mit großem Kopf, Schuhe und Socken einzeln wählbar, bis zu drei eigene, Outfits, Gefühle, fünf Altersstufen, Auswahl beim ersten Start
- **Bewohner:** Berufe, Wünsche, 82 Aufgaben, Freundebuch
- **Sammeln und Spielen:** Sterne, Münzen, Bittys, Kochbuch, Post, Elfmeter, Angeln, Tiere, Aushelfen, geheime Räume, Party
- **Kostüme und Statisten:** 21 Kostüme in Verstecken, Umkleideraum, bis zu zehn Statisten
- **Technik:** Spiel-ID, Umzug per Datei oder Code, fünf Sprachen, Rückgängig, Admin mit Codes, Geschenken und Eventday, Supabase vorbereitet

## Zuletzt gemacht (26. Dezember)

| Änderung | Grund |
| --- | --- |
| Name „Itty Bitty World“, Liya, Englisch als Startsprache | soll international sein |
| Friseur, Restaurant, Krankenhaus, Themenmöbel, zweites Grundstück, geheime Räume, Eventday | Auswahl des Nutzers nach dem Vergleich mit Toca Boca |
| Eigenes Auto auf der Karte, Figurenwahl auf der Startseite | zwei mutige Verbesserungen auf Wunsch |
| Querformat entzerrt, Auto langsamer | Rückmeldung nach dem Spielen |
| In die Hand nehmen, von selbst übergeben, Wünsche bleiben gemerkt | Übergeben war unverständlich und Wünsche verschwanden |
| Ablegen dort, wo man hinschaut | Dinge landeten bei der Figur außerhalb des Bildes |

Danach (27. und 28. Dezember): Kellnern und Arzt als Merkspiele, Berufskleidung, Nachfrage bei Käufen, Malen, Menüs seitlich, Brille mit Zeigefinger-Knopf (ziehen, greifen, werfen), Wasserpark, Bobbahn und Rodelbahn, tragen in beiden Händen und schieben, Winterspiele mit Rekordtafel, Gondelbahn mit Farbgeheimnis, neue gerechnete Töne, Symbole am Gegenstand, eigene Winterorte, Bitty-Haus, echte Tierstimmen statt gerechneter, Tierbälle und Bürsten als Verbrauchsgut, Kostüme erst nach dem Finden im Shop, Friseur als Merkspiel, viele weitere Zahlen im Admin-Menü. Auf der echten Quest 3S noch zu prüfen: Zugstärke, Fahrtempo in der Brille und ob die Kurven angenehm sind (alles im Admin-Menü einstellbar).

Am 28. Dezember: Hometown als Hügelstadt (`haeuser.js`). Der Nutzer wählte Stufen mit Schlangenstraße, echte Bauformen, kräftige Farben und Wahrzeichen als Dachfiguren. Dazu Villa, Barockhaus und Schloss als eigene Häuser für Münzen. Mehrere Tiere folgen seitdem nebeneinander und hintereinander.

Am 28. Dezember, danach: Sonnenbucht im selben Stil (`KARTEN.bucht` in haeuser.js, Orte und Gegenstände in `bucht.js`). Neu sind Strandclub, Café, Kletterpark und Hafen, der Strand hat fünf Buchten statt zwei. Alte Spielstände bekommen sie über `auf12()`

Am 29. Dezember: Figuren im gezeichneten Stil (`figuren.js`). Der Nutzer zeigte drei Anime-Bilder, wählte nach mehreren Probebildern Kopf, Augen, kürzere Körper (A) und 16 Frisuren. Das alte Aussehen liegt im Zweig `archiv/altes-figurendesign`. Neu dabei: Frisuren Hohe Zöpfe und Puschel, fünf Haarfarben, Trainingsjacke mit Kragen, Haare liegen unter Hüten flach

Am 29. Dezember: Supermarkt neu (`markt.js`). Der Nutzer fand ihn „nicht ganz supermarkt“, zeigte vier Bilder und wählte Entwurf A mit vier Abteilungen. Alte Spielstände richtet `marktNeu()` beim Laden um, Eigenes bleibt oder kommt in den Rucksack.

## Name (30. Dezember)

Das Spiel heißt jetzt LiyaVille statt Itty Bitty World. Schriftzug in `symbol/logo.svg`. Adresse, Paketname und Speicherschlüssel sind unverändert, damit Spielstände bleiben.

## Speicher (29. Dezember)

Auf dem iPhone schloss Chrome die Seite nach mehreren Ortswechseln: Alle Orte lagen gleichzeitig im Speicher (Formen 544 MB beim Start, 1184 MB nach einem Rundgang) und wurden nie frei. Jetzt behält nur der aktuelle Ort seine Formen, der Rundgang bleibt unter 220 MB (`tests/speicher.mjs`).

## Noch offen

- [ ] Auf echtem iPhone prüfen: längeres Spielen mit vielen Ortswechseln

- [ ] Auf echter Quest 3S prüfen: Hügelstadt und Sonnenbucht (rund 375.000 Dreiecke auf der Karte), Lesbarkeit der Schilder und Bildrate

- [ ] Rückmeldung zu den neuen Tierstimmen: ausgesucht nach Messwerten, gehört hat sie bisher niemand
- [ ] Auf echter Quest 3S prüfen: Hände und Arme, Ding in der freien Hand, Elfmeter und Angeln, Lesbarkeit, Bildrate
- [ ] Auf echter Quest 3S prüfen: gezeichnete Figuren (Flüssigkeit, Dicke der Umrisse), Augenhöhe der Figuren
- [ ] Auf echter Quest 3S prüfen: neues Aussehen, ob es flüssig läuft. Sonst dort Comic als Vorgabe
- [ ] Auf echter Quest 3S prüfen: Supermarkt (Greifen aus dem Regal, Lesbarkeit der Preise, Flüssigkeit)
- [ ] Auf echter Quest 3S prüfen: Schneeballschlacht (Wurfkraft, Zielhilfe, Flüssigkeit an der Schneefestung)
- [ ] Auf echter Quest 3S prüfen: Umkleideraum (Greifen am Regal und an der Stange)
- [ ] Umzugscode wartet auf Supabase, bis dahin geht der Umzug als Datei
- [ ] Am echten Handy prüfen: Umzug als Datei, Drehen ins Querformat, Autofahrt, Ton
- [ ] Rückmeldung des Nutzers zum Ablegen in der Sicht der Figur (Sprung zum Lagerfeuer ließ sich dort nicht nachstellen)
- [ ] Beispiel-Event „Happy New Year“ (31.12.2026 bis 1.1.2027) steht in `config.json` und gilt für alle. Behalten oder löschen?
- [ ] Repository und Adresse heißen noch `klitzeklein`. Umbenennen ändert die Spieladresse, und weil Spielstände an der Adresse hängen, vorher überlegen. Bisher nicht entschieden
- [ ] Multiplayer: Server, Raumcode, Avatare. Alle Änderungen laufen schon als Nachrichten durch `dispatch(op)`
- [ ] Kaufen mit echtem Geld ist gebaut, aber ausgeschaltet (`kauf.js`). Vor dem Einschalten: Produkte im Meta-Dashboard, Paket 1.1.0, Probekauf auf der echten Quest, Satz zu Käufen in `datenschutz.html`. Wer Schneetal früher für 40 Sterne freigeschaltet hat, muss es nach dem Einschalten wie alle kaufen
- [ ] Supabase ist nicht eingerichtet (`server` in `config.json` ist leer). Konto und Schlüssel legt der Nutzer selbst an, Anleitung im README
- [ ] Vor einem öffentlichen Angebot für Kinder: Datenschutzerklärung und Einwilligung der Eltern klären

## Ideen, die abgelehnt oder gestrichen wurden

Erfahrungspunkte, frei gebaute Zimmer an beliebigen Stellen, Sammelpuppen, in Bewohner schlüpfen, richtige Berufe statt Aushelfen, Tiere zum Finden (gibt es im Shop).

## Möbelpakete, Texturen, Dekorieren (1. Januar 2027)

Gewünscht am 31.12. abends: Möbel genauer, mehrere Motto-Pakete für alle Zimmer, Texturen aus dem Shop, Dekorieren interessanter. Alle vier gezeigten Pakete gewählt. Die Pakete stehen im Kaufhaus als Prospekte in einem Regal, man öffnet sie, blättert durch fünf Zimmerbilder und kauft dort.

- Preise in der Verwaltung: `paket_…` (Münzen), `tex_…` (Münzen oder Sterne), Einrichtungswünsche `wohnStern`, `wohnMax`, `wohnStd`
- Die Zimmerbilder entstehen aus dem Spiel selbst (`werkzeug/paketbild.mjs`)
- `prospektNeu()` stellt das Regal in alte Spielstände und rückt die Theke im Markt zur Seite
- Handy und Brille bekommen dieselben Möbel mit etwa der Hälfte der Dreiecke
- Offen: Rückmeldung des Nutzers, Flüssigkeit auf der echten Quest in voll eingerichteten Zimmern

## Kleinere Karte (1. Januar 2027)

Auf Wunsch des Nutzers („das ist zu viel für einen Ort“) sind altes Zuhause, Schule, zweites Haus, Krankenhaus, Arztpraxis, Park und Barockhaus aus Hometown verschwunden. Die Villa ist das Zuhause (Zimmer und Möbel des Spielers bleiben), Restaurant und Polizei sind umgezogen, die vierte Reihe ist weg. Arztpraxis und Krankenhaus sind zusammen die Strandpraxis in der Sonnenbucht. Ententeich (Angeln) liegt im Wald, Spielgeräte und Tafel stehen am Fußballplatz. `auf13()` zieht alte Spielstände um: Eigenes in den Rucksack, Figuren und Tiere nach Hause, gekaufte Häuser werden erstattet. Geprüft mit einem echten alten Stand (`tests/umzug.mjs`).

## Umzug

Der ganze Code liegt im Repository. Nicht mit umgezogen ist nur, was an einem Gerät hängt: der eigene Spielstand und die Admin-PIN im Browser.
