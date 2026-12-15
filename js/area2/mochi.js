'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Wobbly mochi: two soft rice cakes stacked on a sheet of folded paper, a little orange on top.
// It is very proud of its stretch. The face is on the big bottom cake; the top cake just goes along with things.
const MOCHI_C={
  rice:['#b8a3c6','#e0d3ea','#f6f0fa','#ffffff'],orange:['#c4560f','#f08019','#ffa636','#ffd27a'],leaf:['#1d4a3a','#2f7a50','#54ab68','#9adf95'],
  paper:['#b9a9c4','#e8dff0','#fbf8fd','#ffffff'],trim:['#8a1c2c','#c8323c','#e8545a','#ff8a8a'],
};
const MOCHI_EYES={open:['kk.....kk','kw.....kw','kk.....kk'],shut:['.........','k.k...k.k','.k.....k.'],wide:['.kk...kk.','kwk...kwk','kkk...kkk','.k.....k.'],
  hurt:['k.k...k.k','.k.....k.','k.k...k.k'],sly:['.........','kkk...kkk','kk.....kk'],dizzy:['kkk...kkk','k.k...k.k','kk.....kk']};
const MOCHI_MOUTH={smile:['m...m','.mmm.'],o:['.mm.','m..m','.mm.'],flat:['mmmm'],grin:['mmmmm','.mrm.'],wail:['.mmm.','mrrrm','.mmm.']};
// a cake: a soft disc, flatter at the bottom
function mochiCake(S,cx,cy,rx,ry,sep){
  S.blob([[cx,cy,rx,ry,MOCHI_C.rice],[cx-rx*.25,cy-ry*.15,rx*.62,ry*.7,MOCHI_C.rice,1.5]],sep,(px,py,t)=>{
    if(py>cy+ry*.55&&t>1)return MOCHI_C.rice[1];return null});
  return S;
}
function mochiOrange(S,cx,cy,a=0){
  S.blob([[cx,cy,5.4,4.6,MOCHI_C.orange]],1,(px,py,t)=>((Math.round(px)*5+Math.round(py)*3)%7===0&&t===2)?MOCHI_C.orange[1]:null);
  const q=a*Math.PI/180,lx=cx+Math.sin(q)*4,ly=cy-Math.cos(q)*4;
  S.limb([lx,ly],[lx+Math.cos(q)*5-1,ly+Math.sin(q)*5-2],3,1.4,MOCHI_C.leaf,1).part([[lx,ly,MOCHI_C.leaf[0]],[lx,ly-1,MOCHI_C.leaf[0]]]);
  return S;
}
function mochiDraw(p){
  const{x=0,y=0,sq=0,tall=0,lean=0,eyes='open',mouth='smile',top=1,orange=1,reach=null,tp=null,op=null,tilt=0,ta=0,oa=0,paper=1,blush=1,flip=0}=p;
  const S=pxSheet(),X=MON_X+x,G=MON_G,K={k:'#2a1830',w:'#ffffff',m:'#7c2a40',r:'#e8546e'};
  const rx=20+sq*1.4-tall*.5,ry=Math.max(4,8.5-sq*.75+tall*.45),cy=G-3-ry-y,B=pxSheet();
  // the paper, folded so its red-edged corners stick out either side
  if(paper){const py=G-2-y,o=[];for(let j=-1;j<=1;j++)for(let i=-25;i<=25;i++){const e=Math.abs(i);if(e>25-(j+1)*1.5)continue;o.push([X+i,py+j,e>21?MOCHI_C.trim[j<0?2:1]:MOCHI_C.paper[j<0?3:j?1:2]])}
    for(const s of[-1,1])for(let q=0;q<4;q++)o.push([X+s*(26+q),py+1-q*.5,MOCHI_C.trim[q<2?1:2]]);B.part(o,0)}
  mochiCake(B,X,cy,rx,ry,1);
  // the face on the big cake
  const fx=Math.round(X-11+lean*.15),fy=Math.round(cy-2+sq*.2);B.map(MOCHI_EYES[eyes]||MOCHI_EYES.open,K,fx,fy-1);
  if(blush)B.part([[fx-3,fy+3,K.r],[fx-2,fy+3,K.r],[fx+9,fy+3,K.r],[fx+10,fy+3,K.r]]);
  const mm=MOCHI_MOUTH[mouth]||MOCHI_MOUTH.smile;B.map(mm,K,fx+4-Math.floor(mm[0].length/2)+1,fy+3+(eyes==='wide'?1:0));
  // the top cake: on top, or reaching out on a stretchy neck, or off on its own
  const tr=Math.max(5,14+sq*.9-tall*.3),tR=Math.max(4,7-sq*.5+tall*.35);let tx=X+lean,ty=cy-ry-tR+3;
  if(top&&!tp){
    if(reach){const[ax,ay]=reach,ex=tx+ax,ey=ty+ay,n=Math.hypot(ax,ay),w=Math.max(6,15-n*.11);
      B.limb([tx,ty+2],[ex,ey],w+3,w,[MOCHI_C.rice[1],MOCHI_C.rice[2],MOCHI_C.rice[3],MOCHI_C.rice[3]],0);tx=ex;ty=ey}
    const T=pxSheet();mochiCake(T,tx,ty,tr,tR,1);if(orange&&!op)mochiOrange(T,tx-1,ty-tR-3,oa);B.lay(T,ta,tx,ty,1);
  }
  S.lay(B,tilt,X,G-2);
  if(top&&tp){const T=pxSheet();mochiCake(T,X+tp[0],G-3-tR-tp[1],tr,tR,1);if(orange&&!op)mochiOrange(T,X+tp[0]-1,G-3-tR*2-3-tp[1],oa);S.lay(T,tp[2]||0,X+tp[0],G-3-tR-tp[1],1)}
  if(orange&&op){const T=pxSheet();mochiOrange(T,X+op[0],G-6-op[1],oa);S.lay(T,op[2]||0,X+op[0],G-6-op[1],1)}
  return S.done();
}
{
  const hop=(i,n)=>Math.round(Math.sin(i/n*Math.PI)*10);
  const M={draw:mochiDraw,land:16,gone:46,moves:{
    // three bounces in from the right, squashing each time it lands
    arrive:[...[0,1,2].flatMap(b=>[...[0,1,2,3,4].map(i=>[{dx:96-b*32-i*6.4,rise:Math.round(Math.sin((i+1)/6*Math.PI)*(16-b*4)),tall:2,sq:-1.5,lean:2,eyes:'wide',mouth:'o'},1]),[{dx:96-b*32-32,sq:4,lean:-1,eyes:'shut',mouth:'grin'},2]]),[{sq:-2,tall:3,lean:1},2],[{sq:1.5},2],[{sq:-.6},2],[{},3]],
    // jiggle, a blink, and the orange settles
    idle:[[{},6],[{sq:.8,lean:-.5},3],[{sq:-.6,lean:.5},3],[{sq:.4},3],[{},8],[{eyes:'shut'},2],[{},6],[{sq:1.2,tall:-.5,oa:-10},3],[{sq:-1,tall:1,oa:8,lean:1},3],[{sq:.4,oa:-4},3],[{},4]],
    // gathers itself, stretches tall, then the top cake flops all the way over onto the student
    attack:[[{sq:2.5,eyes:'sly',mouth:'flat'},4],[{sq:-2,tall:4,lean:2,eyes:'sly',mouth:'grin',reach:[3,-6]},4],[{sq:-2,tall:5,lean:3,eyes:'wide',mouth:'grin',reach:[6,-12],oa:12},3],[{dx:-8,sq:-1,tall:3,eyes:'wide',mouth:'o',reach:[-14,-12],oa:-10},2],[{dx:-28,sq:1,tall:1,eyes:'wide',mouth:'grin',reach:[-32,-4],oa:-25},2],[{dx:-50,sq:2.5,eyes:'shut',mouth:'grin',reach:[-40,10],oa:-30},5],[{dx:-42,sq:1.5,eyes:'shut',mouth:'grin',reach:[-30,0],oa:-15},2],[{dx:-26,sq:-1,tall:3,eyes:'open',reach:[-14,-10],oa:5},2],[{dx:-10,sq:-1.5,tall:4,reach:[-2,-6]},2],[{dx:-2,sq:1},2],[{sq:1.5},2],[{sq:-.8},2],[{},2]],
    // pressed flat, then boing
    hurt:[[{dx:5,sq:5,eyes:'hurt',mouth:'wail',lean:3,oa:20},2],[{dx:8,sq:4,eyes:'hurt',mouth:'wail',lean:2,oa:15},4],[{dx:4,sq:-2.5,tall:4,eyes:'wide',mouth:'o',oa:-12},3],[{dx:1,sq:1},2]],
    // the orange pops off, the top cake bounces away after it, and the bottom cake hurries after both
    escape:[[{dx:6,sq:5,eyes:'hurt',mouth:'wail',lean:3},3],[{dx:8,sq:-3,tall:5,eyes:'wide',mouth:'o',op:[2,30,30]},2],[{dx:8,sq:-1,tall:2,eyes:'wide',mouth:'o',op:[12,40,90]},2],[{dx:8,eyes:'wide',mouth:'o',op:[20,38,160]},2],
      [{dx:8,sq:2,eyes:'dizzy',mouth:'wail',op:[28,24,230]},2],[{dx:8,sq:-2,tall:3,eyes:'wide',mouth:'o',tp:[8,24,25],op:[36,6,300]},2],[{dx:8,eyes:'wide',mouth:'o',tp:[18,30,50],op:[42,0,330]},2],[{dx:8,eyes:'wide',mouth:'o',top:1,tp:[28,22,80],op:[44,3,360]},2],[{dx:8,eyes:'wide',mouth:'wail',tp:[34,4,110],op:[46,0,360]},2],
      [{dx:8,sq:2,eyes:'wide',mouth:'wail',tp:[36,0,90],op:[46,0,360]},3],[{dx:8,flip:1,sq:-1,eyes:'wide',mouth:'o',tp:[-34,0,-90],op:[-44,0,0]},3],
      ...[0,1,2,3,4,5,6,7].map(i=>[{dx:12+i*10,flip:1,rise:Math.round(Math.abs(Math.sin(i*1.4))*9),tall:i%2?2:0,sq:i%2?-1:1.5,eyes:'wide',mouth:'o',tp:[-32,Math.round(Math.abs(Math.sin(i*1.4+1))*10),-90-i*40],op:[-44,Math.round(Math.abs(Math.sin(i*1.1+2))*8),-i*50]},2]),[{dx:150},6]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C}=T,RICE=['#b8a3c6','#e0d3ea','#f6f0fa','#ffffff'];
    if(mv==='arrive')for(let b=0;b<3;b++){const t=b*7+5;puff(p,k-t,x+64-b*32,G,6,FX_C.snow,b);bits(p,k-t,x+64-b*32,G-2,6,FX_C.snow,{sp:2,up:1.4,seed:b,life:8})}
    if(mv==='idle'&&k%44>36)glint(p,k%44-37,x-12,G-24,2);
    if(mv==='attack'){puff(p,k-4,x,G,7);star(p,k-16,H+40,G-18,13,RICE);bits(p,k-16,H+40,G-16,18,RICE,{sp:3.4,seed:4});ring(p,k-16,H+40,G+2,8,34,FX_C.snow,.24,8);puff(p,k-16,H+24,G,8,FX_C.snow,3);puff(p,k-16,H+56,G,8,FX_C.snow,6)}
    if(mv==='hurt'||mv==='stun')bits(p,k,x-14,G-14,12,RICE,{sp:2.6,seed:2});
    if(mv==='escape'){bits(p,k,x-14,G-14,12,RICE,{sp:2.6,seed:2});star(p,k-4,x+10,G-40,7,FX_C.warm);for(let i=0;i<8;i++)puff(p,k-25-i*2,x+14+i*10,G,5,FX_C.snow,i)}}};
  for(const m of[M]){const h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
  MONSTERS.mochi=M;
}
if(typeof module!=='undefined')module.exports={mochiDraw,MOCHI_C};
