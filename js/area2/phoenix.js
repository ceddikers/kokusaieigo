'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- First-sunrise phoenix: the last boss of the shrine on the hill. She hovers on wings with burning edges and trails
// long plumes in the colours of the first sunrise. Drawn on a sheet the size of the fight picture, like bosses.js.
const PHX_C={
  gold:['#b5651d','#ffb52e','#ffe27a','#fff6c8'],verm:['#9c2a1c','#e0482a','#ff7a3c','#ffd08a'],coral:['#a8304a','#ef5a6a','#ff8f8a','#ffe0a8'],
  mag:['#7a1f5e','#c23a8a','#f06ab4','#ffd0a0'],teal:['#1d6b78','#2fb5b0','#6fe8d8','#d0fff6'],chest:['#d48a3a','#ffc46a','#ffe4a0','#fff8e0'],
  beak:['#a8541c','#f0a040','#ffd88a','#fff4d6'],far:['#5a1838','#8a2a50','#b84a62','#e88a6a'],farGold:['#7a3a1c','#b8682a','#e09a48','#f4c27a'],
  fire:['#c2452d','#f58a3c','#ffd27a','#ffffff'],sun:['#ff9a5a','#ffc56e','#ffe8a8','#ffffff'],
};
// a smooth line through points, for the light that streams in
const phxLerp=(a,b,u)=>a+(b-a)*u;
// one wing: an arm from the shoulder, primaries from the wrist, shorter coverts along the arm. dir +1 sweeps the
// feathers clockwise from the arm, -1 the other way. Every feather's lit edge is gold, so the wing seems to burn.
function phxWing(T,sx,sy,armA,dir,open,len,fold,glow,far){
  const C=PHX_C,L=21*len*(1-.28*fold),wr=[sx+Math.cos(rad(armA))*L,sy+Math.sin(rad(armA))*L],sp=(1-.62*fold)*open,N=8;
  const ramps=far?[C.far,C.far,C.far]:[C.mag,C.coral,C.verm],lit=r=>glow?[r[0],r[1],'#ffe27a','#ffffff']:r;
  for(let i=0;i<N;i++){const u=i/(N-1),o=[phxLerp(wr[0],sx,u*.85),phxLerp(wr[1],sy,u*.85)],a=armA+dir*(8+u*78*sp+(1-sp)*30),l=(40-u*19)*len*(1-.3*fold);
    T.shard(o[0],o[1],l,7.5-u*1.5,a,lit(ramps[u<.3?0:u<.62?1:2]),1)}
  const cov=far?C.farGold:C.gold;
  T.limb([sx,sy],wr,6,3.4,cov,1);
  for(let i=0;i<7;i++){const u=i/6,o=[phxLerp(wr[0],sx,u),phxLerp(wr[1],sy,u)],a=armA+dir*(22+u*66*sp+(1-sp)*25);T.shard(o[0]-Math.cos(rad(a))*2,o[1]-Math.sin(rad(a))*2,(18-u*4)*len*(1-.25*fold),7,a,lit(cov),1)}
  // a teal eye on the wing, as on the plumes
  if(!far&&fold<.6){const e=[phxLerp(wr[0],sx,.35)+Math.cos(rad(armA+dir*70))*9,phxLerp(wr[1],sy,.35)+Math.sin(rad(armA+dir*70))*9];T.blob([[e[0],e[1],3,2.6,C.teal]],1)}
  return wr;
}
// the long plumes: ribbons that widen towards an eye-spot, rippling with w
function phxPlumes(T,x,y,w,tail){
  const C=PHX_C,o=[];
  for(let j=4;j>=0;j--){const a=rad(6+j*17),L=(44-j*4)*tail,dx=Math.cos(a),dy=Math.sin(a),nx=-dy,ny=dx;
    for(let s=0;s<=L;s+=.6){const t=s/L,off=Math.sin(t*3.4+w+j*1.3)*3.2*t+t*t*(7-j*1.4),cx=x+dx*s+nx*off,cy=y+dy*s+ny*off,r=t>.9?3.6:1.2+t*1.4,
      R=t<.38?C.gold:t<.72?C.coral:C.mag;
      for(let b=-Math.ceil(r);b<=r;b++)for(let c=-Math.ceil(r);c<=r;c++){const d=Math.hypot(c,b);if(d>r)continue;const l=(-c*.5-b*.8)/r,
        col=t>.9?(d<1.3?C.teal[0]:d<2.3?C.teal[2]:d<3?C.mag[2]:C.gold[2]):R[l>.45?3:l>-.1?2:l>-.6?1:0];o.push([cx+c,cy+b,col])}}}
  T.part(o,1);
}
const PHX_EYES={on:['.kkk.','kwyyk','kwkyk','.kkk.'],wide:['.kkk.','kwwyk','kwkyk','kyyyk','.kkk.'],shut:['.....','.....','kkkkk','.....'],hurt:['k...k','.k.k.','..k..','.k.k.']};
// the wheel of fire she becomes: wedges of feathers turning round a white-hot heart, flame licking the rim
function phxWheel(S,cx,cy,roll){
  const C=PHX_C,R=17,o=[];
  for(let b=-R-7;b<=R+7;b++)for(let a=-R-7;a<=R+7;a++){const d=Math.hypot(a,b),ang=Math.atan2(b,a),q=ang-rad(roll),f=Math.max(0,Math.sin(q*5))**2,lim=R+1+f*5+1.4*Math.sin(q*11);if(d>lim)continue;
    // feathers sweep round in a spiral from the white-hot heart
    const arm=((q+d*.09)/TAU_*6%1+1)%1,l=(-a*.5-b*.7)/R;let c;
    if(d<5)c=d<3.2?'#ffffff':C.sun[2];else if(d>R)c=d>lim-1.6?C.fire[1]:d>R+2?C.fire[2]:C.sun[2];else if(d<8)c=C.gold[3];
    else c=(arm<.5?C.gold:C.verm)[arm%.5<.08?0:l>.4?3:l>-.2?2:1];
    o.push([cx+a,cy+b,c])}
  S.part(o,1);
  // her beak and crest through the flame, so it is still her
  S.shard(cx-R+1,cy-2,7,5,180,C.beak,1);S.blob([[cx-R+6,cy-4,1.4,1.4,{0:'#3a0e1c',1:'#3a0e1c',2:'#3a0e1c',3:'#3a0e1c'}]],0);
}
function phoenixDraw(p){
  const{flap=0,head=[0,0],beak=0,eyes='on',fold=0,glow=0,ball=0,roll=0,w=0,lean=0,scale=1,size=1,tail=1,crest=0}=p,C=PHX_C,S=bossSheet();
  if(size<.05)return S.done();
  const B=bossSheet(),X=BX,Y=50;
  if(ball){phxWheel(B,X,Y+10,roll)}
  else{
    // the far wing rises up and back behind the head, in shade
    phxWing(B,X-2,Y-8,-118-flap*(1-fold)+fold*95,-1,1,.92,fold,glow,1);
    phxPlumes(B,X+12,Y+7,w,tail);
    // body: a long breast of gold above a vermilion back
    B.blob([[X+5,Y+3,17,12,C.verm],[X+16,Y+8,10,8,C.verm,1],[X-6,Y-2,12,12.5,C.chest,4]],1,(a,b,t)=>t>=1&&b>Y-8&&(Math.round(a*.5)+Math.round(b/3)*2)%5===0&&a<X+2?C.chest[t-1]:null);
    const hx=X-22+head[0],hy=Y-22+head[1];
    B.limb([X-8,Y-6],[hx+5,hy+4],11,8,C.gold,0);
    for(let i=0;i<4;i++)B.shard(X-7-i*3.5+head[0]*i/4,Y-6-i*4+head[1]*i/4,7,5,130,C.chest,0);
    // head: crest of three plumes, a hooked beak, a bright eye and a coral cheek
    const H=bossSheet();
    for(const[g,l,dt]of[[-38,15,0],[-64,18,1],[-92,13,2]]){const a=g+Math.sin(w*2+dt)*7+crest*-10,e=[hx+4+Math.cos(rad(a))*l,hy-3+Math.sin(rad(a))*l];H.shard(hx+4,hy-3,l,4.5,a,dt===1?C.coral:C.gold,1);H.blob([[e[0],e[1],2,2,C.teal]],1)}
    H.blob([[hx,hy,7.5,6.6,C.gold]],1).blob([[hx-1,hy+4,3.4,2.4,C.coral]],0);
    if(beak>1){H.shard(hx-6,hy-1,9,5,190,C.beak,1).shard(hx-6,hy+2,8,4,160+beak*.4,C.beak,1);H.part([[hx-9,hy+1,'#5c1428'],[hx-10,hy+1,'#5c1428'],[hx-11,hy+2,'#5c1428']])}
    else H.shard(hx-6,hy,10,5.4,178,C.beak,1);
    H.map(PHX_EYES[eyes],{k:'#3a0e1c',w:'#ffffff',y:glow?'#ffffff':'#ffb52e'},Math.round(hx-5),Math.round(hy-3));
    B.lay(H,0);
    // the near wing, in full colour
    phxWing(B,X+4,Y-6,-62+flap*(1-fold)+fold*70,1,1,1,fold,glow,0);
  }
  S.lay(B,lean,X,Y,0,scale);
  return clipGround(S,BG_+2).done();
}

