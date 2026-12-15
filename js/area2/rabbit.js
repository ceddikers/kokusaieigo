'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Mochi-pounding rabbit (stage 60): it should be up on the moon making mochi, but it came down for New Year.
// A round white rabbit in a short happi coat and headband, with a giant wooden mallet (kine) and a mortar (usu) of mochi.
const RABBIT_C={fur:['#9c93c4','#cfcae8','#f1effa','#ffffff'],pink:['#c4507a','#ee86a6','#ffb8cc','#ffe0ea'],coat:['#1c2456','#2c3a7e','#4459a8','#6c84cc'],
  red:['#7c2430','#c8323c','#ee5a5e','#ff9a8a'],wood:['#4a2618','#7a4426','#a8683a','#d39a5e'],dark:['#2e160e','#4a2618','#6a3a20','#8a5a36'],mochi:['#c9bfd8','#ece6f2','#fbf8fd','#ffffff']};
const RABBIT_EYES={on:['.kkk.','kwkkk','kkkkk','kkkkk','.kkk.'],wide:['.kkk.','kwwkk','kwkkk','kkkkk','.kkk.'],shut:['.....','.....','k...k','.kkk.'],glare:['kkkkk','.kwkk','.kkkk','..kk.'],hurt:['k...k','.k.k.','..k..','.k.k.','k...k'],happy:['.....','.kkk.','k...k']};
// the mallet: a handle from the paws, and a fat wooden drum across its end
function rabbitMallet(T,gx,gy,ang){
  const C=RABBIT_C,u=[Math.cos(rad(ang)),Math.sin(rad(ang))],v=[-u[1],u[0]],c=[gx+u[0]*28,gy+u[1]*28];
  T.limb([gx-u[0]*9,gy-u[1]*9],[c[0],c[1]],3.6,3.6,C.wood,1);
  const o=[];for(let a=-11.5;a<=11.5;a+=.5)for(let b=-6.5;b<=6.5;b+=.5){const X=Math.round(c[0]+v[0]*a+u[0]*b),Y=Math.round(c[1]+v[1]*a+u[1]*b),t=b/6.5,nx=u[0]*t,ny=u[1]*t,l=-.62*nx-.78*ny+(1-t*t)*.35;
    const end=Math.abs(a)>10,band=Math.abs(Math.abs(a)-6)<.8;o.push([X,Y,end?C.dark[l>.3?3:l>-.2?2:1]:band?C.dark[l>.2?2:1]:C.wood[l>.55?3:l>.05?2:l>-.45?1:0]])}
  T.part(o,1);
  return T;
}
// the mortar: a short fat wooden tub with mochi heaped in it
function rabbitUsu(T,x,g,fill=1){
  const C=RABBIT_C,top=g-19;
  pxPoly(T,[[x-14,top],[x+14,top],[x+11,g-6],[x+13,g],[x-13,g],[x-11,g-6]],(a,b)=>{const u=(a-x+14)/28,ring=Math.abs(b-(g-6))<1||Math.abs(b-(top+3))<1;return ring?C.dark[1]:C.wood[u<.16?3:u<.55?2:u<.85?1:0]},1);
  T.blob([[x,top,14,3.2,C.dark]],1);
  if(fill>.05)T.blob([[x,top-1-fill*3,11*Math.min(1,fill+.3),2+fill*4,C.mochi]],1);
  return T;
}
function rabbitDraw(p){
  const{hop=0,ox=0,sq=0,lean=0,ears=[0,0],flop=0,eyes='on',mouth='smile',ma=-95,grip=[-24,-40],mallet='hand',usu=[-50,0],usuBack=0,fill=1,ball=0,feet=[0,0],blush=1}=p;
  const C=RABBIT_C,S=bossSheet(),X=BX+ox,G=BG_-hop,B=bossSheet(),UX=BX;
  if(!usuBack){const U=bossSheet();rabbitUsu(U,UX+usu[0],BG_-usu[1],fill);S.part(U.g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[])),1)}
  if(mallet==='ground')rabbitMallet(S,UX-30,BG_-4,183);
  const by=G-22+sq,bx=X+2+lean*.3,hx=X-6+lean,hy=G-51+sq*1.3+Math.abs(lean)*.15;
  if(mallet==='stand')rabbitMallet(B,X+34,BG_-12,-92);
  if(usuBack)rabbitUsu(B,X+24+lean*.4,by-2,fill);
  // big feet
  for(const[d,l]of[[17,feet[1]],[-13,feet[0]]])B.blob([[X+d-4,G-3-l,12,5,C.fur]],1);
  // the far arm reaches the handle a little higher up
  const u=[Math.cos(rad(ma)),Math.sin(rad(ma))],gp=[X+grip[0],G+grip[1]],farHand=mallet==='hand'?[gp[0]-u[0]*6,gp[1]-u[1]*6]:[gp[0]+14,gp[1]+4];
  B.limb([bx+13,by-14],farHand,9,7,C.fur,1).blob([[farHand[0],farHand[1],4.4,4,C.fur]],1);
  // round body in an open happi coat, tied with a red sash
  B.blob([[bx,by,26+sq*.5,22-sq*.6,C.fur],[bx-6,by+7,20,13,C.fur,2]],1,(a,b,t)=>{
    if(b<by-19||b>by+13)return null;const line=bx-14+(b-by+19)*.28;
    if(Math.abs(b-(by+5))<1.6)return C.red[t>1?2:1];if(b>by+11)return C.mochi[t>1?2:1];
    if(Math.hypot(a-bx-12,b-by+6)<5.2)return Math.hypot(a-bx-12,b-by+6)<3.2?C.red[t>1?2:1]:C.mochi[t>1?3:2];
    if(a<line-.5)return null;if(a<line+2.5)return C.mochi[t>1?3:2];
    return(Math.round(a*.5+b*.5)%7===0&&b<by+3)?C.coat[Math.min(3,t+1)]:C.coat[t]});
  // ears, behind the head, then the head
  const ear=(ex,ey,a,side)=>{const ang=-96+a+flop*(side<0?-70:95);B.shard(ex,ey,22-flop*3,9,ang,C.fur,1).shard(ex+Math.cos(rad(ang))*2,ey+Math.sin(rad(ang))*2,16-flop*3,4.4,ang,C.pink,0)};
  ear(hx+7,hy-9,10+ears[1],1);
  const H=bossSheet();H.blob([[hx,hy,17,14,C.fur],[hx-6,hy+5,10,8,C.fur,3]],1);
  ear(hx-4,hy-10,-4+ears[0],-1);
  // headband across the forehead, its knot and tails behind
  const band=[];for(let i=-18;i<=18;i++)for(let j=0;j<4;j++){const X1=hx+i,Y1=hy-8+j+Math.round(i*.06);if(((X1-hx)/17)**2+((Y1-hy)/14)**2<1.02)band.push([X1,Y1,j===0?C.red[3]:j<3?C.red[2]:C.red[0]])}H.part(band,0);
  H.limb([hx+15,hy-6],[hx+24,hy-9+ears[1]*.1],3,2.4,C.red,1).limb([hx+15,hy-5],[hx+23,hy+1],3,2.4,C.red,1).blob([[hx+15,hy-6,2.8,2.6,C.red]],1);
  const k={k:'#1a1430',w:'#ffffff',n:C.pink[1],m:'#6a1c3a',t:'#ffffff',p:C.pink[2]};
  H.map(RABBIT_EYES[eyes]||RABBIT_EYES.on,k,hx-15,hy-3).map(RABBIT_EYES[eyes]||RABBIT_EYES.on,k,hx-5,hy-3);
  if(blush)H.part([[hx-16,hy+4,k.p],[hx-15,hy+4,k.p],[hx-3,hy+4,k.p],[hx-2,hy+4,k.p],[hx-1,hy+4,k.p]]);
  H.map(['.nn.','nnnn','.nn.'],k,hx-12,hy+2);
  if(mouth==='shout')H.map(['kkkkk','kmmmk','kmtmk','.kkk.'],k,hx-12,hy+5);else if(mouth==='o')H.map(['.kk.','kmmk','.kk.'],k,hx-11,hy+6);
  else H.map(['k.k.k','.k.k.','.tt..'],k,hx-12,hy+5);
  // the near arm goes over everything, unless it is raised high: then it passes behind the face
  const high=grip[1]<-52,arm=()=>B.limb([bx-12+(high?8:0),by-12],gp,10,8,C.fur,1).blob([[gp[0],gp[1],5,4.6,C.fur]],1);
  if(high)arm();
  B.part(H.g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[])),1);
  if(mallet==='hand')rabbitMallet(B,gp[0],gp[1],ma);
  if(!high)arm();
  if(ball>0)B.blob([[gp[0]-2,gp[1]-ball*.7,ball,ball*.9,C.mochi]],1);
  S.part(B.g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[])),1);
  return clipGround(S).done();
}

