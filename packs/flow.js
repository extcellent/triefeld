"use strict";
const emptyFlow=()=>({recent:[],rounds:[],answers:[],families:[],games:[],variants:{},lastVariant:{}})
let flow=JSON.parse(localStorage.getItem('tf-flow')||'null')||emptyFlow()
function remember(){write('flow',flow)}
function sampleVariant(title){
 const choices=variants[title]
 if(!choices)return
 let bag=flow.variants[title]
 if(!bag?.length){
  bag=mix(choices)
  if(bag.length>1&&bag.at(-1)===flow.lastVariant[title])bag.reverse()
  flow.variants[title]=bag
 }
 return flow.lastVariant[title]=bag.pop()
}
function chooseBattle(){
 let prior=flow.games.length?flow.games:(g.used||[])
 const last=prior.at(-1)
 if(prior.length>=battles.length)prior=[]
 const eligible=battles.map((_,i)=>i).filter(i=>!prior.includes(i)&&i!==last)
 r.b=pick(eligible)
 flow.games=[...prior,r.b]
 g.used=flow.games.slice()
 r.variant=sampleVariant(battles[r.b][0])
 remember()
}
const availableCards=cards=>{
 const used=new Set(seen)
 return cards.filter(q=>!used.has(q.id))
}
function families(q){
 const keys=[q.family]
 if(q.id.startsWith('q')&&q.c===2&&q.q.includes('Hauptstadt')){
  keys.push('place:'+q.q.split('\n').at(-1),'place:'+q.a)
 }
 return keys.filter(Boolean)
}
const norm=v=>(v||'').trim().toLowerCase().replace(/\s*\(.+?\)/g,'')
function draw(cards){
 let fresh=availableCards(cards)
 if(!fresh.length){
  const poolIDs=new Set(cards.map(q=>q.id))
  seen=seen.filter(id=>!poolIDs.has(id))
  fresh=cards
 }
 function prefer(test){let preferred=fresh.filter(test);if(preferred.length)fresh=preferred}
 prefer(q=>q.id!==flow.recent.at(-1))
 prefer(q=>!q.a||norm(q.a)!==flow.answers.at(-1))
 prefer(q=>!flow.recent.includes(q.id))
 prefer(q=>!families(q).some(k=>flow.families.includes(k)))
 prefer(q=>!flow.answers.slice(-4).includes(norm(q.a)))
 // Give equal weight to eligible categories, with a cooldown for recent picks.
 const active=[...new Set(fresh.map(q=>q.c))]
 const gap=Math.min(active.length-1,Math.ceil(active.length/2))
 const cool=gap?flow.rounds.slice(-gap):[]
 const available=active.filter(c=>!cool.includes(c))
 const weights=available.map(c=>flow.rounds.filter(t=>t===c).length)
 const min=Math.min(...weights)
 const cat=pick(available.filter((c,i)=>weights[i]<=min+1))
 fresh=fresh.filter(q=>q.c===cat)
 const format=q=>q.id.startsWith('q')?'original':q.id.split('-')[0]
 const previous=flow.formats?.[cat]
 prefer(q=>format(q)!==previous)
 const x=pick(fresh)
 ;(flow.formats??={})[cat]=format(x)
 seen.push(x.id)
 flow.recent=[...flow.recent.slice(-49),x.id]
 flow.rounds=[...flow.rounds.slice(-39),x.c]
 flow.answers=[...flow.answers.slice(-3),norm(x.a)]
 flow.families=[...flow.families,...families(x)].slice(-25)
 write('seen',seen);remember()
 return x
}
const manualNew=()=>['duel','solo'].includes(kind())
const puzzleNew=()=>['stroop','calc','digits','reverse','sort'].includes(kind())
function launchExtra(){
 const k=kind(),n=Number(r.variant)
 delete r.done;delete r.expired;delete r.victor
 if(manualNew())return battles[r.b][3]
 if(!puzzleNew())return 0
 r.progress=0
 if(k==='sort'){
  r.tiles=mix(Array.from({length:90},(_,i)=>10+i)).slice(0,n)
  return 10
 }
 if(k==='digits'||k==='reverse'){
  r.digits=Array.from({length:n},()=>Math.floor(10*Math.random()))
  r.studying=true;return 5
 }
 nextPuzzle()
 return n
}
const inks=['#ff7777','#79b6ff','#74ee93','#ffe763'],inkNames=['Rot','Blau','Grün','Gelb']
function nextPuzzle(){
 if(kind()==='stroop'){
  const i=pick([0,1,2,3])
  r.ink=inks[i];r.label=pick(inkNames.filter(x=>x!==inkNames[i]));r.expected=inkNames[i]
  r.tiles=inkNames
 }else{
  const a=pick([4,5,6,7,8,9,10,11,12]),b=3+Math.floor(Math.random()*9),op=pick(['+','−','×'])
  r.label=op==='−'?(a+b)+' − '+b:a+' '+op+' '+b
  r.expected=op==='−'?a:op==='+'?a+b:a*b
  r.tiles=mix([r.expected,r.expected+1,r.expected-2,r.expected+4])
 }
}
function extraUI(b){
 const k=kind()
 let s=title(b[0],b[1])+timer()
 if(manualNew()){
  if(k==='duel')return s+title('Wer gewinnt?')+players([actor(),g.p[r.opp]])
  return s+btn('Geschafft','win:'+r.id,'primary','Check')+btn('Nicht geschafft','win:-1','bad','X')
 }
 if(r.done)return title(r.victor===r.id?'Geschafft!':r.expired?'Zeit vorbei!':'Daneben!',r.solution||'')+btn('Zur Truhe','win:'+r.victor,'primary')
 if(r.studying)return s+title(r.digits.join(' '))
 if(r.digits)s+=title(r.digits.map((_,i)=>i<r.progress?'•':'_').join(' '))
 else if(k!=='sort')s+=`<h2 style="color:${r.ink||'white'}">${r.label}</h2><p>${r.progress} / ${k==='stroop'?5:4}</p>`
 const tiles=r.digits?[1,2,3,4,5,6,7,8,9,0]:r.tiles
 return s+'<div style="width:100%;display:grid;grid-template-columns:repeat('+((r.digits||k==='sort')?3:2)+',1fr);gap:10px">'+tiles.map((v,i)=>btn(v,'puzzle:'+i)).join('')+'</div>'
}
function endPuzzle(ok){
 delete r.deadline;r.done=true;r.victor=ok?r.id:-1
 if(!ok)r.solution='Richtig wäre '+(r.digits?(kind()==='reverse'?[...r.digits].reverse():r.digits).join(' '):kind()==='sort'?Math.min(...r.tiles):r.expected)+' gewesen.'
}
function puzzleTap(i){
 if(!puzzleNew()||r.phase!=='ask'||r.done||r.studying||g.paused)return
 if(Date.now()>=r.deadline)return expire()
 const k=kind()
 if(r.digits){
  const index=k==='reverse'?r.digits.length-1-r.progress:r.progress
  if(r.digits[index]!==((i+1)%10))endPuzzle(false)
  else if(++r.progress===r.digits.length)endPuzzle(true)
 }else if(k==='sort'){
  if(r.tiles[i]!==Math.min(...r.tiles))endPuzzle(false)
  else {r.tiles.splice(i,1);if(!r.tiles.length)endPuzzle(true)}
 }else if(r.tiles[i]!==r.expected)endPuzzle(false)
 else if(++r.progress===(k==='stroop'?5:4))endPuzzle(true)
 else nextPuzzle()
 render()
}
