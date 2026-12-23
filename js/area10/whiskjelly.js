'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Whisk jellyfish: a balloon whisk that once saw a film about the sea. The jelly in its bell is strawberry cream, which it whips itself,
// tastes itself, and is always very pleased with. It must never whip for too long. It knows this. It forgets.
{
  const C={cream:['#a8487e','#ec86ae','#ffc2d8','#fff4f8'],wire:['#2c3a60','#6c82b0','#b8cce8','#ffffff'],far:['#28345a','#42547e','#5c719c','#7e94bc'],teal:['#0e4a5a','#178a94','#3cc4bc','#b0f6e0'],butter:['#b06a14','#f0b02c','#ffe068','#fffac8'],ink:'#34102e',m:'#8a1c50',t:'#ff7c98',w:'#ffffff',blush:'#ff6f9c'};
  const W=150,H=176,CX=75,GR=158,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  const EYES={open:['.kk.....kk.','kwkk...kwkk','kkkk...kkkk','kkkk...kkkk','.kk.....kk.'],dream:['...........','kkkk...kkkk','kwkk...kwkk','kkkk...kkkk','.kk.....kk.'],shut:['...........','...........','k..k...k..k','.kk.....kk.','...........'],happy:['...........','.kk.....kk.','k..k...k..k','k..k...k..k','...........'],mad:['kk.......kk','kkkk...kkkk','.kkkk.kkkk.','.kwkk.kwkk.','..kk...kk..'],
    wide:['.kkk...kkk.','kwwwk.kwwwk','kkwwk.kkwwk','kwwwk.kwwwk','.kkk...kkk.'],hurt:['k..k...k..k','.kk.....kk.','.kk.....kk.','k..k...k..k','...........'],up:['.kwk...kwk.','.kkk...kkk.','.kkk...kkk.','...........','...........'],down:['...........','.kkk...kkk.','.kkk...kkk.','.kwk...kwk.','...........']};
  const MOUTH={cat:['k..k..k','.kk.kk.'],o:['.kk.','kmmk','kmmk','.kk.'],yum:['.....tt','kkkkkkt','.kkkk..'],smile:['k....k','kmmmmk','.kttk.','..kk..'],wavy:['.k..k.','k.kk.k'],shout:['.kkkk.','kmmmmk','kmmmmk','kttttk','.kkkk.'],flat:['kkkk'],tight:['.kkk.','k...k']};
  // the outline of the bell: how wide at height t (0 = the collar, 1 = the top)
  const prof=t=>t>.6?Math.sqrt(Math.max(0,1-((t-.6)/.4)**2)):.13+.87*Math.pow(Math.sin(t/.6*Math.PI/2),1.2);
  // one wire, from the collar over the top: a = the angle it stands at round the middle
  function wires(T,X,Y,R,h,spin,front,n=4){for(let i=0;i<n*2;i++){const a=(i+.5)/n*Math.PI+spin,c=Math.cos(a),s=Math.sin(a);if((s>0)!==front)continue;const r=front?C.wire:C.far,o=[];
      for(let q=0;q<=74;q++){const u=q/74,t=u<.6?u*1.0:.6+.4*Math.sin((u-.6)/.4*Math.PI/2),x=X+c*R*prof(t),y=Y-h*t-(front?-1:1)*Math.abs(s)*1.5*prof(t),l=-c*.6+t*.5;o.push([x,y,r[l>.62?3:l>-.05?2:1]],[x+1,y,r[l>.5?2:l>-.3?1:0]])}T.part(o,front?1:0)}}
  // a string of cream that hangs, waves and ends in a drop
  function string(T,x,y,len,w0,o,sep=1){const{ph=0,amp=2.4,pull=0,out=0}=o,b=[],n=11;let X=x,Y=y;for(let i=0;i<=n;i++){const q=i/n,g=(90+out*(1.35-q*1.15)-pull*(.35+q))*D+Math.sin(ph-q*3.4)*amp*.13*(.3+q);b.push([X,Y,Math.max(1.15,(q>.84?w0*.74:w0*(1-q*.62))),q>.84?Math.max(1.4,w0*.86):Math.max(1.15,w0*(1-q*.62)),C.cream,i*.2]);X+=Math.cos(g)*len/n;Y+=Math.sin(g)*len/n}T.blob(b,sep);return[X,Y]}
  function butter(T,X,by,p){const{bs=0,beyes='wide',bm='o',bt=0}=p,w=15,h=17-bs,o=[],B=pxSheet(W,H),y0=by-h;
    pxPoly(B,[[X-w+3,y0-5],[X+w+4,y0-5],[X+w-2,y0+1],[X-w-2,y0+1]],a=>C.butter[a<X-5?3:3],0);pxPoly(B,[[X+w-3,y0],[X+w+4,y0-5],[X+w+4,by-5],[X+w-3,by+1]],(a,b)=>C.butter[b<y0+3?1:0],0);
    pxPoly(B,[[X-w-2,y0],[X+w-2,y0],[X+w-2,by+1],[X-w-2,by+1]],(a,b)=>C.butter[b<y0+2?3:a<X-w+1?3:b>by-3?1:2],0);
    for(let i=0;i<4;i++){const a=X-8+i*7;B.part([[a,y0-3,C.butter[2]],[a+1,y0-3,C.butter[2]],[a+2,y0-4,C.butter[2]]])} // knife marks on the top
    B.map(EYES[beyes],{k:'#4a2410',w:C.w},Z(X-10),Z(y0+4));const m=MOUTH[bm];B.map(m,{k:'#4a2410',m:'#8a3414',t:'#ff9a5c'},Z(X-5-m[0].length/2),Z(y0+10));for(const s of[-13,3])B.part([[X+s,y0+10,'#ffb040'],[X+s+1,y0+10,'#ffb040'],[X+s+2,y0+10,'#ffb040']]);
    T.lay(B,bt,X,by,1)}
  function draw(p){
    const{x=0,y=7,R=20,h=37,tilt=0,spin=0,cream=1,eyes='open',mouth='cat',tail=0,ph=0,pull=0,out=0,amp=2.4,sl=1,hand=null,face=[0,0],jig=0,whisk=1,but=null,swirl=0,ty=0}=p,S=pxSheet(W,H),X=CX+x,FY=GR-25-y,B=pxSheet(W,H),fr=[X,FY];
    if(but)butter(S,CX+but[0],GR+1-but[1],p);
    if(whisk){
      // the handle first: it hangs below and swings behind the rest, like a tail
      const a=(90+tail)*D,ux=Math.cos(a),uy=Math.sin(a),o=[];for(let t=0;t<=17;t+=.5)for(let d=-3.4;d<=3.4;d+=.5){const w=t<3?2.6:t>15?2.8:3.2+Math.sin((t-3)/12*3.1)*.7;if(Math.abs(d)>w)continue;const v=(d*-uy-0)/w,l=v*-1;const e=d/w;o.push([fr[0]+ux*(t+2)-uy*d,fr[1]+uy*(t+2)+ux*d,(t>5&&t<6.5||t>13&&t<14.5?C.wire:C.teal)[e>.5?3:e>-.2?2:e>-.7?1:0]])}
      const E=[fr[0]+ux*21.6,fr[1]+uy*21.6],rg=[];for(let q=0;q<360;q+=9)rg.push([E[0]+Math.cos(q*D)*3,E[1]+Math.sin(q*D)*3,C.wire[q>170&&q<290?3:q<100?1:2]]);B.part(rg,1).part(o,1);
      wires(B,X,FY-3,R,h,spin,false);
      if(cream>0){const cr=(R-2.4)*cream,ch=h*.86*cream,cy=FY-3-ch*.55+face[1]*.4,j=jig;
        B.blob([[X-j*.3,cy-ch*.12,cr*.95,ch*.42,C.cream,2],[X+j*.4,cy+ch*.2,cr*.7,ch*.3,C.cream,1],[X-1+j,cy-ch*.42,cr*.5,ch*.2,C.cream,2],[X+1+j*1.6,cy-ch*.58,cr*.2,ch*.14,C.cream,2]],1,(q,w,t,nx)=>{const v=(w-cy)*1.05+(q-X)*.42+swirl*2.2+Math.sin((q-X)*.2)*1.5;const m=((v%8)+8)%8;return m<1.2&&t>0?C.cream[t-1]:m>=1.2&&m<2.2&&t>0&&t<3&&nx<.4?C.cream[t+1]:null});
        const fx=Z(X-2+face[0]),fy=Z(cy-ch*.13+face[1]);wires(B,X,FY-3,R,h,spin,true);
        const k={k:C.ink,w:C.w,m:C.m,t:C.t};for(const s of[-9,6])B.part([[fx+s,fy+3,C.blush],[fx+s+1,fy+3,C.blush],[fx+s+2,fy+3,C.blush],[fx+s,fy+4,C.blush],[fx+s+1,fy+4,C.blush]]);B.map(EYES[eyes],k,fx-5,fy-3);const m=MOUTH[mouth];B.map(m,k,Z(fx+.6-m[0].length/2),fy+3)}
      else wires(B,X,FY-3,R,h,spin,true);
      // the collar that holds the wires
      const o2=[];for(let i=-4;i<=4;i++)for(let j=-5;j<=3;j++)o2.push([X+i,FY+j,j===-5||j===2?C.teal[i<-1?3:i<2?2:1]:C.wire[i<-2?3:i<1?2:i<3?1:0]]);B.part(o2,1);
      const P=(a,b)=>{const c=Math.cos(tilt*D),s=Math.sin(tilt*D),u=a-X,v=b-(FY-14);return[X+u*c-v*s,FY-14+u*s+v*c]};
      if(cream>.5){const w=sl,arms=[[-7,-6,17,2.5,.4,14],[6,-6,16,2.4,2.2,-15]];for(const[a,b,l,r,q,z]of arms){const e=P(X+a,FY+b);string(S,e[0],e[1],l*w,r,{ph:ph+q,amp,pull,out:z*(1+out)})}}
      S.lay(B,tilt,X,FY-14,1);
      if(cream>.5){ // a frill of cream pushed out between the wires, and the strings in front
        const T=pxSheet(W,H);for(const[a,l,r,q,z]of[[-8,20,2.7,1.2,26],[-3,25,2.6,3,7],[4,22,2.6,4.4,-9],[9,17,2.5,5.4,-27]]){if(hand&&a===-8)continue;const e=P(X+a*.8,FY-7);string(T,e[0],e[1],l*sl,r,{ph:ph+q,amp,pull,out:z*(1+out)})}
        const f=[];for(let i=-3;i<=3;i++){const e=P(X+i*3.3,FY-8.6+Math.abs(i)*-.9+(i&1));f.push([e[0],e[1],2.9,2.7,C.cream,i&1?1:0])}T.blob(f,1);
        if(hand){const s=P(X-9,FY-8),e=[X+hand[0],FY+hand[1]],m=[(s[0]+e[0])/2-5,(s[1]+e[1])/2+4],b=[];for(let i=0;i<=12;i++){const u=i/12;b.push([(1-u)**2*s[0]+2*u*(1-u)*m[0]+u*u*e[0],(1-u)**2*s[1]+2*u*(1-u)*m[1]+u*u*e[1],i>10?2.9:2.5-u*.5,i>10?2.7:2.5-u*.5,C.cream,i*.2])}T.blob(b,1)}
        S.part(T.g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[])),1)}
    }
    return S.done()}
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,x:0,y:7,R:20,h:37,tilt:0,spin:0,cream:1,eyes:'dream',mouth:'cat',tail:0,ph:0,pull:0,out:0,amp:2.4,sl:1,hand:null,face:[0,0],jig:0,whisk:1,but:null,swirl:0,bs:0,beyes:'wide',bm:'o',bt:0},SNAP='eyes mouth whisk beyes bm ph spin swirl'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // one stroke of swimming, q from 0 to 1: squeeze, shoot up, open, sink
  const swim=q=>{const s=q<.3?q/.3:Math.max(0,1-(q-.3)/.55),e=s*s*(3-2*s);return{R:20.5-e*5.5,h:36+e*5,y:4+(q<.15?0:Math.sin((q-.15)/.85*Math.PI)**1.3)*8,out:-e*.8+(1-e)*.25,sl:1+e*.18,tail:Math.sin(q*TAU-1)*9,jig:Math.sin(q*TAU)*1.2}};
  const UP=-(180),LAND=23,IDLE=78;
  const HIT={tilt:24,R:26,h:26,y:12,x:4,eyes:'hurt',mouth:'shout',tail:-40,pull:-46,out:1.6,amp:4,jig:-5,face:[2,-2],spin:.3};
  const M=MONSTERS.whiskjelly={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:58,moves:{
    arrive:track([[(k,u)=>({cream:0,tilt:180,y:80-u*u*88,spin:0,tail:k%2?4:-4}),7],[{cream:0,tilt:180,y:-10,R:23,h:31,tail:0},2,1],[(k,u)=>({cream:Math.min(1,u*1.25),tilt:180+Math.sin(k*1.3)*11,y:-12+Math.abs(Math.sin(k*.65))*3,spin:k*k*.09,tail:Math.sin(k*1.3)*-14,eyes:'shut',mouth:'flat',sl:.2,swirl:k,x:Math.sin(k*1.3)*3}),17],[{cream:1,tilt:180,y:12,R:16,h:42,eyes:'shut',mouth:'flat',sl:.7,amp:4,pull:0,spin:0,out:-.6},4,2],
      [(k,u)=>({tilt:180-180*u*(2-u),y:12+Math.sin(u*3.14)*10,R:16+u*3,h:42-u*4,eyes:'shut',mouth:'flat',sl:1,pull:50*(1-u),out:.9,tail:(1-u)*46}),7],[{y:12,R:23,h:34,eyes:'shut',out:.6,ph:1},3,2],[{y:9,eyes:'open',mouth:'smile',ph:2},7,3],[{y:4,R:20.5,h:36,ph:3},4,4]]),
    // two strokes, then a taste. Perfect. As always
    idle:track([[k=>({...swim((k%20)/20),ph:k*TAU/26,eyes:k%20<5?'shut':'dream'}),40],[(k,u)=>({R:20.5,h:36,y:4+u*2,ph:(40+k)*TAU/26,eyes:'down',hand:[-17+u*4,-6-u*3]}),6,1],[k=>({R:20,y:6,ph:(46+k)*TAU/26,eyes:'down',mouth:'o',hand:[-13,-10-k*2.6],face:[-1,0]}),5,1],[k=>({R:20.5,y:6,ph:(51+k)*TAU/26,eyes:'shut',mouth:'yum',hand:[-9,-20],face:[-1,k%2]}),6,1],[k=>({R:21.5+Math.sin(k*1.1)*.8,h:36-Math.sin(k*1.1),y:6.5+Math.sin(k*1.1)*1.4,ph:(57+k)*TAU/26,eyes:'happy',mouth:'smile',tail:Math.sin(k*1.1-1)*10,out:.45,jig:Math.sin(k*1.1)}),14,5],[k=>({y:4,R:20.5,h:36,ph:(71+k)*TAU/26,out:.25,tail:-7.5}),7,6]]),
    // shut tight like an umbrella; then everything opens, and turns
    attack:track([[{R:22,h:35,y:3,eyes:'mad',mouth:'tight',out:.4},3,2],[k=>({R:9.5,h:47,y:14+k*.5,x:3+(k%2),tilt:9,eyes:'mad',mouth:'tight',out:-1,sl:1.25,tail:-14,cream:.93,ph:k,spin:.04*k}),8,3],[(k,u)=>({R:29,h:32,y:15,tilt:-7,spin:.4+k*.85,eyes:'mad',mouth:'shout',out:1.9,amp:5,ph:k*1.4,sl:1.1,swirl:k*1.4,tail:Math.sin(k*1.4)*30,jig:k%2?2:-2}),14,1],[k=>({R:23,h:36,y:10,tilt:4,spin:12.96+k*.3,eyes:'wide',mouth:'o',out:.8,amp:4,ph:k,tail:14,swirl:k*.4}),5,3],[{y:5,R:19,h:38,eyes:'happy',mouth:'smile',ph:5},6,4],[{y:4,R:20.5,h:36,ph:6},4,4]]),
    hurt:track([[HIT,2],[{...HIT,tilt:15,R:13,h:46,jig:5,mouth:'wavy',tail:26,pull:-22},2,1],[{...HIT,tilt:9,R:24,h:30,jig:-3,mouth:'wavy',tail:-14,pull:-14,y:7},2,1],[{tilt:-6,R:18,h:39,jig:2,eyes:'wide',mouth:'wavy',y:4},3,2],[{y:4,eyes:'open'},3,3]]).map(([q,n],i)=>[{...q,dx:[7,7,10,10,8,7,5,3,2,1,1,0][i]},n]),
    // whip, whip, whip. Too long. It is butter now
    escape:track([[HIT,3],[{...HIT,tilt:12,R:16,h:42,jig:5,mouth:'wavy',tail:26},3,1],[(k,u)=>({R:20+u*5,h:37-u*5,y:9,x:k%2?1:-1,spin:k*k*.16,eyes:k<9?'wide':'hurt',mouth:'shout',out:1+u,amp:5,ph:k*1.5,swirl:k*1.6,sl:1.1-u*.6,tail:Math.sin(k*1.7)*26,jig:k%2?3:-3}),13,2],
      [{cream:0,R:27,h:29,y:20,tail:0,but:[0,22],bt:-14},2,1],[(k,u)=>({cream:0,R:20,h:37,y:20+u*7,but:[0,22*(1-u*u)],bt:-14+14*u,tail:8}),4,2],[{cream:0,y:27,but:[0,0],bs:5,beyes:'shut',bm:'flat'},2,1],[{cream:0,y:27,but:[0,0],beyes:'up',tail:6},6,2],[{cream:0,y:28,but:[0,0],beyes:'down',bm:'wavy',tail:-6,tilt:5},7,2],[k=>({cream:0,y:28,but:[0,0],bs:k%4<2?0:2,beyes:'wide',bm:'shout',tilt:-8}),5,1],
      [(k,u)=>({cream:0,x:Math.max(0,u-.22)**1.6*165,y:28+Math.sin(k*1.1)*5,R:20+Math.sin(k*1.1)*5,h:37-Math.sin(k*1.1)*4,tilt:22,tail:20,but:[112*u*u,0],bt:-5,beyes:k<6?'wide':'happy',bm:'smile'}),17],[{whisk:0,dx:200},2]]).map(([q,n],i)=>[{...q,dx:q.dx>100?200:i<3?7:10},n])
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,Y=C.cream;
      const drop=(X,Q,r=1.4,c=Y)=>{for(let j=-r-1;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+.4||i===0&&j<0)p(X+i,Q+j,c[i+j<-r*.5?3:i+j<r*.6?2:1])};
      // whipped cream on the ground: a peak with folds round it
      const peak=(X,w,h,turn,holes=0,c=Y)=>{const n=Math.max(2,Z(h/5));for(let t=0;t<=n;t++){const u=t/n,r=t===n?2.2:w*Math.pow(1-u,.85)+2,cx=X+Math.sin(turn+t*1.7)*1.6*(t?1:0)-(t===n?1:0),cy=G-1-u*h,ry=t===n?3.4:h/n*.95+1;for(let j=-ry;j<=ry;j++)for(let i=-r;i<=r;i++){if((i/r)**2+(j/ry)**2>1||cy+j>G+2||holes&&fxRand(Z(cx+i)*7+Z(cy+j),3)<holes)continue;const l=-i/r*.55-(j-i*.12)/ry*.75;p(cx+i,cy+j,c[l>.62?3:l>-.12?2:l>-.62?1:0])}}};
      // the tornado: turning folds, thin at the foot, wide at the top, with things flying round it
      const storm=(X,h,w,t,holes=0)=>{const mid=j=>{const u=j/h;return[w*(.17+.83*Math.pow(u,1.15)),X+Math.sin(t*.8+u*4)*4*(1-u*.4)]};
        for(let j=0;j<h;j++){const[r,cx]=mid(j);for(let i=-r;i<=r;i++){const s=Math.asin(i/r),e=((s*1.3+j*.3-t*2.1)/3%1+1)%1,edge=Math.abs(i)>r-1.2;if(e>.9&&!edge&&j>4||holes&&fxRand(Z(i)+50,j)<holes)continue;const l=-i/r*.5+(e<.22?.75:e<.55?.25:e<.78?-.25:-.8);p(cx+i,G+1-j+Math.cos(s)*r*.14,edge?Y[i<0?1:0]:Y[l>.6?3:l>0?2:l>-.6?1:0])}}
        {const[r,cx]=mid(h);for(let i=-r;i<=r;i++)for(let j=-r*.2;j<=r*.2;j++){const d=(i/r)**2+(j/(r*.2))**2;if(d<=1&&!(holes&&fxRand(Z(i)+9,Z(j))<holes))p(cx+i,G+1-h+j+r*.05,d>.7?Y[3]:d>.4?Y[1]:Y[0])}}
        for(let i=0;i<9;i++){const a=t*1.1+i*.7,u=.2+fxRand(i,2)*.8,r=w*(.4+u)+4,q=Math.sin(a);if(q<-.2)continue;drop(X+Math.cos(a)*r,G-h*u+q*4,i%3?.8:1.6)}};
      if(mv==='arrive'){const s=k-7;puff(p,s,x-8,G,11);puff(p,s,x+9,G,11,FX_C.snow,3);ring(p,s,x,G+2,10,46,FX_C.snow,.25,8);if(s>=0&&s<20){const u=s/18;peak(x,24+u*4,10+u*9,s*.9,0,u<.35?FX_C.snow:u<.6?['#a88ab8','#e4b8d4','#fbe4f0','#ffffff']:Y);for(let i=0;i<10;i++){const a=s*1.2+i*.63,r=20+i%3*6;if(Math.sin(a)>-.3)drop(x+Math.cos(a)*r,G-10-i*1.6+Math.sin(a)*5,i%2?.7:1.3,u<.4?FX_C.snow:Y)}}
        if(s>=20&&s<36){const u=(s-20)/16;peak(x,28,s<23?26:20*(1-u*.4),16,u>.4?(u-.4)*1.7:0)}bits(p,k-27,x,G-22,16,Y,{sp:3,up:2.6,seed:4,life:13});glint(p,k-41,x-14,G-58,4,['#a8487e','#ff9cc0','#ffd8e6','#ffffff'])}
      if(mv==='idle'){const t=k%IDLE;for(const[s,X]of[[9,-3],[29,6]]){const u=t-s;if(u>=0&&u<9){const Q=G-8+u*u*.3;if(Q<G)drop(x+X,Q,1.2)}else if(u>=0&&u<16)for(let i=-2;i<=2;i++)if(fxRand(i+3,u)>(u-9)/7)p(x+X+i,G+1,Y[i<0?3:1])}
        if(t>=57&&t<70)for(let i=0;i<3;i++)glint(p,(t-57+i*3)%7,x-20+i*21,G-54+((i*17)%24),2+(i&1),['#a8487e','#ffb02e','#ffe89a','#ffffff'])}
      if(mv==='attack'){if(k>=3&&k<11)for(let i=0;i<12;i++){const u=(k*.13+i*.083)%1,a=i*2.4,r=46*(1-u)+8;drop(x+Math.cos(a)*r,G-40+Math.sin(a)*r*.8,u>.5?1.3:.6)}
        const s=k-11;if(s>=0&&s<4)ring(p,s,x,G-42,20,44,Y,.4,5);if(s>=0&&s<14)for(let i=0;i<8;i++){const a=i*.785+s*1.3,r=30+(i%3)*5;if(Math.sin(a)>-.2)drop(x+Math.cos(a)*r,G-46+Math.sin(a)*8,i%2?1:1.7)}
        if(s>=1){const u=clamp((k-13)/(LAND-13)),X=lerp(x-20,hx+35,u*u*(3-2*u)*.5+u*.5),g=clamp((s-1)/5),e=k<33?0:(k-33)/7;if(k<40)storm(X+(k>LAND?Math.sin(k)*2:0),58*g*(1-e*.5),(12+13*u)*(1+e*.5),k,e);if(k<LAND)puff(p,(k*2)%7,X+6,G,6,FX_C.snow,k>>2)}
        star(p,k-LAND,hx+42,G-28,14,Y);bits(p,k-LAND,hx+36,G-26,26,Y,{sp:4,up:2.4,seed:5,life:14});bits(p,k-LAND-6,hx+40,G-34,18,Y,{sp:3.4,up:2,seed:8});
        const d=k-34;if(d>=0){peak(hx+40,22,9,3,d>8?(d-8)/12:0)}}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x,G-42,18,Y,{sp:3.6,seed:2});if(k<12)for(let i=0;i<5;i++){const a=2.4+i*.5,r=8+k*4;drop(x+Math.cos(a)*r,G-40+Math.sin(a)*r+k*k*.35,2-k*.1)}if(mv==='stun'&&k>4&&k<22)for(let i=0;i<4;i++){const a=k*.4+i*1.571;drop(x+6+Math.cos(a)*22,G-72+Math.sin(a)*4,1.4)}}
      if(mv==='escape'){bits(p,k,x,G-42,18,Y,{sp:3.6,seed:2});if(k>=6&&k<19)for(let i=0;i<12;i++){const a=i*.524+k*1.4,r=26+(i%3)*(3+k*.3),c=k>13&&i%2?C.butter:Y;if(Math.sin(a)>-.3)drop(x+10+Math.cos(a)*r,G-42+Math.sin(a)*8,i%2?1:1.7,c)}
        star(p,k-19,x+10,G-38,18,C.butter);bits(p,k-19,x+10,G-38,26,C.butter,{sp:4,up:2.4,seed:6});puff(p,k-25,x-4,G,9);puff(p,k-25,x+24,G,9,FX_C.snow,3);
        if(k>=38&&k<48)for(let i=0;i<4;i++){const u=k-38;p(x+10-14-u*.8,G-20-i*3-u,'#ffffff')}
        if(k>=45){const u=clamp((k-45)/17),X1=x+10+112*u*u;for(let X=x-6;X<X1;X++)if(fxRand(Z(X),3)>(k-56)/16)for(let j=0;j<3;j++)p(X,G+1+j,C.butter[j===0?3:j===1?2:1]);puff(p,(k-45)%6,X1-14,G,5,FX_C.snow,k>>2)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[4][0],dx:5},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
