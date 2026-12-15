'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Mountain tengu (stage 90): very proud of his nose. Red face, white brows and beard, a little black cap, monk's robes with
// pom-poms, black wings, one-tooth geta and a great leaf fan. Drawn straight onto the 200x112 fight sheet, facing left.
const TENGU_C={skin:['#6e1820','#b02f38','#de5049','#ff8c78'],hair:['#8f9abc','#cbd5ea','#f1f5fc','#ffffff'],robe:['#8c7d70','#cfc0ad','#f0e7d8','#fffaf0'],
  hakama:['#1c1f4a','#2c3274','#424b9c','#6872c4'],wing:['#100e1c','#1f1b33','#363256','#57568a'],leaf:['#17402f','#2a6d46','#4d9f5c','#94d68a'],
  wood:['#4a2618','#7a4426','#a8683a','#d39a5e'],pom:['#a8431c','#dc6f24','#f79a3c','#ffc877'],cap:['#0d0c16','#1c1a2c','#34314f','#5a5680'],red:['#6e1424','#b8283c','#e64a5a','#ff8a96']};
const TENGU_EYES={open:['.kk.','kkwk','kkkk','.kk.'],proud:['kkkk','kkwk','.kk.'],shut:['.kk.','k..k'],wide:['.kk.','kwwk','kwkk','kwwk','.kk.'],
  hurt:['k..k','.kk.','.kk.','k..k'],cross:['.kk.','kwwk','kwkk','.kk.'],glare:['kkkk','kkwk','.kk.']};
