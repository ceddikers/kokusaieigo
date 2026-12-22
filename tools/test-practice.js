// node tools/test-practice.js : checks practice mode's rules and plays 20 pretend days to see how fast it grows
const fs=require('fs'),path=require('path'),assert=require('assert'),P=require('../js/practice-core.js'),Q=require('../js/quiz-core.js');
const read=(f,n)=>new Function(fs.readFileSync(path.join(__dirname,'../js',f),'utf8')+';return '+n)();
const W=read('words.js','WORDS'),S=read('sentences.js','SENTENCES'),by=new Map(W.map(w=>[w.n,w]));let n=0;const ok=(name,f)=>{f();n++};
const r=Q.rng('test');
ok('every word makes fair questions of every kind',()=>{for(const w of W)for(const st of[0,1,2])for(let i=0;i<4;i++){const s=P.fresh();s.words[w.n]=[st,0];const q=P.question(s,w.n,W,S,r);if(q.k==='type')continue;assert.equal(q.c.length,4);assert.equal(new Set(q.c).size,4);assert(q.c.includes(w.n));if(q.k!=='blank'){for(const c of q.c)if(c!==w.n)assert(!P.clash(w,by.get(c)),w.w);assert.equal(new Set(q.c.map(c=>P.brief(by.get(c)))).size,4)}}});
ok('stars come from right answers',()=>{const s=P.fresh(),at=1e12,want=[0,0,1,1,2,2,3,3];for(let i=0;i<8;i++){assert.equal(P.stars(s,401),want[i]);P.learn(s,401,true,at+i)}assert.equal(P.stars(s,401),3);assert.equal(P.rights(s,401),8);
  P.learn(s,402,true,at);P.learn(s,402,false,at);P.learn(s,402,true,at);assert.equal(P.stars(s,402),1);P.learn(s,402,false,at);assert.equal(P.stars(s,402),1);assert.equal(s.words[402][2],2);
  P.learn(s,401,false,at);assert.equal(P.stars(s,401),3);P.learn(s,403,false,at);assert.equal(P.stars(s,403),0);assert.equal(s.words[403][2],1);assert.equal(s.words[401][2],1);
  s.words[404]=[2,5];assert.equal(P.rights(s,404),4);P.learn(s,404,true,at);assert.equal(P.stars(s,404),2);P.learn(s,404,true,at);assert.equal(P.stars(s,404),3);
  const a=P.load({words:{405:[1,9,0,3]}}),b=P.load({asked:1,words:{405:[2,5,1]}});assert.deepEqual(P.merge(a,b).words[405],[2,9,1,3])});
