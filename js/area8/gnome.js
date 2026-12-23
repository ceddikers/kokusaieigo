'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Garden gnome: he is china, and he has stood here for sixty years. The rule is that nobody may see him move, so he plays
// daruma-san-ga-koronda with everyone who comes in: look at him and he is stone, on one leg if he has to be. Look away, and he is nearer.
{
  const X0=75,W0=151,H0=118,G0=108,R=Math.round,PI=Math.PI;
  const C={hat:['#8c1a3c','#dc3440','#fb6a4e','#ffc0a0'],coat:['#22307e','#3a5cc8','#5e92f2','#b4dcff'],beard:['#98a4d0','#d6dcf4','#f7f8ff','#fffffe'],skin:['#c4624e','#f4a07c','#ffcaa0','#ffe8cc'],mitt:['#9c5c1a','#e8a42e','#ffd45a','#fff2ae'],boot:['#2c1c30','#5a3a48','#8a5e62','#c89c92'],belt:['#1e1830','#3a2c48','#5c4866','#8c7898'],
    wood:['#5e3228','#a05c36','#d28c4e','#f6c484'],tyre:['#201a32','#3c2e4a','#5e4a68','#8e7a9a'],steel:['#4e5a84','#8c9cc0','#ccd8ec','#fffffd'],snow:['#8fb4cc','#cfe6ee','#f4fbfb','#ffffff'],ink:'#1c1430',mouth:'#8a1838',tongue:'#ff8088',china:'#fff6ea',clay:'#c86e4a'};
  const ST=['#59627c','#8a94aa','#bcc6d2','#eef3f6'],SD=['#49516c','#737d96','#a3aec0','#dbe3ea'],SL=['#828ca4','#b8c2d0','#dfe6ec','#fbfdfd'];
  const STONE={};for(const[r,s]of[[C.hat,SD],[C.coat,ST],[C.beard,SL],[C.skin,ST],[C.mitt,ST],[C.boot,SD],[C.belt,SD]])r.forEach((c,i)=>STONE[c]=s[i]);STONE[C.mouth]=SD[0];STONE[C.tongue]=SD[1];STONE[C.china]=SL[2];STONE[C.clay]=SD[0];STONE['#ff8a78']=ST[1];const KEEP=new Set([...C.tyre,...C.wood,...C.steel,...C.snow,C.ink]);
  const EYES={
    sly:['kkkk..kkkk','kkww..kkww','.kk....kk.'],glee:['.kk....kk.','kkkk..kkkk','k..k..k..k'],wide:['.kk....kk.','kwwk..kwwk','kkwk..kkwk','.kk....kk.'],up:['kkkk..kkkk','kkkw..kkkw','wwww..wwww','.kk....kk.'],
    blank:['kkkk..kkkk','kssk..kssk','.kk....kk.'],peek:['kkkk......','kkww..kkkk','.kk.......'],shut:['..........','kkkk..kkkk','.kk....kk.'],back:['kkkk..kkkk','wwkk..wwkk','.kk....kk.'],hurt:['k..k..k..k','.kk....kk.','.kk....kk.','k..k..k..k'],
  };
  const MOUTH={grin:['kttttttk','.kttttk.','..kkkk..'],o:['.kkk.','kmmmk','kmmmk','.kkk.'],laugh:['kkkkkkkk','kttttttk','kmmmmmmk','.kmrrmk.','..kkkk..'],flat:['kkkkkk'],wavy:['.kk..k','k..kk.'],whistle:['.kk','kmk','.kk']};
  const lit=(nx,ny)=>{const n=nx*nx+ny*ny,l=-.5*nx-.66*ny+.52*Math.sqrt(Math.max(0,1-n));return l>.8?3:l>.32?2:l>-.12?1:0};
  // the barrow turns about its wheel: +t tips it forward, over the wheel
  const AX=-34,AY=-6,B0={dx:0,rise:0,y:0,sq:0,a:0,gx:9,hb:4,hy:0,hx:0,hr:0,hd:0,br:0,lf:[-5,0],rf:[6,0],hold:1,n:[-14,-20],f:[14,-20],b:[0,0],tilt:0,load:1,wr:0,eyes:'sly',mouth:'grin',st:0,crack:0,flip:0,front:0};
  const turn=(t,x,y)=>{const a=t*PI/180,c=Math.cos(a),s=Math.sin(a);return[x*c+y*s,-x*s+y*c]};
  function draw(p){
    const q={...B0,...p},S=pxSheet(W0,H0),gy=G0-1,ax=X0+AX+q.b[0],ay=gy+AY-q.b[1],bw=(x,y)=>{const[u,v]=turn(q.tilt,x,y);return[ax+u,ay+v]};
    const cx=X0+q.gx,cy=gy-q.y,la=q.a*PI/180,at=(x,y)=>[cx+x*Math.cos(la)-y*Math.sin(la),cy+x*Math.sin(la)+y*Math.cos(la)];
    const bar=(far)=>{const o=[],A=far?C.wood.slice(0,3).map((c,i)=>C.wood[Math.max(0,i-1)]):C.wood,d=far?-2.4:0;for(let i=0;i<=68;i++){const t=i/68,x=t<.5?t*30:15+(t-.5)*30,y=t<.5?-t*8:-4-(t-.5)*16;for(let j=-1.3;j<=1.3;j+=.4){const[a,b]=bw(x+(far?1.6:0),y+j+d);o.push([a,b,t>.86?C.steel[j<-.4?2:0]:A[j<-.4?2:j<.5?1:0]])}}S.part(o,1)};
    bar(1);
    // boots and legs
    const leg=(s,f,far)=>{const h=at(s*5,-13),b=[cx+f[0],cy-f[1]-3],r=far?[C.coat[0],C.coat[0],C.coat[1],C.coat[2]]:C.coat,k=far?[C.boot[0],C.boot[0],C.boot[1],C.boot[2]]:C.boot;S.limb(h,[b[0]+1,b[1]-1],7,6,r,1);S.blob([[b[0]-2,b[1]+.8,6,3.1,k,1],[b[0]+1,b[1]-1.6,4,4,k]],1)};
    leg(1,q.rf,1);leg(-1,q.lf,0);
    const hands=[q.hold?bw(29,-11):[cx+q.n[0],cy+q.n[1]],q.hold?bw(30.6,-14):[cx+q.f[0],cy+q.f[1]]];
    const arm=(s,h,far)=>{const a=at(s*10,-25),m=[(a[0]+h[0])/2+s*3,(a[1]+h[1])/2+4],r=far?[C.coat[0],C.coat[0],C.coat[1],C.coat[2]]:C.coat,u=Math.atan2(h[1]-m[1],h[0]-m[0]),w=[h[0]-Math.cos(u)*4,h[1]-Math.sin(u)*4];S.limb(a,m,8,7,r,1).limb(m,w,7,6,r,0);S.blob([[w[0],w[1],3.4,3.4,C.beard]],1);S.blob([[h[0],h[1],3.9,3.7,C.mitt,1],[h[0]-Math.sin(u)*2,h[1]-3,1.8,1.9,C.mitt,2]],1)};
    if(!q.front)arm(1,hands[1],1);
    // the coat, belt and buckle, and where the paint has come off
    const c=at(0,-17),k1=at(-1,-12.5);S.blob([[c[0],c[1]-1+q.sq*.4,13.6+q.sq*.3,12.4-q.sq*.4,C.coat,1],[k1[0]+1,k1[1]+2,14.6+q.sq*.4,6.6,C.coat,1]],1,(x,y,t)=>{const u=(x-c[0])*Math.cos(la)+(y-c[1])*Math.sin(la),v=-(x-c[0])*Math.sin(la)+(y-c[1])*Math.cos(la);if(Math.abs(v-3.6)<1.7)return Math.abs(u+2)<3.2?(Math.abs(u+2)<1.6&&Math.abs(v-3.6)<.9?C.belt[0]:C.mitt[u<-2?3:1]):C.belt[Math.min(3,t)];if((u-9.5)**2+(v+3)**2*1.6<4)return(u-9.8)**2+(v+2.6)**2<1.3?C.clay:C.china;if(v>10.2)return C.beard[Math.max(0,t-1)];return null});
    // head, beard, face
    const hq=[q.hd,q.sq*.8],H=(x,y)=>{const e=at(x+hq[0],y+hq[1]);return e},P=(x,y,rx,ry,r,z)=>{const e=H(x,y);return[e[0],e[1],rx,ry,r,z]};
    if(q.hy>2)S.blob([P(1,-43,9,6.8,C.skin,1)],1,(x,y,t)=>{const e=H(-2,-46);return Math.abs(x-e[0])<2.2&&Math.abs(y-e[1])<1.2?'#fffffe':null});
    S.blob([P(1,-35.5,10.8,9.8,C.skin,1),P(11,-33,2.8,3.2,C.skin)],1);
    S.blob([P(-1,-25,11.4,7,C.beard,1),P(-2,-19,8.4,7.6,C.beard,1),P(-3,-13,4.4,5.4,C.beard,1),P(-9,-23,4,4.6,C.beard,1),P(8,-26,4.4,5,C.beard,1),P(6,-19.5,3.8,4,C.beard,1)],1,(x,y,t)=>{const e=H(-2,-18),u=x-e[0],v=y-e[1],w=Math.abs(((u+Math.sin(v*.55)*1.6)+30)%5-2.5);return t>0&&w<.55&&v>-4?C.beard[t-1]:null});
    const mo=MOUTH[q.mouth],m=H(-3,-24.5);S.map(mo,{k:C.ink,t:'#fffffe',m:C.mouth,r:C.tongue},R(m[0])-(mo[0].length>>1),R(m[1]));
    S.blob([P(-8,-26.6,5.4,2.7,C.beard,1),P(2.4,-26.6,5.4,2.7,C.beard,1),P(-12.4,-28.4,2.3,1.9,C.beard,1),P(7,-28.4,2.3,1.9,C.beard,1)],1);
    const e=H(-3.5,-36),st=q.st>.6,ek={k:C.ink,w:'#fffffe',s:SL[2]};S.map(EYES[q.eyes],ek,R(e[0])-5,R(e[1])-1);
    {const w=[];for(const[a,s]of[[-5,1],[3,-1]])for(let i=0;i<4;i++)for(let j=0;j<2;j++)w.push([R(e[0])+a-(a<0?1:0)+i,R(e[1])-3-R(q.br)-(s*i>(s>0?1:-2)?0:1)+j,C.beard[j?1:2]]);S.part(w,1)}
    for(const x of[-10,6]){const z=H(x,-32);S.part([[z[0],z[1],'#ff8a78'],[z[0]+1,z[1],'#ff8a78'],[z[0]+2,z[1],'#ff8a78']])}
    S.blob([P(-4.5,-30.8,3.7,3.2,C.skin,2)],1,(x,y,t)=>t===0?C.skin[0]:null);
    // the hat: one long cone with a tip that leans, a rolled edge and a chip
    {const b=H(1,-45-q.hy),r=(q.hr+q.a*.6)*PI/180,o=[],n=60;b[0]+=q.hx;for(let i=0;i<=n;i++){const t=i/n,w=11.6*(1-t)**.86+.7,x=q.hb*t*t*1.6,y=-t*25,d=Math.atan2(q.hb*3.2*t,25);for(let v=-w;v<=w;v+=.45){const u=v/w,X=x+v*Math.cos(d),Y=y+v*Math.sin(d)+(1-t)*Math.sqrt(1-u*u*.98)*2.4,z=lit(u*.96,-.12+(t>.93?-.4:0));let col=C.hat[z];const c1=(X-5)**2+(Y+9)**2*1.3,c2=(X+4)**2*1.5+(Y+16)**2;if(c1<6.5)col=(X-5.6)**2+(Y+8.4)**2*1.3<3.4?C.clay:C.china;else if(c2<2.4)col=C.china;else if(Math.abs(u+.52)<.09&&t<.7&&t>.12)col=C.hat[3];o.push([b[0]+X*Math.cos(r)-Y*Math.sin(r),b[1]+X*Math.sin(r)+Y*Math.cos(r),col])}}S.part(o,1);
      const w=[];for(let i=-12.4;i<=12.4;i+=.45){const u=i/12.4,g=Math.sqrt(1-u*u)*2.6;for(let j=-1.8;j<=1.8;j+=.45){const X=i,Y=g+j+.4;w.push([b[0]+X*Math.cos(r)-Y*Math.sin(r),b[1]+X*Math.sin(r)+Y*Math.cos(r),C.hat[u<-.5?3:j<-.4&&u<.5?2:j>.9||u>.6?0:1]])}}S.part(w,1)}
    if(q.crack){const ln=(z,g)=>{const o=[];for(let i=1;i<z.length;i++)for(let t=0;t<=1;t+=.1)o.push([...g(z[i-1][0]+(z[i][0]-z[i-1][0])*t,z[i-1][1]+(z[i][1]-z[i-1][1])*t),C.ink]);S.part(o)};ln([[14,-19],[10,-17],[12,-14],[7,-11],[9,-7]],at);ln([[10,-17],[8,-20]],at);const v=(x,y)=>H(x+q.hx,y-q.hy);ln([[-8,-48],[-5,-51],[-7,-54],[-2,-58],[-3,-61]],v);ln([[-5,-51],[-2,-51]],v)}
    if(q.front)arm(1,hands[1],1);
    // the barrow: wheel, planks, legs, and as much snow as it will carry
    {const o=[];for(let y=-6.4;y<=6.4;y+=.5)for(let x=-6.4;x<=6.4;x+=.5){const d=Math.hypot(x,y);if(d>6.4)continue;const an=Math.atan2(y,x)+q.wr*PI/180,sp=Math.abs(Math.sin(an*2))<.3;o.push([ax+x,ay+y,d>4.6?C.tyre[lit(x/6.4,y/6.4)]:d<1.5?C.steel[3]:sp?C.steel[x+y<0?2:1]:C.wood[0]])}
      const s=[];if(q.load>.05)for(let x=-9;x<=21;x+=.5){const u=(x-6)/15,h=Math.sqrt(Math.max(0,1-u*u))*10*q.load*(1+.12*Math.sin(x*1.1))+1;for(let y=0;y<=h;y+=.5){const[a,b]=bw(x,-15-y);s.push([a,b,C.snow[y>h-2?3:u>.45&&y<h*.7?1:u>.2&&y<h*.35?1:2]])}}
      S.part(s,1);
      const leg=[];for(let y=-4;y<=6;y+=.5)for(let x=-1.2;x<=1.2;x+=.5)leg.push([...bw(17+y*.1+x,y),C.steel[x<-.3?2:1]]);S.part(leg,1);
      const t=[];for(let y=-16;y<=-3;y+=.45){const v=(y+16)/13,l=-9.4+v*8.4,r=22-v*6;for(let x=l;x<=r;x+=.45){const u=(x-l)/(r-l),pl=Math.abs(v*3%1)<.12;t.push([...bw(x,y),v<.13?C.steel[u<.4?3:2]:u<.05||u>.95?C.wood[0]:pl?C.wood[0]:C.wood[u<.3?3-(v>.7?1:0):u<.72?2:1]])}}for(const[x,y]of[[-5,-12],[17,-12],[-2.5,-8],[15,-8]])t.push([...bw(x,y),C.steel[3]]);S.part(t,1);S.part(o,1)}
    bar(0);arm(-1,hands[0],0);
    // stone comes up from the boots
    if(q.st>0){const lim=gy-q.y+4-q.st*84;for(let y=0;y<H0;y++){if(y<lim)continue;const g=S.g[y];if(!g)continue;for(let x=0;x<W0;x++){const c=g[x];if(!c)continue;const s=STONE[c];if(s)g[x]=s;else if(!KEEP.has(c)&&c.length===7){const n=parseInt(c.slice(1),16);if((n>>16)+(n>>8&255)+(n&255)<330)g[x]='#2c3350'}}}
      if(q.st>=1){const z=[];for(const[x,y,n]of[[5,-46,5],[-11,-9,4],[9,-26,4],[4,-59,3]]){const e=y<-38?H(x,y):at(x,y);for(let i=0;i<n;i++){z.push([e[0]+i,e[1]-(i%3===1?1:0),i%3?'#7cb86a':'#4e8e5c']);if(i%2)z.push([e[0]+i,e[1]+1,'#4e8e5c'])}}S.part(z)}}
    return S.done();
  }
  const LEGS=[{lf:[-11,1],rf:[9,5]},{lf:[-3,0],rf:[2,6]},{lf:[8,5],rf:[-10,1]},{lf:[2,6],rf:[-4,0]}];
  const DASH=k=>({...LEGS[k%4],a:-11,y:k%2,b:[0,k%2],tilt:4+k%2*3,wr:-k*47,hb:13,eyes:'glee',mouth:'laugh',br:2});
  const TIP=(k,back)=>{const u=k%6;return{a:-5,lf:u<3?[-9,5-u*2]:[-3,0],rf:u<3?[4,0]:[1,Math.max(0,3-(u-3)*2)],y:u===1||u===4?1:0,sq:u%3===0?1:-1,wr:(back?1:-1)*k*16,tilt:3,eyes:back?'back':'sly',hb:u<3?6:3}};
  const S1={st:1,eyes:'blank',mouth:'flat',lf:[-5,0],rf:[16,9],a:-9,hb:6,tilt:5,br:0},S2={st:1,eyes:'blank',mouth:'flat',lf:[-8,0],rf:[13,9],a:-12,hb:8,tilt:8,br:1},UPB={hold:0,front:0,n:[-14,-48],f:[8,-46],b:[24,46],tilt:-6};
  const M=MONSTERS.gnome={draw,w:W0,h:H0,x:X0,g:G0,land:25,gone:68,moves:{
    // run, stop. Run, stop. He was never moving. Who said that he was moving?
    arrive:tween(B0,[[(k,u)=>({...DASH(k),dx:R(92-46*u)}),5],[{...S1,dx:45},7],[(k,u)=>({...DASH(k+1),dx:R(45-26*u)}),4],[{...S2,dx:18},7],[(k,u)=>({...DASH(k),dx:R(18-18*u)}),4],[{st:1,eyes:'blank',mouth:'flat',hold:0,n:[-15,-37],f:[13,-19],hb:-2,a:3,rf:[7,0]},9],[{eyes:'peek',mouth:'flat',hold:0,n:[-15,-37],f:[13,-19],hb:-2,a:3},5],[k=>({eyes:'glee',mouth:'laugh',y:k%4<2?1:0,sq:k%4<2?-1:1,br:2,hb:k%4<2?7:1}),8],[{},3,2]]),
    // he has nearly got there, on tiptoe, when he feels somebody looking. A robin takes him for a real one. He would like to say something
    idle:tween(B0,[[{sq:1},5,3],[{eyes:'back',hd:2,hb:6},6,2],[{eyes:'sly',br:1,hb:2},4,2],[(k,u)=>({...TIP(k),dx:-R(u*10)}),12],[{...S1,dx:-10,st:0,eyes:'wide',mouth:'o'},1],[{...S1,dx:-10,eyes:'wide'},4,4],[{...S1,dx:-10},13],[{...S1,dx:-10,eyes:'up',br:1},8],[{...S1,dx:-10,eyes:'back'},4],[{...S1,dx:-10,st:0,eyes:'shut',br:1},4,4],[{dx:-10,eyes:'shut',mouth:'o',a:-3,hb:0,sq:0,br:2},3,3],[{dx:-10,eyes:'up',mouth:'laugh',a:-1,hb:9,sq:1,br:2,tilt:2},5,1],[(k,u)=>({...TIP(11-k,1),dx:-R(10-u*10)}),10],[{},3,2]]),
    // he is there. He is nearer. He is beside you, and he is not holding the barrow the way that a barrow is held
    attack:tween(B0,[[{...S1,st:.5},1],[{...S1,a:3,hb:-3},5],[(k,u)=>({...DASH(k),dx:R(-28*u)}),3],[{...S2,dx:-29},5],[(k,u)=>({...DASH(k),dx:R(-29-20*u)}),2],[{...UPB,st:1,eyes:'blank',mouth:'flat',dx:-50,gx:7,a:2,hb:10,lf:[-7,0],rf:[8,0]},4],[{...UPB,eyes:'glee',mouth:'laugh',dx:-50,gx:7,a:7,hb:12,sq:3,b:[28,43],tilt:-14,n:[-10,-45],f:[12,-43],br:2,lf:[-7,0],rf:[8,0]},3,1],[{...UPB,eyes:'glee',mouth:'laugh',dx:-50,gx:-4,a:-10,y:9,hb:9,sq:-2,b:[12,44],tilt:60,n:[-20,-47],f:[-2,-47],br:3,lf:[-8,4],rf:[10,6],load:.8},1],
      [{...UPB,eyes:'glee',mouth:'laugh',dx:-52,gx:-8,a:-13,y:7,hb:4,sq:-2,b:[5,44],tilt:88,n:[-21,-47],f:[-6,-49],br:3,lf:[-9,3],rf:[12,5],load:.15},2,1],[k=>({...UPB,eyes:'glee',mouth:'laugh',dx:-52,gx:-8,a:-11,y:k<1?3:0,hb:k%4<2?2:6,b:[5,40+k%2*2],tilt:88+k%2*5,n:[-21,-44],f:[-6,-46],br:3,lf:[-9,0],rf:[11,0],load:0}),6],[{eyes:'glee',mouth:'grin',dx:-46,load:0,gx:8,tilt:0},3,2],[(k,u)=>({...DASH(7-k%8),a:7,hb:-8,dx:R(-44+44*u),load:Math.min(1,u*1.15),eyes:'back',mouth:'grin'}),8],[{},3,2]]),
    hurt:[[{...B0,dx:7,y:3,a:17,hold:0,n:[-19,-34],f:[19,-32],hy:9,hx:5,hr:16,hb:-9,eyes:'hurt',mouth:'o',lf:[-10,7],rf:[7,0],tilt:-4,b:[-3,3],load:.85,crack:1,br:3},2],[{...B0,dx:10,a:9,hold:0,n:[-17,-19],f:[18,-21],hy:5,hx:4,hr:10,hb:8,eyes:'hurt',mouth:'wavy',sq:2,lf:[-8,0],rf:[10,0],b:[-4,0],load:.8,crack:1,br:2},4],[{...B0,dx:5,a:-3,hold:0,n:[-12,-37],f:[13,-38],hb:-4,eyes:'wide',mouth:'flat',sq:2,crack:1,br:2,front:1},3],[{...B0,dx:1,eyes:'shut',mouth:'flat',sq:1,crack:1},2]],
    // he is a statue. He has always been a statue. One eye comes open. All right, then
    escape:tween(B0,[[{dx:7,y:3,a:17,hold:0,n:[-19,-34],f:[19,-32],hy:9,hx:5,hr:16,hb:-9,eyes:'hurt',mouth:'o',lf:[-10,7],rf:[7,0],tilt:-4,b:[-3,3],load:.85,crack:1,br:3},2],[{dx:9,a:9,hold:0,n:[-17,-19],f:[18,-21],hy:5,hx:4,hr:10,hb:8,eyes:'hurt',mouth:'wavy',sq:2,lf:[-8,0],rf:[10,0],b:[-4,0],load:.8,crack:1,br:2},4,2],[{dx:7,hold:0,n:[-12,-37],f:[13,-38],front:1,hb:-3,eyes:'wide',mouth:'flat',sq:2,crack:1,br:2,load:.8},4,2],[{dx:7,hold:0,n:[-15,-38],f:[14,-18],hb:4,eyes:'wide',mouth:'flat',crack:1,st:.5,load:.8,lf:[-6,9]},1],
      [{dx:7,hold:0,n:[-15,-38],f:[14,-18],hb:4,eyes:'blank',mouth:'flat',crack:1,st:1,load:.8,lf:[-6,9]},9],[{dx:7,hold:0,n:[-15,-38],f:[14,-18],hb:4,eyes:'peek',mouth:'flat',crack:1,st:1,load:.8,lf:[-6,9]},7],[{dx:7,hold:0,n:[-17,-36],f:[17,-36],hb:10,eyes:'wide',mouth:'o',crack:1,sq:3,load:.8,br:3},3,1],
      [{dx:4,flip:0,hold:0,n:[-17,-40],f:[17,-40],gx:-6,y:26,hb:-9,eyes:'wide',mouth:'o',crack:1,sq:-2,load:.8,br:3,lf:[-6,4],rf:[8,6],a:-6},3,2],[{dx:4,hold:0,n:[-14,-26],f:[13,-26],gx:-27,y:10,hb:8,eyes:'shut',mouth:'grin',crack:1,sq:3,load:.35,b:[0,0],lf:[-3,2],rf:[4,2]},3,2,'in'],
      [(k,u)=>({flip:1,dx:R(6+128*u**1.7),hold:0,n:[-18,-31+(k%4<2?1:0)],f:[13,-20],gx:-27,y:11+(k%4<2?1:0),b:[0,k%4<2?1:0],tilt:k%4<2?3:-2,wr:-k*(10+k*3),hb:9+(k%4<2?2:0),eyes:'glee',mouth:'laugh',crack:1,load:.35,lf:[-3,2],rf:[4,2],a:-6,br:2}),20],[{dx:220,flip:1},8]]),
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,CH=['#5e3a50','#c86e4a','#5e92f2','#fff6ea'],SN=C.snow;
    const pose=(m,k)=>{for(const[q,n]of M.moves[m]){if(k<n)return q;k-=n}return B0},map=(F,X,Y,K,f)=>F.forEach((r,j)=>[...r].forEach((c,i)=>c!=='.'&&p(R(X)+(f?r.length-1-i:i),R(Y)+j,K[c])));
    const tink=(s,X)=>{if(s<0||s>6)return;glint(p,s,X-4,G-52,6);glint(p,s-1,X+13,G-20,4);if(s<5)for(let i=0;i<10;i++){const a=i*.628+.2,d=26+s*3;for(let j=0;j<4-s/2;j++)p(X+3+Math.cos(a)*(d*.8+j),G-28+Math.sin(a)*(d*1.15+j),j?'#ffffff':'#dbe3ea')}};
    const roll=(m,a,b)=>{for(let s=a;s<b;s+=1){const q=pose(m,s);puff(p,k-s,x+q.dx+(q.flip?-22:18),G,5.5,FX_C.snow,s);if(k===s)for(let i=0;i<5;i++)for(let j=0;j<16-i*2;j++)p(x+q.dx+(q.flip?-44-j:34+j),G-12-i*8,j<6?'#ffffff':'#d8f0f4')}};
    const RB={k:'#33202c',b:'#7a5648',l:'#a87c62',r:'#f2703a',o:'#ffa45e',w:'#fff4e6',y:'#ffc83c'},SIT=['..kkkk...','.kbllbk..','ykkblbkk.','yrrbbbbkk','krrrbblbk','.krwwbkkk','..kkkkk..','...k.k...'],PECK=['.........','...kkkkk.','.kkbllbbk','kblbbblbk','krkbbbbkk','yrrwwbkk.','.ykkkkk..','...k.k...'],WU=['...kk....','...klk...','..kkblk..','ykbkblkk.','.krrbbbkk','..krwwkkk','...kkkk..'],WD=['.........','..kkkkk..','.kbkkbbkk','ykbkblkkk','.krrblk..','..kkblk..','....kk...'];
    if(mv==='arrive'){roll('arrive',0,5);roll('arrive',12,16);roll('arrive',23,27);tink(k-5,x+53);tink(k-16,x+26);tink(k-27,x+8);puff(p,k-5,x+42,G,8);puff(p,k-16,x+14,G,8,FX_C.snow,2);puff(p,k-27,x-20,G,9,FX_C.snow,3)}
    if(mv==='idle'){const t=k%M.len;tink(t-30,x-2);const hx=x-1,hy=G-76;
      if(t>=33&&t<41){const u=(t-32)/9,e=1-(1-u)**2;map(t%2?WU:WD,x+58-(x+58-hx)*e,hy-34+34*e*e+2,RB)}else if(t>=41&&t<62)map(t===45||t===46||t===49||t===50?PECK:SIT,hx,hy,RB);
      if(t===46||t===50)for(const[a,b]of[[-3,3],[-2,6],[1,9]])p(hx+a,hy+b,'#ffffff');
      if(t>=62&&t<75){const u=(t-61)/13;map(t%2?WU:WD,hx+u*62,hy-Math.sin(u*2)*30,RB,1)}
      if(t>=62&&t<71)bits(p,t-62,x+2,G-50,9,['#8a94aa','#bcc6d2','#eef3f6','#ffffff'],{sp:2,up:1.6,seed:3,life:9});
      if(t>=62&&t<67)for(const[a,b,c,d]of[[-26,-50,-3,-2],[-20,-58,-2,-3],[-29,-41,-4,-1]])for(let i=0;i<4;i++)p(x+a+c*i*.7,G+b+d*i*.7,i<2?'#ffd257':'#fff0b0')}
    if(mv==='attack'){tink(k-1,x+8);roll('attack',6,9);tink(k-9,x-20);puff(p,k-9,x-34,G,8);roll('attack',14,16);tink(k-16,x-42);puff(p,k-16,x-58,G,8);puff(p,k-16,x-30,G,7,FX_C.snow,4);glint(p,k-20,x-46,G-50,7);
      // the whole load comes down
      const X=H+30,s=k-23;if(s>=0&&s<4){const u=(s+1)/4,cy=G-62+u*44,rx=11+u*8,ry=13-u*2;const L=[[0,0,1],[-.75,.2,.62],[.75,.1,.66],[-.35,-.6,.6],[.4,-.65,.55],[-.3,.7,.6],[.4,.65,.56]],In=(i,j)=>L.some(([a,b,z])=>(i-a*rx)**2+(j-b*ry)**2<(z*11)**2);for(let j=-28;j<=28;j++)for(let i=-32;i<=32;i++){if(!In(i,j))continue;const X1=X+10-u*8+i,Y1=cy+j;if(Y1>G)continue;p(X1,Y1,!In(i-1,j-1)||!In(i,j-1)?SN[3]:!In(i+1,j)||!In(i,j+1)?SN[0]:!In(i+3,j+4)?SN[1]:SN[2])}for(let i=0;i<14;i++)p(X+18-u*8+(fxRand(i,1)-.5)*30,cy-14-fxRand(i,2)*20,SN[i%2+2])}
      const m=k-26;if(m>=0&&m<17){const h=m<9?25-m*.35:Math.max(0,22-(m-9)*3.2);for(let i=-24;i<=24;i++){const t=Math.max(0,1-(i/24)**2)**.8*h*(1+.08*Math.sin(i*.9))+(Math.abs(i)<22?1:0);for(let j=0;j<=t;j++)p(X+i,G+2-j,j>t-1.5?SN[0]:j>t-4&&i<6?SN[3]:i>10||j<3?SN[1]:(i*5+j*9+200)%31===0?SN[1]:SN[2])}}
      star(p,k-25,X+4,G-32,18,FX_C.ice);ring(p,k-25,X,G+1,12,42,SN,.25,8);for(let i=0;i<5;i++)puff(p,k-25-i%2,X-26+i*13,G-(i%2)*6,9,FX_C.snow,i);bits(p,k-25,X,G-24,24,SN,{sp:3.4,up:3.4,seed:4});
      for(let i=0;i<8;i++)puff(p,k-37-i,x-70+i*6,G,4,FX_C.snow,i)}
    if(mv==='hurt'||mv==='stun'){star(p,k,x-4,G-26,11,FX_C.gold);bits(p,k,x+6,G-28,16,CH,{sp:3,up:2.8,seed:2});bits(p,k,x-20,G-24,9,SN,{sp:2,up:3,seed:5});tink(k-1,x+8)}
    if(mv==='escape'){star(p,k,x-4,G-26,11,FX_C.gold);bits(p,k,x+6,G-28,16,CH,{sp:3,up:2.8,seed:2});bits(p,k,x-20,G-24,9,SN,{sp:2,up:3,seed:5});tink(k-11,x+15);
      if(k>=20&&k<27){const s=k-20;p(x+4,G-44+s*1.6,'#8adcff');p(x+4,G-43+s*1.6,'#58b4f2');p(x+5,G-43+s*1.6,'#c8f0ff')}
      bits(p,k-27,x+16,G-30,14,['#8a94aa','#bcc6d2','#eef3f6','#ffffff'],{sp:2.4,up:2,seed:9});puff(p,k-30,x+16,G,8);bits(p,k-35,x-14,G-22,16,SN,{sp:2.6,up:3,seed:6});puff(p,k-35,x-20,G,8,FX_C.snow,2);roll('escape',38,49)}
  }};
  M.len=M.moves.idle.reduce((a,q)=>a+q[1],0);
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
