'use strict';
// pets (see js/pets.js), second collection: minirobo, isleturtle, and the super rare cloudsheep, tigercub, starwhale
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round;
  const INK='#2a2236',GLINT='#ffffff',BLUSH='#ffa3bd',MOUTH='#b8587a';
  // fill every pixel where inside(x,y) holds, shaded 4 tones (dark..light, light from the upper left) by a reference ellipse
  const fill=(g,inside,cx,cy,rx,ry,c)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const px=x+.5,py=y+.5;if(!inside(px,py))continue;
    const dx=(px-cx)/rx,dy=(py-cy)/ry,s=dx*.55+dy*.75,spot=(dx+.4)**2+(dy+.5)**2<.045;
    g[y][x]=spot||s<-.66?c[3]:s<.22?c[2]:s<.62?c[1]:c[0]}};
  const ell=(cx,cy,rx,ry)=>(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
  const oval=(g,cx,cy,rx,ry,c)=>fill(g,ell(cx,cy,rx,ry),cx,cy,rx,ry,c);
  const px=(g,pts,c)=>pts.forEach(([x,y])=>K.dot(g,x,y,c));
  // big shiny eye, 2 wide and h tall; shut = a closed line; happy = ^
  const eye=(g,x,y,st,h=3,iris='#5e4c82',ink=INK)=>{
    if(st==='shut')return px(g,[[x,y+h-1],[x+1,y+h-1],[x-1,y+h-2]],ink);
    if(st==='happy')return px(g,[[x-1,y+h-1],[x,y+h-2],[x+1,y+h-2],[x+2,y+h-1]],ink);
    for(let j=0;j<h;j++)px(g,[[x,y+j],[x+1,y+j]],ink);
    K.dot(g,x,y,GLINT);if(h>3)K.dot(g,x,y+1,GLINT);K.dot(g,x+1,y+h-1,iris)};
  const heart=(g,x,y)=>K.put(g,['ab.bb','abbbb','.bbbc','..c..'],{a:'#ffd3df',b:'#ff5c8a',c:'#e0406e'},x,y);
  const spark=(g,x,y,big)=>{K.dot(g,x,y,'#ffffff');if(big)px(g,[[x-1,y],[x+1,y],[x,y-1],[x,y+1]],'#ffd84a');else px(g,[[x-1,y-1],[x+1,y+1],[x+1,y-1],[x-1,y+1]],'#fff09a')};
  // shared motion (as in a.js): jump height and squash (+ wide, - tall) for hop (12 ticks) and cheer (20 ticks)
  const hopLift=k=>R(4*S(PI*k/12));
  const hopSquash=k=>k===0?1:k===1||k===11?.45:k>=4&&k<=8?-.5:0;
  const cheerLift=k=>k>=3&&k<=15?R(5*S(PI*(k-3)/12)):0;
  const cheerSquash=k=>k===1||k===2||k===16?1:k===0||k===17?.45:k>=5&&k<=12?-.6:0;
  const cheerAir=k=>k>=3&&k<=16;
  const cheerFx=(g,k,x,y)=>{if(k>=4&&k<=18)heart(g,x,y-((k-4)>>2));
    if(k>=6&&k<=17){const b=(k>>1)%2===0,u=(k-6)>>2;spark(g,x-2,y+1-u,b);spark(g,x+4,y+5-u,!b)}};
  const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
  const shadow=(g,x,w,c='#8ea6cc')=>{for(let i=0;i<w;i++)K.dot(g,x-(w>>1)+i,H-1,c)};
  // a box with a lit top-left edge and cut corners
  const box=(g,x0,y0,x1,y1,c,cut=1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(cut&&(x===x0||x===x1)&&(y===y0||y===y1))continue;K.dot(g,x,y,y===y1||x===x1?c[0]:y===y0||x===x0?c[3]:x-x0>(x1-x0)*.66?c[1]:c[2])}};
  // twinkles for the rare ones: dot, star, dot, each at its own phase; frame number only
  const twinkle=(g,k,list,col,per=16)=>list.forEach(([x,y,o],i)=>{const p=(k+o)%per,c=col[(i+((k+o)/per|0))%col.length];
    if(p===0||p===5)K.dot(g,x,y,c);else if(p>=1&&p<=4){K.dot(g,x,y,'#ffffff');px(g,[[x-1,y],[x+1,y],[x,y-1],[x,y+1]],c);if(p===2||p===3)px(g,[[x-2,y],[x+2,y],[x,y-2],[x,y+2]],mix(c,'#ffffff',.3))}});

  K.more={INK,GLINT,BLUSH,MOUTH,fill,ell,oval,px,eye,heart,spark,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx,mix,shadow,box,twinkle}; // js/pets/g.js and h.js use them too

  // ---------- minirobo: a palm-sized robot whose face is a little screen ----------
  const RB=['#7f8cb4','#b9c5e0','#e9effb','#ffffff'],RT=['#0f7a86','#1fb0b4','#5fe0d4','#c0fff0'],RO=['#b8481c','#ff8a2e','#ffc26a'],SCR=['#141b38','#1e2a52','#33467e'],CY='#6ff4ff';
  const minirobo=({lift=0,sq=0,face='open',look=0,lamp=0,arm=0,tread=0,jet=0,heartOn=0,tilt=0,fx})=>{
    let g=K.blank();const o=-lift,q=R(sq);
    // little jets under it when it jumps
    if(jet)for(const x of[9,17]){px(g,[[x,H+o],[x+1,H+o]],'#fff6c0');px(g,[[x,H+1+o],[x+1,H+1+o]],jet%2?'#ffb03a':'#ffe27a');K.dot(g,x+jet%2,H+2+o,'#ff7a2e')}
    // treads with moving lugs
    const ty=H-4+o;box(g,7,ty,20,ty+3,['#20243c','#2f3554','#454d74','#6a749e']);
    for(let x=8;x<20;x++)if((x+tread)%3===0){K.dot(g,x,ty+3,'#8e98c0');K.dot(g,39-x-12,ty,'#8e98c0')}
    for(const x of[9,13,17])px(g,[[x,ty+1],[x+1,ty+1],[x,ty+2],[x+1,ty+2]],'#ffc26a'),K.dot(g,x+1,ty+2,'#d9782a');
    // body: white shell, a heart lamp, orange belt
    const by=15+o+q;box(g,9,by,18,ty,RB);px(g,[[10,by+4],[11,by+4],[12,by+4],[13,by+4],[14,by+4],[15,by+4],[16,by+4],[17,by+4]],RO[1]);K.dot(g,10,by+4,RO[2]);K.dot(g,17,by+4,RO[0]);
    K.put(g,['h.h','hhh','.h.'],{h:heartOn?'#ff4f86':'#e07aa0'},14,by+1);if(heartOn)K.dot(g,14,by+1,'#ffd0e0');px(g,[[11,by+2]],'#5fe08a');px(g,[[12,by+2]],lamp?'#ffe27a':'#c89a3a');
    // arms: grey tubes with teal mitts
    const A=(x,s,up)=>{if(up){px(g,[[x,by+1],[x+s,by],[x+s,by-1]],'#8e98c0');const mx=s<0?x-3:x+1;box(g,mx,by-4-(up>1),mx+2,by-2-(up>1),RT)}else{px(g,[[x,by+1],[x+s,by+2]],'#8e98c0');const mx=s<0?x-3:x+1;box(g,mx,by+3,mx+2,by+5,RT)}};
    A(8,-1,arm===3?0:arm);A(19,1,arm);
    // head: a wide shell with a dark screen, ear bolts and an antenna
    const hx=tilt,hy=6+o+q;
    K.dot(g,14+hx,hy-1,'#8e98c0');px(g,[[13+hx,hy-3],[14+hx,hy-3],[13+hx,hy-2],[14+hx,hy-2]],lamp?'#ff5c5c':'#c23a4a');K.dot(g,13+hx,hy-3,lamp?'#ffe0d0':'#ff9a9a');
    box(g,4+hx,hy+3,6+hx,hy+6,RT);box(g,21+hx,hy+3,23+hx,hy+6,RT);
    box(g,6+hx,hy,21+hx,hy+8,RB);K.dot(g,7+hx,hy+1,RB[3]);K.dot(g,20+hx,hy+1,RB[1]);
    for(let y=hy+2;y<=hy+7;y++)for(let x=8;x<=19;x++)if(!((x===8||x===19)&&(y===hy+2||y===hy+7)))K.dot(g,x+hx,y,x+y-hy<12?SCR[2]:x+y-hy<14?SCR[1]:SCR[0]);
    const ex=10+hx+look,e2=16+hx+look,ey=hy+3;
    if(face==='open')for(const x of[ex,e2]){px(g,[[x,ey],[x+1,ey],[x,ey+1],[x+1,ey+1],[x,ey+2],[x+1,ey+2]],CY);K.dot(g,x,ey,'#ffffff')}
    else if(face==='shut')for(const x of[ex,e2])px(g,[[x,ey+1],[x+1,ey+1]],CY);
    else if(face==='happy')for(const x of[ex,e2])px(g,[[x-1,ey+1],[x,ey],[x+1,ey],[x+2,ey+1]],'#b6ff9a');
    else for(const x of[ex-1,e2-1])K.put(g,['h.h','hhh','.h.'],{h:'#ff6f9c'},x,ey);
    if(face!=='shut')px(g,[[13+hx+look,ey+3],[14+hx+look,ey+3]],face==='open'?CY:'#ff9ac0');px(g,[[9+hx,ey+3],[18+hx,ey+3]],'#ff7fa8');
    if(fx)fx(g);return K.outline(g)};
  PETS.minirobo={draw(m,k){
    if(m==='hop'){const l=R(3*S(PI*k/12));return minirobo({lift:l,tread:k,jet:l>0?1+(k>>1)%2:0,lamp:(k>>2)%2,arm:l>1?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return minirobo({lift:R(cheerLift(k)*.6),face:air?(k>=9&&k<=13?'love':'happy'):'open',jet:air&&k<15?1+(k>>1)%2:0,arm:air?1+(k>>1)%2:0,lamp:(k>>1)%2,heartOn:air,tread:k,fx:g=>cheerFx(g,k,0,2)})}
    k%=64;return minirobo({look:k>=12&&k<22?1:k>=24&&k<32?-1:0,tilt:k>=12&&k<22?1:0,face:k===8||k===9||k===48||k===49?'shut':k>=36&&k<46?'happy':'open',lamp:(k>>3)%2,heartOn:k%16<4,arm:k>=36&&k<46?((k>>1)%2?3:0):0,sq:k%32>=16&&k%32<24?1:0,tread:k>=12&&k<22?k:k>=24&&k<32?-k+99:0})}};

  // ---------- isleturtle: carries a whole tiny island, with a palm tree, a beach and a crab ----------
  const TG=['#1f6e5a','#38a07a','#74d49a','#c4f6bc'],SHL=['#5e3a2a','#8e5c36','#bf8848','#ebbd72'],SAND=['#d9a860','#f3d391','#fff0c0'],GR=['#2f8a46','#5cc25a','#a4ec7c'],PL=['#1c7a4a','#38b45e','#8cec78'];
  const isleturtle=({lift=0,sway=0,blink,eyes,legs=0,head=0,crab=0,nut=0,tail=0,fx})=>{
    const g=K.blank(),o=-lift;
    // tail and legs
    px(g,[[1,20+o-tail],[2,20+o]],TG[1]);
    const leg=(x,d,c)=>{px(g,[[x+d,20+o],[x+1+d,20+o],[x+2+d,20+o],[x+d,21+o],[x+1+d,21+o],[x+2+d,21+o],[x+d,22+o],[x+1+d,22+o],[x+2+d,22+o]],TG[c]);px(g,[[x+d,H-1+o],[x+1+d,H-1+o],[x+2+d,H-1+o]],TG[Math.max(0,c-1)]);K.dot(g,x+2+d,H-1+o,'#eafbd0')};
    leg(4,legs,1);leg(13,-legs,2);
    // the shell: a low dome with plates, a pale rim under it
    fill(g,(X,Y)=>ell(10.4,20.4+o,9,7)(X,Y)&&Y<20.6+o,10.4,18.4+o,9.4,5.4,SHL);
    px(g,[[5,18+o],[6,17+o],[7,18+o],[8,17+o],[11,18+o],[12,17+o],[13,18+o],[14,17+o],[16,18+o]],SHL[0]);
    for(let x=2;x<=18;x++)K.dot(g,x,20+o,x<7?'#ffe8ae':x<14?'#f0cf88':'#c89a58');
    // the island: sand, then grass
    for(let x=3;x<=17;x++){const e=Math.abs(x-10);K.dot(g,x,15+o+(e>5?1:0),x<8?SAND[2]:x<14?SAND[1]:SAND[0]);if(e<6)K.dot(g,x,14+o,x<8?SAND[2]:SAND[1]);if(e<6)K.dot(g,x-1,13+o,x<9?GR[2]:x<13?GR[1]:GR[0]);if(e<4)K.dot(g,x-1,12+o,x<10?GR[2]:GR[1])}
    K.dot(g,13,12+o,'#ff9ac0');K.dot(g,14,12+o,'#fff0a0'); // a flower
    px(g,[[4,14+o],[16,16+o]],'#8fe8f4'); // the tide
    // palm: a curved trunk, five drooping fronds, two coconuts
    const T=[[9,12],[9,11],[8,10],[8,9],[8,8],[9,7],[9,6]].map(([x,y],i)=>[x+(i>4?sway:i>2?sway*.5:0),y+o]);
    T.forEach(([x,y],i)=>{K.dot(g,x,y,i%2?'#a86c3c':'#d99a5a');K.dot(g,x+1,y,'#7a4a2c')});
    const cx=R(9+sway),cy=5+o;
    for(const[dx,dy,l]of[[-1,.05,6],[-.75,-.55,5],[.75,-.55,5],[1,.05,6]])for(let i=1;i<=l;i++){const X=cx+(dx>0?1:0)+dx*i,Y=cy+dy*i+(i>2?(i-2)**2*.22:0)+(i>3?Math.abs(sway)*.4:0);K.dot(g,X,Y,i<3?PL[1]:PL[2]);K.dot(g,X,Y+1,i%2?PL[0]:PL[1])}
    px(g,[[cx,cy-1],[cx+1,cy-1],[cx,cy],[cx+1,cy]],PL[1]);px(g,[[cx,cy-2]],PL[2]);
    px(g,[[cx-1,cy+1+nut],[cx+2,cy+1+nut]],'#6a3a22');px(g,[[cx-1,cy+1+nut]],'#a0643a');
    // a tiny red crab on the beach
    const kx=3-crab;px(g,[[kx,14+o],[kx+1,14+o]],'#ff4a3e');px(g,[[kx-1,13+o-(crab?1:0)],[kx+2,13+o]],'#ff8a6a');
    // head: big and round
    const hx=21.4,hy=15.4+o+head;
    fill(g,(X,Y)=>ell(18.6,19.4+o,3,2.2)(X,Y),18.6,19+o,3.4,2.6,TG);
    oval(g,hx,hy,5.2,4.9,TG);fill(g,ell(hx+.8,hy+2.9,3.6,1.8),hx,hy+2.6,4,2,['#a8dca0','#d4f4ba','#f2ffdc','#ffffff']);
    const ey=R(hy-1.8),st=eyes||(blink?'shut':'open');eye(g,19,ey,st,3,'#2f7a6a');eye(g,23,ey,st,3,'#2f7a6a');
    px(g,[[17,ey+3],[18,ey+3],[25,ey+3]],BLUSH);
    if(st==='happy')px(g,[[21,ey+3],[22,ey+4],[23,ey+3]],MOUTH);else px(g,[[21,ey+4],[22,ey+4]],MOUTH);
    if(fx)fx(g);return K.outline(g)};
  PETS.isleturtle={draw(m,k){
    if(m==='hop'){const a=S(2*PI*k/12);return isleturtle({lift:R(1.6*S(PI*k/12)),legs:R(a),sway:R(-a),nut:k>7&&k<10?1:0,head:a>.5?-1:0,crab:k>5?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return isleturtle({lift:R(cheerLift(k)*.45),eyes:air?'happy':'open',legs:air?(k>>1)%2?1:-1:0,sway:air?R(1.3*S(2*PI*k/8)):0,nut:(k>>1)%2,crab:(k>>1)%2,head:air?-1:0,fx:g=>cheerFx(g,k,21,4)})}
    k%=64;return isleturtle({sway:R(1.1*S(2*PI*k/32)),head:k>=30&&k<44?-1:0,blink:k===24||k===25||k===52||k===53,crab:k>=8&&k<14||k>=40&&k<48?1:0,tail:k%16<3?1:0})}};

  // ---------- cloudsheep (super rare): a lamb made of cloud, golden horns, a rainbow for a tail, stars falling from its wool ----------
  const CW=['#c4a8ea','#e2d2fa','#f8f3ff','#ffffff'],CF=['#dba58c','#f8cfb4','#ffe8d6','#fff8f0'],GH=['#c8871a','#f2bb38','#ffe58a'],BOW=['#ff8fb4','#ffb46e','#ffe76e','#8eeaa0','#7ecbff','#b99cff'];
  const cloudsheep=({y=0,blink,eyes,ph=0,legs=0,bow=0,nod=0,puff=0,sh=9,fx})=>{
    let g=K.blank();const o=-y;
    // the rainbow streams out behind
    for(let x=0;x<=8;x++)BOW.forEach((c,i)=>{const Y=11+i+o+R(1.3*S(x*.7+bow)*(9-x)/9);K.dot(g,x,Y,x<2&&(x+i+R(bow))%2?mix(c,'#ffffff',.55):c)});
    // legs with golden hooves
    for(const[x,d,c]of[[8,legs,1],[11,-legs,2],[15,legs,1],[17,-legs,2]]){px(g,[[x,19+o+(d>0?-1:0)],[x+1,19+o+(d>0?-1:0)],[x,20+o+(d>0?-1:0)],[x+1,20+o+(d>0?-1:0)]],CF[c]);px(g,[[x,21+o+(d>0?-1:0)],[x+1,21+o+(d>0?-1:0)]],GH[c])}
    // the cloud: puffs that swell in turn
    const P=[[7.4,14,3.4],[8.6,10.4,3.3],[12.4,8.8,3.5],[16,10.6,3.3],[16.4,14.8,3.4],[12.4,16.4,3.5],[8.8,16.4,3],[12,12.6,5]].map(([x,yy,r],i)=>[x,yy+o,r+.45*S(ph+i*1.7)+puff]);
    fill(g,(X,Y)=>P.some(([x,yy,r])=>(X-x)**2+(Y-yy)**2<=r*r),12,12.4+o,8,7.6,CW);
    // each puff has its own curl; the underside blushes pink
    for(const[x,yy]of P.slice(0,7)){px(g,[[R(x-1),R(yy+1)],[R(x),R(yy+1.6)],[R(x+1),R(yy+1)]],CW[1])}
    for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++)if(g[Y][X]===CW[0]&&(X+Y)%2)g[Y][X]='#ffc4e0';
    // head: peach face, floppy ears, curled horns, a tuft of cloud on top
    const hx=20.4,hy=11.6+o+nod;
        oval(g,hx,hy,5,4.7,CF);
    
    for(const[x,s]of[[14,1],[23,-1]])K.put(g,s>0?['.cc.','cbba','cb.b','.bba']:['.cb.','bbba','c.ba','abb.'],{a:GH[0],b:GH[1],c:GH[2]},x,R(hy-4));
    const Q=[[hx-1.8,hy-4,1.9],[hx+1.5,hy-4.2,1.9],[hx,hy-5,2]];fill(g,(X,Y)=>Q.some(([x,yy,r])=>(X-x)**2+(Y-yy)**2<=r*r),hx,hy-4,3.6,2.8,CW);
    const ey=R(hy-1.6),st=eyes||(blink?'shut':'open');eye(g,18,ey,st,3,'#8a6ad0');eye(g,22,ey,st,3,'#8a6ad0');
    px(g,[[17,ey+3],[24,ey+3]],BLUSH);px(g,[[20,ey+3],[21,ey+3]],'#d8788c');if(st==='happy')px(g,[[20,ey+4],[21,ey+4]],MOUTH);
    // a star bell
    px(g,[[18,R(hy+5)],[17,R(hy+6)],[18,R(hy+6)],[19,R(hy+6)],[18,R(hy+7)]],GH[1]);K.dot(g,18,R(hy+6),'#fffbe0');
    if(fx)fx(g);g=K.outline(g);shadow(g,13,sh);return g};
  const csTw=[[2,6,0],[25,4,6],[4,21,11],[26,19,3],[21,2,9]],csC=['#fff3a8','#ffd1ec','#c9f1ff','#e0d0ff'];
  // stars that drop out of the wool and fade before the ground
  const fall=(g,t,o)=>[[8,0],[14,10],[19,5]].forEach(([x,p])=>{const u=(t+p)%20;if(u<9){const Y=19+(u>>1)-o;if(Y<H-1&&!g[Y][x])K.dot(g,x,Y,u<4?'#fff3a8':u<7?'#ffd07a':'#c9a6e8')}});
  PETS.cloudsheep={draw(m,k){
    let g;const t=m==='idle'?k:k*2;
    if(m==='hop'){const a=S(PI*k/12),y=R(1+2*a);g=cloudsheep({y,ph:k*PI/6,legs:k<6?1:-1,bow:-k*PI/6,nod:a>.6?-1:0,sh:a>.6?6:8});fall(g,t,y)}
    else if(m==='cheer'){const air=cheerAir(k),y=1+R(cheerLift(k)*.4);g=cloudsheep({y,ph:k*PI/5,legs:air?((k>>1)%2?1:-1):0,bow:-k*PI/5,eyes:air?'happy':'open',puff:air?.3:0,sh:air?6:8,fx:g=>cheerFx(g,k,0,4)});fall(g,t,y)}
    else{k%=60;const y=1+R(.8*S(2*PI*k/60));g=cloudsheep({y,ph:2*PI*k/30,bow:-2*PI*k/20,blink:k===40||k===41,nod:k>=20&&k<30?1:0,sh:y>1?7:9});fall(g,t,y)}
    twinkle(g,t,m==='cheer'?csTw:csTw.slice(0,4),csC);return g}};

  // ---------- tigercub (super rare): a cub that crackles; its stripes light up and lightning jumps round it ----------
  const TC=['#c46a18','#f2a02c','#ffcb52','#fff0a0'],TW=['#d8c0a8','#f6e8d6','#ffffff','#ffffff'],ST='#35265e',EL=['#1fa8ff','#6ff0ff','#e8ffff'];
  const tigercub=({lift=0,sq=0,blink,eyes,tail=0,legs=0,charge=0,head=0,ear=0,fx})=>{
    const g=K.blank(),o=-lift,sc=charge>1?EL[1]:charge?EL[0]:ST;
    // tail: ringed, held high, ending in a lightning bolt
    const Tl=[[4,18],[3,17],[2,16],[2,15],[2,14],[3,13]].map(([x,y],i)=>[x+(i>2?tail:0),y+o]);
    Tl.forEach(([x,y],i)=>px(g,[[x,y],[x+1,y]],i%2?sc:TC[2]));
    K.put(g,['..ab','.ab.','abbc','..b.','.b..'],{a:'#ffffff',b:charge?EL[1]:'#ffe14a',c:charge?EL[0]:'#ffb52e'},2+tail,8+o);
    // legs with white paws
    for(const[x,d,c]of[[5,legs,1],[8,-legs,2],[13,legs,1],[16,-legs,2]]){px(g,[[x+d,20+o],[x+1+d,20+o],[x+2+d,20+o],[x+d,21+o],[x+1+d,21+o],[x+2+d,21+o]],TC[c]);px(g,[[x+d,22+o],[x+1+d,22+o],[x+2+d,22+o],[x+d,H-1+o],[x+1+d,H-1+o],[x+2+d,H-1+o]],TW[c])}
    const by=17.4+o+sq*.6;oval(g,10.6,by,7,4-sq*.4,TC);fill(g,ell(11.4,by+2.6,5,1.6),11,by+2.6,5,2,TW);
    for(const x of[6,9,12])px(g,[[x,R(by-3)],[x,R(by-2)],[x+(x<10?-1:0),R(by-1)]],sc);
    // head: round ears, white cheeks, a mark on the brow
    const hx=18.4,hy=12+o+head+sq*.5;
    oval(g,hx-5-ear*.3,hy-4.2,2.3,2.2,TC);K.dot(g,R(hx-5.6),R(hy-4.6),'#ff9a7a');K.dot(g,R(hx-4.6),R(hy-4.6),'#ff9a7a');
    oval(g,hx+5,hy-4.2,2.3,2.2,TC);K.dot(g,R(hx+4.2),R(hy-4.6),'#f08868');K.dot(g,R(hx+5.2),R(hy-4.6),'#f08868');
    oval(g,hx,hy,7,5.4,TC);
    fill(g,(X,Y)=>ell(hx-3,hy+3,2.9,2)(X,Y)||ell(hx+3,hy+3,2.9,2)(X,Y)||ell(hx,hy+2.8,2.2,2.2)(X,Y),hx,hy+2.4,6,3,TW);
    // brow: three bars and a stem; two stripes on each cheek
    px(g,[[17,R(hy-5)],[18,R(hy-5)],[19,R(hy-5)],[18,R(hy-4)],[17,R(hy-3)],[18,R(hy-3)],[19,R(hy-3)]],sc);
    px(g,[[12,R(hy-.6)],[13,R(hy-.6)],[12,R(hy+1.4)],[24,R(hy-.6)],[23,R(hy-.6)],[24,R(hy+1.4)]],sc);
    const ey=R(hy-1.4),st=eyes||(blink?'shut':'open');eye(g,15,ey,st,3,charge?EL[1]:'#2f9ad0');eye(g,20,ey,st,3,charge?EL[1]:'#2f9ad0');
    px(g,[[14,ey+3],[22,ey+3]],BLUSH);px(g,[[18,ey+2],[17,ey+2]],'#d8506e');
    if(st==='happy'){px(g,[[16,ey+3],[19,ey+3]],MOUTH);px(g,[[17,ey+4],[18,ey+4]],'#8a3050');K.dot(g,16,ey+4,'#ffffff')}else{px(g,[[16,ey+3],[17,ey+4],[18,ey+4],[19,ey+3]],MOUTH)}
    if(fx)fx(g);return K.outline(g)};
  // little bolts that jump up for three ticks at a time, after the outline so they stay bright
  const BOLT=[['..a','.ab','ab.','.ba','.a.','a..'],['a..','ba.','.ab','.a.','..a'],['.a','ab','ba','.a']];
  const bolts=(g,t,list)=>list.forEach(([x,y,p,n],i)=>{const u=(t+p)%n;if(u<4)K.put(g,BOLT[(i+u)%3],{a:u<2?'#ffffff':EL[1],b:u%2?EL[0]:'#ffe14a'},x,y)});
  const tgTw=[[25,20,2],[1,5,8],[22,2,13]],tgC=['#ffe98a','#a8f4ff'];
  PETS.tigercub={draw(m,k){
    let g;const t=m==='idle'?k:k*2;
    if(m==='hop'){const a=S(2*PI*k/12);g=tigercub({lift:R(3*S(PI*k/12)),sq:hopSquash(k),legs:R(a),tail:a>0?1:0,charge:k>=4&&k<=7?1+(k%2):0,ear:k>3&&k<9?1:0})}
    else if(m==='cheer'){const air=cheerAir(k);g=tigercub({lift:R(cheerLift(k)*.7),sq:cheerSquash(k),eyes:air?'happy':'open',legs:air?1:0,tail:(k>>1)%2,charge:air?1+((k>>1)%2):0,fx:g=>cheerFx(g,k,7,3)})}
    else{k%=56;g=tigercub({sq:S(2*PI*k/28)*.3,tail:k%14<7?0:1,blink:k===22||k===23,charge:k>=36&&k<46?1+((k>>1)%2):0,head:k>=36&&k<46?-1:0,ear:k>=10&&k<13?1:0})}
    bolts(g,t,m==='cheer'?[[0,1,0,10],[24,14,4,9],[25,3,7,12]]:[[9,3,0,28],[0,1,12,26],[25,14,20,31]]);
    twinkle(g,t,tgTw,tgC,22);return g}};

  // ---------- starwhale (super rare): a baby whale with the night sky on its back; it breathes out stars and leaves a trail of them ----------
  const WB=['#5a4fc0','#8f86e8','#c9c2ff','#f3efff'];
  const starwhale=({y=0,tail=0,fin=0,blink,eyes,t=0,spout=0,roll=0,sh=9,fx})=>{
    let g=K.blank();const o=-y,cx=14.6,cy=12.4+o,rx=9.6,ry=6.5;
    const sky=(X,Y)=>{const u=(X-cx)/rx,v=(Y-cy)/ry,n=(1-Math.abs(v+.12+.32*S(u*3.1+.6))*4.2)*(u>.1?Math.max(0,1-(u-.1)*3.4):1),d=v+u*.35;
      if(d<-.72)return'#7f8cff';if(n>.72)return'#f08ae0';if(n>.36)return'#b45ce0';if(n>.05)return'#7a48c8';return u>.24?(d<.42?'#6a70ee':'#5154d2'):d<-.2?'#4a4cc8':d<.35?'#3a34a4':'#2c2580'};
    // tail: a narrowing stem and two flukes
    const ty=cy-3-tail;
    for(let i=0;i<7;i++){const X=7.5-i*.95,Y=cy+1-i*.75*(1+tail*.12),r=2.9-i*.3;for(let y=0;y<H;y++)for(let x=0;x<8;x++)if((x+.5-X)**2+(y+.5-Y)**2<=r*r)g[y][x]=sky(x+.5,y+.5)}
    K.put(g,['aa..bb','abb.bc','.abbc.','..bc..'],{a:'#8f9cff',b:'#4a4cc8',c:'#2c2580'},0,R(ty-4.2));
    // body
    const L=['#ffffff','#fff3a8','#a8ecff','#ffc4ee'];
    for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const x=X+.5,yy=Y+.5,u=(x-cx)/rx,v=(yy-cy)/ry;if(u*u+v*v>1)continue;g[Y][X]=v+u*-.12>.34?(v>.78?WB[0]:X%3===0&&v>.44?WB[1]:v>.6?WB[1]:WB[2]):sky(x,yy)}
    // constellations on its back, each star blinking in its own time
    [[8,-3],[11,-5],[13,-2],[16,-5],[10,0],[18,-4],[7,-1]].forEach(([x,d],i)=>{const p=(t+i*7)%28;K.dot(g,x,R(cy+d),p<20?(p<3?'#ffffff':L[i%4]):'#6f6ae0');if(p<3&&i%2===0){K.dot(g,x-1,R(cy+d),L[i%4]);K.dot(g,x+1,R(cy+d),L[i%4])}});
    px(g,[[12,R(cy-3)],[17,R(cy-4)]],'#7a78e8');
    // fin
    K.put(g,fin>0?['...a','..ab','.abb','bbb.']:fin<0?['abb.','.abb','..ab','...a']:['ab..','abb.','.abb','..bb'],{a:'#8f9cff',b:'#4a4cc8'},11,R(cy+(fin>0?1:3)));
    // face
    const ey=R(cy-1.8),st=eyes||(blink?'shut':'open'),lid=st==='open'?INK:'#f3efff';
    eye(g,19,ey,st,4,'#7ae0ff',lid);px(g,[[17,ey+4],[18,ey+4],[21,ey+4],[22,ey+4]],'#ff9ad0');
    if(st==='happy')px(g,[[21,ey+5],[22,ey+5],[23,ey+4]],'#7a3a8a');else px(g,[[22,ey+5],[23,ey+4]],'#7a3a8a');
    if(fx)fx(g);g=K.outline(g);
    // the spout: stars that arc up and fall to both sides
    if(spout){const top=R(cy-ry);for(let i=0;i<6;i++){const u=spout-i*1.4;if(u<0||u>8)continue;for(const s of[-1,1]){const X=R(14.5+s*(.5+u*.62)),Y=R(top+1-u*2+u*u*.26);if(Y>=0&&!(g[Y]||[])[X])K.dot(g,X,Y,['#ffffff','#fff3a8','#a8ecff','#ffd1ec'][(i+(s>0?1:0))%4])}}}
    shadow(g,14,sh,'#8f8ae0');return g};
  const swTw=[[2,17,0],[25,4,7],[4,3,12],[26,18,17],[7,20,5]],swC=['#fff3a8','#a8ecff','#ffd1ec'];
  // the trail: stars drifting back from the tail, shrinking as they go
  const trail=(g,t,y,n)=>{for(let i=0;i<n;i++){const u=(t+i*7)%21,X=7-(u>>1),Y=R(17+3*S(i*2.2+u*.18))-y;if(X>=0&&Y<H-1&&Y>=0&&!g[Y][X])K.dot(g,X,Y,u<5?'#ffffff':u<12?'#fff3a8':'#9a8af0')}};
  PETS.starwhale={draw(m,k){
    let g,y;const t=m==='idle'?k:k*2;
    if(m==='hop'){const a=S(2*PI*k/12);y=R(1+1.5*S(PI*k/12));g=starwhale({y,tail:R(2*a),fin:a>.4?1:a<-.4?-1:0,t,sh:y>1?7:9});trail(g,t,y,3)}
    else if(m==='cheer'){const air=cheerAir(k);y=R(cheerLift(k)*.5);g=starwhale({y,tail:R(2*S(2*PI*k/8)),fin:air?((k>>1)%2?1:-1):0,eyes:air?'happy':'open',t,spout:k>=3?(k-2)*.9:0,sh:y>1?7:9,fx:g=>cheerFx(g,k,1,16)});trail(g,t,y,3)}
    else{k%=80;y=R(1.1*S(2*PI*k/80));g=starwhale({y,tail:R(1.4*S(2*PI*k/40)),fin:k%40<14?1:k%40<27?0:-1,blink:k===30||k===31||k===70||k===71,t:k,spout:k>=44&&k<62?(k-43)*.75:0,sh:y>0?7:9});trail(g,k*21/20|0,y,3)}
    twinkle(g,t,m==='cheer'?swTw:swTw.slice(0,4),swC,20);return g}};
}
