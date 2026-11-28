// Artikel für das Kapitel «jagd». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
// Der Rechtshinweis steht einmal im Kapitelkopf der App und in «Fallenrecht und Ethik», nicht in jedem Artikel.

export default {
  'fallenarten-nach-tier': {
    kurz: 'Welche Falle zu welchem Tier passt und was sich überhaupt lohnt. Ehrlich gesagt: Kleine Tiere und Fische bringen mehr als der Traum vom Reh.',
    abschnitte: [
      {
        titel: 'Zuerst rechnen',
        text: 'Fallenstellen kostet Kraft: Material suchen, bauen, zweimal am Tag kontrollieren. Auch geübte Leute fangen mit zehn Fallen oft nur alle paar Tage etwas. Wenn du Wasser in der Nähe hast, bringt «Fischen» meist mehr, und Sammeln fast immer (was du sammeln kannst, steht in «Essbare Wildpflanzen erkennen»). Fallen sind eine Ergänzung, die für dich arbeitet, während du etwas anderes tust. Verlass dich nie nur darauf.',
      },
      {
        titel: 'Tier und Falle',
        tabelle: {
          kopf: ['Tier', 'Falle', 'Wo', 'Aussicht'],
          zeilen: [
            ['Mäuse, Ratten', 'Drückfalle, Eimerfalle', 'Vorräte, Mauern, Scheunen', 'gut'],
            ['Fische', 'Reuse, Legeleine (siehe «Fischen»)', 'Bach, Seeufer', 'gut'],
            ['Krebse', 'Reuse mit Köder (siehe «Fischen»)', 'Bach, Weiher, nachts', 'gut, wo es sie hat'],
            ['Hase', 'Schlinge am Wechsel', 'Hecken, Waldrand, Feld', 'mittel bis schwach'],
            ['Tauben, Krähen', 'Stülpkorb', 'Felder, Höfe, Plätze', 'mittel'],
            ['Ratte, Marder, Fuchs', 'Kastenfalle', 'Scheunen, Bachläufe', 'Ratte gut; Marder und Fuchs schwach, sehr schlau'],
            ['Reh, Hirsch, Wildschwein', 'keine Falle', 'siehe eigene Artikel', 'schwer'],
          ],
        },
      },
      {
        titel: 'Die Kastenfalle zuerst',
        text: 'Eine Kastenfalle ist eine Kiste oder ein Drahtkäfig mit Falltür: Das Tier geht zum Köder und zieht daran, die Tür fällt zu. Sie fängt lebend und unverletzt. Das ist ihr grosser Vorteil: Eine Katze, einen Igel, ein Eichhörnchen oder ein anderes Tier von der Liste unten lässt du einfach wieder laufen. Wenn du Bretter, Draht oder eine alte Kiste hast, bau immer zuerst diese.',
      },
      {
        titel: 'Kastenfalle bauen',
        text: 'Du brauchst Bretter, etwa so dick wie dein Daumen breit (aus Kisten, Paletten, Schranktüren), Nägel oder Draht, eine Schnur, zwei Stäbe und ein Stück Gitter. Die Masse sind Richtwerte: Das Tier soll ganz hineinpassen, sich aber nicht umdrehen und Anlauf nehmen können.',
        schritte: [
          'Tunnel: Nagle Boden, zwei Seiten und Dach zu einer langen Röhre zusammen (Masse in der Tabelle). Das Dach ist vorne vier Finger breit kürzer als Boden und Seiten: In dieser Lücke läuft später die Tür. Innen bleibt alles glatt, kein Nagel steht vor.',
          'Rückwand: Verschliess das hintere Ende mit Drahtgitter oder mit Stäben, einen Finger breit auseinander. Das Tier sieht hindurch, hält die Kiste für einen Durchgang und geht eher hinein als in ein dunkles Loch.',
          'Führung: Du brauchst vier fingerdicke Leisten, jede so lang wie die Kiste hoch ist und eine Türhöhe dazu. Nagle sie senkrecht innen an die Seitenwände, zwei links, zwei rechts: die vordere bündig mit der Vorderkante, die hintere dicht vor der Dachkante. Dazwischen bleibt ein Spalt, etwas breiter als ein Brett dick. Die Leisten stehen unten auf dem Boden und ragen oben über die Kiste hinaus (Vorderansicht im Bild). Bind oder nagle oben ein Querholz über die beiden vorderen Leisten, dann spreizen sie sich nicht.',
          'Falltür: ein Brett, knapp so breit wie die Kiste innen und eine Handbreit höher. Es steckt von oben im Spalt zwischen den Leisten, links und rechts bleibt Luft wie ein Messerrücken dick. Unten steht es auf dem Boden und verschliesst die ganze Öffnung. Es muss von selbst hinunterfallen, ohne zu klemmen. Schleif die Kanten ab, bis es das zehnmal hintereinander tut. Bei der Rattenfalle nagelst du ein Brettchen oder einen Blechstreifen vorn auf die Dachkante, das zwischen den hinteren Leisten bis knapp an die Tür reicht. Kein Spalt darf breiter sein als dein kleiner Finger.',
          'Loch: Schneid oder bohr eine Handbreit vor der Rückwand ein Loch ins Dach, so weit wie zwei Finger nebeneinander.',
          'Stütze und Hebel: Befestige in der Mitte auf dem Dach eine Astgabel oder einen Klotz mit Kerbe, so hoch wie die Kiste aussen (Marder rund 25 cm, Ratte rund 15 cm). Nagle sie seitlich an die Seitenwand, damit sie nicht wackelt. Leg einen geraden Stab hinein, der vorn bis über die Tür und hinten bis über das Loch reicht. Er wippt wie eine Schaukel.',
          'Tür anhängen: Bohr oben in die Tür ein Loch und bind sie mit einer kurzen Schnur ans vordere Hebelende. Gestellt ist die Falle, wenn die Unterkante der Tür so hoch steht wie die Unterseite des Dachs. Der Hebel steht dann schräg: vorn hoch über den Leisten, hinten tiefer, aber noch über dem Dach.',
          'Stellholz: Schnitz in einen fingerdicken, gut handlangen Stab zwei Finger breit unter dem oberen Ende eine Kerbe. Bind das obere Ende mit einer Schnur ans hintere Hebelende und steck den Stab von oben durchs Loch. Die Kerbe hakt unter der Dachkante ein, das Gewicht der Tür zieht sie fest. Die Schnur am Stellholz ist so lang, dass die Kerbe gerade einhakt, wenn die Tür ganz oben ist. Unten ans Stellholz bindest du den Köder.',
          'Probe: Tipp das Stellholz von vorne mit einem langen Stock an. Die Kerbe muss bei leichtem Druck abrutschen, das Stellholz schnellt nach oben, die Tür fällt. Hält es zu fest, mach die Kerbe flacher.',
          'Beschwer die Tür oben mit einem angebundenen Stein, sonst hebt ein Marder sie mit der Nase wieder hoch. Stell die Falle eben hin, mit der Öffnung zum Wechsel oder längs an eine Mauer, und deck sie mit ein paar Ästen ab.',
          'Vor dem ersten Fang lesen: Wie du das Tier aus der Kiste holst und tötest, ohne gebissen zu werden, steht in «Fallen kontrollieren» unter «Schnell und sicher töten».',
        ],
        tabelle: {
          kopf: ['Tier', 'Länge innen', 'Breite und Höhe'],
          zeilen: [
            ['Ratte', '50 cm (vom Ellbogen bis zu den Fingerspitzen)', '12 × 12 cm (eine Faust mit Daumen breit)'],
            ['Marder', '80 bis 100 cm (ein grosser Schritt)', '20 × 20 cm (eine gespreizte Hand)'],
            ['Tauben, Krähen', 'keine Kastenfalle', 'Vögel picken am Boden und ziehen nicht am Köder: Nimm den Stülpkorb'],
          ],
        },
      },
      {
        titel: 'Der Stülpkorb',
        text: 'Der Stülpkorb ist die einfachste Falle für Vögel, die am Boden fressen: Tauben, Krähen, Enten am Ufer, verwilderte Hühner. Ein umgedrehter Korb steht auf einer Seite auf einem Stöckchen. Du ziehst das Stöckchen an einer langen Schnur weg, der Korb fällt über den Vogel. Er fängt lebend, und du entscheidest selbst, wann du ziehst.',
        schritte: [
          'Nimm einen Wäschekorb, eine Harasse, eine Kiste ohne Deckel oder einen Rahmen aus Ästen mit Gitter oder Netz darüber. Mindestens so breit wie dein Arm lang ist, und so schwer, dass ein Vogel ihn nicht anhebt. Sonst bind einen Stein obendrauf.',
          'Streu zwei, drei Tage lang Körner an den Platz und stell den Korb schon hin, aufgestützt, aber ohne Schnur. Die Vögel müssen sich an ihn gewöhnen.',
          'Stütze: ein gerades Stöckchen, so lang wie dein Unterarm. Bind unten die Schnur an. Stell den Korb mit einer Kante auf den Boden und mit der gegenüberliegenden auf das Stöckchen.',
          'Führ die Schnur gerade am Boden zu einem Versteck, 15 bis 20 Schritte weit: hinter eine Mauer, in eine Tür, hinter einen Busch. Sie darf nirgends hängen bleiben.',
          'Streu wenige Körner als Spur zum Korb und eine Handvoll ganz hinten darunter, bei der Kante am Boden.',
          'Warte still, bis ein Vogel mit dem ganzen Körper hinten unter dem Korb steht und frisst. Dann ein kurzer, harter Ruck an der Schnur.',
          'Geh sofort hin und drück den Korb an den Boden. Schieb ein Tuch oder die Jacke unter dem Rand durch, greif darunter den Vogel mit beiden Händen um die Flügel und töte ihn gleich (siehe «Fallen kontrollieren»).',
        ],
      },
      {
        titel: 'Finger weg von diesen',
        punkte: [
          'Reh, Hirsch, Gämse, Wildschwein: nichts für Fallen. Mit Schleuder, Wurfholz oder Bastelbogen verletzt du sie nur, sie leiden tagelang, und ein verletztes Wildschwein ist für dich gefährlich. Wie es mit Ansitz und einem richtigen Bogen geht, steht in «Reh, Hirsch und Gämse» und «Wildschwein».',
          'Seltene und nützliche Säugetiere: Eichhörnchen, Igel, Siebenschläfer und Haselmaus, Fledermäuse, Biber, Fischotter, Luchs, Wolf, Bär, Wildkatze. Es gibt wenige davon, sie bringen kaum Fleisch, und Igel und Fledermäuse fressen dir Schnecken und Insekten weg.',
          'Greifvögel und Eulen, Reiher, Störche, Schwäne und fast alle Singvögel. Greifvögel und Eulen halten die Mäuse kurz, Singvögel die Raupen, und ein Singvogel bringt ohnehin nur ein paar Gramm Fleisch. Wenn Vögel, dann häufige Arten wie Krähen, Elster, Eichelhäher, Ringeltaube und Stockente.',
          'Alle Frösche, Kröten, Molche, Salamander, Schlangen und Eidechsen. Sie sind selten geworden und fressen Schnecken, Mücken und Mäuse. Froschschenkel sind keine Notnahrung.',
          'Die einheimischen Krebse: Edelkrebs, Dohlenkrebs und Steinkrebs sind fast verschwunden. Nimm die eingeschleppten Arten (siehe «Fischen»).',
          'Haustiere und Nutztiere anderer Leute. Die gehören jemandem, der sie auch braucht.',
        ],
      },
    ],
    achtung: [
      'Bau nichts, was einen Menschen, ein Kind oder einen Hund verletzen kann: keine Gruben, keine Spiesse, keine schweren Schlagfallen, nichts auf Wegen.',
      'Stell nur so viele Fallen, wie du morgens und abends sicher kontrollieren kannst.',
    ],
    tipp: 'Die beste Falle im Notfall ist oft die langweiligste: ein Eimer im Vorratsraum. Mäuse kommen von selbst zu dir, dem Hasen musst du nachlaufen.',
    stichworte: ['Tiere fangen', 'Lebendfalle', 'Kistenfalle', 'Falle bauen', 'Marderfalle', 'Rattenfalle', 'Tauben fangen', 'Vogelfalle', 'Fleisch', 'Hunger'],
  },

  'schlingen-und-drueckfallen': {
    kurz: 'Schlinge und Drückfalle sind die zwei einfachsten Fallen aus dem Survival-Handbuch. Beide funktionieren nur sauber gebaut, und beide können Tiere quälen, wenn du pfuschst.',
    brauchst: ['Dünner Draht (Blumendraht, Litze aus einem Kabel), zwei gute Armlängen pro Schlinge', 'Messer', 'Flacher, schwerer Stein', 'Drei gerade Stöcke, fingerdick', 'Köder'],
    abschnitte: [
      {
        titel: 'Was sie tun',
        text: 'Die Schlinge ist eine Drahtschlaufe, die sich zuzieht, wenn ein Tier hindurchläuft. Die Drückfalle ist ein schwerer Stein, der auf drei Stöcken ruht und fällt, wenn das Tier am Köder zieht. Die Drückfalle tötet, wenn sie richtig gebaut ist, sofort. Die Schlinge hält das Tier oft nur fest. Darum: Wenn du die Wahl hast, nimm Kastenfalle oder Drückfalle. Die Schlinge ist das letzte Mittel.',
      },
      {
        titel: 'Schlinge für Hasen',
        schritte: [
          'Such einen Wechsel: einen schmalen, ausgetretenen Pfad durch Gras oder unter einer Hecke, mit frischen Kotkugeln.',
          'Draht: Dünner Draht reisst, wenn ein Hase daran zerrt. Nimm zwei gute Armlängen Draht pro Schlinge: doppelt genommen und verdrillt bleibt eine gute Armlänge. Reicht das Ende nicht bis zum Pflock, verlängere mit fester Schnur.',
          'Dreh am Drahtende eine kleine Öse, so gross wie ein Bleistift dick ist. Zieh das andere Ende durch. Die Schlaufe muss von selbst leicht zugehen.',
          'Feldhase: Mach die Schlaufe so weit, wie deine Hand lang ist (15 bis 18 cm). Die Unterkante hängt eine Faust mit aufgestelltem Daumen über dem Boden (rund 15 cm). Der Hase trägt den Kopf hoch: Eine kleinere, tiefere Schlaufe stösst er weg, oder sie fasst nur einen Lauf, und das Tier quält sich.',
          'Wildkaninchen (kleiner, graubraun, lebt in Erdbauen, bei uns nur stellenweise): Schlaufe faustgross, Unterkante vier Finger breit über dem Boden.',
          'Binde das freie Ende an einen festen Pflock oder einen Stamm, mindestens daumendick. Ein gefangenes Tier zieht mit aller Kraft.',
          'Stütz die Schlaufe mit einem kleinen, gegabelten Zweig, damit sie offen und quer zum Pfad steht.',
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
        text: 'Für Mäuse und Ratten brauchst du nichts zu schnitzen. Stell einen glatten Eimer hin, leg ein Brett als Rampe an den Rand und spann einen Draht quer über die Öffnung, auf dem eine leere Dose oder Flasche frei dreht. Der Eimer soll mindestens knietief sein, sonst springt eine Ratte wieder hinaus. Köder auf die Dose schmieren (Fett, Nussmus, zerdrückte Körner). Das Tier läuft über das Brett hinaus auf die Dose, die Dose dreht, es fällt hinein. Kontrollier auch diese Falle morgens und abends und füll kein Wasser ein: Ertrinken ist ein langsamer Tod. Stülp zum Töten einen Sack über den Eimer, kipp das Tier hinein und schlag es im Sack mit dem Knüppel auf den Kopf (siehe «Fallen kontrollieren»). Ratten nie mit der blossen Hand greifen: Sie beissen, und ihr Urin überträgt Krankheiten. Wasch dir nach dem Leeren die Hände und spül den Eimer aus.',
      },
    ],
    achtung: [
      'Schlingen fangen alles, was durchläuft: auch Katzen, Hunde, Igel, Füchse. Stell sie nie in der Nähe von Häusern, Wegen und Höfen, und nie dort, wo Hunde laufen.',
      'Eine Schlinge ohne Kontrolle morgens und abends ist Tierquälerei. Wenn du nicht hingehen kannst, bau sie ab.',
      'Finger und Kopf nie unter den Stein. Stell die Drückfalle immer von der Seite und halt den Stein mit einer Hand, bis alles steht.',
      'Keine grossen Schlagfallen und keine Schlingen auf Kopfhöhe oder an federnden Bäumen, wo Menschen durchgehen.',
    ],
    tipp: 'Die Vierer-Stütze sieht einfach aus und fällt dir beim ersten Mal zwanzigmal zusammen. Üb sie zu Hause mit einem Brett statt einem Stein. Das ist harmlos und ziemlich gut gegen Hochmut.',
    stichworte: ['Drahtschlinge', 'Hasenschlinge', 'Hasen fangen', 'Mäuse fangen', 'Mausefalle', 'Rattenfalle', 'Steinfalle', 'Falle bauen', 'Kabel', 'Mäuse im Vorrat'],
  },

  'koeder-und-duftstoffe': {
    kurz: 'Der Köder muss besser riechen als alles, was rundherum wächst, und du selbst sollst nach nichts riechen. Welcher Köder zu welchem Tier passt.',
    abschnitte: [
      {
        titel: 'Köder nach Tier',
        tabelle: {
          kopf: ['Tier', 'Köder'],
          zeilen: [
            ['Mäuse, Ratten', 'Nüsse, Getreide, Speck, Käserinde, zerdrückte Sonnenblumenkerne'],
            ['Hase', 'meist keiner, Schlinge am Wechsel; im Winter Apfel, Rüebli, Kohl'],
            ['Tauben, Krähen, Enten', 'Getreide, Mais, Brotkrumen; Krähen auch Fleischreste'],
            ['Marder', 'Ei, Dörrobst, Honig, Fleischreste'],
            ['Fuchs', 'Fleisch- und Fischreste, Innereien'],
            ['Fische', 'Würmer, Maden, Heuschrecken, Teig aus Mehl und Wasser, gekochte Maiskörner (siehe «Fischen»)'],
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
          'Nicht rauchen, keine frisch mit Seife gewaschenen Hände, nichts Parfümiertes aus alten Beständen, nicht neben die Falle pinkeln.',
          'So kurz wie möglich am Platz bleiben, nicht herumtrampeln, von einer Seite kommen und gleich wieder gehen.',
        ],
      },
      {
        titel: 'Was nicht stimmt',
        text: 'Geheime Lockmittel, die jedes Tier anziehen, gibt es nicht. Auch Blut oder Urin als Wundermittel kannst du vergessen. Was wirklich zählt, ist der Standort: Eine Falle ohne Köder am richtigen Wechsel fängt mehr als der beste Köder am falschen Ort.',
      },
    ],
    achtung: [
      'Fleisch- und Fischköder locken auch Katzen, Hunde und Füchse an. In der Nähe von Häusern nur Körner oder Nüsse nehmen, und nur in einer Kastenfalle.',
      'Verbrauch keinen Köder, den du selbst dringender brauchst. Eine Handvoll Nüsse im Magen ist sicher, die Beute nicht.',
      'Nie Gift als Köder. Du vergiftest das Fleisch, andere Tiere und am Ende vielleicht dich.',
    ],
    tipp: 'Innereien von deinem ersten Fisch sind der Köder für die Krebsreuse, und die Krebsschalen der Köder für die nächste. Wer nichts wegwirft, muss weniger suchen.',
    stichworte: ['Lockmittel', 'anlocken', 'Köder für Mäuse', 'Köder für Fische', 'Würmer', 'Geruch', 'Witterung', 'was fressen Tiere'],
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
        text: 'Eine einzelne Falle fängt selten. Sechs bis zehn Fallen auf einer Runde, die du in einer halben Stunde abgehen kannst, sind ein vernünftiges Mass. Fängt eine Falle nach drei Tagen nichts, steht sie falsch: umstellen. Fängst du nach einer Woche gar nichts, steck die Kraft ins «Fischen» und Sammeln.',
      },
    ],
    achtung: [
      'Tarnung gilt für Tiere, nicht für Menschen. Stell nie an Wegen, Brunnen, Höfen oder dort, wo Leute Holz und Beeren holen. Sag allen in deiner Gruppe, wo die Fallen stehen.',
      'Eine Falle, die du nicht wiederfindest, fängt weiter. Darum zählen, markieren und beim Weggehen alle abbauen.',
      'Keine Fallen in der Nähe von Häusern, wo Katzen und Hunde unterwegs sind, ausser Kastenfallen.',
    ],
    tipp: 'Setz dich vor dem Stellen eine Stunde in der Dämmerung still an den Waldrand. Was du dabei über die Wege der Tiere lernst, ersetzt drei Tage Herumprobieren.',
    stichworte: ['Wildwechsel', 'Tierspuren', 'Kot', 'Losung', 'wo Falle hinstellen', 'Standort', 'verstecken', 'Fährte'],
  },

  'fallen-kontrollieren': {
    kurz: 'Jede Falle mindestens morgens und abends ansehen. Ein gefangenes Tier sofort und sicher töten, gleich versorgen und das Fleisch immer ganz durchgaren.',
    brauchst: ['Kurzer, schwerer Knüppel', 'Scharfes Messer', 'Handschuhe oder ein Tuch', 'Beutel oder Schnur zum Tragen', 'Liste deiner Fallen'],
    schritte: [
      'Geh die Runde früh am Morgen und noch einmal vor dem Eindunkeln. Bei Hitze, Frost und Regen eher öfter.',
      'Nähere dich ruhig und schau aus ein paar Schritten, was in der Falle ist.',
      'Ist es ein Haustier, ein Tier von der «Finger weg»-Liste (etwa Igel oder Eichhörnchen) oder ein zu kleines Tier in der Kastenfalle: Tür auf, zurücktreten, laufen lassen.',
      'Lebt das Tier, töte es sofort. Nicht erst die anderen Fallen ansehen.',
      'Prüf, ob es wirklich tot ist (siehe unten).',
      'Stell die Falle neu oder bau sie ab, wenn du genug hast.',
      'Nimm das Tier noch am Platz oder gleich im Lager aus und kühl das Fleisch. Hase wie Kaninchen, Vögel wie Huhn: siehe «Schlachtung Schritt für Schritt». Beim Hasen muss die Gallenblase weg, das grüne Bläschen an der Leber: unverletzt abschneiden.',
    ],
    abschnitte: [
      {
        titel: 'Schnell und sicher töten',
        punkte: [
          'Aus der Kastenfalle: Greif nie hinein, und schlag nicht, solange das Tier im Tunnel sitzt. Heb zuerst den Hebel aus der Gabel und leg ihn nach vorn, der Stein bleibt an der Tür. Stülp einen festen Sack (Jute, dicker Stoff) über das Türende samt Leisten und bind ihn hinter der Tür straff um die Kiste. Fass die Tür durch den Stoff und zieh sie hoch. Treib das Tier mit einem Stock von hinten durchs Gitter in den Sack. Dreh den Sack hinter dem Tier zu, zieh ihn ab, leg ihn auf den Boden, drück das Tier mit dem Fuss oder einem Brett fest und schlag es mit dem Knüppel auf den Kopf. Dann Halsschnitt.',
          'Kleine Säugetiere (Ratte, Hase): ein harter, entschlossener Schlag mit dem Knüppel auf den Hinterkopf, gleich hinter den Ohren. Danach sofort die Halsadern durchschneiden und ausbluten lassen.',
          'Vögel: Schlag auf den Hinterkopf, dann Kopf abtrennen oder Hals durchschneiden.',
          'Fische: kräftiger Schlag auf den Kopf knapp hinter den Augen, dann die Kiemen durchschneiden und ausbluten lassen. Die Handgriffe mit Bild stehen in «Fischen».',
          'Krebse: nie lebend ins kochende Wasser, das ist ein langsamer Tod. Nimm die Klinge: Krebs auf den Rücken legen, mit einem schweren, scharfen Messer in einem Zug längs durch die Mitte von Kopf und Brust spalten, gleich danach den Schwanz ebenso. So sind alle Nervenknoten zerstört. Erst dann kochen.',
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
          'Fass Wild mit Handschuhen oder einem Tuch an, vor allem Hasen und Nager (Hasenpest), Ratten (ihr Urin überträgt Krankheiten, die durch kleinste Hautrisse eindringen) und den Fuchs, an dessen Fell Eier des Fuchsbandwurms kleben können. Wasch danach Hände und Messer.',
          'Alles Fleisch ganz durchgaren, bis es innen nirgends mehr rosa ist. Das gilt besonders für Ratten, Fuchs, Dachs und Wildschwein, die Trichinen (winzige Würmer im Muskel) tragen können.',
        ],
      },
      {
        titel: 'Lagern ohne Strom',
        text: 'Wild sofort ausnehmen und im Schatten hängend auskühlen lassen, ein warmer Tierkörper im Rucksack verdirbt in Stunden. Fang nur, was du in ein, zwei Tagen isst oder haltbar machen kannst. Wie es geht, steht in «Trockenfleisch und Biltong», «Salzen» und «Räuchern». So kalt wie 4 Grad ist es ohne Kühlschrank nur, wenn draussen am Morgen Reif oder Eis liegt. In allen anderen Wochen gilt die Zeile «Wärmer als 7 Grad». Die Probe mit der Kellerflasche steht in «Temperatur schätzen ohne Thermometer».',
        tabelle: {
          kopf: ['Methode', 'So geht es', 'Hält etwa'],
          zeilen: [
            ['Lebend in der Kastenfalle', 'erst töten, wenn du das Fleisch brauchst, höchstens bis zur nächsten Runde', 'Stunden'],
            ['Frisch, ausgenommen', 'hängend, luftig, vor Fliegen geschützt, Kleinwild und Vögel höchstens 4 Grad: nur wenn morgens Reif oder Eis liegt', '1 bis 2 Tage'],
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
      'Ein gefangenes Tier beisst und kratzt aus Todesangst. Nie mit blosser Hand greifen. Bisswunden sofort gründlich auswaschen und offen lassen, sie entzünden sich leicht (siehe «Wunden und Blutungen»). Was du bei Rötung, Schwellung oder Fieber tust, steht in «Fieber und Entzündung».',
      'Kannst du die Runde nicht mehr zweimal täglich gehen, bau die Fallen ab. Kein Tier soll in einer vergessenen Falle sterben.',
      'Nur von magerem Fleisch (Hase, Kaninchen) kannst du nicht leben. Ohne Fett oder Kohlenhydrate dazu wirst du nach Tagen krank: Durchfall, Übelkeit, Schwäche. Iss Hirn, Leber und Fett mit und such Pflanzenkost dazu.',
    ],
    tipp: 'Leg die Fallenrunde so, dass sie am Wasser und an deinen Sammelplätzen vorbeiführt. Dann kommst du nie mit leeren Händen heim, auch wenn alle Fallen leer sind.',
    stichworte: ['Tier töten', 'erlösen', 'Fang', 'Fallenrunde', 'Fleisch essbar', 'krankes Tier', 'ausnehmen', 'Biss', 'wie lange haltbar'],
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
            ['Handleine, Legeleine', 'wenig', 'gut bei Geduld'],
            ['Krebse fangen', 'wenig, nachts', 'gut, wo es sie hat'],
            ['Kastenfalle, Stülpkorb', 'einmal bauen', 'mittel'],
            ['Ansitz mit Schleuder', 'viele Stunden', 'gering ohne Übung'],
            ['Wurfholz', 'wenig', 'Glückssache'],
          ],
        },
      },
      {
        titel: 'Zuerst ans Wasser',
        text: 'Fisch ist die ergiebigste Beute ohne Gewehr, darum hat er einen eigenen Artikel: In «Fischen» steht, welcher Fisch wo steht, wie du Haken, Legeleine, Weidenreuse, Fischzaun und Speer baust, wie du einen Fisch tötest, ausnimmst und haltbar machst, und wie du Krebse fängst. Hier nur die zwei schnellsten Mittel für den ersten Tag.',
      },
      {
        titel: 'Handleine',
        text: 'Zwei bis fünf Meter Schnur (Angelschnur, Zahnseide, aufgedrehte Fäden aus einer dicken Schnur), ein Haken, ein Wurm. Hast du keinen Haken, nimm ein beidseitig spitzes Holz- oder Knochenstäbchen, kürzer als ein Streichholz und in der Mitte angebunden: Es stellt sich im Maul quer. Wirf an ruhige, tiefe Stellen hinter Steinen und unter überhängenden Ufern, am besten in der Morgen- und Abenddämmerung, und halt dich tief, damit dein Schatten nicht aufs Wasser fällt.',
      },
      {
        titel: 'Reuse',
        text: 'Eine Reuse ist ein Korb mit Trichter: Der Fisch schwimmt durch die enge Öffnung hinein und findet nicht mehr hinaus. Die schnellste Form: Von einer grossen PET-Flasche das obere Drittel abschneiden, umgekehrt als Trichter in den Rest stecken, festbinden, ein paar Löcher stechen, Köder und einen Stein hinein. Das fängt kleine Fische und Krebse. Leg sie mit der Öffnung bachabwärts an eine ruhige Stelle, bind sie an und schau morgens und abends nach. Die grosse Reuse aus Weidenruten steht mit Massen in «Fischen».',
      },
      {
        titel: 'Schleuder und Wurfholz',
        punkte: [
          'Schleuder: Astgabel aus Hartholz (Hasel, Esche), dazu Gummi aus einem alten Veloschlauch oder Einmachgummis und ein Lederfleck. Glatte, runde Steine in Baumnussgrösse.',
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
      'Keine Schleuder, kein Wurfholz und kein selbst gebastelter Bogen auf Reh, Hirsch oder Wildschwein: Du tötest sie damit nicht, sie verenden langsam irgendwo im Wald. Was auf Grosswild taugt, steht in «Reh, Hirsch und Gämse» und «Wildschwein».',
      'Süsswasserfisch und Krebse immer ganz durchgaren, nie roh essen. Sie können Bandwürmer und andere Parasiten tragen.',
      'Schau, was hinter deinem Ziel ist. Ein Stein aus der Schleuder fliegt weit über hundert Schritte.',
      'Ins Wasser nur dort, wo du stehen kannst und die Strömung dich nicht mitnimmt. Kaltes Wasser nimmt dir in Minuten die Kraft.',
    ],
    tipp: 'Fische beissen, wenn du gerade etwas anderes machst. Leg die Reuse, bevor du Holz sammelst, und schau nach, wenn das Feuer brennt.',
    stichworte: ['ohne Waffe', 'Steinschleuder', 'Zwille', 'Fleisch beschaffen', 'jagen', 'Vögel', 'Pirsch', 'angeln', 'Hunger'],
  },

  'fallenrecht-und-ethik': {
    kurz: 'Fallenstellen ist in der Not ein Mittel unter mehreren und nie das erste. Wenn du es tust, dann so, dass kein Tier unnötig leidet und auch nächstes Jahr noch Tiere da sind.',
    abschnitte: [
      {
        titel: 'Was gilt',
        text: 'Früher waren Jagen, Fischen und Fallenstellen nur mit Berechtigung erlaubt. Was damals galt, steht im Kapitel «Früheres Recht» unter «Schweiz: Jagdrecht und Fallen». Dieses Kapitel ist für die Zeit, in der du dich selbst versorgen musst. Hier geht es um das, was auch dann gilt, wenn niemand mehr kontrolliert: kein unnötiges Leiden, nichts verschwenden, den Bestand schonen und nichts bauen, was Menschen gefährdet. Niemand setzt das durch ausser dir und deiner Gruppe.',
      },
      {
        titel: 'Vorher ehrlich fragen',
        punkte: [
          'Kannst du tauschen oder teilen? Ein Nachbarhof hat vielleicht Fleisch oder Milch übrig und braucht dafür deine Arbeit.',
          'Habe ich Wasser, Wärme und Unterschlupf gelöst? Die sind dringender. Ohne Essen hält ein gesunder Mensch Wochen durch.',
          'Gibt es Pflanzen, Vorräte oder Fisch (siehe «Essbare Wildpflanzen erkennen» und «Fischen»)? Die kosten weniger Kraft und niemandem das Leben auf die harte Art.',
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
          'Keine seltenen Tiere («Finger weg»-Liste unter «Fallenarten nach Tier»), keine Haustiere, keine Muttertiere mit Jungen, wenn du es erkennst. Im Frühling und Frühsommer säugen viele Tiere.',
          'Nichts bauen, was Menschen oder Hunde verletzen kann.',
          'Aufhören und alles abbauen, sobald die Not vorbei ist oder du weiterziehst.',
        ],
      },
      {
        titel: 'Üben, bevor es zählt',
        text: 'Knoten, Auslöser und Reusen kannst du jederzeit ohne Tier bauen und auslösen. Tu das an einem ruhigen Tag, nicht erst mit leerem Magen. Gibt es in deiner Gruppe oder auf dem Nachbarhof eine Jägerin, einen Fischer oder einen Metzger: Geh einmal mit und schau zu. Gibt es niemanden, fang mit dem Kleinsten an (Fisch, Maus im Eimer, Taube unter dem Korb) und lies vorher «Fallen kontrollieren», damit das Töten beim ersten Mal sitzt.',
      },
    ],
    achtung: [
      'Wer mehr fängt, als nachwächst, hat nächstes Jahr nichts mehr. Sprecht mit den Nachbargruppen ab, wer wo Fallen stellt, und lasst ein Gebiet ruhen, wenn die Fänge zurückgehen.',
      'Findest du ein schwer verletztes Wildtier, das nicht mehr fliehen kann: Erlöse es rasch (siehe «Fallen kontrollieren») und prüf das Fleisch wie dort beschrieben.',
    ],
    tipp: 'Alte Jäger sagen: Das Tier hat dir nichts geschuldet. Wer das im Kopf hat, baut sorgfältiger, kontrolliert pünktlicher und wirft nichts weg.',
    stichworte: ['Tierschutz', 'Tier leiden', 'Schonzeit', 'Muttertiere', 'darf ich', 'Gewissen', 'Regeln', 'überjagen'],
  },

  'fischen': {
    kurz: 'Fisch ist ohne Gewehr die ergiebigste Beute. Welcher Fisch wo steht, wie du Haken, Legeleine, Reuse und Fischzaun baust, einen Fisch sauber tötest, ausnimmst und haltbar machst.',
    brauchst: ['Schnur, je feiner und fester, desto besser', 'Haken, Nadeln oder Draht', 'Scharfes Messer', 'Kurzer Knüppel, unterarmlang', 'Weidenruten für die Reuse', 'Köder: Würmer, Maden, Heuschrecken, Teig'],
    abschnitte: [
      {
        titel: 'Welcher Fisch wo',
        text: 'Fische stehen dort, wo sie Deckung haben und die Strömung ihnen das Futter bringt, ohne dass sie dagegen anschwimmen müssen. Such zuerst diese Stellen, dann erst wirfst du aus.',
        tabelle: {
          kopf: ['Fisch', 'Erkennen', 'Wo', 'Wann und womit'],
          zeilen: [
            ['Bachforelle', 'rote und schwarze Tupfen, kleine Fettflosse hinten auf dem Rücken', 'kalter, rascher Bach: hinter grossen Steinen, unter unterspülten Ufern und Wurzeln, im tiefen Becken unter einem Absturz', 'Dämmerung und nach Regen; Wurm, Heuschrecke'],
            ['Äsche', 'hohe, lange Rückenflosse wie eine Fahne, silbergrau', 'grössere, klare Flüsse über Kies, in der Strömung', 'am Tag; Maden, kleine Würmer. Selten geworden: nimm wenige'],
            ['Egli (Flussbarsch)', 'dunkle Querstreifen, rote Bauchflossen, stachlige Rückenflosse', 'See und ruhiger Fluss: an Stegen, Mauern, versunkenen Bäumen, am Schilfrand. Immer im Schwarm', 'den ganzen Tag, im Herbst am besten; Wurm, kleines Fischchen'],
            ['Hecht', 'lang, flaches Maul wie ein Entenschnabel voller Zähne, grünlich gefleckt', 'im Schilf, zwischen Wasserpflanzen, steht still und lauert', 'Morgen und Abend, Herbst; toter kleiner Fisch am Haken. Er beisst Schnur durch: vor den Haken eine Handbreit dünnen Draht'],
            ['Weissfische (Alet, Rotauge, Rotfeder, Barbe, Brachsmen)', 'silbrig, grosse Schuppen, keine Stacheln, keine Fettflosse', 'fast überall: langsame Flüsse, Kanäle, Weiher, Seeufer. Die Barbe am Grund in der Strömung', 'Frühling bis Herbst; Teig, gekochter Mais, Wurm. Viele Gräten, aber gut'],
          ],
        },
      },
      {
        titel: 'Tageszeit und Jahreslauf',
        punkte: [
          'Tageszeit: Am besten beisst es vom ersten Licht bis die Sonne aufs Wasser scheint und wieder am Abend bis zur Dunkelheit. Über Mittag bei Sonne und Hitze lohnt es sich kaum.',
          'Wetter: Bedeckter Himmel, leichter Regen und leicht trübes, steigendes Wasser nach einem Gewitter sind gut. Braune Hochwasserbrühe und eiskaltes Schmelzwasser sind schlecht.',
          'Frühling: Weissfische und Hechte kommen zum Laichen ins flache, warme Wasser am Ufer und in überschwemmte Wiesen. Dann sind sie mit Reuse und Fischzaun am leichtesten zu fangen.',
          'Sommer: früh und spät, im Schatten, an Einläufen mit kühlem Wasser. Egli stehen an Stegen und Mauern.',
          'Herbst: die beste Zeit. Egli und Hecht fressen sich für den Winter voll und beissen den ganzen Tag.',
          'Winter: Die Fische stehen tief und träge und fressen wenig. Langsam fischen, Köder knapp über dem Grund. Die Bachforelle laicht von Oktober bis Januar auf dem Kies kleiner Bäche: Lass sie dann in Ruhe, das ist dein Fang der nächsten Jahre.',
          'Halt dich immer tief, tritt leise auf und lass deinen Schatten nicht aufs Wasser fallen. Geh bachaufwärts: Die Fische stehen mit dem Kopf gegen die Strömung und sehen dich von hinten später.',
        ],
      },
      {
        titel: 'Schnur und Haken selber machen',
        punkte: [
          'Schnur: Angelschnur findest du in Kellern, Garagen und Bootshäusern. Sonst Zahnseide, starker Nähfaden, einzelne Fäden aus einer aufgedrehten Schnur. Wie du aus Brennnesseln Schnur drehst, steht in «Schnur, Seil und Körbe». Zwei bis fünf Meter an einer Rute aus Hasel reichen.',
          'Haken aus Nadel oder Draht: Sicherheitsnadel und Draht biegst du kalt. Bieg die Spitze um einen Nagel zu einem engen U, das andere Ende zu einer kleinen Öse. Für Forelle und Egli ist der Bogen so weit wie dein kleiner Fingernagel breit.',
          'Nähnadel: Sie ist hart und bricht beim Biegen. Halt sie in die Flamme, bis sie rot glüht, lass sie langsam abkühlen und bieg sie dann. So bleibt sie aber weich und biegt sich am ersten rechten Fisch auf. Darum härten: den fertigen Haken nochmals rot glühend machen und sofort ins Wasser tauchen.',
          'Probe für jeden Haken: Häng ihn an einen Ast und zieh kräftig an der Schnur. Biegt er sich auf, härte ihn nochmals. Bricht er, war er zu spröd: Den nächsten ziehst du nach dem Härten noch einmal kurz durch die Flamme, ohne dass er glüht. Härten lässt sich nur harter Stahl: Nähnadel, Federdraht, Velospeiche. Weicher Draht bleibt weich. Biegt sich ein Drahthaken auf, nimm dickeren Draht oder eine Sicherheitsnadel, und die glühst du nicht aus.',
          'Knoten an der Öse: Schnurende durch die Öse stecken, fünfmal um die Schnur wickeln, das Ende zurück durch die kleine Schlaufe direkt an der Öse führen, mit Spucke nass machen und langsam festziehen. Kurz abschneiden.',
          'Dornhaken: Schneid von Weissdorn oder Schwarzdorn ein Zweigstück, zwei Finger breit, an dem ein starker Dorn schräg absteht. Kerb das Zweigstück oben rundum ein, wickle die Schnur dreimal straff in die Kerbe und sichere sie mit zwei halben Schlägen (siehe «Seile und Bindungen»).',
          'Knebelhaken: ein beidseitig spitzes Stäbchen aus Hartholz oder Knochen, kürzer als ein Streichholz, in der Mitte angebunden (Bild in «Jagd ohne Gewehr»). Der Fisch muss ihn schlucken, also warte nach dem Biss, bis du langsam auf zehn gezählt hast.',
          'Selbst gemachte Haken haben keinen Widerhaken. Halt die Schnur nach dem Biss immer straff und zieh den Fisch in einem Zug ans Ufer.',
          'Gewicht und Schwimmer: Ein kleiner Stein oder eine Schraubenmutter, eine Handbreit über dem Haken angebunden, bringt den Köder zum Grund. Ein Stück Kork, Rinde oder ein trockenes Hölzchen an der Schnur zeigt dir den Biss: Es zuckt und taucht ab.',
          'Köder: Würmer findest du unter Steinen, Brettern und im Mist, Maden in morschem Holz, Heuschrecken am Morgen im taunassen Gras, wenn sie noch steif sind. Den Haken ganz im Köder verstecken, nur die Spitze schaut heraus.',
        ],
      },
      {
        titel: 'Legeleine',
        text: 'Die Legeleine fischt in der Nacht für dich: eine lange Schnur am Grund mit mehreren beköderten Haken.',
        schritte: [
          'Nimm eine starke Hauptschnur, fünf bis zehn Schritte lang.',
          'Bind alle Armlängen eine Seitenschnur an, zwei Handbreit lang, mit einem Haken am Ende. Der Abstand muss grösser sein als zwei Seitenschnüre zusammen, sonst verwickeln sie sich. Fünf bis zehn Haken genügen.',
          'Bind ein Ende der Hauptschnur an einen Pflock oder eine Wurzel am Ufer, ans andere einen faustgrossen Stein.',
          'Beködere alle Haken mit Wurm oder einem Streifen Fisch.',
          'Wirf den Stein bei Dämmerung schräg bachabwärts in tieferes, ruhiges Wasser, so dass die Schnur gestreckt am Grund liegt.',
          'Hol sie beim ersten Licht ein, Hand über Hand. Töte jeden Fisch sofort. Ein Fisch, der schon tot am Haken hängt, ist nur gut, wenn die Kiemen noch kräftig rot und die Augen klar sind. Sonst wird er Köder.',
        ],
      },
      {
        titel: 'Reuse aus Weidenruten',
        text: 'Die Reuse ist ein langer Korb mit einem Trichter im Eingang. Einmal gebaut, fängt sie jede Nacht. Du brauchst rund 30 gerade, frisch geschnittene Ruten von Weide oder Hasel, bleistiftdick und so lang wie dein Arm mit einer Handlänge dazu, nochmals rund 30 dünnere, unterarmlange für den Trichter (bei sehr dünnen Ruten 35 bis 40), vier dickere für die Reifen und Schnur, Bast oder Draht zum Binden. Die Masse sind bewährte Richtwerte.',
        schritte: [
          'Bieg vier Reifen und bind die Enden überlappt zusammen: zwei grosse (30 cm, vom Ellbogen bis zum Handgelenk), einen mittleren (20 cm, eine gespreizte Hand) und einen kleinen (10 cm, eine Faust breit).',
          'Bind die 30 langen Ruten rundum aussen an einen grossen Reifen, das dicke Ende vorn, eine Fingerbreite Abstand. Durch die Lücken entwischen die ganz Kleinen, und das ist gut so.',
          'Schieb den mittleren Reifen bis zur halben Länge hinein und bind jede Rute daran fest. Den kleinen Reifen bindest du zwei Handbreit vor den Spitzen ein. Der Korb wird nach hinten enger.',
          'Fass die Spitzen hinten zusammen und bind sie mit einer Schnur zu, die du wieder lösen kannst. Hier leerst du die Reuse.',
          'Trichter: Bind die dünnen Ruten (rund 30, bei sehr dünnen Ruten 35 bis 40) mit dem dicken Ende rundum an den zweiten grossen Reifen, eine Fingerbreite Abstand wie beim Korb. Mit weniger Ruten klaffen am Reifen Lücken, durch die ein handlanger Fisch wieder hinausschwimmt. Hast du zu wenige, flicht vom Reifen bis zur halben Trichterlänge Schnur oder ganz dünne Ruten rundum ein, abwechselnd vor und hinter den Ruten durch, Runde um Runde mit einer Fingerbreite Abstand. Nirgends darf mehr als ein Finger breit offen bleiben. Zieh die Spitzen mit einer Schnur zusammen, bis ein Loch bleibt, durch das deine Faust knapp passt. Die Spitzen bleiben frei und federn: Hinein drückt der Fisch sie auseinander, zurück stechen sie ihm entgegen.',
          'Steck den Trichter mit den Spitzen voran in den Korb und bind Reifen an Reifen.',
          'Leg einen Stein und den Köder hinein: zerdrückte Schnecken, Würmer, Fischinnereien, in einen Lappen gebunden, damit sie nicht wegschwimmen.',
          'Leg die Reuse an den Grund, wo Fische durchmüssen: in eine Rinne zwischen Steinen, unter ein unterspültes Ufer, vor den Schilfrand. Im Bach zeigt die Öffnung bachabwärts, der Geruch des Köders zieht die Fische von unten heran. Bind sie am Ufer an und leg links und rechts Steine als Leitwand.',
          'Schau morgens und abends nach. Was zu klein ist (kürzer als deine Hand), lässt du wieder schwimmen.',
        ],
      },
      {
        titel: 'Fischzaun, Steinwehr und Netz',
        punkte: [
          'Steinwehr: Such im Bach eine flache Stelle, höchstens knietief. Schicht von beiden Ufern her je eine Mauer aus Steinen auf, schräg bachabwärts, so dass sie ein V bilden. Die Mauern schauen eine Handbreit aus dem Wasser. An der Spitze bleibt eine Lücke, so breit wie deine Reuse.',
          'Fischzaun: Wo Steine fehlen, schlägst du daumendicke Pfähle in den Grund, eine Handbreit auseinander, und flichtst Ruten waagrecht dazwischen. Gleiche Form, gleiche Lücke.',
          'Leg die Reuse in die Lücke, hier mit der Öffnung bachaufwärts, und bind sie fest. Geh dann 50 Schritte am Ufer hinauf, steig ins Wasser und wate langsam hinunter. Schlag dabei mit einem Ast aufs Wasser und stocher unter die Ufer. Die Fische fliehen vor dir ins V und in die Reuse.',
          'Lass das Wehr über Nacht stehen, dann fängt es auch ohne Treiben, was bachabwärts zieht.',
          'Netz: Findest du ein Fischernetz, ein Vogelschutznetz aus einem Garten oder ein altes Tornetz, spann es am Abend quer durch eine ruhige Bucht oder vor eine Bachmündung: unten Steine anbinden, oben Holzstücke oder leere Flaschen als Schwimmer. Am Morgen einholen. Maschen, durch die zwei Finger passen, fangen Fische ab Handlänge.',
          'Öffne die Lücke und hol das Netz ein, wenn du genug hast. Ein Bach, der wochenlang gesperrt ist, ist im nächsten Jahr leer.',
        ],
      },
      {
        titel: 'Fischspeer',
        punkte: [
          'Bau: eine gerade Stange aus Hasel oder Esche, daumendick, anderthalbmal so lang wie du. Spalt das dünnere Ende kreuzweise eine Handlänge tief in vier Zinken. Wickle unterhalb des Spalts fest Schnur herum, damit er nicht weiterreisst. Klemm zwei kurze Hölzchen kreuzweise in den Spalt, so spreizen sich die Zinken. Spitz jede Zinke an und härte sie kurz über der Glut, bis sie braun wird, nicht schwarz.',
          'Wo: nur in klarem, höchstens knietiefem Wasser, an Fischen, die still stehen. Am besten nachts mit einer Fackel oder Lampe: Das Licht blendet sie, und sie bleiben stehen.',
          'Zielen: Das Wasser knickt deinen Blick. Der Fisch steht tiefer und näher, als er aussieht. Ziel unter seinen Bauch. Tauch die Speerspitze schon vorher ins Wasser und schieb sie langsam bis auf eine Handbreit heran.',
          'Stossen, nicht werfen: ein kurzer, harter Stoss, den Fisch an den Grund drücken und mit der anderen Hand hinter den Kiemen fassen. Erst dann hochheben.',
          'Ehrlich: Das braucht viel Übung und bringt weniger als eine Reuse. Es lohnt sich, wenn im Frühling grosse Fische im Flachen laichen.',
        ],
      },
      {
        titel: 'Eisfischen',
        punkte: [
          'Nur auf stehendem Wasser (See, Weiher), nie auf einem Fluss. Geh nie allein: Eine zweite Person bleibt am Ufer, mit einem Seil oder einer langen Stange.',
          'Dicke: Hack am Ufer über knietiefem Wasser ein Loch und miss. Klares, dunkles Eis muss mindestens 15 cm dick sein, so hoch wie deine Faust mit abgespreiztem Daumen. Weisses, milchiges Eis und Eis unter Schnee tragen nur halb so viel: doppelte Dicke. Miss alle zwanzig Schritte neu.',
          'Meide Einläufe und Ausläufe, Schilf, Stege, Stellen über Quellen und dunkle, nasse Flecken. Dort ist das Eis dünn. Bei Tauwetter und im Frühling gehst du nicht mehr drauf, auch wenn es dick aussieht.',
          'Trag eine drei Schritte lange Stange quer vor dem Bauch und zwei grosse Nägel an einer Schnur um den Hals. Brichst du ein, bleibt die Stange auf dem Eis liegen, und mit den Nägeln ziehst du dich heraus.',
          'Knackt es oder läuft Wasser aufs Eis: sofort flach hinlegen und auf dem Bauch in der eigenen Spur zurückkriechen.',
          'Eingebrochen: Dreh dich zu der Seite, von der du gekommen bist, dort hat das Eis getragen. Arme weit aufs Eis, mit den Beinen kräftig strampeln, bis du waagrecht liegst, dann bäuchlings hinausziehen und wegrollen, nicht aufstehen (siehe «Lawinen, Eis und Wasser»).',
          'Aufwärmen danach: Zittert die Person und ist klar im Kopf, dann nasse Kleider aus, trocken einpacken, ans Feuer, warm und süss trinken. Zittert sie nicht mehr und ist benommen: flach lagern, kaum bewegen, nicht ans heisse Feuer, einpacken und langsam am Rumpf wärmen (siehe «Kälte, Hitze und Bisse»).',
          'Fischen: Schlag mit dem Beil ein Loch, höchstens zwei Hände breit. Lass einen kleinen Haken mit Wurm oder Made bis zum Grund, heb ihn eine Handbreit an und zupf alle paar Atemzüge leicht daran. Egli stehen im Winter im Schwarm: Beisst nach einer Viertelstunde nichts, hack zwanzig Schritte weiter ein neues Loch.',
          'Steck beim Weggehen einen Ast ins Loch, damit niemand hineintritt.',
        ],
      },
      {
        titel: 'Töten und ausnehmen',
        text: 'Ein Fisch, der an der Luft erstickt, leidet lange, und sein Fleisch verdirbt schneller. Töte jeden Fisch, sobald er an Land ist.',
        schritte: [
          'Fass den Fisch mit nasser Hand oder einem nassen Tuch fest hinter dem Kopf, den Rücken nach oben.',
          'Schlag: zwei, drei harte Schläge mit dem Knüppel von oben auf den Kopf, knapp hinter den Augen. Der Fisch zittert kurz und wird schlaff. Kipp ihn zur Seite: Dreht sich das Auge nicht mehr mit, ist er betäubt.',
          'Kiemenschnitt: Heb den Kiemendeckel an der Kopfseite an. Darunter liegen die roten Kiemen wie vier Kämme hintereinander. Fahr mit der Klinge dahinter und schneid sie alle durch, bis auf den Knochen, auf beiden Seiten. Es blutet stark, und genau das soll es: Der Fisch stirbt, und das Fleisch hält länger. Halt ihn eine Weile mit dem Kopf nach unten.',
          'Schuppen: Bei Egli, Hecht und Weissfischen schabst du die Schuppen mit dem Messerrücken vom Schwanz zum Kopf ab. Bei der Forelle ist das nicht nötig.',
          'Bauchschnitt: Stich die Messerspitze beim After ein, dem kleinen Loch vor der hintersten Flosse am Bauch. Schneid flach, die Schneide nach aussen, in der Bauchmitte nach vorn bis zwischen die Kiemen. Nur durch die Bauchwand, nicht in die Tiefe.',
          'Fass vorne am Schlund alle Eingeweide und zieh sie nach hinten heraus. Am After schneidest du den Darm ab. An der Leber hängt die Galle, ein kleines grünes Bläschen: nicht zerdrücken.',
          'Blutstreifen: Innen am Rückgrat liegt unter einem Häutchen ein dunkelroter Streifen, die Niere. Ritz das Häutchen der Länge nach auf und kratz den Streifen mit dem Daumennagel heraus.',
          'Schneid die Kiemen heraus oder den Kopf ab. Kiemen verderben zuerst.',
          'Spül den Fisch mit sauberem Wasser aus und gar ihn am selben Tag, oder mach ihn haltbar. Die Innereien sind Köder für Reuse und Krebse.',
        ],
      },
      {
        titel: 'Was du nicht isst',
        punkte: [
          'Barbe: Du erkennst sie an vier Bartfäden am Maul, das nach unten zeigt. Ihr Rogen (die Eier, zwei gelbliche Säcke im Bauch) und die dünnen Bauchlappen darum herum machen heftiges Erbrechen und Durchfall, auch gekocht, am stärksten in der Laichzeit von Mai bis Juli. Iss von der Barbe nur das Rückenfleisch und in diesen Monaten am besten gar keine.',
          'Galle: sehr bitter. Ist sie ausgelaufen, schneid alles grün verfärbte Fleisch weg.',
          'Rogen anderer Fische: Im Zweifel weglassen, vor allem beim Hecht (Erfahrungswert, er bekommt vielen nicht).',
          'Roh: nie. Egli, Hecht und andere Seefische tragen oft den Fischbandwurm. Gar den Fisch, bis das Fleisch überall weiss und undurchsichtig ist und sich von der Gräte löst.',
          'Tot gefundene Fische, Fische mit Geschwüren, weissem Belag wie Watte oder stark aufgetriebenem Bauch.',
          'Verdorben: trübe, eingefallene Augen, graue oder braune Kiemen, weiches Fleisch, in dem der Fingerdruck als Delle bleibt, stechender Geruch. Wegwerfen oder als Köder brauchen.',
        ],
      },
      {
        titel: 'Haltbar machen',
        text: 'Fisch verdirbt schneller als jedes Fleisch: ohne Kälte in wenigen Stunden. Für Vorrat gibt es drei Wege. Trockenfisch gelingt mit mageren Fischen (Egli, Hecht, Weissfische); fette Forellen räucherst du besser.',
        schritte: [
          'Trockenfisch: Fisch ausnehmen, Kopf ab, vom Bauch her bis zur Rückenhaut aufschneiden und flach aufklappen. Grosse Fische in fingerdicke Streifen schneiden.',
          'Rundum dick mit Salz einreiben und eine Nacht kühl liegen lassen. Am Morgen abtupfen.',
          'Im Schatten in den Wind hängen, aufgespreizt mit Hölzchen, hoch über dem Boden. Daneben ein kleines, rauchendes Feuer hält die Fliegen fern. Bei feuchtem Wetter hängst du ihn unter Dach über die warme, nicht heisse Feuerstelle.',
          'Fertig ist er nach mehreren Tagen, wenn er hart ist wie Holz und beim Biegen bricht. Trocken, luftig und mäusesicher im Stoffsack aufgehängt hält er Monate (Erfahrungswert). Vor dem Essen einweichen und durchkochen. Mehr dazu in «Trocknen».',
        ],
        tabelle: {
          kopf: ['Methode', 'So geht es', 'Hält etwa'],
          zeilen: [
            ['Lebend im Wasser', 'in der Reuse oder in einem Korb im kühlen, fliessenden Wasser lassen', 'bis zur nächsten Kontrolle'],
            ['Frisch, ohne Kälte', 'ausgenommen, im Schatten in feuchtes Gras oder ein nasses Tuch gewickelt', 'wenige Stunden'],
            ['Frisch, kalt', 'ausgenommen auf Schnee oder Eis', '1 Tag, höchstens 2'],
            ['Durchgegart', 'zugedeckt am kühlsten Platz', 'bis zum nächsten Tag'],
            ['Heiss geräuchert', 'siehe «Räuchern», danach kalt lagern', '2 bis 4 Tage'],
            ['Stark eingesalzen', '250 g Salz pro Kilo, ganz in Lake, kühl, siehe «Salzen»', '3 bis 6 Monate'],
            ['Trockenfisch', 'gesalzen und hart getrocknet, siehe oben', 'Monate (Erfahrungswert)'],
          ],
        },
      },
      {
        titel: 'Krebse',
        text: 'In vielen Bächen, Weihern und Seen leben Krebse. Die drei einheimischen Arten (Edelkrebs, Dohlenkrebs, Steinkrebs) sind fast verschwunden: Lass sie. Häufig sind eingeschleppte Arten, vor allem der Signalkrebs: gross, glatt, mit einem hellen, weiss-bläulichen Fleck am Scherengelenk. Krebse kommen nachts aus ihren Verstecken. Leg bei Dämmerung Fischreste ins flache Wasser, warte eine Stunde und greif sie mit der Hand von hinten am Rücken, oder leg eine Reuse mit Köder aus. Zuerst töten (ein Schnitt längs durch Kopf und Brust, siehe «Fallen kontrollieren»), dann kochen, bis du langsam auf 600 gezählt hast. Essbar sind Schwanz und Scheren. Lebend halten sie sich feucht und kühl höchstens einen Tag; tote sortierst du vor dem Kochen aus. Trag nie lebende Krebse oder nasses Gerät von einem Gewässer ins andere, so verschleppst du die Krebspest.',
      },
    ],
    achtung: [
      'Fisch und Krebse immer ganz durchgaren, nie roh essen: Fischbandwurm und andere Parasiten. Von der Barbe nie Rogen und Bauchlappen.',
      'Ins Wasser nur dort, wo du stehen kannst und die Strömung dich nicht mitnimmt. Kaltes Wasser nimmt dir in Minuten die Kraft. Nach Regen steigt ein Bergbach in kurzer Zeit: Hörst du es oben rauschen oder wird das Wasser braun, geh sofort hinaus.',
      'Aufs Eis nie allein, nie auf Flüssen und nie unter 15 cm klarem Eis. Wer einbricht und nicht in wenigen Minuten herauskommt, ertrinkt.',
      'Stacheln von Egli und die Zähne des Hechts machen tiefe, schmutzige Stiche. Fass den Egli von vorn nach hinten über den Rücken, so legen sich die Stacheln an, und greif dem Hecht nie ins Maul. Stiche auswaschen (siehe «Wunden und Blutungen»).',
      'Fisch, der riecht oder dessen Fleisch weich ist, rettet auch Kochen nicht. Im Zweifel ist er Köder.',
    ],
    tipp: 'Der Anfänger fischt dort, wo es schön ist. Der Fisch steht dort, wo es mühsam ist: unter dem Brombeergestrüpp, hinter dem glitschigen Stein, im Schatten der Brücke. Geh dahin.',
    stichworte: ['angeln', 'Fisch fangen', 'Angelhaken', 'Fischhaken', 'Forelle', 'Egli', 'Fisch ausnehmen', 'Fischfalle', 'Netz', 'Hunger', 'Hecht'],
  },
};
