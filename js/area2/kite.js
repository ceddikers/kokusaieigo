'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Runaway kite: a New Year kite with a big painted face, two long tails and a string it has snapped. It has never been so free
const KITE_C={
  paper:['#c9a77e','#ecd3a8','#fbecc9','#fffaf0'],red:['#8a1f2c','#c8323c','#ee5a55','#ff9a86'],ink:['#1a1222','#2e2240','#4a3a62','#6e5a8e'],
  gold:['#a8701c','#e0a02e','#ffd25e','#fff0b0'],bamboo:['#5a4a1e','#8f7a36','#c4ad5a','#e8d68a'],tail:['#2f4f9a','#4a78c8','#7aa8ee','#bcd6ff'],
};
// the face is painted in bold brush strokes: brows and eyes are put together from these, 22 pixels wide
const KITE_BROW={cross:['KK..................KK','KKKKK............KKKKK','.KKKKKK........KKKKKK.','....KKKK......KKKK....'],up:['....KKKK......KKKK....','..KK....KK..KK....KK..','......................','......................'],
  sad:['......................','....KKKKK....KKKKK....','..KK..............KK..','......................']};
const KITE_EYE={glare:['.KKKKKK.','KwwwwwwK','KwKKwwwK','KwKKwwwK','.KKKKKK.'],wide:['.KKKKKK.','KwwwwwwK','KwwKKwwK','KwwKKwwK','.KKKKKK.'],shut:['........','........','KK....KK','.KKKKKK.','........'],
  grin:['........','.KKKKKK.','KK....KK','........','........'],hurt:['K......K','.KK..KK.','...KK...','.KK..KK.','K......K']};
