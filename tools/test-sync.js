// node tools/test-sync.js : students on two devices with a bad connection, against the pretend Sheet. Nothing may be lost or counted twice.
const fs=require('fs'),path=require('path'),vm=require('vm'),A=require('assert'),P=require('../js/practice-core.js'),Q=require('../js/quiz-core.js');
const src=f=>fs.readFileSync(path.join(__dirname,'../js',f),'utf8'),r=Q.rng('bad connection');
const{G,tabs}=require('./fake-sheet.js')();G.setup();
let clock=1.8e12;class Clock extends Date{static now(){return clock}}
// bad: how often a message is lost on the way there, and how often only the answer is lost
function device(bad){
  const data={};
  const ctx=vm.createContext({SHEET_URL:'x',AbortController,setTimeout,clearTimeout,Error,Date:Clock,PracticeCore:P,Practice:{reset(){}},
    localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>{data[k]=v}},
    fetch:async(u,o)=>{const x=r();if(x<bad)throw Error('lost');const a=JSON.stringify(G.doPost({postData:{contents:o.body}}));if(x<bad*2)throw Error('answer lost');return{json:async()=>JSON.parse(a)}}});
  return vm.runInContext(src('store.js')+src('sync.js')+';({Store,Sync})',ctx);
}
(async()=>{
  const nums=[];for(const c of[1100,1200,1300])for(let i=1;i<=(process.argv[2]||10);i++)nums.push(String(c+i)); // node tools/test-sync.js 40 for everyone (a minute)
  const truth={},all={};let resent=0;
  for(const n of nums){all[n]=[device(.2),device(.2)];truth[n]={};for(const d of all[n])d.Store.set('look.'+n,{style:'bob',skin:1})}
  for(let day=0;day<14;day++)for(const n of nums){
    // the quiz, on either device
    const D=all[n][r()<.5?0:1],date=Q.days[day],id=n+'-'+date+'-'+Math.floor(r()*1e9),at=date+'T01:00:00Z',m={act:'start',id,num:n,date,hour:9,at};
    try{await D.Store.post(m,999)}catch(e){D.Store.queue({...m,late:true})}
    const good=Math.floor(r()*16);D.Store.queue({act:'finish',id,num:n,date,hour:9,at,started:at,items:Array.from({length:15},(_,i)=>({w:'word',ok:i<good,a:'x'}))});truth[n][date]=good;await D.Store.flush();
    // practice, on one device or the other, sometimes without a connection in between
    for(const d of all[n]){if(r()<.5)continue;await d.Sync.run(n,()=>false);const s=P.load(d.Store.get('prac.'+n));
      for(let i=0;i<12;i++){const w=401+Math.floor(r()*40);P.answer(s,{n:w,k:'je'},r()<.85,1,1.8e12+day*864e5+i*1000+(d===all[n][1]?3e6:0))}
      d.Store.set('prac.'+n,s);if(r()<.7)await d.Sync.run(n,()=>false)}
  }
  // in the end everyone is online for a while
  for(const n of nums)for(let i=0;i<12;i++)for(const d of all[n]){clock+=6*60e3;await d.Store.flush();await d.Sync.run(n,()=>false)}
  const rows=tabs.Daily.c.slice(1);A.equal(rows.length,nums.length*14,'one row for each student and day');A(rows.every(x=>x[4]==='finished'));A(!rows.some(x=>/SECOND/.test(x[7])),'nobody is marked for a second try they did not make');
  for(const n of nums){const row=tabs.Summary.c.find(x=>x[0]===+n);Q.days.forEach((d,i)=>A.equal(row[i+1],truth[n][d],n+' '+d));
    for(const d of all[n])A.equal((d.Store.get('outbox')||[]).length,0);
    const[a,b]=all[n].map(d=>P.load(d.Store.get('prac.'+n))),sheet=JSON.parse(tabs.Progress.c.find(x=>x[0]===+n)[9]);
    A.deepEqual(a.words,sheet.words,n+': first device and Sheet agree');A.deepEqual(b.words,sheet.words,n+': second device and Sheet agree')}
  // a teacher resets a quiz: both devices open the day again, and a new attempt is never taken for the old one
  {const send=m=>G.doPost({postData:{contents:JSON.stringify(m)}}),n=nums[0],date=Q.days[3],[x,y]=[device(0),device(0)],go=async d=>{clock+=6*60e3;return d.Sync.run(n,()=>false,999,false,true)};
    const old=tabs.Daily.c.find(q=>String(q[0])===n&&G.day(q[1])===date)[24];x.Store.saveQuiz(n,date,{id:old,done:true,score:3,qs:[],ans:[]});
    await go(y);A(y.Store.quiz(n,date).elsewhere);A(send({act:'register',num:'0001',pin:'4826'}).ok);A(send({act:'reset',num:'0001',pin:'4826',who:n,date}).ok);
    A(await go(x));A(await go(y));A(!x.Store.quiz(n,date)&&!y.Store.quiz(n,date),'the day is open on both');A(x.Store.quiz(n,Q.days[4]),'other days stay done');
    x.Store.saveQuiz(n,date,{id:'attempt-new1',qs:[],ans:[]});await go(x);A.equal(x.Store.quiz(n,date).id,'attempt-new1','started without a connection: it stays');
    A(!send({act:'start',id:'attempt-new1',num:n,date,hour:9,late:true}).taken);A(send({act:'finish',id:'attempt-new1',num:n,date,hour:9,items:Array.from({length:15},()=>({w:'word',ok:true,a:'x'}))}).ok);
    await go(x);await go(y);A.equal(x.Store.quiz(n,date).id,'attempt-new1');A(y.Store.quiz(n,date).elsewhere&&y.Store.quiz(n,date).fin);A.equal(tabs.Summary.c.find(q=>q[0]===+n)[4],15)}
  console.log('two devices, bad connection: all checks passed ('+rows.length+' quizzes)');
})().catch(e=>{console.error(e);process.exit(1)});
