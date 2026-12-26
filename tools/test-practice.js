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
  assert.deepEqual([1,50,51,100,101,150,151,201,301,350,351,551,600,601].map(n=>P.areaOf(n)),[1,1,2,2,3,3,4,5,7,7,8,12,12,1]);const early=k=>P.AREAS.slice(0,3).some(a=>a.kinds.includes(k)||a.bosses.includes(k));assert.deepEqual([1,51,101,151,201].map(n=>P.areaOf(n,early)),[1,2,3,1,2]);assert.deepEqual([0,1,2,3,4,5,6,7,8,9,10,11,12].map(w=>P.areaOf(1,undefined,w)),[1,4,5,6,7,8,9,10,11,12,2,3,1]);assert.deepEqual([1,51,301,451].map(n=>P.areaOf(n,undefined,1)),[4,5,10,1]);assert.equal(P.areaOf(1,early,1),1);const A2=new Set([...P.AREAS[1].kinds,...P.AREAS[1].bosses]);assert.deepEqual([1,51,101,151].map(n=>P.areaOf(n,k=>early(k)&&!A2.has(k))),[1,3,3,3]);
  // a student's own area is used as soon as it is there, even when others are still loading
  const A12=[...P.AREAS[11].kinds,...P.AREAS[11].bosses];assert.equal(P.areaOf(60,k=>early(k)||A12.includes(k),8),12);
  assert.deepEqual([10,20,50,60,100,110,150,160,350,360,600,610].map(n=>P.foe(n,0,0)),['king','yeti','dragon','rabbit','phoenix','walrus','whale','piano','winter','scarecrow','inkdragon','king']);assert.equal(P.foe(10,0,0,undefined,1),'piano');
  for(const[st,a]of[[51,1],[59,1],[61,1],[99,1],[11,0],[3,0],[101,2],[111,2]]){const seen=new Set();for(let k=0;k<5;k++)for(let t=0;t<9;t++)seen.add(P.foe(st,k,t));const kinds=P.AREAS[a].kinds;assert([...seen].every(x=>kinds.includes(x)));assert.equal(seen.size,(st-1)%50<10?3:6)}});
ok('the daily quiz pays into practice once a day: more for a high score, more for days in a row',()=>{
  const s=P.fresh();s.stage=20;const g=P.monsterGold(20),a=P.quizReward(s,'2026-12-25',7,15,1);assert.equal(a.gold,g*7);assert.equal(s.gold,g*7);assert.equal(a.each,g);assert.equal(s.double,0);
  assert.equal(P.quizReward(s,'2026-12-25',15,15,1),null);assert.equal(s.gold,g*7);
  const b=P.quizReward(s,'2026-12-26',12,15,2);assert.equal(b.gold,12*Math.round(g*1.25)+Math.round(g*4*1.25));assert.equal(s.double,10);
  const c=P.quizReward(s,'2026-12-27',15,15,9);assert.equal(c.gold,g*48);assert.equal(P.quizReward(P.fresh(),'2026-12-25',0,15,1).gold,0);assert.equal(s.double,20);
  assert.deepEqual(P.merge(s,P.load({asked:-1,paid:['2026-12-30']})).paid.sort(),['2026-12-25','2026-12-26','2026-12-27','2026-12-30']);assert.deepEqual(P.load({}).paid,[]);
  const Q=require('../js/quiz-core.js'),done=new Set(['2026-12-25','2026-12-27','2026-12-28']);assert.deepEqual(['2026-12-28','2026-12-26','2026-12-24','2027-01-08'].map(d=>Q.streak(d,x=>done.has(x))),[2,0,0,0])});
