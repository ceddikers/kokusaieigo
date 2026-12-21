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
  // ---- online, through the Firebase Realtime Database: rooms/<room>/<id>/<part> = the part as JSON text.
  // Each phone signs in anonymously (no account, nothing asked) and its id is that sign-in, so it can only write its own record.
  // Its record is removed when it leaves or loses the connection; one that stops beating for 75 seconds is hidden anyway (it beats every 30).
  // A copy on the teacher's computer stays out of the students' rooms: its square joins only windows on that computer (?online=1 for the real one).
  const LOCAL=/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)&&!/[?&]online=1/.test(location.search);
  const SDK='https://www.gstatic.com/firebasejs/10.14.1/';
  let started=null,db=null,uid='';
  // resolves to true once this page can use the online square, false if it can't (no settings, blocked, no connection)
  function online(ms=12000){
    if(LOCAL)return Promise.resolve(true);
    if(typeof FIREBASE==='undefined'||!FIREBASE||!FIREBASE.databaseURL)return Promise.resolve(false);
    const load=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=SDK+f;s.onload=ok;s.onerror=no;document.head.append(s)});
    return started||(started=Promise.race([(async()=>{
      if(typeof firebase==='undefined'||!firebase.database){await load('firebase-app-compat.js');await Promise.all([load('firebase-auth-compat.js'),load('firebase-database-compat.js')])}
      if(!firebase.apps.length)firebase.initializeApp(FIREBASE);
      const u=await firebase.auth().signInAnonymously();uid=u.user.uid;db=firebase.database();return true})(),
      new Promise(ok=>setTimeout(()=>ok(false),ms))]).catch(e=>{console.warn('square offline',e);return false}).then(ok=>{if(!ok)started=null;return ok}));
  }
  function cloud(room,{quiet=false}={}){
    if(LOCAL)return tabs(room,{quiet});if(!db)throw Error('call Live.online() first');
    const key=String(room).replace(/[^a-z0-9-]/gi,'-'),id=uid,ref=db.ref('rooms/'+key),me=ref.child(id),others=new Map(),beats=new Map(),fns=new Set(),mine={};
    let off=0,closed=false;const tell=(i,k,v)=>{for(const f of [...fns])f(i,k,v)};
    const clock=db.ref('.info/serverTimeOffset'),tick=s=>{off=+s.val()||0};clock.on('value',tick);
    const read=snap=>{const o={};snap.forEach(c=>{try{o[c.key]=JSON.parse(c.val())}catch(e){}});return o};
    function took(snap){
      const i=snap.key;if(i===id||closed)return;const now=read(snap);beats.set(i,Date.now());
      const isNew=!others.has(i),rec=others.get(i)||{};if(isNew)others.set(i,rec);
      for(const k of Object.keys(rec))if(!(k in now)){rec[k]=null;tell(i,k,null)}
      for(const[k,v]of Object.entries(now))if(isNew||JSON.stringify(rec[k])!==JSON.stringify(v)){rec[k]=v;tell(i,k,v)}
    }
    const gone=snap=>{beats.delete(snap.key);if(others.delete(snap.key))tell(snap.key,null)};
    ref.on('child_added',took);ref.on('child_changed',took);ref.on('child_removed',gone);
    const write=(k,v)=>{if(quiet||closed)return;(v==null?me.child(k).remove():me.child(k).set(JSON.stringify(v))).catch(e=>console.warn('square write',e))};
    if(!quiet){me.onDisconnect().remove();write('beat',0)}
    const beat=setInterval(()=>{if(!quiet)write('beat',Math.round((Date.now()+off)/1000));for(const[i,at]of beats)if(Date.now()-at>75000){beats.delete(i);if(others.delete(i))tell(i,null)}},30000);
    const bye=()=>{if(!quiet)me.remove().catch(()=>{})};addEventListener('pagehide',bye);
    return{id,now:()=>Date.now()+off,all:()=>others,set(k,v){mine[k]=v;write(k,v)},on(f){fns.add(f);return()=>fns.delete(f)},
      close(){if(closed)return;closed=true;clearInterval(beat);ref.off();clock.off('value',tick);bye();removeEventListener('pagehide',bye);if(!quiet)me.onDisconnect().cancel().catch(()=>{})}};
  }
  // ---- nicknames, one student each: names/<adjective>-<animal> = {h,gone}. h is a fingerprint of the student's own key, which is
  // kept in their practice save, so all their devices share it. Names can't be read, only claimed (see sheet/firebase-rules.json).
  const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const within=(p,ms,v)=>Promise.race([p,new Promise(ok=>setTimeout(()=>ok(v),ms))]);
  // true when the name is this student's, false when somebody else has it. No connection, or no rules for it yet: true
  async function claim(name,key,old){
    if(!db||!key)return true;const h=await sha(key);
    try{if(!await within(db.ref('owners/'+uid).set(name).then(()=>true),8000,false))return true}catch(e){return true}
    try{await within(db.ref('names/'+name).set({h,gone:false}),8000)}catch(e){return !/permission/i.test(String(e&&(e.code||e.message)))}
    if(old&&old!==name)db.ref('names/'+old).set({h,gone:true}).catch(()=>{});
    return true;
  }
  return{tabs,online,cloud,claim};
})();
