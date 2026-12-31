const pictureSVG=body=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">'+body+'</svg>')
;(function({put}){
const colors=['#ccff49','#ba96ff','#66e5ff','#ff8eb2','#ffca68']
const shapes=['M0 -15L16 14H-16Z','M-14 -14H14V14H-14Z','M-15 0A15 15 0 1 1 15 0A15 15 0 1 1 -15 0','M-18 0L0 -16L18 0L0 16Z','M0 -17L5 -5L18 -4L8 4L11 17L0 9L-11 17L-8 4L-18 -4L-5 -5Z']
const text=(x,y,s)=>`<text x="${x}" y="${y}" fill="white" text-anchor="middle" font-family="sans-serif" font-size="21">${s}</text>`
const shape=(x,y,n,angle=0)=>`<path transform="translate(${x} ${y}) rotate(${angle})" d="${shapes[n%5]}" fill="${colors[n%5]}"/>`
for(let i=0;i<30;i++){
 const a=i%6+2,b=Math.floor(i/6)+3,c=(i*3+2)%8+1
 const symbols=[i,i+2,i+3],lines=[[0,'+',0,'+',0,a*3],[0,'+',1,'+',1,a+2*b],[1,'×',2,'+',0,b*c+a],[2,'+',0,'×',1,'?']]
 const img=pictureSVG(lines.map(([u,op,v,op2,w,y],j)=>{
 const t=40+j*54
 return shape(24,t,symbols[u])+text(54,t+7,op)+shape(84,t,symbols[v])+text(114,t+7,op2)+shape(144,t,symbols[w])+text(173,t+7,'=')+text(211,t+7,y)
 }).join(''))
 put('symbol',8,3,'Was ergibt die letzte Zeile? Punkt vor Strich!',String(c+a*b),{img,note:c+' + '+a+' × '+b+' = '+(c+a*b)})
 const pos=(i*17+9)%36
 let grid=''
 for(let k=0;k<36;k++){
  const n=(k*7+i)%5,x=20+k%6*40,y=20+Math.floor(k/6)*40
  const angle=i%4*90+(k===pos?90:0)
  grid+=shape(x,y,n)+`<g transform="translate(${x} ${y}) rotate(${angle})"><circle cx="0" cy="-6" r="2.7" fill="#17112a"/></g>`
 }
 put('spot',8,2,'Nur ein Punkt liegt in einer anderen Richtung. In welcher Zeile und Spalte?', 'Zeile '+(1+Math.floor(pos/6))+' · Spalte '+(pos%6+1),{img:pictureSVG(grid),note:'Von links oben gezählt.'})
}
// Hand-drawn landmark silhouettes on a shared skyline.
const towers=(x,y,w,h,n,gap)=>Array.from({length:n},(_,i)=>`<rect x="${x+i*gap}" y="${y}" width="${w}" height="${h}"/>`).join('')
const landmarks=[
 ['Eiffelturm','Paris','M48 204 Q105 134 117 44H123Q135 134 192 204H160Q120 139 80 204ZM120 21V49M86 132H154M99 100H141M67 169H173'],
 ['Brandenburger Tor','Berlin','M20 88L120 65L220 88V105H20ZM80 64V51H160V64M120 32V51M108 38L120 46L132 38',towers(35,108,11,96,6,32)],
 ['Big Ben / Elizabeth Tower','London','M92 204V87H148V204M88 87L105 60L120 22L135 60L152 87ZM88 145H152M120 102V116L132 123','<circle cx="120" cy="116" r="20" fill="#251b3d"/><path d="M120 103V117L132 123"/>'],
 ['Schiefer Turm','Pisa','M70 204L98 44H171L143 204ZM91 76H166M85 108H160M80 140H154M75 172H149M108 44L112 28H165L162 44','<g transform="translate(36 0) skewX(-10)">'+towers(78,51,5,146,5,14)+'</g>'],
 ['Kolosseum','Rom','M18 204V96Q44 63 130 62L150 113Q191 112 222 135V204ZM18 160H222M20 120H150','<g fill="#211935" stroke="none">'+towers(31,174,11,30,10,19)+towers(31,131,11,21,8,19)+towers(50,90,11,21,5,19)+'</g>'],
 ['Pyramiden von Gizeh','Gizeh','M10 204L79 94L145 204ZM71 204L152 62L231 204ZM152 62L169 204M79 94L92 204'],
 ['Opernhaus','Sydney','M10 187H230L210 204H22ZM27 183Q28 143 7 110Q61 112 94 183ZM75 183Q90 126 47 64Q142 85 155 183ZM132 183Q150 112 214 95Q182 154 189 183ZM168 183Q186 150 232 145L216 183Z'],
 ['Golden Gate Bridge','San Francisco','M8 172H232M58 204V47H70V204M170 204V47H182V204M8 138Q44 125 64 48Q123 230 176 48Q199 131 232 138','<path stroke-width="2" d="M84 99V170M101 127V170M120 139V170M139 127V170M156 99V170"/>'],
 ['Christusstatue Cristo Redentor','Rio de Janeiro','M54 204L83 193L100 176L104 100L23 80V70L104 78L110 70V50H130V70L136 78L217 70V80L136 100L144 176L167 193L186 204Z'],
 ['Taj Mahal','Agra','M40 204V142H73V116H167V142H200V204ZM78 116Q47 75 120 47Q193 75 162 116ZM120 30V48M15 204L20 99L27 204M213 204L220 99L226 204','<path fill="#211935" d="M97 204V164Q100 149 120 142Q140 149 143 164V204"/>'],
 ['Burj Khalifa','Dubai','M76 204V167H85V129H97V87H107V59H116V39H124V84H134V121H142V161H154V204ZM120 12V39'],
 ['Burj Al Arab','Dubai','M48 204Q176 158 145 38L173 204ZM145 38L142 17M142 78H199M66 183H161M94 160H160M114 138H156M128 116H155'],
 ['Louvre-Pyramide','Paris','M6 203L120 82L234 203ZM120 82L143 203M64 143L82 203M90 115L112 203M148 113L174 203M27 180H212M52 154H188M77 128H163'],
 ['CN Tower','Toronto','M97 204L112 112L84 93V76H156V93L128 112L142 204ZM117 74V38H123V74M120 15V37M85 87H155'],
 ['Fernsehturm am Alexanderplatz','Berlin','M107 204L116 67H124L133 204M120 16V67','<circle cx="120" cy="85" r="25"/><path d="M97 79H143M97 90H143" stroke="#251b3d"/>'],
 ['Tower Bridge','London','M8 178H232M47 204V93L43 64L58 42L72 64L69 93V204M171 204V93L168 64L182 42L197 64L193 93V204M69 94H171V106H69ZM8 163Q44 120 47 80M232 163Q196 120 193 80'],
 ['Gateway Arch','St. Louis','M28 204C45 -25 195 -25 212 204H195C182 -5 58 -5 45 204Z'],
 ['Petronas Towers','Kuala Lumpur','M46 204V108H53V82H61V55H69V40H78V55H86V82H94V108H101V204ZM139 204V108H146V82H154V55H162V40H171V55H179V82H187V108H194V204ZM101 144H139V156H101ZM73 23V40M166 23V40'],
 ['Space Needle','Seattle','M73 204L109 115L92 92H148L131 115L167 204M120 19V68M42 83L91 66H149L198 83L147 101H93Z'],
 ['Stonehenge','England','M18 204L24 106H46L49 204M72 204L75 106H98V204M130 204V85H157V204M191 204V85H215V204M13 105V88H108V105ZM120 85V63H225V85Z'],
 ['Atomium','Brüssel','M120 36L55 87V158L120 204L185 158V87L120 36V204M55 87L185 158M185 87L55 158M55 87H185M55 158H185',[[120,36],[55,87],[55,158],[120,204],[185,158],[185,87],[120,123],[120,87],[120,158]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12"/>`).join('')],
 ['Triumphbogen / Arc de Triomphe','Paris','M35 204V76H205V204H155V150A35 35 0 0 0 85 150V204ZM29 76V53H211V76ZM41 97H199'],
 ['Sagrada Família','Barcelona','M46 204L55 73L65 63L77 204L87 41L98 34L111 204L129 34L140 41L150 204L163 63L174 73L187 204ZM31 204L89 148L120 105L151 148L207 204Z'],
 ['Kölner Dom','Köln','M47 204V106L74 21L101 106V129H139V106L166 21L193 106V204ZM74 21V11M166 21V11M64 18H84M156 18H176','<path fill="#251b3d" d="M104 204L105 170L120 151L135 170L136 204M70 156V107H78V156M162 156V107H170V156"/>'],
 ['Marina Bay Sands','Singapur','M41 204L49 86H78L73 204ZM101 204L106 86H134L129 204ZM161 204L166 86H194L190 204ZM10 62H230L208 85H28Z'],
 ['The Shard','London','M63 204L118 23L112 204ZM121 204L135 58L172 204ZM83 150H111M95 115H113M132 167H153'],
 ['Freiheitsstatue','New York','M76 204V176H164V204M88 174L103 116L69 59L78 49L110 93H132L149 128L155 174ZM110 91L107 69H134L131 91ZM99 70H142M120 68V47M108 70L94 51M132 70L147 51M72 55L63 36L75 15L86 36L79 55Z'],
 ['Chichén Itzá / El Castillo','Mexiko','M12 204V183H29V165H47V147H65V129H83V110H99V76H141V110H157V129H175V147H193V165H211V183H228V204ZM82 204L111 110H129L158 204M112 108V89H128V108'],
 ['Mount Fuji','Japan','M6 204Q69 158 103 64H137Q171 158 234 204ZM81 113L98 105L110 121L124 103L139 118L152 102','<circle cx="177" cy="61" r="23" fill="#ff8eb2" stroke="none"/>'],
 ['Torii von Itsukushima','Japan','M45 204L60 79H76L65 204M175 204L164 79H180L195 204M22 51Q120 74 218 51L202 79H38ZM30 106H210V115H30ZM111 79H129V106H111M10 188H230']
]
for(const [a,city,d,extras=''] of landmarks){
 const img=pictureSVG(`<circle cx="120" cy="120" r="111" fill="#422976"/><g stroke="#c4a4ff" fill="#171226" stroke-width="4" stroke-linejoin="round"><path d="${d}"/>${extras}<path d="M10 206H230" stroke="#ccff49"/></g>`)
 put('ort',8,2,'Welche Sehenswürdigkeit ist skizziert?',a,{img,note:city})
}
})(expansion)
