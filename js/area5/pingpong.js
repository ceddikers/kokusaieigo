'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Table-tennis twins: the two bats from the games room of the inn. Nobody has ever seen them drop the ball. Each of them thinks that
// the other one is the best player in the world, and they are the politest people in town. That is going to be a problem one day.
{
  const W=156,H=104,X0=78,G0=96,R=Math.round,PI=Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,sheet=(w=W,h=H)=>pxSheet(w,h);
  const C={red:['#7c1736','#c92f3f','#f2574c','#ffa58c'],blue:['#1b3584','#3263d2','#5b9af6','#bcdfff'],wood:['#6e4026','#b97a42','#e6b272','#ffe0a8'],robe:['#8f8cc4','#cfd0ee','#f4f4ff','#ffffff'],back:['#1a1430','#2a2244','#40366a','#5c5190'],slip:['#1c4a3c','#2d7a58','#5cb586','#b8efc8'],ink:'#1f1236',ball:['#c2521c','#f58a2c','#ffc05a','#fff3cc']};
  const EYES={happy:['.kkk.','k...k','k...k'],polite:['k...k','.kkk.'],shut:['kkkkk'],hurt:['kk...','.kkk.','...kk','.kkk.','kk...'],cool:['kkkkk','wwkkw','.wkk.'],mad:['kk...','wkkk.','wwkkw','.wkk.'],spark:['.kkk.','kwwkk','kwkkk','kkkwk','kkkkk','.kkk.'],wide:['.www.','wwwww','wwkww','wwkww','wwwww','.www.'],tear:['.kkk.','kwwkk','kkkkk','cwkkc','.ccc.']};
  const MOUTH={smile:['k....k','.kkkk.'],grin:['kkkkkkkk','kwwwwwwk','.krrrrk.','..kkkk..'],o:['.kk.','kmmk','kmmk','.kk.'],shout:['.kkkkkk.','kwwwwwwk','kmmmmmmk','kmrrrrmk','.kkkkkk.'],small:['kkkk'],wave:['.kk..k','k..kk.'],big:['.kkkkk.','kmmmmmk','kmmmmmk','kmrrrmk','.kkkkk.'],flat:['kkkkkk']};
  const flipM=m=>m.map(r=>[...r].reverse().join(''));
  const span=O=>{let x0=1e9,x1=-1,y0=1e9,y1=-1;for(let y=0;y<O.H;y++){const r=O.g[y];for(let x=0;x<O.W;x++)if(r[x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}return[x0,y0,x1,y1]};
  // sheet O turned by a degrees round its own spot (ox,oy), which comes down on (x,y)
  const put=(T,O,a,ox,oy,x,y,sep=1,sx=1,sy=1)=>{const q=span(O);if(q[2]<0)return T;const r=a*PI/180,c=Math.cos(r),s=Math.sin(r);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const u of[q[0]-ox,q[2]-ox])for(const v of[q[1]-oy,q[3]-oy]){const A=u*sx*c-v*sy*s,B=u*sx*s+v*sy*c;a0=Math.min(a0,A);a1=Math.max(a1,A);b0=Math.min(b0,B);b1=Math.max(b1,B)}
    const out=[];x=R(x);y=R(y);for(let j=Math.floor(b0)-1;j<=b1+1;j++)for(let i=Math.floor(a0)-1;i<=a1+1;i++){const u=R(ox+(i*c+j*s)/sx),v=R(oy+(-i*s+j*c)/sy),p=O.g[v]&&O.g[v][u];if(p)out.push([x+i,y+j,p])}return T.part(out,sep)};

  // the round part. dir is the side that its partner stands on; turn shows more of the edge
  const HX=24,HY=42;
  function head(who,p,dir){
    const T=sheet(48,48),{turn=0,look=dir*.6}=p,K=C[who],rx=15-turn*4.5,ry=15.5,cy=HY-19;
    const disc=(ox,f)=>{const o=[];for(let y=-17;y<=17;y++)for(let x=-17;x<=17;x++){const d=(x/rx)**2+(y/ry)**2;if(d<=1)o.push([HX+ox+x,cy+y,f(x,y,d)])}return o};
    if(turn)T.part(disc(-dir*3.4*turn,(x,y,d)=>C.back[x*-dir>rx*.6?2:1]),1).part(disc(-dir*2*turn,(x,y)=>C.wood[y<-4?2:1]),0);
    const neck=[];for(let y=0;y<12;y++){const w=y<5?8.5-y*.9:4;for(let x=-Math.floor(w);x<=w;x++)neck.push([HX+x,HY-9+y,C.wood[x<-1?3:x<2?2:1]])}T.part(neck,1);
    T.part(disc(0,(x,y,d)=>{const e=Math.sqrt(d);if(e>.885)return C.wood[x*.5+y<-5?3:x*.4+y<6?2:1];if(y>9.4+Math.abs(x)*-.16)return y<10.6-Math.abs(x)*.16?C.wood[0]:C.wood[x<-2?3:2];
      const l=-x/rx*.55-y/ry*.75;return l>.62&&e<.8?K[3]:l>.02?K[2]:l>-.52?K[1]:K[0]}),0);
    if(who==='blue'){const o=[];for(let x=-Math.floor(rx);x<=rx;x++){const y=-9+(x*x)*.012;if((x/rx)**2+(y/ry)**2<1)for(let j=-1;j<=1;j++)o.push([HX+x,cy+y+j,j<0?'#ffffff':C.robe[j?1:2]])}T.part(o,0).map(['rr','rr'],{r:'#e8433f'},R(HX+look*3-1),cy-10);
      const w=p.wind||0;T.limb([HX-dir*(rx-1),cy-8],[HX-dir*(rx+6),cy-6-w],3,2.4,C.robe,1).limb([HX-dir*(rx-1),cy-7],[HX-dir*(rx+4),cy-1-w*.6],3,2.2,C.robe,1)}
    return T}

  // the face goes on last, and stays upright when the head tilts a little: at says where a spot of the head has gone
  function face(T,who,p,dir,at){
    const{turn=0,look=dir*.6,up=0,eyes='',mouth='smile',blush=0}=p,K=C[who],sq=1-turn*.3,fx=HX+look*3.6+dir*turn*1.6,fy=HY-21+up*2.6,k={k:C.ink,w:'#ffffff',m:'#6a1436',r:'#ff8c9c',c:'#8fdcff'},gap=5.6*sq;
    for(const s of[-1,1]){const[X,Y]=at(fx+s*gap,fy).map(R);
      if(eyes&&EYES[eyes]){const e=EYES[eyes];T.map(s>0&&/hurt|mad/.test(eyes)?flipM(e):e,k,X-2,R(Y-e.length/2-1))}
      else{const o=[];['.www.','wwwww','wwwww','wwwww','wwwww','.www.'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='w'&&(sq>.8||i<4))o.push([X-2+i,Y-4+j,'#ffffff'])}));const px=X-1+R(look*1.2),py=Y-2+R(up*1.4);for(let j=0;j<3;j++)for(let i=0;i<2;i++)o.push([px+i,py+j,C.ink]);if(who==='blue')for(let i=-2;i<=2;i++)o.push([X+i,Y-4,C.ink]);T.part(o,0)}
      if(who==='red'&&eyes!=='wide'){const[a,b]=at(fx+s*gap,fy-6.5).map(R),o=[];for(let i=-2;i<=2;i++)for(let j=0;j<2;j++)o.push([a+i,R(b-j-(eyes==='mad'?-1-s*i*.5:Math.abs(i)<2?1:0)),K[0]]);T.part(o,0)}
      if(blush&&Math.abs(fx+s*(gap+3)-HX)<12){const[a,b]=at(fx+s*(gap+3),fy+4).map(R);T.map(['aaa','aaa'],{a:who==='red'?'#ffb0a0':'#ff9fc0'},a-1,b-1)}}
    const M=MOUTH[mouth],[a,b]=at(fx,fy+5+M.length/2);T.map(M,k,R(a-M[0].length/2+.5),R(b-M.length/2));return T}

  // often only one of them has moved since the last picture, so the last few players are kept as they were
  const LAST=[];
  function bat(S,X,G,who,p){const k=who+JSON.stringify(p);let q=LAST.find(a=>a[0]===k);if(!q){const B=sheet(96,H),l=[];player(B,48,G,who,p);B.g.forEach((r,y)=>r.forEach((c,x)=>{if(c)l.push([x-48,y,c])}));LAST.unshift(q=[k,l]);LAST.length=Math.min(LAST.length,6)}
    const x=R(X);return S.part(q[1].map(a=>[a[0]+x,a[1],a[2]]),1)}
  function player(S,X,G,who,p){
    const dir=who==='blue'?1:-1,{y=0,a=0,h=0,step=3,lift=[0,0],arms=[-30,30],sq=0,bare=0}=p,b=G-y,O=C[who==='blue'?'red':'blue'],hip=b-9+sq,x=R(X);
    // slippers from the inn: one size, too big for everybody
    for(const s of[-1,1]){const X2=x+s*step,Y=b-lift[s<0?0:1];S.limb([x+s*3,hip+2],[X2,Y-3],3.4,3,C.wood,1);if(bare!==s)S.blob([[X2+dir*1.4,Y-1.4,5,2.7,C.slip]],1).part([[X2+dir*2,Y-3,'#ffe28a'],[X2+dir*3,Y-3,'#ffe28a']]);else S.blob([[X2+dir,Y-1,2.8,2,C.wood]],1)}
    const U=sheet(64,72),ux=32,uy=60,arm=(s,g)=>{const r=g*PI/180,A=[ux+s*5.5,uy-7],B=[A[0]+Math.sin(r)*7.5,A[1]+Math.cos(r)*7.5],D=[A[0]+Math.sin(r)*11,A[1]+Math.cos(r)*11];U.blob([[D[0],D[1],2.7,2.6,C.wood]],1).limb(A,B,5,7.4,C.robe,1).part([-2,-1,0,1,2].map(i=>[B[0]+Math.cos(r)*i+Math.sin(r)*1.4,B[1]-Math.sin(r)*i+Math.cos(r)*1.4,O[2]]))};
    // a bathrobe of the inn, tied with the colour of its best friend
    const o=[];for(let j=-10;j<=7;j++){const w=j<-7?5+(j+10):j<0?7.5:7.5+j*.28;for(let i=-Math.floor(w);i<=w;i++){let c=C.robe[i<-w*.45?3:i<w*.4?2:1];if(j>=-2&&j<=1)c=O[j===-2?3:i<0?2:1];else if(j===7||j===6)c=O[j===6?2:1];else if(j<-2&&(i===R((j+10)*.75-4)||i===R(4-(j+10)*.75)&&i>0))c=O[1];else if((i*3+j*5+60)%11===0)c=O[3];o.push([ux+i,uy+j,c])}}
    arm(-dir,arms[dir>0?0:1]);U.part(o,1).part([[ux-dir*2,uy-2,O[3]],[ux-dir*3,uy-1,O[1]],[ux-dir*4,uy,O[1]],[ux-dir*4,uy+1,O[2]]]);
    const F=head(who,p,dir),far=Math.abs(a+h)>40;if(far)face(F,who,p,dir,(x,y)=>[x,y]);put(U,F,h,HX,HY,ux,uy-9,1);arm(dir,arms[dir>0?1:0]);
    const sx=1+sq*.02,sy=1-sq*.02,turnBy=(g,u,v)=>{const r=g*PI/180;return[u*Math.cos(r)-v*Math.sin(r),u*Math.sin(r)+v*Math.cos(r)]};put(S,U,a,ux,uy+6,x,hip+5,1,sx,sy);
    if(!far)face(S,who,p,dir,(X,Y)=>{const[u,v]=turnBy(h,X-HX,Y-HY),[c,d]=turnBy(a,u*sx,(v-15)*sy);return[x+c,R(hip+5)+d]});return S}
  const ball=(P,x,y,r=2.6)=>{for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const d=Math.hypot(i,j);if(d<=r+.9)P(x+i,y+j,d>r?'#6e2414':i+j<-1.4?C.ball[3]:i+j<1.4?C.ball[2]:C.ball[1])}};

  function draw(p){
    const S=sheet(),G=G0-2,{l={},r={}}=p,X=X0,lx=l.x==null?-27:l.x,rx=r.x==null?27:r.x;
    if(p.front==='l'){if(!r.off)bat(S,X+rx,G,'red',r);if(!l.off)bat(S,X+lx,G,'blue',l)}else{if(!l.off)bat(S,X+lx,G,'blue',l);if(!r.off)bat(S,X+rx,G,'red',r)}
    if(p.ball)S.part((()=>{const q=[];ball((a,b,c)=>{if(c!=='#6e2414')q.push([a,b,c])},X+p.ball[0],G-p.ball[1]);return q})(),1);
    return S.done()}

  // ---- the rally. A path for the ball is a list of [tick, x, height, how high it rises on the way there]; x is counted from the middle.
  // The two of them are worked out from the same list, so a bat is always where the ball is
  const at=(P,t)=>{let i=0;while(i<P.length-2&&t>=P[i+1][0])i++;const a=P[i],b=P[i+1],u=clamp((t-a[0])/((b[0]-a[0])||1));return[mix(a[1],b[1],u),mix(a[2],b[2],u)+(b[3]||0)*4*u*(1-u)]};
  // a player at tick t: draw back, hit, follow through; and in between, eyes on the ball. H is the list of its hits
  const play=(H,P,t,dir,o={})=>{const n=H.map(q=>t-q).filter(q=>q>=-2&&q<=3).sort((a,b)=>Math.abs(a)-Math.abs(b))[0],[bx,by]=at(P,t),look=clamp((bx-dir*-27)/22,-1,1),up=by>50?-1:by<16?1:0,Q={look:R(look*2)/2,up,step:5,arms:[-45,45]};
    if(n===-2||n===-1)return{...Q,h:-dir*14,a:-dir*5,turn:.3,arms:[-70,70],...o};if(n===0||n===1)return{...Q,h:dir*20,a:dir*9,turn:.8,look:dir,arms:[-80,80],wind:3,...o};if(n===2||n===3)return{...Q,h:dir*7,a:dir*3,turn:.2,wind:1,...o};
    return{...Q,...o}};
  const film=(len,f)=>{const seen={},o=[];for(let t=0;t<len;t++){const p=f(t),k=JSON.stringify(p);if(o.length&&o[o.length-1][2]===k)o[o.length-1][1]++;else o.push([seen[k]||(seen[k]=p),1,k])}return o.map(q=>[q[0],q[1]])};
  const PB=[[0,-150,3],[1,-128,3,0],[6,-84,3,24],[11,-36,3,20],[17,8,4,17],[24,-8,60,18],[33,-13,34,12],[38,13,20,14],[60,13,20]];
  const HAND=[13,20],SERVE={l:{},r:{arms:[-60,30]},ball:HAND};
  // idle: a rally, faster and faster; one for the moon, with a turn in the air while they wait; twice on the head; and thank you very much
  const PI1=[[0,...HAND],[3,...HAND],[8,13,34,16],[12,-13,34,5],[16,13,34,4],[19,-13,34,3],[22,13,34,2],[25,-13,33,2],[38,13,34,40],[43,-27,49,8],[47,-27,49,6],[51,-27,49,9],[57,...HAND,14],[70,...HAND]],LEN=70;
  // Only one of them starts to move at any one moment; the other follows a tick later. It is easier on the eye, and they are very polite
  const turns=f=>{let l,r;const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);return t=>{const q=f(t);if(l&&!same(l,q.l)&&!same(r,q.r)&&t<LEN-1){if((q.r.turn||0)>=.8||q.r.y&&!(q.l.turn>=.8))q.l=l;else q.r=r}l=q.l;r=q.r;return q}};
  const idle=film(LEN,turns(t=>{if(t<3||t>=67)return{...SERVE};if(t>=57){const b=t>=59&&t<65,q=t===58||t===65||t===66;return{l:b?{a:20,h:8,x:-31,eyes:'polite',arms:[-8,8]}:q?{a:9,x:-29,eyes:'polite',arms:[-15,15]}:{eyes:'happy',mouth:'grin'},r:b?{a:-20,h:-8,x:31,eyes:'polite',arms:[-8,8]}:q?{a:-9,x:29,eyes:'polite',arms:[-15,15]}:{eyes:'happy',mouth:'grin',arms:[-60,30]},ball:b?[17,16]:q?[15,18]:HAND}}
    const l=play([12,19,25],PI1,t,1),r=play([8,16,22,38],PI1,t,-1,{mouth:'grin'});
    if(t>=28&&t<36){const u=t-28,y=[4,11,15,16,15,11,4,0][u];Object.assign(r,{y,look:[-.5,.5,1,0,-1,-.5,0,0][u],turn:[.4,1,.6,0,.6,1,.4,0][u],arms:[-110,110],lift:u>0&&u<6?[3,0]:[0,0],eyes:'happy',up:0});Object.assign(l,{mouth:t>30?'o':'smile',arms:t%8<4?[-150,150]:[-120,120]})}
    if(t>=41&&t<53){const n=[43,47,51].includes(t)?1:0;Object.assign(l,{look:0,up:-1,h:0,a:0,turn:0,sq:n*2,arms:[-90,90],mouth:'flat',eyes:''});Object.assign(r,{eyes:t>43?'spark':'',blush:1,mouth:'grin',arms:t%8<4?[-150,150]:[-120,120],h:0,a:0,turn:0,look:-1,up:0})}
    return{l,r}}));
  // attack: tok, tok, tok, tok, up it goes, and both of them at once. It bounces, as the rules say. The student sends it back rather well
  const LAND=20,PA=[[0,...HAND],[3,13,34,9],[6,-13,34,4],[8,13,34,2],[10,-13,34,2],[16,0,70,10],[18,-62,3,0],[20,-103,28,0],[25,-13,34,20],[28,-100,30,6],[36,...HAND,34],[60,...HAND]];
  const attack=film(44,t=>{if(t>=36){const b=t>=37&&t<42;return b?{l:{a:-16,h:-8,x:-26,eyes:'polite',look:-1,arms:[-8,8]},r:{a:-16,h:-8,x:28,eyes:'polite',look:-1,arms:[-8,8]},ball:[20,16]}:t<37?{l:{eyes:'happy',mouth:'grin'},r:{eyes:'happy',mouth:'grin',arms:[-60,30]},ball:HAND}:SERVE}
    const l=play([6,10,25],PA,t,1),r=play([3,8],PA,t,-1,{mouth:'grin'});
    if(t>=12&&t<22){const u=t-12,y=[0,0,12,24,29,29,22,8,0,0][u],k=u<2?0:u<4?1:u<6?2:3,x=[27,26,22,18,16,16,18,22,26,27][u];const o={y,sq:u<2||u===8?5:0,eyes:u<2||u>7?'':'mad',mouth:u<2?'flat':u<8?'shout':'grin',arms:u<2?[-30,30]:[-120,120],lift:u>1&&u<8?[4,0]:[0,0],up:u<4?-1:0,look:u<4?0:-1};
      Object.assign(l,o,{x:-x,h:[0,0,-14,-22,26,20,10,4,0,0][u],a:k===2?6:0,turn:k===2?.5:0});Object.assign(r,o,{x,h:[0,0,16,28,-32,-26,-14,-6,0,0][u],a:k===2?-9:0,turn:k===2?.7:0})}
    if(t>=29&&t<36)Object.assign(r,{mouth:'grin',arms:t>32?[-70,30]:[-45,45]});return{l,r,...(t>15&&t<21?{front:'l'}:{})}});
  const HL={a:16,h:18,x:-20,eyes:'hurt',mouth:'wave',arms:[-110,80],step:5,lift:[5,0],wind:3},HR={a:6,h:4,x:20,eyes:'wide',mouth:'o',arms:[-90,60],step:5,look:-1};
  const HURT={dx:4,l:HL,r:HR,front:'l'},HURT2={dx:7,l:{...HL,a:20,h:10,x:-13,lift:[2,0]},r:{...HR,x:19,a:-6,h:-4,eyes:'wide',arms:[-80,30]},front:'l'};
  // escape: here it comes, easy, right in the middle. "After you." "No, no, after YOU." Tok
  const PE=[[0,-20,40],[14,0,3,66],[20,2,3,13],[25,3,3,8],[29,5,3,4],[36,8,3,0],[39,20,3,2],[58,130,3,0],[80,190,3,0]];
  const run=(t,l)=>({a:13,h:4,look:1,step:t%4<2?6:3,lift:t%4<2?[0,4]:[4,0],y:t%2?3:0,arms:t%4<2?[-60,110]:[-110,60],eyes:'mad',mouth:'shout',wind:4,...l});
  const escape=film(66,t=>{if(t<3)return HURT;if(t<5)return HURT2;
    if(t<9)return{l:{up:-1,look:.5,mouth:'o',arms:[-60,60]},r:{up:-1,look:-.5,mouth:'o',arms:[-60,60]}};
    if(t<11)return{l:{up:-1,look:.5,x:-23,a:5,eyes:'',mouth:'grin',arms:[-80,80],step:6},r:{up:-1,look:-.5,x:23,a:-5,mouth:'grin',arms:[-80,80],step:6}};
    if(t<13)return{l:{look:1,x:-25,mouth:'o',arms:[-40,40]},r:{look:-1,x:25,mouth:'o',arms:[-40,40]}};
    if(t<23){const b=t%5<2?1:0;return{l:{look:1,x:-29,a:b?12:5,h:b?6:0,eyes:'polite',arms:[-10,75]},r:{look:-1,x:29,a:b?-5:-12,h:b?0:-6,eyes:'polite',arms:[-75,10]}}}
    if(t<25)return{l:{look:1,up:1,x:-28,mouth:'small'},r:{look:-1,up:1,x:28,mouth:'small'}};
    if(t<30)return{l:{look:.5,up:1,x:-28,eyes:'wide',mouth:'big',arms:[-155,155],y:t===25?3:0},r:{look:-.5,up:1,x:28,eyes:'wide',mouth:'big',arms:[-155,155],y:t===25?3:0}};
    if(t<37){const b=(t-30)%4<2;return{l:{x:-31,a:b?24:4,h:b?8:0,eyes:'tear',mouth:'wave',arms:[-10,10]},r:{x:31,a:b?-4:-24,h:b?0:-8,eyes:'tear',mouth:'wave',arms:[-10,10]}}}
    if(t<39)return{l:{look:1,up:1,x:-28,mouth:'o'},r:{look:1,up:1,x:28,mouth:'o'}};
    if(t>=61)return{dx:190,l:{},r:{}};const u=t-38,d=Math.max(0,u-2),rx=28+u*3+u*u*.12;
    return{dx:R(d*d*.2),l:u<5?run(t,{x:R(-28+u*2.4)}):u<8?{x:-15,a:44,h:12,y:u===5?4:0,look:1,eyes:'hurt',mouth:'big',arms:[-150,130],step:5,lift:[6,0],bare:-1}:run(t,{x:R(-16+(u-8)*2.2),bare:-1,eyes:'tear'}),r:run(t,{x:R(Math.min(rx,58)),off:rx+d*d*.2>78?1:0})}});
  const M=MONSTERS.pingpong={draw,w:W,h:H,x:X0,g:G0,land:LAND,gone:62,moves:{
    // tok. Tok. Tok. A ball comes down the lane on its own; and then two people, very fast, one from each side
    arrive:film(44,t=>{const N={dx:160,l:{},r:{}};if(t<12)return N;if(t<17){const u=t-12;return{l:{off:1},r:{x:R(74-u*9),y:[2,8,11,9,4][u],a:-62,h:-10,eyes:'mad',mouth:'shout',arms:[-150,150],look:-1,lift:[3,0]},...(u<2?{r:{off:1}}:{})}}
      if(t<20)return{l:{off:1},r:{x:30,a:-40,h:-10,eyes:'mad',mouth:'shout',arms:[-120,100],look:-1,step:8,sq:3}};if(t<24)return{l:{off:1},r:{x:28,up:-1,look:-1,arms:[-60,60],mouth:'o'}};
      if(t<30){const u=t-24;return{front:'l',l:{x:R(60-u*17.4),y:[20,30,34,30,20,6][u],a:R(-u*72),h:0,eyes:u<5?'happy':'',mouth:'grin',arms:[-120,120],turn:.2,wind:3},r:{x:28,up:-1,look:u<3?0:-1,eyes:'spark',mouth:'grin',arms:[-150,150]}}}
      if(t<32)return{l:{sq:6,arms:[-90,90],up:-1,look:.5},r:{mouth:'grin',up:-1}};const l=play([33],PB,t,1),r=play([],PB,t,-1,{mouth:'grin'});return t<38?{l,r}:t<41?{l:{eyes:'happy',mouth:'grin',arms:[-20,130]},r:{eyes:'happy',mouth:'grin',arms:[-130,30]},ball:HAND}:SERVE}),
    idle,attack,
    // one is hit, the other one catches it. Are you all right? I am so sorry. No, no, my fault
    hurt:[[HURT,2],[HURT2,4],[{dx:3,l:{x:-22,a:8,eyes:'tear',mouth:'wave',arms:[-20,60]},r:{x:23,a:-8,eyes:'tear',mouth:'o',arms:[-70,20]},ball:HAND},3],[{l:{eyes:'polite',arms:[-20,30],a:4},r:{eyes:'polite',arms:[-60,30],a:-4},ball:HAND},2]],
    escape,
  },under(p,q,mx,G){for(const[w,d]of[[q.l,-27],[q.r,27]]){if(!w||w.off)continue;const X=mx+(w.x==null?d:w.x),r=11-(w.y||0)*.15;for(let i=-r;i<=r;i++)for(let j=0;j<3;j++)if((i/r)**2+((j-1)/1.6)**2<1)p(X+i,G+j,'#9db4dc')}},
  fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T;
      const spot=(X,Y)=>ball((a,b,c)=>p(a,b,c),R(X),R(Y)),fly=(P,t,n=4)=>{const[a,b]=at(P,t);for(let i=n;i>0;i--){const[c,d]=at(P,Math.max(0,t-i*.55)),r=2.6-i*.45;if(Math.hypot(c-a,d-b)<2)continue;for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++)if(Math.hypot(u,v)<=r)p(x+c+u,G-d+v,C.ball[i>2?1:2])}spot(x+a,G-b);const h=b;if(h<60)for(let i=-2;i<=2;i++)p(x+a+i,G+2,'#9db4dc')};
      const tok=(t,X,Y,s=1)=>{if(t<0||t>=3)return;for(let i=0;i<6;i++){const a=i*1.047+.4,r=5+t*2.4;for(let q=0;q<2+s;q++)p(X+Math.cos(a)*(r+q),Y+Math.sin(a)*(r+q),q?'#ffffff':'#ffe07a')}};
      const wow=(t,X,Y)=>{if(t<0||t>8)return;for(const[a,b]of[[-10,0],[0,-4],[10,0]])for(const[c,d]of[[0,0],[-1,-1],[1,-1],[-2,-2],[2,-2],[0,-1]])p(X+a+c,Y+b+d-t,t<6?'#ff8fa8':'#ffd0dc')};
      if(mv==='idle'){const t=k%LEN;if(t>=3&&t<57){fly(PI1,t);for(const q of PI1)if(q[2]>30)tok(t-q[0],x+q[1],G-q[2],q[0]===38?2:1)}wow(t-46,x+27,G-54);if(t>28&&t<36)for(let i=0;i<2;i++)for(let q=0;q<9;q++){const a=t*1.2+i*3.14+q*.12;p(x+27+Math.cos(a)*17,G-24+Math.sin(a)*4,'#ffffff')}glint(p,t-58,x+17,G-18,3)}
      if(mv==='arrive'){if(k<34&&k<PB[PB.length-1][0]){fly(PB,k);for(const q of PB)if(q[2]<5||q[2]>30)tok(k-q[0],x+q[1],G-q[2]+1)}else if(k<38)fly(PB,k);puff(p,k-16,x+34,G,8);for(let i=0;i<4;i++)puff(p,k-17-i,x+44+i*7,G,4,FX_C.snow,i);puff(p,k-30,x-36,G,6);puff(p,k-30,x-18,G,6,FX_C.snow,3);star(p,k-38,x,G-26,8,FX_C.gold)}
      if(mv==='attack'){if(k<36)fly(PA,k,k>16&&k<21?7:4);for(const q of PA)if(q[2]>30&&q[0]<30&&q[0]!==28)tok(k-q[0],x+q[1],G-q[2]);
        star(p,k-16,x,G-70,13,FX_C.gold);if(k>=16&&k<19)for(let i=0;i<8;i++){const a=i*.785,r=15+(k-16)*5;for(let q=0;q<5;q++)p(x+Math.cos(a)*(r+q),G-70+Math.sin(a)*(r+q),q<2?'#ffe07a':'#ffffff')}
        if(k>=16&&k<21)for(let i=0;i<30;i++){const t=16+i/30*Math.min(4,k-15),[a,b]=at(PA,t);if(k-t<2.6)for(let q=-1;q<=1;q++)p(x+a,G-b+q,q?'#ffb04a':'#fff3cc')}
        puff(p,k-18,x-62,G,6);ring(p,k-18,x-62,G+1,3,16,FX_C.snow,.3,6);star(p,k-20,hx+42,G-28,12,FX_C.gold);bits(p,k-20,hx+42,G-28,16,FX_C.gold,{sp:3.2,up:1.6,seed:5});star(p,k-28,hx+44,G-30,7,FX_C.gold);puff(p,k-20,x-27,G,5);puff(p,k-20,x+27,G,5,FX_C.snow,4)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,x-28,G-34,9,FX_C.gold);bits(p,k,x-24,G-34,12,FX_C.gold,{sp:2.6,up:2,seed:3,life:10})}
      if(mv==='hurt'||mv==='stun'){const e=mv==='hurt'?6:20;if(k<e)spot(x+[-14,-8,-2,4,9,13][Math.min(5,Math.floor(k*6/e))],G-[44,52,54,48,36,24][Math.min(5,Math.floor(k*6/e))])}
      if(mv==='escape'){if(k<62)fly(PE,k,3);for(const q of[14,20,25,29])if(k>=q&&k<q+3)ring(p,k-q,x+at(PE,q)[0],G+1,2,10,FX_C.snow,.3,4);tok(k-14,x,G-4,2);
        for(let i=0;i<7;i++)puff(p,k-39-i*2,x-20+i*i*1.4+i*9,G,4.4,FX_C.snow,i);star(p,k-43,x-8,G-4,8,FX_C.gold);
        // one slipper is left behind. It is not going to miss this
        if(k>=43&&k<66){const u=k-43,go=Math.max(0,u-9),X=u<9?x-24+Math.min(4,u)*-1:x-28+go*go*.55+go*3,Y=G-(u<5?Math.sin(u/5*3.14)*13:u<9?0:Math.abs(Math.sin(go*1.05))*10);["....gggg...","..gGGllGGg.","gdddGGGGGGg","gkkddGGyyGg",".ggggggggg."].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(X-5+i,Y-3+j,{g:C.ink,G:C.slip[2],l:C.slip[3],d:C.slip[1],k:C.slip[0],y:'#ffe28a'}[c])}));if(u>=9)for(let q=0;q<3;q++)puff(p,go-q*3-1,x-26+q*13,G,3,FX_C.snow,q)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
