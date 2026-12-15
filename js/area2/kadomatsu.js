'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Kadomatsu trio: the New Year pine-and-bamboo stand from beside the gate, come to life. Three bamboo brothers in
// one straw skirt: the slanted cut at the top of each is its mouth, and they never quite agree on which way to hop.
const KADO_C={
  bamboo:['#1f5c3a','#2f8a4c','#55b860','#9ade7c'],cut:['#9ab86a','#cfe09a','#f0f4c8','#ffffff'],hollow:'#24341c',
  straw:['#8a6424','#c4943c','#e8c26a','#fff0b0'],rope:['#5a2c1c','#8a4a26','#b87038','#e0a060'],
  pine:['#12382f','#1f5c40','#358453','#6bb56a'],berry:['#8a1424','#d0283c','#ff6a6a','#ffc0c0'],
};
const KADO_EYES={open:['kk..kk','kw..kw'],wide:['kkk.kkk','kwk.kwk','kkk.kkk'],shut:['......','kk..kk'],hurt:['k.k..k.k','.k....k.','k.k..k.k'],angry:['k....k','kk..kk','kw..kw'],happy:['.k..k.','k.kk.k']};
// one stalk standing straight up from (cx,by); h tall. The cut slopes down to the front, where the student is.
function kadoStalk(T,cx,by,h,w,o){
  const{eyes='open',gx=0,open=0,blush=1}=o,half=w/2,px=[],slope=.9,top=i=>by-h+(half+i)*slope; // the front edge (i<0) is lower... no: higher at the back
  for(let i=-Math.floor(half);i<=Math.floor(half);i++){const t0=Math.round(by-h+(half-i)*slope);
    for(let y=t0;y<=by;y++){const u=i/half,node=(by-y)%11===4,t=u<-.5?3:u<0?2:u<.6?1:0;px.push([cx+i,y,node?KADO_C.bamboo[Math.max(0,t-1)]:(by-y)%11===5&&u<.2?KADO_C.bamboo[3]:KADO_C.bamboo[t]])}}
  T.part(px,1);
  // the cut face: a slanted oval, dark inside; when it opens, it shows a little tongue
  const cxm=cx,cym=by-h+half*slope,ux=1/Math.hypot(1,slope),uy=-slope/Math.hypot(1,slope),R=half*Math.hypot(1,slope)+.3,r=2.3+open*1.6,f=[];
  for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){const a=i*ux+j*uy,b=-i*uy+j*ux,d=(a/R)**2+(b/r)**2;if(d>1)continue;
    const inner=(a/(R-1.6))**2+(b/Math.max(.3,r-1.2))**2<1;f.push([cxm+i,cym+j,inner?(open>.5&&b>r*.25&&Math.abs(a)<R*.45?'#e04a74':KADO_C.hollow):KADO_C.cut[b<0?3:a<0?2:1]])}
  T.part(f,0);
  // a face below the cut
  const k={k:'#10241a',w:'#ffffff'},ey=Math.round(by-h+half*slope*2+4);T.map(KADO_EYES[eyes],k,Math.round(cx-half+1+gx),ey);
  if(blush)T.part([[cx-half+1,ey+3,'#ff8fa0'],[cx+half-1,ey+3,'#ff8fa0']]);
  return T;
}
function kadoDraw(p){
  const{x=0,y=0,sq=0,tilt=0,l={},m={},r={},sprig=1,berry=1}=p,S=pxSheet(),X=MON_X+x+2,bot=MON_G-1-y,C=KADO_C,btop=bot-14+sq;
  // the three, back to front: the middle one is the tallest, the front one the shortest
  for(const[o,dx,h,w]of[[r,8,40,9],[m,0,50,10],[l,-9,33,9]]){const T=pxSheet(),bx=X+dx+(o.dx||0),by=btop+6-(o.y||0);kadoStalk(T,bx,by,h-(o.sq||0),w,o);S.lay(T,o.lean||0,bx,btop+4,1)}
  // pine sprigs fanned out over the rim, with red berries
  if(sprig){const P=pxSheet();for(const[a,len,ang]of[[-15,12,-150],[-12,10,-120],[13,12,-30],[10,10,-60],[-5,8,-100],[5,8,-80]]){const sx=X+a*.6,sy=btop+1;
      for(let i=0;i<len;i+=2){const q=ang*Math.PI/180,bx=sx+Math.cos(q)*i,bb=sy+Math.sin(q)*i;P.shard(bx,bb,4,3,ang-50,C.pine,0).shard(bx,bb,4,3,ang+50,C.pine,0)}}
    S.part(P.g.flatMap((row,b)=>row.flatMap((c,a)=>c?[[a,b,c]]:[])),1);
    if(berry)for(const[a,b]of[[-11,-1],[-9,-3],[-7,-1],[9,-2],[11,0]])S.blob([[X+a,btop+b,1.8,1.8,C.berry]],0)}
  // the straw skirt, bound with rope, a little wider at the bottom
  const o=[],H=bot-btop;for(let j=0;j<=H;j++){const u=j/H,half=15+u*2.5+sq*.4;for(let i=-Math.ceil(half);i<=half;i++){const v=i/half,stripe=(i+40)%3===0,t=v<-.5?3:v<0?2:v<.6?1:0,
    band=Math.abs(j-3)<1.5||Math.abs(j-H+3)<1.5,twist=(i+j*2+80)%4<2;o.push([X+i,btop+j,band?C.rope[twist?Math.min(3,t+1):Math.max(0,t-1)]:stripe?C.straw[Math.max(0,t-1)]:C.straw[t]])}}
  S.part(o,1);
  // little straw feet, for hopping
  if(p.feet)p.feet.forEach((f,i)=>{const fx=X-7+i*14;S.blob([[fx,bot+1-Math.max(0,f),4,2,C.straw]],1)});
  const D=pxSheet();return tilt?D.lay(S,tilt,X,bot).done():S.done();
}