ok('pets help in the fight: every pet in the shop does something, dearer ones more, and it is never saved with the practice',()=>{
  const{UNLOCKS}=require('../js/unlocks.js'),pets=UNLOCKS.filter(u=>u.part==='pet'),size=k=>pets.find(u=>u.key===k).by[1];assert.deepEqual(Object.keys(P.PETS_DO).sort(),pets.map(u=>u.key).sort());
  const plain=Object.entries(P.PETS_DO).filter(([,d])=>Object.keys(d).length===1&&'atk gold xp luck boss'.split(' ').includes(Object.keys(d)[0]));for(const[k,d]of plain)for(const[k2,d2]of plain)if(Object.values(d)[0]<Object.values(d2)[0])assert(size(k)<size(k2),k+' '+k2);
  const least=Math.min(...'baku tigercub ballelephant robocat starwhale jellyfishpet sunlion moonrabbit blacktortoise bumblebee skygoldfish chefmouse gemmole papercrane'.split(' ').map(size));assert(plain.every(([k])=>size(k)<least));
  const mk=(pet,o={})=>P.wearPet(P.load({level:20,stage:20,up:{atk:10,word:4},...o}),pet),no=mk('none');
  assert.equal(P.attack(mk(undefined)),P.attack(no));assert.equal(P.attack(mk('constructor')),P.attack(no));assert(Math.abs(P.attack(mk('minirobo'))/P.attack(no)-1.15)<.01);assert(Math.abs(P.attack(mk('blacktortoise'))/P.attack(no)-1.25)<.01);
  const j=JSON.parse(JSON.stringify(mk('sunlion')));assert(!('pet'in j));assert.deepEqual(P.load(j),P.load(JSON.parse(JSON.stringify(no))));
  assert(P.bossLife(mk('babyyeti'))<P.bossLife(no));assert(Math.abs(P.lucky(mk('fawn'))-1.15)<1e-9);assert.equal(P.hitBy(mk('baku'),true),P.hitBy(no,true));assert.equal(P.hitBy(mk('baku'),true,true),Math.round(P.maxHp(no)*.2*.8));
  assert.equal(P.mult(10,mk('ballelephant')),3);assert.equal(P.mult(30,mk('ballelephant')),3);assert.equal(P.mult(10,no),2);assert.equal(P.critical(mk('sunlion'),.29),2);assert.equal(P.critical(mk('sunlion'),.31),1);assert.equal(P.critical(no,0),1);
  const c=mk('robocat');for(let i=0;i<5;i++)P.answer(c,{n:500,k:'je'},true,1,1);assert(P.ready(c,'frost'));const c2=mk('none');for(let i=0;i<5;i++)P.answer(c2,{n:500,k:'je'},true,1,1);assert(!P.ready(c2,'frost'));
  const g=p=>P.won(mk(p),'king',true).gold,m=p=>P.won(mk(p),'fox',false).gold;assert.equal(g('moonrabbit'),2*g('none'));assert.equal(m('moonrabbit'),m('none'));
  // the five of areas 8 to 12
  assert(Math.abs(P.attack(mk('papercrane'))/P.attack(no)-1.2)<.01);assert(P.bossLife(mk('papercrane'))<P.bossLife(no));assert(P.goldFor(mk('bumblebee'))>P.goldFor(no));assert(Math.abs(P.lucky(mk('skygoldfish'))-1.15)<1e-9);assert.equal(P.hitBy(mk('chefmouse'),true),Math.round(P.maxHp(no)*.2*.8));assert.equal(P.hitBy(mk('chefmouse'),false),Math.round(P.maxHp(no)*.08*.8));
  {const d=mk('gemmole'),l=Array.from({length:20},()=>{d.stage=20;d.kills=0;return P.won(d,'fox',false).gold});assert(l.every((x,i)=>i%10===9?Math.abs(x/l[0]-4)<.05:x===l[0]),l.join())}
 assert(m('luckycat')>m('none'));
  // the class boss: made even, so no pet is worth more than a few per cent of a hit
  const hit=s=>P.raidWord(s,20)*P.raidPower(s);for(const k in P.PETS_DO)for(const q of[0,5,10,20])assert(P.raidWord(mk(k),q)*P.raidPower(mk(k))/(P.raidWord(no,q)*P.raidPower(no))<1.2,k);assert(hit(mk('blacktortoise'))/hit(no)<1.07);assert.equal(P.raidSkill(no,'frost'),1)});
