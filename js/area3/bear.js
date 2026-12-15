'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Captain Polar Bear (stage 130): a big, proud, slightly silly pirate captain on a raft of drift ice, with a tiny mast,
// a striped sail and a snow cannon at the front. His sword is a large frozen salmon. He is not scary; he just thinks he is.
const BEAR_C={fur:['#5f78b4','#a3bbe4','#dbe7fa','#ffffff'],coat:['#6e1626','#a8243a','#d83e4e','#f2766a'],navy:['#121832','#212b56','#33457c','#5a70ac'],
  gold:['#a8701c','#e0a02e','#ffd25e','#fff0b0'],ice:['#3f80c0','#86c0ec','#c6e6fb','#ffffff'],wood:['#4a2618','#7a4426','#a8683a','#d39a5e'],
  fish:['#24496f','#4a80b2','#98c6ea','#e6f4ff'],pink:['#b8506a','#e7849a','#ffbccb','#ffe4ea'],steel:['#1a2440','#2e4068','#4f6696','#8aa0cc'],
  red:['#8c1c2c','#c8323c','#ee5a5e','#ff9a8a'],cloth:['#a4aecb','#d2dbec','#f3f7fd','#ffffff'],boot:['#141428','#25243e','#3b3a5c','#5c5a84']};
const BEAR_EYE={on:['.kk.','kwkk','kkkk','.kk.'],wide:['.kk.','kwwk','kwkk','kkkk','.kk.'],shut:['....','....','kkkk','.kk.'],glare:['kkkk','.wkk','.kkk','..k.'],hurt:['k..k','.kk.','.kk.','k..k'],happy:['....','.kk.','k..k']};
// a sheet's own pixels, to copy onto another
const bearPix=T=>T.g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[]));
// the salmon: held by the tail at (x,y), pointing along ang (degrees)
function bearFish(T,x,y,ang,L=34){
  const C=BEAR_C,u=[Math.cos(rad(ang)),Math.sin(rad(ang))],v=[-u[1],u[0]],o=[];
  for(let j=-L-8;j<=L+8;j++)for(let i=-L-8;i<=L+8;i++){const t=i*u[0]+j*u[1],d=i*v[0]+j*v[1];if(t<-2||t>L)continue;
    let c=null;
    if(t<5){const w=1.2+(5-t)*1.25;if(Math.abs(d)<=w&&!(t<1.2&&Math.abs(d)<w*.45))c=C.fish[Math.abs(d)>w-1.2?0:1]}
    else{const q=(t-4)/(L-4),w=6.2*Math.pow(Math.sin(Math.PI*Math.min(.97,q*.92+.05)),.7);if(Math.abs(d)<=w){const s=d/w;
      c=s<-.35?C.fish[s<-.75?0:1]:s<.25?(Math.round(t)%5===0&&s<0?C.fish[1]:C.fish[2]):C.pink[s>.7?1:2];if(q>.82&&s<.1)c=C.fish[q>.9?1:2]}}
    if(c)o.push([x+i,y+j,c])}
  T.part(o,1);
  // eye and mouth near the head end
  const ex=x+u[0]*(L-6)-v[0]*1.6,ey=y+u[1]*(L-6)-v[1]*1.6;T.part([[ex,ey,'#101830'],[ex+u[0],ey+u[1],'#ffffff']]);
  for(let i=0;i<3;i++)T.part([[x+u[0]*(L-1-i)+v[0]*2.5,y+u[1]*(L-1-i)+v[1]*2.5,C.pink[0]]]);
  return T;
}
// the hat: a three-cornered navy hat with gold edging and a white fish-bone badge, centred on (x,y) at its band
function bearHat(T,x,y){
  const C=BEAR_C;
  pxPoly(T,[[x-19,y+1],[x-15,y-7],[x-8,y-14],[x,y-16],[x+8,y-15],[x+15,y-10],[x+19,y-3],[x+15,y+2],[x+2,y],[x-10,y+3]],(a,b)=>{
    const e=b>y-1||b<y-14&&Math.abs(a-x)<9&&b<y-15;const l=(x-a)*.04+(y-b)*.07;return b>=y-1?C.gold[b>y?1:2]:C.navy[l>.75?3:l>.3?2:l>-.2?1:0]},1);
  T.map(['w.w.w.w..','wwwwwwwww','w.w.w.w..'],{w:'#ffffff'},x-6,y-10).part([[x+3,y-10,'#ffffff'],[x+4,y-11,'#ffffff'],[x+4,y-9,'#ffffff']]);
  return T;
}
function bearDraw(p){
  const{bx=0,hop=0,off=0,sq=0,lean=0,rock=0,eyes='on',mouth='grin',grip=[-24,-30],fa=-158,far=[22,-16],hat=0,hatA=0,hatX=0,patch=0,glass=0,match=0,
    recoil=0,sail=0,crack=0,flag=0,fish=1,back=0}=p;
  const C=BEAR_C,S=bossSheet(),B=bossSheet(),P=bossSheet(),BOAT=BX+4;
  // ---- the raft: the sail and mast behind, the slab of ice, the cannon in front
  const mx=BOAT+32,top=BG_-9;
  P.limb([mx,top],[mx,BG_-70],3,2.6,C.wood,1).limb([mx-16,BG_-62],[mx+14,BG_-62],2.4,2.4,C.wood,1);
  {const o=[];for(let y=BG_-60;y<=BG_-30;y++){const v=(y-BG_+60)/30,bulge=Math.sin(v*Math.PI)*5,l0=mx-14-bulge,r0=mx+12-bulge*.4;
    for(let x=Math.round(l0);x<=r0;x++){if(sail){const rag=BG_-48+Math.round(Math.abs(((x*7)%11)-5)*1.6);if(y>rag||(Math.hypot(x-mx+2,y-BG_+52)<4))continue}
      const band=Math.floor((y-BG_+60)/5)%2,u=(x-l0)/(r0-l0),t=u<.22?3:u<.6?2:u<.88?1:0;o.push([x,y,band?C.red[t]:C.cloth[t]])}}
    P.part(o,1);if(sail)for(const[sx,len]of[[mx-10,9],[mx-3,13],[mx+5,7]])P.limb([sx,BG_-46],[sx-2+flag*2,BG_-46+len],2.2,1.6,C.red,1)}
  {const fy=BG_-74,o=[];for(let j=0;j<6;j++)for(let i=0;i<10;i++)o.push([mx+1+i,fy+j+Math.round(Math.sin(i*.6+flag*3)*1.2),C.navy[j<2?2:1]]);P.part(o,1).map(['w.w','.w.','w.w'],{w:'#ffffff'},mx+5,fy+1+Math.round(Math.sin(2.4+flag*3)))}
  {const o=[];for(let y=top-1;y<=BG_+1;y++)for(let x=BOAT-38;x<=BOAT+44;x++){const edge=y<top+1?Math.abs(x-BOAT-3)>40-(top+1-y)*2:Math.abs(x-BOAT-3)>41-(y-top)*.5;if(edge)continue;
      const face=y<=top+1,n=(x*7+y*3)%17;o.push([x,y,face?(n===0?C.ice[2]:C.ice[3]):y<top+4?C.ice[n<2?1:2]:C.ice[n<3?0:1]])}
    P.part(o,1);if(crack)for(let i=0;i<12;i++)P.part([[BOAT+12+(i%3===1?1:i%3===2?-1:0),top+i,'#1d4f86'],[BOAT+13+(i%3===1?1:0),top+i,'#ffffff']])}
  // ---- the captain
  const X=BOAT+bx,FY=BG_-9*(1-off)-hop,hx=X-10+lean,hy=FY-56+sq*1.3,by=FY-29+sq*.6;
  // boots, then the far arm
  for(const[d,l]of[[11,0],[-7,0]])B.limb([X+d+1,by+8],[X+d,FY-6-l],9,8,C.fur,1).blob([[X+d,FY-5-l,6.5,5,C.boot],[X+d-3,FY-2-l,7.5,3,C.boot,1]],1);
  const sh=[X+12+lean*.4,by-12],fh=[X+far[0],FY+far[1]];
  B.limb(sh,[(sh[0]+fh[0])/2,(sh[1]+fh[1])/2+3],10,9,C.coat,1).limb([(sh[0]+fh[0])/2,(sh[1]+fh[1])/2+3],fh,8,6.5,C.fur,1).blob([[fh[0],fh[1],4.8,4.4,C.fur]],1);
  if(match)B.limb(fh,[fh[0]-6,fh[1]-3],1.6,1.4,C.wood);
  // the round body in an open red coat, gold buttons, a belt
  B.blob([[X+2+lean*.3,by,22+sq*.5,20-sq*.5,C.fur],[X-4+lean*.3,by+6,17,12,C.fur,2]],1,(a,b,t)=>{
    const cx=X+2+lean*.3,belly=((a-cx+9)/8)**2+((b-by-1)/15)**2<1;
    if(Math.abs(b-(by+9))<1.6)return Math.abs(a-cx+6)<2.6?C.gold[2]:C.boot[t>1?2:1];
    if(belly)return null;if(Math.abs(a-cx+1)<1.2&&(b-by+16)%7<2)return C.gold[t>1?3:2];
    if(b>by+16)return C.coat[Math.max(0,t-1)];return C.coat[t]});
  // coat tails behind the legs
  B.part([...Array(6)].flatMap((_,j)=>[...Array(10)].map((_,i)=>[X+10+i,by+14+j,C.coat[j>3?0:1]])),0);
  // ---- head: ears, the head, a muzzle, the nose; one eye under a patch on a strap
  const H=bossSheet();
  H.blob([[hx-7,hy-12,5,5,C.fur],[hx+10,hy-12,5.2,5.2,C.fur]],1).part([[hx-7,hy-12,'#ffbccb'],[hx-8,hy-12,'#ffbccb'],[hx+10,hy-12,'#ffbccb'],[hx+11,hy-12,'#ffbccb']]).blob([[hx,hy,17,15,C.fur],[hx-6,hy+6,11,8,C.fur,4]],1);
  H.blob([[hx-13,hy+5,7,5,C.fur,6]],1,(a,b,t)=>t>2?C.fur[3]:C.fur[2]);
  H.map(['.kkk.','kkkkk','.kkk.'],{k:'#101830'},hx-21,hy+1).part([[hx-20,hy+1,'#5a6488']]);
  const k={k:'#101830',w:'#ffffff',m:'#6a1c3a',t:'#ffffff',p:'#ffb8cc'};
  H.map(BEAR_EYE[eyes]||BEAR_EYE.on,k,hx-11,hy-5);
  // the patch: over the other eye, or slipped down onto the cheek
  if(patch)H.map(BEAR_EYE[eyes==='hurt'?'hurt':'wide'],k,hx-3,hy-5);
  {const py=hy-5+patch*7,px=hx-3-patch;H.limb([px+2,py+2],[hx+13,hy-9+patch*4],1.4,1.4,['#101830','#101830','#26304e','#26304e']).limb([px+2,py+2],[hx-8,hy-9+patch*5],1.2,1.2,['#101830','#101830','#26304e','#26304e']);
    H.map(['.kkkk.','kkkkkk','kkkkkk','.kkkk.'],{k:'#151a30'},px-1,py-1).part([[px,py,'#4a5070']])}
  if(mouth==='shout')H.map(['kkkkk','kmmmk','kmtmk','.kkk.'],k,hx-19,hy+6);else if(mouth==='o')H.map(['.kk.','kmmk','.kk.'],k,hx-18,hy+7);
  else if(mouth==='frown')H.map(['.kkk.','k...k'],k,hx-19,hy+7);else H.map(['k...k','.kkk.'],k,hx-19,hy+7);
  if(eyes==='hurt'||eyes==='wide')H.part([[hx-14,hy+2,k.p],[hx-13,hy+2,k.p]]);
  B.part(bearPix(H),1);
  // the hat: on his head, or flying off and turning
  {const T=bossSheet(),cx=hx+2+hatX,cy=hy-9-hat;bearHat(T,cx,cy);B.lay(T,hatA,cx,cy,1)}
  // the spyglass, from the open eye out to the left
  if(glass){const g0=[hx-10,hy-3],g1=[hx-34,hy-7];B.limb(g1,[hx-20,hy-5],6,5.5,C.gold,1).limb([hx-20,hy-5],g0,5,4.4,C.gold,1).blob([[g1[0],g1[1],2.6,3.6,C.gold]],1)}
  // the near arm, the salmon in its paw
  const ns=[X-10+lean*.6,by-12],gp=[X+grip[0],FY+grip[1]],el=[(ns[0]+gp[0])/2-2,(ns[1]+gp[1])/2+4];
  const arm=()=>B.limb(ns,el,11,10,C.coat,1).limb(el,gp,9,7,C.fur,1).blob([[gp[0],gp[1],5.4,5,C.fur]],1);
  const behind=back;if(fish&&behind)bearFish(B,gp[0],gp[1],fa);arm();if(fish&&!behind)bearFish(B,gp[0],gp[1],fa);
  // ---- the cannon at the front of the raft, on a little wooden carriage
  const cx=BOAT-26+recoil,cy=top-6;
  P.part([...Array(5)].flatMap((_,j)=>[...Array(14)].map((_,i)=>[cx-4+i,top-5+j,C.wood[j<1?3:2]])),1);
  P.limb([cx+8,cy],[cx-12,cy-6],10,8.5,C.steel,1).blob([[cx-13,cy-6,4.6,5.2,C.steel],[cx+9,cy,4.6,4.6,C.steel]],1);for(const q of[.15,.6])P.limb([cx+8-20*q,cy-6*q-4.6],[cx+8-20*q,cy-6*q+4.6],2,2,C.gold,1);P.blob([[cx-15,cy-6.6,1.8,3,['#0a0e1c','#0a0e1c','#141a30','#141a30']]],0);
  P.blob([[cx+2,top-1,4.6,4.6,C.wood]],1).part([[cx+2,top-1,C.wood[0]],[cx+2,top-3,C.wood[0]],[cx,top-1,C.wood[0]],[cx+4,top-1,C.wood[0]]]);
  P.limb([cx+11,cy-3],[cx+13,cy-7],1.3,1.3,['#2a1a10','#3a2414','#4a3020','#5a3a28']);
  // the captain stands on the raft; the whole raft rocks on the water
  const R=bossSheet();R.part(bearPix(P),0);
  if(off<.5){R.part(bearPix(B),1);S.lay(R,rock,BOAT,BG_,0)}else{S.lay(R,rock,BOAT,BG_,0);S.part(bearPix(B),1)}
  return clipGround(S).done();
}

