'use strict';
// pets (see js/pets.js): tanuki, otter, axolotl, and the two super rare ones: unicorn, kyubi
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
  const hex=n=>'#'+n.map(v=>Math.max(0,Math.min(255,R(v))).toString(16).padStart(2,'0')).join('');
  const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
  const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>v+(B[i]-v)*t))};
  // a 4-tone ramp around one colour (for the rainbow mane and the tail tips)
  const tones=c=>[mix(c,'#5a3a7a',.34),c,mix(c,'#ffffff',.45),mix(c,'#ffffff',.8)];
  // big shiny eye, 2 wide and h tall; shut = a closed line; happy = ^
  const eye=(g,x,y,st,h=3,iris='#5e4c82')=>{
    if(st==='shut')return px(g,[[x,y+h-1],[x+1,y+h-1],[x-1,y+h-2]],INK);
    if(st==='happy')return px(g,[[x-1,y+h-1],[x,y+h-2],[x+1,y+h-2],[x+2,y+h-1]],INK);
    for(let j=0;j<h;j++)px(g,[[x,y+j],[x+1,y+j]],INK);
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
  // a chain of puffs (a tail): start x,y, angle a (degrees), turn per step, n steps; radius from r0 swelling by r1
  const chain=(x,y,a,turn,n,step,r0,r1)=>{const P=[];a*=PI/180;turn*=PI/180;
    for(let i=0;i<=n;i++){const t=i/n;P.push([x,y,r0+r1*S(PI*(.15+.65*t)),t]);x+=step*C(a);y+=step*S(a);a+=turn}return P};
  const inChain=(P,lo=0,hi=1)=>(X,Y)=>P.some(([x,y,r,t])=>t>=lo&&t<=hi&&(X-x)**2+(Y-y)**2<=r*r);
  // the last puff of a chain that covers a point: its t (0 at the root, 1 at the tip), or -1
  const tAt=(P,X,Y)=>{let v=-1;for(const[x,y,r,t]of P)if((X-x)**2+(Y-y)**2<=r*r)v=t;return v};
  // magic twinkles for the rare pets: each lives a few ticks (dot, star, dot) at its own phase; frame number only
  const TW=['#ffffff','#fff3a8','#ffd1ec','#c9f1ff','#e0d0ff'];
  const twinkle=(g,k,list,per=16)=>list.forEach(([x,y,o],i)=>{const p=(k+o)%per,c=TW[(i+((k+o)/per|0))%TW.length];
    if(p===0||p===5)K.dot(g,x,y,c);else if(p>=1&&p<=4){K.dot(g,x,y,'#ffffff');px(g,[[x-1,y],[x+1,y],[x,y-1],[x,y+1]],c);
      if(p===2||p===3)px(g,[[x-2,y],[x+2,y],[x,y-2],[x,y+2]],mix(c,'#ffffff',.3))}});

  // ---------- tanuki: a round raccoon dog with a dark eye mask and a striped fluffy tail ----------
  const TAN=['#6a4630','#95694a','#bd916a','#dcb68c'],MASK=['#2e2228','#3f2f33','#544044','#6a5554'],CRM=['#cdb390','#e8d6b6','#f8eedb','#fffaf0'];
  const tanuki=({lift=0,sq=0,blink,eyes,tail=0,arm=0,ear=0,fx})=>{
    const g=K.blank(),o=-lift;
    // tail: big fluffy puffs curling up behind on the left, dark rings and a dark tip
    const P=chain(9.5,20.5+o,196+tail*.4,13+tail*.2,8,1.25,1.4,1.9);
    fill(g,inChain(P),P[5][0]-1,P[5][1]-1,6,6,TAN);
    fill(g,(X,Y)=>{const t=tAt(P,X,Y);return t>=.36&&t<.5||t>=.66&&t<.79||t>=.92},P[5][0]-1,P[5][1]-1,6,6,MASK);
    // dark little feet
    oval(g,10.6,22.6+o,2.2,1.3,MASK);oval(g,17.6,22.6+o,2.2,1.3,MASK);
    // round body with a cream tummy, dark arms
    const bry=5-sq*.8,brx=7+sq,bcy=H-.6-bry+o;
    oval(g,14,bcy,brx,bry,TAN);
    oval(g,14.6,bcy+1,3.8,3.2,CRM);
    oval(g,9.2,bcy-.6-arm,1.5,2.2,MASK);oval(g,19.8,bcy-.6-arm,1.5,2.2,MASK);
    // head: round ears (dark rims), face with the dark mask
    const hy=11.6+o+sq*.9;
    oval(g,10.2+ear*.3,hy-4.4,2.4,2.2,MASK);oval(g,19.6,hy-4.4,2.4,2.2,MASK);
    K.dot(g,R(10.2),R(hy-4.7),TAN[2]);K.dot(g,R(19.4),R(hy-4.7),TAN[1]);
    oval(g,14.9,hy,6.9,5.3,TAN);
    fill(g,ell(14.9,hy+2.4,4.6,2.6),14.9,hy+2,5,3,CRM);
    px(g,[[14,R(hy-4.6)],[15,R(hy-4.6)],[14,R(hy-3.6)],[15,R(hy-3.6)],[15,R(hy-2.6)]],CRM[2]);
    fill(g,(X,Y)=>ell(11.9,hy-.1,2.5,2.1)(X,Y)||ell(17.9,hy-.1,2.5,2.1)(X,Y),14.9,hy-.5,6,3,MASK);
    const ey=R(hy-1.5),st=eyes||(blink?'shut':'open');
    if(st==='open'){eye(g,11,ey,st,3,'#8a6a50');eye(g,17,ey,st,3,'#8a6a50')}
    else{const lid=CRM[2];[[11,ey],[17,ey]].forEach(([x,y])=>st==='shut'?px(g,[[x,y+2],[x+1,y+2],[x-1,y+1]],lid):px(g,[[x-1,y+2],[x,y+1],[x+1,y+1],[x+2,y+2]],lid))}
    px(g,[[9,ey+3],[10,ey+3]],BLUSH);px(g,[[20,ey+3],[21,ey+3]],BLUSH);
    px(g,[[14,ey+3],[15,ey+3]],INK);K.dot(g,14,ey+3,'#5a4a5e');
    if(st==='happy')px(g,[[13,ey+4],[14,ey+5],[15,ey+5],[16,ey+4]],MOUTH);else px(g,[[14,ey+4],[15,ey+4]],MOUTH);
    if(fx)fx(g);return K.outline(g)};
  PETS.tanuki={draw(m,k){
    if(m==='hop'){const l=hopLift(k);return tanuki({lift:l,sq:hopSquash(k),tail:R(-18*S(2*PI*k/12)),arm:l>2?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return tanuki({lift:cheerLift(k),sq:cheerSquash(k),eyes:air?'happy':'open',arm:air?1+((k>>1)%2):0,tail:R(-22*S(2*PI*k/8)),fx:g=>cheerFx(g,k,22,3)})}
    k%=40;const w=S(2*PI*k/40)*.3;return tanuki({sq:w,tail:R(-14*S(2*PI*k/20)),blink:k===30||k===31,ear:k>=12&&k<16?1:0})}};

  // ---------- otter: a sleek brown otter standing up, hugging a little pink shell ----------
  const OT=['#4e301f','#714631','#96633f','#b98557'],OCH=['#b88d62','#d4ae84','#ead0a8','#f8e8cc'],
    SHELL={a:'#d4608a',b:'#ff9ab8',c:'#ffc7d6',d:'#fff2f6'};
  const otter=({lift=0,sq=0,blink,eyes,shell=0,tail=0,lean=0,fx})=>{
    const g=K.blank(),o=-lift,l=lean;
    // long tail lying on the ground behind, tapering to a tip that flicks
    const P=chain(10.5,21.4+o,182-tail,-6-tail*.3,7,1.2,1.5,.4).map(([x,y,r,t])=>[x,y,r*(1-.55*t),t]);
    fill(g,inChain(P),7,20+o,6,3,OT);
    // feet
    oval(g,11.6,22.9+o,1.7,1,OT);oval(g,17,22.9+o,1.7,1,OT);
    // sleek pear body with a pale chest
    const bry=6.3-sq*.9,brx=5.1+sq*.9,bcy=H-.3-bry+o;
    fill(g,(X,Y)=>{const dx=(X-14.2-l*.4)/brx,dy=(Y-bcy)/bry;return dx*dx*(dy<0?1+.5*-dy:1)+dy*dy<=1},14,bcy,brx,bry,OT);
    fill(g,ell(15.2+l*.4,bcy+.6,3.1,bry-1.2),15,bcy,3.4,bry-.6,OCH);
    // head: low round ears, pale muzzle and cheeks, shiny nose, whisker dots
    const hy=R(9.4+o+sq)+0,hx=15+l;
    oval(g,hx-4.3,hy-3,1.4,1.3,OT);oval(g,hx+4.3,hy-3,1.4,1.3,OT);
    oval(g,hx,hy,5.2,4.4,OT);
    fill(g,(X,Y)=>ell(hx-1.7,hy+2.3,2.3,1.6)(X,Y)||ell(hx+1.9,hy+2.3,2.3,1.6)(X,Y),hx,hy+1.6,4,2.4,OCH);
    const ey=hy-2,st=eyes||(blink?'shut':'open');
    eye(g,hx-3,ey,st,3);eye(g,hx+2,ey,st,3);
    px(g,[[hx-5,ey+3]],BLUSH);px(g,[[hx+5,ey+3]],BLUSH);
    px(g,[[hx-1,ey+3],[hx,ey+3]],INK);K.dot(g,hx-1,ey+3,'#6a5a72');
    px(g,[[hx-3,ey+5],[hx+2,ey+5]],OCH[0]);
    if(st==='happy')px(g,[[hx-1,ey+5],[hx,ey+5]],MOUTH);else K.dot(g,hx,ey+4,OCH[0]);
    // paws hugging the shell (shell 0) or holding it up to show you (shell 1)
    const sy=shell?R(hy+3):R(bcy-2.6),sx=shell?hx+4:hx-2;
    K.put(g,['.bc.','bccd','abbc','.aa.'],SHELL,sx,sy);px(g,[[sx+1,sy+2],[sx+2,sy+1]],SHELL.a);
    px(g,[[sx-1,sy+2],[sx-1,sy+3],[sx+4,sy+2],[sx+4,sy+3]],OT[1]);K.dot(g,sx-1,sy+2,OT[2]);
    if(fx)fx(g);return K.outline(g)};
  PETS.otter={draw(m,k){
    if(m==='hop'){const l=hopLift(k);return otter({lift:l,sq:hopSquash(k),tail:R(14*S(2*PI*k/12)),lean:l>1?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return otter({lift:cheerLift(k),sq:cheerSquash(k),eyes:air?'happy':'open',shell:k>=3&&k<=17?1:0,tail:R(18*S(2*PI*k/8)),fx:g=>cheerFx(g,k,3,4)})}
    k%=44;const w=S(2*PI*k/44)*.25;return otter({sq:w,blink:k===36||k===37,tail:k>=8&&k<16?R(16*S(PI*(k-8)/8)):0,lean:k>=22&&k<30?-1:0})}};

  // ---------- axolotl: a pink axolotl with frilly gills and a big smile ----------
  const AX=['#e0809c','#f5a3ba','#ffc9d6','#ffe7ee'],AXB=['#f0b4c4','#ffd3de','#ffe8ee','#fff6f9'],
    GILL=['#b23a6e','#dc5590','#ff86b4','#ffc0d8'];
  const axolotl=({lift=0,sq=0,blink,eyes,gill=0,tail=0,legs=0,fx})=>{
    const g=K.blank(),o=-lift;
    // tail with a soft fin, waving on the left
    const ty=x=>19.6+o+tail*S((9-x)*.55)*(9-x)/9;
    fill(g,(X,Y)=>X>.6&&X<10&&Math.abs(Y-ty(X))<=.5+(X-.6)*.28,6,18.6+o,5,3,AX);
    fill(g,(X,Y)=>X>1&&X<8.5&&Y<ty(X)&&Y>=ty(X)-1.1-(X-1)*.32&&!(Math.abs(Y-ty(X))<=.5+(X-.6)*.28),5,17+o,5,3,AXB);
    // little legs
    const lg=(x,d)=>{px(g,[[x,R(21+o-d)],[x+1,R(21+o-d)],[x,R(22+o-d)],[x+1,R(22+o-d)]],AX[0]);px(g,[[x-1,R(23+o-d)],[x+1,R(23+o-d)],[x+2,R(23+o-d)]],AX[1])};
    lg(8,legs>0?1:0);lg(15,legs<0?1:0);
    // body
    const bry=3.3-sq*.6;fill(g,ell(11.6,H-1.4-bry+o,6.4,bry),11.6,H-2-bry+o,6.4,bry+1,AX);
    fill(g,ell(12.6,H-1.2-bry*.55+o,4.4,bry*.6),12.6,H-1.2-bry*.55+o,4.4,2,AXB);
    // gills: three feathery fronds each side of the head, waving
    const hy=13.4+o+sq*.8,hx=17.6;
    const frond=(x,y,a,len)=>{let X=x,Y=y;a*=PI/180;for(let i=0;i<len;i++){X+=C(a);Y+=S(a);
      K.dot(g,X,Y,GILL[i===len-1?3:2]);K.dot(g,X+(C(a)>0?0:0),Y+1,GILL[i%2?0:1]);if(i>0)K.dot(g,X-S(a)*1.4,Y+C(a)*1.4*0+1.4,i%2?GILL[2]:null)}};
    const wv=gill*12;
    [[-150+wv,4],[-180-wv*.5,4],[-210+wv,4]].forEach(([a,n],i)=>frond(hx-6,hy-2.2+i*1.9,a,n));
    [[-30-wv,4],[0+wv*.5,4],[30-wv,4]].forEach(([a,n],i)=>frond(hx+5,hy-2.2+i*1.9,a,n));
    // wide round head
    oval(g,hx,hy,6.6,4.9,AX);
    fill(g,ell(hx+.4,hy+2.8,4.6,1.7),hx,hy+2.4,5,2,AXB);
    const ey=R(hy-1.6),st=eyes||(blink?'shut':'open');
    eye(g,hx-4,ey,st,3);eye(g,hx+2,ey,st,3);
    px(g,[[hx-6,ey+3],[hx-5,ey+3]],BLUSH);px(g,[[hx+4,ey+3],[hx+5,ey+3]],BLUSH);
    if(st==='happy')px(g,[[hx-3,ey+3],[hx-2,ey+4],[hx-1,ey+5],[hx,ey+5],[hx+1,ey+4],[hx+2,ey+3]],MOUTH);
    else px(g,[[hx-3,ey+3],[hx-2,ey+4],[hx-1,ey+4],[hx,ey+4],[hx+1,ey+4],[hx+2,ey+3]],MOUTH);
    if(fx)fx(g);return K.outline(g)};
  PETS.axolotl={draw(m,k){
    if(m==='hop'){const a=S(2*PI*k/12);return axolotl({lift:R(3*S(PI*k/12)),sq:hopSquash(k),tail:R(2*a),gill:a>.3?1:a<-.3?-1:0,legs:a>0?1:-1})}
    if(m==='cheer'){const air=cheerAir(k);return axolotl({lift:R(cheerLift(k)*.8),sq:cheerSquash(k),eyes:air?'happy':'open',gill:air?((k>>1)%2?1:-1):0,tail:air?((k>>1)%2?2:-2):0,fx:g=>cheerFx(g,k,4,2)})}
    k%=40;return axolotl({sq:S(2*PI*k/40)*.25,gill:k>=4&&k<16?((k>>2)%2?1:-1):0,tail:R(1.2*S(2*PI*k/20)),blink:k===28||k===29})}};

  // ---------- unicorn (super rare): a little white unicorn with a pastel rainbow mane, golden horn and sparkles ----------
  const UNI=['#b4afd8','#dbd8f0','#f6f4fd','#ffffff'],MUZ=['#e6c3d8','#f5dbe8','#fff0f6','#ffffff'],
    RAIN=['#ff9ec7','#ffbf8f','#ffe98a','#a6efbf','#9fd2ff','#c9a6ff'],HORN={a:'#c8871a',b:'#f0bb34',c:'#ffe27a',d:'#fffbe0'},
    HOOF=['#c8871a','#f0bb34'];
  const unicorn=({lift=0,legs=0,blink,eyes,tail=0,shift=0,shine=-1,nod=0,fx})=>{
    const g=K.blank(),o=-lift;
    // rainbow tail: puffs flowing down from the rump, each band its own colour
    const TP=chain(7.2,14.6+o,200+tail,-22+tail*.3,6,1.3,1.3,1.4);
    TP.forEach(([x,y,r],i)=>fill(g,ell(x,y,r,r),x,y,r+.4,r+.4,tones(RAIN[(i+shift)%6])));
    // legs: far pair shaded, near pair light, golden hooves
    [[8,-legs,1],[10,legs,0],[15,legs,1],[17,-legs,0]].forEach(([x,d,far])=>{const c=far?UNI[0]:UNI[1],X=x+d;
      px(g,[[X,19+o],[X+1,19+o],[X,20+o],[X+1,20+o],[X,21+o],[X+1,21+o]],c);K.dot(g,X,19+o,far?UNI[1]:UNI[2]);px(g,[[X,22+o],[X+1,22+o]],far?HOOF[0]:HOOF[1])});
    // body and neck
    fill(g,(X,Y)=>ell(12.6,16.8+o,6.4,3.6)(X,Y)||ell(17.4,13.2+o+nod*.5,2.6,4)(X,Y),13.5,15.5+o,7.4,5,UNI);
    // head with a soft pink muzzle
    const hy=9.2+o+nod,hx=20.2;
    oval(g,hx,hy,4.4,3.9,UNI);
    fill(g,ell(hx+2.9,hy+1.9,2.5,2),hx+2.9,hy+1.4,2.8,2.4,MUZ);
    K.dot(g,R(hx+4),R(hy+1.4),'#c99ab4');
    // ear
    K.put(g,['.a','ab','ab'],{a:UNI[3],b:MUZ[1]},R(hx-2.6),R(hy-5.6));
    // golden horn, spiral bands; a shine runs up it
    const hx0=R(hx+.2),hy0=R(hy-4.6),H0=[[0,0,'b'],[1,0,'a'],[0,-1,'c'],[1,-1,'b'],[1,-2,'c'],[2,-2,'a'],[1,-3,'d'],[2,-3,'b'],[2,-4,'c'],[3,-5,'d']];
    H0.forEach(([a,b,c],i)=>K.dot(g,hx0+a,hy0+b,i===shine||i===shine+1?'#ffffff':HORN[c]));
    // rainbow mane: puffs down the back of the head and neck, a forelock over the brow
    const M=[[hx-2.1,hy-3.6,1.6],[hx-3.4,hy-2,1.8],[hx-4.1,hy,1.8],[hx-4.4,hy+2.1,1.8],[hx-4.6,hy+4.2,1.7],[hx-5,hy+6,1.4]];
    M.forEach(([x,y,r],i)=>fill(g,ell(x,y,r,r),x,y,r+.4,r+.4,tones(RAIN[(i+shift)%6])));
    fill(g,ell(hx-.6,hy-3.3,1.6,1.1),hx-.6,hy-3.3,2,1.5,tones(RAIN[(5+shift)%6]));
    // face: big eyes with lashes, blush, smile
    const ey=R(hy-1.5),st=eyes||(blink?'shut':'open'),ex=R(hx-1.4);
    eye(g,ex,ey,st,3,'#7a62b0');eye(g,ex+3,ey,st,3,'#7a62b0');
    if(st==='open')K.dot(g,ex+5,ey-1,INK);
    px(g,[[ex-1,ey+3]],BLUSH);px(g,[[ex+5,ey+3]],BLUSH);
    if(st==='happy')px(g,[[ex+3,ey+4],[ex+4,ey+5],[ex+5,ey+4]],MOUTH);else K.dot(g,ex+4,ey+4,MOUTH);
    if(fx)fx(g);return K.outline(g)};
  const uniTw=[[2,4,0],[25,13,5],[5,10,10],[12,3,3],[24,19,8],[1,17,13],[14,10,15],[27,8,11]];
  PETS.unicorn={draw(m,k){
    let g;
    if(m==='hop'){const l=R(3*S(PI*k/12));g=unicorn({lift:l,legs:l>0?(k<6?1:-1):0,tail:R(-24*S(2*PI*k/12)),nod:l>1?-1:0,shift:0,shine:(k>>1)%6*2-2})}
    else if(m==='cheer'){const air=cheerAir(k);g=unicorn({lift:R(cheerLift(k)*.8),legs:air?1:0,eyes:air?'happy':'open',tail:R(-28*S(2*PI*k/8)),shift:(k>>2)%6,shine:k%10,fx:g=>cheerFx(g,k,3,2)})}
    else{k%=48;g=unicorn({tail:R(-16*S(2*PI*k/24)),blink:k===40||k===41,nod:k>=20&&k<26?1:0,shine:k<12?k:-1,shift:0})}
    twinkle(g,m==='idle'?k:k*2,m==='cheer'?uniTw:uniTw.slice(0,5));
    return g}};

  // ---------- kyubi (super rare): a white and gold nine-tailed fox with fanned tails, a glowing jewel and fox-fire ----------
  const KF=['#d6a85a','#f1d6a2','#fff5e2','#ffffff'],TF=['#c9badf','#ece4f6','#fdfbff','#ffffff'],KG={a:'#c8871a',b:'#f0bb34',c:'#ffe27a'},KEAR='#ffb7cf',
    TIP=['#ffb3d1','#c9b3ff','#a9dcff','#a8f0d0','#ffd59a'],GEM=['#c02a6e','#ff5aa0','#ff9cc8','#ffe0ef'];
  const kyubi=({lift=0,sq=0,blink,eyes,sway=0,fan=0,glow=0,ear=0,fx})=>{
    let g=K.blank(),o=-lift;
    // nine tails fanned behind, from low left to straight up, each with a soft-coloured tip
    // nine tails fanned out like rays from the rump, long and short in turn, each tip dipped in a soft colour
    const bx=13.2,by=19+o,T=[];
    for(let i=0;i<9;i++){const a=(158+i*13.5+fan*(i-4)*1.4+sway*S(i*1.3)*5)*PI/180;T.push([a,i%2?8.6:10.8,C(a),S(a)])}
    const q=(X,Y,[a,L,ux,uy])=>{const dx=X-bx,dy=Y-by;return[(dx*ux+dy*uy)/L,-dx*uy+dy*ux]};
    const inT=t=>(X,Y)=>{const[u,v]=q(X,Y,t);return u>=0&&u<=1&&Math.abs(v)<=.8+1.1*u||(X-bx-t[2]*t[1])**2+(Y-by-t[3]*t[1])**2<=2.1};
    const any=(X,Y)=>T.some(t=>inT(t)(X,Y));
    fill(g,any,bx+1,by,13,13,TF);
    // soft lines between the tails
    for(let i=0;i<8;i++){const a=(T[i][0]+T[i+1][0])/2,L=Math.min(T[i][1],T[i+1][1])-.6;for(let r=6.5;r<=L;r+=.5){const X=bx+C(a)*r,Y=by+S(a)*r;if(any(X,Y))K.dot(g,X-.5,Y-.5,TF[1])}}
    T.forEach((t,i)=>{const x=bx+t[2]*t[1],y=by+t[3]*t[1];fill(g,ell(x,y,1.6,1.6),x,y,2,2,tones(TIP[i%5]))});
    // sitting body, front legs, gold paws
    const bry=4.6-sq*.7,brx=4.8+sq*.8,bcy=H-.4-bry+o;
    oval(g,16,bcy,brx,bry,KF);
    px(g,[[18,R(bcy+1)],[18,R(bcy+2)],[18,R(bcy+3)],[20,R(bcy+1)],[20,R(bcy+2)],[20,R(bcy+3)]],KF[1]);
    px(g,[[17,23+o],[18,23+o],[20,23+o],[21,23+o]],KG.b);px(g,[[19,R(bcy+1)],[19,R(bcy+2)],[19,R(bcy+3)]],KF[2]);
    // head: pointed ears with pink insides and gold tips
    const hy=11.4+o+sq*.8,hx=19;
    K.put(g,['c....','ab...','abb..','abeb.','abbbb'],{a:KF[3],b:KF[2],c:KG.c,e:KEAR},R(hx-4.4)-ear,R(hy-8.2)+ear);
    K.put(g,['....c','...ab','..abb','.abeb','abbbb'],{a:KF[2],b:KF[1],c:KG.b,e:KEAR},R(hx+1),R(hy-8.2));
    oval(g,hx,hy,5.2,4.3,KF);
    fill(g,(X,Y)=>ell(hx+3.7,hy+2,3.1,1.8)(X,Y)||ell(hx-3,hy+2.6,2.4,1.6)(X,Y),hx+1,hy+1,5,3,KF.map((c,i)=>i?'#ffffff':KF[2]));
    px(g,[[R(hx+6),R(hy+1)],[R(hx+6.8),R(hy+1)]],INK);
    // red-gold kitsune markings: a flame on the brow, flicks under the eyes
    px(g,[[R(hx),R(hy-3.6)],[R(hx),R(hy-2.6)],[R(hx+1),R(hy-3.6)]],'#ff6a6a');K.dot(g,R(hx),R(hy-4.6),KG.c);
    const ey=R(hy-1.7),st=eyes||(blink?'shut':'open');
    eye(g,R(hx-3),ey,st,3,'#b0782a');eye(g,R(hx+1),ey,st,3,'#b0782a');
    px(g,[[R(hx-4),ey+3],[R(hx+3),ey+3]],'#ff8aa4');
    if(st==='happy')K.dot(g,R(hx+4),ey+5,MOUTH);
    // gold collar and the glowing jewel on the chest
    const cy=R(hy+4.2);px(g,[[R(hx-2),cy],[R(hx-1),cy],[R(hx),cy],[R(hx+2),cy],[R(hx+3),cy]],KG.b);K.dot(g,R(hx-3),cy,KG.a);
    const gx=R(hx+1);K.put(g,['.c.','abc','.a.'],{a:GEM[0],b:GEM[1+glow],c:GEM[2+glow]},gx-1,cy);K.dot(g,gx,cy,GEM[3]);
    if(fx)fx(g);g=K.outline(g);
    // the jewel glows: a soft halo pulses around it (after the outline)
    if(glow)px(g,[[gx-2,cy+1],[gx+2,cy+1],[gx,cy+3]],'#ffd0e6');
    return g};
  // fox-fire: little blue-white flames bobbing around, each flickering through shapes
  const FIRE=[['.a.','aba','.c.'],['a..','aba','.c.'],['..a','.ba','.c.'],['.a.','.b.','.c.']];
  const foxfire=(g,k,list)=>list.forEach(([x,y,o])=>{const p=(k+o)%24,b=R(S(2*PI*p/24)*1.4);
    K.put(g,FIRE[((k+o)>>1)%4],{a:p<12?'#bfe6ff':'#ffd2ec',b:'#ffffff',c:p<12?'#7cc4ff':'#ff9ccc'},x-1,y-1+b)});
  const kyTw=[[24,2,2],[7,3,9],[26,16,6],[1,21,13]];
  PETS.kyubi={draw(m,k){
    let g,t=m==='idle'?k:k*2;
    if(m==='hop'){const l=R(3*S(PI*k/12));g=kyubi({lift:l,sq:hopSquash(k),sway:S(2*PI*k/12)*1.4,fan:l>2?1:0,glow:k<6?1:0,ear:l>2?1:0})}
    else if(m==='cheer'){const air=cheerAir(k);g=kyubi({lift:R(cheerLift(k)*.6),sq:cheerSquash(k),eyes:air?'happy':'open',fan:air?2:0,sway:S(2*PI*k/8)*1.6,glow:1,fx:g=>cheerFx(g,k,22,0)})}
    else{k%=48;g=kyubi({sway:S(2*PI*k/48)*1.2,glow:(k>>3)%2,blink:k===36||k===37,ear:k>=18&&k<22?1:0})}
    foxfire(g,t,[[2,4,0],[25,7,12]]);
    twinkle(g,t,kyTw);
    return g}};
}
