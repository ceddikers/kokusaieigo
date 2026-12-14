'use strict';
// Tug of war for two. Both see the same word; whoever is right first pulls the rope one step. Three steps ahead wins.
// An answer is kept as its time in milliseconds: above zero = right, below zero = wrong, zero = no answer in time.
// From the two lists of answers both screens work out the same rounds, starting times and winner.
const TugCore=(()=>{
  const LIMIT=8000,REST=2000,WIN=3,ROUNDS=12;
  function resolve(a,b,go=0){
    let pull=0,start=go;const wins=[];
    for(let r=0;r<ROUNDS;r++){
      if(a[r]==null||b[r]==null)return{r,start,pull,wins,over:false};
      const x=a[r]>0?a[r]:1e9,y=b[r]>0?b[r]:1e9,w=x<y?1:y<x?-1:0;pull+=w;wins.push(w);start+=Math.max(Math.abs(a[r])||LIMIT,Math.abs(b[r])||LIMIT)+REST;
      if(Math.abs(pull)>=WIN)return{r:r+1,start,pull,wins,over:true};
    }
    return{r:ROUNDS,start,pull,wins,over:true};
  }
  const clean=l=>Array.isArray(l)?l.slice(0,ROUNDS).map(v=>Number.isFinite(v)?Math.max(-LIMIT,Math.min(LIMIT,Math.round(v))):0):[];
  // how a monster answers, word by word
  const bot=go=>{const r=Lobby.rng(Math.floor(go/10)+5);return Array.from({length:ROUNDS},()=>{const ms=Math.round(2600+r()*3600);return r()<.7?ms:-ms})};
  return{LIMIT,REST,WIN,ROUNDS,resolve,clean,bot};
})();

const TUG_TEXT={title:['Tug of war','つなひき'],how:['Be right first to pull the rope!','先に正解してつなを引こう！'],you:['You pull!','引いた！'],rival:['{n} pulls!','{n}が引いた！'],none:['Nobody pulls!','引き分け！'],wait:['Waiting for {n}…','{n}を待っています…'],win:['You win!','あなたの勝ち！'],lose:['{n} wins!','{n}の勝ち！'],draw:['It’s a draw!','引き分け！'],left:['{n} left. You win!','{n}が退出しました。あなたの勝ち！']};

