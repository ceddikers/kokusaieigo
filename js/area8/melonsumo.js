'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The watermelon grand champion: it is winter, nobody eats watermelon in winter, and so he has had all the time in the world to
// grow. He is ripe, and he checks that he is, often. He has only ever lost one bout. It is going to be this one.
// arrive: a seedling, a flower, a melon that swells in heaves, and then legs, arms and a head come out of it. He throws his salt.
// idle:   he raps on himself and listens. A good sound. He is very pleased.
// shiko:  one great leg goes up, and up, and stays there; it comes down, and the ground runs away from it in a wave.
// charge: both fists on the snow, one long breath, and then nothing but belly.
// hurt:   a slice jumps out of him, seeds and all, and jumps back in.
// escape: he looks at the hole. He bows. The crowd throws its cushions, as it must, and he goes home under them with one on his head.
{
  const C={rind:['#2f7d3a','#5fb044','#9bdc5c','#dcf79a'],dark:['#08271f','#0f4429','#1b6236','#3c8c4c'],skin:['#5d9150','#9ccb6c','#d2ec94','#f8fdcb'],hair:['#0a1f22','#12382f','#1f5a42','#4f9a63'],
    red:['#7a1230','#c22a44','#ee5560','#ffa39a'],belt:['#6e1238','#b8264c','#ea4c68','#ffa0a4'],rope:['#a08cb0','#d8cde0','#fbf6f4','#ffffff'],leaf:['#17523a','#2b8a4a','#62c256','#c0f07c'],pink:['#d86a78','#f08e92','#ffb4aa','#ffd2c4'],ink:'#161026',white:'#ffffff'};
  const X0=142,G0=BG_,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  // one sheet on another: turned about (px,py), moved, and stretched about the same point
  const put=(S,B,o={})=>{const{rot=0,px=X0,py=G0,dx=0,dy=0,sx=1,sy=1,sep=1}=o;let x0=200,x1=0,y0=112,y1=0;for(let y=0;y<112;y++)for(let x=0;x<200;x++)if(B.g[y][x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}if(x1<x0)return;
    const a=rad(rot),c=Math.cos(a),s=Math.sin(a),q=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([x,y])=>{const u=(x-px)*sx,v=(y-py)*sy;return[px+dx+u*c-v*s,py+dy+u*s+v*c]}),X=q.map(e=>e[0]),Y=q.map(e=>e[1]),out=[];
    for(let y=Math.max(0,Math.floor(Math.min(...Y))-1);y<=Math.min(111,Math.max(...Y)+1);y++)for(let x=Math.max(0,Math.floor(Math.min(...X))-1);x<=Math.min(199,Math.max(...X)+1);x++){const u=x-px-dx,v=y-py-dy,i=Math.round(px+(u*c+v*s)/sx),j=Math.round(py+(-u*s+v*c)/sy),k=B.g[j]&&B.g[j][i];if(k)out.push([x,y,k])}
    S.part(out,sep)};
  // a soft round tube through some points, each [x,y,radius], shaded across its width
  const tube=(T,P,ramp,sep)=>{const o=new Map();for(let j=0;j<P.length-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=y*400+x,q=o.get(k);if(q&&q[3]<=d)continue;const l=-.45*ex-.68*ey+.58*Math.sqrt(1-d);o.set(k,[x,y,ramp[l>.82?3:l>.34?2:l>-.08?1:0],d])}}
    T.part([...o.values()],sep)};
  const bend=(a,m,b,r0,r1,r2)=>{const o=[];for(let i=0;i<=8;i++){const u=i/8,v=1-u;o.push([v*v*a[0]+2*u*v*(2*m[0]-(a[0]+b[0])/2)+u*u*b[0],v*v*a[1]+2*u*v*(2*m[1]-(a[1]+b[1])/2)+u*u*b[1],u<.5?mix(r0,r1,u*2):mix(r1,r2,u*2-1)])}return o};
  const EYES={proud:['.kkkk...kkkk.','kwwk...kwwk..','.kkk....kkk..'],fierce:['kkk......kkk.','wkkww..wwkkw.','.wkkw..wkkw..','..kk....kk...'],shut:['.............','kkkk....kkkk.','.............'],happy:['.............','.kk......kk..','k..k....k..k.'],wide:['.kkk....kkk..','kwwwk..kwwwk.','kkwwk..kkwwk.','.kkk....kkk..'],hurt:['k..k....k..k.','.kk......kk..','k..k....k..k.'],down:['.............','.kkkk...kkkk.','..kk.....kk..']};
  const MOUTH={pout:['..kkkkk..','.k.....k.','...kkk...'],roar:['.kkkkkkk.','kwwwwwwwk','kmmmmmmmk','kmtttttmk','.kkkkkkk.'],o:['..kkk..','.kmmmk.','.kmtmk.','..kkk..'],smile:['k.......k','.kk...kk.','...kkk...'],puff:['...kk....','...kk....'],teeth:['.kkkkkkk.','kwkwkwkwk','.kkkkkkk.']};
  // the melon: stripes that run from the stem down to the other end and are never quite straight
  function melon(T,cx,cy,rx,ry,turn,cut,beltY){
    const o=[];for(let y=Math.floor(cy-ry);y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx);x<=cx+rx+1;x++){const nx=(x-cx)/rx,ny=(y-cy)/ry,d=nx*nx+ny*ny;if(d>1)continue;const nz=Math.sqrt(1-d),l=-.45*nx-.68*ny+.58*nz,t=l>.83?3:l>.34?2:l>-.1?1:0;
      if(beltY&&y>beltY(x)){const f=Math.sin((x-cx)*.5+(y-cy)*.12);o.push([x,y,C.belt[Math.max(0,Math.min(3,t-(f>.72?1:0)))]]);continue}
      const lat=Math.asin(ny*.98),lon=Math.atan2(nx,nz+.0001)+turn,q=lon*8/Math.PI+.22,i=Math.floor(q),f=Math.abs(q-i-.5),j=Math.sin(lat*9+i*2.3)*.07+Math.sin(lat*21+i*5.1)*.075+(Math.round(lat*15+i)%2?.03:-.02),s=f<.19+j;
      const vein=!s&&f>.36&&Math.sin(lat*26+i*3.7)>.72;
      o.push([x,y,s?C.dark[t]:vein?C.rind[Math.max(0,t-1)]:C.rind[t]])}
    T.part(o,1);
    if(cut>0){ // the hole: white rind round the edge, then red, then seeds
      wedge(T,cx-rx*.2,cy-ry*.08,20*cut,23*cut,1)}
  }
  // a triangular hole (or, with in=0, the slice that came out of it)
  function wedge(T,x,y,w,h,hole){const o=[];for(let j=-h*.5;j<=h*.5;j++){const v=(j+h*.5)/h,hw=w*.5*(hole?1-v*.92:1-v*.92)+.6;for(let i=-hw;i<=hw;i++){const e=Math.min(hw-Math.abs(i),j+h*.5);let c;if(hole)c=e<1.2?C.skin[3]:e<2.2?C.pink[3]:e<4?C.red[1]:C.red[v<.35?0:1];else c=j+h*.5<2?C.dark[1]:j+h*.5<3.4?C.rind[2]:j+h*.5<4.8?C.skin[3]:C.red[i<-hw*.25?3:i<hw*.5?2:1];o.push([x+i,y+j,c])}}
    T.part(o,1);const S=hole?[[-3,-3],[2,-4],[-1,1],[3,1],[0,5]]:[[-4,-2],[1,-3],[5,-1],[-1,2],[2,4]];for(const[a,b]of S)if(Math.abs(a)<w*.4&&w>12)T.part([[x+a,y+b,C.ink],[x+a,y+b+1,C.ink],[x+a-1,y+b,hole?C.ink:'#5a1828']],0)}
  // the belt is one rope as thick as an arm, with five paper zigzags on it
  const SHIDE=['www..','wwwd.','.wwwd','..www','.wwwd','wwwd.','www..','.wwd.','..wwd','..ww.','.wwd.','.ww..'];
  function rope(T,cx,by,rx,sway){const o=[];for(let x=-rx;x<=rx;x+=.5){const u=x/rx,m=by(cx+x)-1,th=2.6+3.2*Math.sqrt(Math.max(0,1-u*u));for(let j=-th;j<=th;j+=.7){const e=j/th,z=((x*.95+j*1.25)/7.4%1+1)%1,t=z<.13?0:e<-.45?3:e<.35?(z<.3?1:z>.55?3:2):e<.75?1:0;o.push([cx+x,m+j,t===3?C.rope[3]:C.rope[t]])}}T.part(o,1);
    for(const u of[-.72,-.38,0,.38,.72]){const x=cx+u*rx,y=by(x)+3.4,h=SHIDE.length;const q=[];SHIDE.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')q.push([x-3+i+sway*j*.12,y+j-Math.abs(sway)*.06*j,c==='w'?C.white:'#b9aecb'])}));T.part(q,1)}}
  function hand(T,h,kind,s){const[x,y]=h,o=C.skin;if(kind>.5){ // an open hand, fingers up
      for(const[a,b]of[[-4.5,-4],[-1.6,-6],[1.6,-6],[4.6,-4.4]])T.limb([x+a*.6,y],[x+a,y+b-1.5],3.6,3.2,o,1);T.blob([[x,y,6,5.6,o]],1);T.limb([x-s*2,y+1],[x-s*7,y-1],3.6,3,o,1)}
    else{T.blob([[x,y,6.6,6,o]],1);for(const d of[-3.4,-.4,2.6])T.part([[x+d,y+1,o[0]],[x+d,y+2,o[0]],[x+d,y+3,o[0]]],0);T.limb([x-s*-3,y-2],[x-s*2,y+.4],3,2.6,o,1)}}
  function head(T,x,y,p){const{nod,eyes,mouth,brow,hat,flop}=p,H=bossSheet(),hx=100,hy=56;
    // hair, close to the head, then the face, then the topknot: a leaf folded forwards and tied
    H.blob([[hx+2,hy-3,16,12.5,C.hair]],1,(a,b,t)=>Math.round(a*2-b)%7===0&&t<3?C.hair[t+1]:null);H.blob([[hx+14,hy+3,5,7,C.hair]],0);
    H.blob([[hx-1,hy+2,14.6,10.6,C.skin],[hx-7,hy+6,9,7,C.skin,1],[hx+6,hy+6,9,7,C.skin,1]],1);H.blob([[hx+15,hy+3,2.8,3.8,C.skin]],1);
    H.blob([[hx-10,hy+5,3,2,C.pink]],0).blob([[hx+7,hy+5,3,2,C.pink]],0);
    const k={k:C.ink,w:C.white,m:'#6a1030',t:'#ff8a94'},E=EYES[eyes],by=Math.round(hy)-(eyes==='fierce'?1:eyes==='wide'?2:1);H.map(E,k,hx-10,by);
    const b=Math.round(brow),ang=eyes==='fierce'?1:eyes==='wide'||eyes==='hurt'?-1:0;H.map(ang>0?['kk..........kk','kkkkk....kkkkk','.kkkkk..kkkkk.']:ang<0?['..kkk....kkk..','kkkkk....kkkkk','kk..........kk']:['.kkkk....kkkk.','kkkkkk..kkkkkk'],{k:C.hair[0]},hx-11,by-3-b);
    H.part([[hx-4,hy+3,C.skin[0]],[hx-3,hy+3,C.skin[0]],[hx,hy+3,C.skin[0]],[hx+1,hy+3,C.skin[0]],[hx-2,hy+2,C.skin[3]],[hx-1,hy+2,C.skin[3]]],0);
    const M=MOUTH[mouth];H.map(M,k,hx-2-(M[0].length>>1),hy+5);H.part([-3,-2,-1,0,1].map(i=>[hx-1+i,hy+11+(Math.abs(i+1)>1?-1:0),C.skin[1]]),0);
    H.limb([hx+6,hy-13],[hx+4,hy-17],6,5,C.hair,1);
    pxPoly(H,[[hx+7,hy-15],[hx+9,hy-20],[hx+2,hy-24-flop*.3],[hx-7,hy-22-flop],[hx-13,hy-16-flop*.6],[hx-8,hy-15-flop*.4],[hx-1,hy-17]],(a,c)=>{const v=(c-hy+22)*.12+(a-hx+4)*.03;return Math.round(a*1.3+c*2)%6===0?C.leaf[0]:C.leaf[v<.05?3:v<.42?2:1]},1);
    H.limb([hx+1,hy-16.5],[hx+9,hy-14.5],2.6,2.6,C.rope,1);
    // and the end of the vine, which will not lie down
    {const o=[];for(let i=0;i<20;i++){const a=i*.42,r=4.6-i*.17;o.push([hx+12+Math.cos(a+2.6)*r+i*.12,hy-20+Math.sin(a+2.6)*r-flop*.3,C.leaf[i<8?2:1]])}for(let i=0;i<5;i++)o.push([hx+8+i*.3,hy-16-i,C.leaf[1]]);H.part(o,1)}
    if(hat>0)cushion((a,b,c)=>H.part([[a,b,c]],0),hx-1,hy-19-hat+1,0,.42,0);
    put(T,H,{rot:nod,px:hx,py:hy+10,dx:x-hx,dy:y-hy})}
  // a square cushion with a tuft in the middle and a tassel on every corner. squash = how flat we see it
  const CUSH=[['#4a1a5e','#7c3494','#b05cc4','#e0a4ec'],['#8a1a30','#cc3446','#f0665e','#ffb09a'],['#8a5210','#d8942a','#ffcb52','#fff2b0'],['#1c3a7a','#2f68b8','#5ea4e6','#b4e0ff']];
  function cushion(q,x,y,a,sq,n){const r=CUSH[n%4],c=Math.cos(a),s=Math.sin(a);for(let j=-10*Math.max(.4,sq)-2;j<=10*Math.max(.4,sq)+2;j++)for(let i=-15;i<=15;i++){const u=(i*c+j/sq*s)/9.5,v=(-i*s+j/sq*c)/8.5,m=Math.max(Math.abs(u),Math.abs(v)),e=Math.pow(Math.abs(u),3)+Math.pow(Math.abs(v),3);if(e<1.25&&m<=1.06){const L=-u*.5-v*.8;q(x+i,y+j,e>.98?r[0]:Math.hypot(u,v)<.2?'#ffffff':Math.abs(m-.72)<.07?r[3]:r[L>.55?3:L>-.25?2:1])}else if(m<1.3&&Math.abs(Math.abs(u)-Math.abs(v))<.14&&m>1)q(x+i,y+j,'#fff2b0')}
    if(sq<.6)for(let i=-9;i<=9;i++)q(x+i,y+Math.ceil(8.5*sq)+1,r[0])}
  function draw(p){
    const{sq,sx,lean,hx,hy,nod,eyes,mouth,brow,flop,hl,hr,kl,kr,fl,fr,bl,br,turn,cut,slice,grow,pop,hp,sway,hat,face,by:raise,jig}=p,S=bossSheet();if(grow<=.02)return S.done();
    const X=X0,G=G0,D=face===1?S:bossSheet(),rx=(34+sq*.55)*sx*grow+jig,ry=(28-sq*.62)*grow-jig*.8,up=pop*10,cy=G-ry-up*1-raise+(pop>0?1:0),B=bossSheet(),W=[X,G-22-raise];
    const beltY=x=>{const u=(x-X)/rx;return cy+ry*.4+ry*.2*Math.sqrt(Math.max(0,1-u*u))};
    // legs: thick, short and planted
    const leg=(s,f,b)=>{if(pop<.05)return;const h=[X+s*15*pop,cy+ry*.45],ft=[mix(h[0],X+f[0],pop),mix(h[1],G-4-f[1],pop)],k=[(h[0]+ft[0])/2+b,(h[1]+ft[1])/2-1];
      tube(D,bend(h,k,[ft[0],ft[1]-3],12*pop,10*pop,7*pop),C.skin,1);const F=bossSheet();if(f[1]>14){F.blob([[97,50,6,12,C.skin]],0);for(const[a,b,q]of[[-2,-14,3],[-6,-12,2.6],[-8.4,-8,2.4],[-9.4,-4,2.2]])F.blob([[99+a,51+b,q,q,C.skin,3]],1);F.blob([[95,52,2.6,6,[C.skin[1],C.skin[1],C.skin[1],C.skin[2]]]],0)}else F.blob([[97,57,11*pop,5.4*pop,C.skin],[90,58,4*pop,3.6*pop,C.skin,2]],0);if(pop>.8&&f[1]<=14)for(const i of[-10,-7,-4])F.part([[100+i,58,C.skin[0]],[100+i,59,C.skin[0]],[100+i,60,C.skin[0]]],0);put(D,F,{rot:f[1]>14?-8+(f[1]-14)*.5:f[1]*1.5,px:100,py:56,dx:ft[0]-100,dy:ft[1]-56});
      if(f[1]>14)for(const[q,z]of[[-4,0],[0,2]])D.limb([k[0]+q,k[1]-4],[k[0]+q+4,k[1]+5-z],1.3,1.3,Array(4).fill(C.skin[1]),0);else D.limb([k[0]-5,k[1]+4],[k[0]+3,k[1]+6],1.4,1.4,Array(4).fill(C.skin[1]),0)};
    const high=fl[1]>14;leg(1,fr,br);if(!high)leg(-1,fl,bl);
    // the knot at his back is as big as a wheel
    if(pop>.5){const kx=X+rx-1,ky=beltY(X+rx*.98)-3;for(const[a,b,r]of[[7,-6,8],[8,6,6.6]]){const o=[];for(let q=0;q<360;q+=4)for(let w=0;w<5;w++){const c=Math.cos(rad(q)),z=Math.sin(rad(q));o.push([kx+a*pop+c*(r-w*.8)+sway*.3,ky+b+z*(r-w*.8),C.rope[(q+w*14)%40<7?0:w<1?3:w<3?2:1]])}B.part(o,1)}}
    const arm=(s,h,b,k,T)=>{if(pop<.05)return;const a=[X+s*(rx*.74),cy-ry*.56],H=[mix(a[0],X+h[0],pop),mix(a[1],G+h[1]-raise,pop)],m=[(a[0]+H[0])/2+b[0],(a[1]+H[1])/2+b[1]];tube(T,[[a[0]-s*3,a[1]+2,10*pop],...bend(a,m,H,10*pop,8*pop,6*pop)],C.skin,1);
      T.part([[m[0]-3,m[1]+4,C.skin[1]],[m[0]-2,m[1]+5,C.skin[1]],[m[0]-1,m[1]+5,C.skin[1]]],0);if(pop>.6)hand(T,H,k,s)};
    if(hp>.05&&hp<.9)head(B,X-6+hx,cy-ry*1-4+(1-hp)*24+hy,p);
    if(!p.al)arm(1,hr,p.er,kr,B);
    melon(B,X,cy,rx,ry,turn,cut,pop>.4?beltY:null);
    if(hp<=.05){const y=cy-ry,k=.35+.65*grow;for(const[a,l]of[[200,17],[-24,13],[-70,8]])B.shard(X,y+2,l*k,8*k,a,C.leaf,1);const o=[];for(let i=0;i<22*k;i++){const a=i*.42,q=(5-i*.17)*k;o.push([X+8*k+Math.cos(a+2.6)*q,y-5*k+Math.sin(a+2.6)*q,C.leaf[i<8?2:1]])}B.part(o,1)}
    if(pop>.4)rope(B,X,beltY,rx*.97,sway);
    if(hp>=.9)head(B,X-6+hx,cy-ry*1-4+hy,p);
    if(p.al)arm(1,hr,p.er,kr,B);
    if(slice>0&&cut>0){const w=bossSheet();wedge(w,100,50,21,24,0);put(B,w,{rot:-14-slice*26,px:100,py:50,dx:X-rx*.2-slice*24-100,dy:cy-ry*.08-slice*30-50})}
    if(p.nearBack<.5)arm(-1,hl,p.el,kl,B);
    put(D,B,{rot:lean,px:W[0],py:W[1]});
    if(high)leg(-1,fl,bl);
    if(face!==1)put(S,D,{sx:Math.abs(face)<.14?.14:face,px:X,py:G});
    return clipGround(S,G0+2).done();
  }
  const BASE={dx:0,y:0,sq:0,sx:1,lean:0,hx:0,hy:0,nod:0,brow:0,flop:0,hl:[-38,-27],hr:[38,-28],el:[-13,-3],er:[12,-3],kl:0,kr:0,fl:[-27,0],fr:[27,0],bl:-7,br:7,turn:0,cut:0,slice:0,grow:1,pop:1,hp:1,sway:0,hat:0,face:1,by:0,jig:0,al:0,nearBack:0,eyes:'proud',mouth:'pout',size:1};
  const HIT={dx:9,lean:13,sq:2,hx:4,hy:1,nod:14,eyes:'hurt',mouth:'o',flop:6,cut:1,slice:1,hl:[-54,-44],hr:[46,-58],kl:1,kr:1,sway:7,jig:2,fl:[-24,2]};
  const EGG={pop:0,hp:0};
  const UP={lean:17,fl:[-62,47],bl:-1,fr:[17,0],br:9,hl:[-40,-38],el:[-7,3],hr:[33,-20],er:[14,2],eyes:'fierce',mouth:'puff',hx:3,nod:-6,sway:-4};
  const DOWN={sq:11,lean:-7,fl:[-38,0],bl:-10,fr:[31,0],br:10,hl:[-45,-20],hr:[40,-20],eyes:'fierce',mouth:'roar',hy:3,flop:-4,hx:-3};
  const SET={sq:12,lean:-17,hl:[-52,-14],hr:[14,-1],el:[-8,-4],er:[12,-8],eyes:'fierce',mouth:'teeth',hy:4,hx:-7,nod:4,fl:[-24,0],fr:[36,0],bl:-9,br:9,flop:-2};
  const FLY={lean:19,sx:.95,hl:[-50,-60],hr:[24,-74],el:[-6,-4],er:[13,2],kl:1,kr:1,fl:[-6,6],fr:[46,9],bl:-4,br:4,eyes:'shut',mouth:'roar',hx:5,nod:10,flop:7,sway:9};
  MONSTERS.melonsumo=boss4(draw,BASE,{
    arrive:[[{...EGG,grow:.01,size:.01},12],[{...EGG,grow:.3,size:.3},5,3,'back'],[{...EGG,grow:.55,size:.5},5,3,'back'],[{...EGG,grow:.82,size:.8},5,3,'back'],[{...EGG,grow:1.08},4,3,'back'],[k=>({...EGG,grow:1.05,dx:wob(k,1),jig:wob(k,.7),sq:2}),5,1],
      [{hp:0,pop:1,by:9,hl:[-54,-50],hr:[43,-52],kl:1,kr:1,jig:2},4,2,'back'],[{sq:8,hp:1,hy:-6,eyes:'wide',mouth:'o',hl:[-50,-22],flop:8},3,2],[{sq:2,hr:[42,-22],eyes:'fierce',hl:[-20,-22],lean:5,mouth:'puff'},5,3],[{lean:-6,hl:[-58,-68],kl:1,el:[-6,4],eyes:'fierce',mouth:'roar',flop:3,sway:4},9,2],[{},6,5]],
    idle:[[(k,u)=>({jig:Math.sin(k*.26)*.7,hl:[-38,-27+Math.sin(k*.26)],hr:[38,-28+Math.sin(k*.26)],hy:-Math.sin(k*.26)*.8}),22,2],[{hl:[-26,-40],el:[-19,2],eyes:'down',nod:-7,hy:1},6,5],
      ...[0,1,2].flatMap(i=>[[{hl:[-13,-42],el:[-22,3],eyes:'down',nod:-9,hy:2,jig:1.6,sway:1},2,1,'in'],[k=>({hl:[-25,-41],el:[-19,2],eyes:'down',nod:-9,hy:2,jig:k%2?-1:1,sway:-1}),4,2]]),
      [{hl:[-26,-40],el:[-19,2],eyes:'shut',nod:-13,hx:-2,hy:3,mouth:'puff'},9,3],[k=>({hl:[-41,-28],eyes:'happy',mouth:'smile',nod:k%6<3?4:-2,hy:k%6<3?-1:1,brow:1}),14,3],[{},9,7]],
    shiko:[[{sq:9,hl:[-33,-19],hr:[32,-19],el:[-12,0],er:[12,0],eyes:'fierce',hy:3,fl:[-31,0],fr:[29,0]},8,5],[UP,7,6],[k=>({...UP,lean:17+Math.sin(k*1.1)*1.1,fl:[-62,47+k*.3],jig:Math.sin(k*1.4)*.5}),10,1],[{...DOWN,jig:3},2,2,'in'],[k=>({...DOWN,sq:11-k*.5,jig:Math.cos(k*1.5)*3*Math.pow(.82,k),sway:Math.cos(k)*6*Math.pow(.8,k)}),14,1],[{},9,7]],
    charge:[[SET,8,6],[k=>({...SET,sq:12+Math.sin(k*.7)*1.6,dx:2+k*.5,jig:Math.sin(k*.7)*.8}),12,1],[{...FLY,dx:-30,y:6},2,1,'in'],[{...FLY,dx:-72,y:3},2,2,'in'],[k=>({...FLY,dx:-76,sx:.84,sq:-3,jig:-Math.cos(k*1.7)*2.4*Math.pow(.78,k),hx:-1,nod:-4,sway:-6,fl:[-12,0],fr:[38,4],eyes:'happy'}),8,1],
      [(k,u)=>({dx:-76+76*u,y:Math.sin(u*3.14)*19,lean:-5+5*u,hl:[-50,-46],hr:[48,-46],kl:1,kr:1,eyes:'wide',mouth:'o',fl:[-18,3],fr:[20,5],flop:u*5,sway:-5}),9,2],[{sq:10,hl:[-46,-18],hr:[44,-18],jig:3,eyes:'shut',hy:3,flop:-4},3,1],[k=>({sq:3*(1-k/8),jig:Math.cos(k*1.4)*2.4*Math.pow(.78,k),sway:Math.cos(k)*4*Math.pow(.8,k),eyes:'proud'}),9,2]],
    hurt:[[HIT,6,1],[{...HIT,dx:3,lean:-4,slice:0,cut:.9,eyes:'shut',mouth:'teeth',nod:-6,hl:[-24,-44],el:[-15,1],hr:[44,-30],kl:1,kr:0,jig:-1.5,flop:0},4,2],[{cut:0,slice:0},4,3]],
    escape:[[HIT,5,1],[{cut:1,slice:0,eyes:'down',nod:-12,hy:3,hx:-2,mouth:'o',hl:[-52,-26],brow:2},11,3],[{cut:1,hl:[-21,-47],el:[-16,4],kl:0,eyes:'wide',mouth:'teeth',nod:3,brow:2},7,3],
      [{cut:1,lean:-26,sq:5,hl:[-34,-22],hr:[24,-20],el:[-9,2],er:[9,4],eyes:'shut',mouth:'pout',nod:-14,hy:6,hx:-5,flop:-3},13,6],[{cut:1,hl:[-21,-47],el:[-16,4],eyes:'shut',mouth:'pout'},4,3],[{cut:1,hat:1,hl:[-21,-47],el:[-16,4],eyes:'wide',mouth:'puff',sq:6,hy:4,jig:1.5},5,1],
      [(k,u)=>({cut:0,hat:1,sq:4,hy:3,face:1-2*u,hl:[-40,-26],eyes:'proud'}),5],[(k,u)=>{const s=Math.sin(k*.75);return({hat:1,sq:4,hy:3,face:-1,dx:122*Math.pow(u,1.25),lean:s*7,fl:[-24,Math.max(0,s)*11],fr:[24,Math.max(0,-s)*11],by:Math.abs(s)*2,hl:[-42+s*5,-24],hr:[42+s*5,-24],eyes:'proud',nod:-s*5,sway:s*5,flop:s*2})},29],[{grow:0,size:.01},1]]
  },{hits:{shiko:33,charge:24},shake:{arrive:36,shiko:27,charge:24},gone:92});
  const M=MONSTERS.melonsumo;M.base=BASE;

  // ---- what flies about
  const JU=['#7a1230','#ee5560','#ffa39a','#ffffff'],LEAF=C.leaf;
  const seed=(p,x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)if(Math.abs(i)+Math.abs(j)<3)p(x+i*c-j*s,y+i*s+j*c,j<0&&i<1?'#6a4a5a':C.ink)};
  const seeds=(p,k,x,y,n,s,sp=3)=>{if(k<0||k>22)return;for(let i=0;i<n;i++){if(k<2&&i%3)continue;const a=2.4+fxRand(i,s)*2.2,v=sp*(.5+fxRand(i,s+1)*.8),t=Math.min(k+1.6+fxRand(i,s+2)*1.5,(v*1.4+Math.sqrt(v*v*2+4*.24*Math.max(1,GY-y)))/.5),X=x+Math.cos(a)*v*t,Y=Math.min(GY+2,y+Math.sin(a)*v*t*.5-v*.5*t+.24*t*t);if(k>17&&i%2)continue;seed(p,X,Y,k<12?k*.8+i:i)}};
  // a sound you can see: three curved lines
  const pon=(p,k,x,y,c=['#ffffff','#fff2b0','#ffd25e'])=>{if(k<0||k>5)return;for(let n=0;n<2;n++){const r=6+k*2.4+n*4;for(let a=130;a<=230;a+=5){if(k>3&&(a/5|0)%2)continue;p(x+Math.cos(rad(a))*r,y+Math.sin(rad(a))*r,c[n+(k>2?1:0)])}}};
  const sliceAt=(p,x,y,a)=>{const w=bossSheet();wedge(w,20,20,20,20,0);const g=w.done(),c=Math.cos(a),s=Math.sin(a);for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){const q=g[Math.round(20-i*s+j*c)][Math.round(20+i*c+j*s)];if(q)p(x+i,y+j,q)}};
  // the ground gets up and runs: a hump of snow with a lip on it
  const hump=(p,x,h,w)=>{for(let i=-w;i<=w;i++){const e=Math.pow(Math.cos(i/w*1.57),.9)*h,top=GY-e+Math.sin(i*1.1+x)*.9;if(e<.5)continue;for(let y=top;y<GY+4;y++)p(x+i,y,y<top+2.4?'#ffffff':i-(y-top)*.35<-w*.28?'#e6f2fd':(i*3+Math.round(y)*5)%17===0?'#ffffff':y<top+h*.45?'#c3daf2':'#93b2de')}for(let i=0;i<6;i++)p(x-w*.4+fxRand(i,Math.round(x))*w,GY-h-2-fxRand(i,Math.round(x)+3)*7,'#ffffff')};
  const vine=(p,x,k)=>{const h=Math.min(9,k*1.3);for(let i=0;i<h;i++)p(x+Math.sin(i*.6)*1.4,GY-i,LEAF[i%3?2:1]);for(const[t,s,b]of[[3,-1,4],[5,1,6]]){const u=cl((k-t)/3)*7;for(let i=0;i<u;i++)for(let j=-Math.sin(i/7*3.1)*2.2;j<=Math.sin(i/7*3.1)*2.2;j++)p(x+s*(i+1),GY-b-i*.4+j,LEAF[j<-.5?3:j<.8?2:1])}
    if(k>7&&k<13){for(const[a,b]of[[0,-2],[-2,0],[2,0],[-1,2],[1,2],[-1,-1],[1,-1]])p(x+a,GY-h-1+b,'#ffd23e');p(x,GY-h-1,'#f28a1e')}};
  BOSS_FX.melonsumo=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=X0;
    if(mv==='arrive'){if(k<15)vine(p,x,k);if(k<3)puff(p,k,x,GY,4);for(const[t,r]of[[12,6],[17,8],[22,10],[27,13]]){for(const s of[-1,1])puff(p,k-t,x+s*(r*2),GY,r*.7,BC.snow,t+s);ring(p,k-t,x,GY+2,r,r*3.4,BC.snow,.2,6)}
      // the runners it has grown on, along the snow
      if(k>=14&&k<40){const L=Math.min(48,(k-14)*4);for(const s of[-1,1])for(let i=0;i<L;i++){const X=x+s*(20+i),Y=GY+2+Math.sin(i*.3)*1.4;if(k>35&&(i+k)%2)continue;p(X,Y,LEAF[1]);p(X,Y+1,LEAF[0]);if(i%13===6)for(let q=0;q<5;q++)for(let j=0;j<4-Math.abs(q-2);j++)p(X-2+q,Y-1-j,LEAF[j>1?3:2])}}
      star(p,k-36,x,GY-34,24,['#2b8a4a','#c0f07c','#f0ffc0','#ffffff']);bits(p,k-36,x,GY-34,34,LEAF,{sp:5,up:2.4,seed:4,life:14});for(const s of[-1,1])puff(p,k-40,x+s*28,GY,12,BC.snow,s+4);ring(p,k-40,x,GY+2,26,84,BC.snow,.22,10);
      // salt: a whole handful, high and wide
      for(let i=0;i<90;i++){const u=k-48-fxRand(i,8)*2;if(u<0||u>17)continue;const a=2.5+fxRand(i,5)*1.25,v=4+fxRand(i,6)*4.4,X=x-52+Math.cos(a)*v*u*.8,Y=GY-70+Math.sin(a)*v*u*.42-3*Math.min(u,4)*.5+u*u*.3;if(Y>GY+3)continue;p(X,Y,'#ffffff');if(i%3===0){p(X+1,Y,'#ffffff');p(X,Y+1,'#cfe0f6')}if(i%9===0&&u%4<2){p(X-1,Y,'#fff2b0');p(X+2,Y,'#fff2b0');p(X,Y-1,'#fff2b0')}}}
    if(mv==='idle'){const q=k%M.len;for(const t of[29,35,41])pon(p,q-t,x-20,GY-44);if(q>=54&&q<61)glint(p,q-54,x-22,GY-52,4)}
    if(mv==='shiko'){puff(p,k-9,x-30,GY,7);
      if(k>=15&&k<25)for(let i=0;i<14;i++){const u=(k*.12+i/14)%1,a=i*2.4,r=34*(1-u)+4;for(let q=0;q<3;q++)p(x-62+Math.cos(a)*(r+q),GY-50+Math.sin(a)*(r+q),'#ffffff')}
      if(k===25||k===26)for(let i=0;i<6;i++)for(let q=0;q<26;q++)p(x-66+i*5,GY-60+q+(k-25)*22,q>12?'#ffffff':'#d8ecfa');
      const s=k-27;for(const d of[-1,1])puff(p,s,x-38+d*17,GY,15,BC.snow,d+3);puff(p,s-1,x+34,GY,9,BC.snow,9);star(p,s,x-40,GY-6,24,BC.snow,0);ring(p,s,x-34,GY+2,14,100,BC.snow,.2,11);bits(p,s,x-36,GY-6,36,BC.snow,{sp:5,up:3.6,seed:6,life:15});
      if(s>=0&&s<13){const e=s<7?1:1-(s-6)/7;for(const[lag,h]of[[3.4,9],[1.8,15],[0,23]]){const X=x-54-(s-lag)*11;if(s-lag>=0&&X>-20)hump(p,X,h*Math.min(1,(s-lag+1)/3)*e,12+h*.35)}}
      star(p,k-33,HX+12,GY-22,19,BC.snow);bits(p,k-33,HX+6,GY-12,26,BC.snow,{sp:4,up:4,seed:9,life:15});for(let i=0;i<4;i++)puff(p,k-33-i,HX+22-i*15,GY,11,BC.snow,i+12)}
    if(mv==='charge'){if(k>=9&&k<20){const u=(k-9)%6;for(const d of[0,1])for(let i=0;i<9;i++){const X=x-37-u*4-fxRand(i,d)*7,Y=GY-34+d*3+u*(d?1.4:-.2)+fxRand(i,d+4)*5;if(fxRand(i,k)>u*.16){p(X,Y,'#ffffff');p(X+1,Y,'#d8ecfa');p(X,Y+1,'#d8ecfa')}}for(let i=0;i<3;i++)puff(p,(k+i*3)%8,x+34+i*6,GY,6,BC.snow,i+k)}
      if(k>=20&&k<25)for(let i=0;i<10;i++){const y=GY-70+i*7,l=26+fxRand(i,k)*34;for(let q=0;q<l;q++)p(x+34-(k-20)*18+q,y,q<l*.4?'#ffffff':'#c4e8c0')}
      for(let i=0;i<6;i++)puff(p,k-20-i*.7,x+26-i*17,GY,12-i,BC.snow,i);
      const s=k-24;star(p,s,HX+6,GY-34,26,['#2b8a4a','#ffd25e','#fff2b0','#ffffff']);ring(p,s,HX+8,GY-34,8,40,['#2b8a4a','#c0f07c','#f0ffc0','#ffffff'],.95,7);bits(p,s,HX+8,GY-34,28,LEAF,{sp:5,up:1.6,seed:3,life:14});seeds(p,s,HX+22,GY-40,9,4,3.4);for(let i=0;i<3;i++)puff(p,s,HX+30-i*16,GY,12,BC.snow,i+20);
      const l=k-41;for(const d of[-1,1])puff(p,l,x+d*28,GY,14,BC.snow,d+30);ring(p,l,x,GY+2,24,84,BC.snow,.22,9);bits(p,l,x,GY-4,20,BC.snow,{sp:4,up:2.6,seed:14})}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<24){star(p,k,x-22,GY-50,15,JU);bits(p,k,x-24,GY-50,26,JU,{sp:3.8,up:2,seed:5,life:12});seeds(p,k,x-26,GY-52,12,2);
      if(mv==='stun'&&k>5&&k<24)for(let i=0;i<4;i++){const a=k*.36+i*1.57;seed(p,x-2+Math.cos(a)*21,GY-88+Math.sin(a)*4,a)}}
    if(mv==='escape'){ // the slice that came out for good: he leaves it behind. It would be rude not to
      const u=k-4;if(u>=0){const f=Math.min(1,u/11),X=x-40-f*20,Y=u<11?GY-66-Math.sin(f*2.6)*16+f*f*60:GY-7;sliceAt(p,X,Y,u<11?-u*.57+6.27:0);puff(p,u-11,X,GY,7);if(k>70)glint(p,(k-70)%14,X-6,Y-6,3)}
      // the cushions
      for(let i=0;i<17;i++){const t=24+i*2.3-(i%3),v=k-t;if(v<0)continue;const tx=i===6?x-7:x-62+((i*47)%130),gy=GY+1+(i%4)*2.4,T=11,sx=i%2?230:-34;if(i===6)continue;if(v<T){const f=v/T;cushion(p,mix(sx,tx,f),mix(10,gy,f*f)-Math.sin(f*3.14)*22,v*.7*(i%2?-1:1),.55+.4*Math.abs(Math.cos(v*.6)),i)}else{cushion(p,tx+(v<T+3?(i%2?-1:1)*(v-T):(i%2?-3:3)),gy-(v<T+3?Math.sin((v-T)/3*3.1)*3:0),i%2?.15:-.12,.42,i);puff(p,v-T,tx,gy,5,BC.snow,i)}}
      const h=k-34;if(h>=0&&h<11){const f=h/11;cushion(p,mix(222,x-8,f),mix(-8,GY-88,f)-Math.sin(f*3.14)*14,-h*.7,.7-f*.25,0)}
      for(let i=0;i<5;i++)puff(p,k-54-i*5,x-10+i*18,GY,7,BC.snow,i+40)}
  };
  M.len=M.moves.idle.reduce((a,q)=>a+q[1],0);
}
