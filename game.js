"use strict";
const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal')
const read=(k,f)=>JSON.parse(localStorage.getItem('tf-'+k)||'null')??f
const write=(k,v)=>localStorage.setItem('tf-'+k,JSON.stringify(v))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pick=a=>a[Math.floor(Math.random()*a.length)]
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const colors=['#be97ff','#66e5ff','#ff8eb2','#ffca68','#8df3b2','#ff9274','#ceeaff','#e9a1ff']
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[n]||''}</svg>`
const btn=(label,action,cl='',ic='')=>`<button class="${cl}" data-a="${action}">${ic?icon(ic):''}${label}</button>`
const small=(n,a,l)=>`<button data-a="${a}" class="icon" aria-label="${l}">${icon(n)}</button>`
const title=(t,sub='')=>`<h2>${t}</h2><p>${sub}</p>`
const display=n=>esc(n.name)
let pref=read('prefs',{sound:true,vibrate:true}), custom=read('cards',[]),hist=read('history',[]),seen=read('seen',[])
let cfg=read('cfg',{team:true,teams:[['Team Lila','',''],['Team Blau','','']],solo:['',''],colors:[0,1],end:0,limit:10,target:2,diff:0,battle:2,variant:0,super:true,double:true,items:true,events:true,timer:true,choice:true,cats:categories.map((x,i)=>i).filter(i=>i!==11)})
if(!cfg.packVersion){
 if(categories.slice(0,11).every((_,i)=>cfg.cats.includes(i)))cfg.cats=[...new Set([...cfg.cats,13,14,15,16,17])]
 cfg.packVersion=2
}
let g=read('game',null),r=g?.r,screen='home',undo=read('undo',null),audio,notice,wake,editImage='',lastTick=0
const save=()=>{write('game',g);write('prefs',pref);write('cfg',cfg)}
function toast(t){$('#toast').textContent=t;clearTimeout(notice);notice=setTimeout(()=>$('#toast').textContent='',2900)}
function tone(hz=480,d=.09){
 if(!pref.sound||!audio)return
 let o=audio.createOscillator(),v=audio.createGain()
 o.frequency.value=hz;v.gain.setValueAtTime(.055,audio.currentTime);v.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+d)
 o.connect(v).connect(audio.destination);o.start();o.stop(audio.currentTime+d)
}
function buzz(){if(pref.vibrate)navigator.vibrate?.(45)}
async function awake(){try{if(!wake||wake.released)wake=await navigator.wakeLock?.request('screen')}catch{}}
document.onvisibilitychange=()=>{if(document.visibilityState==='visible'&&screen==='play')awake()}
const sound=()=>small(pref.sound?'Volume2':'VolumeX','sound','Ton umschalten')
const bar=(label,back='home')=>`<header>${small('ArrowLeft',back,'Zurück')}<strong>${label}</strong>${sound()}</header>`
function home(){return `<header><b class="brand">${icon('Dices')} TRIEFELD</b><div class="row">${sound()}${small('Settings2','settings','Einstellungen')}</div></header>
<section class="hero"><img src="assets/dice.svg" alt=""><h1>TRIE<span>FELD</span></h1>
<div class="tag">QUIZ <i>✦</i> BATTLES <i>✦</i> CHAOS</div></section>
<div class="launch">${btn(g?'WEITERSPIELEN':'SPIELEN',g?'resume':'mode','primary huge','Play')}
${g?btn('Neue Partie','new'):''}
<nav>${btn('Regeln','rules','','BookOpen')}${btn('Statistik','stats','','Trophy')}${btn('Eigene Karten','editor','','Layers')}</nav></div>`}
function mode(){return bar('Spielmodus')+`<div class="center">${title('Wer spielt?','Ein Handy für die ganze Runde.')}
${[['Swords','Jeder gegen jeden','Alle sammeln eigene Punkte.'],['Users','Team Battle','Gemeinsam gegen andere Teams.']].map(([ic,t,s],i)=>btn(`<span><b>${t}</b>${s}</span>${icon('ChevronRight')}`,'mode:'+i,'mode m'+i,ic)).join('')}</div>`}
function field(n,i,j){return `<div class="row"><input maxlength="24" data-i="${i}" data-j="${j}" value="${esc(n)}" placeholder="${cfg.team&&!j?'Team '+(i+1):'Spieler '+(j+(cfg.team?0:1))}" aria-label="Name ${j+1}">${(cfg.team&&!j?cfg.teams.length>2:(cfg.team?cfg.teams[i]:cfg.solo).length>2)?small('X','remove:'+i+':'+j,'Entfernen'):''}</div>`}
function setup(){return bar('Aufstellung','mode')+title(cfg.team?'Eure Teams':'Eure Namen','Leere Felder erhalten automatisch Namen.')+
(cfg.team?cfg.teams:[cfg.solo]).map((a,i)=>`<article style="--team:${colors[cfg.colors[i]]}">${cfg.team?`<div class="row spread"><b>TEAM ${i+1} · ${a.length-1} SPIELER</b>${btn('Farbe','color:'+i,'chip','Palette')}</div>`:''}${a.map((n,j)=>field(n,i,j)).join('')}${btn('Spieler hinzufügen','add:'+i,'dashed','Plus')}</article>`).join('')+
(cfg.team?btn('Team hinzufügen','addTeam','','Plus')+btn('Zufällig aufteilen','mix','text','Shuffle'):'')+btn('Weiter','options','primary','ArrowRight')}
const ends=['Runden','Minuten','Punkte','Level','Endlos'],limits=[[3,5,10,15,20,30],[15,30,60],[500,1000,2000,5000],[2,3,5,10],[0]]
const diffs=['Gemischt','Leicht','Mittel','Schwer']
function select(label,k,a){return `<label>${label}<select data-k="${k}">${a.map((t,i)=>`<option value="${i}" ${cfg[k]===i?'selected':''}>${t}</option>`).join('')}</select></label>`}
const toggle=(label,k,obj=cfg)=>btn(label,'toggle:'+k,'toggle '+(obj[k]?'on':''))
function options(){return bar('Spiel einstellen','setup')+title('Euer Spiel')+`<article>${select('Spielende','end',ends)}
${cfg.end===4?'':select('Ziel','target',limits[cfg.end])}${select('Schwierigkeit','diff',diffs)}
${select('Battles','battle',['Aus','Selten','Normal','Oft'])}${select('Variante','variant',['Alkoholfrei','Party 18+','Nur Punkte'])}</article>
<article>${Object.entries({timer:'Antworttimer',choice:'Kategorie gelegentlich wählen',super:'Superglas',events:'Zufallsereignisse',double:'Double',items:'Schutzschilde'}).map(([k,t])=>toggle(t,k)).join('')}</article>
<h3>Kategorien</h3><div class="chips">${categories.map((t,i)=>btn(t,'cat:'+i,'chip '+(cfg.cats.includes(i)?'selected':''))).join('')}</div>${btn(cfg.cats.length?'Alle abwählen':'Alle außer 18+','cats','text')}
<p>${pool().length} Karten verfügbar · Eine Runde = ein Zug pro ${cfg.team?'Team':'Person'}.</p>
${cfg.variant===1?'<p>Nur für Erwachsene. Alle Aufgaben sind freiwillig. Wasser geht immer, Auslassen kostet nichts.</p>':''}${btn('Spiel starten','start','primary','Play')}`}
function pool(){return [...deck,...custom].filter(x=>!x.special&&cfg.cats.includes(x.c)&&(!cfg.diff||x.d===cfg.diff))}
function person(name,id,t,color){return {name,id,t,color,xp:0,points:0,right:0,wrong:0,duels:0,doubles:0,lucky:0,sips:0,shots:0,glass:0,tokens:0,shield:0,turns:0,by:{}}}
const all=()=>cfg.team?g.teams:g.p
const members=t=>g.p.filter(x=>x.t===t)
const actor=()=>g.p[r.id],side=()=>all()[actor().t]
const level=x=>1+Math.floor(x.xp/500)
const name=x=>`<b style="color:${x.color}">${display(x)}</b>`
function start(){
 if(!pool().length)return toast('Wähle mindestens eine passende Kategorie.')
 cfg.limit=limits[cfg.end][cfg.target||0]
 const p=[],teams=[]
 ;(cfg.team?cfg.teams:cfg.solo.map(n=>[n])).forEach((a,i)=>{
 let color=colors[(cfg.team?cfg.colors[i]:i)%8]
 teams.push(person(a[0].trim()||'Team '+(i+1),i,i,color))
 for(let n of cfg.team?a.slice(1):a)p.push(person(n.trim()||'Spieler '+(p.length+1),p.length,i,color))
 })
 if(new Set(p.map(x=>x.name.toLowerCase())).size<p.length||cfg.team&&new Set(teams.map(x=>x.name.toLowerCase())).size<teams.length)return toast('Bitte eindeutige Namen verwenden.')
 g={p,teams,turn:0,dir:1,t:0,glass:0,left:cfg.limit*60000,started:Date.now(),used:[],paused:false}
 undo=null;write('undo',null);awake();next()
}
function next(){
 let team=all()[g.t],people=members(g.t),p=people[team.turns%people.length],opp=pick(g.p.filter(x=>x.t!==g.t))
 if(cfg.team)p.turns++
 team.turns++
 let a=pool(),hard=[...deck,...custom].filter(x=>cfg.cats.includes(x.c)&&x.d===3),z=Math.random()
 let sup=cfg.super&&z<.075&&hard.length>0, battle=!sup&&Math.random()<[0,.1,.25,.5][cfg.battle]
 const fresh=availableCards(a)
 const choices=[...new Set((fresh.length?fresh:a).map(x=>x.c))]
 let event=!battle&&!sup&&cfg.events&&Math.random()<.12?pick(events.map((_,i)=>i)):-1
 if(event===4&&!cfg.double||event===3&&!cfg.items)event=1
 if(event===2)g.dir*=-1
 if(event===3)p.shield=1
 if(event===4)p.tokens=Math.min(2,p.tokens+1)
 r=g.r={id:p.id,opp:opp.id,sup,event,phase:'ready',type:cfg.team&&people.length>1&&Math.random()<.42?'Team':'Solo'}
 if(event===5||!sup&&Math.random()<.075)r.type='Offen'
 if(battle){
 chooseBattle()
 r.type=(!kind()||['tap','react','stop','promi','duel'].includes(kind()))?'Duell':'Minispiel'
 if(kind()==='bottle')r.bottle=pick(g.p).id
 }else if(!sup&&cfg.choice&&Math.random()<.2&&choices.length>=3)r.choices=mix(choices).slice(0,3)
 else if(sup){
  const specials=hard.filter(q=>q.special)
  const original=hard.filter(q=>q.id.startsWith('q')||q.c===12)
  const eligible=[...specials,...original]
  question(draw(eligible.length?eligible:hard))
 }else question(draw(a))
 go('play')
}
function question(q){r.q=q.id;delete r.choices
 if(q.c===7||q.c===11)r.type='Offen'
 if(q.options)r.options=mix(q.options)
 if(q.order){r.tiles=mix(q.order);r.picked=[]}
 if(q.clues)r.hint=0
}
const card=()=>deck.find(x=>x.id===r.q)||custom.find(x=>x.id===r.q)
const kind=()=>battles[r.b]?.[2]
const xp=()=> (r.sup?350:card()?.clues?200-50*r.hint:r.b!=null?150:[0,50,100,150][card()?.d]||0)*(r.event===1?3:r.event===7?2:1)
function gain(x,n){let old=level(x);x.xp+=n;x.points+=n
 if(level(x)>old){r.levelUp=true;if(cfg.double)x.tokens=Math.min(2,x.tokens+level(x)-old)}}
function evaluate(id){
 undo=structuredClone(g);write('undo',undo)
 let winner=g.p[id],correct=!!winner,who=winner||(kind()==='bottle'?g.p[r.bottle]:actor()),isTeam=r.type==='Team'
 if(kind()==='bomb'){correct=false;winner=null}
 let targets=isTeam?members(actor().t):[who]
 for(let x of [...targets,...(cfg.team?[g.teams[who.t]]:[])]){
 x[correct?'right':'wrong']++
 if(correct){gain(x,xp());if(r.type==='Duell')x.duels++
 let c=card()?.c;x.by[c]=(x.by[c]||0)+1}
 }
 let loser=r.type==='Duell'?(id===r.id?g.p[r.opp]:actor()):null
 if(loser){loser.wrong++;if(cfg.team)g.teams[loser.t].wrong++}
 if(r.sup&&!correct){g.glass++;r.filled=g.glass;if(g.glass===4){g.glass=0;r.glass=true}}
 r.winner=winner?.id;r.owner=who.id
 r.target=loser?.id??(correct?pick(g.p.filter(x=>x.t!==who.t)).id:who.id)
 r.phase='spin';tone(correct?880:160,.35);buzz();render()
}
const prizes=[['1 Schluck','Droplets','#bcbbcf'],['2 Schlücke','GlassWater','#77baff'],['Challenge','Flame','#c28cff'],['1 Shot','Martini','#ff88bf'],['Jackpot','Crown','#ffdc56']]
function prize(i){
 let [t,ic,c]=prizes[i]
 if(cfg.variant===2)t=[25,50,75,100,150][i]+' Minuspunkte'
 else if(!cfg.variant&&i===3)t='Zungenbrecher'
 return [t,ic,c]
}
const tasks=['Mach zehn Sekunden lang einen Roboter nach.','Sprich einen Satz ohne den Buchstaben E.','Mach drei verschiedene Tiergeräusche.','Sprich eine Nachricht wie im Radio.','Erfinde einen Werbespruch für deine Socken.']
const tongue=['Blaukraut bleibt Blaukraut','Fischers Fritz fischt frische Fische','Zehn zahme Ziegen ziehen zehn Zentner Zucker','Brautkleid bleibt Brautkleid','Kleine Kinder können keine kleinen Kirschkerne knacken']
function nextTask(key,list){
 if(!g[key]?.length){
  g[key]=mix(list)
  if(g[key].at(-1)===g[key+'Last'])g[key].reverse()
 }
 return g[key+'Last']=g[key].pop()
}
function sipCount(i,double){
 if(cfg.variant===2||i===4)return 0
 if(double)return i===1?4:2
 return i<2?i+1:0
}
function spin(double=false){
 const z=Math.random()
 if(double){
 let x=r.token==='team'?all()[g.p[r.owner].t]:g.p[r.owner]
 x.tokens--;x.doubles++;r.double=true
 let enemy=pick(g.p.filter(y=>y.t!==x.t));r.pair=[r.owner,enemy.id];r.result=Number(z<.5);r.target=r.pair[r.result];if(r.result)x.lucky++
 }else{
  const points=cfg.variant===2
  const thresholds=points?[.45,.73,.90,.97,1]:[.57,.85,.90,.97,1]
  r.result=thresholds.findIndex(limit=>z<limit)
  r.prize=r.result
  if(!points&&r.prize===2)r.task=nextTask('challenges',tasks)
  if(!cfg.variant&&r.prize===3)r.tongue='Sag dreimal schnell „'+nextTask('tongues',tongue)+'“.'
 }
 r.strip=Array.from({length:34},(_,i)=>i===29?r.result:double?i%2:Math.floor(Math.random()*5))
 r.phase='rolling';r.deadline=Date.now()+3800;render()
}
function take(skip=false,shield=false){
 let x=g.p[r.target],i=r.prize,m=r.double&&cfg.variant===2?2:1
 if(shield)x.shield--
 if(!skip){
 if(cfg.variant===2){let y=all()[x.t];y.points=Math.max(0,y.points-[25,50,75,100,150][i]*m);if(cfg.team)x.points=Math.max(0,x.points-[25,50,75,100,150][i]*m)}
 else if(sipCount(i,r.double))x.sips+=sipCount(i,r.double)
 else if(i===3&&cfg.variant===1)x.shots++
 else if(i===4){gain(x,100);if(cfg.team)gain(all()[x.t],100);if(cfg.items)x.shield=1}
 }
 if(r.glass&&r.glassDone)g.p[r.owner].glass++
 g.turn++;g.t=(g.t+g.dir+all().length)%all().length
 if(ended())finish();else next()
}
function ended(){return [g.turn>=cfg.limit*all().length,g.left<=0,all().some(x=>x.points>=cfg.limit),all().some(x=>level(x)>=cfg.limit),false][cfg.end]}
function finish(){hist=[{...g,team:cfg.team,date:new Date().toLocaleDateString('de-DE')},...hist].slice(0,30);write('history',hist);g=null;undo=null;write('undo',null);go('result')}
const clock=ms=>Math.floor(Math.ceil(ms/1000)/60)+':'+String(Math.ceil(ms/1000)%60).padStart(2,'0')
function meter(x){return `<div class="meter"><div class="spread row">${name(x)}<small>${x.shield?'🛡 ':''}${x.tokens?'×2 · '+x.tokens+' / ':''}LV ${level(x)} · ${x.xp%500}/500</small></div><div><i style="width:${x.xp%500/5}%;background:${x.color}"></i></div></div>`}
function play(){
 const q=card(),p=actor(),b=r.b!=null?[battles[r.b][0],ruleFor(r.b,r.variant)]:null,i=r.phase,cat=q?categories[q.c]:b?'Battle':'Kategorie',op=g.p[r.opp]
 const heads=`<header>${small('Pause','pause','Pause')}<strong>Runde ${1+Math.floor(g.turn/all().length)}${cfg.end===0?' / '+cfg.limit:''}${cfg.end===1?' <span id="left">'+clock(g.left)+'</span>':''}</strong>
 ${cfg.super?btn([0,1,2,3].map(n=>`<i class="${g.glass>n?'full':''}"></i>`).join(''),'glass','cards'):small('Trophy','scores','Punkte')}</header>
 <div class="row spread">${name(p)} ${cfg.team?name(side()):''}<small>${side().points} PKT</small></div>`
 let html=''
 if(b&&i==='ready'&&['Tabu kompakt','Wortlos zeichnen','Emoji-Gesicht'].includes(b[0]))b[1]='Nur die aktive Person schaut beim Start aufs Handy. Alle anderen raten.'
 if(i==='ready'){
 html=`<div class="center">${r.event>=0?'<article class="event">'+events[r.event]+'</article>':''}
 <div class="badge">${r.sup?'★ SUPERFRAGE':r.type}</div>
 <h2>${r.type==='Offen'?'Alle spielen':r.type==='Team'?display(side()):display(p)}${r.type==='Duell'?'<em> VS </em>'+display(op):''}</h2>
 <p>${r.type==='Solo'?'Nur du antwortest.':r.type==='Team'?'Beratet euch gemeinsam.':r.type==='Offen'?'Alle dürfen antworten.':b[1]}</p>
 ${r.choices?r.choices.map(n=>btn(categories[n],'choose:'+n)).join(''):`<article class="preview">${icon(b?'Swords':r.sup?'Crown':'Layers')}<h3>${b?b[0]:cat}</h3>${q?diffs[q.d]+' · ':''}+${xp()} XP</article>${btn('Bereit','begin','primary','Play')}`}</div>${meter(p)}${cfg.team?meter(side()):''}`
 }else if(['spin','rolling','reward'].includes(i))html=roulette()
 else if(b)html=mini(b,p,op)
 else{
 let sol=i==='solution',hidden=q.memory&&i!=='memory'&&!sol
 html=`<div class="center"><div class="badge">${r.sup?'SUPER · ':''}${cat} · +${xp()} XP</div>
 ${timer()}<h3 class="question">${esc(hidden?q.memory:q.q)}</h3>
 ${q.clues?`<article>${q.clues.slice(0,sol?4:r.hint+1).join('<br>')}${!sol&&r.hint<3?btn('Nächster Tipp · −50 XP','hint'):''}</article>`:''}
 ${q.order&&!sol?`<p>${r.picked.join(' → ')}</p>${r.tiles.map((t,i)=>btn(t,'tile:'+i)).join('')}${btn('Neu sortieren','resetOrder','text')}`:''}
 ${q.pic||q.img?`<div class="photo ${sol?'':q.effect}">${!sol&&q.effect==='pixel'?'<canvas width="10" height="10"></canvas>':`<img src="${q.img||art[q.pic]}" style="transform-origin:${q.x??47}% ${q.y??45}%" alt="Rätselbild">`}</div>`:''}
 ${q.pics&&!hidden?`<div class="pics ${q.memory?'nine':''}">${q.pics.map(v=>'<div><img src="'+art[v]+'" alt=""></div>').join('')}</div>`:''}
 ${i==='memory'?'':q.c===11?players(g.p):sol?`<article class="answer"><small>LÖSUNG</small><h3>${q.memory?'<img width="68" src="'+art[q.a]+'">':esc(q.a)}</h3>${q.note?esc(q.note):''}</article>
 ${r.answer!=null?`<p>${r.answer===q.a?'Richtig!':'Falsch · '+esc(r.answer)}</p>${btn('Zur Truhe','win:'+(r.answer===q.a?r.id:-1),'primary')}`:r.type==='Offen'?'<p>Wer gewinnt?</p>'+players(g.p)+btn('Niemand','win:-1','text'):`<div class="row">${btn('Falsch','win:-1','bad','X')}${btn('Richtig','win:'+r.id,'primary','Check')}</div>`}`:
 q.order?'':r.options&&r.type!=='Offen'?r.options.map((v,j)=>btn(esc(v),'answer:'+j)).join(''):`${r.options?r.options.map(esc).join(' · '):''}${btn('Lösung aufdecken','reveal','primary','Eye')}`}</div>`
 }
 return heads+html
}
function players(a){return a.map(x=>btn(name(x),'win:'+x.id)).join('')}
function timer(){return r.deadline?`<strong id="timer">${Math.max(0,Math.ceil((r.deadline-Date.now())/1000))} s</strong>`:r.expired?'<b>Zeit vorbei!</b>':''}
function begin(){
 r.phase='ask'
 let seconds=cfg.timer?(r.event===0?10:r.event===6?50:30):0
 if(r.b!=null)seconds=launchExtra()
 if(card()?.memory){r.phase='memory';seconds=5}
 if(r.q?.startsWith('supersprint-'))seconds=30
 if(kind()==='promi'){r.speaker=r.id;seconds=15}
 if(kind()==='tap'){r.hits=[0,0];seconds=10}
 if(kind()==='react')seconds=2+Math.random()*4
 if(kind()==='bomb')seconds=12+Math.random()*25
 if(kind()==='bottle')seconds=2
 if(['words','animal','mime'].includes(kind())){
 seconds=60;r.count=0
 r.words=mix((kind()==='animal'?'Affe Hund Katze Pferd Esel Schwein Kuh Löwe Schlange Ente Hahn Frosch Wolf Schaf Biene Elefant Möwe Eule Ziege Huhn':'Staubsauger Astronaut Fußball Zahnarzt Geburtstag Trampolin Disco Polizei Spiegel Schwimmen Kaktus Zähneputzen Gorilla Hochzeit Golf Klavier Skifahren Toast Fliege Schnarchen Regenbogen Rakete Supermarkt Kochen Koffer Pirat Zombie Rasieren Klettern Popcorn Verstecken Wecker Gitarre Achterbahn Angeln Eislaufen Einparken Fotografieren Pinguin Jonglieren').split(' '))
 }
 if(seconds)r.deadline=Date.now()+seconds*1000
 render()
}
function mini(b,p,op){
 const k=kind(),left=r.deadline
 let body=`<p>${b[1]}</p>`
 if(manualNew()||puzzleNew())return '<div class="center">'+extraUI(b)+'</div>'
 if(k==='promi'){
  if(r.done)return `<div class="center">${title(r.passed?'Aufgegeben!':'Zeit vorbei!',display(g.p[r.speaker])+' verliert.')}${btn('Sieg · '+display(g.p[r.victor]),'win:'+r.victor,'primary','Trophy')}</div>`
  if(r.speaker==null){r.speaker=r.id;r.deadline=Date.now()+15000}
  return `<div class="center"><div class="badge">${b[0]}</div>${title(display(g.p[r.speaker]),'ist dran')}${timer()}${body}${btn('Weiter','promiNext','primary huge','ArrowRight')}${btn('Aufgeben','promiPass','text')}</div>`
 }
 if(k==='react'||k==='tap'){
 if(!r.done)return `<div class="pads">${[p,op].map((x,i)=>btn(display(x)+'<br>'+(r.hits?r.hits[i]:left?'Warten …':'JETZT!'),'pad:'+i,'pad '+(!left?'green':''))).join(timer())}</div>`
 body+=`<h3>${r.hits?r.hits.join(' : '):r.early?'Frühstart!':'Schneller Finger!'}</h3>`
 }
 if(k==='stop'){
 if(!r.done)return body+title(display(r.times?op:p),'Triff die 10 Sekunden!')+btn(r.watch?'Stopp':'Start','watch','primary huge')
 body+=r.times.map(n=>(n/1000).toFixed(2)+' s').join(' / ')
 }
 if(r.words){
 let goal={animal:3,mime:4,words:5}[k]
 body+=timer()+title(r.done?(r.count>=goal?'Geschafft!':'Zeit vorbei'):r.words[0],r.count+' / '+goal)
 if(!r.done)return body+btn('Richtig','word:1','primary')+btn('Weiter','word:0')
 r.victor=r.count>=goal?r.id:-1
 }
 if(k==='bomb')return body+(left?'<h2 class="pulse">💣</h2>':title('Boom!','Wer hält das Handy?')+players(g.p))
 if(k==='bottle')return body+(left&&!r.spun?'<h2 class="bottle">🍾</h2>':title(display(g.p[r.bottle]))+timer()+btn('Geschafft','win:'+r.bottle,'primary')+btn('Verloren','bottleLoss'))
 return `<div class="center">${title(b[0])}${body}${r.victor!=null?btn(r.victor<0?'Zur Truhe':'Sieg · '+display(g.p[r.victor]),'win:'+r.victor,'primary'):title('Wer gewinnt?')+players([p,op])}</div>`
}
function roulette(){
 let x=g.p[r.target],owner=g.p[r.owner],t=all()[owner.t],i=r.prize,roll=r.phase==='rolling'
 let main=`<div class="center">${r.levelUp?'<div class="badge">LEVEL UP!</div>':''}
 ${r.glass?`<article class="event">Superglas voll! ${display(owner)} hat die vierte Karte. Freiwillige Wasserrunde.${btn(r.glassDone?'✓ Erfasst':'Superglas zählen','countGlass')}</article>`:r.filled?'<p>Superglas · '+r.filled+'/4 Karten gesammelt</p>':''}`
 if(i==null)return main+title(r.winner!=null?display(owner)+' gewinnt!':'Verloren!',r.winner!=null?'+'+xp()+' XP':'Die Truhe wartet.')+
 `<div class="crate">${icon('PackageOpen')}</div><p>Aufgabe für ${name(x)}</p>${btn('SPIN','spin','primary huge','Dices')}</div>`
 let [label,ic,c]=prize(i)
 const strip=`<div class="wheel"><div class="strip" style="animation-delay:-${roll?Math.max(0,3800-r.deadline+Date.now()):3800}ms">${r.strip.map(v=>{
 const [l,s,col]=r.double?[display(g.p[r.pair[v]]),'User',g.p[r.pair[v]].color]:prize(v)
 return `<div style="--c:${col}">${icon(s)}${l}</div>`}).join('')}</div></div>`
 if(roll)return main+title(r.double?'Double!':'Die Truhe')+strip+'</div>'
 let task=cfg.variant===2?'−'+[25,50,75,100,150][i]*(r.double?2:1)+' Punkte':i===2?r.task:i===4?'+100 XP'+(cfg.items?' und Schutzschild':''):i===3&&!cfg.variant?(r.tongue||'Sag dreimal schnell „Blaukraut bleibt Blaukraut“.'):label+' · freiwillig, Wasser geht immer'
 if(r.double&&cfg.variant!==2)task=sipCount(i,true)+' Schlücke · freiwillig, Wasser geht immer'
 const doubleLabel=cfg.variant===2?'Double':'Double → '+sipCount(i,true)+' Schlücke'
 return main+strip+`<h2 style="color:${c}">${display(x)}</h2><p>${task}</p>${btn('Bestätigen','take','primary','Check')}
 ${!r.double&&i!==4?[[owner,'me'],...(cfg.team?[[t,'team']]:[])].map(([y,k])=>y.tokens?btn(doubleLabel+' · '+display(y),'double:'+k,'double','Zap'):'').join(''):''}
 ${x.shield&&i!==4?btn('Schild benutzen','shield','','Shield'):''}${cfg.variant!==2?btn('Auslassen','skip','text'):''}</div>`
}
function expire(){
 delete r.deadline;tone(740,.25);buzz()
 if(r.phase==='rolling')r.phase='reward'
 else if(puzzleNew()&&r.phase==='ask'){
  if(r.studying){r.studying=false;r.deadline=Date.now()+15000}
  else {r.expired=true;endPuzzle(false)}
 }
 else if(r.phase==='memory'){r.phase='ask';if(cfg.timer)r.deadline=Date.now()+30000}
 else if(kind()==='promi'){r.done=true;r.victor=r.speaker===r.id?r.opp:r.id}
 else if(kind()==='tap'){r.done=true;let [a,b]=r.hits;if(a!==b)r.victor=a>b?r.id:r.opp}
 else if(kind()==='bottle'&&!r.spun){r.spun=true;r.deadline=Date.now()+10000}
 else if(r.words)r.done=true
 else r.expired=true
 render()
}
let last=Date.now()
setInterval(()=>{
 let now=Date.now(),elapsed=now-last;last=now
 if(!g||screen!=='play'||g.paused)return
 if(cfg.end===1){g.left=Math.max(0,g.left-elapsed);if($('#left'))$('#left').textContent=clock(g.left);if(!g.left)return finish()}
 if(r.deadline){
 let rem=r.deadline-now
 if(rem<=0)return expire()
 if($('#timer'))$('#timer').textContent=Math.ceil(rem/1000)+' s'
 if(r.phase==='rolling'&&now-lastTick>80+(3800-rem)**3/180000000){tone(400+Math.random()*200,.05);lastTick=now}
 }
},50)
function podium(a){
 let order=[...a].sort((x,y)=>y.points-x.points).slice(0,3)
 return '<div class="podium">'+order.map((x,i)=>`<div style="--pod:${x.color};--i:${i}">${i?'':icon('Crown')}${name(x)}<strong>${x.points}</strong></div>`).join('')+'</div>'
}
function download(){
 const h=hist[0],a=[...(h.team?h.teams:[]),...h.p]
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 c.width=1080;c.height=340+110*a.length
 ctx.fillStyle='#151122';ctx.fillRect(0,0,c.width,c.height)
 function print(t,x,y,size,color='#fff'){ctx.fillStyle=color;ctx.font='bold '+size+'px Outfit, sans-serif';ctx.fillText(t,x,y,960)}
 print('TRIEFELD',60,110,80,'#ccff49');print(h.date+'   /   '+h.turn+' Züge',60,170,34)
 a.forEach((p,i)=>{
 let y=260+i*110;print(p.name+'   ·   '+p.points+' Punkte   ·   Level '+level(p),60,y,40,p.color)
 print(p.right+' richtig  /  '+p.wrong+' falsch  /  '+p.duels+' Duelle  /  '+p.sips+' Schlücke  /  '+p.shots+' Shots  /  '+p.glass+' Gläser',60,y+44,27)
 })
 const link=document.createElement('a');link.download='Triefeld.png';link.href=c.toDataURL();link.click()
}
function ranking(a){return [...a].sort((x,y)=>y.points-x.points).map((x,i)=>`<article><div class="row spread"><b>#${i+1} · ${name(x)}</b><strong>${x.points} Pkt</strong></div>${meter(x)}<p>${x.right} richtig · ${x.wrong} falsch · ${x.duels} Duellsiege<br>${x.lucky}/${x.doubles} Double gewonnen · ${x.xp} XP</p></article>`).join('')}
function stats(h){
 let a=h.p,top=[...(h.team?h.teams:a)].sort((x,y)=>y.points-x.points)
 let awards=[['MVP','points'],['The Brain','right'],['Gladiator','duels'],['Glückspilz','lucky'],['Meme Lord',9],['Filmprofi',0]]
 return title(top.filter(x=>x.points===top[0].points).map(display).join(' & '),h.date+' · '+h.turn+' Züge')+podium(top)+ranking(top)+
 (h.team?'<h3>Einzelwertung</h3>'+ranking(a):'')+
 '<h3>Bestätigte Aktionen</h3><div class="table"><table><tr><th>Name</th><th>Schluck</th><th>Shot</th><th>Glas</th></tr>'+a.map(x=>`<tr><td>${display(x)}</td><td>${x.sips}</td><td>${x.shots}</td><td>${x.glass}</td></tr>`).join('')+'</table></div>'+
 awards.map(([t,k])=>{let val=x=>x[k]||x.by[k]||0,max=Math.max(...a.map(val));return max?`<p>${t} · ${a.filter(x=>val(x)===max).map(name).join(', ')}</p>`:''}).join('')
}
function historyPage(){
 let totals=new Map()
 for(let h of hist)for(let x of h.p)totals.set(x.name,(totals.get(x.name)||0)+x.xp)
 return bar('Statistik')+title('Karriere','Letzte 30 Partien · Gleiche Namen zählen zusammen.')+
 (hist.length?[...totals].sort((a,b)=>b[1]-a[1]).map(([n,xp])=>meter({name:n,xp,color:colors[0]})).join('')+hist.map((h,i)=>`<details><summary>${h.date} · ${h.team?'Teams':'Solo'} · ${h.turn} Züge</summary>${stats(h)}</details>`).join(''):'<p>Noch keine abgeschlossene Partie.</p>')
}
function editor(){return bar('Eigene Karten')+title('Euer Insider','Nur auf diesem Gerät. Bilder werden verkleinert.')+
 `<form id="create"><input required maxlength="200" name="q" placeholder="Frage"><input required maxlength="120" name="a" placeholder="Lösung">
 <label>Schwierigkeit<select name="d"><option value="1">Leicht</option><option value="2">Mittel</option><option value="3">Schwer</option></select></label>
 <input id="upload" type="file" accept="image/png,image/jpeg,image/webp"><div id="preview"></div>
 <label>Bildeffekt<select name="effect"><option value="zoom">Ausschnitt</option><option value="pixel">Verpixelt</option><option value="blur">Unscharf</option><option value="reveal">Langsam rauszoomen</option><option value="">Ganzes Bild</option></select></label>
 <button class="primary">Speichern</button></form>
 ${custom.map((x,i)=>btn(esc(x.q),'delete:'+i,'','Trash2')).join('')}`}
