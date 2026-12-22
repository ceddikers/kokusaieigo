'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Shortcake slime: a Christmas cake that never quite set, so its layers slide about like drawers. Everything it does, it does for
// the strawberry. It has only one, it is a very good one, and it has seen how you look at it.
{
  const W0=208,H0=112,X0=126,G0=104,R_=Math.PI/180;
  const C={sponge:['#a85f2c','#e09c48','#f8cc7a','#ffe9b4'],crust:['#7c3c22','#b4662c','#d08a3e','#e8ae62'],cream:['#a79fd6','#d9d6f2','#f7f4ff','#ffffff'],red:['#8a1238','#d6263e','#ff5c52','#ffb4a2'],cut:['#c23a4c','#ff8f86','#ffd9cc','#fff4ea'],
    gold:['#7c4a1c','#c98a2e','#f4c65a','#fff0b4'],choc:['#2e1420','#54283a','#7e4048','#b0706a'],leaf:['#17503f','#2c8a5a','#5cc47c','#b4f4b0'],mouth:'#6e1836'};
  const mix=(a,b,t)=>a+(b-a)*t,mod=(a,n)=>((a%n)+n)%n,hash=(a,b)=>mod(Math.imul(a*7+b*13+5,2654435761)>>>7,97);
  // a round slab seen from a little above: (cx,y) is the middle of its top. side(angle, how far down, tone) and top(u,v) give the colours; deep(angle): how far down the side goes
  const slab=(S,cx,y,rx,ry,h,side,top,sep,deep)=>{const o=[];for(let i=-Math.floor(rx);i<=rx;i++){const u=i/rx,q=Math.sqrt(Math.max(0,1-u*u))*ry,a=Math.asin(Math.max(-1,Math.min(1,u))),d=deep?deep(a):h,y0=Math.round(y+q);
      for(let j=0;j<=d;j++){const w=u+(hash(i+3,j*3)-48)/620,t=w<-.86?2:w<-.3?3:w<.36?2:w<.78?1:0,c=side(a,j,t,i,d);if(c)o.push([cx+i,y0+j,c])}
      if(top)for(let b=Math.round(y-q);b<y0;b++){const c=top(u,(b-y)/ry,i);if(c)o.push([cx+i,b,c])}}
    return S.part(o,sep)};
  const rod=(S,P,w0,w1,R,sep)=>{const o=[],[a,b,c]=P,n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1]))*1.8)+1;for(let i=0;i<=n;i++){const t=i/n,q=1-t,x=q*q*a[0]+2*q*t*b[0]+t*t*c[0],y=q*q*a[1]+2*q*t*b[1]+t*t*c[1],dx=2*q*(b[0]-a[0])+2*t*(c[0]-b[0]),dy=2*q*(b[1]-a[1])+2*t*(c[1]-b[1]),l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,w=mix(w0,w1,t)/2;
      for(let d=-w;d<=w;d+=.6){const z=-(nx*d*.5+ny*d*.85)/w;o.push([x+nx*d,y+ny*d,R[z>.5?3:z>-.15?2:z>-.65?1:0]])}}return S.part(o,sep)};
  // the strawberry, tip up, its foot at (x,y), turned a degrees about its middle
  const berry=(S,x,y,a=0,k=1,sep=1)=>{const o=[],c=Math.cos(a*R_),s=Math.sin(a*R_),R=9*k;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const u=(i*c+j*s)/k,v=(-i*s+j*c)/k,w=v<-7||v>5.6?0:v<-1?.9+Math.sqrt((v+7)/6)*5:5.9-Math.max(0,(v-1)/4.6)**2.4*3.6;if(!w||Math.abs(u)>w)continue;
      const l=-(i/w)*.5-(j/7)*.75,row=Math.round(v),seed=mod(Math.round(u)+(mod(row,4)<2?0:2),4)===0&&row%2===0&&Math.abs(u)<w-1.2;let t=l>.62?3:l>.02?2:l>-.5?1:0;o.push([x+i,y-5.6*k+j,Math.hypot(i/k+2.2,j/k+2.6)<1.3?'#ffffff':seed?(t>1?'#ffe08a':'#e89a4a'):C.red[t]])}
    return S.part(o,sep)};
  const EYES={open:['.kkk.....kkk.','kwwkk...kwwkk','kwwkk...kwwkk','kkkkk...kkkkk','kkkkk...kkkkk','.kkk.....kkk.'],shut:['.............','.............','k...k...k...k','.kkk.....kkk.','.............'],happy:['.............','.kkk.....kkk.','k...k...k...k','k...k...k...k','.............'],
    wide:['.kkk.....kkk.','kwwwk...kwwwk','kkkwk...kkkwk','kkkwk...kkkwk','kwwwk...kwwwk','.kkk.....kkk.'],angry:['kk.........kk','.kkkk...kkkk.','kwkkk...kwkkk','kwkkk...kwkkk','kkkkk...kkkkk','.kkk.....kkk.'],hurt:['k...k...k...k','.k.k.....k.k.','..k.......k..','.k.k.....k.k.','k...k...k...k'],
    sly:['.............','kkkkk...kkkkk','kkkww...kkkww','kkkww...kkkww','.www.....www.'],up:['.kkk.....kkk.','kkkwk...kkkwk','kkkwk...kkkwk','kwwwk...kwwwk','kwwwk...kwwwk','.kkk.....kkk.'],sleepy:['.............','.............','kkkkk...kkkkk','kkkkk...kkkkk','.kkk.....kkk.'],
    back:['.kkk.....kkk.','kwwwk...kwwwk','kwkkk...kwkkk','kwkkk...kwkkk','kwwwk...kwwwk','.kkk.....kkk.']};
  const MOUTH={smile:['m......m','.m....m.','..mmmm..'],flat:['.......','.mmmmm.','.......'],o:['.mmm.','mrrrm','mrrrm','.mmm.'],wail:['.mmmmm.','mmrrrmm','mrrrrrm','mrrrrrm','.mmmmm.'],smug:['.....m.','m...mm.','.mmmm..'],grin:['mmmmmmm','mrrrrrm','.mrrrm.','..mmm..'],wavy:['.m...m.','m.m.m.m','...m...'],sleep:['..mm..','..mm..']};
  const K={k:'#3a1826',w:'#ffffff',m:'#5e1838',r:'#ff7c84'};
  const PLAQUE=['ccccccccccccccc.','cdddddddddddddcc','cdwdwdwdwdddwdcc','cdwdwdwdwwdwwdcc','cdwwwdwdwdwdwdcc','cddwddwdwdddwdcc','cddwddwwwdddwdcc','cdddddddddddddcc','cccccccccccccccc'];
  // where everything is: the layers from the bottom, each with its height and how far it has slid
  const HS=[8,7,15,3];
  function rig(p){const{x=0,sq=0,hs=HS,o=[0,0,0,0],gap=0,y=0,lift=0}=p,X=X0+x,gy=G0-1-y,k=1-sq*.035,rx=27+sq*.6,ry=5.6+sq*.12,h=hs.map(v=>v*k),y1=gy-6-h[0],y2=y1-h[1],y3=y2-gap-h[2],y4=y3-h[3]*.4;
    return{X,gy,rx,ry,h,xs:o.map(v=>X+v),ys:[y1,y2,y3-lift,y4-lift],top:[X+o[3],y4-lift-1]}}
  const rosette=(S,x,y,k=1)=>{const o=[];for(let j=-6;j<=2;j++)for(let i=-4;i<=4;i++){const w=(j>-1?4-(j>1?1:0):4.2-(-1-j)*.86)*k;if(j<-5.4*k||Math.abs(i)>w)continue;const v=mod(j*2+i+20,5)<1.6,l=-i*.16-j*.07;let t=l>.42?3:l>-.2?2:1;if(v)t=Math.max(0,t-1);o.push([x+i,y+j,C.cream[t]])}S.part(o,1)};
  function draw(p){
    const{eyes='open',mouth='smile',arms=null,br=[0,0,0],plate=1,ros=9,drip=1,tilt=0,no=0,cuts=0,slices=null,dome=0,plaque=1,blush=1,cap=1}=p,S=pxSheet(W0,H0),r=rig(p),{X,gy,rx,ry,h,xs,ys}=r,K1=Math.round;
    if(slices){for(const q of slices)slice(S,X0+q[0],G0-1-q[1],q[2],q[3]||0,q[4]||0,q[5]||0,q[6]||0);for(let q=G0+3;q<H0;q++)S.g[q].fill(null);return S.done()}
    // the gold paper plate
    if(plate)slab(S,X,gy-3,rx+7,ry+2.4,1,(a,j,t,i)=>j&&mod(i,4)===0?null:C.gold[j?1:t],(u,v,i)=>{const d=u*u+v*v;return d>.9?C.gold[mod(Math.round(Math.atan2(v,u)*11),2)?3:2]:d>.76?C.gold[1]:u*.6+v>.35?C.gold[1]:C.gold[2]},0);
    const sp=(n,big)=>(a,j,t,i,d)=>{const q=Math.round(a*17),s=hash(q+n*31,j);if(j===0||j===K1(d)&&n===0)return C.crust[t];if(j===K1(d))return C.crust[Math.max(0,t-0)];return s<9&&t>0?C.sponge[t-1]:s>90&&t<3?C.sponge[t+1]:C.sponge[t]},sTop=(u,v,i)=>C.sponge[u*.5+v>.3?1:2];
    const far=Math.abs(xs[2]-xs[0])>24; // pulled right out: the filling stretches between the two halves
    if(h[0]>0)slab(S,xs[0],ys[0],rx,ry,h[0],sp(0),dome?(u,v)=>C.crust[u*.5+v>.2?1:2]:sTop,1);
    if(dome&&h[0]>0){S.blob([[xs[0],ys[0]+1,rx-1,ry+dome,C.crust]],0,(a,b,t)=>b>ys[0]+ry*.6?C.sponge[1]:hash(a-K1(xs[0]),b)<8?C.crust[Math.max(0,t-1)]:null)}
    // the filling: cream, and halves of strawberry all the way round
    const lump=a=>h[1]+1.4*Math.sin(a*5+1)+.9*Math.sin(a*11);
    if(h[1]>1){
      if(far){const x0=xs[0],x1=xs[2],ym=ys[1]+4,o=[],n=Math.abs(x1-x0),s=Math.sign(x1-x0);for(let i=0;i<=n;i++){const u=i/n,X1=x0+s*i,ty=mix(ys[1]+2,ys[2]+h[2]+2,u)+Math.sin(u*Math.PI)*4,th=mix(8,8,u)-Math.sin(u*Math.PI)*3.6+Math.sin(i*.7)*.7;for(let j=0;j<=th+4;j++){const v=j/(th+4);o.push([X1,ty+j,C.cream[v<.2?3:v<.55?2:v<.82?1:0]])}}S.part(o,1);
        for(let i=1;i<6;i++){const u=i/6,X1=K1(mix(x0,x1,u)),ty=K1(mix(ys[1]+2,ys[2]+h[2]+2,u)+Math.sin(u*Math.PI)*4)+3;S.map(['.rrr.','rppwr','rpwpr','.rrr.'],{r:C.red[1],p:C.cut[1],w:C.cut[3]},X1-2,ty,0)}}
      slab(S,xs[1],ys[1],rx+.8,ry+.2,h[1],(a,j,t)=>C.cream[j<1?Math.min(3,t+1):t],(u,v)=>C.cream[u*.5+v>.4?1:2],1,lump);
      const G=[-76,-50,38,60,80].concat(mouth==='none'?[-26,0,18]:[]);for(const g of G){const a=(g+(p.spin||0))*R_,w=2.7*Math.cos(a)+.5,cx=xs[1]+Math.sin(a)*(rx+.4),cy=ys[1]+Math.cos(a)*ry+h[1]*.5+.5,o=[];for(let j=-3;j<=2;j++)for(let i=-3;i<=3;i++){const d=(i/w)**2+((j+.4)/3)**2;if(d<=1)o.push([cx+i,cy+j,d>.55?C.red[g<20?2:1]:d>.16?C.cut[1]:C.cut[3]])}S.part(o,0)}}
    // the mouth, wide open: the top half lifts off
    if(p.gap>1)slab(S,xs[2],ys[2]+h[2],rx-1.5,ry-.4,p.gap+1,(a,j,t)=>j>p.gap-2?'#a83454':C.mouth,null,0);
    if(h[2]>0)slab(S,xs[2],ys[2],rx,ry,h[2],sp(2),sTop,1);
    // cream on top, running down the side here and there
    const run=a=>h[3]+drip*(1.6+2.1*Math.sin(a*3.1+.6)+1.7*Math.sin(a*7.3+2)+(a>.5&&a<.8?5:0)+(a<-1&&a>-1.25?4:0)-(a>-.85&&a<.12?2.4:0)),front=[],back=[];
    if(h[3]>0&&cap){slab(S,xs[3],ys[3],rx+1,ry+.3,h[3],(a,j,t,i,d)=>C.cream[j>d-1.4?Math.max(0,t-1):t],(u,v,i)=>u*u+v*v>.93?C.cream[3]:C.cream[mod(K1(Math.hypot(u*rx,v*ry*3.4)*.42),3)===0?1:2],1,a=>Math.max(1,run(a)));
      for(let i=0;i<ros;i++){const a=(i*40+20)*R_;(Math.sin(a)>-.1?front:back).push([xs[3]+Math.cos(a)*(rx-3.6),ys[3]+Math.sin(a)*(ry-.8),Math.sin(a)])}
      for(const q of back.sort((a,b)=>a[2]-b[2]))rosette(S,K1(q[0]),K1(q[1]));
      if(plaque){const px=K1(xs[3]+3),py=K1(ys[3]-12);S.map(PLAQUE,{c:C.choc[2],d:C.choc[1],w:'#fff2d8'},px+1,py,1);S.part([[px+2,py+1,C.choc[3]],[px+3,py+1,C.choc[3]],[px+2,py+2,C.choc[3]]],0)}}
    if(cuts)for(let i=0;i<cuts;i++){const a=(i*72+54)*R_,o=[];for(let d=0;d<=1;d+=.04)o.push([xs[3]+Math.cos(a)*rx*d,ys[3]+Math.sin(a)*ry*d,C.cream[0]]);if(Math.sin(a)>-.1)for(let j=0;j<h[1]+h[2]+h[0]+6;j++)o.push([xs[3]+Math.cos(a)*rx,ys[3]+Math.sin(a)*ry+j,C.crust[0]]);S.part(o,0)}
    const bx=xs[3]-5+br[0],by=ys[3]+1.5+br[1],arm=(q,side)=>{const s=[xs[1]+side*(rx-1),ys[1]+4],e=[X+q[0],gy+q[1]],m=[Math.max(Math.abs(s[0]-X),Math.abs(e[0]-X))*side*1.16+X+side*3,(s[1]+e[1])/2+2];rod(S,[s,m,e],6.4,5.4,C.cream,1);S.blob([[e[0],e[1],4,3.6,C.cream]],1)};
    const put=()=>{if(!no)berry(S,bx,by,br[2])};
    if(br[1]>-3&&Math.abs(br[0])<30)put();
    for(const q of front.sort((a,b)=>a[2]-b[2]))rosette(S,K1(q[0]),K1(q[1]));
    // the face, on the upper sponge and the filling under it
    if(eyes){const fx=K1(xs[2])-16,fy=K1(ys[2]+ry*.86+h[2]*.5)-2;S.map(EYES[eyes],K,fx,fy);if(blush)S.part([[fx-3,fy+5],[fx-2,fy+5],[fx-3,fy+4],[fx+14,fy+5],[fx+15,fy+5],[fx+15,fy+4]].map(([a,b])=>[a,b,'#ff8d7c']));
      if(eyes==='angry'||eyes==='sly')S.map(eyes==='angry'?['ww.........ww','.www.....www.']:['.............','wwwww...wwwww'],{w:'#ffffff'},fx,fy-(eyes==='angry'?1:1));
      const m=MOUTH[mouth];if(m){const mx=K1(xs[2]*.5+xs[1]*.5)-9-(m[0].length>>1),my=K1(ys[1]+ry*.9+(m.length>3?-1:1));S.map(m,K,mx,my-(p.gap>1?p.gap>>1:0))}}
    if(arms){if(arms[0])arm(arms[0],-1);if(arms[1])arm(arms[1],1)}
    if(!(br[1]>-3&&Math.abs(br[0])<30))put();
    for(let q=G0+3;q<H0;q++)S.g[q].fill(null);return S.done();
  }
  // one slice, its tip to the left, standing with the middle of its foot at (x,y), turned a, squashed sq
  const kept={};
  function slice(S,x,y,...q){const n=q.join(),l=kept[n]||(kept[n]=cutSlice(...q));S.part(l.map(([i,j,c])=>[x+i,y+j,c]),1)}
  function cutSlice(eyes='open',a=0,hasBerry=0,onPlate=0,sq=0){
    const T=pxSheet(64,64),cx=30,gy=50,w=25,H=21-sq,o=[],at=i=>gy-H+i/w*4,bk=i=>i/w*9.5;
    if(onPlate)T.part(Array.from({length:41},(_,i)=>i-20).flatMap(i=>[0,1,2].map(j=>[cx+2+i,gy+2+j-(Math.abs(i)>17?1:0),j===2&&mod(i,4)<2?null:C.gold[j===0?3:i<0?2:1]])),0);
    // the outer side of the cake, cream; the cut face with its layers; and the top
    for(let i=0;i<=5;i++)for(let b=at(w)-i*1.7;b<=gy+3-i*1.7;b++)o.push([cx+13+i,b,C.cream[i<2?1:0]]);
    for(let i=0;i<=w;i++){const t0=at(i),t1=gy-1+i/w*4;for(let b=Math.round(t0);b<=t1;b++){const v=(b-t0)/(t1-t0),t=i<4?3:i<16?2:1,s=hash(i,b-gy-Math.round(i/w*4)),sp=()=>s<9?C.sponge[t-1]:s>90?C.sponge[Math.min(3,t+1)]:C.sponge[t],m=mod(i,7);
      o.push([cx-12+i,b,v<.13+(m<2?.06:0)?C.cream[t]:v<.54?v>.49?C.crust[t]:sp():v<.72?i>11&&m>1&&m<6?(m===3||m===4)&&v>.57&&v<.69?C.cut[2]:C.red[i<14?2:1]:C.cream[t]:v>.95?C.crust[t]:sp()])}
      for(let b=Math.round(t0-bk(i));b<t0;b++)o.push([cx-12+i,b,C.cream[b<t0-bk(i)+1.2?3:2]])}
    for(let i=1;i<=5;i++)for(let b=at(w)-bk(w)+i*1.5;b<at(w)-i*1.7;b++)o.push([cx+13+i,b,C.cream[2]]);
    T.part(o,1);rosette(T,cx+11,Math.round(at(w)-4));if(hasBerry)berry(T,cx+2,Math.round(at(w)-3),0,1);
    T.map(EYES[eyes].map(r=>r.slice(0,5)+r.slice(7)),K,cx-10,Math.round(gy-H+5));
    T.map(eyes==='wide'||eyes==='hurt'?['.mm.','mrrm','.mm.']:eyes==='happy'||eyes==='open'?['m...m','.mmm.']:['mmmm'],K,cx-7,Math.round(gy-H+12));
    const c=Math.cos(-a*R_),s=Math.sin(-a*R_),l=[];for(let j=-48;j<14;j++)for(let i=-30;i<32;i++){const u=Math.round(cx+i*c-j*s),v=Math.round(gy+i*s+j*c),q=T.g[v]&&T.g[v][u];if(q)l.push([i,j,q])}return l;
  }
  const lag=(t,A)=>[0,A*Math.sin(t-.6),A*1.5*Math.sin(t-1.2),A*2*Math.sin(t-1.8)].map(Math.round);
  const HUG=[[-14,-50],[4,-50]],BATTER={eyes:null,ros:0,no:1,cap:0,plaque:0},FALLEN={plate:0,dx:8};
  const L=(o,b)=>({o,br:[-o[3]-(b||0),0,0]}); // slid along by o, while the strawberry stays where it was
  const SL=[-66,-42,-18,6,30],hop=(n,i)=>{const u=n-i*5;return u<0?null:[u*9.5,Math.abs(Math.sin(u*.79))*9]};
  const M=MONSTERS.shortcake={draw,w:W0,h:H0,x:X0,g:G0,land:17,gone:70,moves:{
    // a plate comes skimming over the snow with a puddle of batter on it, and the batter bakes: up, up, up. Then cream, and last of all, out of the sky...
    arrive:[...[84,60,39,22,10,3].map((d,i)=>[{...BATTER,hs:[2,0,0,0],sq:i%2?2:-1,dx:d},1]),[{...BATTER,hs:[3,0,0,0],sq:3},2],...[4,5,7,9,12,15,18,20,22,23].map((q,i)=>[{...BATTER,hs:[q,0,0,0],dome:Math.min(4,i*.6),sq:i%2?1.6:-1.6},1]),[{...BATTER,hs:[27,0,0,0],dome:6,sq:-3},2],[{...BATTER,hs:[21,0,0,0],dome:3,sq:4},2],[{...BATTER,hs:[23,0,0,0],dome:2},2],
      [{...BATTER,hs:[8,0,15,0],eyes:'wide',blush:0},3],[{...BATTER,hs:[8,3,15,0],eyes:'wide',mouth:'o'},1],[{...BATTER,hs:[8,7,15,1],cap:1,drip:.1,eyes:'happy',mouth:'smile',sq:-2},2],[{no:1,ros:0,plaque:0,drip:.6,eyes:'happy',sq:1},1],...[1,2,3,4,5,6,7,8,9].map(n=>[{no:1,ros:n,plaque:n>6?1:0,eyes:n>5?'up':'happy',mouth:n>5?'flat':'smile',sq:n%2?1:0},1]),
      [{br:[0,-52,-40],eyes:'up',mouth:'o',arms:[[-26,-44],[16,-44]]},2],[{br:[0,-30,-10],eyes:'up',mouth:'o',arms:[[-18,-64],[8,-64]],sq:-2},1],[{br:[0,-16,0],eyes:'wide',mouth:'o',arms:[[-14,-66],[4,-66]],sq:-2},3],[{br:[0,-6,0],eyes:'happy',mouth:'smile',arms:HUG,sq:1},2],[{eyes:'happy',mouth:'smile',arms:HUG,sq:1},5],[{arms:[[-22,-34],[16,-36]]},1],[{},3]],
    // it dozes off, and the strawberry begins to slip... nobody touches it! Nobody!
    idle:[...[0,1,2,3,4,5].map(i=>[{o:lag(i*1.05,1)},2]),[{o:[0,0,-1,-1],eyes:'sleepy',mouth:'flat'},4],[{o:[0,-1,-1,-2],eyes:'sleepy',mouth:'flat',br:[-1,0,-4]},3],[{o:[0,-1,-2,-3],eyes:'shut',mouth:'sleep',br:[-2,0,-6],sq:1},5],[{o:[0,-1,-2,-3],eyes:'shut',mouth:'sleep',br:[-4,0,-10]},4],[{o:[0,-1,-2,-3],eyes:'shut',mouth:'sleep',br:[-7,1,-16],sq:1},3],[{o:[0,-1,-2,-3],eyes:'shut',mouth:'sleep',br:[-11,1,-24]},2],[{o:[0,-1,-1,-2],eyes:'open',mouth:'flat',br:[-15,3,-36]},2],
      [{o:[0,0,1,0],eyes:'wide',mouth:'o',br:[-21,7,-52],arms:[[-31,-30],null]},4],[{o:[0,0,1,1],eyes:'wide',mouth:'o',br:[-18,-2,-30],arms:[[-28,-39],null]},1],[{o:[0,0,1,1],eyes:'up',mouth:'flat',br:[-8,-7,-8],arms:[[-19,-50],[12,-46]]},2],[{eyes:'sleepy',mouth:'flat',arms:[[-15,-52],[5,-52]],br:[0,-2,0]},2],[{eyes:'sly',mouth:'flat',arms:HUG,sq:1},7],[{eyes:'sly',mouth:'flat',arms:[[-14,-49],[3,-49]],o:[0,0,-1,-1],sq:1},6],[{eyes:'sly',mouth:'smug',arms:[[-20,-42],[14,-42]]},2],[{eyes:'sly',mouth:'smug',arms:[[-29,-26],[27,-26]]},1],[{eyes:'open'},3]],
    // the trick with the tablecloth: out from under its own strawberry, cream first into your face, and back again before anything can fall
    attack:[[{sq:3,eyes:'sly',mouth:'flat'},3],[{sq:3,o:[0,3,7,10],eyes:'angry',mouth:'smug',br:[0,0,6]},1],[{sq:4,o:[0,4,11,16],eyes:'angry',mouth:'smug',br:[0,0,12]},8],[{sq:5,o:[1,6,14,20],eyes:'angry',mouth:'smug',br:[0,0,16]},3],
      [{dx:-5,o:[0,-8,-30,-34],lift:5,eyes:'angry',mouth:'none',br:[39,-1,4]},1],[{dx:-10,o:[0,-14,-56,-60],lift:7,eyes:'angry',mouth:'none',br:[70,1,0]},1],[{dx:-12,o:[0,-16,-64,-70],lift:4,sq:-1,eyes:'happy',mouth:'none',br:[82,-3,0]},2],[{dx:-12,o:[0,-15,-61,-61],lift:2,sq:1,eyes:'happy',mouth:'none',br:[73,-4,0]},3],[{dx:-12,o:[0,-15,-60,-62],lift:1,eyes:'back',mouth:'none',br:[74,-6,8]},3],[{dx:-12,o:[0,-15,-60,-61],lift:1,eyes:'wide',mouth:'none',br:[73,2,20]},1],
      [{dx:-6,o:[0,-7,-26,-32],lift:4,eyes:'wide',mouth:'none',br:[38,12,30]},1],[{dx:0,o:[0,3,6,7],sq:4,eyes:'wide',mouth:'o',br:[-7,1,20]},2],[{o:[0,-1,-3,-4],sq:-2,eyes:'happy',mouth:'smile',arms:[[-22,-44],[10,-44]],br:[4,0,6]},2],[{sq:2,eyes:'happy',mouth:'smile',arms:HUG},7],[{sq:0,eyes:'sly',mouth:'smug',arms:[[-26,-30],[22,-30]]},2],[{},3]],
    // knocked crooked, every layer another way. The strawberry is held up out of harm
    hurt:[[{dx:7,o:[0,4,-4,9],gap:4,eyes:'hurt',mouth:'none',br:[2,-15,30],arms:[[-34,-46],[34,-44]]},2],[{dx:11,o:[0,-3,6,-1],eyes:'hurt',mouth:'wavy',br:[0,-14,-8],arms:[[-17,-63],[5,-63]],sq:1},4],[{dx:6,o:[0,2,-2,2],eyes:'wide',mouth:'o',br:[0,-9,4],arms:[[-14,-60],[7,-60]]},3],[{dx:1,o:[0,-1,1,0],eyes:'sly',mouth:'flat',arms:HUG},2]],
    // cut, very neatly, into five. Each slice looks at the others. Then it is every slice for itself; the last one has the strawberry, and the plate
    escape:[[{dx:7,o:[0,4,-4,9],gap:4,eyes:'hurt',mouth:'none',br:[2,-15,30],arms:[[-34,-46],[34,-44]]},2],[{dx:11,o:[0,-3,6,-1],eyes:'hurt',mouth:'wavy',br:[0,-14,-8],arms:[[-17,-63],[5,-63]],sq:1},3],[{dx:8,eyes:'wide',mouth:'flat',arms:HUG},3],...[1,2,3,4,5].map(n=>[{dx:8,eyes:n>2?'back':'wide',mouth:'flat',arms:HUG,cuts:n},1]),[{dx:8,eyes:'wide',mouth:'o',arms:HUG,cuts:5,sq:2},3],
      ...[.25,.55,.8,.95,1].map((u,i)=>[{...FALLEN,slices:SL.map((x,n)=>[Math.round(x*u),Math.round(Math.sin((i+1)/5*3.14)*(6+n%3*4)),'wide',Math.round((n-2)*(1-u)*14),n?0:1,n?0:1])},1]),[{...FALLEN,slices:SL.map((x,n)=>[x,0,'wide',0,n?0:1,n?0:1,3])},2],[{...FALLEN,slices:SL.map((x,n)=>[x,0,n%2?'back':'sly',0,n?0:1,n?0:1])},5],[{...FALLEN,slices:SL.map((x,n)=>[x,0,n%2?'sly':'back',n%2?-4:4,n?0:1,n?0:1])},5],[{...FALLEN,slices:SL.map((x,n)=>[x,n%2*3,'happy',0,n?0:1,n?0:1])},3],
      ...Array.from({length:21},(_,t)=>[{...FALLEN,slices:SL.map((x,n)=>{const q=n?hop(t,4-n):null;return n?(q&&x+q[0]>84?null:[Math.round(x+(q?q[0]:0)),q?Math.round(q[1]):0,q?'happy':'back',q?(q[1]>4?7:-3):0,0,0,q&&q[1]<2?2:0]):[x,0,t<13?'back':t<17?'sly':'open',0,1,1]}).filter(Boolean)},1]),
      [{...FALLEN,slices:[[-68,0,'happy',5,1,1]]},3],...[-63,-51,-35,-15,9,35,62].map((x,i)=>[{...FALLEN,slices:[[x,0,'happy',i<2?-7:-4,1,1]]},1]),[{dx:150},6]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,W=C.cream,CR=[C.crust[0],C.crust[1],C.sponge[1],C.sponge[3]];
    // blobs of cream that fly, land, and lie there
    const blobs=(t,X,Y,n,seed,sp=2.6,life=30)=>{if(t<0||t>life)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*6.283,v=sp*(.4+fxRand(i,seed+1)*.8),vy=Math.sin(a)*v-1.6,g=G+1+Math.floor(fxRand(i,seed+2)*5),t1=(-vy+Math.sqrt(vy*vy+2*.4*Math.max(1,g-Y)))/.4,u=Math.min(t,t1),X1=X+Math.cos(a)*v*u,Y1=t<t1?Y+vy*t+.2*t*t:g;if(t>life-8&&(t+i)%2)continue;const r=i%3?1:2;
      if(t<t1)for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++){if(j*j+q*q<=r*r+.5)p(X1+q,Y1+j,W[q+j<0?3:q+j<2?2:1])}else for(let q=-r-1;q<=r+1;q++){p(X1+q,Y1,W[q<0?3:2]);p(X1+q,Y1+1,W[0])}}};
    const crumbs=(t,X,Y,n,seed)=>{if(t<0||t>30)return;for(let i=0;i<n;i++){const vx=(fxRand(i,seed)-.5)*4,vy=-1-fxRand(i,seed+1)*2,g=G+1+Math.floor(fxRand(i,seed+2)*5),Y1=Math.min(g,Y+vy*t+.22*t*t);if(t>22&&(t+i)%2)continue;const X1=X+vx*Math.min(t,11);p(X1,Y1,CR[1+i%3]);if(i%3===0)p(X1+1,Y1,CR[3])}};
    const steam=(X,Y,n,a,b)=>{if(k<a||k>b)return;for(let i=0;i<n;i++){const u=((k*1.2+i*8)%26)/26,q=X-20+i*(40/n)+Math.sin(u*7+i*2)*2.5,r=u<.3?1:u<.75?2:1;for(let j=-r;j<=r;j++)for(let c=-r;c<=r;c++)if(j*j+c*c<=r*r&&(u<.6||(c+j+k)%2))p(q+c,Y-u*26+j,j+c<0?'#ffffff':u<.5?'#fff0d8':'#dcd6f0')}};
    if(mv==='arrive'){for(let i=0;i<6;i++)puff(p,k-i,x+[84,60,39,22,10,3][i]+14,G,4,FX_C.snow,i);puff(p,k-6,x-26,G,5);
      steam(x,G-12-Math.min(20,Math.max(0,k-8)*1.4),5,9,30);
      const d=k-18;star(p,d,x,G-40,9,FX_C.gold);if(d>=0&&d<8)for(const s of[-1,1])for(let a=-30;a<=30;a+=2){const q=a*R_,R=16+d*3;if(d>4&&a%4)continue;p(x+s*Math.cos(q)*R*1.5,G-34+Math.sin(q)*R,FX_C.gold[d<3?3:2])} // ding!
      crumbs(k-24,x,G-26,10,3);for(let i=0;i<9;i++){const a=(i*40+20)*R_;glint(p,k-32-i,x+Math.cos(a)*23,G-42+Math.sin(a)*5,1,FX_C.ice)}
      if(k>=36&&k<41)for(let i=0;i<3;i++)for(let q=0;q<8;q++)p(x-9+i*4,G-108+(k-36)*18+q*2-i*5,q%2?'#ffffff':'#ff9a8e'); // it is coming
      for(const[t,a,b]of[[47,-22,-66],[50,12,-70],[53,-8,-78]])glint(p,k-t,x+a,G+b,3,FX_C.gold)}
    if(mv==='idle'){const c=k%LOOP;for(let i=0;i<2;i++){const u=(c-20-i*8)/18;if(u<0||u>1)continue;const X=Math.round(x+24+u*8+Math.sin(u*7)*2),Y=Math.round(G-50-u*20);['###','.#.','###'].forEach((r,j)=>[...r].forEach((q,n)=>{if(q==='#'){p(X+n+1,Y+j+1,'#2a1c50');p(X+n,Y+j,'#ffffff')}}))}
      const b=c-37;if(b>=0&&b<5)for(const[a,d]of[[-34,-50],[-30,-56],[-23,-59]])for(let i=0;i<3;i++)p(x+a-(a<-28?i:0),G+d-i,'#ffffff');glint(p,c-53,x-7,G-64,3,FX_C.gold)}
    if(mv==='attack'){puff(p,k-15,x+26,G,6);
      if(k>=15&&k<20)for(let i=0;i<7;i++){const Y=G-40+i*5,l=26+fxRand(i,3)*34;for(let q=0;q<l;q++)if((q+i)%5)p(x-36+q+(k-15)*4+fxRand(i,4)*12,Y,q<l*.3?'#ffffff':W[1])}
      const s=k-17;star(p,s,H+46,G-28,14,[W[0],W[1],'#ffffff','#ffffff']);blobs(s,H+42,G-34,26,4,3.4,26);puff(p,s,H+38,G-26,10,W,6);
      // and it stays on: a pie in the face, running down
      if(s>=2&&s<19){const X=H+37,Y=G-29,f=s>13;for(let i=-11;i<=8;i++){const d=6+Math.sin(i*1.3)*1.6-Math.abs(i+1)*.3,run=Math.min(9,Math.max(0,(s-3)*(.25+fxRand(i+20,2)*.55)));for(let j=-d;j<=d*.6+run;j++){if(f&&fxRand(i*7+Math.round(j)+90,s>>1)<(s-13)*.17)continue;p(X+i,Y+j,j<-d+1.6?'#ffffff':i>4?W[1]:j>d*.6+run-1.4?W[1]:W[2])}}}
      // the strawberry, hanging about in the air: a drop of sweat, and a very small wobble
      if(k>=19&&k<25){for(const q of[-1,1])for(let i=0;i<3;i++)p(x-5+q*(11+i),G-56+(k%2)+i*.4,'#ffffff')}
      star(p,k-27,x-4,G-46,7,FX_C.warm);blobs(k-27,x,G-34,8,9,2,16);glint(p,k-32,x+12,G-66,3,FX_C.gold)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){blobs(k,x-6,G-30,mv==='escape'?16:11,2,2.8,28);crumbs(k,x-6,G-24,14,6)}
    if(mv==='escape'){const X=x+8;for(let n=0;n<5;n++){const u=k-8-n;if(u<0||u>3)continue;const a=(n*72+54)*R_;for(let q=-34;q<=34;q++)if(Math.abs(q)<34-u*6)p(X+Math.cos(a)*q,G-40+Math.sin(a)*q*.5-(u?0:1),u<2?'#ffffff':FX_C.ice[2])} // five cuts, and nobody there
      crumbs(k-16,X,G-14,16,12);blobs(k-16,X,G-24,10,14,2.4,24);for(const q of SL)puff(p,k-21,X+q,G,4,FX_C.snow,q+60);
      for(let n=1;n<5;n++){const t0=36+(4-n)*5;for(let j=0;j<3;j++){puff(p,k-t0-4-j*4,X+SL[n]+(4+j*4)*9.5,G,4,FX_C.snow,n+j);crumbs(k-t0-j*4,X+SL[n]+j*38,G-6,3,n*5+j)}}
      for(let i=0;i<9;i++)puff(p,k-60-i,X-66+i*i*2.6,G,4,FX_C.snow,i);
      if(k>=60&&k<76)for(let q=X-84;q<Math.min(200,X-86+(k-59)**2*2.8);q++)if(k<70||(q+k)%2)p(q,G+3,'#b9b4e0')}
  }};
  const LOOP=M.moves.idle.reduce((a,q)=>a+q[1],0),h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