ok('a missed word comes back',()=>{const s=P.fresh();P.answer(s,{n:500,k:'je'},false,0,1);let back=0,recent=[500];for(let i=1;i<12&&!back;i++){const x=P.pick(s,W,recent.slice(-3),r);if(x===500)back=i;else{P.answer(s,{n:x,k:'je'},true,1,1);recent.push(x)}}assert(back>=3&&back<=7,'came back after '+back)});
ok('old saves',()=>{const s=P.load({gold:5,up:{atk:2},words:null,again:'x'});assert.equal(s.gold,5);assert.equal(s.up.spd,0);assert.deepEqual(s.words,{});assert.deepEqual(s.again,[]);assert.equal(P.load(null).stage,1)});
ok('nothing is lost when the page is closed',()=>{const s=P.fresh();P.answer(s,{n:500,k:'je'},false,0,1);s.told.push('beanie');assert.deepEqual(P.load(JSON.parse(JSON.stringify(s))),s);assert.equal(P.load(JSON.parse(JSON.stringify(s))).asked,1)});
ok('an idle phone stops at the end of the stage',()=>{const s=P.fresh();for(let i=0;i<50;i++)P.won(s,'fox');assert.equal(s.stage,1);P.answer(s,{n:500,k:'je'},true,1,1);P.won(s,'fox');assert.equal(s.stage,2)});
ok('practice is on the next quiz\'s words',()=>{const C=require('../js/quiz-core.js');for(const[d,q,r]of[['2026-12-20',null,'401-443'],['2026-12-21',null,'401-443'],['2026-12-22',null,'401-443'],['2026-12-22',{ans:[]},'401-443'],['2026-12-22',{done:true},'444-490'],['2026-12-30',{elsewhere:true,fin:true},'800-842'],['2027-01-04',null,'967-1000'],['2027-01-10',null,'1331-1400'],['2027-01-10',{done:true},'401-1400'],['2027-01-11',null,'401-1400']])assert.equal(C.practiceRange(d,q).join('-'),r,d)});
ok('practice only picks words from its range',()=>{const s=P.fresh();s.words[1300]=[1,1];s.again.push([1300,-9]);const pool=[1001,1002,1003].map(n=>({n}));for(let i=0;i<200;i++)assert([1001,1002,1003].includes(P.pick(s,pool,[],Math.random)))});
ok('gold is never spent twice or below zero',()=>{const s=P.fresh();s.gold=P.cost(s,'atk');assert(P.buy(s,'atk'));assert(!P.buy(s,'atk'));assert.equal(s.gold,0)});
ok('running out of fresh words still works',()=>{const s=P.fresh();for(const w of W)s.words[w.n]=[3,0];for(let i=0;i<50;i++)assert(by.has(P.pick(s,W,[401],r)))});
ok('passives: paid for, saved, and safe in old or damaged saves',()=>{const s=P.fresh();s.gold=P.passCost(s,'echo');assert(P.buyPass(s,'echo'));assert(!P.buyPass(s,'echo'));assert.equal(s.gold,0);assert(P.passCost(s,'echo')>60);assert.deepEqual(P.load(JSON.parse(JSON.stringify(s))),s);assert.deepEqual(P.load({gold:1}).pass,{});assert.deepEqual(P.load({pass:5}).pass,{})});
ok('a big move gets likelier with every right answer, then starts again',()=>{const s=P.fresh(),A=ok=>P.answer(s,{n:500,k:'je'},ok,1,1);for(let i=0;i<40;i++)A(true);assert.equal(P.bigTotal(s),0);assert.equal(P.bigRoll(s,0),null);s.pass={flash:1,dragon:2};const a=P.bigChance(s,'flash');for(let i=0;i<10;i++)A(true);assert(P.bigChance(s,'flash')>a);const b=P.bigTotal(s);A(false);assert.equal(P.bigTotal(s),b);assert.equal(P.bigRoll(s,b+.001),null);assert.deepEqual(P.load(JSON.parse(JSON.stringify(s))),s);assert.equal(P.bigRoll(s,b-1e-6),'dragon');assert.equal(s.heat.flash,10);assert.equal(P.bigRoll(s,0),'flash');assert.equal(P.bigChance(s,'flash'),a);assert.deepEqual(P.load({stage:3}).heat,{})});
ok('small passives go off as often as they should',()=>{const s=P.fresh();assert.equal(P.passRoll(s,true,true,0),null);s.pass={echo:1,thunder:1,fire:1,dragon:3};const c={};for(let i=0;i<1e5;i++){const k=P.passRoll(s,false,false,r());c[k]=(c[k]||0)+1}assert(Math.abs(c.echo/1e5-.075)<.005);assert(Math.abs(c.thunder/1e5-.023)<.003);assert(!c.fire&&!c.dragon);assert.equal(P.passRoll(s,true,true,.99),'fire')});
ok('losing to a boss means training until the button is pressed',()=>{const s=P.fresh(),A=()=>P.answer(s,{n:500,k:'je'},true,1,1);s.stage=10;assert(P.bossStage(s));P.knocked(s,true);assert.equal(s.stage,9);assert(s.grind);const gold=s.gold;for(let i=0;i<30;i++){A();P.won(s,'fox')}assert.equal(s.stage,9);assert(s.gold>gold);P.knocked(s);assert.equal(s.stage,9);const t=P.load(JSON.parse(JSON.stringify(s)));assert(t.grind);assert(P.retry(t));assert(!P.retry(t));assert.equal(t.stage,10);assert(!t.grind);assert(!P.won(t,'king',true).up);assert.equal(t.stage,10);P.answer(t,{n:500,k:'je'},true,1,1);assert(P.won(t,'king',true).up);assert.equal(t.stage,11);P.knocked(t);assert.equal(t.stage,11);t.stage=15;P.knocked(t);assert.equal(t.stage,14);assert.equal(P.load({stage:9}).grind,false)});
ok('areas: 50 stages each, then round again; an area whose monsters are missing is skipped',()=>{
  assert.deepEqual([1,50,51,100,101,150,151,201].map(n=>P.areaOf(n)),[1,1,2,2,3,3,1,2]);const A2=new Set([...P.AREAS[1].kinds,...P.AREAS[1].bosses]);assert.deepEqual([1,51,101,151].map(n=>P.areaOf(n,k=>!A2.has(k))),[1,3,1,3]);
  assert.deepEqual([10,20,50,60,100,110,150,160].map(n=>P.foe(n,0,0)),['king','yeti','dragon','rabbit','phoenix','walrus','whale','king']);
  for(const[st,a]of[[51,1],[59,1],[61,1],[99,1],[11,0],[3,0],[101,2],[111,2]]){const seen=new Set();for(let k=0;k<5;k++)for(let t=0;t<9;t++)seen.add(P.foe(st,k,t));const kinds=P.AREAS[a].kinds;assert([...seen].every(x=>kinds.includes(x)));assert.equal(seen.size,(st-1)%50<10?3:6)}});
