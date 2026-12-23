// node tools/test.js : checks the quiz rules, and runs sheet/Code.gs against a pretend Google Sheet.
const fs=require('fs'),path=require('path'),vm=require('vm'),A=require('assert');
const C=require('../js/quiz-core.js'),W=require('../js/words.js'),S=require('../js/sentences.js');
const by=n=>W[n-401];let n=0;const ok=(name,f)=>{f();n++;console.log('ok  '+name)};
ok('1000 words, 401-1400, in order',()=>{A.equal(W.length,1000);W.forEach((w,i)=>A.equal(w.n,401+i))});
ok('20 quiz days, 12/22 to 1/10, one book part each, covering 401-1400 once',()=>{A.equal(C.days.length,20);A.equal(C.RANGES.length,20);A.equal(C.days[0],'2026-12-22');A.equal(C.days[0],C.FIRST);A.equal(C.days[19],C.LAST);A.equal(C.LAST,'2027-01-10');
  C.RANGES.forEach(([a,b],i)=>{A(b-a+1>=15,i);A.equal(a,i?C.RANGES[i-1][1]+1:401)});A.equal(C.RANGES[19][1],1400)});
ok('student numbers',()=>{
  const g=[];for(let i=0;i<10000;i++){const s=String(i).padStart(4,'0');if(C.validNumber(s))g.push(s)}
  A.equal(g.length,247);A(g.includes('2101')&&g.includes('2340')&&!g.includes('2341')&&!g.includes('2100')&&!g.includes('2401')&&C.isSecond('2225')&&!C.isSecond('1101'));A(!g.includes('1225')&&!g.includes('1331')&&!g.includes('1337')&&g.includes('1224'));A(g.includes('0001')&&g.includes('0003')&&g.includes('0004')&&g.includes('0006')&&g.includes('0007')&&!g.includes('0008')&&!g.includes('0009')&&!g.includes('0000')&&C.TEACHERS['0004']==='Fong'&&C.isTest('0007')&&C.TEACHERS['0007']==='Fukui'&&!C.isTest('0008')&&C.isTest('0002')&&!C.isTest('1101')&&g.includes('1101')&&g.includes('1340')&&!g.includes('1100')&&g.includes('1141')&&g.includes('1341')&&!g.includes('1142')&&C.isTry('1241')&&!C.isTry('1140')&&!C.isTest('1141'))});
ok('every student and day: 15 from that day\'s words (8 typed, 7 blank), all different, every word used, same when opened again',()=>{
  const nums=[];for(let i=0;i<10000;i++){const s=String(i).padStart(4,'0');if(C.validNumber(s))nums.push(s)}
  let shared=0,pairs=0;
  // every pair of quiz-takers, every day: never the same 15 words, never more than 12 in common, and every word of the day asked to someone
  const takers=nums.filter(n=>!C.isSecond(n));
  for(const d of C.days){const qs=takers.map(n=>C.makeQuiz(n,d,W,S)),sets=qs.map(q=>new Set(q.map(x=>x.n))),[lo,hi]=C.RANGES[C.days.indexOf(d)];
    for(let i=0;i<qs.length;i++)for(let j=i+1;j<qs.length;j++){pairs++;let o=0;for(const x of sets[i])if(sets[j].has(x))o++;if(o>12)shared++}
    const used=new Set(qs.flat().map(x=>x.n));A.equal(used.size,hi-lo+1,d+': every word is asked to someone')}
  A.equal(shared,0);A(pairs>150000);
  for(const n of nums){const met=new Set();
    for(const d of C.days){const q=C.makeQuiz(n,d,W,S);
      const[lo,hi]=C.RANGES[C.days.indexOf(d)];A.equal(q.length,15);A.equal(new Set(q.map(x=>x.n)).size,15);A(q.every(x=>x.n>=lo&&x.n<=hi),d);
      A(q.slice(0,8).every(x=>x.k==='type')&&q.slice(8).every(x=>x.k==='blank'&&x.c.length===4&&x.c.includes(x.n)));A.deepEqual(q,C.makeQuiz(n,d,W,S))}}});
