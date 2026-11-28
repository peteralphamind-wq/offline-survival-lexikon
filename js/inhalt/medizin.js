// Artikel für das Kapitel «medizin». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
export default {
  'wunden-und-blutungen': {
    kurz: 'Starke Blutung: sofort fest draufdrücken, Druckverband, hochlagern. Kleine Wunden mit sauberem Wasser spülen und abdecken. Pflanzen kommen erst danach und nur bei Kleinigkeiten.',
    brauchst: ['Sauberster Stoff, den du hast', 'Stoffstreifen oder Binde', 'Trinkwasser', 'Handschuhe oder Plastiksack'],
    schritte: [
      'Starke Blutung: Schütz deine Hand mit Handschuh oder Plastiksack, wenn einer da ist. Nicht danach suchen, wenn es spritzt.',
      'Leg die Person hin. Wer viel Blut verliert, kippt sonst um.',
      'Drück mit dem saubersten Stoff fest direkt auf die Wunde. Mindestens 10 Minuten durchdrücken, nicht zwischendurch nachschauen.',
      'Heb den verletzten Arm oder das Bein über Herzhöhe, solange es nicht gebrochen aussieht.',
      'Druckverband: Stoff auf die Wunde, darauf ein festes Polster (zusammengerolltes Tuch, Verbandpäckli), dann straff umwickeln und verknoten.',
      'Blutet es durch: zweites Polster obendrauf und nochmals wickeln. Den ersten Verband nicht abnehmen.',
      'Ruf 144 (oder 112). Im Gebirge Rega 1414.',
      'Person flach lagern, zudecken, auch von unten gegen die Bodenkälte. Nicht allein lassen.',
      'Schau alle paar Minuten: Sind Finger oder Zehen hinter dem Verband noch warm und rosa? Wenn nicht, ein wenig lockern.',
    ],
    abschnitte: [
      {
        titel: 'Wenn Druck nicht reicht',
        text: 'Nur wenn es an Arm oder Bein lebensbedrohlich blutet und fester Druck es nicht stoppt, bindest du ab: Ein mindestens drei Finger breites Stoffband eine Handbreit oberhalb der Wunde (nie auf einem Gelenk) umlegen, verknoten, einen Stock in den Knoten stecken und drehen, bis die Blutung steht. Stock festbinden, Uhrzeit aufschreiben, nicht mehr lösen. Das tut sehr weh und ist trotzdem richtig. Schnur, Draht oder ein schmaler Gurt schneiden ein und taugen nicht.',
      },
      {
        titel: 'Kleine Wunden versorgen',
        schritte: [
          'Hände waschen.',
          'Wunde reichlich mit Trinkwasser spülen, am besten abgekocht und abgekühlt. Lieber einen halben Liter als einen Schluck.',
          'Sichtbaren Dreck mit dem Wasserstrahl oder einem sauberen Tuchzipfel herausholen.',
          'Kurz bluten lassen ist in Ordnung, das spült mit.',
          'Mit sauberem, trockenem Stoff abdecken und fixieren. Ideal ist Stoff, der ausgekocht und getrocknet wurde.',
          'Jeden Tag anschauen und frisch verbinden. Wird der Verband nass oder dreckig, sofort wechseln.',
        ],
      },
      {
        titel: 'Pflanzen für Kleinigkeiten',
        punkte: [
          'Schafgarbe: Blätter fein zerteilt wie eine kleine Feder, zäher, leicht behaarter Stängel, weisse bis rosa Blütenschirme, herber Duft. 2 gehäufte Teelöffel getrocknetes Kraut mit einer grossen Tasse (2,5 dl) kochendem Wasser übergiessen, 10 Minuten zugedeckt ziehen lassen, abseihen, abkühlen lassen. Als Waschung oder Umschlag für Schürfungen und oberflächliche Kratzer.',
          'Kamille: 1 Esslöffel Blüten auf eine Tasse, 10 Minuten zugedeckt ziehen lassen. Abgekühlt als Waschung für gereizte Haut und kleine Schürfungen. Erkennungsmerkmale im Artikel «Verdauung und Magen».',
          'Ringelblume: als Aufguss wie Kamille oder als Salbe auf Schürfungen, die schon trocken und geschlossen sind. Siehe «Salben und Umschläge».',
          'Spitzwegerich: schmale Blätter in einer Rosette am Boden, mit 3 bis 7 Längsrippen, die beim Zerreissen Fäden ziehen. Sauber gewaschen und zerquetscht auf Insektenstiche und Brennnesselstellen. Nicht in tiefe Wunden stopfen.',
        ],
      },
      {
        titel: 'Verwechslungen',
        punkte: [
          'Schafgarbe gegen giftige Doldenblütler (Gefleckter Schierling, Hundspetersilie): Diese haben kahle, hohle Stängel und Blütenstrahlen, die alle von einem Punkt ausgehen wie Schirmspeichen. Schafgarbe ist zäh, markig, fein behaart und riecht würzig.',
          'Spitzwegerich ohne Blüte gegen junge Herbstzeitlose oder Maiglöckchen: Deren Blätter sind glatt, glänzend und ohne die kräftigen, fädenziehenden Rippen. Für die Haut ist das weniger heikel als für den Tee, aber gewöhn dir das genaue Hinschauen an.',
        ],
      },
    ],
    achtung: [
      'Sofort Hilfe holen: Blut spritzt im Pulsschlag, die Blutung steht nach 10 bis 15 Minuten festem Druck nicht, oder die Person wird blass, kaltschweissig, unruhig oder verwirrt (Schock).',
      'Zum Arzt innert etwa 6 Stunden: Wunde klafft, ist tief oder länger als etwa 2 cm, liegt im Gesicht, an Hand oder Gelenk, oder Finger sind taub oder lassen sich nicht bewegen. Nicht selber nähen.',
      'Immer zum Arzt: Bisswunden von Tier oder Mensch, tiefe Stichwunden, Dreck, der sich nicht ausspülen lässt, und jede Wunde, wenn du nicht sicher weisst, wann deine letzte Starrkrampf-Impfung (Tetanus) war.',
      'Steckt etwas Grosses in der Wunde (Ast, Messer): nicht herausziehen. Rundherum polstern, fixieren, 144.',
      'Infektion: Rötung breitet sich aus, roter Streifen zieht Richtung Herz, pochender Schmerz, Eiter, Fieber, geschwollene Knoten in Achsel oder Leiste. Dann hört Selbstbehandlung auf.',
      'Keine Pflanzen, keine Salbe und kein Schnaps in tiefe oder stark blutende Wunden. Ungewaschene Blätter bringen Erde und damit Keime hinein.',
      'Wer Blutverdünner nimmt, blutet länger: länger drücken und früher Hilfe holen. Schafgarbe, Kamille und Ringelblume nicht bei Allergie auf Korbblütler; Schafgarbe für Kinder unter 12 Jahren und in der Schwangerschaft lieber weglassen.',
    ],
    tipp: 'Zehn Minuten drücken fühlt sich an wie eine halbe Stunde. Zähl langsam bis 600 oder sing ein Lied dreimal durch, aber lass nicht los, um nachzuschauen.',
  },

  'fieber-und-entzuendung': {
    kurz: 'Fieber ist Abwehrarbeit des Körpers, kein Feind. Viel trinken, ruhen, beobachten. Linden- und Holunderblüten begleiten, heilen aber nichts. Entscheidend ist, die Warnzeichen zu kennen.',
    brauchst: ['Viel zu trinken', 'Tücher für Wadenwickel', 'Lindenblüten oder Holunderblüten', 'Thermometer, wenn vorhanden'],
    abschnitte: [
      {
        titel: 'Zuerst das Einfache',
        punkte: [
          'Ruhe und Wärme, aber nicht einpacken, wenn die Person glüht. Leichte Decke, leichte Kleider.',
          'Trinken: als Erwachsener mindestens 2 Liter am Tag, bei Schwitzen mehr. Der Urin soll hell bleiben.',
          'Beim Frieren und Schüttelfrost (Fieber steigt): zudecken, warm trinken. Beim Schwitzen (Fieber fällt): trockene Kleider, weiter trinken.',
          'Leicht essen, wenn Hunger da ist. Niemand muss.',
          'Fieber muss nicht um jeden Preis herunter. Wichtiger als die Zahl ist, wie es der Person geht: Trinkt sie, ist sie ansprechbar, atmet sie ruhig?',
        ],
      },
      {
        titel: 'Temperatur einordnen',
        tabelle: {
          kopf: ['Gemessen', 'Bedeutung'],
          zeilen: [
            ['bis 37,5 °C', 'normal'],
            ['37,6 bis 38 °C', 'erhöht'],
            ['38 bis 39 °C', 'Fieber'],
            ['über 39 °C', 'hohes Fieber'],
            ['über 39,5 °C', 'Hilfe suchen'],
          ],
        },
      },
      {
        titel: 'Wadenwickel',
        schritte: [
          'Nur machen, wenn Beine und Füsse warm sind. Nie bei Frösteln, Schüttelfrost oder kalten Füssen.',
          'Zwei Tücher in handwarmes Wasser tauchen (nicht kalt) und auswringen.',
          'Satt um beide Waden wickeln, vom Knöchel bis unters Knie. Trockenes Tuch darüber.',
          'Nach 10 bis 15 Minuten abnehmen, wenn die Tücher warm geworden sind. Höchstens dreimal hintereinander.',
          'Füsse und Oberkörper dabei zugedeckt lassen.',
        ],
      },
      {
        titel: 'Lindenblüten und Holunderblüten',
        punkte: [
          'Lindenblütentee: 1 gehäufter Teelöffel getrocknete Blüten pro Tasse (1,5 dl), kochend übergiessen, 10 Minuten zugedeckt ziehen lassen. 2 bis 4 Tassen am Tag, möglichst heiss.',
          'Holunderblütentee: 2 Teelöffel getrocknete Blüten pro Tasse, 5 bis 10 Minuten ziehen lassen. Bis 3 Tassen am Tag.',
          'Beide machen warm und fördern das Schwitzen. Danach ins Bett, trocken umziehen. Bei Herzschwäche oder wenn jemand schon sehr geschwächt ist, keine Schwitzkur.',
          'Linde erkennen: Baum mit herzförmigen, gesägten Blättern. Die duftenden, gelblichen Blüten hängen in kleinen Büscheln an einem schmalen, hellgrünen Flügelblatt. Blüte im Juni und Juli. Mit Flügelblatt pflücken.',
          'Schwarzer Holunder erkennen: Strauch oder kleiner Baum mit verholztem Stamm, weissem Mark in den Zweigen, Blätter aus meist 5 Teilblättchen. Flache, tellergrosse, cremeweisse Blütenschirme im Mai und Juni, süsslich duftend.',
        ],
      },
      {
        titel: 'Holunder: die Verwechslungen',
        punkte: [
          'Zwerg-Holunder (Attich): giftig. Er ist eine Staude ohne Holzstamm, höchstens mannshoch, riecht unangenehm, die Blüten haben rötlich-violette Staubbeutel, die schwarzen Beeren stehen aufrecht statt zu hängen.',
          'Roter Holunder: blüht schon im April grünlich-gelb in eiförmigen Rispen, hat rote Beeren und braunes Mark. Nicht für Tee.',
          'Beim Schwarzen Holunder nur die Blüten nehmen. Blätter, Rinde, grüne Stiele und rohe Beeren machen Erbrechen und Durchfall.',
        ],
      },
      {
        titel: 'Örtliche Entzündung',
        text: 'Rot, warm, geschwollen, schmerzhaft: Das ist eine Entzündung. Stell die Stelle ruhig, lagere sie hoch und kühl mit feuchten Tüchern, je 15 bis 20 Minuten. Auf gereizter Haut helfen kühle Kamillenumschläge. Bei Entzündungen in Mund und Hals gurgelst du mit Salbeitee: 1 gehäufter Teelöffel getrocknete Blätter pro Tasse, 10 Minuten ziehen lassen, lauwarm mehrmals täglich gurgeln und ausspucken. Eiterbeulen nicht ausdrücken, das treibt die Keime tiefer.',
      },
    ],
    achtung: [
      'Hilfe holen bei Fieber über 39,5 °C, bei Fieber länger als 3 Tage oder wenn es nach einer Besserung wieder kommt.',
      'Sofort 144: Nackensteife (Kinn geht nicht auf die Brust), starke Kopfschmerzen mit Lichtscheu, Verwirrtheit, schwer weckbar, Krampfanfall, Atemnot, oder rot-violette Hautpünktchen, die nicht verblassen, wenn du ein Glas daraufdrückst.',
      'Ebenfalls zum Arzt: Fieber nach einer Wunde, einem Zeckenstich oder einer Fernreise, Fieber mit starken Bauch- oder Flankenschmerzen, Brennen beim Wasserlösen, kaum noch Urin, oder wenn jemand nicht mehr trinkt.',
      'Bei einer Entzündung: Rötung breitet sich aus, roter Streifen Richtung Herz, Eiter, Fieber dazu. Dann braucht es einen Arzt, kein Kraut.',
      'Säuglinge unter 3 Monaten mit 38 °C oder mehr: sofort zum Arzt, auch wenn sie sonst munter wirken. Kleine Kinder können Fieberkrämpfe bekommen: auf die Seite legen, nichts in den Mund stecken, 144.',
      'Schwangere, Menschen über 75, mit Herz- oder Lungenkrankheit oder geschwächter Abwehr: Fieber früh abklären, nicht drei Tage warten.',
      'Weidenrinde gegen Fieber nicht für Kinder und Jugendliche unter 18 und nicht für Schwangere (siehe «Schmerzmittel aus der Natur»). Holunderblütentee ist für Kinder unter 12 nicht geprüft, Lindenblütentee nicht unter 4 Jahren. Keine Wickel mit Alkohol oder Essigessenz, kein kaltes Bad.',
    ],
    tipp: 'Schreib dir dreimal am Tag Uhrzeit, Temperatur und Trinkmenge auf, notfalls mit Kohle auf ein Brett. Nach zwei Tagen weisst du selber nicht mehr, ob es besser oder schlechter wird, der Zettel schon.',
  },

  'verdauung-und-magen': {
    kurz: 'Bei Durchfall und Erbrechen rettet dich das Trinken, nicht der Tee. Trinklösung aus Wasser, Zucker und Salz, dann Schonkost. Fenchel, Kümmel, Pfefferminze und Kamille helfen bei Krämpfen und Blähungen.',
    brauchst: ['Sauberes Wasser', 'Zucker und Salz', 'Fenchel, Kümmel, Pfefferminze oder Kamille', 'Rüebli, Reis oder Äpfel'],
    abschnitte: [
      {
        titel: 'Trinklösung bei Durchfall',
        schritte: [
          '1 Liter Wasser abkochen und abkühlen lassen.',
          '6 gestrichene Teelöffel Zucker und einen halben gestrichenen Teelöffel Salz darin auflösen.',
          'Probieren: Es darf nicht salziger schmecken als Tränen. Sonst mit Wasser verdünnen.',
          'In kleinen Schlucken trinken, über den Tag verteilt. Als Erwachsener nach jedem dünnen Stuhl etwa eine grosse Tasse nachtrinken.',
          'Bei Erbrechen: alle 2 bis 3 Minuten einen Teelöffel oder kleinen Schluck. Das bleibt eher drin als ein ganzes Glas.',
          'Jeden Tag frisch ansetzen.',
        ],
      },
      {
        titel: 'Schonkost',
        punkte: [
          'Rüeblisuppe: 500 g geschälte Rüebli in 1 Liter Wasser mindestens 1 Stunde kochen, fein zerdrücken, mit abgekochtem Wasser wieder auf 1 Liter auffüllen, einen knappen halben Teelöffel Salz dazu. Löffelweise über den Tag.',
          'Reis oder Haferflocken weich in Wasser gekocht, Zwieback, altes Brot, Banane, Salzkartoffeln.',
          'Apfel mit Schale fein reiben und stehen lassen, bis er braun ist. Dann essen.',
          'Getrocknete Heidelbeeren: 1 bis 2 Esslöffel gut kauen oder 10 Minuten in einer Tasse Wasser köcheln und trinken, mehrmals täglich. Nur getrocknete, frische wirken eher abführend.',
          'Weglassen, bis es besser ist: Fettiges, Rohkost, Milch, Alkohol, Kaffee.',
        ],
      },
      {
        titel: 'Tees für Magen und Darm',
        tabelle: {
          kopf: ['Pflanze', 'Wofür', 'Pro Tasse (1,5 dl)'],
          zeilen: [
            ['Fenchel', 'Blähungen, Krämpfe', '1 TL Früchte zerstossen, 10 bis 15 Min.'],
            ['Kümmel', 'Blähungen, Völlegefühl', '1 knapper TL zerstossen, 10 bis 15 Min.'],
            ['Pfefferminze', 'Krämpfe, Übelkeit', '1 EL Blätter, 10 Min.'],
            ['Kamille', 'gereizter Magen, Krämpfe', '1 EL Blüten, 5 bis 10 Min.'],
          ],
        },
      },
      {
        titel: 'So machst du den Tee',
        text: 'Mit kochendem Wasser übergiessen und immer zudecken, sonst verfliegen die duftenden Öle, auf die es ankommt. Fenchel- und Kümmelfrüchte kurz vorher zwischen zwei Steinen oder mit dem Löffelrücken anquetschen. 3 Tassen am Tag, warm und in Ruhe zwischen den Mahlzeiten. Fenchel und Kümmel kannst du halb und halb mischen.',
      },
      {
        titel: 'Erkennen und Verwechseln',
        punkte: [
          'Echte Kamille: Der gelbe Blütenboden ist kegelförmig hochgewölbt und innen hohl (längs aufschneiden). Typischer Kamillenduft, Blätter fein fadenförmig. Geruchlose Kamille und Hundskamille haben einen gefüllten Blütenboden und riechen nicht oder unangenehm. Sie nützen nichts und reizen eher.',
          'Pfefferminze und andere Minzen: vierkantiger Stängel, Blätter immer paarweise gegenüber, beim Zerreiben klarer Minzgeruch. Ohne den Geruch ist es keine Minze.',
          'Fenchel und Kümmel sind Doldenblütler und haben tödlich giftige Verwandte (Gefleckter Schierling, Hundspetersilie). Nimm sie aus dem Garten oder Vorrat. Wilden Kümmel nur sammeln, wenn du ihn wirklich kennst und die Früchte beim Zerbeissen eindeutig nach Kümmel schmecken und riechen.',
          'Heidelbeere: grüne, kantige Zweige, Saft färbt Finger und Zunge blaurot. Die Tollkirsche trägt eine einzelne, glänzend schwarze, kirschgrosse Beere in einem grünen Stern an einer hüfthohen Staude. Siehe «Giftpflanzen erkennen».',
        ],
      },
      {
        titel: 'Verstopfung',
        text: 'Mehr trinken, bewegen, Zeit lassen. Dazu 1 Esslöffel Leinsamen mit einem grossen Glas Wasser, zwei- bis dreimal täglich, oder ein paar eingeweichte Dörrzwetschgen samt Einweichwasser. Ohne viel Wasser machen Leinsamen alles schlimmer. Wirkung nach ein bis zwei Tagen.',
      },
    ],
    achtung: [
      'Sofort Hilfe: Blut im Stuhl oder schwarzer, teerartiger Stuhl, Erbrechen von Blut oder kaffeesatzartigem Brei, bretthart gespannter Bauch, sehr starke oder ständig zunehmende Bauchschmerzen.',
      'Schmerz, der vom Nabel nach rechts unten wandert und beim Hüpfen oder Loslassen sticht, kann der Blinddarm sein. Bauch geschwollen, Erbrechen, kein Stuhl und kein Wind mehr: Verdacht auf Darmverschluss. Beides ist ein Notfall, nichts mehr essen, keine Abführmittel.',
      'Austrocknung erkennst du an: kaum oder dunkler Urin, trockener Mund, Schwindel beim Aufstehen, eingefallene Augen, Hautfalte am Handrücken bleibt stehen, Verwirrtheit. Dann braucht es dringend Hilfe.',
      'Zum Arzt, wenn Durchfall länger als 3 Tage dauert, hohes Fieber dazukommt oder jemand 24 Stunden lang nichts bei sich behält.',
      'Säuglinge, Kleinkinder und alte Menschen trocknen in Stunden aus. Säugling mit Durchfall oder Erbrechen, der schlecht trinkt, 6 bis 8 Stunden keine nasse Windel hat oder schlapp wird: sofort Hilfe. Weiter stillen.',
      'Durchfall bei mehreren Leuten gleichzeitig heisst meist Wasser oder Essen. Wasser abkochen, Hände waschen, Latrine weg vom Wasser (siehe Kapitel «Wasser»). Nach unbekannten Pilzen, Beeren oder Pflanzen: Tox Info 145.',
      'Pfefferminztee nicht bei Sodbrennen und Gallensteinen und nicht für Kinder unter 4 Jahren. Pfefferminzöl nie ins Gesicht von Säuglingen und Kleinkindern. Fencheltee wird für Kinder unter 4 Jahren, Schwangere und Stillende heute nicht mehr als Dauergetränk empfohlen; gelegentlich eine Tasse ist etwas anderes als täglich ein Liter.',
    ],
    tipp: 'Die Trinklösung schmeckt nach nichts Gutem. Ein Spritzer Zitronensaft oder ein Schuss Kamillentee macht sie erträglich. Wer richtig ausgetrocknet ist, findet sie übrigens plötzlich fein. Auch das ist ein Zeichen.',
  },

  'atemwege': {
    kurz: 'Husten, Schnupfen und Halsweh brauchen vor allem Flüssigkeit, feuchte Luft und Geduld. Thymian, Spitzwegerich und Salbei lindern. Atemnot ist immer ein Notfall.',
    brauchst: ['Thymian, Spitzwegerich, Salbei', 'Salz', 'Honig, wenn vorhanden', 'Schüssel und Tuch'],
    abschnitte: [
      {
        titel: 'Was immer hilft',
        punkte: [
          'Viel Warmes trinken. Das hält den Schleim flüssig.',
          'Raus aus dem Rauch. Offenes Feuer im Unterschlupf reizt die Bronchien mehr als jede Erkältung.',
          'Feuchte Luft: nasse Tücher aufhängen, ein Topf Wasser neben dem Feuer.',
          'Mit erhöhtem Oberkörper schlafen.',
          'Ein gewöhnlicher Erkältungshusten dauert oft zwei bis drei Wochen. Das ist lästig, aber normal, solange es langsam besser wird.',
        ],
      },
      {
        titel: 'Tees und Gurgeln',
        tabelle: {
          kopf: ['Pflanze', 'Wofür', 'Pro Tasse (1,5 dl)'],
          zeilen: [
            ['Thymian', 'Husten mit Schleim', '1 TL Kraut, 10 Min. zugedeckt'],
            ['Spitzwegerich', 'trockener Reizhusten', '2 TL Blätter, 10 bis 15 Min.'],
            ['Salbei', 'Halsweh: gurgeln', '1 gehäufter TL, 10 Min.'],
            ['Linden-, Holunderblüte', 'Erkältung mit Frösteln', 'siehe «Fieber und Entzündung»'],
          ],
        },
      },
      {
        titel: 'Anwendung',
        punkte: [
          'Thymian- und Spitzwegerichtee: 3 bis 4 Tassen am Tag, warm und langsam getrunken. Mengen gelten für getrocknete Pflanzen, von frischen nimmst du etwa das Doppelte.',
          'Salbeitee lauwarm gurgeln, mehrmals täglich, und ausspucken.',
          'Honig: 1 Teelöffel pur oder im nicht mehr heissen Tee, vor allem vor dem Schlafen. Beruhigt den Hustenreiz. Nicht für Kinder unter 1 Jahr.',
          'Salzwasser für die Nase: 1 gestrichener Teelöffel Salz in einem halben Liter abgekochtem, lauwarmem Wasser auflösen. Aus der hohlen Hand hochziehen oder gurgeln.',
        ],
      },
      {
        titel: 'Dampf einatmen',
        schritte: [
          'Wasser aufkochen, vom Feuer nehmen und 2 bis 3 Minuten stehen lassen.',
          'In eine standfeste Schüssel auf einen Tisch oder festen Boden giessen, nie auf die Knie.',
          '1 Esslöffel Thymian oder Kamille dazugeben.',
          'Kopf mit einer Armlänge Abstand darüber, Tuch über Kopf und Schüssel.',
          '5 bis 10 Minuten ruhig atmen. Bei Schwindel oder Hustenanfall aufhören.',
          'Danach nicht gleich in die Kälte.',
        ],
      },
      {
        titel: 'Pflanzen erkennen',
        punkte: [
          'Thymian (im Garten) und wilder Thymian oder Quendel (auf trockenen Magerwiesen, oft auf Ameisenhaufen): niedriger, verholzter Zwergstrauch, winzige ovale Blättchen paarweise gegenüber, rosa-violette Blütchen. Der kräftige Duft beim Zerreiben entscheidet. Riecht es nicht nach Thymian, ist es keiner.',
          'Spitzwegerich: schmale, lanzenförmige Blätter in einer Rosette, 3 bis 7 kräftige Längsrippen, die beim Zerreissen Fäden ziehen. Brauner Blütenkopf auf blattlosem, kantigem Stiel. Junge Blätter der Herbstzeitlose und des Maiglöckchens sind glatt, glänzend und haben keine fädenziehenden Rippen. Sammle nur, wo du auch den Blütenstand siehst.',
          'Echter Salbei: Gartenpflanze, graugrüne, filzige, runzlige Blätter, sehr würziger Geruch. Der wilde Wiesensalbei mit den blauen Blüten riecht kaum und taugt nicht als Ersatz.',
        ],
      },
    ],
    achtung: [
      'Sofort 144: Atemnot, sehr schnelle Atmung, bläuliche Lippen, Pfeifen oder Ziehen beim Atmen, die Person kann keine ganzen Sätze mehr sprechen. Aufrecht hinsetzen, Arme abstützen, enge Kleider öffnen, beruhigen.',
      'Atemnot mit Schwellung von Lippen, Zunge oder Gesicht nach Insektenstich oder Essen ist eine schwere Allergie: 144. Atemnot mit Druck oder Schmerz in der Brust kann das Herz sein: 144.',
      'Zum Arzt: Blut im Auswurf, stechender Schmerz beim Atmen, Fieber über 39,5 °C oder länger als 3 Tage, neues Fieber nach einer Besserung (Verdacht auf Lungenentzündung), Husten länger als 3 Wochen.',
      'Halsweh, bei dem jemand den Speichel nicht mehr schlucken kann, den Mund kaum aufbringt oder klossig spricht: Notfall.',
      'Kinder: bellender Husten mit ziehendem Geräusch beim Einatmen (Pseudokrupp), meist nachts. Kind aufrecht halten, beruhigen, an kühle, feuchte Luft bringen. Wird die Atmung nicht rasch leichter: 144. Säuglinge, die schnell atmen, schlecht trinken oder die Nasenflügel blähen, gehören sofort zum Arzt.',
      'Kein Dampfbad für kleine Kinder: Verbrühungen durch umgekippte Schüsseln sind häufig. Pfefferminz-, Eukalyptus- und Kampferöl nie ins Gesicht von Säuglingen und Kleinkindern, das kann einen Atemkrampf auslösen. Bei Asthma können Dampf und ätherische Öle einen Anfall auslösen.',
      'Salbeitee nicht trinken in Schwangerschaft und Stillzeit und nicht über Wochen. Gurgeln und ausspucken ist in Ordnung. Thymiantee in der Schwangerschaft nur massvoll, Spitzwegerich nicht für Kinder unter 3 Jahren.',
    ],
    tipp: 'Thymian trocknest du am besten im Bund kopfüber im Schatten. Reib dann ein Zweiglein zwischen den Fingern: Was nach Pizza riecht, wirkt noch. Was nach Heu riecht, ist nur noch Heu.',
  },

  'schmerzmittel-aus-der-natur': {
    kurz: 'Ehrlich vorweg: Keine heimische Pflanze ersetzt ein starkes Schmerzmittel. Kühlen, Wärme und Ruhigstellen bringen oft mehr. Weidenrinde hilft etwas, hat aber klare Grenzen.',
    brauchst: ['Kaltes Wasser oder Schnee, Tuch', 'Weidenrinde', 'Johanniskrautöl', 'Pfefferminze'],
    abschnitte: [
      {
        titel: 'Was zuerst kommt',
        punkte: [
          'Verstauchung, Prellung, Zerrung: Pause, kühlen, mit einem elastischen Wickel leicht zusammendrücken, hochlagern. Kühlen je 15 bis 20 Minuten mit einem Tuch zwischen Schnee oder Eis und Haut.',
          'Verspannung, Bauch- und Regelkrämpfe: Wärme. Eine Flasche mit warmem Wasser im Tuch oder ein am Feuer gewärmter, trockener Stein im Tuch. Erst am eigenen Unterarm prüfen.',
          'Kopfweh: Oft ist es Durst, Hunger, Rauch oder zu wenig Schlaf. Einen halben Liter trinken, raus aus dem Rauch, hinlegen.',
          'Zahnweh: lauwarm mit Salzwasser oder Salbeitee spülen. Aus dem Küchenvorrat hilft eine Gewürznelke, die du neben dem Zahn leicht anbeisst. Das überbrückt, flickt aber nichts.',
        ],
      },
      {
        titel: 'Was hilft wobei',
        tabelle: {
          kopf: ['Schmerz', 'Mittel', 'Wie'],
          zeilen: [
            ['Kopf, Gelenke, Rücken', 'Weidenrinde', 'Tee, innerlich'],
            ['Muskeln, Prellung', 'Johanniskrautöl', 'einreiben'],
            ['Prellung, Verstauchung', 'Arnika', 'Umschlag, nur heile Haut'],
            ['Kopfweh, Bauchkrampf', 'Pfefferminze', 'Tee, Ruhe'],
          ],
        },
      },
      {
        titel: 'Weidenrinde',
        punkte: [
          'Weiden wachsen als Sträucher und Bäume an Bächen und Ufern. Blätter stehen einzeln versetzt am Zweig und sind meist schmal, im Frühling tragen sie Kätzchen. Sicherstes Merkmal: Jede Knospe steckt unter einer einzigen, kappenförmigen Schuppe.',
          'Am meisten Wirkstoff haben Purpurweide, Reifweide und Bruchweide. Die Salweide mit den breiten Blättern hat wenig. Wirksame Rinde schmeckt deutlich bitter.',
          'Ernte im Frühling: von abgeschnittenen, daumendicken, zwei- bis dreijährigen Zweigen die Rinde abschälen, in Stücke schneiden, luftig trocknen. Nie einen Stamm rundherum schälen, sonst stirbt der Baum.',
          'Tee: 1 gehäufter Teelöffel zerkleinerte, getrocknete Rinde mit 1 Tasse kaltem Wasser aufsetzen, aufkochen, 5 Minuten leise köcheln, 10 Minuten stehen lassen, abseihen. Bis 3 Tassen am Tag, zum Essen, nur ein paar Tage.',
          'Erwarte nicht zu viel: Der Gehalt schwankt je nach Art und Jahr stark, die Wirkung kommt erst nach ein bis zwei Stunden und ist milder als eine Tablette.',
        ],
      },
      {
        titel: 'Johanniskrautöl und Arnika',
        punkte: [
          'Johanniskrautöl (Rotöl): dünn einreiben bei Muskelkater, Verspannung, Prellung und Nervenschmerz. Herstellung im Artikel «Salben und Umschläge».',
          'Johanniskraut erkennen: Stängel rund mit zwei Längsleisten und innen markig, Blätter gegen das Licht gehalten fein durchlöchert, gelbe Blüten mit fünf Blütenblättern. Zerdrückst du eine Knospe, werden die Finger dunkelrot. Das giftige Jakobs-Kreuzkraut blüht auch gelb, hat aber Blüten wie kleine Margeriten, zerschlitzte Blätter und färbt nicht rot.',
          'Arnika-Umschlag: 2 Teelöffel getrocknete Blüten mit 1 dl kochendem Wasser übergiessen, 10 Minuten ziehen lassen, abseihen, abkühlen. Tuch tränken, 15 bis 20 Minuten auf die Prellung legen, zwei- bis dreimal am Tag.',
          'Arnika-Tinktur: 1 Teil getrocknete Blüten in 10 Teilen starkem Schnaps 10 Tage ziehen lassen, abseihen. Für Umschläge 1 Teil Tinktur mit mindestens 5 Teilen Wasser verdünnen.',
          'Arnika erkennen: magere Bergwiesen, 20 bis 60 cm hoch, Blattrosette am Boden, am Stängel ein bis zwei Paare kleiner Blätter, die sich genau gegenüberstehen. Dottergelbe, etwas zerzauste Blüte. Ähnliche gelbe Bergblumen (Gämswurz, Greiskräuter) haben einzeln versetzte Stängelblätter.',
        ],
      },
      {
        titel: 'Wovon du die Finger lässt',
        text: 'Die Pflanzen, die wirklich stark gegen Schmerzen wirken, sind dieselben, die töten: Tollkirsche, Bilsenkraut, Stechapfel, Eisenhut, Schlafmohn. Zwischen «wirkt» und «bringt dich um» liegt bei ihnen so wenig, dass es ohne Labor niemand treffen kann. Es gibt dafür keine sichere Hausdosierung, und darum steht hier auch keine.',
      },
    ],
    achtung: [
      'Weidenrinde nicht für Kinder und Jugendliche unter 18, nicht in Schwangerschaft und Stillzeit, nicht bei Unverträglichkeit von Aspirin (ASS) oder anderen Rheumamitteln, nicht bei Asthma, Magen- oder Darmgeschwür, Nieren- oder Leberkrankheit.',
      'Weidenrinde nicht zusammen mit Blutverdünnern und nicht zusätzlich zu Aspirin, Ibuprofen oder Diclofenac. Nicht bei frischen, stark blutenden Verletzungen.',
      'Arnika nur äusserlich und nur auf heile Haut. Nie trinken, nie auf offene Wunden, nicht an Augen und Mund. Nicht bei Allergie auf Korbblütler; bei Ausschlag sofort absetzen. Arnika ist in vielen Kantonen geschützt (siehe Kapitel «Recht»), nimm sie aus dem Garten oder Vorrat.',
      'Johanniskrautöl macht die Haut lichtempfindlich: eingeriebene Stellen nicht in die Sonne. Johanniskraut als Tee oder Kapseln schwächt viele Medikamente ab (Pille, Blutverdünner, Mittel gegen Epilepsie, HIV und Abstossung, Antidepressiva). Hier geht es nur ums Öl auf der Haut.',
      'Sofort 144: schlagartiger, heftigster Kopfschmerz, Kopfweh mit Fieber und Nackensteife, mit Lähmung, Sprach- oder Sehstörung oder nach einem Sturz auf den Kopf.',
      'Sofort 144: Druck oder Schmerz in der Brust länger als ein paar Minuten, besonders mit Atemnot, kaltem Schweiss oder Ausstrahlung in Arm, Kiefer oder Rücken. Ebenso heftigste Bauchschmerzen mit hartem Bauch.',
      'Zum Arzt: Rückenschmerz mit tauben Beinen, taubem Gesäss oder Problemen beim Wasserlösen, Schmerz nach Unfall mit Fehlstellung oder wenn du nicht belasten kannst, Zahnweh mit geschwollener Backe oder Fieber, und jeder Schmerz, der von Tag zu Tag stärker wird.',
    ],
    tipp: 'Schmerz ist ein Bote. Wenn du ihn mit Tee zum Schweigen bringst, hast du die Nachricht noch nicht gelesen. Frag zuerst, was er dir sagen will, dann darf er leiser werden.',
  },

  'salben-und-umschlaege': {
    kurz: 'Aus getrockneten Blüten und Öl wird in ein paar Wochen ein Ölauszug, mit Bienenwachs eine Salbe. Umschläge gehen sofort. Alles für aussen, für heile oder fast verheilte Haut.',
    brauchst: ['Getrocknete Ringelblumen oder frisches Johanniskraut', 'Speiseöl (Olive, Sonnenblume, Raps)', 'Bienenwachs', 'Saubere Gläser, Tuch zum Abseihen', 'Zwei Töpfe fürs Wasserbad'],
    abschnitte: [
      {
        titel: 'Ölauszug kalt (Ringelblume)',
        schritte: [
          'Blüten ganz trocknen lassen, bis sie rascheln. Feuchte Blüten lassen das Öl schimmeln.',
          'Ein ausgekochtes, trockenes Glas locker zur Hälfte mit Blüten füllen.',
          'Mit Öl auffüllen, bis alles zwei Fingerbreit bedeckt ist. Faustregel: 1 Teil Blüten auf 10 Teile Öl nach Gewicht, zum Beispiel 20 g auf 2 dl.',
          'Verschliessen und 3 bis 4 Wochen an einen warmen Ort stellen. Jeden Tag kurz schütteln.',
          'Durch ein sauberes Tuch abseihen und gut ausdrücken.',
          'In ein dunkles Glas oder dunkel und kühl stellen. Hält etwa ein Jahr. Riecht es ranzig, ist es vorbei.',
        ],
      },
      {
        titel: 'Schnell und Johanniskraut',
        punkte: [
          'Warmer Auszug, wenn es eilt: Glas mit Blüten und Öl 2 Stunden ins heisse Wasserbad stellen. Das Wasser soll nur leise dampfen, das Öl darf nie brutzeln. Dann abseihen.',
          'Johanniskrautöl (Rotöl): Hier nimmst du ausnahmsweise frische Blüten und Knospen, einen halben Tag angewelkt. 1 Teil Blüten leicht anquetschen, mit 4 Teilen Olivenöl übergiessen, 4 bis 6 Wochen hell und warm stellen, täglich schütteln, bis das Öl dunkelrot ist.',
          'Beim Abseihen den wässrigen Bodensatz im Glas zurücklassen. Er lässt das Öl verderben.',
        ],
      },
      {
        titel: 'Salbe kochen',
        schritte: [
          '1 dl Ölauszug und 10 bis 12 g Bienenwachs abmessen. Das ist etwa 1 Teil Wachs auf 8 bis 10 Teile Öl.',
          'Beides in einem Glas oder kleinen Topf im Wasserbad erwärmen, bis das Wachs ganz geschmolzen ist. Umrühren.',
          'Probe: einen Tropfen auf einen kalten Teller geben. Zu weich: etwas Wachs dazu. Zu hart: etwas Öl dazu.',
          'In ausgekochte, trockene Gläschen füllen.',
          'Offen und mit einem Tuch bedeckt auskühlen lassen, erst dann verschliessen. Sonst tropft Kondenswasser hinein.',
          'Anschreiben mit Inhalt und Datum. Kühl und dunkel etwa 6 bis 12 Monate haltbar.',
        ],
      },
      {
        titel: 'Wofür',
        punkte: [
          'Ringelblumensalbe: rissige, trockene Hände und Lippen, wundgeriebene Stellen, Schürfungen, die schon zu sind, Narbenpflege.',
          'Johanniskrautöl: Muskelkater, Verspannung, Prellung. Auch auf abgeklungenen, leichten Sonnenbrand.',
          'Ohne Bienenwachs geht es auch mit ausgelassenem Schweineschmalz: zwei Handvoll Blüten in 500 g warmem Schmalz kurz aufschäumen lassen, über Nacht stehen lassen, nochmals erwärmen, abseihen. Hält nur ein paar Monate.',
          'Ringelblume erkennen: Gartenblume, leuchtend orange oder gelb, Blütenkopf fühlt sich klebrig-harzig an, die Samen sind gekrümmt wie kleine Krallen. Die ähnliche Studentenblume (Tagetes) hat gefiederte Blätter und riecht streng. Nicht verwenden.',
        ],
      },
      {
        titel: 'Umschläge und Wickel',
        tabelle: {
          kopf: ['Umschlag', 'Wofür', 'Wie'],
          zeilen: [
            ['Kalt, nass', 'Prellung, Stich, Schwellung', '15 bis 20 Min., neu tränken'],
            ['Kamillentee, lauwarm', 'gereizte, gerötete Haut', '15 Min., zwei- bis dreimal täglich'],
            ['Quark, fingerdick', 'Schwellung, Sonnenbrand', 'bis er warm und trocken wird'],
            ['Warm, feucht', 'Verspannung, Bauchkrampf', '20 Min., zugedeckt'],
          ],
        },
      },
      {
        titel: 'So legst du einen Umschlag an',
        text: 'Tee doppelt so stark wie zum Trinken aufgiessen, zugedeckt ziehen und auf die richtige Temperatur abkühlen lassen. Sauberes Tuch eintauchen, auswringen, bis es nicht mehr tropft, auflegen. Ein trockenes Tuch darüber, bei warmen Wickeln noch eine Wollschicht. Warme Wickel immer zuerst am eigenen Unterarm prüfen. Aufguss jedes Mal frisch machen, er verdirbt innert Stunden.',
      },
    ],
    achtung: [
      'Fettsalben und Öl gehören nicht auf frische, tiefe, nässende oder entzündete Wunden. Sie schliessen Keime ein. Erst wenn die Wunde zu ist.',
      'Frische Verbrennung: sofort 10 bis 20 Minuten unter fliessendes, kühles bis handwarmes Wasser (nicht eiskalt, kein Eis), dann sauber und locker abdecken. Bei grossen Flächen und kleinen Kindern kürzer, sonst kühlen sie aus. Kein Öl, keine Salbe, kein Mehl, keine Butter. Blasen nicht aufstechen.',
      'Zum Arzt mit Verbrennungen, die grösser sind als die Handfläche der betroffenen Person und Blasen haben, die im Gesicht, an Händen, Füssen, Gelenken oder im Schritt liegen oder weiss, lederartig und schmerzlos sind. Bei Kindern schon bei kleineren Flächen.',
      'Selbstbehandlung hört auf, wenn sich die Rötung ausbreitet, ein roter Streifen Richtung Herz zieht, Eiter kommt, der Schmerz zunimmt oder Fieber dazukommt.',
      'Wachs und Öl nie direkt über die Flamme stellen, immer im Wasserbad. Überhitztes Fett brennt, und Wasser löscht es nicht: Deckel drauf.',
      'Ringelblume, Kamille und Arnika sind Korbblütler und können Allergien auslösen. Neue Salbe zuerst einen Tag lang an einer kleinen Stelle in der Ellenbeuge testen. Bei Ausschlag oder Jucken abwaschen und weglassen.',
      'Johanniskrautöl: behandelte Haut nicht der Sonne aussetzen. Bei Säuglingen keine Salben mit Minze, Kampfer oder anderen stark riechenden Ölen, schon gar nicht im Gesicht. Stillende waschen Salbe vor dem Stillen von der Brust.',
      'Schimmel, Trübung, ranziger Geruch: wegwerfen, nicht «nur noch für aussen» brauchen.',
    ],
    tipp: 'Schreib das Datum aufs Glas, bevor du es füllst. Nachher sind die Finger fettig, der Stift rutscht, und in einem Jahr rätselst du, ob das Ringelblume von heuer ist oder Schuhfett vom Grossvater.',
  },

  'erste-hilfe-ohne-werkzeug': {
    kurz: 'Schauen, ansprechen, Atmung prüfen. Atmet die Person: Seitenlage. Atmet sie nicht normal: sofort drücken, 100 bis 120 Mal pro Minute, 5 bis 6 cm tief. Notruf 144.',
    brauchst: ['Deine Hände', 'Kleider, Tücher, Gürtel', 'Stöcke, Karton oder Isomatte als Schiene'],
    schritte: [
      'Schauen: Droht dir selbst Gefahr (Steinschlag, Strom, Verkehr, Wasser, Feuer)? Erst sichern, dann helfen.',
      'Laut ansprechen und an beiden Schultern rütteln.',
      'Keine Reaktion: laut um Hilfe rufen. 144 anrufen oder anrufen lassen, Telefon auf Lautsprecher.',
      'Auf den Rücken drehen. Eine Hand an die Stirn, zwei Finger ans Kinn, Kopf sanft nach hinten neigen.',
      'Höchstens 10 Sekunden prüfen: Hebt sich die Brust, hörst und spürst du Atem an deiner Wange?',
      'Atmet normal: stabile Seitenlage, zudecken, Atmung jede Minute wieder prüfen.',
      'Atmet nicht oder schnappt nur vereinzelt nach Luft: sofort Herzdruckmassage. Person liegt auf hartem Boden, du kniest daneben.',
      'Handballen auf die Mitte der Brust, zweite Hand darauf, Arme gestreckt. 5 bis 6 cm tief drücken, ganz entlasten, 100 bis 120 Mal pro Minute. Das sind knapp zwei pro Sekunde.',
      'Wenn du es kannst: nach 30 Mal Drücken 2 Mal beatmen (Kopf nach hinten, Nase zuhalten, 1 Sekunde blasen, bis sich die Brust hebt). Sonst einfach ohne Pause weiterdrücken.',
      'Nicht aufhören, bis Hilfe übernimmt oder die Person wieder normal atmet. Alle 2 Minuten abwechseln, wenn ihr zu zweit seid. Gibt es einen Defibrillator (AED): holen lassen, einschalten, den Ansagen folgen.',
    ],
    abschnitte: [
      {
        titel: 'Stabile Seitenlage',
        schritte: [
          'Neben die Person knien. Den Arm auf deiner Seite angewinkelt nach oben legen.',
          'Den anderen Arm über die Brust holen, Handrücken an die Wange auf deiner Seite.',
          'Das entfernte Knie hochziehen, Fuss bleibt am Boden.',
          'An Knie und Schulter zu dir herüberrollen.',
          'Kopf nach hinten neigen, Mund leicht nach unten offen, damit Blut und Erbrochenes ablaufen.',
          'Zudecken, auch von unten isolieren. Atmung laufend prüfen. Hochschwangere auf die linke Seite.',
        ],
      },
      {
        titel: 'Kinder und Ertrunkene',
        punkte: [
          'Zuerst 5 Mal beatmen, dann 30 Mal drücken und 2 Mal beatmen im Wechsel. Bei Kindern und Ertrunkenen fehlt meist der Sauerstoff, nicht der Herzschlag.',
          'Drucktiefe: ein Drittel des Brustkorbs. Beim Kind mit einer Hand (etwa 5 cm), beim Säugling mit zwei Fingern (etwa 4 cm).',
          'Säugling: Kopf nur ganz leicht neigen, mit deinem Mund seinen Mund und seine Nase umschliessen, nur kleine Atemstösse.',
          'Bist du allein und ohne Telefon: 1 Minute wiederbeleben, dann Hilfe holen.',
        ],
      },
      {
        titel: 'Verschluckt, bekommt keine Luft',
        punkte: [
          'Kann die Person noch husten: zum Husten ermuntern, nicht klopfen.',
          'Kein Ton, kein Husten mehr: Oberkörper nach vorn beugen, 5 kräftige Schläge mit der flachen Hand zwischen die Schulterblätter.',
          'Hilft das nicht: von hinten umfassen, Faust zwischen Nabel und Brustbein, 5 Mal ruckartig nach hinten oben ziehen. Mit Rückenschlägen abwechseln.',
          'Wird die Person bewusstlos: Herzdruckmassage. Bei Säuglingen statt Bauchstössen 5 Brustkompressionen mit zwei Fingern, Kopf tiefer als der Rumpf.',
        ],
      },
      {
        titel: 'Unterkühlung',
        punkte: [
          'Zittert und ist klar im Kopf: raus aus Wind und Nässe, nasse Kleider weg, trocken einpacken, vom Boden isolieren, warme, süsse Getränke, Kopf bedecken. Bewegen erst, wenn sie etwas aufgewärmt ist.',
          'Zittert nicht mehr, wird schläfrig, lallt oder ist verwirrt: Lebensgefahr. So wenig wie möglich bewegen, flach lagern, nicht aufstehen oder gehen lassen, Arme und Beine nicht reiben. Kaltes Blut aus den Gliedern kann sonst das Herz stoppen.',
          'Einpacken wie ein Paket: Isolation unten, Decken oder Schlafsack, aussen eine wind- und wasserdichte Schicht (Plane, Rettungsdecke). Wärme nur an den Rumpf: lauwarme Flaschen im Tuch an Brust und Achseln.',
          'Nur zu trinken geben, wenn die Person wach ist und sicher schluckt. Kein Alkohol.',
          'Bei schwer Unterkühlten Atmung bis zu 1 Minute lang prüfen, sie ist sehr langsam und flach. Atmet sie nicht: wiederbeleben und nicht aufgeben. Stark Unterkühlte haben auch nach langer Zeit überlebt.',
        ],
      },
      {
        titel: 'Schienen und Verbände',
        punkte: [
          'Verdacht auf Bruch: starke Schmerzen, Schwellung, schiefe Stellung, nicht belastbar. So ruhigstellen, wie du es vorfindest. Nicht geradeziehen, nicht einrenken.',
          'Die Schiene reicht über die Gelenke ober- und unterhalb des Bruchs. Material: gerade Äste, Wanderstöcke, gerollte Isomatte, Karton, gefaltete Zeitung.',
          'Polstern mit Kleidern oder trockenem Moos, dann mit Stoffstreifen, Gürtel oder Schnur ober- und unterhalb der Bruchstelle festbinden, nie direkt darauf.',
          'Arm: in eine Schlinge legen (Dreiecktuch, Schal, oder den Saum des Pullovers hochklappen und festmachen). Bein: gepolstert ans gesunde Bein binden. Finger: an den Nachbarfinger.',
          'Danach prüfen: Sind Finger oder Zehen warm, rosa, mit Gefühl? Sonst lockern.',
          'Verbandstoff: der sauberste Stoff auf die Wunde, am besten ausgekocht und getrocknet. Ein quadratisches Tuch von etwa 1 m Kantenlänge, diagonal gefaltet, ist Dreiecktuch, Schlinge und Kopfverband in einem. Starke Blutung: siehe «Wunden und Blutungen».',
          'Nach einem Sturz aus der Höhe oder bei Nacken- und Rückenschmerzen: möglichst nicht bewegen. Aber freie Atmung und Schutz vor Gefahr gehen immer vor.',
        ],
      },
      {
        titel: 'Notruf Schweiz',
        tabelle: {
          kopf: ['Nummer', 'Wofür'],
          zeilen: [
            ['144', 'Sanität, Rettung'],
            ['112', 'Notruf Europa, nimmt jedes Netz (SIM nötig)'],
            ['1414', 'Rega (im Wallis 144)'],
            ['145', 'Tox Info, Vergiftungen'],
            ['117 / 118', 'Polizei / Feuerwehr'],
          ],
        },
      },
    ],
    achtung: [
      'Schnappen nach Luft, Röcheln oder einzelne Atemzüge mit langen Pausen sind keine normale Atmung. Dann drücken. Bei einem Menschen, der keine Herzdruckmassage braucht, richtest du damit kaum Schaden an. Nichts tun ist der einzige schwere Fehler.',
      'Rippen können beim Drücken knacken oder brechen. Weitermachen, das heilt wieder.',
      'Bewusstlose nie auf dem Rücken liegen lassen und ihnen nichts zu trinken oder essen einflössen.',
      'Sofort 144 bei Verdacht auf Schlaganfall: Gesicht hängt einseitig, ein Arm sinkt ab, Sprache ist verwaschen oder weg. Uhrzeit merken, jede Minute zählt.',
      'Sofort 144 bei Brustschmerz mit Atemnot oder kaltem Schweiss, bei Krampfanfall, und nach Kopfverletzung mit Bewusstlosigkeit, wiederholtem Erbrechen, zunehmendem Kopfweh, ungleich grossen Pupillen oder auffälliger Schläfrigkeit.',
      'Am Telefon sagen: Wo bist du, was ist passiert, wie viele Verletzte, wie geht es ihnen. Nicht auflegen, bis die Zentrale es sagt. Ohne Netz: siehe Kapitel «Orientierung», Thema «Notfall-Signale».',
      'Diese Seite ersetzt keinen Nothilfekurs. Herzdruckmassage und Seitenlage lernt man mit den Händen, am besten einmal im Jahr auffrischen.',
    ],
    tipp: 'Für den Takt beim Drücken hilft ein Lied im Kopf: «Stayin Alive» von den Bee Gees hat genau das richtige Tempo. Es ist niemandem peinlich, der damit ein Leben rettet.',
  },

  'giftpflanzen-erkennen': {
    kurz: 'Iss und trink nur, was du an mehreren Merkmalen sicher erkennst. Es gibt keinen Test, der Giftpflanzen entlarvt. Bei Verdacht auf Vergiftung: Tox Info 145, bei schweren Zeichen 144.',
    abschnitte: [
      {
        titel: 'Grundregeln',
        punkte: [
          'Bestimme immer an mehreren Merkmalen zugleich: Blatt, Stängel, Blüte, Geruch, Standort. Ein einzelnes reicht nie.',
          'Im Zweifel bleibt die Pflanze stehen. Hunger hält man Wochen aus, eine Herbstzeitlose nicht.',
          'Probieren, auf die Haut reiben, an die Lippe halten und abwarten: Dieser «Hauttest» aus Survival-Büchern ist nicht verlässlich. Manche Gifte wirken erst nach Stunden oder Tagen, manche schmecken mild, und bei Eisenhut oder Wasserschierling ist schon die Kostprobe zu viel.',
          '«Tiere fressen es auch» sagt nichts. Vögel fressen Tollkirschen und Eibenbeeren ohne Schaden.',
          'Kochen und Trocknen zerstören die meisten Pflanzengifte nicht.',
          'Sammle Blatt für Blatt, nicht büschelweise. Die meisten Unfälle passieren, weil ein fremdes Blatt zwischen den richtigen liegt.',
          'Besonders heikel: alles mit weissen Blütenschirmen (Doldenblütler), lilienartige Blätter im Frühling und unbekannte Beeren.',
        ],
      },
      {
        titel: 'Bärlauch und seine Doppelgänger',
        punkte: [
          'Bärlauch: Jedes Blatt kommt einzeln an einem eigenen, dünnen Stiel aus dem Boden. Weich, Unterseite matt, riecht nach Knoblauch. Aber: Nach dem ersten Blatt riechen deine Finger so, der Geruchstest gilt dann nicht mehr.',
          'Herbstzeitlose (tödlich): im Frühling meist drei breite, steife, glänzende Blätter ohne Stiel, die tütenförmig ineinander aus dem Boden kommen, oft mit einer grünen Samenkapsel in der Mitte. Geruchlos. Wächst auf Wiesen, auch am Waldrand. Die rosa-lila, krokusartige Blüte kommt erst im Herbst, ohne Blätter. Beschwerden beginnen erst nach 2 bis 12 Stunden.',
          'Maiglöckchen: meist zwei Blätter an einem gemeinsamen Stiel, die sich unten umfassen. Fest, Unterseite glänzend, geruchlos. Später weisse Glöckchen, dann rote Beeren. Wirkt aufs Herz.',
          'Aronstab: wächst mitten im Bärlauch. Blätter pfeilförmig mit zwei Zipfeln am Grund und netzartigen Adern, oft dunkel gefleckt. Ganz junge Blätter haben die Zipfel noch nicht. Im Sommer ein Kolben mit leuchtend roten Beeren. Brennt sofort heftig im Mund.',
        ],
      },
      {
        titel: 'Bergweide und Wiese',
        punkte: [
          'Blauer Eisenhut (giftigste Pflanze Europas): 0,5 bis 1,5 m hoch, an Bächen, feuchten Weiden und um Alphütten. Dunkelblaue Blüten, jede geformt wie ein Helm, in dichter Traube. Blätter handförmig und bis zum Grund tief zerschlitzt. Das Gift geht auch durch die Haut: nicht pflücken, Kinder fernhalten. Die Knolle wurde schon mit Sellerie und Meerrettich verwechselt. Der gelb blühende Wolfs-Eisenhut ist ebenso giftig.',
          'Weisser Germer gegen Gelber Enzian: beide bis 1,5 m, beide mit grossen, breiten, längs gerippten Blättern, oft auf derselben Weide. Germer: Blätter einzeln versetzt rund um den Stängel, unten flaumig behaart, Blüten grünlich-weiss. Enzian: Blätter immer zu zweit genau gegenüber, kahl, bläulich-grün, Blüten gelb in Etagen. Wer Enzianwurzeln gräbt, bestimmt an den Blättern, nicht an der Wurzel.',
          'Fingerhut: im ersten Jahr nur eine Rosette aus grossen, runzligen, unten graufilzigen Blättern, sehr bitter. Im zweiten Jahr ein bis 1,5 m hoher Stängel mit einseitig hängenden Glocken, purpurrot mit Flecken innen oder (die Bergarten) blassgelb. Die Rosette wird mit Borretsch, Beinwell oder Königskerze verwechselt. Wirkt aufs Herz.',
        ],
      },
      {
        titel: 'Wald und Hecke',
        punkte: [
          'Tollkirsche: Staude von 0,5 bis 1,5 m auf Waldlichtungen und an Waldwegen. Eiförmige, ganzrandige Blätter, braunviolette Glockenblüten. Die Beere ist kirschgross, glänzend schwarz und sitzt einzeln in einem grünen, fünfzackigen Stern. Sie schmeckt süss. Wenige Beeren sind für ein Kind lebensgefährlich. Echte Kirschen hängen an langen Stielen am Baum und haben einen Stein.',
          'Eibe: Nadelbaum mit weichen, flachen, dunkelgrünen Nadeln, unten hellgrün ohne weisse Streifen. Rötlich-braune, abblätternde Rinde, kein Harz, keine Zapfen, dafür rote, becherförmige Scheinbeeren. Nadeln, Holz und der Kern sind stark giftig. Gefahr: Verwechslung mit der Weisstanne beim Sammeln für Tee. Die Tanne hat zwei weisse Streifen auf der Nadelunterseite und riecht harzig.',
          'Seidelbast: kleiner Strauch bis 1,2 m. Rosa, stark duftende Blüten im Vorfrühling direkt am noch kahlen Holz. Im Sommer leuchtend rote, erbsengrosse Beeren, die ohne Stiel direkt am Zweig sitzen. Schon wenige Beeren sind gefährlich, der Saft macht Blasen auf der Haut. Johannisbeeren hängen in gestielten Trauben.',
          'Einbeere: vier Blätter in einem Kreuz, darüber eine einzelne blauschwarze Beere. Steht oft zwischen Heidelbeeren.',
        ],
      },
      {
        titel: 'Weisse Dolden: nur für Kenner',
        punkte: [
          'Gefleckter Schierling: 1 bis 2 m, an Wegrändern, Schuttplätzen, Hecken. Stängel kahl, hohl, bläulich bereift und unten rotviolett gefleckt. Blätter fein gefiedert wie Petersilie oder Kerbel. Zerrieben riecht er nach Mäuseharn. Lähmt von den Füssen aufwärts bis zur Atmung.',
          'Wasserschierling: selten, an sumpfigen Ufern und in Gräben. Der knollige Wurzelstock ist innen hohl und quer gekammert wie kleine Stockwerke, mit gelblichem Saft, und riecht verführerisch nach Sellerie. Löst innert einer Stunde Krämpfe aus.',
          'Hundspetersilie: sieht aus wie glatte Petersilie, riecht zerrieben unangenehm statt würzig. Wächst als Unkraut im Garten.',
          'Wilde Möhre, Wiesenkerbel, Kümmel, Pastinak und Bärenklau gehören zur selben Familie. Wenn du nicht jedes Merkmal sicher kennst, lass alle weissen Dolden stehen. Riesen-Bärenklau (über 2 m hoch) nicht einmal anfassen: Der Saft macht mit Sonnenlicht schwere Hautverbrennungen.',
        ],
      },
      {
        titel: 'Die häufigsten Verwechslungen',
        tabelle: {
          kopf: ['Gesucht', 'Giftig', 'Unterschied'],
          zeilen: [
            ['Bärlauch', 'Herbstzeitlose', 'Blatt ohne Stiel, steif, glänzend'],
            ['Bärlauch', 'Maiglöckchen', 'zwei Blätter an einem Stiel'],
            ['Gelber Enzian', 'Weisser Germer', 'Blätter einzeln versetzt'],
            ['Heidelbeere', 'Tollkirsche', 'Einzelbeere im grünen Stern'],
            ['Tannennadeln', 'Eibe', 'keine weissen Streifen unten'],
            ['Petersilie, Kerbel', 'Schierling', 'Stängel gefleckt, Mäusegeruch'],
          ],
        },
      },
      {
        titel: 'Bei Verdacht auf Vergiftung',
        schritte: [
          'Ruhig bleiben. Reste aus dem Mund holen, ausspucken lassen, Mund mit Wasser spülen.',
          'Ein Glas Wasser oder Tee in kleinen Schlucken geben, wenn die Person wach ist. Keine Milch, kein Salzwasser, kein Alkohol.',
          'Kein Erbrechen auslösen.',
          'Tox Info Suisse anrufen: 145, rund um die Uhr. Sagen: wer (Alter, Gewicht), was (Pflanze, welcher Teil), wie viel, wann, welche Beschwerden.',
          'Bei Bewusstlosigkeit, Krampf, Atemnot, starker Verwirrtheit oder Herzstolpern sofort 144.',
          'Pflanzenteile aufbewahren: Blatt, Blüte, Beere, wenn möglich fotografieren. Erbrochenes mitgeben.',
          'Bewusstlos, aber atmet: Seitenlage. Atmet nicht normal: Herzdruckmassage.',
          'Saft auf Haut oder im Auge: 10 bis 15 Minuten mit viel Wasser spülen.',
          'Auch ohne Beschwerden weiter beobachten. Bei Herbstzeitlose und manchen Pilzen fühlt man sich stundenlang gut, bevor es ernst wird.',
        ],
      },
    ],
    achtung: [
      'Warnzeichen, die keinen Aufschub dulden: Kribbeln oder Taubheit an Mund und Fingern, Brennen im Mund, sehr weite Pupillen mit trockenem Mund und heisser, roter Haut, sehr langsamer, schneller oder stolpernder Puls, Sehstörungen, Lähmungen, Krämpfe, Verwirrtheit, Atemnot.',
      'Heftiges Erbrechen und Durchfall, die erst mehrere Stunden nach dem Essen beginnen, sind gefährlicher als sofortige Übelkeit. Sofort Hilfe, auch wenn es zwischendurch besser scheint.',
      'Medizinische Aktivkohle aus der Hausapotheke nur geben, wenn die Person wach ist und sicher schluckt, und wenn möglich erst nach Rücksprache mit 145. Holzkohle vom Feuer ist kein Ersatz.',
      'Kinder sind am meisten gefährdet: Für sie reichen wenige Beeren. Bei jedem Verdacht anrufen, nicht auf Beschwerden warten. Zeig Kindern Tollkirsche, Seidelbast, Eibe und Aronstab, bevor sie sie selber finden.',
      'Schwangere, alte Menschen und Herzkranke reagieren empfindlicher. Wer Herzmedikamente nimmt, ist bei Fingerhut, Maiglöckchen und Eisenhut besonders gefährdet.',
      'Diese Liste ist nicht vollständig. Auch Goldregen, Pfaffenhütchen, Liguster, Heckenkirsche, Bilsenkraut, Stechapfel und Jakobs-Kreuzkraut sind giftig. Dass eine Pflanze hier fehlt, heisst nicht, dass sie essbar ist.',
      'Text ersetzt keine Bestimmung am lebenden Objekt. Lerne die Pflanzen mit jemandem, der sie kennt, bevor du darauf angewiesen bist.',
    ],
    tipp: 'Lern zuerst die zehn Giftigen, dann erst die hundert Essbaren. Wer Herbstzeitlose und Eisenhut im Schlaf erkennt, sammelt den Rest viel entspannter.',
  },
};
