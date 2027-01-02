# LiyaVille

3D-Puppenhaus mit echten Oberflächen (wahlweise im Comic-Stil), angelehnt an die Spielidee von Toca Boca, für Meta Quest 3S (WebXR), Handy und PC. Three.js 0.170, kein Build-Schritt.

- Repository: `oeka22/klitzeklein` (öffentlich, alter Projektname), Zweig `main`
- Online: https://oeka22.github.io/klitzeklein/ (GitHub Pages, jeder Push auf `main` geht nach etwa 30 Sekunden live)
- Bedienung und Funktionen: `README.md`. Entscheidungen, Geschichte und offene Punkte: `docs/UEBERGABE.md`. Vor größeren Änderungen lesen

## Zusammenarbeit

- Antworten auf Deutsch, kurz und einfach, ohne Fachwörter und interne Namen. Der Nutzer schreibt oft schnell vom Handy
- „Fertig“ heißt: getestet, eingecheckt, nach `main` gepusht, Pages-Lauf erfolgreich (`/fertig`)
- Gemeldete Fehler erst nachstellen, dann beheben, dann als Test festhalten
- Ehrlich sagen, was nicht geprüft ist: echte Quest 3S, Ton und echte Handys gehen nur beim Nutzer
- Keine Schlüssel, PINs oder Zugangsdaten ins Repository, es ist öffentlich

## Befehle

```sh
npm install && npx playwright install chromium   # einmalig
npm start                      # http://localhost:8080
npm run syntax                 # nach jeder Änderung, dauert Sekunden. Erneuert auch die Stempel (?v=…) in der importmap, ohne sie mischt der Browser alte und neue Dateien
npm run test:eins hand karte   # einzelne Tests
npm test                       # alles, dauert lange
npm run bild "home,h_home,q_home"   # Bilder ansehen: bilder/uebersicht.png
npm run texte neu.txt          # neue Texte in fünf Sprachen eintragen
```

Tests nie parallel starten, alle nutzen Port 8099. `CHROME=/pfad/zu/chrome` nimmt einen anderen Browser. Der Test `neu` braucht 5 bis 8 Minuten.

| Geändert | Tests |
| --- | --- |
| Kamera, Größe, Ansichten | `seite zoom ebenen frontal anfang start karte figur vr` |
| Hand, Rucksack, Wünsche, Aufgaben, Stoffe | `tragen hand ablegen stoffe aufgaben leben` |
| Karte, Orte, Auto | `karte anfang welt neu` |
| Brille | `greifen vr brille brillenspiele haende fahrstuhl` |
| Kostüme, Statisten, Umkleideraum, Umzug | `kostuem umkleidebrille server` |
| Figuren, Möbel, neue Funktionen | `neu welt laden spiel` |
| Puppen, Frisuren, Kleidung, Schuhe, Socken, Hüte | `puppen kostuem haende figur umkleidebrille` |
| Aushelfen, Berufe | `rollen neu` |
| Käufe, Preise | `kaufen admin` |
| Möbelpakete, Prospekte, Texturen, Einrichten, Wohnwünsche | `moebel kaufen laden menue sprachen` |
| Supermarkt, Waren, Regale | `markt laden kaufen brille welt aufgaben` |
| Polizeistation | `polizei welt rollen aufgaben karte kostuem` |
| Tierladen, Gehege | `tierladen tiere laden welt aufgaben karte` |
| Sitzen, Löschen, Einpacken | `absteigen steuer rucksack` |
| Hügelstadt, Villa, Barockhaus, Schloss | `haeuser karte anfang ebenen` |
| Restaurant, Strandcafé, Säle (`offen`, `hoch`) | `gastro rollen aufgaben welt bucht karte laden` |
| Sonnenbucht, Strand, Strandclub, Café, Kletterpark, Hafen | `bucht karte rollen aufgaben welt` |
| Aufstellen der Welt in der Brille, Konfetti, Schnee | `aufstellen storestart vr` |
| Drehen und Sprechblasen in der Brille | `brillendrehen ziel vr` |
| Orte entfernen oder umziehen, alte Spielstände | `umzug laden welt neu` |
| Ansicht, Knopfleiste, Ablegen in der Brille | `brillensicht vr greifen aufstellen tragen markt karte` |
| Menü, Reiter, Menütafel | `menue tafel seite tiermenue sprachen vr` |
| Symbole, Tasten, Ort betreten in der Brille | `brillensymbole brillensicht greifen` |
| Strahl, Hervorheben in der Brille (`ziel.js`) | `ziel greifen brillensicht brillensymbole karte` |
| Merkspiele | `rollen merkbrille neu` |
| Abstand zwischen Figuren, Laufwege, Sitzplätze | `abstand welt aufgaben tiere leben fahrstuhl` |
| Malen | `malen brillenmalen betreten` |
| Betreten, Laufen und Mitdrehen, Sterne in der Brille | `betreten vr brillendrehen greifen` |
| Rutschen, Bob, Rodel | `bahnen karte` |
| Schneefestung, Schneeballschlacht | `festung winterspiele karte` |
| Skispringen, Eislauf, Curling, Rekorde | `winterspiele karte admin` |
| Gondelbahn | `gondel karte admin` |
| Aussehen, Licht, Oberflächen, Himmel | `aussehen vr` |
| Speicher, Ortswechsel, neue Orte | `speicher` |
| Größere Umbauten, Fehlersuche | `zufall zufallbrille` (Zufallsspieler, `SAAT=7 SCHRITTE=700` für andere Läufe) |
| Knöpfe Haus, Ortsgeräusche, Töne, Vorlesen | `dauer umgebung` |
| Auswahl, Symbole am Gegenstand, Rucksack | `steuer hand greifen rucksack` |
| Bittys, Bitty-Haus | `bitty welt` |
| Menü „Tiere“ | `tiermenue tiere sprachen` |
| Tiere, Tricks, Futter, Kostüme im Shop | `tiere tierform laden neu` |
| Kleine Bilder in Menüs, Packungen | `bilder markt sprachen` |
| Umgebung rings um die Orte (`umfeld.js`) | `umfeld speicher aussehen` |
| Töne-Seite der Verwaltung, eigene Töne | `eigenetoene admin` |
| Töne | `toene` (`node tests/toene.mjs --liste` zeigt Lautstärke und Tonhöhe) |
| Start als Store-App (`?app=quest`), Manifest, Symbole, `lib/` | `storestart vr start` |
| Texte | `sprachen` |
| Echtes Geld, gesperrte Orte (`kauf.js`) | `geld geldbrille karte moebel admin` |
| Admin, Server | `admin server` |

