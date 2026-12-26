'use strict';
// The village square: walk about, greet people, throw snowballs. No typing anywhere, so there is nothing to misuse.
// Other students stroll by themselves: where someone is depends only on their number and the clock, so every screen
// shows the same people in the same places without any messages going back and forth.
const NICK={
  adj:[['Brave','ゆうかんな'],['Sleepy','ねむそうな'],['Happy','しあわせな'],['Lucky','ラッキーな'],['Gentle','やさしい'],['Swift','すばやい'],['Clever','かしこい'],['Cheerful','ほがらかな'],
    ['Sparkling','きらきらの'],['Fluffy','ふわふわの'],['Excited','わくわくする'],['Mighty','つよい'],['Calm','おだやかな'],['Jolly','ゆかいな'],['Golden','きんいろの'],['Snowy','ゆきいろの'],
    ['Dreamy','ゆめみる'],['Bold','だいたんな'],['Kind','しんせつな'],['Sunny','ひだまりの'],['Royal','おうさまの'],['Cosy','ぬくぬくの'],['Musical','うたう'],['Shining','かがやく']],
  animal:[['Penguin','ペンギン'],['Fox','キツネ'],['Otter','カワウソ'],['Panda','パンダ'],['Owl','フクロウ'],['Rabbit','ウサギ'],['Tiger','トラ'],['Koala','コアラ'],
    ['Dolphin','イルカ'],['Hamster','ハムスター'],['Eagle','ワシ'],['Seal','アザラシ'],['Shiba','柴犬'],['Cat','ネコ'],['Lion','ライオン'],['Deer','シカ'],
    ['Squirrel','リス'],['Swan','ハクチョウ'],['Hedgehog','ハリネズミ'],['Turtle','カメ'],['Bear','クマ'],['Wolf','オオカミ'],['Alpaca','アルパカ'],['Dragon','ドラゴン']]};
const SQ_TEXT={
  square:['Village square','村の広場'],taken:['Taken! Try another name.','使われています。ほかの名前に！'],pickTitle:['Choose your nickname','ニックネームを選ぼう'],surprise:['Surprise me','おまかせ'],enter:['Next','つぎへ'],back:['Home','ホーム'],rooms:['Rooms','部屋'],roomTitle:['Choose a room','部屋を選ぼう'],roomHint:['To meet a friend, choose the same room.','友だちと会うには、同じ部屋を選ぼう。'],full:['Full','満員'],empty:['Be the first!','一番乗り！'],name:['Nickname','ニックネーム'],
  hint:['Tap the snow to walk. Tap someone to say hello.','雪をタップすると歩きます。人をタップしてあいさつしよう。'],
  wave:['Wave','手をふる'],cheer:['Cheer','よろこぶ'],ball:['Snowball','雪玉'],here:['{r} · {n} here','{r}・{n}人'],now:['Here now','広場にいます'],
  words:['3-star words: {n}','星3つの単語：{n}語'],stage:['Stage {n}','ステージ{n}'],away:['Out for a walk','さんぽ中'],waved:['{n} waved at you!','{n}が手をふっています！'],race:['Join the sled race! {n}','そりレースに参加！ {n}'],reversi:['Play reversi with {n}!','{n}とオセロをしよう！'],fish:['Go fishing together!','いっしょに魚つり！'],doRev:['Playing reversi','オセロ中'],doFish:['Fishing','魚つり中'],
  g_castle:['Class castle','クラスの城'],cake:['A hot fish-shaped cake!','あつあつのたい焼き！'],cat:['The cat is purring.','ネコがのどを鳴らしている。'],snow:['Hmph!','ふん！'],play:['Play','あそぶ'],menu:['What shall we do?','何をしてあそぶ？'],gold:['+{n} gold','＋{n}ゴールド'],alone:['Alone or together','一人でもみんなでも'],shut:['Close','とじる'],busyNow:['{n} playing','{n}人がプレイ中'],snowRace:['Join the snowball fight! {n}','雪合戦に参加！ {n}'],tugRace:['Join the tug of war! {n}','つなひきに参加！ {n}'],visit:['Visit {n}’s room','{n}の部屋へ行く'],liked:['{n} likes your room!','{n}が「すてき！」と言っています'],doHome:['In a room','部屋の中にいます'],g_sled:['Sled race','そりレース'],g_snow:['Snowball fight','雪合戦'],g_tug:['Tug of war','つなひき'],g_rev:['Reversi','オセロ'],g_fish:['Ice fishing','魚つり'],g_in:['My room','マイルーム']};

// the same square under four skies. Each room is its own place: you meet only the people in yours
const ROOMS=[{key:'snow',name:['Snow','ゆき']},{key:'star',name:['Star','ほし']},{key:'moon',name:['Moon','つき']},{key:'sun',name:['Sunrise','あさひ']}],ROOM_MAX=20;

