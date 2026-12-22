// node tools/test-report.js : the student tabs of the Sheet (Students, Classes, Hard words), made from made-up students in the pretend Sheet.
const A=require('assert'),fs=require('fs'),path=require('path'),C=require('../js/quiz-core.js'),P=require('../js/practice-core.js');
const{G,tabs,cache,clock}=require('./fake-sheet.js')();let n=0;const ok=(what,f)=>{f();n++;console.log('ok  '+what)};
const plain=v=>JSON.parse(JSON.stringify(v)),post=m=>{const r=G.doPost({postData:{contents:JSON.stringify(m)}});A(r.ok,JSON.stringify([m.act,m.num,r]));return r};
const at=t=>{clock.t=Date.parse(t+':00+09:00')},rev={};
const look={style:'short',hair:'brown'},play=(num,s)=>{rev[num]=post({act:'sync',num,rev:rev[num]||0,look,save:JSON.stringify(P.load(s))}).rev};
let id=0;const quiz=(num,date,good,hour=9,w='debate')=>post({act:'finish',num,date,hour,id:'attempt-'+String(++id).padStart(6,'0'),started:date+'T00:00:00Z',at:date+'T00:10:00Z',items:Array.from({length:15},(_,i)=>({w,ok:i<good,a:'=1+1'}))});
const words=(from,to,w)=>Object.fromEntries(Array.from({length:to-from+1},(_,i)=>[from+i,w]));
const col=name=>G.STUDENT_COLS.findIndex(c=>c[1]===name),row=num=>tabs.Students.c.find(r=>r[0]===num),get=(num,name)=>row(num)[col(name)]??'';

at('2026-12-22T08:00');G.setup();
ok('the word list and the quiz days in the script are the same as the game\'s',()=>{
  const W=new Function(fs.readFileSync(path.join(__dirname,'../js/words.js'),'utf8')+';return WORDS')();
  A.deepEqual(plain(G.WORD_LIST),W.map(w=>w.w));A.equal(G.FIRST_WORD,W[0].n);A.deepEqual(plain(G.QUIZ_WORDS),C.RANGES)});
ok('before anyone plays: every student has a row, all not signed up',()=>{
  const rows=tabs.Students.c.slice(4);A.equal(rows.length,240-G.GONE.length);A(rows.every(r=>r[2]==='Not signed up yet'&&r.slice(3).every(v=>v==='')));
  A(!row(1225)&&!row(1141));A.equal(tabs.Classes.c[4][1],'0 of 40');A.equal(tabs.Classes.c[5][1],'0 of 39');A.equal(tabs['Hard words'].c[5][0],'None yet')});

// 1101 does everything well and starts New Winters; 1102 misses quizzes and scores low; 1103 stops playing; 1201 gets better; 2101 is a second-year
const good={asked:400,right:360,stage:40,level:20,pdays:3,words:{...words(401,443,[3,1,0,6]),...words(444,460,[3,1,0,6,3,0]),500:[1,1,4,2]}};
at('2026-12-22T10:00');play('1101',good);quiz('1101','2026-12-22',15,9);quiz('1102','2026-12-22',5,22);play('1102',{asked:100,right:50,words:{401:[0,0,5],402:[0,0,3],403:[0,0,1],404:[3,1,9,6]}});play('1103',{asked:20,right:18});quiz('1201','2026-12-22',6,13);
at('2026-12-23T10:00');quiz('1101','2026-12-23',14,9);quiz('1201','2026-12-23',6,13);play('1201',{asked:30,right:25});
at('2026-12-24T10:00');quiz('1101','2026-12-24',13,9);quiz('1201','2026-12-24',12,13);const w1=P.load(good);P.newWinter(w1,1);w1.stage=35;P.newWinter(w1,2);w1.asked=460;w1.right=410;play('1101',w1);play('2101',{asked:60,right:57,pdays:1,words:words(627,640,[2,1,2,4])});
at('2026-12-25T10:00');quiz('1101','2026-12-25',15,9);quiz('1201','2026-12-25',13,13);
at('2026-12-26T10:00');quiz('1101','2026-12-26',12,9);quiz('1201','2026-12-26',14,13);quiz('1102','2026-12-26',8,22);
at('2026-12-27T21:05');
const before=JSON.stringify([tabs.Summary.c,tabs.Daily.c,tabs.Progress.c,tabs.Practice.c]);G.onOpen();
ok('opening the Sheet updates the tabs and changes nothing in the others',()=>{A.equal(JSON.stringify([tabs.Summary.c,tabs.Daily.c,tabs.Progress.c,tabs.Practice.c]),before);A.match(tabs.Students.c[1][0],/^Updated 12\/27 21:05\./)});
ok('New Winters, stages and golden words come from the saved game',()=>{
  A.equal(get(1101,'New Winters'),2);A.equal(get(1101,'Highest stage'),40);A.equal(get(1101,'Stage now'),1);A.equal(get(1101,'Level'),1);A.equal(get(1101,'Mastered'),60);A.equal(get(1101,'Golden'),17);A.equal(get(1102,'New Winters'),0)});
ok('quizzes: done, missed, average and the change',()=>{
  A.equal(get(1101,'Done'),5);A.equal(get(1101,'Missed'),0);A.equal(get(1101,'Average'),13.8);A.equal(get(1102,'Done'),2);A.equal(get(1102,'Missed'),3);A.equal(get(1102,'Average'),6.5);A.equal(get(1102,'Change'),'');
  A.equal(get(1201,'Change'),7);A.equal(get(1101,'Change'),-1.2);A.equal(get(2101,'Done'),'');A.equal(get(2101,'Missed'),'');A.equal(get(2101,'Ready for next quiz'),'')});