ok('typing: capitals, spaces, full-width forgiven; spelling not',()=>{
  for(const s of['debate',' Debate ','ＤＥＢＡＴＥ','DEBATE'])A(C.typedRight(by(401),s));
  for(const s of['debat','debates','','discussion'])A(!C.typedRight(by(401),s));
  A(C.typedRight(by(803),'brand new')&&C.typedRight(by(803),'brand-new')&&C.typedRight(by(887),'vending  machine'));
  A(C.typedRight(by(1347),'muslim')&&C.typedRight(by(1399),'afterwards')&&C.typedRight(by(1399),'afterward')&&C.typedRight(by(1400),'on behalf of'))});
ok('every listed word is accepted, and no meaning shows it',()=>W.forEach(w=>{
  A(C.typedRight(w,w.w));w.s.forEach(([,m])=>A(!m.toLowerCase().includes(w.w.toLowerCase()),w.w))}));
ok('marking: the word without its first letter (it is on the screen) is right too, but only spelled correctly',()=>{
  const d=W.find(w=>w.w==='device'),rec=by(455);
  for(const s of['device','evice',' Evice '])A(C.typedRight(d,s),s);
  for(const s of['vice','evise','evic','d','','devic','deevice'])A(!C.typedRight(d,s),s);
  A.equal(rec.w,'recover');for(const s of['recover','ecover','over'])A(C.typedRight(rec,s),s);for(const s of['cover','ver','rec'])A(!C.typedRight(rec,s),s);
  A(C.typedRight(by(887),'ending machine'));A(C.typedRight(by(1399),'fterwards'));
  W.forEach(w=>{A(!C.typedRight(w,''),w.w);A(!C.typedRight(w,w.w[0]),w.w);A(C.typedRight(w,w.w.slice(1)),w.w)})});
