'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The sunflower queen: her face is a sunflower as wide as a cartwheel, on a gown of petals, with a train of roots that has never been
// off the ground. She loves one thing, and it is the sun. She turns to it even when she is busy with you.
// arrive: a patch of sunlight slides over the snow, and she comes gliding in it, shut like a bud. It stops. She opens, petal by petal, all round.
// idle:   the light wanders. So does her face. She remembers you, and turns back.
// beam:   she looks up and drinks. One petal after another lights up, like a clock. When the ring is full, she looks at you.
// seeds:  she blows out her cheeks; her seeds pop out one by one and hang in a great wheel round her head; she points, and the wheel goes.
// hurt:   her petals blow back like an umbrella in the wind, and some of them go.
// escape: the light turns to evening gold and slides away. She picks up her skirts and runs after it. One small sunflower stays and waves.
{
  const C={gold:['#c05a10','#f0981c','#ffd02e','#fff69a'],amber:['#94340e','#d2640e','#f69a1c','#ffce4a'],seed:['#2a1220','#4e2422','#7c4028','#b8703a'],leaf:['#0f4238','#1f7a48','#56b84a','#bcec70'],stem:['#1c5a34','#3f9a3e','#86d050','#e0f890'],wine:['#4a0e28','#8c1c34','#cc3c34','#ff7a44'],fire:['#96240e','#dc4c18','#ff8628','#ffc65a'],root:['#3c2030','#6e4236','#a87048','#dcae74'],
    glass:['#3c78b8','#7cc4ec','#c8f0fc','#ffffff'],ruby:['#7c0c34','#d01c48','#ff5a6a','#ffd0c8'],cream:['#c08a4c','#eccc7c','#fff2b4','#ffffff'],face:['#a4b43c','#d8dc6a','#f4f29a','#fffcd0'],ink:'#1c0c18',lit:['#ffb82e','#ffe45c','#fffbc0','#ffffff']};
  const X0=146,G0=BG_,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const tube=(T,P,ramp,sep,paint)=>{const o=new Map();for(let j=0;j<P.length-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=(y+50)*600+x,q=o.get(k);if(q&&q[3]<=d)continue;const l=-.45*ex-.68*ey+.58*Math.sqrt(1-d),n=l>.82?3:l>.34?2:l>-.08?1:0;o.set(k,[x,y,paint&&paint(x,y,n,(j+t)/(P.length-1),ex*-dy/Math.sqrt(l2)+ey*dx/Math.sqrt(l2))||ramp[n],d])}}
    T.part([...o.values()],sep)};
  const put=(S,B,o={})=>{const{rot=0,px=X0,py=G0,dx=0,dy=0,sx=1,sy=1,sep=1}=o;let x0=200,x1=0,y0=112,y1=0;for(let y=0;y<112;y++)for(let x=0;x<200;x++)if(B.g[y][x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}if(x1<x0)return;
    const a=rad(rot),c=Math.cos(a),s=Math.sin(a),q=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([x,y])=>{const u=(x-px)*sx,v=(y-py)*sy;return[px+dx+u*c-v*s,py+dy+u*s+v*c]}),X=q.map(e=>e[0]),Y=q.map(e=>e[1]),out=[];
    for(let y=Math.max(0,Math.floor(Math.min(...Y))-1);y<=Math.min(111,Math.max(...Y)+1);y++)for(let x=Math.max(0,Math.floor(Math.min(...X))-1);x<=Math.min(199,Math.max(...X)+1);x++){const u=x-px-dx,v=y-py-dy,i=Math.round(px+(u*c+v*s)/sx),j=Math.round(py+(-u*s+v*c)/sy),k=B.g[j]&&B.g[j][i];if(k)out.push([x,y,k])}
    S.part(out,sep)};
  // two bones: where the knee goes, on the side s
  const knee=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(l1+l2-.5,Math.max(Math.abs(l1-l2)+.5,Math.hypot(dx,dy)||1)),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q)),D=Math.hypot(dx,dy)||1;return[a[0]+dx/D*q-dy/D*h*s,a[1]+dy/D*q+dx/D*h*s]};

  // a leaf with teeth and veins, from b along ang
  const leaf=(T,b,ang,L,W,bend=0,R=C.leaf,sep=1)=>{const o=[];let x=b[0],y=b[1];const N=L*2;for(let i=0;i<=N;i++){const u=i/N,a=rad(ang+bend*u),c=Math.cos(a),s=Math.sin(a),w=W*Math.pow(Math.sin(Math.min(1,u*.93+.07)*3.1416),.62)*(1-u*.35)*(((i>>1)%4)<3?1:.82);for(let d=-w;d<=w;d+=.5){const e=d/(w||1),v=(u*L*1.1-Math.abs(d)*.8+40)%5;o.push([x-s*d,y+c*d,Math.abs(d)<.6?R[3]:v<.9&&Math.abs(e)<.9?R[e*c<0?2:0]:R[(e*(c>0?1:-1)<-.1?2:1)-(e*(c>0?1:-1)>.72?1:0)+(e*(c>0?1:-1)<-.78?1:0)]])}x+=c*.5;y+=s*.5}T.part(o,sep)};
  const FACE={
    calm:['k...k.....k...k','.kkkkk...kkkkk.','kkkkkkk.kkkkkkk','.kwgkk...kkgwk.','.kwgkk...kkgwk.','..kkk.....kkk..','.p...........p.','pp....dd.....pp','.....rr.rr.....','.....rRRRr.....','......rrr......'],
    bask:['...............','...............','.kkkk.....kkkk.','k....k...k....k','....k.....k....','...............','.pp.........pp.','ppp...dd....ppp','....r.....r....','.....rRRRr.....','......rrr......'],
    fierce:['kk...........kk','.kkkk.....kkkk.','..kkkkk.kkkkk..','.kwggkk.kkggwk.','.kwgkk...kkgwk.','..kkk.....kkk..','...............','......dd.......','.....rrrrr.....','....rr...rr....','...............'],
    puff:['...............','.kk.........kk.','...kk.....kk...','.kk.........kk.','...............','.ppp.......ppp.','pPPPp.....pPPPp','pPPPPp...pPPPPp','pPPPPp.r.pPPPPp','.pPPp.rRr.pPPp.','..pp...r...pp..'],
    wide:['...............','..kkk.....kkk..','.kwwwk...kwwwk.','.kwgwk...kwgwk.','.kwgwk...kwgwk.','.kwwwk...kwwwk.','..kkk.....kkk..','......dd.......','......rrr......','......rkr......','......rrr......'],
    hurt:['...............','.k...........k.','..kkk.....kkk..','.....k...k.....','..kkk.....kkk..','.k...........k.','.......d.......','....rrrrrrr....','....rwwwwwr....','....rwwwwwr....','.....rrrrr.....'],
    sad:['....kk...kk....','..kk.......kk..','.kkkk.....kkkk.','.kgwk.....kwgk.','.kggk.....kggk.','..bk.......kb..','..b.........b..','..b...dd....b..','......rrr......','.....r...r.....','...............'],
    shout:['kk...........kk','.kkkk.....kkkk.','..kkkkk.kkkkk..','.kwggkk.kkggwk.','.kwgkk...kkgwk.','..kkk.....kkk..','...............','.....rrrrr.....','....rkkkkkr....','....rkRRRkr....','.....rrrrr.....']};
  const FC={k:C.ink,w:'#ffffff',g:'#e07a10',r:'#b02048',R:'#ff6a80',p:'#ffc06a',P:'#ff9a6a',b:'#48b4f0',d:'#8ab03c'};
  // the head. th turns it (minus is to the left), ph looks up, e is how the petals stand: 0 flat, 90 shut like a bud, minus blown back
  function head(T,x,y,p){const{th,ph,roll,e,glow,face,gone:_,lost,empty,droop,crown,wave}=p,ct=Math.cos(th),st=Math.sin(th),cp=Math.cos(ph),sp=Math.sin(ph),cz=ct*cp,
      pr=(a,b,c)=>{const z=c*ct-a*st;return[x+a*ct+c*st,y+b*cp-z*sp]};
    const ring=(n,R,W,ramp,off,k)=>{const L=[];for(let i=0;i<n;i++){const a=(i+off)/n*TAU_+roll-1.57,E=rad(typeof e==='function'?e((i+off)/n):e)+(k?.12:0),ca=Math.cos(a),sa=Math.sin(a);if(lost&&(i*7+k*3)%n<lost||E>1.75)continue;const Le=R*(1+Math.sin(wave+i*2.4)*.03),dr=droop*(.3+.7*Math.abs(ca)),lit=glow>(i+off)/n,rr=lit?C.lit:ramp,o=[];
        const shade=ca*-.55+sa*-.75;for(let t=0;t<=1;t+=.035){const w=t<.42?W*(.62+.38*Math.sin(t/.42*1.57)):W*Math.pow(1-(t-.42)/.58,.72)*(1+.12*Math.sin((t-.42)*5));const f=10+Le*t*Math.cos(E),c=Le*t*Math.sin(E)-t*t*droop*5;for(let d=-w;d<=w;d+=.5){const q=pr(ca*f-sa*d,sa*f+ca*d,c);q[1]+=t*t*dr*12;const m=d/w,b=(shade>.35?2:shade>-.35?2:1)+(m*(sa+ca)<-.35&&shade>-.5?1:0)-(m*(sa+ca)>.55?1:0)-(t<.22?1:0);q.push(rr[Math.max(0,Math.min(3,Math.abs(d)<.4&&t>.25&&t<.8?b-1:b))]);o.push(q)}}
        L.push([sa*cp-Math.sin(E)*sp,o])}L.sort((a,b)=>a[0]-b[0]);for(const[,o]of L)T.part(o,1)};
    const em=typeof e==='function'?e(.5):e,shut=em>52,back=cz<0;
    const petals=()=>{ring(15,17,4.4,C.amber,.5,1);ring(15,14,4.4,C.gold,0,0)};
    const disc=()=>{const o=[];for(let b=-13;b<=13;b+=.5)for(let a=-13;a<=13;a+=.5){const r=Math.hypot(a,b);if(r>13)continue;const q=pr(a,b,3*(1-r*r/169)),g=Math.atan2(b,a)/TAU_*18,u=((g+r*.42)%1+1)%1,v=((g-r*.42)%1+1)%1,l=-(a*.05+b*.065),A=((Math.atan2(b,a)+1.57)/TAU_+1)%1;let n=l>.35?2:l>-.3?1:0;if(u<.5&&v<.5)n++;else if(u>.5&&v>.5)n--;if(r>12.2)n=u<.5?3:1;q.push(r<9.9?C.face[r>9.2?0:l>.28?3:l>-.3?2:1]:A<empty?(u<.5&&v<.5?C.cream[1]:C.cream[0]):C.seed[Math.max(0,Math.min(3,n))]);o.push(q)}T.part(o,1);
      // the face stays typed: it only slides over the disc
      const F=FACE[face],sq=Math.max(.5,Math.abs(cz)),fx=x+st*5,fy=y-sp*5,f=[];F.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;const X=Math.round(fx+(i-7)*(Math.abs(st)>.6?sq:1)),Y=Math.round(fy+(j-5)*(Math.abs(sp)>.6?.8:1));if(((X-x-st*2)/(11.6*Math.max(.3,Math.abs(ct))))**2+((Y-y)/(11.8*Math.max(.4,cp)))**2<1)f.push([X,Y,FC[c]])}));T.part(f,0)};
    const calyx=()=>{for(let i=0;i<9;i++){const a=i/9*TAU_+.3,q=pr(Math.cos(a)*9,Math.sin(a)*9,-2);leaf(T,q,a*57.3+(ct<0?180-2*a*57.3:0),7,2.6,0,C.leaf,1)}T.blob([[x-st*3,y+sp*2,10*Math.max(.45,Math.abs(cz)),10.4,C.leaf]],1)};
    if(back){petals();calyx()}else if(shut){const o=[];for(let t=0;t<=1;t+=.012){const w=12*Math.pow(Math.sin(Math.min(1,t*.8+.2)*3.1416),.7)*(t>.8?.9:1),Y=y+13-t*33;for(let d=-w;d<=w;d+=.5){const m=d/w,tw=((m*2.2+t*1.5+9)%1);o.push([x+d+t*t*2.5,Y,C.gold[Math.max(0,Math.min(3,(m<-.4?3:m<.25?2:1)-(tw<.16?1:0)))]])}}T.part(o,1);
      for(const i of[-3,3,-2,2,-1,1,0])leaf(T,[x+i*2.6,y+13],-90+i*17,25-Math.abs(i)*1.6,4.4,i*-15,i<0?C.leaf:i?['#0a2c34','#16603f','#3a9444','#86d050']:C.leaf,1);petals()}else{petals();disc()}
    // a crown of glass
    if(crown){const q=back?pr(0,-10,0):pr(0,-13,3),X=Math.round(q[0]),Y=Math.round(q[1]);T.map(['..w.....w.....w..','..a.....r.....a..','.abw...rRr...abw.','.abba.abrba.abba.','.abbbabbbbbabbba.','..abwbbabbbabba..','..arrabbwrrbarrd.','..aabbbbbbbbbbd..','...ddaaaaaaaad...'],{w:C.glass[3],a:C.glass[1],b:C.glass[2],d:C.glass[0],r:C.ruby[1],R:C.ruby[3]},X-8,Y-8,1)}
  }
  function draw(p){
    const{wx,wy,lean,nx,ny,ha,hb,ea,eb,ga,gb,fa,fb,sw,sl,walk,train,lift,gone}=p,S=bossSheet();if(gone)return S.done();
    const X=X0,G=G0,W=[X+3+wx,G-36+wy],r=rad(lean),cr=Math.cos(r),sr=Math.sin(r),at=(x,y)=>[W[0]+x*cr-y*sr,W[1]+x*sr+y*cr],P=(x,y,q)=>[...at(x,y),q];
    // the train: roots, thick as arms where they leave her, thin as string at the end
    const RT=[[12,-8,30,-20,46,-3,5.4],[13,-3,27,-9,38,1,4.8],[8,0,18,-1,28,2,3.8],[-12,-2,-22,-1,-31,2,3.2],[-5,0,-11,2,-18,3,2.6]];
    RT.forEach(([a,b,c,d,e,f,w],i)=>{const o=[],k=train,q=Math.sin(walk+i*1.7);for(let t=0;t<=1.001;t+=.1){const u=1-t,x=(u*u*a+2*u*t*c+t*t*e)*k,y=u*u*b+2*u*t*d+t*t*f-Math.max(0,q)*t*(1-t)*8+Math.sin(t*7+i)*1.3*t;o.push([X+3+wx*(1-t)+x,Math.min(G+1.4,G+y),Math.max(.8,w*(1-t*.82))])}tube(S,o,C.root,1,(x,y,n,t)=>(t*13+n)%2.2<.5?C.root[Math.max(0,n-1)]:null)});
    if(train>.9)for(const[a,b,g]of[[27,-13,-50],[22,-13,-105],[36,-6,-40],[-20,-2,-120]])leaf(S,[X+3+a,G+b+1],g,7,2.6,20);
    // far arm
    const arm=(sh,h,e,g,f,far)=>{const H=[X+h[0],G+h[1]],q=knee(sh,H,15,16,e),J=far?[C.stem[0],C.stem[0],C.stem[1],C.stem[2]]:C.stem,L=far?[C.leaf[0],C.leaf[0],C.leaf[1],C.leaf[2]]:C.leaf;
      const hang=90+cl((q[0]-H[0])*-.5,-24,24)+sl;leaf(S,[mix(q[0],H[0],.35),mix(q[1],H[1],.35)],hang,23,6.4,far?-14:16,L);
      tube(S,[[...sh,2.6],[...q,2.1],[...H,1.7]],J,1);
      leaf(S,[sh[0],sh[1]-2],Math.atan2(q[1]-sh[1],q[0]-sh[0])*57.3,14,5.4,0,L);
      S.blob([[mix(q[0],H[0],.82),mix(q[1],H[1],.82),2.9,2.9,far?C.amber:C.gold]],1);
      const a=rad(g);for(let i=-1;i<=2;i++){const b=a+(i-.4)*f;S.limb([H[0]+Math.cos(a)*1.5,H[1]+Math.sin(a)*1.5],[H[0]+Math.cos(b)*(i===2?5:7),H[1]+Math.sin(b)*(i===2?5:7)],1.7,1.1,J,i===-1?1:0)}S.blob([[...H,2.6,2.6,J]],0)};
    arm(at(3,-10),hb,eb,gb,fb,1);
    // the gown: rows of petals, the long ones underneath
    const hem=G-1-lift,skirt=(n,y0,w0,y1,w1,W_,R,off)=>{const L=[];for(let i=0;i<n;i++){const v=(i+.5+off)/n*2-1,a=[mix(W[0],X+3,(y0-W[1])/36)+v*w0,y0],b=[X+4+v*w1+sw*(y1-W[1])/36*(1-.2*Math.abs(v)),y1-Math.abs(v)*Math.abs(v)*3];L.push([Math.abs(v),a,b,v])}L.sort((a,b)=>b[0]-a[0]);
      for(const[,a,b,v]of L){const o=[],N=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<=1;t+=.5/N){const w=t<.6?W_*(.55+.45*Math.sin(t/.6*1.57)):W_*Math.pow(1-(t-.6)/.4,.5),bx=mix(a[0],b[0],t)+v*Math.sin(t*3.14)*3.5,by=mix(a[1],b[1],t);for(let d=-w;d<=w;d+=.5){const m=d/w,c=v*.9+m*.55;let k=c<-.55?3:c<-.02?2:c<.62?1:0;if(Math.abs(m)<.16&&t>.15&&t<.85)k--;if(t>.9)k++;if(t<.16)k--;o.push([bx+d,by,R[Math.max(0,Math.min(3,k))]])}}S.part(o,1)}};
    {const o=[];for(let y=W[1];y<=hem-3;y++){const u=(y-W[1])/36,w=5+u*13;for(let x=-w;x<=w;x++)o.push([mix(W[0],X+4,u)+x+sw*u,y,C.wine[x<0?1:0]])}S.part(o,1)}
    skirt(8,W[1]+14,10,hem,22,4.6,C.wine,0);skirt(7,W[1]+6,7,W[1]+25-lift*.6,17,4.5,C.fire,0);skirt(6,W[1]+1,3.6,W[1]+14-lift*.3,11,4.2,C.gold,0);
    // bodice, laced, with a sash and a dewdrop
    tube(S,[P(0,2,5),P(-.4,-4,4.4),P(-1.2,-9,6),P(-1.6,-11,5)],['#1f7a48','#3f9a3e','#86d050','#e0f890'],1);
    {const o=[];for(let i=0;i<4;i++){const a=at(-3.4,-1.6-i*2.4),b=at(-.4,-2.8-i*2.4);for(let u=0;u<=1;u+=.2)o.push([mix(a[0],b[0],u),mix(a[1],b[1],u),C.gold[3]],[mix(a[0],b[0],u),mix(b[1],a[1],u),C.gold[2]])}S.part(o,0)}
    tube(S,[P(-5,2,2),P(5,1,2)],C.gold,1);S.blob([[...at(-3,2),2.6,2.6,C.ruby]],1);
    // neck, ruff and head
    const n=at(-1.6,-13),hd=[n[0]-2+nx,n[1]-17+ny];
    const beh=Math.cos(p.th)<0;const neck=()=>{tube(S,[[n[0],n[1]+3,2.8],[mix(n[0],hd[0],.5)+1,mix(n[1],hd[1],.45),2.5],[hd[0],hd[1]+4,2.3]],C.stem,1);for(let i=0;i<7;i++)leaf(S,[n[0]+(i-3)*1.3,n[1]+2.5],(i-3)*25+90,6.4,2,0,i%2?C.stem:C.leaf)};
    if(!beh)neck();
    head(S,hd[0],hd[1],p);if(beh){tube(S,[[n[0],n[1]+3,2.8],[hd[0]+2,hd[1]+9,2.5],[hd[0]-Math.sin(p.th)*3,hd[1]+3,2.6]],C.stem,1);for(let i=0;i<7;i++)leaf(S,[n[0]+(i-3)*1.5,n[1]+2],(i-3)*24+90,9,2.7,0,i%2?C.stem:C.leaf)}
    arm(at(-5,-9),ha,ea,ga,fa,0);
    return clipGround(S,G0+2).done();
  }
  const BASE={dx:0,y:0,wx:0,wy:0,lean:0,nx:0,ny:0,ha:[-22,-30],hb:[19,-32],ea:1,eb:-1,ga:150,gb:40,fa:.4,fb:.4,sw:0,sl:0,walk:0,train:1,lift:0,gone:0,th:-.3,ph:0,roll:0,e:4,glow:0,face:'calm',lost:0,empty:0,droop:0,crown:1,wave:0,size:1};
  const headAt=q=>{const r=rad(q.lean||0),c=Math.cos(r),n=Math.sin(r);return[X0+3+(q.wx||0)-1.6*c+13*n-2+(q.nx||0),G0-36+(q.wy||0)-1.6*n-13*c-17+(q.ny||0)]};
  const CLASP={ha:[-9,-40],hb:[7,-39],ga:-60,gb:-120,fa:.1,fb:.1,eb:-1},BUD={e:118,crown:0,face:'bask',th:-.15,...CLASP},WIDE={ha:[-31,-56],hb:[31,-55],ga:-150,gb:-30,fa:.5,fb:.5,ea:1,eb:-1};
  const DRINK={ph:.8,th:.25,face:'bask',ha:[-28,-60],hb:[28,-60],ga:-115,gb:-65,fa:.5,fb:.5,lean:3,ny:3},SHOOT={th:-.62,ph:-.1,face:'shout',lean:-14,wx:-5,nx:-6,ny:3,e:38,ha:[-33,-38],hb:[27,-46],ga:170,gb:-20,fa:.5,fb:.5,glow:1,sw:7,sl:16};
  const HIPS={ha:[-15,-36],hb:[16,-36],ea:1,eb:-1,ga:20,gb:160,fa:.1,fb:.1},HIT={dx:7,lean:15,e:-48,th:.75,face:'hurt',lost:3,sw:9,sl:26,ha:[-30,-58],hb:[24,-62],ga:-140,gb:-50,wy:2};
  const RUN={train:-1,th:.95,ph:.1,lean:13,lift:8,ha:[-20,-26],hb:[20,-27],ga:60,gb:120,fa:.1,fb:.1,eb:-1,face:'wide',sw:-5,sl:24};
  MONSTERS.sunflower=boss4(draw,BASE,{
    arrive:[[{gone:1,size:.01},3],[(k,u)=>({...BUD,dx:72*Math.pow(1-u,1.6),y:Math.abs(Math.sin(k*.5))*1.2,walk:k*.5,sw:7*(1-u)+2,lean:-4,wave:k*.2}),21,1],[{...BUD,sw:-5,lean:3},3,3,'out'],[{...BUD,wy:3,sw:2,nod:0},5,4],
      [k=>({...WIDE,face:k<9?'bask':'calm',th:-.15,wy:-1,glow:0,crown:k>7?1:0,e:f=>mix(118,4,ss((k-f*9)/4))}),14,3,'back'],[k=>({...WIDE,glow:k<5?1:0,e:4+wob(k,2),wave:k}),8,2],[{},8,7]],
    idle:[[k=>({wave:k*.15,sw:Math.sin(k*.15),th:-.3,ph:0}),10,1],[(k,u)=>({wave:1.5+k*.15,sw:Math.sin(1.5+k*.15),face:u<.12?'wide':'bask',th:-.3+1.05*ss(u*1.15),ph:.62*ss(u*2),nx:3*u,lean:4*u,ha:[-22+6*u,-30-10*u],ga:150-150*u,hb:[19+5*u,-32-14*u],gb:40-80*u,wy:-1.5*u}),32,1],[k=>({wave:6.3+k*.1,face:'bask',th:.75+Math.sin(k*.2)*.04,ph:.62,nx:3,lean:4,ha:[-16,-40],ga:0,hb:[24,-46],gb:-40,wy:-1.5+Math.sin(k*.3)*.6}),10,1],
      [{wave:7.3,face:'wide',th:.3,ph:.2,nx:1,ha:[-18,-36],hb:[21,-38],gb:0},4,3],[{wave:7.6,face:'wide',th:-.45,nx:-2,lean:-3,ha:[-20,-32]},5,3],[k=>({wave:7.6+k*.25,sw:Math.sin(k*.25),ha:[-13,-46],ga:-70+wob(k,8),fa:.2,face:'calm',th:-.3,nod:0,lean:2,ny:-1}),13,5],[{wave:TAU_*2},10,8]],
    beam:[[{wy:4,ny:3,face:'bask',th:.1,ph:-.2,...CLASP,sw:-2},5,4],[k=>({...DRINK,glow:0,wave:k}),4,3,'back'],[(k,u)=>({...DRINK,glow:u*1.05,wave:k*1.3,ny:3-u*2+(k%2?.5:0),e:4-8*u,wy:-u*2}),19,1],[k=>({glow:1,e:-10,th:.35,ph:.1,face:'fierce',lean:12,wx:4,ny:-1,ha:[-14,-44],hb:[24,-50],ga:200,gb:-40,sw:-6,sl:-12,wave:k}),6,3],[k=>({...SHOOT,dx:k%2,wave:k*2}),14,1],[{face:'puff',ph:-.45,th:-.4,droop:.75,e:-5,lean:-7,ny:4,ha:[-19,-24],hb:[17,-25],ga:100,gb:80,wy:3},6,4],[k=>({face:'calm',droop:0,ha:[-15,-47],ga:-60+(k%4<2?26:-14),fa:.6,th:-.25,ny:-1,lean:2,glow:0}),8,4],[{},7,6]],
    seeds:[[{...HIPS,lean:-7,wy:4,ny:3,face:'wide',ph:-.2},4,3],[{...HIPS,lean:8,ny:-1,ph:.2,face:'puff',e:12,wy:-1},4,3,'back'],[(k,u)=>({...HIPS,lean:7+(k%2),ny:-1,ph:.12,face:'puff',roll:u*TAU_/15*4,e:10+(k%2)*5,empty:u*1.05,wy:-1}),20,1],[{...HIPS,empty:1.05,face:'fierce',lean:11,wx:3,ha:[-8,-60],ga:-70,fa:.05,th:-.1,e:-6},6,4],[k=>({hb:HIPS.hb,gb:160,eb:-1,empty:1.05,face:'shout',lean:-13,wx:-4,nx:-3,ny:2,ha:[-37,-42],ga:174,fa:.03,th:-.6,e:14,sw:6,sl:14}),14,2,'back'],[(k,u)=>({hb:HIPS.hb,gb:160,eb:-1,empty:Math.max(0,1.05-u*1.1),face:'calm',ha:[-14,-41],ga:-90,fa:.04,th:-.3,ny:1}),9,4],[{},7,6]],
    hurt:[[HIT,6,1],[{...HIT,dx:2,lean:-4,e:14,th:-.2,lost:0,sw:-5,sl:-8,face:'wide',ha:[-24,-34],hb:[20,-34],ga:150,gb:40},4,2],[{lean:1,e:0},3,3]],
    escape:[[{...HIT,lost:4},6,1],[{face:'sad',droop:1,ph:-.45,ny:6,wy:5,lean:-6,ha:[-17,-22],hb:[15,-22],ga:95,gb:85,lost:4},13,6],[{face:'wide',droop:.4,th:-.1,ny:1,ha:[-18,-26],hb:[16,-28],lost:4},4,2],[{face:'wide',droop:0,th:.95,ph:.3,ny:-1,lean:5,ha:[-14,-40],hb:[30,-52],ga:-40,gb:-20,fb:.5,eb:-1,lost:4},8,3,'back'],[{...RUN,face:'bask',lean:-8,wy:4,dx:-5,lost:4,train:-.6},6,4],
      [(k,u)=>({...RUN,dx:-5+122*Math.pow(u,1.25),y:Math.abs(Math.sin(k*.75))*3.4,walk:k*1.5,lost:4,sw:-6+Math.sin(k*.75)*2,wave:k}),26,1],[{gone:1,size:.01},1]]
  },{hits:{beam:36,seeds:39},shake:{beam:36},gone:66});
  const M=MONSTERS.sunflower;M.base=BASE;M.len=M.moves.idle.reduce((a,q)=>a+q[1],0);

  // sunlight through the roof, and the warm place where it lands
  const DAY=['#ffe9a0','#fff6cc','#fff0b4'],DUSK=['#ff9a5c','#ffd09a','#ffbe80'];
  const shaft=(p,gx,w,on,R=DAY)=>{if(on<=0)return;const T=on>=1?2:3;for(let y=0;y<95;y++){const u=y/95,c=gx+30*(1-u),h=w*(.5+.5*u);for(let x=Math.ceil(c-h);x<=c+h;x++){const e=Math.abs(x-c)/h,i=(x+y*2)%4,bright=(Math.floor((x-c)/h*4+9)%3)===0;if(e>.86?((x+y)%4===0):bright?(x+y)%2===0:(i===0&&(on>=1||y%2)))p(x,y,R[bright?1:0])}}
    for(let y=94;y<107;y++){const v=(y-99)/6.6,h=w*1.25*Math.sqrt(Math.max(0,1-v*v));for(let x=Math.ceil(gx-h);x<=gx+h;x++){const e=Math.abs(x-gx)/h;if(on<1&&(x+y)%2)continue;if(e<.86||(x+y)%2===0)p(x,y,R[e<.6?1:2])}}};
  const sunX=q=>X0+36*ss((q-10)/26)-36*ss((q-56)/22);
  BOSS_BACK.sunflower=function(p,mv,k){
    if(mv==='idle')shaft(p,sunX(k%M.len),26,1);
    else if(mv==='arrive'){const u=cl((k-3)/21);shaft(p,X0+72*Math.pow(1-u,1.6),26,k<2?.5:1)}
    else if(mv==='beam'){shaft(p,X0,k>6&&k<34?31:26,1);if(k>8&&k<29)shaft(p,X0+1,15,1,['#ffffff','#ffffff','#fff6cc'])}
    else if(mv==='escape'){const u=cl((k-19)/40);shaft(p,X0+130*u*u,26,1,k<9?DAY:DUSK)}
    else shaft(p,X0,26,1)};
  // one seed, striped, with a point; ang is the way it flies
  const seed=(p,x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);for(let t=-3.4;t<=3.4;t+=.5){const w=t>0?2*(1-t/3.8):2*Math.sqrt(1-(t/3.6)**2);for(let d=-w-1;d<=w+1;d+=.5)if(Math.abs(d)>w)p(x+c*t-s*d,y+s*t+c*d,C.ink)}for(let t=-3.2;t<=3.2;t+=.5){const w=t>0?2*(1-t/3.8):2*Math.sqrt(1-(t/3.6)**2);for(let d=-w;d<=w;d+=.5)p(x+c*t-s*d,y+s*t+c*d,Math.abs(d)<.6?'#3a2438':d<0?'#fff8e4':'#cbb8ac')}};
  const petal=(p,x,y,a,k)=>{const f=Math.cos(k*.5);for(let t=-5;t<=5;t+=.5){const w=2.4*(1-(t/5.4)**2)*Math.max(.35,Math.abs(f));for(let d=-w;d<=w;d+=.5)p(x+Math.cos(a)*t-Math.sin(a)*d,y+Math.sin(a)*t+Math.cos(a)*d,d<-.4?C.gold[3]:Math.abs(d)<.5?C.gold[2]:C.gold[1])}};
  const petals=(p,k,x,y,n,seed_,sp=4)=>{for(let i=0;i<n;i++){const q=j=>fxRand(i+seed_*31,j),a=-.2-q(1)*2.6,v=sp*(.6+q(2)*.7),m=Math.min(k,8),X=x+Math.cos(a)*v*m+Math.sin(k*.35+i*2)*3,Y=Math.min(GY+3+i%3,y+Math.sin(a)*v*m*.6+Math.max(0,k-3)*(1.3+q(3)));if(k<0||k>34+i%6)continue;petal(p,X,Y,Y>=GY+3?.1*i:q(4)*6+k*.18,Y>=GY+3?0:k+i*3)}};
  const SPR=[['.g.'],['g.g','.g.'],['yy.','yoy','.yy','.g.','gg.','.g.'],['.y.y.','yyoyy','.ooo.','yyoyy','.y.y.','..g..','gg.gg','.ggg.','..g..']];
  const sprout=(p,x,y,n,w=0)=>{const a=SPR[Math.max(0,Math.min(3,n))];a.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(Math.round(x+i-r.length/2+(j<5&&n>2?w:0)),y-a.length+1+j,{g:C.leaf[j<a.length-2?2:1],y:C.gold[2],o:C.seed[2]}[c])}))};
  // the small one that stays
  const BABY=['...y.y.y...','.yyYyYyYyy.','..yyYYYyy..','.yYffffFYy.','yyffkffkFyy','.yYffffFYy.','yyYpfkfpYyy','..yyfffyy..','.yyYyYyYyy.','...y.y.y...'];
  BOSS_FX.sunflower=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=X0,LG=[C.gold[1],C.gold[2],C.gold[3],'#ffffff'];
    const motes=(q,n,X,Y,R,sd)=>{for(let i=0;i<n;i++){const t=(q*.075+fxRand(i,sd))%1,a=fxRand(i,sd+1)*6.283,r=R*(1-t),b=.6*Math.sin(t*3)+a;const px=X+Math.cos(b)*r*1.2,py=Y+Math.sin(b)*r*.8;p(px,py,'#ffffff');if(t<.75){p(px+1,py,C.lit[1]);p(px,py+1,C.lit[1])}for(let j=1;j<4;j++)if((j+i)%2)p(px+Math.cos(b)*j*2,py+Math.sin(b)*j*1.4,C.lit[2])}};
    // dust, always, in the light
    if(mv!=='escape'||k<60){const c=mv==='idle'?sunX(k%M.len):x;if(mv!=='arrive'||k>26)for(let i=0;i<9;i++){const q=mv==='idle'?k%M.len/M.len:k*.012,u=(fxRand(i,2)+q)%1,Y=8+fxRand(i,3)*76-u*0,X=c+30*(1-Y/95)+(fxRand(i,4)-.5)*34+Math.sin(u*TAU_+i)*4;if(Math.sin(u*TAU_*2+i)>-.2)p(X,Y+Math.cos(u*TAU_)*4,'#fffbe0')}}
    if(mv==='arrive'){for(let i=0;i<7;i++)puff(p,k-5-i*3,x+66-i*9,GY,6,BC.snow,i);
      if(k>=32&&k<46){const h=headAt(BASE),t=(k-32)/9*TAU_-1.57;for(let i=0;i<9;i++)if(k<43)star(p,1,h[0]+Math.cos(t)*24,h[1]+Math.sin(t)*22,7,LG)}
      const h=headAt(BASE);star(p,k-46,h[0],h[1],27,LG,.4);ring(p,k-46,h[0],h[1],14,62,LG,1,9);bits(p,k-46,h[0],h[1],36,LG,{sp:5,up:1,life:18,seed:4});petals(p,k-46,h[0],h[1],7,5,4.6);glint(p,k-47,h[0]-6,h[1]-16,6,C.glass);
      // where she stops, the snow gives up
      for(let i=0;i<9;i++){const X=x-34+i*8.4+fxRand(i,8)*4,q=k-44-i%4*2;if(q>=0&&k<60)sprout(p,X,GY+7+i%3*2,k>55?1:Math.min(3,q>>1),q>>2&1)}}
    if(mv==='beam'){const h=headAt(DRINK);if(k>=5&&k<28){motes(k,k<12?10:20,h[0],h[1],64,20);if(k%5===0)ring(p,1,h[0],h[1],34,30,LG,1,6)}
      // each quarter of the ring rings
      for(const t of[14,19,24])glint(p,k-t,h[0]+Math.cos((t-9)/19*TAU_-1.57)*26,h[1]+Math.sin((t-9)/19*TAU_-1.57)*22,5,C.lit);
      ring(p,k-28,h[0]+4,h[1],30,8,LG,1,5);star(p,k-29,h[0]+4,h[1],22,LG,.3);
      const TX=q=>q<4?mix(84,HX,q/4):mix(HX,-14,ss((q-5)/9));
      if(k>=34&&k<48){const q=k-34,o=headAt(SHOOT),ax=o[0]-9,ay=o[1]+3,bx=TX(q),by=GY+3,L=Math.hypot(bx-ax,by-ay),c=(bx-ax)/L,s=(by-ay)/L,w0=q<1?3:q<11?8+(q%2):Math.max(1.5,8-(q-10)*2.4);
        const B=['#e8600c','#ff9a1c','#ffd640','#fff6a0','#ffffff'];for(let t=0;t<=L+3;t+=.5){const w=w0*(.55+.45*Math.min(1,t/22))+Math.sin(t*.35-k*2)*1.1;for(let d=-w;d<=w;d+=.6){const e=Math.abs(d)/w,sp=Math.sin(t*.22-k*1.9+d*.42)>.55;if(e>.9&&(Math.round(t)+k)%3===0)continue;p(ax+c*t-s*d,ay+s*t+c*d,B[e>.84?0:e>.66?1:e>.44?(sp?3:2):sp?4:e>.2?3:4])}}
        star(p,q%2,ax,ay,17,LG,q*.3);
        for(let i=0;i<26;i++){const a=3.14+i/25*3.14,R=(12+fxRand(i,q)*11)*(w0/8);for(let e=R*.35;e<R;e+=.8)p(bx+Math.cos(a)*e*1.3,by+Math.sin(a)*e,B[e>R*.8?1:e>R*.6?2:4])}bits(p,q%5,bx,by-3,10,LG,{sp:4,up:2,seed:q,life:9})}
      for(let i=0;i<4;i++){puff(p,k-36-i*2,84-i*22,GY,10,BC.snow,i+3)}
      star(p,k-36,HX+3,GY-20,24,LG,.4);
      // it was warm: what was asleep under the snow wakes up behind it
      for(let i=0;i<15;i++){const X=88-i*6.6+fxRand(i,8)*4,q=k-36-Math.floor(i*.75);if(q>=0&&k<76+i%4)sprout(p,X,GY+3+(i*5)%8,k>72?1:k>70?2:Math.min(3,q>>1),Math.round(Math.sin(k*.3+i)))}
      for(let i=0;i<3;i++)puff(p,k-48-i*3,headAt(SHOOT)[0]-10-i*3,headAt(SHOOT)[1]-i*6,5,BC.snow,i+9)}
    if(mv==='seeds'){const N=30,CX=80,CY=39,FIRE=34,h=headAt({...BASE,lean:7,ny:-1});for(let i=0;i<N;i++){const t0=9+i*.62,q=k-t0;if(q<0)continue;const R=5.1*Math.sqrt(i+.6),A=i*2.39996+k*.05,pull=k<30?1:k<FIRE?1-ss((k-30)/4)*.28:.72,wx=CX+Math.cos(A)*R*pull,wy=CY+Math.sin(A)*R*pull;const go=FIRE+(N-1-i)*.4,fl=k-go;
        const a0=(i/N)*TAU_-1.57;if(q<7&&fl<0){const u=ss(q/6),sx=h[0]+Math.cos(a0)*11,sy=h[1]+Math.sin(a0)*11,X=mix(sx,wx,u),Y=mix(sy,wy,u)-Math.sin(u*3.14)*12;seed(p,X,Y,Math.atan2(wy-sy,wx-sx)+q*.9);if(q<1.2)star(p,0,sx,sy,5,LG)}
        else if(fl<0)seed(p,wx,wy,A);
        else{const tx=HX+(fxRand(i,5)-.5)*22,ty=GY-14+(fxRand(i,6)-.5)*30,u=fl/4.6;if(u<1){const X=mix(wx,tx,u),Y=mix(wy,ty,u*u*.35+u*.65),a=Math.atan2(ty-wy,tx-wx);for(let j=4;j<17;j++)if((j+i)%3)p(X-Math.cos(a)*j,Y-Math.sin(a)*j,j<8?'#ffffff':j<13?C.gold[3]:C.gold[2]);seed(p,X,Y,a)}
          else{const b=fl-4.6,vx=(fxRand(i,7)-.35)*4.2,X=tx+vx*Math.min(b,9),Y=Math.min(GY+2+i%5,ty-3.6*b*fxRand(i,9)*1.4+b*b*.42);if(b<17-(i%4))seed(p,X,Y,Y>=GY+2?i:b*.9+i);if(b<2)star(p,b|0,tx,ty,8,LG,i)}}}
      ring(p,k-30,CX,CY,30,20,LG,1,4);star(p,k-39,HX+4,GY-18,17,LG);glint(p,k-34,x-44,GY-42,6,C.lit)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<48){const h=headAt(BASE);petals(p,k,h[0]+4,h[1],mv==='escape'?11:8,mv==='escape'?8:3,5);star(p,k,h[0]-8,h[1]+8,14,LG);bits(p,k,h[0],h[1]+4,14,[C.seed[1],C.seed[3],C.gold[2],C.gold[3]],{sp:4,seed:2})}
    if(mv==='stun'&&k>5&&k<24){const h=headAt(BASE);for(let i=0;i<4;i++){const a=k*.3+i*1.571;if(Math.sin(a)>-.9)sprout(p,h[0]+Math.cos(a)*27,h[1]-14+Math.sin(a)*5,3)}}
    if(mv==='escape'){for(let i=0;i<8;i++)puff(p,k-39-i*3,x-6+i*14,GY,7,BC.snow,i+2);bits(p,k-38,x-8,GY,14,BC.snow,{sp:4,seed:6});
      if(k>=46){const q=k-46,X=x-20,hgt=Math.round(16*ss(q/6)+Math.max(0,3*Math.sin(cl((q-3)/6)*3.14))),lk=k>60?1:0,sw=Math.round(Math.sin(k*.18)*1.4);if(q<9)puff(p,q,X,GY,7,BC.snow,4);
        for(let i=0;i<hgt;i++){const c=Math.round(sw*i/16);p(X+c,GY+3-i,C.stem[2]);p(X+c+1,GY+3-i,C.stem[1]);p(X+c-1,GY+3-i,C.ink);p(X+c+2,GY+3-i,C.ink)}
        if(hgt>9){const wv=k>54?Math.round(Math.sin(k*.7)*2):0;for(const[z,y0,w]of[[-1,-7,0],[1,-8,wv]])for(let i=1;i<8;i++){const t=1.6*Math.sin(i/8*3.14);for(let d=-t;d<=t+.4;d++)p(X+z*(i+1),GY+3+y0-Math.round(i*(.3+(w+1)*.22))+d,C.leaf[d<0?3:d<1?2:1])}
          const HY=GY+3-hgt-7;BABY.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;let ch=c;const X_=X+sw+i-5;p(X_,HY+j,{y:C.gold[1],Y:C.gold[2],f:C.face[2],F:C.face[1],k:C.face[2],p:C.face[2]}[ch])}));const ex=X+sw+(lk?1:-1);for(const e of[-2,2]){p(ex+e,HY+4,C.ink);p(ex+e,HY+5,k%40<2?C.face[2]:C.ink);p(ex+e+(e<0?-1:1),HY+6,'#ff9a6a')}p(ex-1,HY+6,C.ink);p(ex,HY+7,C.ink);p(ex+1,HY+6,C.ink)}}}
  };
}