Manchmal wackelig (Zufall oder langsamer Rechner): Torwart in `brillenspiele`, Armschwung in `vr`/`figur`. Einmal wiederholen, bevor man sucht.

## Dateien

| Datei | Inhalt |
| --- | --- |
| `index.html` | Das ganze Spiel, etwa 2600 sehr lange Zeilen. Abschnitte sind mit nummerierten Kommentaren markiert, Übersicht im README |
| `sprachen.js` | Alle Texte: `deutsch\|englisch\|türkisch\|spanisch\|arabisch` |
| `aufgaben.js` | Aufgaben der Hauptfiguren |
| `bahnen.js` | Rutschen, Bob- und Rodelbahn: Verlauf, Form, Fahrgefühl |
| `winter.js` | Winterspiele: Flug, Schlittschuh, Curling als reine Rechnung, Wertung |
| `figuren.js` | Zeichenstil der Figuren: Material (`FIGMAT`), Kopfform, Gesichter (`gesicht`, `GES`), alle Frisuren (`FRISUR`) |
| `tiere.js`, `tiere-fein.js`, `tiere-klein.js` | Tiere im gezeichneten Stil: Rumpf und Kopf aus fertigen Netzen (PC fein, Handy und Quest klein). Formen in `werkzeug/tiere/` (`arten.js`, Größen in `groesse.json`), danach `node werkzeug/tiere/backen.mjs [Art]`. Die gebackenen Dateien nie lesen oder von Hand ändern |
| `markt.js` | Supermarkt: Waren mit Packungen (`PACK`), Regale, Kisten, Kühlwand, Kasse, Schilder, Räume (`RAUM`) |
| `tierhandel.js` | Tierladen: Gehege, Käfige, Volieren, Aquarien (`s.k` = Tierart), Futter- und Spielzeugregale, Räume. Nutzt die Regale aus `markt.js` |
| `moebel.js`, `symbol/paket-….jpg` | Möbelpakete Boho, Neon, Landhaus, Samt und Gold (`bo_ ne_ la_ ro_`): je Paket Möbel für alle Zimmer, `PAKET` mit Plätzen, Wand und Boden, dazu Prospektregal. `wie` am Möbel nennt das gewöhnliche Möbel, von dem es Verhalten, Ton und Wackeln erbt. Nach Änderungen Bilder neu: `ECHT=1 node werkzeug/paketbild.mjs` |
| `textur.js` | Gemalte Texturen für Möbel (`TEXTUR`: Name, Teil, Währung, Preis, Kachelgröße). `beziehen()` in `index.html` löst Flächen und Holz nach der Farbe aus dem Netz, `s.mu` ist das Muster, `s.ho` das Holz oder eine Holzfarbe |
| `polizei.js` | Polizeistation: Fahrzeuge, Möbel, Kleinteile (`KLEIN`), sechs Räume (`RAUM`). Gemalte Flächen über `mal` (jedes Bild nur einmal) |
| `gastro.js` | Restaurant und Strandcafé: große Säle aus mehreren Zimmern, Möbel, Wände, Glasdach, Empore. Schalter an `RT`: `eigen`, `offen`, `hoch`, `treppe`, `luft`, `z1`, `block` (oben in der Datei erklärt) |
| `haeuser.js` | Hügelstadt: Plätze (`PLATZ`), Häuser mit Wahrzeichen, Altstadt, Gelände, Straße. Eingebaut in `huegelBauen`. `KARTEN` hält je Stadt Plätze, Häuser, Farben und Bäume |
| `umfeld.js` | Umgebung jedes Ortes: Häuserreihen der Landkarte auf Stufen, im Bogen um den Ort (`REIHEN`, `HANG`), Häuser mit Dachfiguren (`GROSS`), Bäume, Palmen, Schneeberge. Handy und Quest weniger (`klein`) |
| `ziel.js` | Was der Strahl in der Brille trifft: Punkt an der Spitze, Leuchten und Rand. Zeichnet vorhandene Netze noch einmal, kopiert nichts |
| `kauf.js` | Käufe mit echtem Geld: Produkte, Laden der App (Digital Goods API), Besitz, Probe auf dem eigenen Gerät |
| `tonwahl.js`, `eigene-toene.json` | Eigene Töne aus der Verwaltung: Datei oder Aufnahme, Lautstärke, stumm. Die JSON gilt für alle Spieler, die Auswahl auf dem Gerät liegt in IndexedDB |
| `festung.js` | Schneefestung: Burg (`bau`), Eisgang, Burghof, Eisrutsche und die Rechnung der Schneeballschlacht (`schlachtSchritt`) |
| `bucht.js` | Sonnenbucht: Gegenstände (`dinge`), Räume (`zimmer`), Orte (`orte`), Buchten am Strand |
| `toene.js` | Alle Klänge, gerechnet statt aufgenommen: Material (`woraus`), Benutzung (`BENUTZT`), Regen |
| `umgebung.js`, `umgebung/` | Ortsgeräusche: Mischung je Ort (`ORTSKLANG`), einzelne Geräusche dazwischen (`EINWURF`), Aufnahmen (CC0) mit Herkunft in `umgebung/LIES_MICH.md` |
| `tierlaute.js`, `tierlaute/` | Echte Tierstimmen (CC0), Herkunft in `tierlaute/LIES_MICH.md`. Nach Änderungen `node werkzeug/tierlaute.mjs` |
| `online.js` | Einstellungen, Codes, Events, optional Supabase |
| `lib/` | Three.js und Schriften, eigene Kopien. Nichts von fremden Servern laden, so steht es in `datenschutz.html`. Neue Three.js-Zusätze dorthin kopieren |
| `manifest.webmanifest`, `symbol/`, `datenschutz.html`, `store/` | Für die Stores: App-Angaben, Symbole, Datenschutz, Bau der Pakete. Paketname `io.github.oeka22.klitzeklein` nie ändern, Signaturschlüssel nie ins Repository |
| `config.json` | Einstellungen und Events für alle Spieler |
| `admin.html` | Verwaltung, siebenmal schnell auf den Schriftzug tippen |