// the nose: a tapered red horn from the face. bend makes it droop, len makes it grow. Returns the tip
function tenguNose(T,bx,by,len,bend,lift=0){
  const C=TENGU_C.skin,o=[];let x=bx,y=by;
  for(let i=0;i<=len;i+=.5){const u=i/len,a=rad(180-lift-bend*Math.pow(u,1.4)),dx=Math.cos(a),dy=Math.sin(a),w=7.6-5.2*u-(u>.93?(u-.93)*30:0);
    for(let d=-w/2;d<=w/2;d+=.5){const oy=-dx*d,px=x-dy*d,py=y+dx*d,t=oy<-w*.28?3:oy<w*.12?2:oy<w*.36?1:0;o.push([px,py,t])}x+=dx*.5;y+=dy*.5}
  T.part(o.map(([a,b,t])=>[a,b,C[t]]),1);return[x,y];
}
// the great yatsude leaf: seven fingers from a stem. a: 0 = up
function tenguFan(T,hx,hy,a,size=1){
  const F=bossSheet(),C=TENGU_C.leaf,cx=100,cy=56-12*size;
  F.limb([cx,56],[cx,cy+2],2.4,2,TENGU_C.wood,1);
  for(let i=0;i<7;i++){const g=-90+(i-3)*30,l=(i===3?17:i===2||i===4?16:i===1||i===5?14:11)*size;F.shard(cx+Math.cos(rad(g))*2,cy+Math.sin(rad(g))*2,l,8.5*size,g,C,1)}
  F.blob([[cx,cy,6*size,5.5*size,C]],0);
  const v=[];for(let i=0;i<7;i++){const g=rad(-90+(i-3)*30),l=(i===3?14:11)*size;for(let d=1;d<l;d++)v.push([cx+Math.cos(g)*d,cy+Math.sin(g)*d,C[0]])}F.part(v,0);
  // move the stem's foot to the hand, turned
  const o=[];F.g.forEach((r,b)=>r.forEach((c,q)=>{if(!c)return;const dx=q-cx,dy=b-56,r2=rad(a),X=hx+dx*Math.cos(r2)-dy*Math.sin(r2),Y=hy+dx*Math.sin(r2)+dy*Math.cos(r2);o.push([X,Y,c],[X+.5,Y,c],[X,Y+.5,c])}));T.part(o,0);
}
function tengu(p){
  const{lean=0,crouch=0,wing=0,flap=0,head=[0,0],nod=0,eyes='proud',brow=0,mouth='smile',nose=0,bend=0,lift=0,hand=[-30,-30],fa=-24,fan=1,far=[17,-38],feet=[0,0],blush=0}=p,C=TENGU_C;
  const S=bossSheet(),B=bossSheet(),X=BX,G=BG_+crouch*.5,top=G-crouch;
  // wings behind everything: folded down the back, or thrown open
  const wingOf=s=>{const sx=X+s*11,sy=top-55,u=wing;for(const layer of[0,1])for(let i=0;i<9;i++){const f=i/8,shut=90-s*(10+f*22),open=s>0?-70+f*110-flap:250-f*110+flap,a=shut+(open-shut)*u,
      len=(layer?17:30)+(u*(layer?12:24))*(1-Math.abs(f-.3)*.6),ox=sx+Math.cos(rad(a))*3*u+s*(1-u)*(5+f*4),oy=sy+Math.sin(rad(a))*3*u+(1-u)*f*4;
      B.shard(ox,oy,len,8+u*2,a,layer?[C.wing[1],C.wing[2],C.wing[3],'#7c7cb0']:(i%2?C.wing:[C.wing[0],C.wing[1],C.wing[2],C.wing[2]]),1)}
    B.blob([[sx,sy,8,7,C.wing]],1)};
  wingOf(1);wingOf(-1);
  // feet on one-tooth geta
  [-9,9].forEach((d,i)=>{const l=feet[i],fx=X+d+(i?1:-1),py=G-8-l;B.limb([X+d*.7,top-17],[fx,py-2],6.5,5.5,C.robe,1);B.blob([[fx-2,py-1.5,4.5,2.4,C.robe]],1);
    pxPoly(B,[[fx-8,py],[fx+6,py],[fx+6,py+2],[fx-8,py+2]],(a,b)=>b<py+1?C.wood[3]:C.wood[1],1);pxPoly(B,[[fx-2,py+2],[fx+1,py+2],[fx+1,py+8],[fx-2,py+8]],(a)=>a<fx-1?C.wood[2]:C.wood[0],1)});
  // far arm, when it rests on the hip
  const farArm=T=>{const sh=[X+12,top-52],h=[X+far[0],top+far[1]],e=[(sh[0]+h[0])/2+5,(sh[1]+h[1])/2+4];T.limb(sh,e,11,10,C.robe,1).limb(e,h,10,8,C.robe,1).blob([[h[0],h[1],3.6,3.4,C.skin]],1)};
  const farLow=far[1]>-48;if(farLow)farArm(B);
  // wide pleated trousers, the robe, the sash with its pom-poms
  pxPoly(B,[[X-16,top-38],[X+16,top-38],[X+22,top-15],[X-22,top-15]],(a,b)=>{const q=Math.round(a-X+40)%7;return a>X+12-((b-top+38)*.25)?C.hakama[0]:q===0?C.hakama[0]:b>top-17?C.hakama[1]:a<X-6?C.hakama[3]:C.hakama[2]},1);
  B.blob([[X,top-47,17,12,C.robe],[X-2,top-53,15,7,C.robe,2]],1);
  pxPoly(B,[[X-17,top-41],[X+17,top-41],[X+17,top-37],[X-17,top-37]],(a,b)=>b<top-40?C.hakama[2]:C.hakama[1],1);
  for(const[a,b,k]of[[-9,-52,0],[-1,-51,1],[7,-52,0],[-9,-45,1],[-1,-44,0],[7,-45,1]])B.blob([[X+a,top+b,3.4,3.2,k?TENGU_C.red:C.pom]],1,(q,w,t)=>((Math.round(q)*3+Math.round(w)*5)%7===0&&t>1)?(k?TENGU_C.red[1]:C.pom[1]):null);
  if(!farLow)farArm(B);
  // near arm and the fan: behind the head when it is wound up over the shoulder
  const sh=[X-12,top-53],h=[X+hand[0],top+hand[1]],e=[(sh[0]+h[0])/2-3,(sh[1]+h[1])/2+5],back=hand[0]>-14&&hand[1]<-60,
    nearArm=()=>{if(fan)tenguFan(B,h[0],h[1],fa);B.limb(sh,e,12,10,C.robe,1).limb(e,h,10,8,C.robe,1).blob([[h[0],h[1],3.8,3.6,C.skin]],1)};
  if(back){e[0]=h[0]-2;e[1]=sh[1]-14;nearArm()}
  // head
  const hx=X-5+head[0],hy=top-71+head[1],H=bossSheet();
  for(const[a,b,l,g]of[[10,-9,11,-25],[12,-4,13,5],[12,2,13,30],[10,7,12,55],[6,10,10,80]])H.shard(hx+a,hy+b,l,8,g,C.hair,1);
  H.blob([[hx,hy,13,13.5,C.skin]],1);H.blob([[hx+8,hy+1,3.4,4.2,C.skin]],1);
  const k={k:'#120a14',w:'#ffffff'},ey=Math.round(hy-2);
  if(eyes==='cross'){H.map(['.kk.','kwkk','kwkk','.kk.'],k,hx-11,ey).map(['.kk.','kkwk','kkwk','.kk.'],k,hx-2,ey)}
  else{const e=TENGU_EYES[eyes];H.map(e,k,hx-11,ey).map(e,k,hx-2,ey)}
  // brows: big and white. brow > 0 lifts them proudly, < 0 frowns
  for(const[a,s]of[[-9,-1],[0,1]]){const g=s<0?200-brow*16:-20+brow*16;H.shard(hx+a+(s<0?0:2),ey-3,11,6,g,C.hair,1)}
  if(blush)for(const a of[-14,3])H.part([[hx+a,hy+3,'#ff9aa8'],[hx+a+1,hy+3,'#ff9aa8'],[hx+a+2,hy+3,'#ffc0c8']]);
  // beard and moustache
  H.blob([[hx-1,hy+13,11,6.5,C.hair]],1);for(const[a,l,g]of[[-8,10,104],[-3,14,94],[2,12,84],[7,9,68]])H.shard(hx+a,hy+15,l,7,g,C.hair,1);
  if(mouth==='open')H.map(['.kk.','kmmk','kmmk','.kk.'],{k:'#2a0810',m:'#7a1a2a'},hx-9,hy+8);else if(mouth==='oh')H.map(['kk','kk'],{k:'#2a0810'},hx-8,hy+9);
  else if(mouth==='grit')H.map(['kkkk','wwww','kkkk'],{k:'#2a0810',w:'#ffffff'},hx-10,hy+8);
  H.shard(hx-9,hy+6,10,5,150,C.hair,1).shard(hx-6,hy+6,9,5,35,C.hair,1);
  // the little black cap on the brow
  pxPoly(H,[[hx-6,hy-12],[hx+4,hy-13],[hx+6,hy-18],[hx,hy-23],[hx-7,hy-18]],(a,b)=>a<hx-2?C.cap[3]:b<hy-15?C.cap[2]:C.cap[1],1);H.limb([hx+4,hy-14],[hx+11,hy-8],1.4,1.4,[C.cap[0],'#000','#000','#000']);
  tenguNose(H,hx-10,hy+2,17+nose,bend,lift);
  B.lay(H,nod,hx,hy+8,1);
  if(!back)nearArm();
  S.lay(B,lean,X,G);return clipGround(S).done();
}
const TENGU0={dx:0,y:0,lean:0,crouch:0,wing:0,flap:0,head:[0,0],nod:0,brow:0,nose:0,bend:0,lift:0,hand:[-30,-30],fa:-24,fan:1,far:[17,-38],feet:[0,0],blush:0,eyes:'proud',mouth:'smile'};
const TENGU_UP={hand:[16,-84],fa:55,lean:6,eyes:'glare',brow:-1,mouth:'grit'},TENGU_HIT={dx:6,lean:6,nod:12,head:[3,-2],eyes:'hurt',brow:1,mouth:'open',bend:-34,hand:[-30,-44],fa:-50,far:[26,-60],wing:.35,flap:20};
const TENGU_STROKE={far:[-6,-52],eyes:'proud',brow:1,nod:-4};
MONSTERS.tengu=boss4(tengu,TENGU0,{
  // swoops down from the top right on his wings, lands on the geta, fans himself
  arrive:[[(k,u)=>({y:150*Math.pow(1-u,1.6),dx:70*(1-u),wing:1,flap:Math.sin(k*1.1)*36,lean:-10*(1-u),eyes:'glare',hand:[-26,-50],fa:-40}),24],
    [{crouch:8,wing:.8,flap:-20,feet:[0,0],eyes:'shut',hand:[-28,-40],fa:-60},3,1],[{crouch:0,wing:.2,eyes:'shut'},5,4],[{wing:0},4,4],
    [k=>({hand:[-20,-58+(k%6<3?0:8)],fa:-30+(k%6<3?30:-10),eyes:'shut',brow:1,mouth:'smile',nod:-3}),18],[{...TENGU_STROKE},10,4],[{},5,5]],
  // sways on the geta, strokes the beard, ruffles the wings, admires the nose
  idle:[[(k,u)=>({lean:Math.sin(u*TAU_)*2,head:[0,Math.sin(u*TAU_*2)*.6]}),24],[(k,u)=>({...TENGU_STROKE,far:[-6,-52+Math.sin(u*TAU_*2)*4],lean:1}),24,4],
    [(k,u)=>({wing:.18+Math.sin(u*TAU_*2)*.08,flap:k%4<2?10:-6,lean:-1}),10,3],[{wing:0},4,3],[(k,u)=>({eyes:'cross',nod:-3,lift:2,brow:1}),18,3],[{},8,5]],
  // winds the fan back over his shoulder and swings it: a whirlwind runs along the ground
  gust:[[(k)=>({...TENGU_UP,hand:[16+wob(k,.6),-84],crouch:3}),12,5],[{hand:[-44,-30],fa:-115,lean:-9,eyes:'glare',brow:-1,mouth:'open',wing:.5,flap:-20,crouch:2},3,2,'in'],
    [{hand:[-46,-28],fa:-125,lean:-10,eyes:'glare',mouth:'open',wing:.5,flap:-26},5,2],[{...TENGU_UP,hand:[12,-80],fa:45,lean:3},5,3],
    [{hand:[-44,-34],fa:-110,lean:-8,eyes:'glare',mouth:'open',wing:.4,flap:-14},3,2,'in'],[{hand:[-40,-34],fa:-100,lean:-6,eyes:'glare'},12,3],[{eyes:'proud',brow:1},6,4],[{},5,5]],
  // a pose, chin up... then the nose shoots out like a spear, quivers, and snaps back. He smooths his beard
  nose:[[{far:[22,-34],hand:[-34,-26],fa:-60,nod:-7,eyes:'proud',brow:1,lean:-3},9,4],[{far:[22,-34],nod:-7,eyes:'shut',brow:1,lean:-3,crouch:3},3,2],
    [(k,u)=>({far:[22,-34],nod:-2,eyes:'glare',brow:-1,mouth:'grit',lean:-7,nose:82*u*u,lift:14}),3],[k=>({far:[22,-34],nod:-2,eyes:'glare',mouth:'grit',lean:-7,nose:84,lift:14+wob(k,1.5),bend:wob(k,3)}),6],
    [(k,u)=>({nose:84*(1-u),eyes:'wide',lean:2,lift:14*(1-u)}),3,0],[(k,u)=>({nose:0,bend:Math.sin(k*1.3)*22*(1-u),eyes:'wide',brow:1}),9],[{...TENGU_STROKE},12,4],[{},5,5]],
  hurt:[[TENGU_HIT,6,1],[{bend:12,lean:-2,eyes:'cross',nod:-3},5,3],[{},4,4]],
  // bent nose, hands over it, very embarrassed: then off up into the sky
  escape:[[TENGU_HIT,5,1],[{bend:52,eyes:'wide',brow:1,mouth:'oh',nod:6,head:[0,2]},6,3],[{bend:52,eyes:'shut',brow:1,mouth:'oh',far:[-8,-64],hand:[-22,-64],fa:165,nod:8,head:[1,3],crouch:4,blush:1},12,4],
    [k=>({bend:52,eyes:'shut',blush:1,far:[-8,-64],hand:[-22,-64],fa:165,nod:8+wob(k,2),head:[1,3],crouch:4}),10],[{bend:52,eyes:'shut',blush:1,far:[-8,-64],hand:[-22,-64],fa:165,crouch:9,wing:1,flap:30,nod:8},4,2],
    [(k,u)=>({bend:52,eyes:'shut',blush:1,far:[-8,-64],hand:[-22,-64],fa:165,nod:8,wing:1,flap:Math.sin(k*1.2)*40,y:u*u*150,dx:u*30,lean:6*u}),26]]
},{hits:{gust:24,nose:14},shake:{arrive:25,nose:14},gone:68});

