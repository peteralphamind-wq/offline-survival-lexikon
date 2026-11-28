// Artikel für das Kapitel «jagd». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
const NOT = 'In der Schweiz ist Jagen und Fallenstellen ohne Berechtigung verboten, Schlingen und fast alle Fallen sind es auch für Jäger. Das hier ist Wissen für echte Not, wenn es ums Überleben geht und keine Hilfe erreichbar ist. Mehr dazu im Kapitel «Recht».';

export default {
  'fallenarten-nach-tier': {
    kurz: 'Welche Falle zu welchem Tier passt und was sich überhaupt lohnt. Ehrlich gesagt: Kleine Tiere und Fische bringen mehr als der Traum vom Reh.',
    abschnitte: [
      {
        titel: 'Zuerst rechnen',
        text: 'Fallenstellen kostet Kraft: Material suchen, bauen, zweimal am Tag kontrollieren. Auch geübte Leute fangen mit zehn Fallen oft nur alle paar Tage etwas. Wenn du Wasser in der Nähe hast, bringt Fischen meist mehr, und Sammeln (Nüsse, Wurzeln, Beeren) fast immer. Fallen sind eine Ergänzung, die für dich arbeitet, während du etwas anderes tust. Verlass dich nie nur darauf.',
      },
      {
        titel: 'Tier und Falle',
        tabelle: {
          kopf: ['Tier', 'Falle', 'Wo', 'Aussicht'],
          zeilen: [
            ['Mäuse, Ratten', 'Drückfalle, Eimerfalle', 'Vorräte, Mauern, Scheunen', 'gut'],
            ['Fische', 'Reuse, Legeleine', 'Bach, Seeufer', 'gut'],
            ['Krebse', 'Reuse mit Köder', 'Bach, Weiher, nachts', 'gut, wo es sie hat'],
            ['Hase', 'Schlinge am Wechsel', 'Hecken, Waldrand, Feld', 'mittel bis schwach'],
            ['Tauben, Krähen', 'Kastenfalle, Stülpkorb', 'Felder, Höfe, Plätze', 'mittel'],
            ['Marder, Fuchs', 'Kastenfalle', 'Scheunen, Bachläufe', 'schwach, sehr schlau'],
            ['Reh, Wildschwein', 'keine', '–', 'lass es'],
          ],
        },
      },
      {
        titel: 'Die Kastenfalle zuerst',
        text: 'Eine Kastenfalle ist eine Kiste oder ein Drahtkäfig mit Falltür: Das Tier geht zum Köder, tritt auf ein Brettchen oder zieht an einer Schnur, die Tür fällt zu. Sie fängt lebend und unverletzt. Das ist ihr grosser Vorteil: Eine Katze, einen Igel, ein Eichhörnchen oder ein anderes geschütztes Tier lässt du einfach wieder laufen. Wenn du Bretter, Draht oder eine alte Kiste hast, bau immer zuerst diese.',
      },
      {
        titel: 'Finger weg von diesen',
        punkte: [
          'Reh, Hirsch, Gämse, Wildschwein: Ohne Gewehr verletzt du sie nur. Sie leiden tagelang, und ein verletztes Wildschwein ist für dich gefährlich.',
          'Geschützte Säugetiere: Eichhörnchen, Igel, Siebenschläfer und Haselmaus, Fledermäuse, Biber, Fischotter, Luchs, Wolf, Bär, Wildkatze.',
          'Geschützte Vögel: alle Greifvögel und Eulen, Reiher, Störche, Schwäne und fast alle Singvögel. Jagdbar sind nur wenige Arten wie Krähen, Elster, Eichelhäher, Ringeltaube und Stockente. Ein Singvogel bringt ohnehin nur ein paar Gramm Fleisch.',
          'Alle Frösche, Kröten, Molche, Salamander, Schlangen und Eidechsen. Froschschenkel sind keine Notnahrung.',
          'Die einheimischen Krebse: Edelkrebs, Dohlenkrebs und Steinkrebs sind bedroht und vielerorts ganz geschützt (siehe «Jagd ohne Gewehr»).',
          'Haustiere und Nutztiere anderer Leute. Die gehören jemandem, der sie auch braucht.',
        ],
      },
    ],
    achtung: [
      NOT,
      'Bau nichts, was einen Menschen, ein Kind oder einen Hund verletzen kann: keine Gruben, keine Spiesse, keine schweren Schlagfallen, nichts auf Wegen.',
      'Stell nur so viele Fallen, wie du morgens und abends sicher kontrollieren kannst.',
    ],
    tipp: 'Die beste Falle im Notfall ist oft die langweiligste: ein Eimer im Vorratsraum. Mäuse kommen von selbst zu dir, dem Hasen musst du nachlaufen.',
  },

  'schlingen-und-drueckfallen': {
    kurz: 'Schlinge und Drückfalle sind die zwei einfachsten Fallen aus dem Survival-Handbuch. Beide funktionieren nur sauber gebaut, und beide können Tiere quälen, wenn du pfuschst.',
    brauchst: ['Dünner Draht (Blumendraht, Litze aus einem Kabel) oder feste Schnur', 'Messer', 'Flacher, schwerer Stein', 'Drei gerade Stöcke, fingerdick', 'Köder'],
    abschnitte: [
      {
        titel: 'Was sie tun',
        text: 'Die Schlinge ist eine Drahtschlaufe, die sich zuzieht, wenn ein Tier hindurchläuft. Die Drückfalle ist ein schwerer Stein, der auf drei Stöcken ruht und fällt, wenn das Tier am Köder zieht. Die Drückfalle tötet, wenn sie richtig gebaut ist, sofort. Die Schlinge hält das Tier oft nur fest. Darum: Wenn du die Wahl hast, nimm Kastenfalle oder Drückfalle. Die Schlinge ist das letzte Mittel.',
      },
      {
        titel: 'Schlinge für Hasen',
        schritte: [
          'Such einen Wechsel: einen schmalen, ausgetretenen Pfad durch Gras oder unter einer Hecke, mit frischen Kotkugeln.',
          'Dreh am Drahtende eine kleine Öse, so gross wie ein Bleistift dick ist. Zieh das andere Ende durch. Die Schlaufe muss von selbst leicht zugehen.',
          'Mach die Schlaufe etwa faustgross. Die Unterkante hängt vier Finger breit über dem Boden.',
          'Binde das freie Ende an einen festen Pflock oder einen Stamm, mindestens daumendick. Ein gefangenes Tier zieht mit aller Kraft.',
          'Stütz die Schlaufe mit einem kleinen Zweig, damit sie offen und quer zum Pfad steht.',
          'Steck links und rechts ein paar Zweige, damit das Tier nicht daneben vorbeiläuft.',
        ],
      },
      {
        titel: 'Drückfalle mit der Vierer-Stütze',
        schritte: [
          'Such einen flachen Stein, der mindestens fünfmal so schwer ist wie das Tier. Für eine Ratte reicht ein Stein wie ein dickes Buch.',
          'Leg eine zweite flache Steinplatte oder ein Brett auf den Boden. Auf weicher Erde wird das Tier sonst nur eingeklemmt statt getötet.',
          'Schnitz drei Stöcke: einen Pfosten (handlang, oben flach angeschrägt wie ein Schraubenzieher), einen Hebel (etwas länger, mit einer Kerbe in der Mitte und einem schrägen Ende) und einen Köderstab (am längsten, vorne spitz für den Köder).',
          'Der Pfosten steht senkrecht. Der Hebel liegt schräg mit seiner Kerbe auf der Spitze des Pfostens, sein oberes Ende trägt den Stein.',
          'Der Köderstab liegt waagrecht: Er hat eine Kerbe, in die das untere Hebelende greift, und eine zweite seitlich, die am Pfosten anliegt. Von der Seite sieht das Ganze aus wie eine 4.',
          'Der Köder zeigt nach hinten unter den Stein. Zieht das Tier daran, rutscht der Köderstab weg und der Stein fällt.',
          'Löse die Falle einmal mit einem langen Stock aus. Sie muss bei leichtem Antippen sofort fallen.',
        ],
      },
      {
        titel: 'Einfacher: die Eimerfalle',
        text: 'Für Mäuse und Ratten brauchst du nichts zu schnitzen. Stell einen glatten Eimer hin, leg ein Brett als Rampe an den Rand und spann einen Draht quer über die Öffnung, auf dem eine leere Dose oder Flasche frei dreht. Köder auf die Dose schmieren. Das Tier läuft hinaus, die Dose dreht, es fällt hinein. Kontrollier auch diese Falle morgens und abends und füll kein Wasser ein: Ertrinken ist ein langsamer Tod.',
      },
    ],
    achtung: [
      NOT,
      'Schlingen fangen alles, was durchläuft: auch Katzen, Hunde, Igel, Füchse. Stell sie nie in der Nähe von Häusern, Wegen und Höfen, und nie dort, wo Hunde laufen.',
      'Eine Schlinge ohne Kontrolle morgens und abends ist Tierquälerei. Wenn du nicht hingehen kannst, bau sie ab.',
      'Finger und Kopf nie unter den Stein. Stell die Drückfalle immer von der Seite und halt den Stein mit einer Hand, bis alles steht.',
      'Keine grossen Schlagfallen und keine Schlingen auf Kopfhöhe oder an federnden Bäumen, wo Menschen durchgehen.',
    ],
    tipp: 'Die Vierer-Stütze sieht einfach aus und fällt dir beim ersten Mal zwanzigmal zusammen. Üb sie zu Hause mit einem Brett statt einem Stein. Das ist erlaubt, harmlos und ziemlich gut gegen Hochmut.',
  },

  'koeder-und-duftstoffe': {
    kurz: 'Der Köder muss besser riechen als alles, was rundherum wächst, und du selbst sollst nach nichts riechen. Welcher Köder zu welchem Tier passt.',
    abschnitte: [
      {
        titel: 'Köder nach Tier',
        tabelle: {
          kopf: ['Tier', 'Köder'],
          zeilen: [
            ['Mäuse, Ratten', 'Nüsse, Getreide, Speck, Nussmus, Schokolade'],
            ['Hase', 'meist keiner, Schlinge am Wechsel; im Winter Apfel, Rüebli, Kohl'],
            ['Tauben, Krähen', 'Getreide, Mais, Brot; Krähen auch Fleischreste'],
            ['Marder', 'Ei, Dörrobst, Honig, Fleischreste'],
            ['Fuchs', 'Fleisch- und Fischreste, Innereien'],
            ['Fische', 'Würmer, Maden, Heuschrecken, Brotteig, Mais'],
            ['Krebse', 'Fischreste, Innereien, Leber'],
          ],
        },
      },
      {
        titel: 'Was einen guten Köder ausmacht',
        punkte: [
          'Etwas, das das Tier kennt, aber gerade schwer findet. Nüsse neben einem vollen Haselstrauch locken niemanden.',
          'Kleine Menge. Der Köder soll in die Falle locken, nicht satt machen. Eine Haselnuss reicht.',
          'Fest am Auslöser: anbinden oder aufspiessen. Sonst frisst das Tier und geht.',
          'Eine Spur legen: zwei, drei Krümel vor der Falle zeigen den Weg.',
          'Fett, Salz und Süsses wirken fast immer, weil sie in der Natur knapp sind.',
        ],
      },
      {
        titel: 'Deinen Geruch loswerden',
        punkte: [
          'Reib die Hände vor dem Bauen mit Erde, Laub oder Tannennadeln vom Standort ein.',
          'Halt die Fallenteile kurz in den Rauch eines Holzfeuers. Rauch kennen Tiere, Mensch macht sie misstrauisch.',
          'Frisch geschnitztes Holz leuchtet hell und riecht stark. Reib die Schnittstellen mit Erde ab.',
          'Nicht rauchen, kein Mückenmittel, keine Seife an den Händen, nicht neben die Falle pinkeln.',
          'So kurz wie möglich am Platz bleiben, nicht herumtrampeln, von einer Seite kommen und gleich wieder gehen.',
        ],
      },
      {
        titel: 'Was nicht stimmt',
        text: 'Geheime Lockmittel, die jedes Tier anziehen, gibt es nicht. Auch Blut oder Urin als Wundermittel kannst du vergessen. Was wirklich zählt, ist der Standort: Eine Falle ohne Köder am richtigen Wechsel fängt mehr als der beste Köder am falschen Ort.',
      },
    ],
    achtung: [
      NOT,
      'Fleisch- und Fischköder locken auch Katzen, Hunde und Füchse an. In der Nähe von Häusern nur Körner oder Nüsse nehmen, und nur in einer Kastenfalle.',
      'Verbrauch keinen Köder, den du selbst dringender brauchst. Eine Handvoll Nüsse im Magen ist sicher, die Beute nicht.',
      'Nie Gift als Köder. Du vergiftest das Fleisch, andere Tiere und am Ende vielleicht dich.',
    ],
    tipp: 'Innereien von deinem ersten Fisch sind der Köder für die Krebsreuse, und die Krebsschalen der Köder für die nächste. Wer nichts wegwirft, muss weniger suchen.',
  },

  'fallenstellen-und-tarnung': {
    kurz: 'Der Standort entscheidet. Lies zuerst Spuren und Wechsel, stell die Falle dorthin, wo das Tier ohnehin durchgeht, und stör den Ort so wenig wie möglich.',
    abschnitte: [
      {
        titel: 'Spuren lesen',
        punkte: [
          'Wechsel: schmale, ausgetretene Pfade im Gras, unter Hecken und Zäunen hindurch. Hasenwechsel sind etwa handbreit, Rehwechsel breiter und höher freigefegt.',
          'Kot: Hase legt runde, trockene Kugeln, erbsen- bis haselnussgross. Mäuse und Ratten schwarze Körnchen wie Reis. Frischer Kot glänzt und ist weich.',
          'Frassspuren: benagte Rinde, angefressene Zapfen und Nussschalen (Eichhörnchen und Mäuse), abgebissene Triebe.',
          'Trittsiegel: am besten in Schlamm am Bachufer, in feuchter Erde und im Schnee zu sehen.',
          'Baue und Löcher: Mauselöcher am Boden, Schlupflöcher in Mauern und Holzstapeln.',
        ],
      },
      {
        titel: 'Gute Plätze',
        punkte: [
          'Engstellen: Durchschlupf unter einem Zaun, Lücke in der Hecke, Baumstamm über den Bach. Dort muss das Tier durch.',
          'Übergänge: Waldrand, Heckenrand, Ufer. Dort ist am meisten los.',
          'Entlang von Mauern und Wänden: Mäuse und Ratten laufen immer der Kante nach, nie quer durch den Raum.',
          'Wasserstellen und Futterplätze, aber ein paar Meter daneben am Zugang, nicht mittendrin.',
          'Nicht direkt am Bau. Dort sind Tiere am vorsichtigsten.',
        ],
      },
      {
        titel: 'So stellst du',
        schritte: [
          'Bau die Falle im Lager fertig vor, nicht am Standort. Dort machst du nur noch die letzten Handgriffe.',
          'Reib Hände und Fallenteile mit Erde ab.',
          'Geh von der Seite an den Wechsel heran und tritt nicht auf den Pfad.',
          'Stell die Falle und lenk mit ein paar Zweigen oder Steinen sanft darauf zu. Es soll aussehen wie hingefallen, nicht wie gebaut.',
          'Tarn nur mit dem, was am Ort liegt: Laub, Gras, Erde. Der Auslöser muss frei bleiben.',
          'Merk dir den Platz: Kerbe an einem Baum auf Augenhöhe, Skizze oder Liste. Jede Falle zählen.',
          'Lass den Ort dann in Ruhe und komm nur zur Kontrolle.',
        ],
      },
      {
        titel: 'Wie viele und wie lange',
        text: 'Eine einzelne Falle fängt selten. Sechs bis zehn Fallen auf einer Runde, die du in einer halben Stunde abgehen kannst, sind ein vernünftiges Mass. Fängt eine Falle nach drei Tagen nichts, steht sie falsch: umstellen. Fängst du nach einer Woche gar nichts, steck die Kraft ins Fischen und Sammeln.',
      },
    ],
    achtung: [
      NOT,
      'Tarnung gilt für Tiere, nicht für Menschen. Stell nie an Wegen, Spielplätzen, Höfen oder dort, wo Leute Holz und Pilze holen. Sag allen in deiner Gruppe, wo die Fallen stehen.',
      'Eine Falle, die du nicht wiederfindest, fängt weiter. Darum zählen, markieren und beim Weggehen alle abbauen.',
      'Keine Fallen in der Nähe von Häusern, wo Katzen und Hunde unterwegs sind, ausser Kastenfallen.',
    ],
    tipp: 'Setz dich vor dem Stellen eine Stunde in der Dämmerung still an den Waldrand. Was du dabei über die Wege der Tiere lernst, ersetzt drei Tage Herumprobieren.',
  },

  'fallen-kontrollieren': {
    kurz: 'Jede Falle mindestens morgens und abends ansehen. Ein gefangenes Tier sofort und sicher töten, gleich versorgen und das Fleisch immer ganz durchgaren.',
    brauchst: ['Kurzer, schwerer Knüppel', 'Scharfes Messer', 'Handschuhe oder ein Tuch', 'Beutel oder Schnur zum Tragen', 'Liste deiner Fallen'],
    schritte: [
      'Geh die Runde früh am Morgen und noch einmal vor dem Eindunkeln. Bei Hitze, Frost und Regen eher öfter.',
      'Nähere dich ruhig und schau aus ein paar Schritten, was in der Falle ist.',
      'Ist es ein Haustier, ein geschütztes (etwa Igel oder Eichhörnchen) oder ein zu kleines Tier in der Kastenfalle: Tür auf, zurücktreten, laufen lassen.',
      'Lebt das Tier, töte es sofort. Nicht erst die anderen Fallen ansehen.',
      'Prüf, ob es wirklich tot ist (siehe unten).',
      'Stell die Falle neu oder bau sie ab, wenn du genug hast.',
      'Nimm das Tier noch am Platz oder gleich im Lager aus und kühl das Fleisch.',
    ],
    abschnitte: [
      {
        titel: 'Schnell und sicher töten',
        punkte: [
          'Kleine Säugetiere (Ratte, Hase): ein harter, entschlossener Schlag mit dem Knüppel auf den Hinterkopf, gleich hinter den Ohren. Danach sofort die Halsadern durchschneiden und ausbluten lassen.',
          'Vögel: Schlag auf den Hinterkopf, dann Kopf abtrennen oder Hals durchschneiden.',
          'Fische: kräftiger Schlag auf den Kopf knapp hinter den Augen, dann Kiemenschnitt oder sofort ausnehmen.',
          'Krebse: nie lebend ins kochende Wasser, das ist verboten und ein langsamer Tod. Im Alltag werden sie zuerst mit Strom in einem eigens gebauten Gerät betäubt. Das hast du draussen nicht. Dann bleibt die Klinge: Krebs auf den Rücken legen, mit einem schweren, scharfen Messer in einem Zug längs durch die Mitte von Kopf und Brust spalten, gleich danach den Schwanz ebenso. So sind alle Nervenknoten zerstört. Erst dann kochen.',
          'Zögern ist das Grausamste. Entscheide dich vorher, dann einmal richtig.',
        ],
      },
      {
        titel: 'Ist es wirklich tot?',
        punkte: [
          'Keine Atembewegung mehr an der Flanke.',
          'Augen offen, starr, Pupillen weit.',
          'Berühr das Auge leicht mit dem Finger: kein Blinzeln.',
          'Körper ganz schlaff. Einzelne Muskelzuckungen danach sind normal und kein Lebenszeichen.',
          'Im Zweifel noch ein Schlag und der Halsschnitt.',
        ],
      },
      {
        titel: 'Fleisch prüfen',
        punkte: [
          'Nimm nichts, was schon tot und aufgebläht in der Falle lag, stinkt oder von Maden besetzt ist.',
          'Schau die Leber an: Sie soll glatt und gleichmässig dunkelrot sein. Weisse oder gelbe Punkte und Knoten, vergrösserte Milz oder Eiter heissen: nicht essen, vergraben.',
          'Ein Tier, das sich schon vor dem Fang krank, zahm oder torkelnd verhalten hat, nicht essen.',
          'Fass Wild mit Handschuhen oder einem Tuch an, vor allem Hasen und Nager (Hasenpest) und den Fuchs, an dessen Fell Eier des Fuchsbandwurms kleben können. Wasch danach Hände und Messer.',
          'Alles Fleisch ganz durchgaren, bis es innen nirgends mehr rosa ist. Das gilt besonders für Ratten, Fuchs, Dachs und Wildschwein, die Trichinen (winzige Würmer im Muskel) tragen können.',
        ],
      },
      {
        titel: 'Lagern ohne Strom',
        text: 'Wild sofort ausnehmen und im Schatten hängend auskühlen lassen, ein warmer Tierkörper im Rucksack verdirbt in Stunden. Fang nur, was du in ein, zwei Tagen isst oder haltbar machen kannst. Wie Trocknen, Salzen und Räuchern gehen, steht in den Kapiteln «Tierische Produkte» und «Haltbar machen».',
        tabelle: {
          kopf: ['Methode', 'So geht es', 'Hält etwa'],
          zeilen: [
            ['Lebend in der Kastenfalle', 'erst töten, wenn du das Fleisch brauchst, höchstens bis zur nächsten Runde', 'Stunden'],
            ['Frisch, ausgenommen', 'hängend, luftig, vor Fliegen geschützt, Kleinwild und Vögel höchstens 4 Grad', '1 bis 2 Tage'],
            ['Wärmer als 7 Grad', 'am gleichen Tag durchgaren', 'nur Stunden'],
            ['Durchgegart, als Eintopf', 'zugedeckt am kühlsten Platz, morgens und abends aufkochen', '2 bis 3 Tage'],
            ['Getrocknet', 'nur mageres Fleisch von Pflanzenfressern (Hase, Reh), vorher durchgaren', '1 bis 2 Monate, wenn knochentrocken'],
            ['Dauerfrost', 'hoch aufgehängt oder in fester Kiste, sicher vor Fuchs und Marder', 'solange es gefroren bleibt'],
          ],
        },
      },
      {
        titel: 'Aufräumen',
        text: 'Wenn du genug hast, krank bist oder weiterziehst: alle Fallen abbauen, Schlingen einsammeln, Steine umlegen. Zähl nach deiner Liste. Innereien, die du nicht als Köder brauchst, weit weg vom Lager und vom Wasser vergraben.',
      },
    ],
    achtung: [
      NOT,
      'Ein gefangenes Tier beisst und kratzt aus Todesangst. Nie mit blosser Hand greifen. Bisswunden sofort gründlich auswaschen, sie entzünden sich leicht. Bei Rötung, Schwellung oder Fieber brauchst du ärztliche Hilfe.',
      'Kannst du die Runde nicht mehr zweimal täglich gehen, bau die Fallen ab. Kein Tier soll in einer vergessenen Falle sterben.',
      'Nur von magerem Fleisch (Hase, Kaninchen) kannst du nicht leben. Ohne Fett oder Kohlenhydrate dazu wirst du nach Tagen krank: Durchfall, Übelkeit, Schwäche. Iss Hirn, Leber und Fett mit und such Pflanzenkost dazu.',
    ],
    tipp: 'Leg die Fallenrunde so, dass sie am Wasser und an deinen Sammelplätzen vorbeiführt. Dann kommst du nie mit leeren Händen heim, auch wenn alle Fallen leer sind.',
  },

  'jagd-ohne-gewehr': {
    kurz: 'Ohne Gewehr holst du am meisten aus dem Wasser: Handleine, Reuse, Krebse. Schleuder und Wurfholz brauchen viel Übung, der stille Ansitz vor allem Geduld.',
    abschnitte: [
      {
        titel: 'Was bringt am meisten?',
        tabelle: {
          kopf: ['Methode', 'Aufwand', 'Ertrag'],
          zeilen: [
            ['Reuse', 'einmal bauen', 'gut, arbeitet allein'],
            ['Handleine', 'wenig', 'gut bei Geduld'],
            ['Krebse fangen', 'wenig, nachts', 'gut, wo es sie hat'],
            ['Ansitz mit Schleuder', 'viele Stunden', 'gering ohne Übung'],
            ['Wurfholz', 'wenig', 'Glückssache'],
          ],
        },
      },
      {
        titel: 'Handleine',
        schritte: [
          'Schnur: Angelschnur, Zahnseide, aufgedrehte Fäden aus Reepschnur. Zwei bis fünf Meter reichen.',
          'Haken: Angelhaken, gebogene Sicherheitsnadel oder ein beidseitig spitzes Holz- oder Knochenstäbchen, kürzer als ein Streichholz und in der Mitte angebunden. Es stellt sich im Maul quer.',
          'Köder: Wurm, Made, Heuschrecke, Brotteig. Such unter Steinen und morschem Holz.',
          'Wirf an ruhige, tiefe Stellen: hinter Steinen, unter überhängenden Ufern, am Einlauf in einen Weiher.',
          'Halt dich tief und still. Dein Schatten soll nicht aufs Wasser fallen.',
          'Am besten früh am Morgen und in der Abenddämmerung.',
          'Gefangenen Fisch sofort mit einem Schlag auf den Kopf betäuben und ausnehmen.',
        ],
      },
      {
        titel: 'Reuse',
        text: 'Eine Reuse ist ein Korb mit Trichter: Der Fisch schwimmt durch die enge Öffnung hinein und findet nicht mehr hinaus. Die schnellste Form: Von einer grossen PET-Flasche das obere Drittel abschneiden, umgekehrt als Trichter in den Rest stecken, festbinden, ein paar Löcher stechen, Köder und einen Stein hinein. Das fängt kleine Fische und Krebse. Grösser geht es mit einem Korb aus Weidenruten: Ruten wie ein langer Kegel zusammenbinden, vorne einen zweiten kurzen Kegel als Trichter einsetzen. Leg die Reuse mit der Öffnung bachabwärts an eine Engstelle, beschwer sie mit Steinen und schau morgens und abends nach.',
      },
      {
        titel: 'Krebse',
        text: 'In vielen Bächen, Weihern und Seen leben Krebse. Die drei einheimischen Arten (Edelkrebs, Dohlenkrebs, Steinkrebs) sind selten geworden und vielerorts ganz geschützt. Häufig sind dafür eingeschleppte Arten, die die einheimischen verdrängen, vor allem der Signalkrebs: gross, glatt, mit einem hellen, weiss-bläulichen Fleck am Scherengelenk. Wenn überhaupt, nimm diese. Krebse kommen nachts aus ihren Verstecken. Leg bei Dämmerung Fischreste oder Innereien ins flache Wasser, warte eine Stunde und sammle sie mit der Hand von hinten am Rücken auf, oder leg eine Reuse mit Köder aus. Zuerst töten (siehe «Fallen kontrollieren»), dann zehn Minuten in sprudelndem Wasser kochen. Essbar sind Schwanz und Scheren. Trag nie lebende Krebse oder nasses Gerät von einem Gewässer ins andere, so verschleppst du die Krebspest.',
      },
      {
        titel: 'Lagern ohne Strom',
        text: 'Fisch verdirbt schneller als jedes Fleisch: ohne Kälte in wenigen Stunden, im Sommer noch rascher. Darum sofort töten, ausnehmen, Kiemen und Blutstreifen entfernen und am gleichen Tag durchgaren. Trübe, eingefallene Augen, graue Kiemen, weiches Fleisch oder stechender Geruch: wegwerfen.',
        tabelle: {
          kopf: ['Methode', 'So geht es', 'Hält etwa'],
          zeilen: [
            ['Lebend im Wasser', 'in der Reuse oder in einem Korb im kühlen, fliessenden Wasser lassen, bis du ihn brauchst', 'höchstens bis zur nächsten Kontrolle'],
            ['Frisch, ausgenommen, ohne Kälte', 'im Schatten, in feuchtes Gras oder ein nasses Tuch gewickelt', 'wenige Stunden'],
            ['Frisch, ausgenommen, kalt', 'auf Schnee oder Eis oder unter 5 Grad', '1 Tag, höchstens 2'],
            ['Durchgegart', 'zugedeckt am kühlsten Platz', 'bis zum nächsten Tag'],
            ['Heiss geräuchert', 'siehe «Räuchern» im Kapitel «Haltbar machen», unter 5 Grad', '2 bis 4 Tage'],
            ['Stark eingesalzen', '250 g Salz pro Kilo, ganz in Lake, kühl, siehe «Salzen»', '3 bis 6 Monate'],
            ['Krebse', 'lebend feucht und kühl halten, vor dem Kochen tote aussortieren, gekocht gleich essen', 'lebend höchstens 1 Tag (Erfahrungswert)'],
          ],
        },
      },
      {
        titel: 'Schleuder und Wurfholz',
        punkte: [
          'Schleuder: Astgabel aus Hartholz (Hasel, Esche), dazu Gummi aus Veloschlauch oder Einmachgummis und ein Lederfleck. Glatte, runde Steine in Baumnussgrösse.',
          'Triff zuerst zehnmal hintereinander eine Büchse auf zehn Schritte. Vorher schiess auf kein Tier, du verletzt es nur.',
          'Nur auf kleine Tiere in kurzer Distanz: Tauben, Krähen. Ziel auf den Kopf.',
          'Wurfholz: ein armlanger, handgelenkdicker, leicht gebogener Knüppel aus schwerem Holz. Seitlich und flach werfen, so dass er sich dreht. Am ehesten etwas für Vögel, die dicht am Boden zusammenstehen.',
          'Liegt ein Tier verletzt da, geh sofort hin und töte es mit einem Schlag auf den Hinterkopf.',
        ],
      },
      {
        titel: 'Ansitz',
        text: 'Ansitz heisst: still sitzen und warten, bis das Tier zu dir kommt. Setz dich eine Stunde vor der Dämmerung an einen Platz mit frischen Spuren, den Wind im Gesicht, damit dein Geruch von den Tieren wegzieht, den Rücken an einem Stamm, damit dein Umriss verschwindet. Dann nicht mehr bewegen. Auch ohne Beute lernst du so, wo die Tiere gehen, und weisst danach, wo eine Falle hingehört.',
      },
    ],
    achtung: [
      NOT,
      'Auch Fischen und Krebsfang brauchen in der Schweiz normalerweise ein Patent. Reusen und Legeleinen sind für Private in der Regel verboten, die einheimischen Krebse sind selten und vielerorts geschützt, und auch für eingeschleppte Krebse braucht es eine Bewilligung. Schleudern mit Armstütze gelten als verbotene Waffe.',
      'Kein Speer, kein Pfeil, keine Schleuder auf Reh, Hirsch oder Wildschwein. Du tötest sie damit nicht, sie verenden langsam irgendwo im Wald.',
      'Süsswasserfisch und Krebse immer ganz durchgaren, nie roh essen. Sie können Bandwürmer und andere Parasiten tragen.',
      'Schau, was hinter deinem Ziel ist. Ein Stein aus der Schleuder fliegt weit über hundert Schritte.',
      'Ins Wasser nur dort, wo du stehen kannst und die Strömung dich nicht mitnimmt. Kaltes Wasser nimmt dir in Minuten die Kraft.',
    ],
    tipp: 'Fische beissen, wenn du gerade etwas anderes machst. Leg die Reuse, bevor du Holz sammelst, und schau nach, wenn das Feuer brennt.',
  },

  'fallenrecht-und-ethik': {
    kurz: 'Fallenstellen ist in der Schweiz im Alltag verboten und in der Not das letzte Mittel. Wenn du es tust, dann so, dass kein Tier unnötig leidet.',
    abschnitte: [
      {
        titel: 'Was gilt',
        punkte: [
          'Jagen darf nur, wer eine Jagdprüfung bestanden hat und eine kantonale Berechtigung besitzt.',
          'Schlingen, Schlagfallen, Leim, Netze und Gift sind für alle verboten, auch für Jäger. Erlaubt sind nur Kastenfallen für den Lebendfang, und nur für Berechtigte.',
          'Wer es trotzdem tut, macht sich strafbar: wegen Wilderei und, wenn ein Tier leidet, wegen Tierquälerei.',
          'Das Gesetz kennt den Notstand: Wer in unmittelbarer Gefahr für Leib und Leben keinen anderen Ausweg hat, kann straffrei bleiben. Hunger nach einem verpassten Znacht gehört nicht dazu, und ein Gericht prüft das streng.',
        ],
      },
      {
        titel: 'Vorher ehrlich fragen',
        punkte: [
          'Ist Hilfe wirklich nicht erreichbar? Ein Hof, ein Dorf, eine Hütte sind in der Schweiz selten mehr als ein paar Stunden entfernt.',
          'Habe ich Wasser, Wärme und Unterschlupf gelöst? Die sind dringender. Ohne Essen hält ein gesunder Mensch Wochen durch.',
          'Gibt es Pflanzen, Vorräte oder Fisch? Die kosten weniger Kraft und niemandem das Leben auf die harte Art.',
          'Kann ich das Tier töten, ausnehmen und zubereiten? Wenn nein, fang keines.',
        ],
      },
      {
        titel: 'Sieben Regeln',
        punkte: [
          'Nur fangen, was du auch isst. Alles verwerten: Fleisch, Leber, Herz, Fett, Fell, Knochen für Brühe.',
          'Die Falle wählen, die am wenigsten Leid macht: zuerst Kastenfalle, dann Drückfalle, zuletzt Schlinge.',
          'Morgens und abends kontrollieren, ohne Ausnahme.',
          'Sofort und sicher töten. Nicht zögern, nicht üben am lebenden Tier.',
          'Keine geschützten Tiere (Liste unter «Fallenarten nach Tier»), keine Haustiere, keine Muttertiere mit Jungen, wenn du es erkennst. Im Frühling und Frühsommer säugen viele Tiere.',
          'Nichts bauen, was Menschen oder Hunde verletzen kann.',
          'Aufhören und alles abbauen, sobald die Not vorbei ist oder du weiterziehst.',
        ],
      },
      {
        titel: 'In normalen Zeiten',
        text: 'Wenn dich das Thema packt: Mach die Jagdausbildung in deinem Kanton oder den Sachkundenachweis fürs Fischen. Dort lernst du Wildkunde, Spurenlesen, sauberes Töten und Fleischhygiene von Leuten, die es können, und du darfst es dann auch. Knoten, Auslöser und Reusen kannst du jederzeit zu Hause ohne Tier üben.',
      },
    ],
    achtung: [
      NOT,
      'Findest du ein verletztes Wildtier oder fährst eines an, ruf in normalen Zeiten die Polizei (117). Sie bietet den Wildhüter oder Jagdaufseher auf. Mitnehmen darfst du es nicht.',
      'Dieser Text ist keine Rechtsberatung. Regeln ändern sich und sind je nach Kanton verschieden.',
    ],
    tipp: 'Alte Jäger sagen: Das Tier hat dir nichts geschuldet. Wer das im Kopf hat, baut sorgfältiger, kontrolliert pünktlicher und wirft nichts weg.',
  },
};
