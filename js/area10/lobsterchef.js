'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Head chef Lobster: three stars, one temper, the finest moustache in the sea. He is very proud of tonight's menu. He has not
// read all of it, and nobody in the kitchen has the heart to tell him what "the red one" is.
// arrive:  a silver dome is served. Something knocks. The lid flies off, and the dish opens one eye and is offended.
// idle:    he tastes the soup. He thinks. He kisses the tip of his claw.
// plates:  five plates, all in the air at once; out they go, one after another, and round, and back, and he catches every one.
// flambe:  a little from the bottle, and the pan is a tower of fire; then he runs, and you are in it. He is as black as the pan.
// hurt:    the hat jumps, the moustache stands straight out; then the hat comes down over his eyes.
// escape:  the menu falls open. There is a picture. He looks at it, and at himself. Lobsters leave backwards. The claw comes back for the hat.
{
  const C={red:['#74163a','#c22c3c','#ee5646','#ffab88'],far:['#5c1238','#94203c','#c43c40','#e8705c'],pale:['#a87890','#dcaeb4','#f8d8d0','#fff6ee'],belly:['#b0503c','#ec9a68','#ffd0a0','#fff2d8'],white:['#8f86b4','#cdc8e4','#f6f3fc','#ffffff'],teal:['#0e4a5c','#17848e','#44c4b8','#b0f4e0'],
    hair:['#170c26','#32163a','#5e2c50','#a05c7c'],cop:['#74341c','#bc642c','#f09c4c','#ffe2ac'],steel:['#454e76','#8490b6','#c8d2e8','#ffffff'],pan:['#14141f','#2c2e42','#50556e','#98a2bc'],wood:['#5c2e22','#96562e','#cc8a4c','#f2c284'],green:['#175232','#2c8a40','#64c050','#c4f084'],lem:['#b07810','#f0b820','#ffe25c','#fffbd0'],
    fire:['#c8321e','#ff8a24','#ffd84c','#fffbe0'],soot:['#120e1c','#241e30','#3c3448','#6a6078'],ink:'#170e24',w:'#ffffff'};
  const X0=147,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const lit=(nx,ny,d)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-d));return l>.82?3:l>.32?2:l>-.12?1:0};
  // a round thing drawn along a line of [x,y,radius]; f is a ramp, or (tone, how far along, which side -1..1)=>colour
  const rod=(T,P,f,sep=1)=>{const M=new Map(),fn=typeof f==='function'?f:t=>f[t];let s=0;for(let i=0;i<P.length-1;i++){const[ax,ay,ar]=P[i],[bx,by,br]=P[i+1],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w+1;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w+1;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/L/L),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=y*400+x,q=M.get(k);if(q&&q[0]<=d)continue;M.set(k,[d,x,y,fn(lit(ex,ey,d),s+L*t,(ex*-dy+ey*dx)/L,x,y)])}s+=L}
    return T.part([...M.values()].map(v=>[v[1],v[2],v[3]]),sep)};
  const bez=(a,b,c,r0,r1,n=12)=>Array.from({length:n+1},(_,i)=>{const u=i/n,v=1-u;return[v*v*a[0]+2*u*v*b[0]+u*u*c[0],v*v*a[1]+2*u*v*b[1]+u*u*c[1],mix(r0,r1,u)]});
  const poly=(pts,f)=>{const o=[],n=pts.length,ys=pts.map(q=>q[1]),a=Math.min(...ys),b=Math.max(...ys);for(let y=Math.round(a);y<=Math.round(b);y++){const xs=[],Y=cl(y,a+.01,b-.01);for(let i=0;i<n;i++){const[c,d]=pts[i],[e,g]=pts[(i+1)%n];if(d>Y!==g>Y)xs.push((e-c)*(Y-d)/(g-d)+c)}xs.sort((c,d)=>c-d);for(let q=0;q+1<xs.length;q+=2){const l=Math.round(xs[q]),r=Math.round(xs[q+1]);for(let x=l;x<=r;x++){const c=f(x,y,r>l?(x-l)/(r-l):.5,(y-a)/(b-a||1));if(c)o.push([x,y,c])}}}return o};
  const oval=(T,x,y,rx,ry,f,sep=1)=>{const o=[];for(let j=-Math.ceil(ry);j<=ry+1;j++)for(let i=-Math.ceil(rx);i<=rx+1;i++){const a=i/rx,b=j/ry,d=a*a+b*b;if(d<=1)o.push([x+i,y+j,typeof f==='function'?f(lit(a,b,d),a,b,d):f[lit(a,b,d)]])}return T.part(o,sep)};
  const spin=(S,B,a,px,py,qx,qy,sep=1,R=62)=>{const r=rad(-a),c=Math.cos(r),s=Math.sin(r),o=[];for(let y=Math.max(1,Math.floor(qy-R));y<Math.min(111,qy+R);y++)for(let x=Math.max(1,Math.floor(qx-R));x<Math.min(199,qx+R);x++){const u=x-qx,v=y-qy,g=B.g[Math.round(py+u*s+v*c)],k=g&&g[Math.round(px+u*c-v*s)];if(k)o.push([x,y,k])}S.part(o,sep)};
  const EK={k:C.ink,w:C.w,g:'#c8d0ec',r:C.red[2],R:C.red[1],l:C.red[3],b:C.hair[0],t:'#1c9c9c'};
  const EYE={ // the eye nearer to us; the far one is the same, a little narrower
    calm:['..rrrrr..','.rlrrrrr.','rrrrrrrrR','kkkkkkkkk','wkkkwwwwg','wkkkwwwgg','.wkwwwgg.','..ggggg..'],
    look:['..rrrrr..','.rlrrrrr.','kkkkkkkkk','wwwwwwwwg','wwkkkwwwg','wwkkkwwgg','.wwkwwgg.','..ggggg..'],
    wide:['..wwwww..','.wwwwwww.','wwwwwwwww','wwkkwwwww','wwkkwwwwg','wwwwwwwgg','.wwwwwgg.','..ggggg..'],
    up:['..rrrrr..','.wwkkwww.','wwkkkkwwg','wwkkkwwwg','wwwwwwwwg','wwwwwwwgg','.wwwwwgg.','..ggggg..'],
    down:['..rrrrr..','.rlrrrrr.','rrrrrrrrR','rrrrrrrrR','kkkkkkkkk','wkkkwwwgg','.kkkwwgg.','..ggggg..'],
    shut:['..rrrrr..','.rlrrrrr.','rllrrrrrR','rrrrrrrrR','rrrrrrrrR','kkrrrrrkk','.kkkkkkk.','..RRRRR..'],
    happy:['..rrrrr..','.rlrrrrr.','rrkkkkkrR','rkkrrrkkR','kkrrrrrkk','rrrrrrrrR','.rrrrrRR.','..RRRRR..'],
    angry:['..rrrrr..','.kkrrrrr.','rkkkkrrrR','wwkkkkkrR','wkkkwkkkk','wkkkwwwgg','.wwwwwgg.','..ggggg..'],
    hurt:['..rrrrr..','.krrrrrr.','rkkkrrrrR','rrrkkkrrR','rrrrrkkkR','rrrkkkrrR','.kkkrrRR.','..RRRRR..']};
  const MOUTH={shut:['.....','.....'],hm:['kkkk.','.....'],o:['.kkk.','kmmmk','kmtmk','.kkk.'],yell:['.kkkkkk.','kmmmmmmk','kmmttmmk','kmttttmk','.kkkkkk.'],smile:['k.....k','kkkkkkk','.kttttk','..kkkk.']};
  const MK={k:C.ink,m:'#5a0c28',t:'#ff8a7a'};
  // ---- a claw. (x,y) is the wrist, a the way it points, o how far it opens, up which side the thumb is on
  function claw(T,x,y,a,o,s,R,up=1){const g=rad(a),c=Math.cos(g),n=Math.sin(g),P=(u,v)=>[x+(u*c-v*n*-up)*s,y+(u*n+v*c*-up)*s];
    const B=(l,sep,f)=>T.blob(l.map(([u,v,r,z])=>[...P(u,v),r*s,r*s,R,z||0]),sep,f),th=(u,v)=>{const q=rad(o),d=[u*Math.cos(q)-v*Math.sin(q),u*Math.sin(q)+v*Math.cos(q)];return[14+d[0],3.6+d[1]]};
    const dots=(X,Y,t)=>t===2&&((Math.round(X)*7+Math.round(Y)*11)%23===3)?R[3]:t===1&&((Math.round(X)*5+Math.round(Y)*9)%19===2)?R[2]:null;
    // the thumb first, then the palm over its root
    B([[0,0,4.8],[5,1.8,4.6],[10,1.8,3.6],[14,.2,2.4],[17,-1.8,1.3]].map(([u,v,r])=>[...th(u,v),r]),1,dots);
    B([[4,0,5.6,0],[9,-.6,8.6,1],[14,-2,8,0],[19,-4.6,5.6,0],[24,-4.8,4.2,0],[28,-3,2.8,0],[31,-.6,1.5,0]],1,dots);
    const teeth=[];for(const[u,v]of[[19,1],[22,-.6],[25,-1]])teeth.push([...P(u,v),C.belly[3]],[...P(u+1,v),C.belly[2]]);for(const[u,v]of[[5,-2.4],[8,-1.6],[11,-1.4]]){const q=th(u,v);teeth.push([...P(...q),C.belly[3]])}if(o>8)T.part(teeth,0);
    // knobs on the outside, and the soft joint at the wrist
    for(const[u,v]of[[7,-8.6],[13,-9.6],[18,-9.4]])B([[u,v,1.5,3]],0);oval(T,x,y,3.4*s,3.4*s,C.belly,1)}
  const menuCard=(T,x,y)=>{T.part(poly([[x-9,y-13],[x+9,y-13],[x+9,y+13],[x-9,y+13]],(a,b)=>{const e=Math.min(a-x+9,x+9-a,b-y+13,y+13-b);return e<1?C.cop[0]:e<2?C.cop[2]:'#fff6de'}),1);
    T.map(['.r.....r.','rr.rrr.rr','rrrrRrrrr','.r.rRr.r.','..rrRrr..','.r.rRr.r.','...rRr...','..rrrrr..','..r.r.r..'],{r:C.red[1],R:C.red[3]},Math.round(x)-4,Math.round(y)-9);
    for(const[j,l]of[[3,9],[6,6]])T.part(Array.from({length:l},(_,i)=>[x-4+i,y+j,i%4===3?null:'#7a5a50']),0);T.part([[x-3,y+9,C.teal[1]],[x-2,y+9,C.teal[1]],[x,y+9,C.teal[1]],[x+2,y+9,C.teal[1]],[x+3,y+9,C.teal[1]]],0)};
  function hat(H,x,y,s,a){ // (x,y) is the middle of the band; s how tall, a how far the top flops
    const h=s;H.blob([[x+a*.3-8,y-13*h,7.6,6.6,C.white],[x+a*.6+8,y-14*h,8,7,C.white],[x+a*.8,y-19*h,9.4,7.4,C.white,1],[x+a*.2,y-9*h,10,9*Math.max(.5,h),C.white,-1]],1,(X,Y,t)=>{const u=(X-x-a*.5)/10,v=(y-Y)/h;return v<15&&v>4&&Math.abs(Math.sin(u*5.2))<.17?C.white[Math.max(0,t-1)]:null});
    const o=[];for(let i=-10.5;i<=10.5;i+=.5)for(let j=-3;j<=3;j+=.5){const e=i/10.5;o.push([x+i,y+j-(1-e*e)*-1.5,e<-.5?C.white[3]:e<.35?C.white[2]:e<.8?C.white[1]:C.white[0]])}H.part(o,1);
    H.part(Array.from({length:21},(_,i)=>[x-10+i,y+3.4+(1-((i-10)/10.5)**2)*1.5-1,C.teal[i<7?2:1]]),0)}
  const platter=(T,x,y)=>{oval(T,x,y,50,5.5,(t,a,b)=>b<-.45?C.steel[2]:b<.1?C.steel[a<-.4?3:2]:C.steel[b<.5?1:0]);T.part(Array.from({length:84},(_,i)=>[x-42+i,y-1+Math.sqrt(Math.max(0,1-((i-42)/42)**2))*2.4,C.steel[i<30?3:1]]),0)};
  const leaves=(T,x,y)=>{for(const[a,b,r,k]of[[-39,-2,7,0],[-28,1,6,1],[37,-2,7,0],[26,1,6,1],[-8,2,5,0],[8,2,5,1]])T.blob([[x+a-r*.5,y+b,r*.7,r*.62,C.green],[x+a+r*.5,y+b-1,r*.7,r*.6,C.green],[x+a,y+b-r*.4,r*.7,r*.6,C.green,1]],1,(X,Y,t)=>(X*3+Y*5|0)%7===0?C.green[Math.max(0,t-1)]:null);
    for(const[a,b]of[[-19,0],[18,0],[-47,1]])oval(T,x+a,y+b,5.6,4.6,(t,u,v,d)=>d>.74?C.lem[1]:d>.55?C.lem[3]:Math.abs(Math.sin(Math.atan2(v,u)*3))<.3||d<.04?C.lem[3]:C.lem[2])};
  // the silver dome, with the whole kitchen upside down in it
  const dome=(T,x,y,a)=>{const B=bossSheet(),X=100,Y=92;B.part((()=>{const o=[];for(let j=-46;j<=0;j++)for(let i=-46;i<=46;i++){const u=i/45,v=j/45,d=u*u+v*v;if(d>1)continue;const e=Math.sqrt(1-d),h=v+Math.sin(u*2.4)*.06;let c=u*.7+v*.5<-.62?3:u*.6+v*.7<-.1?2:u>.62?0:1;if(d>.74&&d<.9&&u<-.1)c=3;if(h>-.34&&h<-.26)c=Math.max(0,c-1);if(Math.hypot(u+.42,v+.62)<.13)c=3;if(d>.93&&u>.2)c=1;o.push([X+i,Y+j,j>-4?C.steel[i<-20?3:i<14?2:1]:j>-6?C.steel[0]:C.steel[c]])}return o})(),1);
    rod(B,[[X-5,Y-46,1.8],[X-4,Y-52,2],[X+4,Y-52,2],[X+5,Y-46,1.8]],C.cop,1);spin(T,B,a,X,Y,x,y,1,70)};
  function draw(p){
    const{ox,rise,sq,lean,hx,hy,hr,eyes,mouth,ms,mc,nh,na,no,fh,fa,fo,hatU,hatA,hatS,tail,fan,step,near,far,soot,pale,serve,lid,lidA,gone,ant}=p,S=bossSheet();if(gone)return S.done();
    const X=X0+ox,G=BG_+1,R=pale>.5?C.pale:C.red,Rf=pale>.5?C.pale:C.far,L=rad(lean),cs=Math.cos(L),sn=Math.sin(L);
    const rt=(d,h)=>{const v=(h*(1-sq)-14);return[X+d*cs*(1+sq*.4)+v*sn,G-14-rise-v*cs+d*sn]};
    // the tail: rings of shell going away behind him, and the fan
    {const a=rt(9,20),b=[a[0]+14,G-7-rise],c=[a[0]+27+tail*.1,G-9-rise-tail*.45],d=[a[0]+31-tail*.18,G-21-rise-tail],P=[];for(let i=0;i<=26;i++){const u=i/26,v=1-u;P.push([v**3*a[0]+3*v*v*u*b[0]+3*v*u*u*c[0]+u**3*d[0],v**3*a[1]+3*v*v*u*b[1]+3*v*u*u*c[1]+u**3*d[1],mix(11,6,u)])}
      const e=P[26],f=P[23],g=Math.atan2(e[1]-f[1],e[0]-f[0])*180/Math.PI,F=(da,l,w)=>{const q=rad(g+da*fan),E=[e[0]+Math.cos(q)*l,e[1]+Math.sin(q)*l],M=[e[0]+Math.cos(q)*l*.6,e[1]+Math.sin(q)*l*.6];rod(S,[[e[0],e[1],3],[M[0],M[1],w],[E[0],E[1],w*.72]],(t,s,z)=>s>l-1.5?C.belly[2]:Math.abs(z)<.16?R[Math.max(0,t-1)]:R[t],1)};
      F(-62,15,4.6);F(62,15,4.6);F(-32,17,5);F(32,17,5);F(0,17,5.2);
      rod(S,P,(t,s,z)=>{const m=s%6.6;return z<-.5?C.belly[m<1.3?0:Math.max(1,t)]:m<1.2?R[0]:m<2.6?R[Math.min(3,t+1)]:R[t]},1)}
    // walking legs, far ones first
    const leg=(d,f,i,rr)=>{const l=Math.max(0,Math.sin(step+i*2.1))*5*(step?1:0),h=rt(d*.45,15),t=[X+f,G-1-rise*(rise>0?.55:1)-l],k=[(h[0]+t[0])/2+Math.sign(f)*5,Math.min(h[1],t[1])-3+Math.abs(f)*.12];rod(S,[[...h,2.6],[...k,2.3]],rr,1);rod(S,[[...k,2.2],[...t,1.1]],(q,s)=>s>8?C.belly[Math.max(1,q)]:rr[q],1)};
    if(!serve){leg(8,-9,1,Rf);leg(10,16,2,Rf);leg(10,29,3,Rf);leg(-10,-27,0,R);leg(-6,-17,2.4,R);leg(5,7,1.4,R);leg(8,24,3.2,R)}
    const arm=(T,sh,h,b,s,q,o,rr,up,cuff)=>{const a=rt(...sh),e=rt(...h),dx=e[0]-a[0],dy=e[1]-a[1],D=Math.max(1,Math.hypot(dx,dy)),l=14.5,k=Math.sqrt(Math.max(0,l*l-Math.min(l*l,D*D/4)))*b,m=[a[0]+dx/2-dy/D*k,a[1]+dy/2+dx/D*k],mu=[mix(a[0],m[0],.86),mix(a[1],m[1],.86)];
      rod(T,[[...m,4.4],[...e,3.8]],(t,s)=>s>7&&s<8.4?rr[0]:rr[t],1);oval(T,m[0],m[1],4.6,4.6,rr,1);rod(T,[[...a,6.8],[...mu,6]],cuff,1);const ux=(m[0]-a[0])/l,uy=(m[1]-a[1])/l;rod(T,[[mu[0]+ux*.6-uy*4.6,mu[1]+uy*.6+ux*4.6,2.2],[mu[0]+ux*.6+uy*4.6,mu[1]+uy*.6-ux*4.6,2.2]],C.white,1);return e};
    // ---- things he holds
    const hold=(T,kind,e,a)=>{if(!kind)return;const g=rad(a),tx=e[0]+Math.cos(g)*20,ty=e[1]+Math.sin(g)*20;
      if(kind==='ladle'){const q=p.la,z=rad(q),u=[Math.cos(z),Math.sin(z)],b=[tx+u[0]*21,ty+u[1]*21];rod(T,[[tx-u[0]*11,ty-u[1]*11,1.5],[b[0],b[1],1.3]],C.wood,1);oval(T,b[0]-1,b[1]+2.4,6,4.4,C.steel);oval(T,b[0]-1,b[1]-.2,5.2,1.7,(t,i,j)=>j<-.3?C.cop[2]:C.cop[3],1)}
      if(kind==='pan'){const q=rad(p.la),u=[Math.cos(q),Math.sin(q)],b=[tx+u[0]*31,ty+u[1]*31];rod(T,[[tx-u[0]*9,ty-u[1]*9,2.2],[tx+u[0]*15,ty+u[1]*15,1.8]],(t,s)=>s<20?C.wood[t]:C.pan[t],1);T.part(poly([[b[0]-18,b[1]],[b[0]+18,b[1]],[b[0]+13,b[1]+7],[b[0]-13,b[1]+7]],(x,y,v)=>C.pan[v<.22?3:v<.5?2:v<.85?1:0]),1);oval(T,b[0],b[1],18.4,4.2,(t,i,j,d)=>d>.72?C.pan[j<0?2:3]:j<-.2?C.pan[0]:'#22141c',1)}
      if(kind==='bottle'){const q=rad(p.lb),u=[Math.cos(q),Math.sin(q)];rod(T,[[tx-u[0]*8,ty-u[1]*8,4.4],[tx+u[0]*5,ty+u[1]*5,4.4],[tx+u[0]*8,ty+u[1]*8,2],[tx+u[0]*14,ty+u[1]*14,1.8]],(t,s,z)=>s>4&&s<11?(s<5||s>10?C.cop[2]:'#fff2d0'):s>20?C.cop[t]:C.green[t],1)}
      if(kind==='menu')menuCard(T,tx-2,ty-5);
      if(kind==='plate'){for(let i=0;i<p.pl;i++)plateFlat(T,tx,ty-4-i*3.1,i)}};
    // far arm
    const farArm=()=>{const e=arm(S,[13,42],fh,1,1,0,0,Rf,1,[C.white[0],C.white[0],C.white[1],C.white[2]]);if(far==='ladle')hold(S,far,e,fa+lean);claw(S,e[0],e[1],fa+lean,fo,.84,Rf,Math.cos(rad(fa))<0?1:-1);;if(far==='bottle')hold(S,far,e,fa+lean)};if(!p.ff)farArm();
    // ---- the jacket: two rows of buttons, piped in teal
    const a1=rt(-17,43),a2=rt(17,43),b1=rt(-19,30),b2=rt(19,30),c1=rt(-17,14),c2=rt(18,14);
    S.part(poly([rt(-9,48),rt(9,48),a2,b2,c2,c1,b1,a1],(x,y,u,v)=>{const w=u-.42-Math.sin(v*3.1)*.03;const t=u<.16?3:u<.6?2:u<.86?1:0;return Math.abs(u-.62)<.025?C.white[0]:v>.62&&Math.abs(w*8+v*3-2.2)<.22?C.white[1]:C.white[t]}),1);
    // the shell shows under it: the belly plates, and an apron round it
    {const q=[rt(-20,25),rt(20,25),rt(23,7),rt(-23,7)];S.part(poly(q,(x,y,u,v)=>{const f=Math.sin(u*17+v*1.4),st=Math.floor(u*11)%2===0;const t=u<.18?2:u<.7?1:0;return v>.9?C.teal[Math.min(3,t+1)]:st?C.white[Math.min(3,t+1)]:C.teal[f>.8?Math.max(0,t-1):t]}),1);S.part(poly([rt(-20,26.5),rt(20,26.5),rt(20,22.5),rt(-20,22.5)],(x,y,u)=>C.teal[u<.25?3:u<.6?2:1]),1);
      const k=rt(-13,22);rod(S,[[k[0],k[1],1.8],[k[0]-3,k[1]+9,1.8]],C.teal,1);rod(S,[[k[0]+1,k[1],1.8],[k[0]+4,k[1]+8,1.6]],C.teal,1);oval(S,k[0],k[1],2.6,2.4,C.teal);
      // a day's work, on the front of it
      const z=rt(8,15);S.part([[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[1,2],[5,-2],[-2,3],[5,3]].map(([i,j])=>[z[0]+i,z[1]+j,C.red[2]]),0)}
    for(const h of[40,35,30])for(const d of[-8,3]){const q=rt(d,h);S.part([[0,0,C.cop[3]],[1,0,C.cop[2]],[0,1,C.cop[2]],[1,1,C.cop[1]],[2,1,C.cop[0]],[1,2,C.cop[0]],[0,2,C.cop[0]]].map(([i,j,c])=>[q[0]+i,q[1]+j,c]),0)}
    // the neckerchief
    {const k=rt(-3,45);S.part(poly([rt(-13,49),rt(12,49),rt(8,43),k,rt(-10,43)],(x,y,u,v)=>C.teal[u<.3?3:u<.65?2:1]),1);rod(S,[[k[0],k[1],2.4],[k[0]-5,k[1]+8,2.4]],C.teal,1);rod(S,[[k[0]+1,k[1],2.2],[k[0]+4,k[1]+8,2.4]],C.teal,1);oval(S,k[0],k[1],3,2.8,C.teal)}
    // ---- the head, on its own sheet round (100,60)
    const H=bossSheet(),x=100,y=60,HR=soot>.5?C.soot:R,sw=Math.sin(ant);
    // long thin feelers, blown back over the hat
    for(const i of[1,0]){const D=serve?1:0;rod(H,bez([x-7+i*5,y-9],[x-16+i*5-D*8,y-34-i*4+D*20],[x-37+i*8-D*3,y-22-i*13+sw*(2.4+i)+D*24],1.9,.8,20),(t,s)=>s%6<1.3?R[0]:R[t],1)}
    H.blob([[x,y,16.5,12.5,HR],[x-8,y+4,12,8.6,HR,1],[x+7,y+3,11,9,HR]],1,(X2,Y2,t,nx,ny)=>{const h=(X2*7+Y2*13)%31;return Y2>y+8&&t>0?C.belly[soot>.5?0:t]:t===2&&h===4?HR[3]:t===1&&h===9?HR[2]:null});
    // cheek plate: the line where the shell ends
    H.part(bez([x+8,y-9],[x+14,y+1],[x+7,y+11],1,1,16).map(q=>[q[0],q[1],HR[0]]),0);H.part(bez([x+9,y-9],[x+15,y+1],[x+8,y+11],1,1,16).map(q=>[q[0],q[1],HR[3]]),0);
    // hat, then the horn of the shell in front of it
    if(hatU<90){const Q=bossSheet();hat(Q,100,50,hatS,hatA);spin(H,Q,6+hatA*.7,100,53,x+4,y-9-hatU,1,46)}
    H.blob([[x-3,y-11,3.4,3.4,HR],[x-6,y-13,2,2.4,HR]],1);
    // eyes on short stalks
    const E=EYE[eyes],wo=eyes==='wide'?-1:0;for(const[a,b,q]of[[-15,-9,0],[1,-9,1]]){rod(H,[[x+a+5,y-3,3.2],[x+a+4,y+b+3,3]],HR,1);const m=q?E:E.map(r=>r.slice(0,8));H.map(m,soot>.5?{...EK,r:C.soot[2],R:C.soot[1],l:C.soot[3]}:pale>.5?{...EK,r:C.pale[2],R:C.pale[1],l:C.pale[3]}:EK,x+a+(q?0:1),y+b-4+wo,1)}
    // the mouth, and over it the moustache: ms how far the ends stand up, mc how much they curl
    H.map(MOUTH[mouth],MK,x-10-(mouth==='yell'?2:mouth==='smile'?1:0),y+(mouth==='yell'?7:8));
    for(const s of[-1,1]){const P=[],n=26,l=s<0?21:19;let q=s<0?180-10:10,px=x-7+s*1.5,py=y+4.5;q=s<0?172-ms*.2:8+ms*.2;for(let i=0;i<=n;i++){const u=i/n;P.push([px,py,u<.3?mix(2.6,3.4,u/.3):mix(3.4,.9,(u-.3)/.7)]);const bend=(u<.4?-1.6:mc*(u-.3)*2.4)*(1);q+=s<0?bend:-bend;px+=Math.cos(rad(q))*l*1.45/n;py+=Math.sin(rad(q))*l*1.45/n+(u<.5?.12:0)}rod(H,P,(t,ss2,z)=>Math.abs(z+.2)<.17?C.hair[2]:C.hair[t],1)}
    oval(H,x-7,y+3,3.2,2.4,HR,1);
    const N=rt(-2+hx,57+hy);spin(S,H,hr+lean,x,y+8,N[0],N[1]+8,1,64);
    if(p.ff)farArm();
    if(serve){platter(S,X,G-3);leaves(S,X,G-8)}
    // near arm, in front of everything
    {const e=arm(S,[-14,41],nh,-1,1,0,0,R,1,C.white);if(near==='bottle'||near==='ladle')hold(S,near,e,na+lean);claw(S,e[0],e[1],na+lean,no,1.1,R,Math.cos(rad(na))<0?1:-1);if(near==='pan'||near==='plate'||near==='menu')hold(S,near,e,na+lean)}
    if(lid<120&&lid>=0){for(let y=0;y<G-5-lid;y++)S.g[y].fill(null);dome(S,X,G-4-lid,lidA)}
    return clipGround(S).done()}
  const plateFlat=(T,x,y,i=0)=>oval(T,x,y,10,2.6,(t,a,b,d)=>d>.8?(b<0?C.white[2]:C.white[1]):d>.5?[C.teal[1],C.cop[1]][i%2]:C.white[3],1);
  const B0={ox:0,rise:0,sq:0,lean:0,hx:0,hy:0,hr:0,eyes:'calm',mouth:'shut',ms:0,mc:11,nh:[-31,31],na:196,no:14,fh:[31,38],fa:-84,fo:12,hatU:0,hatA:0,hatS:1,tail:6,fan:1,step:0,near:'',far:'ladle',ff:0,la:-74,lb:0,pl:0,soot:0,pale:0,serve:0,lid:-1,lidA:0,gone:0,ant:0,dx:0,y:0,size:1};
  const HIT={ox:1,lean:10,hx:3,hy:2,hr:12,eyes:'hurt',mouth:'yell',ms:60,mc:-2,nh:[-31,51],na:228,no:40,fh:[22,54],fa:-64,fo:40,hatU:5,hatA:7,tail:22,fan:1.4,far:'',ant:1.4};
  const DISH={serve:1,rise:-13,eyes:'shut',nh:[-24,37],na:332,no:3,fh:[25,38],fa:-154,fo:3,far:'',hatU:99,tail:16,ms:-14};
  const COOK={near:'pan',far:'bottle',nh:[-24,33],na:190,no:6,la:-180,fh:[-8,60],fa:-172,fo:5,lb:176,eyes:'look'};
  const panAt=p=>{const L=rad(p.lean),v=p.nh[1]*(1-p.sq)-14,g=rad(p.na+p.lean),q=rad(p.la),e=[X0+p.ox+p.nh[0]*Math.cos(L)*(1+p.sq*.4)+v*Math.sin(L),BG_+1-14-p.rise-v*Math.cos(L)+p.nh[0]*Math.sin(L)];return[e[0]+Math.cos(g)*20+Math.cos(q)*31+(p.dx||0)-1,e[1]+Math.sin(g)*20+Math.sin(q)*31]};
  // the idle: one pose melts into the next. keys = [tick it starts, pose]
  const flow=(k,len,keys,n)=>{let i=keys.length-1;while(i&&keys[i][0]>k)i--;const a={...B0,...keys[(i+keys.length-1)%keys.length][1]},b={...B0,...keys[i][1]},u=ss((k-keys[i][0]+1)/n),o={};for(const q in b)o[q]=typeof b[q]==='number'?mix(a[q],b[q],u):Array.isArray(b[q])?b[q].map((v,j)=>mix(a[q][j],v,u)):u<.35?a[q]:b[q];o.ff=a.ff||b.ff?u<1||b.ff?1:0:0;return o};
  const br=k=>{const b=Math.sin(k/80*TAU_*4);return{sq:b*.012,hy:b*.5,ant:k/80*TAU_*2,tail:6+b*2,fan:1+b*.05,nh:[-31,31+b*.6],fh:[31,38+b*.6],hr:b*.8,ms:b*3,hatA:b*.8}};
  const LUNGE={near:'pan',nh:[-29,15],na:176,la:-180,no:5,far:'',fh:[31,52],fa:-20,fo:30,lean:-14,eyes:'angry',mouth:'yell',ms:26,hatA:9,tail:26,hy:-1};
  const LID=25,WAKE=37,JUMP=43,HATL=53,THROW=26,PHIT=33,LIGHT=17,FHIT=36;
  const go=i=>THROW+i*2.6;
  MONSTERS.lobsterchef=boss4(draw,B0,{
    arrive:[[(k,u)=>({...DISH,lid:0,dx:112*Math.pow(1-u,2)}),13],[k=>({...DISH,lid:[0,3,0,0,4,1,0,0,0,6,2,0][k]||0,lidA:[0,-4,0,0,5,2,0,0,0,-8,-3,0][k]||0,dx:0}),LID-13],[(k,u)=>({...DISH,lid:8+u*108,lidA:-14*u*3}),6],[DISH,WAKE-LID-6],[{...DISH,eyes:'look'},4],[{...DISH,eyes:'wide',mouth:'o',ms:30,mc:3,rise:-9},2,1],
      [{rise:12,serve:0,eyes:'angry',mouth:'yell',hatU:99,far:'',nh:[-34,44],na:222,no:36,fh:[25,46],fa:-60,fo:36,tail:24,ms:22},4,2],[{sq:.12,far:'',eyes:'angry',hatU:99,nh:[-32,28],na:188,mouth:'hm'},3,2],[{far:'',eyes:'up',hatU:99,mouth:'o',hr:6,ms:6},HATL-JUMP-7,2],[{far:'',eyes:'shut',hatS:.55,hatU:-3,hy:-3,sq:.06},3,1],[k=>({far:'ladle',eyes:'angry',mouth:'hm',hatS:1+.12*Math.cos(k*1.6)*Math.pow(.7,k),nh:[-33,33],no:k===3||k===6?0:30,ms:10}),9,3],[{},5,4]],
    idle:[[k=>{const o=flow(k,80,[[0,{}],[8,{ff:1,fh:[7,37],fa:-164,fo:6,la:-152,eyes:k<13?'down':'shut',mouth:'o',hr:-4,tail:3}],[27,{eyes:'up',mouth:'hm',hr:6,hx:1,fh:[31,37]}],[41,{nh:[-20,44],na:288,no:2,eyes:'shut',mouth:'o',hr:6}],[50,{nh:[-34,46],na:208,no:38,eyes:'happy',mouth:'smile',hr:-5,hx:-2,ms:19,tail:16,fan:1.3,fh:[31,41]}],[65,{}]],7),b=br(k);for(const q of['sq','hy','tail','hr','ms','hatA'])o[q]+=b[q]-(q==='tail'?6:0);o.nh=[o.nh[0],o.nh[1]+b.nh[1]-31];o.fh=[o.fh[0],o.fh[1]+b.fh[1]-38];o.ant=b.ant;if(k>14&&k<24&&k%4<2)o.la-=9;if(k>32&&k<40&&k%4<2)o.ms+=12;if(k===4||k===5)o.no=2;if(k===73||k===74)o.eyes='shut';return o},80]],
    plates:[[{near:'plate',pl:5,nh:[-29,37],na:220,no:8,far:'',fh:[27,46],fa:-120,eyes:'look',mouth:'hm',hr:-4},6,5],[k=>({near:'plate',pl:Math.max(0,4-(k>>1)),nh:[-30,40+(k%4<2?6:-3)],na:244,no:30,far:'',fh:[27,42+(k%4<2?-3:7)],fa:-66,fo:30,eyes:'up',mouth:k%8<4?'o':'smile',hr:7,step:k*.5,tail:14,sq:k%4<2?.03:-.02,ms:12}),THROW-8,2],[{near:'',nh:[-14,60],na:290,no:20,far:'',fh:[30,34],fa:-10,lean:11,hr:6,eyes:'angry',mouth:'hm',tail:22,hatA:-4},2,2],
      [k=>{const i=Math.min(4,Math.floor(k/2.6)),hot=k/2.6-i<.62||k>12;return hot?{near:'',far:'',nh:i%2?[-24,28]:[-38,44],na:i%2?222:178,no:42,fh:[29,56],fa:-40,fo:42,lean:-12,eyes:'angry',mouth:'yell',tail:20,hatA:6,ms:20,ox:-5}:{near:'',far:'',nh:[-26,50],na:250,no:22,fh:[28,44],fa:-70,fo:18,lean:-3,eyes:'angry',mouth:'hm',tail:16,hatA:-1,ox:-2}},14,1],
      [k=>{const n=[0,1,2,3].filter(i=>k+40>=go(i)+17.5).length;return{near:n?'plate':'',pl:n,nh:[-31,40-(n&&k%3===0?3:0)],na:232,no:14,far:'',fh:[27,40],fa:-56,eyes:n<4?'look':'up',mouth:n<4?'hm':'o',hr:n<4?-2:8,tail:12,lean:2}},21,3],[{near:'plate',pl:4,nh:[-31,40],na:232,no:14,far:'',fh:[24,52],fa:-66,fo:36,eyes:'happy',mouth:'smile',hatS:.82,ms:20},9,2],[{},6,5]],
    flambe:[[COOK,7,6],[k=>({...COOK,lb:152,hr:-5,nh:[-24,33+(k%2)],eyes:'down',mouth:'hm'}),LIGHT-7,2],[{...COOK,far:'',fh:[21,54],fa:-72,fo:40,eyes:'wide',mouth:'yell',hr:12,lean:9,hx:4,ms:45,mc:4,hatA:8,hatU:3,tail:20},5,1],[k=>({...COOK,far:'',fh:[25,48],fa:-72,fo:30,eyes:'happy',mouth:'smile',hr:3,nh:[-26+Math.cos(k*.9)*2,34+Math.sin(k*.9)*2.6],ms:14,lean:3,tail:12}),6,2],[{...COOK,far:'',nh:[-14,29],la:-172,eyes:'angry',mouth:'hm',lean:13,hr:-6,tail:28,sq:.08,fh:[21,42],fa:-74},4,3],
      [(k,u)=>({...LUNGE,dx:-40*u,step:k*2+1}),3,1],[k=>({...LUNGE,dx:-40-Math.min(3,k),nh:[-29,15],step:0}),8,1],[(k,u)=>({near:'pan',nh:[-27,33],na:190,la:-178,no:6,far:'',fh:[29,46],fa:-50,eyes:'wide',mouth:'o',soot:1,dx:-43*(1-u),step:k*1.4+1,lean:-4,hatA:-4,ms:40,mc:-4}),10,2],
      [k=>({near:'pan',nh:[-27,33],na:190,la:-178,no:6,far:'',soot:1,eyes:k===5||k===6||k===10?'shut':'look',mouth:'hm',ms:34-k*2,mc:-4+k}),12,2],[k=>({near:'pan',nh:[-27,33],na:190,la:-178,far:'',soot:k<4?1:0,hr:wob(k,7),eyes:'shut',hatA:wob(k,4),ms:wob(k,14)}),6,1],[{},6,5]],
    hurt:[[HIT,5,1],[{ox:2,lean:-6,hatU:-7,hatS:.8,eyes:'shut',mouth:'o',ms:-24,nh:[-26,46],na:260,fh:[26,44],fa:-80,far:'',tail:0},4,2],[{hatU:2,far:'',eyes:'angry',mouth:'hm'},1,1],[{},4,3]],
    escape:[[HIT,5,1],[{far:'',eyes:'up',mouth:'o',nh:[-31,34],na:210,no:30,hr:5},9,3],[{far:'',near:'menu',nh:[-29,37],na:200,no:6,eyes:'down',mouth:'hm',hr:-5},11,2],[k=>({far:'',near:'menu',nh:[-29,37],na:200,no:6,eyes:'happy',mouth:'smile',hr:-3+(k%4<2?3:0),ms:12}),8,2],[{far:'',near:'menu',nh:[-29,37],na:200,no:6,eyes:'down',mouth:'shut',hr:-9,hx:-2,ms:-4},7,3],
      [{far:'',near:'menu',nh:[-26,33],na:190,no:6,fh:[24,50],fa:-90,fo:4,eyes:'wide',mouth:'shut',hr:4,ms:0,pale:0},6,1],[k=>({far:'',pale:1,nh:[-30,50],na:236,no:40,fh:[23,52],fa:-72,fo:40,eyes:'wide',mouth:'yell',ms:58,mc:-2,hatU:6+k*3.5-k*k*.35,hatA:4,ox:wob(k,1),tail:26,fan:1.5,step:0}),9,1],[{far:'',pale:1,hatU:99,sq:.14,lean:-18,eyes:'shut',mouth:'hm',tail:-4,fan:.5,nh:[-36,22],na:190,no:4,fh:[4,28],fa:-174,fo:4,ms:20},4,3],
      [(k,u)=>({far:'',pale:1,hatU:99,rise:Math.sin(u*3.14)*18,lean:-24,eyes:'wide',mouth:'yell',tail:34,fan:1.6,nh:[-40,36],na:184,no:10,fh:[-6,42],fa:-176,fo:10,ms:-26,mc:3,dx:52*u}),6,1],[{far:'',pale:1,hatU:99,sq:.14,lean:-18,eyes:'shut',mouth:'hm',tail:-4,fan:.5,nh:[-36,22],na:190,no:4,fh:[4,28],fa:-174,fo:4,dx:52},3,2],[(k,u)=>({far:'',pale:1,hatU:99,rise:Math.sin(u*2.2)*24,lean:-26,eyes:'wide',mouth:'yell',tail:34,fan:1.6,nh:[-40,36],na:184,no:10,fh:[-6,42],fa:-176,fo:10,ms:-26,mc:3,dx:52+88*u,size:1-u*.8}),7,1],[{gone:1,size:.01},24]]
  },{hits:{plates:PHIT,flambe:FHIT},shake:{arrive:JUMP+6,plates:PHIT,flambe:FHIT},gone:106});
  MONSTERS.lobsterchef.base=B0;

  // ---- what he throws about
  const L=MONSTERS.lobsterchef.moves,FIRE=C.fire,STEAM=['#a8a0c4','#d8d4ea','#f4f2fc','#ffffff'],INK=C.ink;
  const kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})());
  const put=(p,g,x,y,a=0,sx=1)=>{const h=g.length,w=g[0].length,s=Math.sin(-a),c=Math.cos(-a),R=Math.ceil(Math.hypot(w,h)/2);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const u=(i*c-j*s)/sx,v=i*s+j*c,q=g[Math.round(h/2+v)],k=q&&q[Math.round(w/2+u)];if(k)p(x+i,y+j,k)}};
  // a plate in the air, face on or edge on
  const dish=(p,x,y,f,i)=>{const g=stamp('d'+Math.round(f*6)+i%2,26,26,T=>oval(T,13,13,10,Math.max(2,10*f),(t,a,b,d)=>d>.8?C.white[a+b<0?3:1]:d>.62?C.white[2]:d>.46?[C.teal[1],C.red[1]][i%2]:d>.36?C.white[1]:Math.abs(Math.sin(Math.atan2(b,a)*2.5))>.85&&d>.08&&d<.24?[C.teal[2],C.cop[2]][i%2]:C.white[a+b<.1?3:2],1));put(p,g,x,y)};
  const flame=(p,x,y,h,w,k,lean=0)=>{if(h<2)return;const n=Math.ceil(h);for(let j=0;j<n;j++){const v=j/n,W=w*(v<.22?.7+v*1.4:1-Math.pow((v-.22)/.78,1.2)),c=x+Math.sin(v*4.6-k*.9)*w*.45*v+lean*v*h;for(let i=-Math.ceil(W)-1;i<=W+1;i++){const d=Math.abs(i)/Math.max(.6,W);if(d>1+1/Math.max(.8,W))continue;p(c+i,y-j,d>1?'#8a1c28':d>.74?FIRE[0]:d+v*.6>.76?FIRE[1]:d+v*.8>.46?FIRE[2]:FIRE[3])}}};
  const steam=(p,k,x,y,seed,n=4,up=1.5)=>{if(k<0||k>18)return;for(let i=0;i<n;i++){const u=k-i*1.4;if(u<0)continue;const r=2.4+u*.3,X=x+Math.sin(u*.45+i*2+seed)*(1+u*.4),Y=y-u*up-i;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(a*a+b*b<=r*r&&fxRand((a|0)*7+(b|0)*13+i,seed)>u/15)p(X+a,Y+b,a+b<-r*.4?STEAM[3]:a+b<r*.6?STEAM[2]:STEAM[1])}};
  const hatAt=(p,x,y,a,s=1)=>put(p,stamp('hat'+s,40,44,T=>hat(T,20,36,s,0)),x,y-14,a);
  const shards=(p,k,x,y,n,seed)=>{if(k<0||k>16)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*TAU_,v=2+fxRand(i,seed+1)*2.4,X=x+Math.cos(a)*v*k,Y=Math.min(GY+2,y+Math.sin(a)*v*k*.6-2.6*k+.3*k*k);for(let q=0;q<3;q++)p(X+q,Y+(q+k>>1)%2,q?C.white[3]:C.teal[1]);p(X+1,Y+1,C.white[1])}};
  // the way a plate goes: out to the student, round behind, and home
  const way=(i,u)=>{const x0=X0-40,y0=GY-46,ty=GY-22-(i*17%27),b=i%2?-1:1;if(u<1)return[mix(x0,HX+4,u),mix(y0,ty,u)-Math.sin(u*3.14)*8*b];const v=(u-1)/1.5,q=v*3.1416;if(v<1)return[mix(HX+4,X0-46,v)-Math.sin(q)*(34-v*20),mix(ty,GY-50,v)-Math.sin(q)*(34+i*3)*(i===4?1.35:1)];return null};
  // round and round: up over the hat, and back in front of the apron
  const round=(k,i,t)=>{const a=((k-8)*.3-i*1.2566)+3.1416,c=Math.cos(a),s=Math.sin(a),e=ss((k-t+3)/3),X=X0-3+c*44,Y=s<0?GY-50+s*35:GY-50+s*10;return[mix(X,X0-40,e),mix(Y,GY-46,e)]};
  BOSS_FX.lobsterchef=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=(mv==='idle'?L.idle[((k%80)+80)%80]:L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))])[0],x=X0;
    if(mv==='arrive'){for(let i=0;i<5;i++)puff(p,k-i*2.4,x+88-i*20,GY,7,BC.snow,i);for(const t of[14,17,22])for(const s of[-1,1])steam(p,k-t,x+s*46,GY-6,t+s,3,1);for(const t of[14,17,22])star(p,k-t,x+(t%2?-20:18),GY-44,7,STEAM);
      const o=k-LID;for(const i of[0,1,6])for(const e of[0,1])steam(p,o-e*3-(i%2),x-46+i*15,GY-16-e*14,i+e,4,2.6);ring(p,o,x,GY-6,30,84,STEAM,.3,8);star(p,o,x,GY-50,20,['#8490b6','#c8d2e8','#ffffff','#ffffff']);glint(p,k-LID-7,x-37,GY-10,4);
      // the plate he was on, and the salad
      const j=k-JUMP;if(j>=0&&j<18){put(p,stamp('plat',110,16,T=>platter(T,55,8)),x+j*j*.5,GY-3-Math.sin(Math.min(1,j/12)*3.14)*9,0);for(let i=0;i<12;i++){const a=3.5+fxRand(i,2)*2.4,v=2.4+fxRand(i,3)*3,X=x+Math.cos(a)*v*j*1.1,Y=GY-10+Math.sin(a)*v*j+.32*j*j;if(Y<GY+3)for(const[q,w]of[[0,0],[1,0],[0,1],[1,1],[2,0],[-1,1]])p(X+q,Y+w,i%4?C.green[q+w<1?3:1]:C.lem[q+w<1?3:1])}}
      puff(p,k-JUMP-4,x-20,GY,11);puff(p,k-JUMP-4,x+22,GY,11,BC.snow,4);ring(p,k-JUMP-4,x,GY+2,16,70,BC.snow,.22,9);
      // the hat was up there with the lid
      const h=HATL-k;if(h>0&&h<8)hatAt(p,x+3+Math.sin(h)*2,GY-66-h*h*1.3,Math.sin(h*.9)*.4);puff(p,k-HATL,x-12,GY-66,5,STEAM,2);puff(p,k-HATL,x+18,GY-66,5,STEAM,5)}
    if(mv==='idle'){const q=k%80;if(q>=49&&q<57){glint(p,q-49,x-62,GY-62,5,['#d9304f','#ff7d92','#ffd0d8','#ffffff']);}if(q>=51&&q<70)for(let i=0;i<2;i++){const u=q-51-i*4;if(u<0||u>13||u>10&&u%2)continue;const X=x-66-u*1.6+Math.sin(u*.6+i)*1.6,Y=GY-54-u*1.5-i*3;['.kk.kk.','kpwkrrk','kwrrrrk','krrrrrk','.krrrk.','..krk..','...k...'].forEach((l,b)=>[...l].forEach((c,a)=>{if(c!=='.')p(X+a-3,Y+b-3,c==='k'?'#7a1238':c==='p'?'#ff9ab0':c==='w'?'#ffffff':'#ee4060')}))}}
    if(mv==='plates'){const cx=x-2,cy=GY-58;
      for(let i=0;i<5;i++){const up=8+i*4.2,t=go(i);if(k>=up&&k<t){const J=round(k,i,t);const X=J[0],Y=J[1];dish(p,X,Y,.25+.75*Math.abs(Math.cos(k*.45+i)),i);if(k-up<1)star(p,0,X,Y,6,BC.snow)}
        else if(k>=t){const u=(k-t)/7,w=way(i,u);if(w){for(let q=1;q<6;q++){const v=way(i,Math.max(0,u-q*.045));for(let e=-7+q;e<=7-q;e+=2)p(v[0]+3,v[1]+e,q<3?'#ffffff':'#bfe8e4')}dish(p,w[0],w[1],.3+.7*Math.abs(Math.cos(k*.8+i)),i)}
          star(p,Math.floor(k-t-7),HX+10,GY-22-(i*17%27),i?10:17,['#17848e','#44c4b8','#ffe27a','#ffffff']);bits(p,Math.floor(k-t-7),HX+10,GY-24,10,['#17848e','#44c4b8','#b0f4e0','#ffffff'],{sp:3.6,up:2,seed:i,life:11})
          if(i<4)glint(p,Math.floor(k-t-17.5),x-48,GY-56,4,BC.snow)}}
      const l=go(4)+17.5;if(k>=l&&k<l+12){const j=Math.min(1,(k-l)/3);dish(p,mix(x-46,x+4,j),mix(GY-50,GY-91,j)-Math.sin(j*3.14)*6+(j>=1?1:0),j<1?.7:.24,4);star(p,Math.floor(k-l-3),x+4,GY-90,8,BC.gold)}}
    if(mv==='flambe'){const[px,py]=panAt(P);if(k>=9&&k<LIGHT)for(let i=0;i<9;i++){const u=(k*.3+i*.111)%1;const X=x-61-u*8,Y=mix(GY-49,py-1,u*u);p(X,Y,u<.5?'#fff2b0':'#ffc24a');p(X+1,Y,'#e89a2c');p(X,Y+1,'#ffc24a')}
      const f=k-LIGHT;if(f>=0&&k<33){const h=f<5?Math.min(72,24+f*22):40+Math.sin(k*1.1)*5,qx=px,qy=py;for(let i=-2;i<=2;i++)flame(p,qx+i*7,qy+2-Math.abs(i),h*(1-Math.abs(i)*.24)+Math.sin(k*1.3+i*2)*5,6.6-Math.abs(i)*.6,k+i*2,k>27?.4:.05);star(p,f,qx,qy-18,24,FIRE);bits(p,f,qx,qy-20,26,FIRE,{sp:4.6,up:2.6,seed:3,life:14})}
      if(k>=33&&k<FHIT)for(let i=0;i<7;i++)flame(p,px-14+6*i,py+1-(i%2),30-i*2,5,k+i,.8);
      for(let i=0;i<6;i++)puff(p,k-33-i*.5,x+20-i*16,GY,9,BC.snow,i);
      const h=k-FHIT;star(p,h,HX+8,GY-20,24,FIRE);if(h>=0&&h<15){const z=h<7?1:1-(h-7)/8;for(let i=0;i<7;i++)flame(p,HX-20+i*8,GY+2-Math.abs(i-3)*.4,(26+((i*5)%4)*9)*Math.min(1,(h+1)/2)*z,5.4,k+i*2,.04*(i-3));
        if(h<7)for(let i=-26;i<=26;i++){const e=Math.sqrt(1-(i/26.5)**2)*4;for(let j=0;j<5;j++)p(HX+4+i,GY+1+e+j-Math.max(0,h-1)*.6,j===0?C.pan[3]:j===4?INK:C.pan[i<-12?2:i<10?1:0])}}
      ring(p,h,HX+4,GY+1,16,56,FIRE,.3,8);bits(p,h,HX+4,GY-24,34,FIRE,{sp:4.6,up:3,seed:8,life:16});for(let i=0;i<4;i++)steam(p,k-48-i*5,x-30+(i%2)*52,GY-56,i+3,3,1.5);if(k>=66&&k<74)bits(p,(k-66)%8,x-6,GY-52,22,C.soot,{sp:3.4,up:1,seed:5,life:8})}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<12){star(p,k,x-22,GY-44,16,BC.gold);bits(p,k,x-16,GY-44,22,[C.red[1],C.red[2],C.belly[2],'#ffffff'],{sp:4,up:2.2,seed:4,life:14});if(mv==='stun'&&k>4&&k<24)for(let i=0;i<4;i++){const a=k*.34+i*1.571;dish(p,x-2+Math.cos(a)*26,GY-84+Math.sin(a)*5,.3,i)}}
    if(mv==='escape'){const m=k-6;if(m>=0&&k<14){const u=m/8;put(p,stamp('menu',24,32,T=>menuCard(T,12,16)),x-26-u*32+Math.sin(u*7)*6,GY-86+u*34,Math.sin(u*8)*.5)}if(k>=33&&k<39)for(const[a,b]of[[0,0],[5,-3],[10,-5]])for(let q=0;q<5;q++)p(x-24+a*1.6,GY-88+b-q,'#3a3460');
      const d=k-46;if(d>=0){const u=Math.min(1,d/12);put(p,stamp('menu',24,32,T=>menuCard(T,12,16)),x-52-u*8+Math.sin(u*6)*5,mix(GY-46,GY-1,u*u),u<1?Math.sin(u*7)*.6:1.45)}
      if(k===46||k===47)star(p,k-46,x-24,GY-66,14,BC.snow);
      // the hat goes up when he does not
      const j=k-55;if(j>=0&&k<104){const up=j<12?GY-88-j*9+j*j*1.36:GY,g=k-90,gx=x+3+Math.min(j,12)*.8+(g>0?g*g*2:0);if(gx<218)hatAt(p,gx,Math.min(GY-3,up)+(j>11&&j<14?1:0),j<12?j*.52:g>0?.3:0);puff(p,j-12,x+12,GY,7);
        // and somebody comes back for it, or his arm does
        if(k>=76&&k<104){const r=k<87?mix(230,x+22,ss((k-76)/9)):g>0?x+22+g*g*2:x+22,o=k<87?34:2,A=stamp('arm'+(o>9),112,34,T=>{rod(T,[[30,17,4.6],[56,17,4.4],[82,17,4.4],[110,17,4.6]],(t,s)=>s%26<2?C.pale[0]:C.pale[t],1);claw(T,32,17,180,o,.95,C.pale,1)});if(k<102)for(let q=0;q<34;q++)for(let i=0;i<112;i++){const c=A[q][i];if(c)p(r-4+i,GY-27+q+(k>=80&&k<83?wob(k,1):0),c)}if(k===87)star(p,1,x+8,GY-9,7,BC.gold)}}
      for(const[t,X]of[[62,x],[71,x+52]]){puff(p,k-t,X-20,GY,13,BC.snow,t);puff(p,k-t,X+4,GY,12,BC.snow,t+3);bits(p,k-t,X-10,GY-4,20,BC.snow,{sp:4.4,up:2,seed:t,life:12,dir:-1.4})}for(let i=0;i<6;i++){const y=GY-50+i*8,o=k>=62&&k<68||k>=71&&k<77;if(o)for(let q=0;q<18;q++)p(x-62+(k>=71?52:0)-i%2*8+q,y,q<8?'#c8d2e8':'#ffffff')}}
  };
}