// ---- moves
const PHX0={dx:0,y:0,flap:0,head:[0,0],beak:0,eyes:'on',fold:0,glow:0,ball:0,roll:0,w:0,lean:0,scale:1,size:.55,tail:1,crest:0};
const PHX_AWAY={size:.01};
// where her middle is on the stage, from dx and y (she is drawn about (BX,50))
const PHX_SUN=[86,72];
const phxRise=u=>({dx:PHX_SUN[0]-BX,y:-(PHX_SUN[1]-50)+u*44,scale:.16+.12*u});
const phxSweep=u=>{const e=1-Math.pow(1-u,2);return{dx:(PHX_SUN[0]-BX)*(1-e),y:(44-(PHX_SUN[1]-50))*(1-u)-Math.sin(u*Math.PI)*12,scale:.28+.72*e}};
const phxDive=u=>({dx:-108*Math.pow(u,1.3),y:-16*u+Math.sin(u*Math.PI)*12}),phxThrough=u=>({dx:-108-62*u,y:-16+46*u}),phxBack=u=>({dx:-170+170*u,y:30+34*Math.sin(u*Math.PI)-30*u});
const phxAway=u=>{const e=u*u;return{dx:(PHX_SUN[0]-BX)*e,y:30*Math.sin(Math.min(1,u*1.6)*Math.PI*.5)-(30+PHX_SUN[1]-50)*e,scale:1-.9*e}};
const PHX_HIT={lean:9,head:[7,-4],eyes:'hurt',flap:-38,beak:4,y:-2,crest:1,w:2};
MONSTERS.phoenix=boss4(phoenixDraw,PHX0,{
  arrive:[[PHX_AWAY,12],[(k,u)=>({...phxRise(u),flap:Math.sin(k*.9)*32,size:.15,w:k*.4,eyes:'wide'}),16],[(k,u)=>({...phxSweep(u),flap:Math.sin(k*.75)*36,size:.15+.4*u,w:k*.4,glow:u>.8?1:0}),20],
    [{flap:-30,beak:6,eyes:'wide',head:[-3,-4],glow:1,crest:1,y:4},5,3],[k=>({flap:-30+wob(k,2),beak:6,eyes:'wide',head:[-3,-4],glow:k%4<2?1:0,crest:1,y:4,w:k*.3}),14],[{w:TAU_},8,5]],
  idle:[[(k,u)=>({w:u*TAU_*2,flap:Math.sin(u*TAU_*2)*14,y:Math.sin(u*TAU_*2+.8)*2.5,eyes:k>40&&k<44?'shut':'on',head:[0,Math.sin(u*TAU_*2+1.6)*1.2]}),72]],
  flare:[[k=>({y:10,flap:-34+wob(k,2),glow:k>10&&k%4<2?1:0,head:[3,-3],eyes:'wide',crest:1,w:k*.3}),22,8],[k=>({y:8,flap:12,lean:-6,head:[-5,2],beak:7,glow:1,eyes:'wide',crest:1,w:6+k*.3}),17,2,'in'],[{y:2,flap:-8},6,4],[{w:TAU_*2},6,5]],
  wheel:[[{fold:1,head:[4,4],eyes:'shut',tail:.6},6,4],[k=>({ball:1,roll:-k*k*4}),6],[(k,u)=>({...phxDive(u),ball:1,roll:-150-k*48,size:.7}),12],[(k,u)=>({...phxThrough(u),ball:1,roll:-730-k*44,size:.5}),8],
    [(k,u)=>({...phxBack(u),ball:1,roll:-1080-k*38,size:.45}),14],[{ball:0,fold:0,flap:-32,beak:5,eyes:'wide',glow:1},5,2],[{},7,5]],
  hurt:[[PHX_HIT,6,1],[{lean:-3,flap:12,eyes:'wide'},4,3],[{},4,3]],
  escape:[[PHX_HIT,5,1],[{head:[-3,10],eyes:'shut',fold:.55,lean:-7,flap:10},16,6],[{head:[-1,2],eyes:'on',fold:1,lean:-3},6,3],[(k,u)=>({...phxAway(u),fold:1,eyes:'shut',size:.5*(1-u)+.02,w:k*.4,tail:1}),24],[PHX_AWAY,26]]
},{hits:{flare:28,wheel:24},shake:{arrive:50,flare:28,wheel:24},gone:76});

