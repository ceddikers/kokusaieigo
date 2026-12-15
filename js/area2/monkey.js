'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Bath monkey: a snow monkey with a red face and a towel folded on its head. It takes its hot bath everywhere,
// bucket and all, and it does not like being disturbed.
const MONKEY_C={
  fur:['#6e5a56','#a08a80','#cdb8a8','#efe2d2'],face:['#a8283c','#d9455a','#f2707c','#ffa8a8'],hand:['#a8506a','#d97a8a','#f4a6ae','#ffd0d0'],
  tub:['#6e3d1e','#a8683a','#d39a5e','#f2c88a'],band:['#3a2a3e','#5c4a64','#8a7896','#c0b4cc'],water:['#3a8ac4','#62b8e6','#a6e4fa','#e4faff'],
  towel:['#9aa6c6','#d6deee','#f6f8fd','#ffffff'],stripe:'#4a78c8',
};
const MONKEY_EYES={calm:['.........','kkk...kkk'],open:['wk....wk.','kk....kk.'],wide:['.k.....k.','kwk...kwk','.k.....k.'],hurt:['k.k...k.k','.k.....k.','k.k...k.k'],smug:['kkk...kkk','.kk....kk'],shut:['.........','k.k...k.k','.k.....k.']};
// the bucket: staves, two bands and a rim; the water inside is drawn on its own (back) so the monkey can sit in it
function monkeyTub(T,cx,bot,front=1){
  const top=bot-16,o=[];
  for(let j=0;j<=16;j++){const half=16.5-j*3/16;for(let i=-Math.ceil(half);i<=half;i++){const u=i/half,stave=Math.round(i+40)%5===0,
    t=u<-.55?3:u<-.05?2:u<.6?1:0,band=j===3||j===4||j===12||j===13;
    o.push([cx+i,top+j,band?MONKEY_C.band[t]:stave?MONKEY_C.tub[Math.max(0,t-1)]:j===0?MONKEY_C.tub[Math.min(3,t+1)]:MONKEY_C.tub[t]])}}
  T.part(o,front);return T;
}
function monkeyWater(T,cx,top,rx=15,half=0){const o=[];for(let j=-3;j<=3;j++)for(let i=-rx;i<=rx;i++){if((i/rx)**2+(j/3.2)**2>1)continue;if(half>0&&j<0||half<0&&j>0)continue;
  o.push([cx+i,top+j,(i/rx)**2+((j-.6)/3.2)**2>1&&j<0?MONKEY_C.tub[2]:j<-1?MONKEY_C.tub[0]:(i+j*2+40)%9===0?MONKEY_C.water[3]:i<-rx*.3?MONKEY_C.water[2]:MONKEY_C.water[1]])}T.part(o,0);return T}
