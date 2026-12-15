'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Dried squid: it was hung out on the line to dry, and it left. Flat, a little stiff, very pleased with itself,
// and the clothes-peg is still on its head. It walks on its tentacles.
const SQUID_C={
  body:['#8a3f16','#c26a2a','#e8994a','#ffcf86'],arm:['#7a3214','#b2582a','#dc8446','#f6b47a'],peg:['#8a1c3c','#d8345e','#ff6a8a','#ffb4c4'],
  steel:['#4a5470','#7e8aa8','#b8c4dc','#ffffff'],
};
const SQUID_EYES={open:['.kkk...kkk.','kwwwk.kwwwk','kwkkk.kwkkk','kwkkk.kwkkk','.kkk...kkk.'],sly:['...........','kkkkk.kkkkk','kwkkk.kwkkk','kwkkk.kwkkk','.kkk...kkk.'],
  wide:['.kkk...kkk.','kwwwk.kwwwk','kwwwk.kwwwk','kwwkk.kwwkk','kwwkk.kwwkk','.kkk...kkk.'],shut:['...........','...........','kkkk...kkkk','.kk.....kk.'],
  hurt:['k...k.k...k','.k.k...k.k.','..k.....k..','.k.k...k.k.','k...k.k...k'],dizzy:['.kkk...kkk.','k...k.k...k','k.k.k.k.k.k','k..kk.k..kk','.kk....kk..']};
