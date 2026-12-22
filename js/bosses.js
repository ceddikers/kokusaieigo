'use strict';
// The other four bosses of the winter area. All are drawn straight onto a sheet the size of the fight picture, so a
// wing, a spring neck or a whole dragon can reach across it. Coordinates are the picture's own: the snow is at row 94.
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('./monster-art.js'));
const BOSS_BOX={boss:true,w:200,h:112,x:146,g:96,ease:3},BG_=94,BX=150;
const pxPoly=(T,pts,f,sep)=>{const o=[],xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);for(let b=Math.floor(Math.min(...ys));b<=Math.max(...ys);b++)for(let a=Math.floor(Math.min(...xs));a<=Math.max(...xs);a++){let inn=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[x1,y1]=pts[i],[x2,y2]=pts[j];if(y1>b+.5!==y2>b+.5&&a+.5<(x2-x1)*(b+.5-y1)/(y2-y1)+x1)inn=!inn}if(inn)o.push([a,b,typeof f==='function'?f(a,b):f])}return T.part(o,sep)};
const bossSheet=()=>pxSheet(200,112),rad=a=>a*Math.PI/180;
const clipGround=(S,row=BG_+2)=>{for(let y=row;y<S.H;y++)S.g[y].fill(null);return S};

// ---- Sleepless Yeti: he was having such a nice dream
const YETI_C={fur:['#7389c2','#aec4ea','#e0ebfc','#ffffff'],skin:['#26336e','#3a5099','#5b78c2','#8aa8e6'],cap:['#7c2430','#b93a3f','#e4604f','#ff9a78'],pink:['#8d3f6c','#c96a94','#f09cb8','#ffd0dc'],pillow:['#8ea4d4','#c9d8f2','#f2f6ff','#ffffff'],cream:MON_C.white};
const YETI_EYES={sleepy:['kkkkk...kkkkk','.ykk.....ykk.','.............'],glare:['kkk.......kkk','yykkk...kkkyy','.yyk.....yyk.','..r.......r..'],shut:['.............','k...k...k...k','.kkk.....kkk.'],wide:['.yyy.....yyy.','yykyy...yykyy','yyyyy...yyyyy','.yyy.....yyy.'],hurt:['k...k...k...k','.kkk.....kkk.','k...k...k...k']};
function yetiPillow(T,x,y,a,fat=0){
  const O=bossSheet(),w=19+fat,h=12+fat*.6;
  const px=[];for(let j=-h-2;j<=h+2;j++)for(let i=-w-3;i<=w+3;i++){const u=Math.abs(i)/w,v=Math.abs(j)/h;if(Math.pow(u,3.2)+Math.pow(v,3.2)>1+(u*v>.72?.75:0))continue;const s=Math.round(i+60)%9<2,l=-i*.02-j*.07;px.push([100+i,50+j,s?(l>0?'#8fc4f2':'#6a9ad6'):YETI_C.pillow[l>.45?3:l>-.3?2:1]])}
  O.part(px,1);T.lay(O,a,100,50,1);
  // lay turns round the middle of its own sheet, so move the result to where the hand is
  return T;
}
function yeti(p){
  const{y=0,sq=0,lean=0,near=[-34,-30],far=[30,-26],head=[0,0],nod=0,eyes='sleepy',mouth='frown',pillow=1,pa=0,fat=0,ball=0,roll=0,sink=0,cap=0,feet=[0,0],sled=0,doze=0}=p,C=YETI_C,S=bossSheet(),X=BX,G=BG_-y+sink;
  if(ball){ // curled up tight: a great ball of fur with a nightcap going round
    const B=bossSheet(),cy=G-25;B.blob([[X,cy,27,26,C.fur]],1,(q,w,t)=>(Math.round(q*3+w*5)%17<2&&t>1)?C.fur[1]:null);
    for(let i=0;i<19;i++){const a=i*18.95,q=i*7%5;B.shard(X+Math.cos(rad(a))*(21+q*.5),cy+Math.sin(rad(a))*(20+q*.5),7+q,11,a+(q-2)*9,C.fur,0)}for(const[a,d]of[[20,12],[75,14],[130,13],[290,13],[335,15]])B.shard(X+Math.cos(rad(a))*d,cy+Math.sin(rad(a))*d,9,7,a+60,C.fur,0);
    B.blob([[X-9,cy-3,9,8,C.skin,9]],1);B.map(['k..k','.kk.'],{k:'#0d1230'},X-14,cy-5).map(['k..k','.kk.'],{k:'#0d1230'},X-7,cy-5);
    B.limb([X-8,cy-17],[X+9,cy-24],11,7,C.cap,1).blob([[X+12,cy-25,4,4,C.cream]],1);
    if(sled){const O=bossSheet();yetiPillow(O,0,0,0,10);const o=[];O.g.forEach((q,b)=>q.forEach((c,a)=>{if(c)o.push([a-100+X,(b-50)*.62+G-7,c])}));S.part(o,1)}
    const D=bossSheet();D.lay(B,roll,X,cy);S.part(D.g.flatMap((q,b)=>q.flatMap((c,a)=>c?[[a,b-sled*11,c]]:[])),1);return clipGround(S).done();
  }
  const B=bossSheet(),hy=G-58+sq+head[1],hx=X-15+head[0],arm=(a,h,T)=>{const high=h[1]<a[1]-12,e=high?[h[0]+(h[0]<a[0]?-3:5),a[1]+3]:[(a[0]+h[0])/2+(h[0]<a[0]?-3:4),(a[1]+h[1])/2+5];T.limb(a,e,17,16,C.fur,1).limb(e,h,16,13,C.fur,0);for(const d of[-5,0,5])T.shard(e[0]+d,e[1]+5,9,6,95+d*3,C.fur);T.blob([[h[0],h[1],8,7.4,C.skin]],1);for(const d of[-4,0,4])T.blob([[h[0]+d,h[1]+4,2.8,3,C.skin]],0)};
  // slippers with ears
  for(const[d,l]of[[19,feet[1]],[-15,feet[0]]]){const fx=X+d,fy=G-5-l;B.limb([fx+2,G-18],[fx,fy-3],17,15,C.fur,0);B.blob([[fx-4,fy,11,6.4,C.pink]],1);B.shard(fx-2,fy-4,10,5,-62,C.pink,1).shard(fx+3,fy-4,10,5,-40,C.pink,1);B.map(['k..k','.pp.'],{k:'#26336e',p:'#8d3f6c'},Math.round(fx)-12,Math.round(fy)-2)}
  const fh=[X+far[0],G+far[1]],nh=[X+near[0],G+near[1]],low=far[1]>-60;if(low)arm([X+22,G-46+sq],fh,B);
  // one huge shaggy body, wider at the bottom
  B.blob([[X+3,G-30+sq,33,28-sq,C.fur],[X+5,G-49+sq,27,21,C.fur,1],[X-6,G-24+sq,24,20-sq*.6,C.fur,3]],1,(q,w,t)=>(Math.round(q*5+w*3)%23===0&&t===2)?C.fur[1]:null);
  for(const[a,b,l,g]of[[-27,-22,12,112],[-18,-12,11,100],[-6,-9,11,92],[7,-9,11,88],[19,-12,11,78],[30,-21,12,66],[31,-40,11,40],[-12,-34,9,105],[2,-30,9,85],[12,-40,9,75],[25,-55,10,15]])B.shard(X+a,G+b+sq*.6,l,8,g,C.fur,0);
  if(!low)arm([X+22,G-48+sq],fh,B);
  // head: fur hood, dark face, heavy lids
  const H=bossSheet();H.blob([[hx,hy,21,18,C.fur]],1);for(const[a,b,g]of[[-18,8,130],[-13,13,112],[14,12,60],[19,5,30],[0,16,92]])H.shard(hx+a,hy+b,9,7,g,C.fur);
  H.blob([[hx-5,hy+1,14,9.5,C.skin,7],[hx-5,hy+7,11,7,C.skin,7]],1);
  const k={k:'#0d1230',y:'#ffe27a',r:'#c9587c',w:'#ffffff',m:'#5c1430',t:'#f09cb8'};
  H.map(YETI_EYES[eyes],k,Math.round(hx)-12,Math.round(hy)-3);if(eyes==='sleepy'||eyes==='glare')H.map(['vvv.......vvv'],{v:'#8d6cb4'},Math.round(hx)-12,Math.round(hy)+(eyes==='glare'?1:-0));
  H.blob([[hx-6,hy+3,2.6,2,[ '#0d1230','#0d1230','#26336e','#5b78c2']]],0);
  const my=Math.round(hy)+6,mx=Math.round(hx)-11;
  H.map(mouth==='yawn'?['...kkkkk...','..kmmmmmk..','.kwmmmmmwk.','.kmmmmmmmk.','.kmmtttmmk.','..kmtttmk..','...kkkkk...']:mouth==='roar'?['kkkkkkkkkkk','kwmwmmmwmwk','kmmmmmmmmmk','kmmtttttmmk','.kwmtttmwk.','..kkkkkkk..']:mouth==='smile'?['k.......k','.kk...kk.','...kkk...']:['...kkkkk...','..k.....k..','.kw.....wk.'],k,mx,my);
  // nightcap: it flops one way or the other
  {const c=cap;H.blob([[hx+1,hy-14,15,6.5,C.cap,9]],1);H.limb([hx+3,hy-17],[hx+13+c*.4,hy-27-Math.abs(c)*.1],17,10,C.cap,1).limb([hx+13+c*.4,hy-27],[hx+25+c,hy-18+Math.abs(c)*.15],10,5,C.cap,0).blob([[hx+27+c,hy-15+Math.abs(c)*.2,5,5,C.cream,9]],1);
    H.blob([-13,-7,0,7,13].map(d=>[hx+1+d,hy-11+Math.abs(d)*.14,4.4,3.8,C.cream,12]),1)}
  if(nod)B.lay(H,nod,hx+8,hy+14,1);else B.lay(H,0,hx,hy,1);
  if(pillow){const O=bossSheet();yetiPillow(O,0,0,0,fat);const r=-rad(pa),px=[];for(let j=-32;j<=32;j++)for(let i=-32;i<=32;i++){const a=Math.round(100+i*Math.cos(r)-j*Math.sin(r)),b=Math.round(50+i*Math.sin(r)+j*Math.cos(r)),q=O.g[b]&&O.g[b][a];if(q)px.push([nh[0]-4+i+Math.cos(rad(pa-90))*9,nh[1]+j+Math.sin(rad(pa-90))*9,q])}B.part(px,1)}
  arm(near[1]<-55?[X-27,G-38+sq]:[X-17,G-43+sq],nh,B);
  S.lay(B,lean,X,G);return clipGround(S).done();
}
const Y_UP={near:[-44,-66],far:[26,-68],pa:-8,sq:5,eyes:'glare',mouth:'roar'};

