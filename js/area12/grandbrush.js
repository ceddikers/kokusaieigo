'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The master of the great brush. He is the brush: the handle is his hat, and the hair is his beard, and he stands on the end of it. He has
// written with nothing else for three hundred years. What he writes is so well written that it becomes the thing itself.
// arrive: he comes in on the tip of his beard like a skater and leaves one long line on the snow. A turn, a stop. One eye opens.
// idle:   he strokes his beard, slowly, as wise men do. It is full of ink. He looks at his hand. Nobody saw that.
// fire:   he leaps up and writes 火 in the air, four strokes. He claps. The letter burns, and it has two legs. (So does the end of his beard. Burn, that is.)
// mount:  he writes 山 over your head, three strokes, and it is a mountain. A mountain cannot hang in the air. He points down.
// hurt:   every hair stands out, like a brush that has been to school for six years.
// escape: he draws a circle round himself in one go, and it closes, and it is only a dot, and the dot falls. Plip.
{
  const C={hair:['#8c7c9c','#cfc2c8','#f4ead8','#ffffff'],ink:['#0a0a1a','#181c34','#303a5c','#7484ac'],mid:['#4c4c68','#747690','#a4a4b4','#d0ccd0'],skin:['#a45c3c','#dc9460','#f8c48c','#ffe4b8'],nose:['#a8443c','#e07858','#ffa884','#ffd8c0'],lac:['#1c0c18','#5c1424','#a42430','#e8604c'],gold:['#8a5010','#d89828','#ffd85c','#fff8c4'],horn:['#6c4c38','#b48c5c','#e8cc94','#fff4d4'],ind:['#141a48','#263a80','#4468b8','#8cb4ec'],ver:['#8c1c20','#d83c28','#ff7048','#ffb088'],line:'#1a1020',fire:['#7c1020','#e03c14','#ff9420','#ffdc50','#fffbd0']};
  const G=BG_,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const kept={},keep=(id,f)=>kept[id]||(kept[id]=f());
  const tube=(T,P,ramp,sep,paint)=>{const o=new Map();for(let j=0;j<P.length-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,L=Math.sqrt(l2),w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=(y+80)*600+x+100,q=o.get(k);if(q&&q[3]<=d)continue;const l=-.45*ex-.68*ey+.58*Math.sqrt(1-d),n=l>.82?3:l>.34?2:l>-.08?1:0;o.set(k,[x,y,paint&&paint(x,y,n,(j+t)/(P.length-1),(ey*dx-ex*dy)/L)||ramp[n],d])}}
    T.part([...o.values()],sep)};
  const EK={k:C.line,w:'#ffffff',b:'#3c2c50'};
  const EYE={calm:['.......','.......','kkkkkkk','.kwkkw.','..wkkw.','.......'],shut:['.......','.......','k.....k','kk...kk','.kkkkk.','.......'],see:['.kkkkk.','kwwwwwk','kwkkwwk','kwkkwwk','.kwwwk.','..kkk..'],wide:['.kkkkk.','kwwwwwk','kwwwwwk','kwwkwwk','kwwwwwk','.kkkkk.'],down:['.......','kkkkkkk','kwwwwwk','kwwkkwk','.kwkkk.','..kkk..'],side:['.......','kkkkkkk','kwwwkkk','kwwwkkk','.kwwwk.','.......'],left:['.......','kkkkkkk','kkkwwwk','kkkwwwk','.kwwwk.','.......'],angry:['kkk....','kkkkkk.','kwwkkkk','kwkkwwk','.kwwwk.','..kkk..'],hurt:['kk.....','.kkk...','...kkk.','...kkk.','.kkk...','kk.....']};
  // ---- handle, ferrule, wild hair, face: one stamp, the middle of the face at (46,46)
  const HX_=46,HY_=46,head=(eye,brow,mouth,wild)=>keep(['h',eye,brow,mouth,wild].join(),()=>{const T=pxSheet(92,78),x=HX_,y=HY_;
    // the hair at the sides, that has never listened to a comb
    for(const[a,b,l,w,g]of[[-9,-9,22,8,196],[-10,-5,24,8,176],[-10,1,21,8,156],[-8,-11,16,7,222],[9,-9,22,8,-16],[10,-5,24,8,4],[10,1,21,8,24],[8,-11,16,7,-42]])T.shard(x+a,y+b,l+wild*3+(fxRand(l+b+20,wild+2)*3),w,g+(a<0?1:-1)*wild*8+(fxRand(b+20,7)*8-4),C.hair,1);
    // handle: red lacquer, gold letters nobody can read any more
    pxPoly(T,[[x-5.4,y-39],[x+5.4,y-39],[x+6,y-19],[x-6,y-19]],(a,b)=>{const u=a-x;return C.lac[u<-3?3:u<0?2:u<3.4?1:0]},1);
    for(const[a,b]of[[-1,-35],[0,-35],[1,-35],[0,-34],[0,-33],[-1,-32],[1,-32],[-1,-29],[0,-29],[1,-29],[-1,-28],[1,-28],[0,-27],[-1,-26],[0,-26],[1,-26],[0,-23],[-1,-22],[0,-22],[1,-22]])T.part([[x+a,y+b,C.gold[2]]],0);
    pxPoly(T,[[x-7,y-42],[x+7,y-42],[x+6.4,y-38],[x-6.4,y-38]],(a,b)=>C.gold[a<x-3?3:a<x+2?2:1],1);T.blob([[x,y-42.6,5,2.6,C.gold]],1);
    pxPoly(T,[[x-8,y-21],[x+8,y-21],[x+14,y-11],[x-14,y-11]],(a,b)=>{const u=(a-x)/13;return b<y-19||b>y-13.4?C.gold[u<-.3?3:u<.3?2:1]:C.horn[u<-.45?3:u<.15?2:u<.65?1:0]},1);
    // face
    T.blob([[x,y,14.6,11.6,C.skin],[x-13.4,y+1,3.4,4.4,C.skin,-3],[x+13.4,y+1,3.4,4.4,C.skin,-3]],1);
    for(const[a,b]of[[-4,-9],[-3,-9],[-2,-9],[-1,-9],[0,-9],[1,-9],[2,-9],[3,-9],[-3,-7],[-2,-7],[-1,-7],[0,-7],[1,-7],[2,-7]])T.part([[x+a,y+b,C.skin[1]]],0);
    const L=eye==='one'?EYE.see:EYE[eye],R=/hurt|angry/.test(eye)?L.map(r=>[...r].reverse().join('')):L,one=eye==='one';T.map(one?EYE.shut:L,EK,x-10,y-4);T.map(R,EK,x+3,y-4);
    // brows like two more brushes
    for(const s of[-1,1])for(const[a,l,w,g]of[[2,13,5.4,14],[3,14,5,-8],[4,12,4.4,-26]]){const q=(s<0?180:0)+s*(g-brow*9);T.shard(x+s*a,y-6-Math.max(0,-brow)*1.4+(brow>0?1:0),l,w,q,C.hair,1)}
    if(mouth){T.blob([[x-1,y+10,3.4+mouth*.4,1.8+mouth,['#4c0c20','#4c0c20','#6c1428','#6c1428']]],1)}
    // moustache and nose
    for(const s of[-1,1])for(const[b,l,w,g]of[[6,19,6,26],[7,16,6,46]])T.shard(x+s*1.5,y+b,l,w,(s<0?180:0)+s*(g-mouth*3),C.hair,1);
    T.blob([[x-.5,y+3,4.8,4.2,C.nose]],1);
    return T.done()});
  const turn=(S,g,cx,cy,x,y,a,sep=1)=>{const r=-rad(a),c=Math.cos(r),s=Math.sin(r),o=[],m=Math.ceil(Math.hypot(Math.max(cx,g[0].length-cx),Math.max(cy,g.length-cy)));for(let b=-m;b<=m;b++)for(let d=-m;d<=m;d++){const u=Math.round(cx+d*c-b*s),v=Math.round(cy+d*s+b*c),k=g[v]&&g[v][u];if(k)o.push([x+d,y+b,k])}S.part(o,sep)};
  const RAD=[[0,11.5],[.14,13.4],[.3,14.4],[.46,13.2],[.62,10.4],[.78,6.6],[.92,2.8],[1,.7]],radAt=t=>{for(let i=1;i<RAD.length;i++)if(t<=RAD[i][0])return mix(RAD[i-1][1],RAD[i][1],(t-RAD[i-1][0])/(RAD[i][0]-RAD[i-1][0]));return .7};

  function brushman(S,p){
    const{fx,fy,rot,tip,wet,eye,brow,mouth,wild,fray,lh,rh,sl,thick,black,cord}=p,a=rad(rot),c=Math.cos(a),s=Math.sin(a),tr=(u,v)=>[fx+u*c-v*s,fy+u*s+v*c];
    // sleeves: a stick of an arm, and a whole curtain hanging from it. The hand is at h
    const sleeve=(sd,h,inky)=>{const q=tr(sd*(sd<0?14:11),9),w=h,dx=w[0]-q[0],dy=w[1]-q[1],l=Math.hypot(dx,dy)||1,nx=dx/l,ny=dy/l,drop=22,wd=Math.abs(dx)<14?(14-Math.abs(dx))*.6*(dx<0||sd<0&&dx<4?-1:1):0,b1=[w[0]-nx*3+sl*1.2+wd,w[1]+drop],b0=[q[0]+nx*5+sl*.7,q[1]+13];
      const up=[-ny*sd*4.5,nx*sd*4.5];if(up[1]>0){up[0]*=-1;up[1]*=-1}
      T_hand(w[0]+nx*4,w[1]+ny*4+1,nx,ny,inky,sd);
      pxPoly(S,[[q[0]+up[0],q[1]+up[1]],[w[0]+up[0],w[1]+up[1]],[w[0]+nx*1.5,w[1]+4],b1,[mix(b0[0],b1[0],.5)+sl*.3,mix(b0[1],b1[1],.5)+3],b0],(x,y)=>{const u=((x-q[0])*dx+(y-q[1])*dy)/(l*l),v=y-(q[1]+dy*u);if(u>.86)return C.ver[v<2?3:v<13?2:1];const e=Math.hypot(x-mix(q[0],w[0],.52)-sl*.4,y-mix(q[1],w[1],.52)-8);if(e<4.2&&e>2.6||e<1.2)return C.gold[2];const f=Math.sin(u*9+v*.12);return C.ind[v<0?3:f>.55?1:f<-.8?0:v<6?2:v<15?(sd<0?2:1):1]},1)};
    const T_hand=(x,y,nx,ny,inky,sd)=>{const R=inky?C.ink:C.skin;S.blob([[x,y,inky?4.6:4,inky?4.2:3.6,R],[x+nx*3,y+ny*3,inky?3.2:2.6,2.4,R]],1);if(p.point===1&&sd<0)S.limb([x+nx*2,y+ny*2],[x+nx*9,y+ny*9],2.6,2,C.skin,1);if(inky)S.part([[x-1,y-2,C.ink[3]],[x-2,y-1,C.ink[3]],[x+nx*4,y+ny*4-1,C.ink[3]]],0)};
    sleeve(1,[fx+rh[0],fy+rh[1]],0);
    // the beard: hundreds of hairs, dry at the top, wet and black at the end
    const b0=tr(0,5),b1=tr(0,30),N=16,ax=[];for(let i=0;i<=N;i++){const t=i/N,u=1-t;ax.push([u*u*b0[0]+2*u*t*b1[0]+t*t*tip[0],u*u*b0[1]+2*u*t*b1[1]+t*t*tip[1],Math.max(.7,radAt(t)*thick)])}
    const hue=(n,t,v)=>{const h=Math.floor((v+1)*7.5),z=fxRand(h,31),e=1-wet+(z-.5)*.17+Math.abs(v)*.1,g=((v+1)*7.5)%1<.24?1:0;const m=Math.max(0,n-g);return t>e+.07?C.ink[m]:t>e-.02?C.mid[m]:null};
    if(fray<.15)tube(S,ax,C.hair,1,(x,y,n,t,v)=>{const g=((v+1)*7.5+Math.sin(t*5+v*3)*.4+9)%1<.26?1:0;return hue(n,t,v)||(black?C.ink[n]:C.hair[Math.max(0,n-g)])});
    else{const q=[];for(let i=0;i<19;i++)q.push(i);q.sort((m,n)=>fxRand(m,5)-fxRand(n,5));for(const i of q){const v=(i-9)/9,z=fxRand(i,9),sp=v*78*fray+(z-.5)*26*fray,L=(30+z*16),P=[];let A=Math.atan2(tip[1]-b0[1],tip[0]-b0[0])-rad(sp*.55),X=b0[0]+c*v*-10*-1,Y=b0[1]+s*v*10;A=Math.PI/2+a-rad(sp*.6);for(let j=0;j<=7;j++){P.push([X,Y,3.6*(1-j/8.6)]);X+=Math.cos(A)*L/7;Y+=Math.sin(A)*L/7;A-=rad(sp*.13+(z-.5)*9)}tube(S,P,C.hair,1,(x,y,n,t,w)=>t>1-wet*.8+z*.1?C.ink[n]:t>1-wet*.8-.06?C.mid[n]:null)}}
    // a cord with a tassel from the top of the handle
    {const t0=tr(4,-41),P=[[t0[0],t0[1]]];for(let i=1;i<7;i++)P.push([t0[0]+5+Math.sin(cord+i*.4)*i*.5+i*.6-s*-2,t0[1]+i*3.4]);for(let i=0;i<6;i++)S.limb(P[i],P[i+1],1.8,1.8,C.ver,1);const e=P[6];S.shard(e[0],e[1],9,5,90+Math.sin(cord+3)*8,C.ver,1);S.blob([[e[0],e[1],2.2,2,C.gold]],1)}
    turn(S,head(eye,Math.round(brow),Math.round(mouth),Math.round(wild)),HX_,HY_,fx,fy,rot);
    sleeve(-1,[fx+lh[0],fy+lh[1]],p.inky);
  }
  // ---- one stroke of ink: thick where the brush comes down, thin where it leaves, and broken where the hairs were dry
  const len=P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return L},onP=(P,u)=>{const L=len(P),d=cl(u)*L[L.length-1];let i=1;while(i<L.length-1&&L[i]<d)i++;const t=(d-L[i-1])/(L[i]-L[i-1]||1);return[mix(P[i-1][0],P[i][0],t),mix(P[i-1][1],P[i][1],t)]};
  const stroke=(M,P,w,u,seed,dry=.45,u0=0)=>{const L=len(P),n=L[L.length-1];for(let d=n*u0;d<=n*u;d+=.5){const t=d/n,q=onP(P,t),e=onP(P,Math.min(1,t+.03)),b=onP(P,Math.max(0,t-.03)),l=Math.hypot(e[0]-b[0],e[1]-b[1])||1,nx=-(e[1]-b[1])/l,ny=(e[0]-b[0])/l,h=w*(t<.12?.75+t*3:t<.3?1.1-(t-.12)*1.2:.88)*(t>.72?Math.max(.12,1-(t-.72)/.3):1);
      for(let v=-h;v<=h;v+=.5){const hair=Math.round(v*1.4)+40,run=(t-(1-dry)-fxRand(hair,seed)*dry*.5)/dry;if(run>0&&fxRand(Math.floor(d/3)+hair*17,seed+1)<run*1.3)continue;const X=Math.round(q[0]+nx*v),Y=Math.round(q[1]+ny*v),k=Y*300+X,E=Math.abs(v)/h;const o=M.get(k);if(!o||o[2]>E)M.set(k,[X,Y,E,t])}}};
  const show=(p,M,col,edge)=>{for(const[k,q]of M)for(const d of[-1,1,-300,300])if(!M.has(k+d)&&edge)p(q[0]+(d===1?1:d===-1?-1:0),q[1]+(d===300?1:d===-300?-1:0),edge);for(const q of M.values()){const c=col(q);if(c)p(q[0],q[1],c)}};
  const FI=[[[.2,.3],[.24,.4],[.3,.52]],[[.84,.24],[.78,.36],[.68,.48]],smooth([[.5,.02],[.51,.25],[.46,.5],[.32,.76],[.04,.98]],5),smooth([[.5,.44],[.6,.62],[.76,.82],[1,.97]],5)],YA=[[[.5,.02],[.5,.45],[.5,.9]],[[.12,.36],[.11,.65],[.13,.9],[.5,.93],[.88,.9]],[[.89,.34],[.9,.65],[.88,.97]]];
  const lay=(S,x,y,w,h)=>S.map(P=>P.map(([a,b])=>[x+a*w,y+b*h])),FIRE=lay(FI,74,18,46,46),MT=lay(YA,20,8,50,40);
  // when each stroke is written: [first tick, ticks]
  const FT=[[8,2],[11,2],[14,4],[19,4]],MW=[[9,3],[13,5],[20,3]];
  const penAt=(ST,TT,k)=>{let q=ST[0][0];for(let i=0;i<ST.length;i++){const[t,n]=TT[i];if(k>=t&&k<t+n)return[...onP(ST[i],(k-t+1)/n),1];if(k>=t+n){q=onP(ST[i],1);const nx=ST[i+1];if(nx&&k<TT[i+1][0]){const u=(k-t-n+1)/(TT[i+1][0]-t-n+1);return[mix(q[0],nx[0][0],u),mix(q[1],nx[0][1],u)-5,0]}}}return[...q,0]};

  function draw(p){
    const{gone,circ,cu,sc,dot,oy}=p,S=bossSheet();if(gone)return S.done();
    if(sc>.05){if(sc>.98)brushman(S,p);else{const B=bossSheet();brushman(B,p);const g=B.done(),o=[];for(let y=1;y<111;y++)for(let x=1;x<199;x++){const q=g[Math.round(50+(y-50)/sc)],c=q&&q[Math.round(150+(x-150)/sc)];if(c)o.push([x,y,c])}S.part(o,0)}}
    if(circ>1){const P=[];for(let i=0;i<=40;i++){const a=rad(-100-i*9.2);P.push([150+Math.cos(a)*circ*1.04,50+Math.sin(a)*circ])}const M=new Map();stroke(M,P,Math.max(1.4,Math.min(4.6,circ*.14)),cu,3,.35);S.part([...M.values()].map(q=>[q[0],q[1],q[2]>.8?C.ink[2]:C.ink[1]]),0)}
    if(dot)S.blob([[150,dot,3.4,4,C.ink]],0);
    return clipGround(S,BG_+2).done();
  }
  const BASE={dx:0,y:0,fx:148,fy:48,rot:0,tip:[147,95],wet:.58,eye:'calm',brow:0,mouth:0,wild:0,fray:0,lh:[-33,16],rh:[34,18],sl:0,thick:1,black:0,cord:0,point:0,inky:0,gone:0,circ:0,cu:1,sc:1,dot:0,size:.7};
  const FHIT=36,MHIT=36,CLAP=26;
  const HIT={fray:1,fx:153,fy:44,rot:12,eye:'hurt',brow:-2,mouth:3,wild:3,lh:[-30,-14],rh:[34,-12],sl:4,wet:.3};
  // writing: his face stays behind the point of the brush, and goes with it, a little late
  const pen=(ST,TT,cx,cy,k,o)=>{const q=penAt(ST,TT,k),b=penAt(ST,TT,k-1);return{tip:[q[0],q[1]],fx:cx+(b[0]-ST[0][0][0])*.55,fy:cy+(b[1]-ST[0][0][1])*.5,rot:74+(q[0]-b[0])*1.5,eye:'angry',brow:1,lh:[-12-(k%2),27],rh:[22,24],sl:cl((b[0]-q[0])*.8,-7,7)+3,thick:q[2]?.92:.84,mouth:q[2]?1:0,size:.5,cord:k*.7,wet:.58-(k-8)*.02,...o}};
  const th=k=>Math.sin(k*TAU_/40);
  MONSTERS.grandbrush=boss4(draw,BASE,{
    arrive:[[{gone:1,size:.1},4],[(k,u)=>({fx:mix(236,128,1-(1-u)**1.7),tip:[mix(262,112,1-(1-u)**1.7),95],fy:47,rot:-16+u*30,eye:'shut',lh:[-32,-6+u*8],rh:[36,-4],sl:9-u*4,wild:2,cord:k,wet:.5}),13,1],
      [k=>({fx:mix(128,150,ss((k+1)/7)),fy:49-Math.sin((k+1)/7*3.14)*3,tip:[mix(112,150,ss((k+2)/7)),95-Math.sin((k+1)/7*3.14)*9],rot:14-k*4,eye:'shut',lh:[-30+k*2,-12],rh:[32,-14],sl:-6+k,cord:13+k*2,wild:2}),7,1],[{fy:53,tip:[147,95],thick:1.13,eye:'shut',wild:-1,sl:0,lh:[-30,22],rh:[32,24]},4,2],[{fy:46,eye:'shut',wild:1},5,3,'back'],[{eye:'shut'},9,3],[{eye:'one',brow:-1},6,1],[{eye:'angry',brow:1,lh:[-38,-2],point:1,mouth:1,wild:1,sl:3},8,3,'back'],[{},4,4]],
    idle:[[k=>({fy:48+th(k)*1.3,tip:[147+Math.sin(k*TAU_/40+1)*3,95],cord:k*.32,lh:[-33,16+th(k-3)*1.6],rh:[34,18+th(k-5)*1.6],sl:th(k-6)*1.6,eye:k===12||k===13||k===22?'shut':'calm',wild:k%20<10?0:1}),30,3],
      // down the beard, twice
      [k=>{const u=(k%9)/8,d=k>=18?1:u;return{fy:48+th(30+k)*1.2,tip:[147+(d*3-1),95],lh:[4-(k>=18?0:3*Math.sin(u*3.14)),15+20*(k>=18?1:u<.8?u/.8:1-(u-.8)*4)],rh:[34,18],sl:2,eye:k<18?'shut':'down',brow:0,mouth:0,cord:(30+k)*.32}},20,4],
      [k=>({fy:47,tip:[149,95],lh:[-25+(k>6?(k%4<2?1:-1):0),-1],inky:1,eye:k<3?'left':'wide',brow:-2,sl:-2,rh:[35,16],cord:(50+k)*.32,wild:k>3?2:0,mouth:k>3?1:0}),12,3],
      [k=>({fy:48,lh:[-30,20],inky:k<3?1:0,rh:[34,18],eye:k<9?'side':k<14?'left':'calm',brow:k<9?-1:0,mouth:0,sl:2-k*.1,cord:(62+k)*.32}),18,4]],
    fire:[[{fy:54,thick:1.14,eye:'angry',brow:1,lh:[-26,24],rh:[30,26],tip:[150,95],wild:-1},5,4],[k=>({fx:148+k*2,fy:48-k*4,rot:20+k*18,tip:[140-k*16,84-k*17],eye:'angry',brow:1,lh:[-20,26],rh:[26,22],sl:7,size:.5,cord:k,mouth:2}),3,1],[k=>pen(FIRE,FT,128,37,k+8,{}),15,1],
      [k=>({fx:mix(150,148,k/3),fy:mix(40,50,ss((k+1)/3)),rot:40-k*14,tip:[mix(128,147,(k+1)/3),mix(74,95,(k+1)/3)],eye:'shut',brow:0,lh:[-34,-4],rh:[36,-4],sl:-4,wet:.18,cord:k}),CLAP-23,1],[{fy:51,eye:'shut',lh:[-8,16],rh:[8,16],wet:.18,thick:1.06,wild:1},3,1],[k=>({fy:47,eye:'angry',brow:1,lh:[-40,6],point:1,rh:[34,20],wet:.18,sl:4,mouth:1,cord:k*.4}),7,3,'back'],
      [{fy:48,eye:'calm',lh:[-12,20],rh:[34,18],wet:.18,brow:0},5,3],[k=>({fy:48,eye:k<3?'down':'wide',brow:k<3?0:-2,mouth:k<3?0:3,wet:.18,tip:[140,k<3?95:88],wild:k<3?0:3,lh:[-30,k<3?14:-12],rh:[34,k<3?14:-12]}),7,1],
      [k=>({fy:50+[-3,2,4][k%3],tip:[146+wob(k,2),95-[7,0,0][k%3]],thick:[.95,1.1,1.16][k%3],eye:'wide',brow:-2,mouth:2,wild:3,wet:.2,lh:[-32,[-14,2,8][k%3]],rh:[34,[-14,2,8][k%3]],sl:[4,-2,0][k%3]}),9,1],[k=>({eye:'side',brow:0,wet:.44,lh:[-20,20]}),5,3],[{},4,4]],
    mount:[[{fy:54,thick:1.14,eye:'angry',brow:1,lh:[-26,24],rh:[30,26],tip:[150,95],wild:-1},5,4],[k=>({fx:138-k*14,fy:44-k*4,rot:30+k*14,tip:[124-k*22,80-k*18],eye:'angry',brow:1,lh:[-20,26],rh:[26,22],sl:7,size:.5,cord:k,mouth:2}),4,1],[k=>pen(MT,MW,90,33,k+9,{size:.5}),14,1],
      [(k,u)=>({fx:mix(118,148,u),fy:mix(36,50,ss(u)),rot:44-k*11,tip:[mix(96,147,u),mix(66,95,ss(u))],eye:'shut',brow:0,lh:[-34,-8],rh:[36,-8],sl:-6,wet:.16,cord:k,size:.6}),4,1],[{fy:48,eye:'calm',wet:.16,lh:[-34,14]},2,2],[k=>({fy:46,eye:'left',brow:-1,wet:.16,lh:[-38,-20],point:1,rh:[34,20],sl:2,cord:k*.4}),4,2],
      [k=>({fy:50,eye:'angry',brow:1,mouth:3,wet:.16,lh:[-36,22],point:1,rh:[34,8],sl:-5,wild:2,thick:1.05}),5,1,'in'],[k=>({fy:48-(k<4?3-k:0),eye:'shut',brow:0,wet:.16+k*.01,lh:[-12,18+(k%6<3?2:0)],rh:[34,18],cord:k*.4}),14,3],[k=>({eye:'one',brow:-1,wet:.46,lh:[-30,14]}),6,3],[{},4,4]],
    hurt:[[k=>({...HIT,fx:153+wob(k,1)}),5,1],[k=>({fray:.55,fx:146+wob(k,2.4),rot:-5+wob(k,3),eye:'shut',wild:2,brow:-1,wet:.35,lh:[-34,2],rh:[36,2]}),4,2],[{fy:50,thick:1.08,eye:'angry',brow:1},1,1],[{},3,3]],
    escape:[[k=>({...HIT,fx:153+wob(k,1)}),6,1],[k=>({fray:.8,fx:149,fy:50+Math.sin(k*.5)*1.5,rot:Math.sin(k*.6)*7,eye:k<9?'wide':'down',brow:-1,mouth:1,wild:2,wet:.26,lh:[-32,20],rh:[34,22]}),12,3],[{fy:52,thick:1.1,eye:'shut',wild:0},4,2,'back'],[{fy:44,eye:'calm',lh:[-33,8],rh:[34,8],tip:[128,95]},3,2],
      [(k,u)=>{const a=rad(-100-u*368);return{fy:50,fx:150,rot:-Math.sin(u*TAU_)*16,tip:[150+Math.cos(a)*38,Math.min(95,50+Math.sin(a)*40+4)],eye:'angry',brow:1,circ:43,cu:u,lh:[-26,4],rh:[28,4],sl:Math.sin(u*TAU_)*7,thick:.9,wild:2,cord:k,wet:.3}},8,1],[{fx:150,fy:48,circ:43,eye:'one',brow:-1,wet:.1,lh:[-24,14],rh:[24,14]},5,2],
      [(k,u)=>({fx:150,fy:48,eye:'one',brow:-1,wet:.1,lh:[-24,14],rh:[24,14],sc:Math.max(0,1-ss(u*1.05)),circ:Math.max(0,43*(1-ss(u*1.05))),size:.7*(1-u)}),7,1],[k=>({sc:0,dot:50-(k===1?4:k===2?5:0),size:.1}),4,1],[k=>({sc:0,dot:52+k*k*3.2,size:.1}),4,1],[{gone:1,size:.01},22]]
  },{hits:{fire:FHIT,mount:MHIT},shake:{arrive:24,fire:FHIT,mount:MHIT},gone:60});
  const MM=MONSTERS.grandbrush;MM.base=BASE;MM.len=MM.moves.idle.length;

  // ---- what he writes
  const INKC=q=>q[2]>.72?C.ink[2]:fxRand(q[0]*3+q[1]*7,4)>.93?C.ink[2]:C.ink[1];
  const drops=(p,k,x,y,n,seed,o={})=>{const{sp=4,up=3,life=16}=o;if(k<0||k>life)return;for(let i=0;i<n;i++){const r=j=>fxRand(i,seed+j),a=r(1)*6.28,X=x+Math.cos(a)*sp*r(2)*k,Y=y+Math.sin(a)*sp*r(3)*k*.5-up*k*(.4+r(4)*.6)+k*k*.36,R=1+r(5)*1.8*(1-k/life);if(Y>GY+2)continue;for(let b=-R;b<=R;b++)for(let d=-R;d<=R;d++)if(b*b+d*d<=R*R)p(X+d,Y+b,b+d<-R*.6?C.ink[3]:C.ink[1])}};
  const word=(p,k,ST,TT,w)=>{const M=new Map();ST.forEach((P,i)=>{const u=cl((k-TT[i][0]+1)/TT[i][1]);if(u>0)stroke(M,P,w[i],u,i*3+2,.4)});show(p,M,INKC,'#fff4d8')};
  // tongues of flame. Everything fire is drawn from the same four colours, hot in the middle
  const tongue=(p,x,y,h,w,k,seed)=>{for(let j=0;j<h;j++){const u=j/h,q=w*(1-u)*(u<.2?.7+u*1.5:1),X=x+Math.sin(u*4-k*1.1+seed)*(1.5+u*3.4);for(let d=-q;d<=q;d+=.5){const e=Math.abs(d)/(q||1)+u*.55;p(X+d,y-j,e>1.1?C.fire[1]:e>.78?C.fire[2]:e>.42?C.fire[3]:C.fire[4])}}};
  // 火 has two arms and two legs. Of course it runs
  const fireman=(p,k,x,y,run,wake)=>{const M=new Map(),s=run?Math.sin(k*1.7):0,b=run?-Math.abs(Math.cos(k*1.7))*5:0,q=(a,c)=>[x+a,y+c+b],L=[[q(0,-46),q(.5,-34),q(-2,-23),q(-9-s*9,-12-(s>0?s*4:0)),q(-20-s*12,-1-Math.max(0,s)*9-b)],[q(-1,-25),q(5,-18),q(11+s*9,-10-(s<0?-s*4:0)),q(21+s*12,-1-Math.max(0,-s)*9-b)],[q(-15,-33-wake*5),q(-12,-28-wake*3),q(-8,-23)],[q(16,-36-wake*4),q(12,-30-wake*3),q(8,-25)]];
      for(let i=0;i<14;i++){const u=fxRand(i+Math.floor(k)*3,3),l=L[i%4],z=onP(l,u);tongue(p,z[0],z[1]+1,7+fxRand(i,k|0)*11*wake,2.6,k,i)}
      L.forEach((P,i)=>stroke(M,P,i<2?5.4:4.4,1,i+2,.02));show(p,M,e=>e[2]>.8?C.fire[1]:e[2]>.5?C.fire[2]:e[2]>.24?C.fire[3]:C.fire[4],C.fire[0]);
      const h=q(-1,-29);for(const d of[-4,2]){for(let j=0;j<3;j++)for(let i=0;i<2;i++)p(h[0]+d+i,h[1]-4+j,C.line)}for(let i=-3;i<=2;i++)for(let j=0;j<(run?3:1);j++)p(h[0]+i,h[1]+1+j,j===1?'#ffffff':C.line)};
  // 山: the three strokes are its three ridges; the rest comes by itself
  const hill=(p,x,y,u,rot,hole)=>{const W=[0,37],top=X=>{const a=Math.abs(X+1)/11,b=Math.abs(X+22)/12,c=Math.abs(X-22)/12.5,z=(fxRand(Math.round(X/2)+60,3)-.5)*4;return Math.max(0,Math.max(56*(1-Math.pow(a,1.5)*.62),39*(1-Math.pow(b,1.6)*.6),42*(1-Math.pow(c,1.5)*.6))+z)};const E=[];for(let X=-36;X<=36;X++){const ed=Math.abs(X)>30?(36-Math.abs(X))/6:1,t=top(X)*ed*u;E.push(t);const un=hole?0:(3+fxRand((X+40)>>2,8)*7)*(1-Math.abs(X)/40)*u*(y<GY-4?1:0);for(let j=1;j<=un;j++)p(x+X,y+j,j>un-1.2?C.ink[0]:fxRand((X+40)>>1,9)>.5?'#38405c':'#4c5674');for(let j=0;j<=t;j++){if(hole&&(y-j>GY+2||fxRand((X+50)>>1,(j>>1)+20)<hole))continue;const d=t-j,sl=top(X+2)-top(X-2),dark=sl<-1.5?1:0,fold=fxRand(Math.floor((X*1.3+j*.22)/2.2)+90,6)>.66,snow=t>30*u&&d<9*u+fxRand(X+70,8)*5&&u>.6;let c=d<1.2?C.ink[0]:snow?(dark?'#c4cce0':'#ffffff'):fold&&d>4?C.ink[1+(dark?0:0)]:['#8c94a4','#6c7690','#4c5674','#38405c'][Math.min(3,(d/(15*u)|0)+dark)];if(j<1.2&&un<1)c=C.ink[0];p(x+X,y-j,c)}}
      for(let i=1;i<E.length;i++){p(x-36+i,y-E[i]-1,'#fff4d8');if(Math.abs(E[i]-E[i-1])>1)for(let j=Math.min(E[i],E[i-1]);j<Math.max(E[i],E[i-1]);j++)if(!hole)p(x-36+i-(E[i]>E[i-1]?1:0),y-j,'#fff4d8')}
      if(u>.9&&!hole)for(const a of[-30,-17,13,30]){const b=Math.round(top(a)*(Math.abs(a)>30?(36-Math.abs(a))/6:1))-1;for(let j=0;j<7;j++)for(let i=-(3-(j>>1));i<=3-(j>>1);i++)p(x+a+i,y-b-j,j%2?'#1c5440':'#2f8058')}};
  BOSS_FX.grandbrush=function(p,mv,k,FX){const{puff,star,bits,ring,glint,crack}=FX,SN=BC.snow,fl=Math.floor(k);
    if(mv==='idle'){const q=k%MM.len;drops(p,q-19,147,92,1,6,{sp:0,up:0,life:3});if(q>=20&&q<26)for(let i=-4;i<=4;i++)p(147+i,GY+2,C.ink[i%3?1:2]);if(q>=53&&q<60)for(let i=0;i<3;i++){const u=q-53;p(122+i,46+u*u*.8+i*3,C.ink[1]);p(122+i,47+u*u*.8+i*3,C.ink[1])}glint(p,q-74,134,42,3,C.gold)}
    if(mv==='arrive'){if(k>=4&&k<60){const M=new Map(),u=cl((k-3)/13),P=[[205,GY+2],[160,GY+3],[112,GY+2]];stroke(M,P,3.2*(k>34?Math.max(0,1-(k-34)/16):1),1-(1-u)**1.7,4,.5);show(p,M,INKC,null)}
      if(k>=4&&k<17)drops(p,(k*1.7)%7,mix(262,112,1-(1-cl((k-3)/13))**1.7)+8,GY-2,5,fl,{sp:3,up:2,life:8});drops(p,k-17,112,GY-2,14,9,{sp:4,up:4});puff(p,k-24,136,GY,9,SN,2);puff(p,k-24,162,GY,9,SN,3);ring(p,k-24,148,GY+2,8,40,SN,.2,8);glint(p,k-43,154,40,5,C.gold)}
    if(mv==='fire'){
      if(k>=7&&k<CLAP)word(p,k,FIRE,FT,[5,5,5.6,6]);for(const[t]of FT)drops(p,k-t-1,...penAt(FIRE,FT,t+1).slice(0,2),5,t,{sp:3,up:2,life:10});
      star(p,k-CLAP,148,64,14,C.gold);if(k>=CLAP&&k<CLAP+3){const u=(k-CLAP+1)/3,M=new Map();FIRE.forEach((P,i)=>stroke(M,P,5.6,1,i*3+2,.2));show(p,M,q=>(q[1]-18)/46>1-u?C.fire[q[2]>.6?2:q[2]>.3?3:4]:C.ink[1],u>.6?C.fire[0]:'#fff4d8');for(let i=0;i<9;i++)tongue(p,78+i*5,64-fxRand(i,2)*30*u,8+u*10,2.4,k,i)}
      if(k>=CLAP+3&&k<FHIT){const r=k-CLAP-3,u=cl((r-2)/(FHIT-CLAP-5));fireman(p,k,mix(97,54,u*u),mix(64,GY,cl(r/2)**2),r>2,1);if(r>3)for(let i=0;i<4;i++)puff(p,(r-3)-i*1.2,mix(97,54,u*u)+16+i*8,GY,5,C.fire.slice(1),i)}
      if(k>=FHIT&&k<FHIT+13){const u=k-FHIT,h=u<2?.6+u*.3:u<8?1:1-(u-8)/5;for(let i=0;i<13;i++){const a=(i-6)/6,H=(68-Math.abs(a)*36)*h*(.8+fxRand(i,fl)*.35);tongue(p,HX+8+a*30,GY+3-Math.abs(a)*2+i%2*2,H,8*h+1,k,i*2)}}
      star(p,k-FHIT,HX+10,GY-28,24,C.fire.slice(1));ring(p,k-FHIT,HX+8,GY+1,12,60,C.fire.slice(1),.24,9);for(let i=0;i<16;i++){const u=k-FHIT-fxRand(i,3)*8;if(u>0&&u<20){const x=HX+8+(fxRand(i,4)-.5)*66+Math.sin(u*.5+i)*4,y=GY-20-u*(2+fxRand(i,5)*2.4);p(x,y,C.fire[u<8?3:u<14?2:0]);p(x+1,y,C.fire[u<8?2:1])}}for(let i=0;i<4;i++)puff(p,k-FHIT-10-i,HX-6+i*11,GY-22-i*4,9,['#4c4858','#6c6878','#948fa0','#b8b4c0'],i);
      // his own beard
      if(k>=41&&k<52){const q=MM.moves.fire[fl][0].tip;tongue(p,q[0]+2,q[1]+1,k<44?7:14+(fl%2)*4,k<44?2.4:4,k,2)}for(const t of[52,55])for(let i=0;i<3;i++)puff(p,k-t,140+i*8,GY-2-i*3,8,SN,i)}
    if(mv==='mount'){
      if(k>=8&&k<25)word(p,k,MT,MW,[5,4.6,5]);for(const[t]of MW)drops(p,k-t-1,...penAt(MT,MW,t+1).slice(0,2),5,t,{sp:3,up:2,life:10});
      if(k>=25&&k<MHIT){const f=k-(MHIT-3),y=f<0?60+(k>31?wob(fl,.8):Math.sin(k)*.8):60+(GY+2-60)*((f+1)/4)**1.6;hill(p,45,y,Math.min(1,.62+(k-25)*.13),0,0);if(k<29){const M=new Map();lay(YA,20,10,50,46).forEach((P,i)=>stroke(M,P,4.6-(k-25),1,i*3+2,.4));show(p,M,INKC,null)}if(f>=0)for(let i=0;i<7;i++)for(let j=0;j<18;j++)p(12+i*11,y-62-j-i%3*5,j<12?'#ffffff':'#d8d0c0');if(k>=29&&f<0)for(let i=0;i<8;i++)p(18+i*8,58+((k*2+i*5)%14),i%2?'#8c94a4':C.ink[2])}
      if(k>=MHIT&&k<MHIT+17){const u=k-MHIT;hill(p,45,GY+3+(u<2?2:0)+(u>9?(u-9)*2.4:0),1,0,u>9?(u-9)/7:0)}
      star(p,k-MHIT,HX+8,GY-18,26,SN);ring(p,k-MHIT,HX+8,GY+2,24,84,SN,.22,10);for(let i=0;i<7;i++)puff(p,k-MHIT-(i&1),HX-32+i*13,GY+2,12,SN,i);crack(p,k-MHIT,HX+8,60,SN);bits(p,k-MHIT,HX+8,GY-8,22,['#38405c','#4c5674','#6c7690','#8c94a4'],{sp:6,up:5,seed:3,life:18});drops(p,k-MHIT-10,HX+8,GY-20,18,12,{sp:5,up:2,life:14})}
    if(mv==='hurt'||mv==='escape'){drops(p,k,146,66,16,3,{sp:5,up:3.4});star(p,k,146,58,12,C.gold)}
    if(mv==='escape'){glint(p,k-39,134,40,5,C.gold);star(p,k-47,150,50,8,C.gold);drops(p,k-53,150,GY,9,4,{sp:3,up:3,life:12});ring(p,k-53,150,GY+2,2,22,C.ink,.24,8);if(k>=53)for(let i=-7;i<=7;i++)for(let j=-1;j<=1;j++)if((i/7)**2+(j/1.6)**2<1&&k<70)p(150+i,GY+2+j,C.ink[j<0?2:1])}
  };
}
