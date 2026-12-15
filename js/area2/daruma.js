'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Grumpy daruma: a round red roly-poly with one eye painted in. Knock it over and it rocks straight back up,
// very cross about it. Beaten, a brush comes down and paints in the other eye, which embarrasses it terribly.
const DARUMA_C={
  red:['#7c1e2c','#c8323c','#e8545a','#ff8a8a'],face:['#c9b9cf','#efe6f2','#fbf8fd','#ffffff'],gold:['#a8701c','#e0a02e','#ffd25e','#fff0b0'],
  ink:'#1e1424',grey:'#8a7f98',wood:['#4a2618','#7a4426','#a8683a','#d39a5e'],
};
// eyes are typed: o = white eyeball, k = ink, w = shine. The front eye is painted, the back one not until the end
const DARUMA_EYE={paint:['.kkkkk.','koKKKok','kKKwKKk','kKKKKKk','koKKKok','.kkkkk.'],bare:['.kkkkk.','koooook','koooook','koooook','koooook','.kkkkk.'],
  shut:['.......','.......','kkkkkkk','.kkkkk.','.......','.......'],hurt:['.......','kk...kk','..kkk..','..kkk..','kk...kk','.......'],
  half:['.kkkkk.','koKKKok','kKKwKKk','koooook','koooook','.kkkkk.'],happy:['.......','.kkkkk.','k.....k','.......','.......','.......']};
