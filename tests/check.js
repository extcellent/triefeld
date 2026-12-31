async function check(page,shot){
const run=f=>page.evaluate(f)
await run(()=>{
 cfg.events=false;cfg.end=4;cfg.variant=1;cfg.cats=categories.map((x,i)=>i)
 start()
 const promi=battles.findIndex(b=>b[2]==='promi')
 if(promi<0)throw Error('Missing Promi-Pingpong')
 r=g.r={id:0,opp:2,type:'Duell',phase:'ready',event:-1,b:promi}
 begin()
 if(r.speaker!==0||r.deadline-Date.now()<14500)throw Error('Promi start')
 r.deadline=Date.now()+1000
 action('promiNext')
 if(r.speaker!==2||r.deadline-Date.now()<14500)throw Error('Promi switch')
 r.deadline=Date.now()-1
 action('promiNext')
 if(r.victor!==0||r.deadline)throw Error('Promi timeout')
 evaluate(r.victor)
 if(r.target!==2)throw Error('Promi loser')
 action('undo');begin();action('promiPass')
 if(r.victor!==2)throw Error('Promi pass')
 const cycle=tasks.map(()=>nextTask('challenges',tasks))
 if(new Set(cycle).size!==tasks.length||nextTask('challenges',tasks)===cycle.at(-1))throw Error('Repeated task')
 for(const [prizeId,count] of [[0,2],[1,4],[2,2],[3,2]]){
  r=g.r={id:0,opp:2,type:'Solo',phase:'reward',event:-1,owner:0,target:2,prize:prizeId}
  g.p[0].tokens=1
  action('double','me');expire()
  const x=g.p[r.target],before=x.sips
  if(!app.innerText.includes(count+' Schlücke')||app.innerText.includes('Zusätzlich'))throw Error('Double text')
  take()
  if(x.sips!==before+count||x.shots)throw Error('Double totals')
 }
 start()
 for(let q of deck){
 r=g.r={id:0,opp:2,type:'Solo',phase:'ready',event:-1}
 question(q);begin()
 if([...(q.pics||[]),q.pic].some(k=>k&&!art[k]))throw Error('art '+q.id)
 if(!q.a&&q.c!==11||q.options&&!q.options.includes(q.a))throw Error(q.id)
 if(q.memory)expire()
 if(q.order)for(let i=0;i<4;i++)action('tile','0')
 if(q.clues)action('hint')
 if(q.options)action('answer','0')
 else if(q.c!==11)action('reveal')
 if(!app.innerText.trim()||app.innerText.includes('undefined'))throw Error(q.id+' '+app.innerText)
 }
 r=g.r={id:0,opp:2,type:'Solo',phase:'ready',event:-1}
 question(deck.find(q=>q.pics&&!q.memory));begin()
})
await shot('pics')
for(const id of ['ort-0','symbol-0','outline-2','flagge-2','detail-3']){
 await page.evaluate(id=>{
  r=g.r={id:0,opp:2,type:'Solo',phase:'ready',event:-1}
  question(deck.find(q=>q.id===id));begin()
 },id)
 await page.evaluate(async()=>{for(const image of document.images)await image.decode()})
 await shot(id)
}
await page.evaluate(async()=>{
 const urls=new Set(deck.flatMap(q=>[q.img,...(q.pics||[]).map(k=>art[k]),art[q.pic]]).filter(Boolean))
 for(const url of urls){
  const image=new Image()
  image.src=url
  await image.decode()
 }
})
await run(()=>{
 if(deck.length!==3655||deck.filter(q=>q.special).length!==100||battles.length!==60)throw Error('pack size')
 if(new Set(deck.map(q=>q.id)).size!==deck.length)throw Error('duplicate IDs')
 for(let i=0;i<battles.length;i++){
 r=g.r={id:0,opp:2,type:'Duell',phase:'ready',event:-1,b:i,bottle:1}
 r.variant=sampleVariant(battles[i][0])
 begin()
 if(puzzleNew()){
  if(r.studying)expire()
  for(let turn=0;turn<12&&!r.done;turn++){
   let at=r.digits?(r.digits[kind()==='reverse'?r.digits.length-r.progress-1:r.progress]+9)%10:r.tiles.indexOf(kind()==='sort'?Math.min(...r.tiles):r.expected)
   puzzleTap(at)
  }
  if(r.victor!==r.id)throw Error('puzzle '+i)
 }
 if(kind()==='react')action('pad','1')
 if(kind()==='tap')action('pad','0')
 if(kind()==='stop')for(let j=0;j<4;j++)action('watch')
 if(r.words)action('word','1')
 while(r.deadline)expire()
 if(!app.querySelector('[data-a^="win"]'))throw Error('battle '+i)
 }
 r=g.r={id:0,opp:2,type:'Team',phase:'ready',event:-1,sup:true}
 question(deck[0]);begin();action('reveal');g.glass=3;evaluate(-1)
 if(!r.glass||g.glass!==0)throw Error('glass')
 action('countGlass');spin();expire();take()
 if(g.p[0].glass!==1)throw Error('glass total')
 action('undo')
 if(g.p[0].glass||g.glass!==3)throw Error('undo')
 g.p[0].xp=490;evaluate(0)
 if(g.p[0].tokens!==1)throw Error('token')
 spin();expire()
})
await shot('spin')
await run(()=>{
 action('double','me');expire()
 if(g.p[0].tokens||g.p[0].doubles!==1)throw Error('double')
 take();finish()
 cfg.team=false;cfg.end=0;cfg.target=0;cfg.battle=0;cfg.events=false;cfg.choice=false;cfg.cats=[0];start()
 for(let i=0;i<6;i++){begin();action('reveal');evaluate(r.id);spin();expire();take()}
 if(screen!=='result'||hist[0].turn!==6)throw Error('end')
 console.log('passed')
})
await shot('result')
}
module.exports=check
