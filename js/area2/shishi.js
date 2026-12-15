'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Lion dancer (stage 80): a red lacquered lion head on a long green cloth, and under the cloth two pairs of feet
// that belong to two dancers who would rather nobody knew. Drawn on a sheet the size of the fight picture, facing left.
const SHISHI_C={red:['#6e1626','#a8202e','#d83a3a','#ff7a5c'],gold:['#8a5212','#d08e1e','#ffcf48','#fff3a8'],fur:['#9aa0c4','#d2d8ee','#f4f6ff','#ffffff'],
  cloth:['#123d2c','#1d6140','#2f8a52','#56b86a'],pants:['#1a1f45','#2a3366','#3d4a8a','#5a6ab0'],tabi:['#9aa6c6','#cfd9ea','#f3f7fd','#ffffff'],
  happi:['#5e1420','#9a2234','#c8323c','#ee6a6a'],skin:['#a8603e','#d88a5e','#f4b48a','#ffd8b8'],straw:'#c9a24e',ink:'#1a1024',mouth:'#3a0c1a',tongue:'#e04a74'};
const SHISHI_HEAD={x:128,y:-50}; // the head's middle at rest, y counted up from the ground
const SHISHI_EYES={on:1,glare:1,wide:1,shut:1,spin:1};

// the head alone, on its own sheet, its middle at (100,56). jaw opens the lower jaw, eyes and brow set the face
function shishiHead(jaw,eyes,t){
  const C=SHISHI_C,H=bossSheet(),cx=100,cy=56;
  // the white mane behind, in tufts
  H.blob([[cx+13,cy-2,11,16,C.fur],[cx+17,cy+9,8,9,C.fur,2]],1);
  for(const[a,b,l,g]of[[20,-14,9,-40],[24,-5,9,-5],[24,6,9,20],[19,16,9,55],[12,20,8,85],[16,-18,8,-70]])H.shard(cx+a-4,cy+b,l,7,g,C.fur,0);
  // the inside of the mouth shows when the jaw drops
  if(jaw>1){H.blob([[cx-14,cy+9,12,2+jaw*.45,{0:C.mouth,1:C.mouth,2:'#5a1428',3:'#5a1428'}]],0);H.blob([[cx-12,cy+9+jaw*.35,6,2.4,[C.tongue,C.tongue,'#ff7f9c','#ff7f9c']]],0)}
  // the lower jaw on its hinge, with gold teeth and a white beard
  const J=bossSheet();J.blob([[cx-11,cy+11,13,4.2,C.red,1]],1);J.blob([[cx-6,cy+16,9,4,C.fur],[cx-14,cy+15,6,3.4,C.fur]],1);
  for(const[a,l]of[[-10,6],[-4,7],[-15,5],[2,5]])J.shard(cx+a,cy+18,l,5,95,C.fur,0);
  for(let i=0;i<6;i++){const X=cx-22+i*4;J.part([[X,cy+7,C.gold[3]],[X+1,cy+7,C.gold[2]],[X,cy+8,C.gold[2]],[X+1,cy+8,C.gold[1]]],0)}
  H.lay(J,-jaw*1.9,cx+3,cy+9,1);
  // the head: a round red crown and a big snout
  H.blob([[cx+1,cy-5,17,13,C.red,1],[cx-12,cy+3,13,8,C.red,3],[cx-24,cy,6,5.5,C.red,5]],1,(x,y,t)=>(x+y*2)%23===0&&t===2?C.red[3]:null);
  // upper teeth, then the gold nose and its nostrils
  for(let i=0;i<6;i++){const X=cx-23+i*4;H.part([[X,cy+10,C.gold[2]],[X+1,cy+10,C.gold[1]],[X,cy+11,C.gold[1]],[X+1,cy+11,C.gold[0]]],0)}
  H.blob([[cx-26,cy-1,5,4.2,C.gold]],1).part([[cx-28,cy+1,C.ink],[cx-27,cy+1,C.ink],[cx-24,cy+1,C.ink]]);
  // gold ears and a jewel on the brow
  H.shard(cx+9,cy-14,8,7,-60,C.gold,1).shard(cx+2,cy-17,6,6,-80,C.gold,1);H.blob([[cx-4,cy-17,3,3,C.gold]],1);
  // eyes: gold, bulging, the near one bigger
  const eye=(x,y,r)=>{H.blob([[x,y,r,r*.85,C.gold]],1);const k={k:C.ink,w:'#ffffff'};
    if(eyes==='shut')H.part(Array.from({length:r*2-1},(_,i)=>[x-r+1+i,y+Math.round(Math.abs(i-r+1)*.25),C.ink]));
    else if(eyes==='spin'){for(let i=0;i<12;i++){const a=t*.9+i*.55,d=.4+i*.33;H.part([[x+Math.cos(a)*d,y+Math.sin(a)*d*.85,C.ink]])}}
    else{const s=eyes==='wide'?1:2;H.part(Array.from({length:s*s+(s>1?2:0)},(_,i)=>[x-2+(i%(s+1)),y-(eyes==='glare'?0:1)+Math.floor(i/(s+1)),C.ink]));H.part([[x-1,y-r+2,k.w],[x,y-r+2,k.w]]);
      if(eyes==='glare')H.part(Array.from({length:r*2+1},(_,i)=>[x-r+i,y-r+1+Math.round(i*.25),C.red[1]]))}};
  eye(cx+4,cy-6,4);eye(cx-8,cy-5,5);
  // bushy white brows
  const lift=eyes==='wide'?-2:eyes==='glare'?1:0;H.blob([[cx-8,cy-12+lift,7,3.2,C.fur],[cx+5,cy-13+lift,6,2.8,C.fur]],1);
  for(const[a,b]of[[-13,-13],[-8,-15],[-3,-14],[2,-16],[7,-15]])H.shard(cx+a,cy+b+lift,6,4,eyes==='glare'?20:-50,C.fur,0);
  return H;
}
// copy a sheet's picture onto S, its point (ox,oy) going to (x,y), turned a degrees, and sx times as wide (minus = facing the other way)
function shishiPut(S,H,ox,oy,x,y,a=0,sx=1,sep=1){
  const r=rad(a),c=Math.cos(r),s=Math.sin(r),o=[],ax=Math.abs(sx)<.2?.2*Math.sign(sx||1):sx;
  for(let j=-46;j<=46;j++)for(let i=-48;i<=48;i++){const u=(i*c+j*s)/ax,v=-i*s+j*c,X=Math.round(ox+u),Y=Math.round(oy+v),q=H.g[Y]&&H.g[Y][X];if(q)o.push([x+i,y+j,q])}
  return S.part(o,sep);
}
// the cloth: from its front (F, top fy) to its tail T, a long hump with a ragged hem. Swirls in white.
function shishiCloth(S,F,fy,T,top,hem,flare,rip){
  const C=SHISHI_C,o=[],dir=T>=F?1:-1,L=Math.abs(T-F)||1,lo=Math.min(F,T)-flare*.6,hi=Math.max(F,T)+flare*.6;
  for(let x=Math.floor(lo);x<=hi;x++){
    let u=(x-F)*dir/L;const out=u<0?-u*L:u>1?(u-1)*L:0;u=Math.max(0,Math.min(1,u));const d0=u*L,d1=(1-u)*L,taut=Math.max(0,L-62)/90;
    let ty=fy+(top+taut*8-fy)*Math.sin(Math.min(1,d0/16)*1.57)-3*Math.sin(u*3.14)*(1-taut);if(d1<12)ty+=((12-d1)/12)**2*22;ty+=out*.9;
    const hf=fy+26;let hb=hf+(hem-hf)*Math.min(1,d0/18)+Math.sin(x*.42+rip*.7)*1.4+flare*.35-out*.4;if(d1<6)hb-=(6-d1)*3;
    hb-=Math.min(1,taut)*Math.sin(u*3.14)*22;hb=Math.max(hb,ty+12);
    for(let y=Math.round(ty);y<=hb;y++){
      const v=(y-ty)/Math.max(1,hb-ty),fold=Math.sin((x+rip*2.2)*.33),l=.55-v*.75+fold*.32-(u>.85?.3:0),t=y===Math.round(ty)?3:l>.5?3:l>.1?2:l>-.3?1:0;
      // karakusa: little spirals in rows
      const px=x+rip*1.6,cy=Math.floor(y/11),cx2=Math.floor((px+(cy%2)*7)/14),lx=px+(cy%2)*7-cx2*14-7,ly=y-cy*11-5.5,r=Math.hypot(lx,ly*1.15),an=Math.atan2(ly,lx);
      const sw=r<6&&Math.abs(r-(1+(an+Math.PI)/(2*Math.PI)*4.2))<.62;
      o.push([x,y,sw?(t>1?'#eef7ea':'#a9cdb4'):C.cloth[t]])}}
  return S.part(o,1);
}
// one leg of a dancer under the cloth: navy trousers, a white tabi, a straw sandal
function shishiLeg(S,x,top,lift,G){
  const C=SHISHI_C,fy=G-2-lift;S.limb([x,top],[x-1,fy-3],7,5.4,C.pants,1);S.blob([[x-2,fy-1,4,2.6,C.tabi]],1);
  S.part([[x-6,fy+2,C.straw],[x-5,fy+2,C.straw],[x-4,fy+2,'#e2c070'],[x-3,fy+2,C.straw],[x-2,fy+2,C.straw],[x-1,fy+2,C.straw],[x,fy+2,'#8a6a2a']]);
}
// a dancer, out from under the cloth: face 1 = right, -1 = left. arms 0 down, 1 up in a panic, 2 holding the head up, 3 scratching
function shishiDancer(S,x,face,ph,arms,G,hop=0){
  const C=SHISHI_C,f=face<0?-1:1,y0=G-hop,hip=[x,y0-13];
  for(const s of[1,-1]){const sw=Math.sin(ph+(s>0?0:3.14)),fx=x+sw*5*f,ly=Math.max(0,-Math.cos(ph+(s>0?0:3.14)))*3*(ph?1:0);
    S.limb(hip,[fx,y0-3-ly],4.4,3.8,C.pants,1);S.blob([[fx+f*1.5,y0-2-ly,3.4,2.2,C.tabi]],1);S.part([[fx-2,y0-ly,C.straw],[fx-1,y0-ly,C.straw],[fx,y0-ly,C.straw],[fx+1,y0-ly,C.straw],[fx+2,y0-ly,C.straw],[fx+3*f,y0-ly,C.straw]])}
  const sh=[x+f*1,y0-25],arm=(s,h)=>{const e=[(sh[0]+h[0])/2+s,(sh[1]+h[1])/2+2];S.limb([sh[0]+s*2,sh[1]+1],e,3.4,3,C.happi,1).limb(e,h,3,2.6,C.happi,0).blob([[h[0],h[1],1.8,1.8,C.skin]],0)};
  const hand=arms===1?[[x-7,y0-37-Math.sin(ph*2)*2],[x+7,y0-36+Math.sin(ph*2)*2]]:arms===2?[[x-4,y0-40],[x+5,y0-40]]:arms===3?[[x-f*5,y0-31],[x+f*6,y0-16]]:[[x-f*4-Math.sin(ph)*4,y0-14],[x+f*5+Math.sin(ph)*4,y0-15]];
  arm(-f,hand[0]);
  S.limb([x,y0-12],[x+f,y0-24],10,9,C.happi,1);S.part(Array.from({length:10},(_,i)=>[x+f*(i*.3-2)+f*2,y0-24+i,'#ffffff']));
  // head: hair, a white headband with its tails flying, a face that has had a shock
  const hx=x+f*2,hy=y0-31;S.blob([[hx,hy,6.5,6.2,C.skin]],1);S.blob([[hx-f*1.5,hy-5,6.6,3,['#141020','#241c34','#3a2e52','#3a2e52']]],0);
  S.part(Array.from({length:14},(_,i)=>[hx-7+i,hy-3,i%5?'#ffffff':'#d2d8ee'])).limb([hx-f*7,hy-3],[hx-f*12,hy-5+Math.sin(ph*2)],1.6,1.4,C.fur).limb([hx-f*7,hy-3],[hx-f*11,hy-1+Math.sin(ph*2+1)],1.6,1.4,C.fur);
  S.part([[hx+f*3,hy,C.ink],[hx+f*3,hy+1,C.ink],[hx-f*1,hy,C.ink],[hx-f*1,hy+1,C.ink],[hx+f*5,hy+2,'#f08a7a']]);
  if(arms===1)S.part([[hx+f*1,hy+3,C.mouth],[hx+f*2,hy+3,C.mouth],[hx+f*1,hy+4,C.mouth],[hx+f*2,hy+4,C.mouth]]);else S.part([[hx,hy+4,C.ink],[hx+f*1,hy+4,C.ink],[hx+f*2,hy+3,C.ink]]);
  arm(f,hand[1]);
}
function shishiDraw(p){
  const{head=[0,0],ha=0,jaw=0,eyes='on',crouch=0,rip=0,flare=0,spin=0,feet=[0,0,0,0],off=0,d1x=140,d2x=178,d1f=-1,d2f=1,d1p=0,d2p=0,d1a=0,d2a=0,cl=0,hop=0,t=0}=p;
  const S=bossSheet(),G=BG_,top=G-60+crouch,hem=G-16+crouch*.5,c=Math.cos(spin),sn=Math.sin(spin),cx=152;
  const H=shishiHead(jaw,eyes,t);
  if(off>0){ // the cloth slips off backwards and falls in a heap, or is carried away
    const A=Math.round(d1a),B=Math.round(d2a);
    if(cl>.5){const hx=d2x-d2f*2,hy=G-26,o=[];for(let i=0;i<44;i++){const X=hx-d2f*i,w=Math.sin(i*.25-t*.8)*(2+i*.12);for(let j=-5-i*.12;j<=5+i*.1;j++){const v=j/(5+i*.12),fold=Math.sin(i*.4-t*.6+j*.2);o.push([X,hy+i*.32+j+w,SHISHI_C.cloth[fold>.4?3:fold>-.2?2:1]])}}S.part(o,1)}
    else{const lay=Math.min(1,off),sl=lay*16;shishiCloth(S,138+sl,top+(G-14-top)*lay,196+sl*.4,top+(G-12-top)*lay,hem+(G-hem)*lay*.6,lay*8,rip+lay*4)}
    if(A<2)shishiPut(S,H,100,56,SHISHI_HEAD.x+head[0],G+SHISHI_HEAD.y+head[1],ha,1);
    shishiDancer(S,d1x,d1f,d1p,A,G,hop);shishiDancer(S,d2x,d2f,d2p,B,G,hop*.7);
    if(A>=2)shishiPut(S,H,100,56,d1x+(d1f<0?-1:1)*2,G-48,0,d1f<0?1:-1);
    return clipGround(S).done();
  }
  // the head goes round its middle while the lion spins
  const hx=spin?cx-24*c:SHISHI_HEAD.x+head[0],hy=G+SHISHI_HEAD.y+head[1]+crouch*.8,behind=spin&&sn<-.25;
  const F=spin?hx+11*Math.sign(c||1)*Math.max(.4,Math.abs(c)):hx+10,T=spin?cx+Math.sign(c||1)*Math.max(24,Math.abs(c)*44):196;
  if(behind)shishiPut(S,H,100,56,hx,hy,ha,c);
  // the feet: front pair under the head's dancer, back pair at the tail
  const lx=spin?[-14,-7,16,23].map(d=>cx+d*c):[F-4,F+4,174,182];
  [1,3,0,2].forEach(i=>shishiLeg(S,lx[i],hem-4,feet[i],G));
  shishiCloth(S,F,hy-6,T,top,hem,flare,rip);
  if(!behind)shishiPut(S,H,100,56,hx,hy,ha,spin?c:1);
  return clipGround(S).done();
}

