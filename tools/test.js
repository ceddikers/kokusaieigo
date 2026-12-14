// node tools/test.js : checks the quiz rules, and runs sheet/Code.gs against a pretend Google Sheet.
const fs=require('fs'),path=require('path'),vm=require('vm'),A=require('assert');
const C=require('../js/quiz-core.js'),W=require('../js/words.js'),S=require('../js/sentences.js');
const by=n=>W[n-401];let n=0;const ok=(name,f)=>{f();n++;console.log('ok  '+name)};
ok('1000 words, 401-1400, in order',()=>{A.equal(W.length,1000);W.forEach((w,i)=>A.equal(w.n,401+i))});
ok('14 quiz days',()=>{A.equal(C.days.length,14);A.equal(C.days[0],C.FIRST);A.equal(C.days[13],C.LAST)});
ok('student numbers',()=>{
  const g=[];for(let i=0;i<10000;i++){const s=String(i).padStart(4,'0');if(C.validNumber(s))g.push(s)}
  A.equal(g.length,120);A(g.includes('1101')&&g.includes('1340')&&!g.includes('1100')&&!g.includes('1141'))});
ok('every date and hour: 5 typed + 5 blank, no repeats, same each time',()=>{
  const seen=new Set();
  for(const d of C.days)for(let h=0;h<24;h++){
    const q=C.makeQuiz(d,h,W,S);
    A.equal(q.length,10);A.equal(new Set(q.map(x=>x.n)).size,10);
    A(q.slice(0,5).every(x=>x.k==='type')&&q.slice(5).every(x=>x.k==='blank'&&x.c.length===4&&x.c.includes(x.n)));
    A.deepEqual(q,C.makeQuiz(d,h,W,S));seen.add(q.map(x=>x.n).join());
  }
  A.equal(seen.size,14*24)});
ok('typing: capitals, spaces, full-width forgiven; spelling not',()=>{
  for(const s of['debate',' Debate ','ＤＥＢＡＴＥ','DEBATE'])A(C.typedRight(by(401),s));
  for(const s of['debat','debates','','discussion'])A(!C.typedRight(by(401),s));
  A(C.typedRight(by(803),'brand new')&&C.typedRight(by(803),'brand-new')&&C.typedRight(by(887),'vending  machine'));
  A(C.typedRight(by(1347),'muslim')&&C.typedRight(by(1399),'afterwards')&&C.typedRight(by(1399),'afterward')&&C.typedRight(by(1400),'on behalf of'))});
ok('every listed word is accepted, and no meaning shows it',()=>W.forEach(w=>{
  A(C.typedRight(w,w.w));w.s.forEach(([,m])=>A(!m.toLowerCase().includes(w.w.toLowerCase()),w.w))}));
ok('hints',()=>{A.equal(C.slots(by(401)).join(''),'d_____');A.equal(C.slots(by(455)).join(''),'rec____');A.equal(C.slots(by(887)).join(''),'v______ _______')});
ok('every text has English and Japanese',()=>{
  const T=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../js/i18n.js'),'utf8')+';TEXT');
  for(const k in T)A(T[k].length===2&&T[k].every(Boolean),k)});

// --- a pretend Sheet
function sheet(){
  const c=[],get=(r,k)=>(c[r-1]||[])[k-1]??'',real=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)?new Date(v+'T00:00:00+09:00'):v, // the real Sheet turns date text into dates
    put=(r,k,v)=>{v=real(v);while(c.length<r)c.push([]);c[r-1][k-1]=v};
  const range=(r,k,h=1,w=1)=>{const o={
    getValues:()=>Array.from({length:h},(_,i)=>Array.from({length:w},(_,j)=>get(r+i,k+j))),
    setValues:v=>{A.equal(v.length,h);v.forEach((row,i)=>{A.equal(row.length,w);row.forEach((x,j)=>put(r+i,k+j,x))});return o},
    setValue:v=>{put(r,k,v);return o},setFontWeight:()=>o,setNumberFormat:()=>o};return o};
  return{c,getRange:(r,...a)=>typeof r==='string'?range(1,1):range(r,...a),getLastRow:()=>c.length,appendRow:v=>c.push(v.map(real)),
    setFrozenRows(){},setFrozenColumns(){},setConditionalFormatRules(){}};
}
const tabs={},rule=()=>{const o={whenFormulaSatisfied:()=>o,setBackground:()=>o,setRanges:()=>o,build:()=>o};return o};
const ss={setSpreadsheetTimeZone(){},getSheetByName:k=>tabs[k]||null,insertSheet:k=>tabs[k]=sheet()};
const G=vm.createContext({SpreadsheetApp:{getActiveSpreadsheet:()=>ss,newConditionalFormatRule:rule,flush(){}},
  LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},Utilities:{formatDate:(d,z,f)=>{const s=new Date(+d+9*36e5).toISOString();return f==='yyyy-MM-dd'?s.slice(0,10):s.slice(0,19).replace('T',' ')}},
  ContentService:{MimeType:{},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../sheet/Code.gs'),'utf8'),G);
const send=m=>G.doPost({postData:{contents:JSON.stringify(m)}});
const st=(num,id,x={})=>({act:'start',num,id,date:'2026-12-26',hour:9,at:'2026-12-26T00:00:00Z',...x});
const fi=(num,id,good)=>({...st(num,id),act:'finish',items:Array.from({length:10},(_,i)=>({w:'debate',ok:i<good,a:'=1+1'}))});
const cell=num=>tabs.Summary.c.find(r=>r[0]===num)[2];
G.setup();G.setup();
ok('sheet: start, then finish, fills one row and the summary',()=>{
  A(send(st('1101','attempt-aaaa')).ok);A.equal(cell(1101),'started');
  A(send(fi('1101','attempt-aaaa',7)).ok);A.equal(tabs.Daily.c.length,2);A.equal(tabs.Daily.c[1][3],7);A.equal(cell(1101),7)});
ok('sheet: second device is refused, resending changes nothing',()=>{
  A(send(st('1101','attempt-bbbb')).taken);send(fi('1101','attempt-aaaa',10));send(st('1101','attempt-aaaa'));
  A.equal(tabs.Daily.c.length,2);A.equal(cell(1101),7)});
ok('sheet: an offline second try is logged and flagged, and does not replace the score',()=>{
  send(st('1101','attempt-cccc',{late:true}));send(fi('1101','attempt-cccc',10));
  A.equal(tabs.Daily.c.length,3);A.match(tabs.Daily.c[2][7],/SECOND TRY/);A.equal(cell(1101),7)});
ok('sheet: bad messages are refused',()=>{
  for(const m of[st('1141','attempt-dddd'),st('1102','attempt-dddd',{date:'2026-12-01'}),{act:'x'},null])A.equal(send(m).ok,false);
  A.equal(tabs.Daily.c.length,3)});
ok('sheet: typed text never becomes a formula',()=>A.equal(G.text('=1+1'),"'=1+1"));
console.log(n+' checks passed');
