'use strict';
// The class boss: one giant boss for each class, which everybody hurts together. The rules are in practice-core.js (RAID) and the Sheet adds
// the damage up (sheet/Code.gs, raidLog). This is its screen, in two parts that take turns: the camp (the damage chart, the prize and
// the button to fight) and a fight of three minutes, with practice's question card (js/practice.js) under a bigger picture. Only this student and
// the classmates who are in a fight right now stand in the picture, and everything each of them does is seen on everybody's screen (js/live.js,
// a room for each class). Without that connection the student fights alone in the picture. Damage counts only through the Sheet either way.
const Raid=(()=>{
  const R=PracticeCore,X=R.RAID,still=matchMedia('(prefers-reduced-motion: reduce)').matches,TOP=5e7; // TOP: the most one fight can do, as in the Sheet (RAID_TOP)
  const classOf=n=>String(n).slice(0,2),named=k=>TEXT['mon_'+k]||['Boss','ボス'],pupil=n=>/^[12][1-3]\d\d$/.test(String(n));
  const prizeOf=k=>R.PRIZE[k].split(':'),prizeName=k=>{const[p,w]=prizeOf(k);return(LOOK_NAMES[p]||{})[w]||['Prize','ごほうび']};

  // ---- what the Sheet knows: {'11':{sum,who}} for the student's class, or every class for a teacher. The last one is kept on the device
  let data=null,sums=null,whose='',at=0,tried=0,asOf=0; // sums: every class's damage, from version 24 of the Sheet's script on. asOf: when the Sheet said so
  const COUNTED=RAID_ENDS+3e5; // the last fights may still be coming in for five minutes after the end: then the winner is named and the great prizes are given
  function kept(num){if(whose===num&&data)return data;const k=Store.get('raidnow');return k&&k.num===num?k.raid:null}
  async function get(num,age=60e3){
    if(num!==whose){const k=Store.get('raidnow');data=kept(num);sums=k&&k.num===num&&k.sums||null;asOf=k&&k.num===num&&k.at||0;whose=num;at=tried=0}
    if(!raidOpen()||!SHEET_URL||!num||Date.now()-at<age||Date.now()-tried<Math.min(age,8e3))return false;tried=Date.now();
    try{const r=await Store.post({act:'raid',num},20000);if(num!==whose||!r.ok||!r.raid)return false;data=r.raid;sums=r.sums||null;at=asOf=Date.now();Store.set('raidnow',{num,raid:data,sums,at});return true}catch(e){return false} // an older script in the Sheet says no: no class boss
  }
  // counts: the Sheet's script is new enough for New Winter (it keeps the highest stage)
  const counts=num=>{const b=Board.kept(num);return!!(b&&b.raid)};
  // the class with this student's own newest damage in it. Teachers' damage is not counted
  const classNow=(num,s,cls)=>{const D=kept(num),C=D&&D[cls];return C?R.raidClass(C,String(num),pupil(num)&&cls===classOf(num)?R.raidSum(s):null):null};
  const dues=(num,s)=>{const D=kept(num),C=D&&D[classOf(num)];return C&&pupil(num)?R.raidDue(s,C,String(num)):[]}; // from the Sheet's numbers alone: they are final once a boss has fallen
  // the class with the most damage of all, so also the most bosses; null while nobody knows. cls has done sum, which may be newer than the Sheet's
  function leader(cls,sum){if(!sums)return null;const S={...sums,[cls]:Math.max(sums[cls]||0,sum)},best=Object.keys(S).sort((a,b)=>S[b]-S[a]||a-b)[0];return S[best]>0?best:null}
  // the great prizes for the whole raid, once everything has been counted: from the Sheet's numbers of after that alone
  const finals=(num,s,go=R.raidFinal)=>{const D=kept(num),k=classOf(num),C=D&&D[k];if(!C||!sums||!pupil(num)||Date.now()<COUNTED||asOf<COUNTED)return[];return go(s,C,String(num),leader(k,0)===k)};
  // for the home button: which boss, its health, and whether a chest waits
  function state(num,s,cls){if(!raidOpen())return null;const C=classNow(num,s,cls);if(!C)return null;const b=R.raidAt(C.sum);return{...b,name:named(b.kind),open:dues(num,s).length+finals(num,s).length>0}}

  // ---- pictures: rows of colours become small canvases, cut to what is drawn, and are kept
  const u32=colourNumber,bake=rows=>paste(packPicture(rows));
  function paste(q){if(!q||!q.px)return null;const c=document.createElement('canvas');c.width=q.w;c.height=q.h;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(q.px.buffer),q.w,q.h),0,0);return{c,x:q.x,y:q.y}}
  const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

  // ui: also next() (ask the first word) and stop() (put the question away), callOut(passive) and banner(words) for the picture, wear(part,key)
  function fight(ui){
    const{el,button,t,lang,P,save,sync,teacher}=ui,s=P.s,me=String(P.num),canvas=el('canvas','');canvas.setAttribute('aria-hidden','true');
    // show: light, camera, pauses and the great effects (js/raid-show.js). fx: the small effects in the picture, sign: numbers and signs, over everything
    const show=RaidShow.make(canvas,{still}),flat=()=>{const c=document.createElement('canvas');c.width=RAID_W;c.height=RAID_H;const q=c.getContext('2d'),im=q.createImageData(RAID_W,RAID_H);return{c,px:new Uint32Array(im.data.buffer),put:()=>q.putImageData(im,0,0)}},fx=flat(),sign=flat();let fpx=fx.px;
    const dot=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<RAID_W&&y<RAID_H)fpx[y*RAID_W+x]=u32(c)};
    let ended=false,whole=false,cls=P.cls||classOf(me),T=0,ev=null,turn=0,wait=0,hurtAt=-99,flinch=-99,shown=0,boss=null,falling=0,due=[],nums=[],shots=[],asked=0,over=false,busy=false;
    P.scene=0;
    // a worker draws the poses (js/draw-help.js); hand is null where that does not work, and then this page draws them. Its pictures are of the boss (n: which boss it was asked for), or of a student (who: whose set of pictures)
    const sets=new Map();let sent=0,hand=DrawHelp.open(d=>{if(over)return;if(d.who)return void((sets.get(d.who)||{})[d.id]=paste(d));if(d.n!==boss.n)return;if(d.id==='land'){boss.back=paste(d);boss.sky=d.sky}else{if(d.mask)RAIDS[boss.kind].mask(RAIDS[boss.kind].moves[d.m][d.i][0],d.mask);boss.pics.set(d.id,paste(d))}},
      ()=>{if(!hand)return;hand.terminate();hand=null;for(const c of crowd)for(const k in c.pics)if(!c.pics[k])delete c.pics[k]});
    // ---- who stands in the picture: this student, and the classmates who are fighting now. Each has a seat of their own for as long as they stay
    let crowd=[],self=null;const looks={},SEATS=RaidStage.seats();
    function gather(){
      const b=Board.kept(P.num);for(const r of b?b.rows:[])if(classOf(r[0])===cls&&String(r[0])!==me)looks[r[0]]=r[5]; // the faces in the damage chart
      if(!self){const[x,y]=RaidStage.SEAT;self={id:me,mine:true,x,y,pics:{},seed:11,lag:2,act:null,in:-1}}if(JSON.stringify(self.look)!==JSON.stringify(P.look)){self.look=P.look;self.pics={}}
      order()}
    const order=()=>{crowd=[...mates.values(),self].sort((a,b)=>a.y-b.y||(a.mine?1:b.mine?-1:a.x-b.x));crew()};
    // the chip in the corner: how many are fighting, and what that gives. In the camp: what it would give with this student too
    let crewWas=0;const together=()=>mates.size+1,crew=()=>{const n=together(),p=Math.round(100*(R.raidCrew(n)-1));put(here.lastChild,on?t('raidCrew',{n,p}):t(mates.size?'raidHere':'raidHere0',{n:mates.size,p}));flag(here,'some',on||mates.size);
      if(on&&crewWas&&n>crewWas){Sound.play('sparkle');if(!still){here.classList.remove('up');void here.offsetWidth;here.classList.add('up')}}crewWas=on?n:0};
    // ---- the class's room. A student in a fight writes who (a code, look, how fast they swing) and act (what they just did, all their damage so
    // far, and what is wrong with them: i ice, d down, r reading a missed answer). Plain swings are not sent: every screen plays them by itself
    // The code stands for the student number, which never goes to Firebase itself: the classmates' screens know who is in the class and find the one it fits
    const codeOf=n=>{let a=0x9e3779b1,b=0x5f356495;for(const c of'eigo-raid-2026-'+n){const k=c.charCodeAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(a>>>0).toString(36)+(b>>>0).toString(36)};
    const codes=new Map(),numOf=code=>{if(!codes.has(cls+'00'))for(let i=0;i<100;i++){const n=cls+String(i).padStart(2,'0');codes.set(n,1);codes.set(codeOf(n),n)}const n=codes.get(String(code));return typeof n==='string'?n:''};
    const mates=new Map(),ahead={};let room=null,roomOf='',unhear=null,joinAt=0,told=0,said=[],seq=0,trouble_='';
    function join(){
      if(roomOf!==cls)leave();if(room||typeof Live==='undefined'||raidOver()||Date.now()-joinAt<30e3)return;joinAt=Date.now();const want=roomOf=cls;
      Live.online().then(ok=>{if(!ok||over||roomOf!==want||room)return;room=Live.cloud('raid-'+want);unhear=room.on(heard);for(const[i,v]of room.all())if(v.who)heard(i,'who',v.who);if(on)hello()}).catch(()=>{})}
    function leave(){if(unhear)unhear();if(room)room.close();room=unhear=null;roomOf='';joinAt=0;mates.clear();for(const n in ahead)delete ahead[n]}
    const hello=()=>{if(!room||teacher)return;told=0;said=[];room.set('act',{s:++seq,k:[],t:R.raidSum(s).dmg,m:''});room.set('who',{n:codeOf(me),l:P.look,w:R.swing(s)})},bye=()=>{if(!room||teacher)return;tell(true);room.set('who',null);room.set('act',null)};
    // sends what happened since the last time: at once when something did (at most twice a second), else every three seconds
    function tell(now){if(!room||teacher||!on&&!now)return;const m=ice?'i':down?'d':rest()?'r':'',gap=Date.now()-told;if(!now&&gap<(said.length||m!==trouble_?500:3000))return;told=Date.now();trouble_=m;room.set('act',{s:++seq,k:said.splice(0,8),t:R.raidSum(s).dmg,m});said=[]}
    const say_=k=>{if(on&&said.length<8)said.push(k)};
    function heard(id,part,v){
      const c=mates.get(id);if(part===null||part==='who'&&!v)return c&&go(c,id);
      if(part==='who'){const n=numOf(v.n);if(!pupil(n)||classOf(n)!==cls||n===me)return;const look=cleanLook(v.l),w=Math.max(6,Math.min(40,+v.w||20));if(c&&c.num===n){if(JSON.stringify(c.look)!==JSON.stringify(look)){c.look=look;c.pics={}}c.w=w;return}
        for(const[i,x]of mates)if(x.num===n||i===id)go(x,i,true);const used=new Set([...mates.values()].map(x=>x.seat)),seat=SEATS.findIndex((_,i)=>!used.has(i));if(seat<0)return;const[x,y]=SEATS[seat];
        mates.set(id,{id,num:n,look,w,seat,x,y,pics:{},seed:seat*37%90,lag:Math.round((1-x/190)*8),act:null,in:-1,owe:0,next:T+20+seat*3%w,todo:[],m:'',s:0});looks[n]=looks[n]||look;order();const a=room.all().get(id);if(a&&a.act)told_(mates.get(id),a.act,true);return}
      if(part==='act'&&v&&c)told_(c,v,false)}
    // what one classmate sent. quiet: they were here before this screen was, so their damage so far is not news
    function told_(c,v,quiet){if(+v.s<=c.s)return;c.s=+v.s;c.m=['i','d','r'].includes(v.m)?v.m:'';const C=(kept(P.num)||{})[cls],had=C&&C.who[c.num]?C.who[c.num][0].reduce((a,x)=>a+(x||0),0):0;
      ahead[c.num]=Math.max(ahead[c.num]||0,Math.min(+v.t||0,had+TOP));const more=Math.max(0,total()-shown-owed());if(quiet)shown+=more,fall();else{c.owe+=more;if(Array.isArray(v.k))c.todo.push(...v.k.slice(0,8).map(String));if(c.todo.length>8)c.todo.splice(0,c.todo.length-8)}}
    const owed=()=>{let n=0;for(const c of mates.values())n+=c.owe;for(const d of due)n+=d[2]||0;return n},pay=(c,part)=>{const v=c.owe<60||part===1?c.owe:Math.round(c.owe*part);c.owe-=v;return v};
    // their fight is over, or they lost the connection: they cheer and walk off
    function go(c,id,now){mates.delete(id);shown+=c.owe;c.owe=0;if(!now&&!still&&c.in>=0){c.out=T+14;c.act=[T,'victory'];goers.push(c)}order();fall()}
    let goers=[];
    const mine=()=>self;
    // the pose of one character now: [name, step]
    function posing(c){if(still)return['idle',0];if(c.mine&&down)return['hurt',1];if(c.mine?ice:c.m==='i')return['idle',0];if(!c.mine&&c.m==='d')return['hurt',1];const k=T-hurtAt-c.lag;if(k>=0&&k<10)return['hurt',Math.min(1,HERO_MOVES.hurt.length-1)]; // lag: an attack sweeps over the class from the boss's side
      if(c.act){const l=HERO_MOVES[c.act[1]],i=RaidStage.at(l,T-c.act[0]);if(i>=0)return[c.act[1],i];c.act=null}
      const l=HERO_MOVES.idle,n=RaidStage.len(l);return['idle',RaidStage.at(l,(T+c.seed)%n)]}
    const picOf=(c,[m,i])=>{const k=m+i;if(!(k in c.pics)){if(hand){if(!c.pics.who)sets.set(c.pics.who=++sent,c.pics);c.pics[k]=null;hand.postMessage({who:c.pics.who,look:c.look,m,i})}else c.pics[k]=bake(heroPixels(c.look,HERO_MOVES[m][i][0]))}return c.pics[k]||c.pics.idle0||null};

    // ---- the boss: its art loads after the page (js/later.js), so it may arrive a moment late
    function meet(n){const kind=X.bosses[n%X.bosses.length];if(boss)for(const p of boss.pics.values())if(p)p.c.width=0;boss={n,kind,B:null,pics:new Map(),back:null,todo:[]};mood();ev=null;falling=0;wait=0;coming=null;nextHit=Math.max(nextHit,X.warn+60)}
    // low: less than half its health was left before this student came, so it is angry already
    function mood(){const a=R.raidAt(shown);boss.low=a.n===boss.n&&a.left<a.hp/2;show.boss(boss.kind)}
    function ready(){
      if(boss.B)return true;const B=RAIDS[boss.kind];if(!B)return false;const all=l=>l.flatMap(m=>B.moves[m].map((_,i)=>[m,i])),todo=still?[['idle',0]]:all(['arrive','idle','hurt',...Object.keys(B.hits),'escape']);
      if(hand){if(!boss.asked){boss.asked=true;hand.postMessage({key:boss.kind,raid:true,src:DrawHelp.files().find(f=>f.endsWith('/raid/'+boss.kind+'.js')),n:boss.n,todo})}if(!boss.pics.has(still?'idle0':'arrive'+Math.min(9,B.moves.arrive.length-1)))return false}
      else{const g=RaidStage.land(B);boss.back=bake(g);boss.sky=g[0][4];boss.todo=todo}boss.B=B;ev=[T,'arrive'];later(RaidShow.BOSS[boss.kind].name,()=>{if(boss.B===B)card(t('raidBoss',{n:boss.n+1}),boss.kind)});if(!over)Sound.play('boss');return true}
    // its name, across the picture: in this language, and small in the other one
    const title=el('div','rtitle');title.setAttribute('aria-hidden','true');function card(top,kind,won){const x=named(kind),big=won?top:x[lang],C=RaidShow.BOSS[kind].C;title.className='rtitle';title.replaceChildren(el('small','',won?x[lang]:top),el('b','',big),el('span','',won?'':x[1-lang]));for(const[k,v]of[['--c1',C[1]],['--c2',C[2]],['--c3',C[3]]])title.style.setProperty(k,v);void title.offsetWidth;title.classList.add('on');title.classList.toggle('won',!!won)}
    const art=(m,i)=>{const id=m+i;if(!boss.pics.has(id)){if(hand){for(let j=i;j>=0;j--)if(boss.pics.has(m+j))return boss.pics.get(m+j);return boss.pics.get('idle0')} // not drawn yet: the pose before it
      boss.pics.set(id,bake(boss.B.draw(boss.B.moves[m][i][0])))}return boss.pics.get(id)};
    const calm=()=>!ev||ev[1]==='hurt'||T-ev[0]>=RaidStage.len(boss.B.moves[ev[1]]);

    // ---- damage. shown: the class's damage the picture has counted so far; classmates' new damage is spread over the time until the next look
    const later=(d,f)=>due.push([T+d,f]);
    function land(v,own,c,big,kind='free'){shown+=v;if(!boss.B)return;show.hit(kind,kind==='free'||kind==='word'?null:c,own);const[x,y]=boss.B.weak,w=String(Math.round(v)).length>6?R.short(v):String(Math.round(v));
      if(own){nums.push([T,w,x-6+fxRand(T,7)*12,y-14-fxRand(T,8)*10,big||1,c||'#ffffff']);if((big||1)>1&&calm()&&!falling&&!coming&&T-flinch>70){flinch=T;ev=[T,'hurt']}}else nums.push([T,w,x-18+fxRand(T,3)*36,y-4-fxRand(T,4)*16,1,'#a6e8ff']);
      shots.push({at:T,x:x+(own?fxRand(T,9)*8-4:fxRand(T,3)*24-12),y:y+(own?0:fxRand(T,5)*20-10),pop:own&&big>1?2:1,c});fall()}
    function fall(){if(falling||!boss.B||R.raidAt(shown).n<=boss.n)return;coming=null;ev=[T,'escape'];falling=T+Math.max(boss.B.gone||0,RaidStage.len(boss.B.moves.escape))+12;show.fall();later(26,()=>card(t('raidFell'),boss.kind,true));Sound.play('win');P.news.push(['raidDown',{x:named(boss.kind)}]);for(const c of crowd)later(Math.floor(fxRand(c.seed,9)*14),()=>{c.act=[T,'victory']})}
    // a mythic weapon in its final form throws its own companion (js/wear/myth-awake.js)
    const finalOf=c=>{const w=c.look&&c.look.weapon;return typeof MythAwake!=='undefined'&&/w3/.test(c.look&&c.look.evo||'')?MythAwake.of(w):null};
    const toss=(c,own,col,dy=0)=>{if(!still)shots.push({at:T,m:finalOf(c),from:[c.x+16,c.y-22],to:boss.B?[boss.B.weak[0],boss.B.weak[1]+dy]:[240,90],own,c:col})};
    // what a classmate does, seen from here: the swings in between, a right answer, a skill, a passive. v: the damage that lands with it
    const lands=(d,v,c,big,kind)=>due.push([T+d,()=>land(v,false,c,big,kind),v]);
    function swings(c){if(c.m||c.todo.length||T<c.next)return;c.next=T+c.w;if(still)return land(pay(c,.4),false);c.act=[T,'attack'];later(2,()=>toss(c,false));lands(9,pay(c,.4))}
    function plays(c){const k=c.todo[0];if(!k||T<c.next-c.w+6)return;c.todo.shift();c.next=T+c.w+10;const p=k[0]==='p'&&PASSIVES[k.slice(2)];if(still)return land(pay(c,.7),false);
      if(k==='w'){c.act=[T,'attack'];later(4,()=>toss(c,false,'#ffe27a'));lands(10,pay(c,.8),'#ffe27a',1,'word')}
      else if(k==='f'){c.act=[T,'attack'];for(let i=0;i<5;i++)later(6+i*2,()=>toss(c,false,'#a6e8ff',i*12-24));lands(20,pay(c,1),'#a6e8ff',2,'frost')}
      else if(k==='b'){c.act=[T,'attack'];for(let i=0;i<5;i++)later(8+i*6,()=>{for(const o of[-26,0,26])shots.push({at:T,from:[190+i*22+o,-10],to:[weak()[0]+o*.6,weak()[1]],c:'#d9f4ff'});if(i)show.hit('snowfall',null,false)});lands(26,pay(c,1),'#d9f4ff',2,'snowfall')}
      else if(k==='c'||k==='t')c.act=[T,'victory'];
      else if(p){const col=(p.col||['','','#ffe27a'])[2];if(p.kind==='heal'||p.kind==='gold')c.act=[T,'victory'];else if(p.big){c.act=[T,'victory'];show.hit('charge',col,false);for(let i=0;i<9;i++)later(8+i*2,()=>shots.push({at:T,from:[weak()[0]-70+i*17,-8],to:weak(),c:col}));lands(28,pay(c,1),col,2,'big')}else{for(let i=0;i<3;i++)later(3+i*3,()=>toss(c,false,col,i*10-10));lands(15,pay(c,.6),col,1,'passive')}}}
    const weak=()=>boss.B?boss.B.weak:[240,90];
    // the class's damage: what the Sheet has, this student's own newest, and what the classmates in the room say they have done since
    const liveNow=()=>{const C=classNow(P.num,s,cls);if(C)for(const n in ahead){const w=C.who[n]||[[],[],0],more=ahead[n]-w[0].reduce((a,x)=>a+(x||0),0);if(more>0){C.who[n]=w;R.raidAdd(w,C.sum,more,Math.max(1,w[2]));C.sum+=more}}return C},total=()=>{const C=liveNow();return C?C.sum:0};
    // asks the Sheet for the class's newest damage, after sending this student's own
    async function look(now){
      if(busy)return;busy=true;asked=Date.now();if(sync)await sync(!!now);await get(P.num,now?0:20e3);if(!over)await Board.get(P.num);busy=false;if(over)return;
      gather();camp();const left=total()-shown-owed();if(left>0){shown+=left;fall()} // damage of classmates who are not in the room: the bar goes down, nobody is made up for it
    }
    const AGAIN=40e3;

    // ---- the fight. Its rules are the ones tools/dps.js plays (raid), so a change here belongs there too
    let on=false,key='',left=0,madAt=0,queue=[],free=0,auto=0,moves=0,ice=false,down=0,mute=0,fort=0,nextHit=0,nth=0,coming=null,stat=null;
    const log=()=>s.boss.log[key]||(s.boss.log[key]=[0,0,X.secs]),day=ui.today,rest=()=>P.phase==='wrong';
    function begin(){
      if(on)return;if(raidOver()&&!teacher)return camp(); // a fight that has begun may be finished after the end, but no other starts
      if(s.quest&&s.quest.day!==day())return ui.raidAgain(); // the camp stayed open past midnight: in again as on any new day (a first-year's quiz comes first, then new words and quests)
      if(teacher&&!R.raidBegin(s,day()))for(const k in s.boss.log)if(k.startsWith(day()))delete s.boss.log[k]; // a teacher may fight as often as they like: it is not counted
      key=R.raidBegin(s,day());if(!key)return camp();
      on=true;left=log()[2]*20;P.life=R.maxHp(s);P.streak=0;P.timed=false;P.fifth=false;queue=[];free=auto=T+20;moves=mute=down=0;ice=false;fort=0;nth=0;petHit=null;starred=shelled=false;nextHit=X.every;coming=null;stat={dmg:0,right:0,best:0,down:0};save();Sound.play('go');plate.classList.remove('on');hello();mode();ui.next();ui.banner(t('raidGo'),HOT,true);if(ui.guide)setTimeout(()=>{if(on)ui.guide()},80)}
    function finish(){bye();on=false;log()[2]=0;ice=false;down=mute=0;coming=null;due=due.filter(d=>d[2]);s.at=Date.now();save();ui.stop();Sound.play('win');mine().act=[T,'victory'];
      plate.replaceChildren(el('b','',t('raidDid',{n:log()[0].toLocaleString()})),el('span','',t('raidDidMore',{r:log()[1],s:stat.best,k:stat.down})),...(log()[1]<X.least&&!teacher?[el('span','few',t('raidFew',{n:X.least}))]:[]));plate.classList.add('on');later(240,()=>plate.classList.remove('on'));at_=null;mode();look(true)}
    const deal=(d,c,big,kind)=>{if(!on)return;d=Math.max(1,Math.round(d*R.raidCrew(together())));log()[0]+=d;stat.dmg+=d;land(d,true,c,big,kind)};
    let petHit=null,starred=false,shelled=false; // the pet: what it adds to the next right answer, [passive, right answers strong]; and what it does once a fight
    // one hit of this student's: made even (raidPower), then it may set off a passive. kind: free, word, or a skill's (frost, snowfall)
    function hit(d,kind){if(!on)return;d*=R.raidPower(s);if(kind==='word')say_('w');deal(d,kind==='free'?'#ffffff':kind==='word'?'#ffe27a':'#a6e8ff',kind==='free'?1:2,kind);Sound.play(kind==='free'?'tick':'hit');if(kind==='frost'||kind==='snowfall'||T<mute)return;
      const word=kind==='word',fifth=word&&P.fifth;if(word)P.fifth=false;if(word&&petHit){const[k,v]=petHit;petHit=null;return setOff(k,d,v)}const k=R.bigRoll(s,Math.random())||(T>=moves||fifth&&s.pass.fire?R.passRoll(s,word,fifth,Math.random()):null);if(k)setOff(k,d)}
    function setOff(k,d,worth){const A=PASSIVES[k],p=A.power(s.pass[k]||1),v=worth||(A.big?R.raidBig(p):p),c=(A.col||['','','#ffe27a'])[2],m=mine();say_('p:'+k);ui.callOut(k);Sound.play(A.big?'big':A.kind==='heal'?'heal':A.kind==='gold'?'bell':'sparkle');moves=T+(A.big?A.len:A.len*.7);
      if(A.kind==='heal')return later(16,()=>heal(R.maxHp(s)*v));if(A.kind==='gold')return later(16,()=>{const g=Math.ceil(R.monsterGold(s.stage)*v);s.gold+=g;nums.push([T,'+'+g,m.x+14,m.y-34,1,'#ffd766'])});
      if(A.big){free=T+40;auto=free+8;m.act=[T,'victory'];show.hit('charge',c);for(let i=0;i<9;i++)later(8+i*2,()=>{if(!still)shots.push({at:T,from:[boss.B?boss.B.weak[0]-70+i*17:200,-8],to:boss.B?boss.B.weak:[240,90],own:true,c})});later(28,()=>{Sound.play('boom');deal(R.raidWord(s,P.streak)*R.raidPower(s)*v,c,3,'big')})}
      else{for(let i=0;i<3;i++)later(3+i*3,()=>toss(m,true,c,i*10-10));later(15,()=>{Sound.play('hit');deal(d*v,c,1,'passive')})}}
    const heal=h=>{if(!on||down)return;h=Math.round(h);P.life=Math.min(R.maxHp(s),P.life+h);const m=mine();nums.push([T,'+'+h,m.x+14,m.y-34,1,'#9df0b0'])};
    // its attack lands on the whole class; what it does to this student
    function struck(k){const m=mine();hurtAt=T;Sound.play('boom');if(!on)return;show.struck(k,[m,...mates.values()].map(c=>[c.x+11,c.y]));if(down)return;
      if(k==='slam'){if(!shelled&&R.petHas(s,'shell')){shelled=true;Sound.play('tick');return ui.banner(t('petBlocked'),['#1d6b46','#7be3a0','#ffffff','#ffffff'])}if(fort>0){fort--;Sound.play('tick');return ui.banner(t(fort?'blocked':'fortGone'))}const d=R.raidSlam(s);P.life-=d;nums.push([T,String(d),m.x+14,m.y-34,2,'#ff9aa8']);free=T+14;auto=free+6;
        if(P.life<=0){P.life=0;down=T+X.down;ice=false;queue=[];stat.down++;Sound.play('lost')}}
      else if(k==='ice'){ice=true;Sound.play('frost')}else{mute=T+X.mute;Sound.play('late')}}
    // for the tutorial: it shows one of its attacks, and nobody is hurt
    P.demo=k=>{if(k===undefined||still||over||!boss.B||falling||!calm())return;const m=Object.keys(boss.B.hits)[k];ev=[T,m];later(boss.B.hits[m],()=>{if(!falling)hurtAt=T})};
    function battle(){
      if(typeof Tour!=='undefined'&&Tour.active())return;
      left--;if(left%20===0){log()[2]=Math.ceil(left/20);if(left%60===0)save()}if(left<=0)return finish();
      if(down&&T>=down){down=0;P.life=R.maxHp(s);free=auto=T+6;Sound.play('level')}
      // its attack: a warning, then the blow. It waits while a missed answer is read, while this student is down, and while it comes or goes
      if(boss.B&&!falling&&(coming||calm()&&!rest()&&!down)){nextHit--;const B=boss.B;
        if(nextHit===X.warn){const l=Object.keys(B.hits);coming={k:R.raidAttack(nth++),m:l[turn++%l.length]};Sound.play('drum')}
        if(coming&&nextHit===B.hits[coming.m]){ev=[T,coming.m]}
        if(nextHit<=0){const a=R.raidAt(shown),k=coming&&coming.k;coming=null;nextHit=R.raidWait(a.left,a.hp);if(k)struck(k)}}
      if(ice||down||!boss.B)return;const m=mine();
      if(T>=free){const q=queue.shift();if(q){const[k,d]=q;if(k!=='word')say_({fort:'t',cocoa:'c',frost:'f',blizzard:'b'}[k]);if(k==='fort'){fort=R.FORT;free=T+20;Sound.play('frost');return}if(k==='cocoa'){free=T+30;auto=free+6;m.act=[T,'victory'];Sound.play('heal');return later(16,()=>heal(R.maxHp(s)*.5))}
          m.act=[T,'attack'];free=T+Stage.SKILLS[k].len;auto=free+8;
          if(k==='word'){later(4,()=>toss(m,true));later(10,()=>hit(d,'word'))}
          else if(k==='frost'){for(let i=0;i<5;i++)later(6+i*2,()=>toss(m,true,'#a6e8ff',i*12-24));later(20,()=>{Sound.play('frost');hit(d,'frost')})}
          else{show.hit('snowstorm');for(let i=0;i<5;i++){later(8+i*6,()=>{if(!still)for(const o of[-26,0,26])shots.push({at:T,from:[190+i*22+o,-10],to:[boss.B?boss.B.weak[0]+o*.6:240,boss.B?boss.B.weak[1]:90],own:true,c:'#d9f4ff'})});later(18+i*6,()=>hit(d/5,'snowfall'))}}}
        else if(T>=auto&&!rest()&&!falling){m.act=[T,'attack'];free=T+Math.min(20,R.swing(s));auto=T+R.swing(s);later(2,()=>toss(m,true));later(9,()=>hit(R.plainHit(s),'free'))}}
    }

    // ---- one step, 20 a second
    function step(){
      if(show.hold())return; // the whole fight stands still for a moment when something great lands
      T++;const l=due.filter(d=>d[0]<=T);due=due.filter(d=>d[0]>T);l.forEach(d=>d[1]());
      if(Date.now()-asked>AGAIN*(on?1:1.5))look();
      if(on){battle();tell()}else if(T%30===0)follow();if(!room||roomOf!==cls)join();for(const c of mates.values()){plays(c);swings(c)}goers=goers.filter(c=>T<c.out+12);
      if(!ready())return;
      if(falling&&T>=falling){meet(boss.n+1);if(!on)camp();return}
      if(boss.todo.length&&T%2){const x=boss.todo.shift();art(...x)} // the coming pictures, one at a time, so nothing stops
      if(!on&&!falling&&calm()&&++wait>=420){const l=Object.keys(boss.B.hits),m=l[turn++%l.length];wait=0;ev=[T,m];later(boss.B.hits[m],()=>{if(!falling&&!on)hurtAt=T})} // in the camp it only shows off
      // half its health is gone: it gets angry (quietly, when it was like that before this student came)
      if(!falling&&!show.rage()&&calm()&&!coming){const a=R.raidAt(shown);if(a.n===boss.n&&a.left<a.hp/2)show.anger(boss.low)}
      show.cue(ev,T-ev[0]);
      shots=shots.filter(q=>T-q.at<(q.pop?8:10));nums=nums.filter(q=>T-q[0]<20);
    }

    // ---- the picture
    // once a step the poses and small effects are put together (scene); the show paints them, with everything that moves, as often as the screen can
    let scene=null,seen=0;
    function run(now){if(over)return;requestAnimationFrame(run);if(now-seen<13)return;if(scene&&canvas.isConnected&&!document.hidden)show.frame(scene,(now-seen)/1e3);seen=now}
    if(!still)requestAnimationFrame(run);
    function draw(){
      const w=canvas.parentNode.clientWidth,h=canvas.parentNode.clientHeight;if(!w||!h)return;const people=[];
      let q=null,beast=null;if(boss.B){q=still?['idle',0,0]:RaidStage.pose(boss.B,ev,T);if(q)beast=art(q[0],q[1])}
      let made=0;for(const c of goers.length?[...goers,...crowd]:crowd){if(c.in<0){if(made>=4&&!still)continue;made++;if(!picOf(c,['idle',0]))continue;c.in=T} // they come in a few at a time
        const want=posing(c),k=want[0]+want[1];if(!hand&&!(k in c.pics)&&made++>6)want[0]='idle',want[1]=0;const a=picOf(c,want),run=still?0:c.out?Math.max(0,T-c.out)*2:Math.max(0,8-(T-c.in));if(a)people.push([a,c.x-14-run*5,c.y-52-(run%4>1?2:0)+(c.mine&&down?6:0)])}
      fpx=fx.px;fpx.fill(0);
      if(boss.B&&!still){if(q)RaidStage.effects(dot,boss.B,q[0],q[2]);else if(ev)RaidStage.effects(dot,boss.B,ev[1],T-ev[0])}
      shoot();fx.put();fpx=sign.px;fpx.fill(0);
      const m=mine(),by=m.y-46+(still?0:Math.round(Math.sin(T/5)*1.4));if(m.in>=0)for(let j=0;j<5;j++)for(let i=-(5-j);i<=5-j;i++)dot(m.x+13+i,by+j,'#0c1335');if(m.in>=0)for(let j=0;j<4;j++)for(let i=-(3-j);i<=3-j;i++)dot(m.x+13+i,by+j,j?'#ffb52e':'#ffe27a'); // the gold arrow over this student
      if(on)trouble(m,{ice,down,fort,mute:T<mute});for(const c of mates.values())if(c.in>=0)trouble(c,{ice:c.m==='i',down:c.m==='d'});tags();
      for(const[at,str,x,y,z,c]of nums)Practice.digits(dot,str,x,y-Math.round(9*(1-Math.pow(1-Math.min(1,(T-at)/9),2))),z,c,RAID_W);
      sign.put();scene={H:Math.max(168,Math.min(RAID_H*2,Math.round(RAID_W*h/w))),sky:boss.sky,back:boss.back,boss:beast,fx:fx.c,top:sign.c,crowd:people};if(still)show.frame(scene,0);
    }
    // what flies at the boss, and the small burst where it lands
    function shoot(){for(const o of shots){const k=T-o.at,C=o.c||(o.own?'#ffd766':'#a6d8f8');if(o.m&&k>=0){const f=k/9,at=e=>[o.from[0]+(o.to[0]-o.from[0])*e,o.from[1]+(o.to[1]-o.from[1])*e-Math.sin(e*3.14)*26],[x,y]=at(f),q=o.m.light;for(let i=1;i<10;i++){const[a,b]=at(Math.max(0,f-i*.028)),w=i<4?2:1;for(let j=-w;j<=w;j++)dot(a,b+j,q[i<4?2:1])}for(const[i,j,c]of o.m.mote(T*.05,0,Math.atan2(o.to[1]-o.from[1],o.to[0]-o.from[0]),o.own?2:1.5))dot(x+i,y+j,c)}
        else if(o.pop){const r=1+k*o.pop;for(let a=0;a<8+o.pop*3;a++){const z=a/(8+o.pop*3)*6.283;for(let b=0;b<2;b++)dot(o.x+Math.cos(z)*(r+b),o.y+Math.sin(z)*(r+b)*.8,k<3?'#ffffff':o.c||(o.pop>1?'#ffe27a':'#a6e8ff'))}}
        else if(k>=0){const f=k/9,x=o.from[0]+(o.to[0]-o.from[0])*f,y=o.from[1]+(o.to[1]-o.from[1])*f-(o.from[1]>0?Math.sin(f*3.14)*26:0),z=o.own?3:2;for(let j=-z;j<=z;j++)for(let i=-z;i<=z;i++)if(i*i+j*j<=z*z+1)dot(x+i,y+j,i+j<0?'#ffffff':C);for(let i=1;i<4;i++)dot(x-(o.to[0]-o.from[0])*.02*i-z,y+i,o.own?C:'#d6ecff')}}}
    // what has happened to this student, drawn on their character: a block of ice, stars going round, a wall of snow, a padlock over the skills
    const tags=()=>{if(mates.size<=14)for(const c of mates.values())if(c.in>=0)Practice.digits(dot,c.num,c.x+13,c.y-40,1,'#d6ecff',RAID_W)}; // their numbers, while there is room for them
    function trouble(m,{ice,down,fort,mute}){const x0=m.x+2,y0=m.y-31;
      if(ice)for(let y=0;y<34;y++)for(let x=0;x<25;x++){const e=x===0||y===0||x===24||y===33,cut=(x<3&&y<3-x)||(x>21&&y<x-21)||(x<2&&y>31)||(x>22&&y>31);if(cut)continue;const l=(x+y*2)%17;if(e)dot(x0+x,y0+y,x===0||y===0?'#ffffff':'#57a8e0');else if((x-y+40)%13<2&&x>2&&y>2&&x<22)dot(x0+x,y0+y,'#e6f8ff');else if((x+y)%2===0)dot(x0+x,y0+y,l<6?'#a6e8ff':'#7cc4f0')}
      if(down)for(let i=0;i<4;i++){const a=T/7+i*1.571,x=m.x+11+Math.cos(a)*11,y=m.y-30+Math.sin(a)*3.4;for(const[i,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])dot(x+i,y+j,i||j?'#ffb52e':'#fff6c8')}
      if(fort)for(let r=0;r<3;r++)for(let b=0;b<3;b++){if(r*3+b>=fort*3)continue;const x=m.x+20+b*6+(r%2?3:0),y=m.y-6-r*6;for(let j=0;j<6;j++)for(let i=0;i<6;i++)dot(x+i,y+j,i===5||j===5?'#7f9fd6':j===0||i===0?'#ffffff':'#dcebfb')}
      if(mute&&T%16<11){const x=m.x+7,y=m.y-40;for(let j=0;j<7;j++)for(let i=0;i<9;i++)if((i-4)*(i-4)+(j-3)*(j-3)*1.6<=17)dot(x+i,y+j,Math.abs(i-1-j)<1?'#ff5b78':'#3a2a5c')}
    }

    // ---- the words over the picture: its name and health, this student's health and the time left, a line for warnings, and the live chart
    const HOT=['#8a1230','#ff5b78','#ffe27a','#ffffff'],put=(e,v)=>{if(e.textContent!==v)e.textContent=v},size=(e,v)=>{const w=Math.round(1000*Math.max(0,Math.min(1,v)))/10+'%';if(e.style.width!==w)e.style.width=w},flag=(e,c,v)=>{if(e.classList.contains(c)!==!!v)e.classList.toggle(c,!!v)};
    const fill=el('i',''),rest_=el('span','rleft'),bar=el('div','bar foe',fill,rest_),name=el('b','rname'),time=el('b','rtime',icon('clock'),el('span','')),lifeFill=el('i',''),lifeText=el('span','rleft'),life=el('div','bar life',lifeFill,lifeText),say=el('div','rsay',el('i',''),el('span','')),meter=el('div','rmeter'),plate=el('div','rplate'),here=el('div','rhere',el('i',''),el('span','')),ends=el('div','rends',icon('clock'),el('span',''));say.setAttribute('role','status');
    const CLASSES=['11','12','13','21','22','23'],which=teacher?button('mini rclass','',()=>{if(on)return;cls=CLASSES[(CLASSES.indexOf(cls)+1)%CLASSES.length];P.cls=cls;at_=null;start()}):el('span','rclass','');
    const skills=['frost','cocoa','blizzard','fort'].map(k=>{const f=el('i',''),b=button('rskill '+k,[f,icon(k),el('span','',t('skill_'+k))],()=>{if(!can(k))return;s.charge[k]=0;R.questAdd(s,'skill');queue.push([k,k==='frost'?R.raidWord(s,P.streak)*6*R.raidSkill(s,k):k==='blizzard'?R.raidWord(s,P.streak)*9*R.raidSkill(s,k):0]);save();words()});b.title=t('does_'+k);return{k,b,f}});
    const can=k=>on&&R.ready(s,k)&&T>=mute&&!ice&&!down&&!(k==='cocoa'&&P.life>=R.maxHp(s))&&!(k==='fort'&&(fort>0||queue.some(q=>q[0]==='fort')));
    function words(){
      const a=R.raidAt(shown),hp=falling?0:a.left,of=falling?R.raidHp(boss.n):a.hp,rage=on&&!falling&&hp<of/2;if(!rage)madAt=0;else if(!madAt)madAt=T;put(name,t('raidBoss',{n:boss.n+1})+': '+named(boss.kind)[lang]);put(which,t('classN',{n:cls[0]+'-'+cls[1]}));put(rest_,Math.ceil(hp).toLocaleString()+' / '+of.toLocaleString());size(fill,hp/of);flag(bar,'rage',rage);flag(box_,'acting',boss.B&&!!ev&&!calm()); // while it does something great, the chart makes room

      const gone=raidOver();if(gone!==ended){ended=whole=gone;if(gone)gifts=false;flag(ends,'over',gone);flag(box_,'ended',gone);camp()}if(!on){put(ends.lastChild,gone?t('raidOver'):t('raidEnds',{t:ui.timeLeft(RAID_ENDS-Date.now())}));if(day()!==campDay){campDay=day();camp()}if(nextIn)put(nextIn,t('raidNext',{t:ui.timeLeft(midnight()-Date.now())}));return}put(time.lastChild,clock(Math.ceil(left/20)));flag(time,'low',left<600);const max=R.maxHp(s);size(lifeFill,P.life/max);put(lifeText,Math.max(0,Math.ceil(P.life))+' / '+max);
      const w=down?['down',t('raidIs_down',{n:Math.ceil((down-T)/20)}),(down-T)/X.down]:ice?['ice',t('raidIs_ice'),1]:coming?['warn',t('raidWarn_'+coming.k),nextHit/X.warn]:T<mute?['mute',t('raidIs_mute',{n:Math.ceil((mute-T)/20)}),(mute-T)/X.mute]:rage&&T<madAt+60?['warn',t('raidRage'),1]:['',' ',0];
      const c='rsay '+w[0];if(say.className!==c)say.className=c;put(say.lastChild,w[1]);size(say.firstChild,w[2]);flag(box_,'down',!!down);flag(here,'off',!!w[0]);
      for(const{k,b,f}of skills){const open=s.level>=R.skillAt(s,k),go=can(k);if(b.hidden===open)b.hidden=!open;if(b.disabled===go)b.disabled=!go;flag(b,'full',go);flag(b,'shut',T<mute||ice||down);size(f,s.charge[k]/R.skillNeed(s,k))}
      if(T%10===0)live();
    }
    // a boss's name on one line: made a little smaller where there is no room for all of it
    const bossTitle=x=>{const h=el('h2','',x);h.style.setProperty('--n',textWide(x).toFixed(2));return h};
    // the live chart in the fight: the first three and this student
    function live(){const C=liveNow();if(!C)return;const l=R.raidChart(C,R.raidAt(shown).n),i=l.findIndex(r=>r.num===me),top=l.length?l[0].dmg:1,rows=l.slice(0,i>2?3:4);if(i>3)rows.push(l[i]);
      while(meter.children.length<4)meter.append(el('div','',el('i',''),el('b',''),el('span',''),el('em','')));[...meter.children].forEach((e,j)=>{const r=rows[j];flag(e,'none',!r);if(!r)return;flag(e,'me',r.num===me);size(e.children[0],r.dmg/top);put(e.children[1],String(r.place));put(e.children[2],r.num===me?t('you'):r.num);put(e.children[3],R.short(r.dmg))})}

    // ---- the camp: the damage chart of one boss (at_: which; the newest unless the arrows chose another) or of the whole raid (whole), the prize, and
    // the button. After the end it opens on the whole raid: the class's result
    const lastDay=()=>day()>=new Date(RAID_ENDS-1+9*36e5).toISOString().slice(0,10);
    // the fights of a day are new at midnight, on this device's own clock like everything else that is new each day
    const midnight=()=>new Date().setHours(24,0,0,0);let nextIn=null,campDay='';
    let at_=null,chest=null,drawn=-1,touched=0;const side=el('section','card rcamp'),heads={};side.addEventListener('pointerdown',()=>{touched=Date.now()});
    // classmates are fighting while this student looks at the camp: its numbers follow, but never under a finger or a key that is choosing a button
    const follow=()=>{if(!on&&!chest&&!gifts&&Date.now()-touched>800&&total()!==drawn&&!side.querySelector(':focus-visible'))camp()};
    // ---- the prizes: everything there is to win, worn by this student's own character. A tap on it shows the special animation
    const FINAL=R.FINAL,GIFTS=[['top',FINAL.top],['team',FINAL.team],['boss']];let gifts=false,gift=0,shop=null;
    const itemName=id=>{const[p,w]=id.split(':');return LOOK_NAMES[p][w][lang]},wearing=(id,more)=>{const[p,w]=id.split(':');return cleanLook(swapPiece({...P.look,...more},p,w))};
    const little=id=>{const c=el('canvas','hero rdoll');heroPaint(c,wearing(id,{pet:'none'}),{},'gear');heroTrim(c);c.setAttribute('aria-hidden','true');return c};
    function prizes(){
      if(shop){shop.wake();return shop.e}
      const doll=heroCanvas(wearing(FINAL.top,{pet:'none'}),'big-hero'),shelf=el('span','rshelf',...Object.values(R.PRIZE).map(id=>el('span','',little(id),el('small','',itemName(id))))),chip=el('span','rchip',t('giftMove')),act=()=>{if(gift<2&&doll.special())Sound.play('sparkle')},stage=button('rshow',[doll,shelf,chip],act),name_=el('b',''),who=el('small','');
      const picks=GIFTS.map(([k,id],i)=>button('rgift',[id?little(id):el('span','rdoll ricon',icon('raid')),el('b','',t('gift_'+k))],()=>{if(gift===i)return act();gift=i;Sound.play('tick');pick()}));
      const pick=()=>{const[k,id]=GIFTS[gift];doll.hidden=chip.hidden=!id;shelf.hidden=!!id;name_.textContent=id?itemName(id):t('giftItems');who.textContent=t('giftFor_'+k);picks.forEach((b,i)=>{b.classList.toggle('on',i===gift);b.setAttribute('aria-pressed',i===gift)});stage.setAttribute('aria-label',id?t('giftTap',{x:itemName(id)}):t('giftItems'));if(id)doll.wear(wearing(id,{pet:'none'}))};
      const wake=()=>{setTimeout(()=>{if(!doll.isConnected)return;doll.play('idle');doll.special()},350)};
      shop={e:el('div','rgifts',stage,el('div','rgiven',name_,who),el('div','rpicks',...picks)),wake};pick();wake();return shop.e}
    const face=n=>{if(!heads[n]){heads[n]=heroBust(cleanLook(n===me?P.look:looks[n]))}return heads[n]};
    const line=(r,top)=>{const b=el('i','rfill');b.style.width=Math.max(1.5,100*r.dmg/top)+'%';const e=el('li','dmgrow'+(r.num===me?' me':'')+(r.place===1?' first':''),b,el('span','place',r.place),face(r.num),el('b','who',r.num===me?t('you'):r.num),el('span','rfights',r.fights?t('raidTimes',{n:r.fights}):''),el('span','rdmg',r.dmg<1e7?r.dmg.toLocaleString():R.short(r.dmg)),el('small','',r.part<.01?'<1%':Math.round(r.part*100)+'%'));return e};
    function camp(){
      if(on||over)return;if(chest)return;const C=liveNow();if(!C)return;drawn=C.sum;campDay=day();nextIn=null;const now=R.raidAt(C.sum).n,n=at_===null?now:Math.max(0,Math.min(now,at_)),beaten=n<now,over_=raidOver(),kind=X.bosses[n%X.bosses.length],l=whole?R.raidChart(C):R.raidChart(C,n),top=l.length?l[0].dmg:1,b=R.raidAt(C.sum),old=side.querySelector('.rlist'),at=whole?'all':String(n),was=old&&side.dataset.n===at?old.scrollTop:0;side.dataset.n=at;
      const now_=gifts?2:whole?1:0,tab=(k,v)=>{const x=button('tab'+(now_===v?' on':''),t(k),()=>{if(now_===v)return;gifts=v===2;if(!gifts)whole=v===1;Sound.play('tick');camp()});x.setAttribute('aria-pressed',now_===v);return x},tabs=el('div','tabs three',tab('raidOne',0),tab('raidAll',1),tab('raidGifts',2));
      const go=(d,x)=>{const k=button('plain',x,()=>{at_=n+d;Sound.play('tick');camp()});k.disabled=n+d<0||n+d>now;k.setAttribute('aria-label',t(d<0?'raidEarlier':'raidLater'));return k};
      const list=el('ol','ranks rlist',...l.map(r=>line(r,top))),gauge=el('i','');gauge.style.width=(beaten?100:100*b.left/b.hp)+'%';if(!l.length)list.append(el('li','empty',t(over_?'raidNoDmg':'raidNobody')));
      const D=R.raidDay(s,day()),has=[...dues(P.num,s),...finals(P.num,s)],[part,wear]=prizeOf(kind),who=beaten&&l[0]?l[0].num:null,doll=el('canvas','hero rdoll');heroPaint(doll,cleanLook({...(who&&who!==me?looks[who]:P.look),pet:'none',[part]:wear}),{},'gear');heroTrim(doll);doll.setAttribute('aria-hidden','true');
      const main=has.length&&!teacher?button('main rgold',[icon('bag'),el('span','',t('raidOpen'))],take):over_&&!teacher?Object.assign(button('main','',()=>{}),{disabled:true,textContent:t('raidOver')}):D.open||D.left||teacher?button('main rfight',[icon('atk'),el('span','',D.open?t('raidGoOn',{t:clock(D.secs)}):teacher?t('raidFree'):t('raidFight'))],begin):lastDay()?Object.assign(button('main','',()=>{}),{disabled:true,textContent:t('raidLast')}):Object.assign(button('main rnext',[icon('clock'),nextIn=el('span','',t('raidNext',{t:ui.timeLeft(midnight()-Date.now())}))],()=>{}),{disabled:true});
      const foot=over_||teacher?[main]:[el('p','rcount',t('raidLeft',{n:D.left,m:X.day})),main]; // how many fights are left today, over the button (not under the prizes, which need the room)
      const lead=over_&&Date.now()<COUNTED?null:leader(cls,C.sum);
      if(gifts)side.replaceChildren(tabs,prizes(),main);
      else if(whole)side.replaceChildren(tabs,el('div','rnav one',el('div','',el('h2','',t('raidCount',{n:now})),el('small','',t('raidSum',{n:C.sum.toLocaleString()})))),list,
        el('div','rprize',el('span','rdoll ricon',icon('trophy')),el('div','',el('b','',lead?t(!over_?'raidLead':lead===cls&&!teacher?'raidWeWon':'raidWon',{c:t('classN',{n:lead[0]+'-'+lead[1]})}):t(over_?'raidCounting':'raidWho')),el('small','',t('raidReward')))),...foot);
      else side.replaceChildren(tabs,el('div','rnav',go(-1,'‹'),el('div','',bossTitle(t('raidBoss',{n:n+1})+': '+named(kind)[lang]),el('div','bar foe'+(beaten?' beaten':''),gauge,el('span','rleft',beaten?t('raidBeaten'):Math.ceil(b.left).toLocaleString()+' / '+b.hp.toLocaleString()))),go(1,'›')),
        list,
        el('div','rprize',doll,el('div','',el('b','',who?t(who===me?'raidWonYou':'raidWonBy',{n:who,x:prizeName(kind)[lang]}):over_?t('raidStood'):t('raidMost',{x:prizeName(kind)[lang]})),el('small','',t(over_&&!beaten?'raidStood2':'raidGold')))),...foot);
      if(was)list.scrollTop=was;
    }
    // the chest: everything owed for the bosses that have fallen, one after another
    function take(){const D=kept(P.num),C=D&&D[cls],got=C?[...R.raidTake(s,C,me),...finals(P.num,s,R.raidFinish)]:[];if(!got.length)return camp();s.at=Date.now();save();chest=got;Sound.play('gear');if(sync)sync(true);open()}
    function open(){const g=chest[0];if(!g){chest=null;at_=null;return camp()}if(g.why)return great(g);const[part,wear]=prizeOf(g.kind),x=prizeName(g.kind)[lang],D=kept(P.num)[cls],w=R.raidChart(D,g.n)[0],doll=heroCanvas(cleanLook(g.prize?{...P.look,[part]:wear}:P.look),'big-hero','victory'),on_=()=>{chest.shift();Sound.play('tick');open()};
      side.replaceChildren(el('div','rnav one',el('div','',bossTitle(t('raidBoss',{n:g.n+1})+': '+named(g.kind)[lang]),el('small','good',t('raidBeaten')))),el('div','rgot',doll,el('b','rcoins',icon('gold'),el('span','','+'+g.gold.toLocaleString())),el('p','',t('raidShared',{a:g.mine,b:g.fights})),el('p',g.won?'good':'soft',g.won?t(g.prize?'raidWonYou':'raidWonAgain',{x}):t('raidWonBy',{n:w.num,x}))),
        g.prize?el('div','rtwo',button('main rgold',t('raidWear'),()=>{P.look=cleanLook(swapPiece(P.look,part,wear));R.wearPet(s,P.look.pet);ui.wear(part,wear);delete heads[me];shop=null;gather();Sound.play('gear');chest.shift();open()}),button('plain',t('raidLater2'),on_)):button('main',t('raidNice'),on_));
      Cheer.sparks(doll,{n:18,power:1.1})}

    // a great prize: the character puts it on, and its special animation plays
    function great(g){const[part,wear]=g.prize.split(':'),x=itemName(g.prize),doll=heroCanvas(wearing(g.prize),'big-hero','victory'),top=g.why==='top',next=()=>{chest.shift();open()};
      side.replaceChildren(el('div','rnav one',el('div','',el('h2','',top?t('raidTop',{n:lang?g.place:['1st','2nd','3rd'][g.place-1]}):t('raidWeWon')),el('small','good',t(top?'raidTopWhy':'raidTeamWhy')))),button('rshow',doll,()=>doll.special()),el('p','good rgreat',t('raidWonYou',{x})),
        el('div','rtwo',button('main rgold',t('raidWear'),()=>{P.look=cleanLook(swapPiece(P.look,part,wear));R.wearPet(s,P.look.pet);ui.wear(part,wear);delete heads[me];shop=null;gather();Sound.play('gear');next()}),button('plain',t('raidLater2'),()=>{Sound.play('tick');next()})));
      Sound.play('win');Cheer.sparks(doll,{n:24,power:1.2})}

    // the two parts take turns: which one is on the screen
    const box_=el('section','arena raidbox');
    function mode(){P.fighting=on;crew();side.hidden=on;box_.classList.toggle('fighting',on);if(box_.parentNode)box_.parentNode.classList.toggle('camping',!on);if(ui.mode)ui.mode(on);words();if(on)live();else camp()}
    function start(){join();goers=[];shown=total();due=[];nums=[];shots=[];const n=R.raidAt(shown).n;if(!boss||boss.n!==n)meet(n);else mood();gather();asked=0;chest=null;words();camp()}
    start();
    if(/^(localhost|127)/.test(location.hostname)&&/[?&]audit/.test(location.search))window.auditRaid=()=>({on,shown,mates:[...mates.values()].map(c=>c.num),chip:here.textContent,moving:[...mates.values()].filter(c=>c.act).length,room:!!room,left}); // for tools/raid-live.js
    return{
      side,skills:el('div','rskills',...skills.map(x=>x.b)),on:()=>on,begin,
      box:(streak,purse,toast,proc)=>{box_.append(canvas,el('div','raidhud',el('div','rtop',name,which,time),bar,el('div','rlife',icon('hp'),life,streak)),say,meter,here,ends,title,plate,purse,toast,proc);return box_},
      mode,step,paint(){draw();words()},now:()=>T,
      // an answer in the fight: it hits, breaks the ice, or helps a student who is down back up
      answer(ok){if(!on)return;const L=log();if(!ok)return;L[1]++;stat.right++;stat.best=Math.max(stat.best,P.streak);const g=R.raidPay(s);s.gold+=g;
        if(down)down=Math.max(T+1,down-X.up);else{P.life=Math.min(R.maxHp(s),P.life+R.maxHp(s)*X.heal*(R.petHas(s,'heal')||1));if(ice){ice=false;free=auto=T+4;const m=mine();Sound.play('pop');for(let i=0;i<4;i++)shots.push({at:T,x:m.x+8+i*4,y:m.y-22+i*5,pop:1,c:'#d9f4ff'})}
          else{const x=R.critical(s,Math.random()),d=R.raidWord(s,P.streak)*R.even(x),bolt=R.petHas(s,'bolt');if(x>1)ui.banner(t('critical'),HOT);if(bolt&&stat.right%bolt===0)petHit=['thunder',R.RAID_BOLT];if(!starred&&R.petHas(s,'star')){starred=true;petHit=['star',R.RAID_STAR]}const w=queue.find(q=>q[0]==='word');w?w[1]+=d:queue.push(['word',d])}}save()},
      end(){bye();over=true;P.life=R.maxHp(s);if(on){log()[2]=Math.max(1,Math.ceil(left/20));s.at=Date.now();save()}on=false;leave();if(hand)hand.terminate();hand=null;for(const p of boss.pics.values())if(p)p.c.width=0;for(const c of crowd)for(const k in c.pics)if(c.pics[k]&&c.pics[k].c)c.pics[k].c.width=0;if(sync)sync(true)},
    };
  }
  return{state,counts,get,fight,classOf};
})();
