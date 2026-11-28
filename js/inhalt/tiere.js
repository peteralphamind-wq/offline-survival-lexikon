// Artikel für das Kapitel «tiere». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
export default {
  "huehner": {
    kurz: "Das beste Einsteigertier: wenig Platz, frisst fast alles, gibt fast täglich ein Ei. Mindestens drei Hennen, ein Stall, der nachts dicht ist, und du hast das ganze Jahr Eiweiss.",
    brauchst: ["Stall mit Sitzstange und Legenest", "Zaun oder Netz", "Tränke und Futtertrog", "Körner und Eiweissfutter", "Kalk (zerdrückte Eierschalen, Schneckenhäuser)", "Einstreu"],
    abschnitte: [
      {
        titel: "Kennzahlen",
        tabelle: {
          kopf: ["Was", "Wert"],
          zeilen: [
            ["Eier, Legerasse", "250–300 im ersten Jahr"],
            ["Eier, alte Rasse", "150–200 pro Jahr"],
            ["Futter pro Huhn", "110–130 g am Tag"],
            ["Wasser pro Huhn", "2–3 dl, im Sommer 5 dl"],
            ["Stall", "höchstens 3–4 Hühner pro m²"],
            ["Auslauf", "ab 10 m² pro Huhn bleibt Gras"],
            ["Brutdauer", "21 Tage"],
          ],
        },
      },
      {
        titel: "Stall und Auslauf",
        punkte: [
          "Der Stall muss trocken und zugfrei sein, aber oben gelüftet. Feuchte Luft schadet Hühnern mehr als Kälte.",
          "Sitzstange: kantig mit gerundeten Ecken, etwa 4–5 cm breit, pro Huhn 20–25 cm Platz. Höher als die Legenester, sonst schlafen sie im Nest und verkoten es.",
          "Ein Legenest für vier bis fünf Hennen, dunkel, mit Stroh, Heu oder trockenem Laub. Auch am Boden geht als Einstreu trockenes Laub, Altheu oder Sägemehl.",
          "Jeden Abend Klappe zu. Fuchs und Marder kommen sicher, der Marder passt durch ein Loch so gross wie ein Hühnerei. Maschendraht 30 cm tief eingraben oder nach aussen umlegen.",
          "Gegen den Habicht helfen Büsche, ein Netz oder ein Unterstand im Auslauf.",
          "Ein trockener Platz mit Sand oder Asche zum Staubbaden gehört dazu. Damit halten sie sich Milben vom Leib.",
        ],
      },
      {
        titel: "Futter, Wasser, Winter",
        punkte: [
          "Grundfutter sind Körner (Weizen, Gerste, Mais, siehe «Getreide») plus Eiweiss: Würmer, Insekten, Schnecken, Molke, Quark, gekochte Erbsen. Nur Körner gibt wenig Eier.",
          "Dazu Grünes, Rüstabfälle vom Gemüse, gekochte Kartoffeln. Im Auslauf holen sie sich im Sommer einen guten Teil selber.",
          "Kalk frei anbieten, sonst werden die Schalen dünn. Eigene Eierschalen trocknen und fein zerdrücken, damit sie nicht mehr nach Ei aussehen. Dazu zerstossene Schneckenhäuser, Muschelschalen oder Gartenkalk aus einem alten Sack.",
          "Hühner brauchen kleine Steinchen zum Mahlen im Magen. Im Auslauf finden sie die selber, im Stall gibst du groben Sand.",
          "Wasser jeden Tag frisch. Im Winter zweimal täglich lauwarmes Wasser bringen, weil es gefriert.",
          "Im Winter legen sie wenig oder gar nicht, wenn die Tage kurz sind. Das ist normal. Kälte vertragen sie gut, solange der Stall trocken ist. Grosse Kämme können bei starkem Frost erfrieren, etwas Fett darauf hilft.",
          "Im Herbst wechseln sie das Gefieder (Mauser) und legen ein paar Wochen nicht.",
        ],
      },
      {
        titel: "Nachwuchs",
        text: "Für Eier brauchst du keinen Hahn, für Küken schon: einer auf acht bis zwölf Hennen. Eine Henne, die brüten will (Glucke), bleibt aufgeplustert im Nest sitzen und faucht dich an. Leg ihr 8 bis 12 frische, saubere Eier unter, alle am gleichen Tag, und gib ihr ein ruhiges Nest für sich mit Futter und Wasser in Reichweite. Nach 21 Tagen schlüpfen die Küken. Die Glucke wärmt und führt sie, du gibst fein geschrotetes Korn, gehacktes gekochtes Ei und eine flache Tränke mit Steinen darin, damit kein Küken ertrinkt. Etwa die Hälfte werden Hähne. Die schlachtest du mit vier bis sechs Monaten, mehr als ein Hahn pro Gruppe gibt meist Streit.",
      },
      {
        titel: "Kranke Hühner erkennen",
        punkte: [
          "Gesund: wach, scharrt, roter Kamm, glattes Gefieder, sauberer Hintern, kommt zum Futter gerannt.",
          "Krank: sitzt aufgeplustert abseits, Augen zu, Kamm blass oder bläulich, Durchfall, Röcheln, Schwanz hängt.",
          "Rote Vogelmilbe: Hühner sind blass, legen weniger und wollen abends nicht in den Stall. Nachts mit einem Licht die Sitzstangen von unten ansehen. Kleine graue oder rote Punkte, die laufen, sind Milben. Ritzen mit kochendem Wasser ausbrühen, mit Kalkmilch streichen (gelöschter Kalk, mit Wasser zu dünner Farbe gerührt, siehe unten), Stangenenden mit Öl oder Fett bepinseln. Ohne Kalk: Holzasche dick in die Ritzen stäuben.",
          "Federlinge und Kalkbeine (krustige, abstehende Schuppen an den Beinen): Beine mit Fett oder Öl einreiben, mehrmals im Abstand von einigen Tagen.",
          "Ein krankes Tier sofort von der Gruppe trennen: trocken, warm und ruhig setzen, eigenes Wasser und Futter, zweimal am Tag ansehen. Wird es nach ein paar Tagen nicht besser oder leidet es, erlöse es. Gegessen wird es nicht.",
        ],
      },
      {
        titel: "Häufige Anfängerfehler",
        punkte: [
          "Klappe einen einzigen Abend offen gelassen. Der Fuchs tötet dann oft alle.",
          "Zu viele Tiere auf zu wenig Fläche. Dann wird der Boden kahl, schlammig und voller Würmer. Auslauf teilen und abwechselnd nutzen.",
          "Nur Brot und Küchenreste füttern. Ohne Eiweiss und Kalk hören sie auf zu legen.",
          "Neue Hühner einfach dazusetzen. Besser ein paar Tage mit Gitter dazwischen, dann nachts auf die Stange setzen.",
          "Eier liegen lassen. Täglich einsammeln, sonst fangen die Hühner an, sie zu fressen.",
        ],
      },
      {
        titel: "Lagern ohne Strom",
        text: "Eier nie waschen, die Schale hat eine Schutzschicht. Ein Ei, das im Wasser schwimmt, ist alt: Schlag fragliche Eier einzeln in eine Tasse auf, und was faulig riecht, kommt weg. Das Huhn selbst ist lebend der beste Fleischvorrat.",
        tabelle: {
          kopf: ["Methode", "So geht es", "Hält etwa"],
          zeilen: [
            ["Eier, ungewaschen", "kühler, trockener Raum oder Keller, Spitze nach unten", "3 bis 4 Wochen ab Legetag, ab der dritten Woche nur durchgegart"],
            ["Eier in Sommerwärme", "schattigster Platz, täglich einsammeln", "1 bis 2 Wochen (Erfahrungswert)"],
            ["Eier mit Riss oder viel Kot", "nicht lagern, durchgaren", "am gleichen Tag"],
            ["Eier in Kalkwasser", "im Frühling für den Winter einlegen, Rezept im nächsten Abschnitt", "6 bis 8 Monate (Erfahrungswert), nur durchgegart essen"],
            ["Fleisch", "Huhn leben lassen, bis du es brauchst. Geschlachtet bei höchstens 4 Grad", "1 bis 2 Tage, wärmer nur Stunden"],
          ],
        },
      },
      {
        titel: "Eier in Kalkwasser einlegen",
        schritte: [
          "Leg im Frühling und Frühsommer ein, wenn die Hennen mehr legen, als ihr esst. Im Winter legen sie kaum, dann lebst du aus dem Topf.",
          "Nimm nur Eier vom gleichen Tag oder vom Vortag, sauber aus dem Nest, ungewaschen und ohne den feinsten Riss. Probe: Klopf zwei Eier leicht aneinander. Heller Klang ist gut, dumpfer Klang heisst Riss.",
          "Gefäss: Steinguttopf, grosses Glas oder Eimer aus Kunststoff mit Deckel. Kein Metall.",
          "Koch Wasser ab und lass es ganz kalt werden. Rühr pro Liter zwei gehäufte Esslöffel gelöschten Kalk ein (rund 30 g). Das Wasser wird milchig, ein Teil setzt sich am Boden ab. Das ist richtig so.",
          "Leg die Eier vorsichtig hinein, Spitze nach unten. Das Kalkwasser muss zwei Fingerbreit über dem obersten Ei stehen.",
          "Deckel drauf, in den Keller stellen und nicht mehr bewegen. Sinkt der Spiegel, giess abgekochtes, kaltes Wasser nach. Eine dünne Kalkhaut auf dem Wasser lässt du in Ruhe.",
          "Zum Brauchen: Ei herausheben, abspülen, einzeln in eine Tasse aufschlagen und riechen. Das Eiweiss ist dünner als bei frischen Eiern. Vor dem Kochen in der Schale das stumpfe Ende mit einer Nadel anstechen, sonst platzt es.",
        ],
      },
      {
        titel: "Woher der Kalk kommt",
        text: "Gelöschter Kalk ist ein weisses Pulver oder ein weisser Teig. Auf alten Säcken und Kübeln heisst er Kalkhydrat, Weisskalkhydrat oder Sumpfkalk. Du findest ihn in Baugeschäften, bei Maurern und Malern und in Ställen, wo man damit die Wände geweisselt hat. Gartenkalk und Futterkalk sind gemahlener Kalkstein: gut als Kalk für die Hennen, aber untauglich zum Einlegen und für Kalkmilch. Zement und Gips sind kein Kalk. Kalk selber brennen heisst Kalkstein tagelang in einem gemauerten Ofen auf helle Rotglut bringen und dann mit Wasser löschen. Das ist ein Werk für ein ganzes Dorf und nichts für den Anfang. Ist kein Kalk da, lagerst du Eier nur kühl und isst im Winter anderes.",
      },
    ],
    achtung: [
      "Hühner können Salmonellen tragen, ohne krank zu wirken. Nach Stallarbeit Hände waschen, Eier mit Rissen oder viel Kot nur durchgegart essen, Fleisch immer ganz durchgaren.",
      "Sterben mehrere Vögel innert ein, zwei Tagen, mit blauem Kamm, geschwollenem Kopf oder Atemnot, kann es Vogelgrippe (Geflügelpest) sein. Tote Tiere nur mit Handschuhen und Tuch vor Mund und Nase anfassen, nicht essen, tief vergraben oder verbrennen. Stall ausmisten und mit Kalkmilch streichen, Schuhe und Hände reinigen, keine Tiere und keine Eier tauschen oder weitergeben und die Nachbarhöfe warnen. Eine Behörde, die das für dich tut, gibt es nicht mehr.",
      "Ein Tier, das krank gestorben ist, isst du nicht. Auch nicht gut gekocht.",
      "Gelöschter Kalk ätzt. Beim Anrühren nicht in den Staub atmen, Augen schützen, Hände danach abspülen. Kommt etwas ins Auge: sofort lange mit viel Wasser spülen. Ungelöschten Branntkalk (harte Brocken, die mit Wasser kochend heiss werden) nimmst du nicht zum Einlegen.",
      "Keine verschimmelten Reste füttern und nichts mit rohem Fleisch. Grüne oder rohe Kartoffelschalen und Kartoffelkeime sind für Hühner giftig.",
    ],
    tipp: "Gewöhn sie von Anfang an an ein Geräusch beim Füttern, zum Beispiel Körner in einer Blechdose schütteln. Dann kommen sie abends von selbst angerannt und du musst nie ein Huhn durchs Gebüsch jagen.",
    stichworte: ["Eier","Huhn","Henne","Hahn","Küken","Hühnerstall","Eier lagern","Eier haltbar machen","Kalkwasser","legt nicht"],
  },

  "enten-und-gaense": {
    kurz: "Enten fressen Schnecken und legen fleissig, Gänse machen aus Gras Fleisch und Fett und melden jeden Fremden. Beide sind robuster als Hühner, brauchen aber Wasser zum Baden und mehr Platz.",
    brauchst: ["Trockener Nachtstall mit Einstreu", "Wanne oder Teich", "Weide", "Körner", "Zaun"],
    abschnitte: [
      {
        titel: "Kennzahlen",
        tabelle: {
          kopf: ["Was", "Ente", "Gans"],
          zeilen: [
            ["Eier pro Jahr", "Laufente 150–200", "30–50, nur im Frühling"],
            ["Schlachtgewicht", "2–3,5 kg", "5–7 kg"],
            ["Schlachtreif", "mit 2–4 Monaten", "mit 5–7 Monaten"],
            ["Körner pro Tag", "150–200 g", "100–200 g, im Sommer kaum"],
            ["Wasser trinken", "rund 1 l", "1–2 l"],
            ["Brutdauer", "28 Tage", "rund 30 Tage"],
          ],
        },
      },
      {
        titel: "Wofür welches Tier",
        punkte: [
          "Laufenten: viele Eier und die besten Schneckenjäger im Garten. Wenig Fleisch.",
          "Schwere Enten (Pekingente, Flugente): Fleisch und Fett. Flugenten brüten und führen sehr zuverlässig, ihre Eier brauchen aber rund 35 Tage.",
          "Gänse: leben im Sommer fast nur von Gras, geben viel Fleisch, wertvolles Fett und Daunen. Dazu sind sie laute Wächter.",
          "Beide nie allein halten. Mindestens zwei, besser drei Tiere der gleichen Art.",
        ],
      },
      {
        titel: "Stall, Platz und Wasser",
        punkte: [
          "Nachts in einen trockenen, fuchssicheren Stall mit dicker Einstreu am Boden: Stroh, trockenes Laub oder Altheu (siehe «Heu machen»). Sitzstangen brauchen sie nicht. Pro Ente etwa einen halben, pro Gans einen ganzen Quadratmeter.",
          "Wasservögel machen alles nass. Tränke im Stall auf ein Gitter stellen oder nur draussen tränken, und oft frisch einstreuen.",
          "Sie müssen den ganzen Kopf ins Wasser tauchen können, um Augen und Nasenlöcher zu spülen. Eine Wanne reicht zur Not, ein Teich oder Bach ist besser. Wannenwasser täglich wechseln.",
          "Gänse brauchen Weide: gut 100 m² pro Gans im Sommer, mehr ist besser. Kurzes, junges Gras mögen sie, langes altes lassen sie stehen.",
          "Enten im Gemüsegarten nur unter Aufsicht. Schnecken zuerst, dann der Salat.",
        ],
      },
      {
        titel: "Futter und Winter",
        punkte: [
          "Enten: Körner, gekochte Kartoffeln, Grünzeug, dazu was sie selber finden (Schnecken, Würmer, Wasserpflanzen). Futter immer neben dem Wasser geben, sie spülen jeden Bissen hinunter.",
          "Gänse: im Sommer Gras, abends eine Handvoll Körner, damit sie gern in den Stall kommen. Im Winter Heu, Rüben, gekochte Kartoffeln und Körner.",
          "Legende Tiere brauchen Kalk wie Hühner.",
          "Kälte macht beiden nichts aus, solange sie trocken und windgeschützt schlafen. Auf Eis und Schnee Stroh, Laub oder Reisig auslegen, die Füsse können erfrieren. Wasser muss auch im Winter jeden Tag offen sein.",
        ],
      },
      {
        titel: "Nachwuchs",
        text: "Gänse leben als Paar oder ein Ganter mit zwei bis drei Gänsen, bei Enten reicht ein Erpel auf vier bis sechs Enten. Zu viele Erpel hetzen die Enten zu Tode. Gänse und Flugenten brüten zuverlässig selber, Laufenten selten. Ihre Eier kannst du einer Glucke unterlegen. Die brütende Gans in Ruhe lassen, der Ganter verteidigt das Nest ernsthaft. Küken von der Mutter bleiben wasserdicht, weil sie von ihr eingefettet werden. Küken ohne Mutter saugen sich voll und unterkühlen oder ertrinken: in den ersten drei, vier Wochen nur flaches Wasser mit Ausstieg und bei Regen ins Trockene.",
      },
      {
        titel: "Krank erkennen, Fehler vermeiden",
        punkte: [
          "Gesund: laut, neugierig, glattes fettiges Gefieder, an dem Wasser abperlt, klare Augen.",
          "Krank: sitzt abseits, lahmt, verklebte Augen, Gefieder wird nass und struppig, Durchfall.",
          "Schlaffer Hals und Lähmung nach heissen Tagen deuten auf Botulismus aus fauligem, warmem Wasser oder Aas. Tiere sofort weg vom Wasser, frisches Wasser geben, Tümpel sperren, tote Tiere entfernen.",
          "Fehler: zu wenig Bade- und Trinkwasser, nasser Stall, zu viele Erpel, Gänseweide zu klein, Küken zu früh ins tiefe Wasser.",
          "Fehler: Gänse zur Brutzeit unterschätzen. Ein Ganter beisst und schlägt mit den Flügeln, Kinder nicht allein hinlassen.",
        ],
      },
      {
        titel: "Lagern ohne Strom",
        text: "Enten- und Gänseeier sind oft schmutziger als Hühnereier: trocken abreiben statt waschen, rasch brauchen und immer durchgaren. Geschlachtet wird, wenn es kalt ist oder alles gleich gegessen wird.",
        tabelle: {
          kopf: ["Methode", "So geht es", "Hält etwa"],
          zeilen: [
            ["Eier, ungewaschen", "kühler, trockener Raum, wie Hühnereier", "2 bis 3 Wochen (Erfahrungswert)"],
            ["Fleisch", "Tier leben lassen bis zum Schlachttag. Geschlachtet bei höchstens 4 Grad", "1 bis 2 Tage"],
            ["Ganzes Tier im Winter", "nur bei Dauerfrost, draussen in fester Kiste", "solange es gefroren bleibt"],
            ["Gänse- und Entenfett", "auslassen, durch ein Tuch in trockene Töpfe giessen, kühl und dunkel", "mehrere Monate"],
          ],
        },
      },
    ],
    achtung: [
      "Enteneier tragen häufiger Salmonellen als Hühnereier. Immer durchgaren, mindestens 10 Minuten kochen, nie roh in Teig oder Crème verwenden.",
      "Tiere mit Botulismus und Tiere, die krank gestorben sind, nicht essen.",
      "Wasservögel stecken sich bei Wildvögeln leicht mit Vogelgrippe an und zeigen oft kaum Zeichen. Wenn in der Gegend tote Wildvögel liegen oder dein Geflügel plötzlich stirbt: Tiere von offenem Wasser fernhalten, tote Tiere nur mit Handschuhen anfassen, nicht essen, verbrennen oder tief vergraben. Keine Tiere oder Eier tauschen und die Nachbarhöfe warnen.",
    ],
    tipp: "Eine Gans hört und sieht mehr als jeder Hofhund und lässt sich nicht mit einer Wurst bestechen. Dafür weckt sie dich auch, wenn nur der Igel vorbeikommt.",
    stichworte: ["Ente","Gans","Geflügel","Schnecken im Garten","Wachtier","Enteneier","Gänsefett","Erpel","Ganter"],
  },

  "schafe": {
    kurz: "Schafe machen aus Gras Fleisch, Wolle und je nach Rasse Milch, auch an steilen Hängen. Sie sind genügsam, brauchen aber Herde, Weide, Heu für den Winter und regelmässige Klauenpflege.",
    brauchst: ["Weide mit Zaun", "Unterstand", "Heu für den Winter", "Salz", "Klauenmesser oder Rebschere", "Schafschere"],
    abschnitte: [
      {
        titel: "Kennzahlen",
        tabelle: {
          kopf: ["Was", "Wert"],
          zeilen: [
            ["Lämmer pro Mutter", "1–2 im Jahr"],
            ["Fleisch pro Lamm", "15–20 kg mit 5–8 Monaten"],
            ["Wolle", "2–4 kg im Jahr"],
            ["Milch (Milchschaf)", "1–2 l am Tag, 6–7 Monate"],
            ["Weide", "5–10 Schafe pro Hektar"],
            ["Heu im Winter", "1,5–2 kg am Tag"],
            ["Wasser", "2–5 l, säugend bis 10 l"],
            ["Tragzeit", "rund 150 Tage (5 Monate)"],
          ],
        },
      },
      {
        titel: "Weide und Stall",
        punkte: [
          "Nie ein Schaf allein. Mindestens drei, ein einzelnes Schaf leidet und schreit. Hast du nur eines gefunden: Stell es zu den Ziegen oder Rindern. Das ist viel besser als allein. Such ihm bald Artgenossen, und behalt jedes weibliche Lamm, bis die Herde steht.",
          "Zaun: vier bis fünf Drähte oder ein Netz, rund 90 cm hoch. Ein Elektrozaun läuft nur mit selbst erzeugtem Strom (Kapitel «Energie») und muss kräftig sein, weil die Wolle isoliert. Sonst hält ein dichter Holz- oder Flechtzaun, eine Hecke oder jemand, der hütet. Netze täglich kontrollieren, Tiere können sich darin verfangen.",
          "Weide in Stücke teilen und alle ein bis zwei Wochen wechseln. Dann wächst das Gras nach und die Tiere nehmen weniger Würmer auf.",
          "Ein Unterstand mit drei Wänden und trockenem Boden reicht. Rechne mit 1,5 bis 2 m² pro Schaf. Im Sommer brauchen sie Schatten.",
          "Wo Wolf, Luchs oder streunende Hunde sind: nachts in einen Pferch oder Stall nahe beim Haus.",
        ],
      },
      {
        titel: "Futter, Wasser, Winter",
        punkte: [
          "Im Sommer genügt gute Weide. Dazu immer Wasser und Salz.",
          "Im Winter Heu so viel sie fressen, etwa 1,5 bis 2 kg am Tag. Für fünf bis sechs Monate Winter sind das 300 bis 400 kg pro Schaf. Diese Menge muss im Sommer unter Dach. Wie viel Wiese das braucht und wie es geht, steht unter «Heu machen».",
          "Hochtragende und säugende Mütter brauchen das beste Heu und, wenn vorhanden, eine Handvoll Getreide oder Rüben dazu.",
          "Futter nur langsam wechseln, über eine Woche. Im Frühling vor dem ersten Weidegang Heu füttern, sonst blähen sie auf dem jungen Klee.",
          "Kälte ertragen Schafe in voller Wolle gut. Nässe von unten und Durchzug nicht. Dick einstreuen: mit Stroh oder, wenn es keines gibt, mit trockenem Laub, Farn oder Altheu.",
        ],
      },
      {
        titel: "Pflege durchs Jahr",
        punkte: [
          "Scheren: einmal im Jahr im Frühling, wenn die Nächte nicht mehr frieren. Ungeschorene Schafe überhitzen im Sommer und bekommen Maden in der Wolle.",
          "Klauen: zwei- bis dreimal im Jahr das überstehende Horn zurückschneiden, bis die Sohle eben ist. Haltegriff, Schnittlinie und Bild: «Geburt und Klauenpflege».",
          "Hintern sauber halten. Verkotete Wolle wegschneiden, sonst legen Fliegen im Sommer Eier hinein und die Maden fressen sich in die Haut.",
          "Würmer: untere Augenlider herunterziehen. Kräftig rosa bis rot ist gut, blass bis weiss heisst starker Wurmbefall.",
        ],
      },
      {
        titel: "Nachwuchs",
        text: "Die meisten Rassen werden im Herbst brünstig und lammen im Frühling. Ein Bock reicht für 30 und mehr Auen. Kurz vor der Geburt füllt sich das Euter und die Flanken fallen ein, das Schaf sondert sich ab und scharrt. Normal kommen zuerst zwei Vorderfüsse und darauf die Nase, innert etwa einer Stunde nach der Fruchtblase ist das Lamm da. Geht es nicht vorwärts oder liegt das Lamm falsch, hilfst du mit sauberer, eingefetteter Hand und ziehst nur, wenn das Schaf presst. Was die Hand bei welcher Fehllage tut, was mit Nachgeburt, unterkühltem oder verwaistem Lamm zu tun ist, steht Schritt für Schritt unter «Geburt und Klauenpflege». Das Lamm muss in den ersten zwei Stunden die erste Milch (Biestmilch) trinken, sie ist sein Schutz gegen Krankheiten. Nabel in Schnaps tauchen oder in Jodtinktur, falls du noch welche hast. Milchschafe melkst du wie Ziegen, siehe «Melken von Hand». Böcklein ab vier bis fünf Monaten von den weiblichen Tieren trennen.",
      },
      {
        titel: "Krank erkennen, Fehler vermeiden",
        punkte: [
          "Gesund: frisst und käut wieder, bleibt bei der Herde, Kot in festen Kügelchen, Ohren warm, Atmung ruhig. Falls du ein Thermometer hast: im After 38,5 bis 40 Grad.",
          "Fieber ohne Thermometer: Ohren und Maul fühlen sich heiss an (bei schwerem Verlauf eiskalt), das Tier atmet in Ruhe deutlich schneller als die anderen, zittert, steht mit hängendem Kopf, frisst nicht und käut nicht wieder. Vergleich immer mit einem gesunden Tier daneben.",
          "Krank: steht abseits, frisst nicht, Ohren hängen, knirscht mit den Zähnen, Durchfall, Husten, weiche Schwellung unter dem Kiefer (schwere Verwurmung).",
          "Lahmt es und kniet beim Fressen, ist es oft Moderhinke: fauliger Geruch zwischen den Klauen. Loses Horn wegschneiden, trocken stellen, von den anderen trennen. Sie steckt die ganze Herde an: Klauenmesser und Hände nach jedem Tier waschen, das abgeschnittene Horn verbrennen, die Weide zwei Wochen leer lassen. Aus einer befallenen Herde gibst du keine Tiere weiter, und die Nachbarn sollen es wissen.",
          "Linke Flanke prall wie eine Trommel heisst Blähung, das ist ein Notfall. Tier vorne hoch stellen, in Bewegung halten, ein Stück Holz quer ins Maul binden, damit es kaut und rülpst, etwas Speiseöl langsam und schluckweise eingeben, damit nichts in die Lunge läuft.",
          "Fehler: alte Lecksteine oder Mineralfutter für Rinder und Ziegen aufbrauchen. Sie enthalten Kupfer, und Kupfer vergiftet Schafe schleichend. Schafe bekommen nur reines Salz.",
          "Ein krankes Tier kommt mit einem ruhigen Gefährten in ein trockenes Abteil, bekommt Wasser und das beste Heu, und die erfahrenste Person, die ihr habt, schaut es an. Liegt es fest, frisst es tagelang nicht und leidet, erlöst du es. Ein Tier mit gebrochenem Bein, das sonst gesund und ohne Fieber ist, kannst du sofort schlachten und essen. Beides steht unter «Schaf, Ziege und Schwein schlachten». Ein fiebriges oder krank gestorbenes nicht.",
          "Fehler: zu wenig Heu einlagern, Klauen vergessen, zu lange auf der gleichen Weide, Bock als Lamm verhätscheln. Der zahme Bock greift später an.",
        ],
      },
      {
        titel: "Lagern ohne Strom",
        text: "Ein Schaf ist lebend der sicherste Vorrat. Schlachte im Spätherbst oder Winter, oder wenn genug Leute da sind, um ein ganzes Tier in wenigen Tagen zu essen. Wie Pökeln, Trocknen und Käsen gehen, steht im Kapitel «Tierische Produkte».",
        tabelle: {
          kopf: ["Methode", "So geht es", "Hält etwa"],
          zeilen: [
            ["Milch", "abkochen, kalt stellen oder gleich verkäsen", "abgekocht unter 5 Grad 3 bis 5 Tage"],
            ["Fleisch, frisch", "hängend, luftig, höchstens 7 Grad", "3 bis 5 Tage, wärmer nur Stunden"],
            ["Fleisch, gepökelt oder getrocknet", "siehe «Wurst und Pökeln», «Trockenfleisch und Biltong»", "Wochen bis Monate"],
            ["Talg", "ausgelassen, in trockenen Töpfen, kühl und dunkel", "mehrere Monate"],
          ],
        },
      },
    ],
    achtung: [
      "Schwangere Frauen gehören nicht zur Lammung und fassen weder Nachgeburt noch Fehlgeburten an. Mehrere Erreger, die bei Schafen Aborte auslösen, können auch beim Menschen eine Fehlgeburt auslösen. Alle anderen tragen Handschuhe oder waschen sich danach gründlich.",
      "Krustige Bläschen an Maul und Euter sind Lippengrind. Er geht über kleine Wunden auf deine Hände. Nur mit Handschuhen anfassen.",
      "Rohe Schafmilch kann krank machen. Abkochen, besonders für Kinder, Schwangere, Alte und Kranke. Milch von einem kranken Tier oder aus einem heissen, harten Euter wegschütten.",
      "Tiere, die krank gestorben sind, nicht essen. Auffällige Lebern, Lungen mit Blasen und Abszesse beim Schlachten wegwerfen und nicht den Hunden geben.",
      "Giftig für Schafe: Eibe (schon eine Handvoll tötet), Rhododendron, Thuja, Kirschlorbeer, Herbstzeitlose, Jakobskreuzkraut. Gartenschnitt gehört nie auf die Weide.",
    ],
    tipp: "Mach einen Kessel mit etwas Getreide zu deinem Zeichen. Schafe, die dem Kessel nachlaufen, zügelst du allein. Schafe, die du treiben musst, zügeln dich.",
    stichworte: ["Schaf","Lamm","lammen","Wolle","Aue","Widder","Moderhinke","lahmt","Blähung","Würmer"],
  },

  "ziegen": {
    kurz: "Die Kuh der kleinen Leute: zwei Ziegen geben Milch für eine Familie und fressen Laub, Gestrüpp und Heu. Sie brauchen Gesellschaft, einen trockenen Stall und einen Zaun, der wirklich hält.",
    brauchst: ["Trockener, zugfreier Stall", "Hoher Zaun", "Heu, Laub und Äste", "Salz", "Melkeimer", "Klauenmesser"],
    abschnitte: [
      {
        titel: "Kennzahlen",
        tabelle: {
          kopf: ["Was", "Wert"],
          zeilen: [
            ["Milch", "2–4 l am Tag, rund 9 Monate"],
            ["Milch pro Jahr", "500–800 l bei guter Fütterung"],
            ["Gitzi pro Jahr", "1–3"],
            ["Fleisch pro Gitzi", "5–8 kg mit 2–3 Monaten"],
            ["Heu im Winter", "1,5–2,5 kg am Tag"],
            ["Heu pro Winter", "350–500 kg pro Ziege"],
            ["Wasser", "3–10 l, sauber"],
            ["Stall", "ab 2 m² pro Ziege"],
            ["Tragzeit", "rund 150 Tage (5 Monate)"],
          ],
        },
      },
      {
        titel: "Stall und Zaun",
        punkte: [
          "Nie allein halten. Mindestens zwei Ziegen. Ein Schaf als Gefährte ist besser als nichts, ersetzt die zweite Ziege aber nicht.",
          "Ziegen haben wenig Fett unter der Haut und hassen Regen. Sie brauchen jederzeit einen trockenen, zugfreien Unterstand mit trockener Einstreu, auch auf der Sommerweide. Ohne Stroh nimmst du Laub, Farn oder Altheu (siehe «Heu machen»).",
          "Erhöhte Liegeplätze (Podeste, Kisten, ein Baumstrunk) nutzen sie gern. Rangniedere Tiere können so ausweichen.",
          "Zaun mindestens 1,2 m hoch und straff. Ziegen klettern, springen, kriechen unten durch und öffnen einfache Riegel. Nichts in Zaunnähe stehen lassen, was als Treppe dient.",
          "Anbinden am Pflock ist keine Lösung. Ziegen erdrosseln sich dabei oder sind Hunden ausgeliefert.",
          "Futterraufe so bauen, dass sie nicht hineinsteigen. Heu, auf dem sie gestanden sind, fressen sie nicht mehr.",
        ],
      },
      {
        titel: "Futter, Wasser, Winter",
        punkte: [
          "Ziegen sind Laubfresser. Am liebsten Blätter, Zweige, Rinde, Brombeeren, Kräuter, dann erst Gras. Sie putzen dir verbuschte Flächen.",
          "Im Winter gutes Heu, 1,5 bis 2,5 kg am Tag, dazu Äste zum Schälen (Hasel, Weide, Esche, Obstbaum) und getrocknete Laubbündel, die du im Sommer schneidest.",
          "Rechnung: Über fünf bis sechs Monate Winter sind das 350 bis 500 kg Heu pro Ziege. Für zwei Ziegen muss also fast eine Tonne unter Dach, das ist ein Heustock von etwa 3 auf 2 auf 2 Meter. Wiese, Sense, Trocknen und Laubheu: «Heu machen».",
          "Wer viel Milch will, gibt zum Melken eine bis zwei Handvoll Getreide oder Rüben. Getreide nur in kleinen Mengen, zu viel auf einmal übersäuert den Magen und kann töten.",
          "Wasser muss sauber sein. Aus einem verkoteten Eimer trinken Ziegen lieber gar nicht, und dann fällt die Milch. Im Winter lauwarm anbieten.",
          "Salz immer frei zugänglich. Einen Mineralleckstein nur, falls du noch einen hast. Laub, Äste und Kräuter von verschiedenen Plätzen liefern vieles davon.",
          "Junge Obstbäume schützen. Ziegen schälen die Rinde rundum ab und der Baum stirbt.",
        ],
      },
      {
        titel: "Melken und Nachwuchs",
        text: "Milch gibt es erst nach der Geburt. Die Ziege wird im Herbst etwa alle drei Wochen für ein bis zwei Tage brünstig: Sie meckert viel, wedelt mit dem Schwanz und der Hintern ist gerötet. Dann muss sie zum Bock. Nach rund fünf Monaten kommen ein bis drei Gitzi, meist ohne Hilfe. Sie müssen in den ersten zwei Stunden Biestmilch trinken. Was du bei der Geburt tust, wenn es stockt, steht unter «Geburt und Klauenpflege». Lass die Gitzi die ersten Wochen bei der Mutter, später trennst du sie über Nacht und melkst am Morgen für dich. Gemolken wird zweimal täglich zur gleichen Zeit, mit sauberen Händen, die ersten Strahlen in einen Becher und anschauen: Flocken oder Blut heisst Euterentzündung. Den Griff mit Bildern zeigt «Melken von Hand». Böcklein werden schon mit drei bis vier Monaten geschlechtsreif und müssen dann getrennt oder geschlachtet werden. Ein erwachsener Bock stinkt in der Brunst stark und gehört nicht neben die Melkziegen, sonst schmeckt die Milch danach.",
      },
      {
        titel: "Kein Bock: durchmelken, leihen",
        punkte: [
          "Durchmelken: Hast du Ziegen in Milch, aber keinen Bock, dann hör nicht auf zu melken. Eine Ziege, die du jeden Tag zweimal ganz ausmelkst, gibt oft zwei Jahre und länger Milch. Im Winter wird es weniger, im Frühling mit dem frischen Grün wieder mehr.",
          "Wer aufhört zu melken, hat nach wenigen Tagen keine Milch mehr, und sie kommt erst nach der nächsten Geburt wieder.",
          "Eine Ziege, die noch nie Gitzi hatte, gibt keine Milch. Sie braucht zuerst einen Bock.",
          "Woher der Bock kommt: Frag auf den Höfen der Umgebung. Leih einen Bock für vier bis sechs Wochen im Herbst gegen Käse, ein Gitzi oder Arbeit, oder führ deine brünstige Ziege für einen Tag hin. Ein Bock reicht für alle Ziegen einer Talschaft.",
          "Hast du selber Böcklein: Zieh eines auf und tausch es mit dem Böcklein eines anderen Hofs. Den eigenen Sohn auf Mutter und Schwestern lässt du nur im Notfall und nie über mehrere Generationen. Inzucht bringt schwache und missgebildete Junge.",
          "Trockenstellen: Ist die Ziege gedeckt, hörst du etwa zwei Monate vor der Geburt schrittweise auf zu melken, damit sich das Euter erholt. Wie das geht, steht unter «Melken von Hand».",
        ],
      },
      {
        titel: "Kranke Ziegen erkennen",
        punkte: [
          "Gesund: neugierig, frech, glänzendes Fell, käut wieder, Kot in festen Kügelchen, Ohren warm, Atmung ruhig. Falls du ein Thermometer hast: im After 38,5 bis 40 Grad.",
          "Fieber ohne Thermometer: Ohren und Maul fühlen sich heiss an (bei schwerem Verlauf eiskalt), das Tier atmet in Ruhe deutlich schneller als die anderen, zittert, steht mit hängendem Kopf, frisst nicht und käut nicht wieder. Vergleich immer mit einem gesunden Tier daneben.",
          "Krank: steht mit gekrümmtem Rücken und hängendem Schwanz abseits, struppiges Fell, frisst nicht, knirscht mit den Zähnen, Durchfall.",
          "Würmer sind das häufigste Problem: Tier magert ab trotz Futter, Augenlider innen blass statt rosa, Schwellung unter dem Kiefer. Weide wechseln und nicht zu kurz abfressen lassen.",
          "Heisses, hartes Euter oder flockige Milch: Euterentzündung. Mehrmals täglich ganz ausmelken, Milch wegschütten.",
          "Pralle linke Flanke: Blähung, Notfall. Vorgehen wie beim Schaf: vorne hoch stellen, bewegen, Holzstück quer ins Maul, etwas Speiseöl langsam und schluckweise eingeben.",
          "Beulen an Hals, Schulter oder vor dem Euter können ansteckende Abszesse sein. Nicht im Stall aufstechen, Tier absondern und nicht weitergeben.",
          "Für jede kranke Ziege gilt: absondern, aber in Sichtweite der anderen, trocken und warm stellen, Wasser und Laub anbieten, die erfahrenste Person holen, die ihr habt. Leidet sie ohne Aussicht, erlöst du sie («Schaf, Ziege und Schwein schlachten»). Fleisch von fiebrigen oder krank gestorbenen Tieren isst niemand.",
        ],
      },
      {
        titel: "Häufige Anfängerfehler",
        punkte: [
          "Zaun unterschätzt. Die Ziege steht am zweiten Tag im Gemüsegarten.",
          "Nur eine einzelne Ziege geholt.",
          "Ziegen wie Schafe im Regen stehen lassen.",
          "Klauen nicht geschnitten. Alle zwei bis drei Monate nötig, auf weichem Boden wachsen sie schnell. Anleitung mit Bild: «Geburt und Klauenpflege».",
          "Böcklein zu spät getrennt, und die Jungziegen sind viel zu früh trächtig.",
          "Gartenschnitt verfüttert, ohne die Pflanzen zu kennen.",
        ],
      },
      {
        titel: "Lagern ohne Strom",
        text: "Ziegenmilch kommt jeden Tag frisch, lagern musst du nur den Überschuss, und der wird am besten Käse. Gitzi und alte Ziegen bleiben lebend, bis du das Fleisch brauchst. Das Wie steht im Kapitel «Tierische Produkte».",
        tabelle: {
          kopf: ["Methode", "So geht es", "Hält etwa"],
          zeilen: [
            ["Milch", "abkochen, im Brunnen oder Bach kalt stellen", "abgekocht unter 5 Grad 3 bis 5 Tage, im Keller 1 bis 2"],
            ["Joghurt, Sauermilch", "aus abgekochter Milch, kalt stellen", "1 bis 2 Wochen"],
            ["Käse", "Frischkäse kalt, gereifter Käse im Keller", "Frischkäse 2 bis 3 Tage, Hartkäse Monate"],
            ["Fleisch, frisch", "hängend, luftig, höchstens 7 Grad", "3 bis 5 Tage, wärmer nur Stunden"],
            ["Fleisch, getrocknet", "mager, durchgegart, dann trocknen", "1 bis 2 Monate"],
          ],
        },
      },
    ],
    achtung: [
      "Giftig für Ziegen: Eibe (schon wenig tötet), Rhododendron und Azalee, Thuja, Kirschlorbeer, Goldregen, Buchsbaum, Herbstzeitlose. Ziegen probieren alles und merken es zu spät.",
      "Rohe Ziegenmilch kann Krankheiten übertragen (Listerien, Zeckenhirnhautentzündung FSME, in manchen Ländern Brucellose). Im Zweifel abkochen, immer für Kinder, Schwangere, Alte und Kranke.",
      "Milch von einer kranken Ziege, aus einem entzündeten Euter oder mit Flocken, Blut oder üblem Geruch nicht trinken und nicht verkäsen.",
      "Schwangere Frauen bleiben von Geburten, Nachgeburten und Fehlgeburten weg. Die Erreger können auch beim Menschen eine Fehlgeburt auslösen.",
      "Eiter aus Abszessen kann auch Menschen anstecken. Handschuhe tragen, Eiter und Lappen verbrennen. Krank gestorbene Tiere nicht essen.",
      "Enthornen ist ein schwerer, schmerzhafter Eingriff. Ohne Betäubung lässt du es bleiben: Lass die Hörner dran und gib den Tieren dafür mehr Platz und Ausweichmöglichkeiten.",
    ],
    tipp: "Bau den Zaun und spritz dann einen Eimer Wasser dagegen. Wo Wasser durchkommt, kommt auch eine Ziege durch. Fast kein Witz.",
    stichworte: ["Ziege","Geiss","Gitzi","Ziegenmilch","Bock","durchmelken","gibt keine Milch","brünstig","Zaun","Laub füttern"],
  },

  "rinder": {
    kurz: "Eine Kuh gibt mehr Milch als eine Familie braucht, dazu ein Kalb im Jahr und Mist für den Garten. Sie braucht aber viel Land, viel Heu, viel Wasser und jeden Tag zweimal deine Hände.",
    brauchst: ["Rund 1 Hektar Gras pro Kuh", "Stall mit trockenem Liegeplatz", "3–4 Tonnen Heu pro Winter", "Viel Wasser", "Salz", "Melkeimer, Strick und Halfter"],
    abschnitte: [
      {
        titel: "Kennzahlen",
        tabelle: {
          kopf: ["Was", "Wert"],
          zeilen: [
            ["Milch nur mit Gras/Heu", "10–15 l am Tag"],
            ["Melkdauer", "rund 10 Monate pro Kalb"],
            ["Fleisch ohne Knochen", "etwa ein Drittel vom Lebendgewicht"],
            ["Heu im Winter", "15–20 kg am Tag"],
            ["Frisches Gras", "60–80 kg am Tag"],
            ["Wasser", "50–100 l am Tag"],
            ["Land pro Kuh", "rund 1 ha, am Berg mehr"],
            ["Tragzeit", "gut 9 Monate"],
          ],
        },
      },
      {
        titel: "Lohnt es sich für dich?",
        text: "Eine Kuh lohnt sich, wenn du genug Land und mehrere Abnehmer für die Milch hast oder käsen kannst. Für eine einzelne Familie sind zwei Ziegen oft die bessere Wahl. Wenn Rind, dann eine robuste Zweinutzungsrasse, die mit Gras und Heu auskommt (Original Braunvieh, Simmentaler, Grauvieh, Hinterwälder), keine Hochleistungskuh. Die braucht Kraftfutter und wird ohne krank. Rinder sind Herdentiere: mindestens zwei, zum Beispiel Kuh und Kalb oder Kuh und Rind. Tu dich mit Nachbarn zusammen, auch wegen des Stiers. Ein angelerntes Rind oder ein Ochse zieht ausserdem Pflug, Wagen und Holz und ersetzt so den Traktor.",
      },
      {
        titel: "Stall, Weide, Winter",
        punkte: [
          "Liegeplatz trocken und weich mit viel Stroh, Laub oder Farn, etwa 4 bis 5 m² pro Kuh, dazu Platz zum Laufen. Eine Kuh liegt den halben Tag.",
          "Kälte bis weit unter null macht Rindern nichts aus. Nässe, Durchzug und Morast schon. Im Sommer brauchen sie Schatten.",
          "Zaun: ein bis zwei Drähte mit Strom auf Hüfthöhe reichen, wenn die Tiere ihn kennen und du den Strom selbst erzeugst (Kapitel «Energie»). Sonst brauchst du feste Stangenzäune, Hecken oder jemanden, der hütet.",
          "Weide in Stücke teilen und weiterziehen, wenn das Gras faustkurz ist.",
          "Winter dauert im Mittelland fünf bis sechs Monate, in den Bergen sieben. Pro Kuh brauchst du 3 bis 4 Tonnen gutes Heu unter Dach. Das ist die Ernte von einem halben bis einem ganzen Hektar Wiese und die grösste Arbeit des Jahres («Heu machen»).",
          "Wasser: Eine Kuh säuft 10 bis 20 l in einem Zug. Im Winter ist Eimertragen harte Arbeit, plane den Stall nah am Brunnen.",
          "Futter langsam wechseln. Im Frühling zuerst Heu, dann stundenweise auf die Weide.",
        ],
      },
      {
        titel: "Kalben und Melken",
        text: "Ohne Kalb keine Milch. Die Kuh wird etwa alle drei Wochen stierig: Sie brüllt, ist unruhig und springt auf andere auf. Gut neun Monate nach dem Decken kommt das Kalb. Vorher schwillt das Euter, die Bänder neben dem Schwanzansatz sinken ein. Normal erscheinen zwei Vorderfüsse, darauf die Nase. Ziehen nur mit den Wehen und nur, wenn es lange nicht vorwärtsgeht. Das Kalb muss in den ersten zwei, drei Stunden Biestmilch trinken. Du kannst teilen: Das Kalb bleibt tagsüber bei der Kuh, nachts trennst du es und melkst am Morgen. Melken heisst zweimal täglich, etwa alle zwölf Stunden, ohne Ausnahme. Euter sauber wischen, die ersten Strahlen in einen dunklen Becher und anschauen, dann zügig leer melken. Zwei Monate vor dem nächsten Kalb hörst du schrittweise auf, die Kuh steht trocken. Griff, Sitzplatz und Trockenstellen zeigt «Melken von Hand», die Geburt und was die Hand bei einer Fehllage tut «Geburt und Klauenpflege».",
      },
      {
        titel: "Kranke Rinder erkennen",
        punkte: [
          "Gesund: käut im Liegen wieder (rund 50 bis 60 Kauschläge pro Bissen), feuchtes Flotzmaul, glänzendes Fell, Kot breiig als Fladen, Ohren warm, Atmung ruhig. Falls du ein Thermometer hast: im After 38 bis 39 Grad, ab 39,5 Grad hat sie Fieber.",
          "Fieber ohne Thermometer: Ohren und Maul fühlen sich heiss an (bei schwerem Verlauf eiskalt), das Tier atmet in Ruhe deutlich schneller als die anderen, zittert, steht mit hängendem Kopf, frisst nicht und käut nicht wieder. Vergleich immer mit einem gesunden Tier daneben.",
          "Krank: käut nicht wieder, steht abseits, Ohren kalt und hängend, trockene Nase, eingesunkene Augen, Milch geht plötzlich zurück.",
          "Euterentzündung: Flocken, Klumpen oder wässrige Milch, ein Viertel ist heiss, hart oder schmerzt. Dieses Viertel alle zwei bis drei Stunden ausmelken, kühlen, Milch wegschütten.",
          "Blähung: linke Flanke hinter den Rippen wölbt sich prall, das Tier atmet schwer. Notfall. Vorne hoch stellen, laufen lassen, Strick oder Holz quer durchs Maul, einen halben Liter Speiseöl langsam und schluckweise eingeben, damit nichts in die Lunge läuft.",
          "Festliegen kurz nach dem Kalben, kalte Ohren, Kopf zur Seite gelegt: Milchfieber, der Kuh fehlt Kalzium im Blut. Retten würde sie Kalzium direkt in die Vene, und das habt ihr kaum. Auf die Brust lagern, warm halten, nur wenig melken und mehrmals am Tag umlagern. Manche stehen wieder auf, viele nicht.",
          "Kalb mit Durchfall: weiter Milch geben, dazwischen lauwarmes Wasser mit einer Prise Salz und etwas Zucker oder Honig.",
          "Ein krankes Rind stellst du trocken und ruhig, mit Wasser und gutem Heu, und holst die erfahrenste Person, die ihr habt. Liegt es fest und leidet ohne Aussicht, erlöst ihr es. Ein Tier, das sich nur verletzt hat (Beinbruch) und sonst gesund und ohne Fieber ist, könnt ihr sofort schlachten und essen.",
        ],
      },
      {
        titel: "Häufige Anfängerfehler",
        punkte: [
          "Heumenge unterschätzt. Im Februar ist der Stock leer, und kein Nachbar hat Heu übrig.",
          "Eine Hochleistungskuh übernommen und ohne Kraftfutter gehalten.",
          "Nasses, junges Kleegras auf leeren Magen: Blähung.",
          "Unregelmässig gemolken. Das Euter entzündet sich und die Milch versiegt.",
          "Dem Tier nicht mit Respekt begegnet. Eine Kuh wiegt 500 bis 700 kg. Ruhig reden, nie von hinten überraschen, immer einen Fluchtweg haben.",
        ],
      },
      {
        titel: "Lagern ohne Strom",
        text: "Eine Kuh gibt täglich mehr Milch, als ihr trinkt: Der Überschuss wird am selben Tag Käse oder Butter. Ein Rind schlachtet man nur bei Kälte und mit vielen Händen, so viel Fleisch verdirbt sonst, bevor es gesalzen ist. Das Wie steht im Kapitel «Tierische Produkte».",
        tabelle: {
          kopf: ["Methode", "So geht es", "Hält etwa"],
          zeilen: [
            ["Milch", "abkochen, im Brunnentrog kalt stellen", "abgekocht unter 5 Grad 3 bis 5 Tage"],
            ["Butter, eingesotten", "als Butterschmalz in dichten Töpfen, kühl und dunkel", "6 bis 12 Monate"],
            ["Hartkäse", "im Keller reifen und pflegen", "viele Monate"],
            ["Fleisch, frisch", "in Vierteln hängend, höchstens 7 Grad", "3 bis 5 Tage, wärmer nur Stunden"],
            ["Fleisch, gepökelt oder getrocknet", "bei 2 bis 5 Grad pökeln, mageres Fleisch trocknen", "Wochen bis Monate"],
          ],
        },
      },
    ],
    achtung: [
      "Mutterkühe mit Kalb und jeder Stier können töten. Nie zwischen Kuh und Kalb gehen, Hunde von der Weide fernhalten, einem Stier nie den Rücken zudrehen, auch wenn er als Kalb zahm war.",
      "Rohmilch kann Krankheiten übertragen (unter anderem Tuberkulose, Brucellose, Listerien, Durchfallkeime). Wenn du die Gesundheit der Kuh nicht sicher kennst, Milch abkochen. Immer abkochen für Kinder, Schwangere, Alte und Kranke.",
      "Milch aus einem entzündeten Viertel, mit Flocken oder Blut, und Milch einer fiebrigen Kuh nicht trinken und nicht verkäsen. Die Biestmilch der ersten Tage gehört dem Kalb.",
      "Runde, kahle, graue Krusten im Fell sind Kälberflechte, ein Hautpilz, der auf Menschen übergeht. Handschuhe, Hände waschen, Kinder fernhalten. Auch Kälberdurchfall steckt Menschen an.",
      "Schwangere Frauen bleiben von Geburten, Nachgeburten und Fehlgeburten weg.",
      "Ein Tier, das festliegt, hohes Fieber hat oder krank gestorben ist, wird nicht gegessen. Knoten und Abszesse in Lunge, Leber oder Lymphknoten beim Schlachten: Fleisch nicht essen.",
    ],
    tipp: "Kühe lieben Gewohnheit. Gleiche Zeit, gleicher Platz, gleiche Reihenfolge, gleiches Lied beim Melken. Du musst nicht schön singen, nur jeden Tag gleich falsch.",
    stichworte: ["Kuh","Kalb","Stier","Ochse","kalben","Kuhmilch","Zugtier","Milchfieber","Blähung","Euter hart"],
  },

  "schweine": {
    kurz: "Kein Tier macht schneller Fleisch und Fett: Aus einem Ferkel werden in einem halben Jahr rund 100 kg. Schweine fressen fast alles, brauchen aber einen Artgenossen, Stroh, Schatten und Erde zum Wühlen.",
    brauchst: ["Zugfreie Hütte mit viel Einstreu", "Auslauf mit starkem Zaun", "Suhle oder Schatten", "Schwerer Trog", "Futter aus Feld und Garten", "Viel Wasser"],
    abschnitte: [
      {
        titel: "Kennzahlen",
        tabelle: {
          kopf: ["Was", "Wert"],
          zeilen: [
            ["Mast", "von 25 auf 100 kg in 5–7 Monaten"],
            ["Ausbeute", "rund 75–80 % mit Speck, Knochen"],
            ["Futter", "3–4 kg Getreidewert pro kg Zuwachs"],
            ["Pro Tag", "2–3 kg Getreide oder Ersatz"],
            ["Wasser", "5–10 l, säugende Sau 20–40 l"],
            ["Liegeplatz", "rund 1 m² pro Mastschwein"],
            ["Tragzeit", "3 Monate, 3 Wochen, 3 Tage"],
            ["Wurf", "8–12 Ferkel, zweimal im Jahr"],
          ],
        },
      },
      {
        titel: "Lohnt es sich für dich?",
        text: "Schweine sind keine Grasfresser. Sie brauchen ähnliche Nahrung wie du, also lohnen sie sich, wenn du Überschüsse hast: Molke vom Käsen, kleine Kartoffeln, Rüben, Fallobst, Getreideabfall, Eicheln. Der einfachste Weg ist, im Frühling zwei Ferkel einzutauschen und sie im Spätherbst zu schlachten, wenn es kalt genug ist, um Fleisch zu verarbeiten. So musst du keine Sau und keinen Eber über den Winter füttern. Immer mindestens zwei, ein einzelnes Schwein verkümmert und frisst schlechter.",
      },
      {
        titel: "Stall und Auslauf",
        punkte: [
          "Eine niedrige, zugfreie Hütte mit trockenem Boden und einem dicken Nest aus Stroh oder trockenem Laub genügt. Schweine wärmen sich gegenseitig und graben sich ein.",
          "Schweine sind sauber. Sie koten in eine Ecke weit weg vom Liegeplatz, wenn sie genug Platz haben.",
          "Zaun: stabil und bodennah. Sie heben Zäune mit dem Rüssel an. Zwei Stromdrähte auf Knöchel- und Kniehöhe halten sie am besten, wenn du den Strom selbst erzeugst (Kapitel «Energie»). Sonst Bretter oder Stangen, unten eingegraben oder mit Steinen beschwert.",
          "Sie pflügen den Boden gründlich um. Nutze das: Schweine auf das abgeerntete Feld oder das künftige Beet, dann weiterziehen.",
          "Schweine können nicht schwitzen. Ab etwa 25 Grad brauchen sie Schatten und eine Schlammsuhle. Der Schlamm schützt auch vor Sonnenbrand, helle Schweine verbrennen rasch.",
          "Im Winter mehr Einstreu und den Eingang mit einem Sack verhängen. Ferkel brauchen es deutlich wärmer als grosse Tiere.",
        ],
      },
      {
        titel: "Futter und Wasser",
        punkte: [
          "Kartoffeln immer gekocht geben, roh werden sie schlecht verwertet. Rund 4 kg gekochte Kartoffeln ersetzen 1 kg Getreide.",
          "Getreide schroten oder über Nacht einweichen. Bohnen und Erbsen kochen.",
          "Eiweiss lässt sie wachsen: Molke, Magermilch, Erbsen, Ackerbohnen. Nur Kartoffeln und Rüben gibt fette, kleine Schweine.",
          "Dazu Gras, Klee, Brennnesseln, Rüben, Kürbis, Fallobst, Eicheln und Kastanien. Was sie selber aus der Erde wühlen, deckt auch ihren Eisenbedarf.",
          "Zweimal täglich füttern, so viel, wie in einer Viertelstunde weg ist.",
          "Wasser muss immer da sein. Schweine ohne Wasser vergiften sich am Salz im eigenen Futter: Sie taumeln und krampfen. Dann Wasser nur in kleinen Portionen geben, nicht auf einmal.",
        ],
      },
      {
        titel: "Nachwuchs",
        text: "Zucht ist die höhere Schule. Eine Sau wird alle drei Wochen rauschig: geschwollene, rote Scham, sie bleibt stehen, wenn du auf ihren Rücken drückst. Nach 115 Tagen baut sie ein Nest aus Stroh, dann kommen die Ferkel innert weniger Stunden. Gib ihr viel Platz, viel Stroh und Ruhe, und bau entlang der Wand eine Stange oder ein Brett auf Knöchelhöhe, hinter das die Ferkel fliehen können, damit die Mutter sie beim Hinlegen nicht erdrückt. Ferkel brauchen Wärme und ab der ersten Woche Erde zum Wühlen. Mit sechs bis acht Wochen kannst du sie absetzen. Eine Sau mit Ferkeln verteidigt sie, geh nie ohne Brett oder Fluchtweg in die Bucht.",
      },
      {
        titel: "Krank erkennen, Fehler vermeiden",
        punkte: [
          "Gesund: kommt gierig zum Trog, Ringelschwanz, glatte Haut, liegt entspannt auf der Seite, Ohren warm, Atmung ruhig. Falls du ein Thermometer hast: im After 38,5 bis 39,5 Grad.",
          "Fieber ohne Thermometer: Ohren und Haut fühlen sich heiss an, das Schwein atmet in Ruhe schnell und flach, zittert, vergräbt sich und kommt nicht zum Trog. Vergleich mit dem gesunden Tier daneben.",
          "Krank: bleibt beim Füttern liegen, Schwanz hängt gerade, verkriecht sich im Stroh, hustet, Durchfall, Haut blau oder rot gefleckt.",
          "Rote, erhabene, eckige Flecken auf der Haut mit hohem Fieber sind Rotlauf.",
          "Ein krankes Schwein trennst du sofort von den anderen, mit eigenem Trog und Wasser, und versorgst es zuletzt. Wird es nicht besser oder leidet es, erlöst du es («Schaf, Ziege und Schwein schlachten»). Ein Tier mit Fieber wird nicht gegessen.",
          "Fehler: ein Schwein allein, keine Suhle im Sommer, nasses Lager, zu schwacher Zaun.",
          "Fehler: Trog leer und Wasser vergessen, oder zu fett gemästet. Ab etwa 110 kg setzt ein Schwein fast nur noch Speck an.",
          "Fehler: Eber ungeschnitten gemästet. Das Fleisch geschlechtsreifer Eber kann beim Braten stark stinken. Weibliche Ferkel nehmen oder Eber vor dem fünften Monat schlachten.",
        ],
      },
      {
        titel: "Lagern ohne Strom",
        text: "Das Schwein wird im Spätherbst oder Winter geschlachtet, weil Pökeln Kälte braucht (2 bis 5 Grad, höchstens 7). Alles vom Schwein vor dem Essen durchgaren, auch Gepökeltes und Geräuchertes. Das Wie steht im Kapitel «Tierische Produkte».",
        tabelle: {
          kopf: ["Methode", "So geht es", "Hält etwa"],
          zeilen: [
            ["Fleisch, frisch", "hängend, luftig, höchstens 7 Grad", "3 bis 5 Tage, wärmer nur Stunden"],
            ["Hackfleisch, Bratwurst, Innereien", "nicht lagern, gleich durchgaren", "am Schlachttag, kalt 1 bis 2 Tage"],
            ["Speck, gepökelt und geräuchert", "frei hängend, kühl, luftig", "3 bis 6 Monate"],
            ["Rohschinken", "gepökelt, getrocknet, frei hängend", "6 bis 12 Monate"],
            ["Schmalz", "ausgelassen, in dichten Töpfen, kühl und dunkel", "6 bis 12 Monate"],
          ],
        },
      },
    ],
    achtung: [
      "Schweinefleisch immer ganz durchgaren, bis innen nichts mehr rosa ist. So tötest du Trichinen und Bandwurmfinnen, kleine Würmer im Muskel, die du nicht siehst. Bei Wildschwein gilt das doppelt. Pökeln, Räuchern und Trocknen töten sie nicht sicher.",
      "Küchen- und Speisereste mit Fleisch nie an Schweine füttern. So verbreiten sich Schweinepest und Maul- und Klauenseuche von Hof zu Hof.",
      "Kontakt zu Wildschweinen verhindern (doppelter Zaun). Sie bringen die Afrikanische Schweinepest. Sterben Schweine plötzlich mit hohem Fieber und blauroten Ohren und Bäuchen: nichts davon essen oder verfüttern, Kadaver tief vergraben oder verbrennen. Stall, Stiefel und Geräte reinigen, keine Tiere, kein Fleisch und kein Futter weitergeben und die Nachbarhöfe warnen, damit die Seuche bei dir endet.",
      "Rotlauf geht über kleine Wunden an den Händen auf den Menschen. Kranke Tiere und ihr Fleisch nur mit Handschuhen anfassen. Ein Tier mit Fieber wird nicht geschlachtet.",
      "Grosse Schweine beissen kräftig. Kinder gehen nicht allein in den Auslauf, und wer stürzt, steht sofort wieder auf.",
    ],
    tipp: "Ein Schwein treibt man nicht, man lenkt es: ein Brett in der Hand als wandernde Wand und ein Eimer vor der Nase. Wer am Schwanz zieht, lernt nur, wie laut 100 kg schreien können.",
    stichworte: ["Schwein","Sau","Ferkel","Eber","Speck","Schmalz","Mast","Fett","Resteverwerter","Suhle"],
  },

  "kaninchen": {
    kurz: "Fleisch auf kleinstem Raum, leise und fast nur mit Gras, Heu und Ästen zu füttern. Eine Häsin bringt im Jahr 20 und mehr Junge. Sie brauchen Schutz vor Hitze, Nässe und Raubtieren.",
    brauchst: ["Stall oder Gehege mit Rückzug", "Engmaschiges Gitter", "Heu", "Grünfutter und Äste", "Tränke", "Einstreu (Stroh, Laub, Altheu)"],
    abschnitte: [
      {
        titel: "Kennzahlen",
        tabelle: {
          kopf: ["Was", "Wert"],
          zeilen: [
            ["Würfe pro Häsin", "3–4 im Jahr ohne Raubbau"],
            ["Junge pro Wurf", "5–8"],
            ["Schlachtreif", "mit 3–5 Monaten, 2,5–3 kg"],
            ["Fleisch pro Tier", "gut die Hälfte, 1,3–1,6 kg"],
            ["Heu", "immer satt, rund 100–150 g am Tag"],
            ["Wasser", "2–5 dl, säugend über 1 l"],
            ["Tragzeit", "31 Tage"],
            ["Absetzen", "mit 6–8 Wochen"],
          ],
        },
      },
      {
        titel: "Stall und Gehege",
        punkte: [
          "Kaninchen sind gesellig. Jungtiere immer in Gruppen, Häsinnen vertragen sich meist, wenn sie zusammen aufwachsen. Zwei erwachsene unkastrierte Böcke kämpfen bis aufs Blut und brauchen getrennte Abteile mit Sicht- und Riechkontakt.",
          "Jedes Tier muss sich aufrichten, ein paar Sprünge machen und sich verstecken können. Dazu ein erhöhtes Brett zum Draufsitzen und Äste zum Nagen.",
          "Boden trocken mit Stroh, trockenem Laub oder Altheu. Urin zieht nach unten, nasse Einstreu gibt wunde Läufe. Zweimal pro Woche misten.",
          "Im Freigehege: Gitter 50 cm eingraben oder Platten am Rand, sonst graben sie sich hinaus und der Fuchs sich hinein. Oben abdecken gegen Greifvögel und Marder.",
          "Hitze ist gefährlicher als Kälte. Ab etwa 25 Grad brauchen sie Schatten und Durchzug, über 30 Grad können sie am Hitzschlag sterben. Stall nie in die pralle Sonne stellen.",
          "Frost ertragen sie gut, wenn der Stall trocken, windgeschützt und voll Einstreu ist.",
        ],
      },
      {
        titel: "Futter und Wasser",
        punkte: [
          "Heu ist das Grundfutter und muss immer da sein. Es hält Darm und Zähne gesund, die Zähne wachsen ein Leben lang. Für ein Zuchttier brauchst du 40 bis 50 kg im Jahr, das wächst auf einem Stück von 10 mal 10 Metern («Heu machen»).",
          "Dazu Gras, Löwenzahn, Klee in kleinen Mengen, Rüebli samt Kraut, Runkeln, Topinambur, Gemüseabfälle und Äste von Hasel, Weide und Obstbäumen.",
          "Neues Grünfutter langsam über eine Woche steigern, besonders im Frühling. Der Darm muss sich umstellen, sonst gibt es Blähungen und Durchfall, und daran sterben Kaninchen schnell.",
          "Gras frisch und locker geben. Auf einem Haufen erwärmtes, gärendes oder gefrorenes Grünfutter nicht verfüttern. Kurz geschnittenes Gras auf einem Haufen wird innert Stunden warm und gärt: locker ausbreiten oder gleich verfüttern.",
          "Säugende Häsinnen und Jungtiere wachsen besser mit einer Handvoll Hafer oder Gerste am Tag.",
          "Wasser brauchen sie immer, auch bei Grünfutter. Im Winter zweimal täglich, weil es gefriert.",
          "Kaninchen fressen einen Teil ihres weichen Kots direkt vom After. Das ist normal und nötig, so nutzen sie ihr Futter zweimal.",
        ],
      },
      {
        titel: "Nachwuchs",
        text: "Die Häsin kommt zum Bock in sein Abteil, nie umgekehrt, sonst verteidigt sie ihr Revier. Nach dem Decken fällt der Bock zur Seite, dann nimmst du sie wieder heraus. 31 Tage später wirft sie. Ein paar Tage vorher trägt sie Heu zusammen und rupft sich Bauchwolle für das Nest aus. Gib ihr dafür eine ruhige, dunkle Ecke oder eine Kiste und viel Stroh oder Heu. Die Jungen kommen nackt und blind zur Welt. Die Mutter säugt nur ein- bis zweimal am Tag kurz, sie sitzt nicht bei ihnen, und das ist richtig so. Schau am ersten Tag einmal kurz ins Nest und nimm tote Junge heraus, dann lass sie in Ruhe. Mit drei Wochen kommen sie heraus und beginnen zu fressen. Absetzen mit sechs bis acht Wochen, Böcke und Häsinnen spätestens mit zehn bis zwölf Wochen trennen. Der Häsin zwischen den Würfen Pause gönnen, sie kann am Tag der Geburt wieder trächtig werden.",
      },
      {
        titel: "Kranke Kaninchen erkennen",
        punkte: [
          "Gesund: wach, neugierig, frisst sofort, trockene Nase, sauberer Hintern, feste runde Kotkugeln.",
          "Krank: sitzt gekrümmt in der Ecke, frisst nicht, knirscht mit den Zähnen, aufgeblähter harter Bauch, verschmierter Hintern, Niesen mit eitriger Nase.",
          "Ein Kaninchen, das einen halben Tag nichts frisst, ist ein Notfall. Der Darm steht schnell still. Warm halten, Heu und Kräuter anbieten, Wasser einflössen, Bauch sanft massieren.",
          "Durchfall bei Jungtieren kurz nach dem Absetzen ist meist Kokzidiose, ein Darmparasit. Vorbeugen: trockener, sauberer Stall, Futter in die Raufe statt auf den Boden, nicht zu viele Tiere.",
          "Geschwollene, verklebte Augenlider und Knoten an Ohren und Nase: Myxomatose, von Mücken und Flöhen übertragen, fast immer tödlich. Tier erlösen.",
          "Plötzlich tot ohne Zeichen, manchmal Blut an der Nase: oft die Chinaseuche (RHD), sehr ansteckend. Tote Tiere verbrennen oder tief vergraben, Stall ausbrühen, Hände waschen, keine Kaninchen tauschen und die Nachbarn warnen.",
        ],
      },
      {
        titel: "Häufige Anfängerfehler",
        punkte: [
          "Stall in der Sonne oder im Durchzug.",
          "Im Frühling auf einmal einen Arm voll frisches Gras gegeben.",
          "Kein Heu, nur Brot, Körner und Rüstabfälle.",
          "Böcke zu spät getrennt, plötzlich sind alle Häsinnen trächtig.",
          "Tier an den Ohren hochgehoben. Richtig: eine Hand ins Nackenfell, die andere unter den Hintern. Ein Kaninchen, das strampelt, kann sich das Rückgrat brechen.",
          "Krallen vergessen. Auf weichem Boden wachsen sie zu lang.",
        ],
      },
      {
        titel: "Lagern ohne Strom",
        text: "Ein Kaninchen ist eine Mahlzeit für eine Familie: Schlachte eines nach dem anderen, dann brauchst du gar kein Lager. Geschlachtet verdirbt es so schnell wie Geflügel.",
        tabelle: {
          kopf: ["Methode", "So geht es", "Hält etwa"],
          zeilen: [
            ["Lebend im Stall", "erst am Tag vor dem Essen schlachten", "bis du es brauchst"],
            ["Fleisch, frisch", "abgetrocknet, zugedeckt, höchstens 4 Grad", "1 bis 2 Tage, wärmer nur Stunden"],
            ["Durchgegart, als Eintopf", "zugedeckt kühl, morgens und abends aufkochen", "2 bis 3 Tage"],
            ["Leber, Herz, Nieren", "am Schlachttag durchgaren", "Stunden"],
          ],
        },
      },
    ],
    achtung: [
      "Kaninchenfleisch ist sehr mager. Wer wochenlang fast nur davon lebt, wird krank: Übelkeit, Durchfall, Schwäche, dem Körper fehlen Fett und Kohlenhydrate. Immer mit Fett, Kartoffeln, Getreide oder Gemüse essen.",
      "Tiere, die krank waren oder tot im Stall lagen, nicht essen. Beim Schlachten Leber ansehen: viele weisse Punkte oder Knoten in Leber oder Milz heisst Tier nicht essen, nicht an Hunde verfüttern, Hände waschen.",
      "Hasenpest (Tularämie) kommt vor allem bei Feldhasen und Wildnagern vor und geht über Hautkontakt und Zecken auf Menschen über. Tot gefundene oder auffällig zahme Wildhasen nie anfassen und Hauskaninchen von Wildtieren fernhalten.",
      "Kahle, schuppige runde Stellen im Fell sind oft Hautpilz, der auch Menschen befällt. Handschuhe und Hände waschen.",
      "Giftig für Kaninchen: Eibe, Thuja, Kirschlorbeer, Goldregen, Herbstzeitlose, Maiglöckchen, rohe Bohnen, Kartoffelkraut.",
    ],
    tipp: "Schreib mit Kreide ans Abteil, wann die Häsin beim Bock war. Du meinst, du behältst das Datum im Kopf. Nach 31 Tagen weiss es nur noch die Häsin.",
    stichworte: ["Hase","Chüngel","Karnickel","Stallhase","Häsin","Rammler","Fleisch auf wenig Platz","frisst nicht","Durchfall"],
  },

  "bienen": {
    kurz: "Bienen liefern Honig, Wachs und bestäuben deine Obstbäume. Ein Volk gibt in guten Jahren 10 bis 20 kg Honig, in schlechten nichts. Ohne Kampf gegen die Varroamilbe überlebt es kaum drei Jahre.",
    brauchst: ["Bienenkasten mit Rahmen", "Schleier und Handschuhe", "Rauchgerät (Smoker)", "Stockmeissel oder altes Messer", "Leere Kästen für Ableger und Schwärme"],
    abschnitte: [
      {
        titel: "Kennzahlen",
        tabelle: {
          kopf: ["Was", "Wert"],
          zeilen: [
            ["Honig pro Volk", "0–30 kg, im Schnitt 10–20 kg"],
            ["Volksstärke", "Sommer 30 000–50 000, Winter rund 10 000"],
            ["Wintervorrat", "15–20 kg Futter im Stock"],
            ["Schwarmzeit", "Ende April bis Juni"],
            ["Arbeiterin", "21 Tage vom Ei bis zum Schlupf"],
            ["Königin", "16 Tage, lebt 3–5 Jahre"],
            ["Flugradius", "meist 1–3 km"],
          ],
        },
      },
      {
        titel: "Standort und Kasten",
        punkte: [
          "Trocken, windgeschützt, Morgensonne, Flugloch nach Südosten. Keine Senke, in der sich kalte Luft und Nebel sammeln.",
          "Kasten 30 bis 50 cm über dem Boden und leicht nach vorn geneigt, damit Regenwasser hinausläuft.",
          "Das Flugloch soll nicht auf einen Weg oder zum Nachbarn zeigen. Eine Hecke oder Wand zwei Meter davor zwingt die Bienen, hoch wegzufliegen.",
          "Wasser in der Nähe: eine flache Schale mit Moos oder Steinen, damit sie nicht ertrinken.",
          "Beginne mit zwei oder drei Völkern. Dann kannst du vergleichen und einem schwachen oder weisellosen Volk (ohne Königin) mit einer Brutwabe aus dem anderen helfen.",
          "Woher die Bienen kommen: Gibt es in der Gegend noch jemanden, der Bienen hält, tausch einen Ableger oder Schwarm ein und schau ihm eine Saison lang zu. Sonst such verlassene Bienenstände ab, in denen noch ein Volk fliegt, und fang im Mai und Juni Schwärme (siehe unten beim Vermehren). Ein leerer Kasten mit alten Waben an einem sonnigen Waldrand lockt Schwärme an.",
        ],
      },
      {
        titel: "Das Bienenjahr",
        punkte: [
          "Februar bis März: erster Reinigungsflug an warmen Tagen. Nur von aussen beobachten und Kasten anheben. Ist er leicht, Honigwaben vom selben Stand geben.",
          "April bis Mai: Volk wächst rasch. Raum geben (Honigraum aufsetzen), wenn die Kirschen blühen und alle Waben besetzt sind.",
          "Mai bis Juni: Schwarmzeit. Alle sieben bis neun Tage auf Schwarmzellen kontrollieren: fingerdicke, nach unten hängende Zapfen am Wabenrand. Dann Ableger bilden, sonst fliegt das halbe Volk mit der alten Königin davon.",
          "Juni bis Juli: Honig ernten. Nur Waben, die mindestens zu zwei Dritteln verdeckelt sind. Spritzt beim ruckartigen Schütteln Nektar heraus, ist der Honig zu nass und gärt später.",
          "Ende Juli bis August: nach der letzten Ernte sofort gegen die Varroa vorgehen (siehe «Krankheiten und Anfängerfehler») und den Wintervorrat sichern. Jetzt entstehen die Winterbienen.",
          "September: falls du noch Ameisensäure hast, zweite Varroa-Behandlung, spätestens Mitte Monat beginnen. Schwache Völker vereinigen. Vorrat prüfen, Flugloch verkleinern und Mäusegitter anbringen.",
          "November bis Dezember: in der brutfreien Zeit Winterbehandlung mit Oxalsäure, falls du noch welche hast. Danach in Ruhe lassen.",
        ],
      },
      {
        titel: "Honig gewinnen ohne Schleuder",
        schritte: [
          "Nimm an einem warmen Tag um die Mittagszeit nur verdeckelte Honigwaben ohne Brut. Wenig Rauch geben, Bienen mit einer Feder oder einem Grasbüschel abwischen, Waben sofort in eine dichte Kiste mit Deckel.",
          "Arbeite in einem Raum, in den keine Biene kommt: Fenster und Türen zu. Riechen sie Honig, plündern sie alles und stechen.",
          "Schneid die Wabe mit dem Messer aus dem Rahmen. Lass oben einen fingerbreiten Streifen Wachs stehen, daran bauen die Bienen neu an.",
          "Zerdrück die Waben in einem Topf gründlich mit sauberen Händen oder einem Holzstampfer, bis ein grober Brei entsteht.",
          "Spann ein sauberes, grobes Tuch über einen Eimer oder Topf, bind es am Rand fest und lass es in der Mitte durchhängen. Schütt den Brei hinein.",
          "Lass ihn ein bis zwei Tage abtropfen, zugedeckt, in einem warmen Raum: so warm, dass du im Hemd schwitzt. Kalter Honig fliesst kaum.",
          "Dreh das Tuch am Schluss zusammen und press den Rest heraus.",
          "Lass den Honig zwei, drei Tage stehen und schöpf Schaum und Wachskrümel oben ab. Dann in trockene, dichte Gläser oder Töpfe füllen. Löffel und Gefässe müssen ganz trocken sein, Wasser lässt Honig gären.",
        ],
      },
      {
        titel: "Wachs gewinnen",
        schritte: [
          "Gib die ausgepressten Wabenreste und alte Waben in einen Topf, den du nur noch dafür brauchst, und füll ihn zur Hälfte mit Wasser. Regenwasser gibt schöneres Wachs.",
          "Erhitz langsam, bis alles geschmolzen ist. Nicht sprudelnd kochen, der Topf schäumt sonst über.",
          "Giess alles durch ein grobes Tuch in einen Eimer, in dem schon eine Handbreit heisses Wasser steht. Drück das Tuch mit zwei Hölzern aus, nicht mit den Händen.",
          "Stell den Eimer zugedeckt weg und lass ihn über Nacht langsam abkühlen. Das Wachs schwimmt oben und wird zu einer festen Scheibe.",
          "Heb die Scheibe ab und schab den braunen Schmutz von der Unterseite. Für sauberes Wachs alles noch einmal wiederholen.",
          "Das süsse Wasser vom Auswaschen der Tücher trinkst du gleich oder vergärst es. Stell es nie offen vor die Bienen.",
        ],
      },
      {
        titel: "Füttern und Überwintern",
        punkte: [
          "Ein Volk braucht 15 bis 20 kg Vorrat für den Winter. Ohne Zucker, und das ist jetzt der Normalfall, lässt du ihnen den eigenen Honig und erntest nur den Überschuss im Frühsommer.",
          "Falls du noch Zucker hast: Zuckerwasser zum Auffüttern, 3 Teile Zucker auf 2 Teile Wasser, im August bis Mitte September geben, abends, damit keine Räuberei entsteht. Später im Jahr können sie es nicht mehr verarbeiten.",
          "Dunkler Waldhonig, der in der Wabe hart wie Zement wird, taugt nicht als Winterfutter. Die Bienen bekommen davon Durchfall und können ihn nicht lösen. Solche Waben vor dem Winter entnehmen.",
          "Bienen heizen nicht den Kasten, nur ihre Traube. Im Winter brauchen sie Ruhe, Trockenheit und ein offenes Flugloch für Luft. Erschütterungen kosten Futter. Schnee auf dem Kasten schadet nicht.",
        ],
      },
      {
        titel: "Vermehren",
        text: "Bienen vermehren sich durch Schwärmen. Du lenkst das mit Ablegern: Im Mai nimmst du aus einem starken Volk zwei bis drei Waben mit Brut und ansitzenden Bienen, darunter ganz junge Brut mit Eiern, dazu eine Futterwabe, und setzt sie in einen neuen Kasten mit kleinem Flugloch. Am besten stellst du ihn ein paar Kilometer entfernt auf, sonst fliegen die Flugbienen zurück. Die Bienen ziehen sich aus den Eiern selber eine Königin. Nach etwa vier Wochen solltest du frische Eier sehen, kleine weisse Stifte am Zellenboden. Vorher nicht stören. Einen Schwarm, der als Traube an einem Ast hängt, kannst du in eine Kiste schlagen, im Schatten stehen lassen und abends in einen Kasten einlaufen lassen.",
      },
      {
        titel: "Krankheiten und Anfängerfehler",
        punkte: [
          "Gesundes Volk: reger Flug mit Pollenhöschen an den Beinen, geschlossene Brutflächen mit gewölbten, trockenen Deckeln, ruhiges Summen.",
          "Varroa: stecknadelkopfgrosse rotbraune Milbe auf Bienen und in der Brut. Zeichen für starken Befall sind Bienen mit verkrüppelten Flügeln, die vor dem Kasten krabbeln. Die Milbe vermehrt sich nur in verdeckelter Brut, und dort packst du sie.",
          "Varroa ohne Säure: Im Frühling und Frühsommer verdeckelte Drohnenbrut ausschneiden, dort sitzen die meisten Milben. Nach der Ernte eine Brutpause schaffen: alle verdeckelten Brutwaben entnehmen und einschmelzen, oder die Königin rund drei Wochen in einen kleinen Käfig im Volk sperren. Jedes Jahr Ableger bilden und Schwärme fangen, denn junge Völker tragen weniger Milben. Schwache Völker im Herbst vereinigen. Das bremst die Milbe, besiegt sie aber nicht: Rechne mit Verlusten und zieh mehr Völker nach, als du verlierst.",
          "Falls du noch Ameisensäure und Oxalsäure hast: im Sommer nach der Ernte und noch einmal im September mit Ameisensäure behandeln, im Winter ohne Brut mit Oxalsäure.",
          "Faulbrut: lückenhafte Brut, eingesunkene, löchrige, dunkle Zelldeckel, fauliger oder saurer Geruch. Streichholz in eine verdächtige Zelle stecken und langsam herausziehen. Zieht die braune Masse einen Faden, ist es die Amerikanische Faulbrut.",
          "Faulbrut heilt nicht von selbst und wandert von Stand zu Stand. Das befallene Volk am Abend, wenn alle Bienen daheim sind, abtöten und samt Waben verbrennen. Kasten und Werkzeug mit der Flamme abbrennen, bis das Holz braun wird, Hände waschen. Kein Volk, keine Wabe und kein Honig von diesem Stand geht an andere Bienen, und die Imker im Umkreis müssen es von dir erfahren, weil es ihnen sonst niemand sagt. Für Menschen ist der Honig unschädlich.",
          "Fehler: die Varroa ein Jahr aus den Augen lassen, zu viel Honig nehmen.",
          "Fehler: bei Trachtlücke Waben oder Futter offen stehen lassen. Dann rauben starke Völker die schwachen aus.",
          "Fehler: bei Gewitterluft, Kälte oder am Abend hastig arbeiten. Ruhig, mit wenig Rauch, um die Mittagszeit an einem warmen Tag.",
        ],
      },
      {
        titel: "Lagern ohne Strom",
        text: "Reifer Honig hält ohne jede Kühlung, solange kein Wasser dazukommt. Er zieht Feuchtigkeit aus der Luft: Schäumt er oder riecht er sauer oder nach Alkohol, gärt er. Dass Honig fest und körnig wird, ist normal und kein Schaden.",
        tabelle: {
          kopf: ["Methode", "So geht es", "Hält etwa"],
          zeilen: [
            ["Honig", "reif geerntet, in dichtem Glas oder Topf, trocken, dunkel, eher kühl", "Jahre"],
            ["Wabenhonig", "verdeckelte Wabe in dichter Dose, trocken, sicher vor Ameisen und Mäusen", "viele Monate (Erfahrungswert)"],
            ["Fest gewordener Honig", "im warmen Wasserbad sanft erwärmen, nicht kochen", "wird wieder flüssig"],
            ["Wachs", "einschmelzen, durch ein Tuch giessen, als Block trocken lagern", "unbegrenzt"],
            ["Leere Waben", "kühl, luftig und hell lagern, sonst fressen Wachsmotten sie", "bis zum nächsten Jahr, oft ansehen"],
          ],
        },
      },
    ],
    achtung: [
      "Wachs brennt wie Öl. Schmilz es immer mit Wasser im Topf, nie trocken über der Flamme, und bleib dabei. Brennt Wachs im Topf: Deckel drauf und vom Feuer ziehen. Nie Wasser hineingiessen, es spritzt als Stichflamme heraus.",
      "Bienenstiche können einen allergischen Schock auslösen, auch bei Menschen, die früher nie reagiert haben. Zeichen: Ausschlag am ganzen Körper, Schwellung im Gesicht oder Hals, Atemnot, Schwindel, Kollaps. Sofort hinlegen, Beine hoch, bei Atemnot sitzend. Wer eine Notfallspritze hat, setzt sie jetzt. Mehr dazu im Kapitel «Medizin». Stiche im Mund oder Rachen und sehr viele Stiche auf einmal sind ebenfalls Notfälle.",
      "Stachel sofort mit dem Fingernagel wegkratzen, nicht quetschen. Danach kühlen.",
      "Kein Honig für Kinder unter einem Jahr. Er kann Keime enthalten, die bei Säuglingen eine lebensgefährliche Lähmung auslösen (Säuglingsbotulismus). Kochen macht ihn nicht sicher.",
      "Ameisensäure und Oxalsäure, falls du noch welche hast, verätzen Haut, Augen und Lunge. Nur im Freien, mit Handschuhen und Brille, mit dem Rücken zum Wind, Wasser zum Spülen bereit. Nie behandeln, solange Honigwaben für die Ernte im Volk sind. Menge und Dauer hängen von Mittel, Kastengrösse und Temperatur ab: Halt dich an die Packungsbeilage. Fehlt sie, frag jemanden, der schon damit gearbeitet hat, und rate nicht.",
      "Nie fremden Honig oder fremde Waben an Bienen füttern. Darin können Faulbrutsporen stecken. Befallene Waben und Kästen nicht weitergeben. Bei Verdacht nichts mehr vom Stand wegbringen.",
    ],
    tipp: "Die meisten Stiche holst du dir, wenn du es eilig hast. Bienen merken Hektik schneller als jede Schwiegermutter. Atme durch, puste nie in den Kasten und arbeite, als hättest du den ganzen Tag Zeit.",
    stichworte: ["Honig","Imker","Wachs","Bienenvolk","Schwarm fangen","Honig schleudern","Kerzen","Varroa","Süsses","Zucker Ersatz"],
  },

  "heu-machen": {
    kurz: "Heu ist getrocknetes Gras und das Winterfutter für Schaf, Ziege, Kuh und Kaninchen. Du mähst vor drei trockenen Tagen, wendest, bis es raschelt, und lagerst es locker unter Dach.",
    brauchst: ["Sense und Wetzstein", "Hammer und Eisenklotz zum Dengeln", "Holzrechen und Gabel", "Grosses Tuch oder Blache zum Tragen", "Pfähle und Stangen für Gestelle", "Trockener Platz unter Dach"],
    abschnitte: [
      {
        titel: "Wie viel Heu, wie viel Wiese",
        text: "Eine Are ist ein Stück Wiese von 10 mal 10 Metern, das sind etwa 13 normale Schritte im Quadrat. Sie gibt im Jahr 20 bis 30 kg Heu auf einer mageren Bergwiese und 50 bis 70 kg auf einer guten Talwiese mit zwei Schnitten. Die Tabelle rechnet mit 40 kg. Zum Schätzen im Stall: Ein Würfel gesetztes Heu, so lang, breit und hoch wie ein grosser Schritt, wiegt rund 70 kg. Mit der Sense schaffst du als Anfänger an einem Morgen 3 bis 5 Aren, mit Übung das Mehrfache (Erfahrungswerte). Für zwei Ziegen und ein Schaf sind das acht bis zehn Mähmorgen, verteilt auf zwei Schnitte.",
        tabelle: {
          kopf: ["Tier", "Heu pro Winter", "Wiese dafür"],
          zeilen: [
            ["Schaf", "300–400 kg", "8–10 Aren"],
            ["Ziege", "350–500 kg", "9–13 Aren"],
            ["Kuh", "3–4 Tonnen", "75–100 Aren"],
            ["Kaninchen", "40–50 kg im Jahr", "1 Are"],
          ],
        },
      },
      {
        titel: "Wann mähen",
        punkte: [
          "Erster Schnitt: wenn die Gräser ihre Rispen und Ähren herausschieben und zu blühen beginnen. Im Mittelland ist das Ende Mai bis Mitte Juni, etwa wenn der Holunder blüht, auf 1200 m Ende Juni bis Juli.",
          "Zu spät gemäht (Halme gelb und hart, Samen fallen aus) gibt viel Masse, aber wenig Nährwert. Die Tiere werden davon satt und trotzdem mager.",
          "Zweiter Schnitt (Emd): sechs bis acht Wochen später. Er ist feiner und nahrhafter. Heb ihn für Milchtiere, Trächtige und Junge auf.",
          "Du brauchst drei trockene, sonnige Tage am Stück. Wie du das Wetter einschätzt, steht unter «Wolkenformen lesen».",
          "Mäh frühmorgens im Tau. Nasses Gras schneidet sich leichter, und die Sonne hat danach den ganzen Tag zum Trocknen.",
          "Vor dem Mähen die Wiese abgehen: Steine, Äste und Maulwurfshügel weg, Giftpflanzen ausreissen (siehe Achtung).",
        ],
      },
      {
        titel: "Die Sense einstellen und führen",
        schritte: [
          "Sensen hängen in fast jeder alten Scheune. Prüf, dass das Blatt fest am Stiel sitzt und nicht wackelt. Stell sie neben dich: Liegt das Blatt flach am Boden, soll der untere Griff auf Hüfthöhe sein, der obere eine Unterarmlänge darüber.",
          "Stell dich aufrecht hin, Füsse schulterbreit, Knie locker. Die rechte Hand fasst den unteren Griff, die linke den oberen. Der Rücken bleibt gerade.",
          "Leg das Blatt rechts von dir flach auf den Boden. Der stumpfe Rücken des Blatts schleift während des ganzen Schwungs am Boden, die Schneide steht nur einen Fingerbreit höher. Die Spitze leicht anheben, sonst sticht sie ein.",
          "Dreh den Oberkörper von rechts nach links und zieh das Blatt in einem Halbkreis um dich herum. Die Kraft kommt aus Hüfte und Beinen, die Arme führen nur.",
          "Das Blatt schneidet ziehend wie ein Messer durchs Brot, nicht hackend. Wenn du haust, legt sich das Gras nur um.",
          "Nimm pro Schwung nur eine Handbreit neues Gras. Geh mit jedem Schwung einen kleinen Schritt vor.",
          "Das Gras bleibt links als Reihe liegen (Mahd). Zurück nach rechts gleitet das Blatt ohne Kraft am Boden.",
          "Wetz, sobald das Gras sich biegt statt fällt. Das ist alle paar Minuten.",
        ],
      },
      {
        titel: "Wetzen und Dengeln",
        punkte: [
          "Wetzen: Stell das Stielende auf den Boden, so dass das Blatt vor deiner Brust steht. Wisch es mit einem Grasbüschel ab. Die linke Hand hält das Blatt am Rücken, alle Finger hinter dem Rücken.",
          "Zieh den nassen Wetzstein fast flach anliegend vom breiten Ende zur Spitze, abwechselnd auf der Ober- und der Unterseite, zehn bis zwanzig Züge. Der Stein gleitet der Schneide entlang von dir weg.",
          "Der Stein muss nass sein. Trag ihn in einer Büchse oder einem Kuhhorn mit Wasser am Gürtel. Ohne Wetzstein geht ein länglicher, feiner Sandstein aus dem Bach (Erfahrungswert).",
          "Dengeln: Hilft Wetzen nicht mehr, meist nach einem Tag Mähen, wird die Schneide kalt dünn gehämmert. Leg sie auf ein glattes Eisen, das fest in einem Holzklotz steckt (Dengelstock, zur Not der Kopf eines grossen Hammers oder ein Axtnacken).",
          "Schlag mit dem Hammer leicht und dicht an dicht einen Streifen so breit wie ein Strohhalm entlang der Schneide dünn, vom breiten Ende zur Spitze, in zwei bis drei Durchgängen. Die Schneide soll gerade bleiben, ohne Wellen und Risse. Danach wetzen.",
          "Ohne Sense: Mit der Sichel fasst du mit der linken Hand ein Büschel und ziehst die Sichel dicht am Boden zu dir. Das reicht für Kaninchen, für grössere Tiere ist es sehr mühsam.",
        ],
      },
      {
        titel: "Vom Gras zum Heu",
        schritte: [
          "Tag 1, früh: mähen. Sobald der Tau weg ist, schüttelst du die Mahden mit der Gabel oder den Händen auseinander (zetten), bis das Gras locker und dünn liegt wie ein Teppich.",
          "Über Mittag und am Nachmittag wenden: mit Rechen oder Gabel umdrehen, das Feuchte nach oben.",
          "Gegen Abend, bevor der Tau fällt, zu Reihen (Schwaden) oder kniehohen Haufen zusammenrechen. So wird nachts nur die Aussenseite feucht.",
          "Tag 2: Wenn der Boden abgetrocknet ist, die Schwaden wieder ausbreiten, zwei- bis dreimal wenden, am Abend wieder schwaden.",
          "Tag 3, bei grosser Hitze schon Tag 2: ausbreiten, über Mittag liegen lassen, Griffprobe machen.",
          "Ist es trocken, bringst du es am Nachmittag ein, vor dem Abendtau. Rech es auf ein grosses Tuch, knote die Ecken übers Kreuz und trag das Bündel auf dem Rücken. Für weite Wege siehe «Tragen, Schlitten und Karren».",
        ],
      },
      {
        titel: "Griffprobe: trocken genug?",
        punkte: [
          "Dreh ein Büschel wie ein Seil zusammen. Trockene Halme knistern und brechen. Feuchte lassen sich winden und bleiben zäh.",
          "Die Knoten der Halme (die dicken Stellen) trocknen zuletzt. Quetsch einige mit dem Fingernagel: Es darf kein Saft kommen.",
          "Fertiges Heu raschelt, riecht würzig und fühlt sich in der Hand warm und trocken an. Kühle, klamme Stellen sind noch nass.",
          "Im Zweifel einen Tag länger liegen lassen oder auf Gestelle hängen. Zu feucht eingebrachtes Heu schimmelt oder brennt.",
        ],
      },
      {
        titel: "Bei unsicherem Wetter: Gestelle",
        text: "Droht Regen, bevor das Heu trocken ist, hängst du das angewelkte Gras (mindestens einen halben Tag an der Sonne) auf Gestelle. Dort trocknet es im Wind auch bei Schauern fertig, in ein bis zwei Wochen. Rechne mit etwa drei Gestellen pro Are (Erfahrungswert).",
        punkte: [
          "Heinze: ein Pfahl, so hoch wie du mit ausgestrecktem Arm, armdick, zwei Handbreit tief eingeschlagen. Drei Querstäbe übers Kreuz durchgesteckt oder festgebunden, der unterste kniehoch.",
          "Ohne Bohrer: Nimm ein junges Tännchen und lass die Äste als unterarmlange Stummel stehen.",
          "Dreibein: drei Stangen oben zusammenbinden und aufspreizen, auf Kniehöhe und Hüfthöhe Querstangen anbinden.",
          "Beladen: von unten nach oben armvollweise über die Querstäbe hängen, locker, die Halme hängen nach aussen wie Dachziegel. Zuoberst kommt ein Büschel als Hut. Unten bleibt es kniehoch frei, damit Luft durchzieht.",
          "Auch ein Zaun, ein Geländer oder Stangen unter einem Vordach tragen Heu.",
        ],
      },
      {
        titel: "Lagern und Heustock-Brand",
        punkte: [
          "Unter ein dichtes Dach, auf einen Rost aus Stangen oder Brettern, nicht direkt auf Erde oder Beton. An den Seiten soll Luft durchziehen.",
          "Locker aufschichten und nur leicht antreten. Heu, bei dem du zweifelst, legst du dünn zuoberst.",
          "Der Stock schwitzt in den ersten Wochen: Er wird lauwarm und riecht stark. Das ist normal.",
          "Prüf in den ersten sechs Wochen alle paar Tage: Stoss eine Eisenstange bis in die Mitte, lass sie stecken, bis du langsam auf 300 gezählt hast, und fass sie am Ende an. Handwarm ist gut.",
          "Ist die Stange so heiss, dass du sie nicht halten kannst, riecht es brenzlig wie geröstetes Brot oder sackt der Stock ein: Brandgefahr. Tiere hinaus, Wasser bereitstellen, Heu von oben und vom Rand abtragen und draussen weit weg vom Gebäude ausbreiten. Reiss kein Loch in die heisse Mitte, frische Luft lässt die Glut aufflammen.",
          "Graues, staubiges oder schimmliges Heu fütterst du nicht. Es taugt noch als Einstreu.",
        ],
      },
      {
        titel: "Laubheu Schritt für Schritt",
        schritte: [
          "Gut sind Esche, Ulme, Linde, Ahorn, Hasel, Weide, Birke, Pappel, Apfel- und Birnbaum. Eiche nur als kleiner Teil. Nie Eibe, Thuja, Kirschlorbeer, Goldregen, Robinie, Buchs oder Rhododendron.",
          "Schneid von Juni bis August an einem trockenen Tag, wenn das Laub ausgewachsen und sattgrün ist.",
          "Nimm fingerdicke, armlange belaubte Triebe. Einem Baum nimmst du höchstens einen Drittel und lässt ihn dann zwei bis drei Jahre in Ruhe. Am besten schneidest du Hecken und Stockausschläge.",
          "Bind die Triebe am dicken Ende mit einer Weidenrute oder Schnur zu Garben, so dick, dass du sie mit beiden Händen gerade umfassen kannst.",
          "Häng die Garben paarweise über eine Stange unter Dach, luftig und im Schatten. In der prallen Sonne bleicht das Laub aus und fällt ab.",
          "Nach ein bis zwei Wochen raschelt das Laub und ist noch grün. Dann trocken und mäusesicher lagern.",
          "Im Winter gibst du jeder Ziege oder jedem Schaf eine Garbe am Tag zum Heu dazu. Laubheu streckt den Heuvorrat, ersetzt ihn aber nicht. Die abgenagten Äste sind Anfeuerholz.",
        ],
      },
      {
        titel: "Einstreu ohne Stroh",
        punkte: [
          "Stroh gibt es erst, wenn ihr «Getreide» anbaut. Bis dahin nimmst du, was der Wald und die Wiese hergeben.",
          "Laub: im Herbst an trockenen Tagen im Wald zusammenrechen und lose oder in Säcken unter Dach lagern. Das war im Berggebiet lange die übliche Streu.",
          "Farn: Adlerfarn im Spätsommer schneiden und wie Heu trocknen. Nur zum Liegen, nicht als Futter und nicht für Kaninchen, in Menge gefressen ist er giftig.",
          "Altheu, verregnetes Heu, Riedgras und Schilf von nassen Wiesen, im Herbst gemäht.",
          "Sägemehl, Hobelspäne und trockene Tannennadeln. Tannenreisig als unterste Schicht hält die Nässe vom Boden weg.",
          "Der Mist mit der Streu ist dein Dünger: «Fruchtbarkeit des Bodens».",
        ],
      },
    ],
    achtung: [
      "Die Sense ist das gefährlichste Werkzeug auf dem Hof. Niemand steht näher als fünf grosse Schritte, Kinder und Hunde bleiben weg. Beim Wetzen sind alle Finger hinter dem Blattrücken. Nie im Gras liegen lassen: Häng sie hoch auf, das Blatt zur Wand. Schnittwunden versorgst du nach «Wunden und Blutungen».",
      "Feucht eingelagertes Heu erhitzt sich von selbst und kann sich in den ersten Wochen bis etwa drei Monate nach dem Einbringen entzünden. Der ganze Stall brennt dann mit. Lieber einen Tag länger trocknen und den Stock kontrollieren.",
      "Schimmelstaub aus schlechtem Heu macht die Lunge krank. Bind dir beim Aufschütteln ein feuchtes Tuch vor Mund und Nase, und füttere solches Heu nicht, schon gar nicht trächtigen Tieren.",
      "Herbstzeitlose und Jakobskreuzkraut bleiben auch getrocknet im Heu giftig. Die breiten, tulpenartigen Blätter der Herbstzeitlose stehen im Frühling in der Wiese: vor dem Mähen ausreissen. Mehr unter «Giftpflanzen erkennen».",
    ],
    tipp: "Mäh nur so viel, wie du am gleichen Tag wenden kannst. Und hau nicht drauflos: Wer mit Wut mäht, ist nach zehn Minuten fertig und die Wiese nicht. Langsam im Takt und oft wetzen, dann singt die Sense.",
    stichworte: ["Sense", "mähen", "Winterfutter", "Gras trocknen", "wetzen", "dengeln", "Heinze", "Laubheu", "Einstreu", "Stroh Ersatz"],
  },

  "melken-von-hand": {
    kurz: "Melken ist Drücken, nicht Ziehen: oben abklemmen, die Finger nacheinander schliessen, loslassen. Zweimal täglich, ruhig, sauber und ganz leer. In der ersten Woche schmerzen die Hände, das vergeht.",
    brauchst: ["Sauberer Eimer oder Topf mit weiter Öffnung", "Becher für die ersten Strahlen", "Sauberes Tuch und lauwarmes Wasser", "Strick oder Halsband", "Schemel oder Melkpodest", "Eine Handvoll Futter"],
    abschnitte: [
      {
        titel: "Bevor du anfängst",
        punkte: [
          "Milch gibt nur ein Tier, das geboren hat. Und sie fliesst nur, wenn das Tier ruhig ist: gleiche Zeit, gleicher Platz, gleiche Person, kein Geschrei. Ein verängstigtes Tier hält die Milch zurück.",
          "Hände mit Seife waschen («Seife und Lauge»), Nägel kurz schneiden, Hände wärmen. Der Eimer ist mit heissem Wasser ausgebrüht («Milch verarbeiten»).",
          "Gemolken wird morgens und abends, mit etwa gleichem Abstand.",
          "Kuh: Bind sie kurz an. Du sitzt auf einem niedrigen Schemel an ihrer rechten Seite, den Kopf an ihrer Flanke, den Eimer zwischen den Knien.",
          "Ziege und Schaf: Stell sie auf ein kniehohes Podest, dann musst du nicht am Boden kauern. Der Kopf ist angebunden oder steckt zwischen zwei Latten, davor steht das Futter. Du sitzt seitlich oder hinter dem Tier.",
          "Tritt das Tier: Stell es längs an eine Wand und drück deine Schulter in seine Flanke. Halt den Eimer mit einer Hand und melk mit der anderen, bis es ruhig steht. Nie schlagen. Unruhe heisst meist: kalte Hände, wunde Zitze, oder du ziehst.",
        ],
      },
      {
        titel: "Melken Schritt für Schritt",
        schritte: [
          "Tier anbinden und Futter geben.",
          "Euter und Zitzen mit der trockenen Hand oder einem Tuch abwischen. Ist das Euter verdreckt, mit lauwarmem Wasser waschen und trocken reiben. Von nassen Zitzen läuft Dreckwasser in die Milch.",
          "Anrüsten: Knete das Euter mit beiden Händen und stoss sanft von unten dagegen, wie es das Junge mit dem Kopf tut, bis du langsam auf 60 gezählt hast. Die Zitzen werden prall.",
          "Melk die ersten zwei, drei Strahlen jeder Zitze in den Becher und schau sie an. Glatt und weiss ist gut. Flocken, Klümpchen oder Blut: siehe unten bei der Euterentzündung. Den Becher schüttest du draussen weg.",
          "Griff, erstens: Leg die Zitze in die offene Hand. Schliess Daumen und Zeigefinger ganz oben am Euter zu einem Ring. Jetzt ist die Milch in der Zitze eingeschlossen und kann nicht zurück.",
          "Zweitens: Schliess Mittelfinger, Ringfinger und kleinen Finger nacheinander von oben nach unten. Die Milch spritzt unten heraus. Der Ring oben bleibt zu, die Hand bleibt, wo sie ist. Nicht nach unten ziehen.",
          "Drittens: Öffne die ganze Hand, auch den Ring. Die Zitze füllt sich neu. Dann wieder von vorn.",
          "Melk mit beiden Händen abwechselnd, links, rechts, in ruhigem Takt. Bei der Kuh zuerst zwei Zitzen leeren, dann die anderen zwei.",
          "Werden die Strahlen dünn: Euter noch einmal kneten, von oben nach unten ausstreichen und nachmelken, bis nichts mehr kommt. Die letzte Milch ist die fetteste. Was im Euter bleibt, lässt die Milch zurückgehen und macht das Euter krank.",
          "Milch sofort zudecken und kühl stellen, weiter geht es unter «Milch verarbeiten». Lass das Tier nach dem Melken noch eine Weile stehen und fressen: Die Zitzen sind unten noch offen, und im Mist dringt Schmutz ein.",
        ],
      },
      {
        titel: "Kleine Zitzen: Zwei-Finger-Griff",
        text: "Bei Schafen und bei Ziegen mit kurzen Zitzen passt nicht die ganze Faust. Dann klemmst du oben mit Daumen und Zeigefinger ab und drückst mit dem Mittelfinger, wenn Platz ist auch mit dem Ringfinger, die Zitze gegen den Daumenballen aus. Es bleiben dieselben drei Phasen und dieselbe Regel: drücken, nicht ziehen. Ist die Zitze so kurz, dass auch das nicht geht, greifst du mit Daumen und Zeigefinger etwas höher ins weiche Euter, klemmst dort ab und streichst mit leichtem Druck bis zur Spitze. Das reizt die Haut: Fette die Finger mit etwas Schmalz ein und streich so sanft wie möglich. Beim Schaf sitzen die Zitzen seitlich am Euter und zeigen schräg nach aussen. Heb die Euterhälfte mit der Hand von unten an, damit die Milch zur Zitze läuft.",
      },
      {
        titel: "Wie lange, wie oft",
        punkte: [
          "Mit Übung brauchst du für eine Ziege etwa fünf Minuten, für eine Kuh zehn bis fünfzehn. Am Anfang dauert es drei- bis viermal so lang. Gib dem Tier dann mehr Futter in den Trog, oder wechselt euch zu zweit ab.",
          "Hände und Unterarme schmerzen in der ersten Woche. Nach zwei Wochen ist die Kraft da.",
          "Teilen mit dem Jungen: Trenn es über Nacht ab, in Sicht- und Hörweite. Am Morgen melkst du, tagsüber trinkt das Junge. So melkst du nur einmal am Tag, und fällst du einmal aus, übernimmt das Junge.",
          "Wie viel Milch zu erwarten ist, steht bei «Ziegen», «Schafe» und «Rinder».",
        ],
      },
      {
        titel: "Euterentzündung erkennen",
        punkte: [
          "Zeichen: Flocken, Klümpchen, wässrige, gelbliche oder blutige Milch im Becher. Eine Euterhälfte oder ein Viertel ist heiss, hart, geschwollen und tut weh, das Tier schlägt beim Anfassen. In schweren Fällen frisst es nicht und hat Fieber.",
          "Was du tust: die kranke Seite alle zwei bis drei Stunden ganz ausmelken, danach mit einem kalten, nassen Tuch kühlen. Diese Milch weit weg vom Stall wegschütten.",
          "Das kranke Tier immer zuletzt melken und danach die Hände mit Seife waschen. Sonst trägst du die Entzündung zum nächsten Euter.",
          "Meist wird es in zwei bis drei Tagen besser. Manchmal bleibt die Seite hart und gibt nie mehr Milch. Eine schwere Entzündung mit hohem Fieber kann das Tier töten, ohne Antibiotika kannst du nur ausmelken, kühlen und gut pflegen.",
          "Vorbeugen: trockene, saubere Einstreu, regelmässig und ganz ausmelken, saubere Hände, nie ziehen. Rissige Zitzen nach dem Melken mit Fett oder einer Salbe aus «Salben und Umschläge» einreiben.",
        ],
      },
      {
        titel: "Trockenstellen und Durchmelken",
        punkte: [
          "Ein trächtiges Tier wird sechs bis acht Wochen vor der Geburt nicht mehr gemolken, damit sich das Euter erholt und gute Biestmilch bildet. Schreib den Tag des Deckens auf: Ziege und Schaf tragen fünf Monate, die Kuh gut neun.",
          "Schrittweise aufhören: Getreide und Rüben weglassen, nur noch Heu geben. Ein paar Tage nur einmal täglich melken, dann einen Tag auslassen, dann ganz aufhören.",
          "Gibt das Tier nur noch wenig, bei der Ziege weniger als einen grossen Becher pro Melken, kannst du von einem Tag auf den anderen aufhören.",
          "Das Euter spannt einige Tage und bildet sich dann zurück. Melk nicht wieder an, sonst läuft die Milch weiter. Nur wenn es heiss, hart und schmerzhaft wird, ist es eine Entzündung, und du melkst aus.",
          "Durchmelken: Ist kein Bock oder Stier in Sicht, stellst du nicht trocken. Eine Ziege, die weiter zweimal täglich ganz ausgemolken wird, gibt oft zwei Jahre und länger Milch, im Winter weniger, im Frühling wieder mehr. Eine Kuh gibt ohne neues Kalb noch ein bis zwei Jahre Milch, immer weniger. Beim Milchschaf versiegt sie nach sechs bis acht Monaten.",
        ],
      },
    ],
    achtung: [
      "Nicht an der Zitze ziehen und nicht mit eingeknicktem Daumen quetschen. Das verletzt die Zitze innen, und daraus wird eine Euterentzündung.",
      "Milch mit Flocken, Blut oder üblem Geruch, Milch von einem kranken Tier und die Biestmilch der ersten vier bis fünf Tage nach der Geburt trinkst und verkäst du nicht. Rohe Milch im Zweifel abkochen, immer für Kinder, Schwangere, Alte und Kranke.",
      "Eine Kuh schlägt mit dem Hinterbein nach vorn und zur Seite und kann dich an die Wand drücken. Sitz so, dass du nach hinten wegkommst, und red mit ihr, bevor du sie anfasst.",
    ],
    tipp: "Üb den Griff vorher am eigenen Daumen: Ring oben zu, dann Finger um Finger. Und wärm dir die Hände. Mit Eiszapfenfingern würdest du dich auch nicht gern melken lassen.",
    stichworte: ["Milch holen", "Euter", "Zitze", "Ziege melken", "Kuh melken", "Schaf melken", "gibt keine Milch", "Euterentzündung", "trockenstellen", "durchmelken"],
  },

  "geburt-und-klauenpflege": {
    kurz: "Die meisten Lämmer, Gitzi und Kälber kommen ohne Hilfe. Du musst wissen, wie lange du wartest, was die Hand bei einer Fehllage tut und was das Junge in der ersten Stunde braucht. Dazu: Klauen schneiden.",
    brauchst: ["Seife und warmes Wasser", "Fett oder Öl für Hand und Arm", "Saubere Tücher, trockene Einstreu", "Zwei weiche Schnüre mit Schlaufe", "Schnaps oder Jod für den Nabel", "Flasche mit Sauger oder Becher und Löffel", "Für die Klauen: Rebschere und scharfes Messer"],
    abschnitte: [
      {
        titel: "Anzeichen: bald ist es so weit",
        punkte: [
          "Tage vorher: Das Euter wird prall, die Scham schwillt an und wird schlaff. Neben dem Schwanzansatz sinken die Bänder ein, es entstehen zwei Gruben, in die du die Finger legen kannst.",
          "Stunden vorher: Das Tier sondert sich ab, scharrt, legt sich hin und steht wieder auf, schaut zur Flanke und frisst nicht. Aus der Scham hängt Schleim.",
          "Jetzt richtest du eine trockene Ecke mit frischer Einstreu, stellst Wasser hin, wäschst dir die Hände und schaust aus einigen Schritten Abstand zu.",
          "Dann erscheint die Fruchtblase, eine mit Wasser gefüllte Blase, und das Tier presst kräftig.",
        ],
      },
      {
        titel: "Normale Geburt",
        punkte: [
          "Normallage: Zuerst kommen zwei Vorderfüsse, die Sohlen nach unten, und darauf liegt die Nase. Das Junge kommt wie bei einem Kopfsprung.",
          "Dauer: Nach der Fruchtblase ist das Lamm oder Gitzi in einer halben bis ganzen Stunde da. Ein zweites folgt meist innert einer Stunde. Bei der Kuh dauert es ein bis drei Stunden, beim ersten Kalb länger.",
          "Ohne Uhr: Solange bei jedem Pressen ein Stück mehr kommt, ist alles gut. Presst das Tier kräftig und es geht so lange nichts vorwärts, wie ein grosser Topf Wasser braucht, um auf dem Feuer zu kochen, greifst du ein.",
          "Hinterendlage: Zwei Füsse mit den Sohlen nach oben und kein Kopf sind die Hinterbeine. Das Junge kann so geboren werden, nicht drehen. Sobald die Hüfte draussen ist, ziehst du zügig mit, weil jetzt die Nabelschnur abgeklemmt wird.",
          "Solange es vorwärtsgeht: Finger weg.",
        ],
      },
      {
        titel: "Wann und wie du eingreifst",
        schritte: [
          "Du greifst ein, wenn trotz kräftigem Pressen nichts vorwärtsgeht, wenn nur ein Fuss, nur der Kopf oder nur der Schwanz erscheint, wenn zwei Füsse da sind, aber keine Nase, oder wenn die Mutter erschöpft aufgibt.",
          "Nägel kurz, Ringe weg. Wasch Hand und Unterarm und das Hinterteil der Mutter mit Seife. Fette Hand und Arm dick ein, mit Schmalz, Öl oder zur Not Seifenschaum.",
          "Die Mutter steht angebunden oder liegt auf der Seite, jemand hält sie am Kopf. Leg die Finger zu einem Keil zusammen und gleite zwischen zwei Wehen langsam hinein.",
          "Taste, was du vor dir hast. Am Vorderbein knicken die beiden Gelenke über der Klaue in die gleiche Richtung. Am Hinterbein knickt das zweite Gelenk entgegengesetzt und ist spitz wie eine Ferse.",
          "Folg jedem Bein bis zum Rumpf: Gehören beide Füsse und der Kopf zum gleichen Jungen? Bei Zwillingen drängen sonst zwei gleichzeitig.",
          "Zurückschieben und Richten nur in der Pause zwischen zwei Wehen, langsam und nie mit Gewalt.",
          "Ziehen nur, wenn die Mutter presst: zuerst gerade nach hinten, sobald der Kopf draussen ist, im Bogen nach unten gegen ihre Hinterfüsse. Rutschen die Füsse weg, leg je eine Schnurschlaufe über dem ersten Gelenk um die Beine.",
          "Ist das Junge da, fühl noch einmal hinein, ob ein zweites wartet.",
        ],
      },
      {
        titel: "Die zwei häufigsten Fehllagen",
        punkte: [
          "Ein Bein zurück (du siehst Kopf und einen Fuss): Schieb den Kopf in der Wehenpause ein Stück zurück. Geh mit der Hand am Hals entlang zur Schulter und dem Bein nach bis zur Klaue. Nimm die Klaue in die hohle Hand, damit sie nichts aufreisst, beug das Bein und hol es nach vorn neben das andere.",
          "Kopf zurück (du siehst zwei Füsse, aber keine Nase): Leg Schlaufen um beide Füsse, damit du sie nicht verlierst, und schieb das Junge zurück. Geh mit der Hand am Hals entlang zum Kopf, fass ihn um den Unterkiefer oder hinter den Ohren und führ ihn nach vorn auf die Beine.",
          "Nur der Schwanz (Steisslage): Schieb das Junge nach vorn. Hol ein Hinterbein nach dem anderen: Sprunggelenk beugen, Klaue in die hohle Hand, nach hinten führen. Dann zügig herausziehen.",
          "Die Grenze: Kannst du die Lage nicht richten, mach eine Pause, fette neu ein und lass es jemanden mit schmaler Hand versuchen. Manchmal gelingt es nicht. Ohne Operation stirbt dann das Junge und oft auch die Mutter. Leidet sie ohne Aussicht, erlöst du sie, siehe «Schaf, Ziege und Schwein schlachten».",
        ],
      },
      {
        titel: "Die erste Stunde",
        schritte: [
          "Wisch Schleim von Nase und Maul und fahr mit dem Finger einmal durchs Maul.",
          "Atmet es nicht: Kitzle mit einem Halm in der Nase, bis es niest. Rubble Brust und Rücken kräftig mit Stroh oder einem Tuch. Halt es ein paar Atemzüge lang an den Hinterbeinen kopfüber, damit der Schleim ausläuft.",
          "Leg es der Mutter vor die Nase. Sie leckt es trocken und nimmt es dabei an. Leckt sie nicht oder ist es kalt, reibst du es selber ganz trocken.",
          "Der Nabel reisst von selbst. Tauch den Stummel in Schnaps oder Jod. Blutet er stark, bind ihn zwei Fingerbreit vom Bauch mit einem sauberen Faden ab.",
          "Melk aus jeder Zitze der Mutter zwei Strahlen. So ist der Pfropfen weg und du siehst, dass Milch da ist.",
          "Das Junge steht meist innert einer halben Stunde und sucht das Euter. In den ersten zwei Stunden muss es Biestmilch trinken, die dicke, gelbe erste Milch. Sie ist sein Schutz gegen Krankheiten. Hat es getrunken, ist der Bauch rund und das Maul innen warm.",
          "Trinkt es nicht: Halt es ans Euter, steck ihm die Zitze ins Maul und melk einen Strahl hinein. Geht das nicht, melk Biestmilch in einen Becher und gib sie körperwarm mit Flasche oder Löffel in kleinen Schlucken: einem Lamm oder Gitzi eine kleine Tasse voll, vier- bis fünfmal in den ersten 24 Stunden. Ein Kalb braucht in den ersten Stunden zwei bis drei Liter.",
          "Der Mutter stellst du lauwarmes Wasser und das beste Heu hin.",
        ],
      },
      {
        titel: "Nachgeburt",
        punkte: [
          "Sie geht bei Schaf und Ziege meist in zwei bis sechs Stunden ab, bei der Kuh innert zwölf Stunden.",
          "Nie daran ziehen und nichts anhängen. Sie reisst ab, der Rest fault im Tier.",
          "Die abgegangene Nachgeburt hebst du mit der Gabel oder mit Handschuhen auf und vergräbst sie tief, weg von Hunden und Füchsen.",
          "Hängt sie nach einem Tag noch: weiter nicht ziehen. Frisst das Tier und ist es munter, löst sie sich meist in einigen Tagen von selbst.",
          "Wird das Tier matt, frisst es nicht, hat heisse Ohren und stinkenden Ausfluss, ist die Gebärmutter entzündet. Ohne Antibiotika bleiben dir Wasser, bestes Futter, Ruhe und Wärme. Nicht alle überstehen das.",
          "Rötlicher Ausfluss ohne Gestank ist zwei bis drei Wochen lang normal.",
        ],
      },
      {
        titel: "Unterkühlt oder verwaist",
        punkte: [
          "Probe: Steck dem Jungen einen Finger ins Maul. Warm ist gut. Fühlt es sich kühl an, liegt das Junge schlaff oder gekrümmt da und steht nicht auf, ist es unterkühlt.",
          "Frisch geboren, nass und kalt: trocken reiben und wärmen. Steck es unter deine Jacke an den Körper, leg es in eine Kiste neben den Ofen mit einem warmen, eingewickelten Stein, oder bade es in Wasser, das sich am Ellbogen angenehm warm anfühlt, den Kopf über Wasser. Danach ganz trocken reiben und Biestmilch geben.",
          "Schon einige Stunden alt und schlaff: Ihm fehlt auch Nahrung. Kann es noch schlucken, gibst du zuerst warme Milch und wärmst dann. Schluckt es nicht mehr, flösst du nichts ein, die Milch liefe in die Lunge. Streich ihm etwas Honig ans Zahnfleisch (Erfahrungswert), wärm es, und gib Milch, sobald es den Kopf hebt und saugt.",
          "Verwaist oder verstossen: Versuch zuerst, es einer Mutter unterzuschieben, die gerade geboren hat. Reib es mit ihrem Fruchtwasser und ihrer Nachgeburt ein und leg es zu ihrem eigenen Jungen. Halt sie in den ersten Tagen mehrmals täglich fest, damit es trinken kann, bis sie es annimmt.",
          "Sonst mit der Flasche: am ersten Tag Biestmilch, auch von einer anderen Mutter, zur Not von einer Kuh. Danach Ziegen-, Schaf- oder Kuhmilch, körperwarm: Ein Tropfen auf dem Handgelenk fühlt sich weder warm noch kalt an.",
          "Menge für Lamm und Gitzi: in der ersten Woche fünf- bis sechsmal am Tag eine kleine Tasse, dann auf drei bis vier Mahlzeiten und zusammen einen bis anderthalb Liter steigern. Lieber oft und wenig. Zu viel auf einmal gibt Durchfall und einen geblähten Bauch.",
          "Kein Sauger: Stich ein kleines Loch in den Finger eines Gummihandschuhs und bind ihn über den Flaschenhals. Oder lass das Junge an deinem Finger saugen und senk die Hand in eine Schale Milch.",
          "Ab der zweiten Woche Heu, Laub und Wasser hinstellen. Milch braucht es mindestens acht Wochen, besser drei Monate.",
        ],
      },
      {
        titel: "Klauen schneiden",
        schritte: [
          "Wann: beim Schaf zwei- bis dreimal im Jahr, bei der Ziege alle zwei bis drei Monate. Zeit ist es, wenn sich die Hornwand über die Sohle legt oder die Spitze wie ein Schnabel nach vorn wächst. Nach Regen ist das Horn weich und schneidet sich leicht.",
          "Schaf halten: Stell dich neben das Schaf. Dreh mit einer Hand seinen Kopf nach hinten zur Schulter, drück mit der anderen das Hinterteil nieder und setz es auf den Hintern, den Rücken an deine Beine gelehnt. So sitzt es still. Hochtragende Schafe setzt du nicht hin.",
          "Ziege halten: Bind sie kurz an eine Wand und drück sie mit deinem Bein dagegen. Heb den Fuss nach hinten hoch und winkle ihn an, wie ein Hufschmied.",
          "Kratz den Dreck mit der Scherenspitze aus dem Spalt und von der Sohle. Riecht es faulig, ist es Moderhinke, siehe «Schafe».",
          "Schneid das Wandhorn, das sich über die Sohle gelegt hat, rundherum weg, bis die Wand mit der Sohle eben ist.",
          "Kürz die zu lange Spitze in kleinen Stücken. Am weichen Ballen hinten nimmst du nur weg, was in Lappen übersteht.",
          "Fertig ist die Klaue, wenn die Sohle flach ist und gleich läuft wie der Haarrand oben an der Klaue, und wenn beide Hälften gleich lang sind. Schimmert die Sohle rosa durch, hörst du sofort auf: Darunter liegt Blut.",
          "Blutet es doch: sauberes Tuch aufdrücken, bis es steht, und das Tier trocken stellen. Wasch Schere und Messer nach jedem Tier.",
          "Rinder: Ihre Klauen nutzen sich auf harten, steinigen Wegen von selbst ab. Sie zu schneiden braucht einen festen Stand, in dem das Bein angebunden wird, und geübte Hände. Lass die Tiere regelmässig auf hartem Boden laufen.",
        ],
      },
    ],
    achtung: [
      "Schwangere Frauen bleiben von Geburten, Nachgeburten und Fehlgeburten der Tiere weg. Die Erreger können auch beim Menschen eine Fehlgeburt auslösen. Alle anderen waschen sich danach gründlich Hände und Arme.",
      "Nie mit mehr Kraft ziehen, als ein Mensch allein aufbringt, und nie gegen die Wehenpause. Risse in der Gebärmutter sind tödlich.",
      "Eine ungewaschene Hand bringt Keime in die Gebärmutter. Waschen und einfetten vor jedem Hineingreifen, auch wenn es eilt.",
      "Eine Kuh mit frischem Kalb kann angreifen. Geh nie zwischen Kuh und Kalb und halt dir den Weg nach hinten frei.",
      "Das hier gilt für Tiere. Für Menschen steht alles unter «Geburt und Neugeborenes».",
    ],
    tipp: "Die meisten Fehler bei der Geburt entstehen aus Ungeduld. Setz dich mit etwas Abstand hin und schau zu. Die Auen machen das seit ein paar tausend Jahren, die meisten ohne Publikum.",
    stichworte: ["lammen", "Lamm kommt nicht", "Gitzi", "kalben", "Fehllage", "Biestmilch", "Nachgeburt", "trinkt nicht", "Flaschenlamm", "lahmt"],
  },
};