const SQUID_MOUTH={smirk:['....m','mmmm.'],o:['.mm.','m..m','.mm.'],grin:['mmmmm','.mrm.'],wail:['mmmmm','mrrrm','.mmm.'],flat:['mmmm']};
const SQUID_PEG=['.wW.','.wW.','.wW.','wwWW','wwWW','ssss','wwWW','.wW.','.wW.','.wW.'];
function squidPeg(T,x,y){return T.map(SQUID_PEG,{w:SQUID_C.peg[2],W:SQUID_C.peg[1],s:SQUID_C.steel[2]},Math.round(x)-2,Math.round(y)-9,1).part([[Math.round(x)-1,Math.round(y)-9,SQUID_C.peg[3]],[Math.round(x)-1,Math.round(y)-8,SQUID_C.peg[3]]])}
function squidDraw(p){
  const{x=0,y=0,tilt=0,sq=0,eyes='open',mouth='smirk',fin=0,curl=0,walk=null,stiff=0,peg=1,string=0,whip=0,flag=0}=p;
  const S=pxSheet(),B=pxSheet(),X=MON_X+x,G=MON_G-y,C=SQUID_C,top=G-47+sq*1.6,hy=G-20+sq*.5,K={k:'#2a120a',w:'#ffffff',m:'#6a1a1a',r:'#e8546e'};
  // the tentacles: six short ones it walks on, two long ones for slapping
  for(let i=0;i<6;i++){const rx=X-8+i*3.2,ry=hy+5,lift=walk==null?0:Math.max(0,Math.sin(walk+i*1.6))*4,tx=X-13+i*5.2+(flag?flag*(10+i*2):0),ty=G-1-lift-(flag?flag*(8+i*1.5):0);let last=[rx,ry];
    for(let s=1;s<=5;s++){const t=s/5,wig=Math.sin(t*3.2+curl+i*1.3)*2.4*(1-stiff)*t,px=rx+(tx-rx)*t+wig,py=ry+(ty-ry)*(stiff?t:Math.pow(t,.85));B.limb(last,[px,py],4.2-t*2,3.6-t*2,C.arm,0);last=[px,py]}}
  for(const s of[-1,1]){const rx=X+s*3,ry=hy+5;let tx,ty;
    if(whip>0){tx=X-14-whip*(s<0?1:.82);ty=G-20+s*3-Math.sin(whip/9)*3}else{tx=X+s*16;ty=G-3-(flag?flag*14:0)+(flag?s*4:0)}
    let last=[rx,ry];for(let k=1;k<=7;k++){const t=k/7,wig=Math.sin(t*4+curl*1.3+s)*3*(1-stiff)*(whip>0?.4:1),px=rx+(tx-rx)*t,py=ry+(ty-ry)*t+wig;B.limb(last,[px,py],3,2.4,C.arm,0);last=[px,py]}
    B.blob([[last[0],last[1],2.6,2,C.arm]],0)}
  // suckers, pale dots on the long arms are too small to see: a few on the short ones instead
  // the mantle: a long flat cone with the fin at the top, stripes of grain from drying
  const o=[],fw=1-fin*.45,fy=fin*2;
  for(let yy=Math.floor(top-4);yy<=hy;yy++){const u=(yy-top)/(hy-top);let half=u<0?0:5+u*4;
    const fu=(yy-(top+fy))/14;if(fu>-.3&&fu<1)half=Math.max(half,(fu<.45?(fu+.3)/.75:(1-fu)/.55)*15*fw);
    for(let i=-Math.ceil(half);i<=half;i++){const l=-i/Math.max(half,1)*.7+(1-u)*.3-.1,grain=(Math.round(i*1.7+yy*.35)%5===0)&&Math.abs(i)<half-1,t=l>.55?3:l>.05?2:l>-.45?1:0;o.push([X+i,yy,grain?C.body[Math.max(0,t-1)]:C.body[t]])}}
  B.part(o,1);
  // the head, round under the mantle
  B.blob([[X,hy,12.5-sq*.3,9+sq*.2,C.body,2]],1,(a,b,t)=>((Math.round(a)*3+Math.round(b)*5)%11===0&&t>1)?C.body[t-1]:null);
  const ex=Math.round(X-6),ey=Math.round(hy-4);B.map(SQUID_EYES[eyes]||SQUID_EYES.open,K,ex-1,ey-(eyes==='wide'?1:0));
  B.part([[ex-3,ey+5,K.r],[ex-2,ey+5,K.r],[ex+10,ey+5,K.r],[ex+11,ey+5,K.r]]);
  const mm=SQUID_MOUTH[mouth]||SQUID_MOUTH.smirk;B.map(mm,K,ex+5-Math.floor(mm[0].length/2),ey+6);
  if(peg===1)squidPeg(B,X,top+fy-1);
  S.lay(B,tilt,X,hy);
  if(Array.isArray(peg)){const P=pxSheet(),[a,b,r]=peg;squidPeg(P,X+a,top-1-b);S.lay(P,r,X+a,top-5-b,1)}
  // the washing line it hung from
  if(string>0){const l=[];for(let yy=Math.max(1,Math.round(top-8-string));yy<top-8;yy++)l.push([X,yy,'#5a4632']);S.part(l,0)}
  return S.done();
}
{
  const walkIn=(from,to,n,o={})=>Array.from({length:n},(_,i)=>[{dx:Math.round(from+(to-from)*i/(n-1)),walk:i*1.1,y:i%2,curl:i*.7,tilt:i%2?-3:3,...o},2]);
  const M={draw:squidDraw,land:17,gone:42,moves:{
    // let down on its line from the sky, a drop, a look round, then it waddles in on its tentacles
    arrive:[...[110,92,74,58,44,32,22,14,8,4].map((r,i)=>[{dx:34,rise:r,tilt:Math.round(Math.sin(i*.9)*12),stiff:.6,eyes:'shut',mouth:'flat'},1]),[{dx:34,rise:2,tilt:-5,stiff:.6,eyes:'shut',mouth:'flat'},3],[{dx:34,rise:3,tilt:4,eyes:'sly',mouth:'smirk'},4],[{dx:34,rise:2,tilt:-2,eyes:'sly',mouth:'grin'},4],
      [{dx:34,string:0,peg:[0,10,-40],sq:3,eyes:'wide',mouth:'o'},2],[{dx:34,sq:-1,peg:[0,14,-90],eyes:'wide',mouth:'o'},2],[{dx:34,peg:[0,6,-140],eyes:'wide',mouth:'o'},2],[{dx:34,sq:1,eyes:'sly'},4],
      ...walkIn(32,4,6,{eyes:'sly',mouth:'grin'}),[{sq:2},2],[{fin:1},2],[{fin:-.4},2],[{},3]],
    // sways, the tentacles curl, the fin flaps now and then
    idle:[...Array.from({length:12},(_,i)=>[{tilt:Math.round(Math.sin(i/12*6.28)*4),curl:i*.5},2]),[{fin:1,curl:6},2],[{fin:-.3,curl:6.5},2],[{fin:1,curl:7},2],[{curl:7.5},3],[{eyes:'shut',curl:8},2],[{curl:8.5},4],[{eyes:'sly',mouth:'grin',curl:9},6]],
    // a spin on the spot to wind up, a hop in, and the two long arms whip across the student
    attack:[[{sq:2,eyes:'sly',mouth:'grin'},3],...[0,1,2,3,4,5].map(i=>[{tilt:-60*(i+1),sq:-1,curl:i,dx:-i*2,eyes:'sly',mouth:'grin'},1]),[{dx:-16,tilt:0,sq:-2,y:4,eyes:'wide',mouth:'grin',whip:6},2],[{dx:-24,eyes:'wide',mouth:'grin',whip:20,tilt:-6},2],[{dx:-28,eyes:'shut',mouth:'grin',whip:40,tilt:-10},3],[{dx:-28,eyes:'shut',mouth:'grin',whip:44,tilt:-8},4],[{dx:-22,eyes:'sly',mouth:'smirk',whip:20,tilt:-2},3],...walkIn(-18,0,4,{eyes:'sly',mouth:'smirk'}),[{fin:1},2],[{},2]],
    // goes stiff as a board, and the peg jumps off its head and back on
    hurt:[[{dx:6,stiff:1,tilt:12,eyes:'hurt',mouth:'wail',peg:[2,6,40]},2],[{dx:9,stiff:1,tilt:8,eyes:'hurt',mouth:'wail',peg:[3,12,90]},4],[{dx:5,stiff:.6,tilt:-3,eyes:'wide',mouth:'o',peg:[1,4,30]},3],[{dx:1,tilt:2},2]],
    // the wind takes it like a flag on the line: it flaps up and away over the sea
    escape:[[{dx:6,stiff:1,tilt:12,eyes:'hurt',mouth:'wail',peg:[2,6,40]},3],[{dx:9,stiff:1,eyes:'hurt',mouth:'wail',peg:[4,18,120]},3],[{dx:9,eyes:'wide',mouth:'o',peg:[6,30,200]},4],[{dx:10,eyes:'wide',mouth:'o',tilt:20,flag:.3,curl:2,peg:0},2],[{dx:12,eyes:'wide',mouth:'o',tilt:45,flag:.6,curl:4,peg:0,rise:4},2],
      ...[0,1,2,3,4,5,6,7,8].map(i=>[{dx:16+i*13,rise:8+i*i*1.6,tilt:62+Math.round(Math.sin(i*1.7)*10),flag:1,curl:6+i*1.5,fin:i%2?1:-.4,eyes:'shut',mouth:'grin',peg:0},2]),[{dx:150,rise:160},6]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C}=T,INK=['#141020','#2a2440','#4a4466','#8a86a8'],WIND=['#a9d4f4','#d4ecfb','#ffffff','#ffffff'];
    const wind=(y,s,n)=>{for(let i=0;i<n;i++){const u=((k*3+i*23+s*7)%120),X=x-50+u*1.4,Y=y+i*5+Math.sin((k+i)*.4)*1.5;for(let d=0;d<10;d++)if(d%3)p(X+d,Y,WIND[1])}};
    if(mv==='arrive'){const R=[110,92,74,58,44,32,22,14,8,4],r=k<10?R[Math.max(0,Math.floor(k))]:k<13?2:k<17?3:2;if(k>=0&&k<21)for(let yy=0;yy<G-55-r;yy++)p(x+34+(k<10?Math.sin(Math.floor(k)*.9)*2*(1-yy/60):0),yy,yy%4?'#5a4632':'#8a7458'); // the washing line it is let down on
      const s=k-21;puff(p,s,x+34,G,8,FX_C.snow,1);bits(p,s,x+34,G-2,8,FX_C.snow,{sp:2,up:1.5,seed:3,life:8});for(let i=0;i<6;i++)puff(p,k-33-i*2,x+30-i*5,G,3,FX_C.snow,i)}
    if(mv==='idle'&&k%50>40)glint(p,k%50-41,x-6,G-44,2);
    if(mv==='attack'){for(let i=0;i<6;i++)bits(p,k-3-i,x,G-26,3,FX_C.snow,{sp:2.6,seed:i,life:6});puff(p,k-9,x-16,G,7);
      if(k>=11&&k<16)for(let d=0;d<30;d+=2)p(H+40+d,G-20-Math.sin(d/10+k)*3,WIND[0]);
      star(p,k-17,H+40,G-22,12,['#7a3214','#dc8446','#ffd9a0','#ffffff']);bits(p,k-17,H+40,G-22,14,INK,{sp:3,seed:5});ring(p,k-17,H+40,G+2,6,30,FX_C.snow,.24,8)}
    if(mv==='hurt'||mv==='stun')bits(p,k,x-6,G-30,12,['#8a3f16','#e8994a','#ffcf86','#ffffff'],{sp:2.6,seed:2});
    if(mv==='escape'){bits(p,k,x-6,G-30,12,['#8a3f16','#e8994a','#ffcf86','#ffffff'],{sp:2.6,seed:2});if(k>8)wind(G-70,0,6);puff(p,k-12,x+10,G,9)}}};
  for(const m of[M]){const h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
  MONSTERS.squid=M;
}
if(typeof module!=='undefined')module.exports={squidDraw,SQUID_C};
