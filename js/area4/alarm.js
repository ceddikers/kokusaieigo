'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Alarm clock: it wakes the whole school every morning and has never once slept enough itself. The hands of the clock are its hands,
// so its mood is always a time of day: ten past ten when it is pleased, twenty past eight when it can hardly stay awake.
{
  const C={pink:['#6c1240','#c62c64','#f45e8c','#ffb4c8'],side:['#4a0c30','#8e1c4c','#c62c64','#f45e8c'],brass:['#7a3c14','#cc862c','#ffcc4c','#fff2b0'],dial:['#c8a878','#f0dcb0','#fff6dc','#ffffff'],hand:['#120e2c','#262050','#443e80','#7a74b8'],glove:['#8c92bc','#d4daee','#ffffff','#ffffff'],cap:['#14505c','#1f8a90','#46c2b8','#b4f4e4'],white:['#8c9cc8','#d2def4','#f8fcff','#ffffff'],red:['#7c1030','#e0304c','#ff6a78','#ffc4c4'],ink:'#1b1438',shoe:['#2a1a3c','#4e3468','#7c5a9c','#b89cd4']};
  const W=130,H=108,X=62,G=98,R=19,R0=Math.round,rd=d=>d*Math.PI/180;
  const EYES={open:['.kkkk...kkkk.','kwwwwk.kwwwwk','kbbwwk.kbbwwk','kbkwwk.kbkwwk','kbbwwk.kbbwwk','kwwwwk.kwwwwk','.kkkk...kkkk.'],half:['.kkkk...kkkk.','kllllk.kllllk','kllllk.kllllk','kkkkkk.kkkkkk','kbkwwk.kbkwwk','kbbwwk.kbbwwk','.kkkk...kkkk.'],slit:['.kkkk...kkkk.','kllllk.kllllk','kllllk.kllllk','kllllk.kllllk','kkkkkk.kkkkkk','kbkwwk.kbkwwk','.kkkk...kkkk.'],
    shut:['.............','.kkkk...kkkk.','kllllk.kllllk','kllllk.kllllk','kllllk.kllllk','kkkkkk.kkkkkk','.k..k...k..k.'],wide:['.kkkk...kkkk.','kwwwwk.kwwwwk','kwwwwk.kwwwwk','kwkkwk.kwkkwk','kwkkwk.kwkkwk','kwwwwk.kwwwwk','.kkkk...kkkk.'],right:['.kkkk...kkkk.','kwwwwk.kwwwwk','kwwbbk.kwwbbk','kwwkbk.kwwkbk','kwwbbk.kwwbbk','kwwwwk.kwwwwk','.kkkk...kkkk.'],up:['.kkkk...kkkk.','kwbkwk.kwbkwk','kwbbwk.kwbbwk','kwwwwk.kwwwwk','kwwwwk.kwwwwk','kwwwwk.kwwwwk','.kkkk...kkkk.'],
    mad:['kk.........kk','kkkk.....kkkk','klllkk.kklllk','kbbkwk.kbbkwk','kbkwwk.kbkwwk','kwwwwk.kwwwwk','.kkkk...kkkk.'],hurt:['.............','kk..k...k..kk','..kk.....kk..','....k...k....','..kk.....kk..','kk..k...k..kk','.............'],happy:['.............','.kkkk...kkkk.','kk..kk.kk..kk','k....k.k....k','.............','.............','.............'],one:['.............','.kkkk...kkkk.','kllllk.kllllk','kllllk.kkkkkk','kllllk.kbkwwk','kkkkkk.kbbwwk','.k..k...kkkk.']};
  const MOUTH={flat:['.........','..kkkkk..','.........'],sleep:['.........','...kkk...','...krk...','....k....'],yawn:['..kkkkk..','.krrrrrk.','krrrrrrrk','krrrrrrrk','krpppppk.','.krppprk.','..kkkkk..'],o:['...kkk...','..krrrk..','..krrrk..','...kkk...'],loud:['kkkkkkkkk','kwwwwwwwk','krrrrrrrk','krpppppkk','.krpppk..','..kkkkk..'],smile:['.k.....k.','..k...k..','...kkk...'],wavy:['.........','.kk..kk..','k..kk..k.'],grit:['.kkkkkkk.','kwkwkwkwk','.kkkkkkk.']};
  const NUM={1:['.1.','11.','.1.','.1.','111'],2:['111','..1','111','1..','111'],3:['111','..1','.11','..1','111'],6:['111','1..','111','1.1','111'],9:['111','1.1','111','..1','111']};
  function put(S,T,ox,oy,x,y,a,sep){x=R0(x);y=R0(y);if(!a)return S.part(T.g.flatMap((q,v)=>q.flatMap((k,u)=>k?[[x+u-ox,y+v-oy,k]]:[])),sep);const r=rd(-a),c=Math.cos(r),s=Math.sin(r),o=[];for(let j=-46;j<=46;j++)for(let i=-46;i<=46;i++){const u=R0(ox+i*c-j*s),v=R0(oy+i*s+j*c),k=T.g[v]&&T.g[v][u];if(k)o.push([x+i,y+j,k])}S.part(o,sep)}
  const BASE={dx:0,rise:0,rot:0,cy:-25,h:248,m:112,eyes:'half',mouth:'flat',sq:0,ham:.25,shake:0,btn:0,cap:0,capy:0,bub:0,snow:0,size:1,f1:[-8,0],f2:[8,0],air:0,crack:0,quilt:0,hem:0,to:0,hl:19,ml:25};
  // the clock itself, upright on a sheet of its own; its middle is at (42,50)
  const clocks={},CX=42,CY=50;
  function clock(p){const id=[p.eyes,p.mouth,p.sq.toFixed(2),p.ham.toFixed(1),R0(p.shake),p.btn,p.snow,p.crack].join();if(clocks[id])return clocks[id];
    const S=pxSheet(84,76),rx=R*(1+p.sq),ry=R*(1-p.sq),top=CY-ry,disc=(x,y,a,b,f)=>{const o=[];for(let j=-Math.ceil(b);j<=b;j++)for(let i=-Math.ceil(a);i<=a;i++){const d=(i/(a+.3))**2+(j/(b+.3))**2;if(d>1)continue;const c=f(i,j,d);if(c)o.push([x+i,y+j,c])}return o};
    // the bells, their posts, the hammer that lives between them, and the handle with the button on it
    const sh=p.shake,bell=(s,k)=>{const bx=CX+s*11+(s<0?-sh:sh)*.7,by=top-3-(p.crack&&s>0?-2:0)+(s<0?sh:-sh)*.6,o=[];S.limb([CX+s*9,top+3],[bx,by],2.4,2.4,C.brass,0);const ca=Math.cos(s*.5),sa=Math.sin(s*.5);for(let j=-12;j<=8;j++)for(let i=-13;i<=13;i++){const u=i*ca+j*sa,v=-i*sa+j*ca;let t=-1;if(v>-1.2&&v<=.9&&Math.abs(u)<=9.2)t=u<-4?3:u<2?2:u<6?1:0;else if(v<=-1.2&&(u/8)**2+((v+1)/7.6)**2<=1)t=v>-2.4?0:((u+2.6)/3)**2+((v+5)/2)**2<1?3:u<.5?2:u<4.6?1:0;else if(v<-8&&v>-10.6&&Math.abs(u)<1.5)t=2;if(t>=0)o.push([R0(bx+i),R0(by+j),C.brass[t]])}S.part(o,1)};
    const hx=CX+p.ham*7,hy=top-10;S.limb([CX-10,top-4],[CX-6,top-14],2,2,C.brass,0).limb([CX+10,top-4],[CX+6,top-14],2,2,C.brass,0).limb([CX-7,top-14],[CX+7,top-14],2.4,2.4,C.brass,1);
    S.part(disc(CX,top-16+p.btn*2,5,3-p.btn,(i,j)=>C.red[j<-1&&i<1?3:i<-1||j<-1?2:i>2?0:1]),1);
    bell(-1);bell(1);S.limb([CX,top+1],[hx,hy+2],1.8,1.6,C.hand,1).blob([[hx,hy,2.7,2.9,C.hand]],1);
    // the case: a drum of pink enamel, and the dial in the front of it
    S.part(disc(CX+4,CY,rx,ry,(i,j)=>C.side[i>rx*.8?1:j<-ry*.5?2:j>ry*.6?0:1]),1);
    S.part(disc(CX,CY,rx,ry,(i,j,d)=>{const l=-(i/rx)*.6-(j/ry)*.7,r=Math.sqrt(d);if(r>.8)return C.pink[l>.62?3:l>.05?2:l>-.6?1:0];if(r>.74)return l>.1?C.pink[0]:C.pink[2];const sh=l>.42&&r>.6;return C.dial[sh?1:r>.62&&l<-.4?3:2]}),1);
    S.part([[-13,-10,3],[-12,-11,3],[-11,-12,3],[-14,-8,3],[-10,-13,3]].map(([i,j,t])=>[CX+i*(1+p.sq)-1,CY+j*(1-p.sq)-1,C.pink[t]]));
    const num=(n,x,y,c='#a8743c')=>S.map(NUM[n],{1:c},R0(CX+x),R0(CY+y*(1-p.sq)));num(1,-4,-14);num(2,0,-14);num(9,-14,-2);num(3,11,-2);num(6,-1,10);
    S.part([1,2,4,5,7,8,10,11].map(h=>[CX+Math.sin(h*Math.PI/6)*13,CY-Math.cos(h*Math.PI/6)*13,'#d8b078']));
    if(p.crack)S.part([[6,-13],[7,-12],[6,-11],[7,-10],[8,-9],[8,-8],[9,-7],[7,-9],[5,-11],[10,-7]].map(([i,j])=>[CX+i,CY+j,'#6a5a7c']));
    const E=EYES[p.eyes]||EYES.half;S.map(E,{k:C.ink,w:'#ffffff',b:'#3a78d8',l:'#f08aa4'},CX-6,CY-9);const M=MOUTH[p.mouth]||MOUTH.flat;S.map(M,{k:C.ink,w:'#ffffff',r:'#8c1c48',p:'#ff7a90'},CX-4,CY+(M.length>5?3:5));
    if(p.eyes==='half'||p.eyes==='slit'||p.eyes==='shut'||p.eyes==='one')S.part([[-6,-1],[-5,-1],[-4,-1],[3,-1],[4,-1],[5,-1]].map(([i,j])=>[CX+i,CY+j+(p.eyes==='shut'?0:-1)+1,'#d8a0a8'])); // it has not slept
    if(p.snow){const o=[],w=p.snow>1?13:8;for(let i=-w;i<=w;i++){const b=top-17+p.btn*2+Math.abs(i)*.45+(Math.abs(i)>7?3:0),h=(1-(i/(w+1))**2)*(p.snow>1?8:5);for(let j=0;j<=h;j++)o.push([CX+i,b-j,C.white[j>h-1.6?3:i<0?2:j<2?0:1]])}S.part(o,1)}
    return clocks[id]=S}
  const glove=(S,x,y,a,r)=>{const c=Math.sin(rd(a)),s=-Math.cos(rd(a));S.limb([x+s*.6,y-c*.6],[x+c*2+s*3.6,y+s*2-c*3.6],2.4,2,C.glove,1).blob([[x+c*1.6,y+s*1.6,r,r,C.glove]],1);S.part([[x+c*3.4-s*.9,y+s*3.4+c*.9,C.glove[0]],[x+c*3.4+s*1,y+s*3.4-c*1,C.glove[0]]])};
  // a quilt made of patches, thrown over the whole of it: the bells make two ears
  const PATCH=[['#175a70','#2790a2','#5cc8c4'],['#d8bc88','#f8e6bc','#fffaea'],['#a03058','#ee6a90','#ffaec0']];
  const patch=(a,b)=>PATCH[(a+b)%2?1:(a*3+b)%4===0||(a+b*5)%8===2?2:0];
  function quilt(S,p){const o=[],w=24;
    const roof=i=>{const a=Math.abs(i),e=Math.abs(a-12.5),ear=e<9?G-47-Math.sqrt(1-(e/9)**2)*13:G,sag=a<12?G-51+Math.cos(a/12*3.14)*2.5:G,side=G-44+Math.max(0,a-20)*4.6;return Math.min(ear,sag,side)};
    for(let i=-w-4;i<=w+5;i++){const y0=roof(i),y1=G-3+Math.sin(i*.5+p.hem)*1.7;for(let y=Math.ceil(y0);y<=y1;y++){const v=Math.max(0,(y-G+44)/44),sx=R0(i*(1.05-v*.14))+110,sy=R0(y-G+110-i*i*.012),fold=Math.sin(i*.42+p.hem*.6)*v,l=(i<-13?.5:i>9?-.55:0)+fold*.8+(y-y0<3?.7:0)-(y<G-42&&Math.abs(i)<5?.7:0)-(y>G-45&&y<G-41&&Math.abs(Math.abs(i)-13)<8?.8:0)+(y>G-41&&y<G-34&&Math.abs(i+5)<9?.5:0),k=patch(Math.floor(sx/11),Math.floor(sy/11)),t=l>.45?2:l<-.45?0:1;
        o.push([X+i,y,y>y1-1.6?C.white[l<-.3?1:3]:(sx%11===0||sy%11===0)&&(sx+sy)%3?k[Math.max(0,t-1)]:k[t]])}}
    S.part(o,1)}
  function draw(q){const p={...BASE,...q},S=pxSheet(W,H),cx=X,cy=G+p.cy,c=Math.cos(rd(p.rot)),s=Math.sin(rd(p.rot)),at=(x,y)=>[cx+x*c-y*s,cy+x*s+y*c],ry=R*(1-p.sq);
    for(const[f,hx]of[[p.f2,8],[p.f1,-8]]){const a=at(hx*.9,ry-2),b=p.air?at(hx*1.2,ry+4+f[1]*.5):[X+f[0],G+f[1]-2];S.limb(a,b,3,2.6,C.brass,1).blob([[b[0]-1,b[1]+.4,4,2.4,C.shoe]],1);S.part([[b[0]-3,b[1]-1,C.shoe[3]]])}
    if(p.quilt>=1){quilt(S,p);if(p.ml<30){const Y=cy+2,s=p.to?1:-1,Z=X+s*23,y=Y+Math.sin(p.hem)*2;S.limb([Z,Y],[Z+s*p.ml,y],2.6,2.2,C.hand,1);glove(S,Z+s*p.ml,y,s*90,3.4)}}
    else{
      put(S,clock(p),CX,CY,cx,cy,p.rot,1);
      const b0=at(12,-ry-9),L=p.capy,sw=p.cap*2.5,P0=[b0[0]+1,b0[1]+1],P1=[b0[0]+5-L*3+sw*.4,b0[1]-15-L*9],P2=[b0[0]+20-L*12+sw,b0[1]-13-L*24],P3=[b0[0]+19-L*8+sw*1.6,b0[1]+8-L*42],o=[],seen={}; // a nightcap on the right-hand bell: it hangs down, or it stands on end
      for(let i=0;i<=44;i++){const u=i/44,v=1-u,X1=v*v*v*P0[0]+3*v*v*u*P1[0]+3*v*u*u*P2[0]+u*u*u*P3[0],Y1=v*v*v*P0[1]+3*v*v*u*P1[1]+3*v*u*u*P2[1]+u*u*u*P3[1],r=8.2*(1-u)**.8+1.2,K=(u*6.6|0)%2?C.white:C.cap;for(let b=-Math.ceil(r);b<=r;b++)for(let a=-Math.ceil(r);a<=r;a++){const d=(a*a+b*b)/(r*r);if(d>1)continue;const l=-a/r*.6-b/r*.6;o.push([R0(X1+a),R0(Y1+b),K[l>.5?3:l>-.05?2:l>-.5?1:0]])}}
      S.part(o,1);S.limb(at(4,-ry-5.5),at(20,-ry-2.5),4.6,4.6,C.white,1);S.blob([[P3[0],P3[1]+1,3.4,3.4,C.white]],1);
      const N=at(0,1),arm=(ang,L,w,r)=>{const a=ang+p.rot,e=[N[0]+Math.sin(rd(a))*L,N[1]-Math.cos(rd(a))*L];S.limb(N,e,w,w-.4,C.hand,1);glove(S,e[0],e[1],a,r)};
      arm(p.m,p.ml,2.6,3.5);arm(p.h,p.hl,3.4,3.3);S.blob([[N[0],N[1],2.4,2.4,C.brass]],1);
      if(p.bub>.5){const b=at(-3,4+p.bub*.7),r=p.bub,o=[];for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=Math.hypot(i,j);if(d>r+.2)continue;if(d>r-1.1||(i<0&&j<0&&d>r-2.6&&d<r-1.4&&Math.abs(i-j)<r*.6)||(i>0&&(i+j*3)%5===0))o.push([b[0]-r*.6+i,b[1]+j,d>r-1.1?(j>r*.3?'#5a9cd8':'#a8e0ff'):'#ffffff'])}S.part(o)}
      if(p.quilt>0){const u=p.quilt,w=5+u*21,mx=X+20*(1-u),my=G-62-Math.sin(u*2.6)*13+u*u*8,o=[];for(let i=-Math.floor(w);i<=w;i++){const a=my+(i/w)**2*(4+u*9)+Math.sin(i*.35+u*7)*2.2*(1-u*.4),h=5+u*17+Math.sin(i*.5+u*5)*1.6;for(let j=0;j<h;j++){const sx=i+110,sy=R0(j)+110,k=patch(Math.floor(sx/11),Math.floor(sy/11)),f=Math.sin(i*.35+u*7+1),t=j<2||f>.5?2:f<-.5?0:1;o.push([R0(mx+i),R0(a+j),j>h-2?C.white[3]:k[t]])}}S.part(o,1)}
    }
    return p.size<1?pxSheet(W,H).lay(S,0,X,G,0,p.size).done():S.done()}
  const SLEEP={eyes:'shut',mouth:'sleep',h:232,m:128,cap:1},WAKE={eyes:'wide',mouth:'o',h:300,m:60,capy:1},RING=k=>({shake:k%2?2:-2,ham:k%2?1:-1,mouth:'loud',capy:1,h:300+wob(k,7),m:60-wob(k,7)});
  const HURT={dx:7,rot:18,cy:-26,eyes:'hurt',mouth:'loud',shake:3,ham:1,h:325,m:84,capy:.7,crack:1,f1:[-10,-3],f2:[8,0]},hit=n=>tween(BASE,[[HURT,2,1],[k=>({dx:n>9?5:9,rot:-10+wob(k,2),eyes:n>9&&k>6?'one':'hurt',mouth:'wavy',crack:1,h:222+wob(k,5),m:140-wob(k,5),ham:Math.sin(k*1.7),cap:1}),n,2],[{dx:3,rot:4,...WAKE,capy:.4,h:285,m:75},3,2],[{dx:1,eyes:'open',mouth:'grit',h:262,m:98},3,2]]);
  const LEN=76;
  const M=MONSTERS.alarm={draw,w:W,h:H,x:X,g:G,land:20,gone:68,shake:{attack:12},moves:{
    // somebody up there has thrown it out of the lit window, as people do. It bounces on its bells, lands on its feet, and is still asleep
    arrive:tween(BASE,[[(k,u)=>({...SLEEP,size:.2+.8*u**1.3,dx:14+Math.sin(u*3)*8,rise:28*(1-u)+Math.sin(u*2.9)*30,rot:-360+540*u,cy:-25-13*u,air:1,capy:.8}),13],[{...SLEEP,dx:14,rot:180,cy:-34,sq:.14,air:1,ham:1,eyes:'hurt',btn:1},2,1],[(k,u)=>({...SLEEP,dx:14-14*u,rise:Math.sin(u*2.7)*17,rot:180+180*u,cy:-36+11*u,air:1,capy:.6,mouth:'o'}),8],[{...SLEEP,sq:.15,cy:-21.5},2,1],
      [(k,u)=>({...SLEEP,rot:Math.sin(k*.5)*7,bub:1+u*5+Math.sin(k*1.2)*.8}),13,1],[{...SLEEP,rot:7,ham:-1,shake:2},2,1],[(k,u)=>({...WAKE,rise:Math.sin(u*3.14)*9,air:k<6?1:0,rot:-3,ham:.5}),7,1],[{eyes:'right',mouth:'o',h:285,m:75,rot:2},5,2],[{eyes:'open',h:255,m:105},4,3]]),
    // it is wide awake. It is... quite awake. It only closes its eyes for a second. Ding! Who, me? Never slept
    idle:tween(BASE,[[k=>({m:112+(k>>2)*3}),8],[(k,u)=>({eyes:u<.35?'half':u<.75?'slit':'shut',rot:-u*8,h:248-u*12,m:118+u*8,cap:u,mouth:u>.7?'sleep':'flat',cy:-25+u}),13],[(k,u)=>({...SLEEP,rot:-9-u*9+Math.sin(k*.8)*1.5,cy:-24,bub:1.5+u*6+Math.sin(k*.9)*.9}),17,2],[{...SLEEP,rot:-19,ham:-1,cy:-24,shake:2},2,1],
      [{eyes:'one',mouth:'o',rot:-15,h:240,m:120,cap:.7,cy:-24,ham:-.3},1,1],[{eyes:'one',mouth:'o',rot:-11,h:252,m:108,capy:.12,rise:1,cap:.4,cy:-24.5},1,1],[{eyes:'wide',mouth:'o',rot:-7,h:266,m:94,capy:.35,rise:3},1,1],[{eyes:'wide',mouth:'o',rot:-3,h:282,m:78,capy:.6,rise:6,air:1},1,1],[(k,u)=>({...WAKE,capy:.85+u*.15,rise:7-u*u*7,air:k<4?1:0,rot:1+k*.6,ham:.6*Math.cos(k*2)}),5,1],[{eyes:'right',mouth:'flat',h:284,m:72,rot:3,capy:.2},7,3],[{eyes:'open',mouth:'smile',h:270,m:90,rot:-2},9,4],[{eyes:'half',mouth:'smile',h:260,m:100},5,4],[{},6,4]]),
    // the minute hand creeps up to twelve; it takes a breath; and then it is SEVEN O'CLOCK
    attack:tween(BASE,[[{h:210,m:330,eyes:'up',cap:.5},4,3],[k=>({h:210,m:[330,340,340,350,350,360][k],eyes:'up',rot:wob(k,k%2?1:0)}),6,1],[{h:210,m:360,sq:.15,cy:-21.5,eyes:'mad',mouth:'grit'},2,1],[k=>({...RING(k),dx:-4-Math.min(k,8)*3,rise:Math.abs(Math.sin(k*1.05))*7,air:k%3?1:0,rot:wob(k,6),eyes:'mad',sq:wob(k,.04)}),17,1],
      [{dx:-26,eyes:'wide',mouth:'o',h:285,m:75,ham:0,capy:.3},3,2],[(k,u)=>({dx:-26+26*u,rise:Math.abs(Math.sin(u*6.28))*6,air:1,eyes:'slit',mouth:'yawn',h:270,m:90}),8,2],[{eyes:'half',mouth:'flat',cap:.5},4,2]]),
    hurt:hit(4),stun:hit(18),
    // it cannot stop ringing, until it rings the snow off a branch, and the snow falls on the button. Oh... that is nice. Good night
    escape:tween(BASE,[[HURT,3,1],[k=>({...RING(k),dx:8+wob(k,2),rise:k%3,rot:wob(k,4),eyes:'hurt',crack:1}),10,1],[{dx:8,sq:.17,cy:-21,btn:1,snow:2,eyes:'wide',mouth:'flat',h:236,m:124,ham:0,capy:.5},6,1],[{dx:8,btn:1,snow:2,eyes:'slit',mouth:'smile',h:236,m:124,ham:0,cap:.5},5,3],[{dx:8,btn:1,snow:1,eyes:'shut',mouth:'yawn',h:322,m:38,sq:-.08,cy:-27,ham:0},9,4],
      [(k,u)=>({dx:8,btn:1,snow:1,eyes:'slit',mouth:'smile',h:300,m:60,ham:0,quilt:.12+u*.8}),7,1],[{dx:8,quilt:1,hem:0,f1:[-7,0],f2:[7,0],ml:99},3,1],[{dx:8,quilt:1,hem:2,ml:8,to:1},3,1],
      [(k,u)=>({dx:8+u*110,quilt:1,to:1,ml:15+Math.sin(k*.9)*3,hem:k*.8,f1:k%8<4?[-8,-4*Math.sin((k%8)*.78)]:[-3,0],f2:k%8<4?[4,0]:[8,-4*Math.sin((k%8-4)*.78)],rise:Math.abs(Math.sin(k*.785))*2}),26],[{dx:150,quilt:1,ml:99},2]])},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,glint,FX_C,fxRand}=T,S=FX_C.snow,GOLD=['#c4761c','#ffc93a','#fff0a0','#ffffff'];
      const pic=(r,K,X,Y)=>r.forEach((q,j)=>[...q].forEach((c,i)=>c!=='.'&&p(X-(q.length>>1)+i,Y-(r.length>>1)+j,K[c])));
      const wave=(X,Y,r,c,ax=-99,ay=0)=>{const n=Math.ceil(r*6.3);for(let i=0;i<n;i++){const a=i/n*6.283,s=Math.floor(a*r/7)%4;if(s===3)continue;const q=r+(s===1?1.6:0);if(Math.hypot(X+Math.cos(a)*q-ax,Y+Math.sin(a)*q*.86-ay)<24)continue;p(X+Math.cos(a)*q,Y+Math.sin(a)*q*.86,c);p(X+Math.cos(a)*(q-1),Y+Math.sin(a)*(q-1)*.86,c)}}; // sound: a ring with teeth in it
      const LET={R:['####.','##.##','##.##','####.','##.##','##.##'],I:['####','.##.','.##.','.##.','.##.','####'],N:['##..##','###.##','######','##.###','##..##','##..##'],G:['.####','##...','##.##','##.##','##.##','.####'],D:['####.','##.##','##.##','##.##','##.##','####.']};
      const word=(l,X,Y,c,z=1)=>{const r=LET[l];X=Math.round(X);Y=Math.round(Y);for(const pass of[0,1])r.forEach((q,j)=>[...q].forEach((v,i)=>{if(v!=='#')return;for(let m=0;m<z;m++)for(let n=0;n<z;n++){const A=X+i*z+m,B=Y+j*z+n;if(pass)p(A,B,j<2?'#ffffff':j>4&&z>1?'#d8204c':c);else for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1]])p(A+a,B+b,'#4a1030')}}))};
      const ding=(at,X,Y)=>{const t=k-at;star(p,t,X,Y,8,GOLD);if(t>=0&&t<6)wave(X,Y,5+t*3.4,t<3?'#fff0a0':'#ffc93a');if(t>=1&&t<11&&(t<8||t%2))[...'DING'].forEach((l,i)=>word(l,X-34+i*7-t*.5,Y-6-t*.7-(i%2)*2,'#ffc93a'))};
      const pop=(at,X,Y)=>{const t=k-at;if(t>=0&&t<4)for(let i=0;i<8;i++){const a=i*.785+.3;for(let d=0;d<2;d++)p(X+Math.cos(a)*(6+t*2+d),Y+Math.sin(a)*(6+t*2+d),d?'#a8e0ff':'#ffffff')}};
      const zed=(X,Y,n)=>{const Z=[['###','.#.','###'],['####','..#.','.#..','####'],['#####','...#.','..#..','.#...','#####']][n];Z.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#'){p(X+i+1,Y+j+1,'#1b2a50');p(X+i,Y+j,'#ffffff')}}))};
      const snore=(from,to,X,Y)=>{for(let a=from;a<to;a+=6){const t=k-a;if(t>=0&&t<14&&(t<11||t%2))zed(X+t*.7+Math.sin(t*.6)*1.5,Y-t*1.3,Math.min(2,t>>2))}};
      const fall=(at,X,y0,r,n)=>{const t=k-at;if(t<0)return;const y=y0+.55*t*t;if(y<G)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+.4)p(X+i,y+j,i+j<0?'#ffffff':'#c4d8f3');puff(p,t-Math.ceil(Math.sqrt((G-y0)/.55)),X,G+1,3+r,S,n)};
      if(mv==='arrive'){if(k<4)for(let i=0;i<6;i++)p(x+14+i*2-5,66-k*6-(i%2)*3,'#ffe27a');for(let i=0;i<5;i++){const u=(k-1-i*.8)/13;if(k<13&&u>0)p(x+14+Math.sin(u*3)*8,94-(28*(1-u)+Math.sin(u*2.9)*30)-10*u,'#ffffff')}
        ding(13,x+14,G-6);puff(p,k-13,x+2,G,8);puff(p,k-13,x+26,G,8,S,2);bits(p,k-13,x+14,G,14,S,{sp:3,up:2,seed:4});puff(p,k-23,x-13,G,7);puff(p,k-23,x+13,G,7,S,3);snore(24,34,x+16,G-46);pop(38,x-8,G-16);ding(38,x-11,G-52);puff(p,k-47,x-10,G,5);puff(p,k-47,x+10,G,5,S,2)}
      if(mv==='idle'){const t=k%LEN,s=k;k=t;snore(20,34,x+14,G-48);pop(38,x-12,G-14);ding(38,x-20,G-46);puff(p,t-47,x-10,G,5);puff(p,t-47,x+10,G,5,S,2);
        const w=t-53;if(w>=0&&w<14&&w%7<5){const X=x-26+(w>6?1:0),Y=G-38+w;pic(['..k..','.kbk.','kbwbk','kbbbk','.kkk.'],{k:'#2a5a9c',b:'#8fd0ff',w:'#ffffff'},X,Y)}k=s}
      if(mv==='attack'){for(const a of[0,4,6,8,10]){const t=k-a;if(t>=0&&t<2)for(const s of[-1,1])for(let d=0;d<3;d++)p(x+s*(6+d*2+t),G-58-d-t,'#fff0a0')} // tick, tick, tick
        for(let i=0;i<5;i++){const t=k-12-i*3;if(t<0||t>9)continue;const D=-4-Math.min(i*3,8)*3,c=t<4?'#ffffff':i%2?'#ffc93a':'#ff8aa4';wave(x+D+(i%2?11:-11),G-50,6+t*10,c,x+D,G-28)}
        [...'RIIIIING'].forEach((l,i)=>{const t=k-12-i*1.5;if(t<0||t>12)return;const v=t/8,X=x-30-(x-30-hx-34)*v,Y=G-54+v*v*20+wob(k+i,2);if(X>hx+20)word(l,X-5,Y+(i%2?4:-5)-(v>.25?4:0),i%2?'#ffc93a':'#ff6a88',v>.25?2:1)});
        const e=k-20;star(p,e,hx+40,G-32,13,GOLD);star(p,e-4,hx+34,G-26,10,GOLD);bits(p,e,hx+42,G-30,16,GOLD,{sp:3.2,up:2,seed:3});for(let i=0;i<12;i++)puff(p,k-13-i*1.6,x-4-Math.min(i,5)*4+(i%2?12:-12),G,4,S,i);
        [[6,40],[20,34],[62,30],[78,33],[92,31],[103,33],[118,48],[131,40],[143,34],[158,30],[170,30],[184,34],[194,44]].forEach(([X,Y],i)=>{fall(14+(i*5)%9,X,Y,i%3?1:2,i);if(k>12&&k<24&&(k+i)%3===0)p(X+wob(k,1),Y+3,'#ffffff')})} // and all the snow comes off everything
      const junk=()=>{star(p,k-1,x-16,G-34,10,GOLD);const t=k;if(t<16){const Y=v=>Math.min(G-2,G-34-v*t+.42*t*t);pic(['.k.k.','kbbbk','.b.b.','kbbbk','.k.k.'],{k:'#7a3c14',b:'#ffcc4c'},x+18+t*2.4,Y(4.2));pic(['kk..','.kkk','kkk.','.kkk','kkk.','.kkk'],{k:t%2?'#dfe6f6':'#a4aecb'},x-14-t*1.5,Y(4.8));pic(['kk','kk'],{k:'#ffcc4c'},x+8+t*1.2,Y(5.4))}};
      if(mv==='hurt'||mv==='stun')junk();
      if(mv==='escape'){junk();for(let i=0;i<4;i++){const t=k-3-i*3;if(t>=0&&t<7&&k<13)wave(x+8+(i%2?11:-11),G-50,6+t*6,i%2?'#ffc93a':'#ff8aa4',x+8,G-26)}
        for(let i=0;i<7;i++){const t=k-5-i;if(t>=0&&t<7)p(x+2+(i*5)%16,22+t*t*.6,'#ffffff')}const f=k-8;if(f>=0&&f<5){const y=16+f*f*1.15;for(let j=-5;j<=4;j++)for(let i=-9;i<=9;i++)if((i/9.4)**2+(j/5)**2<1)p(x+8+i,y+j,j<-2||i+j<-6?'#ffffff':j>2?'#8fa9d6':'#dce8fb')}
        bits(p,k-13,x+8,G-58,16,S,{sp:2.6,up:1.2,seed:7});puff(p,k-13,x-6,G-50,5,S,2);puff(p,k-13,x+22,G-50,5,S,4);
        const s=k-37;for(let i=0;i<3;i++)if(s>=i&&s<5+i)glint(p,s-i,x-14+i*18,G-66-(i%2)*6,5,GOLD);puff(p,k-44,x-16,G,5);puff(p,k-44,x+30,G,5,S,1);
        for(let a=46;a<72;a+=6){const t=k-a,X=x+8+(a-50)*4.4+6;if(t>=0&&t<14&&(t<11||t%2))zed(X+t*.4,G-62-t*1.2,Math.min(2,1+(t>>2)))}for(let i=0;i<(k-50)*4.2&&i<140;i++){const X=x-16+i;if(k>50&&X<200&&X%7<5){p(X,G+1,'#a9bfe0');if(X%3)p(X,G+3,'#c4d6ee')}}}
    }};
  if(typeof module!=='undefined')module.exports={};
}