const R0_={dx:0,hop:0,ox:0,sq:0,lean:0,ears:[0,0],flop:0,eyes:'on',mouth:'smile',ma:-95,grip:[-24,-40],mallet:'hand',usu:[-50,0],usuBack:0,fill:1,ball:0,feet:[0,0],blush:1};
const RABBIT_HIT={ox:6,lean:7,eyes:'hurt',mouth:'shout',flop:.7,ears:[-10,20],ma:-60,grip:[-12,-46],sq:-2};
const rabbitHop=(k,u,n,from,to,h)=>{const q=(u*n)%1,i=Math.floor(u*n);return{dx:from+(to-from)*Math.min(1,(i+q)/n),hop:Math.sin(q*Math.PI)*h,sq:q<.12||q>.9?4:-2,ears:[q*20-10,q*24-12],feet:[q>.1&&q<.9?5:0,q>.1&&q<.9?5:0]}};
MONSTERS.rabbit=boss4(rabbitDraw,R0_,{
  // three big hops with the mortar on its back; it puts the mortar down with a thump, then twirls the mallet
  arrive:[[(k,u)=>({...rabbitHop(k,u,3,104,0,12),usuBack:1}),27],[{usuBack:1,sq:7,ears:[-8,-14]},3,2],[{usuBack:1,lean:6,grip:[-10,-48],eyes:'happy'},5,3],
    [(k,u)=>({usu:[24-74*u,26+Math.sin(u*Math.PI)*34-26*u*u],lean:-8*u,grip:[-14-20*u,-52+24*u],ma:-95}),8],[{sq:3,lean:-6,grip:[-34,-28],eyes:'shut'},3,1],
    [(k,u)=>({ma:-95-u*360,grip:[-30+Math.cos(u*TAU_)*6,-44+Math.sin(u*TAU_)*5],eyes:'glare',lean:-2}),10],[{eyes:'glare',mouth:'shout',ears:[6,-6]},6,3],[{},4,4]],
  idle:[[(k,u)=>({sq:Math.sin(u*TAU_*2)*1.4,ears:k>20&&k<26?[wob(k,8),0]:k>46&&k<50?[0,wob(k,9)]:[0,0],eyes:k===34||k===35?'shut':'on',grip:[-24,-40+(k%20<3?-3:0)],ma:-95+(k%20<3?4:0)}),60]],
  // up, up, a wiggle at the top... and down into the mortar. A splash of mochi and a ring runs over the snow
  pound:[[{grip:[-4,-66],ma:-50,lean:6,eyes:'glare',ears:[-14,-18],sq:-3},10,6],[k=>({grip:[-4+wob(k,1.2),-66],ma:-50+wob(k,5),lean:6,eyes:'glare',ears:[-14,-18],sq:-3,mouth:'o'}),8],
    [{grip:[-30,-36],ma:172,lean:-10,sq:7,eyes:'shut',mouth:'shout',ears:[22,26],feet:[0,2]},3,3,'in'],[k=>({grip:[-30,-36],ma:172,lean:-10,sq:6+wob(k,.6),eyes:'shut',mouth:'shout',ears:[22,26]}),10],[{grip:[-24,-40],eyes:'happy'},8,5],[{},4,4]],
  // a hand in the mortar, a long sticky pull, wound up behind the ears, and thrown
  mochi:[[{mallet:'stand',lean:-7,grip:[-44,-24],eyes:'on',ears:[4,4]},6,4],[(k,u)=>({mallet:'stand',lean:-7,grip:[-44+wob(k,.8),-24-u*16],ball:3+u*7,fill:1-u*.8,eyes:'glare'}),10],
    [{mallet:'stand',grip:[-2,-70],ball:12,lean:8,eyes:'glare',ears:[-16,-20],fill:.2,sq:-3},6,4],[{mallet:'stand',grip:[-46,-52],ball:0,lean:-12,eyes:'wide',mouth:'shout',sq:4,fill:.2,ears:[18,20]},3,2,'in'],
    [{mallet:'stand',grip:[-40,-40],lean:-8,eyes:'happy',fill:.2},14,4],[{fill:.2},5,3],[{fill:1},4,4]],
  hurt:[[RABBIT_HIT,6,1],[{lean:-2,flop:.25,eyes:'wide',ears:[4,-8]},4,3],[{},3,3]],
  // it drops the mallet in dismay, then grabs it and the mortar and hops off home to the moon
  escape:[[RABBIT_HIT,5,1],[{mallet:'ground',flop:.4,eyes:'wide',mouth:'o',grip:[-30,-30],lean:-4},8,3],[{usuBack:1,eyes:'shut',grip:[-14,-44],lean:4},6,3],
    [{usuBack:1,sq:8,eyes:'shut',ears:[-12,-16],feet:[0,0]},4,3],[(k,u)=>({usuBack:1,ma:-60,grip:[-10,-50],ox:u*58,hop:u*130+Math.sin(u*TAU_*1.5)*6,sq:-3,eyes:'happy',ears:[-24,-28],feet:[6,6],lean:4}),26]]
},{hits:{pound:31,mochi:35},shake:{arrive:43,pound:21},gone:52});

