// Artikel für das Kapitel «feuer». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
export default {
  'feuerstellen-bauen': {
    kurz: 'Eine gute Feuerstelle steht auf nacktem Boden, windgeschützt und mit Abstand zu allem, was brennt. Zehn Minuten Vorbereitung sparen dir eine Stunde Ärger.',
    brauchst: ['Stock oder Schaufel zum Freiräumen', 'Trockene Steine oder grüne Stämme', 'Wasser oder Erde zum Löschen'],
    schritte: [
      'Platz wählen: eben, windgeschützt, mindestens 3 grosse Schritte weg von Laubhütte, Zelt, Schlafsack, Bäumen und trockenem Gras. Einzige Ausnahme: Vor einem offenen Unterstand aus Stangen oder Plane darf das Feuer auf 2 grosse Schritte an die Dachkante heran, siehe «Notunterschlupf». Nach oben schauen: keine Äste über dem Feuer.',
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
            ['Stern', 'Dicke Äste wie Speichen, innen brennt es', 'Holz sparen, lange Abende mit Wache'],
            ['Grube', 'Feuer in einem knietiefen Loch', 'Wind, Kochen, wenig Lichtschein'],
          ],
        },
      },
      {
        titel: 'Mehr Wärme herausholen',
        text: 'Ein Feuer strahlt nach allen Seiten. Stell auf der Seite gegenüber von dir eine Wand aus gestapelten grünen Stämmen oder Steinen auf, etwa kniehoch und einen Schritt hinter dem Feuer. Sie wirft Wärme zurück und lenkt den Rauch nach oben. Am wärmsten ist es, wenn du auch im Rücken eine Wand hast: einen Felsen oder deinen offenen Unterstand. Die Abstände sind dann: Rückwand, ein Schritt, Feuer, zwei grosse Schritte, Dachkante des Unterstands, dahinter das Bett. Wie du den Unterstand baust, steht unter «Notunterschlupf».',
      },
      {
        titel: 'Feuer in der Nacht',
        punkte: [
          'Offene Flammen brennen nur, solange jemand wach danebensitzt. Wer schläft und keine Wache hat, lässt das Feuer vorher herunterbrennen und deckt die Glut zwei Finger dick mit Asche. Auch das nur bei Windstille, auf freigeräumtem Boden und nie bei Trockenheit: Sonst wird ganz gelöscht.',
          'Mit Wache: Wechselt euch ab, zum Beispiel alle zwei Stunden. Die Wache legt nach, schaut nach Funken und weckt die anderen, wenn Wind aufkommt.',
          'Allein: Mach vor dem Schlafen ein kräftiges Feuer aus Hartholz, wärm dich und heisse Steine oder eine Bettflasche daran auf und nimm die Wärme mit ins Bett. Wie die Glut bis zum Morgen hält, steht unter «Kohle und Glut erhalten».',
          'Vor Laubhütte, Zelt und allem aus Kunstfaser gilt auch für die Glut der Abstand von 3 grossen Schritten.',
        ],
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
    stichworte: ['Lagerfeuer', 'Feuer machen', 'Feuerplatz', 'Feuer löschen', 'Feuer über Nacht', 'neben dem Feuer schlafen', 'Abstand zum Feuer', 'Wärme', 'kalt'],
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
          'Zunderschwamm: der graue, harte, hufförmige Baumpilz an toten oder kranken Buchen und Birken. Brauchbar ist nur die weiche, braune Schicht direkt unter der harten Kruste, sie fühlt sich an wie Wildleder. Sie brennt nicht mit Flamme, glimmt aber lange: gut, um Glut zu halten und zu tragen, siehe «Kohle und Glut erhalten». Trocken und zu Flaum geschabt fängt sie auch Funken.',
          'Trockenes Gras, Farn vom Vorjahr, Waldrebe-Samenwolle, Rohrkolben- und Distelwolle: fangen Funken, brennen aber kurz. Viel davon nehmen.',
        ],
      },
      {
        titel: 'Wenn alles nass ist',
        punkte: [
          'Stehendes Totholz suchen, nicht das am Boden. Tote Äste, die noch am Baum hängen, sind innen trocken.',
          'Armdicke Äste spalten: Das Innere ist trocken. Mit dem Messer davon dünne Späne und Locken schnitzen.',
          'Lockenstab: Nimm ein daumendickes, trockenes Spaltstück, stütz es vorn auf einen Holzklotz und schieb das Messer flach und mit wenig Druck vom Körper weg. Kurz vor dem Ende anhalten, damit die Locke am Holz hängen bleibt. Zwanzig bis dreissig dünne Locken an einem Stab sind Zunder und Anfeuerholz in einem. Mach drei bis vier solche Stäbe, bevor du zündest.',
          'Zunder und Reisig vor dem Regen sammeln und in der Jacke am Körper trocken halten.',
          'Unter dichten Fichten, überhängenden Felsen und umgestürzten Stämmen findest du am ehesten Trockenes.',
        ],
      },
      {
        titel: 'Feuerstahl: so gibt er Funken',
        schritte: [
          'Ein Feuerstahl ist ein grauer Metallstab, meist mit Griff und einem kleinen Stahlplättchen als Schaber. Ist der Stab neu und schwarz, kratz zuerst die Schutzschicht ab, bis er silbern glänzt.',
          'Leg feinen, flauschigen Zunder bereit: Zunderstoff, Birkenrinde, zu Flaum geschabt, Samenwolle, dürres Gras. Auf Holz oder Reisig springt der Funke nicht an.',
          'Stell die Spitze des Stabs schräg mitten in den Zunder und halt ihn dort fest.',
          'Setz den Schaber oder den kantigen Messerrücken (nie die Schneide) steil und fest auf den Stab, nahe am Griff.',
          'Jetzt zieh den Stab mit einem Ruck zu dir zurück, während die Hand mit dem Schaber stehen bleibt. So fallen die Funken genau in den Zunder, und du schlägst dein Nest nicht auseinander.',
          'Fest drücken ist wichtiger als schnell sein. Glimmt oder brennt der Zunder, weiter wie in den Schritten oben.',
        ],
      },
      {
        titel: 'Anzündhilfen zum Mitnehmen',
        punkte: [
          'Feuerzeuge und Zündhölzer sind ein Vorrat, der zu Ende geht. Brauch sie nur, wenn keine Glut da ist, und halt das Feuer am Leben, siehe «Kohle und Glut erhalten».',
          'Zwei Feuerzeuge an verschiedenen Orten, eines davon am Körper. Ein kaltes Gasfeuerzeug zuerst in der Hand oder Hosentasche aufwärmen.',
          'Zündhölzer in einer dichten Dose, zusammen mit der Reibfläche.',
          'Feuerstahl: funktioniert auch nass und nach Jahren und gibt Tausende von Funken. Wie du ihn brauchst, steht im Abschnitt oben.',
          'Leeres Feuerzeug nicht wegwerfen: Das Reibrad gibt weiter Funken. Auf Zunderstoff oder feine Samenwolle gehalten, reicht das für Glut.',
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
    stichworte: ['Feuer machen', 'anzünden', 'anfeuern', 'Feuerzeug leer', 'Zündhölzer', 'Feuerstahl', 'Lockenstab', 'nasses Holz', 'brennt nicht', 'Birkenrinde', 'Feuerstein', 'Kienholz', 'Zunderschwamm'],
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
            ['Buche, Hagebuche', 'lang, heiss, viel Glut', 'Kochen, Glut für die Nacht'],
            ['Eiche', 'sehr lang, zündet schwer', 'Glut halten'],
            ['Esche, Ahorn', 'lang, ruhig, gute Glut', 'Kochen, Heizen'],
            ['Hasel, Erle, Weide', 'rasch, mittlere Wärme', 'Kochfeuer am Tag'],
            ['Pappel, Linde', 'schnell weg, wenig Wärme', 'Nur zum Anfeuern'],
          ],
        },
      },
      {
        titel: 'Was hinter dem Brennwert steckt',
        text: 'Pro Kilo liefert trockenes Holz fast gleich viel Wärme, egal von welchem Baum: etwa 4 Kilowattstunden. Der Unterschied liegt im Gewicht. Ein Buchenscheit ist viel schwerer als ein gleich grosses Fichtenscheit und brennt darum gut anderthalbmal so lang. Frisches Holz besteht etwa zur Hälfte aus Wasser. Das muss zuerst verdampfen, darum gibt nasses Holz kaum Wärme, dafür viel Rauch.',
      },
      {
        titel: 'Vorrat anlegen',
        punkte: [
          'Holz spalten: Gespaltenes trocknet viel schneller als Rundholz mit Rinde.',
          'Luftig stapeln, vom Boden weg (auf zwei Stangen), oben abgedeckt, an den Seiten offen. Am besten an eine sonnige, windige Wand.',
          'Frisch geschlagenes Holz braucht ein bis zwei Jahre, bis es richtig trocken ist. Fichte eher ein Jahr, Buche und Eiche zwei.',
          'Kurzfristig: Feuchte Scheite rund ums Feuer aufstellen und vortrocknen, bevor sie drankommen.',
          'Für eine Winternacht am offenen Feuer mit Wache brauchst du einen Stapel etwa so gross wie du selbst. Rechne grosszügig.',
          'Wie viel Holz ein Ofen über einen ganzen Winter frisst, steht unter «Heizen in Unterkünften».',
        ],
      },
    ],
    achtung: [
      'Kein gestrichenes, lackiertes, imprägniertes oder verleimtes Holz verbrennen, auch keine Spanplatten, Bahnschwellen oder Paletten mit Farbresten. Der Rauch ist giftig, und das Gift landet im Essen.',
      'Nicht auf Eibe, Goldregen, Thuja oder Efeu kochen und keine Spiesse daraus schnitzen. Sichere Spiesse geben Hasel, Buche, Ahorn und Weide.',
      'Funkenwerfer wie Fichte und Lärche brennen Löcher in Schlafsack und Plane. Abstand halten und am Abend Laubholz nehmen.',
      'Nasses und harziges Holz setzt in Ofenrohr und Kamin Russ an, der sich entzünden kann. Siehe «Heizen in Unterkünften».',
    ],
    tipp: 'Merksatz für müde Köpfe: Nadelholz zum Anzünden, Laubholz zum Dranbleiben. Und was beim Brechen knackt wie ein Rüebli, ist trocken genug.',
    stichworte: ['Brennholz', 'welches Holz', 'nasses Holz', 'trockenes Holz', 'Holz stapeln', 'Holzvorrat', 'Scheite', 'Buche', 'Fichte', 'giftiges Holz'],
  },

  'feuerboegen-und-feuerdrills': {
    kurz: 'Feuer durch Reibung funktioniert, ist aber die schwierigste Art, Feuer zu machen. Ohne Übung und knochentrockenes Holz klappt es selten. Der Feuerbogen ist die Methode mit den besten Chancen.',
    brauchst: ['Spindel und Brett aus weichem, trockenem Holz', 'Leicht gebogener Ast, armlang', 'Reissfeste Schnur, etwa 3 bis 5 mm dick (dicker Schuhbändel, Zeltschnur)', 'Handstück aus hartem Holz oder Stein mit Mulde', 'Zundernest und ein Stück Rinde', 'Messer'],
    schritte: [
      'Holz suchen: totes, trockenes Weichholz wie Linde, Weide, Pappel, Hasel oder Fichte. Es stimmt, wenn dein Daumennagel eine Delle hinterlässt, das Holz aber nicht bröselt.',
      'Brett schnitzen: etwa fingerdick, handbreit, flach aufliegend. Spindel schnitzen: daumendick, gerade, so lang wie deine Handspanne, unten stumpf gerundet, oben spitz.',
      'Mit dem Messer eine kleine Mulde bohren, ihre Mitte etwa einen Daumen breit vom Brettrand. Bogen bespannen, Spindel einmal in die Schnur drehen, einbohren, bis die Mulde schwarz ist, raucht und so breit ist wie die Spindel.',
      'Die Kerbe schneiden, an ihr scheitert es am häufigsten: ein Keil wie ein schmales Tortenstück, ein Achtel des Kreises, vom Brettrand bis knapp vor die Mitte der Mulde, durch die ganze Brettdicke, mit sauberen, glatten Wänden. Dort fällt der heisse Holzstaub hinaus und sammelt sich. Rindenstück oder trockenes Blatt unter die Kerbe legen.',
      'Hinknien (für Rechtshänder beschrieben): linker Fuss fest auf das Brett, dicht neben der Mulde. Linke Hand mit dem Handstück drückt die Spindel von oben, das Handgelenk fest am Schienbein abgestützt. Die rechte Hand führt den Bogen. Linkshänder machen alles seitenverkehrt: rechter Fuss aufs Brett, rechte Hand oben, linke am Bogen.',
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
          'Schnur rutscht: straffer spannen oder die Spindel kantig schnitzen. Eine Schnur dünner als 3 mm schneidet ein und reisst, eine dickere als 5 mm greift schlecht.',
          'Staub bleibt in der Mulde liegen statt herauszufallen: Die Kerbe ist zu schmal oder reicht nicht weit genug zur Mitte. Nachschneiden.',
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
    stichworte: ['Feuer ohne Feuerzeug', 'Feuer bohren', 'Reibung', 'Holz reiben', 'Bogen', 'Spindel', 'Lupe', 'Brennglas', 'Batterie Stahlwolle', 'Linkshänder'],
  },

  'kohle-und-glut-erhalten': {
    kurz: 'Glut zu bewahren ist viel einfacher, als jeden Tag neu Feuer zu machen. Mit Hartholz und einer Decke aus Asche hält ein Glutbett über Nacht, mit etwas Glück bis zu einem ganzen Tag.',
    abschnitte: [
      {
        titel: 'Die Regel für die Nacht',
        text: 'Offene Flammen brennen nur, solange jemand wach danebensitzt. Wer schläft und keine Wache hat, lässt das Feuer vorher herunterbrennen und deckt die Glut zwei Finger dick mit Asche. Auch das nur bei Windstille, auf freigeräumtem Boden und nie bei Trockenheit: Sonst wird ganz gelöscht.',
      },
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
      'Ein zugedecktes Glutbett über Nacht im Freien gibt es nur bei Windstille, auf freigeräumtem Boden und nie bei Trockenheit. Kommt in der Nacht Wind auf: aufstehen und löschen.',
      'Glutdose beim Tragen weg vom Körper und nicht in den Rucksack.',
    ],
    tipp: 'Leg am Abend schon Zunder und Reisig für den Morgen trocken neben den Schlafplatz. Mit klammen Fingern und halb offenen Augen willst du nur noch auflegen und pusten.',
    stichworte: ['Feuer über Nacht', 'Feuer am Leben halten', 'Feuer ausgegangen', 'Asche', 'Holzkohle', 'Zunderstoff', 'Glut tragen', 'am Morgen anfeuern'],
  },

  'kochen-auf-dem-feuer': {
    kurz: 'Gekocht wird auf der Glut, nicht in den Flammen. Flammen verrussen den Topf und verbrennen das Essen aussen, während es innen roh bleibt.',
    brauchst: ['Hartholz für Glut', 'Topf oder Pfanne ohne Plastikteile (aus Häusern), zur Not eine ausgebrannte Konservendose', 'Trockene Steine oder grüne Äste als Auflage', 'Langer Stock oder Zange', 'Lappen oder Handschuh'],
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
      'Nicht in verzinktem Blech kochen (Giesskanne, Eimer, Gitter mit mattgrauem, oft blumig gemustertem Überzug): In der Hitze lösen sich giftige Stoffe. Auch nicht in Farbkübeln, Spraydosen oder Kanistern, in denen Chemie war.',
      'Konservendosen sind innen fast immer dünn lackiert. Als Nottopf taugen sie trotzdem, wenn du sie zuerst leer in der Glut ausbrennst, bis nichts mehr raucht, und dann ausscheuerst. So steht es unter «Kochen» im Kapitel Wasser. Für Wasser und Suppe geht das wochenlang. Saures (Essig, Früchte) und alles, was lange köchelt, gehört auf Dauer in einen Topf aus Stahl, Guss oder Email: In Küchen verlassener Häuser findest du welche.',
      'Nasse Steine und Bachsteine können platzen. Geschlossene Konservendosen ebenfalls: vor dem Erhitzen öffnen.',
      'Heisses Fett, das ins Feuer tropft, gibt Stichflammen. Brennendes Fett nie mit Wasser löschen, sondern Deckel drauf.',
      'Kochstelle und Schlafplatz trennen: Essensgeruch lockt Füchse, Mäuse und Marder an. Reste nicht ins Feuer werfen, wenn sie nicht ganz verbrennen.',
      'Spiesse nur aus bekannten, ungiftigen Hölzern, siehe «Holzarten und Brennwert».',
    ],
    tipp: 'Reib den Topf aussen vor dem Kochen mit Seife oder nassem Lehm ein. Der Russ geht nachher fast von selbst ab, und dein Rucksack sieht nicht aus wie ein Kaminfeger.',
    stichworte: ['Essen kochen', 'braten', 'grillieren', 'Topf', 'Pfanne', 'Konservendose', 'Fladenbrot', 'Kartoffeln in der Glut', 'Fleisch durch', 'Suppe'],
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
          'Dann Feuer draussen vor dem offenen Unterstand, zwei grosse Schritte vor der Dachkante, mit Rückwand, die Wärme hineinwirft. Flammen nur mit Wache, zum Schlafen nur zugedeckte Glut: Die Regel steht unter «Feuerstellen bauen».',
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
          'Vor dem Schlafen herunterbrennen lassen. Wenn das Feuer durchbrennen soll, hält jemand Wache. Das ist dieselbe Regel wie draussen: Flammen nur mit Wache.',
        ],
      },
      {
        titel: 'Fremden Ofen und Kamin prüfen',
        schritte: [
          'Bevor du in einer fremden Hütte das erste Mal anfeuerst: Ofen innen und aussen ansehen. Risse im Guss oder in den Ofensteinen, durch die Licht scheint, eine Tür, die nicht schliesst, oder ein durchgerostetes Loch heissen: nicht brauchen oder zuerst mit Lehm flicken.',
          'Dem Rohr vom Ofen bis zur Wand nachgehen. Es muss überall steigen, die Stücke stecken fest ineinander. Klopf mit dem Fingerknöchel daran: Bröselt Rost oder gibt das Blech nach, ist es durch.',
          'In den Kamin schauen: Unten am Kamin (im Keller oder hinter dem Ofen) ist meist ein kleines Putztürchen. Aufmachen, einen Spiegel oder ein blankes Blech schräg hineinhalten und nach oben schauen. Siehst du einen hellen Fleck Himmel, ist er frei. Siehst du nichts: Vogelnest, Laub oder eingestürzte Steine. Dann zuerst fegen wie unten beschrieben.',
          'Rund um Rohr und Kamin nachsehen, ob Holz, Heu, Stoff oder Papier näher als eine Armlänge liegt. Wegräumen.',
          'Zugprobe: Tür und ein Fenster öffnen, ein brennendes Stück Papier oder einen brennenden Span in die Ofentür halten. Zieht es Flamme und Rauch nach hinten ins Rohr, stimmt der Zug. Schlägt der Rauch in den Raum, ist der Kamin verstopft oder noch kalt: eine Handvoll Papier oder Späne ganz hinten im Ofen abbrennen und nochmals prüfen.',
          'Probefeuer: klein anfangen, eine Person geht hinaus und schaut. Rauch muss oben aus dem Kamin kommen und nirgends sonst, nicht aus Fugen, unter dem Dach oder in den Nachbarraum.',
        ],
      },
      {
        titel: 'Ofen im Alltag',
        punkte: [
          'Die zwei Klappen: Die Luftklappe sitzt unten an der Ofentür oder am Aschenfach und lässt Luft ans Feuer. Die Rohrklappe ist ein Drehgriff am Ofenrohr und bremst den Abzug. Nicht jeder Ofen hat beide.',
          'Anfeuern: beide Klappen ganz auf. Zwei, drei Scheite unten, darauf kreuzweise fingerdickes Holz, zuoberst Zunder und Späne. Oben anzünden. Das Feuer brennt sich wie eine Kerze nach unten und raucht viel weniger.',
          'Brennen lassen: Die ersten zehn Minuten (bis das dicke Holz rundum brennt) bleibt alles offen. Erst dann die Luftklappe etwa zur Hälfte schliessen. Die Flammen sollen hell und lebhaft bleiben. Werden sie dunkelrot und träge oder qualmt es aus dem Kamin: mehr Luft.',
          'Rohrklappe: höchstens halb schliessen und nur, wenn das Feuer zu stark zieht. Nie ganz schliessen, solange Flammen oder Glut im Ofen sind. Sonst drückt das Kohlenmonoxid in den Raum.',
          'Nachlegen: wenige Scheite auf die Glut, bevor sie ganz zusammenfällt, dazu die Luft für ein paar Minuten ganz öffnen. Lieber oft wenig als selten viel.',
          'Für die Nacht: letztes Holz mit offener Luft abbrennen lassen, bis nur noch Glut da ist. Dann Luftklappe fast zu, Rohrklappe bleibt offen. Den Ofen nicht mit Holz vollstopfen und drosseln: Das schwelt, macht Gift und verpecht den Kamin.',
          'Asche: In einem Ofen ohne Rost zwei Finger dick liegen lassen, darauf hält die Glut besser. Mit Rost das Aschenfach leeren, bevor die Asche den Rost berührt. Immer in einen Blechkübel mit Deckel, draussen auf Stein oder Erde: Asche versteckt tagelang Glut. Kalte Holzasche heb auf, siehe «Seife und Lauge».',
        ],
      },
      {
        titel: 'Rohr und Kamin reinigen',
        schritte: [
          'Wann: Wenn du täglich heizt, das Ofenrohr alle vier bis sechs Wochen, den Kamin mindestens vor dem Winter und einmal mittendrin. Sofort, wenn der Ofen schlechter zieht, beim Öffnen raucht oder im Rohr eine schwarze, glänzende Kruste sitzt.',
          'Nur bei kaltem Ofen. Tuch vor Mund und Nase, Boden mit einem alten Tuch abdecken.',
          'Ofenrohr: Stück für Stück auseinanderziehen, waagrecht hinaustragen, draussen mit einem Stock ausklopfen und mit einem Büschel Tannreisig an einer Stange durchstossen. Wieder so zusammenstecken, dass das obere Rohrstück im unteren steckt, dann läuft nichts aus den Fugen.',
          'Kamin von oben: Bind an ein Seil, das länger ist als der Kamin, ein dichtes Bündel Tannreisig oder einen Besen aus Reisig, so dick, dass es die Wände rundum streift. Unten dran ein faustgrosser Stein oder ein Stück Kette als Gewicht. Vom Dach aus hinunterlassen und fünf- bis zehnmal auf und ab ziehen. Steig nur auf ein Dach, das trocken ist, und sichere dich mit einem Seil um den Kamin oder über den First. Die Regeln fürs Dach (nie allein, Leiter flach aufs Dach gelegt und über den First angebunden, graue Wellplatten nicht betreten) stehen unter «Langzeitunterkunft».',
          'Geht es nicht aufs Dach: vom Putztürchen aus mit zusammengebundenen Haselruten und einem Reisigbündel an der Spitze von unten stossen.',
          'Den Russ unten am Putztürchen herausschaufeln, in den Blechkübel. Türchen wieder fest schliessen.',
          'Bleibt eine harte, glänzende Schicht (Pech), die sich nicht abbürsten lässt: Das ist der Stoff für einen Kaminbrand. Dann nur noch mit trockenem Holz und viel Luft heizen und öfter fegen.',
        ],
      },
      {
        titel: 'Holzbedarf für einen Winter',
        text: 'Gemessen wird in Ster: ein Stapel, der einen grossen Schritt lang, breit und hoch ist. Als Erfahrungswert braucht ein kleiner, gut gestopfter Raum mit Ofen im Mittelland etwa 5 bis 8 Ster trockenes Holz für einen Winter. Dazu kommen 2 bis 3 Ster im Jahr für Kochen und Wasser. Als Bild: ein Stapel, so hoch wie du, einen Schritt tief und vier bis sieben Schritte lang, für eine zugige Hütte oder über 1000 Meter das Doppelte. Buche und Esche geben pro Ster gut anderthalbmal so viel Wärme wie Fichte. Frisches Holz muss ein bis zwei Jahre trocknen: Im ersten Winter sammelst du darum dürres, stehendes Totholz und holst Holz aus Schöpfen und alten Stapeln. Das Holz für den nächsten Winter schlägst du schon im ersten. Mehr unter «Holzarten und Brennwert» und «Axt, Beil und Säge».',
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
      'Knistert und röhrt es im Ofenrohr und glüht es rot: Kaminbrand. Luftzufuhr am Ofen schliessen, alles Brennbare vom Rohr wegnehmen, hinaus. Nie Wasser in Ofen oder Kamin giessen, der Dampf sprengt ihn. Draussen Wasser und nasse Tücher bereitstellen und Dach und Balken rund ums Rohr beobachten, bis alles kalt ist. Vor dem nächsten Heizen Rohr und Kamin vom Russ reinigen, wie es oben unter «Rohr und Kamin reinigen» steht, und nach Rissen absuchen.',
      'Schwangere, Kinder, Herzkranke und Schlafende trifft das Gas zuerst und am schwersten.',
    ],
    tipp: 'Mit kalten Füssen einschlafen ist unangenehm. Mit warmen Füssen neben einem Holzkohlegrill einschlafen ist das Letzte, was man tut. Im Zweifel: Bettflasche.',
    stichworte: ['Ofen', 'Holzofen', 'Kamin', 'Kaminfeger', 'Kamin putzen', 'Kopfweh', 'Schwindel', 'Rauch im Zimmer', 'Kohlenmonoxid', 'Holz für den Winter'],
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
          'Ein kleines Wachfeuer daneben brennen lassen, immer mit Wache, siehe «Feuerstellen bauen». Dann zündest du das grosse in Sekunden an.',
        ],
      },
      {
        titel: 'Zusätzlich auffallen',
        text: 'Das Feuer ist nur eines von mehreren Zeichen. Alle anderen (sechs Zeichen pro Minute, Armzeichen Y und N, Zeichen am Boden, SOS) stehen an einem Ort beisammen: unter «Notfall-Signale». Wie du den Rauch hell oder dunkel machst, steht unter «Rauchzeichen-Muster», das Blinken mit dem Spiegel unter «Spiegel-Signale».',
      },
    ],
    achtung: [
      'Ein Signalfeuer, das den Wald anzündet, macht aus einem Notfall eine Katastrophe, und du stehst mittendrin. Bei Trockenheit und Wind nur auf Fels, Kies oder Schnee und klein halten.',
      'Wer dein Feuer sieht, kommt zu Fuss und braucht vielleicht Stunden oder einen Tag. Teil dein Holz ein: lieber ein kleines Feuer lange als ein grosses kurz.',
      'Rauch von Plastik und Gummi ist giftig. Windabgewandt stehen.',
      'Ein Notzeichen ohne Not holt Menschen von ihrer Arbeit und auf gefährliche Wege, und beim nächsten Mal kommt vielleicht niemand mehr. Nur im Ernstfall.',
    ],
    tipp: 'Bau das Signalfeuer, solange du noch Kraft und Tageslicht hast, auch wenn du hoffst, es nie zu brauchen. Wenn drüben am Hang endlich jemand auftaucht, willst du nur noch anzünden und nicht erst trockenes Holz suchen.',
    stichworte: ['Hilfe rufen', 'gefunden werden', 'Rauch', 'Notzeichen', 'drei Feuer', 'sichtbar machen', 'Zeichen geben'],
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
          'Immer jemand beim Feuer. Wer weggeht, löscht vorher.',
          'In der Nacht: Offene Flammen brennen nur, solange jemand wach danebensitzt. Wer schläft und keine Wache hat, lässt das Feuer vorher herunterbrennen und deckt die Glut zwei Finger dick mit Asche. Auch das nur bei Windstille, auf freigeräumtem Boden und nie bei Trockenheit: Sonst wird ganz gelöscht.',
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
          'Verbrennung: sofort 10 bis 15 Minuten mit kühlem bis lauwarmem, sauberem Wasser kühlen, etwa wie Brunnenwasser im Sommer, kein Eis und kein Schnee. Langsam aus einem Gefäss darübergiessen oder die Stelle eintauchen. Bei Kindern 5 bis 10 Minuten. Nur die verbrannte Stelle kühlen, den Rest warm halten. Grosse Flächen (mehr als ein ganzer Arm) und Säuglinge nicht kühlen, sie kühlen sonst aus: sauber zudecken und warm halten.',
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
    stichworte: ['Waldbrand', 'es brennt', 'löschen', 'Kleider brennen', 'verbrannt', 'Verbrennung', 'Brandwunde', 'Fett brennt', 'Feuer über Nacht', 'Flucht'],
  },
};
