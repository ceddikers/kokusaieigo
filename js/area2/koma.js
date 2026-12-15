'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Dizzy top: a wooden New Year top with painted bands. It loves spinning and hates stopping, and it is always a little dizzy
const KOMA_C={
  wood:['#7a4426','#b0713e','#dca468','#f6d39a'],red:['#8a1f2c','#c8323c','#ee5a55','#ff9a86'],gold:['#a8701c','#e0a02e','#ffd25e','#fff0b0'],
  teal:['#1d4a5a','#2f7f86','#4fb3a8','#9ae6cc'],iron:['#2a2c3e','#4b4f68','#7d82a0','#c3c8de'],
};
const KOMA_EYES={open:['.kk....kk.','kwwk..kwwk','kwkk..kwkk','.kk....kk.'],wide:['.kkk..kkk.','kwwwkkwwwk','kwkwkkwkwk','kwwwkkwwwk','.kkk..kkk.'],
  angry:['kk......kk','.kkk..kkk.','kwkk..kkwk','.kk....kk.'],shut:['..........','kkkk..kkkk','..........'],hurt:['k..k..k..k','.kk....kk.','k..k..k..k'],
  dizzy:['.kkk..kkk.','k..k.k..k.','k.kk.k.kk.','k....k....','.kkk..kkk.'],happy:['..........','.kk....kk.','k..k..k..k']};
