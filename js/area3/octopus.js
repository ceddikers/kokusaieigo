'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Giant octopus (stage 120): a big red octopus in a headband who lives under the drift ice. It comes up through a hole
// in the ice, and its arms come up through two more holes beside it. Grumpy, but only because it was having a bath.
const OCTO_C={red:['#7a1f2b','#c33a3c','#ec6a55','#ffa98a'],pale:['#a98c9a','#dcc4cc','#f6e6ea','#ffffff'],band:['#9fb2cc','#dfe8f4','#ffffff','#ffffff'],
  water:['#0f3560','#17528c','#2a74b8'],ice:['#8fbde6','#cfe6f8','#ffffff'],ink:['#1a1830','#2c2a4c','#46447a','#6e6ca8'],sucker:['#d88f86','#ffd2c2']};
const OCTO_EYES={on:['.kkkkk.','kwwwwwk','kkkkwwk','kkwkwwk','kkkkwwk','kwwwwwk','.kkkkk.'],glare:['kkkkkkk','.kwwwwk','.kkkwwk','.kwkwwk','..kkkk.'],
  shut:['.......','.......','.......','kk...kk','.kkkkk.'],wide:['.kkkkk.','kwwwwwk','kwwkwwk','kwkkkwk','kwwkwwk','kwwwwwk','.kkkkk.'],
  hurt:['k.....k','.k...k.','..k.k..','...k...','..k.k..','.k...k.','k.....k'],shy:['.......','.......','.kkkkk.','k.....k'],grin:['.......','.......','kkkkkkk','.kkkkk.']};
