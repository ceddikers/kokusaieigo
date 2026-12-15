'use strict';
// pets (see js/pets.js): mochi, seal, snowy, foxkit, chick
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
  const eye=(g,x,y,st,h=3)=>{
    if(st==='shut')return px(g,[[x,y+h-1],[x+1,y+h-1],[x-1,y+h-2]],INK);
    if(st==='happy')return px(g,[[x-1,y+h-1],[x,y+h-2],[x+1,y+h-2],[x+2,y+h-1]],INK);
    for(let j=0;j<h;j++)px(g,[[x,y+j],[x+1,y+j]],INK);
    K.dot(g,x,y,GLINT);if(h>3)K.dot(g,x,y+1,GLINT);K.dot(g,x+1,y+h-1,'#5e4c82')};
  const heart=(g,x,y)=>K.put(g,['ab.bb','abbbb','.bbbc','..c..'],{a:'#ffd3df',b:'#ff5c8a',c:'#e0406e'},x,y);
  const spark=(g,x,y,big)=>{K.dot(g,x,y,'#ffffff');if(big)px(g,[[x-1,y],[x+1,y],[x,y-1],[x,y+1]],'#ffd84a');else px(g,[[x-1,y-1],[x+1,y+1],[x+1,y-1],[x-1,y+1]],'#fff09a')};
  // shared motion: jump height and squash (+ wide, - tall) for hop (12 ticks) and cheer (20 ticks)
  const hopLift=k=>R(4*S(PI*k/12));
  const hopSquash=k=>k===0?1:k===1||k===11?.45:k>=4&&k<=8?-.5:0;
  const cheerLift=k=>k>=3&&k<=15?R(5*S(PI*(k-3)/12)):0;
  const cheerSquash=k=>k===1||k===2||k===16?1:k===0||k===17?.45:k>=5&&k<=12?-.6:0;
  const cheerAir=k=>k>=3&&k<=16;
  // a heart floats up beside the pet with two twinkles
  const cheerFx=(g,k,x,y)=>{if(k>=4&&k<=18)heart(g,x,y-((k-4)>>2));
    if(k>=6&&k<=17){const b=(k>>1)%2===0,u=(k-6)>>2;spark(g,x-2,y+1-u,b);spark(g,x+4,y+5-u,!b)}};

  // ---------- mochi: a wobbly white rice cake with a pink blush and a leaf ----------
  const MOCHI=['#bab0cf','#dcd5e9','#f6f3fb','#ffffff'],LEAF=['#2f7a46','#4fae5c','#8fdc7a','#c6f29c'];
  const mochi=(lift,sq,{blink,eyes,leaf=0,fx})=>{
    const g=K.blank(),rx=8.8+sq*1.4,ry=6.7-sq*1.3,cx=13.6,cy=H-ry-.05-lift;
    fill(g,(x,y)=>{const dx=(x-cx)/rx,dy=(y-cy)/ry;return dx*dx+(dy>0?Math.abs(dy)**3.4:dy*dy)<=1},cx,cy-.8,rx,ry,MOCHI);
    const top=R(cy-ry+.2),ey=R(cy-1.6+sq*.5),ex=11;
    // little leaf on top that sways
    const lx=13+leaf;K.dot(g,lx,top,LEAF[0]);K.dot(g,lx,top-1,LEAF[1]);
    K.put(g,['..cd','.bcc','bb..'],{b:LEAF[1],c:LEAF[2],d:LEAF[3]},lx+1,top-3);
    const st=eyes||(blink?'shut':'open');eye(g,ex,ey,st);eye(g,ex+5,ey,st);
    px(g,[[ex-2,ey+3],[ex-1,ey+3]],BLUSH);px(g,[[ex+7,ey+3],[ex+8,ey+3]],BLUSH);
    if(st==='happy')px(g,[[ex+2,ey+3],[ex+3,ey+3],[ex+3,ey+4]],MOUTH);else px(g,[[ex+3,ey+3]],MOUTH);
    if(fx)fx(g);return K.outline(g)};
  PETS.mochi={draw(m,k){
    if(m==='hop')return mochi(hopLift(k),hopSquash(k),{leaf:hopLift(k)>2?-1:0});
    if(m==='cheer')return mochi(cheerLift(k),cheerSquash(k),{eyes:cheerAir(k)?'happy':'open',leaf:cheerLift(k)>2?-1:0,fx:g=>cheerFx(g,k,21,5)});
    k%=36;const w=S(2*PI*k/36)*.35+S(4*PI*k/36)*.15;return mochi(0,w,{blink:k===30||k===31,leaf:k>=12&&k<24?1:0})}};

  // ---------- seal: a fluffy white seal pup that scoots on its belly ----------
  const SEAL=['#a3aec6','#d5dcea','#f1f4fa','#ffffff'],FLIP=['#6c7795','#8d99b5','#b3bdd1'];
  const seal=({lift=0,rear=0,front=0,blink,eyes,flap=0,tail=0,fx})=>{
    const g=K.blank(),o=-lift,f={a:FLIP[2],b:FLIP[1],c:FLIP[0]};
    // tail flippers, flick up now and then
    K.put(g,tail?['a....','bb...','.bbc.','..bcc']:['.....','ab...','.bbcc','b..cc'],f,2,R(17+o-rear));
    // one soft teardrop: a round raised head and a belly tapering to the tail; back and front lift in turn so it humps along
    const hy=13.4+o-front,ins=(x,y)=>ell(10.6,19.8+o-rear,6.8,4.1)(x,y)||ell(14.8,19.6+o-front,6.4,4.3)(x,y)||ell(19.4,hy,5.6,5.1)(x,y);
    fill(g,ins,15.6,15.4+o,9.5,7.6,SEAL);
    px(g,[[17,R(hy-6)],[18,R(hy-6)],[16,R(hy-5)]],SEAL[3]);
    // a soft crease under the chin
    for(let x=14;x<24;x++){const y=R(hy+5.1*Math.sqrt(Math.max(0,1-((x+.5-19.4)/5.6)**2))-.2);if(y<H&&g[y][x]&&ins(x+.5,y+1.5))g[y][x]=SEAL[1]}
    // front flipper: resting on the ground under the chin, or waving up
    const fy=R(H-3+o-front);
    if(flap===1)K.put(g,['...ab','..abc','.abc.','cbc..'],f,21,fy-5);
    else K.put(g,['c.....','cab...','.cabb.','..cbbc'],f,18,fy-1);
    // face: big black eyes, button nose, whisker dots
    const ey=R(hy-2.4),st=eyes||(blink?'shut':'open');
    eye(g,17,ey,st,4);eye(g,22,ey,st,4);
    px(g,[[15,ey+4],[16,ey+4]],BLUSH);px(g,[[24,ey+4]],BLUSH);
    px(g,[[20,ey+4],[21,ey+4]],INK);
    if(st==='happy')px(g,[[20,ey+5],[21,ey+5]],MOUTH);else px(g,[[19,ey+5],[22,ey+5]],'#8a7a98');
    if(fx)fx(g);return K.outline(g)};
  PETS.seal={draw(m,k){
    if(m==='hop'){const a=S(2*PI*k/12);return seal({rear:a>.3?R(a*2):0,front:a<-.3?R(-a*2):0,tail:a>.5?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return seal({lift:cheerLift(k),eyes:air?'happy':'open',flap:air?(k>>1)%2:0,tail:air?(k>>1)%2:0,fx:g=>cheerFx(g,k,4,4)})}
    k%=40;return seal({blink:k===33||k===34,front:k>=14&&k<22?1:0,tail:k>=6&&k<10||k>=26&&k<30?1:0,flap:k>=16&&k<20?1:0})}};

  // ---------- snowy: a tiny snowman in a red bobble hat ----------
  const SNOW=['#a6b6d4','#d2ddf0','#f1f6fd','#ffffff'],HAT={b:'#c8323f',c:'#ec5a5a',d:'#ff9a8a',e:'#8c1f2e'},TWIG='#7a5134',TWIG2='#a0704a',
    CARROT={a:'#c8541c',b:'#f08a2c',c:'#ffbe5c'},COAL='#33303f';
  const snowy=({lift=0,sq=0,blink,eyes,arms=0,bob=0,fx})=>{
    const g=K.blank(),o=-lift,ay=R(17+o);
    // twig arms (behind the body): 0 down, 1 and 2 waving up, 3 one arm waving
    const L={0:[[8,ay],[7,ay-1],[6,ay-1],[5,ay-1],[5,ay-2],[4,ay]],1:[[8,ay],[7,ay-1],[6,ay-2],[5,ay-3],[5,ay-4],[4,ay-3]],2:[[8,ay],[7,ay],[6,ay-1],[5,ay-1],[4,ay-2],[4,ay]]};
    const Rt={0:[[20,ay],[21,ay-1],[22,ay-1],[23,ay-1],[23,ay-2],[24,ay]],1:[[20,ay],[21,ay-1],[22,ay-2],[23,ay-3],[23,ay-4],[24,ay-3]],2:[[20,ay],[21,ay],[22,ay-1],[23,ay-1],[24,ay-2],[24,ay]]};
    const la=arms===3?0:arms,ra=arms===3?1:arms;px(g,L[la],TWIG);px(g,Rt[ra],TWIG);K.dot(g,6,ay-(la===1?2:1),TWIG2);K.dot(g,22,ay-(ra===1?2:1),TWIG2);
    // body and head
    const bry=5.2-sq*.8,brx=6.2+sq*1;oval(g,14,H-bry-.05+o,brx,bry,SNOW);
    const hy=13.6+o+sq*.8;oval(g,14.6,hy,4.9,4.3,SNOW);
    // hat with a floppy bobble
    const ty=R(hy-4.4);
    K.put(g,['...ccc..','..cdcccb','.cdccccb','eebbbbbbe','.eeeeeee.'],HAT,10,ty-3);
    K.put(g,['.ww','www','ww.'],{w:'#ffffff'},8+bob,ty-4);K.dot(g,9+bob,ty-2,'#d2ddf0');K.dot(g,10+bob,ty-3,'#e6edf8');
    // face: coal eyes, carrot nose, blush, smile
    const ey=R(hy-1.6),st=eyes||(blink?'shut':'open');
    eye(g,13,ey,st,3);eye(g,17,ey,st,3);
    px(g,[[11,ey+3],[12,ey+3]],BLUSH);
    K.put(g,['abbbc','aab..'],CARROT,15,ey+3);K.dot(g,20,ey+3,CARROT.c);
    if(st==='happy')px(g,[[13,ey+5],[14,ey+5],[15,ey+5],[12,ey+4]],COAL);else px(g,[[13,ey+5],[14,ey+5]],COAL);
    // coal buttons
    const by=R(H-bry*2+o);px(g,[[15,by+3],[15,by+6]],COAL);
    if(fx)fx(g);return K.outline(g)};
  PETS.snowy={draw(m,k){
    if(m==='hop'){const l=hopLift(k);return snowy({lift:l,sq:hopSquash(k)*.8,arms:l>2?1:0,bob:l>1?-1:0})}
    if(m==='cheer'){const air=cheerAir(k),l=k>=3&&k<=15?R(4*S(PI*(k-3)/12)):0;return snowy({lift:l,sq:cheerSquash(k)*.8,eyes:air?'happy':'open',arms:air?1+((k>>1)%2):0,bob:air?(k>>1)%2:0,fx:g=>cheerFx(g,k,20,4)})}
    k%=40;return snowy({blink:k===28||k===29,arms:k>=8&&k<16?(k>>1)%2?3:0:0,bob:k>=20&&k<30?1:0})}};

  // ---------- foxkit: a pale-blue ice fox cub with a big fluffy swishing tail ----------
  const FOX=['#5f86b8','#93bde2','#c8e2f6','#eef8ff'],FUR=['#b9cbe0','#e2ebf5','#f8fbff','#ffffff'],EAR='#ffbcd2';
  const foxkit=({lift=0,legs=0,tail=0,blink,eyes,ear=0,fx})=>{
    const g=K.blank(),o=-lift;
    // tail: a chain of puffs curling up from the rump, white tip
    const P=[];let x=10,y=19+o,a=(212+tail*.4)*PI/180;
    for(let i=0;i<=8;i++){const t=i/8;P.push([x,y,1.2+1.7*S(PI*(.15+.65*t)),t]);x+=1.25*C(a);y+=1.25*S(a);a+=(11+tail*.25)*PI/180}
    const inP=(X,Y)=>P.some(([x,y,r])=>(X-x)**2+(Y-y)**2<=r*r),tip=(X,Y)=>P.some(([x,y,r,t])=>t>.9&&(X-x)**2+(Y-y)**2<=r*r);
    const tc=P[5];fill(g,inP,tc[0]-1,tc[1]-1,7,7,[FOX[0],FOX[1],FOX[2],FOX[2]]);fill(g,tip,tc[0],tc[1],5,5,FUR);
    // legs: far pair darker, near pair light, white paws
    [[10,-legs,1],[8,legs,0],[17,legs,1],[19,-legs,0]].forEach(([x,d,far])=>{const c=far?FOX[0]:FOX[1];
      px(g,[[x+d,20+o],[x+d+1,20+o],[x+d,21+o],[x+d+1,21+o]],c);px(g,[[x+d,22+o],[x+d+1,22+o]],far?FUR[0]:FUR[2])});
    // body with a white chest
    fill(g,(X,Y)=>ell(14.2,18.8+o,6.2,3.5)(X,Y),14.2,18.4+o,6.6,3.9,FOX);
    fill(g,ell(18.2,19.6+o,2.8,2.4),18,19+o,3,3,FUR);
    // ears, head, muzzle, cheek fluff
    const hy=13.3+o,ty=R(hy-8.4)+ear;
    K.put(g,['a....','ab...','abb..','abeb.','abbbb'],{a:FOX[3],b:FOX[2],e:EAR},14-ear,ty);
    K.put(g,['....a','...ab','..abb','.abeb','abbbb'],{a:FOX[2],b:FOX[1],e:EAR},20,R(hy-8.4));
    oval(g,19.2,hy,5.3,4.5,FOX);
    fill(g,(X,Y)=>ell(23,hy+2.3,3.2,1.9)(X,Y)||ell(16,hy+2.8,2.6,1.7)(X,Y),19,hy+1,5,3,FUR);
    px(g,[[25,R(hy+1.3)],[26,R(hy+1.3)],[25,R(hy+2.3)]],INK);
    const ey=R(hy-2),st=eyes||(blink?'shut':'open');
    eye(g,17,ey,st,3);eye(g,21,ey,st,3);K.dot(g,16,ey+3,BLUSH);
    if(st==='happy')px(g,[[23,ey+5]],MOUTH);
    if(fx)fx(g);return K.outline(g)};
  PETS.foxkit={draw(m,k){
    if(m==='hop'){const l=R(3*S(PI*k/12));return foxkit({lift:l,legs:l>0?(k<6?1:-1):0,tail:R(-20*S(2*PI*k/12)),ear:l>1?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return foxkit({lift:R(cheerLift(k)*.7),legs:air?1:0,eyes:air?'happy':'open',tail:R(-22*S(2*PI*k/8)),fx:g=>cheerFx(g,k,7,4)})}
    k%=40;return foxkit({tail:R(-16*S(2*PI*k/20)),blink:k===24||k===25,ear:k>=32&&k<36?1:0})}};

  // ---------- chick: a fluffy grey penguin chick with a white face that waddles ----------
  const CHK=['#555b70','#7d8498','#a5abbc','#c9ced9'],FACE=['#d9dee8','#f2f4f9','#fdfdff','#ffffff'],TUM=['#b3b9c8','#cdd2dd','#e1e5ec','#eff1f6'],FEET={a:'#d9793a',b:'#f6a25c'};
  const chick=({lift=0,sway=0,feet=[0,0],flip=0,blink,eyes,fx})=>{
    const g=K.blank(),o=-lift,s=sway;
    // feet
    K.put(g,['abb'],FEET,10,H-1+o-feet[0]);K.put(g,['abb'],FEET,16,H-1+o-feet[1]);
    // flippers (behind the body edges): 0 down, 1 up
    const fy=R(16+o);
    if(flip===0){px(g,[[6+s,fy],[6+s,fy+1],[5+s,fy+2],[5+s,fy+3]],CHK[0]);px(g,[[22+s,fy],[22+s,fy+1],[23+s,fy+2],[23+s,fy+3]],CHK[1])}
    else{px(g,[[6+s,fy],[5+s,fy-1],[4+s,fy-2],[5+s,fy]],CHK[0]);px(g,[[22+s,fy],[23+s,fy-1],[24+s,fy-2],[22+s,fy-1]],CHK[1])}
    // fluffy body: head and round tummy as one blob, a little tuft on top
    const cx=14+s,ins=(x,y)=>ell(cx,18.6+o,7.4,5.4)(x,y)||ell(cx+.4,12+o,5.8,5.2)(x,y);
    fill(g,ins,cx,15.2+o,7.8,8.6,CHK);
    px(g,[[R(cx),R(6+o)],[R(cx)+1,R(5+o)]],CHK[2]);K.dot(g,R(cx)+2,R(5+o),CHK[1]);
    fill(g,ell(cx+.8,19.6+o,4.4,3.4),cx+.4,19+o,5,4,TUM);
    // white face mask
    fill(g,ell(cx+1.4,13.3+o,5,3.9),cx+1,12.4+o,5.4,4.4,FACE);
    const ex=R(cx)-1,ey=R(11.2+o),st=eyes||(blink?'shut':'open');
    eye(g,ex,ey,st,3);eye(g,ex+5,ey,st,3);
    px(g,[[ex-2,ey+3],[ex-1,ey+3]],BLUSH);px(g,[[ex+7,ey+3],[ex+8,ey+3]],BLUSH);
    // tiny beak
    px(g,[[ex+2,ey+3],[ex+3,ey+3]],'#3a3546');K.dot(g,ex+3,ey+2,'#6a6478');if(st==='happy')K.dot(g,ex+3,ey+4,MOUTH);
    if(fx)fx(g);return K.outline(g)};
  PETS.chick={draw(m,k){
    if(m==='hop'){const a=S(2*PI*k/12),s=a>.4?1:a<-.4?-1:0;return chick({sway:s,feet:[s>0?1:0,s<0?1:0],flip:Math.abs(a)>.9?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return chick({lift:R(cheerLift(k)*.8),eyes:air?'happy':'open',flip:air?(k>>1)%2:0,feet:air?[1,1]:[0,0],fx:g=>cheerFx(g,k,21,4)})}
    k%=32;return chick({blink:k===22||k===23,sway:k>=8&&k<12?1:0,flip:k>=28?1:0})}};
}
