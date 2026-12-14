'use strict';
// Ice fishing at the pond: read the word, then tap the fish that carries its meaning. There is no clock and nothing to lose.
// Everybody at the hole fills the same bucket, and every ten fish together bring up a giant one.
const FISH_TEXT={title:['Ice fishing','氷の上の魚つり'],find:['Tap the right fish','正しい魚をタップしよう'],mine:['You: {n}','あなた：{n}匹'],team:['Together','みんなで'],big:['A giant fish! Great teamwork!','大物だ！ みんなのおかげ！'],solo:['A giant fish!','大物だ！'],leave:['Stop fishing','つりをやめる'],miss:['It got away!','逃げられた！']};

const Fishing=(()=>{
  const {el,button}=SquareTools,BUCKET=10,RAMPS=[MON_C.red,['#1f5a8a','#2f8fc4','#63c4ee','#c2f0ff'],['#8a5410','#e0961e','#ffc94c','#fff0a8'],['#4a2f7a','#7a54b8','#ab86e0','#dcc6ff'],['#1d5a3a','#2f9a5a','#6fd08a','#c6f5c0']];
  function fish(ramp,s=1){ // facing right
    const W=Math.round(46*s)+4,H=Math.round(30*s)+4,S=pxSheet(W,H),x=26*s+2,y=15*s+2;
    S.blob([[x-19*s,y-6*s,6*s,6*s,ramp],[x-19*s,y+6*s,6*s,6*s,ramp],[x-13*s,y,6*s,4*s,ramp]],1).blob([[x-1*s,y-9*s,8*s,5*s,ramp],[x-2*s,y+9*s,5*s,4*s,ramp]],1).blob([[x,y,16*s,10*s,ramp]],1,(a,b,t)=>b>y+4*s?'#fff3dc':(Math.round(a/(3*s))+Math.round(b/(3*s)))%3===0&&a<x+3*s?ramp[Math.max(0,t-1)]:ramp[t]);
    S.blob([[x+9*s,y-2*s,3*s,3*s,MON_C.white]],1).part(Array.from({length:Math.max(2,Math.round(2*s))},(_,j)=>Array.from({length:Math.max(2,Math.round(2*s))},(_,i)=>[x+9.5*s+i,y-2.5*s+j,'#0c1335'])).flat()).blob([[x-1*s,y+2*s,4*s,2.6*s,ramp]],1);
    return S.done();
  }
  const POSE=[{hand:[24,25],farHand:[27,23]},{hand:[24,25],farHand:[27,23],head:[0,1],body:[0,1]}],PULL={body:[-3,1],hand:[19,18],farHand:[23,15],face:'shout',cape:2},YAY={hand:[24,23],farHand:[29,11],body:[0,-1],face:'happy'};

  function open(box,{me,lang=0,live,words,nickOf,tidy,leave}){
    const t=(k,v={})=>FISH_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]),play=(n,x)=>typeof Sound!=='undefined'&&Sound.play(n,x),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const view=el('canvas','sled-view'),g=view.getContext('2d'),sea=el('div','fi-sea'),tags=el('div','sq-tags'),toast=el('div','toast sq-toast'),stage=el('div','sled-stage',view,tags,sea,toast);
    const word=el('p','fi-word'),mineN=el('span','fi-mine'),fill=el('i',''),team=el('div','fi-team',el('span','',t('team')),el('div','fi-bar',fill),el('b','')),low=el('div','fi-low',el('p','soft',t('find')),word,el('div','fi-row',mineN,team),button('plain rv-leave',t('leave'),quit));
    const root=el('div','sled fi',stage,low);box.append(root);
    let running=true,S=2,vw=1,vh=1,ice=70,tick=0,last=performance.now(),mine=0,total=0,shown=null,q=null,asked=0,lock=false,pull=null,giant=null,drops=[];
    const art=RAMPS.map(r=>SquareTools.toCanvas(fish(r))),whale=SquareTools.toCanvas(fish(RAMPS[2],2.6)),folk=new Map();
    const add=(id,who,isMe)=>{const p={id,look:who.look,pics:new Map(),n:0,yay:-99,tag:el('span','sq-tag'+(isMe?' mine':''),nickOf(who.nick)),mine:isMe};tags.append(p.tag);folk.set(id,p);return p};
    const self=add('me',me,true);
    const pic=(p,name,pose)=>{if(!p.pics.has(name))p.pics.set(name,SquareTools.toCanvas(heroPixels(p.look,{...pose,bare:true})));return p.pics.get(name)};

    // everybody passes on how many fish the bucket holds, so the screens agree, also for somebody who comes later
    function count(){
      const here=new Set(['me']);let more=0,told=0;
      if(live)for(const[i,r]of live.all())if(r.fish&&r.who&&here.size<7){here.add(i);const p=folk.get(i)||add(i,tidy(r.who)),whole=v=>Math.max(0,Math.min(9999,Math.floor(+v)||0)),n=whole(r.fish.n);if(p.seen&&n>p.n){more+=n-p.n;p.yay=tick;drop(p)}p.n=n;p.seen=true;told=Math.max(told,whole(r.fish.t))}
      for(const[i,p]of folk)if(!here.has(i)){p.tag.remove();folk.delete(i)}
      total=Math.max(total+more,told);if(shown!=null&&Math.floor(total/BUCKET)>Math.floor(shown/BUCKET))big();shown=total;
      mineN.textContent=t('mine',{n:mine});const k=total%BUCKET;fill.style.width=k*100/BUCKET+'%';team.lastChild.textContent=k+' / '+BUCKET;
    }
    function drop(p){if(p.x)for(let i=0;i<8;i++)drops.push([p.x+18,ice-2,(Math.random()-.5)*50,-30-Math.random()*40,tick])}
    function big(){giant={at:tick};play('win');SquareTools.rights+=5;for(const p of folk.values())p.yay=tick+6;toast.textContent=t(folk.size>1?'big':'solo');toast.classList.remove('in');void toast.offsetWidth;toast.classList.add('in')}

    function next(){
      const w=words[Math.floor(Math.random()*words.length)],je=asked++%2===1,opts=QuizCore.shuffle([w,...PracticeCore.wrong(w,words,null,Math.random)],Math.random),text=x=>je?x.w:PracticeCore.brief(x);lock=false;pull=null;
      word.textContent=je?PracticeCore.brief(w):w.w;word.lang=je?'ja':'en';
      const kinds=QuizCore.shuffle([0,1,2,3,4],Math.random);
      q={w,opts,list:opts.map((x,i)=>{
        const c=el('canvas','');c.width=art[0].width;c.height=art[0].height;c.getContext('2d').drawImage(art[kinds[i]],0,0);
        const b=button('fi-fish',[c,el('span','lab',text(x))],()=>tap(i));b.lang=je?'en':'ja';const right=Math.random()<.5;return{x,b,u:Math.random(),way:right?1:-1,v:.045+Math.random()*.035,off:0}})};
      sea.replaceChildren(...q.list.map(f=>f.b));
    }
    function tap(i){
      if(lock||!running)return;const f=q.list[i],ok=f.x===q.w;lock=true;play(ok?'right':'wrong',3);
      if(ok){f.b.classList.add('caught');pull={f,at:performance.now()};for(const o of q.list)if(o!==f)o.b.classList.add('off');
        setTimeout(()=>{if(!running)return;mine++;total++;SquareTools.rights++;self.yay=tick;drop(self);play('gold');count();if(live)live.set('fish',{n:mine,t:total});setTimeout(()=>running&&next(),550)},800)}
      else{f.flee=true;f.b.classList.add('bad');q.list.find(o=>o.x===q.w).b.classList.add('good');setTimeout(()=>running&&next(),1900)}
    }
    function fit(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;S=Math.max(2,Math.round(Math.min(w/230,h/190)));vw=Math.ceil(w/S);vh=Math.ceil(h/S);view.width=vw;view.height=vh;view.style.width=vw*S+'px';view.style.height=vh*S+'px';ice=Math.round(Math.max(76,vh*.27));sea.style.top=(ice+9)*S+'px'}
    const watch=new ResizeObserver(fit);watch.observe(stage);fit();

    const px=Math.round,R=SquareArt.rand;
    function draw(now){
      g.imageSmoothingEnabled=false;['#0a0f2c','#0e183f','#142555','#1d386f'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,px(i*ice/4),vw,px(ice/4)+1)});
      for(let i=0;i<24;i++){g.fillStyle=i%5?'#8fa9dd':'#ffffff';g.fillRect(px(R(i,1,31)*vw),px(R(i,2,31)*ice*.6),1,1)}
      for(let x=0;x<vw;x++){const u=x/38,f=Math.abs(u%1-.5)*2,y=ice-6-26*(.3+f*(.4+R(Math.floor(u+.5),3,6)*.3));g.fillStyle='#24407a';g.fillRect(x,px(y),1,ice);g.fillStyle='#d8e6fa';g.fillRect(x,px(y),1,Math.max(0,px((f-.55)*11)))}
      g.fillStyle='#dce9fb';g.fillRect(0,ice-7,vw,4);g.fillStyle='#b6c9ec';g.fillRect(0,ice-3,vw,3);g.fillStyle='#a5dcf6';g.fillRect(0,ice,vw,4);g.fillStyle='#7fc0e8';g.fillRect(0,ice+4,vw,3);
      const SEA=['#3f8cc4','#2f74b0','#245c98','#1b467e','#143466'];SEA.forEach((c,i)=>{const h=(vh-ice-7)/5,y=ice+7+i*h;g.fillStyle=c;g.fillRect(0,px(y),vw,Math.ceil(h)+1);if(i)for(let x=i%2*2;x<vw;x+=4){g.fillRect(x,px(y)-1,2,1);g.fillRect(x+1,px(y)-3,1,1)}});
      for(let i=0;i<5;i++){const x=R(i,5,7)*vw+Math.sin(tick*.02+i)*6;g.fillStyle='rgba(190,235,255,.09)';for(let j=0;j<vh-ice;j+=2)g.fillRect(px(x-j*.3),ice+7+j,10+i*2,2)}
      for(let i=0;i<9;i++){const x=R(i,6,7)*vw,h=14+R(i,7,7)*22;for(let j=0;j<h;j++){g.fillStyle=j%5<2?'#2f9a6a':'#1d6a52';g.fillRect(px(x+Math.sin(j*.3+tick*.06+i)*2),vh-j,3,1)}}
      for(let i=0;i<14;i++){const u=((tick*.6+i*37)%140)/140;g.fillStyle='rgba(214,244,255,.6)';const s=1+i%2;g.fillRect(px(R(i,8,7)*vw+Math.sin(u*9+i)*2),px(vh-u*(vh-ice-10)),s,s)}
      // the people fishing, in a row on the ice
      const l=[...folk.values()],gap=Math.min(54,(vw-40)/l.length),x0=vw/2-gap*(l.length-1)/2-8;
      l.forEach((p,i)=>{
        const x=px(x0+i*gap),y=ice-3,up=tick-p.yay,yay=up>=0&&up<22,tug=p.mine&&pull&&now-pull.at<800,k=Math.floor((tick+i*9)/16)%2;p.x=x;
        g.fillStyle='#143466';g.fillRect(x+15,ice-5,14,6);g.fillStyle='#0a1c40';g.fillRect(x+17,ice-4,10,4);g.fillStyle='rgba(52,74,132,.4)';g.fillRect(x-10,y-1,20,2);
        g.drawImage(yay?pic(p,'yay',YAY):tug?pic(p,'pull',PULL):pic(p,'f'+k,POSE[k]),x-33,y-52-(yay&&!still?px(Math.abs(Math.sin(up*.45))*4):0));
        if(!yay){const a=[x+11,y-28+(tug?-6:k)],b=tug?[x+20,y-48]:[x+22,y-39+k];for(let j=0;j<=14;j++){g.fillStyle=j<5?'#65402f':'#b98656';g.fillRect(px(a[0]+(b[0]-a[0])*j/14),px(a[1]+(b[1]-a[1])*j/14),2,2)}g.fillStyle='#eaf4ff';if(!tug)g.fillRect(b[0]+1,b[1],1,ice+12-b[1]);p.tip=b}
        p.tag.style.transform=`translate(${x*S}px,${(y-54)*S}px) translate(-50%,-100%)`;
      });
      if(pull){const r=pull.f.b.getBoundingClientRect(),v=view.getBoundingClientRect(),fx=(r.left+r.width/2-v.left)/S,fy=(r.top-v.top)/S+4,[a,b]=self.tip||[0,0],hx=self.x+22;g.fillStyle='#eaf4ff';g.fillRect(a+1,b,1,Math.max(0,ice-b));const n=Math.max(1,Math.abs(fy-ice));for(let j=0;j<=n;j++)g.fillRect(px(hx+(fx-hx)*j/n),px(ice+(fy-ice)*j/n),1,1)}
      if(giant){const u=(tick-giant.at)/34;if(u>1)giant=null;else{const x=vw*(-.2+u*1.4),y=ice+14-Math.sin(u*Math.PI)*(ice*.75),a=-Math.cos(u*Math.PI)*.7;g.save();g.translate(px(x),px(y));g.rotate(a);g.drawImage(whale,-62,-41);g.restore();if(tick%2)for(let i=0;i<3;i++)drops.push([x-20,y+10,(Math.random()-.5)*60,-20*Math.random(),tick])}}
      drops=drops.filter(d=>{const s=(tick-d[4])/20;if(s>1)return false;g.fillStyle=d[2]>0?'#d4f3ff':'#7fdcff';g.fillRect(px(d[0]+d[2]*s),px(d[1]+d[3]*s+90*s*s),2,2);return true});
    }
    function loop(now){
      if(!running||!root.isConnected){if(running)quit();return}requestAnimationFrame(loop);const dt=Math.min(.1,(now-last)/1000);if(dt<.015)return;last=now;tick=Math.floor(now/50);if(tick%6===0)count();
      // each fish has its own depth, so they never cover each other
      const W=sea.clientWidth,H=sea.clientHeight,lane=(H-8)/4;
      q.list.forEach((f,i)=>{
        const w=f.b.offsetWidth,h=f.b.offsetHeight,room=Math.max(0,W-w-12);let y=lane*i+(lane-h)/2+Math.sin(now/700+i*2)*Math.min(5,(lane-h)/3),x;
        if(pull&&pull.f===f){const u=Math.min(1,(now-pull.at)/800),e=u*u;x=f.px+((self.x+22)*S-w/2-f.px)*e;y=f.py+(-h*.8-f.py)*e;f.b.style.opacity=u>.9?0:1}
        else{if(f.flee)f.off+=dt*W*1.3*f.way;else if(!lock){f.u+=f.way*f.v*dt*(still?0:1);if(f.u>1||f.u<0){f.way*=-1;f.u=Math.max(0,Math.min(1,f.u))}}x=6+room*f.u+f.off;f.px=x;f.py=y}
        f.b.style.transform=`translate(${px(x)}px,${px(y)}px)`;f.b.firstChild.style.transform=f.way<0?'scaleX(-1)':'';
      });
      draw(now);
    }
    function quit(){if(!running)return;running=false;watch.disconnect();root.remove();if(live)live.set('fish',null);leave()}
    next();count();if(live)live.set('fish',{n:0,t:total});requestAnimationFrame(loop);
    return{peek:()=>({mine,total,folk:folk.size,q:q.w.w,answers:q.list.map(f=>f.x===q.w),lock}),tap,quit};
  }
  return{open,fish};
})();
