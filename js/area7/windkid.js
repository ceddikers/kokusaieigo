'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- North-wind kid: the smallest of the winter winds, all cheeks and no manners. From the waist down it is a whirl of snow, so it
// cannot stand still. It has blown a yellow school hat off somebody's head, and that hat is the best thing it has ever owned.
{
  const C={wind:['#2f62b4','#4fb0e4','#a6ecf8','#f6ffff'],skin:['#6c98d8','#b0daf6','#e2f7ff','#ffffff'],pink:['#d0607e','#f58a9c','#ffb6bc','#ffe2e0'],hat:['#a05a1a','#eda420','#ffdc4a','#fff6b4'],band:['#1a2560','#2c47a0','#5677d4','#9db6f4'],ink:'#152050'};
  const W=172,H=116,CX=82,GR=108,RAD=Math.PI/180,Z=Math.round,TAU=Math.PI*2;
  const EYES={sly:['kkkkk.kkkkk','kwkkw.kwkkw','kkkkw.kkkkw','.kkk...kkk.'],open:['.kkk...kkk.','kwwkw.kwwkw','kwkkw.kwkkw','kkkkw.kkkkw','.kkk...kkk.'],up:['.kwk...kwk.','kkkww.kkkww','kkkww.kkkww','.www...www.'],shut:['...........','k...k.k...k','.kkk...kkk.'],happy:['.kkk...kkk.','k...k.k...k'],squeeze:['kk.......kk','..kk...kk..','..kk...kk..','kk.......kk'],
    wide:['.kkk...kkk.','kwwwk.kwwwk','kkkwk.kkkwk','kkkwk.kkkwk','kwwwk.kwwwk','.kkk...kkk.'],hurt:['k...k.k...k','.k.k...k.k.','..k.....k..','.k.k...k.k.','k...k.k...k'],bleh:['.kkk..k...k','kwwwk..kkk.','kkkwk......','kwwwk......','.rrr.......'],tired:['...........','kkkkk.kkkkk','.wkkw..wkkw']};
  const MOUTH={grin:['k......k','kwwkwwk.','.kkkkk..'],o:['.kk.','kmmk','.kk.'],blow:['.kkk.','kmmmk','kmmmk','kmmmk','.kkk.'],suck:['..kkk..','.kmmmk.','kmmmmmk','kmmmmmk','kmmmmmk','.kmmmk.','..kkk..'],shut:['kkk','.k.'],bleh:['k....k','.kkkk.','.rrrr.','.rrRr.','..rr..'],sad:['.kkk.','k...k'],flap:['.kkkk.','kmmmmk','.krrk.'],smile:['k...k','.kkk.']};
  // the hat, on a small sheet of its own: a bowl, a ribbon, a brim, and the elastic that never held it
  const HAT=(()=>{const S=pxSheet(40,40);S.blob([[20,18,8.6,8.4,C.hat]],0,(x,y,t)=>y>20?C.hat[0]:y>16?C.band[Math.min(3,t)]:(x*3+y*5)%13===0&&t>1?C.hat[t-1]:null);
    for(let y=21;y<40;y++)S.g[y].fill(null);const o=[];for(let y=-3;y<=3;y++)for(let x=-13;x<=13;x++)if((x/13.2)**2+(y/3.1)**2<=1)o.push([20+x,21+y,y<-1?C.hat[3]:y<1?C.hat[x<2?3:2]:y<2?C.hat[1]:C.hat[0]]);S.part(o,1);S.shard(27,17,7,4,20,C.band,1);return S})();
  const pics={},hatPic=a=>{const k=((Z(a/15)*15)%360+360)%360;if(!pics[k]){const R=pxSheet(40,40);R.lay(HAT,k,20,18);pics[k]=R.done().flatMap((r,y)=>r.flatMap((c,x)=>c?[[x-20,y-18,c]]:[]))}return pics[k]};
  const stampHat=(S,x,y,a)=>S.part(hatPic(a).map(([i,j,c])=>[Z(x)+i,Z(y)+j,c]),0);
  // a turning cone of snow and air, row by row: bands wind round the front, and between them you see the bands behind
  function whirl(S,X,y0,len,w0,o){
    const{ph=0,sway=0,wide=13,gap=0,bend=0}=o,out=[];for(let j=0;j<=len;j++){const t=j/len,w=(w0*(1-t)+wide*Math.sin(Math.min(1,t*.98+.1)*Math.PI)**.75*(1-t*.3)+1.6)*(1+Math.sin(j*1.7+ph*TAU)*.07),cx=X+Math.sin(t*4.4-ph*TAU/4)*sway*t+bend*t*t;
      for(let i=-Math.ceil(w*1.16);i<=w*1.16;i++){const v=i/w,u=Math.max(-1,Math.min(1,v)),a=Math.asin(u),q=(a*.35+t*2.7+t*t*.5-ph)%1,s=q<0?q+1:q,b=(-a*.35+t*2.7+t*t*.5-ph+.5)%1,r=b<0?b+1:b,lit=u<-.35?1:u>.55?-1:0,cut=.8-gap*.4-t*.14+Math.sin(j*.9+i*.3)*.05,far=Math.abs(v);if(far>(s>.05&&s<.4?1.16:s<.55?1:.9))continue;
        const c=s<.2?C.wind[3]:s<.46?C.wind[Math.min(3,2+(lit>0?1:0))]:s<cut?C.wind[Math.max(0,1+(lit<0?-1:lit>0?1:0))]:r<.34?C.wind[0]:null;if(c)out.push([cx+i,y0+j,c])}}
    S.part(out,1);
    // scraps of snow that go round it
    for(let n=0;n<4;n++){const t=.2+n*.2,w=wide*(1.15-t*.62)+4,a0=ph*TAU/2+n*2.1,cx=X+Math.sin(t*4.4-ph*TAU/4)*sway*t+bend*t*t,o2=[];for(let q=0;q<13;q++){const a=a0+q*.13;if(Math.sin(a)<-.25)continue;o2.push([cx+Math.cos(a)*w,y0+t*len+Math.sin(a)*2.6,q<4?C.wind[1]:C.wind[3]]);if(q>8)o2.push([cx+Math.cos(a)*w,y0+t*len+Math.sin(a)*2.6-1,C.wind[3]])}S.part(o2,0)}
  }
  function draw(p){
    const{y=4,ph=0,sway=3,hd=[0,0],eyes='sly',mouth='grin',cheek=0,sw=0,hat=1,ho=[0,0,15],near=[-9,5],far=[9,4],wl=0,hair=0,gap=0,len=28,tilt=0,rot=0,size=1,kid=1,bend=0,flush=0,brow=0}=p,S=pxSheet(W,H),X=CX,by=GR-2-y-len;
    if(!kid){if(wl>0)whirl(S,X,GR-3-wl,wl,3+wl*.12,{ph,sway:2,wide:2+wl*.36});stampHat(S,X+ho[0],GR-6-wl+ho[1],ho[2]);return S.done()}
    const B=S,hx=Z(X-1+hd[0]),hy=Z(by-17-sw*1.5+hd[1]),T=C.wind;
    // far arm
    const arm=(s,[a,b],R)=>{const sh=[X+s*(7+sw*3),by-5],h=[sh[0]+a,sh[1]+b],e=[(sh[0]+h[0])/2+s*1.6,(sh[1]+h[1])/2+2.4];B.limb(sh,e,5.4,4.6,R,1).limb(e,h,4.6,3.4,R);B.blob([[h[0],h[1],3.3,3,C.skin]],1);return h};
    arm(1,far,[T[0],T[0],T[1],T[2]]);
    whirl(B,X,by-1,len+2,7+sw*4,{ph,sway,wide:12.5+sw*6,gap,bend});
    B.blob([[X,by-4-sw,8.6+sw*6,8+sw*4,C.skin]],1);B.map(['..www.','.w...w','w.ww.w','w.w..w','w..ww.','.w....'].map(r=>r),{w:T[0]},Z(X-4),Z(by-7-sw));
    // hair: the wind it was made of, still blowing
    const w=Math.sin(ph*TAU/4)*.09,lock=(x0,y0,L,g,r0,c)=>{let a=(g+hair)*RAD+w,x=x0,y=y0;const n=Z(L/1.5),o=[];for(let i=0;i<n;i++){const t=i/n,q=r0*(1-t)**.85+.5;for(let b=-Math.ceil(q);b<=q;b++)for(let e=-Math.ceil(q);e<=q;e++)if(b*b+e*e<=q*q){const v=(-Math.sin(a)*e+Math.cos(a)*b)/q;o.push([x+e,y+b,T[v<-.35?3:v<.15?2:v<.7?1:0]])}a+=c*(.3+t*1.6)*.1+w*.3;x+=Math.cos(a)*1.5;y+=Math.sin(a)*1.5}B.part(o,1)};
    lock(hx+8,hy+4,17,26,4.4,-1.5);lock(hx+4,hy-7,25,-44,4.4,1);lock(hx+8,hy-2,30,2,5.6,-1.6);lock(hx+7,hy-6,24,-22,4.6,-.9);
    B.map(['.r..','rRr.','.RRr','..rs'],{r:'#ff8a4a',R:'#d9402e',s:'#7a2a2a'},Z(hx+17+w*12),Z(hy-12-hair*.1),1); // a maple leaf that got caught in it last autumn
    // the head is mostly cheeks
    const c1=[hx-7-cheek*3.6,hy+4.5+cheek*.6,5.6+cheek*4.6,5+cheek*4],c2=[hx+7+cheek*2.4,hy+4.5+cheek*.6,5+cheek*3.6,4.8+cheek*3.6];
    B.blob([[hx,hy,13.6,12,C.skin,1],[...c1,C.skin,1.5],[...c2,C.skin,1]],1,(x,q,t)=>{for(const c of[c1,c2]){const d=((x-c[0]+1)/c[2])**2+((q-c[1]-.6)/c[3])**2;if(d<(.24+cheek*.3+flush*.2))return C.pink[cheek>.8||flush?Math.min(3,t):Math.min(3,t+1)]}return null});
    const k={k:C.ink,w:'#ffffff',m:'#8a2450',r:'#ff7f9c',R:'#d9506e'},E=EYES[eyes],M=MOUTH[mouth],ey=hy-(E.length>4?3:E.length>2?2:0);
    B.map(E,k,Z(hx-10),Z(ey));if(brow)B.map(brow>0?['kk.......kk','..kk...kk..']:['..kk...kk..','kk.......kk'],k,Z(hx-10),Z(hy-6));
    B.map(M,k,Z(hx-4.5-M[0].length/2),Z(hy+(M.length>5?1:M.length>4?3:4)));
    // a front lock, and the hat on the back of its head
    B.shard(hx+1,hy-11,12,7,152,[T[0],T[1],T[1],T[2]],1);
    if(hat)stampHat(B,hx+4+ho[0],hy-11+ho[1],ho[2]);
    const hand=arm(-1,near,T);if(eyes==='bleh')B.part([[hand[0],hand[1]-3,C.skin[2]],[hand[0],hand[1]-4,C.skin[3]]],1);
    // a small lean slides the rows along, so the drawing stays crisp; anything more turns the picture
    if(tilt&&Math.abs(tilt)<10&&!rot&&size===1){const q=Math.tan(tilt*RAD);for(let b=1;b<H-1;b++){const d=Z((GR-2-y-b)*q);if(!d)continue;const o=S.g[b],n=Array(W).fill(null);for(let a=1;a<W-1;a++){const c=o[a-d];if(c)n[a]=c}S.g[b]=n}return S.done()}
    if(tilt||rot||size!==1){const R=pxSheet(W,H),an=-(tilt||rot)*RAD,c=Math.cos(an)/size,s=Math.sin(an)/size,py=rot?hy+4:GR-2-y,qy=rot?py:GR-2-(y)*1;for(let b=1;b<H-1;b++)for(let a=1;a<W-1;a++){const u=a-X,v=b-qy,Y=Z(py+u*s+v*c);if(Y<0||Y>=H)continue;const q=S.g[Y][Z(X+u*c-v*s)];if(q)R.g[b][a]=q}return R.done()}
    return S.done();
  }
  // key poses, one picture a tick: [what changes from floating about, ticks, ticks to get there, how]
  const mix=(a,b,u)=>typeof b==='number'?a+(b-a)*u:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,y:4,ph:0,sway:3,hd:[0,0],eyes:'sly',mouth:'grin',cheek:0,sw:0,hat:1,ho:[0,0,15],near:[-9,5],far:[9,4],hair:0,gap:0,len:28,tilt:0,rot:0,size:1,kid:1,bend:0,flush:0,brow:0,wl:0};
  // it never stands still: turn is how far the whirl goes in a tick, and every pose is carried along a small figure of eight
  const track=(keys,eight=0,turn=.125)=>{const out=[],N=keys.reduce((a,q)=>a+q[1],0);let last=B0,T=0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++,T++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3;const o={};for(const j in to)o[j]=u>=1?to[j]:mix(from[j],to[j],u);last=o;
    const a=(T+3)/32*TAU,m=eight*(o.still?0:1);out.push([{...o,ph:(eight?T:T-N)*turn,dx:Z(o.dx+Math.sin(a)*5*m),y:Z(o.y+Math.sin(a*2)*2.4*m),tilt:Z(o.tilt-Math.cos(a)*3*m)},1])}}return out};
  const HURT={dx:6,tilt:20,gap:1,sway:8,eyes:'hurt',mouth:'flap',ho:[5,-9,-35],near:[-12,-5],far:[12,-7],hair:-20},HURT2={dx:9,tilt:12,gap:.7,sway:7,eyes:'hurt',mouth:'flap',ho:[8,-15,-100],near:[-12,-7],far:[11,-9],hair:-8};
  // let go, like a balloon: once round the picture and out at the top
  const LOOP=[[155,44],[124,20],[84,28],[78,58],[112,70],[156,56],[172,26],[138,8],[92,14],[60,40],[86,72],[138,62],[178,34],[226,-14]],ZN=36;
  const along=u=>{const t=Math.max(0,Math.min(.9999,u))*(LOOP.length-1),i=Math.floor(t),v=t-i,g=n=>LOOP[Math.max(0,Math.min(LOOP.length-1,n))],[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)],f=j=>.5*(2*b[j]+(c[j]-a[j])*v+(2*a[j]-5*b[j]+4*c[j]-d[j])*v*v+(3*b[j]-a[j]-3*c[j]+d[j])*v*v*v);return[f(0),f(1)]};
  const zoom=k=>{const u=((k+1)/ZN)**1.15,[a,b]=along(u),[c,d]=along(u+.012);return{dx:Z(a-146),rise:Z(63-b),rot:Z(Math.atan2(d-b,c-a)/RAD/12)*12+(k%2?5:-5),size:1-.62*u,len:14,cheek:1.1-u,sw:.5*(1-u),flush:1,mouth:k%2?'blow':'flap',eyes:k%8<4?'wide':'hurt',hat:0,near:[-6,-8],far:[8,-8],sway:5,gap:.3}};
  const M=MONSTERS.windkid={draw,w:W,h:H,x:CX,g:GR,land:22,gone:72,moves:{
    // a yellow hat comes tumbling over the snow with nobody after it, and lies down. Then it gets up: there is a whirl under it, and somebody in the whirl
    arrive:track([[(k,u)=>({kid:0,dx:66*(1-u)**1.2,ho:[0,-Math.abs(Math.sin((1-u)*11))*9*(1-u*.6),-(1-u)*620]}),16],[{kid:0,ho:[0,0,0]},5],[k=>({kid:0,ho:[0,k%2?-1:0,k%2?8:-8]}),3],[(k,u)=>({kid:0,wl:u*24,ho:[Math.sin(k*1.6)*2,0,Math.sin(k*1.6)*14]}),8],[{len:20,hd:[0,5],eyes:'shut',mouth:'shut',ho:[-6,8,2],near:[4,7],far:[-4,7],sw:.3,cheek:.4},2],[{len:32,y:8,eyes:'wide',mouth:'smile',ho:[1,-9,24],near:[-12,-9],far:[12,-10],sway:5},4,1],[{len:26,y:3,eyes:'happy',mouth:'grin',near:[-12,-8],far:[12,-9],ho:[0,1,10]},6,2],[{tilt:-2,dx:3,y:6},5,4]]),
    // dances about; keeps the hat up in the air on its breath; it comes down over its eyes; and then the face that all children make behind a teacher's back
    idle:track([[k=>({near:[-9,5+Math.sin(k*.8)*2],far:[9,4-Math.sin(k*.8)*2]}),14],[{cheek:.6,sw:.3,eyes:'up',mouth:'shut',hd:[2,0]},4,4],[k=>({eyes:'up',mouth:'o',cheek:.5-k*.025,sw:.2,hd:[2,1],ho:[-4+Math.sin(k*.7)*2,-12-Math.sin(k*.6)*4,15+k*24],near:[-11,-3],far:[10,-2]}),14,4],[{eyes:'up',mouth:'o',ho:[-6,-1,367],near:[-10,0],far:[9,1]},4,4,'in'],[{eyes:'shut',mouth:'sad',ho:[-7,9,365],near:[-8,2],far:[8,2]},4,3],[{eyes:'sly',mouth:'shut',ho:[1,-1,375],near:[-6,-8]},3,3],[k=>({eyes:'bleh',mouth:'bleh',ho:[0,0,375],near:[-5,-6],hd:[-1-(k>>2)%2,1],far:[8,2],tilt:-1}),15,3],[{ho:[0,0,375]},6,5]],1),
    // breathes in until it is nearly all cheek, holds it, holds it... and lets the north wind out. The hat goes too
    attack:track([[{eyes:'happy',mouth:'grin',hd:[-1,0]},2],[(k,u)=>({eyes:k<3?'open':'wide',mouth:'suck',cheek:u*1.05,sw:u*.8,hd:[1+u*4,-1-u*2],tilt:4+u*7,dx:u*5,hair:-8-u*22,near:[-8-u*2,-u*5],far:[9,-u*5],ho:[-2*u,2*u,15-u*10],y:4+u*2}),11],[k=>({eyes:'squeeze',mouth:'shut',cheek:1.55+(k%2)*.12,sw:1.05,flush:1,hd:[4,-2],tilt:6,dx:7+(k%2),near:[-4,1],far:[6,1],y:8,ho:[0,-2,15]}),5],
      [{eyes:'squeeze',mouth:'blow',cheek:.9,sw:.6,hd:[-9,3],tilt:-15,dx:-3,hat:0,near:[7,6],far:[13,-1],hair:26,y:5,sway:5},2,1],[(k,u)=>({eyes:'squeeze',mouth:'blow',cheek:.9-u*.9,sw:.6-u*.6,hd:[-9+u*2,3],tilt:-15+u*5+(k%2)*3,dx:-2+u*12,hat:0,near:[7,6],far:[13,-1],hair:26+(k%2)*6,flush:u<.5?1:0,y:5-u*2,sway:5}),11],[{eyes:'tired',mouth:'flap',hd:[-2,4],hat:0,dx:9,y:1,len:24,near:[-5,9],far:[5,9]},3,2],[{eyes:'tired',mouth:'o',hd:[-1,2],hat:0,dx:6,y:3,near:[-5,8],far:[5,8]},3,2],[{eyes:'up',mouth:'smile',hat:0,dx:3,near:[-10,-8],far:[9,-9]},4,2],[{eyes:'happy',mouth:'grin',ho:[0,3,10],y:2,hd:[0,2]},2],[{tilt:-2,dx:3,y:6},3,3]]),
    hurt:[[{...B0,...HURT},2],[{...B0,...HURT2,ph:.3},4],[{...B0,dx:4,eyes:'wide',mouth:'o',ho:[-5,4,-12],ph:.7,sway:5},3],[{...B0,dx:3,y:6,tilt:-2,ph:3.875},2]],
    // two more puffs, and there is nothing left behind them. Then the whole of it goes the way of a balloon
    escape:track([[HURT,3],[HURT2,3,2],[{dx:9,eyes:'open',brow:1,mouth:'suck',cheek:.5,sw:.2,hd:[3,-1],hair:-14},4,3],[{dx:7,eyes:'squeeze',mouth:'blow',hd:[-6,2],tilt:-9},4,1],[{dx:9,eyes:'wide',mouth:'shut',near:[-8,8],far:[8,8]},3,2],[k=>({dx:9+(k%2),eyes:'squeeze',mouth:'suck',cheek:.4+k*.18,sw:k*.12,flush:1,hd:[3,-2],tilt:6,hair:-20}),6],[{dx:9,eyes:'wide',mouth:'o',cheek:1.3,sw:.8,flush:1,y:7},3,1],[zoom,ZN],[{dx:200,rise:120,hat:0},4]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,Q=C.wind,LEAF=[['.r.r.','rRrRr','.RRR.','..R..','..s..'],['..rr.','.rRRr','sRRr.','.rR..','..r..'],['..s..','..R..','.RRR.','rRrRr','.r.r.'],['.rr..','rRRr.','.rRRs','..Rr.','..r..']],LK=[{r:'#ff9a4a',R:'#d9482e',s:'#7a2a2a'},{r:'#ffd45e',R:'#e0912a',s:'#7a4a1a'}];
      const leaf=(X,Y,f,c)=>LEAF[((f%4)+4)%4].forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.')p(X-2+i,Y-2+j,LK[c%2][q])}));
      const hat=(X,Y,a)=>{for(const[i,j,c]of hatPic(a))p(Z(X)+i,Z(Y)+j,c)};
      // a gust: a long line of wind that ends in a curl. (X,Y): the front of it, l: how long, d: which way it goes
      const gust=(X,Y,l,d,r,age,s,fat)=>{for(let q=0;q<l;q++){const u=q/l;if(u>1-age*.12&&fxRand(q>>1,s)<.6)continue;const y=Y+Math.sin(q*.09+s)*2.4;p(X-d*q,y,u<.35?Q[3]:u<.7?Q[2]:Q[1]);if(u<.75)p(X-d*q,y+1,u<.45?Q[2]:Q[1]);if(fat&&u>.04&&u<.5){p(X-d*q,y-1,Q[3]);p(X-d*q,y+2,Q[1])}}
        for(let a=0;a<4.6;a+=.16){const R=r*(1-a/6.4),cy=Y+Math.sin(s)*2.4-r;p(X+d*Math.sin(a)*R,cy+Math.cos(a)*R,a<2.4?Q[3]:Q[2]);if(fat)p(X+d*Math.sin(a)*(R-1),cy+Math.cos(a)*(R-1),Q[a<2.4?2:1])}};
      if(mv==='arrive'){for(let i=0;i<6;i++)puff(p,k-1-i*2.7,x+62-i*11,G,3.4,FX_C.snow,i);for(let i=0;i<3;i++)gust(x+92-k*7+i*22,G-14-i*11,30,-1,4,Math.max(0,k-12),i+2);for(let i=0;i<4;i++){const X=x+84-k*6+i*15;if(k<26)leaf(X,G-8-i*8-Math.sin(k*.4+i)*5,(k>>1)+i,i)}
        if(k>=23&&k<36)for(let i=0;i<16;i++){const u=((k-23)*.09+fxRand(i,2))%1,a=k*.7+i*2.4,R=30*(1-u)+4;p(x+Math.cos(a)*R,G-u*26+Math.sin(a)*R*.25,i%3?'#ffffff':Q[2])}puff(p,k-24,x,G,9);puff(p,k-33,x-12,G-24,7,FX_C.snow,4);puff(p,k-33,x+12,G-24,7,FX_C.snow,6);bits(p,k-34,x,G-30,16,FX_C.ice,{sp:2.8,up:2,seed:5})}
      if(mv==='idle'){const t=k%64;for(let i=0;i<5;i++){const a=t/64*TAU*4+i*1.26,X=x+Math.cos(a)*(17+i%2*5),Y=G+1+Math.sin(a)*3;p(X,Y,'#ffffff');if(i%2)p(X+1,Y,'#cfd6f4')}
        if(t>=19&&t<33)for(let i=0;i<5;i++){const u=((t*.24+i*.2)%1),X=x-4+Math.sin(u*9+i)*2.4;p(X,G-50-u*13,Q[3]);p(X,G-51-u*13,Q[2])}if(t>=46&&t<60){const b=(t-46)>>1;if(b%2===0)for(let j=0;j<3;j++){p(x-26-j,G-46+j*-1,'#ffe27a');p(x-27-j,G-38+j,'#ffe27a')}}}
      if(mv==='attack'){const q=(M.moves.attack[k]||[{dx:0}])[0],mx=x+q.dx-13,my=G-47;
        if(k>=2&&k<14){const s=k/13; // everything loose on the mountain goes in at its mouth
          for(let i=0;i<26;i++){const u=(k*.085+fxRand(i,1))%1,R=112*(1-u)**1.2,a=Math.PI+(fxRand(i,2)-.5)*1.5*(1-u*.5),X=mx+Math.cos(a)*R,Y=my+Math.sin(a)*R*.8,l=2+R*.12;if(Y>G||fxRand(i,8)>s*1.6)continue;for(let j=0;j<l;j++)p(X-Math.cos(a)*-j,Y+Math.sin(a)*j*.8,j<2?'#ffffff':i%3?Q[2]:'#c9cdee')}
          for(let i=0;i<5;i++){const u=(k*.08+i*.2)%1;leaf(mx-104*(1-u)**1.3,my+Math.sin(i*2.1)*34*(1-u),(k>>1)+i,i)}for(let i=0;i<16;i++){const X=(i*13+k*(3+i%3)*1.6)%130;p(X,G+1+(i*5)%9,'#ffffff');p(X+1,G+1+(i*5)%9,'#ffffff');p(X-1,G+2+(i*5)%9,'#b9b8df')}}
        if(k>=14&&k<18)for(const[a,b]of[[-26,-52],[-28,-46],[27,-52],[29,-46]])if(k%2)p(x+7+a,G+b,'#ffffff');
        const w=k-18;if(w>=0&&w<20){const n=Math.min(1,w/4),fade=w>11?(w-11)/9:0;
          for(let i=0;i<9;i++){const u0=w*24-i*9-(i%3)*7;if(u0<0)continue;const lap=Math.floor(u0/178),u=u0%178,X=mx-u,sp=.16+u*.0062,Y=my+6+(i-4)*5.4*sp+u*.06;if(X<-24||w-lap*7>13)continue;gust(X,Math.min(G-3,Y),16+u*.36,-1,2+u*.045,fade*8,i+lap*3,i%2===0)}
          for(let i=0;i<44;i++){const u=((w*.13+fxRand(i,1))%1),R=u*150;if(R>w*28||fxRand(i,7)<fade||w>12&&u<(w-12)/8)continue;const X=mx-R,Y=my+5+R*.07+(fxRand(i,2)-.5)*(5+R*.52)+Math.sin(w+i);if(Y>G)continue;for(let j=0;j<2+i%4;j++)p(X+j,Y,j?'#dfe9ff':'#ffffff');if(i%4===0)p(X,Y+1,'#ffffff')}
          for(let i=0;i<7;i++){const X=mx-w*(11+i%3*3)+i*6-4,Y=my+4+(i-3)*(2+w*.8)+Math.sin(w*.9+i)*3;if(X<mx-6&&Y<G-2)leaf(X,Y,w+i,i)}}
        // the hat: off its head, into the student, up over the top, and home again
        if(k>=18&&k<40){const P=k<22?[[x+3,G-60],[hx+40,G-34],(k-17)/5,0]:k<27?[[hx+40,G-34],[hx+28,G-74],(k-22)/5,0]:[[hx+28,G-74],[x+6,G-60],(k-27)/13,26],[a,b,u,h]=P,e=k<22?u:k<27?1-(1-u)**2:u*u*(3-2*u);hat(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e-Math.sin(u*Math.PI)*h*.45,k<22?-k*50:k<27?k*40:15+(40-k)*34)}
        star(p,k-22,hx+44,G-28,13,FX_C.ice);bits(p,k-22,hx+40,G-22,26,FX_C.snow,{sp:3.6,up:2,seed:5,dir:-1});puff(p,k-22,hx+30,G,8);puff(p,k-24,hx+16,G,7,FX_C.snow,4);if(k>=31&&k<38&&k%3===0)puff(p,1,x+q.dx-15,G-42,2.4)}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-8,G-34,20,FX_C.ice,{sp:3.4,seed:2});for(let i=0;i<3;i++)leaf(x-6+i*9+k*(i-1)*1.3,G-30-Math.sin(k/11*3.1)*16+k*1.4,k+i,i)}
      if(mv==='escape'){bits(p,k,x-8,G-34,20,FX_C.ice,{sp:3.4,seed:2});const y0=G-47;puff(p,k-10,x-14,y0+4,3.4);puff(p,k-11,x-19,y0+5,2.4,FX_C.snow,4);
        const s=k-26;if(s>=0)for(let t=Math.max(0,s-9);t<=Math.min(s,ZN-1);t++){const q=zoom(t),a=(q.rot+180)*RAD,X=146+q.dx+Math.cos(a)*15*q.size,Y=63-q.rise+Math.sin(a)*15*q.size;puff(p,s-t,X,Y,3.6*q.size+1.4,FX_C.snow,t);if(t===s&&t%2)for(let i=0;i<3;i++)p(X+Math.cos(a)*(4+i*2),Y+Math.sin(a)*(4+i*2),Q[2])}
        if(s===0||s===1)star(p,s,x-6,y0+2,9,FX_C.ice);
        // its hat hangs in the air a moment before it notices; then it comes down, from side to side, on the first head it finds
        if(s>=0){const X0=x+12,Y0=G-62,X1=hx+36,Y1=G-35;let X,Y,a;if(s<5){X=X0;Y=Y0-(s<3?s:4-s);a=15+s*4}else if(s<32){const u=(s-5)/27,e=u*u*(3-2*u);X=X0+(X1-X0)*e+Math.sin(u*TAU*2.5)*13*(1-u*.8);Y=Y0+(Y1-Y0)*u**1.25-Math.abs(Math.cos(u*TAU*2.5))*5*(1-u);a=Math.sin(u*TAU*2.5+1.2)*32*(1-u)}else if(s<44){X=X1;Y=Y1+(s===32?1:0);a=s>39?(s%2?5:-5):0}else{const u=s-44;X=X1+u*u*1.1+u*3;Y=Y1-u*4.6+Math.sin(u)*3;a=u*42;for(let i=0;i<3;i++)gust(X-6+i*5,Y+12-i*9,24,1,3,0,i)}if(X<214)hat(X,Y,a)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],...Array.from({length:9},(_,i)=>[{...h[1][0],dx:h[1][0].dx-4,ph:.3+i*.36,tilt:9+(i%2)*3},2]),...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
