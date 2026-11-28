// Artikel für das Kapitel «wetter». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
export default {
  'wolkenformen-lesen': {
    kurz: 'Wolken zeigen dir das Wetter der nächsten Stunden. Wichtig ist weniger die einzelne Wolke als die Veränderung: Wird es dichter, tiefer und dunkler, wird es schlechter.',
    abschnitte: [
      {
        titel: 'Die wichtigsten Wolkenbilder',
        tabelle: {
          kopf: ['Aussehen', 'Bedeutet meist'],
          zeilen: [
            ['Kleine, flache Haufenwolken, Abstand dazwischen', 'Schönes Wetter, bleibt so'],
            ['Haufenwolken wachsen schon am Vormittag in die Höhe', 'Schauer oder Gewitter am Nachmittag'],
            ['Turm mit Blumenkohlrand, oben faserig oder flach wie ein Amboss', 'Gewitter, innert einer Stunde oder weniger'],
            ['Feine weisse Federn sehr hoch, werden dichter', 'Wetterwechsel in 12 bis 36 Stunden'],
            ['Milchiger Schleier, Ring um Sonne oder Mond', 'Regen oft in 12 bis 24 Stunden'],
            ['Kleine Türmchen oder Flocken in mittlerer Höhe am Morgen', 'Gewitter im Lauf des Tages'],
            ['Graue, gleichmässige Decke, Sonne nur noch als heller Fleck', 'Regen oder Schnee in wenigen Stunden'],
            ['Dunkelgraue, tiefe Decke ohne Struktur', 'Dauerregen, stundenlang'],
            ['Glatte Linsen oder Fische, stehen still am Himmel', 'Föhn oder Sturm in der Höhe'],
            ['Tiefe graue Decke im Herbst und Winter, darüber blau', 'Hochnebel: stabil, oben sonnig'],
          ],
        },
      },
      {
        titel: 'So kündigt sich eine Front an',
        text: 'Schlechtwetter aus Westen kommt fast immer in derselben Reihenfolge. Zuerst ziehen hohe Federwolken auf und verdichten sich zu einem Schleier, manchmal mit einem Ring um die Sonne. Dann wird der Schleier grau, die Sonne verschwindet, die Wolken sinken und die Gipfel werden eingehüllt. Am Ende regnet es. Vom ersten Schleier bis zum Regen vergehen oft ein halber bis ein ganzer Tag. Bleiben die Federwolken dagegen einzeln und lösen sich wieder auf, passiert nichts.',
      },
      {
        titel: 'Weitere Zeichen am Himmel',
        punkte: [
          'Wolken ziehen in der Höhe in eine andere Richtung als der Wind am Boden: Das Wetter ändert sich.',
          'Abendrot im Westen bei klarem Himmel: gutes Zeichen, denn das Wetter kommt meist von Westen. Morgenrot mit aufziehenden Wolken: eher schlecht. Beides ist ein Hinweis, keine Garantie.',
          'Sehr gute Fernsicht, die Berge wirken zum Greifen nah: oft Föhn oder feuchte Luft vor einem Umschwung.',
          'Gipfel bekommen eine Haube oder Fahne: starker Wind und zunehmende Feuchte in der Höhe.',
          'Tau am Morgen und Nebel, der sich bis zum Vormittag auflöst: stabiles Wetter.',
        ],
      },
      {
        titel: 'Gewitter: wie weit weg?',
        text: 'Zähl die Sekunden zwischen Blitz und Donner und teil durch drei. Das Ergebnis ist grob die Distanz in Kilometern. Neun Sekunden sind also drei Kilometer. Merk dir zweimal dreissig: Unter 30 Sekunden (rund 10 km) suchst du Schutz, denn Blitze schlagen auch weit vor dem Regen ein und ein Gewitter kann schneller ziehen, als du gehst. Unter 10 Sekunden bist du in akuter Gefahr. Nach dem letzten Donner 30 Minuten abwarten, bevor du wieder auf den Grat oder ins freie Gelände gehst.',
      },
      {
        titel: 'Gewitter in den Bergen',
        schritte: [
          'Geh früh los und plan so, dass du am frühen Nachmittag von Gipfeln und Graten herunter bist. Wärmegewitter kommen meist am Nachmittag und Abend.',
          'Quellen die Wolken schon am Vormittag: umkehren oder abkürzen, solange es trocken ist.',
          'Wenn es donnert: sofort weg von Gipfeln, Graten, Kuppen, einzelnen Bäumen, Masten, Wasserläufen, Seeufern und Drahtseilen.',
          'Such eine Mulde oder einen Hang unterhalb des Grats, oder gleichmässigen Wald mit Abstand zu den Stämmen.',
          'Leg Stöcke, Pickel und andere lange Metallteile einige Meter von dir weg.',
          'Kauer dich klein zusammen, die Füsse dicht nebeneinander, am besten auf dem Rucksack oder dem aufgerollten Seil. Nicht hinlegen, nicht anlehnen.',
          'In der Gruppe: einige Meter Abstand voneinander, damit nicht alle gleichzeitig getroffen werden.',
          'Halt mindestens anderthalb Meter Abstand zu Felswänden und stell dich nicht in kleine Nischen oder unter Überhänge. Der Strom fliesst dem nassen Fels entlang und springt über.',
        ],
      },
    ],
    achtung: [
      'Sicher bist du bei Gewitter in einem Gebäude oder einem geschlossenen Auto. Offene Unterstände, Zelte und kleine Höhlen schützen nicht vor dem Blitz.',
      'Auf Klettersteigen und an Drahtseilen: so schnell wie möglich weg vom Stahl, aber im Absturzgelände gesichert bleiben. Ein Sturz ist dort die grössere Gefahr.',
      'Wer vom Blitz getroffen wurde, steht nicht unter Strom. Du kannst und musst sofort helfen: Atmung prüfen, wenn nötig beatmen und Herzdruckmassage. Siehe Kapitel «Medizin» unter «Erste Hilfe ohne Werkzeug».',
      'Im Gebirge kann es auch ohne Vorwarnung gewittern, weil der Berg dir die Sicht auf die Wolken dahinter nimmt.',
    ],
    tipp: 'Schau beim Frühstück an den Himmel und dann wieder beim Znüni. Nicht die Wolke ist die Nachricht, sondern der Unterschied zwischen den zwei Blicken.',
    stichworte: ['Regen kommt', 'Gewitter', 'Blitz', 'Donner', 'Blitzschlag', 'Grat', 'Gewitter am Grat', 'Gewitter in den Bergen', 'Himmel', 'Wetter vorhersagen', 'Sturm', 'schlechtes Wetter', 'Unwetter'],
  },

  'windrichtung-und-luftdruck': {
    kurz: 'Woher der Wind kommt, sagt dir, welches Wetter er bringt: Westwind Regen, Bise trockene Kälte, Föhn Wärme und Sturm. Fallender Luftdruck kündigt Schlechtwetter an, steigender Besserung.',
    abschnitte: [
      {
        titel: 'Winde in der Schweiz',
        tabelle: {
          kopf: ['Wind aus', 'Bringt meist'],
          zeilen: [
            ['West, Südwest', 'Milde, feuchte Luft, Regen, wechselhaft'],
            ['Nordwest, Nord', 'Kühl, Schauer, Stau und Schnee am Alpennordhang'],
            ['Nordost (Bise)', 'Trocken und kalt. Sommer: schön. Winter: Hochnebel'],
            ['Süd (Föhn)', 'Im Norden warm, trocken, stürmisch. Im Süden Regen'],
          ],
        },
      },
      {
        titel: 'Föhn',
        text: 'Bei Föhn strömt die Luft von Süden über die Alpen. Auf der Alpensüdseite regnet oder schneit es oft ergiebig, auf der Nordseite fällt die Luft warm und trocken in die Täler. Du erkennst ihn an sehr klarer Fernsicht, an linsenförmigen Wolken, an einer Wolkenwand über dem Alpenkamm und an plötzlich warmem, böigem Wind. In den Föhntälern kann er Sturmstärke erreichen. Das Tückische: Solange der Föhn bläst, hält er das Schlechtwetter fern. Bricht er zusammen, dreht der Wind auf West, und Regen und Kälte kommen oft innert kurzer Zeit. Weht der Wind von Norden über die Alpen, ist es umgekehrt: Dann hat das Tessin Nordföhn und Sonne.',
      },
      {
        titel: 'Bise',
        text: 'Die Bise ist ein trockener, kalter Wind aus Nordosten, der vor allem durch das Mittelland Richtung Genfersee zieht. Sie fühlt sich viel kälter an, als das Thermometer zeigt. Im Sommer bringt sie meist klares, stabiles Wetter. Im Winterhalbjahr liegt unter ihr oft tagelang eine zähe Hochnebeldecke, während es darüber, meist irgendwo zwischen 800 und 2000 Metern, sonnig und milder ist.',
      },
      {
        titel: 'Berg- und Talwind',
        text: 'Bei stabilem Schönwetter weht der Wind tagsüber talaufwärts und hangaufwärts, weil die Sonne die Hänge wärmt. Abends dreht er, und die kühle Luft fliesst nachts talabwärts. Solange dieser Rhythmus läuft, bleibt es schön. Bläst der Wind am Morgen schon kräftig talaufwärts, bleibt er abends aus oder weht er den ganzen Tag aus einer Richtung, ist etwas im Gang.',
      },
      {
        titel: 'Luftdruck ohne Barometer',
        punkte: [
          'Stell dich mit dem Rücken zum Wind: Das Tiefdruckgebiet liegt links vor dir. Das gilt für den freien Wind, nicht für den Wind im engen Tal.',
          'Hast du noch eine Uhr mit Höhenmesser, die läuft: Zeigt sie am selben Ort mehr Höhe an als vorher, ist der Druck gefallen. Zeigt sie weniger, ist er gestiegen.',
          '8 bis 10 Meter mehr auf der Anzeige entsprechen etwa 1 Hektopascal weniger Druck.',
          '10 bis 20 Meter Schwankung über einen Tag sind normal. 40 bis 50 Meter mehr innert weniger Stunden heissen: Es kommt etwas, und zwar bald.',
          'Fällt der Druck langsam über einen Tag, kommt meist längeres Schlechtwetter. Steigt er langsam und stetig, wird es länger schön. Schnelle Änderungen bringen kurze, heftige Wechsel.',
        ],
      },
      {
        titel: 'Windstärke schätzen',
        tabelle: {
          kopf: ['Du siehst', 'Wind etwa', 'Heisst für dich'],
          zeilen: [
            ['Blätter bewegen sich', 'bis 20 km/h', 'angenehm'],
            ['Zweige bewegen sich, Staub fliegt', '20 bis 30', 'Jacke zu'],
            ['Kleine Bäume schwanken', '30 bis 40', 'Zelt gut abspannen'],
            ['Dicke Äste bewegen sich, es pfeift', '40 bis 50', 'Grate meiden'],
            ['Ganze Bäume schwanken, Gehen mühsam', '50 bis 60', 'Schutz suchen'],
            ['Zweige brechen ab', 'über 60', 'Raus aus dem Wald'],
          ],
        },
      },
      {
        titel: 'Wind macht kalt',
        text: 'Wind bläst die warme Luftschicht an deiner Haut weg. Bei null Grad und kräftigem Wind von 30 bis 50 km/h kühlt die Haut etwa so schnell aus wie bei minus sechs bis minus acht Grad ohne Wind. Nasse Kleider verstärken das noch einmal deutlich. Eine winddichte Schicht zuäusserst und ein Platz im Windschatten bringen mehr als ein zusätzlicher Pullover.',
      },
    ],
    achtung: [
      'Im Gebirge lenken Täler und Grate den Wind um. Die Windrichtung im Tal sagt wenig. Schau, wohin die Wolken in der Höhe ziehen.',
      'Bei Föhnsturm und starkem Wind auf Graten und Pässen: nicht hinauf. Böen können dich umwerfen, und im Wald fallen Äste und Bäume.',
      'Föhn lässt im Frühling den Schnee schnell nass werden. Die Lawinengefahr steigt dann im Lauf des Tages stark.',
    ],
    tipp: 'Finger nass machen und in die Luft halten funktioniert tatsächlich: Die kalte Seite ist die, von der der Wind kommt. Sieht nach Pfadfinder aus, ist aber Physik.',
    stichworte: ['Föhn', 'Bise', 'Sturm', 'Westwind', 'Wetterumschlag', 'Wetter vorhersagen', 'Windchill', 'kalter Wind'],
  },

  'barometer-aus-einer-flasche': {
    kurz: 'Eine umgedrehte Flasche im Wasserglas zeigt Luftdruckänderungen grob an. Sie reagiert aber mindestens so stark auf Temperatur. Nur an einem gleichmässig kühlen Ort ist sie zu gebrauchen.',
    brauchst: ['Glasflasche mit langem, engem Hals (Weinflasche)', 'Glas oder Konservenglas, in dem die Flasche kopfüber steht', 'Wasser', 'Stift, Klebeband oder Faden zum Markieren'],
    schritte: [
      'Füll das Glas etwa zur Hälfte mit Wasser. Ein Tropfen Tinte, Saft oder Kaffee macht den Wasserstand besser sichtbar.',
      'Füll in die Flasche nur wenig Wasser: so viel, dass es bei umgedrehter Flasche gerade den Hals füllt. Der Bauch der Flasche bleibt voll Luft.',
      'Halt die Öffnung mit dem Daumen zu, dreh die Flasche um und stell sie mit dem Hals ins Glas. Daumen erst unter Wasser wegnehmen.',
      'Die Öffnung muss unter Wasser sein und soll den Boden nicht dicht verschliessen. Leg notfalls zwei Zündhölzer darunter.',
      'Der Wasserspiegel in der Flasche soll im engen Hals stehen, etwas höher als im Glas. Steht er im Bauch, nimm weniger Wasser. Im engen Hals bewegt er sich am deutlichsten.',
      'Stell das Ganze an einen Ort mit möglichst gleicher Temperatur: Keller, Nordseite, nie an die Sonne, nicht neben Ofen oder Fenster.',
      'Lass es eine Stunde stehen und markier dann den Wasserstand im Hals mit Stift, Klebeband oder einem umgebundenen Faden.',
      'Lies immer zur gleichen Tageszeit ab und fass die Flasche dabei nicht an. Schon die warme Hand verschiebt den Stand.',
    ],
    abschnitte: [
      {
        titel: 'Ablesen',
        tabelle: {
          kopf: ['Wasser im Hals', 'Luftdruck', 'Wetter eher'],
          zeilen: [
            ['steigt', 'steigt', 'besser, trockener'],
            ['sinkt', 'fällt', 'schlechter, Regen, Wind'],
            ['sinkt rasch', 'fällt stark', 'Sturm oder Front'],
            ['bleibt', 'gleich', 'bleibt, wie es ist'],
          ],
        },
      },
      {
        titel: 'Warum es funktioniert',
        text: 'In der Flasche ist Luft eingeschlossen. Steigt der Luftdruck draussen, drückt er auf das Wasser im Glas und schiebt es in den Flaschenhals hinauf. Fällt der Luftdruck, dehnt sich die eingeschlossene Luft aus und drückt das Wasser im Hals nach unten. Bei einem kräftigen Wetterumschwung bewegt sich der Spiegel in einer Weinflasche um ein bis zwei Zentimeter.',
      },
      {
        titel: 'Die grosse Schwäche: Temperatur',
        text: 'Die eingeschlossene Luft dehnt sich auch aus, wenn sie wärmer wird, und drückt das Wasser dann genauso nach unten. Schon etwa drei Grad Unterschied verschieben den Wasserstand so stark wie ein kräftiger Wetterumschwung. Zwischen Morgen und Nachmittag ändert sich die Temperatur in den meisten Räumen stärker. Ohne gleichmässige Temperatur misst du also vor allem, wie warm es ist. Sinkt der Spiegel am Nachmittag und steigt er in der Nacht, ist das fast immer die Temperatur.',
      },
      {
        titel: 'So wird es brauchbar',
        punkte: [
          'Leg ein Thermometer daneben, falls du eines hast, und vergleich nur Ablesungen bei gleicher Temperatur.',
          'Ohne Thermometer: immer früh am Morgen ablesen, wenn der Raum am gleichmässigsten kühl ist.',
          'Achte auf deutliche Bewegungen über mehrere Stunden, nicht auf Millimeter.',
          'Füll verdunstetes Wasser im Glas ab und zu nach. Ein paar Tropfen Speiseöl auf dem Wasser im Glas bremsen das Verdunsten.',
          'Das Gerät gilt nur am selben Ort. Trägst du es den Berg hinauf, sinkt der Spiegel, weil der Luftdruck mit der Höhe abnimmt.',
          'Nimm die Anzeige immer zusammen mit Wolken und Wind. Sinkender Spiegel plus aufziehender Schleier plus Wind aus West: Das passt zusammen.',
        ],
      },
    ],
    achtung: [
      'Verlass dich bei einer Tourenentscheidung nie allein auf die Flasche. Sie ist ein grober Anzeiger und kein Messgerät.',
      'Bei Frost gefriert das Wasser und sprengt Glas und Flasche. Im Winter frostfrei aufstellen.',
    ],
    tipp: 'Führ eine Woche lang eine kleine Strichliste: Stand am Morgen, Wetter am Nachmittag. Danach weisst du, was deine Flasche kann und wo sie flunkert. Die meisten flunkern vor allem, wenn jemand den Ofen einheizt.',
    stichworte: ['Wetterglas', 'Luftdruck messen', 'Wetter vorhersagen', 'selber bauen', 'Regen kommt', 'Wetterstation'],
  },

  'tierverhalten-als-wetterindikator': {
    kurz: 'Tiere spüren Feuchte, Wind und Druck oft früher als wir. Sie zeigen aber vor allem das Wetter von jetzt und den nächsten Minuten bis wenigen Stunden, und längst nicht jede Regel stimmt.',
    abschnitte: [
      {
        titel: 'Ehrlich eingeordnet',
        text: 'Kein Tier sagt das Wetter von morgen voraus. Tiere reagieren auf das, was gerade passiert: Die Luft wird feuchter, der Wind dreht, es wird kühler, der Druck fällt. Das kann dir einen Vorsprung von Minuten bis zu ein paar Stunden geben. Viele Beobachtungen haben einen wahren Kern, sind aber unzuverlässig, weil Tiere auch aus anderen Gründen tun, was sie tun: Hunger, Störung, Tageszeit, Jahreszeit. Nimm Tierverhalten als Anstoss, selbst an den Himmel zu schauen.',
      },
      {
        titel: 'Was einen wahren Kern hat',
        punkte: [
          'Schwalben und Mauersegler fliegen tief: Sie jagen Insekten, und die fliegen bei kühler, feuchter, windiger Luft tiefer. Das zeigt die Luft von jetzt und passt oft zu aufziehendem Regen. Sicher ist es nicht.',
          'Bienen bleiben beim Stock oder kehren in Scharen heim: Vor Gewittern und Regen fliegen sie weniger aus. Ein recht gutes Zeichen für die nächste Stunde.',
          'Mücken und Bremsen stechen besonders lästig: häufig bei schwüler, feuchter Luft, wie sie vor Gewittern herrscht.',
          'Mücken tanzen am Abend in Säulen: Es ist warm und windstill. Das zeigt ruhiges Wetter jetzt.',
          'Salamander, Frösche, Schnecken und Regenwürmer sind unterwegs: Die Luft und der Boden sind feucht. Oft nach oder kurz vor Regen.',
          'Alpendohlen kommen in Schwärmen ins Tal, Gämsen und Steinböcke ziehen tiefer: von Berglern oft vor Schnee und Sturm beobachtet. Plausibel, aber nicht verlässlich.',
          'Vögel verstummen und es wird auffallend still: manchmal kurz vor einem Gewitter. Dann siehst du die Wolken aber meist schon selbst.',
        ],
      },
      {
        titel: 'Was nicht stimmt',
        punkte: [
          'Der Frosch auf der Leiter: Im Glas klettert er aus anderen Gründen. Als Wetterprophet taugt er nicht.',
          'Kühe liegen vor Regen: Kühe liegen, wenn sie wiederkäuen oder ruhen.',
          'Dickes Winterfell, viele Nüsse oder hohe Ameisenhaufen bedeuten einen strengen Winter: Das zeigt den vergangenen Sommer, nicht den kommenden Winter.',
          'Zugvögel ziehen früh, also wird der Winter hart: Sie reagieren auf das Wetter von jetzt und die Tageslänge.',
          'Spinnen, die fleissig Netze bauen, versprechen schönes Wetter: Sie bauen bei ruhiger, trockener Luft. Das sagt wenig über den Nachmittag.',
        ],
      },
      {
        titel: 'Pflanzen sind oft ehrlicher',
        punkte: [
          'Tannzapfen am Boden: Bei trockener Luft spreizen sich die Schuppen, bei feuchter schliessen sie sich. Das ist ein echter Feuchtigkeitsanzeiger für jetzt.',
          'Silberdistel und Gänseblümchen schliessen die Blüte bei feuchter Luft und Bewölkung.',
          'Gerüche werden stärker (Stall, Wald, Abfluss): Die Luft ist feucht und der Druck oft tief. Ein altes, recht brauchbares Zeichen.',
          'Morgentau auf der Wiese: Die Nacht war klar und ruhig, meist bleibt es vorerst schön. Kein Tau bei bedecktem Himmel und Wind: Wetterwechsel möglich.',
        ],
      },
      {
        titel: 'So nutzt du es richtig',
        text: 'Ein Zeichen allein zählt nicht. Kommen mehrere zusammen, werden sie interessant: tief fliegende Schwalben, schwüle Luft, lästige Bremsen, und dazu quellen die Wolken. Dann handle nach den Wolken, wie es unter «Wolkenformen lesen» steht. Bleibt der Himmel ruhig, haben die Schwalben vielleicht einfach tief unten gejagt.',
      },
    ],
    achtung: [
      'Plan keine Bergtour, Überquerung oder Seefahrt nach Tierzeichen. Für Entscheide mit Risiko zählen Wolken, Wind und Druck.',
      'Dass Tiere ruhig sind, ist kein Beweis für sicheres Wetter. Gewitter in den Bergen kommen auch, wenn die Kühe friedlich grasen.',
    ],
    tipp: 'Das zuverlässigste Wettertier ist der alte Älpler, der vor der Hütte in den Himmel schaut und «hm» sagt. Frag ihn. Er hat vierzig Sommer Messreihe im Kopf.',
    stichworte: ['Schwalben', 'Wetterfrosch', 'Tannzapfen', 'Wetterzeichen', 'Regen kommt', 'Wetter vorhersagen', 'Bauernregel', 'Tiere'],
  },

  'saisonale-vorhersagen': {
    kurz: 'Niemand kann das Wetter über Wochen voraussagen, auch keine Bauernregel. Verlässlich ist aber, was jede Jahreszeit typischerweise bringt. Damit planst du Vorrat, Kleidung und Tageslauf.',
    abschnitte: [
      {
        titel: 'Was jede Jahreszeit bringt',
        tabelle: {
          kopf: ['Zeit', 'Typisch', 'Achte auf'],
          zeilen: [
            ['Frühling', 'Wechselhaft, Föhn, Kälterückfälle', 'Frost bis Mitte Mai, Nassschnee'],
            ['Sommer', 'Warm, Gewitter am Nachmittag', 'Früh starten, früh zurück'],
            ['Herbst', 'Oft stabil, Nebel im Flachland', 'Kurze Tage, erster Schnee'],
            ['Winter', 'Bise, Hochnebel, Schnee', 'Kälte, Lawinen, früh dunkel'],
          ],
        },
      },
      {
        titel: 'Faustregeln, die halten',
        punkte: [
          'Pro 1000 Meter Höhe wird es etwa 6 Grad kälter. 20 Grad im Tal auf 500 Metern heisst ungefähr 5 Grad auf 3000 Metern, ohne Wind gerechnet.',
          'Oberhalb von etwa 2500 Metern kann es in jedem Monat schneien, auch im Juli und August.',
          'Im Sommer hast du in der Schweiz rund 16 Stunden Tageslicht, im Dezember nur gut 8.',
          'Im Herbst und Winter ist es bei Hochnebel oft oben wärmer als unten. Wer aus dem Nebel aufsteigt, kommt in Sonne und mildere Luft.',
          'Sommergewitter entstehen meist am Nachmittag und Abend. Der Morgen ist die sicherste Zeit für alles, was ausgesetzt ist.',
          'Nach klaren, windstillen Nächten ist es am kältesten, vor allem in Mulden. Bodenfrost gibt es dann auch, wenn die Luft noch ein paar Grad über null hat.',
        ],
      },
      {
        titel: 'Bauernregeln mit wahrem Kern',
        punkte: [
          'Eisheilige (11. bis 15. Mai): Bis Mitte Mai gibt es im Flachland immer wieder Frostnächte. Die Regel «empfindliche Pflanzen erst danach hinaus» ist vernünftig. An die genauen Tage hält sich der Frost nicht, und in höheren Lagen friert es noch später.',
          'Schafskälte (um Mitte Juni): Ein Kälteeinbruch im Juni kommt in vielen Jahren vor, mit Schnee bis gegen 2000 Meter. Nicht jedes Jahr und nicht auf den Tag.',
          'Siebenschläfer (27. Juni): Der einzelne Tag sagt nichts. Aber die Wetterlage, die sich Ende Juni und Anfang Juli einstellt, hält sich in etwa sechs bis sieben von zehn Jahren über mehrere Wochen. Eine Tendenz, keine Garantie.',
          'Hundstage (Ende Juli bis Ende August): im Schnitt die wärmste Zeit des Jahres. Das stimmt.',
          'Altweibersommer (Ende September, Oktober): Stabile, sonnige Wochen mit kühlen Nächten und Nebel am Morgen sind im Herbst häufig.',
          'Weihnachtstauwetter: Milde, nasse Tage um Weihnachten kommen im Flachland in vielen Jahren vor.',
        ],
      },
      {
        titel: 'Was nicht stimmt',
        punkte: [
          'Der Hundertjährige Kalender: Die Annahme, das Wetter wiederhole sich alle sieben Jahre, ist falsch.',
          'Lostage wie «Regnet es an diesem Tag, regnet es vierzig Tage»: Ein einzelner Tag sagt nichts über die folgenden Wochen.',
          'Zwiebelschalen, Nussernte, Spinnweben, Maulwurfshügel als Zeichen für einen harten Winter: Da gibt es keinen Zusammenhang.',
          '«Viel Nebel im Herbst, viel Schnee im Winter» und ähnliche Reime: Trefferquote wie beim Münzwurf.',
          'Viele alte Regeln stammen zudem aus anderen Gegenden und aus der Zeit vor der Kalenderreform. Die Daten sind dadurch um mehr als eine Woche verschoben.',
        ],
      },
      {
        titel: 'So planst du ohne Prognose',
        schritte: [
          'Rechne mit dem Üblichen der Jahreszeit und halt Reserve für das Unübliche bereit: im Mai eine Frostnacht, im Juli Schnee auf dem Pass.',
          'Schreib jeden Tag kurz auf: Wetter, Wind, erster und letzter Frost, erster Schnee, wann Bäume blühen. Nach einem Jahr hast du deinen eigenen Kalender für deinen Ort.',
          'Richte Saat und Ernte nach dem, was du siehst (Bodentemperatur, Frostnächte, Blüte von Hasel, Löwenzahn, Holunder) und nicht nach einem Kalendertag.',
          'Für die nächsten Stunden bis zwei Tage: Wolken, Wind und Druck lesen. Darüber hinaus gibt es ohne Wetterdienst nur Vermutungen.',
          'Leg Vorräte, Holz und warme Kleidung an, bevor du sie brauchst. Der erste Schnee kommt in den Bergen manchmal schon im September.',
        ],
      },
    ],
    achtung: [
      'Verlass dich bei Aussaat, Alpauftrieb oder einer langen Tour nie auf eine Bauernregel. Ein später Frost oder ein Wintereinbruch im Sommer hält sich an keinen Reim.',
      'Die Jahreszeiten sind in den letzten Jahrzehnten wärmer geworden und Extreme häufiger. Alte Erfahrungswerte für Schneegrenze, Frostdaten und Gletscherwege stimmen nicht mehr überall.',
    ],
    tipp: 'Die einzige Bauernregel, die immer stimmt: «Kräht der Hahn auf dem Mist, ändert sich das Wetter oder es bleibt, wie es ist.» Alle anderen behandelst du mit freundlichem Misstrauen.',
    stichworte: ['Bauernregeln', 'Eisheilige', 'Jahreszeiten', 'Frost', 'erster Schnee', 'Winter', 'Wetter planen', 'Hundertjähriger Kalender', 'Schafskälte'],
  },
};