const DARUMA_BROW={grump:['kkk.....','.kkkk...','...kkkkk'],angry:['kk......','.kkkk...','..kkkkkk'],up:['...kkkkk','.kkkk...','kkk.....'],flat:['........','kkkkkkkk','.kkkkkk.']};
const DARUMA_MOUTH={frown:['.kkk.','k...k'],grit:['kkkkk','kwkwk','kkkkk'],oh:['.kk.','k..k','.kk.'],open:['.kkkk.','kmmmmk','.kkkk.'],smile:['k...k','.kkk.'],wobble:['.k.k.','k.k.k']};
// a typed picture turned a quarter at a time, so the face stays crisp however the body is tipped
const darumaQuarter=(rows,q)=>{let r=rows;for(let n=0;n<((q%4)+4)%4;n++){const H=r.length,W=r[0].length;r=Array.from({length:W},(_,j)=>Array.from({length:H},(_,i)=>r[H-1-i][j]).join(''))}return r};
function darumaDraw(p){
  const{x=0,y=0,tilt=0,sq=0,front='paint',back='bare',brow='grump',mouth='frown',blush=0,brush=0,tear=0}=p;
  const S=pxSheet(),X=MON_X+x,G=MON_G,C=DARUMA_C,rx=18+sq*.7,ry=19-sq*.8,cy=G-ry-y-.5,th=tilt*Math.PI/180,co=Math.cos(th),si=Math.sin(th);
  // turn a point of the upright daruma (u,v from its middle) to where it is now; positive tilt turns it clockwise
  const at=(u,v)=>[X+u*co-v*si,cy+u*si+v*co],q=Math.round(tilt/90);
  // the round body hardly changes as it turns; the gold band on its robe shows which way up it is
  S.blob([[X,cy,(rx+ry)/2,(rx+ry)/2-(1-Math.abs(co))*0+(ry-rx)/2*Math.abs(co),C.red]],1,(px,py,t)=>{
    const a=px-X,b=py-cy,u=a*co+b*si,v=-a*si+b*co;
    if(v>ry*.42&&v<ry*.64&&t>0)return C.gold[t>2?3:t>1?2:1];
    if(v>ry*.64&&((Math.round(u)+40)%7===3||(Math.round(u)+40)%7===4)&&(Math.round(v)%3===0))return C.gold[t>1?2:1];
    return null});
  // the white face in a gold rim, set a little to the front
  const[fx,fy]=at(-6,-4);S.blob([[fx,fy,12.6,11,C.gold]],1).blob([[fx,fy,11.2,9.6,C.face]],0);
  const K={k:C.ink,K:C.ink,o:'#ffffff',w:'#ffffff',m:'#8a1c2c',g:C.grey,p:'#ff7f9c',P:'#ffb4c4',t:'#57c1f0'};
  // stamp a typed picture with its middle at (u,v) on the upright face
  const stamp=(rows,u,v)=>{const r=darumaQuarter(rows,q),[px,py]=at(u-6,v-4);S.map(r,K,Math.round(px-r[0].length/2+.01),Math.round(py-r.length/2+.01))};
  for(const s of[-1,1])stamp(['g.','g.','.g','.g','.g'].map(r=>s<0?r:[...r].reverse().join('')),s*8.5,3.5); // grey beard on the cheeks
  stamp(DARUMA_EYE[front]||DARUMA_EYE.paint,-4.5,-1.5);stamp(DARUMA_EYE[back]||DARUMA_EYE.bare,4.5,-1.5);
  const bw=DARUMA_BROW[brow]||DARUMA_BROW.grump;stamp(bw,-4,-6.5);stamp(bw.map(r=>[...r].reverse().join('')),5,-6.5);
  stamp(['..kkkkk..','.kk...kk.','kk.....kk'],0,4);
  const mm=DARUMA_MOUTH[mouth]||DARUMA_MOUTH.frown;stamp(mm,0,7+mm.length/2-1);
  if(blush){stamp(['pp','P.'],-9,3);stamp(['pp','.P'],9,3)}
  if(tear)stamp(['t','t'],-5,3+tear);
  // the brush that paints the eye in, held above by a hand we never see; it stays upright however the daruma lies
  if(brush){const[bx0,by0]=at(4.5-6,-1.5-4),bx=bx0+brush*2,by=by0-1-brush;S.limb([bx+1,by-3],[bx+11,by-23],3.4,3.4,C.wood,1).limb([bx+11,by-23],[bx+12,by-26],3.6,3.6,[C.ink,C.ink,'#3a2a44','#4a3a58'],1)
    .blob([[bx,by,2.6,3.6,[C.ink,C.ink,'#3a2a44','#5a4a68']]],1)}
  return S.done();
}
{
  const R=(dx,tilt,o={})=>[{dx,tilt,...o},1];
  const M={draw:darumaDraw,land:13,gone:48,moves:{
    // rolls in end over end, overshoots, and rocks itself upright with a scowl
    arrive:[...[0,1,2,3,4,5,6,7,8,9,10].map(i=>R(Math.round(92-i*9.2),Math.round(-(10-i)*33),{brow:'angry',mouth:'grit'})),[{tilt:-22,dx:-2,brow:'up',mouth:'oh'},2],[{tilt:14,dx:1,brow:'up',mouth:'oh'},3],[{tilt:-8,brow:'flat'},3],[{tilt:4},3],[{tilt:-1},2],[{},3]],
    // rocks, glares about, and its painted eye blinks
    idle:[[{tilt:2},6],[{tilt:4},6],[{tilt:2},5],[{tilt:-1},5],[{tilt:-3,front:'shut'},2],[{tilt:-3},5],[{tilt:-1,brow:'angry'},5],[{tilt:1,brow:'angry',mouth:'grit'},6],[{tilt:2},5]],
    // leans way back, then hurls itself forward, rolls into the student and bonks them with its head
    attack:[[{tilt:10,brow:'angry',mouth:'grit'},3],[{tilt:26,dx:3,brow:'angry',mouth:'grit',sq:1},6],[{tilt:30,dx:4,brow:'angry',mouth:'grit',sq:1.5},2],...[0,1,2].map(i=>R(-12-i*20,-90-i*90,{brow:'angry',mouth:'grit'})),R(-74,-310,{brow:'angry',mouth:'open'}),[{dx:-84,tilt:-24,brow:'angry',mouth:'open',sq:1},2],[{dx:-80,tilt:-28,brow:'angry',mouth:'grit'},3],[{dx:-70,y:5,tilt:-10,brow:'up',mouth:'oh'},2],[{dx:-56,y:4,tilt:12,brow:'up',mouth:'oh'},2],[{dx:-40,tilt:16},2],...[0,1,2].map(i=>R(-28+i*9,10-i*5)),[{tilt:-4,dx:0},3],[{tilt:2},3]],
    // knocked over backwards, and straight back up again, crosser than before
    hurt:[[{dx:6,tilt:34,front:'hurt',brow:'up',mouth:'open'},2],[{dx:7,tilt:24,front:'hurt',brow:'up',mouth:'oh'},4],[{dx:4,tilt:-10,brow:'angry',mouth:'grit'},3],[{dx:1,tilt:4},2]],
    // it topples over; a brush comes down and paints in the other eye. Blushing, it rolls away
    escape:[[{dx:6,tilt:34,front:'hurt',brow:'up',mouth:'open'},3],[{dx:8,tilt:60,front:'hurt',brow:'up',mouth:'open'},2],[{dx:9,tilt:78,front:'hurt',brow:'up',mouth:'wobble',sq:1},4],[{dx:9,tilt:70,brow:'up',mouth:'wobble'},3],[{dx:9,tilt:76,brow:'up',mouth:'wobble'},6],
      [{dx:9,tilt:76,brow:'up',mouth:'oh',brush:3},3],[{dx:9,tilt:76,brow:'up',mouth:'oh',brush:1},2],[{dx:9,tilt:76,brow:'up',mouth:'oh',back:'half',brush:.5},2],[{dx:9,tilt:76,brow:'up',mouth:'oh',back:'paint',brush:-.5},2],[{dx:9,tilt:76,brow:'up',mouth:'oh',back:'paint',brush:-1},2],
      [{dx:9,tilt:76,brow:'flat',mouth:'smile',back:'paint',blush:1},6],[{dx:9,tilt:40,brow:'flat',mouth:'smile',back:'paint',blush:1},2],[{dx:9,tilt:-6,brow:'up',front:'happy',back:'happy',mouth:'smile',blush:1},4],[{dx:9,tilt:4,front:'happy',back:'happy',mouth:'smile',blush:1},3],
      ...[0,1,2,3,4,5,6,7,8,9].map(i=>R(Math.round(14+i*11),40+i*40,{back:'paint',blush:1,brow:'up',mouth:'smile'})),[{dx:150},6]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C}=T,RED=['#7c1e2c','#c8323c','#e8545a','#ff8a8a'];
    if(mv==='arrive'){for(let i=0;i<10;i++)puff(p,k-i,x+92-i*9,G,4,FX_C.snow,i);puff(p,k-12,x-12,G,7);ring(p,k-12,x,G+2,10,30,FX_C.snow,.24,7)}
    if(mv==='attack'){puff(p,k-3,x+8,G,7);for(let i=0;i<4;i++)puff(p,k-11-i,x-16-i*20,G,5,FX_C.snow,i);star(p,k-15,H+42,G-24,13,FX_C.warm);bits(p,k-15,H+42,G-24,18,FX_C.warm,{sp:3.4,seed:4});
      for(let i=0;i<3;i++){const u=k-17-i*3;if(u>=0&&u<10)p(H+40+Math.cos(u*.6+i*2)*(10+u),G-44+Math.sin(u*.6+i*2)*5,'#ffe27a')}}
    if(mv==='hurt'||mv==='stun')bits(p,k,x-14,G-24,12,RED,{sp:2.6,seed:2});
    if(mv==='escape'){bits(p,k,x-14,G-24,12,RED,{sp:2.6,seed:2});puff(p,k-6,x+24,G,8);glint(p,k-30,x+4,G-24,4);star(p,k-29,x+2,G-18,6,FX_C.gold);for(let i=0;i<4;i++)glint(p,k-44-i*2,x-10+i*9,G-36+i%2*6,2);
      for(let i=0;i<10;i++)puff(p,k-52-i*2,x+14+i*11,G,5,FX_C.snow,i)}}};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
  MONSTERS.daruma=M;
}
if(typeof module!=='undefined')module.exports={darumaDraw,DARUMA_C};
