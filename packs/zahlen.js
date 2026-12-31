;(function({put}){
const fmt=n=>n.toLocaleString('de-DE',{maximumFractionDigits:2})
const add=(q,a,why)=>put('knobeln',10,2,q,String(a),{note:why})
const est=(q,n,u='')=>put('zahl',7,2,'Alle schätzen!\n'+q,fmt(n)+' '+u)
for(let i=0;i<10;i++){
 const a=3+i,b=2+i%4,n=4+i,step=1+Math.floor(i/4),first=1+i%4
 add('Zahlenreihe mit wachsenden Abständen. Was folgt?\n'+[0,1,2,3].map(k=>a+b*k*(k+1)/2).join(' · '),a+10*b,'Die Sprünge sind Vielfache von '+b+'.')
 add('Auf einem Hof sind '+(a+n+b)+' Hühner und Kaninchen. Zusammen haben sie '+(2*a+4*(b+n))+' Beine. Wie viele Kaninchen sind es?',b+n,'Zieh für jedes Tier zwei Beine ab und halbiere den Rest.')
 add('Ein Zahlenschloss hat drei Stellen. Die erste ist ' +first+', die zweite ist um '+step+' größer. Die dritte ist die letzte Ziffer ihrer Summe. Wie lautet der Code?',''+first+(first+step)+((2*first+step)%10),'Addiere die ersten beiden Ziffern für die letzte Stelle.')
 add('Bei einem Treffen von '+(n+2)+' Leuten begrüßt jeder jeden genau einmal per Handschlag. Wie viele Handschläge?',(n+2)*(n+1)/2,'Jede Paarung zählt nur einmal.')
 add('Welcher Wochentag ist '+(a*11)+' Tage nach '+week(i)+'?',week(i+a*11),'Volle Wochen ändern den Wochentag nicht.')
 add('Der Vater ist '+(a+n*3)+', sein Kind '+a+'. In wie vielen Jahren ist er genau doppelt so alt?',3*n-a,'Der Altersunterschied bleibt '+3*n+' Jahre.')
 add('Ein Zug mit '+(80+i*20)+' Metern Länge fährt mit '+(b*36)+' km/h durch einen '+(520+80*i)+' m langen Tunnel. Wie viele Sekunden vom Eintritt der Spitze bis zum Austritt des Hecks? Runde auf zwei Nachkommastellen.',fmt((600+100*i)/(b*10)),'Zuglänge und Tunnel addieren, dann durch '+(b*10)+' m/s teilen.')
 add('Wie viele natürliche Zahlen von 1 bis '+(n*10)+' sind durch 3 oder 5 teilbar?',Math.floor(n*10/3)+2*n-Math.floor(n*10/15),'Vielfache von 15 nicht doppelt zählen.')
 add('In einer Schublade liegen je 8 Socken in '+a+' Farben. Wie viele musst du blind nehmen, um sicher drei derselben Farbe zu haben?',2*a+1,'Zwei von jeder Farbe sind noch kein Drilling.')
 add('Ein Preis von '+n*100+' € steigt um '+(i+1)*5+' % und fällt dann um denselben Prozentsatz. Wie viel bleibt?',fmt(n*100*(1-((i+1)*.05)**2))+' €','Der zweite Prozentsatz bezieht sich auf den erhöhten Preis.')
}
function week(i){return ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'][i%7]}
for(const [q,n] of [
 ['Sekunden in einer Woche',604800],['Minuten im Januar',44640],['Stunden in einem Schaltjahr',8784],['Tage in den Jahren 2001 bis einschließlich 2020',7305],['Sekunden in einem Jahr mit 365 Tagen',31536000],['Stunden in 90 Tagen',2160],['Minuten von Heiligabend 12 Uhr bis Silvester 18 Uhr (gleiche Zeitzone)',10440],['Sekunden in einem 90-Minuten-Film',5400],['Minuten von neun kompletten Fußballspielen ohne Nachspielzeit',810],['Sekunden in einem 24-Stunden-Rennen nach der Hälfte',43200],
 ['Quadratzentimeter auf einem Quadratmeter',10000],['Millimeter in einer Meile (Landmeile)',1609344],['Milliliter in einem Kubikmeter',1000000],['Meter in einer Seemeile',1852],['Zentimeter in 100 Fuß',3048],['Kilometer für zehn Marathons',421.95],['Gramm in einem englischen Pfund (gerundet)',454],['Meter bei 100 Runden auf der Innenbahn einer 400-m-Bahn',40000],['Sekunden für 100 km bei konstant 80 km/h',4500],['Zentimeter zwischen den Pfosten eines Standard-Fußballtors',732],
 ['Quadrate aller Größen auf einem Schachbrett',204],['Mögliche Reihenfolgen für acht verschiedene Bücher',40320],['Verschiedene fünfstellige Ziffernfolgen ohne Wiederholung inklusive führender Null',30240],['Punkte aller Zahlenfelder im europäischen Roulette zusammen',666],['Augen auf 50 normalen Spielwürfeln zusammen',1050],['Verschiedene Paare aus einer Gruppe mit 30 Leuten',435],['Mögliche Ergebnisse bei zehn Münzwürfen mit Reihenfolge',1024],['Stellungen von zwölf Lichtschaltern mit je zwei Zuständen',4096],['Mögliche Ergebnisse von drei verschiedenfarbigen sechsseitigen Würfeln',216],['Mögliche Siegerpodeste für 20 Fahrer ohne Gleichstand',6840],
 ['Pixel auf einem Full-HD-Bild (1920 × 1080)',2073600],['Pixel auf einem UHD-Bild (3840 × 2160)',8294400],['Einzelbilder in 90 Minuten bei 24 Bildern pro Sekunde',129600],['Farben bei 24 Bit Farbtiefe',16777216],['Bits in einem Kibibyte',8192],['Unkomprimierte Bytes für ein RGB-Bild mit 1000 × 1000 Pixeln und 8 Bit je Kanal',3000000],['Zeichen in 200 SMS mit jeweils 160 Zeichen',32000],['Verschiedene Werte in einem Byte',256],['Sekunden Musik auf 12 Alben mit je 45 Minuten',32400],['Einzelbilder einer Minute mit 60 fps',3600],
 ['Kilometer bis zum Mond bei exakt einer Lichtsekunde Abstand, gerundet',299792],['Mittlerer Abstand von Erde und Sonne in Millionen km, gerundet',150],['Mittlerer Durchmesser der Erde in Kilometern',12742],['Mittlerer Durchmesser des Mondes in Kilometern',3475],['Höhe der Zugspitze in Metern',2962],['Höhe des Kilimandscharo in Metern',5895],['Höhe des Burj Khalifa in Metern',828],['Höhe des Berliner Fernsehturms in Metern (gerundet)',368],['Länge des Rheins in Kilometern, gerundet',1233],['Länge der Donau in Kilometern, ungefähr',2850]
])est('Wie viele?\n'+q,n)
})(expansion)
