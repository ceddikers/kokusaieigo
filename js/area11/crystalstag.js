'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The crystal stag, the old spirit of the mine. He is made of the dark stone, and a whole tree of crystal grows on his head, with a light
// on every branch. He has never hurried in his life. It is a heavy tree.
// arrive:  he walks down through the air. A step of crystal grows under each hoof, and breaks when he does not need it any more.
// idle:    one of his lights gets bored, flies about, and sits down on his nose. He looks at it. He blows, very gently.
// hoof:    he lifts one hoof, slowly. He holds it. He puts it down: tink. Nothing. Then the ground answers.
// charge:  the antlers go down and begin to ring. Then he is through you and out of the picture, and comes back in from the other side.
// hurt:    the lights go out for a moment.
// escape:  he bows, he shakes his head, and the whole tree comes off and stays standing in the snow. How LIGHT he is! He is a fawn again.
{
  const C={st:['#1d1c4c','#353f86','#6679c4','#bcd6ff'],far:['#17163e','#28306c','#465698','#7c96d4'],cry:['#1b5f9e','#36b4e2','#94f2f6','#ffffff'],cfar:['#173f7c','#2a7cb8','#52bcd8','#a4eef4'],fur:['#7c88cc','#b8c6f0','#e8f0ff','#ffffff'],snow:['#a4b8e4','#d4e2f8','#f2f8ff','#ffffff'],gold:['#8a4414','#dc9428','#ffd860','#fffbd0'],red:['#701434','#c02c40','#f05a50','#ffb088'],ink:'#120e2c'};
  const WARM=['#d06818','#ffb038','#ffe890','#ffffff'],COLD=['#36b4e2','#94f2f6','#d8ffff','#ffffff'];
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},D4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dz=(x,y)=>(D4[(Math.round(y)&3)*4+(Math.round(x)&3)]+.5)/16;
  const mark=new Uint32Array(48000),cols=[];let gen=1;
  const quick=S=>{const{g,W,H}=S;S.part=(px,sep)=>{gen+=2;const L=[];for(const[x,y,c]of px){const X=Math.round(x),Y=Math.round(y);if(X>0&&Y>0&&X<W-1&&Y<H-1&&c){const k=Y*W+X;if(mark[k]!==gen){mark[k]=gen;L.push(k)}cols[k]=c}}
    if(sep)for(const k of L)for(const d of[-1,1,W,-W]){const n=k+d;if(mark[n]>=gen)continue;mark[n]=gen+1;const y=n/W|0,x=n%W;if(g[y][x])g[y][x]=pxEdge(g[y][x])}
    for(const k of L)g[k/W|0][k%W]=cols[k];return S};return S};
  const tube=(T,P,ramp,sep,paint)=>{const o=new Map();for(let j=0;j<P.length-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=(y+190)*700+x,q=o.get(k);if(q&&q[3]<=d)continue;const l=-.5*ex-.7*ey+.5*Math.sqrt(1-d),n=l>.8?3:l>.36?2:l>-.16?1:0;o.set(k,[x,y,paint&&paint(x,y,n,(j+t)/(P.length-1),(ex*-dy+ey*dx)/Math.sqrt(l2))||ramp[n],d])}}
    T.part([...o.values()],sep)};
  const put=(S,B,a,px,py,x,y,sep=1,R=60)=>{const r=-rad(a),c=Math.cos(r),s=Math.sin(r),o=[];x=Math.round(x);y=Math.round(y);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const q=B.g[Math.round(py+i*s+j*c)],v=q&&q[Math.round(px+i*c-j*s)];if(v)o.push([x+i,y+j,v])}S.part(o,sep)};
  const ik=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],D=Math.hypot(dx,dy)||1,d=Math.min(l1+l2-.3,Math.max(Math.abs(l1-l2)+.3,D)),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q));return[a[0]+dx/D*q-dy/D*h*s,a[1]+dy/D*q+dx/D*h*s]};
  // cut stone: flat faces, each with a tone of its own
  const cut=(ramp,nt,seed)=>(x,y,n,t,v)=>{const a=Math.floor(t*nt+v*.9),b=v<-.72?0:v<-.2?1:v<.35?2:3,r=fxRand(a*7+b+90,seed);let k=[3,2,1,0][b];if(b===1&&r<.4)k=1;if(b===2)k=r<.3?2:r>.78?0:1;if(b===3&&r>.7)k=1;const e=(t*nt+v*.9)-a;if(e<.1&&k<3&&k>0)k++;return ramp[k]};
  // the tree: one antler, from the root at 0,0. Every branch is a long crystal
  const BR=[[[0,0,2.9],[5,-8,2.7],[14,-14,2.4],[26,-17,2.1],[37,-23,.6]],[[2,-4,2.2],[-6,-8,1.9],[-12,-16,.5]],[[7,-10,2.2],[3,-19,1.9],[5,-28,.5]],[[16,-14.6,2],[15,-22,1.7],[19,-30,.5]],[[26,-17,1.8],[28,-25,1.5],[33,-31,.5]],[[27,-17,1.5],[36,-15,1.2],[42,-16,.4]],[[-5,-8,1.4],[-12,-7,1.1],[-17,-9,.4]]],TIPS=[[37,-23],[-12,-16],[5,-28],[19,-30],[33,-31],[42,-16],[-17,-9]];
  const turn=([x,y],a)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return[x*c-y*s,x*s+y*c]};
  // the far one stands more upright; both in the space of the head
  const FAR=([x,y])=>{const q=turn([x*.86,y*.82],-18);return[q[0]-5,q[1]-6]},NEAR=([x,y])=>[x+2,y*.9-6];
  const LAMPS=[...TIPS.map(NEAR),...[1,2,3,4].map(i=>FAR(TIPS[i]))];
  const horn=(T,x,y,f,ramp,thick)=>{for(const B of[BR[6],BR[1],BR[2],BR[3],BR[4],BR[5],BR[0]]){tube(T,B.map(([a,b,r])=>{const q=f([a,b]);return[x+q[0],y+q[1],Math.max(.55,r*thick)]}),ramp,1,(X,Y,n,t,v)=>ramp[v<-.5?3:v<.05?2:v<.55?1:0])}for(const[a,b]of[[5,-8],[15,-14],[26,-17]]){const q=f([a,b]);T.part([[x+q[0],y+q[1],ramp[3]],[x+q[0]-1,y+q[1],ramp[3]],[x+q[0],y+q[1]-1,ramp[3]]],0)}};
  const keep=new Map(),kept=(k,f)=>{if(keep.has(k))return keep.get(k);if(keep.size>90)keep.clear();const v=f();keep.set(k,v);return v};
  const antlers=()=>kept('tree',()=>{const T=quick(pxSheet(130,130));horn(T,65,90,FAR,C.cfar,.95);horn(T,65,90,NEAR,C.cry,1.12);return T});
  const EYES={calm:['.kkkkkkk.','kkkkkkkkk','kwaaakkwk','.waaakkw.','..kkkkk..'],down:['.kkkkkkk.','kkkkkkkkk','k.......k','.waakkw..','..kkkk...'],shut:['.........','k.......k','kk.....kk','.kkkkkkk.','..k.k.k..'],open:['..kkkkk..','.kwwwwwk.','kwaakkwwk','kwaakkwwk','.kwakkwk.','..kkkkk..'],nose:['..kkkkk..','.kwwwwwk.','kwwwwwwwk','kkkawwwwk','.kkawwwk.','..kkkkk..'],wide:['.kkkkkkk.','kwwwwwwwk','kwwakwwwk','kwwkkwwwk','kwwwwwwwk','.kkkkkkk.'],happy:['.........','..kkkkk..','.kk...kk.','kk.....kk','k.......k'],hurt:['kk.......','.kkk.....','...kkk...','.....kkk.','...kkk...','.kkk.....','kk.......'],stern:['kk.......','kkkkk....','.waakkkk.','..wakkwk.','...kkk...']};
  const headOf=p=>kept([p.eyes,p.mouth,Math.round(p.ear/8),p.horns].join(),()=>{const T=quick(pxSheet(130,130)),x=65,y=90,e=Math.round(p.ear/8)*8;
    const ear=(a,b,g,r)=>{T.shard(x+a,y+b,15,8,g,r,1);T.shard(x+a+Math.cos(rad(g))*2,y+b+Math.sin(rad(g))*2,9,3.4,g,[C.red[1],C.red[2],'#f4a0b0',C.red[3]],0)};
    ear(2,-5,-28+e,C.far);
    tube(T,[[x+3,y+1,8.4],[x-6,y+3,6.8],[x-14,y+7,5.4],[x-19,y+9.2,4.6]],C.st,1,(X,Y,n,t,v)=>{const u=v;return C.st[u>.66?3:u>.05?2:u>-.5?1:0]});
    // the pale nose, the mouth
    tube(T,[[x-17,y+9,4],[x-21.5,y+10,3.8]],C.fur,0);T.part([[x-24,y+8],[x-23,y+8],[x-24,y+7],[x-23,y+7],[x-22,y+7],[x-25,y+8],[x-25,y+9],[x-24,y+9]].map(q=>[...q,C.ink]),0);T.part([[x-24,y+7,'#8a90d0']],0);
    const M={line:[[-22,12],[-21,12.6],[-20,13],[-19,13],[-18,12.6],[-17,12]],smile:[[-22,12],[-21,13],[-20,13],[-19,13],[-18,12.6],[-17,11.6],[-16,10.6],[-15,10]],blow:[[-24,12],[-23,11],[-22,12],[-23,13],[-23,12]],open:[[-22,12],[-21,12],[-20,12],[-19,12],[-18,12],[-17,12],[-21,13],[-20,13],[-19,13],[-18,13],[-20,14],[-19,14]]}[p.mouth];T.part(M.map(([a,b])=>[x+a,y+b,C.ink]),0);if(p.mouth==='open')T.part([[x-20,y+13,'#ff8a80'],[x-19,y+13,'#ff8a80']],0);
    // a crystal star on the forehead, a beard of ice
    T.shard(x-4,y-4,8,5,196,C.cry,1);for(const[a,b,l,g]of[[-8,10,9,100],[-4,10,12,92],[0,9,14,84]])T.shard(x+a,y+b,l,4.6,g,C.fur,1);
    T.map(EYES[p.eyes],{k:C.ink,w:'#ffffff',a:'#ffa83c'},x-9,y-3,0);
    ear(6,-4,-8+e,C.st);
    if(!p.horns)for(const[a,b]of[[-2,-7],[3,-7]])T.blob([[x+a,y+b,2.8,3,C.cry]],1);
    return T});
  // where everything is
  function geo(p){const a=rad(p.pitch),c=Math.cos(a),s=Math.sin(a),rt=(x,y)=>[158+p.bx+(x-158)*c-(y-60)*s,60-p.by+(x-158)*s+(y-60)*c],nb=rt(145,53),na=rad(p.nk+p.pitch*.5),L=p.nl,hd=[nb[0]+Math.sin(na)*L,nb[1]-Math.cos(na)*L],at=q=>{const v=turn(q,p.ha);return[hd[0]+v[0],hd[1]+v[1]]};return{rt,nb,hd,at,nose:at([-24,6]),lamps:LAMPS.map(at)}}
  function draw(p){const S=quick(bossSheet());if(p.gone)return S.done();const{rt,nb,hd,at,lamps}=geo(p),G=94;
    const leg=(hip,f,front,ramp,cry)=>{const[X,U]=f,ft=[hip[2]+X,G-1-U],a=rt(hip[0],hip[1]),k=ik(a,[ft[0]+(front?1:1),ft[1]-4],front?15:15,front?18:19,front?1:-1);
      if(!front)tube(S,[[...rt(hip[0]+1,hip[1]-6),9.2],[...a,7.6],[...k,3.4]],ramp,1);else tube(S,[[...rt(hip[0],hip[1]-5),7],[...a,5.6],[...k,3.3]],ramp,1);
      tube(S,[[...k,3.2],[mix(k[0],ft[0]+1,.5),mix(k[1],ft[1]-4,.5),2.3],[ft[0]+1,ft[1]-4,2.6]],ramp,1);S.shard(k[0]-(front?1:-1),k[1]+1,7,4,front?-110:-60,cry,1);
      const d=Math.atan2(ft[1]-4-k[1],ft[0]+1-k[0])-1.571,cc=Math.cos(d*.7),sn=Math.sin(d*.7),P=(u,v)=>[ft[0]+1+u*cc-v*sn,ft[1]-4+u*sn+v*cc];pxPoly(S,[P(-2.6,-1),P(3,-1),P(4,5),P(-5.4,5)],(x,y)=>cry[x-ft[0]<-1.6?3:x-ft[0]<1?2:1],1)};
    const H={nf:[144,63,143],nb:[174,60,177],ff:[149,62,150],fb:[168,60,169]};
    leg(H.fb,p.f4,0,C.far,C.cfar);leg(H.ff,p.f3,1,C.far,C.cfar);
    // the tail
    {const q=rt(183,51);for(const d of[24,0,-22])S.shard(q[0]-2,q[1]+1,13,6.4,-38+p.tail+d,C.fur,1)}
    // the body
    const B=[[143,57,11.6],[153,58,11.2],[164,57.6,10.4],[175,56.4,11.2]].map(([x,y,r])=>[...rt(x,y),r]);tube(S,B,C.st,1,cut(C.st,8,3));
    // veins of crystal in the stone, that light up
    {const o=[],g=p.lit;for(const V of[[[146,64],[151,60],[156,62],[162,57]],[[156,62],[159,66]],[[166,64],[170,58],[177,59]],[[170,58],[168,53]]])for(let i=0;i<V.length-1;i++)for(let u=0;u<1;u+=.1){const q=rt(mix(V[i][0],V[i+1][0],u),mix(V[i][1],V[i+1][1],u));o.push([q[0],q[1],C.cry[g>.95?3:g>.5?2:g>.2?1:0]])}S.part(o,0)}
    leg(H.nb,p.f2,0,C.st,C.cry);leg(H.nf,p.f1,1,C.st,C.cry);
    // crystals that grow on him, and the snow on his back
    for(const[x,y,l,w,g]of[[177,48,11,6,-62],[172,47,15,7,-84],[167,48,9,5,-108]]){const q=rt(x,y+3);S.shard(q[0],q[1],l,w,g+p.pitch,C.cry,1)}
    S.blob([[165,48,5,2.6],[158,47.4,7,3.4],[150,47,6,3.2]].map(([x,y,a,b])=>{const q=rt(x,y);return[q[0],q[1],a,b,C.snow]}),1);
    // the tree goes behind the neck and the head
    if(p.horns){put(S,antlers(),p.ha,65,90,hd[0],hd[1],1,58);const o=[];lamps.forEach(([x,y],i)=>{if(p.out===i||i>=p.lamps)return;const b=p.race>0?cl(1.3-(((p.race*1.6-i)%11+11)%11)*.3):p.lit*(.75+.35*Math.sin(p.tw+i*1.9));const W=b>.72?3:b>.4?2:b>.15?1:0;if(b<.06)return;o.push([x,y,WARM[W]]);for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])o.push([x+u,y+v,WARM[Math.max(0,W-1)]]);if(b>.8)for(const[u,v]of[[2,0],[-2,0],[0,2],[0,-2]])o.push([x+u,y+v,WARM[1]])});S.part(o.map(([x,y,c])=>[Math.round(x),Math.round(y),c]),0)}
    // the neck, with a great pale ruff
    const m=[mix(nb[0],hd[0],.5)-1,mix(nb[1],hd[1],.5)+2];tube(S,[[nb[0]+1,nb[1]+3,10.4],[...m,8],[hd[0]+3,hd[1]+2,6.4]],C.st,1,cut(C.st,5,8));
    const D=rad(p.nk),px=-Math.cos(D),py=-Math.sin(D);for(const[u,l,w,g,o]of[[.74,10,6,120,4],[.5,12,7,112,6],[.24,14,8,104,8],[.0,15,8,96,9],[-.2,13,8,84,7],[.3,13,7,92,1],[.02,14,8,80,2],[.1,12,7,66,-4],[.42,11,6,72,-3]]){const x=mix(nb[0],hd[0],u)+px*o*.8,y=mix(nb[1],hd[1],u)+3+py*o*.4;S.shard(x,y,l,w,g+p.nk*.3+14+p.ruff*(o>3?-9:6),C.fur,1)}
    // a red cord and a bell
    {const a=[mix(nb[0],hd[0],.62)+px*7.4,mix(nb[1],hd[1],.62)+3+py*7],b=[mix(nb[0],hd[0],.5)-px*7.4,mix(nb[1],hd[1],.5)+1-py*7],o=[];for(let u=0;u<=1;u+=.03){const x=mix(a[0],b[0],u),y=mix(a[1],b[1],u)+Math.sin(u*3.14)*3.6;for(let d=-1;d<=1;d++)o.push([x,y+d,(Math.floor(u*18+d)%4===0)?C.red[3]:C.red[d<0?2:1]])}S.part(o,1);
      const bx=mix(a[0],b[0],.26)+Math.sin(rad(p.bell))*7,by=mix(a[1],b[1],.26)+3+Math.cos(rad(p.bell))*6;S.blob([[bx,by,4.4,4.2,C.gold]],1);S.part([[bx-3,by+1],[bx-2,by+1.4],[bx-1,by+1.6],[bx,by+1.6],[bx+1,by+1.6],[bx+2,by+1.4],[bx+3,by+1],[bx,by+3]].map(q=>[...q,C.gold[0]]),0)}
    put(S,headOf(p),p.ha,65,90,hd[0],hd[1],1,34);
    if(p.fx<.99){const g=S.g.map(r=>r.slice()),cx=Math.round(158+p.bx),k=Math.abs(p.fx)<.18?.18*(p.fx<0?-1:1):p.fx;for(let y=0;y<112;y++)for(let x=0;x<200;x++){const X=Math.round(cx+(x-cx)/k);S.g[y][x]=g[y][X]||null}}
    if(!p.air)clipGround(S);return S.done()}
  const B0={bx:0,by:0,pitch:0,nk:-40,nl:21,ha:0,eyes:'calm',mouth:'line',ear:0,tail:0,ruff:0,bell:0,lit:.8,race:0,tw:0,out:-1,lamps:11,horns:1,f1:[0,0],f2:[0,0],f3:[0,0],f4:[0,0],fx:1,air:0,gone:0,dx:0,y:0,size:.95};
  // one walk for the stairs: where each hoof is after s steps along the way
  const WALK=44,WAY=80,HIGH=42,STEP=20,PH=[.1,.62,.6,.12],XF=[143,177,150,169];
  const down=s=>Math.max(0,HIGH*(1-s/WAY)),gait=(i,s)=>{const q=s/STEP+PH[i],n=Math.floor(q),r=q-n,m=n+(r<.62?0:ss((r-.62)/.38)),w=cl((m-PH[i]+.5)*STEP,0,WAY);return{w,n,lift:r<.62?0:Math.sin((r-.62)/.38*3.14)*8}};
  const WALKER=(k,u)=>{const s=u*WAY,h=down(s),f=[0,1,2,3].map(i=>{const g=gait(i,s);return[s-g.w,down(g.w)-h+g.lift]}),b=Math.sin(s/STEP*TAU_);return{dx:WAY-s,y:h,air:1,by:-1.6+b*.9,pitch:-4,nk:-46+b*3,ha:-3-b*3,f1:f[0],f2:f[1],f3:f[2],f4:f[3],bell:b*22,ruff:b*.6,eyes:'calm',tw:k*.4,size:.5+u*.4}};
  const GAL=k=>{const a=k*1.35,c=Math.cos(a),s=Math.sin(a);return{by:2+Math.max(0,s)*5,pitch:c*8,f1:[-13*c-4,Math.max(0,s)*9+1],f3:[-13*Math.cos(a-.5)-4,Math.max(0,Math.sin(a-.5))*9+1],f2:[13*c+2,Math.max(0,-s)*9+1],f4:[13*Math.cos(a+.5)+2,Math.max(0,-Math.sin(a+.5))*9+1],bell:s*50,ruff:1.6,tail:20,tw:k*2}};
  const TINK=23,GROW=30,HITH=40,GO=24,HITC=28,BACK=40,DROPA=21,OFF=42;
  const LOW={nk:-94,nl:23,ha:-74,by:-7,pitch:-9,eyes:'stern',mouth:'line',ear:24,f1:[-7,0],f2:[5,0],f3:[-3,0],f4:[8,0],tail:24};
  const HIT={pitch:11,by:2,bx:5,nk:-4,ha:34,eyes:'hurt',mouth:'open',ear:40,lit:.05,f1:[-9,11],f3:[-6,16],f2:[2,0],f4:[-2,0],bell:-60,ruff:-1.6,tail:40};
  const lamp=k=>{ // where the bored light is: out of the tree, round, down on the nose, and back
    const g=geo(B0),a=g.lamps[1],n=[g.nose[0]-1,g.nose[1]-4];if(k<12)return null;if(k<38){const u=ss((k-12)/26),w=Math.sin(u*3.14),t=(k-12)*.36;return[mix(a[0],n[0],u)-w*16+Math.cos(t)*w*9,mix(a[1],n[1],u)+Math.sin(t)*w*9]}if(k<62)return[n[0],n[1]+Math.sin(k*.4)*.5];if(k<78){const u=ss((k-62)/16),w=Math.sin(u*3.14);return[mix(n[0],a[0],u)-w*20,mix(n[1],a[1],u)+w*3]}return null};
  MONSTERS.crystalstag=boss4(draw,B0,{
    arrive:[[WALKER,WALK,1],[k=>({by:-2,nk:-42,bell:[18,-12,6,0][Math.min(3,k)],eyes:'shut',lit:.4,ruff:0}),5,2],[k=>({nk:-37,ha:5,eyes:k<5?'shut':'open',lit:1,race:k<9?k+1:0,ear:k%4<2?8:0,by:0,tw:k*.5}),10,4],[{},6,5]],
    idle:[[(k,u)=>{const b=Math.sin(u*TAU_*2),on=k>=38&&k<62,near=k>=30&&k<62;return{by:b*.9,nk:-40+b*1.4-(near?ss((k-30)/8)*5:0)+(k>=62?-5*(1-ss((k-66)/8)):0),ha:-b*1.2+(k>=54&&k<60?6:0)-(k>=60&&k<64?5:0),eyes:k<4?'shut':k<14?'calm':on?(k<42?'nose':k<46?'shut':k<62?'nose':'calm'):k<38?'open':k<70?'open':k<76?'happy':'calm',mouth:k>=58&&k<64?'blow':k>=68&&k<80?'smile':'line',ear:k>=16&&k<26&&k%5<2?16:k>=39&&k<42?24:0,tail:k%28<4?18:0,bell:b*8,ruff:b*.5,out:k>=12&&k<78?1:-1,tw:u*TAU_*4,lit:.8}},84,2]],
    // the ground answers
    hoof:[[(k,u)=>({f1:[-7*ss(u),17*ss(u)],nk:-40+5*ss(u),ha:4*ss(u),by:ss(u)*.6,pitch:3*ss(u),eyes:k<8?'open':'calm',lit:.8+u*.3,tw:k*.5,bx:u*2}),13,2],[k=>({f1:[-7,18+(k%4<2?0:.6)],nk:-35,ha:4,by:.6,pitch:3,bx:2,eyes:'shut',lit:1.1,race:k+1,tw:k}),TINK-13,1],[{f1:[-5,0],nk:-46,ha:-6,by:-1,pitch:-1,eyes:'shut',bell:14,lit:1.2},2,1],[k=>({f1:[-5,0],nk:-46,ha:-6,by:-1,pitch:-1,eyes:'shut',bell:[-9,6,-3,0,0][Math.min(4,k)],lit:.5,ear:k===3?18:0}),GROW-TINK-2,2],
      [k=>({f1:[-4,0],nk:-36,ha:2,eyes:'stern',lit:1.2,race:k+1,ruff:1.4,ear:14,bell:k%2?6:-6,by:k%2*.6}),HITH-GROW+4,2],[k=>({f1:[-2,0],nk:-34,ha:6,eyes:k<5?'shut':'calm',lit:.9}),9,3],[{},7,5]],
    // out on the left, in from the right
    charge:[[{...LOW,nk:-70,ha:-40,by:-4,lit:.4},5,4],[k=>({...LOW,race:k+1,lit:1.2,bx:3+(k%2)*.6,f1:k>=3&&k<12?[-7+((k-3)%5<3?9:-3),(k-3)%5<3?6:0]:[-7,0],bell:k%2?14:-14}),12,3],[k=>({...LOW,bx:11,by:-11,pitch:-6,race:k*2+12,lit:1.3,f1:[-14,0],f2:[8,0],f3:[-9,0],f4:[12,0],ruff:-1,eyes:'shut'}),GO-17,3],
      [k=>({...LOW,...GAL(k),nk:-90,ha:-68,pitch:-3+GAL(k).pitch*.4,race:k*3+1,lit:1.3,dx:-[8,26,50,78,108,140,174,206][Math.min(7,k)],size:.8}),8,1],[{gone:1,size:.01},BACK-GO-8],
      [(k,u)=>({...GAL(k*.8),nk:-46,ha:4,eyes:'calm',dx:100*Math.pow(1-u,1.5),lit:.9,size:.9}),12,1],[k=>({pitch:-6,by:-4,bx:-3,nk:-22,ha:10,f1:[-12,0],f3:[-15,0],f2:[-5,0],f4:[-9,0],eyes:'shut',ruff:-1.5,bell:40-k*9,tail:-10}),4,2],[k=>({nk:-34,ha:4+wob(k,5),eyes:'shut',bell:wob(k,20),ruff:wob(k,1),mouth:'smile'}),5,2],[{},5,4]],
    hurt:[[HIT,6,1],[{pitch:-4,by:-4,bx:3,nk:-62,ha:-14,eyes:'shut',ear:30,lit:.15,f1:[-9,0],f3:[-5,0],bell:30,ruff:1},4,2],[k=>({nk:-44,lit:.3+k*.2,eyes:'shut',bell:-12}),3,2],[{},4,3]],
    // the tree comes off
    escape:[[HIT,5,1],[{nk:-84,ha:-34,by:-7,pitch:-8,eyes:'shut',lit:.5,ear:20,f1:[-6,0],f3:[-3,0],f2:[4,0]},7,4],[k=>({nk:-82+wob(k,5),ha:-34+wob(k,13),by:-7,pitch:-8,eyes:'hurt',lit:.6,ear:20+wob(k,20),f1:[-6,0],f3:[-3,0],f2:[4,0],bell:wob(k,40),ruff:wob(k,2)}),DROPA-12,1],
      [k=>({horns:0,nk:[-60,-20,-14,-18][Math.min(3,k)],ha:[0,22,14,8][Math.min(3,k)],by:k<2?1:3,pitch:3,eyes:'wide',mouth:'open',ear:-16,bell:-30+k*8}),8,1],[k=>({horns:0,nk:-26,ha:4+(k<5?-14:12)*(k%5<4?1:0),eyes:k<9?'open':'happy',mouth:k<9?'line':'smile',ear:wob(k>>1,14)}),11,3],
      [(k,u)=>({horns:0,nk:-24,ha:10,eyes:'happy',mouth:'open',y:Math.sin(u*3.14)*15,air:1,f1:[-6,8],f2:[3,9],f3:[-2,11],f4:[-2,7],pitch:7,ear:-20,bell:40,tail:30,size:.8}),6,1],[k=>({horns:0,by:-6,nk:-44,eyes:'happy',mouth:'smile',f1:[-5,0],f2:[5,0],fx:[1,.5,-.3,-1][Math.min(3,k)]}),4,1],
      [(k,u)=>{const t=(k%9)/9,h=Math.sin(t*3.14),n=Math.floor(k/9);return{horns:0,fx:-1,dx:120*Math.pow(u,1.25),y:h*(17-n),air:h>.1?1:0,by:h<.2?-5:2,pitch:t<.45?14:t<.75?-2:-13,nk:-26,ha:8,eyes:'happy',mouth:'open',f1:h<.15?[-3,0]:[-12*Math.cos(t*3.14)-2,8],f3:h<.15?[2,0]:[-12*Math.cos(t*3.14)+2,11],f2:h<.15?[3,0]:[13*Math.cos(t*3.14),8],f4:h<.15?[-2,0]:[13*Math.cos(t*3.14)-4,5],bell:h*50-20,ear:-24+h*40,tail:40*h,ruff:1,size:.7}},26,1],[{gone:1,size:.01},6]]
  },{hits:{hoof:HITH,charge:HITC},shake:{hoof:HITH,charge:HITC},gone:92});
  const M=MONSTERS.crystalstag,Q=M.moves;M.base=B0;
  // ---- light, crystal and snow
  const atp=(mv,k)=>Q[mv][mv==='idle'?((Math.floor(k)%84)+84)%84:Math.max(0,Math.min(Q[mv].length-1,Math.floor(k)))][0];
  const spike=(p,x,y,h,w,a,R=C.cry)=>{if(h<2)return;const c=Math.cos(rad(a)),s=Math.sin(rad(a));for(let j=-1;j<=h+1;j+=.7){const u=j/h,W=u<.62?w*(.8+u*.32):w*(1-(u-.62)/.38);for(let i=-W-1.2;i<=W+1.2;i+=.7){const e=Math.abs(i)>W||j>h;const X=x+c*j-s*i,Y=y+s*j+c*i;if(Y>GY+5)continue;p(X,Y,e?'#17407c':R[i*(s<0?1:-1)*-1>W*.42?1:Math.abs(i+W*.1)<.5?3:i*(s<0?1:-1)<-W*.3?3:2])}}};
  const spark=(p,x,y,b)=>{const c=WARM;p(x,y,c[3]);for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])p(x+u,y+v,c[b>.7?3:2]);for(const[u,v]of[[2,0],[-2,0],[0,2],[0,-2],[1,1],[1,-1],[-1,1],[-1,-1]])p(x+u,y+v,c[1]);if(b>.5)for(const[u,v]of[[3,0],[-3,0],[0,3],[0,-3]])p(x+u,y+v,c[0])};
  // the steps of the stairs: [x, height, when it is stood on, when it is left]
  const PADS=(()=>{const o=[];for(let i=0;i<4;i++){let was=null;for(let t=0;t<=WALK*4;t++){const s=t/WALK/4*WAY,g=gait(i,s);if(g.lift===0){if(!was||was.n!==g.n){was={n:g.n,x:XF[i]+WAY-g.w,h:down(g.w),a:t/4,b:t/4,i};if(was.h>2)o.push(was)}else was.b=t/4}}}return o})();
  const chip=(p,k,x,y,n,seed,sp=3)=>{if(k<0||k>13)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*TAU_,v=sp*(.4+fxRand(i,seed+1)*.8),X=x+Math.cos(a)*v*k,Y=y+Math.sin(a)*v*k*.7-1.6*k*(sp/3)+.3*k*k;if(Y>GY+4||k>7+fxRand(i,seed+2)*6)continue;const c=C.cry[(i+k)%3===0?3:i%3===1?2:1];p(X,Y,c);p(X+((i+k)%2),Y+1,c);if(i%3===0){p(X+1,Y,C.cry[3]);p(X,Y-1,C.cry[2])}}};
  const TREEF=[([x,y])=>{const q=turn([x*.95,y*.95],-30);return[q[0]+1,q[1]-2]},([x,y])=>{const q=turn([x*.95,y*.95],-30);return[-q[0]-2,q[1]-1]},([x,y])=>{const q=turn([x*.8,y*.9],-52);return[q[0],q[1]-3]}],TLAMPS=TREEF.slice(0,2).flatMap(f=>TIPS.map(f));
  const tree=()=>kept('standing',()=>{const T=quick(pxSheet(130,130));horn(T,65,90,TREEF[2],C.cfar,1);horn(T,65,90,TREEF[1],C.cry,1.15);horn(T,65,90,TREEF[0],C.cry,1.25);return T});
  const treeAt=(p,x,y,k)=>{const A=tree().g;A.forEach((r,j)=>r.forEach((c,i)=>{if(!c)return;const X=x+i-65,Y=y+j-90;if(Y<GY+3)p(X,Y,c)}));A.forEach((r,j)=>r.forEach((c,i)=>{if(c||!(r[i+1]||r[i-1]||(A[j+1]||[])[i]||(A[j-1]||[])[i]))return;const Y=y+j-90;if(Y<GY+3)p(x+i-65,Y,'#17306a')}));TLAMPS.forEach(([a,b],i)=>spark(p,Math.round(x+a),Math.round(y+b),.5+.5*Math.sin(k*.3+i*1.9)))};
  BOSS_BACK.crystalstag=function(p,mv,k){if(mv==='arrive')for(const q of PADS){if(k<q.a-4||k>q.b+1)continue;const g=cl((k-q.a+4)/3.5),w=8.5*g,y=GY-q.h;for(let i=-Math.ceil(w);i<=w;i++){const d=(1-Math.abs(i)/(w+.5))*7*g+1;for(let j=0;j<d;j++)p(q.x+i,y+j,j===0?'#ffffff':j===1?C.cry[2]:i<-w*.2?C.cry[2]:i<w*.35?C.cry[1]:C.cry[0]);p(q.x+i,y+d,'#17407c')}}
    if(mv==='charge'&&k>=GO&&k<GO+17)for(let i=0;i<15;i++){const x=150-i*11,h=k-GO-i*.5;if(h<0||h>13)continue;for(let j=0;j<3;j++)spike(p,x+j*3-3,GY+1,(9+fxRand(i*3+j,4)*13)*Math.min(1,h/2.5)*(h>9?1-(h-9)/4:1),2.4,-90+(j-1)*24+fxRand(i,j)*10)}};
  BOSS_FX.crystalstag=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=atp(mv,k),SN=BC.snow,g=geo(P),X=P.dx,Y=P.y;
    if(mv==='idle'){const q=((k%84)+84)%84,l=lamp(q);if(l){spark(p,Math.round(l[0]),Math.round(l[1]),q>=38&&q<62?.6+.4*Math.sin(q*.5):1);for(let i=1;i<6;i++){const o=lamp(q-i*1.2);if(o&&Math.hypot(o[0]-l[0],o[1]-l[1])>i)p(o[0],o[1],WARM[i<3?2:i<5?1:0])}}
      if(q>=60&&q<69)for(let i=0;i<9;i++){const u=(q-60)/9;p(g.nose[0]-3-u*22-i%3*4,g.nose[1]+(i-4)*(.5+u*1.3)-u*5,i%2?'#ffffff':'#c4d8f3')}
      if(q<8||q>76)glint(p,(q+8)%84,g.lamps[1][0],g.lamps[1][1],3,WARM)}
    if(mv==='arrive'){for(const q of PADS){const y=GY-q.h;if(k>=q.a&&k<q.a+5){ring(p,k-q.a,q.x,y+1,3,15,COLD,.3,5)}chip(p,k-q.b-1,q.x,y+3,11,q.i*9+q.n,1.6)}
      if(k<WALK)for(let i=0;i<10;i++){const t=(k*1.3+i*9)%40,x=X+130+i*7,y=GY-Y-8+t*.9;if(t<24&&y<GY)p(x,y,i%2?C.cry[2]:'#ffffff')}
      for(let i=0;i<3;i++)ring(p,k-WALK-5-i*3,g.hd[0]+10,g.hd[1]-22,8,60,i?COLD:WARM,.8,9);if(k>=WALK+5)for(let i=0;i<4;i++)glint(p,k-WALK-6-i*2,g.lamps[i*2][0],g.lamps[i*2][1],5,WARM)}
    if(mv==='hoof'){const fx=143-7,fy=GY-18;if(k>=6&&k<TINK)for(let i=0;i<12;i++){const u=((k*.08+i/12)%1),a=i*2.3,r=26*(1-u);p(fx+Math.cos(a)*r,Math.min(GY,fy+2+Math.sin(a)*r),C.cry[u>.5?3:2])}
      star(p,k-TINK,138,GY-1,6,COLD);ring(p,k-TINK,138,GY+2,3,22,COLD,.24,7);ring(p,k-TINK-2,138,GY+2,3,40,COLD,.24,9);
      // a little line of light runs to you along the snow
      if(k>=TINK+3&&k<GROW+2){const e=138-(k-TINK-2)*14;for(let x=Math.max(HX,e);x<138;x++)if(dz(x,1)>(x-e)/90)p(x,GY+2+Math.round(Math.sin(x*.4)),C.cry[x-e<12?3:2])}
      for(let i=0;i<10;i++){const t=GROW+i,x=127-i*9.6,h=k-t;if(h<0)continue;const big=i/9,die=k-HITH-10-i*.4,G=Math.min(1,[.5,1.12,1][Math.min(2,h)]);if(die<0){const n=i===9?0:3;for(let j=0;j<n;j++)spike(p,x+(j-1)*5,GY+3,(14+big*15+fxRand(i*3+j,2)*9)*G*(j===1?1.2:.75),3+big*1.3,-90+(j-1)*21+(fxRand(i,j)-.5)*12)}else if(i%2===0)chip(p,die,x,GY-14-big*8,13,i+30,2.4);if(h<4)star(p,h,x,GY-6,5,COLD);puff(p,h,x,GY,6,SN,i)}
      const h=k-HITH;if(h>=0){const G=[.55,1.14,1.02,1][Math.min(3,h)];if(h<11)for(const[a,b,l,w]of[[-13,-128,33,4.6],[17,-52,35,4.8],[-6,-108,50,6],[11,-72,54,6.2],[2,-91,66,7.4]])spike(p,HX+2+a,GY+4,l*G,w,b);star(p,h,HX+2,GY-26,30,COLD);ring(p,h,HX+2,GY+4,14,84,COLD,.22,10);for(const s of[-1,1])for(let i=0;i<2;i++)puff(p,h-i,HX+2+s*(20+i*10),GY+1,12,SN,s+i*3+4);bits(p,h,HX+2,GY-10,30,C.cry,{sp:4.4,up:3,seed:9});chip(p,h-11,HX+2,GY-30,46,77,4);chip(p,h-11,HX+2,GY-12,26,78,3)}}
    if(mv==='charge'){for(let i=0;i<4;i++)ring(p,k-6-i*4,g.hd[0]-14,g.hd[1]+4,8,46,i%2?WARM:COLD,.85,9);if(k>=5&&k<GO)for(let i=0;i<14;i++){const a=k*.4+i*.45,r=30+Math.sin(k*1.9+i)*3;if((i+k)%3)p(g.hd[0]-14+Math.cos(a)*r,g.hd[1]+4+Math.sin(a)*r*.8,i%2?WARM[2]:C.cry[3])}
      for(const t of[9,14])for(let i=0;i<3;i++)puff(p,k-t-i,144+i*8,GY,6+i,SN,t+i);
      star(p,k-GO+1,165,GY-6,16,SN);for(let i=0;i<4;i++)puff(p,k-GO-i*.6,172-i*16,GY,13-i,SN,i);
      if(k>=GO&&k<GO+8)for(let i=0;i<11;i++){const y=18+i*7,l=26+i*17%40;for(let q=0;q<l;q++)p(180+X+i%3*9+q,y,q<l*.3?'#ffffff':q<l*.65?C.cry[2]:C.cry[1])}
      const h=k-HITC;star(p,h,HX+6,GY-24,30,COLD);star(p,h-1,HX+2,GY-28,18,WARM);ring(p,h,HX+4,GY-22,10,64,COLD,.8,9);ring(p,h,HX+4,GY+3,12,80,SN,.2,10);bits(p,h,HX+6,GY-24,40,C.cry,{sp:6,up:2.4,seed:4,life:16});for(const s of[-1,1])puff(p,h,HX+4+s*20,GY,13,SN,s+8);
      for(let i=0;i<4;i++)puff(p,k-BACK-2-i*3,186-i*13,GY,7,SN,i+20);for(let i=0;i<4;i++)puff(p,k-BACK-12-i,136-i*5,GY,9-i,SN,i+30)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,132,GY-54,16,COLD);chip(p,k,138,GY-66,26,5,3.4);if(mv==='stun'&&k>4&&k<26)for(let i=0;i<4;i++){const a=k*.3+i*1.571;spark(p,Math.round(g.hd[0]+Math.cos(a)*22),Math.round(g.hd[1]-8+Math.sin(a)*6),.4)}}
    if(mv==='escape'){const f=k-DROPA,tx=113,ty=GY+1;if(f>=0){const b=f<3?(f-3)*9:[-2,1,0][Math.min(2,f-3)];treeAt(p,tx,ty+b*1.4,k);ring(p,f-3,tx,GY+3,8,52,SN,.22,9);for(const s of[-1,1])puff(p,f-3,tx+s*12,GY,10,SN,s+3);star(p,f-3,tx,GY-2,12,COLD);for(let i=0;i<3;i++)ring(p,f-5-i*4,tx,GY-22,8,46,i%2?WARM:COLD,.85,11);
        if(f>12)for(let i=0;i<7;i++){const t=(k*.7+i*11)%38;p(tx-16+i*9+Math.sin(t*.2+i)*3,GY-t*1.2,t>26?WARM[1]:WARM[2])}}
      if(k>=DROPA&&k<DROPA+7)for(let i=0;i<7;i++){const a=-2.7+i*.38,r=15+(k-DROPA)*1.4;for(let q=0;q<5;q++)p(g.hd[0]+Math.cos(a)*(r+q),g.hd[1]-6+Math.sin(a)*(r+q),q<3?'#ffffff':WARM[2])}
      puff(p,k-DROPA-19,150,GY,8);puff(p,k-DROPA-19,166,GY,8,SN,3);for(let i=0;i<4;i++){const t=DROPA+30+i*9-1,x=158+(i?120*Math.pow((i*9)/26,1.25):0);puff(p,k-t,x-8,GY,9,SN,i);puff(p,k-t,x+8,GY,8,SN,i+5);ring(p,k-t,x,GY+3,6,30,SN,.22,7)}}
  };
}
