// Artikel für das Kapitel «seele». Schlüssel = Slug des Themas (siehe tools/pruefen.mjs).
export default {
  'schock-erkennen-und-behandeln': {
    kurz: '«Schock» meint zwei verschiedene Dinge: den Kreislaufschock (der Körper bekommt zu wenig Blut, lebensgefährlich) und den seelischen Schock nach einem schlimmen Erlebnis. Prüf immer zuerst den Körper.',
    abschnitte: [
      {
        titel: 'Welcher Schock ist es?',
        tabelle: {
          kopf: ['Merkmal', 'Kreislaufschock', 'Seelischer Schock'],
          zeilen: [
            ['Haut', 'blass, kalt, feucht', 'meist normal warm'],
            ['Puls', 'schnell und schwach', 'schnell, aber kräftig'],
            ['Verlauf', 'wird schlechter', 'wird mit Ruhe besser'],
            ['Auslöser', 'Blutung, Verletzung, Allergie, Verbrennung', 'Schreck, Unfall, Verlust'],
          ],
        },
      },
      {
        titel: 'Kreislaufschock erkennen',
        punkte: [
          'Blasse, graue Haut, kalter Schweiss auf Stirn und Oberlippe.',
          'Puls am Handgelenk schnell (über 100 Schläge pro Minute) und kaum zu spüren.',
          'Schnelle, flache Atmung, Frieren, Zittern, starker Durst.',
          'Zuerst unruhig und ängstlich, später still, schläfrig, verwirrt.',
          'Nagelprobe: Fingernagel 5 Sekunden drücken. Bleibt er länger als 2 Sekunden weiss, ist das ein Warnzeichen (bei kalten Händen nicht verlässlich).',
        ],
      },
      {
        titel: 'Kreislaufschock behandeln',
        schritte: [
          'Sichtbare Blutung sofort stoppen: fest draufdrücken, Druckverband (siehe «Wunden und Blutungen»).',
          'Jemanden aus der Gruppe rufen, der Decken und Wasser bringt. Du selbst bleibst bei der Person.',
          'Flach auf den Rücken legen, auf eine Unterlage, nicht auf den nackten Boden.',
          'Nur wenn sicher nichts verletzt ist (zum Beispiel nach einem Kreislaufkollaps): Beine 20 bis 30 cm hochlagern, etwa auf einen Rucksack. Das hilft nur kurz. Nach einem Unfall bleiben die Beine flach.',
          'Warm halten: Decke oder Jacke unter und über die Person, Mütze, lauwarme Flaschen im Tuch an den Rumpf.',
          'Trinken: nur wenn die Person wach und klar ist, sicher schluckt, nicht erbricht und der Bauch nicht verletzt ist. Dann alle paar Minuten einen Schluck Wasser oder Trinklösung (siehe «Verdauung und Magen»). Sonst nur die Lippen befeuchten.',
          'Dableiben, ruhig reden, alle paar Minuten Atmung, Puls und Ansprechbarkeit prüfen. Besser: Puls wird langsamer und kräftiger, Haut wärmer, die Person klarer. Schlechter: Puls schneller und schwächer, sie wird still und schläfrig.',
          'Reagiert die Person nicht mehr, atmet aber: in die Seitenlage drehen. Atmet sie nicht normal: Herzdruckmassage, 100 bis 120 Mal pro Minute, mitten auf dem Brustkorb (siehe «Erste Hilfe ohne Werkzeug»).',
        ],
      },
      {
        titel: 'Wann die Beine nicht hochkommen',
        punkte: [
          'Nach jedem Unfall und bei jeder Verletzung: flach lassen. Hochlagern ist nur sinnvoll, wenn keine Verletzung im Spiel ist.',
          'Kopfverletzung: flach lagern, Oberkörper leicht erhöht.',
          'Brustverletzung, Atemnot, Verdacht auf Herzproblem: Oberkörper erhöht, halb sitzend, anlehnen lassen.',
          'Bauchverletzung: Rückenlage, Knie angewinkelt mit einer Rolle darunter.',
          'Verdacht auf gebrochenes Bein, Becken oder verletzten Rücken: nicht bewegen, so lassen wie gefunden und warm halten.',
        ],
      },
      {
        titel: 'Seelischen Schock erkennen',
        text: 'Nach einem Unfall, einer Todesnachricht oder grosser Gefahr reagieren viele Menschen heftig, obwohl sie körperlich unverletzt sind. Sie stehen starr da, wirken wie hinter Glas, zittern, weinen, lachen unpassend, laufen ziellos herum oder reden ohne Pause. Manche funktionieren wie ein Roboter und brechen erst Stunden später ein. Das ist keine Schwäche und kein Verrücktwerden, sondern eine normale Reaktion auf etwas Unnormales. Sie lässt meist innert Stunden bis weniger Tage nach.',
      },
      {
        titel: 'Seelischen Schock behandeln',
        schritte: [
          'Weg von der Gefahr und weg vom Anblick: ein paar Meter zur Seite, Rücken zum Geschehen.',
          'Auf Verletzungen prüfen. Wer unter Schock steht, spürt Schmerzen oft nicht.',
          'Hinsetzen lassen, Decke oder Jacke um die Schultern.',
          'Dableiben. Sag deinen Namen und was passiert: «Ich bin Reto. Ich bleibe bei dir. Du bist jetzt in Sicherheit.»',
          'Kurze, einfache Sätze. Nichts versprechen, was du nicht weisst. Schweigen aushalten.',
          'Eine kleine Aufgabe geben: «Halt bitte die Lampe.» Etwas tun können holt Menschen zurück.',
          'Wenn die Person sicher unverletzt ist: Wasser oder warmen Tee in kleinen Schlucken anbieten.',
          'In den nächsten Stunden nicht allein lassen, nicht allein losziehen lassen und keine Arbeit mit Axt, Feuer oder in der Höhe geben.',
        ],
      },
    ],
    achtung: [
      'Im Zweifel immer wie einen Kreislaufschock behandeln. Innere Blutungen sieht man nicht, und ein Kreislaufschock kann sich über eine Stunde oder länger schleichend entwickeln.',
      'Ein Kreislaufschock geht nicht von selbst vorbei, solange die Ursache weiterläuft. Gibt es noch ärztliche Hilfe: sofort holen. Eine Blutung nach aussen kannst du stoppen, Flüssigkeit nach Verbrennung oder Durchfall kannst du schluckweise ersetzen. Eine Blutung nach innen kann nur eine Operation stillen. Dann bleibt: flach und ruhig lagern, warm halten, beruhigen, dabeibleiben.',
      'Zum Trinken: Früher galt «nichts geben», weil eine Operation bevorstand. Ohne Operation und ohne Infusion ist schluckweises Trinken der einzige Weg, verlorene Flüssigkeit zu ersetzen. Nie einflössen, nie bei Benommenheit, und bei Verdacht auf eine Bauchverletzung nur die Lippen befeuchten.',
      'Schock nach Insektenstich, Essen oder Medikament mit Schwellung im Gesicht, Hautausschlag oder Atemnot ist ein allergischer Schock. Hat die Person noch eine Notfallspritze (Adrenalin-Pen), hilf ihr sofort, sie in den äusseren Oberschenkel zu setzen. Sonst: bei Atemnot sitzen lassen, bei Schwindel flach mit erhöhten Beinen, dabeibleiben.',
      'Kein Alkohol, kein Tabak, keine fremden Beruhigungsmittel, weder beim körperlichen noch beim seelischen Schock.',
      'Seelischer Schock: Spricht jemand davon, nicht mehr leben zu wollen, erkennt er dich oder die Umgebung nicht mehr oder bleibt er über Stunden nicht ansprechbar, bleibt ab jetzt immer jemand bei ihm, auch nachts. Mehr dazu im Artikel «Trauma nach Unfällen».',
    ],
    tipp: 'Der ruhigste Mensch am Platz ist ansteckend. Bevor du zu jemandem hingehst, atme selbst einmal lang aus. Das dauert vier Sekunden und macht dich für die nächste Stunde brauchbarer.',
    stichworte: ['blass', 'kalter Schweiss', 'schwacher Puls', 'Kreislauf', 'kollabiert', 'umgekippt', 'unter Schock', 'steht starr da', 'zittert'],
  },

  'panikattacken-beruhigen': {
    kurz: 'Eine Panikattacke fühlt sich an wie Sterben, ist aber ungefährlich und geht vorbei, meist innert 10 bis 30 Minuten. Am schnellsten hilft: länger ausatmen als einatmen und die Sinne auf das Hier und Jetzt richten.',
    schritte: [
      'Hinsetzen oder anlehnen, Füsse fest auf den Boden.',
      'Durch die Nase einatmen und dabei langsam bis 4 zählen.',
      'Durch leicht geschlossene Lippen ausatmen, als würdest du eine Kerze zum Flackern bringen, und dabei bis 6 zählen.',
      'Das zehn Runden lang wiederholen, etwa zwei Minuten. Das lange Ausatmen ist die Bremse, nicht das tiefe Einatmen.',
      'Dann die 5-4-3-2-1-Übung: Nenne laut 5 Dinge, die du siehst.',
      '4 Dinge, die du spürst (Boden unter den Füssen, Stoff auf der Haut).',
      '3 Dinge, die du hörst.',
      '2 Dinge, die du riechst.',
      '1 Ding, das du schmeckst. Danach noch einmal lang ausatmen.',
    ],
    abschnitte: [
      {
        titel: 'Woran du Panik erkennst',
        text: 'Herzrasen, enge Brust, das Gefühl, keine Luft zu bekommen, Schwindel, Zittern, Schwitzen, Übelkeit, weiche Knie, die Angst, die Kontrolle zu verlieren oder zu sterben. Wer zu schnell atmet, bekommt dazu Kribbeln in den Händen und um den Mund, die Finger können sich verkrampfen. Das ist unangenehm, aber harmlos und verschwindet, sobald die Atmung ruhiger wird.',
      },
      {
        titel: 'Andere Atemrhythmen',
        punkte: [
          'Quadrat-Atmung: 4 ein, 4 halten, 4 aus, 4 halten. Gut, wenn du etwas zum Festhalten brauchst: Fahre mit dem Finger ein Viereck nach.',
          'Hand-Atmung für Kinder: Mit dem Zeigefinger die Finger der anderen Hand nachfahren, bergauf einatmen, bergab ausatmen.',
          'Wenn Zählen zu viel ist: einfach summen oder leise pfeifen. Beides verlängert das Ausatmen von selbst.',
        ],
      },
      {
        titel: 'Was du zu jemandem in Panik sagst',
        punkte: [
          '«Ich bin da. Ich bleibe bei dir.»',
          '«Das ist Panik. Es fühlt sich schlimm an, aber es ist nicht gefährlich und es geht vorbei.»',
          '«Schau mich an. Wir atmen zusammen. Ein … und lang aus.»',
          '«Du musst jetzt gar nichts. Nur ausatmen.»',
          '«Sag mir fünf Dinge, die du hier siehst.»',
          '«Das Schlimmste ist gleich durch. Du machst das gut.»',
        ],
      },
      {
        titel: 'Was du besser lässt',
        punkte: [
          '«Beruhig dich», «Reiss dich zusammen», «Ist doch nichts»: macht es schlimmer.',
          'Festhalten oder umarmen, ohne zu fragen. Frag: «Darf ich deine Hand halten?»',
          'Viele Fragen stellen oder nach dem Warum suchen. Das kommt später.',
          'Selbst hektisch werden, laut werden, mehrere Leute gleichzeitig reden lassen.',
          'In eine Tüte atmen lassen. Das hilft wenig und ist gefährlich, wenn hinter der Atemnot etwas anderes steckt.',
          'Weglaufen lassen, wo es gefährlich ist (Strasse, Hang, Wasser). Geh mit, statt zu sperren.',
        ],
      },
      {
        titel: 'Danach',
        text: 'Nach einer Attacke ist man müde und zittrig wie nach einem Sprint. Etwas trinken, etwas Kleines essen, warm anziehen, eine Viertelstunde sitzen bleiben. Wer weiss, dass Panik kommt und wieder geht, hat beim nächsten Mal weniger Angst vor der Angst.',
      },
    ],
    achtung: [
      'Nicht jede Atemnot ist Panik. Körperlich und ernst ist es bei: Druck oder Schmerz in der Brust, der in Arm, Kiefer, Rücken oder Oberbauch zieht, Beschwerden, die nach 20 bis 30 Minuten nicht nachlassen, blauen Lippen, pfeifender Atmung, Ohnmacht, Lähmung oder Sprachstörung, bekannter Herzkrankheit, Asthma oder Allergie. Gibt es noch ärztliche Hilfe: sofort holen. Sonst: halb sitzend lagern, völlige Ruhe, warm halten, dabeibleiben (siehe Kapitel «Medizin», «Atemwege»).',
      'Bei der ersten solchen Attacke im Leben und immer, wenn du unsicher bist: als körperlichen Notfall behandeln. Das ruhige Atmen und Dabeibleiben schadet in keinem Fall.',
      'Kommen Attacken immer wieder oder traut sich jemand deswegen nichts mehr zu: Das lässt sich üben. Die Atemübung täglich machen, auch an guten Tagen. Jemanden in der Gruppe einweihen, der weiss, was zu tun ist. Dem Gefürchteten in kleinen Schritten wieder nähern statt ausweichen. Wenig Kaffee, kein Alkohol, genug Schlaf. Rechne mit Wochen bis Monaten. Kommen Gedanken dazu, nicht mehr leben zu wollen: siehe «Trauma nach Unfällen».',
    ],
    tipp: 'Kaltes Wasser über die Handgelenke oder ein nasses Tuch im Nacken bremst erstaunlich gut. Und wer mitzählt, kann nicht gleichzeitig Katastrophen ausrechnen. Das Hirn ist da zum Glück ziemlich einspurig.',
    stichworte: ['Angst', 'Panik', 'Herzrasen', 'hyperventilieren', 'Atemübung', 'Todesangst', 'durchdrehen', 'Kribbeln in den Händen'],
  },

  'trauma-nach-unfaellen': {
    kurz: 'Nach einem Unfall oder einem schlimmen Erlebnis spielt die Seele oft tage- oder wochenlang verrückt. Das ist normal und klingt bei den meisten von selbst ab. Was hilft: Sicherheit, Ruhe, Nähe und etwas zu tun.',
    abschnitte: [
      {
        titel: 'Was in den ersten Wochen normal ist',
        punkte: [
          'Bilder, Geräusche oder Gerüche vom Ereignis drängen sich auf, auch als Albtraum.',
          'Schlecht einschlafen, früh aufwachen, bei jedem Geräusch zusammenzucken.',
          'Gereizt sein, grundlos weinen, sich leer oder wie betäubt fühlen.',
          'Schuldgefühle und Grübeln: «Hätte ich doch …»',
          'Orte oder Dinge meiden, die daran erinnern.',
          'Zittern, Herzklopfen, kein Hunger, Kopf- oder Bauchweh, Mühe mit Konzentrieren.',
        ],
      },
      {
        titel: 'Was dir selbst hilft',
        punkte: [
          'Alltag so normal wie möglich: aufstehen, essen, trinken, schlafen gehen zu festen Zeiten.',
          'Bewegung, jeden Tag: gehen, Holz tragen, graben. Der Körper baut so Stress ab.',
          'Bei Menschen sein, denen du traust. Du musst nicht reden, dabeisitzen reicht.',
          'Erzählen, wenn dir danach ist, und so viel, wie du willst. Aufschreiben geht auch.',
          'Kommen Bilder hoch: Füsse auf den Boden, lang ausatmen, laut sagen, wo du bist und welcher Tag heute ist. «Das war damals. Jetzt bin ich hier.»',
          'Grosse Entscheidungen ein paar Wochen aufschieben, wenn es geht.',
        ],
      },
      {
        titel: 'Wenn du nicht schlafen kannst',
        punkte: [
          'Der Schlaf fängt am Morgen an: jeden Tag zur gleichen Zeit aufstehen, auch nach einer schlechten Nacht. Am Vormittag ans Tageslicht und den Körper müde arbeiten. Tagsüber höchstens ein kurzes Nickerchen, nicht nach dem frühen Nachmittag.',
          'Abends herunterfahren: in der letzten Stunde keine schweren Gespräche und keine Pläne, wenig Licht. Was dich umtreibt, vorher aufschreiben oder jemandem sagen: «Darum kümmere ich mich morgen.» Warme Füsse, weder hungrig noch übervoll.',
          'Kein Alkohol zum Einschlafen. Er macht müde, aber den Schlaf flach, und mitten in der Nacht bist du wach. Kaffee und Schwarztee nur bis zum Mittag.',
          'Liegst du wach und merkst, dass du grübelst oder dich ärgerst: nicht liegen bleiben und kämpfen. Steh auf, setz dich an die Glut oder ins schwache Licht, tu etwas Ruhiges mit den Händen und leg dich erst wieder hin, wenn die Augen schwer werden. So bleibt der Schlafplatz der Ort, an dem du schläfst.',
          'Im Liegen: bis 4 einatmen, bis 6 ausatmen (siehe «Panikattacken beruhigen»). Oder geh den Körper durch, von den Füssen bis zum Gesicht: jedes Stück einmal fest anspannen und loslassen.',
          'Wache teilen: Wer weiss, dass jemand anderes wacht und das Feuer hütet, kann loslassen. Legt feste Wachen fest und löst euch so ab, dass jede Person ein langes Stück am Stück schlafen kann.',
          'Albträume: Erzähl den Traum am Tag jemandem und erfinde ein anderes Ende. Geh dieses neue Ende vor dem Einschlafen ein paar Mal im Kopf durch. Das nimmt vielen Träumen innert Wochen die Wucht.',
          'Ruhen zählt auch. Wer still und warm im Dunkeln liegt, erholt sich, selbst ohne Schlaf. Ein, zwei schlechte Nächte holt der Körper von selbst nach. Mehrere Nächte ganz ohne Schlaf: siehe Achtung.',
        ],
      },
      {
        titel: 'So hilfst du jemand anderem',
        schritte: [
          'Sorg zuerst für das Einfache: sicherer Ort, Wärme, Wasser, Essen, Schlafplatz.',
          'Sei da und hör zu. Sätze wie «Das war wirklich schlimm» oder «Kein Wunder, geht es dir so» reichen.',
          'Dräng niemanden zum Erzählen und frag nicht nach Einzelheiten. Wer reden will, redet.',
          'Sag ehrlich, was du weisst und was nicht. Keine Versprechen wie «Alles wird gut».',
          'Gib kleine, sinnvolle Aufgaben. Gebraucht werden hilft mehr als Schonung.',
          'Hilf, Angehörige zu finden oder Nachricht von ihnen zu bekommen. Das ist oft das Dringendste.',
          'Schau in den nächsten Tagen wieder vorbei, auch wenn die Person sagt, es gehe schon.',
        ],
      },
      {
        titel: 'Kinder',
        text: 'Kinder zeigen Belastung anders: Sie klammern, nässen wieder ein, wollen nicht allein schlafen, sind wütend oder spielen das Erlebte immer wieder nach. Das Nachspielen ist ihre Art zu verarbeiten, lass es zu. Sag ihnen in einfachen Worten die Wahrheit, beantworte Fragen so oft sie kommen, und halte Rituale wie Gutenachtgeschichte und gemeinsames Essen fest. Sag deutlich: «Du bist nicht schuld.» Kinder schauen auf dich. Wenn du ruhig bist, sind sie es eher auch.',
      },
      {
        titel: 'Was es schlimmer macht',
        punkte: [
          'Alkohol, Schlaf- oder Beruhigungsmittel, um «endlich Ruhe zu haben».',
          'Sich tagelang zurückziehen und nicht mehr aufstehen.',
          'Das Erlebte immer wieder in allen Einzelheiten durchgehen müssen, weil andere neugierig sind.',
          'Vorwürfe und Schuldsuche in den ersten Tagen.',
          'Sätze wie «Andere hat es schlimmer getroffen» oder «Du musst jetzt stark sein».',
        ],
      },
      {
        titel: 'Wenn jemand nicht mehr leben will',
        schritte: [
          'Frag direkt: «Denkst du daran, dir das Leben zu nehmen?» Das bringt niemanden auf die Idee. Es zeigt, dass man mit dir darüber reden kann.',
          'Hör zu, ohne zu werten, zu trösten oder zu widersprechen. «Danke, dass du es mir sagst. Ich bleibe bei dir.» Versprich nicht, es geheim zu halten.',
          'Lass die Person nicht allein. Teilt euch in der Gruppe ab, auch nachts, bis das Schlimmste vorbei ist. Wählt dafür Menschen, denen sie traut.',
          'Räumt weg, womit sie sich etwas antun könnte: Waffen, Messer, Seile, Medikamente, Gifte. Nicht heimlich, sondern offen: «Das nehme ich jetzt zu mir.»',
          'Sorgt für das Einfache: Schlaf, Essen, Wärme, kein Alkohol. Nach zwei Nächten Schlaf sieht vieles anders aus.',
          'Gebt eine Aufgabe und einen Platz im Tag, neben jemandem, nicht allein: Holz, Küche, Tiere, Kinder.',
          'Der stärkste Drang hält meist Stunden bis wenige Tage an. Die Schwere darunter braucht länger. Fragt in den nächsten Wochen immer wieder nach.',
        ],
      },
    ],
    achtung: [
      'Spricht jemand davon, sich etwas anzutun oder nicht mehr leben zu wollen, ist das ernst, auch wenn es beiläufig klingt. Dann alles andere liegen lassen und so vorgehen, wie im Abschnitt «Wenn jemand nicht mehr leben will» beschrieben.',
      'Ebenfalls ernst: mehrere Nächte ganz ohne Schlaf, Stimmen hören oder Dinge sehen, die nicht da sind, völlige Verwirrtheit über Ort und Zeit, nicht mehr essen und trinken, sich oder andere gefährden. Dann bleibt immer jemand Ruhiges dabei. Wenig Reize, wenig Leute, einfache Sätze, nicht über das Gesehene streiten. Schlaf, Trinken und Essen sichern und auf Fieber oder Verletzung prüfen: Verwirrtheit kommt oft vom Körper.',
      'Werden die Beschwerden nach etwa vier Wochen nicht weniger oder sogar stärker, ist das kein Versagen. Manche Wunden der Seele brauchen Monate, manche hinterlassen eine Narbe. Was trägt: ein Mensch, der regelmässig zuhört, ein fester Tagesablauf, Arbeit mit den Händen, Schlaf, und dass die Gruppe Geduld hat.',
      'Helfen belastet auch. Wenn du selbst nicht mehr schläfst oder nur noch funktionierst, gilt das alles genauso für dich.',
    ],
    tipp: 'Die beste Frage ist selten «Wie geht es dir?», sondern «Was brauchst du gerade?». Und wenn die Antwort «Weiss nicht» ist: einen Tee hinstellen und sitzen bleiben. Das ist schon ziemlich viel Notfallpsychologie.',
    stichworte: ['Suizid', 'Selbstmord', 'umbringen', 'sich umbringen', 'sterben wollen', 'sterben will', 'will sterben', 'will nicht mehr', 'nicht mehr leben', 'lebensmüde', 'kann nicht schlafen', 'Schlaflosigkeit', 'Albtraum', 'Trauer', 'Schuldgefühle', 'schlimme Bilder'],
  },

  'langeweile-und-isolation-vorbeugen': {
    kurz: 'Wer tagelang festsitzt, verliert zuerst den Rhythmus und dann die Laune. Dagegen hilft ein fester Tagesplan mit Arbeit, Bewegung, Kontakt und etwas Schönem, auch wenn er noch so einfach ist.',
    abschnitte: [
      {
        titel: 'Ein Tagesplan, der trägt',
        tabelle: {
          kopf: ['Wann', 'Was'],
          zeilen: [
            ['Aufstehen', 'Immer zur gleichen Zeit, waschen, anziehen, Schlafplatz machen'],
            ['Morgen', 'Das Nötige: Wasser, Feuer, Essen, Reparaturen'],
            ['Mittag', 'Gemeinsam essen, kurze Pause'],
            ['Nachmittag', 'Bewegung draussen, ein Vorhaben, Kontakt zu anderen'],
            ['Abend', 'Essen, Tagesrückblick, etwas Schönes'],
            ['Schlafen', 'Feste Zeit, vorher Licht und Lärm herunterfahren'],
          ],
        },
      },
      {
        titel: 'Vier Dinge, die jeder Tag braucht',
        punkte: [
          'Etwas Nützliches: eine Aufgabe, die am Abend sichtbar erledigt ist.',
          'Etwas für den Körper: mindestens eine halbe Stunde gehen, dehnen, Kniebeugen, Holz spalten. Wenn möglich bei Tageslicht.',
          'Etwas mit Menschen: ein Gespräch, ein Besuch, ein Brief, ein Zuruf über den Zaun.',
          'Etwas Schönes: singen, erzählen, spielen, zeichnen, schnitzen, lesen.',
        ],
      },
      {
        titel: 'Beschäftigung ohne Strom',
        punkte: [
          'Karten und Würfel. Ein Jassteppich im Notgepäck wiegt fast nichts.',
          'Spielbrett auf Karton zeichnen: Mühle, Dame, Schach mit Steinen und Knöpfen.',
          'Reihum Geschichten erzählen, Lieder singen, Rätsel, Kopfrechnen, «Ich sehe was, was du nicht siehst».',
          'Etwas lernen und üben: Knoten, Flicken, eine Sprache, ein Gedicht auswendig.',
          'Tagebuch führen. Das ordnet den Kopf und zählt nebenbei die Tage.',
          'Vorhaben mit Ende: einen Löffel schnitzen, das Lager verbessern, ein Vorratsverzeichnis schreiben.',
        ],
      },
      {
        titel: 'Enge in der Gruppe',
        text: 'Wer auf engem Raum zusammensitzt, geht sich nach ein paar Tagen auf die Nerven. Das ist normal. Gebt jedem einen eigenen Platz, und sei es nur eine Ecke mit Decke, und jedem täglich eine Stunde für sich, in der niemand etwas will. Wechselt bei lästigen Arbeiten ab. Kinder brauchen feste Zeiten für Spiel, Lernen und Austoben, sonst toben sie den ganzen Tag. Wie ihr Streit austragt, bevor er die Gruppe spaltet, steht in «Konflikte lösen».',
      },
      {
        titel: 'Warnzeichen bei dir und anderen',
        punkte: [
          'Tag und Nacht verschieben sich, jemand bleibt liegen. Was gegen schlaflose Nächte hilft, steht in «Trauma nach Unfällen» im Abschnitt zum Schlafen.',
          'Waschen, Essen und Aufräumen werden egal.',
          'Jemand zieht sich zurück und redet kaum noch.',
          'Dauerndes Grübeln, Gereiztheit wegen Kleinigkeiten.',
          'Dann: nicht diskutieren, sondern mitnehmen. «Komm, wir holen zusammen Wasser.»',
        ],
      },
    ],
    achtung: [
      'Wenn jemand über zwei Wochen fast jeden Tag niedergeschlagen ist, kaum noch schläft oder isst, an nichts mehr Freude hat oder sagt, alles sei sinnlos, ist das mehr als Langeweile. Sprich es unter vier Augen an und hör zu, ohne Ratschläge. Dann holt die Gruppe die Person jeden Tag ab: gemeinsam aufstehen, essen, eine Aufgabe neben jemandem, Tageslicht, Bewegung. Das wirkt langsam, über Wochen, aber es wirkt.',
      'Bei Gedanken, nicht mehr leben zu wollen, oder wenn jemand Dinge sieht und hört, die nicht da sind: nicht allein lassen, Gefährliches wegräumen, weiter wie im Artikel «Trauma nach Unfällen».',
      'Alkohol macht lange Tage kurzfristig kürzer und die Stimmung danach deutlich schlechter. Halt ihn knapp.',
    ],
    tipp: 'Schreib den Plan für morgen am Abend auf einen Zettel, drei Punkte reichen. Wer am Morgen schon weiss, wofür er aufsteht, steht auf. Und häng den Zettel auf: Durchstreichen ist das billigste Vergnügen, das es gibt.',
    stichworte: ['einsam', 'Lagerkoller', 'Tagesplan', 'Spiele', 'niedergeschlagen', 'Depression', 'antriebslos', 'eingesperrt', 'Streit'],
  },

  'mentale-staerke-aufbauen': {
    kurz: 'Mentale Stärke ist kein Charakterzug, sondern Handwerk: ruhig atmen, die Lage ordnen, den nächsten kleinen Schritt machen und gut zu sich schauen. Das kann man üben, am besten vor dem Ernstfall.',
    schritte: [
      'Stopp: Bleib stehen oder setz dich hin. Nichts ist so dringend, dass 30 Sekunden schaden.',
      'Atme: drei Mal bis 4 ein und bis 6 aus.',
      'Schau: Was ist wirklich los? Bin ich verletzt, ist es kalt, wird es dunkel, was habe ich dabei?',
      'Ordne: Was ist das Dringendste? Meist in dieser Reihenfolge: Gefahr weg, Verletzungen, Wärme, Wasser, die anderen holen.',
      'Entscheide dich für einen einzigen nächsten Schritt, der in zehn Minuten machbar ist.',
      'Mach ihn. Dann von vorn.',
    ],
    abschnitte: [
      {
        titel: 'Kleine Schritte statt grosser Berg',
        text: 'Der Gedanke «Wie soll ich das alles schaffen?» lähmt. Die Frage «Was mache ich bis zu dem Baum dort?» nicht. Zerleg alles in Stücke, die du sicher schaffst: bis zur nächsten Kurve, bis das Wasser kocht, bis es hell wird. Jedes erledigte Stück gibt dir das Gefühl zurück, etwas in der Hand zu haben. Genau dieses Gefühl hält Menschen durch.',
      },
      {
        titel: 'Mit dir selbst reden',
        punkte: [
          'Sprich mit dir wie mit einem guten Freund, ruhig auch laut und mit Namen: «Gut, Anna, zuerst das Feuer.»',
          'Ersetz «Ich kann das nicht» durch «Ich kann das noch nicht» oder «Ich mache jetzt nur das».',
          'Erinnere dich an etwas Schweres, das du schon geschafft hast.',
          'Trenn, was du ändern kannst, von dem, was du nicht ändern kannst. Die Kraft gehört ins Erste.',
          'Angst ist ein Wachmacher, kein Zeichen, dass du versagst. Sag: «Ich habe Angst und mache es trotzdem ordentlich.»',
        ],
      },
      {
        titel: 'Der Körper trägt den Kopf',
        punkte: [
          'Schlaf: Nach einer schlechten Nacht sieht alles schwärzer aus, als es ist. Triff grosse Entscheidungen wenn möglich ausgeschlafen. Was hilft, wenn der Schlaf nicht kommt, steht in «Trauma nach Unfällen».',
          'Trinken und essen: Durst und Hunger fühlen sich an wie Verzweiflung. Erst einen Schluck und einen Bissen, dann urteilen.',
          'Wärme: Wer friert, denkt eng. Trockene Schicht anziehen, bevor du planst.',
          'Bewegung: Zehn Minuten zügig gehen vertreibt Grübeln besser als jede Überlegung.',
        ],
      },
      {
        titel: 'Vorher üben',
        punkte: [
          'Einmal pro Woche etwas tun, das leicht unbequem ist: kalt duschen, bei Regen laufen, eine Nacht draussen schlafen.',
          'Fertigkeiten üben, bis sie sitzen: Feuer machen, Verband anlegen, Karte lesen. Können ist die beste Beruhigung.',
          'Die Atemübung täglich zwei Minuten machen, dann ist sie im Ernstfall da.',
          'Am Abend drei Dinge nennen, die heute gut gingen. Das schult den Blick für das, was funktioniert.',
        ],
      },
      {
        titel: 'Stark sein heisst auch fragen',
        text: 'Die zähesten Leute sind nicht die, die nie Hilfe brauchen, sondern die, die rechtzeitig sagen: «Ich brauche eine Pause» oder «Kannst du übernehmen?». Wer alles allein trägt, fällt irgendwann ganz aus. Wer teilt, hält länger.',
      },
    ],
    achtung: [
      'Durchbeissen hat eine Grenze. Wenn du mehrere Nächte kaum schläfst, nur noch funktionierst, dich oder andere gefährdest oder daran denkst, nicht mehr leben zu wollen, ist das kein Zeichen von Schwäche, sondern der Moment, es jemandem in der Gruppe zu sagen. Gib Aufgaben ab, schlaf, iss, und lass für eine Weile jemand anderen entscheiden. Bei Gedanken ans Sterben: siehe «Trauma nach Unfällen».',
      'Mentale Stärke ersetzt keine Vorsicht. Wer sich einredet, Kälte, Erschöpfung oder Schmerzen seien nur Kopfsache, übersieht echte Warnsignale des Körpers.',
    ],
    tipp: 'Ein guter Satz für schlechte Momente: «So fühlt es sich jetzt an, nicht für immer.» Stimmt praktisch immer. Meistens reicht schon eine Suppe, um es zu beweisen.',
    stichworte: ['durchhalten', 'Mut', 'Angst', 'aufgeben', 'überfordert', 'verzweifelt', 'Hoffnung', 'erschöpft', 'Stress', 'Nerven'],
  },
};
