"use strict";
const topics='Bundesligavereine aus der Saison 2023/24|Automarken|europäische Staaten|YouTube-Kanäle|Netflix-Serien|Fast-Food-Ketten|Videospiele|Fußballer mit vollem Namen|Tiere mit S|Dinge im Kühlschrank|Sätze, die beim ersten Date schlecht ankommen|Superhelden|Hauptstädte|Inseln|Olympische Sportarten|Berufe mit B|Süßigkeiten|Zeichentrickserien|Pizzabeläge|Filme mit einer Zahl im Titel|Musikgruppen|afrikanische Länder|Dinge am Bahnhof|Apps auf dem Handy|Obstsorten|Gemüsesorten|Cocktails|Brettspiele|Wörter mit Doppel-L|Dinge aus Holz|Dinge im Badezimmer|Instrumente|Dinge mit Rädern|Schulfächer|Tiere, die fliegen können|Flüsse|Dinge aus Glas|Songs mit einem Namen im Titel|Frühstückszutaten|Orte, an denen man besser leise ist'.split('|')
const variants={
  'Heißes Handy':topics,
  'Flaschenpost':['Inseln','Ballspiele','Automarken','Nudelarten','Sprachen','Raubtiere','Hauptstädte','Disney-Filme','Berge','Schultaschen-Inhalte'],
  'Städtebattle':'BMKSLDPAFHR'.split(''),
  'Rechenkette':['200|7','173|6','150|8','199|9','231|12','180|11','289|13'],
  'Reimzeit':['Haus','Nacht','Licht','Ball','Reis','Stein','Maus','Zeit','Hand','Bier','Hund','Mund','Tisch','Kopf','Brot']
}
const extraGames=[]
function battle(t,rule,v,seconds=0,mode='duel'){
 extraGames.push([t,rule,mode,seconds])
 variants[t]=Array.isArray(v)?v:v.split('|')
}
battle('Themen-Pingpong','Abwechselnd ein Beispiel nennen und auf Weiter tippen. Keine Wiederholungen. Wer 15 Sekunden braucht, verliert. Thema · @',topics,15,'promi')
battle('Lippenlesen','Je drei Versuche. Eine Person formt lautlos ein Wort zum Thema „@“, die andere rät. Dann tauschen. Wer mehr errät, gewinnt. Bei Gleichstand ein Stechen.','Urlaub|Küche|Sport|Tiere|Schule|Büro')
battle('Synchron zählen','Zählt zusammen von 1 bis 20. Ihr dürft euch nicht absprechen. Wer allein die 20 sagt, gewinnt. Bei gleichzeitigem Sprechen neu starten. Zusatzregel · @','Augen schließen|Hände unter den Tisch|Wegschauen|Nur flüstern')
battle('Silbenstaffel','Das nächste Wort beginnt mit der letzten gesprochenen Silbe des vorherigen. Beispiel „Rose – Segel“. Bei Streit entscheidet die Runde. Fünf Sekunden pro Wort. Start · @','Regen|Tomate|Tasse|Schule|Karte|Sonne')
battle('Nur Fragen','Führt einen Dialog über @. Jeder Satz muss eine neue Frage sein. Wer antwortet, wiederholt oder länger als fünf Sekunden braucht, verliert.','eine Marsreise|ein schiefes Date|eine vermisste Pizza|ein geheimes Haustier|einen Lottogewinn')
battle('Reklame-Duell','Ihr habt je 15 Sekunden für einen Werbespot für @. Nach der ersten Hälfte tauschen. Wer überzeugt die Runde? Bei Gleichstand entscheidet Schere, Stein, Papier.','ein nasses Handtuch|eine leere Batterie|eine einzelne Socke|kalten Kaffee|ein Loch im Käse',30)
battle('Spiegelverkehrt','Einigt euch auf eine Schiedsrichterperson. Sie sagt links oder rechts. Zeigt mit @ sofort in die Gegenrichtung. Erster Fehler verliert. Ohne Schiri abwechselnd ansagen.','dem Daumen|dem Ellenbogen|dem Kopf|der Nase')
battle('Standbild','Stellt gleichzeitig @ dar und friert ein. Wer sich zuerst bewegt oder lacht, verliert. Nach 20 Sekunden entscheidet die Runde über die bessere Pose.','einen Torjubel|eine Oscar-Rede|einen überraschten Pinguin|einen Rockstar|eine Statue im Museum',20)
battle('Rückwärtsbuchstabieren','Stellt euch abwechselnd ein Wort zum Thema @ mit mindestens sechs Buchstaben. Rückwärts buchstabieren. Erste falsche oder nach zehn Sekunden fehlende Antwort verliert.','Supermarkt|Reisen|Stadt|Wald|Schule|Meer')
battle('Eselsbrücke','„Ich packe meinen Koffer“ mit @. Wiederholt die Liste in Reihenfolge und ergänzt einen Begriff. Erster Fehler verliert.','Dingen für den Strand|ausschließlich roten Dingen|Dingen im Supermarkt|Tiernamen|Dingen im Weltall')
battle('Buchstabenfalle','Erzählt abwechselnd je einen Satz über @, ohne den Buchstaben E zu verwenden. Wer stockt oder ein E sagt, verliert.','Sport|Pizza|Musik|Urlaub|Kino')
battle('Geräuscheduell','Imitiert abwechselnd ein Geräusch zum Thema @. Die Runde rät. Nach je drei Geräuschen gewinnt, wessen Geräusche öfter erkannt wurden. Bei Gleichstand eine Zugabe.','Verkehr|Haushalt|Wetter|Werkstatt|Bauernhof')
battle('Zahlensperre','Zählt abwechselnd ab 1. Sagt bei Vielfachen von @ und Zahlen mit dieser Ziffer „Bumm“. Erster Fehler verliert.','3|4|5|6|7|8')
battle('Gegenwort','Eine Person nennt ein Wort, die andere binnen drei Sekunden das Gegenteil. Wechselt die Rollen nach jeder Antwort. Die Runde entscheidet bei Streit. Start · @','süß|offen|hell|spät|ruhig|mutig')
battle('Doppelgänger','Beide wählen im Kopf ein Tier. Zählt bis drei und zeigt gleichzeitig per Pantomime @. Wer zuerst das Tier der anderen Person richtig erkennt, gewinnt.','den Gang eures Tiers|das Fressen eures Tiers|euer Tier beim Aufwachen')
battle('Klopfcode','Klopft abwechselnd eine Folge auf den Tisch. Wiederholt die Folge des Gegenübers exakt und hängt einen Schlag an. Fehler verliert. Beginnt mit @.','zwei schnellen Schlägen|einem langen und einem kurzen Schlag|drei gleichmäßigen Schlägen')
battle('Bluff oder Wahrheit','Sagt nacheinander je drei Aussagen über @ aus eurem Leben, davon eine erfunden. Wer als einzige Person den Bluff entlarvt, gewinnt. Sonst Stechen.','Urlaub|Schulzeit|Essen|Hobbys|Pannen')
battle('Wortauktion','Wie viele Begriffe zum Thema @ könnt ihr in 20 Sekunden nennen? Vor dem Start abwechselnd höher bieten. Höchstbietende Person tritt an. Schafft sie ihr Gebot, gewinnt sie, sonst die andere.','Säugetiere|Marken|Länder|Filme|Hauptstädte|Sportarten',20)
battle('Drei Finger','Zeigt gleichzeitig null bis drei Finger. Wer vorab „gerade“ wählt, gewinnt bei gerader Summe, sonst das Gegenüber. Gespielt wird auf @ Siege.','zwei|drei|vier')
battle('Klatschfalle','Abwechselnd sagt jemand „Klatsch“ oder „Stopp“ und macht dazu eine beliebige Geste. Die andere Person folgt nur @. Wer falsch reagiert, verliert.','dem gesprochenen Wort|der gezeigten Geste')
battle('Kettenstory','Erzählt abwechselnd eine Geschichte. Jeder Satz muss mit dem nächsten Buchstaben im Alphabet beginnen. Fünf Sekunden pro Satz. Start bei @. Wer patzt, verliert.','A|F|K|M|P')
battle('Zeitlupe','Spielt gleichzeitig @ in extremer Zeitlupe vor. Die Runde wählt nach 15 Sekunden die überzeugendere Darstellung.','einen Torschuss|einen Nieser|einen Bienenangriff|einen Lottogewinn',15)
battle('Falsche Antworten','Fragt euch abwechselnd einfache Fragen zu @. Die Antwort muss absichtlich falsch sein. Wer richtig antwortet oder länger als drei Sekunden zögert, verliert.','Essen|eurem Zimmer|Alltagswissen|Schule|Tieren')
battle('Wortschlange','Baut abwechselnd zusammengesetzte Wörter. Der letzte Wortteil wird der nächste Anfang. Beispiel Haustür → Türgriff. Fünf Sekunden pro Wort. Start · @','Fußball|Handschuh|Badezimmer|Tischtuch|Kopfkissen')
battle('Genau fünf','Nennt in zehn Sekunden genau fünf verschiedene Beispiele für @. Bei der fünften Antwort stoppen und aufdecken.','gelbe Dinge|Dinge mit Knöpfen|Dinge aus Papier|Städte in Italien|Länder mit A|Tiere mit Flügeln',10,'solo')
battle('Nachrichtenstudio','Kommentiere @ wie ein Sportfinale. Halte 20 Sekunden ohne Pause von mehr als zwei Sekunden durch.','das Öffnen einer Tür|das Laden eines Handys|das Abwaschen|einen Druckerfehler|die Suche nach dem Schlüssel',20,'solo')
battle('Zungenakrobatik','Sag den Satz dreimal fehlerfrei in zwölf Sekunden. Atme dabei ganz normal. „@“','Fünf flinke Füchse fischen Fische|Zehn zahme Ziegen ziehen Züge|Fischers Fritz fischt frische Fische|Brautkleid bleibt Brautkleid',12,'solo')
battle('Wörter zählen','Beschreibe @ mit genau sieben Wörtern. Die Runde zählt und kontrolliert, ob der Satz Sinn ergibt.','deinen letzten Urlaub|deine Traumwohnung|dein Frühstück|dein Lieblingstier|eine peinliche Situation',15,'solo')
battle('Detektiv','Schau dir den Tisch vor dem Start an. Schließ die Augen. Die anderen @. Nach zehn Sekunden Augen auf und die Veränderung benennen.','tauschen zwei Dinge|entfernen einen Gegenstand|drehen einen Gegenstand um',10,'solo')
battle('Nicht Ja, nicht Nein','Die anderen fragen dich 30 Sekunden lang über @ aus. Antworte zügig, ohne Ja oder Nein zu sagen.','deine Schulzeit|deinen Musikgeschmack|deine Kochkünste|deinen letzten Urlaub',30,'solo')
battle('Ein Buchstabe','Sag einen sinnvollen Satz aus mindestens vier Wörtern. Alle beginnen mit @.','B|M|S|K|F|L|T|P',20,'solo')
battle('Emoji-Gesicht','Die Runde schließt kurz die Augen, während du das Motiv liest. Stelle @ nur mit dem Gesicht dar. Die Runde muss es innerhalb von 15 Sekunden erraten.','😱 Angst|🤔 Nachdenken|🥱 Müdigkeit|😤 Wut|🥶 Frieren|😇 Unschuld',15,'solo')
battle('Alphabet rückwärts','Sag die Buchstaben von @ rückwärts auf. Ein Fehler oder mehr als 15 Sekunden bedeutet verloren.','A bis J|K bis T|Q bis Z|F bis O|L bis U',15,'solo')
battle('Tabu kompakt','Nur du darfst lesen. Lass die anderen den ersten Begriff in 20 Sekunden erraten. Keine Wortteile oder verbotenen Wörter. @','Kino · Film, Popcorn, Leinwand|Flughafen · Flugzeug, Reisen, Gepäck|Pizza · Italien, Teig, Käse|Geburtstag · Geschenk, Kerze, Kuchen|Winter · Schnee, kalt, Weihnachten|Zahnarzt · Mund, bohren, Schmerzen',20,'solo')
battle('Wortlos zeichnen','Zeichne @ mit dem Finger in die Luft. Die anderen schauen erst nach dem Lesen hin und haben 20 Sekunden zum Raten.','ein Segelboot|eine Gitarre|einen Schneemann|eine Palme|ein Fahrrad|ein Känguru',20,'solo')
battle('Farbchaos','Tippe auf die Schriftfarbe, nicht auf das gelesene Wort. Fünf Treffer in @ Sekunden.','10|12|15',0,'stroop')
battle('Kopfrechnen','Löse vier Rechnungen in @ Sekunden. Der erste Fehler beendet den Versuch.','15|18|20',0,'calc')
battle('Zahlenspeicher','Merke dir die Folge mit @ Ziffern in fünf Sekunden. Tippe danach dieselbe Reihenfolge ein.','5|6|7|8',0,'digits')
battle('Größensprint','Tippe alle @ Zahlen von klein nach groß an. Du hast zehn Sekunden.','6|7|8|9',10,'sort')
battle('Spiegelcode','Merke dir die Folge mit @ Ziffern. Gib sie anschließend rückwärts ein.','4|5|6',0,'reverse')
battles.push(...extraGames)
function ruleFor(index,variant){
 let [t,rule]=battles[index]
 if(variant==null)return rule
 if(t==='Heißes Handy')return 'Nennt nacheinander Beispiele und reicht das Handy weiter. Wer es beim Alarm hält, verliert. Thema · '+variant
 if(t==='Flaschenpost')return 'Die Flasche wählt eine Person. Nennt in zehn Sekunden drei Beispiele zum Thema '+variant+'.'
 if(t==='Städtebattle')return rule.replace('mit B','mit '+variant)
 if(t==='Reimzeit')return rule.replace('Haus',variant)
 if(t==='Rechenkette'){const [start,step]=variant.split('|');return rule.replace('200',start).replace(' 7 ',' '+step+' ')}
 return rule.replace('@',variant)
}
