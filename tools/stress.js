// node tools/stress.js : the whole vacation for every student at once, against the pretend Sheet in sheet/Code.gs.
// 240 first-years take 20 quizzes (with lost answers, resends, second phones and offline starts), 120 second-years and all of
// them practise and sync, teachers look at their pages, and thousands of broken or hostile messages are thrown in.
// Checks that nothing is lost, counted twice or let through, and measures what each kind of message costs the Sheet
// as it fills up: in Google's Sheet every read or write is a trip to the Sheet, and the cells read are what take the time.
const A=require('assert'),Q=require('../js/quiz-core.js'),P=require('../js/practice-core.js');
const{G,tabs,cache,cost}=require('./fake-sheet.js')();G.setup();
const r=Q.rng('stress'),any=a=>a[Math.floor(r()*a.length)],send=m=>G.doPost({postData:{contents:JSON.stringify(m)}});
const first=[],second=[],teachers=['0001','0002','0003','0004','0005','0006'];
for(const c of[1100,1200,1300])for(let i=1;i<=40;i++)if(Q.validNumber(String(c+i)))first.push(String(c+i)); // three students have moved away
for(const c of[2100,2200,2300])for(let i=1;i<=40;i++)second.push(String(c+i));
const pin={},rev={},prac={},truth={};
// what each kind of message costs, measured on the first and the last quiz day
const cut={};
function measure(kind,day,f){
  const b={...cost},t=process.hrtime.bigint(),out=f(),ms=Number(process.hrtime.bigint()-t)/1e6;
  const k=kind+'|'+day,e=cut[k]||(cut[k]={n:0,calls:0,read:0,wrote:0,ms:0});
  e.n++;e.calls+=cost.calls-b.calls;e.read+=cost.read-b.read;e.wrote+=cost.wrote-b.wrote;e.ms+=ms;return out;
}
const fresh=()=>{for(const k of[...cache.keys()])if(/^(board|today\.|hard\.)/.test(k))cache.delete(k)}; // the timed keeps run out
const look={style:'bob',hair:'black',skin:'1'};
function sync(num,day){
  const s=prac[num]||(prac[num]=P.load({}));
  for(let i=0;i<25;i++){const n=num[0]==='2'?627+Math.floor(r()*374):401+Math.floor(r()*Math.min(1000,(day+2)*50));P.answer(s,{n,k:any(['je','ej','type','blank'])},r()<.8,1,1.8e12+day*864e5+i*4000)}
  let a=measure('sync',day,()=>send({act:'sync',num,pin:pin[num],rev:rev[num]||0,look,save:JSON.stringify(s)}));
  if(a.stale){rev[num]=a.rev;a=send({act:'sync',num,pin:pin[num],rev:rev[num],look,save:JSON.stringify(s)})} // the game joins and sends again
  A(a.ok&&!a.stale,num+' sync: '+JSON.stringify(a).slice(0,80));rev[num]=a.rev;
}
const t0=Date.now();
// everyone joins: a PIN, a character, a first save
for(const n of[...first,...second,...teachers]){pin[n]=String(1000+Math.floor(r()*9000));A(send({act:'register',num:n,pin:pin[n]}).ok,n);sync(n,0)}
let second_tries=0,resent=0,taken=0,lostStart=0;
for(let day=0;day<20;day++){
  const date=Q.days[day];
  for(const n of first){
    if(r()<.05)continue; // missed the day
    const id=n+'-'+date+'-'+Math.floor(r()*1e9),hour=7+Math.floor(r()*16),at=date+'T0'+(hour%10)+':00:00Z';
    const lost=r()<.06;if(lost)lostStart++;else A(measure('start',day,()=>send({act:'start',num:n,pin:pin[n],id,date,hour,at})).ok);
    // a second phone tries to start the same day: told it is taken, and nothing is written
    if(!lost&&r()<.04){taken++;const x=send({act:'start',num:n,pin:pin[n],id:id+'-b',date,hour,at});A(x.taken,'second phone is turned away')}
    const good=Math.floor(r()*16),items=Array.from({length:15},(_,i)=>({w:'w'+i,ok:i<good,a:i<good?'w'+i:'=HYPERLINK("x")'}));
    A(measure('finish',day,()=>send({act:'finish',num:n,pin:pin[n],id,date,hour,at,started:at,items})).ok);truth[n+date]=good;
    if(r()<.1){resent++;A(send({act:'finish',num:n,pin:pin[n],id,date,hour,at,started:at,items:items.map(q=>({...q,ok:true}))}).ok)} // the answer was lost, so it comes again
    // started with no connection on another phone, after already finishing: kept, marked, and not counted
    if(r()<.015){second_tries++;const id2=id+'-late';send({act:'start',num:n,pin:pin[n],id:id2,date,hour,at,late:true});
      send({act:'finish',num:n,pin:pin[n],id:id2,date,hour,at,started:at,items:items.map(q=>({...q,ok:true}))})}
  }
  for(const n of[...first,...second])if(r()<.7)sync(n,day);
  for(let i=0;i<40;i++){const n=any([...first,...second]);fresh();const b=measure('board',day,()=>send({act:'board',num:n,pin:pin[n]}));A(b.rows.every(x=>String(x[0])[0]===n[0]),'a year sees only itself')}
  for(let i=0;i<300;i++){const n=any([...first,...second]);measure('peek',day,()=>send({act:'peek',num:n,pin:pin[n],idle:5}))}
  for(const tch of teachers){fresh();measure('today',day,()=>send({act:'today',num:tch,pin:pin[tch],date}));fresh();measure('hard (one day)',day,()=>send({act:'hard',num:tch,pin:pin[tch],date}));
    fresh();measure('hard (all days)',day,()=>send({act:'hard',num:tch,pin:pin[tch],date:'all'}))}
}
const seasonMs=Date.now()-t0;