ok('hints',()=>{A.equal(C.slots(by(401)).join(''),'d_____');A.equal(C.slots(by(455)).join(''),'rec____');A.equal(C.slots(by(887)).join(''),'v______ _______')});
ok('every text has its own name, and every name used in the code exists',()=>{
  const read=f=>fs.readFileSync(path.join(__dirname,'../js',f),'utf8'),src=read('i18n.js'),text=src.slice(0,src.indexOf('const POS')),keys=[...text.matchAll(/(?:^|[\s,{])(\w+):\[(?=['"])/g)].map(m=>m[1]);
  A.deepEqual(keys.filter((k,i)=>keys.indexOf(k)!==i),[]);A(keys.length>150);
  for(const f of['app.js','practice.js','board.js'])for(const m of read(f).matchAll(/\bt\('(\w+)'[,)]|news\.push\(\['(\w+)'|state='(\w{5,})'/g))A(keys.includes(m[1]||m[2]||m[3]),f+' uses '+(m[1]||m[2]||m[3]))});
ok('every text has English and Japanese',()=>{
  const T=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../js/i18n.js'),'utf8')+';TEXT');
  for(const k in T)A(T[k].length===2&&T[k].every(Boolean),k)});

// --- a pretend Sheet
const{G,tabs,cache,notes,clock}=require('./fake-sheet.js')();
const send=m=>G.doPost({postData:{contents:JSON.stringify(m)}});
const st=(num,id,x={})=>({act:'start',num,id,date:'2026-12-26',hour:9,at:'2026-12-26T00:00:00Z',...x});
const fi=(num,id,good)=>({...st(num,id),act:'finish',items:Array.from({length:15},(_,i)=>({w:'debate',ok:i<good,a:'=1+1'}))});
const cell=num=>tabs.Summary.c.find(r=>r[0]===num)[C.days.indexOf('2026-12-26')+1]; // the 12/26 column
G.setup();G.setup();
ok('sheet: start, then finish, fills one row and the summary',()=>{
  A(send(st('1101','attempt-aaaa')).ok);A.equal(cell(1101),'started');
  A(send(fi('1101','attempt-aaaa',7)).ok);A.equal(tabs.Daily.c.length,2);A.equal(tabs.Daily.c[1][3],7);A.equal(cell(1101),7)});
ok('sheet: a test student (1141) plays like a student but is kept in the Teachers tab, out of Daily and Summary',()=>{
  const reg=send({act:'register',num:'1141',pin:'4826'});A(reg.ok&&reg.pin==='4826');A.equal(send({act:'register',num:'1141',pin:'4826'}).error,'taken');
  const daily=tabs.Daily.c.length;const p={pin:'4826'};A(send({...st('1141','attempt-tttt'),...p}).ok);A(send({...fi('1141','attempt-tttt',9),...p}).ok);A(send({...st('1141','attempt-uuuu'),...p}).taken);
  A.equal(tabs.Daily.c.length,daily);A(!tabs.Summary.c.some(r=>r[0]===1141||r[0]==='1141'));const row=tabs.Teachers.c.find(r=>r[0]===1141||r[0]==='1141');A(row&&row[3]===9&&row[7]==='test student')});
ok('sheet: the quiz check shows each class for teachers only',()=>{
  A.equal(send({act:'today',num:'1102',date:'2026-12-26'}).ok,false);A.equal(send({act:'today',num:'0001',date:'2026-12-01'}).ok,false);
  cache.remove&&cache.remove('today.2026-12-26');const r=send({act:'today',num:'0001',date:'2026-12-26'});A(r.ok);A.equal(r.classes.length,3);
  A(r.classes[0].done.includes(1));A(!r.classes[0].done.includes(41)&&!r.classes[0].started.includes(41))});
ok('sheet: second device is refused, resending changes nothing',()=>{
  A(send(st('1101','attempt-bbbb')).taken);send(fi('1101','attempt-aaaa',10));send(st('1101','attempt-aaaa'));
  A.equal(tabs.Daily.c.length,2);A.equal(cell(1101),7)});
ok('sheet: an offline second try is logged and flagged, and does not replace the score',()=>{
  send(st('1101','attempt-cccc',{late:true}));send(fi('1101','attempt-cccc',10));
  A.equal(tabs.Daily.c.length,3);A.match(tabs.Daily.c[2][7],/SECOND TRY/);A.equal(cell(1101),7)});
ok('sheet: teachers see the words missed most, second tries left out',()=>{
  A.equal(send({act:'hard',num:'1102',date:'all'}).ok,false);A.equal(send({act:'hard',num:'0001',date:'2026-12-01'}).ok,false);
  const r=send({act:'hard',num:'0001',date:'all'}),first=tabs.Daily.c.slice(1).filter(x=>x[4]==='finished'&&!/SECOND/.test(x[7]));A(r.ok);A.equal(r.lists.length,4);A.equal(r.takers[0],first.length);
  const e=r.lists[0][0],wrong=first.reduce((a,x)=>a+x.slice(8,23).filter(c=>/×/.test(c)).length,0);A.equal(e[0],'debate');A.equal(e[1],first.length*15);A.equal(e[2],wrong);A.deepEqual(e[3],['=1+1']);
  A.deepEqual(r.lists[1],r.lists[0]);A.deepEqual(r.lists[2],[]);A.equal(send({act:'hard',num:'0001',date:'2026-12-31'}).lists[0].length,0)});
ok('sheet: bad messages are refused',()=>{
  for(const m of[st('1142','attempt-dddd'),st('1102','attempt-dddd',{date:'2026-12-01'}),{act:'x'},null])A.equal(send(m).ok,false);
  A.equal(tabs.Daily.c.length,3)});
ok('sheet: typed text never becomes a formula',()=>A.equal(G.text('=1+1'),"'=1+1"));
// practice: saved, joined between devices, and shown on the board
const L={style:'bob',hair:'black',skin:0},prac=(asked,words={},x={})=>JSON.stringify({asked,right:asked,stage:4,level:3,words,...x});
const sy=(num,rev,save,look=L)=>({act:'sync',num,rev,...save?{save,look}:{}}),row=num=>tabs.Progress.c.find(r=>r[0]===num);
ok('progress: a new student, then saving',()=>{
  const a=send(sy('1101',0));A(a.ok&&a.stale&&a.rev===0&&a.save===null&&a.look===null);A.deepEqual([...a.days],['2026-12-26']);
  const b=send(sy('1101',0,prac(20,{401:[3,1],402:[2,1],403:[3,1]})));A.equal(b.rev,1);A.deepEqual(row(1101).slice(0,6),[1101,2,4,3,20,20])});
ok('progress: an older device gets the newer save back and changes nothing',()=>{
  const b=send(sy('1101',0,prac(5)));A(b.stale);A.equal(b.rev,1);A.equal(JSON.parse(b.save).asked,20);A.equal(b.look.style,'bob');A.equal(row(1101)[1],2);
  A.equal(send(sy('1101',1,prac(30))).rev,2);A.equal(row(1101)[4],30)});
ok('progress: bad data is refused',()=>{
  for(const m of[sy('1141',0),sy('1102',-1),sy('1102',0,'=1+1'),sy('1102',0,'{oops'),sy('1102',0,'{"words":5}'),sy('1102',0,'{"a":"'+'x'.repeat(49000)+'"}'),sy('1102',0,prac(1),{style:'=IMPORTXML(1)'}),sy('1102',0,prac(1),null),sy('1102',0,prac(1),[1])])A.equal(send(m).ok,false);
  A.equal(row(1102)[8]||0,0)});
ok('progress: sorting the tabs never mixes students up',()=>{
  const h=tabs.Progress.c.shift();tabs.Progress.c.reverse().unshift(h);const[x,y]=tabs.Summary.c.splice(0,2);tabs.Summary.c.reverse().unshift(x,y);
  A(send(sy('1205',0,prac(9,{401:[3,1]},{stage:12}))).ok);A.equal(row(1205)[2],12);A(send(fi('1205','attempt-eeee',6)).ok);A.equal(cell(1205),6);A.equal(cell(1101),7);A.equal(row(1101)[4],30)});
ok('board: everyone who has played, quizzes counted, no scores',()=>{
  cache.clear();const b=send({act:'board'});A(b.ok);A.deepEqual([...b.rows].map(r=>[...r].slice(0,5)).sort(),[[1101,0,4,3,1],[1205,1,12,3,1]]);
  send(sy('1301',0,prac(1)));A.equal(send({act:'board'}).rows.length,2);cache.clear();A.equal(send({act:'board'}).rows.length,3)});
ok('a save with all 1,000 words fits in a cell',()=>{
  const w={};for(let i=401;i<=1400;i++)w[i]=[3,1766000000000];const s=prac(99999,w);A(s.length<40000,s.length);A(send(sy('1340',0,s)).ok);A.equal(row(1340)[1],1000)});
ok('the Progress tab makes itself if setup was not run again',()=>{delete tabs.Progress;A.equal(send(sy('1103',0,prac(1))).rev,1);A.equal(tabs.Progress.c.length,121)});
ok('second-years: their own tab, no quiz, their own messages, counted with their own year',()=>{
  A(tabs['2年生 Progress']);A.equal(tabs['2年生 Progress'].c.length,121);A.equal(tabs['2年生 Progress'].c[1][0],2101);
  const reg=send({act:'register',num:'2101',pin:'1234'});A(reg.ok);A.equal(tabs['2年生 Progress'].c[1][10],'1234');A(!tabs.Progress.c.some(r=>r[0]===2101));
  A.equal(send({act:'login',num:'2101',pin:'1234'}).ok,true);A.equal(send(sy('2101',0)).error,'pin');
  const two=(m)=>send({...m,pin:'1234'}),r2=()=>tabs['2年生 Progress'].c.find(r=>r[0]===2101);
  A(two(sy('2101',0)).ok);A(two(sy('2101',0,prac(12,{401:[3,1]}))).ok);A.deepEqual(r2().slice(0,5),[2101,1,4,3,12]);
  const daily=tabs.Daily.c.length;A.equal(two(st('2101','attempt-ffff')).ok,false);A.equal(two(fi('2101','attempt-ffff',9)).ok,false);A.equal(tabs.Daily.c.length,daily);
  A(!tabs.Summary.c.some(r=>r[0]===2101));
  // the years never see each other's leaderboard: a student gets their own year, a teacher both, an older game (no number) the first-years
  cache.clear();const yr=b=>[...new Set(b.rows.map(r=>String(r[0])[0]))].sort().join('');
  A.equal(yr(send({act:'board'})),'1');A.equal(yr(send({act:'board',num:'1102'})),'1');A.equal(yr(two({act:'board',num:'2101'})),'2');
  A.equal(yr(send({act:'board',num:'0001'})),'12');A.equal(yr(send({act:'board',num:'0005'})),'12');A.equal(send({act:'board',num:'2101'}).error,'pin');
  A.equal(send({act:'board',num:'0008'}).ok,false);A.equal(send({act:'register',num:'0008',pin:'4826'}).ok,false);A.equal(send({act:'login',num:'0008',pin:'4826'}).ok,false);
  A(send({act:'send',num:'0001',to:'g2',text:'Year 2 hello'}).ok);A(send({act:'send',num:'0001',to:'all',text:'Year 1 quiz!'}).ok);A(send({act:'send',num:'0001',to:'2201',text:'one'}).ok);
  const box=n=>send({act:'mail',num:n,...n==='2101'?{pin:'1234'}:{}}).mail.map(x=>x.text);
  A.deepEqual(box('2101'),['Year 2 hello']);A(box('1102').includes('Year 1 quiz!')&&!box('1102').includes('Year 2 hello'));
  cache.clear();two({act:'peek',num:'2101',idle:0});send({act:'peek',num:'1102',idle:0});send({act:'peek',num:'1103',idle:0});
  A.equal(two({act:'peek',num:'2101',idle:0}).count,1);A.equal(send({act:'peek',num:'1102',idle:0}).count,2);A.equal(send({act:'peek',num:'0001',idle:0}).count,4)});
ok('sheet: a quiz day that has not come yet is refused, whatever the phone says; a missed day taken later is marked make-up',()=>{
  const was=clock.t;clock.t=Date.parse('2026-12-27T10:00:00+09:00');const rows=tabs.Daily.c.length,note=id=>tabs.Daily.c.find(r=>r[24]===id)[7];
  A.equal(send(st('1103','attempt-gggg',{date:'2026-12-28'})).error,'early');A.equal(send({...fi('1103','attempt-gggg',9),date:'2026-12-28'}).error,'early');
  A.equal(tabs.Daily.c.length,rows);
  clock.t=Date.parse('2026-12-27T21:00:00+09:00');A(send(st('1103','attempt-gggg',{date:'2026-12-28'})).ok,'a phone a few hours ahead of Japan (on holiday) is let in');
  clock.t=Date.parse('2026-12-27T10:00:00+09:00');
  A(send(st('1104','attempt-iiii',{makeup:true})).ok);A.equal(note('attempt-iiii'),'make-up');A(send({...fi('1104','attempt-iiii',13),makeup:true}).ok);
  A.equal(cell(1104),13);A.equal(note('attempt-iiii'),'make-up');
  A(send({...st('1105','attempt-jjjj',{date:'2026-12-27'}),makeup:true}).ok);A.equal(note('attempt-jjjj'),'','today\'s quiz is never a make-up');
  A(send(st('1101','attempt-kkkk',{makeup:true})).taken,'a make-up is not a second try');
  // a quiz started on its day and finished on a later one becomes a make-up
  A(send(st('1106','attempt-llll')).ok);A(send({...fi('1106','attempt-llll',12),makeup:true}).ok);A.equal(note('attempt-llll'),'make-up');A.equal(cell(1106),12);
  clock.t=was});
ok('practice tab: each sync adds the questions answered since the last one to that day; sorting the tab or a new day breaks nothing',()=>{
  delete tabs.Practice;cache.clear();const was=clock.t,at=d=>{clock.t=Date.parse(d+'T10:00:00+09:00')};at('2026-12-20');
  const P=()=>tabs.Practice,col=d=>P().c[0].findIndex(v=>G.day(v)===d),line=()=>P().c.find(r=>r[0]===1210),of=d=>line()[col(d)];
  const quest={day:'2026-12-20',list:[['answer',40,1],['right',3,0],['buy',2,1]],chest:0};
  A.equal(send(sy('1210',0,prac(30,{},{right:24,quest,pdays:2}))).rev,1);
  A.equal(P().c[0].length,7+22);A.equal(P().c.length,241);A.equal(of('2026-12-20'),30);A.deepEqual([line()[3],line()[4],G.day(line()[5]),line()[6]],[0.8,2,'2026-12-20',2]);
  A.equal(send(sy('1210',1,prac(50))).rev,2);A.equal(of('2026-12-20'),50);
  at('2026-12-22');send(sy('1210',2,prac(80)));A.equal(of('2026-12-22'),30);A.equal(of('2026-12-20'),50);A.equal(of('2026-12-21'),'');
  P().c.splice(1,P().c.length-1,...P().c.slice(1).reverse()); // a teacher sorts the tab
  send(sy('1210',3,prac(90)));A.equal(of('2026-12-22'),40);A.equal(P().c.slice(1).filter(r=>r[col('2026-12-22')]).length,1);
  send(sy('1210',4,prac(70)));A.equal(of('2026-12-22'),40); // an older device's total: nothing is taken away
  at('2027-01-12');send(sy('1210',5,prac(75)));A.equal(col('2027-01-12'),7+22);A.equal(of('2027-01-12'),5);
  A(!P().c.some(r=>r[0]===1141||r[0]==='0001'));
  // teachers: everyone at a glance, and one student's page
  cache.clear();A.equal(send({act:'students',num:'1102'}).ok,false);const ro=send({act:'students',num:'0001'});A(ro.ok);
  const me=ro.rows.find(r=>r[0]===1210);A.equal(me[4],75);A.equal(me[9],5);A(me[6]>0);A.equal(me[7].style,'bob');A(!ro.rows.some(r=>r[0]===1141));
  const pr=send({act:'profile',num:'0001',who:'1210'});A(pr.ok);A.equal(JSON.parse(pr.save).asked,75);A.equal(pr.quiz.length,C.days.length);
  A.deepEqual(pr.practice.filter(x=>x[1]),[['2026-12-20',50],['2026-12-22',40],['2027-01-12',5]]);
  A.equal(send({act:'profile',num:'1102',who:'1210'}).ok,false);A.equal(send({act:'profile',num:'0001',who:'0002'}).ok,false);
  A(send({act:'profile',num:'0001',who:'2101'}).ok);A.equal(send({act:'profile',num:'0001',who:'2101'}).quiz.length,0);
  clock.t=was});
ok('a teacher resets a quiz: the old answers stay but count for nothing, and it can be taken again',()=>{
  cache.clear();const day='2026-12-26',D=id=>tabs.Daily.c.find(r=>r[24]===id),rs=(o={})=>send({act:'reset',num:'0002',pin:'4826',who:'1207',date:day,...o});
  A(send(st('1207','attempt-r001')).ok);A(send(fi('1207','attempt-r001',7)).ok);A.equal(cell(1207),7);
  A.equal(rs().error,'pin','a teacher who never signed in');A(send({act:'register',num:'0002',pin:'4826'}).ok);
  A.equal(rs({num:'1102',pin:undefined}).ok,false,'a student');A.equal(rs({pin:'0000'}).error,'pin');A.equal(rs({who:'1208'}).error,'none');
  A.equal(rs({who:'2101'}).ok,false);A.equal(rs({who:'1225'}).ok,false);A.equal(rs({date:'2026-12-21'}).ok,false);A.equal(cell(1207),7);
  const others=JSON.stringify(tabs.Summary.c.slice(2).filter(r=>r[0]!==1207)),rows=tabs.Daily.c.length;
  A(rs().ok);A.equal(cell(1207),'reset');A.equal(tabs.Daily.c.length,rows);const old=D('reset attempt-r001');A.equal(old[4],'reset');A.equal(old[3],7);A(/reset by Ando/.test(old[7]));
  A.equal(rs().error,'none','already reset');A.equal(JSON.stringify(tabs.Summary.c.slice(2).filter(r=>r[0]!==1207)),others);
  A(send({act:'peek',num:'1207',idle:0}).reset);A(!send({act:'peek',num:'1208',idle:0}).reset);
  const sync=send(sy('1207',0));A.deepEqual(JSON.parse(JSON.stringify(sync.resets)),[[day,['attempt-r001']]]);A(!sync.days.includes(day));
  A.equal(send({act:'profile',num:'0002',pin:'4826',who:'1207'}).quiz[4],'reset');
  // the phone sends the old attempt again: nothing changes
  A(send(fi('1207','attempt-r001',15)).ok);A(send({...st('1207','attempt-r001'),late:true}).ok);A.equal(cell(1207),'reset');A.equal(tabs.Daily.c.length,rows);
  A(!send(st('1207','attempt-r002')).taken);A.equal(cell(1207),'started');A.equal(send(sy('1207',0)).resets.length,0);
  A(send(fi('1207','attempt-r002',13)).ok);A.equal(cell(1207),13);A(!/SECOND/.test(D('attempt-r002')[7]));A(send(st('1207','attempt-r003')).taken);
  // the reset attempt is left out of the hardest words
  cache.clear();const t1=send({act:'hard',num:'0002',pin:'4826',date:day}).takers[0];A(rs().ok);A.equal(send({act:'hard',num:'0002',pin:'4826',date:day}).takers[0],t1-1);
  A(send(fi('1207','attempt-r004',12)).ok);A.equal(cell(1207),12)});
ok('setup again: colours, totals and the Dashboard leave results, the leaderboard and the quiz check as they were',()=>{
  const before=JSON.stringify(tabs.Summary.c.slice(2)),b1=JSON.stringify(send({act:'board',num:'0001'}));cache.clear();
  G.setup();A.equal(JSON.stringify(tabs.Summary.c.slice(2)),before);A.equal(tabs.Summary.c[0][0],'Average');A(tabs.Dashboard);
  cache.clear();A.equal(JSON.stringify(send({act:'board',num:'0001'})),b1);A(send({act:'today',num:'0001',date:'2026-12-26'}).ok);
  G.decorate();A.equal(JSON.stringify(tabs.Summary.c.slice(2)),before); // and on its own, again
  A.deepEqual([15,12,11,0].map(G.scoreColour),[['#1e7d34','#ffffff'],['#d4efc9','#0b3d17'],['#f9d3cf','#5c0d0d'],['#7f1d1d','#ffffff']]);
  A.equal(G.col(1)+G.col(21)+G.col(27),'AUAA')});
ok('class castle: gifts are written down once and only go up, a student sees their own year, and who gave what in their own class only',()=>{
  const row=num=>{const p=tabs[num[0]==='2'?'2年生 Progress':'Progress'];return p?p.c.find(r=>String(r[0])===num):null},gift=(num,n)=>{const r=row(num);return send(sy(num,r&&+r[8]||0,prac(3,{},{gift:n})))},see=num=>JSON.parse(JSON.stringify(send({act:'castle',num})));
  A(!tabs['Class castle']);A.deepEqual(see('1102').castle,{11:[0,0],12:[0,0],13:[0,0]});A(!tabs['Class castle']); // looking does not make the tab
  A(gift('1102',5000).ok);A(gift('1102',5000).ok);A(gift('1201',300).ok);A(gift('1102',7000).ok);A(gift('1102',100).ok);cache.delete('gift.1102');A(gift('1102',7000).ok);
  const a=see('1102');A.deepEqual(a.castle,{11:[7000,1],12:[300,1],13:[0,0]});A.equal(a.mine,7000);A.equal(see('1201').mine,300);
  A(gift('1103',9000).ok);A(gift('1105',7000).ok);A.deepEqual(see('1102').who,{11:[['1103',9000],['1102',7000],['1105',7000]]});A.deepEqual(see('1201').who,{12:[['1201',300]]});A.deepEqual(see('1301').who,{13:[]});A.deepEqual(Object.keys(see('0001').who),['11','12','13','21','22','23']);
  A(gift('1203',3e9).ok);A.equal(see('1203').mine,3e9);A.equal(see('1203').castle[12][0],3e9+300);A(gift('1204',9e15).ok);A.equal(see('1204').mine,5e10);
  for(const[n,y]of[['1102','1'],['1301','1'],['2102','2'],['2301','2']]){const r=see(n);A.deepEqual(Object.keys(r.castle),[y+'1',y+'2',y+'3']);A.deepEqual(Object.keys(r.who),[n.slice(0,2)]);A(Object.values(r.who).flat().every(x=>String(x[0])[0]===y))}A.equal(tabs['Class castle'].c.filter(r=>String(r[0])==='1102').length,1)});
const G_={g:{},sum:0};
ok('class boss: every fight is written down once, whoever sends it; the class adds up, and the bosses fall in order',()=>{
  const P=require('../js/practice-core.js'),fight=(num,log)=>{const p=tabs[num[0]==='2'?'2年生 Progress':'Progress'],r=p?p.c.find(r=>String(r[0])===num):null;return send(sy(num,r&&+r[8]||0,prac(3,{},{boss:{log,got:{}}})))};
  const T=()=>tabs['Class boss'],rowT=n=>T().c.find(r=>String(r[0])===String(n)),now=num=>send({act:'raid',num}).raid;const was=clock.t;clock.t=Date.parse('2026-12-24T18:00:00+09:00');
  A(!T());A.deepEqual(JSON.parse(JSON.stringify(now('1102'))),{11:{sum:0,who:{}}});A(!T()); // looking does not make the tab
  A(fight('1102',{'2026-12-24a':[4e6,20,0]}).ok);A(T());A.equal(rowT(1102)[1],4e6);A.equal(rowT(1102)[2],1);A.equal(rowT(1102)[4],4e6);
  fight('1102',{'2026-12-24a':[4e6,20,0]});cache.delete('raid.1102');fight('1102',{'2026-12-24a':[4e6,20,0]});A.equal(rowT(1102)[1],4e6); // sent again: nothing changes
  fight('1103',{'2026-12-24a':[9e6,31,0]}); // 6 million finish boss 1, 3 million go to boss 2, and the fight counts at both
  A.deepEqual(JSON.parse(JSON.stringify(now('1102'))),{11:{sum:13e6,who:{1102:[[4e6],[1],1],1103:[[6e6,3e6],[1,1],1]}}});
  fight('1103',{'2026-12-24a':[9e6,31,60],'2026-12-24b':[1e6,3,100]});A.equal(rowT(1103)[1],10e6);A.equal(rowT(1103)[2],1); // three right answers: the damage counts, the fight does not yet
  fight('1103',{'2026-12-24b':[2e6,9,0]});A.equal(rowT(1103)[1],11e6);A.equal(rowT(1103)[2],2);A.equal(rowT(1103)[25],2); // another device that only knows the second fight
  fight('1201',{'2026-12-24a':[5e6,30,0]});const c=now('1102');A.deepEqual(Object.keys(c),['11']);A.equal(c['11'].sum,15e6);A.deepEqual(Object.keys(now('1201')),['12']);A.equal(Object.keys(now('0001')).length,6);
  fight('1104',{'2026-12-31a':[5e6,30,0],'2026-12-24c':[5e6,30,0],x:[5e6,30,0],'2026-12-23a':'no','2026-12-22a':[-5,3,0]});A.equal(+rowT(1104)[1]||0,0); // a day still to come, a third fight, nonsense
  fight('1105',{'2026-12-24a':[1e12,30,0]});A.equal(rowT(1105)[1],5e7);
  fight('1141',{'2026-12-24a':[5e6,30,0]});fight('0001',{'2026-12-24a':[5e6,30,0]});A.equal(rowT(1141),undefined);A.equal(now('0001')['11'].sum,65e6); // test numbers and teachers are left out
  fight('2102',{'2026-12-24a':[7e6,30,0]});A.equal(now('2102')['21'].sum,7e6);
  A.deepEqual(JSON.parse(JSON.stringify(send({act:'raid',num:'2102'}).sums)),{11:65e6,12:5e6,13:0,21:7e6,22:0,23:0}); // each class's damage, for everybody: which one is winning
  A.equal(send({act:'raid',num:'1102'}).ok,true);A.equal(send({act:'board',num:'1102'}).raid,true);
  // the game and the Sheet count the same way, whatever the order
  const r=C.rng('raid'),mine={sum:0,who:{}};for(let i=0;i<300;i++){const n=1301+Math.floor(r()*12),w=mine.who[n]||(mine.who[n]=[[],[],0]),d=Math.floor(r()*4e6)+1;P.raidAdd(w,mine.sum,d,w[2]+1);mine.sum+=d;const t=[Array(20).fill(0),Array(20).fill(0),0];
    const g=G_.g[n]||(G_.g[n]=t);G.raidAdd(g,G_.sum,d,g[2]+1);G_.sum+=d}
  for(const n in mine.who){A.deepEqual([...G_.g[n][0]].slice(0,mine.who[n][0].length),mine.who[n][0]);A.deepEqual([...G_.g[n][1]].slice(0,mine.who[n][1].length),mine.who[n][1])}A(P.raidAt(mine.sum).n>=4);
  for(const x of[0,1,1e7-1,1e7,3e7,7e7-1,7e7,1e10,1.03e10,1e12,1e13])A.equal(G.raidAt(x).n,P.raidAt(x).n);A.equal(P.raidAt(1.03e10).n,10);
  // a tab made by version 23 (10 bosses) gets room for the others the first time it is looked at or written in, and nothing in it is lost
  const old=()=>{for(const r of T().c.slice(8)){while(r.length<45)r.push('');r.splice(34,10);r.splice(14,10)}T().c[0].length=5};
  const before=JSON.stringify(now('0001'));old();A.equal(T().c[8][14],'Fights at 1');cache.delete('raidnow');A.equal(JSON.stringify(now('0001')),before);A.deepEqual([T().c[8][14],T().c[8][24],T().c[8][44],T().c[0][3]],['Boss 11','Fights at 1','Each fight','Bosses defeated']);
  old();fight('1103',{'2026-12-24b':[3e6,9,0]});A.equal(rowT(1103)[1],12e6);A.equal(rowT(1103)[25],2);A.deepEqual(Object.keys(JSON.parse(rowT(1103)[44])),['2026-12-24a','2026-12-24b']);clock.t=was});
console.log(n+' checks passed');