function komaDraw(p){
  const{x=0,y=0,tilt=0,spin=0,eyes='open',mouth='smile',sq=0,face=1,peg=1,roll=null}=p,C=KOMA_C,T=pxSheet(),X=MON_X+x,H=30-sq,tip=MON_G-1-(roll!=null?5:0),top=tip-H-y;
  // the body: a wide rounded shoulder that narrows to an iron point
  const o=[],half=u=>u<.22?14+Math.sqrt(u/.22)*4:18*Math.pow(1-(u-.22)/.78,1.15)+1.2;
  for(let j=0;j<=H;j++){const u=j/H,w=half(u)*(1+sq*.03),Y=top+j;
    for(let i=-Math.ceil(w);i<=w;i++){if(Math.abs(i)>w+.2)continue;const v=i/w,l=-v*.8-(u<.2?.4:0)+.15,t=l>.55?3:l>.05?2:l>-.5?1:0;
      let M=C.wood;if(u>.93)M=C.iron;else if(u>.47&&u<.59)M=C.red;else if(u>.61&&u<.65)M=C.gold;else if(u>.67&&u<.77)M=C.teal;
      let c=M[t];
      // grain marks painted round the top, they run past as it spins
      for(let g=0;g<5;g++){const a=spin+g*1.2566,f=Math.cos(a);if(f>.15&&Math.abs(Math.sin(a)*w-i)<.6&&M!==C.iron&&u>.4){c=M[Math.max(0,t-1)];if(M===C.red||M===C.teal)c=C.gold[Math.min(3,t+1)]}}
      o.push([X+i,Y,c])}}
  T.part(o,0);
  // the top face, a little from above: rings round the peg
  const f=[];for(let j=-4;j<=3;j++)for(let i=-15;i<=15;i++){const d=(i/14.5)**2+(j/3.6)**2;if(d>1)continue;f.push([X+i,top+1+j,d>.72?C.wood[1]:d>.4?C.red[2]:d>.22?C.wood[3]:C.gold[2]])}T.part(f,1);
  if(peg){const q=[];for(let j=0;j<7;j++)for(let i=-2;i<=2;i++)q.push([X+i,top-6+j,C.wood[i<0?3:i<2?2:1]]);T.part(q,1).blob([[X,top-7,3,2.4,C.red]],1)}
  if(face){const k={k:'#2a1420',w:'#ffffff',m:'#8a1f2c',p:'#ff9aa8',r:'#ff7a8a'},fx=X-10,fy=top+7;
    T.map(KOMA_EYES[eyes],k,fx,fy-(eyes==='wide'||eyes==='dizzy'?1:0));
    T.part([[fx-1,fy+5,k.p],[fx,fy+5,k.p],[fx+10,fy+5,k.p],[fx+11,fy+5,k.p]]);
    const MO={smile:['k....k','.kkkk.'],open:['.kkkk.','kmmmmk','.kkkk.'],grit:['kkkkkk','kwkwkk','kkkkkk'],wobble:['.k.k..','k.k.k.'],o:['.kk.','kmmk','.kk.']}[mouth];
    T.map(MO,k,fx+2+(mouth==='o'?1:0),fy+6)}
  const S=pxSheet();if(roll!=null)S.lay(T,roll,X,tip-H*.45);else S.lay(T,tilt,X,tip);return S.done(); // lying down, it rolls round its middle
}
// Moves: spin goes round all the time, so each pose is one tick
const komaRun=(n,f)=>Array.from({length:n},(_,i)=>[f(i,i/(n-1||1)),1]);
const komaWob=(i,a)=>Math.sin(i*.9)*a,KOMA_TAU=Math.PI*2/20; // the idle wobble goes round twice in a loop
MONSTERS.koma={draw:komaDraw,land:13,gone:48,moves:{
  // whirls in over the snow, skids, and comes up straight
  arrive:[...komaRun(16,(i,u)=>({dx:Math.round(90*(1-u)),spin:i*1.3,tilt:-10+komaWob(i,3),y:i%4<2?1:0,eyes:'wide',mouth:'open'})),...komaRun(8,(i,u)=>({spin:21+i*1.1,tilt:Math.round(-14*Math.cos(u*6)*(1-u)),eyes:'dizzy',mouth:'wobble'})),[{spin:30,eyes:'shut',sq:2},2],[{spin:31,sq:-1},2],[{spin:32,eyes:'happy'},4]],
  idle:komaRun(40,i=>({spin:i*.9,tilt:Math.round(Math.sin(i*KOMA_TAU)*3),y:i%8===0?1:0,eyes:i>30&&i<34?'shut':'open'})),
  // leans back, spins faster, and drills across into the student, then ricochets home
  attack:[...komaRun(9,(i,u)=>({dx:Math.round(u*6),spin:i*1.7,tilt:Math.round(14*u),eyes:'angry',mouth:'grit',sq:u*2})),...komaRun(4,(i,u)=>({dx:Math.round(6-u*96),spin:16+i*2.4,tilt:-18,eyes:'angry',mouth:'grit',y:1})),
    ...komaRun(10,(i,u)=>({dx:Math.round(-90+u*86),y:Math.round(Math.sin(u*Math.PI)*16),spin:26+i*1.4,tilt:Math.round(24-u*30),eyes:'dizzy',mouth:'o'})),[{dx:-4,sq:3,spin:40,eyes:'shut'},2],[{spin:41,eyes:'happy'},3]],
  hurt:[[{dx:6,tilt:24,spin:1,eyes:'hurt',mouth:'open'},2],[{dx:9,tilt:-18,spin:2,eyes:'hurt',mouth:'open'},2],[{dx:6,tilt:12,spin:3,eyes:'dizzy',mouth:'wobble'},2],[{dx:3,tilt:-6,spin:4,eyes:'dizzy'},2],[{dx:1,tilt:2,spin:5},2]],
  // runs down: it wobbles wider and wider, falls on its side, and rolls away
  escape:[[{dx:6,tilt:24,eyes:'hurt',mouth:'open'},2],[{dx:9,tilt:-18,eyes:'hurt',mouth:'open'},2],...komaRun(12,(i,u)=>({dx:9,spin:i*.5,tilt:Math.round(Math.sin(i*.8)*(10+u*24)),eyes:'dizzy',mouth:'wobble'})),[{dx:9,tilt:45,eyes:'dizzy',mouth:'o'},1],[{dx:9,tilt:75,eyes:'dizzy',mouth:'o',sq:1},2],[{dx:22,roll:90,eyes:'dizzy',mouth:'o'},2],[{dx:22,roll:84,eyes:'dizzy',mouth:'wobble'},6],
    ...komaRun(16,(i,u)=>({dx:Math.round(22+u*u*118),roll:90+i*i*3,eyes:'dizzy',mouth:'o'})),[{dx:160},4]],
},fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,KC=KOMA_C;
  const swirl=(X,Y,r,a)=>{for(let q=0;q<14;q++){const b=a+q*.5,d=q/14*r;p(X+Math.cos(b)*d,Y+Math.sin(b)*d*.7,q>9?'#ffffff':'#ffe27a')}};
  const speed=(X,Y,n)=>{for(let i=0;i<n;i++){const yy=Y-4-i*6;for(let d=0;d<7+fxRand(i,k)*6;d++)p(X+d+((k*3+i*5)%4),yy,d<3?'#ffffff':'#eaf4ff')}};
  if(mv==='arrive'){if(k<16)for(let i=0;i<3;i++)puff(p,(k+i*3)%9,x+90*(1-k/15)+8+i*5,G,3,FX_C.snow,i+k);if(k<16)speed(x+90*(1-k/15)+20,G-6,3);if(k>16&&k<24)for(let i=0;i<5;i++)p(x-14+fxRand(i,k)*28,G+1,'#ffffff');puff(p,k-24,x,G,8)}
  if(mv==='idle'){if(k%6<3)for(let s of[-1,1])for(let d=0;d<3;d++)p(x+s*(17+d+k%3),G-20+d*2,'#ffffff');if(k%10===0)bits(p,1,x,G,4,FX_C.snow,{sp:1.6,up:.6,seed:k,life:4})}
  if(mv==='attack'){if(k<9)for(let i=0;i<4;i++){const a=k*.9+i*1.57;p(x+Math.cos(a)*22,G-16+Math.sin(a)*6,'#ffe27a')}
    if(k>=9&&k<13){const X=x+6-(k-9)/3*96;speed(X+18,G-4,4);for(let i=0;i<4;i++)puff(p,k-9-i*.5,X+20+i*8,G,4,FX_C.snow,i)}
    star(p,k-13,H+40,G-20,13,FX_C.gold);bits(p,k-13,H+40,G-16,22,FX_C.gold,{sp:3.6,seed:6});ring(p,k-13,H+40,G+2,6,30,FX_C.snow,.24,8);if(k>=13&&k<23)swirl(x-90+(k-13)*8,G-40-(k-13),5,k*.7)}
  if(mv==='hurt'){bits(p,k,x-8,G-20,10,FX_C.gold,{sp:2.4,seed:2});if(k>3&&k<10)swirl(x+2,G-40,5,k*.8)}
  if(mv==='escape'){bits(p,k,x-8,G-20,12,FX_C.gold,{sp:2.6,seed:2});if(k>4&&k<24)swirl(x+10,G-40,6,k*.6);if(k>=24&&k<32)swirl(x+16,G-24,6,k*.6);puff(p,k-16,x+18,G,9);
    for(let i=0;i<7;i++)puff(p,k-24-i*2,x+18+(i*i)*2.4,G,5,FX_C.snow,i)}}};
{const m=MONSTERS.koma,h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
if(typeof module!=='undefined')module.exports={komaDraw,KOMA_C};
