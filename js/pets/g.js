'use strict';
// pets (see js/pets.js), the ten worlds: cupcakepup, batpet, babytrike, slimecube, luckycat
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round,F=Math.floor;
  const{INK,BLUSH,MOUTH,fill,ell,oval,px,eye,heart,spark,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx,shadow,twinkle}=K.more;

  // ---------- cupcakepup: a caramel puppy that sits in a paper cupcake case, up to its tummy in cream ----------
  const PU=['#a8582e','#d98a4a','#f8bf7c','#ffe2ae'],EA=['#6e3826','#97532f','#bd7444','#dc9c62'],CR=['#eab8cc','#ffdfe9','#fff7f9','#ffffff'],CH=['#a3142f','#e42a48','#ff6b78','#ffd0d0'];
  const cupcakepup=({lift=0,sq=0,st='open',up=0,ear=0,wag=0,cher=0,tong=0,look=0,paw=0,fx})=>{
    const g=K.blank(),o=-lift,top=17+o,hx=14+look,hy=12+o-up+sq*.5;
    // tail, sticking out behind the cream
    px(g,[[4-(wag>0?1:0),top-3],[4,top-2],[5,top-2],[5,top-1],[3-(wag>0?1:0),top-4+(wag>0?1:0)]],PU[1]);px(g,[[3-(wag>0?1:0),top-4+(wag>0?0:-1)],[4-(wag>0?1:0),top-4]],PU[3]);
    // chest, then the ring of cream round it
    oval(g,14,top-.6-up*.6,5,3.6,PU);
    const puff=[[6.6,top+.4,2.3],[21.4,top+.4,2.3],[10,top+1.2,2.6],[18,top+1.2,2.6],[14,top+1.4,2.7]];
    // the case: pleated paper, wider at the top
    for(let y=top+1;y<=H-1+o;y++){const j=y-top-1,w=9.4-j*.46;for(let x=0;x<W;x++){const d=x+.5-14;if(Math.abs(d)>w)continue;const s=((F((d/w+1)*6.5))%2+2)%2;K.dot(g,x,y,s?(d<-5?'#ffd3e0':d<5?'#ffb0c8':'#ee86a8'):(d<-5?'#ff8fb2':d<5?'#f7648f':'#cf3f70'))}}
    for(const[x,y,r]of puff)oval(g,x,y,r+sq*.2,r*.82,CR);
    px(g,[[7,top],[12,top+1],[20,top+1]],'#7fd8f4');px(g,[[9,top+2],[17,top+2]],'#ffd23a');px(g,[[15,top+1],[22,top]],'#ff7fa6');
    // head: floppy ears, a cream blaze and muzzle
    fill(g,ell(hx,hy,6.6,5.2),hx,hy,6.6,5.2,PU);
    fill(g,(X,Y)=>ell(hx+.5,hy+2.6,3.6,2.5)(X,Y)||Math.abs(X-hx-.5)<1.2&&Y<hy&&Y>hy-4,hx,hy+1.6,5,3.6,['#e8cdb0','#ffeed8','#fffaf0','#ffffff']);
    for(const s of[-1,1]){const ex=hx+s*(6.1+ear*.5),ey=hy+.4-ear*1.4;fill(g,(X,Y)=>ell(ex,ey,2.1,3.7)(X,Y)||ell(hx+s*4.9,hy-3.1,2,1.5)(X,Y),ex,ey,2.4,4,EA)}
    const ey=R(hy-1.6),L=R(hx-4),Q=R(hx+2);
    eye(g,L,ey,st);eye(g,Q,ey,st);px(g,[[L-1,ey+3],[Q+2,ey+3]],BLUSH);
    px(g,[[R(hx-.5),ey+2],[R(hx+.5),ey+2]],INK);K.dot(g,R(hx-.5),ey+2,'#7a6478');
    if(tong||st==='happy'){px(g,[[R(hx-1.5),ey+3],[R(hx+1.5),ey+3]],MOUTH);px(g,[[R(hx-.5),ey+4],[R(hx+.5),ey+4]],'#ff7f9c')}else px(g,[[R(hx-1.5),ey+3],[R(hx-.5),ey+4],[R(hx+.5),ey+4],[R(hx+1.5),ey+3]],MOUTH);
    // paws on the edge
    for(const s of[-1,1]){const y=top-(paw&&s>0?paw+1:0),x=14+s*4;px(g,[[x-1,y+1],[x,y+1],[x+1,y+1],[x-1,y],[x,y]],PU[2]);px(g,[[x+1,y]],PU[2]);px(g,[[x-1,y+1],[x+1,y+1]],PU[1]);K.dot(g,x-1,y,PU[3])}
    // a dollop of cream and a cherry on top
    const ty=hy-5.4;oval(g,hx,ty,2.8,1.4,CR);oval(g,hx+.3,ty-2-cher,1.7,1.6,CH);px(g,[[R(hx+.4),R(ty-4.4-cher)],[R(hx+1.4),R(ty-5.2-cher)]],'#6b9a3a');
    if(fx)fx(g);return K.outline(g)};
  PETS.cupcakepup={draw(m,k){
    if(m==='hop'){const l=R(2*S(PI*k/12));return cupcakepup({lift:l,sq:hopSquash(k),ear:l>1?1:0,cher:k>=7&&k<=9?1:0,wag:(k>>1)%2,tong:1})}
    if(m==='cheer'){const air=cheerAir(k);return cupcakepup({lift:R(cheerLift(k)*.25),up:air?1:0,sq:cheerSquash(k),st:air?'happy':'open',ear:air&&(k>>1)%2?1:0,cher:k>=7&&k<=13?1:0,wag:(k>>1)%2,tong:1,paw:air?1+(k>>1)%2:0,fx:g=>cheerFx(g,k,0,4)})}
    k%=64;return cupcakepup({sq:S(2*PI*k/32)*.3,wag:k%32<20?(k>>1)%2:0,tong:k<26?1:0,look:k>=30&&k<40?-1:k>=44&&k<52?1:0,ear:k>=30&&k<34||k>=44&&k<47?1:0,st:k===22||k===23||k===56||k===57?'shut':'open'})}};

  // ---------- batpet: a ball of plum fluff on wings too small for it ----------
  const BT=['#4a2a7c','#6f46b0','#9a72dc','#cdb0ff'],BM=['#8a2f7a','#c4509c','#f08cc0'],BE=['#f59ac8','#ffc8e2'];
  const batpet=({y=0,flap=0,st='open',look=0,ear=0,sq=0,sh=9,open=0,fx})=>{
    let g=K.blank();const cx=14,cy=12.8-y;
    // wings: an arm of fur, pink skin between long fingers, a scalloped edge. flap 1 up to -1 down
    for(const s of[-1,1])for(let i=0;i<=9;i++){const u=i/9,X=s<0?R(cx-5.2-i*.98):R(cx+4.2+i*.98),t=cy+.5-flap*7*Math.pow(u,.8)-S(PI*u)*(2+flap*.6),low=t+7.4*(1-u*.62)-1.7*Math.abs(S(u*PI*3))-(u>.9?1:0);
      for(let Y=R(t);Y<=low;Y++)K.dot(g,X,Y,Y===R(t)?BT[3]:Y===R(t)+1?BT[1]:i%3===0?BT[0]:Y>low-1.5?BM[2]:s<0?BM[1]:Y<t+3?BM[1]:BM[0])}
    // feet
    px(g,[[12,R(cy+6)],[12,R(cy+7)],[16,R(cy+6)],[16,R(cy+7)]],BM[2]);
    // ears
    for(const s of[-1,1]){const e=[[cx+s*.8,cy-4.4],[cx+s*(5.4+ear*.8),cy-10.8+ear],[cx+s*7.2,cy-1.8]],inn=(X,Y,m)=>{const[a,b,c]=e.map(([p,q])=>[p+(cx+s*4.6-p)*m,q+(cy-5-q)*m]),d=(p,q)=>(X-q[0])*(p[1]-q[1])-(p[0]-q[0])*(Y-q[1]);const x=d(a,b)<0,z=d(b,c)<0,w=d(c,a)<0;return x===z&&z===w};
      fill(g,(X,Y)=>inn(X,Y,0),cx+s*4,cy-5,4,5,BT);fill(g,(X,Y)=>inn(X,Y,.42),cx+s*4,cy-5,9,9,[BE[0],BE[0],BE[0],BE[1]])}
    // the fluffy ball: a rim of tufts
    const rim=a=>1+.09*Math.abs(S(a*7+.4))-.03;fill(g,(X,Y)=>{const dx=(X-cx)/(6.7+sq*.6),dy=(Y-cy)/(6.1-sq*.6);return Math.hypot(dx,dy)<=rim(Math.atan2(dy,dx))},cx,cy,7,6.4,BT);
    fill(g,ell(cx+.4,cy+3,3.9,2.9),cx,cy+2.6,4.4,3.4,['#a88ad8','#d2b8f6','#ecdcff','#ffffff']);
    px(g,[[13,R(cy+4)],[15,R(cy+4)],[14,R(cy+5)]],'#c4a6ee');px(g,[[13,R(cy-6)],[14,R(cy-7)],[15,R(cy-6)],[14,R(cy-6)]],BT[3]);
    // face
    const ey=R(cy-2.2),L=10+look,Q=16+look;eye(g,L,ey,st,4,'#e05aa8');eye(g,Q,ey,st,4,'#e05aa8');px(g,[[L-1,ey+4],[Q+2,ey+4]],BLUSH);
    if(open||st==='happy'){px(g,[[13+look,ey+4],[14+look,ey+4],[15+look,ey+4]],'#6a1f4a');px(g,[[13+look,ey+5],[15+look,ey+5]],'#ffffff');K.dot(g,14+look,ey+5,'#ff7f9c')}else{px(g,[[13+look,ey+4],[14+look,ey+4],[15+look,ey+4]],'#5a2a6a');px(g,[[13+look,ey+5]],'#ffffff')}
    if(fx)fx(g);g=K.outline(g);shadow(g,14,sh);return g};
  PETS.batpet={draw(m,k){
    if(m==='hop'){const a=S(PI*k/12);return batpet({y:R(.6+2*a),flap:C(2*PI*k/6),sh:a>.6?5:7,ear:a>.6?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return batpet({y:air?R(1+1.2*S(PI*(k-3)/13)):0,flap:C(2*PI*k/5),st:air?'happy':'open',sh:air?5:8,sq:cheerSquash(k)*.5,fx:g=>cheerFx(g,k,0,16)})}
    k%=60;return batpet({y:R(1+.9*S(2*PI*k/60)),flap:C(2*PI*k/12)*.9,look:k>=14&&k<26?1:k>=34&&k<44?-1:0,st:k===30||k===31?'shut':'open',ear:k>=14&&k<18||k>=48&&k<51?1:0,open:k>=46&&k<56?1:0,sh:k<30?7:8})}};

  // ---------- babytrike: all head, three horns it is very proud of, and a frill like a sunset ----------
  const TB=['#2f7d5c','#4fb07a','#8ede92','#d6f9b8'],FL=['#a82f3c','#e0563f','#f5804a','#ffa860'],HN=['#c89a6a','#f4e0b8','#fffdf0'];
  const babytrike=({lift=0,sq=0,st='open',legs=0,tail=0,head=0,frill=0,open=0,fx})=>{
    const g=K.blank(),o=-lift;
    // tail and body
    fill(g,(X,Y)=>[[5,18,2.4],[3.4,17.6,1.7],[2.2,16.6-tail*.5,1.2],[1.5,15.4-tail,.9]].some(([x,y,r])=>Math.hypot(X-x,Y-y-o)<=r),4,17+o,3,2.6,TB);
    for(const[x,d,c]of[[4,legs,1],[7,-legs,2],[12,legs,1],[15,-legs,2]]){for(let y=19;y<H;y++)px(g,[[x+(y>20?d:0),y+o],[x+1+(y>20?d:0),y+o],[x+2+(y>20?d:0),y+o]],TB[y>21?Math.max(0,c-1):c]);px(g,[[x+d,H-1+o],[x+2+d,H-1+o]],HN[1])}
    const by=17.6+o+sq*.5;oval(g,9,by,6.6,4-sq*.4,TB);fill(g,ell(10,by+2.8,4.6,1.4),10,by+2.8,5,2,['#a8d88a','#d6f0a8','#f2fcd0','#ffffff']);
    px(g,[[4,R(by-2)],[5,R(by-2)],[4,R(by-1)],[6,R(by)],[7,R(by)],[6,R(by+1)]],TB[1]);
    // the frill stands up behind the head like a fan: coral, a green rim with pale knobs, a row of yellow dots
    const hx=17.4,hy=15+o+head+sq*.4,fy=hy-3.4,fw=9+frill*.5,fh=7.6+frill*.5;
    for(let i=0;i<7;i++){const a=(-180+i*30)*PI/180;oval(g,hx+C(a)*fw,fy+S(a)*fh,1.3,1.3,HN)}
    fill(g,(X,Y)=>Y<hy+.6&&ell(hx,fy,fw,fh)(X,Y),hx,fy,fw,fh,['#8a2434','#c4423c','#ee6a48','#ff9a62']);fill(g,(X,Y)=>Y<hy+.2&&ell(hx,fy+.6,fw-1.3,fh-1.3)(X,Y),hx,fy+1,fw+2,fh+2,FL);
    for(let i=0;i<7;i++){const a=(-180+i*30)*PI/180;px(g,[[R(hx-.5+C(a)*(fw-3)),R(fy-.5+S(a)*(fh-2.8))]],'#ffe27a')}
    // head, with a small beak under the nose
    oval(g,hx,hy,7,5.2,TB);
    fill(g,ell(hx+.8,hy+3.1,3.5,2.3),hx+.6,hy+2.6,3.8,2.8,['#d8a84a','#f5d080','#ffeab0','#fffbe0']);
    // horns: a tall one over each eye and a stub on the nose, each edged dark so it stands clear of the frill
    const horn=(x,s)=>{const y=R(hy-4),P=[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2],[s>0?1:0,3],[s>0?2:-1,3],[s>0?2:-1,4],[s>0?2:-1,5]];for(const[a,b]of P)for(const e of[-1,1])K.dot(g,x+a+e,y-b,'#9a2c3a');K.dot(g,x+(s>0?2:-1),y-6,'#9a2c3a');P.forEach(([a,b])=>K.dot(g,x+a,y-b,b>3||(s>0?a===(b<3?0:1):a===(b<3?0:-1))?HN[2]:HN[1]));px(g,[[x,y+1],[x+1,y+1]],HN[0])};
    horn(R(hx-5),-1);horn(R(hx+3),1);
    const ey=R(hy-2),L=R(hx-5),Q=R(hx+3);eye(g,L,ey,st,4,'#2f8a5a');eye(g,Q,ey,st,4,'#2f8a5a');px(g,[[L-1,ey+4],[L,ey+4],[Q+2,ey+4]],BLUSH);
    const nx=R(hx);px(g,[[nx,ey],[nx,ey+1],[nx+1,ey+1]],HN[2]);px(g,[[nx+1,ey],[nx,ey+2],[nx+1,ey+2]],HN[1]);K.dot(g,nx+1,ey+2,HN[0]);
    px(g,[[nx-1,ey+3],[nx+2,ey+3]],'#a8783a');
    if(open||st==='happy'){px(g,[[nx-1,ey+4],[nx,ey+4],[nx+1,ey+4],[nx+2,ey+4]],'#7a2440');px(g,[[nx,ey+5],[nx+1,ey+5]],'#ff8aa4')}else{px(g,[[nx-1,ey+4],[nx+2,ey+4]],'#8a5a34');px(g,[[nx,ey+5],[nx+1,ey+5]],'#8a5a34')}
    if(fx)fx(g);return K.outline(g)};
  PETS.babytrike={draw(m,k){
    if(m==='hop'){const a=S(2*PI*k/12);return babytrike({lift:R(2*S(PI*k/12)),sq:hopSquash(k),legs:R(a),tail:a>0?1:0,head:a>.5?-1:0,open:1})}
    if(m==='cheer'){const air=cheerAir(k);return babytrike({lift:R(cheerLift(k)*.3),sq:cheerSquash(k),st:air?'happy':'open',legs:air?((k>>1)%2?1:-1):0,tail:(k>>1)%2*2,frill:air?1:0,fx:g=>cheerFx(g,k,1,3)})}
    k%=60;return babytrike({sq:S(2*PI*k/30)*.3,tail:k%20<6?1:k%20<10?2:0,head:k>=16&&k<22||k>=26&&k<32?1:0,frill:k>=36&&k<48?1:0,open:k>=36&&k<48?1:0,st:k===10||k===11||k===52||k===53?'shut':'open'})}};

  // ---------- slimecube: a cube of blue jelly with a gold star that turns inside it ----------
  const SB=['#1f6fc8','#2f9ae8','#5cc4fa','#a6ecff'],ST=['#c4780c','#ffbe1e','#ffe26a','#fffbd8'];
  const slimecube=({lift=0,sq=0,st='open',ph=0,amp=.6,spin=0,look=0,bub=0,open=0,fx})=>{
    const g=K.blank(),o=-lift,h=14-R(sq*2.2),w=8.4+sq*1.3,cx=13.6,y1=H-1+o,y0=y1-h,sk=y=>S(ph+(y1-y)*.32)*amp*(y1-y)/h*1.5;
    // the lit top, then the front: brighter at the edges, as light goes round inside jelly
    for(let j=1;j<=4;j++){const y=y0-j+1,d=sk(y);for(let x=0;x<W;x++){const u=x+.5-cx-d-j*.75;if(Math.abs(u)<=w-(j===4?1:0))K.dot(g,x,y,j===4||u<-w+1.5?'#ffffff':u<w-4?'#c8f6ff':SB[3])}}
    for(let y=y0-3;y<y1;y++){const d=sk(y),t=y-y0;for(let x=0;x<W;x++){const u=x+.5-cx-d,i=u-w;if(i>-2&&i<=3&&t>=-i&&t<=h-i)K.dot(g,x,y,i>2?SB[0]:t<2?'#4ab4f4':i<1?SB[1]:'#2784dc')}} // the side in shade
    for(let y=y0;y<=y1;y++){const d=sk(y),v=(y-y0)/h;for(let x=0;x<W;x++){const u=x+.5-cx-d;
      if(Math.abs(u)>w-(y===y1?.9:0))continue;const e=w-Math.abs(u);
      K.dot(g,x,y,y===y0||u<-w+1?'#dafaff':e<1.2||y===y1?SB[1]:v>.86?SB[3]:v>.7?'#7fd8ff':(u<-w+2.6&&v<.6)?SB[3]:SB[2])}}
    px(g,[[R(cx-w+2+sk(y0+2)),y0+2],[R(cx-w+3+sk(y0+2)),y0+2],[R(cx-w+2+sk(y0+3)),y0+3]],'#ffffff'); // a glint
    // the star inside, seen through the jelly, turning
    const sx=cx+4.4+sk(y0+4)*.8,sy=y0+4.6+S(ph)*.6,tilt=S(spin)*24;
    for(let y=F(sy-4);y<=sy+4;y++)for(let x=F(sx-4);x<=sx+4;x++){const dx=x+.5-sx,dy=y+.5-sy,r=Math.hypot(dx,dy),q=Math.abs(((Math.atan2(dy,dx)*180/PI+90+36+tilt+720)%72)-36)/36;if(r<=1.6+2.2*q*q)K.dot(g,x,y,r<1?ST[3]:dx+dy<0?ST[2]:dx+dy>2.4?ST[0]:ST[1])}
    // bubbles on the way up
    for(const[x,p]of[[8,0],[12,11],[19,17]]){const t=(bub+p)%26,y=y1-2-R(t*.55);if(y>y0+2)K.dot(g,R(x+sk(y)),y,t<20?'#e8fdff':'#ffffff')}
    // face
    const ey=R(y0+h*.42),q=R(sk(ey)),L=8+q+look,Q=14+q+look;eye(g,L,ey,st,4,'#4a7ae0','#1c2a5c');eye(g,Q,ey,st,4,'#4a7ae0','#1c2a5c');px(g,[[L-1,ey+4],[Q+2,ey+4]],'#ff9ac8');
    if(open||st==='happy'){px(g,[[L+3,ey+3],[L+4,ey+3],[L+3,ey+4],[L+4,ey+4]],'#1c3a7c');px(g,[[L+3,ey+5],[L+4,ey+5]],'#ff8ab0')}else{px(g,[[L+3,ey+4],[L+4,ey+4]],'#1c3a7c')}
    if(fx)fx(g);return K.outline(g)};
  const bits=(g,t,l)=>l.forEach(([x,y,p,c])=>{const u=(t+p)%24;if(u<9){const Y=y-(u>>1);px(g,[[x,Y],[x+1,Y],[x,Y+1],[x+1,Y+1]],u<3?'#ffffff':c)}});
  PETS.slimecube={draw(m,k){let g;
    if(m==='hop'){g=slimecube({lift:R(4*S(PI*k/12)),sq:k<2||k>10?1:k>=3&&k<=8?-.4:0,ph:k*PI/6,amp:.9,spin:k*PI/6,bub:k*2});return g}
    if(m==='cheer'){const air=cheerAir(k);g=slimecube({lift:R(cheerLift(k)*.5),sq:k===1||k===2||k===17?1.2:air?-.1:k>17?.4:.2,ph:k*PI/3,amp:air?1:.6,st:air?'happy':'open',spin:k*PI/5,bub:k*2,fx:g=>cheerFx(g,k,0,2)});bits(g,k*2,[[24,6,4,'#7cff9a'],[1,14,14,'#ff9ad0']]);return g}
    k%=52;g=slimecube({sq:.12+S(4*PI*k/52)*.3,ph:2*PI*k/26,spin:2*PI*k/52,look:k>=28&&k<42?1:0,bub:k%26,st:k===20||k===21?'shut':'open',open:k>=6&&k<16?1:0});bits(g,F(k%26*24/26),[[25,8,0,'#7cff9a'],[1,9,12,'#ffe26a']]);return g}};

  // ---------- luckycat: white as rice, a red collar and a bell, beckoning good luck with one paw ----------
  const LC=['#b9a9b4','#e9dfe4','#fffdfb','#ffffff'],LO=['#c8681e','#f2963a','#ffbe6a','#ffe0a4'],CO=['#a86a10','#e8a81e','#ffdc4e','#fff6b4'];
  const luckycat=({lift=0,sq=0,st='open',paw=0,tail=0,bell=0,coin=0,ear=0,fx})=>{
    const g=K.blank(),o=-lift;
    // tail curling round
    fill(g,(X,Y)=>[[6,21,1.7],[4,20.4,1.6],[2.8,19-tail*.4,1.4],[2.6,17.4-tail*.8,1.3]].some(([x,y,r])=>Math.hypot(X-x,Y-y-o)<=r),3.6,19.6+o,3,3,LC);px(g,[[2,R(16.4-tail*.8)+o],[2,R(17.4-tail*.8)+o],[3,R(16.4-tail*.8)+o]],LO[2]);
    const by=17.8+o+sq*.4;oval(g,13.4,by,6.6+sq*.6,5.7-sq*.4,LC);
    // feet
    for(const x of[8,16]){px(g,[[x,H-2+o],[x+1,H-2+o],[x+2,H-2+o],[x-1,H-1+o],[x,H-1+o],[x+1,H-1+o],[x+2,H-1+o],[x+3,H-1+o]],LC[2]);px(g,[[x,H-1+o],[x+2,H-1+o]],'#f0b8c0')}
    // ears, one orange and one dark
    const hy=9.4+o+sq*.6,hx=13;
    K.put(g,['.b...','.bb..','bppb.','bppbb','bbbbb'],{b:LO[2],p:'#ff7f8c'},6-ear,R(hy-8));K.put(g,['...b.','..bb.','.bppb','bbppb','bbbbb'],{b:'#5c4a62',p:'#f0707e'},15,R(hy-8));
    oval(g,hx,hy,7.6,5.3,LC);
    // the patches on its brow
    fill(g,(X,Y)=>ell(hx,hy,7.6,5.3)(X,Y)&&ell(hx-5,hy-4.6,4,3.4)(X,Y),hx-3,hy-3,5,4,LO);fill(g,(X,Y)=>ell(hx,hy,7.6,5.3)(X,Y)&&ell(hx+5.4,hy-4.8,3.6,3)(X,Y),hx+3,hy-3,5,4,['#4a3a52','#5c4a62','#77627c','#9a86a0']);
    const ey=R(hy-1.4);eye(g,9,ey,st,3,'#c4882a');eye(g,16,ey,st,3,'#c4882a');px(g,[[8,ey+3],[7,ey+3],[18,ey+3],[19,ey+3]],BLUSH);
    px(g,[[13,ey+2],[14,ey+2]],'#f0607a');
    if(st==='happy'){px(g,[[12,ey+3],[15,ey+3]],MOUTH);px(g,[[13,ey+4],[14,ey+4]],'#ff8aa4');px(g,[[13,ey+3],[14,ey+3]],'#8a3050')}else px(g,[[11,ey+3],[12,ey+4],[13,ey+3],[14,ey+3],[15,ey+4],[16,ey+3]],MOUTH);
    // collar and bell
    const cy=R(hy+5);for(let x=8;x<=19;x++)K.dot(g,x,cy+(x<10||x>17?-1:0),x<11?'#ff6a62':x<17?'#e02c3a':'#a81a2e');
    K.put(g,['.B.','bBb','bkb'],{b:CO[1],B:CO[3],k:'#6a3a10'},13+bell,cy);
    // the gold coin, held against its tummy by the other paw
    fill(g,ell(10.8,by+1.8+coin*-.6,2.9,3.7),10.8,by+1.8-coin*.6,3,4,CO);px(g,[[10,R(by-.2)],[10,R(by+1)],[9,R(by+1)],[11,R(by+1)],[10,R(by+2.4)]].map(([x,y])=>[x,y-(coin?1:0)]),CO[0]);
    oval(g,7.8,by+.4,1.7,1.9,LC);
    // the paw that calls: up beside its head, bending at the wrist
    const top=paw>0?0:3;fill(g,(X,Y)=>[[20,16,1.9],[21.6,14,1.9],[22.4,12,1.9],[22.6,10,1.9],...(paw>0?[[22.6,8,2.1],[22.4,6.4,2.4]]:[[22.8,8.4,2.1],[23.8,8.6,2.3]])].some(([x,y,r])=>Math.hypot(X-x,Y-y-o)<=r),21.6,10+o,4,6.4,LC);
    if(paw>0)px(g,[[22,6+o],[23,6+o],[21,5+o],[24,5+o]],'#ff9aa8');else px(g,[[24,9+o],[25,9+o],[24,8+o]],'#ff9aa8');
    if(fx)fx(g);return K.outline(g)};
  PETS.luckycat={draw(m,k){let g;
    if(m==='hop'){const l=R(3*S(PI*k/12));return luckycat({lift:l,sq:hopSquash(k),paw:k<6?1:0,tail:l>1?1:0,bell:k>5?1:0,ear:l>2?1:0})}
    if(m==='cheer'){const air=cheerAir(k);g=luckycat({lift:R(cheerLift(k)*.45),sq:cheerSquash(k),st:air?'happy':'open',paw:(k>>1)%2,tail:(k>>1)%2,bell:(k>>1)%2,coin:air&&(k>>1)%2,fx:g=>cheerFx(g,k,0,4)});
      for(const[x,p]of[[3,0],[24,6],[8,10]]){const u=k-4-p*.6;if(u>=0&&u<10){const y=R(1+u*1.6);px(g,[[x,y],[x+1,y],[x,y+1],[x+1,y+1]],(k>>1)%2?CO[2]:CO[3])}}return g}
    k%=64;const w=k<44;g=luckycat({sq:S(2*PI*k/32)*.25,paw:w?((k/6|0)%2?0:1):1,tail:k%32<10?1:0,bell:w&&(k/6|0)%2?1:0,st:k===24||k===25?'shut':k>=48&&k<60?'happy':'open',ear:k>=46&&k<50?1:0,coin:k>=48&&k<60&&(k>>2)%2?1:0});twinkle(g,k,[[7,18,0],[25,17,14]],['#fff6b4'],32);return g}};
}