const OCTO_HX=BX+4,OCTO_SIDE=[BX-30,BX+40]; // the main hole, and the two side holes for the arms
// one arm: from (x,y) on the ice, up, then curling at the tip. len in pixels; curl bends the tip (+ to the right); sway leans it.
function octoArm(T,x,y,len,curl,sway,R,w0=5.2,sep=1){
  if(len<1)return T;const o=[],pts=[];let a=-90+sway*22,X=x,Y=y;
  for(let i=0;i<=len;i+=.5){const t=i/len;pts.push([X,Y,w0*(1-.72*t)+.6]);a+=curl*t*t*1.9;X+=Math.cos(rad(a))*.5;Y+=Math.sin(rad(a))*.5}
  for(const[px,py,r]of pts)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j)/r;if(d>1)continue;const l=(-i*.6-j*.8)/r;o.push([px+i,py+j,R[l>.35?3:l>-.15?2:l>-.6?1:0]])}
  T.part(o,sep);
  // suckers on the inside of the curl
  const s=[];pts.forEach(([px,py,r],n)=>{if(n%7!==3||n<6)return;const q=pts[Math.min(pts.length-1,n+1)],dx=q[0]-px,dy=q[1]-py,l=Math.hypot(dx,dy)||1,side=curl>=0?1:-1,ox=-dy/l*side*(r-.8),oy=dx/l*side*(r-.8);
    s.push([px+ox,py+oy,OCTO_C.sucker[1]]);if(r>2.6)s.push([px+ox+dx/l,py+oy+dy/l,OCTO_C.sucker[0]])});
  return T.part(s,0);
}
function octoHole(T,x,rx,open,part){ // part: 'back' = water and far rim, 'front' = the near rim drawn over whatever comes out
  if(open<=0)return T;rx*=open;const ry=Math.max(1.5,rx*.24),o=[];
  for(let j=-ry-2;j<=ry+2;j++)for(let i=-rx-2;i<=rx+2;i++){const d=Math.hypot(i/rx,j/ry),rim=Math.hypot(i/(rx+2),j/(ry+2));
    if(part==='back'){if(d<=1)o.push([x+i,BG_+j,j<-ry*.3?OCTO_C.water[0]:j<ry*.3?OCTO_C.water[1]:OCTO_C.water[2]]);else if(rim<=1&&j<0)o.push([x+i,BG_+j,OCTO_C.ice[2]])}
    else if(d>1&&rim<=1&&j>=0)o.push([x+i,BG_+j,j>ry*.6?OCTO_C.ice[0]:OCTO_C.ice[1]])}
  return T.part(o,0);
}
function octopus(p){
  const{rise=1,puff=0,lean=0,pale=0,eyes='on',mouth='o',tl=[30,1,0],tr=[32,-1,0],holes=1,tip=0,tipSway=0,front=1,bob=0,blush=0,tails=0}=p;
  const C=OCTO_C,R=pale>.5?C.pale:C.red,S=bossSheet(),B=bossSheet(),hx=OCTO_HX+lean,up=(1-rise)*66,G=BG_+up-bob;
  for(const[i,sx]of OCTO_SIDE.entries())octoHole(S,sx,7,holes,'back');octoHole(S,OCTO_HX,25,holes,'back');
  // the two arms from the side holes
  const A=bossSheet();octoArm(A,OCTO_SIDE[0],BG_,tl[0],tl[1],tl[2],R,5.4);octoArm(A,OCTO_SIDE[1],BG_,tr[0],tr[1],tr[2],R,5.4);
  // a lone arm poking out of the main hole while it arrives
  if(tip>0)octoArm(A,OCTO_HX-4,BG_,tip,1.4,tipSway,R,5);
  S.part(A.g.flatMap((r,b)=>r.flatMap((c,a)=>c&&b<=BG_?[[a,b,c]]:[])),1);
  if(rise>0){
    // arms draped over the rim of the main hole, then the great round head
    const rx=23+puff*5,ry=22+puff*4,hy=G-34,cx=hx+2;
    if(front>0){octoArm(B,cx-14,G-6,12*front,-2.6,-1.6,R,5.2);octoArm(B,cx+16,G-6,12*front,2.6,1.6,R,5.2)}
    // a tall mantle leaning back, over a rounder face
    B.blob([[cx+7,hy-12,rx,ry*1.05,R,0],[cx-3,hy+8,rx*.84,ry*.62,R,3]],1,(a,b,t)=>{
      const band=hy-15+(a-cx)*.16+Math.pow((a-cx-4)/rx,2)*3;if(Math.abs(b-band)<2.4)return OCTO_C.band[t>1?2:1];
      return (Math.round(a*3+b*5)%29===0&&t===2)?R[1]:null});
    // the knot and its tails at the back
    const kx=cx+rx+3,ky=hy-15+(rx+3)*.16+3;B.blob([[kx,ky,3.4,3,OCTO_C.band]],1);for(const[d,l]of[[-1,9],[1,7]])B.limb([kx+1,ky+1],[kx+l*.9,ky+d*3+5+tails*Math.sin(d)],2.6,1.6,OCTO_C.band,1);
    // face: two big eyes looking left, heavy brows, cheeks, and a tube of a mouth
    const ek={k:'#1a0e1a',w:'#ffffff'},ey=Math.round(hy-1),e1=Math.round(cx-21),e2=Math.round(cx-10),E=OCTO_EYES[eyes];B.map(E,ek,e1,ey+7-E.length).map(E,ek,e2,ey+7-E.length);
    const brow=eyes==='glare'||eyes==='grin'?[[-1,0],[3,2]]:eyes==='on'?[[0,1],[3,1]]:eyes==='wide'?[[0,-1],[3,-2]]:null;
    if(brow)for(const ex of[e1,e2]){const o=[];for(let i=0;i<8;i++){const t=i/7,y=ey-2+brow[0][1]+(brow[1][1]-brow[0][1])*t;o.push([ex-1+i,y,'#1a0e1a'],[ex-1+i,y-1,'#1a0e1a'])}B.part(o,0)}
    if(blush||puff>.4)for(const bx of[e1-1,e2+3])B.part([[bx,ey+9,'#ff6f87'],[bx+1,ey+9,'#ff6f87'],[bx+2,ey+9,'#ff9aa6']]);
    const mx=cx-25-puff*4,my=ey+12,mw=mouth==='blow'?6:mouth==='pout'?4:5;
    B.limb([cx-15,my],[mx,my+(mouth==='blow'?-1:1)],mw,mw+(mouth==='blow'?1.5:0),R,1);
    B.blob([[mx-1,my+(mouth==='blow'?-1:1),mouth==='pout'?1.2:2,mouth==='pout'?1.2:2.2,[OCTO_C.ink[0],OCTO_C.ink[0],OCTO_C.ink[1],OCTO_C.ink[1]]]],0);
    S.part(B.g.flatMap((r,b)=>r.flatMap((c,a)=>c&&b<=BG_?[[a,b,c]]:[])),1);
  }
  for(const sx of OCTO_SIDE)octoHole(S,sx,7,holes,'front');octoHole(S,OCTO_HX,25,holes,'front');
  return clipGround(S).done();
}

