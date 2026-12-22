'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The blackboard dragon: somebody drew a dragon on the board and nobody wiped it off, so it has started to climb out. It is
// only lines: where it is on the board it is flat, where it is off the board you can see the night through it. It draws all the
// things it needs with its own piece of chalk, and it is afraid of just one thing, which lives on the tray under the board.
{
  const GREEN=['#123c36','#1d574a','#276a59','#3b8a74'],WOOD=['#4a2a1c','#7f4e2c','#b8804a','#e8bc7c'],W='#f8fcff',P='#ff9cbc',Y='#ffe068',B='#92d4ff',O='#ffaa5c',R='#ff6470',EDGE='#101a34',INK='#141c34';
  const DUST=['#8ea6b4','#cadde4','#f0f8fa','#ffffff'],IRON=['#1a1f36','#363e5c','#5c678a','#aab8d4'];
  const curve=(pts,step=2)=>{const o=[];for(let i=0;i<pts.length-1;i++){const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(pts.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/step));for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}o.push(pts[pts.length-1]);return o};
  const IN=(x,y)=>x>=139&&x<=193&&y>=27&&y<=75; // the green part of the board

  // the board itself, on its frame with wheels
  function easel(S){const g=BG_;for(const x of[141,190]){S.limb([x,82],[x,g-4],3.6,3.6,WOOD,1).limb([x-7,g-3],[x+7,g-3],3.4,3.4,WOOD,1);for(const d of[-6,6])S.blob([[x+d,g-1,2.8,2.8,['#141a30','#2a3350','#4a5678','#9fb0d0']]],1)}S.limb([143,87],[188,87],2.6,2.6,WOOD,1);
    pxPoly(S,[[134,22],[198,22],[198,80],[134,80]],(x,y)=>{const e=Math.min(x-134,y-22),f=Math.min(197-x,79-y);return e<1?WOOD[3]:f<1?WOOD[0]:e<f?WOOD[2]:WOOD[1]},1);
    pxPoly(S,[[138,26],[194,26],[194,76],[138,76]],(x,y)=>{if(x<139||y<27)return GREEN[0];const s=Math.sin(x*.16+y*.31)+Math.sin(y*.12-x*.07);return s>1.25&&(x+y)%2?GREEN[3]:s>.7?GREEN[2]:s<-1.3?GREEN[1]:((x*.5+y)|0)%17===0?GREEN[1]:GREEN[2]},0);
    for(const[x,y]of[[136,24],[196,24],[136,78],[196,78]])S.part([[x,y,'#ffe9b0'],[x+1,y+1,WOOD[0]]],0);
    pxPoly(S,[[132,80],[200,80],[200,83],[132,83]],(x,y)=>y<81?WOOD[3]:WOOD[1],1);S.limb([143,79],[149,79],2.4,2.4,[P,P,'#ffd0de','#ffffff'],1).limb([152,79],[156,79],2.4,2.4,[Y,Y,'#fff0a8','#ffffff'],1);return S}
  const FONT={A:['.#.','#.#','###','#.#','#.#'],B:['##.','#.#','##.','#.#','##.'],C:['.##','#..','#..','#..','.##']};

  // every line of the drawing, tail first and eyes last. o0 to o1 says when it is drawn (and when it is wiped)
  function lines(p){const{hd=[0,0],ha=0,jaw=0,puff=0,look=[-2,0],eyes='dot',hand=[112,67],crown=0,tail2=0,teeth=1,sway=0}=p,L=[],J=[136+hd[0],40+hd[1]],c=Math.cos(rad(ha)),s=Math.sin(rad(ha)),h=(x,y)=>[J[0]+x*c-y*s,J[1]+x*s+y*c],cj=Math.cos(rad(-jaw)),sj=Math.sin(rad(-jaw)),m=(x,y)=>{const u=x+10,v=(y-1)*(1+puff*.6);return h(-10+u*cj-v*sj,1+u*sj+v*cj)},add=(o0,o1,k,pts,o={})=>L.push({o0,o1,k,pts,w:2,...o});
    const sm=q=>curve(q,2);
    add(0,.09,W,sm([[170,69],[179,72],[187,69],[189,63],[187,58+sway]]));add(.09,.12,Y,[[181,57+sway],[187,47+sway],[192,57+sway],[181,57+sway]]);
    for(const[i,x]of[[0,153],[1,167]])add(.12+i*.04,.16+i*.04,W,sm([[x+3,69],[x+3,73],[x-2,74],[x-5,73],[x-3,70]]));
    add(.2,.32,W,sm([[159,44],[167,43],[174,50],[176,60],[171,69],[162,72],[154,68],[151,58]]),{fill:P,step:4});for(let i=0;i<3;i++)add(.32+i*.02,.34+i*.02,B,sm([[153+i,57+i*4],[158,59.5+i*4],[165-i,57+i*4]]),{w:1});
    add(.4,.5,B,[[168,46],[172,31],[191,29],[190,38],[185,36],[181,44],[177,41],[172,50]],{fill:B,step:3});
    // the neck comes over the frame and out into the night
    const n1=sm([[159,44],[151,34],[143,29+hd[1]*.3],h(-1,-12)]),n2=sm([[151,58],[146,56],[141,53+hd[1]*.4],h(-3,9)]);add(.5,.54,W,n1,{fill:P,step:4,poly:n1.concat([...n2].reverse())});add(.54,.58,W,n2);
    {const z=[];for(let i=0;i<=8;i++){const q=n1[Math.min(n1.length-1,Math.round((i+.5)/9*(n1.length-1)))];z.push([q[0]+(i%2?-1:0),q[1]-(i%2?7:1)])}add(.58,.62,Y,z)}
    add(.62,.66,W,sm([[166,43],[165,33],[163,25]]));add(.62,.66,W,sm([[160,42],[159,34],[157,26]]));for(const x of[155,160,165])add(.66,.68,W,sm([[x+1,26],[x-1,21],[x-3,20],[x-3,25]]));
    // the arm with the chalk
    {const a=[147,54],b=[147,62],d=Math.hypot(hand[0]-147,hand[1]-58),k=Math.max(0,14-d*.12),e=[(147+hand[0])/2+2,(58+hand[1])/2+k];add(.68,.71,W,sm([a,[e[0],e[1]-3.4],[hand[0]+4,hand[1]-3]]));add(.71,.74,W,sm([b,[e[0],e[1]+3.4],[hand[0]+4,hand[1]+3]]));
      add(.96,.965,W,sm(Array.from({length:9},(_,i)=>[hand[0]+Math.cos(i/8*TAU_)*4,hand[1]+Math.sin(i/8*TAU_)*4])),{fill:P,step:2});for(const q of[-1,0,1])add(.965,.968,W,[[hand[0]-3,hand[1]+q*3],[hand[0]-8,hand[1]+q*4+1]])}
    // the jaw, the mouth and the big silly head
    const jp=sm([m(-10,1),m(-9,9),m(-17,13),m(-28,12),m(-34,8),m(-33,4)]),lip=sm([h(-39,-1),h(-33,2),h(-26,1),h(-18,3),h(-10,1)]);
    if(jaw>4)add(.79,.8,null,jp,{w:0,fill:R,step:2,poly:lip.concat(jp)});add(.74,.8,W,jp,{fill:P,step:4});if(jaw>4)add(.79,.8,O,sm([m(-13,5),m(-22,7-jaw*.1),m(-30,3)]));add(.74,.76,W,sm([m(-9,9),h(-2,9)]));
    const top=sm([h(-1,-12),h(-6,-20),h(-15,-24),h(-26,-22),h(-31,-14),h(-36,-12),h(-40,-7),h(-39,-1)]);add(.8,.88,W,top,{fill:P,step:4,poly:top.concat(lip,[h(-2,8)])});add(.88,.9,W,lip);
    add(.9,.915,Y,sm([h(-5,-19),h(-1,-26),h(8,-30),h(4,-23),h(1,-14)]),{solid:'#e8a838'});add(.915,.93,Y,sm([h(-15,-24),h(-12,-31),h(-3,-36),h(-7,-29),h(-7,-21)]),{solid:'#e8a838'});add(.93,.94,O,[h(0,-12),h(7,-13),h(1,-7),h(8,-5),h(0,-1),h(6,3),h(-3,6)]);
    if(teeth)for(let i=0;i<5;i++){const x=-34+i*4.6;add(.94+i*.003,.943+i*.003,W,[h(x,1),h(x+2,6+(i===1?2:0)),h(x+4,2)],{solid:W})}
    add(.955,.958,R,sm([h(-11,-3),h(-9,-5),h(-7,-3),h(-9,-1),h(-6,0)]),{w:1});
    add(.97,.974,W,sm(Array.from({length:7},(_,i)=>{const q=h(-36,-7);return[q[0]+Math.cos(i/6*TAU_)*1.8,q[1]+Math.sin(i/6*TAU_)*1.8]})),{w:1});
    L.eyes=[{o:.98,at:h(-27,-14),r:4.7},{o:.99,at:h(-14,-13),r:6.6}];L.look=look;L.style=eyes;
    if(crown>0){const q=[h(-29,-24),h(-31,-35),h(-26,-29),h(-23,-37),h(-19,-30),h(-14,-37),h(-14,-25),h(-29,-24)];add(0,1,Y,q,{f:crown,free:1,solid:crown>=1?'#ffc030':null})}
    if(tail2>0)add(0,1,Y,sm([[175,66],[181,68],[178,62],[185,64],[182,57],[189,58],[187,49]]),{f:tail2,free:1});if(tail2>=1)for(let i=0;i<5;i++)add(0,1,i%2?P:R,[[187,45],[187+Math.cos(i*1.257)*5,45+Math.sin(i*1.257)*5]],{free:1});
    return L}

  const chalkStick=(T,x,y,a,k=[W,W,'#ffffff','#ffffff'])=>T.limb([x,y],[x+Math.cos(rad(a))*9,y+Math.sin(rad(a))*9],3.6,3.6,['#b8ccd8','#d8e8f0','#ffffff','#ffffff'],1).part([[x,y,k[0]]],0);
  const eraser=(T,x,y,a)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a)),o=[];for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const u=i*c+j*s,v=-i*s+j*c;if(Math.abs(u)>8||Math.abs(v)>4.6)continue;o.push([x+i,y+j,v<-1?(v<-3.4?'#ffb0a0':u>5?'#8e2840':'#d8485a'):v<.4?'#ffe9b0':Math.round(u+20)%3===0?'#8a94b0':v>3?'#f0f8fa':'#c2ccde'])}T.part(o,1)};

  let BARE=[];const bare=e=>{if(!BARE[e]){const S=bossSheet();easel(S);if(e)eraser(S,184,76,0);BARE[e]=S.done()}return BARE[e].map(r=>r.slice())};
  function boardDraw(p){
    const{b=0,jit=.55,drawn=1,erase=0,auto=0,ca=200,chalk=1,er=[184,76],era=0,erOn=1,gap=0,off=0,show=1,smear=0}=p;if(off)return bossSheet().done();const G=bare(erOn===1&&er[1]>=76?1:0),bo=Math.floor(b+.01);
    const put=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>0&&y>0&&x<199&&y<111)G[y][x]=c};
    // on the board since this morning: ABC, and a small sun
    if(!show||drawn<.68)[...'ABC'].forEach((q,i)=>FONT[q].forEach((r,j)=>[...r].forEach((z,u)=>{if(z==='#')put(142+i*5+u,67+j,i===1?P:W)})));
    const smudge=Math.max(smear,erase);if(smudge>.03)for(let y=28;y<75;y++)for(let x=140;x<193;x++){const far=(192-x)/53;if(far>smudge*2.4)continue;const d=Math.hypot(x-158,(y-122)*1.05),n=Math.floor(d/2.6),a=(x-139)/54;if(fxRand(n,4)>.42&&a>fxRand(n,5)*.45&&a<.6+fxRand(n,6)*.5&&(x+y)%2===0)put(x,y,GREEN[3])}
    if(!show)return G;const L=lines(p),rough=(q,i,j)=>[q[0]+(fxRand(Math.floor(i/2)+j*61,21+bo)-.5)*2*jit,q[1]+(fxRand(Math.floor(i/2)+j*61+900,33+bo)-.5)*2*jit];let tip=null;
    const ink=(set,c)=>{for(const[k]of set){const x=k%256,y=k>>8;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(!set.has(k+i+j*256)&&!IN(x+i,y+j))put(x+i,y+j,EDGE)}for(const[k]of set)if(!(gap&&fxRand((k%256>>1)+(k>>9)*90,bo+5)<gap))put(k%256,k>>8,c)};
    const polyFill=(q,f)=>{const T=[];pxPoly({part:o=>{T.push(...o)}},q,1,0);for(const[x,y]of T)f(x,y)};
    L.forEach((l,j)=>{const f0=l.free?0:Math.max(0,Math.min(1,(erase-l.o0)/(l.o1-l.o0))),f1=l.free?l.f===undefined?1:l.f:Math.max(0,Math.min(1,(drawn-l.o0)/(l.o1-l.o0)));if(f1<=f0)return;
      const q=l.pts.map((a,i)=>rough(a,i,j));if((l.fill||l.solid)&&f0===0&&f1===1){const poly=l.poly?l.poly.map((a,i)=>rough(a,i,j)):q;if(l.solid)polyFill(poly,(x,y)=>put(x,y,l.solid));else polyFill(poly,(x,y)=>{if(((Math.round(x)+Math.round(y)+bo)%l.step+l.step)%l.step===0&&fxRand(Math.round(x)*3+Math.round(y)*41+800,bo+2)>.14)put(x,y,l.fill)})}
      if(!l.w)return;let len=0;const seg=[];for(let i=1;i<q.length;i++){const d=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);seg.push(d);len+=d}
      const set=new Map();let at=0;for(let i=1;i<q.length;i++){const n=Math.max(1,Math.ceil(seg[i-1]/.5));for(let t=0;t<=n;t++){const u=(at+seg[i-1]*t/n)/(len||1);if(u<f0||u>f1)continue;const x=q[i-1][0]+(q[i][0]-q[i-1][0])*t/n,y=q[i-1][1]+(q[i][1]-q[i-1][1])*t/n;for(let a=0;a<l.w;a++)for(let c=0;c<l.w;c++)set.set(Math.round(x+a-.5)+Math.round(y+c-.5)*256,1);if(!l.free||l.f!==undefined)if(f1<1)tip=[x,y]}at+=seg[i-1]}ink(set,l.k)});
    // the eyes come last, and the dot in the eye last of all: that is what makes a drawing live
    for(const e of L.eyes){if(drawn<e.o||erase>e.o)continue;const[X,Yy]=rough(e.at,3,e.o*100),r=e.r,st=L.style,ln=(pts,c)=>{const q=new Map();for(const[a,d]of pts)for(const i of[0,1])q.set(Math.round(X+a+i)+Math.round(Yy+d)*256,1);ink(q,c)};
      for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const d=Math.hypot(i,j*1.02);if(d>r+1)continue;put(X+i,Yy+j,d>r?EDGE:st==='blink'?P:(d>r-1.1&&i+j>2)?'#c4d6e6':W)}
      if(st==='blink'){for(let i=-r+.6;i<=r-.6;i+=.5){const y=(1-(i/r)**2)*r*.42;put(X+i,Yy+y,INK);put(X+i,Yy+y+1,INK)}continue}
      if(st==='x'){for(let i=-r*.55;i<=r*.55;i+=.5)for(const q of[0,1]){put(X+i+q,Yy+i,INK);put(X+i+q,Yy-i,INK)}continue}
      if(drawn<.998&&!auto||drawn<.998)continue;const pr=r<5?1.3:(st==='wide'?.26:.42)*r,lx=X+L.look[0]*r/6.6,ly=Yy+L.look[1]*r/6.6;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(Math.hypot(i,j)<=pr+.2)put(lx+i,ly+j,INK);if(st!=='wide'&&r>5)put(lx-1,ly-1,W);
      const lid={smug:()=>-.05,angry:i=>(e.r>5?.02:-.1)*r+(e.r>5?-i:i)*.5,sad:i=>(e.r>5?i:-i)*.4-r*.2}[st];if(lid)for(let i=-Math.ceil(r);i<=r;i++){const yl=lid(i);for(let j=-Math.ceil(r);j<=yl;j++)if(Math.hypot(i,j)<=r)put(X+i,Yy+j,j>yl-1.6?INK:P)}}
    const over=(X,Y,f)=>{const T=pxSheet(44,44),ox=Math.round(X)-22,oy=Math.round(Y)-22;f(T,X-ox,Y-oy);const D=T.done();for(let y=0;y<44;y++)for(let x=0;x<44;x++)if(D[y][x])put(x+ox,y+oy,D[y][x])};
    if(auto&&tip)over(tip[0],tip[1],(T,x,y)=>chalkStick(T,x,y,-50));else if(chalk&&drawn>=.96&&erase<.96){const H=p.hand||[112,67];over(H[0]-4+Math.cos(rad(ca))*8,H[1]+Math.sin(rad(ca))*8,(T,x,y)=>chalkStick(T,x,y,ca+180))}
    if(erOn===2||er[1]<76)over(er[0],er[1],(T,x,y)=>eraser(T,x,y,era));
    return G}

  // ---- moves
  const D0={dx:0,y:0,b:0,jit:.55,drawn:1,erase:0,auto:0,ca:215,chalk:1,er:[184,76],era:0,erOn:1,gap:0,off:0,show:1,smear:0,hd:[0,0],ha:0,jaw:0,puff:0,look:[-2,0],eyes:'dot',hand:[112,67],crown:0,tail2:0,teeth:1,sway:0};
  // the lines are redrawn every three ticks, the way a flip-book trembles
  const q=(o,s=0)=>(k,u)=>({b:Math.floor((k+s)/3)%3,...(typeof o==='function'?o(k,u):o)});
  const HIT=k=>({b:k%3,jit:2.1-k*.15,gap:.3,hd:[7,-1],ha:14,jaw:18,eyes:'x',hand:[106,76],ca:-120});
  // the weight, drawn above the student: its outline is one line, and the chalk follows it
  const WX=HX+4,WO=(()=>{const a=[[WX-13,20],[WX-19,45],[WX+19,45],[WX+13,20],[WX-13,20]],o=[];for(let i=1;i<a.length;i++)for(let t=0;t<10;t++)o.push([a[i-1][0]+(a[i][0]-a[i-1][0])*t/10,a[i-1][1]+(a[i][1]-a[i-1][1])*t/10]);for(let i=0;i<=14;i++)o.push([WX-6*Math.cos(i/14*TAU_/2),20-Math.sin(i/14*TAU_/2)*9]);return o})();
  const wAt=u=>WO[Math.max(0,Math.min(WO.length-1,Math.round(u*(WO.length-1))))];
  const wHand=k=>{const t=k<18?wAt((k-8)/10):k<20?[WX-8,32]:k<22?[WX+9,32]:k<26?[WX+26,40]:k<29?[WX+Math.cos((k-26)*2)*3,33+Math.sin((k-26)*2)*4]:[WX+28,30];return[t[0]+11,t[1]+4]};
  const ESC=[5,6,6,12,7,7,14,14,5,4,16],E0=ESC.reduce((a,x)=>(a.push(a[a.length-1]+x),a),[0]);
  const WAY=[[0,186,52],[.05,186,64],[.09,172,68],[.2,158,71],[.32,170,50],[.5,180,38],[.62,136,44],[.68,152,26],[.74,120,66],[.8,112,52],[.9,114,26],[.96,126,16]];
  const erAt=(u,k)=>{let i=0;while(i<WAY.length-2&&WAY[i+1][0]<u)i++;const a=WAY[i],z=WAY[i+1],t=Math.max(0,Math.min(1,(u-a[0])/(z[0]-a[0])));return[a[1]+(z[1]-a[1])*t+(k%4<2?-4:4),Math.min(75,a[2]+(z[2]-a[2])*t+(k%4<2?3:-3))]};
  MONSTERS.board=boss4(boardDraw,D0,{
    // an empty board rolls in. The chalk gets up by itself and draws, tail first. When it dots the eye, the eye looks at you
    arrive:[[(k,u)=>({show:0,dx:92*(1-u)**2}),13],[{show:0},4],[q((k,u)=>({drawn:.02+.955*u,auto:1,b:0})),27],[q({drawn:.985,auto:0,chalk:0,b:0}),4],[q({look:[0,0],eyes:'dot',b:0}),4],[q({eyes:'blink'}),2],[q({eyes:'dot'}),3],[q(k=>({jaw:22,hd:[-5,-1],ha:k%4<2?5:-4,eyes:'wide',hand:[100,72],ca:200,jit:.9})),9,2],[q({}),3,2]],
    // it draws itself a crown, and is very pleased with the crown, until the crown remembers that it is only chalk
    idle:[[q((k,u)=>{const t=k%64,d=t>=8&&t<24?(t-8)/16:0,o={sway:Math.round(Math.sin(u*TAU_*3)*2),hd:[Math.sin(u*TAU_*2)*1.2,Math.round(Math.sin(u*TAU_*4)*.8)]};if(t<8)return o;
        if(t<24){const c=[[107,16],[105,5],[110,11],[113,3],[117,10],[122,3],[122,15],[107,16]][Math.min(7,Math.floor(d*8))];return{...o,eyes:'dot',look:[-1,-3],crown:Math.max(.05,d),hand:[c[0]+13+o.hd[0],c[1]+9],ca:216}}
        if(t<46)return{...o,crown:1,eyes:t%14<2?'blink':'smug',ha:4,look:[-2,1],jaw:3};if(t<54)return{...o,crown:0,eyes:'wide',look:[-1,-3],jaw:t<51?9:3};return{...o,eyes:'sad',look:[-2,2],ha:t<61?-4:0}}),64,1]],
    // a deep breath, and then a scribble of red, orange and yellow that goes on until the page is full
    fire:[[q((k,u)=>({hd:[8,-3],ha:9,puff:Math.min(1,u*1.4),eyes:k<6?'shut'==='x'?'x':'blink':'wide',jaw:0,hand:[122,70],teeth:1})),11,6],[q({hd:[-7,3],ha:-7,jaw:27,eyes:'angry',look:[-3,1],hand:[121,72]}),3,1,'in'],[q(k=>({hd:[-7+wob(k,.7),3],ha:-7,jaw:26+wob(k,2),eyes:'angry',look:[-3,1],hand:[121,72],jit:.9})),27],[q({hd:[-2,1],jaw:6,eyes:'blink'}),5,3],[q(k=>({eyes:'smug',jaw:3})),6,2],[q({}),4,3]],
    // one ton? It thinks for a moment, and adds a nought
    weight:[[q({eyes:'dot',look:[-3,-1],hand:[92,40],hd:[2,0]}),8,5],[q(k=>({eyes:k<14?'dot':'smug',look:[-3,-1],hand:wHand(k+8),ca:200,hd:[4,1],jaw:k>13&&k<18?0:4})),14],[q({eyes:'dot',look:[-3,-1],hand:[WX+37,44],ca:200,hd:[3,0],ha:6}),4],[q(k=>({eyes:'angry',look:[-3,-1],hand:wHand(k+26),ca:200,hd:[4,1],jaw:8})),4],[q(k=>({eyes:'smug',look:[-3,-1],hand:[108,56],ca:120,hd:[2,0],jaw:3})),8,3],[q(k=>({eyes:'blink',hd:[0,k%4<2?-3:1],ha:k%4<2?5:-3,jaw:20,hand:[108,62]})),14,2],[q({eyes:'smug',jaw:3}),6,2],[q({}),4,3]],
    hurt:[[HIT,6,1],[k=>({...HIT(k+4),hd:[2,3],ha:-5,jaw:6,gap:.15,jit:1.4}),5,3],[q({}),3,2]],
    // the thing from the tray. It starts at the tail
    escape:[[HIT,ESC[0],1],[k=>({...HIT(k+4),hd:[2,3],ha:-5,jaw:6,gap:.15,jit:1.4}),ESC[1],3],[q((k,u)=>({er:[184+4*u,76-u*40-Math.sin(u*3.14)*8],era:-30*u,erOn:2,eyes:'dot',look:[3,1]})),ESC[2],2],
      [q((k,u)=>({erase:.36*u,er:erAt(.36*u,k),era:k%4<2?20:-20,erOn:2,eyes:'wide',look:[3,1],ha:-4,jaw:10,hd:[k%2,0],hand:[112,60+(k%4<2?3:0)]})),ESC[3]],
      [q((k,u)=>({erase:.36,tail2:Math.min(1,u*1.3),hand:[187-(1-u)*6,60-u*14],ca:150,er:[164,34],era:0,erOn:2,eyes:'dot',look:[3,2],jaw:3})),ESC[4]],[q((k,u)=>({erase:.36+.1*u,tail2:u>.5?0:1,er:[184+(k%4<2?-5:5),56],era:k%4<2?20:-20,erOn:2,eyes:'wide',look:[3,1],jaw:14,ha:-5})),ESC[5]],
      [q((k,u)=>({erase:.46+.5*u,er:erAt(.46+.5*u,k),era:k%4<2?24:-24,erOn:2,eyes:'wide',look:[2,1],jaw:16+wob(k,3),hd:[wob(k,1),0]})),ESC[6]],[q(k=>({erase:.96,er:[150,14],era:0,erOn:2,eyes:k===3||k===4||k===8?'blink':'dot',look:k<3?[2,0]:k<7?[-2,0]:[2,-1],hand:[112,k<8?67:64+(k%4<2?-4:2)],chalk:0})),ESC[7]],
      [q((k,u)=>({erase:u<.5?.975:1,er:[126-k*3,26+(k%2)*8],era:20,erOn:2,eyes:'blink',chalk:0})),ESC[8]],[(k,u)=>({erase:1,smear:1,show:1,er:[118+66*u,24+52*u-Math.sin(u*3.14)*14],era:360*u,erOn:2,chalk:0}),ESC[9]],[(k,u)=>({erase:1,smear:1,chalk:0,dx:130*u**1.8,y:k%5===0?1:0}),ESC[10]],[{off:1,dx:130},2]]
  },{hits:{fire:27,weight:42},shake:{arrive:13,fire:14,weight:42},gone:98});

  // ---- what it draws in the air
  const NUM={1:['..##.','.###.','..##.','..##.','..##.','..##.','.####'],0:['.###.','##.##','##.##','##.##','##.##','##.##','.###.'],t:['..#..','.##..','####.','.##..','.##..','.##.#','..##.']};
  BOSS_FX.board=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F;
    const chalk=(pts,c,w,edge,seed,n=1)=>{const o=new Map(),len=Math.floor((pts.length-1)*n);for(let i=1;i<=len;i++){const a=pts[i-1],b=pts[i],m=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*1.6));for(let t=0;t<=m;t++){const x=a[0]+(b[0]-a[0])*t/m,y=a[1]+(b[1]-a[1])*t/m;for(let u=0;u<w;u++)for(let v=0;v<w;v++)o.set(Math.round(x+u-w/2+.5)*1000+Math.round(y+v-w/2+.5),1)}}
      if(edge)for(const[q]of o){const x=Math.floor(q/1000),y=q-x*1000;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(!o.has(q+i*1000+j))p(x+i,y+j,edge)}for(const[q]of o){const x=Math.floor(q/1000),y=q-x*1000;if(fxRand(x*3+y*41+500,seed)>.1)p(x,y,c)}};
    const dust=(t,x,y,n,seed)=>bits(p,t,x,y,n,DUST,{sp:1.8,up:.4,g:.1,seed,life:16});
    if(mv==='arrive'){for(let i=0;i<4;i++)puff(p,k-i*3,196-i*14+92*(1-i*3/13)**2*.4,GY,6,BC.snow,i);puff(p,k-13,136,GY,10,BC.snow,5);puff(p,k-13,192,GY,8,BC.snow,6);ring(p,k-13,166,GY+2,16,46,BC.snow,.22,8);star(p,k-48,122,27,11,BC.gold);glint(p,k-49,122,27,7,BC.snow);
      const s=k-57;if(s>=0&&s<9)for(let i=0;i<7;i++){const a=2.5+i*.32,r=20+s*3;for(let q=0;q<7;q++)p(92+Math.cos(a)*(r+q),50+Math.sin(a)*(r+q)*.8,q<4?W:'#92d4ff')}dust(s,124,60,12,3)}
    if(mv==='idle'){const q=k%64;if(q>=8&&q<24&&q%4===0)dust(1,114,12,3,q);dust(q-46,115,11,22,5);puff(p,q-46,111,12,6,DUST,3);puff(p,q-47,119,11,5,DUST,4);if(q>=26&&q<32)glint(p,q-26,113,7,4);
      if(q<8||q>56){const t=(q+8)%64,o=[];for(let i=0;i<14*Math.min(1,t/9);i++){const a=i*.62;o.push([92-i*.5+Math.cos(a)*(1.5+i*.16),29-i*1.2-t*.4+Math.sin(a)*(1.2+i*.1)])}if(o.length>2&&t<15)chalk(o,W,1,EDGE,3)}}
    if(mv==='fire'){if(k>=2&&k<11)for(let i=0;i<9;i++){const u=((k-2)/8+i*.31)%1,a=2.2+i*.24,r=52*(1-u)+4;for(let q=0;q<6;q++)p(106+Math.cos(a)*(r+q),44+Math.sin(a)*(r+q)*.8,q<3?W:B)}
      if(k>=13&&k<45){const bo=k>>1,f1=Math.min(1,(k-12)/13),f0=k>38?(k-38)/7:0,A=[95,48],Z=[14,74],c=u=>[A[0]+(Z[0]-A[0])*u,A[1]+(Z[1]-A[1])*u-Math.sin(u*3.14)*6],rnd=(i,s)=>fxRand(i*7+s,40+bo);
        const curl=(r0,r1,t,s,k1)=>{const o=[];for(let i=0;i<=t*14;i++){const u=i/(t*14);if(u<f0||u>f1*k1)continue;const q=c(u),r=(r0+(r1-r0)*Math.min(1,u*1.25))*(.78+rnd(i>>2,s)*.5),a=i/14*TAU_+s;o.push([q[0]+Math.cos(a)*r*.75,q[1]+Math.sin(a)*r])}return o};
        const zig=(w0,w1,n,s,k1)=>{const o=[];for(let i=0;i<=n;i++){const u=i/n;if(u<f0||u>f1*k1)continue;const q=c(u),w=(w0+(w1-w0)*u)*(.6+rnd(i,s)*.7)*(i%2?1:-1);o.push([q[0]+w*.35-2,q[1]+w])}return o};
        const t=[curl(5,21,9,1,1),zig(4,19,20,3,1),curl(3,14,8,5,.96),zig(3,12,22,7,.93),curl(1,7,7,9,.88)];chalk(t[0],'#e8344a',3,'#4a0c24',1);chalk(t[1],R,2,null,2);chalk(t[2],'#ff8a34',3,null,3);chalk(t[3],Y,2,null,4);chalk(t[4],W,2,null,5);
        for(let i=0;i<8;i++){const u=.25+rnd(i,11)*.75;if(u<f1&&u>f0){const q=c(u),d=(rnd(i,12)-.5)*50;p(q[0],q[1]+d,Y);p(q[0]+1,q[1]+d,O);p(q[0],q[1]+d+1,O)}}}
      const s=k-27;star(p,s,HX+2,GY-26,20,['#7a1430','#ff6470','#ffe068','#ffffff']);ring(p,s,HX+2,GY+2,8,44,[Y,O,R,W],.24,8);bits(p,s,HX+2,GY-26,18,[R,O,Y,W],{sp:4,up:1.6,seed:4});const e=k-42;if(e>=0&&e<18){const o=[];for(let i=0;i<26*Math.min(1,e/6);i++){const a=i*.55;o.push([HX-3+Math.cos(a)*(5-i*.12),GY-42-i*.7-e*.5+Math.sin(a)*(3.4-i*.08)])}if(o.length>2&&e<15)chalk(o,'#aebccb',2,EDGE,e>>1)}}
    if(mv==='weight'){const solid=k>=30,fall=k<37?0:Math.min(1,((k-37)/5)**2),dy=fall*50,gone=k-57,sh=k>=30&&k<33?(k%2?1:-1):0;
      if(k>=8&&gone<0){if(!solid)chalk(WO,W,2,EDGE,k>>2,Math.min(1,(k-8)/10));else{const sq=k===42?3:k===43?1:0;for(let y=18;y<=47;y++){const w=y<20?0:13+(y-20)*.24+sq;for(let x=-w-1;x<=w+1;x++){const e=Math.abs(x)>w||y===46||y===47||y===19;if(y<19||y===47)continue;p(WX+x+sh,y+dy+sq,e?'#0c1024':IRON[x<-w+3?3:y<22?3:x>w-5?0:y>41?1:2])}}
            for(let i=0;i<=40;i++){const a=i/40*3.1416;for(let r=5;r<=9;r++)p(WX-Math.cos(a)*r+sh,20-Math.sin(a)*r*1.05+dy+sq,r===5||r===9?'#0c1024':IRON[a<1?3:a<2?2:1])}for(const x of[-12,12])p(WX+x*1.1+sh,42+dy+sq,W)}
        const num=(c,x,t)=>{if(k>=t)NUM[c].forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#'){p(WX+x+i+sh,29+j+dy,solid?'#fff2b0':c==='0'?Y:W)}}))};num('1',-10,18);num('t',6,20);num('0',-2,28)}
      if(k===30||k===31)star(p,k-30,WX,32,19,BC.gold);glint(p,k-32,WX-12,22,6);if(k>=37&&k<42)for(const x of[-22,-14,14,22])for(let q=0;q<14;q++)p(WX+x,8+dy-q+Math.abs(x)*.6,q<5?W:B);if(k>=33&&k<42){const r=4+(k-33)*1.7;for(let a=-r;a<=r;a++)for(let b=-1;b<=1;b++)if(Math.abs(a)<r-Math.abs(b)*3)p(WX+a,GY+2+b,'#6f8fc4')}
      const s=k-42;star(p,s,WX,GY-44,15,BC.gold);for(const x of[-22,22])puff(p,s,WX+x,GY,13,BC.snow,x+30);puff(p,s-1,WX-34,GY,8,BC.snow,3);puff(p,s-1,WX+34,GY,8,BC.snow,4);ring(p,s,WX,GY+2,20,70,BC.snow,.22,9);bits(p,s,WX,GY-6,24,BC.snow,{sp:4.4,up:2.4,seed:8});
      for(let i=0;i<4;i++)puff(p,gone-(i>>1),WX+[-12,11,-6,8][i],GY-[8,10,24,26][i],10,DUST,i);dust(gone,WX,GY-20,34,9)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){puff(p,k,114,30,9,DUST,2);puff(p,k-1,126,44,8,DUST,4);bits(p,k,118,36,22,[P,W,Y,W],{sp:3.4,up:1,seed:2,life:14})}
    if(mv==='escape'){const at=i=>k-E0[i],e=(i,u,n)=>{const t=at(i);if(t>=0&&t<ESC[i])for(let j=0;j<3;j++){const a=t-j*2;if(a>=0){const q=erAt(u(a/ESC[i]),a);dust(j*2+1,q[0],q[1],7,a+n)}}};e(3,u=>.36*u,1);e(6,u=>.46+.5*u,40);const t5=at(5);if(t5>=0&&t5<ESC[5])dust(t5%5,184,54,9,t5>>2);puff(p,at(8)-1,118,27,9,DUST,2);puff(p,at(8)-2,106,60,8,DUST,3);const c=at(9)-3;puff(p,c,168,72,8,DUST,5);puff(p,c,182,72,8,DUST,6);
      for(let i=0;i<5;i++)puff(p,at(10)-2-i*3,140+i*i*4,GY,6,BC.snow,i)}
  };
}
if(typeof module!=='undefined')module.exports={};
