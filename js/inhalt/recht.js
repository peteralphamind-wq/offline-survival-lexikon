// Artikel für das Kapitel «recht». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
const KEINE_BERATUNG = 'Das ist ein Überblick und keine Rechtsberatung. Vieles regeln Kantone und Gemeinden verschieden, und Regeln ändern sich. Frag in normalen Zeiten nach, bevor du etwas tust.';

export default {
  'schweiz-jagdrecht-und-fallen': {
    kurz: 'Jagen darf in der Schweiz nur, wer ausgebildet ist und eine kantonale Berechtigung hat. Schlingen und fast alle Fallen sind für alle verboten.',
    abschnitte: [
      {
        titel: 'Vorweg: aus der Zeit mit Behörden',
        text: 'Was hier steht, ist der Stand aus der Zeit, als es Ämter, Wildhüter und Gerichte gab. Die Regeln haben einen Sinn, der auch ohne sie gilt: Wer in der Schonzeit jagt, Muttertiere nimmt oder mehr holt, als nachwächst, hat nächstes Jahr nichts mehr. Und ein Tier in der Schlinge leidet lange. Macht mit den Nachbarn ab, wer wo wie viel jagt.',
      },
      {
        titel: 'Wer jagen darf',
        punkte: [
          'Der Bund gibt den Rahmen vor (Jagdgesetz): welche Tiere geschützt sind, welche gejagt werden dürfen, Schonzeiten, verbotene Mittel. Alles Weitere regeln die Kantone.',
          'Wer jagen will, braucht eine bestandene Jagdprüfung. Die Ausbildung dauert je nach Kanton ein bis zwei Jahre, mit Theorie, Praxis und Schiessnachweis.',
          'Dazu kommt die Berechtigung: In Patentkantonen (zum Beispiel Graubünden, Wallis, Bern) löst du ein Patent beim Kanton. In Revierkantonen (zum Beispiel Zürich, Aargau, St. Gallen) pachtet eine Jagdgesellschaft das Revier von Gemeinde oder Kanton, und du musst dort Mitglied oder Gast sein.',
          'Im Kanton Genf jagen Private gar nicht. Dort regulieren staatliche Wildhüter den Bestand.',
          'Wild gehört nicht dem, der es findet. Auch tot aufgefundene oder angefahrene Tiere darfst du nicht mitnehmen.',
          'Geschützt ist jedes Wildtier, das das Jagdgesetz nicht ausdrücklich als jagdbar nennt: zum Beispiel Eichhörnchen, Biber, Luchs, Wolf, alle Greifvögel und Eulen und fast alle Singvögel. Igel, Fledermäuse, Frösche, Kröten, Molche, Schlangen und Eidechsen schützt das Naturschutzrecht.',
        ],
      },
      {
        titel: 'Fallen und verbotene Mittel',
        punkte: [
          'Verboten für alle, auch für Jäger: Schlingen, Schlagfallen und Tellereisen, Leimruten, Netze, Gift, Sprengstoff.',
          'Erlaubt sind nur Kastenfallen für den Lebendfang, und nur für Berechtigte nach kantonalen Regeln. Sie müssen täglich kontrolliert werden.',
          'Mäuse- und Rattenfallen in Haus, Stall und Garten sind keine Jagd und erlaubt. Sie müssen sofort töten. Leimfallen, an denen Tiere kleben bleiben, sind es nicht.',
          'Wer auf seinem Grundstück Schaden durch Marder, Fuchs oder Dachs hat, wendet sich an den Wildhüter oder Jagdaufseher. Was Grundeigentümer selbst tun dürfen, ist kantonal sehr verschieden.',
        ],
      },
      {
        titel: 'Fischen',
        punkte: [
          'Auch Fischen ist kantonal geregelt und braucht in der Regel ein Patent oder eine Tageskarte.',
          'Für längere Patente verlangen die Kantone einen Sachkundenachweis: einen kurzen Kurs über Fische, Gesetz und tierschonendes Töten.',
          'An einigen grösseren Seen gilt ein Freiangelrecht: vom Ufer aus mit einer einfachen Rute ohne Patent. Die Auflagen sind kantonal verschieden (oft nur eine Rute, einfacher Haken, natürlicher Köder, teils eine Gratiskarte oder der Sachkundenachweis). Wo es gilt, sagt dir das kantonale Fischereiamt.',
          'Es gibt Schonzeiten und Mindestmasse je nach Fischart und Gewässer. Reusen, Netze und Legeleinen sind in der Regel Berufsfischern vorbehalten. Auch der Krebsfang ist kantonal geregelt und braucht eine Bewilligung, selbst bei eingeschleppten Arten wie dem Signalkrebs. Die drei einheimischen Arten (Edelkrebs, Dohlenkrebs, Steinkrebs) sind bedroht und vielerorts ganz geschützt. Krebse nie lebend in ein anderes Gewässer bringen: So verschleppst du die Krebspest.',
        ],
      },
      {
        titel: 'Was droht, und der Notstand',
        text: 'Wilderei, also Jagen ohne Berechtigung, in der Schonzeit, auf geschützte Tiere oder mit verbotenen Mitteln, ist ein Vergehen. Es drohen Geldstrafe oder Freiheitsstrafe, dazu Schadenersatz für das Tier. Leidet ein Tier, kommt Tierquälerei dazu. Das Strafgesetzbuch kennt den Notstand: Wer eine unmittelbare Gefahr für Leib und Leben nicht anders abwenden kann, handelt unter Umständen rechtmässig oder wird milder bestraft. Das ist eine enge Ausnahme für echte Lebensgefahr und kein Freipass. Solange du Hilfe holen, ein Dorf erreichen oder etwas anderes essen kannst, greift sie nicht.',
      },
      {
        titel: 'Wo nachfragen',
        punkte: [
          'Kantonales Amt für Jagd und Fischerei (heisst je nach Kanton etwas anders).',
          'Wildhüter oder Jagdaufseher deiner Region. Die Gemeinde hat die Nummer.',
          'Kantonaler Jagdverband für Ausbildung und Prüfung.',
          'Bei Wildunfall oder verletztem Wild: Polizei 117. Einen Wildunfall musst du melden.',
        ],
      },
    ],
    achtung: [
      KEINE_BERATUNG,
      'Fass verletzte oder zahm wirkende Wildtiere nicht an. Sie können beissen und Krankheiten übertragen. Melden und Abstand halten.',
    ],
    tipp: 'Wildhüter reden meist gern über ihr Revier. Ein Kaffee mit dem Wildhüter bringt dir mehr über die Tiere vor deiner Tür bei als jedes Buch, und du hast dann eine Nummer, die du im Ernstfall kennst.',
  },

  'feuer-im-wald-verbote-und-ausnahmen': {
    kurz: 'Ein Feuer im Wald ist an den meisten Orten erlaubt, solange kein Feuerverbot gilt. Bei Trockenheit verhängen Kantone und Gemeinden Verbote, und für Schäden haftest du.',
    abschnitte: [
      {
        titel: 'Vorweg: aus der Zeit mit Behörden',
        text: 'Was hier steht, ist der Stand aus der Zeit, als es Ämter, Warnstufen und eine Feuerwehr gab. Der Sinn dahinter gilt weiter, und strenger als je: Feuer im trockenen Wald ist tödlich, und es kommt niemand mehr löschen. Die Gefahr schätzt du jetzt selbst ein, siehe «Brandschutz» im Kapitel «Feuer».',
      },
      {
        titel: 'Grundregel',
        text: 'Ein schweizweites Verbot, im Wald Feuer zu machen, gibt es nicht. Ob und wo du darfst, regeln Kantone und Gemeinden, und einige sind deutlich strenger als andere, vor allem auf der Alpensüdseite. Im Nationalpark ist Feuer ganz verboten, in Naturschutzgebieten fast immer. Wo es erlaubt ist, gilt: am besten eine bestehende, befestigte Feuerstelle benutzen, das Feuer nie allein lassen und ganz löschen.',
      },
      {
        titel: 'Gefahrenstufen',
        tabelle: {
          kopf: ['Stufe', 'Gefahr', 'Was das heisst'],
          zeilen: [
            ['1', 'gering', 'Feuer überwachen, Funken sofort löschen'],
            ['2', 'mässig', 'dazu: nichts Glimmendes wegwerfen'],
            ['3', 'erheblich', 'nur feste Feuerstellen, bei Wind keines'],
            ['4', 'gross', 'meist Verbot im Wald und in Waldesnähe'],
            ['5', 'sehr gross', 'kein Feuer im Freien, meist Totalverbot'],
          ],
        },
      },
      {
        titel: 'Feuerverbot',
        punkte: [
          'Die Stufe ist eine Warnung des Bundes und führt nicht von selbst zu einem Verbot. Verbindlich ist, was Kanton oder Gemeinde anordnen. Das kann schon bei Stufe 3 kommen.',
          'Feuerverbot im Wald und in Waldesnähe: kein Feuer im Wald und in einem Abstand davon, den der Kanton festlegt, oft 50 bis 200 Meter.',
          'Absolutes Feuerverbot im Freien: nirgends draussen Feuer, auch nicht im Garten, meist auch kein Feuerwerk.',
          'Ob fest gebaute Grillstellen, Gasgrill und Gaskocher ausgenommen sind, steht in der jeweiligen Verfügung. Nicht raten, nachlesen.',
          'Ein Verbot gilt, bis es ausdrücklich aufgehoben wird. Ein Gewitter hebt es nicht auf.',
        ],
      },
      {
        titel: 'Wenn Feuer erlaubt ist',
        punkte: [
          'Bestehende Feuerstelle nehmen. Sonst nackter Boden oder Steine, weg von Stämmen, Wurzeln, dürrem Gras und überhängenden Ästen.',
          'Bei starkem Wind kein Feuer, auch ohne Verbot.',
          'Nur dürres Holz vom Boden nehmen. Keine Äste abbrechen, keine Bäume fällen: Der Wald gehört jemandem.',
          'Keinen Abfall verbrennen. Das ist verboten und stinkt zu Recht.',
          'Zum Schluss mit Wasser löschen und umrühren, bis du die Hand in die Asche legen kannst.',
        ],
      },
      {
        titel: 'Was dich ein Fehler kostet',
        text: 'Wer ein Feuerverbot missachtet, zahlt eine Busse. Wer durch Unachtsamkeit einen Brand auslöst, macht sich strafbar, auch ohne Absicht, und haftet für den Schaden: Löscheinsatz, Wald, Gebäude. Das kann ein Leben lang nicht abzuzahlen sein. In echter Not, etwa bei Unterkühlung, geht ein Leben vor. Dann machst du das kleinste Feuer, das reicht, am sichersten Platz, und löschst es ganz.',
      },
      {
        titel: 'Wo nachsehen',
        punkte: [
          'Aktuelle Lage: Waldbrandgefahr-Karte des Bundes und die Wetter-App von MeteoSchweiz. Schau nach, solange du Netz hast.',
          'Vor Ort: Tafeln am Waldeingang, an Parkplätzen und Feuerstellen.',
          'Gemeindekanzlei, Revierförster oder kantonales Forstamt.',
          'Wenn es brennt: Feuerwehr 118.',
        ],
      },
    ],
    achtung: [
      KEINE_BERATUNG,
      'Ohne Netz und ohne Auskunft: Hat es wochenlang nicht richtig geregnet, raschelt das Laub und knackt das Gras, dann behandle es wie ein Feuerverbot.',
      'Ein Feuer auf Waldboden kann im Humus und in Wurzeln unsichtbar weiterglimmen und Tage später ausbrechen. Darum nie auf dickem Nadel- oder Torfboden feuern.',
    ],
    tipp: 'Schau dir die offiziellen Feuerstellen in deiner Umgebung an, bevor du sie brauchst. Die Gemeinde hat sie dort gebaut, wo wenig passieren kann, und oft liegt sogar Holz bereit.',
  },

  'wildpflanzen-sammeln-was-ist-erlaubt': {
    kurz: 'Wald und Weide darfst du betreten und Beeren, Pilze und Kräuter für den eigenen Bedarf sammeln. Grenzen setzen geschützte Arten, Schutzgebiete und kantonale Pilzregeln.',
    abschnitte: [
      {
        titel: 'Vorweg: aus der Zeit mit Behörden',
        text: 'Was hier steht, ist der Stand aus der Zeit, als es Ämter und Kontrollen gab. Der Sinn dahinter gilt auch ohne sie: Nimm nur so viel, dass Pflanzen und Pilze nächstes Jahr wieder da sind, lass Seltenes stehen und teil die Sammelplätze mit den anderen, die davon leben.',
      },
      {
        titel: 'Das Jedermannsrecht',
        text: 'Das Zivilgesetzbuch erlaubt allen, Wald und Weide zu betreten und wildwachsende Beeren, Pilze und Ähnliches im ortsüblichen Umfang mitzunehmen, auch wenn der Boden jemand anderem gehört. Ortsüblich heisst: so viel, wie man für sich und die Familie braucht. Ein Körbchen, nicht der Kofferraum. Wer zum Verkaufen sammelt, braucht eine Bewilligung des Kantons.',
      },
      {
        titel: 'Was du darfst',
        punkte: [
          'Wald und Weiden zu Fuss betreten, auch abseits der Wege, solange kein Schutzgebiet oder Verbot besteht.',
          'Beeren, Nüsse, Pilze, Bärlauch, Brennnesseln und andere häufige Wildkräuter für den Eigenbedarf pflücken.',
          'Einen Handstrauss nicht geschützter Blumen mitnehmen.',
          'Tannzapfen und etwas dürres Holz vom Boden nehmen ist vielerorts geduldet. Ein Recht darauf hast du aber nicht, frag den Förster.',
        ],
      },
      {
        titel: 'Was nicht geht',
        punkte: [
          'Geschützte Pflanzen pflücken, ausgraben oder beschädigen. Dazu gehören alle wilden Orchideen und viele Alpenblumen. Die Kantone schützen zusätzlich weitere Arten, je nach Kanton etwa Edelweiss, Enziane oder Alpenrosen.',
          'In Naturschutzgebieten sammeln oder die Wege verlassen, wo es die Tafel am Eingang verbietet (das ist die Regel). Im Nationalpark darfst du gar nichts mitnehmen.',
          'Pflanzen mit der Wurzel ausreissen oder ganze Bestände abernten.',
          'Durch hohes Gras, Äcker und Kulturen laufen. Das Betretungsrecht gilt für Wald und Weide, nicht für die Heuwiese vor dem Schnitt und nicht für den Garten.',
          'Obst von Bäumen, Nüsse vom Hofbaum, Gemüse vom Feld: Das gehört dem Bauern, auch wenn es am Boden liegt. Fragen kostet nichts.',
          'Äste absägen, Rinde schälen, Bäume anzapfen oder fällen.',
        ],
      },
      {
        titel: 'Pilze: kantonal sehr verschieden',
        punkte: [
          'Jeder Kanton regelt es anders, manche überlassen es den Gemeinden (St. Gallen), andere haben gar keine Grenze (Aargau, Baselland).',
          'Graubünden: höchstens 2 kg pro Person und Tag, vom 1. bis 10. jedes Monats gar nicht, und keine Sammelgruppen von mehr als drei Personen ausser Familien.',
          'Zürich: höchstens 1 kg pro Person und Tag, Schontage ebenfalls vom 1. bis 10. des Monats.',
          'Bern und Freiburg: 2 kg pro Person und Tag ohne Schontage. In Freiburg nur von 7 bis 20 Uhr.',
          'Die Regeln stehen bei der Gemeinde, beim kantonalen Amt für Wald oder Natur und bei der amtlichen Pilzkontrolle.',
          'Zeig unbekannte Pilze in normalen Zeiten immer der Pilzkontrollstelle. Das ist meist gratis.',
        ],
      },
      {
        titel: 'Rücksichtsvoll sammeln',
        punkte: [
          'Höchstens ein Drittel von einem Bestand nehmen, den Rest stehen lassen.',
          'Nur nehmen, was du sicher kennst und heute oder morgen verarbeitest.',
          'Blätter und Triebe schneiden statt reissen. Wurzeln nur von häufigen Pflanzen und nur vereinzelt.',
          'Im Frühling und Frühsommer Hunde an die Leine und nicht durchs Dickicht: Dort liegen Jungtiere und brüten Vögel. Viele Kantone schreiben die Leine im Wald und am Waldrand vor, meist vom 1. April bis 31. Juli (so im Aargau, in Solothurn und in beiden Basel).',
          'Wildruhezonen im Winter nicht betreten. Sie sind markiert.',
        ],
      },
    ],
    achtung: [
      KEINE_BERATUNG,
      'Erlaubt heisst nicht essbar. Das Gesetz schützt die Pflanze, nicht dich. Zum Erkennen siehe die Kapitel «Anbau» und «Medizin» (Giftpflanzen).',
      'Welche Arten in deinem Kanton geschützt sind, weiss die kantonale Naturschutzfachstelle. Wenn du eine seltene, auffällige Blume nicht kennst, lass sie stehen.',
    ],
    tipp: 'Wer den Bauern fragt, ob er das Fallobst unter dem alten Hochstamm haben darf, bekommt meistens ein Ja, oft eine Leiter dazu und manchmal einen Nachbarn fürs Leben.',
  },

  'tierschutzgesetze-bei-schlachtung': {
    kurz: 'Ein Tier darf in der Schweiz nur töten, wer es kann, und nur nach vorheriger Betäubung. Hausschlachtung für den eigenen Tisch ist eng begrenzt.',
    abschnitte: [
      {
        titel: 'Vorweg: aus der Zeit mit Behörden',
        text: 'Was hier steht, ist der Stand aus der Zeit, als es Ämter, Tierärzte und Schlachthöfe gab. Der Sinn dahinter gilt auch ohne sie: Ein Tier soll nicht leiden. Es tötet, wer es kann, schnell und mit Betäubung, und sauberes Arbeiten schützt alle, die das Fleisch essen.',
      },
      {
        titel: 'Die drei Grundsätze',
        punkte: [
          'Betäubung: Ein Wirbeltier muss vor dem Töten betäubt werden, also sofort bewusstlos sein, bevor es entblutet wird. Schlachten von Säugetieren ohne Betäubung ist verboten.',
          'Fachkunde: Töten dürfen nur Personen, die es gelernt haben, unter Anleitung von jemandem mit Erfahrung, und die es sicher beherrschen.',
          'Kein unnötiges Leid: Niemand darf einem Tier ungerechtfertigt Schmerzen, Leiden oder Angst zufügen. Das gilt auch für den Weg zur Schlachtung und das Festhalten.',
        ],
      },
      {
        titel: 'Wo geschlachtet wird',
        punkte: [
          'Rinder, Schweine, Schafe, Ziegen und Pferde werden grundsätzlich in bewilligten Schlachtbetrieben geschlachtet, mit amtlicher Kontrolle von Tier und Fleisch.',
          'Fleisch, das du verkaufen oder weitergeben willst, muss aus einem solchen Betrieb kommen und kontrolliert sein.',
          'Hof- und Weidetötung sind möglich, brauchen aber eine Bewilligung des Kantons und geschultes Personal.',
          'Dein Metzger im Dorf oder ein Lohnschlachtbetrieb schlachtet auch einzelne Tiere von Hobbyhaltern.',
        ],
      },
      {
        titel: 'Hausschlachtung für dich selbst',
        punkte: [
          'Eigengebrauch heisst: für deinen Haushalt und die engste Familie. Nicht verkaufen, nicht verschenken, nicht in der Beiz auftischen.',
          'Geflügel und Kaninchen aus eigener Haltung darfst du dafür zu Hause schlachten, wenn du es gelernt hast: erst betäuben, dann sofort entbluten.',
          'Geflügel bis 5 kg, Tauben und Wachteln: Als Betäubung gilt ein kräftiger, gezielter Schlag auf den Kopf mit einem harten Gegenstand. Er tötet nicht sicher, darum gleich danach den Hals durchtrennen.',
          'Kaninchen: Kopf- oder Genickschlag ist bei der Schlachtung nicht zulässig. Der Kopfschlag gilt nur bei Jungtieren bis 1,5 kg als Betäubung. Schlachtreife Tiere brauchen ein Bolzenschuss- oder Schussschlaggerät für Kleintiere.',
          'Schwein, Schaf, Ziege, Rind: für den Eigengebrauch nur auf dem Betrieb, auf dem das Tier lebt. Dort sind Schlachtbetrieb und amtliche Fleischkontrolle nicht vorgeschrieben, Betäubung (Bolzen- oder Kugelschuss, beim Schwein auch Strom) und Fachkunde aber genauso. Manche Kantone verlangen eine Meldung, frag das Veterinäramt.',
          'Ohne Fleischkontrolle untersucht niemand dein Schwein auf Trichinen. Frag das Veterinäramt nach einer freiwilligen Untersuchung und gar das Fleisch immer ganz durch.',
          'Schlachtabfälle gehören in die Tierkörpersammelstelle der Gemeinde, nicht in den Kompost, den Bach oder den Wald. Einzelne kleine Tiere bis 10 kg darfst du auf eigenem Grund vergraben.',
        ],
      },
      {
        titel: 'Fische, Krebse, Wild',
        punkte: [
          'Fische musst du nach dem Fang sofort betäuben und töten. Darum der Sachkundenachweis für Angler.',
          'Auch Krebse und Hummer müssen vor dem Töten betäubt werden. Der Bund empfiehlt dafür die Betäubung mit Strom in einem eigens gebauten Gerät, danach sofort töten: kochen oder die Nervenzentren mit der Klinge zerstören. Unbetäubt in kochendes Wasser ist seit 2018 verboten.',
          'Wild erlegen und versorgen dürfen nur Jagdberechtigte.',
          'Ein schwer verletztes oder leidendes Tier soll rasch erlöst werden, aber von jemandem, der es kann: Tierarzt, Wildhüter, Polizei (117), Metzger.',
        ],
      },
      {
        titel: 'Tiere halten: Pflichten',
        punkte: [
          'Anmelden: Wer Geflügel (auch nur drei Hennen), Bienen, Schafe, Ziegen, Rinder, Schweine oder Pferde hält, registriert die Haltung beim Kanton. Kaninchen gehören nicht dazu.',
          'Kennzeichnen: Rinder, Schafe und Ziegen tragen zwei Ohrmarken, Schweine eine. Geburt, Zugang, Abgang und Tod werden der Tierverkehrsdatenbank gemeldet, und wer Tiere verstellt, braucht ein Begleitdokument.',
          'Seuchen melden: Bei Verdacht sofort den Tierarzt rufen, bei Bienen den Bieneninspektor (Faulbrut, Sauerbrut). Schafhaltungen, auch kleine, werden seit Oktober 2024 jeden Winter auf Moderhinke untersucht.',
          'Eingriffe: Enthornen und Kastrieren sind nur unter Schmerzausschaltung erlaubt. Halter dürfen das nur bei ganz jungen Tieren und nur mit Kurs und Sachkundenachweis selbst tun, sonst macht es der Tierarzt. Federn am lebenden Tier rupfen ist verboten.',
          'Futter: Küchen- und Speisereste dürfen seit 2011 nicht mehr an Schweine und andere Nutztiere verfüttert werden.',
          'Haltung: Gesellige Tiere dürfen nicht allein gehalten werden. Die verbindlichen Mindestmasse für Stall und Auslauf stehen in der Tierschutzverordnung, die Zahlen im Kapitel «Tiere» sind Faustwerte. Der Bund (Bundesamt für Lebensmittelsicherheit und Veterinärwesen) hat pro Tierart ein Merkblatt, und ab einer gewissen Tierzahl brauchst du einen Sachkundenachweis.',
        ],
      },
      {
        titel: 'Lernen, bevor du es brauchst',
        text: 'Wer Hühner oder Kaninchen hält, sollte das Schlachten einmal richtig lernen: bei einem Kleintierzüchterverein, einem Geflügelkurs oder beim Metzger. Dort übst du Betäubung und Entbluten unter Aufsicht, und genau das meint das Gesetz mit fachkundig. Wer es nie gelernt hat, bringt das Tier zum Metzger. Zur Haltung und Verarbeitung siehe die Kapitel «Tiere» und «Tierprodukte».',
      },
      {
        titel: 'Was droht',
        text: 'Wer ein Tier quält, misshandelt oder auf qualvolle Art tötet, begeht ein Vergehen und riskiert Geldstrafe oder Freiheitsstrafe, dazu oft ein Tierhalteverbot. Auch Fahrlässigkeit ist strafbar: «Ich wusste nicht, wie es geht» schützt nicht.',
      },
    ],
    achtung: [
      KEINE_BERATUNG,
      'Auskunft gibt das kantonale Veterinäramt. Es ist auch für Bewilligungen und für Meldungen bei Tierquälerei zuständig.',
      'Fleisch von kranken, verendeten oder unbekannt gestorbenen Tieren nicht essen und nicht verfüttern. Bei Verdacht auf eine Seuche sofort den Tierarzt rufen.',
    ],
    tipp: 'Die Betäubung ist nicht Bürokratie, sondern der Teil, der für das Tier zählt. Wer sie einmal sauber gelernt hat, schläft danach auch selber besser.',
  },
};