ok('the daily quiz pays into practice once a day: more for a high score, more for days in a row',()=>{
  const s=P.fresh();s.stage=20;const g=P.monsterGold(20),a=P.quizReward(s,'2026-12-25',7,15,1);assert.equal(a.gold,g*7);assert.equal(s.gold,g*7);assert.equal(a.each,g);assert.equal(s.double,0);
  assert.equal(P.quizReward(s,'2026-12-25',15,15,1),null);assert.equal(s.gold,g*7);
  const b=P.quizReward(s,'2026-12-26',12,15,2);assert.equal(b.gold,12*Math.round(g*1.25)+Math.round(g*4*1.25));assert.equal(s.double,10);
  const c=P.quizReward(s,'2026-12-27',15,15,9);assert.equal(c.gold,g*48);assert.equal(P.quizReward(P.fresh(),'2026-12-25',0,15,1).gold,0);assert.equal(s.double,20);
  assert.deepEqual(P.merge(s,P.load({asked:-1,paid:['2026-12-30']})).paid.sort(),['2026-12-25','2026-12-26','2026-12-27','2026-12-30']);assert.deepEqual(P.load({}).paid,[]);
  const Q=require('../js/quiz-core.js'),done=new Set(['2026-12-25','2026-12-27','2026-12-28']);assert.deepEqual(['2026-12-28','2026-12-26','2026-12-24','2027-01-08'].map(d=>Q.streak(d,x=>done.has(x))),[2,0,0,0])});
