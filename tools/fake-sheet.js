// A pretend Google Sheet that runs sheet/Code.gs on this computer. Used by tools/test.js and tools/serve.js.
const fs=require('fs'),path=require('path'),vm=require('vm'),A=require('assert');
function sheet(){
  const c=[],get=(r,k)=>(c[r-1]||[])[k-1]??'',real=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)?new Date(v+'T00:00:00+09:00'):v, // the real Sheet turns date text into dates
    put=(r,k,v)=>{v=real(v);while(c.length<r)c.push([]);c[r-1][k-1]=v};
  const range=(r,k,h=1,w=1)=>{A(r>0&&k>0&&h>0&&w>0,'a range must start at row 1, column 1 or later');const o={
    getValues:()=>Array.from({length:h},(_,i)=>Array.from({length:w},(_,j)=>get(r+i,k+j))),
    setValues:v=>{A.equal(v.length,h);v.forEach((row,i)=>{A.equal(row.length,w);row.forEach((x,j)=>put(r+i,k+j,x))});return o},
    setValue:v=>{put(r,k,v);return o},setFontWeight:()=>o,setNumberFormat:()=>o};return o};
  return{c,getRange:(r,...a)=>typeof r==='string'?range(1,1):range(r,...a),getLastRow:()=>c.length,appendRow:v=>c.push(v.map(real)),
    setFrozenRows(){},setFrozenColumns(){},setConditionalFormatRules(){}};
}
module.exports=()=>{
  const tabs={},cache=new Map(),rule=()=>{const o={whenFormulaSatisfied:()=>o,setBackground:()=>o,setRanges:()=>o,build:()=>o};return o};
  const ss={setSpreadsheetTimeZone(){},getSheetByName:k=>tabs[k]||null,insertSheet:k=>{A(!tabs[k],'the tab exists already');return tabs[k]=sheet()}};
  const G=vm.createContext({SpreadsheetApp:{getActiveSpreadsheet:()=>ss,newConditionalFormatRule:rule,flush(){}},
    LockService:{getScriptLock:()=>({tryLock:()=>true,waitLock(){},releaseLock(){}})},
    CacheService:{getScriptCache:()=>({get:k=>cache.get(k)||null,remove:k=>cache.delete(k),getAll:ks=>Object.fromEntries(ks.filter(k=>cache.has(k)).map(k=>[k,cache.get(k)])),put:(k,v)=>{A(v.length<1e5,'too big for the cache');cache.set(k,v)}})},
    Utilities:{formatDate:(d,z,f)=>{const s=new Date(+d+9*36e5).toISOString();return f==='yyyy-MM-dd'?s.slice(0,10):s.slice(0,19).replace('T',' ')}},
    ContentService:{MimeType:{},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})}});
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../sheet/Code.gs'),'utf8'),G);
  return{G,tabs,cache};
};
