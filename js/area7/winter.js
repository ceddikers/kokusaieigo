'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- General Winter: the winter itself, wearing the armour of a giant because it has to stand up in something. There is
// nobody inside, only a blizzard and two cold lights. He is very old and very proper, and small birds like to sit on him.
{
  const C={k:['#060818','#111a3e','#23356e','#4c6cb4'],lace:['#1f4d8c','#3f8ccc','#8fd4f8','#e6faff'],steel:['#34467c','#7090cc','#c4dcf8','#ffffff'],ice:['#2f78c4','#6cc0f0','#b8ecff','#ffffff'],snow:['#8ea6da','#c8daf4','#eef5ff','#ffffff'],
    flag:['#0c1238','#18235c','#2a3d8c','#4a66bc'],glow:'#7fe4ff',fan:['#0d1434','#1c2a5c','#34508e','#7ba4dc']};
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  // plates tied in rows with frost-blue cord. Corners: top left, top right, bottom right, bottom left
  function lam(T,a,b,c,d,rows,lit=1,sep=1){
    const o=[],W=Math.max(Math.hypot(b[0]-a[0],b[1]-a[1]),Math.hypot(c[0]-d[0],c[1]-d[1])),H=Math.max(Math.hypot(d[0]-a[0],d[1]-a[1]),Math.hypot(c[0]-b[0],c[1]-b[1])),nu=Math.ceil(W*1.6),nv=Math.ceil(H*1.6);
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,x=(a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v,y=(a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v,q=v*rows,f=q%1,row=Math.floor(q),s=u<.32?0:u<.74?1:2,st=Math.floor(u*W/2)%2;
      const z=f<.26?C.k[lit?3-Math.min(2,s):1]:f<.56?C.k[Math.max(0,2-s)]:f<.8?(st?C.lace[s<1?1:0]:C.k[1]):C.k[0];
      o.push([x,y,u<.05?C.steel[1]:u>.95?C.k[2]:v>.96?C.lace[u<.5?2:1]:z])}
    return T.part(o,sep);
  }
  const caps=(T,pts,h=2.2)=>{const o=[];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*1.4);for(let k=0;k<=n;k++){const u=k/n,x=mix(a[0],b[0],u),y=mix(a[1],b[1],u),t=h*(.55+.45*Math.sin(x*.8+y*.5)+.2*fxRand(Math.round(x),7));for(let q=-t;q<=.6;q+=.7)o.push([x,y+q,q>-.2?C.snow[1]:q<-t+1?'#ffffff':C.snow[2]])}}T.part(o,0)};
  const drips=(T,pts,seed=0)=>{pts.forEach(([x,y,l],i)=>{for(let q=0;q<l;q++){T.part([[x,y+q,q<l*.5?C.ice[2]:C.ice[1]],...(q<l*.55?[[x+1,y+q,C.ice[1]]]:[])],0)}})};
  // the blizzard that is him: driven snow winding round the lines of a body, seen wherever there is no plate
  const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>fxRand((a%97+97)*3+1,(b%89+89)*5+2);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
  function gale(T,axes,w,n=1){for(const[a,b,r0,r1]of axes){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,o=[],R0=Math.max(r0,r1)+4;
    for(let y=Math.floor(Math.min(a[1],b[1])-R0);y<=Math.max(a[1],b[1])+R0;y++)for(let x=Math.floor(Math.min(a[0],b[0])-R0);x<=Math.max(a[0],b[0])+R0;x++){const px=x-a[0],py=y-a[1],t=(px*ux+py*uy)/l;if(t<-.05||t>1.05)continue;const d=-px*uy+py*ux,R=mix(r0,r1,t)*n,e=d/R,N=vn(x*.16-w*1.6,y*.16+a[0]),rag=.6+.85*vn(t*l*.32+a[0],w*1.5+(d>0?9:3));if(Math.abs(e)>rag)continue;
      const c0=Math.asin(Math.max(-1,Math.min(1,e*.85))),v=Math.sin(t*l*.62-c0*2+w*2+N*4.2)*.8+(N-.5)*1.1-e*.35,c=v>.5?'#ffffff':v>.05?'#d5e9fd':v>-.35?'#94bcf0':v>-.82?'#5478cc':'#2f459c';o.push([x,y,c])}
    T.part(o,1)}}
  const flecks=(T,axes,w,n)=>{const o=[];axes.forEach(([a,b,r0,r1],q)=>{for(let i=0;i<6*n;i++){const u=((fxRand(i,q+8)+w*.16)%1+1)%1,t=fxRand(i,q+20),R=mix(r0,r1,t)+3+u*9,s=i%2?1:-1,l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=mix(a[0],b[0],t)-(b[1]-a[1])/l*R*s+u*5,y=mix(a[1],b[1],t)+(b[0]-a[0])/l*R*s-u*6;o.push([x,y,'#ffffff']);if(i%3===0)o.push([x+1,y,'#a9d0f6'])}});return o};
  const WIN=['......ww.......','......ww.......','.....wwwwwww...','....wwwwwwww...','...ww....ww....','..wwww..ww.....','.ww..wwww......','......wwww.....','....wwwwwwww...','..wwww....wwwww','.www........www','......ww.......','.......www.....','........ww.....','.....ww........','......wwww.....','........www....'];
  // the banner on his back: 冬, winter
  function banner(T,x,y,w,limp,len=1){
    T.limb([x-1,BG_-46],[x+1,y-2],2.2,1.8,C.steel,1).blob([[x+1,y-3,2.4,2.4,C.ice]],1);T.limb([x+1,y],[x+22*(1-limp*.55),y+limp*9],1.8,1.6,C.steel,1);
    const o=[],W=21,H=Math.round(48*len),sw=1-limp;for(let j=0;j<=H;j++){const v=j/48,sh=Math.round(Math.sin(v*4.6-w)*(v*v*6)*sw+v*v*6*sw),k=Math.cos(v*5.2-w);for(let i=0;i<=W;i++){const u=i/W;if(j>H-4&&Math.sin(i*1.35)>.35+(H-j)*.2)continue;const f=limp>.3?Math.sin(i*1.3)*limp:0,l=k*sw-u*.35+f,t=l>.3?2:l>-.45?1:0;let c=C.flag[t];if(i<1||i>W-1||j<1)c=C.lace[t?2:1];const gx=i-3,gy=j-5;if(gx>=0&&gx<15&&gy>=0&&gy<17&&WIN[gy][gx]==='w')c=t?'#ffffff':C.snow[1];
      if(j>28&&j<34&&FL5[j-29]&&FL5[j-29][i-8]==='w')c=C.lace[2];o.push([x+1+i*(1-limp*.5)+sh,y+1+j+u*limp*9,c])}}
    T.part(o,1);
  }
  const FL5=['w.w.w','.www.','wwwww','.www.','w.w.w'];
  // his sword: a waterfall that froze while it was falling
  function sword(T,h,a,len=66,drip=1){const A=rad(a),ux=Math.cos(A),uy=Math.sin(A),o=[],nx=-uy,ny=ux;for(let t=0;t<=len;t+=.5){const u=t/len,hw=(3.6-u*u*2.6)*(u>.93?(1-u)/.07:1)+(Math.sin(t*.7)*.3),bend=-u*u*3;for(let d=-hw;d<=hw;d+=.5){const f=Math.sin(d*2.6+Math.sin(t*.18)*1.4),e=d/hw;o.push([h[0]+ux*t+nx*(d+bend),h[1]+uy*t+ny*(d+bend),Math.abs(e)>.82?'#ffffff':f>.35?C.ice[3]:f>-.35?C.ice[2]:C.ice[1]])}}T.part(o,1);
    if(drip)for(let i=0;i<7;i++){const t=len*(.16+i*.115),l=3+fxRand(i,8)*5,x=h[0]+ux*t,y=h[1]+uy*t+2.5;for(let q=0;q<l;q++)T.part([[x,y+q,q<l*.6?C.ice[2]:C.ice[1]],...(q<l*.4?[[x+1,y+q,C.ice[3]]]:[])],0)}
    T.limb([h[0]-ux*1,h[1]-uy*1],[h[0]-ux*13,h[1]-uy*13],3.6,3.4,C.k,1);for(let i=2;i<13;i+=3)T.part([[h[0]-ux*i,h[1]-uy*i,C.lace[2]],[h[0]-ux*i+nx,h[1]-uy*i+ny,C.lace[1]]],0);T.blob([[h[0],h[1],3.6,3.6,C.steel]],1)}
  // the war fan: a lacquered gourd shape with a snow crystal
  function fan(T,h,a){const O=bossSheet(),D=(x,y)=>Math.max(1-Math.hypot((x-100)/14,(y-33)/9.4),1-Math.hypot((x-100)/11.8,(y-18)/9.2),1-Math.hypot((x-100)/11,(y-26)/12)),e=[];
    for(let y=6;y<46;y++)for(let x=82;x<=118;x++){const d=D(x,y);if(d<0)continue;const l=(x-100)*.05+(y-26)*.03;e.push([x,y,d<.1?C.ice[l<-.2?3:l<.3?2:1]:d<.19?C.k[1]:C.fan[l<-.35?3:l<.05?2:l<.5?1:0]])}O.part(e,1);
    O.limb([100,60],[100,40],3,2.6,C.steel,1);O.limb([100,41],[100,10],1.5,1.2,C.steel,0);O.map(['....w....','.w..w..w.','..w.w.w..','...www...','wwwwcwwww','...www...','..w.w.w..','.w..w..w.','....w....'],{w:'#dff6ff',c:C.glow},96,22);O.blob([[100,61,2.6,2.6,C.ice]],1);
    const r=-rad(a),c=Math.cos(r),q=Math.sin(r),o=[];for(let j=-50;j<=10;j++)for(let i=-50;i<=50;i++){for(const J of[0]){const X=Math.round(100+i*c-j*q),Y=Math.round(56+i*q+j*c),k=O.g[Y]&&O.g[Y][X];if(k)o.push([h[0]+i,h[1]+j,k])}}T.part(o,1)}
  const EYES={on:['GG.........GG','WWWg.....gWWW','.GWWG...GWWG.','..ggg...ggg..'],slit:['.............','Ggg.......ggG','.GWWWg.gWWWG.','.............'],wide:['.gGGg...gGGg.','gGWWG...GWWGg','gGWWG...GWWGg','.gGGg...gGGg.'],soft:['.............','.gGGg...gGGg.','.GWWG...GWWG.','.............'],shut:['.............']};
  // his parts, each with the place it holds
  const PART=['legL','legR','skirt','chest','sodeL','sodeR','armL','armR','helm'];
  function draw(p){
    const{sq=0,lean=0,head=[0,0],nod=0,eyes='on',hl=[-39,-25],hr=[28,-24],bend=[-5,7],draws=0,sa=150,fanOn=0,fa=-24,w=0,sl=66,gust=1,limp=0,blen=1,burst=0,come=9,fall=0,sink=0,feet=[0,0],step=[0,0],bird=[0,0,0],spread=0,lights=1,sh=[0,0]}=p,S=bossSheet(),X=BX+1,G=BG_;
    const by=G-57+sq,hx=X-4+head[0]+lean*.7,hy=by-13+head[1],cx=X+lean*.4;
    // where each part is: flying in, blown apart, or falling down
    const CEN={legL:[X-19,G-12],legR:[X+20,G-12],skirt:[cx,G-26+sq],chest:[cx,by+9],sodeL:[cx-30,by+8],sodeR:[cx+31,by+8],armL:[X+hl[0],G+hl[1]],armR:[X+hr[0],G+hr[1]],helm:[hx,hy]};
    const LAND={legL:[-9,8,-62],legR:[12,9,70],skirt:[2,24,4],chest:[-1,30,-14],sodeL:[-22,42,-78],sodeR:[20,41,82],armL:[-10,26,60],armR:[18,30,-70],helm:[-2,48,10]},WHEN={sodeR:0,sodeL:1,armR:2,armL:2.6,chest:3.6,legL:4.4,legR:4.8,skirt:4.2,helm:7},FROM={legL:[-10,-60,60],legR:[40,-40,-50],skirt:[60,-30,120],chest:[70,-60,-160],sodeL:[-70,-40,120],sodeR:[60,-70,-120],armL:[-60,20,-90],armR:[60,10,90],helm:[0,-70,0]};
    const at=n=>{const i=PART.indexOf(n),c=ss((come-i)*1.0),d=1-c,f=cl((fall-WHEN[n])/(n==='helm'?1.1:.9)),b=burst,L=LAND[n],F=FROM[n],[x,y]=CEN[n],vx=(x-X)/30,vy=(y-G+44)/30;
      if(come<=i)return null;const g=f<1?f*f:1,bounce=f>=1?Math.max(0,Math.sin((fall-WHEN[n]-.9)*4.2))*2*Math.max(0,1-(fall-WHEN[n]-.9)*1.1):0;return[F[0]*d+vx*9*b+L[0]*g,F[1]*d+vy*7*b+L[1]*g-bounce,F[2]*d*d+vx*16*b+L[2]*g]};
    const piece=(n,f)=>{const t=at(n);if(!t)return;if(Math.abs(t[0])+Math.abs(t[1])+Math.abs(t[2])<.4){f(S);return}const Q=bossSheet();f(Q);const[x,y]=CEN[n],r=-rad(t[2]),c=Math.cos(r),s=Math.sin(r),o=[],R=n==='armL'||n==='armR'?34:30;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const X2=Math.round(x+i*c-j*s),Y2=Math.round(y+i*s+j*c),k=Q.g[Y2]&&Q.g[Y2][X2];if(k)o.push([x+t[0]+i,y+t[1]+j,k])}S.part(o,1)};
    const hipL=[cx-9,G-27+sq*.6],hipR=[cx+10,G-27+sq*.6],fL=[X-23+feet[0],G-2-step[0]],fR=[X+23+feet[1],G-2-step[1]],shL=[cx-20,by+4],shR=[cx+21,by+4],HL=[X+hl[0],G+hl[1]],HR=[X+hr[0],G+hr[1]],eL=[(shL[0]+HL[0])/2+bend[0],(shL[1]+HL[1])/2+4],eR=[(shR[0]+HR[0])/2+bend[1],(shR[1]+HR[1])/2+4];
    const axes=[[[cx,G-22+sq],[cx-2,by-2],16,10,],[hipL,[fL[0]+3,fL[1]-4],8,6],[hipR,[fR[0]+3,fR[1]-4],8,6],[shL,eL,6.5,6],[eL,HL,6,5],[shR,eR,6.5,6],[eR,HR,6,5],[[cx-1,by+1],[hx-1,hy+4],9,9]];
    if(blen>0)banner(S,X+24+lean*.3,G-87+sq*.6+limp*4+Math.pow(cl((fall-3)/1.6),2)*96,w,limp,blen);
    // the sheath behind him
    if(come>2&&fall<3.4){const a=[X-11+sh[0],G-36+sq+sh[1]],q=rad(20-lean*.5);S.limb(a,[a[0]+Math.cos(q)*56,a[1]+Math.sin(q)*56],5,3.4,C.k,1);S.limb([a[0]+38,a[1]+14],[a[0]+42,a[1]+15.4],5,5,C.lace,0)}
    if(gust>0){S.part(flecks(S,axes,w,gust),0);gale(S,[axes[1],axes[2],axes[5],axes[6],axes[3],axes[4],axes[0],axes[7]],w,.55+.45*gust)}
    // legs: a shin guard and an iron shoe on each, and between them and the skirt only wind
    const leg=(n,h,f)=>piece(n,T=>{const kx=mix(h[0],f[0],.52)-1,ky=mix(h[1],f[1],.42);
      pxPoly(T,[[f[0]-13,f[1]+3],[f[0]-11,f[1]-1],[f[0]-5,f[1]-5],[f[0]+7,f[1]-6],[f[0]+9,f[1]+3]],(x,y)=>{const u=(x-f[0]+13)/22;return y>f[1]+1.6||Math.abs(y-f[1]+1.5)<.6?C.k[0]:C.k[u<.25?3:u<.55?2:1]},1);
      pxPoly(T,[[kx-6,ky],[kx+6,ky-1],[f[0]+6,f[1]-4],[f[0]-5,f[1]-4]],(x,y)=>{const v=(y-ky)/14,u=(x-mix(kx-6,f[0]-5,v))/11.5,q=Math.floor(u*5);return u*5-q<.22?C.k[0]:C.k[u<.2?3:u<.45?2:1]},1);
      pxPoly(T,[[kx-7,ky-5],[kx+1,ky-8],[kx+7,ky-5],[kx+6,ky+2],[kx,ky+4],[kx-6,ky+2]],(x,y)=>y<ky-4.5?C.steel[x<kx?2:1]:C.k[x<kx-2?3:x<kx+3?2:1],1);T.part([[kx-2,ky-2,C.lace[2]],[kx-1,ky-2,'#ffffff'],[kx-2,ky-1,C.lace[1]],[kx-1,ky-1,C.lace[2]]],0);
      T.limb([f[0]-6,f[1]-5],[f[0]+7,f[1]-6],1.7,1.7,C.lace,0);caps(T,[[f[0]-11,f[1]-2],[f[0]-6,f[1]-4]],1.8)});
    leg('legR',hipR,fR);leg('legL',hipL,fL);
    // the skirt of plates, hung from the waist with the wind between them
    piece('skirt',T=>{const y=G-31+sq,k=1+spread;for(const[a,b,l,r]of[[-19,13,13,-8],[10,13,13,8],[-7,14,15,-1.5]]){const x=cx+a*k,s=r*k;lam(T,[x-.5,y],[x+b*.66,y],[x+b*.8+s,y+l],[x-b*.3+s,y+l],3,a<5)}pxPoly(T,[[cx-19,y-4],[cx+19,y-4],[cx+20,y+.5],[cx-20,y+.5]],(x,q)=>q<y-2.5?C.steel[x<cx-6?2:1]:(Math.round(x)%4===0?C.lace[0]:C.k[x<cx-6?2:1]),1)});
    piece('chest',T=>{const y=by;pxPoly(T,[[cx-15,y+2],[cx-9,y-2],[cx+10,y-2],[cx+16,y+2],[cx+17,y+10],[cx+12,y+16],[cx-12,y+16],[cx-17,y+10]],(x,b)=>{const u=(x-cx+17)/34,q=((b-y+4)%6+6)%6;return q<1?C.k[0]:q<2?C.k[u<.4?3:u<.7?2:1]:C.k[u<.08?1:u<.3?2:u<.36?3:u<.6?1:0]},1);
      T.limb([cx-14,y+2],[cx-8,y-1],2.4,2,C.steel,0).limb([cx+9,y-1],[cx+15,y+2],2,2.4,C.steel,0);T.map(['....w....','.w..w..w.','..w.w.w..','...www...','wwwwcwwww','...www...','..w.w.w..','.w..w..w.','....w....'],{w:C.lace[2],c:'#ffffff'},Math.round(cx)-8,Math.round(y)+4)});
    // arms: a gauntlet on each, and nothing between it and the shoulder but snow
    const arm=(n,e,h,s,hold)=>piece(n,T=>{if(hold)hold(T);const m=[mix(e[0],h[0],.3),mix(e[1],h[1],.3)];T.limb(m,h,8.5,7,C.k,1);const dx=h[0]-m[0],dy=h[1]-m[1],l=Math.hypot(dx,dy)||1;for(const u of[.05,.5]){const a=[m[0]+dx*u,m[1]+dy*u];T.limb([a[0]-dy/l*3.6,a[1]+dx/l*3.6],[a[0]+dy/l*3.6,a[1]-dx/l*3.6],1.7,1.7,u<.2?C.steel:C.lace,0)}T.blob([[h[0],h[1],5,4.6,C.k]],1);T.part([[h[0]-3,h[1]-2,C.k[3]],[h[0]-1,h[1]-3,C.k[3]],[h[0]+1,h[1]-3,C.k[2]],[h[0]-3,h[1]+1,C.lace[1]],[h[0]-1,h[1]+2,C.lace[1]],[h[0]+1,h[1]+2,C.lace[0]]],0)});
    if(draws<=.5&&come>2&&fall<2){const a=[X-11+sh[0],G-36+sq+sh[1]],q=rad(200-lean*.5);S.limb(a,[a[0]+Math.cos(q)*16,a[1]+Math.sin(q)*16],3.8,3.6,C.k,1);for(let i=4;i<16;i+=3)S.part([[a[0]+Math.cos(q)*i,a[1]+Math.sin(q)*i,C.lace[2]],[a[0]+Math.cos(q)*i,a[1]+Math.sin(q)*i+1,C.lace[1]]],0);S.blob([[a[0]-2,a[1]-.6,2.4,4.2,C.steel]],1)}
    const inL=T=>{if(draws>.5)sword(T,HL,sa,sl,sl>50);else if(fanOn>.5)fan(T,HL,fa)};
    arm('armL',eL,HL,-1,inL);
    // the helmet: neck plates, a black hole of a face with two lights in it, the bowl, and the crescent
    const helm=T=>{const H=bossSheet();lam(H,[hx-9,hy-3],[hx+13,hy-3],[hx+19,hy+11],[hx-15,hy+11],3,1);H.blob([[hx-3,hy+5,13,10,['#01020a','#03051a','#080d2c','#080d2c']]],1);
      for(let i=0;i<9;i++){const u=((i/18+w*.12)%1+1)%1,a=i*2.1+w;H.part([[hx-3+Math.cos(a)*9*u,hy+5+Math.sin(a)*6.4*u,lights?(u>.6?'#4a6cc0':'#1d3272'):'#101a44'],[hx-2+Math.cos(a)*9*u,hy+5+Math.sin(a)*6.4*u,lights?'#1d3272':'#0a1030']],0)}
      if(lights>0&&eyes!=='shut')H.map(EYES[eyes],lights<.6?{W:'#2f8fe0',G:'#22509c',g:'#16306c'}:{W:'#ffffff',G:C.glow,g:'#2272cc'},Math.round(hx)-10,Math.round(hy)+4);
      H.blob([[hx+1,hy-6,13,9.5,C.k]],1,(x,y,t)=>y>hy-2?C.k[1]:Math.round((x-hx-1)*(1+(y-hy+6)*.03)+40)%5===0?C.k[Math.min(3,t+1)]:null);
      pxPoly(H,[[hx-16,hy+1],[hx-10,hy-4],[hx+8,hy-4],[hx+12,hy],[hx+3,hy+1.6],[hx-9,hy+1.6]],(x,y)=>y<hy-1.4?C.k[3]:x<hx-6?C.k[2]:C.k[1],1);H.limb([hx-15,hy+1],[hx+11,hy+1],1.6,1.4,C.steel,0);
      for(const s of[-1,1]){const x=hx+(s<0?-14:15);pxPoly(H,[[x-3,hy-6],[x+3.5,hy-7],[x+4.5,hy+3],[x-2,hy+4]],(a,b)=>a<x-1?C.k[3]:b>hy?C.k[1]:C.k[2],1);H.limb([x-3,hy-6],[x+4,hy-7],1.6,1.6,C.steel,0)}
      // the crescent, two thin horns of ice
      const o=[];for(let y=-24;y<=2;y++)for(let x=-21;x<=21;x++){const a=Math.hypot(x,y+11),b=Math.hypot(x*.98,y+17.5);if(a<=17&&b>16.4&&y>-22)o.push([hx-2+x,hy-8+y,x<-6?C.ice[3]:a>15.6?C.ice[1]:x<8?C.ice[2]:C.ice[1]])}H.part(o,1);H.blob([[hx-2,hy-5,3,3,C.steel]],1);H.blob([[hx+2,hy-15.5,2.6,1.6,C.steel]],1);
      drips(H,[[hx-12,hy+3,3],[hx+7,hy+2,3]]);drips(H,[[hx-13,hy+11,3],[hx+10,hy+11,4],[hx+16,hy+11,3]]);
      T.lay(H,nod,hx,hy+6,1)};
    const sode=(n,x,s)=>piece(n,T=>{const y=by-4,t=s*(4+spread*5);lam(T,[x-7,y],[x+7,y],[x+8+t,y+21],[x-8+t,y+21],4,s<0);pxPoly(T,[[x-8,y-2],[x+8,y-2],[x+8,y+1.5],[x-8,y+1.5]],(a,b)=>b<y?C.steel[a<x?3:2]:C.steel[1],1);caps(T,[[x-8,y-2],[x+8,y-2]],2.6);drips(T,[[x-6+t,y+22,3],[x-1+t,y+22,5],[x+5+t,y+22,4]])});
    const helmLast=fall>0;if(!helmLast){sode('sodeL',cx-29,-1);piece('helm',helm)}
    arm('armR',eR,HR,1);sode('sodeR',cx+30,1);if(helmLast){sode('sodeL',cx-29,-1);piece('helm',helm)}
    // a small round bird that likes the horn of the crescent
    if(bird[2]>0){const x=Math.round(cx-30+bird[0]),y=Math.round(by-11+sq*.0+bird[1]),fl=bird[2]>1;S.map(fl?['.d......d.','..dwwwwd..','..wwwwwww.','.kwkwwwwdd','..wwwwww..']:['...wwww...','..wwwwwd..','.kwkwwwdd.','..wwwwwddd','..wwwww..d','...k.k....'],{w:'#ffffff',d:'#8a94c4',k:'#141433'},x-2,y-3,1)}
    const g=clipGround(S,BG_+3).done();
    if(sink>0)for(let y=1;y<BG_+4;y++)for(let x=1;x<199;x++){if(!g[y][x])continue;const n=fxRand(x*5,y),h=(BG_+3-y)/34;if(n<sink*1.7-h*.3-.2)g[y][x]=null;else if(n<sink*2.2-h*.3)g[y][x]=n%.2<.1?'#ffffff':'#c8daf4'}
    return g;
  }
  const BASE={dx:0,y:0,sq:0,lean:0,head:[0,0],nod:0,hl:[-39,-25],hr:[28,-24],bend:[-5,7],draws:0,sa:150,fanOn:0,fa:-24,w:0,sl:66,gust:1,limp:0,blen:1,burst:0,come:9,fall:0,sink:0,feet:[0,0],step:[0,0],bird:[0,0,0],spread:0,lights:1,sh:[0,0],eyes:'on'};
  const HIT={dx:7,burst:1,lean:7,head:[5,-4],nod:13,eyes:'wide',hl:[-34,-46],hr:[36,-44],spread:.5,sq:-1,w:1.2};
  const SET={sq:7,lean:-6,feet:[-8,8],hl:[-23,-35],hr:[-3,-35],bend:[-9,8],head:[-3,2],nod:-4,eyes:'slit',spread:.35};
  const CUT={sq:5,lean:-13,dx:-6,feet:[-12,9],hl:[-47,-46],hr:[32,-34],bend:[-2,7],draws:1,sa:203,head:[-5,2],nod:-6,eyes:'slit',spread:.6,w:3,gust:.75};
  MONSTERS.winter=boss4(draw,BASE,{
    // heavy footprints come over the snow with only a storm above them; then the armour flies in, plate after plate, and the helmet comes down last
    arrive:[[(k,u)=>({come:0,blen:0,gust:.95,lights:0,dx:92-92*(Math.floor(u*3)+ss((u*3%1)*1.8))/3*(u<1?1:1),step:[Math.floor(u*3)%2===0?Math.sin((u*3%1)*3.14)*7:0,Math.floor(u*3)%2?Math.sin((u*3%1)*3.14)*7:0],w:k*.32}),24],
      [(k,u)=>({come:u*8,blen:0,lights:0,w:7.7+k*.3,sq:Math.max(0,2-(k%3)*1.2)}),20],[k=>({come:8,blen:0,lights:0,w:13.7+k*.2}),3],[(k,u)=>({come:8+Math.min(1,u*1.01),blen:0,lights:0,w:14.4}),4],
      [k=>({come:9,blen:Math.min(1,k/4),lights:k>2?1:0,eyes:'wide',sq:k<2?6:3,spread:.5,hl:[-43,-34],hr:[36,-34],w:14.5+k*.3}),10,2],[{w:TAU_*3},8,6]],
    // a small round bird sits down on his crescent, and the winter holds still until it has gone
    idle:[[(k,u)=>{const on=k>=26&&k<64,b=k<14||k>=78?[0,0,0]:k<26?[-46+(k-14)*3.9,-16+Math.sin((k-14)*.8)*3+(k-14)*1.3,2]:k<64?[0,k%19===5?-1:0,1]:[(k-64)*3,-(k-64)*2.4+Math.sin(k)*2,2];return{w:u*TAU_*3,sq:on?Math.min(1,(k-26)*.2)*.8:Math.sin(u*TAU_*3)*.9,eyes:on?(k<34?'wide':'soft'):'on',head:on?[-1-Math.min(2,(k-26)*.3),Math.min(1,(k-26)*.2)]:[0,0],bird:b,hl:[-39,-25+(on?0:Math.sin(u*TAU_*3-.6)*.9)],hr:[28,-24+(on?0:Math.sin(u*TAU_*3-.6)*.9)],nod:on?-Math.min(4,(k-26)*.5):0}},84]],
    // one cut. Then nothing at all. Then he puts the sword away, and the cut opens
    cut:[[{...SET},8,6],[k=>({...SET,dx:wob(k,.5),w:k*.35,gust:1.1}),10],[{...CUT},2,1,'in'],[{...CUT},9],[(k,u)=>({...CUT,lean:-13+7*u,hl:[mix(-47,-24,ss(u)),mix(-46,-37,u)-Math.sin(u*3.14)*13],sa:mix(203,380,ss(u)),head:[-4,1]}),7],[(k,u)=>({...SET,lean:-6,draws:1,sa:380,sl:mix(62,3,u),w:3,gust:.75}),5],[{...SET,w:3,gust:.75},3],[k=>({...SET,sq:5,eyes:'on',nod:0,w:3+k*.5,gust:1.1}),14,2],[{w:TAU_*2},9,7]],
    // he lifts his war fan, stamps, and points; and his whole army goes past him with its spears down
    charge:[[{hl:[-36,-50],bend:[-9,8],fanOn:1,fa:-16,lean:6,feet:[3,5],hr:[30,-32],head:[1,-1],nod:5,eyes:'on',spread:.2},8,6,'back'],[k=>({hl:[-36,-51],bend:[-9,8],fanOn:1,fa:-13,lean:7,feet:[3,5],step:[Math.min(10,k*2),0],hr:[30,-32],head:[1,-1],nod:6,spread:.2,w:k*.4,gust:1.1}),8],
      [{hl:[-49,-44],bend:[-2,6],fanOn:1,fa:-82,lean:-9,feet:[-8,7],hr:[32,-34],head:[-4,1],nod:-5,eyes:'wide',sq:5,spread:.6,w:3.4},3,2,'in'],[k=>({hl:[-49,-44+Math.sin(k*1.1)*.8],bend:[-2,6],fanOn:1,fa:-82,lean:-9,feet:[-8,7],hr:[32,-34],head:[-4,1],nod:-5,eyes:'on',sq:5-Math.min(2,k*.3),spread:.45,w:3.6+k*.28,gust:1.1}),36],[{hl:[-33,-34],fanOn:1,fa:-20,w:TAU_*2+2},6,5],[{w:TAU_*2+TAU_},7,6]],
    hurt:[[HIT,5,1],[{burst:.35,lean:-2,eyes:'slit',sq:3,w:2,hl:[-36,-30],hr:[31,-29]},4,3],[{},1],[{},3,3]],
    // the wind drops. The banner hangs, the plates come down one by one, and the helmet waits a moment, alone in the air
    escape:[[HIT,5,1],[k=>({eyes:'wide',w:1.2+k*.2,burst:.2}),5,3],[(k,u)=>({eyes:'soft',gust:1-u*.75,limp:ss(u),w:2.2+u*2,hl:[-38,-23],hr:[28,-22],head:[0,1],nod:-3*u}),15],[(k,u)=>({eyes:'soft',gust:Math.max(0,.25-u*.6),limp:1,w:4.2,fall:u*6.4,hl:[-38,-23],hr:[28,-22],head:[0,1-u*1],nod:-3}),24],
      [k=>({eyes:'soft',lights:k<6?1:.5,gust:0,limp:1,w:4.2,fall:6.5,hl:[-38,-23],hr:[28,-22],head:[0,Math.sin(k*.5)],nod:-3-k*.6}),10],[(k,u)=>({eyes:'shut',lights:0,gust:0,limp:1,fall:6.5+u*2,w:4.2,hl:[-38,-23],hr:[28,-22],nod:-9}),8],[(k,u)=>({eyes:'shut',lights:0,gust:0,limp:1,fall:9,w:4.2,hl:[-38,-23],hr:[28,-22],nod:-9,sink:u}),16]]
  },{hits:{cut:42,charge:41},shake:{arrive:49,cut:42,charge:17},gone:100});

  // ---- what his moves leave behind
  const kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})()),put=(p,g,x,y)=>g.forEach((r,j)=>r.forEach((c,i)=>{if(c)p(x+i,y+j,c)}));
  // a soldier made of snow, with a straw hat and a spear of ice
  const SOL=[['.......k.......','......kKk......','....kkKKKkk....','..kkKKKKKKKkk..','.kkkkkkkkkkkkk.'],['...wwwwwwwww...','..wweewweewws..','..wwewwwewwws..','..wwwwwwwwwss..','..cccccccccCC..','.wwwwwwwwwwwss.','.wwwwwwwwwwwss.','.wwwwwwwwwwsss.','..wwwwwwwwsss..','...wwwwssss....'],['...ww....ss....','..ww......ss...'],['....ww..ss.....','....wws.s......']];
  const SKEY=[{k:C.k[2],K:C.k[3],w:'#f2f7ff',s:'#a9c1ec',e:'#141a44',c:C.lace[1],C:C.lace[0]},{k:C.k[1],K:C.k[2],w:'#a9bfe8',s:'#7f97cc',e:'#141a44',c:C.lace[0],C:C.k[2]}];
  const soldier=(p,x,y,f,far,late)=>{const g=stamp('s'+f+far+late,56,34,T=>{const K=SKEY[far],up=late?5:0,sp=[C.ice[1],C.ice[2],C.ice[3]];T.map(SOL[1],K,26,12,0).map(SOL[f?2:3],K,26,22,0).map(SOL[0],K,26+(late?2:0),7-up,1);
      if(late){for(let i=0;i<24;i++)T.part([[45,2+i,'#7a5a4a'],...(i<6?[[44,2+i,sp[2]],[45,2+i,sp[1]]]:[])],0)}else{for(let i=0;i<34;i++)T.part([[6+i,20-i*.06,i<9?sp[i<4?2:1]:'#a9846a'],[6+i,21-i*.06,i<9&&i>1?sp[0]:'#6a4c48']],0);T.map(['ww','ws'],K,28,18,0)}});put(p,g,Math.round(x-33),Math.round(y-23))};
  const rank=(p,k,y,n,gap,off,far)=>{for(let i=0;i<n;i++){const x=212+off+i*gap+fxRand(i,off)*6-7.4*(k-20);if(x<-30||x>232)continue;const ph=Math.floor(k*.7+i*1.3)%2;soldier(p,x,y-(ph?0:2)-fxRand(i,off+2)*2,ph,far,0)}};
  // the line of the cut, from his blade to the far edge
  const LINE=u=>[111-u*116,44+u*32];
  BOSS_BACK.winter=function(p,mv,k){
    if(mv==='cut'&&k>=20&&k<42)for(let y=0;y<ST_H;y++)for(let x=(y+(k<22?1:0))%2;x<ST_W;x+=2)p(x,y,y<92?'#070820':'#8d92c4');
    if(mv==='cut'&&k>=42&&k<62){const u=k-42,A=u<1?4:u<2?11:u<12?14+Math.sin(k*2)*.6:14*Math.max(0,1-(u-12)/7);for(let i=0;i<=232;i++){const t=i/232,[x,y]=LINE(t),h=A*Math.pow(Math.sin(Math.min(1,t*1.15)*3.05),.6)*(1+.35*(fxRand(Math.floor(i/5),3)-.5));if(!(h>0))continue;for(let d=-h;d<=h;d+=.7){const e=Math.abs(d)/h,n=fxRand(Math.floor((x+u*9)/6)*7,Math.round(y+d));p(x+d*.28,y+d,e>.9?'#ffffff':e>.74?'#8fe4ff':e>.58?'#2f7fd0':n>.93?'#dff4ff':n>.84?'#4a78d0':n>.66?'#1c2f70':'#070a24')}}}
    if(mv==='charge')rank(p,k,GY-3,9,19,8,1);
  };
  BOSS_FX.winter=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=MON_AT_+5;
    const print=(X,t)=>{const u=k-t;if(u<0||u>58)return;for(let j=0;j<4;j++)for(let i=-11+j;i<=9-j*.5;i++)if(u<48||fxRand(i,j)>(u-48)/10)p(X+i,GY+j,j===0?'#8794cc':'#a6b2e0')};
    if(mv==='arrive'){[[x+42,7],[x+30,15],[x-8,23]].forEach(([X,t],i)=>{print(X,t);puff(p,k-t,X-8,GY,8,BC.snow,i);puff(p,k-t,X+9,GY,8,BC.snow,i+4);ring(p,k-t,X,GY+2,8,34,BC.snow,.22,7);bits(p,k-t,X,GY-2,10,BC.snow,{sp:2.6,up:2,seed:i,life:9})});
      [[26,-20,-14],[29,21,-14],[32,0,-30],[34,0,-50],[37,-28,-50],[39,30,-50],[42,-36,-28],[44,28,-28]].forEach(([t,a,b],i)=>{star(p,k-t,x+a,GY+b,7,C.ice);bits(p,k-t,x+a,GY+b,6,C.snow,{sp:2.4,up:1,seed:i,life:8})});
      star(p,k-50,x-4,GY-66,20,C.ice);ring(p,k-50,x,GY+2,20,86,BC.snow,.22,11);for(const s of[-1,1]){puff(p,k-50,x+s*26,GY,12,BC.snow,s+3);puff(p,k-51,x+s*40,GY,8,BC.snow,s+8)}bits(p,k-50,x,GY-40,30,C.snow,{sp:4.8,up:2,seed:12,life:14});glint(p,k-54,x-11,GY-62,5,C.ice);glint(p,k-54,x+1,GY-62,5,C.ice)}
    if(mv==='idle'){const q=k%84;if(q>=26&&q<40)bits(p,q-26,x-34,GY-66,5,C.snow,{sp:1.2,up:.3,g:.12,seed:3,life:12})}
    if(mv==='cut'){const hx=x-27,hy=GY-38;
      // the wind runs into the sheath
      if(k>=4&&k<18)for(let i=0;i<34;i++){const u=((k*.1+fxRand(i,1))%1),a=2.2+fxRand(i,2)*2.6,R=66*(1-u)+4,X=hx+Math.cos(a)*R,Y=hy+Math.sin(a)*R*.7;if(Y>GY+2)continue;for(let q=0;q<4;q++)p(X+Math.cos(a)*q,Y+Math.sin(a)*q*.7,u>.5?'#ffffff':'#7fb4ee')}
      glint(p,k-14,hx+12,hy+3,6,C.ice);puff(p,k-18,x-30,GY,9);puff(p,k-18,x+32,GY,9,BC.snow,4);
      // one line, all the way across; then it only hangs there
      if(k>=18&&k<42){const w=k<20?3:k<21?2:0,on=k===18?.75:1;for(let i=0;i<=232*on;i++){const[X,Y]=LINE(i/232);for(let d=-w;d<=w;d++)p(X,Y+d,Math.abs(d)<=w-1||!w?'#ffffff':'#8fe4ff');if(!w&&i%2)p(X,Y+1,'#6fc4f4')}
        if(k<21)for(let i=0;i<9;i++){const t=fxRand(i,k),[X,Y]=LINE(t),l=10+fxRand(i,k+1)*22;for(let q=0;q<l;q++)p(X+q,Y-q*.29+(i-4)*2.2,q<l*.5?'#ffffff':'#8fc8f4')}}
      if(k>=22&&k<40){const[X,Y]=LINE(((k-22)%9)/9);glint(p,(k-22)%9,X,Y,3,C.ice)}
      glint(p,k-39,hx+13,hy+5,7,C.ice);
      const u=k-42;if(u>=0&&u<20){for(let i=0;i<13;i++){const t=.1+i*.07,[X,Y]=LINE(t),s=i%2?1:-1,L=(9+fxRand(i,4)*12)*(u<1?.4:u<2?1.15:1)*(u>11?1-(u-11)/8:1),a=s*90+ (fxRand(i,5)-.5)*46;if(L<3)continue;const A=rad(a),ux=Math.cos(A),uy=Math.sin(A),b=[X,Y+s*9*Math.min(1,u/2)*(u>12?.4:1)];for(let q=0;q<L;q+=.6){const hw=(1-q/L)*2.8;for(let d=-hw;d<=hw;d+=.7){const P=b[1]+uy*q+ux*d;if(P<GY+3)p(b[0]+ux*q-uy*d,P,d<-hw*.3?'#ffffff':d<hw*.4?C.ice[2]:C.ice[1])}}}
        }
      star(p,u,HX+2,GY-28,22,C.ice);bits(p,u,HX,GY-28,34,C.ice,{sp:5,up:2.4,seed:4,life:15});bits(p,u,78,GY-42,22,C.ice,{sp:4,up:1.6,seed:6,life:13});ring(p,u,HX,GY+2,10,58,BC.snow,.22,9)}
    if(mv==='charge'){
      puff(p,k-17,x-28,GY,12);puff(p,k-17,x-10,GY,8,BC.snow,3);ring(p,k-17,x-28,GY+2,10,60,BC.snow,.22,9);
      if(k>=17&&k<23)for(let i=0;i<8;i++){const X=x-60-(k-17)*22-fxRand(i,3)*20,Y=GY-66+i*7;for(let q=0;q<16;q++)p(X+q,Y,q<6?'#ffffff':'#8fb4ee')}
      const dust=(y,off,c)=>{for(let i=0;i<10;i++){const X=218+off+i*18-7.4*(k-20);if(X>-20&&X<230)puff(p,2+(k+i*3)%6,X+10,y+2,7,c,i+(Math.floor(k/6)%5)*9)}};
      dust(GY,0,BC.snow);rank(p,k,GY+4,9,19,0,0);dust(GY+7,12,BC.snow);rank(p,k,GY+12,9,19,11,0);
      // the last one is late, and his hat will not stay on
      if(k>44&&k<76){const X=396-7.4*(k-20);if(X>-20)soldier(p,X,GY+10-Math.abs(Math.sin(k*.9))*5,Math.floor(k*.7)%2,0,1)}
      for(const[t,a,b,z]of[[41,8,-30,18],[45,-4,-22,11],[49,12,-34,12],[53,2,-26,10]]){star(p,k-t,HX+a,GY+b,z,C.ice);bits(p,k-t,HX+a,GY+b,14,C.snow,{sp:3.8,up:2,seed:t,life:11})}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){star(p,k,x-16,GY-52,12,C.ice);bits(p,k,x-6,GY-50,26,C.snow,{sp:4,up:1,g:.2,seed:2,life:14})}
    if(mv==='escape'){
      // each plate throws up the snow it falls on
      for(const[t,a,z]of[[29,46,8],[33,-48,8],[36,42,6],[39,-46,6],[43,-2,12],[46,-20,9],[47,28,9],[46,4,9],[63,-4,9]]){puff(p,k-t,x+a,GY,z,BC.snow,t);bits(p,k-t,x+a,GY-3,7,C.snow,{sp:2.2,up:1.6,seed:t,life:9})}
      ring(p,k-63,x-4,GY+2,10,44,BC.snow,.2,8);
      // and where he stood, a plum tree has been waiting: one twig, one bud, one flower
      const u=k-72,fx=x-4;if(u>=0){const h=Math.min(15,u*.9);for(let i=0;i<h;i++){const X=fx+Math.sin(i*.35)*2.4;p(X,GY+1-i,'#5a3642');p(X+1,GY+1-i,'#3a2230')}for(let i=-5;i<=6;i++)p(fx+i,GY+1+(Math.abs(i)>3?1:0),'#ffffff');
        if(u>11)for(let i=0;i<4;i++)p(fx+2+i,GY-7-i,'#5a3642');if(u>13){p(fx+6,GY-11,'#d8486e');p(fx+6,GY-12,'#ff9ab8')}
        const o=u-18,X=Math.round(fx+Math.sin(15*.35)*2.4),Y=GY-15;if(o>=0){const m=o<4?['.r.','rpr','.r.']:o<8?['..p..','.ppp.','pprpp','.ppp.','..p..']:['...pp....','..pPPp.pp','ppppppPPp','pPPpyppPp','pPPyyyppp','.pppypPp.','.pPPpPPp.','.pPPppp..','..pp.....'],z=(m.length-1)/2;for(const pass of[0,1])m.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;if(!pass)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(X-z+i+a,Y-z+j+b,'#8a2a50');else p(X-z+i,Y-z+j,{r:'#c93a66',p:'#ff86a8',P:'#ffc4d4',y:'#ffe27a'}[c])}));
          star(p,o-8,X,Y,8,['#ff86a8','#ffc4d4','#ffe9f0','#ffffff']);for(let i=0;i<3;i++)glint(p,(o-12-i*9)%40,X-9+i*9,Y-6+i%2*8,3,['#ff86a8','#ffc4d4','#ffe9f0','#ffffff'])}}}
  };
}