function monkeyDraw(p){
  const{x=0,y=0,sq=0,tilt=0,mode='sit',sink=0,bob=0,face='calm',open=0,towel=0,tw=0,near='rim',far='rim',feet=[0,0],ball=0,lean=0}=p,C=MONKEY_C,S=pxSheet(),X=MON_X+x+2,bot=MON_G-1-y;
  const carry=mode==='carry',tubX=carry?X-5:X,tubBot=carry?bot-8:bot,top=tubBot-16;
  // where the monkey's parts are
  const by=carry?bot-25:top-2+sink+sq*.5,hx=X-3+lean+(carry?0:0),hy=(carry?bot-37:top-13+sink)+bob+sq,H=pxSheet(),B=pxSheet();
  if(!carry)monkeyWater(S,tubX,top);
  // legs, only when standing with the bucket
  if(carry)feet.forEach((f,i)=>{const fx=X-2+i*9+f,fy=bot-Math.max(0,f>0?2:0);S.limb([X-1+i*8,bot-12],[fx,fy-2],5,4.4,C.fur,1).blob([[fx-2,fy-1,3.4,2,C.hand]],1)});
  // far arm first, behind the body
  const arm=(T,s,kind,side)=>{let e,h;const sx=side<0?X-8+lean*.4:X+9;
    if(kind==='rim'){e=carry?[sx+side*3,by+3]:[sx+side*4,top-3];h=carry?[tubX+side*17,top+1]:[X+side*(side<0?12:15),top+1]}
    else if(kind==='up'){e=[sx-9,by-5];h=[sx-9,by-18]}
    else if(kind==='throw'){e=[sx-8,by-4];h=[sx-17,by-7]}
    else if(kind==='cup'){e=[sx-4,by+4];h=[sx-6,top-1]}
    else if(kind==='wave'){e=[sx+side*(side<0?8:5),by-5];h=[sx+side*(side<0?12:7),by-13]}
    else{e=[sx+side*3,by+4];h=[sx+side*4,by+8]}
    if(kind==='rim'&&!carry)T.limb([sx,by-2],h,6.4,5,C.fur,1);else T.limb([sx,by-2],e,5.4,4.6,C.fur,1).limb(e,h,4.6,3.8,C.fur,0);T.blob([[h[0],h[1],3.2,2.8,C.hand]],1);return h};
  const R=pxSheet(),rimArm=k=>!carry&&k==='rim';
  arm(rimArm(far)?R:B,0,far,1);
  B.blob([[X+2,by,13,10,C.fur]],1,(a,b,t)=>(Math.round(a*3+b*7)%19===0&&t>1)?C.fur[t-1]:null);
  // the head: a ring of pale fur round a red face, and an ear at the side
  H.blob([[hx+10,hy+1,3.4,3.8,C.fur]],1).part([[hx+11,hy+1,C.face[1]],[hx+11,hy+2,C.face[1]],[hx+12,hy+1,C.face[2]]]);
  H.blob([[hx,hy,11,9.6,C.fur,1]],1,(a,b,t)=>{const d=Math.hypot((a-hx+4)/6.6,(b-hy-1.5)/5.6);return d<1?C.face[d<.45&&a<hx-4?3:t]:(Math.round(a*5+b*3)%13===0&&t>1)?C.fur[t-1]:null});
  for(const[a,b]of[[-11,-2],[-12,1],[-11,4]])H.part([[hx+a,hy+b,C.fur[3]],[hx+a+1,hy+b,C.fur[2]]]);
  const k={k:'#2a0f1a',w:'#ffffff',n:C.face[0],m:'#5e1428',t:'#ff9aa8'},ex=Math.round(hx-9),ey=Math.round(hy-1);
  H.map(MONKEY_EYES[face],k,ex,ey).part([[hx-6,hy+2,k.n],[hx-4,hy+2,k.n]]);
  if(open)H.map(open>1?['.kkk.','kmmmk','kmtmk','.kkk.']:['.kk.','kmmk','.kk.'],k,hx-7-(open>1?0:0),hy+4);else H.map(face==='smug'?['k...k','.kkk.']:['.kkk.'],k,hx-7,hy+4);
  // the towel, folded flat: it flies off when the monkey gets a fright
  const W=pxSheet(),wy=Math.round(hy-9-towel),wx=Math.round(hx-1+towel*.25),tw2=[];
  for(let j=-2;j<=2;j++)for(let i=-9;i<=9;i++){if(Math.abs(i)===9&&Math.abs(j)===2)continue;const t=j<-1?3:j===0?1:j<1?2:i>5?1:2;tw2.push([wx+i,wy+j,i===-6||i===5?C.stripe:j===0&&i>-8&&i<8?C.towel[1]:C.towel[t]])}
  W.part(tw2,0);
  B.lay(H,tilt*.5,hx,hy+8,1);
  const nh=arm(rimArm(near)?R:B,0,near,-1);
  if(ball)B.blob([[nh[0],nh[1]-5,4.6,4.2,C.water]],1).part([[nh[0]-2,nh[1]-7,'#ffffff'],[nh[0]-1,nh[1]-7,'#ffffff']]);
  S.lay(B,tilt,X,bot,1);
  // the bucket in front: the water's near half covers the monkey's tummy
  if(!carry)monkeyWater(S,tubX,top,15,1);
  if(carry){monkeyWater(S,tubX,top,15);}
  monkeyTub(S,tubX,tubBot,1);
  if(!carry)S.part(R.g.flatMap((r,b)=>r.flatMap((c,a)=>c&&b<=top+2?[[a,b,c]]:[])),1);
  if(carry){const h=pxSheet();arm(h,0,'rim',-1);S.part(h.g.flatMap((r,b)=>r.flatMap((c,a)=>c&&b>top-4?[[a,b,c]]:[])),1)}
  if(towel<90)S.lay(W,tw+tilt,wx,wy,1);
  return S.done();
}

