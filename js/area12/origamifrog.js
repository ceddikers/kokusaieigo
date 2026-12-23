'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Origami frog: folded in a hurry out of one sheet of green paper, white on the back. Everybody who meets it wants to press it, and then it has to jump.
// One fold behind never stays down. It is a little afraid that it could just as well have been something else.
{
  const C={g:['#0b4a3c','#14804a','#38b650','#92e65c','#d6ff9a'],w:['#8a93b4','#c6cfe4','#eef1fa','#ffffff'],red:['#8e1f34','#d63b46','#ff7a6a'],ink:'#161430',INK:['#14162a','#2b3048','#717c86','#fbf3e0']};
  const W=150,H=128,CX=76,GR=110,Z=Math.round,D=Math.PI/180,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,TAU=Math.PI*2;
  // fills a shape row by row: the same pixels as pxPoly, in a third of the time (a frog is forty small triangles)
  const poly=(S,pts,f,sep)=>{const o=[],xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),x0=Math.floor(Math.min(...xs)),x1=Math.max(...xs),y1=Math.max(...ys),fn=typeof f==='function';for(let b=Math.floor(Math.min(...ys));b<=y1;b++){const X=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[p,q]=pts[i],[r,s]=pts[j];if(q>b+.5!==s>b+.5)X.push((r-p)*(b+.5-q)/(s-q)+p)}if(!X.length)continue;X.sort((u,v)=>u-v);for(let n=0;n+1<X.length;n+=2)for(let a=Math.max(x0,Math.ceil(X[n]-.5));a+.5<X[n+1]&&a<=x1;a++)o.push([a,b,fn?f(a,b):f])}return S.part(o,sep)};
  const line=(S,a,b,c)=>{const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])))||1,o=[];for(let i=0;i<=n;i++)o.push([lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n),c]);S.part(o,0)};
  const ik=(a,b,l,m,s)=>{const d=Math.min(l+m-.1,Math.hypot(b[0]-a[0],b[1]-a[1])||.01),t=Math.atan2(b[1]-a[1],b[0]-a[0]),q=Math.acos(cl((l*l+d*d-m*m)/(2*l*d),-1,1));return[a[0]+Math.cos(t+s*q)*l,a[1]+Math.sin(t+s*q)*l]};
  // a folded strip of paper from a to b: a sharp lozenge with one side in the light and one in the shade
  const strip=(S,a,b,w,k,hi,lo,sep=1)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l,s=ny>0||ny===0&&nx>0?-1:1,m=[a[0]+dx*k,a[1]+dy*k],u=[m[0]+nx*w*s,m[1]+ny*w*s],v=[m[0]-nx*w*s,m[1]-ny*w*s];poly(S,[a,u,b,v],lo,sep);poly(S,[a,u,b],hi,0)};
  // an eye: a white paper diamond standing on the head, its upper corner folded over for a lid
  const LID={open:-4,calm:-1,smug:0,shut:4,wide:-9,back:-4,up:-5,hurt:-9,sad:-2};
  const PUP={open:[-2,0],calm:[-2,1],smug:[-2,1],wide:[-1,0],back:[3,0],up:[-1,-3],sad:[-2,2]};
  function eye(S,x,y,kind,r=7,far=0){const o=[],lid=LID[kind];x=Z(x);y=Z(y);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.abs(i)+Math.abs(j)>r)continue;let c=i+j<-2?C.w[3]:i+j<5?C.w[3]:C.w[1];const l=lid+(kind==='sad'?Math.abs(i)*.4*(i<0?1:-1):0);if(j<=l)c=C.g[(i<0?3:2)-far];if(j===Math.floor(l)+1&&lid>-9)c=C.ink;o.push([x+i,y+j,c])}S.part(o,1);
    if(kind==='shut')return;if(kind==='hurt'){for(let i=-3;i<=3;i++)S.part([[x+i,y+i,C.ink],[x+i,y-i,C.ink]],0);return}
    const[a,b]=PUP[kind],q=kind==='wide'?1:2,p=[];for(let j=-q;j<=q;j++)for(let i=-q+(q>1?1:0);i<=q-(q>1?1:0);i++)if(y+b+j>y+lid+1||lid<-8)p.push([x+a+i,y+b+j,C.ink]);S.part(p,0);if(q>1&&lid<0)S.part([[x+a-(q>1?1:0),y+b-1,'#ffffff']],0)}
  function frog(p){
    const{y=0,hx=9,hip=13,pitch=0,sq=1,foot=[19,0],toe=0,hand=[-20,0],eyes='calm',mouth='line',flap=0,throat=0,tongue=0,crease=0,fold=1,fly=0}=p,S=pxSheet(W,H),X=CX,G=GR-y,cs=Math.cos(pitch*D),sn=Math.sin(pitch*D),wd=1+(1-sq)*.35;
    // a point of the body, seen from the hip; the body tips about it
    const lo=q=>fly?q:[q[0],Math.min(G+1,q[1])],at=(a,b)=>{const u=a*wd,v=b*sq;return lo([X+hx+u*cs-v*sn,G-hip+u*sn+v*cs])},inv=(x,y)=>{const u=x-X-hx,v=y-G+hip;return[(u*cs+v*sn)/wd,(-u*sn+v*cs)/sq]};
    // printed paper: a small pattern of dots that belongs to the sheet, not to the screen
    const pap=(t,d=1)=>(x,y)=>{const[a,b]=inv(x,y),i=Z(a+60),j=Z(b+60);return d&&(j%6===0&&i%6===0||j%6===3&&i%6===3)?C.g[Math.min(4,t+1)]:C.g[t]};
    const N=at(-37,-9),F=at(-21,-24),F2=at(-11,-22),K=at(3,-20),RU=at(17,-6),T=at(20,3),B=at(1,7),Q=at(-22,7),M=at(-13,-3);
    const open=mouth==='open'?7:mouth==='gulp'?3:0,LN=at(-34,-6+open),shoulder=at(-13,3),hp=at(9,-2);
    // legs folded like a Z: thigh forward, shin back, foot forward
    const leg=(o,t)=>{const h=[hp[0]+o,hp[1]-1],f=[X+foot[0]+o,G-3-foot[1]],k=lo(ik(h,f,18,18,1)),a=toe*D,e=[f[0]-Math.cos(a)*19,f[1]+3-Math.sin(a)*19-(toe?0:.5)];
      strip(S,k,f,4,.35,o?C.w[0]:C.w[2],o?C.g[0]:C.g[1]);poly(S,[f,[f[0]+3,f[1]+3],e],o?C.g[1]:C.g[3],1);if(!o)line(S,[f[0]-3,f[1]+2],[lerp(f[0],e[0],.75),lerp(f[1]+2,e[1],.75)],C.g[2]);
      strip(S,h,k,7,.3,t?C.g[3]:C.g[1],t?C.g[1]:C.g[0]);if(t)line(S,h,k,C.g[4])};
    const arm=(o,t)=>{const s=[shoulder[0]+o,shoulder[1]-3],f=[X+hand[0]+o,G-hand[1]],w=[f[0]+3,f[1]-2];strip(S,s,w,4.4,.35,C.g[t?3:1],C.g[t?1:0]);poly(S,[[f[0]+3,f[1]-5],[f[0]+6,f[1]+1],[f[0]-9,f[1]+1]],t?C.g[3]:C.g[1],1);if(t)line(S,[f[0]+3,f[1]-4],[f[0]+3,f[1]],C.g[1])};
    leg(5,0);arm(7,0);
    // the corner that will not stay down: it is the white back of the sheet you see
    if(flap>0){const a=(8+flap*120)*D,c=at(7,-16),e=[c[0]+Math.cos(-a+pitch*D+.6)*17,c[1]+Math.sin(-a+pitch*D+.6)*17];poly(S,[K,e,RU],C.w[1],1);poly(S,[K,e,[lerp(K[0],RU[0],.45),lerp(K[1],RU[1],.45)]],C.w[3],0)}
    // the body, facet by facet
    poly(S,[M,B,Q],C.w[1],1);if(throat>0){const c=at(-22,8+throat*2),r=6+throat*8;poly(S,[[c[0]-r,c[1]-2],[c[0],c[1]-r*.8],[c[0]+r,c[1]-2],[c[0],c[1]+r*.72]],C.w[1],1);poly(S,[[c[0]-r,c[1]-2],[c[0],c[1]-r*.8],[c[0]-1,c[1]+r*.72]],C.w[3],0);line(S,[c[0]-1,c[1]-r*.7],[c[0]-1,c[1]+r*.6],C.w[2])}
    poly(S,[M,Q,LN],C.w[2],1);poly(S,[M,at(-24,1+open*.7),LN],C.w[3],0);if(open){poly(S,[N,M,LN],C.red[0],1);poly(S,[at(-29,-5+open*.6),M,LN],C.red[1],0)}
    poly(S,[K,RU,T,B],pap(1),1);poly(S,[K,RU,at(4,2)],pap(2),0);poly(S,[F2,K,B,M],pap(1),1);poly(S,[F2,K,M],pap(2),0);poly(S,[K,at(4,2),B],C.g[0],0);
    poly(S,[F,F2,M],pap(2,0),1);poly(S,[N,F,M],pap(3),1);line(S,F,M,C.g[4]);line(S,K,at(4,2),C.g[3]);line(S,F2,K,C.g[3]);line(S,K,RU,C.g[3]);line(S,N,F,C.g[4]);
    if(tongue>0){const m=at(-30,-3),l=tongue*30;for(let i=0;i<6;i++){const a=m[0]-i*l/6,b=m[0]-(i+1)*l/6,z=i%2?3:-2;poly(S,[[a,m[1]-2+z],[b,m[1]-2-z],[b,m[1]+2-z],[a,m[1]+2+z]],C.red[i%2?1:2],i?0:1)}}
    if(!open){line(S,N,M,C.ink);if(mouth==='smile'){const e=at(-10,-7);line(S,M,e,C.ink)}if(mouth==='sad'){const e=at(-11,2);line(S,M,e,C.ink)}}
    {const n=at(-32,-12);S.part([[n[0],n[1],C.g[1]],[n[0]+3,n[1]-1,C.g[1]]])}
    if(crease)for(const[a,b,c,d]of[[-24,-17,-19,-12],[-19,-12,-24,-8],[-6,-16,-1,-10],[-1,-10,-6,-5],[8,-12,12,-6],[-16,-20,-12,-15]])line(S,at(a,b),at(c,d),C.g[4]);
    {const e=at(-23,-28),f=at(-11,-27);eye(S,f[0]+1,f[1]+1,eyes,6,1);eye(S,e[0],e[1],eyes,7)}
    arm(0,1);leg(0,1);if(!fly)for(let r=GR+2;r<H;r++)S.g[r].fill(null);return S.done()}
  // the open sheet: q = its four corners; creases stay in paper for ever. side 0 is green, 1 is white. face: the frog is still in there
  function sheet(p){const{y=0,q=[[-22,-44],[22,-44],[22,0],[-22,0]],side=0,mark=1,face=null,bend=0}=p,S=pxSheet(W,H),G=GR-y,o=[],n=74,R=side?[C.w[1],C.w[2],C.w[3],C.w[3]]:[C.g[1],C.g[2],C.g[2],C.g[3]];
    const at=(u,v)=>{const a=lerp(q[0][0],q[1][0],u),b=lerp(q[3][0],q[2][0],u),c=lerp(q[0][1],q[1][1],u),d=lerp(q[3][1],q[2][1],u);return[CX+lerp(a,b,v),G+lerp(c,d,v)+Math.sin(u*Math.PI)*bend+Math.sin((u+v)*5)*bend*.2]};
    for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/n,a=u*2%1,b=v*2%1,k=(u<.5?0:1)+(v<.5?0:1),d=(u<.5)===(v<.5)?a>b:a+b>1,e=Math.min(Math.abs(u-.5),Math.abs(v-.5),Math.abs(u-v)*.7,Math.abs(u+v-1)*.7,Math.abs(Math.abs(u-.5)+Math.abs(v-.5)-.5)*.7);let c=mark?R[cl((d?2:1)+(k===0?1:k===2?-1:0),0,3)]:R[2];
      if(mark&&e<.013)c=side?C.w[0]:C.g[4];else if(!side&&i%9===4&&j%9===4)c=C.g[4];if(u<.03||v<.03||u>.97||v>.97)c=side?C.g[2]:C.w[3];o.push([...at(u,v),c])}S.part(o,0);
    if(face){const a=at(.34,.4),b=at(.64,.4),m=at(.48,.7);eye(S,a[0],a[1],face,7);eye(S,b[0],b[1],face,7);S.map(['.kkkkk.','k.....k'],{k:C.ink},Z(m[0]-3),Z(m[1]))}return S.done()}
  // half-way: folded once (a big triangle), then again
  function half(p){const{y=0,w=30,h=26,step=1,eyes=null,tip=0}=p,S=pxSheet(W,H),G=GR-y,X=CX;
    poly(S,[[X-w,G],[X+tip,G-h],[X+w,G]],C.g[1],1);poly(S,[[X-w,G],[X+tip,G-h],[X,G]],(a,b)=>(Z(a)%6===0&&Z(b)%6===0)?C.g[4]:C.g[3],0);line(S,[X+tip,G-h],[X,G],C.g[4]);line(S,[X-w,G],[X+w,G],C.w[3]);line(S,[X-w+2,G-1],[X+w-2,G-1],C.w[2]);
    if(step>1){poly(S,[[X-w*.55,G-h*.42],[X-w*1.05,G-h*.9],[X-w*.1,G-h*.62]],C.w[3],1);poly(S,[[X+w*.55,G-h*.42],[X+w*1.02,G-h*.95],[X+w*.12,G-h*.62]],C.w[1],1);poly(S,[[X-w*.5,G],[X,G-h*.5],[X+w*.5,G]],C.w[2],1);line(S,[X,G-h*.5],[X,G],C.w[0])}
    if(eyes){eye(S,X-6,G-h*.55-6,eyes,7);eye(S,X+8,G-h*.55-6,eyes,7)}return S.done()}
  // it folded itself in a panic, and got it wrong
  function crane(p){const{y=0,wing=30,eyes='wide',look=0,tail=0,leg=0}=p,S=pxSheet(W,H),G=GR-y,X=CX+4,B=G-20,wg=(o,t)=>{const a=-wing*D,s=[X-4+o,B-4],e=[X+(o?-6:12)+Math.cos(a)*9*(o?-1:1),B-4+Math.sin(a)*(o?35:39)];poly(S,[[s[0]-9,s[1]+2],e,[s[0]+15,s[1]+3]],C.g[t?1:0],1);poly(S,[[s[0]-9,s[1]+2],e,[s[0]+2,s[1]+4]],(x,y)=>t&&Z(x)%6===0&&Z(y)%6===0?C.g[4]:C.g[t?3:1],0);if(t)line(S,[s[0]+2,s[1]+3],e,C.g[4])};
    wg(6,0);strip(S,[X+8,B+2],[X+33,B-21+tail],4,.25,C.w[3],C.w[1]);
    poly(S,[[X-15,B-3],[X+14,B-3],[X+6,B+13],[X-6,B+13]],C.g[1],1);poly(S,[[X-15,B-3],[X,B-3],[X-1,B+13],[X-6,B+13]],C.g[2],0);poly(S,[[X-9,B+13],[X+7,B+13],[X,B+20]],C.w[1],1);
    const n=[X-26+look,B-27+look*.4];strip(S,[X-8,B+3],n,5,.25,C.g[3],C.g[1]);poly(S,[[n[0]+4,n[1]+4],[n[0]-1,n[1]-2],[n[0]-15,n[1]+8]],C.g[3],1);line(S,[n[0]-13,n[1]+7],[n[0]+2,n[1]+3],C.ink);
    eye(S,n[0]+7,n[1]-2,eyes,6,1);eye(S,n[0]-1,n[1]-4,eyes,7);wg(0,1);return S.done()}
  const draw=p=>p.mode==='sheet'?sheet(p):p.mode==='half'?half(p):p.mode==='crane'?crane(p):frog(p);
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,y:0,hx:9,hip:13,pitch:4,sq:1,foot:[21,0],toe:0,hand:[-24,0],eyes:'calm',mouth:'line',flap:0,throat:0,tongue:0,crease:0,mode:'frog'},SNAP='eyes mouth mode crease'.split(' ');
  const track=(keys,from0=B0)=>{const out=[];let last=from0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const s=f?q(k,(k+1)/n):q,to=s.mode&&s.mode!=='frog'?{dx:0,rise:0,...s}:{...B0,...s},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)||!(j in from)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);o.rise=Z(o.rise);last=o;out.push([o,1])}}return out};
  const FLAT={hip:5,sq:.42,pitch:0,foot:[24,0],hand:[-27,0]},FLY={hip:14,hand:[-36,12],foot:[40,-14],toe:-158,hx:2,fly:1},TUCK={hip:16,hand:[-16,5],foot:[16,1],fly:1};
  const LAND=19,ON=-103,HEAD=31; // on top of the student
  const M=MONSTERS.origamifrog={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:62,moves:{
    // one sheet of paper comes swinging down out of the sky, lies there, and folds itself: one, two, three, frog
    arrive:track([[(k,u)=>{const s=Math.sin(k*.52),t=Math.cos(k*.52)*9;return{mode:'sheet',mark:0,dx:s*24*(1-u*.7),rise:92*(1-u)**1.1,side:s*Math.cos(k*.52)>0?1:0,bend:-s*5,q:[[-20+t*.4,-15-t],[24+t*.4,-15+t],[20-t*.4,-2+t],[-24-t*.4,-2-t]]}},17],[{mode:'sheet',mark:0,side:1,bend:0,q:[[-17,-10],[23,-10],[17,0],[-24,0]]},4],
      [{mode:'half',w:29,h:14,tip:8},1],[{mode:'half',w:29,h:27},5],[{mode:'half',w:25,h:30,step:2},1],[{mode:'half',w:23,h:26,step:2},5],[{...FLAT,eyes:'shut'},3],[{y:13,...TUCK,pitch:12,eyes:'wide',mouth:'open',hip:19,flap:.5},3,1],[{hip:8,sq:.8,pitch:0,eyes:'shut',flap:.3},2,1],[{eyes:'open',mouth:'smile'},5,3,'back']]),
    // the fold behind comes up. He knows. He does not look. He looks. He stamps on it
    idle:track([[k=>({throat:k<6?0:k<12?(k%6<3?.8:.25):0,eyes:k>5&&k<12?'shut':'calm',hip:k>5&&k<12?13.6:13}),16],[(k,u)=>({flap:u*.35,eyes:'calm'}),5],[{flap:.4,eyes:'open'},4,1],[(k,u)=>({flap:.4+u*.6,eyes:'open',hip:13}),6],[{flap:1,eyes:'back',mouth:'sad',pitch:5},8,1],[{flap:1.08,eyes:'back',mouth:'sad',pitch:-2,hip:14,foot:[21,13],toe:24},4,3],[{flap:.05,eyes:'shut',mouth:'line',pitch:4,hip:11,sq:.94,foot:[18,9],toe:14},2,2],[{flap:.0,eyes:'shut',pitch:3,hip:11,sq:.96,foot:[18,8],toe:12},4,1],[{eyes:'smug',mouth:'smile',pitch:6},10,3],[{},4,3]]),
    // somebody's finger comes, presses, and slips off
    attack:track([[{eyes:'up',mouth:'line',pitch:0},4,2],[{eyes:'up',mouth:'gulp',pitch:7,hip:11},2,1],[(k,u)=>({pitch:16+u*9,hip:6-u*2,sq:.62-u*.08,foot:[24,0],hand:[-22,0],eyes:k<3?'wide':'shut',mouth:'sad',hx:10+(k>3?k%2:0)}),7,2],
      [{...FLY,pitch:42,rise:14,dx:-14,eyes:'wide',mouth:'open'},1],[{...FLY,pitch:26,rise:34,dx:-40,eyes:'wide',mouth:'open'},1],[{...FLY,pitch:8,rise:49,dx:-64,eyes:'wide',mouth:'open'},1],[{...TUCK,pitch:-12,rise:53,dx:-83,eyes:'wide',mouth:'open'},1],[{...FLY,hand:[-24,4],pitch:-26,rise:45,dx:-97,eyes:'wide',mouth:'open'},1],[{...FLAT,dx:ON,rise:HEAD+4,eyes:'hurt',mouth:'open',hand:[-31,-4],foot:[27,-4]},1],
      [{...FLAT,sq:.36,dx:ON,rise:HEAD,eyes:'hurt'},2,1],[{...FLAT,sq:.5,hip:7,dx:ON,rise:HEAD,eyes:'smug',mouth:'smile'},6,2],[{hip:9,sq:.8,dx:ON,rise:HEAD,eyes:'back'},2],[{...TUCK,pitch:-8,dx:-78,rise:50,eyes:'open'},2],[{...TUCK,pitch:2,dx:-52,rise:24,eyes:'open'},2],[{hip:8,sq:.75,dx:-40,eyes:'shut'},2,1],[{...TUCK,pitch:4,dx:-20,rise:20,eyes:'open'},2],[{hip:8,sq:.75,dx:0,eyes:'shut'},2,1],[{eyes:'smug',mouth:'smile'},4,3]]),
    hurt:track([[{dx:7,rise:6,hip:16,pitch:34,hand:[-33,24],foot:[31,1],toe:-20,eyes:'hurt',mouth:'open',flap:1.1,crease:1},2],[{dx:11,hip:13,pitch:18,hand:[-28,13],foot:[25,0],eyes:'hurt',mouth:'sad',flap:.9,crease:1},4,1],[{dx:6,hip:8,sq:.76,pitch:-4,eyes:'sad',mouth:'sad',flap:.5,crease:1},3,1],[{dx:1,eyes:'back',flap:.15},2,1]]),
    // all the folds go. Quickly, quickly, before anybody sees: left over right, corner to corner, and... oh
    escape:track([[{dx:7,rise:6,hip:16,pitch:34,hand:[-33,24],foot:[31,1],toe:-20,eyes:'hurt',mouth:'open',flap:1.1,crease:1},3],[{dx:11,hip:13,pitch:18,hand:[-28,13],foot:[25,0],eyes:'hurt',mouth:'sad',flap:1.2,crease:1},3,1],[{mode:'sheet',dx:11,y:6,q:[[-26,-46],[25,-50],[28,2],[-23,4]],face:'hurt'},2],[{mode:'sheet',dx:11,q:[[-23,-46],[23,-46],[23,0],[-23,0]],face:'wide'},9],[{mode:'sheet',dx:11,q:[[-22,-46],[24,-46],[23,0],[-23,0]],face:'back'},4],[{mode:'sheet',dx:11,q:[[-24,-46],[22,-46],[23,0],[-23,0]],face:'open'},4],
      [{mode:'half',dx:11,w:30,h:28,eyes:'shut'},3],[{mode:'half',dx:11,w:20,h:36,tip:5,eyes:'shut'},2],[{mode:'half',dx:11,w:26,h:22,step:2,eyes:'shut'},3],[{mode:'half',dx:11,w:16,h:38,step:2,tip:-4,eyes:'shut'},2],[{mode:'crane',dx:11,y:9,wing:80,eyes:'shut'},2],[{mode:'crane',dx:11,wing:35,eyes:'smug'},6],[{mode:'crane',dx:11,wing:18,eyes:'back',look:2},6],[{mode:'crane',dx:11,wing:62,eyes:'wide',look:-2},5],
      [k=>({mode:'crane',dx:11,y:k%4<2?1:3,wing:k%4<2?78:-8,eyes:'wide'}),8],[(k,u)=>({mode:'crane',dx:11+u*u*46,rise:6+u*u*100+(k%4<2?0:3),wing:k%4<2?74:-26,eyes:'smug',tail:k%4<2?3:-2}),15],[{mode:'crane',dx:190,rise:120,wing:0},2]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,GR_=[C.g[1],C.g[2],C.g[3],C.g[4]],INK=C.INK;
      // little triangles of paper, turning as they fall, green on one side and white on the other
      const scraps=(t,X,Y,n,s,v0=2.6)=>{if(t<0||t>20)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=v0*(.5+fxRand(i,s+1)),X1=X+Math.cos(a)*v*Math.min(t,7)*1.3+Math.sin(t*.6+i)*2,Y1=Math.min(G+1,Y+Math.sin(a)*v*Math.min(t,6)-t*1.1+t*t*.13),e=11+fxRand(i,s+2)*9;if(t>e)continue;const w=Math.cos(t*.8+i),c=w>0?C.g[2+(i%2)]:C.w[3],d=1+Math.abs(w)*2;for(let j=0;j<3;j++)for(let q=0;q<=d*(1-j/3);q++)p(X1+q+j*.5,Y1-j,j?c:w>0?C.g[1]:C.w[1])}};
      const folds=(t,X,Y)=>{if(t>=0&&t<4)for(let i=0;i<6;i++){const a=-20-i*28,r=22+t*4;for(let d=0;d<5-t;d++)p(X+Math.cos(a*D)*(r+d)*1.2,Y+Math.sin(a*D)*(r+d)*.9,d<2?'#ffffff':C.g[4])}};
      // the finger, drawn by somebody with a brush: only the tip, coming in from above
      const finger=(X,Y,press)=>{for(let j=0;j<70;j++){const cx=X+j*.34,w=j<7?Math.sqrt(49-(7-j)**2)*(.98+press*.12):7+Math.min(1.4,(j-7)*.05)+(j>26&&j<34?.8:0);for(let i=-w-1;i<=w+1;i++){const e=Math.abs(i)>w-1,c=e?(fxRand(j,i>0?3:4)>.1||j<9?INK[0]:INK[2]):i>w-4&&(j%3||j<12)?'#e3bf98':i<-w+4?'#fff6e6':'#f6dcb8';p(cx+i,Y-j,c)}
            if(j>4&&j<13)for(let i=-3;i<=3;i++)if(Math.abs(i)+(j<7?1:0)<4)p(cx-1.5+i,Y-j,j===12||Math.abs(i)===3?INK[1]:'#ffcfc0')}
          for(const j of[25,27,40])for(let i=-3;i<=3;i++)p(X+j*.34+i,Y-j+Math.abs(i)*.3,INK[1])};
      if(mv==='arrive'){if(k<17)for(let i=0;i<4;i++){const y0=G-92*(1-k/17)-26-i*5;p(x+Math.sin((k-i*2)*.52)*20-10,y0,'#ffffff');p(x+Math.sin((k-i*2)*.52)*20-9,y0,'#ffffff')}puff(p,k-17,x-18,G,4);puff(p,k-17,x+18,G,4,FX_C.snow,3);folds(k-21,x,G-12);folds(k-27,x,G-14);folds(k-33,x,G-6);puff(p,k-33,x,G,7);scraps(k-36,x,G-14,7,3,2);puff(p,k-39,x-14,G,6);puff(p,k-39,x+16,G,6,FX_C.snow,5)}
      if(mv==='idle'){const t=k%63;if(t>=6&&t<15)for(let i=0;i<2;i++){const u=t-6-i*3,X=x-40-i*9-(u>>1),Y=G-34-i*3-u*.6;if(u>=0&&u<8-i)(i?['kkkkk','....k','....k','kkkkk']:['.k..k.k','.kkk...','k..k...','...k...','..k....']).forEach((r,j)=>[...r].forEach((c,m)=>{if(c==='k')for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(X+m+a,Y+j+b,'#fff6e2')}));if(u>=0&&u<8-i)(i?['kkkkk','....k','....k','kkkkk']:['.k..k.k','.kkk...','k..k...','...k...','..k....']).forEach((r,j)=>[...r].forEach((c,m)=>{if(c==='k')p(X+m,Y+j,C.INK[0])}))}if(t>=22&&t<30&&t%3===0)for(let i=0;i<3;i++)p(x+26+i*3,G-37-i*3,'#ffffff');if(t===43||t===44)star(p,t-43,x+20,G-27,6,GR_);puff(p,t-43,x+24,G-22,4);glint(p,t-50,x-14,G-46,3)}
      if(mv==='attack'){const pr=k-4; // down it comes, and it holds, and it slips
        if(k>=2&&k<13)finger(x+17+(k<5?6-(k-2)*2:0)+(k>9?k%2:0),k<6?G-64+(k-2)*12:G-15+Math.min(3,(k-6)*.7),k>=6?1:0);else if(k>=13&&k<18)finger(x+25+(k-13)*5,G-8-(k-13)*18,0);
        if(k>=6&&k<13)for(const s of[-1,1])for(let i=0;i<3;i++)p(x+17+s*(17+i*2+k%2),G-10-i*4,INK[0]);puff(p,k-6,x+20,G,6);
        ring(p,k-13,x+12,G+1,6,34,FX_C.snow,.25,7);puff(p,k-13,x+16,G,9);puff(p,k-13,x-6,G,6,FX_C.snow,4);scraps(k-13,x+8,G-12,8,8);
        // the way it flew, in one dashed stroke of the brush
        const A=[[x+8,G-12],[x-14,G-32],[x-40,G-54],[x-64,G-66],[x-83,G-68],[x-97,G-62],[x+ON,G-46]];if(k>=14&&k<27)for(let i=0;i<Math.min(6,k-13);i++)for(let q=0;q<9;q++){const u=q/9;if(k-13-i>5+fxRand(i*9+q,2)*4||q%5===4)continue;const X=lerp(A[i][0],A[i+1][0],u),Y=lerp(A[i][1],A[i+1][1],u);p(X,Y,INK[0]);p(X,Y+1,INK[0]);if((k-13-i)<4)p(X+1,Y+1,INK[1])}
        star(p,k-LAND,hx+41,G-42,14,GR_);bits(p,k-LAND,hx+41,G-42,18,GR_,{sp:3.4,up:1.6,seed:5});scraps(k-LAND,hx+41,G-44,9,12,2.8);puff(p,k-LAND,hx+30,G,7);puff(p,k-LAND,hx+52,G,7,FX_C.snow,3);
        puff(p,k-34,x-40,G,6);puff(p,k-38,x,G,7)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<20){scraps(k,x-4,G-26,14,4,3.2);puff(p,k-2,x+12,G,6)}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x-8+Math.cos(a)*18,G-58+Math.sin(a)*4,3,GR_)}
      if(mv==='escape'){star(p,k-6,x+11,G-24,15,GR_);scraps(k-6,x+11,G-26,12,9,3);for(const t of[25,28,30,33])folds(k-t,x+11,G-14);for(const t of[25,30])puff(p,k-t,x+11,G,6,FX_C.snow,t);if(k>=25&&k<35)for(let i=0;i<3;i++)puff(p,(k*2+i*3)%9,x-8+i*19,G-10-(k*7+i*9)%16,5,FX_C.snow,i+k);star(p,k-35,x+11,G-26,17,GR_);scraps(k-35,x+11,G-24,12,15);
        const q=k-47;if(q>=0&&q<11&&(q<9||q%2)){const X=x-28,Y=G-66;['.kkk.','k...k','...kk','..kk.','..k..','.....','..k..'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='k')for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])p(X+i*2+a,Y+j*2+b,C.INK[0])}))}
        for(let i=0;i<4;i++)puff(p,k-53-i*4,x+9+i*3,G,6,FX_C.snow,i);if(k>62)scraps(k-63,x+16,G-46,6,21,1.6)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[4][0],dx:h[4][0].dx-4},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