const Tug=(()=>{
  const C=TugCore,{el,button}=SquareTools;
  const PULL=[{body:[-4,2],hand:[26,24],farHand:[29,23],near:[6,0],far:[-6,0],face:'shout',cape:2,bare:true},{body:[-5,3],hand:[25,25],farHand:[28,24],near:[6,0],far:[-7,0],face:'shout',cape:3,bare:true}],HOLD=[{body:[-2,1],hand:[26,24],farHand:[29,23],near:[4,0],far:[-4,0],bare:true},{body:[-2,2],hand:[26,25],farHand:[29,24],near:[4,0],far:[-4,0],bare:true}];
  function open(box,{me,lang=0,live,words,nickOf,tidy,room=0,leave}){
    const t=(k,v={})=>TUG_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]),u=Lobby.words(lang),play=(n,x)=>typeof Sound!=='undefined'&&Sound.play(n,x),cast=Square.cast;
    const view=el('canvas','sled-view'),g=view.getContext('2d'),tags=el('div','sq-tags'),big=el('div','sled-big tg-big'),fill=el('i',''),time=el('div','tg-time',fill),stage=el('div','sled-stage',view,tags,time,big),ask=el('div','sled-ask'),root=el('div','sled',stage,ask);box.append(root);
    let running=true,phase='wait',S=3,vw=1,vh=1,hz=40,tick=0,last=0,two=[],a=[],b=[],bot=null,asked=-1,told=0,show=0,heave=-99,card=null,ended='',right=0;
    const G=Lobby.group({live,key:'tug',seats:2,lang,me,nickOf,tidy,title:t('title'),how:t('how'),ask,big,quit,start:()=>{line();phase='play'}});
    function line(){
      const l=G.people(),m=l.find(p=>p.mine),o=l.find(p=>!p.mine)||(k=>({bot:k,id:'bot',name:TEXT['mon_'+k][lang]}))(Lobby.bots(G.go,1)[0]);bot=o.bot?C.bot(G.go):null;
      two=[m,o].map((p,i)=>({...p,pics:new Map(),own:new Map(),seed:i*31,x:0,y:0,go:null,rest:'',act:null,side:i?-1:1}));tags.replaceChildren(...two.map(p=>p.tag=el('span','sq-tag'+(p.mine?' mine':''),p.name)));
    }
    function begin(){phase='wait';a=[];b=[];asked=-1;told=0;show=0;card=null;ended='';right=0;if(live)live.set('pull',null);G.open();line()}
    const tell=()=>{if(live)live.set('pull',{go:G.go,a})};
    function shout(x,ms=1500){big.textContent=x;setTimeout(()=>{if(big.textContent===x)big.textContent=''},ms)}
    function finish(pull,why){
      phase='end';G.finish();const w=why||pull>0?1:pull<0?-1:0;play(w>0?'win':w<0?'lost':'done');SquareTools.ending(stage,w>0,lang);ended=w;for(const p of two)if(!p.bot)p.act={k:p.side===w||!w?'cheer':'hit',at:tick};
      ask.replaceChildren(el('p','rv-end',why||(w>0?t('win'):w<0?t('lose',{n:two[1].name}):t('draw'))),el('div','sled-two',button('main',u('again'),begin),button('plain',u('back'),quit)));
    }
    function round(now){
      const o=two[1];
      if(bot){const q=C.resolve(a,b,G.go);const w=bot[b.length];if(!q.over&&b.length<=q.r&&w!=null&&now-q.start>=Math.abs(w))b.push(w)}
      else{const r=live.all().get(o.id);if(r&&r.pull&&r.pull.go===G.go){const l=C.clean(r.pull.a);if(l.length>b.length)b=l}}
      const q=C.resolve(a,b,G.go);
      if(q.wins.length>told){const w=q.wins[told++];heave=tick;shout(w>0?t('you'):w<0?t('rival',{n:o.name}):t('none'));play(w>0?'go':'thud')}
      if(q.over)return now>q.start-C.REST+1300?finish(q.pull):0;
      if(!bot&&(!G.here(o.id)||now-q.start>C.LIMIT+5000&&b[q.r]==null))return finish(1,t('left',{n:o.name}));
      const past=now-q.start;
      if(past>=0&&asked<q.r){asked=q.r;const n=q.r;card=SquareTools.ask(words,lang,ok=>{if(a.length!==n)return;const ms=Math.max(200,Math.min(C.LIMIT,Math.round(G.now()-q.start)));right=ok?right+1:0;a.push(ok?ms:-ms);play(ok?'right':'wrong',right);tell()},Lobby.rng(Math.floor(G.go/10)+q.r*977+1));ask.replaceChildren(card)}
      if(past>C.LIMIT&&a[q.r]==null&&asked===q.r){a.push(0);card.show();right=0;tell()}
      const on=past>=0&&a[q.r]==null;fill.style.width=(on?Math.max(0,100-past/C.LIMIT*100):0)+'%';
      show+=(q.pull-show)*.12;
      if(!on&&past>600&&a[q.r]!=null&&b[q.r]==null&&!big.textContent)big.textContent=t('wait',{n:o.name});else if(big.textContent===t('wait',{n:o.name})&&b[q.r]!=null)big.textContent='';
    }
    function fit(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;S=Math.max(2,Math.round(Math.min(w/155,h/115)));vw=Math.ceil(w/S);vh=Math.ceil(h/S);view.width=vw;view.height=vh;view.style.width=vw*S+'px';view.style.height=vh*S+'px';hz=Math.round(vh*.48)}
    const watch=new ResizeObserver(fit);watch.observe(stage);fit();const px=Math.round,heap=SquareTools.toCanvas(SquareArt.heap());
    function draw(){
      g.imageSmoothingEnabled=false;g.drawImage(Lobby.field(room,vw,vh,hz),0,0);const y=Math.round(Math.min(vh-12,hz+(vh-hz)*.62)),c=vw/2,off=-show*9,busy=tick-heave<16,jerk=busy?Math.sin((tick-heave)/16*Math.PI)*2:0,gap=Math.min(62,vw*.36);
      // the steps on the snow, and a heap in the middle for the loser
      for(let i=-3;i<=3;i++){g.fillStyle=i?'#8ea6d4':'#d8234a';g.fillRect(px(c+i*9)-(i?0:1),y+3,i?1:3,i%3?4:7)}
      const hx=[c-gap+off-jerk,c+gap+off-jerk],hold=phase==='end'?0:1;
      if(hold){for(let x=px(hx[0]+12);x<=px(hx[1]-12);x++){const s=Math.round(Math.sin(tick*.7+x*.4)*(busy?1:.4));g.fillStyle=x%4<2?'#d39a5e':'#a8683a';g.fillRect(x,y-27+s,1,2);g.fillStyle='#65402f';g.fillRect(x,y-25+s,1,1)}g.fillStyle='#d8234a';g.fillRect(px(c+off-jerk)-2,y-29,5,10);g.fillStyle='#ff9a78';g.fillRect(px(c+off-jerk)-2,y-29,5,2)}
      two.forEach((p,i)=>{
        const lost=phase==='end'&&ended===-p.side,x=px(lost?c+(i?14:-14):phase==='end'?c+(i?gap:-gap):Math.max(24,Math.min(vw-24,hx[i])));g.fillStyle='rgba(52,74,132,.4)';g.fillRect(x-13,y-1,27,3);g.save();g.translate(x,y);g.scale(p.side,1);
        if(p.bot)g.drawImage((g.scale(-1,1),cast.mon(p.bot,lost?'stun':'idle',lost?10:busy?tick*2:tick)),-MON_X,-MON_G);
        else if(phase==='end'){if(!lost&&!p.act)p.act={k:'cheer',at:tick};const[k]=cast.frame(p,tick);g.drawImage(k,-33,-52)}
        else{const l=busy?PULL:HOLD,n=Math.floor(tick/(busy?3:9))%2,key=(busy?'p':'h')+n;if(!p.own.has(key))p.own.set(key,SquareTools.toCanvas(heroPixels(p.look,l[n])));g.drawImage(p.own.get(key),-33,-52)}
        g.restore();if(lost)g.drawImage(heap,x-20,y-9);Lobby.tagAt(p,x*S,(y-(p.bot?58:55))*S,vw*S);
      });
      for(let i=0;i<30;i++){const z=SquareArt.rand(i,1,9);g.fillStyle=`rgba(255,255,255,${.4+z*.5})`;g.fillRect(px((SquareArt.rand(i,2,9)*vw+Math.sin(tick*.03+i)*8+vw)%vw),px((SquareArt.rand(i,3,9)*vh+tick*(.3+z*.6))%vh),1,1)}
    }
    function loop(at){
      if(!running)return;if(!root.isConnected)return quit();requestAnimationFrame(loop);if(at-last<15)return;last=at;tick=Math.floor(at/50);
      if(phase==='wait'){if(G.people().length!==two.filter(p=>!p.bot).length)line();G.wait()}else if(phase==='play')round(G.now());draw();
    }
    function quit(){if(!running)return;running=false;watch.disconnect();root.remove();G.stop();if(live)live.set('pull',null);leave()}
    begin();requestAnimationFrame(loop);
    return{peek:()=>({phase,go:G.go,a:a.slice(),b:b.slice(),...C.resolve(a,b,G.go),rival:two[1].name,q:card&&card.q.w.w,asking:asked===a.length}),answer:ok=>card&&card.pick(ok),quit};
  }
  return{open};
})();
if(typeof module!=='undefined')module.exports={TugCore};