// ---- moves
const BEAR0={dx:0,bx:0,hop:0,off:0,sq:0,lean:0,rock:0,eyes:'on',mouth:'grin',grip:[-24,-30],fa:-158,far:[22,-16],hat:0,hatA:0,hatX:0,patch:0,glass:0,match:0,recoil:0,sail:0,crack:0,flag:0,fish:1,back:0};
const BEAR_HIT={lean:6,eyes:'hurt',mouth:'shout',hat:16,hatA:-28,hatX:6,patch:1,grip:[-30,-30],fa:-172,far:[26,-40],sq:-2,rock:-3};
const bearRock=(k,n=1)=>Math.sin(k*.21)*n;
MONSTERS.bear=boss4(bearDraw,BEAR0,{
  // the raft sails in from the right; he raises the salmon high and poses
  arrive:[[(k,u)=>({dx:118*(1-u)*(1-u*.25),rock:Math.sin(k*.5)*3,flag:k*.3,far:[22,-46],eyes:'glare',grip:[-24,-30+Math.sin(k*.5)]}),30],
    [{rock:-4,sq:3,eyes:'glare',flag:3},3,2],[{rock:2,grip:[-34,-50],fa:-150,far:[24,-18],eyes:'glare',mouth:'shout',lean:-3,sq:-2,flag:4},6,3,'back'],
    [k=>({rock:bearRock(k),grip:[-34,-50],fa:-150+wob(k,2),eyes:'glare',mouth:'shout',lean:-3,flag:4+k*.2}),14],[{rock:0},5,4]],
  // he sways with the raft, sets his hat straight, and has a look through his spyglass
  idle:[[(k,u)=>{const q=k<20?0:k<34?1:k<58?2:0;return{rock:bearRock(k,1.6),flag:k*.12,sq:Math.sin(u*TAU_*2)*.8,
    far:q===1?[-4,-66+wob(k>>1,1)]:q===2?[-18,-50]:[22,-16],hatA:q===1?wob(k>>1,3):0,glass:q===2?1:0,eyes:q===2?'shut':k===10||k===11?'shut':'on',lean:q===2?-3:0,mouth:q===2?'o':'grin'}},72]],
  // a match to the fuse... BOOM. A giant snowball goes up and over and bursts on the student
  cannon:[[{far:[-16,-13],match:1,lean:-6,sq:2,eyes:'glare',mouth:'grin',grip:[-22,-26],fa:140},7,4],[k=>({far:[-16+wob(k,.6),-13],match:1,lean:-6,sq:2,eyes:k%4<2?'glare':'shut',grip:[-22,-26],fa:140}),9],
    [{far:[26,-58],grip:[-30,-56],fa:-168,eyes:'shut',mouth:'o',lean:6,sq:-2},2,1],[{recoil:9,rock:4,far:[26,-58],grip:[-30,-56],fa:-168,eyes:'shut',mouth:'shout',lean:7},2,1],
    [(k,u)=>({recoil:9*(1-u),rock:4*(1-u)*Math.cos(k*.8),far:[26,-58],grip:[-30,-56],fa:-168,eyes:u<.5?'shut':'wide',mouth:'o',lean:7*(1-u)}),14],[{eyes:'happy'},10,4],[{},4,4]],
  // he crouches, hops off the raft right up to the student, and swings the salmon round like a cutlass
  slash:[[{sq:6,grip:[-24,-22],fa:-160,eyes:'glare',mouth:'grin'},5,3],
    [(k,u)=>({bx:-80*u,off:u,hop:Math.sin(u*Math.PI)*26,sq:-3,grip:[-32,-50],fa:-148,eyes:'glare',mouth:'shout',lean:-4}),10],[{bx:-80,off:1,sq:5,grip:[14,-48],fa:-25,back:1,eyes:'glare',mouth:'shout',lean:4},3,2],
    [{bx:-80,off:1,grip:[-36,-34],fa:160,eyes:'shut',mouth:'shout',lean:-10,sq:1},3,3,'in'],[k=>({bx:-80,off:1,grip:[-34,-24],fa:150,eyes:'happy',mouth:'grin',lean:-8}),8],
    [(k,u)=>({bx:-80*(1-u),off:1-u,hop:Math.sin(u*Math.PI)*22,sq:-2,grip:[-30,-42],fa:-150,eyes:'on'}),11],[{sq:4},3,2],[{},4,4]],
  hurt:[[BEAR_HIT,6,1],[{lean:-2,eyes:'wide',hat:4,patch:1,rock:2},4,3],[{patch:0},4,3]],
  // the sail rips and the raft cracks. He grabs his hat and paddles away as fast as a salmon can paddle
  escape:[[BEAR_HIT,5,1],[{sail:1,crack:1,eyes:'wide',mouth:'o',patch:1,hat:10,hatA:-20,hatX:4,rock:-4,grip:[-26,-22],fa:172},8,3],
    [k=>({sail:1,crack:1,eyes:'wide',mouth:'shout',patch:1,far:[-2,-66],hat:0,rock:wob(k,2),flag:k*.5,grip:[-26,-22],fa:172}),8],
    [(k,u)=>({sail:1,crack:1,patch:1,eyes:'shut',mouth:'shout',far:[-2,-66],dx:u*u*130,rock:Math.sin(k*.9)*5,flag:k*.6,grip:[-30,-14+Math.sin(k*.9)*6],fa:110+Math.sin(k*.9)*40,lean:5}),30]]
},{hits:{cannon:30,slash:21},shake:{cannon:18,slash:21},gone:52});

