'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Pinwheel peacock: a bird made of green bamboo by the man at the pinwheel stall, who had twelve left over. It is the most beautiful bird in the world. It has checked.
{
  const C={bam:['#24531f','#5a9a34','#a6d650','#f2ffae'],node:['#7a5a1c','#c8952c','#ffd860','#fff6c0'],tan:['#6e4320','#b9803c','#ecc079','#fff0c4'],red:['#8a1430','#e2304a','#ff7a78','#ffd2c4'],white:['#8f9cc8','#dfe6f8','#ffffff','#ffffff'],ink:'#1a1038',
    p:[['#8a1430','#e8304c','#ff7f7c','#ffd8cc'],['#a24a10','#ff8c26','#ffc05c','#fff0c0'],['#a87a10','#ffd030','#fff07c','#fffde0'],['#1f7a34','#46cc56','#9cf58c','#e6ffd8'],['#106a86','#24bcd8','#7ef0f4','#e0ffff'],['#1c3f9e','#3c7cf0','#8cbcff','#dcecff'],['#5a2a9c','#a060f0','#d0a4ff','#f2e4ff'],['#98206e','#f04cae','#ff9cd4','#ffe0f2']]};
  const W=170,H=128,CX=78,GR=118,Z=Math.round,TAU=Math.PI*2,RAD=Math.PI/180,Q=Math.PI/2;
  // twelve pinwheels: seven outside, five inside. [how far round, how far out, how big, its two papers]
  const WH=[...Array(12)].map((_,i)=>i<7?[-43+i*24,36,7.6,[0,1,2,3,4,5,6][i],i%2]:[-33+(i-7)*31,20.5,5.6,[7,5,0,2,4][i-7],(i+1)%2]);
  const PALE=C.p.map(r=>[r[1],r[3],'#ffffff','#ffffff']);
  const EYE={open:['.kkk.','kwwkk','kwkkk','kwkkk','.kkk.'],proud:['.....','kkkkk','kwkkk','.kkk.','.....'],joy:['.....','.kkk.','k...k','.....','.....'],wide:['.kkkk.','kwwwwk','kwkkwk','kwkkwk','kwwwwk','.kkkk.'],hurt:['k...','.kk.','...k','.kk.','k...'],shut:['.....','k...k','.kkk.','.....'],mad:['kk...','kkkk.','kwkkk','kwkkk','.kkk.'],sad:['...k.','.kkkk','kwwkk','kwkkk','.kkk.'],back:['.kkk.','kkkwk','kkwwk','kkkwk','.kkk.']};
  const MIL=[0,0,0,0,0,0,0,0,0,0,0,0];
  function draw(p){
    const{x=0,by=0,lean=0,hd=[-21,-47],tilt=0,open=1,fa=0,sp=MIL,blur=0,eyes='proud',beak=0,lf=[-3,0],rf=[7,0],droop=MIL,cheek=0,lost=0,face=0,low=0,wing=0,flat=0,dy=0}=p,S=pxSheet(W,H),X=CX+x,B=GR-25+by-dy,G=GR-dy,mx=(a,b,u)=>a+(b-a)*u;
    // the tail
    const F=[X+11,B-1],one=i=>{const[a0,r,R,cl,alt]=WH[i];if(lost&&i===lost-1)return;const n=i<7?i:(i-7)*1.4+.6,a=(mx(94+(n*7)%17,a0,open)+fa+(i%2?1:-1)*droop[i])*RAD,rr=mx(18+n*4.4,r,open)*(1-low*.16),wx=F[0]+Math.sin(a)*rr*(1-flat*.8),wy=F[1]-Math.cos(a)*rr*(1+flat*.15)+droop[i]*.25;
      S.limb(F,[wx,wy],1.6,1.4,C.tan,1);const o=[],s=sp[i]*RAD,RX=Math.max(1.5,R*(1-flat*.55));
      for(let j=-9;j<=9;j++)for(let k=-9;k<=9;k++){const ux=k/RX*R,d=Math.hypot(ux,j);if(d>R+.4)continue;const th=((Math.atan2(j,ux)-s)%TAU+TAU)%TAU,q=Math.floor(th/Q),f=th-q*Q,u=d*Math.cos(f),v=d*Math.sin(f),l=(-k-j*1.2)/(R*1.5);
        const rp=(q+alt)%2?C.p[cl]:PALE[cl];let c=null;
        if(blur>.5){const w=Math.floor((th/TAU*8+d*.12))%2;c=C.p[cl][Math.max(0,Math.min(3,(w?2:1)+(d>R-1.2?1:0)+(l<-.45?-1:0)))];if(w&&d<R-1.2&&d>2.5&&f<.5)c=C.white[2]}
        else if(v<=u+.35&&u<=R)c=rp[l>.32?3:l>-.12?2:1];else if(v>u+.35&&v<=R*.62&&u>=v*.22-.4)c=rp[l>.4?1:0];
        if(c)o.push([wx+k,wy+j,c])}
      S.part(o,1);S.part([[wx,wy,C.node[3]],[wx+1,wy,C.node[2]],[wx,wy+1,C.node[2]],[wx+1,wy+1,C.node[0]]],0)};
    for(let i=0;i<7;i++)one(i);for(let i=7;i<12;i++)one(i);
    // legs: thin canes with a knee
    const leg=(f,hx,far)=>{const h=[X+hx,B+6],e=[X+f[0],G+f[1]-1],k=[(h[0]+e[0])/2+3.2,(h[1]+e[1])/2-1],r=far?C.tan:C.node;S.limb(h,k,2.6,2.2,r,1).limb(k,e,2.2,2,r,0);S.part([[k[0]-1,k[1],r[3]],[k[0],k[1],r[3]],[k[0]+1,k[1],r[1]]],0);S.part([[-5,1],[-4,1],[-3,0],[-3,1],[-2,0],[-1,0],[-1,1],[0,1],[1,0],[1,1],[2,1],[3,1]].map(([a,b])=>[e[0]+a,e[1]+b-1,r[a<-1?2:a<1?1:0]]),1)};
    leg(rf,7,1);leg(lf,1,0);
    // the body: one fat piece of bamboo, and a wing that is woven like a basket
    const c=Math.cos(lean*RAD),d=Math.sin(lean*RAD),at=(a,b)=>[X+a*c-b*d,B+a*d+b*c];
    {const o=[];for(let j=-11;j<=11;j++)for(let i=-15;i<=15;i++){const a=i*c+j*d,b=-i*d+j*c,e=(a/14.5)**2+(b/(9.6-(a>0?a*.1:0)))**2;if(e>1)continue;const l=-a*.018-b*.085,k=l>.52?3:l>.08?2:l>-.42?1:0,ar=a+b*b*.035;let r=C.bam;let q=C.bam[k];if(Math.abs(ar+6)<.8||Math.abs(ar-8.5)<.8)q=C.node[Math.min(3,k+1)];else if(Math.abs(ar+4.7)<.6||Math.abs(ar-9.8)<.6)q=C.bam[Math.max(0,k-1)];o.push([X+i,B+j,q])}S.part(o,1)}
    {const o=[],wy=-1-wing*5;for(let j=-9;j<=8;j++)for(let i=-8;i<=14;i++){const e=((i-2.5)/10)**2+(j/(5.6-(i>3?(i-3)*.32:0)))**2;if(e>1)continue;const w=(Math.floor((i+40)/3)+Math.floor((j+40)/2))%2,l=-i*.03-j*.13;let k=(w?2:1)+(l>.35?1:l<-.4?-1:0);if(e>.72)k=l>0?3:0;const[a,b]=at(i+1,j+wy);o.push([a,b,C.tan[Math.max(0,Math.min(3,k))]])}S.part(o,1)}
    // the neck, piece by piece
    const n0=at(-10,-3),n2=[X+hd[0]+(face?-3:4),B+25+hd[1]+4],n1=[n0[0]-7+(n2[0]-n0[0])*.1,n0[1]-10+(n2[1]-n0[1])*.1],N=u=>[(1-u)**2*n0[0]+2*u*(1-u)*n1[0]+u*u*n2[0],(1-u)**2*n0[1]+2*u*(1-u)*n1[1]+u*u*n2[1]];
    for(let i=0;i<4;i++){const a=N(i/4),b=N((i+1)/4),w=8.4-i*1.1;S.limb(a,b,w,w-1,C.bam,i?0:1)}
    for(let i=1;i<4;i++){const a=N(i/4),b=N(i/4+.02),t=Math.atan2(b[1]-a[1],b[0]-a[0])+Q,w=(8.4-i*1.1)/2+.7,o=[];for(let q=-w;q<=w;q+=.5){o.push([a[0]+Math.cos(t)*q,a[1]+Math.sin(t)*q,C.node[q*Math.sign(Math.cos(t))<-w*.2?3:q*Math.sign(Math.cos(t))<w*.4?2:1]])}S.part(o,0)}
    {const a=N(.1);S.blob([[a[0]-1,a[1]+2,5.4,2.2,C.red]],1);S.blob([[a[0]-4.5,a[1]+5.5,3,3,C.node]],1);S.part([[a[0]-5,a[1]+7,C.ink],[a[0]-4,a[1]+7,C.ink]],0)}
    // the head: a round knot of bamboo, half a stick for a beak, three beads on wires
    const hx=X+hd[0],hy=B+25+hd[1],ct=Math.cos(tilt*RAD),st=Math.sin(tilt*RAD),fc=face?-1:1,R=(a,b)=>[hx+fc*(a*ct-b*st),hy+a*st+b*ct];
    [[-1,-15,0],[4,-15,2],[8.5,-12,4]].forEach(([a,b,q],i)=>{const e=R(a,b);S.limb(R(2,-4),e,1.2,1.2,C.node,1);S.blob([[e[0],e[1],2.7,2.7,C.p[q]]],1)});
    {const o=6*beak,a=R(-5,-.5),b=R(-14,1-o*.25),e=R(-11.5,3+o*.7);if(beak>.2)S.limb(R(-5,2),e,3,1.4,C.node,1);S.limb(a,b,5,1.6,C.node,1);if(beak>.2)S.part([[...R(-7,2),C.red[0]],[...R(-8,2),C.red[0]]],0)}
    S.blob([[hx,hy,7.2,6.6,C.bam]],1);if(cheek)S.blob([[...R(-3,3),3.6*cheek+1,3*cheek+1,C.bam]],1);
    {const m=EYE[eyes],e=R(-1.5,-1);const o=[];for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++)if((i/4.4)**2+(j/3.7)**2<1)o.push([e[0]+i,e[1]+j,C.white[j>1||i>2?1:3]]);if(eyes!=='wide')S.part(o,0);S.part(m.flatMap((r,j)=>[...r].flatMap((h,i)=>h==='.'?[]:[[Z(e[0])+(face?2-i:i-2),Z(e[1])+j-2,h==='k'?C.ink:'#ffffff']])),0);
      if(eyes==='proud'||eyes==='shut'||eyes==='joy')S.part([[Z(e[0])+3*fc,Z(e[1])-1-(eyes==='proud'?1:0),C.ink],[Z(e[0])+4*fc,Z(e[1])-2-(eyes==='proud'?1:0),C.ink]],0);const k=R(1.5,3.8);S.part([[k[0],k[1],C.red[2]],[k[0]+1,k[1],C.red[2]],[k[0],k[1]+1,C.red[2]],[k[0]+1,k[1]+1,C.red[2]]],0)}
    return S.done()}
  const B0={x:0,by:0,lean:0,hd:[-21,-47],tilt:0,open:1,fa:0,sp:MIL,blur:0,eyes:'proud',beak:0,lf:[-3,0],rf:[7,0],droop:MIL,cheek:0,lost:0,face:0,low:0,wing:0,flat:0,dy:0,dx:-6};
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)?b.map((v,i)=>mix(a[i],v,u)):b,SNAP='sp blur eyes lost face'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const A=f=>MIL.map((_,i)=>f(i)),ez=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},pos=i=>i<7?i:(i-7)*1.4+.6;
  // the breeze goes through the tail from one side to the other. One wheel, at the very top, does not turn
  const LAZY=2,breeze=t=>A(i=>(i===LAZY?360*ez((t-41)/12):180*ez((t-1-pos(i)*1.3)/12))+180*ez((t-50-pos(i)*.5)/15));
  const walk=a=>({lf:[-3-Math.cos(a)*7,-Math.max(0,Math.sin(a))*6],rf:[7+Math.cos(a)*7,-Math.max(0,-Math.sin(a))*6],by:-Math.abs(Math.sin(a))*1.6});
  const LAND=20,DROOP=A(i=>[14,34,8,26,40,12,30,6,30,16,36,20][i]);
  const HIT={dx:4,lean:12,hd:[-9,-49],tilt:24,beak:1,eyes:'hurt',droop:DROOP,fa:14,wing:1,lf:[-9,-3],sp:A(i=>i*37%90)};
  const M=MONSTERS.pinwheel={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:76,moves:{
    // it comes in like a queen, with its tail behind it, and does not look at anybody. Then it looks if anybody is looking. Then: LOOK
    arrive:track([[(k,u)=>({...walk(k*.62),dx:78-84*u,open:0,hd:[-22+Math.sin(k*1.24)*1.5,-49],tilt:9,eyes:'shut'}),25],[{open:0,hd:[-22,-49],tilt:9,eyes:'shut'},3,2],[{open:0,hd:[-23,-46],eyes:'open'},6,2],[{open:-.1,by:5,hd:[-25,-34],tilt:-6,eyes:'shut',lean:-5,cheek:.6},4,3],[k=>({open:1,by:-3,hd:[-20,-52],tilt:8,eyes:'joy',wing:1,beak:1,sp:A(i=>(k+1)*24)}),7,6,'back'],[(k,u)=>({sp:A(i=>168+192*(1-(1-u)**2)),hd:[-21,-47-Math.sin(u*3.1)*2],eyes:'proud'}),14,3]]),
    // a breeze, and everything turns, except one. It looks at that one. It blows. It turns. Life is beautiful
    idle:track([[k=>({sp:breeze(k),hd:[-21+Math.sin(k*.4)*1.4,-47+Math.sin(k*.8)*.8],by:Math.sin(k*.35)*.7}),19],[k=>({sp:breeze(19+k),face:1,hd:[-9,-44],eyes:'open'}),5,3],[k=>({sp:breeze(24+k),face:1,hd:[-7,-44],eyes:'mad',tilt:4}),9,3],[k=>({sp:breeze(33+k),face:1,hd:[-12,-43],tilt:12,cheek:1,eyes:'shut',by:1}),5,3],[k=>({sp:breeze(38+k),face:1,hd:[-4,-47],tilt:-4,beak:.6,eyes:'shut'}),6,2],[k=>({sp:breeze(44+k),face:1,hd:[-7,-46],eyes:'wide'}),6,3],[k=>({sp:breeze(50+k),hd:[-19,-48-Math.sin(k*1.05)*1.5],by:-Math.sin(k*1.05)*1.5,wing:.4+Math.sin(k*1.05)*.3,beak:.5,eyes:'joy',tilt:5}),12,3],[k=>({sp:breeze(62+k)}),10,5]]),
    // the tail is folded, and then it is not
    attack:track([[k=>({open:.55,by:2,dx:-12,hd:[-20,-42],eyes:'mad',sp:A(()=>-k*10)}),3,3],[k=>({open:.12,by:6,lean:7,hd:[-13,-36],tilt:12,cheek:1,eyes:'mad',lf:[-7,0],rf:[10,0],dx:-17,sp:A(()=>-30-k*22),blur:k>3?1:0}),11,4],[k=>({open:1.04,by:-3,lean:-7,fa:-14,hd:[-25,-48],tilt:-6,beak:1,wing:1,eyes:'mad',lf:[-9,0],rf:[11,0],dx:-17,sp:A(()=>k*31),blur:1}),4,3,'in'],[(k,u)=>({open:1.04,by:k%2,lean:-9,fa:-16+(k%2)*2,hd:[-28,-41+(k%2)],tilt:-4,beak:1,wing:1,eyes:'shut',lf:[-9,0],rf:[11,0],dx:-16+14*u,sp:A(()=>124+k*31),blur:1}),13,1],[k=>({by:2,hd:[-20,-41],eyes:'wide',beak:.4,dx:-2,droop:A(i=>i%3*3),sp:A(()=>k*28)}),4,3],[(k,u)=>({dx:-2-4*u,...walk(u*6.28),hd:[-21,-47],eyes:'proud',sp:A(()=>112+68*ez(u))}),9,2]]),
    hurt:[[{...B0,...HIT},2],[{...B0,...HIT,dx:9,lean:16,hd:[-5,-45],tilt:32,fa:20},4],[{...B0,dx:2,hd:[-15,-46],tilt:8,eyes:'wide',droop:DROOP.map(v=>v*.45),fa:6,beak:.4},3],[{...B0,dx:-4,hd:[-20,-46],eyes:'mad',droop:DROOP.map(v=>v*.12)},2]],
    // nothing turns any more. One falls off. It blows on the rest, as hard as a bird can. That was too hard
    escape:track([[HIT,3,1],[{...HIT,dx:9,lean:16,hd:[-5,-45],tilt:32,fa:20},4,2],[{dx:4,by:3,hd:[-22,-34],tilt:-14,eyes:'sad',droop:DROOP.map(v=>v*.8),fa:16,low:1,lost:7},8,4],[{dx:4,by:3,face:1,hd:[-9,-39],eyes:'sad',droop:DROOP.map(v=>v*.8),fa:16,low:1,lost:7},6,3],[{dx:4,by:4,face:1,hd:[-13,-38],tilt:14,cheek:1,eyes:'shut',droop:DROOP.map(v=>v*.7),fa:14,low:.6,lost:7},5,3],[k=>({dx:4,face:1,hd:[-4,-43],tilt:-6,beak:.8,eyes:'shut',fa:-28*(k/6),lost:7,sp:A(()=>k*k*4),blur:k>4?1:0}),7,3],[k=>({dx:4,by:-1-(k%2),fa:-30,face:1,hd:[-9,-46],eyes:'wide',lost:7,sp:A(()=>k*31),blur:1,lf:[-1,k>2?2:0],rf:[5,k>2?2:0]}),6,2],
      [(k,u)=>({dx:4+112*u**1.7,rise:Z(74*u**1.35),by:-2,fa:-30+(k%2)*2,lean:9,hd:[-20,-37+Math.sin(k)*1.5],tilt:-8,beak:1,wing:k%2,eyes:'wide',lost:7,sp:A(()=>k*31),blur:1,lf:[-6+Math.sin(k*1.3)*6,3],rf:[6-Math.sin(k*1.3)*6,3]}),26,2]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T;
      // wind you can see: a long line with a curl at the end
      const gust=(X,Y,n,c,cu)=>{for(let i=0;i<n;i++){const y=Y+Math.sin((X+i)*.09)*1.6;p(X+i,y,c[i<n*.4?0:i<n*.75?1:2]);if(i<n*.6&&n>17)p(X+i+3,y+1,c[i<n*.3?1:2])}if(cu)for(let a=0;a<14;a++){const q=a*.42;p(X-Math.sin(q)*(5-a*.22),Y-5+a*.1+Math.cos(q)*(5-a*.22),c[0])}},WIND=['#ffffff','#c8ecff','#7fb4e8','#ffffff'];
      const petal=(X,Y,c,t)=>{const w=t%4;p(X,Y,c[1]);p(X+2,Y-1,c[2]);p(X-1,Y-1,c[3]);p(X-2,Y,c[1]);if(w<2){p(X,Y-1,c[2]);p(X+1,Y,c[2]);p(X,Y+1,c[1]);p(X+1,Y+1,c[0]);p(X-1,Y,c[2])}else{p(X+1,Y-1,c[2]);p(X-1,Y+1,c[1])}};
      if(mv==='arrive'){for(let i=0;i<4;i++)puff(p,k-4-i*6,x+62-i*18,G,3,FX_C.snow,i);puff(p,k-35,x-4,G,6);ring(p,k-39,x+6,G-28,12,52,C.p[2],.9,8);for(let i=0;i<7;i++){const a=(-43+i*24)*RAD;glint(p,k-40-i,x+5+Math.sin(a)*47,G-27-Math.cos(a)*47,2+i%2)}bits(p,k-38,x+4,G-46,22,['#ffffff',C.p[0][2],C.p[2][2],C.p[4][2]],{sp:3,up:2,seed:3,life:16})}
      if(mv==='idle'){const t=k%72;if(t<18)for(let i=0;i<3;i++)gust(x-64+t*7-i*17,G-62+i*15,18-i*3,WIND,i===1);if(t>=38&&t<45)for(let i=0;i<3;i++)p(x+4+(t-38)*2+i*3,G-50-(t-38)*1.4-i,'#ffffff');if(t>=50&&t<62)for(const[i,a,b]of[[0,-42,-52],[3,-36,-66],[6,-48,-64]])if(t>=50+i&&t<58+i){const Y=G+b-(t-50-i),X=x+a;for(const[c,d]of[[-1,-1],[1,-1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[-1,1],[0,1],[1,1],[0,2]])p(X+c,Y+d,c<0&&d<1?C.p[7][2]:C.p[7][1])}}
      if(mv==='attack'){if(k>5&&k<15)for(let i=0;i<9;i++){const u=((k-5)*.13+i*.11)%1,a=i*2.4,r=46*(1-u)+10;p(x+22+Math.cos(a)*r,G-24+Math.sin(a)*r*.6,WIND[i%3]);p(x+22+Math.cos(a)*(r+2),G-24+Math.sin(a)*(r+2)*.6,WIND[2])}
        puff(p,k-6,x-8,G,5);puff(p,k-15,x+12,G,8);puff(p,k-15,x-12,G,6,FX_C.snow,3);
        if(k>=16&&k<36){const t=k-16,on=k<32?1:0;for(let i=0;i<11;i++){const X=x-22-((t*15+i*37)%150),Y=G-7-i*6.2;if((on||X<x-22-(k-31)*30)&&t*15+20>x-22-X)gust(X,Y,20+i%4*7,WIND,i%3===0)}
          for(let i=0;i<22;i++){const q=t*9+i*23,X=x-24-q%165,Y=G-10-(i*17)%62+Math.sin(q*.07+i)*6;if(q<170+i*9&&t*9+12>x-24-X)petal(X,Y,C.p[i%8],t+i)}
          for(let i=0;i<9;i++){const X=hx+76-((t*11+i*19)%90);p(X,G+(i%3),'#ffffff');p(X+1,G-1-(t+i)%4,'#dcecff')}}
        star(p,k-LAND,hx+50,G-28,14,WIND);puff(p,k-LAND,hx+34,G,9);puff(p,k-LAND-4,hx+20,G,8,FX_C.snow,5);for(const t of[22,26,30])puff(p,k-t,x+4,G,4,FX_C.snow,t)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,x-10,G-34,10,FX_C.gold);for(let i=0;i<10;i++){const u=k-i*.3;if(u>0&&u<17){petal(x+4+(fxRand(i,3)-.4)*u*4.4,G-44-u*2.4*fxRand(i,5)+u*u*.24,C.p[i%8],k+i)}}}
      if(mv==='escape'){const u=k-8;if(u>=0&&u<44){const X=x+40-Math.min(u,26)*.4,Y=G-6-(u<5?(5-u)*3.4:Math.abs(Math.sin((u-5)*.45))*Math.max(0,9-u*.5)),s=-Math.min(u,26)*7*RAD;if(u<36||u%2)for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j);if(d>7)continue;const th=((Math.atan2(j,i)-s)%TAU+TAU)%TAU,q=Math.floor(th/Q),f=th-q*Q,a=d*Math.cos(f),b=d*Math.sin(f),r=q%2?C.p[6]:PALE[6];if(b<=a+.35)p(X+i,Y+j,r[1]);else if(b<=4.6&&a>=b*.22-.4)p(X+i,Y+j,r[0])}}
        if(k>25&&k<34)for(let i=0;i<4;i++)p(x+10+(k-26)*2+i*4,G-44-i*3,WIND[0]);for(let i=0;i<5;i++)puff(p,k-34-i*2,x-14+i*9,G,7,FX_C.snow,i);ring(p,k-39,x+4,G+1,8,40,FX_C.snow,.22,9)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
