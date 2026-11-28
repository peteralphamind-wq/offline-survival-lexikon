// Artikel für das Kapitel «orientierung». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
export default {
  'karte-ohne-elektronik': {
    kurz: 'Eine Papierkarte braucht keinen Akku. Wenn du sie nach dem Gelände ausrichtest und die Höhenlinien lesen kannst, weisst du, wo du bist und was hinter dem nächsten Hügel kommt.',
    brauchst: ['Landeskarte 1:25 000 oder 1:50 000, oder jede andere Karte der Gegend', 'Bleistift', 'Wenn vorhanden: Uhr'],
    abschnitte: [
      {
        titel: 'Wo du eine Karte findest',
        punkte: [
          'In Häusern: im Büchergestell, in der Schublade beim Eingang, im Wanderrucksack. Wanderkarten und Landeskarten haben meist einen roten oder braunen Umschlag, auch ein Schulatlas oder ein Telefonbuch mit Ortsplan hilft.',
          'In Autos: im Handschuhfach und in den Türfächern liegen Strassenkarten. Sie zeigen Dörfer, Strassen, Flüsse und Pässe, aber keine Fusswege und kaum Gelände.',
          'An Bahnhöfen, Postautohaltestellen, Bergbahnstationen, Wanderparkplätzen und Dorfplätzen stehen Tafeln mit Karten der Umgebung. Auch in Berghütten, Tourismusbüros und Gemeindehäusern hängen welche.',
          'Eine Tafel kannst du nicht mitnehmen: Zeichne sie ab. Zuerst die Bäche und Seen, dann Strassen und Wege, dann Dörfer, Hütten und Gipfel mit Namen und Höhenzahl. Norden ist oben, schreib es dazu, ebenso den Massstab-Balken.',
          'Gelbe Wegweiser nennen Ziele und Gehzeiten. Schreib sie dir an jeder Kreuzung in die Skizze.',
        ],
      },
      {
        titel: 'Was die Karte zeigt',
        punkte: [
          'Oben ist Norden. Die Schrift steht aufrecht, wenn Norden oben ist.',
          'Massstab 1:25 000: 4 cm auf der Karte sind 1 km im Gelände. Bei 1:50 000 sind es 2 cm.',
          'Das feine Gitter aus Linien hat Quadrate von 1 km Seitenlänge. Damit schätzt du Distanzen ohne Massstab.',
          'Blau ist Wasser, Grün ist Wald, Schwarz sind Wege, Häuser und Fels, Braun sind die Höhenlinien (im Fels und Geröll schwarz, auf Gletschern blau).',
          'Ausgezogene Linien sind Strassen und breite Wege, gestrichelte sind Fusswege und Pfade.',
        ],
      },
      {
        titel: 'Höhenlinien lesen',
        punkte: [
          'Jede braune Linie verbindet Punkte gleicher Höhe. Zwischen zwei Linien liegen auf der Karte 1:25 000 je nach Gegend 10 oder 20 Höhenmeter, bei 1:50 000 sind es 20. Der Wert steht am Kartenrand.',
          'Linien eng beieinander: steil. Linien weit auseinander: flach.',
          'Bilden die Linien ein V oder U, das bergauf zeigt, ist es ein Tal oder Graben. Oft fliesst dort ein blauer Bach.',
          'Zeigt das V oder U bergab, ist es ein Rücken oder Grat.',
          'Geschlossene Ringe sind eine Kuppe. Die Höhenzahlen in den Linien liest du bergauf: Ihr Kopf zeigt zum Berg, ihr Fuss ins Tal.',
        ],
      },
      {
        titel: 'Karte ausrichten ohne Kompass',
        schritte: [
          'Such dir zwei bis drei auffällige Dinge im Gelände: Kirchturm, Bach, Seeufer, Waldrand, Strasse, Gipfel.',
          'Finde dieselben Dinge auf der Karte.',
          'Dreh die Karte, bis alles auf der Karte gleich liegt wie in der Wirklichkeit. Was im Gelände links von dir ist, ist dann auch auf der Karte links.',
          'Halt die Karte so vor dich und dreh ab jetzt dich um die Karte, nicht die Karte um dich.',
          'Leg den Daumen auf deinen Standort und schieb ihn mit, während du gehst.',
        ],
      },
      {
        titel: 'Standort finden',
        text: 'Am einfachsten stehst du auf einer Linie, die auch auf der Karte ist: ein Weg, ein Bach, ein Waldrand, ein Grat. Dann fehlt nur noch der Punkt auf dieser Linie. Den findest du über etwas Zweites: eine Brücke, eine Wegkreuzung, eine Kurve, die Stelle, wo es steiler wird, oder einen Gipfel genau quer zu dir. Stimmen drei Dinge überein, bist du dort. Stimmt nur eines, such weiter. Die häufigste Falle ist, die Karte so lange zu deuten, bis sie zum Wunsch passt.',
      },
      {
        titel: 'Wie lange brauche ich?',
        punkte: [
          'Auf ebenem Weg: etwa 4 km pro Stunde.',
          'Bergauf: etwa 300 Höhenmeter pro Stunde dazurechnen.',
          'Bergab: etwa 500 Höhenmeter pro Stunde dazurechnen.',
          'Beispiel: 4 km und 600 Höhenmeter Aufstieg sind 1 Stunde plus 2 Stunden. Weil du nicht doppelt so langsam bist, darfst du die kleinere Zahl halbieren: rund 2 ½ Stunden.',
          'Mit schwerem Rucksack, Kindern, Schnee oder weglosem Gelände dauert es deutlich länger. Pausen kommen dazu.',
        ],
      },
      {
        titel: 'Wegweiser in der Schweiz',
        tabelle: {
          kopf: ['Markierung', 'Bedeutung'],
          zeilen: [
            ['Gelb', 'Wanderweg, ohne besondere Anforderungen'],
            ['Weiss-rot-weiss', 'Bergwanderweg: steil, schmal, trittsicher gehen'],
            ['Weiss-blau-weiss', 'Alpinwanderweg: Kletterstellen, Gletscher, nur mit Erfahrung'],
          ],
        },
      },
      {
        titel: 'Ohne Karte: Skizze zeichnen',
        text: 'Hast du keine Karte, zeichne dir selbst eine, sobald du einen Überblick hast: Standort, Bäche mit Fliessrichtung, Wege, auffällige Gipfel, wo die Sonne am Mittag steht. Schreib Gehzeiten zwischen den Punkten dazu. Eine grobe Skizze auf Papier ist besser als ein genaues Bild im Kopf, das unter Stress verschwindet.',
      },
    ],
    achtung: [
      'Im Nebel und bei Nacht stimmt das Gefühl für Richtung nicht mehr. Wenn Karte und Bauchgefühl sich widersprechen, hat fast immer die Karte recht.',
      'Wege auf alten Karten können verschwunden sein, neue Forststrassen fehlen. Bäche, Grate und Gipfel ändern sich nicht: Verlass dich auf die.',
    ],
    tipp: 'Falt die Karte so, dass nur das Stück sichtbar ist, in dem du unterwegs bist, und steck sie in einen durchsichtigen Plastiksack. Eine Karte im Rucksack ist ein Souvenir, eine Karte in der Hand ist ein Werkzeug.',
    stichworte: ['Landkarte', 'Wanderkarte', 'Höhenlinien', 'Massstab', 'wo bin ich', 'Wegweiser', 'Gehzeit', 'Karte finden', 'Weg finden'],
  },

  'kompass-und-magnetnadel': {
    kurz: 'Der Kompass zeigt dir Norden auch im Nebel und bei Nacht. Mit Karte und Kompass gehst du eine Richtung gerade durch. Eine magnetisierte Nähnadel ist ein brauchbarer Notbehelf.',
    brauchst: ['Kompass mit durchsichtiger Platte und drehbarer Dose', 'Karte', 'Notbehelf: Nähnadel, Magnet, Becher mit Wasser'],
    abschnitte: [
      {
        titel: 'Die Teile',
        text: 'Die Nadel dreht sich frei, ihr farbiges Ende (meist rot) zeigt nach Norden. Die Dose um die Nadel lässt sich drehen, am Boden hat sie Nordlinien und eine Nordmarke. Auf der Platte ist ein Pfeil in Längsrichtung: der Marschpfeil. Er zeigt, wohin du gehst.',
      },
      {
        titel: 'Karte nach Norden ausrichten',
        schritte: [
          'Leg die Karte flach hin, weg von Metall.',
          'Leg den Kompass darauf, eine Längskante an einer der Nord-Süd-Linien des Gitters.',
          'Dreh Karte und Kompass zusammen, bis das Nordende der Nadel zum oberen Kartenrand zeigt.',
          'Jetzt liegt die Karte so wie das Gelände. Vergleich Gipfel, Täler und Wege.',
        ],
      },
      {
        titel: 'Richtung von der Karte nehmen',
        schritte: [
          'Leg eine Längskante des Kompasses auf der Karte so an, dass sie deinen Standort mit dem Ziel verbindet. Der Marschpfeil zeigt zum Ziel, nicht zurück.',
          'Halt die Platte fest und dreh die Dose, bis ihre Nordlinien parallel zu den Nord-Süd-Linien der Karte liegen und die Nordmarke zum oberen Kartenrand zeigt. Die Nadel ist dabei egal.',
          'Nimm den Kompass von der Karte und halt ihn waagrecht vor den Bauch, Marschpfeil von dir weg.',
          'Dreh dich mit dem ganzen Körper, bis das Nordende der Nadel genau in der Nordmarke liegt.',
          'Der Marschpfeil zeigt jetzt zu deinem Ziel. Such in dieser Richtung etwas Auffälliges: einen Baum, einen Felsblock.',
          'Geh dorthin, ohne auf den Kompass zu schauen. Dort wiederholst du Schritt 3 bis 5.',
        ],
      },
      {
        titel: 'Kniffe für schlechte Sicht',
        punkte: [
          'Im Nebel dient eine Person als Ziel: Sie geht voraus, du weist sie mit Zurufen in die Linie ein, dann schliesst du auf.',
          'Ziel absichtlich daneben ansteuern: Liegt die Hütte an einem Bach, ziel klar links davon. Triffst du auf den Bach, weisst du sicher, dass du nach rechts musst.',
          'Rückweg: Dreh dich, bis das Südende der Nadel in der Nordmarke liegt. Dann zeigt der Marschpfeil genau zurück.',
          'Zähl Doppelschritte für die Distanz. Die meisten Erwachsenen brauchen auf ebenem Weg 60 bis 70 Doppelschritte für 100 m. Miss deinen Wert einmal auf einer bekannten Strecke.',
        ],
      },
      {
        titel: 'Was die Nadel stört',
        punkte: [
          'Handy, Lautsprecher, Kopfhörer, Magnetverschlüsse an Jacken und Taschen: mindestens eine Armlänge weg.',
          'Messer, Eispickel, Uhr, Gürtelschnalle, Brillengestell aus Stahl.',
          'Auto, Geländer, Stahlbeton, Bahngleise, Hochspannungsleitungen: einige Meter bis einige Dutzend Meter Abstand.',
          'Zeigt die Nadel plötzlich anders, geh ein paar Schritte weiter und miss noch einmal.',
        ],
      },
      {
        titel: 'Notbehelf: Nadel magnetisieren',
        schritte: [
          'Du brauchst eine Nähnadel, Stecknadel oder ein Stück dünnen Stahldraht und einen Magneten. Magnete stecken in Kopfhörern, Lautsprechern, Taschenverschlüssen und Kühlschrankmagneten.',
          'Streich mit derselben Seite des Magneten 30- bis 50-mal über die Nadel, immer vom Öhr zur Spitze. Auf dem Rückweg den Magneten abheben.',
          'Füll einen Becher aus Plastik, Glas oder Holz mit Wasser und stell ihn windgeschützt hin. Magnet und Metall weit weg.',
          'Leg ein kleines Blatt oder ein Stück Rinde aufs Wasser und die Nadel flach darauf. Oder häng die Nadel in der Mitte an einen dünnen Faden.',
          'Wart, bis sie sich nicht mehr bewegt. Sie liegt jetzt in der Nord-Süd-Linie.',
          'Welches Ende nach Norden zeigt, weisst du noch nicht. Prüf es einmal mit der Sonne (am Mittag steht sie im Süden) und markier das Nordende.',
        ],
      },
      {
        titel: 'Wie genau ist der Behelf?',
        text: 'Für die Frage «Ist da Norden oder Osten?» reicht er gut. Für eine genaue Marschrichtung nicht. Die Magnetisierung lässt mit der Zeit nach, also ab und zu neu streichen. Ohne Magnet geht es praktisch nicht: Reiben an Haaren oder Stoff, wie man es manchmal liest, bringt kaum etwas Verlässliches. Die Missweisung, also der Unterschied zwischen magnetischem Norden und Kartennorden, beträgt in der Schweiz zurzeit nur wenige Grad nach Osten und wächst langsam. Jedes Grad macht auf einen Kilometer rund 17 Meter aus. Von Geländepunkt zu Geländepunkt spielt das keine Rolle. Auf langen Strecken im Nebel ziel sicherheitshalber auf eine lange Linie wie einen Weg oder Bach statt auf einen Punkt.',
      },
    ],
    achtung: [
      'Der häufigste Fehler: Kompass verkehrt herum angelegt, und du läufst genau in die Gegenrichtung. Prüf jede Richtung mit dem Gelände oder der Sonne auf «kann das stimmen?».',
      'Ein Kompass sagt dir die Richtung, nicht, ob der Weg dorthin begehbar ist. Felswände und Schluchten zeigt nur die Karte.',
    ],
    tipp: 'Vertrau der Nadel, nicht dem Bauch. Im Nebel läuft jeder Mensch Kreise und ist dabei felsenfest überzeugt, geradeaus zu gehen.',
    stichworte: ['Norden finden', 'Himmelsrichtung', 'Marschrichtung', 'Richtung halten', 'Nebel', 'Nadel', 'Magnet', 'Kompass benutzen'],
  },

  'sterne-und-sonne': {
    kurz: 'Sonne und Sterne zeigen dir die Himmelsrichtung, wenn du Kompass und Karte nicht hast. Die Sonne grob, der Polarstern ziemlich genau. Moos und andere Waldregeln helfen dagegen kaum.',
    abschnitte: [
      {
        titel: 'Die Sonne über den Tag',
        tabelle: {
          kopf: ['Uhrzeit (Winterzeit)', 'Sonne steht im'],
          zeilen: [
            ['etwa 6 Uhr', 'Osten'],
            ['etwa 9 Uhr', 'Südosten'],
            ['etwa 12.30 Uhr', 'Süden'],
            ['etwa 15 Uhr', 'Südwesten'],
            ['etwa 18 Uhr', 'Westen'],
          ],
        },
      },
      {
        titel: 'Was an der Tabelle ungenau ist',
        text: 'Während der Sommerzeit musst du überall eine Stunde dazuzählen: Die Sonne steht dann erst gegen 13.30 Uhr im Süden. Die Tabelle passt nur im Frühling und Herbst. Im Sommer geht die Sonne im Nordosten auf und im Nordwesten unter und steht um 9 Uhr Winterzeit noch fast im Osten. Im Winter geht sie im Südosten auf und im Südwesten unter. Verlässlich ist nur der Mittag: Wenn die Schatten am kürzesten sind, steht die Sonne im Süden, und die Schatten zeigen nach Norden.',
      },
      {
        titel: 'Uhr-Methode',
        schritte: [
          'Du brauchst eine Uhr mit Zeigern. Ohne Zeigeruhr: Zeichne ein Zifferblatt mit der aktuellen Zeit auf Papier oder in den Boden.',
          'Während der Sommerzeit: Stell die Uhr in Gedanken eine Stunde zurück.',
          'Halt die Uhr waagrecht und dreh sie, bis der Stundenzeiger genau zur Sonne zeigt.',
          'Halbier den Winkel zwischen dem Stundenzeiger und der 12, und zwar auf der kürzeren Seite. Diese Mittellinie zeigt nach Süden.',
          'Prüf mit dem Kopf: Am Vormittag muss Süden rechts von der Sonne liegen, am Nachmittag links davon.',
          'Rechne mit einem groben Ergebnis. Im Winter und um Mittag stimmt es recht gut. Im Sommer kann es am Vormittag und Nachmittag um 20 bis 30 Grad danebenliegen, auch weil die Sonne in der Schweiz erst gegen 12.30 Uhr im Süden steht. Gut für «ungefähr dort ist Süden», nicht für eine Marschrichtung über Kilometer.',
        ],
      },
      {
        titel: 'Schattenstab',
        schritte: [
          'Steck einen geraden Stock, etwa einen Meter lang, senkrecht in ebenen, hellen Boden.',
          'Markier die Spitze des Schattens mit einem Stein.',
          'Wart 15 bis 20 Minuten. Der Schatten wandert.',
          'Markier die neue Schattenspitze mit einem zweiten Stein.',
          'Die Linie vom ersten zum zweiten Stein läuft von Westen nach Osten. Der erste Stein ist Westen.',
          'Stell dich mit dem linken Fuss zum ersten und dem rechten Fuss zum zweiten Stein. Du schaust jetzt nach Norden.',
        ],
      },
      {
        titel: 'Polarstern finden',
        schritte: [
          'Such den Grossen Wagen: sieben helle Sterne, vier bilden einen Kasten, drei die gebogene Deichsel. Je nach Jahreszeit und Uhrzeit steht er aufrecht, auf dem Kopf oder auf der Seite.',
          'Nimm die zwei Kastensterne, die am weitesten von der Deichsel entfernt sind, also die hintere Kastenwand.',
          'Verlängere die Linie durch diese zwei Sterne in die Richtung, in die der Kasten offen ist, also weg vom Kastenboden.',
          'Trag den Abstand der zwei Sterne fünfmal ab. Dort steht ein einzelner, mittelheller Stern: der Polarstern. Er ist nicht der hellste am Himmel, steht aber die ganze Nacht am selben Ort, in der Schweiz etwa auf halber Höhe zwischen Horizont und dem Punkt über deinem Kopf.',
          'Fäll von ihm das Lot zum Horizont. Dort ist Norden, auf etwa ein Grad genau.',
          'Leg einen Stock oder zwei Steine in dieser Linie auf den Boden, damit du die Richtung am Morgen noch hast.',
          'Ist der Wagen verdeckt: Auf der anderen Seite des Polarsterns, etwa gleich weit weg, steht die Kassiopeia, fünf Sterne als breites W oder M. Die offene Seite des W zeigt ungefähr zum Polarstern.',
        ],
      },
      {
        titel: 'Moos, Ameisen und andere Mythen',
        punkte: [
          'Moos an der Nordseite: unzuverlässig. Moos wächst dort, wo es feucht und schattig ist, und das ist im Wald oft rundherum, auf der Wetterseite oder am Hang auf der Bergseite.',
          'Ameisenhaufen, Jahrringe, einseitig gewachsene Baumkronen: hängen von Licht, Wind und Hang ab, nicht verlässlich von der Himmelsrichtung.',
          'Schnee bleibt an Nordhängen länger liegen: stimmt im Grossen, über ein ganzes Tal gesehen. Für einen einzelnen Fleck im Wald taugt es nicht.',
          'Orion im Winter: Die drei Gürtelsterne gehen ziemlich genau im Osten auf und im Westen unter. Das stimmt.',
          'Freistehende Bäume sind auf der Wetterseite (bei uns meist West bis Nordwest) oft stärker bemoost und verwittert: ein Hinweis, kein Beweis.',
          'Satellitenschüsseln zeigen in der Schweiz nach Süden bis Südsüdost. Das stimmt recht verlässlich.',
        ],
      },
    ],
    achtung: [
      'Geh nachts nicht nach den Sternen durch unbekanntes, steiles Gelände. Leg die Richtung am Boden fest und brich bei Tageslicht auf.',
      'Zwei schwache Hinweise aus der Natur ergeben keinen starken. Wenn Sonne oder Sterne fehlen und du keinen Kompass hast: bleib, wo du bist, oder folg einer klaren Linie wie einem Weg oder Bach.',
    ],
    tipp: 'Such den Polarstern einmal in einer klaren Nacht vom Balkon aus, wenn nichts davon abhängt. Beim dritten Mal findest du ihn in zehn Sekunden, und er ist seit Jahrtausenden nie zu spät gekommen.',
    stichworte: ['Norden finden', 'Süden', 'Himmelsrichtung ohne Kompass', 'Polarstern', 'Schatten', 'Uhr', 'Moos am Baum', 'Nacht'],
  },

  'spuren-lesen': {
    kurz: 'Spuren sagen dir, wo Menschen gegangen sind, wo Wasser ist und wohin ein Pfad führt. Wichtiger als jede Tierfährte: die eigene Spur lesen und legen, damit du zurückfindest.',
    abschnitte: [
      {
        titel: 'Menschenpfad oder Wildwechsel?',
        punkte: [
          'Menschenweg: bleibt etwa gleich breit, hat Kehren am Hang, abgesägte Äste, Tritte, Stufen, Markierungen, Abfall, Schuhabdrücke.',
          'Wildwechsel: schmal wie ein Fuss, führt unter Ästen auf Hüfthöhe durch, geht gerade den Hang hinauf, verzweigt sich und verliert sich.',
          'Viehweg auf der Alp: viele parallele Wege quer am Hang. Sie führen zu Tränke, Stall oder Zaun, nicht unbedingt ins Tal.',
          'Wird ein Pfad immer schmaler und du musst dich bücken, bist du auf einem Wildwechsel. Geh zurück zur letzten sicheren Stelle.',
        ],
      },
      {
        titel: 'Zeichen, die zu Menschen führen',
        punkte: [
          'Zäune, Weidedrähte, Viehtränken, Holzstapel, Baumstümpfe mit Sägeschnitt.',
          'Strom- und Telefonleitungen: Folg ihnen talwärts, sie enden bei einem Haus.',
          'Fahrspuren und Forststrassen: führen fast immer irgendwann auf eine grössere Strasse.',
          'Glockengeläut, Axtschläge, Hundegebell, Rauchgeruch. Bleib stehen, halt den Atem an und hör eine Minute lang zu.',
          'Nachts: Feuerschein oder Licht im Tal. Merk dir die Richtung an einem Geländepunkt und geh bei Tag.',
        ],
      },
      {
        titel: 'Die eigene Spur',
        punkte: [
          'Dreh dich an jeder Abzweigung um und schau, wie der Weg von der anderen Seite aussieht. So wirst du ihn auf dem Rückweg sehen.',
          'Markier Abzweigungen: Steinmännchen, ein abgeknickter Ast auf Augenhöhe, ein Pfeil aus Ästen am Boden. Immer auf dieselbe Art.',
          'Im Schnee, Schlamm und nassen Gras ist deine Spur der sicherste Rückweg. Bei Schneefall und Wind verschwindet sie innert Minuten.',
          'Merk dir dein Sohlenprofil. Wer im Kreis gelaufen ist, erkennt es an der eigenen Spur.',
        ],
      },
      {
        titel: 'Häufige Trittsiegel',
        tabelle: {
          kopf: ['Tier', 'Abdruck', 'Merkmal'],
          zeilen: [
            ['Reh', '4 bis 5 cm', 'schmal, spitz, zwei Hufhälften'],
            ['Rothirsch', '7 bis 9 cm', 'wie Reh, viel grösser'],
            ['Gämse', 'etwa 6 cm', 'Hälften vorn gespreizt, keilförmig'],
            ['Wildschwein', '5 bis 10 cm', 'hinten zwei Punkte seitlich'],
            ['Fuchs', 'etwa 5 cm', 'oval, Abdrücke in einer Linie'],
            ['Hund', 'je nach Rasse', 'rundlich, Spur im Zickzack'],
          ],
        },
      },
      {
        titel: 'Was Tierspuren dir sagen',
        text: 'Viele Fährten, die zusammenlaufen, führen oft zu Wasser oder zu einer Äsungsfläche, aber nicht zu Menschen. Eine Hundespur neben Schuhabdrücken heisst: Hier war jemand mit seinem Hund unterwegs, Menschen und ein Weg sind nah. Kuhfladen und Schafkot zeigen eine genutzte Alp, und im Sommer ist dort meist ein Hirt oder eine Hütte in der Nähe.',
      },
      {
        titel: 'Wie alt ist eine Spur?',
        punkte: [
          'Frisch: scharfe Kanten, lose Krümel am Rand, im nassen Boden noch glänzend, umgetretenes Gras richtet sich gerade wieder auf.',
          'Älter: Kanten rund, Blätter oder Nadeln hineingefallen, Regentropfen darin, Rand eingetrocknet und rissig.',
          'Im Schnee: frisch ist der Rand pulvrig und scharf. Nach Sonne oder einer Nacht ist er verharscht, rund und grösser, als der Fuss war.',
          'Überleg, wann es zuletzt geregnet oder geschneit hat. Eine Spur über dem Regen ist jünger als der Regen.',
        ],
      },
    ],
    achtung: [
      'Tierpfade führen in den Bergen oft durch Gelände, das für Menschen zu steil ist. Eine Gämse ist kein Wegweiser.',
      'Fremden Fussspuren im Schnee blind zu folgen ist riskant: Du weisst nicht, wohin und wie gut die Person unterwegs war.',
    ],
    tipp: 'Am schönsten lesen sich Spuren am Morgen nach Neuschnee oder Regen, wenn das Licht flach kommt. Geh in die Hocke und schau gegen das Licht: Plötzlich ist der Boden voller Geschichten.',
    stichworte: ['Fährte', 'Fussabdruck', 'Tierspuren', 'Trittsiegel', 'Wildwechsel', 'Pfad', 'Rückweg finden', 'Weg markieren', 'Menschen finden'],
  },

  'gelaendeanalyse': {
    kurz: 'Wer das Gelände liest, findet den sicheren Weg und den guten Lagerplatz. Schau zuerst von oben auf das Ganze, folg dann klaren Linien und meide, was steil, nass oder überhängend ist.',
    abschnitte: [
      {
        titel: 'Zuerst den Überblick holen',
        schritte: [
          'Bleib stehen, sobald du unsicher bist. Setz dich, trink etwas, schätz ab, wie viele Stunden Tageslicht bleiben. Weisst du nicht mehr, wo du bist: zuerst «Verirrt: was jetzt» lesen.',
          'Such einen Punkt mit Aussicht in der Nähe, aber steig nicht in schwieriges Gelände dafür.',
          'Bestimm die grossen Formen: Wo ist das Haupttal, wohin fliesst das Wasser, wo sind Grate, wo Wald, wo Siedlungen?',
          'Leg einen Weg fest, der Stück für Stück an klaren Linien entlangführt, und merk dir drei bis vier Zwischenpunkte.',
          'Überleg den Rückzug: Was mache ich, wenn es dort nicht weitergeht?',
        ],
      },
      {
        titel: 'Leitlinien und Auffanglinien',
        text: 'Eine Leitlinie ist etwas Langes, dem du folgen kannst, ohne dich zu verirren: ein Weg, ein Bach, ein Waldrand, ein Grat, ein Zaun, eine Stromleitung. Eine Auffanglinie liegt quer zu deiner Richtung und fängt dich auf, falls du zu weit gehst: die Talstrasse, der Fluss, das Seeufer. Plan so, dass du immer eine von beiden hast. Rücken und Grate sind meist besser zu begehen als Gräben: Du siehst mehr, es ist trockener, und du landest nicht in einer Schlucht.',
      },
      {
        titel: 'Dem Bach nach ins Tal?',
        text: 'Wasser fliesst zu Tal, und in den Tälern wohnen Menschen. Der Grundsatz stimmt. Aber Bergbäche graben Schluchten mit Wasserfällen und glatten Felsstufen, in denen du weder vor noch zurück kannst. Folg dem Bach deshalb mit Abstand auf dem Rücken daneben und nicht im Bachbett. Wird das Gelände steiler und das Rauschen lauter, such den Weg weiter weg vom Wasser.',
      },
      {
        titel: 'Steilheit einschätzen',
        punkte: [
          'Bis etwa 25 Grad gehst du normal. Um 30 Grad machst du von selbst Kehren. Ab etwa 40 Grad brauchst du die Hände.',
          'Ab 30 Grad können Lawinen abgehen. Das entspricht den steilsten Stellen einer schwarzen Skipiste.',
          'Auf der Karte 1:25 000: Steigt das Gelände auf weniger als 7 mm um 100 Höhenmeter, ist der Hang steiler als 30 Grad. Zähl dafür die Höhenlinien ab, ihr Abstand in Metern steht am Kartenrand.',
          'Von oben wirkt ein Hang flacher, von unten und von vorn steiler, als er ist. Am ehrlichsten siehst du ihn von der Seite.',
          'Nasses Gras, Laub auf Fels und harter Schnee sind schon bei mässiger Neigung Rutschbahnen.',
        ],
      },
      {
        titel: 'Distanz schätzen: Daumensprung',
        schritte: [
          'Streck einen Arm ganz aus, Daumen nach oben.',
          'Schliess das linke Auge und deck mit dem Daumen das Ziel ab.',
          'Wechsle das Auge, ohne den Arm zu bewegen. Der Daumen springt zur Seite.',
          'Schätz, wie viele Meter der Daumen im Gelände gesprungen ist. Nimm etwas Bekanntes als Mass: ein Haus ist etwa 10 m breit, ein Auto 4 bis 5 m lang.',
          'Rechne mal zehn. Sprung von 50 m heisst: Das Ziel ist etwa 500 m weit weg.',
        ],
      },
      {
        titel: 'Gefahren im Gelände erkennen',
        punkte: [
          'Steinschlag: frische, helle Steine auf Schnee oder Wiese, Schutthalden unter Felswänden, Einschläge im Weg. Zügig durchgehen, nicht rasten.',
          'Lawinen: baumlose Schneisen im Wald, alle Bäume in eine Richtung gebogen, Schneekegel am Hangfuss.',
          'Hochwasser: breites Kiesbett, Treibholz weit oberhalb des Wassers, unterspülte Ufer. Nach Gewittern steigt ein Bach in Minuten.',
          'Sumpf: Wollgras, Binsen, schwankender Boden. Am Rand umgehen.',
          'Absturz: Wo du das Gelände unter dir nicht siehst, ist es steiler, als du denkst.',
        ],
      },
      {
        titel: 'Guter Lagerplatz',
        punkte: [
          'Eben, trocken, leicht erhöht. Nicht im Bachbett, nicht in einer Rinne und nicht direkt am Ufer.',
          'Nicht in der Mulde: Dort sammelt sich in klaren Nächten die kalte Luft, und es ist einige Grad kälter als wenige Meter höher.',
          'Nicht unter dürren Ästen und toten Bäumen. Schau nach oben, bevor du dich hinlegst.',
          'Nicht unter Felswänden und nicht im Auslauf von Rinnen.',
          'Windschutz durch Wald, Felsblock oder Geländekante. Auf Kuppen und in Sätteln zieht es am stärksten.',
          'Wasser in der Nähe, aber mit Abstand: zum Holen ein paar Minuten, zum Schlafen ausser Hörweite von Hochwasser.',
        ],
      },
    ],
    achtung: [
      'Steig nie irgendwo ab, wo du nicht wieder hinaufkämst, solange du nicht siehst, wie es unten weitergeht. So enden die meisten Blockierungen im Gebirge.',
      'Abkürzungen durch unbekanntes Steilgelände kosten fast immer mehr Zeit als der Umweg. Im Zweifel zurück auf den letzten bekannten Weg.',
      'Bei Dämmerung nicht mehr in neues Gelände einsteigen. Lagerplatz suchen, solange du noch siehst.',
    ],
    tipp: 'Die beste Frage im Gelände ist nicht «Wo ist der kürzeste Weg?», sondern «Wo würde hier ein alter Hirt mit zwanzig Kühen durchgehen?». Dort ist der Weg, und oft ist er sogar noch da.',
    stichworte: ['Gelände lesen', 'sicherer Weg', 'steil', 'Hang', 'Bach folgen', 'ins Tal', 'Distanz schätzen', 'Lagerplatz', 'Absturz'],
  },

  'notfall-signale': {
    kurz: 'Alle Notzeichen an einem Ort. Das wichtigste: sechs Zeichen pro Minute, eine Minute Pause, wiederholen. Es ruft Menschen in Hör- und Sichtweite: deine Gruppe, Nachbarhöfe, Suchende aus dem Dorf.',
    brauchst: ['Pfeife', 'Lampe oder Feuer', 'Spiegel oder etwas Glänzendes', 'Rettungsdecke oder helle Kleidung'],
    schritte: [
      'Bring dich und Verletzte aus der Gefahr und schütz euch vor Kälte.',
      'Bleib, wo du bist, wenn jemand weiss, wohin du wolltest. Wer bleibt, wird gefunden. Geh nur weiter, wenn dich niemand vermissen wird und du den Weg sicher kennst.',
      'Gib das alpine Notsignal: sechs Zeichen in einer Minute, also alle zehn Sekunden eines. Dann eine Minute Pause. Dann wieder sechs Zeichen.',
      'Nimm, was am weitesten reicht: am Tag Pfeife, Rufen, Winken mit hellem Tuch, Spiegel. In der Nacht Lampe, Feuer und Pfeife.',
      'Wiederhol das Signal, auch wenn lange nichts kommt. Teil dir die Kraft ein: zehn Minuten signalisieren, dann zuhören und ausruhen.',
      'Die Antwort: drei Zeichen pro Minute, also alle zwanzig Sekunden eines, dann eine Minute Pause. Hörst oder siehst du das, hat man dich bemerkt. Gib weiter Signal, damit man dich findet.',
      'Bleib an Ort und Stelle und mach dich sichtbar: helle Kleidung, Rettungsdecke, freie Fläche.',
    ],
    abschnitte: [
      {
        titel: 'Vorher abmachen',
        punkte: [
          'Sag jemandem, wohin du gehst, auf welchem Weg und bis wann du zurück bist. Das ersetzt jedes Telefon: Ohne diese Abmachung sucht dich niemand.',
          'Macht ab, was geschieht, wenn jemand nicht zurückkommt: Wer geht wann los, auf welchem Weg? Nie allein und nicht in der Nacht.',
          'Macht mit den Nachbarhöfen und im Dorf dieselben Zeichen ab: Sechs pro Minute heisst Not, drei pro Minute heisst «gehört, wir kommen».',
          'Legt feste Horchzeiten fest, zum Beispiel bei Tagesanbruch und beim Eindunkeln. Dann steht jemand draussen, horcht und schaut zu den Hängen.',
          'Weichst du vom abgemachten Weg ab, hinterlass ein Zeichen: Pfeil aus Steinen, Zettel, geknickter Zweig.',
        ],
      },
      {
        titel: 'SOS',
        text: 'Drei kurz, drei lang, drei kurz, dann eine Pause und von vorn. Das geht mit Licht, Pfeife oder Klopfen und war weltweit bekannt, viele kennen es noch. Als Schriftzug am Boden: grosse Buchstaben SOS. Nimm das Signal, das ihr abgemacht habt und das du unter Stress sicher hinbekommst.',
      },
      {
        titel: 'Armzeichen auf Distanz',
        tabelle: {
          kopf: ['Zeichen', 'Bedeutung'],
          zeilen: [
            ['Beide Arme schräg hoch (Y)', 'Ja, wir brauchen Hilfe'],
            ['Ein Arm hoch, einer runter (N)', 'Nein, alles in Ordnung'],
          ],
        },
      },
      {
        titel: 'Wenn Menschen dich suchen',
        punkte: [
          'Bleib, wo du bist. Suchende gehen die Wege ab, die du genommen haben könntest. Wer weiterirrt, läuft ihnen davon.',
          'Geh höchstens bis zur nächsten offenen Stelle, die man von Weg, Tal oder Gegenhang einsieht, und richte dich dort ein: Windschutz, Unterlage, Feuer.',
          'Mach dich sichtbar: helle Kleider, Rettungsdecke, Zeichen am Boden, am Tag Rauch, in der Nacht Flamme oder Lampe.',
          'Mach dich hörbar: Notsignal in regelmässigen Abständen und immer, wenn du etwas hörst. Dazwischen still sein und horchen.',
          'Hörst du drei Zeichen pro Minute, antworte sofort und gib weiter Signal. Suchende gehen dem Ton nach, und im Gelände täuscht die Richtung.',
          'Siehst du sie auf Distanz: Arme als Y heisst «Ja, hierher, ich brauche Hilfe». Bleib stehen und renn ihnen nicht durch steiles Gelände entgegen.',
          'Wenn du selbst jemanden suchst: Wie ihr das angeht, steht Schritt für Schritt unter «Verirrt: was jetzt», Abschnitt «Vermisste suchen». Antworte auf ein Notsignal mit drei Zeichen pro Minute.',
          'Winken ohne Not ist ein Hilferuf. Wenn alles gut ist: stehen bleiben, nicht winken, oder klar das N zeigen.',
        ],
      },
      {
        titel: 'Zeichen am Boden',
        tabelle: {
          kopf: ['Zeichen', 'Bedeutung'],
          zeilen: [
            ['V', 'Wir brauchen Hilfe'],
            ['X', 'Jemand ist verletzt oder krank'],
            ['Pfeil', 'Wir sind in diese Richtung gegangen'],
            ['Y', 'Ja'],
            ['N', 'Nein'],
            ['SOS', 'Notlage'],
          ],
        },
      },
      {
        titel: 'Zeichen richtig legen',
        text: 'Mach die Zeichen so gross wie möglich: mindestens zweieinhalb Meter lang, so verlangte es die alte internationale Regel, besser sechs bis zehn, und die Striche so breit wie ein Mensch. Gerade Linien und rechte Winkel fallen von weitem auf, weil die Natur sie kaum macht. Entscheidend ist der Kontrast: dunkle Äste, Steine oder ausgehobene Erde auf Schnee und hellem Boden, helle Steine oder Kleider auf dunkler Wiese. Im Schnee die Buchstaben tief austreten, der Schatten in der Spur macht sie sichtbar. Leg die Zeichen auf eine offene Fläche, die man von Wegen, vom Tal oder vom Gegenhang sieht, am besten an einen Hang. Nicht unter Bäume. Welches Material auf welchem Untergrund auffällt, steht unter «Moos als Warnfarbe».',
      },
      {
        titel: 'Die einzelnen Mittel',
        punkte: [
          'Feuer und Rauch: Aufbau, Platz und drei Feuer unter «Signalfeuer», Rauchfarbe unter «Rauchzeichen-Muster».',
          'Spiegel bei Sonne: das Zielen mit zwei Fingern unter «Spiegel-Signale».',
          'Pfeife und Ersatz dafür: unter «Trillerpfeife und Reichweite».',
          'Handzeichen, Wegzeichen und Nachrichten für die Gruppe: unter «Verständigung ohne Sprache».',
        ],
      },
    ],
    achtung: [
      'Verlass einen Verletzten nur, wenn es keinen anderen Weg gibt, Hilfe zu holen. Lass ihn dann warm eingepackt, geschützt und gut sichtbar zurück und merk dir den Ort genau.',
      'Notsignale ohne Not holen Menschen von ihrer Arbeit und auf gefährliche Wege, und beim nächsten Mal kommt vielleicht niemand. Hast du versehentlich Alarm ausgelöst oder hat sich die Lage erledigt: sofort klar das N zeigen oder jemanden hinschicken.',
      'Hilfe kommt zu Fuss, braucht Stunden oder Tage, und nachts sucht niemand. Richte dich darauf ein, die Nacht zu überstehen: Kälteschutz zuerst.',
    ],
    tipp: 'Die meisten Rucksäcke haben am Brustgurt eine kleine Pfeife in der Schnalle. Schau jetzt nach, ob deiner auch eine hat. Erstaunlich viele Leute laufen seit zehn Jahren mit einer Pfeife vor dem Mund herum und wissen es nicht.',
    stichworte: ['Hilfe rufen', 'Hilfe holen', 'SOS', 'Notruf', 'gefunden werden', 'winken', 'pfeifen', 'vermisst', 'Zeichen geben', 'Alarm'],
  },
};
