// Artikel für das Kapitel «werkzeug». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
export default {
  'messer-und-klingen': {
    kurz: 'Ein scharfes Messer ist sicherer als ein stumpfes, weil du weniger Kraft brauchst und nicht abrutschst. Sicher schneiden, schärfen und pflegen ist wichtiger als die beste Klinge.',
    brauchst: ['Messer, am besten mit feststehender Klinge', 'Schleifstein oder feiner, flacher Flussstein', 'Wasser', 'Ledergürtel zum Abziehen', 'Etwas Öl oder Fett'],
    abschnitte: [
      {
        titel: 'Sicher schneiden',
        punkte: [
          'Schneide immer vom Körper weg und überleg vor jedem Schnitt: Wo landet die Klinge, wenn sie durchrutscht?',
          'Streck den Arm mit dem geschlossenen Messer aus und dreh dich einmal. In diesem Kreis steht niemand, solange du schnitzt.',
          'Arbeite im Sitzen mit den Ellbogen auf den Knien und dem Holz vor den Knien, nie zwischen den Oberschenkeln. An der Innenseite des Oberschenkels läuft eine grosse Schlagader.',
          'Für kräftige Schnitte bleibt der Arm gestreckt und die Kraft kommt aus der Schulter. Für feine Schnitte drückt der Daumen der Haltehand auf den Klingenrücken.',
          'Messer weitergeben: am Klingenrücken fassen, Griff zum anderen, Schneide weg von beiden Händen. Loslassen erst, wenn der andere «hab es» sagt.',
          'Wer müde ist oder kalte, gefühllose Finger hat, hört auf. Die meisten Schnitte passieren beim «nur noch schnell».',
        ],
      },
      {
        titel: 'Schärfen auf dem Stein',
        schritte: [
          'Stein nass machen und auf eine rutschfeste Unterlage legen, zum Beispiel auf ein feuchtes Tuch.',
          'Klinge flach auflegen und den Rücken um etwa ein Drittel der Klingenbreite anheben. Das ergibt rund 20 Grad. Bei einer schmalen Taschenmesserklinge passen dann etwa zwei Münzen darunter, bei einer breiten Klinge entsprechend mehr.',
          'Mit leichtem Druck die Schneide voran über den Stein schieben, als wolltest du eine dünne Scheibe vom Stein abschneiden. Dabei von der Klingenwurzel bis zur Spitze ziehen.',
          'Den Winkel immer gleich halten. Das ist wichtiger als Kraft oder Tempo.',
          'Etwa zehn Züge auf einer Seite, dann zehn auf der anderen. Wiederholen, bis du auf der Gegenseite mit dem Fingernagel einen feinen Grat spürst (ein hauchdünner umgebogener Rand).',
          'Mit immer leichteren Zügen abwechselnd links und rechts den Grat wegnehmen.',
          'Zum Schluss auf einem gespannten Ledergürtel abziehen: Klinge flach, Rücken voran, zehn bis zwanzig Mal pro Seite.',
        ],
      },
      {
        titel: 'Schärfen ohne Schleifstein',
        punkte: [
          'Flacher, feinkörniger Stein aus dem Bach: zwei Steine nass aneinander reiben, bis einer eine glatte Fläche hat.',
          'Unglasierter Ring am Boden einer Keramiktasse oder eines Tellers: wirkt wie ein feiner Schleifstein.',
          'Oberkante einer heruntergelassenen Autoscheibe: matt und sehr fein, gut für den letzten Schliff.',
          'Schleifpapier auf einem flachen Brett, falls du welches findest.',
        ],
      },
      {
        titel: 'Ist es scharf genug?',
        text: 'Setz die Schneide ohne Druck schräg auf deinen Daumennagel. Bleibt sie hängen, ist sie scharf. Rutscht sie weg, ist sie stumpf. Schau zudem bei gutem Licht von oben direkt auf die Schneide: Stellen, die glänzen, sind stumpf oder ausgebrochen.',
      },
      {
        titel: 'Pflege',
        punkte: [
          'Nach dem Gebrauch abwischen und trocknen, vor allem nach Obst, Fleisch und Harz.',
          'Klingen, die rosten können (Kohlenstoffstahl), hauchdünn mit Speiseöl oder Fett einreiben.',
          'Nicht dauerhaft in einer nassen Lederscheide lagern, dort rostet die Klinge.',
          'Ein Messer ist kein Hebel und kein Schraubenzieher. Die Spitze bricht schneller, als man denkt.',
          'Holz spalten mit dem Messer geht nur mit feststehender, kräftiger Klinge: Klinge quer aufs Stirnholz setzen und mit einem Holzknüppel auf den Rücken schlagen, nie mit einem Stein.',
        ],
      },
    ],
    achtung: [
      'Tiefer Schnitt: sofort fest draufdrücken und die Stelle hochhalten. Wie es weitergeht, steht im Kapitel «Medizin» unter «Wunden und Blutungen».',
      'Klappmesser ohne Verriegelung können beim Stechen oder Hebeln zuklappen. Nur ziehend schneiden.',
      'Ein gutes Messer lässt sich nicht mehr ersetzen. Trag es am Körper, leg es nie ins Gras (dort bleiben die meisten liegen) und brauch es nicht für Arbeiten, an denen die Klinge bricht.',
    ],
    tipp: 'Lieber alle paar Tage zwei Minuten abziehen als einmal im Jahr eine Stunde schleifen. Ein Messer, das Tomaten zerdrückt statt schneidet, hat schon lange um Hilfe gerufen.',
  },

  'seile-und-bindungen': {
    kurz: 'Mit fünf Knoten und einem Bund kommst du fast überall durch. Nimm ein Stück Schnur in die Hand und mach jeden Schritt gleich mit, so bleibt es in den Fingern.',
    brauchst: ['Seil oder Schnur', 'Zum Üben: einen Ast oder Pfosten'],
    abschnitte: [
      {
        titel: 'Achterschlinge: feste Schlaufe',
        schritte: [
          'Leg das Seil auf einer Unterarmlänge doppelt. Das geschlossene U ist deine Bucht, die beiden Stränge daneben liegen parallel.',
          'Leg die Bucht quer über den Doppelstrang, sodass ein Ring entsteht (das Auge).',
          'Führ die Bucht hinter dem Doppelstrang herum auf die andere Seite.',
          'Steck die Bucht von vorne durch das Auge. Es muss wie eine liegende Acht aussehen.',
          'Zieh an allen vier Strängen einzeln nach, bis sie sauber nebeneinander liegen. Sieht der Knoten wie eine saubere Acht aus, stimmt er.',
        ],
      },
      {
        titel: 'Palstek: Schlaufe um etwas herum',
        schritte: [
          'Führ das Ende um den Baum oder durch den Ring. Jetzt hast du in einer Hand das lose Ende und in der anderen den festen Teil, der zur Last wegführt.',
          'Dreh in den festen Teil ein kleines Auge. Wichtig: An der Kreuzung liegt der Strang, der zum Baum läuft, oben, und der Strang, der zur Last wegführt, unten.',
          'Steck das Ende von unten durch das Auge nach oben.',
          'Führ es hinter dem Strang herum, der zur Last wegführt.',
          'Steck es von oben zurück durch das Auge, neben sich selbst.',
          'Halt das Ende und den Schlaufenstrang zusammen fest und zieh am festen Teil. Das Ende soll mindestens eine Handbreit herausschauen.',
          'Merkhilfe: Die Schlange kommt aus dem Teich, kriecht hinter dem Baum herum und taucht wieder in den Teich. Löst sich das Auge beim Anziehen einfach auf, lag es verkehrt herum: noch einmal von vorn.',
        ],
      },
      {
        titel: 'Mastwurf: schnell an eine Stange',
        schritte: [
          'Leg das Ende einmal um die Stange.',
          'Führ es schräg über die erste Windung, sodass ein Kreuz entsteht, und noch einmal um die Stange.',
          'Steck das Ende unter dieser zweiten Windung durch, direkt unter dem Kreuz.',
          'Zieh an beiden Seiten fest. Richtig ist es, wenn zwei Windungen nebeneinander liegen, ein Strang schräg darüber läuft und die beiden Enden in entgegengesetzte Richtungen herauskommen.',
        ],
      },
      {
        titel: 'Schotstek: zwei Seile verbinden',
        schritte: [
          'Leg das dickere Seil am Ende zu einer Bucht (U) und halt sie fest.',
          'Steck das Ende des dünneren Seils von unten durch die Bucht.',
          'Führ es einmal hinten um beide Stränge der Bucht herum.',
          'Steck es vorne unter sich selbst durch, also zwischen dem dünnen Seil und der Bucht. Nicht noch einmal durch die Bucht.',
          'Festziehen. Beide kurzen Enden sollen auf derselben Seite herausschauen.',
          'Bei glatten oder sehr verschieden dicken Seilen: zweimal herumführen statt einmal, dann unter sich selbst durchstecken.',
        ],
      },
      {
        titel: 'Spannknoten: Leine nachspannen',
        schritte: [
          'Führ das Ende um den Hering oder Ast und zurück zum festen Teil. So entsteht eine grosse Schlaufe.',
          'Wickle das Ende zweimal um den festen Teil, und zwar innerhalb der Schlaufe: Die zweite Windung liegt näher beim Hering als die erste.',
          'Führ das Ende über diese zwei Windungen hinweg auf die andere Seite, also weiter weg vom Hering.',
          'Mach dort noch eine Windung um den festen Teil in derselben Drehrichtung und steck das Ende unter sich selbst durch.',
          'Zieh den Knoten zusammen. Jetzt lässt er sich von Hand auf der Leine verschieben und hält unter Zug.',
        ],
      },
      {
        titel: 'Kreuzbund: zwei Stangen verbinden',
        schritte: [
          'Leg die Stangen im rechten Winkel übereinander. Mach einen Mastwurf an der unteren Stange, direkt neben der Kreuzung.',
          'Wickle das Seil straff: über die obere Stange, hinter der unteren durch, über die obere, hinter der unteren. Drei bis vier Runden, jede Windung sauber neben die vorherige.',
          'Jede Runde so fest anziehen, wie du kannst.',
          'Jetzt die Richtung wechseln: zwei bis drei Runden zwischen den Stangen hindurch um die Wicklung selbst legen. Das würgt den Bund richtig fest.',
          'Mit einem Mastwurf an der oberen Stange abschliessen.',
        ],
      },
      {
        titel: 'Welcher Knoten wofür',
        tabelle: {
          kopf: ['Aufgabe', 'Knoten', 'Merke'],
          zeilen: [
            ['Feste Schlaufe im Seil', 'Achterschlinge', 'Einhängen, aufhängen, Griff'],
            ['Seil um Baum oder Ring', 'Palstek', 'Zieht sich nicht zu, geht leicht auf'],
            ['Schnell an Stange', 'Mastwurf', 'Ende zusätzlich sichern'],
            ['Zwei Seile verbinden', 'Schotstek', 'Auch für ungleich dicke'],
            ['Zeltleine, Wäscheleine', 'Spannknoten', 'Verschiebbar, hält unter Zug'],
            ['Gestell, Dreibein, Bahre', 'Kreuzbund', 'Jede Runde hart anziehen'],
            ['Seilende sichern', 'Achterknoten', 'Wie Achterschlinge, mit einem Strang'],
            ['Bündel, Verband zubinden', 'Kreuzknoten', 'Nie für Last'],
          ],
        },
      },
    ],
    achtung: [
      'Der Kreuzknoten (rechts über links, dann links über rechts) ist nur zum Zubinden von Bündeln und Verbänden. Als Verbindung zweier Seile unter Last kann er sich lösen, vor allem bei glatten oder ungleich dicken Seilen.',
      'Der Mastwurf kann an glatten Stangen und bei wechselndem Zug rutschen. Sichere das Ende mit zwei halben Schlägen um den festen Teil.',
      'Der Palstek kann sich bei ruckelnder Last und steifem, glattem Seil lockern. Sichere das Ende dann mit einem einfachen Knoten um den Schlaufenstrang.',
      'Häng dein Leben nie an selbst gedrehte, alte, angescheuerte oder unbekannte Seile. Diese Anleitung ersetzt keine Kletterausbildung.',
    ],
    tipp: 'Fädle dir einen Meter Schnur in die Jackentasche und knote beim Warten. Wer den Palstek im Dunkeln hinter dem Rücken kann, kann ihn auch bei Regen mit klammen Fingern.',
  },

  'behaelter-und-gefaesse': {
    kurz: 'Ohne Gefäss kein Wasser holen, kein Kochen, kein Vorrat. Am schnellsten hilft, was herumliegt: Flaschen, Dosen, Säcke. Aus Rinde und Holz geht es auch.',
    abschnitte: [
      {
        titel: 'Zuerst suchen, dann basteln',
        punkte: [
          'PET-Flaschen: leicht, dicht, fast überall zu finden. Ausspülen und daran riechen.',
          'Konservendosen und Getränkedosen: die besten Kochtöpfe für den Notfall. Deckel nicht ganz abtrennen, dann hast du einen Griff, oder zwei Löcher am Rand für einen Drahtbügel bohren.',
          'Plastiksäcke: in eine Socke, einen Ärmel oder eine Mütze gestellt tragen sie mehrere Liter, ohne zu reissen.',
          'Rettungsdecke oder Regenjacke: in eine Mulde im Boden gelegt geben sie ein Becken zum Sammeln von Regenwasser.',
          'Gläser mit Schraubdeckel: schwer, aber ideal für Vorräte, weil keine Maus hineinkommt. Jedes aufheben, mit Deckel.',
        ],
      },
      {
        titel: 'Kochen in der Dose',
        text: 'Dosen sind innen meist mit einem dünnen Kunststofflack beschichtet, der beim Erhitzen Stoffe ans Essen abgeben kann. Für den Alltag ist das nichts, für ein paar Tage in der Not ist es das kleinere Übel als ungekochtes Wasser. Brenn die leere Dose vor dem ersten Kochen einmal im Feuer aus, bleib dabei aus dem Rauch und reib sie danach mit Sand und Wasser sauber. Stell sie neben die Flammen auf die Glut oder häng sie darüber, nie mitten ins lodernde Feuer. Aluminiumdosen sind dünn: Nur mit Wasser gefüllt erhitzen, sonst brennen sie durch.',
      },
      {
        titel: 'Schale aus Birkenrinde falten',
        schritte: [
          'Such Rinde von einer umgestürzten oder toten Birke. Du brauchst ein Stück ohne Risse und Astlöcher, etwa so gross wie zwei Hände nebeneinander oder grösser.',
          'Schneide ein Rechteck zu und zieh die losen, papierdünnen Schichten aussen ab.',
          'Wärm die Rinde kurz neben dem Feuer oder in warmem Wasser, bis sie sich weich biegen lässt. Kalt bricht sie.',
          'Bieg alle vier Seiten drei bis vier Fingerbreit hoch, ohne die Rinde einzuschneiden.',
          'An jeder Ecke entsteht ein überstehendes Dreieck. Leg es flach an die kurze Seitenwand.',
          'Klemm jede Ecke mit einer Klammer fest: ein fingerdickes Aststück, eine Handbreit lang, bis zur Hälfte aufgespalten.',
          'Fertig. Weil nichts geschnitten ist, bleibt die Schale dicht.',
        ],
      },
      {
        titel: 'Schale aus Holz ausbrennen',
        schritte: [
          'Nimm ein trockenes Stück Stamm, halbiert oder mit einer flachen Seite, mindestens so dick wie dein Unterarm.',
          'Leg mit zwei Stecken ein paar glühende Kohlen auf die Mitte der flachen Seite.',
          'Blas sanft auf die Glut, am besten durch einen hohlen Stängel. Die Glut frisst sich ins Holz.',
          'Kipp nach einigen Minuten die Kohlen weg und schab das Verkohlte mit einem Stein oder Messer heraus.',
          'Neue Glut auflegen und wiederholen, bis die Mulde tief genug ist. Rechne mit einer bis zwei Stunden.',
          'Brennt der Rand zu weit aus, bestreich ihn mit nasser Erde.',
        ],
      },
      {
        titel: 'Kochen mit heissen Steinen',
        text: 'In Rinde und Holz kannst du nicht über dem Feuer kochen, aber mit Steinen. Leg faustgrosse Steine eine gute halbe Stunde in die Glut. Heb sie mit zwei Stecken wie mit einer Zange heraus, tauch sie kurz in ein Gefäss mit Wasser, um die Asche abzuspülen, und leg sie dann ins Kochgefäss. Wechsle die Steine laufend aus, bis das Wasser sprudelt. Wie lange es kochen muss, steht im Kapitel «Wasser».',
      },
      {
        titel: 'Was sich nicht lohnt',
        text: 'Töpfe aus Lehm zu brennen dauert Tage, braucht den richtigen Ton und viel Erfahrung, und die ersten Versuche zerspringen meistens. Für die ersten Wochen ist das der falsche Weg: Eine gefundene Dose ist mehr wert als der schönste Plan für einen Tontopf. Auf Jahre hinaus sieht es anders aus. Töpfern ist ein Handwerk, das ein Dorf wieder braucht: Wer es kann oder lernen will, fängt an, solange noch Dosen da sind.',
      },
    ],
    achtung: [
      'Steine aus Bächen, vom nassen Boden und geschichtete, blättrige Steine können im Feuer mit Wucht zerspringen. Nimm nur dichte Steine von trockenen Stellen und halt beim Aufheizen Abstand.',
      'Verzinkte Eimer, Wannen und Giesskannen taugen zum Wasserholen, aber nicht zum Kochen und nicht für Saures: Dabei löst sich Zink.',
      'Keine Behälter verwenden, in denen Treibstoff, Öl, Farbe, Putzmittel oder Pflanzenschutzmittel waren. Das bekommst du nicht mehr heraus.',
      'Rinde von lebenden Bäumen zu schälen, schadet dem Baum schwer. Nimm sie von gefällten oder umgestürzten Stämmen, den stehenden Wald braucht ihr noch.',
    ],
    tipp: 'Die erste Dose, die du findest, behältst du. Die zweite auch. Mit zwei Gefässen kannst du gleichzeitig Wasser abkochen und daraus trinken, das ändert den ganzen Tag.',
  },

  'werkzeug-aus-holz-und-stein': {
    kurz: 'Mit einem Messer und etwas Zeit baust du dir aus Holz fast alles, was im Lager fehlt. Stein liefert in Minuten scharfe Kanten, wenn du kein Messer hast.',
    abschnitte: [
      {
        titel: 'Welches Holz wofür',
        tabelle: {
          kopf: ['Holz', 'Eigenschaft', 'Gut für'],
          zeilen: [
            ['Hasel', 'gerade, zäh', 'Stecken, Spiesse, Bögen'],
            ['Esche', 'zäh, federnd', 'Stiele, Griffe'],
            ['Buche', 'hart, schwer', 'Keile, Schlegel'],
            ['Linde, Birke', 'weich, fein', 'Löffel, Schalen'],
            ['Fichte, Tanne', 'weich, leicht', 'Stangen, Gestelle'],
          ],
        },
      },
      {
        titel: 'Schlegel und Keile',
        text: 'Ein Schlegel ist ein armlanges Stück Hartholz, so dick wie dein Handgelenk, bei dem du auf einer Hälfte einen Griff schmaler schnitzt. Damit schlägst du auf den Messerrücken, auf Keile und auf Heringe. Keile schnitzt du aus trockenem Hartholz: eine Handspanne lang, auf beiden Seiten flach zulaufend, der Kopf leicht gerundet, damit er nicht ausfranst. Mit zwei, drei Keilen spaltest du auch dicke Stämme, an die kein Messer herankommt.',
      },
      {
        titel: 'Grabstock härten',
        schritte: [
          'Schneide einen geraden, daumen- bis handgelenkdicken Stecken aus Hartholz, etwa hüfthoch.',
          'Schnitz ein Ende einseitig schräg an, wie einen Meissel. Das hält länger als eine runde Spitze.',
          'Halt die Spitze über die Glut, nicht in die Flamme, und dreh sie langsam. Das Holz soll trocknen und braun werden, nicht schwarz.',
          'Reib die Spitze an einem rauen Stein nach.',
          'Damit hebelst du Wurzeln aus, gräbst Feuergruben und Abflussrinnen.',
        ],
      },
      {
        titel: 'Kleine Helfer aus Astgabeln',
        punkte: [
          'Topfhaken: Ast mit einer Seitengabel, Gabel kurz geschnitten, oben eine Kerbe für die Schnur.',
          'Zange: fingerdicken, grünen Ast in der Mitte dünner schnitzen, über der Glut wärmen und zusammenbiegen.',
          'Heringe: daumendick, eine Handspanne lang, unten spitz, oben eine Kerbe gegen den Zug der Leine.',
          'Ahle und Nadel: aus einem Knochensplitter oder hartem Dorn, an einem Stein spitz geschliffen.',
        ],
      },
      {
        titel: 'Scharfe Kante aus Stein',
        schritte: [
          'Such im Bachbett einen faustgrossen, feinkörnigen, harten Stein ohne Risse. Klingt er beim Anschlagen hell, ist er gut. Bröseliger Sandstein und blättriger Schiefer taugen nicht.',
          'Schütz die Augen: Brille aufsetzen oder mindestens den Kopf wegdrehen und die Augen zukneifen. Niemand steht daneben.',
          'Leg den Stein auf einen grossen, flachen Felsen und halt ihn mit einer Hand fest, Finger möglichst weit unten.',
          'Schlag mit einem zweiten, runden Stein kräftig auf die Kante, nicht auf die Mitte.',
          'Die abgesprungenen Splitter sind deine Klingen. Die dünnen mit gerader Kante schneiden Schnur, Rinde und Fleisch.',
          'Umwickle das hintere Ende mit Stoff, Gras oder Klebeband, damit du dich nicht selber schneidest.',
        ],
      },
      {
        titel: 'Was Stein kann und was nicht',
        text: 'Ein Steinsplitter schneidet erstaunlich gut, wird aber schnell stumpf und bricht beim Hebeln. Nimm einfach den nächsten. Der dicke Rest des Steins mit seiner groben Kante dient als Hacker für Äste und Knochen. Der Boden einer Glasflasche splittert ähnlich und gibt sehr scharfe Kanten. Ein Steinbeil mit Stiel ist dagegen Arbeit für Tage und hält bei Ungeübten selten: Dafür reicht die Zeit in einer Notlage kaum. Ein rauer Sandstein ist dafür eine brauchbare Feile für Holz und Knochen.',
      },
    ],
    achtung: [
      'Steinsplitter fliegen weit und sind so scharf wie Glas. Augen schützen, Abstand halten, Splitter danach einsammeln, wenn du dort barfuss oder mit Kindern unterwegs bist.',
      'Eibe ist in allen Teilen ausser dem roten Fruchtfleisch giftig. Kein Besteck, keine Schalen und keine Spiesse aus Eibenholz.',
      'Schneide im Wald nur, was du brauchst, und nicht alles am selben Ort. Wo andere denselben Wald nutzen, sprecht euch ab.',
    ],
    tipp: 'Fang mit dem Schlegel an. Er ist in zehn Minuten fertig, sieht nach nichts aus, und du wirst ihn für jedes weitere Werkzeug brauchen.',
  },

  'kleidung-naehen-und-flicken': {
    kurz: 'Ein Riss, der heute einen Finger lang ist, ist morgen eine Hand lang. Mit Nadel, Faden und drei Stichen flickst du fast alles, und ohne Nähzeug hilft Klebeband.',
    brauchst: ['Nadel', 'Starker Faden, Zahnseide oder dünne Angelschnur', 'Messer oder Schere', 'Stoffrest als Flicken', 'Klebeband', 'Kerze oder Wachs'],
    abschnitte: [
      {
        titel: 'Vorbereiten',
        punkte: [
          'Faden nicht länger als dein Arm nehmen, sonst verknotet er sich.',
          'Den Faden einmal über eine Kerze oder ein Stück Wachs ziehen. Dann franst er nicht und gleitet besser.',
          'Am Ende einen dicken Knoten machen: den Faden zweimal um den Zeigefinger wickeln, mit dem Daumen abrollen, festziehen.',
          'Bei dickem Stoff und Leder die Nadel mit einem Stein, einer Münze oder dem Messergriff durchdrücken, nicht mit dem Finger.',
        ],
      },
      {
        titel: 'Riss schliessen',
        schritte: [
          'Lose Fäden abschneiden und die Risskanten aneinanderlegen.',
          'Einen Fingerbreit vor dem Riss von innen einstechen, damit der Knoten innen liegt.',
          'Schräg über den Riss stechen: auf der einen Seite hinein, auf der anderen heraus, den Faden über die Kante legen und wieder von derselben Seite einstechen. Das ist der Überwendlichstich.',
          'Stiche eng setzen, etwa alle drei Millimeter, und drei bis vier Millimeter vom Rand entfernt. Bei ausgefranstem Stoff weiter vom Rand.',
          'Den Faden nur so fest anziehen, dass die Kanten sich berühren. Wenn sich der Stoff wellt, ist es zu fest.',
          'Einen Fingerbreit über das Rissende hinaus nähen.',
          'Abschliessen: dreimal an derselben Stelle durch den Stoff stechen und beim letzten Mal die Nadel durch die Schlaufe ziehen. Festziehen, abschneiden.',
        ],
      },
      {
        titel: 'Die drei Stiche',
        tabelle: {
          kopf: ['Stich', 'So geht er', 'Wofür'],
          zeilen: [
            ['Vorstich', 'auf, ab, auf, ab', 'Heften, raffen'],
            ['Rückstich', 'ein Stich vor, halber zurück', 'Starke Nähte'],
            ['Überwendlich', 'schräg über die Kante', 'Risse, Flicken'],
          ],
        },
      },
      {
        titel: 'Flicken aufsetzen',
        text: 'Bei Löchern und durchgescheuerten Stellen reicht Zunähen nicht. Schneide einen Flicken, der rundherum zwei Fingerbreit grösser ist als das Loch, und runde die Ecken ab. Leg ihn wenn möglich innen unter das Loch, steck ihn mit ein paar Vorstichen fest und näh den Rand mit Überwendlichstichen an. Dann nähst du von aussen den Rand des Lochs auf den Flicken. An Knien und Ellbogen den Flicken bei gebeugtem Gelenk aufnähen, sonst spannt er.',
      },
      {
        titel: 'Regenjacke, Daunen, Zelt',
        punkte: [
          'Dichte Stoffe nicht nähen, sondern kleben: Jeder Nadelstich ist ein Loch.',
          'Stelle trocknen und sauber reiben, Klebeband mit runden Ecken zuschneiden, fest andrücken und mit der Hand warm reiben. Wenn möglich innen und aussen.',
          'Bei Daunenjacken sofort kleben, bevor die Füllung herausquillt. Federn hineinstopfen, nicht herausziehen.',
          'Musst du doch nähen, tropf danach Kerzenwachs auf die Naht.',
        ],
      },
      {
        titel: 'Knopf und Reissverschluss',
        punkte: [
          'Knopf: beim Annähen ein Zündholz zwischen Knopf und Stoff legen. Nach vier bis fünf Stichen das Holz herausziehen und den Faden einige Male um den entstandenen Hals wickeln. So lässt er sich zuknöpfen und reisst nicht aus.',
          'Reissverschluss geht hinter dem Schieber wieder auf: Der Schieber ist ausgeleiert. Drück ihn hinten mit einer Zange oder zwischen zwei Steinen ganz leicht zusammen, links und rechts gleich.',
          'Reissverschluss klemmt: mit einer Bleistiftspitze oder Kerzenwachs über die Zähne fahren.',
          'Schieber verloren oder kaputt: mit Sicherheitsnadeln oder ein paar groben Stichen schliessen.',
        ],
      },
      {
        titel: 'Ohne Nähzeug',
        punkte: [
          'Faden: Zahnseide ist sehr reissfest. Auch die dünnen Innenfäden einer Reepschnur oder aufgedrehte Fäden aus einem Saum gehen.',
          'Nadel: Löcher mit einem Dorn, einem spitzen Draht oder der Messerspitze vorstechen und den Faden mit einem Hölzchen durchschieben.',
          'Sicherheitsnadeln, Draht, Kabelbinder und Klebeband halten einen Riss, bis du Zeit zum Nähen hast.',
          'Klebeband und gekaufter Faden gehen aus. Spar Klebeband für Dichtes wie Regenjacke und Blache auf und zieh Fäden aus Kleidern, die nicht mehr zu retten sind. Die geben auch Flicken und Zunderstoff: Weggeworfen wird nichts.',
        ],
      },
    ],
    achtung: [
      'Nasse und kaputte Kleidung kühlt dich aus, vor allem Baumwolle. Flick Löcher an Handschuhen, Socken und Jacke, bevor es kalt wird, nicht erst am Abend.',
    ],
    tipp: 'Wickle dir zwei Meter Zahnseide um eine Nadel, steck beides in ein Stück Klebeband und kleb das in den Rucksackdeckel. Wiegt nichts und rettet dir irgendwann die Hose und mit ihr die Würde.',
  },

  'schuhe-aus-leder': {
    kurz: 'Deine Schuhe sind dein Fahrzeug. Richtig getrocknet und gefettet halten Lederschuhe Jahre, und eine lose Sohle lässt sich unterwegs so flicken, dass du heimkommst.',
    brauchst: ['Zeitungspapier oder trockenes Gras', 'Bürste oder Lappen', 'Lederfett, Bienenwachs oder Talg', 'Klebeband, Schnur oder Kabelbinder', 'Ersatzschnürsenkel'],
    abschnitte: [
      {
        titel: 'Nasse Schuhe trocknen',
        schritte: [
          'Groben Dreck abbürsten oder abwaschen, solange er feucht ist.',
          'Einlegesohlen herausnehmen und Schnürung weit öffnen.',
          'Mit Zeitungspapier, trockenem Gras oder Moos locker ausstopfen. Nach einer Stunde wechseln, dann vor dem Schlafen noch einmal.',
          'An einen luftigen, höchstens handwarmen Ort stellen, Sohle nach oben oder auf die Seite gelegt.',
          'Abstand zum Feuer: Dort, wo du deine blosse Hand dauernd hinhalten kannst, darf auch der Schuh stehen. Näher nicht.',
        ],
      },
      {
        titel: 'Fetten und wachsen',
        text: 'Leder, das austrocknet, wird hart und bricht in den Gehfalten. Trag Wachs oder Fett dünn auf das saubere, noch leicht feuchte Leder auf und reib es mit den Fingern ein, vor allem in die Nähte und in die Falte über den Zehen. Über Nacht einziehen lassen, den Rest abwischen. Wachs macht dicht und lässt das Leder fest. Viel Fett oder Öl macht es weich: gut für hartes Leder, schlecht für den Halt im Schaft. Ist das alte Schuhwachs aufgebraucht, nimmst du Bienenwachs, Talg oder ungesalzenes Fett. Lieber oft und wenig als selten und dick.',
      },
      {
        titel: 'Sohle löst sich',
        punkte: [
          'Sofort anhalten und sichern, bevor sie ganz abreisst und du darüber stolperst.',
          'Klebeband mehrmals straff um Schuh und Sohle wickeln: einmal vorne über die Zehen, einmal über den Rist. Trocken und sauber hält es am besten.',
          'Ohne Klebeband: Schnur, Kabelbinder, Draht oder einen Riemen um Sohle und Schuh binden. Den Knoten oben auf den Schuh legen.',
          'Eine über den Schuh gezogene Socke hält eine Sohle erstaunlich lange, vor allem auf Schnee.',
          'Mit Kleber, falls du noch eine Tube findest, die nicht eingetrocknet ist: beide Flächen trocknen, aufrauen, beidseitig dünn bestreichen, antrocknen lassen, bis es nicht mehr an den Finger klebt, dann kräftig zusammenpressen und über Nacht festbinden. Halt dich an die Angaben auf der Tube, falls welche draufstehen.',
        ],
      },
      {
        titel: 'Kleine Schäden',
        punkte: [
          'Schnürsenkel gerissen: zusammenknoten und so einfädeln, dass der Knoten zwischen zwei Ösen liegt. Reepschnur ist ein vollwertiger Ersatz.',
          'Naht offen: mit gewachstem Faden oder Zahnseide durch die alten Löcher nähen, nicht neue stechen.',
          'Drückt eine Stelle: Leder dort von innen anfeuchten, einfetten und mit einem runden Stein oder Holzgriff weiten.',
          'Innen durchgescheuerte Ferse: mit Klebeband glatt überkleben, bevor es Blasen gibt.',
        ],
      },
      {
        titel: 'Notschuh aus einem Stück Leder',
        schritte: [
          'Du brauchst weiches, festes Leder, etwa so dick wie zwei Münzen, oder ersatzweise dicken Filz, eine Autofussmatte oder ein Stück Schlafmatte.',
          'Stell den Fuss auf das Leder und zeichne den Umriss nach.',
          'Zeichne rundherum eine zweite Linie, etwa eine Handbreit grösser. Schneide dort aus, die Ecken rund.',
          'Stich alle zwei Fingerbreit ein Loch, einen Fingerbreit vom Rand entfernt, einmal rundherum.',
          'Fädle einen Riemen oder eine Schnur wie bei einem Beutel durch die Löcher. Anfang und Ende liegen vorne beim Rist.',
          'Fuss draufstellen, zuziehen, die Falten gleichmässig verteilen und über dem Rist binden.',
          'Polstere innen mit trockenem Gras, Filz oder Stoff. Das wärmt und dämpft.',
        ],
      },
      {
        titel: 'Was der Notschuh kann',
        text: 'Er schützt vor Kälte, Dornen und scharfen Steinen, mehr nicht. Du spürst jeden Stein, er rutscht auf nassem Gras und Schnee, und er stützt den Knöchel nicht. Geh damit langsam und auf Wegen. Für Kälte: zwei Lagen Socken oder Stoffwickel, darüber ein Plastiksack, darüber der Schuh. So bleibt die Wärme drin, auch wenn der Fuss dabei feucht wird.',
      },
    ],
    achtung: [
      'Leder direkt am Feuer oder auf dem Ofen wird hart, schrumpft und reisst. Der Kleber der Sohle wird weich, und sie fällt dir am nächsten Tag ab.',
      'Nasse Füsse in der Kälte über Stunden sind gefährlich. Werden die Zehen weiss und gefühllos: anhalten, trockene Socken, am Körper aufwärmen. Siehe Kapitel «Medizin».',
      'Mit geflickter Sohle oder Notschuhen nicht in steiles, ausgesetztes Gelände. Wähl den einfachsten Weg ins Tal.',
    ],
    tipp: 'Zwei Meter Klebeband um die Trinkflasche oder den Wanderstock gewickelt, und du hast die Schuhwerkstatt immer dabei. Sohlen lösen sich nämlich mit Vorliebe am weitesten Punkt der Tour.',
  },
};