// ---- what the moves throw about
BOSS_FX.bear=function(p,mv,k,F){const{puff,star,bits,ring}=F,x=MON_AT_+4,top=BG_-9,mz=[BX-44,BG_-21],SNOW=BC.snow,
    SPRAY=['#3f80c0','#86c0ec','#c6e6fb','#ffffff'],
    ball=(X,Y,r)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d<=r+.8)p(X+i,Y+j,d>r-.2?'#5f78b4':i+j<-r*.35?'#ffffff':i+j<r*.6?'#e3eefc':'#b8cdee')}};
  if(mv==='arrive'){if(k<30){const u=k/30,X=BX+4+118*(1-u)*(1-u*.25);for(let i=0;i<5;i++)puff(p,(k+i*2)%9,X+46+i*7,GY,4+i*.4,SPRAY,i+k);bits(p,k%7,X+44,GY-4,8,SPRAY,{sp:2.4,up:2,seed:k,life:7})}
    puff(p,k-30,x-30,GY,8,SPRAY,2);puff(p,k-30,x+40,GY,8,SPRAY,4);star(p,k-38,x-2,GY-100,9,BC.gold)}
  if(mv==='idle'&&k%72>36&&k%72<56)F.glint(p,(k%72-36)%7,BX-36,BG_-63,3);
  if(mv==='cannon'){if(k>=7&&k<18){const q=k%3;p(BX-8+q,top-15-q,'#ffe27a');p(BX-9,top-14,'#ff9a3c');p(BX-7-q,top-16,'#ffffff')}
    const boom=18;star(p,k-boom,mz[0]-4,mz[1]-2,15,BC.gold);puff(p,k-boom,mz[0]-6,mz[1]+2,10,SNOW,3);puff(p,k-boom-2,mz[0]+4,mz[1]-4,8,SNOW,5);
    if(k>=boom+1&&k<26)for(let i=0;i<3;i++)F.glint(p,k-boom-1,mz[0]+i*9,mz[1]-8-i*6,3);
    const fly=(k-boom)/12;if(fly>=0&&fly<1){const X=mz[0]+(HX+20-mz[0])*fly,Y=mz[1]-Math.sin(fly*Math.PI)*34+(GY-30-mz[1])*fly;for(let i=1;i<6;i++)p(X+i*4,Y-Math.cos(fly*Math.PI)*i*2+i*.3,i%2?'#ffffff':'#c6e6fb');ball(X,Y,8)}
    const land=30;star(p,k-land,HX+20,GY-30,17,SNOW);bits(p,k-land,HX+20,GY-28,34,SNOW,{sp:4.6,up:2.6,seed:6,life:15});puff(p,k-land,HX+10,GY,10,SNOW,7);puff(p,k-land,HX+30,GY,10,SNOW,8);ring(p,k-land,HX+20,GY+2,12,56,SNOW,.22,9)}
  if(mv==='slash'){puff(p,k-5,x-10,GY-9,8,SNOW,2);puff(p,k-15,x-80,GY,10,SNOW,3);
    // the swing: a wide silver-pink arc, then the slap
    if(k>=18&&k<24)F.ring&&0;const sw=k-18;if(sw>=0&&sw<6){const r=36,cx=x-70,cy=GY-30;for(let a=-130;a<=150;a+=2){const t=(a+130)/280;if(t>Math.min(1,(sw+1)/3)||t<Math.max(0,(sw-2)/4))continue;const q=rad(a);for(let d=0;d<5*(1-t*.3);d++)p(cx+Math.cos(q)*(r-d)*-1,cy+Math.sin(q)*(r-d)*.9,d<1?'#ffffff':d<3?'#ffd0da':'#98c6ea')}}
    const hit=21;star(p,k-hit,HX+24,GY-34,18,['#b8506a','#e7849a','#ffd0da','#ffffff']);bits(p,k-hit,HX+24,GY-32,26,['#24496f','#98c6ea','#e6f4ff','#ffffff'],{sp:4.4,up:2.2,seed:9,life:13});
    for(let i=0;i<4;i++){const s=k-hit-i*2;if(s>=0&&s<10)p(HX+14+i*6+s,GY-50-s*1.5+i*3,'#98c6ea')}
    puff(p,k-hit-15,x-20,GY,9,SNOW,6);puff(p,k-hit-18,x,GY-9,10,SNOW,8)}
  if(mv==='hurt'||mv==='stun')bits(p,k,x-10,GY-54,12,SNOW,{sp:3,seed:2});
  if(mv==='escape'){bits(p,k,x-10,GY-54,12,SNOW,{sp:3,seed:2});bits(p,k-5,BX+36,BG_-44,16,BC.snow,{sp:2.6,up:1.4,seed:4,life:12});star(p,k-5,BX+16,top+2,10,SPRAY);
    if(k>=21){const u=Math.min(1,(k-21)/30),X=BX+4+u*u*130;for(let i=0;i<4;i++)puff(p,(k+i*3)%9,X-40-i*8,GY,5,SPRAY,i+k);if(k%6<3)bits(p,k%6,X-34,GY-6,10,SPRAY,{sp:2.8,up:2.4,seed:k,life:6})}}
};
if(typeof module!=='undefined')module.exports={bearDraw,bearFish,bearHat,BEAR_C};
