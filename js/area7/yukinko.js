'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Snow child: comes out to play on the first night of deep snow, in a straw snow cape that is one size too big. It is shy, so it hides in
// the cape and is quite sure that nobody can tell it from a heap of straw. It always wants to play one more game.
{
  const C={straw:['#6e4826','#b98438','#e9c062','#fff2b4'],skin:['#d07a6c','#f6b696','#ffdcc0','#fff3e4'],red:['#7e1a34','#d23346','#f56a5c','#ffb49a'],navy:['#141a44','#28387c','#4a62b4','#8aa4e4'],boot:['#5c3c24','#a2743a','#dcb060','#fbe49c'],snow:['#8088c4','#bcc6ee','#ecf0ff','#ffffff'],ink:'#22142e'};
  const W=132,H=92,CX=66,GR=78,RAD=Math.PI/180,Z=Math.round;
  const EYES={open:['kkk...kkk','wkk...wkk','kkk...kkk','kkk...kkk','.k.....k.'],left:['kkk...kkk','wwk...wwk','wwk...wwk','kkk...kkk','.k.....k.'],right:['kkk...kkk','kww...kww','kww...kww','kkk...kkk','.k.....k.'],up:['wwk...wwk','wwk...wwk','kkk...kkk','kkk...kkk','.k.....k.'],cross:['kkk...kkk','kkk...kkk','kkw...wkk','kkw...wkk','.k.....k.'],shut:['.........','.........','k.k...k.k','.k.....k.','.........'],happy:['.........','.k.....k.','k.k...k.k','.........','.........'],squeeze:['.........','k.......k','.kk...kk.','k.......k','.........'],hurt:['k.k...k.k','.k.....k.','k.k...k.k','.........','.........'],sly:['.........','kkk...kkk','wkk...wkk','kkk...kkk','.........']};
  const MOUTH={smile:['k...k','.kkk.'],laugh:['kkkkk','krrrk','.krk.'],o:['.k.','krk','.k.'],wave:['.k.k.','k.k.k']};
  // the cape: three skirts of straw, one over the other, tied at the top. Every straw has its own light and its own length
  function cape(S,cx,by,h,w,{lean=0,tip=0,seed=3,snow=1,flare=0}){
    const o=[],ends=[.4,.72,1],mid=t=>cx+lean*(1-t)+tip*Math.max(0,(.36-t)/.36)**1.6;
    for(let j=0;j<=h;j++){const t=j/h,n=t<ends[0]?0:t<ends[1]?1:2,s=n?ends[n-1]:0,q=(t-s)/(ends[n]-s),hw=(t<.13?.7+t*12:w*(.1+.9*((t-.13)/.87)**.78))+(t>.2?q*2.2-.8:0)+flare*t*t*4,c=mid(t),left=(ends[n]*h-j);
      for(let i=-Math.ceil(hw)-1;i<=hw+1;i++){const u=i/hw,k=Z(u*7.5+n*.5),r=fxRand(k+n*23+40,seed),e=1.02+(fxRand(k*3+j,seed+1)-.6)*.16;if(Math.abs(u)>e)continue;let l=-u*1.05+(r-.5)*1.7+.45-(q>.75?.25:0);if(n<2&&left<r*3.6)l=-3;if(n&&(t-s)*h<2.2)l=-3;if(n===2&&left<fxRand(k,seed+7)*3.2&&h>14)continue;
        let v=C.straw[l>.95?3:l>.05?2:l>-1?1:0];if(t<.17&&t>=.12)v=C.red[u<0?2:1];if(snow&&t<.09+(u<0?.03:0))v=C.snow[u>.2?2:3];o.push([c+i,by-h+j,v])}}
    // snow that has settled on the left shoulder
    if(snow)for(let i=0;i<11;i++){const t=.3+i*.018,x=mid(t)-w*(.1+.9*((t-.13)/.87)**.78)+1;o.push([x-1,by-h+t*h,C.snow[3]],[x,by-h+t*h,C.snow[3]],[x+1,by-h+t*h,C.snow[i<8?3:2]]);if(i>5)o.push([x+2,by-h+t*h,C.snow[2]])}
    S.part(o,1);return mid}
  const face=(S,x,y,p,r=1)=>{const{eyes='open',mouth='',scarf=1}=p,k={k:C.ink,w:'#ffffff',r:'#e0506a'};S.blob([[x,y,8.2*r,7*r,C.skin,1.4]],0,(X,Y,t)=>Y<y-3.8*r-((X-Z(x)+30)%3===1?1.2:0)?C.ink:Math.hypot((X-x+5.6*r)/2.2,(Y-y-2.4*r)/1.7)<1||Math.hypot((X-x-4.8*r)/2.2,(Y-y-2.4*r)/1.7)<1?(t>1?'#ff8a80':'#ee6070'):null);
    S.map(EYES[eyes],k,Z(x-5),Z(y-3));if(scarf&&!mouth)S.blob([[x-1,y+6*r,8*r,3*r,C.red,1]],1,(X,Y,t)=>(X+2*Y)%6===0?C.red[Math.max(0,t-1)]:null);else if(mouth)S.map(MOUTH[mouth],k,Z(x-1-MOUTH[mouth][0].length/2),Z(y+2))};
  const boot=(S,x,y,r=1)=>S.blob([[x,y-3.4*r,3*r,3.6*r,C.boot,.4],[x-1.6*r,y-1.7*r,4*r,2.3*r,C.boot,1]],1,(X,Y,t)=>(X+Y)%3===0&&t<3?C.boot[Math.max(0,t-1)]:null);
  function draw(p){
    const{y=0,h=44,w=17,lean=0,tip=0,open=1,look=[0,0],eyes='open',near=[-17,-12],far=[16,-12],sit=0,hide=0,feet=[[0,0],[0,0]],rot=0,flare=0,wall=0,hut=0,walk=0,snow=1,flap=0,lamp=0}=p,S=pxSheet(W,H),by=GR-y;
    if(hut)return home(S,p);
    const legs=Math.max(p.leg||0,(h-27)*.36);
    if(!sit)for(const[i,s]of[[1,1],[0,-1]]){const f=feet[i],x=CX+s*5.4+f[0],Y=by-f[1];S.limb([CX+s*4,by-legs-3],[x,Y-4],3.4,3.2,C.navy,1);boot(S,x,Y)}
    const cy=by-legs+1,arm=(s,[a,b])=>{const e=[CX+a,cy+b];S.limb([CX+s*(w-5),cy-h*.42],e,5,4.4,C.navy,1);S.blob([[e[0],e[1],4.2,4,C.red,1],[e[0]+(s<0?2.4:-2.4),e[1]-2.6,1.8,1.8,C.red,.6]],1);S.part([[e[0]-2,e[1]-1,C.snow[3]],[e[0],e[1]+1,C.snow[3]]],0)};
    if(!hide&&far)arm(1,far);
    const mid=cape(S,CX,cy,h,w,{lean,tip,snow,flare}),fx=mid(.56)-2+look[0],fy=cy-h*.45+look[1];
    if(open>.6){S.blob([[fx,fy,10.4,8.8,[C.ink,C.ink,'#4a2e2a','#6e4826']]],1);face(S,fx,fy+.6,p)}else if(open>.05){S.blob([[fx,fy,9.6,1.4+open*4.4,[C.ink,C.ink,C.ink,'#3a2230']]],1);const e=eyes==='right'?1:eyes==='left'?-1:0,Y=Z(fy);if(eyes!=='shut')for(const s of[-5,2])S.part([[fx+s,Y-1,'#ffffff'],[fx+s+1,Y-1,'#ffffff'],[fx+s+2,Y-1,'#ffffff'],[fx+s,Y,'#ffffff'],[fx+s+1,Y,'#ffffff'],[fx+s+2,Y,'#ffffff'],[fx+s+1+e,Y,'#5a6ae0'],[fx+s+1+e,Y-1,'#22142e']].map(([a,b,c])=>[Z(a),b,c]),0);else for(const s of[-5,2])S.part([[Z(fx+s),Y,'#c9a0a0'],[Z(fx+s)+1,Y,'#c9a0a0'],[Z(fx+s)+2,Y,'#c9a0a0']],0)}
    if(!hide&&near)arm(-1,near);
    if(wall){S.blob([[CX+1,GR,25,wall,C.snow,1.4],[CX-19,GR,8,wall*.62,C.snow,.6],[CX+21,GR,7,wall*.5,C.snow,.4],[CX-7,GR-wall*.72,8,4.5,C.snow,.8],[CX+12,GR-wall*.68,7,4,C.snow,.5]],1,(X,Y,t)=>Y>GR?null:(GR-Y)%7===6&&fxRand(X>>2,GR-Y)>.35?C.snow[Math.max(0,t-1)]:null);for(let Y=GR+1;Y<H;Y++)S.g[Y].fill(null)}
    if(rot){const R=pxSheet(W,H),an=-rot*RAD,c=Math.cos(an),s=Math.sin(an),py=by-16,ox=p.ox||0,oy=p.oy||0;for(let b=1;b<H-1;b++)for(let a=1;a<W-1;a++){const u=a-CX-ox,v=b-py-oy,Y=Z(py+u*s+v*c);if(Y<0||Y>=H)continue;const q=S.g[Y][Z(CX+u*c-v*s)];if(q)R.g[b][a]=q}return R.done()}
    const R=S.done();if(wall)R[GR+1]=Array(W).fill(null);return R;
  }
  // a kamakura: a little house of snow, with a lamp in it; and, when it has to be, with boots
  function home(S,p){const{y=0,feet=[[0,0],[0,0]],eyes='happy',mouth='smile',lamp=1,wave=0,walk=0,lean=0}=p,by=GR-y-(walk?6:0),cx=CX;
    if(walk)for(const[i,s]of[[1,1],[0,-1]])boot(S,cx+s*10+feet[i][0],GR-feet[i][1],1.35);
    S.blob([[cx+lean,by-17,24,18,C.snow,1],[cx+lean*.4,by-8,26,10,C.snow,1]],1,(X,Y,t)=>{if(Y>by)return null;const r=Math.floor((by-Y)/7),q=((X-cx+r*5+60)%13+13)%13;return(by-Y)%7===6&&fxRand(X>>2,r)>.25||q===0&&fxRand(r,Z(X/13))>.2?C.snow[Math.max(0,t-1)]:null});
    for(let X=0;X<W;X++)for(let Y=Z(by)+1;Y<H;Y++)if(S.g[Y][X]&&C.snow.includes(S.g[Y][X]))S.g[Y][X]=null;
    const dx=cx-6+lean*.6,o=[];for(let b=-19;b<=0;b++)for(let a=-9;a<=9;a++){const r=b<-10?Math.hypot(a/9,(b+10)/9):Math.abs(a)/9;if(r>1)continue;const d=Math.hypot(a-3,(b+7)*.9);o.push([dx+a,by+b,!lamp?(r>.8?'#4a4a8a':'#2a2450'):r>.86?'#fff0b0':d<4?'#fff6c4':d<8?'#ffc85e':d<11?'#f0903e':'#b8543c'])}S.part(o,1);
    // it looks out of the door: only the head of the cape and the face
    const q=[];for(let j=0;j<15;j++){const hw=.8+j*.62;for(let i=-Math.floor(hw);i<=hw;i++)q.push([dx-1+i,by-16+j,j<2?C.red[2]:C.straw[i<-hw*.3?3:i<hw*.5?((i+j)%4?2:1):1]])}S.part(q,1);S.blob([[dx-1,by-6,6.4,5.2,C.skin,1.4]],1,(X,Y,t)=>Y<by-9?C.ink:Math.hypot((X-dx+5.4)/1.8,(Y-by+4)/1.4)<1||Math.hypot((X-dx-3)/1.8,(Y-by+4)/1.4)<1?'#ee6070':null);
    const k={k:C.ink,w:'#ffffff',r:'#e0506a'},E={open:['kk..kk','wk..wk','kk..kk'],happy:['.k...k','k.k.k.'].map((r,i)=>i?'k.kk.k':'.k..k.'),right:['kk..kk','kw..kw','kk..kk'],shut:['......','kk..kk']}[eyes]||['kk..kk','wk..wk','kk..kk'];S.map(E,k,Z(dx-4),Z(by-8));S.map(MOUTH[mouth||'smile'],k,Z(dx-3.5),Z(by-4));
    if(wave){const a=[dx-10,by-12-(wave>1?4:0)];S.limb([dx-5,by-4],a,3.4,3.2,C.navy,1);S.blob([[a[0],a[1],3.8,3.6,C.red,1]],1)}
    return S.done()}
  const mix=(a,b,u)=>typeof b==='number'?a+(b-a)*u:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,flip:0,size:.6,leg:0,y:0,h:44,w:17,lean:0,tip:0,open:1,look:[0,0],eyes:'open',mouth:'',scarf:1,near:[-17,-12],far:[16,-12],hide:0,sit:0,feet:[[0,0],[0,0]],rot:0,ox:0,oy:0,flare:0,wall:0,hut:0,walk:0,snow:1,lamp:1,wave:0},SNAP='flip hide sit hut walk snow lamp wave scarf size'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // a heap of straw, and the same heap when nobody looks: little quick boots underneath
  const HEAP={hide:1,sit:1,open:0,h:27,w:18},RUN=k=>({feet:k%4<2?[[-5,k%2?1:3],[4,0]]:[[3,0],[-4,k%2?1:3]],y:k%2,leg:4,lean:-3,tip:4-(k%2)*2}),sneak=(a,b,n)=>[(k,u)=>({...HEAP,sit:0,h:29,...RUN(k),dx:a+(b-a)*u}),n];
  const STEPS=[40,38,36,34,32,30,29.9,28.4],DOWN=(i,eyes='squeeze',h=STEPS[i])=>({eyes,h,w:h>37?17.5:18,open:h<30?.4:1,hide:h<34?1:0,sit:h<32?1:0,near:[-8-(h-31)*.3,-8-(h-31)*.4],far:[8+(h-31)*.3,-8-(h-31)*.4]});
  const ARMS={near:[-20,-36],far:[19,-36]},GIGGLE=k=>({eyes:'happy',mouth:'laugh',scarf:0,h:k%2?43:44,y:0,near:[-9,-15],far:[9,-15],tip:k%2?2:-2});
  const SCURRY=k=>({feet:k%4<2?[[-6,3],[5,0]]:[[5,0],[-6,3]],y:k%2?2:0,lean:-4,tip:6-(k%2)*3,near:[-13-(k%4<2?4:0),-14],far:[13+(k%4<2?0:4),-18]});
  // the slide: on its front, the point of the cape first, like a straw rocket
  const SLIDE={rot:-84,near:[-9,-46],far:[8,-46],eyes:'happy',mouth:'laugh',scarf:0,oy:2,ox:4,h:46,w:14};
  const slideAt=k=>k<11?-6:Math.max(-82,-6-(k-10)*8.6);
  const M=MONSTERS.yukinko={draw,w:W,h:H,x:CX,g:GR,land:19,gone:68,moves:{
    // the game where you may only move while nobody looks. A heap of straw comes nearer, and stops, and comes nearer
    arrive:track([sneak(76,44,9),[{...HEAP,dx:44,tip:-4},2,1],[{...HEAP,dx:44},7,3],sneak(44,16,7),[{...HEAP,dx:16,tip:-5},2,1],[{...HEAP,dx:16},5,3],[{...HEAP,dx:16,open:.4,h:28,eyes:'left'},5,2],[{...HEAP,dx:16},2,2],sneak(16,0,4),[{...HEAP,h:22,w:20},2,1],[{...ARMS,y:9,h:47,w:16,flare:1,eyes:'happy',mouth:'laugh',scarf:0,tip:-4},4,2],[{...ARMS,h:38,w:19,eyes:'happy',mouth:'laugh',scarf:0,tip:5},2,1],[GIGGLE,5],[{},4,3]]),
    // rocks from boot to boot; a big snowflake comes down, on its nose, and it sneezes, and is so ashamed that it is a heap of straw for a while
    idle:track([[k=>({feet:[[0,k%8<4?0:2],[0,k%8<4?2:0]],tip:k%8<4?2:-2,near:[-17,-12-(k%8<4?1:0)],far:[16,-12-(k%8<4?0:1)],lean:k%8<4?1:-1}),12],[{eyes:'up',look:[0,-1],tip:3},11,3],[{eyes:'cross',look:[0,0],near:[-19,-14],far:[18,-14]},5,2],[{eyes:'squeeze',mouth:'o',scarf:0,look:[1,-1],lean:3,tip:4,h:45,near:[-15,-18],far:[15,-18]},4,4],[{eyes:'squeeze',mouth:'o',scarf:0,look:[1,0],lean:2,tip:2,h:44,near:[-16,-15],far:[15,-15]},1],[{eyes:'squeeze',mouth:'laugh',scarf:0,look:[-1,1],lean:0,tip:-4,h:42,near:[-18,-9],far:[17,-10]},3,3],[k=>DOWN(k),8],[{...HEAP,open:.4,h:27,eyes:'shut'},1],[{...HEAP},4],[{...HEAP,open:.4,eyes:'left'},4],[{...HEAP,open:.4,eyes:'right'},4],[{...HEAP,open:.4,eyes:'left'},3],[k=>DOWN(7-k,'left'),8],[{eyes:'left',h:42,near:[-12,-13],far:[12,-13]},1],[GIGGLE,7],[{},4,3]]),
    // spits in its hands, runs on the spot, and goes: head first, on its belly, with all the snow of the mountain in front of it
    attack:track([[{eyes:'sly',h:40,w:18,near:[-6,-14],far:[5,-13]},4,2],[k=>({...SCURRY(k),eyes:'sly',lean:-6,dx:3+(k%2)}),4],[{rot:-40,y:10,...ARMS,near:[-13,-42],far:[8,-44],eyes:'happy',mouth:'laugh',scarf:0,dx:-2},2,1],[k=>({...SLIDE,dx:slideAt(k+10),oy:2-(k%2),feet:k%2?[[2,3],[-2,0]]:[[2,0],[-2,3]]}),9],[{...HEAP,snow:1,dx:-76,h:22,w:20,wall:17},3],[{...ARMS,dx:-74,y:8,h:46,flare:1,wall:9,eyes:'happy',mouth:'laugh',scarf:0},4,1],[(k,u)=>({...SCURRY(k),flip:1,dx:-74+74*u,eyes:'happy'}),12],[{eyes:'left',lean:3,tip:-6,h:42},2,1],[GIGGLE,3],[{},3,2]]),
    hurt:[[{...B0,dx:8,y:6,rot:26,eyes:'hurt',mouth:'o',scarf:0,near:[-20,-30],far:[20,-26],feet:[[-5,2],[5,3]],tip:-7,flare:2},2],[{...B0,dx:11,open:0,h:33,w:19,rot:8,near:[-23,-19],far:[21,-24],feet:[[-6,0],[7,2]],tip:-6,flare:1},4],[{...B0,dx:7,open:.45,h:36,near:[-10,-19],far:[11,-19],eyes:'shut',tip:4},3],[{...B0,dx:2,h:42,eyes:'squeeze',tip:-2},2]],
    // it has lost, and that is no reason to stop playing. It builds itself a snow house, lights the lamp, waves; and then the house gets up and goes home
    escape:track([[{dx:8,y:6,rot:26,eyes:'hurt',mouth:'o',scarf:0,near:[-20,-30],far:[20,-26],feet:[[-5,2],[5,3]],tip:-7,flare:2},3],[{dx:10,open:0,h:33,w:19,rot:8,near:[-23,-19],far:[21,-24],feet:[[-6,0],[7,2]],tip:-6},4],[{dx:8,h:40,eyes:'left',tip:3},3,2],[{dx:6,...ARMS,near:[-10,-15],far:[20,-37],y:3,eyes:'up',mouth:'smile',scarf:0},4,1],
      [(k,u)=>({dx:6,wall:3+u*19,y:k%4<2?5:0,h:k%4<2?46:38,near:k%4<2?[-21,-35]:[-22,-8],far:k%4<2?[20,-35]:[21,-8],eyes:'happy',mouth:'laugh',scarf:0,tip:k%4<2?-4:4}),16],[{dx:6,wall:25,h:24,hide:1,eyes:'happy'},2],[{dx:6,hut:1,lamp:0,eyes:'open'},4],[{dx:6,hut:1,lamp:1,eyes:'happy'},4],[k=>({dx:6,hut:1,eyes:'happy',mouth:'laugh',wave:1+(k>>1)%2}),9],[{dx:6,hut:1,walk:1,y:-2,eyes:'open',mouth:'o'},2],[{dx:6,hut:1,walk:1,y:1,eyes:'right'},3],[(k,u)=>({dx:6+108*u**1.5,hut:1,walk:1,y:k%4<2?2:0,lean:k%4<2?1:-1,feet:k%4<2?[[-5,0],[5,5]]:[[5,5],[-5,0]],eyes:k%8<5?'happy':'right',mouth:'laugh'}),18]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,S3=C.snow;
      const FLAKE=['..o.o..','o.ooo.o','.oo.oo.','ooooooo','.oo.oo.','o.ooo.o','..o.o..'],flake=(X,Y)=>FLAKE.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='o')p(Z(X)+i-3,Z(Y)+j-3,(i+j)%3?'#ffffff':'#a8dcff')}));
      // loose straw
      const straw=(t,X,Y,n,s)=>{if(t<0||t>12)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=1+fxRand(i,s+1)*2,x0=X+Math.cos(a)*v*t,y0=Y+Math.sin(a)*v*t*.7+t*t*.13;if(y0<G)for(let j=0;j<3;j++)p(x0+j*Math.cos(a+t*.4),y0+j*Math.sin(a+t*.4),C.straw[1+(i+j)%3])}},TAU=Math.PI*2;
      // a heap of loose snow with a lumpy top
      const heap=(X,w,h,n=1)=>{for(let i=-w;i<=w;i++){const e=h*(1-(i/w)**2)**.6*(1+Math.sin(i*.8+w)*.09);for(let j=-1;j<e;j++){if(n<1&&fxRand(Z(X)+i,j)>n)continue;const u=(i/w*.7+1-j/h);p(X+i,G+1-j,e-j<1.4?'#ffffff':u<.35?S3[3]:u<1.05?S3[2]:u<1.4?S3[1]:S3[0])}}};
      if(mv==='arrive'){const q=M.moves.arrive[Math.min(k,57)][0];if(!q.sit&&q.hide)for(let i=0;i<3;i++)puff(p,(k+i)%4,x+q.dx+13+i*6,G,2.6,FX_C.snow,i+k);for(const[t,X]of[[10,44],[27,16]])if(k>=t&&k<t+4)for(let i=0;i<3;i++)p(x+X-22-(k-t)*2,G-8-i*8,'#ffffff');
        bits(p,k-45,x,G-26,26,FX_C.snow,{sp:3,up:2,seed:3});straw(k-45,x,G-22,14,5);puff(p,k-45,x-14,G,7);puff(p,k-45,x+14,G,7,FX_C.snow,2);ring(p,k-49,x,G,10,28,FX_C.snow,.25,6);puff(p,k-49,x,G,6,FX_C.snow,7)}
      if(mv==='idle'){const t=k%80;if(t>=6&&t<33){const u=Math.min(1,(t-6)/18);if(u<1)flake(x-4+Math.sin(u*9)*13*(1-u),G-88+u*62);else for(const[a,b]of[[0,0],[-1,0],[1,0],[0,-1],[0,1],[-2,-2],[2,-2],[-2,2],[2,2],[-2,0],[2,0],[0,-2],[0,2]])p(x-3+(t>28?1:0)+a,G-24-(t>28?1:0)+b,a*b?'#a8dcff':'#ffffff')}bits(p,t-33,x-10,G-22,12,FX_C.snow,{sp:2.6,up:.4,seed:4,dir:-1});puff(p,t-33,x-16,G-20,5);if(t>=33&&t<40){const v=t-33;flake(x-16-v*9,G-28-v*v*.4)}puff(p,t-35,x,G,6,FX_C.snow,3);straw(t-35,x,G-14,7,8);
        if(t>=69&&t<76&&t%4<2)for(const[a,b]of[[-24,-40],[-26,-34],[24,-42]]){p(x+a,G+b,'#ffe48a');p(x+a+(a<0?-1:1),G+b-1,'#ffe48a')}}
      if(mv==='attack'){if(k>=4&&k<8)for(let i=0;i<4;i++)puff(p,(k+i)%4,x+12+i*7,G,4,FX_C.snow,k+i);puff(p,k-10,x-6,G,9);
        if(k>=10&&k<19){const X=x+slideAt(k)-26,g=(k-9)/10;heap(X-6,7+g*10,5+g*13);for(let i=0;i<5;i++)puff(p,i+1,x+slideAt(k)+14+i*10,G,6-i*.7,FX_C.snow,k+i);for(let i=0;i<12;i++){const a=fxRand(i,k)*1.6+.7,v=6+fxRand(i,k+9)*14;p(X-4-Math.cos(a)*v,G-6-g*8-Math.sin(a)*v,i%3?'#ffffff':'#bcd0ff')}}
        if(k>=11)for(let X=x-12;X>x-12-Math.min(74,(k-10)*8.6);X--)if(k<28||fxRand(X,2)>(k-28)/14){p(X,G+1,X%3?'#a9b2e2':'#ffffff');if(X%5<2)p(X,G+2,'#c3caee')}
        // the student under an armful of snow; it falls off in lumps
        if(k>=19&&k<36){const t=k-19;if(t<8)heap(hx+40,24+t*.6,Math.max(4,30-t*t*.42));else heap(hx+40,29+(t-8)*.4,Math.max(2,6-(t-8)*.5),1-(t-8)/9)}
        star(p,k-19,hx+46,G-24,14,FX_C.ice);bits(p,k-19,hx+42,G-24,34,FX_C.snow,{sp:4,up:2.6,seed:5});for(let i=0;i<4;i++)puff(p,k-19-(i>>1),hx+22+i*13,G-4-(i%2)*18,9,FX_C.snow,i);ring(p,k-19,hx+42,G,12,40,FX_C.snow,.25,7);straw(k-22,x-74,G-16,10,6);puff(p,k-22,x-74,G,8,FX_C.snow,8);
        if(k>=27&&k<38)for(let i=0;i<3;i++){const s=k-i*2;if(s>=26)puff(p,i*2,x-74+74*(s-25)/12-10,G,3,FX_C.snow,s)}}
      if(mv==='hurt'||mv==='stun'){straw(k,x-6,G-24,16,2);bits(p,k,x-8,G-26,18,FX_C.snow,{sp:3.2,seed:2});puff(p,k-2,x+8,G,6);if(k>=2&&k<9)for(let i=0;i<3;i++){const a=k*.7+i*TAU/3;star(p,k%2,x+10+Math.cos(a)*13,G-46+Math.sin(a)*4,3,FX_C.gold)}}
      if(mv==='escape'){straw(k,x-6,G-24,16,2);bits(p,k,x-8,G-26,18,FX_C.snow,{sp:3.2,seed:2});
        for(let i=0;i<4;i++){const s=14+i*4;bits(p,k-s,x+(i%2?28:-16),G-6,12,FX_C.snow,{sp:2.8,up:3,seed:s,dir:i%2?-1:1});puff(p,k-s,x+(i%2?32:-20),G,6,FX_C.snow,s)}
        for(let i=0;i<5;i++)puff(p,k-31,x-18+i*12,G-(i%2)*16,10,FX_C.snow,i+3);if(k===36||k===37)star(p,k-36,x+3,G-8,9,FX_C.gold);
        if(k>=36){const q=(M.moves.escape[Math.min(k,71)]||[B0])[0],X=x+q.dx,Y=G-(q.y||0)-(q.walk?6:0);for(let i=0;i<9;i++)if((i+k)%3===0)p(X-12-i*1.4,G+2+i%3,'#ffd88a');for(let i=0;i<3;i++){const u=((k*.07+i/3)%1);if(u<.8)puff(p,Z(u*7),X+12+Math.sin(u*6)*2-u*6,Y-36-u*12,2.2,FX_C.snow,i)}}
        puff(p,k-49,x-12,G,6);puff(p,k-49,x+22,G,6,FX_C.snow,2);if(k>=54&&k<72){const q=M.moves.escape[k][0];if(k%4===0||k%4===1)puff(p,k%4,x+q.dx+(k%8<4?-8:12),G,3.4,FX_C.snow,k)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
