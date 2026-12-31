;(function({put}){
function batch(tag,src){
 for(const [c,q,a,note,b,d,e] of rows(src.trim().replaceAll('\n',''))){
  put('super'+tag,+c,3,q,a,{special:true,note,options:b?[a,b,d,e]:undefined})
 }
}
batch('wissen',`0|Wer komponierte die Filmmusik zur ursprünglichen Herr-der-Ringe-Trilogie von Peter Jackson?|Howard Shore
;0|Wie heißt der Prinz in „Der Prinz aus Zamunda“ mit Vornamen?|Akeem
;0|Wie heißt der Computer an Bord der Discovery One in „2001: Odyssee im Weltraum“?|HAL 9000
;1|Bei welcher olympischen Disziplin absolviert man einen sogenannten Fosbury-Flop?|Hochsprung
;1|Wie viele Hürden überquert ein Läufer in einem regulären 400-Meter-Hürdenlauf?|10
;13|Welcher Torhüter gewann 1963 den Ballon d’Or?|Lew Jaschin
;13|Wer war 1995 der erste afrikanische Ballon-d’Or-Sieger?|George Weah
;2|Welcher Staat besitzt sowohl eine Küste am Kaspischen Meer als auch am Persischen Golf?|Iran
;2|Welcher afrikanische Staat war früher als Dahomey bekannt?|Benin
;2|Durch welche Meerenge gelangt man vom Roten Meer in den Golf von Aden?|Bab al-Mandab
;3|Welcher Sänger wurde als Farrokh Bulsara geboren?|Freddie Mercury
;3|Wie lautet der bürgerliche Vor- und Nachname des Rappers Eminem ohne zweiten Vornamen?|Marshall Mathers
;4|Welche Programmiersprache gab der ursprünglichen PC-Edition von Minecraft ihren heutigen Editionsnamen?|Java
;4|Wie heißt in The Legend of Zelda das heilige Relikt aus drei goldenen Dreiecken?|Triforce
;5|Welche Zahl steht in der Fibonacci-Folge direkt nach 144?|233
;5|Wie heißen die beiden Marsmonde?|Phobos und Deimos
;5|Welcher griechische Buchstabe steht in der Mathematik oft für eine Summe?|Großes Sigma (Σ)
;6|Welche Sprache nennt sich selbst „Euskara“?|Baskisch
;6|Wie heißt das Alphabet, das im Koreanischen hauptsächlich verwendet wird?|Hangeul / Hangul
;9|Wofür steht der erste Buchstabe in der Abkürzung CAPTCHA?|Completely
;15|Welche italienische Automarke trägt den Dreizack des Neptun im Logo?|Maserati
;16|Wer war beim ersten Mondspaziergang der dritte Astronaut von Apollo 11, der im Orbit blieb?|Michael Collins
;16|Wie hieß das Schiff, mit dem Charles Darwin seine berühmte Forschungsreise antrat?|HMS Beagle
;17|Aus welcher Frucht entsteht der traditionelle südamerikanische Schnaps Pisco?|Weintrauben
;17|Welche zwei heute lebenden Säugetiergruppen gehören zu den Kloakentieren?|Schnabeltiere und Ameisenigel`)
batch('kurios',`14|Wie heißt der Effekt, bei dem Schall an einer vorbeifahrenden Sirene plötzlich tiefer klingt?|Doppler-Effekt|Durch die Relativbewegung ändert sich die wahrgenommene Frequenz.
;14|Was war auf dem ersten per Webcam überwachten Gegenstand an der Universität Cambridge zu sehen?|Eine Kaffeekanne|Die Kamera sollte unnötige Wege zum Kaffee ersparen.
;14|Welches Tier wurde 1963 unter dem Namen Félicette ins All geschickt?|Eine Katze|Sie startete an Bord einer französischen Rakete.
;14|Welches Metall schmilzt bei etwa 29,8 °C und könnte theoretisch in der Hand flüssig werden?|Gallium|Sein Schmelzpunkt liegt unter der Körpertemperatur.
;14|Welches ist das einzige heute lebende Mitglied der Familie der Giraffenartigen neben den Giraffen selbst?|Okapi|Die gestreiften Beine lassen eher an ein Zebra denken.
;14|Welcher Staat hat mit Frankreich die längste Landgrenze, wenn Überseegebiete zählen?|Brasilien|Die Grenze verläuft in Südamerika.
;14|Welches Organ ist bei manchen Echsen als lichtempfindliches drittes Auge bekannt?|Scheitelauge / Parietalauge|Es dient der Wahrnehmung von Licht.
;14|Welche Farbe hätte ein Sonnenuntergang auf dem Mond durch Streuung in einer dichten Atmosphäre?|Keine|Der Mond besitzt keine dichte, lichtstreuende Atmosphäre.
;14|Wie heißt der Punkt einer Planetenbahn, der der Sonne am nächsten liegt?|Perihel|Der fernste Punkt heißt Aphel.
;14|Welches eierlegende Säugetier aus Australien besitzt als Männchen einen Giftsporn und einen breiten Schnabel?|Schnabeltier|Der Sporn ist mit einer Giftdrüse verbunden.
;14|Woraus bestand die erste Ware, die über einen UPC-Strichcode an einer US-Supermarktkasse erfasst wurde?|Kaugummi|1974 wurde eine Packung Wrigley’s Juicy Fruit gescannt.
;14|Wie heißt der fettige Stoff, der beim Zerdrücken von Orangenschalen als feiner Nebel austritt?|Ätherisches Orangenöl|Es enthält viel Limonen.
;14|Wie heißt die Lichtproduktion von Glühwürmchen als biologischer Vorgang?|Biolumineszenz|Die Lichtenergie entsteht bei einer chemischen Reaktion.
;14|Wie lautet der Fachbegriff für das Phänomen, in Wolken Gesichter zu erkennen?|Pareidolie|Das Gehirn deutet zufällige Formen als vertraute Muster.
;14|Welcher Planet hat einen Mond namens Miranda?|Uranus|Der Name stammt aus Shakespeares „Der Sturm“.
;14|Welcher große Fluss durchquert den Äquator zweimal und fließt in den Atlantik?|Kongo|Seine große Schleife reicht auf beide Seiten des Äquators.
;14|Welches volle Jahrhundert nach 2000 ist das nächste Schaltjahr im gregorianischen Kalender?|2400|Volle Jahrhunderte sind nur bei Teilbarkeit durch 400 Schaltjahre.
;14|In welchem Land liegt der Ort mit dem längsten offiziell anerkannten Ortsnamen auf einem Hügel namens Taumata…?|Neuseeland|Der lange Māori-Name beschreibt eine Geschichte über Tamatea.
;14|Welches Land hat eine Flagge mit einem modernen Sturmgewehr darauf?|Mosambik|Das Wappen zeigt unter anderem ein Gewehr, ein Buch und eine Hacke.
;14|Welches chemische Element wurde zuerst im Spektrum der Sonne entdeckt, bevor es auf der Erde isoliert wurde?|Helium|Sein Name geht auf den griechischen Sonnengott Helios zurück.`)
batch('logik',`10|Drei Schalter, drei Lampen. Wie viele verschiedene An-Aus-Kombinationen gibt es, wenn mindestens eine Lampe leuchten soll?|7|Acht Kombinationen minus der dunkle Zustand.
;10|Eine Uhr schlägt um 6 Uhr sechsmal in 10 Sekunden. Wie lange dauern zwölf Schläge bei gleichem Abstand?|22 Sekunden|Elf Zwischenräume zu je zwei Sekunden.
;10|Eine Flasche mit Deckel kostet 2,40 €. Die Flasche kostet siebenmal so viel wie der Deckel. Was kostet er?|30 Cent|Acht gleiche Teile ergeben 2,40 €.
;10|Wie oft erscheint die Ziffer 1 beim Schreiben aller Zahlen von 1 bis 100?|21|Zehn Einer, zehn Zehner und die 100.
;10|Welchen kleineren Winkel bilden die Uhrzeiger um 3:15 Uhr?|7,5°|Der Stundenzeiger bewegt sich in der Viertelstunde weiter.
;10|Auf einem Würfel mit gegenüberliegenden Seiten von zusammen sieben zeigt die Oberseite 4. Die sichtbaren Seiten zeigen 1 und 2. Wie groß ist die Summe der drei unsichtbaren Seiten?|14|Insgesamt sind es 21 Augen.
;10|Auf wie viele Arten lassen sich vier Personen um einen runden Tisch setzen, wenn Drehungen gleich zählen, Spiegelungen aber nicht?|6|Einen Platz fixieren, die übrigen drei Personen anordnen.
;10|Zwei Münzen ergeben in Euro 30 Cent. Eine davon ist keine 10-Cent-Münze. Welche sind es?|20 und 10 Cent|Nur eine der beiden muss ungleich 10 sein.
;10|Ein 3×3×3-Würfel wird außen komplett bemalt und in 27 kleine Würfel zerlegt. Wie viele haben genau zwei farbige Seiten?|12|Die mittleren Würfel jeder Kante.
;10|Wie viele Diagonalen hat ein regelmäßiges Achteck?|20|Von jeder Ecke gehen fünf aus. Jede zählt doppelt.
;10|Du gehst fünf Kilometer nach Norden, zwölf nach Osten und dann zehn nach Süden. Luftlinie zum Start auf einer ebenen Karte?|13 km|Ein rechtwinkliges Dreieck mit Seiten 5, 12 und 13.
;10|Eine Schnecke klettert tagsüber 5 m und rutscht nachts 3 m zurück. An welchem Tag erreicht sie 17 m?|Am 7. Tag|Nach sechs Nächten steht sie auf 12 m.
;10|Eine zweistellige Zahl hat die Quersumme 12. Rückwärts gelesen ist sie 18 kleiner. Wie lautet die Zahl?|75|75 − 57 = 18.
;10|Wie viele verschiedene Ergebnisse als Summe gibt es bei drei normalen Würfeln?|16|Von 3 bis 18.
;10|Eine Pizza wird mit fünf geraden Schnitten zerteilt, ohne Teile zu verschieben. Wie viele Stücke sind maximal möglich?|16|Jeder neue Schnitt erzeugt höchstens ein Stück mehr als der vorige.`)
batch('wahl',`5|Welches Element trägt den Namen des Erfinders des Dynamits?|Nobelium|Benannt nach Alfred Nobel.|Neptunium|Niob|Neodym
;2|Welches Land besitzt keine Landgrenze zu Deutschland?|Slowenien|Österreich liegt dazwischen.|Luxemburg|Dänemark|Belgien
;2|Welche Stadt liegt am weitesten westlich?|Madrid|Madrid liegt westlich des Nullmeridians.|Paris|London|Brüssel
;6|Welches dieser Wörter ist ein Palindrom?|Reliefpfeiler|Vorwärts und rückwärts identisch.|Dachboden|Kranführer|Taschenlampe
;3|Wer gewann als erste Person einen Oscar und später einen Nobelpreis für Literatur?|Bob Dylan|George Bernard Shaw erhielt die Preise in umgekehrter Reihenfolge.|Leonard Cohen|John Lennon|George Bernard Shaw
;0|Welcher Film gewann 2020 den Oscar für den besten Film?|Parasite|Es war der erste nicht englischsprachige Sieger in dieser Kategorie.|1917|Joker|Jojo Rabbit
;13|Welcher Verein gewann 1997 die Champions League?|Borussia Dortmund|Das Finale gegen Juventus endete 3:1.|Juventus|FC Porto|Ajax
;1|Welcher Zehnkampf-Wettbewerb kommt zuletzt?|1.500 Meter|Er beendet den zweiten Tag.|Speerwurf|400 Meter|Stabhochsprung
;4|Welches dieser Spiele erschien zuerst?|Doom|Doom erschien 1993.|Quake|Half-Life|Unreal
;15|Welche Marke hieß früher Blue Ribbon Sports?|Nike|Der Name Nike folgte 1971.|Adidas|Reebok|Puma
;16|Welches dieser Ereignisse war zuerst?|Gründung der UNO|Sie wurde 1945 gegründet.|Gründung der NATO|Gründung der Bundesrepublik|Gründung der DDR
;17|Welches Tier gehört zu den Primaten?|Koboldmaki|Koboldmakis leben in Südostasien.|Ameisenigel|Flughund|Koala
;9|Welcher Dienst startete zuerst?|Google Maps|Der Dienst startete im Februar 2005.|Twitter|Instagram|Reddit
;5|Welche Zahl ist keine Primzahl?|91|7 × 13 = 91.|83|89|97
;5|Welches Element hat im Periodensystem die kleinste Ordnungszahl dieser Auswahl?|Kalium|Kalium hat die Ordnungszahl 19.|Calcium|Eisen|Kupfer`)
batch('sprint',`2|30 Sekunden · Nennt alle neun Nachbarländer Deutschlands.|Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien, Niederlande
;0|30 Sekunden · Nennt die drei Kinofilme der Herr-der-Ringe-Trilogie in der richtigen Reihenfolge.|Die Gefährten, Die zwei Türme, Die Rückkehr des Königs
;1|30 Sekunden · Nennt alle vier Grand-Slam-Turniere im Tennis.|Australian Open, French Open, Wimbledon, US Open
;13|30 Sekunden · Nennt alle Titeljahre der deutschen Männer-Fußballnationalmannschaft bis 2022.|1954, 1974, 1990, 2014
;3|30 Sekunden · Nennt alle vier Mitglieder der klassischen Beatles-Besetzung mit vollständigem Namen.|John Lennon, Paul McCartney, George Harrison, Ringo Starr
;5|30 Sekunden · Nennt die acht Planeten von der Sonne aus in der richtigen Reihenfolge.|Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun
;6|30 Sekunden · Nennt alle vier Landessprachen der Schweiz.|Deutsch, Französisch, Italienisch, Rätoromanisch
;10|30 Sekunden · Nennt sämtliche Primzahlen zwischen 20 und 50.|23, 29, 31, 37, 41, 43, 47
;4|30 Sekunden · Nennt die drei deutschen Namen der Starter-Pokémon aus Rot und Blau.|Bisasam, Glumanda, Schiggy
;16|30 Sekunden · Nennt die vier Besatzungsmächte Deutschlands nach dem Zweiten Weltkrieg.|USA, Sowjetunion, Vereinigtes Königreich, Frankreich`)
for(let id of 'TM BN BZ MZ SZ AG DM SC KI TO MH TJ KG LC GD'.split(' ')){
 const pic=[...id].map(c=>String.fromCodePoint(c.charCodeAt(0)+127397)).join('')
 put('superbild',8,3,'Flaggenprofis · Welcher Staat ist das?',new Intl.DisplayNames(['de'],{type:'region'}).of(id),{pic,special:true})
}
})(expansion)
