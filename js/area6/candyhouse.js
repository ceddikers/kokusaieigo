'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The walking sweet house: a gingerbread cottage on two enormous candy-cane bird legs. It thinks like a hen: it scratches, it broods,
// and when it is cross it sits on people. A little old gingerbread lady lives inside and has never noticed that her house walks.
{
  const C={bisc:['#a45c2c','#d6904a','#f4c07c','#ffe2ae'],ginger:['#5a2a24','#96522c','#c8803e','#ecb068'],side:['#3e1e2a','#6a3428','#925230','#b47040'],icing:['#8f93c4','#ccd2ee','#f6f7ff','#ffffff'],pink:['#7e2858','#c04a7e','#ee80a2','#ffbccc'],
    red:['#7a1c34','#c82f44','#f05a60','#ffa092'],white:['#a4a2c8','#d8daf0','#ffffff','#ffffff'],liq:['#120c1c','#241a34','#3e3058','#76649a'],glow:['#c87820','#ffbe42','#ffe486','#fffbe0'],choc:['#2a1420','#4c2628','#74402e','#a4683e'],
    mint:['#1c5a4c','#2f9470','#62cc98','#b8f2cc'],lemon:['#9a6010','#e0a424','#ffd84e','#fff4a8'],blue:['#234a90','#3f7ed0','#7ab6f4','#cfe9ff'],grape:['#4a2474','#7c44b4','#b07ae4','#e0c0ff'],ink:'#1a0e1c',mouth:'#3c0c28',tongue:['#7e1a34','#c8364c','#f0646c','#ff9c98'],hair:['#8f93c4','#ccd2ee','#f6f7ff','#ffffff'],shawl:['#3c2470','#6440a8','#9068d4','#c4a4f4']};
  const SWEET=[C.red,C.mint,C.lemon,C.blue,C.grape,C.pink],mod=(a,n)=>((a%n)+n)%n,OX=100,OY=94;
  const lit=(nx,ny)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-nx*nx-ny*ny));return l>.8?3:l>.3?2:l>-.12?1:0};
  // a round-shaded rod through some points; col(tone, how far along, across)
  function rod(T,pts,w0,w1,col,sep){const w=Math.max(w0,w1)/2+1,L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const all=L[L.length-1]||1,o=[],xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
    for(let y=Math.floor(Math.min(...ys)-w);y<=Math.max(...ys)+w;y++)for(let x=Math.floor(Math.min(...xs)-w);x<=Math.max(...xs)+w;x++){let b=null,bd=9;
      for(let i=0;i<pts.length-1;i++){const a=pts[i],c=pts[i+1],dx=c[0]-a[0],dy=c[1]-a[1],l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l2)),ex=x-a[0]-dx*t,ey=y-a[1]-dy*t,s=L[i]+Math.sqrt(l2)*t,r=(w0+(w1-w0)*s/all)/2,d=Math.hypot(ex,ey)/r;if(d<bd){bd=d;b=[ex/r,ey/r,s,(ex*dy-ey*dx)/Math.sqrt(l2)]}}
      if(bd<=1)o.push([x,y,typeof col==='function'?col(lit(b[0],b[1]),b[2],b[3]):col[lit(b[0],b[1])]])}
    return T.part(o,sep)}
  const cane=(n=7,off=0)=>(t,s,d)=>mod(s+d*.9+off,n)<n/2?C.red[t]:C.white[t];
  // copy a sheet, its (OX,OY) to (x,y): sheared by lean, squashed, turned
  function put(S,H,x,y,o={}){const{a=0,sx=1,sy=1,lean=0,R=66,sep=1,ox=OX,oy=OY}=o,r=rad(a),c=Math.cos(r),s=Math.sin(r),l=[];x=Math.round(x);y=Math.round(y);
    for(let j=-92;j<=30;j++)for(let i=-R;i<=R;i++){const u=i-Math.round(lean*-j/60),X=Math.round(ox+(u*c+j*s)/sx),Y=Math.round(oy+(-u*s+j*c)/sy),q=H.g[Y]&&H.g[Y][X];if(q)l.push([x+i,y+j,q])}return S.part(l,sep)}
  const crumb=(a,b,t,R)=>{const n=mod(Math.round(a)*7+Math.round(b)*13,31);return R[n===4&&t>0?t-1:n===9&&t<3?t+1:t]};
  // a sweet stuck on with icing
  function drop(T,x,y,r,R){T.blob([[x,y,r,r,R]],1);T.part([[x-r*.4,y-r*.5,'#ffffff']]);return T}
  function mint(T,x,y,r,turn=0){const o=[];for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d>r+.2)continue;const a=Math.atan2(j,i)+d*.28+turn,t=lit(i/r*.9,j/r*.9);o.push([x+i,y+j,mod(a,TAU_/3)<TAU_/6?C.red[t]:C.white[t]])}return T.part(o,1)}

  // ---- the front wall, with the face in it. u across (0 = the middle of the front), h up from the floor
  const FR=26,EAVE=27,TOP=50,DEEP=[28,-6],FX0=-14; // half the front, wall height, gable height, the way the side runs
  const inFront=(u,h)=>h>=0&&Math.abs(u)<=FR&&(h<=EAVE||Math.abs(u)<=FR*(TOP-h)/(TOP-EAVE));
  function face(T,eyes,mouth,tongue,wink,look){
    const x=OX+FX0,y=OY,k={k:C.ink,w:'#ffffff',y:C.glow[2],Y:C.glow[3],o:C.glow[1],d:'#2a2c5c',D:'#3e4684',c:C.choc[1],C:C.choc[2],b:C.choc[3]};
    // eyes: two windows, their frames piped on in icing. The shutters are the lids
    [[-14,0],[11,1]].forEach(([dx,n])=>{const ex=x+dx,ey=y-26-(n?1:0),e=wink===n+1?'shut':wink?'wide':eyes,o=[];
      for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const m=Math.max(Math.abs(i),Math.abs(j)),cut=Math.abs(i)+Math.abs(j)>12;if(cut)continue;
        if(m>=6||Math.abs(i)+Math.abs(j)>10){o.push([ex+i,ey+j,C.icing[j<-5?3:i>5||j>5?1:2]]);continue}
        if(e==='dark')o.push([ex+i,ey+j,i===0||j===0?C.choc[1]:(i-j===3||i-j===4)?k.D:k.d]);
        else o.push([ex+i,ey+j,i+j<-4?k.Y:i+j<4?k.y:k.o])}
      T.part(o,1);
      const px=ex-3+(look||0),py=ey;
      if(e==='on')T.map(['.kkk.','kkkkk','kwkkk','kkkkk','kkkkk','.kkk.'],k,px-2,py-2).part([[px-1,py-1,'#ffffff'],[px-1,py,'#ffffff'],[px,py-1,'#ffffff']]);
      else if(e==='wide')T.map(['.kk.','kwkk','kkkk','.kk.'],k,px-1,py-1);
      else if(e==='glare'){T.map(['kkkkk','kwkkk','kkkkk','.kkk.'],k,px-2,py-1);const l=[];for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)if(j<(n?-1-i*.5:-1+i*.5))l.push([ex+i,ey+j,C.choc[mod(j,3)===0?1:2]]);T.part(l,1)}
      else if(e==='shut'){const l=[];for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)l.push([ex+i,ey+j,i===0?C.choc[0]:mod(j,3)===0?C.choc[1]:C.choc[i<-2?3:2]]);T.part(l).part([[ex-2,ey,C.lemon[2]],[ex+2,ey,C.lemon[2]]])}
      else if(e==='sleepy'){T.map(['kkkkk','.kkk.'],k,px-2,py+2);const l=[];for(let j=-5;j<=1;j++)for(let i=-5;i<=5;i++)l.push([ex+i,ey+j,mod(j,3)===0?C.choc[1]:C.choc[i<-2?3:2]]);T.part(l,1)}
      else if(e==='happy')T.map(['..kkk..','.kkkkk.','kk...kk','k.....k'],k,ex-3,ey-2);
      else if(e==='hurt')T.map(n?['....kk','..kk..','kk....','..kk..','....kk']:['kk....','..kk..','....kk','..kk..','kk....'],k,ex-3,ey-2);
      // a blob of icing on the sill
      T.part([-5,-3,0,2,5].flatMap(i=>[[ex+i,ey+8,C.icing[2]],[ex+i+1,ey+8,C.icing[2]],...(i%2?[[ex+i,ey+9,C.icing[1]]]:[])]),0)});
    // nose: a peppermint
    mint(T,x-3,y-19,3);
    // mouth: a liquorice door in a frame of twisted sugar. Open, it is all icing teeth and strawberry-lace tongue
    const W=9,H=16,arch=(i,j,w)=>Math.abs(i)<=w&&(j>=-H+w||Math.hypot(i,j+H-w)<=w+.3),o=[],mx=x-3;
    for(let j=-H-2;j<=0;j++)for(let i=-W-2;i<=W+2;i++){if(!arch(i,j,W+2))continue;
      if(!arch(i,j,W)){o.push([mx+i,y+j,mod(Math.atan2(j+6,i)*7+(j>-8?j*.5:0),3)<1.5?C.red[i<0?2:1]:C.white[i<0?2:1]]);continue}
      const gap=mouth*H;if(j<-H+gap+0&&mouth>0){const v=j+H,tooth=v<3.4+Math.abs(mod(i+1,5)-2)*-.9&&v>=0;o.push([mx+i,y+j,tooth?C.icing[v<1?3:2]:C.mouth])}
      else{const s=mod(i+30+Math.floor(j/2)*(mod(i,6)<3?1:-1),3);o.push([mx+i,y+j,mod(i,6)===0?C.liq[0]:s<1?C.liq[3]:s<2?C.liq[2]:C.liq[1]])}}
    T.part(o,1);if(mouth<.4)T.blob([[mx+5,y-7,1.7,1.7,C.lemon]],1);
    if(mouth>=.4){const L=[[mx+1,y-4],[mx-2,y-1],[mx-4-tongue*.5,y+2+tongue*.35],[mx-5-tongue,y+3+tongue*.2]];rod(T,tongue>0?L:[[mx+3,y-3],[mx-3,y-2]],7,tongue>0?6:5,(t,s,d)=>Math.abs(d)<.7?C.tongue[0]:C.tongue[t],1)}
    return T}
  function walls(eyes,mouth,tongue,wink,look,heap,front=1,side=1){
    const T=bossSheet(),x=OX+FX0,y=OY;
    // what is inside, when the lid is off
    if(heap>0){const o=[];pxPoly(T,[[x+4,y-46],[x+FR,y-EAVE],[x+FR+DEEP[0],y-EAVE+DEEP[1]],[x+4+DEEP[0],y-46+DEEP[1]]],C.mouth,1);
      for(let i=0;i<26;i++){const q=fxRand(i,3),X=x+6+fxRand(i,1)*46,Y=y-EAVE-4-fxRand(i,2)*9*heap-Math.sin((X-x-6)/46*3.14)*7*heap;(i%4===0?mint:drop)(T,X,Y,2.6+q*1.4,i%4===0?0:SWEET[i%6])}}
    if(side){pxPoly(T,[[x+FR,y],[x+FR+DEEP[0],y+DEEP[1]],[x+FR+DEEP[0],y-EAVE+DEEP[1]],[x+FR,y-EAVE]],(a,b)=>{const u=(a-x-FR)/DEEP[0],v=y+DEEP[1]*u-b;return crumb(a,b,v<2?0:v>EAVE-5?0:u<.5?2:1,C.side)},1);
      // a round window at the side, and a row of gumdrops
      const wx=x+FR+14,wy=y-18;T.blob([[wx,wy,5.6,6.4,C.icing]],1).blob([[wx+.4,wy,3.8,4.6,C.glow]],0).part([-4,-3,-2,-1,0,1,2,3,4].flatMap(i=>[[wx,wy+i,C.icing[1]],[wx+i*.8,wy-i*.12,C.icing[1]]]));
      for(let i=0;i<4;i++)drop(T,x+FR+5+i*7,y-2+DEEP[1]*(5+i*7)/28-1,2.5,SWEET[(i+1)%6])}
    if(front){const o=[];for(let h=0;h<=TOP;h++)for(let u=-FR;u<=FR;u++)if(inFront(u,h))o.push([x+u,y-h,crumb(u,h,h<2?1:u<-FR*.45||h>TOP-9?3:u>FR*.62?1:2,C.ginger)]);T.part(o,1);
      // piping: a wavy line under the gable, dots, a heart-shaped biscuit at the top
      for(let u=-FR+2;u<=FR-2;u++)T.part([[x+u,y-37+Math.sin(u*.8)*1.2-(FR-Math.abs(u))*.0,Math.abs(u)<(TOP-37)*FR/(TOP-EAVE)-1?C.icing[2]:null]]);
      T.map(['.rr.rr.','rRRrrrr','rRrrrrr','.rrrrr.','..rrr..','...r...'],{r:C.red[1],R:C.red[3]},x-3,y-45,1);
      face(T,eyes,mouth,tongue,wink,look);
      for(let i=0;i<6;i++)if(i<1||i>3)drop(T,x-FR+4+i*8.8,y-2.5,2.8,SWEET[(i*2+1)%6]);
      rod(T,[[x-FR,y],[x-FR,y-EAVE+1]],5,5,cane(8),1)}
    if(side)rod(T,[[x+FR,y],[x+FR,y-EAVE+1]],5,5,cane(8,3),1);
    return T}
  function roofOf(chim,swell,smoke){
    const T=bossSheet(),x=OX+FX0,y=OY,rf=[x,y-TOP-4],rb=[x+DEEP[0],y-TOP-4+DEEP[1]],ef=[x+FR+6,y-EAVE+3],eb=[x+FR+6+DEEP[0],y-EAVE+3+DEEP[1]];
    // the chimney: wafers, with a collar of cream. It can point where it likes
    // the slope: rows of pink biscuit tiles
    pxPoly(T,[rf,rb,eb,ef],(a,b)=>{const u=(b-rf[1]-(a-rf[0])*DEEP[1]/DEEP[0])/(ef[1]-rf[1]+.001-(ef[0]-rf[0])*DEEP[1]/DEEP[0]),row=Math.floor(u*6),v=u*6-row,c=mod((a-rf[0]-u*32)+(row%2)*4,8)-4,edge=v>.62+Math.abs(c)*.09;return edge?C.pink[0]:C.pink[v<.25?3:Math.abs(c)<2&&v<.5?2:row>4?1:v>.5?1:2]},1);
    // icing along the ridge, running down the tiles
    const o=[];for(let i=-3;i<=DEEP[0]+3;i++){const q=Math.floor((i+3)/7),c=mod(i+3,7)-3,l=3+[6,3,8,4,7][mod(q,5)]*Math.sqrt(Math.max(0,1-c*c/12));for(let j=-3;j<l;j++)o.push([rf[0]+i+Math.max(0,j)*.6,rf[1]+i*DEEP[1]/DEEP[0]+j,C.icing[j<-1?3:c>1||j>l-2?1:2]],[rf[0]+i+1+Math.max(0,j)*.6,rf[1]+i*DEEP[1]/DEEP[0]+j,C.icing[j<-1?3:c>1||j>l-2?1:2]])}T.part(o,1);
    for(const[i,r]of[[5,0],[14,2],[23,4]])drop(T,rf[0]+i+4,rf[1]+i*-.21-3,3,SWEET[r]);
    // the thick edge of icing over the front, dripping, with sweets pressed into it
    const L=[[x-FR-7,y-EAVE+5],[x,y-TOP-5],[x+FR+6,y-EAVE+3]];rod(T,L,8,8,(t,s,d)=>C.icing[t],1);
    for(const[u,l]of[[-26,5],[-21,3],[-15,6],[-9,4],[8,4],[14,7],[20,4],[25,5]]){const Y=y-TOP-5+Math.abs(u)*(TOP-EAVE+9)/(FR+7);rod(T,[[x+u,Y+1],[x+u,Y+3+l]],4,3.4,C.icing,0)}
    for(let i=0;i<4;i++){const u=.16+i*.24;drop(T,L[0][0]+(L[1][0]-L[0][0])*u,L[0][1]+(L[1][1]-L[0][1])*u-1,3,SWEET[i]);drop(T,L[2][0]+(L[1][0]-L[2][0])*u,L[2][1]+(L[1][1]-L[2][1])*u-1,3,SWEET[(i+3)%6])}
    mint(T,x,y-TOP-8,5,.5);
    put(T,pxChim(swell),x+21,y-44,{a:chim,R:32,ox:100,oy:80});
    return T}
  function pxChim(swell){const T=bossSheet(),w=6.5+swell*2.4,h=19;const o=[];for(let j=0;j<=h;j++){const k=w+(j>h-9?swell*2*Math.sin((j-h+9)/9*3.14):0);for(let i=-k;i<=k;i++){const br=mod(j,5)===0||mod(i+(mod(Math.floor(j/5),2)?3:0),7)<1,t=i<-k*.4?3:i<k*.35?2:1;o.push([100+i,80-j,br?C.choc[1]:C.choc[t]])}}T.part(o,1);
    rod(T,[[100-w-1,80-h],[100+w+1,80-h]],6,6,C.icing,1);rod(T,[[100-w+2,80-h],[100-w+2,80-h+5]],3,3,C.icing,0);rod(T,[[100+w-3,80-h],[100+w-3,80-h+7]],3,3,C.icing,0);T.blob([[100,80-h-2,w-2,1.8,[C.ink,C.ink,C.mouth,C.mouth]]],0);return T}

  // ---- legs: sugar bloomers, then a long striped shank with the knee going backwards, and a hen's foot
  function leg(T,hx,hy,fx,fy,toe=0){
    const L1=14,L2=19,dx=fx-hx,dy=fy-4-hy,d=Math.max(5,Math.min(L1+L2-.5,Math.hypot(dx,dy))),a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d)))),kx=hx+Math.cos(a-b)*L1,ky=hy+Math.sin(a-b)*L1;
    rod(T,[[kx,ky],[fx,fy-4]],6.6,5.6,cane(7),1);T.blob([[kx,ky,4.4,4.4,C.red]],1);
    rod(T,[[hx,hy],[kx,ky]],11,6,C.icing,1);
    const r=rad(toe),c=Math.cos(r),s=Math.sin(r),q=(u,v)=>[fx+u*c-v*s,fy-4+u*s+v*c];
    // three long toes fanned out, and the spur behind
    rod(T,[q(0,0),q(5,-1.5),q(9,.6)],3.4,2.6,C.red,1);rod(T,[q(1,0),q(4,2),q(6,4.6)],4,3,C.red,1);rod(T,[q(0,0),q(-7,-2.4),q(-15,1.4)],4,3,C.red,1);rod(T,[q(0,0),q(-3,2),q(-7,4.8)],4.2,3.2,C.red,1);
    T.part([[-16,1],[-17,2],[-16,2],[-8,5],[-9,5],[-8,4],[7,5],[8,5],[7,4],[10,1],[11,2],[10,2]].map(([u,v])=>[...q(u,v),C.white[2]]),0);return T}

  // ---- the old lady, and her chair
  function granny(T,x,g,o={}){const{sit=0,ph=0,look=-1,eyes='on',arms=0}=o,f=look<0?-1:1,by=sit?g-13:g-12-Math.abs(Math.sin(ph))*2;
    if(!sit)for(const s of[0,3.14]){const w=Math.sin(ph+s)*7,l=Math.max(0,Math.cos(ph+s))*4;rod(T,[[x,by+3],[x+w,g-2-l]],5,5,C.bisc,1);T.part([[x+w-1,g-1-l,C.icing[2]],[x+w,g-1-l,C.icing[2]],[x+w+1,g-1-l,C.icing[2]]])}
    else for(const s of[-3,3])rod(T,[[x+s,by+3],[x+s-6,by+5],[x+s-7,g-2]],5,4.6,C.bisc,1);
    // skirt, shawl
    T.blob([[x,by+1,8,6.5,C.pink],[x,by-6,6.6,6,C.shawl,1]],1,(a,b,t)=>b>by+4?C.icing[Math.max(1,t)]:null).part([[x-f*-1,by-4,C.lemon[2]],[x,by-4,C.lemon[3]]]);
    if(arms===2)for(const s of[-1,1])rod(T,[[x+s*6,by-7],[x+s*9,by-14],[x+s*8,by-21]],4.4,4.4,C.bisc,1);
    else if(arms===1){for(const s of[-1,1])rod(T,[[x+s*5,by-6],[x+s*7,by-1],[x+s*2-3,by-1+Math.sin(ph*3+s)*1.5]],4,4,C.bisc,1)}
    // head: icing curls and a bun, round glasses
    const hy=by-16;T.blob([[x+f*-5,hy-6,4,4,C.hair]],1).blob([[x,hy,7.6,7,C.bisc]],1,(a,b,t)=>crumb(a,b,t,C.bisc)).blob([[x-5,hy-4,3.4,3,C.hair],[x,hy-6,4,3.2,C.hair],[x+5,hy-4,3.4,3,C.hair]],1);
    const ex=x+f*2;for(const s of[-3,3]){const X=ex+s;T.part([[X-1,hy-1,C.icing[2]],[X,hy-2,C.icing[2]],[X+1,hy-1,C.icing[2]],[X,hy+2,C.icing[2]],[X-1,hy+1,C.icing[2]],[X+1,hy+1,C.icing[2]],[X-2,hy,C.icing[2]],[X+2,hy,C.icing[2]]]);T.part(eyes==='shut'?[[X-1,hy,C.ink],[X,hy,C.ink],[X+1,hy,C.ink]]:eyes==='wide'?[[X,hy,C.ink],[X-1,hy,'#ffffff'],[X+1,hy,'#ffffff'],[X,hy+1,C.ink]]:[[X+f*.6,hy,C.ink],[X+f*.6,hy+1,C.ink]])}
    T.part([[-6,-1],[-6,1],[-5,4],[-3,6],[0,6],[3,6],[5,4],[6,1],[6,-1]].map(([a,b])=>[x+a,hy+b,C.icing[2]])).part([[ex-4,hy+3,C.red[2]],[ex+4,hy+3,C.red[2]]]);if(eyes==='wide')T.part([[ex,hy+4,C.mouth],[ex+1,hy+4,C.mouth],[ex,hy+5,C.mouth],[ex+1,hy+5,C.mouth]]);else T.part([[ex-1,hy+4,C.icing[2]],[ex,hy+5,C.icing[2]],[ex+1,hy+5,C.icing[2]],[ex+2,hy+4,C.icing[2]]]);
    return T}
  const chairOf=(T,x,g)=>{T.blob([[x+6,g-17,8.5,10,C.mint],[x+1,g-14,4,7,C.mint,-1]],1,(a,b,t)=>mod(a-x+b,6)===0&&mod(b-a+x,6)===0?C.icing[2]:null);T.blob([[x,g-7,12,5,C.mint],[x-9,g-10,3.4,5,C.mint,2],[x+13,g-11,3.4,6,C.mint,2]],1);for(const s of[-9,12])T.part([[x+s,g-2,C.choc[2]],[x+s+1,g-2,C.choc[1]],[x+s,g-1,C.choc[2]],[x+s+1,g-1,C.choc[1]]]);return T};
  // the front door in its frame, its foot at (x,g), turned a
  function door(T,x,g,a=0,peep=0){const D=bossSheet(),W=9,H=17;const o=[];for(let j=-H-2;j<=0;j++)for(let i=-W-2;i<=W+2;i++){const ar=w=>Math.abs(i)<=w&&(j>=-H+w||Math.hypot(i,j+H-w)<=w+.3);if(!ar(W+2))continue;if(!ar(W)){o.push([OX+i,OY+j,mod(Math.atan2(j+6,i)*7+(j>-8?j*.5:0),3)<1.5?C.red[i<0?2:1]:C.white[i<0?2:1]]);continue}
    if(peep&&i>-W+peep*14)continue;const s=mod(i+30+Math.floor(j/2)*(mod(i,6)<3?1:-1),3);o.push([OX+i,OY+j,mod(i,6)===0?C.liq[0]:s<1?C.liq[3]:s<2?C.liq[2]:C.liq[1]])}
    D.part(o,1).blob([[OX+5-peep*10,OY-7,1.7,1.7,C.lemon]],1);return put(T,D,x,g,{a,R:30})}

  // ---- the whole house. F = how high the floor is off the snow
  function draw(p){
    const{F=27,x=0,lean=0,a=0,sx=1,sy=1,eyes='on',look=0,wink=0,mouth=0,tongue=0,roof=0,ra=0,rx=0,chim=0,swell=0,heap=0,fl=[-20,0],fr=[12,0],tl=0,tr=0,drip=-1,noroof=0,wreck=0,fw=0,sw=0,bw=0,gp=0,gx=0,gph=0,look2=-1,dead=0,off=0}=p,S=bossSheet();
    if(off)return S.done();
    const X=Math.round(BX-2+x),fy=Math.round(BG_-F);
    if(wreck)return ruin(S,X,p);
    const hip=(d)=>[X+d+(lean*.05),fy+(F<8?-6:1)];
    if(F>5){leg(S,...hip(13),X+fr[0],BG_-fr[1],tr);leg(S,...hip(-15),X+fl[0],BG_-fl[1],tl)}
    const W=walls(eyes,mouth,tongue,wink,look,heap);
    put(S,W,X,fy,{a,sx,sy,lean});
    // the floor: a thick plank of chocolate
    if(!noroof){const R=roofOf(chim,swell);
      const r=rad(a),h=roof;put(S,R,X+rx+h*Math.sin(r),fy-h*Math.cos(r),{a:a+ra,sx,sy,lean});}
    if(drip>=0){const dx=X-17+lean*.6,dy=fy-22;if(drip<1)rod(S,[[dx,dy-2],[dx,dy+drip*7]],3,2+drip*2.6,C.icing,1)}
    return clipGround(S).done()}
  // the walls fall down one after another; she goes on knitting for quite a while
  function ruin(S,X,p){
    const{fw=0,sw=0,bw=0,gp=0,gx=0,gph=0,look2=-1,dead=0,F=0}=p,X0=BX-2,x=X0+FX0,G0=BG_-3,G=G0-F,sn=Math.sin,cs=Math.cos,FL=.27,gone=(a,b)=>dead>0&&fxRand(Math.floor(a/3)*31+Math.floor(b/2),7)<dead;
    // the back wall, papered in stripes, with a picture
    if(dead<1){const o=[],s=sn(bw),c=cs(bw),den=c+FL*s;for(let y=0;y<=G0+2;y++)for(let i=70;i<200;i++){const h=(G0+DEEP[1]-y)/den,u=i-(x+DEEP[0])-h*.35*s;if(h<0||!inFront(u,h)||gone(i,y))continue;o.push([i,y,Math.abs(u)>FR-2||h<2?C.ginger[1]:h>EAVE+3?crumb(u,h,1,C.ginger):mod(u,8)<4?C.pink[1]:C.pink[bw>.3?1:2]])}S.part(o,1);
      if(bw<.2)S.map(['yyyyyyyyy','yWWWWWWWy','yWgWWrWWy','yWWWWWWWy','yyyyyyyyy'],{y:C.lemon[1],W:C.icing[2],g:C.mint[2],r:C.red[2]},x+DEEP[0]-16,G0-29,1)}
    if(F>5){leg(S,X+13,G+3,X+(p.fr||[12,0])[0],BG_-(p.fr||[12,0])[1]);leg(S,X-15,G+3,X+(p.fl||[-20,0])[0],BG_-(p.fl||[-20,0])[1])}
    // the floor, a slab of chocolate, with her chair on it
    {const a=X+FX0;pxPoly(S,[[a-FR,G],[a+FR,G],[a+FR+DEEP[0],G+DEEP[1]],[a-FR+DEEP[0],G+DEEP[1]]],(m,n)=>C.choc[mod(m-(G-n)*4.6,9)<1||Math.round(n)===Math.round(G-3)?1:2],1);pxPoly(S,[[a-FR,G],[a+FR,G],[a+FR+DEEP[0],G+DEEP[1]],[a+FR+DEEP[0],G+DEEP[1]+4],[a+FR,G+4],[a-FR,G+4]],(m,n)=>C.choc[m>a+FR?0:1],1)}
    // the side wall
    if(dead<1){const s=sn(sw),c=cs(sw),q=-c+.16*s,det=28*q+4.2*s,o=[];for(let y=0;y<112;y++)for(let i=90;i<200;i++){const X1=i-x-FR,Y1=y-G0,v=(X1*q-.7*s*Y1)/det,h=(28*Y1+6*X1)/det;if(v<0||v>1||h<0||h>EAVE||gone(i,y))continue;o.push([i,y,v<.06||v>.94||h<2||h>EAVE-2?C.side[1]:Math.hypot((v-.5)*28,(h-18)*.9)<4.4?(sw>1.2?C.icing[1]:C.glow[2]):crumb(v*28,h,sw>.7?3:1,C.side)])}S.part(o,1)}
    chairOf(S,X+8,G-1);if(gp<1.5)granny(S,X+4,G-3,{sit:1,ph:gph,look:look2,eyes:p.geyes||'on',arms:1});
    // the front wall comes down on the snow; its door stays standing
    if(dead<1){const s=sn(fw),c=cs(fw),den=c-FL*s,o=[],W=den>0?walls('hurt',0,0,0,0,0,1,0):null,flat=Math.abs(den)<.06;
      if(!flat)for(let y=0;y<112;y++)for(let i=50;i<200;i++){const h=(G0+2-y)/den,u=i-x+h*.35*s;if(h<0||!inFront(u,h)||gone(i,y))continue;if(Math.abs(u+3)<=9&&h<17&&fw>.02)continue;
        o.push([i,y,den<0?(Math.abs(u)>FR-2||h>EAVE&&Math.abs(u)>FR*(TOP-h)/(TOP-EAVE)-2?C.ginger[1]:Math.max(Math.abs(Math.abs(u+1.5)-12.5),Math.abs(h-26))<6?C.choc[1]:mod(u,8)<4?C.pink[2]:C.pink[1]):(W.g[Math.round(OY-h)]||[])[Math.round(OX+FX0+u)]||C.ginger[2]])}
      else for(let i=-FR;i<=FR;i++)o.push([x+i-16,G0+1,C.ginger[2]],[x+i-16,G0+2,C.ginger[1]]);S.part(o,1)}
    if(gp<3)door(S,x-3,G0+3,0);
    if(gp>=1.5){const rx=X0+gx;if(gp>=3){const dy=BG_-44-Math.abs(sn(gph))*2;granny(S,rx,BG_-1,{ph:gph,look:1,eyes:'wide',arms:2});
        rod(S,[[rx-13,dy+2-sn(gph)],[rx+14,dy-1+sn(gph)]],7,7,(t,q,d)=>q<3||q>24?cane(4)(t,q,d):Math.abs(d)>2?C.liq[0]:C.liq[mod(q,5)<2?3:2],1);S.blob([[rx+8,dy+3,1.8,1.8,C.lemon]],1)}
      else granny(S,rx,BG_-1,{ph:gph,look:look2,eyes:'wide',arms:0})}
    return clipGround(S,BG_+12).done()}

  // ---- moves
  const BASE={dx:0,y:0,F:27,x:0,lean:0,a:0,sx:1,sy:1,eyes:'on',look:0,wink:0,mouth:0,tongue:0,roof:0,ra:0,rx:0,chim:0,swell:0,heap:0,fl:[-20,0],fr:[12,0],tl:0,tr:0,drip:-1,noroof:0,wreck:0,fw:0,sw:0,bw:0,gp:0,gx:0,gph:0,look2:-1,dead:0,off:0,peep:0,geyes:'on',size:1};
  const HIT={dx:6,lean:15,F:23,roof:11,ra:9,heap:1,eyes:'hurt',mouth:.9,fl:[-30,14],tl:-24,fr:[14,0],chim:24};
  const SHY={F:0,eyes:'dark'};
  // it creeps closer whenever nobody is looking, and is an ordinary house the moment anybody is
  const creep=(from,to)=>[[(k,u)=>({F:7+Math.abs(Math.sin(k*1.6))*2,dx:from+(to-from)*u,eyes:'wide',look:0,lean:-4,fl:[-20+Math.sin(k*1.6)*7,Math.max(0,Math.cos(k*1.6))*3],fr:[12-Math.sin(k*1.6)*7,Math.max(0,-Math.cos(k*1.6))*3],sy:1}),6],[{...SHY,dx:to,sy:.94,sx:1.03},2,1],[{...SHY,dx:to},5,2]];
  const SITX=-112,W0={wreck:1,F:0},WR={wreck:1,F:0,fw:1.571,sw:1.571,bw:1.571};
  const M=MONSTERS.candyhouse=boss4(draw,BASE,{
    arrive:[...creep(104,62),...creep(62,26),...creep(26,0),[{...SHY,eyes:'shut',wink:2},7],[{F:0,eyes:'wide',sy:.92,sx:1.04},2,1],[{F:31,eyes:'wide',mouth:1,sy:1.04,roof:5,ra:-5,heap:.6},4,3,'back'],[k=>({F:27,eyes:'glare',mouth:.8+.2*(k%2),tongue:k>2?5:0,lean:-5,roof:k%4<2?3:0,heap:.6}),8,2],[{},4,4]],
    // it scratches about like a hen, then a drop of its own icing runs down, and it cannot resist
    idle:[[(k,u)=>{const b=Math.sin(u*TAU_*3),on=(a,z,w=5)=>Math.max(0,Math.min(1,(k-a)/w,(z-k)/w)),scr=on(6,29),yum=on(50,64,4),q=k>=9&&k<27?(k-9)%9:-1,L=k<36?-1:k<50?(k-36)/14:-1;
      return{F:27+Math.round(b*.9-scr*2),lean:Math.round(Math.sin(u*TAU_)*2-scr*3+yum*3),
        fl:q<0?[-20,0]:q<2?[-25-q*3,4+q*2]:q<4?[-26+(q-1)*6,2]:q<6?[-12,0]:[-16,1],tl:q<0?0:q<2?-14:q<4?8:q<6?16:0,eyes:[1,2,72,73].includes(k)?'shut':k>=51&&k<64?'happy':'on',look:k>=36&&k<50?1:0,mouth:k>=38&&k<51?Math.min(.9,(k-37)/4):k>=51&&k<62?(k%4<2?.35:0):0,tongue:k>=42&&k<51?Math.min(9,(k-41)*3):0,drip:L}},76]],
    // the lid comes off, sweets jump about inside, the lid goes on again, and the chimney does the rest
    volley:[[{F:15,sy:.92,sx:1.05,eyes:'shut',lean:3},5,3],[k=>({F:25,roof:12+wob(k,1.5),ra:8+wob(k,2),heap:1.1,eyes:'wide',mouth:.5,lean:4+wob(k,1)}),8,3],[{F:13,sy:.86,sx:1.08,eyes:'shut',swell:1.2,chim:-38},3,1,'in'],
      ...[0,1,2,3].flatMap(i=>[[{F:28,sy:1.04,sx:.97,eyes:'glare',swell:-.3,chim:-50,lean:6,roof:3,heap:.5,mouth:.3},2,1,'back'],[{F:17,sy:.9,sx:1.06,eyes:'glare',swell:1.3,chim:-42,lean:0},3,2]]),
      [{F:28,sy:1.03,eyes:'wide',swell:0,chim:-20,mouth:.3},4,2],[k=>({F:26,eyes:'sleepy',chim:0,sy:k<2?.95:1,mouth:k<2?.6:0,swell:k<2?.5:0}),7,3],[{},5,4]],
    // up it goes. Its shadow comes looking for you. Then it broods
    sit:[[{F:9,sy:.86,sx:1.08,eyes:'glare'},5,3],[k=>({F:9,sy:.86,sx:1.08,lean:wob(k>>1,7),eyes:'glare',mouth:.3}),7,1],[(k,u)=>({F:32,sy:1.08,sx:.95,y:u*u*128,eyes:'wide',mouth:.8,fl:[-14,-6],fr:[8,-7],size:Math.max(.05,1-u)}),4],[{y:200,dx:SITX,size:.01},9],
      [(k,u)=>({y:104*(1-u*u),dx:SITX,F:20,fl:[-30,14],fr:[22,14],tl:20,tr:-20,eyes:'wide',mouth:1,sy:1.08,roof:9*(1-u),heap:1,size:.01}),4],[{dx:SITX,F:0,sy:.72,sx:1.16,eyes:'shut',size:1},2],[{dx:SITX,F:0,sy:1.07,sx:.97,eyes:'shut',roof:7,ra:5,heap:.8},3,2],
      [k=>({dx:SITX,F:0,lean:Math.sin(k*1.1)*7,sy:.95+(k%6<3?.03:0),eyes:'sleepy'}),11,2],[{dx:SITX,F:30,sy:1.03,eyes:'wide',fl:[-26,0],fr:[18,0],lean:-5},4,2,'back'],[(k,u)=>({dx:SITX*(1-u),y:Math.sin(u*3.14)*34,F:27,fl:[-26,4],fr:[6,5],eyes:'happy',lean:6}),9],[{F:13,sy:.9,sx:1.05,eyes:'happy'},3,1],[{},4,3]],
    hurt:[[HIT,6,1],[{lean:-5,F:25,eyes:'wide',roof:2,ra:-3,heap:.6,fl:[-22,0]},4,3],[{},3,3]],
    // off goes the roof, and down come the walls
    escape:[[HIT,5,1],[(k,u)=>({F:23*(1-u),lean:Math.sin(k*1.2)*8,eyes:'hurt',mouth:.6,heap:.8,roof:12+130*u*u,ra:10+70*u,rx:40*u}),9],
      [{...W0,gph:1},2],[(k,u)=>({...W0,fw:1.571*u*u,gph:k}),5],[k=>({...W0,fw:1.571,gph:5+k}),3],[(k,u)=>({...W0,fw:1.571,sw:1.571*u*u,gph:8+k}),4],[k=>({...W0,fw:1.571,sw:1.571,gph:12+k}),3],[(k,u)=>({...W0,fw:1.571,sw:1.571,bw:1.571*u*u,gph:15+k}),4],
      [k=>({...WR,look2:k<4?-1:k<8?1:-1,geyes:k<3?'on':'wide'}),11],[(k,u)=>({...WR,gp:1.6,gx:-3-15*u,gph:k*.9}),5],
      [(k,u)=>{const v=Math.max(0,(u-.16)/.84);return{...WR,gp:3,gx:-18+124*Math.pow(u,1.7),gph:k*1.15,dead:Math.min(1,u*2.8),F:u<.16?u*169:27+Math.abs(Math.sin(k*.9))*3,x:148*Math.pow(v,1.6),fl:[-20+Math.sin(k*.9)*13,Math.max(0,Math.cos(k*.9))*9],fr:[12-Math.sin(k*.9)*13,Math.max(0,-Math.cos(k*.9))*9]}},27],[{off:1,size:.01},2]]
  },{hits:{volley:26,sit:30},shake:{arrive:49,sit:30},gone:82});

  // ---- what the moves throw about: sweets of every kind, crumbs, and an egg
  function sweet(p,X,Y,i,k){const R=SWEET[i%6],kind=i%4;
    if(kind===0){for(let j=-4;j<=4;j++)for(let q=-4;q<=4;q++){const d=Math.hypot(q,j);if(d>4.4)continue;const a=Math.atan2(j,q)+d*.3+k*.5;p(X+q,Y+j,d>3.6?C.red[0]:mod(a,TAU_/3)<TAU_/6?C.red[q+j<-1?2:1]:C.white[q+j<2?2:1])}}
    else if(kind===1){for(let j=-3;j<=3;j++)for(let q=-4;q<=4;q++){if(q*q/16+j*j/9>1.1)continue;p(X+q,Y+j,Math.abs(q)>3||Math.abs(j)>2?R[0]:R[q+j<-2?3:q+j<2?2:1])}for(const s of[-1,1])for(let q=0;q<4;q++)for(let j=-q;j<=q;j++)p(X+s*(5+q),Y+j*.8,(j+q)%2?R[3]:R[1])}
    else if(kind===2){for(let j=-3;j<=3;j++){const w=j<0?3.2-(j*j)*.18:3.6;for(let q=-w;q<=w;q++)p(X+q,Y+j,Math.abs(q)>w-1||j===3?R[0]:R[q+j<-2?3:q+j<1?2:1])}p(X-1,Y-2,'#ffffff')}
    else{for(let j=-3;j<=3;j++)for(let q=-3;q<=3;q++)if(q*q+j*j<=11)p(X+q,Y+j,q*q+j*j>7?R[0]:R[q+j<-1?3:q+j<2?2:1]);p(X-1,Y-1,'#ffffff')}}
  function spill(p,k,x,y,n,seed,sp=3,up=3){if(k<0||k>26)return;for(let i=0;i<n;i++){const v=sp*(fxRand(i,seed)*2-1),h=up*(.6+fxRand(i,seed+1)*.7),g=GY+1+fxRand(i,seed+3)*4;let Y=y-h*k+k*k*.32,X=x+v*k*.9;const t=(h+Math.sqrt(h*h+1.28*(g-y)))/.64;if(k>t){const b=k-t;Y=g-Math.max(0,Math.sin(Math.min(1,b/5)*3.14))*4;X=x+v*(t+b*.35)*.9}if(k>18&&fxRand(i,k)<(k-18)/8)continue;
      const R=SWEET[i%6];for(let j=-1;j<=1;j++)for(let q=-1;q<=1;q++)if(Math.abs(q)+Math.abs(j)<2)p(X+q,Y+j,q+j<0?R[3]:q+j?R[1]:R[2])}}
  const crumbs=(F,p,k,x,y,n,seed,sp=3)=>F.bits(p,k,x,y,n,C.ginger,{sp,up:1.8,seed,life:12});
  function smoke(p,k,x,y,seed,R=C.pink){if(k<0||k>20)return;const u=k/20,r=2+u*4.5,X=x+Math.sin(u*5+seed)*3+u*7,Y=y-u*17;for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++)if(i*i+j*j<=r*r&&fxRand(Math.round(i+20)*31+Math.round(j+20),seed)>(u-.45)*1.7)p(X+i,Y+j,R[i+j<-r*.5?3:i+j<r*.6?2:1])}
  function egg(p,x,y,a,open){const c=Math.cos(a),s=Math.sin(a);for(let j=-10;j<=10;j++)for(let i=-9;i<=9;i++){const u=i*c+j*s,v=-i*s+j*c,w=v<0?6.4:7,d=(u/w)**2+(v/(v<0?9:7))**2;if(d>1.12)continue;if(open&&v<-1+Math.abs(mod(u,4)-2))continue;
      const dot=Math.hypot(mod(u+3+(Math.floor((v+20)/6)%2?3:0),6)-3,mod(v+20,6)-3)<1.7;p(x+i,y+j,d>.92?'#7e2858':dot?C.pink[u+v<-3?3:2]:C.icing[u+v<-5?3:u+v<5?2:1])}}
  const over=(p,mv,k)=>{const q=(M.moves[mv][k]||[])[0];if(!q)return;M.draw(q).forEach((r,b)=>r.forEach((c,a)=>{if(c)p(a+(q.dx||0),b-(q.y||0),c)}))};
  BOSS_FX.candyhouse=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=BX-2,cx=x+18;
    if(mv==='arrive'){for(const[t,d]of[[6,62],[19,26],[32,0]]){puff(p,k-t,x+d-30,GY,5,BC.snow,t);puff(p,k-t,x+d+34,GY,5,BC.snow,t+1)}
      if(k>=40&&k<45)for(let i=0;i<3;i++)glint(p,k-40,x-3,GY-28,4);ring(p,k-48,x,GY+2,16,66,BC.snow,.22,9);puff(p,k-48,x-24,GY,10);puff(p,k-48,x+20,GY,10,BC.snow,3);spill(p,k-49,x,GY-68,10,2,2.6,3);crumbs(F,p,k-48,x,GY-24,14,5)}
    if(mv==='idle'){const q=k%76;for(let i=0;i<3;i++)smoke(p,(k+i*13)%39,cx+4,GY-88,i);for(const t of[12,21])bits(p,q-t,x-14,GY-1,9,BC.snow,{sp:2.4,up:1.6,seed:t,life:8,dir:1.2});
      if(q>=50&&q<53){const u=q-50;for(let i=0;i<5;i++)p(x-24+i*2,GY-24+u*3,C.icing[2])}if(q>=52&&q<58)glint(p,q-52,x-32,GY-34,3)}
    if(mv==='volley'){const at=[17,22,27,32],mz=[x-8,GY-82];
      if(k>=5&&k<13)for(let i=0;i<9;i++){const u=mod(k*.21+i*.31,1),X=x-4+fxRand(i,2)*46,Y=GY-58-Math.sin(u*3.14)*(12+fxRand(i,3)*10);sweet(p,X,Y,i,k)}
      puff(p,k-13,x-30,GY,8);puff(p,k-13,x+28,GY,8,BC.snow,3);
      at.forEach((t,n)=>{star(p,k-t,mz[0]-4,mz[1]-2,11,BC.gold);puff(p,k-t,mz[0]-2,mz[1],8,C.pink,n);puff(p,k-t-2,x-26,GY,5,BC.snow,n);
        for(let i=0;i<5;i++){const go=t+i*.5,u=(k-go)/8.5,tx=HX-6+((i*17+n*11)%46),ty=GY-10-((i*13+n*7)%34);if(u>=0&&u<1){const X=mz[0]+(tx-mz[0])*u,Y=mz[1]+(ty-mz[1])*u*u-Math.sin(u*3.14)*(3+i*2);for(let q=2;q<9;q+=2)p(X+q*1.6,Y-q*(.7-u*1.4),C.icing[2]);sweet(p,X,Y,i+n,k)}
          else if(u>=1){const h=k-go-8.5;star(p,h,tx,ty,6,[SWEET[(i+n)%6][1],SWEET[(i+n)%6][2],SWEET[(i+n)%6][3],'#ffffff']);if(i<3)spill(p,h,tx,ty,2,i+n*5,2,2)}}});
      puff(p,k-43,mz[0]+14,mz[1]-4,6,C.pink,8);{const u=(k-43)/12;if(u>=0&&u<1)sweet(p,mz[0]+12-u*30,mz[1]-4-Math.sin(u*3.14)*8+u*u*78,1,k)}}
    if(mv==='sit'){const X=x+SITX;puff(p,k-12,x-26,GY,12);puff(p,k-12,x+24,GY,12,BC.snow,3);ring(p,k-12,x,GY+2,14,60,BC.snow,.22,9);crumbs(F,p,k-12,x,GY-10,10,3);
      if(k>=15&&k<30){const u=(k-15)/15,w=5+u*42;for(let i=-w;i<=w;i++)for(let j=0;j<4;j++)if((i/w)**2+((j-1.5)/2)**2<1&&(u>.4||(i+j)%2))p(X+i,GY+j,'#6d82bc');
        for(let i=0;i<4;i++){const v=mod(k*.13+i*.27,1);sweet(p,X-24+i*17,v*GY*u*1.2-10,i,k)}} // the first sweets come down before it does
      if(k>=25&&k<49)over(p,mv,k);
      star(p,k-30,X-46,GY-10,14,BC.snow);star(p,k-30,X+52,GY-10,14,BC.snow);puff(p,k-30,X-40,GY,13);puff(p,k-30,X+44,GY,14,BC.snow,2);ring(p,k-30,X,GY+2,34,104,BC.snow,.2,10);spill(p,k-30,X,GY-50,16,4,4,3.6);crumbs(F,p,k-30,X,GY-14,24,6,5);
      if(k>=35&&k<46)for(const s of[-1,1])bits(p,(k-35)%5,X+s*42,GY-3,4,BC.snow,{sp:1.6,up:1,seed:k,life:5});
      // and look what it has left behind
      const e=k-46;if(e>=0&&e<26){const b=e<4?-(e-2)*(e-2)+4:0;if(e<18)egg(p,HX+34,GY-7-b,Math.sin(e*.9)*.28*(e>5?1:.3),0);else egg(p,HX+34,GY-7,0,1);if(e>4&&e<17)glint(p,(e-5)%6,HX+30,GY-12,2);spill(p,e-18,HX+34,GY-12,9,9,1.8,3.2);star(p,e-18,HX+34,GY-14,9,BC.gold)}
      puff(p,k-58,x-22,GY,9,BC.snow,5);puff(p,k-58,x+20,GY,9,BC.snow,6)}
    if(mv==='hurt'||mv==='stun'){spill(p,k,x+6,GY-62,12,3,3,3);crumbs(F,p,k,x-26,GY-40,12,2)}
    if(mv==='escape'){spill(p,k,x+6,GY-62,14,3,3.4,3.4);crumbs(F,p,k,x-26,GY-40,12,2);puff(p,k-13,x-30,GY,8);puff(p,k-13,x+30,GY,8,BC.snow,2);
      for(const[t,X,w]of[[21,x-34,1],[28,x+44,2],[35,x+36,3]]){puff(p,k-t,X-14,GY+(w>2?-6:2),9,BC.snow,t);puff(p,k-t,X+14,GY+(w>2?-6:2),9,BC.snow,t+4);bits(p,k-t,X,GY-2,16,C.ginger,{sp:3.6,up:2,seed:t,life:11})}
      // even her ball of wool stops
      const s=k-39;if(s>=0&&s<9){const Y=GY-52-Math.min(3,s);for(let j=0;j<6;j++)p(x+4,Y+j,'#ffffff'),p(x+5,Y+j,'#ffe27a');p(x+4,Y+8,'#ffffff');p(x+5,Y+8,'#ffe27a')}
      for(let i=0;i<7;i++)puff(p,k-55-i*3,x-16+i*i*2.6,GY,5,BC.snow,i);for(let i=0;i<5;i++){bits(p,k-51-i,x-44+i*22,GY,16,C.ginger,{sp:3.4,up:2.2,seed:i,life:11});puff(p,k-51-i,x-44+i*22,GY,8,C.ginger,i)}}
  };
}
