'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The one-legged smith of the snow mountains. People only ever find his footprint: one, and then a long way off, one more. He has one
// eye because a smith shuts the other anyway, one leg, one anvil on a chain, and he is making the smallest sword in the world.
// arrive:  a foot as big as a barrel comes down from the sky, and goes up again. And again. Then all of him, and the anvil a moment later.
// idle:    tink, tink, with a hammer the size of a door, on something as long as a pin. He holds it up to his eye. Nearly.
// hammer:  one blow, red. Two blows, orange. The third comes from behind and underneath, white, and it is the anvil that flies. On its chain.
// crater:  he sinks down like a spring, and he is gone. Then the sky falls on you. He lifts his foot to see where you went.
// hurt:    it is not easy to stagger when you have one leg.
// escape:  the hammer goes up. It comes down on his toe. He has to hold his foot with both hands. It is the only foot he has.
{
  const C={skin:['#1b3460','#2f6a92','#5cb0b8','#b8f0dc'],hair:['#5c5480','#a49cc4','#e0dcf0','#ffffff'],straw:['#6e4522','#b4823a','#e8c468','#fff4bc'],lea:['#3c1c24','#74382c','#a8603c','#dc9c60'],iron:['#221c38','#4a4870','#8088b0','#e4ecfe'],wood:['#5a2c1c','#965430','#cc8a4c','#f4c888'],brass:['#7a3a14','#d08826','#ffd05c','#fff6c4'],
    cloth:['#6c1430','#b82c34','#ee5a44','#ffa680'],snow:['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],ink:'#150c20'};
  const HEAT=[C.iron,['#5c1424','#b43022','#f4682e','#ffb868'],['#b03c1c','#f48424','#ffc648','#fff4a8'],['#f09028','#ffd85c','#fff8c4','#ffffff']],FIRE=['#b03020','#ff7a24','#ffd050','#ffffff'];
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},D4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dz=(x,y)=>(D4[(Math.round(y)&3)*4+(Math.round(x)&3)]+.5)/16;
  // the same sheet as everybody's, with a quicker way to put a part down (he is made of a great many parts)
  const mark=new Uint32Array(48000),cols=[];let gen=1;
  const quick=S=>{const{g,W,H}=S;S.part=(px,sep)=>{gen+=2;const L=[];for(const[x,y,c]of px){const X=Math.round(x),Y=Math.round(y);if(X>0&&Y>0&&X<W-1&&Y<H-1&&c){const k=Y*W+X;if(mark[k]!==gen){mark[k]=gen;L.push(k)}cols[k]=c}}
    if(sep)for(const k of L)for(const d of[-1,1,W,-W]){const n=k+d;if(mark[n]>=gen)continue;mark[n]=gen+1;const y=n/W|0,x=n%W;if(g[y][x])g[y][x]=pxEdge(g[y][x])}
    for(const k of L)g[k/W|0][k%W]=cols[k];return S};return S},sheet=()=>quick(bossSheet());
  const tube=(T,P,ramp,sep,paint)=>{const o=new Map();for(let j=0;j<P.length-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=(y+190)*700+x,q=o.get(k);if(q&&q[3]<=d)continue;const l=-.5*ex-.7*ey+.5*Math.sqrt(1-d),n=l>.8?3:l>.36?2:l>-.16?1:0;o.set(k,[x,y,paint&&paint(x,y,n,(j+t)/(P.length-1),(ex*-dy+ey*dx)/Math.sqrt(l2))||ramp[n],d])}}
    T.part([...o.values()],sep)};
  const ik=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],D=Math.hypot(dx,dy)||1,d=Math.min(l1+l2-.3,Math.max(Math.abs(l1-l2)+.3,D)),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q));return[a[0]+dx/D*q-dy/D*h*s,a[1]+dy/D*q+dx/D*h*s]};
  const hot=(h,x,y,n)=>{const e=cl(h,0,3),i=Math.min(2,Math.floor(e));return HEAT[e-i>dz(x,y)?i+1:i][n]};
  // the anvil: x,y is the middle of its foot
  const ANV=[[-23,-22],[-11,-27],[16,-27],[16,-20],[7,-16],[6,-9],[13,-4],[13,0],[-13,0],[-13,-4],[-6,-9],[-7,-16],[-12,-19]];
  const anvil=(T,x,y,a,h)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));pxPoly(T,ANV.map(([u,v])=>[x+u*c-v*s,y+u*s+v*c]),(X,Y)=>{const p=X+.5-x,q=Y+.5-y,u=p*c+q*s,v=-p*s+q*c;const n=v<-25?3:v<-20?(u<-8?2:u>12?1:2):v>-4.2?(v<-3?3:u<-6?2:1):u<-3?2:u<3?1:0;return hot(h*(v<-14?1:1+(v+14)*.06),X,Y,n)},1)};
  // the hammer: held at x,y, the handle goes the way a; h = how hot the head is
  // sheet B onto sheet S: the point (px,py) comes to (x,y), turned by a
  const put=(S,B,a,px,py,x,y,sep=1,R=48)=>{const r=-rad(a),c=Math.cos(r),s=Math.sin(r),o=[];x=Math.round(x);y=Math.round(y);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const q=B.g[Math.round(py+i*s+j*c)],v=q&&q[Math.round(px+i*c-j*s)];if(v)o.push([x+i,y+j,v])}S.part(o,sep)};
  const LONG=41;const hammer=(T,x,y,a,h)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a)),P=(u,v)=>[x+u*c-v*s,y+u*s+v*c];tube(T,[[...P(-12,0),2.6],[...P(LONG,0),2.4]],C.wood,1,(X,Y,n,t)=>t<.06?C.brass[n]:t>.12&&t<.34&&Math.floor(t*50)%3===0?C.lea[1]:null);
    pxPoly(T,[P(LONG-9,-17),P(LONG-7,-19),P(LONG+7,-19),P(LONG+9,-17),P(LONG+9,17),P(LONG+7,19),P(LONG-7,19),P(LONG-9,17)],(X,Y)=>{const p=X+.5-x,q=Y+.5-y,u=p*c+q*s-LONG,v=-p*s+q*c,L=-(p*0+(u*c-v*s)*.05+(u*s+v*c)*.09),e=Math.abs(v);if(e>9.4&&e<12)return C.brass[L>.5?3:L>-.2?2:L>-.7?1:0];const edge=Math.max(Math.abs(u)-7.4,0)>0||e>17.4;let n=L>.75?3:L>.1?2:L>-.65?1:0;if(edge)n=Math.min(3,n+1);
      if(e<6&&Math.abs(u)<6&&(Math.abs(Math.hypot(u,v)-4.6)<.6||Math.hypot(u,v)<1.6))n=Math.max(0,n-2);return hot(h*(e>12?1:.62),X,Y,n)},1)};
  const MOUTHS={grim:['..kkkkkkk..','.k.......k.'],grit:['.kkkkkkkkk.','kwkwwkwwkwk','kwkwwkwwkwk','.kkkkkkkkk.'],roar:['.kkkkkkkkk.','kwwmmmmmwwk','kmmmmmmmmmk','kmmrrrrrmmk','.kmrrrrrmk.','..kkkkkkk..'],oh:['...kkkkk...','..kmmmmmk..','..kmmmmmk..','..kmrrrmk..','...kkkkk...'],smile:['k.........k','kkkkkkkkkkk','.kwwkwwkwk.','..kkkkkkk..'],hum:['....kkk....','...kmmmk...','....kkk....'],wave:['..kk...kk..','kk..kkk..kk']};
  function bigFoot(S,X,Y,A,ouch){const f=(a,b)=>{const r=rad(A),c=Math.cos(r),s=Math.sin(r);return[X+a*c-b*s,Y+a*s+b*c]};tube(S,[[...f(11,-3.4),5.6],[...f(0,-4.4),6.4],[...f(-11,-2.2),4.6]],C.skin,1);for(const[a,b,r0]of[[-8,1,2.6],[-11.6,.4,2.7],[-15.4,-.8,2.9],[-20,-2.6,4]]){const r=r0*(ouch&&a<-13?a<-19?1.5+ouch*.25:1.15:1),SK=ouch&&a<-13?C.cloth:C.skin;const q=f(a,b-1);S.blob([[q[0],q[1],r,r*.95,SK]],1);S.part([[q[0]-r*.55,q[1]-r*.3,'#e8f8e8'],[q[0]-r*.55-1,q[1]-r*.3,'#e8f8e8']],0)}}
  const heads=new Map();
  function headOf(p){const r=(v,q)=>Math.round(v*q)/q,lid=r(p.lid,14),low=r(p.low,14),ex=r(p.ex,4),ey=r(p.ey,4),brow=r(p.brow,2),cf=r(p.cf,8),tilty=r(p.tilty,5),{face,mouth}=p,key=[lid,low,ex,ey,brow,cf,tilty,face,mouth].join();if(heads.has(key))return heads.get(key);if(heads.size>150)heads.clear();
    const H=sheet(),x=100,y=56,sw=Math.sin(cf*3);const lock=(a,l,w,b=0)=>{const q=rad(a),e=rad(a+b+sw*12);tube(H,[[x+3+Math.cos(q)*9,y-2+Math.sin(q)*9,w],[x+3+Math.cos(q)*(10+l*.5),y-2+Math.sin(q)*(10+l*.5),w*.86],[x+3+Math.cos(q)*(10+l*.5)+Math.cos(e)*l*.6,y-2+Math.sin(q)*(10+l*.5)+Math.sin(e)*l*.6,.8]],C.hair,1,(X,Y,n,t,v)=>Math.abs(v)<.16&&n>0?C.hair[n-1]:null)};
      lock(20,11,5.4,40);lock(-4,14,6,30);lock(-28,14,6.4,26);lock(-54,12,6.4,24);lock(-80,10,6,20);lock(-106,8,5.4,18);
      H.blob([[x,y,15.4,14.6,C.skin]],1);H.blob([[x+14,y+2,3.6,5,C.skin]],1);H.part([[x+14,y+1,C.skin[0]],[x+14,y+2,C.skin[0]],[x+15,y+3,C.skin[0]]],0);
      for(const[a,b,l,g,w]of[[13,8,13,82,4.6],[8,11,16,88,5],[1,12,18,94,5.2],[-6,12,16,100,5],[-11,9,12,108,4.4]])tube(H,[[x+a,y+b,w],[x+a+Math.cos(rad(g))*l*.6,y+b+Math.sin(rad(g))*l*.6,w*.8],[x+a+Math.cos(rad(g+sw*20))*l,y+b+Math.sin(rad(g+sw*20))*l,.8]],C.hair,1,(X,Y,n,t,v)=>Math.abs(v)<.16&&n>0?C.hair[n-1]:t>.84?['#c04828','#f08038','#ffc070','#ffe0a0'][n]:null);
      {const m=MOUTHS[mouth];H.map(m,{k:C.ink,w:'#ffffff',m:'#5c1028',r:'#ff7a70'},x-10,y+(mouth==='roar'?6:8),1)}
      // moustache
      if(mouth!=='roar'&&mouth!=='oh')for(const s of[-1,1])tube(H,[[x-4+s*2,y+8,2.8],[x-4+s*8,y+8.6,2.6],[x-4+s*13,y+6.4,.8]],C.hair,1);else for(const s of[-1,1])tube(H,[[x-4+s*5,y+6,2],[x-4+s*10,y+6.6,2],[x-4+s*14,y+9,.8]],C.hair,1);
      // the eye
      const cx=x-3,cy=y-3;H.blob([[cx,cy,10,8.8,C.skin,3]],1);
      if(face==='eye'){const o=[],W=8.6,Hh=7.2;for(let j=-8;j<=8;j++)for(let i=-9;i<=9;i++){const e=(i/W)**2+(j/Hh)**2;if(e>1.3)continue;if(e>1){o.push([cx+i,cy+j,C.ink]);continue}const tl=-Hh+lid*Hh*2+Math.abs(i)*.0-i*tilty*.12,bl=Hh-low*Hh*2+i*i*.03*low;if(j<tl){o.push([cx+i,cy+j,j>tl-1.3?C.ink:C.skin[j<tl-5?2:1]]);continue}if(j>bl){o.push([cx+i,cy+j,j<bl+1.3?C.ink:C.skin[2]]);continue}const d=Math.hypot(i-ex*4,(j-ey*3)*1.04);o.push([cx+i,cy+j,d<1.9?C.ink:d<3.1?'#e05818':d<4.3?'#ffa030':d<4.9?'#8c2c1c':j<-3.4?'#d8dcc8':'#fff8e0'])}o.push([cx+ex*4-2,cy+ey*3-2,'#ffffff'],[cx+ex*4-1,cy+ey*3-2,'#ffffff'],[cx+ex*4-2,cy+ey*3-1,'#ffffff']);H.part(o.map(([a,b,c])=>[Math.round(a),Math.round(b),c]),0)}
      else H.map({hurt:['kk...........','.kkk.........','...kkk.......','.....kkkk....','........kkkk.','.....kkkk....','...kkk.......','.kkk.........','kk...........'],shut:['.............','.............','.............','kk.........kk','.kk.......kk.','..kkkkkkkkk..','..k.k.k.k.k..'],happy:['.............','....kkkkk....','..kkkkkkkkk..','.kkk.....kkk.','kkk.......kkk','kk.........kk']}[face],{k:C.ink},cx-6,cy-4,0);
      tube(H,[[cx-10,cy-6-brow*.4+(brow<0?-2:0),2.4],[cx-3,cy-9.6+brow*.5,3.2],[cx+5,cy-9.6-brow*.1,3.2],[cx+12,cy-7-brow*.7,1]],C.hair,1);
      H.blob([[cx-3,cy+9,4.6,3.6,C.skin,5]],1);
    heads.set(key,H);return H}
  function draw(p){
    const{tx,up,sq,lean,tilt,hx,hy,hr,lid,low,ex,ey,face,mouth,brow,nx,ny,na,heat,ham,lx,ly,lf,item,ax,ay,aa,ah,chain,ff,fy,toe,cf,gone,open,tilty,solo,hold}=p,S=sheet();if(gone)return S.done();
    const X=152+tx,G=94,TT=rad(tilt),tc=Math.cos(TT),tsn=Math.sin(TT),spin=(x,y)=>{const a=x-X,b=y-G;return[X+a*tc-b*tsn,G+a*tsn+b*tc-up]};
    const hip=spin(X,64+sq),L=rad(lean+tilt),lc=Math.cos(L),ls=Math.sin(L),rt=(a,b)=>[hip[0]+a*lc+b*ls,hip[1]+a*ls-b*lc],abs=(x,y)=>[x+tx,y-up]; // rt: from the hips, a to the right and b up
    const foot=spin(X+ff,G-2-fy);
    if(solo){const x=X,y=G-up;tube(S,[[x+9,-8,14],[x+7,Math.max(-6,y-44),12],[x+5,y-16,9.6],[x+4,y-8,8]],C.skin,1,(X,Y,n,t,v)=>Math.abs(v+.62)<.1&&(Y+up)%23<15?C.skin[3]:fxRand(X-tx+300,Math.round(Y+up)>>1)<.035&&n>0?C.skin[n-1]:null);tube(S,[[x+6,y-26,11.4],[x+4,y-9,9.6]],C.straw,1,(X,Y,n,t,v)=>Math.abs(((t*3.2+v*.35+9)%1)-.5)<.12?C.lea[1]:(Math.floor(X*1.3+Y*.2)%3===0&&n>0?C.straw[n-1]:null));bigFoot(S,x,y-2,0);return clipGround(S).done()}
    // straw: a row of stalks along a line, hanging the way g
    const straw=(T,pts,len,g,seed,sep=1,w=5.8)=>{pts.forEach(([a,b,d=0],i)=>{const q=rt(a,b),r=fxRand(i,seed);T.shard(q[0],q[1],len*(.8+r*.4),w,90+lean*.3+(a*.55)*(1+cf*.9)-g+d+(r-.5)*14-cf*(a>0?34:-12),C.straw,sep)})};
    // the cape behind him
    straw(S,[[26,8],[31,11],[21,5],[15,3],[35,15]],29,0,1);straw(S,[[31,20],[37,24],[26,16],[20,13]],27,0,2);straw(S,[[-19,20],[-22,26]],21,0,4);straw(S,[[33,31],[37,35],[28,28]],24,2,3);
    // the chain, from his belt to the ring on the anvil
    if(chain){const a=rt(-14,2),b=[ax+12,94-ay-5],d=Math.hypot(b[0]-a[0],b[1]-a[1]),sag=Math.max(1,24-d*.22)*chain,o=[],n=Math.max(4,Math.round(d/4.2));for(let i=0;i<=n;i++){const u=i/n,x=mix(a[0],b[0],u),y=Math.min(93,mix(a[1],b[1],u)+Math.sin(u*3.14)*sag);if(i%2)o.push([x-1,y-1,C.iron[3]],[x,y-1,C.iron[2]],[x+1,y,C.iron[1]],[x-1,y+1,C.iron[2]],[x,y+1,C.iron[1]],[x-2,y,C.iron[2]]);else o.push([x-1,y,C.iron[2]],[x,y,C.iron[3]],[x+1,y,C.iron[1]])}S.part(o,1)}
    // the one leg, thick as a tree, in straw and rope, and the one big foot
    const leg=()=>{const h=[hip[0]+1,hip[1]-2],tq=rad(toe),an=[foot[0]+4*Math.cos(tq)+6*Math.sin(tq),foot[1]+4*Math.sin(tq)-6*Math.cos(tq)],k=ik(h,an,16,16,1);tube(S,[[...h,13],[...k,11.4],[mix(k[0],an[0],.55),mix(k[1],an[1],.55),10],[...an,8]],C.skin,1);
      const m=[mix(k[0],an[0],.2),mix(k[1],an[1],.2)];tube(S,[[...m,10.6],[an[0],an[1]-1,9.4]],C.straw,1,(x,y,n,t,v)=>Math.abs(((t*3.2+v*.35+9)%1)-.5)<.12?C.lea[1]:(Math.floor(x*1.3+y*.2)%3===0&&n>0?C.straw[n-1]:null));
      bigFoot(S,foot[0],foot[1],toe+tilt,hold)};if(!hold)leg();
    anvil(S,ax,94-ay,aa,ah);
    // body: a barrel of a chest
    const M=[[rt(1,31),25,17],[rt(-3,14),21.5,17],[rt(0,3),18,9.5]].map(([q,rx,ry],i)=>[q[0],q[1],rx,ry,C.skin,i===1?2:0]);S.blob(M,1);
    {// the leather apron, with burns in it, and a belt with his tools
      const T=sheet();T.blob(M.map(q=>[q[0],q[1],q[2]+1.4,q[3]+1.4,C.lea,q[5]]),0);const c0=rt(-6,0),drop=[];for(let y=Math.floor(c0[1]);y<=c0[1]+9;y++)for(let x=c0[0]-19;x<=c0[0]+22;x++){const v=(y-c0[1])/9,w=20-v*1.5;const d=(x-c0[0]-2-v*2)/w;if(Math.abs(d)<=1&&y<94&&v<1-(Math.abs(Math.sin(x*.7))*.1))drop.push([x,y,C.lea[d<-.55?2:d<.25?(Math.abs((d*5+9)%1-.5)<.1?0:1):d<.4?0:d<.8?1:0]])}
      const o=[];for(let y=1;y<111;y++)for(let x=1;x<199;x++){const c=T.g[y][x];if(!c)continue;const dx=x-hip[0],dy=y-hip[1],a=dx*lc+dy*ls,b=dx*ls-dy*lc,top=33-Math.abs(a+8)*.16,right=b>16?6-(b-16)*.42:9+(16-b)*.55,left=-25+Math.max(0,b-18)*.5;if(b>top||a>right||a<left)continue;const n=C.lea.indexOf(c),e=top-b<1.6||right-a<1.6||a-left<1.4;
        const burn=[[-14,20,3],[-2,10,2.4],[-10,5,2]].some(([u,v,r])=>Math.hypot(a-u,(b-v)*1.1)<r+Math.sin(a*2+b)*.6);o.push([x,y,e?C.lea[3]:burn?C.lea[0]:Math.abs(b-16)<.6&&a>-17&&a<-1?C.lea[3]:c])}
      S.part(drop,1);S.part(o,1);
      const be=[];for(let a=-21;a<=19;a+=.5)for(let v=-1.8;v<=1.8;v+=.5){const q=rt(a,3+v-(a+1)*(a+1)*-.004);be.push([q[0],q[1],C.cloth[v>.8?3:v>-.6?2:1]])}S.part(be,1);const b=rt(-9,3);S.blob([[b[0],b[1],3.4,3.2,C.brass]],1);
      for(const[a,l,k]of[[3,9,0],[8,7,1]]){const q=rt(a,1);tube(S,[[q[0],q[1],1.6],[q[0]+1,q[1]+l,1.3]],k?C.wood:C.iron,1);if(k)S.blob([[q[0]+1,q[1]+l+1,3,2,C.iron]],1);else S.blob([[q[0]+1,q[1]+l+1,1.9,2.4,C.iron]],1)}
      // chest strap
      const st=[];for(let u=0;u<=1;u+=.02){const q=rt(mix(-15,-22,u),mix(32,42,u));for(let d=-1.6;d<=1.6;d+=.6)st.push([q[0]+d,q[1],C.lea[d<0?3:2]])}S.part(st,1)}
    const fist=(T,h,a,grip)=>{T.blob([[h[0],h[1],6.4,6,C.skin]],1);for(let i=-1.5;i<=1.5;i++){const c=Math.cos(rad(a)),s=Math.sin(rad(a));T.blob([[h[0]+c*i*3.1-(grip?s*2.6*Math.sign(c||1):0),h[1]+s*i*3.1+(grip?Math.abs(c)*2.6:2.4),2.5,2.6,C.skin]],1)}};
    const palm=(T,h,a)=>{for(const[g,l]of[[-50,8],[-22,10.5],[4,11],[30,9.6]]){const q=rad(a+g);tube(T,[[h[0]+Math.cos(q)*3,h[1]+Math.sin(q)*3,2.9],[h[0]+Math.cos(q)*l,h[1]+Math.sin(q)*l,2.3]],C.skin,1)}const q=rad(a+95);tube(T,[[h[0],h[1],3],[h[0]+Math.cos(q)*8,h[1]+Math.sin(q)*8,2.4]],C.skin,1);T.blob([[h[0],h[1],6.4,6,C.skin]],0)};
    const arm=(T,sh,h,side,a,grip,op)=>{const D=Math.hypot(h[0]-sh[0],h[1]-sh[1]);if(D>37)h=[sh[0]+(h[0]-sh[0])*37/D,sh[1]+(h[1]-sh[1])*37/D];const e=ik(sh,h,18,19.5,side);tube(T,[[...sh,9.4],[mix(sh[0],e[0],.5),mix(sh[1],e[1],.5),8.6],[...e,6.6]],C.skin,1);tube(T,[[...e,6.8],[mix(e[0],h[0],.35),mix(e[1],h[1],.35),8.2],[...h,5]],C.skin,1);tube(T,[[mix(e[0],h[0],.5),mix(e[1],h[1],.5),8],[mix(e[0],h[0],.82),mix(e[1],h[1],.82),6.4]],C.lea,1,(x,y,n,t,v)=>t<.14||t>.86?C.brass[n]:Math.abs(v)<.12?C.lea[3]:null);if(op)palm(T,h,a);else fist(T,h,a,grip);return h};
    // the arm with the tongs
    const farArm=()=>{const h=abs(lx,ly),q=item?[h[0]-13+item*0,h[1]+(item===2?-7:3)]:0;if(item){for(const d of[-1.3,1.3])tube(S,[[h[0]+4,h[1]-d,1.3],[mix(h[0],q[0],.5),mix(h[1],q[1],.5)+d*1.7,1.2],[q[0]+1,q[1]+d*.4,1]],C.iron,1);const v=item===2;S.part((v?[[0,-7,3],[0,-6,3],[0,-5,2],[0,-4,2],[0,-3,2],[0,-2,2],[-1,-1,1],[0,-1,1],[1,-1,1],[0,0,0]]:[[-7,0,3],[-6,0,3],[-5,0,2],[-4,0,2],[-3,0,2],[-2,0,2],[-1,-1,1],[-1,0,1],[-1,1,1],[0,0,0]]).map(([a,b,n])=>[q[0]+a,q[1]+b,HEAT[2][n]]),1)}
      arm(S,rt(-17,35),h,h[1]<rt(-17,35)[1]-6?-1:-1,open?p.la:20,0,open)};
    if(!lf)farArm();
    // the head: ash-white hair like smoke, a beard, and the eye
    {const H=headOf(p);
      const c=rt(-14+hx,38.6+hy);straw(S,[[-25,37,20],[-19,39,12],[-12,41,6],[-4,42],[4,42],[11,41]],13,0,7,1,5);put(S,H,hr+lean*.5+tilt,102,64,c[0]+2,c[1]+8,1,46)}
    if(hold){leg();fist(S,abs(lx,ly),70,0)}if(lf)farArm();
    const h=abs(nx,ny);if(ham)hammer(S,h[0],h[1],na,heat);
    arm(S,rt(16,34),h,1,na+90,1,open>1);
    straw(S,[[27,31,-14],[21,34,-6],[14,36],[8,38]],17,0,9,1,5.4);straw(S,[[26,38,-12],[19,40,-4],[11,41,4]],14,0,11,1,5.4);
    {const o=[];for(const[a,b,r]of[[24,40,3.4],[18,42,4],[11,42.6,3.6]]){const q=rt(a,b);o.push([q[0],q[1],r+1,r*.62,C.snow])}S.blob(o,1)}
    return clipGround(S).done()}
  const B0={tx:0,up:0,sq:0,lean:-3,tilt:0,hx:0,hy:0,hr:0,lid:.26,low:.08,ex:-.8,ey:.25,face:'eye',mouth:'grim',brow:2,tilty:.6,nx:143,ny:50,na:-28,heat:0,ham:1,lx:118,ly:61,lf:0,la:-90,item:1,ax:109,ay:0,aa:0,ah:0,chain:1,ff:0,fy:0,toe:0,cf:0,solo:0,hold:0,gone:0,open:0,dx:0,y:0,size:.9};
  const RAISE={sq:7,lean:9,nx:153,ny:53,na:-63,lx:147,ly:62,item:0,brow:4,mouth:'grit',lid:.16,cf:.3,hr:6},DOWN={sq:8,lean:-13,nx:149,ny:49,na:-180,lx:136,ly:51,item:0,brow:3,mouth:'roar',lid:.2,cf:-.5,hr:-4,hy:-2};
  const HIT={tilt:13,tx:4,lean:6,face:'hurt',mouth:'oh',item:0,nx:166,ny:44,na:-20,lx:120,ly:34,open:1,la:-120,cf:.9,hr:9,toe:-10,brow:-2};
  const LANDA=38,CLANG=44,B1=11,B2=22,B3=38,HITA=42,JUMP=14,DROP=36,OW=20,SIT=40;
  const under=(tx,up,a=0)=>({ax:126+tx,ay:up+16,aa:a,chain:0,item:0,lx:128,ly:66});
  MONSTERS.onelegsmith=boss4(draw,B0,{
    arrive:[[{gone:1,size:.01},4],[k=>({solo:1,tx:24,up:k?0:46,size:.3}),7],[k=>({solo:1,tx:24,up:30+k*42,size:.3}),2],[{gone:1,size:.01},4],[k=>({solo:1,tx:-50,up:k?0:46,size:.3}),7],[k=>({solo:1,tx:-50,up:30+k*42,size:.3}),2],[{gone:1,size:.01},LANDA-30],
      [(k,u)=>({up:110*(1-u*u),sq:-6,cf:1.2,face:'happy',mouth:'smile',nx:160,ny:36,na:-50,lx:118,ly:30,open:1,la:-100,item:0,ax:300,chain:0}),4],[{sq:19,lean:-9,face:'shut',mouth:'grit',nx:146,ny:58,na:-32,lx:112,ly:72,open:1,la:100,item:0,ax:300,chain:0,cf:-.8},CLANG-LANDA-2,1],[k=>({sq:7,ax:109,ay:k?0:40,aa:k?0:-14,chain:0,ex:-.7,ey:1,brow:-2,lid:.05,mouth:'oh',item:0,lx:116,ly:44,open:1,la:-110}),2,1],
      [k=>({sq:[-2,3,0,0][Math.min(3,k)],ah:0,aa:[7,-4,2,0][Math.min(3,k)],item:0,lx:119,ly:52,open:1,la:-100,lid:.02,low:0,brow:-3,mouth:'smile',ex:-1,ey:0}),10,2],[{},6,5]],
    idle:[[(k,u)=>{const b=Math.sin(u*TAU_*3),down=ss((k-6)/7)*(1-ss((k-37)/7)),t=k>=15&&k<36?(k-15)%7:9,lift=t<2?0:t<9?1:.5,see=ss((k-42)/6)*(1-ss((k-70)/7)),near=k>=50&&k<68;
      return{sq:b*.7+down*2,lean:-3-down*4+see*3,nx:mix(143,146,down),ny:mix(50,46,down)+b*.4,na:mix(-28,-180+lift*13,down),lx:mix(118,113,see),ly:mix(61,32,see)-(t===0?-1:0),item:see>.5?2:1,lf:0,ex:near?-1:mix(-.8,-.9,down),ey:mix(.25,1,down)*(1-see)+see*.2,lid:k===3||k===4?1:near?(k<58?.02:.42):mix(.26,.42,down),low:near&&k>=58?.3:.08,brow:near?(k<58?-3:3):2,hr:near?(k<58?-2:4)+(k>61&&k<67?wob(k>>1,4):0):down*-4,hx:near&&k<58?-1:0,mouth:down>.6?'hum':near?(k<58?'oh':'wave'):'grim',cf:b*.12,tilty:near?.2:.6}},84,2]],
    // three blows. The third one is not where you think
    hammer:[[{...RAISE},7,5],[k=>({...RAISE,ny:51,na:-66-k}),B1-8,1],[{...DOWN,heat:1,ah:1},1],[k=>({...DOWN,heat:1,ah:1,ny:49-(k===1?2:0),aa:k===0?2:0}),4],[{...RAISE,heat:1,ah:1,lean:11,cf:.6},5,3],[{...DOWN,heat:2,ah:2,sq:10},1],[k=>({...DOWN,heat:2,ah:2,sq:10,ny:51-(k===1?3:0),aa:k===0?-3:0}),4],
      [{sq:9,lean:14,tx:-18,nx:151,ny:60,na:12,lx:148,ly:64,item:0,brow:5,mouth:'grit',lid:.1,heat:2.4,ah:2.2,cf:.8,ex:-1,ey:.8,hr:8,ff:0,up:3},4,3],[k=>({sq:12,lean:15,tx:-18,nx:151+(k%2)*.6,ny:61,na:13,lx:148,ly:65,item:0,brow:5,mouth:'smile',lid:.1,heat:3,ah:2.4,cf:.8+(k%2)*.1,ex:-1,ey:.8,hr:8}),B3-B2-9,1],
      [{sq:10,lean:-8,tx:-14,nx:176,ny:59,na:148,lx:164,ly:62,item:0,brow:4,mouth:'roar',heat:3,ah:3,cf:-1,ex:-1,ey:.6,aa:-8},1],[(k,u)=>({sq:2,lean:-16,tx:-16,nx:146,ny:42,na:206,lx:136,ly:36,item:0,brow:4,mouth:'roar',heat:3,ah:3,cf:-1.2,ax:mix(100,54,u),ay:3+Math.sin(u*3.14)*7,aa:-12-u*16,chain:1,ff:0,toe:0}),HITA-B3,1],
      [k=>({sq:4,lean:-17,tx:-16,nx:145,ny:43,na:208-k,lx:136,ly:37,item:0,brow:4,mouth:'roar',heat:2.8-k*.15,ah:3-k*.12,cf:-1+k*.1,ax:54+k*.8,ay:Math.max(0,8-k*3),aa:k<3?-28+k*12:0}),9,1],[{sq:6,lean:6,tx:-6,nx:150,ny:56,na:-40,lx:116,ly:66,item:0,brow:2,mouth:'grit',heat:1.4,ah:1.8,ax:62,ay:2,aa:9,cf:.4},4,3],[(k,u)=>({sq:3,lean:9,nx:150,ny:54,na:-34,lx:126,ly:52,item:0,mouth:'smile',brow:1,heat:1.2-u,ah:1.8-u*.8,ax:mix(66,109,u),ay:Math.sin(u*3.14)*24,aa:u*-360}),6,1],[k=>({sq:k<2?3:0,ah:1-k*.13,heat:Math.max(0,.3-k*.1),item:0,lx:118,ly:56,open:0,mouth:'smile'}),6,2],[{},5,4]],
    // up. And then, after a while, down
    crater:[[{...under(0,0),sq:3,lean:-6,lx:122,ly:62,ay:6,chain:1,brow:3,ey:.8},4,3],[k=>({...under(0,-6),sq:21,lean:-9,nx:148,ny:70,na:-30,brow:4,mouth:'grit',ex:-.5,ey:-1,lid:.05,cf:-.7+(k%2)*.12,tx:k%2*.6,lx:130,ly:80}),JUMP-4,4],[(k,u)=>({...under(-8*u,120*u,-10),up:120*u,tx:-8*u,sq:-9,lean:-4,nx:146,ny:54,na:-20,cf:-1.3,ey:-1,mouth:'roar',toe:-26,lid:.05,size:.9-u*.8}),3],[{gone:1,size:.01},DROP-JUMP-6],
      [(k,u)=>({...under(-94,118*(1-u),6),up:118*(1-u),tx:-94,sq:-8,cf:1.6,toe:-4,face:'eye',lid:0,ex:-.2,ey:1,brow:4,mouth:'roar',nx:152,ny:46,na:-34,size:.4+u*.5}),3],[k=>({...under(-94,-8,4),tx:-94,sq:23-Math.min(6,k*.8),lean:-10,face:k<6?'shut':'eye',brow:3,mouth:'grit',nx:150,ny:66-k*.4,na:-28,lx:130,ly:82,cf:k<4?1:.3,ey:1,ex:0}),9,1],
      [k=>({...under(-90,0,0),tx:-90,sq:6,lean:9,tilt:4,fy:k<6?14:13+(k%2),ff:-6,toe:16,ex:-.6,ey:1,lid:0,brow:-3,mouth:'oh',nx:152,ny:52,na:-26,hr:-12,hx:-2}),10,4],[{...under(-90,0),tx:-90,sq:14,lean:-3,face:'happy',mouth:'smile'},3,2],[(k,u)=>({...under(-90+90*u,Math.sin(u*3.14)*20,0),tx:-90+90*u,up:Math.sin(u*3.14)*20,sq:-6,lean:7,toe:-14,cf:u<.5?-.6:1,mouth:'smile',nx:148,ny:48,na:-28}),8,1],[{ax:109,item:0,sq:13,lean:-6,face:'shut',mouth:'grit',lx:116,ly:64},3,1],[{},6,5]],
    hurt:[[HIT,6,1],[{tilt:-7,tx:2,lean:-10,face:'eye',lid:0,ey:1,brow:-3,mouth:'wave',item:0,nx:166,ny:53,na:-55,lx:112,ly:50,open:1,la:170,cf:-.5,toe:7},4,2],[{tilt:3,item:0,nx:160,ny:46,na:-40,lx:118,ly:46,open:1,la:-110,lid:.05,mouth:'wave'},2,2],[{},4,3]],
    escape:[[HIT,4,1],[k=>({...HIT,ham:0,face:'eye',lid:0,brow:-3,open:2,nx:168,ny:34,na:-150,tilt:8-k,ex:.6,ey:-1,mouth:'oh'}),6,2],[k=>({ham:0,item:0,open:2,nx:172,ny:44,na:-180,lx:116,ly:42,la:-120,lid:0,brow:-3,ex:k<4?.3:-.3,ey:-1,hr:8,mouth:'wave',lean:3}),OW-10,2],[k=>({ham:0,item:0,open:2,sq:-3,nx:176,ny:36,na:-180,lx:112,ly:30,la:-110,lid:0,low:0,brow:-4,ex:0,ey:k<3?1:0,mouth:k<5?'oh':'roar',hr:k<3?-6:0,cf:1,tx:wob(k,1),toe:k<2?0:-4}),9,1],
      [k=>({ham:0,item:0,hold:1+(k&1),up:13+(k<3?k:3)-(k>7?1:0),sq:4,ff:-31,fy:24,toe:84,nx:141,ny:65,na:20,lx:119,ly:54,la:60,lean:-3,face:k<5?'shut':'eye',lid:0,ey:1,ex:-.2,brow:k<5?3:-4,mouth:k<5?'grit':'wave',cf:.5}),SIT-OW-11,3],[(k,u)=>({ham:0,item:0,up:18*(1-u)-13*u,hold:1,sq:8,ff:-31,fy:27,toe:84,nx:141,ny:63,na:20,lx:119,ly:51,la:60,lean:0,face:'eye',lid:0,ey:-1,brow:-4,mouth:'oh',cf:1.5}),2],[k=>({ham:0,item:0,up:-16+(k===1?3:0),hold:1+(k&1),sq:9,ff:-31,fy:29,toe:84,nx:141,ny:61,na:20,lx:119,ly:49,la:60,lean:-4,face:'hurt',mouth:'grit',cf:.2}),6,1],
      [(k,u)=>{const x=Math.pow(u,1.35)*92;return{ham:0,item:0,tx:x,up:-15+Math.abs(Math.sin(k*.62))*13,hold:1+(k>>1&1),sq:7,ff:-31,fy:29,toe:84+wob(k>>1,5),nx:141,ny:61,na:20,lx:119,ly:49,la:60,lean:-3+Math.sin(k*.62)*4,face:k%10<5?'hurt':'shut',mouth:'roar',cf:.6*Math.cos(k*.62),ax:Math.max(109,152+x-58),ay:x>16?Math.abs(Math.sin(k*.8))*4:0,aa:x>16?wob(k>>1,7):0,size:.9-u*.6}},26],[{gone:1,size:.01},6]]
  },{hits:{hammer:HITA,crater:DROP},shake:{arrive:LANDA,hammer:HITA,crater:DROP},gone:88});
  const M=MONSTERS.onelegsmith,Q=M.moves;M.base=B0;
  // ---- sparks and snow
  const at=(mv,k)=>Q[mv][mv==='idle'?((Math.floor(k)%84)+84)%84:Math.max(0,Math.min(Q[mv].length-1,Math.floor(k)))][0],kept={};
  const loose=(p,x,y,a,h)=>{a=Math.round(a/12)*12;const g=kept[a]||(kept[a]=(()=>{const T=pxSheet(130,130);hammer(T,65-Math.cos(rad(a))*22,65-Math.sin(rad(a))*22,a,h);return T.done()})());g.forEach((r,j)=>r.forEach((c,i)=>{if(c&&y-65+j<=GY+2)p(Math.round(x)-65+i,Math.round(y)-65+j,c)}))};
  // sparks that fly like off a real anvil: bright lines that bend down, bounce once on the snow and go dark
  const sparks=(p,k,x,y,n,sp,seed,life=13,dir=0)=>{if(k<0||k>life)return;for(let i=0;i<n;i++){const a=-3.05+fxRand(i,seed)*2.96,v=sp*(.4+fxRand(i,seed+1)*.8),end=life*(.45+fxRand(i,seed+2)*.55);if(k>end)continue;for(let j=0;j<5;j++){const t=k-j*.22;if(t<0)break;let X=x+Math.cos(a)*v*t*1.2+dir*t,Y=y+Math.sin(a)*v*t+.24*t*t;if(Y>GY+2)Y=GY+2-Math.abs(Y-GY-2)*.4;const u=t/end;p(X,Y,FIRE[u<.35?3:u<.6?2:u<.82?1:0]);if(j<2&&i%3===0)p(X+1,Y,FIRE[u<.5?2:1])}}};
  const print=(p,x,y)=>{for(let j=-3;j<=3;j++)for(let i=-13;i<=12;i++){const e=(i/12.5)**2+(j/3)**2;if(e<1)p(x+i,y+j,j<-1||e>.75&&j<1?'#6f86bc':'#93a9d8');else if(e<1.35)p(x+i,y+j,'#ffffff')}for(let i=0;i<4;i++){p(x-13-i*(i>2?1.4:1.2),y-2+i*1.4,'#6f86bc');p(x-12-i*1.2,y-2+i*1.4,'#93a9d8')}};
  const flame=(p,x,y,h,w,k)=>{for(let j=0;j<h;j++){const v=j/h,W=w*(v<.3?.75+v:1.05*(1-Math.pow((v-.3)/.7,1.3))),c=x+Math.sin(v*4-k*.8)*w*.4*v;for(let i=-Math.ceil(W);i<=W;i++){const d=Math.abs(i)/Math.max(.6,W);if(d<=1)p(c+i,y-j,FIRE[d+v*.7<.45?3:d+v*.6<.85?2:d<.86?1:0])}}};
  const drop=(p,x,r,k)=>{for(let j=-r*.22;j<=r*.22;j++)for(let i=-r;i<=r;i++)if((i/r)**2+(j/(r*.22))**2<1&&dz(x+i,j+40)<.9)p(x+i,GY+3+j,'#7f93c4')};
  BOSS_BACK.onelegsmith=function(p,mv,k){if(mv==='arrive'&&k>=6)print(p,176,GY+4);if(mv==='arrive'&&k>=19)print(p,102,GY+4);
    if(mv==='crater'){if(k>=17&&k<DROP)drop(p,HX+20,6+(k-17)*1.7,k);
      if(k>=DROP&&k<DROP+34){const f=k<DROP+26?0:(k-DROP-26)/8,x=HX+18,o=Math.min(1,(k-DROP+1)/2);for(let j=-9;j<=9;j++)for(let i=-46;i<=46;i++){const e=Math.hypot(i/(44*o),(j)/(8*o));if(e<1&&fxRand(i*3+200,j+20)>=f)p(x+i,GY+6+j,e<.45?'#5d72ac':e<.8?(j<0?'#6f86bc':'#8aa0d2'):(j<0?'#a9bce4':'#ffffff'))}}}};
  BOSS_FX.onelegsmith=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=at(mv,k),SN=BC.snow;
    if(mv==='idle'){const q=k%84;for(const t of[15,22,29]){sparks(p,q-t,104,GY-29,5,1.3,t,7);if(q===t)star(p,1,104,GY-29,4,FIRE)}if(q>=50&&q<58)glint(p,q-51,113,19,3);if(q>=44&&q<76&&q%6<3)p(113+(q%4),12-(q%6),'#ffb060')}
    if(mv==='arrive'){if(k<5)drop(p,176,6+k*3);if(k>=13&&k<18)drop(p,102,6+(k-13)*3);if(k>=28&&k<LANDA-1)drop(p,152,6+(k-28)*4);
      for(const[t,x]of[[5,176],[18,102]]){ring(p,k-t,x,GY+3,8,44,SN,.24,8);for(const s of[-1,1])puff(p,k-t,x+s*18,GY,11,SN,t+s);bits(p,k-t,x,GY-2,18,SN,{sp:4,up:3,seed:t,life:13});for(let i=0;i<4;i++)puff(p,k-t-7,x-12+i*8,GY-3-i*3,5,SN,i)}
      ring(p,k-LANDA,152,GY+3,16,100,SN,.2,11);for(const s of[-1,1])for(const d of[26,44])puff(p,k-LANDA-(d>30?1:0),152+s*d,GY,14,SN,s+d);bits(p,k-LANDA,152,GY-4,40,SN,{sp:5.4,up:3.6,seed:3,life:16});
      star(p,k-CLANG-1,109,GY-2,12,BC.gold);sparks(p,k-CLANG-1,109,GY-6,16,2.4,6);for(const s of[-1,1])puff(p,k-CLANG-1,109+s*16,GY,8,SN,s+12)}
    if(mv==='hammer'){const TOP=GY-29,ax=109;star(p,k-B1,ax-1,TOP,16,FIRE);sparks(p,k-B1,ax-1,TOP,26,3,1);ring(p,k-B1,ax,TOP,6,26,FIRE,.4,6);puff(p,k-B1,ax-16,GY,6);puff(p,k-B1,ax+16,GY,6,SN,3);
      star(p,k-B2,ax-1,TOP,23,FIRE);sparks(p,k-B2,ax-1,TOP,46,4.4,2,16);ring(p,k-B2,ax,TOP,8,44,FIRE,.4,8);ring(p,k-B2,ax,GY+3,14,60,SN,.2,8);for(const s of[-1,1])puff(p,k-B2,ax+s*18,GY,10,SN,s+5);
      // sparks go in as it gets hotter
      if(k>B2+5&&k<B3){for(let i=0;i<16;i++){const u=(k*.13+i*.0625)%1,a=i*2.4,r=40*(1-u);p(174+Math.cos(a)*r,69+Math.sin(a)*r,FIRE[u>.6?3:u>.3?2:1])}for(let i=0;i<4;i++)flame(p,164+i*6,53-(i%2)*2,8+fxRand(i,k)*7,3,k+i*2);glint(p,k-B2-9,174,62,6,FIRE)}
      // round from behind, and under
      if(k>=B3-1&&k<B3+4){const f=(k-B3+1)/5;for(let a=20+f*90;a<Math.min(205,100+(k-B3+1)*60);a+=1){const q=rad(a);for(let d=0;d<13*(1-f)*Math.sin((a-10)/200*3.1);d+=.8){const R=50-d,x=140+Math.cos(q)*R*1.05,y=52+Math.sin(q)*R*.92;if(y<GY+3)p(x,y,FIRE[d<3?3:d<6?2:d<9?1:0])}}}
      star(p,k-B3,112,GY-14,26,FIRE);sparks(p,k-B3,112,GY-12,40,4.6,3,15,-2);
      if(k>=B3&&k<HITA+14){const x1=k<HITA?P.ax+12:62;for(let x=Math.round(x1);x<112;x++){if(fxRand(x,9)<(k-HITA-4)/10)continue;p(x,GY+3,FIRE[k<HITA+3?3:2]);p(x,GY+4,FIRE[k<HITA+3?2:1]);p(x,GY+2,FIRE[1]);if((x+k)%7===0)p(x,GY-(k*3+x)%9,'#ffffff')}}
      if(k>=B3&&k<HITA)for(let i=0;i<8;i++)for(let q=0;q<22+i%3*8;q++)p(P.ax+16+q,GY-3-i*3.4-P.ay*.6,q<8?'#ffffff':q<16?FIRE[2]:FIRE[1]);
      const h=k-HITA;star(p,h,HX+10,GY-18,28,FIRE);ring(p,h,HX+10,GY+3,12,70,FIRE,.22,9);sparks(p,h,HX+10,GY-16,44,4.6,8,17);for(const s of[-1,1])for(let i=0;i<2;i++)puff(p,h-i,HX+10+s*(20+i*10),GY,12,SN,s+i*3+4);if(h>=0&&h<13)for(let i=0;i<6;i++)flame(p,HX-14+i*9,GY+3,(12+i%3*6)*Math.min(1,(h+1)/3)*(h>7?1-(h-7)/6:1),4,k+i*2);
      star(p,k-HITA-19,109,GY-3,11,BC.gold);for(const s of[-1,1])puff(p,k-HITA-19,109+s*15,GY,9,SN,s+20);
      if(k>HITA+3&&k<HITA+30)for(let i=0;i<3;i++){const u=(k*.12+i/3)%1;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(a*a+b*b<5&&dz(a+i*3,b+k)>u)p(P.ax-6+i*7+Math.sin(u*6+i)*2+a,GY-30-u*20+b-P.ay,'#e8e4f4')}}
    if(mv==='crater'){if(k>5&&k<JUMP)for(let i=0;i<8;i++){const a=(i/8)*3.14+3.14,r=34-(k%3)*2;for(let q=0;q<4;q++)p(152+Math.cos(a)*(r+q),GY-6+Math.sin(a)*(r+q)*.4,'#ffffff')}
      ring(p,k-JUMP,152,GY+3,14,66,SN,.2,9);for(const s of[-1,1])puff(p,k-JUMP,152+s*16,GY,14,SN,s+3);puff(p,k-JUMP,148,GY-8,12,SN,7);bits(p,k-JUMP,150,GY-4,26,SN,{sp:3.4,up:5,g:.5,seed:3,life:14});if(k>=JUMP&&k<JUMP+4)for(let i=0;i<7;i++)for(let q=0;q<26;q++)p(128+i*8,GY-10-i%3*8-q,q<9?'#ffffff':'#a9bce4');
      // it is very quiet. A little snow comes off the roof
      for(let i=0;i<9;i++){const q=k-22-i*1.3;if(q>=0&&q<14)p(HX-8+(i*23%56),q*q*.5,i%2?'#ffffff':SN[1])}
      if(k>=DROP-3&&k<DROP)for(let i=0;i<8;i++)for(let q=0;q<34;q++)p(HX-10+i*8,GY-66-q-(DROP-k)*22+i%3*12,q<20?'#a9bce4':'#ffffff');
      const h=k-DROP,x=HX+18;star(p,h,x-6,GY-4,24,SN);ring(p,h,x,GY+5,20,120,SN,.2,12);ring(p,h-2,x,GY+5,14,84,SN,.2,11);for(let i=0;i<7;i++){const s=i%2?1:-1,d=20+i*6;puff(p,h-(i>>1),x+s*d,GY+1,15-i*.6,SN,i)}bits(p,h,x,GY-2,60,SN,{sp:7,up:5.2,g:.55,seed:5,life:20});
      if(h>=0&&h<16)for(let i=0;i<13;i++){const a=-2.9+i*.225,v=5+(i*5%4),X=x+Math.cos(a)*v*h*1.1,Y=GY-2+Math.sin(a)*v*h+.52*h*h;if(Y<GY+4){const r=2+i%3;for(let b=-r;b<=r;b++)for(let c=-r;c<=r;c++)if(b*b+c*c<=r*r+1)p(X+c,Y+b,SN[b+c<-1?3:b+c<2?2:1])}}
      if(h>=1&&h<9)for(let i=-42;i<=42;i++){const H=(Math.sqrt(1-(i/44)**2)*3+6+Math.sin(i*.7)*3)*(1-h/9);for(let j=0;j<H;j++)p(x+i,GY+4-(1-Math.abs(i)/46)*7-j,SN[j>H-2?3:2])}
      for(let i=0;i<3;i++)puff(p,k-DROP-22-i*2,HX+20+i*12,GY,7,SN,i+9);ring(p,k-DROP-30,152,GY+3,14,60,SN,.2,8);for(const s of[-1,1])puff(p,k-DROP-30,152+s*20,GY,12,SN,s+15);star(p,k-DROP-30,109,GY-3,8,BC.gold)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,134,GY-62,16,BC.gold);bits(p,k,140,GY-58,20,C.straw,{sp:3.6,up:1.6,seed:3});if(mv==='stun'&&k>5&&k<24)for(let i=0;i<4;i++){const a=k*.33+i*1.571,X=138+Math.cos(a)*22,Y=GY-86+Math.sin(a)*4;for(const[u,v]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])p(X+u,Y+v,FIRE[u||v?2:3])}}
    if(mv==='escape'){ // the hammer: up, a long look, down
      const tx=116,ty=GY-44;if(k>=4&&k<OW){const u=(k-4)/(OW-4);loose(p,mix(166,tx,u),u<.5?44-Math.sin(u*3.14)*120:mix(-90,ty,Math.pow((u-.5)*2,1.6)),-30-u*594,0)}else if(k>=OW){const f=k-OW-9;loose(p,tx-cl(f,0,4),f<0?ty+[0,-3,0][Math.min(2,k-OW)]:Math.min(GY-17,ty+f*f*2)-(f===5?2:0),f<0?96:Math.min(180,96+f*21),0)}
      if(k>=12&&k<OW)drop(p,118,4+(k-12)*2);star(p,k-OW,124,GY-11,24,['#b82c34','#ff6a54','#ffd8b0','#ffffff']);ring(p,k-OW,126,GY+2,8,46,SN,.22,8);for(const s of[-1,1])puff(p,k-OW,126+s*18,GY,10,SN,s+4);
      if(k>=OW+5&&k<OW+10)for(let i=0;i<9;i++){const a=-2.8+i*.31;for(let q=26;q<34;q++)p(136+Math.cos(a)*q*1.2,GY-66+Math.sin(a)*q,'#ffffff')}
      for(const s of[-1,1])puff(p,k-OW-12,114+s*20,GY,9,SN,s+30);
      for(const s of[-1,1])puff(p,k-SIT-1,152+s*20,GY,13,SN,s+7);ring(p,k-SIT-1,152,GY+3,14,66,SN,.2,9);
      for(let i=0;i<5;i++){const t=SIT+8+Math.round((i+1)*5.07);puff(p,k-t,Math.min(196,150+Math.pow((t-SIT-8)/26,1.35)*92),GY,11,SN,i)}
      if(k>SIT&&k<SIT+30&&k%3===0)for(let i=0;i<2;i++)p(Math.min(198,at('escape',k).tx+122+i*4),GY-34-i*4-(k%5),'#a8e8ff')}
  };
}
