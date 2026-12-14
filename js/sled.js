'use strict';
// The sled race, for one to four students. Every right answer gives a push; a wrong one spins the sled and shows the right
// word. Monsters take the empty sleds, so nobody has to wait for a full group. Each rider's own device works out where
// that rider is and tells the others, about twice a second.
const SledCore=(()=>{
  const LEN=1300,BASE=16,PUSH=14,FADE=3.5,SEATS=4,KINDS=['snowball','penguin','fox','pine','lantern'];
  const rng=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
  const fresh=()=>({d:0,boost:0,spin:0,t:0,streak:0,fin:null});
  const speed=r=>r.spin>0?5:BASE+r.boost;
  function step(r,dt){
    if(r.fin!=null)return;const v=speed(r);r.d+=v*dt;r.t+=dt;r.boost*=Math.exp(-dt/FADE);r.spin=Math.max(0,r.spin-dt);
    if(r.d>=LEN)r.fin=Math.round((r.t-(r.d-LEN)/v)*100)/100;
  }
  function answer(r,ok){if(ok){r.streak++;r.boost=Math.min(60,r.boost+PUSH*(1+Math.min(r.streak-1,5)*.1))}else{r.streak=0;r.boost*=.4;r.spin=1.1}}
  // the monsters ride the same race on every screen: go (the starting time) decides everything
  function bots(go,n){const r=rng(Math.floor(go/10)),k=KINDS.slice();return Array.from({length:n},()=>({kind:k.splice(Math.floor(r()*k.length),1)[0],time:50+r()*18,wave:r()*6}))}
  const botAt=(b,t)=>{const u=Math.max(0,t)/b.time;return u>=1?{d:LEN,fin:Math.round(b.time*100)/100}:{d:LEN*(u+Math.sin(u*Math.PI*5+b.wave)*.012*Math.min(1,u*8,(1-u)*8)),fin:null}};
  const order=l=>l.slice().sort((a,b)=>(a.fin==null)-(b.fin==null)||(a.fin!=null?a.fin-b.fin:b.d-a.d));
  return{LEN,BASE,SEATS,KINDS,rng,fresh,speed,step,answer,bots,botAt,order};
})();

const SLED_TEXT={
  title:['Sled race','そりレース'],how:['Right answers make your sled faster!','正解するとそりが速くなる！'],starts:['Starts in {n}','スタートまで{n}'],riders:['{n} of 4 students','4人中{n}人'],fill:['Monsters ride the empty sleds.','空いたそりにはモンスターが乗ります。'],
  leave:['Leave','やめる'],go:['Go!','スタート！'],again:['Race again','もう一度'],back:['Back to the square','広場へ戻る'],place:['{n} place','{n}位'],you:['You','あなた'],secs:['{n} s','{n}秒'],out:['left','退出'],result:['Finish!','ゴール！']};
const SLED_PLACE=['1st','2nd','3rd','4th'];

