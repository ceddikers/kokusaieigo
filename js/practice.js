'use strict';
// The practice screen: the fight on top, the question under it. The rules are in practice-core.js, the drawing in fight-art.js.
const Practice=(()=>{
  const R=PracticeCore,still=matchMedia('(prefers-reduced-motion: reduce)').matches,HIT={snowball:15,fox:11,penguin:12},LEFT={snowball:37,fox:37,penguin:36};
  const word=new Map(WORDS.map(w=>[w.n,w])),sent=new Map(SENTENCES.map(s=>[s.n,s]));
  const times={},timeOf=k=>times[k]||(times[k]=Object.fromEntries(Object.entries(MONSTERS[k].moves).map(([m,l])=>[m,l.reduce((a,x)=>a+x[1],0)]))); // worked out when first needed: the later areas' monsters load after the page (js/later.js)
  // one boss every 10th stage, in this order, then round again. Without their drawings those stages are ordinary ones.
  const have=k=>!!MONSTERS[k],bossNow=()=>R.bossStage(P.s)&&!P.s.grind,area=()=>{const k=P.s.stage+'/'+P.s.winter.n;if(P.landFor!==k||!P.mon&&P.t>=P.spawnAt){P.landFor=k;P.land=R.areaOf(P.s.stage,have,P.s.winter.n)}return P.land}; // kept while a monster is there, so the place never changes in the middle of a fight
  const named=k=>TEXT['mon_'+k]||['Boss','ボス'];
  let P=null; // the fight goes on in here while the student changes language or looks at another screen

  // extra: {older: the words before these, always: the quizzes are over (older words may be on without mastering), whole: practice asks every word already,
  // raid: the class boss instead of monsters (js/raid.js), cls: which class, for a teacher}
  function open(num,look,quizzes,pool,focus,extra={}){
    if(!P||P.num!==num)P={num,s:R.load(Store.get('prac.'+num)),streak:0,recent:[],q:null,phase:'ask',timed:false,t:0,ev:[],due:[],queue:[],nums:[],mon:null,spawnAt:4,free:0,auto:0,life:0,news:[],busy:0,scene:0,fifth:false,show:null,wipe:0,rest:false};
    P.look=look;R.wearPet(P.s,look&&look.pet);P.quizzes=quizzes;P.pool=pool&&pool.length?pool:WORDS;P.focus=focus||0;P.older=extra.older||[];P.always=!!extra.always;P.whole=!!extra.whole;P.raid=!!extra.raid;P.cls=extra.cls||''; // focus: how many words, when practising only the student's mistakes
    if(!P.life)P.life=R.maxHp(P.s);
    // the question left on the screen stays, unless its word is not one of these any more (a new quiz's words, older words paused)
    if(P.q&&P.phase==='ask'&&!P.pool.concat(oldOn()?P.older:[]).some(w=>w.n===P.q.n))P.q=null;
    if(P.phase==='ask'&&P.timed&&P.q)P.streak=0; // walking away from a running clock ends the streak
    P.timed=false;P.deadline=0;
  }
  // older words and golden words: only once every word practice asks now is mastered (after the last quiz, always). See PracticeCore
  const canOld=()=>!P.focus&&(P.always||(P.older.length>0||P.whole)&&R.allMastered(P.s,P.pool)),oldOn=()=>!!P.s.old&&canOld();
  // until then their button shows how far there is to go: words mastered out of the words practice asks now. A tap explains it again (TOURS.golden)
  const locked=()=>!P.focus&&!P.raid&&!canOld()&&(P.older.length>0||P.whole),known=()=>P.pool.filter(w=>R.stars(P.s,w.n)>=3).length;
  const save=()=>Store.set('prac.'+P.num,P.s);
  const progress=()=>({quizzes:P.quizzes==null?P.s.pdays||0:P.quizzes,words:R.mastered(P.s),stage:Math.max(P.s.top,P.s.stage),beat:P.s.beat});
  // runs a change and announces any gear it earned
  function earning(fn){const had=UNLOCKS.filter(u=>isUnlocked(u,progress()));const r=fn();for(const u of UNLOCKS)if(isUnlocked(u,progress())&&!had.includes(u)&&!P.s.told.includes(u.key)){P.s.told.push(u.key);P.news.push(['newGear',{x:u.name}])}return r}

  // ---- the fight, 20 steps a second
  const say=(what,move)=>P.ev.push([P.t,what,move]),later=(d,fn)=>P.due.push([P.t+d,fn]);
  function spawn(){
    // visitors from the later areas: today's monsters among the others, and today's two bosses once a day each (PracticeCore.visitors)
    const day=P.s.quest&&P.s.quest.day,V=day?R.visitors(day):null,due=V?R.visitDue(P.s,day):'',guest=due&&(due===day?V.boss:V.boss2),visit=!!guest&&have(guest),boss=visit||bossNow(),two=V&&!boss?V.kinds.filter(have):[];
    const kind=visit?guest:two.length&&Math.random()<R.VISIT_SHARE?two[Math.floor(Math.random()*two.length)]:R.foe(P.s.grind&&R.bossStage(P.s)?P.s.stage-1:P.s.stage,P.s.kills,Math.floor(P.t/7),have,P.s.winter.n);P.ev=P.ev.filter(e=>e[1]!=='mon');
    const hp=visit?R.visitHp(P.s.stage):boss?R.bossLife(P.s):R.monsterHp(P.s.stage);P.kind=kind;P.mon={kind,boss,visit:visit&&due,hp,max:hp,hold:0,charge:0,turn:0,from:P.t+(still?0:timeOf(kind).arrive)};
    if(boss){Sound.play('boss');P.life=R.maxHp(P.s);P.owed=false;P.news.push([visit?'visitHere':'bossHere',{x:named(kind)}])}say('mon','arrive');
  }
  function swap(){P.wipe++;P.mon=null;P.owed=P.missed=false;P.petHit=null;P.queue=[];P.due=[];P.free=P.t+10;P.scene=P.busy=0;P.spawnAt=P.t+(still?1:16);later(still?0:8,()=>{P.ev=[];P.nums=[]})}
  // crit: a critical hit (the Little sun lion). P.petHit: what the pet adds to the next right answer, [passive, its strength]
  function strike(move,dmg,crit){
    const many=Stage.SKILLS[move]&&Stage.SKILLS[move].hits;if(many)return storm(move,dmg,many);
    const land={attack:5,word:10,frost:20}[move];say('hero',move);P.free=P.t+(move==='attack'?Math.min(20,R.swing(P.s)):Stage.SKILLS[move].len);P.auto=move==='attack'?P.t+R.swing(P.s):P.free+8; /* attack speed: a fast swing cuts the last one short */
    later(land,()=>{const m=P.mon;if(!m)return;m.hp-=dmg;Sound.play({attack:'tick',word:'hit',frost:'frost'}[move]);P.nums.push([P.t,dmg,MON_AT-4,move==='attack'?0:1]);
      if(crit)shout('critical',['#b5451d','#ffd766','#ffffff','#ffffff'],true);const pet=move==='word'&&P.petHit;if(pet)P.petHit=null;const k=!pet&&move!=='frost'&&passive(move==='word');if(pet)setOff(pet[0],dmg,m,pet[1]);if(k)setOff(k,dmg,m);if(k&&PASSIVES[k].big)save();
      if(m.hp>0||m.hold>P.t)say('mon',move==='frost'?'stun':'hurt');else beaten(m)});
  }
  // a beaten monster runs off, but not before the passives that are hitting it have finished
  // a skill that lands several hits (the blizzard): the damage is split over them, and the last one can beat the monster
  function storm(move,dmg,hits){say('hero',move);const m=P.mon,L=Stage.SKILLS[move].len;P.free=P.t+L;P.auto=P.free+8;Sound.play('frost');if(m)m.hold=Math.max(m.hold,P.t+hits[hits.length-1]+2);
    hits.forEach((h,i)=>later(h,()=>{if(P.mon!==m)return;const d=Math.round(dmg/hits.length);m.hp-=d;Sound.play('hit');P.nums.push([P.t,d,MON_AT-4+i%3*6,1]);if(i===hits.length-1){if(m.hp>0)say('mon','stun');else beaten(m)}else if(m.hp>0)say('mon','hurt')}))}
  function beaten(m){
    if(m.boss&&!P.s.fed)m.hp=Math.max(1,m.hp);
    if(P.mon!==m||m.hp>0||m.hold>P.t)return;
    const n=m.boss?18:Math.min(12,4+Math.floor(P.s.stage/5)),kind=m.kind,keep=R.CLOCK_PAY[Prefs.get().clock]||1,got=earning(()=>m.visit?R.visitWon(P.s,kind,keep,m.visit):R.won(P.s,kind,m.boss,keep));if(m.visit)P.s.visit=m.visit;P.mon=null;say('mon','escape');P.ev.push([P.t+1,'gold',n]);P.spawnAt=P.t+(MONSTERS[kind].gone||LEFT[kind])+(m.boss?10:0);if(m.boss)P.news.push([m.visit?'visitGone':'bossGone',{x:named(kind),n:R.VISIT_ICE}]);
    later(still?1:24,()=>Sound.play('gold'));if(m.boss)Sound.play('win');P.nums.push([P.t+26,'+'+got.gold,HERO_AT+33,2]);if(got.up)P.news.push(['stageUp',{n:P.s.stage}]);if(got.up&&(P.s.stage-1)%R.AREA_LEN===0)P.news.push(['newArea',{x:TEXT['area_'+area()]}]);save();
  }
  // which passive this hit sets off: one just bought, a big move (rolled on every hit), or a small one
  function passive(word){
    const fifth=word&&P.fifth,show=P.show;if(word)P.fifth=false;if(show){P.show=null;return show}
    const big=R.bigRoll(P.s,Math.random());if(big)return big;
    return P.t>=P.busy||fifth&&P.s.pass.fire?R.passRoll(P.s,word,fifth,Math.random()):null;
  }
  // the passive's name in its own colour, so it is clear what just happened
  let callOut=()=>{},shout=()=>{}; // the fight view fills these in: a passive's name as it goes off, or a word like "Blocked!"
  // worth: given by a pet, this many right answers strong, whether the student has the passive or not
  function setOff(k,dmg,m,worth){
    callOut(k);const A=PASSIVES[k],l=P.s.pass[k]||1,T=passiveTier(l),hits=still?[1]:A.hits(T).map(h=>h+(A.delay||0)),last=hits[hits.length-1],v=A.power(l);
    if(A.big)P.ev=P.ev.filter(e=>e[1]!=='pass');P.ev.push([P.t,'pass',k,T]);Sound.play(A.big?'big':A.kind==='heal'?'heal':A.kind==='gold'?'bell':'sparkle');P.busy=P.t+(still?1:A.big?A.len:A.len*.7);
    if(A.big&&!still){P.free=P.t+A.len;P.auto=P.free+8;P.scene=P.free;if(P.deadline)P.deadline+=A.len*50} // the clock waits while everyone watches
    if(A.kind==='heal')return later(last,()=>{const h=Math.round(R.maxHp(P.s)*v);P.life=Math.min(R.maxHp(P.s),P.life+h);P.nums.push([P.t,'+'+h,HERO_AT+33,4])});
    if(A.kind==='gold'){const g=Math.ceil(R.monsterGold(P.s.stage)*v);return later(still?1:26,()=>{P.s.gold+=g;P.nums.push([P.t,'+'+g,HERO_AT+33,2]);save()})}
    const fall=still?1:Math.max(last,A.fall||0),total=Math.round((A.big||worth?R.wordHit(P.s,P.streak):dmg)*(worth||v));m.hold=Math.max(m.hold,P.t+fall);
    hits.forEach(h=>later(h,()=>{if(P.mon!==m)return;m.hp-=total/hits.length;say('mon',A.big&&h===last?'stun':'hurt');if(h===last){P.nums.push([P.t,total,MON_AT+4,A.big?1:0]);Sound.play(A.big?'boom':'hit')}}));
    later(fall,()=>beaten(m));
  }
  function monsterStrikes(){
    const m=P.mon,hits=MONSTERS[m.kind].hits,moves=hits&&Object.keys(hits),move=m.boss?moves[m.turn++%moves.length]:'attack',land=m.boss?hits[move]:MONSTERS[m.kind].land||HIT[m.kind];P.owed=false;m.charge=0;if(P.fort>0)P.ev.push([P.t,'mon',move,land]);else say('mon',move);const miss=P.missed;P.missed=false; /* a blocked attack stops at the snow fort */P.free=P.t+land+1;
    later(land,()=>{if(P.fort>0){P.fort--;P.fortAt=P.t;Sound.play('tick');shout(P.fort?'blocked':'fortGone');P.free=P.t+10;P.auto=P.free+6;return} // the snow fort takes the hit
      if(m.boss&&!m.shell&&R.petHas(P.s,'shell')){m.shell=true;Sound.play('tick');shout('petBlocked',['#1d6b46','#7be3a0','#ffffff','#ffffff']);P.free=P.t+10;P.auto=P.free+6;return} // the Black tortoise
      const d=R.hitBy(P.s,m.boss,miss);P.life-=d;Sound.play(m.boss?'boom':'thud');say('hero','hurt');P.free=P.t+(m.boss?Math.max(14,timeOf(m.kind)[move]-land):14);P.auto=P.free+6;P.nums.push([P.t,d,HERO_AT+33,3]);
      if(P.life<=0&&m.visit){P.s.visit=m.visit;P.life=R.maxHp(P.s);P.news=[['visitLost',{x:named(m.kind)}]];save();later(still?0:16,swap);P.free=P.t+30;return} // a visiting boss that wins just goes home
      if(P.life<=0){R.knocked(P.s,m.boss);P.life=R.maxHp(P.s);if(m.boss){P.news=[['bossLost',{}]];save();later(still?0:16,swap);P.free=P.t+30;return}P.news.push(['rest',{n:P.s.stage}]);if(P.mon)P.mon.hp=P.mon.max=R.monsterHp(P.s.stage);save()}});
  }
  function step(){
    P.t++;const now=P.due.filter(d=>d[0]<=P.t);P.due=P.due.filter(d=>d[0]>P.t);now.forEach(d=>d[1]());
    if(!P.mon&&P.t>=P.spawnAt)spawn();
    if(P.t>=P.free){const next=P.queue[0],there=P.mon&&P.t>=P.mon.from;
      if(there&&P.owed&&P.t>=P.mon.hold)monsterStrikes(); // a miss while it was still arriving is not forgotten
      else if(there&&P.owed);else if(next&&next[0]==='fort'){P.queue.shift();say('hero','fort');P.free=P.t+Stage.SKILLS.fort.len;P.fort=R.FORT;P.fortAt=undefined;Sound.play('frost')}
      else if(next&&(next[0]==='cocoa'||next[0]==='bell')){P.queue.shift();say('hero',next[0]);P.free=P.t+Stage.SKILLS[next[0]].len;
        Sound.play(next[0]==='cocoa'?'heal':'bell');if(next[0]==='cocoa')later(28,()=>{const h=Math.round(R.maxHp(P.s)*.5);P.life=Math.min(R.maxHp(P.s),P.life+h);P.nums.push([P.t,'+'+h,HERO_AT+33,4])});
        else{P.s.double+=5;save()}}
      else if(next&&there){P.queue.shift();strike(next[0],next[1],next[2])}
      else if(there&&P.t>=P.auto&&!(P.mon.boss&&P.rest))strike('attack',R.plainHit(P.s))}
    // a boss strikes on a timer, but not while the student reads a missed answer or looks at the passives
    const b=P.mon;if(b&&b.boss&&b.hp>0&&P.t>=b.from&&P.t>=P.scene&&!P.rest&&!P.owed&&++b.charge>=R.BOSS_WAIT)P.owed=true;
    P.ev=P.ev.filter(e=>P.t-e[0]<130||e[1]==='mon'&&e===P.ev.filter(x=>x[1]==='mon').pop());P.nums=P.nums.filter(n=>P.t-n[0]<18);
  }
  // numbers in the picture's own pixels
  const FONT={'0':['.##.','#..#','#..#','#..#','#..#','.##.'],'1':['.#.','##.','.#.','.#.','.#.','###'],'2':['###.','...#','..#.','.#..','#...','####'],'3':['###.','...#','.##.','...#','...#','###.'],'4':['..#.','.##.','#.#.','####','..#.','..#.'],'5':['####','#...','###.','...#','...#','###.'],'6':['.##.','#...','###.','#..#','#..#','.##.'],'7':['####','...#','..#.','..#.','.#..','.#..'],'8':['.##.','#..#','.##.','#..#','#..#','.##.'],'9':['.##.','#..#','.###','...#','...#','.##.'],'+':['...','.#.','###','.#.','...','...'],k:['#...','#...','#.#.','##..','#.#.','#..#'],m:['.....','.....','####.','#.#.#','#.#.#','#.#.#'],'.':['.','.','.','.','.','#'],b:['#...','#...','###.','#..#','#..#','###.'],t:['.#.','.#.','###','.#.','.#.','.##'],q:['....','....','.###','#..#','.###','...#'],s:['....','....','.###','##..','..##','###.']};
  const short=R.short;
  const NUM_C=['#ffffff','#ffe27a','#ffd766','#ff9aa8','#9df0b0'];
  // a number in pixels with a dark outline, its middle at x. z: how many dots wide each pixel is
  function digits(dot,str,x,Y,z,col,W){const wide=[...str].reduce((a,ch)=>a+(FONT[ch]||['']).at(0).length+1,0)*z,dots=[];let X=Math.round(Math.max(2,Math.min(W-wide-2,x-wide/2)));
    for(const ch of str){const f=FONT[ch];if(!f)continue;f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')for(let a=0;a<z;a++)for(let b=0;b<z;b++)dots.push([X+i*z+a,Y+j*z+b])}));X+=(f[0].length+1)*z}
    for(const[a,b]of dots)for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1],[1,1]])dot(a+i,b+j,'#0c1335');for(const[a,b]of dots)dot(a,b,col)}
  function numbers(g){
    for(const[at,v,x,c]of P.nums){const k=P.t-at;if(k<0)continue;const str=(typeof v==='string'&&v[0]==='+'?'+':'')+short(+String(v).replace('+','')),z=c===1?2:1;
      digits((a,b,q)=>{if(g[b]&&a>=0&&a<ST_W)g[b][a]=q},str,x,ST_G-(c===1?58:54)-Math.round(8*(1-Math.pow(1-Math.min(1,k/8),2))),z,NUM_C[c],ST_W)}
  }

  // ---- the screen
  function view(ui){
    const{el,button,t,lang,meanings,pop,leave,all}=ui,s=P.s,rui={...ui,P,save},raid=P.raid?Raid.fight(rui):null;
    const canvas=el('canvas','');canvas.width=ST_W;canvas.height=ST_H;canvas.setAttribute('aria-hidden','true');
    const pen=canvas.getContext('2d'),seen={};let img=pen.createImageData(ST_W,ST_H),px=new Uint32Array(img.data.buffer);
    const num=h=>seen[h]||(seen[h]=(255<<24|parseInt(h.slice(5),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16))>>>0);
    const mark=el('div','marker');mark.dataset.hero=''; // where Flow lands the travelling character
    const bar=cls=>{const i=el('i','');return Object.assign(el('div','bar '+cls,i),{fill:i})};
    const life=bar('life'),foe=bar('foe'),rage=bar('rage'),xp=bar('xp'),clock=bar('clock'),level=el('b',''),foeName=el('b',''),stage=el('b','stage'),streak=el('div','streak'),purse=el('b','purse',icon('gold'),el('span','')),toast=el('div','toast'),proc=el('div','proc');toast.setAttribute('role','status');proc.setAttribute('aria-hidden','true');
    const banner=(text,c=['#2a7fc4','#a6e8ff','#ffffff','#ffffff'],big)=>{proc.className='proc'+(big?' big':'');proc.style.setProperty('--c',c[1]);proc.style.setProperty('--d',c[0]);proc.textContent=text;void proc.offsetWidth;proc.classList.add('in')};
    const told=[];let telling=0;const tell=()=>{const x=told.shift();if(!x||!proc.isConnected){telling=0;return}banner(t(x[0]==='chest'?'chestOpen':'questDone',{g:short(x[1])}),['#b5651d','#ffb52e','#ffe27a','#ffffff'],x[0]==='chest');Sound.play('buy');telling=setTimeout(tell,1500)};
    R.onQuest=(k,g)=>{if(!proc.isConnected)return;told.push([k,g]);if(!telling)tell()}; // a quest done: its gold on the fight picture, one after another
    callOut=k=>{const A=PASSIVES[k];banner(A.name[lang],A.col||['#b5651d','#ffb52e','#ffe27a','#ffffff'],A.big)};shout=(key,c,big)=>banner(t(key),c||['#2a7fc4','#a6e8ff','#ffffff','#ffffff'],big);
    const again=button('again',[icon('crown'),el('span','',t('fightBoss'))],()=>{if(P.s.grind&&R.retry(s)){save();swap();side()}});
    const luck=el('div','luck',icon('star'),el('span','')),odds=x=>(x*100).toFixed(2)+'%';let odd=0; // the chance of a big move on the next hit
    // practising only the words got wrong: a label that says so, and goes back to all the words when tapped
    const focus=P.focus&&all?button('focus',[el('span','',t('focusN',{n:P.focus})),el('b','','✕')],all):null;if(focus){focus.setAttribute('aria-label',t('focusN',{n:P.focus})+'. '+t('allWords'));focus.title=t('allWords')}
    // older words on or off. It shows only once every word of now is mastered; the first press goes through Mochi's warning
    const oldChip=raid||P.focus?null:button('focus old',[icon('star'),el('span','')],()=>{if(!canOld()){if(ui.golden)ui.golden();return}if(!s.old&&ui.older&&ui.older())return;s.old=s.old?0:1;save();Sound.play('tick');P.news.push([P.whole?s.old?'goldOn':'goldOff':s.old?'oldOn':'oldOff',{}]);side()});if(oldChip)oldChip.hidden=true;
    // a long name shrinks to the room between the stage number and the edge
    let namedAs='';const wide=e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()};
    function fitName(){const k=[foeName.textContent,stage.textContent,innerWidth,innerHeight].join();if(k===namedAs||!foeName.textContent)return;foeName.style.fontSize='';const w=wide(foeName).width,h=foeName.parentNode.getBoundingClientRect();if(!w)return;namedAs=k;const room=h.right-Math.max(h.left-12,wide(stage).right+6);if(w>room)foeName.style.fontSize=Math.max(.6,Math.floor(room/w*100)/100)+'em'}
    const arena=raid?raid.box(streak,purse,toast,proc):el('section','arena',canvas,mark,focus,el('div','hud me',level,life,xp,el('div','hudrow',luck,oldChip)),el('div','hud them',foeName,foe,rage),stage,streak,purse,again,toast,proc,el('div','sweep'));
    // keys: where the game's keyboard goes for a typed word, over the skills and shop, so the question card keeps its size
    const ask=el('section','card ask'),skills=el('div','skills'),shop=el('div','shop'),keys=el('div','pkeys');

    // the skills: a menu of their own (it takes the question's place, like the passives), opened by one button that shows how full each one is
    const usable=k=>R.ready(s,k)&&!(k==='cocoa'&&P.life>=R.maxHp(s))&&!(k==='fort'&&P.fort>0);
    const power=Object.keys(R.SKILLS).map(k=>{const f=el('i','fill'),small=el('small',''),b=button('skill wide '+k,[f,icon(k),el('span','lab',el('span','',t('skill_'+k)),el('span','what',t('does_'+k)),small)],()=>{
      if(!usable(k))return;s.charge[k]=0;R.questAdd(s,'skill');P.queue.push([k,k==='frost'?R.frostHit(s,P.streak):k==='blizzard'?R.blizzardHit(s,P.streak):0]);save();closePanel();side()});
      const mini=el('i','mini',icon(k),el('b',''));return{k,b,f,small,mini}});
    const menu=button('skill menu',[el('span','minis',...power.map(p=>p.mini)),el('span','lab',el('span','',t('skills')),el('small',''))],()=>panel===box?closePanel():openPanel(box));
    const box=el('section','shelf skillbox');box.hidden=true;skills.append(menu);
    const goods=['atk','spd','gold','word'].map(k=>{const a=el('span',''),c=el('small',''),b=button('buy '+k,[icon(k),el('span','lab',a,c)],()=>{if(R.buy(s,k)){Sound.play('buy');save();side()}});return{k,b,a,c}});
    shop.append(...goods.map(g=>g.b));
    // the passives: a list that takes the question's place while it is open
    const shelf=el('section','shelf'),list=el('div','passives'),opener=button('opener',[icon('star'),el('span','',t('passives'))],()=>panel===shelf?closePanel():openPanel(shelf));shelf.hidden=true;let held=0,rows=null,helpers=[];const turn=el('div',''),pages=pageFit(list,turn);
    const percent=x=>Math.round(x*100)+'%',pc=x=>(x<.01?(x*100).toFixed(2):Math.round(x*1000)/10)+'%',kind=A=>'gain_'+(A.kind==='heal'||A.kind==='gold'?A.kind:'damage');
    // what it does at this level, and at the next once it is owned: "Damage 70% → 80% of your hit", "Chance 7.5% → 8%"
    const gain=(A,l)=>t(kind(A),{n:l?percent(A.power(l))+' → '+percent(A.power(l+1)):percent(A.power(1))}),
      luckOf=(A,k,l)=>A.big?t('chance',{n:odds(R.bigChance(s,k))}):A.chance?t('chance',{n:l&&A.chance(l+1)>A.chance(l)?pc(A.chance(l))+' → '+pc(A.chance(l+1)):pc(A.chance(l||1))}):t('chanceFire');
    /* no preview: a passive is seen once it is bought (the still picture stays) */
    function picture(A,k){const c=el('canvas','thumb'),[at,x0,y0]=A.thumb,W=56,H=48,g=Stage.frame({events:[[0,'pass',k,A.big?1:2]]},at,P.look,'snowball'),p=c.getContext('2d');c.width=W;c.height=H;c.setAttribute('aria-hidden','true');for(let y=0;y<H;y++)for(let x=0;x<W;x++){p.fillStyle=g[y0+y][x0+x];p.fillRect(x,y,1,1)}return c}
    function fill(){
      rows=Object.entries(PASSIVES).map(([k,A])=>{const lv=el('small','lv'),now=el('span','gain'),luck=el('span','gain chance'),price=el('span',''),what=el('small','what'),b=button('buy',[what,el('span','cost',icon('gold'),price)],()=>{if(R.buyPass(s,k)){Sound.play('buy');P.show=k;save();side()}});
        const pic=el('div','see',picture(A,k));
        return{k,A,lv,now,luck,price,what,b,row:el('div','passive',pic,el('div','about',el('h3','',A.name[lang],lv),el('p','',t('pass_'+k)),luck,now),b)}});
      helpers=Object.keys(R.HELP).map(k=>{const lv=el('small','lv'),now=el('span','gain'),price=el('span',''),b=button('buy',[icon('gold'),price],()=>{if(R.buyHelp(s,k)){Sound.play('buy');save();side()}});
        return{k,lv,now,price,b,row:el('div','passive',el('div','thumb help',icon({time:'clock',ice:'frost',save:'shield'}[k])),el('div','about',el('h3','',t('help_'+k),lv),el('p','',t('helps_'+k)),now),b)}});
      const pet=petDoes(s.pet,lang),petRow=pet?[el('h2','',t('petHelp')),el('p','every petrow',el('b','',LOOK_NAMES.pet[s.pet][lang]+': '),pet)]:[];
      list.replaceChildren(el('h2','',t('anyHit')),el('p','every',t('anyHow')),...rows.filter(x=>!x.A.big).sort((a,b)=>a.A.price-b.A.price).map(x=>x.row),el('h2','',t('bigMoves')),el('p','every',t('bigHow')),...rows.filter(x=>x.A.big).sort((a,b)=>a.A.price-b.A.price).map(x=>x.row),el('h2','',t('helpers')),...helpers.map(x=>x.row),...petRow);pages.split();
    }
    const scene=()=>Math.max(0,P.scene-P.t)*50;
    let panel=null; // the open panel: the passives (shelf), the skills (box), or none. The clock waits while one is open.
    function openPanel(x){if(panel===x)return;if(panel){panel.hidden=true}else{held=P.deadline?Math.max(1,P.deadline-Date.now()-scene()):0;P.deadline=0}panel=x;
      if(x===shelf){if(!rows)fill();else pages.split()}x.hidden=false;opener.setAttribute('aria-expanded',String(x===shelf));menu.setAttribute('aria-expanded',String(x===box));root().classList.add('shopping');side()}
    function closePanel(){if(!panel)return;panel.hidden=true;panel=null;opener.setAttribute('aria-expanded','false');menu.setAttribute('aria-expanded','false');root().classList.remove('shopping');if(held&&P.phase==='ask')P.deadline=Date.now()+held+scene();held=0;fitted=false;if(P.phase==='ask'&&P.q.k==='type'){const i=ask.querySelector('.answer');if(i)i.focus({preventScroll:true})}}
    const root=()=>arena.parentNode;opener.setAttribute('aria-expanded','false');menu.setAttribute('aria-expanded','false');shelf.append(list,turn,button('main',t('backToWords'),closePanel));
    box.append(el('h2','',t('skills')),el('p','every',t('skillsHow')),el('div','skilllist',...power.map(p=>p.b)),button('main',t('backToWords'),closePanel));
    const put=(e,v)=>{if(e.textContent!==v)e.textContent=v},size=(b,v)=>{const w=Math.round(Math.max(0,Math.min(1,v))*1000)/10+'%';if(b.style.width!==w)b.style.width=w};
    function side(){
      let ready=0,opened=0;for(const{k,b,f,small,mini}of power){const S={need:R.skillNeed(s,k)},open=s.level>=R.skillAt(s,k),go=usable(k);b.disabled=!go;b.classList.toggle('full',go);size(f,open?s.charge[k]/S.need:0);
        put(small,!open?t('atLevel',{n:R.skillAt(s,k)}):go?t('use_'+k):k==='fort'&&P.fort>0?t('fortUp',{n:P.fort}):R.ready(s,k)?t('healthFull'):Math.min(s.charge[k],S.need)+' / '+S.need);
        mini.hidden=!open;mini.classList.toggle('on',go);size(mini.lastChild,open?s.charge[k]/S.need:0);if(open)opened++;if(go)ready++}
      menu.classList.toggle('full',ready>0);menu.disabled=!opened;put(menu.querySelector('.lab small'),!opened?t('atLevel',{n:R.SKILLS.frost.level}):ready?t('readyN',{n:ready}):t('charging'));
      for(const{k,b,a,c}of goods){const n=R.cost(s,k),top=n===Infinity,name=k==='word'?t('up_word')+' ×'+R.answerX({up:{word:s.up.word+1}}):t('up_'+k)+' '+(top?t('max'):s.up[k]+1);b.disabled=s.gold<n;put(a,name);put(c,top?'':short(n));b.setAttribute('aria-label',top?name:name+', '+t('price',{n:short(n)}))}
      opener.classList.toggle('can',Object.keys(PASSIVES).some(k=>s.gold>=R.passCost(s,k))||Object.keys(R.HELP).some(k=>!R.helpFull(s,k)&&s.gold>=R.helpCost(s,k)));
      if(!shelf.hidden)for(const{k,lv,now,price,b}of helpers){const l=s.help[k]||0,H=R.HELP[k],full=R.helpFull(s,k),c=R.helpCost(s,k),say=x=>t('gives_'+k,{n:H.n(x)});b.disabled=full||s.gold<c;put(price,full?t('most'):short(c));b.setAttribute('aria-label',t('help_'+k)+', '+(full?t('most'):t('price',{n:short(c)})));put(lv,l?t('level',{n:l}):'');put(now,!l?say(1):full?say(l):say(l)+' →\u00a0'+H.n(l+1))}
      if(rows&&!shelf.hidden){for(const{k,A,lv,now,luck,price,what,b}of rows){const l=s.pass[k]||0,c=R.passCost(s,k);put(luck,luckOf(A,k,l));b.disabled=s.gold<c;put(price,short(c));put(what,t(l?'lvUp':'learn'));
        b.setAttribute('aria-label',t(l?'lvUp':'learn')+': '+A.name[lang]+', '+t('price',{n:short(c)}));put(lv,l?t('level',{n:l}):'');put(now,gain(A,l))}}
      put(purse.lastChild,short(s.gold)+(s.double>0?' ×2':''));put(level,t('level',{n:s.level}));size(xp.fill,s.xp/R.need(s.level));
      const c=R.bigTotal(s);luck.hidden=!c;if(c!==odd){put(luck.lastChild,odds(c));luck.setAttribute('aria-label',t('bigMoves')+' '+odds(c));if(odd&&c>odd&&!still){luck.classList.remove('up');void luck.offsetWidth;luck.classList.add('up')}odd=c}
      const boss=bossNow();put(stage,t('stage',{n:s.stage})+'\n'+(s.grind?t('training'):boss?t('boss'):s.kills+'/'+R.perStage(s)));again.hidden=!s.grind;if(oldChip){const lock=locked();oldChip.hidden=!lock&&!canOld();oldChip.classList.toggle('on',!lock&&!!s.old);put(oldChip.lastChild,lock?t('goldLock',{n:known(),m:P.pool.length}):t(P.whole?s.old?'goldIsOn':'goldIsOff':s.old?'oldIsOn':'oldIsOff'))}arena.classList.toggle('boss',!raid&&boss);
      put(streak,P.streak>1?t('streak',{n:P.streak})+' ×'+R.mult(P.streak,raid?null:s).toFixed(1):'');streak.classList.toggle('on',P.streak>1);
    }

    // ---- questions
    // a Japanese meaning on an answer button: shrinks a little to stay on one line, and if it must wrap, only between
    // its parts (after 、), never in the middle of a word. --n is the longest part's width in characters.
    const jaLabel=text=>{const e=el('span','lab ja',text.replace(/([〜～])/g,'$1\u2060')),n=Math.max(...text.split(/[、,]/).map(p=>[...p].reduce((a,c)=>a+(c.charCodeAt(0)<0x2000?.55:1),0)));e.style.setProperty('--n',Math.max(4,n).toFixed(2));return e};
    // after a miss, the given word and the right one stand side by side. Two long ones have no room for that: then each has a line of its own
    const sideBySide=()=>{const d=ask.querySelector('.told.two');if(!d||!d.clientWidth)return;d.classList.add('short');const r=d.querySelector('.right'),a=d.querySelector('.answer-word'),g=d.querySelector('.gave');
      if(a.scrollWidth>a.clientWidth+1||r.scrollWidth>r.clientWidth+1||r.getBoundingClientRect().right>d.parentNode.getBoundingClientRect().right+1||g&&g.scrollWidth>g.clientWidth+1)d.classList.remove('short')};
    // the text is made to fit again whenever its room changes, as when a keyboard opens. fitted: the height it was made for
    let fitted=false;const fit=()=>{const p=ask.querySelector('.prompt');if(p&&p.clientHeight!==fitted)sideBySide();if(p&&p.clientHeight!==fitted&&(p.classList.remove('dense'),fitBox(p))){fitted=p.clientHeight;if(p.scrollHeight>p.clientHeight+1){p.classList.add('dense');fitBox(p)} // too many meanings for a small card: one after another instead of a line each
      for(const b of ask.querySelectorAll('.choice')){const l=b.querySelector('.lab');l.style.fontSize='';const f=parseFloat(getComputedStyle(l).fontSize),u=parseFloat(getComputedStyle(document.documentElement).fontSize);const parts=l.textContent.split(/[、,]/).length,lines=()=>Math.round(l.offsetHeight/(parseFloat(getComputedStyle(l).lineHeight)||1e9)); // a line for each part, so no word breaks in the middle
      for(let z=1;z>.6&&(l.offsetHeight>b.clientHeight-u*.55||l.scrollWidth>l.clientWidth+1||z>.76&&f*z>13.8&&lines()>parts);z-=.06)l.style.fontSize=f*z+'px'}}},refit=()=>{if(ask.isConnected)fitted=false;else removeEventListener('resize',refit)};addEventListener('resize',refit);
    const clear=()=>{clearTimeout(P.wait)};
    function next(){
      clear();const pool=P.pool||WORDS,keep=Math.min(8,pool.length-1),last=keep>0?P.recent.slice(-keep):[],[n,check]=oldOn()?R.pickOld(s,pool,P.older,P.recent,Math.random,Date.now()):[R.pick(s,pool,last,Math.random),false];P.recent=P.recent.concat(n).slice(-8);P.q=check?{n,k:'type',time:R.TIME.type,check:R.checks(s,n)+1}:R.question(s,n,WORDS,SENTENCES,Math.random);P.phase='ask';P.hint=null;
      const mode=Prefs.get().clock;P.q.time=R.seconds(s,P.q)*(mode==='slow'?2:1);P.noClock=mode==='off'; // the ⚙ settings: twice the time, or none
      P.ice=P.timed&&R.frozen(s);if(P.ice)Sound.play('sparkle');
      P.deadline=0;if(P.timed&&!P.ice&&!P.noClock){const ms=P.q.time*1000;if(!panel)P.deadline=Date.now()+ms+scene();else held=ms}draw();
    }
    function done(given){
      if(P.phase!=='ask'||panel)return;const q=P.q,ok=q.k==='type'?QuizCore.typedRight(word.get(q.n),given||''):given===q.n,late=given===null;
      P.miss=ok?0:(P.miss||0)+1;P.phase=ok?'right':'wrong';Sound.play(ok?'right':late?'late':'wrong',P.streak+1);P.given=given;const kept=!ok&&P.streak>1&&R.useGuard(s);P.streak=ok?P.streak+1:kept?P.streak:0;if(kept)P.news.push(['streakSaved',{n:P.streak}]);if(ok&&P.streak%PASSIVES.fire.every===0)P.fifth=true;P.deadline=0;P.timed=!late;
      const had=R.stars(s,q.n),could=canOld(),out=earning(()=>R.answer(s,q,ok,P.streak,Date.now()));P.gained=R.stars(s,q.n)>had;save();if(Prefs.get().auto)Say.word(word.get(q.n).w);
      if(out.levels){P.life=R.maxHp(s);P.news.push(['levelUp',{n:s.level}])}for(const k of out.skills)P.news.push(['newSkill',{x:TEXT['skill_'+k]}]);
      if(P.gained&&R.stars(s,q.n)===3)P.news.push(['wordMastered',{w:word.get(q.n).w}]);if(q.check)P.news.push(!ok?['goldMiss',{}]:out.check>=R.GOLD_DAYS.length?['wordGolden',{w:word.get(q.n).w,n:R.golden(s)}]:['goldStep',{n:out.check,d:R.GOLD_DAYS[out.check]}]);if(!could&&canOld()){P.offer=true;if(s.old)P.news.push([P.whole?'goldOn':'oldOn',{}])}if(ok&&[10,25,50,100].includes(P.streak))P.news.push(['streak'+P.streak,{}]);
      if(raid){raid.answer(ok);if(ok)P.wait=setTimeout(()=>{if(ask.isConnected&&raid.on())next()},650)}
      else if(ok){const x=R.critical(s,Math.random()),hit=R.wordHit(s,P.streak)*x,w=P.queue.find(x=>x[0]==='word'),b=P.mon;P.life=Math.min(R.maxHp(s),P.life+R.maxHp(s)*R.healOf(s));if(w){w[1]+=hit;w[2]=w[2]||x>1}else P.queue.push(['word',hit,x>1]);
        const bolt=R.petHas(s,'bolt');if(bolt&&(P.bolt=(P.bolt||0)+1)%bolt===0)P.petHit=['thunder',R.BOLT];if(R.petHas(s,'star')&&b&&b.boss&&!b.star){b.star=true;P.petHit=['star',R.STAR]}P.wait=setTimeout(()=>{if(ask.isConnected)next()},650)}
      else P.owed=P.missed=true;
      draw();side();
      if(ok){Cheer.sparks(ask.querySelector('.choice.good')||ask.querySelector('.answer'),{n:P.streak>=10?16:10,wide:.4,colors:P.streak>=10?Cheer.PARTY:Cheer.GOLD});if(P.gained)Cheer.sparks(ask.querySelector('.stars-left'),{n:8,power:.7});streak.classList.remove('hop');if(P.streak>1){void streak.offsetWidth;streak.classList.add('hop')}}
    }
    function draw(){
      const q=P.q,w=word.get(q.n),over=P.phase!=='ask',S=q.k==='blank'&&sent.get(q.n),kids=[];
      const star=el('span','stars-left','★'.repeat(R.stars(s,q.n))+'☆'.repeat(3-R.stars(s,q.n)));star.setAttribute('aria-label',t('wordStars',{n:R.stars(s,q.n)}));if(over&&P.gained)star.classList.add('gained');
      // after two misses in a row a hint is offered: two wrong choices go, or more letters of the word show. Its place is kept, so nothing moves
      const tip=button('mini hint',t('hint'),()=>{if(P.phase!=='ask'||P.hint)return;P.hint=q.k==='type'?'letters':QuizCore.shuffle(q.c.filter(n=>n!==q.n),Math.random).slice(0,2);Sound.play('sparkle');tip.disabled=true;hinted()});
      tip.style.visibility=!over&&!q.check&&(P.miss||0)>=2?'':'hidden';if(R.isGolden(s,q.n))star.classList.add('golden');tip.disabled=!!P.hint;
      kids.push(el('div','ask-top',clock,el('div','line',el('h1',q.check?'gold':'',q.check?t('askGold',{n:q.check}):t('ask_'+q.k)),tip,star)));
      const body=el('div',''),reply=el('div','reply');
      if(q.k==='ej')body.append(el('div','word-line',Object.assign(el('p','word-big',w.w),{lang:'en'}),Say.button(w.w,t('hear',{x:w.w}))));
      else if(S){const[a,b]=S.en.split('____'),e=el('p','en',a,el('span','blank',over?w.w:' '),b),j=el('p','ja',S.ja);e.lang='en';j.lang='ja';body.append(e,j)}
      else body.append(meanings(w));
      kids.push(el('div','prompt',body),reply);
      if(q.k==='type'){
        const inp=el('input','answer');Object.assign(inp,{type:'text',autocomplete:'off',spellcheck:false,maxLength:40,enterKeyHint:'go',disabled:over,value:over?(P.given||''):''});
        for(const[k,v]of[['autocorrect','off'],['autocapitalize','none'],['lang','en'],['aria-label',t('typeIt')]])inp.setAttribute(k,v);
        const go=Object.assign(el('button','main',t('answerIt')),{type:'submit',disabled:true});inp.oninput=()=>{go.disabled=!inp.value.trim()};
        body.append(el('p','slots',QuizCore.slots(P.hint&&!over?{...w,h:Math.min(QuizCore.letters(w)-1,(w.h||1)+2)}:w).map(c=>el('span',c==='_'?'gap':'',c===' '?' ':c==='_'?'':c))));const pad=over?null:Keys.make(inp,lang),f=el('form','typed',inp,go,button('plain',t('skip'),()=>done('')));keys.replaceChildren(...(pad?[pad]:[]));
        f.onsubmit=e=>{e.preventDefault();if(inp.value.trim())done(inp.value.trim())};inp.classList.toggle('good',P.phase==='right');reply.append(f);if(!over)setTimeout(()=>inp.isConnected&&inp.focus({preventScroll:true}));
      }else{
        const opts=q.c.map((n,i)=>{const b=button('choice k'+i+((q.k==='ej'&&R.brief(word.get(n)).length>7)?' tight':''),[el('span','key',i+1),q.k==='ej'?jaLabel(R.brief(word.get(n))):wordLabel(word.get(n).w)],()=>done(n));b.lang=q.k==='ej'?'ja':'en';b.disabled=over;if(over&&n===q.n)b.classList.add('good');else if(over&&n===P.given)b.classList.add('bad');return b});
        reply.append(el('div','choices',opts));
      }
      function hinted(){
        if(q.k==='type'){const p=reply.parentNode&&ask.querySelector('.slots');if(p)p.replaceChildren(...QuizCore.slots({...w,h:Math.min(QuizCore.letters(w)-1,(w.h||1)+2)}).map(c=>el('span',c==='_'?'gap':'',c===' '?' ':c==='_'?'':c)))}
        else for(const b of ask.querySelectorAll('.choice'))if(P.hint.includes(q.c[[...b.parentNode.children].indexOf(b)])){b.disabled=true;b.classList.add('out')}
      }
      if(P.phase==='wrong'){
        // the answer takes the place of the choices, so the card never changes size
        const b=button('main',t('next'),next),mine=P.given===null?t('timeUp'):P.given===''?'':q.k==='type'?P.given:q.k==='ej'?R.brief(word.get(P.given)):word.get(P.given).w;b.dataset.focus='';
        const ja=q.k==='ej',word_=el('b','answer-word',ja?R.brief(w).replace(/([〜～])/g,'$1\u2060'):w.w);word_.lang=ja?'ja':'en';
        reply.replaceChildren(el('div','told'+(ja?'':' short two'),mine&&el('p','gave',el('span',P.given===null?'late':'mine',mine)),el('p','right',word_,Say.button(w.w,t('hear',{x:w.w}))),b));
      }
      ask.classList.toggle('ok',P.phase==='right');ask.classList.toggle('no',P.phase==='wrong');if(q.k!=='type'||over)keys.replaceChildren();if(ask.parentNode)ask.parentNode.classList.toggle('keyed',!!keys.firstChild);ask.replaceChildren(...kids);if(P.hint&&!over&&q.k!=='type')hinted();const f=ask.querySelector('[data-focus]');if(f&&ask.isConnected)f.focus({preventScroll:true});
      fitted=false;fit()
    }

    // The fight is ST_W wide. When its box is taller than that (a square box on a sideways tablet or a computer), the picture
    // grows taller rather than being cut at the sides, where the hero and the monster stand: the scene sits at the bottom and
    // the sky goes on above it. A wider box is cut at the top, as before. The marker follows the hero's real place.
    let tall=ST_H,shape='';
    function stretch(){
      const w=arena.clientWidth,h=arena.clientHeight;if(!w||!h)return;
      const H=Math.max(ST_H,Math.min(ST_H*3,Math.round(ST_W*h/w))),cut=H>ST_H?1:Math.round(ST_W*h/w/ST_H*1000)/1000; // cut: the share of the scene's height in view when the top is cut
      if(H+'/'+cut===shape)return;shape=H+'/'+cut;
      if(H!==tall){tall=H;canvas.height=H;img=pen.createImageData(ST_W,H);px=new Uint32Array(img.data.buffer)}
      mark.style.bottom=(ST_H-ST_G-6)/(H>ST_H?H:ST_H*cut)*100+'%';mark.style.height=58/(H>ST_H?H:ST_H*cut)*100+'%';
    }
    // above a roof there is no sky: the scene's own upper part (LANDS_UP), drawn once for each height. A boss who brings his own sky still has it to the top
    let upFor='',upPx=null;
    function above(g,top){
      const a=area(),up=LANDS_UP[a];if(!up)return false;const id=a+'/'+top;
      if(id!==upFor){upFor=id;const land=Array.from({length:ST_H},()=>Array(ST_W).fill('#000000'));LANDS[a]({g:land,p:(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&land[y]&&x>=0&&x<ST_W)land[y][x]=c},rand:fxRand,W:ST_W,H:ST_H,G:ST_G});
        const rows=Array.from({length:top},()=>land[0].slice());up({p:(x,y,c)=>{x=Math.round(x);y=Math.round(y)+top;if(c&&rows[y]&&x>=0&&x<ST_W)rows[y][x]=c},rand:fxRand,W:ST_W,H:top,G:ST_G,land});
        upPx={px:Uint32Array.from(rows.flat(),num),row:land[0]}}
      let same=0;for(let x=0;x<ST_W;x++)if(g[0][x]===upPx.row[x])same++;if(same<ST_W*.3)return false;px.set(upPx.px,0);return true;
    }
    // the sky above the scene: its top colour carried up, with stars on a night sky and snow falling through
    function sky(g,t){
      const top=ST_H<tall?tall-ST_H:0;if(!top)return 0;if(above(g,top))return top;const n={};let c=g[0][0];for(const v of g[0])if((n[v]=(n[v]||0)+1)>n[c])c=v;
      const k=num(c),dark=(k&255)+(k>>8&255)+(k>>16&255)<330;px.fill(k,0,top*ST_W);
      const dot=(x,y,col)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<ST_W&&y>=0&&y<top)px[y*ST_W+x]=num(col)};
      if(dark)for(let i=0;i<Math.round(top*ST_W/260);i++)dot(fxRand(i,40)*ST_W,fxRand(i,41)*top,(i+Math.floor(t/18))%7?(i%3?'#6f8fd0':'#b9cdf0'):'#ffffff');
      for(let i=0;i<Math.round(top/4);i++){const v=.35+fxRand(i,52)*.5;dot(fxRand(i,50)*ST_W+Math.sin(t/14+i)*4,(fxRand(i,51)*top+t*v)%top,v>.6?'#ffffff':'#b9cdf0')}
      return top;
    }
    let shown=0,wiped=P.wipe;
    function paint(){
      fit();if(P.offer&&P.phase==='ask'&&!raid){P.offer=false;if(ui.older)ui.older()}
      if(raid){raid.paint();P.rest=true;if(!raid.on())return side()}else fight();
      if(typeof Tour!=='undefined'&&Tour.active()){P.rest=true;if(P.deadline){P.paused=P.paused||Math.max(1,P.deadline-Date.now());P.deadline=Date.now()+P.paused}}else P.paused=0; // the clock waits while Mochi explains
      clock.style.visibility=P.noClock?'hidden':'';const left=P.deadline?(P.deadline-Date.now())/(P.q.time*1000):1;size(clock.fill,left);clock.classList.toggle('run',!!P.deadline);clock.classList.toggle('ice',P.phase==='ask'&&!!P.ice);clock.classList.toggle('low',!!P.deadline&&left<.3);
      if(P.deadline&&left<=0)done(null);
      const tick=raid?raid.now():P.t;if(P.news.length&&tick>shown){const[k,v]=P.news.shift();Sound.play({levelUp:'level',stageUp:'stage',newArea:'win',newGear:'gear',newSkill:'gear',bossLost:'lost',rest:'lost',visitLost:'lost',wordMastered:'mastered',wordGolden:'gear',worldsOpen:'gear',goldStep:'sparkle',streak10:'sparkle',streak25:'stage',streak50:'gear',streak100:'win',raidDown:'win'}[k]);toast.textContent=t(k,Object.fromEntries(Object.entries(v).map(([a,b])=>[a,Array.isArray(b)?b[lang]:b])));toast.classList.remove('in');void toast.offsetWidth;toast.classList.add('in');shown=tick+44}
      side();
    }
    function fight(){
      stretch();
      const g=Stage.frame({area:area(),wait:1,events:still?[]:P.ev,hide:mark.style.visibility==='hidden',empty:still&&!P.mon,fort:P.fort||P.fortAt!=null?P.fort||0:undefined,fortAt:P.fortAt},still?0:P.t,P.look,P.kind||'snowball');numbers(g);
      const top=sky(g,still?0:P.t);for(let y=0,i=top*ST_W;y<ST_H;y++)for(let x=0;x<ST_W;x++)px[i++]=num(g[y][x]);pen.putImageData(img,0,0);
      const m=P.mon;size(life.fill,P.life/R.maxHp(s));size(foe.fill,m?m.hp/m.max:0);if(m)put(foeName,named(m.kind)[lang]);fitName();if(m)rage.hidden=!m.boss;/* between two monsters the empty bar and the name wait where they are */if(m&&m.boss)size(rage.fill,P.owed?1:m.charge/R.BOSS_WAIT);P.rest=!!panel||P.phase==='wrong';
      if(P.wipe!==wiped){wiped=P.wipe;arena.classList.remove('swept');void arena.offsetWidth;arena.classList.add('swept')}
    }
    const timer=setInterval(()=>{if(!arena.isConnected||arena.closest('.leaving')){clearInterval(timer);clear();if(raid){raid.end();P.q=null}save();return}if(document.hidden)return;if(raid)raid.step();else step();paint()},50);
    if(raid){ // the class boss: its camp and its fights take turns (js/raid.js). The questions are only there in a fight
      const page=el('div','practice raid',arena,ask,raid.side,raid.skills,keys,button('exit',t('exit'),leave));
      Object.assign(rui,{next,banner,callOut,stop(){clear();P.q=null;P.phase='ask';P.deadline=0;P.news=[];P.offer=false;keys.replaceChildren();page.classList.remove('keyed');ask.replaceChildren()},mode(on){ask.hidden=!on}});
      rui.stop();raid.mode();paint();return page;
    }
    if(!P.q||P.phase!=='ask')next();else draw();
    paint();
    return el('div','practice'+(keys.firstChild?' keyed':''),arena,ask,skills,shop,keys,shelf,box,opener,button('exit',t('exit'),leave));
  }
  return{open,view,digits,reset(){P=null},peek:()=>P,canOld:()=>!!P&&canOld(),locked:()=>!!P&&locked()};
})();
