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
          "Ein Legenest für vier bis fünf Hennen, dunkel, mit Stroh oder Heu.",
          "Jeden Abend Klappe zu. Fuchs und Marder kommen sicher, der Marder passt durch ein Loch so gross wie ein Hühnerei. Maschendraht 30 cm tief eingraben oder nach aussen umlegen.",
          "Gegen den Habicht helfen Büsche, ein Netz oder ein Unterstand im Auslauf.",
          "Ein trockener Platz mit Sand oder Asche zum Staubbaden gehört dazu. Damit halten sie sich Milben vom Leib.",
        ],
      },
      {
        titel: "Futter, Wasser, Winter",
        punkte: [
          "Grundfutter sind Körner (Weizen, Gerste, Mais) plus Eiweiss: Würmer, Insekten, Schnecken, Molke, Quark, gekochte Erbsen. Nur Körner gibt wenig Eier.",
          "Dazu Grünes, Rüstabfälle vom Gemüse, gekochte Kartoffeln. Im Auslauf holen sie sich im Sommer einen guten Teil selber.",
          "Kalk frei anbieten, sonst werden die Schalen dünn. Eigene Eierschalen trocknen und fein zerdrücken, damit sie nicht mehr nach Ei aussehen.",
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
          "Rote Vogelmilbe: Hühner sind blass, legen weniger und wollen abends nicht in den Stall. Nachts mit der Lampe die Sitzstangen von unten ansehen. Kleine graue oder rote Punkte, die laufen, sind Milben. Ritzen mit kochendem Wasser ausbrühen, mit Kalkmilch streichen, Stangenenden mit Öl bepinseln.",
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
            ["Eier in Kalkwasser oder Wasserglas", "alte Methode für frische, saubere, unversehrte Eier, im Keller. Nicht sicher gegen Salmonellen", "früher mehrere Monate, nur durchgegart essen"],
            ["Fleisch", "Huhn leben lassen, bis du es brauchst. Geschlachtet bei höchstens 4 Grad", "1 bis 2 Tage, wärmer nur Stunden"],
          ],
        },
      },
    ],
    achtung: [
      "Hühner können Salmonellen tragen, ohne krank zu wirken. Nach Stallarbeit Hände waschen, Eier mit Rissen oder viel Kot nur durchgegart essen, Fleisch immer ganz durchgaren.",
      "Sterben mehrere Vögel innert ein, zwei Tagen, mit blauem Kamm, geschwollenem Kopf oder Atemnot, kann es Vogelgrippe (Geflügelpest) sein. Tote Tiere nur mit Handschuhen und Tuch vor Mund und Nase anfassen, nicht essen, tief vergraben oder verbrennen. Stall ausmisten und mit Kalkmilch streichen, Schuhe und Hände reinigen, keine Tiere und keine Eier tauschen oder weitergeben und die Nachbarhöfe warnen. Eine Behörde, die das für dich tut, gibt es nicht mehr.",
      "Ein Tier, das krank gestorben ist, isst du nicht. Auch nicht gut gekocht.",
      "Keine verschimmelten Reste füttern und nichts mit rohem Fleisch. Grüne oder rohe Kartoffelschalen und Avocado sind für Hühner giftig.",
    ],
    tipp: "Gewöhn sie von Anfang an an ein Geräusch beim Füttern, zum Beispiel Körner in einer Blechdose schütteln. Dann kommen sie abends von selbst angerannt und du musst nie ein Huhn durchs Gebüsch jagen.",
  },

  "enten-und-gaense": {
    kurz: "Enten fressen Schnecken und legen fleissig, Gänse machen aus Gras Fleisch und Fett und melden jeden Fremden. Beide sind robuster als Hühner, brauchen aber Wasser zum Baden und mehr Platz.",
    brauchst: ["Trockener Nachtstall mit Stroh", "Wanne oder Teich", "Weide", "Körner", "Zaun"],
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
          "Nachts in einen trockenen, fuchssicheren Stall mit dicker Stroheinstreu am Boden. Sitzstangen brauchen sie nicht. Pro Ente etwa einen halben, pro Gans einen ganzen Quadratmeter.",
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
          "Kälte macht beiden nichts aus, solange sie trocken und windgeschützt schlafen. Auf Eis und Schnee Stroh auslegen, die Füsse können erfrieren. Wasser muss auch im Winter jeden Tag offen sein.",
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
          "Nie ein Schaf allein. Mindestens drei, ein einzelnes Schaf leidet und schreit.",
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
          "Im Winter Heu so viel sie fressen, etwa 1,5 bis 2 kg am Tag. Für fünf bis sechs Monate Winter sind das 300 bis 400 kg pro Schaf. Diese Menge muss im Sommer unter Dach.",
          "Hochtragende und säugende Mütter brauchen das beste Heu und, wenn vorhanden, eine Handvoll Getreide oder Rüben dazu.",
          "Futter nur langsam wechseln, über eine Woche. Im Frühling vor dem ersten Weidegang Heu füttern, sonst blähen sie auf dem jungen Klee.",
          "Kälte ertragen Schafe in voller Wolle gut. Nässe von unten und Durchzug nicht. Dick einstreuen.",
        ],
      },
      {
        titel: "Pflege durchs Jahr",
        punkte: [
          "Scheren: einmal im Jahr im Frühling, wenn die Nächte nicht mehr frieren. Ungeschorene Schafe überhitzen im Sommer und bekommen Maden in der Wolle.",
          "Klauen: zwei- bis dreimal im Jahr das überstehende Horn zurückschneiden, bis die Sohle eben ist.",
          "Hintern sauber halten. Verkotete Wolle wegschneiden, sonst legen Fliegen im Sommer Eier hinein und die Maden fressen sich in die Haut.",
          "Würmer: untere Augenlider herunterziehen. Kräftig rosa bis rot ist gut, blass bis weiss heisst starker Wurmbefall.",
        ],
      },
      {
        titel: "Nachwuchs",
        text: "Die meisten Rassen werden im Herbst brünstig und lammen im Frühling. Ein Bock reicht für 30 und mehr Auen. Kurz vor der Geburt füllt sich das Euter und die Flanken fallen ein, das Schaf sondert sich ab und scharrt. Normal kommen zuerst zwei Vorderfüsse und darauf die Nase, innert etwa einer Stunde nach der Fruchtblase ist das Lamm da. Geht es nicht vorwärts oder liegt das Lamm falsch, hilfst du mit sauberer, eingefetteter Hand und ziehst nur, wenn das Schaf presst. Das Lamm muss in den ersten zwei Stunden die erste Milch (Biestmilch) trinken, sie ist sein Schutz gegen Krankheiten. Nabel in Schnaps tauchen oder in Jodtinktur, falls du noch welche hast. Böcklein ab vier bis fünf Monaten von den weiblichen Tieren trennen.",
      },
      {
        titel: "Krank erkennen, Fehler vermeiden",
        punkte: [
          "Gesund: frisst und käut wieder, bleibt bei der Herde, Kot in festen Kügelchen, Temperatur im After 38,5 bis 40 Grad.",
          "Krank: steht abseits, frisst nicht, Ohren hängen, knirscht mit den Zähnen, Durchfall, Husten, weiche Schwellung unter dem Kiefer (schwere Verwurmung).",
          "Lahmt es und kniet beim Fressen, ist es oft Moderhinke: fauliger Geruch zwischen den Klauen. Loses Horn wegschneiden, trocken stellen, von den anderen trennen. Sie steckt die ganze Herde an: Klauenmesser und Hände nach jedem Tier waschen, das abgeschnittene Horn verbrennen, die Weide zwei Wochen leer lassen. Aus einer befallenen Herde gibst du keine Tiere weiter, und die Nachbarn sollen es wissen.",
          "Linke Flanke prall wie eine Trommel heisst Blähung, das ist ein Notfall. Tier vorne hoch stellen, in Bewegung halten, ein Stück Holz quer ins Maul binden, damit es kaut und rülpst, etwas Speiseöl langsam und schluckweise eingeben, damit nichts in die Lunge läuft.",
          "Fehler: alte Lecksteine oder Mineralfutter für Rinder und Ziegen aufbrauchen. Sie enthalten Kupfer, und Kupfer vergiftet Schafe schleichend. Schafe bekommen nur reines Salz.",
          "Ein krankes Tier kommt mit einem ruhigen Gefährten in ein trockenes Abteil, bekommt Wasser und das beste Heu, und die erfahrenste Person, die ihr habt, schaut es an. Liegt es fest, frisst es tagelang nicht und leidet, erlöst du es. Ein Tier mit gebrochenem Bein, das sonst gesund und ohne Fieber ist, kannst du sofort schlachten und essen. Ein fiebriges oder krank gestorbenes nicht.",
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
            ["Wasser", "3–10 l, sauber"],
            ["Stall", "ab 2 m² pro Ziege"],
            ["Tragzeit", "rund 150 Tage (5 Monate)"],
          ],
        },
      },
      {
        titel: "Stall und Zaun",
        punkte: [
          "Nie allein halten. Mindestens zwei Ziegen, ein Schaf ersetzt die zweite Ziege nicht.",
          "Ziegen haben wenig Fett unter der Haut und hassen Regen. Sie brauchen jederzeit einen trockenen, zugfreien Unterstand mit Stroh, auch auf der Sommerweide.",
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
          "Wer viel Milch will, gibt zum Melken eine bis zwei Handvoll Getreide oder Rüben. Getreide nur in kleinen Mengen, zu viel auf einmal übersäuert den Magen und kann töten.",
          "Wasser muss sauber sein. Aus einem verkoteten Eimer trinken Ziegen lieber gar nicht, und dann fällt die Milch. Im Winter lauwarm anbieten.",
          "Salz immer frei zugänglich. Einen Mineralleckstein nur, falls du noch einen hast. Laub, Äste und Kräuter von verschiedenen Plätzen liefern vieles davon.",
          "Junge Obstbäume schützen. Ziegen schälen die Rinde rundum ab und der Baum stirbt.",
        ],
      },
      {
        titel: "Melken und Nachwuchs",
        text: "Milch gibt es erst nach der Geburt. Die Ziege wird im Herbst brünstig: Sie meckert viel, wedelt mit dem Schwanz und der Hintern ist gerötet. Nach rund fünf Monaten kommen ein bis drei Gitzi, meist ohne Hilfe. Sie müssen in den ersten zwei Stunden Biestmilch trinken. Lass die Gitzi die ersten Wochen bei der Mutter, später trennst du sie über Nacht und melkst am Morgen für dich. Gemolken wird zweimal täglich zur gleichen Zeit, mit sauberen Händen, die ersten Strahlen in einen Becher und anschauen: Flocken oder Blut heisst Euterentzündung. Etwa zwei Monate vor der nächsten Geburt hörst du auf zu melken, damit sich das Euter erholt. Böcklein werden schon mit drei bis vier Monaten geschlechtsreif und müssen dann getrennt oder geschlachtet werden. Ein erwachsener Bock stinkt in der Brunst stark und gehört nicht neben die Melkziegen, sonst schmeckt die Milch danach.",
      },
      {
        titel: "Kranke Ziegen erkennen",
        punkte: [
          "Gesund: neugierig, frech, glänzendes Fell, käut wieder, Kot in festen Kügelchen, Temperatur im After 38,5 bis 40 Grad.",
          "Krank: steht mit gekrümmtem Rücken und hängendem Schwanz abseits, struppiges Fell, frisst nicht, knirscht mit den Zähnen, Durchfall.",
          "Würmer sind das häufigste Problem: Tier magert ab trotz Futter, Augenlider innen blass statt rosa, Schwellung unter dem Kiefer. Weide wechseln und nicht zu kurz abfressen lassen.",
          "Heisses, hartes Euter oder flockige Milch: Euterentzündung. Mehrmals täglich ganz ausmelken, Milch wegschütten.",
          "Pralle linke Flanke: Blähung, Notfall. Vorgehen wie beim Schaf: vorne hoch stellen, bewegen, Holzstück quer ins Maul, etwas Speiseöl langsam und schluckweise eingeben.",
          "Beulen an Hals, Schulter oder vor dem Euter können ansteckende Abszesse sein. Nicht im Stall aufstechen, Tier absondern und nicht weitergeben.",
          "Für jede kranke Ziege gilt: absondern, aber in Sichtweite der anderen, trocken und warm stellen, Wasser und Laub anbieten, die erfahrenste Person holen, die ihr habt. Leidet sie ohne Aussicht, erlöst du sie. Fleisch von fiebrigen oder krank gestorbenen Tieren isst niemand.",
        ],
      },
      {
        titel: "Häufige Anfängerfehler",
        punkte: [
          "Zaun unterschätzt. Die Ziege steht am zweiten Tag im Gemüsegarten.",
          "Nur eine einzelne Ziege geholt.",
          "Ziegen wie Schafe im Regen stehen lassen.",
          "Klauen nicht geschnitten. Alle zwei bis drei Monate nötig, auf weichem Boden wachsen sie schnell.",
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
          "Liegeplatz trocken und weich mit viel Stroh oder Laub, etwa 4 bis 5 m² pro Kuh, dazu Platz zum Laufen. Eine Kuh liegt den halben Tag.",
          "Kälte bis weit unter null macht Rindern nichts aus. Nässe, Durchzug und Morast schon. Im Sommer brauchen sie Schatten.",
          "Zaun: ein bis zwei Drähte mit Strom auf Hüfthöhe reichen, wenn die Tiere ihn kennen und du den Strom selbst erzeugst (Kapitel «Energie»). Sonst brauchst du feste Stangenzäune, Hecken oder jemanden, der hütet.",
          "Weide in Stücke teilen und weiterziehen, wenn das Gras faustkurz ist.",
          "Winter dauert im Mittelland fünf bis sechs Monate, in den Bergen sieben. Pro Kuh brauchst du 3 bis 4 Tonnen gutes Heu unter Dach. Das ist die Ernte von gut einem halben Hektar und die grösste Arbeit des Jahres.",
          "Wasser: Eine Kuh säuft 10 bis 20 l in einem Zug. Im Winter ist Eimertragen harte Arbeit, plane den Stall nah am Brunnen.",
          "Futter langsam wechseln. Im Frühling zuerst Heu, dann stundenweise auf die Weide.",
        ],
      },
      {
        titel: "Kalben und Melken",
        text: "Ohne Kalb keine Milch. Die Kuh wird etwa alle drei Wochen stierig: Sie brüllt, ist unruhig und springt auf andere auf. Gut neun Monate nach dem Decken kommt das Kalb. Vorher schwillt das Euter, die Bänder neben dem Schwanzansatz sinken ein. Normal erscheinen zwei Vorderfüsse, darauf die Nase. Ziehen nur mit den Wehen und nur, wenn es lange nicht vorwärtsgeht. Das Kalb muss in den ersten zwei, drei Stunden Biestmilch trinken. Du kannst teilen: Das Kalb bleibt tagsüber bei der Kuh, nachts trennst du es und melkst am Morgen. Melken heisst zweimal täglich, etwa alle zwölf Stunden, ohne Ausnahme. Euter sauber wischen, die ersten Strahlen in einen dunklen Becher und anschauen, dann zügig leer melken. Zwei Monate vor dem nächsten Kalb hörst du auf, die Kuh steht trocken.",
      },
      {
        titel: "Kranke Rinder erkennen",
        punkte: [
          "Gesund: käut im Liegen wieder (rund 50 bis 60 Kauschläge pro Bissen), feuchtes Flotzmaul, glänzendes Fell, Kot breiig als Fladen, Temperatur im After 38 bis 39 Grad. Ab 39,5 Grad hat sie Fieber.",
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
  },

  "schweine": {
    kurz: "Kein Tier macht schneller Fleisch und Fett: Aus einem Ferkel werden in einem halben Jahr rund 100 kg. Schweine fressen fast alles, brauchen aber einen Artgenossen, Stroh, Schatten und Erde zum Wühlen.",
    brauchst: ["Zugfreie Hütte mit viel Stroh", "Auslauf mit starkem Zaun", "Suhle oder Schatten", "Schwerer Trog", "Futter aus Feld und Garten", "Viel Wasser"],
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
          "Eine niedrige, zugfreie Hütte mit trockenem Boden und einem dicken Strohnest genügt. Schweine wärmen sich gegenseitig und graben sich ein.",
          "Schweine sind sauber. Sie koten in eine Ecke weit weg vom Liegeplatz, wenn sie genug Platz haben.",
          "Zaun: stabil und bodennah. Sie heben Zäune mit dem Rüssel an. Zwei Stromdrähte auf Knöchel- und Kniehöhe halten sie am besten, wenn du den Strom selbst erzeugst (Kapitel «Energie»). Sonst Bretter oder Stangen, unten eingegraben oder mit Steinen beschwert.",
          "Sie pflügen den Boden gründlich um. Nutze das: Schweine auf das abgeerntete Feld oder das künftige Beet, dann weiterziehen.",
          "Schweine können nicht schwitzen. Ab etwa 25 Grad brauchen sie Schatten und eine Schlammsuhle. Der Schlamm schützt auch vor Sonnenbrand, helle Schweine verbrennen rasch.",
          "Im Winter mehr Stroh und den Eingang mit einem Sack verhängen. Ferkel brauchen es deutlich wärmer als grosse Tiere.",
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
          "Gesund: kommt gierig zum Trog, Ringelschwanz, glatte Haut, liegt entspannt auf der Seite, Temperatur im After 38,5 bis 39,5 Grad.",
          "Krank: bleibt beim Füttern liegen, Schwanz hängt gerade, verkriecht sich im Stroh, hustet, Durchfall, Haut blau oder rot gefleckt.",
          "Rote, erhabene, eckige Flecken auf der Haut mit hohem Fieber sind Rotlauf.",
          "Ein krankes Schwein trennst du sofort von den anderen, mit eigenem Trog und Wasser, und versorgst es zuletzt. Wird es nicht besser oder leidet es, erlöst du es. Ein Tier mit Fieber wird nicht gegessen.",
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
  },

  "kaninchen": {
    kurz: "Fleisch auf kleinstem Raum, leise und fast nur mit Gras, Heu und Ästen zu füttern. Eine Häsin bringt im Jahr 20 und mehr Junge. Sie brauchen Schutz vor Hitze, Nässe und Raubtieren.",
    brauchst: ["Stall oder Gehege mit Rückzug", "Engmaschiges Gitter", "Heu", "Grünfutter und Äste", "Tränke", "Stroh"],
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
          "Boden trocken mit Stroh. Urin zieht nach unten, nasse Einstreu gibt wunde Läufe. Zweimal pro Woche misten.",
          "Im Freigehege: Gitter 50 cm eingraben oder Platten am Rand, sonst graben sie sich hinaus und der Fuchs sich hinein. Oben abdecken gegen Greifvögel und Marder.",
          "Hitze ist gefährlicher als Kälte. Ab etwa 25 Grad brauchen sie Schatten und Durchzug, über 30 Grad können sie am Hitzschlag sterben. Stall nie in die pralle Sonne stellen.",
          "Frost ertragen sie gut, wenn der Stall trocken, windgeschützt und voll Stroh ist.",
        ],
      },
      {
        titel: "Futter und Wasser",
        punkte: [
          "Heu ist das Grundfutter und muss immer da sein. Es hält Darm und Zähne gesund, die Zähne wachsen ein Leben lang.",
          "Dazu Gras, Löwenzahn, Klee in kleinen Mengen, Rüebli samt Kraut, Runkeln, Topinambur, Gemüseabfälle und Äste von Hasel, Weide und Obstbäumen.",
          "Neues Grünfutter langsam über eine Woche steigern, besonders im Frühling. Der Darm muss sich umstellen, sonst gibt es Blähungen und Durchfall, und daran sterben Kaninchen schnell.",
          "Gras frisch und locker geben. Auf einem Haufen erwärmtes, gärendes oder gefrorenes Grünfutter nicht verfüttern. Rasenschnitt aus dem Mäher gärt innert Stunden.",
          "Säugende Häsinnen und Jungtiere wachsen besser mit einer Handvoll Hafer oder Gerste am Tag.",
          "Wasser brauchen sie immer, auch bei Grünfutter. Im Winter zweimal täglich, weil es gefriert.",
          "Kaninchen fressen einen Teil ihres weichen Kots direkt vom After. Das ist normal und nötig, so nutzen sie ihr Futter zweimal.",
        ],
      },
      {
        titel: "Nachwuchs",
        text: "Die Häsin kommt zum Bock in sein Abteil, nie umgekehrt, sonst verteidigt sie ihr Revier. Nach dem Decken fällt der Bock zur Seite, dann nimmst du sie wieder heraus. 31 Tage später wirft sie. Ein paar Tage vorher trägt sie Heu zusammen und rupft sich Bauchwolle für das Nest aus. Gib ihr dafür eine ruhige, dunkle Ecke oder eine Kiste und viel Stroh. Die Jungen kommen nackt und blind zur Welt. Die Mutter säugt nur ein- bis zweimal am Tag kurz, sie sitzt nicht bei ihnen, und das ist richtig so. Schau am ersten Tag einmal kurz ins Nest und nimm tote Junge heraus, dann lass sie in Ruhe. Mit drei Wochen kommen sie heraus und beginnen zu fressen. Absetzen mit sechs bis acht Wochen, Böcke und Häsinnen spätestens mit zehn bis zwölf Wochen trennen. Der Häsin zwischen den Würfen Pause gönnen, sie kann am Tag der Geburt wieder trächtig werden.",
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
          "Am einfachsten kommst du zu Bienen über einen Ableger oder einen Schwarm von einem Imker in der Nähe. Lass dir eine Saison lang zeigen, wie er arbeitet. Das ersetzt kein Text.",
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
      "Bienenstiche können einen allergischen Schock auslösen, auch bei Menschen, die früher nie reagiert haben. Zeichen: Ausschlag am ganzen Körper, Schwellung im Gesicht oder Hals, Atemnot, Schwindel, Kollaps. Sofort hinlegen, Beine hoch, bei Atemnot sitzend. Wer eine Notfallspritze hat, setzt sie jetzt. Mehr dazu im Kapitel «Medizin». Stiche im Mund oder Rachen und sehr viele Stiche auf einmal sind ebenfalls Notfälle.",
      "Stachel sofort mit dem Fingernagel wegkratzen, nicht quetschen. Danach kühlen.",
      "Kein Honig für Kinder unter einem Jahr. Er kann Keime enthalten, die bei Säuglingen eine lebensgefährliche Lähmung auslösen (Säuglingsbotulismus). Kochen macht ihn nicht sicher.",
      "Ameisensäure und Oxalsäure, falls du noch welche hast, verätzen Haut, Augen und Lunge. Nur im Freien, mit Handschuhen und Brille, mit dem Rücken zum Wind, Wasser zum Spülen bereit. Nie behandeln, solange Honigwaben für die Ernte im Volk sind. Menge und Dauer hängen von Mittel, Kastengrösse und Temperatur ab: Halt dich an die Packungsbeilage. Fehlt sie, frag jemanden, der schon damit gearbeitet hat, und rate nicht.",
      "Nie fremden Honig oder fremde Waben an Bienen füttern. Darin können Faulbrutsporen stecken. Befallene Waben und Kästen nicht weitergeben. Bei Verdacht nichts mehr vom Stand wegbringen.",
    ],
    tipp: "Die meisten Stiche holst du dir, wenn du es eilig hast. Bienen merken Hektik schneller als jede Schwiegermutter. Atme durch, puste nie in den Kasten und arbeite, als hättest du den ganzen Tag Zeit.",
  },
};