// shared with the games inside the square
const SquareTools={
el(tag,cls,...kids){const e=document.createElement(tag);if(cls)e.className=cls;e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e},
button(cls,kids,fn){const b=SquareTools.el('button',cls,kids);b.type='button';b.onclick=fn;return b},
// one word with four answers. done(right) is told once; pick(true or false) answers it, for tests
ask(words,lang,done,any=Math.random){
  const{el,button}=SquareTools,offer=SquareTools.miss>=2,w=words[Math.floor(any()*words.length)],je=any()<.5,opts=QuizCore.shuffle([w,...PracticeCore.wrong(w,words,null,any)],any),text=x=>je?x.w:PracticeCore.brief(x);let over=false;
  const list=opts.map((x,i)=>{const b=button('choice'+(text(x).length>(je?11:8)?' tight':''),[el('span','key',i+1),el('span','lab',text(x))],()=>choose(i));b.lang=je?'en':'ja';return b}),head=el('p','sled-word',je?PracticeCore.brief(w):w.w),card=el('div','ask',head,el('div','choices',list));head.lang=je?'ja':'en';
  // after two misses in a row: a hint that takes away two wrong answers
  if(offer){const tip=button('mini sq-clue',SquareTools.lang?'ヒント':'Hint',()=>{tip.disabled=true;QuizCore.shuffle(opts.map((x,k)=>k).filter(k=>opts[k]!==w),Math.random).slice(0,2).forEach(k=>{list[k].disabled=true;list[k].classList.add('out')})});card.append(tip)}
  function choose(i){if(over)return;over=true;SquareTools.miss=opts[i]===w?0:SquareTools.miss+1;list.forEach((b,k)=>{b.disabled=true;if(opts[k]===w)b.classList.add('good');else if(k===i)b.classList.add('bad')});if(opts[i]===w)SquareTools.rights++;done(opts[i]===w)}
  const onKey=e=>{if(!card.isConnected||over)removeEventListener('keydown',onKey);else if(/^[1-4]$/.test(e.key)&&!e.repeat){e.preventDefault();choose(e.key-1)}};addEventListener('keydown',onKey);
  card.show=()=>{over=true;list.forEach((b,k)=>{b.disabled=true;if(opts[k]===w)b.classList.add('good')})}; // too late: only show the answer
  card.q={w,opts};card.pick=ok=>choose(ok?opts.indexOf(w):opts.findIndex(x=>x!==w));return card;
},
// Gold for playing: 2 for each right answer, 10 more for winning. rights counts them until they are paid; pay is set by the square
rights:0,pay:null,miss:0,lang:0,
earned(won=false){const n=SquareTools.rights*2+(won?10:0);SquareTools.rights=0;if(n&&SquareTools.pay)SquareTools.pay(n);return SquareTools.pay?n:0},
// the end of a game: what you earned shows on the picture, and a win gets paper snow
ending(stage,won,lang=0){
  const{el}=SquareTools,n=SquareTools.earned(won);if(n){const b=el('div','sq-prize',icon('gold'),el('b','',SQ_TEXT.gold[lang].replace('{n}',n)));stage.append(b);setTimeout(()=>b.remove(),4600)}
  if(!won||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const c=el('canvas','sq-party'),g=c.getContext('2d'),S=3,w=c.width=Math.ceil(stage.clientWidth/S),h=c.height=Math.ceil(stage.clientHeight/S),C=['#ffd43f','#f0476a','#63d8ff','#ffffff','#9adf95','#b79cff'],R=Math.random;stage.append(c);
  const bits=Array.from({length:110},(_,i)=>{const s=i%2;return{x:s?w+2:-2,y:h*.75,vx:(s?-1:1)*(w*.2+R()*w*.75),vy:-h*(.7+R()*.95),c:C[i%6],f:R()*6,d:R()*.35}}),t0=performance.now();
  (function go(now){const t=(now-t0)/1000;if(t>3.8||!c.isConnected)return c.remove();requestAnimationFrame(go);g.clearRect(0,0,w,h);
    for(const b of bits){const u=t-b.d;if(u<0)continue;const k=(1-Math.exp(-2.2*u))/2.2,x=b.x+b.vx*k+Math.sin(u*5+b.f)*2,y=b.y+b.vy*k+h*.2*u*u+h*.12*u;g.fillStyle=b.c;g.fillRect(Math.round(x),Math.round(y),2,Math.sin(u*9+b.f)>0?2:1)}})(t0);
},
// a slanted curtain over a change of screen. What is slow to open does its work behind it
wipe(fn){
  if(SquareTools.wiping)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return fn();
  const{el}=SquareTools,c=el('div','wipe',el('i'),el('i'),el('i'));SquareTools.wiping=true;document.body.append(c);
  setTimeout(()=>{SquareTools.wiping=false;try{fn()}finally{setTimeout(()=>{c.classList.add('off');setTimeout(()=>c.remove(),420)},60)}},300);
},
toCanvas(rows){
  const c=document.createElement('canvas'),q=c.getContext('2d');c.width=rows[0].length;c.height=rows.length;const d=q.createImageData(c.width,c.height);
  rows.forEach((r,y)=>r.forEach((h,x)=>{if(h){const i=(y*c.width+x)*4,n=parseInt(h.slice(1),16);d.data[i]=n>>16;d.data[i+1]=n>>8&255;d.data[i+2]=n&255;d.data[i+3]=255}}));q.putImageData(d,0,0);return c;
}};

const Square=(()=>{
  const TAU=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const R=(i,s)=>{let h=Math.imul((i|0)+1,374761393)^Math.imul((s|0)+7,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};

  // ---- walking round things. The straight line is bent past anything solid, always on the side it is already nearer to
  const inside=p=>[clamp(p[0],16,SQ.W-16),clamp(p[1],SQ.TOP+6,SQ.H-12)];
  function out(p){
    let[x,y]=p;
    for(let n=0;n<3;n++)for(const[cx,cy,a,b]of SQ_SOLID){
      const A=a+7,B=b+4,u=(x-cx)/A,v=(y-cy)/B,d=Math.hypot(u,v);
      if(d<1){const k=d||1;x=cx+(d?u:0)/k*A*1.01;y=cy+(d?v:1)/k*B*1.01}
    }
    return inside([x,y]);
  }
  function route(a,b){
    b=out(inside(b));const n=48,dx=b[0]-a[0],dy=b[1]-a[1],pts=[];
    for(let i=0;i<=n;i++){
      let x=a[0]+dx*i/n,y=a[1]+dy*i/n;
      if(Math.hypot(dx,dy)>.5)for(const[cx,cy,w,h]of SQ_SOLID){
        const A=w+7,B=h+4,ux=dx/A,uy=dy/B,l=Math.hypot(ux,uy)||1,ex=ux/l,ey=uy/l,px=(x-cx)/A,py=(y-cy)/B,s=px*ex+py*ey,side=-px*ey+py*ex;
        if(Math.abs(s)<1){const r=Math.sqrt(1-s*s);if(Math.abs(side)<r){const q=(side<0?-1:1)*r;x=cx+(s*ex-q*ey)*A;y=cy+(s*ey+q*ex)*B}}
      }
      pts.push(inside([x,y]));
    }
    const len=[0];for(let i=1;i<pts.length;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],(pts[i][1]-pts[i-1][1])*1.35));
    return{pts,len,total:len[n]};
  }
  function along(r,d){
    let i=1;while(i<r.len.length-1&&r.len[i]<d)i++;
    const k=clamp((d-r.len[i-1])/((r.len[i]-r.len[i-1])||1),0,1),a=r.pts[i-1],b=r.pts[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,b[0]-a[0]];
  }

  // ---- where everyone likes to stand: [x,y,facing,what they do there]
  const SPOTS=[[84,342,1,'warm'],[152,344,-1,'warm'],[98,356,1,'warm'],[140,358,-1,'warm'],[64,236,1,'eat'],[96,238,-1,'eat'],[122,234,-1,''],[226,366,1,''],[298,366,-1,''],[396,206,-1,''],[358,206,1,''],[446,240,1,''],[516,240,-1,''],
    [236,262,1,'look'],[324,262,-1,'look'],[280,270,1,'look'],[210,240,1,''],[346,250,-1,''],[398,312,1,''],[470,330,-1,''],[430,340,1,''],[440,304,-1,''],[486,316,-1,''],[384,326,1,''],[300,400,1,''],[200,320,1,''],[230,170,1,''],[436,180,-1,''],[170,158,1,''],[60,290,1,''],[330,330,1,''],[170,396,-1,'']];
  const SLOT=20,seedOf=id=>[...String(id)].reduce((h,c)=>Math.imul(h,31)+c.charCodeAt(0)|0,7)&0xffff;
  const spot=(seed,k)=>{const s=SPOTS[Math.floor(R(seed*13+k,3)*SPOTS.length)];return{at:out([s[0]+(R(seed+k,5)-.5)*18,s[1]+(R(seed+k,6)-.5)*8]),face:s[2],act:s[3]}};
  function stroll(p,sec){
    const t=sec+p.seed%97*.7,k=Math.floor(t/SLOT);
    if(p.slot!==k){p.slot=k;p.to=spot(p.seed,k);p.way=route(spot(p.seed,k-1).at,p.to.at)}
    const v=Math.max(30,p.way.total/(SLOT-4)),d=(t-k*SLOT)*v;
    if(d<p.way.total){const[x,y,dx]=along(p.way,d);p.x=x;p.y=y;if(Math.abs(dx)>.05)p.face=dx<0?-1:1;p.go=d}
    else{[p.x,p.y]=p.to.at;p.face=p.to.face;p.go=null}
  }

  // ---- how the characters move. Arms and legs swing against each other, and the body rises as the feet pass
  const WALK=[
    {near:[4,0],far:[-5,0],body:[0,1],hand:[11,26],farHand:[24,25]},{near:[1,0],far:[-3,-2],body:[0,0],hand:[13,27],farHand:[22,26],cape:1},{near:[-2,0],far:[2,-3],body:[0,-1],hand:[16,27],farHand:[19,26],cape:2},
    {near:[-5,0],far:[4,0],body:[0,1],hand:[22,25],farHand:[13,26],cape:1},{near:[-3,-2],far:[1,0],body:[0,0],hand:[19,27],farHand:[15,26],cape:2},{near:[2,-3],far:[-2,0],body:[0,-1],hand:[15,27],farHand:[19,26],cape:1}];
  const SKATE=[{near:[-7,-1],far:[3,0],body:[2,1],hand:[9,23],farHand:[25,22],cape:4},{near:[-2,0],far:[2,0],body:[1,0],hand:[15,26],farHand:[21,25],cape:3},
    {near:[4,0],far:[-8,-1],body:[2,1],hand:[24,22],farHand:[11,24],cape:4},{near:[1,0],far:[-1,0],body:[1,0],hand:[19,26],farHand:[17,26],cape:3}];
  // a mythic weapon is carried in the square, too (heroPixels, carry): over the shoulder side, so the face stays free. Not while the hands are busy
  const CARRY={blade:-52},HANDS={eat:1,warm:1,throw:1,pat:1};
  const REST={hand:[17,27],farHand:[21,26]},BITE=[[24,22],[22,17],[22,17],[22,17],[23,20]],ACTS={
    wave:[[{farHand:[27,18],face:'happy'},2],...[0,1,2].flatMap(()=>[[{farHand:[30,12],body:[0,-1],face:'happy'},4],[{farHand:[26,9],face:'happy'},4]]),[{farHand:[26,20]},2]], // the far arm, so it never hides the face
    cheer:HERO_MOVES.victory,
    throw:[[{body:[0,5],hand:[20,27],farHand:[24,27],near:[-1,0],far:[2,0]},5],[{body:[-3,1],hand:[5,16],farHand:[23,20],near:[-4,0],face:'shout',cape:-1},5],[{body:[4,1],hand:[27,19],farHand:[11,25],near:[-3,0],far:[6,0],face:'shout',cape:4},3],[{body:[4,1],hand:[24,27],farHand:[12,26],near:[-3,0],far:[6,0],face:'happy',cape:2},5],[{},2]],
    hit:[[{body:[-5,1],head:[-1,0],hand:[21,20],farHand:[24,18],near:[-5,0],far:[-1,-1],cape:-3,face:'hurt'},4],[{body:[-3,1],hand:[19,26],near:[-3,0],cape:1,face:'hurt'},5],[{face:'happy'},8]],
    eat:[[{hand:BITE[0]},10],[{hand:BITE[1],head:[0,1]},5],[{hand:BITE[2],face:'happy'},5],[{hand:BITE[3],head:[0,1],face:'happy'},5],[{hand:BITE[4],face:'happy'},14]],
    warm:[[{hand:[25,23],farHand:[26,21],body:[0,1]},16],[{hand:[24,22],farHand:[26,22],face:'blink',body:[0,1]},3],[{hand:[25,22],farHand:[25,23],head:[0,1],body:[0,1]},16]],
    look:[[{head:[-1,0]},50],[{head:[-1,0],face:'blink'},3],[{face:'happy',head:[-1,-1]},30]],
    pat:[[{body:[2,3],hand:[26,24],face:'happy'},5],[{body:[2,3],hand:[23,26],face:'happy'},5],[{body:[2,3],hand:[26,24],face:'happy'},5],[{body:[2,3],hand:[23,26],face:'happy'},5]]};
  const lengthOf=l=>l.reduce((n,q)=>n+q[1],0),poseAt=(l,k)=>{for(let i=0;i<l.length;i++){if(k<l[i][1])return i;k-=l[i][1]}return l.length-1};
  const toCanvas=SquareTools.toCanvas;
  const busy=(p,tick)=>p.act&&tick-p.act.at<lengthOf(ACTS[p.act.k]);
  // mythic pieces are drawn by a worker (DrawHelp.small), one picture at a time for each student or pet: they keep the picture before it until the next
  // one is there. false: no worker here, so the page draws them itself
  const paste=(d,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;if(d.px)c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer),d.w,d.h),d.x,d.y);return c};
  const byWorker=(who,job,got)=>typeof DrawHelp!=='undefined'&&(!!who.wait||(who.wait=DrawHelp.small(job,d=>{who.wait=false;if(d)got(d)})));
  // the worker takes a moment to start: until then the page draws one first picture every fifth of a second, so nobody has to wait for it
  let treat=0;const warmUp=()=>{const n=performance.now();if(typeof DrawHelp==='undefined'||DrawHelp.ready()||n-treat<200)return false;treat=n;return true};
  // hurry: is there still time in this frame to draw somebody in a new pose? If not, they keep the last one a moment longer
  function frameOf(p,tick,hurry=()=>true){
    let name,i,list;
    if(busy(p,tick)){name=p.act.k;list=ACTS[name];i=poseAt(list,tick-p.act.at)}
    else if(p.go!=null){const ice=onPond(p.x,p.y,.95);name=ice?'skate':'walk';i=ice?Math.floor(p.go/15)%4:Math.floor(p.go/5.2)%6}
    else{name=p.rest||p.to&&p.to.act||'idle';list=name==='idle'?HERO_MOVES.idle:ACTS[name];i=poseAt(list,(tick+p.seed)%lengthOf(list))}
    const key=name+i;let c=p.pics.get(key);
    const pose=()=>({...REST,...(HANDS[name]?{}:CARRY),...(name==='walk'?WALK[i]:name==='skate'?SKATE[i]:list[i][0]),bare:true,carry:!HANDS[name]});
    if(!c&&p.glow&&(p.last||!p.mine&&!p.now)&&byWorker(p,{look:p.look,pose:pose()},d=>p.pics.set(key,paste(d,HERO_W,HERO_H))))return p.last;
    if(!c&&p.last&&!hurry())return p.last;
    if(!c){c=toCanvas(heroPixels(p.look,pose()));p.pics.set(key,c)}
    return p.last=[c,name,i];
  }

  // pets' pictures, made once each
  const lately=new Map(),pets=new Map(),petPic=(k,m,t,e=0)=>{if(typeof PETS==='undefined'||!PETS[k])return null;const n=PET_MOVES[m]||120,f=Math.floor(t/2)*2%n,key=k+m+f+'/'+e;if(!pets.has(key)){const id=k+e,L=lately.get(id)||{};lately.set(id,L);if(typeof MythAwake!=='undefined'&&MythAwake.of(k)&&(L.c||!warmUp())&&byWorker(L,{pet:[k,m,f,e]},d=>pets.set(key,paste(d,PET_W,PET_H))))return L.c||null;pets.set(key,toCanvas(petPixels(k,m,f,e)));(lately.get(id)).c=pets.get(key)}const c=pets.get(key),L=lately.get(k+e);if(L)L.c=c;return c};
  // a soft light on the snow round the feet of somebody in mythic pieces, in their colour
  const glows=new Map(),glowPic=c=>{if(!glows.has(c)){const q=document.createElement('canvas'),x=q.getContext('2d');q.width=60;q.height=22;x.fillStyle=c;for(let j=0;j<22;j++)for(let i=0;i<60;i++){const d=Math.hypot((i-29.5)/29,(j-10.5)/10.5);if(d<1){x.globalAlpha=d<.45?.42:d<.7?.28:.14;x.fillRect(i,j,1,1)}}glows.set(c,q)}return glows.get(c)};
  // the pictures of a look are kept, for when they come back
  const closet=new Map(),picsOf=look=>{const k=JSON.stringify(look);if(!closet.has(k)){if(closet.size>90)closet.delete(closet.keys().next().value);closet.set(k,new Map())}return closet.get(k)};

  // everything is drawn once, the first time somebody goes in
  let art=null;
  // The ground comes as a ready picture (tools/make-ground.js); if it cannot be had, it is drawn here, which takes a phone some seconds.
  const HERE=typeof document!=='undefined'&&document.currentScript?document.currentScript.src:'',grounds=new Map();
  function groundOf(n){
    if(grounds.has(n))return grounds.get(n);const c=document.createElement('canvas'),q=c.getContext('2d'),i=new Image();c.width=SQ.W;c.height=SQ.H;q.fillStyle='#c0d2f0';q.fillRect(0,0,SQ.W,SQ.H);
    i.onload=()=>q.drawImage(i,0,0);i.onerror=()=>q.drawImage(toCanvas(SquareArt.ground(n)),0,0);i.src=new URL('../art/ground-'+n+'.png',HERE||location.href);grounds.set(n,c);return c;
  }
  const PARTS={sign:A=>A.sign(),fort:A=>A.fortPlace(),rope:A=>A.ropePlace(),house0:A=>A.house(0),house1:A=>A.house(1),house2:A=>A.house(2),tree:A=>A.tree(),back:A=>A.stall()[0],front:A=>A.stall()[1],logs:A=>A.logs(),table:A=>A.table(),
    board:A=>A.board(),lamp:A=>A.lamp(),sled:A=>A.sledStand(),pine0:A=>A.pine(1),pine1:A=>A.pine(2),pine2:A=>A.pine(3),pine3:A=>A.pine(5),star:()=>{const s=pxSheet(24,24);pineStar(s,12,12,0,8);return s.done()}};
  const made={},part=k=>made[k]||(made[k]=toCanvas(PARTS[k](SquareArt)));
  function draw(){
    if(art)return art;for(const k in PARTS)part(k);return art={...made,house:[0,1,2].map(k=>made['house'+k]),pines:[0,1,2,3].map(k=>made['pine'+k])};
  }
  // while somebody chooses a name and a room, the things of the square are drawn one by one, so that going in is quick
  let warming=false;const ready=()=>Object.keys(PARTS).every(k=>made[k]);
  function warm(){
    if(warming)return;warming=true;ROOMS.forEach((_,n)=>groundOf(n));
    const jobs=[...Object.keys(PARTS).map(k=>()=>part(k)),...[...['penguin','kotatsu','snowball','fox','pine','lantern'].map(m=>[m,'idle']),...['penguin','snowball','fox','pine','lantern'].map(m=>[m,'hurt'])].flatMap(([m,v])=>MONSTERS[m].moves[v].map((_,i)=>()=>mon(m,v,MONSTERS[m].moves[v].slice(0,i).reduce((a,q)=>a+q[1],0))))];
    const next=()=>{const j=jobs.shift();if(!j)return;j();setTimeout(next,30)};setTimeout(next,120);
  }
  // behind the choice of name and room lies the square itself, snowing
  function behind(){
    const c=document.createElement('canvas'),g=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,back=document.createElement('canvas'),q=back.getContext('2d');c.className='sq-behind';let S=2,w=0,h=0,at='',n=0;
    const paint=()=>{
      const W=innerWidth,H=innerHeight,all=ready(),now=[W,H,all,n<40&&n>>3].join();S=Math.max(2,Math.ceil(Math.max(W/SQ.W,H/SQ.H)));
      if(now!==at){at=now;w=c.width=back.width=Math.ceil(W/S);h=c.height=back.height=Math.ceil(H/S);c.style.width=w*S+'px';c.style.height=h*S+'px';const x0=Math.round(Math.max(0,Math.min(SQ.W-w,SQ.tree[0]-w/2)));
        q.drawImage(groundOf(1),-x0,0);if(all){const A=draw();for(const[im,x,y]of[...SQ.houses.map(([x,y,k])=>[A.house[k],x-46,y-88,y]),...SQ.pines.map(([x,y],i)=>[A.pines[i],x-35,y-94,y]),...SQ.lamps.map(([x,y])=>[A.lamp,x-13,y-68,y]),[A.tree,SQ.tree[0]-62,SQ.tree[1]-128,SQ.tree[1]],[A.star,SQ.tree[0]-12,SQ.tree[1]-142,SQ.tree[1]+1]].sort((a,b)=>a[3]-b[3]))q.drawImage(im,x-x0,y)}}
      g.drawImage(back,0,0);if(!still){g.fillStyle='#ffffff';for(let i=0;i<60;i++){const z=R(i,21),s=z>.8?2:1;g.globalAlpha=.5+z*.5;g.fillRect(Math.round((R(i,22)*w+Math.sin(n*.06+i)*6+w)%w),Math.round((R(i,23)*h+n*(.5+z))%h),s,s)}g.globalAlpha=1}n++;
    };
    paint();const id=setInterval(()=>{if(!c.isConnected){clearInterval(id);return}if(!document.hidden)paint()},50);return c;
  }
  const monPics=new Map();
  function mon(kind,move,k){
    const l=MONSTERS[kind].moves[move],i=poseAt(l,k%lengthOf(l)),key=kind+move+i;
    if(!monPics.has(key))monPics.set(key,toCanvas(MONSTERS[kind].draw(l[i][0])));return monPics.get(key);
  }
  function patted(k){const i=Math.floor(k/7)%2,key='patted'+i;if(!monPics.has(key))monPics.set(key,toCanvas(kotatsuCat({eyes:i?'smug':'shut',hy:-i,ear:i})));return monPics.get(key)}
  const MARKS={heart:['.XX.XX.','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'],fish:['..XXX...X','.XXXXX.XX','XXXXXXXXX','.XXXXX.XX','..XXX...X'],rev:['.XXXX.','XXXXXX','XXXXXX','XXXXXX','.XXXX.'],note:['..XXXX','..X..X','..X..X','XXX.XX','XXX.XX']};
  const{el,button}=SquareTools;

  // ---- opening it. box: where it goes; me: {id,look,nick:[a,b],words,stage}; people: the same, who stroll by the clock.
  // live: from js/live.js, for seeing and playing with others who are there right now (or null). words: for the games. room: which of ROOMS.
  // home: your own room {data:{own,use},save(),purse:{gold(),spend(n)}}
  function open(box,{me,people,lang=0,live=null,words=[],room=0,home=null,castle=null,leave}){
    SquareTools.lang=lang;SquareTools.miss=0;
    const t=(k,v={})=>SQ_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]),nick=n=>NICK.adj[n[0]][lang]+(lang?'':' ')+NICK.animal[n[1]][lang];
    const A=draw(),floor=groundOf(room),still=matchMedia('(prefers-reduced-motion: reduce)').matches,view=el('canvas','sq-view'),g=view.getContext('2d'),tags=el('div','sq-tags'),toast=el('div','toast sq-toast'),who=el('div','sq-who');
    const make=p=>{const look=cleanLook(p.look);return{...p,seed:seedOf(p.id),pics:picsOf(look),look,top:0,glow:typeof mythGlow==='function'?mythGlow(look):''}}; // top: how tall, hat and all (measured when first drawn)
    let began=0;const spare=()=>performance.now()-began<5,seen=p=>{if(p.top)return true;if(p.glow&&p!==self&&!p.pics.has('top')&&!(p.now=p.now||warmUp())&&byWorker(p,{look:p.look,pose:{bare:true}},d=>p.pics.set('top',52-(d.y||0))))return false;if(p!==self&&!spare())return false;let h=p.pics.get('top');if(!h)p.pics.set('top',h=52-heroPixels(p.look,{bare:true}).findIndex(r=>r.some(Boolean)));p.top=h;return true};
    const start=out([236+Math.random()*90,294+Math.random()*38]),self=Object.assign(make(me),{x:start[0],y:start[1],face:1,mine:true,here:true,go:null}),all=[self,...people.map(make)];
    const tagOn=p=>{p.tag=el('span','sq-tag'+(p.mine?' mine':''),nick(p.nick));tags.append(p.tag)};tagOn(self);
    const extra=el('span','sq-tag');extra.hidden=true;tags.append(extra);
    const acts=[['wave','hand'],['cheer','note'],['ball','snowball']].map(([k,i])=>button('skill sq-act',[icon(i),el('span','',t(k))],()=>doAct(k)));
    // what there is to do stands written over each place. A tap walks there and starts it
    const SPOTS=[[SQ.sled[0],SQ.sled[1]+26,'sled','go'],[SQ.table[0],SQ.table[1]-46,'rev','disc'],[SQ.sign[0],SQ.sign[1]-48,'fish','fish'],[SQ.fort[0],SQ.fort[1]-56,'snow','snowball'],[SQ.rope[0],SQ.rope[1]-36,'tug','rope'],[SQ.houses[1][0],SQ.houses[1][1]+22,'in','home'],...(castle?[[SQ.castle[0]-30,SQ.castle[1]+14,'castle','crown']]:[])];
    const spots=SPOTS.map(([x,y,k,i])=>{const b=button('sq-spot',[icon(i),el('span','',t('g_'+k))],()=>{picked=null;showWho();const q=THINGS.find(q=>q[7]===k);goTo(q[4],q[5],q[6])});b.tabIndex=-1;b.dataset.k=k;tags.append(b);if(k==='castle')b.hidden=!castle.now();return{b,x,y,k}});
    let count,call,menu,onCall=null;const stage=el('div','sq-stage',view,tags,count=el('div','sq-count'),toast,button('sq-play',t('play'),()=>{menu.hidden?showMenu():menu.hidden=true}),menu=el('div','sq-menu'),call=button('sq-call','',()=>onCall()),button('exit sq-exit',t('rooms'),()=>SquareTools.wipe(()=>{close();leave()})));call.hidden=true;menu.hidden=true;
    const root=el('div','square',stage,el('div','sq-bar',who,el('div','sq-acts',acts)));box.replaceChildren(root);
    view.tabIndex=0;view.setAttribute('role','application');view.setAttribute('aria-label',t('square')+'. '+t('hint'));who.setAttribute('aria-live','polite');

    let running=true,S=2,vw=1,vh=1,cx=0,cy=0,first=true,tick=0,drawn=-1,picked=null,walk=null,goal=null,balls=[],puffs=[],prints=[],marks=[],after=[],glide=[];
    const t0=performance.now(),keys=new Set(),poked={cat:-99,ball:-99,hen:-99};
    const say=x=>{toast.textContent=x;toast.classList.remove('in');void toast.offsetWidth;toast.classList.add('in')};
    const mark=(p,k,c)=>marks.push({p,k,c,at:tick}),act=(p,k)=>{p.act={k,at:tick}},later=(n,fn)=>after.push([tick+n,fn]),turn=p=>{self.face=p.x<self.x?-1:1};
    const far=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    function showWho(){
      who.replaceChildren(...picked?[el('div','sq-line',el('b','',nick(picked.nick)),el('span',picked.here?'sq-now':'',t(picked.inside?'doHome':picked.doing==='fish'?'doFish':picked.doing==='rev'?'doRev':picked.here?'now':'away'))),el('div','sq-line',el('span','',Scene.star(true,''),' '+t('words',{n:picked.words})),el('span','',t('stage',{n:picked.stage})))]:[el('span','sq-hint',t('hint'))]);
      extra.hidden=!picked||!!picked.here;if(picked)extra.textContent=nick(picked.nick);
    }
    // waving and cheering are answered; a snowball sometimes comes back
    function doAct(k){
      if(busy(self,tick)&&tick-self.act.at<8)return;
      walk=null;self.go=null;self.rest='';tell();const to=picked||all.filter(p=>p!==self&&!p.away).sort((a,b)=>far(a,self)-far(b,self))[0];
      if(live)live.set('act',{k,to:to&&(picked||k==='ball'||far(to,self)<90)?to.id:null,n:++said});
      if(k==='ball'){act(self,'throw');if(to){turn(to);later(10,()=>{throwAt(self,to);hear('tick')})}return}
      act(self,k);if(k==='cheer')mark(self,'note','#ffd43f');
      if(to&&(picked||far(to,self)<90)){if(k==='wave')turn(to);answer(to,k,self)}
    }
    // somebody who is only strolling answers by themselves; a real person answers when they want to
    const answer=(p,k,from)=>{if(!p.live&&!p.mine)later(14,()=>{act(p,k);if(k==='wave')p.face=from.x<p.x?-1:1;mark(p,k==='wave'?'heart':'note',k==='wave'?'#ff7f9c':'#ffd43f')})};

    // ---- the others who are really here
    const guests=new Map(),num=(v,a,b)=>Number.isFinite(+v)?clamp(Math.round(+v),a,b):a;
    const tidy=w=>({nick:[num(w&&w.nick&&w.nick[0],0,NICK.adj.length-1),num(w&&w.nick&&w.nick[1],0,NICK.animal.length-1)],look:cleanLook(w&&w.look),words:num(w&&w.words,0,1000),stage:num(w&&w.stage,1,9999)}); // never trust what arrives
    const spotOf=v=>Array.isArray(v)&&v.length===4?[out([num(v[0],0,SQ.W),num(v[1],0,SQ.H)]),out([num(v[2],0,SQ.W),num(v[3],0,SQ.H)])]:null;
    const tell=()=>{if(live)live.set('at',[self.x,self.y,self.x,self.y].map(Math.round))},counted=()=>{count.textContent=t('here',{r:ROOMS[room].name[lang],n:guests.size+1})};
    const poof=p=>{if(drawn>=0)puffs.push({x:p.x,y:p.y-20,at:tick})};
    let said=0,rested='',keyed=0,paused=false,game=null;
    const gone=r=>!!(r.sled||r.snow||r.tug||r.in); // somewhere you cannot see from the square
    function heard(id,k,v){
      let p=guests.get(id);
      if(k===null){if(p){if(!p.away)poof(p);guests.delete(id);p.tag.remove();all.splice(all.indexOf(p),1);if(picked===p){picked=null;showWho()}counted()}return}
      const rec=live.all().get(id),to=rec&&spotOf(rec.at);
      if(!p){
        if(!rec||!rec.who||!to||guests.size>=60)return;
        p=Object.assign(make({id,...tidy(rec.who)}),{x:to[1][0],y:to[1][1],face:1,go:null,here:true,live:true,away:gone(rec),inside:!!rec.in,doing:rec.rev?'rev':rec.fish?'fish':'',rest:ACTS[rec.rest]?rec.rest:''});guests.set(id,p);all.push(p);tagOn(p);counted();if(!p.away)poof(p);return;
      }
      if(k==='at'&&to&&Math.hypot(to[1][0]-p.x,to[1][1]-p.y)>3){p.walk={r:route([p.x,p.y],to[1]),d:0};p.act=null;p.rest=''}
      if(k==='rest')p.rest=ACTS[v]?v:'';
      if(['sled','snow','tug','in'].includes(k)){const was=p.away;p.away=gone(rec);if(was!==p.away)poof(p);p.inside=!!rec.in;if(picked===p)showWho()}
      if(k==='act'&&v&&v.k==='like'&&v.to===live.id)say(t('liked',{n:nick(p.nick)}));
      if(k==='rev'||k==='fish'){p.doing=rec.rev?'rev':rec.fish?'fish':'';if(picked===p)showWho()}
      if(k==='act'&&v&&!p.away&&['wave','cheer','ball','pat'].includes(v.k)){
        const b=v.to===live.id?self:all.find(q=>String(q.id)===String(v.to));p.walk=null;p.go=null;act(p,v.k==='ball'?'throw':v.k);if(b&&b!==p)p.face=b.x<p.x?-1:1;
        if(v.k==='ball'){if(b&&b!==p)later(10,()=>throwAt(p,b));return}
        mark(p,v.k==='cheer'?'note':'heart',v.k==='cheer'?'#ffd43f':'#ff7f9c');if(b===self)hear('stage');if(b===self&&v.k==='wave')say(t('waved',{n:nick(p.nick)}));else if(b&&b!==self)answer(b,v.k,p);
      }
    }
    // a race that is filling up can be joined from anywhere in the square
    function calling(){
      let best=0,kind='';if(live)for(const[,v]of live.all())for(const k of['sled','snow','tug'])if(v[k]&&!v[k].done&&v[k].go>live.now()+2500&&v[k].go<live.now()+20e3&&(!best||v[k].go<best)&&(k!=='tug'||[...live.all().values()].filter(x=>x.tug&&x.tug.go===v[k].go).length<2)){best=v[k].go;kind=k}
      const seat=!best&&live&&[...live.all()].find(([i,v])=>v.rev&&v.rev.open&&guests.has(i)),fish=!best&&!seat&&picked&&picked.doing==='fish',door=!best&&!seat&&!fish&&picked&&homeOf(picked);
      const was=call.hidden;call.hidden=!(best||seat||fish||door);if(call.hidden)return;if(was&&(best||seat))hear('bell');const who=picked;onCall=best?{sled:race,snow:snowFight,tug}[kind]:seat?()=>reversi(seat[0]):fish?goFish:()=>visit(who);
      const text=best?t({sled:'race',snow:'snowRace',tug:'tugRace'}[kind],{n:Math.ceil((best-live.now())/1000)}):seat?t('reversi',{n:nick(guests.get(seat[0]).nick)}):fish?t('fish'):t('visit',{n:nick(who.nick)});if(call.textContent!==text)call.textContent=text;
    }
    const homeOf=p=>p.live?(live.all().get(p.id)||{}).home:p.home,own=home||{data:HomeCore.fresh(),save(){},purse:{gold:()=>0,spend(){}}};
    const snowFight=()=>play(SnowFight,{room}),tug=()=>play(Tug,{room}),goHome=()=>play(Home,{home:own,room}),visit=p=>{const h=homeOf(p);if(h)play(Home,{home:own,room,owner:{id:p.id,nick:p.nick,home:h}})};
    // everything there is to do, one tap away for anybody who does not want to look around for it
    const GAMES=[['sled','go',()=>race()],['snow','snowball',snowFight],['tug','rope',tug],['rev','disc',()=>reversi(null)],['fish','fish',()=>goFish()],['in','home',goHome]];
    function showMenu(){
      const l=live?[...live.all().values()]:[];menu.hidden=false;toast.classList.remove('in');
      menu.replaceChildren(el('div','card',el('h2','',t('menu')),el('div','sq-games',GAMES.map(([k,i,fn])=>{const n=l.filter(v=>v[k]).length;return button('skill sq-game',[icon(i),el('span','lab',t('g_'+k),el('small','',n&&k!=='in'?t('busyNow',{n}):''))],()=>{menu.hidden=true;fn()})})),button('plain',t('shut'),()=>{menu.hidden=true})));
    }
    const race=()=>play(Sled),reversi=host=>{sit(SEATS,'rev');play(Reversi,{host})},goFish=()=>{sit(BANK,'fish');play(Fishing)};
    // a free place at the table or by the hole in the ice, so the others can see what you are doing
    const SEATS=[[226,366,1],[298,366,-1],[262,374,1],[244,374,1],[282,374,-1]],BANK=[[400,300,1],[448,304,-1],[406,312,1],[441,314,-1],[424,317,1],[402,290,1]];
    const freeAt=(l,kind)=>l.find(s=>![...guests.values()].some(p=>p.doing===kind&&Math.hypot((p.walk?p.walk.r.pts[48][0]:p.x)-s[0],(p.walk?p.walk.r.pts[48][1]:p.y)-s[1])<7))||l[0];
    function sit(l,kind){const s=freeAt(l,kind);walk=null;self.go=null;self.rest='';[self.x,self.y]=out(s);self.face=s[2];tell()}
    function play(G,more){
      if(game||!words.length||SquareTools.wiping)return;walk=null;self.go=null;keys.clear();menu.hidden=true;tell();
      SquareTools.wipe(()=>{if(!running)return;paused=true;root.classList.add('busy');SquareTools.rights=0;SquareTools.pay=own.purse.earn?n=>own.purse.earn(n):null;game=G.open(root,{room,me:{nick:me.nick,look:self.look},lang,live,words,nickOf:nick,tidy,...more,leave:()=>{out.remove();game=null;paused=false;root.classList.remove('busy');const n=SquareTools.earned();if(n){say(t('gold',{n}));hear('gold')}tell();view.focus({preventScroll:true})}});
        // one way out of every game, always in the same corner, even in the middle of a question (the room has its own)
        const out=button('sq-out',['‹ ',['Leave','やめる'][lang]],()=>{if(game)game.quit()});if(game&&G!==Home)root.append(out)});
    }
    const unhear=live?live.on(heard):()=>{};
    function close(){if(!running)return;if(game)game.quit();running=false;unhear();if(live)live.close();if(typeof DrawHelp!=='undefined')DrawHelp.rest()}
    const hear=n=>{if(!paused&&typeof Sound!=='undefined')Sound.play(n)},throwAt=(a,b)=>balls.push({x:a.x+a.face*12,y:a.y-32,a,b,at:tick,n:Math.max(6,Math.round(far(a,b)/13))});
    function land({a,b}){
      puffs.push({x:b.x,y:b.y-26,at:tick});if(far(b,self)<170)hear('thud');if(b.mine){walk=null;b.go=null;tell()}b.walk=null;act(b,'hit');b.face=a.x<b.x?-1:1;
      if(a.mine&&!b.live&&R(tick,b.seed)<.6)later(26,()=>{act(b,'throw');b.face=a.x<b.x?-1:1;later(10,()=>throwAt(b,a))});
    }
    const goTo=(x,y,then)=>{if(live)live.set('at',[self.x,self.y,x,y].map(Math.round));walk={r:route([self.x,self.y],[x,y]),d:0,then};self.act=null;self.rest=''};
    const THINGS=[ // what you can tap: middle, half size, where to stand, what happens
      [SQ.stall[0],SQ.stall[1]-30,46,34,84,236,()=>{self.face=1;poked.hen=tick;self.rest='eat';say(t('cake'));hear('sparkle');mark(self,'heart','#ff7f9c')}],
      [SQ.cat[0]-12,SQ.cat[1]-12,34,20,438,230,()=>{self.face=1;act(self,'pat');if(live)live.set('act',{k:'pat',to:null,n:++said});poked.cat=tick;say(t('cat'));hear('sparkle');later(8,()=>marks.push({x:SQ.cat[0]-18,y:SQ.cat[1]-34,k:'heart',c:'#ff7f9c',at:tick}))}],
      [SQ.ball[0],SQ.ball[1]-18,18,20,SQ.ball[0]-32,SQ.ball[1]+4,()=>{self.face=1;poked.ball=tick;say(t('snow'));hear('thud')}],
      [SQ.table[0],SQ.table[1]-18,26,20,226,366,()=>reversi(null),'rev'],
      [SQ.sign[0],SQ.sign[1]-22,20,24,448,304,goFish,'fish'],
      [SQ.hole[0],SQ.hole[1],15,8,400,300,goFish],
      [SQ.sled[0],SQ.sled[1]-24,36,32,438,190,()=>race(),'sled'],
      [SQ.board[0],SQ.board[1]-28,20,20,378,204,()=>showMenu()],
      [SQ.fort[0],SQ.fort[1]-18,32,24,384,394,()=>snowFight(),'snow'],
      [SQ.rope[0],SQ.rope[1]-12,30,14,112,396,()=>tug(),'tug'],
      [SQ.houses[1][0],SQ.houses[1][1]-26,34,36,170,146,()=>goHome(),'in'],
      [SQ.fire[0],SQ.fire[1]-14,20,22,80,344,()=>{self.face=1;self.rest='warm'}],
      ...(castle?[[SQ.castle[0],SQ.castle[1]-46,46,56,252,152,()=>{if(!castle.now())return;paused=true;castle.open(()=>{paused=false;first=true;view.focus({preventScroll:true})})},'castle']]:[])];
    view.onpointerdown=e=>{
      const b=view.getBoundingClientRect(),x=(e.clientX-b.left)/S+cx,y=(e.clientY-b.top)/S+cy;view.focus({preventScroll:true});
      const p=all.filter(p=>p!==self&&!p.away&&Math.abs(p.x-x)<14&&y<p.y+6&&y>p.y-46).sort((a,b)=>b.y-a.y)[0];
      if(p){picked=p;showWho();if(!walk)turn(p);return} // only chosen: nobody walks and nothing on the screen moves
      picked=null;showWho();const q=THINGS.find(q=>Math.abs(q[0]-x)<q[2]&&Math.abs(q[1]-y)<q[3]);
      if(q)return goTo(q[4],q[5],q[6]);
      goTo(x,y);const end=walk.r.pts[walk.r.pts.length-1];goal={x:end[0],y:end[1],at:tick};
    };
    const KEYS={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],a:[-1,0],d:[1,0],w:[0,-1],s:[0,1]},keyOf=e=>e.key.length===1?e.key.toLowerCase():e.key;
    view.onkeydown=e=>{const k=keyOf(e);if(KEYS[k]){keys.add(k);e.preventDefault()}else if(/^[123]$/.test(k)&&!e.repeat)doAct(['wave','cheer','ball'][k-1])};
    view.onkeyup=e=>keys.delete(keyOf(e));view.onblur=()=>keys.clear();

    // whole pixels, and always enough of them to fill the window
    function fit(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;S=Math.max(2,Math.ceil(Math.max(w/SQ.W,h/SQ.H)));vw=Math.ceil(w/S);vh=Math.ceil(h/S);view.width=vw;view.height=vh;view.style.width=vw*S+'px';view.style.height=vh*S+'px';first=true}
    const watch=new ResizeObserver(fit);watch.observe(stage);showWho();fit();view.focus({preventScroll:true});

    function move(dt){
      const speed=onPond(self.x,self.y,.95)?92:66;let dx=0,dy=0;for(const k of keys){dx+=KEYS[k][0];dy+=KEYS[k][1]}
      if(dx||dy){const l=Math.hypot(dx,dy);walk=null;self.act=null;self.rest='';[self.x,self.y]=out([self.x+dx/l*speed*dt,self.y+dy/l*speed*dt*.74]);if(dx)self.face=dx<0?-1:1;self.go=(self.go||0)+speed*dt;if(Date.now()-keyed>280){keyed=Date.now();tell()}return}
      if(keyed){keyed=0;tell()}
      if(!walk){self.go=null;return}
      walk.d+=speed*dt;const[x,y,q]=along(walk.r,walk.d);self.x=x;self.y=y;if(Math.abs(q)>.1)self.face=q<0?-1:1;self.go=walk.d;
      if(walk.d>=walk.r.total){const f=walk.then;walk=null;self.go=null;if(picked)turn(picked);if(f)f()}
    }
    // others keep to the clock; after stopping to wave they hurry to where they should be by now
    function others(sec,dt){
      for(const p of all)if(!p.mine){
        if(busy(p,tick)){p.held=true;continue}
        if(p.live){
          if(!p.walk){p.go=null;continue}
          p.walk.d+=(onPond(p.x,p.y,.95)?92:66)*1.05*dt;const[x,y,q]=along(p.walk.r,p.walk.d);p.x=x;p.y=y;if(Math.abs(q)>.1)p.face=q<0?-1:1;p.go=p.walk.d;if(p.walk.d>=p.walk.r.total){p.walk=null;p.go=null}continue;
        }
        const x=p.x,y=p.y,face=p.face;stroll(p,sec);
        if(p.held){const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy),s=110*dt;if(d>s){p.x=x+dx/d*s;p.y=y+dy/d*s;p.gone=(p.gone||0)+s;p.go=p.gone;p.face=Math.abs(dx)>2?(dx<0?-1:1):face}else p.held=false}
      }
    }
    const px=x=>Math.round(x),dot=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(px(x)-cx,px(y)-cy,w,h)};
    function person(p){
      if(!seen(p))return;const now=frameOf(p,tick,()=>p===self||spare());if(!now)return;const[c,name,i]=now,x=px(p.x)-cx,y=px(p.y)-cy,f=p.face;
      if(onPond(p.x,p.y,.95)){g.save();g.globalAlpha=.22;g.translate(x,y+1);g.scale(f,-.55);g.drawImage(c,-33,-52);g.restore()} // a reflection in the ice
      else{if(p.glow){g.globalAlpha=.8+.2*Math.sin(tick*.12+p.seed);g.drawImage(glowPic(p.glow),x-30,y-11);g.globalAlpha=1}g.fillStyle='rgba(52,74,132,.42)';g.fillRect(x-9,y-2,19,4);g.fillRect(x-12,y-1,25,2)}
      g.save();g.translate(x,y);g.scale(f,1);
      g.drawImage(c,f<0?-34:-33,-52);
      if(p.look.pet&&p.look.pet!=='none'){const q=petPic(p.look.pet,name==='walk'||name==='skate'?'hop':name==='wave'||name==='cheer'?'cheer':'idle',tick+p.seed,petStep(p.look));if(q)g.drawImage(q,-7-PET_W,3-PET_H)} // the pet trots behind, drawn in front of its owner so wings never hide it
      if(name==='eat'){const a=BITE[i][0]-14,b=BITE[i][1]-37;g.fillStyle='#7a4426';g.fillRect(a-1,b-3,8,5);g.fillStyle='#e0a02e';g.fillRect(a,b-2,6,3);g.fillStyle='#ffd25e';g.fillRect(a,b-2,4,1)}
      if(name==='throw'&&i<2){const[a,b]=[[5,-5],[-13,-20]][i];g.fillStyle='#8fa9d6';g.fillRect(a-1,b-1,6,6);g.fillStyle='#ffffff';g.fillRect(a,b,4,4)}
      g.restore();
      if(p===picked){const h=y-p.top-7+Math.round(Math.sin(tick*.25)*1.5);g.fillStyle='#ffd43f';for(let j=0;j<4;j++)g.fillRect(x-3+j,h+j,7-j*2,1)}
    }
    const see=(x,y,w,h)=>self.y<y-2&&Math.abs(self.x-x)<w&&self.y>y-h?.5:1; // what you are standing behind lets you show through
    const pic=(c,x,y,ax,ay,fade=1)=>{g.globalAlpha=fade;g.drawImage(c,x-ax-cx,y-ay-cy);g.globalAlpha=1};
    const beast=(c,[x,y],flip)=>{if(!flip)return pic(c,x,y,MON_X,MON_G);g.save();g.translate(x-cx,y-cy);g.scale(-1,1);g.drawImage(c,-MON_X,-MON_G);g.restore()};
    const BULB=['#ffe27a','#ff7f9c','#7fdcff','#9adf95'];
    const scenery=add=>{
      SQ.houses.forEach(([x,y,k],n)=>add(y,()=>{
        pic(A.house[k],x,y,46,88);if(still)return;
        for(let i=0;i<5;i++){const u=((tick+i*16+n*31)%80)/80,s=2+Math.round(u*4);g.globalAlpha=.55*(1-u);dot(x+17+Math.sin(u*5+n)*4+u*9,y-78-u*34,'#dbe6fa',s,s)}g.globalAlpha=1;
      }));
      // the class castle (js/castle.js) stands on the hill behind the tree; castle.now() gives {n: its step, cls: 1 to 3}, or null while the Sheet knows of none
      if(castle){const c=castle.now();if(c)add(SQ.castle[1],()=>{const[x,y]=SQ.castle;if(c.n>8)pic(Castle.lights(CastleArt.W,70,still?0:tick),x,y,CastleArt.X,112);pic(Castle.pic(c.n,c.cls,still?0:Math.floor(tick/3)%CastleArt.FRAMES),x,y,CastleArt.X,CastleArt.G)})}
      add(SQ.tree[1],()=>{
        const[x,y]=SQ.tree,f=see(x,y,50,130);pic(A.tree,x,y,62,128,f);g.globalAlpha=f;
        SquareArt.BULBS.forEach(([a,b,c],i)=>{const on=still||(Math.floor(tick/12)+i)%4!==0;dot(x+a,y-128+b,on?BULB[c]:SquareArt.C.pine[1],3,3);if(on)dot(x+a,y-128+b,'#ffffff')});
        pic(A.star,x,y-128,12,14,f);
      });
      add(SQ.stall[1],()=>{
        const[x,y]=SQ.stall,f=see(x,y,44,70),k=tick-poked.hen;pic(A.back,x,y,52,80,f);if(f===1)beast(k<12?mon('penguin','hurt',k):mon('penguin','idle',tick),[x-4,y-14],true);pic(A.front,x,y,52,80,f);if(still)return;
        for(let i=0;i<3;i++){const u=((tick+i*13)%40)/40;g.globalAlpha=(1-u)*.8*f;dot(x+20+i*8+Math.sin(u*7+i)*2,y-31-u*13,'#ffffff',1,2)}g.globalAlpha=1;
      });
      add(SQ.fire[1],()=>{pic(A.logs,...SQ.fire,50,24);SquareArt.flame(dot,SQ.fire[0],SQ.fire[1]-2,still?9:tick)});
      add(SQ.table[1],()=>pic(A.table,...SQ.table,40,44));
      add(SQ.board[1],()=>pic(A.board,...SQ.board,25,48,see(...SQ.board,18,44)));
      add(SQ.sled[1],()=>pic(A.sled,...SQ.sled,43,64,see(...SQ.sled,36,56)));
      add(SQ.fort[1],()=>pic(A.fort,...SQ.fort,36,52,see(...SQ.fort,32,40)));add(SQ.rope[1],()=>pic(A.rope,...SQ.rope,36,32));
      add(SQ.sign[1],()=>pic(A.sign,...SQ.sign,20,44,see(...SQ.sign,18,42)));
      add(SQ.cat[1],()=>{const k=tick-poked.cat;beast(k<70?patted(k):mon('kotatsu','idle',tick),SQ.cat)});
      add(SQ.ball[1],()=>{const k=tick-poked.ball;beast(k<14?mon('snowball','hurt',k):mon('snowball','idle',tick),SQ.ball)});
      for(const[x,y]of SQ.lamps)add(y,()=>{pic(A.lamp,x,y,13,68);g.globalAlpha=.16;dot(x-14,y-62,'#ffdf90',29,20);dot(x-10,y-66,'#ffdf90',21,28);g.globalAlpha=1});
      SQ.pines.forEach(([x,y],n)=>add(y,()=>pic(A.pines[n],x,y,35,94,see(x,y,30,94))));
    };
    function overhead(now){
      const part=(now-t0)/50;
      balls=balls.filter(q=>{
        const u=(part-q.at)/q.n;if(u>=1){land(q);return false}
        const x=q.x+(q.b.x-q.x)*u,y=q.y+(q.b.y-26-q.y)*u-Math.sin(u*Math.PI)*Math.min(46,q.n*2.2);dot(x-3,y-2,'#7d9bd0',6,5);dot(x-2,y-3,'#7d9bd0',4,7);dot(x-2,y-2,'#ffffff',4,4);return true});
      puffs=puffs.filter(q=>{
        const k=tick-q.at;if(k>16)return false;
        for(let i=0;i<14;i++){const a=R(i,q.at)*TAU,v=1+R(i,3)*2.4,s=k<7?3:2;dot(q.x+Math.cos(a)*v*k,q.y+Math.sin(a)*v*k*.7+k*k*.1,i%3?'#ffffff':'#b3cbef',s,s)}return true});
      marks=marks.filter(q=>{
        const k=tick-q.at;if(k>26)return false;const m=MARKS[q.k],x=(q.p?q.p.x:q.x)-4,y=(q.p?q.p.y-q.p.top-9:q.y)-Math.min(8,k*.6),each=f=>m.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='X')f(i,j)}));
        each((i,j)=>{dot(x+i-1,y+j,'#0c1335',3,1);dot(x+i,y+j-1,'#0c1335',1,3)});each((i,j)=>dot(x+i,y+j,j<1?'#ffffff':q.c));return true});
      if(!still)for(let i=0;i<[100,50,45,40][room];i++){const z=R(i,21),s=z>.8?2:1,X=R(i,22)*vw+Math.sin(tick*.03+i)*8+part*.12*z-cx*(.3+z*.5),Y=R(i,23)*vh+part*(.35+z*.75)-cy*(.3+z*.5);g.globalAlpha=.5+z*.5;g.fillStyle='#ffffff';g.fillRect(px((X%vw+vw)%vw),px((Y%vh+vh)%vh),s,s)}
      // stars in the snow, fireflies under the moon, gold dust at sunrise
      if(!still&&room)for(let i=0;i<34;i++){const k=(tick*(room===1?1.4:.7)+R(i,31)*200)%200/200,a=Math.sin(k*Math.PI),n=R(i,32)+Math.floor((tick*(room===1?1.4:.7)+R(i,31)*200)/200)*.37,x=(n%1)*SQ.W+(room===1?0:Math.sin(tick*.02+i)*14),y=112+(n*7.3%1)*(SQ.H-112)-(room===1?0:k*(room===2?16:34));if(a<.15)continue;
        g.globalAlpha=a*.9;if(room===1){dot(x,y,'#ffffff');if(a>.6){g.globalAlpha=(a-.5)*1.6;dot(x-2,y,'#bff6ff',5,1);dot(x,y-2,'#bff6ff',1,5)}}else{g.globalAlpha=a*.25;dot(x-2,y-1,room===2?'#ffe98a':'#ffd27a',5,3);dot(x-1,y-2,room===2?'#ffe98a':'#ffd27a',3,5);g.globalAlpha=a;dot(x,y,room===2?'#fff6b8':'#fff0c0',room===2?1:2,1)}}
      g.globalAlpha=1;
    }
    // names make room for each other: the lower one keeps its place and the next one moves up
    function names(){
      const list=all.filter(p=>p.tag&&!p.away&&p.top).map(p=>({p,w:p.tagW||(p.tagW=p.tag.offsetWidth),x:(p.x-cx)*S,y:(p.y-cy-p.top)*S})).sort((a,b)=>(b.p.mine?1:0)-(a.p.mine?1:0)||b.y-a.y),done=spots.map(q=>({x:(q.x-cx)*S,y:(q.y-cy)*S,w:q.w||(q.w=q.b.offsetWidth)}));
      for(const q of list){let y=q.y,hit;for(let n=0;n<8&&(hit=done.find(d=>Math.abs(d.x-q.x)<(d.w+q.w)/2+2&&Math.abs(d.y-y)<23));n++)y=hit.y-23;done.push({x:q.x,y,w:q.w});const p=q.p;p.lift=(p.lift||0)+((q.y-y)-(p.lift||0))*.3}
    }
    const place=(e,p)=>{const x=(p.x-cx)*S,y=(p.y-cy-p.top-(p===picked?9:3))*S;e.style.visibility=p.away||!p.top||x<-40||x>vw*S+40||y<0||y>vh*S?'hidden':'';e.style.transform=`translate(${px(x)}px,${px(y-(p.lift||0))}px) translate(-50%,-100%)`};
    let last=t0,fx=0,fy=0;
    function loop(now){
      if(!running||!root.isConnected){watch.disconnect();close();return}requestAnimationFrame(loop);if(paused){last=now;return}
      const dt=Math.min(.1,(now-last)/1000);if(dt<.015)return;last=now;if(document.hidden)return;
      tick=Math.floor((now-t0)/50);if(tick%5===0)calling();if(live&&self.rest!==rested){rested=self.rest||'';live.set('rest',rested)}others(Date.now()/1000,dt);move(dt);
      const due=after.filter(q=>tick>=q[0]);after=after.filter(q=>tick<q[0]);for(const q of due)q[1]();
      // the view follows you and stops at the edges
      const wx=clamp(self.x-vw/2,0,Math.max(0,SQ.W-vw)),wy=clamp(self.y-vh*.6,0,Math.max(0,SQ.H-vh)),e=first?1:1-Math.exp(-dt*6);fx+=(wx-fx)*e;fy+=(wy-fy)*e;first=false;cx=px(fx);cy=px(fy);
      // while it follows you, the view steps together with you, or you would shake by a dot at every step
      if(wx>0&&wx<SQ.W-vw)cx=clamp(px(self.x)-px(self.x-fx),0,SQ.W-vw);if(wy>0&&wy<SQ.H-vh)cy=clamp(px(self.y)-px(self.y-fy),0,SQ.H-vh);began=performance.now();
      g.imageSmoothingEnabled=false;g.drawImage(floor,-cx,-cy);
      if(tick!==drawn){if(tick%44===0)for(const p of guests.values())if(p.doing&&!p.walk)mark(p,p.doing,p.doing==='fish'?'#63c4ee':'#ffffff');for(const p of all)if(p.go!=null&&!p.away&&onPond(p.x,p.y,.9))glide.push([p.x,p.y,tick]);glide=glide.filter(q=>tick-q[2]<34);drawn=tick;
        for(const p of all)if(p.go!=null&&!p.away&&Math.abs(p.go-(p.stepped||0))>5.5){p.stepped=p.go;p.foot=!p.foot;if(!onPond(p.x,p.y,1.06))prints.push([px(p.x)+(p.foot?-2:2),px(p.y)+(p.foot?0:1),tick])}
        prints=prints.filter(q=>tick-q[2]<150).slice(-260)}
      for(const[x,y,a]of prints){g.globalAlpha=.75*Math.min(1,(150-tick+a)/70);dot(x-1,y,'#8fa5d4',3,2);dot(x-1,y+2,'#e9f2ff',3,1)}g.globalAlpha=1;
      for(const[x,y,a]of glide){g.globalAlpha=Math.max(0,1-(tick-a)/34);dot(x-1,y,'#e6f8ff',3,1)}g.globalAlpha=1;
      if(goal&&walk&&tick-goal.at<60){const r=3+(tick-goal.at)%14*.5;for(let a=0;a<14;a++)dot(goal.x+Math.cos(a/14*TAU)*r*1.7,goal.y+Math.sin(a/14*TAU)*r*.8,'#d8234a',a%2?1:2,1)}
      const L=all.filter(p=>!p.away).map(p=>[p.y,()=>person(p)]);scenery((y,f)=>L.push([y,f]));L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();
      overhead(now);names();for(const q of spots){if(q.k==='castle')q.b.hidden=!castle.now();const x=(q.x-cx)*S,y=(q.y-cy)*S;q.b.style.visibility=x<-80||x>vw*S+80||y<-10||y>vh*S+40?'hidden':'';q.b.style.transform=`translate(${px(x)}px,${px(y)}px) translate(-50%,-100%)`;q.b.classList.toggle('faint',Math.abs(self.x-q.x)<q.w/S/2+9&&self.y>q.y-12&&self.y-self.top<q.y+2)}for(const p of all)if(p.tag)place(p.tag,p);if(picked&&!picked.here)place(extra,picked);
    }
    counted();if(live){live.set('who',{nick:me.nick,look:self.look,words:me.words,stage:me.stage});live.set('home',own.data.use);for(const k of['sled','run','rev','fish','snow','fight','tug','pull','in','spot'])live.set(k,null);tell();for(const id of live.all().keys())heard(id,'who')}
    others(Date.now()/1000,0);requestAnimationFrame(loop);
    return{self,all,goTo,act:doAct,pick:p=>{picked=p;showWho()},peek:()=>({S,cx,cy,vw,vh,walk,balls:balls.length,guests:guests.size}),race,reversi,goFish,snowFight,tug,goHome,visit,showMenu,get game(){return game},close};
  }

  // ---- choosing a nickname first. done([adjective,animal])
  // check(nick): resolves to false when somebody else already has that nickname; the title then says so until the name changes
  function choose(box,{look,lang=0,nick=null,done,leave,check=null}){
    const t=k=>SQ_TEXT[k][lang],any=n=>Math.floor(Math.random()*n),lists=[NICK.adj,NICK.animal],cur=nick?nick.slice():lists.map(l=>any(l.length)),names=[el('b','sq-word'),el('b','sq-word')],me=heroCanvas(cleanLook(look),'big-hero');
    const title=el('h1','',t('pickTitle')),fill=()=>{names.forEach((e,i)=>{e.textContent=lists[i][cur[i]][lang]});title.textContent=t('pickTitle');title.classList.remove('sq-taken')};
    const go=button('main',t('enter'),async()=>{if(go.disabled)return;go.disabled=true;let ok=true;try{if(check)ok=await check(cur.slice())}catch(e){}go.disabled=false;
      if(!ok){title.textContent=t('taken');title.classList.add('sq-taken');if(typeof Sound!=='undefined')Sound.play('wrong');return}SquareTools.wipe(()=>done(cur.slice()))});
    const row=i=>{const step=(d,s,l)=>{const b=button('plain sq-step',s,()=>{const n=lists[i].length;cur[i]=(cur[i]+d+n)%n;fill()});b.setAttribute('aria-label',l[lang]);return b};return el('div','sq-row',step(-1,'‹',['Previous','前へ']),names[i],step(1,'›',['Next','次へ']))};
    fill();for(const e of names)e.setAttribute('aria-live','polite');
    box.replaceChildren(el('div','sq-pick',behind(),el('div','sq-me',me),el('div','card',title,row(0),row(1),button('plain small-btn',t('surprise'),()=>{lists.forEach((l,i)=>{cur[i]=any(l.length)});fill();me.play('victory')}),go),button('exit',t('back'),leave)));warm();
  }
  // ---- which room? look: a way to see who is in a room without going in, or null.
  // years: for teachers only, {now:1|2,pick(y)}: first- and second-years have separate rooms, and a teacher chooses whose to see
  const skies=[],skyOf=n=>skies[n]||(skies[n]=toCanvas(SquareArt.sky(n,150,58)));
  function rooms(box,{lang=0,watch=null,leave,done,years=null}){
    const t=(k,v={})=>SQ_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]),eyes=[];let went=false;const stop=()=>{went=true;for(const e of eyes)e.close()};
    const cards=ROOMS.map((r,n)=>{
      const c=skyOf(n),heads=el('span','sq-heads'),num=el('span','sq-num'),b=button('sq-room',[c,el('span','sq-room-in',el('b','',r.name[lang]),num),heads],()=>SquareTools.wipe(()=>{stop();done(n)}));c.className='sq-sky';
      const eye=watch&&watch(r.key);if(eye)eyes.push(eye);
      const fill=()=>{if(went)return;const l=eye?[...eye.all().values()].filter(v=>v.who):[];b.disabled=l.length>=ROOM_MAX;num.textContent=b.disabled?t('full'):l.length?l.length+' / '+ROOM_MAX:t('empty');heads.replaceChildren(...l.slice(0,5).map(v=>{const h=el('canvas','');heroPaint(h,cleanLook(v.who.look),{bare:true},'hat');return h}))};
      if(eye)eye.on((i,k)=>{if(k===null||k==='who')fill()});fill();return b;
    });
    const yearBtn=y=>{const b=button('group'+(years.now===y?' on':''),[['Year 1','1年生'],['Year 2','2年生']][y-1][lang],()=>{if(years.now===y)return;stop();years.pick(y)});b.setAttribute('aria-pressed',years.now===y);return b};
    box.replaceChildren(el('div','sq-pick sq-rooms',behind(),el('div','sq-room-top',el('h1','',t('roomTitle')),years?el('div','groups sq-years',yearBtn(1),yearBtn(2)):el('p','',t('roomHint'))),el('div','sq-room-list',cards),button('exit',t('name'),()=>SquareTools.wipe(()=>{stop();leave()}))));
  }
  return{cast:{frame:frameOf,mon,pet:petPic},open,choose,rooms,route,stroll,out,spot,seedOf,SPOTS};
})();
if(typeof module!=='undefined')module.exports={Square,SquareTools,ROOMS,NICK,SQ_TEXT};