const Sled=(()=>{
  const C=SledCore,COLOUR=[MON_C.red,['#1f4a8a','#2f6fc4','#57a5ee','#a9d8ff'],['#1d5a3a','#2f8a50','#58b86e','#a4e59a'],['#8a5410','#d18a1e','#f7bd3c','#ffe69a']];
  const el=(tag,cls,...kids)=>{const e=document.createElement(tag);if(cls)e.className=cls;e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e};
  const button=(cls,kids,fn)=>{const b=el('button',cls,kids);b.type='button';b.onclick=fn;return b};
  // on the sled: legs out in front, hands on the rope
  const SIT={body:[0,0],near:[9,-4],far:[10,-5],hand:[24,26],farHand:[26,25],bare:true},POSE={
    ride:[{...SIT,cape:2},{...SIT,body:[0,1],cape:3}],
    push:[{...SIT,body:[2,1],hand:[27,25],farHand:[28,23],cape:5,face:'happy'},{...SIT,body:[2,0],hand:[27,25],farHand:[28,23],cape:4,face:'happy'}],
    spin:[{...SIT,body:[-3,0],hand:[20,14],farHand:[26,12],cape:-2,face:'hurt'},{...SIT,body:[-2,1],hand:[22,12],farHand:[25,15],cape:-3,face:'hurt'}],
    win:[{...SIT,farHand:[30,12],hand:[22,24],cape:1,face:'happy'},{...SIT,body:[0,-1],farHand:[27,9],hand:[22,24],cape:2,face:'happy'}]};
  let strip=null;const MORE=64; // extra snow under the picture, for the low side of the slope
  // one long repeating piece of hill. It is put down in narrow columns, each a little lower, which makes the slope
  function hill(h,top){
    if(strip&&strip.h===h&&strip.top===top)return strip;
    const W=240,rows=Array.from({length:h},()=>Array(W).fill(null)),A=SquareArt,lane=(h-MORE-top)/4;
    for(let y=top;y<h;y++)for(let x=0;x<W;x++){
      const wrap=(sx,sy,s)=>{const u=x/W;return A.smooth((x+W)/sx,y/sy,s)*(1-u)+A.smooth(x/sx,y/sy,s)*u},n=wrap(40,9,1),e=(y-top)%lane;
      let c=n>.62?'#dce9fb':n>.36?'#c8d9f4':'#b6c9ec';if(y-top<3)c='#f4f9ff';if(e<1&&y>top+3)c='#9db4dd';if(e>=1&&e<2&&y>top+3)c='#e9f2fe';if(A.rand(x,y,3)>.994)c='#ffffff';rows[y][x]=c;
    }
    return strip=Object.assign(SquareTools.toCanvas(rows),{h,top});
  }

  // box: where it goes. me, names, live (or null), words: the list to ask from
  function open(box,{me,lang=0,live,words,nickOf,tidy,leave}){
    const t=(k,v={})=>SLED_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]),still=matchMedia('(prefers-reduced-motion: reduce)').matches,now=()=>live?live.now():Date.now(),play=(n,x)=>typeof Sound!=='undefined'&&Sound.play(n,x);
    const view=el('canvas','sled-view'),g=view.getContext('2d'),tags=el('div','sq-tags'),big=el('div','sled-big'),bar=el('div','sled-bar'),stage=el('div','sled-stage',view,tags,bar,big),ask=el('div','sled-ask'),root=el('div','sled',stage,ask);box.append(root);
    let running=true,phase='wait',go=0,riders=[],mine=C.fresh(),S=2,vw=1,vh=1,top=70,tick=0,last=performance.now(),sentAt=0,q=null,asked=0,r=null,lock=0,cam=0,sparks=[],shownWait='',shownEnd='',beeped=9;
    const others=()=>live?[...live.all()].filter(([,v])=>v.who):[];
    const waiting=()=>others().filter(([,v])=>v.sled&&v.sled.go===go&&!v.sled.done);
    function wait(){
      phase='wait';mine=C.fresh();riders=[];shownWait=shownEnd='';beeped=9;big.textContent='';tags.replaceChildren();bar.replaceChildren();
      // join a race that is about to start, or begin a new one: a little longer when somebody else is around to join
      const soon=others().map(([,v])=>v.sled&&!v.sled.done&&v.sled.go).filter(x=>x>now()+1500&&x<now()+20e3).sort((a,b)=>a-b).find(x=>others().filter(([,v])=>v.sled&&v.sled.go===x).length<C.SEATS);
      go=soon||Math.round(now()+(others().length?12e3:6e3));if(live){live.set('run',null);live.set('sled',{go})}lineUp();
    }
    const rider=(id,p)=>({id,name:nickOf(p.nick),look:p.look,pics:new Map(),d:0,show:0,fin:null});
    function lineUp(){
      const l=waiting().map(([id,v])=>rider(id,tidy(v.who)));l.push(Object.assign(rider(live?live.id:'me',me),{mine:true}));l.sort((a,b)=>a.id<b.id?-1:1);
      riders=l.slice(0,C.SEATS);if(!riders.some(x=>x.mine))riders[C.SEATS-1]=l.find(x=>x.mine);
      riders=C.bots(go,C.SEATS-riders.length).map(b=>({id:b.kind,bot:b,name:TEXT['mon_'+b.kind][lang],d:0,show:0,fin:null})).concat(riders); // monsters behind, students in front
      tags.replaceChildren(...riders.map(x=>x.tag=el('span','sq-tag'+(x.mine?' mine':x.bot?' bot':''),x.name)));
      bar.replaceChildren(el('i','line'),...riders.map(x=>{x.head=el('canvas',x.mine?'mine':'');if(x.bot){const c=SquareTools.toCanvas(MONSTERS[x.bot.kind].draw({}));x.head.width=44;x.head.height=44;x.head.getContext('2d').drawImage(c,-34,x.bot.kind==='snowball'||x.bot.kind==='penguin'?-26:-14)}else heroPaint(x.head,x.look,{bare:true},'hat');return x.head}),Scene.star(true,'end'));
    }
    function showWait(){
      const s=Math.max(0,Math.ceil((go-now())/1000)),n=waiting().length+1,key=s+'|'+n;if(key===shownWait)return;if(shownWait.split('|')[1]!==String(n))lineUp();shownWait=key;
      big.textContent=s<=3?String(s):'';if(s<=3&&s<beeped){beeped=s;play('tick')}
      ask.replaceChildren(el('h2','',t('title')),el('p','how',t('how')),el('p','small',t('riders',{n:Math.min(4,n)})+(lang?'。':'. ')+t('fill')),el('p','starts',t('starts',{n:s})),button('plain',t('leave'),quit));
    }
    function start(){
      lineUp();phase='race';r=C.rng(go%2147483647);asked=0;big.textContent=t('go');play('bell');setTimeout(()=>{if(phase==='race')big.textContent=''},900);last=performance.now();nextWord();
    }
    // everybody in a race gets the same words in the same order
    function nextWord(){
      const w=words[Math.floor(r()*words.length)],je=asked++%2===1,wrong=PracticeCore.wrong(w,words,null,r),opts=QuizCore.shuffle([w,...wrong],r),text=x=>je?x.w:PracticeCore.brief(x);q={w,opts};lock=0;
      const list=opts.map((x,i)=>{const b=button('choice'+(text(x).length>(je?11:8)?' tight':''),[el('span','key',i+1),el('span','lab',text(x))],()=>pick(i));b.lang=je?'en':'ja';return b});
      const head=el('p','sled-word',je?PracticeCore.brief(w):w.w);head.lang=je?'ja':'en';ask.replaceChildren(head,el('div','choices',list));q.list=list;
    }
    function pick(i){
      if(phase!=='race'||lock||mine.fin!=null)return;const ok=q.opts[i]===q.w;C.answer(mine,ok);tell();lock=1;play(ok?'right':'wrong',mine.streak);
      q.list.forEach((b,k)=>{b.disabled=true;if(q.opts[k]===q.w)b.classList.add('good');else if(k===i)b.classList.add('bad')});
      if(ok)for(let k=0;k<12;k++)sparks.push([Math.random()*10-26,Math.random()*-16-2,-40-Math.random()*70,-20-Math.random()*25,tick]);
      const word=q;setTimeout(()=>{if(running&&q===word&&phase==='race'&&mine.fin==null)nextWord()},ok?260:1500);
    }
    function tell(){sentAt=performance.now();if(live)live.set('run',{go,d:Math.round(mine.d),v:Math.round(C.speed(mine)),t:Math.round(live.now()),fin:mine.fin,s:mine.spin>0?1:0})}
    function end(){
      phase='end';tell();if(live)live.set('sled',{go,done:true});const p=C.order(riders).findIndex(x=>x.mine);play(p===0?'win':'done');big.textContent=t('result');setTimeout(()=>{if(phase==='end')big.textContent=''},1500);
    }
    function showEnd(){
      const l=C.order(riders),key=l.map(x=>x.id+x.fin+(x.gone||'')).join();if(key===shownEnd)return;shownEnd=key;
      ask.replaceChildren(el('ol','sled-rank',l.map((x,i)=>el('li',x.mine?'me':'',el('b','',lang?(i+1)+'位':SLED_PLACE[i]),el('span','',x.name),el('i','',x.fin!=null?t('secs',{n:x.fin.toFixed(1)}):x.gone?t('out'):'…')))),el('div','sled-two',button('main',t('again'),wait),button('plain',t('back'),quit)));
    }
    function quit(){if(!running)return;running=false;watch.disconnect();removeEventListener('keydown',onKey);root.remove();if(live){live.set('sled',null);live.set('run',null)}leave()}
    const onKey=e=>{if(/^[1-4]$/.test(e.key)&&!e.repeat&&phase==='race'){e.preventDefault();pick(e.key-1)}};addEventListener('keydown',onKey);

    function fit(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;S=Math.max(2,Math.round(Math.min(w/250,h/150)));vw=Math.ceil(w/S);vh=Math.ceil(h/S);view.width=vw;view.height=vh;view.style.width=vw*S+'px';view.style.height=vh*S+'px';top=Math.max(40,Math.round(vh*.36))}
    const watch=new ResizeObserver(fit);watch.observe(stage);fit();
    const picOf=(x,name)=>{const i=Math.floor(tick/4)%2,k=name+i;if(!x.pics.has(k))x.pics.set(k,SquareTools.toCanvas(heroPixels(x.look,POSE[name][i])));return x.pics.get(k)};
    const sleds=COLOUR.map(c=>SquareTools.toCanvas(SquareArt.sled(c)));

    function where(x,sec,dt){
      if(x.mine){x.d=mine.d;x.fin=mine.fin;x.spin=mine.spin>0;x.fast=mine.boost>22}
      else if(x.bot){const a=C.botAt(x.bot,sec);x.fast=a.d-x.d>.6;x.d=a.d;x.fin=a.fin}
      else{const rec=live&&live.all().get(x.id);if(!rec||!rec.sled){x.gone=x.fin==null}else if(rec.run&&rec.run.go===go){const u=rec.run,fin=Number.isFinite(u.fin)&&u.fin>15?u.fin:null;x.fin=u.fin!=null?fin:null;x.spin=!!u.s;x.fast=u.v>38;x.d=Math.min(C.LEN,Math.max(0,+u.d||0)+(x.fin!=null?C.LEN:Math.min(3,Math.max(0,(live.now()-u.t)/1000))*Math.min(90,Math.max(0,+u.v||0))))}}
      x.show+=(x.d-x.show)*Math.min(1,dt*5);
    }
    const px=Math.round,slope=x=>Math.floor((x-vw/2)/9);
    function draw(sec){
      g.imageSmoothingEnabled=false;const SKY=['#0a0f2c','#0e183f','#142555','#1d386f','#2c568f'];SKY.forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,Math.floor(i*(top+14)/5),vw,Math.ceil((top+14)/5)+1)});
      const way=cam*4;for(let i=0;i<26;i++){const x=(SquareArt.rand(i,1,5)*(vw+20)-way*.01)%(vw+20);g.fillStyle=i%5?'#8fa9dd':'#ffffff';g.fillRect(px((x+vw+20)%(vw+20)),px(SquareArt.rand(i,2,5)*top*.7),1,1)}
      for(const[sp,h,c,s]of[[.05,30,'#24407a','#d8e6fa'],[.14,17,'#162a57','#9fb9dd']])for(let x=0;x<vw;x++){const u=(x+way*sp)/(h*1.5),f=Math.abs(u%1-.5)*2,y=top+slope(x)-h*(.35+f*(.4+SquareArt.rand(Math.floor(u+.5),3,h)*.35));g.fillStyle=c;g.fillRect(x,px(y),1,vh);g.fillStyle=s;g.fillRect(x,px(y),1,Math.max(0,px((f-.55)*h*.4)))}
      for(let i=Math.floor(way*.5/34)-1;i*34-way*.5<vw+30;i++){const x=px(i*34-way*.5+SquareArt.rand(i,4,8)*16),h=16+px(SquareArt.rand(i,5,8)*12),y=top+slope(x)+2;for(let j=0;j<h;j++){const w=Math.round(1+j%6*.8+j*.22);g.fillStyle=j%6===0?'#b7cbea':'#123a52';g.fillRect(x-w,y-h+j,w*2,1)}}
      const H=hill(vh+MORE,top),W=H.width;for(let x=0;x<vw;x+=9-(((x-px(vw/2))%9)+9)%9||9){const w=9-(((x-px(vw/2))%9)+9)%9||9,u=((x+px(way))%W+W)%W,dy=slope(x+.5);g.drawImage(H,u,0,Math.min(w,W-u),vh+MORE,x,dy,Math.min(w,W-u),vh+MORE);if(w>W-u)g.drawImage(H,0,0,w-(W-u),vh+MORE,x+W-u,dy,w-(W-u),vh+MORE)}
      const lane=(vh-top)/4,X0=Math.round(vw*.56),STAG=Math.min(26,vw*.12),line=(d,f)=>{const x=px(X0+(d-cam)*4);if(x>-40&&x<vw+40)f(x)};
      for(let d=Math.floor(cam/40-2)*40;d<cam+120;d+=40)if(d>0&&d<C.LEN)line(d,x=>{for(const[y,c]of[[top+4,'#d8234a'],[vh-3,'#2f6fc4']]){const Y=px(y+slope(x));g.fillStyle='#26305c';g.fillRect(x,Y-18,2,18);g.fillStyle=c;g.fillRect(x+2,Y-18,9,6);g.fillRect(x+2,Y-12,5,1)}});
      for(const d of[0,C.LEN])line(d,x=>{for(let j=0;j<vh-top;j++){const s=px(j*STAG/lane);for(let i=0;i<8;i++){g.fillStyle=((i>>1)+(j>>1))%2?'#1b2550':'#ffffff';g.fillRect(x-s+i+10,top+j+slope(x-s),1,1)}}});
      riders.forEach((x,i)=>{
        const off=(x.show-cam)*4,far=vw*.34,X=px(X0-10-(i-.5)*STAG+(x.mine?0:Math.sign(off)*far*(1-Math.exp(-Math.abs(off)/far)))),wob=x.spin?px(Math.sin(tick*1.4)*3):0,hop=phase==='race'&&!still?px(Math.abs(Math.sin(tick*.5+i*2))*1.3):0,Y=px(top+lane*(i+.78)+slope(X))-hop;
        g.fillStyle='rgba(52,74,132,.4)';g.fillRect(X-20,Y-2+hop,42,3);
        if(phase==='race'&&x.fin==null)for(let k=0;k<(x.fast?9:4);k++){const u=(tick*(x.fast?1.5:1)+k*5)%15;g.globalAlpha=1-u/15;g.fillStyle='#ffffff';g.fillRect(X-22-px(u*2.4),Y-2-px(SquareArt.rand(k,tick>>2,i)*(x.fast?9:4)),2,2)}g.globalAlpha=1;
        if(x.bot){const l=MONSTERS[x.bot.kind].moves[x.fin!=null?'idle':'idle'],k=x.bot.kind,key='p'+(tick>>3)%l.length;x.pics=x.pics||new Map();if(!x.pics.has(key))x.pics.set(key,SquareTools.toCanvas(MONSTERS[k].draw(l[(tick>>3)%l.length][0])));g.drawImage(sleds[i],X-24,Y-19);g.save();g.translate(X-1,Y-8);g.scale(-1,1);g.drawImage(x.pics.get(key),-MON_X,-MON_G);g.restore()}
        else{const n=x.fin!=null?'win':x.spin?'spin':x.fast?'push':'ride';g.drawImage(picOf(x,n),X-38+wob,Y-59);g.drawImage(sleds[i],X-24,Y-19+(x.spin?wob&1:0))}
        if(x.mine){for(const s of sparks){const u=(tick-s[4])/20;if(u<.7){g.fillStyle=s[4]%2?'#ffd43f':'#7fdcff';g.fillRect(px(X+s[0]+s[2]*u),px(Y+s[1]+s[3]*u+90*u*u),2,2)}}}
        x.tag.style.transform=`translate(${px((X-2)*S)}px,${px((Y-(x.bot?['pine','lantern','fox'].includes(x.bot.kind)?62:46:50))*S)}px) translate(-50%,-100%)`;
        const pc=Math.min(1,x.show/C.LEN);x.head.style.left=`calc((100% - 44px)*${pc.toFixed(4)})`;x.head.style.opacity=x.gone?.35:1;
      });
      sparks=sparks.filter(s=>tick-s[4]<14);
      if(!still)for(let i=0;i<46;i++){const z=SquareArt.rand(i,1,9),x=SquareArt.rand(i,2,9)*vw-way*(.3+z*.5)+tick*.1,y=SquareArt.rand(i,3,9)*vh+tick*(.5+z);g.fillStyle='rgba(255,255,255,'+(.4+z*.5)+')';g.fillRect(px((x%vw+vw)%vw),px(y%vh),z>.75?2:1,z>.75?2:1)}
    }
    function loop(at){
      if(!running||!root.isConnected){if(running)quit();return}requestAnimationFrame(loop);
      const gap=(at-last)/1000;if(gap<.015)return;last=at;tick=Math.floor(at/50);const sec=(now()-go)/1000,dt=Math.min(.1,gap);
      if(phase==='wait'){showWait();if(sec>=0)start()}
      if(phase==='race'){for(let left=Math.min(gap,30);left>0;left-=.1)C.step(mine,Math.min(.1,left));if(at-sentAt>450)tell();if(mine.fin!=null)end()}
      for(const x of riders)where(x,phase==='wait'?0:sec,dt);
      const m=riders.find(x=>x.mine);m.show=m.d;cam=m.d;if(phase==='end')showEnd();draw(sec);
    }
    wait();requestAnimationFrame(loop);
    return{peek:()=>({phase,go,mine,q,riders:riders.map(x=>({id:x.id,name:x.name,d:x.d,fin:x.fin,bot:!!x.bot,gone:!!x.gone}))}),pick,quit};
  }
  return{open};
})();
if(typeof module!=='undefined')module.exports={SledCore};