// ---- Nutcracker General: wood, brass and discipline
const NUT_C={red:['#6d1530','#b02840','#e04a52','#ff8d86'],blue:['#141c4c','#24337e','#3d55b4','#6f8be0'],gold:['#7d4410','#d08a24','#ffc94a','#fff2b0'],white:['#8e9cc4','#ccd7ee','#f1f5fd','#ffffff'],skin:['#b5654a','#e39a72','#ffc9a0','#ffe6cc'],black:['#0a0d22','#161b3c','#2b3462','#56659e'],steel:['#4a5c8e','#8ea3cf','#d3e0f6','#ffffff'],walnut:['#4d2a16','#84502a','#b97c45','#e0ae74']};
const NUT_EYES={stare:['.kkk....kkk.','.wwk....wwk.','.wbk....wbk.','.wwk....wwk.'],angry:['kkk......kkk','.kkkk..kkkk.','.wbk....wbk.','.wwk....wwk.'],wide:['.kkk....kkk.','.www....www.','.wkw....wkw.','.www....www.'],shut:['............','............','.kkk....kkk.'],hurt:['.k.k....k.k.','..k......k..','.k.k....k.k.']};
function nutcracker(p){
  const{y=0,tilt=0,lean=0,head=[0,0],nod=0,jaw=0,near=20,far=-14,legs=[0,0],key=0,keyOn=1,eyes='stare',sword=1,sa=0,sq=0,coil=0}=p,C=NUT_C,S=bossSheet(),X=BX+2,G=BG_-y,B=bossSheet();
  const flat=(T,x0,y0,x1,y1,r,sep=1)=>pxPoly(T,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],a=>{const u=(a-x0)/(x1-x0);return r[u<.18?3:u<.62?2:u<.86?1:0]},sep);
  const leg=(d,l)=>{const kx=X+d-l*.9,ft=G-Math.abs(l)*.55;B.limb([X+d,G-24+sq],[kx,ft-8],12,11,C.white,1);B.limb([kx,ft-9],[kx,ft-4],13,13,C.black,1);B.blob([[kx-4,ft-3,10,4.6,C.black]],1);B.map(['gggggggggg'],{g:C.gold[2]},Math.round(kx)-5,Math.round(ft)-14)};
  leg(9,legs[1]);leg(-9,legs[0]);
  const by=G-44+sq; // chest top
  if(keyOn){const c=Math.cos(rad(key)),w=Math.max(2.4,Math.abs(c)*10);B.limb([X+18,by+13],[X+30,by+13],5,5,C.gold,1);for(const s of[-1,1])B.blob([[X+33,by+13+s*w*.9,5,Math.max(2,w*.8),C.gold]],1);B.blob([[X+33,by+13,3,3,C.gold,4]],1)}
  const limb=(sx,a,T,hold)=>{const h=[sx+Math.sin(rad(-a))*24,by+6+Math.cos(rad(a))*24],m=[(sx+h[0])/2,(by+6+h[1])/2];if(hold&&sword){const q=rad(sa-90-a*.4);const tip=[h[0]+Math.cos(q)*34,h[1]+Math.sin(q)*34];T.limb(h,tip,5,3,C.steel,1);T.limb([h[0]-Math.sin(q)*5,h[1]+Math.cos(q)*5],[h[0]+Math.sin(q)*5,h[1]-Math.cos(q)*5],4,4,C.gold,1)}T.limb([sx,by+6],h,11,9,C.blue,1);T.limb(m,h,8,8,C.blue);T.limb([m[0]+(h[0]-m[0])*.55,m[1]+(h[1]-m[1])*.55],[m[0]+(h[0]-m[0])*.8,m[1]+(h[1]-m[1])*.8],10,10,C.gold,1);T.blob([[h[0],h[1],5.4,5.4,C.white]],1)};
  limb(X+16,far,B);
  // coat: a barrel with brass buttons, crossed belts and a skirt
  pxPoly(B,[[X-19,by],[X+19,by],[X+17,by+21],[X+21,by+28],[X-21,by+28],[X-17,by+21]],(a,b)=>{const u=(a-X+21)/42;return C.red[u<.2?3:u<.6?2:u<.84?1:0]},1);
  B.limb([X-17,by+2],[X+15,by+20],4.5,4.5,C.white,1).limb([X+15,by+2],[X-16,by+20],4.5,4.5,C.white,1);flat(B,X-18,by+18,X+18,by+23,C.black);B.blob([[X-2,by+20.5,4.4,3.6,C.gold]],1);for(const i of[0,1,2])B.blob([[X-2,by+4+i*5,2.2,2.2,C.gold,4]],1);
  for(const s of[-1,1]){B.blob([[X+s*18,by+2,8,4.6,C.gold]],1);for(const i of[-5,-2,1,4])B.limb([X+s*18+i,by+4],[X+s*18+i+s,by+9],2,1.6,C.gold)}
  // the neck is a spring, and it is a long one
  const hx=X-2+head[0],hy=by-2+head[1],nx=X-2,ny=by,far2=Math.hypot(hx-nx,hy-ny);
  if(far2>4){const n=Math.max(3,Math.round(far2/8.5)),o=[];for(let i=0;i<=n*18;i++){const u=i/(n*18),q=u*n*Math.PI*2,wob=Math.sin(u*Math.PI)*coil,cx=nx+(hx-nx)*u,cy=ny+(hy-ny)*u+wob,L=far2||1,ox=-(hy-ny)/L,oy=(hx-nx)/L,r=Math.sin(q)*7;for(let a=0;a<2;a++)for(let b=0;b<2;b++)o.push([cx+ox*r+a,cy+oy*r+b,C.steel[Math.cos(q)>.4?3:Math.cos(q)>-.3?2:1]])}B.part(o,1)}
  const H=bossSheet(),hp=(x0,y0,x1,y1,r)=>flat(H,hx+x0,hy+y0,hx+x1,hy+y1,r);
  // beard and hair at the back, then jaw, face, moustache, hat
  H.blob([[hx+14,hy-9,7,12,C.white],[hx-14,hy-9,5,10,C.white]],1);
  hp(-11,-9+jaw,11,2+jaw,C.skin);H.blob([[hx-1,hy+2+jaw,10,5.4,C.white]],1);for(const i of[-7,-3,1,5])H.shard(hx+i,hy+3+jaw,7,5,94,C.white);
  if(jaw>1)pxPoly(H,[[hx-10,hy-10],[hx+10,hy-10],[hx+10,hy-8+jaw],[hx-10,hy-8+jaw]],'#4a1028',0);
  H.map(['wwdwwdwwdwwdwwdwww','wwdwwdwwdwwdwwdwww','wwdwwdwwdwwdwwdwww'],{w:'#ffffff',d:'#8e9cc4'},Math.round(hx)-9,Math.round(hy-9+jaw)-(jaw>1?1:0));
  hp(-13,-27,13,-10,C.skin);
  H.map(['wwdwwdwwdwwdwwdwww','wwdwwdwwdwwdwwdwww','wwdwwdwwdwwdwwdwww'],{w:'#ffffff',d:'#8e9cc4'},Math.round(hx)-9,Math.round(hy)-12);
  H.map(NUT_EYES[eyes],{k:'#12163a',w:'#ffffff',b:'#2f7fc6'},Math.round(hx)-8,Math.round(hy)-25);
  H.map(['rr............rr','rrr..........rrr'],{r:'#ff9a86'},Math.round(hx)-10,Math.round(hy)-20);H.blob([[hx-4,hy-19,3.4,3,[C.skin[0],C.skin[0],C.skin[1],C.skin[3]]]],0);
  H.shard(hx-3,hy-15,13,7,168,C.black,1).shard(hx-1,hy-15,13,7,12,C.black,1);
  H.blob([[hx,hy-34,15,10,C.black]],1,(q,w,t)=>Math.round(q*3+w*7)%11===0?C.black[Math.min(3,t+1)]:null);hp(-15,-29,15,-25.5,C.gold);H.blob([[hx-3,hy-36,4.2,4,C.gold,9]],1);H.map(['.r.','rrr','.r.'],{r:C.red[2]},Math.round(hx)-4,Math.round(hy)-37);
  B.lay(H,nod,hx,hy-2,1);
  limb(X-18,near,B,1);
  S.lay(B,tilt+lean,X+(tilt>0?12:0),G);return clipGround(S,BG_+3).done();
}

