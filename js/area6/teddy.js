'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The patchwork teddy: the biggest bear in the workshop, mended so often that nobody remembers which cloth was the first.
// Nobody has hugged him for years. He does not want to win; he wants a hug, and he is much too heavy for it.
{
  const C={plush:['#5f3226','#9a5f38','#cb9156','#f3cf92'],cream:['#a07a6e','#d8b896','#f3e2c4','#fff8e6'],gold:['#7a4518','#c4842a','#efbd4a','#ffe28c'],red:['#5c1730','#a82c42','#dc525a','#f8958a'],
    white:['#a88aa0','#dcc6cc','#f6ecea','#ffffff'],denim:['#1e2a54','#33508c','#4f78bc','#8ab2e8'],green:['#153c34','#246048','#3c8c5c','#7cc07c'],pink:['#7a2c58','#b85480','#e88cac','#ffc8d4'],
    cotton:['#8f9ac6','#c8d1ec','#f1f4fd','#ffffff'],nose:['#1c1224','#33203c','#553656','#9a7aa0'],steel:['#4e5a80','#93a0c4','#d4dcf0','#ffffff'],ink:'#24121e',thread:'#fff0c8',seam:'#4a2024',mouth:'#5c1430',tongue:'#f0788c'};
  // ---- cloths: each takes a place in its own weave and a tone
  const mod=(a,n)=>((a%n)+n)%n;
  const CLOTH={
    plush:(u,v,t)=>{const n=mod(Math.round(u)*7+Math.round(v)*11,23);return C.plush[n===3&&t>0?t-1:n===9&&t<3?t+1:t]},
    cream:(u,v,t)=>C.cream[t],
    dots:(u,v,t)=>{const r=Math.floor(v/6),a=mod(u+(mod(r,2)?4:0),8),b=mod(v,6);return a>=2&&a<5&&b>=1&&b<4&&!((a<3||a>=4)&&(b<2||b>=3)&&(a+b)%2===7)?C.white[t]:C.gold[t]},
    check:(u,v,t)=>{const a=mod(u,6)<3,b=mod(v,6)<3;return a&&b?C.red[Math.max(0,t-(t>1?1:0))]:a||b?C.red[Math.min(3,t+1)]:C.white[t]},
    denim:(u,v,t)=>C.denim[mod(u+v,5)<1&&t>0&&t<3?t-1:t],
    tartan:(u,v,t)=>{const a=mod(u,9),b=mod(v,9);return a<1||b<1?C.gold[t]:a>4&&a<8&&b>4&&b<8?C.green[Math.max(0,t-1)]:C.green[t]},
    flower:(u,v,t)=>{const r=Math.floor(v/7),a=mod(u+(mod(r,2)?4:0),9)-4,b=mod(v,7)-3,d=Math.abs(a)+Math.abs(b);return d<.6?C.gold[2]:d<2.2&&Math.max(Math.abs(a),Math.abs(b))<1.6?C.white[t]:C.pink[t]},
    stripe:(u,v,t)=>mod(u,6)<3?C.denim[t]:C.white[t]};
  const lit=(nx,ny)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-nx*nx-ny*ny));return l>.8?3:l>.3?2:l>-.12?1:0};
  // a stuffed tube through some points, col(tone, how far along, -1..1 across, px)
  function tube(T,pts,w0,w1,col,sep){
    const w=Math.max(w0,w1)/2+1,L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const all=L[L.length-1]||1,o=[];
    const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
    for(let y=Math.floor(Math.min(...ys)-w);y<=Math.max(...ys)+w;y++)for(let x=Math.floor(Math.min(...xs)-w);x<=Math.max(...xs)+w;x++){
      let best=null,bd=9;for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l2)),ex=x-a[0]-dx*t,ey=y-a[1]-dy*t,s=L[i]+Math.sqrt(l2)*t,r=(w0+(w1-w0)*s/all)/2,d=Math.hypot(ex,ey)/r;if(d<bd){bd=d;best=[ex/r,ey/r,s,(ex*dy-ey*dx)/Math.sqrt(l2)]}}
      if(bd<=1)o.push([x,y,col(lit(best[0],best[1]),best[2],best[3],x,y)])}
    return T.part(o,sep)}
  // put another sheet's picture down, its point (ox,oy) on (x,y), turned a degrees and stretched
  function put(S,H,ox,oy,x,y,a=0,sx=1,sy=1,R=34,sep=1){const r=rad(a),c=Math.cos(r),s=Math.sin(r),o=[];x=Math.round(x);y=Math.round(y);
    for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const X=Math.round(ox+(i*c+j*s)/sx),Y=Math.round(oy+(-i*s+j*c)/sy),q=H.g[Y]&&H.g[Y][X];if(q)o.push([x+i,y+j,q])}return S.part(o,sep)}
  // a handful of cotton: a dozen little curls, the lower ones in the shade of the upper ones
  function lumps(x,y,r,seed,put1){const l=[[0,0,r*.74]],n=r>9?10:7;for(let i=0;i<n;i++){const a=i/n*TAU_+seed;l.push([Math.cos(a)*r*.7,Math.sin(a)*r*.6,r*(.3+.13*fxRand(i,seed*3|0))])}for(let i=0;i<4;i++){const a=i*1.7+seed*2;l.push([Math.cos(a)*r*.3-r*.1,Math.sin(a)*r*.26-r*.12,r*.34])}
    const own=new Map();for(const[a,b,q]of l)for(let j=-Math.ceil(q);j<=q;j++)for(let m=-Math.ceil(q);m<=q;m++){const d=(m*m+j*j)/(q*q);if(d>1)continue;const v=(m*.6+j*.95)/q+(b+a*.4)/r*.8;own.set(Math.round(x+a+m)*999+Math.round(y+b+j),[x+a+m,y+b+j,C.cotton[v<-.1?3:v<.62?2:v<1.15?1:0]])}
    for(const q of own.values())put1(...q)}
  function cotton(T,x,y,r,seed=1,sep=1){if(r<1)return T;const o=[];lumps(x,y,r,seed,(a,b,c)=>o.push([a,b,c]));T.part(o,sep);
    for(let i=0;i<3;i++){const a=seed*2+i*2.2;T.part([[x+Math.cos(a)*(r+1),y+Math.sin(a)*(r*.85+1),C.cotton[2]]])}return T}

  // ---- the face, on its own sheet with the middle of the head at (100,56)
  const LID={sad:1,shut:1,happy:1};
  function face(eyes,mouth,puff){
    const H=bossSheet(),x=100,y=56,K=C.ink;
    // ears: his own, and one somebody made out of a tablecloth, held on with a safety pin
    H.blob([[x-17,y-15,8.5,8.5,C.plush]],1,(a,b,t)=>CLOTH.plush(a-x,b-y,t)).blob([[x-18,y-14,4.6,4.8,C.pink]],0);
    H.blob([[x+17,y-16,9,8.5,C.red]],1,(a,b,t)=>CLOTH.check(a-x,b-y,t)).blob([[x+17,y-14.6,4.4,4.4,C.cream]],0);
    // the head: a denim patch on the right, big stitches round it
    H.blob([[x,y,23+puff*.5,18.5,C.plush],[x-8,y+6,16+puff,12,C.plush,1]],1,(a,b,t)=>{
      const u=a-x,v=b-y,s=Math.max(-(u+1-v*.12),v-6-u*.1);
      if(Math.abs(s)<.6)return C.seam;if(s<0)return s>-2.6&&mod(u*1+v,4)<1.4?C.thread:CLOTH.denim(u,v,t);if(s<2.2&&mod(u+v,4)<1.4)return C.thread;
      return CLOTH.plush(u,v,t)});
    // a seam down the forehead
    for(let i=0;i<8;i++)H.part([[x-10+i*.25,y-17+i*1.2,C.plush[0]]]);for(const i of[1,4,7])H.part([[x-11+i*.25,y-17+i*1.2,C.plush[0]],[x-9+i*.25,y-17+i*1.2,C.plush[0]]]);
    // muzzle, nose, mouth
    H.blob([[x-13,y+7,11.5+puff,8.4+puff*.4,C.cream,5]],1);
    H.blob([[x-15,y+2.6,4.6,3.2,C.nose]],1).part([[x-17,y+1,'#ffffff'],[x-16,y+1,'#c8b0cc']]);
    const mx=x-22,my=y+6,k={k:K,m:C.mouth,t:C.tongue,s:C.cream[0]};
    if(mouth==='shout')H.map(['...k.....','.kkkkkkk.','kmmmmmmmk','kmmmmmmmk','.kmtttmk.','..kttttk.','...kkkk..'],k,mx+2,my-1);
    else if(mouth==='o')H.map(['...k...','..kkk..','.kmmmk.','.kmmmk.','..kkk..'],k,mx+3,my);
    else if(mouth==='smile')H.map(['.....k.....','k....k....k','.k..k.k..k.','..kk...kk..'],k,mx+1,my);
    else if(mouth==='blow')H.map(['.kk','kmk','.kk'],k,mx-1,my+1);
    else if(mouth==='wave')H.map(['.....k.....','.kk..k..kk.','k..kk.kk..k'],k,mx+1,my+1);
    else H.map(['.....k.....','.....k.....','..kkk.kkk..','.k.......k.'],k,mx+1,my);
    // cheeks, a darn on one of them
    H.part([[x-3,y+8,C.pink[2]],[x-2,y+8,C.pink[2]],[x-1,y+8,C.pink[2]],[x-3,y+9,C.pink[2]],[x-2,y+9,C.pink[2]]]);
    H.map(['s.s.s','.s.s.','s.s.s'],{s:C.plush[0]},x+1,y+11);
    // the good eye: a black button, sewn on with a cross. Lids are little half moons of cloth
    const ex=x-18,ey=y-9;
    if(eyes==='shut')H.map(['k.......k','.kk...kk.','...kkk...'],k,ex,ey+4);
    else if(eyes==='happy')H.map(['..kkkkk..','.kk...kk.','kk.....kk'],k,ex,ey+3);
    else if(eyes==='hurt')H.map(['kk....','..kk..','....kk','..kk..','kk....'],k,ex+1,ey+2);
    else{H.map(['..kkkkk..','.kbbbbbk.','kbwwbbbbk','kbwwtbtbk','kbbbbtbbk','kbbbtbtbk','kabbbbbak','.kaaaaak.','..kkkkk..'],{k:K,b:'#3a2a44',a:'#7a5f8c',w:'#ffffff',t:'#ffd884'},ex,ey);
      if(eyes==='sad')H.map(['lllllllll','lllllllL.','kllllL...','.kkk.....'].map(r=>r),{l:C.plush[1],L:C.plush[0],k:K},ex,ey-1);
      if(eyes==='wide')H.map(['..ccccc..','.c.....c.','c.......c'],{c:C.cream[3]},ex,ey-1)}
    // brows of dark wool
    const br=eyes==='sad'?[[-1,2],[7,-2]]:eyes==='wide'?[[0,-4],[7,-5]]:eyes==='glare'?[[-1,-4],[7,-1]]:eyes==='happy'?[[0,-2],[7,-3]]:[[-1,0],[7,-2]];
    H.limb([ex+br[0][0],ey+br[0][1]-1],[ex+br[1][0],ey+br[1][1]-1],2.2,2.2,[K,K,K,C.nose[2]]);
    // where the other eye used to be: two loose stitches
    H.map(['t...t','.t.t.','..t..','.t.t.','t...t'],{t:C.thread},x+5,y-7,1);
    // the safety pin through the ear
    H.map(['.ww..','wssw.','wssw.','.ssw.','.s.s.','.s.s.','..ss.'],{s:C.steel[2],w:C.steel[3]},x+17,y-16,1);
    return H}
  // the eye that hangs on its thread, from (x,y) at angle a (0 = straight down)
  function loose(T,x,y,a,len=11){const q=rad(90-a),X=x+Math.cos(q)*len,Y=y+Math.sin(q)*len,o=[];for(let i=0;i<=len;i++){const u=i/len;o.push([x+(X-x)*u,y+(Y-y)*u+Math.sin(u*3.14)*(Math.abs(a)>50?2:0),C.thread])}T.part(o,1);
    return T.map(['..kkk..','.kbbbk.','kbwtbtk','kbbtbbk','kbtbtak','.kbaak.','..kkk..'],{k:'#12204a',b:'#2f6fc0',a:'#7ab8f0',w:'#ffffff',t:'#fff0c8'},Math.round(X)-3,Math.round(Y)-2,1)}

  // ---- the whole bear
  function draw(p){
    const{x=0,hop=0,rot=0,sq=0,fat=1,head=[0,0],nod=0,hl=[-35,-24],hr=[36,-22],fl=[-34,-11],fr=[33,-11],eyes='sad',mouth='frown',eye=0,cot=1,hold=0,both=0,puff=0,thread=0,sole=1,cover=-1,cx=0,heap=0,paw=0,ball=0,off=0}=p,S=bossSheet();
    if(off)return S.done();
    if(cover>=0){drawCover(S,cover,cx,heap,paw,ball);return clipGround(S).done()}
    const X=Math.round(BX-3+x),G=Math.round(BG_-hop),r=rad(rot),co=Math.cos(r),si=Math.sin(r),q=Math.abs(si),P=(a,b)=>[X+a*co-(b+20)*si,G-20+a*si+(b+20)*co],F=.45+.55*fat;
    // legs. A foot shows its sole, with a darned pad
    const leg=(hip,f,cloth,sl,T)=>{const h=P(...hip),e=[X+f[0],G+f[1]];tube(T,[h,[e[0]*.7+h[0]*.3,e[1]*.8+h[1]*.2],e],17*F,16*F,(t,s,d,a,b)=>CLOTH[cloth](a-X,b-G,t),1);
      if(sole)T.blob([[e[0],e[1],10.5*F,11*F,C.cream]],1,(a,b,t,nx,ny)=>{const m=Math.hypot(nx,ny);return m>.8?CLOTH[cloth](a-X,b-G,t):m>.72?C.seam:CLOTH[sl](a-e[0],b-e[1],t)});
      else T.blob([[e[0]-2,e[1],10*F,8.5*F,C.plush]],1,(a,b,t)=>CLOTH[cloth](a-X,b-G,t));
      if(sole&&sl==='cream')T.blob([[e[0]+.5,e[1]+2.5,4.6,4,C.pink],[e[0]-4.5,e[1]-4,2,2,C.pink],[e[0]+.5,e[1]-5.6,2,2,C.pink],[e[0]+5,e[1]-4,2,2,C.pink]],0)};
    const arm=(sh,h,cloth,T,cuff)=>{const a=P(sh[0]*F,sh[1]+sq*1.1),b=[X+h[0],G+h[1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),sag=Math.max(0,34-L)*.35,e=[(a[0]+b[0])/2+(sh[0]<0?-1:1)*sag*.8,(a[1]+b[1])/2+sag*.6+2];
      tube(T,[a,e,b],14*F,15.5*F,(t,s,d,m,n)=>cuff&&s>L*.62?(s<L*.62+1.4?C.seam:CLOTH[cuff](m-X,n-G,t)):CLOTH[cloth](m-X,n-G,t),1);
      T.blob([[b[0],b[1],8.2*F,7.8*F,C.plush]],0,(m,n,t)=>CLOTH[cuff||cloth](m-X,n-G,t));
      // three stitches for fingers
      const d=Math.atan2(b[1]-e[1],b[0]-e[0]);for(const g of[-.6,0,.6])T.part([[b[0]+Math.cos(d+g)*6.6*F,b[1]+Math.sin(d+g)*6.6*F,C.seam],[b[0]+Math.cos(d+g)*5*F,b[1]+Math.sin(d+g)*5*F,C.seam]])};
    const high=(h)=>h[1]<-52,lie=q>.6;
    if(lie||fr[1]<-24)leg([13,-12],fr,'denim','flower',S);
    if(high(hr)||lie)arm([15,-45],hr,'plush',S,'check');
    if(high(hl)&&!lie)arm([-16,-45],hl,'dots',S);
    // the body: a pear of plush, green tartan let into one side, a flowered patch, and a zip
    const bc=P(0,-22+sq*.6),cc=P(-1,-41+sq*1.1),rx=26*F+sq*.9,ry=22-sq*.7;
    S.blob([[bc[0],bc[1],rx*(1-q)+ry*q,(ry*(1-q)+rx*q)*(.6+.4*F),C.plush],[cc[0],cc[1],19*F+sq*.5,16*F+1,C.plush,-1]],1,(a,b,t,nx,ny)=>{
      const m=a-X,n=b-G+20,u=m*co+n*si,v=-m*si+n*co-20-sq*.5,z=u+5-Math.sin(v*.08)*2;
      if(Math.abs(z)<2.2&&v>-50&&v<-6)return Math.abs(z)<.7?(mod(v,2)<1?C.steel[3]:C.steel[0]):Math.abs(z)<1.5?(mod(v,2)<1?C.steel[1]:C.steel[2]):C.nose[1];
      const s=Math.max(Math.abs(u+17)-7,Math.abs(v+20)-8);if(z<0){if(Math.abs(s)<.6)return C.seam;if(s<0)return s>-2&&mod(u+v,4)<1.4?C.thread:CLOTH.flower(u,v,t);if(s<1.8&&mod(u+v,4)<1.4)return C.thread}
      if(z>0&&v>-38+u*.12){if(v<-36.8+u*.12)return C.seam;return CLOTH.tartan(u,v,t)}
      return CLOTH.plush(u,v,t)});
    {const z=P(-5,-46+sq);S.map(['.ss','sws','sos','.s.'],{s:C.steel[1],w:C.steel[3],o:C.steel[0]},z[0]-1,z[1]-1,1)}
    if(!(lie||fr[1]<-24))leg([13,-12],fr,'denim','flower',S);
    leg([-13,-12],fl,'plush','cream',S);
    if(!high(hr)&&!lie)arm([15,-45],hr,'plush',S,'check');
    // the burst shoulder seam, with the cotton coming out
    const ch=P(17*F,-49+sq*1.1);if(cot>0){cotton(S,ch[0],ch[1],5.5*cot,2);S.part([[ch[0]-6,ch[1]+3,C.thread],[ch[0]-7,ch[1]+4,C.thread],[ch[0]+6,ch[1]+4,C.thread]])}
    if(!high(hl)&&!lie&&!both)arm([-16,-45],hl,'dots',S);
    // head
    const hp=P(-5+head[0],-63+sq*1.6+head[1]+(1-F)*18),H=face(eyes,mouth,puff);loose(H,107,52,eye-nod-rot);
    put(S,H,100,64,hp[0]+8*si,hp[1]+8*co,nod+rot,1,1,36,1);
    if(lie){arm([-16,-45],hl,'dots',S)}
    else if(both&&!high(hl))arm([-16,-45],hl,'dots',S);
    if(hold>0){const h=both?[(hl[0]+hr[0])/2,Math.min(hl[1],hr[1])-hold*.7]:[hl[0]-hold*.3,hl[1]-hold*.6];cotton(S,X+h[0],G+h[1],hold,3)}
    return clipGround(S).done()}
  // the empty cover: flat on the snow, then an inchworm with its stuffing under one arm. c = its step, x = where its tail is
  function drawCover(S,c,x,heap,paw,ball){
    const G=BG_,w=Math.floor(c/TAU_),z=c-w*TAU_,s=(1-Math.cos(z))/2,L=62-32*s,A=2+23*s;x+=32*(w+(z<Math.PI?s:1));const at=u=>[x+u*L,G-4-Math.sin(Math.PI*u)*A],X=Math.round;
    // the two empty legs trailing, one denim, one plush
    tube(S,[[x+3,G-4],[x-9,G-2],[x-17,G-1]],8,6,(t,q,d,a,b)=>CLOTH.denim(a-X(x),b-G,t),1);tube(S,[[x+6,G-3],[x-3,G-1],[x-9,G]],8,6,(t,q,d,a,b)=>CLOTH.plush(a-X(x),b-G,t),1);
    const pts=[];for(let i=0;i<=10;i++)pts.push(at(i/10));
    {const a0=at(.75);tube(S,[a0,[x+L+4,a0[1]+2-3*s],[x+L+27-14*s,G-2-4*s]],7,9,(t,q,d,a,b)=>CLOTH.dots(a-X(x),b-G,t),1)} // one paw reaches ahead
    const wide=heap?1.35:1;tube(S,pts,11*wide,10*wide,(t,q,d,a,b)=>{const u=q/L;if(Math.abs(d)<.12*5&&false)return C.thread;if(Math.abs(d)>3.4&&mod(q,4)<1.5)return C.thread;return u<.3?CLOTH.tartan(q,b-G,t):u<.34?C.seam:u<.56?CLOTH.plush(q,b-G,t):u<.6?C.seam:u<.8?CLOTH.flower(q,b-G,t):CLOTH.plush(q,b-G,t)},1);
    // the head: an empty bag with a face that has not given up
    const h=at(1),hx=X(h[0]+8),hy=X(h[1]-7-s*2),E=bossSheet();
    E.blob([[84,43,6.5,6,C.red]],1,(a,b,t)=>CLOTH.check(a-88,b-46,t)).blob([[101,42,6.5,6,C.plush]],1).blob([[101,42.6,3.2,3.2,C.pink]],0);
    E.blob([[94,53,17,10.5,C.plush],[101,56,11,7.5,C.plush,1]],1,(a,b,t)=>{const m=a-91+(b-53)*.15;return Math.abs(m)<.6?C.seam:m<0?(m>-2.6&&mod(b,4)<1.4?C.thread:CLOTH.denim(a,b,t)):CLOTH.plush(a,b,t)}).blob([[107,57,7.4,5.4,C.cream,3]],1).blob([[111,53.6,3.6,2.6,C.nose]],1);
    if(heap)E.map(['k......k','.kk..kk.','...kk...'],{k:C.ink},96,48).map(['..k..','.k.k.','k...k'],{k:C.ink},105,59);
    else E.map(['kkk.....','..kkkk..','..kbwbk.','..kbbbk.','...kkk..'],{k:C.ink,b:'#3a2a44',w:'#ffffff'},96,45).map(['kkkkkk','k.w.wk','kkkkkk'],{k:C.ink,w:'#ffffff'},103,58);
    put(S,E,96,53,hx,hy,heap?6:-8*s,1,1,26,1);loose(S,hx-10,hy-2,Math.sin(c)*24,7);
    // the other paw round the stuffing
    if(ball>0){const v=Math.min(1,ball),bx=x-24+(at(.42)[0]-x+24)*v,by=G-13+(at(.42)[1]-G)*v-Math.sin(v*3.14)*8;cotton(S,bx,by,14,4);const e=at(.66);
      if(paw>0){const hnd=[bx-4+(1-paw)*16,by+2+(1-paw)*8];tube(S,[e,[bx+13,(e[1]+by)/2+1],hnd],7.4,8.4,(t,q,d,a,b)=>CLOTH.plush(a-X(x),b-G,t),1)}}
    else if(paw>0){const e=at(.7);tube(S,[e,[e[0]-2,e[1]-9*paw],[e[0]-9,e[1]-16*paw]],7,8,(t,q,d,a,b)=>CLOTH.plush(a-X(x),b-G,t),1)}
  }

  // ---- moves
  const BASE={dx:0,y:0,x:0,hop:0,rot:0,sq:0,fat:1,head:[0,0],nod:0,hl:[-35,-24],hr:[36,-22],fl:[-34,-11],fr:[33,-11],eyes:'sad',mouth:'frown',eye:0,cot:1,hold:0,both:0,puff:0,sole:1,cover:-1,cx:0,heap:0,paw:0,ball:0,off:0,size:1};
  const HIT={dx:7,sq:-3,head:[7,-3],nod:20,eyes:'hurt',mouth:'shout',hl:[-44,-52],hr:[45,-50],fl:[-38,-22],fr:[34,-20],eye:-70,cot:1.9,fat:.94};
  const WIDE={hl:[-52,-60],hr:[46,-66],eyes:'happy',mouth:'shout',sq:-3,nod:-4,head:[0,2]};
  const FLY={rot:-62,cot:1,hl:[-66,-6],hr:[-48,-60],fl:[30,-2],fr:[34,-22],sole:0,eyes:'happy',mouth:'shout',eye:80};
  const FLOP={x:-58,rot:-84,hl:[-54,2],hr:[-50,-40],fl:[26,-6],fr:[28,-22],sole:0,mouth:'smile',eyes:'happy'};
  const M=MONSTERS.teddy=boss4(draw,BASE,{
    // dropped from somewhere very high: on his head, over he goes, and out pops the eye
    arrive:[[(k,u)=>({y:104*(1-u*u),hop:50,rot:-180,hl:[-30,-24],hr:[32,-26],fl:[-14,-40],fr:[16,-38],sole:0,eyes:'wide',mouth:'o',eye:0,cot:.6,size:.3+u*.7}),7],
      [{hop:42,rot:-180,sq:4,hl:[-42,34],hr:[42,32],fl:[-30,-20],fr:[32,-18],sole:0,eyes:'hurt',mouth:'o',cot:.6},2,1],[k=>({hop:49,rot:-180+wob(k>>1,3),hl:[-40,41],hr:[40,41],fl:[-24+wob(k>>1,2),-38],fr:[26+wob(k>>1,2),-35],sole:0,eyes:'hurt',mouth:'wave',cot:.6}),9,2],
      [(k,u)=>({hop:49*(1-u*u),x:10*Math.sin(u*3.14),rot:-180*(1-u*u),hl:[-40+5*u,41-65*u],hr:[40-4*u,41-63*u],fl:[-24-10*u,-38+27*u],fr:[26+7*u,-35+24*u],sole:0,eyes:'wide',mouth:'o',cot:.6}),8,0],
      [{sq:9,eyes:'shut',mouth:'wave',nod:10,head:[0,3],hl:[-44,-14],hr:[46,-14],cot:1.5},3,1],[{sq:-3,eyes:'wide',mouth:'o',nod:-4,eye:64,hl:[-40,-34],hr:[42,-34],cot:1.3},4,2],
      [(k,u)=>({eyes:'wide',mouth:'o',nod:7,eye:Math.sin(k*.9)*50*(1-u)}),10,3],[{eyes:'sad',mouth:'frown',nod:-3},5,4],[{},3,3]],
    // he holds his arms out, a little higher each time... nobody comes. He sighs, and a bit of cotton comes out
    idle:[[(k,u)=>{const up=k<14?0:k<24?(k-14)/10:k<46?1+.12*Math.sin((k-24)*.55):k<52?1-(k-46)/6:0,e=up*up*(3-2*up)*(up>1?1:1),dn=k<50?0:k<58?(k-50)/8:k<68?1:1-(k-68)/12,br=Math.sin(u*TAU_*2);
      return{hl:[-35-13*e,-24-20*e+br*.8],hr:[36+9*e,-22-26*e+br*.8],nod:-4*e+dn*-9,head:[-1*dn,Math.round(3*dn-e)],sq:Math.round(br*.8+dn*2-e),eyes:[8,9,40,41].includes(k)?'shut':k>=14&&k<46?'open':k>=56&&k<62?'shut':'sad',mouth:k>=16&&k<46?'smile':k>=52&&k<60?'o':'frown',eye:Math.sin(k*.314)*7+(k>50&&k<66?Math.sin((k-50)*.8)*14*(1-(k-50)/16):0),cot:k>=50&&k<56?1.35:1}},80]],
    // a flying bear hug: down, up on his toes with his arms as wide as they go, and over he comes
    hug:[[{sq:8,nod:6,head:[1,2],hl:[-26,-14],hr:[28,-14],eyes:'open',mouth:'smile',eye:-14},6,4],[k=>({...WIDE,hop:wob(k,.6),eye:wob(k,8)}),6,2],
      [(k,u)=>({...FLY,x:-16-30*u,hop:16+26*u,rot:-24-38*u}),4,1],[k=>({...FLY,x:-49-k*3,hop:43,rot:-64-k*2}),3,1],[{...FLOP,hop:4,sq:-2},2,2,'in'],[{...FLOP,sq:8,hl:[-64,2],eyes:'shut'},3,1],
      [k=>({...FLOP,sq:wob(k>>1,2),hl:[-54+wob(k>>1,2),1],hr:[-48+wob(k>>1,2),-38],eye:wob(k>>1,16)}),12,2],
      [{x:-50,sq:5,eyes:'happy',mouth:'smile',nod:-6,hl:[-20,-30],hr:[12,-30]},5,4],[(k,u)=>({x:-50*(1-u),hop:Math.sin(u*3.14)*20,sq:-3,eyes:'happy',mouth:'smile',hl:[-40,-40],hr:[40,-40],fl:[-28,-6],fr:[28,-6],eye:30}),8,1],[{sq:6,eyes:'happy',mouth:'smile',eye:-20},4,1],[{},5,4]],
    // he takes a handful of himself out of his own shoulder, and throws it. Three times. Then he has to blow himself up again
    stuffing:[[{hl:[13,-47],both:1,nod:9,head:[2,1],eyes:'open',mouth:'wave',sq:2},6,4],[k=>({hl:[14+wob(k,1),-47],both:1,nod:9+wob(k,2),head:[2,1],eyes:'shut',mouth:'wave',sq:3,cot:1.3+k*.08}),6],
      [{hl:[-38,-56],hold:9,nod:-6,eyes:'wide',mouth:'o',fat:.86,cot:.7},4,1],[{hl:[-22,-66],hold:10,nod:12,head:[4,-1],eyes:'glare',mouth:'smile',fat:.84,cot:.7},4,2],
      [{hl:[-54,-34],nod:-14,head:[-7,3],eyes:'glare',mouth:'shout',fat:.84,cot:.7,sq:3},4,1,'in'],
      [{hl:[13,-45],both:1,nod:9,eyes:'glare',mouth:'wave',fat:.82,cot:1.2},3,2],[{hl:[-24,-64],hold:11,nod:12,head:[4,-1],eyes:'glare',mouth:'smile',fat:.7,cot:.5},3,2],
      [{hl:[-54,-32],nod:-14,head:[-7,3],eyes:'glare',mouth:'shout',fat:.68,cot:.5,sq:4},4,1,'in'],
      [{hl:[8,-42],hr:[20,-40],both:1,nod:12,head:[1,2],eyes:'shut',mouth:'wave',fat:.66,sq:5},4,2],[k=>({hl:[-20,-70],hr:[16,-72],both:1,hold:16,nod:8,head:[2,2],eyes:'glare',mouth:'shout',fat:.44,cot:0,sq:4+wob(k,.7)}),6,2],
      [{hl:[-48,-32],hr:[-30,-36],nod:-16,head:[-8,6],eyes:'glare',mouth:'shout',fat:.42,cot:0,sq:7},4,1,'in'],[{hl:[-30,-10],hr:[30,-8],nod:-12,head:[-4,9],eyes:'wide',mouth:'wave',fat:.42,cot:0,sq:9,eye:20},6,3],
      [(k,u)=>{const b=k%6<3?1:0;return{hl:[-27,-52+sqz(u)],nod:b*-3,eyes:'shut',mouth:'blow',puff:b?3:0,fat:.42+.62*Math.min(1,(Math.floor(k/6)+(b?.3:1))/3),sq:7*(1-u),head:[-2,6*(1-u)],cot:u}},18,3],[{fat:1.06,sq:-2,eyes:'open',mouth:'smile',eye:-20},3,2],[{},5,4]],
    hurt:[[HIT,6,1],[{head:[-3,2],nod:-7,eyes:'shut',mouth:'wave',eye:40,hl:[12,-44],both:1,cot:1.4},4,3],[{},3,3]],
    // one stitch goes... then all of them
    escape:[[HIT,5,1],[{eyes:'wide',mouth:'o',eye:30,hr:[40,-36],nod:10,head:[1,0]},4,3],
      [k=>({eyes:'wide',mouth:'wave',nod:k<6?14:k<11?-12:6,head:[k<6?2:-2,1],eye:Math.sin(k*.8)*20,hl:[-38,-36],hr:[40,-36],sq:wob(k,.6),cot:1.2}),14,2],[{eyes:'open',mouth:'frown',hl:[-36,-26],hr:[38,-26],eye:0},5,2],
      [(k,u)=>({fat:1-.72*u,sq:22*u*u,head:[-4*u,16*u],nod:-22*u,eyes:'shut',mouth:'wave',hl:[-40,-24+20*u],hr:[42,-22+18*u],cot:0,eye:30}),6,0],
      [{cover:0,cx:96,heap:1,ball:.001},6],[(k,u)=>({cover:0,cx:96,heap:1,ball:.001,paw:.5+.5*Math.sin(k*1.3)}),7],[(k,u)=>({cover:0,cx:96,heap:0,ball:Math.max(.001,u),paw:u}),5],
      [k=>({cover:(k+1)*TAU_/8,cx:96,ball:1,paw:1}),31],[{off:1,size:.01},2]]
  },{hits:{hug:20,stuffing:26},shake:{arrive:8,hug:20},gone:80});
  function sqz(u){return 4*(1-u)}

  // ---- what the moves throw about: cotton that floats, snapped threads, scraps of cloth
  const SC=[C.red,C.gold,C.denim,C.green,C.pink],COT=C.cotton;
  // fluff: goes out fast, then hangs in the air and comes down like snow
  function fluff(p,k,x,y,n,seed,o={}){const{sp=3,life=26,up=1.4,big=2.4}=o;if(k<0||k>life+6)return;for(let i=0;i<n;i++){const r=j=>fxRand(i+seed*37,j),end=life*(.6+r(1)*.5);if(k>end)continue;const a=r(2)*6.283,v=sp*(.4+r(3)*.9),e=1-Math.pow(.72,k),X=x+Math.cos(a)*v*3.4*e+Math.sin(k*.3+i)*1.8,Y=Math.min(GY+1,y+Math.sin(a)*v*2.6*e-up*3*e+Math.max(0,k-4)*(.7+r(4)*.9)),R=big*(.5+r(5)*.7)*(k>end*.7?.6:1);
    for(let j=-Math.ceil(R);j<=R;j++)for(let q=-Math.ceil(R);q<=R;q++)if(q*q+j*j<=R*R+.3)p(X+q,Y+j,COT[q+j<-R*.4?3:q+j<R*.6?2:1])}}
  function clump(p,x,y,r,k){lumps(x,y,r+1,k*.5,(a,b)=>p(a,b,'#66719f'));lumps(x,y,r,k*.5,(a,b,c)=>p(a,b,c))}
  function scraps(p,k,x,y,n,seed,sp=3){if(k<0||k>16)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*6.283,v=sp*(.5+fxRand(i,seed+1)*.7),X=x+Math.cos(a)*v*k*.8,Y=Math.min(GY+2,y+Math.sin(a)*v*k*.5-2.4*k+k*k*.24),R=SC[i%5],f=(k+i)%4;for(let j=0;j<(f<2?3:2);j++)for(let q=0;q<(f%2?3:2);q++)p(X+q,Y+j,(q+j)%2?R[1]:R[2+(j===0?1:0)])}}
  const snap=(p,k,x,y,a)=>{if(k<0||k>8)return;for(const s of[-1,1])for(let i=0;i<6;i++){const q=a+s*.5+i*.12*s,d=1+k*1.3,X=x+Math.cos(q)*(d+i)*s,Y=y+Math.sin(q)*(d+i)*s-k*.5+k*k*.14;p(X,Y,i<3?'#ffffff':C.thread);p(X,Y+1,'#c08a4a')}if(k<3)for(let d=0;d<5-k;d++)for(const[u,v]of[[1,0],[0,1],[-1,0],[0,-1]])p(x+u*(d+k),y+v*(d+k),d<2?'#ffffff':'#ffe27a')};
  const over=(p,mv,k)=>{const q=(M.moves[mv][k]||[])[0];if(!q)return;M.draw(q).forEach((r,b)=>r.forEach((c,a)=>{if(c)p(a+(q.dx||0),b-(q.y||0),c)}))};
  BOSS_FX.teddy=function(p,mv,k,F){const{puff,star,bits,ring}=F,x=BX,SH=[BX+17,BG_-49];
    if(mv==='arrive'){if(k<7)for(let i=-(4+k*4);i<=4+k*4;i++)for(let j=0;j<3;j++)if((i/(4+k*4))**2+((j-1)/1.6)**2<1)p(x+i,GY+j,'#7d92c6');
      puff(p,k-7,x-20,GY,11);puff(p,k-7,x+22,GY,11,BC.snow,3);ring(p,k-7,x,GY+2,14,60,BC.snow,.22,9);fluff(p,k-7,x+10,GY-20,9,2);puff(p,k-26,x-30,GY,10,BC.snow,4);puff(p,k-26,x+32,GY,10,BC.snow,5);ring(p,k-26,x,GY+2,20,66,BC.snow,.22,8);fluff(p,k-26,SH[0],SH[1],8,4);
      snap(p,k-29,x+2,GY-60,-1)}
    if(mv==='idle'){const q=k%80;fluff(p,q-51,SH[0]+4,SH[1]-3,4,7,{sp:1.6,life:22,up:1,big:2})}
    if(mv==='hug'){puff(p,k-12,x-20,GY,10);puff(p,k-12,x+20,GY,10,BC.snow,2);
      if(k>=12&&k<20){const u=(k-12)/8,w=12+u*30;for(let i=-w;i<=w;i++)for(let j=0;j<4;j++)if((i/w)**2+((j-1.5)/2)**2<1)p(HX+6+i,GY+j,'#7d92c6');for(let i=0;i<6;i++)for(let q=0;q<20;q++)p(x-10-(k-12)*9+q+i*9,GY-84+i*11+q*.3,q<7?'#ffffff':'#b9cdf0')}
      if(k>=19&&k<35)over(p,mv,k);
      star(p,k-20,HX-10,GY-16,16,BC.snow);star(p,k-20,HX+52,GY-10,12,BC.snow);puff(p,k-20,HX-20,GY,13);puff(p,k-20,HX+58,GY,13,BC.snow,2);ring(p,k-20,HX+18,GY+2,30,92,BC.snow,.2,10);fluff(p,k-20,HX+16,GY-34,22,5,{sp:5,up:2.4});scraps(p,k-20,HX+20,GY-30,12,6,4);
      for(const t of[24,28,32])fluff(p,k-t,HX+40,GY-36,3,t,{sp:2.6,life:14});puff(p,k-48,x-24,GY,9,BC.snow,6);puff(p,k-48,x+24,GY,9,BC.snow,7)}
    if(mv==='stuffing'){fluff(p,k-12,SH[0],SH[1],8,3,{sp:3});fluff(p,k-27,SH[0],SH[1],7,8,{sp:3});snap(p,k-12,SH[0]-5,SH[1]+4,.4);snap(p,k-27,SH[0]+4,SH[1]+4,1.4);fluff(p,k-38,SH[0],SH[1],12,9,{sp:4});
      for(const[t,r,y1,a,s]of[[20,9,GY-34,14,2],[31,11,GY-24,20,5],[44,16,GY-34,16,7]]){const u=(k-t)/(r>12?6:6);if(u>=0&&u<1){const X=x-54+(HX+18-x+54)*u,Y=GY-42+(y1-GY+42)*u-Math.sin(u*3.14)*a;for(let i=1;i<6;i++)if(i%2)for(let j=0;j<3;j++)p(X+r+i*4,Y-2+j*3-Math.cos(u*3.14)*i,COT[2]);clump(p,X,Y,r,k)}
        const h=k-t-6;star(p,h,HX+18,y1,r+4,COT);fluff(p,h,HX+16,y1,r>12?34:14,s,{sp:r>12?5.5:3.8,life:r>12?34:24,up:1.8,big:r>12?3.4:2.6});if(r>12){ring(p,h,HX+16,GY+2,12,60,BC.snow,.22,9);puff(p,h,HX+4,GY,11);puff(p,h,HX+34,GY,11,BC.snow,3)}}
      // it stays on the student a while: a beard, a hat and two shoulders of cotton
      const s=k-50;if(s>=0&&s<20)for(const[a,b,r,t]of[[28,-46,5,0],[37,-48,6,0],[45,-44,4,1],[24,-30,4,1],[48,-26,5,2],[34,-5,6,3],[46,-4,5,2],[22,-4,5,1]])if(s<13+t*2)clump(p,a-3,GY+b+(s>10?(s-10)*.8:0),r*(s>12?.7:1),0)}
    if(mv==='hurt'||mv==='stun'){fluff(p,k,SH[0],SH[1],12,3,{sp:4});snap(p,k,SH[0]-4,SH[1]+4,.5)}
    if(mv==='escape'){fluff(p,k,SH[0],SH[1],12,3,{sp:4});
      // the seam runs right round him, one stitch after another
      for(let i=0;i<17;i++){const a=-.7+i/17*TAU_,t=8+i*.95,X=x-2+Math.cos(a)*(30+4*Math.cos(a*2)),Y=GY-42+Math.sin(a)*41;snap(p,k-t,X,Math.min(GY-3,Y),a+1.57);if(i%2)fluff(p,k-t,X,Math.min(GY-3,Y),2,i,{sp:1.6,life:12})}
      fluff(p,k-32,x-4,GY-18,34,11,{sp:7,up:1.6,life:30,big:3.2});scraps(p,k-32,x,GY-16,12,4,3.6);puff(p,k-34,x-30,GY,11,COT,3);puff(p,k-34,x+28,GY,11,COT,5);ring(p,k-34,x,GY+2,24,70,BC.snow,.22,9);
      for(let i=0;i<5;i++)puff(p,k-56-i*8,x-30+i*32,GY,5,BC.snow,i)}
  };
}