ok('the shop sells a piece once, at a locked price that is the same at every stage',()=>{
  assert.deepEqual([10,30,50,100,500].map(n=>P.shopPrice(n)),[60,430,1100,3800,69000]);
  for(const st of[1,20,95]){const v=P.fresh();v.stage=st;v.gold=1e6;assert.equal(P.buyWear(v,'outfit:idol',50),1100)}
  // some worlds open only after a number of New Winters: no buying before, however much gold there is; owned things stay
  {const{UNLOCKS,WORLDS,needWinter}=require('../js/unlocks.js');assert.deepEqual(WORLDS.filter(w=>w.winter).map(w=>[w.key,w.winter]),[['dream',1],['circus',1],['garden',2],['matsuri',3],['kitchen',4],['cyber',5],['ryugu',5],['mine',7],['ink',8],['moon',10],['guard',10]]);
    assert.equal(needWinter('cyber',4),5);assert.equal(needWinter('cyber',5),0);assert.equal(needWinter('cafe',0),0);assert.equal(needWinter(undefined,0),0);
    const v=P.fresh();v.gold=1e8;v.winter.n=4;assert.equal(P.buyWear(v,'hat:holohalo',820,5),0);assert.equal(v.gold,1e8);v.winter.n=5;assert.ok(P.buyWear(v,'hat:holohalo',820,5)>0)}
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
const DAY=864e5,T0=Date.parse('2026-12-22T01:00:00Z'),words=W.filter(w=>w.n>=627&&w.n<=670),older=W.filter(w=>w.n<627);
const know=(s,l,at=T0)=>{for(const w of l)s.words[w.n]=[3,at,0,6];return s};
ok('golden words: checks after 1, 2 and 4 days, a miss only waits a day, golden for good and worth attack',()=>{
  const s=know(P.fresh(),words),n=words[0].n,q={n,k:'type',check:true};assert(!P.checkDue(s,n,T0));assert(P.checkDue(s,n,T0+DAY));const atk=P.attack(s);
  assert.equal(P.answer(s,q,true,1,T0+DAY).check,1);assert(!P.checkDue(s,n,T0+2*DAY));assert(P.checkDue(s,n,T0+3*DAY));
  assert.equal(P.answer(s,q,false,0,T0+3*DAY).check,1);assert.equal(P.stars(s,n),3);assert(!P.checkDue(s,n,T0+3*DAY));assert(P.checkDue(s,n,T0+4*DAY)); // nothing lost, again tomorrow
  assert.equal(P.answer(s,q,true,1,T0+4*DAY).check,2);assert(!P.checkDue(s,n,T0+7*DAY));const o=P.answer(s,q,true,1,T0+8*DAY);assert.equal(o.check,3);assert(o.gold>0);
  assert(P.isGolden(s,n));assert.equal(P.golden(s),1);assert(!P.checkDue(s,n,T0+99*DAY));assert(P.attack(s)>=atk);P.answer(s,{n,k:'type'},false,0,T0+9*DAY);assert(P.isGolden(s,n));
  assert.deepEqual(P.load(JSON.parse(JSON.stringify(s))).words[n],s.words[n])});
ok('older words: only offered once every word of now is mastered; they come with checks first, and words of now still come',()=>{
  const s=know(P.fresh(),words.slice(1));assert(!P.allMastered(s,words));know(s,words);assert(P.allMastered(s,words));assert(!P.allMastered(s,[]));
  know(s,older.slice(0,5),T0-5*DAY);let now=0,chk=0,past=0,recent=[];for(let i=0;i<800;i++){const[n,c]=P.pickOld(s,words,older,recent,r,T0);assert(Number.isFinite(n));assert(!recent.includes(n));recent=recent.concat(n).slice(-8);if(c){chk++;assert(P.checkDue(s,n,T0))}if(words.some(w=>w.n===n))now++;else past++}
  assert(chk>300);assert(now>120&&now<300,'now '+now);assert(past>now);
  const t=know(P.fresh(),words);for(let i=0;i<200;i++){const[n,c]=P.pickOld(t,words,older,[],r,T0);assert(!c);assert(n)} // nothing due yet
  const all=know(P.fresh(),W);for(let i=0;i<200;i++)assert(P.pickOld(all,W,[],[],r,T0+DAY)[0])}); // the quizzes are over: practice asks every word, no older ones
ok('New Winter: only the climb starts over; crystals grow with the stage; not before the stage 30 boss',()=>{
  assert.equal(P.iceFor(30),0);assert(P.iceFor(31)>0);let last=0;for(let i=31;i<300;i++){assert(P.iceFor(i)>=last);last=P.iceFor(i)}assert(P.iceFor(P.nextIce(40))>P.iceFor(40));
  const s=know(P.fresh(),words);Object.assign(s,{stage:64,gold:5000,level:30,right:900,asked:1000,own:['pet:cat'],beat:{fox:3},best:20});s.up.atk=9;s.pass.fire=2;s.help.time=3;s.words[627]=[3,T0,0,9,3,0];
  const keep=JSON.stringify([s.words,s.own,s.beat,s.best,s.right,s.asked]),ice=P.newWinter(s,T0);assert.equal(ice,P.iceFor(64));assert.equal(s.stage,1);assert.equal(s.gold,0);assert.equal(s.level,1);assert.equal(s.up.atk,0);assert.deepEqual(s.pass,P.fresh().pass);assert.deepEqual(s.help,{});
  assert.equal(JSON.stringify([s.words,s.own,s.beat,s.best,s.right,s.asked]),keep);assert.equal(s.top,64);assert.equal(s.winter.n,1);assert.equal(s.winter.ice,ice);assert.equal(P.newWinter(s,T0),0);assert.equal(s.winter.n,1)});
ok('crystal shop: prices, limits, and each power does something',()=>{
  const s=P.fresh();assert(!P.buyPerk(s,'atk'));s.winter.ice=1e6;const a=P.attack(s),g=P.goldFor(s),b=P.bossLife(s),l=P.bigTotal(s);for(const k of['atk','gold','boss','xp','luck','quick','skills'])assert(P.buyPerk(s,k),k);
  assert(P.attack(s)>=a&&P.goldFor(s)>=g&&P.bossLife(s)<b);assert.equal(P.perStage(s),P.PER_STAGE-1);for(const k in P.SKILLS)assert.equal(P.skillAt(s,k),1);assert(!P.buyPerk(s,'skills'));assert.equal(P.perkCost(s,'skills'),Infinity);
  while(P.buyPerk(s,'quick'));assert(P.perStage(s)>=3);assert.deepEqual(P.load(JSON.parse(JSON.stringify(s))).winter,s.winter)});
ok('two devices: the one with more New Winters leads the climb, and words, golden checks and the highest stage are kept from both',()=>{
  const a=P.load({asked:500,stage:60,top:60,gold:900,words:{401:[3,5,0,6,3,0]}}),b=P.load({asked:400,stage:4,top:55,gold:10,winter:{n:1,ice:12,made:12,perk:{}},words:{401:[3,5,0,6,1,20],402:[3,9,0,6]}});
  for(const m of[P.merge(a,b),P.merge(b,a)]){assert.equal(m.stage,4);assert.equal(m.gold,10);assert.equal(m.top,60);assert.equal(m.winter.n,1);assert(P.isGolden(m,401));assert.equal(P.stars(m,402),3);assert.equal(m.asked,500)}});
ok('two devices never lose snow crystals or powers, nor count one twice',()=>{
  const day='2026-12-24',base=()=>P.load({asked:300,right:200,stage:12}),same=(m,w)=>{assert.equal(m.winter.ice,w.ice);assert.equal(m.winter.made,w.made)},both=(a,b,f)=>{const j=s=>JSON.parse(JSON.stringify(s));for(const m of[P.merge(j(a),j(b)),P.merge(j(b),j(a)),P.merge(P.merge(j(a),j(b)),j(a))])f(m)};
  // the same visitor beaten on both, and others on one: 1 + 2; a power bought on the other stays bought
  const a=base(),b=base();P.visitWon(a,'piano',1,day);P.visitWon(b,'piano',1,day);P.visitWon(b,'train',1,'2026-12-25');P.visitWon(b,'claw',1,'2026-12-26');assert(P.buyPerk(b,'atk'));assert.equal(b.winter.ice,0);b.asked+=9;
  both(a,b,m=>{same(m,{ice:0,made:3});assert.equal(P.perkLv(m,'atk'),1)});assert.equal(JSON.stringify(P.merge(a,b).winter),JSON.stringify(P.merge(b,a).winter));
  // an old copy of the game drops all of it: it comes back from the other device, whoever answered more
  const old=base();delete old.winter;delete old.visit;old.asked+=500;both(a,old,m=>same(m,{ice:1,made:1}));
  // practice days are the most of either
  const w=base(),v=base();w.stage=40;w.pdays=6;v.pdays=9;P.newWinter(w,T0);both(w,v,m=>{assert.equal(m.pdays,9);assert.equal(m.winter.n,1);assert.equal(m.winter.ice,P.iceFor(40));assert.equal(m.stage,1)});
  const many=P.fresh();for(let i=0;i<400;i++)P.visitWon(many,'piano',1,'d'+i);assert.equal(many.winter.ice,400);assert(Object.keys(many.winter.got).length<=200);same(P.merge(many,JSON.parse(JSON.stringify(many))),{ice:400,made:400})});
ok('visitors from areas 8 to 12: 25 days show all 50 monsters and 25 bosses; the second boss comes after 40 right answers, and each pays its crystal once',()=>{
  const kinds=new Set(),bosses=new Set(),on=d=>P.visitors(new Date(Date.parse('2026-12-24T00:00:00Z')+d*DAY).toISOString().slice(0,10));
  for(let d=0;d<25;d++){const v=on(d);assert.equal(new Set(v.kinds).size,5);v.kinds.slice(2).forEach(k=>kinds.add(k));bosses.add(v.boss2)}
  const L=P.AREAS.slice(7);assert.equal(L.length,5);assert(L.every(a=>a.kinds.length===10&&a.bosses.length===5&&a.kinds.every(k=>kinds.has(k))&&a.bosses.every(k=>bosses.has(k))));assert.equal(kinds.size,50);assert.equal(bosses.size,25);
  const all=P.AREAS.flatMap(a=>[...a.kinds,...a.bosses]);assert.equal(new Set(all).size,all.length,'no key twice');
  const s=P.fresh(),day='2026-12-24';s.pday={d:day,n:40};assert.equal(P.visitDue(s,day),day);s.visit=day;assert.equal(P.visitDue(s,day),day+'b');s.pday.n=39;assert.equal(P.visitDue(s,day),'');s.pday.n=60;
  P.visitWon(s,'piano',1,day);P.visitWon(s,'bonsai',1,day+'b');P.visitWon(s,'bonsai',1,day+'b');assert.equal(s.winter.ice,2);s.visit=day+'b';assert.equal(P.visitDue(s,day),'');
  const other=P.load(JSON.parse(JSON.stringify(s)));other.visit=day;assert.equal(P.merge(s,other).visit,day+'b');assert.equal(P.merge(other,s).visit,day+'b');s.pday={d:'2026-12-25',n:15};assert.equal(P.visitDue(s,'2026-12-25'),'2026-12-25')});
ok('visitors: 20 days show all 40 new monsters and all 20 new bosses; the boss comes once a day after 15 right answers',()=>{
  const kinds=new Set(),bosses=new Set();for(let d=0;d<20;d++){const v=P.visitors(new Date(Date.parse('2026-12-22T00:00:00Z')+d*DAY).toISOString().slice(0,10));v.kinds.slice(0,2).forEach(k=>kinds.add(k));bosses.add(v.boss)}
  assert.equal(kinds.size,40);assert.equal(bosses.size,20);const L=P.AREAS.slice(3,7);assert(L.every(a=>a.kinds.length===10&&a.bosses.length===5&&a.kinds.every(k=>kinds.has(k))&&a.bosses.every(k=>bosses.has(k))));
  const s=P.fresh(),day='2026-12-24';P.questDay(s,day,'1101',true);for(let i=0;i<14;i++)P.answer(s,{n:401,k:'ej'},true,1,T0);assert(!P.visitDue(s,day));P.answer(s,{n:401,k:'ej'},true,1,T0);assert(P.visitDue(s,day));
  s.stage=10;assert(!P.visitDue(s,day));s.stage=5;const w=P.visitWon(s,'piano');assert(w.gold>0);assert.equal(s.stage,5);assert.equal(s.winter.ice,1);assert.equal(s.beat.piano,1);s.visit=day;assert(!P.visitDue(s,day))});
ok('class boss: 10 million health, then twice as much each time; damage runs over into the next one',()=>{
  assert.deepEqual([0,1,2,3].map(P.raidHp),[1e7,2e7,4e7,8e7]);assert.equal(P.raidAt(0).left,1e7);assert.equal(P.raidAt(1e7-1).left,1);assert.equal(P.raidAt(1e7).n,1);assert.equal(P.raidAt(7e7).n,3);assert.equal(P.raidAt(1e13).n,19);for(let n=0;n<30;n++)assert.deepEqual([P.raidAt(P.raidFrom(n)).n,P.raidAt(P.raidFrom(n)).hp],[n,1e7*2**n]); // without end
  assert.equal(new Set([0,1,2,3,4].map(n=>P.raidAt(P.raidFrom(n)).kind)).size,5);assert.deepEqual(P.raidSplit(9e6,2.5e7),[[0,1e6],[1,2e7],[2,4e6]]);
  // ten times as strong is about twice the damage; the order never turns round
  assert.deepEqual([0,1,2,10,40,55].map(n=>Math.round(100*P.raidCrew(n))),[100,103,106,130,220,220]); // together: 3% each, 120% for a class of 40
  const at=k=>{const s=P.fresh();s.up.atk=k;return P.attack(s)*P.answerX(s)*P.raidPower(s)},one=at(0),ten=at(18);assert(ten/one>1.6&&ten/one<2);for(let k=0;k<80;k++)assert(at(k+1)>at(k))});
ok('class boss: two fights a day; one closed by accident goes on with the time it had',()=>{
  const s=P.fresh(),d='2026-12-24',a=P.raidBegin(s,d);assert.equal(a,d+'a');s.boss.log[a]=[5000,4,75];assert.deepEqual([P.raidDay(s,d).open,P.raidDay(s,d).secs,P.raidDay(s,d).left],[a,75,1]);assert.equal(P.raidBegin(s,d),a);
  assert.equal(P.raidSum(s).fights,0);s.boss.log[a]=[9000,5,0];assert.deepEqual(P.raidSum(s),{dmg:9000,fights:1});assert.equal(P.raidBegin(s,d),d+'b');s.boss.log[d+'b'][2]=0;assert.equal(P.raidBegin(s,d),null);assert.equal(P.raidDay(s,'2026-12-25').left,2);
  // two devices: of the same fight the most damage and the least time; different fights are all kept; gold paid on one is not lost or paid twice
  const x=P.load({asked:50,gold:100,boss:{log:{[a]:[9000,5,30]},got:{0:700}}}),y=P.load({asked:90,gold:40,boss:{log:{[a]:[7000,6,20],[d+'b']:[100,1,180]},got:{}}});
  for(const m of[P.merge(x,y),P.merge(y,x),P.merge(P.merge(x,y),x)]){assert.deepEqual(m.boss,{log:{[a]:[9000,6,20],[d+'b']:[100,1,180]},got:{0:700}});assert.equal(m.gold,740)}
  assert.equal(JSON.stringify(P.merge(x,y).boss),JSON.stringify(P.merge(y,x).boss));assert.deepEqual(P.load({raid:{got:0,from:-1},boss:{log:null,got:3}}).boss,{log:{},got:{}});
  const w=P.load({...x,stage:40});P.newWinter(w,T0);assert.equal(P.raidSum(w).dmg,9000)}); // a New Winter leaves it alone
ok('class boss: the gold is shared by fights, the prize goes to the most damage, and each is given once',()=>{
  const C={sum:1.2e7,who:{1101:[[6e6,2e6],[1,1],2],1102:[[3e6],[3],3],1103:[[1e6],[2],2]}},of=(num,own=[])=>{const s=P.fresh();s.stage=s.top=20;s.own=own;return[s,P.raidTake(s,C,num),P.raidTake(s,C,num)]};
  const[a,ta,again]=of('1101'),[b,tb]=of('1102'),[,tc]=of('1103'),[,none]=of('1104'),g=P.monsterGold(20);assert.equal(again.length,0);assert.equal(none.length,0);assert.equal(ta.length,1); // boss 2 has not fallen
  assert(ta[0].won&&!tb[0].won&&!tc[0].won);assert.equal(ta[0].prize,P.PRIZE.mammoth);assert(a.own.includes(P.PRIZE.mammoth)&&!b.own.length);
  assert(Math.abs(tb[0].gold/ta[0].gold-3)<.01&&Math.abs(tc[0].gold/ta[0].gold-2)<.01);assert.equal(ta[0].gold+tb[0].gold+tc[0].gold,g*P.RAID.pool*3);assert.equal(b.gold,tb[0].gold);
  const[,twice]=of('1101',[P.PRIZE.mammoth]);assert.equal(twice[0].prize,null);assert.equal(twice[0].gold,ta[0].gold+g*P.RAID.again);
  assert.deepEqual(P.raidChart(C).map(r=>[r.num,r.dmg,r.fights,r.place]),[['1101',8e6,2,1],['1102',3e6,3,2],['1103',1e6,2,3]]); // the whole raid
  const l=P.raidChart(C,0);assert.deepEqual(l.map(r=>[r.num,r.place]),[['1101',1],['1102',2],['1103',3]]);assert(Math.abs(l.reduce((a,r)=>a+r.part,0)-1)<1e-9);
  // this device may be ahead of the Sheet: its own new damage is added, and runs over into the next boss
  // the end of the raid: the fox for the first three of a class (equal damage, equal place), the wings for everyone in the winning class, each once
  const E={sum:2.1e7,who:{1101:[[9e6],[2],2],1102:[[5e6],[2],2],1103:[[3e6],[1],1],1104:[[3e6],[1],1],1105:[[1e6],[1],1]}},ends=(num,won,own=[])=>{const s=P.fresh();s.own=own;const a=P.raidFinish(s,E,num,won);assert.deepEqual(P.raidFinish(s,E,num,won),[]);return[a.map(d=>d.why+(d.place||'')).join(),s.own.length]};
  assert.deepEqual(['1101','1102','1103','1104','1105','1106'].map(n=>ends(n,false)[0]),['top1','top2','top3','top3','','']);assert.deepEqual(ends('1101',true),['top1,team',2]);assert.deepEqual(ends('1106',true),['team',1]);assert.deepEqual(ends('1101',true,[P.FINAL.top]),['team',2]);
  const m=P.raidClass({sum:9e6,who:{1101:[[4e6],[1],1]}},'1101',{dmg:7e6,fights:2});assert.equal(m.sum,1.2e7);assert.deepEqual(m.who['1101'],[[5e6,2e6],[2,1],2]);
  assert.deepEqual(P.raidClass({sum:5,who:{}},'1101',{dmg:0,fights:0}),{sum:5,who:{}});const same=P.raidClass(C,'1101',{dmg:8e6,fights:2});assert.equal(same.sum,C.sum);assert.deepEqual(same.who,C.who)});
ok('evolving: the steps are bought in order at a price that follows the piece, and two devices keep the higher one',()=>{
  const s=P.fresh();s.gold=1e6;assert(!P.buyEvo(s,'pet:cat',500)&&!P.buyEvo(s,'face:shades',500));
  const cost=[1,2,3].map(n=>P.evoPrice(1000,n));assert(cost[0]<cost[1]&&cost[1]<cost[2]);let g=s.gold;
  for(let i=0;i<3;i++){assert(P.buyEvo(s,'hat:crown',1000));g-=cost[i];assert.equal(s.gold,g);assert.equal(P.evoLevel(s,'hat:crown'),i+1)}assert(!P.buyEvo(s,'hat:crown',1000));assert.equal(s.gold,g);
  P.showEvo(s,'hat:crown',1);assert.equal(P.evoShown(s,'hat:crown'),1);assert.equal(P.evoCode(s,{hat:'crown',outfit:'wizard'}),'h1');assert.equal(P.evoCode(s,{hat:'cap',outfit:'wizard'}),'');
  const poor=P.fresh();poor.gold=cost[0]-1;assert(!P.buyEvo(poor,'hat:crown',1000));assert.equal(poor.gold,cost[0]-1);
  const a=P.fresh(),b=P.fresh();a.evo={'hat:crown':[2,2]};b.evo={'hat:crown':[1,1],'back:wings':[3,0]};for(const m of[P.merge(a,b),P.merge(b,a)]){assert.equal(P.evoLevel(m,'hat:crown'),2);assert.equal(P.evoLevel(m,'back:wings'),3)}
  const w=P.load({...a,stage:40});P.newWinter(w,T0);assert.equal(P.evoLevel(w,'hat:crown'),2);assert.deepEqual(P.load({evo:{'hair:pink':[3,3],'hat:x':'no',"hat:crown":[9,9]}}).evo['hair:pink'],undefined);assert.equal(P.evoCode(P.load({evo:{'hat:pet:voidcat':[3,3],'weapon:horizonblade':[2,2]}}),{pet:'voidcat',weapon:'horizonblade'}),'w2p3');const m=P.fresh();m.gold=1e12;assert(P.buyEvo(m,'pet:voidcat',9000,true));assert.equal(P.evoLevel(m,'pet:voidcat'),1);
  // a page from before 12/27 keeps only these names, and sends the rest of the save back to the Sheet
  m.gold=1e12;assert(P.buyEvo(m,'face:x',9000,true));P.showEvo(m,'pet:voidcat',0);for(const k in m.evo)assert(/^(outfit|hat|back|weapon):/.test(k),k);assert.equal(P.evoLevel(P.load(JSON.parse(JSON.stringify(m))),'face:x'),1);assert.equal(P.evoShown(m,'pet:voidcat'),0)});
ok('gold: an eighth more every stage up to 100, then less and less more, but always more',()=>{
  const G=P.monsterGold;for(let n=1;n<=100;n++)assert.equal(G(n),Math.ceil(6*Math.pow(1.125,n-1)));for(let n=1;n<600;n++)assert(G(n+1)>G(n)||n<8&&G(n+1)>=G(n));for(let n=100;n<125;n++){const a=G(n+1)/G(n),b=G(n+2)/G(n+1);assert(b<=a+1e-5);assert(a<1.125&&a>1.0499)}assert(Math.abs(G(200)/G(199)-1.05)<1e-4)});
ok('class castle: a gift leaves the purse once, never more than there is, and the steps follow the sum',()=>{
  const s=P.fresh();s.gold=1500;assert(P.give(s,1000));assert.deepEqual([s.gold,s.gift],[500,1000]);assert(!P.give(s,1000));assert(!P.give(s,-100)&&!P.give(s,0)&&!P.give(s,NaN));assert.deepEqual([s.gold,s.gift],[500,1000]);
  assert.equal(P.giftAt(0).n,0);P.GIFT.steps.forEach((x,i)=>{assert.equal(P.giftAt(x-1).n,i);assert.equal(P.giftAt(x).n,i+1);assert.equal(P.giftAt(x-1).left,1)});assert.equal(P.giftAt(1e12).n,10);assert.deepEqual(P.GIFT.steps,[1e4,5e4,15e4,4e5,2e7,2e8,1e9,5e9,2e10,5e10]) /* dearer from step 5 on 12/23, as the user asked; a dearer step can make a class's castle shrink */;
  const am=P.giftAmounts;for(const g of[0,99,5e4,999999])assert.deepEqual(am(g),[100,1e3,1e4,1e5]);assert.deepEqual(am(73e5),[1e3,1e4,1e5,1e6]);assert.deepEqual(am(1e9),[1e6,1e7,1e8,1e9]);assert.deepEqual(am(9e14),[1e7,1e8,1e9,1e10]);
  assert.equal(P.merge(P.load({gift:300}),P.load({gift:900})).gift,900);const w=P.load({gift:900,stage:40});P.newWinter(w,T0);assert.equal(w.gift,900)});
ok('a quest for word stars becomes another one when no stars are left to earn',()=>{
  const s=know(P.fresh(),words);s.quest={day:'d',list:[['quiz',1,1],['stars',2,0],['right',3,0]],chest:0};assert(P.questFix(s,words));assert(!s.quest.list.some(x=>x[0]==='stars'));assert.equal(new Set(s.quest.list.map(x=>x[0])).size,3);assert(!P.questFix(s,words));
  const t=P.fresh();t.quest={day:'d',list:[['stars',0,0]],chest:0};assert(!P.questFix(t,words))});
ok('big numbers are short and never more than there is',()=>{assert.deepEqual([0,9999,12345,98765,148855,999999,1234567,817026e6,1e15].map(P.short),['0','9999','12.3k','98.7k','148k','999k','1.2m','817b','1q'])});
ok('every monster of areas 4 to 12 and every class boss is drawn, named in both languages, and loaded by js/later.js',()=>{
  for(const f of['hero-art','monster-art','more-monsters','boss-art','bosses','fight-art','raid-stage'])Object.assign(globalThis,require('../js/'+f+'.js'));
  const later=new Function('document','addEventListener','setTimeout',fs.readFileSync(path.join(__dirname,'../js/later.js'),'utf8')+';return LATER')({readyState:'complete'},()=>{},()=>{}),text=new Function(fs.readFileSync(path.join(__dirname,'../js/i18n.js'),'utf8')+';return TEXT')(),missing=[],names=new Set();
  const look=(dir,k,list)=>{const f=dir+'/'+k;if(!later.includes(f))missing.push(f+' not loaded');if(!fs.existsSync(path.join(__dirname,'../js/'+f+'.js')))return void missing.push(f+' not drawn');require('../js/'+f+'.js');if(!list)return;
    const M=list()[k],m=M&&M.moves,name=text['mon_'+k];if(!m||!['arrive','idle','hurt','escape'].every(x=>m[x]&&m[x].length))missing.push(f+' moves');if(!name||!name[0]||!name[1])missing.push(f+' name');else if(names.has(name[0]))missing.push(f+' name twice');else names.add(name[0])};
  P.AREAS.slice(3).forEach((a,i)=>{look('area'+(i+4),'land');for(const k of a.kinds.concat(a.bosses))look('area'+(i+4),k,()=>MONSTERS)});for(const k of P.RAID.bosses)look('raid',k,()=>RAIDS);
  assert.deepEqual(missing,[]);assert.equal(names.size,140)});
ok('the class castle helps the whole class in practice: never less with a new step, never saved, and nothing for an empty hill',()=>{
  const mk=k=>P.wearCastle(P.load({level:20,stage:20,up:{atk:10,gold:5,word:4},pass:{bigstar:1}}),k),no=mk(0),bare=P.load({level:20,stage:20,up:{atk:10,gold:5,word:4},pass:{bigstar:1}}),near=(a,b)=>assert(Math.abs(a-b)<.012,a+' is not '+b);
  assert.equal(P.CASTLE_DO.length,P.GIFT.steps.length+1);assert.deepEqual(P.castleGives(0),{});assert.equal(P.attack(no),P.attack(bare));assert.equal(P.goldFor(no),P.goldFor(bare));assert.equal(P.bossLife(no),P.bossLife(bare));assert.equal(P.lucky(no),P.lucky(bare));
  for(let k=1;k<=10;k++){const a=P.castleGives(k-1),b=P.castleGives(k);assert.notDeepEqual(a,b);for(const x in a)assert(b[x]>=a[x],'step '+k+' takes '+x+' away');for(const x in b)assert(b[x]>0&&b[x]<=.15)}
  assert.deepEqual(P.castleGives(4),{gold:.06,xp:.05,atk:.03});assert.deepEqual(P.castleGives(10),{gold:.15,xp:.05,atk:.15,boss:.10,luck:.10});assert.deepEqual(P.castleGives(99),P.castleGives(10));
  const all=mk(10);near(P.attack(all)/P.attack(no),1.15);near(P.goldFor(all)/P.goldFor(no),1.15);near(P.bossLife(no)/P.bossLife(all),1.10);near(P.lucky(all)/P.lucky(no),1.10);
  const xp=k=>{const s=mk(k);for(let i=0;i<20;i++)P.answer(s,{n:401,k:'type'},true,0,T0);return s.xp+s.level*1e4};assert(xp(10)>xp(0));
  assert.equal(JSON.stringify(all),JSON.stringify(no));assert(!('castle' in JSON.parse(JSON.stringify(all)))); // the save, the Sheet and a second device never see it
  const words=require('fs').readFileSync(require('path').join(__dirname,'../js/i18n.js'),'utf8');for(const k of new Set(P.CASTLE_DO.flat().map(x=>x[0])))for(const t of['cg_','cgs_'])assert(words.includes(t+k+":["),t+k)});
console.log(n+' practice checks passed');for(const[m,g]of[[20,.8],[10,.6]]){const l=play(20,m,g);console.log(`${m} minutes a day, ${g*100}% right:`);[0,2,6,13,19].forEach(i=>console.log('  '+l[i]))}
