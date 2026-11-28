// Artikel für das Kapitel «energie». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
export default {
  'strom-verstehen-volt-ampere-watt': {
    kurz: 'Volt ist der Druck, Ampere die Menge, Watt die Leistung. Mit diesen drei Wörtern kannst du ausrechnen, was dein Wasserrad schafft, wie lange die Batterie hält und welches Kabel du brauchst.',
    abschnitte: [
      {
        titel: 'Das Wasser-Bild',
        text: 'Stell dir Strom wie Wasser in einem Schlauch vor. Die Spannung in Volt (V) ist der Druck: wie hoch das Fass über dir steht. Die Stromstärke in Ampere (A) ist die Menge, die pro Sekunde durchfliesst. Die Leistung in Watt (W) ist, was am Ende das Mühlrad dreht: Druck mal Menge. Viel Druck mit wenig Wasser kann gleich viel leisten wie wenig Druck mit viel Wasser. Und ein dünner, langer Schlauch bremst: Das ist der Widerstand, bei Strom ein zu dünnes Kabel.',
      },
      {
        titel: 'Rechnen mit Watt und Wattstunden',
        punkte: [
          'Watt = Volt × Ampere. Eine Lampe, die an 12 Volt 0,5 Ampere zieht, braucht 6 Watt.',
          'Umgekehrt: Ampere = Watt ÷ Volt. Ein Gerät mit 60 Watt zieht an 12 Volt 5 Ampere. Diese Zahl brauchst du für Kabel und Sicherung.',
          'Wattstunden (Wh) = Watt × Stunden. Das ist die Energiemenge, also «wie viel im Fass ist». Eine 5-Watt-Lampe braucht in 4 Stunden 20 Wattstunden.',
          'Batterie: Amperestunden (Ah) × Volt = Wattstunden. Eine Autobatterie mit 60 Ah hat 60 × 12 = 720 Wh. Davon darfst du nur etwa die Hälfte brauchen, sonst geht sie kaputt: rund 350 Wh.',
          'Erzeuger: Ein Wasserrad, das Tag und Nacht 50 Watt in die Batterie bringt, liefert in 24 Stunden 1200 Wh. Dauernd wenig schlägt kurz viel.',
        ],
      },
      {
        titel: 'Was wie viel braucht',
        tabelle: {
          kopf: ['Gerät', 'Leistung', 'Typisch pro Tag'],
          zeilen: [
            ['LED-Lampe 12 V', '3 bis 5 W', '5 Std. = 15 bis 25 Wh'],
            ['Radio (nur Empfang)', '1 bis 3 W', '4 Std. = bis 12 Wh'],
            ['Handfunkgerät', 'Empfang 1 W, Senden 10 W', '10 bis 20 Wh'],
            ['Handy laden', '5 bis 10 W', '10 bis 15 Wh pro Ladung'],
            ['Laptop', '30 bis 60 W', '2 Std. = 60 bis 120 Wh'],
            ['Kleine 12-V-Pumpe', '20 bis 60 W', '30 Min. = 10 bis 30 Wh'],
            ['Kompressor-Kühlbox', '40 bis 50 W, läuft zeitweise', '300 bis 500 Wh'],
            ['Kochplatte, Wasserkocher', '1000 bis 2000 W', 'Vergiss es'],
          ],
        },
      },
      {
        titel: 'Gleichstrom und Wechselstrom',
        text: 'Bei Gleichstrom fliesst der Strom immer in dieselbe Richtung, von Plus nach Minus: So arbeiten Batterien. Bei Wechselstrom wechselt er dauernd die Richtung, im alten Netz 50-mal pro Sekunde: So kommt er aus den meisten Generatoren und so kam er mit 230 Volt aus der Steckdose. Eine Batterie kann nur Gleichstrom speichern, darum muss Wechselstrom zuerst durch einen Gleichrichter.',
      },
      {
        titel: 'Warum 12 Volt Gleichstrom',
        punkte: [
          'Ungefährlich beim Anfassen: 12 Volt drücken keinen spürbaren Strom durch trockene Haut. Gefährlich sind bei 12 Volt die Hitze und das Feuer bei Kurzschluss, nicht der Stromschlag.',
          'Speicherbar: Jede Auto- und Traktorbatterie hat 12 Volt.',
          'Material liegt herum: In jedem Auto, Wohnwagen, Lastwagen und Boot findest du Lampen, Schalter, Sicherungen, Kabel, Pumpen, Lüfter und Ladegeräte für 12 Volt.',
          'Einfach: Kein Wechselrichter, keine Regelung der Frequenz, nichts, was du nicht selbst flicken kannst.',
          'Der Preis: Bei wenig Volt braucht dieselbe Leistung viel Ampere, und viel Ampere braucht dicke, kurze Kabel. Siehe «Leitungen, Sicherungen und Sicherheit».',
        ],
      },
      {
        titel: 'Was du erwarten darfst',
        text: 'Ein kleines Wasserrad oder Windrad aus Selbstbau bringt 20 bis 200 Watt. Das reicht für Licht in allen Räumen, Funk, Radio, geladene Handys und Lampen, eine kleine Pumpe, mit Glück eine Kühlbox. Es reicht nicht für Kochplatte, Heizung, Boiler oder Waschmaschine: Die brauchen zehn- bis hundertmal mehr. Wärme machst du mit Holz, Kraft holst du direkt vom Rad (siehe «Kraft ohne Strom»). Strom ist für das, was nur Strom kann: Licht, Funk, Rechnen.',
      },
    ],
    achtung: [
      'Es gibt keine Maschine, die mehr Energie abgibt, als hineingeht. Wer dir «freie Energie», ein Rad, das sich selbst antreibt, oder einen Motor am eigenen Generator verspricht, irrt sich oder lügt. Verschwende kein Material daran.',
      'Über etwa 50 Volt Wechselspannung und 120 Volt Gleichspannung wird Strom lebensgefährlich. Bleib bei 12 Volt, höchstens 24 Volt.',
    ],
    tipp: 'Schreib dir zu jedem Gerät die Watt auf einen Zettel und zähl zusammen, bevor du baust. Die meisten Anlagen scheitern nicht an der Technik, sondern daran, dass jemand eine Kaffeemaschine anschliessen wollte.',
  },

  'wasserrad-bauen': {
    kurz: 'Ein Bach mit etwas Gefälle liefert Tag und Nacht Kraft. Das oberschlächtige Rad aus Holz ist langsam, gutmütig und mit Zimmermannswerkzeug zu bauen. Zuerst messen, dann bauen.',
    brauchst: ['Bach mit mindestens 2,5 m Gefälle auf kurzer Strecke', 'Hartholz für Welle und Lager, Bretter für Kranz und Zellen', 'Zwei Stahlzapfen oder alte Radlager', 'Rinne oder Rohr für die Zuleitung', 'Säge, Bohrer, Beil, Nägel, Schrauben oder Holzdübel', 'Riemen, Velokette oder altes Getriebe'],
    schritte: [
      'Durchmesser festlegen: Fallhöhe minus etwa 40 cm. Oben braucht die Rinne Platz, unten muss das Rad eine Handbreit über dem abfliessenden Wasser hängen. Bei 3 m Gefälle also ein Rad von etwa 2,6 m. Breite 30 bis 50 cm, das schluckt gut 20 Liter pro Sekunde.',
      'Welle: ein gerader Stamm aus Eiche oder Lärche, 15 bis 20 cm dick, oder ein dickes Stahlrohr. In beide Enden mittig einen Stahlzapfen von 3 bis 4 cm Dicke einlassen (alte Achse, Rundstahl) und das Holz darum mit einem Eisenring gegen das Spalten sichern.',
      'Lager: zwei feste Böcke auf Stein oder Beton, nicht auf Erde. Die Zapfen laufen in Halbschalen aus Hartholz (Weissbuche, Eiche, Obstbaum), dick mit Talg oder Fett geschmiert. Besser sind alte Stehlager oder Radlager von Landmaschinen. Die Welle muss genau waagrecht liegen.',
      'Zwei Radkränze bauen: Für jede Seite 6 bis 8 Speichen sternförmig an der Welle befestigen und verkeilen. Aussen Bogenstücke aus 3 cm dicken Brettern in zwei Lagen mit versetzten Stössen aufnageln, sodass ein Ring von 20 bis 25 cm Tiefe entsteht.',
      'Radboden: Die beiden Kränze innen ringsum mit Brettern dicht verbinden. Das ist der Boden aller Zellen. Löcher bohrst du keine hinein, höchstens ein fingerdickes Loch pro Zelle, damit Luft entweichen kann.',
      'Zellen einsetzen: alle 25 bis 30 cm am Umfang eine Schaufel aus zwei Brettern. Das erste steht vom Radboden ab, etwa ein Drittel der Kranztiefe hoch. Das zweite setzt daran an und läuft schräg nach aussen. So entsteht ein Becher, dessen Öffnung auf der Seite, auf der das Wasser hinunterfährt, nach oben zeigt.',
      'Auswuchten: Das fertige Rad von Hand andrehen und auslaufen lassen. Bleibt es immer an derselben Stelle unten stehen, gegenüber ein Gewicht anschrauben, bis es in jeder Stellung stehen bleibt.',
      'Gerinne bauen: eine Holzrinne oder ein Rohr mit wenig Gefälle (1 cm pro Meter) bis über den Scheitel des Rads. Das Ende liegt eine Handbreit über dem Rad und ein bis zwei Zellen hinter dem höchsten Punkt, sodass das Wasser in die abwärts fahrenden Zellen fällt.',
      'Schütz und Leerschuss: Kurz vor dem Rad ein Schieberbrett in die Rinne einbauen (das Schütz) und davor eine seitliche Öffnung mit Klappe, durch die das Wasser am Rad vorbei abläuft. So stellst du das Rad ab, ohne am Bach etwas zu ändern.',
      'Probelauf mit wenig Wasser. Die Zellen sollen nur zu einem Drittel bis zur Hälfte voll werden. Unter Last dreht das Rad gemächlich, etwa 8 bis 15 Umdrehungen pro Minute. Spritzt es das Wasser weg, läuft es zu schnell: mehr Last anhängen.',
    ],
    abschnitte: [
      {
        titel: 'Gefälle und Wassermenge messen',
        schritte: [
          'Wassermenge: Den ganzen Bach durch ein Rohr oder eine Rinne in einen Eimer leiten und die Zeit zählen. Ein 10-Liter-Eimer in 2 Sekunden voll heisst 5 Liter pro Sekunde. Dreimal messen.',
          'Bei grösseren Bächen: Breite mal mittlere Tiefe (beides in Metern) mal Geschwindigkeit (ein Holzstück über 5 m treiben lassen, Meter pro Sekunde) mal 700 ergibt grob die Liter pro Sekunde.',
          'Fallhöhe: Eine gerade Latte waagrecht an den Hang halten (Wasserwaage drauf), am unteren Ende senkrecht zum Boden messen, dort die Latte neu ansetzen. Alle Höhen zusammenzählen.',
          'Ohne Wasserwaage: ein durchsichtiger, mit Wasser gefüllter Schlauch. Das Wasser steht an beiden Enden immer gleich hoch.',
          'Leistung schätzen: Watt ≈ Fallhöhe in Metern × Liter pro Sekunde × 5 bis 6. Beispiel: 3 m × 10 l/s × 5 = 150 Watt an der Welle. Das ist eine Faustformel für ein gut gebautes Rad; nach Getriebe und Generator kommt etwa die Hälfte als Strom in der Batterie an.',
          'Im trockensten Monat messen (Spätsommer oder tiefer Winter). Was der Bach dann führt, darauf kannst du dich verlassen. Und nimm nie den ganzen Bach: Mindestens ein Drittel bleibt im Bett.',
        ],
      },
      {
        titel: 'Welches Rad wohin',
        tabelle: {
          kopf: ['Radtyp', 'Gefälle', 'Wasser', 'Ausbeute'],
          zeilen: [
            ['Oberschlächtig: Wasser fällt von oben in Zellen', 'ab etwa 2,5 m', 'wenig genügt', 'am besten, im Selbstbau 50 bis 65 %, sehr gut gebaut bis 80 %'],
            ['Mittel- und rückenschlächtig: Wasser tritt auf Achshöhe oder knapp darüber ein', '1,5 bis 3 m', 'mittel bis viel', 'gut, braucht aber eine eng anliegende Mulde unter dem Rad'],
            ['Unterschlächtig: Strömung drückt unten gegen Schaufeln', 'unter 1,5 m', 'sehr viel', 'schwach, etwa 25 bis 35 %'],
          ],
        },
      },
      {
        titel: 'Langsame Drehung übersetzen',
        text: 'Das Rad macht etwa 10 Umdrehungen pro Minute, ein Generator will je nach Bauart 150 bis 2000. Du brauchst also eine Übersetzung ins Schnelle, meist in zwei Stufen. Erste Stufe: ein Riemen oder Seil, das aussen um den Radkranz läuft und eine Rolle von 10 cm antreibt. Bei 2 m Raddurchmesser ergibt das 20-mal mehr Drehzahl. Zweite Stufe: Velokette vom grossen Kettenblatt aufs kleine Ritzel (etwa dreimal schneller), ein Keilriemen aus einem Auto oder ein altes Getriebe, das du von der langsamen Seite her antreibst, etwa eine Hinterachse. An der Radwelle wirkt enorme Kraft bei wenig Tempo: Die erste Stufe muss kräftig gebaut sein, Riemen dürfen dort breit sein und müssen gespannt werden können. Jede Stufe frisst etwa ein Zehntel der Leistung. Wie du die Zahlen rechnest, steht in «Generator aus alten Motoren».',
      },
      {
        titel: 'Hochwasser, Eis und Laub',
        punkte: [
          'Den Bach nicht stauen, sondern ausleiten: Ein schräg gelegter Balken oder eine Steinreihe lenkt einen Teil des Wassers in einen Graben oder ein Rohr, das dem Hang entlang fast eben zum Rad führt. Ein Damm bricht beim ersten Hochwasser und nimmt alles mit.',
          'Das Rad steht neben dem Bach, höher als das höchste Hochwasser, das du an Schwemmholz und Uferanrissen ablesen kannst.',
          'Am Einlauf einen Rechen aus Stäben mit 2 bis 3 cm Abstand setzen und im Herbst täglich von Laub befreien. Dahinter eine tiefere Mulde, in der sich Sand und Kies absetzen.',
          'Am Einlauf einen Überlauf vorsehen: Was zu viel kommt, fliesst von selbst in den Bach zurück, nicht zum Rad.',
          'Frost: Entweder das Rad Tag und Nacht laufen lassen oder das Wasser ganz wegnehmen. Ein stehendes, nasses Rad friert fest, und einseitiges Eis macht es unrund. Eis mit warmem Wasser lösen, nicht mit dem Hammer.',
          'Ein Holzrad muss gleichmässig nass bleiben. Steht es lange, trocknet die obere Hälfte aus und das Rad läuft unrund: alle paar Tage eine halbe Umdrehung weiterdrehen.',
        ],
      },
    ],
    achtung: [
      'Ein laufendes Rad wiegt mit Wasser mehrere hundert Kilo und lässt sich nicht von Hand aufhalten. Riemen, Ketten und Speichen ziehen Ärmel, Haare und Kinderhände ein. Alles Drehende abdecken oder absperren.',
      'Am Rad nur arbeiten, wenn das Schütz zu ist und ein Balken durch die Speichen das Rad blockiert.',
      'Nimm dem Bach nicht alles Wasser: Unterhalb leben Fische und vielleicht Menschen, die es trinken.',
      'Bei Hochwasser nicht am Einlauf herumturnen. Nasse Steine und starke Strömung reissen dich mit; das Rad kann man neu bauen.',
    ],
    tipp: 'Bau zuerst ein Modell von 50 cm aus Kistenbrettern und häng es in den Bach. Du lernst an einem Nachmittag, wie Zellen stehen müssen, und die Kinder haben danach ein Spielzeug.',
  },

  'windrad-bauen': {
    kurz: 'Ein Windrad lohnt sich nur an einem freien, windigen Platz. Dort liefert ein Rotor mit zwei Metern Durchmesser Strom für Licht und Funk. In vielen Tälern weht zu wenig: Wasser ist fast immer besser.',
    brauchst: ['Generator, der langsam schon Spannung bringt (siehe «Generator aus alten Motoren»)', 'Astfreies, leichtes Holz oder ein Rohr von 15 bis 20 cm für die Flügel', 'Stahlblech oder Sperrholz für Nabe und Windfahne', 'Mast: Stahlrohr oder gerader Stamm, 6 bis 10 m', 'Drahtseil oder Ketten zum Abspannen, Erdanker', 'Kabel, Kurzschluss-Schalter, Sicherung'],
    schritte: [
      'Zuerst den Generator wählen und testen. Der Rotor richtet sich nach ihm: Ein Rotor von 2 m dreht bei mässigem Wind etwa 200 bis 300-mal pro Minute. Bringt der Generator dabei mehr als 13 Volt, passt er ohne Getriebe.',
      'Drei Flügel von je 1 m Länge schnitzen: Brett aus Fichte oder Lärche, an der Nabe 15 cm breit und 4 cm dick, an der Spitze 7 cm breit und 1,5 cm dick. Die Seite gegen den Wind bleibt flach, die Rückseite wird gewölbt wie ein Flugzeugflügel, vorne rund, hinten dünn auslaufend.',
      'Verdrehung einarbeiten: An der Nabe steht der Flügel etwa 15 Grad schräg zur Drehebene, an der Spitze nur noch 3 bis 5 Grad. Einfacher, aber schwächer: ein Rohr längs in drei oder vier Streifen sägen und jeden Streifen zur Spitze hin schmaler schneiden. Die Wölbung des Rohrs ist dann das Profil.',
      'Alle drei Flügel gleich machen: gleiche Länge, gleiche Form, gleiches Gewicht. Jeden über einer Kante auswägen und am schwereren nachschleifen. Holz mit Leinöl oder Farbe gegen Nässe schützen.',
      'Nabe: Flügel im Winkel von genau 120 Grad zwischen zwei Scheiben aus Stahlblech oder Sperrholz von 25 bis 30 cm klemmen und mit je drei durchgehenden Schrauben sichern. Abstand von Spitze zu Spitze nachmessen: alle drei Masse gleich.',
      'Rotor auf die Generatorwelle setzen und auswuchten: Er muss in jeder Stellung stehen bleiben. Dreht er immer mit demselben Flügel nach unten, an der Nabe gegenüber ein Gewicht anschrauben.',
      'Gondel: Auf einen Träger von gut 1 m Länge kommt vorne der Generator mit Rotor, hinten die Windfahne aus Blech oder Sperrholz, etwa 40 auf 50 cm. Sie hält den Rotor von selbst im Wind.',
      'Drehlager: Unter dem Träger ein senkrechtes Rohrstück befestigen, das mit etwas Spiel über das obere Mastende passt. Gut fetten. Die Gondel soll über dem Drehpunkt etwa im Gleichgewicht sein.',
      'Kabel durch den Mast nach unten führen und am Fuss 1 bis 2 m als lose Schlaufe hängen lassen. Sie nimmt ein paar Umdrehungen auf. Mit einem Stecker darin kannst du sie ein paarmal im Jahr zurückdrehen.',
      'Mast am Boden fertig bestücken, bei Windstille mit kurzgeschlossenem Generator aufrichten und in drei oder vier Richtungen abspannen. Die Seile greifen unterhalb des Rotorkreises am Mast an und sind mindestens halb so weit vom Mastfuss verankert, wie der Mast hoch ist.',
    ],
    abschnitte: [
      {
        titel: 'Standort: frei und hoch',
        punkte: [
          'Der Rotor will glatten Wind. Hinter Bäumen, Häusern und Kuppen ist die Luft verwirbelt: wenig Leistung, viel Materialbruch.',
          'Ideal ist die Faustregel: Rotor 10 m höher als alles im Umkreis von 100 m. Real schaffst du im Selbstbau 6 bis 10 m Mast. Dann such einen Platz, der von selbst frei ist: Krete, Kuppe, Passhöhe, Seeufer, offene Ebene.',
          'Nicht aufs Hausdach: Dort wirbelt der Wind, und der Rotor brummt nachts durchs ganze Gebälk.',
          'Vor dem Bauen beobachten: Hängt an einer hohen Stange ein Stoffstreifen an den meisten Tagen waagrecht im Wind, lohnt es sich. Hängt er meistens schlaff, bau kein Windrad.',
          'Zeigerpflanzen: Bäume, deren Kronen schief gewachsen sind, zeigen einen guten Windplatz und die Hauptwindrichtung.',
          'Kabelweg bedenken: Bei 12 Volt sind mehr als 20 bis 30 m bis zur Batterie kaum zu überbrücken. Die Batterie kommt zum Windrad, nicht umgekehrt.',
        ],
      },
      {
        titel: 'Was der Wind hergibt',
        text: 'Zwei Regeln bestimmen alles. Erstens: Doppelter Wind bringt achtmal so viel Leistung (dritte Potenz). Ein lauer Wind bringt fast nichts, ein steifer sehr viel. Zweitens: Die Leistung wächst mit der Fläche, die der Rotor überstreicht, also doppelter Durchmesser gleich vierfache Leistung. Als Faustformel für einen ordentlichen Selbstbau mit Flügeln: Watt ≈ 0,15 × Fläche in Quadratmetern × Wind in Metern pro Sekunde hoch drei. Ein Rotor von 2 m (gut 3 Quadratmeter) bringt bei 3 m/s (Blätter rascheln) etwa 13 Watt, bei 5 m/s (Zweige bewegen sich, Staub wirbelt auf) etwa 60 Watt, bei 8 m/s (kleine Bäume schwanken) etwa 240 Watt. Ein Savonius bringt bei gleicher Fläche etwa halb so viel.',
      },
      {
        titel: 'Savonius oder Flügelrad',
        tabelle: {
          kopf: ['', 'Savonius (stehende Achse)', 'Flügelrad (liegende Achse)'],
          zeilen: [
            ['Bau', 'Ein Fass längs halbieren, Hälften versetzt auf eine senkrechte Welle, sodass von oben ein S entsteht. Die Hälften überlappen in der Mitte um etwa ein Fünftel.', 'Drei geschnitzte Flügel, Nabe, Windfahne, Drehlager.'],
            ['Tempo', 'Langsam: Der Rand läuft etwa so schnell wie der Wind.', 'Schnell: Die Spitzen laufen fünf- bis sechsmal so schnell wie der Wind.'],
            ['Kraft', 'Läuft bei wenig Wind kräftig an, braucht keine Windfahne, verträgt böigen Wind.', 'Braucht etwas Wind zum Anlaufen, holt dann gut doppelt so viel aus derselben Fläche.'],
            ['Gut für', 'Wasserpumpe, Rührwerk, Lüfter. Für Strom nur mit starker Übersetzung, und ein Fass bringt bei 5 m/s keine 10 Watt.', 'Strom. Passt ohne Getriebe zu langsam laufenden Generatoren.'],
          ],
        },
      },
      {
        titel: 'Sturm überleben',
        punkte: [
          'Kurzschlussbremse: Ein kräftiger Schalter nahe am Mastfuss verbindet die Generatorkabel direkt miteinander (vor dem Gleichrichter, bei drei Kabeln alle drei). Ein Generator mit Dauermagneten bremst dann so stark, dass der Rotor nur noch kriecht.',
          'Die Bremse früh einlegen, bei wenig Wind. Im vollen Sturm bei voller Drehzahl kann sie versagen oder die Wicklung verbrennen.',
          'Aus dem Wind drehen: Ein Seil an der Windfahne, vom Boden aus bedient, stellt den Rotor quer zum Wind. Dann festbinden.',
          'Am sichersten ist ein Klappmast mit Gelenk am Fuss: Vor dem Sturm legst du die ganze Anlage um.',
          'Bewährt bei festen Anlagen: Der Rotor sitzt eine Handbreit seitlich neben der Mastachse, die Windfahne ist klappbar an einem schrägen Scharnier. Bei starkem Wind drückt es den Rotor von selbst zur Seite. Das einzustellen braucht Geduld und mehrere Versuche.',
          'Den Rotor nie frei ohne Last drehen lassen. Ohne Batterie am Kabel dreht er hoch, bis Flügel brechen, und der Generator liefert gefährlich hohe Spannung.',
        ],
      },
    ],
    achtung: [
      'Die Flügelspitzen laufen schneller als 100 km/h. Ein abgebrochener Flügel fliegt Dutzende Meter weit. Nie in der Drehebene stehen, und den Mast so weit von Wegen und Hütten aufstellen, wie er hoch ist.',
      'Flügel aus Kunststoffrohr werden in Sonne und Kälte spröde und brechen ohne Vorwarnung. Jedes Jahr ersetzen oder gleich Holz nehmen.',
      'Am stehenden Mast nur bei Windstille und mit eingelegter Bremse arbeiten. Aufrichten und Umlegen sind die gefährlichsten Momente: Niemand steht in der Fallrichtung.',
      'Ein Mast ist der höchste Punkt weit herum. Bei Gewitter weg vom Mast und von den Abspannseilen.',
    ],
    tipp: 'Bevor du einen Mast aufstellst, häng einen Sommer lang einen Wimpel hin und mach jeden Abend einen Strich: Wind oder kein Wind. Diese Strichliste ist ehrlicher als jede Hoffnung.',
  },

  'generator-aus-alten-motoren': {
    kurz: 'Fast jeder Elektromotor mit Dauermagneten wird zum Generator, wenn du ihn drehst. Die Kunst ist, einen zu finden, der schon langsam genug Spannung bringt. Die Auto-Lichtmaschine ist dafür meist die falsche Wahl.',
    brauchst: ['Motor mit Dauermagneten vom Schrottplatz', 'Dioden oder Gleichrichter aus Netzteilen oder Lichtmaschinen', 'Riemen- oder Kettenräder für die Übersetzung', '12-Volt-Glühlampe als Prüflampe', 'Wenn irgend möglich: ein Messgerät (Multimeter)'],
    abschnitte: [
      {
        titel: 'Was auf dem Schrottplatz taugt',
        tabelle: {
          kopf: ['Fundstück', 'Stärke', 'Haken'],
          zeilen: [
            ['E-Bike-Nabenmotor ohne Getriebe', 'Bringt 12 V schon bei rund 100 Umdrehungen pro Minute, robust, wetterfest. Erste Wahl für Wasser- und Windrad.', 'Drei Kabel (Drehstrom): braucht sechs Dioden. Nabenmotoren mit Getriebe haben einen Freilauf und taugen nicht.'],
            ['Waschmaschinen-Direktantrieb (grosse flache Scheibe hinter der Trommel)', 'Viele Magnete, läuft sehr langsam, 100 bis 300 Watt möglich.', 'Liefert schnell über 100 Volt. Langsam drehen oder Wicklung umschalten, sonst lebensgefährlich.'],
            ['Laufband-Motor', 'Gleichstrom, braucht keinen Gleichrichter, 12 V bei etwa 300 bis 600 Umdrehungen.', 'Eine Sperrdiode muss rein, sonst treibt die Batterie den Motor an.'],
            ['Lüfter- und Gebläsemotor aus dem Auto', 'Gleichstrom, überall zu finden.', 'Will 2000 Umdrehungen und mehr. Nur wenige Watt bis einige zehn Watt.'],
            ['Schrittmotor aus Drucker oder Kopierer', 'Bringt schon bei Handkurbel-Tempo Spannung.', 'Nur wenige Watt, vier Kabel: zwei Gleichrichter nötig.'],
            ['Velo-Nabendynamo', 'Läuft langsam, unverwüstlich, ideal für Licht.', 'Nur etwa 3 Watt (6 V, ein halbes Ampere).'],
            ['Auto-Lichtmaschine', '500 Watt und mehr, Gleichrichter und Regler eingebaut.', 'Braucht über 1500 Umdrehungen und frisst selbst 30 bis 60 Watt für ihr Magnetfeld. Nur für starke Räder ab etwa 300 Watt.'],
          ],
        },
      },
      {
        titel: 'Dauermagnet-Motor erkennen',
        punkte: [
          'Welle von Hand drehen: Sie ruckelt in kleinen Stufen, als würde sie einrasten. Das sind die Magnete.',
          'Kabel zusammenhalten (kurzschliessen) und nochmals drehen: Es geht deutlich schwerer. Dann erzeugt der Motor Strom.',
          'Ein Schraubenzieher wird vom Gehäuse oder vom Läufer angezogen.',
          'Dreht die Welle butterweich und ändert sich beim Kurzschliessen nichts, ist es ein Motor ohne Magnete (die meisten alten 230-Volt-Motoren aus Pumpen, Sägen, Kühlschränken). Lass ihn liegen.',
          'Scheibenwischer- und Fensterheber-Motoren haben Magnete, aber ein Schneckengetriebe, das sich von aussen kaum drehen lässt. Getriebe abbauen und die Motorwelle direkt antreiben.',
          'Test mit der Bohrmaschine oder Handkurbel: Glimmt eine 12-Volt-Lampe schon bei gemütlichem Drehen, hast du einen guten Fund.',
        ],
      },
      {
        titel: 'Gleichrichter bauen',
        text: 'Die meisten Generatoren liefern Wechselstrom, die Batterie braucht Gleichstrom. Eine Diode lässt Strom nur in eine Richtung durch, wie ein Rückschlagventil. Der Strich auf dem Diodenkörper zeigt die Seite, auf der der Strom herauskommt (Richtung Plus der Batterie). Vier Dioden in der Brückenschaltung machen aus zwei Wechselstrom-Kabeln Plus und Minus. Bei drei Kabeln (Drehstrom) brauchst du sechs Dioden: von jedem Kabel eine zum Plus und eine vom Minus her. Fertige Brückengleichrichter sind schwarze Klötzchen mit vier Anschlüssen, beschriftet mit zwei Wellenzeichen, Plus und Minus; du findest sie in Netzteilen, Schweissgeräten und Ladegeräten. In jeder Auto-Lichtmaschine steckt eine kräftige Sechser-Diodenplatte. Dioden werden warm: auf ein Stück Aluminium oder Blech schrauben. Der Gleichrichter verhindert zugleich, dass die Batterie sich nachts rückwärts durch den Generator entlädt. Er kostet etwa 1,5 Volt.',
      },
      {
        titel: 'So hängt alles zusammen',
        punkte: [
          'Reihenfolge: Generator, Gleichrichter, Sicherung, Batterie. Von der Batterie über eine zweite Sicherung zu den Verbrauchern.',
          'Die Batterie ist der Puffer: Sie hält die Spannung bei etwa 12 bis 14 Volt fest, auch wenn der Generator mal schneller, mal langsamer dreht.',
          'Den Generator nie bei laufendem Rad von der Batterie trennen. Ohne Last dreht er hoch und die Spannung schiesst nach oben. Zuerst das Rad abstellen oder bremsen.',
          'Ist die Batterie voll, muss der Strom anderswohin, sonst kocht sie. Siehe «Batterien laden und pflegen».',
        ],
      },
      {
        titel: 'Übersetzung berechnen',
        text: 'Zwei Räder, die ein Riemen verbindet, drehen im umgekehrten Verhältnis ihrer Durchmesser. Treibt ein Rad von 60 cm eine Rolle von 6 cm, dreht die Rolle zehnmal so schnell. Bei Ketten und Zahnrädern zählst du die Zähne: 48 Zähne auf 16 Zähne ergibt dreimal schneller. Mehrere Stufen multiplizieren sich: 20-mal und dreimal ergibt 60-mal. So rechnest du: Drehzahl, die der Generator für 14 Volt braucht, geteilt durch die Drehzahl deines Rads. Beispiel: Der Laufband-Motor braucht 500, das Wasserrad macht 10, also Übersetzung 50. Die Drehzahl des Rads zählst du mit einer Kreidemarke und einer Minute Geduld. Rechne grosszügig: Unter Last bricht die Spannung ein, lieber ein Viertel mehr Drehzahl einplanen.',
      },
      {
        titel: 'Prüfen ohne Messgerät',
        punkte: [
          'Zwei gleiche 12-Volt-Glühlampen aus einem Auto (Blinker- oder Bremslicht, 21 Watt): eine an eine volle Batterie, eine an den Generator hinter dem Gleichrichter. Gleich hell heisst etwa gleiche Spannung.',
          'Glimmt die Lampe nur rötlich, sind es etwa 4 bis 6 Volt. Leuchtet sie gelblich-weiss wie gewohnt, etwa 12 Volt. Wird sie gleissend weiss, bist du über 15 Volt, und sie brennt bald durch.',
          'Plus und Minus finden: Beide Drähte mit etwas Abstand in ein Glas Salzwasser halten. Am Minus-Draht steigen deutlich mehr Bläschen auf.',
          'Lädt es wirklich? Hängt der Generator an der Batterie und lässt sich das Rad spürbar schwerer drehen als ohne, fliesst Strom.',
          'Ein Messgerät ist Gold wert: Es zeigt dir Spannung, Strom, kaputte Dioden, Kabelbrüche und den Füllstand der Batterie. Such in Werkstätten, Garagen und Bastelkellern danach und hüte es wie ein gutes Messer. Auch alte Zeiger-Instrumente aus Ladegeräten und Armaturenbrettern helfen.',
        ],
      },
    ],
    achtung: [
      'Ein Generator ohne Last kann bei hoher Drehzahl weit über 100 Volt liefern, Waschmaschinen- und E-Bike-Motoren ganz besonders. Das ist lebensgefährlich. Offene Kabelenden eines drehenden Generators nie anfassen.',
      'Eine Diode verkehrt herum schliesst die Batterie kurz: Kabel glühen in Sekunden. Vor dem ersten Anschliessen jede Diode prüfen und immer eine Sicherung an der Batterie haben.',
      'Kondensatoren in alten Netzteilen und Mikrowellen können noch nach Tagen einen gefährlichen Schlag geben. Mikrowellen und Röhrenfernseher nicht ausschlachten.',
      'Riemen und Ketten abdecken. Ein Finger zwischen Kette und Ritzel ist weg.',
    ],
    tipp: 'Schreib mit einem Nagel aufs Gehäuse, was du über einen Motor herausgefunden hast: «12 V bei 400 U/min». In einem Jahr weisst du es nicht mehr, und der Nächste, der ihn findet, dankt dir.',
  },

  'batterien-laden-und-pflegen': {
    kurz: 'Die Batterie ist das Fass, in das dein Rad den Strom füllt. Eine Bleibatterie aus Auto oder Lastwagen hält Jahre, wenn du sie nie ganz leerst, nie überlädst und beim Laden lüftest.',
    brauchst: ['12-Volt-Bleibatterie aus Auto, Traktor oder Lastwagen', 'Messgerät oder Prüflampe', 'Regenwasser oder destilliertes Wasser', 'Schutzbrille oder dicht schliessende Brille, Handschuhe', 'Fett für die Pole, alter Auto-USB-Lader'],
    abschnitte: [
      {
        titel: 'Welcher Akku taugt',
        punkte: [
          'Bleibatterien aus Autos, Traktoren, Lastwagen, Wohnmobilen, Booten, Staplern und Notstromanlagen. Alle haben 12 Volt (Lastwagen: zwei Stück in Reihe ergeben 24 Volt, einzeln brauchen).',
          'Am besten sind «Versorgungsbatterien» aus Wohnmobil, Boot oder Solaranlage: Sie vertragen tägliches Laden und Entladen. Starterbatterien aus Autos sind für kurze, starke Stösse gebaut. Sie gehen auch, wenn du nur das obere Drittel bis die Hälfte nutzt.',
          'Test: Laden, einen Tag stehen lassen, Spannung messen. Unter 12,4 Volt ist die Batterie müde. Zeigt sie um 10,5 Volt, ist eine Zelle tot: nicht mit guten zusammenschalten.',
          'Mehr Speicher: gleiche Batterien parallel schalten (Plus an Plus, Minus an Minus). Die Spannung bleibt 12 Volt, der Inhalt addiert sich. Keine alten und neuen mischen.',
          'Grösse abschätzen: 60 Ah heisst 720 Wattstunden, davon nutzbar etwa die Hälfte. Das sind 70 Stunden Licht mit einer 5-Watt-Lampe.',
        ],
      },
      {
        titel: 'Füllstand an der Spannung ablesen',
        tabelle: {
          kopf: ['Ruhespannung', 'Füllstand', 'Was tun'],
          zeilen: [
            ['12,7 V und mehr', 'voll', 'alles gut'],
            ['12,4 bis 12,5 V', 'etwa drei Viertel', 'normaler Betrieb'],
            ['12,2 V', 'etwa halb', 'sparen, nachladen'],
            ['12,0 V', 'etwa ein Viertel', 'Verbraucher abhängen'],
            ['11,8 V und weniger', 'leer', 'sofort laden, sonst Schaden'],
          ],
        },
      },
      {
        titel: 'Richtig messen',
        text: 'Die Tabelle gilt nur für die Ruhespannung: Die Batterie hängt seit mindestens zwei, besser sechs Stunden weder am Lader noch an einem Verbraucher. Beim Laden zeigt sie mehr an, unter Last weniger. Wenn dein Rad dauernd lädt, miss am frühen Morgen nach einer Nacht mit wenig Verbrauch oder häng die Batterie für die Messung ab (zuerst das Rad stoppen). Die Werte gelten für etwa 20 Grad und offene Batterien mit Stopfen. Verschlossene Typen (AGM, Gel) liegen ein bis zwei Zehntel höher.',
      },
      {
        titel: 'Laden ohne Laderegler',
        punkte: [
          'Beim Laden steigt die Spannung langsam. Bei etwa 14,4 Volt ist Schluss: Darüber wird das Wasser in der Batterie zu Gas zersetzt, sie kocht und trocknet aus.',
          'Auf Dauer, wenn die Batterie voll ist und nur gehalten werden soll: 13,5 bis 13,8 Volt.',
          'Überladen vermeiden von Hand: Steigt die Spannung über 14 Volt, zusätzliche Verbraucher einschalten. Eine oder mehrere Autolampen (je 21 oder 55 Watt) als «Heizlast» parallel zur Batterie fressen den Überschuss.',
          'Beim Wasserrad: Wasserzufuhr am Schütz drosseln, bis die Spannung bei vollem Akku unter 14 Volt bleibt.',
          'Den Generator nicht einfach abhängen, solange er dreht. Ohne Last dreht das Rad hoch und die Spannung wird gefährlich.',
          'Ohne Messgerät: Wenn es in den Zellen hörbar sprudelt und stechend riecht, ist die Batterie voll und du lädst zu stark. Ein wenig Perlen gegen Ende ist normal.',
          'Hast du einen Solar-Laderegler oder den Regler einer Lichtmaschine gefunden: einbauen. Er macht genau das automatisch.',
        ],
      },
      {
        titel: 'Pflege und Lebensdauer',
        punkte: [
          'Nie leer stehen lassen. In einer entladenen Batterie wachsen harte Kristalle auf den Platten (Sulfatierung), die sich nicht mehr auflösen. Nach wenigen Wochen ist sie verloren.',
          'Nie unter 11,8 bis 12 Volt entladen. Jede Tiefentladung kostet Lebenszeit, bei Starterbatterien besonders.',
          'Wasserstand alle paar Wochen prüfen (Batterien mit Stopfen): Die Platten müssen etwa 1 cm bedeckt sein. Nur destilliertes Wasser oder sauberes Regenwasser nachfüllen, das du in Glas oder Kunststoff aufgefangen hast, nicht vom Blechdach. Nie Säure, nie Leitungs- oder Bachwasser: Kalk und Eisen zerstören die Platten.',
          'Pole blank halten und dünn mit Fett oder Vaseline einstreichen. Weisser oder grüner Belag bremst den Strom: mit heissem Wasser abwaschen.',
          'Kühl, aber frostfrei aufstellen. Eine volle Batterie übersteht tiefen Frost. Eine leere gefriert schon bei einigen Grad unter null und platzt.',
          'Unbenutzte Batterien alle ein bis zwei Monate nachladen, sie verlieren von selbst Ladung.',
          'Rechne mit zwei bis fünf Jahren bei guter Pflege, bei alten Starterbatterien weniger. Sammle Ersatz, solange es welchen gibt, und halte ihn geladen.',
        ],
      },
      {
        titel: 'Handy, Lampen und Lithium-Akkus',
        punkte: [
          'Alte USB-Lader für den Zigarettenanzünder machen aus 12 Volt saubere 5 Volt. Damit lädst du Handys, Stirnlampen, Funkgeräte und Akkulampen mit USB-Buchse. Der Mittelstift ist Plus, die seitliche Feder Minus.',
          'Geräte mit Lithium-Akku nur über ihr eigenes Ladegerät oder USB laden. Darin steckt die Schutzschaltung.',
          'Lithium-Zellen aus Laptops, Werkzeug und E-Bikes nicht direkt an Generator oder Bleibatterie hängen und Akkupacks nicht umbauen. Überladen, tiefentladen oder beschädigt fangen sie Feuer.',
          'Aufgeblähte, verbeulte, heisse oder süsslich riechende Lithium-Akkus sofort aus dem Haus, auf Stein oder Erde, weit weg von Brennbarem.',
          'AA- und AAA-Akkus (NiMH) lassen sich mit einem 12-Volt-Ladegerät aus dem Auto oder Modellbau laden und sind harmlos.',
        ],
      },
    ],
    achtung: [
      'Beim Laden entsteht Knallgas (Wasserstoff und Sauerstoff). Ein Funke genügt, und die Batterie explodiert und verspritzt Säure. Darum: gut lüften, nie im Schlafraum laden, kein Feuer, keine Kerze, nicht rauchen. Klemmen nie an- oder abhängen, solange geladen wird; zuerst den Generator stoppen.',
      'Batteriesäure ist verdünnte Schwefelsäure. In den Augen macht sie blind: sofort mindestens 15 Minuten mit viel sauberem Wasser spülen, Lider offen halten. Auf der Haut mit viel Wasser abwaschen. Beim Hantieren Brille tragen.',
      'Ein Schraubenschlüssel quer über beide Pole schweisst sich fest und glüht. Ringe und Uhr ausziehen, Werkzeug nie auf die Batterie legen, Pole abdecken.',
      'Ein brennender Lithium-Akku lässt sich kaum löschen und der Rauch ist giftig. Mit viel Wasser kühlen oder draussen ausbrennen lassen. Nicht einatmen.',
      'Blei und Säure sind giftig. Tote Batterien nicht aufbrechen, nicht verbrennen, nicht in Bachnähe lagern.',
    ],
    tipp: 'Häng einen Zettel neben die Batterie und schreib jeden Morgen die Spannung auf. Nach zwei Wochen siehst du auf einen Blick, ob du mehr brauchst, als dein Rad liefert. Batterien sterben selten plötzlich, sie verhungern langsam.',
  },

  'leitungen-sicherungen-und-sicherheit': {
    kurz: 'Bei 12 Volt bringt dich nicht der Stromschlag in Gefahr, sondern das Feuer: Zu dünne Kabel und Kurzschlüsse an der Batterie werden glühend heiss. Dicke Kabel, kurze Wege, eine Sicherung direkt am Pluspol.',
    brauchst: ['Kupferkabel aus Autos, Hausinstallationen, Verlängerungskabeln', 'Sicherungen samt Halter aus Autos', 'Kabelschuhe, Lüsterklemmen oder Lötzeug', 'Isolierband, Schrumpfschlauch oder Stoffband mit Harz'],
    abschnitte: [
      {
        titel: 'Warum 12 Volt dicke Kabel braucht',
        text: 'Ampere = Watt ÷ Volt. 60 Watt waren an der Steckdose ein Viertel Ampere, an 12 Volt sind es 5 Ampere, also zwanzigmal mehr Strom durch den Draht. Jedes Kabel bremst ein wenig, und was es bremst, wird Wärme. Ist das Kabel zu dünn oder zu lang, kommt am Ende zu wenig Spannung an (die Lampe ist trüb, das Funkgerät schaltet ab), und im schlimmsten Fall schmilzt die Isolation und es brennt. Darum: Batterie nah an den Generator und nah an die Verbraucher, und die Kabel lieber eine Nummer dicker.',
      },
      {
        titel: 'Welcher Querschnitt',
        tabelle: {
          kopf: ['Strom', 'bis 2 m', 'bis 5 m', 'bis 10 m'],
          zeilen: [
            ['2 A (25 W)', '0,75 mm²', '1 mm²', '1,5 mm²'],
            ['5 A (60 W)', '1 mm²', '2,5 mm²', '4 mm²'],
            ['10 A (120 W)', '1,5 mm²', '4 mm²', '10 mm²'],
            ['20 A (240 W)', '2,5 mm²', '10 mm²', '16 mm²'],
            ['40 A (480 W)', '6 mm²', '16 mm²', '35 mm²'],
          ],
        },
      },
      {
        titel: 'Querschnitt erkennen',
        text: 'Die Tabelle gibt Faustwerte für Kupfer bei 12 Volt; die Länge ist die einfache Strecke, Hin- und Rückleiter sind eingerechnet, und es geht dabei höchstens etwa ein halbes Volt verloren. Der Querschnitt ist die Fläche des blanken Kupfers, nicht der Isolation. Ohne Aufdruck schätzt du am Kupferbündel: 1,5 mm² ist etwa so dick wie eine dünne Stricknadel (1,4 mm), 2,5 mm² knapp 2 mm, 6 mm² knapp 3 mm, 16 mm² etwa 5 mm, 35 mm² gut 7 mm. Fundorte: Hausinstallationen haben 1,5 und 2,5 mm², Kochherd-Zuleitungen 2,5 bis 6 mm², Starterkabel und die Batteriekabel im Auto 16 bis 35 mm², Schweisskabel noch mehr. Zu dünn? Zwei oder drei Kabel parallel legen zählt zusammen. Aluminiumkabel (silbern, leicht) eine Stufe dicker wählen.',
      },
      {
        titel: 'Sicherung direkt an die Batterie',
        punkte: [
          'Eine Batterie kann Hunderte Ampere liefern. Scheuert irgendwo ein Kabel durch und berührt Plus Minus, glüht das Kabel auf der ganzen Länge. Die Sicherung ist der dünne Punkt, der dann zuerst durchbrennt, und zwar gewollt.',
          'Sie gehört ins Pluskabel, höchstens eine Handspanne vom Pluspol entfernt. Alles zwischen Pol und Sicherung ist ungeschützt.',
          'Eine Sicherung in die Leitung vom Generator, eine in die Leitung zu den Verbrauchern, besser eine pro Stromkreis.',
          'Die Sicherung schützt das Kabel. Sie wird so gewählt, dass sie etwas mehr als den normalen Strom aushält und weniger, als das Kabel verträgt: Für 5 Ampere Verbrauch an 2,5 mm² passt eine mit 10 Ampere.',
          'Fundort: Jeder Auto-Sicherungskasten hat Dutzende Flachsicherungen von 5 bis 30 Ampere samt Haltern; die Zahl steht drauf. Nimm den ganzen Kasten mit.',
          'Behelf, wenn nichts da ist: ein einzelnes, haardünnes Kupferdrähtchen aus einer Litze, 3 bis 4 cm lang, frei über ein Stück Keramik oder Stein gespannt, nicht über Holz. Es schmilzt je nach Dicke bei etwa 5 bis 15 Ampere. Das ist ungenau, aber unendlich viel besser als nichts.',
          'Nie eine durchgebrannte Sicherung mit einem Nagel, Alufolie oder dickem Draht überbrücken. Brennt sie durch, such zuerst den Grund.',
        ],
      },
      {
        titel: 'Plus, Minus und Verbindungen',
        punkte: [
          'Farben: Rot ist Plus, Schwarz ist Minus (in Fahrzeugen oft Braun). Hast du nur eine Farbe, markiere Plus an beiden Enden mit rotem Band oder einem Knoten.',
          'An der Batterie: Der Pluspol ist etwas dicker und mit + geprägt. Beim Anschliessen zuerst Plus, dann Minus. Beim Abhängen zuerst Minus.',
          'Verpolt angeschlossene Elektronik (Funkgerät, USB-Lader, LED) geht oft sofort kaputt. Glühlampen ist es egal.',
          'Verbindungen sind die Schwachstelle. Blank schaben, fest verdrillen und dann klemmen, schrauben oder löten. Eine lose oder oxidierte Stelle wird heiss wie ein zu dünnes Kabel.',
          'Jede Verbindung isolieren und Kabel so verlegen, dass nichts scheuert: nicht über Blechkanten, nicht durch Türfalze, weg vom Ofen. Draussen in einem Schlauch oder Rohr.',
          'Fühlprobe nach einer Stunde Betrieb: Kabel, Klemmen und Sicherungen dürfen handwarm sein, nicht heiss.',
          'Ein Hauptschalter am Pluskabel gleich nach der Sicherung (Batterietrennschalter aus Lastwagen oder Boot) macht im Notfall alles stromlos.',
        ],
      },
      {
        titel: 'Hände weg von hoher Spannung',
        punkte: [
          'Die Grenze: Über etwa 50 Volt Wechselspannung oder 120 Volt Gleichspannung kann Strom durch den Körper das Herz anhalten. Bei Nässe, für Kinder und für Tiere liegt die Grenze halb so hoch.',
          'Alte Hausinstallationen, Steckdosen, Freileitungen und Trafostationen: nicht anfassen, auch wenn «sicher kein Strom mehr drauf ist». Irgendwo kann jemand einspeisen.',
          'Nie selbst Strom in eine Hausinstallation einspeisen. Du weisst nicht, wo die Leitungen enden und wer dort gerade etwas anfasst.',
          'Wechselrichter machen aus 12 Volt wieder 230 Volt. Der Ausgang ist genauso tödlich wie eine Steckdose. Nur mit unversehrten Kabeln und Steckern brauchen, nie offen verdrahten.',
          'Solaranlagen auf Dächern: Die Module sind in Reihe geschaltet und liefern bei Tageslicht mehrere hundert Volt Gleichspannung, auch wenn alles andere tot ist. Die lassen sich nicht abschalten. Einzelne kleine 12-Volt-Module (Wohnmobil, Weidezaun) sind dagegen harmlos und wertvoll.',
          'Generatoren mit Dauermagneten liefern bei hoher Drehzahl ohne Last schnell über 100 Volt. Erst bremsen, dann anfassen.',
        ],
      },
      {
        titel: 'Wenn jemand am Strom hängt',
        schritte: [
          'Nicht anfassen. Solange die Person Kontakt hat, steht auch sie unter Spannung und du hängst sofort mit dran.',
          'Strom trennen: Stecker ziehen, Schalter oder Sicherung aus, Generator stoppen, Kabel von der Batterie.',
          'Geht das nicht: Stell dich auf etwas Trockenes (Brett, Gummimatte, zusammengelegte trockene Kleider) und schieb oder zieh die Person oder das Kabel mit einem trockenen Holzstiel, einem trockenen Seil oder einem Kleidungsstück weg. Nichts aus Metall, nichts Nasses.',
          'Ansprechen, Atmung prüfen. Atmet die Person nicht normal: sofort Herzdruckmassage, siehe «Erste Hilfe ohne Werkzeug».',
          'Verbrennungen suchen, auch an der Stelle, wo der Strom ausgetreten ist (oft Füsse oder die andere Hand), und wie jede Brandwunde versorgen.',
          'Auch wenn es ihr gut geht: einen Tag ruhen lassen und nicht allein lassen. Nach einem Schlag durch die Brust kann das Herz noch Stunden später stolpern.',
        ],
      },
    ],
    achtung: [
      'Das grösste Risiko im Alltag ist der Kurzschluss direkt an der Batterie: Werkzeug, Ring, Uhrenarmband oder Kette quer über beide Pole wird in einer Sekunde glühend. Schmuck ab, Pole abdecken, isoliertes Werkzeug oder Griff mit Band umwickeln.',
      'Riecht es nach heissem Kunststoff oder ist ein Kabel heiss: sofort abschalten. Das Kabel ist zu dünn oder eine Verbindung ist schlecht.',
      'Brennendes Kabel: zuerst die Batterie abhängen oder den Hauptschalter ziehen, dann löschen. Solange Strom fliesst, zündet es wieder.',
      'Bei allem über 50 Volt gilt: Im Zweifel ist Strom drauf.',
    ],
    tipp: 'Verleg jede Leitung so, als würde sie dein ärgster Feind später kontrollieren: gerade, beschriftet, befestigt. Kabelsalat ist kein Zeichen von Fleiss, sondern die Vorstufe zum Schwelbrand.',
  },

  'kraft-ohne-strom-muehle-saege-pumpe': {
    kurz: 'Oft ist es klüger, die Drehung von Wasserrad, Tier oder Mensch direkt zu nutzen. Mahlen, stampfen, schleifen, sägen und Wasser heben ging jahrhundertelang ohne ein einziges Kabel.',
    abschnitte: [
      {
        titel: 'Erst drehen, dann erst Strom',
        text: 'Jede Umwandlung kostet. Vom Wasserrad über Getriebe, Generator, Batterie und Elektromotor bis zur Mühle kommt höchstens ein Drittel der Kraft an. Treibt das Rad die Mühle direkt über eine Welle oder einen Riemen, sind es neun Zehntel. Und es kann weniger kaputtgehen. Faustregel: Alles, was sich dreht, stampft oder pumpt und in der Nähe des Rads stehen kann, hängst du direkt an. Strom machst du für das, was weit weg ist oder nur mit Strom geht.',
      },
      {
        titel: 'Was ein Wasserrad direkt antreibt',
        punkte: [
          'Getreidemühle: Zwei runde Steine, der obere dreht, das Korn fällt durchs Loch in der Mitte und wandert nach aussen. Braucht eine stehende Welle, also ein Winkelgetriebe (Zapfenrad aus Holz oder das Differential einer alten Autoachse). 100 bis 200 Watt mahlen langsam, aber stetig.',
          'Stampfe: Auf der verlängerten Radwelle sitzen Holznocken (Daumen). Jeder hebt einen senkrechten Stössel an und lässt ihn fallen. Kein Getriebe nötig. Damit quetschst du Hafer und Gerste, stampfst Ölsaat, Hanf, Flachs, Knochen und Gerberrinde und walkst Wollstoff.',
          'Schleifstein: ein runder Sandstein auf einer Welle, per Riemen etwas schneller übersetzt, unten ins Wasser tauchend. Schon mit 50 Watt schärfst du jedes Werkzeug.',
          'Blasebalg: Eine Kurbel oder ein Nocken an der Welle drückt den Balg der Schmiede. Spart einen Menschen.',
          'Säge: Eine Kurbel an der Welle bewegt über eine Stange einen Sägerahmen auf und ab. Ehrlich: Eine Gattersäge braucht 1000 Watt und mehr. Ein kleines Rad sägt Bretter nur sehr langsam; für Brennholz ist die Zweimannsäge schneller.',
          'Butterfass, Waschtrommel, Drehbank, Seilwinde: alles, was eine Kurbel hat, kann am Riemen hängen.',
        ],
      },
      {
        titel: 'Hydraulischer Widder',
        text: 'Der Widder ist eine Pumpe ohne Motor: Er nutzt den Schwung von viel Wasser, das wenig fällt, um wenig Wasser hoch hinaufzudrücken. Wasser schiesst durch ein steifes Rohr hinunter und fliesst durch das offene Stossventil ins Freie. Wird es schnell genug, reisst es das Ventil zu. Die Wassersäule kann nicht bremsen, der Druck schnellt hoch und presst einen Schluck Wasser durch das Druckventil in den Windkessel und die Steigleitung. Dann fällt der Druck, das Stossventil öffnet sich durch sein Gewicht oder eine Feder, und alles beginnt von vorn, 40- bis 90-mal pro Minute, Tag und Nacht. Die Luft im Windkessel federt die Stösse ab. Der grösste Teil des Wassers läuft am Stossventil weg, das ist gewollt.',
      },
      {
        titel: 'Widder bauen und einstellen',
        schritte: [
          'Standort: mindestens 1 m Gefälle zwischen Fassung und Widder und dauernd genug Wasser. Der Widder steht fest verschraubt auf Stein oder Beton unterhalb der Quelle oder Bachfassung.',
          'Triebleitung: ein steifes, gerades Rohr aus Stahl (kein weicher Schlauch, der schluckt den Stoss), 1 bis 2 Zoll dick, mindestens fünfmal so lang wie die Fallhöhe. Bei 2 m Fall also 10 m Rohr oder mehr.',
          'Körper aus Wasserleitungs-Teilen zusammenschrauben: am Ende der Triebleitung ein T-Stück. Nach oben ein Rückschlagventil (Druckventil), darüber der Windkessel, seitlich davon der Abgang zur Steigleitung. Geradeaus das Stossventil.',
          'Stossventil: ein Rückschlagventil, verkehrt eingebaut und beschwert, oder eine Klappe mit Gewicht, die im Ruhezustand offen steht und von der Strömung zugeschlagen wird.',
          'Windkessel: ein senkrechtes, oben dichtes Rohrstück oder eine alte Druckflasche (leerer Feuerlöscher), Inhalt etwa 20- bis 50-mal die Menge eines Stosses. 2 bis 5 Liter reichen für kleine Anlagen.',
          'Steigleitung: ein dünner Schlauch oder ein Rohr (halb so dick wie die Triebleitung) bis zum Brunnentrog oder Fass.',
          'Starten: Triebleitung füllen, Stossventil ein paarmal von Hand hinunterdrücken, bis der Widder von selbst schlägt. Gewicht oder Hub verstellen: Schwerer und längerer Hub heisst langsamere, kräftigere Stösse.',
          'Rechnen: Fördermenge ≈ Triebwasser × Fallhöhe ÷ Förderhöhe × 0,6. Beispiel: 20 Liter pro Minute fallen 2 m und sollen 20 m hinauf. 20 × 2 ÷ 20 × 0,6 = 1,2 Liter pro Minute. Das klingt wenig und sind doch 1700 Liter am Tag.',
          'Wird der Schlag hart und metallisch, ist die Luft im Windkessel verbraucht: abstellen, entleeren, neu starten. Ein nadelfeines Loch im Rohr direkt unter dem Druckventil saugt bei jedem Takt etwas Luft nach.',
        ],
      },
      {
        titel: 'Schöpfrad und Handpumpe',
        punkte: [
          'Schöpfrad: ein unterschlächtiges Rad im Fluss mit Bechern, Büchsen oder Bambusrohren am Kranz. Sie füllen sich unten und leeren sich oben in eine Rinne. Hebt Wasser um knapp den Raddurchmesser, ohne jede Mechanik. Braucht Strömung, kein Gefälle.',
          'Seilpumpe: Ein endloses Seil mit Scheiben aus Gummi oder Leder alle 30 cm läuft von unten durch ein Rohr nach oben, angetrieben über ein Rad mit Kurbel (alte Velofelge). Hebt Wasser aus Brunnen bis 20 m und mehr und ist aus Schrott zu bauen.',
          'Kolbenpumpe (alte Schwengelpumpe aus Garten oder Alp): saugt Wasser höchstens etwa 7 m hoch, das ist Physik, kein Baufehler. Für tiefere Brunnen muss der Kolben unten im Wasser sitzen.',
          'Lederdichtungen und Ventilklappen aus altem Leder oder Autoschlauch schneidest du selbst nach. Vor dem ersten Hub einen Becher Wasser oben hineingiessen, damit das Leder dichtet.',
        ],
      },
      {
        titel: 'Muskelkraft ehrlich gerechnet',
        punkte: [
          'Ein gesunder Mensch leistet auf Dauer etwa 75 bis 100 Watt mit den Beinen, Ungeübte eher 50. Mit den Armen an einer Kurbel ist es etwa die Hälfte. Kurz, für ein paar Sekunden, geht ein Mehrfaches.',
          'Eine Stunde treten am Velo-Generator bringt nach allen Verlusten 40 bis 50 Wattstunden: Licht für einen langen Abend oder drei bis vier Handyladungen. Das kostet dich Essen, etwa eine dicke Scheibe Brot. Als tägliche Stromquelle ist das mager, als Notlösung gut.',
          'Viel besser direkt: Ein Velo ohne Hinterreifen, aufgebockt, treibt über die Felge und einen Riemen eine Getreidemühle, einen Schleifstein, eine Seilpumpe oder eine Dreschtrommel. 75 Watt direkt an der Mühle mahlen in einer Stunde ein paar Kilo Korn.',
          'Tretrad: ein grosses Laufrad, in dem ein oder zwei Menschen gehen. Uralter Antrieb für Kräne und Winden, kräftig und ausdauernd, weil das ganze Körpergewicht arbeitet.',
          'Göpel: Ein Ochse, Pferd oder Esel geht im Kreis und dreht über einen langen Balken eine stehende Welle; ein Winkelgetriebe (alte Autoachse) und eine Welle am Boden bringen die Drehung zur Maschine. Ein Pferd leistet auf Dauer etwa 500 Watt, so viel wie fünf bis sechs Menschen.',
          'Schwungrad: Ein schweres Rad (Steinscheibe, mit Sand gefüllte Felge) auf der Welle gleicht ruckartiges Treten aus und macht Mahlen und Schleifen viel angenehmer.',
        ],
      },
    ],
    achtung: [
      'Offene Wellen, Riemen, Zahnräder und Nocken sind die klassischen Unfallstellen jeder alten Mühle. Kleider eng, Haare zusammengebunden, Kinder weg. Abstellen, bevor du etwas richtest.',
      'Mühlsteine und Schleifsteine mit Rissen können bei hoher Drehzahl zerspringen. Vor dem Aufziehen abklopfen: Ein gesunder Stein klingt hell, ein gerissener dumpf. Nicht schneller laufen lassen als nötig.',
      'Der Widder schlägt mit hohem Druck. Ein alter Feuerlöscher oder Rohr als Windkessel muss unversehrt und rostfrei sein, keine dünnwandigen Kunststoffflaschen.',
      'Wasser aus Bach oder Fluss ist auch nach dem Pumpen kein Trinkwasser. Siehe Kapitel «Wasser».',
    ],
    tipp: 'Wenn der Widder einmal läuft, hörst du ihn bis ins Haus: klack, klack, klack. Das ist das beruhigendste Geräusch, das eine Alp haben kann. Hört es auf, weisst du, dass du nachsehen musst, lange bevor der Trog leer ist.',
  },

  'licht-ohne-steckdose': {
    kurz: 'Eine LED an der 12-Volt-Batterie ist das hellste und sparsamste Licht, das du haben kannst. Daneben gehen Öllampe, Kerze und Kienspan ganz ohne Strom. Offene Flammen brauchen Aufsicht und frische Luft.',
    abschnitte: [
      {
        titel: 'LED an 12 Volt',
        punkte: [
          'Eine LED-Lampe mit 3 bis 5 Watt macht so hell wie früher eine Glühbirne mit 30 bis 40 Watt. An einer halb genutzten Autobatterie brennt sie 70 Stunden und länger.',
          'Fundorte: Innen- und Leseleuchten aus Wohnmobilen, Booten und Lastwagen, LED-Streifen, Tagfahrlichter und Arbeitsscheinwerfer von Fahrzeugen, LED-Spots mit Stiftsockel und Aufdruck «12 V». Fahrzeug-LED vertragen meist 10 bis 30 Volt.',
          'LED haben Plus und Minus. Leuchtet sie nicht, Drähte tauschen.',
          'LED-Lampen für 230 Volt aus dem Haus gehen an 12 Volt nicht.',
          'Nackte Leuchtdioden aus Geräten nie direkt an 12 Volt: Sie brennen sofort durch. Drei weisse LED hintereinander (Plus an Minus) und ein Widerstand von 220 bis 270 Ohm davor gehen an 12 Volt.',
          'Glühlampen aus Autos funktionieren auch, brauchen aber fünf- bis zehnmal so viel Strom: nur für kurze Zeit oder als Prüflampe.',
          'Licht dorthin, wo du es brauchst: eine kleine Lampe tief über dem Tisch statt eine starke an der Decke. Helle Wände oder ein Stück Blech hinter der Lampe verdoppeln die Wirkung.',
        ],
      },
      {
        titel: 'Velodynamo-Licht',
        text: 'Ein Nabendynamo liefert etwa 3 Watt, sobald das Rad gemütlich dreht, genau richtig für eine Velo-LED-Lampe. Mit einem aufgebockten Velo, einer Handkurbel am Vorderrad oder einem kleinen Wasser- oder Windrad hast du Licht ohne Batterie: Dynamo und die zugehörige Velolampe mit zwei Drähten verbinden, fertig. Die Lampe hat alles Nötige eingebaut, viele leuchten dank Standlicht noch ein paar Minuten nach. Ein kleines Bachrädchen mit Nabendynamo gibt so die ganze Nacht ein Orientierungslicht im Stall oder am Weg. Der Seitenläufer-Dynamo, der am Reifen reibt, geht auch, läuft aber schwerer.',
      },
      {
        titel: 'Öllampe mit Docht',
        schritte: [
          'Gefäss: ein niedriges, standfestes Glas, eine Tonschale oder eine Blechdose. Nichts aus Kunststoff.',
          'Docht: ein Streifen reine Baumwolle (altes Leintuch, Schnur, Mopfaden), bleistiftdick gedreht oder geflochten. Kunstfaser schmilzt und taugt nicht.',
          'Dochthalter: Ein Stück Draht zur Spirale biegen, die den Docht senkrecht hält und auf dem Boden steht. Oder ein Blechplättchen mit Loch auf einer Korkscheibe, das auf dem Öl schwimmt.',
          'Öl einfüllen: Rapsöl, Sonnenblumenöl, altes Speiseöl, flüssig gemachtes Schmalz oder Talg. Mit etwas Wasser unter dem Öl sparst du Öl und die Lampe löscht sich selbst, wenn es zur Neige geht.',
          'Der Docht schaut nur 3 bis 5 mm über den Halter, und die Flamme sitzt höchstens 2 cm über dem Ölspiegel. Speiseöl ist dick und steigt nicht hoch. Öl darum rechtzeitig nachfüllen.',
          'Docht mit Öl tränken, eine Minute warten, anzünden. Russt die Flamme, ist der Docht zu lang: kürzen.',
          'Löschen durch Eintauchen des Dochts ins Öl oder mit einem Deckel. Nicht ausblasen, das spritzt.',
        ],
      },
      {
        titel: 'Kerzen aus Talg und Wachs',
        punkte: [
          'Talg ist ausgelassenes, hartes Fett von Rind, Schaf oder Hirsch (Nierenfett ist am besten). Schweinefett ist zu weich für Kerzen, aber gut für die Öllampe.',
          'Auslassen: Fett klein schneiden, mit etwas Wasser bei kleiner Hitze schmelzen, durch ein Tuch giessen, erkalten lassen. Die feste Scheibe abheben. Je sauberer der Talg, desto weniger stinkt und russt die Kerze.',
          'Kerzen ziehen: Baumwolldocht in den flüssigen, nicht zu heissen Talg tauchen, herausziehen, erkalten lassen, wieder tauchen, 20- bis 30-mal, bis die Kerze daumendick ist. Mehrere Dochte an einem Stab gehen gleichzeitig.',
          'Einfacher: Talg in ein Glas oder eine Büchse giessen, Docht in die Mitte, fertig ist das Talglicht.',
          'Bienenwachs ist das Beste: brennt hell, ruhig, tropft kaum und riecht gut. Gleich verarbeiten wie Talg oder eine warme Wachsplatte um den Docht rollen. Wachs fällt beim Imkern an, siehe «Bienen».',
          'Eine daumendicke Kerze brennt etwa eine Stunde pro Zentimeter und gibt weniger Licht als eine kleine LED. Kerzen sind kostbar: Das Fett könntest du auch essen.',
        ],
      },
      {
        titel: 'Kienspan',
        text: 'Kien ist Holz, das mit Harz vollgesogen ist: aus alten Strünken und Astansätzen von Föhre, Fichte oder Lärche. Es ist schwer, glänzt speckig und riecht nach Terpentin. Spalte daraus Späne, etwa 30 cm lang, zwei Finger breit und wenige Millimeter dick. Ein Span brennt 10 bis 20 Minuten mit heller, stark russender Flamme. Klemm ihn schräg mit der Flamme nach unten in einen Halter aus Eisen oder einen gespaltenen Stock, über einer Schale mit Wasser oder Sand, in die die Glut fällt. Das war das Licht der armen Leute über Jahrhunderte: Es kostet nichts, macht aber die Stube schwarz und gehört nicht in Stall und Heuboden.',
      },
      {
        titel: 'Mit dem Tageslicht leben',
        punkte: [
          'Das billigste Licht ist die Sonne. Steh mit ihr auf und leg feine Arbeit (Nähen, Schnitzen, Flicken, Lesen, Wunden versorgen) in die hellen Stunden ans Fenster.',
          'Für den Abend bleibt, was wenig Licht braucht: Erzählen, Singen, Spinnen, Seile drehen, Bohnen auslesen, Planen.',
          'Im Winter ist die Nacht 15 Stunden lang. Früh schlafen spart Licht, Holz und Essen.',
          'Fenster putzen, Wände kalken: Ein heller Raum braucht halb so viel Licht.',
          'Ein Licht für alle statt eines pro Person: gemeinsame Stube, gemeinsame Lampe.',
          'Draussen sehen deine Augen nach 20 bis 30 Minuten im Dunkeln erstaunlich viel. Jeder Blick in eine Flamme oder Lampe macht das wieder zunichte.',
        ],
      },
    ],
    achtung: [
      'Jede offene Flamme steht fest auf Stein, Blech oder Ton, mindestens eine Armlänge weg von Vorhang, Stroh, Heu und Bett, und nie unter einem Regal. Wer den Raum verlässt oder schlafen geht, löscht sie. Im Stall und auf dem Heuboden nur geschlossene Laternen oder LED.',
      'Brennendes Öl oder Fett nie mit Wasser löschen: Es spritzt explosionsartig. Mit einem Deckel, einem nassen, ausgewrungenen Tuch oder Sand ersticken.',
      'In die Öllampe gehören nur Speiseöl und Fett. Benzin, Sprit, Verdünner und Diesel entzünden sich als Ganzes oder explodieren. Petroleum nur in Petroleumlampen.',
      'Flammen verbrauchen Luft und machen Russ. In kleinen, dichten Räumen täglich lüften. Wird dir bei mehreren Flammen oder einem Ofen schwindlig oder bekommst du Kopfweh: sofort an die frische Luft, siehe «Heizen in Unterkünften».',
    ],
    tipp: 'Stell die Kerze oder Öllampe vor einen Spiegel oder ein blankes Blech, und stell sie in einen Teller mit Wasser. Das eine gibt dir doppelt Licht, das andere einen ruhigen Schlaf, falls du doch einmal einnickst.',
  },
};
