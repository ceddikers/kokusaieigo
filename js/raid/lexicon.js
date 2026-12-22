'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'),require('../raid-stage.js'));
// ---- The Grand Dictionary: every word the class has learned came out of this book, and it would like them back. It stands
// open like a cathedral. Its spine has split into a pointed doorway you can see the night through, and there, sewn in place
// with gold thread, hangs its lock with the light of all its meanings behind the keyhole (the weak point). Its face is
// whatever word it is open at, always one with OO in the middle: LOOK, FOOD, ZOOM, DOOR, NOOO, GOOD. Peeled-off paragraphs are its
// long arm, a quill is its short one, the bookmark is its tongue, and A to Z go round its head.
{
  const PAPER=['#4b2c55','#86607a','#c39c8c','#e9cf9f','#fbecc6','#fffbe6'],WARM=['#7a2f33','#bf5a2c','#ee9a3c','#ffc862','#ffe698','#fff9d2'];
  const HIDE=['#360d2e','#6a1839','#a02a46','#d65468'],GOLD=['#743a14','#c98620','#ffcf48','#fff4ae'],INK=['#1b1440','#2e2464','#53469a','#8d83cc'];
  const SILK=['#5c0f2c','#a81b3c','#e23f55','#ff8f8c'],SNOWY=['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],WOOD=['#3a2032','#6b3f34','#9a6440','#cf9a5e'],PLUME=['#6f83c0','#b3c6ec','#e8f1ff','#ffffff'];
  const G=150,GX=214,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  // a smooth curve through some points
  function smooth(P,step=2){const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/step));
    for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);return o}

  // ---- letters. AZ: small bold capitals for everything that flies
  const AZ={A:['..##..','.####.','##..##','##..##','######','##..##','##..##'],B:['#####.','##..##','##..##','#####.','##..##','##..##','#####.'],C:['.####.','##..##','##....','##....','##....','##..##','.####.'],
    D:['####..','##.##.','##..##','##..##','##..##','##.##.','####..'],E:['######','##....','##....','####..','##....','##....','######'],F:['######','##....','##....','####..','##....','##....','##....'],
    G:['.####.','##..##','##....','##.###','##..##','##..##','.#####'],H:['##..##','##..##','##..##','######','##..##','##..##','##..##'],I:['####','.##.','.##.','.##.','.##.','.##.','####'],
    J:['..####','....##','....##','....##','##..##','##..##','.####.'],K:['##..##','##.##.','####..','###...','####..','##.##.','##..##'],L:['##....','##....','##....','##....','##....','##....','######'],
    M:['##...##','###.###','#######','##.#.##','##...##','##...##','##...##'],N:['##..##','###.##','######','######','##.###','##..##','##..##'],O:['.####.','##..##','##..##','##..##','##..##','##..##','.####.'],
    P:['#####.','##..##','##..##','#####.','##....','##....','##....'],Q:['.####.','##..##','##..##','##..##','##.###','##..##','.###.#'],R:['#####.','##..##','##..##','#####.','####..','##.##.','##..##'],
    S:['.####.','##..##','##....','.####.','....##','##..##','.####.'],T:['######','..##..','..##..','..##..','..##..','..##..','..##..'],U:['##..##','##..##','##..##','##..##','##..##','##..##','.####.'],
    V:['##..##','##..##','##..##','##..##','##..##','.####.','..##..'],W:['##...##','##...##','##...##','##.#.##','#######','###.###','##...##'],X:['##..##','##..##','.####.','..##..','.####.','##..##','##..##'],
    Y:['##..##','##..##','##..##','.####.','..##..','..##..','..##..'],Z:['######','....##','...##.','..##..','.##...','##....','######']};
  const ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  // one flying letter, its middle at (x,y), z times the size; c is [edge, low half, high half]
  function letter(p,ch,x,y,z,c){const f=AZ[ch];if(!f)return;const X=Math.round(x-f[0].length*z/2),Y=Math.round(y-3.5*z);
    for(let j=0;j<7;j++)for(let i=0;i<f[j].length;i++)if(f[j][i]==='#')for(let b=-1;b<=z;b++)for(let a=-1;a<=z;a++)if((a<0||a>=z)!==(b<0||b>=z))p(X+i*z+a,Y+j*z+b,c[0]);
    for(let j=0;j<7;j++)for(let i=0;i<f[j].length;i++)if(f[j][i]==='#')for(let b=0;b<z;b++)for(let a=0;a<z;a++)p(X+i*z+a,Y+j*z+b,j<3?c[2]:c[1])}
  const LG=['#2a1440',GOLD[2],GOLD[3]],LD=['#3a2350','#a8782e','#d8a748'],LI=['#fff0c0','#2e2464','#53469a'],LP=['#5a2348','#ffd987','#fffbe6'];
  // BIG: the headword, a slab-serif letter in a box of 24 by 30. r: a bar, l: a slanted stroke, e: a bowl [cx,cy,rx,ry,thick,from x]
  const BIG={L:['r',2,0,15,4,'r',5,0,12,30,'r',2,26,23,30,'r',19,19,23,30],K:['r',1,0,13,4,'r',4,0,11,30,'r',1,26,13,30,'l',20,2,9,17,4,'l',11,13,20,28,7,'r',15,0,24,4,'r',14,26,24,30],
    B:['r',1,0,12,4,'r',4,0,11,30,'r',1,26,12,30,'e',11,8,10,8.5,4.5,10,'e',11,21.5,12,8.5,5,10],F:['r',2,0,23,4,'r',5,0,12,30,'r',2,26,15,30,'r',19,0,23,10,'r',11,12,17,16,'r',15,9,18,19],
    D:['r',1,0,12,4,'r',4,0,11,30,'r',1,26,12,30,'e',10,15,13,15,6,10],M:['r',0,0,7,4,'r',2,0,6,30,'r',0,26,8,30,'l',4,1,12,21,5,'l',20,1,12,21,4,'r',17,0,23,30,'r',15,26,25,30,'r',18,0,25,4],
    N:['r',0,0,8,4,'r',2,0,6,30,'r',0,26,9,30,'l',4,2,20,28,6,'r',18,0,22,30,'r',15,0,25,4],R:['r',1,0,12,4,'r',4,0,11,30,'r',1,26,13,30,'e',11,8.5,11,9,5,10,'l',12,15,21,28,7,'r',17,26,25,30],
    G:['c',12,15,12,15,6,'r',12,15,24,19,'r',17,15,23,28],Z:['r',2,0,23,4,'r',2,0,6,9,'l',20,3,5,27,7,'r',2,26,23,30,'r',19,21,23,30],O:['e',12,15,12,15,6,-9]};
  const seg=(x,y,a,b,c,d)=>{const u=c-a,v=d-b,t=cl(((x-a)*u+(y-b)*v)/(u*u+v*v));return Math.hypot(x-a-u*t,y-b-v*t)};
  function big(ch,x,y){const s=BIG[ch];if(!s)return 0;for(let i=0;i<s.length;){const k=s[i];
      if(k==='r'){if(x>=s[i+1]&&x<s[i+3]&&y>=s[i+2]&&y<s[i+4])return 1;i+=5}
      else if(k==='l'){if(seg(x,y,s[i+1],s[i+2],s[i+3],s[i+4])<s[i+5]/2&&y>=0&&y<30)return 1;i+=6}
      else if(k==='c'){const u=(x-s[i+1])/s[i+3],v=(y-s[i+2])/s[i+4],w=(x-s[i+1])/(s[i+3]-s[i+5]),h=(y-s[i+2])/(s[i+4]-3.5);if(u*u+v*v<=1&&w*w+h*h>1&&!(x>13&&y>9&&y<17))return 1;i+=6}
      else{const u=(x-s[i+1])/s[i+3],v=(y-s[i+2])/s[i+4],w=(x-s[i+1])/(s[i+3]-s[i+5]),h=(y-s[i+2])/(s[i+4]-4);if(x>=s[i+6]&&u*u+v*v<=1&&w*w+h*h>1)return 1;i+=7}}
    return 0}

  // ---- the doorway in the spine: half its width at row y. n=0 is the opening, 1 to 4 the layers of pages round it
  const door=(n,y,base,o)=>{const A=(13+n*3.4)*o,top=base-79-n*5.4,s=base-44-n*2;if(y<top)return 0;if(y>=s)return A;const h=s-top,R=(h*h+A*A)/(2*A),d=s-y;return Math.max(0,Math.sqrt(R*R-d*d)-R+A)};
  const strip=(n,m)=>fxRand(n*7+3,m)<.8;

  // half of the book. s: -1 left, 1 right; ph: how far it is turned towards us (0 flat open, 90 shut)
  function half(S,s,q){
    const ph=s<0?q.phl:q.phr,c=Math.max(0,cos(rad(ph))),sn=sin(rad(ph)),R=s<0?99:90,T=20,o=cl(c/.85,0,1.1),gx=GX+q.ox,base=G-6-q.up,e0=cl((ph-40)/45),H=(s<0?101-e0*2:98+e0)*(1-q.sq*.01),lift=s<0?34-e0*4:20+e0*10,wP=R*c,wS=T*Math.max(0,sn),W=Math.round(wP+wS+6),word=q.word,tear=s>0;
    const near=u=>u*sn+.07*sin(Math.PI*Math.min(1,u*1.2)),yt=u=>base-H-lift*near(u)-(s<0?u*4*(1-e0):0),yb=u=>base+12*near(u),out=[],lx=gx,ly=base-56,cap=[];
    for(let i=0;i<=W;i++){const u=Math.min(1,wP<1?1:i/wP),t=yt(u),b=yb(u),x=gx+s*i,rim=i>wP+wS,a=u*100;
      for(let y=Math.round(t-5);y<=b+3;y++){const hole=door(0,y,base,o);if(i<hole)continue;
        let col;const fromEdge=Math.min(y-(t-5),b+3-y,W-i);
        if(rim||y<t||y>b){ // the cover: leather, with a gold line along it
          col=fromEdge<1?HIDE[s<0?3:2]:Math.round(fromEdge)===2?GOLD[(i+y)%9?1:2]:HIDE[s<0?2:1];if(y>b)col=HIDE[fromEdge<1?0:1]}
        else if(i>wP){ // the edges of all the other pages, gilded
          const n=Math.floor(i-wP);col=n===0?PAPER[1]:[GOLD[2],PAPER[4],PAPER[2],GOLD[1],PAPER[3],GOLD[3],PAPER[2]][(n+(fxRand(Math.floor(y/9),n)>.8?1:0))%7];if(y<t+2)col=PAPER[5]}
        else{
          let k=0;for(let n=1;n<5;n++)if(i<door(n,y,base,o)){k=n;break}
          if(k){const e=door(k,y,base,o)-i;col=k===1?(e<1?WARM[4]:WARM[5]):k===2?(e<1?WARM[1]:WARM[3]):k===3?(e<1?PAPER[0]:WARM[2]):(e<1?PAPER[0]:PAPER[2]);if(q.glow<.35&&k<4)col=k===1?PAPER[3]:e<1?PAPER[0]:PAPER[k===2?2:1]}
          else col=page(s,a,(y-t)/(b-t)*116,x,y,i-door(4,y,base,o),q,lx,ly,word)}
        out.push([x,y,col])}
      if(q.snow>0&&i>4){const h=Math.round((1.5+sin(i*.21+s)*1.1+sin(i*.083)*1.4+(u>.7?1:0))*q.snow);for(let j=0;j<h+1;j++)cap.push([x,t-5-h+j,SNOWY[j<1?3:j<h?2:1]])}
    }
    S.part(out,0).part(cap,0);
    // the metal corners hold on like claws
    if(c>.12||wS>8){const uo=1,xo=gx+s*W,tp=yt(uo)-5,bt=yb(uo)+3,z=Math.min(17,W*.5);for(const[yy,d]of[[tp,1],[bt,-1]]){const o2=[];for(let i=0;i<=z;i++)for(let j=0;j<=z-i+(i%5<2?1:-1);j++){const e=z-i-j;o2.push([xo-s*i,yy+d*j,i<1||j<1?GOLD[3]:e<2?GOLD[0]:e<4?GOLD[2]:GOLD[(i+j)%6===0?2:1]])}S.part(o2,1);
      S.blob([[xo-s*5,yy+d*5,2.2,2.2,GOLD]],1)}}
    return{X:u=>gx+s*u*wP,yt,yb,wP,W,gx,base};
  }
  // the colour of a point on a page: a 0-100 from the spine, b 0-116 down the page
  function page(s,a,b,x,y,d,q,lx,ly,word){
    let l=s<0?.66:.86;if(d<13)l-=(13-d)/13*.5;if(a>30&&a<62)l+=.1;if(a>88)l-=.2;if(b>104)l-=.12;
    const g=1-Math.hypot(x-lx,(y-ly)*.85)/(30+34*q.glow),R=q.glow>.3&&(g>.42||g>.34&&(x+y)%2)?WARM:PAPER;if(R===WARM)l+=.12;
    const t=l>.84?5:l>.6?4:l>.4?3:l>.2?2:1;
    const n=s<0?[1,0]:[2,3];
    if(q.ink>0){
      // the headword, two letters a page: an O nearest the spine, its neighbour outside
      if(b>=13&&b<45){const L=word[n[1]],lx0=s<0?88-a:a-64;if(L&&q.lit[n[1]]&&lx0>-2&&lx0<27){const j=(b-14)*30/31;if(big(L,lx0,j))return big(L,lx0-1.6,j)?INK[1]:INK[2];if(big(L,lx0-1.6,j-1.6))return PAPER[t-1]}}
      if(b>=49&&b<50.2&&a>32&&a<90)return GOLD[1];
      if(b>=10.4&&b<11.4&&a>32&&a<90&&s*2)return GOLD[1];
      // columns of small print, with a paragraph missing on the left: that one has become an arm
      const row=Math.floor((b-54)/4.6),v=(b-54)-row*4.6;
      if(b>54&&b<110&&v<1.3&&(a>37&&a<62||a>66&&a<91)&&d>3){const col=a>64?1:0,pict=s>0&&!col&&row<6,gone=s<0&&col&&row<8;
        if(!pict&&!gone&&fxRand(row+col*20+(s>0?50:0),11)<q.ink){const z=Math.floor((s<0?100-a:a)/2.1);if(strip(z+row*17,row+q.leafy))return row%5===0&&(s<0?a>(col?84:55):a<(col?72:43))?SILK[1]:t>3?'#9a7c98':'#7d5c80'}}
      // the picture on the right-hand page: a small red apple, as in every dictionary
      if(s>0&&a>35&&a<62&&b>54&&b<82&&d>2){const X=(a-49)/9,Y=(b-69)/9;if(b<55.2||b>80.8||a<36.4||a>60.6||d<3)return GOLD[1];if(q.ink>.4){if(Math.abs(X-.1)<.12&&Y<-.7&&Y>-1.3)return WOOD[1];if((X-.55)**2*3+(Y+1.05)**2*9<.8)return'#3f9a5a';const r=(Math.abs(X)-.38)**2*2.3+Y*Y*1.25;if(r<1)return X<-.35&&Y<-.2?SILK[3]:X>.4||Y>.6?SILK[0]:SILK[2]}}
      if(s<0&&a>64.5&&a<93&&b>54&&b<92){const e=1.6*sin(b*1.7)+sin(b*.6);if(a<66+e*.6||a>91.5+e*.5||b>90+sin(a)*1.2)return PAPER[2];return PAPER[Math.max(1,t-1)]}
    }
    return R[t]}

  // the two O's of the headword are its eyes: [white, how far shut the lid is, tilt of the lid]
  function eye(S,x,y,w,q,s){
    const e=q.eyes,rx=13*w,ry=16,o=[],shut=e==='shut'||e==='soft',hurt=e==='hurt',lid=e==='angry'?-.3:e==='calm'?-.38:-2,dx=q.look[0],dy=q.look[1];if(rx<2.5)return;
    for(let j=-ry;j<=ry;j++)for(let i=-Math.ceil(rx);i<=rx;i++){const r=Math.hypot(i/rx,j/ry);if(r>1)continue;const ri=Math.hypot(i/(rx-4.4*w),j/(ry-4));
      if(ri>1){o.push([x+i,y+j,r>.93?INK[0]:i<-rx*.35&&j<2||j<-ry*.72?SILK[2]:i>rx*.55||j>ry*.6?SILK[0]:SILK[1]]);continue}
      let c='#fffdf4';if(shut||hurt)c=PAPER[4];else{const X=(i-dx*w)/w,Y=j-dy,R=e==='wide'?4.6:6,d=Math.hypot(X,Y*.92);if(d<R)c=d>R-1.3?'#0f5a78':d>(e==='wide'?2.2:3.3)?(Y>1?'#4fd0c8':'#1f98a8'):'#120c2c';if(X>-3.4&&X<-.9&&Y>-3.6&&Y<-1)c='#ffffff';
        const L=lid+(e==='angry'?-(i*s)/rx*.42:0);if(j/ry<L)c=j/ry>L-.17?INK[0]:PAPER[j/ry>L-.4?2:3]}
      if(ri>.86&&j<0&&!shut&&!hurt)c=c==='#fffdf4'?'#cbb8cc':c;
      o.push([x+i,y+j,c])}
    S.part(o,0);const ln=[];
    if(e==='shut')for(let i=-7;i<=7;i++){const yy=y+Math.round((1-(i/7)**2)*3.5);ln.push([x+i*w,yy,INK[0]],[x+i*w,yy+1,INK[0]])}
    if(e==='soft')for(let i=-7;i<=7;i++){const yy=y+2-Math.round((1-(i/7)**2)*4);ln.push([x+i*w,yy,INK[0]],[x+i*w,yy+1,INK[0]])}
    if(hurt)for(let i=0;i<=8;i++)for(const v of[-1,1])ln.push([x+(s<0?-3+i:3-i)*w,y+v*(8-i)*.7,INK[0]],[x+(s<0?-4+i:4-i)*w,y+v*(8-i)*.7,INK[0]],[x+(s<0?-4+i:4-i)*w,y+v*(8-i)*.7+1,INK[0]]);
    // the accents over the letters are its eyebrows
    const b=e==='angry'?[[-9,-22],[8,-17]]:e==='wide'?[[-6,-24],[6,-25]]:e==='hurt'?[[-7,-18],[7,-24]]:e==='calm'?[[-8,-22],[8,-19]]:null;
    S.part(ln,0);if(b)S.limb([x-s*b[0][0]*w*1,y+b[0][1]],[x-s*b[1][0]*w,y+b[1][1]],3.6,3.6,[INK[0],INK[0],INK[1],INK[2]],0);
  }

  // a paragraph peeled off the page: two strips of print twisting round each other along a curve, w apart
  function helix(S,pts,w0,w1,turn,phase=0,r=4.6){
    const L=smooth(pts,1),n=L.length,far=[],nearer=[];
    for(let i=0;i<n;i++){const a=L[Math.max(0,i-2)],b=L[Math.min(n-1,i+2)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,u=i/(n-1),w=w0+(w1-w0)*u,th=u*turn*TAU+phase;
      for(const k of[0,1]){const h=th+k*Math.PI,z=cos(h),e=sin(h)*w,X=L[i][0]+nx*e,Y=L[i][1]+ny*e,rr=r*(1-u*.2)*(.42+.58*Math.abs(z)),up=ny<0?-1:1;
        for(let m=-rr;m<=rr;m+=.5){const v=m/rr*up,edge=rr-Math.abs(m)<.8;let c;
          if(z>0){c=edge?PAPER[v<0?5:2]:PAPER[z<.35?3:v<-.1?5:4];const ln=rr>3.2?(Math.abs(Math.abs(m)-1.7)<.45?m>0?1:2:0):rr>2.2&&Math.abs(m)<.45?1:0;if(ln&&strip((i>>1)+ln*50,3+k))c='#7d5c80'}else c=PAPER[edge?1:v<0?2:1];
          (z>0?nearer:far).push([X+nx*m,Y+ny*m,c],[X+nx*m+dx/l*.5,Y+ny*m+dy/l*.5,c])}}}
    S.part(far,1).part(nearer,1);return L}
  function strand(S,pts,w0,w1,R,sep=1,twist=0,ph=0){const L=smooth(pts,.6),o=[],n=L.length;for(let i=0;i<n;i++){const a=L[Math.max(0,i-3)],b=L[Math.min(n-1,i+3)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,u=i/(n-1),t=twist?cos(u*twist*TAU+ph):1,w=(w0+(w1-w0)*u)/2*Math.max(.28,Math.abs(t));
      for(let m=-w;m<=w;m+=.4){const v=(nx*m*-.5+ny*m*-.85)/w;o.push([L[i][0]+nx*m,L[i][1]+ny*m,R[t<0?(v>.3?1:0):v>.45?3:v>-.35?2:1]])}}S.part(o,sep);return L}

  // the long arm: up out of the page, over the class, a hand of four strips with pen nibs for claws. q.arm=[elbow x,y, wrist x,y, hand angle, spread, curl]
  function longArm(S,h,q){
    const[ex,ey,wx,wy,ang,spread,curl]=q.arm,sx=h.X(.78),sy=(h.yt(.78)+h.yb(.78))/2+22,A=[wx,wy],P=[[sx+10,sy+14],[sx+2,sy-4],[sx-14,sy-34],[(sx+ex)/2-2,(sy+ey)/2-22],[ex,ey],[(ex+wx)/2-5,(ey+wy)/2-4],A],skin=[PAPER[1],PAPER[3],PAPER[4],PAPER[5]],dim=[PAPER[0],PAPER[1],PAPER[2],PAPER[3]];
    const fin=(d,len,k)=>{const a=rad(ang+d*spread),b=a-rad(curl*d*.5),r0=6,o=[wx+cos(a)*r0,wy+sin(a)*r0],m=[o[0]+cos(a)*len*.5,o[1]+sin(a)*len*.5],e=[m[0]+cos(b)*len*.5,m[1]+sin(b)*len*.5],g=b-rad(curl*d*.35),R=k?dim:skin,U=(p0,p1,w0,w1)=>{S.limb(p0,p1,w0,w1,R,1);const dx=p1[0]-p0[0],dy=p1[1]-p0[1],l=Math.hypot(dx,dy);if(!k)for(let i=1;i<l-1;i+=.8)for(const j of[-1.1,1.3])if(strip((i>>1)+(j>0?9:0),Math.round(d*10)+30))S.part([[p0[0]+dx*i/l-dy/l*j,p0[1]+dy*i/l+dx/l*j,'#7d5c80']],0)};
      // the nib: gold, with a slit and a little hole
      S.shard(e[0]-cos(g)*2,e[1]-sin(g)*2,17,9,g*180/Math.PI,GOLD,1);for(let i=4;i<13;i++)S.part([[e[0]+cos(g)*(i-1),e[1]+sin(g)*(i-1),i<6?INK[0]:GOLD[0]]],0);
      U(m,e,7,6);U(o,m,7.6,7)};
    fin(-1.5,30,1);helix(S,P,8.5,5.5,2.25,q.twist);
    fin(1.45,24,0);fin(.5,32,0);fin(-.5,33,0);
    S.blob([[wx,wy,9.5,8.5,skin],[wx+cos(rad(ang))*5,wy+sin(rad(ang))*5,8,7,skin,1]],1,(x,y,t)=>(y-Math.round(wy)+20)%3===0&&t>0&&strip((x>>1)+40,y-Math.round(wy)+20)?'#7d5c80':null);
    // the end of a red ribbon tied round the wrist
    const tx=wx+(ex-wx)*.3,ty=wy+(ey-wy)*.3;S.limb([tx-6,ty+5],[tx+6,ty-5],5,5,SILK,1);strand(S,[[tx+4,ty],[tx+11,ty+8],[tx+9+sin(q.twist)*3,ty+20]],4.4,3.6,SILK,1);
  }
  // the short arm holds a quill and is forever adding to the right-hand page. q.pen=[hand x, y, quill angle]
  function penArm(S,h,q){
    const[hx,hy,a]=q.pen,x0=h.X(.93),y0=h.yb(.93)-12;helix(S,[[x0-2,y0+8],[x0+4,y0-4],[(x0+hx)/2+5,(y0+hy)/2+4],[hx+2,hy]],4.6,3.4,1,q.twist+1,3);
    const r=rad(a),u=[cos(r),sin(r)],n=[-u[1],u[0]],tip=[hx-u[0]*15,hy-u[1]*15],o=[],N=78;
    // the feather: a curved spine, long soft barbs with splits in them, wider on the lower side
    for(let i=0;i<=N;i+=.5){const t=i/N,cv=-t*t*13,bx=tip[0]+u[0]*i+n[0]*cv,by=tip[1]+u[1]*i+n[1]*cv,w=t<.27?0:Math.pow(sin(Math.min(1,(t-.27)/.73)*2.9),.7);
      for(const[sd,W]of[[-1,8],[1,12]])for(let m=0;m<=w*W;m+=.5){const e=m/W,sp=Math.floor((i+m*.55)/9),cut=((i+m*.55)%9)<1.3&&m>W*(.35+fxRand(sp,sd+3)*.4);if(cut)continue;const X=bx+n[0]*m*sd+u[0]*m*.55,Y=by+n[1]*m*sd+u[1]*m*.55;
        o.push([X,Y,PLUME[sd<0?(e>.75*w?2:3):e>.72*w?0:(Math.floor((i+m*.55)/3)%2?2:1)]])}
      o.push([bx,by,t<.27?GOLD[2]:GOLD[1]],[bx+n[0],by+n[1],GOLD[t<.27?1:0]])}
    S.part(o,1);S.shard(tip[0]+u[0]*5,tip[1]+u[1]*5,11,6,a+180,GOLD,1);
    const skin=[PAPER[1],PAPER[3],PAPER[4],PAPER[5]];S.blob([[hx+1,hy,6.5,6,skin]],1);for(const d of[-1,0,1])S.limb([hx+3+d,hy-3+d*3.4],[hx-5+d,hy-2+d*3.2],3.4,3,skin,1);
  }
  // a leaf turning over: t 0 lies on the right-hand page, 1 on the left; its far edge lags behind
  function leaf(S,t,q,h){
    const gx=GX+q.ox,base=G-6-q.up,a0=q.phr+4,a1=180-q.phl-4,th=a0+(a1-a0)*t,bend=sin(t*Math.PI)*46,o=[],R=95;let X=gx,N=0;
    for(let i=0;i<=R*1.6;i++){const u=i/(R*1.6),a=rad(th-bend*(u-.25)*(1)),px=X;X+=cos(a)/1.6;N+=sin(a)/(R*1.6);const y0=base-97-28*N-2*sin(u*3),y1=base-2+11*N,back=X<px;
      for(let y=Math.round(y0);y<=y1;y++){const lit=door(1,y,base,1)>Math.abs(X-gx),e=u>.985||y<y0+1;const v=(y-y0)/(y1-y0)*116,row=Math.floor((v-54)/4.6),pr=u>.36&&u<.9&&v>54&&v<108&&(v-54)-row*4.6<1.3&&strip(Math.floor(i/3)+row*9,row);
        let c=lit&&q.glow>.3?(pr?WARM[1]:WARM[e?5:3]):e?PAPER[5]:pr?PAPER[2]:PAPER[u<.1?2:back?(u>.72?4:3):(u>.6?5:4)];o.push([X,y,c])}}
    S.part(o,1)}
  // the lock that hangs in the doorway on gold thread, light pouring out of its keyhole
  function lock(S,q,shut){
    const gx=GX+q.ox,base=G-6-q.up,o=cl(cos(rad((q.phl+q.phr)/2))/.85,0,1.1),y=base-56+q.key[1],x=gx+q.key[0],inn=(px,py)=>Math.abs(px-gx)<door(0,py,base,o),glow=[],g=q.glow;
    if(o<.3&&!shut)return;
    if(!shut){const rr=6+9*g;for(let j=-rr*1.5;j<=rr*1.5;j++)for(let i=-rr;i<=rr;i++){const d=Math.hypot(i,j*.72)/rr;if(d>1||!inn(x+i,y+j))continue;const X=Math.round(x+i),Y=Math.round(y+j);if(d>.8?(X+Y)%2===0&&X%2===0:d>.58?(X+Y)%2===0:1)glow.push([X,Y,d>.58?WARM[2]:d>.42?WARM[2]:WARM[3]])}
    q.halo=glow;
    for(let i=0;i<7;i++){const ty=base-74+i*9+(i>3?5:0),w=door(0,ty,base,o);for(const s of[-1,1]){const a=[gx+s*w,ty],b=[x+s*4,y+(i-3)*2.4],n=Math.max(2,Math.hypot(a[0]-b[0],a[1]-b[1]));const t=[];for(let k=0;k<=n;k++)t.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,k%5===0?GOLD[3]:GOLD[2]]);S.part(t,0);S.part([[a[0],a[1],GOLD[3]],[a[0]+s,a[1],GOLD[1]],[a[0],a[1]+1,GOLD[1]]],0)}}}
    // the plate: a pointed shield of brass
    const pl=[];for(let j=-12;j<=13;j++)for(let i=-9;i<=9;i++){const w=j<-7?9-(-7-j)*1.1:j<4?9:9-(j-4)*1.0;if(Math.abs(i)>w)continue;const e=w-Math.abs(i)<1.2||j===-12;pl.push([x+i,y+j,e?(i<0||j<0?GOLD[3]:GOLD[0]):i+j*.4<-5?GOLD[3]:i>4?GOLD[1]:GOLD[2]])}S.part(pl,1);
    for(const[a,b]of[[-6,-6],[6,-6],[0,10]])S.part([[x+a,y+b,GOLD[0]],[x+a,y+b-1,GOLD[3]]],0);
    const hot=g>.3?['#fff9d2','#ffffff','#ffb23e']:[INK[1],INK[0],INK[0]],k=[];for(let j=-6;j<=7;j++)for(let i=-5;i<=5;i++){const c=Math.hypot(i,j+2),st=j>=0&&Math.abs(i)<=1+j*.32,d=c<=4.2||st;if(d)k.push([x+i,y+j,c>3.2&&!st?hot[2]:c<2||st?hot[1]:hot[0]])}S.part(k,1);
  }
  const TONGUE=[[0,-13],[0,-5],[2,5],[13,14],[31,18],[50,13],[66,16],[78,9],[82,-3]];
  function tongue(S,q){const gx=GX+q.ox,o=cl(cos(rad((q.phl+q.phr)/2))/.85,0,1.1);if(q.tail<=0)return;const f=q.flick,P=TONGUE.map(([a,b],i)=>[gx+a*q.tail*(o<.4?.5:1)+(i>5?sin(f+1)*3:0),G+b*(i>1?1:1)-(i>5?(i-5)*(3+sin(f)*4):0)-(i<2?q.up:0)]);
    const L=strand(S,P,16,8,SILK,1,.62,0),e=L[L.length-1],d=L[L.length-6],a=Math.atan2(e[1]-d[1],e[0]-d[0])*180/Math.PI;S.shard(e[0],e[1]-2,8,5,a-22,SILK,0).shard(e[0],e[1]+2,8,5,a+22,[SILK[0],SILK[0],SILK[1],SILK[2]],0)}
  // loose pages ruffled up behind the covers like feathers, sky between them: [half, how far along, down, angle, length, width]
  const RUFF=[[-1,.98,0,-122,30,19],[-1,.78,0,-104,29,20],[-1,.55,0,-112,25,18],[-1,.33,0,-82,20,16],[1,.3,0,-70,20,15],[1,.58,0,-86,24,18],[1,.86,0,-60,28,19],[1,1,22,-28,24,17],[1,1,46,-4,20,16]];
  function ruff(F,h,q,i){const[s,u,dn,a0,l,w]=RUFF[i],e=u===1,x=h.X(Math.min(1,u))+(e?s*(h.W-h.wP-4):0),y=h.yt(u)-2+dn+(e?0:6),a=rad(a0+s*q.ruffle*9+sin(q.twist+i*1.7)*3.5),U=[cos(a),sin(a)],N=[-U[1],U[0]],o=[];
    for(let k=0;k<=l;k+=.5){const t=k/l,bd=t*t*7*(U[0]<0?-1:1);for(let m=-w/2;m<=w/2;m+=.5){const ed=w/2-Math.abs(m)<1||t>.96;if(t>.8&&i%3===1&&m*s>w*.5-(t-.8)*40)continue;
      const X=x+U[0]*k+N[0]*m-N[0]*bd,Y=y+U[1]*k+N[1]*m-N[1]*bd,v=m/w*(N[0]+N[1]>0?1:-1);o.push([X,Y,ed?PAPER[v<0?5:2]:Math.round(m+40)%4===0&&t>.1&&t<.88&&strip(Math.round(k/2),i)?'#9a7c98':PAPER[t<.25?2:v<.05?4:3]])}}F.part(o,1)}

  // the strap that should hold the book shut hangs loose, and its brass end taps the snow. q.clasp: how far it is lifted
  function strap(S,h,q){const x=h.gx+h.W-3,y=h.yt(1)+76,c=q.clasp,e=[x+11+c*3,G-1-c*11];strand(S,[[x,y],[x+7,y+3],[x+13+c*2,y+16-c*4],e],6,5.4,HIDE,1);S.limb([e[0]+1,e[1]-9],[e[0]-2,e[1]],7,8,GOLD,1);S.part([[e[0]-2,e[1]-4,INK[0]],[e[0]-1,e[1]-4,INK[0]],[e[0]-1,e[1]-5,INK[0]]],0)}
  // it stands in a drift, and the light of its door lies on the snow
  function ground(out,q,hl,hr){const put=(x,y,c)=>{x=Math.round(x);if(x>0&&x<RAID_W&&!out[y][x])out[y][x]=c},x0=hl.gx-hl.W-3,x1=hr.gx+hr.W+8,w=(x1-x0)/2*Math.max(.3,1-q.up/70);
    const c=cl(cos(rad((q.phl+q.phr)/2))/.85,0,1.1)*q.glow;if(c>.2&&q.size===1)for(let j=0;j<36;j++)for(let i=-60;i<=60;i++){const e=Math.abs(i)/((17+j*.8)*Math.min(1.3,c));if(e<1&&(e<.74&&j<22||(i+j)%2===0))put(hl.gx+i+j*.25,G+j,j<8?'#ffe3a0':j<22?'#fdeec8':'#f6ecd8')}
    if(q.size===1)for(let y=G-1;y<G+7;y++)for(let x=x0-4;x<=x1+4;x++){const e=((x-(x0+x1)/2)/w)**2+((y-G)/7)**2;if(e<1&&(e<.8||(Math.round(x)+y)%2))put(x,y,'#a9bfe6')}}
  function drift(out,q,hr){if(q.up>1||q.size!==1)return;const o=[],a=hr.gx+20,b=hr.gx+hr.W+12;for(let x=Math.round(a);x<b;x++){const e=Math.min(1,(x-a)/14,(b-x)/7),t=G+2-Math.round((5+sin(x*.11)*1.6+sin(x*.05+2)*2+(x>b-26?2:0))*e);for(let y=t;y<=G+2;y++)if(x>0&&x<RAID_W)out[y][x]=y<=t?SNOWY[3]:y<t+3?SNOWY[2]:'#e6f0fd'}}

  const REST={phl:20,phr:31,ox:0,up:0,sq:0,lean:0,word:'LOOK',lit:[1,1,1,1],ink:1,leafy:0,eyes:'calm',look:[-3,1],glow:1,key:[0,0],arm:[100,17,66,43,104,27,24],twist:0,pen:[262,121,-40],leaves:[],tail:1,flick:0,ruffle:0,snow:1,clasp:0,size:1,bits:1,small:0};
  // a small closed book, as it is before the fight and after it
  const SMALL=['.kkkkkkkkkkkkkk.','krrrrrrrrrrrrRRk','krggggggggggrRRk','krgrrrrrrrrgrRRk','krgrrygyrrrgrRRk','krgrrgkgrrrgrRRk','krgrrykyrrrgrRRk','krgrrrgrrrrgrRRk','krggggggggggrRRk','krrrrrrrrrrrrRRk','kwwwwwwwwwwwwwRk','kpwpwpwpwpwpwpRk','krrrrrrrrrrrrrrk','.kkkktTkkkkkkkk.','.....tT.........','.....tTT........'];
  const smallKeys={k:'#2a0c28',r:HIDE[2],R:HIDE[1],g:GOLD[1],y:GOLD[2],w:PAPER[5],p:PAPER[2],t:SILK[1],T:SILK[2]};

  // what of each picture hides the effects that pass behind it, one bit a pixel. draw() leaves it here; where a worker drew the picture this
  // page has none, so it is made when the effects first ask. mask(pose) gives it, mask(pose,bits) puts in one that was made elsewhere
  const VEIL=new WeakMap(),hides=(p,has)=>{const m=new Uint8Array(RAID_W*RAID_H>>3);for(let y=0;y<RAID_H;y++)for(let x=0;x<RAID_W;x++)if(has(x,y)){const k=y*RAID_W+x;m[k>>3]|=1<<(k&7)}VEIL.set(p,m)};
  function veil(p,bits){if(bits)VEIL.set(p,bits);else if(!VEIL.has(p)){draw(p);if(!VEIL.has(p))VEIL.set(p,new Uint8Array(RAID_W*RAID_H>>3))}return VEIL.get(p)}
  const hidden=(m,x,y)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=RAID_W||y>=RAID_H)return false;const k=y*RAID_W+x;return(m[k>>3]>>(k&7)&1)===1};
  function draw(p){
    const q={...REST,...p};let S=raidSheet();
    if(q.small){if(q.small===1){for(let i=-13;i<=13;i++)S.part([[GX+6+i,G+2,SNOWY[1]],[GX+6+i*.8,G+3,SNOWY[1]]],0);S.map(SMALL,smallKeys,GX-2+q.ox,G-14-q.up)}return S.done()}
    const hr=half(S,1,q),hl=half(S,-1,q);
    if(q.phr<62&&q.phl<62){const F=raidSheet();for(let i=0;i<RUFF.length;i++)ruff(F,RUFF[i][0]<0?hl:hr,q,i);const o=[];F.g.forEach((r,y)=>r.forEach((k,x)=>{if(k&&!S.g[y][x])o.push([x,y,k])}));S.part(o,0)}
    if(q.phl<74&&q.phr<74)lock(S,q);
    for(const t of q.leaves)leaf(S,t,q);
    // its eyes, on the page after everything that lies flat on it
    if(q.ink>0&&q.phl<72)for(const s of[-1,1]){const h=s<0?hl:hr,n=s<0?1:2,u=.44,x=Math.round(h.X(u)),t=h.yt(u),b=h.yb(u),y=Math.round(t+(b-t)*29.5/116);if(q.lit[n]&&!q.leaves.some(v=>s>0?v<.5&&v>.02:v>=.5&&v<.98))eye(S,x,y,cl(h.wP/92,0,1),q,s)}
    if(q.pen&&q.phr<70)penArm(S,hr,q);
    if(q.phr<62)strap(S,hr,q);
    if(q.phl>80){const x0=hl.gx-hl.W-1,x1=hr.gx+hr.W+1,t=hl.yt(1);for(const y of[t+34,t+96]){const o=[];for(let x=x0;x<=x1;x++)for(let j=0;j<9;j++)o.push([x,y+j,j<1?HIDE[3]:j===2||j===6?(x%4<2?GOLD[2]:GOLD[1]):j>7?HIDE[0]:HIDE[j<4?2:1]]);S.part(o,1);S.blob([[GX+q.ox,y+4,8,7,GOLD]],1);S.blob([[GX+q.ox,y+4,3.4,3,HIDE]],1)}lock(S,q,1)}
    tongue(S,q);
    if(q.arm&&q.phl<74)longArm(S,hl,q);
    // the whole of it leans: each row slides sideways, so nothing blurs
    if(q.lean)for(let y=0;y<RAID_H;y++){const d=Math.round((G-y)*q.lean/100);if(d){const r=S.g[y],n=Array(RAID_W).fill(null);for(let x=0;x<RAID_W;x++)if(r[x]&&x+d>0&&x+d<RAID_W-1)n[x+d]=r[x];S.g[y]=n}}
    if(q.size!==1)S=raidSheet().lay(S,0,GX,G,0,q.size);
    const out=S.done();const T0=raidSheet();tongue(T0,q);drift(out,q,hr);T0.done().forEach((r,y)=>r.forEach((c,x)=>{if(c&&y>G-3)out[y][x]=c}));ground(out,q,hl,hr);for(const[x,y,c]of q.halo||[]){const X=x+(q.lean?Math.round((G-y)*q.lean/100):0);if(X>0&&X<RAID_W&&y>0&&!S.g[y][X])out[y][X]=c}hides(p,(x,y)=>out[y][x]);return out}

  // ---- the arena: a library as big as a valley, its roof long gone, snow on every shelf
  const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
  function land({g,p,rand,W,H,G}){
    const sky=['#0b1033','#10184a','#16225e','#1f3074','#2b4389','#3c5a9e'],haze='#33508f';
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=y/118*5,i=Math.floor(b);g[y][x]=sky[Math.min(5,i+((b-i)>.76&&(x+y)%2?1:0))]}
    for(let i=0;i<90;i++)p(rand(i)*W,rand(i,1)*96,i%5?'#5f7dc4':i%3?'#a9c4f4':'#ffffff');
    const VX=94,VY=112;
    // the far end of the hall: a tall window with no glass left, the moon behind it
    for(let y=34;y<128;y++)for(let x=70;x<124;x++){const X=Math.abs(x-VX),top=y<70?Math.sqrt(Math.max(0,34*34-(70-y)**2)):34,in1=y<72?Math.sqrt(Math.max(0,30*30-(72-y)**2))-16:14,wall=X<=30&&y>40-(30-X)*.2+(rand(x>>2,31)*8)*(X>20?1.6:.3);
      if(in1>=X&&y>48){const m=Math.hypot(x-VX-3,y-74),bar=X<1||(y>72&&(y-72)%18<1)||Math.abs(X-7.5)<.6&&y>66;p(x,y,bar?'#24376f':m<9?(m<8?'#fff6d8':'#ffe6b0'):m<13&&(x+y)%2?'#8fb0ea':m<20&&(x+y)%2&&x%2?'#7d9fe0':y<84?'#5c80c8':'#7497d8')}
      else if(wall)p(x,y,(y%7===0||(x+(Math.floor(y/7)%2)*5)%10===0)?'#22356d':x<VX?'#304a8a':'#2a417d')}
    // the shelves: two cliffs of books running away to the far end. k: how near
    const COL=['#5a2f55','#2f4f74','#74434f','#2c5a5c','#4a3a78','#6a5a4a','#344a8c','#5c2a44'];
    const cliff=(x0,x1,vx,side,topAt)=>{for(let x=x0;x<x1;x++){const k=Math.abs(vx-x)/88;if(k<.1)continue;const z=1/k,f=Math.min(.72,Math.max(0,(z-1)*.16)),top=topAt(x),bay=z*2.2,inBay=bay-Math.floor(bay);
      for(let y=Math.max(0,Math.round(top));y<VY+36*k;y++){const h=(VY-y)/k,sh=Math.floor((h+200)/21),v=(h+200)-sh*21,bk=Math.floor(z*24+rand(sh,5)*9),tall=10+rand(bk,sh+40)*7,lean=rand(bk,sh+70);let c;
        if(inBay<.07)c=inBay<.02?'#4a4468':'#3a3358';
        else if(v<2.2)c=v<1&&k>.5?'#241f44':v>1.4||k<.5?'#c8d8f2':'#5a5078';
        else if(v<tall&&lean<.9){const e=z*24+rand(sh,5)*9-bk;c=e<.16?mix(COL[Math.floor(rand(bk,sh)*8)],'#0b1033',.55):e<.42?mix(COL[Math.floor(rand(bk,sh)*8)],'#ffffff',.14):COL[Math.floor(rand(bk,sh)*8)];if(Math.abs(v-tall+3)<.7||Math.abs(v-5)<.5)c=mix(c,'#d8a748',.5)}
        else c='#141538';
        p(x,y,mix(mix(c,'#131a48',.34),haze,Math.round(f*6)/6))}
      const c0=Math.round(2+rand(x>>1,8)*2);for(let j=0;j<c0;j++)p(x,top-j,j<c0-1?'#a9c0ea':'#e4eefc')}};
    cliff(0,72,94,-1,x=>x<30?-4+Math.floor(x/9)*3:10+(x-30)*1.1+Math.floor(rand(x>>3,3)*9));
    cliff(262,320,196,1,x=>(320-x)*1.25-14+Math.floor(rand(x>>3,4)*9));
    // broken ribs of the old roof
    for(let i=0;i<46;i++){const a=i/46,x=30+a*58,y=8-Math.sin(a*2.3)*16+a*a*8;if(i<34)for(let j=0;j<4;j++)p(x,y+j,j<1?'#dbe6fa':j<2?'#46558f':'#2a3568')}
    // brass lamps on the shelves, each with its pool of light
    for(const[x,y,r]of[[15,62,15],[44,84,10],[63,96,6],[308,60,13]]){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j)/r;if(d<1&&(d<.4||d<.7&&(x+i+y+j)%2===0||(x+i)%2===0&&(y+j)%2===0)&&y+j<VY+30){const q=g[y+j]&&g[y+j][x+i];if(q)p(x+i,y+j,mix(q,'#ff9c3a',d<.4?.5:.36))}}
      const z=r>12?2:1;for(let j=-z;j<=z;j++)for(let i=-z;i<=z;i++)p(x+i,y+j,Math.abs(i)+Math.abs(j)<=z?'#fff3c0':'#ffc04a');for(let i=-z;i<=z;i++)p(x+i,y-z-1,'#8a5a2a')}
    // a ladder on the left-hand cliff
    for(let i=0;i<96;i++){const y=146-i,x=24+i*.09;p(x,y,'#8a6248');p(x+7-i*.02,y,'#6a4640');if(i%7===3)for(let j=1;j<7;j++)p(x+j,y,'#a87a54')}
    // the floor: snow blown down the hall, then the bright snow the class stands on
    for(let y=VY+8;y<H;y++)for(let x=0;x<W;x++){const s=(y-VY)/36,l=VX-88*s-2,r=VX+102*s;if(y<G-2&&(x<l||x>r))continue;const e=G-2+Math.round(Math.sin(x/23)*1.3+Math.sin(x/9)*.5);
      if(y<e)g[y][x]=y>e-5?'#9db8e6':(x+y)%2&&y>e-9?'#9db8e6':y>VY+18?'#7f9cd6':'#6785c4';else g[y][x]=y===e?'#ffffff':y<e+13?'#e6f0fd':(x+y)%2&&y<e+16?'#e6f0fd':y<e+36?'#d5e4f8':(x+y)%2&&y<e+39?'#d5e4f8':'#c3d6f1'}
    for(let i=0;i<70;i++)p(rand(i,3)*W,G+4+rand(i,4)*44,i%3?'#ffffff':'#b4caec');
    // books half buried near the edge
    for(const[x,y,c,a]of[[300,186,'#a02a46',1],[284,192,'#2c6a6c',0],[312,172,'#4a3a88',0]]){for(let i=0;i<13;i++)for(let j=0;j<4;j++)p(x-6+i,y-3+j+(a?Math.round(i*.25):0),j===0?mix(c,'#ffffff',.3):j===2?'#efe2c4':c);for(let i=-1;i<14;i++)p(x-6+i,y+1+(a?Math.round(i*.25):0),'#eef5ff')}
  }

  // ---- the moves. A key: [pose or (k,u)=>pose, ticks, ticks to get there, 'in' or 'back', ticks each picture is held]
  function film(keys,hold=3){const out=[];let last=REST;
    const mix=(a,b,u)=>{const o={};for(const k in b){const x=a[k],y=b[k];o[k]=typeof y==='number'&&typeof x==='number'?x+(y-x)*u:Array.isArray(y)&&Array.isArray(x)&&x.length===y.length&&typeof y[0]==='number'?y.map((v,i)=>x[i]+(v-x[i])*u):y}return o};
    for(const[pose,ticks,ease=0,how='out',st=hold]of keys){const from=last;for(let t=0;t<ticks;t+=st){const d=Math.min(st,ticks-t),k=t+d,to={...REST,...(typeof pose==='function'?pose(k,k/ticks):pose)},v=Math.min(1,k/(ease||1)),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*Math.pow(v-1,3)+1.7*Math.pow(v-1,2):1-Math.pow(1-v,3);
        last=u>=1?to:mix(from,to,u);const p=out[out.length-1];if(p&&JSON.stringify(p[0])===JSON.stringify(last))p[1]+=d;else out.push([last,d])}}
    return out}
  const LOOP=160,ARM=REST.arm,add=(a,b)=>a.map((v,i)=>v+(b[i]||0));
  // how it breathes and fidgets while it waits, k ticks into the loop
  const calm=(k,o={})=>{const w=k/LOOP*TAU,tap=[14,20,132,138].some(t=>k>t-4&&k<=t)?1:0;return{sq:sin(w*2)*1.1,lean:sin(w)*.9,twist:w,flick:w*3,ruffle:sin(w*2)*.5,glow:.95+sin(w*4)*.12,clasp:tap,key:[0,Math.round(sin(w*2)*1)],
    arm:add(ARM,[sin(w)*3,sin(w*2)*1.5,sin(w)*5,sin(w*2+.6)*3,sin(w)*6,sin(w*3)*4,sin(w*3+1)*6]),pen:add(REST.pen,k>24&&k<56?[(k%8<4?-3:1),(k%8<4?1:-1)+(k-24)*.12,k%8<4?3:-3]:[0,sin(w*2)*1.5,sin(w)*2]),...o}};
  const TUCK=[150,60,168,74,100,8,10],HIT={phl:33,phr:46,lean:8,up:5,word:'NOOO',eyes:'hurt',arm:[112,16,88,30,150,36,-16],pen:[272,112,-64],ruffle:2.4,snow:.4,key:[4,-3],clasp:1,flick:2};
  const SHUT={phl:88,phr:88,arm:TUCK,ruffle:0,glow:.6,leaves:[],tail:1};
  const riff=(k,n,sp)=>Array.from({length:n},(_,i)=>((k*sp+i/n)%1)*.96+.02);
  const moves={
    // a small old book lies on the snow; the alphabet comes flying to it off every shelf, and at each mouthful it jumps up bigger, till it bursts open
    arrive:film([[k=>({small:1,ox:k>6?(k%6<3?1:-1):0}),12],[{small:1,up:9},2],[{...SHUT,size:.34,up:12},2],[{...SHUT,size:.36},4],[{...SHUT,size:.62,up:14},2],[{...SHUT,size:.6,sq:4},4],[{...SHUT,size:1,up:12,sq:-5},2],[{...SHUT,sq:9},2],[{...SHUT},3],
      [k=>({...SHUT,ox:k%4<2?2:-1,glow:1}),8,0,'out',2],[{phl:50,phr:56,word:'BOOK',eyes:'wide',up:3,arm:TUCK,glow:1.4},2],[{phl:3,phr:8,word:'BOOK',eyes:'wide',sq:-5,ruffle:3,arm:[126,36,132,60,120,10,10],glow:1.7,snow:.5},5],[{word:'BOOK',eyes:'wide',look:[-4,2],arm:[104,12,60,34,110,40,-10],ruffle:-1},6,4],[{word:'LOOK',arm:add(ARM,[0,2,3,5])},5],[{},4]]),
    // it reads itself, adds a note, turns over to FOOD, licks its lips, remembers that it is being watched, and turns back
    idle:film([[k=>calm(k,{look:k<30?[-3,1]:k<44?[2,4]:[3,3]}),52,0,'out',8],[(k,u)=>calm(52+k,{word:u<.5?'LOOD':'FOOD',leaves:u<1?[u]:[],look:[3-u*5,2],eyes:u<1?'calm':'wide'}),15,0,'out',3],
      [k=>calm(67+k,{word:'FOOD',eyes:k>27&&k<33?'shut':'wide',look:k<14?[-1,-3]:k<27?[1,-3]:[-4,1],flick:k*1.1,tail:1+(k<27?sin(k*.5)*.05:0)}),38,0,'out',7],[(k,u)=>calm(105+k,{word:u<.5?'FOOK':'LOOK',leaves:u<1?[1-u]:[],look:[-4,1]}),15,0,'out',3],
      [k=>calm(120+k,{look:k>12&&k<34?[-5,3]:[-3,1],eyes:k>20&&k<27?'shut':'calm'}),40,0,'out',7]]),
    // ZOOM: it leafs through itself faster and faster, throws its arm out, and every letter it has comes off the page at once
    storm:film([[{lean:6,sq:4,eyes:'angry',arm:[122,12,104,42,150,30,30],leaves:[.3]},4,3],[k=>({lean:7+(k%4<2?1:0),sq:4,phl:10,phr:16,eyes:'angry',arm:[124,9,112+(k%4<2?2:0),40,162,36,34],leaves:riff(k,4,.085),glow:1.1+k*.03,ruffle:k%4<2?2:-2,twist:k*.12,look:[-4,2]}),16,0,'out',2],
      [{lean:-9,phl:2,phr:6,sq:-6,word:'ZOOM',eyes:'wide',arm:[84,24,36,52,128,44,-20],glow:1.9,ruffle:3,snow:.3,flick:2,look:[-4,2],pen:[272,104,-66],ink:.9},4,1],[(k,u)=>({lean:-9+(k%4<2?1:0),phl:2,phr:6,sq:-6,word:'ZOOM',eyes:'wide',arm:[84,24,36+(k%4<2?1:-1),52,128,44,-20],glow:1.9,ruffle:k%4<2?3:1.6,snow:.2,flick:k*.4,twist:k*.2,look:[-4,2],pen:[272,104,-66],ink:.9-u*.75}),20,0,'out',5],
      [{lean:2,sq:3,word:'ZOOM',eyes:'shut',ink:.35,arm:add(ARM,[4,2,8,8]),glow:.6,snow:.4},7,4],[{ink:.8,snow:.8,arm:add(ARM,[0,1,2,3])},5,4,'out',5],[{},4]]),
    // DOOR: it opens as wide as it can, rears up... and slams itself
    slam:film([[{word:'DOOR',eyes:'wide',phl:6,phr:10,sq:5,arm:[96,20,58,30,96,40,-20],look:[-4,2]},6,4],[k=>({word:'DOOR',eyes:'angry',phl:-6,phr:-2,lean:8+(k%6<3?1:0),up:4+k,sq:-5,arm:[100,16,64,16,130,42,-30],ruffle:k%6<3?3:2,snow:.8,look:[-4,3],tail:.9}),14,6,'out',5],
      [{word:'DOOR',eyes:'angry',phl:34,phr:40,lean:4,up:22,sq:-4,arm:[120,20,130,50,120,10,20],snow:.4},2],[{phl:66,phr:70,lean:0,up:24,sq:-4,arm:TUCK,snow:.2,word:'DOOR',eyes:'angry'},3],[{...SHUT,up:15,sq:-6,snow:0},2],
      [{...SHUT,sq:12,snow:0,ox:-3},3],[{...SHUT,up:5,sq:-2,snow:0,ox:-2},2],[{...SHUT,sq:4,snow:0,ox:-2},3],[{...SHUT,snow:0,ox:-1},7],
      [{phl:60,phr:64,word:'DOOR',eyes:'shut',arm:TUCK,snow:0},4],[{phl:26,phr:38,word:'DOOR',eyes:'wide',look:[4,-3],arm:[118,30,116,58,110,14,16],snow:.3},5,4],[{word:'LOOK',eyes:'wide',phl:16,phr:27,arm:add(ARM,[3,2,6,5]),snow:.6},4,3],[{},4]]),
    hurt:film([[HIT,4],[{...HIT,phl:14,phr:22,lean:4,up:0,sq:4,arm:[108,12,76,26,120,42,-20],ruffle:-2},4],[{word:'NOOO',eyes:'wide',lean:1,arm:add(ARM,[4,0,6,-6]),snow:.7},3],[{},2]]),
    // GOOD, it says, and it means it. Its letters let go and fall like snow until the pages are white; then it closes, softly, and is a small book again
    escape:film([[HIT,5],[{word:'GOOD',eyes:'wide',arm:[104,24,84,52,96,14,20],lean:2},5,4,'out',5],[(k,u)=>({word:'GOOD',eyes:u>.8?'shut':'soft',ink:1-u*.95,arm:[106,26+u*20,90+u*10,56+u*30,92,10,10],pen:[264,124+u*8,-30],glow:1-u*.45,lean:2-u*2,look:[-3,1],lit:[u<.7?1:0,1,1,u<.82?1:0],twist:k*.05,sq:sin(k*.2),tail:1-u*.3}),32,0,'out',6],
      [{word:'GOOD',lit:[0,1,1,0],eyes:'shut',ink:.04,arm:null,pen:null,glow:.5,tail:.5},5],[(k,u)=>({word:'GOOD',lit:[0,0,0,0],ink:.02,arm:null,pen:null,glow:.45,phl:20+u*68,phr:31+u*57,tail:.5-u*.4,snow:1-u}),12,0,'out',4],[{...SHUT,snow:0,tail:0,ink:0},4],
      [(k,u)=>({...SHUT,snow:0,tail:0,ink:0,size:1-u*.82}),6,0,'out',2],[{small:1},3],[{small:1,up:5},2],[{small:1},3],[{small:1,ox:1},4],[{small:2},4]])
  };

  // ---- what flies about. The alphabet goes round its head in a flat ring; the far side passes behind it
  const mask=(mv,k)=>{const L=moves[mv];for(const[p,t]of L){if(k<t)return veil(p);k-=t}return null};
  const slot=(i,turn,o={})=>{const a=Math.PI-(i/26)*TAU+turn*TAU,r=o.r||1;return[GX-2+(o.x||0)+cos(a)*95*r,20+(o.y||0)+sin(a)*9*r,sin(a)>-.12]};
  function crown(p,m,turn,o,at){for(const f of[false,true])for(let i=0;i<26;i++){let[x,y,front]=slot(i,turn,o);if(at){const q=at(i,x,y);if(!q)continue;[x,y]=q;if(q[2]!=null)front=q[2]}if(front!==f)continue;
    letter(front||!m?p:(X,Y,c)=>{if(!hidden(m,X,Y))p(X,Y,c)},ABC[i],x,y,1,front?LG:LD)}}
  const eo=u=>1-(1-u)**3,io=u=>u*u*(3-2*u);
  // a sheet of paper blown about: its middle, its turn and how much of its face shows
  function sheet(p,x,y,a,f,w=9,h=12){const c=cos(a),s=sin(a),fx=Math.max(.15,Math.abs(f));for(let j=-h/2;j<=h/2;j+=.7)for(let i=-w/2;i<=w/2;i+=.7){const X=i*fx,e=Math.abs(i)>w/2-1||Math.abs(j)>h/2-1;p(x+X*c-j*s,y+X*s+j*c,e?(f>0?PAPER[2]:PAPER[1]):f>0?(Math.round(j+40)%3===0&&Math.abs(i)<w/2-1.6?'#9a7c98':PAPER[5]):PAPER[3])}}
  // the small book with its covers for wings
  function flutter(p,x,y,f){for(const s of[-1,1])for(let i=0;i<=12;i++){const Y=y-i*f,X=x+s*i*(1-Math.abs(f)*.25);for(let j=-6;j<=5;j++)p(X,Y+j+i*.2,j<-4||j>3||i>10?(j<0?HIDE[3]:HIDE[2]):i>2&&i<10&&(j===-2||j===0||j===2)&&i%4?'#9a7c98':s<0?PAPER[4]:PAPER[5]);p(X,Y+6+i*.2,HIDE[0]);p(X,Y-7+i*.2,HIDE[0]);if(i===12)for(let j=-6;j<=5;j++)p(X+s,Y+j+i*.2,HIDE[0])}for(let j=-4;j<=5;j++)p(x,y+j,GOLD[2]);for(let j=0;j<6;j++)p(x+(j>2?1:0),y+6+j,SILK[j<3?2:1])}
  const RIVERS=[[[214,86],[186,58],[150,88],[112,122],[66,112],[16,124],[-60,112]],[[214,86],[204,118],[166,152],[112,138],[58,154],[4,142],[-60,152]],[[214,86],[232,140],[190,182],[132,166],[72,184],[12,170],[-60,182]]].map(P=>smooth(P,1));
  const glad=(k,s)=>fxRand(k,s);

  function fx(p,mv,k,T){const{star,ring,glint,crack}=T,low=d=>(x,y,c)=>p(x,y+d,c),puff=(_,k,x,y,...a)=>T.puff(low(y-94),k,x,94,...a),bits=(_,k,x,y,...a)=>T.bits(low(G-88),k,x,y-G+88,...a),m=mask(mv,k),gold=[GOLD[0],GOLD[2],GOLD[3],'#ffffff'],page4=[PAPER[1],PAPER[3],PAPER[4],PAPER[5]];
    const motes=n=>{for(let i=0;i<n;i++){const u=((k+i*160/n)%160)/160,x=GX-30+glad(i,3)*60+sin(u*9+i)*6,y=112-u*86;if(glad(i,7)>u*.8)p(x,y,u<.4?WARM[4]:WARM[3])}};
    if(mv==='idle'){crown(p,m,k/LOOP);motes(9);
      // a letter now and then drifts off the page towards its hand
      for(let i=0;i<5;i++){const v=((k+i*32)%160)/90;if(v>1)continue;letter(p,'AEIOU'[i],126-v*46+sin(v*8+i)*6,98-v*40+sin(v*5+i)*5,1,v>.8?LD:LP)}
      if((k>14&&k<19)||(k>132&&k<137))for(let j=0;j<3;j++)p(312+j*2,G-3-j-(k%5),'#ffffff');
      if(k>70&&k<96)for(let i=0;i<3;i++)glint(p,(k-70-i*8),[184,248,216][i],[44,46,34][i],2,gold)}
    if(mv==='arrive'){
      if(k<12&&k>4)for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.5;for(let d=10;d<14+k;d+=2)p(GX+cos(a)*d,G-8+sin(a)*d,d%4?WARM[3]:WARM[4])}
      // the letters come off the shelves and dive into the book; after it opens they come out again as its crown
      if(k<34)for(let i=0;i<26;i++){const s=i*.95,u=(k-s)/9;if(u<0||u>1)continue;const sd=i%3===0?1:-1,x0=sd<0?4+glad(i,1)*66:300+glad(i,1)*18,y0=20+glad(i,2)*96,e=u*u*(1.6-u*.6),x=x0+(GX-x0)*e,y=y0+(118-y0)*e-sin(u*Math.PI)*34;letter(p,ABC[i],x,y,1,LG);for(let d=1;d<5;d++)p(x-(GX-x0)*.025*d,y-sin(u*3+.4)*2,GOLD[d<3?3:2])}
      for(const[t,r,n]of[[14,26,14],[20,44,20],[28,84,44]]){ring(p,k-t,GX,G+3,r*.35,r,FX_C.snow,.26,8);bits(p,k-t,GX,G-3,n,FX_C.snow,{sp:r/16,up:1.9,seed:t,life:12});for(const s of[-1,1])puff(p,k-t,GX+s*r*.5,G+2,r*.16+3,FX_C.snow,t+s)}
      if(k>31&&k<41)for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.36,l=16+(k-31)*7;for(let d=14;d<l;d+=1.5)if((Math.floor(d)+i)%3)p(GX+cos(a)*d*1.1,82+sin(a)*d*.9,d>l*.6?WARM[3]:WARM[4])}
      star(p,k-42,GX,84,46,gold,0);ring(p,k-42,GX,84,20,120,gold,.8,8);for(let i=0;i<16;i++){const v=k-42;if(v<0||v>26)continue;const a=glad(i,4)*TAU,sp=3+glad(i,5)*5;sheet(p,GX+cos(a)*sp*v*.9*Math.pow(.96,v),80+sin(a)*sp*v*.5*Math.pow(.96,v)+v*v*.09,a+v*.2,sin(v*.4+i))}
      if(k>42)crown(p,m,0,{},(i,x,y)=>{const u=cl((k-43-i*.2)/8);if(k<43+i*.2)return null;const e=eo(u);return[GX+(x-GX)*e,84+(y-84)*e,u<.7?true:null]})}
    if(mv==='storm'){
      if(k<21)crown(p,m,k<4?0:((k-4)/17)**2*1.4,{r:1-.12*cl(k/16)});
      if(k>=4&&k<20)for(let i=0;i<12;i++){const u=((k*1.4+i*3)%16)/16,a=i*2.4+k*.1,r=70*(1-u)+6;p(GX+cos(a)*r,84+sin(a)*r*.7,WARM[u>.5?5:3]);p(GX+cos(a)*(r+2),84+sin(a)*(r+2)*.7,WARM[3])}
      star(p,k-20,GX,84,60,gold,.2);ring(p,k-20,GX,84,14,150,gold,.75,9);
      // three rivers of letters, in order from A, right through the class
      if(k>=20)for(const[r,z,gap,off]of[[0,1,9,2],[1,2,14.5,0],[2,2,14.5,1.4]]){const P=RIVERS[r];for(let i=25;i>=0;i--){const d=(k-20.4-off)*19-i*gap;if(d<0||d>=P.length-1)continue;const[x,y]=P[Math.floor(d)],w=sin(k*.7+i*.6)*2.4;for(let q=1;q<6;q++)p(x+4*z+q*3,y+w+(q%2),q<3?GOLD[2]:'#fff4ae');letter(p,ABC[i],x,y+w,z,z>1?(i%5===4?['#2a1440',SILK[2],SILK[3]]:['#2a1440',i%2?GOLD[2]:'#ffd987',i%2?GOLD[3]:'#ffffff']):LG)}}
      for(const[t,x,y]of[[30,150,136],[31,96,160],[33,44,140],[35,120,178],[37,24,168]]){star(p,k-t,x,y,17,gold);bits(p,k-t,x,y,16,gold,{sp:3.6,up:1.4,seed:x,life:11});ring(p,k-t,x,y+16,6,30,FX_C.snow,.3,8)}
      for(let i=0;i<9;i++)puff(p,k-28-i*1.6,196-i*22,G+10+(i%3)*14,9,FX_C.snow,i+2);
      if(k>42)crown(p,m,0,{},(i,x,y)=>{const u=cl((k-43-i*.16)/12);if(k<43+i*.16)return null;const e=io(u),x0=-20-i*3,y0=60+glad(i,6)*60;return[x0+(x-x0)*e,y0+(y-y0)*e-sin(u*Math.PI)*24,u<.95?true:null]})}
    if(mv==='slam'){
      if(k<28)crown(p,m,cl(k/28)**2,{y:-cl(k/20)*8,r:1+cl(k/20)*.06-(k>20?(k-20)*.09:0)});else if(k>=46)crown(p,m,0,{},(i,x,y)=>{const e=eo(cl((k-46-i*.12)/9));return k<46+i*.12?null:[GX+(x-GX)*e,30+(y-30)*e-(1-e)*20,e<.9?true:null]});
      if(k>8&&k<27)for(let i=0;i<14;i++){const u=((k+i*4)%12)/12,x=134+i*13;p(x,30+u*u*110,'#ffffff');p(x+1,31+u*u*110,'#c4d8f3')}
      if(k>18&&k<28)for(let i=0;i<10;i++){const s=i%2?1:-1,y=30+i*12,l=10+glad(i,k)*22,x=GX+s*(120-(k-18)*9);for(let d=0;d<l;d++)p(x+s*d,y,d<l*.5?'#ffffff':'#a9c4f4')}
      const b=k-28;star(p,b,GX-4,96,64,gold,0);star(p,b-1,GX-4,G-6,40,FX_C.snow,0);crack(p,b,GX,190,['#5d82bd','#8fa9d6','#c4d8f3','#ffffff']);
      ring(p,b,GX,G+6,24,250,FX_C.snow,.24,13);ring(p,b-2,GX,G+6,24,250,page4,.24,13);ring(p,b-5,GX,G+6,24,230,FX_C.snow,.24,13);bits(p,b,GX,G-10,70,FX_C.snow,{sp:7,up:4,seed:5,life:20});
      // the wall of dust it squeezes out rolls over the class
      for(let i=0;i<13;i++)for(const s of[-1,1]){const x=GX+s*(26+i*17);if(x>-14&&x<330)puff(p,b-i*.75,x,G+8+(i*7)%30,13+(i%3)*3,s<0&&i%2?page4:FX_C.snow,i+3)}
      // and its loose pages go with it
      for(let i=0;i<34;i++){const v=b-glad(i,1)*4;if(v<0||v>30)continue;const s=i%5===0?1:-1,x=GX+s*(20+v*(7+glad(i,2)*8)),y=70+glad(i,3)*70+sin(v*.35+i)*9+v*(glad(i,4)*2.2-.2);if(y<196)sheet(p,x,y,v*.3*s+i,sin(v*.45+i),9+i%3,12)}
      // the word itself, as loud as it sounds
      if(b>=0&&b<22)for(let i=0;i<4;i++){const v=b<2?0:b<14?(b%2?1:-1)*Math.max(0,3-b*.3):0,dy=b>14?(b-14)**2*1.1*(1+i*.2):0,z=b<1?5:4;letter(p,'SLAM'[i],34+i*30+v,66-Math.abs(i-1.5)*-3+dy+(i%2?-v:v),z,['#2a1440',SILK[2],GOLD[3]])}
      for(const[t,x,y]of[[2,160,150],[4,112,170],[6,62,146],[8,24,174]])star(p,b-t,x,y,14,FX_C.snow)}
    if(mv==='hurt'){const u=k<4?k/4:Math.max(0,1-(k-4)/8);crown(p,m,0,{r:1+u*.13,x:u*8,y:-u*3},(i,x,y)=>[x+(glad(i,2)-.5)*14*u,y+(glad(i,3)-.6)*16*u]);star(p,k,GX,86,34,gold);bits(p,k,GX,86,26,gold,{sp:4.6,up:2,seed:3,life:13});for(let i=0;i<7;i++){const v=k;sheet(p,GX+(glad(i,4)-.4)*12*v,80-v*(3+glad(i,5)*4)+v*v*.55,i+v*.3,sin(v*.5+i))}}
    if(mv==='escape'){
      if(k<8){star(p,k,GX,86,34,gold);bits(p,k,GX,86,26,gold,{sp:4.6,up:2,seed:3,life:13})}
      // its crown comes down a letter at a time
      if(k<62)crown(p,m,0,{},(i,x,y)=>{const t=10+((i*11)%26)*1.25,v=k-t;if(v<=0)return[x,y];const Y=y+v*1.2+v*v*.06;return Y>G+4+(i%4)*3?[x+sin(t+3)*4,G+4+(i%4)*3,true]:[x+sin(v*.3+i)*4,Y,true]});
      // and so does all the print, like snow
      for(let i=0;i<64;i++){const t=9+glad(i,1)*34,v=k-t;if(v<0||k>72)continue;const x=(i%2?132+glad(i,2)*62:234+glad(i,2)*56),y0=66+glad(i,3)*66,Y=y0+v*(1.1+glad(i,4)*.8),end=G+2+glad(i,5)*14;if(Y>=end&&v>40)continue;letter(p,ABC[(i*7)%26],x+sin(v*.22+i)*5*Math.min(1,v/6),Math.min(Y,end),1,Y>=end?LD:i%3?LP:LG)}
      if(k>40&&k<56)for(let i=0;i<14;i++){const v=k-40-glad(i,6)*3;if(v<0)continue;const Y=70+glad(i,8)*40+v*3.4;if(Y<G+6)sheet(p,96+i*5+sin(v*.4+i)*6,Y,v*.2+i,sin(v*.3+i),6,9)}
      puff(p,k-60,GX-20,G+2,10,FX_C.snow,3);puff(p,k-60,GX+20,G+2,10,FX_C.snow,4);
      if(k>63&&k<72)for(let i=0;i<18;i++){const a=i*.35+k*.3,r=(72-k)*7*(.5+glad(i,9)*.6);p(GX+cos(a)*r,G-10+sin(a)*r*.55-8,i%2?GOLD[3]:GOLD[2])}
      // the little book tries its covers, finds that they work, and flies over to the class
      if(k>=83){const u=cl((k-83)/20),P=[[214,138],[206,96],[166,54],[112,44],[74,72],[96,112]],L=FLIGHT||(FLIGHT=smooth(P,1)),[x,y]=L[Math.min(L.length-1,Math.floor(u*(L.length-1)))];if(k<104){flutter(p,x,y+sin(k*1.4)*1.5,sin(k*1.4)*.8);for(let i=1;i<9;i++){const b=L[Math.max(0,Math.floor(u*(L.length-1))-i*7)];if(glad(i,k)>.3)p(b[0]+(glad(i,k+1)-.5)*6,b[1]+(glad(i,k+2)-.5)*8+i*.6,GOLD[i<4?3:2])}}}
      star(p,k-103,96,112,20,gold,0);for(let i=0;i<6;i++)glint(p,k-103-i%3,60+i*15,104+(i%2)*12,3,gold)}
  }
  let FLIGHT=null;

  RAIDS.lexicon={draw,mask:veil,weak:[GX,87],gone:108,hits:{storm:30,slam:28},moves,land,fx};
}
