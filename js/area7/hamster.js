'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Saturn hamster: a round hamster with a whole small planet to itself. It runs along the ring as if the ring were a wheel, and
// that is what makes the planet turn. Its cheeks are full of star seeds. When it stops running, the ring does not.
{
  const C={fur:['#8a4a2c','#d98440','#f8b868','#ffe3a6'],far:['#6c3626','#a85e34','#cc8448','#e8a868'],cream:['#c9a08a','#f4dcc0','#fff4e0','#ffffff'],pink:['#a84a5c','#f08a94','#ffb8ba','#ffe0dc'],
    sea:['#14445e','#1f8290','#46c0b4','#a4f0d4'],band:['#8a5a66','#d8a08c','#fbdcb4','#fff6dc'],cap:['#7d94c8','#c4d8f6','#eef6ff','#ffffff'],star:['#c4761c','#ffc93a','#fff0a0','#ffffff'],ink:'#1c1230'};
  const W=150,H=112,CX=74,GR=104,A=47,B=12.5,RAD=20,TAU=Math.PI*2,R0=Math.round,rd=d=>d*Math.PI/180;
  const SEED=['..s..','.sSs.','sSSss','.sss.','.s.s.'],SK={s:C.star[1],S:C.star[3]};
  // the hamster, facing left, its feet on row 40 of a small sheet of its own
  function ham(o){
    const{mode='run',leg=0,eyes='open',mouth='w',cheek=1,ear=0,bob=0,look=0}=o,S=pxSheet(56,56),X=28,Y=40-bob,K={k:C.ink,w:'#ffffff',p:C.pink[1],m:'#a83a58',c:'#5a7ad0'};
    const face=(x,y)=>{ // x,y: the near eye
      if(eyes==='open')S.map(['.kk.','kwkk','kkkk','.kc.'],K,x-1+look,y-1);else if(eyes==='wide')S.map(['.kkk.','kwwkk','kwkkk','kkkwk','.kkk.'],K,x-2+look,y-2);else if(eyes==='shut')S.map(['k..k','.kk.'],K,x-1,y);else if(eyes==='happy')S.map(['.kk.','k..k'],K,x-1,y);
      else if(eyes==='hurt')S.map(['kk..','..k.','kk..'],K,x-1,y-1);else S.map(['.kkk.','k...k','k.k.k','k.kk.','.k...'],K,x-2,y-2)};
    const nose=(x,y)=>S.map(['pp','.k'],K,x,y).map({w:['k.k','.k.'],o:['kk','mk'],oh:['.kk','kmm','kmm','.kk'],grit:['kkkk','wkwk']}[mouth],K,x+1,y+2);
    const fat=.5+cheek*.5;
    if(mode==='sit'){ // upright, with something to eat
      S.limb([X+8,Y-2],[X+11,Y-3],2.4,1.6,C.pink,1).blob([[X-4,Y-1,3.6,1.8,C.pink],[X+4,Y-1,3.6,1.8,C.pink]],0);
      S.blob([[X-3,Y-22,2.8,3,C.far],[X+5,Y-22,2.8,3,C.far]],1);
      S.blob([[X+1,Y-8,9.4,8.4,C.fur],[X-1,Y-15,8.6,7.4,C.fur]],1,(x,y,t)=>x<X+1&&y>Y-9&&(x-X+4)**2/40+(y-Y+4)**2/30<1?C.cream[Math.max(1,t)]:null);
      S.blob([[X-7,Y-12,4.4*fat+1,4*fat+.6,C.cream],[X+3,Y-11.5,4.8*fat,4*fat+.4,C.cream]],0);nose(X-6,Y-15);face(X-1,Y-17);
      const h=ear;S.limb([X+1,Y-7],[X-4,Y-9-h],3,2.6,C.fur,1);if(o.seed)S.map(SEED,SK,X-9,Y-12-h,1);S.blob([[X-4,Y-9-h,1.8,1.6,C.pink]],1);return S}
    if(mode==='lie'){ // flat on its belly, arms and legs out
      S.limb([X-6,Y-2],[X-13,Y-1],3,2.6,C.fur,1).limb([X+7,Y-2],[X+13,Y-1],3,2.6,C.far,1).blob([[X-14,Y-1,2,1.6,C.pink],[X+14,Y-1,2.2,1.6,C.pink]],0);
      S.blob([[X-6,Y-12,2.6,2.6,C.far],[X,Y-13,2.6,2.6,C.fur]],1).blob([[X+3,Y-5,10,5.4,C.fur],[X-4,Y-6,8,6,C.fur]],1);S.blob([[X-7,Y-3.6,6*fat,3.4*fat,C.cream]],0);nose(X-13,Y-7);face(X-6,Y-8);return S}
    if(mode==='hang'){ // holding on by two paws, everything else in the air
      const s=leg%2?2:-2;S.limb([X+4,Y+8],[X+7+s,Y+13],3.2,2.6,C.far,1).limb([X-2,Y+9],[X-3-s,Y+14],3.2,2.6,C.fur,1).blob([[X+7+s,Y+14,2.2,1.6,C.pink],[X-3-s,Y+15,2.2,1.6,C.pink]],0);
      S.limb([X+4,Y-4],[X+5,Y-13],3,2.6,C.far,1);S.blob([[X+5,Y-5,2.6,2.6,C.far]],1).blob([[X+1,Y+4,8.6,8,C.fur],[X,Y-1,8,7,C.fur]],1,(x,y,t)=>(x-X+4)**2/26+(y-Y-6)**2/26<1?C.cream[Math.max(1,t)]:null);
      S.blob([[X-5,Y+2,5*fat,4*fat,C.cream]],0);nose(X-8,Y-2);face(X-2,Y-3);S.limb([X-4,Y-5],[X-4,Y-13],3,2.6,C.fur,1).blob([[X-4,Y-14,2,1.8,C.pink],[X+5,Y-14,2,1.8,C.pink]],1);return S}
    // on all fours: running (four steps), braking, or whirling its legs in the air
    const f=mode==='brake'?[[-6,-1],[-4,0],[-7,0],[-5,-1]]:[[[-6,-1],[5,-2],[3,0],[-4,-2]],[[-2,0],[1,-1],[6,-2],[-6,-2]],[[3,-1],[-4,0],[5,-3],[-2,0]],[[1,-3],[-5,-1],[-1,0],[4,-1]]][leg&3];
    const dn=(x,q,r)=>{S.limb([x,Y-5],[x+q[0]*.9,40-1+q[1]-(bob?Math.min(bob,1):0)],3.6,2.8,r,1).blob([[x+q[0]*.9-1,40-.6+q[1]-(bob?Math.min(bob,1):0),2.3,1.5,C.pink]],0)};
    dn(X-3,f[1],C.far);dn(X+8,f[3],C.far);S.limb([X+11,Y-7],[X+15,Y-9+(leg&1)],2.4,1.6,C.pink,1);
    S.blob([[X-9,Y-19+(ear>1?2:0),2.8,3,C.far]],1);
    S.blob([[X+3,Y-9,10,8.4,C.fur],[X-5,Y-11,8.4,7.6,C.fur]],1,(x,y,t,nx,ny)=>ny>.62&&x>X-3?C.cream[Math.max(0,t)]:null);
    S.blob([[X-1+ear,Y-19+(ear>1?3:0),3.2,3.2,C.fur]],1).blob([[X-1+ear,Y-18.6+(ear>1?3:0),1.7,1.8,C.pink]],0);
    S.blob([[X-7,Y-7.4,6.2*fat,4.8*fat,C.cream]],0);if(cheek>.6)S.part([[X-9,Y-7,C.star[1]],[X-8,Y-8,C.star[2]],[X-7,Y-7,C.star[1]],[X-8,Y-6,C.star[1]],[X-4,Y-6,C.star[1]]]);
    nose(X-13,Y-12);face(X-7,Y-13);dn(X-5,f[0],C.fur);dn(X+6,f[2],C.fur);return S;
  }
  // which colour the planet is where: a snowy cap, bands, one big storm
  const sky=(lat,lon,t)=>{const w=Math.sin(lon*3)*.05+Math.sin(lon*5+1)*.03;lat+=w;if(lat<-.98)return C.cap[t];
    const q=((lon%TAU)+TAU)%TAU,e=((q-2)/.55)**2+((lat+.14)/.27)**2;if(e<1)return e<.32?C.cream[t]:e<.6?C.pink[t]:C.band[t];if(((q-4.7)/.26)**2+((lat+.16)/.13)**2<1||((q-5.3)/.16)**2+((lat+.24)/.09)**2<1)return C.cap[t];
    return(lat<-.42&&lat>-.68)||(lat>.02&&lat<.2)||(lat>.68&&lat<.84)?C.band[t]:C.sea[t]};
  function draw(p){
    const{x=0,y=18,tilt=-10,spin=0,turn=0,ring=1,h=null,flat=1,rad=RAD}=p,S=pxSheet(W,H),X=CX+x,cy=GR-RAD-y,an=rd(-tilt),c=Math.cos(an),s=Math.sin(an),b=B*flat;
    // the ring: two bands with a gap, and lumps of ice that show which way it goes
    const back=[],front=[],at=a=>[X+Math.cos(a)*A*.9*c+Math.sin(a)*b*.9*s,cy-Math.cos(a)*A*.9*s+Math.sin(a)*b*.9*c];
    if(ring){const RY=Math.ceil(Math.abs(A*s)+b)+4;for(let j=-RY;j<=RY;j++)for(let i=-A-1;i<=A+1;i++){const u=i*c-j*s,v=i*s+j*c;let q=Math.hypot(u/A,v/b),side=v>=0;const lip=q>1&&v>0&&Math.hypot(u/A,(v-2.2)/b)<=1;if(!lip&&(q>1||q<.74))continue;
        const th=(Math.atan2(v/b,u/A)*180/Math.PI+spin+720)%30,ice=th<7&&q>.9||th>15&&th<20&&q<.84;let col=lip?'#7a3f52':q>.9?(v<0?'#d8a06a':'#ffd98c'):q>.86?'#8a5468':(v<0?'#b87a74':'#f0a89a');if(!lip&&ice)col=v<0?'#f0d8b8':'#ffffff';else if(!lip&&q>.965)col=v<0?'#b87a5a':'#fff2c4';
        (side?front:back).push([X+i,cy+j,col])}}
    S.part(back);
    const T=h&&ham(h),low=h&&h.mode==='hang'?13:0,hp=h&&(h.at!=null?at(rd(h.at)):[X+h.x,cy+h.y]),behind=h&&h.at!=null&&Math.sin(rd(h.at))<-.12;
    const put=()=>{const k=h.k||1,r=rd(-(h.rot||h.lean||0)),cc=Math.cos(r)/k,ss=Math.sin(r)/k,o=[],P=h.rot?28:40,hx=R0(hp[0]),hy=R0(hp[1])+low-(h.rot?12:0);for(let j=-32;j<=22;j++)for(let i=-26;i<=26;i++){const a=R0(28+(h.flip?-1:1)*(i*cc-j*ss)),d=R0(P+i*ss+j*cc),q=T.g[d]&&T.g[d][a];if(q)o.push([hx+i,hy+j,q])}S.part(o,1)};
    if(behind)put();
    const o=[];for(let j=-rad;j<=rad;j++)for(let i=-rad;i<=rad;i++){const d=(i*i+j*j)/(rad*rad+4);if(d>1)continue;const z=Math.sqrt(1-d),u=(i*c-j*s)/rad,v=(i*s+j*c)/rad,l=-.5*i/rad-.62*j/rad+.6*z+((i+j)&1?.05:0),t=l>.84?3:l>.3?2:l>-.16?1:0;
      const vv=Math.asin(Math.max(-1,Math.min(1,v-.12))),lon=Math.asin(Math.max(-1,Math.min(1,u/Math.max(.05,Math.cos(vv)))))-turn;let k=t;if(ring){const w=v*rad/b;if(w>.2&&Math.hypot(i/A,(j*1+3)/b)<1.02&&Math.hypot(i/A,(j+3)/b)>.7)k=Math.max(0,t-1)}o.push([X+i,cy+j,sky(vv,lon,k)])}
    S.part(o,1);if(ring)S.part(front,1);if(h&&!behind)put();
    return S.done();
  }
  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i,n>1?i/(n-1):0)),ease=u=>u*u*(3-2*u),mix=(a,b,u)=>a+(b-a)*u,BOB=[0,2,1,2];
  const gallop=(i,o={})=>({at:155,leg:i&3,bob:BOB[i&3],...o});
  // it runs, and stops for something out of its cheek; the ring takes it along while it eats; it looks up, and has to run back
  const idle=t=>{const i=t>>1,q={spin:t*1.875,turn:t/80*TAU,y:18+(i%4===1?1:0),tilt:-10};
    if(t<28)return{...q,h:gallop(i)};if(t<32)return{...q,y:18,tilt:-12,h:{at:155,mode:'brake',lean:-7,eyes:'open',mouth:'o'}};
    const at=155-(t-31)*1.875;if(t<37)return{...q,y:18,h:{at,mode:'sit',eyes:'open',cheek:1.15,ear:0}};if(t<41)return{...q,y:18,h:{at,mode:'sit',eyes:'open',cheek:.9,seed:1,ear:-1}};
    if(t<56)return{...q,y:18,h:{at,mode:'sit',eyes:'happy',seed:1,ear:i&1,cheek:i&1?1:.8,mouth:i&1?'o':'w'}};if(t<60)return{...q,y:18,h:{at,mode:'sit',eyes:'wide',cheek:1.15,mouth:'oh'}};
    return{...q,y:18+(i&1),tilt:-10-R0(Math.sin((t-60)/20*3.14)*3),h:gallop(i,{at:mix(103,155,ease(Math.min(1,(t-60)/17))),eyes:t<74?'shut':'open',mouth:t<74?'grit':'w',lean:t<74?6:0})}};
  const THROWN={dx:6,y:17,tilt:-25,turn:.5,spin:6,h:{x:-40,y:-14,rot:120,leg:1,eyes:'hurt',mouth:'oh',cheek:.4}},HANG=l=>({dx:7,y:24,tilt:-15,turn:.4,spin:3,h:{at:163,mode:'hang',leg:l,eyes:'wide',mouth:'oh',cheek:.5}});
  const come=t=>{const b=t<11?Math.sin(t/11*3.14)*27:Math.sin((t-11)/9*3.14)*14,dx=R0(96-t*5.1),hx=128-t*4.6-(t>12?(t-12)*.9:0);return{dx,y:R0(Math.max(0,b)),tilt:R0(Math.sin(t*.62)*16),spin:t*9,turn:-t*.26,h:hx<118?{x:R0(hx-dx),y:RAD+R0(Math.max(0,b))+1,...{leg:(t>>1)&3,bob:BOB[(t>>1)&3],eyes:'open',mouth:'oh'}}:null}};
  const M=MONSTERS.hamster={draw,w:W,h:H,x:CX,g:GR,land:19,gone:58,moves:{
    // the planet comes bouncing by like a lost beach ball, with its owner after it. A leap, a somersault, and they are off the ground
    arrive:[...N(10,i=>[come(i*2),2]),[{dx:-4,y:0,tilt:6,spin:180,turn:-5,h:{x:39,y:RAD+1,mode:'brake',lean:8,eyes:'shut',mouth:'grit'}},2],...N(5,(i,u)=>[{dx:R0(-4+u*3),y:i%2,tilt:6-i,spin:182+i,turn:-5.1,h:{x:R0(mix(34,-38,u)),y:R0(mix(4,-8,u)-Math.sin(u*3.14)*30),rot:-60-u*280,leg:i&3,eyes:i<3?'happy':'wide',mouth:'oh'}},2]),
      [{y:2,tilt:-27,spin:188,turn:-5.2,h:{at:158,mode:'lie',eyes:'shut',mouth:'grit'}},2],[{y:3,tilt:-20,spin:189,turn:-5.3,h:{at:157,mode:'lie',eyes:'wide',mouth:'o'}},2],[{y:4,tilt:-1,spin:191,turn:-5.5,h:{at:156,mode:'brake',lean:9,eyes:'wide',mouth:'oh'}},2],[{y:5,tilt:-14,spin:194,turn:-5.7,h:{at:155,mode:'brake',lean:-5,eyes:'open',mouth:'o'}},2],
      ...N(8,(i,u)=>[{y:R0(5+ease(u)*14),tilt:R0(-12+Math.sin(u*6)*3),spin:196+i*2.9,turn:-5.7+u*-.55,h:gallop(i,{eyes:i<4?'happy':'open'})},2])],
    idle:N(40,i=>[idle(i*2),2]),
    // runs faster and faster, and stops dead. The ring goes on without it, drops over the student like a hoop, and comes back
    attack:[[{tilt:-12,h:gallop(0,{lean:4})},1],...N(8,i=>[{y:18+(i&1)*2,x:-(i>>1),tilt:-13-i,spin:i*13,turn:i*.35,h:gallop(i,{lean:9,eyes:i>1?'shut':'open',mouth:'grit'})},1]),[{x:5,y:19,tilt:-3,spin:112,turn:2.8,h:{at:153,mode:'brake',lean:-20,eyes:'wide',mouth:'oh',ear:2}},2],
      [{x:3,ring:0,turn:2.9,tilt:-10,h:{x:-41,y:6,mode:'brake',eyes:'open',mouth:'o'}},2],[{x:2,ring:0,turn:3,h:{x:-41,y:6,leg:1,eyes:'wide',mouth:'oh',ear:1}},1],...N(4,(i,u)=>[{ring:0,turn:3,h:{x:R0(mix(-36,-2,u)),y:R0(mix(4,-19,u)-Math.sin(u*3.14)*9),leg:i&3,eyes:'wide',mouth:'oh'}},1]),
      ...N(10,i=>[{ring:0,y:18-(i%4===1?1:0),x:R0(Math.sin(i*.9)*3),tilt:R0(-10+i*1.5),turn:3+i*.24,h:{x:R0(Math.sin(i*.9+1)*5),y:-19,leg:i&3,bob:BOB[i&3],lean:R0(Math.cos(i*.9)*9),eyes:i<4?'wide':'open',mouth:i<4?'oh':'w'}},2]),
      [{y:17,tilt:9,spin:12,turn:5.4,h:{x:-3,y:-24,leg:1,eyes:'wide',mouth:'o'}},1],[{y:16,tilt:-3,spin:10,turn:5.5,h:{x:-16,y:-25,leg:2,eyes:'open'}},1],[{y:18,tilt:-14,spin:9,turn:5.7,h:{x:-31,y:-9,leg:3,eyes:'open'}},1],[{y:17,tilt:-16,spin:6,turn:5.9,h:{at:155,mode:'lie',eyes:'shut',mouth:'w'}},2],...N(3,i=>[{y:18,tilt:-11,spin:-6+i*2,turn:6+i*.09,h:gallop(i+1)},2])],
    hurt:[[THROWN,2],[HANG(0),2],[HANG(1),2],[{dx:4,y:20,tilt:-13,turn:.2,h:{at:158,mode:'lie',eyes:'shut',mouth:'grit',cheek:.7}},3],[{dx:1,tilt:-11,h:{at:155,mode:'brake',eyes:'open',mouth:'o'}},2]],
    stun:[[THROWN,2],...N(6,i=>[{...HANG(i&1),dx:5,tilt:-15+(i&1)},3]),[{dx:4,y:20,tilt:-13,turn:.2,h:{at:158,mode:'lie',eyes:'shut',mouth:'grit',cheek:.7}},3],[{dx:1,tilt:-11,h:{at:155,mode:'brake',eyes:'open',mouth:'o'}},2]],
    // it nearly saves itself, falls flat, and the ring carries it round and round while the planet floats off with it
    escape:[[THROWN,3],...N(5,i=>[{dx:7,y:19,tilt:i&1?-16:-6,spin:8+i*9,turn:.6+i*.1,h:{at:152-i*3,leg:i&3,bob:1,lean:i&1?-12:10,eyes:'wide',mouth:'oh',cheek:.6}},1]),[{dx:7,y:17,tilt:-18,spin:50,turn:1.1,h:{at:140,mode:'lie',eyes:'hurt',mouth:'oh',cheek:.4}},3],
      ...N(28,(i,u)=>{const a=(i*9+i*i*.42)*1.35,at=140-a,k=Math.sin(rd(at))<0?.86:1;return[{dx:R0(7+u*u*46),y:R0(18+Math.sin(i*.5)*1.5),rise:R0(u*u*108+u*3),tilt:R0(-14+Math.sin(i*.45)*7),spin:50+a,turn:1.1+a*.022,h:{at,k,mode:'lie',eyes:i<4?'wide':'dizzy',mouth:i%6<3?'o':'oh',cheek:Math.max(.2,.7-u),flip:Math.cos(rd(at))>.35&&Math.sin(rd(at))<0}},2]}),[{dx:190,rise:120},3]],
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,GOLD=C.star;
      const seed=(X,Y,s=0)=>SEED.forEach((q,j)=>[...q].forEach((c,i)=>{if(c!=='.')p(R0(X)+i-2,R0(Y)+j-2,s?C.star[2]:SK[c])}));
      // the ring by itself. (px,py,r): a planet or a student that its far side goes behind
      const hoop=(X,Y,a,b,tilt,spin,hide)=>{const an=rd(-tilt),c=Math.cos(an),s=Math.sin(an),RY=Math.ceil(Math.abs(a*s)+b)+4,iy=1-12/a;for(let j=-RY;j<=RY;j++)for(let i=-a-1;i<=a+1;i++){const u=i*c-j*s,v=i*s+j*c,q=Math.hypot(u/a,v/b),lip=q>1&&v>0&&Math.hypot(u/a,(v-2.2)/b)<=1;if(!lip&&(q>1||q<iy))continue;if(v<0&&hide&&hide(X+i,Y+j))continue;
        const th=(Math.atan2(v/b,u/a)*180/Math.PI+spin+7200)%30;const w=(q-iy)/(1-iy),ice=th<7&&w>.6||th>15&&th<20&&w<.4;p(R0(X+i),R0(Y+j),lip?'#7a3f52':ice?(v<0?'#f0d8b8':'#ffffff'):w>.86?(v<0?'#b87a5a':'#fff2c4'):w>.6?(v<0?'#d8a06a':'#ffd98c'):w>.44?'#8a5468':(v<0?'#b87a74':'#f0a89a'))}};
      if(mv==='arrive'){for(const[t,X]of[[11,40],[20,-4]]){for(const d of[-12,12])puff(p,k-t,x+X+d,G,8,FX_C.snow,t+d+20);ring(p,k-t,x+X,G+1,6,32,FX_C.snow,.25,8)}for(let i=0;i<7;i++)puff(p,k-6-i*3,x+116-i*14,G,3,FX_C.snow,i+4);puff(p,k-22,x+38,G,6,FX_C.snow,3);star(p,k-32,x-40,G-12,8,GOLD);bits(p,k-32,x-40,G-14,9,GOLD,{sp:2.4,seed:6});for(const d of[-20,0,20])puff(p,k-41,x+d,G,5,FX_C.snow,d+40)}
      if(mv==='idle'){const t=k%80;for(const b of[42,46,50,54])bits(p,t-b,x-26+(b-42)*1.6,G-34,3,GOLD,{sp:.9,up:1,life:7,seed:b});if(t>=56&&t<62)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2],[0,4],[1,4]])p(x-8+a,G-62+b-(t<58?0:1),t<60?'#ffd45e':'#b98a3a')}
      if(mv==='attack'){if(k>1&&k<10)for(let i=0;i<9;i++){const u=((k*3+i*5)%14)/14,X=x-54+u*30+fxRand(i,3)*60,Y=G-46+fxRand(i,7)*34;for(let q=0;q<5+u*6;q++)if((R0(X+q)&3)!==3)p(X+q,Y,i%3?'#ffe27a':'#ffffff')}
        if(k>=9&&k<13)for(let i=0;i<8;i++){const u=k-9;p(x-44-i*2-u*3,G-26-fxRand(i,2)*9-u,GOLD[1+i%3])}
        const cy=G-36,ball=(X,Y)=>(X-x-2)**2+(Y-cy)**2<404,kid=(X,Y)=>X>hx+22&&X<hx+53&&Y>G-37;
        if(k>=11&&k<19){const u=(k-11)/8,e=u*u*.45+u*.55;hoop(R0(mix(x-4,hx+38,e)),R0(mix(cy,G-31,u)-Math.sin(u*3.14)*13),R0(mix(47,33,u)),mix(12.5,10,u),mix(-3,14,u)+Math.sin(u*6.3)*12,112+k*26,ball);for(let i=0;i<10;i++){const v=e-i*.035;if(v>0&&fxRand(i,k)<.6)p(mix(x-4,hx+38,v)+34+i*2,mix(cy,G-31,u)-Math.sin(u*3.14)*13+(fxRand(i,k+2)-.5)*16,GOLD[1+i%3])}}
        else if(k>=19&&k<30){const u=k-19;hoop(hx+38,R0(G-[30,22,16,14,16,19,17,15,17,21,27][u]),33,[10,9,8,9,10,9,8,9,10,10,11][u],Math.sin(u*1.25)*13,20+k*34,kid)}
        else if(k>=30&&k<38){const u=(k-29)/8.4,e=ease(u);hoop(R0(mix(hx+38,x,e)),R0(mix(G-29,G-37,u)-Math.sin(u*3.14)*24),R0(mix(33,47,u)),mix(10,12.5,u)+Math.sin(u*3.14)*5,mix(-14,9,u)-Math.sin(u*3.14)*16,k*24,u>.6?ball:null)}
        const s=k-19;star(p,s,hx+42,G-22,13,GOLD);bits(p,s,hx+40,G-22,26,GOLD,{sp:4,up:3,seed:4,life:14});ring(p,s,hx+38,G+1,8,34,FX_C.snow,.25,9);for(const d of[-16,16])puff(p,s,hx+38+d,G,7,FX_C.snow,d+20);
        if(s>2&&s<22)for(let i=0;i<3;i++){const a=s*.55+i*2.1;if(Math.sin(a)>-.5||s%2)glint(p,2,hx+38+Math.cos(a)*15,G-43+Math.sin(a)*4,1,GOLD)}star(p,k-38,x-6,G-38,9,GOLD);puff(p,k-38,x+26,G-34,5,FX_C.snow,3)}
      // star seeds out of its cheeks: they fall, bounce, and lie twinkling in the snow
      const spill=(k,n,X,Y,s0,stay)=>{for(let i=0;i<n;i++){const u=k-i*.4;if(u<0)continue;const vx=((i*.618+s0*.37)%1-.55)*3.6,vy=-1.4-((i*.382+s0*.71)%1)*2.8,g=.36;let y=Y+vy*u+g*u*u/2,land=(-vy+Math.sqrt(vy*vy+2*g*(G+1+i%3-Y)))/g,tx=Math.min(u,land+5);if(u>land){const w=u-land;y=G+1+i%3-Math.max(0,Math.sin(w/6*3.14))*(w<6?5:0)}if(u>land+stay+i*2)continue;const Z=X+vx*tx;if(u>land+stay+i*2-6&&k%2)continue;seed(Z,y-1,(k+i*7)%16<2)}};
      if(mv==='hurt'||mv==='stun'){star(p,k-1,x-22,G-26,8,GOLD);bits(p,k,x-30,G-34,12,GOLD,{sp:3,seed:3});spill(k,5,x-36,G-40,5,6);if(mv==='stun'&&k>4&&k<20)for(let i=0;i<3;i++){const a=k*.6+i*2.1;glint(p,2,x-38+Math.cos(a)*12,G-46+Math.sin(a)*3,1,GOLD)}}
      if(mv==='escape'){star(p,k-1,x-22,G-26,8,GOLD);bits(p,k,x-30,G-34,12,GOLD,{sp:3,seed:3});spill(k,7,x-36,G-40,5,34);puff(p,k-9,x-2,G-14,4,FX_C.snow,3);for(const[t,a,b]of[[16,-20,-26],[24,26,-34],[31,-6,-40],[38,30,-52],[45,20,-70]])spill(k-t,2,x+a,G+b,t,60-t)}
    }};
}
if(typeof module!=='undefined')module.exports={};