ok('missed agrees with Summary: blank days before today',()=>{A.equal(get(1103,'Missed'),5)});
ok('ready for the next quiz uses the same words as practice in the game',()=>{
  const share=(num,words,done)=>{const[a,b]=C.practiceRange('2026-12-27',done?{done:true}:null);let k=0;for(let i=a;i<=b;i++)if((words[i]||[0])[0]>=3)k++;return k/(b-a+1)};A.equal(get(1101,'Ready for next quiz'),share(1101,good.words));
  at('2026-12-22T12:00');const s=G.reportStudents().find(s=>s.num===1101),t=G.reportStudents().find(s=>s.num===1103);A.equal(s.ready,17/47);A.equal(t.ready,0);at('2026-12-27T21:05')});
ok('practice: last 7 days, right, last played, the small chart',()=>{
  A.equal(get(1101,'Questions, last 7 days'),460);A.equal(get(1101,'Practice days'),3);A.equal(Math.round(get(1101,'Right')*100),89);A.equal(get(1101,'Last played'),3);A.equal(get(1103,'Last played'),5);
  A.match(get(1101,'Last 14 days'),/^=SPARKLINE\(\{(\d+,){13}\d+\},/);A(get(1101,'Last 14 days').includes('400,0,60,0,0,0}'))});
ok('what to know: plain words, the most serious in red',()=>{
  A.equal(get(1101,'What to know'),'Passed every quiz');A.equal(get(1102,'What to know'),'Missed 3 quizzes · Low quiz scores · Not played for 5 days · Often wrong in practice');A.equal(get(1201,'What to know'),'Quiz scores going up');
  A.equal(get(1103,'What to know'),'Missed 5 quizzes · Not played for 5 days');const all=G.reportStudents(),c=n=>all.find(s=>s.num===n).note.colour;A.deepEqual([1101,1102,1201,1104].map(c),['green','red','green','grey'])});
ok('words to review: missed twice or more and not mastered, most missed first',()=>{A.equal(get(1102,'Words to review'),'debate, criticize');A.equal(get(1101,'Words to review'),G.WORD_LIST[99])});
ok('Classes: side by side, who to check on, who did well, the time of day',()=>{
  const T=tabs.Classes.c;A.deepEqual(plain(T[4].slice(0,4)),['1年1組','3 of 40',3,Math.round((460+100+20)/3)]);A.equal(T[4][9],2);A.equal(T[7][8],'');
  A.equal(T[11][0],'Students to check on: 2');A.deepEqual(plain(T[13].slice(0,2)),[1102,'1年1組']);A.equal(T[14][0],1103);A.equal(T[15][0],'');A.match(T[13][8],/^1104, 1105.* and 27 more$/);
  A.deepEqual(plain(T[33].slice(0,2)),[1101,2]);A.deepEqual(plain(T[33].slice(9,11)),[1201,7]);A.deepEqual(T.slice(42,48).map(r=>r[1]),[0,5,5,0,0,2])});
ok('Hard words: a rate with enough answers behind it, and an answer that looks like a formula stays text',()=>{
  const T=tabs['Hard words'].c;A.equal(T[5][0],'debate');A.equal(T[5][1],180);A.equal(T[5][4],"'=1+1");A(Math.abs(T[5][3]-T[5][2]/180)<1e-9);A.equal(T[5][6],'None yet');A.equal(T[6][0],'')});
ok('hard words in practice, each year apart',()=>{
  for(const k of[2102,2103,2104,2105])play(String(k),{asked:30,right:20,words:{627:[1,1,3,2],628:[3,1,0,6]}});G.report();const T=tabs['Hard words'].c;A.equal(T[5][11],G.WORD_LIST[226]);A.deepEqual(plain(T[5].slice(12,14)),[5,14]);A.deepEqual(plain(T[6].slice(11,14)),[G.WORD_LIST[227],5,2]);A.equal(T[7][11],'');A.equal(T[5][6],'None yet')});
ok('sorted tabs and a second run give the same rows; a broken save is only an empty one',()=>{
  const was=JSON.stringify(tabs.Students.c.slice(4));for(const k of['Progress','Practice','2年生 Progress'])tabs[k].c.splice(1,tabs[k].c.length-1,...tabs[k].c.slice(1).reverse());G.report(true);A.equal(JSON.stringify(tabs.Students.c.slice(4)),was);
  tabs.Progress.c.find(r=>r[0]===1103)[9]='{broken';G.report();A.equal(get(1103,'Mastered'),0);A.equal(get(1101,'New Winters'),2)});
ok('the teachers\' hardest words in the game are as before',()=>{post({act:'register',num:'0002',pin:'4826'});cache.clear();const h=post({act:'hard',num:'0002',pin:'4826',date:'all'});A.equal(h.takers[0],12);A.deepEqual(plain(h.lists[0][0].slice(0,2)),['debate',180]);A.deepEqual(plain(h.lists[0][0][3]),['=1+1'])});
ok('240 students with every word: quick enough for the 30 seconds a Sheet gives when it is opened',()=>{
  const full=JSON.stringify(P.load({asked:9000,right:8000,words:words(401,1400,[3,1767000000000,4,12,3,0])}));for(const k of['Progress','2年生 Progress'])for(const r of tabs[k].c.slice(1)){r[8]=1;r[9]=full}
  A(full.length<48000);const t=process.hrtime.bigint();G.report();const ms=Number(process.hrtime.bigint()-t)/1e6;console.log('    '+Math.round(ms)+' ms here, saves of '+Math.round(full.length/1000)+' KB');A(ms<6000)});
console.log(n+' checks passed');
