// node tools/boss-balance.js : 20 pretend days (the whole vacation) with bosses: how often each boss is lost to, and how long the training takes
const fs=require('fs'),path=require('path'),P=require('../js/practice-core.js'),Q=require('../js/quiz-core.js');const{PASSIVES}=require('../js/passives.js');
const W=new Function(fs.readFileSync(path.join(__dirname,'../js/words.js'),'utf8')+';return WORDS')();
// one answer about every 5 seconds (100 steps): free hits (three, more with Speed) and, if it was right, a word hit. They try a boss again after `rest` answers.
function play(days,min,good,rest,seed){const r=Q.rng(seed),s=P.fresh(),out={},log=[];let streak=0,boss=false,hp=P.monsterHp(1),life=P.maxHp(s),at=1.8e12,recent=[],sw=0,busy=0,tick=0,charge=0,wait=0,fight=0;
  const show=n=>out[n]||(out[n]={tries:0,train:0,secs:0,left:0}),next=()=>{boss=P.bossStage(s)&&!s.grind;hp=boss?P.bossHp(s.stage):P.monsterHp(s.stage);charge=fight=0;if(boss){life=P.maxHp(s);const o=show(s.stage);if(!o.tries++){o.hp=P.maxHp(s);o.word=P.wordHit(s,3)}}};
  const spend=()=>{for(;;){const l=[...['atk','spd','gold','word'].map(k=>[P.cost(s,k),()=>P.buy(s,k)]),...Object.keys(PASSIVES).map(k=>[P.passCost(s,k),()=>P.buyPass(s,k)])].sort((a,b)=>a[0]-b[0])[0];if(s.gold<l[0])return;l[1]()}};
  const hit=(d,word)=>{let k=P.bigRoll(s,r());if(!k&&tick>=busy)k=P.passRoll(s,word,word&&streak%5===0,r());hp-=d;if(k){const A=PASSIVES[k],p=A.power(s.pass[k]);busy=tick+A.len*(A.big?1:.7);if(A.big)charge-=Math.min(charge,0);if(A.kind==='heal')life=Math.min(P.maxHp(s),life+P.maxHp(s)*p);else if(A.kind==='gold')s.gold+=Math.ceil(P.monsterGold(s.stage)*p);else hp-=(A.big?P.wordHit(s,streak):d)*p}
    if(hp<=0&&!(boss&&!s.fed)){if(boss){show(s.stage).secs=fight*5;show(s.stage).left=life/P.maxHp(s)}P.won(s,boss?'king':'fox',boss);next()}};
  const struck=()=>{charge=0;life-=P.hitBy(s,boss);if(life<=0){P.knocked(s,boss);life=P.maxHp(s);if(boss)wait=rest;next()}};
  for(let d=0;d<days;d++){for(let q=0;q<min*12;q++){at+=5000;fight++;if(s.grind){show(s.stage+1).train++;if(--wait<=0){P.retry(s);next()}}
      const id=P.pick(s,W,recent,r);recent=recent.concat(id).slice(-10);const ok=r()<good;streak=ok?streak+1:0;P.answer(s,{n:id,k:'je'},ok,streak,at);
      for(sw+=84/P.swing(s);sw>=1;sw--){tick+=P.swing(s);hit(P.plainHit(s),false)}tick+=16;if(boss&&(charge+=100)>=P.BOSS_WAIT)struck();
      if(ok){hit(P.wordHit(s,streak),true);life=Math.min(P.maxHp(s),life+P.maxHp(s)*.04)}else struck();spend()}
    at+=86400e3-min*60e3;log.push(s.stage)}
  return{log,out}}
for(const[m,g]of[[20,.9],[20,.8],[10,.6]]){const L=[1,2,3,4,5,6].map(i=>play(20,m,g,40,'b'+i));console.log(`\n${m} minutes a day, ${g*100}% right: stage`,[0,2,6,13,19].map(d=>`day ${d+1}: ${Math.round(L.reduce((a,l)=>a+l.log[d],0)/L.length)}`).join(', '));
  for(let b=10;b<=100;b+=10){const o=L.map(l=>l.out[b]).filter(x=>x&&x.secs);if(o.length)console.log(`  boss ${b}: ${o.length} of ${L.length} beat it, tries ${o.map(x=>x.tries).join(' ')}, trained ${Math.round(o.reduce((a,x)=>a+x.train,0)/o.length/12)} min, first came with health ${Math.round(o.reduce((a,x)=>a+x.hp,0)/o.length)} and word hit ${Math.round(o.reduce((a,x)=>a+x.word,0)/o.length)} (boss ${P.bossHp(b)}, hit ${P.BOSS_SHARE*100}% of health), winning fight ${Math.round(o.reduce((a,x)=>a+x.secs,0)/o.length)} s, health left ${Math.round(o.reduce((a,x)=>a+x.left,0)/o.length*100)}%`)}}