let fx=50,fy=50
document.onsubmit=e=>{
 e.preventDefault();let x=Object.fromEntries(new FormData(e.target))
 if(!x.a.trim()||!x.q.trim())return toast('Frage und Antwort fehlen.')
 x={...x,id:'c'+Date.now(),c:12,d:+x.d,img:editImage,x:fx,y:fy}
 try{write('cards',[x,...custom]);custom.unshift(x);go('editor');toast('Karte gespeichert')}catch{toast('Speicher voll. Entferne zuerst eine eigene Karte.')}
}
document.oninput=e=>{
 let {i,j}=e.target.dataset
 if(i!=null)(cfg.team?cfg.teams[i]:cfg.solo)[j]=e.target.value
}
document.onchange=async e=>{
 const el=e.target,k=el.dataset.k
 if(k){cfg[k]=+el.value;if(k==='end')cfg.target=0;render()}
 if(el.id==='upload'&&el.files[0]){
 el.form.querySelector('button').disabled=true
 try{
 let im=await createImageBitmap(el.files[0]),can=document.createElement('canvas'),s=Math.min(1,900/Math.max(im.width,im.height))
 can.width=im.width*s;can.height=im.height*s;can.getContext('2d').drawImage(im,0,0,can.width,can.height);im.close()
 editImage=can.toDataURL('image/jpeg',.76);fx=fy=50
 $('#preview').innerHTML=`<p>Tippe auf das Detail, das sichtbar sein soll.</p><img id="focus" src="${editImage}">`
 $('#focus').onclick=e=>{fx=e.offsetX/e.target.width*100;fy=e.offsetY/e.target.height*100;toast('Ausschnitt gesetzt')}
 }catch{toast('Bild nicht lesbar.')}finally{el.form.querySelector('button').disabled=false}
 }
}
function dialog(s){modal.innerHTML=small('X','close','Schließen')+s;if(!modal.open)modal.showModal()}
function pause(){g.paused=true;g.at=Date.now();save()}
function unpause(){if(g.paused&&r.deadline)r.deadline+=Date.now()-g.at;g.paused=false;last=Date.now()}
function go(s){modal.close();screen=s;if(s==='editor')editImage=''
 if(s!=='play')wake?.release();render();window.scrollTo(0,0)}
