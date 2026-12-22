'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The giant crane game: a cabinet full of soft toys (this game's own monsters, very small). Its buttons are its eyes, its joystick is
// its nose and its prize chute is its mouth. It has never once managed to pick anything up, and it is quite sure that this time it will.
{
  const C={pink:['#5a1850','#b02e74','#ea5a92','#ffa4b8'],side:['#3a1240','#741e5c','#a83478','#d6588e'],steel:['#3c3c6c','#8086b4','#c4cce8','#ffffff'],gold:['#8c4a14','#dc8c20','#ffcc44','#fff2a4'],teal:['#144a60','#208a96','#4cc8c0','#b4f4e0'],
    red:['#76162e','#c82c40','#f4585a','#ffa898'],cream:['#c89a78','#f0d8a8','#fff4d0','#ffffff'],room:['#3a3a94','#4c56b4','#6a7cd2','#b4c8fa'],ink:'#170e22',mouth:'#360a2c',tongue:['#7e1a34','#d03850','#f4707a','#ffa8a0'],rubber:['#120e1e','#241e38','#3c3456','#5c5480'],
    snow:['#7484c4','#b4c4ee','#e8f0ff','#ffffff'],navy:['#141a3c','#283668','#44589c','#7c94d0'],fox:['#8a3416','#d8662a','#f89848','#ffcf88'],bear:['#5a3020','#9c6036','#cc9050','#f0c480'],oct:['#7c1c4c','#c83c70','#f0708c','#ffb0b0'],chick:['#a86a10','#eab020','#ffdc50','#fff6b0'],dar:['#6c1428','#b82236','#e84848','#ff9080']};
  const mod=(a,n)=>((a%n)+n)%n,smooth=u=>u*u*(3-2*u),sn=Math.sin,cs=Math.cos,OX=100,OY=94,X0=134;
  const lit=(nx,ny)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-nx*nx-ny*ny));return l>.8?3:l>.3?2:l>-.12?1:0};
  const off=c=>{const n=parseInt(c.slice(1),16),m=(s,z)=>Math.round(((n>>s)&255)*.3+z*.7).toString(16).padStart(2,'0');return'#'+m(16,32)+m(8,24)+m(0,72)}; // the same colour with the power off
  function rod(T,pts,w0,w1,col,sep){const w=Math.max(w0,w1)/2+1,L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const all=L[L.length-1]||1,o=[],xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
    for(let y=Math.max(-30,Math.floor(Math.min(...ys)-w));y<=Math.max(...ys)+w;y++)for(let x=Math.floor(Math.min(...xs)-w);x<=Math.max(...xs)+w;x++){let b=null,bd=9;
      for(let i=0;i<pts.length-1;i++){const a=pts[i],c=pts[i+1],dx=c[0]-a[0],dy=c[1]-a[1],l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l2)),ex=x-a[0]-dx*t,ey=y-a[1]-dy*t,s=L[i]+Math.sqrt(l2)*t,r=(w0+(w1-w0)*s/all)/2,d=Math.hypot(ex,ey)/r;if(d<bd){bd=d;b=[ex/r,ey/r,s,(ex*dy-ey*dx)/Math.sqrt(l2)]}}
      if(bd<=1)o.push([x,y,typeof col==='function'?col(lit(b[0],b[1]),b[2],b[3]):col[lit(b[0],b[1])]])}
    return T.part(o,sep)}
  const box=(T,x0,y0,x1,y1,f,sep)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=typeof f==='function'?f(x,y):f;if(c)o.push([x,y,c])}return T.part(o,sep)};

  // ---- the toys. Each is drawn once, small and soft, then kept
  const KIND={
    bear:T=>T.blob([[96.5,86,2,2,C.bear],[103.5,86,2,2,C.bear]],1).blob([[100,91.4,3.6,3,C.bear],[100,87.5,4.6,4,C.bear,1]],1).part([[98,87,C.ink],[101,87,C.ink],[99,89,C.cream[2]],[98,89,C.cream[2]],[100,89,C.cream[1]],[99,88,C.ink],[99,92,C.cream[1]],[100,92,C.cream[1]]]),
    snow:T=>T.blob([[100,89.4,5.4,5,C.snow]],1).part([[97,88,C.ink],[100,88,C.ink],[98,89,C.fox[2]],[97,89,C.fox[2]],[96,89,C.fox[1]],[98,91,C.ink],[99,91,C.ink],[95,92,C.red[1]],[96,93,C.red[2]],[97,93,C.red[2]],[98,93,C.red[2]],[99,93,C.red[2]],[100,93,C.red[2]],[101,93,C.red[1]],[102,93,C.red[1]],[103,92,C.red[1]]]),
    pen:T=>T.blob([[98,94,1.8,1,C.fox],[102,94,1.8,1,C.fox]],1).blob([[100,88.5,4.6,5.4,C.navy]],1).blob([[99,90,3,3.4,C.snow]]).part([[97,87,C.snow[3]],[98,87,C.ink],[100,87,C.snow[3]],[101,87,C.ink],[98,88,C.fox[2]],[99,88,C.fox[2]],[98,89,C.fox[1]]]),
    fox:T=>T.blob([[104.5,91,2.6,1.8,C.fox],[106,89.6,1.5,1.5,C.snow]],1).shard(97.4,85.5,4,3.6,-100,C.fox,1).shard(102.4,85.5,4,3.6,-76,C.fox,1).blob([[100,92,3.2,2.6,C.fox],[99.8,87.8,4.6,3.8,C.fox,1]],1).part([[96,89,C.snow[3]],[97,90,C.snow[3]],[98,90,C.snow[3]],[99,90,C.snow[2]],[102,89,C.snow[2]],[101,90,C.snow[2]],[97,87,C.ink],[97,88,C.ink],[101,87,C.ink],[101,88,C.ink],[98,89,C.ink]]),
    oct:T=>T.blob([[96,93,1.8,1.6,C.oct],[99,93.6,1.8,1.5,C.oct],[102,93.4,1.8,1.5,C.oct],[104.6,92.4,1.6,1.6,C.oct]],1).blob([[100,88.4,4.8,4.6,C.oct]],1).part([[97,87,'#ffffff'],[98,87,'#ffffff'],[97,88,C.ink],[98,88,'#ffffff'],[101,87,'#ffffff'],[102,87,'#ffffff'],[101,88,C.ink],[102,88,'#ffffff'],[99,90,C.mouth],[100,90,C.mouth],[99,91,C.mouth]]),
    dar:T=>T.blob([[100,89,5.2,5.4,C.dar]],1).blob([[99.2,88,3.4,2.8,C.cream]]).part([[97,87,C.ink],[98,87,C.ink],[101,87,C.ink],[100,87,C.ink],[97,88,C.ink],[101,88,C.ink],[99,89,C.dar[1]],[98,90,C.ink],[99,90,C.ink],[100,90,C.ink],[97,92,C.gold[2]],[99,93,C.gold[2]],[101,92,C.gold[2]],[99,92,C.gold[2]]]),
    rab:T=>T.blob([[98,83.4,1.5,3.4,C.snow],[102,83.8,1.5,3.2,C.snow]],1).part([[98,83,C.oct[2]],[98,84,C.oct[2]],[102,84,C.oct[2]]]).blob([[100,92,3.4,2.6,C.snow],[100,88.6,4,3.4,C.snow,1]],1).part([[98,88,C.ink],[101,88,C.ink],[99,89,C.oct[1]],[97,90,C.oct[3]],[102,90,C.oct[3]]]),
    chick:T=>T.blob([[100,90,4.8,4.4,C.chick]],1).part([[100,85,C.chick[1]],[101,84,C.chick[2]],[99,84,C.chick[2]],[97,89,C.ink],[100,89,C.ink],[98,90,C.red[2]],[97,90,C.fox[2]],[98,91,C.fox[1]],[103,91,C.chick[1]],[103,92,C.chick[1]],[102,92,C.chick[1]]])};
  const NAMES=['bear','snow','pen','fox','oct','dar','rab','chick'],TOY=NAMES.map(n=>KIND[n](bossSheet()).done());
  // toy i, its feet at (x,y), turned a, facing left (f=1) or right
  function toy(q,x,y,i,a=0,f=1,h=1){const G=TOY[mod(i,8)],c=cs(a),s=sn(a);for(let v=-15;v<=4;v++)for(let u=-10;u<=10;u++){let X=u,Y=v;if(a){X=Math.round(u*c+(v+5)*s);Y=Math.round(-u*s+(v+5)*c-5)}if(h!==1)Y=Math.round(Y/h);const w=G[94+Y]&&G[94+Y][100+X*f];if(w)q(Math.round(x)+u,Math.round(y)+v,w)}}
  const toyOn=(T,x,y,i,a,f,h)=>{const l=[];toy((X,Y,c)=>l.push([X,Y,c]),x,y,i,a,f,h);return T.part(l,0)};

  // ---- the claw: hub, two big fingers and one in front. (x,y) is where the cable is tied; o opens it; s is its size
  function claw(T,x,y,o=0,s=1,a=0){const c=cs(a),n=sn(a),q=(u,v)=>[x+(u*c-v*n)*s,y+(u*n+v*c)*s],w=s<.8?2.6:4.4*s;
    for(const d of[1,-1])rod(T,[q(d*2,6),q(d*(9+o*5),9+(1-o)*1.5),q(d*(12+o*6),17),q(d*(5+o*10),26-o*1.5)],w,w*.72,(t,k,r)=>k>(24+o*4)*s?C.red[t]:C.steel[t],1);
    rod(T,[q(0,6),q(1+o*2,14),q(-o*2,23-o*2)],w,w*.72,(t,k)=>k>14*s?C.red[t]:C.steel[t],1);
    if(s<.8)T.blob([[...q(0,5),5.4*s,5*s,C.gold]],1);else T.blob([[...q(0,5),6*s,4.6*s,C.steel],[...q(0,1),4.4*s,4*s,C.gold]],1).part([[...q(-1.4,0),'#ffffff']]);return T}
  const cable=(T,x0,y0,x1,y1,w=2)=>rod(T,[[x0,y0],[x1,y1]],w,w,(t,s)=>C.steel[mod(s,4)<2?1:2],1);

  // ---- writing, in light bulbs
  const F={A:['.##.','#..#','#..#','####','#..#','#..#'],C:['.###','#...','#...','#...','#...','.###'],T:['###','.#.','.#.','.#.','.#.','.#.'],H:['#..#','#..#','####','#..#','#..#','#..#'],'!':['#','#','#','#','.','#'],G:['.###','#...','#...','#.##','#..#','.###'],M:['#...#','##.##','#.#.#','#.#.#','#...#','#...#'],E:['####','#...','###.','#...','#...','####'],O:['.##.','#..#','#..#','#..#','#..#','.##.'],V:['#...#','#...#','#...#','.#.#.','.#.#.','..#..'],R:['###.','#..#','#..#','###.','#..#','#..#'],I:['#','#','#','#','#','#'],L:['#..','#..','#..','#..','#..','###'],S:['.###','#...','.##.','...#','...#','###.'],' ':['..','..','..','..','..','..']};
  function write(T,word,x,y,c,gap){const l=[...word];let w=-gap;l.forEach(q=>w+=F[q][0].length+gap);let X=Math.round(x-w/2);l.forEach(q=>{F[q].forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='#')T.part([[X+i,y+j,typeof c==='function'?c(j):c]])}));X+=F[q][0].length+gap});return T}

  // ---- one eye: a big round push-button that lights up
  function eye(T,x,y,e,on,look,n){const o=[],ring=n?C.gold:C.teal;for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const d=Math.hypot(i,j);if(d>8)continue;const t=lit(i/8,j/8);
      if(d>6.3){o.push([x+i,y+j,ring[t]]);continue}const m=C.cream[lit(i/6.6,j/6.6+.12)];let c=on?m:off(m);
      const lid=e==='glare'?j<(n?-1.4-i*.55:-1.4+i*.55):e==='sad'?j<(n?-2.6+i*.5:-2.6-i*.5):e==='shut'?j<2:e==='half'?j<-.5:0;if(lid)c=C.pink[j<-3?3:2];o.push([x+i,y+j,c])}
    T.part(o,1);const k={k:C.ink,w:'#ffffff',d:C.pink[0]},[lx,ly]=look,X=Math.round(x+lx*2.4),Y=Math.round(y+ly*2.2);
    if(e==='on'||e==='sad'||e==='half'){const l=[];['.kkkk.','kwwkkk','kwwkkk','kkkkkk','kkkkkk','.kkkk.'].forEach((r,j)=>[...r].forEach((v,i)=>{const a=X-3+i,b=Y-2+j,jj=b-y,ii=a-x;if(v==='.'||Math.hypot(ii,jj)>6.2)return;if(e==='sad'&&jj<(n?-2.6+ii*.5:-2.6-ii*.5)||e==='half'&&jj<-.5)return;l.push([a,b,k[v]])}));T.part(l)}
    if(e==='glare'){const l=[];for(let j=-2;j<=3;j++)for(let i=-3;i<=2;i++)if(j>=(n?-1.4-i*.55:-1.4+i*.55)&&Math.hypot(i,j)<3.4)l.push([X+i,Y+j,C.ink]);T.part(l).part([[X-1,Y+1,'#ffffff']])}
    if(e==='wide')T.map(['.kk.','kwkk','kkkk','.kk.'],k,X-2,Y-1);
    if(e==='shut')T.map(['kk.....kk','.kkkkkkk.'],k,x-4,y+1);
    if(e==='happy')T.map(['..kkkkk..','.kkkkkkk.','kkk...kkk','kk.....kk'],k,x-4,y-2);
    if(e==='hurt')T.map(n?['....kkk','..kkk..','kkk....','..kkk..','....kkk']:['kkk....','..kkk..','....kkk','..kkk..','kkk....'],k,x-3,y-2);
    if(e==='dead')T.map(['k...k','.k.k.','..k..','.k.k.','k...k'],{k:'#6a6aa8'},x-2,y-2);
    if(e!=='shut'&&e!=='dead'&&on)T.part([[x-3,y-5,'#ffffff'],[x-2,y-5,'#ffffff'],[x-4,y-4,'#ffffff']]);
    return T}

  // the parts that never move are drawn once and kept
  const KEEP={},once=(k,f)=>KEEP[k]||(KEEP[k]=(()=>{const T=bossSheet();f(T);const l=[];T.g.forEach((r,y)=>r.forEach((c,x)=>{if(c)l.push([x,y,c])}));return l})());
  // ---- the cabinet: origin at the middle of its front edge, on the ground
  const HEAP=[[-2,41,1],[9,42,5],[20,41,2],[-8,36,4],[3,35,0],[14,35,3],[23,35,6]];
  function cabinet(p){
    const{eyes='on',look=[-1,0],mouth=0,smile=1,joy=0,word='CATCH!',t=0,pw=1,heap=1,sl=0,cx=8,cy=0,co=.3,ct=-1,tongue=0,hatch=0,noclaw=0}=p,T=bossSheet(),x=OX,g=OY,L=pw>=1,c=(q,on=L)=>on?q:off(q),D=[14,-5];
    T.part(once('case'+L+hatch,T=>{
    // feet
    for(const u of[-24,20,32])box(T,x+u-4,g-4-(u>30?4:0),x+u+4,g-(u>30?4:0),(a,b)=>C.rubber[a-x-u<-2?2:1],1);
    // side: a panel with a big star on it, and a window
    const side=(u0,h0,u1,h1,f,sep)=>pxPoly(T,[[x+28+u0,g-h0-u0*5/14],[x+28+u1,g-h0-u1*5/14],[x+28+u1,g-h1-u1*5/14],[x+28+u0,g-h1-u0*5/14]],f,sep);
    side(0,3,14,82,(a,b)=>C.side[a-x>39?1:2],1);side(3,37,12,64,(a,b)=>{const h=g-b,q=mod(a-x+h*.6,17);return c(C.room[h>58?2:q<3?3:1])},1);
    for(let k=0;k<3;k++)side(0,9+k*8,14,11+k*8,C.teal[k===1?2:1],0);side(5,40,9,48,c(C.oct[2]),1);
    // top, with the hatch the big claw comes out of
    pxPoly(T,[[x-30,g-81],[x+30,g-81],[x+42,g-86],[x-16,g-86]],C.pink[3],1);if(hatch)pxPoly(T,[[x-8,g-82],[x+16,g-82],[x+22,g-86],[x-2,g-86]],C.ink,1);
    // the glass box
    box(T,x-28,g-68,x+28,g-34,(a,b)=>a<x-24||a>x+24?C.pink[a<x-26?3:a>x+26?1:2]:null,1);
    box(T,x-24,g-67,x+24,g-35,(a,b)=>{const h=g-b,l=Math.abs(a-x)<(68-h)*1.1+7;return c(C.room[h>64?3:l?2:h<44?0:1])},1);
    if(L)for(const[a,b]of[[-19,60],[17,57],[-14,51],[20,48],[-21,46]])T.part([[x+a,g-b,'#ffffff'],[x+a-1,g-b,C.room[3]],[x+a+1,g-b,C.room[3]],[x+a,g-b-1,C.room[3]],[x+a,g-b+1,C.room[3]]]);
    }),0);
    const inside=(l)=>{const o=l.filter(([a,b])=>a>=x-24&&a<=x+24&&b>=g-67&&b<=g-35).map(([a,b,q])=>[a,b,c(q)]);T.part(o,0)};
    const n=Math.round(heap*HEAP.length);HEAP.forEach(([u,h,i],j)=>{if(j>=n&&heap<1)return;const l=[],w=sl*(1+j%3*.3);toy((a,b,q)=>l.push([a,b,q]),x+Math.max(-20,Math.min(22,u+w*7)),g-h-Math.abs(w)*(4+j%2*4),i,w*(j%2?.7:-.5));inside(l)});
    // the little claw on its rail, and what it is carrying
    if(!noclaw){const R=bossSheet(),X=x+cx,Y=g-65+3;R.part(Array.from({length:49},(_,i)=>[x-24+i,g-66,C.steel[2]]));box(R,X-3,g-67,X+3,g-64,C.steel[1],1);cable(R,X,g-64,X,g-62+cy,1.4);const l=[];
      if(ct>=0)toy((a,b,q)=>l.push([a,b,q]),X,g-62+cy+21,ct,sn(t*.9)*.12);claw(R,X,g-62+cy,co,.5);const o=[],G=R.done();for(let b=g-68;b<g-34;b++)for(let a=x-25;a<x+26;a++)if(G[b][a])o.push([a,b,G[b][a]]);inside(ct>=0?[...l,...o]:o)}
    // the way out for prizes, at the left, and the shine on the glass
    box(T,x-24,g-46,x-14,g-35,(a,b)=>b===g-46?'#ffffff':a===x-14?C.room[3]:mod(a+b,2)?c(C.teal[2]):null,0);
    if(L)for(const[u,w]of[[-16,3],[-11,1],[12,2]])for(let j=0;j<30;j++)for(let i=0;i<w;i++){const a=x+u+Math.round((30-j)*.35)+i,b=g-66+j;if(mod(a+b,2)===0&&a<x+24)T.part([[a,b,'#ffffff']])}
    // the desk: it sticks out, and it is the face
    T.part(once('desk',T=>{
    pxPoly(T,[[x-28,g-38],[x+28,g-38],[x+32,g-33],[x-32,g-33]],C.pink[3],1);pxPoly(T,[[x+32,g-33],[x+36,g-36],[x+36,g-7],[x+32,g-4]],C.side[1],1);
    box(T,x-32,g-33,x+32,g-4,(a,b)=>{const u=a-x,h=g-b;return h>31?C.pink[3]:h<6?C.pink[0]:h<8?C.gold[u<0?2:1]:u<-28?C.pink[3]:u>27?C.pink[1]:C.pink[2]},1);
    for(const[u,h]of[[-27,27],[27,27],[-27,11],[27,11]])T.part([[x+u,g-h,C.steel[2]],[x+u+1,g-h,C.steel[0]],[x+u,g-h+1,C.steel[0]]]);
    }),1);
    eye(T,x-16,g-23,eyes,L&&eyes!=='dead',look,0);eye(T,x+13,g-23,eyes,L&&eyes!=='dead',look,1);
    // mouth: chrome lips, a flap for teeth, and the slide for a tongue
    {const W=15,mh=4+mouth*8,my=g-10.5-mouth*.5,o=[];for(let i=-W-2;i<=W+2;i++){const q=i/(W+2),sm=-smile*(1-q*q)*-3,r=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(q),5))),m=(mh/2+2)*r;for(let b=Math.ceil(my+sm-1.5*smile-m);b<=my+sm-1.5*smile+m;b++){const v=(b-(my+sm-1.5*smile))/(mh/2+.01),e=Math.abs(i)>W-1||Math.abs(v)>1;const top=b-(my+sm-1.5*smile-mh/2);
        o.push([x-1+i,b,e?C.steel[b<my+sm?3:i>6?0:1]:mouth>.12&&top>2.2+(mod(i,5)===0?-1:0)?(mouth>.4&&v>.35&&Math.abs(i)<9?C.tongue[v>.75?2:1]:C.mouth):mouth>.12?(mod(i,5)===0?C.steel[1]:'#ffffff'):(top<1.4?C.teal[3]:C.teal[2])])}}T.part(o,1);
      if(tongue>0)rod(T,[[x-1,g-9],[x-6-tongue*6,g-6+tongue*2],[x-8-tongue*13,g-1]],11,13,(t,s,d)=>Math.abs(d)<.8?C.tongue[0]:C.tongue[t],1)}
    // nose: the joystick
    T.blob([[x-1.5,g-16.5,4,2,C.rubber]],1);rod(T,[[x-1.5,g-17],[x-1.5+joy*4,g-25]],2.4,2.4,C.steel,1);T.blob([[x-1.5+joy*4.4,g-27,3.6,3.6,C.red]],1).part([[x-3+joy*4.4,g-29,'#ffffff'],[x-2+joy*4.4,g-29,'#ffffff']]);
    // the sign: a board of light bulbs, with a star on top
    T.part(once('sign'+L,T=>{const a=1;T.blob([[x,g-85,7,7,C.pink]],0);const o=[];for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const an=Math.atan2(j,i)+1.571,r=Math.hypot(i,j),k=Math.cos(mod(an+.628,1.2566)-.628);if(r<=3.4/Math.max(.35,1.62-k*.0-(1.62-.62)*(1-Math.abs(mod(an+.628,1.2566)-.628)/.628)))o.push([x+i,g-85+j,c(C.gold[i+j<-2?3:i+j<3?2:1],L&&(a||pw>=1))])}T.part(o,1);
    box(T,x-33,g-82,x+33,g-66,(a,b)=>{const u=Math.abs(a-x),h=g-b;if(u>31&&(h>80||h<68))return null;return u>30||h>79||h<69?C.gold[h>80?3:a<x?2:1]:C.ink},1)}),1);
    for(let i=0;i<13;i++)for(const s of[0,1]){const on=L?mod(i+(s?-1:1)*Math.floor(t/2),3)===0:pw>0&&i+s*13<pw*26;const a=x-30+i*5,b=g-81+s*14;T.part([[a,b,on?'#ffffff':c(C.gold[1])],[a+1,b,on?C.gold[3]:c(C.gold[0])],[a,b+1,on?C.gold[3]:c(C.gold[0])],[a+1,b+1,on?C.gold[2]:C.ink]])}
    if(word)write(T,word,x,g-77,j=>j<2?'#fff2a4':j<4?'#ffcc44':'#ff8c3c',word.length<6?3:word.length<7?2:1);
    return T}
  // where a point of the cabinet is now
  const place=(p,u,h)=>{const a=rad(p.a||0),X=X0+(p.x||0),G=BG_-(p.up||0),c=cs(a),s=sn(a),P=a>0?30:-30;return[X+P+(u-P)*c+h*s,G+(u-P)*s-h*c]};
  function put(S,H,p){const a=rad(p.a||0),c=cs(a),s=sn(a),sx=p.sx||1,sy=p.sy||1,lean=p.lean||0,[ox,oy]=place(p,0,0),l=[];const X=Math.round(ox),Y=Math.round(oy);
    for(let j=-96;j<=24;j++)for(let i=-60;i<=66;i++){const u=i-Math.round(lean*-j/60),q=H.g[Math.round(OY+(-u*s+j*c)/sy)],w=q&&q[Math.round(OX+(u*c+j*s)/sx)];if(w)l.push([X+i,Y+j,w])}return S.part(l,1)}

  // ---- the plug, its lead, and the box it lives in
  function lead(S,p){const{up=0,pl=0,plx=0,ply=0,strip=1,pw=1}=p,[x0,y0]=place(p,40,11),sh=Math.max(0,up-18),gy=BG_+1-sh;
    if(strip){box(S,184,gy-5,198,gy,(a,b)=>C.snow[b===gy-5?3:a>194?1:2],1);S.part([[196,gy-3,pw>0?'#7cf49c':C.red[1]],[196,gy-2,pw>0?'#38b468':C.red[0]]]);if(pl)S.part([[188,gy-4,C.ink],[191,gy-4,C.ink],[188,gy-3,C.ink],[191,gy-3,C.ink]])}
    const X=pl?plx:189,Y=pl?ply:gy-11,Q=pl?[[x0,y0],[x0+10,BG_+8],[X,BG_+14],[X,Y+(pl===1?-2:9)]]:[[x0,y0],[x0+9,Math.max(gy,y0)+8],[X-3,gy-30],[X,gy-11]];
    rod(S,[0,1,2,3,4,5,6,7,8].map(i=>{const t=i/8,v=1-t;return[0,1].map(a=>v*v*v*Q[0][a]+3*v*v*t*Q[1][a]+3*v*t*t*Q[2][a]+t*t*t*Q[3][a])}).map(([a,b])=>[a,Math.min(b,BG_+1)]),2.8,2.8,C.rubber,1);
    if(pl===2){box(S,X-3,Y+4,X+3,Y+9,(a)=>C.snow[a<X?3:1],1);S.part([[X-2,Y+3,C.gold[2]],[X-2,Y+2,C.gold[3]],[X+2,Y+3,C.gold[2]],[X+2,Y+2,C.gold[3]]])}else{box(S,X-3,Y,X+3,Y+5,(a)=>C.snow[a<X?3:1],1);if(pl)S.part([[X-2,Y+6,C.gold[2]],[X-2,Y+7,C.gold[3]],[X+2,Y+6,C.gold[2]],[X+2,Y+7,C.gold[3]]])}}
  // the big claw on its telescopic arm. r: how far the arm is out, car: where the trolley is, cab: how much cable, sw: how it swings
  function arm(S,p){const{r=0,car=60,cab=6,bo=0,sw=0,bend=0,dir=-1}=p;if(r<=0)return;const[x0,y0]=place(p,dir*26,74),xe=x0+dir*r*(dir<0?86:46),n=3;
    for(let i=n-1;i>=0;i--){const a=x0+(xe-x0)*i/n,b=x0+(xe-x0)*(i+1)/n,ya=y0+bend*(i/n)**2,yb=y0+bend*((i+1)/n)**2;rod(S,[[a,ya],[b,yb]],6-i*1,6-i*1,(t,s)=>i===n-1&&s>Math.abs(b-a)-3?C.red[t]:mod(s,8)<1?C.steel[0]:C.steel[t],1)}
    const X=dir<0?Math.max(xe,Math.min(x0,car)):Math.min(xe,Math.max(x0,car)),u=Math.abs((X-x0)/(xe-x0||1)),y=y0+bend*u*u,hx=X+sn(sw)*cab,hy=y+3+cs(sw)*cab;
    box(S,Math.round(X)-5,Math.round(y)-4,Math.round(X)+5,Math.round(y)+3,(a,b)=>C.pink[b<y-2?3:a>X+2?1:2],1);cable(S,X,y+3,hx,hy,2.4);claw(S,hx,hy,bo,1,sw*.8)}
  function draw(p){
    const S=bossSheet(),{only=0,off:gone=0,gc=0,carry=0,ph=0,out=0,up=0}=p;if(gone)return S.done();
    if(only){arm(S,p);return S.done()}
    // carried off on small soft heads
    if(carry)for(let i=0;i<6;i++){const[a]=place(p,-27+i*12,0);toyOn(S,a,BG_-Math.max(0,sn(ph*1.3+i*1.9))*3,[0,3,2,4,5,6][i],sn(ph*1.3+i)*.15,-1)}
    if(!p.pl)lead(S,p);if(p.r>0)arm(S,p);
    put(S,cabinet(p),p);
    if(p.pl)lead(S,p);
    if(carry)for(let i=0;i<4;i++){const[a]=place(p,-20+i*13,0);toyOn(S,a,BG_+1-Math.max(0,sn(ph*1.3+i*2.3+1))*3,[7,1,0,3][i],sn(ph*1.3+i+2)*.15,-1)}
    // climbing out, one by one
    for(let i=0;i<5;i++){const u=out-i*.9;if(u<=0)continue;const[mx,my]=place(p,-4,9),tx=mx-24+i*12,q=Math.min(1,u);toyOn(S,mx+(tx-mx)*q,my+(BG_-my)*q-sn(q*3.14)*9-(u>1?Math.max(0,sn(u*4+i))*2:0),[7,0,3,2,4][i],q<1?(1-q)*(i%2?1:-1)*2:0,u>1&&mod(Math.floor(u*1.5+i),2)?-1:1)}
    if(gc>0){const[x,y]=place(p,2,99);const o=p.go||0;cable(S,x,-4,x,y-6-o*24-(p.gu||0),3.4);claw(S,x,y-8-o*4-(p.gu||0),.62+o*.6,1.7)}
    return clipGround(S,BG_+3).done()}

  // ---- moves
  const BASE={dx:0,y:0,x:0,up:0,a:0,lean:0,sx:1,sy:1,eyes:'on',look:[-1,0],mouth:0,smile:1,joy:0,word:'CATCH!',t:0,pw:1,heap:1,sl:0,cx:8,cy:0,co:.3,ct:-1,tongue:0,hatch:0,noclaw:0,r:0,car:60,cab:6,bo:0,sw:0,bend:0,dir:-1,only:0,gc:0,go:0,gu:0,carry:0,ph:0,out:0,pl:0,plx:0,ply:0,strip:1,off:0,size:1};
  const HIT={a:15,eyes:'hurt',mouth:.8,smile:-1,word:'TILT!',sl:1.1,cx:16,cy:4,joy:1,x:3};
  const M=MONSTERS.claw=boss4(draw,BASE,{
    // delivered by a claw far bigger than its own, which lets go a little early, as they all do
    arrive:[[(k,u)=>({up:112-98*Math.sin(u*1.571),x:Math.sin(k*.55)*5*(1-u*.6),lean:Math.sin(k*.55)*-6,pw:0,word:'',eyes:'shut',gc:1,size:.3+.6*u,smile:0,sl:Math.sin(k*.5)*.3}),15],[k=>({up:14,lean:wob(k,2),pw:0,word:'',eyes:'shut',smile:0,gc:1}),4],[{up:0,pw:0,word:'',eyes:'shut',smile:0,gc:1,go:1,gu:-14},2,2,'in'],[{sy:.88,sx:1.06,pw:0,word:'',eyes:'shut',smile:0,gc:1,go:1,gu:-6},2,1],
      [(k,u)=>({a:[-6,-4,3,4,-2,0,0][k]||0,pw:0,word:'',eyes:'shut',smile:0,gc:1,go:1,gu:u*u*60}),7],
      // click: somebody finds the switch
      [k=>({pw:Math.min(.98,k/9),word:k%3===1&&k>4?'CATCH!':'',eyes:'shut',smile:0}),10],[k=>({pw:k%2?1:.98,t:k,eyes:k%2?'half':'shut',smile:0,word:k%2?'CATCH!':''}),4],[k=>({t:k*2,eyes:'wide',mouth:.5,look:[0,0],sy:1.03}),4,1],[k=>({t:k*2,eyes:'happy',mouth:.7,a:wob(k>>1,3),joy:wob(k>>1,1),cx:8+wob(k>>1,4)}),9,2],[{t:0},4,3]],
    // it picks up the chick. It has got the chick! It has not got the chick
    idle:[[(k,u)=>{const s=(a,z)=>smooth(Math.max(0,Math.min(1,(k-a)/(z-a)))),down=s(8,14)-s(17,25),got=k>=15&&k<38,x=8-20*s(27,38)+20*s(56,68),f=k>=38?Math.min(1,(k-38)/4):0;
      return{t:k,cx:x,cy:down*11,co:k<14?.3+.5*s(6,12):got?.05:k<44?.9:.3,ct:got?7:-1,joy:k>=27&&k<37?-1:k>=56&&k<67?1:down*.3,look:k<26?[.6*(k>5?1:0)-(k>5?0:1),k>5?-.9:0]:k<40?[-.6,-.9]:k<54?[-.5,-.6+f]:[-1,0],
        eyes:k===3||k===62||k===63?'shut':k>=18&&k<38?'happy':k>=38&&k<41?'wide':k>=41&&k<54?'sad':'on',smile:k>=38&&k<54?-1:1,mouth:k>=20&&k<38?.35:k>=38&&k<42?.6:0,word:k>=39&&k<54?(k%4<3?'SO CLOSE!':''):'CATCH!',lean:k>=38&&k<54?0:Math.round(Math.sin(u*TAU_*2)),sy:k>=42&&k<54?.97:1,ho:f}},72]],
    // an arm shoots out over the student, it takes a long careful aim, and picks them up. Almost
    grab:[[{sy:.93,sx:1.03,eyes:'half',look:[-1,-1],hatch:1,cy:0,noclaw:1,joy:1},5,3],[(k,u)=>({t:k,r:u,car:-20,cab:4,noclaw:1,eyes:'glare',look:[-1,0],a:4,mouth:.4,joy:-1}),4],[(k,u)=>({t:k,r:1,car:104-58*Math.min(1,u*1.15)-Math.max(0,Math.sin(u*3.14*1.0-1.9))*14,cab:5,sw:Math.sin(u*5)*.5,noclaw:1,eyes:'glare',joy:-1,a:2}),7],
      [k=>({t:k,r:1,car:38+[4,-5,3,-2,0,0][k],cab:6,bo:.3+k*.12,sw:Math.sin(k*1.4)*.25,noclaw:1,eyes:'half',look:[-1,-.6],mouth:0,joy:[1,-1,1,-1,0,0][k],word:''}),6],[{r:1,car:38,cab:7,bo:1,noclaw:1,eyes:'glare',mouth:.6,word:''},2,1],[(k,u)=>({r:1,car:38,cab:7+u*u*25,bo:1,noclaw:1,eyes:'glare',mouth:.9,word:''}),3],
      [{r:1,car:36,cab:32,bo:.2,bend:3,noclaw:1,eyes:'happy',mouth:.8,word:'CATCH!'},5,1],
      [k=>({t:k*2,r:1,car:36+wob(k,1),cab:32-Math.min(4,k*.5),bo:.2+k*.03,bend:6+k*1.1,a:-Math.min(8,k),noclaw:1,eyes:'hurt',mouth:.5,smile:-1,joy:1,word:'CATCH!'}),10,2],
      [{r:1,car:38,cab:9,bo:.9,bend:-7,sw:.5,a:5,noclaw:1,eyes:'wide',mouth:.9,smile:-1,word:'SO CLOSE!'},4,2,'back'],[k=>({r:1,car:38,cab:9,bo:.5,sw:Math.sin(k*.9)*.4*(1-k/8),noclaw:1,eyes:'sad',smile:-1,look:[-1,-.4],word:k%4<3?'SO CLOSE!':''}),7,2],[{r:.02,car:120,cab:3,bo:.3,noclaw:1,eyes:'sad',smile:-1,hatch:1},7,6,'in'],[{},4,3]],
    // if it cannot pick them up it will bury them
    avalanche:[[k=>({t:k,sx:1+k*.008,eyes:'hurt',smile:-1,sl:wob(k,.5),lean:wob(k,3),word:'',cy:k%2}),7,2],[k=>({a:17+wob(k,1),eyes:'glare',mouth:.1,smile:-1,sl:.9,joy:1,word:'',sx:1.05}),6,4],[{a:-15,eyes:'glare',mouth:1,sl:-1,tongue:1,joy:-1,word:'CATCH!'},2,1,'in'],
      [(k,u)=>({t:k*2,a:-13+wob(k,2),eyes:'glare',mouth:1,tongue:1,sl:-.7+wob(k,.3),heap:Math.max(.01,.98-u*1.2),joy:-1,cx:8+wob(k,5)}),14],[k=>({t:k,a:0,eyes:k<8?'happy':'on',mouth:k<8?.6:.2,heap:.01,look:[-1,.4]}),13,3],
      // and then they all come home by themselves
      [(k,u)=>({t:k,eyes:'wide',mouth:.9,smile:0,heap:Math.min(.98,.01+u),look:[-1,.9],sy:1-(k%3===0?.03:0)}),23],[{mouth:0,sy:.95,sx:1.04,eyes:'shut'},3,1],[{},4,3]],
    hurt:[[HIT,5,1],[{a:-7,eyes:'wide',mouth:.4,smile:0,sl:-.7,word:'TILT!',cx:0,x:0},3,2],[{a:3,sl:.3,eyes:'wide',word:''},2,2],[{},3,2]],
    // one last try. It gets something at last: its own plug
    escape:[[HIT,5,1],[{a:-5,eyes:'shut',sl:-.5,mouth:.2,smile:-1,word:''},4,3],[k=>({eyes:'glare',look:[.9,-.8],r:Math.min(1,k/4),dir:1,car:189,cab:5,sw:.2-k*.05,bo:.4+k*.06,noclaw:1,joy:1,mouth:.2,word:'CATCH!',t:k}),8],[(k,u)=>({eyes:'glare',look:[1,0],r:1,dir:1,car:189,cab:5+u*36,bo:1,noclaw:1,joy:1,mouth:.5,t:k}),4],[{eyes:'happy',mouth:.7,r:1,dir:1,car:189,cab:41,bo:0,noclaw:1,joy:1},4,1],
      [(k,u)=>({t:k*3,pl:2,plx:189,ply:BG_-12-Math.min(1,u*1.6)*34,eyes:'happy',mouth:1,r:1,dir:1,car:189,cab:41-Math.min(1,u*1.6)*34,bo:0,noclaw:1,joy:1,sy:1.03}),8],
      [{pl:2,plx:189,ply:BG_-46,eyes:'wide',mouth:.5,smile:-1,look:[1,-.8],r:1,dir:1,car:189,cab:7,noclaw:1,pw:.98,word:''},4,1],[k=>({pl:2,plx:189,ply:BG_-46+k*3,eyes:k<3?'half':'dead',look:[-1,1],smile:-1,mouth:.1,r:1,dir:1,car:189,cab:7+k*3,bend:k*1.2,noclaw:1,pw:Math.max(0,.9-k*.16),word:k%3&&k<8?'GAME OVER':'',sy:1-k*.006}),9],
      [(k,u)=>({pl:1,plx:180,ply:BG_-7,eyes:'dead',smile:-1,mouth:.7,pw:0,word:'GAME OVER',out:u*7,heap:Math.max(.3,.98-u*.7),a:k<14&&k%3===0?1:0}),20,1],
      [(k,u)=>({pl:1,plx:178,ply:BG_-7,eyes:'dead',smile:-1,mouth:.1,pw:0,word:'GAME OVER',carry:1,ph:0,heap:.3,up:9*Math.min(1,u*1.6),a:wob(k>>1,2),strip:1}),6],
      [(k,u)=>({dx:128*Math.pow(u,1.35),pl:1,plx:178,ply:BG_-7-Math.abs(Math.sin(k*.9))*3,eyes:'dead',smile:-1,mouth:.1,pw:0,word:k%10<8?'GAME OVER':'',carry:1,ph:k,up:9+Math.abs(Math.sin(k*.9))*2,a:Math.sin(k*.9)*3,heap:.3}),24],[{off:1,size:.01},2]]
  },{hits:{grab:27,avalanche:25},shake:{arrive:21,grab:27,avalanche:14},gone:78});

  // ---- the toys on the loose, bulbs, sparks
  const TS={bulb:C.gold,spark:['#3a6ae0','#7cc4ff','#e0f8ff','#ffffff']};
  const PILE=[];{let n=0;[[9,0,52],[7,8,40],[5,16,28],[3,24,14]].forEach(([c,h,w],l)=>{for(let i=0;i<c;i++)PILE.push([HX+2-w/2+w*i/(c-1)+(fxRand(n,3)-.5)*4,h+fxRand(n,4)*2,n*5+l,(fxRand(n++,6)-.5)*2.6,l])})}
  function zap(p,x,y,n,seed){for(let i=0;i<n;i++){let a=fxRand(i,seed)*6.28,X=x,Y=y;for(let j=0;j<4;j++){a+=(fxRand(i*7+j,seed)-.5)*2;for(let q=0;q<3;q++){X+=cs(a);Y+=sn(a);p(X,Y,TS.spark[j<2?3:1])}}}}
  const over=(p,mv,k)=>{const q=(M.moves[mv][k]||[])[0];if(!q||!(q.r>0))return;M.draw({...q,only:1}).forEach((r,b)=>r.forEach((c,a)=>{if(c&&a<100)p(a+(q.dx||0),b,c)}))};
  BOSS_FX.claw=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,X=X0;
    if(mv==='arrive'){ring(p,k-21,X+6,GY+2,30,84,BC.snow,.2,9);for(const u of[-34,42]){puff(p,k-21,X+u,GY,12,BC.snow,u);puff(p,k-22,X+u*1.4,GY,7,BC.snow,u+1)}bits(p,k-21,X,GY-2,16,BC.snow,{sp:4,up:2.6,seed:4,life:11});
      if(k>=32&&k<35)zap(p,190,GY-8,3,k);glint(p,k-32,195,GY-6,4);for(let i=0;i<5;i++)star(p,k-46-i,X-34+i*17,GY-86+(i%2)*6,5,BC.gold)}
    if(mv==='idle'){const q=k%72;if(q>=18&&q<36&&q%6<5)glint(p,q%6,X-10+Math.max(0,28-q)*1.6,GY-50,2);
      // the chick is quite used to it
      if(q>=38&&q<43){const u=(q-38)/4,l=[];toy((a,b,c)=>{if(b<GY-35)l.push([a,b,c])},X-10+u*8,GY-52+u*u*10,7,u*2.4);l.forEach(z=>p(...z))}
      if(q>=43&&q<50){for(let i=0;i<3;i++)if(q-43>i)p(X+38+i*3,GY-76-i*3,'#ffffff'),p(X+39+i*3,GY-76-i*3,'#b4c4ee')}}
    if(mv==='grab'){for(let i=0;i<4;i++)puff(p,k-6-i,X-36-i*20,GY-74,5-i*.6,BC.snow,i);
      // where it is going to land. It is only fair to say
      if(k>=12&&k<27){const w=30-Math.min(8,(k-12)*.8),on=k%4<3;if(on)for(let i=0;i<40;i++){const a=i/40*TAU_+k*.08;if(mod(i,8)<5)for(let q=0;q<2;q++)p(HX+4+cs(a)*(w-q),GY+1+sn(a)*(w-q)*.24,C.oct[q?1:2])}
        for(let i=0;i<4;i++){const a=i*1.571+.785;p(HX+4+cs(a)*(w+4),GY+1+sn(a)*(w+4)*.24,'#ffffff')}}
      over(p,mv,k);
      star(p,k-27,HX+20,GY-24,12,BC.gold);star(p,k-28,HX-14,GY-14,8,BC.snow);puff(p,k-27,HX-14,GY,8);puff(p,k-27,HX+24,GY,8,BC.snow,2);ring(p,k-27,HX+4,GY+1,12,48,BC.snow,.24,8);
      // straining
      if(k>=33&&k<42)for(const s of[-1,1])bits(p,(k-33)%3,HX+4+s*16,GY-26,3,BC.snow,{sp:1.4,up:1.6,seed:k,life:4});for(let i=0;i<3;i++)bits(p,k-33-i*3,X-30,GY-44,4,['#3a7ac0','#7cc4ff','#c4ecff','#ffffff'],{sp:2.2,up:2,seed:i,life:9});
      star(p,k-42,HX+4,GY-34,17,BC.gold);bits(p,k-42,HX+4,GY-30,10,BC.gold,{sp:3,up:2,seed:9,life:9})}
    if(mv==='avalanche'){puff(p,k-14,X-34,GY,12);puff(p,k-14,X+30,GY,8,BC.snow,1);ring(p,k-14,X-20,GY+2,18,70,BC.snow,.2,9);
      const mx=X-34,my=GY-8,all=[];PILE.forEach(([tx,h,i,a,l],n)=>{const go=14+n*.62,T=10.5-l*.4,back=43+(23-n)*.42,q=(k-go)/T;if(q<0)return;
        if(k>=back){const v=(k-back)/15;if(v>=1)return;const e=v<.14?1-v/.14:0,x=tx+(mx+6-tx)*v;all.push([x,GY+1-h*e-Math.abs(sn(v*3.14*5))*5+(l%2)*2,i,a*e,-1,l]);if(v>.2&&k%4===n%4)puff(p,1,x-5,GY+1,2,BC.snow,n)}
        else if(q<1){const pk=10+l*11+fxRand(n,8)*10;all.push([mx+(tx-mx)*q,my+(GY+1-h-my)*q-sn(q*3.14)*pk,i,a+(1-q)*9,1,l])}
        else{const e=k-go-T,b=e<5?Math.abs(sn(e*.63))*(3-e*.5):0;all.push([tx,GY+1-h-b,i,a*(e<3?.6:1)+(k<41?0:wob(k,.15)),1,l])}});
      all.sort((a,b)=>a[5]-b[5]);for(const[x,y,i,a,f]of all)toy(p,x,y,i,Math.abs(a)<.25?0:a,f);
      star(p,k-25,HX+14,GY-20,12,BC.gold);star(p,k-29,HX-12,GY-26,9,BC.snow);star(p,k-33,HX+6,GY-34,8,BC.gold);for(const t of[25,29,33])puff(p,k-t,HX-24+(t-25)*6,GY,8,BC.snow,t);
      star(p,k-66,X-30,GY-12,7,BC.snow)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){bits(p,k,X-24,GY-74,14,BC.gold,{sp:3.4,up:2.4,seed:6,life:12});star(p,k,X+4,GY-88,7,BC.gold);if(k<3)zap(p,X-28,GY-70,3,k)}
    if(mv==='escape'){star(p,k-21,189,GY-12,9,BC.gold);if(k>=25&&k<30)zap(p,190,GY-14,4,k);if(k>=33&&k<37)zap(p,X+k*3-110,GY-74,3,k);for(let i=0;i<3;i++)puff(p,k-38-i*4,X-20+i*22,GY-86,6,['#2a2448','#4a4270','#746ca0','#a8a0cc'],i);
      for(let i=0;i<4;i++)puff(p,k-43-i*4,X-28+i*12,GY+1,4,BC.snow,i);if(k>=66)for(let i=0;i<5;i++)puff(p,k-68-i*4,X-30+i*i*7+i*8,GY+1,5,BC.snow,i);
      // the last bulb
      const e=k-86;if(e>=0&&e<6)glint(p,e,196,GY-60,5)}
  };
}