// ---- effects. The pose is looked up again so the nose tip and fan can be found
const TENGU_FEATHER=['#1f1b33','#363256','#7c7cb0'],TENGU_LEAF=['#2a6d46','#4d9f5c','#94d68a'];
function tenguPose(mv,k){const l=MONSTERS.tengu.moves[mv];if(!l)return TENGU0;return l[Math.max(0,Math.min(l.length-1,Math.floor(k)))][0]}
function tenguLeaf(p,x,y,a,s=1){const u=Math.cos(a),v=Math.sin(a);for(let i=-3;i<=3;i++){const w=(3-Math.abs(i))*.7*s;for(let j=-w;j<=w;j+=.7)p(x+u*i*s-v*j,y+v*i*s+u*j,TENGU_LEAF[j<-.4?2:j<.5?1:0])}}
// feathers and leaves drifting down
function tenguDrift(p,k,x,y,n,seed,life=34,spread=70){for(let i=0;i<n;i++){const r=j=>fxRand(i+seed*31,j),u=k-r(5)*4;if(u<0||u>life+r(6)*12)continue;const b=Math.min(1,u/6),X=x+(r(1)-.5)*spread*b+Math.sin(u*.28+i)*5,Y=y-r(2)*30*b+Math.max(0,u-5)*(.8+r(3)*.7);if(Y>GY+3)continue;
  if(i%3)feather(p,X,Y,Math.sin(u*.28+i)*.8+(r(4)>.5?0:3.1),5+r(7)*4,TENGU_FEATHER);else tenguLeaf(p,X,Y,u*.3+i,1)}}
