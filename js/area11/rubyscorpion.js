'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The ruby scorpion: the jeweller of the mine. Every stone on it, it cut and set itself, and it looks at the world through a jeweller's
// glass. It counts its rubies all day long. It always ends up with the right number, and it is relieved every time.
// arrive:  a ruby lies in the snow. How lucky! It rises. It is on the end of something. It looks left, it looks right, and up comes the rest.
// idle:    it counts: the stones light up along the tail, one, two, three... one stays dark. It brings the tail down, taps it, and all is well.
// ray:     it digs its feet in, stone after stone fills with light; the ray draws a line through the snow, right past you. Nothing. Then the line goes up.
// boulder: it digs like a dog, heaves out a rock as big as itself, throws it straight up, and bats it at you with its tail.
// hurt:    a stone comes loose, and it does not take its eyes off it.
// escape:  all the rubies fall out. It rakes them together, hugs them and sinks. One was left. A claw comes back for it.
{
  const C={iron:['#211b38','#3f3d66','#7078aa','#e2eafe'],dark:['#17112a','#2a2548','#464470','#7e88b8'],brass:['#7a3a14','#d08826','#ffd05c','#fff6c4'],ruby:['#6a0a30','#d01840','#ff5060','#ffc8c0'],hot:['#ff2c48','#ff7468','#ffd8b8','#ffffff'],off:['#38142c','#5c2038','#883848','#c08080'],
    rock:['#4a3a56','#75607c','#a890a4','#e0ccd0'],snow:['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],ink:'#150c20',eye:'#fff4c8',eye2:'#e8b868',mouth:'#5c0c2c'};
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},at2=(a,b)=>Math.atan2(b,a)*180/Math.PI;
  const tube=(T,P,ramp,sep,paint)=>{const o=new Map();for(let j=0;j<P.length-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=(y+90)*700+x,q=o.get(k);if(q&&q[3]<=d)continue;const l=-.5*ex-.7*ey+.5*Math.sqrt(1-d),n=l>.8?3:l>.36?2:l>-.16?1:0;o.set(k,[x,y,paint&&paint(x,y,n,(j+t)/(P.length-1),(ex*-dy+ey*dx)/Math.sqrt(l2))||ramp[n],d])}}
    T.part([...o.values()],sep)};
  const kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})());
  const show=(p,g,x,y,a=0)=>{const h=g.length,w=g[0].length,s=Math.sin(-rad(a)),c=Math.cos(-rad(a)),R=Math.ceil(Math.hypot(w,h)/2);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const q=g[Math.round(h/2+i*s+j*c)],v=q&&q[Math.round(w/2+i*c-j*s)];if(v)p(Math.round(x)+i,Math.round(y)+j,v)}};
  // a cut stone in a brass setting: eight faces round a flat top
  const gem=(T,x,y,r,l,set=1)=>{x=Math.round(x);y=Math.round(y);const o=[],q=l>.66?C.hot:l>.15?C.ruby:C.off,R=r+(set?1.2:0);for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=Math.max(Math.abs(i),Math.abs(j),(Math.abs(i)+Math.abs(j))*.74);if(d>R)continue;if(d>r){o.push([x+i,y+j,C.brass[i+j<0?3:1]]);continue}
      const e=d/r,s=Math.floor((Math.atan2(j,i)/Math.PI*4+8.5)%8);o.push([x+i,y+j,e<.5?q[i+j<0?2:1]:q[[0,0,1,1,2,3,2,1][s]]])}o.push([x-1,y-Math.ceil(r*.5),'#ffffff']);T.part(o,1)};
  const BOULDER=stamp('boulder',46,42,T=>{const N=11,pts=[];for(let i=0;i<N;i++){const a=i/N*TAU_;pts.push([23+Math.cos(a)*(17+fxRand(i,3)*3.5),21+Math.sin(a)*(15+fxRand(i,4)*3)])}const F=[];for(let i=0;i<13;i++)F.push([8+fxRand(i,7)*30,6+fxRand(i,8)*30]);
    pxPoly(T,pts,(x,y)=>{let a=1e9,b=1e9,m=0;F.forEach(([u,v],i)=>{const d=Math.hypot(x-u,y-v);if(d<a){b=a;a=d;m=i}else if(d<b)b=d});const[u,v]=F[m],l=-(u-23)*.05-(v-21)*.07+fxRand(m,9)*.9;let n=l>1.1?3:l>.35?2:l>-.6?1:0;if(b-a<1.1)n=Math.max(0,n-1);return C.rock[n]},1);
    for(const[x,y,r]of[[14,15,2],[30,27,2],[27,11,1.5]])gem(T,x,y,r,.4,0)});
  const LOOSE=stamp('loose',15,13,T=>gem(T,7,6,4,.4,0)),LOOSEHOT=stamp('looseh',15,13,T=>gem(T,7,6,4,1,0));
  const EYES={open:['...kkkkk...','.kkwwwwykk.','kwwwwwwwwyk','kwwwwwwwwyk','kwkkkwwwwyk','kwkkokwwwyk','kwkkkkwwwyk','.kwkkwwwyk.','.kkwwwwykk.','...kkkkk...'],
    calm:['...LLLLL...','.LLLLLLLLL.','LLLLLLLLLLL','kkkkkkkkkkk','kwkkkwwwwyk','kwkkokwwwyk','kwkkkkwwwyk','.kwkkwwwyk.','.kkwwwwykk.','...kkkkk...'],
    up:['...kkkkk...','.kkwkkkykk.','kwwkkokwwyk','kwwkkkkwwyk','kwwwkkwwwyk','kwwwwwwwwyk','kwwwwwwwwyk','.kwwwwwwyk.','.kkwwwwykk.','...kkkkk...'],
    right:['...kkkkk...','.kkwwwwykk.','kwwwwwwwwyk','kwwwwwwwwyk','kwwwwkkkwyk','kwwwkkokwyk','kwwwkkkkwyk','.kwwwkkwyk.','.kkwwwwykk.','...kkkkk...'],
    glare:['...........','kkk........','LLLkkk.....','kkkLLLkkk..','kwwkkkLLLkk','kwkkokkkkkk','kwkkkkwwwyk','.kwkkwwwyk.','.kkwwwwykk.','...kkkkk...'],
    wide:['..kkkkkkk..','.kwwwwwwyk.','kwwwwwwwwyk','kwwwwwwwwwk','kwwwkkwwwwk','kwwwkkwwwwk','kwwwwwwwwwk','kwwwwwwwwyk','.kwwwwwwyk.','..kkkkkkk..'],
    down:['...LLLLL...','.LLLLLLLLL.','kkkkkkkkkkk','kwwwwwwwwyk','kwwwwwwwwyk','kwkkkwwwwyk','kwkkokwwwyk','.kkkkkwwyk.','.kkkkwwykk.','...kkkkk...'],
    shut:['...LLLLL...','.LLLLLLLLL.','LLLLLLLLLLL','LLLLLLLLLLL','LLLLLLLLLLL','kLLLLLLLLLk','kkLLLLLLLkk','.kkkkkkkkk.','..k.k.k.k..','...........'],
    happy:['...........','...LLLLL...','.LLLLLLLLL.','LLLkkkkkLLL','LkkkLLLkkkL','kkLLLLLLLkk','kLLLLLLLLLk','.LLLLLLLLL.','...LLLLL...','...........'],
    hurt:['kk.........','.kkkk......','...kkkk....','.....kkkk..','.......kkkk','.....kkkk..','...kkkk....','.kkkk......','kk.........','...........']};
  const EK={L:C.iron[2],k:C.ink,w:C.eye,y:C.eye2,o:'#ffffff'};
  const MOUTHS={smug:['..........kk','k........kk.','kkk...kkkk..','.kwkkkkwk...','..kkkkkk....'],grit:['.kkkkkkkkk..','kwkwkwkwkwk.','kkkkkkkkkkk.','kwkwkwkwkwk.','.kkkkkkkkk..'],
    roar:['.kkkkkkkkk..','kwmmwmmwmmk.','kmmmmmmmmmk.','kmmrrrrmmmk.','.kmrrrrmmk..','..kkkkkkk...'],oh:['...kkkk.....','..kmmmmk....','..kmrrmk....','..kmmmmk....','...kkkk.....'],wave:['............','.kk..kk..kk.','k..kk..kk..k','............'],smile:['k.........k.','kkkkkkkkkkk.','.kwwkwwkwk..','.kmmrrmmk...','..kkkkkk....']};
  const MK={k:C.ink,w:'#ffffff',m:C.mouth,r:'#ff7484'};

  const LEN=[12,12.5,12.5,12,11.5,11],RAD=[9.4,9,8.4,7.8,7.2,6.6];
  // where everything is: the drawing and the light both ask here
  function geo(p){const r=rad(p.tilt),c=Math.cos(r),s=Math.sin(r),tr=(x,y)=>{const a=x-152,b=y-78;return[152+p.tx+a*c-b*s,78+p.ty+p.sink+a*s+b*c]};
    const J=[];let[x,y]=tr(180,61),a=p.ta+p.tilt;for(let i=0;i<6;i++){J.push([x,y,a]);x+=Math.cos(rad(a))*LEN[i];y+=Math.sin(rad(a))*LEN[i];a+=p.tc}
    let d=a+p.sa;if(p.aw>0){let e=at2(p.ax-x,96-y);while(e-d>180)e-=360;while(e-d<-180)e+=360;d=mix(d,e,p.aw)}const u=Math.cos(rad(d)),v=Math.sin(rad(d));J.push([x,y,d]);
    return{tr,J,tip:[x+u*25,y+v*25],bulb:[x+u*6,y+v*6],u,v,G:J.slice(0,6).map(([X,Y,A],i)=>[X+Math.cos(rad(A))*LEN[i]*.5,Y+Math.sin(rad(A))*LEN[i]*.5])}}
  const plate=(b0,b1)=>(x,y,n,t)=>t<b0||t>b1?C.brass[n]:null;
  function claw(T,x,y,a,o,k,l,far){const r=rad(a),c=Math.cos(r),s=Math.sin(r),R=far?C.dark:C.iron,q=(u,v,w)=>[x+(u*c+v*s)*k,y+(u*s-v*c)*k,w*k],h=(u,v,w)=>{const g=rad(o),U=u-3,V=v-4;return q(3+U*Math.cos(g)-V*Math.sin(g),4+U*Math.sin(g)+V*Math.cos(g),w)};
    // the finger that moves, the palm, the finger that does not
    tube(T,[h(2,4,5.6),h(11,10.6,5),h(20,9.4,3.6),h(28,3,1)],R,1,(X,Y,n,t,v)=>v<-.62&&t>.25&&t<.92&&Math.floor(t*17)%2?C.brass[2]:null);
    tube(T,[q(2,-3,6),q(12,-6.4,4.8),q(20,-5,3.4),q(27.5,.4,1)],R,1,(X,Y,n,t,v)=>v>.62&&t>.3&&t<.92&&Math.floor(t*17)%2?C.brass[2]:null);
    tube(T,[q(-9,0,4.6),q(-3,.4,9.4),q(4,.6,8.4)],R,1,(X,Y,n,t)=>t<.14?C.brass[n]:null);const g=q(-1,1);gem(T,g[0],g[1],far?2.6:3.6,l)}
  function draw(p){
    const{lit,has,eyes,mouth,f,nx,ny,na,no,fx,fy,fa,fo,sink,bo,lone,gone,brow,near,loupe}=p,S=bossSheet();if(gone)return S.done();
    if(lone){const y=94-lone[1];claw(S,lone[0],y,lone[2],lone[3],1,.4,0);tube(S,[[lone[0]-Math.cos(rad(lone[2]))*9,y-Math.sin(rad(lone[2]))*9,4],[lone[0]+6,y+20,5],[lone[0]+8,112,5]],C.iron,1);return clipGround(S).done()}
    const K=geo(p),{tr,J}=K,D=S,kneeAt=(a,b,up)=>[(a[0]+b[0])/2+(b[0]-a[0])*.22,Math.min(a[1],b[1])-up];
    const leg=(hx,hy,fx0,far,i)=>{const h=tr(hx,hy),e=[fx0+(f[i]||0),94-(p.fl[i]||0)-(far?1:0)+sink],k=kneeAt(h,e,far?5:3),R=far?C.dark:C.iron;tube(D,[[h[0],h[1],far?3.4:4.4],[k[0],k[1],far?3:3.8]],R,1);tube(D,[[k[0],k[1],far?2.6:3.4],[mix(k[0],e[0],.6)+(e[0]-h[0])*.08,mix(k[1],e[1],.6),far?2:2.6],[e[0],e[1],1]],R,1);D.blob([[k[0],k[1],far?2.4:3.2,far?2.2:3,far?[C.brass[0],C.brass[0],C.brass[1],C.brass[2]]:C.brass]],1)};
    leg(136,70,118,1,1);leg(150,70,146,1,3);leg(166,69,178,1,0);
    // far arm
    {const s=tr(122,68),h=tr(fx,fy),b=[h[0]-Math.cos(rad(fa))*8,h[1]-Math.sin(rad(fa))*8],e=[(s[0]+b[0])/2+4,(s[1]+b[1])/2+6];tube(D,[[...s,4],[...e,4.2],[...b,3.2]],C.dark,1);claw(D,h[0],h[1],fa,fo,.82,lit[7],1)}
    // the tail, root to sting, and a stone in every joint
    const seg=i=>{const[x,y,a]=J[i],n=J[i+1],r=RAD[i],o=[-Math.sin(rad(a)),Math.cos(rad(a))],m=[(x+n[0])/2+o[0]*1.2,(y+n[1])/2+o[1]*1.2];if(i>0)D.shard(m[0]+o[0]*r*.55,m[1]+o[1]*r*.55,8,6,at2(o[0],o[1])-12,C.brass,1);
      tube(D,[[x,y,r*.68],[m[0],m[1],r],[n[0],n[1],r*.72]],C.iron,1,plate(.07,.93));if(has[i])gem(D,m[0],m[1],r*.46,lit[i]);else D.blob([[m[0],m[1],r*.42,r*.4,[C.ink,C.ink,C.dark[0],C.dark[1]]]],1)};
    // body: overlapping bands, the last one first
    const bands=[[180,64,9,10],[172,64,11,12.5],[162,64.4,12,14],[151,65,13,15]];
    const band=([x,y,rx,ry],i)=>{const q=tr(x,y);D.blob([[q[0],q[1],rx,ry,C.iron]],1,(X,Y,t,nx,ny)=>nx<-.62-.1*ny?C.brass[t]:ny>.42?C.dark[Math.max(0,t)]:Math.abs(ny+.05-nx*.1)<.06?C.iron[Math.max(0,t-1)]:null);const g=tr(x+1,y-ry*.44);gem(D,g[0],g[1],i<1?1.6:2.3,lit[7])};
    band(bands[0],0);for(let i=0;i<6;i++)seg(i);
    {const[x,y]=J[6],{u,v}=K,l=lit[6],q=l>.66?C.hot:l>.15?C.ruby:C.off;tube(D,[[x,y,4.6],[x+u*5,y+v*5,7.6],[x+u*10,y+v*10,5.4]],C.iron,1,plate(.1,.82));
      // the sting is one long ruby, cut to a point
      const o=[];for(let t=0;t<=17;t+=.5){const w=t<5?3+t*.34:4.7*(1-(t-5)/12.4)+.3,cu=-Math.sin(t/17*1.5)*1.6;for(let d=-w;d<=w;d+=.5)o.push([x+u*(9+t)-v*(d+cu),y+v*(9+t)+u*(d+cu),q[d<-w*.4?(t>6&&t<9?3:2):d<w*.15?3:d<w*.6?1:0]])}D.part(o,1)}
    band(bands[1],1);band(bands[2],2);band(bands[3],3);
    leg(170,72,192,0,2);leg(156,74,164,0,4);
    // the head shield
    {const h=tr(131,66),h2=tr(116,69);D.blob([[h[0],h[1],20,14,C.iron,1],[h2[0],h2[1],14,10,C.iron,1]],1,(X,Y,t,nx,ny)=>ny>.55?C.dark[t]:nx>.8?C.brass[t]:null);
      for(const[a,b]of[[148,68],[143,75]]){const q=tr(a,b);D.blob([[q[0],q[1],1.6,1.5,C.brass]],1)}
      const g=tr(141,60);gem(D,g[0],g[1],3.4,lit[7]);
      // two little pincers for a moustache
      const ex=tr(110,69);
      const M=MOUTHS[mouth];D.map(M,MK,Math.round(ex[0])-3,Math.round(ex[1])-1,0);for(const[a,b,w]of[[-5,3,-14],[7,4,-6]])tube(D,[[ex[0]+a,ex[1]+b-1,2.4],[ex[0]+a-4,ex[1]+b+4,2],[ex[0]+a-3,ex[1]+b+8+(p.jaw||0),.8]],C.brass,1);
      const E1=tr(126,56),E2=tr(111.5,58),E=EYES[eyes];
      const eye=(q,m,far)=>{const x=Math.round(q[0]),y=Math.round(q[1]);D.blob([[x,y,7.4,7,C.iron,2]],1);D.map(m,EK,x-5,y-5)};eye(E2,eyes==='hurt'?E.map(r=>[...r].reverse().join('')):E,1);eye(E1,E,0);
      if(brow){for(const[q,s]of[[E1,1],[E2,-1]])D.limb([q[0]-7,q[1]-5+brow*(s>0?1.4:.6)],[q[0]+7,q[1]-8-brow*(s>0?.6:-.2)],3.4,3,C.iron,1)}
      // the jeweller's glass
      if(loupe){const o=[],x=Math.round(E1[0]),y=Math.round(E1[1]);for(let a=0;a<360;a+=5)for(const r of[7.4,8.3])o.push([x+Math.cos(rad(a))*r,y+Math.sin(rad(a))*r,C.brass[a>170&&a<300?3:a<100?1:2]]);D.part(o,1)}}
    leg(142,75,132,0,5);
    // the rock it dug up, and then the big claw in front of everything
    if(bo){const o=[],w=46,h=42;const put=(X,Y,c)=>o.push([X,Y,c]);show(put,BOULDER,bo[0],bo[1],bo[2]);D.part(o,1)}
    {const s=tr(128,75),h=tr(nx,ny),b=[h[0]-Math.cos(rad(na))*9,h[1]-Math.sin(rad(na))*9],e=[(s[0]+b[0])/2+5,(s[1]+b[1])/2+7];tube(D,[[...s,5],[...e,5.4],[...b,4]],C.iron,1,(X,Y,n,t)=>Math.abs(t-.5)<.07?C.brass[n]:null);claw(D,h[0],h[1],na,no,1,lit[7],0)}
        return clipGround(S).done()}
  const ONES=[1,1,1,1,1,1],L0=[.4,.4,.4,.4,.4,.4,.4,.4],ALL=[1,1,1,1,1,1,1,1],upto=(n,v=1,b=.4)=>[0,1,2,3,4,5,6,7].map(i=>i<n?v:b);
  const B0={tx:0,ty:0,tilt:0,ta:-48,tc:-29,sa:-14,aw:0,ax:60,lit:L0,has:ONES,eyes:'calm',mouth:'smug',brow:0,loupe:1,jaw:0,f:[0,0,0,0,0,0],fl:[0,0,0,0,0,0],nx:112,ny:82,na:177,no:14,fx:98,fy:48,fa:214,fo:22,sink:0,bo:0,lone:0,gone:0,dx:0,y:0,size:1.05};
  const UPC={nx:98,ny:71,na:203,no:36,fx:112,fy:36,fa:250,fo:34},HIT={tx:6,ty:0,tilt:8,ta:-62,tc:-36,sa:-10,eyes:'hurt',mouth:'oh',nx:112,ny:66,na:226,no:40,fx:112,fy:42,fa:246,fo:40,fl:[0,3,0,6,0,7],jaw:3,lit:[.4,0,.4,0,.4,0,.4,0]};
  const POLE={ta:-90,tc:0,sa:0,size:.4};
  const BURST=31,FIRE=26,OFF=35,BOOM=41,BAT=43,LANDS_=47;
  const DIG=k=>{const s=k%6<3;return{eyes:'glare',brow:1,mouth:'grit',ty:3,tilt:-5,tx:-3+(s?1:-1),nx:s?104:116,ny:s?90:80,na:s?128:150,no:s?4:26,fx:s?116:102,fy:s?76:86,fa:s?160:130,fo:s?26:4,ta:-52,tc:-26+(s?2:-2),lit:upto(0)}};
  MONSTERS.rubyscorpion=boss4(draw,B0,{
    arrive:[[k=>({...POLE,sink:k>8&&k%2?119:122}),12],[{...POLE,sink:98},2,1],[{...POLE,sink:98,sa:-40},3,2],[{...POLE,sink:72,sa:-88,lit:upto(7)},4,3,'back'],[{...POLE,sink:72,sa:-80,lit:upto(7)},2],[{...POLE,sink:72,sa:82,lit:upto(7)},3,2],[{...POLE,sink:75,sa:-90,lit:upto(7)},2,1],[{...POLE,sink:100,sa:0,lit:upto(7)},3,2,'in'],
      [{ty:-11,sink:0,...UPC,tilt:4,ta:-40,tc:-35,sa:-6,lit:ALL,eyes:'wide',mouth:'roar',f:[4,-5,6,0,2,-6],fl:[8,8,10,8,10,8]},4,2],[{ty:5,nx:104,ny:84,na:172,no:2,fx:100,fy:66,fa:186,fo:4,eyes:'shut',mouth:'grit',lit:ALL},3,1,'in'],[k=>({...UPC,ty:-2,tilt:3+wob(k,.7),eyes:'glare',brow:1,mouth:'roar',jaw:2,lit:k%4<2?ALL:upto(8,.4),no:36+wob(k,6),fo:36-wob(k,6),ta:-44,tc:-30}),12,3,'back'],[{},6,5]],
    idle:[[(k,u)=>{const b=Math.sin(u*TAU_*3),n=k<8?0:Math.floor((k-8)/4),dark=k>=8&&k<56,down=ss((k-34)/8)*(1-ss((k-62)/9)),tap=k===47||k===48||k===52||k===53,ok=k>=53;
      return{ty:b*.8-down*1,ta:-48+b*1.2-down*26,tc:-29-down*7,sa:-14+down*-6,lit:k<8||k>76?L0:[0,1,2,3,4,5,6,7].map(i=>i===7?.4:i===4?(ok?1:0):n>i?(k>64&&k-64>i*1.5?.4:1):dark?.1:.4),eyes:k<8?(k===4||k===5?'shut':'calm'):k<34?(k<26?'right':'up'):k<44?'up':k<54?(tap?'shut':'up'):k<70?'happy':'calm',mouth:k>=26&&k<53?'wave':k>=53&&k<72?'smile':'smug',
        nx:112-(tap?1:0),ny:82+b*.6,na:177,no:14+(k%26<3?14:0),fx:mix(98,112,down),fy:mix(48,34,down)-b-(tap?4:0),fa:mix(214,292,down),fo:mix(22,2,down)+(k%20<3&&!down?-14:0),tilt:down*2}},80,2]],
    ray:[[{ty:5,tilt:-3,tx:3,nx:103,ny:86,na:164,no:0,fx:97,fy:72,fa:172,fo:0,ta:-34,tc:-31,eyes:'glare',brow:1,mouth:'grit',f:[4,-6,3,-2,2,-5],lit:upto(0,1,.1)},6,5],[k=>({ty:5+(k>10?k%2:0),tilt:-3,tx:3+k*.12,nx:103,ny:86,na:164,no:0,fx:97,fy:72,fa:172,fo:0,ta:-34+k*.5,tc:-31-k*.12,eyes:k<12?'glare':'wide',brow:k<12?1:0,mouth:'grit',f:[4,-6,3,-2,2,-5],lit:upto(Math.floor(k/2.1)+1,1,.1)}),FIRE-9,2],
      [{ty:7,tilt:-5,tx:6,nx:103,ny:86,na:164,fx:97,fy:72,fa:172,ta:-24,tc:-35,eyes:'shut',mouth:'grit',f:[4,-6,3,-2,2,-5],lit:ALL},3,2],
      [(k,u)=>({ty:2,tilt:-6,tx:-5+wob(k,.6),nx:101,ny:86,na:160,fx:96,fy:70,fa:168,fo:0,ta:-84,tc:-17,aw:1,ax:mix(96,4,u),eyes:'glare',brow:1,mouth:'roar',jaw:2,f:[0,-6,0,-2,0,-5],lit:ALL}),OFF-FIRE,1],[k=>({tilt:-2,ta:-60,tc:-27,lit:upto(0,1,.1),eyes:k<3?'open':'shut',mouth:'smug',nx:103,ny:84,na:168,no:4}),BOOM-OFF,3],
      [k=>({eyes:k<4?'wide':'happy',mouth:'smile',...(k<13?UPC:{}),ty:k%6<3?-2:0,no:k%6<3?40:12,fo:k%6<3?12:40,lit:k<6?upto(0,1,.1):upto(Math.floor((k-6)/1.6),.4,.1)}),18,3],[{},6,5]],
    boulder:[[{...UPC,ty:-2,tilt:5,eyes:'glare',brow:1,mouth:'smug'},5,4],[k=>DIG(k),15,1],[k=>({ty:5+(k%2)*.6,tilt:-8,tx:-3,nx:104,ny:92,na:140,no:18,fx:98,fy:88,fa:130,fo:18,eyes:'shut',brow:2,mouth:'grit',ta:-60,tc:-22,sa:-20,f:[0,0,0,0,0,0]}),5,2],
      [(k,u)=>({ty:-1,tilt:8*u,tx:2,nx:mix(104,121,u),ny:mix(84,35,u),na:200+80*u,no:46,fx:mix(98,104,u),fy:mix(80,28,u),fa:200+82*u,fo:46,eyes:'wide',mouth:'grit',ta:-62,tc:-38,sa:-10,bo:[mix(100,112,u),mix(96,21,u),-30*u]}),4,1],[k=>({ty:1+(k%2),tilt:8+wob(k>>1,2),tx:2+wob(k>>1,2),nx:121,ny:36,na:280,no:46,fx:104,fy:29,fa:282,fo:46,eyes:'wide',mouth:'wave',f:[0,0,wob(k>>1,1),0,0,0],ta:-60,tc:-39,sa:-10,bo:[112+wob(k>>1,2),22+(k%2),-30+wob(k>>1,3)]}),7,1],
      [{ty:6,tilt:2,nx:108,ny:58,na:250,no:30,fx:102,fy:46,fa:250,fo:30,eyes:'up',mouth:'smug',ta:-52,tc:-42,bo:[112,27,-30]},2,1],[k=>({ty:-3,tilt:4,nx:108,ny:52,na:266,no:44,fx:104,fy:38,fa:264,fo:44,eyes:'up',mouth:'smile',ta:-46,tc:-46}),BAT-39,1],[k=>({ty:1,tilt:-8,tx:-6,nx:108,ny:78,na:190,no:10,fx:112,fy:60,fa:200,fo:10,eyes:'glare',brow:1,mouth:'roar',ta:-84-k*.4,tc:-17.5,sa:-4}),9,1],
      [k=>({ty:k%6<3?-1.5:.5,eyes:'happy',mouth:'smile',ta:-50,tc:-27+(k%6<3?2:-2),no:k%6<3?34:4,fo:k%6<3?4:34}),12,4],[{},5,4]],
    hurt:[[HIT,6,1],[{tilt:-3,eyes:'up',mouth:'wave',nx:116,ny:44,na:262,no:30,has:[1,1,1,0,1,1]},4,2],[{eyes:'happy',mouth:'smile',nx:108,ny:74,na:200},2,1],[{},4,3]],
    escape:[[HIT,5,1],[k=>({ta:-48+wob(k,2),has:[k<3,k<5,k<7,k<9,k<11,k<13].map(Number),lit:upto(0,1,.4),eyes:k<4?'right':'up',mouth:'oh',nx:106,ny:70,na:210,no:30,fx:104,fy:44,fa:236,fo:30}),14,2],[{has:[0,0,0,0,0,0],ty:-3,...UPC,eyes:'wide',mouth:'roar',jaw:3,ta:-46,tc:-32},5,1],
      [k=>{const s=k%6<3;return{has:[0,0,0,0,0,0],eyes:'down',mouth:'wave',ty:3,tilt:-6,nx:s?98:114,ny:88,na:s?170:150,no:s?30:4,fx:s?112:98,fy:s?82:84,fa:s?150:170,fo:s?4:30,ta:-40,tc:-34+(s?2:-2)}},15,2],[k=>({has:[0,0,0,0,0,0],eyes:'happy',mouth:'smile',ty:0,tilt:3+(k%4<2?1:-1),nx:113,ny:72,na:214,no:22,fx:104,fy:64,fa:200,fo:22,ta:-36,tc:-38}),9,3],
      [(k,u)=>({has:[0,0,0,0,0,0],eyes:u<.5?'happy':'shut',mouth:'smile',tx:wob(k,1.4),nx:113,ny:72,na:214,no:22,fx:104,fy:64,fa:200,fo:22,ta:-36-50*u,tc:-38+34*u,sink:100*u*u+18*u,size:1.05-u}),13],[{gone:1,size:.01},7],[(k,u)=>({lone:[112,24*ss(u*1.5)-6,250-10*u,36],size:.25}),5],[k=>({lone:[112+[0,-3,-3,4,4,0,-6,-6][k],18,[250,205,205,290,290,240,196,196][k],36],size:.25}),8],[{lone:[110,14,186,36],size:.25},3],[{lone:[110,14,186,-6],size:.25},4],[(k,u)=>({lone:[112,14-44*u*u,186+50*u,-6],size:.2}),6],[{gone:1,size:.01},3]]
  },{hits:{ray:BOOM,boulder:LANDS_},shake:{arrive:BURST+4,ray:BOOM,boulder:LANDS_},gone:98});
  const M=MONSTERS.rubyscorpion,Q=M.moves;M.base=B0;
  // ---- red light, and what it does to snow
  const at=(mv,k)=>Q[mv][mv==='idle'?((Math.floor(k)%80)+80)%80:Math.max(0,Math.min(Q[mv].length-1,Math.floor(k)))][0],RED=['#a01038','#ff3048','#ff8a78','#ffffff'],D4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dz=(x,y)=>(D4[(Math.round(y)&3)*4+(Math.round(x)&3)]+.5)/16;
  const halo=(p,x,y,r,k)=>{for(let i=0;i<8;i++){const a=i*.785+k*.13,l=r+(i%2?0:2)+(k%3);for(let d=r-2;d<l;d++)p(x+Math.cos(a)*d,y+Math.sin(a)*d,RED[d<r?2:1])}};
  const seed=[[100,1],[176,2],[88,3],[164,4],[112,5],[186,6]]; // where the loose stones come to lie
  BOSS_BACK.rubyscorpion=function(p,mv,k){if(mv!=='ray'||k<5||k>BOOM+14)return;const u=k<FIRE?(k-5)/(FIRE-5)*.7:k<BOOM+4?.7:.7*(1-(k-BOOM-4)/10);for(let y=0;y<GY-1;y++)for(let x=0;x<200;x++)if(dz(x,y)<u*(1.15-Math.hypot(x-150,y-40)/260))p(x,y,y<40?'#180a22':y<70?'#220c2a':'#300f30')};
  BOSS_FX.rubyscorpion=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=at(mv,k),SN=BC.snow;
    if(mv==='idle'){const q=k%80,g=geo(P);if(q>=8&&q<36&&(q-8)%4<2){const i=Math.floor((q-8)/4);if(i<6&&i!==4)glint(p,(q-8)%4+1,g.G[i][0]-1,g.G[i][1]-1,3,RED)}if(q>=47&&q<51)glint(p,q-46,g.G[4][0],g.G[4][1],2,BC.gold);star(p,q-53,g.G[4][0],g.G[4][1],8,RED)}
    if(mv==='arrive'){const g0=geo(P);if(k<12){glint(p,(k-1)%7,180,GY-5,4,RED)}for(let i=0;i<2;i++)puff(p,k-12-i*5,180,GY,8,SN,i);
      for(let i=0;i<5;i++)puff(p,k-24-i,120+i*16,GY,7,SN,i+3);if(k>=25&&k<BURST)for(let x=104;x<192;x++){const h=(3+Math.sin(x*.5+k)*2)*(k-24)/6;for(let j=0;j<h;j++)p(x,GY+2-j,SN[j>h-1.5?3:2])}
      for(let i=0;i<6;i++)puff(p,k-BURST-(i%2),104+i*17,GY,14,SN,i);bits(p,k-BURST,148,GY-4,50,SN,{sp:6,up:4.4,g:.5,seed:3,life:18});ring(p,k-BURST-4,150,GY+2,30,100,SN,.2,10);for(const s of[-1,1])puff(p,k-BURST-4,150+s*48,GY,11,SN,s+9);star(p,k-BURST-8,g0.tip[0],g0.tip[1],10,RED)}
    if(mv==='ray'){const g=geo(P);if(k>5&&k<FIRE){const n=Math.min(6,Math.floor((k-6)/2.1));if(n>=0){const q=n<6?g.G[n]:g.bulb;halo(p,q[0],q[1],8,k);for(let i=0;i<=n&&i<6;i++)if((k+i)%3===0)glint(p,2,g.G[i][0],g.G[i][1],2,RED)}
        if(k>16)for(let i=0;i<16;i++){const v=(k*.12+i*.0625)%1,a=i*2.4,r=34*(1-v);p(g.tip[0]+Math.cos(a)*r,g.tip[1]+Math.sin(a)*r,RED[v>.6?3:v>.3?2:1])}for(let i=0;i<4;i++)puff(p,k-14-i*3,112+i*22,GY,5,SN,i)}
      star(p,k-FIRE,g.tip[0],g.tip[1],18,RED);
      // the ray
      if(k>=FIRE&&k<OFF){const[x0,y0]=g.tip,x1=P.ax,y1=GY+4,n=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/n,uy=(y1-y0)/n,w=k===FIRE||k===OFF-1?2:4+(k%2);for(let d=0;d<n;d+=.6)for(let e=-w;e<=w;e+=.6){const q=Math.abs(e)/w+Math.sin(d*.5-k*3)*.09;p(x0+ux*d-uy*e,y0+uy*d+ux*e,q<.36?'#ffffff':q<.62?'#ffc0b0':q<.85?'#ff3048':'#a01038')}
        for(let i=0;i<9;i++){const d=((k*.21+i*.11)%1)*n,s=i%2?1:-1,r=w+2+i%3;p(x0+ux*d-uy*r*s,y0+uy*d+ux*r*s,RED[2]);p(x0+ux*(d+2)-uy*r*s,y0+uy*(d+2)+ux*r*s,RED[1])}star(p,k%2,x1,y1-2,11,RED);bits(p,k%4+1,x1,y1-3,9,RED,{sp:3.6,up:2.4,seed:k,life:7});puff(p,(k%3)+2,x1+5,GY,8,SN,k)}
      // the line it drew: hot, then hotter
      if(k>=FIRE&&k<BOOM+12){const x1=k<OFF?P.ax:3,hot=k<BOOM?(k%2?1:.7):Math.max(0,1-(k-BOOM)/12);for(let x=Math.round(x1);x<97;x++){const y=GY+4+Math.sin(x*.4)*1.2;if(fxRand(x,4)>hot+.15)continue;p(x,y,k>OFF&&k<BOOM&&(x+k)%5<2?'#ffffff':RED[2]);p(x,y+1,RED[1]);p(x,y-1,RED[1]);if((x*7+k*3)%11===0&&k<BOOM)p(x,y-3-(k%4),RED[2]);if(x%2)p(x,y+2,RED[0])}}
      // and up it goes
      if(k>=BOOM-3&&k<BOOM+13)for(let x=1;x<98;x++){const q=k-(BOOM-3+(98-x)/98*4);if(q<0||q>10)continue;const h=(52+Math.sin(x*.33)*13+Math.sin(x*.9)*8-Math.abs(x-46)*.25)*(q<2?.5+q*.25:q<5?1:1-(q-5)/7)*Math.min(1,.25+(98-x)/12);for(let j=0;j<h;j++){const u=j/h,tw=Math.sin(x*.55+j*.13-k*.9);if(q>4&&fxRand(x*3+(j>>1),k)<(q-4)/6)continue;if(u>.55&&tw<-.2+u*.5)continue;p(x,GY+4-j,u<.3&&q<5?(tw>0?'#ffffff':'#ffd8c0'):u<.55?(tw>.2?RED[2]:RED[1]):tw>.75?RED[1]:RED[0])}}
      star(p,k-BOOM,HX+4,GY-26,24,RED);ring(p,k-BOOM,HX+6,GY+3,14,70,RED,.2,9);bits(p,k-BOOM,HX+6,GY-20,34,RED,{sp:5,up:3.6,seed:7,life:17});for(let i=0;i<4;i++)puff(p,k-BOOM-1-i,8+i*24,GY,10,SN,i)
      if(k>=OFF&&k<OFF+14)for(let i=0;i<5;i++){const u=(k-OFF-i*1.4);if(u>0&&u<9)for(let j=-2;j<=2;j++)for(let a=-2;a<=2;a++)if(a*a+j*j<5&&dz(a+i,j+k)>u/10)p(g.tip[0]+a+Math.sin(u+i)*2,g.tip[1]-u*2.4+j,u<4?'#e8d8ec':'#a890b8')}}
    if(mv==='boulder'){if(k>4&&k<20)for(let i=0;i<3;i++){const t=5+i*3+Math.floor((k-5-i*3)/9)*9;if(t>=5)bits(p,k-t,104,GY,13,[...SN.slice(0,3),C.rock[2]],{sp:3,up:4.4,g:.42,seed:t,dir:3.6,life:13})}puff(p,k-8,104,GY,9);puff(p,k-14,108,GY,10,SN,3);
      if(k>=20&&k<25)for(let i=0;i<9;i++)p(88+i*5,GY-4-((k*3+i*5)%9),i%2?'#ffffff':C.rock[2]);puff(p,k-25,102,GY,14,SN,5);bits(p,k-25,102,GY-4,26,[C.rock[0],C.rock[1],SN[2],SN[3]],{sp:4.4,up:3.4,seed:5,life:15});
      for(const t of[27,30,33])for(let i=0;i<4;i++){const q=k-t;if(q>=0&&q<8)p(100+i*8,34+q*q*.9,C.rock[1+i%3])}
      // straight up, down again, and the tail is waiting
      if(k>=38&&k<BAT){const u=(k-37.4)/(BAT-37.4),y=22-Math.sin(u*3.14)*34+u*2;show(p,BOULDER,mix(112,118,u),y,-30+u*160)}
      star(p,k-BAT,115,22,24,BC.gold);ring(p,k-BAT,115,22,8,34,BC.gold,.9,6);
      if(k>=BAT&&k<LANDS_){const u=(k-BAT+.8)/(LANDS_-BAT);const x=mix(112,HX+6,u),y=mix(24,GY-24,u);for(let i=0;i<7;i++)for(let q=8;q<34-i%3*6;q++)p(x+q*.86+(i-3)*3,y-q*.62+(i-3)*4,q<18?'#ffffff':'#ffb0a0');show(p,BOULDER,x,y,k*70)}
      const h=k-LANDS_;star(p,h,HX+6,GY-24,26,RED);ring(p,h,HX+6,GY+2,14,66,SN,.24,9);for(const s of[-1,1])puff(p,h,HX+6+s*22,GY,12,SN,s+4);bits(p,h,HX+6,GY-20,40,C.rock,{sp:5.6,up:3.6,seed:6,life:18});
      if(h>=0&&h<22)for(let i=0;i<9;i++){const vx=((i*5%9)-4)*.95+fxRand(i,1)*.6,vy=-2.6-[3,.4,4.6,1.8,5.2,1,3.8,2.4,.2][i%9],x=HX+6+vx*h,y=Math.min(GY+3,GY-22+vy*h+.72*h*h);if(h>15&&h%2)continue;if(i%3===0)show(p,LOOSE,x,y-3,h*40+i*50);else{const r=3+i%3;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(Math.abs(a)+Math.abs(b)<r*1.3)p(x+a,y+b-2,C.rock[a+b<-1?3:a+b<2?2:1])}}}
    if(mv==='hurt'||mv==='stun'){star(p,k,128,GY-42,15,RED);bits(p,k,130,GY-40,22,[...RED.slice(0,3),'#ffffff'],{sp:3.8,up:2,seed:3});if(mv==='hurt'&&k>=5&&k<11){const u=(k-5)/6;show(p,LOOSEHOT,mix(168,116,u),mix(20,32,u)-Math.sin(u*3.14)*13,k*50)}
      if(mv==='stun'&&k>5&&k<24)for(let i=0;i<4;i++){const a=k*.33+i*1.571;show(p,LOOSE,122+Math.cos(a)*22,GY-52+Math.sin(a)*5,0)}}
    if(mv==='escape'){star(p,k,128,GY-42,15,RED);bits(p,k,130,GY-40,22,RED,{sp:3.8,up:2,seed:3});
      const g=geo(at(mv,6));seed.forEach(([x1],i)=>{const t=8+i*2,q=k-t,u=q/7,[x0,y0]=g.G[i];if(q<0)return;let x,y;if(u<1){x=mix(x0,x1,u);y=mix(y0,GY-1,u*u)-Math.sin(u*3.14)*9}else if(k<26){x=x1;y=GY-1-Math.max(0,Math.sin((u-1)*4))*4*Math.max(0,2-u)}
        else if(k<41){if(i===2){x=x1;y=GY-1}else{const v=cl((k-26-i*1.5)/8);x=mix(x1,104+i*3,v);y=GY-1-Math.sin(v*3.14)*3}}else if(i===2){if(k>=82)return;x=x1+(k<76?0:0);y=GY-1}else if(k<62){const s=k<50?0:Math.pow((k-50)/13,2)*100+(k-50)/13*18;x=[103,109,0,99,113,107][i];y=[67,62,0,71,70,74][i]+s-(k%4<2?1:0);if(y>GY)return}else return;
        show(p,k%9<2?LOOSEHOT:LOOSE,x,y,u<1?q*40:0);if(Math.abs(q-7)<1)puff(p,1,x,GY,4,SN,i)});
      if(k>=26&&k<41)for(let i=0;i<3;i++)puff(p,(k-26+i*3)%9,96+i*8,GY,6,SN,i+k);for(let i=0;i<7;i++)puff(p,k-49-i*2,104+(i*37%80),GY,11,SN,i);bits(p,k-50,150,GY,40,SN,{sp:4.5,up:3,seed:8,life:16});puff(p,k-63,150,GY,15,SN,4);
      if(k>66&&k<72)glint(p,k-66,88,GY-5,4,RED);puff(p,k-69,114,GY,7,SN,2);star(p,k-84,90,GY-7,8,BC.gold);puff(p,k-90,112,GY,8,SN,6)}
  };
}