// ---- Professor Snowy Owl: she has read every book she is standing on
const OWL_C={w:['#7f92c6','#b8c9ea','#e9f1fd','#ffffff'],g:['#3d4c86','#6478b4','#93a8d8','#c4d4f2'],gold:NUT_C.gold,black:['#0d1130','#1a2150','#303c7c','#5b6cb4'],red:NUT_C.red,beak:['#7a4a12','#c98a1e','#ffcb45','#fff0a8'],teal:['#0f4a5c','#1d7c8c','#3cb4bc','#8fe6e0'],plum:['#3c1c5c','#643490','#9458c4','#c898ee']};
function owl(p){
  const{y=0,wing=0,flap=0,head=[0,0],turn=0,eyes='calm',beak=0,puff=0,books=2,drop=[0,0,0],glow=0,specs=0,lean=0,crouch=0,book=0,ox=0,up=0}=p,C=OWL_C,S=bossSheet(),B=bossSheet();let X=BX;
  // the books. Each can still be falling
  const spine=[[C.plum,31,7],[C.teal,27,6],[C.red,29,6]];let top=BG_;
  for(let i=0;i<books;i++){const[r,w,h]=spine[i],o=[2,-3,1][i],d=drop[i]||0,y1=top-d;pxPoly(S,[[X+o-w,y1-h],[X+o+w,y1-h],[X+o+w,y1],[X+o-w,y1]],(a,b)=>b<y1-h+1.5?r[3]:b>y1-1.5?r[0]:a>X+o+w-6?((b|0)%2?C.w[1]:C.w[3]):a<X+o-w+5||Math.abs(a-X-o+w-14)<2?C.gold[2]:r[2],1);top-=h}
  clipGround(S,BG_+1);X+=ox;const G=top-y-up+crouch,cy=G-21,r=24+puff,hx=X-5+head[0],hy=G-46+head[1]+crouch*.4;
  // a wing is a fan of feathers from the shoulder: folded down the side, or thrown wide open
  const fan=(s,T)=>{const sx=X+s*15,sy=cy-9,u=wing;for(const layer of[0,1])for(let i=0;i<8;i++){const f=i/7,shut=90-s*(6+f*9),open=s>0?-62+f*104-flap:242-f*104+flap,a=shut+(open-shut)*u,len=(layer?16:27)+(u*(layer?13:27))*(1-Math.abs(f-.35)*.5);const ox=sx+Math.cos(rad(a))*4*u+s*(1-u)*(8-f*5),oy=sy+Math.sin(rad(a))*4*u+(1-u)*f*6;T.shard(ox,oy,len,9+u*2,a,layer?C.w:(i%2?C.g:[C.g[1],C.g[2],C.w[1],C.w[2]]),u>.15||!i)}T.blob([[sx,sy,8+u*2,8,C.w]],1)};
  if(wing>.15)fan(1,B),fan(-1,B);
  for(const d of[-11,9]){B.limb([X+d,G-9],[X+d-1,G-2],9,7,C.w,1);for(const i of[-5,-1,3])B.shard(X+d+i-1,G-4,6,4,95+i*5,C.beak,1)}
  B.shard(X+16,G-14,24,13,62,C.g,1);
  B.blob([[X,cy,r,21,C.w],[X-5,cy+4,r-5,16,C.w,2]],1,(q,w,t)=>{const a=Math.round(q-X+60),b=Math.round(w-cy+60);return w>cy-12&&(b%7<2)&&((a+(b/7|0)*4)%8<3)?C.g[t>2?3:2]:null});
  if(wing<=.15)fan(1,B),fan(-1,B);
  if(book){const bx=X-30,by=cy+1;pxPoly(B,[[bx-17,by-7],[bx,by-2],[bx+17,by-7],[bx+17,by+8],[bx,by+13],[bx-17,by+8]],(a)=>Math.abs(a-bx)<1.6?C.plum[0]:C.plum[2],1);pxPoly(B,[[bx-15,by-11],[bx,by-5],[bx+15,by-11],[bx+15,by+4],[bx,by+9],[bx-15,by+4]],(a,b)=>glow?((a+b|0)%3?'#fff6cf':'#ffe27a'):(b|0)%3?C.w[3]:C.w[1],1)}
  // head: two pale dishes for a face, round gold glasses, a flat cap
  const H=bossSheet();H.blob([[hx,hy,23+puff*.6,18,C.w]],1,(q,w,t)=>w<hy-8&&(Math.round(q)*3+Math.round(w)*5)%13<2?C.g[3]:null);
  for(const s of[-1,1])H.shard(hx+s*16,hy-11,12,7,s>0?-58:-122,C.g,1);
  H.blob([[hx-10,hy+1,12,12,C.w,8],[hx+9,hy+1,12,12,C.w,8]],1);
  const look={calm:[6.4,3.2],wide:[7.5,2],glare:[6.6,3.8],shut:[0,0],hurt:[0,0]}[eyes];
  for(const[i,s]of[[-10,-1],[9,1]]){if(look[0]){const o=[];for(let b=-8;b<=8;b++)for(let a=-8;a<=8;a++){const d=Math.hypot(a,b);if(d>look[0])continue;if(eyes==='glare'&&b<-2+(s<0?a:-a)*.5)continue;if(eyes==='calm'&&b<-3)continue;o.push([hx+i+a,hy+1+b,d<look[1]&&!glow?'#0d1130':glow?(d<3.4?'#ffffff':'#ffe27a'):d<look[0]-1.2?'#ffc233':'#b06a12'])}H.part(o,0);if(!glow)H.map(['ww','ww'],{w:'#ffffff'},Math.round(hx+i)-3,Math.round(hy)-2)}
      else H.map(eyes==='hurt'?['k...k','.k.k.','..k..','.k.k.','k...k']:['k.....k','.k...k.','..kkk..'],{k:'#1a2150'},Math.round(hx+i)-(eyes==='hurt'?2:3),Math.round(hy));
    const o=[];for(let a=0;a<360;a+=5){const q=rad(a);o.push([hx+i+Math.cos(q)*9.5,hy+1+specs*s*2+Math.sin(q)*9.5,C.gold[a>190&&a<300?3:a<120?1:2]])}H.part(o,0)}
  H.map(['gggg'],{g:C.gold[2]},Math.round(hx)-3,Math.round(hy));
  H.shard(hx-1,hy+3,11-beak,7,92,C.beak,1);if(beak)H.shard(hx-1,hy+8+beak,7,5,92,C.beak,1);
  if(eyes==='glare')H.limb([hx-19,hy-11],[hx-4,hy-5],3.4,4.4,C.g,1).limb([hx+18,hy-11],[hx+3,hy-5],3.4,4.4,C.g,1);
  pxPoly(H,[[hx-14,hy-17],[hx+14,hy-17],[hx+12,hy-11],[hx-12,hy-11]],(a)=>C.black[a<hx-4?2:1],1);pxPoly(H,[[hx-25,hy-19],[hx,hy-25],[hx+25,hy-19],[hx,hy-14]],(a,b)=>C.black[b<hy-20?3:2],1);
  H.limb([hx,hy-19],[hx+20,hy-17],1.7,1.7,C.gold).limb([hx+20,hy-17],[hx+21+turn*.1,hy-6],1.7,1.7,C.gold).blob([[hx+21+turn*.1,hy-5,2.6,3.4,C.gold]],1);
  B.lay(H,turn,hx,hy+2,1);
  S.lay(B,lean,X,G);return S.done();
}