const KADO_HOP=(from,to,n,o={})=>Array.from({length:n},(_,i)=>{const u=i%3;return[{dx:Math.round(from+(to-from)*i/(n-1)),y:[0,7,4][u],sq:[2,-2,0][u],feet:[[0,0],[3,3],[1,1]][u],l:{y:[0,-1,1][u],eyes:'open'},m:{y:[0,-2,1][u],eyes:'open'},r:{y:[0,-1,2][u],eyes:'open'},...o},2]});
MONSTERS.kadomatsu={draw:kadoDraw,land:15,gone:34,moves:{
  // they hop in as one, land, and each looks round on its own
  arrive:[...KADO_HOP(90,0,12),[{sq:3,l:{y:-1,eyes:'shut'},m:{y:-2,eyes:'shut'},r:{y:-1,eyes:'shut'}},2],[{sq:-1,l:{y:1},m:{y:2},r:{y:1}},2],[{},4],[{l:{eyes:'open',gx:2},r:{eyes:'open',gx:-2}},5],[{m:{eyes:'happy'},l:{eyes:'happy'},r:{eyes:'happy'}},6],[{},3]],
  idle:[[{},6],[{l:{y:1},m:{y:0},r:{y:-1}},4],[{l:{y:2},m:{y:1},r:{y:0}},4],[{l:{y:1,gx:2},m:{y:2},r:{y:1,gx:-2}},6],[{l:{y:0,gx:2},m:{y:1,eyes:'shut'},r:{y:2,gx:-2}},3],[{l:{y:-1},m:{y:0},r:{y:1}},4],[{l:{y:0},m:{y:-1,gx:-1},r:{y:0}},6],[{m:{y:0,lean:-3},l:{eyes:'shut'}},3],[{m:{lean:-3}},4],[{},4]],
  // the tall middle brother leans right over and takes a big bite
  attack:[[{m:{lean:8,eyes:'angry',y:1},l:{gx:2,eyes:'wide'},r:{gx:-2,eyes:'wide'},sq:1},4],[{m:{lean:16,eyes:'angry',y:2,open:1},sq:2,dx:3},6],[{m:{lean:-46,eyes:'angry',open:2,y:-3},l:{lean:-6},r:{lean:-8},dx:-24,sq:-1,y:4},2],[{m:{lean:-74,eyes:'angry',open:2,y:-4},l:{lean:-8,eyes:'wide'},r:{lean:-10,eyes:'wide'},dx:-42,y:1},3],[{m:{lean:-76,eyes:'happy',open:0,y:-4},dx:-42,sq:2},4],[{m:{lean:-30,eyes:'happy'},dx:-22,y:4},3],[{m:{lean:-10,eyes:'happy'},dx:-8,y:2},2],[{m:{lean:-6,eyes:'happy'},dx:-4},3],[{m:{lean:2}},3],[{},2]],
  hurt:[[{dx:5,sq:-1,y:2,l:{eyes:'hurt',lean:16,open:1},m:{eyes:'hurt',lean:13,open:1},r:{eyes:'hurt',lean:11,open:1}},2],[{dx:8,l:{eyes:'hurt',lean:9},m:{eyes:'hurt',lean:6},r:{eyes:'hurt',lean:5}},4],[{dx:4,l:{eyes:'wide',lean:-5},m:{eyes:'wide',lean:-3},r:{eyes:'wide',lean:-2}},3],[{dx:1},2]],
  // the berries pop off, and the whole stand hops away, stalks waggling
  escape:[[{dx:6,sq:-1,y:2,l:{eyes:'hurt',lean:16,open:1},m:{eyes:'hurt',lean:13,open:1},r:{eyes:'hurt',lean:11,open:1}},3],[{dx:8,berry:0,l:{eyes:'wide',lean:-6},m:{eyes:'wide',lean:6},r:{eyes:'wide',lean:-4}},4],[{dx:8,berry:0,l:{eyes:'wide',gx:2},m:{eyes:'wide'},r:{eyes:'wide',gx:-2}},5],[{dx:8,berry:0,sq:3},2],...KADO_HOP(12,126,14,{flip:1,berry:0}).map(([q],i)=>[{...q,l:{...q.l,eyes:'wide',lean:i%2?-12:8},m:{...q.m,eyes:'wide',lean:i%2?10:-10},r:{...q.r,eyes:'wide',lean:i%2?-8:12}},1]),[{dx:140},6]],
},fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,P=KADO_C.pine,B=KADO_C.berry,
  needles=(k,X,Y,n,seed)=>{if(k<0||k>16)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*6.28,v=1.4+fxRand(i,seed+1)*1.6,X1=X+Math.cos(a)*v*k,Y1=Math.min(G+1,Y+Math.sin(a)*v*k*.6-1.8*k+.22*k*k),l=Math.round(fxRand(i,seed+2)*3);
    for(let q=0;q<3;q++)p(X1+(l===0?q:l===1?q*.5:0),Y1+(l===2?q:l===1?q*.5:0),P[q?2:3])}};
  if(mv==='arrive'){for(let i=0;i<4;i++)puff(p,k-i*6,x+84-i*24,G,5,FX_C.snow,i);puff(p,k-24,x-12,G,8);puff(p,k-24,x+16,G,8,FX_C.snow,4);glint(p,k-36,x-8,G-50,4)}
  if(mv==='attack'){puff(p,k-10,x-14,G,7);if(k>=10&&k<16)for(let i=0;i<5;i++)p(x-40-i*5,G-46+i*2,'#ffffff');
    star(p,k-15,H+40,G-28,13,['#1f5c3a','#55b860','#cfe09a','#ffffff']);needles(k-15,H+42,G-28,14,3);bits(p,k-15,H+42,G-26,10,FX_C.gold,{sp:2.6,seed:4})}
  if(mv==='hurt'||mv==='stun')needles(k,x-4,G-30,10,2);
  if(mv==='escape'){needles(k,x-4,G-30,12,2);for(let i=0;i<5;i++){const u=k-4-i;if(u<0||u>18)continue;const X=x-14+i*7+(i-2)*u*.8,Y=Math.min(G,G-16-u*2.6+u*u*.26);for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])p(X+a,Y+b,B[a+b?1:2])}
    for(let i=0;i<5;i++)puff(p,k-14-i*4,x+20+i*22,G,6,FX_C.snow,i)}}};
{const M=MONSTERS.kadomatsu,h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
if(typeof module!=='undefined')module.exports={kadoDraw,kadoStalk,KADO_C};