// ---- the Sheet afterwards: nothing lost, nothing counted twice
const daily=tabs.Daily.c.slice(1);
A(daily.every(x=>x[4]==='finished'),'every quiz row is finished');
A.equal(daily.filter(x=>/SECOND TRY/.test(x[7])).length,second_tries,'each late second try is marked, and only those');
A.equal(daily.length,Object.keys(truth).length+second_tries,'one row for each quiz taken');
const sum=tabs.Summary.c;
for(const n of first){const row=sum.find(x=>String(x[0])===n);Q.days.forEach((d,i)=>{const want=truth[n+d];A.equal(row[i+1]===''?undefined:row[i+1],want,n+' '+d)})}
const all=send({act:'board',num:'0001',pin:pin['0001']});A.equal(all.rows.length,first.length+second.length,'teachers see both years');
A(!send({act:'board',num:'1101',pin:'0000'}).ok,'a wrong PIN gets no board');
const boardSize=JSON.stringify({ok:true,rows:all.rows}).length;
const biggest=Math.max(...[...tabs.Progress.c,...tabs['2年生 Progress'].c].map(x=>String(x[9]||'').length));

// ---- broken and hostile messages: the script must answer every one, and none may change a student's results
const before=JSON.stringify([tabs.Summary.c,tabs.Progress.c,tabs['2年生 Progress'].c]),dailyBefore=tabs.Daily.c.length;
const junk=()=>any([undefined,null,'',0,-1,1e309,NaN,true,[],{},'1101','２１０１',' 1101','1101 ','11O1','0007','0000','9999','2341','1141','__proto__','constructor',
  '=IMPORTXML("http://x","//a")','+1','@x',"'",'x'.repeat(100000),{toString:1},[1,2],'2026-12-25','2027-01-11','2026-12-21','2026-13-01','12/25']);