// ---- Aurora Dragon: a long dark body that swims through the snow, with the northern lights for a mane
const DRAG_C={body:['#090c26','#141a44','#253170','#4a5fb8'],belly:['#3a5a9c','#6f9ad8','#b4dcf8','#f0fbff'],horn:['#2a6fb8','#6fc6f0','#c4f1ff','#ffffff']};
const AURORA=['#3dffb0','#42f0d8','#5cc8ff','#8b9cff','#c07cff'];
const auroraAt=u=>AURORA[Math.max(0,Math.min(4,Math.floor(u*5)))];
// a smooth line through a few points
function smooth(pts,step=2){const out=[];for(let i=0;i<pts.length-1;i++){const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(pts.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/step));for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);out.push([f(0),f(1)])}}out.push(pts[pts.length-1]);return out}
const dragonRest=(w,hx,hy)=>[[214,112],[196,86+Math.sin(w)*2],[183,62+Math.sin(w+.6)*3],[170,70],[164,94],[160,118],[150,126],[146,112],[153,84+Math.sin(w+1.4)*2],[160,58+Math.sin(w+2)*3],[150,34+Math.sin(w+2.6)*3],[(150+hx)/2+4,hy-9],[hx+8,hy-2]];
const DRAG_PATH={fly:[[206,128],[196,84],[170,40],[128,18],[86,26],[60,52],[34,60],[14,30],[-14,6],[-60,0]],strike:[[78,130],[70,82],[56,36],[34,12],[14,30],[6,76],[2,132]],soar:[[168,130],[158,84],[126,58],[104,66],[98,40],[124,18],[160,14],[176,-10],[180,-60]]};
function dragon(p){
  const{w=0,head=[0,0],ha=0,jaw=0,path=null,s=1,len=1,mane=1,glow=0,eyes='on',rise=0}=p,C=DRAG_C,S=bossSheet();
  const hx=112+head[0],hy=40+head[1],line=smooth(path?DRAG_PATH[path]:dragonRest(w,hx,hy).map(([a,b])=>[a,b+rise]),2),N=line.length,tip=Math.floor(s*(N-1)),end=Math.min(N-1,tip),from=Math.max(0,Math.floor(tip-len*(path?130:N)));
  if(end<3||from>=end)return S.done();
  const body=path?130:N,seg=[];for(let i=from;i<=end;i++){const a=line[Math.max(0,i-2)],b=line[Math.min(N-1,i+2)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=1-(tip-i)/body;seg.push({x:line[i][0],y:line[i][1],tx:(b[0]-a[0])/q,ty:(b[1]-a[1])/q,u,r:2+8.5*Math.sin(Math.min(1,u*1.25)*Math.PI*.5)-(u>.86?(u-.86)*12:0),i})}
  const under=q=>q.y>BG_+10;
  // the mane first, so it burns behind him: tongues of light leaning back along the body
  const M=[];for(const q of seg){if(under(q)||q.u<.2)continue;const nx=q.ty,ny=-q.tx,side=ny>0?-1:1;const L=(9+6*Math.sin(q.i*.7+w*3)+4*Math.sin(q.i*.31-w*2))*mane*(q.u>.5?1.15:.8);
    for(let d=0;d<L;d++){const k=d/L,X=q.x+nx*side*(q.r-2+d)-q.tx*d*.75+Math.sin(d*.5+w*4+q.i)*.8,Y=q.y+ny*side*(q.r-2+d)-q.ty*d*.75;const c=glow>.5&&k<.5?'#ffffff':auroraAt((k*.75+q.u*.3+Math.sin(w+q.i*.05)*.12));for(let a=0;a<3;a++)if(a<3*(1-k)||a===0)M.push([X+a,Y,c]),k<.6&&M.push([X+a,Y+1,c])}}
  for(const[x,y,c]of M){const X=Math.round(x),Y=Math.round(y);if(Y>0&&Y<BG_+1&&X>0&&X<199)S.g[Y][X]=c}
  // then the body, from tail to head, each ring over the last one
  const skin=new Map();
  for(const q of seg){if(under(q))continue;const R=q.r;for(let b=-Math.ceil(R)-1;b<=R+1;b++)for(let a=-Math.ceil(R)-1;a<=R+1;a++){const X=Math.round(q.x)+a,Y=Math.round(q.y)+b;if(Y<1||Y>BG_+1||X<1||X>198)continue;const dx=X-q.x,dy=Y-q.y,d=Math.hypot(dx,dy);if(d>R+1)continue;const key=Y*200+X,o=skin.get(key);if(!o||q.i-o.q.i>16||d/R<o.d/o.q.r)skin.set(key,{q,d,dx,dy})}}
  for(const[key,{q,d,dx,dy}]of skin){const R=q.r,nx=q.ty,ny=-q.tx,side=ny>0?1:-1,X=key%200,Y=(key-X)/200,o=(dx*nx+dy*ny)*side/R,l=(-.45*dx-.75*dy)/R;
    // scales: rows that step along the body, offset on every other row
    const row=Math.floor((o+1)*R/3.2),scale=(q.i+(row%2)*3)%6<1.1;
    S.g[Y][X]=d>R-.1?'#05071a':o>.42?C.belly[q.i%6<1?0:l>0?3:o>.8?1:2]:scale&&l>-.3?C.body[l>.35?3:2]:C.body[l>.58?3:l>.12?2:l>-.45?1:0]}
  for(const q of seg)if(!under(q)&&q.i%9===0&&q.u>.2&&q.u<.97){const nx=q.ty,ny=-q.tx,side=ny>0?-1:1;S.shard(q.x+nx*side*(q.r-2),q.y+ny*side*(q.r-2),7,5,Math.atan2(ny*side,nx*side)*180/Math.PI+(side>0?-20:20),C.horn)}
  // the head: long jaws, swept antlers of ice, one burning eye
  const q=seg[seg.length-1];if(q.y<BG_+4&&end===tip){const a=path?Math.atan2(q.ty,q.tx)*180/Math.PI-180+ha:ha,H=bossSheet(),x=100,y=56;
    for(const[dx,dy,l,wd,g]of[[10,-8,30,7,-28],[19,-17,15,5,-66],[25,-20,12,4,-5],[7,-6,22,6,-48]])H.shard(x+dx,y+dy,l,wd,g,C.horn,1);
    H.limb([x+3,y+5],[x-20,y+8+jaw],10,5,C.body,1);if(jaw>2){pxPoly(H,[[x+2,y],[x-20,y+2],[x-21,y+6+jaw],[x+2,y+7]],glow?'#c9fff0':'#5c1440',0);for(const i of[0,1,2,3])H.shard(x-18+i*4.5,y+6+jaw*(1-i*.16),5,3,-92,C.belly)}
    H.blob([[x+5,y-1,12,10,C.body],[x-7,y,10,7,C.body,1],[x-18,y+1,8,5.4,C.body,1]],1);H.blob([[x-23,y-2,4,3,C.body,4]],0);
    for(const i of[0,1,2,3,4])H.shard(x-23+i*4.6,y+4,i?5:7,3.4,88,C.belly);
    H.limb([x+2,y-9],[x-9,y-4],4,3,C.belly,1);H.map(eyes==='hurt'?['k..k','.kk.','k..k']:eyes==='shut'?['....','kkkk']:['ceee.','.cwee','..cc.'],{e:'#42f0d8',w:'#ffffff',c:'#9bffe6',k:'#b4dcf8'},x-7,y-4);H.map(['kk'],{k:'#05071a'},x-25,y-1);
    for(const[dx,dy,g,l]of[[13,-6,-8,17],[15,0,12,19],[13,6,32,15],[8,9,58,11]])H.shard(x+dx,y+dy,l*(.7+mane*.3),8,g+Math.sin(w*2+dx)*7,[AURORA[3],AURORA[2],AURORA[1],'#d8fff4']);
    H.part(Array.from({length:22},(_,i)=>[x-21-i*.2+Math.sin(i*.35+w*2)*2.2-i*.35,y+4+i*.95,auroraAt(i/24)]),0);
    const r=-rad(a),o=[];for(let b=-50;b<=50;b++)for(let c=-50;c<=50;c++){const u=Math.round(x+c*Math.cos(r)-b*Math.sin(r)),v=Math.round(y+c*Math.sin(r)+b*Math.cos(r)),k=H.g[v]&&H.g[v][u];if(k){const X=q.x+c-4,Y=q.y+b;if(Y<BG_+2)o.push([X,Y,k])}}S.part(o,1)}
  return clipGround(S,BG_+2).done();
}

// ---- moves. Each key is [pose, ticks, ticks spent getting there, how]; a pose may be worked out from its own tick.
// They are written out as one pose for every 1/20 s, so the stage plays them like any other monster's.
function tween(base,keys){
  const out=[];let last=base;const mix=(a,b,u)=>{const o={};for(const k in b){const x=k in a?a[k]:base[k],y=b[k];o[k]=typeof y==='number'&&typeof x==='number'?x+(y-x)*u:Array.isArray(y)&&Array.isArray(x)?y.map((v,i)=>x[i]+(v-x[i])*u):y}return o};
  for(const[pose,ticks,ease=0,how='out']of keys){const from=last;for(let k=0;k<ticks;k++){const to={...base,...(typeof pose==='function'?pose(k,(k+1)/ticks):pose)},v=Math.min(1,(k+1)/(ease||1)),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*Math.pow(v-1,3)+1.7*Math.pow(v-1,2):1-Math.pow(1-v,3);last=u>=1?to:mix(from,to,u);out.push([last,1])}}
  return out;
}
const wob=(k,n=1)=>(k%2?n:-n),TAU_=Math.PI*2;
const boss4=(draw,base,moves,more)=>{const m={};for(const k in moves)m[k]=tween(base,moves[k]);m.stun=m.hurt.slice(0,3).concat(Array(14).fill(m.hurt[3]),m.hurt.slice(3));return{...BOSS_BOX,draw,moves:m,...more}};

const Y0={dx:0,y:0,sq:0,lean:0,near:[-34,-30],far:[30,-26],head:[0,0],nod:0,pa:0,fat:0,cap:0,feet:[0,0],roll:0,sled:0,ball:0,pillow:1,eyes:'sleepy',mouth:'frown'},Y_HIT={dx:6,lean:8,eyes:'hurt',mouth:'roar',nod:14,cap:-26,near:[-47,-57],far:[36,-44],pa:-20};
MONSTERS.yeti=boss4(p=>yeti({...p,y:0}),Y0,{
  arrive:[[(k,u)=>({ball:1,eyes:'shut',dx:120-138*u,roll:(120-138*u)*2.3,y:Math.abs(Math.sin(u*9.4))*15*(1-u*.8)}),20],[(k,u)=>({ball:1,dx:-18+18*u,roll:-41+41*u,y:Math.sin(u*3.14)*12}),7],[{sq:15,eyes:'shut',cap:18},3],[{sq:-3,eyes:'shut',mouth:'yawn',near:[-46,-64],far:[30,-66],pa:-10,nod:8,cap:-14},18,6],[{sq:3,eyes:'glare',nod:-5},10,4],[{},4,4]],
  idle:[[(k,u)=>({sq:Math.sin(u*TAU_*2)*1.6,nod:-u*u*13,head:[-u*2,u*u*6],cap:-u*8,eyes:u>.6?'shut':'sleepy',near:[-34,-30+Math.sin(u*TAU_*2)]}),56],[{head:[0,-4],nod:5,eyes:'wide',cap:14,y:3},5,1],[{eyes:'glare',cap:-4},12,3],[{},5,5]],
  pillow:[[k=>({...Y_UP,dx:8+wob(k,.6),lean:7,cap:10,feet:[0,0]}),13,5],[{...Y_UP,dx:-26,y:20,lean:2,feet:[7,5],cap:22},5,4],[{dx:-50,near:[-46,-34],far:[22,-60],pa:-62,fat:6,lean:-11,sq:8,eyes:'glare',mouth:'roar',cap:-24},13,2,'in'],[{dx:-24,y:5,near:[-38,-34],eyes:'wide'},5,4],[{},6,5]],
  roll:[[{sq:17,eyes:'shut'},4,3],[(k,u)=>({ball:1,dx:wob(k,1.2)+u*9,roll:-k*k*3.2}),15],[(k,u)=>({ball:1,dx:9-100*Math.pow(u,1.5),roll:-k*58}),7],[(k,u)=>({ball:1,dx:-91+91*u,y:Math.sin(u*3.14)*44,roll:k*30-390}),13],[{sq:15,eyes:'shut',cap:20},3],[(k,u)=>({eyes:'wide',nod:Math.sin(u*12)*9*(1-u),cap:Math.sin(u*12)*16,head:[Math.cos(u*12)*3*(1-u),0]}),14,3]],
  hurt:[[Y_HIT,6,1],[{lean:-2,eyes:'glare',cap:12},4,3],[{},3,3]],
  escape:[[Y_HIT,5,1],[(k,u)=>({eyes:'sleepy',nod:Math.sin(u*9)*7,cap:Math.sin(u*9)*14,head:[Math.sin(u*9)*3,2]}),12,3],[{sq:-3,eyes:'shut',mouth:'yawn',near:[-46,-62],far:[30,-66],pa:-10,nod:9},12,5],[{sq:16,eyes:'shut',mouth:'smile',nod:-14,head:[0,8]},5,4],[(k,u)=>({ball:1,sled:1,y:Math.sin(Math.min(1,u*2.2)*3.14)*9,roll:-6*Math.sin(u*9)}),12],[(k,u)=>({ball:1,sled:1,dx:u*u*118,roll:-8*Math.sin(u*14)}),24]]
},{hits:{pillow:20,roll:26},shake:{arrive:20,pillow:20,roll:26},gone:70});

const N0={dx:0,y:0,tilt:0,head:[0,0],nod:0,jaw:0,near:20,far:-14,legs:[0,0],key:0,keyOn:1,sa:0,sq:0,coil:0,sword:1,eyes:'stare'};
const tramp=(k,each=7)=>{const q=k/each*Math.PI,l=Math.sin(q);return{legs:[Math.max(0,l)*17,Math.max(0,-l)*17],near:20-l*26,far:-14-l*26,y:Math.abs(l)*3,nod:l*2,key:k*15}};
const N_HIT={dx:6,tilt:7,eyes:'hurt',jaw:7,nod:16,head:[9,-11],coil:6,near:60,far:-60};
MONSTERS.nut=boss4(p=>nutcracker({...p,y:0}),N0,{
  arrive:[[(k,u)=>({...tramp(k),dx:84*(1-(Math.floor(u*6)+Math.pow((u*6)%1,.6))/6*(u<1?1:1)),...(u===1?{dx:0}:{})}),42],[{legs:[0,19],near:60,y:2},4,2],[{sq:3},3,1,'in'],[{near:136,nod:-3,key:60},5,3,'back'],[k=>({near:136,jaw:k%5<2?6:0,nod:-3,key:60}),15],[{},5,4]],
  idle:[[(k,u)=>({key:Math.floor(k/4)*30,nod:k%32<16?-3:3,head:[k%32<16?-1:1,k%16<2?1:0],jaw:k>52&&k<62&&k%4<2?5:0,near:20+Math.sin(u*TAU_)*3}),64,2]],
  bite:[[(k,u)=>({sq:5*u,head:[7*u+wob(k,.7),7*u],nod:10*u,jaw:u>.6?5:0,key:k*k*5,eyes:'angry',coil:1}),15,3],[{head:[-102,22],jaw:11,eyes:'angry',coil:2,dx:-4},3,3,'in'],[k=>({head:[-104+wob(k,1),25],jaw:k<2?0:0,eyes:'angry',coil:2,dx:-4}),6],[{head:[16,-9],nod:14,eyes:'wide',coil:7,dx:3},5,5,'in'],[(k,u)=>({head:[Math.sin(k*1.4)*11*(1-u),-7*(1-u)],nod:Math.sin(k*1.4)*12*(1-u),eyes:'wide',coil:5*(1-u),jaw:k%4<2?3:0}),16],[{},3,3]],
  walnuts:[[{far:-160,eyes:'angry',nod:4,jaw:10,head:[0,-4]},7,4],...[0,1,2,3,4].flatMap(i=>[[{jaw:0,nod:-9,head:[-5,4],eyes:'angry',sq:2,key:i*90+30},2,1],[{jaw:11,nod:8,head:[4,-3],eyes:'angry',dx:2+i,key:i*90+75},4,2]]),[{eyes:'stare',near:60,far:-60},6,3],[{},4,4]],
  hurt:[[N_HIT,6,1],[{head:[-7,-5],coil:-5,nod:-10,eyes:'wide'},4,2],[{},4,3]],
  escape:[[{...N_HIT,keyOn:0},5,1],[{keyOn:0,head:[2,-18],coil:3,eyes:'wide',jaw:8,nod:0},4,3,'back'],[k=>({keyOn:0,head:[2,-18+wob(k,1)],coil:3,eyes:'wide',jaw:8}),8],[{keyOn:0,head:[5,0],tilt:9,eyes:'wide',near:80,far:-80},4,3],[(k,u)=>({keyOn:0,...tramp(k,2),near:150+wob(k>>1,22),far:-150+wob(k>>1,22),jaw:k%4<2?8:3,tilt:10,eyes:'wide',dx:Math.pow(u,1.5)*112}),26]]
},{hits:{bite:18,walnuts:17},shake:{arrive:49,bite:18},gone:47});

const O0={dx:0,up:0,ox:0,wing:0,flap:0,head:[0,0],turn:0,beak:0,puff:0,drop:[0,0],specs:0,lean:0,crouch:0,book:0,glow:0,books:2,eyes:'calm',size:1},O_HIT={puff:6,specs:3,eyes:'hurt',turn:18,beak:4,wing:.45,flap:30,head:[5,-2],lean:5};
MONSTERS.owl=boss4(owl,O0,{
  arrive:[[(k,u)=>({up:200,drop:[110*(1-u*u),200]}),7],[(k,u)=>({up:200,drop:[0,110*(1-u*u)]}),7],[(k,u)=>({wing:1,flap:Math.sin(k*1.1)*34,ox:74*(1-u),up:64*(1-u)+Math.sin(u*3.14)*9,lean:9*(1-u),eyes:'wide',size:.7}),20],[{crouch:6,wing:.75,flap:25,eyes:'shut'},3,1],[{wing:0,eyes:'shut'},5,5],[k=>({puff:k%2?5:3,eyes:'shut',turn:wob(k,4)}),6],[{head:[0,-3],specs:-1,eyes:'wide'},9,2],[{},4,4]],
  idle:[[(k,u)=>{const q=k<34?0:k<66?1:-.6;return{turn:q*17,head:[q*2,Math.sin(u*TAU_*2)*.8],eyes:[8,9,52,53,56,57].includes(k)?'shut':'calm',puff:Math.sin(u*TAU_*2)*.7}},92,4]],
  feathers:[[k=>({wing:1,flap:30+wob(k,2),up:9,eyes:'glare',lean:6,head:[3,0],size:.9}),13,5],[{wing:1,flap:-62,up:5,lean:-9,eyes:'glare',beak:5,head:[-7,4]},4,2,'in'],[{wing:1,flap:26,up:10,eyes:'glare',lean:5},5,4],[{wing:1,flap:-62,up:5,lean:-9,eyes:'glare',beak:5,head:[-7,4]},8,2,'in'],[{wing:.5,flap:10,crouch:3},3,3],[{},6,5]],
  lecture:[[{book:1,eyes:'shut',head:[-3,3]},7,3],[(k,u)=>({book:1,glow:1,up:Math.sin(Math.min(1,u*2)*1.57)*7,beak:k%6<3?3:0,head:[-3,Math.sin(k*.5)]}),24],[{book:1,glow:1,wing:.9,flap:38,up:12,eyes:'glare',beak:4,turn:-8},5,3],[{book:1,wing:.9,flap:-50,up:5,eyes:'glare',beak:5,lean:-7},11,2,'in'],[{eyes:'shut',head:[0,-2]},7,4],[{},4,3]],
  hurt:[[O_HIT,6,1],[{puff:3,specs:2,eyes:'wide',turn:-7},5,3],[{},4,4]],
  escape:[[O_HIT,5,1],[{puff:4,specs:3,eyes:'wide',wing:.2},9,3],[{book:1,eyes:'glare',specs:0,head:[0,-3]},8,4],[{book:1,crouch:5,wing:.8,flap:30,eyes:'shut'},4,3],[(k,u)=>({book:1,eyes:'shut',wing:1,flap:Math.sin(k*1.3)*40,ox:u*u*70,up:u*96+Math.sin(k*1.3)*4,lean:8*u,size:.5,drop:[-Math.max(0,u-.45)*30,-Math.max(0,u-.2)*30]}),25]]
},{hits:{feathers:20,lecture:39},shake:{arrive:7,lecture:39},gone:51});

const D0={w:0,head:[0,0],ha:0,jaw:0,mane:1,glow:0,rise:0,s:1,len:1,path:null,eyes:'on',size:1};
const away={size:.01};
MONSTERS.dragon=boss4(dragon,D0,{
  arrive:[[{rise:140,...away},8],[(k,u)=>({path:'fly',s:u*2.05,w:k*.35,mane:1.5,jaw:u<.5?0:6,...away}),34],[(k,u)=>({rise:130*Math.pow(1-u,2),head:[0,-6*u],ha:14,w:k*.3,mane:1.5}),10],[k=>({head:[-7,-2],ha:-5,jaw:11+k%2,mane:2+.2*(k%3),w:3+k*.35,glow:k%4<2?1:0}),16,3],[{w:TAU_},6,6]],
  idle:[[(k,u)=>({w:u*TAU_,head:[Math.sin(u*TAU_)*3,Math.sin(u*TAU_+1)*2.4],ha:Math.sin(u*TAU_+.6)*3,eyes:k>30&&k<34?'shut':'on',mane:1+.12*Math.sin(u*TAU_*2)}),66]],
  aurora:[[k=>({head:[27,-12],ha:17,jaw:k>7?4:0,mane:1.4+k*.07,w:k*.25,glow:k>8&&k%3?1:0}),17,7],[k=>({head:[-13+wob(k,.8),13],ha:-11,jaw:12+k%2,glow:1,mane:2.3,w:4+k*.5}),21,3,'in'],[{head:[6,0],ha:4,w:TAU_*2},5,4],[{w:TAU_*2},6,6]],
  dive:[[{head:[10,-12],ha:12,jaw:5,mane:1.6},6,4],[(k,u)=>({rise:135*u*u,head:[-10*u,0],ha:-24*u,mane:1.3}),9],[{rise:140,...away},12],[(k,u)=>({path:'strike',s:.12+u*2.3,w:k*.4,mane:1.8,jaw:10,...away}),21],[(k,u)=>({rise:135*Math.pow(1-u,2),w:k*.3,mane:1.3}),10],[{},5,4]],
  hurt:[[{head:[17,-9],ha:24,jaw:8,eyes:'hurt',mane:.5,w:1},6,1],[{head:[-5,4],ha:-8,w:2},5,3],[{},4,4]],
  escape:[[{head:[17,-9],ha:24,jaw:8,eyes:'hurt',mane:.4},6,1],[{head:[-2,14],ha:-22,eyes:'shut',mane:.8,w:2},15,8],[(k,u)=>({rise:135*u*u,head:[-2,14-10*u],ha:-22+30*u,mane:1.2,w:2+k*.3}),9],[(k,u)=>({path:'soar',s:u*2.1,w:k*.4,mane:2.1,...away}),32]]
},{hits:{aurora:20,dive:31},shake:{arrive:44,dive:29},gone:74});

// ---- what the moves throw about. p paints a point; F holds the stage's own effects (puff, star, bits, ring, glint, crack).
const BC={snow:['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],gold:['#b5651d','#ffb52e','#ffe27a','#ffffff'],nut:NUT_C.walnut,aur:['#7a5cf0','#5cc8ff','#42f0d8','#ffffff']},GY=94,HX=36;
const LETTER={E:['#####','##...','####.','##...','#####'],I:['####','.##.','.##.','.##.','####'],G:['.####','##...','##.##','##..#','.####'],O:['.###.','##.##','##.##','##.##','.###.'],A:['.###.','##.##','#####','##.##','##.##'],B:['####.','##.##','####.','##.##','####.'],C:['.####','##...','##...','##...','.####'],Z:['#####','..##.','.##..','##...','#####'],z:['###','.#.','###']};
function glyph(p,ch,x,y,c,z=1,edge='#1a1440'){const f=LETTER[ch],W=f[0].length*z,H=f.length*z,X=Math.round(x-W/2),Y=Math.round(y-H/2),d=[];f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')for(let a=0;a<z;a++)for(let b=0;b<z;b++)d.push([X+i*z+a,Y+j*z+b,j])}));if(edge)for(const[a,b]of d)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])p(a+i,b+j,edge);for(const[a,b,j]of d)p(a,b,j<2?'#ffffff':c)}
function feather(p,x,y,a,l=8,c=['#8ea4d4','#dfe9fb','#ffffff']){const u=Math.cos(a),v=Math.sin(a);for(let i=0;i<=l;i++){const w=Math.sin(i/l*3.1)*1.7;for(let j=-w;j<=w;j+=.8)p(x+u*i-v*j,y+v*i+u*j,c[j<-.5?2:j<.6?1:0])}}
const fall=(p,k,x,y,n,seed,life=34)=>{for(let i=0;i<n;i++){const r=j=>fxRand(i+seed*31,j),u=k-r(5)*3;if(u<0||u>life+r(6)*12)continue;const b=Math.min(1,u/6),X=x+(r(1)-.5)*74*b+Math.sin(u*.28+i)*5,Y=y-r(2)*36*b+Math.max(0,u-5)*(.9+r(3)*.7);if(Y<GY+4)feather(p,X,Y,Math.sin(u*.28+i)*.8+(r(4)>.5?0:3.1),5+r(7)*4)}};
const BOSS_BACK={dragon(p,mv,k,t){ // northern lights hang over his whole fight
  const on=mv==='arrive'?Math.min(1,k/26):1,bye=mv==='escape'?(k-42)/32:0,hot=mv==='aurora'&&k>6&&k<40?1.6:mv==='arrive'&&k>50&&k<70?1.5:1;
  for(const[l,y0,s]of[[0,16,.011],[1,30,.017]])for(let x=0;x<200*on;x++){const y=y0+Math.sin(x*.045+t*.03+l*2)*7+Math.sin(x*.11-t*.045)*3,h=(10+8*Math.sin(x*.21+t*.06+l)+5*Math.sin(x*.55-t*.1))*hot;if(h<2||fxRand(x,l)<bye)continue;const c=auroraAt(((x*.004+t*s*.35+l*.4)%1+1)%1);for(let d=0;d<h;d++){const q=d/h;if(q<.28||q<.62&&(x+d)%2===0||(x%3===0&&d%2===0))p(x,y-d,c)}p(x,y+1,'#d8fff4')}}};
const BOSS_FX={
  yeti(p,mv,k,F){const{puff,star,bits,ring,crack}=F,x=MON_AT_+4,zzz=(X,Y,n)=>{for(let i=0;i<n;i++){const u=((k+i*9)%27)/27;glyph(p,u<.4?'z':'Z',X+u*15+Math.sin(u*7)*3,Y-u*24,'#a9d8ff')}};
    if(mv==='arrive'){for(let i=0;i<10;i++)puff(p,k-i*2,x+100-i*13,GY,7,BC.snow,i);ring(p,k-20,x-14,GY+2,18,62,BC.snow,.22,9);bits(p,k-20,x-20,GY-8,24,BC.snow,{sp:4,up:2.4,seed:3});if(k>32&&k<50)zzz(x+22,GY-62,2)}
    if(mv==='idle'&&k%78>18&&k%78<56)zzz(x+22,GY-62,2);
    if(mv==='pillow'){puff(p,k-13,x+6,GY,10);const X=HX+14;ring(p,k-20,X,GY+2,12,74,BC.snow,.22,10);star(p,k-20,X,GY-18,17,BC.snow);for(const s of[-1,1])puff(p,k-20,X+s*26,GY,11,BC.snow,s+5);bits(p,k-20,X,GY-14,16,BC.snow,{sp:4,seed:8});fall(p,k-20,X+6,GY-20,26,4)}
    if(mv==='roll'){if(k>=4&&k<19)for(let i=0;i<4;i++)bits(p,(k*1.0+i*2)%8,x+22,GY-4,9,BC.snow,{sp:3+k*.12,up:1.6,seed:i+k,life:8});for(let i=0;i<7;i++)puff(p,k-19-i,x+10-i*14,GY,8+i*.6,BC.snow,i);star(p,k-26,HX+20,GY-22,18,BC.snow);bits(p,k-26,HX+18,GY-16,34,BC.snow,{sp:4.6,up:2.6,seed:6,life:14});ring(p,k-26,HX+14,GY+2,10,58,BC.snow,.22,9);puff(p,k-39,x,GY,16);ring(p,k-39,x,GY+2,26,66,BC.snow,.22,8)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<30)fall(p,k,x-16,GY-40,7,9,18);
    if(mv==='escape'){if(k>17)zzz(k>46?x-4+Math.max(0,(k-46)/24)**2*118:x-20,GY-60,k>46?3:2);puff(p,k-39,x,GY,12);for(let i=0;i<8;i++)puff(p,k-48-i*3,x-20+i*i*1.6,GY,7,BC.snow,i)}},
  nut(p,mv,k,F){const{puff,star,bits,ring,crack}=F,x=MON_AT_+6,key=(X,Y,a)=>{const c=NUT_C.gold,q=Math.cos(a),z=Math.sin(a);for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){const d1=Math.hypot(i-q*5,j-z*5),d2=Math.hypot(i+q*5,j+z*5),d=Math.min(d1,d2);if(d<5.6&&d>1.6||Math.hypot(i,j)<3)p(X+i,Y+j,d>4.7&&Math.hypot(i,j)>3?'#4a2410':c[i+j<-3?3:i+j<4?2:1])}},walnut=(X,Y,a,c=NUT_C.walnut)=>{for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++){const d=Math.hypot(i/5,j/4);if(d>1.06)continue;const s=i*Math.cos(a)+j*Math.sin(a);p(X+i,Y+j,d>.86?'#2c150a':Math.abs(s)<.7?c[0]:(i*3+j*5)%7===0?c[1]:c[i+j<-2?3:2])}};
    if(mv==='arrive'){for(let i=0;i<6;i++)puff(p,k-7-i*7,x+72-i*14,GY,6,BC.snow,i);ring(p,k-49,x,GY+2,16,64,BC.snow,.22,9);for(const s of[-1,1])puff(p,k-49,x+s*24,GY,9,BC.snow,s+3);star(p,k-54,x-30,GY-66,8,BC.gold)}
    if(mv==='bite'){const X=HX+14,Y=GY-32;if(k>=4&&k<15&&k%2)for(let i=0;i<5;i++){const a=fxRand(i,k)*6.3;for(let q=5;q<9;q++)p(x+32+Math.cos(a)*q,GY-34+Math.sin(a)*q,'#ffe27a')}if(k>=15&&k<18)for(let i=0;i<9;i++)for(let q=0;q<26;q++)p(x-20-(k-15)*26+q,GY-70+i*8,q<14?'#ffffff':'#a9cdf2');star(p,k-18,X-2,Y,19,BC.gold);bits(p,k-18,X,Y,26,BC.gold,{sp:4.2,seed:5});ring(p,k-18,X,Y,8,40,BC.gold,.9,7);star(p,k-29,x-4,GY-46,10,BC.gold)}
    if(mv==='walnuts'){if(k<8)walnut(x-14+Math.max(0,4-k)*5,GY-57-Math.sin(Math.min(1,k/7)*3.1)*12,k*.8);for(let i=0;i<5;i++){const go=7+i*6+2,u=(k-go)/7,y1=GY-34+(i*13%22);bits(p,k-go,x-24,GY-50,9,BC.nut,{sp:2.6,up:1.4,seed:i,life:10});if(u>=0&&u<1){const X=x-26-u*(x-30-HX-8),Y=GY-52+(y1-GY+52)*u-Math.sin(u*3.14)*(6+i%3*5);for(let q=2;q<13;q+=2)p(X+q*1.5,Y-q*.25,'#ffe2b0');walnut(X,Y,k*1.1+i)}star(p,k-go-7,HX+10,y1,10,BC.gold);bits(p,k-go-7,HX+10,y1,11,BC.nut,{sp:3,up:1.8,seed:20+i,life:12})}}
    if(mv==='hurt'||mv==='stun')bits(p,k,x-16,GY-44,13,BC.gold,{sp:3,seed:2});
    if(mv==='escape'){bits(p,k,x+20,GY-40,18,BC.gold,{sp:3.6,seed:3});if(k<50){const u=k/13,gy=GY-8;key(x+32+(k<13?u*14:14+(k-13)*(k<20?.5:2.1)-(k<20?0:5)),k<13?GY-34-Math.sin(u*3.14)*34+u*(gy-GY+34):gy-Math.abs(Math.sin((k-13)*.4))*7*Math.max(0,1-(k-13)/16),k*.5)}for(let i=0;i<9;i++)puff(p,k-22-i*3,x-8+i*i*1.2,GY,7,BC.snow,i)}},
  owl(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=MON_AT_+4;
    if(mv==='arrive'){for(const t of[7,14]){puff(p,k-t,x-28,GY-(t>7?6:0),9,BC.snow,t);puff(p,k-t,x+28,GY-(t>7?6:0),9,BC.snow,t+2);bits(p,k-t,x,GY-6,14,BC.snow,{sp:3.4,up:1.8,seed:t,life:10})}fall(p,k-34,x,GY-40,9,2,22);glint(p,k-50,x-14,GY-62,6)}
    if(mv==='feathers'){for(const[t,n]of[[14,0],[24,1]]){for(let i=0;i<13;i++){const go=t+(i%4)*.8,u=(k-go)/6,y0=GY-74+fxRand(i,n)*50,y1=GY-44+fxRand(i,n+3)*46,x1=HX+18-fxRand(i,n+5)*26;if(u<0)continue;if(u<1){const X=x-26-(x-26-x1)*u,Y=y0+(y1-y0)*u,a=Math.atan2(y1-y0,x1-x+26);feather(p,X,Y,a+3.1416,12,['#6478b4','#c4d4f2','#ffffff']);for(let q=13;q<27;q+=2)p(X-Math.cos(a)*q,Y-Math.sin(a)*q,'#a9cdf2')}else if(y1>GY-12&&k-go<24)feather(p,x1,GY+2,-1.1+fxRand(i,8)*.5,11)}star(p,k-t-6,HX+8,GY-26,14,BC.snow);bits(p,k-t-6,HX+8,GY-24,14,BC.snow,{sp:3.4,seed:t});for(let i=0;i<5;i++){const u=(k-t)/5;if(u>=0&&u<1)for(let q=0;q<22;q++)p(x-34-u*70+q,GY-68+i*14+Math.sin(q*.2)*3,q<9?'#ffffff':'#b9d6f6')}}fall(p,k-24,x-8,GY-40,8,6,22)}
    if(mv==='lecture'){const W='EIGOABC',cx=HX+4,cy=GY-66;
      if(k>=7&&k<48)for(let i=0;i<14;i++){const u=((k*.08+i*.0714)%1);if(k<40)p(x-40+fxRand(i)*24-u*4,GY-32-u*26,u<.5?'#ffffff':'#ffe27a')}
      for(let i=0;i<7;i++){const go=9+i*2.2,u=Math.min(1,(k-go)/11);if(k<go)continue;const a=i/7*TAU_+k*.17,R=24,hold=36;let X,Y;const tx=cx+Math.cos(a)*R,ty=cy+Math.sin(a)*R*.42;
        if(k<hold){const e=1-(1-u)**2;X=x-30+(tx-x+30)*e;Y=GY-36+(ty-GY+36)*e-Math.sin(u*3.14)*22}else{const v=(k-hold)/3;if(v>=1)continue;const a0=i/7*TAU_+hold*.17;X=cx+Math.cos(a0)*R*(1-v*.7);Y=cy+Math.sin(a0)*R*.42+v*v*44}
        glyph(p,W[i],X,Y,['#ffe27a','#8fe6e0','#ff9aa8'][i%3],2)}
      star(p,k-39,cx,GY-24,21,BC.gold);ring(p,k-39,cx,GY+2,10,64,BC.gold,.24,10);bits(p,k-39,cx,GY-20,36,BC.gold,{sp:4.8,up:2.4,seed:7,life:15});for(let i=0;i<7;i++){const u=k-39;if(u>=0&&u<13&&!(u>9&&u%2))glyph(p,W[i],cx+(i-3)*u*1.6,GY-22-Math.sin(Math.min(1,u/13)*3.14)*(16+i%3*7)+u*.9,['#ffe27a','#8fe6e0','#ff9aa8'][i%3])}}
    if(mv==='hurt'||mv==='stun')fall(p,k,x-10,GY-46,12,3,18);
    if(mv==='escape'){fall(p,k,x-10,GY-46,14,3,20);puff(p,k-26,x,GY-8,11);fall(p,k-28,x+10,GY-52,12,7,30);for(const s of[-1,1])puff(p,k-36,x+s*22,GY,9,BC.snow,s+6)}},
  dragon(p,mv,k,F){const{puff,star,bits,ring,crack}=F,x=MON_AT_+8,burst=(t,X,n=26,r=13)=>{puff(p,k-t,X-12,GY,r,BC.snow,t);puff(p,k-t,X+12,GY,r,BC.snow,t+3);bits(p,k-t,X,GY-4,n,BC.snow,{sp:4.6,up:3.4,seed:t,life:15})};
    if(mv==='arrive'){burst(9,x+40);burst(43,x,34,15);ring(p,k-43,x,GY+2,18,74,BC.snow,.22,10);for(const t of[53,58,63]){const u=k-t;if(u>=0&&u<9)for(let a=110;a<250;a+=1.3){if(u>4&&fxRand(Math.floor(a/7),t)<(u-4)*.2)continue;const q=a*Math.PI/180,R=12+u*9;for(let w=0;w<2;w++)p(x-60+Math.cos(q)*(R+w),GY-48+Math.sin(q)*(R+w),auroraAt(u/9))}}}
    if(mv==='aurora'){const mx=x-70,my=GY-38;
      if(k>=3&&k<17)for(let i=0;i<30;i++){const u=(k*.1+i*.0333)%1,a=i*2.4,R=52*(1-u)+3,X=x-28+Math.cos(a)*R,Y=GY-64+Math.sin(a)*R*.8;for(let q=0;q<3;q++)p(X+Math.cos(a)*q,Y+Math.sin(a)*q,auroraAt(u))}
      if(k>=19&&k<39){const on=Math.min(1,(k-18)/2.2),off=k>34?(k-34)/5:0;for(let d=0;d<104*on;d++){const u=d/104,X=mx-d,cy=my+u*25+Math.sin(d*.11-k*.9)*2.4*u,w=(4+u*19)*(1-off)+Math.sin(d*.3-k*1.3)*1.6;for(let b=-w;b<=w;b++){const v=b/w,Y=cy+b;if(Y>GY+3)continue;const e=Math.abs(v),n=Math.sin(d*.17-k*1.1+b*.35);if(e>.8&&n<.1)continue;p(X,Y,e<.2+n*.07?'#ffffff':e<.42+n*.1?'#d8fff4':auroraAt(((v*.5+.5)*.85+n*.09+1)%1))}}
        if(k>=20&&k%4===0)star(p,1,HX+8,GY-18,13,BC.aur);for(let i=0;i<3;i++)bits(p,(k+i*3)%9,HX+4,GY-8,9,BC.aur,{sp:3.4,up:2.4,seed:i+(k/9|0)*3,life:9})}}
    if(mv==='dive'){burst(13,x,30,14);if(k>=14&&k<29){const u=(k-14)/13;for(let i=0;i<6;i++){const X=x-14-Math.min(1,u)*(x-14-HX-34)+i*11,h=9-i*1.4;if(X<x)for(let a=-9;a<=9;a++)for(let b=0;b<h*(1-(a/9)**2);b++)p(X+a,GY+1-b,b>h*(1-(a/9)**2)-2?'#ffffff':a<0?'#eaf4ff':'#b9cdf0')}bits(p,k%6,x-18-Math.min(1,u)*(x-14-HX-34),GY-8,12,BC.snow,{sp:3,up:2,seed:k,life:7});if(k>22)for(let i=0;i<40;i+=3)p(HX+18+i+k%2,GY+5,'#42f0d8')}
      burst(29,HX+38,40,17);star(p,k-31,HX+22,GY-26,18,BC.aur);ring(p,k-29,HX+36,GY+2,12,70,BC.aur,.22,10);burst(39,HX-26,24,12);burst(50,x,28,14)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<12)bits(p,k,x-40,GY-50,20,BC.aur,{sp:3.4,seed:2});
    if(mv==='escape'){burst(29,x,30,14);if(k>34&&k<76)for(let i=0;i<44;i++){const u=(k-34-fxRand(i,1)*20)/20;if(u<0||u>1)continue;p(x-60+fxRand(i,2)*90+Math.sin(u*6+i)*4,10+fxRand(i,3)*30+u*58,u>.7&&k%2?null:auroraAt(fxRand(i,4)))}}}
};
const MON_AT_=146;
if(typeof module!=='undefined')module.exports={yeti,nutcracker,owl,dragon,Y_UP,BOSS_FX,BOSS_BACK,BOSS_BOX,BG_,BX,pxPoly,bossSheet,rad,clipGround,tween,wob,smooth,TAU_,boss4,BC,GY,HX,LETTER,glyph,feather,fall,MON_AT_,auroraAt:typeof auroraAt!=='undefined'?auroraAt:null};
