;(function({put}){
const facts=`Honigbienen teilen die Richtung einer Futterquelle durch einen Tanz mit.|Der Schwänzeltanz enthält Informationen über Richtung und Entfernung.
;Flamingos schlüpfen mit leuchtend rosa Gefieder.|−Jungtiere sind grau oder weiß. Farbstoffe aus der Nahrung färben das Gefieder später.
;Der größte lebende Fisch ernährt sich von winzigen Lebewesen.|Der Walhai filtert unter anderem Plankton.
;Ein Delfin muss zum Atmen Wasser durch Kiemen pumpen.|−Delfine sind Säugetiere und holen durch ein Blasloch Luft.
;Alle Pinguine leben südlich des Äquators.|−Galápagos-Pinguine kommen auch knapp nördlich des Äquators vor.
;Ein Straußenauge kann größer sein als sein Gehirn.|Das Auge misst ungefähr fünf Zentimeter im Durchmesser.
;Kamele speichern in ihren Höckern Trinkwasser.|−Die Höcker bestehen vor allem aus Fettgewebe.
;Es gibt Frösche, die teilweise gefroren überwintern können.|Zum Beispiel der nordamerikanische Waldfrosch.
;Die Zunge einer Giraffe kann länger sein als ein Schullineal von 30 cm.|Sie kann mehr als 40 Zentimeter erreichen.
;Ein Chamäleon wechselt die Farbe ausschließlich zur Tarnung.|−Auch Kommunikation und Temperatur spielen eine Rolle.
;Eine Eule kann den Kopf vollständig im Kreis drehen.|−Bei etwa 270 Grad ist Schluss.
;Schlangen riechen auch mit Hilfe ihrer Zunge.|Die Zunge transportiert Partikel zum Jacobson-Organ.
;Ein Hai hat ein Skelett aus Knochen wie ein Mensch.|−Das Skelett besteht überwiegend aus Knorpel.
;Ein Seestern ist näher mit einem Seeigel als mit einem Seepferdchen verwandt.|Beide gehören zu den Stachelhäutern.
;Alle Spinnen weben Fangnetze.|−Springspinnen jagen aktiv.
;Ein Tausendfüßer mit mehr als 1.000 Beinen wurde tatsächlich entdeckt.|Eumillipes persephone wurde mit bis zu 1.306 Beinen beschrieben.
;Marienkäfer bekommen jedes Jahr einen Punkt dazu.|−Das Muster hängt vor allem von der Art ab.
;Ameisen haben keine Lunge.|Sie versorgen ihren Körper über ein Röhrensystem, die Tracheen.
;Der Koala ist ein Bär.|−Koalas sind Beuteltiere.
;Ein Nilpferd ist näher mit einem Wal verwandt als mit einem Pferd.|Wale und Flusspferde teilen einen jüngeren gemeinsamen Vorfahren.
;Rentiere können ultraviolettes Licht wahrnehmen.|Das hilft bei der Unterscheidung von Objekten in der Schneelandschaft.
;Die Hörner eines Nashorns bestehen hauptsächlich aus demselben Strukturprotein wie Fingernägel.|Beide enthalten Keratin.
;Jeder erwachsene Elefant trägt sichtbare Stoßzähne.|−Bei manchen Tieren fehlen sie, etwa bei vielen asiatischen Elefantenkühen.
;Ein erwachsener Schmetterling hat acht Beine.|−Als Insekt hat er sechs, auch wenn manche stark verkürzt sind.
;Eine Schnecke kann Tausende winziger Zähne haben.|Sie sitzen auf einer Raspelzunge, der Radula.
;Ein ausgewachsener Blauwal ist kürzer als ein Linienbus von zwölf Metern.|−Blauwale können mehr als doppelt so lang werden.
;Vögel sind aus heutiger biologischer Sicht Dinosaurier.|Sie sind der noch lebende Zweig der Theropoden.
;Ein Krokodil kann die Zunge so weit herausstrecken wie ein Hund.|−Eine Membran fixiert die Zunge im Unterkiefer.
;Die Augen eines Straußes liegen beide auf derselben Kopfseite.|−Sie sitzen seitlich auf gegenüberliegenden Seiten.
;Katzen können Süßes ähnlich wie Menschen schmecken.|−Ihnen fehlt ein funktionsfähiger Teil des Süßrezeptors.
;Ein Korallenriff wird von Tieren mit aufgebaut.|Steinkorallen sind Kolonien kleiner Polypen.
;Haie gab es schon vor dem ersten Dinosaurier.|Ihre Entwicklungslinie reicht mehrere hundert Millionen Jahre zurück.
;Alle Säugetiere bringen lebende Junge zur Welt.|−Schnabeltiere und Ameisenigel legen Eier.
;Ein Oktopus kann einen verlorenen Arm nachwachsen lassen.|Die Regeneration umfasst sogar Nerven und Saugnäpfe.
;Ein Seehund ist ein Fisch.|−Seehunde säugen ihre Jungen und atmen mit Lungen.
;Erdnüsse wachsen unter der Erde.|Nach der Befruchtung wächst der Fruchtansatz in den Boden.
;Eine Erdbeere ist botanisch eine echte Beere.|−Sie ist eine Sammelnussfrucht.
;Cashewkerne hängen außen an einem fleischigen Fruchtstiel.|Der verdickte Stiel heißt Cashewapfel.
;Zimt ist getrocknete Baumrinde.|Verwendet wird die innere Rinde verschiedener Zimtbäume.
;Safran wird aus den Blütenblättern einer Rose gewonnen.|−Man erntet die Narben einer Krokusart.
;Vanille stammt von einer Orchidee.|Die sogenannten Schoten sind botanisch Kapselfrüchte.
;Weiße Schokolade enthält grundsätzlich keine Bestandteile der Kakaobohne.|−Sie enthält Kakaobutter.
;Eine Ananas wächst an einer hohen Palme.|−Sie wächst aus einer bodennahen Blattrosette.
;Rhabarber wird in der Küche wie Obst verwendet, ist aber ein Gemüse.|Gegessen werden die Blattstiele.
;Schwarzer und grüner Tee können von derselben Pflanzenart stammen.|Verarbeitung und Oxidation machen den Unterschied.
;Popcorn entsteht, weil die Schale beim Erhitzen zusammenschrumpft.|−Wasserdampf baut Druck auf, bis die Schale platzt.
;Sauerteig enthält ausschließlich Hefen.|−Milchsäurebakterien sind ebenfalls beteiligt.
;Brokkoli besteht unter anderem aus ungeöffneten Blütenknospen.|Bei später Ernte öffnen sie sich zu gelben Blüten.
;Ein Kürbis ist botanisch eine Beere.|Genauer handelt es sich um eine Panzerbeere.
;Schwarze Oliven stammen immer von einer anderen Baumart als grüne.|−Der Reifegrad kann die Farbe bestimmen.
;Karotten waren schon immer ausschließlich orange.|−Es gibt auch gelbe, weiße und violette Sorten.
;Eine einzelne Feige enthält viele kleine Blüten in ihrem Inneren.|Ihr Blütenstand ist nach innen gewölbt.
;Espresso enthält pro Milliliter meist mehr Koffein als Filterkaffee.|Die kleine Portionsgröße ändert den Vergleich pro Tasse.
;Kakaofrüchte wachsen direkt am Baumstamm.|Dieses Phänomen heißt Kauliflorie.
;Ingwer ist eine verdickte Wurzel.|−Der essbare Teil ist ein unterirdischer Spross, ein Rhizom.
;Ein Liter Meerwasser enthält im Durchschnitt mehr als 20 Gramm Salz.|Typisch sind etwa 35 Gramm pro Kilogramm Meerwasser.
;Alle Äpfel aus den Kernen eines Apfels haben später genau dieselbe Sorte wie der ursprüngliche Apfel.|−Die Gene werden neu kombiniert. Sorten werden häufig durch Veredelung erhalten.
;Weißer und schwarzer Pfeffer können von derselben Pflanze stammen.|Reife und Verarbeitung unterscheiden sich.
;Echter Wasabi gehört zur Familie der Kreuzblütler.|Damit ist er unter anderem mit Meerrettich verwandt.
;Die „Bohnen“ des Kaffees sind Samen einer Frucht.|Die Frucht wird Kaffeekirsche genannt.
;Auf dem Mond kann ein Astronaut ohne Funk den anderen durch das Vakuum rufen hören.|−Schall braucht ein Medium.
;Unser Sonnensystem hat mehr Gesteinsplaneten als Riesenplaneten.|−Es sind jeweils vier.
;Ein Sonnenuntergang kann auf dem Mars nahe der Sonne blau wirken.|Staub in der Atmosphäre streut das Licht anders als auf der Erde.
;Der Vulkan Olympus Mons liegt auf der Venus.|−Er befindet sich auf dem Mars.
;Der Große Rote Fleck ist ein Sturm auf Jupiter.|Er ist ein langlebiger Wirbel in der Atmosphäre.
;Ein Jahr auf Merkur dauert weniger als 100 Erdtage.|Merkur braucht rund 88 Tage für seinen Umlauf.
;Auf der internationalen Raumstation gibt es gar keine Erdanziehung.|−Die Station und die Besatzung befinden sich im gemeinsamen freien Fall.
;In einer Stunde erreicht Sonnenlicht von der Sonne aus den Neptun.|−Bis dorthin braucht es ungefähr vier Stunden.
;Pluto ist näher an der Sonne als die Erde.|−Selbst an seinem sonnennächsten Punkt ist er viel weiter entfernt.
;Nur der Saturn besitzt ein Ringsystem.|−Auch Jupiter, Uranus und Neptun haben Ringe.
;Die Erde ist am Äquator breiter als von Pol zu Pol.|Die Rotation führt zu einer leichten Abplattung.
;Bei Vollmond steht der Mond zwischen Sonne und Erde.|−Die Erde liegt ungefähr zwischen Sonne und Mond.
;Die Mondrückseite ist immer dunkel.|−Auch dort gibt es Tag und Nacht.
;Die Sonne enthält über 99 Prozent der Masse unseres Sonnensystems.|Es sind rund 99,8 Prozent.
;Ein Lichtjahr ist eine Einheit für Zeit.|−Es misst die Strecke, die Licht in einem Jahr zurücklegt.
;Die Jahreszeiten entstehen hauptsächlich durch die schräge Erdachse.|Der Einstrahlwinkel ändert sich im Jahreslauf.
;Uranus rotiert beinahe auf der Seite.|Die Neigung seiner Achse liegt bei etwa 98 Grad.
;Venus ist trotz größerer Sonnenentfernung im Mittel heißer als Merkur.|Ihre dichte Atmosphäre bewirkt einen starken Treibhauseffekt.
;Der Polarstern ist der hellste Stern am Nachthimmel.|−Sirius erscheint heller.
;Der Durchmesser der Sonne ist mehr als hundertmal so groß wie der der Erde.|Es sind ungefähr 109 Erddurchmesser.
;Ein Kilogramm Blei hat mehr Masse als ein Kilogramm Federn.|−Beide haben dieselbe Masse.
;Schall bewegt sich in Wasser schneller als in Luft.|Im Wasser sind es grob 1.500 statt 340 Meter pro Sekunde.
;Blitze können heißer als die sichtbare Oberfläche der Sonne sein.|Im Blitzkanal sind kurzzeitig mehrere zehntausend Grad möglich.
;Glas in alten Fenstern ist unten dicker, weil es über Jahrhunderte nach unten floss.|−Unterschiedliche Dicken entstanden schon bei der Herstellung.
;Reines Wasser erreicht bei normalem Druck seine größte Dichte ungefähr bei vier Grad Celsius.|Deshalb kann kälteres Wasser darüber liegen.
;Ein Regenbogen kann aus der Luft wie ein geschlossener Kreis aussehen.|Vom Boden aus verdeckt der Horizont meist einen Teil des Kreises.
;Im Vakuum fallen Feder und Hammer bei gleicher Ausgangslage gleich schnell.|Ohne Luftwiderstand ist ihre Fallbeschleunigung gleich.
;Eis schwimmt, weil es dichter ist als flüssiges Wasser.|−Es hat eine geringere Dichte.
;Ein gewöhnlicher Spiegel vertauscht physikalisch links und rechts statt vorne und hinten.|−Umgekehrt wird die Richtung senkrecht zur Spiegelfläche.
;Ein Magnet zieht jedes Metall an.|−Kupfer etwa haftet nicht an einem gewöhnlichen Kühlschrankmagneten.
;Die Zahl Null ist gerade.|Sie ist ohne Rest durch zwei teilbar.
;Eine Million Sekunden sind mehr als zehn Tage.|Es sind rund 11,6 Tage.
;Eine Milliarde Sekunden sind weniger als fünf Jahre.|−Es sind mehr als 31 Jahre.
;Die Summe der Zahlen von eins bis hundert ist genau 5.000.|−50 Paare mit der Summe 101 ergeben 5.050.
;Ein normales Schachbrett hat mehr als 200 Quadrate, wenn alle Größen zählen.|Es sind 204.
;Ein Würfel hat doppelt so viele Kanten wie Flächen.|Zwölf Kanten treffen auf sechs Flächen.
;Wenn man eine Münze wirft, wird nach fünfmal Kopf beim nächsten fairen, unabhängigen Wurf Zahl wahrscheinlicher.|−Die Chance bleibt bei 50 Prozent.
;In einer Gruppe von 23 Menschen ist ein gemeinsamer Geburtstag zweier Personen im Standardmodell wahrscheinlicher als keiner.|Bei gleich verteilten Geburtstagen ohne Schalttag sind es etwa 50,7 Prozent.
;0,999… mit unendlich vielen Neunen ist exakt 1.|Die beiden Schreibweisen bezeichnen dieselbe Zahl.
;Jede Primzahl ist ungerade.|−Die Zwei ist die Ausnahme.
;Die Universität Oxford ist älter als das Inkareich seiner größten Ausdehnung.|In Oxford wurde schon im elften Jahrhundert gelehrt.
;Kleopatra lebte zeitlich näher an der Mondlandung als am Bau der Cheops-Pyramide.|Zwischen ihr und der Pyramide lagen rund 2.500 Jahre.
;Die letzte Guillotinen-Hinrichtung in Frankreich fand nach der US-Premiere des ersten Star-Wars-Films statt.|Beide Ereignisse waren 1977, im Mai und im September.
;Nintendo wurde erst nach dem Zweiten Weltkrieg gegründet.|−Die Firma begann 1889 mit Spielkarten.
;Das Faxprinzip wurde vor dem Telefon patentiert.|Alexander Bain erhielt schon 1843 ein Patent für einen Vorläufer des Faxgeräts.
;Der Eiffelturm war ursprünglich für die Weltausstellung 1889 gebaut worden.|Die Ausstellung fand in Paris statt.
;Die Berliner Mauer stand länger als 50 Jahre.|−Von 1961 bis 1989 waren es rund 28 Jahre.
;Als die ersten Menschen auf dem Mond landeten, existierte die Bundesrepublik Deutschland schon.|Sie wurde 1949 gegründet, die Mondlandung war 1969.
;Die Titanic sank im selben Jahr, in dem der Erste Weltkrieg begann.|−Die Titanic sank 1912, der Krieg begann 1914.
;Die Erfindung des Buchdrucks mit beweglichen Metalllettern in Europa ging der Landung von Kolumbus in Amerika voraus.|Gutenbergs Arbeiten stammen aus der Mitte des 15. Jahrhunderts.
;Die Freiheitsstatue steht auf Manhattan.|−Sie steht auf Liberty Island.
;Die Hauptstadt Australiens ist gleichzeitig die größte Stadt des Landes.|−Canberra ist deutlich kleiner als Sydney.
;Afrika liegt auf beiden Seiten des Äquators und des Nullmeridians.|Der Kontinent erstreckt sich über alle vier Erdhalbkugeln.
;Am Südpol laufen alle Längengrade zusammen.|Das gilt auch für den Nordpol.
;Der Nordpol liegt auf dem Festland eines Kontinents.|−Der geografische Nordpol liegt im Arktischen Ozean.
;Der Pazifik ist größer als die gesamte Landfläche der Erde.|Je nach Abgrenzung rund 165 gegenüber 149 Millionen km².
;Die Sahara ist größer als Australien.|Etwa neun Millionen gegenüber knapp acht Millionen Quadratkilometern.
;Die Donau fließt durch vier nationale Hauptstädte.|Wien, Bratislava, Budapest und Belgrad.
;Der Rhein mündet ins Mittelmeer.|−Sein Wasser fließt in die Nordsee.
;Brasilien hat eine Landgrenze mit Frankreich.|Französisch-Guayana ist Teil Frankreichs.
;Alaska ist der flächenmäßig kleinste US-Bundesstaat.|−Es ist der größte.
;Lesotho ist komplett von einem einzigen Land umgeben.|Es liegt innerhalb Südafrikas.
;Man kann von Spanien nach Marokko über eine Landgrenze gehen.|Ceuta und Melilla liegen an der nordafrikanischen Küste.
;Wien liegt weiter östlich als Prag.|Etwa 16 gegenüber 14 Grad östlicher Länge.
;New York liegt weiter nördlich als Rom.|−Rom liegt etwas weiter nördlich.
;Ein Flug von Tokio direkt nach Los Angeles überquert die internationale Datumsgrenze.|Wer nach Osten fliegt, stellt den Kalender dabei zurück.
;Der Vatikan hat eine Küste am Mittelmeer.|−Er ist von Rom umgeben.
;Island wird vom Mittelatlantischen Rücken durchzogen.|Dort driften die Nordamerikanische und die Eurasische Platte auseinander.
;Der Baikalsee ist ein Salzwassersee.|−Er enthält Süßwasser.
;In Afrika gibt es natürliche Gletscher.|Zum Beispiel auf dem Kilimandscharo.`
for(const s of facts.split(';')){
 const [q,n]=s.trim().split('|'),a=n.startsWith('−')?'Falsch':'Stimmt'
 put('kurios',14,2,'Stimmt das?\n'+q,a,{note:n.replace('−',''),options:['Stimmt','Falsch']})
}
})(expansion)
