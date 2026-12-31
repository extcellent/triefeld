// Use a clean browser context at the same origin. The first 650 IDs belong to v1.
module.exports=async function upgrade(browser,url){
 const page=await browser.newPage()
 try{
  await page.goto(url)
  const before=await page.evaluate(()=>{
   cfg.cats=[0,5,12]
   cfg.team=true;cfg.end=4;cfg.battle=0;cfg.events=false;cfg.choice=false
   const item={id:'c143',c:12,d:1,q:'Welche Farbe?',a:'Blau'}
   custom=[item];write('cards',custom)
   start()
   r=g.r={id:0,opp:2,type:'Solo',phase:'ready',event:-1}
   question(deck[1])
   g.p[0].tokens=1;g.p[0].xp=521;g.glass=3
   pause();delete cfg.packVersion;write('cfg',cfg)
   write('seen',['q0','q1'])
   localStorage.removeItem('tf-flow')
   return {id:r.q,custom,player:g.p[0],glass:g.glass,cats:cfg.cats,question:card().q}
  })
  await page.reload()
  await page.click('[data-a="resume"]')
  const after=await page.evaluate(()=>({id:r.q,custom,player:g.p[0],glass:g.glass,cats:cfg.cats,question:card().q}))
  require('node:assert/strict').deepEqual(after,before)
  await page.click('[data-a="begin"]')
  await page.click('[data-a="reveal"]')
  await page.click('[data-a="win:0"]')
  console.log('v1 save and custom card ok')
 }finally{await page.close()}
}