const KITE_EYES={glare:['cross','glare'],wide:['up','wide'],shut:['cross','shut'],grin:['cross','grin'],hurt:['sad','hurt']};
const KITE_MOUTH={grin:['K..........K','.KKKKKKKKKK.','.KwwwwwwwwK.','..KKKKKKKK..'],roar:['.KKKKKKKKKK.','KmmmmmmmmmmK','KmmmttttmmmK','KmmmttttmmmK','.KKKKKKKKKK.'],o:['....KKKK....','...KmmmmK...','...KmmmmK...','....KKKK....']};
function kiteDraw(p){
  const{x=0,y=0,tilt=0,ph=0,eyes='glare',mouth='grin',crumple=0,bow=0,string=1,tails=1,flutter=0}=p,C=KITE_C,S=pxSheet(),T=pxSheet(),X=MON_X+x,cx=X,cy=MON_G-40-y,W=14*(1-crumple*.35),H=18*(1-crumple*.15);
  // the paper: a tall panel, bowed by the wind, with a red border
  const o=[];for(let j=-H;j<=H;j++){const v=j/H,bend=bow*(1-v*v)*3;for(let i=-W;i<=W;i++){const u=i/W,crease=crumple?Math.abs(Math.sin(i*.9+j*.5))<.18*crumple:0,edge=Math.abs(u)>.86||Math.abs(v)>.89,
    l=-u*.4-v*.3+(crumple?Math.sin(i*.7+j*.4)*crumple*.8:0),t=crease?0:l>.4?3:l>-.15?2:l>-.6?1:0;o.push([cx+i+bend,cy+j+Math.round(flutter*Math.sin(i*.6+ph)*(1-Math.abs(v))),edge?C.red[Math.max(1,t)]:C.paper[t]])}}
  T.part(o,0);
  // gold corner marks, as on a painted kite
  for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])T.part([[cx+a*(W-3),cy+b*(H-3),C.gold[2]],[cx+a*(W-4),cy+b*(H-3),C.gold[1]],[cx+a*(W-3),cy+b*(H-4),C.gold[1]]]);
  // a red band with gold dots at the top, and two blue waves painted along the bottom
  {const band=[];for(let i=-W+2;i<=W-2;i++)for(let j=0;j<3;j++)band.push([cx+i,cy-H+2+j,(Math.round(i)+40)%5===0&&j===1?C.gold[2]:C.red[j===0?2:1]]);T.part(band,0)}
  {const wv=[];for(let i=-W+2;i<=W-2;i++)for(const[d,c]of[[0,C.tail[2]],[3,C.tail[1]]]){const Y2=Math.round(cy+H-7+d+Math.sin(i*.8+d)*1.3);wv.push([cx+i,Y2,c],[cx+i,Y2+1,crumple?c:C.tail[0]])}T.part(wv,0)}
  // the face
  if(crumple<.85){const k={K:C.ink[0],w:'#ffffff',r:C.red[2],m:C.red[0],t:C.red[1]},[bk,ek]=KITE_EYES[eyes],e=KITE_EYE[ek],fx=Math.round(cx-11),fy=Math.round(cy-13);
    T.map(KITE_BROW[bk],k,fx,fy);T.map(e.map(r=>'.'+r+'....'+r+'.'),k,fx,fy+5);
    T.map(['.rrr................rrr.'.slice(1,23),'rrrr................rrrr'.slice(1,23),'.rr..................rr.'.slice(1,23)],k,fx,fy+10);
    T.map(KITE_MOUTH[mouth]||KITE_MOUTH.grin,k,fx+5,fy+12)}
  // two long tails from the lower corners, rippling out behind it (to the right)
  if(tails)for(const[s,off]of[[-1,0],[1,1.8]]){const bx=cx+s*(W-3),by=cy+H,r=[];for(let i=0;i<28;i++){const u=i/28,X2=bx+i*.9+u*u*10,Y2=by+1+i*.62+Math.sin(ph*1.3+i*.3+off)*(1+u*4);
    const c=s<0?C.tail:C.red,w=u>.85?1:2;for(let d=0;d<=w;d++)r.push([X2,Y2+d,c[d===0?3:d===1?2:1]])}T.part(r,1)}
  // bamboo cross behind the paper shows a little at the ends
  T.limb([cx-W-1,cy-H-1],[cx-W+2,cy-H+2],2,2,C.bamboo).limb([cx+W+1,cy-H-1],[cx+W-2,cy-H+2],2,2,C.bamboo);
  S.lay(T,tilt,cx,cy,0);
  // the broken string trails away to the right and down
  if(string){const r=[];for(let i=0;i<50;i++){const u=i/50;r.push([cx+3+i*1.05,cy+4+u*u*(MON_G-cy-6)+Math.sin(ph+u*6)*1.4*u,i%3?'#f4ecdc':'#b9a88c'])}S.part(r,0)}
  return S.done();
}
const kiteRun=(n,f)=>Array.from({length:n},(_,i)=>[f(i,i/(n-1||1)),1]);
MONSTERS.kite={draw:kiteDraw,land:14,gone:34,moves:{
  // blown in from the right on the wind, tumbling, then it catches itself
  arrive:[...kiteRun(18,(i,u)=>({dx:Math.round(96*(1-u)),rise:8+Math.round(Math.sin(u*9)*10*(1-u))+14*(1-u),tilt:Math.round(Math.sin(i*.7)*30*(1-u)),ph:i*.8,flutter:1-u,bow:2,eyes:'wide',mouth:'o'})),
    ...kiteRun(8,(i,u)=>({rise:8+Math.round(Math.sin(u*3.14)*3),tilt:Math.round(-8*(1-u)),ph:14+i*.6,bow:1.5*(1-u),eyes:u<.5?'shut':'grin'})),[{rise:8,ph:20,eyes:'glare',mouth:'roar'},6],[{rise:8,ph:21},3]],
  idle:kiteRun(40,(i,u)=>({rise:8+Math.round(Math.sin(u*Math.PI*2)*3),tilt:Math.round(Math.sin(u*Math.PI*2+1)*5),ph:i*.47,bow:Math.sin(u*Math.PI*4)*.8,flutter:.4,eyes:i>24&&i<27?'shut':'glare'})),
  // climbs and leans back, then swoops down at the student like a hawk and swings back up
  attack:[...kiteRun(8,(i,u)=>({dx:Math.round(u*10),rise:8+Math.round(u*22),tilt:Math.round(u*28),ph:i*.9,bow:-1,eyes:'glare',mouth:'grin'})),[{dx:10,rise:30,tilt:30,ph:8,eyes:'glare',mouth:'roar'},3],
    ...kiteRun(5,(i,u)=>({dx:Math.round(10-u*104),rise:Math.round(30-u*32),tilt:Math.round(30-u*80),ph:9+i*1.5,bow:2.5,flutter:1,eyes:'glare',mouth:'roar'})),
    ...kiteRun(10,(i,u)=>({dx:Math.round(-94+u*94),rise:Math.round(-2+Math.sin(u*3.14)*34+u*10),tilt:Math.round(-50+u*50),ph:18+i,bow:1,eyes:'grin',mouth:'grin'})),[{rise:8,ph:28,eyes:'grin'},4]],
  hurt:[[{rise:8,dx:6,crumple:.7,tilt:24,eyes:'hurt',mouth:'o',ph:1},2],[{rise:8,dx:9,crumple:.5,tilt:-14,eyes:'hurt',mouth:'o',ph:2,flutter:1},3],[{rise:8,dx:5,crumple:.2,tilt:8,eyes:'wide',ph:3},3],[{rise:8,dx:1,tilt:2,ph:4},2]],
  // a gust catches it: it spins, loops right over, and sails off the top of the sky
  escape:[[{rise:8,dx:6,crumple:.7,tilt:24,eyes:'hurt',mouth:'o',ph:1},2],[{rise:8,dx:9,crumple:.5,tilt:-14,eyes:'hurt',mouth:'o',ph:2,flutter:1},3],[{rise:8,dx:9,crumple:.2,eyes:'wide',mouth:'o',ph:3},6],
    ...kiteRun(14,(i,u)=>{const a=u*Math.PI*2;return{dx:Math.round(9-Math.sin(a)*18+u*10),rise:Math.round(8+(1-Math.cos(a))*10),tilt:Math.round(-u*360),ph:4+i,eyes:'wide',mouth:'o',flutter:1,bow:2}}),
    ...kiteRun(10,(i,u)=>({dx:Math.round(20+u*70),rise:8+Math.round(u*u*90),tilt:Math.round(20+u*20),ph:18+i,eyes:'shut',mouth:'grin',bow:2,flutter:1})),[{dx:100,rise:140},4]],
},fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T;
  const wind=(n,seed,y0,len=14)=>{for(let i=0;i<n;i++){const X=((k*6+fxRand(i,seed)*200)%230)-15,Y=y0+fxRand(i,seed+1)*40;for(let d=0;d<len;d++)if(d%5<4)p(200-X+d,Y+Math.sin((X+d)*.1)*1.5,d<3?'#ffffff':'#f4e6ee')}};
  if(mv==='arrive'){if(k<18)wind(5,1,G-70);for(let i=0;i<4;i++)glint(p,k-24-i*2,x-14+i*9,G-62+fxRand(i,4)*16,3)}
  if(mv==='idle'&&k%40<14)wind(2,k>>3,G-64,10);
  if(mv==='attack'){if(k>=11&&k<16){for(let i=0;i<6;i++){const X=x+10-(k-11)/4*104+8+i*5,Y=G-58+(k-11)/4*32-i*2;p(X,Y,'#ffffff');p(X+1,Y,'#eaf4ff')}}
    star(p,k-14,H+42,G-26,12,FX_C.red);bits(p,k-14,H+42,G-26,16,['#a8701c','#e0a02e','#ffd25e','#fff0b0'],{sp:3.2,seed:5});ring(p,k-14,H+40,G-26,5,22,FX_C.snow,.9,7)}
  if(mv==='hurt')bits(p,k,x-6,G-50,12,['#c9a77e','#ecd3a8','#fbecc9','#fffaf0'],{sp:2.4,seed:2});
  if(mv==='escape'){bits(p,k,x-6,G-50,14,['#c9a77e','#ecd3a8','#fbecc9','#fffaf0'],{sp:2.6,seed:2});if(k>8)wind(7,3,G-80,18)}}};
{const m=MONSTERS.kite,h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
if(typeof module!=='undefined')module.exports={kiteDraw,KITE_C};