// ---- moves
const OCTO0={rise:1,puff:0,lean:0,pale:0,eyes:'on',mouth:'o',tl:[30,1,0],tr:[32,-1,0],holes:1,tip:0,tipSway:0,front:1,bob:0,blush:0,tails:0};
const octoSway=(k,n=1)=>({tl:[30,1+Math.sin(k*.21)*.5*n,Math.sin(k*.15)*.35*n],tr:[32,-1+Math.sin(k*.21+2)*.5*n,Math.sin(k*.15+2)*.35*n],bob:Math.sin(k*.3)*1.2*n,tails:Math.sin(k*.4)*3});
const OCTO_HIT={pale:1,eyes:'hurt',mouth:'pout',lean:7,tl:[20,2.6,.3],tr:[22,-2.6,-.3],front:.6,bob:-3};
MONSTERS.octopus=boss4(octopus,OCTO0,{
  // the ice cracks; one arm pokes out and waves; then it bursts up through the hole with its arms after it
  arrive:[[{rise:0,holes:0,tl:[0,0,0],tr:[0,0,0],front:0},12],[{rise:0,holes:1,tl:[0,0,0],tr:[0,0,0],front:0},4,3],[{rise:0,tip:24,tipSway:-.4,tl:[0,0,0],tr:[0,0,0],front:0},6,4],
    [(k,u)=>({rise:0,tip:24,tipSway:Math.sin(u*TAU_*2)*.7,tl:[0,0,0],tr:[0,0,0],front:0}),16],[{rise:0,tip:0,tl:[0,0,0],tr:[0,0,0],front:0},4,3,'in'],
    [{rise:1.22,eyes:'wide',mouth:'pout',tl:[22,1,0],tr:[24,-1,0],front:.5},4,3,'in'],[{rise:.9,eyes:'glare',puff:.3},4,3],[{rise:1,eyes:'glare',mouth:'blow',tl:[30,1,0],tr:[32,-1,0],front:1},10,4],[{},5,4]],
  idle:[[(k,u)=>({...octoSway(k),eyes:k===24||k===25||k===62?'shut':'on',puff:k>40&&k<52?Math.sin((k-40)/12*Math.PI)*.25:0,mouth:k>40&&k<52?'blow':'o'}),80]],
  // it puffs up, holds it... and blasts a cloud of ink at the student
  ink:[[k=>({puff:0,eyes:'shut',lean:5,...octoSway(k,.4)}),4,3],[(k,u)=>({puff:u*1.1,eyes:'shut',mouth:'pout',lean:6+wob(k,.6),tl:[30,1.8,.2],tr:[32,-1.8,-.2]}),12],
    [{puff:-.25,eyes:'glare',mouth:'blow',lean:-8,tl:[30,.4,-.3],tr:[32,-.4,-.4]},2,2,'in'],[k=>({puff:-.25,eyes:'glare',mouth:'blow',lean:-8+wob(k,.5)}),10],[{eyes:'grin',mouth:'o',puff:0},8,4],[{},6,4]],
  // its left arm goes down its hole... and comes up under the student
  grab:[[{eyes:'grin',lean:-3,tl:[30,1.6,-.6],rise:.92},5,4],[(k,u)=>({eyes:'grin',lean:-3,rise:.92,tl:[30*(1-u),1.6,-.6]}),8],[k=>({eyes:'glare',rise:.9,lean:-4+wob(k,.6),tl:[0,0,0]}),22],
    [{eyes:'grin',tl:[0,0,0]},8,3],[(k,u)=>({tl:[30*u,1,0]}),10],[{},4,4]],
  hurt:[[OCTO_HIT,6,1],[{pale:.6,eyes:'wide',lean:-2,tl:[28,1.4,.1],tr:[30,-1.4,-.1]},4,3],[{},4,3]],
  // embarrassed: a little puff of ink, down the hole it goes, and its last arm waves goodbye
  escape:[[OCTO_HIT,5,1],[{pale:.6,eyes:'shy',blush:1,mouth:'blow',puff:.5},8,3],[{eyes:'shy',blush:1,mouth:'pout',puff:-.2},4,2],
    [(k,u)=>({rise:1-u,eyes:'shy',blush:1,tl:[30,1,-.2],tr:[32*(1-u),-1,0],front:1-u}),10,0],[(k,u)=>({rise:0,tr:[0,0,0],front:0,tl:[30,1.6+Math.sin(k*.9)*1.1,Math.sin(k*.9)*.8]}),18],
    [(k,u)=>({rise:0,tr:[0,0,0],front:0,tl:[30*(1-u),1,0]}),6,0],[(k,u)=>({rise:0,tr:[0,0,0],front:0,tl:[0,0,0],holes:1-u}),10,0]]
},{hits:{ink:23,grab:46},shake:{arrive:46,grab:46},gone:62});

