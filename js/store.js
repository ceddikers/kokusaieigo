'use strict';
// What is kept on the device, and the queue of results waiting to reach the Sheet.
const Store=(()=>{
  const mem={};
  const get=k=>{try{const v=localStorage.getItem('eigo.'+k);return v?JSON.parse(v):mem[k]}catch(e){return mem[k]}};
  const set=(k,v)=>{mem[k]=v;try{localStorage.setItem('eigo.'+k,JSON.stringify(v))}catch(e){}};
  const key=(num,date)=>'quiz.'+num+'.'+date;
  async function post(body,ms,keep){
    const pin=body.num&&body.pin===undefined&&get('pin.'+body.num);if(pin)body={...body,pin}; // the Sheet checks it before saving anything for this student
    const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
    try{ // plain text, because Google's script can't answer a browser's JSON pre-check
      const r=await fetch(SHEET_URL,{method:'POST',body:JSON.stringify(body),headers:{'Content-Type':'text/plain;charset=utf-8'},signal:c.signal,keepalive:!!keep});
      const j=await r.json();if(!j||typeof j.ok!=='boolean')throw Error('bad reply');if(j.error==='pin'&&Store.onPin)Store.onPin(body.num);return j;
    }finally{clearTimeout(t)}
  }
  const queue=body=>set('outbox',(get('outbox')||[]).concat([body]));
  const waiting=id=>(get('outbox')||[]).some(b=>b.id===id);
  let busy=null;
  function flush(){
    if(!SHEET_URL)return Promise.resolve();
    return busy||(busy=(async()=>{
      try{for(let b;(b=(get('outbox')||[])[0]);){
        const r=await post(b,20000);
        if(!r.ok&&r.retry)break;
        set('outbox',(get('outbox')||[]).slice(1)); // sent, or refused for good
      }}catch(e){}
    })().then(()=>{busy=null}));
  }
  return{get,set,post,queue,waiting,flush,quiz:(n,d)=>get(key(n,d)),saveQuiz:(n,d,q)=>set(key(n,d),q)};
})();
