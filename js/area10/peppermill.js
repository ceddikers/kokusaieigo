'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Sneezing pepper mill: a gentleman of the old school, turned on a lathe. Everything he does is correct. He is also full of pepper, and has been
// about to sneeze since the day he was made. His head goes all the way round; he thinks nobody has noticed.
{
  const C={wood:['#280e1c','#5c2420','#964830','#e4945e'],pale:['#5a2418','#a85428','#e08c48','#ffcc88'],steel:['#4a5474','#8e9cba','#d2dcec','#ffffff'],gold:['#8a4a12','#dc8c1c','#ffcc40','#fff4b0'],glove:['#8088b4','#c4cae4','#f6f6ff','#ffffff'],arm:['#141830','#262c50','#404a7c','#6c78ac'],tie:['#12306c','#1f5cb8','#48a0f0','#b4e4ff'],hair:['#8a86b0','#ccc8e2','#f8f6ff','#ffffff'],nose:['#a83c2c','#ec7050','#ff9c78','#ffd6bc'],shoe:['#141224','#2a2844','#4c4c74','#9c9ccc'],ink:'#1c0c1c',w:'#ffffff',mouth:'#58101c',tongue:'#ff7c74',pink:'#ff8a7a'};
  const W=180,H=172,CX=90,GR=150,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  const LOW=[[0,12.2],[2,13.6],[5,13],[7,10],[8.5,10.4],[10,9.4],[14,7.4],[18,7.8],[23,10.4],[28,12],[32,11.6],[34.5,9.6],[36,10.2],[38,10]],TOP=[[42,11],[43.5,12.4],[46,13],[52,14.4],[57,14],[61,11.6],[64,8],[65.5,7],[67,7.4],[68,4.4]],BALL=[[68,3],[69,3],[70,4.4],[73,5.4],[76,4.4],[78,1.6]];
  const prof=(P,h)=>{if(h<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(h<=P[i][0]){const u=(h-P[i-1][0])/(P[i][0]-P[i-1][0]),s=u*u*(3-2*u);return lerp(P[i-1][1],P[i][1],s*.6+u*.4)}return P[P.length-1][1]};
  const EYES={open:['.kkk.','kwwwk','kkkwk','kkkwk','kkkwk','.kkk.'],shut:['.....','.....','.....','k...k','.kkk.','.....'],wide:['.kkk.','kwwwk','kwwwk','kkkwk','kkkwk','kwwwk','.kkk.'],happy:['.....','.kkk.','k...k','.....','.....','.....'],half:['.....','kkkkk','kkkkk','kkkwk','kkkwk','.kkk.'],up:['.kkk.','kkkwk','kkkwk','kwwwk','kwwwk','.kkk.'],tightL:['kk...','..kk.','...kk','..kk.','kk...','.....'],tightR:['...kk','.kk..','kk...','.kk..','...kk','.....']};
  function draw(p){
    const{x=0,y=0,rot=0,turn=0,lean=0,sq=0,lift=0,tip=0,knob=[0,0],eyes='open',brow=0,nose=0,mo=0,mus=0,L=[-17,18],R=[17,18],front=0,foot=[0,0,0,0],lens=1,fall=0}=p,S=pxSheet(W,H),B=pxSheet(W,H),ky=1-sq,kx=1+sq*.6,FY=130;
    const ax=h=>CX+lean*Math.pow(Math.max(0,h)/70,1.5)*(1),Y=h=>FY-4-h*ky,up=h=>h+lift;
    // anything turned on a lathe: one line of radii. The grain shows which way it is facing
    const lathe=(P,r,t,off=[0,0],grain=1)=>{const o=[];for(let q=Y(P[P.length-1][0]);q<=Y(P[0][0]);q++){const h=(FY-4-q)/ky,R0=prof(P,h),rr=R0*kx,s=(prof(P,h+1.2)-prof(P,h-1.2))*.34,cx=ax(h+off[1])+off[0];for(let i=Math.ceil(cx-rr);i<=cx+rr;i++){const n=(i-cx)/rr,c=Math.sqrt(Math.max(0,1-n*n)),l=-.62*n+.56*c-s*.42,az=Math.asin(clamp(n,-1,1))-t,g=grain&&fxRand((Z((az+TAU*3)%TAU*5.5))+7,(h/9|0)+3)>.7&&c>.3;let k=l>.82?3:l>.36?2:l>-.14?1:0;if(n>.86&&k===0)k=r===C.steel?1:0;if(g&&k===2)k=1;o.push([i,q-off[1],r[k]])}}B.part(o,1)};
    // feet: he owns one good pair of shoes
    for(const i of[1,0]){const a=CX+(i?6:-6)+foot[i*2],b=FY-foot[i*2+1];B.blob([[a-2,b-2,5.4,3,C.shoe],[a+1,b-3.4,3.6,3,C.shoe]],1);B.part([[a-3,b-4,C.w],[a-2,b-4,C.w]])}
    const arm=(s,t)=>{const a=[ax(30)+s*10*kx,Y(31)],b=[CX+t[0],Y(t[1])],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(29.5,Math.hypot(dx,dy))||1,m=Math.sqrt(Math.max(0,225-d*d/4)),q=Math.hypot(dx,dy)||1,e=[a[0]+dx/q*d/2-dy/q*m*s*-1,a[1]+dy/q*d/2+dx/q*m*s*-1],w=[a[0]+dx/q*d,a[1]+dy/q*d];
      if((e[0]-a[0])*s<-4){e[0]=a[0]+dx/q*d/2+dy/q*m*s*-1;e[1]=a[1]+dy/q*d/2-dx/q*m*s*-1}
      B.limb(a,e,4.6,4,C.arm,1).limb(e,w,4,3.4,C.arm,1);const u=[(w[0]-e[0])/15,(w[1]-e[1])/15];B.blob([[w[0],w[1],2.8,2.8,C.gold]],1).blob([[w[0]+u[0]*4,w[1]+u[1]*4,4.6,4.4,C.glove,1],[w[0]+u[0]*3-s*3.2,w[1]+u[1]*3-2.6,1.9,2.6,C.glove,0]],1);B.part([[w[0]+u[0]*4-1,w[1]+u[1]*4+1,C.glove[1]],[w[0]+u[0]*4+1,w[1]+u[1]*4+1,C.glove[1]]])};
    if(!front)arm(1,R);
    lathe(LOW,C.wood,0);
    {const o=[];for(const h of[8,35])for(let i=-9;i<=8;i++)o.push([ax(h)+i*kx,Y(h),i<-3?C.gold[3]:i<3?C.gold[2]:C.gold[1]]);B.part(o,0)}
    lathe([[37,9],[38,10.4],[41,10.4],[42,9.4]],C.steel,0,[0,0],0);
    if(lift>3){const o=[],a=ax(42),b=Y(42),t=Y(up(43));for(let q=t;q<=b;q++)for(let i=-1;i<=1;i++)o.push([a+i,q,C.steel[i<0?3:i?1:2]]);B.part(o,1);B.blob([[a,b-1,7,2.6,C.steel]],1);for(let i=0;i<5;i++)B.blob([[a-5+i*2.6,b-2-(i%2)*2,1.9,1.9,C.shoe]],1)}
    // the head, on a sheet of its own because it can come off
    lathe(TOP,C.wood,turn,[tip,lift]);
    const rr=h=>prof(TOP,h)*kx,pt=(a,h,out=0)=>{const t=a+turn-.36;return[ax(h+lift)+tip+(rr(h)+out)*Math.sin(t),Y(h)-lift,Math.cos(t)]};
    {const o=[],put=(a,h,i,j,c,out=0)=>{for(const d of[-.25,.25]){const q=pt(a+(i+d)/14,h,out);if(q[2]>.12)o.push([q[0],q[1]+j,c])}};
      // at the back: three holes, for the pepper
      for(const[a,b]of[[-3,0],[0,-3],[3,0]])for(const[c,d]of[[0,0],[1,0],[0,1],[1,1]])put(Math.PI,52,a+c,b+d,C.ink);
      const g=eyes==='tight'?[EYES.tightL,EYES.tightR]:[EYES[eyes],EYES[eyes]];g.forEach((e,s)=>e.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')put(s?.36:-.36,55,i-2,j-3,c==='k'?C.ink:C.w)})));
      if(lens){for(let i=0;i<26;i++){const a=i/26*TAU;put(.36,55,Math.cos(a)*4.3,Math.sin(a)*4.4,C.gold[Math.sin(a)<-.3?3:2])}for(let i=0;i<9;i++)put(.36,55,4.5+Math.sin(i/8*3)*1.6,4+i,C.gold[i%2?2:1])}
      for(const s of[-1,1])for(let i=-3;i<=3;i++)for(let j=0;j<2;j++)put(s*.36,60.5,i,j-Math.abs(brow)*(brow<0?-1:1)*(i*s<0?-.6:.6)-(3-Math.abs(i))*.35,C.hair[j?1:2]);
      for(const s of[-1,1])for(const[c,d]of[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]])put(s*.68,51,c-1,d,C.pink);
      // mouth
      if(mo>.5)for(let j=0;j<=mo+1;j++)for(let i=-4;i<=4;i++)if((i/4.4)**2+((j-mo/2)/(mo/2+1))**2<1)put(0,46.5,i,j-1,j>mo-1?C.tongue:C.mouth);
      B.part(o,0)}
    // the moustache is the best kept thing in the kitchen
    {const o=[];for(let i=-13;i<=13;i+=.5){const a=Math.abs(i),c=-(a>7?(a-7)**1.5*.42:0)*(1+mus*.5)-mus*a*.35+(a<2?.4:0),w=a<1?1.6:a<6?3.2-(a-3)**2*.06:3-(a-6)*.36,q=pt(i/15,48.5,2+a*.12);if(q[2]<.02)continue;for(let j=-w;j<=w*.8;j+=.5)o.push([q[0],q[1]+c+j,C.hair[j<-w*.4?3:j<w*.35?2:1]])}B.part(o,1);
      const n=pt(0,51.5,1.5+nose*.6);if(n[2]>-.1)B.blob([[n[0],n[1],3.3+nose,3+nose*.9,C.nose]],1)}
    lathe(BALL,C.gold,0,[tip+knob[0],lift+knob[1]],0);
    // bow tie
    {const a=ax(33),b=Y(33);for(const s of[-1,1])pxPoly(B,[[a,b],[a+s*8,b-4.4],[a+s*8,b+4.4]],(u,v)=>C.tie[v<b-1?3:v<b+2?2:1],1);B.blob([[a,b,2.4,2.4,C.tie]],1)}
    if(front)arm(1,R);arm(-1,L);
    const X=CX+x,YY=GR-36-y,r=-rot*D,c=Math.cos(r),s=Math.sin(r),put=(i,j,v)=>{if(i>0&&j>0&&i<W-1&&j<H-1)S.g[j][i]=v};
    if(!Z(rot%360)){const dx=Z(X-CX),dy=Z(GR-y-FY);B.g.forEach((g,j)=>g.forEach((v,i)=>{if(v)put(i+dx,j+dy,v)}))}else for(let j=2;j<H-2;j++)for(let i=2;i<W-2;i++){const u=i-X,v=j-YY;if(u*u+v*v>7000)continue;const g=B.g[Z(FY-36+u*s+v*c)],w=g&&g[Z(CX+u*c-v*s)];if(w)put(i,j,w)}
    return S.done()}
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,x:0,y:0,rot:0,turn:0,lean:0,sq:0,lift:0,tip:0,knob:[0,0],eyes:'open',brow:0,nose:0,mo:0,mus:0,L:[-19,14],R:[19,14],front:0,foot:[0,0,0,0],lens:1,fall:0},SNAP='eyes lens front'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);o.rise=Z(o.rise);last=o;out.push([o,1])}}return out};
  const step=(k,n=8,s=1)=>{const a=k/n*TAU,c=Math.cos(a)*5*s,l=Math.max(0,Math.sin(a))*4,m=Math.max(0,-Math.sin(a))*4;return{foot:[c,l,-c,m],y:Math.abs(Math.sin(a))*1.6,rot:Math.sin(a)*3,L:[-18-c*.7,15],R:[18-c*.7,15]}};
  const calm=(k,n=26)=>({sq:Math.sin(k/n*TAU)*.018,L:[-19,14+Math.sin(k/n*TAU)*.9],R:[19,14+Math.sin(k/n*TAU)*.9],mus:Math.sin(k/n*TAU-1)*.06});
  const IDLE=78,CHOO=21,LAND=23,KNOB={L:[-9,66],R:[9,66],front:1};
  const HIT={rot:13,turn:.9,eyes:'tight',mo:4,brow:1,L:[-20,34],R:[20,36],tip:4,lift:3,mus:.6,lens:1};
  const M=MONSTERS.peppermill={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:68,moves:{
    // a gentleman walks in, and takes off the top of his head to you
    arrive:track([[(k,u)=>({...step(k,8),dx:78*(1-u),eyes:'half'}),18],[{eyes:'open'},3,2],[{L:[-3,72],eyes:'open',front:0},5,4],[{L:[-19,74],knob:[-14,9],lean:-5,eyes:'happy',mus:.3,R:[21,20]},4,3],[{L:[-22,56],knob:[-19,-8],lean:-13,rot:-5,eyes:'shut',R:[20,22]},7,4],[{L:[-3,73],knob:[0,3],lean:0,eyes:'open'},4,3],[{L:[-3,71],knob:[0,0],sq:.04,eyes:'happy'},2,1],[{...calm(0),eyes:'happy'},5,4]]),
    // his head goes round. Then the nose begins, and is told not to
    idle:track([[k=>({...calm(k),eyes:'open'}),24],[(k,u)=>({...calm(k+24),turn:TAU*(u<.5?2*u*u:1-2*(1-u)**2),eyes:k>18?'half':'open'}),22],[k=>({...calm(k+20),turn:0,nose:k*.22,eyes:'up',brow:-1,mus:.3,lean:k*.35}),8],[(k)=>({...calm(k+2),nose:1.6+(k%2)*.4,eyes:'tight',lean:3,L:[-6,47],mus:.2,brow:-1}),7,4],[{...calm(9),nose:.2,eyes:'half',L:[-8,42]},5,3],[k=>({...calm(k+14),eyes:'half'}),12,6]]),
    // crank, crank, crank; and then the worst happens
    attack:track([[{...KNOB,eyes:'half',sq:.05},3,2],[k=>({...KNOB,L:[-9+Math.sin(k*1.4)*4,66],R:[9+Math.sin(k*1.4)*4,66],turn:k*.78,sq:.05+(k%4<2?.03:0),lean:Math.sin(k*1.4)*2,eyes:'half'}),8,1],[{turn:TAU,nose:1.4,eyes:'up',brow:-1,lean:7,mo:3,sq:-.04,L:[-19,40],R:[20,38]},3,2],[{turn:TAU,nose:1.8,eyes:'tight',brow:-1,lean:5,mo:2,L:[-18,38],R:[20,36]},1],[k=>({turn:TAU,nose:3+(k&1)*.6,eyes:'tight',brow:-1.4,lean:17,rot:7,mo:7,sq:-.09,mus:.5,L:[-15,50],R:[24,46],foot:[0,k&1,0,0]}),5,3],
      [{turn:TAU,lean:-22,rot:-13,sq:.1,nose:.2,mo:9,eyes:'tight',mus:1.5,brow:1,L:[-14,18],R:[24,30],dx:-5},1],[(k,u)=>({turn:TAU,dx:Z(-3+46*(1-(1-u)**2)),rise:Math.sin(u*3)*8,rot:-16+46*u,lean:-20*(1-u)+6,mo:7-3*u,mus:1.4-u,eyes:u<.5?'tight':'wide',L:[-26,34+u*10],R:[8,46],foot:[-5,3,-3,6],knob:[0,5*Math.sin(u*3)],lift:3*Math.sin(u*3)}),7],[{turn:TAU+.5,dx:44,rot:16,sq:.1,eyes:'tight',foot:[-4,3,0,0],L:[-20,36],R:[20,34]},2,1],[{turn:TAU,dx:43,eyes:'half',L:[-7,50],R:[19,16]},4,2],[(k,u)=>({...step(k,7),turn:TAU,dx:Z(43*(1-u)),eyes:'half'}),9,2],[{turn:TAU,...calm(0),eyes:'open'},2,2]]),
    hurt:track([[HIT,2],[{...HIT,turn:3.4,rot:-7,tip:-2,lift:1},2],[{...HIT,turn:6,rot:5,tip:1,lift:2},2],[{turn:7.4,rot:-3,eyes:'wide',mo:3,L:[-19,24],R:[19,24]},3,2],[{turn:TAU,eyes:'half'},3,2]]).map(([q,n],i)=>[{...q,dx:[7,7,11,11,9,8,6,4,2,1,1,0][i]},n]),
    // he loses his head; he finds it; he is upset by his own pepper
    escape:track([[HIT,3],[(k,u)=>({...HIT,rot:4*(1-u),lift:5+15*Math.sin(u*1.57),sq:.06,turn:.9+u*7,tip:3*(1-u),eyes:'wide',L:[-18,26],R:[18,26]}),7],[k=>({lift:20-k*k*.8,sq:.06,turn:7.9+k*.32,eyes:'wide',mo:4,L:[-16,58-k*2],R:[16,58-k*2],front:1}),5],[{turn:TAU+3.1,sq:.12,eyes:'open',L:[-15,54],R:[15,54],front:1},3,1],[{turn:TAU+3.1,eyes:'open',L:[-19,18],R:[19,18]},5,3],[{turn:TAU+3.1,L:[-14,54],R:[14,54],front:1},3,2],[(k,u)=>({turn:TAU+3.1*(1-u),L:[-14-6*Math.sin(u*3),54],R:[14-6*Math.sin(u*3),54],front:1,eyes:'half'}),6],[{turn:TAU,eyes:'shut',brow:1,L:[-19,14],R:[19,14]},5,3],
      [k=>({...step(k+2,8),turn:TAU+.9,eyes:'half',dx:k*1.4,brow:1}),8,2],[(k,u)=>({turn:TAU,dx:Z(12+u*20),rot:-20*u,foot:[8*Math.sin(k*2.4),2,-8*Math.sin(k*2.4),2],L:[-24+k%3*6,46],R:[24-k%3*6,42],eyes:'wide',mo:5,lean:6}),7,1],[(k,u)=>({turn:TAU+u*2,dx:Z(32+u*u*110),rot:-20-24*u,foot:[8,3,5,5],L:[-14,56],R:[22,50],eyes:'wide',mo:6,mus:1,knob:[-3,4]}),11],[{turn:TAU,dx:240},2]]).map(([q,n],i)=>[{...q,dx:q.dx+(i<30?Z(7*Math.min(1,i<14?1:(30-i)/16)):0)},n])
  },fx(p,mv,k,T){const{x,G,puff,star,bits,ring,glint,FX_C}=T,hx=36,pose=(m,t)=>{const l=M.moves[m];return l[clamp(t,0,l.length-1)][0]},PEP=['#1c1420','#3a2a30','#5c4640','#8a7060'],GRAY=['#7c6458','#a68c78','#cdb8a0','#f2e6d2'];
      const corn=(X,Y,r=1.6)=>{for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<=r*r+.4)p(X+i,Y+j,PEP[i+j<-1?3:i+j<1?1:0])};
      // puffs of dust that run into each other: first every edge, then every middle
      const clouds=l=>{for(const pass of[0,1])for(const[X,Y,r0,a=0]of l){const r=pass?r0:r0+1;for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=(i*i+j*j)/(r*r);if(d>1||a&&fxRand(Z(X+i)+(a*7|0),Z(Y+j))<a)continue;const s=i*.8+j*1.2+(fxRand(Z(X+i)>>1,Z(Y+j)>>1)-.5)*r*.5;p(X+i,Y+j,pass?GRAY[s<-r*.35?3:s<r*.6?2:1]:GRAY[j>r*.3&&!a?0:1]);if(pass&&fxRand(Z(X+i),Z(Y+j)+3)>.965)p(X+i,Y+j,PEP[1])}}},cloud=(X,Y,r,a=0)=>clouds([[X,Y,r,a]]);
      const specks=(t,X,Y,n,s,v,up=1.6)=>{if(t<0||t>16)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,w=v*(.3+fxRand(i,s+1)),X0=X+Math.cos(a)*w*t,Y0=Math.min(G+1,Y+Math.sin(a)*w*t*.6-t*up+t*t*.26);i%4?(p(X0,Y0,PEP[0]),p(X0+1,Y0,PEP[2])):corn(X0,Y0)}};
      const drop=(t,X,n)=>{for(let i=0;i<n;i++){const u=(t*1.0+i*2.3)%9,X0=X-9+fxRand(i,(t+i*2.3)/9|0)*18;p(X0,G-6+Math.min(7,u*u*.3),PEP[0]);p(X0+1,G-6+Math.min(7,u*u*.3),PEP[2])}};
      if(mv==='arrive'){if(k<18&&k%8<3)puff(p,k%8,x+78*(1-k/18)+8,G,4,FX_C.snow,3);if(k===31||k===32)glint(p,k-30,x-22,G-62,3,FX_C.gold)}
      if(mv==='idle'){const t=k%IDLE;if(t>26&&t<46)drop(t,x,5);if(t>=24&&t<48)for(let i=0;i<3;i++){const u=((t-24)*.09+i*.33)%1,s=i%2?1:-1;for(let q=0;q<4;q++)p(x+s*(17+u*5)+Math.sin(u*5)*2,G-50+q-u*7,q&&u<.7?'#ffffff':'#e4dad6')}if(t>=46&&t<62)for(let i=0;i<2;i++){const u=((t-46)*.12+i*.5)%1;for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])p(x-20-u*8+a,G-52-u*7+i*6+b,u<.6?PEP[1]:PEP[3])}}
      if(mv==='attack'){const q=pose(mv,k);
        // pepper everywhere: it comes up round him from below
        if(k>=3&&k<CHOO+8){const g=clamp((k-3)/9),o=k<CHOO?0:(k-CHOO)/8,l=[];[[-24,-7,10],[24,-8,10],[-10,-2,7],[10,-2,7],[-36,-5,8],[37,-5,8],[-1,-1,6],[-31,-19,7,.3],[32,-21,7,.3],[-36,-32,6,.5],[35,-36,6,.5],[-30,-46,6,.66],[30,-50,6,.66]].forEach(([a,b,r,h=0],i)=>{const u=clamp(g*1.7-i*.09);if(u>0)l.push([x+a*(.6+u*.4)+Math.sin(k*.4+i*2)*2+o*20,G+b*u+Math.cos(k*.5+i)*1.5,r*1.1*u*(1-o*.3),Math.max(o,h)])});clouds(l);for(let i=0;i<16;i++){const u=((k*.07+fxRand(i,4))%1),a=(fxRand(i,5)-.5)*74;if(g>u)p(x+a+Math.sin(k*.3+i)*3,G-u*66,PEP[0]),p(x+a+1+Math.sin(k*.3+i)*3,G-u*66,PEP[2])}drop(k,x,6)}
        // aah... aah...
        if(k>=14&&k<CHOO)for(let i=0;i<8;i++){const u=(k*.17+i*.125)%1,a=2.5+i*.17,d=46*(1-u)+12;for(let j=0;j<4;j++)p(x-4+Math.cos(a)*(d+j),G-54+Math.sin(a)*(d+j)*.9-8,'#ffffff')}
        const t=k-CHOO;if(t>=0&&t<11){const X0=x-22,Y0=G-46;
          // the wind: three rolling fronts, long streaks, and all the pepper there is
          for(let f=0;f<3;f++){const d=(t+1-f*1.6)*34;if(d<6||d>190)continue;const r=7+d*.2,th=Math.max(2,7-f*1.4-t*.3);for(let a=-1.25;a<=1.25;a+=.03)for(let w=0;w<th*Math.cos(a*1.1);w++)p(X0-d-Math.cos(a)*r*.6+w,Y0+d*.1+Math.sin(a)*r,w<1?'#7c98c8':w<2.4?'#ffffff':w<4?'#d8ecfa':'#a8cdf0')}
          for(let i=0;i<13;i++){const a=(i-6)/6,d=(t+fxRand(i,2)*1.4)*32,l=26+fxRand(i,3)*18;for(let j=0;j<l;j++){const e=d-j;if(e<8||e>170)continue;p(X0-e,Y0+e*.1+a*(5+e*.2),j<l*.6?'#ffffff':'#bcd8f0')}}
          for(let i=0;i<46;i++){const a=fxRand(i,7)*2-1,d=(t-fxRand(i,8)*2.6)*(26+fxRand(i,9)*14);if(d<4||d>176)continue;const X1=X0-d,Y1=Y0+d*.12+a*(5+d*.2);i%5?(p(X1,Y1,PEP[0]),p(X1+1,Y1,PEP[1]),p(X1+2,Y1,PEP[3])):corn(X1,Y1)}}
        star(p,t,x-22,G-48,14,FX_C.snow);star(p,k-LAND,hx+2,G-24,17,FX_C.snow);specks(k-LAND,hx+4,G-26,34,12,3.4);[[-10,-8],[6,-14],[-2,-30],[12,-34]].forEach(([a,b],i)=>{const u=k-LAND-1-i;if(u>=0&&u<12)cloud(hx+a-u,G+b-u*.7,(8-i)*Math.sin(Math.min(1,(u+2)/6)*1.57),u<5?0:(u-5)/7)});
        // and now she has it too
        if(k>=LAND+10&&k<LAND+17){const u=(k-LAND-10)/7;for(let i=0;i<3;i++)for(let j=0;j<4;j++)p(hx+14+u*10+j,G-28+(i-1)*(3+u*5),'#ffffff')}
        puff(p,k-CHOO-8,x+34,G,9);puff(p,k-CHOO-8,x+58,G,8,FX_C.snow,3);if(k>LAND+6&&k<LAND+14)for(let i=0;i<2;i++)star(p,(k+i)%4,x+34+i*20,G-86+i*4,3,FX_C.gold)}
      if(mv==='hurt'||mv==='stun'){specks(k,x-6,G-42,22,2,2.6);if(k>2&&k<9)cloud(x-12,G-58-k,7-k*.5,(k-2)/7);if(mv==='stun'&&k>3&&k<21)for(let i=0;i<5;i++){const a=k*.4+i*TAU/5;corn(x+8+Math.cos(a)*20,G-82+Math.sin(a)*4)}}
      if(mv==='escape'){specks(k,x-6,G-42,22,2,2.6);const q=pose(mv,k);
        // the inside of him
        if(k>=3&&k<16)for(let i=0;i<4;i++){const u=k-3-i*1.5;for(let s=0;s<3;s++){const v=u-s*3;if(v<0||v>11)continue;const d=(i-1.5)*1.7;corn(x+7+d*v,Math.min(G-1,G-46-v*3.4+v*v*.62),1.8)}}
        if(k>=12&&k<64)for(let i=0;i<13;i++){const h=fxRand(i,31),a=(i-6)*5.4,roll=k>47?Math.max(0,k-47-i*.3)**1.5*(.5+h):0,X=x+16+a*clamp((k-11)/5)+roll;if(X<210)corn(X,G+(i%3)-1,1.9)}
        if(k>=17&&k<20)for(const s of[-1,1])for(let i=0;i<3;i++)for(let j=0;j<5;j++)p(x+4+s*(22+j+(k-17)*2),G-46+i*6-(i-1)*-j*.4,'#ffffff');
        if(k>=22&&k<27)for(let j=0;j<7;j++){for(const a of[0,1])if(j!==5)p(x+27+a,G-82+j,a?'#ffe27a':'#ffffff')}
        if(k>=53&&k<58)for(let i=0;i<4;i++)for(let j=0;j<6;j++)p(x+q.dx-26-j,G-8-i*5,'#ffffff');for(const t of[54,58,62])puff(p,k-t,x+(t-52)*4+(t>58?20:0),G,6);bits(p,k-64,192,G-20,12,[PEP[0],PEP[2],'#ffffff'],{sp:3,up:2,seed:8,life:10})}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[2][0],turn:.4,dx:6,eyes:'tight',lift:2},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