// ---- moves
const SHISHI0={dx:0,y:0,head:[0,0],ha:0,jaw:0,crouch:0,rip:0,flare:0,spin:0,feet:[0,0,0,0],off:0,d1x:140,d2x:178,d1f:-1,d2f:1,d1p:0,d2p:0,d1a:0,d2a:0,cl:0,hop:0,t:0,eyes:'on'};
const shishiStep=(k,n=6,h=4)=>{const q=Math.sin(k/n*Math.PI);return[Math.max(0,q)*h,Math.max(0,-q)*h,Math.max(0,-q)*h,Math.max(0,q)*h]};
const SHISHI_HIT={dx:6,head:[10,-8],ha:24,jaw:10,eyes:'spin',crouch:2,feet:[0,3,0,0]};
// the escape, in ticks: hit, wobble, slip, shock, run apart, look back, come back, pick up, run off
const SHISHI_ESC=[5,10,8,7,14,7,12,5,26];
MONSTERS.shishi=boss4(shishiDraw,SHISHI0,{
  arrive:[[(k,u)=>({dx:112*(1-u),feet:shishiStep(k,5,5),head:[0,Math.abs(Math.sin(k*.6))*-4],ha:Math.sin(k*.6)*9,rip:k*.6,jaw:k%10<3?4:0,t:k}),36],
    [{jaw:11,head:[-4,-4],ha:-10,eyes:'wide'},3,2],[{jaw:0,head:[-2,0],ha:2},3,1,'in'],[{jaw:11,head:[-5,-5],ha:-12,eyes:'wide'},3,2],[{jaw:0,crouch:3,ha:4,eyes:'glare'},3,1,'in'],[{eyes:'glare'},8,5],[{},4,4]],
  idle:[[(k,u)=>{const s=Math.sin(u*TAU_);return{head:[s*2,Math.sin(u*TAU_*2)*1.5],ha:s*6+(k>20&&k<34?8:0),crouch:Math.sin(u*TAU_*2)*.8+.8,rip:k*.35,eyes:[12,13,58,59].includes(k)?'shut':'on',jaw:k>=44&&k<47?9:k>=50&&k<52?6:0,feet:k>36&&k<44?[0,0,2,0]:[0,0,0,0],t:k}},70]],
  chomp:[[{crouch:7,head:[7,7],ha:12,jaw:3,eyes:'glare'},9,5],[k=>({crouch:7,head:[7+wob(k,1),7],ha:12,jaw:3,eyes:'glare',feet:[0,0,wob(k,1)+1,0]}),4],
    [{head:[-84,12],ha:-8,jaw:15,crouch:2,eyes:'wide',feet:[3,0,0,4]},4,4,'in'],[{head:[-88,15],ha:-2,jaw:0,eyes:'glare'},2,1,'in'],
    [k=>({head:[-87+wob(k,1),15],jaw:k%4<2?9:0,eyes:'glare',ha:k%4<2?-6:0}),8],[{head:[6,-3],ha:8,jaw:7,eyes:'on'},6,5],[k=>({jaw:k%4<2?6:0,ha:k%4<2?-4:2}),6],[{},5,4]],
  dance:[[{crouch:5,ha:-12,head:[3,3],jaw:7,eyes:'glare'},7,4],
    [(k,u)=>({spin:TAU_*2*(u*u*.4+u*.6),flare:Math.min(1,u*2.5)*11,rip:k*2.5,y:Math.abs(Math.sin(k*.5))*3,feet:shishiStep(k,3,5),jaw:k%6<3?9:0,eyes:'wide',crouch:1,t:k}),30],
    [{spin:TAU_*2,y:20,crouch:-3,flare:7,jaw:13,ha:-10,head:[-2,-3],feet:[7,7,7,7],eyes:'wide',rip:80},6,5],
    [{spin:TAU_*2,y:0,crouch:9,flare:13,jaw:0,ha:6,eyes:'glare',feet:[0,0,0,0],rip:84},3,3,'in'],
    [k=>({spin:TAU_*2,crouch:9-k,flare:12-k*1.4,jaw:k%4<2?8:0,eyes:'glare',rip:84+k}),8],[{spin:TAU_*2,eyes:'on'},6,4]],
  hurt:[[SHISHI_HIT,6,1],[{head:[-3,2],ha:-7,eyes:'spin',jaw:3,t:6},5,3],[{t:10},4,4]],
  escape:[[SHISHI_HIT,5,1],
    [(k,u)=>({head:[Math.sin(k*.9)*4,2],ha:Math.sin(k*.9)*16,eyes:'spin',jaw:k%4<2?7:2,t:k}),10],
    [(k,u)=>({off:Math.max(.02,u),head:[-10*u,34*u*u],ha:-22*u,eyes:'spin',t:k}),8],
    [(k,u)=>({off:1,head:[-10,34],ha:-22,eyes:'shut',d1a:1,d2a:1,hop:Math.sin(Math.min(1,u*2)*3.14)*7}),7],
    [(k,u)=>({off:1,head:[-10,34],ha:-22,eyes:'shut',d1a:1,d2a:1,d1x:140-62*u,d2x:178+46*u,d1f:-1,d2f:1,d1p:k*1.1,d2p:k*1.1+1}),14],
    [k=>({off:1,head:[-10,34],ha:-22,eyes:'shut',d1a:3,d2a:3,d1x:78,d2x:224,d1f:1,d2f:-1}),7],
    [(k,u)=>({off:1,head:[-10,34],ha:-22,eyes:'shut',d1a:3,d2a:0,d1x:78+30*u,d2x:224-40*u,d1f:1,d2f:-1,d1p:k*.8,d2p:k*.8+1}),12],
    [(k,u)=>({off:1,cl:k>1?1:0,d1a:2,d2a:0,d1x:108,d2x:184,d1f:1,d2f:1,eyes:'shut',hop:Math.sin(u*3.14)*3}),5],
    [(k,u)=>({off:1,cl:1,d1a:2,d2a:0,d1x:108+130*u*u,d2x:184+120*u*u,d1f:1,d2f:1,d1p:k*1.2,d2p:k*1.2+1,eyes:'shut',t:k}),26]]
},{hits:{chomp:19,dance:49},shake:{arrive:39,chomp:19,dance:46},gone:90});

