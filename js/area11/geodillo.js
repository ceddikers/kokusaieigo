'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Geode armadillo: from outside, a grey stone with ears. Nobody has ever said anything about its looks, and that is how it likes it,
// because inside it is so beautiful that it does not know where to look. There is a small crack in its back. It hopes you have not seen.
{
  const C={stone:['#4b475c','#85808f','#bdb8bf','#f0ede8'],skin:['#8a5566','#c98d84','#efbf9f','#ffe6c8'],ear:['#8f4a68','#d9778c','#ffa8a4','#ffd6c4'],gem:['#41167c','#7d35d6','#bd74fb','#f3d2ff'],deep:['#260a4e','#41167c','#6326b0','#8f48e8'],agate:['#b49ad6','#e4d3f6','#ffffff','#ffffff'],claw:['#a08a84','#e9dccb','#fffaf0','#ffffff'],ink:'#1d1130',blush:'#ff7f9c'};
  const W=150,H=130,CX=75,GR=110,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,R=21,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const EYES={shy:['kkk...kkkk.','wkk...wwkkk','kkk...wkkkk','kkk...kkkkk','.k.....kkk.'],down:['...........','.kk....kkk.','kkk...kkkkk','kkk...kkkkk','wk....wwkk.'],shut:['...........','...........','kkk...kkkkk','.k.....kkk.','...........'],back:['.kk...kkkk.','kkw...kkkww','kkk...kkkkw','kkk...kkkkk','.k.....kkk.'],tight:['k.....kk...','.kk.....kk.','..kk......k','.kk.....kk.','k.....kk...'],
    wide:['www...wwwww','wkw...wkkkw','wkw...wkkkw','wkw...wkkkw','www...wwwww'],joy:['...........','.k.....kkk.','k.k...k...k','...........','...........'],wet:['.kk...kkkk.','wkk...wwkwk','kkk...kkkkk','kww...kkwwk','.ww....www.']};
  const L=(nx,ny)=>{const d=nx*nx+ny*ny,l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-d));return l>.8?3:l>.32?2:l>-.14?1:0};
  // a zigzag line across its shell; the light looks out of it
  const zig=v=>Math.sin(v*.9)*1.6+(Math.floor(v/4)%2?1.2:-1.2);
  // rolled up: a ball of plates. a = how far it has turned; crack 0..1
  function ball(S,x,y,a,crack=0,r=R){const o=[],c=Math.cos(a*D),s=Math.sin(a*D);for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d>r+.3)continue;const nx=i/r,ny=j/r,u=(i*c+j*s)/r,v=(-i*s+j*c)/r;let t=L(nx,ny);const q=Math.asin(clamp(u/Math.sqrt(Math.max(.02,1-v*v)),-1,1))/Math.PI*7+3.5,b=Math.floor(q),f=q-b,la=Math.asin(clamp(v,-1,1))*5.6+(b%2)*.5;
      const g=((la%1)+1)%1;if(f<.13)t=Math.max(0,t-2);else if(f<.3)t=Math.min(3,t+1);else if(g<.16)t=Math.max(0,t-1);let q1=C.stone[t];
      if(fxRand(Z(u*9)+40,Z(v*9)+60)>.93)q1=C.stone[Math.max(0,t-1)];
      if(crack>0){const w=Math.abs(u*r-zig(v*r));if(w<crack*2.6)q1=w<crack*1.2?'#ffffff':C.gem[3];else if(w<crack*2.6+1.2)q1=C.gem[t>1?2:1]}
      o.push([x+i,y+j,q1])}S.part(o,1)}
  // one half of the stone, opened. side -1 left, 1 right; th 0 (shut) .. 90 (facing us)
  function half(S,x,y,side,th,lit,r=R){const s=Math.sin(th*D),mx=x+side*r*s,rx=Math.max(.6,r*s),o=[],q=[];
    for(let j=-r;j<=r;j++)for(let i=0;i<=r;i++){const d=Math.hypot(i,j)/r;if(d>1.01)continue;const t=L(side*i/r,j/r),f=(Math.atan2(j,i+r*.5)*4.2+20)%1;o.push([mx+side*i,y+j,C.stone[f<.16?Math.max(0,t-2):f<.32?Math.min(3,t+1):t]])}S.part(o,1);
    for(let j=-r;j<=r;j++)for(let i=-Math.ceil(rx);i<=rx;i++){const u=i/rx,v=j/r,d=Math.hypot(u,v);if(d>1)continue;const a=(Math.atan2(v,u)/TAU+1)*17,n=Math.floor(a),f=a-n,k=n%17,tip=.2+fxRand(k,5)*.24,e=(d-tip)/(.72-tip),w=.12+e*.42;let c;
      if(d>.9)c=C.stone[v<-.2||u<-.5?3:v<.5?2:1];else if(d>.82)c=C.agate[u+v<0?2:1];else if(d>.77)c=C.gem[1];else if(d>.71)c=C.agate[u+v<.3?1:0];
      else if(d>tip&&Math.abs(f-.5)<w){const up=-u*.5-v*.8;c=C.gem[clamp(Z(1.5+up*.8+(f<.5?.6:-.5)+(e<.25?1:0)+lit*1.2),0,3)];if(e<.14)c='#ffffff'}
      else c=lit>.6?(d<.3?'#ffffff':C.gem[3]):lit>.2?C.gem[2]:C.deep[d<.3?0:d<.5?1:2];q.push([mx+i,y+j,c])}S.part(q,1)}
  const ear=(S,x,y,a,l=13,far)=>{const u=Math.sin(a*D),v=-Math.cos(a*D),o=[];for(let t=0;t<=1;t+=.03){const w=3.9*Math.sin(Math.PI*Math.min(1,.16+t*.84))**.8;for(let d=-w;d<=w;d+=.5){const e=Math.abs(d)>w-1.2||t>.9;o.push([x+u*l*t-v*d,y+v*l*t+u*d,e?C.stone[far?1:d<0?2:1]:C.ear[far?0:d<-.6?2:1]])}}S.part(o,1)};
  // head: skull under a stone cap, a long soft snout. (x,y) = middle of the skull, a turns it
  function head(S,x,y,a,p){const{eyes='shy',ears=[0,0],blush=1,mouth=''}=p,c=Math.cos(a*D),s=Math.sin(a*D),at=(u,v)=>[x+u*c-v*s,y+u*s+v*c],e0=at(3,-6),e1=at(-3,-7);
    ear(S,e0[0]+3,e0[1],a+22+ears[1],13,1);ear(S,e1[0]+2,e1[1]+1,a-6+ears[0],14,0);
    S.blob([[x,y,9.4,8.2,C.skin,1],[...at(-8,3),6.6,5.4,C.skin,0],[...at(-14,5),4.4,3.7,C.skin,0],[...at(-18,5.6),2.9,2.6,C.skin,0]],1);
    {const o=[];for(let v=-9;v<=0;v+=.5)for(let u=-9;u<=10;u+=.5){const d=Math.hypot((u-.6)/9.9,(v+.2)/8.8);if(d>1||v>-2.6+(u+2)**2*.028-(u<-5?(-5-u)*.4:0))continue;o.push([...at(u,v),C.stone[clamp(L((u-.6)/11,v/9)-((u+20)%3.2<.7||(v+20)%2.8<.6?1:0),0,3)]])}S.part(o,1)}
    const n=at(-20.4,4.8);S.blob([[n[0],n[1],2.1,1.9,C.ear]],1).part([[n[0]-1,n[1]-1,'#ffffff']]);
    const E=at(-7,-.6);S.map(EYES[eyes],{k:C.ink,w:'#ffffff'},Z(E[0]-5.5),Z(E[1]-2.5));
    if(blush){const b=at(-.6,4.4),q=at(-12,2.8);for(const[u,v]of[[0,0],[1,0],[2,0],[-1,0],[0,1],[1,1]])S.part([[b[0]+u,b[1]+v,C.blush]]);if(blush>1)for(const[u,v]of[[-2,0],[3,0],[2,1],[-1,1],[0,-1],[1,-1]])S.part([[b[0]+u,b[1]+v,C.blush]]);S.part([[q[0],q[1],C.blush],[q[0]+1,q[1],C.blush]])}
    const m=at(-13,8);if(mouth==='o')S.map(['.kk.','kmmk','.kk.'],{k:C.ink,m:'#a03050'},Z(m[0]-2),Z(m[1]-2));else if(mouth==='wail')S.map(['.kkk.','kmmmk','kmmmk','.kkk.'],{k:C.ink,m:'#a03050'},Z(m[0]-2),Z(m[1]-2));else if(mouth==='smile')S.map(['k...k','.kkk.'],{k:C.ink},Z(m[0]-1),Z(m[1]-2));else S.map(['kk','.k'],{k:'#8a5566'},Z(m[0]),Z(m[1]-2))}
  const paw=(S,x,y,a=180)=>{for(const d of[-34,0,34])S.limb([x,y],[x+Math.cos((a+d)*D)*4.4,y+Math.sin((a+d)*D)*4.4],2.2,1.2,C.claw,0);S.blob([[x,y,2.9,2.7,C.skin]],1)};
  function draw(p){
    const{mode='stand',y=0,lean=0,crouch=0,hd=[0,0],ha=0,near=[-13,-21],far=[-17,-22],feet=[0,0],tail=0,crack=.0,spin=0,th=0,lit=0,sq=0,paws=1,belly=0}=p,S=pxSheet(W,H),G=GR-y;
    if(mode==='ball'){if(sq){const T=pxSheet(W,H);ball(T,CX,GR-R,spin,crack);const sx=1+sq*.08,sy=1-sq*.1,q=[];for(let j=GR-R*2-9;j<=GR;j++)for(let i=CX-R-8;i<=CX+R+8;i++){const c=T.g[Z(GR-(GR-j)/sy)]?.[Z(CX+(i-CX)/sx)];if(c)q.push([i,j-y,c])}S.part(q,0)}else ball(S,CX,G-R,spin,crack);
      // what looks out of the ball: first one ear, then the other, then two eyes
      if(p.peep){const e=p.peep;ear(S,CX-1,G-R*2+3+(e<2?4:0),14+(p.ears?p.ears[1]:0),12,1);if(e>1)ear(S,CX-9,G-R*2+5,-12+(p.ears?p.ears[0]:0),13,0);if(e>2){S.blob([[CX-9,G-R-4,9,5,C.skin]],1);S.map(EYES[p.eyes||'back'],{k:C.ink,w:'#ffffff'},CX-15,G-R-6)}}return S.done()}
    if(mode==='open'){ // the two halves of it, and between them somebody who would like to be somewhere else
      for(const s of[-5,5]){S.limb([CX+s*.6,G-7],[CX+s,G-2],5,5,C.skin,1);paw(S,CX+s-1,G-2,180)}
      half(S,CX,G-R-3,1,th,lit);half(S,CX,G-R-3,-1,th,lit);
      head(S,CX+3+hd[0],G-R*2-3+hd[1],ha,p);
      if(paws){const q=[CX+3+hd[0],G-R*2-3+hd[1]];S.limb([CX+3,q[1]+14],[q[0]-2,q[1]+3],5.6,5,C.skin,1);S.limb([CX-2,q[1]+14],[q[0]-9,q[1]+4],5.6,5,C.skin,1);for(const[a,b]of[[-3,0],[-10,1]]){S.blob([[q[0]+a,q[1]+b,4,3.8,C.skin]],1);for(const d of[-2.4,0,2.4])S.part([[q[0]+a+d,q[1]+b-3.4,C.claw[3]],[q[0]+a+d,q[1]+b-4.4,C.claw[1]]])}}
      return S.done()}
    // standing on its hind legs, back a little round, hands together
    const at=(u,v)=>{const q=(v+6)*lean*-.0174;return[CX+u-q,G+v+crouch*clamp(-v/30,0,1)]};
    {const o=[];let X=CX+14,Y=G-9,a=20+tail*.3;for(let i=0;i<26;i++){const w=5.6*(1-i/27)+.7;a-=1.1+tail*.12;X+=Math.cos(a*D)*1.05;Y+=Math.sin(a*D)*1.05;const nx=-Math.sin(a*D),ny=Math.cos(a*D);for(let d=-w;d<=w;d+=.5)o.push([X+nx*d,Math.min(Y+ny*d,GR-1),C.stone[clamp((d<-w*.35?3:d<w*.3?2:1)-(i%5===0?1:0),0,3)]])}S.part(o,1)}
    const foot=(x,l)=>{const h=at(x*.8+2,-12);S.limb(h,[CX+x,G-4-l],9,7,C.skin,1);S.blob([[CX+x-2,G-2.4-l,5.8,3.1,C.skin]],1);for(const d of[-6.4,-3.6,-.8])S.part([[CX+x-2+d,G-1.4-l,C.claw[3]],[CX+x-3+d,G-.6-l,C.claw[1]]])};
    foot(8,feet[1]);
    const arm=(s,h)=>{const a=at(s>0?-2:-9,-27),b=at(h[0],h[1]),e=[(a[0]+b[0])/2+(s>0?2:-1),Math.max(a[1],b[1])+2];S.limb(a,e,5.4,4.6,C.skin,1).limb(e,b,4.6,4,C.skin,0);paw(S,b[0],b[1],h[2]===undefined?200:h[2])};
    const b=at(-1,-19),m=at(4,-24);arm(-1,far);
    // the shell. Its plates turn about its belly, like the sticks of a fan
    {const cx=m[0]+1,cy=m[1],px=b[0]-8,py=b[1]+6;const ry=22.5-crouch*.72;S.blob([[cx,cy-crouch*.1,19+crouch*.12,ry,C.stone]],1,(x,y,t)=>{const a=Math.atan2(y-py,x-px)/D,d=Math.hypot(x-px,y-py),q=(a+112)/18.5,f=q-Math.floor(q),n=Math.floor(q),g=((d*.21+(n%2)*.5)%1);let u=t;if(f<.12)u=Math.max(0,t-2);else if(f<.27)u=Math.min(3,t+1);else if(g<.15&&n>0)u=Math.max(0,t-1);else if(n<=0&&(Z(x)*2+Z(y)*3)%7<1)u=Math.max(0,t-1);
        const w=Math.abs((x-cx-5)*.75+(y-cy+2)*.6-zig((y-cy)*1.1)*.8),l=(y-cy+3-(x-cx)*.5);
        if(crack>0){if(Math.abs(l)<4+crack*11){if(w<crack*1.9)return w<crack*.8?'#ffffff':C.gem[3];if(w<crack*1.9+1.1)return C.gem[1]}}else if(Math.abs(l)<5&&w<.6)return Z(x)%3?C.deep[2]:C.gem[2];
        return C.stone[u]})}
    // the belly, in front of the open side of the shell
    S.blob([[b[0]-3,b[1]-crouch*.05,11+belly,15.4-crouch*.5,C.skin]],1,(x,y,t)=>(y-Z(b[1])+60)%6===0&&x<b[0]+2?C.skin[Math.max(0,t-1)]:null);
    foot(-7,feet[0]);
    const h=at(-9,-41);head(S,h[0]+hd[0],h[1]+hd[1],ha+lean*-.3,p);arm(1,near);
    return S.done();
  }
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&typeof b[0]==='number'?b.map((v,i)=>mix(a[i]??v,v,u)):b;
  const B0={mode:'stand',dx:0,rise:0,y:0,lean:0,crouch:0,hd:[0,0],ha:0,near:[-13,-21,200],far:[-18,-22,200],feet:[0,0],tail:0,crack:0,spin:0,th:0,lit:0,sq:0,paws:1,belly:0,peep:0,eyes:'shy',ears:[0,0],blush:1,mouth:''},SNAP='mode eyes blush mouth peep paws'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)||from.mode!==to.mode?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const TUCK={crouch:9,hd:[4,9],ha:-34,ears:[34,30],near:[-9,-15,150],far:[-13,-16,150],eyes:'shut'},ROLL=1/R/D;
  const M=MONSTERS.geodillo={draw,w:W,h:H,x:CX,g:GR,land:22,gone:72,moves:{
    // a stone comes rolling in and stops. It is a stone. Nothing to see. Then the stone has an ear
    arrive:track([[(k,u)=>{const d=96*(1-u)**1.5;return{mode:'ball',dx:d,spin:d*ROLL,y:Math.abs(Math.sin(u*9.4))*14*(1-u)}},17],[k=>({mode:'ball',spin:[-9,6,-3,0][k]}),4],[{mode:'ball'},8],[{mode:'ball',peep:1,ears:[0,-10]},2],[{mode:'ball',peep:1,ears:[0,12]},4],[{mode:'ball',peep:2,ears:[0,4]},4],[{mode:'ball',peep:3,ears:[-4,6],eyes:'back'},5],[{mode:'ball',peep:3,ears:[0,0],eyes:'shy'},3],[{...TUCK,y:4,eyes:'shut'},2],[{crouch:-3,hd:[0,-2],ears:[-10,-6],eyes:'wide',near:[-15,-27,230],far:[-20,-28,230]},3,2],[{},4,3]]),
    // the crack in its back begins to shine. It looks whether you saw, puts a hand on it, and thinks of something else
    idle:track([[k=>({near:[-13,-21-(k%8<4?0:1),200],far:[-18,-22-(k%8<4?1:0),200],crouch:k%16<8?0:.8,ears:[k===9?14:0,0]}),18],[(k,u)=>({crack:u*.45,crouch:.6,eyes:k<4?'shy':'wide',ears:[k<4?0:-8,k<4?0:-6]}),7],[k=>({crack:.55+(k%2)*.12,eyes:'back',hd:[3,-1],ha:5,ears:[-10,16],near:[-15,-24,220]}),7,2],[k=>({crack:.35-k*.02,eyes:'tight',lean:6,hd:[3,2],ha:7,near:[8,-36,20],far:[-16,-20,200],ears:[24,24],blush:2,crouch:2}),6,3],[k=>({crack:Math.max(0,.2-k*.07),eyes:'tight',lean:6,hd:[3,2],ha:7,near:[8,-37,20],far:[-16,-20,200],ears:[24,24],blush:2,crouch:3-(k%2)}),5,1],[{eyes:'down',blush:2,hd:[1,2],ha:-6,ears:[12,14],near:[-12,-20,200]},8,4],[k=>({eyes:'down',mouth:'o',blush:2,ha:k%6<3?2:-2,ears:[4,8]}),9,3],[{},7,4]]),
    // it rolls up tight and shakes; light comes out of the crack; and then, because it must, it opens
    attack:track([[TUCK,3,3],[{mode:'ball',sq:1.4},1],[k=>({mode:'ball',sq:.4,spin:(k%2?3:-3),crack:0}),3],[k=>({mode:'ball',spin:(k%2?5:-5)*(1+k*.1),crack:.25+k*.12,y:k%2}),7],[{mode:'ball',sq:2,crack:1.1},2],[{mode:'ball',sq:-1.6,crack:1.5,y:7},1],[{mode:'open',y:16,th:34,lit:1,eyes:'tight',ears:[-18,14],blush:2},1],[{mode:'open',y:20,th:66,lit:1,eyes:'tight',ears:[-24,20],blush:2},1],[{mode:'open',y:21,th:90,lit:1,eyes:'tight',ears:[-26,22],blush:2},1],[(k,u)=>({mode:'open',y:20-17*u*u,th:88,lit:1-(k%2)*.2,eyes:'tight',ears:[-14-k,14],blush:2}),6],[{mode:'open',y:0,th:80,lit:.5,eyes:'tight',ears:[20,24],blush:2,hd:[0,3]},3,1],
      [{mode:'open',th:74,lit:.2,eyes:'wide',paws:0,ears:[-8,8],blush:2,mouth:'o',hd:[0,-1]},4,2],[{mode:'open',th:40,lit:.1,eyes:'wide',paws:0,ears:[-14,12],blush:2,mouth:'wail',hd:[0,1]},1],[{mode:'ball',sq:1.6,crack:.3},2],[{mode:'ball',crack:.1},2],[{...TUCK,blush:2},2],[{eyes:'down',blush:2,ears:[14,16],hd:[1,2]},4,3],[{},3,3]]),
    hurt:track([[{dx:8,lean:34,y:7,hd:[7,-1],ha:30,eyes:'tight',mouth:'wail',near:[-19,-33,220],far:[-21,-24,190],ears:[34,40],feet:[12,3],crack:.8,tail:16,blush:0},2],[{dx:12,lean:22,hd:[5,1],ha:14,eyes:'tight',mouth:'wail',near:[-17,-15,160],far:[-20,-18,160],ears:[22,28],feet:[3,0],crack:.4,tail:8,blush:0},4,2],[{dx:7,lean:-6,crouch:5,hd:[-1,4],ha:-12,eyes:'shut',ears:[-16,-10],near:[-12,-17,180],crack:.15},3,2],[{dx:2,crouch:1,eyes:'wet'},2,1]]),
    // it falls open, in front of everybody. Nobody laughs. It looks at itself, and rolls home shining
    escape:track([[{dx:8,lean:34,y:7,hd:[7,-1],ha:30,eyes:'tight',mouth:'wail',near:[-19,-33,220],far:[-21,-24,190],ears:[34,40],feet:[12,3],crack:.8,tail:16,blush:0},3],[{dx:10,mode:'ball',crack:.4,sq:1.2,spin:12},2],[k=>({dx:10,mode:'ball',crack:.6+k*.15,spin:k%2?6:-4}),4],[{dx:10,mode:'open',th:44,lit:.7,eyes:'tight',y:3,blush:2,ears:[-10,12]},1],[{dx:10,mode:'open',th:92,lit:.6,eyes:'tight',y:1,blush:2,ears:[24,28],hd:[0,3]},2,1],[k=>({dx:10,mode:'open',th:86,lit:.25,eyes:'tight',blush:2,ears:[28,30],hd:[k%2,3]}),8,2],[{dx:10,mode:'open',th:86,lit:.3,paws:0,eyes:'shy',blush:2,ears:[10,14],hd:[0,2]},7,1],[{dx:10,mode:'open',th:86,lit:.4,paws:0,eyes:'down',blush:2,ears:[-6,6],hd:[-2,3],ha:-14},7,3],[k=>({dx:10,mode:'open',th:86,lit:.75,paws:0,eyes:'joy',mouth:'smile',blush:2,ears:[-14,16],hd:[0,-2-(k%4<2?1:0)]}),8,2],
      [{dx:10,mode:'open',th:40,lit:.6,paws:0,eyes:'joy',mouth:'smile',blush:2,y:4},1],[{dx:10,mode:'ball',sq:1.6,crack:.6},2],[(k,u)=>({dx:10-4*u,mode:'ball',spin:-4*u*ROLL,crack:.55}),4],[(k,u)=>({dx:6+124*u**1.7,mode:'ball',spin:(-4+124*u**1.7)*ROLL,crack:.55,y:Math.abs(Math.sin(u*10))*9}),16],[{dx:230,mode:'ball'},1]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,FX_C}=T,GE=C.gem,ST=C.stone,pose=(m,t)=>{const l=M.moves[m];return(l[clamp(t,0,l.length-1)]||l[0])[0]};
      // a chip of crystal: a small bright splinter that turns over
      const chip=(X,Y,a,l,c=GE)=>{const u=Math.cos(a),v=Math.sin(a);for(let i=-l;i<=l;i+=.6){const w=(1-Math.abs(i)/l)*1.5;for(let d=-w;d<=w;d+=.6)p(X+u*i-v*d,Y+v*i+u*d,d<-.3?'#ffffff':d<.5?c[3]:c[2])}p(X-u*l,Y-v*l,c[1])};
      const twinkle=(X,Y,s,t)=>{if(t<0||t>5)return;const r=[1,s,s+1,s-1,1,0][t];for(let i=-r;i<=r;i++){p(X+i,Y,Math.abs(i)<2?'#ffffff':GE[3]);p(X,Y+i,Math.abs(i)<2?'#ffffff':GE[3])}};
      // light thrown by the crystals: broken bands of colour
      const HUE=['#ff8fd8','#c89bff','#8fd0ff','#fff3b0','#ffffff'],ray=(X,Y,a,r0,r1,w0,w1,s,h)=>{const u=Math.cos(a),v=Math.sin(a);for(let r=r0;r<=r1;r+=.8){const w=w0+(w1-w0)*(r/r1);for(let d=-w;d<=w;d+=.8){const e=Math.abs(d)/w;if(fxRand(Z(r*1.3)+Z(d*3)*7+s*91,k%3+s)<.1+e*.55+Math.max(0,(r-r1*.72)/(r1*.28))*.6)continue;const Yy=Y+v*r+u*d;if(Yy<G+4)p(X+u*r-v*d,Yy,e<.3?'#ffffff':e<.62?HUE[h]:GE[2])}}};
      const grit=(t,X,Y,n,s,up=2.4)=>{for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=1+fxRand(i,s+1)*2.6,X1=X+Math.cos(a)*v*t,Y1=Y+Math.sin(a)*v*t*.6-up*t+t*t*.3;if(t>=0&&t<14&&Y1<G+2){p(X1,Y1,ST[2]);p(X1+1,Y1,ST[1]);if(i%3===0){p(X1,Y1-1,ST[3]);p(X1+1,Y1-1,ST[2])}}}};
      if(mv==='arrive'){for(const[t,d]of[[5,52],[11,20],[16,3]]){puff(p,k-t,x+d-10,G+1,8);puff(p,k-t,x+d+12,G+1,8,FX_C.snow,3);grit(k-t,x+d,G-2,7,t)}if(k<17)for(let i=0;i<4;i++)puff(p,(k+i*2)%8,x+pose(mv,k).dx+20+i*7,G+1,4,FX_C.snow,i+k);puff(p,k-49,x-8,G,6);puff(p,k-49,x+12,G,6,FX_C.snow,4)}
      if(mv==='idle'){const t=k%M.moves.idle.length;for(const[a,b,c]of[[19,8,-36],[22,15,-26],[25,3,-42],[28,12,-30],[31,17,-22]])twinkle(x+b,G+c,b>10?3:2,t-a);if(t>=52&&t<61){const u=t-52;for(const s of[0,3]){const v=u-s;if(v>=0&&v<6){const X=x-28-v*2.2,Y=G-37-v*2.4;p(X,Y,'#ffffff');p(X+1,Y,'#ffffff');p(X+1,Y-1,'#ffffff');p(X+1,Y-2,'#ffffff');p(X+2,Y-2,'#d8c8ff')}}}}
      if(mv==='attack'){puff(p,k-3,x-14,G+1,7);puff(p,k-3,x+14,G+1,7,FX_C.snow,3);if(k>=4&&k<15)grit((k-4)%6,x,G-8,5,k>>2,1.2);
        if(k>=7&&k<16)for(let i=0;i<5;i++)ray(x+1,G-R,-2.9+i*1.1+k*.1,8,18+(k-7)*4,.6,1.6+(k-7)*.2,i,i); // it is already getting out
        const t=k-17;if(t>=0&&t<15){const Y=G-R-3-pose(mv,k).y,fade=t>9?(t-9)/6:0;for(let i=0;i<7;i++){if(fxRand(i,8)<fade)continue;const a=[-2.65,-2.2,-1.5,-.8,-.35,2.95,3.3][i]+Math.sin(t*.35+i)*.05;ray(x-(i<2||i>4?14:i>2?-14:0),Y,a,14,Math.min(130,34+t*22),1.5,i>4?13:7,i,i%5)}
          if(t<3){const r=[20,30,24][t];for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const a=Math.atan2(j,i),d=Math.hypot(i,j)/(r*(.55+.45*Math.abs(Math.cos(a*4))));if(d<1&&Y+j<G+3&&!(t===2&&fxRand(i+60,j+60)>.5))p(x+i,Y+j,d<.55?'#ffffff':d<.8?'#fbe8ff':GE[3])}}}
        // splinters, all the way to you
        for(let i=0;i<16;i++){const s=17+fxRand(i,2)*4,u=(k-s)/(5+fxRand(i,3)*2);if(u<0||u>1)continue;const y0=G-46+fxRand(i,4)*34,y1=G-44+fxRand(i,5)*40;chip(x-18-(x-18-hx-36)*u,y0+(y1-y0)*u-Math.sin(u*3.1)*6,Math.PI+k*.5*(i%3?0:1)+(y0-y1)*.006,3+fxRand(i,6)*2.4)}
        star(p,k-22,hx+44,G-24,16,GE);bits(p,k-22,hx+42,G-22,30,GE,{sp:3.8,up:1.6,seed:4});puff(p,k-22,hx+42,G,8);for(let i=0;i<6;i++)twinkle(hx+24+fxRand(i,7)*40,G-8-fxRand(i,8)*38,3,k-23-i);
        puff(p,k-27,x-18,G+1,8);puff(p,k-27,x+18,G+1,8,FX_C.snow,3);puff(p,k-33,x-14,G+1,6);puff(p,k-33,x+14,G+1,6,FX_C.snow,5)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){grit(k,x-2,G-26,16,3);for(let i=0;i<6;i++){const a=2.4+i*.4,d=k*(2+fxRand(i,4)*2);if(k<10)chip(x-4+Math.cos(a)*d,Math.min(G,G-28+Math.sin(a)*d+k*k*.2),k*.6+i,2)}if(mv!=='escape')puff(p,k-5,x+12,G+1,6)}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x+10+Math.cos(a)*15,G-62+Math.sin(a)*4,3,GE)}
      if(mv==='escape'){puff(p,k-3,x-6,G+1,8);puff(p,k-3,x+26,G+1,8,FX_C.snow,3);puff(p,k-11,x-22,G+1,8);puff(p,k-11,x+42,G+1,8,FX_C.snow,5);
        if(k>=10&&k<42)for(let i=0;i<9;i++)twinkle(x+10+[-27,-18,-34,-9,14,22,31,18,-22][i],G-[33,12,22,26,14,34,20,28,38][i],i%3?2:4,(k-10-i*3)%24);if(k>=35&&k<42)for(let i=0;i<5;i++)ray(x+10,G-R-3,-2.9+i*.65,26,40+(k-35)*3,1,4,i,i%5);
        // it leaves a crystal flower in the snow, for you
        const t=k-46;if(t>=0){const g=Math.min(1,(t+1)/5),X=x-10;for(const[a,l,w]of[[-90,13,2.2],[-128,9,1.8],[-52,10,1.8],[-155,6,1.4],[-28,6,1.4]]){const u=Math.cos(a*D),v=Math.sin(a*D);for(let i=0;i<=l*g;i+=.5){const h=w*(i>l*.65?(l-i)/(l*.35):.85);for(let d=-h;d<=h;d+=.5)p(X+u*i-v*d,G+1+v*i+u*d,d<-h*.3?GE[3]:d<h*.4?GE[2]:GE[1])}}p(X,G-11*g,'#ffffff');for(let i=-6;i<=6;i++)p(X+i,G+2,i%3?'#ffffff':'#cfd4f0');puff(p,t,X,G+1,5);twinkle(X+1,G-12,4,(t-6)%20);twinkle(X-6,G-6,2,(t-13)%20)}
        if(k>50&&k<70)for(let i=0;i<7;i++){const s=51+i*2,q=pose('escape',s).dx;twinkle(x+q-14,G-8-fxRand(i,3)*26,2,k-s);puff(p,k-s,x+q-16,G+1,5,FX_C.snow,i)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[5][0],dx:8},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
