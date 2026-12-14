'use strict';
// Bosses. The Grumpy Ice King will not leave his throne, so the throne does the fighting too.
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('./monster-art.js'));
const KING_W=140,KING_H=132,KING_X=74,KING_G=126;
const KING_C={ice:['#163c78','#2a6fb8','#5fb4ea','#c4f1ff'],deep:['#102a5c','#1a4585','#2c68b0','#5a9fdc'],robe:['#10132f','#1b2150','#2b3478','#4a59ac'],skin:['#5f7fc0','#8fb2e6','#bcd8f8','#eaf6ff'],
  fur:['#8094c4','#b9cbe9','#e6effb','#ffffff'],gold:['#7d4410','#d08a24','#ffc94a','#fff2b0'],beard:['#4c8fd0','#8fd3f7','#d2f4ff','#ffffff'],nose:['#8e3b62','#c9587c','#ef8aa0','#ffc4cc'],red:['#5c1430','#9c2446','#d2405c','#ff8a94']};
// left eye, right eye: they sit either side of that nose
const KING_EYES={cross:[['kkkk.','wgkk.','wgkk.','.kkk.'],['kkkkk','wwgkk','wwgkk','.kkk.']],glare:[['kkkkk','ggkkk','.ggk.'],['kkkkk','gggkk','.ggk.']],roll:[['.gkk.','wwww.','wwww.','kkkk.'],['.gkk.','wwwww','wwwww','kkkkk']],shut:[['.....','.....','kkkk.'],['.....','.....','kkkkk']],
  wide:[['.kkk.','kwwwk','kwgkk','kwkkk','.kkk.'],['.kkk.','kwwwk','kwgkk','kwkkk','.kkk.']],hurt:[['k..k.','.kk..','.kk..','k..k.'],['k...k','.k.k.','..k..','.k.k.','k...k']],sad:[['..kk.','.gkk.','wgkk.','wkkk.'],['.kk..','wgkk.','wgkkk','wkkkk']]};