// the moon it came from hangs pale in the dawn sky all fight
BOSS_BACK.rabbit=(p,mv,k,t)=>{const on=mv==='arrive'?Math.min(1,k/20):1,x=176,y=17;if(on<.5)return;
  for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const d=Math.hypot(i,j),c=Math.hypot(i+4,j-2);if(d>8.6||c<7)continue;p(x+i,y+j,d>7.6?'#d9c8ea':(i+j)%5===0?'#e8dcf4':'#fbf4ff')}};
BOSS_FX.rabbit=function(p,mv,k,F){const{puff,star,bits,ring}=F,C=RABBIT_C,x=MON_AT_+4,ux=BX-50,uy=BG_-20,MO=['#c9bfd8','#ece6f2','#fbf8fd','#ffffff'];
  const blobAt=(X,Y,rx,ry,c=C.mochi)=>{for(let j=-ry-1;j<=ry+1;j++)for(let i=-rx-1;i<=rx+1;i++){const d=(i/rx)**2+(j/ry)**2;if(d<=1.08)p(X+i,Y+j,d>.86?'#8a7fae':i/rx+j/ry<-.6?c[3]:i/rx+j/ry<.4?c[2]:c[1])}};
  if(mv==='arrive'){for(const t of[0,9,18])puff(p,k-t-8,x+104-t*4.3,GY,7,BC.snow,t);puff(p,k-27,x,GY,12);puff(p,k-43,ux,GY,10,BC.snow,3);ring(p,k-43,ux,GY+2,10,40,BC.snow,.22,8);bits(p,k-43,ux,GY-6,14,BC.snow,{sp:3,up:2,seed:4});
    if(k>46&&k<57)for(let i=0;i<12;i++){const a=(k-46)*.63+i*.5;if(i<8)p(x-34+Math.cos(a)*27,GY-44+Math.sin(a)*24,i%2?'#ffe27a':'#ffffff')}star(p,k-57,x-38,GY-62,8,BC.gold)}
  if(mv==='idle'&&k%20<3&&k%20>0)puff(p,0,ux,uy+1,3,MO,k);
  if(mv==='pound'){if(k>=10&&k<18&&k%3===0)star(p,1,x-10,GY-80,5,BC.gold);
    const hit=21;star(p,k-hit,ux,uy-4,16,MO);bits(p,k-hit,ux,uy-6,30,MO,{sp:4.2,up:3,seed:2,life:16});puff(p,k-hit,ux-14,GY,9,BC.snow,1);puff(p,k-hit,ux+14,GY,9,BC.snow,2);ring(p,k-hit,ux,GY+2,14,60,BC.snow,.22,10);
    // a wave of mochi runs along the snow and bowls into the student
    if(k>=hit&&k<hit+12){const u=Math.min(1,(k-hit)/9),X=ux-16-u*(ux-16-HX-18);for(let i=-7;i<=7;i++){const h=Math.max(0,(1-(i/7)**2)*14*(u<1?1:1-(k-hit-9)/3));for(let j=0;j<h;j++)p(X+i,GY+1-j,j>h-1.5?'#ffffff':i<0?MO[2]:MO[1])}bits(p,(k-hit)%5,X,GY-6,8,MO,{sp:2.6,up:2,seed:k,life:6})}
    const land=hit+10;star(p,k-land,HX+18,GY-22,15,MO);bits(p,k-land,HX+18,GY-18,24,MO,{sp:4,up:2.6,seed:9,life:14});puff(p,k-land,HX+24,GY,10,BC.snow,6)}
  if(mv==='mochi'){
    // the sticky string while it is pulled out of the mortar
    if(k>=6&&k<16){const u=(k-6)/10,hx=BX-44,hy=BG_-24-u*16;for(let i=0;i<=12;i++){const q=i/12,X=ux+(hx-ux)*q,Y=uy-2+(hy-uy+2)*q+Math.sin(q*3.14)*3,w=Math.max(.6,2.2*(1-u)*(1-Math.abs(q-.5)));for(let d=-w;d<=w;d++)p(X+d,Y,MO[2])}}
    const go=25,land=35,fly=(k-go)/(land-go);
    if(fly>=0&&fly<1){const X=BX-48+(HX+2-BX+48)*fly,Y=BG_-46-Math.sin(fly*3.14)*16+fly*4;for(let i=1;i<5;i++)p(X+i*5,Y-Math.cos(fly*3.14)*i*2.2,MO[1]);blobAt(X,Y,12-fly*1,11-fly*1)}
    // it lands on the student and slowly droops down, stretching, until it slips off
    const s=k-land;if(s>=0&&s<24){const sag=Math.min(1,s/16),X=HX+2,Y=GY-42+sag*10;blobAt(X,Y,14+sag*4,11-sag*2);for(const d of[-12,-5,3,10]){const L=Math.max(0,sag*(14+d%3*3)-(d<0?0:2));for(let j=0;j<L;j++){p(X+d,Y+7+j,j>L-2?MO[3]:MO[1]);p(X+d+1,Y+7+j,MO[2])}}
      if(s>18)bits(p,s-18,X,GY-12,14,MO,{sp:2.4,up:1.2,seed:5,life:8})}
    star(p,k-land,HX+2,GY-42,16,MO);bits(p,k-land,HX+2,GY-40,22,MO,{sp:3.6,up:2,seed:7,life:12});
    if(k>=30&&k<44&&k%4<2)star(p,1,BX-40,BG_-60,4,BC.gold)}
  if(mv==='hurt'||mv==='stun')bits(p,k,x-14,GY-44,14,MO,{sp:3,seed:2});
  if(mv==='escape'){bits(p,k,x-14,GY-44,14,MO,{sp:3,seed:2});puff(p,k-5,BX-30,GY,9,BC.snow,2);puff(p,k-23,x,GY,13);ring(p,k-23,x,GY+2,14,50,BC.snow,.22,8);
    for(let i=0;i<6;i++){const u=(k-23-i*3)/26;if(u>0&&u<1)p(x+u*58-i*2,GY-30-u*130+i*4,i%2?'#ffe27a':'#ffffff')}}
};
if(typeof module!=='undefined')module.exports={rabbitDraw,rabbitMallet,rabbitUsu,RABBIT_C};
