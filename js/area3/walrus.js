'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Walrus chief (stage 110): the boss of the drift-ice coast. Huge, round and whiskery, in a sailor's knit cap,
// lounging on his own block of ice. He came up from the sea for the sunshine and does not like to be disturbed.
const WALRUS_C={skin:['#4e2a1c','#7e4a30','#ad7350','#d8a47c'],belly:['#7e4a30','#b07a56','#d6a682','#efcaa6'],tusk:['#8f8264','#d8ccac','#f6eed8','#ffffff'],
  cap:['#141c3e','#22326a','#34509a','#5a78c0'],wool:['#a9b4c8','#dfe6f0','#f6f9fd','#ffffff'],ice:['#3d7fbf','#7fbbe8','#c2e4fa','#ffffff'],
  stache:['#6e5a48','#b8a48c','#e4d6c0','#fff6e8']};
const WALRUS_EYES={calm:['kk...kk','kk...kk'],shut:['.......','kk...kk'],wide:['kkk.kkk','kwk.kwk','kkk.kkk'],glare:['k.....k','kk...kk','.kk.kk.'],
  cross:['k.k.k.k','.k...k.','k.k.k.k'],happy:['.k...k.','k.k.k.k'],grump:['kkk.kkk','.kk.kk.']};
// the block of ice he lies on. It never moves with him: it is drawn from the ground itself
function walrusBlock(T,x,crack=0){
  const C=WALRUS_C,top=BG_-9;
  pxPoly(T,[[x-36,top+1],[x-33,top-1],[x+34,top-1],[x+38,top+2],[x+37,BG_+1],[x-36,BG_+1]],(a,b)=>{const v=b-top,u=(a-x+36)/74;
    if(v<1.5)return C.ice[3];if(crack&&Math.abs(a-x+8-(b-top)*.7)<.7)return C.ice[0];if((a*3+b*5)%31===0)return C.ice[3];return C.ice[u<.12?3:u<.7?2:1]},1);
  return T;
}
function walrusDraw(p){
  const{ox=0,hop=0,rear=0,sq=0,ha=0,hx0=0,hy0=0,eyes='calm',mouth='calm',whisk=0,brist=0,fin='rest',fa=0,cap=1,block=1,crack=0,sink=0,size=1}=p;
  const C=WALRUS_C,S=bossSheet(),W=bossSheet(),X=BX+8+ox,G=BG_-9-hop+sink;
  if(block)walrusBlock(S,BX+10,crack);
  // the far flipper at the back, the tail flippers
  W.blob([[X+40,G-5,9,4,C.skin],[X+47,G-8,6,3.4,C.skin]],1);
  // one great body, fatter at the shoulders, with folds
  const bw=40-sq*.4,bh=19+sq*.2-Math.max(0,sq)*.9;
  W.blob([[X+10,G-bh+2,bw,bh,C.skin],[X-14,G-22+sq*.6,24,22-sq*.4,C.skin,4],[X+30,G-10,16,10,C.skin]],1,(a,b,t)=>{
    const fold=(a-X+60)%15;if(b>G-14&&a<X+24&&a>X-34)return C.belly[Math.min(3,t)];if(fold<1.2&&b>G-28&&t>0)return C.skin[t-1];if((a*7+b*11)%41===0)return C.skin[0];return null});
  // the near flipper: resting, scratching the belly, or up in the air
  const sh=[X-16,G-12+sq*.5];let fe;
  if(fin==='scratch')fe=[X-2+Math.sin(fa)*4,G-10];else if(fin==='up')fe=[X-26,G-38];else if(fin==='hug')fe=[X-6,G-18];else if(fin==='out')fe=[X-40,G-6];else fe=[X-26,G-2];
  W.limb(sh,fe,10,7,C.skin,1).blob([[fe[0]-2,fe[1],6,3.4,C.skin]],1);
  // the head: a heavy brow, puffed cheeks with a great moustache, two long tusks
  const H=bossSheet(),hx=X-30+hx0,hy=G-34+hy0+sq*.8,cx=hx,cy=hy;
  H.blob([[hx,hy,15,13,C.skin],[hx+8,hy+6,13,12,C.skin,2]],1,(a,b,t)=>(a*5+b*3)%37===0?C.skin[1]:null);
  // tusks first, from under the moustache
  const tl=19;for(const[d,l]of[[-3,0],[5,-2]])H.shard(hx-7+d,hy+11,tl+l,5,100-d*1.5,C.tusk,1);
  if(mouth==='yawn'||mouth==='shout'||mouth==='grr'){const o=mouth==='grr'?2:mouth==='shout'?4:6;H.blob([[hx-7,hy+12,6,o,['#3a1018','#5e1a28','#8a2a3a','#b4455e']]],1).blob([[hx-7,hy+12+o*.5,3.6,Math.max(1,o*.35),['#a82850','#e04a74','#ff7f9c','#ffb4c4']]],0)}
  // moustache: two puffs, bristling when cross
  const st=(sx,sy)=>H.blob([[sx,sy,7.5+brist,5.5+brist*.6,C.stache]],1,(a,b,t)=>((a+b*2)%3===0&&t<3)?C.stache[Math.max(0,t-1)]:null);
  st(hx-12,hy+7);st(hx-3,hy+8);
  // bristles
  const bk=[];for(let i=0;i<9;i++){const a=rad(150+i*12+(brist?wob(i,6):0)),L=3+brist*3;for(let d=0;d<L;d++)bk.push([Math.round(hx-8+Math.cos(a)*(8+d)),Math.round(hy+9+Math.sin(a)*(5+d*.6)),C.stache[0]])}if(brist)H.part(bk,0);
  // whiskers: little dots, twitching
  const wk=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++)wk.push([hx-15+i*3+(whisk&&j?1:0),hy+6+j*3+(whisk&&i%2?-1:0),C.stache[0]]);H.part(wk,0);
  const k={k:'#1a0c10',w:'#ffffff'};H.map(WALRUS_EYES[eyes]||WALRUS_EYES.calm,k,hx-13,hy-4+(eyes==='wide'||eyes==='cross'?-1:0));
  // brows
  const by=eyes==='glare'||eyes==='grump'?hy-6:hy-7;H.limb([hx-14,by+(eyes==='glare'?-1:0)],[hx-9,by+(eyes==='glare'?1:0)],2.4,2.2,C.skin.map((c,i)=>C.skin[Math.max(0,i-2)]),0).limb([hx-5,by+(eyes==='glare'?1:0)],[hx,by+(eyes==='glare'?-1:0)],2.4,2.2,C.skin.map((c,i)=>C.skin[Math.max(0,i-2)]),0);
  // the knit cap, ribbed, with a white pompom
  if(cap){const ky=hy-12;H.blob([[hx+2,ky,12.5,7.5,C.cap]],1,(a,b,t)=>a%3===0&&b<ky+3?C.cap[Math.max(0,t-1)]:null);
    // the folded cuff, ribbed, with a red stripe like a sailor's
    const cf=[];for(let i=-12;i<=13;i++)for(let j=0;j<4;j++){const X1=hx+2+i,Y1=ky+3+j+Math.round(i*.08);cf.push([X1,Y1,j===1?'#d9364a':i%2===0?C.cap[1]:C.cap[j===0?3:2]])}H.part(cf,1)}
  W.lay(H,ha,hx+10,hy+8,1);
  // rear up about the tail, then the whole walrus is lifted by hop and shrunk for distance
  const O=bossSheet();O.lay(W,-rear,X+40,G,0,1); // rear > 0 lifts the head end
  if(size!==1){const Z=bossSheet();Z.lay(O,0,X+10,G,0,size);S.part(Z.g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[])),1)}
  else S.part(O.g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[])),1);
  return clipGround(S,BG_+2).done();
}
const WALRUS0={ox:0,hop:0,rear:0,sq:0,ha:0,hx0:0,hy0:0,fa:0,whisk:0,brist:0,crack:0,sink:0,size:1,cap:1,block:1,eyes:'calm',mouth:'calm',fin:'rest'};
const WALRUS_HIT={rear:-6,ha:-14,eyes:'cross',mouth:'grr',brist:1,hx0:5,sq:2,fin:'out'};
MONSTERS.walrus=boss4(walrusDraw,WALRUS0,{
  // up from the sea behind with a splash, a heave over the far edge, and down onto his block with a huff
  arrive:[[{ox:46,sink:60,size:.8,eyes:'shut'},8],[(k,u)=>({ox:46-6*u,sink:60-44*u,size:.8+.1*u,eyes:'wide',ha:-10*u}),8],[{ox:40,sink:16,size:.9,eyes:'glare',ha:-8},5],
    [(k,u)=>({ox:40-40*u,hop:Math.sin(u*Math.PI)*22,sink:16*(1-u),size:.9+.1*u,rear:-6*Math.sin(u*Math.PI),eyes:'wide',fin:'up'}),12],
    [{sq:7,eyes:'shut',fin:'out',mouth:'grr'},3,2],[{sq:-2,eyes:'calm',mouth:'shout',ha:-6,fin:'rest'},6,3],[{eyes:'glare',mouth:'calm',brist:1},6,3],[{},4,4]],
  idle:[[(k,u)=>({sq:Math.sin(u*TAU_*2)*1.3,whisk:k%14<2?1:0,eyes:k===12||k===13||k>70&&k<84?'shut':'calm',fin:k>24&&k<46?'scratch':'rest',fa:k*1.4,
    mouth:k>66&&k<84?'yawn':'calm',ha:k>66&&k<84?-12:0,hy0:k>66&&k<84?-2:0}),92]],
  // up he rears... a wobble at the top... and down he flops. The ice cracks all the way to the student
  belly:[[{rear:4,sq:-2,eyes:'glare',brist:1,fin:'hug'},6,4],[{rear:15,hop:3,eyes:'glare',mouth:'shout',fin:'up',ha:-8},8,5],[k=>({rear:15+wob(k,1.2),hop:3,eyes:'glare',mouth:'shout',fin:'up',ha:-8}),6],
    [{rear:-3,hop:0,sq:9,eyes:'shut',mouth:'grr',fin:'out',crack:1,ha:-4},3,3,'in'],[k=>({sq:8+wob(k,.7),eyes:'shut',mouth:'grr',fin:'out',crack:1}),12],[{eyes:'happy',crack:1},6,4],[{},4,4]],
  // a lunge, the tusks dig under a slab of ice and flip it up and over onto the student
  tusk:[[{ox:6,rear:-4,ha:6,eyes:'glare',brist:1},8,5],[{ox:-14,rear:-4,ha:24,hy0:6,eyes:'glare',mouth:'grr',fin:'out'},5,3,'in'],[k=>({ox:-14,rear:-4,ha:24+wob(k,2),hy0:6,eyes:'glare',mouth:'grr',fin:'out'}),5],
    [{ox:-10,rear:9,ha:-28,hy0:-4,eyes:'wide',mouth:'shout',fin:'up'},3,2,'in'],[{ox:-8,rear:5,ha:-18,eyes:'happy',mouth:'calm',fin:'up'},14,4],[{},6,5]],
  hurt:[[WALRUS_HIT,6,1],[{rear:-2,eyes:'grump',brist:1,whisk:1},4,3],[{},3,3]],
  // the cap pops off. He grumbles, and slides back into the sea with a great splash
  escape:[[{...WALRUS_HIT,cap:0},5,1],[k=>({cap:0,eyes:'wide',mouth:'calm',brist:1,ha:wob(k,3)}),10],[k=>({cap:0,eyes:'grump',mouth:'grr',whisk:k%4<2?1:0,ha:6}),14,3],
    [{cap:0,eyes:'shut',sq:3,fin:'hug'},4,3],[(k,u)=>({cap:0,eyes:'shut',fin:'hug',ox:u*u*70,sink:Math.max(0,u-.55)*90,rear:u*4}),20]]
},{hits:{belly:41,tusk:41},shake:{arrive:33,belly:23},gone:58});