// a whirlwind standing at x: rings of snow and leaves going round, wide at the top
function tenguWind(p,k,x,h,fade=0){for(let j=0;j<h;j+=1.5){const v=j/h,r=4+v*v*16+v*4,y=GY-j,ph=k*.9-j*.13;
  for(let a=0;a<6.28;a+=.22){if(fxRand(Math.floor(a*3)+j,Math.floor(k/2))<fade)continue;const c=Math.cos(a+ph),s=Math.sin(a+ph);if(s<-.3&&Math.round(j*2)%3)continue;p(x+c*r+Math.sin(j*.2+k*.3)*2,y+s*r*.22,s>.5?'#ffffff':s>-.2?'#dce8fb':'#a9bfe4')}
  if(j%8===0){const a=k*.7+j;tenguLeaf(p,x+Math.cos(a)*(r+3),y+Math.sin(a)*3,a)}}}
BOSS_FX.tengu=function(p,mv,k,F){const{puff,star,bits,ring}=F,q=tenguPose(mv,k),ox=q.dx||0,oy=-(q.y||0),X=BX+ox,LETTER_OK=typeof LETTER!=='undefined';
  if(LETTER_OK&&!LETTER.N)LETTER.N=['##..#','###.#','##.##','##..#','##..#'];
  if(mv==='arrive'){if(k<24)for(let i=0;i<5;i++){const L=8+i*3;for(let d=0;d<L;d++)p(X+30+i*7+d*.7,GY-60+oy-i*9-d*1.1,d<3?'#ffffff':'#dce8fb')}
    puff(p,k-25,X-14,GY,11,BC.snow,2);puff(p,k-25,X+14,GY,11,BC.snow,5);ring(p,k-25,X,GY+2,14,60,BC.snow,.22,9);bits(p,k-25,X,GY-4,20,BC.snow,{sp:3.6,up:2.2,seed:4});tenguDrift(p,k-24,X,GY-50,8,3,30);
    if(k>36&&k<54&&k%6<3)for(let i=0;i<3;i++)p(X-34-i*3,GY-74+i*4+(k%3),'#ffffff')}
  if(mv==='idle'){const c=k-62;if(c>=0&&c<18)F.glint(p,c-4,X-30,GY-66,4)}
  if(mv==='gust'){if(k<12)for(let i=0;i<4;i++){const a=k*.6+i*1.6;tenguLeaf(p,X-6+Math.cos(a)*14,GY-90+Math.sin(a)*6,a)}
    // wind lines off the swing, then the whirlwind travels to the student
    for(const t of[12,22])if(k>=t&&k<t+6)for(let i=0;i<7;i++){const y=GY-70+i*9+fxRand(i,t)*4,L=26+fxRand(i,t+1)*20,s=(k-t)*14;for(let d=0;d<L;d++)p(X-50-s-d,y+Math.sin(d*.2)*2,d<4?'#ffffff':d%3?'#dce8fb':null)}
    if(k>=14&&k<52){const u=Math.min(1,(k-14)/10),wx=X-46-(X-46-HX-12)*(1-(1-u)*(1-u)),fade=k>44?(k-44)/8:0;tenguWind(p,k,wx,22+u*42,fade);bits(p,k%7,wx,GY-2,8,BC.snow,{sp:2.6,up:1.6,seed:k,life:7})}
    star(p,k-24,HX+16,GY-30,16,BC.snow);bits(p,k-24,HX+16,GY-30,24,BC.snow,{sp:4,up:2,seed:9,life:14});tenguDrift(p,k-44,HX+16,GY-60,12,5,30,60)}
  if(mv==='nose'){if(k>=12&&k<21){const L=16+(q.nose||0),hy=GY-69+(q.head?q.head[1]:0)+10,tx=BX-13-L;for(let i=0;i<6;i++){const y=hy-6+i*3,s=fxRand(i,k)*20;for(let d=0;d<10;d++)p(tx+20+s+d*3+i*4,y,d%2?'#ffe3d8':null)}}
    star(p,k-14,HX+14,GY-46,17,FX_C.red);ring(p,k-14,HX+14,GY-46,6,30,FX_C.red,.9,7);bits(p,k-14,HX+14,GY-46,18,FX_C.warm,{sp:3.6,seed:6});
    if(LETTER_OK&&k>=14&&k<34){const u=k-14;'BOING'.split('').forEach((c,i)=>glyph(p,c,HX-8+i*13,GY-80-Math.sin(Math.min(1,u/6)*1.57)*6-((u+i)%4<2?1:0),'#ff7d92',2))}
    if(k>40&&k<50)F.glint(p,k-41,X-26,GY-70,5)}
  if(mv==='hurt'||mv==='stun')tenguDrift(p,k,X-4,GY-56,5,7,18,50);
  if(mv==='escape'){tenguDrift(p,k,X-4,GY-56,5,7,18,50);
    if(k>11&&k<37)for(let i=0;i<2;i++){const u=(k-11+i*7)%14;p(X+6+i*4,GY-80+u,'#a6e8ff');p(X+6+i*4,GY-79+u,'#57c1f0')}
    puff(p,k-37,X-14,GY,11,BC.snow,3);puff(p,k-37,X+14,GY,11,BC.snow,6);tenguDrift(p,k-40,X,GY-60,22,9,44,110)}
};
if(typeof module!=='undefined')module.exports={tengu,tenguNose,tenguFan,TENGU_C,TENGU0};
