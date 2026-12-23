'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Takoyaki boat: six hot octopus balls put to sea in the bamboo tray they were sold in, with cocktail sticks for oars. The captain has a
// moustache of mayonnaise and a plume of dried bonito, and no idea that this is not the sea. What they fire is the smallest one, who is used to it.
{
  const C={ball:['#a85a28','#e2953f','#fcc46a','#ffe9b0'],sauce:['#481418','#7e2418','#ae4422','#ffa468'],mayo:['#c9a878','#f0dcae','#fff6d8','#ffffff'],wood:['#7c5636','#bd8f58','#ecc98c','#fff2c8'],flake:['#a85a48','#e29a7a','#f8cda8','#fff0dc'],
    arm:['#8a2440','#d04a5c','#f58078','#ffc0a8'],pick:['#8a6238','#d8b074','#f6deaa','#fff8dc'],flag:['#7a1428','#c42c38','#ea5648','#ff9a78'],nori:'#3f8a3c',ink:'#26101c'};
  const W=148,H=126,CX=74,GR=110,Z=Math.round,RAD=Math.PI/180,PI=Math.PI;
  const K={k:C.ink,w:'#ffffff',r:'#e0405c',c:'#ff8f78',m:C.mayo[2],s:C.mayo[1],M:C.mayo[3]};
  const EYES={open:['kk..kk','wk..wk','kk..kk'],shut:['......','kk..kk','......'],wide:['kk..kk','ww..ww','wk..wk','kk..kk'],happy:['.k..k.','k.kk.k'],hurt:['k.kk.k','.k..k.','k.kk.k'],push:['k....k','.k..k.','k....k'],up:['wk..wk','kk..kk','kk..kk']};
  const CAP={open:['kkkk..kkkk','wwww..wwww','wkkw..wkkw','wkkw..wkkw','.ww....ww.'],shut:['..........','..........','k..k..k..k','.kk....kk.','..........'],wide:['.kk....kk.','wwww..wwww','wkww..wkww','wwww..wwww','.ww....ww.'],fierce:['kk......kk','wkkk..kkkw','wkkw..wkkw','wkkw..wkkw','.ww....ww.'],hurt:['k..k..k..k','.kk....kk.','.kk....kk.','k..k..k..k'],back:['kkkk..kkkk','wwww..wwww','wwkk..wwkk','wwkk..wwkk','.ww....ww.']};
  const TASH=['M......M......M','MM...mMMMm...MM','.MmmmMM.MMmmmM.','..sMMs...sMMs..'];
  // one octopus ball: brown and round, sauce running down from the top, a squiggle of mayonnaise, green seaweed, and flakes that dance in the heat
  function ball(S,x,y,r,p,big){
    const{eyes='open',mouth='',sq=0,t=0,lean=0,seed=0,flakes=1}=p,rx=r*(1+sq*.05),ry=r*(1-sq*.05);
    const fl=(a,b,l,w,g)=>{const o=[],h=(g+Math.sin(t*.5+a+seed)*13+lean)*RAD;let X=x+a,Y=y-ry+b;for(let i=0;i<=l;i+=.5){const u=i/l,d=h+Math.sin(u*4.6-t*.5+a)*.75*u,r=w*.5*(.7+Math.sin(u*PI)*.5)*(1-u*u*.55),c=Math.cos(d),s=Math.sin(d);X+=c*.5;Y+=s*.5;for(let j=-r;j<=r;j+=.5)o.push([X-s*j,Y+c*j,C.flake[u<.16?0:j<-r*.3?3:j<r*.45?2:1]])}S.part(o,1)}; // a shaving of dried fish, curling
    if(flakes){if(big){fl(r*.42,2.6,8,3,-24);fl(-r*.4,2.4,7,3,-158);fl(-1,1.6,10,3.4,-66)}else{fl(r*.1,1.4,r*.85,2.6,-30);fl(-r*.1,1.6,r*.7,2.6,-150)}}
    S.blob([[x,y,rx,ry,C.ball]],1,(X,Y,q,nx,ny)=>{const a=nx*3.1+seed,edge=-.36+Math.sin(a*2.1)*.17+(Math.abs(Math.sin(a*1.3+.6))>.86?.3:0);
      if(ny<edge){const z=-.78+Math.abs(((nx*2.6+9+seed*.3)%1)-.5)*(big?.5:.62);if(Math.abs(ny-z)<.55/ry+.045&&Math.abs(nx)<.8)return C.mayo[q>1?3:2];if((Z(X)*7+Z(Y)*5+seed*3)%19===0)return C.nori;return C.sauce[ny>edge-1.3/ry?0:q]}
      if(ny<edge+1.2/ry)return C.ball[Math.max(0,q-1)];return(Z(X)*5+Z(Y)*11+seed)%31===0&&q>1?C.ball[1]:null});
    const fx=Z(x-(big?6.6:4.4)+(p.look||0)),fy=Z(y+(big?-1:-.4));
    if(big){S.map(CAP[eyes]||CAP.open,K,fx,fy-2);if(mouth==='shout')S.map(['.kkkk.','krrrrk','krrrrk','.kkkk.'],K,fx+2,fy+7);S.map(TASH,K,fx-3,fy+3+(mouth==='shout'?0:1),1)}
    else{S.map(EYES[eyes]||EYES.open,K,fx,fy);S.map(['c......c'],K,fx-1,fy+3);if(mouth==='o')S.map(['kk','rr','kk'],K,fx+2,fy+3);else if(mouth==='line')S.map(['kk'],K,fx+2,fy+3);else if(mouth==='grit')S.map(['kwkw'],K,fx+1,fy+3);else S.map(['k..k','.kk.'],K,fx+1,fy+3)}
  }
  // the flag: an octopus, in white, on red
  const OCTO=['...www...','..wwwww..','..kwwkw..','..wwwww..','.wwwwwww.','ww.w.w.ww','...w.w...'];
  function flag(S,a,b,t){S.limb(a,b,2.4,1.8,C.pick,1);S.blob([[b[0],b[1],1.9,1.9,C.pick]],1);const o=[];for(let i=0;i<14;i++)for(let j=0;j<11;j++){const w=Math.sin(i*.45-t*.5)*(i*.12),q=OCTO[j-2]&&OCTO[j-2][i-3];if(i>12&&Math.abs(j-5)<2)continue;o.push([b[0]+1+i,b[1]+2+j+w,q==='w'?'#ffffff':q==='k'?C.flag[0]:C.flag[Math.cos(i*.45-t*.5)>.3?3:Math.cos(i*.45-t*.5)>-.55?2:1]])}S.part(o,1)}
  // the hull: thin wood, bent up at both ends. d is where it is, up is which way
  const TOP=[[-46,-24],[-41,-21],[-33,-17],[-18,-14],[0,-13],[18,-14],[33,-17],[41,-21],[46,-24]],BOT=[[38,-5],[31,0],[-31,0],[-38,-5]];
  function hull(S,L,inv,cracked){
    pxPoly(S,[...TOP,...BOT].map(([u,v])=>L(u,v)),(X,Y)=>{const[u,v]=inv(X,Y),rim=-13-Math.abs(u/46)**2.2*11,d=v-rim;if(d<1.4)return C.wood[3];if(d<2.6)return C.wood[2];if(d<3.6)return C.wood[0];
      if(cracked){const z=6+Math.sin(v*1.9)*2.2+(v+8)*.4;if(Math.abs(u-z)<.9)return C.ink}
      if(Math.abs(Math.abs(u)-34.5)<.8)return C.wood[0];const n=Math.sin(u*.13+v*1.1)+Math.sin(u*.05-v*2.1)*.6,s=-u/70-v/26-.25+n*.16;return v>-1.6?C.wood[0]:n>1.25?C.wood[1]:C.wood[s>.42?3:s>-.02?2:1]},1)}
  const POS=[[-27,-27.5,12],[-7,-22.5,8.6],[10,-22,8.6],[26,-23,8.6],[2,-36,8],[18,-36,6.2]]; // the captain, three at the oars, the mate, and the smallest
  function draw(p){
    const{x=0,y=0,tilt=0,row=0,dip=1,off=[],sq=0,eyes=[],mouth=[],look=[],t=0,arm=[-14,-4],kid=1,mast=1,over=0,lean=0,crack=0,legs=0,ph=0,peek=0,spin=0}=p,S=pxSheet(W,H),X=CX+x;
    const a=(tilt+spin)*RAD,c=Math.cos(a),s=Math.sin(a),pu=spin?0:tilt>0?28*Math.min(1,tilt/6):-28*Math.min(1,-tilt/6),pv=spin||over?-11:0,L=(u,v)=>[X+pu+(u-pu)*c-(v-pv)*s,GR-y+pv+(u-pu)*s+(v-pv)*c],inv=(A,B)=>{const i=A-X-pu,j=B-GR+y-pv;return[pu+i*c+j*s,pv-i*s+j*c]};
    const E=i=>typeof eyes==='string'?eyes:eyes[i],Mo=i=>typeof mouth==='string'?mouth:mouth[i],O=i=>off[i]||[0,0],at=i=>{const[u,v]=POS[i],q=L(u,v);return[q[0]+O(i)[0]+lean*(-v/26),q[1]+O(i)[1]+(i?0:0)]};
    const crew=i=>{const q=at(i);ball(S,q[0],q[1],POS[i][2],{eyes:E(i),mouth:Mo(i),sq:Array.isArray(sq)?sq[i]||0:sq,t:t+i*2,seed:i*2,look:look[i]||0,lean:lean*3},i===0)};
    if(over){ // upside down on their heads, with their own legs under it
      const up=legs;for(let i=0;i<6;i++){const u=-29+i*11.6,k=ph*PI+i*PI*.9,fx=u+Math.sin(k)*5*(up?1:0),fy=Math.max(0,-Math.cos(k))*4*(up?1:0);if(up)S.limb([X+u,GR-y-up],[X+u+(fx-u)*.4+1,GR-up*.45-fy*.6],4.6,4,C.arm,1).limb([X+u+(fx-u)*.4+1,GR-up*.45-fy*.6],[X+fx,GR-1-fy],4,3.2,C.arm,0).limb([X+fx,GR-1-fy],[X+fx+3.4,GR-1.6-fy],3,2.4,C.arm,0)}
      const g=(tilt||0)*RAD,f=v=>v,LL=(u,v)=>{const m=-u,n=-v-24-up;return[X+m*Math.cos(g)-(n+11)*Math.sin(g),GR-y-11+m*Math.sin(g)+(n+11)*Math.cos(g)]},iv=(A,B)=>{const i=A-X,j=B-GR+y+11;return[-(i*Math.cos(g)+j*Math.sin(g)),-(-i*Math.sin(g)+j*Math.cos(g)-11)-24-up]};
      if(mast)over>1?flag(S,LL(35,-14),LL(36,-52),t):flag(S,[X+20,GR-y-20-up],[X+21,GR-y-43-up],t); // it comes through the bottom when the boat lands
      // the dark under the rim, and eyes in it
      if(over<2){const o=[];for(let u=-36;u<=36;u++){const top=GR-y-up-12+Math.abs(u/46)**2.2*11,end=up?Math.min(GR-3,GR-y-up-4+Math.abs(u/36)**3*2):GR;for(let Y=Z(top);Y<=end;Y++)o.push([X+u,Y,C.ink])}S.part(o,0)}
      hull(S,LL,iv,crack);
      for(let Y=GR+3;Y<H;Y++)S.g[Y].fill(null);if(peek){const o=pxSheet(W,H);for(const[a,b]of[[-23,0],[-11,1],[2,1],[14,0]])o.map(['ww..ww','ww..ww'],K,X+a,GR-y-up-(up>5?9:8)+b);S.part(o.g.flatMap((r,b)=>r.flatMap((q,i)=>q?[[i,b,q]]:[])),0)}
      return S.done()}
    // the far side of the boat, the mast, then the crew from the back to the front
    {const o=TOP.map(([u,v])=>L(u,v-3.6+Math.abs(u/46)**2*3));pxPoly(S,[...o,...[...TOP].reverse().map(([u,v])=>L(u,v+4))],(A,B)=>inv(A,B)[1]<-16-Math.abs(inv(A,B)[0]/46)**2.2*8+1?C.wood[2]:C.wood[0],1)}
    if(mast)flag(S,L(35,-16),L(36,-56),t);
    crew(4);if(kid)crew(5);
    // the pick in each rower's hands. dip = 1 in the snow, 0 out of it
    const oar=i=>{const q=at(i),[u,v]=POS[i],r=L(u+3,-12),g=(row*38+tilt*.6)*RAD,l=dip>.5?19:15,tip=[r[0]-Math.sin(g)*-l,Math.min(GR+2,r[1]+Math.cos(g)*l*(dip>.5?.92:.62))],h=[r[0]-(tip[0]-r[0])*.42,r[1]-(tip[1]-r[1])*.34];return{q,r,tip,h}};
    const OA=[1,2,3].map(oar);
    crew(0);[3,2,1].forEach(i=>crew(i));
    hull(S,L,inv,crack);
    for(let k=2;k>=0;k--){const{q,tip,h}=OA[k];S.limb(h,tip,2.6,1.7,C.pick,1);S.blob([[h[0],h[1],2,2,C.pick]],1);S.limb([q[0]+4,q[1]+6],[h[0]+(tip[0]-h[0])*.16,h[1]+(tip[1]-h[1])*.16],3.8,3.2,C.arm,1);S.part([[h[0]+(tip[0]-h[0])*.16-1,h[1]+(tip[1]-h[1])*.16,C.arm[3]]],0)}
    // the captain's arm gives the orders
    {const q=at(0),e=[q[0]-9,q[1]+7],h=[q[0]+arm[0],q[1]+arm[1]],m=[(e[0]+h[0])/2-2,(e[1]+h[1])/2+3];S.limb(e,m,4.6,4,C.arm,1).limb(m,h,4,2.8,C.arm,0).limb(h,[h[0]-2.4,h[1]-2.6],2.8,2,C.arm,0);S.part([[m[0],m[1]+1,C.arm[3]],[h[0]+1,h[1]+1,C.arm[3]]],0)}
    for(let Y=GR+3;Y<H;Y++)S.g[Y].fill(null);return S.done()}
  const mix=(a,b,u)=>typeof b==='number'?(a===undefined?b:a+(b-a)*u):Array.isArray(b)&&typeof b[0]!=='string'?b.map((v,i)=>mix(a&&a[i],v,u)):b;
  const Z6=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],B0={dx:0,y:0,tilt:0,spin:0,row:0,dip:1,off:Z6,sq:[0,0,0,0,0,0],eyes:'open',mouth:'',look:[0,0,0,0,0,0],t:0,arm:[-14,-4],kid:1,mast:1,over:0,lean:0,crack:0,legs:0,ph:0,peek:0},SNAP='dip kid mast over crack peek spin'.split(' ');
  let clock=0;const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q),t:clock++},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||j==='t'||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // every ball gets the same push a little later than the one in front of it
  const wave=(k,h,lag=1)=>[0,1,2,3,4,5].map(i=>[0,-Math.max(0,Math.sin((k-i*lag)*.7))*h]),all=(a,b)=>Array.from({length:6},()=>[a,b]);
  // one stroke: reach, bite, pull (the boat shoots forward), lift
  const STROKE=k=>k<2?{row:-1+k*.1,dip:0,lean:-3,tilt:0}:k<3?{row:-.9,dip:1,lean:-4,tilt:-2}:k<5?{row:.2+(k-3)*.6,dip:1,lean:4,tilt:4,mouth:'grit',eyes:'push'}:{row:1-(k-5)*.6,dip:0,lean:1,tilt:1};
  const GO=[0,0,.05,.4,.75,.9,.97,1],row=(a,b)=>[k=>({...STROKE(k),dx:a+(b-a)*GO[k],eyes:['fierce',...Array(5).fill(k===3||k===4?'push':'open')],mouth:k===3||k===4?['shout','grit','grit','grit','o','o']:'',arm:k<3?[-16,-10]:[-17,2]}),8];
  const AWE=['fierce','push','push','push','happy','wide'];
  const M=MONSTERS.takoboat={draw,w:W,h:H,x:CX,g:GR,land:21,gone:76,moves:{
    // Heave! Heave! Four strokes over the snow, and then all oars down, and everybody in the boat goes on without it for a moment
    arrive:track([row(94,68),row(68,40),row(40,10),[{dx:2,row:-1,dip:1,tilt:-9,lean:-10,eyes:['wide','wide','wide','wide','wide','wide'],mouth:'o',arm:[-15,-9]},2],[{dx:0,row:-1,dip:1,tilt:-12,lean:-11,off:[[-3,0],[-2,-2],[-3,-3],[-3,-3],[-4,-4],[-7,-7]],eyes:'shut',mouth:'o',arm:[-15,-11]},4,2],[{tilt:4,lean:5,sq:[2,2,2,2,2,2],eyes:'shut'},3,2],[{eyes:['fierce','open','open','open','happy','happy'],arm:[-17,-8],mouth:['shout']},6,3],[{},4,3]]),
    // they wait at the oars. The smallest falls asleep, slides down the mate, falls against the flag; the captain looks round; it was awake all the time
    idle:track([[k=>({row:Math.sin(k*.4)*.25,lean:Math.sin(k*.4)*1.2,off:wave(k,1.2)}),14],[k=>({eyes:['open','open','open','open','open','shut'],off:[[0,0],[0,0],[0,0],[0,0],[0,0],[k*.25,k*.16]],row:Math.sin((k+14)*.4)*.2}),12,3],[{eyes:['open','open','open','open','open','shut'],mouth:['','','','','','o'],off:[[0,0],[0,0],[0,0],[0,0],[0,0],[5,5]],sq:[0,0,0,0,0,2]},9,4],[{eyes:['back','open','open','open','up','shut'],look:[2,0,0,0,1,0],mouth:['','','','','line','o'],off:[[2,0],[0,0],[0,0],[0,0],[0,0],[5,5]],arm:[-12,2],sq:[0,0,0,0,0,2]},8,3],[{eyes:['back','wide','wide','wide','wide','wide'],look:[2,0,0,0,0,0],mouth:['shout','o','o','o','o','o'],off:[[2,-3],[0,-2],[0,-3],[0,-2],[0,-4],[0,-9]],arm:[-6,-15],sq:[-2,-2,-2,-2,-2,-3]},4,1],[{eyes:['back','open','open','open','happy','happy'],look:[2,0,0,0,0,0],off:[[2,0],[0,0],[0,0],[0,0],[0,0],[0,0]],arm:[-9,-12],sq:[1,1,1,1,1,2]},7,2],[{},8,4]]),
    // the smallest hops to the bow over everybody's heads; the others jump, all together, on to the stern. A boat is also a see-saw
    attack:track([[{eyes:['fierce','open','open','open','happy','wide'],mouth:['shout','','','','','o'],arm:[-18,-10],off:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,-3]]},4,2],[(k,u)=>({eyes:AWE,arm:[-10,-14],lean:2,off:[[3,0],[0,1],[0,1],[0,1],[1,0],[-60*u,-Math.abs(Math.sin(u*PI*2))*13+u*4]],sq:[0,0,0,0,0,-2]}),7],
      [{eyes:AWE,tilt:-7,lean:2,off:[[8,-15],[5,-19],[4,-22],[2,-20],[6,-24],[-61,6]],sq:[-2,-2,-2,-2,-2,2],arm:[-4,-15],row:.6,dip:0,mouth:'o'},4,3],[{kid:0,eyes:['fierce','push','push','push','push'],mouth:['shout','grit','grit','grit','grit'],tilt:24,lean:5,off:[[7,2],[5,2],[4,2],[1,1],[6,3],[0,0]],sq:[4,4,4,4,4,0],arm:[-15,-9],row:.8,dip:0},2,1],[{kid:0,eyes:['wide','happy','happy','happy','happy'],tilt:19,lean:3,off:[[5,0],[3,0],[3,0],[1,0],[4,0],[0,0]],arm:[-15,-10],row:.8,dip:0},6,3],[{kid:0,tilt:-4,lean:-4,sq:[2,2,2,2,2,2],eyes:['open','shut','shut','shut','shut']},3,2],[k=>({kid:0,eyes:['open','happy','happy','happy','happy'],mouth:'',arm:[-14,-9-(k%4<2?4:0)],off:wave(k,2.4),row:Math.sin(k*.6)*.3}),16,3],[{off:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,-2]],eyes:['open','open','open','open','happy','happy'],sq:[0,0,0,0,0,3]},4,2]]),
    hurt:[[{...B0,dx:7,tilt:17,lean:6,eyes:['hurt','hurt','hurt','hurt','hurt','hurt'],mouth:'o',off:[[4,-8],[3,-13],[6,-9],[8,-15],[2,-17],[12,-20]],arm:[-12,-14],row:1.2,dip:0,sq:[-2,-2,-2,-2,-2,-3],t:3},2],[{...B0,dx:10,tilt:10,lean:4,eyes:['hurt','hurt','hurt','hurt','hurt','hurt'],mouth:'o',off:[[3,-4],[2,-6],[4,-3],[5,-8],[1,-9],[9,-12]],arm:[-13,-12],row:1,dip:0,t:7},4],[{...B0,dx:5,tilt:-6,lean:-3,eyes:'shut',sq:[3,3,3,3,3,3],t:10},3],[{...B0,dx:1,tilt:2,eyes:['open','open','open','open','open','open'],t:12},2]],
    // the tray comes down on their heads. They think about it. Then it gets up on its own legs and goes home, and the smallest has been forgotten
    escape:track([[{dx:7,tilt:17,lean:6,eyes:'hurt',mouth:'o',off:[[4,-8],[3,-13],[6,-9],[8,-15],[2,-17],[12,-20]],arm:[-12,-14],row:1.2,dip:0,crack:1},3],[{dx:10,tilt:8,lean:2,crack:1,eyes:'wide',mouth:'o',off:[[0,0],[0,0],[0,0],[0,0],[0,0],[2,-3]]},5,3],
      [(k,u)=>({dx:10,crack:1,over:2,y:Math.sin(u*PI)*34+3,tilt:180-180*u,off:u}),8],[{dx:10,crack:1,over:1,y:-1},2],[{dx:10,crack:1,over:1},4],[{dx:10,crack:1,over:1,peek:1},5],[{dx:10,crack:1,over:1,legs:3,peek:1},7,2],[{dx:10,crack:1,over:1,legs:9,peek:1,ph:.5},4,2],[(k,u)=>({dx:10+116*u**1.35,crack:1,over:1,legs:9,peek:1,ph:k*.5,y:k%4<2?2:0,tilt:k%4<2?3:-2}),20],[{dx:140,over:1,legs:9,crack:1},4]])},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,SAU=['#3c1214','#9c3a22','#ee8a5a','#ffdf9c'];
      const pic=(n,e,m,X,Y,flip)=>{const id=n+e+m;let r=PIC.get(id);if(!r){const S=pxSheet(40,40);ball(S,20,22,POS[n][2],{eyes:e,mouth:m,seed:n*2,t:n*3},n===0);PIC.set(id,r=S.done())}r.forEach((q,b)=>q.forEach((c,a)=>{if(c)p(X-20+(flip?39-a:a),Y-22+b,c)}))};
      const smoke=(X,Y,n,s=0)=>{for(let i=0;i<n;i++){const u=((k*.55+i*11+s)%30)/30;if(u>.92)continue;const A=X+Math.sin(u*6+i*2+s)*2.6+(i-n/2)*9,B=Y-u*24,r=u<.25?1:u<.65?2:1;for(let j=0;j<r;j++)for(let q=0;q<r;q++)if(u<.65||(q+j+k)%2)p(A+q,B+j,u<.5?'#ffffff':'#d9d4ee')}};
      const loose=(t,X,Y,n,s)=>{if(t<0||t>20)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*6.28,v=1+fxRand(i,s+1)*2.2,A=X+Math.cos(a)*v*Math.min(t,9)+Math.sin(t*.5+i)*3,B=Y+Math.sin(a)*v*Math.min(t,5)-6+Math.max(0,t-4)*1.4;if(B<G&&(t<14||(i+t)%2)){const f=Math.sin(t*.8+i*2);p(A,B,C.flake[2]);p(A+1,B+(f>0?1:0),C.flake[3]);p(A+2,B+(f>.5?1:0),C.flake[1])}}};
      const at=(M.moves[mv]||[])[k],q=at?at[0]:null;
      if(mv==='idle'||mv==='attack'&&(k<14||k>24)||mv==='arrive'&&k>30)smoke(x-2,G-46,5);
      if(mv==='arrive'){for(let s=0;s<3;s++)for(let i=0;i<3;i++){const X=x+[68,40,10][s]+[-4,13,29][i]+8;puff(p,k-(s*8+4)-(i>>1),X,G,4.4,FX_C.snow,i+s*3);bits(p,k-(s*8+4),X,G-1,5,FX_C.snow,{sp:1.8,up:1.8,seed:i+s*5,dir:1,life:8})}
        if(k<26&&q)for(let X=x+q.dx+34;X<x+128;X++){if((X+k)%7<5)p(X,G+2,'#97a6da');if(X%3)p(X,G+3,'#ffffff')}for(let i=0;i<4;i++)puff(p,k-25-(i>>1),x-30+i*17,G,8,FX_C.snow,i);bits(p,k-25,x-34,G-2,20,FX_C.snow,{sp:3,up:2,seed:4,dir:-1.6});loose(k-26,x-20,G-44,7,3)}
      if(mv==='idle'){const t=k%62;if(t>18&&t<36)for(let i=0;i<2;i++){const u=t-18-i*7;if(u<0||u>11)continue;const X=x+28+u*.7,Y=G-44-u*1.3;for(const[a,b]of u<5?[[0,0],[1,0],[0,1],[1,1]]:[[0,0],[1,0],[2,0],[1,1],[0,2],[1,2],[2,2]])p(X+a,Y+b,'#ffffff')}
        if(t>=43&&t<47)for(const[a,b,d]of[[-46,-34,-1],[-47,-29,-1],[-44,-39,-1]])for(let i=0;i<3;i++)p(x+a-i*1.5,G+b-i*(b<-33?1:0),'#ffe27a')}
      if(mv==='attack'){puff(p,k-15,x+30,G,10);puff(p,k-15,x+14,G,7,FX_C.snow,4);bits(p,k-15,x+30,G-2,14,FX_C.snow,{sp:2.6,up:2,seed:8});
        const X0=x-46,Y0=G-32,X1=hx+44,Y1=G-34,fl=k-15;
        if(fl>=0&&fl<6){const u=(fl+.5)/6,X=X0+(X1-X0)*u,Y=Y0+(Y1-Y0)*u-Math.sin(u*PI)*22;for(let i=1;i<16;i++){const v=Math.max(0,u-i*.022),A=X0+(X1-X0)*v,B=Y0+(Y1-Y0)*v-Math.sin(v*PI)*22;if(v>0)for(let j=-2;j<=2;j++)if(Math.abs(j)<3-i*.17&&(i<8||(i+j+k)%2))p(A+2,B+j,i<5?'#fff6d8':i<10?'#ffc56e':'#d8703a')}pic(5,fl<2?'wide':'happy','o',X,Y)}
        star(p,k-21,hx+44,G-32,14,FX_C.warm);bits(p,k-21,hx+42,G-32,26,SAU,{sp:3.6,up:2,seed:5});loose(k-21,hx+42,G-40,9,6);ring(p,k-21,hx+42,G-30,5,24,FX_C.warm,.9,6);
        // sauce on the student, and it is hot
        if(k>=22&&k<38)for(const[a,b,r,l]of[[31,-38,3,7],[38,-24,2.4,9],[27,-20,2,6]]){const d=Math.min(l,(k-22)*.8);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r)p(hx+a+i,G+b+j,i+j<-r*.6?SAU[2]:SAU[1]);for(let j=0;j<d;j++){p(hx+a,G+b+r+j,SAU[1]);if(j<d*.6)p(hx+a+1,G+b+r+j,SAU[0])}}
        if(k>=22&&k<40)for(let i=0;i<4;i++){const u=((k-22)*.09+i*.25)%1;p(hx+24+i*6+Math.sin(u*6+i)*2,G-44-u*14,'#ffffff');p(hx+25+i*6+Math.sin(u*6+i)*2,G-44-u*14,'#d9d4ee')}
        // it bounces off, and hops home by itself
        if(k>=21&&k<40){const t=k-21,P=[[0,hx+44,G-32],[6,hx+66,G-7],[11,x-44,G-7],[15,x-18,G-46],[19,x+17,G-34]];let i=0;while(i<3&&t>=P[i+1][0])i++;const[a,X,Y]=P[i],[b,A,B]=P[i+1],u=(t-a)/(b-a);pic(5,t<4?'shut':'happy',t<5?'o':'',X+(A-X)*u,Y+(B-Y)*u-Math.sin(u*PI)*[16,20,9,10][i],i>0);for(const j of[1,2])puff(p,t-P[j][0],P[j][1],G,4,FX_C.snow,j)}}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-10,G-32,20,SAU,{sp:3,seed:2});loose(k,x-2,G-44,12,2);bits(p,k,x-10,G-24,8,FX_C.gold,{sp:2.4,seed:9,life:8})}
      if(mv==='escape'){bits(p,k,x-10,G-32,20,SAU,{sp:3,seed:2});loose(k,x-2,G-44,12,2);
        // all six in the air, and in a row on the snow, looking up at what comes next
        if(k>=8&&k<17){const u=Math.min(1,(k-7)/6);for(const i of[4,3,2,1,0]){const X=x+10+[-28,-13,2,17,31][i],r=POS[i][2],Y0=G+POS[i][1],Y1=G-r+1,Y=Y0+(Y1-Y0)*u-Math.sin(u*PI)*15;pic(i,u<1?(i?'wide':'wide'):(i?'up':'wide'),'o',x+10+POS[i][0]+(X-x-10-POS[i][0])*u,Y)}}
        const X=x-54;if(k>=8&&k<36){const u=Math.min(1,(k-8)/11),Y=G-36+31*u*u-Math.sin(u*PI)*26;pic(5,k<19?'shut':k<24?'wide':k<30?'happy':'wide',k<19||k>=30?'o':'',x+27+(X-x-27)*u,Y,k>=30);puff(p,k-19,X,G,5)}
        for(const[s,a]of[[8,-34],[8,30],[17,-38],[17,46],[17,6]])puff(p,k-s,x+a,G,s>8?9:6,FX_C.snow,a+50);ring(p,k-17,x+10,G+1,20,54,FX_C.snow,.2,7);bits(p,k-17,x+10,G-4,18,FX_C.snow,{sp:3.4,up:1.6,seed:6});
        if(k>=17&&k<21)star(p,k-17,x+10,G-24,8,FX_C.gold);
        // and it goes after them, as fast as something round can
        const run=k-36;if(run>=0&&run<40){const A=X+Math.max(0,run-9)*4.6;pic(5,run<9?'wide':'push','o',A,G-5-Math.abs(Math.sin(run*.75))*(run<9?3:7),true);if(run>=9)for(let i=0;i<3;i++)puff(p,(run+i*3)%9,A-4-((run+i*3)%9)*4,G,2.6,FX_C.snow,i);if(run<9)for(let j=0;j<5;j++)if(j!==3)p(X+1,G-24+j,'#ffe27a'),p(X+2,G-24+j,'#ffffff')}
        if(q&&q.legs>8&&q.dx>12)for(let i=0;i<4;i++)puff(p,(k+i*2)%8,x+q.dx-30+i*14-((k+i*2)%8)*2,G,4,FX_C.snow,i+k%3)}
    }};
  const PIC=new Map(),h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
