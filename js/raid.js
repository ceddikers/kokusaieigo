'use strict';
// The class boss: one giant boss for each class. Every right answer in practice by anyone in the class hits it once; the Sheet adds
// them up (the leaderboard's right answers), and the rules are in practice-core.js (RAID). This is its screen: the question card of
// practice (js/practice.js) with a bigger picture, where up to 40 classmates stand in rows with their own characters.
// A classmate attacks when their total on the leaderboard has gone up. Who is online is not shown to students.
const Raid=(()=>{
  const R=PracticeCore,still=matchMedia('(prefers-reduced-motion: reduce)').matches,DMG=10,MOST=40,AGAIN=60e3; // DMG: a right answer is one hit, shown as 10 damage
  const classOf=n=>String(n).slice(0,2),named=k=>TEXT['mon_'+k]||['Boss','ボス'];
  // the class's hits so far, from the last leaderboard on this device; null when the Sheet's script has no class boss yet
  function hits(num,s,cls=classOf(num)){const b=Board.kept(num);return b&&b.raid?R.raidHits(b.rows,b.raid[cls]||0,cls,String(num),QuizCore.isTry(String(num))?0:s.right||0):null} // the test students are not on the leaderboard, so their answers do not count
  // for the home button: which boss, its health, and whether a chest waits
  // counts: the Sheet's script is new enough (version 22) for the class boss and New Winter
  const counts=num=>{const b=Board.kept(num);return!!(b&&b.raid)};
  function state(num,s,cls){if(!CLASS_BOSS)return null;const h=hits(num,s,cls);return h===null?null:{...R.raidMine(s,h),name:named(R.raidAt(h).kind)}}

  // ---- pictures: rows of colours become small canvases, cut to what is drawn, and are kept
  const u32=colourNumber,bake=rows=>paste(packPicture(rows));
  function paste(q){if(!q||!q.px)return null;const c=document.createElement('canvas');c.width=q.w;c.height=q.h;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(q.px.buffer),q.w,q.h),0,0);return{c,x:q.x,y:q.y}}

  function fight({el,button,t,lang,P,save,sync,teacher}){
    const s=P.s,me=String(P.num),canvas=el('canvas','');canvas.width=RAID_W;canvas.height=RAID_H;canvas.setAttribute('aria-hidden','true');
    const pen=canvas.getContext('2d'),fx=document.createElement('canvas');fx.width=RAID_W;fx.height=RAID_H;const fpen=fx.getContext('2d'),fim=fpen.createImageData(RAID_W,RAID_H),fpx=new Uint32Array(fim.data.buffer);
    const dot=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<RAID_W&&y<RAID_H)fpx[y*RAID_W+x]=u32(c)};
    let cls=P.cls||classOf(me),T=0,ev=null,owed=false,turn=0,wait=0,hurtAt=-99,shakeAt=-99,shown=0,boss=null,falling=0,due=[],nums=[],shots=[],rights={},asked=0,over=false,busy=false;
    P.scene=0;
    // a worker draws the poses (js/draw-help.js); hand is null where that does not work, and then this page draws them. Its pictures are of the boss (n: which boss it was asked for), or of a student (who: whose set of pictures)
    const sets=new Map();let sent=0,hand=DrawHelp.open(d=>{if(over)return;if(d.who)return void((sets.get(d.who)||{})[d.id]=paste(d));if(d.n!==boss.n)return;if(d.id==='land'){boss.back=paste(d);boss.sky=d.sky}else{if(d.mask)RAIDS[boss.kind].mask(RAIDS[boss.kind].moves[d.m][d.i][0],d.mask);boss.pics.set(d.id,paste(d))}},
      ()=>{if(!hand)return;hand.terminate();hand=null;for(const c of crowd)for(const k in c.pics)if(!c.pics[k])delete c.pics[k]});
    // ---- the class: everyone who has played, the busiest nearest the front, and this student in front
    let crowd=[];
    function gather(){
      const b=Board.kept(P.num),rows=(b?b.rows:[]).filter(r=>classOf(r[0])===cls&&String(r[0])!==me);
      const mates=rows.sort((a,b)=>(b[6]||0)-(a[6]||0)).slice(0,MOST-1).reverse(),spots=RaidStage.places(mates.length+1);
      const old=new Map(crowd.map(c=>[c.id,c]));
      crowd=mates.map(r=>({id:String(r[0]),look:cleanLook(r[5])})).concat({id:me,look:P.look,mine:true}).map((c,i)=>{const o=old.get(c.id);return{...c,x:spots[i][0],y:spots[i][1],pics:o&&JSON.stringify(o.look)===JSON.stringify(c.look)?o.pics:{},seed:(i*37+11)%90,lag:Math.round((1-spots[i][0]/190)*8),act:null,in:o?o.in:-1}});
      rights=Object.fromEntries(rows.map(r=>[String(r[0]),r[6]||0]));
    }
    const mine=()=>crowd[crowd.length-1];
    // the pose of one character now: [name, step]
    function posing(c){if(still)return['idle',0];const k=T-hurtAt-c.lag;if(k>=0&&k<10)return['hurt',Math.min(1,HERO_MOVES.hurt.length-1)]; // lag: an attack sweeps over the class from the boss's side
      if(c.act){const l=HERO_MOVES[c.act[1]],i=RaidStage.at(l,T-c.act[0]);if(i>=0)return[c.act[1],i];c.act=null}
      const l=HERO_MOVES.idle,n=RaidStage.len(l);return['idle',RaidStage.at(l,(T+c.seed)%n)]}
    const picOf=(c,[m,i])=>{const k=m+i;if(!(k in c.pics)){if(hand){if(!c.pics.who)sets.set(c.pics.who=++sent,c.pics);c.pics[k]=null;hand.postMessage({who:c.pics.who,look:c.look,m,i})}else c.pics[k]=bake(heroPixels(c.look,HERO_MOVES[m][i][0]))}return c.pics[k]||c.pics.idle0||null};

    // ---- the boss: its art loads after the page (js/later.js), so it may arrive a moment late
    function meet(n){const kind=R.RAID.bosses[n%R.RAID.bosses.length];if(boss)for(const p of boss.pics.values())if(p)p.c.width=0;boss={n,kind,B:null,pics:new Map(),back:null,todo:[]};ev=null;falling=0;wait=0;owed=false}
    function ready(){
      if(boss.B)return true;const B=RAIDS[boss.kind];if(!B)return false;const all=l=>l.flatMap(m=>B.moves[m].map((_,i)=>[m,i])),todo=still?[['idle',0]]:all(['arrive','idle','hurt',...Object.keys(B.hits),'escape']);
      if(hand){if(!boss.asked){boss.asked=true;hand.postMessage({key:boss.kind,raid:true,src:DrawHelp.files().find(f=>f.endsWith('/raid/'+boss.kind+'.js')),n:boss.n,todo})}if(!boss.pics.has(still?'idle0':'arrive'+Math.min(9,B.moves.arrive.length-1)))return false}
      else{const g=RaidStage.land(B);boss.back=bake(g);boss.sky=g[0][4];boss.todo=todo}boss.B=B;ev=[T,'arrive'];thud('arrive');if(!over)Sound.play('boss');return true}
    const art=(m,i)=>{const id=m+i;if(!boss.pics.has(id)){if(hand){for(let j=i;j>=0;j--)if(boss.pics.has(m+j))return boss.pics.get(m+j);return boss.pics.get('idle0')} // not drawn yet: the pose before it
      boss.pics.set(id,bake(boss.B.draw(boss.B.moves[m][i][0])))}return boss.pics.get(id)};
    const thud=m=>{const k=boss.B.shake&&boss.B.shake[m];if(k)later(k,()=>{shakeAt=T})}; // the picture shakes when something heavy lands
    const calm=()=>!ev||ev[1]==='hurt'||T-ev[0]>=RaidStage.len(boss.B.moves[ev[1]]);

    // ---- hits. shown: the hits the picture has counted so far; classmates' new ones are spread over the time until the next look
    const later=(d,f)=>due.push([T+d,f]);
    function land(v,own){shown+=v;if(!boss.B)return;const[x,y]=boss.B.weak;if(own){nums.push([T,String(DMG*v),x,y-14,2,'#ffe27a']);Sound.play('hit');if(calm()&&!falling)ev=[T,'hurt']}else nums.push([T,String(DMG*v),x-18+fxRand(T,3)*36,y-4-fxRand(T,4)*16,1,'#ffffff']);
      shots.push({at:T,x:x+(own?0:fxRand(T,3)*24-12),y:y+(own?0:fxRand(T,5)*20-10),pop:own?2:1});fall()}
    function fall(){if(falling||!boss.B||R.raidAt(shown).n<=boss.n)return;ev=[T,'escape'];falling=T+Math.max(boss.B.gone||0,RaidStage.len(boss.B.moves.escape))+12;owed=false;Sound.play('win');P.news.push(['raidDown',{x:named(boss.kind)}]);for(const c of crowd)later(Math.floor(fxRand(c.seed,9)*14),()=>{c.act=[T,'victory']})}
    function throws(c,v,own){if(still)return land(v,own);c.act=[T,'attack'];later(4,()=>shots.push({at:T,from:[c.x+16,c.y-22],to:boss.B?boss.B.weak:[240,90],own}));later(13,()=>land(v,own))}
    async function look(){
      if(busy)return;busy=true;asked=Date.now();const had=rights;if(sync)await sync();await Board.get(P.num,AGAIN*.8);busy=false;if(over)return;
      gather();const total=hits(P.num,s,cls);if(total===null)return;let left=total-shown-due.reduce((a,d)=>a+(d[2]||0),0);if(left<=0)return;
      const up=crowd.filter(c=>!c.mine&&rights[c.id]>(had[c.id]||0)),who=up.length?up:crowd.filter(c=>!c.mine);if(!who.length)return void(shown+=left,fall());
      const n=Math.min(left,Math.max(who.length,45)),span=AGAIN/50*.9;for(let i=0;i<n;i++){const v=Math.floor(left/(n-i));left-=v;const id=who[i%who.length].id;due.push([T+4+Math.floor(span*(i+fxRand(i,T))/n),()=>{const c=crowd.find(c=>c.id===id);if(c)throws(c,v,false);else land(v,false)},v])}
    }

    // ---- one step, 20 a second
    function step(){
      T++;const l=due.filter(d=>d[0]<=T);due=due.filter(d=>d[0]>T);l.forEach(d=>d[1]());
      if(Date.now()-asked>AGAIN)look();
      if(!ready())return;
      if(falling&&T>=falling){meet(boss.n+1);return}
      if(boss.todo.length&&T%2){const x=boss.todo.shift();art(...x)} // the coming pictures, one at a time, so nothing stops
      if(!falling&&!P.quiet){if(ev&&ev[1]!=='arrive'&&++wait>=520)owed=true;else if(!ev)wait++;
        if(owed&&calm()){const l=Object.keys(boss.B.hits),m=l[turn++%l.length];owed=false;wait=0;ev=[T,m];thud(m);later(boss.B.hits[m],()=>{if(falling)return;hurtAt=T;if(!(boss.B.shake&&boss.B.shake[m]))shakeAt=T;Sound.play('boom')})}}
      if(T%46===0&&!falling){const c=crowd[Math.floor(fxRand(T,1)*(crowd.length-1))];if(c&&!c.act)c.act=[T,'victory']} // now and then somebody cheers
      shots=shots.filter(q=>T-q.at<(q.pop?8:10));nums=nums.filter(q=>T-q[0]<20);
    }

    // ---- the picture
    let H=RAID_H;
    function draw(){
      const w=canvas.parentNode.clientWidth,h=canvas.parentNode.clientHeight;if(!w||!h)return;const want=Math.max(168,Math.min(RAID_H*2,Math.round(RAID_W*h/w)));if(want!==H||canvas.height!==want){H=want;canvas.height=H}
      const top=H-RAID_H,shake=!still&&T-shakeAt>=0&&T-shakeAt<6?(T%2?2:-1):0;pen.imageSmoothingEnabled=false;pen.setTransform(1,0,0,1,0,0);pen.fillStyle=boss.sky||'#152356';pen.fillRect(0,0,RAID_W,H);pen.setTransform(1,0,0,1,0,top+shake);
      if(boss.back)pen.drawImage(boss.back.c,boss.back.x,boss.back.y);
      let q=null;if(boss.B){q=still?['idle',0,0]:RaidStage.pose(boss.B,ev,T);if(q){const a=art(q[0],q[1]);if(a)pen.drawImage(a.c,a.x,a.y)}}
      let made=0;for(const c of crowd){if(c.in<0){if(made>=4&&!still)continue;made++;if(!picOf(c,['idle',0]))continue;c.in=T} // they come in a few at a time
        const want=posing(c),k=want[0]+want[1];if(!hand&&!(k in c.pics)&&made++>6)want[0]='idle',want[1]=0;const a=picOf(c,want),run=still?0:Math.max(0,8-(T-c.in));if(a)pen.drawImage(a.c,c.x-14+a.x-run*5,c.y-52+a.y-(run%4>1?2:0))}
      fpx.fill(0);
      if(boss.B&&!still){if(q)RaidStage.effects(dot,boss.B,q[0],q[2]);else if(ev)RaidStage.effects(dot,boss.B,ev[1],T-ev[0])}
      const m=mine(),by=m.y-46+(still?0:Math.round(Math.sin(T/5)*1.4));for(let j=0;j<5;j++)for(let i=-(5-j);i<=5-j;i++)dot(m.x+13+i,by+j,'#0c1335');for(let j=0;j<4;j++)for(let i=-(3-j);i<=3-j;i++)dot(m.x+13+i,by+j,j?'#ffb52e':'#ffe27a'); // the gold arrow over this student
      for(const o of shots){const k=T-o.at;if(o.pop){const r=1+k*o.pop;for(let a=0;a<8+o.pop*3;a++){const z=a/(8+o.pop*3)*6.283;for(let b=0;b<2;b++)dot(o.x+Math.cos(z)*(r+b),o.y+Math.sin(z)*(r+b)*.8,k<3?'#ffffff':o.pop>1?'#ffe27a':'#a6e8ff')}}
        else if(k>=0){const f=k/9,x=o.from[0]+(o.to[0]-o.from[0])*f,y=o.from[1]+(o.to[1]-o.from[1])*f-Math.sin(f*3.14)*26,z=o.own?3:2;for(let j=-z;j<=z;j++)for(let i=-z;i<=z;i++)if(i*i+j*j<=z*z+1)dot(x+i,y+j,o.own?(i+j<0?'#ffffff':'#ffd766'):i+j<0?'#ffffff':'#a6d8f8');for(let i=1;i<4;i++)dot(x-(o.to[0]-o.from[0])*.02*i-z,y+i,o.own?'#ffb52e':'#d6ecff')}}
      for(const[at,str,x,y,z,c]of nums)Practice.digits(dot,str,x,y-Math.round(9*(1-Math.pow(1-Math.min(1,(T-at)/9),2))),z,c,RAID_W);
      fpen.putImageData(fim,0,0);pen.drawImage(fx,0,0);
    }

    // ---- the words over the picture
    const put=(e,v)=>{if(e.textContent!==v)e.textContent=v},fill=el('i',''),left=el('span','rleft'),bar=el('div','bar foe',fill,left),name=el('b','rname'),chest=el('span','rchest',icon('bag'),el('span',''));
    const CLASSES=['11','12','13','21','22','23'],which=teacher?button('mini rclass','',()=>{cls=CLASSES[(CLASSES.indexOf(cls)+1)%CLASSES.length];P.cls=cls;crowd=[];start()}):el('span','rclass','');
    const open=button('again ropen',[icon('bag'),el('span','',t('raidOpen'))],()=>{const r=R.raidOpen(s,shown);if(!r)return;s.at=Date.now();save();Sound.play('gear');P.news.push(['raidChest',{g:r.gold.toLocaleString(),n:r.ice}]);words()});
    function words(){
      const a=R.raidAt(shown),hp=falling?0:a.left,of=falling?R.RAID.hp(boss.n):a.hp;put(name,named(boss.kind)[lang]);put(which,t('classN',{n:cls[0]+'-'+cls[1]}));put(left,(hp*DMG).toLocaleString()+' / '+(of*DMG).toLocaleString());
      const v=Math.round(1000*hp/of)/10+'%';if(fill.style.width!==v)fill.style.width=v;
      const m=teacher||s.raid.from<0?null:R.raidMine(s,shown);open.hidden=!m||!m.open||!!falling;chest.hidden=!m||m.open;if(m){const o={n:Math.min(m.mine,R.RAID.need),m:R.RAID.need};put(chest.lastChild,t('raidNeed',o));chest.title=t('raidNeedLong',o)}
    }
    function start(){const known=hits(P.num,s,cls),h=known||0;shown=h;due=[];nums=[];shots=[];const from=s.raid.from;if(!teacher&&known!==null)R.raidMine(s,h);if(from!==s.raid.from)save();meet(R.raidAt(h).n);gather();asked=0;words()}
    start();
    return{
      box:(streak,purse,toast,proc)=>el('section','arena raidbox',canvas,el('div','raidhud',el('div','rtop',name,chest,which),bar),streak,purse,open,toast,proc),
      step,paint(){draw();words()},now:()=>T,
      hit(){const g=R.raidPay(s);s.gold+=g;save();const c=mine();nums.push([T,'+'+g,c.x+14,c.y-34,1,'#ffd766']);throws(c,1,true)},
      miss(){owed=true},
      end(){over=true;if(hand)hand.terminate();hand=null;for(const p of boss.pics.values())if(p)p.c.width=0;for(const c of crowd)for(const k in c.pics)if(c.pics[k]&&c.pics[k].c)c.pics[k].c.width=0;if(sync)sync()},
    };
  }
  return{state,counts,hits,fight,classOf};
})();
