'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The carp-streamer family: father black, mother red, the little one blue. They are made of painted cloth, and there is nothing in them but
// wind, so without wind they are three wet towels on a pole. Father says they will be dragons one day. All three believe it.
// arrive: a bamboo pole comes down out of the sky and stands there, shaking, with some old cloth on it. Then the wind gets up: whoomp, whoomp, pop.
// idle:   they swim in the wind. The wind stops. The little one hangs down first, then mother; father acts as if nothing has happened. It comes back.
// dragon: they let go and bite each other's tails: a ring round the pole, one long carp with three heads. It goes over you. You go through all of it.
// gulp:   father breathes in, and in, and swallows his family. He is as round as a balloon. Then he breathes out.
// hurt:   the pole bends like a fishing rod and springs back.
// escape: the string of the little one breaks and the sky takes it. Mother goes after it. Father takes the pole with him.
{
  const C={dad:{c:['#10122c','#262e5c','#46568e','#8ea6d8'],rim:'#e8dcc0',dot:'#dca43a',gill:'#e4b048'},mum:{c:['#7c1230','#d02c38','#ff5e48','#ffa684'],rim:'#ffe4c4',dot:'#ffc64a',gill:'#ffd270'},kid:{c:['#123c8c','#2070d4','#48acf4','#a4e4ff'],rim:'#f2fcff',dot:'#ff8cae',gill:'#fff0a0'},
    belly:['#a49ab0','#dcd2cc','#fbf3e2','#ffffff'],line:['#86708c','#c8a8a0','#ecd8c4'],bam:['#4c5c24','#86a03a','#bcd05a','#eef4a0'],gold:['#8a4a12','#dc9420','#ffd048','#fff6bc'],red:['#7c1430','#d0303a','#ff6a50','#ffb090'],stone:['#4a4c68','#80849c','#b8bccc','#eceef4'],ink:'#14101e',five:['#2c8ce0','#e84038','#ffd040','#ffffff','#3cb46c']};
  const PX=106,G=BG_,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  // where each hangs, how long, how thick
  const WHO=[{k:'dad',x:9,y:32,len:75,r:13.6,ph:0},{k:'mum',x:7,y:58.5,len:66,r:10.6,ph:.3},{k:'kid',x:5,y:78.5,len:47,r:7.2,ph:.62}],N=40;
  // the middle line of a streamer, from its mouth to its tail: the wind gives it a wave, no wind lets it hang
  const spine=(w,q,ph,sc=1)=>{const[limp,amp,dx,dy,ang,wd,sw]=q,L=w.len*(1-.14*sw)*(1-.1*limp)*sc,P=[[0,0]];for(let i=1;i<=N;i++){const s=i/N,wv=Math.sin((s*1.15-ph-w.ph)*TAU_)*amp*(.25+s),a=rad(ang+limp*(86-ang)*ss(s*5+.25)+wv*(1-limp*.75));P.push([P[i-1][0]+Math.cos(a)*L/N,P[i-1][1]+Math.sin(a)*L/N])}
    const x=PX+w.x+dx,y=w.y+dy,W=Math.abs(wd)<.2?(wd<0?-.2:.2):wd;return P.map(e=>[x+e[0]*W,y+e[1]])};
  // the way of the long carp: once round the pole, and then straight at you
  const RING=smooth([[330,34],[250,32],[200,32],[150,30],[114,32],[96,44],[96,62],[112,76],[142,79],[170,72],[184,52],[179,34],[160,23],[132,20],[106,24],[88,36],[74,54],[58,66],[38,70],[14,70],[-20,66],[-80,60],[-170,58],[-330,56]],1),RL=[0];for(let i=1;i<RING.length;i++)RL.push(RL[i-1]+Math.hypot(RING[i][0]-RING[i-1][0],RING[i][1]-RING[i-1][1]));
  const onRing=d=>{let a=0,b=RL.length-1;d=cl(d,0,RL[b]);while(b-a>1){const m=a+b>>1;if(RL[m]<=d)a=m;else b=m}const u=(d-RL[a])/(RL[b]-RL[a]||1);return[mix(RING[a][0],RING[b][0],u),mix(RING[a][1],RING[b][1],u)]};
  const D0=RL[RING.findIndex((q,i)=>i>5&&q[0]<=116)],D1=RL[RING.findIndex(q=>q[0]<86)],DH=RL[RING.findIndex(q=>q[0]<50)];
  const behind=[0,WHO[0].len-13,WHO[0].len+WHO[1].len-23];
  const EYE={dad:{see:['..kkkkk..','.kwwwwwk.','kwyyyywwk','kwykkkywk','kwykwkywk','kwykkkywk','.kwyyywk.','..kkkkk..'],angry:['kkkk.....','kkkkkkk..','kwwkkkkk.','kwykkkkkk','kwykwkywk','kwykkkywk','.kwyyywk.','..kkkkk..'],wide:['..kkkkk..','.kwwwwwk.','kwwwwwwwk','kwwkkwwwk','kwwkkwwwk','kwwwwwwwk','.kwwwwwk.','..kkkkk..'],shut:['.........','.........','k.......k','kk.....kk','.kkkkkkk.','..k.k.k..','.........','.........'],hurt:['kk.....kk','.kkk.kkk.','...kkk...','...kkk...','.kkk.kkk.','kk.....kk','.........','.........'],back:['..kkkkk..','.kwwwwwk.','kwwyyyywk','kwykkkywk','kwykkkywk','kwwyyyywk','.kwwwwwk.','..kkkkk..'],down:['..kkkkk..','.kwwwwwk.','kwwwwwwwk','kwyyyywwk','kwykkkywk','kwykwkywk','.kykkkyk.','..kkkkk..']},
    mum:{see:['k..kkk..','.kkwwwk.','.kwyywwk','kkykkywk','.kykkywk','.kwyywwk','..kwwwk.','...kkk..'],angry:['kkk.....','.kkkkk..','.kwkkkk.','kkykkkkk','.kykkywk','.kwyywwk','..kwwwk.','...kkk..'],wide:['k..kkk..','.kkwwwk.','.kwwwwwk','kkwkwwwk','.kwkkwwk','.kwwwwwk','..kwwwk.','...kkk..'],shut:['........','........','.k.....k','..k...k.','kk.kkk..','..k.k.k.','........','........'],hurt:['........','.k....k.','..kk.kk.','....k...','..kk.kk.','.k....k.','........','........'],back:['k..kkk..','.kkwwwk.','.kwwyywk','kkwykkyk','.kwykkyk','.kwwyywk','..kwwwk.','...kkk..'],down:['k..kkk..','.kkwwwk.','.kwwwwwk','kkwwwwwk','.kwyywwk','.kykkywk','..kkkwk.','...kkk..']},
    kid:{see:['..kkk..','.kwwwk.','kwkkwwk','kwkkwwk','kwkkwwk','.kwwwk.','..kkk..'],angry:['kk.....','.kkkk..','kwkkkk.','kwkkwkk','kwkkwwk','.kwwwk.','..kkk..'],wide:['..kkk..','.kwwwk.','kwwwwwk','kwkwwwk','kwwwwwk','.kwwwk.','..kkk..'],shut:['.......','.......','k.....k','.k...k.','..kkk..','.......','.......'],hurt:['.......','k...k..','.k.k...','..k....','.k.k...','k...k..','.......'],back:['..kkk..','.kwwwk.','kwwkkwk','kwwkkwk','kwwkkwk','.kwwwk.','..kkk..'],down:['..kkk..','.kwwwk.','kwwwwwk','kwwwwwk','kwkkwwk','.kkkwk.','..kkk..']}};
  const EK={k:C.ink,w:'#ffffff',y:'#ffc83c'};
  // one streamer. It is a tube of cloth: two sides, a mouth sewn round a ring, and a hole all the way through
  function carp(S,w,P,o){
    const c=C[w.k],{limp=0,sw=0,open=1,eye='see',flip=1,sc=1,solid=0,horn=0}=o,R0=w.r*sc,LEN=[0];for(let i=1;i<P.length;i++)LEN.push(LEN[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=LEN[P.length-1]||1;
    const T=[];for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;T.push([(b[0]-a[0])/l,(b[1]-a[1])/l])}
    const rr=s=>{let r=s<.2?.8+.2*Math.sin(s/.2*1.571):s<.8?1-.6*Math.pow((s-.2)/.6,1.45):.4+.78*Math.pow((s-.8)/.2,.85);r*=1-.42*limp*ss(s*6);const z=1-((s-.42)/.45)**2;return sw&&z>0?Math.max(R0*r*(1-.25*sw),mix(R0*r,R0*2.25*Math.sqrt(z),sw)):R0*r};
    const pt=(s,q)=>{const x=cl(s)*(P.length-1),i=Math.min(P.length-2,x|0),u=x-i,tx=mix(T[i][0],T[i+1][0],u),ty=mix(T[i][1],T[i+1][1],u),r=rr(s)*q*flip;return[mix(P[i][0],P[i+1][0],u)-ty*r,mix(P[i][1],P[i+1][1],u)+tx*r]};
    const px=[],cell=R0*(.52+sw*.4),hh=R0*(.6+sw*.45),st=Math.min(.5,.5),fold=limp>.3;
    for(let d=0;d<=L;d+=st){const s=d/L,r=rr(s),fin=s>.3&&s<.62?.5*Math.min(1,(s-.3)/.05)*(1-(s-.3)/.36)*(1-limp*.6)*(1-sw*.6):0,low=s>.6&&s<.74?.6*Math.min(1,(s-.6)/.04)*(1-(s-.6)/.17)*(1-limp*.6):0,notch=s>.85?Math.pow((s-.85)/.15,.8)*.7:0;
      for(let q=-1-fin;q<=1+low;q+=st/r){if(Math.abs(q)<notch)continue;const[x,y]=pt(s,q),light=-q*.62*flip+Math.sin(s*15+(o.ph||0)*6.28)*.16+.1+(fold?Math.sin(q*7)*.5:0);let k=light>.5?3:light>.02?2:light>-.5?1:0,col;
        if(q<-1||q>1)col=Math.abs(q)>1+(q<0?fin:low)-1.5/r?c.rim:(Math.floor(s*L/2-Math.abs(q)*3)%3===0)?c.c[2]:c.c[1]; // fins, in stripes
        else if(s>.8)col=s<.825?c.gill:Math.abs(q)>.9||s>.985?c.rim:Math.floor(Math.abs(q)*4.6-(s-.8)*4)%2?c.c[q<0?3:2]:c.c[1];
        else if(q>.56)col=C.belly[s>.24&&(Math.floor(s*L/3.4)&3)===0?1:k+1>3?3:k+1];
        else if(s<.045)col=C.belly[k];
        else if(s<.235)col=Math.abs(s-.215)<.022?c.gill:Math.abs(s-.18)<.012?c.c[0]:c.c[k];
        else{// scales, each lying over the next
          const X=(s-.235)*L,Y=q*mix(R0,r,sw);col=null;for(let i=Math.floor(X/cell)-2;i<=X/cell+1&&!col;i++){const v=Y+(i&1?hh:0),j=Math.round(v/(hh*2)),e=Math.hypot((X-i*cell)/1.08,v-j*hh*2);if(i<-1||e>hh*1.12)continue;col=e>hh*1.12-1.05?c.rim:e<hh*.3&&R0>7?c.dot:c.c[Math.max(0,e<hh*.62?k:k-1)]}col=col||c.c[k]}
        px.push([x,y,col])}}
    S.part(px,1);
    // the side fin, loose, over the body
    {const f=[],a=pt(.27,.3),b=pt(.33,.72),tip=pt(.47+limp*.04,1.38-limp*.5),n=26;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const u=i/n,v=j/n,W=(1-u*u*.75),e=[mix(mix(a[0],b[0],v),tip[0],u)-(v-.5)*0,mix(mix(a[1],b[1],v),tip[1],u)];f.push([e[0]+(v-.5)*W*3,e[1],u>.86||v<.12||v>.88?c.rim:(j>>2)&1?c.c[1]:c.c[2]])}S.part(f,1)}
    // the mouth: a hoop. You can see right through it
    {const m=P[0],t=T[1],r=rr(0)*(.55+.45*open)*1.05,q=r*(.42+.12*open),o2=[],hole=[];for(let y=-r-2;y<=r+2;y++)for(let x=-r-2;x<=r+2;x++){const al=x*t[0]+y*t[1],cr=(-x*t[1]+y*t[0]),e=Math.hypot(al/q,cr/r);if(e>1)continue;const X=Math.round(m[0]+x),Y=Math.round(m[1]+y);const e2=Math.hypot((al-q*.2)/(q*.48),(cr+r*.02)/(r*.62));
        if(e>.7||r<3.4)o2.push([X,Y,al<-q*.1?'#ffffff':cr*flip>r*.3?C.belly[1]:C.belly[2]]);else if(open>1.2||solid)o2.push([X,Y,e2<1?C.ink:C.line[0]]);else if(open>.35&&e2<1)hole.push([X,Y]);else o2.push([X,Y,cr*flip<0?C.line[0]:al>0?C.line[1]:C.line[2]])}
      S.part(o2,1);for(const[x,y]of hole)if(S.g[y]&&x>0&&x<S.W)S.g[y][x]=null}
    // eye, and what makes each of them somebody
    const E=EYE[w.k][eye],e0=pt(w.k==='kid'?.125:.12,w.k==='kid'?-.12:-.2),rowsE=flip<0||T[3][0]<-.3?E.map(r=>[...r].reverse().join('')):E,ew=E[0].length;
    if(!/shut|hurt/.test(eye))S.blob([[e0[0],e0[1],ew/2+(w.k==='dad'?2:1.4),E.length/2+(w.k==='dad'?2:1.2),[c.rim,c.rim,c.rim,'#ffffff']]],1);S.map(rowsE,EK,Math.round(e0[0]-ew/2+.3),Math.round(e0[1]-E.length/2+.3));
    if(w.k==='dad'){for(const[a,b,d]of[[.03,.5,7],[.05,.66,9]]){const z=pt(a,b),o3=[];for(let i=0;i<d;i++){const u=i/d;o3.push([z[0]-i*.5*Math.sign(T[1][0]||1),z[1]+i*.75+u*u*2,'#f8f0dc'],[z[0]-i*.5+1,z[1]+i*.75+u*u*2,'#b8a89c'])}S.part(o3,1)}
      const z=pt(.12,-.78-(eye==='wide'||eye==='down'?.16:0)),s=Math.sign(T[2][0]||1);S.part([-4,-3,-2,-1,0,1,2,3,4,5].flatMap(i=>[[z[0]+i*s,z[1]+(eye==='angry'?i*-.4:-Math.abs(i)*-.18),'#f8f0dc'],[z[0]+i*s,z[1]+1+(eye==='angry'?i*-.4:Math.abs(i)*.18),'#d0c0a8']]),1)}
    if(w.k!=='dad'&&!limp){const z=pt(.16,.38);S.part([[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]].map(([a,b])=>[z[0]+a,z[1]+b,w.k==='kid'?'#ff9cc0':'#ffc8b0']),0)}
    // when all three are one, he has the horns he always wanted
    if(horn>.1)for(const[a,l,g]of[[.2,1,-24],[.13,.86,-46]]){const z=pt(a,-.9),b=Math.atan2(T[4][1],T[4][0])*57.3,h=(d,x,y,n,w2,r2)=>S.limb([z[0]+x,z[1]+y],[z[0]+x+Math.cos(rad(b+d))*n*horn,z[1]+y+Math.sin(rad(b+d))*n*horn],w2,r2,C.gold,1),e=[Math.cos(rad(b+g))*11*l*horn,Math.sin(rad(b+g))*11*l*horn];h(g,0,0,11*l,3.6,3,0);h(g+34,e[0],e[1],9*l,3,1.4);h(g-34,e[0]*.8,e[1]*.8,8*l,2.6,1.4)}
    return pt}
  // the arrow wheel: eight arrows on a hub. It turns with the wind
  const wheel=(S,x,y,a,w=1)=>{for(let i=0;i<8;i++){const g=rad(a+i*45),cx=Math.cos(g),sy=Math.sin(g),o=[];for(let d=2;d<9;d+=.5){o.push([x+cx*d*w,y+sy*d,C.gold[1]]);if(d>4.4)for(const s of[-1.4,-.7,.7,1.4])o.push([x+(cx*(d-.8)-sy*s)*w,y+sy*(d-.8)+cx*s,i&1?C.red[s<0?2:1]:s<0?'#ffffff':'#e4d8c8'])}S.part(o,1)}S.blob([[x,y,3,3,C.gold]],1);S.part([[x,y,C.red[1]]],0)};
  function draw(p){
    const{F,M,K,eF,eM,eC,ph,wh,bend,pole,D,tr,gone,horn}=p,S=bossSheet();if(gone)return S.done();
    const[pdx,pdy,ptilt,pin]=pole,ca=Math.cos(rad(ptilt)),sa=Math.sin(rad(ptilt)),at=h=>{const b=bend*Math.pow(h/88,2);return[PX+pdx+b*ca+h*sa,G+pdy-h*ca+b*sa]};
    // a river stone with a hole, and the bamboo in it
    if(pin){S.blob([[PX-9,G-3,9,6,C.stone],[PX+9,G-2,10,5.6,C.stone],[PX,G-4,10,7.4,C.stone,2]],1,(x,y,t)=>(Math.round(x)*5+Math.round(y)*3)%13===0?C.stone[Math.max(0,t-1)]:null)}
    {const o=[];for(let h=pin?3:-6;h<=86;h+=.4){const q=at(h),n=h%15<1.4;for(let d=-1.9;d<=1.9;d+=.5)o.push([q[0]+d*ca,q[1]+d*sa,n?(d<0?C.bam[1]:C.bam[0]):C.bam[d<-.9?3:d<.5?2:1]])}S.part(o,1);for(const h of[18,48]){const q=at(h);S.shard(q[0]+1,q[1],9,3.4,-38+ptilt,C.bam,1).shard(q[0]+1,q[1],7,3,-6+ptilt,C.bam,1)}}
    const top=at(86);S.blob([[top[0],top[1]-3.4,3.6,3.6,C.gold]],1);const wq=at(78.5);
    const Q=[F,M,K],E=[eF,eM,eC],out=WHO.map((w,i)=>{const q=Q[i],[limp,amp,dx,dy,ang,wd,sw,op,sc]=q;if(sc<.06)return null;const b=at(G-w.y),A=spine(w,q,ph,sc).map(e=>[e[0]+b[0]-PX,e[1]+(b[1]-w.y)]);
      if(tr[i]>0){const d=D-behind[i],B=[];for(let j=0;j<=N;j++)B.push(onRing(d-w.len*j/N));for(let j=0;j<=N;j++)A[j]=[mix(A[j][0],B[j][0],tr[i]),mix(A[j][1],B[j][1],tr[i])]}return A});
    // strings, while they hold
    WHO.forEach((w,i)=>{const q=Q[i];if(!out[i]||q[9]<.5||tr[i]>.1)return;const m=out[i][0],b=at(G-w.y),r=w.r*.8,o=[];for(const s of[-1,1]){const n=Math.ceil(Math.hypot(m[0]-b[0],r)*1.4);for(let j=0;j<=n;j++){const u=j/n;o.push([mix(b[0],m[0],u),mix(b[1],m[1]+s*r,u),'#fff4dc'])}}S.part(o,1)});
    const suck=F[7]>1.2;(suck?[1,2,0]:[0,1,2]).forEach(i=>{const w=WHO[i];if(!out[i])return;const[limp,,,,,wd,sw,op,sc]=Q[i];const fl=tr[i]>.5?1:wd<0?-1:1;carp(S,w,out[i],{limp,sw,open:op,eye:E[i],flip:fl,sc:tr[i]>.5?1:sc,ph,solid:suck||tr[i]>.5,horn:i?0:horn})});
    wheel(S,wq[0],wq[1],wh);
    return clipGround(S).done();
  }
  // limp, wave, dx, dy, angle, facing, swell, mouth, size, string
  const J=(o={})=>[o.limp||0,o.amp==null?13:o.amp,o.dx||0,o.dy||0,o.a||0,o.w==null?1:o.w,o.sw||0,o.op==null?1:o.op,o.sc==null?1:o.sc,o.st==null?1:o.st];
  const all=o=>({F:J(o),M:J(o),K:J(o)});
  const BASE={dx:0,y:0,...all(),eF:'see',eM:'see',eC:'see',ph:0,wh:0,bend:0,pole:[0,0,0,1],D:D0,tr:[0,0,0],gone:0,horn:0,size:1.05};
  const BAG=all({limp:1,amp:3,op:.5}),ZZ={eF:'shut',eM:'shut',eC:'shut'},MAD={eF:'angry',eM:'angry',eC:'angry'},OW={eF:'hurt',eM:'hurt',eC:'hurt'};
  // on the way into father's mouth, tail first
  const IN=(i,sc,a)=>{const w=WHO[i],l=w.len*sc;return{amp:8,a,sc,st:0,dx:WHO[0].x-1-Math.cos(rad(a))*l-w.x,dy:WHO[0].y+1-Math.sin(rad(a))*l-w.y}};
  const HIT={bend:17,F:J({a:-13,amp:26}),M:J({a:-6,amp:28}),K:J({a:6,amp:30}),...OW};
  const LET=8,COIL=18,DASH=27,DHIT=30,HOME=43,SUCK=6,FULL=17,BLOW=29,GHIT=32;
  const SH=40;
  MONSTERS.koinobori=boss4(draw,BASE,{
    arrive:[[{gone:1,size:.3},4],[k=>({...all({a:-86,amp:7,op:.6}),...ZZ,pole:[30-k*7.5,-104+k*26,10-k*2.5,0],ph:k*.2,size:.5+k*.1}),4,1],[{...all({limp:.8,amp:4,a:30,op:.5}),...ZZ,pole:[0,3,0,1],bend:-10},1,1],[k=>({...BAG,...ZZ,bend:15*Math.cos(k*1.5)*Math.exp(-k*.2),wh:Math.sin(k*1.5)*20*Math.exp(-k*.2)}),15,1],[k=>({...BAG,...ZZ,eF:k>4?'down':'shut',wh:k*2}),8,1],
      [k=>({F:J({amp:16,a:-4}),M:J({limp:1,amp:3,op:.5}),K:J({limp:1,amp:3,op:.5}),eF:'wide',eM:'shut',eC:'shut',ph:k*.09,wh:20+k*k*4,bend:4}),5,3,'back'],[k=>({F:J({amp:15}),M:J({amp:16,a:-4}),K:J({limp:1,amp:3,op:.5}),eF:'see',eM:'wide',eC:'shut',ph:.45+k*.09,wh:120+k*35,bend:5}),5,3,'back'],[k=>({F:J({amp:14}),M:J({amp:15}),K:J({amp:20,a:-6}),eC:'wide',ph:.9+k*.09,wh:295+k*38,bend:6}),6,3,'back'],[k=>({F:J({amp:18,a:-5}),M:J({amp:18,a:-3}),K:J({amp:20}),...MAD,ph:1.44+k*.08,wh:523+k*30,bend:3}),7,2],[{ph:2,wh:720},4,4]],
    idle:[[k=>({ph:k*.05,wh:k*9}),SH,2],[k=>{const u=k/SH,l=(a,b)=>ss((k-a)/9)*(1-ss((k-b)/10)),f=l(12,18)*.42,m=l(6,22)*.8,c=l(2,29);return{ph:2+k*.05,wh:360+(k<30?9*Math.max(0,k-k*k*.016):9*30*.52+(k-30)*21.9),F:J({limp:f,amp:13}),M:J({limp:m,amp:13}),K:J({limp:c,amp:13+(k>31?6:0)}),eF:k>12&&k<20?'down':k>=20&&k<28?'wide':'see',eM:k>9&&k<27?'shut':'see',eC:k>5&&k<31?'shut':k>=31&&k<36?'wide':'see',bend:k>28?3*Math.sin((k-28)/12*3.14):0}},SH,1]],
    // three carp, one dragon
    dragon:[[{...all({amp:5,op:.4}),...MAD,bend:8,wh:-60},LET-2,5],[{...all({amp:4,dx:5,op:.2}),...MAD,bend:11,wh:-80},2,2],[k=>{const u=ss((k+1)/(COIL-LET));return{...MAD,...all({amp:16,st:0}),D:mix(D0,D1,u),tr:[cl((k+1)/3),cl((k-1)/4),cl((k-3)/4)],wh:-80+k*k*6,bend:-6+k*.6,ph:k*.07}},COIL-LET,1],[k=>({...MAD,...all({st:0,op:1.1}),D:D1-k*1.5+(k%2),tr:[1,1,1],horn:cl(k/3),wh:560+k*50}),DASH-COIL,1],[k=>({...MAD,...all({st:0,op:1.15}),D:mix(D1-12,DH,(k+1)/(DHIT-DASH+1)*((k+1)/(DHIT-DASH+1))**.3)+Math.max(0,k-3)*25,tr:[1,1,1],horn:1,wh:1100+k*90,bend:-12+k}),14,1],
      [(k,u)=>({...all({dx:120,st:0}),bend:Math.sin(k*1.2)*4,wh:2300+k*60}),HOME-DASH-14,1],[k=>({F:J({dx:110*(1-ss((k+3)/8)),amp:22,st:k>5?1:0}),M:J({dx:110*(1-ss((k)/8)),amp:22,st:k>8?1:0}),K:J({dx:130*(1-ss((k-3)/9)),amp:24,st:k>12?1:0}),ph:k*.09,wh:2480+k*40,eC:'wide'}),14,1],[{ph:1.3,wh:3240,eC:'shut',eM:'see'},5,4]],
    // breathe in
    gulp:[[{eF:'down',F:J({op:.3,amp:8}),eC:'back',ph:.1},SUCK-1,3],[k=>({eF:'angry',F:J({op:1.35,amp:6,a:-3,sw:k*.02}),M:J({...IN(1,1.02-k*.02,-20-k*9),dx:-k*2.4,dy:k*k*.7,st:k<3?1:0}),K:J({amp:28,a:-20-k*9,dx:-k*2,dy:-k*k*.7,st:k<2?1:0}),eM:'wide',eC:'wide',ph:.2+k*.13,wh:-k*k*8,bend:-3}),5,1],
      [k=>({eF:'angry',F:J({op:1.35,amp:5,sw:.1+k*.09}),M:J(IN(1,k<4?1-.22*k:0,-58)),K:J(k<3?{amp:26,a:-62,dx:-12-k*2,dy:-10-k*3,st:0}:IN(2,k<7?1-.24*(k-3):0,-58)),eM:'wide',eC:'wide',ph:.8+k*.13,wh:-200-k*70,bend:-4}),FULL-SUCK-5+1,1],
      [k=>({eF:'wide',F:J({op:.12,amp:0,sw:Math.min(1,.62+k*.1)+(k%2)*.05,dy:6,a:k%2}),M:J({sc:0}),K:J({sc:0}),bend:4+k*.5,wh:-620}),BLOW-FULL-3,3,'back'],[{eF:'angry',F:J({op:.1,amp:0,sw:1.1,dy:7,dx:3}),M:J({sc:0}),K:J({sc:0}),bend:12,wh:-600},2,2],
      [k=>({eF:'angry',F:J({op:1.4,amp:10,sw:[.9,.55,.25,.1,.02][k],dy:6-k*1.5}),M:J({sc:[.3,.7,1,1,1][k],dx:[-4,-22,-58,-72,-70][k],dy:[-26,-20,-8,2,6][k],a:-4,amp:10,st:0,op:1.2}),K:J({sc:[.4,.9,1,1,1][k],dx:[-22,-56,-73,-62,-54][k],dy:[-42,-32,-22,-32,-40][k],a:[0,-4,-6,-50,-80][k],amp:14,st:0,op:1.2}),eM:'wide',eC:k<2?'wide':'hurt',bend:-10+k*2,wh:-600+k*140,ph:k*.2}),5,1],
      [k=>({eF:'hurt',F:J({limp:ss((k+1)/5)*.95,amp:4,op:.7}),M:J({dx:-70+k*1.5,dy:6-k*.8,a:-8,amp:22,st:0}),K:J({dx:-54+k*1,dy:-40+k*2,a:-80-k*16,amp:20,st:0}),eM:'back',eC:'hurt',ph:1+k*.1,wh:100+k*20,bend:0}),7,1],
      [(k,u)=>({eF:u<.5?'shut':'wide',F:J({limp:.95*(1-ss((k-6)/5)),amp:10,op:.8}),M:J({dx:-60*(1-ss(u*1.2)),dy:-14*Math.sin(u*3.14),a:-10*(1-u),amp:20,st:u>.8?1:0}),K:J({dx:-48*(1-ss(u*1.1)),dy:-26*(1-ss(u))-8*Math.sin(u*3.14),a:mix(-190,-360,ss(u*1.4)),amp:18,st:u>.88?1:0}),eM:'back',eC:u<.4?'hurt':'see',ph:1.7+k*.07,wh:240+k*34}),13,1],[{ph:2.7,wh:720,K:J({a:-360})},1,1],[{ph:3,wh:720},4]],
    hurt:[[k=>({...HIT,bend:17+wob(k,1),ph:k*.2,wh:k*80}),5,1],[{...all({limp:.55,amp:8}),bend:-9,...ZZ,eF:'wide',ph:1.1,wh:360},4,2],[{bend:3,ph:1.5,wh:400},1,2],[{ph:2,wh:360},3,3]],
    escape:[[k=>({...HIT,bend:17+wob(k,1),ph:k*.2,wh:k*80}),6,1],[k=>({...all({limp:.8,amp:5}),eF:'shut',eM:'shut',eC:k>5?'wide':'shut',bend:7*Math.cos(k*1.2)*Math.exp(-k*.25),ph:1.2+k*.03,wh:400+k*4}),10,3],
      [k=>{const u=k/16;return{F:J({limp:.8*(1-ss((k-3)/5)),amp:9}),M:J({limp:.8*(1-ss((k-1)/5)),amp:10}),K:J({amp:26,a:-16-10*Math.sin(k*.5),dx:u*u*70+k,dy:-k*2-u*u*62,st:0,w:mix(1,-1,ss((k-4)/5))}),eF:k>4?'back':'shut',eM:k>3?'wide':'shut',eC:'wide',ph:1.6+k*.09,wh:440+k*22,bend:4}},12,2],
      [k=>{const u=k/14;return{F:J({amp:12}),M:J({amp:24,a:-14,dx:Math.max(0,u-.15)**2*150,dy:-k*1.4-u*u*76,st:0,w:mix(1,-1,ss(k/4))}),K:J({amp:26,a:-20,dx:52+k*8,dy:-60-k*5,st:0,w:-1}),eF:k<7?'back':'wide',eM:'back',eC:'wide',ph:2.7+k*.09,wh:700+k*20,bend:4+k*.2}},14,1],
      [k=>({F:J({amp:5,op:.3,dy:k%2}),M:J({sc:0,dx:170,st:0}),K:J({sc:0,dx:170,st:0}),eF:'angry',pole:[wob(k,.6),-Math.min(4,k*.6),0,1],bend:-6-k*.5,ph:4+k*.1,wh:980}),8,2],[(k,u)=>({F:J({amp:26,a:8,w:mix(1,-1,ss((k-1)/4))}),M:J({sc:0,dx:170,st:0}),K:J({sc:0,dx:170,st:0}),eF:'back',pole:[Math.pow(u,1.4)*170-6*Math.sin(u*3.14),-6-u*u*70,14*Math.min(1,k/4),0],ph:4.8+k*.11,wh:980+k*50,size:1.05*(1-u*.7)}),20,1],[{gone:1,size:.01},12]]
  },{hits:{dragon:DHIT,gulp:GHIT},shake:{arrive:8,dragon:DHIT,gulp:GHIT},gone:72});
  const MM=MONSTERS.koinobori;MM.base=BASE;MM.len=MM.moves.idle.length;

  // ---- wind you can see: long thin brush lines, and scraps of the five colours
  const at=(mv,k)=>MM.moves[mv][mv==='idle'?((Math.floor(k)%MM.len)+MM.len)%MM.len:Math.max(0,Math.min(MM.moves[mv].length-1,Math.floor(k)))][0];
  const gust=(p,x,y,l,seed=0,c=['#ffffff','#fff4dc','#a8a4a8'],curl=0)=>{for(let i=0;i<l;i++){const u=i/l;if(u>.7&&(i+seed)%3===0)continue;const Y=y+Math.sin(u*4+seed)*1.6;p(x+i,Y,c[u<.5?0:1]);if(u>.12&&u<.72)p(x+i,Y+1,c[u<.4?1:2])}if(curl)for(let a=0;a<4.6;a+=.2){const r=5-a*.7;p(x-1-Math.sin(a)*r,y-5+Math.cos(a)*r,c[0]);p(x-1-Math.sin(a)*r,y-4+Math.cos(a)*r,c[2])}};
  const DK={'#2c8ce0':'#1c4c9c','#e84038':'#8c1830','#ffd040':'#c07c18','#ffffff':'#b8aca8','#3cb46c':'#1c6c4c'};
  const tape=(p,x,y,a,c,k)=>{for(let i=0;i<18;i++){const X=x+Math.cos(a)*i,Y=y+Math.sin(a)*i+Math.sin(i*.36+k*.7)*(1+i*.1),d=DK[c];p(X,Y,c);p(X,Y+1,i%7<3?c:d);if(i>3&&i<15)p(X,Y+2,d)}};
  const scale=(p,x,y,f,c)=>{const w=[3,2,1,2][f&3];for(let j=0;j<5;j++)for(let i=-w;i<=w;i++){const e=(i/w)**2+((j-1)/3.4)**2;if(e<=1.05)p(x+i,y+j,e>.62?c.rim:c.c[j<2?3:2])}};
  const flakes=(p,k,x,y,n,seed,life=22,who=[C.dad,C.mum,C.kid])=>{if(k<0||k>life)return;for(let i=0;i<n;i++){const r=j=>fxRand(i,seed+j),v=2+r(1)*3,a=r(2)*6.28,X=x+Math.cos(a)*v*Math.min(k,7)*1.3+Math.sin(k*.5+i)*3,Y=y+Math.sin(a)*v*Math.min(k,6)*.8+Math.max(0,k-4)*(1+r(3));if(Y<GY+2&&k<life-r(4)*6)scale(p,X,Y,k+i>>1,who[i%who.length])}};
  BOSS_FX.koinobori=function(p,mv,k,FX){const{puff,star,bits,ring,glint}=FX,SN=BC.snow;
    if(mv==='idle'){const q=k%MM.len;for(let i=0;i<5;i++){const u=((q*1.0+i*16)%80)/80;if(q>50&&q<70)continue;const x=212-u*250;gust(p,-x+196,[14,46,69,24,86][i],24,i)}if(q>=70&&q<80)for(let i=0;i<4;i++)gust(p,40+(q-70)*14,20+i*18,34,i);if(q>=52&&q<66)for(let i=0;i<3;i++){const u=q-52;p(PX+30+i*8,GY-20+u*.8,'#b8a890')}}
    if(mv==='arrive'){if(k>=3&&k<8)for(let i=0;i<4;i++)for(let j=0;j<20;j++)p(PX+30-(k-4)*7.5-6+i*4,Math.max(0,-20+(k-4)*26)-j-i*5,'#fff4dc');puff(p,k-8,PX-14,GY,12,SN,2);puff(p,k-8,PX+16,GY,12,SN,5);puff(p,k-9,PX,GY-4,9,SN,7);ring(p,k-8,PX,GY+2,10,54,SN,.2,9);bits(p,k-8,PX,GY-4,18,SN,{sp:4,up:3,seed:4});star(p,k-8,PX,GY-3,12,C.gold);
      if(k>=31&&k<60)for(let i=0;i<7;i++)gust(p,((k-31)*13+i*37)%250-40,12+i*13,30,i,undefined,i%3===0);
      for(const[t,x,y,r,c]of[[32,150,30,13,C.dad],[37,142,57,11,C.mum],[42,134,78,9,C.kid]]){puff(p,k-t-1,x,y,r,['#c8b896','#e4d8bc','#fbf3e2','#ffffff'],t);star(p,k-t-1,x-30,y,9,C.gold);flakes(p,k-t-1,x,y,5,t,18,[c])}}
    if(mv==='dragon'){for(const y of[30,57,78])star(p,k-LET-(y>30?2:0),PX+3,y,7,C.gold);
      if(k>=LET&&k<DASH)for(let i=0;i<6;i++){const a=k*.42+i*1.05,rx=54,ry=43;for(let j=0;j<16;j++){const g=a+j*.045;p(140+Math.cos(g)*(rx+i%2*4),47+Math.sin(g)*(ry+i%2*4),j<10?'#ffffff':'#c4b8a8')}}
      glint(p,k-COIL-2,96,26,5,C.gold);
      if(k>=DASH&&k<DASH+13)for(let i=0;i<9;i++){const x=150-((k*31+i*43)%190);gust(p,x,24+i*8,40,i)}
      // you are inside it: the near side of the cloth goes over you
      if(k>=DHIT-1&&k<DASH+13){const g=near(at(mv,k));for(let y=30;y<GY+2;y++)for(let x=1;x<92;x++){const c=g[y][x];if(c&&(y>74+((x>>1)&1)||(x+y)%2===0))p(x,y,c)}}
      star(p,k-DHIT,HX+14,GY-28,20,C.gold);ring(p,k-DHIT,HX+4,GY+1,10,54,SN,.26,9);for(let i=0;i<4;i++)puff(p,k-DHIT-i*2,HX+24-i*14,GY+2,11,SN,i);flakes(p,k-DHIT,HX+6,GY-28,12,5,26);
      for(let i=0;i<10;i++){const q=k-DHIT-2-i*.7;if(q>=0&&q<14)tape(p,HX+40-q*9+i*5,30+((i*17)%50)+Math.sin(q*.6+i)*4,0,C.five[i%5],k+i)}
      for(const[t,y]of[[HOME+6,30],[HOME+9,57],[HOME+13,78]])star(p,k-t,PX+4,y,7,C.gold)}
    if(mv==='gulp'){const mx=PX+3,my=30;
      if(k>=SUCK&&k<FULL+1)for(let i=0;i<16;i++){const u=((k*.16+i*.0625)%1),a=mix(150,262,((i*5)%16)/15)*Math.PI/180,R=(1-u*u)*78+4,x=mx+Math.cos(a)*R,y=my-Math.sin(a)*R*.86;for(let j=0;j<9;j++)p(x+Math.cos(a)*j,y-Math.sin(a)*j*.86,j<5?'#ffffff':'#c4b8a8')}
      if(k>=SUCK&&k<FULL)for(let i=0;i<12;i++){const u=((k*.12+i*.083)%1),x0=40+i*7,x=mix(x0,mx,u*u),y=mix(GY,my,u*u)-Math.sin(u*3.1)*6;p(x,y,'#ffffff');p(x+1,y,'#ffffff');p(x,y+1,SN[1])}
      star(p,k-13,mx,my,9,C.gold);star(p,k-16,mx,my,8,C.gold);if(k>=FULL+3&&k<BLOW)for(let i=0;i<5;i++){const a=fxRand(i,k)*6.28;for(let j=0;j<5;j++)p(150+Math.cos(a)*(40+j),38+Math.sin(a)*(38+j),'#ffffff')}
      if(k>=FULL+4&&k<BLOW-1&&k%4<3){const y=16+((k-FULL)*2);p(PX+14,y,'#8cd4ff');p(PX+14,y+1,'#8cd4ff');p(PX+13,y+1,'#ffffff')}
      const b=k-BLOW;if(b>=0&&b<11){const n=b<7?14:14-(b-6)*3;for(let i=0;i<n;i++){const v=(i/14-.5)*2,u0=((b*.34+i*.29)%1),L=26+i%4*8,d=Math.min(108,(b+1)*36);for(let j=0;j<L;j++){const s=u0*d+j;if(s>d)continue;const x=mx-4-s,y=my+6+s*.3+v*(4+s*.3)+Math.sin(s*.09+i)*2;p(x,y,j>L*.6?'#ffffff':'#fff0d0');if(j>L*.2&&j<L*.8)p(x,y+1,'#b4aaac')}}
        for(let i=0;i<8;i++){const s=((b*30+i*19)%112);tape(p,mx-8-s,my+4+s*.32+Math.sin(i*2+b)*(4+s*.18),2.8,C.five[i%5],k+i)}}
      star(p,k-BLOW,mx-4,my+2,13,C.gold);star(p,k-GHIT+1,HX+10,GY-36,17,C.gold);star(p,k-GHIT-1,HX+10,GY-26,20,C.gold);ring(p,k-GHIT,HX+4,GY+1,10,56,SN,.26,9);for(let i=0;i<4;i++)puff(p,k-GHIT-i,HX+20-i*13,GY,12-i,SN,i+3);flakes(p,k-GHIT,HX+8,GY-34,9,12,24,[C.kid,C.mum]);
      if(k>=GHIT+3&&k<GHIT+12){const u=k-GHIT-3;puff(p,u,PX-8,34,6,['#c8b896','#e4d8bc','#fbf3e2','#ffffff'],9)}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,PX+18,44,15,C.gold);flakes(p,k,PX+34,46,mv==='escape'?14:9,3,22);if(k<8)for(let i=0;i<5;i++)gust(p,150+k*4,20+i*15,26,i)}
    if(mv==='escape'){star(p,k-17,PX+3,78,8,C.gold);star(p,k-30,PX+3,57,8,C.gold);for(let i=0;i<2;i++){const q=k-18-i*12;if(q>=0&&q<20){const y=[78,57][i]+q*q*.12;if(y<GY)for(let j=0;j<6;j++)p(PX+3+j*.7,y+Math.sin(j+q*.6)*1.4,'#fff4dc')}}
      if(k>16&&k<72)for(let i=0;i<5;i++)gust(p,((k-16)*12+i*53)%260-40,14+i*17,30,i,undefined,i%2===0);if(k>=42&&k<50)for(let i=0;i<3;i++)puff(p,(k-42+i*3)%8,PX-8+i*8,GY,5,SN,i);puff(p,k-50,PX-10,GY,13,SN,3);puff(p,k-50,PX+10,GY,13,SN,6);bits(p,k-50,PX,GY-2,20,SN,{sp:4,up:4,seed:6});star(p,k-50,PX,GY-4,12,C.gold)}
  };
  let nearK=null,nearG=null;const near=q=>{if(nearK!==q){nearK=q;nearG=draw(q)}return nearG};
}
