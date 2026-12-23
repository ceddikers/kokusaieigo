'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The topiary mantis: head gardener, tailcoat, monocle, one garden shears on the end of each arm. He cannot bear a thing that is not
// straight. Whatever he cuts out of a leaf or a hedge comes alive, and he has stopped being surprised about it.
// arrive: an untidy bush pushes up out of the snow. Snips, from the inside. It falls in two halves, and there he stands.
// idle:   a leaf comes down. Snip, snip, snip: it is a bird. He holds his monocle to it, and it flies away.
// snips:  he measures, and a dotted line appears, all the way to you. He cuts along it, fast, both hands.
// lion:   a square hedge comes up. He goes round it like a barber. It is a lion now; it stretches; it jumps.
// hurt:   his head goes right round, his monocle flies, and his coat-tails open like wings (they have eyes on the inside).
// escape: one coat-tail is shorter than the other. He cuts the other one to match. Now that one is shorter. Later, he cuts himself a door.
{
  const C={jade:['#1c6152','#38a877','#86e09a','#e6ffd2'],coat:['#150e30','#2c1c54','#4c3484','#9c80d4'],satin:['#0d0822','#241748','#5a3f96','#cbb6f4'],rose:['#8a1c4c','#d6447c','#ff8ab0','#ffd2e0'],white:['#9aa2cc','#d3daf0','#f6f8ff','#ffffff'],gold:['#8a5212','#d6962a','#ffd052','#fff4b4'],
    steel:['#4d5c8a','#93a8d2','#d6e4f8','#ffffff'],red:['#701a2c','#bc3340','#ee6252','#ffb094'],hedge:['#0f3d30','#1d6a3e','#3a9c4a','#8cd860'],tape:['#a86a14','#f0b22e','#ffe066','#fffac0'],ink:'#140c24',shoe:['#0c0a20','#1e1a3c','#46406e','#a29cd0']};
  const X0=143,G0=BG_,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const tube=(T,P,ramp,sep,paint)=>{const o=new Map();for(let j=0;j<P.length-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=(y+50)*600+x,q=o.get(k);if(q&&q[3]<=d)continue;const l=-.45*ex-.68*ey+.58*Math.sqrt(1-d),n=l>.82?3:l>.34?2:l>-.08?1:0;o.set(k,[x,y,paint&&paint(x,y,n,(j+t)/(P.length-1),ex*-dy/Math.sqrt(l2)+ey*dx/Math.sqrt(l2))||ramp[n],d])}}
    T.part([...o.values()],sep)};
  const put=(S,B,o={})=>{const{rot=0,px=X0,py=G0,dx=0,dy=0,sx=1,sy=1,sep=1}=o;let x0=200,x1=0,y0=112,y1=0;for(let y=0;y<112;y++)for(let x=0;x<200;x++)if(B.g[y][x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}if(x1<x0)return;
    const a=rad(rot),c=Math.cos(a),s=Math.sin(a),q=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([x,y])=>{const u=(x-px)*sx,v=(y-py)*sy;return[px+dx+u*c-v*s,py+dy+u*s+v*c]}),X=q.map(e=>e[0]),Y=q.map(e=>e[1]),out=[];
    for(let y=Math.max(0,Math.floor(Math.min(...Y))-1);y<=Math.min(111,Math.max(...Y)+1);y++)for(let x=Math.max(0,Math.floor(Math.min(...X))-1);x<=Math.min(199,Math.max(...X)+1);x++){const u=x-px-dx,v=y-py-dy,i=Math.round(px+(u*c+v*s)/sx),j=Math.round(py+(-u*s+v*c)/sy),k=B.g[j]&&B.g[j][i];if(k)out.push([x,y,k])}
    S.part(out,sep)};
  // two bones: where the knee goes, on the side s
  const knee=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(l1+l2-.5,Math.max(Math.abs(l1-l2)+.5,Math.hypot(dx,dy)||1)),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q)),D=Math.hypot(dx,dy)||1;return[a[0]+dx/D*q-dy/D*h*s,a[1]+dy/D*q+dx/D*h*s]};
  // garden shears, held at the bolt h, pointing along ang, opened by open degrees
  const shears=(T,h,ang,open,L=31)=>{const o2=open/2;for(const s of[1,-1]){const a=rad(ang+180+s*o2),c=Math.cos(a),n=Math.sin(a);T.limb([h[0]+c*2,h[1]+n*2],[h[0]+c*7,h[1]+n*7],2.4,2.4,C.steel,1).limb([h[0]+c*7,h[1]+n*7],[h[0]+c*16,h[1]+n*16],4.6,4,C.red,1);T.part([[h[0]+c*8,h[1]+n*8,C.gold[2]],[h[0]+c*8-n,h[1]+n*8+c,C.gold[2]],[h[0]+c*8+n,h[1]+n*8-c,C.gold[1]]],0)}
    for(const s of[1,-1]){const a=rad(ang-s*o2),c=Math.cos(a),n=Math.sin(a),q=[];for(let t=-2;t<=L;t+=.5){const w=t<4?3.4:6.2*Math.pow(1-(t-4)/(L-3.4),.55)+.6;for(let d=-.6;d<=w;d+=.5){const u=d*-s,e=d/w;q.push([h[0]+c*t-n*u,h[1]+n*t+c*u,e<.2?'#ffffff':e<.42?C.steel[2]:e<.78?C.steel[s>0?2:1]:C.steel[s>0?1:0]])}}T.part(q,1)}
    T.blob([[h[0],h[1],3,3,C.gold]],1)};
  const EYE={calm:[0,1],narrow:[3,1],wide:[0,.6],shut:[9,0],hurt:[-1,0],soft:[4,1]};
  function head(T,x,y,p){const{nod,eyes,turn,mono,twitch,crook}=p,H=bossSheet(),hx=100,hy=60,k=Math.cos(turn),back=k<0;
    // feelers, as long as a carriage whip and combed
    for(const[s,z]of[[1,0],[-1,1]]){const o=[];for(let i=0;i<40;i++){const u=i/39,b=z&&crook&&u>.45?1:0;const X=hx+s*4*k+u*(z?30:38)-Math.sin(u*3)*(z?9:4)+(b?(u-.45)*-26:0),Y=hy-9-Math.sin(Math.min(1,u*1.5)*1.57)*(z?9:7)+u*u*(z?8:15)+Math.sin(twitch+u*2+z)*u*2.4+(b?(u-.45)*16:0);o.push([X,Y,C.jade[z?1:2]],[X,Y+1,C.jade[z?0:1]]);if(u<.3)o.push([X+1,Y,C.jade[1]])}H.part(o,1)}
    // a three-cornered face, small and very well kept
    pxPoly(H,[[hx-11,hy-6],[hx-5,hy-10],[hx+6,hy-10],[hx+12,hy-6],[hx+11,hy+1],[hx+3-3*k,hy+10],[hx-2-3*k,hy+10],[hx-10,hy+1]],(a,b)=>{const u=(a-hx)*.07+(b-hy)*.075;return C.jade[u<-.62?3:u<.1?2:u<.6?1:0]},1);
    if(!back)for(const[s,ex]of[[-1,hx-9*k-1],[1,hx+7*k+1]]){const w=4.6*Math.max(.35,Math.abs(k)+(s>0?.05:0)),h=5.4,[lid]=EYE[eyes];H.blob([[ex,hy-4,w,h,['#a8782a','#eec24a','#fff09a','#fffde0']]],1);
      if(eyes==='shut'||eyes==='soft'){const o=[];for(let j=-6;j<=(eyes==='shut'?6:-1);j++)for(let i=-6;i<=6;i++)if((i/w)**2+(j/h)**2<=1)o.push([ex+i,hy-4+j,C.jade[i+j<-2?3:i+j<4?2:1]]);H.part(o,0);const z=[];for(let i=-w+1;i<=w-1;i++)z.push([ex+i,hy-4+(eyes==='shut'?2-Math.abs(i)*.3:0),C.ink]);H.part(z,0)}
      else if(eyes==='hurt')H.map(['k...k','.k.k.','..k..','.k.k.','k...k'],{k:C.ink},Math.round(ex)-2,hy-6);
      if(eyes!=='shut'&&eyes!=='hurt'){const r=eyes==='wide'?1:2;H.part(Array.from({length:r*(r+1)},(_,i)=>[ex-2.4+i%r,hy-4+(i/r|0)-(r>1?1:0)+(eyes==='soft'?2:0),C.ink]),0);if(eyes!=='soft')H.part([[ex-1,hy-7,'#ffffff']],0)}
      if(eyes==='narrow'){const o=[];for(let i=-6;i<=6;i++)for(let j=-7;j<=-1;j++)if((i/w)**2+(j/h)**2<=1&&j<-3-i*s*.35)o.push([ex+i,hy-4+j,C.jade[i<0?3:2]]);H.part(o,0)}
      if(s>0&&mono>.5){const o=[];for(let a=0;a<360;a+=9)o.push([ex+Math.cos(rad(a))*(w+1.6),hy-4+Math.sin(rad(a))*6.8,C.gold[a>180&&a<290?3:a<90?1:2]]);H.part(o,1);for(let i=0;i<9;i++)H.part([[ex+w+1+Math.sin(i*.5)*1.4,hy+2+i,C.gold[i%2?2:1]]],0)}}
    // a waxed moustache
    if(!back){const mx=hx-3*k,my=hy+5;H.map(eyes==='hurt'||eyes==='wide'?['..kkk.kkk..','.kkkk.kkkk.','kk.......kk','k.........k']:['k.........k','kk.......kk','.kkkk.kkkk.','..kkk.kkk..'],{k:C.ink},mx-5,my-2);H.part([[mx-1,my+4,C.jade[0]],[mx,my+4,C.jade[0]],[mx+1,my+4,C.jade[0]]],0)}
    put(T,H,{rot:nod,px:hx,py:hy+8,dx:x-hx,dy:y-hy})}
  function draw(p){
    const{wx,wy,lean,hx,hy,nod,ha,hb,ea,eb,sa,sb,oa,ob,f,l,ab,tail,fan,tl,tr,small,gone,tie}=p,S=bossSheet();if(gone)return S.done();
    const X=X0,G=G0,D=small<1?bossSheet():S,W=[X+4+wx,G-34+wy],r=rad(lean),cr=Math.cos(r),sr=Math.sin(r),at=(x,y0)=>{const y=y0*.86;return[W[0]+x*cr-y*sr,W[1]+x*sr+y*cr]},P=(x,y,q)=>{const e=at(x,y);return[e[0],e[1],q]};
    // legs: four, on tiptoe, in white spats
    const leg=(i,h,s,far)=>{const ft=[X+[-36,-17,24,40][i]+f[i],G-3-l[i]],k=knee(h,ft,far?25:28,far?40:43,s),J=far?[C.jade[0],C.jade[0],C.jade[1],C.jade[2]]:C.jade,a=[mix(k[0],ft[0],.62),mix(k[1],ft[1],.62)];
      tube(D,[[...h,4],[mix(h[0],k[0],.5),mix(h[1],k[1],.5)-1,3.4],[...k,2.2]],J,1);tube(D,[[...k,2.6],[...a,1.7],[ft[0],ft[1]-1,1.7]],J,1);D.blob([[...k,2.8,2.8,J]],1);
      tube(D,[[...a,2.2],[ft[0],ft[1]-1,2.8]],far?[C.white[0],C.white[0],C.white[1],C.white[2]]:C.white,1);for(const u of[.3,.65])D.part([[mix(a[0],ft[0],u)+1,mix(a[1],ft[1],u),C.ink]],0);
      D.blob([[ft[0]-2,ft[1]+1.4,5.4,2.6,C.shoe]],1)};
    leg(1,[W[0]-2,W[1]+1],1,1);leg(2,[W[0]+5,W[1]+1],-1,1);
    // the end of him, in green bands, and over it the coat-tails, which are his wings
    const AB=(x,y,q)=>{const a=rad(ab),c=Math.cos(a),n=Math.sin(a);return[W[0]+x*c-y*n,W[1]+x*n+y*c,q]};
    const wing=(ang,len,w,z)=>{if(len<.05)return;const a=rad(ang),c=Math.cos(a),n=Math.sin(a),L=len*(45+fan*3),b=[W[0]+3,W[1]-2],o=[],line=fan>.45;for(let t=0;t<=L;t+=.55){const u=t/(45+fan*3),hw=(4+w*Math.sin(Math.min(1,u*1.15)*1.9))*(1-fan*.05),cut=len<.99&&t>L-1.4;for(let d=-hw;d<=hw;d+=.55){const e=d/hw;if(len>=.99&&t>L-9&&Math.abs(d+1)>(L-t)*(hw/8.6))continue;const B=u*u*(line?-5:7),q=[b[0]+c*t-n*(d+B),b[1]+n*t+c*(d+B)];let col;
        if(line){const ed=Math.hypot((t-L*.6)/8,(d)/7);col=ed<.34?C.ink:ed<.6?C.gold[2]:ed<.8?C.white[2]:ed<1?C.coat[1]:Math.abs(e)>.86||t>L-3?C.coat[2]:Math.abs((d*3.2+60)%9-1)<.9?C.rose[1]:C.rose[e<-.2?3:e<.45?2:1]}
        else col=e<-.72?C.coat[3]:e<.1?C.coat[2]:e<.7?C.coat[1]:C.coat[0];if(!line&&e>.8)col=C.rose[1];if(cut)col=C.rose[2];o.push([q[0],q[1],col])}}D.part(o,1)};
    wing(mix(16,-82,fan)+tail*.6,tl,mix(6,14,fan),1);
    tube(D,[AB(0,2,6),AB(11,4,7.6),AB(21,8,7.4),AB(30,14,5),AB(36,21,1.6)],C.jade,1,(x,y,n,t)=>(t*9)%1<.16?C.jade[Math.max(0,n-1)]:null);
    wing(mix(33,-34,fan)+tail,tr,mix(6.4,15,fan),0);
    leg(3,[W[0]+7,W[1]+3],-1,0);
    // far arm, then the coat, then the near one
    const arm=(sh,h,e,a,o,far)=>{const H=[X+h[0],G+h[1]],q=knee(sh,H,20,18,e),J=far?[C.coat[0],C.coat[0],C.coat[1],C.coat[2]]:C.coat,m=[mix(q[0],H[0],.62),mix(q[1],H[1],.62)];tube(D,[[...sh,5],[mix(sh[0],q[0],.6),mix(sh[1],q[1],.6),4.6],[...q,3.6],[...m,3.2]],J,1);tube(D,[[...m,3.8],[mix(q[0],H[0],.74),mix(q[1],H[1],.74),3.8]],C.white,1);shears(D,H,a,o);D.blob([[H[0]-Math.cos(rad(a))*3.4,H[1]-Math.sin(rad(a))*3.4,3.6,3.6,C.jade]],1)};
    arm(at(-5,-27),hb,eb,sb,ob,1);
    leg(0,[W[0]-1,W[1]+3],1,0);
    tube(D,[P(1,3,6.4),P(-1,-7,6),P(-6,-19,8),P(-9,-27,8.4),P(-11,-33,5)],C.coat,1);
    {const q=(a,b)=>at(a,b);pxPoly(D,[q(-17,-29),q(-12,-34),q(-8,-33),q(-6,-25),q(-5,-9),q(-8,-6),q(-11,-14)],(a,b)=>{const w=((b-W[1]+60)%5|0);return C.white[a<at(-10,0)[0]-(b-W[1])*sr/cr-2?3:w===0?1:2]},1); // shirt front
      pxPoly(D,[q(-8,-34),q(-3,-33),q(-3,-22),q(-6,-9),q(-8,-20)],(a,b)=>C.satin[(a+b|0)%9<2?3:(a*2+b|0)%7<3?2:1],1);D.part([[...q(-6,-8),C.gold[3]],[...q(-5,-8),C.gold[2]],[...q(-6,-4),C.gold[3]],[...q(-5,-4),C.gold[2]],[...q(-5,0),C.gold[2]],[...q(-4,0),C.gold[1]]].map(e=>e),0);
      // the rose in his buttonhole
      const R=q(-1,-27);D.blob([[R[0],R[1],3.2,3,C.rose]],1).part([[R[0],R[1],C.rose[0]],[R[0]+1,R[1]-1,C.rose[1]],[R[0]-3,R[1]+3,C.jade[1]],[R[0]-2,R[1]+4,C.jade[1]]],0);
      // his tape measure, round his neck: he is never without it
      const tp=(pts)=>{const o=[];for(let i=0;i<pts.length-1;i++)for(let u=0;u<1;u+=.06){const x=mix(pts[i][0],pts[i+1][0],u),y=mix(pts[i][1],pts[i+1][1],u);for(let w=0;w<3;w++)o.push([x+w,y,Math.round(y)%3===0&&w<2?C.ink:C.tape[w<1?3:w<2?2:1]])}D.part(o,1)};const a=q(-15,-33),b=q(-4,-34);tp([a,[a[0]-1,a[1]+8],[a[0]+1+tie,a[1]+21]]);tp([b,[b[0]+2,b[1]+9],[b[0]+1+tie*1.4,b[1]+27]]);
      tube(D,[P(-16,-34,2.6),P(-5,-34,2.6)],C.white,1);const t=q(-13,-31.5);D.map(['r...r','rrwrr','rrrrr','r...r'],{r:C.rose[1],w:C.rose[3]},t[0]-2,t[1]-1,1)}
    {const n=at(-11,-36);tube(D,[[n[0],n[1]+1,3.2],[n[0]-1,n[1]-3,2.8]],C.jade,1);head(D,n[0]-3+hx,n[1]-10+hy,p)}
    arm(at(-10,-26),ha,ea,sa,oa,0);
    if(small<1)put(S,D,{sx:small,sy:small,px:X+4,py:G,dx:(1-small)*28,dy:-(1-small)*21});
    return clipGround(S,G0+2).done();
  }
  const BASE={dx:0,y:0,wx:0,wy:0,lean:0,hx:0,hy:0,nod:0,ha:[-37,-36],hb:[-27,-44],ea:-1,eb:-1,sa:-122,sb:-104,oa:16,ob:16,f:[0,0,0,0],l:[0,0,0,0],ab:0,tail:0,fan:0,tl:1,tr:1,small:1,gone:0,tie:0,turn:0,twitch:0,mono:1,crook:0,eyes:'calm',size:1};
  const HIT={dx:8,lean:17,wy:2,hx:3,nod:10,fan:1,ha:[-44,-62],hb:[-2,-72],sa:-150,sb:-70,oa:80,ob:80,l:[8,0,0,0],f:[-5,2,2,3],tie:-5,mono:0,eyes:'hurt',tail:-6};
  const X_={ha:[-30,-42],hb:[-34,-45],sa:-66,sb:-126,oa:3,ob:3},GRAND={fan:1,lean:7,wy:3,ha:[-50,-54],hb:[-12,-70],ea:-1,sa:-165,sb:-66,oa:50,ob:50,tie:3};
  const cutA={lean:-13,wx:-5,wy:3,hx:-3,ha:[-56,-38],sa:-182,oa:2,hb:[-26,-56],sb:-140,ob:62,fan:.5,eyes:'narrow',tail:-10,tie:7},cutB={lean:-15,wx:-5,wy:4,hx:-3,hb:[-52,-44],sb:-188,ob:2,ha:[-30,-52],sa:-150,oa:62,fan:.6,eyes:'narrow',tail:6,tie:5};
  const trimA={lean:-9,ha:[-39,-44],sa:-164,oa:3,hb:[-34,-58],sb:-150,ob:54,eyes:'narrow',hx:-2,nod:-5,tie:3},trimB={lean:-6,ha:[-37,-26],sa:-194,oa:54,hb:[-39,-50],sb:-170,ob:3,eyes:'narrow',hx:-3,nod:4,tie:-2};
  const BACKLOOK={turn:.7,nod:16,hx:5,hy:1,lean:5};
  MONSTERS.mantis=boss4(draw,BASE,{
    arrive:[[{gone:1,size:.01},24],[{...X_,wy:9,lean:-7,eyes:'shut',nod:-8,fan:0},5,1],[{...X_,wy:8,lean:-7,eyes:'shut',nod:-8},2],[{...GRAND,eyes:'narrow'},3,2,'back'],[k=>({...GRAND,eyes:'narrow',oa:k%4<2?50:4,ob:k%4<2?50:4,twitch:k}),9,1],[{lean:-15,wy:3,eyes:'shut',nod:-10,ha:[-22,-30],hb:[-2,-56],sa:-116,sb:-70,oa:4,ob:4},8,4],[{},7,6]],
    idle:[[k=>({twitch:k*.16,wy:Math.sin(k*.16)*.8,tail:Math.sin(k*.16)*2,hx:-Math.min(2,k*.2),nod:-Math.min(5,k*.4)}),14,2],[k=>({eyes:'narrow',twitch:2.2+k*.2,hx:-2+k*.05,nod:-5+k*.5,ha:[-42,-42],sa:-112,oa:16+k*2,wy:0}),13,5],
      [{eyes:'narrow',ha:[-42,-43],sa:-110,oa:2,hx:-3,nod:2,lean:-3},2,1],[{eyes:'narrow',ha:[-42,-42],sa:-112,oa:42,hb:[-32,-48],sb:-122,ob:44,hx:-3,nod:2,lean:-3},3,2],[{eyes:'narrow',ha:[-42,-42],sa:-112,oa:42,hb:[-34,-49],sb:-126,ob:2,hx:-3,nod:2,lean:-3},2,1],[{eyes:'narrow',ha:[-42,-42],sa:-112,oa:42,hx:-3,nod:2,lean:-3},3,2],[{eyes:'narrow',ha:[-42,-43],sa:-110,oa:2,hx:-3,nod:2,lean:-3},3,1],
      [k=>({eyes:'wide',ha:[-41,-41],sa:-118,oa:5,hx:-6,hy:3,nod:-4,lean:-7,twitch:5+k*.3}),13,4],[k=>({eyes:'soft',hx:1,nod:Math.min(12,k*1.6),lean:1,twitch:9-k*.05,tail:Math.sin(k*.3)*2}),15,5],[{twitch:TAU_*2},10,8]],
    snips:[[{lean:8,wx:3,ha:[-52,-42],sa:-180,oa:5,eyes:'narrow',mono:1,hx:-2,nod:-4,hb:[-14,-54],sb:-96},7,5],[k=>({lean:8,wx:3,ha:[-52,-42+wob(k,.4)],sa:-180,oa:5+(k%5<2?8:0),eyes:'narrow',hx:-2,nod:-4,hb:[-14,-54],sb:-96,twitch:k*.5}),8,1],[{lean:15,wx:7,wy:4,fan:1,ha:[-24,-58],sa:-150,oa:66,hb:[-6,-68],sb:-120,ob:66,eyes:'narrow',l:[7,0,0,0]},6,4],
      [{...cutA,dx:-17,l:[0,6,0,5]},3,1],[{...cutB,dx:-33,l:[6,0,5,0]},2,1],[{...cutA,dx:-46,l:[0,6,0,5]},2,1],[{...cutB,dx:-57,l:[6,0,5,0]},2,1],[{...cutA,dx:-62,hb:[-48,-52],sb:-200,ob:2,ha:[-50,-30],sa:-162,wy:7,lean:-18,fan:1},8,1],
      [(k,u)=>({dx:-62+62*u,y:Math.sin(u*3.14)*7,wy:4,...X_,eyes:'shut',fan:.7*(1-u),l:[5,5,5,5],tail:-14}),7,2],[{wy:6,...X_,eyes:'shut',tail:9},3,1],[k=>({eyes:'calm',hb:[-19,-60],sb:-150,ob:3,nod:k%6<3?3:-2,hx:-1,tie:k%6<3?2:-2}),8,3],[{},7,6]],
    lion:[[{lean:-14,wy:5,ha:[-46,-16],sa:-232,oa:6,eyes:'narrow',nod:-8,hx:-2,hb:[-16,-56]},7,4],[{lean:3,ha:[-34,-56],sa:-160,oa:56,hb:[-24,-62],sb:-150,ob:56,eyes:'wide'},4,3],...[0,1,2].flatMap(i=>[[{...trimA,wy:i*2},2,1],[{...trimB,wy:3-i},3,1]]),[{...trimA,ha:[-38,-60],sa:-172},3,2],
      [{...GRAND,eyes:'soft',nod:6},4,3,'back'],[k=>({...GRAND,eyes:'soft',nod:6,oa:k%6<3?50:4,ob:k%6<3?50:4,wy:3+(k%6<3?0:1),twitch:k*.5}),21,1],[{},8,7]],
    hurt:[[(k,u)=>({...HIT,turn:u*TAU_}),6,1],[{...HIT,dx:3,lean:-5,fan:.4,turn:TAU_,eyes:'shut',ha:[-34,-32],hb:[-20,-46],l:[0,0,0,0],oa:20,ob:20,tie:4},4,2],[{turn:TAU_,mono:1},4,3]],
    escape:[[{...HIT,tr:.55,turn:0},5,1],[{...BACKLOOK,eyes:'wide',tr:.55,crook:1},9,3],[{...BACKLOOK,eyes:'narrow',tr:.55,crook:1,hb:[20,-34],eb:1,sb:34,ob:50},4,3],[{...BACKLOOK,eyes:'narrow',tr:.55,tl:.36,crook:1,hb:[20,-32],eb:1,sb:34,ob:3},6,1],[{...BACKLOOK,eyes:'wide',tr:.55,tl:.36,crook:1,ha:[8,-44],ea:1,sa:52,oa:50},4,3],[{...BACKLOOK,eyes:'narrow',tr:.2,tl:.36,crook:1,ha:[8,-42],ea:1,sa:52,oa:3},6,1],[{...BACKLOOK,eyes:'narrow',tr:.2,tl:0,crook:1,hb:[14,-36],eb:1,sb:40,ob:3},3,2],
      [k=>({tr:.2,tl:0,crook:1,eyes:'wide',nod:-2,wy:3,ha:[-24,-30],hb:[-20,-34],sa:-100,sb:-80,oa:3,ob:3,twitch:k*.9}),9,3],
      [{tr:.2,tl:0,eyes:'narrow',hb:[14,-62],eb:1,sb:-66,ob:30,lean:4,turn:.5},4,3],[{tr:.2,tl:0,eyes:'narrow',hb:[33,-60],eb:1,sb:-30,ob:4,lean:9,turn:.5},4,3],[{tr:.2,tl:0,eyes:'narrow',hb:[34,-26],eb:1,sb:50,ob:24,lean:9,turn:.5,nod:8},4,3],[{tr:.2,tl:0,ha:[-22,-30],sa:-116,oa:3,hb:[0,-50],lean:-15,eyes:'shut',nod:-12,wy:4},8,4],
      [(k,u)=>({tr:.2,tl:0,eyes:'shut',turn:2.6,small:Math.max(.12,1-Math.pow(u,.8)*.88),wy:-Math.abs(Math.sin(k*.9))*3,l:k%4<2?[5,0,0,5]:[0,5,5,0],size:.01}),15,1],[{gone:1,size:.01},1]]
  },{hits:{snips:30,lion:42},shake:{snips:30,lion:42},gone:100});
  const M=MONSTERS.mantis;M.base=BASE;

  // ---- hedge: small leaves in four greens, as pictures kept once they are made
  const kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})()),show=(p,g,x,y,keep)=>g.forEach((r,j)=>r.forEach((c,i)=>{if(c&&(!keep||keep(i,j)))p(x+i,y+j,c)}));
  const LION=['#3c7a24','#78bc38','#bce45c','#f6faa8'],leafy=(R,seed=1,bloom=0)=>(x,y,t)=>{const X=Math.round(x),Y=Math.round(y),q=(Y>>1),z=X+(q%2)*2,n=fxRand((z>>2)*7+seed,q),e=(z&3)===0||(Y&1)===1&&(z&3)===3;if(bloom&&fxRand((z>>2)*3+seed,q+50)>.93)return(z&3)===1?'#ffffff':C.rose[2];return R[Math.max(0,Math.min(3,t+(n>.72?1:n<.24?-1:0)-(e?1:0)))]};
  const lion=n=>stamp('lion'+n,76,52,T=>{const G=48,x=40,L=(l,s)=>T.blob(l.map(([a,b,c,d,z,R])=>[x+a,G+b,c,d,R||C.hedge,z||0]),s,leafy(C.hedge,3)),V=(l,s)=>T.blob(l.map(([a,b,c,d,z])=>[x+a,G+b,c,d,LION,z||0]),s,leafy(LION,5,1)),lg=(a,b,w)=>{const o=[];for(let i=0;i<=6;i++)o.push([x+mix(a[0],b[0],i/6),G+mix(a[1],b[1],i/6),w*.5]);tube(T,o,C.hedge,1,(X,Y,t)=>leafy(C.hedge,8)(X,Y,t));T.blob([[x+b[0]-1.5,G+b[1],w*.62,w*.42,C.hedge]],1)};
    const face=(a,b,open)=>{V([[a,b,13,12.5]],1);for(let i=0;i<11;i++){const g=i*32.7;V([[a+Math.cos(rad(g))*12,b+Math.sin(rad(g))*11.4,3.4,3.4]],0)}for(const s of[-9,6])T.blob([[x+a+s,G+b-10,3.4,3.2,C.hedge]],1);T.blob([[x+a-3,G+b+1,9,8.2,['#1d6a3e','#2f8f46','#52b654','#8cd860']]],1);T.blob([[x+a-6,G+b+5,5.8,4,['#6ab83c','#a4dc5c','#dcf49a','#fbffd8']]],1);
      const X=Math.round(x+a),Y=Math.round(G+b);T.map(['kk...kk','wk...wk','kk...kk'],{k:C.ink,w:'#fffde0'},X-8,Y-3);T.map(['ppp','.p.'],{p:C.rose[1]},X-8,Y+2,1);if(open){T.map(['.kkkkkkk','kwrrrrwk','krrrrrrk','.kwrrwk.','..kkkk..'],{k:C.ink,w:'#ffffff',r:C.rose[1]},X-10,Y+5)}else T.map(['..k..','.k.k.','k...k'],{k:C.ink},X-9,Y+4)};
    if(n===0){pxPoly(T,[[x-17,G-35],[x+17,G-35],[x+17,G+1],[x-17,G+1]],(a,b)=>leafy(C.hedge,4)(a,b,b<G-32?3:a<x-9?2:a<x+8?1:0),1)}
    if(n===1){pxPoly(T,[[x-17,G-33],[x-9,G-37],[x+3,G-34],[x+6,G-20],[x+17,G-17],[x+17,G+1],[x-15,G+1],[x-12,G-12]],(a,b)=>leafy(C.hedge,4)(a,b,b<G-30||a>x+5&&b<G-14?3:a<x-9?2:a<x+8?1:0),1)}
    if(n===2){lg([12,-6],[22,-14],4);lg([22,-14],[21,-25],3.6);V([[21,-27,4,4.4]],1);L([[4,-12,12,12],[9,-7,9,8,2]],1);lg([-5,-14],[-3,-1],7);lg([-10,-14],[-11,-1],7.6);face(-8,-26,0)}
    if(n===3){lg([14,-12],[24,-22],4);V([[25,-24,4,4.4]],1);L([[8,-14,12,10,2],[-3,-9,13,8]],1);lg([12,-8],[14,-1],8);lg([-8,-8],[-20,-1],7);lg([-5,-6],[-13,-1],7);face(-14,-15,0)}
    if(n===4){lg([14,-22],[27,-30],4);V([[29,-31,4,4.4]],1);lg([12,-18],[27,-8],8);lg([-8,-20],[-24,-10],7);L([[10,-20,11,9,1],[-1,-22,12,9]],1);lg([9,-16],[22,-3],8.4);lg([-10,-22],[-29,-17],8);face(-13,-31,1)}});
  const LEAF=[['..d.','.gLd','gLl.','gg..'],['.gg.','gLLd','gLld','.dd.'],['....','gLLd','ggdd','....']],lf=(p,x,y,k,R=C.hedge)=>LEAF[((k%3)+3)%3].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(x+i-2,y+j-2,{d:R[0],g:R[1],l:R[2],L:R[3]}[c])}));
  // cuttings: they fly, turn, and come down slowly
  const leaves=(p,k,x,y,n,seed,o={})=>{const{sp=4,up=2.4,life=26,R=C.hedge,w=1}=o;if(k<0||k>life)return;for(let i=0;i<n;i++){const q=j=>fxRand(i+seed*41,j),a=q(1)*6.283,v=sp*(.35+q(2)*.8),m=Math.min(k,7),X=x+Math.cos(a)*v*m*w+Math.sin(k*.4+i)*2,Y=Math.min(GY+2+i%3,y+Math.sin(a)*v*m*.6-up*m*.8+Math.max(0,k-4)*(1.1+q(3)*1.5));if(k>life-6&&i%2)continue;lf(p,X,Y,Y>=GY+1?2:(k+i>>1),R)}};
  // what a snip leaves in the air: two bright curves that meet
  const snip=(p,k,x,y,a,L=17)=>{if(k<0||k>6)return;const c=Math.cos(a),s=Math.sin(a);for(const z of[-1,1])for(let t=-L;t<=L;t+=.5){const u=t/L,d=z*(1-u*u)*(k<1?7:k<2?3:1.2+k*.5),w=(k<2?1.8:1.3)*(1-Math.abs(u));if(k>3&&fxRand(Math.round(t),z+k)<(k-3)*.28)continue;for(let e=-w;e<=w;e+=.6){const D=d+e;p(x+t*c-D*s,y+t*s+D*c,Math.abs(e)<w*.6?'#ffffff':'#ff8ab0')}}if(k<2)for(const z of[-1,1])for(let q=0;q<5;q++)p(x+c*(L+2+q)*z,y+s*(L+2+q)*z,'#fff4b4')};
  const bush=(p,x,y,keep)=>{const g=stamp('bush',112,92,T=>{const l=[];for(let i=0;i<34;i++){const a=fxRand(i,60)*6.28,r=Math.sqrt(fxRand(i,61));l.push([56+Math.cos(a)*r*36,52+Math.sin(a)*r*31,12+fxRand(i,62)*5,10+fxRand(i,63)*4,C.hedge,fxRand(i,64)*8])}l.push([56,66,40,24,C.hedge,4]);T.blob(l,1,leafy(C.hedge,2,1));for(let i=0;i<26;i++){const a=-.1-i*.118-fxRand(i,65)*.2,R=[42,37],X=56+Math.cos(a)*R[0],Y=54+Math.sin(a)*R[1];T.shard(X-Math.cos(a)*5,Y-Math.sin(a)*5,8+fxRand(i,66)*8,4,a*57.3+(fxRand(i,67)-.5)*70,C.hedge,0)}for(let y=90;y<92;y++)T.g[y].fill(null)});show(p,g,Math.round(x-56),Math.round(y-90),keep)};
  const BIRD=[['......L..L.....','.....LlLLl.....','.www.lllll...L.','owkwglllgg..Ll.','.wwggllgggggl..','..ggggggggg....','...dggggd......'],['...............','.www...........','owkwggg.....LL.','.wwgLLLLgggLl..','..ggLllllgg....','...dgLlld......','.....dLd.......','......L........'],['...............','.www...........','owkwgg......LL.','.wwgLLLlggLLl..','..gglllllgg....','...dggggd......','....k.k........']],bird=(p,x,y,f)=>BIRD[f].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(x+i-6,y+j-4,{L:'#f6faa8',l:'#bce45c',g:'#6cc850',d:C.hedge[1],w:'#fbffd8',o:'#ff9a3c',k:C.ink}[c])}));
  // the door that he cuts, and what is behind it: a garden where everything is straight
  const DR=[157,12,193,93];
  BOSS_BACK.mantis=function(p,mv,k){if(mv!=='escape')return;if(k>=46&&k<61){const T=(k-46)/11,per=[[DR[0],DR[3]],[DR[0],DR[1]],[DR[2],DR[1]],[DR[2],DR[3]]],len=[81,36,81],tot=198;let d=cl(T)*tot;for(let i=0;i<3&&d>0;i++){const m=Math.min(d,len[i]);for(let q=0;q<m;q++){const u=q/len[i],X=mix(per[i][0],per[i+1][0],u),Y=mix(per[i][1],per[i+1][1],u);p(X,Y,'#ffffff');if(q%6<3)p(X+1,Y+1,C.rose[2])}d-=len[i]}}const o=k<58?0:k<62?(k-57)/4:k<80?1:Math.max(0,1-(k-79)/5);if(o<=0)return;const cx=(DR[0]+DR[2])/2,hw=(DR[2]-DR[0])/2*o;for(let y=DR[1];y<=DR[3];y++)for(let x=Math.ceil(cx-hw);x<=cx+hw;x++){const u=(x-cx)/o,v=y-DR[1];let c=v<14?'#8fd0f4':v<28?'#b4e2f8':v<40?'#ffe9d0':'#ffd6c4';
      if(Math.hypot(u-7,v-15)<5.4)c='#fff6c0';if(v>=40){const d=(v-40)/41,pw=2.5+d*12;c=Math.abs(u)<pw?((v*3/(1+d*4)|0)%2?'#f6e6d0':'#fff6e8'):(v|0)%4<2?'#7ccc58':'#6abc50';for(let i=0;i<3;i++){const s=5+i*5,b=44+i*13,a=pw*0+7+i*5.4;if(Math.abs(Math.abs(u)-a)<s/2&&v>b-s*1.5&&v<=b)c=u<0?(Math.abs(u)-a>s*.1?'#5ab84c':'#2e8a44'):(Math.abs(u)-a<-s*.1?'#5ab84c':'#2e8a44')}}
      p(x,y,Math.abs(x-cx)>hw-1.2||v<1?'#ffffff':c)}
    if(o>.6)for(let y=94;y<104;y++)for(let x=cx-hw-(y-94);x<=cx+hw+(y-94);x++)if((Math.round(x)+y)%2)p(x,y,'#fff0c0')};
  BOSS_FX.mantis=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=X0,HXA=x-37;
    if(mv==='arrive'){const bx=x-1;if(k<24){const u=Math.min(1,(k+1)/7),y=GY+3+92*Math.pow(1-u,2),j=k>=8?(k%3-1)*(k%4<2?1.5:0):0;bush(p,bx+j,y,(i,q)=>y-90+q<=GY+2)}
      for(const s of[-1,1])for(let i=0;i<3;i++)puff(p,k-i*2,bx+s*(14+i*13),GY,8,BC.snow,i+s+3);
      [[10,-14,-52,.5],[13,16,-40,-.7],[16,-6,-28,.2],[19,12,-62,-1],[22,0,-44,1.57]].forEach(([t,a,b,g],i)=>{snip(p,k-t,bx+a,GY+b,g,i===4?46:20);leaves(p,k-t,bx+a,GY+b,8,i+1,{sp:3.6})});
      if(k>=24&&k<40){const u=(k-24)/12,d=6+u*52,f=u*u*34;for(const s of[-1,1])bush(p,bx+s*d,GY+3+f,(i,q)=>(s<0?i<56:i>=56)&&GY+3+f-90+q<=GY+2&&!(u>.6&&fxRand(i>>1,q>>1)<(u-.6)*2.2))}
      leaves(p,k-24,bx,GY-44,34,9,{sp:6,up:3,life:30});for(const s of[-1,1]){puff(p,k-28,bx+s*30,GY,13,BC.snow,s+12);puff(p,k-31,bx+s*50,GY,9,BC.snow,s+15)}star(p,k-31,x-50,GY-56,10,C.steel);star(p,k-31,x-14,GY-74,10,C.steel);glint(p,k-35,x-1,GY-73,4)}
    if(mv==='idle'){const q=k%M.len,X=x-52,Y=GY-62;if(q>=4&&q<27){const u=(q-4)/23;const a=X+16+Math.sin(u*9)*13*(1-u)-16*u,b=-4+(Y+4)*u;const g=Math.sin(q*.42)*.9;for(let i=-7;i<=7;i++){const w=3.4*Math.cos(i/7*1.5);for(let j=-w;j<=w;j++)p(a+i*Math.cos(g)-j*Math.sin(g),b+i*Math.sin(g)+j*Math.cos(g),Math.abs(j)<.6?C.hedge[3]:C.hedge[j<0?2:1])}for(let i=7;i<10;i++)p(a+i*Math.cos(g),b+i*Math.sin(g),C.hedge[0])}
      if(q>=27&&q<40){for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++){const z=q<32?Math.abs(i)<6&&Math.abs(j)<4-(Math.abs(i)>3):q<38?Math.abs(i)+Math.abs(j)*1.2<6:0;if(z)p(X+i,Y+j,C.hedge[i+j<-2?3:i+j<3?2:1])}}
      for(const t of[27,32,38]){snip(p,q-t,X,Y,-1+t,9);leaves(p,q-t,X,Y,4,t,{sp:1.8,up:1,life:16})}
      if(q>=38&&q<53)bird(p,X-2,Y-3-(q%6<1?1:0),2);glint(p,q-44,x-3,GY-73,4);if(q>=53&&q<74){const u=q-53;bird(p,X-2-u*1.6+Math.sin(u*.5)*4,Y-3-u*2.6,u%4<2?0:1)}}
    if(mv==='snips'){// the dotted line goes from his shears to you, and right round you: cut here. And then the cut that eats it
      const LN=[[x-70,GY-41],[HX+27,GY-41],[HX+27,GY-60],[HX-21,GY-60],[HX-21,GY+5],[HX+27,GY+5],[HX+27,GY-41]],PT=[];for(let i=0;i<LN.length-1;i++){const[a,b]=LN[i],[c,d]=LN[i+1],n=Math.hypot(c-a,d-b);for(let q=0;q<n;q++)PT.push([a+(c-a)*q/n,b+(d-b)*q/n,Math.abs(d-b)>1])}
      if(k>=4&&k<46){const on=Math.floor(cl((k-4)/11)*PT.length),ct=k<21?0:Math.floor(cl((k-21)/9)*PT.length);for(let d=0;d<on;d++){const[X,Y,v]=PT[d];if(d<ct){if(k>36&&fxRand(d>>1,3)<(k-36)/9)continue;p(X,Y,'#ffffff');p(X+(v?1:0),Y+(v?0:1),'#ffffff');if(k>=30)p(X+(v?2:0),Y+(v?0:2),C.rose[2])}else if(d%8<5){p(X,Y,'#ffffff');p(X+1,Y+1,'#3a2c60');if(!v)p(X,Y+1,'#3a2c60')}}if(k<15&&on>1)glint(p,(k-4)%4+1,PT[on-1][0],PT[on-1][1],2)}
      if(k>=2&&k<7)glint(p,k-2,x-4,GY-72,5);
      for(let i=0;i<5;i++)puff(p,k-20-i*2,x+10-i*15,GY,8,BC.snow,i);
      [[21,-46,-46,.4],[24,-58,-26,-.6],[26,-70,-48,.8],[28,-80,-24,-.3]].forEach(([t,a,b,g],i)=>{snip(p,k-t,x-26+a*1.05,GY+b,g,19);bits(p,k-t,x-26+a*1.05,GY+b,7,[C.rose[1],C.rose[2],C.rose[3],'#ffffff'],{sp:2.6,seed:i,life:9})});
      snip(p,k-30,HX+6,GY-30,.75,38);snip(p,k-30,HX+6,GY-30,-.75,38);star(p,k-31,HX+6,GY-30,20,C.steel);bits(p,k-30,HX+6,GY-30,26,['#8a1c4c','#ff8ab0','#ffd2e0','#ffffff'],{sp:4.6,up:1.6,seed:9,life:14});
      for(const s of[-1,1])puff(p,k-45,x+s*26,GY,9,BC.snow,s+7);glint(p,k-50,x-3,GY-72,4)}
    if(mv==='lion'){const bx=x-61,put_=(n,X,Y,f)=>show(p,lion(n),Math.round(X-40),Math.round(Y-48),f);
      const y0=GY+1;if(k>=5&&k<31){const u=cl((k-5)/4),y=y0+40*(1-u)*(1-u),n=k<15?0:k<20?1:2;put_(n,bx+(k<11?0:k%2?.6:-.4),y,(i,j)=>y-48+j<=GY+2)}
      puff(p,k-5,bx-15,GY,8);puff(p,k-5,bx+15,GY,8,BC.snow,3);
      [[11,-6,-34,.1],[13,12,-26,1.2],[16,-10,-12,-1],[18,8,-34,.6],[21,14,-12,1.4],[23,-14,-30,-1.2],[26,-2,-38,.1]].forEach(([t,a,b,g],i)=>{snip(p,k-t,bx+a,GY+b,g,15);leaves(p,k-t,bx+a,GY+b,7,i+20,{sp:4})});
      if(k>=31&&k<36){const w=k<34?(k%2?2:-2):0;put_(3,bx+w+(k-31),y0);leaves(p,k-31,bx-8,GY-22,8,31,{sp:3})}
      if(k>=36&&k<42){const u=(k-36)/6,X=mix(bx+4,HX+16,u),Y=y0-4-Math.sin(u*2.7)*30;put_(4,X,Y);for(let i=0;i<5;i++)for(let q=0;q<14;q++)p(X+30+q+i*2,Y-34+i*7,q<5?'#ffffff':'#bce45c')}puff(p,k-36,bx+6,GY,10);
      star(p,k-42,HX+8,GY-26,24,LION);leaves(p,k-42,HX+10,GY-26,44,40,{sp:6,up:2.6,life:30});leaves(p,k-42,HX+10,GY-26,18,44,{sp:5,up:3,life:28,R:LION});for(let i=0;i<3;i++)puff(p,k-42,HX+30-i*18,GY,11,BC.snow,i+4);ring(p,k-42,HX+8,GY+2,10,52,BC.snow,.22,9)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<18){star(p,k,x-12,GY-50,14,BC.gold);bits(p,k,x-8,GY-50,16,[C.coat[1],C.rose[1],C.rose[2],'#ffffff'],{sp:3.6,seed:3});
      // the monocle, on its own
      const u=k;if(u<(mv==='stun'?24:15)){const X=x-2-u*1.7,Y=Math.min(GY,GY-78-u*4.6+u*u*.62);for(let a=0;a<360;a+=18)p(X+Math.cos(rad(a))*4*Math.max(.25,Math.abs(Math.cos(u*.7))),Y+Math.sin(rad(a))*4,C.gold[a>180?3:1]);p(X-1,Y-1,'#ffffff')}
      if(mv==='stun'&&k>6&&k<24)for(let i=0;i<4;i++){const a=k*.34+i*1.57;snip(p,1,x-10+Math.cos(a)*19,GY-88+Math.sin(a)*4,a,4)}}
    if(mv==='escape'){const piece=(t,X,Y,L,s)=>{const u=k-t;if(u<0||u>46)return;const y=Math.min(GY+2,Y+u*1.2+u*u*.13),a=y>=GY+2?.05*s:.5+Math.sin(u*.45)*.7;if(u>40&&u%2)return;for(let i=-L;i<=L;i++)for(let j=-3;j<=3;j++)p(X+i*Math.cos(a)-j*Math.sin(a)+Math.sin(u*.45)*3*(y<GY),y+i*Math.sin(a)+j*Math.cos(a)*(y>=GY?.6:1),j>1?C.rose[1]:C.coat[j<-1?3:i<0?2:1])};
      piece(2,x+42,GY-16,9,1);piece(19,x+34,GY-20,10,-1);piece(29,x+22,GY-20,7,1);piece(34,x+18,GY-22,6,-1);
      for(const[t,a,b,g]of[[18,30,-24,1.9],[28,22,-20,2.2],[34,16,-26,1.8]])snip(p,k-t,x+a,GY+b,g,9);
      // his own feeler, which was the only crooked thing here
      const w=k-14;if(w>=0&&w<12&&w%6<4){for(let j=0;j<5;j++)p(x+18,GY-90+j+1,'#ffffff'),p(x+19,GY-90+j+1,'#ffd052');p(x+18,GY-82,'#ffffff')}
      // round he goes with the shears
      const e=(k-46)/11*198;if(k>=46&&k<57)star(p,k%2,e<81?DR[0]:e<117?DR[0]+e-81:DR[2],e<81?DR[3]-e:e<117?DR[1]:DR[1]+e-117,6,C.steel);
      if(k>=84)glint(p,k-84,(DR[0]+DR[2])/2,52,7,C.steel)}
  };
  M.len=M.moves.idle.reduce((a,q)=>a+q[1],0);
}