`index.html` nie ganz lesen (rund 600 KB). Mit `grep -n` suchen und Zeilen gezielt und gekürzt ausgeben (`sed -n '100,110p' index.html | cut -c1-800`). Änderungen als genaue Textersetzung, vorher prüfen, dass die Stelle nur einmal vorkommt.

## Regeln im Code

- Die Welt ist `W` (JSON). Änderungen nur über `dispatch(op, join)` mit `add del put set look world room stern muenze pflege`. `'still'` als zweites Argument heißt: kein Rückgängig-Schritt. Darauf baut der spätere Multiplayer auf
- Spielstände liegen beim Spieler im Browser und müssen weiter funktionieren. Neues Format: Umzug in `ordnung()` ergänzen und `W.m` erhöhen (jetzt 13, `tests/laden.mjs` und `tests/neu.mjs` prüfen die Zahl). Die Speicherschlüssel heißen weiter `klitzeklein-…`, nicht umbenennen
- Alles steht in einem gemeinsamen Namensraum mit kurzen Namen: neue Namen kollidieren leicht (auch Bewohner: Namen aus `ALTPUPPEN` sind gesperrt), und `const` weiter unten ist beim Start noch nicht da. Deshalb immer `npm run syntax` und einmal laden
- Jeder sichtbare Text auf Deutsch im Code und mit allen fünf Sprachen in `sprachen.js`. `tests/sprachen.mjs` findet fehlende
- Neuer Gegenstand: `def(...)`, dazu ein Eintrag in `STOFF` (wackelt, schwappt, leuchtet, klappert …), sonst gilt er als fest. Neues Zimmer: Eintrag in `RT` und Name in `arten`. Neuer Ort: `P` und Karte
- Kleine Bilder in Menüs (`portraet`) entstehen immer aus dem echten Gegenstand, `passBild` füllt die Kachel. Tiere auf Packungen, Zeitschriften und Wandbildern kommen aus `tierKoepfe`. Nie eigene Zeichnungen von Dingen anlegen, die es im Spiel gibt
- Zwischenspeicher für Bilder und Formen (`musterKey`, `pKey`) müssen alles enthalten, was das Aussehen ändert
- Figuren baut `PUPPE(it)` (Körper, Kleidung) mit Kopf, Gesicht und Haar aus `figuren.js`: eigene Maße je Alter in `PFORM` (Beine H, Rumpf B, Kopf R), `formVon(look)` gibt Hüfte, Schulter, Augenhöhe und Sitzhöhe in Spielgröße. Zwei harte Farbtöne, Umriss als zweite Hülle im selben Netz (`G.mesh()`), ein Zeichenaufruf je Teil. Neue Frisur in `FRISUR` und `HAIR`, neues Oberteil in `bau` und `TOP`, Schuhe in `SCHUH` und `SCHUHE`, Socken in `SOCKH` und `SOCKEN`. Verzierungen in alter Machart (`KOST.d`) biegt `biege()` auf den Körper. Kopf immer in Radius .3 gebaut, damit Hüte passen, Feinabstimmung in `KOPFG`, bedeckende Hüte auch in `HUTDICHT` (drückt das Haar flach). Handy und Brille bekommen weniger Punkte (`klein`)
- Kostüme: `KOST` (Aussehen), `Kz` (Kopfteile), `KOSTORT` (Verstecke). Ein Kostüm liegt als `look.an` über der eigenen Kleidung, nie `look` selbst überschreiben. Neues Kopfteil auch in `STOFF`
- Zwei Aussehen: `ECHT` (Vorgabe) mit Fotos aus `texturen/` und Comic (`localStorage klitzeklein-aussehen`, `?echt`, `?comic`). Jedes Teil bekommt beim Bauen eine Oberfläche: `ART` gibt den Zusammenhang vor, die Farbe entscheidet (`artVon`), Ausnahme mit `{art:0}`. Neue Gegenstände im Echt-Modus ansehen. `ABEND` und `skyM.uniforms.n` steuern Sonnenuntergang und Nacht. Tests laufen im Comic-Aussehen, mit `ECHT=1` im echten
- `ray` ist gemeinsam benutzt: `near` nicht verändern, sonst fallen Figuren durch Böden
- Bildgröße kommt von `size()` aus dem Bild selbst, nicht aus `innerWidth`. Blickwinkel im Querformat über `blickW()`. Minispiele passen sich über `spiel.blick()` an
- Menüs liegen seitlich: `SB` ist ihre Breite, `BW()` die freie Bildbreite links davon. Kamerarechnungen mit `BW()` statt `W2`, Klickpunkte weiter mit `W2`. Der Rest des Bildes wird mit `setViewOffset` rechts angehängt (`projektion`)
- Bahnen: Verlauf in `BAHN` (bahnen.js), gebaut von `bahnBau`, Aussuchen und Fahrstuhl in `bahnSpiel` im echten Ort (`s.S===S`, deshalb räumt `spAus` dort nichts weg). Gefahren wird auf der langen, breiten Strecke `KURS` in eigener Landschaft (`bahnWelt`). Fahrstühle in `LIFT`. Zwischen zwei Lagen mindestens 0,8 Abstand lassen, nichts darf in eine Fahrbahn ragen (der Test prüft das)
- Weite Landschaften (`spWelt`, `weltRand`): In der Brille gilt die Sichtweite (`cam.far`) in echten Metern, mal `rig.scale`. Sie muss bis zum Himmel reichen, sonst klafft ein Loch
- Punktwolken (`T.Points`: Konfetti, Schnee, Glühwürmchen) immer mit `punkte(o)` anmelden, Größe in `userData.g`. Ihre Größe zählt in der Brille in echten Metern, ohne Umrechnung werden sie dort riesig und verdecken alles
- Kartenbilder der Karten-Auswahl in der Brille liegen fertig in `symbol/karte-….jpg`. Nach Änderungen an einer Landkarte neu machen: `ECHT=1 node werkzeug/kartenbild.mjs`
- `cam.near` zählt in der Brille in echten Metern und wird in `step` bei jedem Bild festgehalten. Die echte Brille braucht beim Start lange, dabei stellte `sichtfeld` die Nahgrenze auf mehrere Meter und die ganze Welt vor dem Spieler war weg (31.12.)
- In der Brille stellt `xrStart` die Welt erst auf, wenn die Kopfhöhe bekannt und ruhig ist, `xrWacht` stellt sie neu auf, wenn die Höhe springt oder sie über Augenhöhe hängt. Nie direkt nach dem Start der Sitzung `placeRig()` rufen
- Tragen: Plätze `hand` (rechts) und `hand2` (links), Haltung nach Größe in `griff()` (Puppe) und `handZeig()` (Figurensicht, Brille). `ROLLT` nennt, was man schiebt oder am Band zieht (`schubAn`, `schubTick`)
- Dinge entstehen und landen dort, wo der Spieler hinschaut (`sichtOrt()`, `herholen()`), nicht irgendwo im Ort
- Speicher: Nur der aktuelle Ort behält seine Formen (am PC auch der letzte), sonst schließt der Browser auf dem iPhone die Seite. `aufraeumen()` in `goPlace` lässt alles andere schlafen (`schlafen`, `wecken`, `LEER`) und gibt Wände, Umland und Landkarten frei. Was man je Ort baut, muss dort auch wieder freigegeben werden. Wer die Netze eines Dings aus einem anderen Ort braucht, weckt es vorher
- Zeichenaufwand klein halten: zu Hause etwa 410 Zeichenaufrufe am PC, 240 auf der Quest