// ---- the sky while she is here: the sunrise burns brighter and throws long rays up through the dawn
BOSS_BACK.phoenix=function(p,mv,k,t){
  const on=mv==='arrive'?Math.min(1,k/12):mv==='escape'?Math.max(0,1-Math.max(0,k-60)/20):1;if(on<=0)return;
  const hot=mv==='flare'&&k>4&&k<46?1.7:mv==='arrive'&&k<14?2:1,[sx,sy]=PHX_SUN;
  for(let i=0;i<12;i++){const a=rad(-178+i*15.6+Math.sin(t*.02+i)*2.5),L=(70+fxRand(i,4)*40)*on,w=(.8+(i%3)*.6)*hot;
    for(let d=30;d<L;d+=1){const X=sx+Math.cos(a)*d,Y=sy+Math.sin(a)*d;if(Y>50)continue;const f=1-d/L;
      for(let q=-w;q<=w;q++){const x=Math.round(X-Math.sin(a)*q),y=Math.round(Y+Math.cos(a)*q);if((x+y)%2||f<.45/hot&&(x*7+y*3+(t>>3))%3)continue;p(x,y,f>.6?'#ffe8a8':f>.3?'#ffc27a':'#f59a8a')}}}
  for(let i=0;i<16;i++){const u=((t*.006+fxRand(i,9))%1),X=fxRand(i,7)*200+Math.sin(t*.05+i)*4,Y=62-u*58;if(fxRand(i,3)<on)p(X,Y,u>.7?'#ffffff':'#ffe27a')}
};

