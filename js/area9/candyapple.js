'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Candy-apple fencer: a red apple in a coat of glass-hard sugar. He pulled out his own stick to be his sword, wears the flat of candy that
// he cooled on as a musketeer's hat, and his cape is syrup that has not set. The best mirror at the festival is himself, so he never has to go far.
{
  const C={red:['#5e0a26','#a81230','#e92c3c','#ff7a6a'],syrup:['#9a3c14','#e07a20','#ffb43c','#fff0a8'],leaf:['#164a34','#2f8a48','#6cc858','#d0f490'],stick:['#8a5c34','#d6a868','#f6dca4','#fffbe0'],hose:['#8a5a78','#d8a8b4','#fbe4dc','#ffffff'],glove:['#a88aa8','#e2cfe0','#ffffff','#ffffff'],
    boot:['#3c1030','#6c1c44','#a83458','#f08080'],plain:['#a8602c','#dca04a','#f4d47c','#fff6c0'],ink:'#2c0a20'};
  const W=164,H=108,CX=92,GR=92,Z=Math.round,RAD=Math.PI/180,PI=Math.PI;
  const K={k:C.ink,w:'#ffffff',r:'#ff9a8a',p:'#ffc0b0',b:'#6a86e0'};
  const EYES={smug:['kkkkkk.kkkkkk','wwkkww.wwkkww','wwkkww.wwkkww','.wwww...wwww.'],open:['.wwww...wwww.','wwwwww.wwwwww','wkkwww.wkkwww','wkkwww.wkkwww','.wwww...wwww.'],shut:['.............','k....k.k....k','.kkkk...kkkk.'],down:['kkkkkk.kkkkkk','wwwwww.wwwwww','wwwkkw.wwwkkw','.wwkk...wwkk.'],wide:['.wwww...wwww.','wwwwww.wwwwww','wwkkww.wwkkww','wwkkww.wwkkww','wwwwww.wwwwww','.wwww...wwww.'],back:['kkkkkk.kkkkkk','wwwwkk.wwwwkk','wwwwkk.wwwwkk','.wwww...wwww.'],hurt:['k...k...k...k','.k.k.....k.k.','..k.......k..','.k.k.....k.k.','k...k...k...k'],fierce:['kk.........kk','kkkkk...kkkkk','wkkwww.wkkwww','wkkww...wkkww','.www.....www.'],shy:['.............','wwwwww.wwwwww','wwwwkk.wwwwkk','.wwkk...wwkk.']};
  const MOUTH={smirk:['......k','k...kk.','.kkk...'],grin:['kkkkkk','kwwwwk','.kkkk.'],o:['.kk.','krrk','krrk','.kk.'],flat:['kkkk'],kiss:['.k.','kkk','.k.'],wave:['.k..k.','k.kk.k'],sad:['.kkk.','k...k']};
  const ik=(a,b,l1,l2,s)=>{const D=Math.hypot(b[0]-a[0],b[1]-a[1])||.01,z=Math.max(1,D/(l1+l2));l1*=z;l2*=z;const d=Math.min(D,l1+l2-.05),t=Math.atan2(b[1]-a[1],b[0]-a[0]),q=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));return[a[0]+Math.cos(t+s*q)*l1,a[1]+Math.sin(t+s*q)*l1]};
  function hat(S,x,y,a,pl,t){ // the round flat of sugar, seen from a little below, and two leaves for a plume
    const c=Math.cos(a*RAD),s=Math.sin(a*RAD),q=(u,v)=>[x+u*c-v*s,y+u*s+v*c],o=[];
    const stem=q(3,-3);for(const[g,l,w]of[[-38+pl,17,7],[-74+pl*1.3,12,6]])S.shard(stem[0],stem[1],l,w,g+a+Math.sin(t*.35+l)*4,C.leaf,1);
    for(let j=-7;j<=7;j+=.5)for(let i=-21;i<=21;i+=.5){const d=(i/20)**2+(j/(4.4+(i<0?.6:0)))**2;if(d>1)continue;const e=1-d,l=-i/26-j/7+.1;o.push([...q(i,j),j>2.4&&e<.42?C.syrup[0]:e<.16?C.syrup[l>0?3:1]:Math.abs(i+7+j*1.3)<2.2&&j<1.6?C.syrup[3]:C.syrup[l>.35?2:l>-.5?2:1]])}
    S.part(o.map(([a1,b,c1])=>[Z(a1),Z(b),c1]),1);const b=q(1,-3.6);S.blob([[b[0],b[1],8,4.6,C.syrup,1]],1,(X,Y,k)=>Y>b[1]+1.6?C.red[2]:null)}
  function sword(S,h,a,bend=0,l=36){const u=[Math.cos(a*RAD),Math.sin(a*RAD)];let q=h;for(let i=1;i<=6;i++){const g=(a+bend*i*i/9)*RAD,n=[q[0]+Math.cos(g)*l/6,q[1]+Math.sin(g)*l/6];S.limb(q,n,3.4-i*.16,3.3-i*.16,C.stick,i>1?0:1);q=n}
    S.limb(h,[h[0]-u[0]*5,h[1]-u[1]*5],3,2.6,C.stick,1);const g=[h[0]+u[0]*4,h[1]+u[1]*4];S.limb([g[0]-u[1]*4.4,g[1]+u[0]*4.4],[g[0]+u[1]*4.4,g[1]-u[0]*4.4],3.6,3.6,C.syrup,1);return q}
  function draw(p){
    const{x=0,y=0,hip=[1,-17],ap=[-2,-15],lf=[-12,0],rf=[11,0],lh=[-25,-29],sa=188,bend=0,rh=[20,-43],hatp=[0,0,-7],pl=0,cf=5,cl=0,t=0,shine=0,eyes='smug',mouth='smirk',crack=0,plain=0,turn=0,sq=0,armed=1,cape=1,stuck=0,drip=0,hatOn=1,brow=0,held=0}=p,S=pxSheet(W,H),X=CX+x,Y=GR-y,A=([a,b])=>[X+a,Y+b],cx=X+hip[0]+ap[0],cy=Y+hip[1]+ap[1],rx=17+sq*.6,ry=15.4-sq*.6,R=plain?C.plain:C.red,arm=plain?C.plain:C.hose;
    // the cape of syrup: thick folds, bright where it catches the light, and it drips
    if(cape){const a=[cx+9,cy-8],b=[cx+21+cf*.35,cy+4-cl*.5],c=[cx+16+cf,Math.min(Y-5,Y-7-cl)],o=[];for(let i=0;i<=60;i++){const u=i/60,m=1-u,px=m*m*a[0]+2*m*u*b[0]+u*u*c[0],py=m*m*a[1]+2*m*u*b[1]+u*u*c[1],tx=2*m*(b[0]-a[0])+2*u*(c[0]-b[0]),ty=2*m*(b[1]-a[1])+2*u*(c[1]-b[1]),l=Math.hypot(tx,ty)||1,nx=-ty/l,ny=tx/l,w=5+u*8;
        for(let j=-w;j<=w;j+=.5){const f=Math.sin(j*.75+u*2.4+Math.sin(t*.3)*.8),k=u<.94?0:1;if(k&&Math.sin(j*1.3+1)<-.1)continue;const l2=f*.8+(j>0?.35:-.35);o.push([Z(px+nx*j),Z(py+ny*j),C.syrup[f>.93?3:l2>.1?2:l2>-.75?1:0]])}}
      for(const[k,j]of[[0,-9],[1,-3],[2,4],[3,10]]){const e=(t*.35+k*2.3)%7,q=[c[0]-j*.9,c[1]+1];for(let i=0;i<2+e*.6;i++)o.push([Z(q[0]),Z(q[1]+i),C.syrup[2]],[Z(q[0])+1,Z(q[1]+i),C.syrup[1]])}
      S.part(o.filter(q=>q[1]<=GR),1)}
    const leg=(h,f,far)=>{const a=[hip[0]+h,hip[1]],e=[f[0],-3-f[1]],k=ik(a,e,8,8,far?1:1);S.limb(A(a),A(k),6.4,5.6,plain?C.plain:C.hose,1).limb(A(k),A(e),5.4,5,plain?C.plain:C.hose,0);if(plain)S.limb(A([e[0]+1,e[1]+1.4]),A([e[0]-3,e[1]+1.6]),3.6,3,C.plain,1);else{const m=[k[0]+(e[0]-k[0])*.25,k[1]+(e[1]-k[1])*.25];S.limb(A(m),A(e),6,5.4,C.boot,1).limb(A([e[0]+1.4,e[1]+1]),A([e[0]-4.6,e[1]+1.6]),4.2,3.4,C.boot,0).limb(A([m[0]-3,m[1]]),A([m[0]+3,m[1]-.4]),3,3,C.syrup,1)}};
    leg(4,rf,1);
    const shR=[cx-X+13,cy-Y+3],shL=[cx-X-13,cy-Y+5];
    const limb=(s,h,k)=>{const e=ik(s,h,9,9,k);S.limb(A(s),A(e),plain?4.8:6.4,plain?4.4:5.6,arm,1).limb(A(e),A(h),4.4,3.8,arm,0);const d=[h[0]-e[0],h[1]-e[1]],l=Math.hypot(...d)||1;if(!plain)S.limb(A([h[0]-d[0]/l*3,h[1]-d[1]/l*3]),A([h[0]-d[0]/l*2,h[1]-d[1]/l*2]),6,6,C.glove,1);S.blob([[X+h[0],Y+h[1],3.3,3.2,plain?C.plain:C.glove,1]],1)};
    if(!p.front)limb(shR,rh,p.re||-1);
    leg(-4,lf,0);
    // the apple
    S.blob([[cx-6.5,cy-2.5,rx-6,ry-2,R],[cx+6.5,cy-2.5,rx-6,ry-2,R],[cx,cy+1,rx-1.4,ry-.6,R,1]],1,(a,b,k)=>{const nx=(a-cx)/rx,ny=(b-cy)/ry,d=nx*nx+ny*ny,l=-.55*nx-.62*ny;
      if(plain){const g=Math.hypot((nx-.62)/.52,(ny+.1)/.85);if(g<1)return g>.86&&(Z(a)+Z(b))%2?null:k>1?'#f0806a':k?'#d85a50':'#a83a40';if((Z(a)*7+Z(b)*13)%37===0)return'#fff6c0';return null}
      if(d>.66&&nx>.1&&ny>.05&&d<.9)return'#ff6a50';if(ny<-.62&&Math.abs(nx)<.5)return R[0];return R[l>.62?3:l>.08?2:l>-.38?2:l>-.62?1:1-(d>.92?1:0)]});
    // his shine: a window at rest; when he wants it, it slides round to where he can see himself
    if(!plain){const u=shine;if(u<.4){const a=Z(cx+5+u*3),b=Z(cy-10+u*22);S.map(['wwww.www..','wwww.wwww.','wwww.wwww.','..........','wwww.wwww.','.www.wwwp.','......pp..'],{w:'#ffffff',p:'#ffb8a8'},a,b,0);S.map(['pp','pp','p.'],{p:'#ff9a8a'},Z(cx-15),Z(cy+4),0)}
      else{const a=cx+4,b=cy+7-(1-u)*8,o=[];for(let j=-6;j<=6;j++)for(let i=-7;i<=7;i++){const d=(i/7)**2+(j/5.6)**2;if(d<=1)o.push([Z(a)+i,Z(b)+j,d>.74?'#ffffff':i+j<-4?'#ffe6dc':'#ff9a90'])}S.part(o,0);if(u>.9)S.map(shine>1.4?['kk...kk','........','.k...k.','..kkk..']:['kk...kk','.k...k.','........','..kkk..'],K,Z(a)-3,Z(b)-2,0)}}
    if(crack){const L=[[[-2,-13],[1,-8],[-1,-4],[3,-1]],[[3,-1],[8,1],[10,6],[14,7]],[[-1,-4],[-7,-5],[-9,-10]],[[3,-1],[1,5],[4,9],[2,14]],[[1,5],[-6,8],[-12,6]],[[1,-8],[7,-9],[11,-6]]];for(const l of L.slice(0,crack*2))for(let i=0;i<l.length-1;i++){const[a,b]=[l[i],l[i+1]];for(let k=0;k<=8;k++){const u=k/8;S.part([[Z(cx+a[0]+(b[0]-a[0])*u),Z(cy+a[1]+(b[1]-a[1])*u),'#ffe6dc'],[Z(cx+a[0]+(b[0]-a[0])*u)+1,Z(cy+a[1]+(b[1]-a[1])*u)+1,C.red[0]]],0)}}}
    // the face
    if(turn<.9&&turn>-.9){const fx=Z(cx-12+turn*8),fy=Z(cy-4),E=EYES[eyes];S.map(E,K,fx,fy+4-E.length+(eyes==='open'||eyes==='wide'||eyes==='fierce'?1:0),0);
      const bl=eyes==='wide'||eyes==='shy'?-2:0;if(eyes!=='fierce'&&eyes!=='hurt')S.map(['.kkkk...kkkk.'],K,fx,fy-2+bl-brow,0);
      const m=MOUTH[mouth];S.map(m,K,fx+(mouth==='smirk'?2:3),fy+6,0);if(!plain)S.part([[fx+11,fy+6,C.ink]],0);else S.map(['pp.........pp'],{p:'#f08a70'},fx,fy+6,0);
      if(drip>0){const a=fx+3,o=[];for(let i=0;i<drip;i++)o.push([a,fy-9+i,C.syrup[2]],[a+1,fy-9+i,C.syrup[1]]);S.part(o,0);S.blob([[a+.5,fy-9+drip,1.9,2.2,C.syrup]],0)}}
    // the hat, on his head or in his hands
    const hx=cx+hatp[0],hy=cy-ry+1+hatp[1];if(hatOn&&!held)hat(S,hx,hy,hatp[2],pl,t);
    if(p.front)limb(shR,rh,p.re||-1);
    if(armed)sword(S,A(lh),sa,bend);limb(shL,lh,p.le||1);
    if(held){S.shard(cx+9,Y+hip[1]-5,11,6,-50+Math.sin(t)*6,C.leaf,1).shard(cx+7,Y+hip[1]-5,9,5,-88+Math.sin(t)*6,C.leaf,1);const T=pxSheet(W,H);T.blob([[CX,54,15,8,C.syrup]],1,(a,b,k)=>{const d=Math.hypot((a-CX)/15,(b-54)/8);if(d<.5)return d>.38?C.red[2]:C.syrup[a+b<CX+53?3:2];return d>.84?C.syrup[k>1?3:1]:C.syrup[k>0?2:1]});const o=[];T.g.forEach((r,b)=>r.forEach((q,a)=>q&&o.push([a-CX+cx,b-54+Y+hip[1]+1,q])));S.part(o,1);S.blob([[cx-15,Y+hip[1],3.4,3.2,C.plain]],1).blob([[cx+13,Y+hip[1]+1,3.4,3.2,C.plain]],1)}
    // syrup between his boot and the snow
    if(stuck){const f=A([lf[0]-1,-lf[1]-1]);for(const[a,b]of[[-6,-3],[-1,0],[4,3]]){const n=Math.max(1,GR-f[1]),o=[];for(let i=0;i<=n;i++){const u=i/n,w=1.7-Math.sin(u*PI)*Math.min(1.2,n*.09);for(let j=-w;j<=w;j+=.7)o.push([Z(f[0]+b+(X+stuck[0]+a-f[0]-b)*u+j),Z(f[1]+i),C.syrup[j<0?3:1]])}S.part(o,0)}}
    for(let b=GR+2;b<H;b++)S.g[b].fill(null);return S.done()}
  const mix=(a,b,u)=>typeof b==='number'?a+(b-a)*u:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,flip:0,y:0,hip:[1,-17],ap:[-2,-15],lf:[-12,0],rf:[11,0],lh:[-25,-29],sa:188,bend:0,rh:[20,-43],hatp:[0,0,-7],pl:0,cf:5,cl:0,t:0,shine:0,eyes:'smug',mouth:'smirk',crack:0,plain:0,turn:0,sq:0,armed:1,cape:1,stuck:0,drip:0,hatOn:1,brow:0,held:0,front:0,re:-1,le:1},SNAP='flip eyes mouth crack plain armed cape stuck hatOn held front re le'.split(' ');
  let clock=0;const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q),t:clock++},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||j==='t'||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // en garde: he is never quite still, knees first and the leaves last
  const GUARD=(k,q={})=>({hip:[1,-17+(k%8<4?1:0)],sa:188+Math.sin(k*.8)*4,pl:k%8<4?-3:4,rh:[20,-43+(k%8<4?1:0)],cf:5+Math.sin(k*.5),...q});
  const GLIDE={hip:[3,-18],ap:[-6,-14],lf:[-6,0],rf:[24,11],lh:[-27,-36],sa:196,rh:[24,-37],hatp:[1,0,-13],pl:16,cf:26,cl:16,eyes:'shut',mouth:'smirk'};
  const COCK={hip:[7,-13],ap:[1,-14],lf:[-9,0],rf:[14,0],lh:[-13,-27],sa:183,rh:[23,-40],hatp:[1,0,2],pl:8,cf:3,eyes:'fierce'},LUNGE={hip:[-5,-11],ap:[-7,-13],lf:[-23,0],rf:[19,0],lh:[-39,-25],sa:181,rh:[21,-17],hatp:[2,-1,-15],pl:22,cf:20,cl:11,eyes:'fierce',mouth:'grin'};
  const HIT={dx:9,hip:[4,-17],ap:[6,-13],lf:[-9,5],rf:[14,0],lh:[-18,-44],sa:238,rh:[24,-20],hatp:[3,-11,24],pl:-20,cf:-4,eyes:'hurt',mouth:'o',crack:1,sq:-2};
  const NUDE={plain:1,cape:0,armed:0,lh:[-13,-17],rh:[11,-16],re:1,front:1,lf:[-5,0],rf:[5,0],hip:[0,-15],ap:[0,-13],eyes:'wide',mouth:'o'};
  const TIP=k=>({lf:[[-9,0],[-2,5],[5,0],[1,0]][k%4],rf:[[5,0],[1,0],[-6,0],[-1,5]][k%4],hip:[0,-15-(k%2)]});
  const M=MONSTERS.candyapple={draw,w:W,h:H,x:CX,g:GR,land:20,gone:62,
    under(p,mp,mx,G){if(mp.plain||mp.flip)return;for(let j=0;j<=4;j++)for(let i=-19;i<=19;i++){const d=(i/18)**2+((j-1.6)/2.4)**2;if(d<1)p(mx+i,G+j,d>.7?'#c8641c':i<-5&&j<2?'#fff0a8':'#ffb43c')}},
    moves:{
    // one long glide on one foot, a full turn, a stop; and only then does the hat arrive. He salutes himself first
    arrive:track([[(k,u)=>({...GLIDE,dx:92-80*(1-(1-u)**1.6),y:0,rf:[24,11+Math.sin(k*.5)*1.5],ap:[-6,-14+Math.sin(k*.4)*.6]}),16],[k=>({hip:[2,-19],ap:[-1,-15],lf:[-2,0],rf:[3+k,8],lh:[-9+k,-34],sa:250,rh:[9-k,-30],front:1,turn:[.5,1,1,-1,-.6,-.2][k],dx:12-k*2,cf:[14,2,-22,-26,-10,8][k],cl:8,hatp:[0,-2-k*1.4,k*6],pl:k*7,eyes:'shut',flip:k===2||k===3?1:0}),6],[{sq:1.6,hip:[1,-15],hatp:[0,-13,10],pl:-24,cf:12,eyes:'smug',lh:[-19,-32],sa:262,rh:[17,-20]},3,2],[{hatp:[0,1,-4],pl:14,cf:3,lh:[-16,-33],sa:264,rh:[16,-20],eyes:'shut',sq:1},2,2,'in'],[{lh:[-16,-35],sa:267,rh:[16,-20],eyes:'shut',hip:[1,-18]},8,3],[{lh:[-30,-24],sa:196,rh:[20,-43],pl:6},3,1],[k=>GUARD(k),4,2]]),
    // the shine comes round. He sees somebody wonderful in it, puts a leaf straight; then something runs down the wonderful forehead
    idle:track([[k=>GUARD(k),16],[k=>({shine:Math.min(1,k/5),eyes:k>2?'down':'smug',lh:[-24,-13],sa:140,rh:[17,-22],mouth:'flat',ap:[-2,-15+(k>3?.6:0)]}),7,3],[k=>({shine:k>9?1.5:1,eyes:'down',lh:[-24,-12],sa:138,rh:[k<4?17:15,k<4?-22:-47],re:k<4?-1:1,front:k>=4?1:0,mouth:'smirk',hatp:[0,0,-7+(k>5?(k%4<2?-3:1):0)],pl:k>5?(k%4<2?-10:8):0,brow:k>9?1:0}),16,3],[k=>({shine:.8-k*.2,eyes:k<4?'smug':'back',drip:1+k*2,lh:[-24,-14],sa:142,rh:[17,-26],mouth:'flat',brow:k>3?2:0}),5],[{eyes:'wide',mouth:'o',drip:12,lh:[-25,-16],sa:150,rh:[22,-38],hip:[1,-18],sq:-1,pl:-10,hatp:[0,-3,-3]},5,1],[k=>({eyes:'shut',mouth:'wave',drip:Math.max(0,8-k*3),front:1,rh:[[-6,-34],[0,-40],[-7,-38],[1,-34],[-5,-40],[2,-36]][k%6],lh:[-24,-14],sa:146,ap:[-2+(k%2),-15]}),7,2],[k=>GUARD(k+4),12,4]]),
    // once, twice, and with everything he has. It is a perfect lunge, and it has perfect grip
    attack:track([[{...COCK,dx:8},5,3],[{...LUNGE,dx:0,sa:184},3,1],[{...COCK,dx:-3,hip:[5,-14]},2,1],[{...LUNGE,dx:-13,sa:178},3,1],[{...COCK,dx:-8,hip:[9,-12],ap:[4,-14],lh:[-8,-26],pl:14,cf:-2,sq:1},5,3],[{...LUNGE,dx:-26,lh:[-39,-22],lf:[-26,0],bend:9},2,1],[{...LUNGE,dx:-26,lh:[-39,-22],lf:[-26,0],bend:4,eyes:'smug',mouth:'grin',stuck:[-26]},5,2],
      [{dx:-25,hip:[5,-13],ap:[4,-14],lf:[-22,1],rf:[17,0],lh:[-22,-25],sa:172,rh:[19,-30],eyes:'open',mouth:'flat',stuck:[-26],cf:2},3,2],[k=>({dx:-25,hip:[9+(k%2),-13],ap:[8,-13],lf:[-18,3+(k%2)],rf:[21,0],lh:[-13,-22],rh:[-9,-19],front:1,sa:158,eyes:'shut',mouth:'grin',stuck:[-26],cf:-5,pl:-14}),6,2],[(k,u)=>({dx:-21+21*(1-(1-u)**1.8),y:k<4?[4,6,5,2][k]:0,hip:[6,-14],ap:[8,-12],lf:[-13,Math.max(0,8-k)],rf:[13,k<4?4:0],lh:[-20,-40+k*2],sa:220-k*4,rh:[25,-34],eyes:'wide',mouth:'o',cf:-14+k*2,pl:-24+k*3,hatp:[-2,Math.max(-6,-6+k-4),-16]}),9],[{sq:2,hip:[1,-14],hatp:[0,1,-6],eyes:'shut',pl:12},3,2],[k=>GUARD(k),5,3]]),
    hurt:[[{...B0,...HIT,t:4},2],[{...B0,...HIT,dx:12,lf:[-9,0],hip:[5,-16],ap:[5,-13],hatp:[3,-6,14],pl:-8,sa:226,lh:[-20,-39],t:8},4],[{...B0,dx:6,hip:[1,-14],sq:1.4,hatp:[0,1,-3],eyes:'open',mouth:'flat',crack:1,lh:[-23,-24],sa:176,t:11},3],[{...B0,dx:2,crack:1,eyes:'back',mouth:'flat',t:13},2]],
    // the sugar goes, all of it. Under it he is an ordinary apple. He has only the hat to put in front of him
    escape:track([[{...HIT},3],[{...HIT,dx:11,crack:2,lf:[-9,0],hatp:[2,-3,8],eyes:'wide',mouth:'o'},3,2],[k=>({dx:10+(k%2),crack:3,eyes:k<4?'down':'wide',mouth:'flat',lh:[-22,-18],sa:150,rh:[18,-22]}),7,2],[{...NUDE,dx:10,hatp:[0,-15,20],sq:-1,lh:[-20,-36],rh:[20,-36],front:0,re:-1,lf:[-8,3],rf:[8,3],y:3},3],[{...NUDE,dx:10,hatp:[0,-22,60],eyes:'down',mouth:'flat',lh:[-17,-22],rh:[17,-22],front:0,re:-1},3,2],[{...NUDE,dx:10,held:1,eyes:'wide',mouth:'o',sq:1},6],[{...NUDE,dx:10,held:1,eyes:'shy',mouth:'wave'},5],[(k,u)=>({...NUDE,...TIP(k>>1),dx:10+22*u,held:1,eyes:k<8?'open':'shy',mouth:'wave'}),13],[(k,u)=>({...NUDE,...TIP(k),flip:1,dx:34+98*u,y:k%2?3:0,held:1,eyes:'shut',mouth:'o'}),12],[{...NUDE,dx:150},3]])},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,SY=C.syrup,GL=['#a81230','#e92c3c','#ff9a8a','#ffffff'];
      const q=((M.moves[mv]||[])[k]||[])[0];
      const trail=(a,b,f=0)=>{for(let X=Z(a);X<=b;X++){if(fxRand(X,3)<f)continue;const w=1.6+Math.sin(X*.35)*.7;for(let j=0;j<=w;j++)p(X,G+1+j,j<1?(X%7<2?SY[3]:SY[2]):SY[1])}};
      const glass=(t,X,Y,n,s,v0=2.4)=>{if(t<0||t>22)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*6.28,v=v0*(.4+fxRand(i,s+1)),X1=X+Math.cos(a)*v*t,Y1=Math.min(G+1+i%3,Y+Math.sin(a)*v*t*.8-t*1.4+t*t*.17);if(t>15&&(i+t)%2)continue;const z=1+(i%3>1?1:0),c=GL[(i+(t>>1))%4];for(let j=0;j<=z;j++)for(let b=0;b<=z-j;b++)p(X1+(i%2?b:-b),Y1+j,j+b===0?'#ffffff':c)}};
      const slip=(X,Y,l,c)=>{for(let i=0;i<l;i++)p(X+i,Y,c[i<l*.3?3:i<l*.7?2:1])};
      if(mv==='arrive'){if(q)trail(x+q.dx-4,x+100,k>24?(k-24)/14:0);if(k<16)for(let i=0;i<3;i++)bits(p,(k+i*2)%6,x+(q?q.dx:0)-9,G-1,3,SY,{sp:1.5,up:1.6,seed:i+(k>>2),dir:-.8,life:6});ring(p,k-20,x+2,G+1,8,30,SY,.22,7);puff(p,k-20,x-8,G,6);puff(p,k-20,x+12,G,6,FX_C.snow,3);glint(p,k-29,x-15,G-68,5);glint(p,k-32,x-15,G-54,3)}
      if(mv==='idle'){const t=k%68;for(const[s,a,b]of[[25,-26,-30],[31,-21,-22],[36,-30,-17]])glint(p,t-s,x+a,G+b,3,FX_C.gold);if(t>=33&&t<43){const u=t-33,X=x-24-u*1.6+Math.sin(u)*1.5,Y=G-31-u*2;for(const[a,b]of[[0,0],[2,0],[-1,1],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[1,3]])p(X+a,Y+b,b?'#ff6f87':'#ffb4c0')}}
      if(mv==='attack'){if(q&&k<40)trail(x+q.dx-24,x+10,k>34?(k-34)/7:0);
        for(const[t,X,l]of[[5,x-42,26],[10,x-55,26],[18,x-71,34]]){const u=k-t;if(u>=0&&u<3)for(const[b,m]of[[-27,1],[-31,.6],[-23,.6],[-37,.35]])slip(X+u*7,G+b,l*m*(1-u*.25),SY);puff(p,u,X+44,G,6,FX_C.snow,t)}
        for(const[t,X]of[[5,x-74],[10,x-87]])glint(p,k-t,X,G-26,4);
        star(p,k-19,hx+45,G-26,15,FX_C.gold);star(p,k-20,hx+38,G-26,9,['#a81230','#e92c3c','#ff9a8a','#ffffff']);bits(p,k-19,hx+42,G-26,24,SY,{sp:3.6,up:1.8,seed:4});ring(p,k-19,hx+42,G-26,4,20,FX_C.gold,.95,6);
        // the boot, and how much it does not want to come
        if(k>=28&&k<34&&k%2)for(const[a,b]of[[-61,-9],[-65,-4],[-43,-8]])for(let i=0;i<3;i++)p(x+a+(a<-53?-i:i),G+b-i,'#ffffff');star(p,k-34,x-51,G-3,9,SY);bits(p,k-34,x-51,G-3,18,SY,{sp:3,up:2.4,seed:7});if(k>=34&&k<48){for(let i=-6;i<=6;i++)for(let j=0;j<3;j++)if((i/6)**2+((j-1)/1.5)**2<1)p(x-52+i,G+j,i<-1&&j<1?SY[3]:SY[2])}
        puff(p,k-38,x-16,G,5);puff(p,k-43,x+4,G,7);puff(p,k-43,x-12,G,6,FX_C.snow,5)}
      if(mv==='hurt'||mv==='stun'){glass(k,x-6,G-36,14,2);bits(p,k,x-8,G-34,12,SY,{sp:2.6,seed:3});if(mv==='stun')for(let i=0;i<3;i++)glint(p,(k+i*5)%15,x-6+i*12,G-54-i%2*8,3)}
      if(mv==='escape'){glass(k,x-6,G-36,14,2);if(k>=6&&k<13)for(let i=0;i<3;i++)glint(p,(k+i*3)%9,x+i*10,G-42+i*8,2,FX_C.ice);
        star(p,k-13,x+8,G-32,18,GL);glass(k-13,x+8,G-32,52,6,3.4);glass(k-14,x+8,G-22,24,11,2);bits(p,k-13,x+8,G-24,34,SY,{sp:3.4,up:1.6,seed:9});ring(p,k-13,x+8,G-30,10,38,GL,.9,7);puff(p,k-15,x-6,G,8);puff(p,k-15,x+22,G,8,FX_C.snow,4);
        // his sword stands in the snow where he left it, in a red puddle
        if(k>=14&&k<66){const a=k<19?k-14:5,X=x-18;for(let j=0;j<=4;j++)for(let i=-a*3.4;i<=a*3.4;i++){const d=(i/(a*3.4+.1))**2+((j-1.6)/2.4)**2;if(d<1&&(k<58||(Z(i)+j+k)%2))p(x+6+i,G+j,d>.7?SY[1]:i<-a?SY[3]:SY[2])}
          const s=k<18?(18-k)*7:0,w=k<26?Math.sin(k*1.9)*(26-k)*.35:0;if(k<60||k%2)for(let i=0;i<32;i++){const u=i/32,X1=X+w*u*u;for(let j=-1;j<=1;j++)p(X1+j,G+1-i-s,j<0?C.stick[3]:j<1?C.stick[2]:C.stick[1]);p(X1-2,G+1-i-s,C.ink);p(X1+2,G+1-i-s,C.ink)}if(k<60||k%2)for(let i=-4;i<=4;i++)for(let j=0;j<3;j++)p(X+w*.6+i,G-24-s+j,j<1?SY[3]:j<2?SY[2]:SY[1])}
        if(k>=26&&k<34)for(const a of[-9,30]){const Y=G-46+(k-26)*.7;p(x+a,Y,'#e6fbff');p(x+a,Y+1,'#6cc8f2');p(x+a+1,Y+1,'#a6e8ff')}
        for(let i=0;i<6;i++)puff(p,k-43-i*2,x+26+i*17,G,4.6,FX_C.snow,i)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
