'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Grumpy puffin: round, black and white, with a great striped beak and a row of little fish it will not share.
// The grey marks over its eyes make it look cross even when it is not. It usually is.
const PUFFIN_C={
  black:['#10121e','#1e2236','#343a58','#5a6288'],white:['#9aa6c6','#d4dcee','#f4f7fd','#ffffff'],beak:['#a82e14','#e0521c','#ff8a3a','#ffc27a'],
  gold:['#a8701c','#e0a02e','#ffd25e','#fff0b0'],slate:['#3e4a66','#6a7898','#a4b2cc','#d8e0ee'],foot:['#a8431c','#e86a24','#ff9a3c','#ffc877'],
  fish:['#4a5a80','#8aa0c8','#c8d8f0','#ffffff'],
};
const PUFFIN_EYES={grump:['kkkk.','.rwk.','.rkk.'],wide:['.kkk.','krwwk','krwkk','.kkk.'],shut:['.....','kkkkk','.....'],hurt:['k...k','.k.k.','..k..','.k.k.'],angry:['kkkkk','..rwk','..rkk']};
// a little fish hanging by its head, tail wiggling
function puffinFish(T,x,y,a,w=0){const u=Math.cos(a),v=Math.sin(a),o=[];for(let i=0;i<9;i++){const h=i<2?1:i<6?1.6:i<7?.6:1.8,sx=x+u*i+Math.sin(w+i*.6)*(i/9)*1.6,sy=y+v*i;for(let d=-h;d<=h;d+=.5)o.push([sx-v*d,sy+u*d,i>=7?PUFFIN_C.fish[1]:d<-.4?PUFFIN_C.fish[3]:d<.6?PUFFIN_C.fish[2]:PUFFIN_C.fish[1]])}
  o.push([x+u,y+v-.5,'#141828']);return T.part(o,1)}
