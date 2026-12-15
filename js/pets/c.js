'use strict';
// pets (see js/pets.js): bunny, hamster, owl, panda
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round;
  const INK='#2a2236',GLINT='#ffffff',BLUSH='#ffa3bd',MOUTH='#b8587a';
  // fill every pixel where inside(x,y) holds, shaded 4 tones (dark..light, light from the upper left) by a reference ellipse
  const fill=(g,inside,cx,cy,rx,ry,c)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const px=x+.5,py=y+.5;if(!inside(px,py))continue;
    const dx=(px-cx)/rx,dy=(py-cy)/ry,s=dx*.55+dy*.75,spot=(dx+.4)**2+(dy+.5)**2<.045;
    g[y][x]=spot||s<-.66?c[3]:s<.22?c[2]:s<.62?c[1]:c[0]}};
  const ell=(cx,cy,rx,ry)=>(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
  // an ellipse tipped by angle a (0 = long axis straight up, + leans back to the left)
  const tip=(cx,cy,rx,ry,a)=>(x,y)=>{const dx=x-cx,dy=y-cy,u=dx*C(a)-dy*S(a),v=dx*S(a)+dy*C(a);return(u/rx)**2+(v/ry)**2<=1};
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
  const cheerFx=(g,k,x,y)=>{if(k>=4&&k<=18)heart(g,x,y-((k-4)>>2));
    if(k>=6&&k<=17){const b=(k>>1)%2===0,u=(k-6)>>2;spark(g,x-2,y+1-u,b);spark(g,x+4,y+5-u,!b)}};

  // ---------- bunny: a round white snow bunny with long ears ----------
  const BUN=['#b4afcc','#dad6ea','#f5f3fb','#ffffff'],BUNF=['#9e98b8','#b4afcc','#cdc9df','#e4e1ef'],EARIN=['#f08cab','#ff9fbe','#ffbcd1','#ffd6e2'];
  // one long ear standing from base (bx,by), leaning back by a
  const ear=(g,bx,by,a,L,c,inner)=>{L=Math.min(L,(by-1.7)/(1+.85*C(a)));const cx=bx-S(a)*L*.85,cy=by-C(a)*L*.85;
    fill(g,tip(cx,cy,1.9,L,a),cx-1,cy-1,3,L,c);
    if(inner){const ix=cx+C(a)*.3+S(a)*.4,iy=cy-S(a)*.3+C(a)*.4;fill(g,tip(ix,iy,.85,L-1.6,a),ix,iy-1,2,L,EARIN)}};
  const bunny=({lift=0,sq=0,blink,eyes,ears=[.35,.12],feet=0,nose=0,fx})=>{
    const g=K.blank(),o=-lift;
    const ry=4.9-sq*.9,rx=6.6+sq*1.2,cy=H-ry-.05-lift,hy=R(14.4+o+sq*.8)+.2,hx=17.4;
    // far ear behind everything, a puffy tail at the back
    ear(g,hx-2.2,hy-3.2,ears[0],4.8,BUNF,false);
    oval(g,5.8,cy-1,2.4,2.3,BUN);
    // body and round head as one snowball
    fill(g,(x,y)=>ell(12.4,cy,rx,ry)(x,y)||ell(hx,hy,6.1,5.2)(x,y),12.4,cy-3.6,10,8.4,BUN);
    ear(g,hx+.4,hy-3.7,ears[1],5,BUN,true);
    // feet: a long back foot and a little front paw
    oval(g,9-feet,H-1.1+o,2.8,1.2,BUN);oval(g,16.6+feet,H-1.4+o,2.2,1.3,BUN);
    const ey=R(hy-1.6),st=eyes||(blink?'shut':'open');
    eye(g,16,ey,st,3);eye(g,20,ey,st,3);
    px(g,[[14,ey+3],[15,ey+3]],BLUSH);px(g,[[21,ey+3],[22,ey+3]],BLUSH);
    px(g,[[18,ey+3+nose],[19,ey+3+nose]],'#ff7fa2');
    if(st==='happy')px(g,[[18,ey+4],[19,ey+5],[20,ey+4]],MOUTH);else px(g,[[19,ey+4]],MOUTH);
    if(fx)fx(g);return K.outline(g)};
  PETS.bunny={draw(m,k){
    if(m==='hop'){const l=hopLift(k),b=l*.15;return bunny({lift:l,sq:hopSquash(k),ears:[.5+b,.3+b],feet:l>1?1:0})}
    if(m==='cheer'){const air=cheerAir(k),w=air?.15*S(PI*k/3):0;return bunny({lift:R(cheerLift(k)*.7),sq:cheerSquash(k)*.8,eyes:air?'happy':'open',ears:[.2-w,-.05+w],fx:g=>cheerFx(g,k,5,5)})}
    k%=40;const w=S(2*PI*k/40)*.25;return bunny({sq:w,blink:k===32||k===33,ears:[.35,k>=14&&k<20?.5:.12],nose:k>=6&&k<8||k>=10&&k<12?1:0})}};

  // ---------- hamster: a chubby orange-and-white hamster with stuffed cheeks ----------
  const HAM=['#c4601e','#eb8a3c','#f9ae5f','#ffd497'],CRM=['#d9c6b4','#f1e4d6','#fff8ef','#ffffff'],HPINK='#ff9cb4',HPAW='#f78aa2';
  const hamster=({lift=0,sq=0,blink,eyes,cheek=0,paws=0,feet=[0,0],fx})=>{
    const g=K.blank(),o=-lift,rx=9.2+sq*1.3,ry=7.4-sq*1.3,cx=13.8,cy=H-ry-.05-lift;
    // little round ears
    const top=cy-ry;oval(g,8.6,top+2.1,2.2,2.1,HAM);oval(g,18.8,top+1.4,2.2,2.1,HAM);
    K.dot(g,8,R(top+1.6),HPINK);K.dot(g,19,R(top+1),HPINK);K.dot(g,19,R(top+1.9),HPINK);
    // the chubby body: orange back, cream tummy and muzzle
    const body=(x,y)=>{const dx=(x-cx)/rx,dy=(y-cy)/ry;return dx*dx+(dy>0?Math.abs(dy)**3.2:dy*dy)<=1};
    fill(g,body,cx,cy-.8,rx,ry,HAM);
    fill(g,(x,y)=>body(x,y)&&(ell(cx+2.2,cy+3.2,7,5.2)(x,y)||ell(cx+2.6,cy-.6,3.2,4)(x,y)),cx+1,cy,rx,ry,CRM);
    const ex=R(cx)-1,ey=R(cy-2.6);
    // stuffed cheeks bulge out to both sides
    const cr=2.6+cheek*.5;oval(g,ex-2.6,ey+3.9,cr,2.3+cheek*.3,CRM);oval(g,ex+8.6,ey+3.9,cr,2.3+cheek*.3,CRM);
    const st=eyes||(blink?'shut':'open');eye(g,ex,ey,st,3);eye(g,ex+5,ey,st,3);
    px(g,[[ex-3,ey+4],[ex-2,ey+4]],BLUSH);px(g,[[ex+8,ey+4],[ex+9,ey+4]],BLUSH);
    K.dot(g,ex+3,ey+3,HPINK);
    if(st==='happy')px(g,[[ex+2,ey+4],[ex+3,ey+5],[ex+4,ey+4]],MOUTH);else px(g,[[ex+2,ey+4],[ex+4,ey+4]],MOUTH);
    // tiny pink paws: held at the chest, or up by the cheeks
    if(paws)px(g,[[ex-1,ey+5],[ex-1,ey+6],[ex+6,ey+5],[ex+6,ey+6]],HPAW);else px(g,[[ex+1,ey+7],[ex+2,ey+7],[ex+4,ey+7],[ex+5,ey+7]],HPAW);
    px(g,[[8,H-1+o-feet[0]],[9,H-1+o-feet[0]],[17,H-1+o-feet[1]],[18,H-1+o-feet[1]]],HPAW);
    if(fx)fx(g);return K.outline(g)};
  PETS.hamster={draw(m,k){
    if(m==='hop')return hamster({lift:hopLift(k),sq:hopSquash(k),feet:hopLift(k)>1?[1,1]:[0,0]});
    if(m==='cheer'){const air=cheerAir(k);return hamster({lift:cheerLift(k),sq:cheerSquash(k),eyes:air?'happy':'open',paws:air?1:0,cheek:air?1:0,fx:g=>cheerFx(g,k,21,3)})}
    // idle: breathes, munches (cheeks puff), blinks
    k%=40;const w=S(2*PI*k/40)*.3,munch=k>=8&&k<20?(k>>1)%2:0;return hamster({sq:w,cheek:munch,blink:k===30||k===31})}};

  // ---------- owl: a fluffy white snowy owl with dark speckles and golden eyes ----------
  const OWL=['#a7aec6','#d4dbea','#f2f5fb','#ffffff'],OWLW=['#8f97b2','#b3bad0','#d2d8e8','#eaeef6'],SPK='#5a536c',SPK2='#8a84a0',
    GOLD={g:'#f2b81c',G:'#c98a10',y:'#ffe27a',p:INK,w:'#ffffff'},TAL='#5d566e';
  const OEYE=['.Gg.','Gpwg','Gppy','.gy.'],OSHUT=['....','....','pppp','....'],OHAPPY=['.pp.','p..p','....','....'];
  const owl=({lift=0,sq=0,blink,eyes,wing=0,feet=[0,0],look=0,fx})=>{
    const g=K.blank(),o=-lift,cx=14,ry=9.2-sq*1.2,rx=7.7+sq*1.2,cy=H-1.3-ry-lift;
    // wings: down at the sides, or up and out (1, 2) when cheering
    const wy=cy+1.2,wa=[0,.8,1.3][wing];
    fill(g,tip(cx-6.2-wing*.6,wy-wing*1.4,2.4,5,-wa*.9),cx-6,wy-3,4,6,OWLW);
    // the egg-round body with tiny tufts
    const body=(x,y)=>ell(cx,cy,rx,ry)(x,y)||ell(cx-4.6,cy-ry+2.6,1.7,1.7)(x,y)||ell(cx+4.6,cy-ry+2.2,1.7,1.7)(x,y);
    fill(g,body,cx,cy-.6,rx,ry,OWL);
    fill(g,tip(cx+6.2+wing*.6,wy-wing*1.4,2.4,5,wa*.9),cx+6,wy-3,4,6,OWLW);
    // speckles: little dark v marks on belly and wings
    const sp=[[-4,3],[-1,4],[2,3],[5,4],[-3,6],[0,7],[3,6],[-5,0],[6,1],[1,0]];
    sp.forEach(([dx,dy])=>{const x=R(cx+dx),y=R(cy+dy);if(g[y]&&g[y][x]&&g[y][x+1]&&g[y+1]&&g[y+1][x]){K.dot(g,x,y,SPK2);K.dot(g,x+1,y+1,SPK)}});
    [[-6,3],[6,4],[-6,6],[7,6]].forEach(([dx,dy])=>{const x=R(cx+dx-(dx<0?wing:-wing)),y=R(wy+dy-3-wing*1.4);if(g[y]&&g[y][x])K.dot(g,x,y,SPK2)});
    // face: soft white disc, golden eyes, a small dark beak
    const ey=R(cy-ry+4.2),ex=R(cx)-4+look;
    fill(g,(x,y)=>ell(cx-1.8+look,ey+1.8,3.3,3)(x,y)||ell(cx+3.4+look,ey+1.8,3.3,3)(x,y),cx,ey,8,5,['#e3e8f2','#f6f8fc','#ffffff','#ffffff']);
    const st=eyes||(blink?'shut':'open'),E=st==='shut'?OSHUT:st==='happy'?OHAPPY:OEYE;
    K.put(g,E,GOLD,ex,ey);K.put(g,E,GOLD,ex+6,ey);
    px(g,[[ex-1,ey+4],[ex+11,ey+4]],BLUSH);
    K.put(g,['ab','.a'],{a:'#3d3a48',b:'#6d6780'},ex+4,ey+3);
    if(st==='happy')K.dot(g,ex+5,ey+5,MOUTH);
    // feathered feet with dark talons
    [[R(cx)-3,feet[0]],[R(cx)+2,feet[1]]].forEach(([x,f])=>{px(g,[[x,H-2+o-f],[x+1,H-2+o-f],[x+2,H-2+o-f]],OWL[2]);px(g,[[x,H-1+o-f],[x+1,H-1+o-f],[x+2,H-1+o-f]],TAL)});
    if(fx)fx(g);return K.outline(g)};
  PETS.owl={draw(m,k){
    if(m==='hop'){const l=R(3*S(PI*k/12));return owl({lift:l,sq:hopSquash(k)*.8,wing:l>1?1:0,feet:[0,0]})}
    if(m==='cheer'){const air=cheerAir(k);return owl({lift:R(cheerLift(k)*.6),sq:cheerSquash(k)*.6,eyes:air?'happy':'open',wing:air?1+((k>>1)%2):0,fx:g=>cheerFx(g,k,22,3)})}
    // idle: breathes, looks about, a slow owl blink
    k%=48;const w=S(2*PI*k/48)*.3;return owl({sq:w,blink:k>=36&&k<40,look:k>=12&&k<22?1:0,feet:k>=26&&k<30?[1,0]:[0,0]})}};

  // ---------- panda: a round baby panda ----------
  const PW=['#b7b2c8','#dddae8','#f6f5fa','#ffffff'],PB=['#1f1c27','#2e2a38','#423d50','#5c566e'],PPATCH=['#25212f','#363044','#4a4360'];
  const panda=({lift=0,sq=0,blink,eyes,arms=0,legs=[0,0],ear=0,tilt=0,fx})=>{
    const g=K.blank(),o=-lift,t=tilt;
    // legs, back arm
    oval(g,9.4,H-2.1+o-legs[0],2.8,2.1,PB);oval(g,17.6,H-2.1+o-legs[1],2.8,2.1,PB);
    // white tummy body
    const bry=4.6-sq*.8,brx=6.8+sq*1.1;oval(g,13.6,H-2.2-bry+2.2+o-.6,brx,bry,PW);
    // arms: hanging down, or raised (cheer)
    if(arms){fill(g,tip(7.6,14.6+o,1.7,3,.6),7.6,14+o,2.5,3,PB);fill(g,tip(20.2,14.4+o,1.7,3,-.6),20,14+o,2.5,3,PB)}
    else{oval(g,8.2,18.6+o,2,3,PB);oval(g,19.4,18.8+o,2.1,3,PB)}
    // ears then the big round head
    const hx=15.2+t,hy=R(11.3+o+sq*.7)+.2;
    oval(g,hx-5.6,hy-4.4+ear,2.5,2.4,PB);oval(g,hx+5.2,hy-4.8,2.5,2.4,PB);
    oval(g,hx,hy,7.3,5.6,PW);
    // eye patches (tipped, droopy) with shiny eyes inside
    const ey=R(hy-.4),ex=R(hx)-4;
    const PM={p:PPATCH[1],q:PPATCH[2],r:PPATCH[0]};
    K.put(g,['..qq','.qqpp','qpppp','pppp.','rpr..','.r...'],PM,ex-2,ey-1);K.put(g,['qq..','qppp.','ppppr','.pppr','..prr','...r.'],PM,ex+5,ey-1);
    const st=eyes||(blink?'shut':'open');
    for(const x of[ex,ex+6]){if(st==='open')px(g,[[x,ey],[x+1,ey],[x,ey+1],[x+1,ey+1],[x,ey+2],[x+1,ey+2]],'#0b0910'),K.dot(g,x,ey,GLINT),K.dot(g,x+1,ey+2,'#6e5c96');
      else if(st==='happy')px(g,[[x-1,ey+2],[x,ey+1],[x+1,ey+1],[x+2,ey+2]],'#e4e0f0');
      else px(g,[[x-1,ey+1],[x,ey+2],[x+1,ey+2]],'#a49ebb')}
    px(g,[[ex-2,ey+3],[ex-1,ey+3]],BLUSH);px(g,[[ex+8,ey+3],[ex+9,ey+3]],BLUSH);
    px(g,[[ex+3,ey+2],[ex+4,ey+2]],INK);
    if(st==='happy')px(g,[[ex+3,ey+4],[ex+4,ey+4],[ex+2,ey+3],[ex+5,ey+3]],MOUTH);else px(g,[[ex+3,ey+3]],'#6c6480');
    if(fx)fx(g);return K.outline(g)};
  PETS.panda={draw(m,k){
    if(m==='hop'){const a=S(2*PI*k/12),l=R(3*Math.abs(S(PI*k/12)));return panda({lift:l,sq:hopSquash(k)*.8,legs:l>1?[a>0?1:0,a<0?1:0]:[0,0],tilt:a>.5?1:a<-.5?-1:0})}
    if(m==='cheer'){const air=cheerAir(k);return panda({lift:cheerLift(k),sq:cheerSquash(k)*.8,eyes:air?'happy':'open',arms:air?1:0,fx:g=>cheerFx(g,k,22,2)})}
    // idle: breathes, sways its head, flicks an ear, blinks
    k%=44;const w=S(2*PI*k/44)*.3;return panda({sq:w,blink:k===34||k===35,tilt:k>=10&&k<18?-1:k>=18&&k<26?1:0,ear:k>=28&&k<31?1:0})}};
}
