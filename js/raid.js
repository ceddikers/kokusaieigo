'use strict';
// The class boss: one giant boss for each class, which everybody hurts together. The rules are in practice-core.js (RAID) and the Sheet adds
// the damage up (sheet/Code.gs, raidLog). This is its screen, in two parts that take turns: the camp (the damage chart, the prize and
// the button to fight) and a fight of three minutes, with practice's question card (js/practice.js) under a bigger picture, where up to 40
// classmates stand in rows with their own characters. A classmate attacks when the Sheet has new damage of theirs. Who is online is not shown.
const Raid=(()=>{
  const R=PracticeCore,X=R.RAID,still=matchMedia('(prefers-reduced-motion: reduce)').matches,MOST=40;
  const classOf=n=>String(n).slice(0,2),named=k=>TEXT['mon_'+k]||['Boss','ボス'],pupil=n=>/^[12][1-3]\d\d$/.test(String(n));
  const prizeOf=k=>R.PRIZE[k].split(':'),prizeName=k=>{const[p,w]=prizeOf(k);return(LOOK_NAMES[p]||{})[w]||['Prize','ごほうび']};

  // ---- what the Sheet knows: {'11':{sum,who}} for the student's class, or every class for a teacher. The last one is kept on the device
  let data=null,whose='',at=0,tried=0;
  function kept(num){if(whose===num&&data)return data;const k=Store.get('raidnow');return k&&k.num===num?k.raid:null}
  async function get(num,age=60e3){
    if(num!==whose){data=kept(num);whose=num;at=tried=0}
    if(!CLASS_BOSS||!SHEET_URL||!num||Date.now()-at<age||Date.now()-tried<Math.min(age,8e3))return false;tried=Date.now();
    try{const r=await Store.post({act:'raid',num},20000);if(num!==whose||!r.ok||!r.raid)return false;data=r.raid;at=Date.now();Store.set('raidnow',{num,raid:data});return true}catch(e){return false} // an older script in the Sheet says no: no class boss
  }
  // counts: the Sheet's script is new enough for New Winter (it keeps the highest stage)
  const counts=num=>{const b=Board.kept(num);return!!(b&&b.raid)};
  // the class with this student's own newest damage in it. Teachers' damage is not counted
  const classNow=(num,s,cls)=>{const D=kept(num),C=D&&D[cls];return C?R.raidClass(C,String(num),pupil(num)&&cls===classOf(num)?R.raidSum(s):null):null};
  const dues=(num,s)=>{const D=kept(num),C=D&&D[classOf(num)];return C&&pupil(num)?R.raidDue(s,C,String(num)):[]}; // from the Sheet's numbers alone: they are final once a boss has fallen
  // for the home button: which boss, its health, and whether a chest waits
  function state(num,s,cls){if(!CLASS_BOSS)return null;const C=classNow(num,s,cls);if(!C)return null;const b=R.raidAt(C.sum);return{...b,name:named(b.kind),open:dues(num,s).length>0}}

  // ---- pictures: rows of colours become small canvases, cut to what is drawn, and are kept
  const u32=colourNumber,bake=rows=>paste(packPicture(rows));
  function paste(q){if(!q||!q.px)return null;const c=document.createElement('canvas');c.width=q.w;c.height=q.h;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(q.px.buffer),q.w,q.h),0,0);return{c,x:q.x,y:q.y}}
  const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

  // ui: also next() (ask the first word) and stop() (put the question away), callOut(passive) and banner(words) for the picture, wear(part,key)
  function fight(ui){
    const{el,button,t,lang,P,save,sync,teacher}=ui,s=P.s,me=String(P.num),canvas=el('canvas','');canvas.width=RAID_W;canvas.height=RAID_H;canvas.setAttribute('aria-hidden','true');
    const pen=canvas.getContext('2d'),fx=document.createElement('canvas');fx.width=RAID_W;fx.height=RAID_H;const fpen=fx.getContext('2d'),fim=fpen.createImageData(RAID_W,RAID_H),fpx=new Uint32Array(fim.data.buffer);
    const dot=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<RAID_W&&y<RAID_H)fpx[y*RAID_W+x]=u32(c)};
    let cls=P.cls||classOf(me),T=0,ev=null,turn=0,wait=0,hurtAt=-99,shakeAt=-99,flinch=-99,shown=0,boss=null,falling=0,due=[],nums=[],shots=[],did={},asked=0,over=false,busy=false;
    P.scene=0;
    // a worker draws the poses (js/draw-help.js); hand is null where that does not work, and then this page draws them. Its pictures are of the boss (n: which boss it was asked for), or of a student (who: whose set of pictures)
    const sets=new Map();let sent=0,hand=DrawHelp.open(d=>{if(over)return;if(d.who)return void((sets.get(d.who)||{})[d.id]=paste(d));if(d.n!==boss.n)return;if(d.id==='land'){boss.back=paste(d);boss.sky=d.sky}else{if(d.mask)RAIDS[boss.kind].mask(RAIDS[boss.kind].moves[d.m][d.i][0],d.mask);boss.pics.set(d.id,paste(d))}},
      ()=>{if(!hand)return;hand.terminate();hand=null;for(const c of crowd)for(const k in c.pics)if(!c.pics[k])delete c.pics[k]});
    // ---- the class: everyone who has played, the busiest nearest the front, and this student in front
    let crowd=[];const looks={};
    function gather(){
      const b=Board.kept(P.num),rows=(b?b.rows:[]).filter(r=>classOf(r[0])===cls&&String(r[0])!==me);for(const r of rows)looks[r[0]]=r[5];
      const C=(kept(P.num)||{})[cls],sum=n=>C&&C.who[n]?C.who[n][0].reduce((a,x)=>a+x,0):0;did=Object.fromEntries(rows.map(r=>[String(r[0]),sum(r[0])]));
      const mates=rows.sort((a,b)=>sum(b[0])-sum(a[0])||(b[6]||0)-(a[6]||0)).slice(0,MOST-1).reverse(),spots=RaidStage.places(mates.length+1),row=spots.filter(p=>p[1]===spots[spots.length-1][1]),[seat]=spots.splice(spots.length-1-Math.floor(row.length*.45),1);spots.push(seat); // this student: in the front row, a little right of its middle
      const old=new Map(crowd.map(c=>[c.id,c]));
      crowd=mates.map(r=>({id:String(r[0]),look:cleanLook(r[5])})).concat({id:me,look:P.look,mine:true}).map((c,i)=>{const o=old.get(c.id);return{...c,x:spots[i][0],y:spots[i][1],pics:o&&JSON.stringify(o.look)===JSON.stringify(c.look)?o.pics:{},seed:(i*37+11)%90,lag:Math.round((1-spots[i][0]/190)*8),act:null,in:o?o.in:-1}});
    }
    const mine=()=>crowd[crowd.length-1];
    // the pose of one character now: [name, step]
    function posing(c){if(still)return['idle',0];if(c.mine&&down)return['hurt',1];if(c.mine&&ice)return['idle',0];const k=T-hurtAt-c.lag;if(k>=0&&k<10)return['hurt',Math.min(1,HERO_MOVES.hurt.length-1)]; // lag: an attack sweeps over the class from the boss's side
      if(c.act){const l=HERO_MOVES[c.act[1]],i=RaidStage.at(l,T-c.act[0]);if(i>=0)return[c.act[1],i];c.act=null}
      const l=HERO_MOVES.idle,n=RaidStage.len(l);return['idle',RaidStage.at(l,(T+c.seed)%n)]}
    const picOf=(c,[m,i])=>{const k=m+i;if(!(k in c.pics)){if(hand){if(!c.pics.who)sets.set(c.pics.who=++sent,c.pics);c.pics[k]=null;hand.postMessage({who:c.pics.who,look:c.look,m,i})}else c.pics[k]=bake(heroPixels(c.look,HERO_MOVES[m][i][0]))}return c.pics[k]||c.pics.idle0||null};

    // ---- the boss: its art loads after the page (js/later.js), so it may arrive a moment late
    function meet(n){const kind=X.bosses[n%X.bosses.length];if(boss)for(const p of boss.pics.values())if(p)p.c.width=0;boss={n,kind,B:null,pics:new Map(),back:null,todo:[]};ev=null;falling=0;wait=0;coming=null;nextHit=Math.max(nextHit,X.warn+60)}
    function ready(){
      if(boss.B)return true;const B=RAIDS[boss.kind];if(!B)return false;const all=l=>l.flatMap(m=>B.moves[m].map((_,i)=>[m,i])),todo=still?[['idle',0]]:all(['arrive','idle','hurt',...Object.keys(B.hits),'escape']);
      if(hand){if(!boss.asked){boss.asked=true;hand.postMessage({key:boss.kind,raid:true,src:DrawHelp.files().find(f=>f.endsWith('/raid/'+boss.kind+'.js')),n:boss.n,todo})}if(!boss.pics.has(still?'idle0':'arrive'+Math.min(9,B.moves.arrive.length-1)))return false}
      else{const g=RaidStage.land(B);boss.back=bake(g);boss.sky=g[0][4];boss.todo=todo}boss.B=B;ev=[T,'arrive'];thud('arrive');if(!over)Sound.play('boss');return true}
    const art=(m,i)=>{const id=m+i;if(!boss.pics.has(id)){if(hand){for(let j=i;j>=0;j--)if(boss.pics.has(m+j))return boss.pics.get(m+j);return boss.pics.get('idle0')} // not drawn yet: the pose before it
      boss.pics.set(id,bake(boss.B.draw(boss.B.moves[m][i][0])))}return boss.pics.get(id)};
    const thud=m=>{const k=boss.B.shake&&boss.B.shake[m];if(k)later(k,()=>{shakeAt=T})}; // the picture shakes when something heavy lands
    const calm=()=>!ev||ev[1]==='hurt'||T-ev[0]>=RaidStage.len(boss.B.moves[ev[1]]);

    // ---- damage. shown: the class's damage the picture has counted so far; classmates' new damage is spread over the time until the next look
    const later=(d,f)=>due.push([T+d,f]);
    function land(v,own,c,big){shown+=v;if(!boss.B)return;const[x,y]=boss.B.weak,w=String(Math.round(v)).length>6?R.short(v):String(Math.round(v));
      if(own){nums.push([T,w,x-6+fxRand(T,7)*12,y-14-fxRand(T,8)*10,big||1,c||'#ffffff']);if((big||1)>1&&calm()&&!falling&&!coming&&T-flinch>70){flinch=T;ev=[T,'hurt']}}else nums.push([T,w,x-18+fxRand(T,3)*36,y-4-fxRand(T,4)*16,1,'#a6e8ff']);
      shots.push({at:T,x:x+(own?fxRand(T,9)*8-4:fxRand(T,3)*24-12),y:y+(own?0:fxRand(T,5)*20-10),pop:own&&big>1?2:1,c});fall()}
    function fall(){if(falling||!boss.B||R.raidAt(shown).n<=boss.n)return;coming=null;ev=[T,'escape'];falling=T+Math.max(boss.B.gone||0,RaidStage.len(boss.B.moves.escape))+12;Sound.play('win');P.news.push(['raidDown',{x:named(boss.kind)}]);for(const c of crowd)later(Math.floor(fxRand(c.seed,9)*14),()=>{c.act=[T,'victory']})}
    const toss=(c,own,col,dy=0)=>{if(!still)shots.push({at:T,from:[c.x+16,c.y-22],to:boss.B?[boss.B.weak[0],boss.B.weak[1]+dy]:[240,90],own,c:col})};
    function throws(c,v){if(still)return land(v,false);c.act=[T,'attack'];later(4,()=>toss(c,false));later(13,()=>land(v,false))}
    const total=()=>{const C=classNow(P.num,s,cls);return C?C.sum:0},flying=()=>due.reduce((a,d)=>a+(d[2]||0),0);
    // asks the Sheet for the class's newest damage, after sending this student's own
    async function look(now){
      if(busy)return;busy=true;asked=Date.now();const had=did;if(sync)await sync(!!now);await get(P.num,now?0:20e3);if(!over)await Board.get(P.num);busy=false;if(over)return;
      gather();camp();let left=total()-shown-flying();if(left<=0)return;
      const up=crowd.filter(c=>!c.mine&&did[c.id]>(had[c.id]||0)),who=up.length?up:crowd.filter(c=>!c.mine);if(!who.length)return void(shown+=left,fall());
      const n=Math.max(who.length,24),span=AGAIN/50*.9;for(let i=0;i<n;i++){const v=i===n-1?left:Math.round(left/(n-i)*(.6+fxRand(i,T+2)*.8));left-=v;if(v<=0)continue;const id=who[i%who.length].id;due.push([T+4+Math.floor(span*(i+fxRand(i,T))/n),()=>{const c=crowd.find(c=>c.id===id);if(c)throws(c,v);else land(v,false)},v])}
    }
    const AGAIN=40e3;

    // ---- the fight. Its rules are the ones tools/dps.js plays (raid), so a change here belongs there too
    let on=false,key='',left=0,madAt=0,queue=[],free=0,auto=0,moves=0,ice=false,down=0,mute=0,fort=0,nextHit=0,nth=0,coming=null,stat=null;
    const log=()=>s.boss.log[key]||(s.boss.log[key]=[0,0,X.secs]),day=()=>s.quest&&s.quest.day,rest=()=>P.phase==='wrong';
    function begin(){
      if(on)return;if(teacher&&!R.raidBegin(s,day()))for(const k in s.boss.log)if(k.startsWith(day()))delete s.boss.log[k]; // a teacher may fight as often as they like: it is not counted
      key=R.raidBegin(s,day());if(!key)return camp();
      on=true;left=log()[2]*20;P.life=R.maxHp(s);P.streak=0;P.timed=false;P.fifth=false;queue=[];free=auto=T+20;moves=mute=down=0;ice=false;fort=0;nth=0;nextHit=X.every;coming=null;stat={dmg:0,right:0,best:0,down:0};save();Sound.play('go');plate.classList.remove('on');mode();ui.next();ui.banner(t('raidGo'),HOT,true)}
    function finish(){on=false;log()[2]=0;ice=false;down=mute=0;coming=null;due=due.filter(d=>d[2]);s.at=Date.now();save();ui.stop();Sound.play('win');mine().act=[T,'victory'];
      plate.replaceChildren(el('b','',t('raidDid',{n:log()[0].toLocaleString()})),el('span','',t('raidDidMore',{r:log()[1],s:stat.best,k:stat.down})),...(log()[1]<X.least&&!teacher?[el('span','few',t('raidFew',{n:X.least}))]:[]));plate.classList.add('on');later(240,()=>plate.classList.remove('on'));at_=null;mode();look(true)}
    const deal=(d,c,big)=>{if(!on)return;d=Math.max(1,Math.round(d));log()[0]+=d;stat.dmg+=d;land(d,true,c,big)};
    // one hit of this student's: made even (raidPower), then it may set off a passive
    function hit(d,kind){if(!on)return;d*=R.raidPower(s);deal(d,kind==='free'?'#ffffff':kind==='word'?'#ffe27a':'#a6e8ff',kind==='free'?1:2);Sound.play(kind==='free'?'tick':'hit');if(kind==='skill'||T<mute)return;
      const word=kind==='word',fifth=word&&P.fifth;if(word)P.fifth=false;const k=R.bigRoll(s,Math.random())||(T>=moves||fifth&&s.pass.fire?R.passRoll(s,word,fifth,Math.random()):null);if(k)setOff(k,d)}
    function setOff(k,d){const A=PASSIVES[k],p=A.power(s.pass[k]),v=A.big?R.raidBig(p):p,c=(A.col||['','','#ffe27a'])[2],m=mine();ui.callOut(k);Sound.play(A.big?'big':A.kind==='heal'?'heal':A.kind==='gold'?'bell':'sparkle');moves=T+(A.big?A.len:A.len*.7);
      if(A.kind==='heal')return later(16,()=>heal(R.maxHp(s)*v));if(A.kind==='gold')return later(16,()=>{const g=Math.ceil(R.monsterGold(s.stage)*v);s.gold+=g;nums.push([T,'+'+g,m.x+14,m.y-34,1,'#ffd766'])});
      if(A.big){free=T+40;auto=free+8;m.act=[T,'victory'];for(let i=0;i<9;i++)later(8+i*2,()=>{if(!still)shots.push({at:T,from:[boss.B?boss.B.weak[0]-70+i*17:200,-8],to:boss.B?boss.B.weak:[240,90],own:true,c})});later(28,()=>{shakeAt=T;Sound.play('boom');deal(R.wordHit(s,P.streak)*R.raidPower(s)*v,c,3)})}
      else{for(let i=0;i<3;i++)later(3+i*3,()=>toss(m,true,c,i*10-10));later(15,()=>{Sound.play('hit');deal(d*v,c,1)})}}
    const heal=h=>{if(!on||down)return;h=Math.round(h);P.life=Math.min(R.maxHp(s),P.life+h);const m=mine();nums.push([T,'+'+h,m.x+14,m.y-34,1,'#9df0b0'])};
    // its attack lands on the whole class; what it does to this student
    function struck(k){const m=mine();hurtAt=T;Sound.play('boom');if(!(boss.B.shake&&boss.B.shake[ev&&ev[1]]))shakeAt=T;if(!on||down)return;
      if(k==='slam'){if(fort>0){fort--;Sound.play('tick');return ui.banner(t(fort?'blocked':'fortGone'))}const d=R.raidSlam(s);P.life-=d;nums.push([T,String(d),m.x+14,m.y-34,2,'#ff9aa8']);free=T+14;auto=free+6;
        if(P.life<=0){P.life=0;down=T+X.down;ice=false;queue=[];stat.down++;Sound.play('lost')}}
      else if(k==='ice'){ice=true;Sound.play('frost')}else{mute=T+X.mute;Sound.play('late')}}
    function battle(){
      if(typeof Tour!=='undefined'&&Tour.active())return;
      left--;if(left%20===0){log()[2]=Math.ceil(left/20);if(left%60===0)save()}if(left<=0)return finish();
      if(down&&T>=down){down=0;P.life=R.maxHp(s);free=auto=T+6;Sound.play('level')}
      // its attack: a warning, then the blow. It waits while a missed answer is read, while this student is down, and while it comes or goes
      if(boss.B&&!falling&&(coming||calm()&&!rest()&&!down)){nextHit--;const B=boss.B;
        if(nextHit===X.warn){const l=Object.keys(B.hits);coming={k:R.raidAttack(nth++),m:l[turn++%l.length]};Sound.play('drum')}
        if(coming&&nextHit===B.hits[coming.m]){ev=[T,coming.m];thud(coming.m)}
        if(nextHit<=0){const a=R.raidAt(shown),k=coming&&coming.k;coming=null;nextHit=R.raidWait(a.left,a.hp);if(k)struck(k)}}
      if(ice||down||!boss.B)return;const m=mine();
      if(T>=free){const q=queue.shift();if(q){const[k,d]=q;if(k==='fort'){fort=R.FORT;free=T+20;Sound.play('frost');return}if(k==='cocoa'){free=T+30;auto=free+6;m.act=[T,'victory'];Sound.play('heal');return later(16,()=>heal(R.maxHp(s)*.5))}
          m.act=[T,'attack'];free=T+Stage.SKILLS[k].len;auto=free+8;
          if(k==='word'){later(4,()=>toss(m,true));later(10,()=>hit(d,'word'))}
          else if(k==='frost'){for(let i=0;i<5;i++)later(6+i*2,()=>toss(m,true,'#a6e8ff',i*12-24));later(20,()=>{shakeAt=T;Sound.play('frost');hit(d,'skill')})}
          else for(let i=0;i<5;i++){later(8+i*6,()=>{if(!still)for(const o of[-26,0,26])shots.push({at:T,from:[190+i*22+o,-10],to:[boss.B?boss.B.weak[0]+o*.6:240,boss.B?boss.B.weak[1]:90],own:true,c:'#d9f4ff'})});later(18+i*6,()=>hit(d/5,'skill'))}}
        else if(T>=auto&&!rest()&&!falling){m.act=[T,'attack'];free=T+Math.min(20,R.swing(s));auto=T+R.swing(s);later(2,()=>toss(m,true));later(9,()=>hit(R.plainHit(s),'free'))}}
    }

    // ---- one step, 20 a second
    function step(){
      T++;const l=due.filter(d=>d[0]<=T);due=due.filter(d=>d[0]>T);l.forEach(d=>d[1]());
      if(Date.now()-asked>AGAIN*(on?1:1.5))look();
      if(on)battle();
      if(!ready())return;
      if(falling&&T>=falling){meet(boss.n+1);if(!on)camp();return}
      if(boss.todo.length&&T%2){const x=boss.todo.shift();art(...x)} // the coming pictures, one at a time, so nothing stops
      if(!on&&!falling&&calm()&&++wait>=420){const l=Object.keys(boss.B.hits),m=l[turn++%l.length];wait=0;ev=[T,m];thud(m);later(boss.B.hits[m],()=>{if(falling||on)return;hurtAt=T;if(!(boss.B.shake&&boss.B.shake[m]))shakeAt=T})} // in the camp it only shows off
      if(T%46===0&&!falling){const c=crowd[Math.floor(fxRand(T,1)*(crowd.length-1))];if(c&&!c.act)c.act=[T,'victory']} // now and then somebody cheers
      shots=shots.filter(q=>T-q.at<(q.pop?8:10));nums=nums.filter(q=>T-q[0]<20);
    }

    // ---- the picture
    let H=RAID_H;
    function draw(){
      const w=canvas.parentNode.clientWidth,h=canvas.parentNode.clientHeight;if(!w||!h)return;const want=Math.max(168,Math.min(RAID_H*2,Math.round(RAID_W*h/w)));if(want!==H||canvas.height!==want){H=want;canvas.height=H}
      const top=H-RAID_H,shake=!still&&T-shakeAt>=0&&T-shakeAt<6?(T%2?2:-1):0;pen.imageSmoothingEnabled=false;pen.setTransform(1,0,0,1,0,0);pen.fillStyle=boss.sky||'#152356';pen.fillRect(0,0,RAID_W,H);pen.setTransform(1,0,0,1,0,top+shake);
      if(boss.back){pen.drawImage(boss.back.c,boss.back.x,boss.back.y);
        // a tall box: the sky's top row goes on upwards and slowly turns into its darkest colour, so no edge shows
        if(top>0){pen.drawImage(boss.back.c,0,0,RAID_W,1,0,-top-2,RAID_W,top+2);pen.fillStyle=boss.sky;for(let y=0;y<top;y+=4){pen.globalAlpha=Math.min(1,(y+4)/Math.min(top,70));pen.fillRect(0,-y-4,RAID_W,4)}pen.globalAlpha=1}}
      let q=null;if(boss.B){q=still?['idle',0,0]:RaidStage.pose(boss.B,ev,T);if(q){const a=art(q[0],q[1]);if(a)pen.drawImage(a.c,a.x,a.y)}}
      let made=0;for(const c of crowd){if(c.in<0){if(made>=4&&!still)continue;made++;if(!picOf(c,['idle',0]))continue;c.in=T} // they come in a few at a time
        const want=posing(c),k=want[0]+want[1];if(!hand&&!(k in c.pics)&&made++>6)want[0]='idle',want[1]=0;const a=picOf(c,want),run=still?0:Math.max(0,8-(T-c.in));if(a)pen.drawImage(a.c,c.x-14+a.x-run*5,c.y-52+a.y-(run%4>1?2:0)+(c.mine&&down?6:0))}
      fpx.fill(0);
      if(boss.B&&!still){if(q)RaidStage.effects(dot,boss.B,q[0],q[2]);else if(ev)RaidStage.effects(dot,boss.B,ev[1],T-ev[0])}
      const m=mine(),by=m.y-46+(still?0:Math.round(Math.sin(T/5)*1.4));for(let j=0;j<5;j++)for(let i=-(5-j);i<=5-j;i++)dot(m.x+13+i,by+j,'#0c1335');for(let j=0;j<4;j++)for(let i=-(3-j);i<=3-j;i++)dot(m.x+13+i,by+j,j?'#ffb52e':'#ffe27a'); // the gold arrow over this student
      if(on)trouble(m);
      for(const o of shots){const k=T-o.at,C=o.c||(o.own?'#ffd766':'#a6d8f8');if(o.pop){const r=1+k*o.pop;for(let a=0;a<8+o.pop*3;a++){const z=a/(8+o.pop*3)*6.283;for(let b=0;b<2;b++)dot(o.x+Math.cos(z)*(r+b),o.y+Math.sin(z)*(r+b)*.8,k<3?'#ffffff':o.c||(o.pop>1?'#ffe27a':'#a6e8ff'))}}
        else if(k>=0){const f=k/9,x=o.from[0]+(o.to[0]-o.from[0])*f,y=o.from[1]+(o.to[1]-o.from[1])*f-(o.from[1]>0?Math.sin(f*3.14)*26:0),z=o.own?3:2;for(let j=-z;j<=z;j++)for(let i=-z;i<=z;i++)if(i*i+j*j<=z*z+1)dot(x+i,y+j,i+j<0?'#ffffff':C);for(let i=1;i<4;i++)dot(x-(o.to[0]-o.from[0])*.02*i-z,y+i,o.own?C:'#d6ecff')}}
      for(const[at,str,x,y,z,c]of nums)Practice.digits(dot,str,x,y-Math.round(9*(1-Math.pow(1-Math.min(1,(T-at)/9),2))),z,c,RAID_W);
      fpen.putImageData(fim,0,0);pen.drawImage(fx,0,0);
    }
    // what has happened to this student, drawn on their character: a block of ice, stars going round, a wall of snow, a padlock over the skills
    function trouble(m){const x0=m.x+2,y0=m.y-31;
      if(ice)for(let y=0;y<34;y++)for(let x=0;x<25;x++){const e=x===0||y===0||x===24||y===33,cut=(x<3&&y<3-x)||(x>21&&y<x-21)||(x<2&&y>31)||(x>22&&y>31);if(cut)continue;const l=(x+y*2)%17;if(e)dot(x0+x,y0+y,x===0||y===0?'#ffffff':'#57a8e0');else if((x-y+40)%13<2&&x>2&&y>2&&x<22)dot(x0+x,y0+y,'#e6f8ff');else if((x+y)%2===0)dot(x0+x,y0+y,l<6?'#a6e8ff':'#7cc4f0')}
      if(down)for(let i=0;i<4;i++){const a=T/7+i*1.571,x=m.x+11+Math.cos(a)*11,y=m.y-30+Math.sin(a)*3.4;for(const[i,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])dot(x+i,y+j,i||j?'#ffb52e':'#fff6c8')}
      if(fort)for(let r=0;r<3;r++)for(let b=0;b<3;b++){if(r*3+b>=fort*3)continue;const x=m.x+20+b*6+(r%2?3:0),y=m.y-6-r*6;for(let j=0;j<6;j++)for(let i=0;i<6;i++)dot(x+i,y+j,i===5||j===5?'#7f9fd6':j===0||i===0?'#ffffff':'#dcebfb')}
      if(T<mute&&T%16<11){const x=m.x+7,y=m.y-40;for(let j=0;j<7;j++)for(let i=0;i<9;i++)if((i-4)*(i-4)+(j-3)*(j-3)*1.6<=17)dot(x+i,y+j,Math.abs(i-1-j)<1?'#ff5b78':'#3a2a5c')}
    }

    // ---- the words over the picture: its name and health, this student's health and the time left, a line for warnings, and the live chart
    const HOT=['#8a1230','#ff5b78','#ffe27a','#ffffff'],put=(e,v)=>{if(e.textContent!==v)e.textContent=v},size=(e,v)=>{const w=Math.round(1000*Math.max(0,Math.min(1,v)))/10+'%';if(e.style.width!==w)e.style.width=w},flag=(e,c,v)=>{if(e.classList.contains(c)!==!!v)e.classList.toggle(c,!!v)};
    const fill=el('i',''),rest_=el('span','rleft'),bar=el('div','bar foe',fill,rest_),name=el('b','rname'),time=el('b','rtime',icon('clock'),el('span','')),lifeFill=el('i',''),lifeText=el('span','rleft'),life=el('div','bar life',lifeFill,lifeText),say=el('div','rsay',el('i',''),el('span','')),meter=el('div','rmeter'),plate=el('div','rplate');say.setAttribute('role','status');
    const CLASSES=['11','12','13','21','22','23'],which=teacher?button('mini rclass','',()=>{if(on)return;cls=CLASSES[(CLASSES.indexOf(cls)+1)%CLASSES.length];P.cls=cls;crowd=[];at_=null;start()}):el('span','rclass','');
    const skills=['frost','cocoa','blizzard','fort'].map(k=>{const f=el('i',''),b=button('rskill '+k,[f,icon(k),el('span','',t('skill_'+k))],()=>{if(!can(k))return;s.charge[k]=0;R.questAdd(s,'skill');queue.push([k,k==='frost'?R.frostHit(s,P.streak):k==='blizzard'?R.blizzardHit(s,P.streak):0]);save();words()});b.title=t('does_'+k);return{k,b,f}});
    const can=k=>on&&R.ready(s,k)&&T>=mute&&!ice&&!down&&!(k==='cocoa'&&P.life>=R.maxHp(s))&&!(k==='fort'&&(fort>0||queue.some(q=>q[0]==='fort')));
    function words(){
      const a=R.raidAt(shown),hp=falling?0:a.left,of=falling?R.raidHp(boss.n):a.hp,rage=on&&!falling&&hp<of/2;if(!rage)madAt=0;else if(!madAt)madAt=T;put(name,t('raidBoss',{n:boss.n+1})+': '+named(boss.kind)[lang]);put(which,t('classN',{n:cls[0]+'-'+cls[1]}));put(rest_,Math.ceil(hp).toLocaleString()+' / '+of.toLocaleString());size(fill,hp/of);flag(bar,'rage',rage);
      if(!on)return;put(time.lastChild,clock(Math.ceil(left/20)));flag(time,'low',left<600);const max=R.maxHp(s);size(lifeFill,P.life/max);put(lifeText,Math.max(0,Math.ceil(P.life))+' / '+max);
      const w=down?['down',t('raidIs_down',{n:Math.ceil((down-T)/20)}),(down-T)/X.down]:ice?['ice',t('raidIs_ice'),1]:coming?['warn',t('raidWarn_'+coming.k),nextHit/X.warn]:T<mute?['mute',t('raidIs_mute',{n:Math.ceil((mute-T)/20)}),(mute-T)/X.mute]:rage&&T<madAt+60?['warn',t('raidRage'),1]:['',' ',0];
      const c='rsay '+w[0];if(say.className!==c)say.className=c;put(say.lastChild,w[1]);size(say.firstChild,w[2]);flag(box_,'down',!!down);
      for(const{k,b,f}of skills){const open=s.level>=R.skillAt(s,k),go=can(k);if(b.hidden===open)b.hidden=!open;if(b.disabled===go)b.disabled=!go;flag(b,'full',go);flag(b,'shut',T<mute||ice||down);size(f,s.charge[k]/R.SKILLS[k].need)}
      if(T%10===0)live();
    }
    // the live chart in the fight: the first three and this student
    function live(){const C=classNow(P.num,s,cls);if(!C)return;const l=R.raidChart(C,R.raidAt(shown).n),i=l.findIndex(r=>r.num===me),top=l.length?l[0].dmg:1,rows=l.slice(0,i>2?3:4);if(i>3)rows.push(l[i]);
      while(meter.children.length<4)meter.append(el('div','',el('i',''),el('b',''),el('span',''),el('em','')));[...meter.children].forEach((e,j)=>{const r=rows[j];flag(e,'none',!r);if(!r)return;flag(e,'me',r.num===me);size(e.children[0],r.dmg/top);put(e.children[1],String(r.place));put(e.children[2],r.num===me?t('you'):r.num);put(e.children[3],R.short(r.dmg))})}

    // ---- the camp: the damage chart of one boss (at_: which; the newest unless the arrows chose another), the prize, and the button
    let at_=null,chest=null;const side=el('section','card rcamp'),heads={};
    const face=n=>{if(!heads[n]){const c=heads[n]=el('canvas','hero head');c.setAttribute('aria-hidden','true');heroPaint(c,cleanLook(n===me?P.look:looks[n]),{},'head')}return heads[n]};
    const line=(r,top)=>{const b=el('i','rfill');b.style.width=Math.max(1.5,100*r.dmg/top)+'%';const e=el('li','dmgrow'+(r.num===me?' me':'')+(r.place===1?' first':''),b,el('span','place',r.place),face(r.num),el('b','who',r.num===me?t('you'):r.num),el('span','rfights',r.fights?t('raidTimes',{n:r.fights}):''),el('span','rdmg',r.dmg<1e7?r.dmg.toLocaleString():R.short(r.dmg)),el('small','',r.part<.01?'<1%':Math.round(r.part*100)+'%'));return e};
    function camp(){
      if(on||over)return;if(chest)return;const C=classNow(P.num,s,cls);if(!C)return;const now=R.raidAt(C.sum).n,n=at_===null?now:Math.max(0,Math.min(now,at_)),beaten=n<now,kind=X.bosses[n%X.bosses.length],l=R.raidChart(C,n),top=l.length?l[0].dmg:1,b=R.raidAt(C.sum),old=side.querySelector('.rlist'),was=old&&side.dataset.n===String(n)?old.scrollTop:0;side.dataset.n=n;
      const go=(d,x)=>{const k=button('plain',x,()=>{at_=n+d;Sound.play('tick');camp()});k.disabled=n+d<0||n+d>now;k.setAttribute('aria-label',t(d<0?'raidEarlier':'raidLater'));return k};
      const list=el('ol','ranks rlist',...l.map(r=>line(r,top))),gauge=el('i','');gauge.style.width=(beaten?100:100*b.left/b.hp)+'%';if(!l.length)list.append(el('li','empty',t('raidNobody')));
      const D=R.raidDay(s,day()),has=dues(P.num,s),[part,wear]=prizeOf(kind),who=beaten&&l[0]?l[0].num:null,doll=el('canvas','hero rdoll');heroPaint(doll,cleanLook({...(who&&who!==me?looks[who]:P.look),pet:'none',[part]:wear}),{},'gear');heroTrim(doll);doll.setAttribute('aria-hidden','true');
      const main=has.length&&!teacher?button('main rgold',[icon('bag'),el('span','',t('raidOpen'))],take):D.open||D.left||teacher?button('main rfight',[icon('atk'),el('span','',D.open?t('raidGoOn',{t:clock(D.secs)}):teacher?t('raidFree'):t('raidFight',{n:D.left}))],begin):Object.assign(button('main','',()=>{}),{disabled:true,textContent:t('raidNone')});
      side.replaceChildren(el('div','rnav',go(-1,'‹'),el('div','',el('h2','',t('raidBoss',{n:n+1})+': '+named(kind)[lang]),el('div','bar foe'+(beaten?' beaten':''),gauge,el('span','rleft',beaten?t('raidBeaten'):Math.ceil(b.left).toLocaleString()+' / '+b.hp.toLocaleString()))),go(1,'›')),
        list,
        el('div','rprize',doll,el('div','',el('b','',who?t(who===me?'raidWonYou':'raidWonBy',{n:who,x:prizeName(kind)[lang]}):t('raidMost',{x:prizeName(kind)[lang]})),el('small','',t('raidGold')))),main);
      if(was)list.scrollTop=was;
    }
    // the chest: everything owed for the bosses that have fallen, one after another
    function take(){const D=kept(P.num),C=D&&D[cls],got=C?R.raidTake(s,C,me):[];if(!got.length)return camp();s.at=Date.now();save();chest=got;Sound.play('gear');if(sync)sync(true);open()}
    function open(){const g=chest[0];if(!g){chest=null;at_=null;return camp()}const[part,wear]=prizeOf(g.kind),x=prizeName(g.kind)[lang],D=kept(P.num)[cls],w=R.raidChart(D,g.n)[0],doll=heroCanvas(cleanLook(g.prize?{...P.look,[part]:wear}:P.look),'big-hero','victory'),on_=()=>{chest.shift();Sound.play('tick');open()};
      side.replaceChildren(el('div','rnav one',el('div','',el('h2','',t('raidBoss',{n:g.n+1})+': '+named(g.kind)[lang]),el('small','good',t('raidBeaten')))),el('div','rgot',doll,el('b','rcoins',icon('gold'),el('span','','+'+g.gold.toLocaleString())),el('p','',t('raidShared',{a:g.mine,b:g.fights})),el('p',g.won?'good':'soft',g.won?t(g.prize?'raidWonYou':'raidWonAgain',{x}):t('raidWonBy',{n:w.num,x}))),
        g.prize?el('div','rtwo',button('main rgold',t('raidWear'),()=>{P.look=cleanLook({...P.look,[part]:wear});ui.wear(part,wear);delete heads[me];gather();Sound.play('gear');chest.shift();open()}),button('plain',t('raidLater2'),on_)):button('main',t('raidNice'),on_));
      Cheer.sparks(doll,{n:18,power:1.1})}

    // the two parts take turns: which one is on the screen
    const box_=el('section','arena raidbox');
    function mode(){side.hidden=on;box_.classList.toggle('fighting',on);if(box_.parentNode)box_.parentNode.classList.toggle('camping',!on);if(ui.mode)ui.mode(on);words();if(on)live();else camp()}
    function start(){shown=total();due=[];nums=[];shots=[];const n=R.raidAt(shown).n;if(!boss||boss.n!==n)meet(n);gather();asked=0;chest=null;words();camp()}
    start();
    return{
      side,skills:el('div','rskills',...skills.map(x=>x.b)),on:()=>on,begin,
      box:(streak,purse,toast,proc)=>{box_.append(canvas,el('div','raidhud',el('div','rtop',name,which,time),bar,el('div','rlife',icon('hp'),life,streak)),say,meter,plate,purse,toast,proc);return box_},
      mode,step,paint(){draw();words()},now:()=>T,
      // an answer in the fight: it hits, breaks the ice, or helps a student who is down back up
      answer(ok){if(!on)return;const L=log();if(!ok)return;L[1]++;stat.right++;stat.best=Math.max(stat.best,P.streak);const g=R.raidPay(s);s.gold+=g;
        if(down)down=Math.max(T+1,down-X.up);else{P.life=Math.min(R.maxHp(s),P.life+R.maxHp(s)*X.heal);if(ice){ice=false;free=auto=T+4;const m=mine();Sound.play('pop');for(let i=0;i<4;i++)shots.push({at:T,x:m.x+8+i*4,y:m.y-22+i*5,pop:1,c:'#d9f4ff'})}
          else{const d=R.wordHit(s,P.streak),w=queue.find(q=>q[0]==='word');w?w[1]+=d:queue.push(['word',d])}}save()},
      end(){over=true;P.life=R.maxHp(s);if(on){log()[2]=Math.max(1,Math.ceil(left/20));s.at=Date.now();save()}on=false;if(hand)hand.terminate();hand=null;for(const p of boss.pics.values())if(p)p.c.width=0;for(const c of crowd)for(const k in c.pics)if(c.pics[k]&&c.pics[k].c)c.pics[k].c.width=0;if(sync)sync(true)},
    };
  }
  return{state,counts,get,fight,classOf};
})();