function puffinDraw(p){
  const{x=0,y=0,tilt=0,sq=0,eyes='grump',beak=0,fish=3,wing=null,feet=[0,0],ruffle=0,lean=0,crouch=0,wig=0,flip=0}=p;
  const S=pxSheet(),B=pxSheet(),X=MON_X+x+2,C=PUFFIN_C,cy=MON_G-17-y+sq+crouch,bx=X+lean*.4,K={k:'#141828',w:'#ffffff',r:'#e8343a'};
  // feet: two orange paddles
  for(const[d,l]of[[-5,feet[0]],[5,feet[1]]]){const fx=X+d,fy=MON_G-1-Math.max(0,l)-y;B.limb([fx,cy+10],[fx,fy-1],3,3,C.foot,1).blob([[fx-3,fy,4.6,1.8,C.foot]],1)}
  // the round body: black back, white front
  B.blob([[bx+3,cy,14-sq*.3,14+sq*.4-crouch*.4,C.black],[bx+1,cy-12,10.5,9.5,C.black,4]],1);
  B.blob([[bx-3,cy+3,9.6,10,C.white,6]],0);
  // the far wing behind, or the near wing folded on the side, or flapping
  if(wing!=null){const sh=[bx+6,cy-6],a=wing*Math.PI/180,e=[sh[0]+Math.cos(a)*11,sh[1]+Math.sin(a)*11],t=[sh[0]+Math.cos(a-.35)*23,sh[1]+Math.sin(a-.35)*23];B.limb(sh,e,9,7,C.black,1).limb(e,t,7,2.5,C.black,1)}
  else B.blob([[bx+9,cy+1,6.5,10,C.black,8]],1,(a,b,t)=>Math.round(b-cy)%4===0&&t>0?C.black[t-1]:null);
  // ruffled feathers stick out when it is cross or hit
  if(ruffle)for(let i=0;i<7;i++){const a=(-150+i*40)*Math.PI/180,r=13+ruffle*2;B.shard(bx+3+Math.cos(a)*r,cy-4+Math.sin(a)*r,4+ruffle*2,3,a*180/Math.PI,i%2?C.black:C.white,1)}
  // the face: a white cheek patch on the black head, the eye with its cross grey mark, the beak
  const hx=Math.round(bx-4),hy=Math.round(cy-13);
  B.blob([[hx-1,hy+1,7.5,6,C.white,8]],1);
  B.map(PUFFIN_EYES[eyes]||PUFFIN_EYES.grump,K,hx-4,hy-1);
  if(eyes!=='shut'&&eyes!=='hurt')B.part([[hx-6,hy-3,C.slate[2]],[hx-5,hy-3,C.slate[2]],[hx-4,hy-3,C.slate[1]],[hx-3,hy-2,C.slate[1]],[hx-2,hy-2,C.slate[0]],[hx,hy-1,C.slate[0]],[hx-1,hy-2,C.slate[0]]]);
  // the beak: tall, striped grey at the root, gold, then orange-red at the tip. Opens from the middle
  const BK=pxSheet(),bx0=hx-7,by0=hy+2,len=13,ht=7.5;
  for(const half of[-1,1]){const o=[],op=half<0?-beak*1.6:beak*1.6;for(let i=0;i<=len;i++){const h=ht*(1-i/len*.72);for(let j=0;j<=h;j++){const yy=by0+op+(half<0?-j:j)*(half<0?1:.75)-(half<0?0:-.5),u=i/len,c=u<.18?C.slate[half<0?2:1]:u<.3?C.gold[2]:u<.42?C.beak[2]:u<.5?C.gold[3]:C.beak[half<0&&j>h*.5?3:half<0?2:1];o.push([bx0-i,yy,j>=h-1&&u>.5&&half<0?C.beak[2]:c])}}BK.part(o,1)}
  // the fish, held crosswise in the beak
  if(fish>0)for(let i=0;i<fish;i++){const fx=bx0-2-i*4,fy=by0+beak*1.6;puffinFish(BK,fx,fy,Math.PI/2+(i%2?.5:-.5)+Math.sin(wig*.9+i)*.12,wig+i)}
  B.lay(BK,0,0,0,1);
  if(beak>0)B.part([[bx0-1,by0,'#5a1414'],[bx0-2,by0,'#5a1414']]);
  S.lay(B,tilt,X,MON_G-2-y);
  return S.done();
}
{
  const wad=(from,to,n,o={})=>Array.from({length:n},(_,i)=>[{dx:Math.round(from+(to-from)*i/(n-1)),feet:i%2?[3,0]:[0,3],tilt:i%2?-6:6,y:i%2?1:0,wig:i,...o},1]);
  const flap=i=>i%2?-70:30;
  const M={draw:puffinDraw,land:14,gone:26,moves:{
    // flaps in from up high, lands with a skid, has a cross look round
    arrive:[...[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>[{dx:60-i*4,rise:Math.round(30*(1-i/11)**1.3)+(i%2?3:0),wing:flap(i),tilt:-8,eyes:'wide',feet:[4,4]},1]),[{dx:12,sq:3,tilt:10,wing:20,feet:[0,0],eyes:'angry'},2],[{dx:6,tilt:14,lean:-3,eyes:'angry',ruffle:1},3],[{dx:2,tilt:6,eyes:'grump'},3],[{sq:1},2],[{},3],[{beak:1,wig:2},2],[{wig:3},4]],
    // shuffles its feet, clacks its beak, the fish wiggle
    idle:[[{feet:[2,0],wig:0},3],[{feet:[0,0],wig:1},3],[{feet:[0,2],wig:2},3],[{wig:3},5],[{beak:.6,wig:4},2],[{wig:5},2],[{beak:.6,wig:6},2],[{wig:7},6],[{eyes:'shut',wig:8},2],[{wig:9},6],[{tilt:-4,wig:10},4],[{tilt:0,wig:11},4]],
    // a scowl, a run with its head down, and a jab with that great beak
    attack:[[{eyes:'angry',ruffle:1,crouch:2},4],[{eyes:'angry',ruffle:1,crouch:3,tilt:6},3],...wad(-4,-30,6,{eyes:'angry',tilt:-12,lean:-4}),[{dx:-38,tilt:-24,lean:-6,eyes:'angry',beak:2,fish:0},2],[{dx:-40,tilt:-28,lean:-6,eyes:'angry',beak:2,fish:0},4],[{dx:-34,tilt:-8,eyes:'grump',beak:0,fish:0},3],...wad(-30,-2,5,{eyes:'grump',fish:0}),[{beak:1,fish:0},2],[{fish:3},3]],
    // ruffled, and the fish fall out
    hurt:[[{dx:6,tilt:14,eyes:'hurt',ruffle:2,beak:2,fish:0,wing:-50},2],[{dx:9,tilt:10,eyes:'hurt',ruffle:1.5,beak:1,fish:0,wing:10},4],[{dx:5,tilt:-3,eyes:'wide',ruffle:.6,fish:0},3],[{dx:1,fish:3},2]],
    // it scoops its fish back up, runs, and takes off very badly
    escape:[[{dx:6,tilt:14,eyes:'hurt',ruffle:2,beak:2,fish:0,wing:-50},3],[{dx:9,tilt:4,eyes:'wide',fish:0,beak:1},4],[{dx:4,tilt:-30,lean:-6,eyes:'grump',fish:0,beak:1},3],[{dx:4,tilt:-30,lean:-6,eyes:'grump',fish:3},2],[{dx:6,eyes:'wide',fish:3},2],
      ...wad(8,22,5,{flip:1,eyes:'wide',fish:3,wing:-20}),...[0,1,2,3,4,5,6,7,8,9].map(i=>[{flip:1,dx:24+i*5+i*i*.4,rise:Math.round(i*i*.7+(i%2?4:0)),wing:flap(i),tilt:i<3?(i%2?-14:12):-8,eyes:'wide',fish:3,feet:[4,4]},1]),[{dx:160,rise:120},6]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C}=T,FEA=['#10121e','#343a58','#d4dcee','#ffffff'],FISH=PUFFIN_C.fish;
    const fish=(X,Y,a)=>{const s=pxSheet(24,24);puffinFish(s,12,12,a,k);s.done().forEach((r,j)=>r.forEach((c,i)=>p(X-12+i,Y-12+j,c)))};
    if(mv==='arrive'){for(let i=0;i<12;i+=3)bits(p,k-i,x+60-i*4,G-30+i*3,3,FEA,{sp:1.6,seed:i,life:8});const s=k-12;puff(p,s,x+12,G,8,FX_C.snow,1);for(let i=0;i<4;i++)puff(p,s-i,x+14-i*5,G,4,FX_C.snow,i+2);bits(p,s,x+8,G-2,10,FX_C.snow,{sp:2.4,up:1.6,seed:4,life:9})}
    if(mv==='idle'&&k%46>40)glint(p,k%46-41,x-20,G-34,2);
    if(mv==='attack'){for(let i=0;i<6;i++)puff(p,k-7-i,x-4-i*5,G,3,FX_C.snow,i);
      // the fish go flying out of its beak when it jabs
      for(let i=0;i<3;i++){const u=k-12-i*.5;if(u>=0&&u<2)fish(x-60+(H+46-x+60)*u/2-i*5,G-28-Math.sin(u/2*Math.PI)*6,u*1.2+i);else if(u>=2&&u<12)fish(H+46+(u-2)*2+i*5,Math.min(G-2,G-28+(u-2)**2*.6),2+u*.5+i)}
      star(p,k-14,H+42,G-30,12,['#a82e14','#ff8a3a','#ffd25e','#ffffff']);bits(p,k-14,H+42,G-30,14,FEA,{sp:3,seed:5});ring(p,k-14,H+42,G+2,6,30,FX_C.snow,.24,8)}
    if(mv==='hurt'||mv==='stun'){bits(p,k,x-6,G-24,14,FEA,{sp:2.6,seed:2});for(let i=0;i<3;i++){const u=k-i;if(u>=0&&u<10)fish(x-24+i*7,Math.min(G-2,G-26+u*u*.4),1.6+u*.3)}}
    if(mv==='escape'){bits(p,k,x-6,G-24,14,FEA,{sp:2.6,seed:2});for(let i=0;i<5;i++)puff(p,k-14-i*2,x+10+i*4,G,4,FX_C.snow,i);for(let i=0;i<5;i++)bits(p,k-21-i*2,x+30+i*8,G-10-i*i*2,4,FEA,{sp:1.6,seed:i+9,life:9})}}};
  for(const m of[M]){const h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
  MONSTERS.puffin=M;
}
if(typeof module!=='undefined')module.exports={puffinDraw,PUFFIN_C};