## Testhilfen

`window.KK` gibt Tests Zugriff auf das Spiel. `KKRUHE` hält Bewohner und Wetter an, `KKAUTO` lässt die Autofahrt auch im Test zu. `tests/browser.mjs` startet Server, Browser und auf Wunsch eine simulierte Quest 3 (IWER). `KK.loadWorld()` allein baut die Figuren nicht neu auf.

## Feste Entscheidungen des Nutzers

- Umräumen und Einrichten nur auf eigenen Grundstücken. Andere Orte sind fest, dort bewegt man nur Gebrauchsgegenstände, und Fremdes bleibt dort
- Nur eigene Figuren steuern, höchstens drei. Bewohner spricht man an, man schlüpft nicht in sie hinein
- Gefundene Kostüme kann man nur tauschen, nie in den Kleiderschrank mitnehmen. Eigene sind gekauft oder geschenkt
- Statisten: höchstens zehn, nicht spielbar, überall aufstellbar, bewegen sich nur ganz leicht
- Berufe immer nur als Aushilfe, und nur in der passenden Berufskleidung. Die muss man erst finden (Spind im selben Ort) oder im eigenen Schrank haben. Neue Rolle: Eintrag in `JOBS`, Kostüm gleichen Namens in `KOST` und ein Versteck in `KOSTORT`, `tests/rollen.mjs` prüft das
- Jeder Kauf fragt vorher nach (`kaufFrage`), auch in der Brille. Neue Käufe nur darüber, `tests/kaufen.mjs` sucht Abbuchungen ohne Nachfrage
- Kostüme zum Behalten kosten mindestens 150 Münzen
- Alle Preise und Regeln gehören ins Admin-Menü: Eintrag in `FELDER` (online.js), übernommen in `anwenden()`
- Tafel und Staffelei: wirklich malen (`malSpiel`), Herauszoomen zeigt das Bild. Es liegt als `s.bild` am Ding
- Kellnern ist ein Merkspiel: Bestellung fünf Sekunden zu sehen, dann erst die Auswahl. Stimmt etwas nicht, bleibt das Richtige stehen und die Bestellung ist kurz noch einmal zu sehen. Punkt, sobald am Ende alles stimmt (höchstens `merkErlaubt` Fehler)
- Merkspiele, Auswahl (31.12.): Servieren ist ein grüner Haken allein unten (`.servier`), nie zwischen den Speisen. Bilder auf der Tafel nur über `tafBild` zeichnen, ein frisches `img` ist beim Zeichnen noch leer. In Spielen darf `portraet` auch in der Brille rechnen
- Arzt ist ein Merkspiel, Richtiges zählt in jeder Reihenfolge und nie als Fehler (31.12., streng nur mit `arztFolge` im Admin-Menü): Behandlungsplan fünf Sekunden zu sehen, dann aus dem Kopf. Nach zwei Fehlern kurz noch einmal
- Menü in festen Gruppen (31.12. gewünscht, vorher wirkte es zusammengewürfelt): Orte | Figur, Tiere, Freunde | Haus, Kiste | Shop | Mehr (`TABS`, `TABG`). Shop und Mehr haben Reiter (`sTab`, `mTab`), Orte sind sortiert (`ORTG`). Neues immer in die passende Gruppe, nichts doppelt. In der Brille (`drawPanel`): oben Ort, Sterne und feste Knöpfe, links die Bereiche, rechts der Inhalt. Ganze Sätze sind kleine Hinweise, keine Überschriften (`hinweis`). Der Test `menue` prüft Überdeckungen
- Das Menü unten ist eingeklappt (`#menue`, `menuAuf()`, Admin: `menuZu`, `menuSek`) und erscheint nur bei Bedarf. Tests öffnen es vorher mit `#menue`
- Beim Gestalten einer Figur zählt das eigene Gesicht, nie das eingestellte Gefühl (`ohneGefuehl`), sonst sehen alle Gesichter und Münder gleich aus
- Offene Menüs verdecken das Bild nicht und schieben es nicht hoch: quer und am PC rechte Spalte, hochkant schmaler Streifen rechts
- Brille (31.12. nach dem ersten Test auf der echten Quest gewünscht): Karte und Puppenhaus immer gerade von vorn, Auge auf halber Höhe, dreht sich nie, geht nie über das Haus hinaus (`vrA`, `vrRig`, `vrMass`), Zimmer antippen fährt davor (`vrZ`). Rundum umsehen nur in der Figurensicht, dort Augenhöhe wie ein Erwachsener für alle (`xrAuge`). Knopfleiste (`leiste`: Zurück, Brille an/aus, Menü) und Menütafel hängen fest im Blickfeld (`hudOrt`), nie irgendwo im Raum. Die drei Knöpfe stehen dauerhaft links untereinander, nie unten (31.12., Abstand im Admin-Menü: `knopfW`), in Spielen sind sie ganz weg. Von der Karte führt „Zurück“ zur Karten-Auswahl mit Schriftzug (`xrTitel`)
- Brille, Ablegen: Kleines bleibt nach dem Loslassen in der Hand, Y (links) und B (rechts) legen ab und lassen den Wagen los (`tasteAb`), X (links) und A (rechts) packen in den Rucksack (`tasteEin`), ein breites Schild am Ding zeigt Taste und Symbol der Aktion nebeneinander, A mit Rucksack, B mit Ablegen (`schildZeig`, `tastBild`, 31.12.). Bei Handerkennung tippt man das Schild an, dort legt Loslassen ab
- Brille ohne Textfenster (31.12. abends, Kinder lesen nicht so viel): Meldungen nur als kurzes Symbol (`zei`, Zuordnung in `ZEIV`), nie über etwas, das man gerade selbst getan hat. Symbole ohne Wort, das Wort erscheint beim Hinzeigen. Aufträge zeigen Bilder (`aufBilder`), Knöpfe sind Symbole (`BSYM`). Text gibt es nur mit `vrText` im Admin-Menü. Neue Meldung: prüfen, ob sie in der Brille ein Symbol braucht
- Niemand spricht den Spieler von selbst an, Aufträge nur beim Antippen einer Figur (`fragen` im Admin-Menü, Vorgabe aus)
- Das Menü geht in der Brille nur mit dem Knopf links auf, beim Ortswechsel und mit B oder Y zu. Beim Betreten eines Ortes von der Karte zwei große Symbole: Puppenhaus (X) oder Brille (A), `eintritt()`
- Tasten in der Brille: Zeigefinger wählt und greift. A und X: bestätigen, Getragenes einpacken, sonst benutzen, worauf man zeigt (`tasteA`). B und Y: schließen, ablegen, sonst ein Schritt zurück (`tasteB`). Stick drücken wechselt Puppenhaus und Brille. In Spielen (`spTasten`): A und X wie Zeigefinger oder `s.taste('a')`, B und Y kurz `s.taste('b')`, lang gedrückt beendet das Spiel. Zeigefinger und Griff drückt man oft zusammen: Auf Tafeln zählt nur der Zeigefinger, einmal je `doppelMs`
- Brille: Nie das echte Zimmer durchscheinen lassen, immer `immersive-vr`. Hinter dem Spieler steht auch eine Stadt (`rueckseite`, nur beim Umdrehen gezeichnet)
- Brille, Abstände: Karte zwischen nah und weit (`karteFern`), Puppenhaus etwas weiter weg und etwas unter Augenhöhe (`hausFern`, `raumFern`, `hausTief`), Zimmerwechsel mit Blende statt Fahrt (`vrBlende`)
- Tier streicheln in der Brille: Futter, Ball und Bürste schweben mit Anzahl neben dem Tier, man greift sie und bringt sie hin (`s.dg`). Auf der Tafel nur Kunststücke, dazu A, B, X, Y
- „Selbst anziehen“ zieht sofort an, ohne Umkleide (`sofortAn`). In der Umkleide steht nie eine Tafel vor der Figur, Antippen zieht an, A und X blättern durch
- Brille, Sichtfeld (31.12.): Alles, was man öffnet, steht genau vor einem und mit Abstand zum Rand des Blickfelds, sonst bekommt man Kopfschmerzen (`hudOrt`, `xbOrt`, `spKomfort`). Der Test `brillensicht` prüft beides
- Um jeden Ort steht die Stadt der Karte, nie leere Wiese (31.12.). Sonnenbucht mit Küstenhäusern und Palmen, Schneetal verschneit, der Wald bleibt Wald
- Jeder neue Klang braucht einen Namen in `TONGRUPPEN` (admin.html), der Test `eigenetoene` prüft das
- Berührte Sterne fliegen vor die Augen, mit Ring, „+1“, Ton und Vibration (`spFang`)
- Figuren sprechen mit zwei leisen Holztönen (`stimmeVon`, `reden_…`). Nie gerechnete Silben oder Gebrabbel, das klang beängstigend (31.12.)
- Einkaufen: Ware in der Hand oder im Wagen zählt an der Kasse (`imKorb`). In den Wagen geht nur, wenn man ihn gerade schiebt (`schiebWagen`), in jeder Ansicht
- Brille: Greifen und Ziehen mit dem Zeigefinger-Knopf. Halten greift Dinge oder die Luft und zieht vorwärts, Schwung wirft. Springen durch Antippen ist aus (Admin-Menü, Gruppe Brille)
- Wasserpark im Schwimmbad (drei verschlungene Rutschen mit je drei Kreisen, eine Steilrutsche), Bobbahn als eigener Ort in Schneetal, Rodelbahn am Winterplatz nur mit Schlitten am Band. In der Brille fährt man wirklich selbst. Nach oben geht es mit gläsernen Fahrstühlen. Im Ort schmal, im Spiel breit: Blau dreifach, Rosa und Bob doppelt, Gelb und Steil schmal mit Sprüngen. Rodeln ist ein offener Hang mit Slalom, Hütchen und Schanzen. Jede Fahrt mindestens zehn Sekunden, Sterne einsammeln
- Schneetal soll voll und winterlich sein (`winterKarte`: See, Iglus, Skihang, Loipe). Winterspiele haben eigene Orte: `skisprung`, `eisstadion`, `curlinghalle`, die Tafel steht im Burghof der Schneefestung (Ort heißt im Code weiter `spiele`). Bauten in `WINTERBAU`
- Schneefestung (29.12. gewählt, ersetzt den Bereich „Winterspiele“): große Burg aus Schnee und Eis mit Gängen, Turm, Rutsche. Der Knopf vor Ort startet die Schneeballschlacht (`schneeSpiel`, Bestwert je Figur in `W.schnee`), die Tafel die Winterspiele. Skiverleih, Bestenliste und alle Spiele bleiben
- Winterspiele im Schneetal (nicht „Olympia“, keine Ringe): Skispringen immer mindestens zehn Sekunden in der Luft, Schwung am Anlauf und ausgebreitete Arme bringen Weite. Eislauf im Takt, Curling mit Gefühl. Bestwerte je Figur in `W.wspiele`, auch Bob und Rodeln zählen, Tafel vor Ort
- Gondelbahn im Schneetal, zwei Gondeln von Ecke zu Ecke (`gondeltal`, `gondelberg`). Die Fahrt geht über die echte Landkarte (`karten.schneetal` wird dafür umgehängt und vergrößert). Geheimnis: Farben an der Station merken (Schneemann, Laternen), zwei Hebel ziehen, Farbtafel lösen, Geschenk. Danach neue Farben, großes Geschenk nur einmal je Zeitraum
- In beiden Händen tragen. Dinge liegen neben der Hand, nie darin. Einkaufswagen und Rollstuhl schiebt man, den Schlitten zieht man am Band
- Aktionen stehen als Symbole direkt am ausgewählten Gegenstand, kein Menü unten. Ein flacher, leicht durchsichtiger Bogen in der Farbe des Kreises mit Pfeilspitzen an beiden Enden (29.12. gewählt) dreht den Gegenstand: linke oder rechte Hälfte tippen, halten oder ziehen (`drehAn`, `drehZug`, `drehAus`). Verschoben wird nur durch Ziehen am Gegenstand selbst. Einpacken gibt es nur für Gegenstände, nie für Figuren. „Weg“ gibt es nur für Dinge und Statisten, eigene Figuren löscht man unter Figur, Figuren, mit Nachfrage. Eigene Figuren haben dafür „Rucksack“ (`rucksackAuf`), der Nutzer sucht ihn dort. In der Brille schweben dieselben Symbole (`radOrt`, `radXR`). Neue Aktion: Symbol in `AKT`
- Bitty-Haus neben dem Zuhause (`bittyhaus`): Regale für 100 Bittys, jeder hat seinen Platz. 13 feste Verstecke, die anderen verstecken sich täglich neu (`bittyTag`)
- Tiere (29.12. gewählt, Stil D): gezeichnet mit Umriss, passend zu den Figuren, natürliche Körperformen. Kopf dreht sich um die Kopfmitte (`kopf`), das Material ist `FIGMAT`
- Eigenes Menü „Tiere“ (29.12. gewünscht, vorher suchte er sie vergeblich im Shop): holen, folgen, pflegen, umbenennen, einpacken, von jedem Ort und von der Karte aus (`meineTiere`, `tierHolen`, `tierFolgt`)
- Tierstimmen sind echte, ruhige Aufnahmen, nichts Übertriebenes oder Erschreckendes. Keine gerechneten Tiertöne
- Tiertricks kosten Vorrat: Futter, Bälle (`tierball`) und Bürsten (`tierbuerste`) gehen aus (`verbrauch()`), gekauft oder gefunden, nie gratis aus der Kiste. Streicheln zählt nur begrenzt
- Kostüme und ihre Kopfteile gibt es erst im Shop, wenn sie im Spiel gefunden wurden (`W.kfund`, `kostFrei`)
- Supermarkt (29.12. gewählt, seit 31.12. auf zwei Stockwerken: unten Obst, Kasse, Kühlung, oben Lebensmittel, Süßes und Schreibwaren, Haushalt): volle Regale mit Preisschildern. Die Auslage ist nur Bild (wenige Netze je Regal), ein echtes Ding entsteht erst beim Antippen oder Greifen (`D[t].fach`, `ausFach`) und geht ungekauft von selbst zurück. Neue Ware: `PACK` in markt.js, Fach im Regal, Preis in `FELDER`, Name in `sprachen.js`. Seitenwände, Ständer (Süßes, Postkarten, Zeitschriften, Blumen, Brot, Angebote) und fünf Kunden (`MARKTKUNDEN`, `s.kunde`: stehen fast still wie Statisten, zählen aber nicht zu den eigenen) auf Wunsch vom 29.12. Neues Möbel auch in `MOEBEL` und `RAUM`, bei großer Mitte in `MITTIG`. Rechts neben der Kasse frei lassen, sonst kommt Frau Aydin nicht heraus (`welt`), und eine Pflanze muss im Laden stehen (`aufgaben`). Keine echten Marken
- Geschäfte künftig auf zwei Stockwerken statt alles auf einer Ebene, die Treppenräume sind Verkaufsraum (29.12. gewünscht, zuerst Tierladen). Zimmer mit Treppe: `stiege:1` in `RT`, unten und oben in derselben Spalte (`istFlur`). Unter die Treppe passen niedrige Regale, Treppenfuß rechts und Treppenende links frei lassen
- Aufgaben müssen immer lösbar sein: Gesuchtes nur dort verstecken, wo man es von vorn sieht (`vonVorn`), Verschwundenes kommt wieder (`auftragHeil`), „Tipp“ zeigt das Zimmer (`suchTipp`), nach `suchSek` funkelt es von selbst
- Bei jedem Umbau bleiben alle bisherigen Funktionen erhalten (29.12.): vorher und nachher vergleichen, was man dort benutzen, übernehmen und finden kann, und in `tests/gastro.mjs` (Liste `SOLL`) festhalten
- Echtes Geld (1.1.2027, Preisliste vom Nutzer): `kauf.js`. Gratis sind Zuhause, Supermarkt, Kaufhaus, Tierladen, Polizei, Fußballplatz, Strand, Winterplatz, der Garten kostet Sterne. Produktkennungen nie ändern, sie stehen im Store. Ausgeschaltet (`kauf.an` fehlt in `config.json`) ist alles offen. Erst einschalten, wenn der Kauf in der App geprüft ist, vorher dem Store-Thread Bescheid geben (Datenschutzseite). Probekauf nur auf dem eigenen Gerät: `kaufTest()`, in der Brille siebenmal auf den Schriftzug der Karten-Auswahl (die Store-App ist eine reine Brillen-App, nach „Brille beenden“ gibt es dort vermutlich kein Fenster). Neuer Ort: entscheiden, ob er zu einem Paket gehört (`PRODUKTE`). Ob ein Ort betreten werden darf, sagt `offenDa(k)`, das Kauffenster öffnet `geldTor(k)`. Preise nie selbst hinschreiben, sie kommen aus dem Laden (`plan` gilt nur für die Probe)
- Figuren überschneiden sich nie und gehen nie durch andere hindurch (2.1.2027): Abschnitt „Figuren halten Abstand“ in `index.html` (`ausweichen`, `platzMachen`, `entzerren`, `freiPlatz`), auf Treppen immer nur einer. Sitzplätze nebeneinander mindestens 0,69 auseinander, `abstand` prüft alles
- Merkspiele in der Brille: einen Meter weiter weg als früher (`merkFern`), die Tafel bleibt nah
- Ausnahme von „ohne Text“: Fehlt die Berufskleidung, steht kurz „Kostüm finden“ neben dem Symbol (2.1.2027)
- Gefundene Sterne sind groß und wirken wie auf den Rutschen (`sternNehmen`, `spFang(weltF,…)`), Sterne und Münzen stehen in der Brille dauerhaft über den drei Knöpfen (`standB`, 1.1.2027)
- Brille: Jeden Raum betritt man an der vorderen Wand, Blick hinein (`vornRein`). Wer beim Laufen zur Seite schaut, wird sanft in diese Richtung gedreht (`blickDrehen`, `blickDreh` im Admin-Menü). An Tafel und Staffelei steht man 1,8 Meter entfernt und malt mit dem Strahl (`malFern`)
- Verwaltung: „Für alle speichern“ schreibt `config.json` und `eigene-toene.json` direkt ins Repository (`fuerAlle` in admin.html). Der GitHub-Schlüssel liegt nur im Browser des Besitzers (`klitzeklein-github`), nie im Code oder in `config.json`. Deshalb vor Änderungen an diesen Dateien immer erst `git pull`
- Die Dachfiguren der Landkarte stehen auch auf den großen Häusern (`motivBau`, `HS.dachfigur`, 29.12.)
- Nach einem Spiel landet man dort, wo man es gestartet hat (`spHer`)
- Polizeistation (31.12. gewünscht, Vorbild Spielwelten wie Toca Boca, nichts nachgebaut): unten Wache, Empfang mit Treppe, Garage mit Hundestaffel, oben Zellen, Leitstelle, Spurenlabor. Voll eingerichtet, freundlich, nie bedrohlich. Türen (Tiefe 0,65 bis 1,75) und Treppenenden frei lassen, der Test `polizei` prüft alle Wege
- Tierladen (29.12. gewünscht): sechs Abteilungen auf zwei Stockwerken, so voll wie der Supermarkt. Jede Tierart hat ein Gehege mit Preisschild und wird dort mit Sternen gekauft (`kaufen`), jedes Tier nur einmal. Das Tier im Gehege ist nur Bild, das gekaufte folgt gleich. Bei Rana gelandete Tiere holt man am selben Gehege zurück. Kratzbäume und Vogelkäfige stehen als Musterstücke da (`s.verkauf`), gekauft (`musterKaufen`) kommt ein eigenes Stück in den Rucksack. Der Vogel im Käfig ist kein Tier und kann nie heraus. Alle Packungen mit gleichem `futter` zählen als Vorrat, `alle` passt für jedes Tier. Rechts neben der Kasse frei lassen
- Möbelpakete (31.12. gewählt, alle vier): zu kaufen nur im Kaufhaus, dort stehen sie als Prospekte im Regal, die man öffnet, durchblättert und dann kauft (`prospektSeiten`, `W.pakete`). Gekaufte Möbel gibt es unbegrenzt, in der Kiste unter „Themen“
- Texturen (31.12.): jedes ausgewählte Möbel kann ein Muster und anderes Holz bekommen, gekauft im Shop oder direkt beim Färben, manche für Münzen, manche für Sterne (`W.tex`). Das Bild in der Auswahl zeigt immer genau dieses Möbel
- Dekorieren (31.12.): „Haus“, „Motto“ richtet ein ganzes Zimmer mit einem Tipp ein (`einrichten`), alte Möbel kommen in den Rucksack, alles in einem Zug rückgängig. Paketstücke für Wand, Fenster und Decke hängen sich beim Loslassen selbst auf (`haengt`, `haengen`). Vorhangfarbe (`vh`) und Wanddeko (`ohne`) je Zimmer. Einrichtungswünsche der Freunde (`WOHN`, `W.wohn`) geben Sterne, je Zeitraum begrenzt
- Restaurant (29.12. gewählt): gemütliche Pizzeria, Ziegel, Bogenfenster, offene Küche mit langer Theke, Decke 4,3 hoch. Strandcafé: Pflanzencafé mit Glasdach, Glaswand zum Meer, Treppe und Empore über der Theke. Beide sind je ein Saal ohne Zwischenwand (`saal()`, `imSaal()`), die Kamera zeigt ihn ganz. Höhe eines Hauses immer über `hausH(k)`, nie `(maxF+1)*FH`. Vor der Treppe und hinter der Theke Platz lassen (`gastro` prüft die Wege)
- Brille, Drehen (31.12.): Der rechte Stick dreht den Spieler in jeder Ansicht, in Schritten oder fließend (`drehStick`, Admin: `drehGrad`, `drehFluss`)
- Personen antworten in der Brille mit lesbarem Text, dazu Annehmen und Ablehnen als Symbol mit Wort (`blaseXR`). Alles andere bleibt ohne Text
- Rand und Punkt des Strahls gelten auch auf allen Menüs und Tafeln (`zielKnopf`, 31.12.: „hat die Bedienung enorm verbessert“). Neue Tafel: dort ebenfalls anschließen
- Brille: Alles, was der Strahl trifft und was man auswählen kann, leuchtet mit Rand, dazu ein Punkt an der Spitze (31.12. gewünscht). Auf der Karte das ganze Gebäude (`l.tl`: sein Abschnitt im großen Netz), im Puppenhaus das Zimmer, im Laden das Regalfach. Hervorgehoben wird immer genau das, was der Zeigefinger auch auslöst (`zielVon`, `zielTafel`), in Spielen über `s.zielt(h)`. Neues Spiel mit Dingen zum Greifen: `s.zielt` setzen. Stärke und Punkt im Admin-Menü (`zielRand`, `zielPunkt`)
- Kein Markierungskreis an Dingen, die man nicht bewegen kann (`fest`)
- Wer auf einem Gegenstand sitzt, verschwindet nie mit ihm (`absteigen`)
- Friseur ist ein Merkspiel wie Kellnern und Arzt, Wunschfrisur vier Sekunden zu sehen. Merkzeiten kurz halten, alle im Admin-Menü (`merkSek`, `arztSek`, `friseurSek`, `merkNoch`)
- Nichts soll babyhaft wirken, auch wegen der Altersregeln von Meta (unter 10 nicht erlaubt)
- Töne: angenehm und passend zum Material, nichts Piepsiges, kein Klickton beim Bedienen. Regen rieselt leise. Neues Ding: Eintrag in `STOFFE` oder `BENUTZT` (toene.js)
- Sterne auf Rutschen und Bobbahn hängen links und rechts, man greift danach (Hand, Maus, Finger). Ab und zu fliegt ein Vogel vorbei, Berühren gibt drei echte Sterne (`vogelAn`)
- Knöpfe in laufenden Spielen nur über `werk()` setzen, sonst werden sie mitten im Klick neu gebaut
- Keine Hintergrundmusik (29.12.): Jeder Ort hat leise, echte, typische Geräusche, Lautstärke im Admin-Menü (`umLaut`). Neuer Ort: Eintrag in `ORTSKLANG`
- Knöpfe „Nach Hause“, „Ortsgeräusche“ und „Töne“ sind immer zu sehen, oben neben dem Ortsnamen, auch in Spielen (`#dauer`, `nachHause()`), in der Brille oben auf der Menütafel. Automatisches Vorlesen ist aus, bis man es selbst einschaltet
- Nur Sterne und Münzen, keine Erfahrungspunkte. Kleine Spiele zahlen je Zeitraum nur begrenzt (`lohnZahlen`), spielen geht immer
- Jungen und Mädchen gleich gut bedienen: Figurtyp, Frisuren, Kleidung, Startfiguren je zur Hälfte
- Jedes tragbare Ding verhält sich wie sein Material. Mützen, Hüte, Speisen und alles Feste sind starr (`STOFF` mit `[0,0,0,0]`), nachgeben dürfen nur weiche Dinge, Papier, Ballons und Flüssigkeit im Glas. Sterne funkeln nur an Pokal und Krone
- Versteckt werden Bittys (Fantasiewesen), keine Puppen
- Das Spiel heißt LiyaVille (30.12. gewählt, vorher Itty Bitty World). Schriftzug: `symbol/logo.svg`. Webadresse, Repository, Paketname und Speicherschlüssel behalten den alten Projektnamen. Die Bittys heißen weiter Bittys
- Startsprache Englisch, Hauptfigur Liya
- Ansicht im Puppenhaus immer von vorn, ein Zimmer füllt das Bild
- Im Freien steht die Kamera am vorderen Rand auf Augenhöhe (`nahF`, `freiSicht`), Herauszoomen zeigt den ganzen Ort
- Dinge nicht zu leicht verschenken. Preise in Relation: aufwendige Kostüme, besondere Tiere und Grundstücke kosten deutlich mehr
- Hometown ist eine Hügelstadt: Häuserreihen auf Stufen, Straße als Schlange dazwischen, echte Bauformen in kräftigen Farben, wichtige Orte mit großem Wahrzeichen auf dem Dach, dazwischen schmale Altstadthäuser. Nichts Comichaftes. Neue Gebäude dicht dazwischen (`PLATZ`, `ALTSTADT` in haeuser.js)
- Sonnenbucht ist im selben Stil eine Küstenstadt: Straße am Meer, Balkonhäuser, Hotel oben, vorn großer, voller Strand. Strandclub, Café, Kletterpark und Hafen. Wahrzeichen für Plätze im Freien in `ZEICHEN`. An der Kletterwand klettert man von selbst zur Glocke (`klettern`), Dauer und Münzen im Admin-Menü. Im Strandclub gibt es Fruchtcocktails, keinen Alkohol
- Bewohner hinter einer überdachten Theke brauchen einen Weg heraus: am Gegenstand `flaeche` setzen, sonst sperrt das Dach den Platz
- Das Schloss kostet Münzen (`GMUENZ`), Aussehen in `stilBau`, kein Ausbau
- Hometown ist seit dem 1.1.2027 kleiner (Wunsch: „zu viel für einen Ort“): keine Schule, kein Park, kein Krankenhaus, kein zweites Haus, kein Barockhaus (`WEGORT`), keine vierte Reihe. Die Villa ist das Zuhause. Arztpraxis und Krankenhaus sind die Strandpraxis (`praxis`) in der Sonnenbucht. Nichts davon zurückbringen, neue Orte sparsam. `auf13()` zieht alte Stände um
- Figuren (28.12. gewählt): gezeichneter Anime-Stil nach drei Bildern des Nutzers, mit Umriss, zwei harten Farbtönen, großen glänzenden Augen, spitzen Haarsträhnen. Kopf mit breitem, weichem Kiefer, nie spitzes Kinn. Augen und Kopfform so lassen. Körper kurz (Fassung A), 16 Frisuren. Immer eigene Figuren, keine aus Animes nachbauen. Das alte Aussehen liegt im Zweig `archiv/altes-figurendesign`
- Aussehen: tagsüber fröhlich mit echten Oberflächen, abends Sonnenuntergang mit Palmen, nachts Neon. Nie gruselig: drinnen nachts immer warm und hell (`GEMUET`), draußen Glühwürmchen. Vor Änderungen am Stil erst Bilder vorschlagen
- Keine fremden Marken, Figuren oder Grafiken übernehmen
