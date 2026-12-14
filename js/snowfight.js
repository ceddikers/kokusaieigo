'use strict';
// Snowball fight, three against three, for one minute. Every right answer makes a snowball (three in a row: a giant one,
// worth two). Tap a rival to throw it. Nobody is knocked out. A throw is [time, who it is for, size], and the score is only
// the sum of the throws, so every screen comes to the same result. Monsters fill the empty places.
const SnowCore=(()=>{
  const TIME=60,SEATS=6,FLY=.7,MAX=5; // even seats are the red team, odd seats the blue
  function bot(go,seat){const r=Lobby.rng(Math.floor(go/10)+seat*7919),l=[];for(let t=3+r()*4;t<TIME;t+=5+r()*4.2)l.push([Math.round(t*100)/100,Math.floor(r()*3)*2+1-seat%2,r()<.14?2:1]);return l}
  // what arrives from others is checked: right kind of numbers, the other team, and not more than anybody could throw
  const clean=(l,seat)=>Array.isArray(l)?l.filter(q=>Array.isArray(q)&&q[0]>=0&&q[0]<=TIME&&Number.isInteger(q[1])&&q[1]>=0&&q[1]<SEATS&&q[1]%2!==seat%2).slice(0,60).map(q=>[q[0],q[1],q[2]===2?2:1]):[];
  const points=(l,sec=1e9)=>l.reduce((n,q)=>n+(q[0]+FLY<=sec?q[2]:0),0);
  const score=(lists,sec)=>lists.reduce((s,l,i)=>{s[i%2]+=points(l,sec);return s},[0,0]);
  const fresh=()=>({ammo:[],streak:0,at:0});
  function answer(m,ok){if(!ok){m.streak=0;return 0}m.streak++;const size=m.streak%3?1:2;if(m.ammo.length<MAX)m.ammo.push(size);else if(size===2)m.ammo[0]=2;return size}
  return{TIME,SEATS,FLY,MAX,bot,clean,points,score,fresh,answer};
})();

const SNOW_TEXT={title:['Snowball fight','雪合戦'],how:['Right answers make snowballs!','正解すると雪玉ができる！'],us:['Your team','味方'],them:['Rivals','相手'],tap:['Tap a rival to throw!','相手をタップして投げよう！'],none:['Answer to make a snowball','正解して雪玉を作ろう'],win:['Your team wins!','味方の勝ち！'],lose:['The rivals win!','相手の勝ち！'],draw:['It’s a draw!','引き分け！'],pts:['{n} points','{n}点']};

