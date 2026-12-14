// node tools/test-send.js : how results are kept and sent when the Sheet works, fails, or says the quiz was taken.
const fs=require('fs'),path=require('path'),vm=require('vm'),A=require('assert');
const src=fs.readFileSync(path.join(__dirname,'../js/store.js'),'utf8');
function device(reply){
  const data={},log=[];
  const ctx=vm.createContext({SHEET_URL:'x',AbortController,setTimeout,clearTimeout,Error,
    localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>{data[k]=v}},
    fetch:async(u,o)=>{const b=JSON.parse(o.body);log.push(b.act);const r=reply(b);if(!r)throw Error('offline');return{json:async()=>r}}});
  return{S:vm.runInContext(src+';Store',ctx),log};
}
(async()=>{
  let up=false;const d=device(()=>up?{ok:true}:null);
  d.S.queue({act:'start',id:'a'});d.S.queue({act:'finish',id:'a'});
  await d.S.flush();A(d.S.waiting('a'),'kept while offline');
  up=true;await Promise.all([d.S.flush(),d.S.flush()]);A(!d.S.waiting('a'),'sent once back');
  A.deepEqual(d.log,['start','start','finish'],'in order, and not twice');
  const busy=device(()=>({ok:false,retry:true}));busy.S.queue({act:'finish',id:'b'});await busy.S.flush();A(busy.S.waiting('b'),'busy Sheet: kept');
  const no=device(()=>({ok:false,error:'not valid'}));no.S.queue({act:'finish',id:'c'});await no.S.flush();A(!no.S.waiting('c'),'refused: dropped');
  const html=device(()=>({}));html.S.queue({act:'finish',id:'d'});await html.S.flush();A(html.S.waiting('d'),'strange reply: kept');
  const fresh=device(()=>({ok:true}));await fresh.S.flush();fresh.S.queue({act:'finish',id:'e'});await fresh.S.flush();A(!fresh.S.waiting('e'),'opened with nothing waiting, then sends a result');
  console.log('sending: all checks passed');
})().catch(e=>{console.error(e);process.exit(1)});