// ---- what her moves throw about
const PHX_FEA=[['#9c2a1c','#ff7a3c','#ffe27a'],['#7a1f5e','#f06ab4','#ffe0a8'],['#b5651d','#ffe27a','#ffffff']];
const phxFall=(p,k,x,y,n,seed,life=30)=>{for(let i=0;i<n;i++){const r=j=>fxRand(i+seed*31,j),u=k-r(5)*4;if(u<0||u>life+r(6)*10)continue;const b=Math.min(1,u/5),X=x+(r(1)-.5)*70*b+Math.sin(u*.3+i)*5,Y=y-r(2)*30*b+Math.max(0,u-4)*(.8+r(3)*.6);
  if(Y<GY+3&&!(u>life-6&&(u|0)%2))feather(p,X,Y,Math.sin(u*.3+i)*.8+(r(4)>.5?0:3.1),5+r(7)*4,PHX_FEA[i%3])}};
const phxOrb=(p,x,y,r,k)=>{for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++){const d=Math.hypot(i,j);if(d>r+1.5+Math.sin(Math.atan2(j,i)*6+k)*1.2)continue;p(x+i,y+j,d<r*.45?'#ffffff':d<r*.75?'#fff3c4':d<r?'#ffd27a':(i+j+k)%2?'#ff9a5a':'#ffc56e')}};
BOSS_FX.phoenix=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=MON_AT_+4,C=PHX_C;
  // the stage puts her middle at (150+dx, 50-y): these follow the same paths as her moves
  const at=q=>[BX+q.dx,50-q.y];
  if(mv==='arrive'){const[sx,sy]=PHX_SUN;star(p,k-2,sx,sy-6,22,C.sun);ring(p,k-2,sx,sy-6,6,46,C.sun,.6,10);for(let i=0;i<5;i++)glint(p,k-6-i*2,sx-30+i*15,sy-24-fxRand(i,2)*20,4);
    for(let i=0;i<16;i++){const kk=k-i*1.5;let q=null;if(kk>=12&&kk<28)q=phxRise((kk-12)/16);else if(kk>=28&&kk<48)q=phxSweep((kk-28)/20);if(!q||k-kk>22)continue;const[X,Y]=at(q),f=(k-kk)/22;
      if(fxRand(i,k>>2)>f)feather(p,X+16*q.scale+fxRand(i,1)*8,Y+fxRand(i,2)*10-4,.4+fxRand(i,3),4+5*q.scale,PHX_FEA[i%3])}
    if(k>=48)phxFall(p,k-48,x,GY-60,8,3,26);
    ring(p,k-50,x-26,GY-56,8,48,C.sun,.9,10);star(p,k-50,x-30,GY-70,12,C.sun);puff(p,k-50,x-20,GY,10,BC.snow,2);puff(p,k-50,x+22,GY,10,BC.snow,4);bits(p,k-52,x,GY-50,22,C.fire,{sp:4,up:1,seed:5,life:14})}
  if(mv==='idle'){for(let i=0;i<5;i++){const u=((k+i*14)%70)/70;if(u<.8)p(x-6+fxRand(i,1)*30+Math.sin(u*9+i)*3,GY-46+u*44,u<.5?'#ffe27a':'#ff9a5a')}}
  if(mv==='flare'){const ox=x-34,oy=GY-62;
    if(k>=3&&k<26)for(let i=0;i<26;i++){const u=(k*.09+i*.0385)%1,a=i*2.4,R=62*(1-u)+4,X=ox+Math.cos(a)*R,Y=oy+Math.sin(a)*R*.75;for(let q=0;q<3;q++)p(X+Math.cos(a)*q,Y+Math.sin(a)*q,u>.7?'#ffffff':u>.4?'#ffe27a':'#ffb36a')}
    if(k>=4&&k<26)phxOrb(p,ox,oy,2+Math.min(8,(k-4)*.45),k);
    if(k>=24&&k<42){const on=Math.min(1,(k-23)/3),off=k>37?(k-37)/5:0,len=(ox-2)*on;
      for(let d=0;d<len;d++){const u=d/(ox-2),X=ox-d,cy=oy+u*(GY-26-oy)+Math.sin(d*.15-k*.9)*1.6*u,w=(5+u*8)*(1-off)+Math.sin(d*.3-k*1.3)*1.2;
        for(let b=-w;b<=w;b++){const v=Math.abs(b/w),n=Math.sin(d*.2-k*1.1+b*.4);if(v>.82&&n<0)continue;p(X,cy+b,v<.25+n*.06?'#ffffff':v<.5+n*.08?'#fff3c4':v<.75?'#ffd27a':(X+b)%2?'#ff8f8a':'#ffb36a')}}
      phxOrb(p,ox,oy,9-off*6,k);
      if(k>=28&&k%3===0)star(p,1,HX+8,GY-26,13,C.sun);for(let i=0;i<3;i++)bits(p,(k+i*3)%9,HX+6,GY-20,10,C.fire,{sp:3.4,up:2.2,seed:i+(k/9|0)*3,life:9})}
    star(p,k-28,HX+10,GY-26,19,C.sun);ring(p,k-28,HX+10,GY+2,10,64,C.sun,.24,10);puff(p,k-30,HX+4,GY,11,BC.snow,3);puff(p,k-30,HX+28,GY,10,BC.snow,5)}
  if(mv==='wheel'){
    for(let i=2;i<10;i++){const kk=k-i*1.1;let q=null;if(k>=47)break;if(kk>=12&&kk<24)q=phxDive((kk-12)/12);else if(kk>=24&&kk<32)q=phxThrough((kk-24)/8);else if(kk>=32&&kk<46)q=phxBack((kk-32)/14);if(!q)continue;
      const X=BX+q.dx,Y=60-q.y,r=11-i*1.1+Math.sin(k*1.7+i)*1.2;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const d=Math.hypot(a,b);if(d<=r&&(d<r*.7||(a+b+k)%2))p(X+a,Y+b,d<r*.4&&i<5?'#fff3c4':d<r*.75?(i<4?'#ffd27a':'#ff9a5a'):i<6?'#ff8a4a':'#e0482a')}}
    if(k>=12&&k<24){const u=(k-12)/12;if(u>.5)for(let d=0;d<(u-.5)*2*110;d+=2)p(BX-d*.98,GY+3+(d%5===0?1:0),(d>>1)%2?'#ffd27a':'#ff9a5a')}
    star(p,k-24,HX+14,GY-20,20,C.sun);ring(p,k-24,HX+14,GY+2,12,72,C.fire,.24,10);bits(p,k-24,HX+14,GY-14,34,C.fire,{sp:4.6,up:2.6,seed:6,life:14});puff(p,k-24,HX-4,GY,12,BC.snow,1);puff(p,k-24,HX+34,GY,12,BC.snow,2);
    if(k>=24&&k<44)for(let d=0;d<110;d+=3){const f=(k-24)/20;if(fxRand(d,k>>1)>f)p(HX+14+d,GY+2,'#ffd27a')}
    ring(p,k-46,x-20,GY-60,6,36,C.sun,.9,8)}
  if(mv==='hurt'||mv==='stun')phxFall(p,k,x-14,GY-56,9,2,20);
  if(mv==='escape'){phxFall(p,k,x-14,GY-56,10,2,24);phxFall(p,k-22,x-10,GY-40,12,7,40);
    if(k>=51&&k<75){const q=phxAway(Math.min(1,(k-51)/24)),[X,Y]=at(q);for(let i=0;i<4;i++)glint(p,(k-51+i*2)%7,X+fxRand(i,k>>3)*20-10,Y+fxRand(i+4,k>>3)*14-7,2)}
    const[sx,sy]=PHX_SUN;star(p,k-75,sx,sy-8,14,C.sun);glint(p,k-78,sx,sy-8,7);glint(p,k-82,sx-6,sy-20,4)}
};
if(typeof module!=='undefined')module.exports={phoenixDraw,PHX_C,PHX0,BOSS_FX_phoenix:BOSS_FX.phoenix};