const MONKEY_RUN=(from,to,n,o={})=>Array.from({length:n},(_,i)=>[{mode:'carry',dx:Math.round(from+(to-from)*i/(n-1)),y:i%2?4:1,feet:i%2?[3,-3]:[-3,3],face:'open',...o},2]);
MONSTERS.monkey={draw:monkeyDraw,land:16,gone:36,moves:{
  // trots in with its bath, puts it down and climbs in with a splash
  arrive:[...MONKEY_RUN(88,8,9),[{mode:'carry',sq:2,face:'open'},2],[{mode:'carry',y:-1,face:'smug'},3],[{sink:-15,face:'wide',near:'wave',far:'wave'},2],[{sink:-6,face:'shut',near:'wave',far:'wave'},1],[{sink:3,sq:2,face:'shut',open:1},2],[{sink:1,face:'calm'},3],[{face:'calm',tw:-6},3],[{face:'calm'},4]],
  idle:[[{face:'calm'},8],[{face:'calm',bob:1,tw:2},6],[{face:'calm',bob:1,sink:1,tw:3},8],[{face:'calm',sink:1,tw:1},6],[{face:'open',tw:0},5],[{face:'shut'},2],[{face:'open'},5],[{face:'calm',tilt:-3,tw:-3},6],[{face:'calm',tilt:-3,tw:-5,bob:1},5],[{face:'calm'},4]],
  // scoops up hot water, winds up and lets fly
  attack:[[{face:'open',near:'cup',lean:-2,bob:2},4],[{face:'smug',near:'up',ball:1,lean:2,tilt:6,tw:4},8],[{face:'wide',open:2,near:'throw',lean:-4,tilt:-8,tw:-6,dx:-3},2],[{face:'wide',open:1,near:'throw',lean:-4,tilt:-6,tw:-4,dx:-3},6],[{face:'smug',near:'rim',tilt:-2,dx:-1},4],[{face:'calm'},4]],
  hurt:[[{dx:5,sq:-2,face:'hurt',open:2,towel:10,tw:-30,near:'wave',far:'wave',tilt:8},2],[{dx:8,face:'hurt',open:1,towel:7,tw:-50,near:'wave',far:'wave',tilt:5},4],[{dx:4,face:'wide',towel:2,tw:-15,tilt:2},3],[{dx:1,face:'open'},2]],
  // the towel goes; it hops out, picks the bucket up and runs for a quieter bath
  escape:[[{dx:6,sq:-2,face:'hurt',open:2,towel:10,tw:-30,near:'wave',far:'wave',tilt:8},3],[{dx:8,face:'hurt',open:2,towel:22,tw:-80,near:'wave',far:'wave',tilt:6},4],[{dx:8,face:'wide',open:1,towel:40,tw:-130,tilt:2},5],[{dx:8,sink:-12,face:'wide',near:'wave',far:'wave',towel:99},2],[{dx:8,mode:'carry',face:'wide',sq:2,towel:99},4],...MONKEY_RUN(14,124,12,{flip:1,face:'wide',towel:99}).map(([q])=>[q,1]),[{dx:140},6]],
},fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,FX_C,fxRand}=T,W=['#3a8ac4','#62b8e6','#a6e4fa','#e4faff'],
  steam=(X,Y,n,on=1)=>{for(let i=0;i<n;i++){const u=((k*.6+i*13)%34)/34;if(u*on>.95)continue;const sx=X+Math.sin(u*6+i*2)*3+(i%2?13:-12)+(i>>1)*3,sy=Y-u*34,r=u<.3?1:u<.7?2:1,c=u<.5?'#ffffff':'#f6e8f0';
    for(let j=0;j<r;j++)for(let q=0;q<r;q++)if(u<.7||(q+j+k)%2)p(sx+q,sy+j,c)}};
  if(mv==='idle'||mv==='attack'||mv==='hurt'&&k<8)steam(x+2,G-18,6);
  if(mv==='arrive'){for(let i=0;i<9;i++)puff(p,k-i*2,x+82-i*9,G,3,FX_C.snow,i);if(k<30)steam(x+88-Math.min(k,18)*4.5-5,G-28,3);
    const s=k-27;bits(p,s,x+2,G-22,18,W,{sp:2.8,up:2.2,seed:4,life:12});puff(p,s,x+2,G-14,9,FX_C.snow,3);if(s>2&&k<MONSTERS.monkey.moves.arrive.reduce((a,q)=>a+q[1],0))steam(x+2,G-18,6)} // after that the idle effects carry the steam
  if(mv==='attack'){const fly=k-12;if(fly>=0&&fly<5){const u=fly/4,X=x-36-u*(x-36-H-44),Y=G-40+u*14-Math.sin(u*3.14)*8;
      for(let i=1;i<14;i++)p(X+i*1.6,Y-Math.sin(u*3.14+i*.1)*2+(i%3===0?1:0),W[i<5?3:i<9?2:1]);
      for(let j=-4;j<=4;j++)for(let i=-5;i<=4;i++)if((i/5)**2+(j/4)**2<=1)p(X+i,Y+j,i+j<-3?W[3]:i+j<2?W[2]:W[1])}
    bits(p,k-16,H+42,G-26,22,W,{sp:3.2,seed:6});star(p,k-16,H+42,G-26,10,W);for(let i=0;i<4;i++){const u=k-17-i*2;if(u>=0&&u<16){const sx=H+36+i*5+Math.sin(u*.5+i)*2,sy=G-30-u*1.4;p(sx,sy,'#ffffff');p(sx+1,sy,u<8?'#ffffff':'#f4e6ee')}}}
  if(mv==='hurt'||mv==='stun')bits(p,k,x-6,G-22,12,W,{sp:2.4,seed:2});
  if(mv==='escape'){bits(p,k,x-6,G-22,14,W,{sp:2.6,seed:2});puff(p,k-14,x,G,9);for(let i=0;i<8;i++)puff(p,k-20-i*2,x+16+i*13,G,4,FX_C.snow,i);if(k>18&&k<44)steam(x+20+(k-18)*4.5,G-30,3)}}};
{const m=MONSTERS.monkey,h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
if(typeof module!=='undefined')module.exports={monkeyDraw,MONKEY_C};