// ---- what the moves throw about: confetti, paper streamers, drumbeats, wind
const SHISHI_CONF=['#ff5a6e','#ffd23e','#ffffff','#5cd68a','#ff9ad0','#6ab8ff'];
function shishiConfetti(p,k,x,y,n,seed,o={}){const{sp=3,up=3,life=26,dir=0,wide=1}=o;if(k<0||k>life+8)return;
  for(let i=0;i<n;i++){const r=j=>fxRand(i+seed*53,j),a=r(1)*6.283,v=sp*(.4+r(2)*.8),end=life*(.6+r(3)*.4);if(k>end)continue;
    const vy=Math.min(k*.55,6),X=x+Math.cos(a)*v*Math.min(k,8)*wide+dir*k+Math.sin(k*.4+i)*2,Y=Math.min(GY+2,y+Math.sin(a)*v*Math.min(k,6)*.6-up*Math.min(k,7)+Math.max(0,k-7)*(.5+r(4)*.5)),c=SHISHI_CONF[i%6];
    p(X,Y,c);if((k+i)%3)p(X+1,Y,c);else p(X,Y+1,c)}}
function shishiStreamer(p,k,x,y,a,seed,len=26){if(k<0||k>24)return;const L=Math.min(len,k*4),c=SHISHI_CONF[seed%6],fade=k>16?(k-16)/8:0;
  for(let i=0;i<L;i++){if(fxRand(i,seed)<fade)continue;const q=a+Math.sin(i*.28+k*.4+seed)*.5,X=x+Math.cos(a)*i+Math.cos(q)*Math.sin(i*.3)*3,Y=y+Math.sin(a)*i+i*i*.012*k*.2+Math.sin(i*.3+k*.5)*2;p(X,Y,c);p(X,Y+1,i%4?c:'#ffffff')}}