// ---- what the moves throw about
const OCTO_INK=OCTO_C.ink;
function octoBlob(p,X,Y,r,c=OCTO_INK){for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d<=r+.6)p(X+i,Y+j,d>r-.6?c[0]:i+j<-r*.6?c[3]:i+j<r*.2?c[2]:c[1])}}
// the arm that comes up under the student, drawn in front of them. h: how far up (0-1), wrap: coiled round them, bend: over and down
function octoGrabArm(p,k,x,h,wrap,bend,pale){
  const T=bossSheet(),R=pale?OCTO_C.pale:OCTO_C.red,len=10+h*46;octoArm(T,x,BG_+1,len,-bend*3.2+wrap*.8,-bend*1.4,R,5.6);
  if(wrap>0)for(let i=0;i<2;i++){const cy=BG_-14-i*11,o=[];for(let a=-1;a<=1;a+=.04){const X=x+2+a*12*wrap,Y=cy+Math.cos(a*1.57)*-3+a*2;for(let j=-2.6;j<=2.6;j++)o.push([X,Y+j,R[j<-1?3:j<1?2:1]])}T.part(o,1)}
  T.done().forEach((r,b)=>r.forEach((c,a)=>{if(c&&b<=BG_+1)p(a,b,c)}));
}
BOSS_FX.octopus=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=MON_AT_+6,mx=OCTO_HX-24,my=BG_-24,ice=['#8fbde6','#cfe6f8','#ffffff','#ffffff'],water=['#17528c','#2a74b8','#7fc0ef','#ffffff'];
  if(mv==='arrive'){if(k<12){for(let i=0;i<5;i++)if(k>i*2)for(let q=0;q<5+k;q++)p(OCTO_HX-12+i*6+Math.sin(q*.7+i)*2+(i%2?q:-q)*.6,BG_+1+(q%3)*.6,q<4?'#2f5a92':'#5d82bd');bits(p,k-6,OCTO_HX,BG_-2,6,ice,{sp:1.6,up:1,seed:k%3,life:6})}
    bits(p,k-12,OCTO_HX,BG_-2,22,ice,{sp:3.2,up:2.4,seed:2});for(const sx of OCTO_SIDE)bits(p,k-12,sx,BG_-2,8,ice,{sp:2.2,up:1.6,seed:sx});
    bits(p,k-42,OCTO_HX,BG_-10,34,water,{sp:4.2,up:3.4,seed:5,life:15});bits(p,k-42,OCTO_HX-6,BG_-20,18,ice,{sp:3.6,up:3,seed:7,life:14});puff(p,k-44,OCTO_HX-26,GY,10,BC.snow,2);puff(p,k-44,OCTO_HX+26,GY,10,BC.snow,3);ring(p,k-44,OCTO_HX,GY+2,20,64,BC.snow,.22,9)}
  if(mv==='idle'){const c=k%80;if(c>44&&c<74){const u=(c-44)/30,X=mx-6-u*6+Math.sin(u*9)*1.5,Y=my-4-u*30,r=1.5+u*3;if(u<.9)for(let a=0;a<28;a++){const q=a/28*TAU_;p(X+Math.cos(q)*r,Y+Math.sin(q)*r,a<6?'#ffffff':'#bfe3fa')}else bits(p,(u-.9)*40,X,Y,8,['#bfe3fa','#bfe3fa','#ffffff','#ffffff'],{sp:1.6,up:.6,seed:3,life:6})}}
  if(mv==='ink'){if(k>4&&k<16&&k%3===0)for(let i=0;i<3;i++)p(OCTO_HX+10+fxRand(i,k)*20,BG_-62-fxRand(i,k+1)*6,'#ffffff');
    // the blast: a fat stream that becomes a cloud over the student, then drips and fades
    const go=k-16;if(go>=0&&go<7){const u=go/6;for(let i=0;i<9;i++){const v=Math.max(0,u-i*.06),X=mx-8-v*(mx-8-HX-16),Y=my+2+Math.sin(v*3.1)*-6+i%2;octoBlob(p,X,Y,Math.max(1,5-i*.4))}}
    const s=k-23;if(s>=0&&s<26){const fade=s>14?(s-14)/12:0;for(let i=0;i<9;i++){if(fxRand(i,4)<fade)continue;const a=fxRand(i,1)*TAU_,R=Math.min(1,s/3)*(8+fxRand(i,2)*10);octoBlob(p,HX+18+Math.cos(a)*R,GY-28+Math.sin(a)*R*.7+Math.max(0,s-6)*.5*fxRand(i,3),Math.max(1,(4+fxRand(i,5)*4)*(1-fade*.5)))}
      for(let i=0;i<6;i++){const d=Math.max(0,s-4)*(.6+fxRand(i,7)*.6);if(d>0&&fxRand(i,8)>fade)for(let q=0;q<Math.min(10,d);q++)p(HX+8+i*4,GY-24+q+d*.4,OCTO_INK[q%2])}}
    star(p,k-23,HX+20,GY-28,13,['#46447a','#6e6ca8','#c8c6f0','#ffffff']);bits(p,k-23,HX+20,GY-28,18,OCTO_INK,{sp:3.8,seed:6});ring(p,k-23,HX+18,GY+2,8,40,['#46447a','#6e6ca8','#c8c6f0','#ffffff'],.22,8)}
  if(mv==='grab'){const gx=HX+4,u=k-13;bits(p,k-6,OCTO_SIDE[0],BG_-2,10,water,{sp:2.4,up:1.8,seed:1});
    // the ice under the student shakes and cracks
    if(u>=0&&u<22)for(let i=0;i<4;i++)for(let q=0;q<Math.min(14,u*1.5);q++)p(gx-6+i*4+(i%2?q:-q)*.7,BG_+1+(q+i)%3*.7,q<6?'#2f5a92':'#5d82bd');
    if(u>=0&&u<22&&u%4<2)bits(p,u%4,gx,BG_-1,4,ice,{sp:1.4,up:1.2,seed:u,life:4});
    const b=k-35;if(b>=0){bits(p,b,gx,BG_-4,26,ice,{sp:3.6,up:3.2,seed:9});bits(p,b,gx,BG_-8,16,water,{sp:3.2,up:3,seed:10,life:14});
      const h=b<3?b/3:b<20?1:Math.max(0,1-(b-20)/6),wrap=b>=3&&b<9?Math.min(1,(b-2)/3):0,bend=b>=9&&b<13?(b-9)/4:b>=13&&b<20?1:0;if(b<26)octoGrabArm(p,b,gx+2,h,wrap,bend,0);
      if(b>=3&&b<9)for(let i=0;i<3;i++)glint(p,b-3-i,gx-12+i*12,GY-44+i*4,3);
      star(p,b-11,gx-14,GY-6,15,BC.snow);puff(p,b-11,gx-18,GY,10);puff(p,b-11,gx+2,GY,8,BC.snow,4);ring(p,b-11,gx-10,GY+2,10,50,BC.snow,.22,9)}}
  if(mv==='hurt'||mv==='stun')bits(p,k,OCTO_HX-10,BG_-46,12,['#ec6a55','#ffa98a','#ffffff','#ffffff'],{sp:2.6,seed:2});
  if(mv==='escape'){const s=k-6;if(s>=0&&s<20)for(let i=0;i<5;i++){const fade=s>8?(s-8)/12:0;if(fxRand(i,2)<fade)continue;octoBlob(p,mx-6-s*.8+fxRand(i,1)*8-4,my-s*.6-fxRand(i,3)*6,Math.max(1,3-s*.08))}
    bits(p,k-17,OCTO_HX,BG_-6,24,water,{sp:3.4,up:2.8,seed:4,life:14});puff(p,k-27,OCTO_HX,GY,10);bits(p,k-51,OCTO_SIDE[0],BG_-4,12,water,{sp:2.6,up:2.2,seed:8})}
};
if(typeof module!=='undefined')module.exports={octopus,OCTO_C};
