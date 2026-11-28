// Artikel für das Kapitel «feuer». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
export default {
  'feuerstellen-bauen': {
    kurz: 'Eine gute Feuerstelle steht auf nacktem Boden, windgeschützt und mit Abstand zu allem, was brennt. Zehn Minuten Vorbereitung sparen dir eine Stunde Ärger.',
    brauchst: ['Stock oder Schaufel zum Freiräumen', 'Trockene Steine oder grüne Stämme', 'Wasser oder Erde zum Löschen'],
    schritte: [
      'Platz wählen: eben, windgeschützt, mindestens 3 grosse Schritte weg von Zelt, Unterschlupf, Bäumen und trockenem Gras. Nach oben schauen: keine Äste über dem Feuer.',
      'Boden im Umkreis von gut einem Meter bis auf Erde, Sand oder Fels freikratzen. Laub, Nadeln und Wurzeln müssen weg.',
      'Feuerstelle mit trockenen Steinen einfassen oder eine flache Mulde graben, so tief wie deine Hand breit ist.',
      'Bei nassem Boden oder Schnee eine Unterlage aus armdicken, grünen Ästen dicht nebeneinander legen und das Feuer darauf bauen.',
      'Holz in drei Haufen bereitlegen, bevor du anzündest: Zunder, fingerdickes Anfeuerholz, armdickes Brennholz. Von allem mehr, als du denkst.',
      'Wasser, Erde oder Sand zum Löschen in Griffweite stellen.',
    ],
    abschnitte: [
      {
        titel: 'Welche Form wofür',
        tabelle: {
          kopf: ['Form', 'So geht es', 'Gut für'],
          zeilen: [
            ['Pyramide', 'Hölzer wie ein Zelt aneinanderstellen', 'Anzünden, Licht, schnelle Wärme'],
            ['Gitter', 'Lagen kreuzweise stapeln', 'Viel Glut zum Kochen'],
            ['Stern', 'Dicke Äste wie Speichen, innen brennt es', 'Holz sparen, lange Nacht'],
            ['Grube', 'Feuer in einem knietiefen Loch', 'Wind, Kochen, wenig Lichtschein'],
          ],
        },
      },
      {
        titel: 'Mehr Wärme herausholen',
        text: 'Ein Feuer strahlt nach allen Seiten. Stell auf der Seite gegenüber von dir eine Wand aus gestapelten grünen Stämmen oder Steinen auf, etwa kniehoch und einen Schritt hinter dem Feuer. Sie wirft Wärme zurück und lenkt den Rauch nach oben. Am besten sitzt du zwischen Feuer und einer zweiten Rückwand, etwa einem Felsen oder deinem Unterstand.',
      },
      {
        titel: 'Richtig löschen',
        schritte: [
          'Rechtzeitig kein Holz mehr nachlegen und herunterbrennen lassen.',
          'Glut auseinanderziehen, Wasser darübergiessen, umrühren, nochmals giessen, bis nichts mehr zischt.',
          'Mit dem Handrücken nah über der Asche prüfen. Erst wenn sie kalt ist, darfst du gehen.',
          'Ohne Wasser: Glut mit Erde oder Sand gründlich vermischen, nicht nur zudecken. Unter einer Erdschicht kann Glut tagelang weiterleben.',
        ],
      },
    ],
    achtung: [
      'Bei Trockenheit und Wind springt ein Feuer in Sekunden in den Wald, und niemand kommt löschen. Im Zweifel kein Feuer oder nur in einer festen, gemauerten Feuerstelle. Woran du die Gefahr erkennst, steht unter «Brandschutz».',
      'Steine aus dem Bach oder nasse Steine können in der Hitze platzen. Nur trockene nehmen.',
      'Nie auf Torf, Waldboden mit dicker Nadelschicht oder über Wurzeln feuern: Die Glut frisst sich unterirdisch weiter und kommt Tage später anderswo heraus.',
    ],
    tipp: 'Sammle das Holz, bevor es dunkel wird, und dann nochmals so viel. Kein Mensch hat je am Morgen gesagt: «Schade, wir haben zu viel Holz gehabt.»',
  },

  'zunder-und-anzuendhilfen': {
    kurz: 'Feuer wächst in Stufen: Funke oder Flamme, Zunder, dünnes Reisig, dann erst richtiges Holz. Fast jedes misslungene Feuer hatte zu wenig oder zu feuchten Zunder.',
    brauchst: ['Feuerzeug, Zündhölzer, Feuerstahl oder Glut vom letzten Feuer', 'Zwei Handvoll Zunder', 'Ein armdickes Bündel dünnes, trockenes Reisig', 'Fingerdickes und armdickes Holz'],
    schritte: [
      'Alles Holz bereitlegen, bevor du zündest: Zunder, zündholzdünnes Reisig, bleistiftdickes, daumendickes, armdickes Holz.',
      'Eine trockene Unterlage machen: ein Stück Rinde oder ein paar Äste nebeneinander. Zunder nie direkt auf nassen Boden legen.',
      'Mit dem Rücken zum Wind hinknien und Zunder locker als faustgrosses Nest hinlegen.',
      'Zunder unten auf der Windseite anzünden. Flammen fressen sich nach oben.',
      'Sobald er brennt, eine Handvoll vom dünnsten Reisig locker darüberlegen. Luft muss durchkommen.',
      'Erst wenn das Reisig knackt und richtig brennt, das nächstdickere Holz auflegen. Immer nur eine Stufe dicker.',
      'Raucht es nur: Geduld, sanft von unten hineinblasen, nichts drauflegen.',
    ],
    abschnitte: [
      {
        titel: 'Zunder aus der Natur',
        punkte: [
          'Birkenrinde: die dünnen, papierigen Fetzen aussen. Brennt wegen ihres Öls sogar feucht. Nimm sie von toten Stämmen oder nur die losen Fetzen.',
          'Dürre Fichtenästchen: die toten, zündholzdünnen Zweige ganz unten am Stamm. Sie bleiben auch bei Regen lange trocken und brechen mit einem hellen Knacken.',
          'Harz: Klumpen von Fichte, Föhre oder Lärche brennen lange und heiss. Auf den Zunder legen.',
          'Kienholz: mit Harz vollgesogenes Holz aus alten Föhren- und Fichtenstrünken oder Astansätzen. Riecht stark nach Terpentin, glänzt speckig, brennt wie eine Kerze.',
          'Trockenes Gras, Farn vom Vorjahr, Waldrebe-Samenwolle, Rohrkolben- und Distelwolle: fangen Funken, brennen aber kurz. Viel davon nehmen.',
        ],
      },
      {
        titel: 'Wenn alles nass ist',
        punkte: [
          'Stehendes Totholz suchen, nicht das am Boden. Tote Äste, die noch am Baum hängen, sind innen trocken.',
          'Armdicke Äste spalten: Das Innere ist trocken. Mit dem Messer davon dünne Späne und Locken schnitzen.',
          'Lockenstab: An einem trockenen Stück viele dünne Späne anschneiden, die am Holz hängen bleiben. Das ist Zunder und Anfeuerholz in einem.',
          'Zunder und Reisig vor dem Regen sammeln und in der Jacke am Körper trocken halten.',
          'Unter dichten Fichten, überhängenden Felsen und umgestürzten Stämmen findest du am ehesten Trockenes.',
        ],
      },
      {
        titel: 'Anzündhilfen zum Mitnehmen',
        punkte: [
          'Feuerzeuge und Zündhölzer sind ein Vorrat, der zu Ende geht. Brauch sie nur, wenn keine Glut da ist, und halt das Feuer am Leben, siehe «Kohle und Glut erhalten».',
          'Zwei Feuerzeuge an verschiedenen Orten, eines davon am Körper. Ein kaltes Gasfeuerzeug zuerst in der Hand oder Hosentasche aufwärmen.',
          'Zündhölzer in einer dichten Dose, zusammen mit der Reibfläche.',
          'Feuerstahl: funktioniert auch nass und nach Jahren. Braucht feinen, flauschigen Zunder und etwas Übung.',
          'Wattebausch mit Vaseline eingerieben, falls du beides noch hast: fängt jeden Funken und brennt mehrere Minuten. Ersatz ist Zunderstoff, siehe «Kohle und Glut erhalten».',
          'Kerzenstummel: Die Flamme hält lange genug, um feuchtes Reisig zu trocknen.',
          'Aus alten Beständen auch: Velo-Schlauchstücke, Wachspapier, Handdesinfektionsmittel, Fusseln aus Taschen und Wollsachen.',
        ],
      },
    ],
    achtung: [
      'Kein Benzin, Sprit oder anderes Flüssiges ins Feuer giessen. Die Dämpfe zünden als Stichflamme zurück bis zur Flasche in deiner Hand.',
      'Handdesinfektionsmittel brennt mit fast unsichtbarer Flamme. Nur wenig nehmen, Hände vorher gut abwischen.',
      'Bei Trockenheit und Wind reicht ein Funke im Gras. Boden zuerst freiräumen, siehe «Feuerstellen bauen».',
    ],
    tipp: 'Wenn du denkst, du hast genug Zunder und Reisig, sammle noch einmal so viel. Wer mit dem brennenden Zündholz in der Hand nach dünnen Ästchen sucht, kennt das Gefühl.',
  },

  'holzarten-und-brennwert': {
    kurz: 'Wichtiger als die Holzart ist, dass das Holz trocken ist. Danach gilt: Nadelholz brennt schnell und hell, schweres Laubholz brennt lang und gibt gute Glut.',
    abschnitte: [
      {
        titel: 'Trockenes Holz erkennen',
        punkte: [
          'Es bricht mit einem hellen Knacken. Feuchtes Holz biegt sich und bricht dumpf oder gar nicht.',
          'Zwei Stücke aneinandergeschlagen klingen hell, nicht dumpf.',
          'Es ist leicht, hat Risse an den Enden, und die Rinde löst sich.',
          'Am besten ist stehendes Totholz und tote Äste, die noch am Baum hängen. Was am Boden liegt, ist meist feucht oder morsch.',
          'Morsches Holz, das sich mit dem Daumen eindrücken lässt, glimmt nur und raucht.',
        ],
      },
      {
        titel: 'Die wichtigsten Hölzer',
        tabelle: {
          kopf: ['Holz', 'Brennt', 'Gut für'],
          zeilen: [
            ['Fichte, Tanne', 'schnell, hell, wirft Funken', 'Anfeuern, schnelle Wärme'],
            ['Föhre, Arve', 'schnell, harzig, russt', 'Anfeuern, Kienholz als Zunder'],
            ['Lärche', 'heiss, spritzt stark', 'Wärme, aber nicht nah am Schlafplatz'],
            ['Birke', 'hell, ruhig, auch nicht ganz trocken', 'Alles, Rinde als Zunder'],
            ['Buche, Hagebuche', 'lang, heiss, viel Glut', 'Kochen, Nachtfeuer'],
            ['Eiche', 'sehr lang, zündet schwer', 'Glut halten'],
            ['Esche, Ahorn', 'lang, ruhig, gute Glut', 'Kochen, Heizen'],
            ['Hasel, Erle, Weide', 'rasch, mittlere Wärme', 'Kochfeuer am Tag'],
            ['Pappel, Linde', 'schnell weg, wenig Wärme', 'Nur zum Anfeuern'],
          ],
        },
      },
      {
        titel: 'Was hinter dem Brennwert steckt',
        text: 'Pro Kilo liefert trockenes Holz fast gleich viel Wärme, egal von welchem Baum: etwa 4 Kilowattstunden. Der Unterschied liegt im Gewicht. Ein Buchenscheit ist viel schwerer als ein gleich grosses Fichtenscheit und brennt darum fast doppelt so lang. Frisches Holz besteht etwa zur Hälfte aus Wasser. Das muss zuerst verdampfen, darum gibt nasses Holz kaum Wärme, dafür viel Rauch.',
      },
      {
        titel: 'Vorrat anlegen',
        punkte: [
          'Holz spalten: Gespaltenes trocknet viel schneller als Rundholz mit Rinde.',
          'Luftig stapeln, vom Boden weg (auf zwei Stangen), oben abgedeckt, an den Seiten offen. Am besten an eine sonnige, windige Wand.',
          'Frisch geschlagenes Holz braucht ein bis zwei Jahre, bis es richtig trocken ist. Fichte eher ein Jahr, Buche und Eiche zwei.',
          'Kurzfristig: Feuchte Scheite rund ums Feuer aufstellen und vortrocknen, bevor sie drankommen.',
          'Für eine Winternacht am offenen Feuer brauchst du einen Stapel etwa so gross wie du selbst. Rechne grosszügig.',
        ],
      },
    ],
    achtung: [
      'Kein gestrichenes, lackiertes, imprägniertes oder verleimtes Holz verbrennen, auch keine Spanplatten, Bahnschwellen oder Paletten mit Farbresten. Der Rauch ist giftig, und das Gift landet im Essen.',
      'Nicht auf Eibe, Goldregen, Thuja oder Efeu kochen und keine Spiesse daraus schnitzen. Sichere Spiesse geben Hasel, Buche, Ahorn und Weide.',
      'Funkenwerfer wie Fichte und Lärche brennen Löcher in Schlafsack und Plane. Abstand halten oder für die Nacht Laubholz nehmen.',
      'Nasses und harziges Holz setzt in Ofenrohr und Kamin Russ an, der sich entzünden kann. Siehe «Heizen in Unterkünften».',
    ],
    tipp: 'Merksatz für müde Köpfe: Nadelholz zum Anzünden, Laubholz zum Dranbleiben. Und was beim Brechen knackt wie ein Rüebli, ist trocken genug.',
  },

  'feuerboegen-und-feuerdrills': {
    kurz: 'Feuer durch Reibung funktioniert, ist aber die schwierigste Art, Feuer zu machen. Ohne Übung und knochentrockenes Holz klappt es selten. Der Feuerbogen ist die Methode mit den besten Chancen.',
    brauchst: ['Spindel und Brett aus weichem, trockenem Holz', 'Leicht gebogener Ast, armlang', 'Reissfeste Schnur oder Schuhbändel', 'Handstück aus hartem Holz oder Stein mit Mulde', 'Zundernest und ein Stück Rinde', 'Messer'],
    schritte: [
      'Holz suchen: totes, trockenes Weichholz wie Linde, Weide, Pappel, Hasel oder Fichte. Es stimmt, wenn dein Daumennagel eine Delle hinterlässt, das Holz aber nicht bröselt.',
      'Brett schnitzen: etwa fingerdick, handbreit, flach aufliegend. Spindel schnitzen: daumendick, gerade, so lang wie deine Handspanne, unten stumpf gerundet, oben spitz.',
      'Nahe am Brettrand mit dem Messer eine kleine Mulde bohren. Bogen bespannen, Spindel einmal in die Schnur drehen, einbohren, bis die Mulde schwarz ist und raucht.',
      'Eine Kerbe wie ein Tortenstück vom Rand bis fast in die Mitte der Mulde schneiden. Dort sammelt sich der heisse Holzstaub. Rindenstück darunterlegen.',
      'Hinknien: linker Fuss fest auf das Brett, dicht neben der Mulde. Linke Hand mit dem Handstück drückt die Spindel von oben, das Handgelenk fest am Schienbein abgestützt.',
      'Bogen in langen, ruhigen Zügen über die ganze Länge führen. Erst mässiger Druck, bis es raucht, dann schneller und fester, noch 20 bis 30 Züge.',
      'Aufhören, Spindel wegnehmen. Raucht das Staubhäufchen von selbst weiter, hast du Glut. Ruhig durchatmen, ihr mit der Hand sanft Luft zufächeln, bis sie rot glimmt.',
      'Glut mit der Rinde ins Zundernest kippen, Nest locker schliessen und mit langen, sanften Atemzügen hineinblasen, bis es aufflammt.',
    ],
    abschnitte: [
      {
        titel: 'Wenn es nicht klappt',
        punkte: [
          'Staub hellbraun und grob: zu wenig Druck oder Tempo. Staub soll dunkelbraun bis schwarz und fein wie Kaffeepulver sein.',
          'Es quietscht und glänzt: Die Flächen sind poliert. Etwas Sand in die Mulde oder die Spindelspitze aufrauen.',
          'Spindel springt heraus: Handgelenk fester ans Schienbein, Spindel senkrecht halten, Mulde tiefer vorbohren.',
          'Es raucht oben am Handstück: Dort schmieren mit Fett, Harz, Ohrenschmalz oder einem grünen Blatt. Unten muss es trocken bleiben.',
          'Schnur rutscht: straffer spannen oder die Spindel kantig schnitzen.',
          'Viel Rauch, aber keine Glut: Das Holz ist zu feucht oder zu harzig. Anderes Holz suchen statt weiterschuften.',
        ],
      },
      {
        titel: 'Handdrill und andere Wege',
        text: 'Beim Handdrill quirlst du einen langen, dünnen Stängel zwischen den Handflächen. In unserem feuchten Klima gelingt das nur Geübten mit perfektem Material und kostet Blasen. Einfacher sind andere Notlösungen: Eine Lupe, Brille mit starken Plusgläsern oder ein Fernglas-Objektiv bündelt bei voller Sonne Licht auf dunklen Zunder. Eine Batterie, die noch Strom hat, und feine Stahlwolle oder ein Streifen Kaugummipapier (Alu auf Papier) geben sofort Glut, wenn du beide Pole verbindest.',
      },
    ],
    achtung: [
      'Verlass dich nicht allein auf Reibungsfeuer. Hüte die Glut, spar Feuerzeuge und Zündhölzer und trag einen Feuerstahl mit dir, solange du einen hast. Der Bogen ist für den Tag, an dem alles andere weg ist. Dieser Tag kommt: Üb vorher.',
      'Wenn du nass und ausgekühlt bist, verbrauchst du mit dem Bogen Kraft, die du brauchst. Dann zuerst Windschutz, trockene Kleider und Bewegung, siehe «Notunterschlupf».',
      'Die Schnur leidet stark. Nimm dafür nicht die einzige Schnur, an der dein Unterschlupf hängt.',
    ],
    tipp: 'Üb das an einem trockenen Sommerabend im Garten, nicht zum ersten Mal im Novemberregen. Und wenn die erste Glut kommt: nicht vor Freude draufhusten.',
  },

  'kohle-und-glut-erhalten': {
    kurz: 'Glut zu bewahren ist viel einfacher, als jeden Tag neu Feuer zu machen. Mit Hartholz und einer Decke aus Asche hält ein Glutbett über Nacht, mit etwas Glück bis zu einem ganzen Tag.',
    abschnitte: [
      {
        titel: 'Glut über Nacht halten',
        schritte: [
          'Am Abend zwei bis drei dicke Stücke Hartholz (Buche, Eiche, Esche) durchglühen lassen. Nadelholz verglüht zu schnell.',
          'Glut zu einem kompakten Haufen zusammenschieben, die dicken Stücke dicht aneinander.',
          'Zwei Finger dick mit Asche zudecken. Sie drosselt die Luft, erstickt die Glut aber nicht ganz.',
          'Bei Wind oder Regen flache Steine oder ein grünes Rundholz daneben und darüber legen.',
          'Am Morgen die Asche vorsichtig wegschieben, Glut freilegen, Zunder und dünnes Reisig auflegen und sanft hineinblasen.',
        ],
      },
      {
        titel: 'Feuer wieder wecken',
        punkte: [
          'Glutstücke zusammenschieben, damit sie sich gegenseitig wärmen. Einzelne Kohlen sterben.',
          'Von unten und von der Seite blasen, lang und gleichmässig, nicht stossweise.',
          'Zuerst nur Feines auflegen: Birkenrinde, dürre Fichtenzweiglein, Späne.',
          'Graue Asche ohne rotes Glimmen, aber noch heiss: Mit einem Stock tiefer graben, oft lebt die Glut unten weiter.',
        ],
      },
      {
        titel: 'Glut mitnehmen',
        text: 'Für einen Ortswechsel kannst du Glut tragen: Leg ein paar faustgrosse, durchgeglühte Hartholzkohlen in eine Blechdose mit ein paar Luftlöchern, gebettet in Asche und trockenes, morsches Holz oder Zunderschwamm (der braune Baumpilz an Buchen und Birken). So glimmt sie langsam einige Stunden weiter. Alle halbe Stunde nachsehen, bei Bedarf sanft anblasen oder morsches Holz nachlegen.',
      },
      {
        titel: 'Kohle und Zunderstoff herstellen',
        punkte: [
          'Holzkohle: Schwarze Stücke aus dem Feuer ziehen, bevor sie zu Asche werden, und in Sand, Erde oder mit Wasser löschen. Getrocknet zündet sie leicht und brennt fast rauchlos.',
          'Zunderstoff: Stücke aus reiner Baumwolle (altes T-Shirt, Jeans) in eine Blechdose mit einem kleinen Loch im Deckel legen und ins Feuer stellen. Wenn kein Rauch mehr aus dem Loch kommt, herausnehmen und geschlossen auskühlen lassen.',
          'Der schwarze Stoff fängt den kleinsten Funken und glimmt zuverlässig. Trocken und luftdicht aufbewahren.',
          'Zerstossene Holzkohle brauchst du auch für den Wasserfilter, siehe «Filtern und Reinigen».',
        ],
      },
    ],
    achtung: [
      'Glimmende Glut und Holzkohle geben viel Kohlenmonoxid ab, ein Gas ohne Geruch. Nie eine Glutschale, einen Grill oder zugedeckte Glut in einen geschlossenen Raum, ein Zelt oder eine Schneehöhle nehmen. Siehe «Heizen in Unterkünften».',
      'Asche kann zwei bis drei Tage lang Glut verstecken. Nie in Plastik, Karton oder auf Waldboden kippen. In einen Metallkübel oder auf nackte Erde, und wässern.',
      'Ein Glutbett über Nacht im Freien lässt du nur bei Windstille, auf freigeräumtem Boden und nie bei Trockenheit zurück.',
      'Glutdose beim Tragen weg vom Körper und nicht in den Rucksack.',
    ],
    tipp: 'Leg am Abend schon Zunder und Reisig für den Morgen trocken neben den Schlafplatz. Mit klammen Fingern und halb offenen Augen willst du nur noch auflegen und pusten.',
  },

  'kochen-auf-dem-feuer': {
    kurz: 'Gekocht wird auf der Glut, nicht in den Flammen. Flammen verrussen den Topf und verbrennen das Essen aussen, während es innen roh bleibt.',
    brauchst: ['Hartholz für Glut', 'Topf oder Pfanne ohne Plastikteile', 'Trockene Steine oder grüne Äste als Auflage', 'Langer Stock oder Zange', 'Lappen oder Handschuh'],
    schritte: [
      'Feuer eine halbe bis ganze Stunde vor dem Kochen anzünden, mit Laubholz wie Buche oder Esche.',
      'Herunterbrennen lassen, bis ein dickes, rot glühendes Bett da ist.',
      'Feuerstelle teilen: auf einer Seite weiter Holz verbrennen, auf die andere Seite laufend frische Glut zum Kochen ziehen.',
      'Topf stabil aufsetzen: auf drei flache, trockene Steine, auf zwei grüne Stämme nebeneinander oder an einen Ast gehängt.',
      'Hitze regeln durch Glut zuschieben oder wegziehen, nicht durch Holz nachlegen.',
      'Deckel drauf. Das spart Holz und hält Asche fern.',
    ],
    abschnitte: [
      {
        titel: 'Topf aufhängen und abstellen',
        punkte: [
          'Topfgalgen: eine Astgabel in den Boden rammen, einen langen grünen Ast darüberlegen, hinten mit einem Stein beschweren, Topf vorne anhängen.',
          'Dreibein: drei Stangen oben zusammenbinden, Topf an Draht oder Kette in die Mitte hängen. Höhe regelt die Hitze.',
          'Zwei grüne, armdicke Stämme im spitzen Winkel: am engen Ende steht der kleine Topf, am weiten die Pfanne.',
          'Handprobe: Kannst du die Hand auf Topfhöhe nur 2 bis 3 Sekunden hinhalten, ist es Brathitze. 5 bis 6 Sekunden heisst sanftes Köcheln.',
        ],
      },
      {
        titel: 'Kochen ohne Topf',
        punkte: [
          'In der Glut: Kartoffeln, Randen, Zwiebeln mit Schale direkt in Asche und Glut legen, je nach Grösse 40 bis 60 Minuten. Die schwarze Schale schälst du ab.',
          'Am Spiess: Brotteig, Fisch, kleine Fleischstücke an einem geschälten Haselstock neben, nicht über der Flamme drehen.',
          'Auf dem Stein: Einen flachen, trockenen Stein in der Glut erhitzen, sauber wischen, darauf Fladen, Fleisch oder Fisch braten.',
          'Im Blatt: Fisch in mehrere Lagen grosse, ungiftige Blätter (Pestwurz, Ampfer, Kohl) wickeln und in die Glut betten.',
          'Fladenbrot: Mehl, Wasser, Salz zu festem Teig kneten, flach drücken, direkt auf saubere Glut oder den heissen Stein legen, wenden, Asche abklopfen.',
        ],
      },
      {
        titel: 'Wann es durch ist',
        punkte: [
          'Fleisch und Geflügel: innen nicht mehr rosa, der Saft läuft klar. Wild, Wildschwein und alles Gefundene immer ganz durchgaren.',
          'Fisch: Das Fleisch ist nicht mehr glasig und löst sich leicht von der Gräte.',
          'Lieber kleine Stücke schneiden, die garen sicher durch. Grosse Stücke besser kochen als braten.',
          'Suppe und Eintopf nutzen alles: Fett und Saft bleiben im Topf statt in der Glut.',
        ],
      },
    ],
    achtung: [
      'Nicht in verzinktem Blech (Giesskanne, Eimer, Gitter mit mattgrauem Überzug) und nicht in Dosen mit Farbe oder Kunststoffschicht kochen. In der Hitze lösen sich giftige Stoffe.',
      'Nasse Steine und Bachsteine können platzen. Geschlossene Konservendosen ebenfalls: vor dem Erhitzen öffnen.',
      'Heisses Fett, das ins Feuer tropft, gibt Stichflammen. Brennendes Fett nie mit Wasser löschen, sondern Deckel drauf.',
      'Kochstelle und Schlafplatz trennen: Essensgeruch lockt Füchse, Mäuse und Marder an. Reste nicht ins Feuer werfen, wenn sie nicht ganz verbrennen.',
      'Spiesse nur aus bekannten, ungiftigen Hölzern, siehe «Holzarten und Brennwert».',
    ],
    tipp: 'Reib den Topf aussen vor dem Kochen mit Seife oder nassem Lehm ein. Der Russ geht nachher fast von selbst ab, und dein Rucksack sieht nicht aus wie ein Kaminfeger.',
  },

  'heizen-in-unterkuenften': {
    kurz: 'Feuer im Raum wärmt, kann aber auf zwei Arten töten: durch Brand und durch Kohlenmonoxid, ein Gas, das du weder siehst noch riechst. Sicher heizt du nur mit Rauchabzug und Frischluft.',
    abschnitte: [
      {
        titel: 'Die sichere Reihenfolge',
        punkte: [
          'Zuerst der Körper: trockene Kleider, Mütze, dicke Unterlage, essen, warm trinken. Das bringt mehr als jedes Feuer.',
          'Dann der Raum: klein machen, abdichten, Boden isolieren. Siehe Kapitel «Unterschlupf».',
          'Dann Wärme ohne Flamme: Bettflasche, warme Steine.',
          'Dann Feuer draussen vor dem offenen Unterstand, mit Rückwand, die Wärme hineinwirft.',
          'Feuer drinnen nur in einem Ofen oder an einer Feuerstelle mit funktionierendem Abzug.',
        ],
      },
      {
        titel: 'Wärme ohne Feuer im Raum',
        punkte: [
          'Bettflasche: Heisses Wasser in eine dichte Metall- oder hitzefeste Flasche, in eine Socke stecken, an Bauch oder zwischen die Oberschenkel legen. Hält die halbe Nacht.',
          'Steine: Trockene, faustgrosse Steine neben dem Feuer erwärmen, bis du sie gerade noch kurz anfassen kannst. In ein Tuch wickeln und ins Bett nehmen.',
          'Zusammenrücken: Mehrere Menschen in einem kleinen Raum heizen ihn spürbar auf.',
        ],
      },
      {
        titel: 'Ofen und Feuerstelle im Raum',
        punkte: [
          'Rauch muss oben hinaus: Ofenrohr oder Öffnung am höchsten Punkt. Das Rohr steigt durchgehend an und ragt über das Dach.',
          'Frischluft muss unten hinein: eine handgrosse Öffnung in Bodennähe, die immer offen bleibt. Ein Feuer ohne Zuluft erstickt nicht einfach, es macht Kohlenmonoxid.',
          'Ofen auf Steine, Sand oder Blech stellen. Eine Armlänge Abstand zu Holzwänden, Stoff und Schlafplatz, beim Ofenrohr dasselbe. Wo das Rohr durch Wand oder Dach geht, mit Blech, Lehm oder Stein vom Holz trennen.',
          'Nur trockenes Holz verbrennen und das Feuer mit Luft brennen lassen. Ein gedrosseltes, schwelendes Feuer macht am meisten Gift und Russ.',
          'Offene Feuerstelle nur in hohen Räumen mit Rauchloch im First und nie unter einem Dach aus Laub, Reisig oder Stroh in Reichweite der Funken.',
          'Vor dem Schlafen herunterbrennen lassen. Wenn das Feuer durchbrennen soll, hält jemand Wache.',
        ],
      },
      {
        titel: 'Kohlenmonoxid erkennen',
        text: 'Die ersten Zeichen sind Kopfweh, Schwindel, Übelkeit, Müdigkeit und ein benommenes Gefühl, oft bei mehreren Leuten gleichzeitig. Das fühlt sich an wie eine Grippe oder wie Erschöpfung, und genau das macht es so tückisch: Wer einschläft, wacht vielleicht nicht mehr auf. Wird es draussen an der frischen Luft besser, war es fast sicher das Gas.',
      },
      {
        titel: 'Bei Verdacht sofort',
        schritte: [
          'Alle hinaus an die frische Luft, Tür und Öffnungen aufreissen.',
          'Feuer, Kocher oder Glut ins Freie bringen oder löschen, wenn das ohne langen Aufenthalt im Raum geht.',
          'Betroffene hinlegen, warm halten, ruhig atmen lassen. Nicht mehr anstrengen.',
          'Bewusstlose in die Seitenlage bringen und die Atmung überwachen. Atmet jemand nicht normal: Herzdruckmassage.',
          'Frische Luft ist die einzige Behandlung, die du hast: Betroffene bleiben stundenlang draussen oder in einem gut gelüfteten Raum, warm eingepackt. Auch wer sich schnell erholt, schont sich ein bis zwei Tage. Mehr im Kapitel «Medizin» unter «Erste Hilfe ohne Werkzeug».',
        ],
      },
    ],
    achtung: [
      'Nie einen Grill, eine Glutschale, Holzkohle, einen Gas- oder Benzinkocher, eine Gaslampe oder einen Stromgenerator zum Heizen in Haus, Zelt, Auto, Garage oder Schneehöhle verwenden. Ein offenes Fenster reicht nicht.',
      'Kohlenmonoxid riecht nicht. Kein Rauch heisst nicht keine Gefahr: Saubere Glut ist am gefährlichsten. Eine brennende Kerze ist kein Warngerät.',
      'Kochen im Zelt oder in der Schneehöhle nur im Eingang bei offener Lüftung, kurz und wach.',
      'Kerzen wärmen eine Schneehöhle ein wenig, brauchen aber eine offene Lüftung und einen sicheren Stand. Vor dem Schlafen löschen.',
      'Knistert und röhrt es im Ofenrohr und glüht es rot: Kaminbrand. Luftzufuhr am Ofen schliessen, alles Brennbare vom Rohr wegnehmen, hinaus. Nie Wasser in Ofen oder Kamin giessen, der Dampf sprengt ihn. Draussen Wasser und nasse Tücher bereitstellen und Dach und Balken rund ums Rohr beobachten, bis alles kalt ist. Vor dem nächsten Heizen das Rohr vom Russ reinigen.',
      'Schwangere, Kinder, Herzkranke und Schlafende trifft das Gas zuerst und am schwersten.',
    ],
    tipp: 'Mit kalten Füssen einschlafen ist unangenehm. Mit warmen Füssen neben einem Holzkohlegrill einschlafen ist das Letzte, was man tut. Im Zweifel: Bettflasche.',
  },

  'signalfeuer': {
    kurz: 'Ein Signalfeuer macht dich sichtbar: am Tag mit dichtem Rauch, in der Nacht mit heller Flamme. Drei Feuer nebeneinander oder im Dreieck sind das alte Notzeichen. Sehen sollen es die eigene Gruppe, Nachbarhöfe und Suchende.',
    brauchst: ['Trockenes Holz und viel Zunder', 'Grüne Äste, feuchtes Laub oder Gras für Rauch', 'Feuerzeug, griffbereit und trocken', 'Abdeckung gegen Regen'],
    schritte: [
      'Platz wählen, den man von weit sieht, vom Tal und vom Gegenhang: Lichtung, Kuppe, Alpweide, Seeufer, Kiesbank. Nicht unter Bäumen.',
      'Boden im Umkreis von zwei Schritten bis auf die Erde freiräumen.',
      'Feuer fertig aufschichten, aber noch nicht anzünden: unten viel Zunder und Reisig, darüber trockenes Holz als luftige Pyramide.',
      'Daneben einen grossen Haufen Rauchmaterial legen: grüne Tannenäste, feuchtes Laub, Gras, Moos.',
      'Den Stoss mit Rinde, Plane oder Ästen gegen Regen abdecken, Feuerzeug in der Hosentasche behalten.',
      'Sobald du Leute hörst oder siehst, oder zur Zeit, die ihr für Zeichen abgemacht habt: anzünden. Wenn es gut brennt, am Tag das Grünzeug auflegen.',
      'Wenn du genug Holz und Platz hast: drei Feuer bauen, je etwa 25 grosse Schritte auseinander, in einer Linie oder als Dreieck.',
    ],
    abschnitte: [
      {
        titel: 'Tag und Nacht',
        punkte: [
          'Am Tag zählt Rauch. Weisser Rauch aus grünem Reisig und feuchtem Laub hebt sich gut vom dunklen Wald ab.',
          'Vor Schnee oder hellem Fels sieht man dunklen Rauch besser. Den geben Gummi, Plastik oder Öl. Nur im echten Notfall und nicht einatmen.',
          'In der Nacht zählt Flamme: trockenes, dünnes Holz und Harz geben helles Licht.',
          'Bei Nebel, tiefer Wolkendecke oder starkem Wind verpufft Rauch. Spar das Material für einen besseren Moment.',
          'Ein kleines Wachfeuer daneben durchbrennen lassen, dann zündest du das grosse in Sekunden an.',
        ],
      },
      {
        titel: 'Zusätzlich auffallen',
        punkte: [
          'Alpines Notsignal: sechs Zeichen pro Minute (Pfiff, Ruf, Lichtblitz), dann eine Minute Pause, wiederholen. Die Antwort sind drei Zeichen pro Minute.',
          'Auf Sichtdistanz zu Menschen: Beide Arme schräg nach oben wie ein Y heisst «Ja, wir brauchen Hilfe». Ein Arm oben, einer unten heisst «Nein».',
          'Spiegel, blankes Blech oder Rettungsdecke werfen Sonnenlicht kilometerweit.',
          'Bunte Kleider, Rettungsdecke oder Zeichen aus Ästen und Steinen auf offenem Boden auslegen, möglichst gross und kantig.',
          'Mehr dazu im Kapitel «Orientierung» unter «Notfall-Signale».',
        ],
      },
    ],
    achtung: [
      'Ein Signalfeuer, das den Wald anzündet, macht aus einem Notfall eine Katastrophe, und du stehst mittendrin. Bei Trockenheit und Wind nur auf Fels, Kies oder Schnee und klein halten.',
      'Wer dein Feuer sieht, kommt zu Fuss und braucht vielleicht Stunden oder einen Tag. Teil dein Holz ein: lieber ein kleines Feuer lange als ein grosses kurz.',
      'Rauch von Plastik und Gummi ist giftig. Windabgewandt stehen.',
      'Ein Notzeichen ohne Not holt Menschen von ihrer Arbeit und auf gefährliche Wege, und beim nächsten Mal kommt vielleicht niemand mehr. Nur im Ernstfall.',
    ],
    tipp: 'Bau das Signalfeuer, solange du noch Kraft und Tageslicht hast, auch wenn du hoffst, es nie zu brauchen. Wenn drüben am Hang endlich jemand auftaucht, willst du nur noch anzünden und nicht erst trockenes Holz suchen.',
  },

  'brandschutz': {
    kurz: 'Ein Feuer ist nur gut, solange du es beherrschst. Räum den Boden frei, halte Löschmittel bereit, lass es nie allein und lösche es, bis die Asche kalt ist.',
    abschnitte: [
      {
        titel: 'Grundregeln im Freien',
        punkte: [
          'Die Waldbrandgefahr schätzt du jetzt selbst ein, die Zeichen stehen unten. Ist es trocken: nur noch in festen, gemauerten Feuerstellen feuern, bei grosser Dürre im Freien gar nicht.',
          'Kein Feuer bei starkem oder böigem Wind, auch nicht bei Föhn.',
          'Boden freiräumen, Abstand zu Bäumen, Gras und Unterschlupf halten. Siehe «Feuerstellen bauen».',
          'Feuer klein halten. Du brauchst Wärme, keinen Scheiterhaufen.',
          'Immer jemand beim Feuer. Wer weggeht oder schläft, löscht vorher.',
          'Löschen: giessen, rühren, giessen, mit dem Handrücken fühlen. Kalt heisst fertig.',
        ],
      },
      {
        titel: 'Gefahr ohne Aushang erkennen',
        punkte: [
          'Es hat seit über einer Woche nicht geregnet.',
          'Laub und Gras rascheln und zerbröseln in der Hand, Moos ist hart und spröde.',
          'Bäche führen wenig Wasser, der Boden hat Risse.',
          'Föhn oder Bise weht, die Luft ist auffallend trocken.',
          'Im Frühling vor dem Austrieb brennen dürres Gras und Laub besonders leicht, vor allem an Südhängen.',
        ],
      },
      {
        titel: 'Wenn das Feuer ausbricht',
        schritte: [
          'Sofort handeln, solange die Fläche kleiner ist als ein Tisch: Wasser, Erde oder Sand darauf, Ränder mit grünen Ästen oder nasser Jacke ausschlagen, von aussen nach innen.',
          'Laut warnen. Alle anderen weg vom Feuer.',
          'Ist es nach einer Minute nicht kleiner geworden: aufhören und fliehen.',
          'Alle in der Nähe warnen: rufen, pfeifen, Glocke läuten, Boten zu den Nachbarhöfen. Eine Feuerwehr kommt nicht. Gemeinsam schützt ihr, was dem Feuer im Weg steht: Brennbares um Haus und Stall wegräumen, Dächer nässen, Tiere hinauslassen.',
          'Flucht: quer zum Wind und hangabwärts, auf Fels, Geröll, Strasse, Wasser oder bereits abgebrannte Fläche. Nie hangaufwärts und nicht in enge Gräben.',
        ],
      },
      {
        titel: 'Feuer in Hütte und Unterkunft',
        punkte: [
          'Fluchtweg freihalten und im Dunkeln finden können. Schuhe und Jacke beim Ausgang.',
          'Kübel mit Wasser oder Sand und eine Wolldecke neben der Feuerstelle.',
          'Kerzen und Lampen auf festen, nicht brennbaren Untergrund stellen, weg von Vorhang, Heu und Schlafsack. Vor dem Schlafen löschen.',
          'Asche nur in Metallgefässe, draussen abstellen.',
          'Nasse Kleider nicht direkt über Ofen oder Feuer hängen. Eine Armlänge Abstand.',
          'Brennt es und das Löschen gelingt nicht sofort: alle hinaus, Tür hinter dir zuziehen, draussen bleiben.',
        ],
      },
      {
        titel: 'Wenn Kleider oder Fett brennen',
        punkte: [
          'Brennende Kleider: nicht rennen. Hinlegen und am Boden rollen, oder jemand erstickt die Flammen mit Decke oder Jacke, vom Kopf weg nach unten.',
          'Brennendes Fett oder Öl: Deckel drauf, vom Feuer nehmen. Nie Wasser, das gibt eine Feuerwolke.',
          'Verbrennung: sofort 10 bis 15 Minuten mit handwarmem, sauberem Wasser kühlen (15 bis 20 Grad, nicht eiskalt, kein Eis), bei Kindern 5 bis 10 Minuten. Nur die verbrannte Stelle kühlen, den Rest warm halten. Grosse Flächen (mehr als ein ganzer Arm) und Säuglinge nicht kühlen, sie kühlen sonst aus: sauber zudecken und warm halten.',
          'Festgeklebte Kleider nicht abreissen, Blasen nicht aufstechen, sauber und locker abdecken. Weiter im Kapitel «Medizin» unter «Salben und Umschläge».',
        ],
      },
    ],
    achtung: [
      'Feuer läuft bergauf viel schneller, als ein Mensch rennen kann. Darum nie oberhalb eines Brandes bleiben.',
      'Rauch ist gefährlicher als Flammen. In verrauchten Räumen tief am Boden bleiben, nasses Tuch vor Mund und Nase, hinaus.',
      'Verbrennungen grösser als die Handfläche des Betroffenen mit Blasen, im Gesicht, an Händen, Füssen, Gelenken oder im Schritt, und alle Verbrennungen mit weisser, lederartiger oder verkohlter Haut sind schwer, bei Kindern schon bei kleineren Flächen. Sauber abdecken, warm halten, in kleinen Schlucken viel trinken lassen und die erfahrenste Person holen, die ihr habt. Wie du weiterpflegst und wo die Grenze ist, steht im Kapitel «Medizin» unter «Salben und Umschläge».',
      'Ein Waldbrand nimmt nicht nur dir etwas, sondern allen: Holz, Wild, Weide und vielleicht das Dach der Nachbarn. Löschen kann ihn niemand mehr.',
    ],
    tipp: 'Bevor du anzündest, stell dir eine einzige Frage: «Womit lösche ich das, und zwar jetzt gleich?» Wenn dir nichts einfällt, ist die Antwort: noch nicht anzünden.',
  },
};
