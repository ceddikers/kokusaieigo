// node tools/dps.js SAVE.json [accuracy] [seconds per answer] : how much damage a character does each second, where it comes from, and which boss
// is likely to stop them. SAVE.json: the character's cell in the Save column of the Sheet's Progress tab, or the parts you know, for example
// {"level":31,"stage":64,"up":{"atk":40,"spd":20,"word":25},"pass":{"echo":10,"flash":3},"winter":{"perk":{"atk":2}}}. Default: 80% right, 6 seconds.
// It plays the rules of js/practice-core.js with the timings of js/practice.js, 20 steps a second, many times over. tools/dps-check.js compares it with the real fight.
const fs=require('fs'),path=require('path'),R=require('../js/practice-core.js'),JS=f=>fs.readFileSync(path.join(__dirname,'../js',f),'utf8');
require('../js/passives.js');const PASS=globalThis.PASSIVES;
const lenOf=k=>+((JS('fight-art.js')+JS('skills-more.js')).match(new RegExp('(?:\\n    |S\\.)'+k+'[:=]\\{len:(\\d+)'))||[])[1],LEN=Object.fromEntries(['word','frost','cocoa','bell','blizzard'].map(k=>[k,lenOf(k)])),LAND={word:10,frost:20,attack:5};
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// crew: how many of the class fight at the same time (raidCrew). raid: a class boss fight instead ('calm' or 'rage', below half its health; 'none' = it never attacks): RAID.secs seconds with its attacks (js/raid.js)
// one run. seq: the answers of a real fight, [step, right?], instead of chance (tools/dps-check.js). boss: a stage number to fight its boss to the end; otherwise a target that never falls, for `secs` seconds
function run(save,{acc=.8,every=6,secs=600,boss=0,skills=true,seed=1,start=0,seq,raid,crew=1,pet,castle=0}={}){
  const r=rng(seed),s=R.wearCastle(R.wearPet(R.load(JSON.parse(JSON.stringify(save))),pet),raid?0:castle);let rights=0,petHit=null,starred=false,shell=false,missed=false;const W=(q)=>raid?R.raidWord(s,q):R.wordHit(s,q),soft=k=>raid?R.raidSkill(s,k):1;if(boss)s.stage=boss;const by={answers:0,'free hits':0,skills:0,passives:0,'big moves':0,pet:0},add=(k,d)=>{by[k]+=d;hp-=d};
  let hp=boss?R.bossLife(s):Infinity,life=R.maxHp(s),free=0,auto=0,busy=0,streak=start,queue=[],due=[],charge=0,owed=0,next=every*20,fifth=false;const RD=R.RAID,pow=raid?R.raidPower(s)*R.raidCrew(crew):1,end=raid?RD.secs*20:boss?20*900:secs*20;let nextHit=RD.every*.7,nthHit=0,ice=false,mute=0,down=0,fort=0,downs=0;
  const hit=(d,word,k0)=>{d*=pow;add(k0,d);const hush=k0==='skills'||t<mute;let k=hush?null:R.bigRoll(s,r());if(!k&&!hush&&(t>=busy||word&&fifth&&s.pass.fire))k=R.passRoll(s,word,word&&fifth,r());if(word&&petHit){const[k1,v]=petHit;petHit=null;add('pet',Math.round(R.wordHit(s,streak)*pow*v));if(k1==='star'){free=t+PASS.star.len;auto=free+8;next+=PASS.star.len;charge-=PASS.star.len}return}if(word)fifth=false;if(!k)return;const A=PASS[k],v=raid&&A.big?R.raidBig(A.power(s.pass[k])):A.power(s.pass[k]);busy=t+A.len*(A.big?1:.7);
    if(A.big){free=t+A.len;auto=free+8;next+=A.len;charge-=A.len}
    if(A.kind==='heal')life=Math.min(R.maxHp(s),life+R.maxHp(s)*v);else if(A.kind!=='gold')add(A.big?'big moves':'passives',Math.round((A.big?W(streak)*pow:d)*v))};
  let t=0,nth=0,rest=0;for(;t<end&&hp>0&&life>0;t++){
    for(let i=0;i<due.length;i++)if(due[i][0]<=t){const[x]=due.splice(i--,1);x[1]()}
    if(seq?seq.length>nth&&t>=seq[nth][0]:t>=next){next=t+every*20;if(seq?seq[nth++][1]:r()<acc){streak++;s.guard=1;for(const k of R.bigOwned?R.bigOwned(s):Object.keys(PASS).filter(k=>PASS[k].big&&s.pass[k]))s.heat[k]=(s.heat[k]||0)+1;for(const k in R.SKILLS)if(s.level>=R.skillAt(s,k))s.charge[k]=Math.min(R.skillNeed(s,k),s.charge[k]+1);fifth=streak%5===0;life=Math.min(R.maxHp(s),life+R.maxHp(s)*(raid?RD.heal*(R.petHas(s,'heal')||1):R.healOf(s)));
        if(raid&&t<down){down-=RD.up;continue}if(ice){ice=false;continue}const x=R.critical(s,R.petHas(s,'crit')?r():1),d=W(streak)*(raid?R.even(x):x),bolt=R.petHas(s,'bolt');if(bolt&&++rights%bolt===0)petHit=['thunder',raid?R.RAID_BOLT:R.BOLT];if((boss||raid)&&!starred&&R.petHas(s,'star')){starred=true;petHit=['star',raid?R.RAID_STAR:R.STAR]}const w=queue.find(q=>q[0]==='word');w?w[1]+=d:queue.push(['word',d]);if(skills&&t>=mute)for(const k of['frost','blizzard','cocoa',...raid?['fort']:[]])if(s.level>=R.skillAt(s,k)&&s.charge[k]>=R.skillNeed(s,k)&&(k!=='cocoa'||life<R.maxHp(s)*.5)&&(k!=='fort'||!fort)){s.charge[k]=0;if(k==='fort')fort=R.FORT;else queue.push([k,k==='frost'?W(streak)*6*soft(k):k==='blizzard'?W(streak)*9*soft(k):0])}}
      else{streak=0;if(!raid)owed=missed=1;next+=60;rest=t+60}} // a miss: the answer is read for about 3 seconds
    if(boss&&t>=rest&&++charge>=R.BOSS_WAIT)owed=1;
    if(raid){if(down&&t>=down){down=0;life=R.maxHp(s)}if(raid!=='none'&&t>=rest&&!down&&--nextHit<=0){nextHit=raid==='rage'?RD.rage:RD.every;const k=R.raidAttack(nthHit++);if(k==='slam'){if(!shell&&R.petHas(s,'shell'))shell=true;else if(fort)fort--;else{life-=R.raidSlam(s);free=t+14;auto=free+6;if(life<=0){downs++;down=t+RD.down;life=1;ice=false;queue=[]}}}else if(k==='ice')ice=true;else mute=t+RD.mute}if(ice||down)continue}
    if(t>=free){if(owed){owed=0;charge=0;free=t+28;auto=free+6;const m=missed;missed=0;if(boss&&!shell&&R.petHas(s,'shell'))shell=true;else life-=R.hitBy(s,!!boss,m)}
      else if(queue.length){const[k,d]=queue.shift();free=t+LEN[k];auto=free+8;if(k==='cocoa')life=Math.min(R.maxHp(s),life+R.maxHp(s)*.5);else due.push([t+(LAND[k]||40),()=>hit(d,k==='word',k==='word'?'answers':'skills')])}
      else if(t>=auto&&!(boss&&t<rest)){free=t+Math.min(20,R.swing(s));auto=t+R.swing(s);due.push([t+5,()=>hit(R.plainHit(s),false,'free hits')])}}
    if(!boss&&life<=0)life=R.maxHp(s)}
  return{by,secs:t/20,dps:Object.values(by).reduce((a,b)=>a+b,0)/(t/20),won:hp<=0,downs}}