ok('the shop sells a piece once, at a locked price that is the same at every stage',()=>{
  assert.deepEqual([10,30,50,100,500].map(n=>P.shopPrice(n)),[60,430,1100,3800,69000]);
  for(const st of[1,20,95]){const v=P.fresh();v.stage=st;v.gold=1e6;assert.equal(P.buyWear(v,'outfit:idol',50),1100)}
  const s=P.fresh();s.stage=20;s.gold=400;assert.equal(P.buyWear(s,'hat:santa',30),0);assert.deepEqual(s.own,[]);
  s.gold=5000;const c=P.buyWear(s,'hat:santa',30);assert.equal(c,P.shopPrice(30));assert.equal(s.gold,5000-c);assert.deepEqual(s.own,['hat:santa']);assert.equal(P.buyWear(s,'hat:santa',30),0);
  // bought on one device, then more practice on another: the item stays and so does the spending
  {const a=P.fresh();a.asked=10;a.gold=5000;P.buyWear(a,'pet:seal',10);const b=P.fresh();b.asked=30;b.gold=5000+400;const m=P.merge(a,b);
   assert.deepEqual(m.own,['pet:seal']);assert.equal(m.gold,5400-a.spent);assert.equal(P.merge(m,a).gold,m.gold);assert.equal(P.merge(m,m).gold,m.gold)}
  const o=P.fresh();o.own=['back:jetpack'];assert.deepEqual(P.merge(s,o).own.sort(),['back:jetpack','hat:santa']);
  const U=require('../js/unlocks.js');const u=U.UNLOCKS.find(x=>x.part==='hat'&&x.key==='santa');assert(!U.isUnlocked(u,{own:['outfit:santa']}));assert(U.isUnlocked(u,{own:['hat:santa']}));
  assert.equal(U.lockOn('hat','catears',{told:['catears']}),null);assert(U.lockOn('hat','catears',{stage:99}));
});
ok('two devices join into one save',()=>{
  const a=P.load({asked:50,gold:9,level:5,stage:6,words:{401:[3,100],402:[1,50]},beat:{fox:4},told:['beanie'],best:7}),b=P.load({asked:40,gold:99,level:4,stage:9,words:{402:[2,90],403:[1,10],404:'x'},beat:{fox:6,penguin:1},told:['holly'],best:9});
  for(const m of[P.merge(a,b),P.merge(b,a)]){assert.equal(m.gold,9);assert.equal(m.stage,6);assert.deepEqual(m.words,{401:[3,100],402:[2,90],403:[1,10]});assert.deepEqual(m.beat,{fox:6,penguin:1});assert.deepEqual([...m.told].sort(),['beanie','holly']);assert.equal(m.best,9)}
  assert.deepEqual(P.merge(a,a),a);assert.deepEqual(P.merge(undefined,a),a);assert.deepEqual(P.merge(a,null),a);assert.deepEqual(a.words,{401:[3,100],402:[1,50]})});
ok('helpers: longer timer, freeze and second chance',()=>{
  const s=P.fresh(),q={time:15};assert.equal(P.seconds(s,q),15);assert(!P.frozen(s)&&!P.guarded(s)&&!P.useGuard(s));assert(!P.buyHelp(s,'time'));
  s.gold=1e9;for(let i=0;i<10;i++)assert(P.buyHelp(s,'time'));const g=s.gold;assert(!P.buyHelp(s,'time'));assert.equal(s.gold,g);assert.equal(P.seconds(s,q),25);
  P.buyHelp(s,'ice');let n=0;for(let i=0;i<80;i++){if(P.frozen(s))n++;s.asked++}assert.equal(n,10);
  P.buyHelp(s,'save');assert(P.useGuard(s));assert(!P.useGuard(s));for(let i=0;i<19;i++)P.answer(s,{n:500,k:'je'},true,1,1);assert(!P.guarded(s));P.answer(s,{n:500,k:'je'},true,1,1);assert(P.guarded(s));
  assert.deepEqual(P.load(JSON.parse(JSON.stringify(s))),s);assert.deepEqual(P.load({gold:3}).help,{})});
// 20 minutes a day, 80% right, one answer about every 5 seconds, one free hit a second
const play=(days,min,good)=>{const s=P.fresh();let streak=0,hp=0,life=P.maxHp(s),at=1.8e12,log=[],recent=[],ko=0;for(let d=0;d<days;d++){for(let q=0;q<min*12;q++){at+=5000;const id=P.pick(s,W,recent,r);recent=recent.concat(id).slice(-10);const right=r()<good;streak=right?streak+1:0;P.answer(s,{n:id,k:'je'},right,streak,at);if(hp<=0)hp=P.monsterHp(s.stage);hp-=100/P.swing(s)*P.plainHit(s)+(right?P.wordHit(s,streak):0);if(!right){life-=P.hitBy(s,false);if(life<=0){P.knocked(s);life=P.maxHp(s);ko++;hp=0;continue}}else life=Math.min(P.maxHp(s),life+P.maxHp(s)*.04);
  if(hp<=0)P.won(s,'fox');for(;;){const k=['atk','spd','gold','word'].sort((a,b)=>P.cost(s,a)-P.cost(s,b))[0];if(!P.buy(s,k))break}}at+=86400e3-min*60e3;log.push(`day ${d+1}: stage ${s.stage}, level ${s.level}, mastered ${P.mastered(s)}, knocked out ${ko}`)}return log};
