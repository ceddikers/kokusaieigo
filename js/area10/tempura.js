'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Running prawn: he was on a plate, once, for almost a minute. He has been running ever since. The coat was made for somebody much bigger, it is
// warm, it is delicious, and it falls to bits wherever he goes; so they always know where he went.
{
  const C={bat:['#8c4a1c','#d8882a','#f8be48','#ffe492'],lite:'#fff6cc',in:'#5a2a18',pr:['#b03c40','#f07e62','#ffb898','#ffe8d8'],red:['#7e1228','#cc2c3a','#f8604c','#ffae90'],leaf:['#256a34','#56ac3a','#9cdc54','#e0ffa0'],ch:['#2a1626','#5a2432','#9a3a3e','#e08a6a'],gold:['#8a5a1c','#dca03a','#ffd873','#fff6c8'],ink:'#1c1430',tear:['#4a9ae0','#a8dcff','#ffffff']};
  const W=181,H=120,CX=90,GR=102;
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
  // batter: lumps on lumps, and they belong to the coat, so they go where it goes
  const _c=new Map(),crisp=(a,b,t)=>{a=Z(a*2);b=Z(b*2);const k=((a+400)*400+b+200)*4+t;let c=_c.get(k);if(!c)_c.set(k,c=crisp0(a/2,b/2,t));return c};
  const crisp0=(a,b,t)=>{let best=99,bx=0,by=0,id=0;const i0=Math.floor(a/5),j0=Math.floor(b/5);for(let j=j0-1;j<=j0+1;j++)for(let i=i0-1;i<=i0+1;i++){const s=i*37+j*61+5000,gx=(i+.2+fxRand(s,2)*.6)*5,gy=(j+.2+fxRand(s,3)*.6)*5,d=(a-gx)**2+(b-gy)**2;if(d<best){best=d;bx=a-gx;by=b-gy;id=s}}
    const n=bx*.5+by*.8+(best>7?1.1:0);return best>11&&t<3?C.bat[Math.max(0,t-1)]:n<-1.5?(t>1&&fxRand(id,6)>.45?C.lite:C.bat[Math.min(3,t+1)]):n>1.9?C.bat[Math.max(0,t-1)]:C.bat[t]};
  const curve=(P,R,n=16)=>{const o=[],m=P.length-1;for(let i=0;i<=n;i++){const t=i/n*m,k=Math.min(m-1,Math.floor(t)),u=t-k,g=j=>P[clamp(j,0,m)],f=d=>{const[a,b,c,e]=[g(k-1)[d],g(k)[d],g(k+1)[d],g(k+2)[d]];return .5*(2*b+(c-a)*u+(2*a-5*b+4*c-e)*u*u+(3*b-a-3*c+e)*u*u*u)};o.push([f(0),f(1),lerp(R[k],R[k+1],u)])}return o};
  function lettuce(T,x,y,a,k=1){const o=[];for(let j=-22;j<=22;j++)for(let i=-20;i<=20;i++){const u=i*Math.cos(a*D)+j*Math.sin(a*D),v=-i*Math.sin(a*D)+j*Math.cos(a*D),th=Math.atan2(v/1.25,u),r=Math.hypot(u,v/1.25)/k,R=12.4+Math.sin(th*9+1)*1.3+Math.sin(th*17)*.9;if(r>R)continue;const e=R-r,rib=Math.abs(u)<1.1&&v>-9*k,vein=Math.abs(((v+Math.abs(u)*.8+40)%7)-3)<.6&&e>3;o.push([x+i,y+j,e<1.4?C.leaf[3]:rib||vein?C.leaf[3]:e<3.4&&Math.sin(th*9+1)<0?C.leaf[1]:u*.5+v*.6>5?C.leaf[1]:C.leaf[2]])}T.part(o,1)}
  function draw(p){
    const{x=0,y=0,sq=0,sp,hd,ha=0,eyes='open',look=-1,ly=0,mo='o',run=0,ra=0,lg='stand',aL,aR,ta=0,fan=1,an=0,sw=0,bare=0,leaf=0,only=0,blush=0,gap=0}=p,S=pxSheet(W,H),X=CX+x,by=GR-y,
      P=sp.map(q=>[X+q[0],by+Math.min(-1,q[1]+sq*(-q[1]/22))]),R=bare?[5.4,6.6,6.4,5.2,3.8]:[10+gap+sq*.3,14.2+sq*.6,14.6+sq*.6,11+sq*.3,7],Q=curve(P,R),n0=[P[0][0]-P[1][0],P[0][1]-P[1][1]],nl=Math.hypot(...n0)||1,n=[n0[0]/nl,n0[1]/nl],m=[-n[1],n[0]];
    const h=[P[0][0]+hd[0],P[0][1]+hd[1]],r=q=>{const c=Math.cos(ha*D),s=Math.sin(ha*D);return[h[0]+q[0]*c-q[1]*s,h[1]+q[0]*s+q[1]*c]};
    // feelers, as long as he is
    const feel=(q,T)=>{const o=[];let a=(-62-ha*-1+q*20)*D,[u,v]=r([-2+q*3,-7]);for(let i=0;i<=11;i++){o.push([u,v,i>8?.8:1.1]);a+=(.13+an*.07+Math.sin(sw+q*1.1-i*.55)*.1)*(q?1.1:1);u+=Math.cos(a)*3.9;v+=Math.sin(a)*3.9}tube(T,o,[C.red[0],C.red[1],C.red[1],C.red[2]],1)};
    if(!only)feel(1,S);
    // little legs, and far too many
    if(!only)for(let i=3;i>=0;i--){const b=Q[5+i*2],c=run+i*1.75,f=lg==='slide'?[b[0]+15+Math.cos(c)*3*ra,b[1]+4+Math.sin(c)*4*ra-i]:lg==='air'?[b[0]-1+Math.cos(c)*9*ra,b[1]+b[2]+5-Math.max(0,Math.sin(c))*5*ra]:[b[0]*.9+(X-2)*.1-Math.cos(c)*8*ra,GR-1.4-Math.max(0,Math.sin(c))*7*ra],s=[b[0],b[1]+(bare?2:b[2]*.55)],k=[(s[0]+f[0])/2-2.6,(s[1]+f[1])/2+(lg==='slide'?3:0)],rr=i%2?[C.pr[0],C.pr[0],C.pr[1],C.pr[2]]:C.pr;tube(S,[[...s,2.6],[...k,2.1],[...f,1.5]],rr,1);S.blob([[f[0]-1.4,f[1],2.9,1.7,i%2?[C.red[0],C.red[0],C.red[1],C.red[2]]:C.red]],1)}
    // his tail: this is how you know him
    if(!only){const a=P[4],b=P[3],d=Math.atan2(a[1]-b[1],a[0]-b[0])/D+ta;const at=(l,g)=>[a[0]+Math.cos(g*D)*l,a[1]+Math.sin(g*D)*l];tube(S,[[...a,bare?3.8:5],[...at(6,d),3.4]],C.pr,1);
      for(const[o,l]of[[-58,14],[58,14],[-30,17],[30,17],[0,16]]){const g=d+o*fan,s=at(4,d),e=[s[0]+Math.cos(g*D)*l,s[1]+Math.sin(g*D)*l];tube(S,[[...s,2],[lerp(s[0],e[0],.6),lerp(s[1],e[1],.6),4.3],[...e,2.2]],C.red,1,(q,v,t)=>Math.abs(v)<.16&&q<.85?C.red[0]:q>.84?C.red[Math.max(0,t-1)]:C.red[t])}}
    const arm=(q,s,T)=>{const a=[P[0][0]-n[0]*8+m[0]*s*(bare?4:8),P[0][1]-n[1]*8+m[1]*s*(bare?4:8)],e=[X+q[0],by+q[1]],k=[(a[0]+e[0])/2+s*1.5,(a[1]+e[1])/2+2.5];if(!bare)tube(T,[[...a,4.6],[...k,4.4],[lerp(k[0],e[0],.45),lerp(k[1],e[1],.45),4]],C.bat,1,(q,v,t,x,y)=>crisp(q*14+60,v*5,t));tube(T,[[lerp(k[0],e[0],bare?-1:.35),lerp(k[1],e[1],bare?-1:.35),2],[...e,1.9]],C.pr,1);T.blob([[e[0],e[1],3,2.7,C.pr]],1)};
    if(!only)arm(aR,1,S);
    if(bare){tube(S,Q,C.pr,1,(q,v,t)=>{const b=(q*7.5)%1;return b<.17?C.red[t>1?2:1]:v>.45?C.pr[Math.min(3,t+1)]:C.pr[t]})}
    else{// the coat: first the crumbs at its edge, then the thing itself
      const L=[];for(let i=0;i<30;i++){const q=Q[Z(i/29*16)],q2=Q[Math.min(16,Z(i/29*16)+1)],q1=Q[Math.max(0,Z(i/29*16)-1)],dx=q2[0]-q1[0],dy=q2[1]-q1[1],l=Math.hypot(dx,dy)||1,s=i%2?1:-1,k=q[2]*(.86+fxRand(i,21)*.12),rr=2.3+fxRand(i,22)*2.2;L.push([q[0]-dy/l*s*k,q[1]+dx/l*s*k,rr,rr*.9])}
      for(const[a,b,c,d]of L)if(b+d<GR+1)S.blob([[a,b,c,d,C.bat]],1);
      tube(S,Q.filter((_,i)=>i%2===0),C.bat,1,(q,v,t)=>crisp(q*62,v*13,t));
      // the collar: too wide
      const col=(s,f)=>[P[0][0]+m[0]*s*(8.6+gap)+n[0]*f,P[0][1]+m[1]*s*(8.6+gap)+n[1]*f];
      for(const s of[-1,-.5,0,.5,1])S.blob([[...col(s,4-Math.abs(s)*1.5),4.4,3.9,C.bat]],1);
      {const o=[];for(let j=-12;j<=12;j++)for(let i=-14;i<=14;i++){const u=i*m[0]+j*m[1],v=i*n[0]+j*n[1];if((u/(9+gap))**2+(v/4.4)**2<=1)o.push([P[0][0]+i+n[0]*1.5,P[0][1]+j+n[1]*1.5,C.in])}S.part(o,1)}}
    if(!only){// the head: a prawn's, with a saw on its nose
      const V=pxSheet(W,H);pxPoly(V,[r([-3,-7]),r([-17,-8.5]),r([-13,-5.4]),r([-6,-2])],(i,j)=>C.red[2],1);V.part([[...r([-9,-8.8]),C.red[1]],[...r([-12,-9.2]),C.red[1]],[...r([-6,-8.6]),C.red[1]]],1);
      V.blob([[h[0],h[1],8.6,8.2,C.pr],[...r([-3.6,2.4]),6.4,5,C.pr],[...r([1,7]),6.2,6,C.pr]],1,(a,b,t)=>{const c=Math.cos(-ha*D),s=Math.sin(-ha*D),i=a-h[0],j=b-h[1],u=i*c-j*s,v=i*s+j*c;return u>3.6&&u<5.2&&v>-6?C.red[t>1?2:1]:v<-5.6?C.red[t>1?2:1]:0});
      const e1=r([-5.5,-2.6]),e2=r([3,-3]);for(const[q,s,k]of[[e1,-1,.86],[e2,1,1]]){const a=Z(q[0]),b=Z(q[1]),line=(M,c=C.ink)=>V.map(M,{k:c},a-3,b);
        if(eyes==='shut')line(['......','k....k','.kkkk.']);else if(eyes==='happy')line(['.kkkk.','k....k','k....k']);else if(eyes==='hurt')line(s<0?['kk...','..kk.','....k','..kk.','kk...']:['...kk','.kk..','k....','.kk..','...kk']);
        else if(eyes==='big'){V.blob([[a,b,4.9*k,5.4*k,['#d8d4e8','#ffffff','#ffffff','#ffffff']]],1);V.part([0,1].flatMap(i=>[0,1].map(j=>[a+i+look-(s<0?0:0),b+j+ly,C.ink])))}
        else{const o=[],w=[];for(let j=-6;j<=6;j++)for(let i=-5;i<=5;i++){if((i/(3.9*k))**2+(j/(4.7*k))**2<=1)o.push([a+i,b+j,'#ffffff']);if((i/(2.5*k))**2+(j/(3.2*k))**2<=1)w.push([a+i+look,b+j+ly,C.ink])}V.part(o,1);V.part(w);V.part([[a+look-1,b-1+ly,'#ffffff'],[a+look-1,b-2+ly,'#ffffff'],[a+look,b-2+ly,'#ffffff']]);
          if(eyes==='worry')V.part([-3,-2,-1,0,1,2].flatMap(i=>[0,1].map(j=>[a+i,b-7+j+Z(i*s*.45),C.red[0]])));if(eyes==='mad')V.part([-4,-3,-2,-1,0,1,2,3,4].flatMap(i=>[0,1,2].map(j=>[a+i,b-6+j-Z(i*s*.5),C.ink])))}}
      const q=r([-2.5,4.4]),MO={o:['.kk.','kmmk','.kk.'],O:['.kkk.','kmmmk','kmrmk','kmrmk','.kkk.'],smile:['k...k','.kkk.'],wave:['.k.k.','k.k.k'],flat:['kkkk']}[mo];V.map(MO,{k:C.ink,m:'#7a1430',r:'#ff8a90'},Z(q[0]-MO[0].length/2),Z(q[1]-1));
      if(blush)for(const s of[-8.6,5.8]){const b=r([s,1.8]);V.part([0,1,2].flatMap(i=>[0,1].map(j=>[b[0]+i,b[1]+j,'#ff7a80'])))}
      {const o=[];for(let j=Math.max(1,Z(h[1])-18);j<Math.min(H-1,h[1]+20);j++)for(let i=Math.max(1,Z(h[0])-24);i<h[0]+18;i++){const c=V.g[j][i];if(c&&(bare||(i-P[0][0])*n[0]+(j-P[0][1])*n[1]>-3))o.push([i,j,c])}S.part(o,1)}
      feel(0,S);
      if(!bare)for(const s of[-1,1,-.55,.55,0])S.blob([[P[0][0]+m[0]*s*(8.8+gap)-n[0]*(2.6-Math.abs(s)*1.6),P[0][1]+m[1]*s*(8.8+gap)-n[1]*(2.6-Math.abs(s)*1.6),4.4,3.6,C.bat]],1,(a,b,t)=>crisp(a-P[0][0]+100,b-P[0][1]+40,t));
      if(leaf)lettuce(S,(X+aL[0]+X+aR[0])/2-1,by+Math.max(aL[1],aR[1])+7,p.la||0,leaf);
      arm(aL,-1,S)}
    return S.done()}
  const SP=[[-12,-42],[-13,-31],[-2,-22],[13,-21],[22,-30]],LOW=[[-31,-11],[-19,-13],[-3,-14],[12,-13],[24,-18]],BARE=[[-7,-39],[-9,-29],[-3,-19],[8,-15],[17,-22]];
  const B0={dx:0,rise:0,flip:0,x:0,y:0,sq:0,sp:SP,hd:[-1,-8],ha:0,eyes:'open',look:-1,ly:0,mo:'flat',run:0,ra:0,lg:'stand',aL:[-22,-28],aR:[4,-30],ta:0,fan:1,an:0,sw:0,bare:0,leaf:0,la:0,only:0,blush:0,gap:0},track=tracks(B0,'flip eyes mo lg bare only blush run sw'.split(' '));
  const push=(P,dx,dy)=>P.map(q=>[q[0]+dx,q[1]+dy]),tilt=(P,k)=>P.map(q=>[q[0]+(q[1]+22)*k,q[1]+q[0]*k*.35]);
  const RUN=(k,o={})=>({run:k*1.75,ra:1.15,sp:tilt(SP,.42).map((q,i)=>[q[0],q[1]-(k%4<2?2.5:0)-(i>2?Math.sin(k*1.57)*2:0)]),hd:[-3,-7+(k%4<2?1.5:-.5)],an:-1.6,sw:k*.9,aL:[-30+(k%4<2?-3:5),-24+(k%4<2?-3:2)],aR:[0+(k%4<2?6:-4),-22],ta:Math.sin(k*1.57)*14,fan:.8,...o});
  const HIT={eyes:'hurt',mo:'O',sp:tilt(SP,-.36),hd:[2,-9],ha:12,an:2.2,ra:1,run:1,aL:[-28,-40],aR:[16,-42],ta:22,fan:1.3,gap:2.5},NUDE={bare:1,sp:BARE,hd:[-2,-9],aL:[-16,-24],aR:[4,-23]},HIDE={...NUDE,leaf:1,aL:[-17,-21],aR:[2,-21],blush:1};
  const LAND=25,OUT=17;
  const M=MONSTERS.tempura={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:77,moves:{
    // behind him: chopsticks. They have been behind him since lunch
    arrive:track([[(k,u)=>({...RUN(k),dx:Z(92-80*u),eyes:k%8<5?'worry':'big',look:k%8<5?-1:2,mo:'O'}),14],[k=>({...RUN(k),dx:12-k*2,y:[7,12,13,11,6,1][k],lg:'air',sp:push(tilt(SP,.2),0,-2),eyes:'big',look:2,ly:-2,mo:'O',an:2,ta:-20}),6,1],[(k,u)=>({...RUN(k+20),dx:Z(-2+2*u),eyes:'worry',mo:'O'}),8],[{sq:3,eyes:'shut',mo:'wave',an:1,ra:0,hd:[-1,-4]},3,2],[{eyes:'worry',look:2,ly:-1,mo:'o',hd:[1,-9],ha:4},8,3],[k=>({eyes:'shut',mo:'o',sq:k%4<2?1.5:0,hd:[-1,-7]}),6,2],[{},3,3]]),
    // he gets his breath back. A piece of him falls off. He goes in to see where it came from
    idle:track([[k=>({sq:1+Math.sin(k*TAU/9)*1.2,hd:[-1,-8+Math.sin(k*TAU/9)*.8],mo:k%9<5?'o':'flat',sw:k*TAU/36,eyes:k%18>15?'shut':'open'}),18],[k=>({eyes:'open',look:0,ly:1,ha:-8,hd:[-3,-7],sw:Math.PI+k*TAU/36,mo:'o'}),8,4],[k=>({eyes:'worry',look:-1,ly:1,ha:-14,hd:[-4,-6],mo:'wave',aL:[-26,-17],sw:Math.PI*1.4+k*TAU/40}),7,3],
      [k=>({hd:[0,1],eyes:'shut',ha:0,gap:1,sq:1.5,aL:[-19,-30],aR:[1,-32],mo:'flat',sw:Math.PI*1.7+k*TAU/60,an:.6}),6,5,'in'],[k=>({hd:[k%2?1:0,3],eyes:'shut',gap:1.5,sq:2,aL:[-19,-31],aR:[1,-33],sw:Math.PI*1.9+k*.05,an:.6}),7,3],[k=>({hd:[-1,-11],eyes:'happy',mo:'smile',sq:.5,gap:.5,aL:[-24,-27],aR:[8,-29],sw:TAU,an:-.3,blush:1}),9,7],[{sw:TAU},6,5]]),
    attack:track([[(k,u)=>({...RUN(k*1.4),dx:Z(5*u),sp:tilt(SP,-.2*u),lg:'stand',ra:1.3,eyes:'mad',mo:'flat',an:.5,hd:[0,-7]}),10,3],[(k,u)=>({...RUN(k*1.3),dx:Z(5-34*u),eyes:'mad',mo:'O'}),6,1],[k=>({dx:-32-k*4,y:[5,8,7,3][k],lg:'air',run:k,ra:1,sp:SP.map((q,i)=>[lerp(q[0],LOW[i][0],.45+k*.12),lerp(q[1],LOW[i][1],.35+k*.12)-(i>2?8:0)]),hd:[-5,-6],eyes:'big',mo:'O',an:-1,aL:[-44,-28],aR:[-20,-34],ta:-30,fan:1.3}),4,1],
      [k=>({dx:-44-[0,3,5,6,7][k],lg:'slide',run:k*2,ra:1,sp:LOW,hd:[-8,-1],ha:6,sq:1,eyes:'hurt',mo:'O',an:-1.2,sw:k,aL:[-50,-7],aR:[-46,-13],ta:-34,fan:1.2}),5,2],[k=>({dx:-51,lg:'slide',run:k<4?1:k,ra:.6,sp:LOW,hd:[-8,0],eyes:k<4?'shut':'worry',mo:'wave',blush:1,aL:[-46,-3],aR:[-22,-4],ta:-20,an:.4}),6,2],
      [{dx:-49,y:5,lg:'air',ra:.6,sp:SP,eyes:'worry',mo:'o',blush:1,aL:[-24,-34],aR:[8,-36]},3,3],[(k,u)=>({...RUN(k),sp:tilt(SP,-.24),dx:Z(-50+50*u),eyes:'worry',mo:'o',blush:1,an:-.4,hd:[1,-8]}),10,1],[{sq:2,eyes:'shut'},3,2]]),
    hurt:track([[{...HIT,dx:15},1],[k=>({...HIT,dx:12-k,hd:[2-(k%2)*3,-8+(k%2)*3]}),4,2],[k=>({dx:6-k,sq:3,hd:[k%2?2:-3,0],eyes:'shut',mo:'wave',gap:2,an:1}),4,2],[{dx:1,hd:[-1,-9],eyes:'worry',mo:'wave'},2,2],[{},2,2]]),
    // the coat stays here. He does not
    escape:track([[{...HIT,dx:15},1],[k=>({...HIT,dx:12,hd:[2-(k%2)*3,-8+(k%2)*3]}),4,2],[k=>({dx:8,sq:3,hd:[k%2?2:-3,0],eyes:'shut',mo:'wave',gap:2,an:1}),6,2],[{dx:8,sq:5,hd:[-1,3],eyes:'shut',gap:3,aL:[-20,-18],aR:[6,-18],an:1},6,4,'in'],
      [k=>({...NUDE,dx:8-(k+1)*5,y:[16,25,28,26,19,8][k],lg:'air',ra:1,run:k*1.5,eyes:'shut',mo:'O',an:2,aL:[-20,-44],aR:[10,-44],ta:20}),6,1],[{...NUDE,dx:-26,sq:4,eyes:'happy',mo:'smile'},4,1],[{...NUDE,dx:-26,eyes:'open',look:0,ly:2,ha:-10,mo:'o'},5,2],[k=>({...NUDE,dx:-26+(k%2),eyes:'big',look:-1,mo:'O',blush:1,aL:[-15,-22],aR:[1,-19],sq:1,an:2.4,run:1.5,ra:.35}),7,1],
      [{...HIDE,dx:-26,eyes:'worry',mo:'wave',leaf:.5,y:2,lg:'stand'},2,1],[k=>({...HIDE,dx:-26,eyes:k<5?'worry':'shut',look:k<3?-1:1,mo:'wave'}),7,1],[(k,u)=>({...HIDE,dx:-26+Z(k*2.6+k*k*.09),flip:1,eyes:k%10<6?'worry':'shut',look:k%10<3?1:-1,mo:'wave',run:k*1.1,ra:.8,y:k%6<3?1:0,la:k%6<3?5:-5,ta:k%6<3?8:-8,sw:k*.4}),32],[{...HIDE,flip:1,dx:210},4]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,pose=(m,t)=>{const l=M.moves[m];let q=l[0][0];for(const[a,n]of l){q=a;if(t<n)break;t-=n}return q};
      const crumb=(X,Y,s,r=1.6)=>{for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const d=i*i+j*j;if(d<=(r+.9)**2)p(X+i,Y+j,d>r*r?C.bat[0]:i+j<-.5?C.bat[3]:i+j<1.5?C.bat[2]:C.bat[1])}},
        spray=(t,X,Y,n,s,v0=3,up=2,L=17)=>{for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=v0*(.35+fxRand(i,s+1)),w=Math.min(G+2+i%4,Y+Math.sin(a)*v*t*.6-up*t+t*t*.22);if(t<0||t>L+i%6)continue;const u=X+Math.cos(a)*v*t*(w>=G+2?.9:1);if(i%3===0)crumb(u,w-1,i,1.2);else{p(u,w,C.bat[1+i%3]);p(u+1,w,C.bat[2]);p(u,w-1,C.lite);p(u+1,w+1,C.bat[0])}}};
      if(mv==='arrive'){// two sticks as long as a house. tip: where they meet
        const J=[[0,0],[4,-6],[7,0],[13,-24],[18,3],[20,2],[28,-40],[34,-110]];let c=J[0],e=J[7];for(let i=0;i<7;i++)if(k>=J[i][0]&&k<J[i+1][0]){c=J[i];e=J[i+1]}if(k<34){const u=clamp((k-c[0])/(e[0]-c[0])),yy=lerp(c[1],e[1],u<.5?2*u*u:1-2*(1-u)*(1-u)),snap=k===7||k===8||k===18||k===19||k===20||k===21,op=snap?1.5:k<7?9-k:k<18?Math.min(12,(k-8)*2.4):Math.min(8,(k-21)*2),tx=x+(k<9?pose(mv,k).dx+30:k<18?lerp(56,31,(k-8)/10):31+Math.max(0,k-21)*1.2),ty=G-20+yy;
          for(const s of[1,-1]){const a=(-78+s*op*.7)*D,n=[-Math.sin(a),Math.cos(a)],o=[tx+n[0]*s*op*.9,ty+n[1]*s*op*.9];for(let l=0;l<150;l+=.6){const w=1.7+l*.016;for(let d=-w-1;d<=w+1;d+=.7){const u=o[0]+Math.cos(a)*l+n[0]*d,v=o[1]+Math.sin(a)*l+n[1]*d;p(u,v,Math.abs(d)>w?'#1a0c1c':l<18?C.ch[d<-w*.4?2:1]:l<21?C.gold[d<0?3:1]:C.ch[d<-w*.45?3:d<w*.3?2:1])}}}
          star(p,k-7,tx-4,ty,8,FX_C.gold);star(p,k-18,tx-4,ty,10,FX_C.gold)}
        for(const t of[2,5,8,11,20,23,26])puff(p,k-t,x+pose(mv,t).dx+16,G,5,FX_C.snow,t);spray(k-7,x+62,G-20,9,3,1.6);spray(k-18,x+30,G-22,14,5,2.2);puff(p,k-20,x+12,G,8);for(let i=0;i<9;i++){const t=i*3;spray(k-t,x+pose(mv,t).dx+12,G-16,2,30+i,1.2,1.2)}
        if(k>=39&&k<45)for(const s of[-1,1]){const u=(k-39)/6;for(let i=0;i<2;i++)for(let j=0;j<3;j++)p(x-12+s*(13+u*6)+i,G-58-u*5+u*u*8+j,j?C.tear[i?0:1]:C.tear[1])}}
      if(mv==='idle'){const t=k%M.moves.idle.length;// the flake
        if(t>=15&&t<40){const u=t-15,X=x-24+Math.sin(u*.8)*(u<9?3:0)-(u<9?0:0),Y=Math.min(G-1,G-28+u*3.1);if(t<36||t%2)crumb(X,Y,1,2)}if(t===24||t===25)for(const s of[-1,1])p(x-24+s*(5+t-24),G,C.bat[1]);if(t>38&&t<46&&t%2)for(const s of[-1,1])for(let i=0;i<4;i++)p(x-12+s*(17+i),G-42+i*s*0-i,C.lite);for(const s of[-1,1])spray(t-46,x-12+s*14,G-40,4,9+s,1.5,1.2,8)}
      if(mv==='attack'){for(let t=2;t<10;t+=2)puff(p,k-t,x+18+t,G,6,FX_C.snow,t);for(const t of[11,13,15])puff(p,k-t,x+pose(mv,t).dx+16,G,6,FX_C.snow,t);for(let i=0;i<7;i++)spray(k-9-i,x+pose(mv,9+i).dx+14,G-18,3,50+i,1.6,1.3);
        star(p,k-16,x-44,G-2,9,FX_C.gold);if(k>=16&&k<18)for(let i=0;i<4;i++)for(let a=0;a<3;a++)p(x-26+a+i*5,G-60-(i%2)*4+a,'#ffffff');
        for(let t=20;t<26;t++){const d=pose(mv,t).dx;puff(p,k-t,x+d-38,G,7,FX_C.snow,t);spray(k-t,x+d-34,G-3,9,60+t,3.4,2.4)}star(p,k-LAND,hx+40,G-10,15,['#8c4a1c','#f8be48','#fff0b0','#ffffff']);spray(k-LAND,hx+38,G-10,22,81,3.6,2.8);puff(p,k-LAND,hx+58,G+1,7);puff(p,k-LAND-1,hx+38,G+1,6,FX_C.snow,5);
        for(const t of[35,38,41])puff(p,k-t,x+pose(mv,t).dx-10,G,4,FX_C.snow,t)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<20)spray(k,x+6,G-24,34,3,3.4,2);
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x+4+Math.cos(a)*15,G-66+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'&&k>=OUT&&k<54){// an empty coat, still standing, still warm. For a moment
        const u=k-OUT,q=u<3?0:u<9?1:2,K=M.coat||(M.coat=[{sq:-2,gap:4},{sq:2,gap:3},{sq:2,gap:3,sp:[[-14,-32],[-13,-24],[-1,-19],[13,-17],[22,-24]]}].map(o=>draw({...B0,only:1,...o}))),g=K[q],z=clamp((k-33)/15),DX=x+8-CX,DY=G+2-GR;
        for(let j=0;j<H;j++)for(let i=0;i<W;i++){if(!g[j][i])continue;const f=fxRand((i>>1)*7+(j>>1)*131,8)*.55+(j-(GR-34))/34*.45;if(z>0&&f<z*1.15)continue;p(DX+i,j+DY,g[j][i])}
        spray(k-OUT,x-4,G-40,18,12,2.6,2.4);for(let i=0;i<5;i++)spray(k-34-i*3,x+2+i*3,G-24+i*4,7,90+i,1.3,.8)}
      if(mv==='escape'){puff(p,k-23,x-30,G,7);puff(p,k-23,x-14,G,6,FX_C.snow,3);if(k>=32&&k<37){const X=x-30;for(const s of[-1,1])for(let i=0;i<5;i++){p(X+s*(20+i),G-46-i,'#ffffff');p(X+s*(21+i),G-40,'#ffffff')}}star(p,k-38,x-30,G-24,10,['#256a34','#9cdc54','#e0ffa0','#ffffff']);
        if(k>=26&&k<30)glint(p,k-26,x-20,G-44,5,FX_C.gold)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
