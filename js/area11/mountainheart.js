'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The heart of the mountain. Every mountain has one, and it is warm. This one is very old, and it has put on some of its mountain to come and
// see you: a crown with snow on it, two shoulders, two hands. Nothing holds them but the beating. On one hand it carries the only tree it ever grew.
// arrive:  an ember falls in the snow. It beats. With every beat stones come up out of the ground and stay with it.
// idle:    boom-boom, and all the stones move out and come back, the near ones first. It looks to see how its tree is.
// fist:    one hand goes up out of the picture. A pebble falls on your head. That was not it.
// dark:    the mountain closes. It gets dark. The heart beats slower... and slower... and then it is morning.
// hurt:    the stones forget for a moment where they belong.
// escape:  it is so sleepy. It melts itself a bed and sinks. The hand with the tree comes last: it plants it, and pats it, and goes to sleep too.
{
  const C={st:['#1c2238','#3e4c6a','#71869e','#cfe4ee'],glow:['#8c2418','#e0501c','#ff9c34','#ffe07c'],heat:['#8e1e18','#d8401a','#ff7c22','#ffac34','#ffd655','#fff2ac'],snow:['#8fa9d6','#c4d8f3','#eef6ff','#ffffff'],pine:['#123c3c','#1e6650','#3c9c62','#8cd884'],bark:['#4a2420','#7e4228','#b87440','#e0a868'],cry:['#1b5f9e','#36b4e2','#94f2f6','#ffffff'],ink:'#30081c'};
  const FIRE=['#b03020','#ff7a24','#ffd050','#ffffff'],cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},bk=u=>{u=cl(u)-1;return 1+2.4*u*u*u+1.4*u*u},D4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dz=(x,y)=>(D4[(Math.round(y)&3)*4+(Math.round(x)&3)]+.5)/16;
  const mark=new Uint32Array(48000),cols=[];let gen=1;
  const quick=S=>{const{g,W,H}=S;S.part=(px,sep)=>{gen+=2;const L=[];for(const[x,y,c]of px){const X=Math.round(x),Y=Math.round(y);if(X>0&&Y>0&&X<W-1&&Y<H-1&&c){const k=Y*W+X;if(mark[k]!==gen){mark[k]=gen;L.push(k)}cols[k]=c}}
    if(sep)for(const k of L)for(const d of[-1,1,W,-W]){const n=k+d;if(mark[n]>=gen)continue;mark[n]=gen+1;const y=n/W|0,x=n%W;if(g[y][x])g[y][x]=pxEdge(g[y][x])}
    for(const k of L)g[k/W|0][k%W]=cols[k];return S};return S};
  const put=(S,B,a,x,y,sep=1,R=38)=>{const r=-rad(a),c=Math.cos(r),s=Math.sin(r),o=[];x=Math.round(x);y=Math.round(y);if(y>150||y<-45)return;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const q=B.g[Math.round(40+i*s+j*c)],v=q&&q[Math.round(40+i*c-j*s)];if(v)o.push([x+i,y+j,v])}S.part(o,sep)};
  // one stone: flat faces that meet at a point, a cold light from the upper left, and the light of the heart on the side that looks at it
  const stone=(T,pts,{at=[0,0],to=null,cap=null,seed=1,ramp=C.st}={})=>{const n=pts.length,E=pts.map((a,i)=>{const b=pts[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return{a,b,nx:dy/l,ny:-dx/l}}),sg=pts.reduce((s,a,i)=>{const b=pts[(i+1)%n];return s+a[0]*b[1]-b[0]*a[1]},0)>0?1:-1;
    pxPoly(T,pts.map(([x,y])=>[x+40,y+40]),(X,Y)=>{const x=X+.5-40,y=Y+.5-40;let f=0,best=-9;const an=Math.atan2(y-at[1],x-at[0]);let rim=9,hot=9;
      E.forEach((e,i)=>{const nx=e.nx*sg,ny=e.ny*sg,d=(e.a[0]-x)*nx+(e.a[1]-y)*ny,D=(e.a[0]-at[0])*nx+(e.a[1]-at[1])*ny,q=1-d/(D||1);if(q>best){best=q;f=i}const ex=e.b[0]-e.a[0],ey=e.b[1]-e.a[1],t=cl(((x-e.a[0])*ex+(y-e.a[1])*ey)/(ex*ex+ey*ey)),ds=Math.hypot(x-e.a[0]-ex*t,y-e.a[1]-ey*t);if(-.5*nx-.86*ny>.25)rim=Math.min(rim,ds);if(to&&nx*to[0]+ny*to[1]>.35)hot=Math.min(hot,ds)});
      const e=E[f],nx=e.nx*sg,ny=e.ny*sg,l=-.5*nx-.86*ny+(fxRand(f,seed)-.5)*.5;let k=l>.62?3:l>.02?2:l>-.6?1:0;if(best<.24)k=2;
      if(cap&&cap(x,y,k))return C.snow[k>1?3:k>0?2:1];if(to&&hot<1.25)return C.glow[3];if(to&&hot<4&&hot<1.6+dz(X,Y)*3)return C.glow[hot<2.5?2:1];if(rim<1.2)return ramp[3];if(k===3)k=dz(X,Y)>.4?2:3;return ramp[k]},1)};
  const crack=(T,L,g)=>{const o=[];for(const l of L)for(let i=0;i<l.length-1;i++){const[a,b]=[l[i],l[i+1]],n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]));for(let j=0;j<=n;j++){const x=40+mix(a[0],b[0],j/n),y=40+mix(a[1],b[1],j/n);o.push([x,y,g>2?'#fff2ac':g>1?C.glow[2]:g>0?C.glow[1]:'#141828']);if(g>1)o.push([x+1,y,g>2?C.glow[3]:C.glow[1]])}}T.part(o,0)};
  const gemAt=(T,l)=>{for(const[x,y,n,w,a]of l)T.shard(40+x,40+y,n,w,a,C.cry,1)};
  const PINE=(T,x,y,b)=>{const o=[],lean=j=>b*Math.pow(j/25,1.6)*7;for(let j=0;j<5;j++)for(let i=-1;i<=1;i++)o.push([x+i,y-j,C.bark[i<0?2:1]]);T.part(o,1);for(const[h,w,t]of[[3,9.5,9],[9,7.6,9],[15,5.4,10]]){const q=[];for(let j=0;j<t;j++){const W=w*(1-j/t)+.6,c=x+lean(h+j);for(let i=-Math.ceil(W);i<=W;i++){if(Math.abs(i)>W)continue;const low=j<1.6&&Math.round(i+20)%3===0;if(low)continue;const d=i/W;q.push([c+i,y-h-j,d<-.1&&j>1&&(j>t*.55||d<-.55)?C.snow[d<-.6?3:2]:C.pine[d<-.3?3:d<.25?2:d<.7?1:0]])}}T.part(q,1)}};
  const keep=new Map(),kept=(k,f)=>{if(keep.has(k))return keep.get(k);if(keep.size>120)keep.clear();const T=quick(pxSheet(80,80));f(T);keep.set(k,T);return T};
  const N=9,REST=[[146,23],[119,39],[175,40],[146,74],[108,66],[177,77],[133,84],[158,88],[146,92]],CORE=[146,50];
  const TO=REST.map(([x,y])=>{const d=Math.hypot(CORE[0]-x,CORE[1]-y);return[(CORE[0]-x)/d,(CORE[1]-y)/d]});
  const zig=x=>Math.abs(((x*.37+20)%2)-1)*4;
  const MAKE=[(T,g)=>{stone(T,[[12,8],[13,-7],[19,-13],[25,-5],[31,6],[27,10]],{at:[20,-1],to:[-.7,.7],seed:3,cap:(x,y)=>y<-7+zig(x)*.8});stone(T,[[-30,7],[-24,-5],[-18,-12],[-10,-5],[-8,9],[-22,11]],{at:[-17,0],to:[.6,.8],seed:5,cap:(x,y)=>y<-6+zig(x)*.8});
      stone(T,[[-17,8],[-11,-5],[-5,-12],[-1,-20],[4,-15],[9,-9],[16,3],[19,9],[8,12],[-8,12]],{at:[-1,-3],to:[0,1],seed:8,cap:(x,y)=>y<-9.5+zig(x+1)});crack(T,[[[-2,11],[-4,5],[-1,1],[-3,-4]],[[-4,5],[-9,3]],[[8,11],[10,5]],[[-20,9],[-18,4]],[[23,8],[21,3]]],g);gemAt(T,[[13,8,9,4.6,-52],[11,9,7,4,-88]])},
    (T,g)=>{stone(T,[[-11,3],[-9,-7],[-1,-11],[8,-7],[11,2],[6,10],[-5,10]],{at:[-1,-1],to:TO[1],seed:11,cap:(x,y,k)=>y<-5.6+zig(x)*.5});crack(T,[[[10,3],[5,2],[2,5],[-2,4]]],g)},
    (T,g)=>{stone(T,[[-13,1],[-8,-8],[2,-12],[11,-7],[14,3],[7,11],[-6,10]],{at:[1,-1],to:TO[2],seed:14,cap:(x,y)=>y<-6.4+zig(x)*.5});crack(T,[[[-12,2],[-6,1],[-3,5],[2,4]],[[-6,1],[-4,-3]]],g);gemAt(T,[[8,-5,10,5,-48],[4,-7,8,4,-78]])},
    (T,g)=>{stone(T,[[-22,-5],[-12,-3],[0,-1],[12,-3],[21,-6],[18,3],[8,10],[-4,12],[-15,6]],{at:[-2,3],to:[0,-1],seed:21});crack(T,[[[-3,-1],[-5,3],[-2,7]],[[9,-3],[10,2],[6,6]],[[-13,-3],[-12,2]]],g)},
    (T,g)=>{stone(T,[[11,-7],[18,-4],[18,6],[11,8]],{at:[14,0],to:[.6,-.8],seed:31});stone(T,[[-6,-11],[8,-13],[14,-6],[14,8],[6,12],[-5,11]],{at:[4,-1],to:[.8,-.6],seed:33,cap:(x,y)=>y<-9.4+zig(x)*.4});for(let i=3;i>=0;i--){const y=-11.6+i*5.6;stone(T,[[-14,y],[-5,y-.6],[-2,y+2.6],[-5,y+5.4],[-13,y+5.4],[-16.4,y+2.8]],{at:[-9,y+2],seed:35+i})}stone(T,[[-11,3],[0,-2.4],[5,1],[3,6],[-7,8.6],[-12,7]],{at:[-4,2],seed:44});crack(T,[[[13,-3],[8,-4],[6,-8]],[[13,3],[9,5]]],g)},
    (T,g,bare)=>{for(const[x,h]of[[-7,-9],[0,-10],[7,-9]])stone(T,[[x-3.4,0],[x-3,h],[x+1,h-1.6],[x+3.6,h],[x+3.6,0]],{at:[x,h+3],seed:50+x});stone(T,[[-15,-1],[-9,-4],[10,-4],[15,0],[11,8],[-2,11],[-12,8]],{at:[-1,2],to:[-.8,-.6],seed:53});if(!bare)T.blob([[34,37,7,3,C.snow],[44,36.4,8,3.6,C.snow]],1);stone(T,[[-21,-8],[-17,-11],[-13,-8],[-13,1],[-18,3],[-21,-1]],{at:[-17,-4],seed:57});stone(T,[[12,-9],[16,-11],[19,-7],[18,1],[13,4],[11,-1]],{at:[15,-4],seed:59});crack(T,[[[-9,8],[-6,4],[-1,5]],[[6,8],[7,4]]],g)},
    ...[[5,61],[4.4,66],[3.4,70]].map(([r,s])=>(T,g)=>stone(T,[[-r,1],[-r*.6,-r*.8],[r*.5,-r],[r,0],[r*.4,r],[-r*.6,r*.8]],{at:[0,-.6],to:[0,-1],seed:s}))];
  const MOUTHS={smile:['k........k','kk......kk','.kkkkkkkk.','...kkkk...'],line:['.kkkkkkkk.','k........k'],oh:['...kkkk...','..kwwwwk..','..kwwwwk..','...kkkk...'],roar:['.kkkkkkkk.','kwwwwwwwwk','kwwwwwwwwk','kwwwwwwwwk','.kwwwwwwk.','..kkkkkk..'],grit:['.kkkkkkkk.','kwkwwkwwkk','kwkwwkwwkk','.kkkkkkkk.'],wave:['.kk....kk.','k..kkkk..k'],yawn:['..kkkkkk..','.kwwwwwwk.','kwwwwwwwwk','kwwwwwwwwk','kwwwwwwwwk','.kwwwwwwk.','..kkkkkk..'],none:['..........']};
  const dark={};const dimmed=(c,l)=>{const k=c+l;return dark[k]||(dark[k]=(()=>{const q=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));if(l<5&&q[0]>190&&q[2]<150)return c;const m=l>4?.24:1-l*.19;return'#'+q.map((v,i)=>Math.round(v*m*(i<2?1:1.05)+(i===2?l*4:0)).toString(16).padStart(2,'0')).join('')})())};
  // the heart itself: bright in the middle, a dark crust that slowly turns
  function heart(S,x,y,r,p){if(r<1)return;const o=[];for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=Math.hypot(i,j)/r;if(d>1)continue;const a=Math.atan2(j,i),h=Math.sin(i*.42+p.tw+Math.sin(j*.36-p.tw*.7)*1.7)+Math.sin(j*.5-i*.16+p.tw*.6);let k=5.3-d*d*4.7+(-i*.02-j*.045)+(p.hot-.7)*2+h*.35;const crust=d>.62&&h>.75-(d-.62)*2.3;if(crust){o.push([x+i,y+j,d>.94||h>1.5?'#5a1420':h>1.1-(d-.62)?'#3a1026':C.heat[0]]);continue}k=cl(k,0,5);const f=Math.floor(k);o.push([x+i,y+j,C.heat[k-f>dz(x+i,y+j)?Math.min(5,f+1):f]])}S.part(o,1);
    if(!p.face)return;const eyes=p.eyes==='eye'&&p.lid>.8?'shut':p.eyes,fx=x-2+p.ex*1.2,fy=y-1+p.ey*.8;
    for(const s of[-1,1]){const cx=Math.round(fx+s*7),cy=Math.round(fy-2),q=[];
      if(eyes==='eye'){for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const e=(i/4.4)**2+(j/4.4)**2;if(e>1.35)continue;if(e>1){q.push([cx+i,cy+j,C.ink]);continue}const top=-4.4+p.lid*8.8+(i*s<0?p.brow*.12*Math.abs(i):-p.brow*.05*Math.abs(i));if(j<top){q.push([cx+i,cy+j,j>top-1.2?C.ink:C.heat[3]]);continue}const D=Math.hypot(i-p.ex*2.1,j-p.ey*2);q.push([cx+i,cy+j,D<2.1?C.ink:D<2.8?'#c8581c':'#fffbe4'])}q.push([cx+p.ex*2.1-1,cy+p.ey*2-1,'#ffffff'])}
      else{const m={shut:['.........','k.......k','kk.....kk','.kkkkkkk.'],happy:['..kkkkk..','.kk...kk.','kk.....kk','k.......k'],hurt:s<0?['kk.......','.kkk.....','...kkk...','.....kk..','...kkk...','.kkk.....','kk.......']:['.......kk','.....kkk.','...kkk...','..kk.....','...kkk...','.....kkk.','.......kk']}[eyes];m.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='k')q.push([cx-4+i,cy-3+j,C.ink])}))}
      S.part(q.map(([a,b,c])=>[Math.round(a),Math.round(b),c]),0);
      // the lines of somebody very old, and brows of stone with snow on them
      S.part([[cx-3*s*-1,cy+6],[cx-2*s*-1,cy+6.6],[cx,cy+7],[cx-1*s*-1,cy+7]].map(q=>[...q,C.heat[1]]),0);
      const by=cy-7-p.up,t=s*p.brow*-.9;const B=[];for(let i=-6;i<=6;i++){const yy=by+(i*s)/6*-p.brow*.7+Math.abs(i)*.22,w=2.7*(1-Math.pow(Math.abs(i)/7.4,2))+.4;for(let j=-w;j<=w;j++)B.push([cx+i,yy+j,j<-w*.35?C.snow[3]:j<w*.3?C.st[3]:C.st[2]])}S.part(B,1)}
    // moustache and mouth
    const M=MOUTHS[p.mouth],big=M.length>4;M.forEach((r,j)=>S.part([...r].flatMap((c,i)=>c==='.'?[]:[[Math.round(fx)-5+i,Math.round(fy)+(big?6:8)+j,c==='k'?C.ink:j>M.length-3?'#ffb040':'#fff6cc']]),0));
    for(const s of[-1,1])S.shard(fx+s*.6,fy+5.6-(big?1.4:0),12,4.6,s<0?176-p.mo*8:4+p.mo*8,C.st.map((c,i)=>[C.st[1],C.st[2],C.st[3],'#ffffff'][i]),1)}
  const where=(p,i)=>[REST[i][0]+p.bx*[.9,.9,.9,.95,.6,.6,.8,.75,.7][i]+p.ox[i],REST[i][1]-p.by*[1,.9,.9,.95,.7,.7,.8,.8,.7][i]+p.oy[i]];
  const heartAt=p=>[CORE[0]+p.bx,CORE[1]-p.by];
  function draw(p){const S=quick(bossSheet());if(p.gone)return S.done();const g=Math.round(cl(p.glow,0,3)),rock=i=>{if(p.no[i]>.5)return;const[x,y]=where(p,i);const bare=i===5&&!p.pine;put(S,kept(i+':'+g+bare,T=>MAKE[i](T,g,bare)),p.or[i],x,y,1,i===0?33:i===3?24:23)};
    rock(8);rock(7);rock(6);rock(3);rock(1);rock(2);const[hx,hy]=heartAt(p);heart(S,hx,hy,p.cr,p);rock(0);
    if(p.pine&&p.no[5]<.5){const[x,y]=where(p,5),a=rad(p.or[5]);PINE(S,Math.round(x+Math.sin(a)*5+1),Math.round(y-4-Math.cos(a)),p.pb)}rock(5);rock(4);
    if(p.dim>.1){const l=g<1&&p.dim>.9?5:Math.round(p.dim*4);for(const r of S.g)for(let x=0;x<200;x++)if(r[x])r[x]=dimmed(r[x],l)}
    return clipGround(S).done()}
  const Z=()=>Array(N).fill(0),B0={bx:0,by:0,cr:17,face:1,eyes:'eye',ex:-.8,ey:.2,lid:.22,brow:1,up:0,mouth:'line',mo:0,hot:.7,tw:0,glow:1,pine:1,pb:0,dim:0,ox:Z(),oy:Z(),or:Z(),no:Z(),gone:0,dx:0,y:0,size:.85};
  // boom-boom: how far out the stones are, t ticks after a beat
  const thump=t=>t<0?0:(t<2?t/2:Math.exp(-(t-2)*.33))+(t<5?0:t<7?(t-5)/2*.55:.55*Math.exp(-(t-7)*.3)),LAG=[1.4,1,1.2,1.2,2.6,2.8,2.4,3.2,4];
  // fn(i) says how far each stone is: [out, x, y, turn]
  const stones=fn=>{const ox=[],oy=[],or=[];for(let i=0;i<N;i++){const[o=0,x=0,y=0,r=0]=fn(i)||[];const O=i===0?o*.42:o;ox.push(-TO[i][0]*O+x);oy.push(-TO[i][1]*O+y);or.push(r)}return{ox,oy,or}};
  const beat=(k,per,amp=4,more)=>stones(i=>{const t=((k-LAG[i])%per+per)%per,o=thump(t)*amp,m=more?more(i)||[]:[];return[o+(m[0]||0),m[1]||0,m[2]||0,(m[3]||0)+Math.sin((k+i*9)/per*TAU_)*(i>5?14:1.5)]});
  const OUTS=[[3,0,0,-7],[8,-3,-4,-24],[3,0,-4,26],[4,0,2,6],[9,-6,3,-20],[4,2,0,9],[9,-9,2,60],[9,9,2,-70],[7,2,3,90]],HITP={...stones(i=>OUTS[i]),bx:5,eyes:'hurt',mouth:'oh',up:2,brow:-2,glow:3,hot:1.3};
  // shut like an egg
  const EGG=[[0,0,10,0],[0,11,8,14],[0,-12,7,-12],[0,0,-9,0],[0,26,-9,8],[0,-20,-21,-10],[0,7,-13,40],[0,-5,-15,-40],[0,0,-14,20]],egg=(o=0)=>stones(i=>[o,...EGG[i].slice(1)]);
  const B1=12,B2=20,B3=28,B4=37,OPEN=46,PLINK=20,FALL=33,HITF=36,SHUT=11,D1=14,D2=21,D3=29,BURST=42,HITD=44,PLANT=57,SLEEP=74;
  const COME=[B4,B3,B3,B3,B2,B2,B1,B1,B1],born=k=>{const ox=[],oy=[],or=[],no=[];for(let i=0;i<N;i++){const u=cl((k-COME[i])/(i===0?9:7)),e=bk(u),far=(110-REST[i][1])+(i===0?14:12);ox.push((1-e)*[34,-10,14,0,-8,10,-8,6,0][i]);oy.push((1-e)*far+(u>=1?-thump(k-(k>=B4?B4:k>=B3?B3:B2)-LAG[i])*-0:0));or.push((1-u)*[40,-90,80,30,-120,-24,180,-160,90][i]);no.push(u<=0?1:0)}return{ox,oy,or,no}};
  const EMBER=k=>{const r=k<B1?3.4:k<B2?mix(3.4,6,ss((k-B1)/3)):k<B3?mix(6,9.5,ss((k-B2)/3)):k<B4?mix(9.5,13,ss((k-B3)/3)):mix(13,17,ss((k-B4)/4)),t=k<B1?-1:k<B2?k-B1:k<B3?k-B2:k<B4?k-B3:k-B4,y=k<7?mix(-8,90,(k/7)**2):k<B1?90:k<B2?90-ss((k-B1)/6)*5:k<B3?85-ss((k-B2)/6)*13:k<B4?72-ss((k-B3)/7)*13:59-ss((k-B4)/8)*9;
    return{...born(k),cr:r+thump(t)*(k<B2?2:1.6),by:50-y,bx:k<7?(1-k/7)*-26:0,face:k>=B4+2?1:0,eyes:'shut',mouth:'line',hot:.9+thump(t)*.5,glow:t>=0&&t<4?3:1,tw:k*.12,size:.25+cl((k-B1)/26)*.6}};
  MONSTERS.mountainheart=boss4(draw,B0,{
    arrive:[[EMBER,OPEN+1,1],[k=>({eyes:k<3?'shut':'eye',lid:k<6?.55:.1,ex:k<9?0:-.8,up:k>5?2:0,brow:k>5?-1:1,mouth:k>7?'smile':'line',mo:k>7?1:0,tw:5.6+k*.1,glow:k<3?3:1,...stones(i=>[thump(k-LAG[i])*5])}),14,2],[{tw:7},5,4]],
    idle:[[(k,u)=>{const b=Math.sin(u*TAU_),see=ss((k-30)/6)*(1-ss((k-70)/6)),t=k%28;return{...beat(k,28,4.4,i=>i===5?[0,-see*3,-see*5+b,-see*3]:[0,0,b*(i%2?.8:-.6)]),by:b*1.4,cr:17+thump(t)*1.3,hot:.7+thump(t)*.35,glow:t>0&&t<4?2:1,tw:u*TAU_,ex:mix(-.8,1,see),ey:mix(.2,.75,see),lid:k>=14&&k<17||k>=52&&k<54?1:see>.5?.12:.24,brow:see>.5?-1.6:1,up:see>.5?1:0,mouth:see>.5?'smile':'line',mo:see,pb:k>=40&&k<62?Math.sin((k-40)*.72)*Math.exp(-(k-40)*.1)*1.4:0}},84,2]],
    // one hand goes up. Look up
    fist:[[(k,u)=>({...stones(i=>i===4?[0,-4*ss(u*2),u<.35?ss(u/.35)*7:7-Math.pow((u-.35)/.65,1.7)*125,u*30]:[0,0,0,0]),ex:-.8,ey:u<.35?.5:mix(.5,-1,(u-.35)/.65),lid:.1,brow:2,mouth:'grit'}),13,2],[k=>({...stones(i=>i===4?[0,-60,-140,-90]:[thump(k-LAG[i])*3]),ex:-.7,ey:-1,lid:0,up:2,brow:-1,mouth:'oh',mo:1}),PLINK-13,1],
      [k=>({...stones(i=>i===4?[0,-68,-140,-90]:[0]),ex:-1,ey:k<4?.6:.1,lid:k<4?0:.3,brow:k<4?-2:0,up:k<4?2:0,mouth:k<4?'oh':'smile',mo:1,eyes:k>=6&&k<10?'happy':'eye'}),FALL-PLINK,1],[(k,u)=>({...stones(i=>i===4?[0,-68,mix(-96,15,u*u),-90]:[-2,0,-2]),ex:-1,ey:-.4+u,lid:0,brow:4,mouth:'roar',hot:1.2,glow:3}),HITF-FALL,1],
      [k=>({...stones(i=>i===4?[0,-68,15-(k===1?2:0),-90]:[thump(k-LAG[i]*.5)*6,0,0,i>5?k*8:0]),by:[4,2,0,0,0][Math.min(4,k)],ex:-1,ey:.5,lid:.1,brow:3,mouth:'grit',hot:1.1,glow:k<4?3:2}),9,1],[(k,u)=>({...stones(i=>i===4?[0,-68*(1-ss(u)),15*(1-ss(u))-Math.sin(u*3.14)*26,-90*(1-ss(u*1.2))]:[0]),ex:-.9,ey:0,mouth:'line'}),13,2],[k=>({...stones(i=>i===4?[0,wob(k,2),0,wob(k,8)]:[0]),eyes:'shut',mouth:'smile',mo:1}),5,2],[{},5,4]],
    // night, and morning
    dark:[[{...stones(i=>[7,0,-1,i>5?30:0]),eyes:'eye',lid:.4,brow:2,mouth:'yawn',up:1},5,4],[k=>({...egg(),face:1,eyes:'shut',mouth:'line',dim:.5,glow:1,cr:15,pb:.3,by:-1,size:.01}),D1-5,5,'in'],
      [k=>{const n=k+D1,t=n>=D3?n-D3:n>=D2?n-D2:n-D1,a=n>=D3?1:n>=D2?2:3;return{...egg(thump(t)*a),eyes:'shut',dim:1,cr:14.5+thump(t)*a*.5,glow:t<5?a:0,hot:t<4?.7:.2,by:-1,size:.01}},D3-D1+4,1],[k=>({...egg(-.5),eyes:'shut',dim:1,cr:14,glow:0,hot:-.6,by:-2,size:.01}),BURST-D3-4,1],
      [k=>({...stones(i=>[[8,20,10,10,24,8,22,20,18][i]*(k?1:.55),0,0,[-10,-50,46,8,-60,12,160,-150,90][i]*(k?1:.5)]),by:3,cr:22,hot:1.9,glow:3,eyes:'eye',lid:0,up:3,brow:-2,ex:-.6,ey:0,mouth:'roar',dim:0}),3,1],[k=>({...stones(i=>[[9,25,12,12,30,9,28,26,22][i]-k*.4,0,k*.3,[-12,-60,54,9,-76,14,220,-210,110][i]]),by:3,cr:21-k*.4,hot:1.7-k*.1,glow:3,eyes:'eye',lid:0,up:3,brow:-2,mouth:'roar'}),8,1],
      [k=>({...stones(i=>[3,0,0,0]),eyes:'happy',mouth:'smile',mo:1,hot:1,glow:2}),9,8],[k=>({...stones(i=>[thump(k-LAG[i])*4]),lid:.3,mouth:'smile',mo:1}),6,3],[{},5,4]],
    hurt:[[HITP,6,1],[{...stones(i=>[-2,-3,i===5?0:3,-(OUTS[i][3]||0)*.3]),bx:-3,eyes:'shut',mouth:'wave',brow:-1,glow:2},4,3],[{...stones(i=>[2]),lid:.4,mouth:'grit'},2,2],[{},4,3]],
    // good night
    escape:[[HITP,5,1],[k=>({...stones(i=>[0,wob(k>>1,1),i===5?0:4+k*.4,(i%2?-1:1)*(4+k)]),eyes:'eye',lid:[.3,.5,.75,.95,.5,.3,.45,.7,.9][Math.min(8,k)],brow:-1.4,ex:-.3,ey:.4,mouth:k<4?'wave':'line',hot:.6}),9,4],[k=>({...stones(i=>[4-k*.2,0,i===5?0:6,(i%2?-1:1)*12]),eyes:'shut',mouth:'yawn',up:3,brow:-2,by:2,cr:18.4,hot:.8}),8,3],
      [(k,u)=>{const d=ss(u);return{...stones(i=>i===5?[0,-6*d,-47.6*d-4*Math.sin(u*3.14),0]:i===0?[0,0,6+d*d*30,-12-d*8]:i===3?[0,0,8+d*12,12]:[0,(REST[i][0]<146?12:-12)*d,8+d*[0,34,34,0,26,0,16,14,10][i],(i%2?-1:1)*(12+d*50)]),by:2-d*70,cr:18,eyes:u<.28?'eye':'shut',lid:.7,ex:.9,ey:-.2,mouth:'smile',mo:1,brow:-1.6,hot:.8,glow:u<.6?1:0,size:.85-u*.4}},26,2],
      [(k,u)=>({no:[1,1,1,1,1,0,1,1,1],cr:0,face:0,...stones(i=>i===5?[0,mix(-6,-54,ss(u*1.1)),-Math.sin(u*3.14)*16+u*11,0]:[0]),size:.4}),PLANT-48-3,1],[{no:[1,1,1,1,1,0,1,1,1],cr:0,face:0,...stones(i=>i===5?[0,-54,19,-16]:[0]),size:.4},3,2],[k=>({no:[1,1,1,1,1,0,1,1,1],cr:0,face:0,pine:0,...stones(i=>i===5?[0,mix(-54,-52,ss((k+1)/5)),mix(19,-20,ss((k+1)/5)),ss((k+1)/5.5)*180]:[0]),size:.4}),6,1],
      [k=>({no:[1,1,1,1,1,0,1,1,1],cr:0,face:0,pine:0,...stones(i=>i===5?[0,-52,[-12,-10,-16,-19,-20][k%5],180+[4,2,0,-3,-2][k%5]]:[0]),size:.4}),SLEEP-PLANT-6,2],[(k,u)=>({no:[1,1,1,1,1,0,1,1,1],cr:0,face:0,pine:0,...stones(i=>i===5?[0,mix(-52,-23,ss(u*2)),-20-Math.sin(cl(u*2)*3.14)*6+ss((u-.3)/.7)*72,180+ss(u*1.6)*26]:[0]),size:.4-u*.3}),14,2],[{gone:1,size:.01},6]]
  },{hits:{fist:HITF,dark:HITD},shake:{arrive:B4,fist:HITF,dark:HITD},gone:102});
  const M=MONSTERS.mountainheart,Q=M.moves;M.base=B0;
  // ---- light, fire and snow
  const atp=(mv,k)=>(Q[mv]||Q.idle)[mv==='idle'||!Q[mv]?((Math.floor(k)%84)+84)%84:Math.max(0,Math.min(Q[mv].length-1,Math.floor(k)))][0];
  const flame=(p,x,y,h,w,k)=>{for(let j=0;j<h;j++){const v=j/h,W=w*(v<.3?.75+v:1.05*(1-Math.pow((v-.3)/.7,1.3))),c=x+Math.sin(v*4-k*.8)*w*.4*v;for(let i=-Math.ceil(W);i<=W;i++){const d=Math.abs(i)/Math.max(.6,W);if(d<=1)p(c+i,y-j,FIRE[d+v*.7<.45?3:d+v*.6<.85?2:d<.86?1:0])}}};
  const chunk=(p,x,y,r,a,hot)=>{const c=Math.cos(a),s=Math.sin(a);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const u=i*c-j*s,v=i*s+j*c;if(Math.abs(u)+Math.abs(v)*.8>r*1.25||Math.abs(u)>r||Math.abs(v)>r)continue;if(y+j<GY+4)p(x+i,y+j,hot?C.glow[i+j<-r*.4?3:i+j<r*.5?2:1]:C.st[i+j<-r*.5?3:i+j<r*.3?2:1])}};
  const pines=(p,x,y,b)=>{const T=kept('pine'+Math.round(b*4),T=>PINE(T,40,60,Math.round(b*4)/4));T.g.forEach((r,j)=>r.forEach((c,i)=>{if(c)p(x+i-40,y+j-60,c);else if((r[i+1]||r[i-1]||(T.g[j+1]||[])[i]||(T.g[j-1]||[])[i]))p(x+i-40,y+j-60,'#0c2030')}))};
  const NIGHT=k=>k<5?0:k<D1?(k-5)/(D1-5)*.8:k<BURST?.8+.14*cl((k-D1)/14):0;
  const hole=(p,x,w,g)=>{for(let j=-5;j<=5;j++)for(let i=-w;i<=w;i++){const e=(i/w)**2+(j/5)**2;if(e<1)p(x+i,GY+3+j,g>0?(e<.4*g?C.heat[4]:e<.75?C.heat[2]:C.heat[1]):(j<0?'#26304a':'#3e4c6a'));else if(e<1.3)p(x+i,GY+3+j,'#ffffff')}};
  BOSS_BACK.mountainheart=function(p,mv,k,t){const P=atp(mv,k),[x,y]=heartAt(P);
    if(mv==='dark'){const n=NIGHT(k);if(n>0)for(let b=0;b<112;b++)for(let a=0;a<200;a++)if(dz(a,b)<n)p(a,b,b>GY?'#1a1838':'#0c0818')}
    // the warm air round it
    if(!P.gone&&P.cr>2&&!(mv==='dark'&&k>D1&&k<BURST)){const R=P.cr*1.75+6+(P.hot-.7)*6;for(let b=-R;b<=R;b++)for(let a=-R;a<=R;a++){const d=Math.hypot(a,b)/R;if(d>1||y+b>GY)continue;const v=1-d;if(v*1.15>dz(x+a,y+b)+.1)p(Math.round(x)+a,Math.round(y+b),v>.5?'#ff8c30':v>.28?'#c84c28':'#86305c')}}
    if(mv==='arrive'&&k>=7&&k<B4+8){const w=Math.min(20,3+(k-7)*.6);hole(p,146,Math.round(w*(k>B4?1-(k-B4)/9:1))||1,k<B4?1:.4)}
    if(mv==='fist'&&k>=HITF&&k<HITF+26){const f=k<HITF+18?0:(k-HITF-18)/8;for(let j=-7;j<=7;j++)for(let i=-38;i<=38;i++){const e=Math.hypot(i/36,j/6.4);if(e<1&&fxRand(i*3+200,j+20)>=f)p(HX+6+i,GY+4+j,e<.4?(k<HITF+8?C.heat[3]:'#6a3c58'):e<.62?(k<HITF+8?C.heat[1]:'#5d5a92'):e<.82?'#7484ba':'#ffffff')}}
    if(mv==='escape'){if(k>=20&&k<62){const w=Math.round(30*ss((k-20)/8)*(1-ss((k-50)/10)));if(w>1)hole(p,146,w,1-cl((k-40)/14))}if(k>=SLEEP-2&&k<92){const w=Math.round(20*ss((k-SLEEP+2)/4)*(1-ss((k-86)/6)));if(w>1)hole(p,154,w,.5)}}};
  BOSS_FX.mountainheart=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=atp(mv,k),SN=BC.snow,[x,y]=heartAt(P);
    if(mv==='idle'){const q=((k%84)+84)%84,w=where(P,5);for(let i=0;i<9;i++){const h=q-41-(i%4);if(h>=0&&h<12){const X=w[0]-7+i*1.9+Math.sin(h*.6+i),Y=w[1]-24+(i%3)*5+h*2.1;if(Y<w[1]-2)p(X,Y,'#ffffff')}}
      if(q>=41&&q<60)for(let i=0;i<2;i++){const u=((q-41)/19+i*.4)%1;p(w[0]+6+i*5+Math.sin(u*7)*2,w[1]-26-u*12,WARMH[i])}
      for(let i=0;i<4;i++){const u=(q*.024+i*.25)%1;p(x-14+i*9+Math.sin(u*8+i)*3,y+14+u*22,C.glow[u<.3?3:u<.6?2:1])}}
    if(mv==='arrive'){if(k<7){for(let i=0;i<10;i++)p(x-i*-2.2*(1-k/9),y-i*3.4,FIRE[i<3?3:i<6?2:1])}star(p,k-7,146,GY-2,12,FIRE);puff(p,k-7,140,GY,6);puff(p,k-7,152,GY,6,SN,2);if(k>8&&k<B2)for(let i=0;i<3;i++){const u=(k*.09+i/3)%1;p(143+i*3+Math.sin(u*7+i)*2,GY-6-u*18,u<.5?'#ffffff':'#c4d8f3')}
      [B1,B2,B3,B4].forEach((b,n)=>{ring(p,k-b,146,EMB(b),6,20+n*15,FIRE,.9,6+n);ring(p,k-b,146,GY+3,8,34+n*18,SN,.22,8)});
      COME.forEach((b,i)=>{const X=REST[i][0]+[34,-10,14,0,-8,10,-8,6,0][i]*.7,r=[15,9,10,12,10,11,5,5,4][i];puff(p,k-b,X-r,GY,r*.8,SN,i);puff(p,k-b,X+r,GY,r*.8,SN,i+9);bits(p,k-b,X,GY-2,8+r,SN,{sp:3,up:4,seed:i+1,life:14});for(let j=0;j<4;j++){const h=k-b-1-j*.5;if(h>=0&&h<11){const Y=GY-2-h*(5.4-j*.5)+.5*h*h;if(Y<GY)chunk(p,X+(j-1.5)*(r*.5+h*1.2),Y,1.6+j%2,h*.5+j,0)}}});
      for(let i=0;i<14;i++){const h=k-B4-9-(i%5)*.7;if(h>=0&&h<18)p(122+i*3.6+Math.sin(h*.5+i)*1.6,16+h*3.2,i%3?'#ffffff':SN[1])}if(k>=B4-1&&k<B4+10)for(let i=0;i<9;i++){const Y=(k-B4+1)*9-i%4*7;if(Y>0&&Y<GY)chunk(p,20+i*19,Y,1+i%2,i,0)}}
    if(mv==='fist'){const w=where(P,4);if(k<14)for(let i=0;i<4;i++){const Y=w[1]+13+i*6+k%3;if(Y<GY)p(w[0]-6+i*4,Y,C.glow[3-(i%3)])}for(let i=0;i<8;i++){const h=k-6-i*.8;if(h>=0&&h<12){const Y=54+h*h*.45;if(Y<GY)chunk(p,96+i*3.4,Y,1+(i%3===0),h*.4+i,0)}}
      // plink
      const h=k-15;if(h>=0&&h<=5)chunk(p,HX+3,-4+h*h*2.6,2,h,0);if(h>5&&h<18){const u=h-5,X=HX+3+u*2.2,Y=GY-34-u*4+.55*u*u;if(Y<GY+2)chunk(p,X,Y,2,u*.6,0);else chunk(p,HX+3+13*2.2,GY+2,2,1,0)}star(p,h-5,HX+3,GY-37,6,SN);
      // the shadow
      if(k>=PLINK+5&&k<HITF){const r=8+(k-PLINK-5)*2;for(let j=-5;j<=5;j++)for(let i=-r;i<=r;i++)if((i/r)**2+(j/5)**2<1&&dz(HX+4+i,j+40)<.85)p(HX+4+i,GY+3+j,'#7f93c4')}
      if(k>=FALL-1&&k<HITF+2){for(let i=-3;i<=3;i++)flame(p,w[0]+i*4.6,w[1]-8,34+fxRand(i+9,k)*18-Math.abs(i)*7,4.6,k+i*2);for(let i=0;i<8;i++)for(let q=0;q<26;q++)p(w[0]-22+i*6.4,w[1]-26-q-i%3*10,q<8?'#ffffff':FIRE[2-(q>16)])}
      const f=k-HITF;star(p,f,HX+4,GY-12,34,FIRE);ring(p,f,HX+4,GY+4,14,110,FIRE,.22,11);ring(p,f-2,HX+4,GY+4,12,80,SN,.22,10);for(const s of[-1,1])for(let i=0;i<3;i++)puff(p,f-i,HX+4+s*(20+i*11),GY+1,14-i,SN,s+i*3+4);bits(p,f,HX+4,GY-6,46,FIRE,{sp:6,up:4.6,seed:9,life:18});
      if(f>=0&&f<18)for(let i=0;i<11;i++){const a=-2.9+i*.275,v=4.4+(i*5%4),X=HX+4+Math.cos(a)*v*f*1.1,Y=GY-4+Math.sin(a)*v*f+.5*f*f;if(Y<GY+3)chunk(p,X,Y,2+i%3,f*.4+i,i%3===0&&f<9)}
      if(f>=1&&f<13)for(let i=0;i<7;i++)flame(p,HX-20+i*8.6,GY+3,(10+i%3*6)*Math.min(1,f/3)*(f>7?1-(f-7)/6:1),4,k+i*2);if(k>HITF+26&&k<HITF+31)for(let i=0;i<5;i++)p(108+wob(k+i,14),58+i*4,'#c4d8f3')}
    if(mv==='dark'){for(const[b,a]of[[D1,1],[D2,.75],[D3,.5]]){ring(p,k-b,146,52,20,30+70*a,a>.9?FIRE:C.glow.slice(0,3).concat(C.glow[2]),.9,7);if(b!==D3)ring(p,k-b-5,146,52,16,20+44*a,C.glow,.9,6)}
      // the eyes of small things in the dark
      if(k>D2+2&&k<BURST-1)for(const[a,b,s]of[[70,58,0],[82,30,3],[16,40,5]])if((k+s)%11>1){p(a,b,'#94f2f6');p(a+3,b,'#94f2f6')}
      const h=k-BURST;if(h>=0&&h<8){for(let i=0;i<22;i++){const a=i*.2856+.1,w=(.05+fxRand(i,3)*.07)*(1-h/9),r0=20+h*9,r1=60+h*34;for(let r=r0;r<r1;r+=.9)for(let q=-w*r;q<=w*r;q+=.9){const X=x+Math.cos(a)*r-Math.sin(a)*q,Y=y+Math.sin(a)*r+Math.cos(a)*q;if(Y<GY+8&&dz(X,Y)>h/9)p(X,Y,r<r0+22?'#ffffff':r<r0+48?FIRE[2]:i%2?'#ffe9a0':FIRE[1])}}}
      star(p,h,x,y,46,FIRE);for(let i=0;i<3;i++)ring(p,h-i*2,x,y,20,150,i%2?SN:FIRE,.8,11);ring(p,h,146,GY+3,20,140,SN,.2,11);
      if(h>=0&&h<14)for(let i=0;i<16;i++){const a=i*.41+.2,v=9+(i*7%5)*1.4,X=x+Math.cos(a)*(16+v*h),Y=y+Math.sin(a)*(14+v*h*.8)+h*h*.12;if(Y<GY+4)chunk(p,X,Y,2+i%3,h*.5+i,h<6)}
      const f=k-HITD;star(p,f,HX+8,GY-20,28,FIRE);for(const s of[-1,1])puff(p,f,HX+4+s*18,GY,12,SN,s+4);bits(p,f,HX+6,GY-18,36,FIRE,{sp:5,up:3,seed:6,life:16});for(let i=0;i<20;i++){const g=k-HITD-6-i%6;if(g>=0&&g<18)p(14+i*9+Math.sin(g*.4+i)*3,20+i*13%50+g*2,C.glow[g<7?3:g<12?2:1])}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,132,GY-44,18,FIRE);bits(p,k,138,GY-46,24,C.st,{sp:4,up:2,seed:3});bits(p,k,138,GY-46,12,FIRE,{sp:3.4,up:2,seed:8});if(mv==='stun'&&k>5&&k<26)for(let i=0;i<4;i++){const a=k*.3+i*1.571,X=x+Math.cos(a)*25,Y=y-12+Math.sin(a)*6;for(const[u,v]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])p(X+u,Y+v,FIRE[u||v?2:3])}}
    if(mv==='escape'){if(k>=18&&k<54)for(let i=0;i<9;i++){const u=(k*.045+i/9)%1,X=118+i*7+Math.sin(u*6+i)*4,Y=GY-4-u*40,r=1+u*3.4;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(a*a+b*b<=r*r&&dz(X+a,Y+b)>u*.9+.1)p(X+a,Y+b,u<.4?'#ffffff':'#dfe6f8')}
      // z, z
      for(let i=0;i<3;i++){const h=k-26-i*7;if(h>=0&&h<18){const X=132-h*.8-i*3,Y=GY-34-h*1.7,s=3+i;for(let q=0;q<=s;q++){p(X+q,Y,'#ffffff');p(X+q,Y+s,'#ffffff');p(X+s-q,Y+q,'#ffffff')}}}
      const px=125,h=k-PLANT;if(h>=0){const pat=(k-PLANT-6);pines(p,px,GY+2,h<4?[1,-.7,.4,-.2][h]:pat>=0&&pat<12?(pat%5<2?.35:-.2):Math.sin(k*.12)*.15);for(let i=-8;i<=8;i++)for(let j=0;j<2.6-Math.abs(i)*.28;j++)p(px+i,GY+2-j,j>1?'#ffffff':SN[2]);ring(p,h,px,GY+3,6,30,SN,.22,7);for(const s of[-1,1])puff(p,h,px+s*8,GY,7,SN,s+3);for(const b of[6,11,16])for(let i=0;i<4;i++){const q=h-b-1;if(q>=0&&q<8)p(px-5+i*4,GY-20+i%2*5+q*2.4,'#ffffff')}
        for(let i=0;i<3;i++)glint(p,h-14-i*13,px-7+i*7,GY-12-i*6,3,FIRE)}
      if(k>=SLEEP)for(let i=0;i<5;i++)puff(p,k-SLEEP-i*2,140+i*8,GY,6,SN,i+20)}
  };
  const WARMH=['#ff8c9c','#ffd050'],EMB=b=>heartAt(atp('arrive',b))[1];
}
