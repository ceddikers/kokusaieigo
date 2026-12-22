'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Tin biplane: a clockwork aeroplane of printed tin, and the mouse who flies it. The mouse has the goggles, the scarf and the courage.
// What the mouse does not have is any idea which way up the map goes.
{
  const W0=200,H0=140,X0=100,G0=122,HI=32,K=1.24,MK=1.2,R_=Math.PI/180; // HI: how high the middle of the plane is over the snow when nothing lifts it
  const C={blue:['#1c2f78','#2f63c4','#58a4f0','#bfe8ff'],gold:['#94521a','#dc9824','#ffd450','#fff6b4'],red:['#741636','#c02440','#f0554c','#ffab90'],cream:['#a8886c','#dcc8a4','#fbeccc','#fffdf0'],steel:['#4a4e80','#8a90c0','#ccd6f0','#ffffff'],fur:['#4a3850','#7e6878','#b09aa4','#e6d8d8'],pink:['#a8486c','#e8849c','#ffb8c0','#ffe0e0'],cap:['#4a2420','#7c4430','#b06c40','#dc9c60'],dark:['#201838','#383058','#5a5080','#8a80ac']};
  const mix=(a,b,t)=>a+(b-a)*t,mod=(a,n)=>((a%n)+n)%n,INK='#241430';
  // a small camera, a little in front of the plane and above it. roll turns it about its own length, a tips the nose (up is plus)
  const cam=(p,cx,cy)=>{const r=(p.roll||0)*R_,a=(p.a||0)*R_,cr=Math.cos(r),sr=Math.sin(r),c=Math.cos(a),s=Math.sin(a);return(u,v,z)=>{const v1=v*cr-z*sr,z1=v*sr+z*cr;return[cx+(u*c+v1*s+z1*.34)*K,cy+(u*s-v1*c+z1*.28)*K,z1+v1*.3]}};
  const line=(S,P,w0,w1,R,sep=1,mark)=>{const L=[],o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],d=P[i+1],e=P[i+2]||d,n=Math.max(2,Math.ceil(Math.hypot(d[0]-b[0],d[1]-b[1])*1.5));for(let j=0;j<n+(i===P.length-2?1:0);j++){const t=j/n,t2=t*t,t3=t2*t;L.push([0,1].map(q=>.5*(2*b[q]+(d[q]-a[q])*t+(2*a[q]-5*b[q]+4*d[q]-e[q])*t2+(3*b[q]-a[q]-3*d[q]+e[q])*t3)))}}
    L.forEach((q,i)=>{const f=L[Math.max(0,i-1)],g=L[Math.min(L.length-1,i+1)],l=Math.hypot(g[0]-f[0],g[1]-f[1])||1,nx=-(g[1]-f[1])/l,ny=(g[0]-f[0])/l,t=i/(L.length-1),w=(typeof w0==='function'?w0(t):mix(w0,w1,t))/2;for(let d=-w;d<=w;d+=.55){const z=-(nx*d*.45+ny*d*.85)/(w||1),k=z>.6?3:z>-.1?2:z>-.62?1:0;o.push([q[0]+nx*d,q[1]+ny*d,mark?mark(t,d/(w||1),k):R[k]])}});return S.part(o.filter(q=>q[2]),sep)};
  const ball=(S,x,y,rx,ry,R,sep=1,paint)=>{const o=[];for(let j=-Math.ceil(ry);j<=ry;j++)for(let i=-Math.ceil(rx);i<=rx;i++){const d=(i/rx)**2+(j/ry)**2;if(d>1.04)continue;const z=-(i/rx)*.5-(j/ry)*.8+(1-d)*.25,k=z>.62?3:z>.02?2:z>-.5?1:0,q=paint?paint(i,j,k,d):R[k];if(q)o.push([x+i,y+j,q])}return S.part(o,sep)};
  // a flat piece of tin: corner o, sides a and b. col(s,t) with s and t from 0 to 1
  const sheet=(S,o,a,b,col,sep=1)=>{const ax=a[0]-o[0],ay=a[1]-o[1],bx=b[0]-o[0],by=b[1]-o[1],D=ax*by-ay*bx;if(Math.abs(D)<14)return 0;const xs=[0,ax,bx,ax+bx],ys=[0,ay,by,ay+by],l=[];for(let y=Math.floor(Math.min(...ys)+o[1]);y<=Math.max(...ys)+o[1];y++)for(let x=Math.floor(Math.min(...xs)+o[0]);x<=Math.max(...xs)+o[0];x++){const i=x-o[0],j=y-o[1],s=(i*by-j*bx)/D,t=(ax*j-ay*i)/D;if(s<-.01||s>1.01||t<-.01||t>1.01)continue;const c=col(s,t,D);if(c)l.push([x,y,c])}S.part(l,sep);return D};
  const poly=(S,P,col,sep=1)=>{const o=[];let y0=1e9,y1=-1e9;for(const q of P){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}for(let j=Math.floor(y0);j<=y1;j++){const X=[];for(let i=0;i<P.length;i++){const[ax,ay]=P[i],[bx,by]=P[(i+1)%P.length];if(ay<=j&&by>j||by<=j&&ay>j)X.push(ax+(j-ay)/(by-ay)*(bx-ax))}X.sort((a,b)=>a-b);for(let i=0;i+1<X.length;i+=2)for(let q=Math.round(X[i]);q<=X[i+1];q++)o.push([q,j,col(q,j)])}return S.part(o,sep)};
  // the mouse. (x,y) is its neck, m its lean; wind: 1 the scarf streams away behind, 0 it hangs, -1 it is all over its face
  function mouse(S,x,y,m,q={}){
    const{eyes='open',look=[-1,0],wind=1,t=0,arms=null,ear=0,legs=0,map=null,up=0,mouth=0,bag=0}=q,c=Math.cos(m*R_),s=Math.sin(m*R_),at=(i,j)=>[x+(i*c+j*s)*MK,y+(i*s-j*c)*MK],bl=(S,x,y,a,b,...r)=>ball(S,x,y,a*MK,b*MK,...r),n=at(1.5,.5),W=(i)=>Math.sin(t*1.9-i*1.1)*(1+i*.7)*Math.abs(wind);
    const scarf=(d,l,w)=>{const P=[0,1,2,3,4].map(i=>wind>=0?[n[0]+i*l*wind+(1-wind)*(d*.4+i*.3),n[1]+d+W(i)+(1-wind)*i*l*.75-wind*i*.6]:[n[0]-i*l*.9*-wind,n[1]-3+d*.5+W(i)-i*1.4]);line(S,P,w,w+1,C.red,1,(u,v,k)=>u>.74&&u<.83||u>.9&&u<.97?C.cream[k]:C.red[k])};
    if(q.chute!=null){const o=q.chute,w=5+o*9,top=[x,y-26],l=[];for(const e of[-1,-.35,.35,1])line(S,[[top[0]+e*w,top[1]+3],[x+e*4,y+4]],1,1,C.steel,0);for(let j=-9;j<=3;j++)for(let i=-Math.ceil(w);i<=w;i++){const f=i/w,r=1-f*f;if(r<0||j<-9*Math.sqrt(r)||j>2-Math.abs(Math.sin(f*4.7))*-2)continue;const z=-(f*.6)-(j/9)*.7,k=z>.6?3:z>.1?2:1,dot=(mod(i+Math.round(j/5)*3,7)-3)**2+(mod(j+9,5)-2)**2<2.4;l.push([top[0]+i,top[1]+j,dot?'#ffffff':C.red[k]])}S.part(l,1)}
    if(wind>=0){scarf(1.5,4.4,3.4);scarf(-.5,5.6,3.8)}
    if(legs)for(const e of[-1,1]){const k=Math.sin(t*1.6+e*1.6)*3*legs;line(S,[at(e*1.8,-9),at(e*2+k*.5,-12),at(e*2+k-1,-15)],2.6,3.2,C.cap)}
    if(legs)line(S,[at(1,-6),at(4,-10),at(9,-11),at(12,-8-Math.sin(t))],1.6,1,C.pink); // tail
    const b=at(0,-5);bl(S,b[0],b[1],5,5.4,C.cap);
    const fe=at(-1.5,10+ear);bl(S,fe[0],fe[1],4,4,C.fur);
    const h=at(-.5,5.5);bl(S,h[0],h[1],6.4,6,C.fur,1,(i,j,k)=>{const u=(i*c+j*s)/MK,v=(i*s-j*c)/MK;return v>1.4-u*.55&&u>-4.6?C.cap[k]:C.fur[k]});
    const sn=at(-6,3.4);bl(S,sn[0],sn[1],3.4,2.7,C.fur);const no=at(-9,4.3);bl(S,no[0],no[1],1.4,1.3,C.pink,0);
    {const w=at(-5.5,1.2);if(mouth)S.part([[0,0],[1,0],[0,1],[1,1]].map(([i,j])=>[w[0]+i,w[1]+j,'#7a2038']))}
    const e2=at(5,10.8+ear);bl(S,e2[0],e2[1],5.4,5.4,C.fur);bl(S,e2[0]-.5,e2[1]+.6,3.2,3.2,C.pink,0);
    // the goggles, on the eyes or up on the cap
    const G=up?[[-3.4,10.6],[1.2,11.4]]:[[-5,6.2],[.6,6.6]];if(!up||eyes)line(S,[at(up?-6:-3,up?9.6:6.4),at(up?5:6,up?10.4:8)],1.8,1.8,C.dark,0);
    for(const g of G){const l=at(...g);bl(S,l[0],l[1],3.1,3.1,C.gold,1,(i,j,k,d)=>d>.6?C.gold[k>1?3:1]:up?'#7ce0f0':eyes==='shut'||eyes==='happy'?C.blue[2]:'#f0ffff')}
    if(up)for(const g of[[-4.2,5.4],[.2,5.8]]){const l=at(...g);bl(S,l[0],l[1],2.2,2.4,C.cream,0,()=>'#ffffff');S.part([[l[0]+look[0],l[1]+look[1],INK],[l[0]+look[0],l[1]+look[1]+1,INK]])}
    else for(const g of G){const l=at(...g).map(Math.round),L=eyes==='open'?[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]].map(([i,j])=>[i+look[0],j+look[1]-1]):eyes==='wide'?[[0,0]]:eyes==='shut'?[[-1,0],[0,0],[1,0]]:eyes==='happy'?[[-1,1],[0,0],[1,1]]:eyes==='x'?[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]]:eyes==='sly'?[[-1,-1],[0,-1],[1,-1],[0,0],[-1,0]]:[];S.part(L.map(([i,j])=>[l[0]+i,l[1]+j,INK]))}
    bl(S,n[0]-1.5,n[1]+.3,5,2.2,C.red);
    if(wind<0){scarf(2,3.6,4.4);scarf(6,3.2,4)}
    if(map!=null){const o=at(-7,-3),a=map*R_,ca=Math.cos(a),sa=Math.sin(a),l=[];for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){const u=i*ca+j*sa,v=-i*sa+j*ca;if(Math.abs(u)>8.4||Math.abs(v)>6.2)continue;const X=Math.round(u),Y=Math.round(v),r=(Math.abs(X-4)===Math.abs(Y+2)&&Math.abs(X-4)<2);l.push([o[0]+i,o[1]+j,r?C.red[1]:mod(X,6)===3&&Y%2?C.cream[1]:X<3&&X>-7&&Y===Math.round(1.6+Math.sin(X)*1.3)&&X%2?INK:X<-2&&Y<-1&&X+Y>-9?'#7ac8e8':X>1&&Y>2?'#8ed08a':C.cream[v<-2?3:2]])}S.part(l,1);if(!arms)for(const e of[-1,1]){const g=[o[0]+e*7.6*ca,o[1]+e*7.6*sa];bl(S,g[0],g[1],1.9,1.9,C.pink)}}
    if(bag){const g=at(...bag);S.blob([[g[0],g[1],6,6.4,C.cream]],1);line(S,[[g[0]-2.5,g[1]-6.4],[g[0]+2.5,g[1]-6.4]],2,2,C.red);S.map(['.b.','bbb','.b.'],{b:C.blue[2]},Math.round(g[0])-1,Math.round(g[1])-1,0)}
    if(arms)for(const g of arms){const a=at(g[2]||0,-2),e=at(g[0],g[1]);line(S,[a,[(a[0]+e[0])/2+1,(a[1]+e[1])/2+1.5],e],3.2,2.6,C.cap);bl(S,e[0],e[1],2.1,2.1,C.pink)}
  }
  function draw(p){
    const{x=0,y=0,prop=1,spin=0,key=0,pilot={},noPlane=0,bend=0}=p,S=pxSheet(W0,H0),cx=X0+x,cy=G0-HI-y,P=cam(p,cx,cy),roll=(p.roll||0)*R_,L=[],add=(d,f)=>L.push([d,f]);
    const Pd=q=>P(...q)[2],up=[P(12,9,0),P(12,17,0)],m=Math.atan2(up[1][0]-up[0][0],-(up[1][1]-up[0][1]))/R_;
    if(!noPlane){
      // wings, each in two halves so that the body goes between them
      const wing=(u0,u1,v,sp,e,top)=>{const z0=e<0?-sp:0,z1=e<0?0:sp,o=P(u0,v,z0),a=P(u1,v,z0),b=P(u0,v,z1),f=(s,t,D)=>{const z=mix(z0,z1,t),az=Math.abs(z)/sp,rib=mod(z+100,6.5)<.9,edge=s<.16,over=D>0;const R=over?(az>.86?C.red:az>.74?C.cream:C.gold):C.cream;if(over&&top&&e>0){const X=(s-.52)*(u1-u0),Z=(z-sp*.45);if(Math.hypot(X,Z*1.1)<4.6)return Math.hypot(X,Z*1.1)<2?C.red[2]:Math.hypot(X,Z*1.1)<3.4?C.cream[3]:C.blue[1]}return R[edge?3:rib?1:s>.86?1:over?2:s<.5?1:2]};
        add(Pd([(u0+u1)/2,v,(z0+z1)/2]),()=>{sheet(S,o,a,b,f,1);line(S,[P(u0,v,z0),P(u0,v,z1)].map(q=>q.slice(0,2)),2.8,2.8,C.gold,0,(t,d,k)=>{const az=Math.abs(mix(z0,z1,t))/sp;return(az>.86?C.red:az>.74?C.cream:C.gold)[Math.min(3,k+1)]})})};
      for(const e of[-1,1]){wing(-19,-5,19,24,e,1);wing(-14,-1,-6,20,e,0)}
      const rod=(a,b,w,R,d)=>add(d==null?(Pd(a)+Pd(b))/2:d,()=>line(S,[P(...a).slice(0,2),P(...b).slice(0,2)],w,w,R,w>1.5?1:0));
      for(const e of[-1,1]){const R=e<0?[C.cap[0],C.cap[0],C.cap[1],C.cap[1]]:C.cap;rod([-16,18.4,e*17],[-11.5,-5.4,e*15],1.7,R);rod([-8,18.4,e*17],[-4,-5.4,e*15],1.7,R);rod([-14,18,e*4.5],[-12,6,e*4.5],1.5,C.steel);rod([-8,18,e*4.5],[-3,6,e*4.5],1.5,C.steel)}
      // wheels
      for(const e of[-1,1]){rod([-9,-6,e*4],[-11,-13,e*7],2,C.steel);add(Pd([-11,-14,e*8.5]),()=>{const q=P(-11,-14,e*8.5);ball(S,q[0],q[1],5.8,5.8,C.dark,1,(i,j,k,d)=>d<.28?C.red[k]:C.dark[k])})}
      // the tail
      add(Pd([28,2,-6]),()=>sheet(S,P(23,2.5,-11),P(33,2.5,-11),P(23,2.5,0),(s,t,D)=>C.gold[s<.2?3:D>0?2:1]));add(Pd([28,2,6]),()=>sheet(S,P(23,2.5,0),P(33,2.5,0),P(23,2.5,11),(s,t,D)=>t>.72?C.red[s<.2?3:2]:C.gold[s<.2?3:D>0?2:1]));
      add(.4,()=>poly(S,[[22,3],[29,14],[33.5,14],[35,3]].map(([u,v])=>P(u,v+bend*(u>28?1:0),0)),(X,Y)=>{const a=P(28,8,0),d=Math.hypot(X-a[0]-1,Y-a[1]);return d<3.2?C.gold[2]:X<a[0]-1?C.blue[3]:C.blue[2]}));
      // the body: one tube of tin, printed all round, seams, rivets and a line for speed
      const A=P(-13,0,0),B=P(34,1.4,0),nose=P(-19,0,0);
      add(0,()=>{line(S,[A.slice(0,2),B.slice(0,2)],t=>K*(t<.5?16-t*2:15-(t-.5)*20),0,C.blue,1,(t,d,k)=>{const b=Math.asin(Math.max(-1,Math.min(1,d)))-roll,s=Math.sin(b),f=Math.cos(b),u=-13+47*t;if(Math.abs(u-1)<.4||Math.abs(u-24)<.4)return C.blue[Math.max(0,k-1)];if(s>.02&&s<.4&&u>-12)return s<.12||s>.32?C.gold[k]:C.cream[k];if(s>.78)return C.cream[k];if(mod(u,4)<.7&&s>-.32&&s<-.18)return C.blue[3];return C.blue[k]})});
      add(Pd([-16,0,0])+1.2,()=>{line(S,[nose.slice(0,2),P(-12,0,0).slice(0,2)],18*K,17.4*K,C.red,1,(t,d,k)=>{const b=Math.asin(Math.max(-1,Math.min(1,d)))-roll,s=Math.sin(b);return s>.12&&s<.6&&t>.12?(s<.2||s>.52||mod(t*7+.3,2)<.5?INK:'#ffffff'):t>.86?C.gold[k]:C.red[k]});
        const o=P(-19,-8.6,-8.6),a=P(-19,8.6,-8.6),b=P(-19,-8.6,8.6);sheet(S,o,a,b,(s,t)=>{const v=(s-.5)*2,z=(t-.5)*2,r=Math.hypot(v,z);return r>1?null:r>.78?C.red[v+(-z)*.4>.2?3:1]:mod(Math.atan2(v,z)/6.283*7,1)<.5&&r>.34?C.steel[v>0?2:1]:C.dark[0]},1)});
      // the propeller: a shimmer when it runs, two honest blades when it does not
      add(Pd([-22,0,0])+3,()=>{const R=14.5,q=P(-22,0,0);if(prop>=1){const l=[];for(let i=0;i<150;i++){const a=i/150*6.283,ar=mod(a-spin,Math.PI);for(const r of[1,.93,.8,.66,.5,.36])if(ar<.5&&(r<1||i%2)||(r>.9&&i%2)||(r===.66&&i%5===0)){const c=P(-22,Math.sin(a)*R*r,Math.cos(a)*R*r);l.push([c[0],c[1],ar<.5?(ar<.22?'#ffffff':C.steel[2]):r===1?C.steel[1]:C.steel[2]])}}S.part(l,0)}
        else for(const e of[0,Math.PI]){const t=[.1,.45,.75,1].map(r=>P(-22,Math.sin(spin+e)*R*r,Math.cos(spin+e)*R*r).slice(0,2));line(S,t,t=>2.4+Math.sin(t*3)*3.4,0,C.gold,1,(t,d,k)=>t>.84?C.red[k]:C.cap[Math.min(3,k+1)])}
        ball(S,q[0]-.5,q[1],4.2,4.2,C.gold)});
      // the key in its back, going round and round and down
      add(Pd([22,1,8]),()=>{const a=P(21,1,6),b=P(21,1,10);line(S,[a.slice(0,2),b.slice(0,2)],2.4,2.4,C.steel);const kc=Math.cos(key),ks=Math.sin(key),l=[];for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){const u=Math.abs(i*kc+j*ks),v=Math.abs(-i*ks+j*kc),w=u<2?1.8:u<8?1.8+(u-2)*.42:4.4*Math.sqrt(Math.max(0,1-((u-8)/2.6)**2));if(v>w||u>10.6)continue;const z=-(i*.5+j*.85);l.push([b[0]+i,b[1]+j,Math.hypot(u-7,v)<1.7?C.blue[0]:C.gold[z>4?3:z>-3?2:1]])}S.part(l,1)});
      add(Pd([12,7,0]),()=>{const q=[8,18].map(u=>P(u,6.2,0).slice(0,2));line(S,q,5.4,5.4,C.cap)})}
    const o=pilot.out||[0,0];if(!pilot.none)add(Pd([12,11,0])+.5+(o[0]||o[1]?40:0),()=>{const q=P(12.5,10.5,0);mouse(S,q[0]+o[0],q[1]-o[1],o[2]!=null?o[2]:m,{t:spin,...pilot})});
    L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();return S.done();
  }
  // a list of [pose, ticks]: every picture gets the propeller and the key a bit further round
  const RUN=(l,o)=>{let n=0;return l.map(([q,k])=>{n+=k;return[{rise:8,spin:n*1.15,key:-n*.21,...o,...q},k]})};
  const FLY=(l,pilot,o)=>l.map(([dx,rise,a,n=1,q])=>[{dx,rise,a,pilot,...o,...q},n]);
  // looking at the map: the map goes round first, and the plane goes round after it
  const MAP=(m,q)=>({map:m,eyes:'open',look:[-1,1],...q});
  const TURN=[5,12,20,29,38,47,57,67,77,87,97,107,117,127,137,146,155,164,172],SLOW=[6,14,23,32,40,48,55,62,69,76,83,90,97,105,113,121,129,137,146,155,164,173];
  const FALL=[[6,8,4],[6,6,8],[8,3,16],[12,0,24],[17,-3,22],[22,-5,12],[26,-6,2],[30,-3,-4],[34,-6,0],[40,-6,0],[49,-6,0],[60,-6,0],[73,-6,0],[88,-6,0],[104,-6,0]],JUMP=[[6,10],[7,13],[8,11],[9,5],[10,-1],[11,-6],[12,-5]],CH=[0,0,.05,.35,.8,1.2,1];
  const M=MONSTERS.biplane={draw,w:W0,h:H0,x:X0,g:G0,land:18,gone:66,moves:{
    // far off over the roofs a very small aeroplane is showing off. Then it is not far off
    arrive:RUN([[{dx:170},26],...FLY([[92,22,-12],[60,14,-9],[28,5,-3],[0,1,8],[-20,3,24]],{eyes:'happy',wind:1}),...FLY([[-31,8,35],[-35,11,39,2],[-35,12,37,2],[-29,12,28],[-20,11,18],[-10,10,4],[-3,8,-9],[1,6,-12],[3,8,-3],[2,11,9],[0,12,12],[-2,11,4],[-2,8,-7],[0,7,-6]],{wind:-1}),
      [{pilot:{wind:-1,arms:[[-6,6,-3],[-2,9,2]]}},2],[{a:3,pilot:{wind:.2,eyes:'wide',arms:[[-9,1,-3],[-4,-2,2]]}},2],[{pilot:{eyes:'wide',ear:1}},3],[{rise:9,pilot:{eyes:'shut'}},1],[{rise:9,pilot:{eyes:'happy',arms:[[-3,9,-2]]}},4],[{pilot:{}},1]]),
    idle:RUN([...[8,9,10,9,8].map(r=>[{rise:r},2]),[{pilot:MAP(0)},2],[{pilot:MAP(0,{look:[0,1]})},2],[{pilot:MAP(0,{look:[-1,0]})},2],[{pilot:MAP(50)},1],[{pilot:MAP(110)},1],[{pilot:MAP(180)},2],[{pilot:MAP(180,{look:[0,1]})},2],...SLOW.map(r=>[{roll:r,pilot:MAP(180)},1]),[{roll:180,pilot:MAP(180)},1],[{roll:180,rise:9,pilot:MAP(180,{eyes:'happy'})},3],[{roll:180,pilot:MAP(180,{eyes:'happy'})},3],[{roll:180,pilot:{eyes:'open',look:[0,-1]}},2],[{roll:180,pilot:{eyes:'wide',ear:1}},3],
      ...TURN.map(r=>[{roll:180+r,pilot:{eyes:'wide'}},1]),[{rise:8,pilot:{eyes:'wide'}},2],[{rise:8,pilot:{eyes:'shut'}},1],[{rise:8},2]]),
    // back, and down, and up, and over; and at the very top of the loop, upside down, nose to nose with the student, it lets go of the flour
    attack:RUN([...FLY([[3,9,6],[7,10,13,2],[8,10,16,3]],{eyes:'sly',bag:[-9,1],arms:[[-9,1]]}),...FLY([[-6,4,-10],[-29,-1,-5],[-55,-2,13],[-80,3,42],[-98,14,82],[-103,25,128],[-97,31,166]],{eyes:'sly',bag:[-9,1],arms:[[-9,1]]}),[{dx:-93,rise:31,a:180,pilot:{eyes:'open',wind:.5,bag:[-9,1],arms:[[-9,1]]}},2],[{dx:-93,rise:32,a:180,pilot:{eyes:'happy',wind:.5,bag:[-8,8],arms:[[-8,8]]}},2],
      [{dx:-93,rise:32,a:180,pilot:{eyes:'happy',wind:.5,arms:[[-9,9]]}},3],[{dx:-92,rise:33,a:184,pilot:{eyes:'happy',mouth:1,wind:.5}},2],...FLY([[-83,31,206],[-66,25,238],[-54,13,276],[-55,3,314],[-63,0,344],[-61,3,372],[-49,8,384],[-34,10,383],[-20,10,378],[-9,9,371],[-2,8,365]],{eyes:'happy'}),[{rise:9,a:0,pilot:{eyes:'happy',arms:[[-3,9,-2]]}},4],[{rise:8,pilot:{}},2]]),
    hurt:RUN([[{dx:9,rise:13,a:28,roll:34,pilot:{out:[5,12,24],eyes:'x',wind:.4,legs:1}},2],[{dx:14,rise:7,a:-14,roll:-24,pilot:{out:[8,15,-28],eyes:'x',wind:.3,legs:1}},4],[{dx:9,rise:6,a:-8,roll:-8,pilot:{out:[3,6,-8],eyes:'wide',legs:1}},1],[{dx:4,rise:9,a:8,pilot:{eyes:'wide'}},2],[{dx:1,rise:9,a:2,pilot:{eyes:'wide'}},1],[{pilot:{}},1]]),
    // the spring runs down. Tick. Tick. For a while nothing falls at all, because nobody has looked down
    escape:RUN([[{dx:9,rise:13,a:28,roll:34,pilot:{out:[5,12,24],eyes:'x',wind:.4,legs:1}},2],[{dx:14,rise:7,a:-14,roll:-24,pilot:{out:[8,15,-28],eyes:'x',wind:.3,legs:1}},3],...[0,1.9,3.5,4.8,5.7,6.3,6.65,6.8].map((w,i)=>[{dx:12-Math.round(i*.8),rise:8+(i%2),a:[6,-5,4,-3,2,-1,0,0][i],prop:0,spin:w,key:-w*.3,pilot:{eyes:'wide',wind:Math.max(0,.7-i*.1),t:i}},i<5?1:2]),
      ...[[{eyes:'open',look:[-2,0]},5],[{eyes:'open',look:[1,0],up:1},5],[{look:[0,1],up:1,ear:-2},3],[{look:[1,0],up:1,ear:-2,arms:[[-8,12,-4],[9,12,4]]},2]].map(([q,n])=>[{dx:6,prop:0,spin:6.8,key:-2,pilot:{wind:0,t:0,...q}},n]),
      ...Array.from({length:31},(_,t)=>{const m=t<7?JUMP[t]:[12+(t-6)*.15+Math.max(0,t-15)**2*.27,-5-(t-6)*.7+Math.sin(t*.7)*1.2],P=FALL[t],pilot={up:1,look:t<6?[0,1]:t<13?[1,1]:t<24?[-1,0]:[1,0],wind:t<5?.5:.15,legs:t<14?.3:1.2,chute:CH[t]==null?1:CH[t],t:t*.9,arms:t<12||t>24?[[-8,12,-4],[9,12,4]]:[[-12,5+(t%4>1?5:0),-4],[9,12,4]]};
        return P?[{dx:P[0],rise:P[1],a:P[2],prop:0,spin:6.8,key:-2,pilot:{...pilot,out:[m[0]-P[0],m[1]+8-P[1],t<6?8:Math.sin(t*.7)*9]}},1]:[{noPlane:1,dx:Math.round(m[0]),rise:Math.round(m[1]+8),pilot:{...pilot,out:[0,0,Math.sin(t*.7)*9]}},1]}),[{dx:200,noPlane:1},2]]),
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,W=['#a9a2d4','#d6d3f2','#f6f4ff','#ffffff'];
    const at=(t,u,v=0,z=0)=>{let n=t;if(t<0)return null;for(const[q,l]of M.moves[mv]){if(n<l){const c=cam(q,x+(q.dx||0),G-HI-(q.rise||0)+2)(u,v,z);return q.noPlane?null:c}n-=l}return null};
    // smoke: small round puffs that swell, then come apart
    const smoke=(t,X,Y,r0,life,seed)=>{if(t<0||t>life)return;const r=r0*(.7+Math.min(1,t/6)*.6),e=t/life;for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=(i*i+j*j)/(r*r);if(d>1)continue;if(e>.45&&fxRand((i+20)*9+j+seed*5,seed)<(e-.45)*1.9)continue;p(X+i,Y-t*.12+j,W[j*.8+i*.5<-r*.35?3:j+i*.5>r*.55?0:j>0?1:2])}};
    // the very small aeroplane
    const tiny=t=>{if(t<8)return[7+t*10.8,29+Math.sin(t*.8)*2,0];if(t<17){const a=(t-8)/9*6.283;return[93.5+Math.sin(a)*14,15.5+13.5*Math.cos(a),-a]}return[93.5+(t-17)*13.5,29-(t-17)*.5,0]};
    if(mv==='arrive'){for(let t=0;t<Math.min(k,25);t+=.34){const[X,Y]=tiny(t);if(X<204)smoke(k-t-.6,X-5,Y,1.7,30,Math.round(t*9))}
      if(k<25){const[X,Y,a]=tiny(k),c=Math.cos(a),s=Math.sin(a);for(const[i,j,q]of[[-4,-2,1],[-4,-1,1],[-3,-1,1],[-3,0,1],[-2,0,1],[-1,0,1],[0,0,1],[1,0,1],[2,0,0],[3,0,0],[-1,-3,2],[0,-3,2],[1,-3,2],[2,-3,2],[-1,2,2],[0,2,2],[1,2,2],[-1,-1,3],[4,-1+k%2*2,4],[4,0,4]])for(const d of[0,.5])p(X+i*c-j*s+d,Y+i*s+j*c+d,[C.red[1],C.blue[2],C.gold[2],C.fur[2],'#ffffff'][q])}
      for(let i=0;i<4;i++){const q=at(k-i,34);if(q&&k>25&&k<33)for(let j=0;j<3;j++)for(let n=0;n<9+i*4;n++)if(n%4<3-i*.6)p(q[0]+n+i*6,q[1]-14+j*13+i,'#ffffff')}
      if(k>=31&&k<38)for(let i=0;i<5;i++){const q=at(k,-24,-9+i*4.5);if(q)for(let n=0;n<5;n++)p(q[0]-4-((k*3+n*1.4+i*4)%11),q[1]+n*.3,W[n%2?2:3])}
      const q=at(k,8,26);if(q&&k>=36&&k<46)for(let i=0;i<3;i++){const a=k*.8+i*2.1;for(const[u,v]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])p(q[0]+Math.cos(a)*10+u,q[1]+Math.sin(a)*3+v,C.gold[u||v?2:3])}glint(p,k-54,x+13,G-HI-36,4,FX_C.gold)}
    if(mv==='idle'){const c=k%LOOP,t=c-DROP;for(let i=0;i<2;i++)if((c+i*9)%18<6){const q=at(c,36,1);if(q)smoke((c+i*9)%18,q[0]+3+((c+i*9)%18)*1.6,q[1]-1,1.4,7,i+3)}
      if(t>=0&&t<24){const X=x+10+Math.sin(t*.55)*9,Y=Math.min(G+1,G-34+t*1.7),f=Math.cos(t*.55);if(t<20||t%2)for(let j=-3;j<=3;j++)for(let i=-6;i<=6;i++)p(X+i,Y+j*.8+i*f*.35,Math.abs(i)===6||Math.abs(j)===3?INK:i%4===0?C.cream[1]:C.cream[f>0?3:2])} // there goes the map
      if(c>=DROP+1&&c<DROP+6)for(const e of[-1,1])for(let i=0;i<3;i++)p(x+15+e*(12+i),G-12+i*.5,'#ffffff')}
    if(mv==='attack'){for(let t=1;t<7;t+=.5){const q=at(Math.floor(t),36);if(q)smoke(k-t,q[0]+(k-t)*2.2,q[1]+Math.sin(t*9)*3,3,9,Math.round(t*7))}
      for(let t=7;t<Math.min(k,31);t+=.34){const f=Math.floor(t),a=at(f,38),b=at(f+1,38);if(!a||!b||t>25)continue;const X=mix(a[0],b[0],t-f),Y=mix(a[1],b[1],t-f);if(X<H+56&&Y>G-46)continue;smoke(k-t-.5,X,Y,2.7,19,Math.round(t*11))}
      const q=at(k,-23,0);if(k>=1&&k<6&&q)glint(p,k-2,q[0]+30,q[1]-18,5,FX_C.ice);
      const s=k-18,X=H+35,Y=G-36;if(k===17){p(X,Y-9,W[2])}
      if(s>=-1&&s<1)for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)if(i*i+j*j<40)p(X+i,Y-7+(s+1)*5+j,i*i+j*j>30?INK:C.cream[j+i<-3?3:j+i>4?1:2]);
      // POF
      if(s>=0&&s<9)for(let i=0;i<7;i++){const a=i*.9+1,r=Math.min(s,5)*1.7;smoke(s*1.6+1,X+Math.cos(a)*r,Y+6+Math.sin(a)*r*.7,6.5,14,i+80)}
      star(p,s,X+2,Y-2,16,[W[1],W[2],'#ffffff','#ffffff']);if(s>=0&&s<20)for(let i=0;i<15;i++){const a=i/15*6.283,r=5+Math.min(s,7)*(2.2+fxRand(i,2)*1.1);smoke(s+2,X+Math.cos(a)*r*1.15,Y+8+Math.sin(a)*r*.72-(s>7?(s-7)*.3:0),4.4+fxRand(i,4)*2.2,19-fxRand(i,6)*5,i+30)}
      bits(p,s,X,Y,20,[W[1],W[2],'#ffffff','#ffffff'],{sp:3.4,seed:4});puff(p,s-3,X-14,G,6);puff(p,s-3,X+16,G,6);
      // white all over, and a cough or two
      if(s>=4&&s<30)for(let j=-3;j<=9;j++)for(let i=-13;i<=11;i++){const l=j<-Math.sqrt(Math.max(0,1-(i/12)**2))*4+1?0:1,d=fxRand((i+20)*13+j+7,3);if(!l||d>(j<4?.86:.42)-Math.max(0,s-18)*.075||(i/12.5)**2+((j-5)/9)**2>1)continue;p(X+i,Y+3+j,d<.3?W[1]:'#ffffff')}
      for(const c of[13,20])if(s>=c&&s<c+9)for(let i=0;i<3;i++)smoke(s-c,X+16+(s-c)*1.7+i*3,Y+15-i*2-(s-c)*.4,2.6,9,i+c);
      // the empty bag, a moment later
      if(s>=3&&s<20){const f=Math.sin(s*.6),Z=X+16+f*6,V=Math.min(G+1,Y-14+(s-3)*3);if(s<16||s%2)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)p(Z+i+j*f*.5,V+j,Math.abs(i)===3||Math.abs(j)===3?INK:i===0&&j===0?C.blue[2]:C.cream[i<0?3:2])}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){const t=k;for(let i=0;i<4;i++){const X=x-14+i*7+[-3.2,2.6,-1.6,3.6][i]*t,Y=Math.min(G+2,G-42-[4,5,6,3.4][i]*t+.42*t*t);if(t<20||t%2)for(const[a,b]of i%2?[[0,0],[1,0],[2,0],[1,1],[1,2]]:[[0,0],[1,0],[0,1],[1,1]])p(X+a,Y+b,C.steel[a+b?2:3])}bits(p,k,x-12,G-42,10,FX_C.gold,{sp:3,seed:12});for(let i=0;i<5;i++)smoke(k-1-i*.8,x-16+i*5,G-44-i*3,3.2,mv==='escape'?12:7,i+60)}
    if(mv==='escape'){for(let t=5;t<14;t+=2)for(let i=0;i<3;i++)smoke(k-t-i*.6,x-20-(k-t)*.9+i*4,G-42-(k-t)*1.3-i*2,3.2-i*.5,13,t*7+i); // it coughs
      const t0=CUT;if(k>=t0+1&&k<t0+5)for(const[a,b,c,d]of[[-24,-62,-3,-3],[-19,-66,-1,-4]])for(let i=0;i<4;i++)p(x+a+c*i*.6,G+b+d*i*.6,'#ffffff'); // ...tick
      if(k>=t0+11&&k<t0+14)for(let i=0;i<4;i++)for(const w of[0,1])p(x+36+w,G-78+i+(i===3?1:0),'#ffffff');
      const g=t0+15;star(p,k-g-5,x+26,G-76,8,FX_C.snow);for(let i=0;i<5;i++)if(k>=g+2&&k<g+6)for(let j=0;j<7;j++)if(j%3)p(x-24+i*15,G-66+(k-g)*7+j-i%2*8,W[2]);
      ring(p,k-g-6,x+26,G-1,8,34,FX_C.snow,.24);puff(p,k-g-6,x-2,G,8);puff(p,k-g-6,x+54,G,8,FX_C.snow,5);puff(p,k-g-8,x+30,G,6);
      for(let i=9;i<15;i++){puff(p,k-g-i,x+FALL[i][0]-22,G,5,FX_C.snow,i)}if(k>=g+7&&k<g+24){const a=x+8+Math.max(0,k-g-15)**2*2.4,b=Math.min(200,x+(FALL[Math.min(14,k-g)][0])-14);for(let i=a;i<b;i++)if(k<g+18||i%2){p(i,G+2,'#b9b4e0');p(i,G+3,'#ffffff')}}}
  }};
  const upTo=(l,f)=>{let t=0;for(const[q,n]of l){if(f(q))return t;t+=n}return t};
  const LOOP=upTo(M.moves.idle,()=>0),DROP=upTo(M.moves.idle,q=>q.roll===180&&!(q.pilot||{}).map),CUT=upTo(M.moves.escape,q=>q.pilot&&q.pilot.look&&q.pilot.look[0]===-2);
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:(h[1][0].dx||0)-4},18],...h.slice(2)];
}
