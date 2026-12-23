'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Gyoza bat: a dumpling that was folded with so much care that it can unfold. The pleats are its grin. It works at night, so by day it is
// tired out: when it falls asleep it folds up, and when it folds up it stops flying, and it has not yet seen the connection.
{
  const C={dough:['#8d7cb0','#cfc8e4','#f7f4f4','#ffffff'],skin:['#7e6796','#bda6c0','#ecdcd2','#fff8ea'],back:['#5e4a78','#8f7699','#bd9fae','#dcc4c0'],fry:['#7e3212','#c4681c','#f0a23a','#ffdc84'],stick:['#5c0f26','#a81c34','#e04848','#ff9c84'],gold:['#8a4a14','#dc8a20','#ffc83e','#fff2a6'],fill:['#2c6a34','#5aa83e','#a4dc62','#e0f8a0'],ink:'#2c1430',mouth:'#5a1030',w:'#ffffff',pink:'#ff9a9a',soup:['#b0681c','#eaa62e','#ffdc70','#fffbd0']};
  const W=230,H=190,CX=105,GR=160,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  const two=(r,g='...')=>r.map(q=>q+g+q),pair=(a,b,g='...')=>a.map((q,i)=>q+g+b[i]);
  const EYES={open:two(['.kkkk.','kwwwwk','kkkwwk','kkkwwk','kkkwwk','.kkkk.']),sleepy:two(['......','.kkkk.','kLLLLk','kkkkkk','kkkwwk','.kkkk.']),shut:two(['......','......','......','k....k','.kkkk.','......']),wide:two(['.kkkk.','kwwwwk','kwwwwk','kkkwwk','kkkwwk','kwwwwk','.kkkk.']),mad:pair(['k.....','kkkk..','kLLkkk','kkkwwk','kkkwwk','.kkkk.'],['.....k','..kkkk','kkkLLk','kkkwwk','kkkwwk','.kkkk.']),
    hurt:pair(['kk....','..kk..','....kk','..kk..','kk....','......'],['....kk','..kk..','kk....','..kk..','....kk','......']),one:pair(['......','......','......','k....k','.kkkk.','......'],['.kkkk.','kwwwwk','kkkwwk','kkkwwk','kkkwwk','.kkkk.']),happy:two(['......','.kkkk.','k....k','......','......','......'])};
  // one wing. A gyoza fried well has crisp thin golden "wings", so that is what it flies with: an arm of dough, three long pleats for fingers
  function wing(T,s,a,sp,z,curl=0){const A=[s*14*z,-5*z],rot=(l,g)=>[s*Math.cos(g*D)*l*z*sp,-Math.sin(g*D)*l*z],add=(p,q)=>[p[0]+q[0],p[1]+q[1]],B=add(A,rot(15,a+26)),F=[[23,a*.9-4-curl],[23,a*.9-42-curl],[19,a*.9-80-curl]].map(([l,g])=>add(B,rot(l,g))),E=[s*9*z,11*z],pull=(p,q,k=.24)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];return[m[0]+(B[0]-m[0])*k,m[1]+(B[1]-m[1])*k]};
    const poly=[A,B,F[0],pull(F[0],F[1]),F[1],pull(F[1],F[2]),F[2],pull(F[2],E,.3),E],sg=(p,q,x,y)=>{const dx=q[0]-p[0],dy=q[1]-p[1],t=clamp(((x-p[0])*dx+(y-p[1])*dy)/(dx*dx+dy*dy||1));return Math.hypot(x-p[0]-dx*t,y-p[1]-dy*t)},rim=[[F[0],poly[3]],[poly[3],F[1]],[F[1],poly[5]],[poly[5],F[2]],[F[2],poly[7]],[poly[7],E]];
    pxPoly(T,poly.map(([x,y])=>[CX+x,100+y]),(x,y)=>{const X=x-CX+.5,Y=y-99.5,e=Math.min(...rim.map(([p,q])=>sg(p,q,X,Y))),f=Math.min(...F.map(q=>sg(B,q,X,Y))),n=fxRand(Z(x)*3+Z(y)*11,4),t=e<1.4?0:e<3.4?1:f<2.4?1:n>.86?3:2;return C.fry[s>0?Math.max(0,t-(e<1.4?0:1)):t]},1);
    for(const f of F)T.limb([CX+B[0],100+B[1]],[CX+f[0],100+f[1]],2.4*z,1.5*z,s>0?C.skin:C.dough,0);
    T.limb([CX+A[0],100+A[1]],[CX+B[0],100+B[1]],5.6*z,4*z,s>0?C.skin:C.dough,1);const u=[(B[0]-A[0]),(B[1]-A[1])],l=Math.hypot(...u)||1;T.limb([CX+B[0],100+B[1]],[CX+B[0]+u[0]/l*4,100+B[1]+u[1]/l*4-1],2.4*z,1.2,C.dough,0)}
  function draw(p){
    const{x=0,y=24,wa=20,wb=null,sp=1,curl=0,rot=0,z=1,eyes='open',mo=0,sq=0,feet=1,kick=[0,0,0],stick=null,pin=null,face=[0,0],wings=1,sit=0,ear=0}=p,S=pxSheet(W,H),B=pxSheet(W,H),X=CX+x,Y=GR-13-y;
    // the chopsticks belong to somebody much bigger
    const chop=(ax,ay,g,len,w0)=>{const o=[],u=[Math.cos(g*D),Math.sin(g*D)];for(let t=0;t<=len;t+=.5){const w=w0*(.5+Math.min(1,t/60)*.5);for(let d=-w;d<=w;d+=.5){const l=-d/w,r=t>62&&t<65||t>68&&t<70?C.gold:C.stick;o.push([ax+u[0]*t-u[1]*d,ay+u[1]*t+u[0]*d,r[l>.35?3:l>-.2?2:l>-.7?1:0]])}}S.part(o,1)};
    if(stick)chop(CX+stick[0],GR-stick[1],stick[2]||0,125,2.6);
    if(pin)chop(X+1+pin[0]*.6,Y-pin[1]-2,-58,130,3);
    const kx=z*(1+sq*.5),ky=z*(1-sq),at=(a,b)=>[CX+a*kx,100+b*ky];
    if(wings){wing(B,1,wb===null?wa:wb,sp,z,curl);wing(B,-1,wa,sp,z,curl)}
    // ears: two corners of dough, pinched. They lie flat when it sleeps
    if(wings)for(const s of[-1,1]){const p1=[at(s*4,-13),at(s*14,-11),at(s*(13+ear*.4),-24+Math.abs(ear)*.5)];pxPoly(B,p1,(a,b)=>s<0?C.dough[a<p1[2][0]+2?3:2]:C.dough[a<p1[2][0]?2:1],1);const p2=[at(s*7,-13),at(s*12,-12),at(s*(12+ear*.4),-19.5+Math.abs(ear)*.5)];pxPoly(B,p2,C.pink,0)}
    // feet like two small hooks, for holding on
    if(feet)for(const s of[-4,4]){const[a,b]=at(s,15+mo);B.limb([a,b-2],[a,b+3],2,1.8,C.fry,1);for(const d of[-1.6,1.4])B.part([[a+d,b+4,C.fry[1]],[a+d*1.3,b+5,C.fry[0]]])}
    // the soft, full side: a half moon with its two corners turned up
    const M=[[0,-5,15.5,12.6],[0,-2,17,12.5],[-11,-3,10.5,10.5],[11,-3,10.5,10.5],[-19,-9,5,6],[19,-9,5,6],[-22,-14,2.6,3.6],[22,-14,2.6,3.6]].map(([a,b,q,w],i)=>{const[u,v]=at(a,b);return[u,v,q*kx,w*ky,C.dough,i<4?2:1]});
    for(const[a,b,r]of kick[2]?[kick]:[]){const[u,v]=at(a,b);M.push([u,v,r*kx,r*ky,C.dough,4])}
    const rim=q=>{const g=q*Math.PI;return at(-Math.cos(g)*20.5,-9.5+Math.sin(g)*(20.5+mo)*(1-.0*q))};
    if(mo>1){const o=[];for(let a=-17;a<=17;a++){const e=Math.sqrt(1-(a/20.5)**2),t=-6+15*e*.9,b=-9.5+(20.5+mo)*e;for(let j=t;j<=b;j+=.5){const[u,v]=at(a,j);o.push([u,v,j>b-6&&j<b-1.4?(fxRand(Z(a)+30,Z(j))>.72?C.pink:C.fill[(fxRand(Z(a)+30,Z(j)+9)*3|0)+(j<b-4?1:0)]):C.mouth])}}B.part(o,1)}
    B.blob(M,1,(a,b,t)=>{const u=(a-CX)/kx,v=(b-100)/ky,top=-13+u*u*.022+Math.sin(u*.9)*1.1+Math.sin(u*.37+1)*1.5;if(v<top&&v>top-7&&Math.abs(u)<16)return C.fry[v>top-1.3?3:Math.min(3,Math.max(0,t-(v<top-2.5?1:0)))];const h=fxRand(Z(u)+60,Z(v)+40);return t===2&&h>.965&&v>-6?C.fill[3]:null});
    // the pleats: eleven folds round the seam, each lying on the next. From in front they are a very wide grin
    {const o=[],n=10;for(let j=-14;j<=30+mo;j+=.5)for(let i=-26;i<=26;i+=.5){const jy=(j+9.5)/((20.5+mo)/20.5),r=Math.hypot(i,jy),g=Math.atan2(jy,-i)/Math.PI;if(g<.015||g>.985)continue;const f=g*n+(r-17)*.085,e=f-Math.floor(f),out=20.6+Math.sin(Math.min(1,e*1.25)*Math.PI)*1.6-Math.abs(g-.5)*2.6,inn=16.6+Math.abs(g-.5)*1.6;if(r<inn||r>out)continue;const l=(e<.12?0:e<.42?3:e<.78?2:1)-(r<inn+1?1:0)-(g>.72?1:0);const[a,b]=at(i,-9.5+(20.5+mo)/20.5*jy);o.push([a,b,C.dough[clamp(l,0,3)]])}B.part(o,1)}
    {      const o=[];for(let q=.05;q<=.95;q+=.008){const g=q*Math.PI,[a,b]=at(-Math.cos(g)*17.2,-9.8+Math.sin(g)*(16.9+(mo>1?-1.5:0)));if(mo<=1||q<.09||q>.91)o.push([a,b,C.ink])}B.part(o,0);
      if(mo>1){const o=[];for(let q=.09;q<=.91;q+=.008){const g=q*Math.PI,[a,b]=at(-Math.cos(g)*17.2,-9.8+Math.sin(g)*15.6);o.push([a,b,C.ink])}B.part(o,0)}
      for(const s of[-7,5]){const g=Math.acos(-(s+.5)/17.2),[a,b]=at(s,-9.8+Math.sin(g)*(mo>1?15.6:16.9)+1);B.map(['www','www','.w.'],{w:C.w},Z(a),Z(b),1)}}
    const[fx,fy]=at(-1.5+face[0],-3+face[1]),e=EYES[eyes];B.map(e,{k:C.ink,w:C.w,L:C.dough[1]},Z(fx-e[0].length/2),Z(fy-4.5));for(const s of[-11,9]){const[a,b]=at(s+face[0],1.6);B.part([[a,b,C.pink],[a+1,b,C.pink],[a+2,b,C.pink],[a,b+1,C.pink],[a+1,b+1,C.pink]])}
    {const o=[],r=-rot*D,c=Math.cos(r),s=Math.sin(r);if(!Z(rot%360)){const dx=Z(X-CX),dy=Z(Y-100);B.g.forEach((q,j)=>q.forEach((v,i)=>{if(v)o.push([i+dx,j+dy,v])}))}else for(let j=2;j<H-2;j++)for(let i=2;i<W-2;i++){const u=i-X,v=j-Y;if(u*u+v*v>6400)continue;const q=B.g[Z(100+u*s+v*c)],w=q&&q[Z(CX+u*c-v*s)];if(w)o.push([i,j,w])}S.part(o,1)}
    if(pin)chop(X+9-pin[0]*.4,Y+pin[1]-3,-40,130,3);
    if(sit)for(let j=GR+2;j<H;j++)S.g[j].fill(null);
    return S.done()}
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,x:0,y:24,wa:20,wb:null,sp:1,curl:0,rot:0,z:1,eyes:'open',mo:0,sq:0,feet:0,kick:[0,0,0],stick:null,pin:null,face:[0,0],wings:1,sit:0,ear:0},SNAP='eyes feet wings wb stick'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // one beat of the wings: down fast, up slowly; the body answers a little later
  const beat=(k,n=12,amp=1)=>{const q=(k%n)/n,w=q<.42?Math.cos(q/.42*Math.PI):-Math.cos((q-.42)/.58*Math.PI);return{wa:16+w*34*amp,ear:-w*4,curl:-w*10*(q<.42?-1:1),y:24-Math.sin((q-.1)*TAU)*-2.6*amp,sq:w*.03}};
  const FOLD={wings:0,rot:0,feet:0},LAND=20,OFF=33,OVER=-(146-36),IDLE=94;
  const HIT={rot:34,wa:66,wb:-28,curl:-30,eyes:'hurt',mo:9,y:27,sq:-.06};
  const HANG=(k)=>({...FOLD,feet:1,rot:180,eyes:'shut'});
  const M=MONSTERS.gyoza={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:66,moves:{
    // an ordinary dumpling, on an ordinary chopstick
    arrive:track([[(k,u)=>{const d=96*(1-u)**2;return{...HANG(k),x:d-Math.sin((1-u)*7)*5*(1-u)-Math.sin(u*9)*1.5,y:40,rot:180+Math.sin(u*10)*15*(1-u*.6),stick:[-26+d,76.5,0]}},17],[{...HANG(),y:40,rot:183,stick:[-26,76.5,0]},6,2],[{...HANG(),y:40,eyes:'one',stick:[-26,76.5,0]},6,1],[k=>({...FOLD,rot:180-k*22,y:38-k*k*2.2,eyes:'wide',stick:[-26+k*2,76.5+k,-k]}),4,1],
      [(k,u)=>({rot:92*(1-u),y:12+u*6,wa:64-u*40,sp:.6+u*.4,eyes:'wide',mo:7,stick:[-18+k*9,80+k*3,-5]}),3,1],[{y:14,wa:-34,curl:16,sq:.08,eyes:'open',mo:6,stick:[14,90,-8]},3,1],[{y:27,wa:44,curl:-14,eyes:'open',mo:3,stick:[40,96,-10]},4,3],[k=>({...beat(k+3),eyes:'open',stick:k<4?[62+k*14,100,-12]:null}),9,2]]),
    // it is five in the afternoon, and it is so tired
    idle:track([[k=>({...beat(k),eyes:'open'}),24],[k=>({...beat(k,12,.75),y:beat(k).y-k*.5,eyes:k<5?'sleepy':k%12<3?'shut':'sleepy',face:[0,Math.min(2,k*.3)]}),14,2],[(k,u)=>({y:20,wa:-10-u*30,sp:1-u*.75,curl:20,eyes:'shut',face:[0,2],ear:8}),5,2],[{...FOLD,y:20,eyes:'shut',face:[0,2]},3,1],[(k,u)=>({...FOLD,y:20-17.5*u*u,eyes:'shut',face:[0,2]}),6],[{y:2.5,wa:-34,sp:.25,eyes:'wide',ear:6},1],[{y:2.5,wa:-16,sp:.5,eyes:'wide',mo:2,ear:2},1],[{y:2.5,wa:8,sp:.75,eyes:'wide',mo:4,ear:-2},1],
      [{y:2.5,wa:44,curl:-14,eyes:'wide',mo:6,sq:.03},2,2],[k=>({y:3+k*1.9,wa:14+Math.cos(k*TAU/7)*40,curl:-Math.cos(k*TAU/7+1)*12,eyes:'wide',mo:5,ear:-4,x:Math.sin(k*2)*1.2}),14,1],[k=>({...beat(k),eyes:'happy',mo:0}),12,3],[k=>({...beat(k),eyes:'open'}),12,2]]),
    // up, up, with both wings over its head; then down like a lid
    attack:track([[k=>({y:24+k*2,x:k,wa:k%3===1?-30:50,eyes:'mad'}),4,1],[k=>({y:38+(k>2?1:0),x:7,rot:12,wa:78+(k%2)*3,wb:72,curl:-34,sp:.92,z:1.06,eyes:'mad',mo:11}),9,3],[(k,u)=>({dx:OVER*u*u,x:7*(1-u),y:38-16*u*u-Math.sin(u*3.1)*-6,rot:12-46*u,wa:52-u*10,curl:-30,z:1.06+u*.24,eyes:'mad',mo:13}),6,1],
      [k=>({...FOLD,dx:OVER,y:9,z:1.42,sq:k<2?.12-k*.12:0,eyes:k<3?'shut':'happy',rot:k<3?0:[0,5,0,-5][k>>1&3],kick:k<3?[0,0,0]:[[-10,-13,8],[0,0,0],[11,-12,8],[1,-16,9]][k>>1&3]}),OFF-LAND+1,1],
      [{dx:OVER+6,y:26,z:1.2,wa:66,curl:-30,eyes:'wide',mo:12,rot:-10},3,1],[(k,u)=>({dx:Z((OVER+6)*(1-u)**1.4),y:26+Math.sin(u*3.1)*10,z:1.2-.2*u,wa:k%4<2?52:-28,curl:k%4<2?-12:14,eyes:'open',mo:3*(1-u),rot:14*(1-u)}),10,1],[k=>({...beat(k+6),eyes:'happy'}),6,3]]),
    hurt:track([[HIT,2],[{...HIT,rot:20,wa:-30,wb:50,y:22,mo:5,curl:10},2,1],[{...HIT,rot:10,wa:40,wb:-10,y:21,mo:3,curl:-10},2,1],[{rot:-6,wa:-24,y:21,eyes:'wide',mo:3},3,2],[{wa:30,eyes:'open'},3,2]]).map(([q,n],i)=>[{...q,dx:[7,7,11,11,9,8,6,4,2,1,1,0][i]},n]),
    // nobody here but us dumplings
    escape:track([[HIT,3],[{...HIT,rot:14,wa:-30,wb:40,y:21,mo:4},3,1],[{y:22,rot:60,wa:20,sp:.5,eyes:'wide',mo:3},2,1],[(k,u)=>({...FOLD,rot:60+120*u,y:22-21*u*u,eyes:'wide'}),5,1],[{...FOLD,rot:180,y:.5,sq:.2,eyes:'shut',sit:1},2,1],[{...FOLD,rot:180,y:1,eyes:'shut',sit:1},7,2],[{...FOLD,rot:180,y:1,eyes:'one',sit:1},5,1],[{...FOLD,rot:180,y:1,eyes:'shut',sit:1},4,1],[(k,u)=>({...FOLD,rot:180,y:1,eyes:'shut',sit:1,pin:[70*(1-u)**2+6,92*(1-u)**2+9]}),7],
      [{...FOLD,rot:180,y:1,sq:-.04,eyes:'shut',pin:[-2,9]},4,2],[(k,u)=>({...FOLD,rot:180+Math.sin(k*.7)*8,y:1+16*u,eyes:'wide',pin:[-2,9]}),7,2],[(k,u)=>({...FOLD,rot:180+Math.sin(k*.6)*6,x:u*u*96,y:17+u*u*50,eyes:k<5?'happy':'shut',pin:[-2,9]}),14],[{wings:0,x:0,dx:240,y:90},2]]).map(([q,n],i)=>[{...q,dx:q.dx>100?q.dx:[7,7,7,9,9,9][i]??10},n])
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,F=C.fill,SP=C.soup,pose=(m,t)=>{const l=M.moves[m];return(l[clamp(t,0,l.length-1)])[0]};
      const zed=(X,Q,s,c)=>{for(let i=0;i<=s;i++){p(X+i,Q,c);p(X+i,Q+s,c);p(X+s-i,Q+i,c)}},zzz=(X,Q,t,n)=>{for(let i=0;i<n;i++){const u=((t+i*9)%26)/26;if(t+i*9<26&&i)continue;const s=2+Math.floor(u*3),a=X+u*13+Math.sin(u*7)*2,b=Q-u*20;for(const[e,f]of[[1,1],[1,0],[0,1]])zed(a+e,b+f,s,'#6c4a86');zed(a,b,s,'#ffffff')}};
      const drop=(X,Q,r,c=SP)=>{for(let j=-r-1;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+.4||i===0&&j<0)p(X+i,Q+j,c[i+j<-r*.5?3:i+j<r*.6?2:1])};
      const soup=(t,X,Q,n,s,v=3)=>{if(t<0||t>13)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,w=v*(.4+fxRand(i,s+1)),a0=X+Math.cos(a)*w*t,b0=Q+Math.sin(a)*w*t*.7-t*1.6+t*t*.3;if(b0>G+1)continue;if(i%3)drop(a0,b0,t<7?1.5:.8);else for(let q=0;q<4;q++)p(a0+q*Math.cos(a+t*.6),b0+q*Math.sin(a+t*.6),F[q<2?2:1])}};
      if(mv==='arrive'){if(k<29)zzz(x+22+(k<17?96*(1-(k+1)/17)**2:0),G-54,k+8,2);if(k===23||k===24)glint(p,k-22,x+4,G-46,3);if(k>=29&&k<33)for(let i=0;i<4;i++)for(let q=0;q<9;q++)p(x-14+i*9,G-58+(k-29)*8-q,'#ffffff');const s=k-33;ring(p,s,x,G-22,14,40,FX_C.snow,.5,6);puff(p,s-2,x-20,G,8);puff(p,s-2,x+20,G,8,FX_C.snow,3)}
      if(mv==='idle'){const t=k%IDLE;if(t>27&&t<52)zzz(x+22,G-44,t-22,1);puff(p,t-52,x-14,G,7);puff(p,t-52,x+14,G,7,FX_C.snow,3);if(t>=54&&t<68)for(let i=0;i<3;i++){const u=((t-54)*.11+i*.33)%1,s=i%2?1:-1;drop(x+s*(16+u*12),G-30-(t-54)*1.4-Math.sin(u*3.1)*8+u*9,1,['#2a7fc4','#57b8f0','#a6e8ff','#ffffff'])}}
      if(mv==='attack'){if(k>=5&&k<13)for(let i=0;i<9;i++){const u=(k*.14+i*.11)%1,a=2.2+i*.3,d=48*(1-u)+16;for(let q=0;q<4;q++)p(x+4+Math.cos(a)*(d+q),G-52+Math.sin(a)*(d+q)*.8,'#ffffff')}
        if(k>=13&&k<LAND){const q=pose(mv,k);for(let i=0;i<7;i++)for(let j=0;j<18;j++)p(x+q.dx+26+j+i*2,G-46+i*7-j*.4,j<9?'#ffffff':'#e8d8ea')}
        // the lid is on: this has to be in front of the student
        if(k>=LAND-1&&k<OFF+1){const q=pose(mv,k),g=(M.kept=M.kept||new Map()).get(q)||M.kept.set(q,M.draw(q)).get(q);for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(g[j][i])p(x+q.dx-CX+i,G+2-GR+j-(q.rise||0),g[j][i])}
        const hX=x+OVER;star(p,k-LAND,hX,G-22,19,SP);ring(p,k-LAND,hX,G-18,16,46,FX_C.snow,.5,7);puff(p,k-LAND,hX-20,G,10);puff(p,k-LAND,hX+20,G,10,FX_C.snow,3);for(const s of[-1,1])if(k>=LAND&&k<LAND+4)for(let i=0;i<5;i++)for(let q=0;q<7;q++)p(hX+s*(30+q+(k-LAND)*3),G-40+i*9+(i-2)*q*.4,'#ffffff');
        for(let i=0;i<3;i++){const u=k-LAND-3-i*4;if(u>=0&&u<9)for(let q=0;q<6;q++){const a=-2.4+i*.8+q*.05;p(hX+Math.cos(a)*(28+u*2+q),G-22+Math.sin(a)*(24+u*2+q),q<3?'#ffffff':SP[2])}}
        soup(k-OFF-1,hX,G-24,20,5,3.4);star(p,k-OFF-1,hX,G-26,13,SP);for(let i=0;i<5;i++){const u=k-OFF-2-i;if(u>=0&&u<14)for(let r=0;r<3-u/6;r++)p(hX-14+i*7+Math.sin(u*.5+i)*2+r,G-34-u*1.8,u<8?'#ffffff':'#e6dcec')}
        if(k>=OFF+4&&k<OFF+15)for(let i=-9;i<=9;i++)if(fxRand(i+20,k>>1)>(k-OFF-4)/11)p(hX+i,G+2+(i&1),SP[i<0?2:1])}
      if(mv==='hurt'||mv==='stun'){soup(k,x-4,G-34,18,2);if(mv==='stun'&&k>3&&k<21)for(let i=0;i<4;i++){const a=k*.4+i*TAU/4;for(let q=0;q<3;q++)p(x+8+Math.cos(a+q*.12)*20,G-64+Math.sin(a+q*.12)*4,F[3-q])}}
      if(mv==='escape'){soup(k,x-4,G-34,20,2);puff(p,k-13,x-6,G,9);puff(p,k-13,x+26,G,9,FX_C.snow,3);if(k>=16&&k<21)for(let i=0;i<3;i++)for(let q=0;q<4;q++)p(x-18+i*2,G-26-i*5-q,'#ffffff');
        // it even steams, for the look of it
        if(k>=17&&k<48)for(let i=0;i<3;i++){const u=((k*.6+i*7)%20)/20;for(let q=0;q<5;q++)if(u<.7||(q+k)%2)p(x+2+i*8+Math.sin(u*6+i+q*.5)*2,G-28-u*18-q,u<.5?'#ffffff':'#e6dcec')}
        glint(p,k-42,x+4,G-30,4,FX_C.gold);if(k>=59)zzz(x+30+((k-55)/14)**2*70,G-60-((k-55)/14)**2*40,k-50,2)}
    }};
  for(const m of['idle','attack'])for(const q of M.moves[m]){q[0].rise=Z(q[0].y-24);q[0].y=24} // the stage lifts it
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[2][0],dx:6},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
