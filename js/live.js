'use strict';
// Being in the same place at the same time. Each person has one small record with named parts (who, at, act, sled...),
// and only ever writes their own. Everyone else is told when a part changes. Nobody is in charge, so nothing breaks when
// somebody leaves. tabs() joins windows on the same computer, for trying things out; an online one can have the same shape:
//   id, now(), set(part,value), all() = Map of id -> record, on((id,part,value)=>...) with part null when somebody leaves, close()
const Live=(()=>{
  const GONE=9000,BEAT=2000;
  // quiet: only looking in from outside. The others are not told, and nothing is written
  function tabs(room,{quiet=false}={}){
    const id=Math.random().toString(36).slice(2,10),ch=new BroadcastChannel('eigo.'+room),mine={},others=new Map(),seen=new Map(),fns=new Set();
    const tell=(i,k,v)=>{for(const f of [...fns])f(i,k,v)},send=m=>ch.postMessage({id,...m});
    function drop(i){if(others.delete(i)){seen.delete(i);tell(i,null)}}
    ch.onmessage=({data:m})=>{
      if(!m||typeof m.id!=='string'||m.id===id)return;
      if(m.bye)return drop(m.id);
      if(m.hello&&!quiet)send({all:mine});if(!m.all&&!others.has(m.id))return;seen.set(m.id,Date.now());
      const rec=others.get(m.id)||{};if(m.all){const isNew=!others.has(m.id);others.set(m.id,rec);for(const[k,v]of Object.entries(m.all))if(isNew||JSON.stringify(rec[k])!==JSON.stringify(v)){rec[k]=v;tell(m.id,k,v)}}
      else if(m.k&&others.has(m.id)){rec[m.k]=m.v;tell(m.id,m.k,m.v)}
    };
    const beat=setInterval(()=>{if(!quiet)send({all:mine});for(const[i,at]of seen)if(Date.now()-at>GONE)drop(i)},BEAT);
    const bye=()=>{if(!quiet)send({bye:true})};addEventListener('pagehide',bye);send(quiet?{hello:true}:{hello:true,all:mine});
    return{id,now:()=>Date.now(),all:()=>others,set(k,v){mine[k]=v;send({k,v})},on(f){fns.add(f);return()=>fns.delete(f)},close(){bye();clearInterval(beat);removeEventListener('pagehide',bye);ch.close()}};
  }
  return{tabs};
})();
