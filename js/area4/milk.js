'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Muscle milk: the carton of milk that nobody drank at lunch. It drank itself, every day, and look at it now.
// All of the calcium went to the arms; the legs are still waiting. When it is empty it folds itself up neatly, as every pupil must.
{
  const C={w:['#8593c4','#c4d2ee','#ecf3ff','#ffffff'],b:['#17307e','#2a5ecb','#4d90ee','#a6d4ff'],s:['#0f1f58','#1d439c','#2f68cc','#5b98ec'],arm:['#7672ac','#bcc0e2','#ecebfa','#ffffff'],boot:['#6e1230','#c92a44','#f4586a','#ffb0b4'],leg:['#7d86b4','#bccae8','#e6eefc','#ffffff'],ink:'#1b1640',red:['#8c1436','#e8364e','#ff7a80','#ffd0cc'],green:'#2aa866'};
  const W=124,H=100,X=62,G=90,R0=Math.round,rd=d=>d*Math.PI/180,L1=14,L2=14;
  const EYES={open:['kkkkk.....kkkkk','.kkkkk...kkkkk.','...............','..kw.......kw..','..kk.......kk..','..kk.......kk..'],proud:['.kkkk.....kkkk.','kkkkkk...kkkkkk','...............','...............','.kkkk.....kkkk.','..kk.......kk..'],
    happy:['.kkkk.....kkkk.','kkkkkk...kkkkkk','...............','..kk.......kk..','.k..k.....k..k.','...............'],strain:['..kkk.....kkk..','kkkkkk...kkkkkk','....kkk.kkk....','.k...k...k...k.','..kkk.....kkk..','.k...k...k...k.'],
    wide:['.kkkk.....kkkk.','kkkkkk...kkkkkk','...............','.kkkk.....kkkk.','.kkwk.....kkwk.','.kkkk.....kkkk.'],hurt:['kkkkk.....kkkkk','....kk...kk....','.k.k.......k.k.','..k.........k..','.k.k.......k.k.','...............'],down:['.kkkk.....kkkk.','kkkkkk...kkkkkk','...............','...............','..kk.......kk..','..kw.......kw..'],side:['kkkkk.....kkkkk','.kkkkk...kkkkk.','...............','kw.......kw....','kk.......kk....','kk.......kk....']};
  const MOUTH={grin:['kkkkkkkkkkk','kwwkwwkwwwk','.kwwkwwkwk.','..kkkkkkk..'],kiss:['...kk......','..kppk.....','..kppk.....','...kk......'],suck:['...kkkkk...','..kpkkkpk..','...kkkkk...','...........'],grit:['.kkkkkkkkk.','kwkwkwkwkwk','kwkwkwkwkwk','.kkkkkkkkk.'],o:['....kkk....','...kpppk...','...kpppk...','....kkk....'],
    wavy:['...........','.kk..kk..k.','k..kk..kk..','...........'],smile:['k.........k','.k.......k.','..kkkkkkk..','...........'],big:['kkkkkkkkkkk','kwwwwwwwwwk','.kpppppppk.','..kkkkkkk..']};
  function put(S,T,ox,oy,x,y,a,sep){if(!a)return S.part(T.g.flatMap((q,v)=>q.flatMap((k,u)=>k?[[R0(x)+u-ox,R0(y)+v-oy,k]]:[])),sep);const r=rd(-a),c=Math.cos(r),s=Math.sin(r),o=[],n=Math.ceil(Math.hypot(T.W,T.H)*.6);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const u=R0(ox+i*c-j*s),v=R0(oy+i*s+j*c),k=T.g[v]&&T.g[v][u];if(k)o.push([R0(x)+i,R0(y)+j,k])}S.part(o,sep)}
  const line=(S,a,b,c)=>{const n=Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]),1)),o=[];for(let i=0;i<=n;i++)o.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,typeof c==='function'?c(i/n,i):c]);S.part(o)};
  const FW=26,BH=28,RH=9,D=9; // front width, height of the box, height of the roof, how deep the box looks
  const BASE={dx:0,rise:0,rot:0,cx:0,cy:-8,l:[-19,-14],r:[20,-14],lf:0,rf:1,pump:0,pl:0,pr:0,f1:[-7,0],f2:[7,0],sq:0,cave:0,crush:0,tall:0,spout:0,straw:0,eyes:'open',mouth:'grin',red:0,fold:0,wet:0,look:0,air:0,kick:0,swim:0};
  // the box, standing on (40,64) of its own little sheet
  const boxes={};
  function box(p){const id=[p.sq.toFixed(2),p.cave.toFixed(2),p.crush.toFixed(2),R0(p.tall),p.spout.toFixed(1),p.straw.toFixed(2),p.eyes,p.mouth,p.red,p.fold,p.wet,R0(p.look)].join();if(boxes[id])return boxes[id];
    const S=pxSheet(80,72),ox=40,oy=63;
    if(p.fold>1.5){ // folded in half, and in half again, with the edges together
      const w=19,h=15,o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++){const e=i>w-4,t=j>h-3?3:i<2?3:i>w-6?1:2;o.push([ox-10+i,oy-j,e?(i%2?C.w[0]:C.w[2]):j<2?(j?C.w[2]:C.w[0]):C.b[t]])}S.part(o,1);
      S.map(['.kk....kk.','k..k..k..k','..........','k........k','.kk....kk.','...kkkk...'],{k:'#ffffff'},ox-9,oy-12);S.map(['..g..','.g.g.','g...g','ggggg'],{g:'#a8ffb0'},ox+1,oy-6);return boxes[id]=S}
    if(p.fold>.5){const w=FW+2,h=22,o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++){const m=Math.abs(j-10)<1,t=i<2||j>h-2?3:i>w-4||j<2?1:2;o.push([ox-15+i+(j>10?1:0),oy-j,m?C.w[0]:j>10?C.w[t]:C.b[t]])}S.part(o,1);S.map(EYES[p.eyes],{k:C.ink,w:'#ffffff'},ox-8,oy-19);S.map(['kkkkkkk','.k...k.','..kkk..'],{k:'#ffffff'},ox-5,oy-7);return boxes[id]=S}
    const h=BH+p.tall,seg=j=>{const v=j/h,q=Math.sin(Math.PI*Math.max(0,Math.min(1,v)))**.8,n=(p.sq*.34+p.cave*.2)*q,z=p.crush*Math.abs(((v*2.6+.2)%1)-.5)*7-p.crush*1.7,sh=p.crush*Math.sin(v*5)*2.4,bu=v>.75?p.sq*(v-.75)*9:0;return[-FW/2-D/2+FW*n*.5+z+sh-bu,FW/2-D/2-FW*n*.42+z*.4+sh+bu*.6,FW/2+D/2-FW*n*.5-z*.6+sh+bu]};
    const o=[];
    for(let j=0;j<h;j++){const[a,e,b]=seg(j);for(let x=Math.ceil(a);x<=b;x++){let c;if(x<=e){const u=(x-a)/(e-a),cr=p.crush*Math.sin(j*1.1+x*.55),pin=(p.sq+p.cave)*Math.max(0,1-Math.abs(u-.16)*6)*Math.sin(Math.PI*j/h),t=Math.max(0,Math.min(3,(u<.07?3:u>.88?1:j<2?1:2)+(cr>.62?-1:cr<-.8?1:0)-(pin>.35?1:0))),wave=9.6+Math.sin(u*6.3+.6)*1.7;c=j<wave?C.b[t]:j<wave+1.2?C.b[3]:C.w[t];if(j<1)c=C.b[0]}
      else{const u=(x-e)/(b-e);c=C.s[x-e<1?3:p.cave+p.sq>.3&&Math.abs(u-.5)<.2?0:j<2?0:u>.75?1:2];if(j>8&&j<h-5&&u>.22&&u<.82&&(j-8)%3===0)c=C.s[3]}o.push([ox+x,oy-j,c])}}
    // the roof, and the fin on top that makes such a good haircut
    const[a,e,b]=seg(h-1),puffy=p.sq*2,rh=RH+puffy;
    for(let k=0;k<rh;k++){const v=k/rh,A=a+v*D*.55-Math.sin(v*3.1)*puffy,E=e+v*D*.5,B=b-v*D*.5+Math.sin(v*3.1)*puffy;for(let x=Math.ceil(A);x<=B;x++){const f=x<=E,t=f?(x-A<1.4?3:v<.12?3:x>E-3?1:2):(x-E<1?2:(x-E)/(B-E+.1)>v*.9+.1?0:1);o.push([ox+x,oy-h-k,f?C.b[t]:C.s[t]])}}
    S.part(o,0);
    const F=[a+D*.55,e+D*.5+1],fy=oy-h-rh,fo=[];for(let k=0;k<5;k++)for(let x=Math.ceil(F[0]);x<=F[1];x++)fo.push([ox+x+(p.crush>.3?R0(k*.8):0),fy-k,k===2?C.w[1]:k<1?C.w[0]:x>F[1]-2?C.w[1]:k===4||x<F[0]+2?C.w[3]:C.w[2]]);S.part(fo,0);
    S.part([[7,3],[8,2],[8,3],[8,4],[9,3]].map(([i,k])=>[ox+a+i+4,oy-h-k-1,'#ffffff'])); // a white star on the blue roof
    if(p.spout>0){const n=p.spout*8,x=ox+a+1,y=oy-h-rh*.55,q=[];for(let i=0;i<=n;i++){const w=i<n*.5?i*.9+1.6:(n-i)*1.1+1.4;for(let j=-w;j<=w;j++)q.push([x-i,y+j*.9-i*.35,Math.abs(j)>w-1.2?(j<0?C.w[3]:C.w[1]):i>n*.4?'#ffffff':C.b[0]])}S.part(q,1)}
    // the label, in letters that anybody can read
    const cx=(k=>(k[0]+k[1])/2)(seg(5));S.map(['k...k.k.k...k..k','kk.kk.k.k...k.k.','k.k.k.k.k...kk..','k...k.k.k...k.k.','k...k.k.kkk.k..k'],{k:'#ffffff'},R0(ox+cx-7.5),oy-7);
    const fc=(k=>(k[0]+k[1])/2)(seg(h*.65)),fx=R0(ox+fc-.8+p.look),fy2=R0(oy-h*.62);
    if(p.red)S.part([[-9,3],[-8,3],[-7,3],[-9,4],[-8,4],[8,3],[7,3],[9,3],[8,4],[9,4],...(p.red>1?[[-6,3],[-9,2],[-8,2],[6,3],[8,2],[9,2],[-10,3],[10,3],[-8,-6],[-6,-6],[6,-6],[8,-6]]:[])].map(([i,j])=>[fx+i,fy2+j,p.red>1?'#ff8a8a':'#ffb4bc']));
    S.map(EYES[p.eyes]||EYES.open,{k:C.ink,w:'#ffffff'},fx-7,fy2-7);S.map(MOUTH[p.mouth]||MOUTH.grin,{k:C.ink,w:'#ffffff',p:'#f0607a'},fx-5,fy2+1);
    if(p.mouth==='grin')S.part([[fx,fy2,'#8593c4']]);
    if(p.wet)S.part([[-9,-7],[-9,-6],[-9,-5],[10,-9],[10,-8]].map(([i,j])=>[fx+i,fy2+j,'#8fd0ff']));
    // a bendy straw
    if(p.straw>=0){const q=p.straw,m=(a,b)=>a+(b-a)*q,x=ox+a+9,y=oy-h-rh+1,P=[[x,y],[m(x-2,x-3),y-9-q*2],[m(x-6,x-12),y-11-q],[m(x-9,x-20),m(y-11,y+3)],[m(x-9,x-17),m(y-11,y+17)],[m(x-9,fx-3),m(y-11,fy2+3)]];let n=0;const st=[];for(let i=1;i<P.length;i++){const[A,B]=[P[i-1],P[i]],l=Math.max(Math.abs(B[0]-A[0]),Math.abs(B[1]-A[1])),u=Math.ceil(l*1.3);for(let k=0;k<u;k++){n++;const c=n%7<3?C.red[1]:'#ffffff',c2=n%7<3?C.red[0]:C.w[1],X1=A[0]+(B[0]-A[0])*k/u,Y1=A[1]+(B[1]-A[1])*k/u;st.push([X1,Y1,c],[X1+1,Y1,c2],[X1,Y1+1,c2])}}S.part(st,1)}
    return boxes[id]=S}
  function arm(S,s,h,out,pump,mir){const dx=h[0]-s[0],dy=h[1]-s[1],d=Math.max(6,Math.min(L1+L2-.4,Math.hypot(dx,dy))),ux=dx/(Math.hypot(dx,dy)||1),uy=dy/(Math.hypot(dx,dy)||1),k=Math.sqrt(Math.max(0,L1*L1-d*d/4))*(-uy*out>=0?1:-1),e=[s[0]+ux*d/2-uy*k,s[1]+uy*d/2+ux*k],hd=[s[0]+ux*d,s[1]+uy*d];
    const ax=(e[0]-s[0])/L1,ay=(e[1]-s[1])/L1,sgn=(hd[0]-e[0])*-ay+(hd[1]-e[1])*ax>0?1:-1,bx=-ay*sgn,by=ax*sgn,bent=1-d/(L1+L2),m=1+bent*3.4+pump*3; // the biceps lies on the inside of the elbow and swells when the arm is bent
    const M=[s[0]+(e[0]-s[0])*.56+bx*m,s[1]+(e[1]-s[1])*.56+by*m];
    S.limb(s,e,9,8.6,C.arm,1).blob([[s[0],s[1],6,5.8,C.arm]],0).blob([[M[0],M[1],5+pump*2.4+bent*1.4,4.8+pump*2.4+bent*1.4,C.arm]],1);
    S.limb(e,hd,9,6.4,C.arm,1).blob([[e[0]+(hd[0]-e[0])*.34,e[1]+(hd[1]-e[1])*.34,5.4,5.2,C.arm]],0);
    const fx=(hd[0]-e[0])/L2,fy=(hd[1]-e[1])/L2,c=[hd[0]+fx*2,hd[1]+fy*2];line(S,[hd[0]-fy*3.4-fx,hd[1]+fx*3.4-fy],[hd[0]+fy*3.4-fx,hd[1]-fx*3.4-fy],C.boot[1]);line(S,[hd[0]-fy*3.4-fx*2,hd[1]+fx*3.4-fy*2],[hd[0]+fy*3.4-fx*2,hd[1]-fx*3.4-fy*2],C.boot[2]);
    S.blob([[c[0],c[1],5.2,5,C.arm]],1);S.part([[-1.6,1.6],[-1.6,2.6],[.8,1.8],[.8,2.8]].map(([i,j])=>[c[0]+fx*j-fy*i*mir,c[1]+fy*j+fx*i*mir,C.arm[0]]))}
  function draw(q){const p={...BASE,...q},S=pxSheet(W,H),px=X+p.cx,py=G+p.cy,c=Math.cos(rd(p.rot)),s=Math.sin(rd(p.rot)),at=(x,y)=>[px+x*c-y*s,py+x*s+y*c],small=p.fold>1.5,mid=p.fold>.5&&!small;
    const hw=small?9:mid?14:FW/2+D/2-1-p.sq*4-p.cave*2.4,sy=small?-10:mid?-15:-(BH+p.tall)*.72;
    const sl=at(-hw,sy),sr=at(hw,sy);
    for(const[f,hx]of[[p.f2,6],[p.f1,-6]]){const a=at(small?hx*.7:hx,0),b=p.air?at(hx*1.1,8+(hx>0?p.kick:-p.kick)):[X+f[0],G+f[1]-3];S.limb(a,b,5,4.4,C.leg,1);const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,up=uy<-.3;S.blob([[b[0]-ux*.5,b[1]-uy*.5,2.8,2.6,C.boot]],1).blob([[b[0]-1.6,b[1]+(up?-1.2:1.1),4,2.1,C.boot]],0);S.part([[b[0]-2,b[1]-(up?-1:1),'#ffffff'],[b[0],b[1]-(up?-1:1),'#ffffff']])}
    const doL=()=>arm(S,sl,[X+p.l[0],G+p.l[1]],sl[0]<sr[0]?-1:1,p.pump+p.pl,1),doR=()=>arm(S,sr,[X+p.r[0],G+p.r[1]],sl[0]<sr[0]?1:-1,p.pump+p.pr,-1);
    if(!p.lf)doL();if(!p.rf)doR();
    put(S,box(p),40,63,px,py,p.rot,1);
    if(p.lf)doL();if(p.rf)doR();
    if(p.swim)for(let y=G;y<H;y++)S.g[y].fill(null); // up to its chest in snow
    return S.done()}
  const FLEX={l:[-26,-46],r:[27,-46],eyes:'proud',pump:.5},GRAB={l:[-15,-14],r:[16,-14],lf:1,rf:1,eyes:'strain',mouth:'grit'};
  const HURT={dx:7,rot:17,cy:-9,crush:1,eyes:'hurt',mouth:'wavy',l:[-34,-36],r:[34,-44],f1:[-10,-3],f2:[6,0]},hit=n=>tween(BASE,[[HURT,2,1],[k=>({dx:n>9?5:9,rot:-7+wob(k,2),crush:.7,eyes:n>9&&k>5?'wide':'hurt',mouth:'wavy',l:[-24,-8+wob(k,2)],r:[26,-9-wob(k,2)],wet:1}),n,2],[{dx:3,rot:3,tall:3,eyes:'wide',mouth:'o',l:[-30,-26],r:[31,-26]},3,2],[{dx:1,eyes:'side',mouth:'grit'},3,2]]);
  // walking on its hands: a hand stays where it is put down while the body goes by
  const palm=(t,ph)=>{const c=(t+ph)/10,f=c-Math.floor(c);return f<.5?[-9+36*f,-6]:[9-36*(f-.5),-6-Math.sin((f-.5)*6.28)*6]};
  const LEN=83;
  const M=MONSTERS.milk={draw,w:W,h:H,x:X,g:G,land:22,gone:64,moves:{
    // it walks in on its hands, because legs are for other people; a somersault, a pose, and a straw that stands up a little late
    arrive:tween(BASE,[[(k,u)=>{const a=palm(k,0),b=palm(k,5);return{dx:Math.max(0,96-3.6*k),rot:180+Math.sin(k*.63)*5,cy:-49+Math.abs(Math.sin(k*.63))*1.5,l:[17+a[0],a[1]],r:[-17+b[0],b[1]],lf:0,rf:1,air:1,kick:Math.sin(k*.9)*3,straw:-1,eyes:'happy',pump:.3}},27],
      [{rot:180,cy:-43,l:[17,-6],r:[-17,-6],air:1,straw:-1,eyes:'strain',mouth:'grit',pump:.6},4,2],[(k,u)=>({rot:180-180*u,cy:-50-Math.sin(u*2.6)*16+u*36,l:[17-44*u,-20-u*20],r:[-17+46*u,-20-u*20],air:1,straw:-1,eyes:'wide',mouth:'big'}),6],
      [{cy:-6,tall:-6,straw:-1,l:[-27,-10],r:[28,-10],eyes:'strain',mouth:'grit'},2,1],[{...FLEX,tall:3,straw:-1,pump:.9,mouth:'big'},5,2,'back'],[k=>({...FLEX,pump:k%4<2?1:.6,mouth:'big',tall:1}),8,2],[{},4,3]]),
    // two big arms; a kiss for the better one; a little drink from itself, and the arms get too heavy to stand up with
    idle:tween(BASE,[[k=>({tall:k>1&&k<6?1:0,cy:-8}),8],[{l:[-22,-14],r:[23,-14],tall:-3,eyes:'proud'},3,2],[{l:[-29,-30],r:[30,-30],tall:0,eyes:'proud',pump:.4,mouth:'big'},2,2],[k=>({...FLEX,pump:k%6<3?.9:.5,tall:1,mouth:'big'}),12,4],
      [k=>({l:[-20,-47],r:[18,-14],lf:1,pl:.8,rot:-9,look:-5,eyes:'happy',mouth:k>3&&k<8?'kiss':'smile',red:k>5?1:0}),12,5],[{straw:.6,eyes:'side',mouth:'o'},4,3],
      [(k,u)=>({straw:1,cave:Math.min(1,u*1.2),mouth:'suck',eyes:'happy',pump:u*1.1,tall:-u*2+wob(k>>1,.6),l:[-18-u*2,-14],r:[19+u*2,-14]}),14,2],[{straw:.7,cave:.5,l:[-23,-16],r:[24,-16],pump:1.1,eyes:'wide',mouth:'o'},1,1],[{straw:.25,cave:.15,tall:1,l:[-26,-20],r:[27,-20],pump:1.2,eyes:'wide',mouth:'o'},1,1],[{tall:2,l:[-27,-22],r:[28,-19],pump:1.2,eyes:'wide',mouth:'o'},3,1],
      [{rot:3,l:[-28,-28],r:[31,-15],pr:.3,pump:1.1,eyes:'wide',mouth:'o'},1,1],[{rot:7,cy:-8.5,f1:[-8,-2],l:[-27,-37],r:[33,-11],pr:.6,pump:1,eyes:'wide',mouth:'wavy',wet:1},1,1],[k=>({rot:12,cy:-9,f1:[-10,-5+wob(k>>1,1)],l:[-23,-50+wob(k,1)],r:[34,-8],pr:.9,pump:.8,eyes:'wide',mouth:'wavy',wet:1}),8,2],[{rot:7,cy:-8.5,f1:[-8,-2],l:[-26,-36],r:[32,-9],pump:.7,pr:.6,eyes:'side',mouth:'grit',wet:1},1,1],[{rot:2,l:[-27,-22],r:[29,-9],pump:.5,pr:.3,eyes:'side',mouth:'grit',wet:1},1,1],[{rot:-2,l:[-24,-11],r:[25,-10],pump:.3,eyes:'side',mouth:'grit',wet:1},6,2],[{},5,4]]),
    // it takes itself in both hands, and squeezes
    attack:tween(BASE,[[{l:[-33,-30],r:[34,-30],tall:3,eyes:'side',mouth:'smile',rot:-4},4,3],[{...GRAB,sq:.25,tall:-1},2,1],[(k,u)=>({...GRAB,l:[-15+u*3,-14],r:[16-u*3,-14],sq:.3+u*.6,tall:u*4,red:u>.4?2:1,rot:u*9+wob(k,1.4),pump:u*.7,cy:-8+wob(k,.5)}),8,2],
      [k=>({...GRAB,l:[-13,-13],r:[12,-14],sq:.8+(k%4<2?.2:0),spout:1,tall:4-(k%4<2?2:0),red:2,rot:-9+wob(k,1),pump:.8,straw:-1,eyes:k<8?'strain':'happy',mouth:'grit'}),12,1],[{...GRAB,sq:.5,cave:.4,spout:.5,tall:-3,eyes:'side',mouth:'o',red:1,wet:1,straw:-1},4,2],[{...FLEX,pump:.8,wet:1,mouth:'big'},6,3,'back'],[{},6,4]]),
    hurt:hit(4),stun:hit(18),
    // empty! So it does what everybody at school has to do: flat, in half, in half again. Neat. Then it swims home, all arms
    escape:tween(BASE,[[HURT,3,1],[k=>({dx:8,rot:-7+wob(k,2),crush:.8,eyes:'hurt',mouth:'wavy',l:[-24,-8+wob(k,2)],r:[26,-9-wob(k,2)],wet:1}),4,2],[{dx:8,crush:.35,cave:.9,rot:-5,eyes:'down',mouth:'o',l:[-14,-26],r:[24,-16],lf:1,straw:-1},7,3],[{dx:8,cave:.6,tall:2,eyes:'side',mouth:'smile',l:[-32,-42],r:[33,-42],straw:-1},4,2],
      [{dx:8,fold:1,cy:-7,eyes:'strain',l:[-12,-24],r:[13,-24],lf:1},2,1],[{dx:8,fold:1,cy:-7,eyes:'happy',l:[-20,-14],r:[21,-14]},4,2],[{dx:8,fold:1,cy:-7,eyes:'down',l:[-24,-40],r:[25,-40]},3,2],[{dx:8,fold:2,cy:-6,l:[-8,-16],r:[9,-16],lf:1},2,1],[{dx:8,fold:2,cy:-7,l:[-21,-30],r:[22,-30],pump:.8},9,3,'back'],
      [{dx:10,fold:2,cy:-5,l:[-16,-4],r:[17,-4],rot:8},3,2],[{dx:15,rise:13,fold:2,rot:62,cy:-10,air:1,l:[18,-20],r:[22,-14]},4,4],
      [(k,u)=>{const t=k/8,f=t-Math.floor(t),e=Math.floor(t)+(f<.5?f*.5:.25+(f-.5)*1.5),a=(-20-f*360)*Math.PI/180,x=Math.cos(a)*23,y=Math.sin(a)*20;return{dx:20+e*20,fold:2,rot:84-Math.sin(f*6.28)*16,cy:-4-Math.max(0,Math.sin(f*6.28+3.4))*7,air:1,swim:1,kick:wob(k>>1,2),l:[2+x,-8+y],r:[6+x,-9+y],pump:.3}},34],[{dx:150,fold:2},2]])},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,glint,FX_C,fxRand}=T,S=FX_C.snow,MW=['#5a6cae','#c4d2ee','#f4f8ff','#ffffff'],GOLD=FX_C.gold;
      const drop=(X,Y,r)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=i*i+j*j;if(d<=(r+1)*(r+1)-.5)p(X+i,Y+j,d>r*r+.3?MW[0]:i<=0&&j<=0?MW[3]:j>0&&r>1?MW[1]:MW[2])}};
      const spill=(at,X,Y,n,seed,sp=2)=>{const t=k-at;if(t<0||t>16)return;for(let i=0;i<n;i++){const a=-(.35+fxRand(i,seed)*2.4),v=sp*(1+fxRand(i,seed+1)),y=Y+Math.sin(a)*v*t*1.3+.34*t*t;if(y<G+2)drop(X+Math.cos(a)*v*t,y,fxRand(i,seed+2)>.6?1:0)}};
      const pool=(at,X,w,life)=>{const t=k-at;if(t<0||t>life)return;const r=Math.min(w,3+t*2)*(t>life-8?(life-t)/8:1);for(let i=-r;i<=r;i++){const h=Math.sqrt(Math.max(0,1-(i/r)**2))*2.4;for(let j=-h;j<=h;j++)p(X+i,G+1+j,j>h-1?'#9db0dc':'#ffffff')}};
      if(mv==='arrive'){for(let i=0;i<5;i++){puff(p,k-i*5,x+Math.max(0,96-18*i)+(i%2?20:-20),G,4,S,i)}for(let i=0;i<6;i++){const t=k-3-i*4;if(t>=0&&t<5)drop(x+96-3.6*(3+i*4)+3,G-8+t*t*.5,0)}
        const at=37;puff(p,k-at,x-14,G,9);puff(p,k-at,x+15,G,8,S,3);bits(p,k-at,x,G,16,S,{sp:3,up:1.8,seed:5});glint(p,k-41,x-30,G-54,7,GOLD);glint(p,k-44,x+32,G-54,7,GOLD);star(p,k-50,x-9,G-56,5,FX_C.red)}
      if(mv==='idle'){const t=k%LEN;glint(p,t-13,x-30,G-54,6,GOLD);glint(p,t-17,x+32,G-54,6,GOLD);
        const u=t-29;if(u>=0&&u<7)for(let i=0;i<5;i++){const a=2.2+i*.5,r=6+u*1.6;for(let d=0;d<3;d++)p(x-21+Math.cos(a)*(r+d),G-37+Math.sin(a)*(r+d),u>4&&d%2?'#ffd0dc':'#ff7a90')}
        star(p,t-54,x-9,G-56,5,FX_C.red);const w=t-58;if(w>=0&&w<8&&w%4<3)for(const s of[-1,1])for(let i=-4;i<=4;i++){const a=(s<0?Math.PI*1.25:.35)+i*.12;p(x+(s<0?-16:22)+Math.cos(a)*17,G-26+Math.sin(a)*17,'#ffffff')}} // something creaks
      if(mv==='attack'){star(p,k-4,x-20,G-28,8,MW);star(p,k-4,x+20,G-28,8,MW);for(let i=0;i<4;i++){const t=(k*2+i*4)%12;if(k>7&&k<14)for(let d=0;d<2;d++)p(x-24+i*16,G-56-t*.6-d,'#ff8a8a')}
        const s=k-14,X0=x-24,Y0=G-47,X1=hx+42,Y1=G-27,at=v=>[X0+(X1-X0)*v,Y0+(Y1-Y0)*v-46*v*(1-v)];
        if(s>=0&&s<20){const a=Math.max(0,(s-11)/8),b=Math.min(1,(s+1)/8),n=Math.ceil((X0-X1)*(b-a));for(const pass of[0,1])for(let i=0;i<=n;i++){const v=a+(b-a)*i/Math.max(1,n),[X,Y]=at(v),end=Math.min(1,(b-v)*10+.45)*Math.min(1,(v-a)*14+(a?.2:.8)),w=(2.2+v*1.6+Math.sin(v*26-s*2.1)*1.1)*end;
            if(!pass)for(let j=-w-1;j<=w+1;j++)p(X,Y+j,MW[0]);else for(let j=-w;j<=w;j++)p(X,Y+j,j<-w*.35?'#ffffff':j<w*.45?MW[2]:MW[1])}
          for(let i=0;i<5;i++){const v=b*(.15+i*.2),[X,Y]=at(v),t=(s+i*3)%6;if(v>a)drop(X+t,Y+5+t*t*.5,i%2)}}
        const e=k-22;star(p,e,hx+42,G-29,12,MW);star(p,e-5,hx+40,G-25,9,MW);if(e>=0&&e<6)for(let i=-3;i<=3;i++){const L=6+e*2.4-Math.abs(i);for(let d=e*1.6;d<L;d++)p(hx+42+Math.sin(i*.42)*d*1.1,G-30-Math.cos(i*.42)*d,d>L-2?MW[1]:'#ffffff')}
        spill(22,hx+42,G-30,12,3,1.6);spill(26,hx+38,G-28,10,9,1.3);spill(30,hx+40,G-26,7,14,1);pool(25,hx+40,17,34);pool(17,x-26,8,30);
        if(e>=2&&e<22)for(let i=0;i<5;i++){const t=(e+i*3)%7;p(hx+30+i*4,G-34+i%3*5+t*1.6,'#ffffff');p(hx+30+i*4,G-33+i%3*5+t*1.6,'#c4d2ee')}}
      if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k-1,x-18,G-34,10,GOLD);spill(0,x-2,G-54,14,2,1.8);if(mv!=='escape')pool(8,x-14,7,mv==='hurt'?8:20)}
      if(mv==='escape'){const t=k-10;if(t>=0&&t<9)drop(x-6,G-50+t*t*.62,t<8?1:0);for(const at of[18,27]){star(p,k-at,x+8,G-(at===18?16:12),10,MW);puff(p,k-at,x-6,G,6,S,at);puff(p,k-at,x+24,G,6,S,at+1)}
        glint(p,k-31,x+16,G-17,6,['#1c7a4a','#2aa866','#a8ffb0','#ffffff']);glint(p,k-34,x-12,G-34,6,GOLD);puff(p,k-38,x+10,G,7);
        for(let i=0;i<5;i++){const at=46+i*8,X=x+34+i*20;puff(p,k-at,X,G,8,S,i);puff(p,k-at-2,X-12,G,6,S,i+5);bits(p,k-at,X,G,9,S,{sp:2.6,up:2,seed:i+3})}if(k>44)for(let i=0;i<(k-44)*3&&i<170;i++){const X=x+22+i;if(X<200&&(X>>1)%4){p(X,G+1,'#a9bfe0');p(X,G+3,'#c4d6ee')}}}
    }};
  if(typeof module!=='undefined')module.exports={};
}
