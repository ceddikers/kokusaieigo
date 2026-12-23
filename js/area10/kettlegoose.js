'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Whistling kettle goose: a copper kettle that was left on the fire too long, and hatched. It is quiet while it is cold. It is never cold for long.
// First the lid begins to talk, then the neck comes up, and then the whole kitchen hears about it.
{
  const C={cop:['#5a1424','#a32c30','#e05a34','#ff9a58'],shine:'#ffe6c0',hot:['#a01a1c','#ee4420','#ff9a30','#ffe27a'],brass:['#7a4a18','#d0922e','#ffd05a','#fff4b8'],en:['#8f9cc8','#cfd9ee','#f8faff','#ffffff'],blue:['#1c2c6a','#2c4ea8','#5a86dc','#a8c8f8'],wood:['#22141f','#46283a','#6e4250','#a87470'],foot:['#8a3a14','#e07820','#ffa83c','#ffd88a'],ink:'#1c1430',egg:['#c8a898','#ecd6c4','#fff4e6','#ffffff']};
  const W=181,H=126,CX=90,GR=108;
  const Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,_h={},hex=(a,b,u)=>{const k=a+b+Z(u*32);return _h[k]||(_h[k]='#'+[1,3,5].map(i=>Z(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),Z(u*32)/32)).toString(16).padStart(2,'0')).join(''))},ramp=(a,b,u)=>a.map((c,i)=>hex(c,b[i],u));
  // a soft tube along a line of [x,y,r], lit from the upper left; paint(q,v,tone,x,y) may colour it: q runs along it, v across it (0 = leave a hole)
  function tube(S,P,r,sep,paint){const n=P.length,near=new Map();for(let j=0;j<n-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br),ll=Math.sqrt(l2);
      for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,R=ar+(br-ar)*t,d=(ex*ex+ey*ey)/(R*R);if(d>1)continue;const k=y*W+x,o=near.get(k);if(o&&o[0]<=d)continue;near.set(k,[d,-.45*ex/R-.68*ey/R+.58*Math.sqrt(1-d),(j+t)/(n-1),(ex*-dy+ey*dx)/ll/R,x,y])}}
    const o=[];for(const[,l,q,v,x,y]of near.values()){const t=l>.8?3:l>.32?2:l>-.12?1:0,c=paint&&paint(q,v,t,x,y,l);if(c!==0)o.push([x,y,c||r[t]])}return S.part(o,sep)}
  // one sheet on another, turned about a spot
  const put=(T,o,a,ox,oy,x=ox,y=oy,sep=1,k=1)=>{const c=Math.cos(a*D)/k,d=Math.sin(a*D)/k,out=[];for(let j=1;j<T.H-1;j++)for(let i=1;i<T.W-1;i++){const u=i-x,v=j-y,q=o.g[Z(oy-u*d+v*c)]?.[Z(ox+u*c+v*d)];if(q)out.push([i,j,q])}return T.part(out,sep)};
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  // [pose or (tick,part)=>pose, ticks, ticks to get there, how]
  const tracks=(B0,SNAP)=>keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const rot=(q,o,a)=>{const c=Math.cos(a*D),s=Math.sin(a*D),i=q[0]-o[0],j=q[1]-o[1];return[o[0]+i*c-j*s,o[1]+i*s+j*c]};
  const turn=(T,o,a,ox,oy,x0,y0,x1,y1)=>{const c=Math.cos(a*D),d=Math.sin(a*D),q=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(v=>rot(v,[ox,oy],a)),X=q.map(v=>v[0]),Y=q.map(v=>v[1]),out=[];for(let j=Math.max(1,Z(Math.min(...Y))-1);j<=Math.min(T.H-2,Math.max(...Y)+1);j++)for(let i=Math.max(1,Z(Math.min(...X))-1);i<=Math.min(T.W-2,Math.max(...X)+1);i++){const u=i-ox,v=j-oy,k=o.g[Z(oy-u*d+v*c)]?.[Z(ox+u*c+v*d)];if(k)out.push([i,j,k])}return T.part(out,1)};
  const PV=(p)=>[CX+(p.x||0)+3,GR-(p.y||0)-6];
  // where its beak ends: the steam comes out there
  const tip=q=>{const p={...B0,...q},h=[CX+p.x+p.hd[0],GR-p.y+p.hd[1]],t=rot([h[0]-17,h[1]+1],h,p.ha),e=rot(t,PV(p),p.lean);return[(p.flip?-1:1)*(e[0]-CX)+p.dx,e[1]-GR]};
  function eye(T,x,y,kind,lx,ly,s,k=1){
    if(kind==='shut'||kind==='happy'||kind==='hurt'){if(k<1)return T;const m={shut:['k....k','.kkkk.'],happy:['.kkkk.','k....k'],hurt:['kk...k','..kkk.','..kkk.','kk...k']}[kind];return T.map(k<1?m.map(q=>q.slice(0,4)):m,{k:C.ink},Z(x-3*k),Z(y-1))}
    const big=kind==='big',rx=(big?4.4:3.7)*k,ry=(big?5:4.3)*k,o=[],q=[],pr=(big?1.3:2.2)*k;for(let j=-6;j<=6;j++)for(let i=-5;i<=5;i++){if((i/rx)**2+(j/ry)**2<=1)o.push([x+i,y+j,'#ffffff']);if((i/pr)**2+(j/(pr*1.25))**2<=1)q.push([x+i+lx,y+j+ly,C.ink])}
    T.part(o,1);T.part(q);if(!big&&k===1)T.part([[x+lx-1,y+ly-1,'#ffffff'],[x+lx-1,y+ly-2,'#ffffff']]);
    if(kind==='doze'){const l=[];for(let i=-5;i<=5;i++)for(let j=-6;j<=0;j++)if((i/rx)**2+(j/ry)**2<=1.05)l.push([x+i,y+j,j===0?C.ink:C.cop[2]]);T.part(l)}
    if(kind==='mad'){const l=[];for(let i=-5*k;i<=4*k;i++)for(let j=0;j<3;j++)l.push([x+i,y-5*k+j-i*.5*s-(k<1?1:0),j<2?C.ink:C.cop[0]]);T.part(l)}}
  function draw(p){
    const{x=0,y=0,sq=0,lean=0,hd,ha=0,bo=0,eyes,look=-1,ly=0,ld=0,lt=0,w=0,F,ht=0,tl=0,nw=0,kx=0}=p,S=pxSheet(W,H),B=lean?pxSheet(W,H):S,X=CX+x,by=GR-y,pv=PV(p),cx=X+4,cy=by-23+sq*.6,rx=22+sq*.7,ry=16-sq*.8;
    // big flat feet
    const foot=(i,T)=>{const f=F[i],a=rot([X+(i?13:-3),by-9],pv,lean),b=[X+(i?14:-4)+f[0],GR-1.5-f[1]-(p.air?y:0)-(i?1:0)],r=i?[C.foot[0],C.foot[0],C.foot[1],C.foot[2]]:C.foot;tube(T,[[...a,2.2],[(a[0]+b[0])/2+1,(a[1]+b[1])/2,2],[b[0]+1,b[1]-1,2]],r,1);const t=f[2]||0,o=[];for(let i=-11;i<=3;i++){const h=i<-9?.4:1+(i+10)*.2;for(let j=-h;j<=1;j++){const q=rot([b[0]+i,b[1]+j],[b[0]+2,b[1]],t);if(j>0&&(i===-7||i===-3))continue;o.push([...q,r[j<-h+1?3:(i-Z(j)===-6||i-Z(j)===-2)&&i<0?0:j>0?1:2]])}}T.part(o,1)};
    foot(1,S);
    const wing=(ox,oy,T,k)=>{const n=4;for(let i=n-1;i>=0;i--){const a=(18-w*74-i*(9+w*13))*D,l=(21-i*2.6)*k,s=[ox,oy+i*-1.2],e=[ox+Math.cos(a)*l,oy+Math.sin(a)*l-i*1.2];tube(T,[[...s,4*k],[(s[0]+e[0])/2,(s[1]+e[1])/2-1,4.4*k],[...e,2.6*k]],C.en,1,(q,v,t)=>q>.86?C.blue[Math.min(3,t+1)]:0||C.en[t])}T.blob([[ox,oy-2,5.6*k,5*k,C.en]],1)};
    if(w>.25)wing(X-2,cy-7,B,.85);
    // the tail
    for(const[i,a]of[[0,-52],[1,-28],[2,-6]]){const s=[cx+rx-5,cy-3+i*2],r=(a+tl)*D,l=13-i;tube(B,[[...s,3.6],[s[0]+Math.cos(r)*l*.6,s[1]+Math.sin(r)*l*.6,3.4],[s[0]+Math.cos(r)*l,s[1]+Math.sin(r)*l,1.8]],C.en,1,(q,v,t)=>q>.8?C.blue[Math.min(3,t+1)]:C.en[t])}
    // the back half of the handle, and the lid that will not lie still
    const HT=cy-ry-22+sq*.3,arc=(t)=>[cx+Math.cos(t)*16.5+kx,cy-ry*.62-Math.sin(t)*(cy-ry*.62-HT)],han=(a,b)=>{const P=[];for(let i=0;i<=8;i++)P.push([...arc(lerp(a,b,i/8)),2.2]);return P};
    const LC=[cx,cy-ry+1.5-ld],lidp=[];for(let j=-6;j<=3;j++)for(let i=-13;i<=13;i++){const e=j>0?13.4-j*.6:12*Math.sqrt(Math.max(0,1-(j/6.4)**2));if(Math.abs(i)>e)continue;const l=-i*.07-j*.13;lidp.push([...rot([LC[0]+i,LC[1]+j],LC,lt),j>1?C.brass[1]:j>0?C.brass[i<-4?3:2]:l>.75?C.shine:C.cop[l>.45?3:l>-.1?2:1]])}
    if(ld>1.5)B.part(Array.from({length:23},(_,i)=>i-11).flatMap(i=>[0,1,2,3].filter(j=>Math.abs(i)<11-j*.8).map(j=>[cx+i,cy-ry+j,ht>.4?C.hot[j>1?0:1]:'#3a1020'])));
    // the belly
    const o=[],bot=by-7;for(let j=Math.floor(cy-ry);j<=bot;j++){const v=(j-cy)/ry,hw=v<0?rx*Math.sqrt(Math.max(0,1-Math.pow(-v,2.3))):rx*(1-.16*v*v);for(let i=Math.ceil(-hw);i<=hw;i++){const u=i/rx,nz=Math.sqrt(Math.max(0,1-u*u-v*v*.8)),l=-.5*u-.62*v+.56*nz,bx=u+.42,bv=v+.38,g=bx*bx*1.6+bv*bv*3;let t=l>.72?3:l>.28?2:l>-.2?1:0;let c=C.cop[t];
        if(g<.055)c=C.shine;else if(g<.12)c=C.cop[3];
        // what copper shows: a dark line where the kitchen ends, and the pale counter under it
        const m=v-.34-u*u*.22+Math.sin(i*.3)*.03;if(m>0&&m<.13)c=C.cop[Math.max(0,t-1)];else if(m>.3&&m<.52&&Math.abs(u)<.8)c=C.cop[Math.min(3,t+1)];
        if(ht>.05){const h=clamp(ht*1.5-(bot-j)/ry*.75+fxRand(i*5+j,9)*.12);if(h>.25)c=hex(c,C.hot[Math.min(3,t+(h>.8?1:0))],Math.min(1,Z(h*4)/4))}
        o.push([cx+i,j,c])}}
    B.part(o,1);{const q=[];for(let i=-rx*.86;i<=rx*.86;i++)for(let j=0;j<2;j++)q.push([cx+i,bot+j,C.brass[j?0:i<-rx*.3?3:i<rx*.4?2:1]]);B.part(q,1)}
    B.part(lidp,1);B.blob([[...rot([LC[0],LC[1]-8.5],LC,lt),3.4,3,C.wood]],1);
    // the handle over it: brass arms, a wooden grip
    tube(B,han(Math.PI*.98,Math.PI*.7),C.brass,1);tube(B,han(Math.PI*.02,Math.PI*.3),C.brass,1);tube(B,han(Math.PI*.7,Math.PI*.3).map(q=>[q[0],q[1],3.1]),C.wood,1);
    for(const s of[-1,1])B.blob([[cx+s*16.5+kx*.3,cy-ry*.55,2.8,2.8,C.brass]],1);
    // the neck is the spout
    const h=[X+hd[0],by+hd[1]],b0=[cx-rx+7,cy+1],P=[],up=rot([h[0]+6,h[1]+13],h,ha*.8),c1=[b0[0]-15,b0[1]+3];for(let i=0;i<=14;i++){const t=i/14,k=1-t,q=[0,1].map(d=>k*k*k*b0[d]+3*k*k*t*c1[d]+3*k*t*t*up[d]+t*t*t*h[d]);P.push([q[0]+Math.sin(t*9+nw*2)*nw*Math.sin(t*Math.PI),q[1]+Math.cos(t*8)*Math.abs(nw)*.4*Math.sin(t*Math.PI),7.4-t*3])}
    tube(B,P,C.cop,1,(q,v,t,i,j,l)=>q<.1?C.brass[t]:Math.abs(q-.56)<.022||Math.abs(q-.88)<.025?C.brass[Math.min(3,t+1)]:l>.9?C.shine:ht>.7&&q<.4?C.hot[t]:C.cop[t]);
    // its head: a copper one, white cheeks, a beak that can say a great deal
    const R=q=>rot([h[0]+q[0],h[1]+q[1]],h,ha),bk=(a,pts,c)=>{const j=[-6,1.5];pxPoly(B,pts.map(q=>R(rot(q,j,a))),c,1)};
    if(bo>1){pxPoly(B,[R([-5,-1]),R(rot([-13,1],[-6,1.5],bo*.3)),R(rot([-12,2],[-6,1.5],-bo*.6)),R([-4,4])],(i,j)=>'#5e1026',1)}
    bk(-bo*.62,[[-4,1],[-15,1.6],[-14,4],[-5,5.4]],C.foot[1]);
    B.blob([[h[0],h[1],8,7.2,C.cop]],1);{const q=R([1.5,3]);B.blob([[...q,4.6,3,C.en]],0)}
    bk(bo*.38,[[-3,-3.6],[-8,-3.4],[-17,-.4],[-17.6,1.4],[-14,2.2],[-4,2.6]],(i,j)=>{const q=rot([i,j],h,-ha);return q[1]-h[1]<-1+(q[0]-h[0]+4)*-.12?C.foot[3]:q[1]-h[1]<1.2?C.foot[2]:C.foot[1]});
    B.part([[...R(rot([-9,-1],[-6,1.5],bo*.38)),C.foot[0]]]);{const q=R([-2,-6]);B.part([[q[0]-1,q[1]+1,C.shine],[q[0]-2,q[1]+1,C.shine],[q[0]-2,q[1]+2,C.shine],[q[0],q[1],C.shine]])}
    wing(X+4,cy-3,B,1);
    if(lean)turn(S,B,lean,...pv,X-62,by-88,X+42,by+3);
    {const a=rot(R([-6,-4]),pv,lean),b=rot(R([1.5,-3]),pv,lean);eye(S,Z(a[0]),Z(a[1]),eyes,look*.5,ly,-1,.62);eye(S,Z(b[0]),Z(b[1]),eyes,look,ly,1)}
    foot(0,S);
    return S.done()}
  const F0=[[0,0,0],[0,0,0]],B0={dx:0,rise:0,flip:0,x:0,y:0,sq:0,lean:0,hd:[-31,-56],ha:0,bo:0,eyes:'open',look:-1,ly:0,ld:0,lt:0,w:0,F:F0,ht:0,tl:0,nw:0,kx:0,air:0},track=tracks(B0,'flip eyes air'.split(' '));
  // the goose step: one straight leg, very high
  const step=(k,n)=>{const u=(k%n)/n,l=u<.5?Math.sin(u*TAU):0,r=u>=.5?Math.sin((u-.5)*TAU):0;return{F:[[-l*13,l*9,l*42],[-r*13,r*9,r*42]],lean:u<.5?-3*l:4*r,y:Math.max(l,r)*2,hd:[-31-(l+r)*2,-57+(l+r)*3],ld:Math.max(0,Math.cos(u*TAU*2))*2.5,lt:l*5-r*5,tl:l*14-r*14}};
  const RUN=k=>{const c=k*1.9;return[[-Math.cos(c)*11,Math.max(0,Math.sin(c))*8,Math.max(0,Math.sin(c))*24],[Math.cos(c)*11,Math.max(0,-Math.sin(c))*8,Math.max(0,-Math.sin(c))*24]]};
  const RAGE={eyes:'mad',look:-1,ht:1},DART={...RAGE,hd:[-49,-27],ha:-4,bo:44,w:1,lean:-5,tl:-20},HIT={eyes:'hurt',hd:[-19,-59],ha:16,bo:50,lean:11,ld:20,lt:28,nw:4,w:.55,tl:24,F:[[-6,5,20],[4,0,0]]};
  const LAND=26,DOWN=[-41,-9];
  const M=MONSTERS.kettlegoose={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:74,moves:{
    // left! right! left! right! Halt. And then the neck comes out: whose counter is this?
    arrive:track([[(k,u)=>({...step(k,10),dx:Z(94-94*u)}),30],[{sq:2,ld:0,hd:[-29,-55]},3,1],[{hd:[-24,-58],ha:14,eyes:'mad',w:.2,lean:2},4,3],[k=>({hd:[-47,-36],ha:-5,bo:34,eyes:'mad',w:.75,lean:-3,tl:-15,x:k%2}),9,2],[{},4,4]]),
    // it sleeps, and the water does not
    idle:track([[k=>({eyes:'doze',hd:[-30+Math.sin(k*TAU/20)*.6,-52+Math.sin(k*TAU/20)*1.4],ha:-6,sq:.6+Math.sin(k*TAU/20)*.5}),20,5],[(k,u)=>({eyes:'doze',hd:[-30,-52],ha:-6,ld:k%3===0?1+u*2:0,lt:(k%6<3?-1:1)*u*5,ht:u*.35}),15,3],[(k,u)=>({eyes:'open',look:1,ly:1,hd:[-31,-55-u*2],ld:k%2?4:1,lt:k%4<2?-7:7,ht:.35+u*.2}),8,3],
      [{eyes:'big',look:-1,hd:[-31,-61],ha:16,bo:22,ld:9,lt:-9,ht:.45,w:.2,tl:-10},5,3],[(k,u)=>({eyes:'shut',hd:[-31,-58+u*3],ha:8-u*8,bo:12*(1-u),ld:4*(1-u),ht:.4-u*.4}),7,3],[{eyes:'happy'},6,3],[{eyes:'doze',hd:[-30,-53],ha:-4},4,4]]),
    attack:track([[{eyes:'mad',hd:[-22,-58],ha:18,sq:1.5,ht:.3},4,3,'in'],[(k,u)=>({...RAGE,hd:[-15,-57+(k%2)],ha:24,sq:3-u*2,ht:.3+u*.7,ld:k%2?3+u*5:1,lt:k%4<2?-9:9,w:.15+u*.3,x:k%2?1:-1,tl:k%2?8:-8,lean:4}),10,2],[{...RAGE,hd:[-28,-56],ha:40,bo:46,w:1,ld:13,sq:-3,y:3,air:1,lean:3,F:[[-2,-2,-12],[2,-2,-12]]},4,2],
      [(k,u)=>({...DART,dx:Z(-28*u*u-u*4),F:RUN(k),ld:6+k%2*3,lt:k%2?8:-6,y:k%2}),8,2],[k=>({...DART,dx:-33-(k<2?3:0),hd:[-52,-28],bo:k%4<2?48:12,ld:k%2?10:6,F:[[-9,0,0],[7,0,0]],x:k%2}),5,1],
      [(k,u)=>({dx:Z(-32+32*u),eyes:k<4?'mad':'open',ht:.8-u*.8,F:RUN(k*.8).map(f=>[-f[0],f[1],f[2]]),ld:k%2?2:0,lt:k%2?3:-3,w:.3-u*.3,hd:[-29,-55],lean:3-u*3}),10,3],[{sq:1},3,2]]),
    // GONNNNG
    hurt:track([[{...HIT,dx:15},1],[k=>({...HIT,dx:12-k,nw:k%2?-5:5,ld:22,lt:28+k*30,kx:k%2?2:-2}),4,1],[k=>({dx:7-k,eyes:'hurt',hd:[-26,-53],ha:-10,nw:k%2?4:-4,ld:12-k*4,lt:14,kx:k%2?-1:1,sq:2}),3,1],[k=>({dx:3-k,eyes:'big',hd:[-30,-54],nw:k%2?-2:2,lt:k%2?5:-5,ld:1}),3,1],[{},2,2]]),
    // it has boiled dry. But look what was in there all the time
    escape:track([[{...HIT,dx:15},1],[k=>({...HIT,dx:12,nw:k%2?-5:5,lt:28+k*20,kx:k%2?2:-2}),4,1],[{dx:10,eyes:'hurt',hd:[-26,-50],ha:-16,sq:2,lt:-8},4,3],[{dx:10,eyes:'doze',hd:DOWN,ha:-26,bo:10,sq:3,lt:-10,w:0,tl:30},12,8,'in'],
      [k=>({dx:10,eyes:'big',look:1,ly:1,hd:[-37,-24],ha:-8,sq:3+(k%2),x:k%2,lt:-6,ld:k%2}),6,3],[{dx:0,eyes:'big',look:2,ly:2,hd:[-34,-54],ha:-14,y:12,air:1,F:[[-2,-2,-20],[2,-2,-20]],w:.6,ld:5},4,2],[{dx:-20,eyes:'big',look:2,ly:1,hd:[-28,-56],ha:0,sq:1,F:[[2,0,0],[-3,0,0]],w:.3},4,2],
      [{dx:-20,flip:1,eyes:'happy',hd:[-33,-42],ha:-10,w:.1},7,1],[(k,u)=>({dx:-20+Z(k*1.5+k*k*.13),flip:1,eyes:'happy',hd:[-37+(k%4<2?-2:0),-15],ha:-14,F:RUN(k*.55),lean:k%6<3?2:-1,tl:k%4<2?-14:12,ld:k%6<3?1:0,lt:k%6<3?3:-3}),35,4],[{flip:1,dx:210},4]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,pose=(m,t)=>{const l=M.moves[m];let q=l[0][0];for(const[a,n]of l){q=a;if(t<n)break;t-=n}return q};
      const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
      // steam: soft, round, and it goes to pieces as it climbs
      const steam=(t,X,Y,vx,vy,r0,s,L=12)=>{if(t<0||t>L)return;const r=r0+t*.55,u=t/L,cx=X+vx*t*(1-u*.35)+Math.sin(t*.6+s)*1.5,cy=Y+vy*t-t*t*.03;for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=i*i+j*j;if(d>r*r)continue;if(u>.4&&(B4[(Z(cx+i)&3)+(Z(cy+j)&3)*4]+.5)/16<(u-.4)*1.6)continue;p(cx+i,cy+j,i+j<-r*.5?'#ffffff':i+j<r*.6?'#f1eef6':'#cfc9de')}};
      const T0=(m,t)=>{const q=tip(pose(m,Math.max(0,t)));return[x+q[0],G+q[1]]};
      if(mv==='arrive'){for(const t of[5,10,15,20,25,30]){puff(p,k-t,x+pose(mv,t).dx-14,G,5,FX_C.snow,t);if(t%10===0)steam(k-t,x+pose(mv,t).dx+6,G-42,0,-1.6,1.4,t,8)}for(let t=37;t<46;t++){const q=T0(mv,t);steam(k-t,q[0]-1,q[1]+1,-3-fxRand(t,3),(fxRand(t,4)-.5)*1.4,1.6,t,8)}}
      if(mv==='idle'){const t=k%M.moves.idle.length,b=(a,X,Y,vx,vy,r,s,L)=>steam((t-a+65)%65,X,Y,vx,vy,r,s,L);for(const a of[2,12])b(a,x-46,G-50,-.3,-1.1,.6,a,11);for(const a of[23,28,32,36,40])b(a,x+4+(a%2?8:-6),G-42,a%2?.5:-.5,-1.5,1.2+(a-20)*.06,a,10);for(const a of[43,44,45,46,47]){b(a,x-47,G-66,-.9-(a%2)*.7,-2.3,2,a,12);b(a,x+4,G-44,(a%3-1)*1.2,-2,2.2,a+3,11)}}
      if(mv==='attack'){for(let t=4;t<17;t++)if(t<8?t%3===0:1)steam(k-t,x+4+(fxRand(t,1)-.5)*20,G-44,(fxRand(t,2)-.5)*2,-1.8-t*.06,1.4+t*.1,t,10);
        // the whistle
        for(let t=14;t<19;t++){const q=T0(mv,t);steam(k-t,q[0],q[1],-2.2-fxRand(t,5),-2.8,2.4,t,10)}if(k>=14&&k<19)for(let n=0;n<3;n++){const r=9+((k-14)*4+n*7)%22,q=T0(mv,15);for(let a=-196;a<=-104;a+=1.5){p(q[0]-3+Math.cos(a*D)*r,q[1]-4+Math.sin(a*D)*r,r<18?'#ffffff':'#ffd05a');p(q[0]-3+Math.cos(a*D)*r,q[1]-3+Math.sin(a*D)*r,'#e07820')}}
        for(let t=18;t<30;t++){const d=pose(mv,t).dx;steam(k-t,x+d+8,G-46,1.4+fxRand(t,6)*1.6,-1-fxRand(t,7),3,t,11);if(t%2===0)puff(p,k-t,x+d+18,G,6,FX_C.snow,t);if(t<25&&t%2){const q=T0(mv,t);steam(k-t,q[0]-4,q[1],-5.5,(fxRand(t,8)-.5)*1.4,1.6,t,5)}}
        for(let t=LAND-1;t<LAND+5;t++){const q=T0(mv,LAND);for(const n of[0,1])steam(k-t,q[0]+2,q[1]+1,-3.2-fxRand(t*2+n,3)*2,(fxRand(t*2+n,4)-.5)*3.4,2.6,t*2+n,9)}
        star(p,k-LAND,hx+42,G-26,14,['#8a3a14','#ffa83c','#ffe8b0','#ffffff']);bits(p,k-LAND,hx+42,G-24,14,C.foot,{sp:3,seed:6});for(const t of[33,37,41])puff(p,k-t,x+pose(mv,t).dx-10,G,4,FX_C.snow,t)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){for(const t of[0,3,6]){const u=k-t;if(u>=0&&u<8){const r=14+u*5;for(let a=0;a<360;a+=360/(r*5)){if((a+u*7)%40<u*4)continue;p(x+16+Math.cos(a*D)*r*1.15,G-26+Math.sin(a*D)*r*.9,u<3?'#ffffff':u<6?C.brass[2]:C.brass[1])}}}for(let i=0;i<4;i++)steam(k-i,x+18+i*3,G-44,(i-1.5)*1.3,-2,2,i,10)}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x-2+Math.cos(a)*15,G-76+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){const HOP=27,q=[x-34,G-3];
        // the last drop there was
        if(k>=17&&k<22){const u=k-17,Y=Math.min(G,G-9+u*u*.9);p(q[0]+3,Y,'#5aa8e8');p(q[0]+3,Y-1,'#a8dcff');p(q[0]+4,Y,'#3a7cc8')}
        if(k>=HOP){const E=pose(mv,k),roll=k>=42,tp=T0(mv,k)[0]+8,ex=roll?lerp(x+24,Math.max(x+24,tp),Math.min(1,(k-41)/5)):x+24,a=roll?(k-42)*(k-42)*.5+(k-42)*9:0,ey=G-9;for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){const v=rot([i,j],[0,0],-a),n=(v[0]/7.6)**2+(v[1]/(v[1]<0?9.8:8.2))**2;if(n>1.3)continue;const l=-i*.07-j*.09,sp=(Math.floor((v[0]+20)/5)+Math.floor((v[1]+20)/5)*3)%7===0&&n<.7;p(ex+i,ey+j,n>1?'#6a4440':sp?C.egg[0]:l>.5?C.egg[3]:l>-.2?C.egg[2]:C.egg[1])}
          for(const t of[27,31,35,39,45,51,57])steam(k-t,(t>=42?T0(mv,t)[0]+8:x+24),G-19,.2,-1.3,1.2,t,10);star(p,k-HOP,x+24,G-8,12,FX_C.gold);puff(p,k-HOP,x+10,G,7);puff(p,k-HOP,x+38,G,7,FX_C.snow,2);puff(p,k-31,x-20,G,6)}
        glint(p,k-36,x+31,G-20,4,FX_C.gold);for(let i=0;i<9;i++){const t=43+i*3;puff(p,k-t,x+pose(mv,t).dx-14,G,4,FX_C.snow,i)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4,lt:28},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
