"use strict";
// Append only. Existing positions, including custom cards at 12, are persisted.
categories.push('Fußball','WTF Facts','Autos & Marken','Geschichte','Essen & Tiere')
const expansion=(()=>{
 const ids=new Map()
 function put(tag,c,d,q,a,extra={}){
  const n=ids.get(tag)||0
  ids.set(tag,n+1)
  deck.push({id:tag+'-'+n,c,d,q,a,...extra})
 }
 function table(tag,c,source,spec){
  const data=source.trim().split(';').map(s=>s.trim().split('|'))
  for(const [i,row] of data.entries()){
   for(const [j,[template,key,d,mc]] of spec.entries()){
    if(!row[key]||row[key]==='-')continue
    const q=template.replace(/@(\d)/g,(_,n)=>row[n])
    const meta={family:tag+i}
    if(mc){
     const choices=[...new Set(data.map(r=>r[key]))].filter(v=>v!==row[key]&&v!=='-'&&v)
     const start=(i*17+j*7)%choices.length
     meta.options=[row[key],...choices.concat(choices).slice(start,start+3)]
    }
    put(tag,c,d,q,row[key],meta)
   }
  }
 }
 function facts(tag,c,d,source){
  for(const [q,a,note,b,e,f] of source.trim().split(';').map(s=>s.trim().split('|'))){
   put(tag,c,d,q,a,{note,options:b?[a,b,e,f]:undefined})
  }
 }
 return {put,table,facts}
})()