function shishiClack(p,k,x,y){if(k<0||k>4)return;const r=[3,6,7,5,3][k];for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1.4],[0,1.4]])for(let d=r-3;d<r;d++)p(x+a*d,y+b*d,k<2?'#ffffff':'#ffe27a')}
BOSS_FX.shishi=function(p,mv,k,F){const{puff,star,bits,ring}=F,x=MON_AT_;
  if(mv==='arrive'){for(let i=0;i<7;i++)puff(p,k-i*5,x+86-i*15,GY,5,BC.snow,i);shishiClack(p,k-39,102,GY-44);shishiClack(p,k-45,99,GY-45);shishiConfetti(p,k-45,100,GY-50,22,3,{sp:2.6,up:2.4})}
  if(mv==='idle'){const q=k%70;shishiClack(p,q-46,100,GY-44)}
  if(mv==='chomp'){puff(p,k-9,x-30,GY,8);puff(p,k-9,x+30,GY,7,BC.snow,3);
    if(k>=13&&k<17)for(let i=0;i<7;i++)for(let q=0;q<22;q++)p(x-30-(k-13)*20+q+i*3,GY-62+i*6,q<8?'#ffffff':'#f4c8d8');
    star(p,k-19,HX+10,GY-36,18,BC.gold);ring(p,k-19,HX+10,GY-36,6,36,BC.gold,.9,7);bits(p,k-19,HX+10,GY-36,20,['#6e1626','#d83a3a','#ffcf48','#ffffff'],{sp:4,seed:5});shishiConfetti(p,k-19,HX+14,GY-44,28,7,{sp:3,up:2.8});
    for(const t of[21,25])shishiClack(p,k-t,HX-6,GY-38);shishiClack(p,k-41,102,GY-44)}
  if(mv==='dance'){
    if(k>=7&&k<37){for(let t=7;t<37;t+=6)ring(p,k-t,x+6,GY+2,10,46,['#8a5212','#d08e1e','#ffcf48','#fff3a8'],.24,6);shishiConfetti(p,(k-7)%14,x+4,GY-56,10,Math.floor((k-7)/14),{sp:3.4,up:3.6,life:14})}
    for(const[t,s]of[[12,1],[20,2],[28,3]])for(let i=0;i<4;i++)shishiStreamer(p,k-t,x+4,GY-50,-2.6+i*.9+s*.3,s*4+i);
    puff(p,k-37,x-14,GY,8);puff(p,k-37,x+22,GY,8,BC.snow,2);
    // the stamp: a ring on the snow, then a wave of confetti and wind rolls at the student
    puff(p,k-45,x-26,GY,12);puff(p,k-45,x+30,GY,12,BC.snow,4);ring(p,k-45,x+4,GY+2,14,80,BC.snow,.22,10);star(p,k-45,x-30,GY-10,12,BC.gold);
    if(k>=45&&k<62){const u=k-45;for(let i=0;i<10;i++){const X=x-34-u*22+fxRand(i,u)*10,Y=GY-62+i*6;if(X>-10)for(let q=0;q<18-i%3*4;q++)p(X+q,Y+Math.sin(q*.4+u)*1.2,q<5?'#ffffff':'#f4d8e8')}
      for(let i=0;i<40;i++){const X=x-30-u*20+fxRand(i,9)*28-u*fxRand(i,8)*4,Y=GY-6-fxRand(i,7)*58+Math.sin(u*.5+i)*3+u*.6;if(X>HX-30)p(X,Y,SHISHI_CONF[i%6]),p(X+1,Y,SHISHI_CONF[i%6])}}
    star(p,k-49,HX+14,GY-30,16,['#c2452d','#ff5a6e','#ffd23e','#ffffff']);shishiConfetti(p,k-49,HX+14,GY-34,30,11,{sp:3.4,up:2.6,dir:-.6});
    for(const t of[53,57])shishiClack(p,k-t,102,GY-44)}
  if(mv==='hurt'||mv==='stun'){bits(p,k,x-22,GY-50,12,BC.gold,{sp:3,seed:2});for(let i=0;i<3;i++){const a=k*.35+i*2.09;star(p,(k+i*2)%6,x-22+Math.cos(a)*14,GY-70+Math.sin(a)*4,3,BC.gold)}}
  if(mv==='escape'){const E=SHISHI_ESC,at=i=>E.slice(0,i).reduce((a,b)=>a+b,0);bits(p,k,x-22,GY-50,14,BC.gold,{sp:3,seed:2});
    puff(p,k-at(2)-6,x+24,GY,10);puff(p,k-at(2)-6,x-8,GY,9,BC.snow,3);
    // shock: two marks over their heads
    const s=k-at(3);if(s>=0&&s<E[3]+4)for(const X of[140,178]){const Y=GY-52-Math.min(3,s);for(let j=0;j<6;j++)p(X,Y+j,'#ffffff'),p(X+1,Y+j,'#ffe27a');p(X,Y+8,'#ffffff');p(X+1,Y+8,'#ffe27a')}
    for(let i=0;i<5;i++){puff(p,k-at(4)-i*3,140-i*13,GY,5,BC.snow,i);puff(p,k-at(4)-i*3,180+i*10,GY,5,BC.snow,i+5)}
    // sheepish: a drop of sweat each
    const w=k-at(5);if(w>=0&&w<E[5]+6)for(const X of[84,218-14]){const Y=GY-38+Math.min(4,w*.6);p(X,Y,'#a9d8ff');p(X,Y+1,'#57c1f0');p(X+1,Y+1,'#a9d8ff')}
    for(let i=0;i<7;i++)puff(p,k-at(8)-i*3,110+i*18,GY,6,BC.snow,i);shishiConfetti(p,k-at(8),110,GY-50,16,13,{sp:2,up:2,dir:1.5})}
};
if(typeof module!=='undefined')module.exports={shishiDraw,shishiHead,SHISHI_C};
