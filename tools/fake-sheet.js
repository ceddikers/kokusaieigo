// A pretend Google Sheet that runs sheet/Code.gs on this computer. Used by tools/test.js and tools/serve.js.
const fs=require('fs'),path=require('path'),vm=require('vm'),A=require('assert');
// Colours, formulas and charts only change how the Sheet looks: here they are accepted and do nothing.
// Anything else the pretend Sheet does not have still fails, so a mistake in what the script reads or writes is caught.
const LOOKS=/^(when|hide|set(?!Value|Values$)|insert(?!Sheet$)|remove|new|add|create|build$|clear$|getCharts$)/;
const looks=o=>new Proxy(o,{get:(t,k)=>k in t||typeof k!=='string'||!LOOKS.test(k)?t[k]:k==='getCharts'?()=>[]:()=>looks({})});
// cost: how many times the script went to the Sheet, and how many cells it read and wrote (tools/stress.js uses it)
const cost={calls:0,read:0,wrote:0};
function sheet(){
  const c=[],get=(r,k)=>(c[r-1]||[])[k-1]??'',real=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)?new Date(v+'T00:00:00+09:00'):v, // the real Sheet turns date text into dates
    put=(r,k,v)=>{v=real(v);while(c.length<r)c.push([]);c[r-1][k-1]=v};
  const range=(r,k,h=1,w=1)=>{A(r>0&&k>0&&h>0&&w>0,'a range must start at row 1, column 1 or later');const o={
    getValues:()=>(cost.calls++,cost.read+=h*w,Array.from({length:h},(_,i)=>Array.from({length:w},(_,j)=>get(r+i,k+j)))),
    setValues:v=>{cost.calls++;cost.wrote+=h*w;A.equal(v.length,h);v.forEach((row,i)=>{A.equal(row.length,w);row.forEach((x,j)=>put(r+i,k+j,x))});return looks(o)},
    getValue:()=>(cost.calls++,cost.read++,get(r,k)),setValue:v=>{cost.calls++;cost.wrote++;put(r,k,v);return looks(o)},setFontWeight:()=>looks(o),setNumberFormat:()=>looks(o)};return looks(o)};
  return looks({c,getRange:(r,...a)=>typeof r==='string'?range(1,1):range(r,...a),getLastRow:()=>(cost.calls++,c.length),getLastColumn:()=>(cost.calls++,Math.max(0,...c.map(r=>r.length))),getMaxColumns:()=>1e4,getFilter:()=>null,appendRow:v=>{cost.calls++;cost.wrote+=v.length;c.push(v.map(real))},
    insertColumnsAfter:(at,n)=>c.forEach(r=>{while(r.length<at)r.push('');r.splice(at,0,...Array(n).fill(''))}),setFrozenRows(){},setFrozenColumns(){},setConditionalFormatRules(){}});
}
module.exports=()=>{
  const tabs={},cache=new Map(),notes=[],rule=()=>looks({});
  const ss={getDeveloperMetadata:()=>notes.slice(),addDeveloperMetadata(k,v){A(typeof v==='string');notes.push({getKey:()=>k,getValue:()=>v});return ss},setSpreadsheetTimeZone(){},getSheetByName:k=>tabs[k]||null,insertSheet:k=>{A(!tabs[k],'the tab exists already');return tabs[k]=sheet()}};
  // the Sheet's clock: the end of the vacation unless a test sets clock.t, so every quiz day has already come
  const clock={t:Date.parse('2027-01-11T12:00:00+09:00')};
  class FakeDate extends Date{constructor(...a){a.length?super(...a):super(clock.t)}static now(){return clock.t}}
  const G=vm.createContext({Date:FakeDate,SpreadsheetApp:{getActiveSpreadsheet:()=>ss,getUi:()=>looks({}),newConditionalFormatRule:rule,flush(){},InterpolationType:{NUMBER:'NUMBER'}},Charts:{ChartType:{LINE:'LINE',COLUMN:'COLUMN'}},
    LockService:{getScriptLock:()=>({tryLock:()=>true,waitLock(){},releaseLock(){}})},
    CacheService:{getScriptCache:()=>({get:k=>cache.get(k)||null,remove:k=>cache.delete(k),getAll:ks=>Object.fromEntries(ks.filter(k=>cache.has(k)).map(k=>[k,cache.get(k)])),put:(k,v)=>{A(v.length<1e5,'too big for the cache');cache.set(k,v)}})},
    Utilities:{formatDate:(d,z,f)=>{const s=new Date(+d+9*36e5).toISOString();return f==='yyyy-MM-dd'?s.slice(0,10):s.slice(0,19).replace('T',' ')}},
    ContentService:{MimeType:{},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})}});
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../sheet/Code.gs'),'utf8'),G);
  return{G,tabs,cache,notes,cost,clock};
};
