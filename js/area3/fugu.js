'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Pufferfish: small, round and grumpy, floating along on its own. Annoy it and it blows up into a spiky ball.
const FUGU_C={back:['#8a4f12','#d9871f','#f7b733','#ffe08a'],belly:['#9fb2d0','#dce8f6','#f8fbff','#ffffff'],fin:['#b5501d','#ef7a2a','#ffa65a','#ffd2a0'],spot:'#7a3d12',spike:['#9a7a52','#e2cda0','#fff4d8','#ffffff']};
const FUGU_EYES={
  open:['.kkkk.','kwwwkk','kwwkkk','kwkkkk','.kkkk.'],
  glare:['kk....','.kkkk.','kwwkkk','kwkkkk','.kkkk.'],
  wide:['.kkkk.','kwwwwk','kwwkwk','kwwwwk','.kkkk.'],
  shut:['......','......','kkkkkk','.kkkk.','......'],
  hurt:['k...k.','.k.k..','..k...','.k.k..','k...k.'],
  dizzy:['.kkk..','k...k.','k.k.k.','k..kk.','.kkk..'],
};
function fuguDraw(p){
  const{x=0,y=0,puff=0,tilt=0,eyes='glare',mouth='pout',fin=0,tail=0,sq=0,cheek=0,roll=0}=p,C=FUGU_C,S=pxSheet(),B=pxSheet();
  const r=11+puff*11+cheek,X=MON_X+x,cy=MON_G-y-r-1+sq*.5,rx=r+sq*.6+(1-puff)*2,ry=r-sq*.6;
  // the tail fin behind
  const tx=X+rx-1,tw=(1-puff*.4);B.shard(tx+1,cy,8*tw,7,-12+tail,C.fin,1).shard(tx+1,cy,8*tw,7,12+tail,C.fin,1);
  // spikes stand up as it fills with air
  if(puff>.2)for(let i=0;i<22;i++){const a=i/22*Math.PI*2+roll*Math.PI/180,l=2+puff*6;B.shard(X+Math.cos(a)*(rx-1),cy+Math.sin(a)*(ry-1),l,3.6,a*180/Math.PI,C.spike,0)}
  // the body: a dark spotted back and a pale belly
  B.blob([[X,cy,rx,ry,C.back]],1,(px,py,t,nx,ny)=>{
    const u=(py-cy)/ry;if(u>.15-puff*.15)return C.belly[Math.min(3,t+(u>.6?0:1))];
    const q=Math.round(px-X+roll*.2)*3+Math.round(py)*5;return(q%13===0||q%13===1)&&t<3&&Math.abs(px-X)<rx-2?C.spot:null});
  // the face, near the front
  const k={k:'#1c1430',w:'#ffffff',m:'#a8323c',p:'#ff8a8a'},ex=Math.round(X-rx*.55),ey=Math.round(cy-ry*.38);
  B.map(FUGU_EYES[eyes]||FUGU_EYES.glare,k,ex-2,ey-2);
  const mx=Math.round(X-rx+1),my=Math.round(cy+ry*.12);
  if(mouth==='o')B.map(['.mm.','m..m','m..m','.mm.'],{m:k.m},mx-1,my-1);else if(mouth==='blow')B.map(['.mm','m.m','.mm'],{m:k.m},mx-2,my);else B.map(['pp','mm','pp'],{p:k.p,m:k.m},mx-1,my);
  if(puff<.5)B.part([[ex+5,ey+4,'#ff9aa8'],[ex+6,ey+4,'#ff9aa8']]);
  // the little side fin, whirring
  const fa=(20+fin)*Math.PI/180,fx=X+2,fy=cy+2;B.limb([fx,fy],[fx+Math.cos(fa)*6,fy-Math.sin(fa)*6+3],4,3,C.fin,1);
  S.lay(B,tilt,X,cy);return S.done();
}
const FUGU_HOP=(from,to,n,hops=2)=>Array.from({length:n},(_,i)=>{const u=i/(n-1),h=Math.abs(Math.sin(u*Math.PI*hops));return[{dx:Math.round(from+(to-from)*u),rise:6+Math.round(h*20),sq:h<.15?2:-1,fin:i%2?30:-20,tail:i%2?8:-8,eyes:'glare'},1]});
MONSTERS.fugu={draw:fuguDraw,land:18,gone:34,moves:{
  // bounces in, puffs its cheeks at the student
  arrive:[...FUGU_HOP(92,0,18,3),[{rise:4,sq:3,eyes:'shut'},2],[{rise:8,sq:-1},3],[{rise:7,cheek:2,mouth:'blow',eyes:'glare'},4],[{rise:7,cheek:0,mouth:'pout'},4],[{rise:7},3]],
  idle:[...Array.from({length:40},(_,i)=>[{rise:7+Math.round(Math.sin(i/40*Math.PI*2)*2),fin:i%2?35:-25,tail:Math.sin(i*.6)*8,eyes:i>28&&i<31?'shut':'glare',cheek:i>14&&i<22?1:0,mouth:i>14&&i<22?'blow':'pout'},1])],
  // swells into a spiky ball, rolls across into the student, then lets the air out
  attack:[[{rise:7,cheek:2,mouth:'blow',eyes:'wide'},3],[{rise:7,puff:.4,eyes:'glare',mouth:'o'},2],[{rise:6,puff:.8,eyes:'glare',mouth:'o'},2],[{rise:5,puff:1,eyes:'glare',mouth:'o'},3],
    ...Array.from({length:8},(_,i)=>[{dx:-Math.round((i+1)*11),rise:Math.round(Math.abs(Math.sin((i+1)/8*Math.PI))*10),puff:1,roll:-(i+1)*55,eyes:'glare',mouth:'o',sq:i===7?2:0},1]),
    [{dx:-82,rise:8,puff:1,roll:-480,eyes:'wide',mouth:'o'},2],[{dx:-70,rise:14,puff:.7,eyes:'shut',mouth:'blow'},2],[{dx:-48,rise:14,puff:.4,eyes:'shut',mouth:'blow',tail:10},2],[{dx:-26,rise:10,puff:.15,eyes:'glare',mouth:'blow',tail:-10},2],[{dx:-8,rise:8,eyes:'glare'},2],[{rise:7},3]],
  hurt:[[{dx:6,rise:9,puff:.7,eyes:'hurt',mouth:'o',tilt:8},2],[{dx:9,rise:10,puff:.55,eyes:'hurt',mouth:'o',tilt:5},4],[{dx:5,rise:8,puff:.2,eyes:'dizzy',mouth:'blow'},4],[{dx:1,rise:7,eyes:'glare'},3]],
  // blows up like a balloon, floats away, then lets go and zooms off
  escape:[[{dx:6,rise:9,puff:.7,eyes:'hurt',mouth:'o',tilt:8},3],[{dx:8,rise:12,puff:.9,eyes:'wide',mouth:'o'},4],
    ...Array.from({length:14},(_,i)=>[{dx:8+i*1.5,rise:14+i*3,puff:1,tilt:Math.sin(i*.7)*10,eyes:'wide',mouth:'o'},1]),
    [{dx:30,rise:58,puff:.5,eyes:'shut',mouth:'blow',tilt:-20},1],...Array.from({length:8},(_,i)=>[{dx:40+i*14,rise:62+i*5,puff:0,eyes:'shut',mouth:'blow',tilt:-25,tail:i%2?14:-14,fin:i%2?40:-30},1]),[{dx:150,rise:100},6]],
},fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,AIR=['#9fd4f6','#d6eefc','#ffffff','#ffffff'];
  const blow=(X,Y,n,dir=-1)=>{for(let i=0;i<n;i++){const u=((k+i*4)%12)/12;p(X+dir*u*16,Y+Math.sin(u*6+i)*2,u<.5?'#ffffff':'#bfe3fa')}};
  if(mv==='arrive'){for(let h=0;h<3;h++)puff(p,k-6-h*6,x+90-(h+1)*30,G,4,FX_C.snow,h);if(k>23&&k<31)blow(x-24,G-20,4)}
  if(mv==='idle'){const c=k%40;if(c>14&&c<22)blow(x-22,G-20,3)}
  if(mv==='attack'){if(k>=3&&k<10)ring(p,k-3,x,G-22,8,20,AIR,1,7);if(k>=10&&k<18)bits(p,(k-10)%4,x-(k-9)*11+12,G-2,8,FX_C.snow,{sp:2.4,up:1.8,seed:k,life:4});
    star(p,k-18,H+42,G-22,12,FX_C.gold);bits(p,k-18,H+42,G-22,16,FX_C.spike||['#9a7a52','#e2cda0','#fff4d8','#ffffff'],{sp:3,seed:6});if(k>19&&k<27)blow(x-70+(k-19)*6,G-26,5,1)}
  if(mv==='hurt'||mv==='stun')bits(p,k,x-8,G-22,12,['#b5501d','#ef7a2a','#ffa65a','#ffffff'],{sp:2.4,seed:2});
  if(mv==='escape'){bits(p,k,x-8,G-22,12,['#b5501d','#ef7a2a','#ffa65a','#ffffff'],{sp:2.4,seed:2});const P=k-21;if(P>=0){star(p,P,x+30,G-80,9,FX_C.snow);for(let i=0;i<8;i++){const u=P-i;if(u>=0&&u<10)p(x+30+(P-u)*14-8-u*2,G-82-(P-u)*5+Math.sin(u)*2,u<5?'#ffffff':'#bfe3fa')}}}}};
{const m=MONSTERS.fugu,h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
if(typeof module!=='undefined')module.exports={fuguDraw,FUGU_C};
