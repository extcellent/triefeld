// Run from the repository root with Node 24. No test dependencies.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const files=Array.from(fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g),m=>m[1])
const storage=new Map()
const context=vm.createContext({console,assert,localStorage:{
 getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)
},document:{querySelector:s=>s.includes('canvas')?null:{},addEventListener(){}},navigator:{},window:{addEventListener(){},scrollTo(){}},setInterval(){},structuredClone})
for(const file of files)vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file})
vm.runInContext(`
const hashes=new Set()
for(const x of deck){
 assert.ok(x.q&&x.id&&categories[x.c]&&[1,2,3].includes(x.d))
 assert.ok(x.a||x.c===11)
 const hash=JSON.stringify([x.q,x.a,x.pics,x.pic,x.img])
 assert.ok(!hashes.has(hash),x.id)
 hashes.add(hash)
 if(x.options){assert.ok(x.options.includes(x.a));assert.equal(x.options.length,new Set(x.options).size)}
}
assert.equal(deck.filter(x=>x.c===8&&!x.special).length,480)
assert.equal(deck.filter(x=>x.special).length,100)
assert.equal(battles.length,60)
let seed=512
Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
go=()=>{}
cfg.end=4
const ids=new Set(),games=[],counts={}
let lastAnswer='',supers=0
for(let round=0;round<10;round++){
 cfg.team=round%2===0
 cfg.solo=Array(3+round%2).fill('')
 start()
 for(let step=0;step<50;step++){
  if(r.choices)question(draw(pool().filter(x=>x.c===r.choices[0])))
  if(r.b!=null){
   assert.notEqual(games.at(-1),r.b)
   games.push(r.b)
  }else{
   const q=card()
   assert.ok(!ids.has(q.id),'duplicate '+q.id)
   ids.add(q.id)
   counts[q.c]=(counts[q.c]||0)+1
   assert.notEqual(norm(q.a),lastAnswer)
   lastAnswer=norm(q.a)
   if(r.sup)supers++
   else assert.ok(!q.special)
  }
  if(step!==49){g.t=(g.t+g.dir+all().length)%all().length;g.turn++;next()}
 }
 flow=read('flow',emptyFlow())
 seen=read('seen',[])
}
for(let i=0;i<games.length;i+=60)assert.equal(new Set(games.slice(i,i+60)).size,Math.min(60,games.length-i))
flow=emptyFlow()
assert.equal(new Set(Array.from({length:40},()=>sampleVariant('Themen-Pingpong'))).size,40)
console.log({unique:ids.size,games:games.length,supers,counts})
`,context)
