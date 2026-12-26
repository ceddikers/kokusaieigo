'use strict';
// Practice mode's rules, with no page code, so tools/test-practice.js can check them.
const PracticeCore=(()=>{
  const PER_STAGE=5,MAX_STARS=3,TIME={pick:15,type:20};
  const SKILLS={frost:{level:3,need:6},cocoa:{level:5,need:8},bell:{level:8,need:12},blizzard:{level:12,need:10},fort:{level:16,need:10}}; // unlock level, right answers to charge
  const fresh=()=>({gold:0,xp:0,level:1,stage:1,kills:0,best:0,right:0,asked:0,double:0,up:{atk:0,spd:0,gold:0,word:0},charge:{frost:0,cocoa:0,bell:0,blizzard:0,fort:0},words:{},beat:{},again:[],told:[],fed:false,pass:{},heat:{},grind:false,help:{},guard:0,seen:[],at:0,sq:{},paid:[],own:[],spent:0,evo:{},gift:0,quest:{},pday:{d:'',n:0},pdays:0,old:0,top:1,winter:{n:0,ice:0,made:0,perk:{},got:{}},boss:{log:{},got:{}},visit:''}); /* visit: the last day a visiting boss came. old: 1 = older words are switched on; top: the highest stage ever; winter, boss (the class boss): see below. */ /* pdays: practice days, a day with DAY_RIGHT right answers (second-years earn the quiz gear with these) */ // words[n]: [stars, when, times missed, right answers, golden checks passed, the day of the next check]; seen: the last 50 words asked, newest last
  // old or damaged saves fall back to a fresh value for anything missing
  function load(s){const f=fresh();if(!s||typeof s!=='object')return f;for(const k of Object.keys(f))if(s[k]!=null&&typeof s[k]===typeof f[k])f[k]=Array.isArray(f[k])?(Array.isArray(s[k])?s[k]:f[k]):typeof f[k]==='object'?{...f[k],...s[k]}:s[k];
    for(const k in f.evo)if(!/^(outfit|hat|back|weapon):/.test(k)||!Array.isArray(f.evo[k])||!(f.evo[k][0]>=1))delete f.evo[k];
    if('hp'in f.up){for(let i=0;i<(f.up.hp|0);i++)f.gold+=Math.round(18*Math.pow(1.24,i));delete f.up.hp} // the Health upgrade became Attack speed: its gold comes back
    for(const k of['perk','got'])if(!f.winter[k]||typeof f.winter[k]!=='object')f.winter[k]={};for(const k of['log','got'])if(!f.boss[k]||typeof f.boss[k]!=='object')f.boss[k]={};f.top=Math.max(f.top,f.stage);return f}
  // two devices, one student: the one with more New Winters leads, then the one with more questions answered; for every word the most stars and right answers count
  function merge(a,b){
    a=load(a);b=load(b);const ahead=(b.winter.n||0)-(a.winter.n||0),[lead,other]=ahead?ahead>0?[b,a]:[a,b]:(b.asked||0)>(a.asked||0)||(b.asked||0)===(a.asked||0)&&(b.at||0)>(a.at||0)?[b,a]:[a,b],out=load(JSON.parse(JSON.stringify(lead)));
    for(const[n,w]of Object.entries(other.words)){const v=Array.isArray(out.words[n])?out.words[n]:[0,0];if(!Array.isArray(w)||!(w[0]>=0&&w[1]>=0))continue;const most=i=>Math.max(w[i]||0,v[i]||0),miss=most(2),right=most(3),g=(w[4]||0)>(v[4]||0)||(w[4]||0)===(v[4]||0)&&(w[5]||0)>(v[5]||0)?w:v;out.words[n]=g[4]||g[5]?[most(0),most(1),miss,right,g[4]||0,g[5]||0]:right?[most(0),most(1),miss,right]:miss?[most(0),most(1),miss]:[most(0),most(1)]}
    out.seen=[...other.seen.filter(n=>!out.seen.includes(n)),...out.seen].slice(-50);
    for(const k in other.beat)out.beat[k]=Math.max(out.beat[k]||0,other.beat[k]||0);
    if((other.sq.at||0)>(out.sq.at||0))out.sq=other.sq; // the village square: the newer nickname and room
    out.told=[...new Set([...out.told,...other.told])];out.paid=[...new Set([...out.paid,...other.paid])].slice(-30);out.own=[...new Set([...out.own,...other.own])];if(!ahead&&other.spent>out.spent){out.gold=Math.max(0,out.gold-(other.spent-out.spent));out.spent=other.spent} /* gold spent in a shop on the other device stays spent */out.gift=Math.max(out.gift,other.gift);
    {const e={...out.evo};for(const k in other.evo)e[k]=!e[k]?other.evo[k]:other.evo[k][0]>e[k][0]?other.evo[k]:e[k];out.evo=Object.fromEntries(Object.keys(e).sort().map(k=>[k,e[k]]))} /* evolved pieces: the higher level of the two */out.best=Math.max(out.best,other.best);
    for(const k of['asked','right','top','pdays'])out[k]=Math.max(out[k],other[k]);if(other.visit>out.visit)out.visit=other.visit;
    out.winter=joinWinter(a.winter,b.winter);
    // the class boss: of the same fight the most damage and the least time left; gold paid on one device only is added
    const x=out.boss,y=other.boss,tidy=o=>Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]]));for(const k in y.log){const p=x.log[k],q=y.log[k];x.log[k]=p?[Math.max(p[0],q[0]),Math.max(p[1],q[1]),Math.min(p[2],q[2])]:q}
    for(const k in y.got)if(!(k in x.got)){x.got[k]=y.got[k];out.gold+=+y.got[k]||0}out.boss={log:tidy(x.log),got:tidy(x.got)};return out;
  }
  // snow crystals. winter.got keeps where each came from ('v2026-12-26': that day's visitor, 'w1': the
  // first New Winter), so two devices are joined without losing one or counting one twice: made is all of them, ice what the powers left over
  function earnIce(s,id,k){const w=s.winter,more=Math.max(0,k-(w.got[id]||0));if(!more)return 0;w.got[id]=k;w.made+=more;w.ice+=more;const ids=Object.keys(w.got);if(ids.length>200)delete w.got[ids[0]];return more}
  function joinWinter(a,b){const sum=g=>Object.values(g).reduce((n,k)=>n+(+k||0),0),got={...a.got},perk={...a.perk};for(const k in b.got)got[k]=Math.max(got[k]||0,b.got[k]);for(const k in b.perk)perk[k]=Math.max(perk[k]||0,b.perk[k]);
    let spent=0;for(const k in perk)if(PERKS[k])for(let l=0;l<perk[k];l++)spent+=perkPrice(k,l);const made=Math.max(a.made-sum(a.got),b.made-sum(b.got),0)+sum(got);const tidy=o=>Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]]));return{n:Math.max(a.n,b.n),ice:Math.max(0,made-spent),made,perk:tidy(perk),got:tidy(got)}} // always in the same order: js/sync.js compares saves as text
  const monsterHp=n=>Math.round(90*Math.pow(1.16,n-1)); // a few right answers each (tools/test-practice.js)
  // An eighth more gold every stage up to stage 100. After that the growth gets smaller bit by bit, down to 5% a stage from stage 120 on, or the
  // numbers run away. It never goes down from one stage to the next.
  const BEND=100,BENDS=20,LATE=.05,monsterGold=n=>{let g=6*Math.pow(1.125,Math.min(n,BEND)-1);for(let i=1;i<=BENDS&&BEND+i<=n;i++)g*=1.125-(.125-LATE)*i/BENDS;return Math.ceil(g*Math.pow(1+LATE,Math.max(0,n-BEND-BENDS)))};
  const monsterHit=n=>Math.round(20*Math.pow(1.055,n-1));
  // every 10th stage is one boss. It strikes on a timer, and sooner after a wrong answer.
  const BOSS_EVERY=10,BOSS_WAIT=220,bossStage=s=>s.stage%BOSS_EVERY===0;
  // areas of 50 stages, in this order, then round again with stronger monsters. Each has 6 or 10 monsters and 5 bosses. A New Winter begins in
  // a new area: the first in area 4, the next in area 5...
  const AREA_LEN=50,AREAS=[
    {kinds:['snowball','fox','penguin','kotatsu','lantern','pine'],bosses:['king','yeti','nut','owl','dragon']},
    {kinds:['mochi','daruma','koma','kite','monkey','kadomatsu'],bosses:['rabbit','bell','shishi','tengu','phoenix']},
    {kinds:['clione','crab','seal','fugu','squid','puffin'],bosses:['walrus','octopus','bear','narwhal','whale']},
    {kinds:['eraser','chalk','satchel','slipper','broom','globe','recorder','milk','alarm','stapler'],bosses:['piano','reader','model','onisensei','board']},
    {kinds:['duck','umbrella','geta','manju','kappa','tanuki','vending','towel','egg','pingpong'],bosses:['boiler','salamander','tanukiboss','train','okami']},
    {kinds:['ginger','jack','present','robot','snowglobe','flamingo','shortcake','stocking','rocker','biplane'],bosses:['claw','teddy','candyhouse','santabot','musicbox']},
    {kinds:['fallstar','icebat','cloudsheep','ufo','hamster','scopebird','windkid','golem','moth','yukinko'],bosses:['moonfisher','yukionna','hourglass','starwolf','winter']},
    {kinds:['flytrap','wateringcan','cactusboxer','gnome','appleworm','ladybird','daikon','molegardener','beeswarm','dandelion'],bosses:['scarecrow','melonsumo','mantis','sunflower','bonsai']},
    {kinds:['takoboat','goldfishbag','candyapple','wataame','maskrack','kakigori','yoyo','pinwheel','sparkler','popcorn'],bosses:['drumcentipede','fireworktoad','goldfishking','karakuri','nebuta']},
    {kinds:['chilli','onigirininja','toaster','kettlegoose','tempura','whiskjelly','gyoza','natto','peppermill','mittens'],bosses:['ricecooker','lobsterchef','ramen','fridge','oventortoise']},
    {kinds:['minecart','geodillo','lampflame','drillbeetle','pickpecker','crystalspider','lavasnail','foolsgold','stoneshark','shroomhat'],bosses:['rockworm','rubyscorpion','onelegsmith','crystalstag','mountainheart']},
    {kinds:['origamifrog','inkcat','stampsenior','fanfly','karutaguard','paperplanes','brushsquirrel','scrolldog','cupphones','popupbook'],bosses:['kamishibai','koinobori','screentiger','grandbrush','inkdragon']}];
  const ROAD=[1,4,5,6,7,8,9,10,11,12,2,3]; // the area each New Winter begins in
  // which area a stage is in (1, 2...), counting only the areas whose monsters are all there
  const areaOf=(stage,have=()=>true,winters=0)=>{const from1=ROAD[winters%ROAD.length]-1,right=(from1+Math.floor((stage-1)/AREA_LEN))%AREAS.length+1;if([...AREAS[right-1].kinds,...AREAS[right-1].bosses].every(have))return right; // the others may still be loading
    const ok=AREAS.map((a,i)=>i+1).filter(i=>i===1||[...AREAS[i-1].kinds,...AREAS[i-1].bosses].every(have)),from=Math.max(0,ok.indexOf(ROAD[winters%ROAD.length]));return ok[(from+Math.floor((stage-1)/AREA_LEN))%ok.length]};
  // who comes out at this stage: the area's boss every 10th stage, otherwise one of its six (the first three only, until its first boss)
  function foe(stage,kills,t,have,winters=0){const A=AREAS[areaOf(stage,have,winters)-1],at=(stage-1)%AREA_LEN+1;
    if(stage%BOSS_EVERY===0)return A.bosses[(at/BOSS_EVERY-1)%A.bosses.length];return A.kinds[(stage*3+kills*2+t)%(at>BOSS_EVERY?A.kinds.length:3)]} // wait: steps between its attacks, 20 a second
  // visitors from the later areas, so everyone meets them: two monsters a day, and one boss a day, which comes once the student has
  // VISIT_RIGHT right answers that day. It can be lost without going back a stage. 20 days show all 40 monsters and all 20 bosses of areas 4 to 7.
  // Areas 8 to 12 (from 12/24) send three monsters more a day, and a second boss after VISIT_MORE right answers: 25 days show all of those.
  const VISIT_RIGHT=15,VISIT_MORE=40,VISIT_ICE=1,VISIT_SHARE=.45,LATER=AREAS.slice(3,7),NEWEST=AREAS.slice(7),turnBy=(list,i)=>list[i%list.length][Math.floor(i/list.length)%list[0].length];
  function visitors(date){const since=(from,n)=>((Math.round((Date.parse(date+'T00:00:00Z')-Date.parse(from+'T00:00:00Z'))/864e5)%n)+n)%n,d=since('2026-12-22',20),e=since('2026-12-24',50),k=LATER.map(a=>a.kinds),m=NEWEST.map(a=>a.kinds);
    return{kinds:[turnBy(k,d*2),turnBy(k,d*2+1),...[0,1,2].map(i=>turnBy(m,(e*3+i)%50))],boss:turnBy(LATER.map(a=>a.bosses),d),boss2:turnBy(NEWEST.map(a=>a.bosses),e%25)}}
  // which visit is due: '2026-12-24' for the day's first boss, '2026-12-24b' for the second (s.visit and winter.got keep it), or ''
  const visitDue=(s,date)=>{const n=s.pday&&s.pday.d===date&&!bossStage(s)?s.pday.n:0;return n<VISIT_RIGHT||s.visit===date+'b'?'':s.visit!==date?date:n>=VISIT_MORE?date+'b':''},visitHp=n=>Math.round(monsterHp(n)*6);
  function visitWon(s,kind,keep=1,day=''){const gold=Math.max(1,Math.round(goldFor(s)*bossGold*(petHas(s,'bossGold')||1)*keep));s.gold+=gold;s.beat[kind]=(s.beat[kind]||0)+1;earnIce(s,'v'+day,VISIT_ICE);questAdd(s,'monsters');return{gold,ice:VISIT_ICE}}
  const bossHp=n=>Math.round(monsterHp(n)*(7+n/10)) /* a boss has the health of 8 of its stage's monsters at stage 10, 12 at 50, 16 at 90 */,bossHit=n=>Math.round(21*Math.pow(1.083,n)),bossGold=10; // fitted with tools/boss-balance.js
  // golden words and the crystal shop's Winter strength make every hit stronger
  // ---- pets (12/23): the pet that is out helps in the fight. Only one works at a time. The cheaper ones give a plain bonus, more the more
  // they cost; the thirty dearest each do something of their own. What they say in the shop is petDoes in js/i18n.js.
  // s.pet is the pet the student has out: it comes from their look (wearPet, set by the page) and is never saved with the practice.
  const PETS_DO=(()=>{const o={};for(const[v,l]of[
      [.05,{atk:'panda foxkit',gold:'hamster seal tanuki otter cupcakepup',xp:'mochi chick owl axolotl',luck:'bunny cat daruma clione',boss:'snowy'}],
      [.10,{atk:'hedgehog dragon',gold:'redpanda',xp:'shibapup phoenix capybara',luck:'batpet ghostpet',boss:'babytrike'}],
      [.15,{atk:'minirobo kyubi tinytrain',gold:'luckycat isleturtle',xp:'slimecube parrot cloudsheep',luck:'fawn unicorn',boss:'babyyeti'}]])
      for(const k in l)for(const p of l[k].split(' '))o[p]={[k]:v};
    return Object.assign(o,{baku:{soft:.8},tigercub:{bolt:10},ballelephant:{streak:2},robocat:{skill:1},starwhale:{star:1},jellyfishpet:{heal:1.5},sunlion:{crit:.3},moonrabbit:{bossGold:2},blacktortoise:{atk:.25,shell:1},
      bumblebee:{gold:.15,xp:.15},skygoldfish:{atk:.15,luck:.15},chefmouse:{tough:.8},gemmole:{nugget:4},papercrane:{atk:.2,boss:.2},
      // the mythic pets (12/26): two of the things above at once
      lilyoni:{atk:.2,crit:.15},mechawolf:{atk:.15,skill:1},prismfoal:{xp:.25,heal:1.5},twinpuffs:{atk:.2,gold:.2},gryphcub:{atk:.25,boss:.25},clockowl:{xp:.25,luck:.25},bonepup:{atk:.25,tough:.8},voidcat:{gold:.3,luck:.2},
      teabear:{heal:1.5,soft:.8},skycorgi:{atk:.2,luck:.15},parfaitcat:{xp:.25,gold:.15},penguinprince:{boss:.25,crit:.15},ufohamster:{gold:.25,xp:.15},cottonpaca:{tough:.8,xp:.2},mermeow:{heal:1.5,atk:.25},wishstar:{luck:.3,atk:.2}})})();
  const wearPet=(s,k)=>{Object.defineProperty(s,'pet',{value:k,writable:true,enumerable:false,configurable:true});return s},petHas=(s,what)=>(s.pet&&Object.hasOwn(PETS_DO,s.pet)&&PETS_DO[s.pet][what])||0;
  const BOLT=10,STAR=30,CRIT=2; // what the Thunder tiger cub's lightning and the Star whale's sword are worth, in right answers; and a critical hit
  const healOf=s=>.04*(petHas(s,'heal')||1),critical=(s,r)=>r<petHas(s,'crit')?CRIT:1; // healOf: the share of the health a right answer gives back
  const skillNeed=(s,k)=>SKILLS[k].need-petHas(s,'skill');
  // ---- what the class castle gives (12/24): each step makes everybody in the class a little stronger in practice, also who gave nothing. A step says
  // what a bonus grows to, not what is added. s.castle, the step, is set by the page (wearCastle) and never saved, like the pet. In the class boss raid
  // it is 0, so that a rich castle never decides who wins. All ten: about 1.5 stages further (15 to 19% more damage), a little more with the gold and EXP.
  const CASTLE_DO=[[],[['gold',.03]],[['xp',.05]],[['atk',.03]],[['gold',.06]],[['atk',.06]],[['gold',.10]],[['boss',.05]],[['atk',.10]],[['luck',.10]],[['atk',.15],['gold',.15],['boss',.10]]];
  const castleNew=n=>CASTLE_DO[n]||[],castleGives=n=>Object.fromEntries(CASTLE_DO.slice(0,Math.max(0,n)+1).flat());
  const wearCastle=(s,n)=>{Object.defineProperty(s,'castle',{value:n>0?Math.min(CASTLE_DO.length-1,Math.floor(n)):0,writable:true,enumerable:false,configurable:true});return s},castleHas=(s,k)=>s.castle>0&&castleGives(s.castle)[k]||0;
  const attack=s=>Math.round((5+(s.level-1)*.8)*Math.pow(1.14,s.up.atk)*(1+GOLDEN_GAIN*golden(s))*(1+perk(s,'atk'))*(1+petHas(s,'atk'))*(1+castleHas(s,'atk'))*10)/10;
  const maxHp=s=>100+(s.level-1)*3;
  // a monster's hit takes a share of your health, so health needs no upgrade; a boss hits harder
  const MON_SHARE=.08,BOSS_SHARE=.2,hitBy=(s,boss,miss)=>Math.round(maxHp(s)*(boss?BOSS_SHARE:MON_SHARE)*(miss&&petHas(s,'soft')||1)*(petHas(s,'tough')||1)); // miss: it strikes because of a wrong answer
  // attack speed: steps (1/20 s) between free hits, from 28 down to 10 at the top level
  const SPD_MAX=20,swing=s=>Math.round(28-.9*Math.min(s.up.spd||0,SPD_MAX));
  const goldFor=s=>Math.ceil(monsterGold(s.stage)*(1+.15*s.up.gold)*(1+perk(s,'gold')+petHas(s,'gold'))*(1+castleHas(s,'gold'))*(s.double>0?2:1));
  const PRICE={atk:[20,1.34],spd:[30,1.4],gold:[30,1.42],word:[40,1.4]}; // each upgrade: first price, and how much more each level costs
  const cost=(s,k)=>k==='spd'&&s.up.spd>=SPD_MAX?Infinity:Math.round(PRICE[k][0]*Math.pow(PRICE[k][1],s.up[k]||0));
  const mult=(streak,s)=>1+Math.min(streak*(s&&petHas(s,'streak')||1),20)*.1; // the Balancing elephant's grows twice as fast
  const need=level=>4+level*2;
  // a right answer hits for answerX times the attack (x2, and more with the Answer upgrade), times the streak bonus.
  // So a monster takes a few right answers, never just one. The skills are worth several answers.
  const answerX=s=>2+.25*(s.up.word||0);
  const wordHit=(s,streak)=>Math.round(attack(s)*answerX(s)*mult(streak,s)),plainHit=s=>Math.max(1,Math.round(attack(s))),frostHit=(s,streak)=>wordHit(s,streak)*6,blizzardHit=(s,streak)=>wordHit(s,streak)*9,FORT=3;
  function buy(s,k){const c=cost(s,k);if(s.gold<c)return false;s.gold-=c;s.up[k]++;questAdd(s,'buy');return true}

  // ---- passives (js/passives.js): bought with gold, they go off by themselves. Levels have no end.
  const BOOST=2.5; // a right answer is this many times as likely to set one off as an ordinary hit
  const passCost=(s,k)=>Math.round(PS[k].price*Math.pow(PS[k].grow,s.pass[k]||0));
  function buyPass(s,k){const c=passCost(s,k);if(!(s.gold>=c))return false;s.gold-=c;s.pass[k]=(s.pass[k]||0)+1;questAdd(s,'buy');return true}
  // a big move has a small chance on every hit. Each right answer raises it (s.heat counts them) until the move goes off, then it starts again.
  const bigOwned=s=>Object.keys(PS).filter(k=>PS[k].big&&s.pass[k]),lucky=s=>(1+perk(s,'luck'))*(1+petHas(s,'luck'))*(1+castleHas(s,'luck')),bigChance=(s,k)=>(PS[k].base+PS[k].step*(s.heat[k]||0))*lucky(s),bigTotal=s=>bigOwned(s).reduce((a,k)=>a+bigChance(s,k),0);
  function bigRoll(s,r){for(const k of bigOwned(s)){r-=bigChance(s,k);if(r<0){s.heat[k]=0;return k}}return null}
  // what one hit sets off, or null. word = a right answer, fifth = the 5th in a row (the fireworks), r = random 0-1
  function passRoll(s,word,fifth,r){if(fifth&&s.pass.fire)return'fire';for(const k in PS){const l=s.pass[k];if(!l||!PS[k].chance)continue;r-=PS[k].chance(l)*(word?BOOST:1)*lucky(s);if(r<0)return k}return null}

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
  // ---- golden words: for students who have mastered every word practice is asking (or, once the quizzes are over, everyone).
  // They may switch older words back on (s.old). A mastered word comes back 1, 2 and 4 days later to be typed with no hint; three
  // checks passed and it is golden, for good. A miss takes nothing away: the check comes again the next day. Days are Japan's.
  const GOLD_DAYS=[1,2,4],GOLDEN_GAIN=.01,dayOf=at=>Math.floor((at+9*36e5)/864e5);
  const checks=(s,n)=>{const w=s.words[n];return w&&w[0]>=MAX_STARS?Math.min(GOLD_DAYS.length,w[4]||0):0},isGolden=(s,n)=>checks(s,n)>=GOLD_DAYS.length;
  const golden=s=>{let c=0;for(const n in s.words){const w=s.words[n];if(w[4]>=GOLD_DAYS.length&&w[0]>=MAX_STARS)c++}return c};
  const checkDay=(s,n)=>{const w=s.words[n];return!w||w[0]<MAX_STARS||isGolden(s,n)?Infinity:w[5]||dayOf(w[1]||0)+GOLD_DAYS[0]},checkDue=(s,n,at)=>checkDay(s,n)<=dayOf(at);
  const allMastered=(s,words)=>words.length>0&&words.every(w=>stars(s,w.n)>=MAX_STARS);
  function check(s,n,ok,at){const w=s.words[n],step=checks(s,n)+(ok?1:0);w[2]=w[2]||0;w[3]=w[3]||0;w[4]=step;w[5]=step>=GOLD_DAYS.length?0:dayOf(at)+(ok?GOLD_DAYS[step]:1);return step}
  // the next word with older words on. words: the ones practice asks now; older: the days before. Returns [word, is it a check?]
  // One in four is still a word of now, so the next quiz stays fresh.
  function pickOld(s,words,older,recent,r,at){
    const free=w=>!recent.includes(w.n),any=l=>l[Math.floor(r()*l.length)].n,all=older.concat(words),here=new Set(all.map(w=>w.n)),asked=s.asked||0;
    const back=s.again.find(([n,when])=>asked-when>=4&&!recent.includes(n)&&here.has(n));if(back)return[back[0],false];
    const now=allMastered(s,words)?.25:.5;if(r()<now)return[pick(s,words,recent.length<words.length?recent:[],r),false];
    const due=all.filter(w=>free(w)&&checkDue(s,w.n,at));if(due.length)return[any(due),true];
    if(older.some(w=>free(w)&&stars(s,w.n)<MAX_STARS))return[pick(s,older,recent,r),false];
    const rest=(older.length?older:words).filter(free);return[rest.length?any(rest):any(words),false];
  }

  // ---- New Winter: after the stage 30 boss a student may start again from stage 1. Only the climb starts over (RESET). Words, stars,
  // golden words, clothes, pets, the room, quests and right answers stay. It pays snow crystals, more the higher the stage, and the
  // crystal shop's perks (PERKS) are kept for good, so the next climb goes further.
  const WINTER_FROM=30,RESET=['gold','xp','level','stage','kills','fed','double','up','charge','pass','heat','grind','help','guard'];
  const iceFor=stage=>stage>WINTER_FROM?Math.floor(Math.pow(stage/10,1.5)):0,nextIce=stage=>{let n=Math.max(stage,WINTER_FROM)+1;while(iceFor(n)<=iceFor(stage))n++;return n};
  const PERKS={atk:{price:3,grow:1.3,gain:.3},gold:{price:3,grow:1.3,gain:.3},boss:{price:3,grow:1.3,gain:.2},xp:{price:2,grow:1.4,gain:.2,max:10},
    luck:{price:4,grow:1.5,gain:.1,max:5},quick:{price:6,grow:2.5,gain:1,max:2},skills:{price:5,grow:1,gain:1,max:1}};
  const perkLv=(s,k)=>(s.winter&&s.winter.perk[k])||0,perk=(s,k)=>perkLv(s,k)*PERKS[k].gain;
  const perkFull=(s,k)=>perkLv(s,k)>=(PERKS[k].max||Infinity),perkPrice=(k,l)=>Math.round(PERKS[k].price*Math.pow(PERKS[k].grow,l)),perkCost=(s,k)=>perkFull(s,k)?Infinity:perkPrice(k,perkLv(s,k));
  function buyPerk(s,k){const c=perkCost(s,k);if(!(s.winter.ice>=c))return false;s.winter.ice-=c;s.winter.perk[k]=perkLv(s,k)+1;return true}
  function newWinter(s,at){const ice=iceFor(s.stage);if(!ice)return 0;const f=fresh();s.top=Math.max(s.top,s.stage);for(const k of RESET)s[k]=f[k];
    s.winter.n++;earnIce(s,'w'+s.winter.n,ice);s.at=at;return ice}
  const skillAt=(s,k)=>perkLv(s,'skills')?1:SKILLS[k].level,perStage=s=>PER_STAGE-perk(s,'quick'),bossLife=s=>Math.round(bossHp(s.stage)/(1+perk(s,'boss')+petHas(s,'boss'))/(1+castleHas(s,'boss')));

  // ---- the class boss: one giant boss for each class. Everybody's damage comes off the same health, and each one that falls is followed by
  // one with twice as much, without end (last: only so that counting always stops; no class can get there). The Sheet adds the damage up (sheet/Code.gs, raidLog); which boss it is and how much is left follow from the total.
  // A student has RAID.day fights a day of RAID.secs seconds. s.boss.log keeps each one, '2026-12-24a': [damage, right answers, seconds left],
  // so two devices are joined without losing a fight or counting it twice, and a fight that was closed by accident goes on where it was.
  const RAID={first:1e7,last:99,bosses:['mammoth','gasha','titan','orochi','lexicon'],secs:180,day:2,least:5,friend:.03,full:40, // least: right answers before a fight counts for the gold
    even:10900,curve:.25, // see raidPower
    every:240,rage:170,warn:40,order:['slam','ice','slam','mute'],slam:.25,heal:.02,down:200,up:60,mute:200, // its attacks, in steps of 1/20 s: raidHurt and js/raid.js
    pool:60,more:20,again:100}; // gold, in monsters' worth: see raidDue
  const raidHp=n=>RAID.first*Math.pow(2,n),raidFrom=n=>RAID.first*(Math.pow(2,n)-1); // from: all the damage it takes to get to boss n (0, 1, 2...)
  function raidAt(sum){let n=0;while(n<RAID.last&&sum>=raidFrom(n+1))n++;const hp=raidHp(n),left=Math.max(0,hp-(sum-raidFrom(n)));return{n,hp,left,kind:RAID.bosses[n%RAID.bosses.length]}}
  // damage d dealt when the class had already done sum: how much of it each boss took, [[boss, damage], ...]
  function raidSplit(sum,d){const out=[];while(d>0){const{n,left}=raidAt(sum),k=n>=RAID.last?d:Math.min(d,left);out.push([n,k]);sum+=k;d-=k}return out}
  // everybody counts: a character ten times as strong does about twice the damage here, not ten times. All of a student's hits are multiplied by this
  const raidPower=s=>{const w=attack(s)*answerX(s);return RAID.even*Math.pow(w/RAID.even,RAID.curve)/w};
  // the pets there: made even in the same way, so a pet helps a little and never decides who wins. (Attack is in raidPower already.)
  const even=x=>Math.pow(x,RAID.curve),raidWord=(s,streak)=>wordHit(s,streak)*even(mult(streak,s)/mult(streak))/(mult(streak,s)/mult(streak)),raidSkill=(s,k)=>even(SKILLS[k].need/skillNeed(s,k))/(SKILLS[k].need/skillNeed(s,k));
  const RAID_BOLT=2,RAID_STAR=9; // the lightning and the star sword there, in right answers
  // fighting together: everybody who is in a fight at the same moment (n, with this student) gives everybody RAID.friend more damage, up to a full class
  const raidCrew=n=>1+RAID.friend*Math.max(0,Math.min(RAID.full,n));
  const raidBig=v=>10+v/10; // and a big move, 40 to 70 right answers' worth elsewhere, is worth 14 to 17 here: still the biggest hit there is
  const raidPay=s=>Math.max(1,Math.round(monsterGold(s.stage)*(1+.15*s.up.gold)*(1+perk(s,'gold')+petHas(s,'gold'))*(petHas(s,'bossGold')||1)*.15)); // gold for a right answer there: about what it earns in a fight
  const raidSum=s=>{let dmg=0,fights=0;for(const k in s.boss.log){const f=s.boss.log[k];dmg+=f[0];if(f[1]>=RAID.least)fights++}return{dmg,fights}};
  // the day's fights: open is one with time left (its key), left how many can still be begun
  function raidDay(s,day){const l=Array.from({length:RAID.day},(_,i)=>day+'abcdef'[i]),open=l.find(k=>s.boss.log[k]&&s.boss.log[k][2]>0);return{open:open||null,secs:open?s.boss.log[open][2]:RAID.secs,left:l.filter(k=>!s.boss.log[k]).length,next:l.find(k=>!s.boss.log[k])||null}}
  function raidBegin(s,day){const d=raidDay(s,day),k=d.open||d.next;if(k&&!s.boss.log[k])s.boss.log[k]=[0,0,RAID.secs];return k} // the fight to go on with, or a new one; null when both are done
  // its attacks. rage (below half its health): they come sooner. What the n-th attack of a fight is:
  const raidAttack=n=>RAID.order[n%RAID.order.length],raidWait=(left,hp)=>left<hp/2?RAID.rage:RAID.every,raidSlam=s=>Math.round(maxHp(s)*RAID.slam*(petHas(s,'soft')||petHas(s,'tough')||1)); // the Dream-eating baku softens its blows a little: a miss costs no health there
  // the class as this device knows it. C: what the Sheet sent, {sum, who:{number:[[damage to each boss],[fights at each boss],all fights]}};
  // my: this student's own fights, which may be ahead of the Sheet
  function raidClass(C,me,my){
    const who={};for(const k in C.who)who[k]=[C.who[k][0].slice(),C.who[k][1].slice(),C.who[k][2]||0];let sum=C.sum||0;if(!my)return{sum,who};
    const w=who[me]||(who[me]=[[],[],0]),had=w[0].reduce((a,x)=>a+(x||0),0),more=my.dmg-had;if(more>0){raidAdd(w,sum,more,my.fights);sum+=more}if(!(had+Math.max(0,more)))delete who[me];return{sum,who}}
  // puts new damage in a student's row w, when the class had done sum: which bosses took it, and the new fights (fights: all of them now).
  // A fight that finished a boss and went on to the next counts at both. The Sheet does the same (sheet/Code.gs, raidAdd)
  function raidAdd(w,sum,more,fights){let f=Math.max(0,fights-w[2]);for(const[n,k]of raidSplit(sum,more)){while(w[0].length<=n){w[0].push(0);w[1].push(0)}w[0][n]+=k;w[1][n]+=f||(!w[1][n]&&fights?1:0);f=0}w[2]=Math.max(w[2],fights)}
  // the damage chart of boss n, or of the whole raid without n: the most first; equal = the same place. part: the share of all the damage to it
  function raidChart(C,n){const all_=n===undefined,l=Object.keys(C.who).map(k=>({num:k,dmg:all_?C.who[k][0].reduce((a,x)=>a+(x||0),0):C.who[k][0][n]||0,fights:(all_?C.who[k][2]:C.who[k][1][n])||0})).filter(r=>r.dmg>0).sort((a,b)=>b.dmg-a.dmg||a.num-b.num),all=l.reduce((a,r)=>a+r.dmg,0);let place=0;
    l.forEach((r,i)=>{if(!i||l[i-1].dmg>r.dmg)place=i+1;r.place=place;r.part=r.dmg/all});return l}
  // when a boss falls: gold for everybody who fought it, shared out by how many fights each had, and a prize for whoever did the most damage.
  // The gold is counted in monsters' worth at each student's own stage, so it is worth the same to a beginner and to stage 80: RAID.pool of
  // them for a student with as many fights as the average, twice that for twice the fights. A later boss pays RAID.more more each.
  function raidShare(s,C,n,me){const l=raidChart(C,n),my=l.find(r=>r.num===String(me));if(!my||!my.fights)return null;const fights=l.reduce((a,r)=>a+r.fights,0),people=l.filter(r=>r.fights>0).length,won=my.place===1;
    return{n,kind:RAID.bosses[n%RAID.bosses.length],mine:my.fights,fights,part:my.fights/fights,place:my.place,won,gold:Math.round(monsterGold(Math.max(s.top,s.stage))*(RAID.pool+RAID.more*n)*people*my.fights/fights)}}
  const PRIZE={mammoth:'weapon:rivertusk',gasha:'hat:foxfireskull',titan:'back:driftstones',orochi:'weapon:serpentblade',lexicon:'back:wordwings'};
  // the fallen bosses this student has not been paid for yet, and paying for them. A prize won before pays gold instead
  const raidDue=(s,C,me)=>{const out=[];for(let n=0;n<raidAt(C.sum).n;n++)if(!(n in s.boss.got)){const d=raidShare(s,C,n,me);if(d)out.push(d)}return out};
  function raidTake(s,C,me){return raidDue(s,C,me).map(d=>{const id=PRIZE[d.kind],more=d.won&&s.own.includes(id)?Math.round(monsterGold(Math.max(s.top,s.stage))*RAID.again):0;s.boss.got[d.n]=d.gold+more;s.gold+=d.gold+more;if(d.won&&!more)s.own.push(id);return{...d,gold:d.gold+more,prize:d.won&&!more?id:null}})}

  // the end of the raid: what this student gets for the whole of it (js/wear/legends.js). C: their class when everything has been counted, won: it did the
  // most damage of all classes. The first three of each class get the fox, by all their damage together; everyone in the winning class gets the wings,
  // also a student who never fought. Nothing is given twice
  const FINAL={places:3,top:'back:ninetails',team:'back:cranewings'};
  function raidFinal(s,C,me,won){const r=raidChart(C).find(r=>r.num===String(me)),out=[];if(r&&r.place<=FINAL.places&&!s.own.includes(FINAL.top))out.push({why:'top',place:r.place,prize:FINAL.top});if(won&&!s.own.includes(FINAL.team))out.push({why:'team',prize:FINAL.team});return out}
  const raidFinish=(s,C,me,won)=>raidFinal(s,C,me,won).map(d=>{s.own.push(d.prize);return d});

  // what one answer changes; returns what to celebrate
  /* a practice day: DAY_RIGHT right answers on one day (the day the quests belong to, set by the page) */
  const DAY_RIGHT=15;
  function practiceDay(s){const d=s.quest&&s.quest.day;if(!d)return;if(!s.pday||s.pday.d!==d)s.pday={d,n:0};if(++s.pday.n===DAY_RIGHT)s.pdays=(s.pdays||0)+1}
  function answer(s,q,ok,streak,at){
    const out={levels:0,skills:[]},had=stars(s,q.n);learn(s,q.n,ok,at);if(q.check){out.check=check(s,q.n,ok,at);if(ok)s.gold+=out.gold=Math.round(monsterGold(s.stage)*(out.check>=GOLD_DAYS.length?10:2))}s.asked=(s.asked||0)+1;
    questAdd(s,'answer');if(stars(s,q.n)>had)questAdd(s,'stars');questAdd(s,'streak',streak,true);
    if(!ok)return out;questAdd(s,'right');practiceDay(s);
    s.right++;s.guard=Math.min(99,s.guard+1);for(const k of bigOwned(s))s.heat[k]=(s.heat[k]||0)+1;s.fed=true;s.best=Math.max(s.best,streak);s.xp=Math.round((s.xp+(q.k==='type'?2:1)*(1+perk(s,'xp')+petHas(s,'xp'))*(1+castleHas(s,'xp')))*10)/10;
    for(const k in SKILLS)if(s.level>=skillAt(s,k))s.charge[k]=Math.min(skillNeed(s,k),s.charge[k]+1);
    while(s.xp>=need(s.level)){s.xp-=need(s.level);s.level++;out.levels++;for(const k in SKILLS)if(skillAt(s,k)===s.level){out.skills.push(k);s.charge[k]=skillNeed(s,k)}}
    return out;
  }
  const ready=(s,k)=>s.level>=skillAt(s,k)&&s.charge[k]>=skillNeed(s,k);
  // a monster ran off: gold, and the next stage after every 5, as long as a word was answered right in this one
  // keep: the share of the gold kept (an easier clock in the settings pays a little less; the game does not say so)
  const CLOCK_PAY={on:1,slow:.85,off:.7};
  const NUGGET=10,nugget=s=>petHas(s,'nugget')&&(Object.values(s.beat).reduce((n,k)=>n+(+k||0),0)+1)%NUGGET===0?petHas(s,'nugget'):1; // the Gem mole digs up more gold under every 10th monster
  function won(s,kind,boss,keep=1){
    const g=Math.max(1,Math.round(goldFor(s)*(boss?bossGold*(petHas(s,'bossGold')||1):nugget(s))*keep));s.gold+=g;if(s.double>0)s.double--;questAdd(s,'monsters');s.beat[kind]=(s.beat[kind]||0)+1;let up=false;
    if(s.grind)return{gold:g,up}; // training: the stage stays until the student asks for the boss
    s.kills=Math.min(s.kills+1,perStage(s));if((boss||s.kills>=perStage(s))&&s.fed){s.kills=0;s.fed=false;s.stage++;s.top=Math.max(s.top,s.stage);up=true}return{gold:g,up};
  }
  // out of health. A boss sends the student to the stage before it, to train there until they press the button (retry).
  // Training never sends them further back, and nobody is sent back onto a boss they have beaten.
  const knocked=(s,boss)=>{s.kills=0;s.fed=false;if(boss){s.stage--;s.grind=true}else if(!s.grind&&(s.stage-1)%BOSS_EVERY)s.stage=Math.max(1,s.stage-1)};
  function retry(s){if(!s.grind)return false;s.grind=false;s.kills=0;s.fed=false;s.stage++;return true}

  // on a quiz day practice waits for that day's quiz

  // ---- the daily quiz pays into practice, once per quiz day. Gold is counted in monsters' worth at the student's stage,
  // so it is worth the same at stage 5 and stage 80 (the highest stage ever, so a New Winter does not make the quiz pay less): one monster for each right answer, more for a high score (which also
  // doubles the gold of the next monsters), and days in a row multiply it all (x1.25 for 2 days, up to x2 from 5 days).
  const QUIZ_PAY={right:1,high:4,perfect:5,highAt:12,double:10,perfectDouble:20,step:.25,most:2};
  function quizPay(score,total,streak){const high=score>=QUIZ_PAY.highAt,perfect=score>=total,times=Math.min(QUIZ_PAY.most,1+QUIZ_PAY.step*Math.max(0,streak-1)),
    bonus=(high?QUIZ_PAY.high:0)+(perfect?QUIZ_PAY.perfect:0),worth=score*QUIZ_PAY.right+bonus;
    return{worth,right:score,bonus,times,high,perfect,double:perfect?QUIZ_PAY.perfectDouble:high?QUIZ_PAY.double:0,streak}}
  function quizReward(s,date,score,total,streak){if(s.paid.includes(date))return null;const r=quizPay(score,total,streak),g=monsterGold(Math.max(s.top,s.stage));
    r.each=Math.round(g*r.times);r.extra=Math.round(g*r.bonus*r.times);r.gold=r.each*r.right+r.extra;
    s.gold+=r.gold;s.double=Math.max(s.double,r.double);s.paid=s.paid.concat([date]).slice(-30);return r}

  // ---- the shop: clothes for gold. Every price is locked: the same for everyone, at every stage, rounded to two figures.
  // size (10 to 500, in js/unlocks.js and js/home.js) says how big a treat it is: 10 -> 60 gold, 50 -> 1,100, 100 -> 3,800, 500 -> 69,000.
  // Even 5 minutes a day reaches the dearest by the end of the vacation. Pieces are kept as part:key.
  const shopPrice=size=>{const g=60*Math.pow(size/10,1.8);if(g<100)return Math.max(5,Math.round(g/5)*5);const u=Math.pow(10,Math.floor(Math.log10(g))-1);return Math.round(g/u)*u};
  function buyWear(s,id,size,winters=0){const c=shopPrice(size);if(s.own.includes(id)||s.gold<c||s.winter.n<winters)return 0;s.gold-=c;s.spent+=c;s.own.push(id);return c}


  // ---- evolving a piece (js/wear/evolve.js): three steps for gold, each half, once and twice the piece's own price, and never less than least.
  // Faces and pets only when they are mythic (great). A piece that was not bought (earned by studying, or free) counts as costing EVO.free. s.evo['hat:santa'] = [the level it has, the level it shows (0: none)].
  const EVO={parts:['outfit','hat','back','weapon','face','pet'],mythic:['face','pet'],times:[.5,1,2],least:[5000,20000,60000],free:60000,max:3},two=g=>{const u=Math.pow(10,Math.max(0,Math.floor(Math.log10(g))-1));return Math.round(g/u)*u};
  // faces and pets are kept as 'hat:pet:owl': a page from before 12/27, still open on another device, throws away every name that does not begin with
  // outfit, hat, back or weapon, and would send the save to the Sheet without them
  const evoKey=id=>/^(face|pet):/.test(id)?'hat:'+id:id,evoLevel=(s,id)=>(s.evo[evoKey(id)]||[0])[0],evoShown=(s,id)=>{const e=s.evo[evoKey(id)];return e?Math.min(e[0],e[1]==null?e[0]:e[1]):0};
  const evoPrice=(size,level)=>level<1||level>EVO.max?Infinity:Math.max(EVO.least[level-1],two((size?shopPrice(size):EVO.free)*EVO.times[level-1])); // the price of reaching this level from the one before
  function buyEvo(s,id,size,great=false){const l=evoLevel(s,id)+1,c=evoPrice(size,l),p=id.split(':')[0];if(l>EVO.max||!EVO.parts.includes(p)||EVO.mythic.includes(p)&&!great||!(s.gold>=c))return 0;s.gold-=c;s.spent+=c;s.evo[evoKey(id)]=[l,l];return c}
  function showEvo(s,id,level){if(evoLevel(s,id)<level)return false;const k=evoKey(id);if(s.evo[k])s.evo[k]=[s.evo[k][0],level];return true}
  // what a look carries for the pieces in it: 'o1b3', or nothing
  const evoCode=(s,look)=>EVO.parts.map(p=>{const l=evoShown(s,p+':'+look[p]);return l?p[0]+l:''}).join('');

  // ---- the class treasure: a class puts gold together for something that grows in the village square (js/treasure.js). s.gift: all this student
  // has ever given. The Sheet adds a class up (giftLog in sheet/Code.gs). What each step gives the class: CASTLE_DO. Every class builds for itself.
  // The gold a monster drops grows with every stage, so from step 5 on each step costs several times the one before: in the simulation two very keen
  // students finish it near the end of the vacation, and a class of 20-minute players gets to about step 6.
  const GIFT={steps:[1e4,5e4,15e4,4e5,2e7,2e8,1e9,5e9,2e10,5e10]};
  // the four amounts to choose from: powers of ten, up to the biggest one in the purse
  const giftAmounts=gold=>{const top=Math.max(5,Math.min(10,String(Math.floor(Math.max(0,gold)||0)).length-1));return[3,2,1,0].map(i=>Math.pow(10,top-i))};
  const giftAt=sum=>{let n=0;while(n<GIFT.steps.length&&sum>=GIFT.steps[n])n++;const from=n?GIFT.steps[n-1]:0,to=GIFT.steps[n]||null;return{n,from,to,left:to?to-sum:0,part:to?(sum-from)/(to-from):1}};
  function give(s,n){n=Math.floor(n);if(!(n>0)||s.gold<n)return 0;s.gold-=n;s.spent+=n;s.gift+=n;return n}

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
  // with every word mastered there are no stars left to earn, so an unfinished "earn word stars" quest becomes one that can be done
  function questFix(s,words){const Q=s.quest;if(!Q||!Array.isArray(Q.list))return false;const it=Q.list.find(x=>x[0]==='stars'&&!x[2]);if(!it)return false;
    let left=0;for(const w of words)left+=MAX_STARS-stars(s,w.n);if(left>=QUESTS.stars.goal-it[1])return false;
    const k=['right','answer','monsters','streak'].find(k=>!Q.list.some(x=>x[0]===k));if(!k)return false;it.splice(0,3,k,0,0);return true}
  const questPay=(s,k)=>Math.round(monsterGold(s.stage)*(k==='chest'?CHEST:QUESTS[k].pay));
  // big numbers in few letters, never more than there is: 9999, 12.3k, 148k, 1.2m, then b (thousand million), t, q and s
  const short=n=>{if(n<1e4)return String(Math.round(n));let i=0;while(n>=1e3&&i<6){n/=1e3;i++}return(n<100?Math.floor(n*10+1e-6)/10:Math.floor(n))+' kmbtqs'[i]};
  const api={PETS_DO,wearPet,petHas,CASTLE_DO,castleNew,castleGives,wearCastle,castleHas,BOLT,STAR,RAID_BOLT,RAID_STAR,even,healOf,critical,skillNeed,raidWord,raidSkill,EVO,evoLevel,evoShown,evoPrice,buyEvo,showEvo,evoCode,GIFT,giftAt,giftAmounts,give,short,GOLD_DAYS,GOLDEN_GAIN,dayOf,checks,isGolden,golden,checkDay,checkDue,allMastered,pickOld,WINTER_FROM,iceFor,nextIce,PERKS,perkLv,perk,perkFull,perkCost,buyPerk,newWinter,skillAt,perStage,bossLife,lucky,ROAD,VISIT_RIGHT,VISIT_MORE,VISIT_ICE,VISIT_SHARE,visitors,visitDue,visitHp,visitWon,RAID,PRIZE,raidHp,raidFrom,raidAt,raidSplit,raidPower,raidCrew,raidBig,raidPay,raidSum,raidAdd,raidDay,raidBegin,raidAttack,raidWait,raidSlam,raidClass,raidChart,raidShare,raidDue,raidTake,FINAL,raidFinal,raidFinish,questFix,DAY_RIGHT,QUESTS,CHEST,questDay,questAdd,questPay,PRICE,hitBy,MON_SHARE,BOSS_SHARE,SPD_MAX,swing,CLOCK_PAY,QUIZ_PAY,quizPay,quizReward,shopPrice,buyWear,AREA_LEN,AREAS,areaOf,foe,merge,HELP,helpCost,helpFull,buyHelp,seconds,frozen,guarded,useGuard,BOSS_EVERY,BOSS_WAIT,bossStage,bossHp,bossHit,bossGold,retry,BOOST,passCost,buyPass,bigOwned,bigChance,bigTotal,bigRoll,passRoll,PER_STAGE,SKILLS,TIME,fresh,load,monsterHp,monsterGold,monsterHit,attack,maxHp,goldFor,cost,mult,need,answerX,wordHit,plainHit,frostHit,blizzardHit,FORT,buy,STAR_AT,stars,rights,mastered,learn,answer,ready,won,knocked,clash,meaning,brief,wrong,pick,question};return api;
})();
if(typeof module!=='undefined')module.exports=PracticeCore;