function iceKing(p){
  const{y=0,x=0,sq=0,tilt=0,head=[0,0],nod=0,eyes='cross',mouth='frown',near='chin',far='rest',beard=0,crown=1,slip=0,tap=0,glow=0,brow=0,blush=0,puff=0}=p,C=KING_C;
  const S=pxSheet(KING_W,KING_H),X=KING_X+x,G=KING_G,ice=glow?['#2a6fb8','#4fb0ea','#a9ecff','#ffffff']:C.ice,deep=glow?['#1a4585','#2f7cc4','#62b8ee','#b4ecff']:C.deep;
  const poly=(T,pts,f,sep)=>{const o=[],xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);for(let b=Math.floor(Math.min(...ys));b<=Math.max(...ys);b++)for(let a=Math.floor(Math.min(...xs));a<=Math.max(...xs);a++){let inn=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[x1,y1]=pts[i],[x2,y2]=pts[j];if(y1>b+.5!==y2>b+.5&&a+.5<(x2-x1)*(b+.5-y1)/(y2-y1)+x1)inn=!inn}if(inn)o.push([a,b,typeof f==='function'?f(a,b):f])}return T.part(o,sep)};
  // ---- the throne: a broken crown of ice behind him, a heavy block under him
  for(const[a,h,w,g]of[[33,-46,13,-62],[-8,-60,12,-101],[26,-62,15,-74],[19,-66,17,-82],[0,-66,15,-97],[10,-66,21,-89]])S.shard(X+a,G+h+24,[27,28,35,40,34,44][[33,-8,26,19,0,10].indexOf(a)],w,g,a===10||a===-8?ice:deep,1);
  poly(S,[[X-6,G-56],[X+33,G-53],[X+37,G-4],[X-4,G-4]],(a,b)=>{const u=a-X,v=b-G,s=(u*.5+v+200)%23;return u>29?deep[0]:s<2?ice[3]:s<9?deep[2]:deep[1]},1);
  poly(S,[[X-31,G-23],[X+37,G-23],[X+41,G],[X-34,G]],(a,b)=>{const u=a-X,v=b-G;return v>-3?deep[0]:v<-20?ice[3]:(u*2+v+300)%31<3?ice[3]:(u*2+v+300)%31<13?ice[2]:u>20?deep[1]:ice[1]},1);
  for(const[a,l]of[[-27,11],[-19,7],[-10,12],[0,8],[10,11],[20,7],[30,10]])S.shard(X+a,G-21,l*.85,5,90,C.beard,1); // icicles along the seat
  // ---- the king, drawn on his own sheet so he can lean
  const K=pxSheet(KING_W,KING_H),bx=X+2,by=G-37+sq,hx=Math.round(bx-9+head[0]),hy=Math.round(by-24+head[1]+sq*.6);
  const limb=(T,a,e,h,w,r)=>T.limb(a,e,w,w-1.5,r,1).limb(e,h,w-1.5,w-2,r,0);
  const hand=(T,h,r=C.skin)=>T.blob([[h[0],h[1],4.6,4.3,r]],1);
  const cuff=(T,e,h)=>{const u=.62;T.blob([[e[0]+(h[0]-e[0])*u,e[1]+(h[1]-e[1])*u,4.6,4.6,C.fur]],1)};
  const reach={chin:[[bx-23,by+12],[hx-13,hy+16]],rest:[[bx-22,by+10],[bx-29,by+17]],up:[[bx-25,by-14],[bx-24,by-31]],slam:[[bx-25,by+6],[bx-34,by+16]],out:[[bx-25,by-2],[bx-39,by-6]],head:[[bx-25,by-18],[hx-8,hy-17]]};
  const reachF={rest:[[bx+24,by+10],[bx+20,by+18]],up:[[bx+27,by-14],[bx+26,by-31]],slam:[[bx+26,by+6],[bx+30,by+16]],out:[[bx+27,by],[bx+35,by-9]],head:[[bx+23,by-18],[hx+12,hy-17]]};
  // cape, body, belly and a fur trim down the front
  poly(K,[[bx-17,by-14],[bx+19,by-14],[bx+29,by+20],[bx-20,by+20]],(a,b)=>(a-bx+Math.floor((b-by)/5))%9<3?C.red[1]:C.red[2],1);
  K.blob([[bx-1,by+3,21,20-sq*.4,C.robe],[bx-5,by+9,20,13,C.robe,2]],1);
  K.blob([0,1,2,3,4].map(i=>[bx-10+Math.sin(i)*.6,by-8+i*7,3.6,4.2,C.fur,6]),1);
  // legs hang over the front, one boot taps when he is bored
  for(const[a,d,t]of[[12,0,0],[-11,1,tap]]){const kx=bx+a-5,ky=by+18;K.limb([bx+a*.7,by+13],[kx,ky],15,13,C.robe,1).limb([kx,ky],[kx-1,G-9-t],11,9,C.robe,0);K.blob([[kx-1,G-13-t,7,3.4,C.fur]],1);K.blob([[kx-4,G-5-t*1.6,9.5,5,C.deep],[kx+1,G-7-t,6,5.5,C.deep,1]],1);K.shard(kx-10,G-6-t*1.6,6,4,205,C.gold)}
  const fa=reachF[far];limb(K,[bx+17,by-8],fa[0],fa[1],12,C.robe);cuff(K,fa[0],fa[1]);if(far!=='head')hand(K,fa[1]);
  // a collar of fur as wide as his shoulders
  K.blob([-20,-14,-7,0,7,14,20].map((a,i)=>[bx+a,by-13+Math.abs(a)*.16+(i%2)*1.2,7,6.2,C.fur,i%2]),1);
  // ---- the head, on its own sheet so it can nod
  const H=pxSheet(KING_W,KING_H),k={k:'#0d1230',g:glow?'#ffffff':'#3fd0ff',w:'#ffffff',m:'#5c1430',t:'#ffffff',r:C.red[2],b:C.nose[2]};
  H.blob([[hx+19,hy+1,3.4,4.6,C.skin]],1);
  H.blob([[hx+2,hy-4,17,15,C.skin],[hx+1,hy+4,17,10,C.skin,1]],1);
  // beard: rows of icicles, longest in the middle; it lifts when he breathes in
  const fan=[[14,17,62],[-12,15,118],[10,23,74],[-8,22,104],[5,29,82],[-4,28,96],[0,33,89]];
  for(const[a,l,g]of fan)H.shard(hx+a,hy+8,l*(1-Math.abs(beard)*.12),9.5,g+(g<90?-1:1)*beard*13+(beard<0?beard*9:0),C.beard,1);
  H.blob([[hx-8,hy+9,6+puff,4+puff*.7,C.beard,3],[hx+4,hy+9,7+puff,4+puff*.7,C.beard,3],[hx+13,hy+7,4.5,5,C.beard,2]],1); // moustache
  for(const[a,g]of[[-13,158],[9,24]])H.shard(hx+a+(a<0?3:0),hy+9,9,4.5,g,C.beard,1);
  if(mouth==='open')H.map(['..kkkkkk..','.kmmmmmmk.','kmmmmmmmmk','kmmrrrrmmk','.kmrrrrmk.','..kkkkkk..'],k,hx-7,hy+11);
  else if(mouth==='o')H.map(['.kkkk.','kmmmmk','kmmmmk','.kkkk.'],k,hx-5,hy+12);
  else H.map(mouth==='grit'?['kkkkkkkk','kwkwkwkk','kkkkkkkk']:['..kkkk..','.k....k.','k......k'],k,hx-6,hy+13);
  if(blush)H.map(['bb..........bb','bbb........bbb'],k,hx-9,hy+4);
  H.map(KING_EYES[eyes][0],k,hx-14,hy-2-(eyes==='wide')).map(KING_EYES[eyes][1],k,hx+2,hy-2-(eyes==='wide'));
  H.blob([[hx-4,hy+5,5.2,4.4,C.nose,5]],1);
  // eyebrows like snowdrifts, pressed right down on his eyes
  {const up=(eyes==='sad'||eyes==='wide')&&!brow?1:0,b=brow+up*2;if(up){H.limb([hx+13,hy-7-b],[hx+2,hy-10-b],4,4.6,C.fur,1).limb([hx-15,hy-6-b],[hx-8,hy-10-b],3.8,4.4,C.fur,1)}else{H.shard(hx-12,hy-10-b,8,5,200,C.fur,1).shard(hx+11,hy-10-b,10,5,-28,C.fur,1);H.limb([hx+12,hy-10-b],[hx,hy-5.5-b*.6],4.4,5,C.fur,1).limb([hx-14,hy-10-b],[hx-6,hy-5.5-b*.6],4,4.8,C.fur,1)}}
  if(!crown){for(const[a,g]of[[0,-100],[3,-80],[6,-60]])H.shard(hx+a,hy-18,7,2.4,g,C.beard,1)} // three lonely hairs
  else kingCrown(H,hx+2+slip*.6,hy-18+slip*1.6,-4+slip*2.2);
  // an arm held low stays behind his beard, a raised one comes in front
  const nr=reach[near],arm=()=>{limb(K,[bx-16,by-5],nr[0],nr[1],13,C.robe);cuff(K,nr[0],nr[1]);hand(K,nr[1])},low=/rest|slam|out/.test(near);if(low)arm();
  K.lay(H,nod,bx-4,by-12,1);if(!low)arm();if(far==='head')hand(K,fa[1]);
  S.lay(K,0,X,G,1);
  if(!tilt)return S.done(); // the stage lifts him by y, so nothing is cut off
  return pxSheet(KING_W,KING_H).lay(S,tilt,X,G).done();
}
// the crown: a gold band with a jagged row of ice, the tallest in front
function kingCrown(T,x,y,a=0){
  const C=KING_C,O=pxSheet(T.W,T.H);for(const[d,l,w,g]of[[-12,10,7,-110],[12,10,7,-70],[-6,13,8,-98],[7,12,8,-82],[0,18,9,-90]])O.shard(x+d,y+1,l,w,g,C.ice,1);
  const b=[];for(let i=-14;i<=14;i++){const d=Math.round(Math.sqrt(1-(i/15)**2)*3);for(let j=0;j<6;j++)b.push([x+i,y-2+d+j,j===0?C.gold[3]:j>4?C.gold[0]:i>7?C.gold[1]:j<3?C.gold[2]:C.gold[1]])}
  O.part(b,1);for(const i of[-9,0,9])O.blob([[x+i,y+3+(i?0:1),2,2,i?C.ice:C.red]],1);
  return T.lay(O,a,x,y,0);
}
const _grump={near:'chin',eyes:'cross'},_rage={near:'up',far:'up',eyes:'glare',mouth:'open',beard:1,brow:-1};
MONSTERS.king={draw:iceKing,boss:true,hits:{stomp:34,bellow:24},shake:{arrive:17,stomp:25},gone:71,w:KING_W,h:KING_H,x:KING_X,g:KING_G,moves:{
  // the throne lands first. The crown comes down a moment later
  arrive:[[{y:200},14],[{y:96,crown:0,near:'up',far:'up',eyes:'wide',mouth:'o',beard:-1,tilt:-4},1],[{y:56,crown:0,near:'up',far:'up',eyes:'wide',mouth:'o',beard:-1,tilt:-3},1],[{y:18,crown:0,near:'up',far:'up',eyes:'wide',mouth:'o',beard:-1,tilt:-1},1],[{sq:5,crown:0,near:'slam',far:'slam',eyes:'shut',mouth:'grit',beard:1},3],[{sq:-2,crown:0,near:'rest',eyes:'shut',mouth:'grit',beard:-.5},3],[{crown:0,near:'rest',eyes:'roll'},13],[{slip:3,sq:2,near:'rest',eyes:'shut',mouth:'grit',head:[0,2]},3],[{slip:3,near:'rest',eyes:'roll'},7],[{near:'head',eyes:'shut'},6],[{near:'rest',eyes:'glare',mouth:'grit',nod:-4},9],[{near:'rest'},3]],
  // bored: chin on his fist, a tapping boot, a look at the student, a long cold sigh
  idle:[[{..._grump},12],[{..._grump,sq:.6},8],[{..._grump,tap:4},3],[{..._grump},3],[{..._grump,tap:4},3],[{..._grump},3],[{..._grump,tap:4},3],[{..._grump},8],[{..._grump,eyes:'shut'},3],[{..._grump,eyes:'roll',head:[0,-1]},12],[{..._grump,eyes:'shut',sq:-1,beard:-.4,head:[1,-2]},8],[{..._grump,eyes:'shut',sq:1.6,head:[-2,2],beard:.5,puff:1,mouth:'o'},12],[{..._grump,sq:.8},5]],
  // royal tantrum: both fists up, the throne jumps, and the ground pays for it
  stomp:[[{near:'rest',eyes:'glare',mouth:'grit',sq:2,nod:-3},4],[{near:'slam',far:'slam',eyes:'glare',mouth:'grit',sq:4,glow:1},8],[{..._rage,y:16,sq:-3,tilt:3,glow:1},2],[{..._rage,y:30,sq:-3,tilt:4,glow:1},2],[{..._rage,y:34,sq:-3,tilt:4,glow:1},8],[{near:'slam',far:'slam',eyes:'shut',mouth:'open',y:14,sq:0,beard:-1,tilt:-2,glow:1},1],[{near:'slam',far:'slam',eyes:'glare',mouth:'grit',sq:6,beard:1.4,glow:1},4],[{near:'slam',far:'slam',eyes:'glare',mouth:'grit',sq:3,beard:.6},12],[{near:'rest',sq:-1,beard:-.3},4],[{near:'rest',eyes:'shut'},4]],
  // blizzard bellow: a very deep breath, then all of it at once
  bellow:[[{near:'rest',eyes:'shut',sq:1},4],[{near:'out',far:'rest',eyes:'shut',mouth:'o',sq:-2,head:[3,-2],nod:7,beard:-1},5],[{near:'out',far:'rest',eyes:'shut',mouth:'o',sq:-4,head:[5,-3],nod:12,beard:-1.3,puff:2,blush:1},11],[{near:'slam',far:'slam',eyes:'glare',mouth:'open',sq:2,head:[-7,3],nod:-9,beard:1.4,brow:1,tilt:-3},2],...[0,1,2,3,4,5].map(i=>[{near:'slam',far:'slam',eyes:'glare',mouth:'open',sq:2+i%2,head:[-8+i%2,3],nod:-9+i%2*2,beard:1.2+i%2*.5,brow:1,tilt:-3},3]),[{near:'rest',eyes:'shut',mouth:'o',sq:3,head:[-3,3],puff:1},8],[{near:'rest'},4]],
  hurt:[[{near:'out',far:'out',eyes:'hurt',mouth:'open',head:[5,-2],nod:12,beard:1.2,tilt:3,slip:-2},2],[{near:'rest',eyes:'wide',mouth:'o',head:[2,1],nod:5,slip:5,tilt:1},7],[{near:'head',eyes:'shut',mouth:'grit',slip:2},5],[{near:'rest',eyes:'glare',mouth:'grit'},4]],
  // his crown is knocked off. He is mortified, and the throne backs away as fast as it can
  escape:[[{near:'out',far:'out',eyes:'hurt',mouth:'open',head:[5,-2],nod:14,beard:1.4,tilt:4,crown:0},4],[{near:'rest',eyes:'wide',mouth:'o',head:[1,0],crown:0},12],[{near:'rest',eyes:'roll',mouth:'o',head:[0,-1],crown:0},9],[{near:'head',far:'head',eyes:'wide',mouth:'grit',crown:0,blush:1,sq:2},12],[{near:'head',far:'head',eyes:'sad',crown:0,blush:1,sq:3},8],...[0,1,2,3,4,5,6,7].map(i=>[{near:'head',far:'head',eyes:i%2?'shut':'sad',crown:0,blush:1,dx:3+i*i*1.9+i*4,y:i%2?5:0,tilt:i%2?3:-2,sq:i%2?-1:2},2]),[{dx:260},10]],
}};
MONSTERS.king.moves.stun=[[MONSTERS.king.moves.hurt[0][0],2],[MONSTERS.king.moves.hurt[1][0],18],...MONSTERS.king.moves.hurt.slice(2)];
if(typeof module!=='undefined')module.exports={iceKing,kingCrown,KING_W,KING_H,KING_X,KING_G,KING_C};
