'use strict';
// More small passives: paper cranes, the snowman buddy, the mochi rabbit. Same shape as the ones in js/passives.js.
(()=>{
  const R=fxRand,{ink,inside}=BIG_KIT,clamp=u=>Math.max(0,Math.min(1,u)),ease=u=>1-(1-clamp(u))**3,lerp=(a,b,u)=>a+(b-a)*u,rad=Math.PI/180;
  // a sprite is laid out in a Map first, so the whole shape gets one dark outline (BIG_KIT.ink)
  const put=(m,x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>-3&&x<203&&y>-6&&y<114)m.set((y+8)*512+x+8,c)};
  // a lit ball: light from the upper left, 4 tones. f may recolour a pixel
  const ball=(m,cx,cy,rx,ry,C,f)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const a=(x-cx)/rx,b=(y-cy)/ry;if(a*a+b*b>1.04)continue;const l=-.55*a-.75*b,c=f&&f(x,y,a,b,l);put(m,x,y,c||C[l>.5?3:l>-.15?2:l>-.65?1:0])}};
  const line=(m,x0,y0,x1,y1,c)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0)))||1;for(let i=0;i<=n;i++)put(m,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c)};
  const hop=(x0,y0,x1,y1,h,u)=>[lerp(x0,x1,u),lerp(y0,y1,u)-Math.sin(u*Math.PI)*h];
  const fill=(p,P,x,y,f,o)=>{const m=new Map(),X=P.map(q=>q[0]),Y=P.map(q=>q[1]);for(let j=Math.floor(Math.min(...Y));j<=Math.max(...Y);j++)for(let i=Math.floor(Math.min(...X));i<=Math.max(...X);i++)if(inside(P,i+.01,j+.01))put(m,x+i,y+j,f(i,j));ink(p,m,o)};

  // ======== 1. Paper cranes: the comet becomes a little stack of folding paper. One by one each square folds itself into a
  // crane, climbs, swoops over and dives into the monster, where it bursts back into scraps of paper
  const PAPER=['#9a8cb4','#d8d0ea','#f4f0fa','#ffffff'],RED=['#8a1c2c','#c8323c','#ee5a64','#ff9aa0'],GOLD=['#b5651d','#ffb52e','#ffe27a','#ffffff'],
    PW={W:PAPER,R:RED,o:'#2a1f40'},PG={W:['#8a5414','#d9962a','#ffd25e','#fff0b0'],R:['#7a3410','#c8642a','#f09a40','#ffd27a'],o:'#4a2a10'};
  const TAIL=[[-1.4,-1.2],[-11,-7.6],[-4.2,.3]],BODY=[[-4.2,0],[0,-2.2],[4.2,0],[0,2.6]],NECK=[[1.4,-1.2],[10,-8.4],[4.2,.3]],HEAD=[[8.8,-8],[10.4,-9.2],[13,-5.8]];
  // one crane side on, flying along angle a. w = the wings: 1 up, 0 level (toward us, so short), -1 down, 'tuck' = folded
  // back for a dive. Each wing is two flat facets either side of its fold, with the red side of the paper at the tip
  function crane(p,x,y,a,w,s,C){
    const co=Math.cos(a),si=Math.sin(a),m=new Map(),W=w==='tuck'?[[-3,-1.4],[2.6,-1.4],[-9.5,-4.4]]:w>=0?[[-3,-1.4],[2.6,-1.4],[lerp(.4,-2.2,w),lerp(-4,-12.5,w)]]:[[-3,1],[2.6,1],[lerp(.4,-1.8,-w),lerp(3,9.5,-w)]];
    const tip=W[2],FW=w!=='tuck'&&w>.5?[[-1,-1.8],[3.6,-1.8],[tip[0]+3,tip[1]+1.6]]:null;
    const cr=(u,v)=>(tip[0]+.2)*(v-W[0][1])-(tip[1]-W[0][1])*(u+.2),fs=Math.sign(cr(3,W[0][1]-1)),r=Math.ceil(14*s);
    for(let Y=Math.floor(y)-r;Y<=y+r;Y++)for(let X=Math.floor(x)-r;X<=x+r;X++){const dx=(X-x)/s,dy=(Y-y)/s,u=dx*co+dy*si,v=-dx*si+dy*co;let c=null;
      if(FW&&inside(FW,u,v))c=Math.hypot(u-FW[2][0],v-FW[2][1])<3.4?C.R[1]:C.W[1];
      if(inside(TAIL,u,v))c=u<-8.4?C.R[2]:v<-1.2-(u+1.4)*.66+.9?C.W[3]:C.W[2];
      if(inside(NECK,u,v))c=v<-1.2+(u-1.4)*-.84+.9?C.W[3]:C.W[2];
      if(inside(HEAD,u,v))c=C.R[2];
      if(inside(BODY,u,v))c=v<.2?C.W[2]:C.W[1];
      if(inside(W,u,v)){const f=Math.sign(cr(u,v))===fs;c=Math.hypot(u-tip[0],v-tip[1])<3.4?C.R[f?2:1]:f?C.W[3]:C.W[1]}
      if(c)put(m,X,Y,c)}
    ink(p,m,C.o)}
  // a paper square, flat (a diamond with its fold), and half folded (a triangle with the red side peeking under it)
  const square=(p,x,y,r,C)=>fill(p,[[0,-r],[r,0],[0,r],[-r,0]],x,y,(i,j)=>i+j<0?C.W[3]:i<0?C.W[2]:C.W[1],C.o);
  const folded=(p,x,y,C)=>fill(p,[[-5,1],[5,1],[0,-4]],x,y,(i,j)=>j>0?C.R[2]:i<0?C.W[3]:C.W[2],C.o);
  // scraps of paper: they fly out, then flutter down turning over, white then red
  const SCRAP=[[[0,0,1],[1,0,1],[0,1,0],[1,1,1]],[[0,0,1],[1,0,1],[2,0,0]],[[1,0,1],[0,1,1],[1,1,1],[2,1,0],[1,2,0]]];
  function scraps(p,q,x,y,n,C,seed,G){if(q<0||q>19)return;for(let i=0;i<n;i++){const life=11+R(i,seed)*5;if(q>life||q>life-4&&q%2)continue;
    const a=R(i,seed+1)*6.28,v=1.6+R(i,seed+2)*2.6,e=(1-.76**q)/.24,X=x+Math.cos(a)*v*e*.9+Math.sin(q*.7+i*2)*1.4*clamp(q/5),Y=Math.min(G+2,y+Math.sin(a)*v*e*.7+q*.42+q*q*.014),f=Math.floor(q*.5+i),red=f%2;
    for(const[u,w,l]of SCRAP[f%3])p(X+u,Y+w,red?C.R[l?2:1]:C.W[l?3:1])}}
  const CR0=[72,34]; // where the comet lands: up and in front of the student
  const cranes={len:56,n:t=>[3,5,7][t-1],
    plan(t){const n=cranes.n(t),gap=[4,3,2.2][t-1],o=[...Array(n)].map((_,i)=>({b:Math.round(i*gap),D:17,s:.74+R(i,21)*.12,C:PW}));if(t>2)o.push({b:17,D:19,s:1,C:PG,gold:1});o.forEach(c=>c.h=c.b+3+c.D);return o},
    hits:t=>cranes.plan(t).map(c=>c.h),
    fx(T,k){const P=cranes.plan(T.tier),G=T.ST_G,[ox,oy]=CR0;
      // the stack, one square fewer each time a crane folds out of it
      const left=P.filter(c=>c.b>k);for(let j=Math.min(2,left.length-1);j>=0;j--)square(T.p,ox+j,oy+j*1.5,k<1?2:k<2?3:4,left[j].C);
      P.forEach((c,i)=>{const t=k-c.b,C=c.C,tx=T.mx-8+(c.gold?2:(R(i,22)-.5)*12),ty=G-26+(c.gold?-2:(R(i,23)-.5)*14);if(t<0)return;
        if(t<3){if(t<1)square(T.p,ox,oy-1,4,C);else if(t<2)folded(T.p,ox,oy-2,C);else crane(T.p,ox+1,oy-4,-.3,1,c.s*.85,C)}
        else if(t<3+c.D){const u=(t-3)/c.D,g=u**1.3,low=i%2&&!c.gold,top=low?14+R(i,26)*6:1+R(i,26)*7,
            X1=ox+16+R(i,24)*14,Y1=oy-18-R(i,27)*8-(low?0:6),X2=tx-22-R(i,25)*18,
            B=v=>{const a=1-v;return[a*a*a*ox+3*a*a*v*X1+3*a*v*v*X2+v*v*v*tx,a*a*a*(oy-4)+3*a*a*v*Y1+3*a*v*v*top+v*v*v*ty]};
          const[x,y]=B(g),[x2,y2]=B(Math.min(1,g+.03)),a=Math.max(-.8,Math.min(.6,Math.atan2(y2-y,x2-x))),dive=g>.68;
          // it beats its wings on the climb, tucks them for the dive, and leaves speed lines behind
          if(dive)for(let j=2;j<7;j++){const[sx,sy]=B(g-j*.028);if(j%2===0||j<4)T.p(sx,sy,C.W[j<4?2:1])}
          crane(T.p,x,y,a,dive?'tuck':[1,.4,-1,.4][Math.floor((t-3)/1.5+i*1.3)%4],c.s,C)}
        const q=k-c.h;if(q<0)return;
        T.star(T.p,q,tx,ty,c.gold?14:8,c.gold?GOLD:[RED[0],RED[2],'#ffd8dc','#ffffff'],i*.7);scraps(T.p,q,tx,ty,c.gold?14:6,C,40+i*7,G);
        if(c.gold){T.ring(T.p,q,T.mx-6,G+1,8,46,GOLD,.3,10);T.bits(T.p,q,tx,ty,18,GOLD,{sp:4,up:2.4,seed:9,life:14})}})}};

  // ======== 2. Mochi rabbit: a small white rabbit pops up out of the snow with its mallet and mortar, pounds the mochi,
  // and a round mochi bounces over to the student, who heals. At the top it is a little kagami mochi, orange and all
  const FUR=['#9c93c4','#cfcae8','#f1effa','#ffffff'],EAR=['#c4507a','#ee86a6','#ffb8cc','#ffe0ea'],WOOD=['#4a2618','#7a4426','#a8683a','#d39a5e'],RICE=['#b8a3c6','#e0d3ea','#f6f0fa','#ffffff'],
    SCARF=['#1f5f9e','#3f8fd8','#86c8f5','#d0f0ff'],MIKAN=['#c4560f','#f08019','#ffa636','#ffd27a'],LEAF=['#2f7a50','#54ab68'],SOFT=['#b8467c','#f08fb5','#ffd0e2','#ffffff'];
  const UX=76,RX=97,FURL='#3d3560',RICEL='#6a5a8a';
  // the mallet (kine): a handle from the paws and a fat wooden head across its end. ang in degrees, 0 = pointing right
  function kine(p,px,py,ang){const u=[Math.cos(ang*rad),Math.sin(ang*rad)],v=[-u[1],u[0]],m=new Map();
    for(const o of[0,.7])line(m,px-u[0]*2+v[0]*o,py-u[1]*2+v[1]*o,px+u[0]*12+v[0]*o,py+u[1]*12+v[1]*o,o?WOOD[1]:WOOD[2]);
    const hx=px+u[0]*15,hy=py+u[1]*15;for(let a=-3.5;a<=3.5;a+=.5)for(let b=-2.5;b<=2.5;b+=.5){const X=hx+v[0]*a+u[0]*b,Y=hy+v[1]*a+u[1]*b,l=-(X-hx)*.5-(Y-hy)*.7;put(m,X,Y,Math.abs(a)>2.9?WOOD[l>0?2:1]:WOOD[l>1.2?3:l>-.8?2:1])}
    ink(p,m,'#2e160e')}
  // the mortar (usu), with mochi heaped in it. flat = pressed down by the mallet, out = the heap has left
  function usu(p,x,g,flat,out){const m=new Map();
    for(let j=0;j<9;j++){const hw=j<2?7:j<7?6-(j-2)*.2:6.6;for(let i=-Math.floor(hw);i<=hw;i++){const u=(i+hw)/(2*hw);put(m,x+i,g-8+j,j===0&&Math.abs(i)<5?'#2e160e':j===0?WOOD[3]:j===2||j===7?WOOD[0]:WOOD[u<.2?3:u<.55?2:u<.85?1:0])}}
    ink(p,m,'#2e160e');if(out)return;
    const h=new Map();ball(h,x,g-9,4.6+flat*1.6,2.6-flat*1.3,RICE);for(const[q]of h)if(Math.floor(q/512)-8>g-8)h.delete(q);ink(p,h,RICEL)}
  // the rabbit, facing left toward the mortar: x = its middle, g = its feet. sq > 0 squashes, < 0 stretches
  function bunny(p,x,g,o){const{sq=0,ang=-130,eye='on',up=0}=o;g-=up;const hx=x-3,hy=g-14+sq*1.8,px=x-5,py=g-11+sq,one=f=>{const m=new Map();f(m);ink(p,m,FURL)};
    kine(p,px,py,ang);
    // long ears, each with its own outline so they read against the head. They flop back when it squashes
    const ear=(m,bx,by,t,l)=>{const a=-Math.PI/2+t+sq*.14,ca=Math.cos(a),sa=Math.sin(a);for(let j=Math.floor(by-l-3);j<=by+3;j++)for(let i=Math.floor(bx-l-3);i<=bx+l+3;i++){const al=(i-bx)*ca+(j-by)*sa-l/2,pe=-(i-bx)*sa+(j-by)*ca;if((al/(l/2))**2+(pe/2.2)**2>1)continue;
      put(m,i,j,pe>-.6&&pe<1.2&&al>-l*.32&&al<l*.3?EAR[2]:pe<-.8?FUR[3]:FUR[2])}};
    one(m=>ear(m,hx+3,hy-2.5,.5,8.5));
    one(m=>{ball(m,x+7,g-6,2.2,2.2,FUR);ball(m,x,g-6+sq*.7,7+sq*.9,6-sq*.9,FUR);for(const d of[4,-4])ball(m,x+d,g-1.2,3.2,1.6,FUR)});
    one(m=>ball(m,hx,hy,5.6,4.8,FUR));one(m=>ear(m,hx+.5,hy-3.5,.24,9));
    // a short blue scarf, its end flying out behind
    for(let i=-5;i<=5;i++)p(hx+3+i,hy+5,i<-2?SCARF[3]:SCARF[2]);for(let i=-4;i<=4;i++)p(hx+3+i,hy+6,SCARF[1]);for(const[a,b,c]of[[9,5,0],[10,6,0],[10,7,1],[11,7,0],[9,6,1]])p(hx+a,hy+b,SCARF[c]);
    // the face: eyes (on, shut with effort, happy), a pink nose and cheek
    const ex=hx-2.5,ey=hy-.5,K='#1a1430';
    if(eye==='on'){p(ex,ey,'#ffffff');p(ex,ey+1,K);p(ex+1,ey,K);p(ex+1,ey+1,K)}
    else if(eye==='shut'){p(ex-1,ey,K);p(ex,ey+1,K);p(ex+1,ey+1,K);p(ex+2,ey,K)}
    else{p(ex-1,ey+1,K);p(ex,ey,K);p(ex+1,ey,K);p(ex+2,ey+1,K)}
    p(hx-5.6,hy+1,EAR[1]);p(ex-1,hy+2.5,EAR[2]);p(ex,hy+2.5,EAR[2]);
    // paws on the handle
    one(m=>{ball(m,px,py,1.9,1.7,FUR);ball(m,px+2.4,py+1.3,1.7,1.5,FUR)})}
  // a mochi: a soft white blob, and the heart it heals with: white and soft, a pink rim, a blush
  const mochiBlob=(p,x,y,rx,ry)=>{const m=new Map();ball(m,x,y,rx,ry,RICE);ink(p,m,RICEL)};
  function kagami(p,x,g,s,lag){const m=new Map(),a=new Map(),o=new Map();ball(m,x,g-3.2*s,5.6*s,3.4*s,RICE);ink(p,m,RICEL);ball(a,x+lag,g-7.6*s,4*s,2.6*s,RICE);ink(p,a,RICEL);
    ball(o,x+lag*1.5,g-11*s,2.2,2,MIKAN);ink(p,o,'#6a2a08');p(x+lag*1.5,g-13.4*s,LEAF[0]);p(x+lag*1.5+1,g-13.6*s,LEAF[1]);p(x+lag*1.5+2,g-14*s,LEAF[1])}
  function heart(p,cx,cy,rx,ry){const m=new Map();for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.2;y++)for(let x=Math.floor(cx-rx*1.3);x<=cx+rx*1.3;x++){const X=(x-cx)/rx,Y=-(y-cy)/ry+.15,q=X*X+Y*Y-1;if(q*q*q-X*X*Y*Y*Y>0)continue;const l=-.5*X+.7*Y;put(m,x,y,l>.45?'#ffffff':l>-.35?'#fff0f6':'#ffc6da')}
    ink(p,m,'#b8467c');p(cx+rx*.45,cy+ry*.1,'#ff9fbf');p(cx+rx*.45+1,cy+ry*.1,'#ff9fbf');p(cx-rx*.5,cy-ry*.55,'#ffffff')}
  const POUND=[{ang:-105,sq:-.6},{ang:-62,sq:-1.3,eye:'shut'},{ang:-48,sq:-1.4,eye:'shut'},{ang:-50,sq:-1.3,eye:'shut'},{ang:-150,sq:-.2,eye:'shut',smear:1},{ang:199,sq:1.5,flat:1,eye:'shut'},{ang:198,sq:.9,flat:.6},{ang:-150,sq:-.4,flat:-.4}];
  const mochi={len:66,np:t=>[2,3,3][t-1],E:t=>6+mochi.np(t)*8,Q:t=>t>2?4:0,hits:t=>[mochi.E(t)+mochi.Q(t)+10+(t>2?4:0)], // the heal lands as the mochi pops
    fx(T,k){const t=T.tier,G=T.ST_G,E=mochi.E(t),Q=mochi.Q(t),H=E+Q+10,gone=E+Q+9,hx=T.HERO_AT+34,r=[3.6,4.4,5][t-1];
      T.puff(T.p,k,UX+8,G+1,10);T.bits(T.p,k,UX+8,G-2,12,FX_C.snow,{sp:2.4,up:2,seed:3,life:9}); // the comet hits the snow
      // the rabbit's moves: up out of the snow, the pounds, then a happy hop while the mochi goes
      let o={ang:-130},flat=0,heap=1;const dip=k<4?[12,5,1,0][k]:k>=gone?[3,8,15,24][k-gone]:0;
      if(k<4)o={ang:-130,sq:[-1,-1.2,.8,0][k]};
      for(let j=0;j<mochi.np(t);j++){const q=k-6-j*8;if(q>=0&&q<8){o=POUND[q];flat=o.flat||0}}
      if(k>=E){heap=0;const q=k-E-Q;o={ang:-140,eye:q>0?'happy':'on',up:q>=2&&q<7?[2,4,4,2,0][q-2]:0,sq:q===1||q===7?1:q>=3&&q<5?-.8:0}}
      if(k<gone+4){const clip=(x,y,c)=>{if(y<=G+2)T.p(x,y,c)};usu(clip,UX,G+dip,flat,!heap);bunny(clip,RX,G+dip,o)}
      if(o.smear)for(let a=-55;a>=-145;a-=5)for(const d of[14,15.5])T.p(RX-5+Math.cos(a*rad)*d,G-11+Math.sin(a*rad)*d,a<-100?RICE[2]:RICE[1]);
      // each pound: a splat of mochi, and the snow jumps
      for(let j=0;j<mochi.np(t);j++){const q=k-11-j*8;T.star(T.p,q,UX,G-11,6+j,RICE,j*.6);T.bits(T.p,q,UX,G-11,8,RICE,{sp:2,up:2,seed:20+j,life:8});T.puff(T.p,q,UX-8,G+1,4,FX_C.snow,j)}
      T.puff(T.p,k-gone,RX,G+1,8,FX_C.snow,5);T.puff(T.p,k-gone-1,UX,G+1,7,FX_C.snow,6); // and back down into the snow
      // the mochi leaves the mortar (at the top, it is stacked into kagami mochi first), bounces once on the snow, then home
      const s=k-E-Q,bx=t<3?58:70;
      if(k>=E&&k<H){
        if(t>2&&k<E+Q){const q=k-E;mochiBlob(T.p,UX,G-12,5.4,3.6);if(q>=1){const[x,y]=hop(UX,G-12,UX,G-17,4,clamp(q/1.5));mochiBlob(T.p,x,y,3.8,2.6)}
          if(q>=2){const[x,y]=hop(RX-6,G-20,UX,G-21,6,clamp((q-2)/1.5)),mm=new Map();ball(mm,x,y,2.2,2,MIKAN);ink(T.p,mm,'#6a2a08');if(q<3)T.glint(T.p,q-2,x,y-3,3,GOLD)}}
        else if(t<3){let x,y,sx=1,sy=1;
          if(s<1){x=UX;y=G-12;sx=.8;sy=1.3}else if(s<5)[x,y]=hop(UX,G-12,bx,G-r,10,(s-.5)/4.5);else if(s<6){x=bx;y=G-r*.6+1;sx=1.4;sy=.6}else[x,y]=hop(bx,G-r,hx+8,G-18,9,(s-5.4)/4.6);
          mochiBlob(T.p,x,y,r*sx,r*sy)}
        else{let x,y,lag=s>=1&&s<5||s>=6?-1:0;if(s<1){x=UX;y=G-9}else if(s<5)[x,y]=hop(UX,G-9,bx,G+1,11,(s-.5)/4.5);else if(s<6){x=bx;y=G+1}else[x,y]=hop(bx,G+1,hx+22,G+1,8,(s-5.5)/4.5);
          kagami(T.p,x,y,s<1||s===5?.85:1,lag)}
        if(s===5)T.puff(T.p,0,bx,G+1,5,FX_C.snow,4)}
      // the heal: the mochi lands softly (at the top the kagami mochi sits and shines first), then pops into soft light
      const u=k-H,cx=t<3?hx+8:hx+22,cy=t<3?G-18:G-6,pop=t<3?0:4;
      if(u>=0){
        if(t<3&&u<2)mochiBlob(T.p,cx-1,cy,r*.75,r*1.25);
        if(t>2&&u<pop){kagami(T.p,cx,G+(u<1?0:0),u<1?.85:1,0);T.glint(T.p,u,cx,G-15,4,GOLD)}
        T.puff(T.p,u-(t<3?1:pop),cx,cy+4,t<3?5:8,RICE,7);T.star(T.p,u-(t<3?1:pop),cx,cy,t<3?9:12,SOFT,.3);
        for(const d of t>1?[1,7]:[1])T.ring(T.p,u-d-pop,hx,G+1,6,32,SOFT,.3,10);
        // little mochi motes and pink sparks rise round the student
        for(let i=0;i<10+t*4;i++){const b=u-2-pop-R(i,61)*5;if(b<0||b>11||b>8&&b%2)continue;const X=hx-15+R(i,62)*30+Math.sin(b*.5+i)*1.5,Y=G-2-b*(2.4+R(i,63)*1.4);
          if(i%3){T.p(X,Y,RICE[3]);T.p(X+1,Y,RICE[2]);T.p(X,Y+1,RICE[1]);T.p(X+1,Y+1,RICE[1])}else T.p(X,Y,SOFT[1])}
        // and the heart over the head: in with a squash, then it floats, then it flickers away
        const v=u-3-pop;if(v>=0&&v<15&&!(v>10&&v%2)){const[a,b]=v<1?[10,5]:v<2?[6.5,8.5]:[8,7];heart(T.p,hx,G-64-Math.min(3,Math.floor(v/3)),a,b)}}}};

  // ======== 3. Snowman buddy: the comet throws up snow, a bucket and two twigs. Three snowballs roll and stack, the
  // bucket hops on, the twigs fly to its sides, and it throws: a big snowball (at the top, three). Then it melts away
  const SNO=['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],SNOL='#4a5f96',BKT=['#1f3f7a','#2f68b8','#5a9ae0','#a8d4ff'],TW=['#4a2618','#8a5a36'],COAL='#1a1430',SX=86;
  const THROW={1:[[31,5]],2:[[27,3],[36,5]],3:[[31,5],[36,5],[41,5]]},FLY=s=>s<4?5:6;
  const sball=(p,x,y,r,sy=1,roll)=>{const m=new Map();ball(m,x,y,r,r*sy,SNO);ink(p,m,SNOL);if(roll!=null&&r>2.5)for(let j=0;j<3;j++){const a=roll+j*2.1;if(Math.sin(a)>-.2)p(x+Math.cos(a)*r*.55,y-Math.sin(a)*r*.5*sy,SNO[1])}};
  const scarf=(p,x,y,k)=>{for(let i=-4;i<=4;i++){p(x+i,y,i<-1?SCARF[3]:SCARF[2]);p(x+i,y+1,i<2?SCARF[1]:SCARF[0])}const f=Math.floor(k/3)%2;for(const[a,b,c]of[[-4,2,1],[-5,3,1],[-5,4,0],[-6+f,5,1]])p(x+a,y+b,SCARF[c])};
  // the bucket, worn upside down. tilt in degrees around the middle of its rim
  function bucket(p,x,y,tilt){const c=Math.cos(tilt*rad),s=Math.sin(tilt*rad),m=new Map();for(let j=-8;j<=3;j++)for(let i=-8;i<=8;i++){const u=i*c+j*s,v=-i*s+j*c;if(v<-5.5||v>.5)continue;const hw=3+(v+5.5)/6*1.3;if(Math.abs(u)>hw+.5)continue;
      put(m,x+i,y+j,v>-.6?BKT[3]:v<-4.6?BKT[2]:u<-hw*.35?BKT[3]:u<hw*.3?BKT[2]:u<hw*.75?BKT[1]:BKT[0])}ink(p,m,'#0f1f3f')}
  // a twig arm: a stick with two little twigs at its end
  const twig=(p,x,y,a,l=9)=>{const u=[Math.cos(a*rad),Math.sin(a*rad)],e=[x+u[0]*l,y+u[1]*l];for(let i=0;i<=l;i++)p(x+u[0]*i,y+u[1]*i,TW[1]);for(let i=1;i<=l;i+=2)p(x+u[0]*i,y+u[1]*i+1,TW[0]);
    for(const d of[-50,40]){const b=[Math.cos((a+d)*rad),Math.sin((a+d)*rad)];for(let i=1;i<=3;i++)p(e[0]-u[0]*2+b[0]*i,e[1]-u[1]*2+b[1]*i,TW[1])}return e};
  // snow that bursts when a ball lands: chunks fly out, fall, and lie a moment before they go
  function chunks(p,q,x,y,n,seed,G){if(q<0||q>18)return;for(let i=0;i<n;i++){const a=-2.8+R(i,seed)*2.6+(i%2?0:3.14*R(i,seed+3)*.3),v=2+R(i,seed+1)*2.6,X=x+Math.cos(a)*v*q*.8,Y=Math.min(G+1,y+Math.sin(a)*v*q*.6+q*q*.32);if(q>12&&(q+i)%2||q>15)continue;
    const z=1+(i%3===0?1:0);for(let b=0;b<=z;b++)for(let c=0;c<=z;c++)p(X+c,Y+b,b+c===0?SNO[3]:b===z?SNO[0]:SNO[2])}}
  const snowman={len:68,hits:t=>THROW[t].map(([r,s])=>r+FLY(s)),
    fx(T,k){const t=T.tier,G=T.ST_G,TH=THROW[t],last=TH[TH.length-1][0],M0=last+8,ox=78;
      T.puff(T.p,k,ox,G+1,10);T.bits(T.p,k,ox,G-3,14,FX_C.snow,{sp:2.6,up:2.4,seed:4,life:10}); // where the comet lands
      const melt=k<M0?-1:Math.floor((k-M0)/2);if(melt>8)return;
      // the throw going on now: lean, the throwing arm (the back one) and the ball in its twig hand
      let lean=0,armL=200,armR=-20,held=null;
      if(k>=21&&k<25){armL=226;armR=-48}
      TH.forEach(([rel,size],j)=>{const g0=j===0?rel-8:rel-5,q=k-rel;if(k<g0||q>2)return;
        if(q<=-4){armL=160;armR=-30;held=size*clamp((k-g0+1)/(-3-g0+rel))}else if(q<0){armL=218;armR=-58;lean=-2;held=size}else if(q===0){armL=-38;armR=10;lean=2}else{armL=18;armR=-15;lean=q===1?2:1}});
      if(melt<0){
        // three balls: tossed out of the comet's snow, rolled up bigger, then hopped up one on top of another
        const bot=k<9?[lerp(70,SX,ease(k/9)),lerp(2,7,clamp(k/9))]:[SX,7];
        let mid,hd,msq=1,bsq=k===13?.86:1,hsq=1;
        if(k<4)mid=[...hop(ox,G-4,104,G-1,8,k/4),1.5];else if(k<10)mid=[lerp(104,SX+2,ease((k-4)/6)),G+1-lerp(1.5,5,(k-4)/6),lerp(1.5,5,(k-4)/6)];else if(k<13)mid=[...hop(SX+2,G-4,SX,G-16,9,(k-10+.5)/3),5];else mid=[SX,G-16+(k===13?1:0),5];
        if(k===13)msq=.8;
        if(k<4)hd=[...hop(ox,G-4,62,G-1,7,k/4),1.5];else if(k<14)hd=[lerp(62,SX-2,ease((k-4)/10)),G+1-lerp(1.5,4,(k-4)/10),lerp(1.5,4,(k-4)/10)];else if(k<17)hd=[...hop(SX-2,G-3,SX,G-23,10,(k-14+.5)/3),4];else hd=[SX,G-23+(k===17?1:0),4];
        if(k===17)hsq=.8;
        sball(T.p,bot[0],G+1-7*(k<9?bot[1]/7:1)*bsq+(k<9?0:0),bot[1],bsq,k<9?-bot[0]/bot[1]:null);
        if(k>=4&&k<10)sball(T.p,mid[0],mid[1],mid[2],1,mid[0]/mid[2]);else sball(T.p,mid[0]+(k>=13?lean*.5:0),mid[1],mid[2],msq);
        // the twig arms: flung out with the bucket, then they fly up to its sides
        const sh=[[SX-4+lean*.5,G-17],[SX+4+lean*.5,G-17]];
        const twA=(i,a)=>{const lie=[[66,G+1,0],[97,G+1,175]][i];if(k<5){const[x,y]=hop(ox,G-4,lie[0],lie[1],9,k/5);twig(T.p,x,y,lie[2]+k*70,7)}else if(k<19)twig(T.p,lie[0],lie[1],lie[2],7);else if(k<21){const u=(k-18)/3;twig(T.p,lerp(lie[0],sh[i][0],u),lerp(lie[1],sh[i][1],u),lerp(lie[2],a,u),lerp(7,9,u))}else return twig(T.p,sh[i][0],sh[i][1],a)};
        twA(1,armR);
        if(k>=4&&k<14)sball(T.p,hd[0],hd[1],hd[2],1,-hd[0]/hd[2]);else sball(T.p,hd[0]+(k>=17?lean:0),hd[1],hd[2],hsq);
        // the face, once the head is on: shut, then it opens its eyes
        if(k>=17){const x=SX+lean,y=G-23+(k===17?1:0);if(k<21){T.p(x-1,y-1,COAL);T.p(x+2,y-1,COAL)}else{T.p(x-1,y-1,COAL);T.p(x-1,y-2,COAL);T.p(x+2,y-1,COAL);T.p(x+2,y-2,COAL)}
          T.p(x,y+2,COAL);T.p(x+1,y+2.4,COAL);T.p(x+2,y+2,COAL);T.p(x-2,y+1,'#ff9fbf');T.p(x+4,y+1,'#ff9fbf')}
        // a blue scarf like the bucket: friends wear blue, the monsters red
        if(k>=17)scarf(T.p,SX+lean*.7,G-20+(k===17?1:0),k)
        // the bucket: flung out, then it hops up onto the head with a clank
        if(k<5){const[x,y]=hop(ox,G-4,102,G,10,k/5);bucket(T.p,x,y,k*80)}else if(k<15)bucket(T.p,102,G,0);
        else if(k<19){const[x,y]=hop(102,G,SX,G-27,10,(k-15+.5)/4);bucket(T.p,x,y,-(k-15)*10)}else bucket(T.p,SX+lean*1.2,G-27+(k===19?1:0),k===19?-14:k===20?8:k===21?-3:0);
        T.glint(T.p,k-19,SX+5,G-31,4,FX_C.ice);
        const hand=twA(0,armL);if(held&&hand){const m=new Map();ball(m,hand[0],hand[1]-1,held,held,SNO);ink(T.p,m,SNOL)}
        // snow gathers into its twig hand while it makes the ball
        TH.forEach(([rel],j)=>{const g0=j===0?rel-8:rel-5;for(let i=0;i<6;i++){const q=k-g0-i*.6;if(q<0||q>3||k>rel-4)continue;const u=q/3,sx=SX-20+R(i,70+j)*14;T.p(lerp(sx,SX-13,u),lerp(G+1,G-26,u)-Math.sin(u*3)*4,SNO[u<.5?2:3])}});
        // the swing: a short white smear where the arm went
        TH.forEach(([rel])=>{if(k===rel)for(let a=222;a<=322;a+=6){const q=a*rad;T.p(SX-4+Math.cos(q)*9,G-17+Math.sin(q)*9,a<280?SNO[1]:SNO[3])}});
      }else{
        // melting, in steps: the head sinks, the bucket slides off, the balls slump into a mound, then a puddle that dries up
        const S=[[1,1,1,0,0],[.92,.9,.96,1,12],[.8,.8,.9,3,26],[.6,.66,.82,6,90],[.42,.5,.7,0,90],[.3,.4,.56,0,90],[0,0,.36,0,90],[0,0,0,0,90],[0,0,0,0,90]][melt];
        const[hs,ms,bs,drop,tilt]=S,by=G+1-7*bs;
        if(melt<7&&bs>0){const m=new Map();ball(m,SX,G+1-7*bs*.95,7+(1-bs)*6,7*bs,SNO);ink(T.p,m,SNOL)}
        if(ms>0)sball(T.p,SX,by-7*bs-5*ms+2,5+(1-ms)*2,ms);
        if(hs>0)sball(T.p,SX,by-14*bs*.9-8*ms*.9+drop+3,4,hs);
        if(melt>=6&&melt<8&&!(melt===7&&k%2)){for(let i=-11+melt;i<=11-melt;i++)T.p(SX+i,G+1,i<-3?'#eaf4ff':'#a6c8f0');for(let i=-8+melt;i<=8-melt;i++)T.p(SX+i,G+2,'#7fa6e0')}
        // what was on it lies where it fell
        const fx=SX,fy=melt<3?by-14*bs-8*ms+drop+5:G-1;if(melt<8&&!(melt===7&&k%2)){if(melt<5){T.p(fx-1,fy-1,COAL);T.p(fx+2,fy-1,COAL)}else{T.p(fx-3,G,COAL);T.p(fx+2,G+1,COAL)}if(melt<3)scarf(T.p,SX,fy+3,k);else for(let i=-4;i<=4;i++){T.p(SX-2+i,G,SCARF[i<0?2:1]);if(i>1)T.p(SX-2+i,G+1,SCARF[0])}
          twig(T.p,SX-5,melt<2?G-15:G,melt<2?150+melt*20:185,8);twig(T.p,SX+5,melt<2?G-15:G+1,melt<2?30-melt*20:-5,8);
          if(melt<3)bucket(T.p,SX+melt*2,by-14*bs-8*ms*.9+drop-2,tilt);else bucket(T.p,SX+11,G-3,90)}
        for(let i=0;i<4;i++){const q=(k-M0+i*3)%6;if(melt<5)T.p(SX-6+i*4,G-10+q*2,'#57a0e0')}}
      // the balls fly in an arc and land hard: a star, a ring on the snow, chunks of snow everywhere
      TH.forEach(([rel,size],j)=>{const F=FLY(size),q=k-rel,tx=T.mx-10+[0,-4,3][j],ty=G-24+[0,4,-3][j];
        if(q>=0&&q<F){const u=(q+.5)/F,[x,y]=hop(SX+3,G-25,tx,ty,size>4?16:11,u);for(let i=1;i<6;i++){const[a,b]=hop(SX+3,G-25,tx,ty,size>4?16:11,Math.max(0,u-i*.045));if(i%2)T.p(a,b,SNO[i<3?2:1])}sball(T.p,x,y,size,1,u*9)}
        const h=k-rel-F,big=size>4;T.star(T.p,h,tx,ty,big?16:10,FX_C.snow,j*.8);T.bits(T.p,h,tx,ty,big?26:12,FX_C.snow,{sp:big?5:3.4,up:3,life:15,seed:30+j*5});chunks(T.p,h,tx,ty,big?9:4,50+j*7,G);
        if(big){T.ring(T.p,h,tx+4,G+2,8,52,FX_C.snow,.24,10);for(const s of[-1,1])for(let i=0;i<3;i++)T.puff(T.p,h-1-i,tx+4+s*(14+i*11),G+1,7-i*1.5,FX_C.snow,i+s*4+j);
          if(h>=0&&h<3)for(let i=0;i<7;i++){const a=-2.6+i*.45+R(i,j+80)*.2,r0=10+h*6,l=6-h*1.6;for(let d=0;d<l;d++)T.p(tx+Math.cos(a)*(r0+d),ty+Math.sin(a)*(r0+d)*.8,d<l/2?'#ffffff':SNO[2])}}})}};

  // ---- register them, and give each the raised sword and the comet (see passiveCause in js/passives.js)
  const P=(o,r)=>Object.assign(o,r),c=(a,b)=>l=>a+b*Math.min(l,10);
  Object.assign(PASSIVES,{
    cranes:P(cranes,{thumb:[18,96,0],name:['Paper cranes','折り鶴'],kind:'damage',price:500,grow:1.5,chance:c(.035,.003),power:l=>1.4+.2*l}),
    mochi:P(mochi,{thumb:[8,62,52],name:['Mochi rabbit','もちつきウサギ'],kind:'heal',price:600,grow:1.5,chance:c(.03,.003),power:l=>.1+.012*Math.min(l,20)}),
    snowman:P(snowman,{thumb:[33,64,46],name:['Snowman buddy','雪だるま'],kind:'damage',price:1100,grow:1.5,chance:c(.025,.003),power:l=>2+.3*l}),
  });
  passiveCause(PASSIVES.cranes,{c:['#8a1c2c','#ee5a64','#ffd8dc','#ffffff'],d:6,to:()=>CR0});
  passiveCause(PASSIVES.mochi,{c:['#b8467c','#f5a0c0','#fde8f0','#ffffff'],d:6,to:T=>[UX+8,T.ST_G-2]});
  passiveCause(PASSIVES.snowman,{c:['#2f68b8','#8fc4f0','#e6f4ff','#ffffff'],d:6,to:T=>[78,T.ST_G-2]});
})();