ok('daily quests: 3 a day, the quiz first on a first-year quiz day, each paid once, then the chest',()=>{
  const s=P.fresh(),Q=P.questDay(s,'2026-12-26','1306',true);assert.equal(Q.list.length,3);assert.equal(Q.list[0][0],'quiz');assert.equal(new Set(Q.list.map(x=>x[0])).size,3);
  assert.deepEqual(P.questDay(P.fresh(),'2026-12-26','1306',true).list,Q.list);assert(!P.questDay(P.fresh(),'2026-12-26','2105',false).list.some(x=>x[0]==='quiz'));
  assert(!P.questDay(P.fresh(),'2026-12-27','1306',false).list.some(x=>x[0]==='skill')); // a new student has no skill yet
  s.quest={day:'2026-12-26',list:[['quiz',0,0],['monsters',0,0],['streak',0,0]],chest:0};const g0=s.gold,paid=[];P.onQuest=(k,g)=>paid.push(k);
  P.questAdd(s,'quiz');P.questAdd(s,'quiz');for(let i=0;i<30;i++)P.won(s,'fox');P.questAdd(s,'streak',5,true);P.questAdd(s,'streak',3,true);assert.equal(s.quest.list[2][1],5);
  P.questAdd(s,'streak',9,true);assert.deepEqual(paid,['quiz','monsters','streak','chest']);assert.equal(s.quest.chest,1);P.questAdd(s,'monsters');assert.equal(paid.length,4);P.onQuest=null;
  assert(s.gold>g0);assert.equal(P.questDay(s,'2026-12-26','1306',true),s.quest);assert.equal(P.questDay(s,'2026-12-27','1306',true).chest,0);assert.deepEqual(P.load({gold:1}).quest,{})});
ok('practice days: 15 right answers on one day count once (second-years earn the quiz gear with them)',()=>{
  const s=P.fresh(),q={n:W[0].n,k:'choice'},right=n=>{for(let i=0;i<n;i++)P.answer(s,q,true,1,0)};
  right(20);assert.equal(s.pdays,0); // no day set yet: nothing counts
  P.questDay(s,'2026-12-26','2105',false);right(14);P.answer(s,q,false,0,0);assert.equal(s.pdays,0);right(1);assert.equal(s.pdays,1);right(40);assert.equal(s.pdays,1);
  P.questDay(s,'2026-12-27','2105',false);right(15);assert.equal(s.pdays,2);assert.equal(P.load({gold:1}).pdays,0)});
ok('Health became Attack speed: old saves get their Health gold back; speed stops at the top level',()=>{const s=P.load({gold:5,up:{atk:1,hp:2}});assert.equal(s.gold,5+18+22);assert(!('hp'in s.up));assert.equal(s.up.spd,0);assert.equal(P.load(JSON.parse(JSON.stringify(s))).gold,45);
  assert.equal(P.swing(s),28);s.up.spd=P.SPD_MAX;assert.equal(P.swing(s),10);s.gold=1e9;assert(!P.buy(s,'spd'));assert.equal(P.cost(s,'spd'),Infinity);assert.equal(P.hitBy(s,true),20)});
ok('a right answer hits for 2 times the attack, more with the Answer upgrade, and never beats a new monster alone; old saves get the new parts',()=>{const s=P.fresh();assert.equal(P.answerX(s),2);assert.equal(P.wordHit(s,0),Math.round(P.attack(s)*2*P.mult(0)));
  assert(P.wordHit(s,1)+4*P.plainHit(s)<P.monsterHp(1));s.gold=P.cost(s,'word');assert(P.buy(s,'word'));assert.equal(P.answerX(s),2.25);assert(P.cost(s,'word')>40);
  const o=P.load({up:{atk:3,hp:1,gold:2},charge:{frost:2}});assert.deepEqual(o.up,{atk:3,spd:0,gold:2,word:0});assert.deepEqual(o.charge,{frost:2,cocoa:0,bell:0,blizzard:0,fort:0});assert(P.blizzardHit(o,3)>P.frostHit(o,3))});
console.log(n+' practice checks passed');for(const[m,g]of[[20,.8],[10,.6]]){const l=play(20,m,g);console.log(`${m} minutes a day, ${g*100}% right:`);[0,2,6,13,19].forEach(i=>console.log('  '+l[i]))}
