'use strict';
// Practice mode's rules, with no page code, so tools/test-practice.js can check them.
const PracticeCore=(()=>{
  const PER_STAGE=5,MAX_STARS=3,TIME={pick:15,type:20};
  const SKILLS={frost:{level:3,need:6},cocoa:{level:5,need:8},bell:{level:8,need:12},blizzard:{level:12,need:10},fort:{level:16,need:10}}; // unlock level, right answers to charge
  const fresh=()=>({gold:0,xp:0,level:1,stage:1,kills:0,best:0,right:0,asked:0,double:0,up:{atk:0,spd:0,gold:0,word:0},charge:{frost:0,cocoa:0,bell:0,blizzard:0,fort:0},words:{},beat:{},again:[],told:[],fed:false,pass:{},heat:{},grind:false,help:{},guard:0,seen:[],at:0,sq:{},paid:[],own:[],spent:0,quest:{},pday:{d:'',n:0},pdays:0}); /* pdays: practice days, a day with DAY_RIGHT right answers (second-years earn the quiz gear with these) */ // words[n]: [stars, when, times missed]; seen: the last 50 words asked, newest last
  // old or damaged saves fall back to a fresh value for anything missing
  function load(s){const f=fresh();if(!s||typeof s!=='object')return f;for(const k of Object.keys(f))if(s[k]!=null&&typeof s[k]===typeof f[k])f[k]=Array.isArray(f[k])?(Array.isArray(s[k])?s[k]:f[k]):typeof f[k]==='object'?{...f[k],...s[k]}:s[k];
    if('hp'in f.up){for(let i=0;i<(f.up.hp|0);i++)f.gold+=Math.round(18*Math.pow(1.24,i));delete f.up.hp} // the Health upgrade became Attack speed: its gold comes back
    return f}
  // two devices, one student: the one with more questions answered leads; for every word the most stars and right answers count
  function merge(a,b){
    a=load(a);b=load(b);const[lead,other]=(b.asked||0)>(a.asked||0)||(b.asked||0)===(a.asked||0)&&(b.at||0)>(a.at||0)?[b,a]:[a,b],out=load(JSON.parse(JSON.stringify(lead)));
    for(const[n,w]of Object.entries(other.words)){const v=Array.isArray(out.words[n])?out.words[n]:[0,0];if(!Array.isArray(w)||!(w[0]>=0&&w[1]>=0))continue;const most=i=>Math.max(w[i]||0,v[i]||0),miss=most(2),right=most(3);out.words[n]=right?[most(0),most(1),miss,right]:miss?[most(0),most(1),miss]:[most(0),most(1)]}
    out.seen=[...other.seen.filter(n=>!out.seen.includes(n)),...out.seen].slice(-50);
    for(const k in other.beat)out.beat[k]=Math.max(out.beat[k]||0,other.beat[k]||0);
    if((other.sq.at||0)>(out.sq.at||0))out.sq=other.sq; // the village square: the newer nickname and room
    out.told=[...new Set([...out.told,...other.told])];out.paid=[...new Set([...out.paid,...other.paid])].slice(-30);out.own=[...new Set([...out.own,...other.own])];if(other.spent>out.spent){out.gold=Math.max(0,out.gold-(other.spent-out.spent));out.spent=other.spent} /* gold spent in a shop on the other device stays spent */out.best=Math.max(out.best,other.best);return out;
  }
  const monsterHp=n=>Math.round(90*Math.pow(1.16,n-1)); // a few right answers each (tools/test-practice.js)
  const monsterGold=n=>Math.ceil(6*Math.pow(1.125,n-1));
  const monsterHit=n=>Math.round(20*Math.pow(1.055,n-1));
  // every 10th stage is one boss. It strikes on a timer, and sooner after a wrong answer.
  const BOSS_EVERY=10,BOSS_WAIT=220,bossStage=s=>s.stage%BOSS_EVERY===0;
  // areas of 50 stages, in this order, then round again with stronger monsters. Each has 6 monsters and 5 bosses.
  const AREA_LEN=50,AREAS=[
    {kinds:['snowball','fox','penguin','kotatsu','lantern','pine'],bosses:['king','yeti','nut','owl','dragon']},
    {kinds:['mochi','daruma','koma','kite','monkey','kadomatsu'],bosses:['rabbit','bell','shishi','tengu','phoenix']},
    {kinds:['clione','crab','seal','fugu','squid','puffin'],bosses:['walrus','octopus','bear','narwhal','whale']}];
  // which area a stage is in (1, 2...), counting only the areas whose monsters are all there
  const areaOf=(stage,have=()=>true)=>{const ok=AREAS.map((a,i)=>i+1).filter(i=>i===1||[...AREAS[i-1].kinds,...AREAS[i-1].bosses].every(have));return ok[Math.floor((stage-1)/AREA_LEN)%ok.length]};
  // who comes out at this stage: the area's boss every 10th stage, otherwise one of its six (the first three only, until its first boss)
  function foe(stage,kills,t,have){const A=AREAS[areaOf(stage,have)-1],at=(stage-1)%AREA_LEN+1;
    if(stage%BOSS_EVERY===0)return A.bosses[(at/BOSS_EVERY-1)%A.bosses.length];return A.kinds[(stage*3+kills*2+t)%(at>BOSS_EVERY?A.kinds.length:3)]} // wait: steps between its attacks, 20 a second
  const bossHp=n=>Math.round(monsterHp(n)*(7+n/10)) /* a boss has the health of 8 of its stage's monsters at stage 10, 12 at 50, 16 at 90 */,bossHit=n=>Math.round(21*Math.pow(1.083,n)),bossGold=10; // fitted with tools/boss-balance.js
  const attack=s=>Math.round((5+(s.level-1)*.8)*Math.pow(1.14,s.up.atk)*10)/10;
  const maxHp=s=>100+(s.level-1)*3;
  // a monster's hit takes a share of your health, so health needs no upgrade; a boss hits harder
  const MON_SHARE=.08,BOSS_SHARE=.2,hitBy=(s,boss)=>Math.round(maxHp(s)*(boss?BOSS_SHARE:MON_SHARE));
  // attack speed: steps (1/20 s) between free hits, from 28 down to 10 at the top level
  const SPD_MAX=20,swing=s=>Math.round(28-.9*Math.min(s.up.spd||0,SPD_MAX));
  const goldFor=s=>Math.ceil(monsterGold(s.stage)*(1+.15*s.up.gold)*(s.double>0?2:1));
  const PRICE={atk:[20,1.34],spd:[30,1.4],gold:[30,1.42],word:[40,1.4]}; // each upgrade: first price, and how much more each level costs
  const cost=(s,k)=>k==='spd'&&s.up.spd>=SPD_MAX?Infinity:Math.round(PRICE[k][0]*Math.pow(PRICE[k][1],s.up[k]||0));
  const mult=streak=>1+Math.min(streak,20)*.1;
  const need=level=>4+level*2;
  // a right answer hits for answerX times the attack (x2, and more with the Answer upgrade), times the streak bonus.
  // So a monster takes a few right answers, never just one. The skills are worth several answers.
  const answerX=s=>2+.25*(s.up.word||0);
  const wordHit=(s,streak)=>Math.round(attack(s)*answerX(s)*mult(streak)),plainHit=s=>Math.max(1,Math.round(attack(s))),frostHit=(s,streak)=>wordHit(s,streak)*6,blizzardHit=(s,streak)=>wordHit(s,streak)*9,FORT=3;
  function buy(s,k){const c=cost(s,k);if(s.gold<c)return false;s.gold-=c;s.up[k]++;questAdd(s,'buy');return true}

  // ---- passives (js/passives.js): bought with gold, they go off by themselves. Levels have no end.
  const BOOST=2.5; // a right answer is this many times as likely to set one off as an ordinary hit
  const passCost=(s,k)=>Math.round(PS[k].price*Math.pow(PS[k].grow,s.pass[k]||0));
  function buyPass(s,k){const c=passCost(s,k);if(!(s.gold>=c))return false;s.gold-=c;s.pass[k]=(s.pass[k]||0)+1;questAdd(s,'buy');return true}
  // a big move has a small chance on every hit. Each right answer raises it (s.heat counts them) until the move goes off, then it starts again.
  const bigOwned=s=>Object.keys(PS).filter(k=>PS[k].big&&s.pass[k]),bigChance=(s,k)=>PS[k].base+PS[k].step*(s.heat[k]||0),bigTotal=s=>bigOwned(s).reduce((a,k)=>a+bigChance(s,k),0);
  function bigRoll(s,r){for(const k of bigOwned(s)){r-=bigChance(s,k);if(r<0){s.heat[k]=0;return k}}return null}
  // what one hit sets off, or null. word = a right answer, fifth = the 5th in a row (the fireworks), r = random 0-1
  function passRoll(s,word,fifth,r){if(fifth&&s.pass.fire)return'fire';for(const k in PS){const l=s.pass[k];if(!l||!PS[k].chance)continue;r-=PS[k].chance(l)*(word?BOOST:1);if(r<0)return k}return null}

  // ---- helpers: bought with gold, they work by themselves. n(level) is what each one gives
  const HELP={time:{price:100,grow:1.6,max:10,n:l=>l},ice:{price:300,grow:2,max:5,n:l=>9-l},save:{price:500,grow:2,max:5,n:l=>23-l*3}};
  const helpCost=(s,k)=>Math.round(HELP[k].price*Math.pow(HELP[k].grow,s.help[k]||0)),helpFull=(s,k)=>(s.help[k]||0)>=HELP[k].max;
  function buyHelp(s,k){const c=helpCost(s,k);if(helpFull(s,k)||!(s.gold>=c))return false;s.gold-=c;s.help[k]=(s.help[k]||0)+1;if(k==='save')s.guard=99;return true} // a new one is ready at once
  const seconds=(s,q)=>q.time+(s.help.time?HELP.time.n(s.help.time):0);
  const frozen=s=>!!s.help.ice&&(s.asked+1)%HELP.ice.n(s.help.ice)===0; // every 8th question, then every 7th...
  const guarded=s=>!!s.help.save&&s.guard>=HELP.save.n(s.help.save);
  function useGuard(s){if(!guarded(s))return false;s.guard=0;return true}

  // a word's stars come from its right answers: 2 for the 1st star, 4 for the 2nd, 6 for the 3rd (mastered). Stars are never lost;
  // a wrong answer only counts as a miss and brings the word back soon. words[n]: [stars, when the last star came, misses, right answers]
  const STAR_AT=[0,2,4,6];
  const stars=(s,n)=>(s.words[n]||[0])[0],mastered=s=>Object.values(s.words).filter(w=>w[0]>=MAX_STARS).length;
  const rights=(s,n)=>{const w=s.words[n];return w?Math.max(w[3]||0,STAR_AT[w[0]]||0):0}; /* stars from before counting: as many right answers as they need */
  function learn(s,n,ok,at){
    const w=s.words[n]||(s.words[n]=[0,0]);s.seen=s.seen.filter(x=>x!==n).concat([n]).slice(-50);
    if(ok){const c=rights(s,n)+1;w[2]=w[2]||0;w[3]=c;const st=STAR_AT.filter(x=>x&&c>=x).length;if(st>w[0]){w[0]=st;w[1]=at}s.again=s.again.filter(a=>a[0]!==n)}
    else{w[2]=(w[2]||0)+1;s.again=s.again.filter(a=>a[0]!==n).concat([[n,s.asked||0]]).slice(-30)}
  }
  // what one answer changes; returns what to celebrate
  /* a practice day: DAY_RIGHT right answers on one day (the day the quests belong to, set by the page) */
  const DAY_RIGHT=15;
  function practiceDay(s){const d=s.quest&&s.quest.day;if(!d)return;if(!s.pday||s.pday.d!==d)s.pday={d,n:0};if(++s.pday.n===DAY_RIGHT)s.pdays=(s.pdays||0)+1}
  function answer(s,q,ok,streak,at){
    const out={levels:0,skills:[]},had=stars(s,q.n);learn(s,q.n,ok,at);s.asked=(s.asked||0)+1;
    questAdd(s,'answer');if(stars(s,q.n)>had)questAdd(s,'stars');questAdd(s,'streak',streak,true);
    if(!ok)return out;questAdd(s,'right');practiceDay(s);
    s.right++;s.guard=Math.min(99,s.guard+1);for(const k of bigOwned(s))s.heat[k]=(s.heat[k]||0)+1;s.fed=true;s.best=Math.max(s.best,streak);s.xp+=q.k==='type'?2:1;
    for(const k in SKILLS)if(s.level>=SKILLS[k].level)s.charge[k]=Math.min(SKILLS[k].need,s.charge[k]+1);
    while(s.xp>=need(s.level)){s.xp-=need(s.level);s.level++;out.levels++;for(const k in SKILLS)if(SKILLS[k].level===s.level){out.skills.push(k);s.charge[k]=SKILLS[k].need}}
    return out;
  }
  const ready=(s,k)=>s.level>=SKILLS[k].level&&s.charge[k]>=SKILLS[k].need;
  // a monster ran off: gold, and the next stage after every 5, as long as a word was answered right in this one
  // keep: the share of the gold kept (an easier clock in the settings pays a little less; the game does not say so)
  const CLOCK_PAY={on:1,slow:.85,off:.7};
  function won(s,kind,boss,keep=1){
    const g=Math.max(1,Math.round(goldFor(s)*(boss?bossGold:1)*keep));s.gold+=g;if(s.double>0)s.double--;questAdd(s,'monsters');s.beat[kind]=(s.beat[kind]||0)+1;let up=false;
    if(s.grind)return{gold:g,up}; // training: the stage stays until the student asks for the boss
    s.kills=Math.min(s.kills+1,PER_STAGE);if((boss||s.kills>=PER_STAGE)&&s.fed){s.kills=0;s.fed=false;s.stage++;up=true}return{gold:g,up};
  }
  // out of health. A boss sends the student to the stage before it, to train there until they press the button (retry).
  // Training never sends them further back, and nobody is sent back onto a boss they have beaten.
  const knocked=(s,boss)=>{s.kills=0;s.fed=false;if(boss){s.stage--;s.grind=true}else if(!s.grind&&(s.stage-1)%BOSS_EVERY)s.stage=Math.max(1,s.stage-1)};
  function retry(s){if(!s.grind)return false;s.grind=false;s.kills=0;s.fed=false;s.stage++;return true}

  // on a quiz day practice waits for that day's quiz

  // ---- the daily quiz pays into practice, once per quiz day. Gold is counted in monsters' worth at the student's stage,
  // so it is worth the same at stage 5 and stage 80: one monster for each right answer, more for a high score (which also
  // doubles the gold of the next monsters), and days in a row multiply it all (x1.25 for 2 days, up to x2 from 5 days).
  const QUIZ_PAY={right:1,high:4,perfect:5,highAt:12,double:10,perfectDouble:20,step:.25,most:2};
  function quizPay(score,total,streak){const high=score>=QUIZ_PAY.highAt,perfect=score>=total,times=Math.min(QUIZ_PAY.most,1+QUIZ_PAY.step*Math.max(0,streak-1)),
    bonus=(high?QUIZ_PAY.high:0)+(perfect?QUIZ_PAY.perfect:0),worth=score*QUIZ_PAY.right+bonus;
    return{worth,right:score,bonus,times,high,perfect,double:perfect?QUIZ_PAY.perfectDouble:high?QUIZ_PAY.double:0,streak}}
  function quizReward(s,date,score,total,streak){if(s.paid.includes(date))return null;const r=quizPay(score,total,streak),g=monsterGold(s.stage);
    r.each=Math.round(g*r.times);r.extra=Math.round(g*r.bonus*r.times);r.gold=r.each*r.right+r.extra;
    s.gold+=r.gold;s.double=Math.max(s.double,r.double);s.paid=s.paid.concat([date]).slice(-30);return r}

  // ---- the shop: clothes for gold. Every price is locked: the same for everyone, at every stage, rounded to two figures.
  // size (10 to 500, in js/unlocks.js and js/home.js) says how big a treat it is: 10 -> 60 gold, 50 -> 1,100, 100 -> 3,800, 500 -> 69,000.
  // Even 5 minutes a day reaches the dearest by the end of the vacation. Pieces are kept as part:key.
  const shopPrice=size=>{const g=60*Math.pow(size/10,1.8);if(g<100)return Math.max(5,Math.round(g/5)*5);const u=Math.pow(10,Math.floor(Math.log10(g))-1);return Math.round(g/u)*u};
  function buyWear(s,id,size){const c=shopPrice(size);if(s.own.includes(id)||s.gold<c)return 0;s.gold-=c;s.spent+=c;s.own.push(id);return c}

  // ---- questions
  const pieces=w=>w.s.flatMap(([,m])=>m.replace(/（[^）]*）|\([^)]*\)/g,'').split(/[、，・；;\/]/)).map(x=>x.replace(/[～~\s]/g,'').replace(/^[をにがのとで]+/,'')).filter(Boolean);
  function clash(a,b){const A=pieces(a),B=pieces(b);return A.some(x=>B.some(y=>x===y||x.length>1&&y.includes(x)||y.length>1&&x.includes(y)))}
  const meaning=w=>{const l=w.s.map(x=>x[1]).filter((m,i,a)=>a.indexOf(m)===i);return l.slice(0,2).join(' / ')};
  // a short meaning for a button: the first sense, no notes in brackets, at most two ways to say it
  const bare=m=>{for(let o;o!==m;){o=m;m=m.replace(/[（(][^（）()]*[）)]/g,'')}return m};
  const brief=w=>{const l=bare((w.s.find(x=>!/^は/.test(bare(x[1])))||w.s[0])[1]).split(/[、，；;]/).map(x=>x.trim().replace(/^([をにがとへ])(?=.{2})/,'～$1')).filter(x=>x.replace(/[～~\s]/g,''));if(!l.length||/[（）()]/.test(l[0]))return meaning(w);return l[1]&&(l[0]+l[1]).length<=11?l[0]+'、'+l[1]:l[0]};
  // three wrong answers: the ones picked by hand for its sentence first, never one that could also be right
  function wrong(w,words,sentence,r){
    const by=new Map(words.map(x=>[x.n,x])),pos=w.s[0][0],out=[],ok=x=>x&&x.n!==w.n&&!out.includes(x)&&!clash(w,x)&&!out.some(o=>clash(o,x));
    for(const n of sentence?sentence.x:[])if(ok(by.get(n)))out.push(by.get(n));
    for(let i=0;out.length<3&&i<4000;i++){const x=words[Math.floor(r()*words.length)];if(ok(x)&&(i>2000||x.s[0][0]===pos))out.push(x)}
    return out;
  }
  function pick(s,words,recent,r){
    const asked=s.asked||0,free=n=>!recent.includes(n);
    const here=new Set(words.map(w=>w.n)),due=s.again.find(([n,when])=>asked-when>=4&&free(n)&&here.has(n)); // only the words being practised
    if(due)return due[0]; // a missed word comes back soon
    const weak=Object.keys(s.words).map(Number).filter(n=>free(n)&&here.has(n)&&s.words[n][0]<MAX_STARS),fresh=words.filter(w=>!s.words[w.n]&&free(w.n));
    if(weak.length&&(!fresh.length||r()<Math.min(.6,weak.length/40)))return weak[Math.floor(r()*weak.length)];
    const list=fresh.length?fresh:words.filter(w=>free(w.n));return list[Math.floor(r()*list.length)].n;
  }
  function question(s,n,words,sentences,r){
    const w=words.find(x=>x.n===n),se=sentences.find(x=>x.n===n),st=stars(s,n),roll=r();
    const k=st===0?(roll<.55?'ej':'je'):st===1?(roll<.4?'blank':roll<.7?'je':'type'):roll<.45?'type':'blank',real=k==='blank'&&!se?'je':k;
    const q={n,k:real,time:real==='type'?TIME.type:TIME.pick};
    if(real==='blank')q.c=QC.shuffle([n,...se.x],r);else if(real!=='type')q.c=QC.shuffle([n,...wrong(w,words,se,r).map(x=>x.n)],r);
    return q;
  }
  const PS=typeof PASSIVES!=='undefined'?PASSIVES:require('./passives.js').PASSIVES;
  const QC=typeof QuizCore!=='undefined'?QuizCore:require('./quiz-core.js');
  // ---- daily quests: 3 a day, different for each student, picked from the date and their number. Each pays gold when it is done,
  // and all 3 done opens a chest. On a quiz day a first-year's first quest is always the quiz. Paid in monsters' worth at their stage.
  const QUESTS={quiz:{goal:1,pay:5},answer:{goal:40,pay:8},right:{goal:25,pay:8},streak:{goal:7,pay:8},monsters:{goal:15,pay:8},stars:{goal:6,pay:8},skill:{goal:2,pay:8,level:3},buy:{goal:2,pay:8}},CHEST=20;
  function questDay(s,date,num,quizDay){ // makes the day's quests if they are not made yet; returns them
    if(s.quest&&s.quest.day===date&&Array.isArray(s.quest.list))return s.quest;
    let h=2166136261;for(const c of 'quest|'+num+'|'+date)h=Math.imul(h^c.charCodeAt(0),16777619);const r=()=>((h=Math.imul(h^h>>>15,2246822519)^Math.imul(h^h>>>13,3266489917))>>>0)/4294967296;
    const pool=Object.keys(QUESTS).filter(k=>k!=='quiz'&&!(QUESTS[k].level>s.level)),list=quizDay?['quiz']:[];
    while(list.length<3){const k=pool.splice(Math.floor(r()*pool.length),1)[0];list.push(k)}
    s.quest={day:date,list:list.map(k=>[k,0,0]),chest:0};return s.quest;
  }
  // progress on today's quests (best: the number is a best-so-far, like a streak). Pays what is finished; tells the page through onQuest
  function questAdd(s,k,n=1,best){
    const Q=s.quest;if(!Q||!Array.isArray(Q.list))return;
    for(const it of Q.list){if(it[0]!==k||it[2])continue;const g=QUESTS[k].goal;it[1]=Math.min(g,best?Math.max(it[1],n):it[1]+n);
      if(it[1]>=g){it[2]=1;const gold=Math.round(monsterGold(s.stage)*QUESTS[k].pay);s.gold+=gold;if(api.onQuest)api.onQuest(k,gold)}}
    if(!Q.chest&&Q.list.every(it=>it[2])){Q.chest=1;const gold=Math.round(monsterGold(s.stage)*CHEST);s.gold+=gold;if(api.onQuest)api.onQuest('chest',gold)}
  }
  const questPay=(s,k)=>Math.round(monsterGold(s.stage)*(k==='chest'?CHEST:QUESTS[k].pay));
  const api={DAY_RIGHT,QUESTS,CHEST,questDay,questAdd,questPay,PRICE,hitBy,MON_SHARE,BOSS_SHARE,SPD_MAX,swing,CLOCK_PAY,QUIZ_PAY,quizPay,quizReward,shopPrice,buyWear,AREA_LEN,AREAS,areaOf,foe,merge,HELP,helpCost,helpFull,buyHelp,seconds,frozen,guarded,useGuard,BOSS_EVERY,BOSS_WAIT,bossStage,bossHp,bossHit,bossGold,retry,BOOST,passCost,buyPass,bigOwned,bigChance,bigTotal,bigRoll,passRoll,PER_STAGE,SKILLS,TIME,fresh,load,monsterHp,monsterGold,monsterHit,attack,maxHp,goldFor,cost,mult,need,answerX,wordHit,plainHit,frostHit,blizzardHit,FORT,buy,STAR_AT,stars,rights,mastered,learn,answer,ready,won,knocked,clash,meaning,brief,wrong,pick,question};return api;
})();
if(typeof module!=='undefined')module.exports=PracticeCore;