function render(){
 if(screen==='play'||screen==='result')window.scrollTo(0,0)
 save()
 app.className=screen
 app.innerHTML=({home,mode,setup,options,play,editor,stats:historyPage,result:()=>bar('Siegerehrung')+stats(hist[0])+btn('Ergebnis als Bild','download')+btn('Revanche','start','primary','RotateCcw')+btn('Aufstellung ändern','setup')+btn('Zum Menü','home')})[screen]()
 const canvas=$('.pixel canvas')
 if(canvas){const img=new Image();img.onload=()=>canvas.getContext('2d').drawImage(img,0,0,10,10);img.src=card().img||art[card().pic]}
}
function close(){modal.close();if(screen==='play'){unpause();render()}}
modal.oncancel=e=>{e.preventDefault();close()}
function action(a,k,l){
 const n=+k,j=+l
 if(['home','setup','options','stats','editor'].includes(a))return go(a)
 switch(a){
 case 'download':return download()
 case 'fullscreen':
 try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('Vollbild nicht verfügbar'))}catch{toast('Vollbild nicht verfügbar')}
 return close()
 case 'sound':pref.sound=!pref.sound;render();return
 case 'settings':return dialog(title('Einstellungen')+toggle('Sound','sound',pref)+toggle('Vibration','vibrate',pref)+(document.fullscreenEnabled?btn('Vollbild wechseln','fullscreen'):'')+btn('Fragen wiederholen','resetSeen')+'<p>Triefeld speichert alles lokal im Browser.</p><p>Bildkarten mit <a href="https://github.com/jdecked/twemoji">Twemoji</a> von Twitter und Mitwirkenden · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>')
 case 'resetSeen':flow=emptyFlow();remember();if(g)g.used=[];seen=[];write('seen',[]);toast('Fragen neu gemischt');return close()
 case 'toggle':
 if(k in pref){pref[k]=!pref[k];render();return action('settings')}
 cfg[k]=!cfg[k];break
 case 'rules':return dialog(title('So geht’s')+`<p>Legt das Handy in die Mitte. Ihr spielt einzeln oder als Teams. Pro Runde kommt jede Seite einmal dran.</p><h3>Antworten</h3><p>Solo antwortet nur die angezeigte Person. Im Team dürft ihr beraten. Bei offenen Fragen gewinnt die erste richtige oder beste Schätzung. Bei „Wer würde …“ stimmt ihr ab. Der Timer ist ein Signal, ihr entscheidet am Tisch.</p><h3>Truhe & Double</h3><p>Richtig? Ein Gegner bekommt die Aufgabe. Falsch? Du selbst. Alle 500 XP gibt es ein Level und bei aktiviertem Double einen Token, maximal zwei. Double lost mit 50:50 zwischen dir und der Gegenseite aus. Aus einem Schluck werden zwei, aus zwei werden vier. Bei einer Challenge, einem Zungenbrecher oder Shot ersetzt Double die Aufgabe durch zwei freiwillige Schlücke. Im Punktemodus verdoppelt sich der Abzug. Schilde blocken eine Aufgabe.</p><h3>Superglas</h3><p>Vier verpasste Superfragen füllen das gemeinsame Glas. Bei der vierten gibt es eine freiwillige Wasserrunde. Alle Trinkaktionen sind freiwillig und einzeln bestätigbar.</p><h3>Sieg</h3><p>Das Spiel endet beim gewählten Ziel. Es gewinnt, wer die meisten Punkte hat. Teamfragen geben allen Mitgliedern XP, dem Team einmal. Bei Gleichstand teilt ihr den Sieg.</p>`)
 case 'new':return dialog(title('Partie ersetzen?','Der aktive Spielstand geht verloren.')+btn('Neue Partie','discard','bad'))
 case 'discard':g=null;undo=null;write('undo',null);return go('mode')
 case 'mode':if(!k)return go('mode');cfg.team=!!n;return go('setup')
 case 'color':cfg.colors[n]=(cfg.colors[n]+1)%8;break
 case 'remove':if(cfg.team&&!j){cfg.teams.splice(n,1);cfg.colors.splice(n,1)}else(cfg.team?cfg.teams[n]:cfg.solo).splice(j,1);break
 case 'add':(cfg.team?cfg.teams[n]:cfg.solo).push('');break
 case 'addTeam':cfg.colors.push(cfg.teams.length%8);cfg.teams.push(['','']);break
 case 'mix':{let names=mix(cfg.teams.flatMap(a=>a.slice(1)));cfg.teams=cfg.teams.map(a=>[a[0],...names.splice(0,a.length-1)]);break}
 case 'cat':cfg.cats=cfg.cats.includes(n)?cfg.cats.filter(x=>x!==n):[...cfg.cats,n];break
 case 'cats':cfg.cats=cfg.cats.length?[]:categories.map((x,i)=>i).filter(i=>i!==11);break
 case 'start':return start()
 case 'pause':pause();return dialog(title('Pause')+btn('Weiter','close','primary')+btn('Zwischenstand','scores')+(undo?btn('Letzte Wertung zurücknehmen','undo'):'')+btn('Speichern & Menü','home')+btn('Partie beenden','end','bad'))
 case 'scores':if(!g.paused)pause();return dialog(title('Zwischenstand')+ranking(all()))
 case 'glass':pause();return dialog(title('Superglas · '+g.glass+'/4','Jede falsche Superantwort füllt eine Karte. Die vierte löst die Wasserrunde aus.')+btn('Zwischenstand','scores'))
 case 'undo':let remaining=g.left;g=undo;g.left=remaining;r=g.r;undo=null;write('undo',null);delete r.deadline;if(r.answer!=null){r.phase='ask';delete r.answer;if(r.tiles){r.picked=[];r.tiles=mix(card().order)}}if(r.b!=null){r.phase='ready';delete r.times;delete r.done;delete r.spun;delete r.passed;delete r.victor}return go('play')
 case 'end':return dialog(title('Jetzt auswerten?')+btn('Zur Siegerehrung','finish','primary'))
 case 'finish':return finish()
 case 'resume':unpause();awake();return go('play')
 case 'close':return close()
 case 'choose':question(draw(pool().filter(x=>x.c===n)));break
 case 'begin':return begin()
 case 'hint':r.hint++;break
 case 'resetOrder':r.tiles=mix(card().order);r.picked=[];break
 case 'tile':r.picked.push(r.tiles.splice(n,1)[0]);if(!r.tiles.length){
 r.answer=r.type==='Offen'?null:r.picked.join(' → ');r.phase='solution';delete r.deadline
 }break
 case 'answer':r.answer=r.options[n]
 case 'reveal':r.phase='solution';delete r.deadline;break
 case 'win':return evaluate(n)
 case 'bottleLoss':return evaluate(-1)
 case 'puzzle':return puzzleTap(n)
 case 'promiNext':
 case 'promiPass':
 if(r.done||g.paused||kind()!=='promi')return
 if(Date.now()>=r.deadline)return expire()
 if(a==='promiPass'){r.passed=true;return expire()}
 r.speaker=r.speaker===r.id?r.opp:r.id
 r.deadline=Date.now()+15000
 break
 case 'pad':
 if(kind()==='tap'){r.hits[n]++;$('.pads').querySelectorAll('button')[n].innerHTML=display(g.p[n?r.opp:r.id])+'<br>'+r.hits[n];return}
 r.early=!!r.deadline;r.victor=!!n!==r.early?r.opp:r.id;delete r.deadline;r.done=true;break
 case 'watch':if(!r.watch)r.watch=Date.now()
 else{(r.times??=[]).push(Date.now()-r.watch);delete r.watch;if(r.times.length===2){r.done=true;let [a,b]=r.times.map(t=>Math.abs(t-10000));if(a!==b)r.victor=a<b?r.id:r.opp}}break
 case 'word':r.count+=n;r.words.shift();if(!r.words.length){delete r.deadline;r.done=true}break
 case 'spin':return spin()
 case 'countGlass':r.glassDone=!r.glassDone;break
 case 'double':r.token=k;return spin(true)
 case 'skip':case 'shield':case 'take':return take(a!=='take',a==='shield')
 case 'delete':if(g&&[r.q,undo?.r.q].includes(custom[n].id))return toast('Karte gerade im Spiel.')
 return dialog(title('Karte löschen?')+btn('Löschen','erase:'+n,'bad'))
 case 'erase':custom.splice(n,1);write('cards',custom);return go('editor')
 }
 render()
}
document.addEventListener('pointerdown',e=>{
 const pad=e.target.closest('.pad')
 if(!pad)return
 e.preventDefault();action(...pad.dataset.a.split(':'))
})
document.onclick=e=>{
 let target=e.target.closest('[data-a]');if(!target||target.matches('.pad')&&e.detail)return
 if(window.AudioContext){audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}
 tone(360,.045);action(...target.dataset.a.split(':'))
}
window.addEventListener('pagehide',save)
render()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