const SnowFight=(()=>{
  const C=SnowCore,{el,button}=SquareTools;
  function open(box,{me,lang=0,live,words,nickOf,tidy,room=0,leave}){
    const t=(k,v={})=>SNOW_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]),u=Lobby.words(lang),play=(n,x)=>typeof Sound!=='undefined'&&Sound.play(n,x),still=matchMedia('(prefers-reduced-motion: reduce)').matches,cast=Square.cast;
    const view=el('canvas','sled-view'),g=view.getContext('2d'),tags=el('div','sq-tags'),big=el('div','sled-big'),us=el('b',''),them=el('b',''),clock=el('span','sf-clock'),top=el('div','sf-top',el('div','sf-us',el('span','',t('us')),us),clock,el('div','sf-them',them,el('span','',t('them')))),ammo=el('div','sf-ammo'),stage=el('div','sled-stage sf-stage',view,tags,top,ammo,big),ask=el('div','sled-ask'),root=el('div','sled',stage,ask);box.append(root);
    let running=true,phase='wait',S=2,vw=1,vh=1,hz=50,tick=0,last=0,seats=[],mySeat=0,throws=[],mine=C.fresh(),puffs=[],shownEnd='',shownAmmo='';
    const G=Lobby.group({live,key:'snow',seats:C.SEATS,lang,me,nickOf,tidy,title:t('title'),how:t('how'),ask,big,quit,start:()=>{phase='play';line();next()}});
    const sec=()=>(G.now()-G.go)/1000;
    function line(){
      const l=G.people(),b=Lobby.bots(G.go,C.SEATS-l.length);mySeat=l.findIndex(p=>p.mine);
      // a monster always throws as if it were there from the start, so lists are made once and kept
      seats=Array.from({length:C.SEATS},(_,i)=>{const p=l[i]||{bot:b[i-l.length],id:'bot'+i,name:TEXT['mon_'+b[i-l.length]][lang]};return{...p,seat:i,pics:new Map(),seed:i*37,x:0,y:0,go:null,rest:'',act:null,sent:0,hit:0,gotAt:-99,out:false}});
      throws=seats.map(p=>p.bot?C.bot(G.go,p.seat):[]);tags.replaceChildren(...seats.map(p=>p.tag=el('span','sq-tag'+(p.mine?' mine':p.bot?' bot':''),p.name)));place();
    }
    function begin(){phase='wait';mine=C.fresh();puffs=[];shownEnd=shownAmmo='';if(live)live.set('fight',null);G.open();line();ammo.replaceChildren()}
    // your team always stands on the left
    function place(){
      const sp=[[.15,.42],[.31,.68],[.15,.96]];
      for(const p of seats){const[a,b]=sp[p.seat>>1],ours=p.seat%2===mySeat%2,mid=Math.min(vw,300),x=(vw-mid)/2+a*mid;p.x=Math.round(ours?x:vw-x);p.y=Math.round(hz+(vh-hz)*b)-3;p.face=ours?1:-1}
    }
    function next(){if(!running||phase!=='play')return;const card=SquareTools.ask(words,lang,ok=>{if(!mine.ammo.length)mine.at=performance.now();C.answer(mine,ok);play(ok?'right':'wrong',mine.streak);setTimeout(()=>{if(ask.firstChild===card)next()},ok?280:1500)});ask.replaceChildren(card)}
    function toss(to){
      const s=sec();if(phase!=='play'||!mine.ammo.length||s<0||s>C.TIME)return;const size=mine.ammo.shift();mine.at=performance.now();throws[mySeat].push([Math.round(s*100)/100,to,size]);if(live)live.set('fight',{go:G.go,l:throws[mySeat]});
    }
    view.onpointerdown=e=>{const b=view.getBoundingClientRect(),x=(e.clientX-b.left)/S,y=(e.clientY-b.top)/S,r=seats.filter(p=>p.seat%2!==mySeat%2).sort((p,q)=>Math.hypot(p.x-x,p.y-22-y)-Math.hypot(q.x-x,q.y-22-y))[0];if(r)toss(r.seat)};

    function showEnd(){
      const[a,b]=[mySeat%2,1-mySeat%2].map(i=>C.score(throws)[i]),key=throws.map(l=>l.length).join();if(key===shownEnd)return;const first=!shownEnd;shownEnd=key;
      if(first){play(a>b?'win':a<b?'lost':'done');SquareTools.ending(stage,a>b,lang)}
      const l=seats.map(p=>[p,C.points(throws[p.seat])]).filter(([p])=>p.seat%2===mySeat%2).sort((p,q)=>q[1]-p[1]);
      ask.replaceChildren(el('p','rv-end',a>b?t('win'):a<b?t('lose'):t('draw')),el('ol','sled-rank sf-rank',l.map(([p,n])=>el('li',p.mine?'me':'',el('span','',p.name),el('i','',t('pts',{n}))))),el('div','sled-two',button('main',u('again'),begin),button('plain',u('back'),quit)));
    }
    function fit(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;S=Math.max(2,Math.round(Math.min(w/210,h/185)));vw=Math.ceil(w/S);vh=Math.ceil(h/S);view.width=vw;view.height=vh;view.style.width=vw*S+'px';view.style.height=vh*S+'px';hz=Math.round(vh*.34);place()}
    const watch=new ResizeObserver(fit);watch.observe(stage);fit();const wall=SquareTools.toCanvas(SquareArt.fort());

    const px=Math.round,ball=(x,y,n)=>{const r=n===2?5:3;g.fillStyle='#7d9bd0';g.fillRect(px(x)-r,px(y)-r+1,r*2,r*2);g.fillRect(px(x)-r+1,px(y)-r,r*2-2,r*2+2);g.fillStyle='#ffffff';g.fillRect(px(x)-r+1,px(y)-r+1,r*2-2,r*2-2)};
    function draw(s){
      g.imageSmoothingEnabled=false;g.drawImage(Lobby.field(room,vw,vh,hz),0,0);
      for(const p of[...seats].sort((a,b)=>a.y-b.y)){
        const hop=tick-p.gotAt<12,rival=p.seat%2!==mySeat%2;g.fillStyle='rgba(52,74,132,.4)';g.fillRect(p.x-12,p.y-1,25,3);g.globalAlpha=p.out?.4:1;g.save();
        if(p.bot){const jump=p.act&&tick-p.act.at<8?px(Math.sin((tick-p.act.at)/8*Math.PI)*7):0;g.translate(p.x,p.y-jump);g.scale(-p.face,1);g.drawImage(cast.mon(p.bot,hop?'hurt':'idle',hop?tick-p.gotAt:tick+p.seed),-MON_X,-MON_G)}
        else{if(phase==='end'&&!p.act)p.rest='';const[c]=cast.frame(p,tick);g.translate(p.x,p.y);g.scale(p.face,1);g.drawImage(c,p.face<0?-34:-33,-52)}
        g.restore();g.globalAlpha=1;g.save();g.translate(p.x+p.face*20,p.y+4);g.scale(p.face,1);g.drawImage(wall,-17,-22);g.restore();
        if(rival&&mine.ammo.length&&phase==='play'){const y=p.y-(p.bot?66:77)+px(Math.sin(tick*.3)*2);g.fillStyle='#0c1335';for(let j=0;j<6;j++)g.fillRect(p.x-6+j,y+j-1,13-j*2,2);g.fillStyle='#ffd43f';for(let j=0;j<5;j++)g.fillRect(p.x-4+j,y+j,9-j*2,1)}
        Lobby.tagAt(p,p.x*S,(p.y-56)*S,vw*S);
      }
      throws.forEach((l,i)=>{for(const[at,to,n]of l){const k=(s-at-.25)/(C.FLY-.25);if(k<0||k>1)continue;const a=seats[i],b=seats[to],x=a.x+a.face*12,y=a.y-32;ball(x+(b.x-x)*k,y+(b.y-26-y)*k-Math.sin(k*Math.PI)*34,n)}});
      puffs=puffs.filter(q=>{const k=tick-q[2];if(k>14)return false;for(let i=0;i<(q[3]===2?26:13);i++){const a=SquareArt.rand(i,q[2])*6.28,v=1+SquareArt.rand(i,3)*2.6;g.fillStyle=i%3?'#ffffff':'#b3cbef';const z=k<6?3:2;g.fillRect(px(q[0]+Math.cos(a)*v*k),px(q[1]+Math.sin(a)*v*k*.7+k*k*.12),z,z)}return true});
      if(!still)for(let i=0;i<40;i++){const z=SquareArt.rand(i,1,9);g.fillStyle=`rgba(255,255,255,${.4+z*.5})`;g.fillRect(px((SquareArt.rand(i,2,9)*vw+Math.sin(tick*.03+i)*8+vw)%vw),px((SquareArt.rand(i,3,9)*vh+tick*(.4+z*.7))%vh),z>.75?2:1,z>.75?2:1)}
    }
    function loop(at){
      if(!running)return;if(!root.isConnected)return quit();requestAnimationFrame(loop);if(at-last<15)return;last=at;tick=Math.floor(at/50);
      if(phase==='wait'){const n=G.people().length;if(n!==seats.filter(p=>!p.bot).length)line();G.wait()}
      const s=phase==='wait'?-1:sec();
      if(phase!=='wait'){
        for(const p of seats){
          if(!p.bot&&!p.mine){const r=live&&live.all().get(p.id);if(r&&r.fight&&r.fight.go===G.go){const l=C.clean(r.fight.l,p.seat);if(l.length>=throws[p.seat].length)throws[p.seat]=l}p.out=!G.here(p.id)}
          const l=throws[p.seat];while(p.sent<l.length&&l[p.sent][0]<=s){if(s-l[p.sent][0]<1)p.act={k:'throw',at:tick};p.sent++}
          while(p.hit<l.length&&l[p.hit][0]+C.FLY<=s){const[,to,n]=l[p.hit++],b=seats[to];if(s-l[p.hit-1][0]>2)continue;puffs.push([b.x,b.y-26,tick,n]);b.gotAt=tick;if(!b.bot)b.act={k:'hit',at:tick};play(b.mine||p.mine?'thud':'')}
        }
        if(phase==='play'){
          // whoever does not tap still joins in: after a few seconds the snowball flies by itself
          if(mine.ammo.length&&at-mine.at>4000)toss(Math.floor(Math.random()*3)*2+1-mySeat%2);
          if(s>C.TIME+C.FLY+.4){phase='end';G.finish();ammo.replaceChildren()}
        }
      }
      const sc=C.score(throws,s),left=Math.max(0,Math.ceil(C.TIME-Math.max(0,s))),put=(e,x)=>{if(e.textContent!==String(x))e.textContent=x};put(us,sc[mySeat%2]);put(them,sc[1-mySeat%2]);put(clock,left);
      const k=phase==='play'?mine.ammo.join():'x';if(phase==='play'&&k!==shownAmmo){shownAmmo=k;ammo.replaceChildren(...mine.ammo.map(n=>{const i=icon('snowball');if(n===2)i.classList.add('giant');return i}),el('span','',t(mine.ammo.length?'tap':'none')))}
      if(phase==='end')showEnd();draw(s);
    }
    function quit(){if(!running)return;running=false;watch.disconnect();root.remove();G.stop();if(live)live.set('fight',null);leave()}
    begin();requestAnimationFrame(loop);
    return{peek:()=>({phase,go:G.go,mySeat,ammo:mine.ammo.slice(),score:C.score(throws),sec:sec(),seats:seats.map(p=>p.name+(p.out?' gone':''))}),answer:ok=>ask.firstChild.pick&&ask.firstChild.pick(ok),toss,quit};
  }
  return{open};
})();
if(typeof module!=='undefined')module.exports={SnowCore};
