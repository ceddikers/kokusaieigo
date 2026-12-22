'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Young kappa: a water imp in its first sumo belt. All of its strength is in the dish of water on its head, so whatever the rest of
// it is doing, the dish stays exactly where it is. It has two weaknesses: cucumbers, and very good manners.
{
  const W0=124,H0=106,X0=64,G0=90,sheet=()=>pxSheet(W0,H0),R=Math.round,PI=Math.PI;
  const C={
    skin:['#1b5a50','#2f9c6c','#66d07a','#c9f79c'],pale:['#5b6f86','#8fa9a8','#bcd0bd','#e6eedd'],belly:['#a27f48','#dcbf78','#f8e8ac','#fffce0'],shell:['#3c2848','#74485a','#b57a5c','#edc38c'],rim:['#8a5a3a','#c99650','#f0cd80','#fff0bc'],
    belt:['#7a1630','#c42a44','#ef6070','#ffc2b8'],hair:['#161430','#262650','#3f4480','#7a86c4'],cup:['#8a98c8','#cdd8f0','#f4f8ff','#ffffff'],wet:['#2a6fd0','#5fb6f4','#a9e6ff','#ffffff'],cuke:['#0c3226','#15583a','#2c8444','#a9e276'],foot:['#a8561c','#e8932c','#ffc850','#fff0a0'],ink:'#1c1230',
  };
  const mixC=(a,b,u)=>'#'+[1,3,5].map(i=>R(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u).toString(16).padStart(2,'0')).join(''),SKIN=[0,.5,1].map(u=>C.skin.map((c,i)=>mixC(c,C.pale[i],u)));
  const EYES={
    open:['.kkkk...kkkk..','kwwwwk.kwwwwwk','kkkwwk.kkkwwwk','kwkwwk.kwkwwwk','kkkwwk.kkkwwwk','.kkkk...kkkkk.'],up:['.kkkk...kkkk..','kwkkwk.kwkkwwk','kwkkwk.kwkkwwk','kwwwwk.kwwwwwk','kwwwwk.kwwwwwk','.kkkk...kkkkk.'],
    wide:['.kkkk...kkkkk.','kwwwwk.kwwwwwk','kwwwwk.kwwwwwk','kwkwwk.kwwkwwk','kwwwwk.kwwwwwk','.kkkk...kkkkk.'],bliss:['..............','..............','..kk.....kkk..','.k..k...k...k.','k....k.k.....k','..............'],
    shut:['..............','..............','..............','k....k.k.....k','.kkkk...kkkkk.','..............'],strain:['..............','kkk........kkk','...kk....kk...','.....k..k.....','...kk....kk...','kkk........kkk'],
    fierce:['kk..........kk','.kkkk....kkkk.','kgggkk..kkggk.','kkkwwk.kkkwwwk','kwkwwk.kwkwwwk','.kkkk...kkkkk.'],sad:['...kk....kk...','.kkkk...kkkk..','kwwwwk.kwwwwwk','kwkkwk.kwkkwwk','kwkkwk.kwkkwwk','.kkkk...kkkkk.'],dizzy:['.kkkk...kkkkk.','kwwwwk.kwwwwwk','kwkkwk.kwkkkwk','kwkwwk.kwkwkwk','kwwkkk.kwwwkwk','.kkkk...kkkkk.'],
    side:['.kkkk...kkkk..','kwwwwk.kwwwwwk','kwwkkk.kwwwkkk','kwwkwk.kwwwkwk','kwwkkk.kwwwkkk','.kkkk...kkkkk.'],
  };
  const BEAK={
    shut:['...yyyyy...','.yYYyyyyyo.','yYYyyyyyyoo','kkkkkkkkkkk','.oyyyyyoo..','...ooo.....'],smile:['...yyyyy...','.yYYyyyyyok','yYYyyyyyykk','kkkkkkkkko.','.oyyyyyoo..','...ooo.....'],
    open:['...yyyyy...','.yYYyyyyyo.','yYYyyyyyyoo','kmmmmmmmmkk','.kmmttmmk..','..oyyyyo...','...ooo.....'],shout:['...yyyyy...','.yYYyyyyyo.','yYYyyyyyyoo','kmmmmmmmmkk','kmmmmmmmmk.','.kmmtttmk..','..oyyyyyo..','...oooo....'],
    chew:['...yyyyy...','.yYYyyyyyo.','yYYyyyyyyoo','ykkyykkyykk','.oyyyyyyoo.','..ooooo....'],limp:['...yyyyy...','.yYYyyyyyo.','yYYyyyyyyoo','okkkkkkkkoo','kkyyyyyyokk','...oooo....'],
  };
  const HAND=['..xx....','x.xxxx..','xxxxxxx.','xxxxxxxx','xxxxxxx.','x.xxxx..','..xx....'];
  const APRON=['WRRRRRRRRRrrr','WRRRRGGRRRrrr','WRRRGggGRRrrr','WRRRRggRRRrrd','RRRRRRRRRrrrd','yyyyyyyyyoooo','y.y.y.y.o.o.o'];
  const ik=(a,b,l1,l2,s)=>{const D=Math.hypot(b[0]-a[0],b[1]-a[1])||.01,z=Math.max(1,Math.min(1.45,D/(l1+l2)));l1*=z;l2*=z;const d=Math.min(D,l1+l2-.05),t=Math.atan2(b[1]-a[1],b[0]-a[0]),q=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));return[[a[0]+Math.cos(t+s*q)*l1,a[1]+Math.sin(t+s*q)*l1],[a[0]+Math.cos(t)*d,a[1]+Math.sin(t)*d]]};

  // sheet o turned by a degrees about its own spot (ox,oy), which comes down on (x,y)
  const put=(T,o,a,ox,oy,x,y)=>{const r=a*PI/180,c=Math.cos(r),d=Math.sin(r),n=Math.ceil(Math.hypot(o.W,o.H)/2)+8,out=[];for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const q=o.g[R(oy-i*d+j*c)]?.[R(ox+i*c+j*d)];if(q)out.push([R(x)+i,R(y)+j,q])}T.part(out,1)};
  // a cucumber, bent the way the best ones are; bites come off its left end
  function cuke(T,x,y,a,bite=0,ox=24){const s=pxSheet(48,48),P=[[-11,2],[-6,0],[0,-1],[6,0],[11,2]].map(([i,j])=>[24+i,24+j]);for(let k=Math.min(3,bite);k<4;k++)s.limb(P[k],P[k+1],k?6.4:5,k<3?6.4:4.6,C.cuke,1);
    for(let k=bite;k<4;k++)s.part([[P[k][0]+3,P[k][1]-2,C.cuke[3]],[P[k][0]+4,P[k][1],C.cuke[0]],[P[k][0]+1,P[k][1]+1,C.cuke[3]]]);
    if(bite)s.blob([[P[bite][0]-.5,P[bite][1],2,3.2,['#8fbe62','#d4ef9c','#f2ffd0','#ffffff']]],1);s.blob([[36,26,2,2,['#b5701c','#f2b62c','#ffe26a','#fffbd0']]],1);put(T,s,a,ox,24,x,y)}
  function head(T,hx,hy,p){ // hx,hy = the middle of the face
    const{eyes='open',beak='smile',water=1,tilt=0,ha=0,pale=0,cheek=0}=p,H=ha?pxSheet(72,64):T,x=ha?36:hx,y=ha?38:hy,g=SKIN[R(pale*2)],K={k:C.ink,w:'#ffffff',g:g[1],y:C.foot[2],Y:C.foot[3],o:C.foot[1],m:'#8a1f3c',t:'#ff9fa8',c:pale>.6?g[1]:'#ff8f86'};
    H.blob([[x+1,y-6,15.4,9,C.hair]],1);for(const[a,b,c]of[[14,-6,72],[11,-4,84],[-13,-7,108]])H.shard(x+a,y+b,11,6,c,C.hair,1);
    H.blob([[x,y,13.4,10,g],[x-7,y+4,6,5,g,-1],[x+7+cheek,y+4,6+cheek,5+cheek*.6,g,-1]],1,(a,b,t,u,v)=>{const l=-.5*u-.6*v+.45*Math.sqrt(Math.max(0,1-u*u-v*v));return g[l>.86?3:l>-.04?2:l>-.4?1:0]});
    for(const[a,b,c]of[[-11,8,98],[-6,7,94],[-1,8,92],[4,7,88],[9,9,82]])H.shard(x+a,y-10,b,6.4,c,C.hair,0); // cut straight across, by itself, without a mirror
    H.map(EYES[eyes],K,x-10,y-4,0).map(['ccc','ccc'],K,x+8,y+3,0).map(BEAK[beak],K,x-10,y+2,1);
    // the dish. The water leans over to the side that it wants to go to
    const o=[],w=[],dy=y-13;for(let i=-12;i<=12;i++){const e=Math.sqrt(1-(i/12.5)**2)*3.4;for(let j=-R(e);j<=e+2.4;j++)o.push([x+i,dy+j,j>e+1.4?C.cup[i<-2?1:0]:j>e+.4?'#4f7fd8':j>e-1?C.cup[i<3?3:2]:C.cup[j<-e+1.2?1:i<-4?2:1]])}
    H.part(o,1);if(water>0){for(let i=-9;i<=9;i++){const e=Math.sqrt(1-(i/9.6)**2)*2.3,u=Math.min(0,tilt*i/9);for(let j=-R(e-u);j<=e+.2;j++)w.push([x+i,dy+j,C.wet[j<=-R(e-u)?3:i<-3?2:1]])}H.part(w).part([[x-5,dy-1,C.wet[3]],[x-4,dy-1,C.wet[3]],[x+4,dy+1,C.wet[3]]])}
    else H.part([[x-3,dy-1,C.cup[0]],[x-2,dy,C.cup[0]],[x-1,dy,C.cup[0]],[x,dy+1,C.cup[0]],[x+4,dy,'#4f7fd8'],[x+5,dy-1,'#4f7fd8'],[x+6,dy,'#4f7fd8']]);
    if(ha)put(T,H,ha,36,38,hx,hy)}
  const hand=(T,q,g,a)=>{const u=a*PI/180;T.limb(q,[q[0]+Math.cos(u)*2,q[1]+Math.sin(u)*2],5.4,5.8,g,0);for(const d of[-48,0,48]){const v=u+d*PI/180;T.limb([q[0]+Math.cos(u)*2,q[1]+Math.sin(u)*2],[q[0]+Math.cos(u)*2+Math.cos(v)*3.6,q[1]+Math.sin(u)*2+Math.sin(v)*3.6],2.6,1.8,g,0)}};

  // Everything is measured from the spot on the ground under it. hip, hd (the face), lh rh (hands), lf rf (feet)
  function draw(p){
    const{x=0,hip=[1,-14],hd=[-3,-38],lh=[-18,-20],rh=[13,-15],lf=[-8,0],rf=[10,0],la=-150,ra=100,cu={},pale=0,blob=0,lay=0,lie=0,back=0,ears=0}=p,F=lay||lie?pxSheet(110,110):sheet(),X=lay||lie?55:X0+x,Y=lay||lie?80:G0-1,g=SKIN[R(pale*2)],A=([a,b])=>[X+a,Y+b];
    const neck=[hd[0]+3,hd[1]+9],mid=[(hip[0]+neck[0])/2,(hip[1]+neck[1])/2],up=Math.atan2(hip[1]-neck[1],hip[0]-neck[0]),nx=Math.sin(up),ny=-Math.cos(up); // nx,ny points at its back
    // the shell, with its plates
    const s=[mid[0]+nx*8,mid[1]+ny*8-1],q=up-PI/2;F.blob([[X+s[0]+nx*1,Y+s[1]+ny*1,12.4,14.4,C.rim]],1).blob([[X+s[0]+nx*2.6,Y+s[1]+ny*2.6,11,12.6,C.shell]],0,(a,b,t)=>{const u=a-X-s[0],v=b-Y-s[1],m=u*Math.cos(q)+v*Math.sin(q),n=-u*Math.sin(q)+v*Math.cos(q),r=((n+60)%9<1),c=(m+(Math.floor((n+60)/9)%2?4:0)+72)%8<1;return r||c?C.shell[Math.max(0,t-2)]:null});
    const leg=(h,f,s2)=>{const[k,e]=ik([hip[0]+h,hip[1]+2],[f[0],f[1]-3],8,8,s2),u=(f[2]||0)*PI/180,c=Math.cos(u),d=Math.sin(u),z=(i,j)=>[e[0]+i*c-j*d,e[1]+i*d+j*c];F.limb(A([hip[0]+h,hip[1]+2]),A(k),6.6,5.4,g,1).limb(A(k),A(e),5.4,4.2,g,0);
      for(const[i,j]of[[-7,2.4],[-4.6,3],[-1,3]])F.limb(A(z(0,1)),A(z(i,j)),4,2.6,C.foot,0);F.limb(A(z(1,1)),A(z(-3,1.4)),4,4,C.foot,0)};
    if(cu&&cu.by==='belt')cuke(F,X+hip[0]+nx*9+6,Y+hip[1]-6,-62,0);
    leg(4.5,rf,-1);
    const arm=(sh,h,a,s2)=>{const[k,e]=ik(sh,h,9,9,s2);F.limb(A(sh),A(k),5.2,4.4,g,1).limb(A(k),A(e),4.4,3.8,g,0);hand(F,A(e),g,a);return e};
    const sl=[neck[0]-6,neck[1]+3],sr=[neck[0]+6,neck[1]+3];
    const cc=e=>cu&&cuke(F,X+e[0],Y+e[1],cu.a??58,cu.bite||0,32);
    if(!back||back==='l'){const e=ik(sl,lh,9,9,p.le||1)[1];if(cu&&!cu.by&&!cu.at)cc(e);arm(sl,lh,la,p.le||1)}
    leg(-3.5,lf,1);
    F.limb(A(hip),A(neck),17,13,g,1).limb(A([hip[0]-3,hip[1]-1]),A([neck[0]-3,neck[1]+3]),11,8,C.belly,0);
    for(const u of[.3,.6]){const a=hip[0]+(neck[0]-hip[0])*u-3,b=hip[1]+(neck[1]-hip[1])*u;F.limb(A([a-4,b]),A([a+3,b]),1.2,1.2,[C.belly[0],C.belly[1],C.belly[1],C.belly[1]],0)}
    F.limb(A([hip[0]-7,hip[1]+1]),A([hip[0]+8,hip[1]+1]),5.6,5.6,C.belt,1).map(APRON,{r:C.belt[1],R:C.belt[2],W:C.belt[3],y:'#ffd257',o:'#e8932c',g:'#66d07a',G:'#c9f79c',d:C.belt[0]},X+R(hip[0])-10,Y+R(hip[1])+2,1);for(const i of[-6,1,5])F.part([[X+hip[0]+i,Y+hip[1]-1,C.belt[3]]]);
    head(F,X+hd[0],Y+hd[1],p);
    if(blob){const[a,b,r,h=r]=blob;F.blob([[X+hd[0]+a,Y+hd[1]-14+b,r,h,C.wet]],1).part([[X+hd[0]+a-r*.4,Y+hd[1]-15+b,C.wet[3]]])}
    {const[k,e]=ik(sr,rh,9,9,p.re||-1);if(cu&&cu.by==='r')cuke(F,X+e[0],Y+e[1],cu.a,0,lie?24:32);arm(sr,rh,ra,p.re||-1)}
    if(back==='front'){const e=ik(sl,lh,9,9,p.le||1)[1];if(cu&&!cu.by&&!cu.at)cc(e);arm(sl,lh,la,p.le||1)}if(cu&&cu.at)cuke(F,X+cu.at[0],Y+cu.at[1],cu.a,0);
    if(!lay&&!lie)return F.done();
    // on its back the shell makes a fine boat
    const S=sheet();put(S,F,lie?90:lay,55,56,X0+x,lie?G0-18:G0-19);for(let j=G0+1;j<H0;j++)S.g[j].fill(null);return S.done(); // the rest of it is under the water
  }
  // the current that comes out of a very small dish. It is drawn behind the kappa, and its front edge again in front of it
  const flow=(p,k,x,G,front)=>{const s=k-30;if(s<0)return;const w=Math.min(1,s/9),a=x-14-w*34,b=x-14+w*90,end=k>62?(k-62)*13:0;for(let X=R(a+end);X<=Math.min(199,b);X++){const e=Math.min(1,(X-a-end)/12,(b-X)/12),wv=Math.sin(X*.16-k*.75)*1.3,top=G+1-e*3.4*w+wv*.6;for(let Y=R(front?G+1+wv*.5:top);Y<=G+4+e*1.6;Y++){const u=Y-top;p(X,Y,!front&&u<1?'#ffffff':front&&Y<=G+1+wv*.5?'#d8f6ff':(X-k*4+Y*5+900)%23<6?'#a9e6ff':(X-k*4+Y*3+900)%17<3?'#e6fbff':Y>G+3?'#3f86dc':'#5fb6f4')}}};
  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/(n-1)));
  // running flat out, from the hips down only
  const RUN=[[[-13,-2],[9,-7,-40]],[[-6,0],[2,-9,-20]],[[4,-1,-20],[-10,-7]],[[11,-6,-40],[-5,0]]],run=(i,q={})=>({lf:RUN[i%4][0],rf:RUN[i%4][1],hip:[2+(i%2),-14-(i%2)*2],...q});
  const UP={hip:[2,-15],lf:[-8,0],rf:[11,0]};
  // it keeps its cucumbers in its shell: feel for one, pull it out, throw it over, and catch it, without a ripple
  const FRESH=[[{hip:[0,-14],lh:[-15,-17],la:140,rh:[19,-16],ra:20,re:1,eyes:'side',beak:'smile',cheek:.6,cu:0},4],[{hip:[1,-13],lh:[-15,-20],rh:[21,-26],ra:-60,re:1,eyes:'side',beak:'smile',cu:{by:'r',a:112}},3],[{hip:[1,-14],lh:[-18,-26],la:-120,rh:[17,-34],ra:-110,re:1,eyes:'up',beak:'open',cu:{at:[7,-65],a:-20}},2],[{hip:[0,-14],lh:[-20,-30],la:-120,rh:[17,-30],ra:-100,re:1,eyes:'up',beak:'open',cu:{at:[-14,-62],a:-110}},2],[{hip:[1,-13],lh:[-19,-18],rh:[13,-16],eyes:'open',beak:'smile'},3]];
  const M=MONSTERS.kappa={draw,w:W0,h:H0,x:X0,g:G0,land:20,gone:70,under(p,mp,mx,G){if(mp.wet)flow(p,mp.wet,146,G,0)},moves:{
    // from the waist up it glides in like a waiter; from the waist down it is running for its life. It stops. The water does not
    arrive:[...N(12,(i,u)=>[run(i,{dx:R(92*(1-u)),lh:[-16,-26],rh:[17,-26],la:-90,ra:-90,re:1,eyes:'shut',beak:'smile',tilt:1.6,cu:0}),1]),
      [{hip:[7,-13],lf:[-9,0,18],rf:[2,0,18],lh:[-17,-24],rh:[19,-24],la:-120,ra:-60,re:1,eyes:'open',beak:'shut',tilt:-3,cu:0},2],[{hip:[6,-13],lf:[-9,0,10],rf:[3,0,10],lh:[-16,-22],rh:[18,-26],la:-120,eyes:'up',beak:'open',water:0,blob:[-10,-7,6,4],cu:0},2],[{hip:[5,-13],lf:[-9,0],rf:[5,0],lh:[-17,-26],rh:[17,-30],la:-120,eyes:'up',beak:'shout',water:0,blob:[-20,-11,5,5],cu:0},2],
      [{dx:-6,hip:[-3,-12],hd:[-14,-34],lf:[-17,0],rf:[16,-2,-25],lh:[-26,-30],rh:[12,-30],la:-120,eyes:'up',beak:'shout',water:0,blob:[-9,-10,5,5],cu:0},2],[{dx:-10,hip:[-7,-10],hd:[-22,-30],lf:[-23,0],rf:[17,-3,-40],lh:[-34,-26],rh:[8,-26],la:-140,eyes:'up',beak:'open',water:0,blob:[2,-6,6,4],cu:0},2],[{dx:-10,hip:[-7,-9],hd:[-22,-28],lf:[-23,0],rf:[17,-3,-40],lh:[-34,-22],rh:[8,-22],la:-140,eyes:'up',beak:'shut',tilt:2,cu:0},3],
      [{dx:-9,hip:[-5,-11],hd:[-17,-32],lf:[-20,0],rf:[13,0],lh:[-29,-24],rh:[8,-24],eyes:'up',beak:'shut',tilt:-2,cu:0},2],[{dx:-5,hip:[-1,-13],hd:[-9,-36],lf:[-13,0],rf:[11,0],lh:[-20,-18],rh:[13,-18],eyes:'up',beak:'shut',tilt:1,cu:0},3],[{hip:[1,-14],lh:[-9,-23],la:30,rh:[13,-15],eyes:'bliss',beak:'open',cu:0},4],...FRESH,[{},2]],
    // the hips go one way and then the other; the dish stays put. A bite, and a bite. Then it gets out a new one, from where it keeps them
    idle:[[{},5],[{hip:[-1,-14],lh:[-18,-20],tilt:.6},4],[{hip:[-3,-13],lh:[-19,-20],rh:[12,-15],tilt:1},6],[{hip:[0,-14],lh:[-18,-20]},3],[{hip:[4,-14],lh:[-17,-20],rh:[14,-15],tilt:-.6},4],[{hip:[6,-13],lh:[-17,-21],rh:[15,-14],tilt:-1,cu:{a:52}},6],
      [{hip:[4,-14],lh:[-19,-18],la:-120,beak:'open',cu:{a:74}},3],[{hip:[2,-14],lh:[-15,-15],la:-110,back:'front',eyes:'bliss',beak:'open',cu:{a:88}},3],[{hip:[2,-13],lh:[-15,-15],la:-110,back:'front',eyes:'bliss',beak:'chew',cheek:1,cu:{a:88,bite:1}},3],[{hip:[1,-14],lh:[-19,-19],eyes:'bliss',beak:'smile',cheek:1.6,cu:{a:52,bite:1}},3],[{hip:[1,-13],lh:[-19,-19],eyes:'bliss',beak:'chew',cheek:1.6,cu:{a:52,bite:1}},3],[{hip:[1,-14],lh:[-19,-19],eyes:'bliss',beak:'smile',cheek:1.2,cu:{a:52,bite:1}},3],
      [{hip:[1,-13],lh:[-15,-19],la:-110,back:'front',eyes:'bliss',beak:'open',cu:{a:88,bite:2}},3],[{hip:[0,-14],lh:[-15,-24],la:-120,eyes:'bliss',beak:'chew',cheek:2,cu:0},3],[{hip:[0,-13],lh:[-15,-19],la:-140,eyes:'bliss',beak:'smile',cheek:1.8,cu:0},3],[{hip:[0,-14],lh:[-15,-17],la:140,eyes:'bliss',beak:'chew',cheek:1.2,cu:0},3],...FRESH],
    // one leg goes up as high as it can, and comes down; hands to the ground; and then it is all hands
    attack:[[{hip:[-1,-15],lh:[-11,-12],rh:[13,-12],ra:120,eyes:'fierce',beak:'shut',cu:{by:'belt'}},2],[{hip:[-5,-15],lf:[-9,0],rf:[17,-8,-35],lh:[-16,-13],rh:[4,-15],ra:90,re:1,eyes:'fierce',beak:'shut',tilt:.6,cu:{by:'belt'}},1],[{hip:[-6,-16],lf:[-10,0],rf:[25,-30,-62],lh:[-17,-14],la:120,rh:[3,-19],ra:100,re:1,eyes:'fierce',beak:'shut',tilt:.8,cu:{by:'belt'}},5],
      [{hip:[1,-10],hd:[-3,-35],lf:[-12,0],rf:[15,0],lh:[-15,-11],rh:[16,-11],ra:90,eyes:'fierce',beak:'shout',tilt:-1,cu:{by:'belt'}},3],[{hip:[5,-9],hd:[-7,-28],lf:[-10,0],rf:[15,0],lh:[-17,-3],la:100,rh:[2,-3],ra:100,re:1,eyes:'fierce',beak:'shut',cu:{by:'belt'}},4],
      ...[-12,-30,-48,-64].map((dx,i)=>[run(i,{dx,hip:[6,-13],hd:[-7,-33],lh:i%2?[-26,-27]:[-15,-22],la:i%2?-175:-150,rh:i%2?[0,-20]:[-14,-26],ra:-170,re:1,eyes:'fierce',beak:'shout',tilt:2,cu:{by:'belt'}}),1]),
      ...N(7,(i,u)=>[{dx:-70+(i%3)-R(u*4),hip:[4,-13],hd:[-7,-34],lf:i%2?[-14,0]:[-8,-2],rf:i%2?[9,-2,-20]:[14,0,-10],lh:i%2?[-29,-30]:[-14,-20],la:i%2?180:-140,rh:i%2?[-4,-19]:[-20,-24],ra:180,re:1,eyes:'fierce',beak:i%2?'shout':'shut',tilt:1,cu:{by:'belt'}},1]),
      [{dx:-76,hip:[-1,-12],hd:[-11,-33],lf:[-18,0],rf:[14,0,-12],lh:[-33,-29],la:180,rh:[10,-16],eyes:'fierce',beak:'shout',tilt:2,cu:{by:'belt'}},3],
      [{dx:-70,hip:[1,-14],hd:[-3,-38],lh:[-8,-16],la:60,rh:[8,-16],ra:120,eyes:'shut',beak:'smile',cu:{by:'belt'}},2],[{dx:-70,hip:[4,-14],hd:[-11,-33],ha:-22,lh:[-10,-14],la:80,rh:[4,-14],ra:100,re:1,eyes:'shut',beak:'smile',tilt:3,cu:{by:'belt'}},3],[{dx:-69,hip:[3,-15],hd:[-1,-39],lh:[-17,-49],la:-60,le:-1,rh:[17,-49],ra:-120,re:1,eyes:'wide',beak:'shout',tilt:-2,back:'front',cu:{by:'belt'}},3],
      ...N(5,(i,u)=>[{dx:R(-64+64*u),hip:[-1+i%2,-14-i%2],lf:RUN[3-i%4][0],rf:RUN[3-i%4][1],lh:[-14,-22],rh:[15,-22],la:-90,ra:-90,re:1,eyes:'side',beak:'smile',tilt:-1.6,cu:{by:'belt'}},1]),[{hip:[2,-14],lh:[-15,-18],eyes:'bliss',beak:'smile',tilt:1,cu:{by:'belt'}},2],[{},1]],
    // the water goes up; it does not breathe; the water comes down again
    hurt:[[{dx:5,hip:[-5,-15],hd:[4,-38],ha:12,lf:[-14,-3,20],rf:[6,0],lh:[-17,-32],la:-140,rh:[20,-32],re:1,eyes:'strain',beak:'shout',water:0,blob:[-3,-10,6,4],cu:{by:'belt'}},2],[{dx:9,hip:[-2,-13],hd:[1,-37],lf:[-10,0],rf:[9,0],lh:[-17,-26],la:-120,rh:[18,-26],re:1,eyes:'up',beak:'open',water:0,blob:[1,-13,5,5],cu:{by:'belt'}},4],[{dx:5,hip:[1,-12],hd:[-2,-36],lh:[-17,-24],la:-110,rh:[16,-24],re:1,eyes:'up',beak:'shut',tilt:-2,cu:{by:'belt'}},3],[{dx:1,hip:[1,-14],eyes:'bliss',beak:'open',tilt:1},2]],
    // it has lost, so it bows. That is only polite. And out it all goes
    escape:[[{dx:5,hip:[-5,-15],hd:[4,-38],ha:12,lf:[-14,-3,20],rf:[6,0],lh:[-17,-32],la:-140,rh:[20,-32],re:1,eyes:'strain',beak:'shout',water:0,blob:[-3,-10,6,4],cu:{by:'belt'}},2],[{dx:8,hip:[-2,-13],hd:[1,-37],lf:[-10,0],rf:[9,0],lh:[-17,-26],la:-120,rh:[18,-26],re:1,eyes:'up',beak:'open',water:0,blob:[1,-11,5,5],cu:{by:'belt'}},3],[{dx:6,hip:[1,-13],hd:[-3,-37],eyes:'sad',beak:'limp',lh:[-14,-15],rh:[13,-15],ra:90,tilt:-1,cu:{by:'belt'}},4],[{dx:6,hip:[1,-14],hd:[-3,-39],eyes:'shut',beak:'shut',lh:[-7,-13],la:80,rh:[7,-13],ra:100,re:1,lf:[-5,0],rf:[6,0],cu:{by:'belt'}},4],
      [{dx:6,hip:[5,-15],hd:[-12,-32],ha:-32,eyes:'shut',beak:'smile',lh:[-4,-11],la:80,rh:[5,-11],ra:100,re:1,lf:[-5,0],rf:[6,0],tilt:3,cu:{by:'belt'}},2],[{dx:6,hip:[8,-15],hd:[-15,-21],ha:-80,eyes:'shut',beak:'smile',lh:[-3,-10],la:80,rh:[5,-10],ra:100,re:1,lf:[-5,0],rf:[6,0],tilt:4,cu:{by:'belt'}},4],[{dx:6,hip:[8,-15],hd:[-15,-20],ha:-84,eyes:'shut',beak:'smile',lh:[-3,-10],la:80,rh:[5,-10],ra:100,re:1,lf:[-5,0],rf:[6,0],water:0,cu:{by:'belt'}},4],
      [{dx:6,hip:[8,-15],hd:[-15,-20],ha:-84,eyes:'wide',beak:'smile',lh:[-3,-10],la:80,rh:[5,-10],ra:100,re:1,lf:[-5,0],rf:[6,0],water:0,cu:{by:'belt'}},4],[{dx:6,hip:[2,-14],hd:[-3,-38],eyes:'up',beak:'limp',lh:[-14,-52],la:-20,le:-1,rh:[13,-15],ra:90,water:0,back:'front',pale:.5,cu:{by:'belt'},wet:31},4],
      [{dx:6,hip:[2,-13],hd:[-5,-33],ha:-8,eyes:'dizzy',beak:'limp',lh:[-13,-6],la:90,rh:[14,-6],ra:90,water:0,pale:1,cu:{by:'belt'},wet:34},2],[{dx:7,hip:[1,-11],hd:[5,-29],ha:14,eyes:'dizzy',beak:'limp',lh:[-12,-2],la:90,rh:[17,-3],ra:80,lf:[-12,0],rf:[13,0],water:0,pale:1,cu:{by:'belt'},wet:36},2],[{dx:8,lay:55,hip:[2,-12],hd:[0,-34],eyes:'dizzy',beak:'limp',lh:[-14,-12],rh:[14,-12],ra:70,water:0,pale:1,cu:{by:'belt'},wet:38},2],
      ...N(26,(i,u)=>[{dx:R(8+i*1.6+u*u*u*72),lie:1,rise:[0,1,1,0,-1,-1][i%6],hip:[2,-14],hd:[-1,-37],eyes:i<8?'dizzy':'shut',beak:i<8?'limp':'smile',lf:[-10,-3,i%4<2?0:14],rf:[8,-1,10],lh:i>8?[-22,i%4<2?-22:-32]:[-16,-18],la:i>8?(i%4<2?-170:-120):150,rh:[2,-20],ra:-120,re:1,water:0,pale:1,cu:{by:'r',a:-90},wet:40+i},1]),...N(9,i=>[{dx:170,wet:66+i},1])],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,Q=['#8f9fcf','#c6d3f0','#eef4ff','#ffffff'],W=C.wet;
    const drop=(X,Y)=>{p(X,Y-1,W[3]);p(X,Y,W[2]);p(X-1,Y,W[1]);p(X,Y+1,W[1])},ripple=(s,X,Y)=>{if(s<0||s>7)return;for(let i=-s*2;i<=s*2;i++)if(Math.abs(i)>s)p(X+i,Y,s<4?W[3]:W[2])};
    const quake=(s,X)=>{if(s<0||s>8)return;for(const e of[-1,1])for(let i=0;i<5;i++){const u=s-i*.5;if(u<0||u>6)continue;const a=X+e*(8+i*6),h=Math.max(0,(7-i)*Math.sin(Math.min(1,u/5)*PI)*1.4);for(let q=0;q<3;q++)p(a+q,G-h+q,Q[3-q]);p(a,G-h-1,Q[3])}};
    const palm=(s,X,Y,n)=>{if(s<0||s>4)return;star(p,s,X,Y,9+n*3,FX_C.gold,n);for(let i=0;i<3;i++)for(let q=0;q<5;q++)p(X+14+i*5+q-s*2,Y-5+i*5,q<2?'#ffffff':'#c9f79c')};
    if(mv==='arrive'){for(let i=0;i<6;i++)puff(p,k-i*2,x+80-i*15,G,5,Q,i);for(let i=0;i<4;i++)if(k<12)for(let q=0;q<9;q++)p(x+92*(1-k/11)+22+i*4+q,G-14-i*9,q<4?'#ffffff':'#cfe9ff');puff(p,k-12,x-14,G,8,Q,3);bits(p,k-12,x-12,G,10,Q,{sp:2.6,up:1.4,seed:4,life:9});
      const c=k-22;ripple(c,x-32,G-41);if(c>=0&&c<9)for(let i=0;i<4;i++){const e=i<2?-1:1;drop(x-32+e*(6+c*(1+i%2*.7)),G-42-c*2.4+c*c*.42+i%2*2)}glint(p,k-33,x+8,G-50,3)}
    if(mv==='idle'){const s=k%72;for(const[t,X]of[[8,x-3],[40,x-2]])ripple(s-t,X,G-49);for(const t of[33,46]){const c=s-t;if(c>=0&&c<8)for(let i=0;i<4;i++)p(x-12-c*(1+i*.4),G-31-c*1.1+c*c*.3+i,i%2?'#d4ef9c':'#3f9a44')}glint(p,s-61,x+21,G-36,3)}
    if(mv==='attack'){const st=8;quake(k-st,x+6);puff(p,k-st,x+20,G,8,Q,2);puff(p,k-st,x-14,G,6,Q,5);for(let i=0;i<5;i++)puff(p,k-13-i,x-i*18+14,G,5,Q,i);
      if(k>=12&&k<17)for(let i=0;i<4;i++)for(let q=0;q<12;q++)p(x-(k-12)*17+10+i*6+q,G-12-i*8,q<5?'#ffffff':'#c9f79c');
      for(const[t,Y,n]of[[20,-30,0],[22,-22,.1],[24,-30,.2]])palm(k-t,H+38,G+Y,n);if(k>=19&&k<29)for(let i=0;i<4;i++){const u=fxRand(k*5+i,3),v=fxRand(k*7+i,8);HAND.forEach((q,j)=>[...q].forEach((c,m)=>c==='x'&&p(H+36+u*22+m,G-40+v*26+j,i<2?C.skin[3]:m<4?C.skin[3]:C.skin[2])))}const b=k-27;palm(b,H+38,G-27,1.2);if(b>=0&&b<7)ring(p,b,H+38,G-26,4,20,FX_C.ice,.9);
      const c=k-35;if(c>=0&&c<9)for(let i=0;i<5;i++)drop(x-72+(i-2)*(3+c),G-54-c*2.2+c*c*.4+i%2*3)}
    if(mv==='hurt'||mv==='stun'){star(p,k,x-6,G-32,9,FX_C.gold,.2);for(let i=0;i<7;i++){const c=k,e=i-3;if(c<12)drop(x+4+e*(2+c*.9),G-50-c*(2+i%3*.5)+c*c*.3)}ripple(k-(mv==='stun'?20:6),x+4,G-49)}
    if(mv==='escape'){star(p,k,x-6,G-32,9,FX_C.gold,.2);if(k<12)for(let i=0;i<7;i++)drop(x+4+(i-3)*(2+k*.9),G-50-k*(2+i%3*.5)+k*k*.3);
      // out of the dish, in one long ribbon, and on to the snow
      const s=k-17;if(s>=0&&s<12){const a=Math.min(18,s*6),b=Math.max(0,(s-6)*4),X=x-24;for(let j=b;j<a;j++){const w=2.4+Math.sin(j*.5+s)*.8+(j<3?1.4:0);for(let i=-R(w);i<=w;i++)p(X+i-(j<4?0:.5),G-18+j,i<-w*.4?W[3]:i<w*.3?W[2]:W[1])}if(s>2)for(let i=0;i<6;i++){const c=(s*1.3+i*1.7)%6;drop(X+(i%2?1:-1)*(3+c*1.7),G-c*2.2+c*c*.5)}}
      if(k>=20&&k<32){const w=Math.min(1,(k-20)/9);for(let i=-R(18*w);i<=18*w;i++)for(let j=0;j<3;j++)if(Math.abs(i)<18*w-j*3)p(x-22+i,G+1+j,j?(i+k*2+60)%11<4?W[2]:W[1]:W[3])}
      if(k>=32)flow(p,k-1,x,G,1);if(k>40&&k<62)for(let i=0;i<4;i++){const c=(k*1.1+i*3)%8,X=x-10+(k-38)*3+i*9;drop(X,G-1-c*2+c*c*.32)}}
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
