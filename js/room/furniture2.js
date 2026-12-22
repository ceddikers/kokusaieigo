'use strict';
// room pieces, second collection (see js/room-more.js): corners
// (swing, carbed, ramen, igloo, canopy, onsen, treehouse, pirateship, rocket, dragonthrone)
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.round,F=Math.floor,abs=Math.abs;
  // colours of their own, dark to light
  const VELVET=['#6e1230','#a81e42','#d93a5c','#ff7d92'],ROSE=['#a83a68','#dd6c94','#f7a1ba','#ffd9e2'],MINT=['#2f7f74','#57b8a2','#8fe0c4','#d6fbe8'],
    CREAM=['#c8a57e','#ecd3ae','#fff1d8','#ffffff'],INK=['#14121c','#221e2c','#3a3548','#5d566e'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],
    OBS=['#17132a','#2b2547','#483e70','#7c6fb0'],MEMB=['#4a1030','#7a1b3c','#ad2f48','#e05a5c'],LEAF=['#1f5a3c','#35824a','#5cb05a','#a6dc78'],
    ICE=['#7da5d8','#b1d1f0','#dceefc','#ffffff'],WATER=['#2f8d9e','#52b9c2','#8bdedb','#dcfcf4'],SEA=['#1d4f8c','#2f7cc0','#5cb0e6','#c2ecff'],
    ROCK=['#4b4c66','#72758f','#9da2b8','#cdd3e2'],SOIL=['#5a3a2a','#84573a','#ad7c50','#d8ab78'],YUZU=['#c88a10','#f0bd28','#ffe05a','#fff7b4'];
  const FIRE=['#d9431c','#ff8a2a','#ffc93e','#fff4bc'],rnd=(a,b=0,c=7)=>SquareArt.rand(a,b,c);

  // ---- tools, also for js/room/lights2.js ----
  // every pixel of a box where f(x,y) gives a colour
  const fill=(S,x0,y0,x1,y1,f,sep)=>{const o=[];for(let y=F(y0);y<=y1;y++)for(let x=F(x0);x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return S.part(o,sep)};
  // the inside of a polygon; f is a colour or f(x,y)
  const poly=(S,P,f,sep)=>{const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);return fill(S,Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),(x,y)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)k=!k}return k?typeof f==='string'?f:f(x,y):null},sep)};
  const dots=(S,c,...p)=>S.part(p.map(([x,y])=>[x,y,c]));
  // pixels in the air (steam, sparks, twinkles): laid on last, without the dark outline things have
  // (under: only where nothing else is)
  const air=(S,pts,under)=>{const d=S.done;S.done=()=>{const g=d();for(const[x,y,c]of pts){const X=R(x),Y=R(y);if(c&&!(under&&g[Y]&&g[Y][X])&&Y>1&&Y<S.H-1&&X>0&&X<S.W-1)g[Y][X]=c}return g};return S};
  const twinkle=(S,x,y,n,c='#ffe89a')=>air(S,n===0?[[x,y,c]]:n===1?[[x,y,'#ffffff'],[x-1,y,c],[x+1,y,c],[x,y-1,c],[x,y+1,c]]:[[x,y,'#ffffff'],[x-1,y,'#ffffff'],[x+1,y,'#ffffff'],[x,y-1,'#ffffff'],[x,y+1,'#ffffff'],[x-2,y,c],[x+2,y,c],[x,y-2,c],[x,y+2,c]]);
  // a flame standing on (x,y), f of n pictures
  const flame=(S,x,y,w,h,f,n=4,seed=0,r=FIRE)=>{const a=f/n*2*PI+seed,H=h*(1+.13*sin(a*1)),o=[];
    for(let j=0;j<H;j++){const t=j/H,hw=Math.max(.5,w/2*(t<.3?.72+t*.93:Math.pow((1-t)/.7,.8))),cx=x+sin(a-t*3.4)*t*w*.26;
      for(let i=Math.ceil(cx-hw);i<=cx+hw;i++){const d=abs(i-cx)/hw,q=d*d*.75+t*.95;o.push([i,y-j,r[q<.34?3:q<.72?2:q<1.02?1:0]])}}
    return S.part(o,1)};
  // steam: soft wisps that rise, curl and fade; the last picture leads into the first
  const steam=(S,x,y,h,f,n,seed=0)=>{const o=[];for(let k=0;k<3;k++){const t=(f/n+k/3)%1,X=x+sin(t*6+seed+k)*2.6,Y=y-t*h,c=t<.35?'#ffffff':t<.7?'#e6eefb':'#c4d2ec';
      for(const[a,b]of t<.2?[[0,0],[1,0],[0,-1]]:t<.55?[[0,0],[1,0],[-1,1],[0,1],[1,-1],[0,-1]]:t<.8?[[0,0],[1,-1],[-1,1]]:[[0,0]])o.push([X+a,Y+b,c])}return air(S,o)};
  // one bent rod through all the points
  const tube=(S,P,w,r)=>{const T=pxSheet(S.W,S.H),o=[];for(let i=1;i<P.length;i++)T.limb(P[i-1],P[i],w,w,r);T.g.forEach((q,y)=>q.forEach((c,x)=>c&&o.push([x,y,c])));return S.part(o,1)};
  // a leafy mass: round shapes with lighter and darker tufts
  const leafy=(S,l,sep=1)=>S.blob(l,sep,(x,y,t)=>{const v=rnd(x>>1,y>>1,3);return l[0][4][Math.max(0,Math.min(3,t+(v>.8?1:v<.2?-1:0)))]});
  // a flapping flag from a pole at (x,y): f of n
  const pennant=(S,x,y,w,h,f,n,paint)=>{const o=[];for(let i=0;i<w;i++){const d=R(sin(i*.55-f/n*2*PI)*1.3*Math.min(1,i/4)),k=cos(i*.55-f/n*2*PI);for(let j=0;j<h;j++)o.push([x+i,y+j+d,paint(i,j,k)])}return S.part(o,1)};
  HOME_MORE.tools={fill,poly,dots,air,tube,twinkle,flame,steam,leafy,FIRE,rnd};

  // ---- a garden swing for two under a striped awning, with roses climbing the posts
  FR.swing=6;TOY.swing='sparkle';
  art.swing=[96,86,(S,X,G,room,K)=>{
    const{box}=K,d=sin(K.f/6*2*PI)*4,bx=X+R(d),by=-R(abs(d)*.2),PW=['#8a7f94','#c9c2cf','#f2edf0','#ffffff'],ROPE=['#8a6a46','#c49a68','#e2c08a','#f4dcae'];
    for(const s of[-1,1])S.limb([X+s*32,G-3],[X+s*36,G-62],3.4,3,['#6d6379','#a49bb0','#cfc8d6','#e6e0ea'],1);
    S.limb([X-40,G-62],[X+40,G-62],4,4,PW,1);
    // the bench on its ropes
    for(const s of[-1,1])S.limb([X+s*24,G-61],[bx+s*25,G-35+by],1.2,1.2,ROPE).limb([X+s*24,G-61],[bx+s*28,G-19+by],1.2,1.2,ROPE);
    S.part(box(bx-26,G-39+by,53,4,K.C.wood),1).part(box(bx-26,G-25+by,53,3,K.C.wood),1);
    for(let i=0;i<9;i++)S.part(box(bx-25+i*6,G-36+by,4,12,K.C.wood),1);
    S.part(['.xx.xx.','xxxxxxx','xxxxxxx','.xxxxx.','..xxx..','...x...'].flatMap((r,j)=>[...r].flatMap((c,i)=>c==='x'?[[bx-3+i,G-35+by+j,ROSE[j<2&&i<3?3:j<4?2:1]]]:[])),1);
    S.part(box(bx-29,G-21+by,59,6,K.C.wood),1).part(Array.from({length:57},(_,i)=>[bx-28+i,G-18+by,K.C.wood[1]]));
    S.blob([[bx-15,G-26+by,8.5,6,MINT]],1).blob([[bx+16,G-26+by,8.5,6,ROSE]],1);
    dots(S,'#ffffff',[bx-18,G-28+by],[bx-13,G-25+by],[bx-11,G-28+by],[bx+13,G-28+by],[bx+18,G-25+by],[bx+20,G-28+by]);
    for(const s of[-1,1])S.limb([X+s*43,G-2],[X+s*36,G-62],4,3.6,PW,1).part(box(X+s*43-4,G-4,8,4,K.C.stone),1);
    // the awning: stripes with a scalloped edge
    fill(S,X-45,G-80,X+45,G-58,(x,y)=>{const j=y-(G-80),w=36+j*.62,u=(x-X)/w;if(abs(u)>1)return null;const st=F((u+1)*5.5),low=16+sin(((u+1)*5.5%1)*PI)*4;if(j>low)return null;const r=st%2?PW:MINT;return r[j<2?3:j>low-1.4?0:j>14?1:2]},1);
    S.part(Array.from({length:85},(_,i)=>[X-42+i,G-66,'#4f9f90']).filter((_,i)=>i%2));
    // roses up both posts and along the front
    for(const[a,b,c]of[[-41,-12,0],[-43,-20,1],[-38,-29,0],[-41,-37,1],[-36,-46,0],[-39,-53,1],[41,-9,1],[43,-17,0],[39,-27,1],[40,-36,0],[36,-45,1],[39,-52,0]]){leafy(S,[[X+a,G+b,3.6,3,LEAF]]);S.blob([[X+a+(c?1.5:-1.5),G+b-1,2,2,c?VELVET:ROSE]],1);dots(S,'#fff0b0',[X+a+(c?1:-2),G+b-2])}
    for(const s of[-1,1])S.blob([[X+s*44,G-60,1.6,1.6,K.C.gold]],1);
  }];

  // ---- a racing car to sleep in
  FR.carbed=4;TOY.carbed='engine';GLOW.carbed={c:'#fff0b0',y:18,r:12};
  art.carbed=[110,52,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,RED=['#8c1a2a','#c92a34','#f04a44','#ff9a80'];
    // the wing at the back, and the seat back with its headrest
    S.limb([X-41,G-22],[X-44,G-35],2.4,2.4,STEEL,1).limb([X-35,G-22],[X-38,G-35],2.4,2.4,STEEL,1);
    poly(S,[[X-52,G-41],[X-29,G-38],[X-29,G-34],[X-52,G-36]],(x,y)=>RED[y<G-39+(x-X+52)*.12?3:2],1);S.part(box(X-53,G-43,3,10,C.gold),1);
    S.blob([[X-27,G-28,6,9,VELVET],[X-26,G-35,4.5,4,VELVET,2]],1);
    // mattress, pillow and a blanket of chequered flags
    S.part(box(X-26,G-23,42,6,WHITE),1).blob([[X-17,G-25,8,5,WHITE]],1);
    fill(S,X-9,G-27,X+15,G-16,(x,y)=>y<G-26+abs(x-X-3)*.1?null:((x-X+90)>>2)+((y-G+80)>>2)&1?(y<G-23?'#5a7cc0':'#3b5596'):(y<G-23?'#ffffff':'#dfe6f4'),1);
    S.part(box(X-10,G-28,4,12,C.gold),1);
    // the windscreen
    poly(S,[[X+12,G-18],[X+18,G-31],[X+26,G-18]],(x,y)=>(x+y-X-G+100)%8<3?'#ffffff':x>X+20?'#57c1f0':'#a6e8ff',1);S.limb([X+12,G-19],[X+18,G-31],1.6,1.6,STEEL,1);
    // the body: a high tail, a dip for the bed, a long sloping bonnet
    const top=x=>{const u=x-X;return u<-44?G-20-(u+52)*.9:u<-30?G-27+(u+44)*.18:u<14?G-20:u<26?G-20-(u-14)*.12:G-21.4+((u-26)/24)**2*8};
    fill(S,X-51,G-30,X+50,G-6,(x,y)=>{const t=top(x),h=y-t;if(h<0)return null;if(y>G-8)return RED[0];if(h<1.4)return RED[3];return RED[h<7?2:y>G-11?0:1]},1);
    // a white line, flames on the bonnet and a star in a circle on the door
    fill(S,X-49,G-14,X+49,G-12,(x,y)=>y===G-12?'#cfd9ea':'#ffffff');
    fill(S,X+6,G-20,X+46,G-13,(x,y)=>{const k=y-G+20,e=X+[20,14,9,15,18,12,17][k];return x>=e&&y>top(x)+1?(x<e+3?'#ff8a2a':x<e+8?'#ffc93e':'#ffe98a'):null});
    S.blob([[X,G-13,7,7,WHITE]],1);
    for(let i=0;i<5;i++){const a=-PI/2+i*PI*2/5;S.limb([X,G-13],[X+cos(a)*4.4,G-13+sin(a)*4.4],2.6,.8,C.blue)}
    // lamps, bumper and exhaust pipes
    S.blob([[X+47,G-14,3.4,3,['#e0a02e','#ffd25e','#fff0b0','#ffffff']]],1).part(box(X+42,G-9,11,3,STEEL),1);
    S.part(box(X-54,G-11,8,3,STEEL),1).part(box(X-51,G-19,3,4,C.gold),1);
    // wheels: tyre, hub, spokes and a glint
    for(const x of[X-31,X+31]){S.blob([[x,G-10,10.4,10.2,INK]],1).blob([[x,G-10,6,6,STEEL]],1);for(let i=0;i<5;i++){const a=i*PI*2/5+.3;S.limb([x,G-10],[x+cos(a)*4.6,G-10+sin(a)*4.6],1.2,1.2,INK)}S.blob([[x,G-10,2,2,C.gold]],1);dots(S,'#8d86a0',[x-6,G-17],[x-7,G-16],[x-5,G-18])}
    const o=[];for(let k=0;k<2;k++){const t=(K.f/4+k/2)%1,x=X-53+t*2,y=G-13-t*12,c=t<.5?'#f3f7fd':'#c4d2ec';for(const[a,b]of t<.3?[[0,0],[1,0]]:[[0,0],[1,0],[0,-1],[1,-1],[-1,0],[0,1]])o.push([x+a,y+b,c])}air(S,o);
  }];

  // ---- a ramen stall on wheels: noren, lanterns, a big pot, a bowl waiting on the counter
  FR.ramen=6;TOY.ramen='bell';GLOW.ramen={c:'#ffc87a',y:46,r:38};
  art.ramen=[118,102,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,W=C.wood;
    for(const s of[-1,1])S.part(box(X+s*42-2,G-76,4,44,W),1);
    // inside: warm light, shelves with bowls and bottles, the cook's pots
    fill(S,X-40,G-74,X+39,G-40,(x,y)=>{const d=Math.hypot((x-X)*.8,y-G+56);return d<17?'#c8743c':d<27?((x+y)&1?'#c8743c':'#9a4f30'):d<34?'#9a4f30':'#6f3527'});
    S.part(box(X-39,G-52,79,2,W));
    for(let i=0;i<5;i++)S.blob([[X-33+i*7,G-54,3,2.4,i%2?C.blue:WHITE]],1);
    for(const[x,r]of[[8,LEAF],[14,VELVET],[20,C.gold],[26,LEAF],[33,C.plum]])S.part(box(X+x,G-58,4,6,r),1).part(box(X+x+1,G-60,2,2,INK));
    S.part(box(X+12,G-48,20,11,STEEL),1).part(box(X+10,G-49,24,3,STEEL),1).limb([X+27,G-49],[X+33,G-57],1.6,1.6,W,1);
    // counter and cart
    S.part(box(X-39,G-33,78,20,W),1);for(let i=0;i<9;i++)S.part(Array.from({length:18},(_,j)=>[X-31+i*8,G-32+j,W[0]]));
    S.part(box(X-39,G-24,78,2,W));
    S.part(box(X-46,G-39,93,6,['#7a4426','#a8683a','#d39a5e','#f2c88a']),1);
    // the menu on the front
    for(let i=0;i<4;i++){S.part(box(X+4+i*8,G-31,6,12,['#cdb58c','#ecd9b4','#fff1d8','#ffffff']),1);for(let j=0;j<4;j++)S.part([[X+6+i*8,G-29+j*2,'#7c2430'],[X+7+i*8,G-29+j*2,j===i%4?'#fff1d8':'#7c2430']])}
    // the wheel, the leg and two stools
    S.blob([[X-27,G-12,12,12,W]],1).blob([[X-27,G-12,8.6,8.6,['#3a1c14','#4a2618','#5c3222','#5c3222']]]);for(let i=0;i<4;i++){const a=i*PI/4+.2;S.limb([X-27-cos(a)*9,G-12-sin(a)*9],[X-27+cos(a)*9,G-12+sin(a)*9],1.8,1.8,W)}S.blob([[X-27,G-12,3,3,C.gold]],1);
    S.part(box(X+34,G-13,4,13,W),1);
    for(const x of[X,X+20]){S.limb([x-5,G-1],[x-3,G-12],2,2,W,1).limb([x+5,G-1],[x+3,G-12],2,2,W,1).part(box(x-4,G-6,9,2,W),1).blob([[x,G-14,8,3.2,VELVET]],1);dots(S,'#ffb0bc',[x-4,G-16],[x-3,G-16],[x-2,G-16])}
    // the bowl: red rim, noodles, egg, a pink swirl, chopsticks; sauce and a cup beside it
    fill(S,X-27,G-48,X-5,G-39,(x,y)=>{const j=y-(G-48),w=11-Math.max(0,j-2)**2*.13;return abs(x-X+16)<=w?(j===3&&(x-X+60)%4<2?'#ffffff':(j<2?'#ffffff':x<X-22?'#ff9a78':x<X-12?'#e4604f':'#b93a3f')):null},1);
    S.blob([[X-16,G-49,9,2.6,['#c98a2c','#eebb4e','#ffdf86','#fff4c8']]],1).blob([[X-20,G-51,3,2.2,WHITE]],1).blob([[X-20,G-51,1.4,1.2,C.gold]]).blob([[X-12,G-51,2.8,2.2,WHITE]],1);
    dots(S,'#ff7fa8',[X-13,G-51],[X-12,G-52],[X-11,G-51],[X-12,G-50]);dots(S,'#5cab6c',[X-16,G-51],[X-15,G-50],[X-17,G-50]);
    S.limb([X-9,G-50],[X-2,G-58],1.1,1.1,W).limb([X-7,G-50],[X,G-57],1.1,1.1,W);
    S.part(box(X+2,G-45,4,6,INK),1).part(box(X+3,G-47,2,2,C.red),1).part(box(X-36,G-44,5,5,C.blue),1);
    // the roof, then the red noren
    poly(S,[[X-41,G-93],[X+42,G-93],[X+53,G-78],[X-52,G-78]],(x,y)=>{const j=y-(G-93),u=(x-X)/(41+j*.75);return j<2?C.blue[3]:F((u+1)*13)!==F((u+1)*13+1/(41+j*.75)*13)?C.blue[0]:j%5===4?C.blue[1]:C.blue[2]},1);
    S.part(box(X-53,G-79,107,4,W),1).part(box(X-43,G-95,86,3,W),1);
    const KANA=[['.xxx.','.....','xxxxx','....x','...x.','.xx..'],['.....','.....','xxxxx','xxxxx','.....','.....'],['...x.','x..x.','.xx..','..xx.','.x..x','x....'],['x....','.x..x','....x','...x.','..x..','xx...']];
    for(let p=0;p<4;p++){const x0=X-39+p*20,sw=sin(K.f/6*2*PI+p*.9)>.4?1:0;fill(S,x0,G-75,x0+18,G-60,(x,y)=>{const j=y-G+75,i=x-x0-(j>9?sw:0);return i<0||i>17?null:j<2?C.red[0]:i===0?C.red[3]:i===17||j>14?C.red[0]:i%6===5?C.red[1]:C.red[2]},1);
      S.part(KANA[p].flatMap((r,j)=>[...r].flatMap((c,i)=>c==='x'?[[x0+4+i*2,G-72+j*2-(j>5?1:0),'#ffffff'],[x0+5+i*2,G-72+j*2,'#ffffff'],[x0+4+i*2,G-71+j*2,'#ffffff'],[x0+5+i*2,G-71+j*2,'#fff0e0']]:[])))}
    // a paper lantern at each end
    for(const s of[-1,1]){const x=X+s*49;S.part(box(x-3,G-75,7,2,INK),1).blob([[x,G-66,6.4,8,['#b5381f','#ee5a2c','#ff8f4a','#ffd9a0']]],1,(q,y,t)=>(y-G+90)%3===0?['#8a2416','#b5381f','#ee5a2c','#ff8f4a'][t]:null).part(box(x-3,G-58,7,2,INK),1);dots(S,'#ffd25e',[x,G-55],[x,G-54]);dots(S,'#fff4d0',[x,G-68],[x-1,G-67],[x,G-67],[x+1,G-67],[x,G-66],[x,G-65],[x-1,G-64],[x+1,G-64])}
    steam(S,X-17,G-53,18,K.f,6,0);steam(S,X-12,G-53,15,K.f+2,6,2);steam(S,X+21,G-50,16,K.f+3,6,4);
  }];

  // ---- an igloo with fairy lights round the door and a cosy fire-lit inside
  FR.igloo=4;TOY.igloo='pop';GLOW.igloo={c:'#ffc87a',y:15,r:24};
  art.igloo=[104,72,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,LINE='#86abd9',cx=X-6,rx=41,ry=54;
    // where a block begins on the round wall
    const brick=(x,y,cx,rx,ry,rows,cols)=>{const v=(G-y)/ry,u=(x-cx)/rx;if(u*u+v*v>1)return null;const p=Math.asin(Math.min(1,Math.max(0,v))),row=F(p/(PI/2)*rows),q=Math.max(-1,Math.min(1,u/Math.max(.02,cos(p)))),n=Math.max(2,R(cols*cos((row+.5)/rows*PI/2)));return row*100+F((Math.asin(q)/PI+.5)*n+(row%2)*.5)};
    const shell=(cx,rx,ry,rows,cols,hole)=>fill(S,cx-rx,G-ry,cx+rx,G-1,(x,y)=>{if(hole&&hole(x,y))return null;const b=brick(x,y,cx,rx,ry,rows,cols);if(b===null)return null;if(brick(x+1,y,cx,rx,ry,rows,cols)!==b&&brick(x+1,y,cx,rx,ry,rows,cols)!==null||brick(x,y+1,cx,rx,ry,rows,cols)!==b&&y<G-1)return LINE;
      const u=(x-cx)/rx,v=(y-G)/ry,l=-.55*u-.75*v+(rnd(b,1,5)-.5)*.22,lit=brick(x-1,y,cx,rx,ry,rows,cols)!==b||brick(x,y-1,cx,rx,ry,rows,cols)!==b;return ICE[Math.min(3,(l>.62?3:l>.2?2:l>-.12?1:0)+(lit&&l>-.1?1:0))]},1);
    shell(cx,rx,ry,6,9);
    // a window of clear ice with a shadow of plants, and the flag on top
    S.blob([[X-17,G-34,6.5,6.5,['#e8963c','#ffc062','#ffe09a','#fff6d8']]],1);S.limb([X-17,G-40],[X-17,G-28],1.2,1.2,['#86abd9','#86abd9','#b1d1f0','#dceefc']).limb([X-23,G-34],[X-11,G-34],1.2,1.2,['#86abd9','#86abd9','#b1d1f0','#dceefc']);
    S.limb([cx,G-54],[cx,G-66],1.6,1.6,C.wood,1);pennant(S,cx+1,G-67,13,8,K.f,4,(i,j,k)=>j===0?C.red[3]:k>.5?C.red[3]:k<-.5?C.red[1]:C.red[2]);
    // the porch: an arch of blocks, warm inside
    const ax=X+16,hot=(x,y)=>((x-ax)/12)**2+((G-y)/22)**2<1;
    shell(ax,20,31,5,7);
    fill(S,ax-12,G-23,ax+12,G-1,(x,y)=>{if(!hot(x,y))return null;const d=Math.hypot(x-ax,(y-G+10)*.9)+(K.f%2?.8:0);return y>G-4?'#7c2430':d<5?'#ffe9a8':d<8?'#ffc062':d<10.5?'#e88a3c':d<14?'#b0532e':'#6b2c2a'},1);
    // inside: a little lantern on a rug, and a cushion
    S.blob([[ax-6,G-5,4.5,3,C.blue]],1).part(box(ax+2,G-11,5,8,['#a8701c','#ffd25e','#fff6d0','#ffe9a8']),1).part(box(ax+3,G-13,3,2,INK));
    S.part(box(ax-9,G-3,19,3,VELVET),1);
    // fairy lights round the arch
    for(let i=0;i<9;i++){const a=PI*(1-(i+.5)/9),x=ax+cos(a)*16,y=G-sin(a)*26.5,on=(i+K.f)%4!==0,r=[VELVET,YUZU,MINT,ROSE][i%4];S.blob([[x,y,1.8,2,on?[r[1],r[2],r[3],'#ffffff']:[r[0],r[0],r[1],r[2]]]],1)}
    // snow heaped round the walls, and a sledge leaning there
    S.blob([[X-41,G-4,9,5.5,C.snow],[X-31,G-2,10,4,C.snow],[X-8,G-3,8,4,C.snow],[X+41,G-4,8,5,C.snow]],1);
    S.limb([X-44,G-2],[X-36,G-28],1.8,1.8,VELVET,1).limb([X-37,G-2],[X-30,G-26],1.8,1.8,VELVET,1);for(let i=0;i<4;i++)S.limb([X-43+i*2,G-7-i*6],[X-35+i*2,G-6-i*6],2.2,2.2,C.wood,1);
    S.blob([[X-46,G-3,5,3.6,C.snow],[X-38,G-2,6,3,C.snow]],1);
    // icicles over the door
    for(const[i,l]of[[-9,4],[-5,6],[0,3],[5,5],[9,4]]){const y0=G-R(22*Math.sqrt(1-(i/12)**2));S.part(Array.from({length:l},(_,j)=>[ax+i,y0+j,j<l-1?'#dceefc':'#ffffff']))}
  }];

  // ---- a royal four-poster: rose velvet, gold posts, a crown on top
  FR.canopy=4;TOY.canopy='sparkle';GLOW.canopy={c:'#ffd9e2',y:46,r:34};
  art.canopy=[104,98,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,A=C.gold;
    // the curtain at the back, in folds
    fill(S,X-41,G-74,X+41,G-12,(x,y)=>{const k=sin((x-X)*.62);return['#5c1029','#7c1836','#96223f'][k>.4?2:k>-.5?1:0]},1);
    // headboard: a gold-edged arch, buttoned velvet
    const arch=(w,h,f)=>fill(S,X-w,G-30-h,X+w,G-22,(x,y)=>{const u=(x-X)/w,t=G-30-h*(.62+.38*Math.sqrt(1-u*u));return y>=t?f(x,y,y-t):null},1);
    arch(31,30,(x,y,d)=>A[d<1.5?3:x<X-28?3:x>X+28?1:2]);arch(27,26,(x,y)=>{const a=(x-X+60)%8,b=(y-G+100)%8,p=(x-X+y-G+400)%8===0||(x-X-y+G+400)%8===0;return a===4&&b===4?A[3]:p?ROSE[1]:(x-X+y-G+400)%8===1?ROSE[3]:ROSE[2]});
    S.blob([[X-22,G-60,2.4,2.4,A],[X+22,G-60,2.4,2.4,A]],1).blob([[X,G-62,3.4,3.4,VELVET]],1);dots(S,'#ffffff',[X-1,G-63]);
    // pillows, the turned sheet, the quilt
    S.blob([[X-14,G-32,12,7,WHITE],[X+14,G-32,12,7,WHITE]],1).blob([[X-9,G-28,7,5,ROSE],[X+9,G-28,7,5,ROSE]],1);
    S.part(['.xxx.xxx.','xxxxxxxxx','xxxxxxxxx','xxxxxxxxx','.xxxxxxx.','..xxxxx..','...xxx...','....x....'].flatMap((r,j)=>[...r].flatMap((c,i)=>c==='x'?[[X-4+i,G-34+j,VELVET[j<3&&i<4?3:j<5?2:1]]]:[])),1);
    fill(S,X-37,G-25,X+37,G-5,(x,y)=>{const j=y-G+25,w=31+Math.min(6,j*.45);if(abs(x-X)>w)return null;if(j<4)return j===3?'#cfd9ea':j===0?'#ffffff':'#f3f7fd';if(j===4||j>18)return j===4?A[3]:A[1+(x&1)];
      const k=F(j/6),a=(x-X+110+k%2*5)%10-5,b=j%6-3;return abs(a)+abs(b)<2?(a===0&&b===0?A[3]:A[2]):x<X-w+4?VELVET[3]:x>X+w-5?VELVET[1]:VELVET[2]},1);
    S.part(box(X-38,G-6,77,4,A),1);for(const s of[-1,1])S.blob([[X+s*34,G-2,3,2.4,A]],1);
    // the front posts, and the curtains gathered to them
    for(const s of[-1,1]){const x=X+s*42;S.limb([x,G-2],[x,G-78],4,4,A,1);for(let y=G-74;y<G-6;y+=6)S.part([[x-1,y+2,A[0]],[x,y+1,A[0]],[x+1,y,A[0]]]);S.blob([[x,G-3,4,3,A]],1);
      fill(S,X-41,G-72,X+41,G-5,(q,y)=>{const j=y-G+72,i=(X+41-s*(q-X)-1)-0,e=s*(q-X),out=40,w=j<38?17*(1-j/38)**1.6+5:5+Math.min(7,(j-38)*.36),n=out-e;if(n<0||n>w)return null;const k=sin(n/w*9+j*.02);return j>65?A[2]:VELVET[k>.55?3:k>-.2?2:k>-.75?1:0]},1);
      S.part(box(s<0?X-42:X+34,G-36,9,3,A),1);S.limb([X+s*36,G-33],[X+s*36,G-28],1.4,2.4,A,1)}
    // the canopy with its scallops and fringe
    fill(S,X-47,G-83,X+47,G-62,(x,y)=>{const j=y-G+83,m=((x-X+47)%19)/19,low=13+sin(m*PI)*6;if(j>low)return null;return j<3?A[j===0?3:2]:j===3?A[0]:j>low-1.6?A[(x&1)+1]:m<.06?VELVET[0]:VELVET[m<.3?3:m<.7?2:1]},1);
    for(let i=0;i<5;i++)S.part([[X-38+i*19,G-74],[X-39+i*19,G-73],[X-38+i*19,G-73],[X-37+i*19,G-73],[X-38+i*19,G-72]].map(([x,y])=>[x,y,A[3]]));
    for(const s of[-1,1])S.blob([[X+s*45,G-86,3,3.2,A]],1);
    // the crown
    fill(S,X-10,G-94,X+10,G-84,(x,y)=>{const j=y-G+94,t=Math.min(6,abs(x-X)*1.7,abs(abs(x-X)-5.5)*1.7+2,abs(abs(x-X)-10)*1.7+1);return j<t?null:j>7?A[j===8?0:2]:x<X-6?A[3]:A[2]},1);
    for(const[x,c]of[[-6,MINT],[0,VELVET],[6,C.blue]])S.part([[X+x,G-86,c[2]],[X+x+1,G-86,c[1]],[X+x,G-87,c[3]]]);S.blob([[X,G-94,1.6,1.4,A]],1);
    const T=[[-26,-68],[24,-49],[-20,-46],[17,-88],[35,-15],[-31,-20]];for(let i=0;i<6;i++){const n=(K.f+i)%4;if(n<3)twinkle(S,X+T[i][0],G+T[i][1],n===1?(i%2?1:2):0,'#ffe89a')}
  }];

  // ---- a hot spring: rocks, a bamboo spout, yuzu, and a snow monkey who will not get out
  FR.onsen=6;TOY.onsen='splash';GLOW.onsen={c:'#ffdf9a',y:46,r:14};
  art.onsen=[118,78,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,f=K.f,cy=G-21,BAM=['#4a7a2c','#76a83e','#a8d05a','#dcf09a'],TAN=['#8a7560','#bfa88c','#e4d2b8','#fbf2e2'];
    const stone=(x,y,a,b,snow,k=0)=>{S.blob([[x,y,a,b,k?C.stone:ROCK]],1,(q,w,t)=>rnd(q,w,9)>.9?(k?C.stone:ROCK)[Math.max(0,t-1)]:null);if(snow)S.blob([[x-.5,y-b*.62,a*.8,b*.48,C.snow]],1)};
    // behind: a clipped pine, bamboo, a stone lantern, the back rocks
    S.limb([X-20,G-34],[X-17,G-46],3,2.4,C.bark,1);leafy(S,[[X-24,G-46,11,6,C.pine],[X-12,G-52,10,6,C.pine,2],[X-19,G-60,8,5.5,C.pine,3]]);S.blob([[X-20,G-64,5.5,2,C.snow]],1).blob([[X-9,G-56,5,1.8,C.snow]],1).blob([[X-28,G-50,5,1.8,C.snow]],1);
    const L=X+33;S.part(box(L-7,G-36,15,4,C.stone),1).part(box(L-3,G-45,7,9,C.stone),1).part(box(L-8,G-48,17,3,C.stone),1).part(box(L-6,G-57,13,9,C.stone),1).part(box(L-4,G-55,9,6,f%3?['#e88a3c','#ffc062','#ffd98a','#fff4c8']:['#d9742c','#ffb04a','#ffc870','#ffe9a8']),1).part([[L,G-55],[L,G-54],[L,G-53],[L,G-52],[L,G-51],[L,G-50]].map(([x,y])=>[x,y,C.stone[0]]));
    poly(S,[[L-11,G-57],[L-5,G-64],[L+6,G-64],[L+12,G-57]],(x,y)=>y<G-62?C.stone[3]:x<L?C.stone[2]:C.stone[1],1);S.blob([[L,G-64,7,2.4,C.snow]],1).blob([[L,G-67,2,2,C.stone]],1);
    for(const[a,x,y,w,h,s,k]of[[0,-46,-29,9,7,1,0],[0,-33,-34,9,7,0,1],[0,-4,-37,9,6.5,1,0],[0,10,-37,8,6,0,1],[0,22,-35,8,6,1,0],[0,46,-29,9,7,0,1]])stone(X+x,G+y,w,h,s,k);
    // the water: lighter where the spout falls, slow rings
    fill(S,X-50,cy-15,X+50,cy+15,(x,y)=>{const u=(x-X)/50,v=(y-cy)/15,d=u*u+v*v;if(d>1)return null;if(d>.86)return WATER[0];const r=Math.hypot((x-X+27)*.55,(y-cy+3)*1.5),w=(r-f*1.0+24)%6;if(r<16&&w<1.1)return WATER[3];const s=sin(x*.21+f/6*2*PI)*1.2+y;return rnd(x>>2,R(s),11)>.93?WATER[3]:v<-.35?WATER[1]:WATER[2]},1);
    // the bamboo spout and its falling water
    S.limb([X-46,G-38],[X-46,G-56],4,4,BAM,1).limb([X-49,G-53],[X-28,G-46],4.4,4.4,BAM,1);dots(S,BAM[0],[X-41,G-52],[X-41,G-51],[X-41,G-50],[X-41,G-49],[X-34,G-49],[X-34,G-48],[X-34,G-47]);leafy(S,[[X-50,G-56,5,2.4,LEAF],[X-44,G-59,2.6,4,LEAF]]);
    S.part(Array.from({length:22},(_,j)=>[0,1,2].map(i=>[X-28+i,G-45+j,(j+i*2-f+12)%4===0?'#ffffff':i===0?WATER[3]:i===1?'#b8f0ec':WATER[2]])).flat(),1);
    S.part([[-32,-23],[-30,-24],[-25,-24],[-22,-23],[-31,-21],[-24,-21],[-27,-20]].filter((_,i)=>(i+f)%3).map(([x,y])=>[X+x,G+y,'#ffffff']));
    // the monkey with a folded towel on its head
    const mb=f===2||f===3?1:0,mx=X+12,my=G-27+mb;S.blob([[mx,my+9,11,5,TAN]],1);S.blob([[mx-8,my,2.8,2.8,TAN],[mx+8,my,2.8,2.8,TAN]],1).blob([[mx,my,9,8.4,TAN]],1).blob([[mx,my+2,6.4,5.4,['#c85a5a','#f08a80','#ffa898','#ffc8b4']]]);
    dots(S,'#4a1f28',[mx-4,my+1],[mx-3,my+2],[mx-2,my+1],[mx+2,my+1],[mx+3,my+2],[mx+4,my+1],[mx-1,my+5],[mx,my+6],[mx+1,my+5]);dots(S,'#e0606a',[mx-5,my+3],[mx+5,my+3]);dots(S,'#a8424a',[mx,my+3]);
    S.part(box(mx-6,my-11,13,4,WHITE),1);dots(S,'#5a7cc0',[mx-3,my-11],[mx-3,my-10],[mx-3,my-9],[mx+3,my-11],[mx+3,my-10],[mx+3,my-9]);
    fill(S,mx-13,my+9,mx+13,my+15,(x,y)=>{const u=(x-mx)/12,v=(y-my-12)/3;return u*u+v*v<1?(u*u+v*v>.6?WATER[3]:WATER[2]):null});
    // yuzu bobbing
    for(const[x,y,p]of[[-10,-20,0],[-1,-15,2],[31,-21,4],[-37,-17,3]]){const b=(f+p)%6<3?0:1;S.blob([[X+x,G+y+b,3.6,3.2,YUZU]],1);dots(S,'#5c9a3a',[X+x,G+y-3+b]);S.part([[X+x-4,G+y+3,WATER[3]],[X+x-3,G+y+4,WATER[3]],[X+x+4,G+y+3,WATER[3]],[X+x+3,G+y+4,WATER[3]]])}
    // rocks in front, a bucket and a ladle
    for(const[x,y,w,h,s,k]of[[-49,-17,8,7,0,0],[49,-17,8,7,1,0],[-38,-8,10,7,1,1],[-20,-5,10,6,0,0],[-1,-4,11,5.5,0,1],[18,-5,10,6,1,0],[37,-8,11,7,0,1]])stone(X+x,G+y,w,h,s,k);
    const Bx=X+42;S.part(box(Bx-7,G-15,15,11,['#a8683a','#d39a5e','#f0c890','#fff0d0']),1);for(let i=1;i<5;i++)S.part(Array.from({length:9},(_,j)=>[Bx-7+i*3,G-14+j,'#c98a50']));S.part(box(Bx-7,G-10,15,2,C.gold)).blob([[Bx,G-16,5.5,2.6,ROSE]],1);
    steam(S,X-22,G-28,20,f,6,0);steam(S,X-6,G-26,24,f+2,6,2);steam(S,X+28,G-26,16,f+4,6,4);steam(S,X+2,G-36,22,f+3,6,5);
  }];

  // ---- a treehouse: roots, a rope ladder, a swing on the branch, a bird that lives there too
  FR.treehouse=6;TOY.treehouse='bell';GLOW.treehouse={c:'#ffd98a',y:58,r:26};
  art.treehouse=[116,110,(S,X,G,room,K)=>{
    const{box,C}=K,W=C.wood,B=C.bark,PLANK=['#8a5630','#b87a45','#dca566','#f6d096'],DEEP=['#17473a','#256247','#3a8350','#66ad5c'];
    // leaves behind, the trunk with its roots and branches
    leafy(S,[[X-30,G-74,21,16,DEEP],[X+30,G-76,22,16,DEEP,2],[X,G-89,26,14,DEEP,1],[X-18,G-88,17,12,DEEP,2],[X+22,G-90,17,12,DEEP,2]]);
    S.limb([X-6,G-46],[X-42,G-60],8,5,B,1).limb([X+8,G-48],[X+42,G-62],8,5,B,1);
    for(const[a,b]of[[-19,-2],[-9,0],[8,0],[20,-2]])S.limb([X+a*.45,G-15],[X+a,G-2+b*.3],10,4,B,1);
    S.limb([X,G-6],[X+1,G-54],21,15,B,1);
    for(const[a,b,l]of[[-6,-34,12],[-2,-26,16],[3,-38,14],[6,-22,10],[-5,-14,7],[2,-16,8]])S.limb([X+a,G+b],[X+a+1,G+b+l],1.2,1.2,[B[0],B[0],B[0],B[1]]);
    S.blob([[X-2,G-29,3,4,['#2b1a18','#2b1a18','#3d2622','#3d2622']]],1); // an owl's hole with two eyes in it
    if(K.f!==2)dots(S,'#ffe05a',[X-4,G-29],[X-1,G-29]);
    // the hut on its platform
    for(const s of[-1,1])S.limb([X+s*7,G-34],[X+s*25,G-46],3,3,W,1);
    S.part(box(X-25,G-73,50,25,PLANK),1);for(let y=G-68;y<G-49;y+=5)S.part(Array.from({length:48},(_,i)=>[X-24+i,y,PLANK[1]]));for(const[a,b]of[[-18,-71],[6,-66],[-8,-61],[20,-56],[-20,-56]])S.part([0,1,2,3].map(j=>[X+a,G+b+j,PLANK[1]]));
    const lit=K.f%3?['#e88a3c','#ffc062','#ffe09a','#fff6d8']:['#d9742c','#ffb04a','#ffd27a','#ffeeb8'];
    S.blob([[X-12,G-61,8,8,W]],1).blob([[X-12,G-61,6,6,lit]],1);S.limb([X-12,G-67],[X-12,G-55],1.2,1.2,W).limb([X-18,G-61],[X-6,G-61],1.2,1.2,W);
    fill(S,X+5,G-67,X+19,G-49,(x,y)=>{const i=x-X-12,j=y-G+67;return j<7&&i*i+(j-7)**2>49.5?null:abs(i)>5&&j>5||i*i+(j-7)**2>30&&j<7?W[i<0?3:1]:(i+20)%4===0?VELVET[1]:i<-2?VELVET[3]:VELVET[2]},1);dots(S,C.gold[3],[X+16,G-57],[X+16,G-56]);
    // the roof of shingles
    poly(S,[[X-6,G-92],[X+7,G-92],[X+32,G-71],[X-31,G-71]],(x,y)=>{const j=y-G+92,o=F(j/5);if(j%5===4)return'#8c2f36';const e=(x-X+200+o%2*3)%6;return e===0?'#a83c3c':j%5===0?'#ff9a78':e<3?'#e4604f':'#cc4c46'},1);S.part(box(X-32,G-72,65,3,W),1);
    S.part(box(X+13,G-96,7,12,C.stone),1).part(box(X+12,G-98,9,3,C.stone),1);steam(S,X+16,G-99,9,K.f,6,1);
    // the platform with a rope rail, a lantern under it
    S.part(box(X-33,G-49,66,5,W),1);for(let i=1;i<8;i++)S.part([0,1,2].map(j=>[X-33+i*8,G-48+j,W[0]]));
    for(const a of[-31,-22,24,31])S.part(box(X+a-1,G-58,3,10,W),1);
    for(const[a,b]of[[-31,-22],[24,31]])S.part(Array.from({length:b-a},(_,i)=>[X+a+i,G-56+R(sin(i/(b-a)*PI)*2),'#f0c890']));
    S.limb([X-17,G-44],[X-17,G-41],1,1,INK);S.part(box(X-20,G-41,7,8,lit),1).part(box(X-21,G-42,9,2,INK)).part(box(X-20,G-33,7,2,INK));
    // the rope ladder
    for(const a of[20,29])S.limb([X+a,G-45],[X+a+(a>25?2:1),G-2],1.6,1.6,['#8a6a46','#c49a68','#e2c08a','#f4dcae'],1);for(let i=0;i<7;i++)S.part(box(X+20,G-40+i*6,11,2,W),1);
    // a tyre on a rope, swinging
    const d=R(sin(K.f/6*2*PI)*3);S.limb([X-40,G-59],[X-40+d,G-24],1.4,1.4,['#8a6a46','#c49a68','#e2c08a','#f4dcae'],1);fill(S,X-50,G-26,X-28,G-8,(x,y)=>{const a=(x-X+40-d)/7.8,b=(y-G+17)/8.2,q=a*a+b*b;return q>1||q<.2?null:q<.3?INK[0]:INK[a+b<-.7?3:a+b<.35?2:1]},1);dots(S,'#8d86a0',[X-45+d,G-20],[X-44+d,G-21],[X-43+d,G-22]);
    // leaves in front, apples, blossom at the roots
    leafy(S,[[X-44,G-66,11,8,LEAF],[X-35,G-73,9,7,LEAF,1]]);leafy(S,[[X+44,G-68,11,8.5,LEAF],[X+36,G-76,9,7,LEAF,1]]);leafy(S,[[X-20,G-96,13,7,LEAF],[X-7,G-100,11,5,LEAF,1]]);leafy(S,[[X+33,G-92,10,6,LEAF]]);
    for(const[a,b]of[[-48,-64],[-37,-72],[42,-64],[47,-71],[-24,-95],[33,-92],[-10,-100]]){S.blob([[X+a,G+b,2.4,2.4,C.red]],1)}
    leafy(S,[[X-20,G-3,8,3.4,LEAF],[X+14,G-2,7,3,LEAF]]);for(const[a,b,r]of[[-24,-5,ROSE],[-17,-4,YUZU],[12,-4,ROSE],[17,-3,MINT]])S.blob([[X+a,G+b,1.8,1.8,r]],1);
    // the bird on the ridge, hopping now and then
    const h=K.f===1||K.f===4?1:0;S.blob([[X-3,G-96-h,4,3.6,C.blue],[X,G-99-h,2.8,2.6,C.blue,1]],1);dots(S,'#ffffff',[X-2,G-94-h],[X-1,G-94-h]);dots(S,'#171a2c',[X+1,G-100-h]);dots(S,'#ffa636',[X+3,G-99-h],[X+4,G-99-h]);S.limb([X-6,G-96-h],[X-9,G-98-h],1.4,1.4,C.blue);
  }];

  // ---- a pirate ship to sail to sleep in: a cat for a captain, lanterns, rolling waves
  FR.pirateship=4;TOY.pirateship='splash';GLOW.pirateship={c:'#ffd98a',y:44,r:20};
  art.pirateship=[120,110,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,W=C.wood,HULL=['#5a2f1e','#8a4f2c','#b87440','#e2a566'],A=C.gold,SAIL=['#c9b48f','#ead9b8','#fbf2dc','#ffffff'];
    // rigging, mast, yard, crow's nest
    for(const[a,b]of[[-46,-50],[-34,-38],[44,-44],[30,-38]])S.limb([X+2,G-96],[X+a,G+b],1,1,['#6a5238','#8a6a46','#a88458','#c49a68']);
    S.limb([X+2,G-34],[X+2,G-100],4,3,W,1);
    pennant(S,X+3,G-105,20,10,K.f,4,(i,j,k)=>i>15&&abs(j-4.5)<(i-15)*.9?null:(i-7)**2+(j-4)**2<5?(j===4&&(i===6||i===8)?INK[0]:'#ffffff'):k>.5?INK[3]:INK[1]);
    // the sail, full of wind: seams, patches, a cat's skull and two fish bones
    fill(S,X-26,G-88,X+32,G-52,(x,y)=>{const v=(y-G+88)/35,bow=sin(v*PI)*6,l=X-22-bow*.3-v*3,r=X+24+bow-v*0+v*2,low=G-54-sin((x-X-2)/54*PI+PI/2)*4+2;if(x<l||x>r||y>low)return null;const u=(x-l)/(r-l);if(F(u*5)!==F((x+1-l)/(r-l)*5))return SAIL[0];return SAIL[u<.12?3:u>.86||y>low-3?1:u>.7&&v>.5?1:2]},1);
    S.limb([X-26,G-88],[X+30,G-88],3.4,3.4,W,1);for(const a of[-20,-8,4,16,26])S.part(box(X+a,G-90,2,5,['#8a6a46','#c49a68','#e2c08a','#f4dcae']));
    for(const s of[-1,1])S.limb([X+3-s*13,G-75],[X+3+s*13,G-62],2.2,2.2,['#4a3550','#4a3550','#4a3550','#4a3550']);
    for(const s of[-1,1])for(const e of[-1,1]){const x=X+3+s*13,y=G-68.5+e*6.5;S.part([[x,y-2],[x+s,y-3],[x,y+2],[x+s,y+3],[x+s,y],[x-s*3,y-e*1-2],[x-s*3,y-e+1]].map(([a,b])=>[a,b,'#4a3550']))}
    S.part(['x.........x','xx.......xx','xxx.....xxx','xxxxxxxxxxx','xxxxxxxxxxx','x..xxxxx..x','x..xxxxx..x','x..xx.xx..x','xxxx...xxxx','.xxxxxxxxx.','..x.x.x.x..','..xxxxxxx..'].flatMap((r,j)=>[...r].map((c,i)=>[X-2+i,G-76+j,c==='x'?'#ffffff':(j>4&&j<11)?'#3b2b45':null])),1);
    // the bed on deck: a big pillow, a striped blanket
    S.part(box(X-24,G-42,54,8,WHITE),1).blob([[X-16,G-44,9,6,WHITE]],1);
    fill(S,X-7,G-47,X+30,G-34,(x,y)=>{const j=y-G+47-sin((x-X+7)/37*PI)*-1.5;return j<1.5?null:F((x-X+70)/5)%2?(j<4?'#ffffff':'#dfe6f4'):(j<4?C.red[3]:C.red[2])},1);
    // the hull: planks, a gold rail, a pointed bow, the captain's cabin at the back
    const top=x=>{const u=(x-X)/54;return u<-.55?G-50:u<-.5?G-45:u>.42?G-36-((u-.42)/.58)**1.5*13:G-36},low=x=>{const u=(x-X)/54;return u<-.8?G-8-(-.8-u)*70:u>.35?G-6-((u-.35)/.65)**2.2*30:G-6};
    fill(S,X-54,G-52,X+55,G-5,(x,y)=>{const a=top(x),b=low(x),j=y-a;if(j<0||y>b)return null;if(j<3)return A[j<1?3:j<2?2:1];if(j<4)return HULL[0];const q=F((y-G+60)/5);if((y-G+60)%5===4||(x-X+90+q*13)%27===0)return HULL[0];return HULL[y>G-13?1:(y-G+60)%5===0||x<X-51?3:2]},1);
    S.limb([X+46,G-41],[X+56,G-50],3,2,W,1);
    for(let i=0;i<5;i++){const a=-PI/2+i*PI*2/5;S.limb([X+49,G-35],[X+49+cos(a)*4.4,G-35+sin(a)*4.4],2.6,1,A)}
    // cabin window and portholes glowing, a cannon peeping out, the anchor
    const g=K.f%2?['#e88a3c','#ffc062','#ffe09a','#fff6d8']:['#d9742c','#ffb04a','#ffd27a','#ffeeb8'];
    S.part(box(X-49,G-41,14,11,A),1).part(box(X-47,G-39,10,7,g));S.part(Array.from({length:7},(_,j)=>[X-42,G-39+j,A[0]]));
    for(const x of[X-19,X+27])S.blob([[x,G-22,5,5,A]],1).blob([[x,G-22,3.2,3.2,g]]);
    S.part(box(X-2,G-27,12,10,['#2b1a18','#2b1a18','#3d2622','#4a2618']),1).blob([[X+4,G-22,4.6,4.6,INK]],1).blob([[X+4,G-22,2.2,2.2,['#0b0a12','#0b0a12','#14121c','#14121c']]]);
    S.limb([X+40,G-32],[X+40,G-17],2,2,STEEL,1).limb([X+34,G-20],[X+40,G-15],2,2,STEEL,1).limb([X+46,G-20],[X+40,G-15],2,2,STEEL,1).limb([X+37,G-29],[X+43,G-29],2,2,STEEL,1);
    // lantern at the stern
    S.limb([X-52,G-50],[X-52,G-55],2,2,W,1).part(box(X-55,G-64,7,9,g),1).part(box(X-56,G-65,9,2,A)).part(box(X-55,G-55,7,2,A)).blob([[X-52,G-67,1.8,1.8,A]],1);
    // two rows of painted waves
    for(const[y0,h,r,s,p]of[[G-14,14,1,1,0],[G-9,9,2,-1,6]])fill(S,X-58,y0,X+58,G-1,(x,y)=>{const m=((x-X+240+s*K.f*3+p)%12+12)%12,t=y0+3-sin(m/12*PI)*3.4,j=y-t;return j<0?null:j<1.5?'#ffffff':j<3?SEA[3]:j<h*.6?SEA[r]:SEA[r-1]},1);
  }];

  // ---- a rocket to play in: a cat at the porthole, blinking lights, smoke at the bottom
  FR.rocket=6;TOY.rocket='engine';GLOW.rocket={c:'#ffa04a',y:10,r:26};
  art.rocket=[88,110,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,RED=['#8c1a2a','#c92a34','#f04a44','#ff9a80'],HUL=['#7f8db4','#b9c6e2','#e8eefb','#ffffff'],f=K.f;
    // flame and smoke under the engine
    flame(S,X-6,G-3,8,9,f,6,2);flame(S,X+7,G-3,8,9,f,6,4);
    // the fins at the back
    const top=G-101,bot=G-15,w=y=>{const t=(bot-y)/(bot-top);return t<.34?15+sin(t/.34*PI/2)*5:20*Math.pow(Math.max(0,1-((t-.34)/.66)**2.1),.8)};
    for(const s of[-1,1])poly(S,[[X+s*14,G-44],[X+s*27,G-29],[X+s*36,G-3],[X+s*27,G-3],[X+s*22,G-13],[X+s*13,G-16]],(x,y)=>{const e=s*(x-X);return s<0?RED[e>28-((G-y)*.28-4)?3:e>18?2:1]:RED[e>27-((G-y)*.22-3)?1:e>18?2:1]},1);
    S.part(box(X-10,G-15,21,5,STEEL),1).part(box(X-12,G-11,25,3,INK),1);
    // the body: round, white, a red nose and a red band
    fill(S,X-21,top,X+21,bot,(x,y)=>{const W=w(y),u=(x-X)/(W+.01);if(abs(x-X)>W)return null;const t=y-top,q=u<-.62?3:u<.18?2:u<.68?1:0;if(t<27)return RED[q];if(t<29)return C.gold[q];if(t>74&&t<79)return RED[q];if(t===54||t===73)return HUL[Math.max(0,q-1)];if((t===56||t===71)&&(x-X+40)%5===0)return HUL[0];return HUL[q]},1);
    S.limb([X-7,top+10],[X-10,top+21],2,2.4,['#ffd9cc','#ffd9cc','#ffd9cc','#ffffff']);S.limb([X,top-1],[X,top+1],2,2,C.gold,1);S.blob([[X,top-2,2.4,2.4,f%2?RED:YUZU]],1);
    // the porthole: a cat in a space helmet looking out, waving a paw
    const wy=G-61;S.blob([[X,wy,11.5,11.5,C.gold]],1).blob([[X,wy,8.8,8.8,['#101638','#141c46','#1c2758','#26386f']]],1);
    dots(S,'#ffffff',[X-6,wy-3],[X+5,wy-5],[X+6,wy+1]);const FUR=['#c46a24','#ef9a42','#ffbc6a','#ffdca0'];
    S.part([[X-5,wy-4],[X-5,wy-3],[X-4,wy-3],[X+5,wy-4],[X+5,wy-3],[X+4,wy-3],[X-5,wy-2],[X-4,wy-2],[X-3,wy-2],[X+5,wy-2],[X+4,wy-2],[X+3,wy-2]].map(([x,y])=>[x,y,FUR[1]]),1);S.blob([[X,wy+2,6,5,FUR]],1);S.blob([[X,wy+4,3,2,WHITE]]);
    if(f===3)dots(S,'#2a1a2c',[X-4,wy+2],[X-3,wy+2],[X+2,wy+2],[X+3,wy+2]);else dots(S,'#2a1a2c',[X-3,wy+1],[X-3,wy+2],[X+3,wy+1],[X+3,wy+2]);dots(S,'#e04a74',[X,wy+3]);
    const pw=f%2?1:0;S.blob([[X+7,wy+3-pw,2.2,2.6,FUR]],1);S.limb([X-7,wy-6],[X-4,wy-8],1.2,1.2,['#8fb0e6','#8fb0e6','#c2d6f6','#ffffff']);
    // the hatch, lit inside, with steps down to the floor
    fill(S,X-8,G-43,X+8,G-18,(x,y)=>{const i=x-X,j=y-G+43,o=j<8&&i*i+(j-8)**2>68;if(o)return null;const inn=abs(i)<6&&j>2&&!(j<8&&i*i+(j-8)**2>34);return inn?(j>21?'#a8683a':Math.hypot(i,(j-13)*.7)<4?'#ffe9a8':Math.hypot(i,(j-13)*.7)<7?'#ffc062':'#e88a3c'):C.gold[i<-5||j<2?3:i>5?1:2]},1);
    S.limb([X,G-40],[X,G-35],1,1,INK);S.part([[0,-35],[-2,-34],[-1,-34],[0,-34],[1,-34],[2,-34],[-1,-33],[0,-33],[1,-33],[-1,-32],[1,-32]].map(([a,b])=>[X+a,G+b,'#ffffff']),1);S.blob([[X-1,G-22,4,2.6,ROSE]],1);
    // lights all round the band, taking turns
    for(let i=0;i<5;i++){const x=X-15+i*7.5,on=(i+f)%3===0,r=[MINT,YUZU,ROSE,YUZU,MINT][i];if(abs(x-X)>7)S.blob([[x,G-24,1.8,1.8,on?[r[2],r[3],'#ffffff','#ffffff']:[r[0],r[0],r[1],r[1]]]],1)}
    S.blob([[X-13,G-39,1.6,1.6,STEEL],[X+13,G-39,1.6,1.6,STEEL]],1);
    S.limb([X-6,G-18],[X-9,G-1],2,2,STEEL,1).limb([X+6,G-18],[X+9,G-1],2,2,STEEL,1);for(let i=0;i<3;i++)S.part(box(X-8-(i>1?1:0),G-14+i*5,17+(i>1?2:0),2,STEEL),1);
    // puffs of smoke rolling out
    const pf=(f/6*2*PI);S.blob([[X-24,G-4,8+sin(pf),5,C.snow],[X-34+sin(pf),G-3,5,4,C.snow],[X-17,G-3,5,3.6,C.snow]],1);S.blob([[X+24,G-4,8+sin(pf+2),5,C.snow],[X+34+sin(pf+2),G-3,5,4,C.snow],[X+17,G-3,5,3.6,C.snow]],1);
  }];

  // ---- the dragon's throne: black stone and gold, wings for a back, treasure at the feet
  FR.dragonthrone=6;TOY.dragonthrone='roar';GLOW.dragonthrone={c:['#ff8a4a','#ffb04a'],y:40,r:46};
  art.dragonthrone=[120,110,(S,X,G,room,K)=>{
    const{box,C}=K,A=C.gold,f=K.f,beat=sin(f/6*2*PI);
    // the wings: finger bones with skin between them
    for(const s of[-1,1]){const p=(a,b)=>[X+s*a,G-b],T=[p(33,101+beat),p(55,88+beat),p(57,63+beat),p(48,45)],root=p(16,62),mid=(a,b)=>[(a[0]+b[0])/2*.8+root[0]*.2,(a[1]+b[1])/2*.8+root[1]*.2];
      const edge=[root,p(17,84),T[0]];for(let i=0;i<3;i++)edge.push(mid(T[i],T[i+1]),T[i+1]);edge.push(p(15,42));
      poly(S,edge,(x,y)=>{const d=Math.hypot(x-root[0],y-root[1]),a=(Math.atan2(root[1]-y,s*(x-root[0]))+PI)*7;return d>39?MEMB[3]:d<14?MEMB[0]:F(a)%3===0?MEMB[1]:MEMB[2]},1);
      for(const t of T)S.limb(root,t,3.4,1.4,OBS,1);S.limb(root,p(18,86),4.4,3.6,OBS,1).limb(p(18,86),T[0],3.6,1.6,OBS,1);
      for(const t of T)S.blob([[t[0],t[1],1.8,1.8,A]],1);S.shard(X+s*18,G-85,8,4,s<0?-110:-70,A,1)}
    // steps
    S.part(box(X-48,G-6,97,6,OBS),1).part(box(X-39,G-12,79,6,OBS),1);for(const[y,w]of[[G-6,47],[G-12,38]])S.part(Array.from({length:w*2+1},(_,i)=>[X-w+i,y+1,A[(i%6)<3?2:1]]));
    // the back: gold rim, dark stone, a buttoned red cushion
    const shape=(w,t,b,cut)=>(x,y)=>{const i=abs(x-X),j=y-t;return i<=w&&y<=b&&j>=(i>w-cut?(i-w+cut):0)};
    const o1=shape(23,G-80,G-12,8),o2=shape(20,G-77,G-12,7),o3=shape(15,G-70,G-30,7);
    fill(S,X-23,G-80,X+23,G-12,(x,y)=>o3(x,y)?null:o2(x,y)?(((x-X+60)>>2)+((y-G+90)>>2))%2?OBS[1]:(x+y)%4===0?OBS[2]:OBS[1]:o1(x,y)?A[x<X-20?3:x>X+20?1:2]:null,1);
    fill(S,X-15,G-70,X+15,G-28,(x,y)=>{if(!o3(x,y))return null;const a=(x-X+80)%10,b=(y-G+100)%10,d1=(x-X+y-G+400)%10,d2=(x-X-y+G+400)%10;return a===0&&b===0||a===5&&b===5?A[3]:d1===0||d2===0?VELVET[0]:d1<3?VELVET[3]:d2>6?VELVET[1]:VELVET[2]},1);
    // seat, its front of dragon scales, the great eye in the middle
    S.part(box(X-24,G-31,49,19,OBS),1);
    fill(S,X-22,G-24,X+22,G-13,(x,y)=>{const r=F((y-G+30)/4),m=((x-X+120+r%2*3)%6)-3,j=(y-G+30)%4;return m*m*.5+j*j*.6>6?OBS[0]:j===0?OBS[3]:OBS[2]});
    S.blob([[X,G-31,22,5.5,VELVET]],1);S.part(box(X-24,G-26,49,3,A),1);
    S.blob([[X,G-18,7,5,A]],1).blob([[X,G-18,5,3.4,f%3?['#c4401a','#ff7a2a','#ffc93e','#fff4bc']:['#d9541c','#ff9a3a','#ffe06a','#ffffff']]]);S.part([-3,-2,-1,0,1,2,3].map(j=>[X,G-18+j,INK[0]]));
    // the arms end in gold claws, each on a glowing orb
    for(const s of[-1,1]){const x=X+s*27;S.part(box(x-5,G-40,11,28,OBS),1).part(box(x-6,G-43,13,5,A),1);for(let y=G-34;y<G-14;y+=5)S.part([[x-3,y,OBS[3]],[x-2,y+1,OBS[3]],[x-1,y+2,OBS[3]],[x,y+1,OBS[3]],[x+1,y,OBS[3]],[x+2,y+1,OBS[3]],[x+3,y+2,OBS[3]]]);
      S.blob([[x,G-48,5.4,5.4,f%2?['#7a1b9c','#b04ae0','#e09aff','#ffffff']:['#8a2bb0','#c060f0','#f0b8ff','#ffffff']]],1);for(const q of[-5,0,5])S.limb([x+q,G-42],[x+q*.75,G-47],2.4,1.2,A,1)}
    // the head over the back, looking down at whoever sits there
    const H=['g............','Gg..........1','Ggo.........3','.Ggo.....1.23','.Gggo...13.23','..Gggo..13323','...Gggo123334','....Ggg233344','.12..1g223334','1332122222334','.133211112233','..1321rEe1223','...132reee123','....132221223','.....13222233','.....12322234','......1232n33','......1223223','......w122w22','.......w11w11','........1..1w'];
    const ey=f%3===0?['#ff5a1c','#ffd23e','#ffffff']:['#e0461e','#ffa62e','#fff4bc'],HC={g:A[1],G:A[3],o:A[0],1:OBS[0],2:OBS[1],3:OBS[2],4:OBS[3],r:ey[0],e:ey[1],E:ey[2],n:'#ff7a2a',w:'#fff1d8'};
    S.part(H.flatMap((r,j)=>[...r].flatMap((c,i)=>c==='.'?[]:[[X-12+i,G-98+j,HC[c]],[X+12-i,G-98+j,c==='4'?OBS[2]:c==='G'?A[2]:HC[c]]])),1);
    // treasure: heaps of coins, jewels, a goblet
    for(const s of[-1,1]){const x=X+s*47;S.blob([[x,G-4,11,6,A],[x-s*3,G-8,7,5,A,1]],1,(q,y,t)=>rnd(q,y,13)>.72?A[Math.min(3,t+1)]:(q+y*2)%5===0?A[Math.max(0,t-1)]:null);
      for(const[a,b,r]of[[-5,-5,VELVET],[3,-7,MINT],[6,-3,C.blue],[-1,-11,ROSE]])S.part([[x+a,G+b-1,r[3]],[x+a-1,G+b,r[2]],[x+a,G+b,r[2]],[x+a+1,G+b,r[1]],[x+a,G+b+1,r[1]]],1);
      if((f+(s>0?3:0))%6<2)twinkle(S,x+s*4,G-9,2)}
    // braziers with tall flames
    for(const s of[-1,1]){const x=X+s*40;S.limb([x,G-14],[x,G-27],2.4,2.4,A,1);S.blob([[x,G-28,6,3.4,OBS]],1);S.part(box(x-6,G-30,13,2,A),1);flame(S,x,G-31,9,14,f,6,s)}
    // a curl of smoke from the nostrils
    for(const s of[-1,1]){const t=f/6;air(S,[[X+s*(5+t*6),G-80-t*8,'#d9d2ea'],[X+s*(6+t*6),G-81-t*8,'#d9d2ea'],[X+s*(5+t*6)+1,G-81-t*8,'#b9aed2'],...(t<.6?[[X+s*(4+t*6),G-79-t*8,'#f3f0fa']]:[])])}
  }];
}
