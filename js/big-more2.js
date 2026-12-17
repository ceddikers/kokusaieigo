'use strict';
// More big moves: Lion dance and Daruma drop. Same shape as the ones in js/passives.js; the shared tools are in BIG_KIT.
(()=>{
  const{R,clamp,out,io,GOLD,SNOW,night,span,scan,ink,inside,line}=BIG_KIT;
  // a shape drawn in its own frame: f(u,v) in its own pixels, placed at (x,y), turned a (radians, clockwise), scaled sx by sy. r = its reach
  const local=(x,y,a,sx,sy,r,f)=>{const c=Math.cos(a),s=Math.sin(a),q=r*Math.max(sx,sy)+2;return scan(x-q,y-q,x+q,y+q,(X,Y)=>{const dx=X-x,dy=Y-y;return f((dx*c+dy*s)/sx,(-dx*s+dy*c)/sy)})};
  const seg=(u,v,a,b,c,d)=>{const L=(c-a)**2+(d-b)**2,t=clamp(((u-a)*(c-a)+(v-b)*(d-b))/L);return Math.hypot(u-a-t*(c-a),v-b-t*(d-b))};
  // a comet from the sword to where the move begins, in 3 steps, with a dark edge like a sprite's
  const comet=(T,k,x0,y0,x1,y1,c)=>{if(k<0||k>=3)return;const n=Math.ceil(Math.hypot(x1-x0,y1-y0)),head=clamp((k+1)/3),tail=clamp(head-.45),dots=[];
    for(let i=Math.floor(tail*n);i<=head*n;i++){const u=i/n,v=(u-tail)/Math.max(.01,head-tail);dots.push([x0+(x1-x0)*u,y0+(y1-y0)*u,.4+2.1*v*v])}
    for(const pass of[0,1,2])for(const[x,y,r]of dots){const q=pass?r-(pass-1)*1.1:r+1;if(q<=0)continue;for(let j=-Math.ceil(q);j<=q;j++)for(let i=-Math.ceil(q);i<=q;i++)if(i*i+j*j<=q*q+.3)T.p(Math.round(x+i),Math.round(y+j),pass===0?c[0]:pass===1?(r>1.6?c[2]:c[1]):c[3])}};
  const tipOf=T=>{const h=T.hand;return h?[h.x+Math.cos(h.a)*15,h.y+Math.sin(h.a)*15]:[T.HERO_AT+46,T.ST_G-44]};
  // a small five-point star, for a dazed monster
  const STAR=['..a..','.aba.','abcba','.aba.','.a.a.'],SK={a:'#b5651d',b:'#ffb52e',c:'#fff3a8'};
  const dizzy=(T,k,x,y,n,r)=>{for(let i=0;i<n;i++){const a=k*.32+i*6.283/n,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r*.28;if(Math.sin(a)<-.35){T.p(X,Y,SK.b);T.p(X+1,Y,SK.a);continue}T.draw(T.p,STAR,SK,Math.round(X)-2,Math.round(Y)-2)}};

  // ======== 1. Daruma drop: a speck in the sky becomes a giant lucky daruma, sits on the monster, rocks, and bounces away
  const DR=['#4a0c18','#8a1626','#c42234','#e8443e','#ff8466'],DF=['#cdbdb8','#efe4dc','#fff8f0'],DG=['#8a5212','#d08e1e','#ffcf48','#fff3a8'],DK='#1a1020';
  const FUKU=['.#...######','.##........','####.#####.','..#..#...#.','.#...#####.','###........','.##.#######','#.#.#..#..#','..#.#######','..#.#..#..#','..#.#######']; // 福, painted in gold on its belly
  const fuku=(r,c)=>r>=0&&r<11&&c>=0&&c<11&&FUKU[r][c]==='#';
  // the daruma in its own pixels: (0,0) is its middle, the round bottom is 33 below. e = 'open', 'shut' (squeezed) or 'smile'
  function darumaPx(u,v,e){
    const rx=29+4*clamp((v+34)/67),ry=v<0?34:33,d=(u/rx)**2+(v/ry)**2;if(d>1)return null;
    const fu=u/21,fv=(v+8)/19,fd=fu*fu+fv*fv;
    if(fd<=1){
      for(const s of[-1,1]){const ex=s*8.5,ey=-11,x=u*s;
        // fierce brows like a crane's wings, sweeping up and out
        if(x>2&&x<17.5){const t=(x-2)/15.5,cy=-17.5-6*t+2.5*t*t+(e==='shut'?2:e==='smile'?-1:0),w=3.8*(1-t)+1;if(Math.abs(v-cy)<=w*.55||t>.4&&Math.floor(x)%3===0&&v>cy&&v<cy+w*.55+1.6)return DK}
        if(e==='open'){const r=Math.hypot(u-ex,v-ey);if(r<6.4){if(Math.hypot(u-ex+1.3,v-ey+1.3)<1.2)return'#ffffff';if(r<4.1)return DK;if(r<5.3)return'#ffffff';if(v<ey+1)return DK}}
        else if(e==='shut'){if(seg(u,v,ex+s*4,ey-3,ex-s*2,ey)<.8||seg(u,v,ex-s*2,ey,ex+s*4,ey+3)<.8)return DK}
        else{const t=(u-ex)/4.5;if(Math.abs(t)<=1&&Math.abs(v-(ey+1.5-3.4*(1-t*t)))<.8)return DK}
        // the beard's whiskers curl out of the moustache
        if(x>.4&&x<11.5){const cy=-.6+1.9*Math.sin(x/11*Math.PI)-(x>8.5?(x-8.5)*1.3:0);if(Math.abs(v-cy)<(x<6?1.2:.8))return DK}}
      if(Math.abs(u)<=1.6&&v>=-5.5&&v<=-3)return v>-3.8?DR[2]:DR[3]; // nose
      {const cy=(e==='shut'?3.6:4.4)-.14*u*u;if(Math.abs(u)<=3.2&&Math.abs(v-cy)<.75)return DR[2];if(e!=='shut'&&Math.abs(u)<2&&v>cy&&v<cy+1.6)return DR[1]} // mouth
      // a grey beard round the jaw, in strokes
      const an=Math.atan2(fv,fu);if(fv>.2&&fd>.6&&Math.floor(an*13+fd*2)%2===0)return fd>.82?'#4a3a4c':'#7a6a7c';
      const l=-fu*.5-fv*.6;return l>.42?DF[2]:l<-.5?DF[0]:DF[1]}
    if(fd<=1.22)return(fu+fv<-.5?DG[3]:fu+fv<.4?DG[2]:DG[1]); // gold rim round the face
    {const r=Math.floor(v-15),c=Math.floor(u+5.5);if(fuku(r,c))return DG[(r+c)%5===0?3:2];if(fuku(r-1,c-1))return DR[0]}
    for(const s of[-1,1]){const cx=s*21,cy=18,r=Math.hypot(u-cx,v-cy),an=Math.atan2(v-cy,(u-cx)*s);if(r<5.6&&Math.abs(r-(1+(an+Math.PI)/6.283*4.3))<.62)return DG[2]} // gold curls
    const a=Math.atan2(v/ry,u/rx),edge=1-Math.sqrt(d);if(edge>.06&&edge<.13&&a>-2.6&&a<-1.85)return'#ffd8c8'; // the lacquer shine
    const l=-.42*u/30-.62*v/34+(R(Math.round(u)*7+Math.round(v)*91,3)-.5)*.06;return l>.5?DR[4]:l>.12?DR[3]:l>-.3?DR[2]:l>-.62?DR[1]:DR[0]}
  const darumaAt=(T,x,y,a,sx,sy,e)=>ink(T.p,local(x,y,a,sx,sy,38,(u,v)=>darumaPx(u,v,e)),'#2a0812');
  // how far over it leans: lands tipped, rocks with less each time, slow at each end of a swing
  const ROCK=[[46,.26],[54,-.34],[62,.24],[69,-.13],[75,.05],[79,0]];
  const lean=k=>{for(let i=0;i<ROCK.length-1;i++){const[a,x]=ROCK[i],[b,y]=ROCK[i+1];if(k<b)return x+(y-x)*io((k-a)/(b-a))}return 0};
  const DH=[46,54,62,80],G0=T=>T.ST_G-4,RB=33;
  const daruma={len:110,hits:()=>DH,shakes:[[46,12],[54,4],[62,4],[80,6]],
    squash:k=>k<46?1:k<74?.2:k<80?.15:[.35,.7,1.25,1.4,1.2,.9,.96,1][Math.min(7,Math.floor(k-80))],
    hero:[[{head:[-1,0],face:'calm'},4],[{body:[0,-1],hand:[24,14],blade:-84,face:'shout',farHand:[22,20],cape:-2},4],[{body:[0,-2],near:[0,-1],far:[0,-1],hand:[25,13],blade:-86,face:'shout',farHand:[22,21],cape:-3},6],[{hand:[24,15],blade:-80,face:'calm',farHand:[23,21],cape:-1},32],
      [{body:[-2,2],near:[-2,0],face:'hurt',cape:-4,hand:[17,27],blade:20},8],[{body:[-1,1],face:'blink',hand:[19,26],blade:0},24],[{body:[0,-4],near:[0,-4],far:[0,-5],hand:[26,16],blade:-72,face:'happy',cape:-2},4],[{hand:[26,16],blade:-72,face:'happy'},28]],
    under(T,k){if(k>110)return;night(T,span(k,8,12,110),.62)},
    fx(T,k){const p=T.p,mx=T.mx,G=G0(T),cyF=G-RB;
      // the sword sends a gold spark up into the sky, and something up there catches the light
      if(k>=5&&k<8){const[x0,y0]=tipOf(T);comet(T,k-5,x0,y0,mx,10,GOLD)}T.glint(p,k-8,mx,10,5,GOLD);
      // its shadow, growing as it comes
      if(k>=24&&k<46){const s=clamp((k-22)/24)**2;for(let a=-36*s;a<=36*s;a++)for(let j=-5*s;j<=5*s;j++)if(a*a/(1296*s*s)+j*j/(25*s*s)<=1&&(Math.round(a)+Math.round(j))%2)p(mx+a,T.ST_G+3+j,'#121a3f')}
      if(k>=11&&k<46){ // falling: far away it is a red speck; it grows faster and faster as it nears
        const u=clamp((k-11)/33),s=k<45?.45/(1+8*(1-u)**1.2):.72,sy=k<45?s:.92,a=.5*Math.sin(k*.33)*(1-s/.45)+.26*s/.45,cy=k<45?10+33*s:T.ST_G-20-RB*sy; // the last picture before it lands is stretched by speed
        if(k>=41)for(let i=0;i<9;i++){const x=mx-30+i*7.5+R(i,8)*3;line(p,x,0,x,cy-30*sy+R(i,9)*10,1,i%2?'#ffffff':'#c4d8f3')}
        darumaAt(T,mx+RB*a*s,cy,a,s,sy,k>=45?'shut':'open')}
      else if(k>=46&&k<80){ // sitting on the monster, rocking on its round bottom
        const a=lean(k),q=k-46,sy=q<4?[.84,.92,1.04,1.01][q]:k>=74?1-.14*io((k-74)/5):1,sx=q<4?[1.12,1.06,.98,1][q]:2-sy;
        darumaAt(T,mx+RB*a,G-RB*sy,a,sx,sy,q<5?'shut':k>=74?'shut':'open')}
      else if(k>=80&&k<85){const q=k-80,up=14*(q+1)**1.6,a=q*.22; // and off it springs, spinning, up out of sight
        for(let i=0;i<7;i++){const x=mx-22+i*7+R(i,12)*3;line(p,x,G-up+4,x,Math.min(G,G-up+20+R(i,13)*16),1,i%2?'#ffffff':'#c4d8f3')}
        darumaAt(T,mx,G-RB*1.14-up,a,.92,1.14,'smile')}
      // the blows: snow bursts, a ring on the snow, and luck in gold
      T.ring(p,k-46,mx,T.ST_G+3,18,110,SNOW,.26,13);T.ring(p,k-49,mx,T.ST_G+3,12,76,SNOW,.26,11);
      for(const s of[-1,1])for(let i=0;i<6;i++)T.puff(p,k-46-i*1.3,mx+s*(30+i*12),T.ST_G+1,11-i,SNOW,i+s*3+9);
      T.bits(p,k-46,mx,T.ST_G-4,60,SNOW,{sp:6.5,up:5,life:20,seed:9});T.bits(p,k-47,mx,T.ST_G-30,26,GOLD,{sp:4.5,up:4,life:16,seed:10});
      for(let i=0;i<4;i++)T.star(p,k-46,mx-33+i*22,T.ST_G-6,12,GOLD,i);
      for(const[h,s]of[[54,-1],[62,1]]){const x=mx+s*30;T.puff(p,k-h,x,T.ST_G+1,9,SNOW,h);T.puff(p,k-h-1,x+s*12,T.ST_G+1,6,SNOW,h+1);T.bits(p,k-h,x,T.ST_G-2,18,SNOW,{sp:3.5,up:3,life:12,seed:h});T.star(p,k-h,mx+s*8,T.ST_G-8,10,GOLD,h)}
      T.ring(p,k-80,mx,T.ST_G+3,14,90,SNOW,.26,11);for(const s of[-1,1])T.puff(p,k-80,mx+s*22,T.ST_G+1,10,SNOW,s+20);T.bits(p,k-80,mx,T.ST_G-2,30,SNOW,{sp:4.5,up:4,life:14,seed:21});
      T.glint(p,k-87,mx+14,4,5,GOLD); // far up, a twinkle: it is gone
      if(k>=84&&k<108&&!(k>101&&k%2))dizzy(T,k,mx-2,T.ST_G-44,3,13)}};

  // ======== 2. Lion dance: paper lanterns come down, a festival lion prances in on the drum beats, snaps, shakes, bites, and leaps away
  const LR=['#5a0e1c','#9a1a2c','#d02c36','#f0584a','#ff9a80'],BL=['#140e1c','#2a2236','#4a4058'],MOUTH='#3a0c1a',
    CL=['#0c3424','#155a36','#22864a','#45b462'],PANT=['#6e7898','#b8c2da','#eef2fa'],HX=-8,HY=5;
  // the head in its own pixels, facing right, (0,0) its middle. ja = how far the wooden jaw is open (radians), ea = the ears' swing
  function headPx(u,v,ja,ea){
    if(Math.hypot(u-16.5,v+3.5)<5){if(Math.hypot(u-18.5,v+2)<1.1||Math.hypot(u-15,v+2.2)<1)return BL[0];return u+v<11.5?DG[3]:u+v<15.5?DG[2]:DG[1]} // the gold nose
    for(const[ex,ey,r]of[[6,-8,4.8],[-3,-10,4]]){const d=Math.hypot(u-ex,v-ey),an=Math.atan2(v-ey,u-ex);
      if(d<r){if(Math.hypot(u-ex+1,v-ey+1.6)<1.1)return'#ffffff';if(Math.hypot(u-ex-1.1,v-ey-.2)<r*.52)return BL[0];return(u-ex)+(v-ey)<-1.5?DG[3]:(u-ex)+(v-ey)<2?DG[2]:DG[1]} // round gold eyes, looking ahead
      if(d<r+3.4&&an<-.35&&an>-2.95)return d<r+1.1?DG[2]:BL[an<-2.2?2:1]; // black lacquer brows with a gold edge
      if(d<r+1)return BL[0]}
    if(v>=5&&v<7&&u>=2&&u<=17.5)return(Math.floor(u)+1)%3?(v<6?DG[3]:DG[2]):(ja>.05?MOUTH:DG[0]); // the top teeth
    if(u>=-2&&u<=12&&v>=-6&&v<5||((u-12)/8)**2+((v+.5)/6)**2<=1&&v<5){if(u>9&&u<12.5&&[-3,0].some(c=>Math.abs(v-c-(u-10.7)**2*.35)<.5))return LR[0]; // wrinkles on the snout
      const l=-.45*u/18-.6*(v+4)/12;return l>.3?LR[4]:l>-.05?LR[3]:l>-.45?LR[2]:LR[1]} // the snout
    const c=Math.cos(-ja),s=Math.sin(-ja),du=u-HX,dv=v-HY,ju=HX+du*c-dv*s,jv=HY+du*s+dv*c; // the jaw, on its hinge
    if(Math.hypot(ju-6,jv-14.6)<2.5)return jv>15.2&&Math.abs(ju-6)<.6?BL[0]:ju-6+jv-14.6<-1?DG[3]:DG[2]; // a little bell on the chin
    if(jv>=5&&(ju>=-8&&ju<=11&&jv<=11.5||((ju-11)/6)**2+((jv-8.3)/3.3)**2<=1)){if(jv<6.7&&ju>=3&&ju<=15.5)return(Math.floor(ju)+1)%3?DG[3]:DG[1];return jv>9.6&&jv<10.8?DG[1]:jv>10.5?LR[1]:LR[2]}
    if(ja>.05&&u>-6&&u<18&&v>=5&&jv<5.5)return jv>3.7&&ju>1&&ju<11?'#e04a74':MOUTH;
    {const d=((u+2)/15)**2+((v+4)/14)**2;if(d<=1){const a=Math.atan2(v+4,u+2);if(d>.6&&d<.78&&a<-1.7&&a>-2.7)return'#ffc2b0';const l=-.4*(u+2)/15-.6*(v+4)/14;return l>.4?LR[4]:l>0?LR[3]:l>-.4?LR[2]:LR[1]}}
    {const c2=Math.cos(-ea),s2=Math.sin(-ea),du2=u+10,dv2=v+12,eu=du2*c2-dv2*s2,ev=du2*s2+dv2*c2; // a floppy black ear
      if(inside(EAR,eu,ev))return inside(EARIN,eu,ev)?LR[2]:ev<1?BL[2]:BL[1]}
    return null}
  const EAR=[[1,-2],[-9,-3],[-17,1],[-13,7],[-3,5]],EARIN=[[-3,-.5],[-10,-.5],[-14,2.5],[-11,4.5],[-4,3]];
  // the top of the cloth through some points (x,y), smoothly
  const curve=(P,x)=>{for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]];if(x<=a[0]&&x>=b[0]){const t=(a[0]-x)/(a[0]-b[0]||1),p0=P[Math.max(0,i-1)][1],p3=P[Math.min(P.length-1,i+2)][1],p1=a[1],p2=b[1];return .5*(2*p1+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t*t*t)}}return null};
  const LEGS=[[-4,0],[-12,1],[-35,2],[-43,3]];
  // the whole lion: hx,hy = the head's middle; pitch turns the head; fL and bL lift the front and back dancers; step(i) = how high foot i is
  function lionDraw(T,p,S,k){const{hx,hy,pitch,jaw,ear,fL,bL,step,tuck=0}=S,G=T.ST_G;
    const hem=x=>{const u=clamp((hx-x)/46);return G-15-fL+(fL-bL)*u+Math.sin(x*.45+k*.7)*1.1},E=[hx-52,G-30-bL],Pts=[[hx-2,hy-4],[hx-16,hy-10],[hx-30,G-51-bL],[hx-44,G-45-bL],E];
    // the legs first: white trousers, black tabi
    for(const[dx,i]of LEGS){const x=hx+dx,lift=step(i),top=hem(x)-2,reach=hem(x)+16,fy=Math.min(G+1,reach)-lift,kx=x+1+(reach-fy)*.6,ky=(top+fy)/2,m=new Map(),set=(X,Y,c)=>m.set((Math.round(Y)+8)*512+Math.round(X)+8,c);
      for(const[a,b,c,d]of[[x,top,kx,ky],[kx,ky,x+1+lift*.3,fy-2]]){const L=Math.ceil(Math.hypot(c-a,d-b))+1;for(let q=0;q<=L;q++)for(let w=-2;w<=1;w++)set(a+(c-a)*q/L+w,b+(d-b)*q/L,PANT[w<-1?2:w<1?1:0])}
      for(let a=-2;a<=3;a++)for(let b=-2;b<=0;b++)if(!(a===3&&b===-2))set(x+1+lift*.3+a,fy+b,b===-2?BL[2]:a===0?BL[0]:BL[1]);ink(p,m,'#120a1c')}
    // the green cloth with white swirls, and a red hem with gold dots
    const m=scan(E[0]-6,G-70-Math.max(0,bL),hx+4,G+4,(x,y)=>{let top=x>=E[0]?curve(Pts,x):E[1]+(E[0]-x)**2*.9;if(top==null)return null;let hb=hem(x);if(x<E[0]+7)hb=E[1]+(hb-E[1])*Math.sqrt(clamp((x-E[0]+4)/11));if(y<top||y>hb)return null;
      if(y>hb-3)return y>hb-.8?'#5e1220':(Math.round(x)%4===0&&Math.round(y)===Math.round(hb-2)?DG[2]:'#c42234');
      const px=x-hx,py=y-(hy+6),row=Math.floor(py/13),col=Math.floor((px+(row%2)*8)/16),lx=px+(row%2)*8-col*16-8,ly=py-row*13-6.5,r=Math.hypot(lx,ly*1.1),an=Math.atan2(ly,lx);
      const fold=Math.sin((x-hx)*.3+k*.2),l=.5-(y-top)/(hb-top)*.8+fold*.28,t=y-top<1?3:l>.45?3:l>.05?2:l>-.3?1:0;
      if(r<6.5&&Math.abs(r-(1.2+(an+Math.PI)/6.283*4.6))<.7)return t>1?'#f4fbe8':'#a8d0b0';return CL[t]});
    ink(p,m,'#081a12');
    // a tassel for a tail, swishing
    {const t=new Map(),set=(X,Y,c)=>t.set((Math.round(Y)+8)*512+Math.round(X)+8,c),x0=E[0]-2,y0=E[1]+4;for(let i=0;i<4;i++){const a=2.05+i*.13+Math.sin(k*.45-i*.4)*.16,L=7+(i%2)*2;for(let q=0;q<=L;q++)set(x0+Math.cos(a)*q,y0+Math.sin(a)*q,q<2?DG[2]:i%2?'#ffffff':'#e8443e')}ink(p,t,'#1a0a14')}
    // and the head on top
    ink(p,local(hx,hy,pitch,1,1,30,(u,v)=>headPx(u,v,jaw*.55,ear)),'#1a0a14');
    const c=Math.cos(pitch),s=Math.sin(pitch);return[hx+20*c-8*s,hy+20*s+8*c]} // the snout's tip, where it bites
  // the drum: it beats on the steps, and the steps make the dance. When and where the lion is
  const BEATS=[8,14,20,26,32],XS=[-30,-8,14,34,50,50],SNAPS=[48,54,60],LH=[48,54,60,68,81];
  const hopAt=k=>{for(let i=0;i<BEATS.length;i++){const b=BEATS[i];if(k<b)return[i,clamp((k-b+5)/5)]}return null};
  function motion(k){let hx=50,lift=0,pitch=0,jaw=0,tuck=0,ph=k/3;
    if(k<32){const[i,u]=hopAt(k);hx=XS[i]+(XS[i+1]-XS[i])*out(u);lift=6*Math.sin(Math.PI*u);pitch=-.2*Math.sin(Math.PI*u)+(u===0&&i>0?.08:0);ph=i+u}
    else if(k<38){const q=k-32;if(q<3){lift=[3,5,4][q];pitch=-.3;jaw=[.4,.8,.5][q]}else{const c=io((q-2)/4);lift=-4*c;pitch=.16*c;tuck=2*c}} // a flourish on the last beat, then it crouches
    else if(k<45){const u=(k-38)/7;hx=50+64*out(u*1.1);lift=30*Math.sin(Math.PI*u);pitch=-.32+.48*u;tuck=5;jaw=u>.6?(u-.6)*2:0}
    else if(k<62){hx=114;const q=k-45;lift=q<2?-3+q:0;pitch=.04;for(const h of SNAPS){const d=k-h;if(d>=-3&&d<0){jaw=[.5,.85,1.05][d+3];pitch=-.12}if(d>=0&&d<2){jaw=0;hx=114+[4,2][d];pitch=.14}}} // snap, snap, snap
    else if(k<72){const q=k-62;hx=115+(q%2?-2:2)*(q<9?1:0);pitch=[.2,-.18,.22,-.2,.24,-.18,.18,-.12,.06,0][q];jaw=.12;lift=1} // shakes it
    else if(k<81){const u=io((k-72)/5);hx=115-9*u+(k>=77?(k%2):0);lift=8*u;pitch=-.38*u;jaw=1.3*u} // rears back, mouth wide
    else if(k<88){const q=k-81;hx=[124,122,120,118,117,116,116][q];lift=[0,4,9,11,10,8,5][q];pitch=[.2,-.2,-.46,-.5,-.42,-.3,-.18][q];jaw=[0,0,.2,.5,.4,.2,0][q]} // CHOMP, and the toss
    else if(k<91){const q=k-88;hx=116;lift=-[2,4,3][q];pitch=.1;tuck=[1,2,2][q]} // gathers itself
    else{const q=k-91,u=clamp(q/12);hx=116+90*u+Math.max(0,q-12)*12;lift=42*Math.sin(Math.PI*u);pitch=-.3+.45*u;tuck=5*Math.sin(Math.PI*u)} // and leaps away over it
    return{hx,lift,pitch,jaw,tuck,ph}}
  function lionAt(k,T){const{hx,lift,pitch,jaw,tuck,ph}=motion(k),back=motion(Math.max(0,k-2)).lift,fL=Math.max(0,lift),hy=T.ST_G-38-lift; // the back dancer is two pictures behind the front one
    const step=i=>{if(tuck>2)return tuck*.6;const f=i<2?ph:ph-.35,q=((f+(i%2)*.5)%1+1)%1;return k<32?Math.max(0,Math.sin(q*6.283))*5:k>=45&&k<62?Math.max(0,Math.sin(k*.52+i*1.6))*2:0};
    return{hx,hy,pitch,jaw,ear:-pitch*1.6+Math.sin(k*.4)*.08+(lift>4?-.3:0),fL,bL:back,step,tuck}}
  // paper lanterns on a string across the sky, lit
  const LANT=['..kkkkk..','.krrrrrk.','rRRYYYRrr','rRYYwYYRr','rrrrrrrrr','rRYwwwYRr','rRYYwYYRr','rrrrrrrrr','.rRRYRRr.','..kkkkk..','....y....','...yYy...'],LK={k:'#1a1020',r:'#a8202e',R:'#d83a3a',y:'#d08e1e',Y:'#ffb35e',w:'#ffe8a0'};
  function lanterns(T,k){const drop=k<6?-26+out(k/6)*28+(k>=4?[0,0,0,0,2,1][k]:0):k>98?2-io((k-98)/12)*36:2;if(drop<-24)return;
    for(let x=-2;x<202;x++){const y=drop+3+Math.round(5*Math.sin(Math.PI*((x+2)%46)/46));if(x%2)T.p(x,y,'#3a2a3c')}
    for(let i=0;i<5;i++){const x=21+i*46+(i%2?0:0)-(i>2?2:0),sw=Math.round(Math.sin(k*.11+i*1.9)*1.2),y=drop+11+(i%2);T.p(x,y-2,'#3a2a3c');T.p(x,y-1,'#3a2a3c');T.draw(T.p,LANT,LK,x-4+sw,y)}}
  // festival paper: bits that tumble down, each showing a light and a dark side as it turns
  const PAPER=[['#c42234','#ff5a5a'],['#d08e1e','#ffcf48'],['#cfd6e8','#ffffff'],['#22864a','#5fd07a'],['#b8467c','#ffc6da']];
  const confetti=(T,k,x,y,n,seed)=>{if(k<0||k>27)return;for(let i=0;i<n;i++){const a=-Math.PI*(.15+.7*R(i,seed)),sp=2+R(i,seed+1)*3.5,t=k,drag=1-Math.pow(.84,t),X=x+Math.cos(a)*sp*drag*6+Math.sin(t*.35+i)*2,Y=y+Math.sin(a)*sp*drag*6+Math.max(0,t-5)*.55;if(t>17+R(i,seed+2)*10||t>21&&(t+i)%2)continue;const c=PAPER[i%5],f=Math.floor(t*.5+i)%3;T.p(X,Y,c[f?1:0]);if(f===1)T.p(X+1,Y,c[0]);if(f===2)T.p(X,Y+1,c[0])}};
  const lion={len:112,hits:()=>LH,shakes:[[45,5],[68,4],[81,12]],
    squash:k=>k>=62&&k<72?[1.08,.92,1.1,.9,1.1,.92,1.06,.95,1.02,1][k-62]:k>=81&&k<88?[.62,1.25,1.38,1.2,.9,.97,1][k-81]:1,
    hero:[[{head:[-1,0],face:'calm'},6],[{face:'happy'},2],...[0,1,2,3].flatMap(()=>[[{body:[0,1],head:[0,1],face:'happy',cape:1},2],[{face:'happy'},4]]),[{body:[0,1],head:[0,1],face:'happy',cape:1},2],
      [{body:[0,-1],hand:[24,15],blade:-72,face:'shout',farHand:[23,20],cape:-1},11],[{hand:[24,17],blade:-70,face:'happy',farHand:[22,22]},36],[{body:[-2,2],near:[-2,0],face:'hurt',cape:-4,hand:[17,27],blade:20},6],[{body:[0,0],face:'blink'},3],
      [{body:[0,-4],near:[0,-4],far:[0,-5],hand:[26,16],blade:-72,face:'happy',cape:-2},4],[{hand:[26,16],blade:-72,face:'happy'},18]],
    under(T,k){if(k>112)return;night(T,span(k,8,12,112),.6,'#140a26');lanterns(T,k);if(k<45)lionBody(T,k)},
    fx(T,k){FX(T,k)}};
  function lionBody(T,k){const S=lionAt(k,T);if(S.hx-60>T.ST_W)return;const tip=lionDraw(T,T.p,S,k);
      for(const b of BEATS){const q=k-b;if(q<0||q>9)continue;const x=lionAt(b,T).hx;T.puff(T.p,q,x-2,T.ST_G+1,5,SNOW,b);T.puff(T.p,q-2,x-40,T.ST_G+1,4,SNOW,b+1);T.ring(T.p,q,x-4,T.ST_G+2,3,18,SNOW,.3,7)}
      return tip}
  function FX(T,k){const p=T.p,mx=T.mx;let tip=null;if(k>=45)tip=lionBody(T,k);
      if(k>=45){T.puff(p,k-45,98,T.ST_G+1,9,SNOW,3);T.puff(p,k-45,70,T.ST_G+1,7,SNOW,4);T.ring(p,k-45,90,T.ST_G+2,8,40,SNOW,.3,9)}
      // each snap: the wooden jaw claps shut, chips of gold fly
      for(const h of[...SNAPS,81]){const q=k-h;if(q<0||q>12)continue;const big=h===81,[x,y]=q<2&&tip?tip:[mx-14,T.ST_G-26];
        T.star(p,q,x+2,y,big?22:11,GOLD,h);T.bits(p,q,x,y,big?30:12,GOLD,{sp:big?5:3,up:2.5,life:big?16:10,seed:h});
        if(q<3)for(const[a,l]of[[-1.1,6],[-.3,7],[.5,6]]){const d=(big?9:6)+q*3;line(p,x+Math.cos(a)*d,y+Math.sin(a)*d,x+Math.cos(a)*(d+l),y+Math.sin(a)*(d+l),1,q?'#ffe27a':'#ffffff')}}
      for(let i=0;i<3;i++){const q=k-63-i*3;if(q>=0)T.bits(p,q,mx-12,T.ST_G-24,8,SNOW,{sp:3,up:2,life:9,seed:30+i})} // shaken about
      if(k>=81){T.ring(p,k-81,mx,T.ST_G+3,12,96,GOLD,.28,12);T.bits(p,k-81,mx,T.ST_G-20,40,SNOW,{sp:5.5,up:4,life:18,seed:40});confetti(T,k-81,mx-10,T.ST_G-30,40,50);confetti(T,k-83,mx-24,T.ST_G-44,30,60)}
      for(const[x,t]of[[110,91],[196,103],[160,103]])T.puff(p,k-t,x,T.ST_G+1,9,SNOW,x)
      if(k>=89&&k<110&&!(k>103&&k%2))dizzy(T,k,mx-2,T.ST_G-44,3,13)}

  Object.assign(PASSIVES,{
    daruma:Object.assign(daruma,{big:1,grow:1.5,base:0.0012,step:0.0005,thumb:[70,114,26],fall:96,name:['Daruma drop','巨大だるま'],price:1.5e5,power:l=>55+7*l}),
    lion:Object.assign(lion,{big:1,grow:1.5,base:0.0006,step:0.00025,thumb:[47,94,28],fall:92,name:['Lion dance','獅子舞'],price:6e5,power:l=>80+10*l}),
  });
})();