BOSS_FX.walrus=function(p,mv,k,F){const{puff,star,bits,ring,crack,glint}=F,C=WALRUS_C,x=MON_AT_+4,ICE=['#1d4f86','#3d7fbf','#8cc8f2','#ffffff'],SP=['#3d7fbf','#7fc4f0','#c8ecfd','#ffffff'];
  // a splash of sea water: a column that falls in drops
  const splash=(t,X,Y,h=26,n=22)=>{if(t<0||t>16)return;for(let i=0;i<n;i++){const a=-1.57+(fxRand(i,7)-.5)*1.4,v=(.6+fxRand(i,8))*h*.13,u=t;const px=X+Math.cos(a)*v*u*1.2,py=Y+Math.sin(a)*v*u+.18*u*u*1.6;if(py<Y+2)p(px,py,SP[i%4]);if(i%3===0&&py<Y+1)p(px+1,py,SP[3])}};
  const chunk=(X,Y,r,a)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const q=Math.cos(a)*i+Math.sin(a)*j,w=-Math.sin(a)*i+Math.cos(a)*j;if(Math.abs(q)>r||Math.abs(w)>r*.7)continue;const e=Math.abs(q)>r-1||Math.abs(w)>r*.7-1;p(X+i,Y+j,e?'#163e6c':q+w<-r*.4?ICE[3]:q+w<r*.4?ICE[2]:ICE[1])}};
  if(mv==='arrive'){splash(k,x+46,GY-26,30,30);splash(k-30,x,GY-4,22,20);puff(p,k-33,x-20,GY,10,BC.snow,2);puff(p,k-33,x+24,GY,10,BC.snow,5);ring(p,k-33,x,GY+2,14,56,BC.snow,.22,9);
    if(k>=40&&k<52)for(let i=0;i<3;i++){const u=k-40-i*2;if(u>=0&&u<8)puff(p,u,x-44-u*1.5,GY-30-u,3+i,['#c9d6e4','#e4ecf5','#f6f9fd','#ffffff'],i)}}
  if(mv==='idle'){const c=k%92;if(c>66&&c<84&&c%4===0)puff(p,2,x-44,GY-36,3,['#c9d6e4','#e4ecf5','#f6f9fd','#ffffff'],c)}
  if(mv==='belly'){const hit=23;puff(p,k-hit,x-30,GY,13);puff(p,k-hit,x+30,GY,13,BC.snow,4);ring(p,k-hit,x,GY+2,20,70,BC.snow,.22,10);bits(p,k-hit,x-10,GY-6,26,ICE,{sp:4,up:2.6,seed:3,life:15});
    // the crack runs over the ice to the student, chunks jumping up along it
    const run=k-hit;if(run>=0&&run<28){const front=x-30-Math.min(1,run/18)*(x-30-HX-14);for(let X=x-30;X>front;X--){const Y=GY+2+Math.round(Math.sin(X*.7)*1.2);p(X,Y,run>18?'#5f95c8':'#163e6c');p(X,Y+1,run>18?'#8cc8f2':'#3d7fbf');if(X%9===0){p(X,Y+2,'#163e6c');p(X-1,Y-1,'#163e6c')}}
      for(let i=0;i<6;i++){const X0=x-40-i*16,t0=hit+i*3;if(X0<front)continue;const u=k-t0;if(u>=0&&u<10)chunk(X0,GY-u*3.2+u*u*.32,3+i%2,u*.7+i)}}
    star(p,k-41,HX+18,GY-16,20,ICE);bits(p,k-41,HX+18,GY-10,30,ICE,{sp:4.4,up:3,seed:9,life:14});ring(p,k-41,HX+18,GY+2,10,48,ICE,.24,9);for(const s of[-1,1])chunk(HX+18+s*(k-41)*2,GY-12-(k-41)*2.6+(k-41)**2*.3,3,k*.6*s)}
  if(mv==='tusk'){const lift=21,land=41;bits(p,k-13,x-46,GY-2,14,ICE,{sp:2.6,up:1.6,seed:4,life:9});puff(p,k-13,x-46,GY,8,BC.snow,3);
    if(k>=13&&k<lift){chunk(x-46,GY-5-(k-13)*.6,9,-.2)}
    if(k>=lift&&k<land){const u=(k-lift)/(land-lift),X=x-52-(x-52-HX-18)*u,Y=GY-8-Math.sin(u*Math.PI)*58-u*14;chunk(X,Y,10,u*7.5);for(let i=1;i<6;i++){const v=Math.max(0,u-i*.025),q=x-52-(x-52-HX-18)*v,w=GY-8-Math.sin(v*Math.PI)*58-v*14;p(q,w,i<3?ICE[3]:ICE[2])}}
    star(p,k-land,HX+18,GY-24,18,ICE);bits(p,k-land,HX+18,GY-22,34,ICE,{sp:4.6,up:2.4,seed:6,life:15});puff(p,k-land,HX+18,GY,12);ring(p,k-land,HX+18,GY+2,12,56,BC.snow,.22,9);
    for(let i=0;i<5;i++){const u=k-land;if(u>=0&&u<14)chunk(HX+18+(i-2)*u*2.2,GY-20-u*3+u*u*.42,2+i%2,u*.5+i)}}
  if(mv==='hurt'||mv==='stun'){bits(p,k,x-26,GY-40,14,C.stache,{sp:2.8,seed:2});if(k<5)glint(p,k,x-30,GY-52,4,ICE)}
  if(mv==='escape'){
    // the cap flies up, falls into the sea, and bobs there after he has gone
    const cx=k<24?x-24+k*1.6:x+14,cy=k<24?GY-56-Math.sin(Math.min(1,k/24)*Math.PI)*28+k*1.6:GY-26+Math.sin(k*.3)*1.2,capC=C.cap;
    if(k<90){for(let j=-4;j<=3;j++)for(let i=-6;i<=6;i++){const d=(i/6)**2+((j+.5)/4)**2;if(d>1)continue;p(cx+i,cy+j,j>1?C.wool[2]:d>.7?capC[0]:i+j<-2?capC[3]:i+j<2?capC[2]:capC[1])}for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<=4)p(cx+5+i,cy-4+j,C.wool[i+j<0?3:2])}
    if(k>=24&&k<40)for(let i=0;i<8;i++){const a=i/8*TAU_,R=(k-24)*.9;p(x+14+Math.cos(a)*R,GY-24+Math.sin(a)*R*.3,'#c8ecfd')}
    if(k>=28&&k<40)for(let i=0;i<3;i++){const t=(k-28+i*4)%12;puff(p,t,x-30+i*8,GY-50-t,3,['#c9d6e4','#e4ecf5','#f6f9fd','#ffffff'],i)} // grumbling: little huffs of breath
    splash(k-44,x+60,GY-10,40,40);splash(k-47,x+40,GY-8,30,30);puff(p,k-42,x+30,GY,12,BC.snow,3);
    for(let i=0;i<8;i++)puff(p,k-28-i*2,x-14+i*10,GY,6,BC.snow,i)}
};
if(typeof module!=='undefined')module.exports={walrusDraw,WALRUS0,WALRUS_C};
