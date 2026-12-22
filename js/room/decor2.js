'use strict';
// room pieces, second collection (see js/room-more.js): decorations
{
  const A=HOME_MORE.art,FR=HOME_MORE.frames,GL=HOME_MORE.glow,TOY=HOME_MORE.toy;
  const RED=['#7a1f34','#c02f3e','#ee5a52','#ffa48c'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],BRASS=['#8a5516','#c98a22','#f2bf45','#ffeaa0'],
    PINK=['#8a2a5c','#c94a86','#f07cb0','#ffc0dc'],AQUA=['#1c5a78','#2b86a6','#46b4cc','#a4ecf0'],LILAC=['#4a2f7a','#7350b0','#9c7ad8','#d0bcf4'],
    CREAM=['#c8a57e','#ecd3ae','#fff1d8','#ffffff'],MINT=['#1f6a56','#3a9c78','#6fd0a0','#c4f5d4'],BEAR=['#7a4430','#ad6c42','#d79d62','#f4cc92'],
    MARBLE=['#8488b2','#bcc2de','#e6e9f7','#ffffff'],YOLK=['#c47a10','#f2ac1e','#ffd23f','#fff0a0'],SKY=['#2a62a8','#4a90d8','#86c2f6','#d4ecff'],INK='#1d1730';
  const fill=(x,y,w,h,c)=>Array.from({length:w*h},(_,i)=>[x+i%w,y+Math.floor(i/w),c]);
  // every whole pixel of a box for which f gives a colour
  const scan=(x0,y0,x1,y1,f)=>{const o=[];for(let y=Math.ceil(y0);y<=y1;y++)for(let x=Math.ceil(x0);x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return o};
  const inside=(P,x,y)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
  const poly=(P,f)=>scan(Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1])),(x,y)=>inside(P,x+.01,y+.01)?typeof f==='function'?f(x,y):f:null);
  const twinkle=(S,x,y,c='#fff0b0',r=2)=>{const o=[[x,y,'#ffffff']];for(let k=1;k<=r;k++)o.push([x-k,y,c],[x+k,y,c],[x,y-k,c],[x,y+k,c]);return S.part(o)};
  // a five-pointed star, r pixels from the middle to a point
  const star=(cx,cy,r,f)=>{const P=Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return[cx+Math.cos(a)*q,cy+Math.sin(a)*q]});return poly(P,f)};
  const heart=['.XX.XX.','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'];
  HOME_MORE.deco={fill,scan,inside,poly,twinkle,star,heart}; // js/room/decor3.js, wallart3.js and small.js use them too

  // a gumball machine: a glass globe packed with sweets on a red stand
  A.gumball=[42,74,(S,X,G,room,K)=>{
    const cy=G-49,BALLS=[RED,YOLK,SKY,MINT,PINK,LILAC,CREAM];
    S.part(scan(X-4,G-15,X+4,G-5,(x,y)=>{const u=(x-X)/(2.6+(y-G+15)*.12);return Math.abs(u)>1?null:STEEL[u<-.4?3:u<.4?2:1]}),1).part(scan(X-12,G-6,X+12,G,(x,y)=>{const u=(x-X)/12,v=(G-y)/6.5;return u*u+v*v>1?null:RED[y===G?0:u+(1-v)<-.1?3:u<.35?2:1]}),1).part(fill(X-11,G-1,23,1,RED[1]));
    S.part(scan(X-14,G-32,X+14,G-14,(x,y)=>{const w=10.5+(y-G+32)*.12,u=(x-X)/w;return Math.abs(u)>1?null:RED[u<-.72?3:u<.45?2:u<.82?1:0]}),1);
    S.part(K.box(X-6,G-29,12,8,STEEL),1).blob([[X-1.5,G-25,2.4,2.4,BRASS]],1).part(fill(X+3,G-27,1,4,INK)).part([[X-2,G-26,'#ffffff']]);
    S.part(K.box(X-5,G-19,10,6,STEEL),1).part(fill(X-4,G-18,8,4,INK)).blob([[X+1,G-15,2,2,PINK]]);
    // the globe
    S.part(scan(X-15,cy-15,X+15,cy+15,(x,y)=>{const r=Math.hypot(x-X,y-cy);return r>15?null:r>13.8?(x-X+y-cy<0?'#f2fbff':'#8fb4dc'):y<cy-6?'#bfe2f8':'#9fcdec'}),1);
    let n=0;for(let j=0;j<5;j++)for(let i=-3;i<=3;i++){const x=X+i*5+(j%2?2.5:0),y=cy+10.5-j*4.3+(i%2?.6:0);if(Math.hypot(x-X,y-cy)>11.8)continue;S.blob([[x,y,2.7,2.7,BALLS[(n++*3+j)%7]]],1)}
    S.part(scan(X-15,cy-15,X+15,cy+15,(x,y)=>{const dx=x-X,dy=y-cy,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);return r<11.9&&r>=10.2&&a<-2&&a>-3.05?'#ffffff':r<11.9&&r>=10.6&&a>.3&&a<.75?'#e6f6ff':null}));
    // the collar and the cap
    S.part(K.box(X-12,G-35,25,4,RED),1).part(fill(X-11,G-34,23,1,BRASS[2]));
    S.part(scan(X-9,cy-20,X+9,cy-12,(x,y)=>{const u=(x-X)/9,v=(y-cy+12)/7;return u*u+v*v>1?null:RED[u+v<-1?3:u<.35?2:1]}),1).part(K.box(X-10,cy-13,21,3,RED),1).blob([[X,cy-20,2.4,2.2,BRASS]],1);
  }];
  TOY.gumball='pop';

  // a popcorn cart: striped awning, a lit glass case and a kettle that never stops popping
  A.popcorn=[74,84,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,CORN=['#d89a3c','#f7d57a','#fff4cf','#ffffff'];
    S.limb([X+20,G-27],[X+30,G-31],2.4,2.4,BRASS,1).blob([[X+31,G-31,2.2,2.2,RED]],1); // the handle
    S.limb([X+15,G-14],[X+17,G-1],3,3,C.wood,1); // the back leg
    S.part(box(X-22,G-30,44,18,RED),1).part(fill(X-20,G-28,40,1,BRASS[2])).part(fill(X-20,G-15,40,1,BRASS[2]));
    // P O P, each letter on its own cream button
    [['XXX.','X..X','XXX.','X...','X...'],['.XX.','X..X','X..X','X..X','.XX.'],['XXX.','X..X','XXX.','X...','X...']].forEach((m,i)=>{S.blob([[X-12+i*12,G-21.5,5,5,CREAM]],1).map(m,{X:RED[1]},X-13+i*12-(i===1?1:0),G-24)});
    // the case: warm light, the corn heaped up, the kettle, corn flying out of it
    S.part(box(X-21,G-57,42,28,BRASS),1).part(scan(X-19,G-55,X+18,G-31,(x,y)=>{const d=(y-G+55)/24;return d<.18?'#f0a04a':d<.5?'#c8693a':'#9c4632'}));
    const top=x=>G-39-Math.round(5*Math.exp(-(((x-X+6)/9)**2))+Math.sin(x*1.3)*.8);S.part(scan(X-19,G-48,X+18,G-31,(x,y)=>y>=top(x)?(y>G-34?'#c98436':'#dfa448'):null));
    for(let j=0;j<5;j++)for(let i=0;i<13;i++){const x=X-18+i*3+(j%2)*1.5,y=top(x)+1+j*2.6;if(y>G-32||x>X+17)continue;const q=(i*5+j*3)%7;S.part([[x,y,'#ffffff'],[x+1,y,j<3?'#fff4cf':'#f7dc90'],[x,y+1,q<3?'#f7d57a':'#fff4cf'],[x+1,y+1,q<2?'#ffffff':'#f2c25c'],[x-1,y,q%2?'#fff4cf':'#f7dc90']])}
    S.limb([X+7,G-55],[X+7,G-51],2,2,STEEL).blob([[X+7,G-48,6,4,STEEL]],1).part(fill(X+1,G-51,13,2,STEEL[3])).part(fill(X+1,G-50,13,1,STEEL[0]));
    for(let i=0;i<5;i++){const t=((f+i*1.2)%6)/6,x=X+4-t*(9+i*3),y=G-51-Math.sin(t*Math.PI)*(3+i%3)+t*t*11;S.part([[x,y,'#ffffff'],[x+1,y,'#fff4cf'],[x,y+1,'#f7d57a'],[x+1,y+1,'#fff4cf']])}
    for(let k=0;k<6;k++)S.part([[X-17+k,G-41-k,'#ffd9a0'],[X-16+k,G-41-k,'#ffd9a0']]);
    // the awning, with scallops
    S.part(scan(X-27,G-71,X+27,G-54,(x,y)=>{const j=y-G+71,w=19+Math.min(j,11)*.72;const u=(x-X)/w;if(Math.abs(u)>1)return null;const s=Math.floor((u+1)*4.5),m=Math.abs(((u+1)*4.5)%1-.5);if(j>12&&j-12>5*Math.sqrt(Math.max(0,1-(m*2)**2)))return null;const r=s%2?['#c8c0d8','#ece6f4','#ffffff','#ffffff']:RED;return r[j<2?3:j>12?1:u<-.55?3:2]}),1);
    S.part(fill(X-26,G-59,53,1,BRASS[3])).part(box(X-19,G-73,39,3,BRASS),1).blob([[X,G-76,3,3,YOLK]],1);
    // two wheels, and a striped tub of popcorn on the ledge
    for(const wx of[-13,9]){S.part(scan(X+wx-8,G-16,X+wx+8,G,(x,y)=>{const dx=x-X-wx,dy=y-G+8,r=Math.hypot(dx,dy);return r>8?null:r>6.4?(dx+dy<0?C.wood[3]:C.wood[1]):r>5.5?C.wood[0]:r<2?BRASS[2]:Math.abs(Math.sin(Math.atan2(dy,dx)*3))*r<.75?BRASS[2]:null}),1).part([[X+wx-1,G-9,'#ffffff']])}
    S.part(scan(X-32,G-38,X-24,G-29,(x,y)=>{const w=2.8+(G-29-y)*.14;return Math.abs(x-X+28)>w?null:(x-X+32)%4<2?RED[2]:'#ffffff'}),1).part(box(X-33,G-29,12,2,C.wood),1).blob([[X-30,G-39,2,1.8,CORN],[X-26,G-39,2,1.8,CORN],[X-28,G-41,2.2,1.9,CORN]],1);
  }];
  FR.popcorn=6;GL.popcorn={c:'#ffd58a',y:46,r:30};TOY.popcorn='pop';

  // a teddy bear bigger than you are, with a small friend on its lap
  A.bigbear=[78,80,(S,X,G)=>{
    const SOLE=['#c4776a','#eba596','#ffcdb8','#ffe8d8'];
    S.blob([[X-13,G-66,7,7,BEAR],[X+13,G-66,7,7,BEAR]],1).blob([[X-13,G-65.5,4,4,SOLE],[X+13,G-65.5,4,4,SOLE]]);
    S.blob([[X,G-21,20,20,BEAR]],1).blob([[X,G-18,13,14,CREAM.map((c,i)=>['#c48a56','#e4b57c','#f8d9a8','#fff0cc'][i])]]);
    for(const s of[-1,1])S.blob([[X+s*15,G-33,6,6.5,BEAR],[X+s*19,G-27,6.5,8,BEAR,1],[X+s*20,G-21,6,6,BEAR,1]],1);
    S.blob([[X,G-52,19,16,BEAR]],1).blob([[X,G-46.5,8.5,6.2,['#c48a56','#ecc793','#fbe6c0','#fff8e4']]],1);
    // the face
    for(const s of[-1,1]){const x=X+s*9-1;S.part(fill(x,G-55,3,4,INK)).part([[x,G-55,'#ffffff'],[x+2,G-52,'#6a4a6a']]).part([[X+s*13-1,G-49,'#f59a86'],[X+s*13,G-49,'#f59a86'],[X+s*13+1,G-49,'#f59a86'],[X+s*13,G-48,'#f59a86'],[X+s*13+1,G-48,'#f59a86']])}
    S.blob([[X,G-50,3,2,['#2a1626','#3f2234','#5a3448','#9a7488']]],1).part([[X,G-47,INK],[X,G-46,INK],[X-1,G-45,INK],[X-2,G-45,INK],[X-3,G-46,INK],[X+1,G-45,INK],[X+2,G-45,INK],[X+3,G-46,INK]]);
    // seams and a mended patch
    for(let i=0;i<5;i++)S.part([[X,G-67+i*2,BEAR[1]]]);
    S.part(K_patch(X+6,G-30),1);
    for(const[a,b]of[[5,-31],[8,-31],[11,-31],[5,-25],[8,-25],[11,-25]])S.part([[X+a,G+b,'#fff0cc']]);
    // the bow
    S.part(poly([[X-1,G-37],[X-12,G-42],[X-12,G-31]],(x,y)=>PINK[x+y<X+G-49?3:y>G-35?1:2]),1).part(poly([[X+1,G-37],[X+12,G-42],[X+12,G-31]],(x,y)=>PINK[y<G-39?3:y>G-35?1:2]),1).blob([[X,G-36.5,3,3,PINK]],1);
    // feet towards you, with paw pads
    for(const s of[-1,1]){S.blob([[X+s*21,G-9,10,9,BEAR]],1).blob([[X+s*22,G-7.5,4.6,3.8,SOLE]]);for(const[a,b]of[[-5,-13],[0,-15],[5,-13]])S.blob([[X+s*22+a,G+b,1.6,1.6,SOLE]])}
    // the small friend
    const T=['#7d86ac','#b4bfdc','#e4eaf8','#ffffff'];
    S.blob([[X-4,G-21,2,2,T],[X+3,G-21,2,2,T]],1).blob([[X-.5,G-5,5.5,5,T]],1).blob([[X-.5,G-15,6.5,5.5,T]],1).blob([[X-6,G-2,2.4,2,T],[X+5,G-2,2.4,2,T]],1);
    S.part([[X-3,G-16,INK],[X-3,G-15,INK],[X+2,G-16,INK],[X+2,G-15,INK],[X-1,G-13,INK],[X,G-13,INK]]).part(fill(X-4,G-10,8,2,RED[2]),1);
  }];
  function K_patch(x,y){return fill(x,y,5,5,'#7fb8e8').map(([a,b])=>[a,b,(a+b)%2?'#7fb8e8':'#a8d4f6'])}
  TOY.bigbear='pop';

  // a brass telescope on a wooden tripod, pointing at the sky
  A.telescope=[76,82,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,a=-34*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),ox=X-25,oy=G-37,N=['#1b2352','#2c3b80','#4a62b4','#8aa6e8'];
    const at=(t,d)=>[ox+t*ux-d*uy,oy+t*uy+d*ux],pv=at(26,8);
    S.limb([pv[0]+1,pv[1]],[X+4,G-1],3,2.6,C.bark,1); // the far leg
    // a little shelf between the legs, with a rolled star map and a mug
    S.part(box(X-9,G-19,20,3,C.wood),1);
    S.limb([pv[0],pv[1]],[X-17,G-1],3.6,3,C.wood,1).limb([pv[0],pv[1]],[X+21,G-1],3.6,3,C.wood,1);
    for(const x of[X-17,X+4,X+21])S.part(box(x-2,G-2,5,3,BRASS),1);
    S.part(box(X-7,G-24,6,5,RED),1).part([[X-8,G-22,RED[2]],[X-8,G-21,RED[1]]]).limb([X+2,G-21],[X+10,G-24],3.4,3.4,CREAM,1).part([[X+6,G-24,RED[2]],[X+6,G-23,RED[2]],[X+7,G-22,RED[2]]]);
    S.blob([[pv[0],pv[1],4,4,BRASS]],1).limb([pv[0]+3,pv[1]+1],[pv[0]+9,pv[1]+4],1.6,1.6,BRASS,1).blob([[pv[0]+10,pv[1]+4,2,2,RED]],1);
    // the tube: eyepiece, two draws, a blue barrel with a gold star, and the wide front
    const tube=(t0,t1,w0,w1,r)=>S.part(scan(X-37,G-78,X+37,G-20,(x,y)=>{const dx=x-ox,dy=y-oy,t=dx*ux+dy*uy,d=-dx*uy+dy*ux,w=w0+(w1-w0)*(t-t0)/(t1-t0);return t<t0||t>t1||Math.abs(d)>w?null:r[d<-w*.45?3:d<w*.25?2:d<w*.7?1:0]}),1);
    tube(0,4,3.4,2.6,C.wood);tube(4,14,3.1,3.1,BRASS);tube(13,16,4.4,4.4,BRASS);tube(16,45,5.4,6.4,N);tube(24,26,6.6,6.6,BRASS);tube(38,40,7,7,BRASS);tube(45,54,7.4,8.6,BRASS);
    for(const[t,d]of[[31,0],[34,-2],[34,2.5],[20,-1]]){const[p,q]=at(t,d);S.part([[p,q,'#ffe27a']])}{const[p,q]=at(31,0);S.part([[p-1,q,'#ffe27a'],[p+1,q,'#ffe27a'],[p,q-1,'#ffe27a'],[p,q+1,'#ffe27a']])}
    // the lens, catching the light, and the finder on top
    S.part(scan(X,G-80,X+36,G-40,(x,y)=>{const dx=x-ox,dy=y-oy,t=dx*ux+dy*uy-54,d=-dx*uy+dy*ux;return(t/2.4)**2+(d/7.2)**2>1?null:d<-3?'#e8faff':d<1?'#a6e0ff':'#5fb0ea'}),1);
    S.limb(at(20,-9.5),at(33,-10),2.6,3,BRASS,1);
    const L=at(55,-4),m=[1,2,3,2,1,0][f];if(m)twinkle(S,Math.round(L[0]),Math.round(L[1]),'#dff7ff',m);
    if(f===4||f===5)twinkle(S,X-26,G-62,'#ffe27a',f-3);if(f===1||f===2)twinkle(S,X-8,G-72,'#ffe27a',f);
  }];
  FR.telescope=6;TOY.telescope='sparkle';

  // a drinks machine, humming in the corner: every can and bottle is a different drink
  A.vending=[56,92,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,D=[RED,YOLK,SKY,MINT,PINK,LILAC,['#7a3a10','#c86a1c','#ff9a3c','#ffd49a'],AQUA];
    S.part(box(X-20,G-3,6,3,STEEL),1).part(box(X+14,G-3,6,3,STEEL),1).part(box(X-23,G-86,46,83,AQUA),1).part(fill(X-22,G-85,2,81,AQUA[3])).part(fill(X+19,G-85,3,81,AQUA[1]));
    // the lit sign: C O L D between two snowflakes
    S.part(box(X-19,G-83,38,11,['#ffffff','#fff6c8','#fffdf0','#ffffff']),1);
    S.map(['.XXX..XXX..X....XXX.','X....X...X.X....X..X','X....X...X.X....X..X','X....X...X.X....X..X','.XXX..XXX..XXXX.XXX.'],{X:'#2a62a8'},X-10,G-80);
    for(const x of[X-15,X+14])S.part([[x,G-78,'#4a90d8'],[x-1,G-78,'#86c2f6'],[x+1,G-78,'#86c2f6'],[x,G-79,'#86c2f6'],[x,G-77,'#86c2f6'],[x-2,G-80,'#86c2f6'],[x+2,G-80,'#86c2f6'],[x-2,G-76,'#86c2f6'],[x+2,G-76,'#86c2f6']]);
    // the window: three lit shelves
    S.part(box(X-19,G-70,31,43,STEEL),1).part(scan(X-18,G-69,X+10,G-29,(x,y)=>(y-G+69)%14<2?'#ffffff':(y-G+69)%14<6?'#e2f4ff':'#c4e2f6'));
    for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=X-17+i*5.6|0,b=G-59+r*14,c=D[(i*3+r*2)%8],tall=(i+r)%3===1;
      if(tall)S.part([...fill(x+1,b-9,2,2,c[2]),...fill(x+1,b-7,2,1,'#ffffff'),...fill(x,b-6,4,6,c[2])],1).part([...fill(x,b-6,1,6,c[3]),...fill(x+3,b-6,1,6,c[1]),...fill(x,b-4,4,2,'#ffffff')]);
      else S.part(fill(x,b-7,4,7,c[2]),1).part([...fill(x,b-7,1,7,c[3]),...fill(x+3,b-7,1,7,c[1]),...fill(x,b-7,4,1,STEEL[3]),[x+1,b-4,'#ffffff'],[x+2,b-4,'#ffffff'],[x+1,b-3,'#ffffff'],[x+2,b-3,c[3]]]);
      const lit=(i+r*2+f)%5===0;S.part([...fill(x,b,4,1,'#5a6488'),...fill(x+1,b+1,2,1,lit?'#7dff8a':'#ff7a6a')])}
    for(let k=0;k<9;k++)S.part([[X-1+k,G-34-k,'#f4fcff'],[X+k,G-34-k,'#f4fcff']]);
    // the coin side: a little screen, a slot, a lever, the change cup
    S.part(box(X+14,G-68,6,7,STEEL),1).part(fill(X+15,G-67,4,4,'#173a2a')).part([[X+15+f%4,G-65,'#7dff8a'],[X+15+(f+1)%4,G-66,'#7dff8a']]);
    S.part(box(X+14,G-58,6,8,STEEL),1).part(fill(X+16,G-56,1,4,INK)).part([[X+18,G-54,'#ffb52e']]);S.part(box(X+14,G-46,6,5,STEEL),1).part(fill(X+15,G-44,4,2,INK));S.blob([[X+16.5,G-37,2,2,RED]],1);
    // a wave of colour, the door you take the drink from, one can waiting
    S.part(scan(X-20,G-26,X+18,G-5,(x,y)=>{const w=G-22+Math.sin((x-X)*.2)*2.6;return y<w?null:y<w+2?'#ffffff':y<w+4?SKY[2]:y<w+6?SKY[1]:SKY[0]}));
    S.part(box(X-15,G-19,26,11,STEEL),1).part(fill(X-14,G-18,24,9,'#1f2a4a')).part(fill(X-14,G-18,24,2,'#101830'));S.part([...fill(X-8,G-13,7,4,RED[2]),...fill(X-8,G-13,7,1,RED[3]),...fill(X-1,G-13,1,4,STEEL[3])],1);
    S.part(fill(X-14,G-18,24,1,STEEL[2]));for(let i=0;i<4;i++)S.part(fill(X+13,G-18+i*2,5,1,AQUA[3]));
  }];
  FR.vending=5;GL.vending={c:'#d4f0ff',y:52,r:36};TOY.vending='coin';

  // a full drum kit in sparkling red, with gold cymbals
  A.drumkit=[108,72,(S,X,G)=>{
    const CYM=['#9a6414','#d8a02c','#ffd96a','#fff6c4'],GLIT=(x,y)=>(x*7+y*13)%17===0;
    // a drum standing up: side with gold lugs, and the white head seen a little from above
    const drum=(cx,top,rx,ry,h)=>{S.part(scan(cx-rx,top-ry,cx+rx,top+h+ry,(x,y)=>{const u=(x-cx)/rx;if(Math.abs(u)>1)return null;const e=ry*Math.sqrt(1-u*u);if(y>top+h+e||y<top-e)return null;const j=y-top-e;return j<2?BRASS[u<-.3?3:2]:j>h-2?BRASS[u<0?2:1]:GLIT(x,y)?RED[3]:RED[u<-.6?3:u<.3?2:u<.75?1:0]}),1)
      .part(scan(cx-rx,top-ry,cx+rx,top+ry,(x,y)=>{const d=((x-cx)/(rx-.6))**2+((y-top)/(ry-.3))**2;return d>1?null:d>.72?'#d8d2e4':x-cx+(y-top)*2<-rx*.2?'#ffffff':'#f6eef2'}));for(const u of[-.55,.1,.7])S.part(fill(Math.round(cx+u*rx),top+ry+2,1,h-4,STEEL[3]))};
    const cymbal=(cx,cy,rx,ry,tilt)=>S.part(scan(cx-rx-1,cy-ry-5,cx+rx+1,cy+ry+5,(x,y)=>{const dx=x-cx,dy=y-cy-dx*tilt,d=(dx/rx)**2+(dy/ry)**2;if(d>1)return null;return d<.04?CYM[3]:Math.abs(dy+dx*.12)<.6&&dx<0?CYM[3]:dy>ry*.45?CYM[0]:Math.floor(Math.sqrt(d)*5)%2?CYM[2]:CYM[1]}),1).part([[cx,cy-ry,STEEL[3]],[cx,cy-ry-1,STEEL[2]]],1);
    const stand=(x,top,foot=6)=>{S.limb([x,top],[x,G-8],1.6,1.8,STEEL,1);for(const s of[-1,1])S.limb([x,G-9],[x+s*foot,G-1],1.6,1.6,STEEL,1);S.part(fill(x-1,G-20,3,2,BRASS[2]))};
    stand(X-34,G-58);stand(X+35,G-54);
    cymbal(X-34,G-59,15,3.2,.16);cymbal(X+35,G-55,14,3,-.18);
    // the bass drum faces you: gold hoop, cream head, a star
    S.limb([X-13,G-10],[X-21,G-1],2.2,2.2,STEEL,1).limb([X+13,G-10],[X+21,G-1],2.2,2.2,STEEL,1);
    S.part(scan(X-19,G-38,X+19,G,(x,y)=>{const dx=x-X,dy=y-G+19,r=Math.hypot(dx,dy);return r>19?null:r>16.6?(dx+dy<-8?RED[3]:dx+dy<12?RED[2]:RED[1]):r>15.2?BRASS[dx+dy<0?3:1]:r>14?'#d8cfe0':dx+dy<-9?'#ffffff':'#fbf3ee'}),1);
    for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;S.blob([[X+Math.cos(a)*17.5,G-19+Math.sin(a)*17.5,1.5,1.5,STEEL]],1)}
    S.part(star(X,G-19,10,(x,y)=>x+y<X+G-23?YOLK[3]:x+y<X+G-15?YOLK[2]:YOLK[1]),1);
    // toms on top, the floor tom, the snare with its sticks, the hi-hat
    S.limb([X-3,G-36],[X-8,G-42],2,2,STEEL,1).limb([X+3,G-36],[X+8,G-42],2,2,STEEL,1);drum(X-11,G-51,9,3,8);drum(X+11,G-51,9,3,8);
    for(const s of[-1,1])S.limb([X+31+s*10,G-12],[X+31+s*11,G-1],1.8,1.8,STEEL,1);drum(X+31,G-28,12,3.6,17);
    stand(X-46,G-37,5);cymbal(X-45,G-36,7.5,2.2,0);cymbal(X-45,G-39,7.5,2.2,0);
    S.limb([X-29,G-20],[X-35,G-1],1.8,1.8,STEEL,1).limb([X-29,G-20],[X-23,G-1],1.8,1.8,STEEL,1);drum(X-29,G-29,10,3.2,7);
    S.limb([X-39,G-30],[X-24,G-35],1.8,1.4,['#8a5a2a','#c08a4a','#ecc07a','#fff0c0'],1).limb([X-21,G-29],[X-35,G-34],1.8,1.4,['#8a5a2a','#c08a4a','#ecc07a','#fff0c0'],1);
  }];
  TOY.drumkit='drum';

  // the claw machine: a heap of soft toys, and a claw that is thinking about it
  A.clawgame=[62,100,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,B=['#7a2470','#c03c9a','#f06cc0','#ffb8e4'],BULB=['#ffe27a','#7fdcff','#ff8fb0'];
    S.part(box(X-24,G-3,7,3,STEEL),1).part(box(X+17,G-3,7,3,STEEL),1);
    S.part(box(X-26,G-78,52,75,B),1);
    // the round sign on top: a star between chasing lights
    S.part(scan(X-26,G-95,X+26,G-77,(x,y)=>{const u=(x-X)/26,v=(y-G+77)/17;return u*u*u*u+v*v>1?null:u*u*u*u+v*v>.74?(u*u*u*u+v*v>.95?B[x<X?3:1]:'#3a1660'):'#6a38ac'}),1);
    for(let i=0;i<9;i++){const a=Math.PI*(1+(i+.5)/9),x=X+Math.sign(Math.cos(a))*Math.sqrt(Math.abs(Math.cos(a)))*24-.5,y=G-78+Math.sin(a)*15.4;S.part([[x,y,(i+f)%3?BULB[i%3]:'#ffffff'],[x+1,y,(i+f)%3?BULB[i%3]:'#ffffff'],[x,y+1,(i+f)%3?BULB[i%3]:'#ffffff'],[x+1,y+1,(i+f)%3?BULB[i%3]:'#ffffff'],...((i+f)%3?[]:[[x-1,y,BULB[i%3]],[x+2,y+1,BULB[i%3]],[x,y+2,BULB[i%3]],[x+1,y-1,BULB[i%3]]])])}
    S.part(star(X,G-84,7,(x,y)=>x+y<X+G-86?YOLK[3]:YOLK[2]),1);S.map(heart,{X:'#ff8fb0'},X-16,G-86).map(heart,{X:'#ff8fb0'},X+10,G-86);
    // the glass box
    S.part(box(X-23,G-75,46,40,STEEL),1).part(scan(X-21,G-73,X+20,G-37,(x,y)=>y<G-70?'#fff6d8':(x-X+42)%14===0?'#7a9ae0':y<G-58?'#8fb4f0':'#6c90dc'));
    S.part(fill(X-21,G-70,42,2,STEEL[1])).part(fill(X-21,G-70,42,1,STEEL[3]));
    // the claw on its cable, swaying along the rail
    const cx=X+[-5,-3,1,4,3,-1][f],cy=G-59;S.part(box(cx-4,G-71,9,4,YOLK),1).part(fill(cx,G-67,1,6,INK)).blob([[cx,cy-1,3.4,2.6,STEEL]],1);
    S.limb([cx-2,cy+1],[cx-5,cy+4],1.6,1.6,STEEL).limb([cx-5,cy+4],[cx-3,cy+8],1.6,1.4,STEEL).limb([cx+2,cy+1],[cx+5,cy+4],1.6,1.6,STEEL).limb([cx+5,cy+4],[cx+3,cy+8],1.6,1.4,STEEL).limb([cx,cy+1],[cx,cy+7],1.4,1.4,STEEL);
    // the toys: each a round body, ears and a face
    const toy=(x,y,r,c,ear,shut)=>{if(ear==='long')S.limb([x-2,y-r+1],[x-3,y-r-4],2.4,2.2,c,1).limb([x+2,y-r+1],[x+3,y-r-4],2.4,2.2,c,1);if(ear==='round')S.blob([[x-r+1.5,y-r+1,1.8,1.8,c],[x+r-1.5,y-r+1,1.8,1.8,c]],1);if(ear==='tip')S.part([[x-r+1,y-r,c[2]],[x-r+2,y-r+1,c[2]],[x-r+1,y-r+1,c[2]],[x+r-1,y-r,c[2]],[x+r-2,y-r+1,c[2]],[x+r-1,y-r+1,c[2]]],1);
      S.blob([[x,y,r,r-.4,c]],1);S.part(shut?[[x-3,y,INK],[x-2,y,INK],[x+2,y,INK],[x+3,y,INK]]:[[x-2,y-1,INK],[x-2,y,INK],[x+2,y-1,INK],[x+2,y,INK]]).part([[x,y+1,ear==='beak'?'#f08019':'#b04a5a'],[x-4,y+1,'#ff9aa8'],[x+4,y+1,'#ff9aa8']])};
    const W=['#94a2cc','#ccd6ee','#f4f7ff','#ffffff'];
    toy(X-15,G-45,5.4,SKY,'round');toy(X+15,G-46,5.4,YOLK,'beak');toy(X+3,G-45,5,LILAC,'tip',1);toy(X-6,G-43,5.6,W,'long');toy(X-17,G-39,4.6,MINT,'round',1);toy(X+9,G-41,5.4,PINK,'long');toy(X+18,G-39,4.4,W,'tip');S.part(star(X+1,G-39,5,(x,y)=>x<X?YOLK[3]:YOLK[2]),1);
    for(let k=0;k<10;k++)S.part([[X-19+k,G-57-k,'#d8ecff'],[X-18+k,G-57-k,'#d8ecff']]);for(let k=0;k<5;k++)S.part([[X-14+k,G-55-k,'#d8ecff']]);
    // the ledge: a stick, a big button and a coin slot
    S.part(box(X-28,G-36,56,7,LILAC),1).part(fill(X-28,G-36,56,1,BRASS[3]));S.limb([X-15,G-34],[X-15,G-38],2,2,STEEL,1).blob([[X-15,G-40,3,3,RED]],1).blob([[X+1,G-33,3.6,2.2,f%3?YOLK:['#f2ac1e','#ffe27a','#fff6c4','#ffffff']]],1);S.part(box(X+13,G-35,9,5,STEEL),1).part(fill(X+15,G-33,5,1,INK));
    // the door where prizes drop, and a painted star
    S.part(box(X-20,G-25,20,18,STEEL),1).part(fill(X-18,G-23,16,14,'#2a1640')).part(fill(X-18,G-23,16,4,'#170c28'));toy(X-10,G-13,4.2,YOLK,'round',1);
    S.part(star(X+13,G-16,9,(x,y)=>x+y<X+G-6?B[3]:'#ffd6ee'),1);S.part(fill(X-24,G-6,48,1,B[3]));
  }];
  FR.clawgame=6;GL.clawgame={c:'#ffc4ea',y:58,r:38};TOY.clawgame='coin';

  // a jukebox: bubbling tubes of light round an arch, with the record turning inside
  A.jukebox=[64,94,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,cy=G-62,R=25,NEON=[['#ff5a8a','#ffb0c8'],['#ffa63c','#ffe0a0'],['#ffe95a','#fffbd0'],['#6fe08a','#d0ffd8'],['#5fc8ff','#d0f2ff'],['#b48cff','#e8dcff']];
    S.part(scan(X-R,cy-R,X+R,G-5,(x,y)=>{
      const dx=x-X,e=y<cy?R-Math.hypot(dx,y-cy):R-Math.abs(dx),way=y<cy?(Math.atan2(y-cy,Math.abs(dx))*-R):cy-y; // e: how far in from the edge; way: how far up the tube
      if(e<0)return null;if(e<2)return C.wood[dx<0?2:1];if(e<2.9)return BRASS[dx<0?3:2];
      const n=q=>NEON[(((Math.floor(q/8)-f)%6)+6)%6];
      if(e<6.6){const c=n(way+60);return e>3.6&&e<4.8?c[1]:((way|0)+f*3+(dx<0?0:5)+400)%11===0?'#ffffff':c[0]}
      if(e<7.6)return BRASS[dx<0?3:1];
      return y<G-42?'#2a1740':C.wood[2]}),1);
    // behind the glass: the record on its plate, the arm, a row of records waiting
    const ry=G-61;S.part(scan(X-14,ry-14,X+14,ry+13,(x,y)=>{const dx=x-X,dy=y-ry,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx)+f*Math.PI/6;return r>13?null:r<1.2?'#ffffff':r<4.4?(Math.floor((a+20)/(Math.PI/2))%2?RED[2]:YOLK[2]):r>12.2?'#4a4264':Math.abs(Math.sin(a*1))>.955&&r>5?'#5e5480':(r|0)%2?'#1a1428':'#2c2440'}),1);
    S.limb([X+14,G-73],[X+13,G-63],1.8,1.6,STEEL,1).limb([X+13,G-63],[X+8,G-57],1.6,1.6,STEEL,1).blob([[X+14,G-74,2.2,2.2,BRASS]],1);
    for(let k=0;k<5;k++)S.part([[X-12+k,G-68-k,'#cfe0ff'],[X-11+k,G-68-k,'#cfe0ff']]);
    // the list of songs, and buttons that light one by one
    S.part(box(X-17,G-46,35,14,BRASS),1).part(fill(X-15,G-44,31,10,'#3a1f4a'));for(let r=0;r<3;r++)for(let i=0;i<2;i++)S.part(fill(X-14+i*15,G-43+r*3,14,2,'#fff1d8')).part(fill(X-13+i*15,G-43+r*3,6+(r+i)%3*2,1,[RED[2],SKY[1],MINT[1]][(r+i)%3]));
    for(let i=0;i<8;i++)S.part(fill(X-15+i*4,G-31,3,2,(i+f)%6<1?'#ffffff':[RED[2],YOLK[2]][i%2]),1);
    // the speaker: gold rays over red cloth
    S.part(scan(X-17,G-27,X+17,G-7,(x,y)=>{const dx=x-X,dy=y-G+7,e=Math.min(17-Math.abs(dx),y-G+27);if(e<1)return BRASS[dx<0?3:1];const a=Math.atan2(dy,dx);return Math.abs(((a/Math.PI*11)%1+1)%1-.5)<.17||Math.abs(Math.hypot(dx,dy)-11)<.8?BRASS[2]:(x+y)%2?RED[1]:RED[0]}),1);
    S.part(star(X,G-13,6,(x,y)=>x<X?YOLK[3]:YOLK[2]),1);
    S.part(box(X-27,G-6,54,6,C.wood),1).part(fill(X-26,G-5,52,1,BRASS[2]));for(const s of[-1,1])S.part(box(X+s*23-3,G-42,6,4,BRASS),1);
    S.part(star(X,G-85,5.5,(x,y)=>x<X?YOLK[3]:YOLK[2]),1);
  }];
  FR.jukebox=6;GL.jukebox={c:['#ff9ab8','#ffd08a','#fff0a0','#a0f0b4','#9adcff','#ceb4ff'],y:58,r:42};TOY.jukebox='music';

  // a marble fountain: water runs over three bowls into a basin with wishing coins in it
  A.fountain=[104,92,(S,X,G,room,K)=>{
    const f=K.f,M=MARBLE,WT=['#3f97d8','#6cbcec','#a4e0fa','#ffffff'],rnd=K.A.rand;
    // a bowl: the underside, the thick rim, and the water in it
    const bowl=(cy,rx,ry,deep,rim)=>{S.part(scan(X-rx,cy,X+rx,cy+deep+rim,(x,y)=>{const u=(x-X)/rx,v=(y-cy-rim)/deep;if(Math.abs(u)>1)return null;const e=ry*Math.sqrt(1-u*u);if(y<=cy+e+rim)return M[y<cy+e+1?3:u<-.4?2:u<.55?2:1];return u*u+Math.max(0,v)**1.6>1?null:M[u<-.55?3:u<.1?2:u<.6?1:0]}),1)
      .part(scan(X-rx,cy-ry,X+rx,cy+ry,(x,y)=>{const d=((x-X)/rx)**2+((y-cy)/ry)**2;if(d>1)return null;const w=((x-X)/(rx-3))**2+((y-cy)/(ry-1.1))**2;if(w>1)return y<cy?M[2]:M[3];return y<cy-ry*.45?WT[0]:Math.abs(Math.sin((Math.sqrt(w)*3.2-f/6)*Math.PI))>.93?WT[3]:(x+y*3+f)%9===0?WT[2]:WT[1]}))};
    // the big basin with gold and carved arches, standing on a step
    S.part(scan(X-40,G-5,X+40,G,(x,y)=>Math.abs(x-X)>40-(y<G-3?3:0)?null:M[y===G-5||y===G-3?3:x<X-20?2:y>G-2?0:1]),1);
    S.part(scan(X-47,G-19,X+47,G-4,(x,y)=>{const u=(x-X)/47,j=y-G+19;const w=j<5?1:1-(j-5)*.014;if(Math.abs(u)>w)return null;const sh=u<-.72?3:u<.2?2:u<.75?1:0;if(j===6)return BRASS[u<0?3:2];const a=((x-X+470)%12)-5.5;if(j>7&&j<14&&Math.abs(a)<4&&j-7>4-Math.sqrt(16-a*a))return M[Math.max(0,sh-1)];return M[sh]}),1);
    S.part(scan(X-47,G-25,X+47,G-13,(x,y)=>{const d=((x-X)/47)**2+((y-G+19)/6)**2;if(d>1)return null;const w=((x-X)/42.5)**2+((y-G+19)/4.3)**2;if(w>1)return y<G-19?M[2]:M[3];const p=Math.abs(Math.sin((Math.sqrt(w)*4-f/6)*Math.PI));return y<G-21?WT[0]:p>.95?WT[3]:p>.85?WT[2]:rnd(x,y,3)>.975?BRASS[2]:WT[1]}),1);
    // pillars and bowls, from the bottom up
    const post=(y0,y1,w)=>S.part(scan(X-w-3,y0,X+w+3,y1,(x,y)=>{const t=(y-y0)/(y1-y0),q=w*(.62+.38*Math.cos(t*Math.PI*2))+(t>.88||t<.1?1.6:0),u=(x-X)/q;return Math.abs(u)>1?null:M[u<-.4?3:u<.3?2:u<.75?1:0]}),1);
    post(G-37,G-17,6);bowl(G-41,24,4.6,7,3);post(G-55,G-41,4);bowl(G-59,12,2.8,4,2);
    // a gold lotus on top, water springing from it
    for(const[g,l]of[[-160,9],[-20,9],[-130,10],[-50,10],[-90,11]])S.shard(X,G-60,l,6,g,BRASS,1);
    // falling water: strands with bright beads running down them
    const run=(p,n,w,off)=>{for(let i=0;i<=n;i++){const[x,y]=p(i/n),b=(i-f+off+60)%6;for(let k=0;k<w;k++)S.part([[Math.round(x)+k,Math.round(y),b===0?'#ffffff':b<3?WT[3-(k&1)]:WT[2-(k&1)]]])}};
    for(const s of[-1,1]){run(t=>[X+s*t*9,G-70-Math.sin(Math.min(1,t*1.15)*Math.PI)*12+t*t*13],24,2,s+1);run(t=>[X+s*t*3.5,G-70-Math.sin(t*Math.PI)*16+t*8],22,1,3);
      run(t=>[X+s*(11+t*2.5),G-57+t*15],15,2,1+s);run(t=>[X+s*6-(s<0?1:0),G-55+t*13],13,1,4);
      run(t=>[X+s*(23+t*4),G-39+t*20],20,3,2-s);run(t=>[X+s*(17+t*2),G-36+t*19],19,1,5);run(t=>[X+s*(9+t),G-35+t*20],20,2,s+3)}
    // foam where it lands
    for(const[x,y,r]of[[-27,-19,4],[27,-19,4],[-19,-17,2],[19,-17,2],[-10,-15,3],[10,-15,3],[-13,-42,2],[13,-42,2]])for(let k=0;k<5;k++){const q=(f+k*2)%6;S.part([[X+x+Math.round((k-2)*r/2),G+y-(q<3?q:0),q<3?'#ffffff':WT[2]]])}
  }];
  FR.fountain=6;TOY.fountain='splash';

  // the golden hero: sword held high, cape flying, on a marble stand
  A.goldstatue=[82,106,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,M=MARBLE,B=['#6e420f','#a56a18','#d09430','#f0c662'],H=['#8a5516','#c98a22','#f2bf45','#ffeaa0'],b=G-25,D='#6a3f12';
    // the stand: two steps, a block with a gold plate, a red cord of cloth
    S.part(box(X-31,G-4,62,4,M),1).part(box(X-27,G-8,54,4,M),1).part(box(X-23,G-22,46,14,M),1).part(box(X-26,G-25,52,4,M),1);S.part(fill(X-25,G-22,50,1,BRASS[2])).part(fill(X-22,G-9,44,1,BRASS[2]));
    for(const[x,y,n]of[[-20,-19,5],[15,-14,6],[17,-19,3]])for(let i=0;i<n;i++)S.part([[X+x+i,G+y+(i>>1),M[1]]]);
    S.part(box(X-11,G-20,22,10,BRASS),1).part(star(X,G-15,4.6,()=>'#ffffff')).part(star(X,G-14.6,3.4,()=>RED[2]));for(const s of[-1,1])S.part([[X+s*9,G-18,BRASS[0]],[X+s*9,G-12,BRASS[0]],[X+s*7,G-15,BRASS[0]],[X+s*6,G-15,BRASS[0]]]);
    // the cape, blown to the left, in folds
    S.part(poly([[X-7,b-33],[X+7,b-33],[X+8,b-14],[X-1,b-6],[X-9,b-9],[X-16,b-3],[X-21,b-9],[X-31,b-7],[X-27,b-17],[X-16,b-25]],(x,y)=>{const w=Math.sin((x-X)*.55+(y-b)*.32);return B[w>.6?3:w>-.1?2:w>-.7?1:0]}),1);
    // the sword, a broad blade with a red stone in the guard
    const hx=X+18,hy=b-45;S.part(poly([[hx-2.4,hy-4],[hx+4.4,hy-4],[hx+6.4,hy-24],[hx+3.4,hy-29.5],[hx-.6,hy-24]],(x,y)=>{const m=x-hx-1-(hy-y)*.09;return m<-.6?'#fffbe0':m<.6?H[3]:H[1]}),1);
    // legs and boots
    S.limb([X-4,b-15],[X-9,b-4],7,6,B,1).limb([X+4,b-15],[X+8,b-4],7,6,H,1);S.blob([[X-10.5,b-2.5,5.5,3,B]],1).blob([[X+10,b-2.5,6,3,H]],1);S.part(fill(X-12,b-7,7,2,B[3])).part(fill(X+5,b-7,7,2,H[3]));
    // the arm on the hip, the body, belt and tunic
    S.limb([X-8,b-28],[X-16,b-22],5.4,4.6,B,1).limb([X-16,b-22],[X-8,b-17],4.6,4.6,B,1);
    S.part(poly([[X-8,b-31],[X+8,b-31],[X+9,b-22],[X+12,b-10],[X+5,b-12],[X,b-9],[X-5,b-12],[X-12,b-10],[X-9,b-22]],(x,y)=>{const u=x-X;return y>b-18&&(u+30)%6===0?H[1]:H[u<-5?3:u<4?2:u<8?1:0]}),1);
    S.part(fill(X-9,b-20,19,3,B[1]),1).part(box(X-2,b-21,5,5,['#a56a18','#f2bf45','#ffeaa0','#ffffff']),1).part([[X,b-19,RED[2]],[X+1,b-19,RED[1]]]);for(let i=0;i<5;i++)S.part([[X-6+i,b-29+i,H[3]],[X-6+i,b-28+i,H[1]]]);
    // the scarf, the raised arm and the hand round the hilt
    S.limb([X+8,b-28],[X+16,b-34],5.6,5,H,1).limb([X+16,b-34],[X+18,b-43],5,4.4,H,1).limb([hx,hy+3],[hx+1,hy-3],2.4,2.4,B,1).part(box(hx-5,hy-6,13,3,BRASS),1).blob([[hx+1.5,hy-4.5,2,2,RED]],1).blob([[X+18,b-44,3.2,3,H]],1);
    // the head: a calm face, and hair swept into points
    S.limb([X-7,b-31],[X+7,b-31],5,5,B,1).limb([X-8,b-31],[X-19,b-35],4.4,2.4,B,1);
    for(const[a,l,w,x,y]of[[176,13,9,-6,-42],[-160,17,10,-5,-45],[-132,18,10,-4,-47],[-105,16,10,0,-49],[-76,15,9,4,-49],[-48,12,8,6,-47]])S.shard(X+x,b+y,l,w,a,B,1);
    S.blob([[X,b-43,12.5,11.5,B]],1);
    S.blob([[X+1.5,b-39,10.5,8.6,H]],1,(x,y,t)=>H[t<1?1:t<3?2:3]);
    // locks falling over the forehead
    for(const[x,l,g]of[[-7,13,104],[-2,11,92],[3,11,74],[8,10,60]])S.shard(X+x,b-52,l,7,g,B,1);
    S.part([[X-6,b-51,'#ffeaa0'],[X-5,b-52,'#ffeaa0'],[X-7,b-50,'#ffeaa0'],[X-4,b-52,'#ffeaa0'],[X+1,b-52,'#ffeaa0'],[X+2,b-52,'#ffeaa0']]);
    for(const x of[X-1,X+6])S.part([...fill(x,b-40,2,4,D),[x,b-40,'#fffbe0']]);S.part([[X+2,b-34,D],[X+3,b-33,D],[X+4,b-33,D],[X+5,b-34,D],[X-3,b-36,H[1]],[X-4,b-36,H[1]],[X+9,b-36,H[1]],[X+10,b-36,H[1]]]);
    // light running over it
    const T=[[hx+4,hy-26,3],[X-7,b-52,2],[X-22,b-14,2],[X+8,b-12,2],[X+19,G-20,2],[X-20,G-23,2]];T.forEach(([x,y,r],i)=>{const q=(f+i*2)%6;if(q<3)twinkle(S,Math.round(x),Math.round(y),'#fff6c4',[1,r,1][q])});
  }];
  FR.goldstatue=6;GL.goldstatue={c:'#ffe28a',y:58,r:46};TOY.goldstatue='sparkle';
}
