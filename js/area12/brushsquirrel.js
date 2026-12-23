'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Brush squirrel: an artist by accident. Its tail is a writing brush, always full of ink, and whatever the tail touches is painted. It would like to be
// known for the acorns. The tail has other ideas, and is, to be honest, very good.
{
  const C={fur:['#7a2418','#c2481e','#f07c34','#ffba6e'],cream:['#c99a78','#f2d2a8','#fff0d2','#ffffff'],ink:['#0c0a1c','#1a1834','#343660','#7a82b4'],hair:['#a08a80','#d8c6ae','#f6ead2','#ffffff'],gold:['#8a5212','#dc9a24','#ffd450','#fff6b8'],nut:['#5a2e1c','#94562c','#cc8a48','#f2c07c'],cap:['#3e2420','#6e4630','#a07048','#d4a472'],scarf:['#14306e','#2660b8','#4c98ec','#a8d8ff'],pink:'#ff8f96',eye:'#150f28'};
  const W=176,H=134,CX=88,GR=116,Z=Math.round,D=Math.PI/180,TAU=Math.PI*2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,sm=u=>{u=cl(u);return u*u*(3-2*u)};
  const NEAR={open:['.kkkk.','kwwwwk','kkkwwk','kkkwwk','kkwwwk','.kkkk.'],shut:['......','......','k....k','.kkkk.','......','......'],happy:['......','.kkkk.','k....k','......','......','......'],wide:['.kkkk.','kwwwwk','kwkwwk','kwwwwk','kwwwwk','.kkkk.'],back:['.kkkk.','kwwwwk','kwwkkk','kwwkkk','kwwwwk','.kkkk.'],mad:['kk....','kkkkk.','kkkkwk','kkkwwk','kwwwwk','.kkkk.'],hurt:['k...k.','.k.k..','..k...','.k.k..','k...k.','......'],half:['......','kkkkkk','kkkwwk','kkkwwk','.kkkk.','......'],up:['.kkkk.','kwkkwk','kwkkwk','kwwwwk','kwwwwk','.kkkk.']};
  const FAR={open:['.kkk.','kwwwk','kkkwk','kkkwk','kkwwk','.kkk.'],shut:['.....','.....','k...k','.kkk.','.....','.....'],happy:['.....','.kkk.','k...k','.....','.....','.....'],wide:['.kkk.','kwwwk','kwkwk','kwwwk','kwwwk','.kkk.'],back:['.kkk.','kwwwk','kwkkk','kwkkk','kwwwk','.kkk.'],mad:['...kk','.kkkk','kkkwk','kkwwk','kwwwk','.kkk.'],hurt:['k...k','.k.k.','..k..','.k.k.','k...k','.....'],half:['.....','kkkkk','kkkwk','kkkwk','.kkk.','.....'],up:['.kkk.','kwkkk','kwkkk','kwwwk','kwwwk','.kkk.']};
  const MOUTH={teeth:['kkkkk','.kwwk','.kwwk','..kk.'],smile:['k...k','.kkk.'],open:['.kkkk','krrrk','krrrk','.kkk.'],o:['.kk.','k..k','.kk.'],flat:['kkkk'],grit:['kkkkkk','kwkwkk','kkkkkk'],munch:['.kkk.','kwwkk','.kk..'],wail:['.kkkkk','krrrrk','krrrrk','kttttk','.kkkk.']};
  // a soft tube along [x,y,r], lit from the upper left; paint(q,v,tone,x,y) colours it: q runs along, v across
  const TD=new Float32Array(W*H).fill(9),TC=Array(W*H).fill(null);
  function tube(S,P,ramp,sep,paint){const n=P.length;let X0=W,X1=0,Y0=H,Y1=0;for(let j=0;j<n-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br),ll=Math.sqrt(l2),x0=Math.max(1,Math.floor(Math.min(ax,bx)-w)),x1=Math.min(W-2,Math.ceil(Math.max(ax,bx)+w)),y0=Math.max(1,Math.floor(Math.min(ay,by)-w)),y1=Math.min(H-2,Math.ceil(Math.max(ay,by)+w));if(x0<X0)X0=x0;if(x1>X1)X1=x1;if(y0<Y0)Y0=y0;if(y1>Y1)Y1=y1;
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,R=ar+(br-ar)*t,d=(ex*ex+ey*ey)/(R*R),k=y*W+x;if(d>1||TD[k]<=d)continue;const l=(-.45*ex-.68*ey)/R+.58*Math.sqrt(1-d),q=(j+t)/(n-1),v=(ex*-dy+ey*dx)/ll/R,to=l>.8?3:l>.32?2:l>-.12?1:0;TD[k]=d;TC[k]=paint&&paint(q,v,to,x,y)||ramp[to]}}
    const g=S.g;if(X1<X0)return S;for(let y=Y0-1;y<=Y1+1;y++)for(let x=X0-1;x<=X1+1;x++){const k=y*W+x,c=TC[k];if(c)g[y][x]=c;else if(sep&&g[y][x]&&(TC[k-1]||TC[k+1]||TC[k-W]||TC[k+W]))g[y][x]=pxEdge(g[y][x])}
    for(let y=Y0;y<=Y1;y++){TD.fill(9,y*W+X0,y*W+X1+1);TC.fill(null,y*W+X0,y*W+X1+1)}return S}
  const bez=(P,t)=>{const u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t;return[a*P[0][0]+b*P[1][0]+c*P[2][0]+d*P[3][0],a*P[0][1]+b*P[1][1]+c*P[2][1]+d*P[3][1]]};
  // the tail: a root of fur, a lacquered ring, and then the brush
  function tail(S,pts,wet=.6,fat=1){const n=22,P=[];for(let i=0;i<=n;i++){const q=i/n,[x,y]=bez(pts,q),r=q<.27?3.6+q*3:q<.37?4.4:(q<.62?4.6+Math.sin((q-.37)/.25*1.57)*6.4*fat:q<1?(4.6+6.4*fat)*Math.pow(1-(q-.62)/.385,.8)+.5:.7);P.push([x,y,r])}
    tube(S,P,C.hair,1,(q,v,t,x,y)=>{if(q<.27)return C.fur[(Z(q*60+v*3)%4===0&&t)?t-1:t];if(q<.37)return q<.29||q>.345?C.gold[t]:C.ink[t>2?2:t>1?1:0];
      const edge=wet+Math.sin(v*7)*.045+(fxRand(Z(v*5)+9,3)-.5)*.1;if(q>edge)return(t===3&&q<.95)?C.ink[3]:C.ink[t];if(q>edge-.05)return C.ink[t>1?2:1];const st=Z(v*7+q*2)+20;return st%3===0&&t?C.hair[t-1]:q>edge-.12&&st%2?C.hair[Math.max(0,t-1)]:C.hair[t]})}
  function acorn(S,x,y,a=0,bite=0){const B=pxSheet(24,24);B.blob([[12,14,4.4,5,C.nut]],1,(i,j,t)=>bite&&(i-8)**2+(j-15)**2<bite*bite?C.cream[2]:null);B.part([[12,20,C.nut[0]]]);B.blob([[12,9.6,5.4,3.4,C.cap]],1,(i,j,t)=>(i+j)%3===0&&t?C.cap[t-1]:null);B.part([[12,5,C.cap[0]],[13,4,C.cap[0]]]);const r=-a*D,c=Math.cos(r),s=Math.sin(r),o=[];for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){const q=B.g[Z(12+i*s+j*c)]?.[Z(12+i*c-j*s)];if(q)o.push([x+i,y+j,q])}S.part(o,1)}
  const T0={base:[9,-9],c1:[31,-3],c2:[12,-44],tip:[37,-66]};
  function draw(p){
    const{x=0,y=0,sq=0,lean=0,head=[0,0],tilt=0,eyes='open',mouth='teeth',a1=[-13,-20],a2=[-12,-17],nut=1,bite=0,feet=[0,0],run=0,turn=0,t1=T0.c1,t2=T0.c2,tip=T0.tip,wet=.6,fat=1,ear=0,hat=0,ha=-12,mask=0,hole=0,sink=0,only=0,hand=0}=p,S=pxSheet(W,H),B=pxSheet(W,H),X=CX,G=GR-y;
    const L=lean*D,rt=(a,b)=>{const u=a,v=(b+6)*(1-sq*.02);return[X+u*Math.cos(L)-v*Math.sin(L)+x,G-6+sink+u*Math.sin(L)+v*Math.cos(L)]},tl=q=>[X+x+q[0],G+sink+q[1]];
    if(only<2){
    tail(B,[rt(...T0.base),tl(t1),tl(t2),tl(tip)],wet,fat);
    if(!only){
      // the far foot and arm
      const foot=(f,far)=>{const h=rt(3+(far?-4:0),-8),g=[X+x+(far?-6:0)+f[0],G+sink-2-f[1]];B.limb(h,[g[0]+4,g[1]-2],8,5,C.fur,1);B.blob([[g[0],g[1],6.6,2.7,C.fur]],1);B.part([[g[0]-5,g[1]+1,C.fur[0]],[g[0]-3,g[1]+2,C.fur[0]]])};
      const arm=(h,far)=>{const s=rt(-5+(far?-3:1),-24),q=tl(h),e=[(s[0]+q[0])/2+(q[1]<s[1]-6?-2:2),(s[1]+q[1])/2+(q[1]<s[1]-6?1:3)];B.limb(s,e,5,4.4,C.fur,1).limb(e,q,4.4,3.8,C.fur,0).blob([[q[0],q[1],2.8,2.6,C.fur]],1)};
      foot(feet[1],1);arm(a2,1);
      // body: a pear, a pale tummy, a big thigh
      const b1=rt(3,-10),b2=rt(-1,-22);
      B.blob([[b1[0],b1[1],10.5+sq*.2,9.6,C.fur],[b2[0],b2[1],8.6,10,C.fur]],1,(a,b,t)=>{const m=[lerp(b1[0],b2[0],.55)-5.6,lerp(b1[1],b2[1],.55)];return((a-m[0])/5.4)**2+((b-m[1])/10.5)**2<1?C.cream[Math.max(1,t)]:(Z(a*3+b*5)%17===0&&t>1)?C.fur[t-1]:null});
      {const h=rt(6,-9);B.blob([[h[0],h[1],7,7.2,C.fur,2]],1)}foot(feet[0],0);
      // scarf
      {const n=rt(-3,-29),e=rt(4,-27);B.limb([n[0]-7,n[1]+2],[n[0]+8,n[1]],4.6,4.6,C.scarf,1);B.limb(e,[e[0]+6,e[1]+6+(run?-7:0)],4,2.6,C.scarf,1)}
      // the head
      const hh=rt(-6+head[0],-38+head[1]),KW=74,KH=78,hx=36,hy=44,ox=Z(hh[0])-hx,oy=Z(hh[1])-hy,K=pxSheet(KW,KH);
      const er=(a,b,g,far)=>{K.shard(hx+a,hy+b,13+ear,8,g,C.fur,1);K.shard(hx+a+(far?-.5:-.5),hy+b-1,8+ear,3.6,g,[C.pink,C.pink,C.pink,'#ffc0b8'],0);for(const d of[-9,0,9])K.shard(hx+a+Math.cos((g+d)*D)*(8+ear),hy+b+Math.sin((g+d)*D)*(8+ear),6,2.2,g+d,C.fur,0)};
      er(-6,-7,-112-ear*3,1);
      K.blob([[hx,hy,12.4,10.4,C.fur],[hx+4,hy+3,8,7,C.fur],[hx-6,hy+4.5,7.4,5.4,C.fur,1]],1,(a,b,t)=>{if(((a-hx+7)/7)**2+((b-hy-5.4)/4.6)**2<1)return C.cream[Math.max(1,t)];if(((a-hx-6)/3.6)**2+((b-hy-5)/3)**2<1&&t<3)return C.fur[Math.min(3,t+1)];return(Z(a*5+b*3)%19===0&&t>1)?C.fur[t-1]:null});
      er(5,-7,-66+ear*3,0);
      const k={k:C.eye,w:'#ffffff',r:'#d23a4a',t:'#ff9aa0'};
      K.map(FAR[eyes],k,Z(hx-12),Z(hy-6));K.map(NEAR[eyes],k,Z(hx-3),Z(hy-6));
      if(eyes==='open'||eyes==='half'){K.part([[Z(hx-11),Z(hy-4),'#ffffff'],[Z(hx-2),Z(hy-4),'#ffffff']],0)}
      K.blob([[hx-12,hy+2,2.3,1.8,[C.eye,C.eye,'#5a2030','#c87080']]],0);
      K.map(MOUTH[mouth],k,Z(hx-10),Z(hy+5));
      K.part([[6,3],[7,3],[8,3],[7,4]].map(([a,b])=>[hx+a,hy+b,C.pink]),0);for(const[a,b]of[[-1,4],[1,6]])K.part([[hx+a,hy+b,C.fur[0]]],0);
      if(mask){const o=[];for(let j=-9;j<=8;j++)for(let i=-13;i<=6;i++){const e=(i+4)**2/86+(j+1)**2/60+Math.sin(Math.atan2(j+1,i+4)*7+1)*.14;if(e<mask*1.02&&K.g[Z(hy)+j]?.[Z(hx)+i])o.push([Z(hx)+i,Z(hy)+j,C.ink[i+j<-9?2:1]])}for(const[a,b,l]of[[-9,6,5],[-3,8,7],[3,6,4]])for(let j=0;j<l*mask;j++)o.push([Z(hx)+a,Z(hy)+b+j,C.ink[1]]);K.part(o,0);
        const w=(m,a,b)=>K.map(m.map(r=>r.replace(/k/g,'w').replace(/[a-v]/g,'.')),{w:'#ffffff'},Z(hx)+a,Z(hy)+b);w(eyes==='hurt'?FAR.hurt:FAR.open.map((r,j)=>['.kkk.','kkkkk','k..kk','k..kk','kkkkk','.kkk.'][j]),-12,-6);w(eyes==='hurt'?NEAR.hurt:['.kkkk.','kkkkkk','k..kkk','k..kkk','kkkkkk','.kkkk.'],-3,-6)}
      // its hat is half an acorn, worn like a painter's
      {const c=[hx+2,hy-12-hat],T=pxSheet(48,36);T.blob([[24,22,10.5,5.6,C.cap],[20,20,7,5,C.cap,1]],1,(a,b,t)=>((a+b)%4===0||(a-b+60)%4===0)&&t?C.cap[t-1]:null);T.limb([23,17],[25,12],2.4,2,C.cap,1);const r=-ha*D,cs=Math.cos(r),sn=Math.sin(r),o=[];for(let j=-16;j<=12;j++)for(let i=-18;i<=18;i++){const q=T.g[Z(22+i*sn+j*cs)]?.[Z(24+i*cs-j*sn)];if(q)o.push([c[0]+i,c[1]+j,q])}K.part(o,1)}
      {const o=[],r=-tilt*D,c=Math.cos(r),q=Math.sin(r),px=hx+4,py=hy+8;for(let b=0;b<KH;b++)for(let a=0;a<KW;a++){const v=tilt?K.g[Z(py+(a-px)*q+(b-py)*c)]?.[Z(px+(a-px)*c-(b-py)*q)]:K.g[b][a];if(v)o.push([a+ox,b+oy,v])}B.part(o,1)}
      if(nut){const q=tl(a1);acorn(B,q[0]-3,q[1]-1,nut>1?70:-14,bite)}
      arm(a1,0);
    }}
    if(turn)B.g.forEach(r=>{for(let i=1;i<=CX-1;i++){const a=CX-i,b=CX+i,q=r[a];r[a]=r[b]||null;r[b]=q}});
    if(hole){ // a hole painted in the snow, and everything that is in it
      const[hx0,rx,ry]=hole,cx=CX+hx0,cy=GR+1,o=[];for(let j=-ry-1;j<=ry+1;j++)for(let i=-rx-1;i<=rx+1;i++){const d=(i/rx)**2+(j/ry)**2;if(d<=1)o.push([cx+i,cy+j,d>.82&&fxRand(Z(Math.atan2(j/ry,i/rx)*9)+40,2)>.3?C.ink[2]:C.ink[j<-ry*.3?0:1]])}S.part(o,0);
      if(sink)B.g.forEach((r,b)=>r.forEach((c,a)=>{if(c){const u=(a-cx)/rx,e=Math.abs(u)<1?cy+ry*Math.sqrt(1-u*u)*.7:-1;if(b>e)r[a]=null}}));
      if(hand){const h=[cx+hand[0],cy+hand[1]];S.limb([cx,cy+1],h,5,4.4,C.fur,1).blob([[h[0],h[1],3.6,3,C.fur]],1);for(const i of[-2,0,2])S.part([[h[0]+i,h[1]+2,C.fur[0]]],0)}}
    {const o=[];for(let b=0;b<H;b++)for(let a=0;a<W;a++)if(B.g[b][a])o.push([a,b,B.g[b][a]]);S.part(o,1)}return S.done()}
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,x:0,y:0,sq:0,lean:0,head:[0,0],tilt:0,eyes:'open',mouth:'teeth',a1:[-13,-20],a2:[-12,-17],nut:1,bite:0,feet:[[0,0],[0,0]],run:0,turn:0,t1:T0.c1,t2:T0.c2,tip:T0.tip,wet:.6,fat:1,ear:0,hat:0,ha:-12,mask:0,hole:0,sink:0,only:0,hand:0},SNAP='eyes mouth nut bite turn run only mask hand hole'.split(' ');
  const track=(keys,from0=B0)=>{const out=[];let last=from0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // where the tail lies: flying behind, up, over the head, down on the paper
  const FLY={t1:[24,-14],t2:[34,-22],tip:[58,-26],fat:.8},HI={t1:[30,-6],t2:[8,-52],tip:[30,-76]},CURL={t1:[34,0],t2:[44,-52],tip:[6,-74]};
  // the doodle in the idle: a cat's face in one stroke, on the sky over its head
  const IDLE=80,D0=22,D1=46,SPOT=[-6,-73]; // when the tail draws, and where
  const doodle=u=>{ // the way of the brush: round, ear, ear, and out
    const w=[[ -7,-3],[-9,-13],[-2,-8],[4,-8],[10,-13],[9,-2],[7,6],[-1,8],[-8,5],[-8,-2]],s=cl(u)*(w.length-1),i=Math.min(w.length-2,Math.floor(s)),f=s-i;return[SPOT[0]+lerp(w[i][0],w[i+1][0],f),SPOT[1]+lerp(w[i][1],w[i+1][1],f)]};
  const nib=k=>({bite:1+Math.min(3,k*.25),mouth:k%4<2?'munch':'teeth',a1:[-15,-26+(k%4<2?0:1)],a2:[-14,-23+(k%4<2?0:1)],head:[0,k%4<2?1:0],eyes:'half'});
  const LAND=25,PAINT=9,SW=8; // the wave: when it is begun, how long the stroke takes
  const stroke=u=>{ // the tip of the tail while it paints the wave (seen in its own mirror: x grows to the left)
    const P=[[10,-1],[46,8],[60,-40],[34,-62]];return bez(P,cl(u))};
  const HOP=(a,b,n,h,o)=>[(k,u)=>{const f=Math.sin(u*Math.PI);return{dx:lerp(a,b,u),y:f*h,lean:lerp(-16,14,u),run:1,feet:u<.5?[[10,3],[8,4]]:[[-6,3],[-4,1]],a1:u<.5?[-16,-14]:[-20,-20],a2:u<.5?[-12,-12]:[-17,-24],nut:0,eyes:'open',mouth:'smile',t1:[24,-12+u*6],t2:[36,-18+u*2],tip:[56,-20-Math.cos(u*3.14)*12],ear:-2,...o}},n];
  const RING=[34,19,4.2]; // the hole: where (in front of it), how wide, how deep
  const HIT={dx:5,y:5,lean:14,sq:-2,eyes:'hurt',mouth:'wail',a1:[-24,-34],a2:[-18,-38],feet:[[-6,4],[-4,1]],nut:0,hat:9,ha:20,t1:[34,-8],t2:[22,-84],tip:[-16,-46],tilt:8,ear:2};
  const M=MONSTERS.brushsquirrel={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:62,moves:{
    // three great bounds, and behind it, all across the scenery, three great strokes. It looks round. Oh no
    arrive:track([HOP(92,44,8,20),[{dx:44,sq:9,lean:4,run:1,nut:0,eyes:'shut',mouth:'smile',...FLY,tip:[52,-6]},1],HOP(44,-18,10,32),[{dx:-18,sq:12,lean:-4,nut:0,eyes:'shut',mouth:'smile',a1:[-17,-8],a2:[-14,-8],...FLY,tip:[46,-10]},2,1],
      [{dx:-18,eyes:'happy',mouth:'smile',a1:[-18,-34],a2:[-20,-30],nut:1,...HI,hat:1},7,2,'back'],[{dx:-18,eyes:'back',mouth:'o',head:[2,-1],ear:3,...HI},4,1],[{dx:-18,turn:1,eyes:'wide',mouth:'flat',ear:3,head:[0,-2],...HI},7,1],[(k,u)=>({dx:-18+18*u,y:Math.sin(u*3.14)*9,eyes:'shut',mouth:'grit',nut:1,...HI,lean:6}),6,1],[{sq:6,eyes:'happy',mouth:'smile'},2,1],[{},4,3]]),
    // lunch. The tail is bored, and draws a cat. Whoever did that? Not me
    idle:track([[k=>({...nib(k),t2:[12+Math.sin(k*.3)*3,-44],tip:[37+Math.sin(k*.3)*4,-66+Math.sin(k*.3+1)*2]}),D0-8],[k=>({...nib(k+14),t1:[34,-2],t2:[42,-66],tip:doodle(0)}),8,8],[k=>{const q=doodle(k/(D1-D0-1));return{...nib(k+22),bite:4,t1:[34,-2],t2:[42,-66],tip:q}},D1-D0],[{bite:4,eyes:'half',mouth:'flat',ear:2,head:[0,-1],t1:[34,-2],t2:[38,-62],tip:[24,-76]},3,3],[{bite:4,eyes:'open',mouth:'flat',ear:3,head:[0,-1],t1:[33,-3],t2:[24,-54],tip:[34,-72]},3,3],[k=>({bite:4,eyes:'up',mouth:k<4?'o':'flat',ear:3,head:[1,-2],tilt:4,a1:[-13,-18],tip:[36,-68]}),8,2],[{bite:4,eyes:'wide',mouth:'grit',ear:3},4,1],[k=>({eyes:'shut',mouth:'grit',nut:1,bite:4,head:[0,k%4<2?0:1],a1:[-13,-19],a2:[k%4<2?-14:-2,-60],tip:[36,-67]}),8,2],[{eyes:'happy',mouth:'smile'},5,3],[{},4,3]]),
    // about turn. One stroke, from the heart. It is the sea
    attack:track([[{eyes:'mad',mouth:'grit',nut:0,a1:[-20,-24],a2:[-17,-28],lean:-5,...CURL,ear:-2},4,2],[{turn:1,eyes:'shut',mouth:'flat',nut:0,a1:[-15,-30],a2:[-16,-26],sq:7,lean:5,t1:[28,2],t2:[16,-14],tip:[14,-1],wet:.5,fat:1.12},5,2],
      [(k,u)=>{const q=stroke(u);return{turn:1,eyes:'mad',mouth:'open',nut:0,a1:[-22,-34+k],a2:[-20,-20-k],lean:-4-u*8,sq:-2,y:u*4,feet:[[0,0],[-3,2]],t1:[24,-6],t2:[lerp(q[0],22,.45)+4,lerp(q[1],-10,.3)+4],tip:q,wet:.5+u*.2,fat:1.05}},SW],[{turn:1,eyes:'mad',mouth:'smile',nut:0,a1:[-24,-40],a2:[-20,-14],lean:-14,t1:[24,-10],t2:[30,-56],tip:[36,-76],wet:.75,fat:.9},LAND-PAINT-SW-1,1,'back'],[{turn:1,eyes:'back',mouth:'open',nut:0,a1:[-18,-36],a2:[-20,-32],lean:-4,...HI,wet:.75},6,2],[{eyes:'wide',mouth:'o',nut:0,a1:[-12,-30],a2:[-15,-30],...HI,wet:.7,ear:3},6,1],[{eyes:'happy',mouth:'smile',nut:1,a1:[-15,-22],ear:1},5,2],[{},4,3]]),
    // it gets its own tail in the face
    hurt:track([[HIT,2,1],[{...HIT,dx:9,y:0,lean:8,hat:5,mask:1,t2:[10,-86],tip:[-20,-36]},4,1],[{dx:6,sq:5,lean:-2,eyes:'open',mouth:'flat',mask:1,nut:0,a1:[-16,-14],a2:[-14,-14],...CURL},3,2],[{dx:2,eyes:'shut',mask:.5,nut:0,mouth:'grit',tilt:-6,a1:[-15,-32]},2,1]]),
    // a circle, a good black one. In it goes. The brush does not quite fit. And a tidy artist takes the hole along
    escape:track([[HIT,3,1],[{...HIT,dx:9,y:0,lean:8,hat:5,mask:1,t2:[10,-86],tip:[-20,-36]},4,1],[{dx:9,sq:4,eyes:'open',mouth:'flat',mask:1,nut:0,a1:[-16,-14],a2:[-14,-14],...CURL},4,2],[k=>({dx:9,eyes:'shut',mouth:'grit',mask:k<2?.8:.35,nut:0,tilt:k%2?9:-9,a1:[-16,-30],a2:[-14,-28],...HI}),4],
      [(k,u)=>{const g=u*TAU*1.05+.4;return{dx:9,turn:1,eyes:'mad',mouth:'grit',nut:0,lean:4,sq:3,a1:[-18,-26],a2:[-16,-22],t1:[22,4],t2:[RING[0]+4,-26],tip:[RING[0]+Math.cos(g)*RING[1]*.95,1+Math.sin(g)*RING[2]],wet:.55,hole:[-RING[0]+0,RING[1]*Math.min(1,.3+u*.7),RING[2]*Math.min(1,.3+u*.7)]}},9,1],[{dx:9,eyes:'happy',mouth:'smile',nut:0,hole:[-RING[0],RING[1],RING[2]],a1:[-20,-34],a2:[-19,-30],sq:4,...HI},4,2],
      [(k,u)=>({dx:9,x:-RING[0]*u,y:Math.sin(Math.min(1,u*1.05)*Math.PI)*22,lean:-10+u*8,eyes:'shut',mouth:'open',nut:0,run:1,hole:[-RING[0],RING[1],RING[2]],a1:[-20,-40],a2:[-17,-42],feet:[[4,3],[2,2]],t1:[16,-14],t2:[14,-40],tip:[20,-70]}),6],[(k,u)=>({dx:9,x:-RING[0]-2,sink:14+u*38,eyes:'shut',mouth:'open',nut:0,hole:[-RING[0],RING[1],RING[2]],a1:[-8,-52],a2:[-4,-52],t1:[12,-20],t2:[4,-50],tip:[8,-84+u*8],fat:.9}),4],
      [k=>({dx:9,x:-RING[0]-8,sink:38+(k%4<2?0:-3),only:1,hole:[-RING[0],RING[1],RING[2]],t1:[10,-20],t2:[6+wob(k>>1,5),-46],tip:[8+wob(k>>1,-7),-80],fat:1.05}),9],[(k,u)=>({dx:9,x:-RING[0]-8,sink:42+u*u*52,only:1,hole:[-RING[0],RING[1],RING[2]],t1:[10,-20],t2:[8,-50],tip:[8,-82],fat:.6}),4],[{dx:9,only:2,hole:[-RING[0],RING[1],RING[2]]},2],[{dx:9,only:2,hole:[-RING[0],RING[1],RING[2]],hand:[13,-7]},2],[{dx:9,only:2,hole:[-RING[0],RING[1],RING[2]],hand:[16,-1]},4],[(k,u)=>({dx:9,only:2,hole:[-RING[0]-u*3,RING[1]*(1-u*.8),Math.max(1.2,RING[2]*(1-u*.7))],hand:[14*(1-u*.9),0]}),4],[{dx:200,only:2},3]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,I=C.ink,INK4=[I[0],I[1],I[2],'#5a628e'];
      // a stroke of the brush through points: thick, wet, then dry at the end. on..off: which part is there; old: it breaks up
      const brush=(P,w,on,off,old,seed=1,dry=.55)=>{let n=0;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],l=Math.hypot(c-a,d-b)||1,nx=-(d-b)/l,ny=(c-a)/l;for(let s=0;s<l;s+=.6,n+=.6){const u=(i-1+s/l)/(P.length-1);if(u<on||u>off)continue;const h=w(u);for(let j=-h;j<=h;j+=.6){const hr=Math.round(j*1.4)+30;if(u>dry&&fxRand(hr,seed)<(u-dry)*1.5&&fxRand(Math.floor(n/3)+hr*13,seed)<.75)continue;if(old>0&&fxRand(Math.floor(n/2)+hr*7,seed+3)<old)continue;p(a+(c-a)*s/l+nx*j,b+(d-b)*s/l+ny*j,Math.abs(j)>h-1?I[1]:I[0])}}}};
      // drops of ink: they fall, and leave a small star on the snow
      const drops=(t,X,Y,n,s,o={})=>{const{sp=3,up=3,life=17,dir=0}=o;if(t<0||t>life+22)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=sp*(.3+fxRand(i,s+1)),vy=Math.sin(a)*v*.5-up*(.3+fxRand(i,s+2)),gy=G+2+fxRand(i,s+4)*6;let tt=t,X1=X+(Math.cos(a)*v+dir)*t,Y1=Y+vy*t+.2*t*t;if(Y1>gy){const e=(-vy+Math.sqrt(Math.max(0,vy*vy+.8*(gy-Y))))/.4;X1=X+(Math.cos(a)*v+dir)*e;if(t>life+fxRand(i,s+5)*22)continue;for(const[q,w]of[[0,0],[1,0],[-1,0],[2,0],[-2,0],[0,1],[0,-1],[3,1],[-3,0]])if(i%3||Math.abs(q)<2)p(X1+q,gy+w,I[q<0&&w<0?2:1]);continue}const r=i%4===0?2:1;for(let j=0;j<=r;j++)for(let q=0;q<r;q++)p(X1+q,Y1+j,j===0&&q===0&&r>1?I[2]:I[0])}};
      const arc=(a,b,h,w)=>{const P=[];for(let i=0;i<=16;i++){const u=i/16;P.push([x+lerp(a,b,u)+24,G-10-Math.sin(u*Math.PI)*h])}return P};
      if(mv==='arrive'){[[92,44,0,24,8],[44,-18,9,40,10]].forEach(([a,b,t,h,n],i)=>{const u=(k-t)/n;if(u>0)brush(arc(a,b,h),v=>3.4-v*1.4,0,cl(u),(k-34)/9,i+3)});for(const[t,X]of[[8,44],[19,-18],[45,0]]){puff(p,k-t,x+X,G,8);puff(p,k-t,x+X+12,G,6,FX_C.snow,t);if(t<40)drops(k-t,x+X+26,G-8,7,t)}
        const e=k-32;if(e>=0&&e<7)for(const X of[x-22,x-18])for(let j=0;j<9;j++)if(j!==6)p(X+(j<6?-j*.2+1:0),G-70+j,'#d23a26'),p(X+1+(j<6?-j*.2+1:0),G-70+j,'#d23a26')}
      const wet=(X,Y,t)=>{if(t<0)return;const y0=Y+t*t*.24;if(y0<G+2){p(X,y0-1,I[1]);p(X,y0,I[0]);p(X,y0+1,I[0]);p(X+1,y0,I[2])}else if(t<34)for(const[a,b]of[[0,0],[1,0],[-1,0],[2,0],[-2,0],[0,1],[1,1]])p(X+a,G+3+b,I[1])};
      if(mv==='idle'){const t=k%IDLE;if(t>=D0){const u=cl((t-D0)/(D1-D0-1)),old=t>62?(t-62)/9:0,P=[];for(let i=0;i<=40;i++){const q=doodle(i/40);P.push([x+q[0],G+q[1]])}brush(P,v=>1.1+Math.sin(v*9)*.45,0,u,old,7,2);
            if(t<68){const e=[x+SPOT[0],G+SPOT[1]];if(t>=D1){for(const s of[-3,4]){p(e[0]+s,e[1]-1,I[0]);p(e[0]+s,e[1],I[0])}if(t>D1+1){p(e[0],e[1]+2,I[0]);p(e[0]+1,e[1]+2,I[0]);p(e[0]-1,e[1]+4,I[0]);p(e[0]+2,e[1]+4,I[0]);p(e[0],e[1]+3,I[0]);p(e[0]+1,e[1]+3,I[0])}}
              if(t>=50&&t<59){const j=t%4<2?1:0;for(const[a,b]of[[-13,0],[-14,-2],[13,0],[14,-2],[-15,2],[15,2]])p(e[0]+a,e[1]-4+b-j,'#d23a26')}}}
        for(let i=0;i<4;i++){const q=t-2-i*4;if(q>=0&&q<9&&t<22){p(x-20+i%2*3,G-22+q*q*.3,C.nut[2]);p(x-22+q*.3,G-20+q*q*.28,C.nut[1])}}wet(x+37,G-64,t-6)}
      if(mv==='attack'){const s=k-PAINT; // first a stroke; then the stroke has weight, and foam, and it is coming
        if(s>=0&&s<SW+3){const P=[];for(let i=0;i<=20;i++){const q=stroke(i/20);P.push([x-q[0],G+q[1]])}brush(P,v=>2.2+Math.sin(v*3.14)*3.4,0,cl((s+1)/SW),s>SW?(s-SW)/3:0,5);if(s<SW){const q=stroke(s/SW);drops(1,x-q[0],G+q[1],4,k,{sp:3,up:1})}}
        const w=k-PAINT-SW+1;if(w>=0&&w<18){const at=LAND-PAINT-SW+1,u=w/at,X=u<=1?lerp(x-44,hx+48,Math.pow(u,1.35)):hx+48-(w-at)*9,h=(u<=1?lerp(44,60,sm(u)):60-(w-at)*7),c=u<.4?.35+u*1.2:u<=1?.85:.85+(w-at)*.06;if(h>6)wave(p,X,G,h,c,w,Math.max(0,(w-at-3)/7))}
        puff(p,k-PAINT-SW,x-40,G,10);puff(p,k-PAINT-SW,x-56,G,8,FX_C.snow,3);for(let i=0;i<5;i++)puff(p,k-PAINT-SW-1-i,x-60-i*12,G,7,FX_C.snow,i);
        const l=k-LAND;star(p,l,hx+36,G-26,18,[I[1],I[2],'#aab4dc','#ffffff']);drops(l,hx+34,G-30,26,3,{sp:5,up:4,life:14});puff(p,l,hx+26,G,12);puff(p,l,hx+50,G,11,FX_C.snow,4);puff(p,l-2,hx+8,G,9,FX_C.snow,6);foam(p,l,hx+34,G)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<30){drops(k-1,x-6,G-42,18,8,{sp:4,up:3.4});star(p,k-1,x-10,G-42,11,[I[0],I[1],I[2],'#ffffff']);puff(p,k-2,x+10,G,6)}
      if(mv==='escape'){const X=x+9-RING[0];if(k>=16&&k<25&&k%2)drops(1,X+Math.cos((k-15)/9*TAU+.4)*RING[1],G,3,k,{sp:2,up:2});glint(p,k-25,X-10,G-1,3);puff(p,k-35,X-14,G,7);puff(p,k-35,X+15,G,7,FX_C.snow,3);drops(k-35,X,G-2,9,12,{sp:2.4,up:3});
        if(k>=39&&k<48)for(const s of[-1,1])for(let i=0;i<4;i++)p(X+s*(14+(k%3)*2),G-34+i*6+(k%2),I[1]);star(p,k-48,X,G-18,11,FX_C.gold);puff(p,k-48,X,G-4,7);star(p,k-63,X,G-2,9,[I[0],I[1],I[2],'#ffffff']);puff(p,k-63,X,G,6)}
    }};
  // the wave: an old picture of the sea, in ink. X is its front foot, h its height, c how far it has curled over
  const claw=['..www..','.wwwww.','wwwwwww','wwwwwww','.wwwww.','..w.w..'];
  function wave(p,X,G,h,c,t,old){const N=64,out=[],inn=[];const top=h,R=h*.33;
    // back: a long rise from the right; then over the top and down into the claw; the front: hollow
    const lip=[X-R*1.25*c-4,G-top*.62+c*4],P1=[[X+h*1.25,G+2],[X+h*.72,G-top*.2],[X+h*.46,G-top*1.06],[X-R*.1,G-top*1.02]],P2=[[X-R*.1,G-top*1.02],[X-R*1.1,G-top*1.0],[X-R*1.5,G-top*.82],lip],Q=[lip,[X-R*.5,G-top*.78],[X+R*1.1,G-top*.62],[X+R*.42,G-top*.24]],Q2=[[X+R*.42,G-top*.24],[X+R*.05,G-top*.08],[X-R*.5,G+1],[X-R*1.2,G+2]];
    for(const[P,n]of[[P1,20],[P2,10],[Q,14],[Q2,8]])for(let i=0;i<n;i++)out.push(bez(P,i/n));out.push([X-R*1.2,G+2]);
    const y0=Math.floor(G-top*1.1),B=['#141a3c','#26336a','#41589c','#7f9fd4','#c8dcf4'];
    for(let y=y0;y<=G+2;y++){const xs=[];for(let i=0,j=out.length-1;i<out.length;j=i++){const[a,b]=out[i],[d,e]=out[j];if(b>y+.5!==e>y+.5)xs.push((d-a)*(y+.5-b)/(e-b)+a)}xs.sort((a,b)=>a-b);for(let q=0;q+1<xs.length;q+=2){const a=Math.ceil(xs[q]),b=Math.floor(xs[q+1]);for(let x=a;x<=b;x++){if(old>0&&fxRand(x*3+t,y)<old)continue;
        // the lines of the water run up the hollow and over
        const dx=x-(X-R*.2),dy=y-(G-top*.52),d=Math.hypot(dx*.9,dy),g=Math.sin(d*.62-t*.9+Math.atan2(dy,dx)*1.2),e=x-a<2||b-x<2&&y<G-3;p(x,y,e?B[0]:g>.72?B[4]:g>.2?B[3]:g>-.35?B[2]:B[1])}}}
    // the foam, with fingers
    const W0=(x,y,r,s)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d>r+.9||old>0&&fxRand(Math.round(x+i)*3,Math.round(y+j))<old)continue;p(x+i,y+j,d>r-.05?B[0]:i+j>r*.7?'#b9c8ea':i+j>0?'#e6eefb':'#ffffff')}};
    for(let i=0;i<13;i++){const u=i/12,q=u<.55?bez(P1,.62+u*.68):bez(P2,(u-.55)/.45),r=2.4+u*2.6+(i%3)*.7;W0(q[0]+Math.sin(t+i)*.6,q[1]+1,r*h/56)}
    for(let i=0;i<7;i++){const q=i<4?bez(P2,.35+i*.2):bez(Q,(i-3)*.09),a=(128+i*13+Math.sin(t*.8+i)*12)*D,l=(6+i%3*3)*h/56;for(let s=0;s<l;s+=.8){const r=1.9*(1-s/l)+.5,X1=q[0]+Math.cos(a+s*.05)*s,Y1=q[1]+Math.sin(a+s*.05)*s+2;for(let j=-r;j<=r;j++)for(let m=-r;m<=r;m++)p(X1+m,Y1+j,'#ffffff');if(s+.8>=l)for(const[m,n]of[[-2,0],[0,2],[-1,1]])p(X1+m,Y1+n,B[1])}}
    for(let i=0;i<9;i++){const a=fxRand(i,3)*2+2.2,l=8+((t*2.6+i*5)%15);p(lip[0]+Math.cos(a)*l,lip[1]+Math.sin(a)*l*.8-6,'#ffffff');p(lip[0]+Math.cos(a)*l+1,lip[1]+Math.sin(a)*l*.8-6,B[4])}
    for(let i=0;i<7;i++)W0(X-R*1.2+i*h*.36+Math.sin(t+i*2)*1.5,G+1,2.6+i%2)}
  const foam=(p,k,X,G)=>{if(k<3||k>20)return;for(let i=0;i<46;i++){const x=X-34+fxRand(i,2)*76,e=12+fxRand(i,4)*8;if(k>e)continue;const l=2+fxRand(i,5)*5*(1-(k-3)/18);for(let q=0;q<l;q++)p(x+q,G+1+fxRand(i,3)*7,i%3?'#ffffff':'#7f9fd4')}};
  const h=M.moves.hurt;M.moves.stun=[[h[1][0],2],[{...h[3][0],dx:5,mask:1},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