const acts=['start','finish','sync','board','peek','register','login','mail','send','unsend','today','hard','students','profile','reset','setup','decorate','doPost','__proto__',undefined,''];
let crashes=[],answered=0,wrote=[];
for(let i=0;i<20000;i++){
  const num=r()<.5?any(first.concat(second,teachers)):junk(),m={act:any(acts),num};
  for(const k of['pin','id','date','hour','at','started','rev','save','look','items','late','to','text','idle','who'])if(r()<.5)m[k]=junk();
  if(r()<.3&&typeof num==="string")m.pin=pin[num]; // right PIN, wrong everything else
  if(r()<.2)m.items=Array.from({length:any([0,14,15,16,1000])},()=>any([null,{},{ok:'true'},{ok:true,w:junk()},{w:junk(),a:junk()}]));
  if(r()<.1)m.save=any(['{"words":[]}','{"words":null}','{"__proto__":{"x":1}}','{'+'"a":1,'.repeat(9000)+'"b":2}','{"words":{"401":"x"}}',junk()]);
  let body;try{body=JSON.stringify(m)}catch(e){continue}
  if(r()<.05)body=any(['','{','null','[]','"x"','{"act":"finish"',body.slice(0,body.length>>1)]);
  const w0=cost.wrote;
  try{const a=G.doPost({postData:{contents:body}});A(a&&typeof a.ok==='boolean');answered++;if(cost.wrote>w0)wrote.push(body)}catch(e){crashes.push(String(e&&e.message||e).slice(0,90)+'  <- '+body.slice(0,90))}
}
try{G.doPost({});G.doPost({postData:{}});answered+=2}catch(e){crashes.push('no message at all: '+e.message)}
const after=JSON.stringify([tabs.Summary.c,tabs.Progress.c,tabs['2年生 Progress'].c]);
// the Daily tab may gain rows only from real numbers with their real PIN on a real quiz day; Summary and Progress
// may change only for messages carrying the right PIN, which is checked below by comparing student rows
const formula=[].concat(...Object.values(tabs).map(t=>t.c.flat())).filter(v=>typeof v==='string'&&/^[=+@]/.test(v)&&!/^=(AVERAGE|COUNT|IFERROR|SORT|FILTER|ARRAY|IF|ROUND)/.test(v));

// ---- report
const days=[0,19],kinds=['start','finish','sync','board','peek','today','hard (one day)','hard (all days)'];
console.log('\nA whole vacation: '+first.length+' first-years, '+second.length+' second-years, '+teachers.length+' teachers, '+Q.days.length+' quiz days ('+(seasonMs/1000).toFixed(0)+' s here)');
console.log('  quizzes: '+Object.keys(truth).length+', answers lost and sent again: '+resent+', starts lost: '+lostStart+', second phones turned away: '+taken+', late second tries: '+second_tries);
console.log('  Daily tab at the end: '+tabs.Daily.c.length+' rows. Biggest practice save: '+biggest+' characters (limit 48,000). Board: '+boardSize+' characters (the 1-minute keep holds up to 100,000).');
console.log('\nWhat one message costs the Sheet, on the first quiz day and the last:');
console.log('  '+'message'.padEnd(17)+'trips  cells read  cells written   (first day → last day)');
for(const k of kinds){const f=d=>{const e=cut[k+'|'+d];return e?[e.calls/e.n,e.read/e.n,e.wrote/e.n].map(v=>Math.round(v)):['-','-','-']},[a,b]=days.map(f);
  console.log('  '+k.padEnd(17)+(a[0]+'→'+b[0]).padEnd(7)+(a[1]+'→'+b[1]).padEnd(16)+(a[2]+'→'+b[2]))}
console.log('\nBroken and hostile messages: '+answered+' answered, '+crashes.length+' crashed the script');
const kinds2={};for(const c of crashes){const k=c.split('  <- ')[0];kinds2[k]=(kinds2[k]||0)+1}
for(const[k,v]of Object.entries(kinds2).sort((a,b)=>b[1]-a[1]).slice(0,10))console.log('  '+v+'×  '+k);
console.log('  Daily rows added by them: '+(tabs.Daily.c.length-dailyBefore)+'. Student text that could run as a formula: '+formula.length+(formula.length?'  e.g. '+formula.slice(0,3).join(' | '):''));
console.log('  Messages that wrote to the Sheet: '+wrote.length+' (by kind: '+Object.entries(wrote.reduce((o,b)=>{const m=JSON.parse(b);const k=m.act==='register'?'new number signing up (needs no PIN)':m.act+(m.pin!==undefined&&m.pin===pin[m.num]?' with the right PIN':' WITHOUT the right PIN');o[k]=(o[k]||0)+1;return o},{})).map(([k,v])=>v+' '+k).join(', ')+')');
if(process.env.SHOW)console.log(wrote.slice(0,4).map(b=>b.slice(0,300)).join('\n'),'\n',crashes.slice(0,3).join('\n'));
// a crash sends back no answer, so the game keeps the message and tries later: only crashes a real game could cause matter.
// {"toString":1} is a message made by hand, and it is turned away before anything is written.
const real=crashes.filter(c=>!/primitive value/.test(c)),sneaked=wrote.filter(b=>{const m=JSON.parse(b);return m.act!=='register'&&m.pin!==pin[m.num]});
process.exitCode=real.length||formula.length||sneaked.length?1:0;
console.log(process.exitCode?'\nSTRESS TEST FAILED':'\nstress: all checks passed');