function report(save,acc,every){
  const N=12,L=Array.from({length:N},(_,i)=>run(save,{acc,every,seed:i*77+5})),mean=f=>L.reduce((a,x)=>a+f(x),0)/N,dps=mean(x=>x.dps),s=R.load(JSON.parse(JSON.stringify(save))),out=[];
  const f=x=>R.short(Math.round(x));out.push(`${f(dps)} damage a second (${acc*100}% right, an answer every ${every} s; single runs of 10 minutes: ${f(Math.min(...L.map(x=>x.dps)))} to ${f(Math.max(...L.map(x=>x.dps)))})`);
  out.push('  attack '+f(R.attack?R.attack(s):R.plainHit(s))+', a right answer '+f(R.wordHit(s,0))+' to '+f(R.wordHit(s,20))+' with a streak, free hit every '+(R.swing(s)/20).toFixed(1)+' s');
  for(const k of Object.keys(L[0].by)){const v=mean(x=>x.by[k]/x.secs);if(v)out.push(`  ${k.padEnd(10)}${String(Math.round(100*v/dps)).padStart(3)}%  ${f(v)}`)}
  out.push(`  stage ${s.stage}: a monster has ${f(R.monsterHp(s.stage))} health, about ${(R.monsterHp(s.stage)/dps).toFixed(1)} s each`);
  for(let b=Math.max(10,Math.ceil(s.stage/10)*10-10),n=0;n<7;b+=10,n++){const W=Array.from({length:20},(_,i)=>run(save,{acc,every,boss:b,seed:i*31+b,start:3})),w=W.filter(x=>x.won);out.push(`  boss ${b}: beaten ${w.length*5}% of tries${w.length?', in about '+Math.round(w.reduce((a,x)=>a+x.secs,0)/w.length)+' s':''}`);if(!w.length)break}
  return out.join('\n')}
module.exports={run,report,LEN};
if(require.main===module){const[,,file,acc=.8,every=6]=process.argv;if(!file){console.log('node tools/dps.js SAVE.json [accuracy, e.g. 0.8] [seconds per answer]');process.exit(1)}
  let t=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').trim();if(t[0]==='"')t=t.slice(1,-1).replace(/""/g,'"');console.log(report(JSON.parse(t),+acc,+every))}
