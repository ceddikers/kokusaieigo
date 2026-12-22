'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Aurora moth: a plain brown moth that once flew right through the northern lights, and they stuck to its wings. It is slow and soft and
// says nothing. All it has ever wanted is one small light to hold; and every light that it finds goes out.
{
  const C={fur:['#9088c8','#d0cbf0','#f5f2ff','#ffffff'],face:['#6a5aa8','#b3a2e2','#e0d6fb','#ffffff'],plum:['#24133e','#46286e','#6f49a2','#a583d6'],belly:['#5a4a86','#a493cc','#e2d6f2','#ffffff'],brown:['#3c2830','#6e4c42','#a07a5c','#d6b48a'],cream:['#8a6a58','#cfae8c','#f2dfba','#fff8e4'],ink:'#150c2c'};
  const W=156,H=128,CX=78,GR=116,RAD=Math.PI/180,TAU=Math.PI*2,Z=Math.round;
  // the light in the wings, from the top of a curtain to its bright lower edge
  const SKY=['#231a5e','#46258c','#8a3fc0','#d857bc','#ff94cc','#b06ae8','#5a62dc','#2f95cc','#25b8a0','#3fdc8c','#8ff7a0','#e6ffd4'],BR=['#4a323a','#6e4c42','#8a6450','#a07a5c','#c49c74'];
  const curve=(P,n)=>{const o=[],m=P.length;for(let i=0;i<m;i++){const a=P[(i+m-1)%m],b=P[i],c=P[(i+1)%m],d=P[(i+2)%m];for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}return o};
  const rows=P=>{const o=[],n=P.length;let y0=1e9,y1=-1e9;for(const q of P){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}for(let b=Math.floor(y0);b<=y1;b++){const h=b+.5,c=[];for(let i=0,j=n-1;i<n;j=i++){const p=P[i],q=P[j];if(p[1]>h!==q[1]>h)c.push((q[0]-p[0])*(h-p[1])/(q[1]-p[1])+p[0])}c.sort((a,b)=>a-b);for(let i=0;i+1<c.length;i+=2)for(let a=Math.ceil(c[i]-.5);a+.5<=c[i+1];a++)o.push([a,b])}return o};
  // one side of the wings, lying flat, column by column: cut out once
  const WING=(()=>{const fore=curve([[1,-8],[14,-27],[31,-40],[46,-43],[54,-37],[51,-27],[53,-18],[46,-10],[42,-1],[22,2],[3,3]],6),hind=curve([[2,-3],[20,-4],[37,-3],[45,5],[42,13],[45,20],[36,25],[33,32],[35,42],[31,48],[26,41],[25,30],[15,25],[6,15]],6),cols=[];
    for(const[k,P]of[[1,hind],[0,fore]]){const S=new Set(rows(P.map(([x,y])=>[x*.88,y*.86])).map(([x,y])=>x*1000+y)),D=new Map();for(const q of S){const y=((q%1000)+1500)%1000-500,x=(q-y)/1000;D.set(q,!S.has(q-1)?1:!S.has(q+1)||!S.has(q+1000)?2:!S.has(q-2)?3:!S.has(q+2)||!S.has(q+2000)?4:0)}
      for(const[q,e]of D){const y=((q%1000)+1500)%1000-500,x=(q-y)/1000;if(x<0)continue;const r=Math.hypot(x,y+(k?4:-2)),a=Math.atan2(y+(k?4:-2),x)/(k?.34:.2),v=r>12&&Math.abs(a-Z(a))*(k?.34:.2)*r<.5;const c=cols[x]=cols[x]||new Map();c.set(y,{k,e,v,r,s:fxRand(x*61+y,5)})}}
    return cols.map(c=>c?[...c]:[])})();
  const shade=(x,y,o,base,p)=>{const{k,e,v,r,s}=o;
    if(p.fade>0&&(y+44)/96+s*.22<p.fade*1.25)return e===1?'#d6b48a':e===2?'#3c2830':BR[Math.max(0,Math.min(4,Z(1.8+Math.sin(r*.42)*1.5+(v?-1:0)+(e>2?1:0))))];
    if(e===1)return'#e4fff0';if(e===2)return k?'#6a48c8':'#4a2f9e';
    if(!k){const X=x-32,Y=y+21,d=Math.hypot(X,Y*1.05),n=p.spot; // an eye on each wing: asleep, or awake
      if(d<7.9){if(n>.5){if(d>7)return'#fff6c8';if(d>5.4)return'#ff8a5c';if(d>3.2)return d>4.6?'#ffd95e':'#fff0a0';return X<0&&Y<-.5?'#ffffff':'#1c0f3a'}if(Y>-1&&d>5.6&&d<7.4)return'#1c0f3a';if(Y>2&&d>=7.4&&(Z(X)%3===0))return'#1c0f3a';if(d<=5.6||Y<=-1)return d>7||Y<-3-X*.4?SKY[4]:SKY[3]}}
    const q=y*.026+base+(k?.42:.1)+((x+y)&1)*.018,t=q-Math.floor(q);
    let i=Math.floor(t*12);if(v)i=Math.max(0,i-2+(i<2?2:0));if(p.dim)i=i%3===0&&s>p.dim?i:s>.5?0:1;if(e>2&&i<11&&!p.dim)i=Math.min(11,i+1);return SKY[i]};
  const colours=(ph,p)=>WING.map((c,x)=>{const base=.2*Math.sin(x*.105-ph)+.07*Math.sin(x*.27+ph*2)+.045*Math.sin(x*1.25+2*Math.sin(x*.21+ph));return c.map(([y,o])=>shade(x,y,o,base,p))}); // both sides use the same ones
  // a: how far the wing is lifted (0 is flat and wide), b: the same at its tip, which comes after
  function wing(S,sd,cx,cy,a,b,wide,col){const out=[];let last=null;for(let x=0;x<WING.length;x++){const u=x/47,A=(a+(b-a)*u)*RAD,X=Z(cx+sd*(x*Math.cos(A)*wide+3)),dy=Z(-Math.sin(A)*x*.72);if(X===last)out.length=out.mark;const gap=last!==null&&Math.abs(X-last)>1;last=X;out.mark=out.length;const Q=WING[x],K=col[x];for(let i=0;i<Q.length;i++){const y=cy+Q[i][0]+dy;out.push([X,y,K[i]]);if(gap)out.push([X-sd,y,K[i]])}}S.part(out,1)}
  const EYE={open:['.kkkkk.','kkwwkkk','kkwwkkk','kkkkkkk','kkkkktk','kkkkttk','.ktttk.'],shut:['.......','.......','.......','k.....k','.k...k.','..kkk..'],glow:['.kkkkk.','kccccck','kcwwwck','kcwwwck','kcwwwck','kccccck','.kkkkk.'],left:['.kkkkk.','wwkkkkk','wwkkkkk','kkkkkkk','tkkkkkk','ttkkkkk','.ttkkk.'],down:['.......','.kkkkk.','kkkkkkk','kkkkkkk','kwwkttk','kwwttkk','.kkkkk.'],hurt:['k.....k','.k...k.','..k.k..','...k...','..k.k..','.k...k.','k.....k'],slit:['.......','.......','kkkkkkk','kwwwwwk','.kcccc.','..kkk..'],happy:['.......','..kkk..','.k...k.','k.....k']};
  function draw(p){
    const{no=0,y=0,a=12,b=2,a2=a,b2=b,ph=0,hd=[0,0],eyes='open',mouth='dot',ant=0,hands=[0,0],tail=0,cloak=0,small=0}=p,S=pxSheet(W,H);if(no)return S.g;
    if(small)return little(S,p);
    const cx=CX,cy=GR-46-Z(y),q={fade:0,spot:0,dim:0,...p},f=q.fade>.85,FUR=f?C.cream:C.fur,PL=f?C.brown:C.plum;
    if(cloak<1){const col=colours(ph,q);wing(S,1,cx+1,cy-4,a2,b2,1-cloak*.6,col);wing(S,-1,cx-2,cy-4,a,b,.9-cloak*.6,col)}
    // the body: a striped furry tail, and a big white collar
    const T=[cx+1+tail,cy+31];S.blob([[cx+tail*.2,cy+10,9,10,PL,1],[cx+tail*.5,cy+19,7.6,8.6,PL,.6],[T[0],T[1]-3,5.4,7.6,PL,.3]],1,(x,Y,t)=>{const v=Y-cy-8-Math.abs(x-cx-tail*.5)*.25;return((v%7)+7)%7<3&&v>0?(f?C.cream:C.belly)[t]:null});
    if(cloak>0){const w=13+cloak*7,P=curve([[cx-7,cy-9],[cx-w*.9,cy+2],[cx-w,cy+20],[cx-w*.62,cy+37],[cx-w*.36,cy+33],[cx-1,cy+43],[cx+w*.4,cy+33],[cx+w*.68,cy+38],[cx+w,cy+19],[cx+w*.86,cy+1],[cx+8,cy-9]],5),o=[];for(const[X,Y]of rows(P)){const u=(X-cx)/w,g=Math.abs(X-cx-Math.sin((Y-cy)*.12)*2+1),n=Y-cy;let c=u<-.72?2:u<-.35?1:u>.6?0:1;if(g<1)c=0;const v=n*.05+Math.sin(X*.5-ph)*.13+Math.sin(X*1.4)*.05;const s=v-Math.floor(v);o.push([X,Y,s>.9?SKY[9]:s>.82?SKY[8]:s>.76?SKY[2]:C.plum[c]])}S.part(o,1)}
    // two feathers for feelers, one of them bent
    const hx=cx-4+hd[0],hy=cy-19+hd[1],feel=(x,Y,A,L,bend,sd)=>{let ang=(A+ant)*RAD,X=x,V=Y;const o=[],n=Z(L/1.4);for(let i=0;i<n;i++){const t=i/n,wd=Math.sin(Math.min(1,t*1.15+.12)*Math.PI)*5.6;if(i%2===0&&i>1)for(let k=1;k<wd;k++){const c=k>wd-1.6?FUR[2]:FUR[1];o.push([X+Math.cos(ang-1.15*sd)*k,V+Math.sin(ang-1.15*sd)*k,c]);o.push([X+Math.cos(ang+1.15*sd)*k*.8,V+Math.sin(ang+1.15*sd)*k*.8,FUR[1]])}o.push([X,V,PL[2]],[X,V+1,PL[1]]);ang+=bend*(t>.55?2.2:1)*.05;X+=Math.cos(ang)*1.4;V+=Math.sin(ang)*1.4}S.part(o,1)};
    feel(hx+5,hy-7,-52,25,1.5,1);feel(hx-5,hy-7,-128,27,-1.1,-1);
    const h=(s)=>{const w=[cx+s*8-1,cy+3],e=[w[0]+hands[0]*(s<0?1:.8)-s*3,w[1]+5+hands[1]];S.limb(w,e,4,3,f?C.brown:C.face,1)};
    // collar: tufts, all pointing out
    S.blob([[cx-1,cy-7,13.6,8.6,FUR,1.2],[cx-9,cy-3,6,6.4,FUR],[cx+8,cy-3,6,6.2,FUR,-.4],[cx-1,cy-1,8.6,6.6,FUR,1]],1);for(const[x,Y,A]of[[-14,-7,178],[-14,-1,155],[-9,3,125],[-3,5,100],[4,5,80],[10,2,50],[13,-4,20],[13,-9,-8]])S.shard(cx-1+x*.8,cy+Y*.8,7,6,A,FUR);
    h(-1);h(1);
    const FC=f?C.cream:C.face;for(const[x,Y,A]of[[-9,3,165],[-8,6,140],[9,3,15],[8,6,40],[-2,-9,-105],[2,-9,-70]])S.shard(hx+x,hy+Y,6,5,A,FC);S.blob([[hx,hy,11,9.8,FC,1],[hx-6,hy+4,5.6,5,FC,.8],[hx+6,hy+4,5.4,5,FC,.4]],1);
    const k={k:C.ink,w:'#ffffff',t:'#5a6ae0',c:p.eyec||'#3ad8c0',m:'#7a2a5a'},E=EYE[eyes];S.map(E,k,Z(hx-10),Z(hy-3));S.map(E,k,Z(hx+1),Z(hy-3));
    S.map({dot:['kk'],o:['.k.','kmk','.k.'],smile:['k..k','.kk.'],sad:['.kk.','k..k']}[mouth],k,Z(hx-3),Z(hy+4));if(eyes!=='glow'&&eyes!=='slit')for(const x of[-11,-10,7,8])S.map(['r'],{r:f?'#f0a080':'#f59ad0'},Z(hx+x),Z(hy+5));
    if(p.shrink<1){const R=pxSheet(W,H),n=p.shrink;for(let v=1;v<H-1;v++)for(let u=1;u<W-1;u++){const c=S.g[Z(cy+(v-cy)/n)];if(c&&c[Z(cx+(u-cx)/n)])R.g[v][u]=c[Z(cx+(u-cx)/n)]}return R.done()}
    return S.done();
  }
  // what was under all that light: one small brown moth
  function little(S,p){const{wf=0,eyes='open',mouth='dot'}=p,B=C.brown,F=C.cream,cx=CX,cy=GR-46-Z(p.y||0),up=[-52,-24,8,30][wf]*RAD;
    for(const s of[1,-1]){const A=-Math.PI/2+s*(Math.PI/2-(-up)),c=Math.cos(A),n=Math.sin(A);S.blob([[cx+s*3+c*8,cy+n*8,8,6.4,B,1],[cx+s*3+c*12,cy+n*12-1,6,5.6,B,1],[cx+s*7,cy+6,5.6,5.4,B]],1,(x,y,t)=>Math.hypot(x-cx-s*3-c*11,y-cy-n*11)<2.4?F[2]:Math.hypot(x-cx-s*3-c*11,y-cy-n*11)<3.4?B[0]:null)}
    S.blob([[cx,cy+8,4.2,6.6,B,1]],1,(x,y,t)=>(y-Z(cy))%4<1?F[1]:null);S.blob([[cx,cy+2,7.4,4.4,F,1]],1);S.limb([cx-3,cy-9],[cx-8,cy-16],1.3,2,B,1).limb([cx+3,cy-9],[cx+8,cy-15],1.3,2,B,1);S.blob([[cx-1,cy-5,7.6,6.4,F,1.2]],1);
    const k={k:C.ink,w:'#ffffff',m:'#7a2a5a',r:'#f0a080'},E={open:['kkk','wkk','kkk'],left:['kkk','wkk','wkk'],shut:['...','...','kkk'],happy:['.k.','k.k','...'],up:['wwk','kkk','kkk'],hurt:['k.k','.k.','k.k']}[eyes]||['kkk','wkk','kkk'];S.map(E,k,Z(cx-7),Z(cy-7));S.map(E,k,Z(cx+1),Z(cy-7));S.map(mouth==='smile'?['k.k','.k.']:mouth==='sad'?['.k.','k.k']:mouth==='o'?['k','k']:['kk'],k,Z(cx-3),Z(cy-3));return S.done()}
  const mix=(a,b,u)=>typeof b==='number'?a+(b-a)*u:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,u)):b;
  // slow wings: the tip comes after the root, and the body rises when they push down
  const beat=t=>{const w=t/20*TAU;return{a:-1+16*Math.sin(w),b:20*Math.sin(w-.9),a2:-1+16*Math.sin(w-.12),b2:20*Math.sin(w-1),y:Z(3*Math.sin(w-2.2)),tail:Z(Math.sin(w/2)*2.4),ant:Z(Math.sin(w-1.4)*4)}};
  const B0={dx:0,rise:0,size:1,no:0,...beat(0),ph:0,hd:[0,0],eyes:'open',mouth:'dot',hands:[0,0],cloak:0,small:0,wf:0,fade:0,spot:0,dim:0,shrink:1},SNAP='no small wf spot dim size'.split(' ');
  // every tick the light flows on a little. flap: the wings beat by themselves, and a key only adds to that
  const track=(keys,flap)=>{const out=[],N=keys.reduce((a,q)=>a+q[1],0);let last=B0,T=0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++,T++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);last=o;out.push([{...o,...(flap?beat(T):{}),ph:(flap?T:T-N)/40*TAU},1])}}return out};
  // the small light. In the idle it comes, lets itself be held, and goes out; in the end it waits, and shows the way up
  const LAMP=t=>t<10||t>=57?null:t<30?[-78+(t-10)*2.9+Math.sin(t*.5)*4,-78+(t-10)*1.1+Math.sin(t*.8)*5]:t<42?[-22+Math.sin(t*.6)*3,-56+Math.cos(t*.7)*3]:[-12+(t<45?(45-t)*-1.6:0),-49-beat(t).y-(t<45?(45-t)*1.6:0)];
  const UP=[[-4,-104],[-16,-84],[-22,-64],[-20,-62],[-36,-64],[-34,-78],[-10,-80],[12,-66],[36,-62],[46,-78],[36,-100],[42,-132],[48,-175]];
  const path=(P,u)=>{const t=Math.max(0,Math.min(.9999,u))*(P.length-1),i=Math.floor(t),v=t-i,g=n=>P[Math.max(0,Math.min(P.length-1,n))],[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)],f=j=>.5*(2*b[j]+(c[j]-a[j])*v+(2*a[j]-5*b[j]+4*c[j]-d[j])*v*v+(3*b[j]-a[j]-3*c[j]+d[j])*v*v*v);return[f(0),f(1)]};
  const guide=k=>k<34?null:k<42?path(UP.slice(0,4),(k-34)/8):path(UP.slice(3),(k-42)/30),WF=[0,1,2,3,2,1];
  const tiny=k=>{const q={small:1,size:.45,wf:WF[k%6]};if(k<34)return{...q,y:-2-Math.sin((k-26)/8*Math.PI)*4,eyes:k<30?'shut':'open',mouth:'sad'};if(k<46)return{...q,wf:WF[(k>>1)%6],y:-2,eyes:k<39?'up':'left',mouth:k<39?'o':'smile'};const[a,b]=guide(k-4),u=Math.min(1,(k-45)/6);if(b<-136)return{no:1,size:.1,dx:80,rise:120};return{...q,wf:WF[(k*2)%6],y:-2*(1-u),dx:Z(a*u),rise:Z((-b-46)*u),eyes:k%12<5?'happy':'left',mouth:'smile'}};
  const FALL=k=>({dim:0,fade:k/17,y:-1-k*.12,a:-4-k*1.5+Math.sin(k*.7)*3,b:-10-k*1.7,a2:-6-k*1.5-Math.sin(k*.7)*3,b2:-12-k*1.7,eyes:k<5?'open':k<11?'left':'down',mouth:k<5?'o':'sad',hd:[k<5?0:k<11?-3:2,k<5?-1:2],ant:k*1.5,tail:-1});
  const M=MONSTERS.moth={draw,w:W,h:H,x:CX,g:GR,land:20,gone:70,moves:{
    // a curtain of northern lights comes down out of the sky, folds itself up like cloth, and there is somebody in it. It opens its eyes before it opens its wings
    arrive:track([[{no:1,size:.1},27],[{cloak:1,eyes:'shut',y:-4},5],[{cloak:1,eyes:'slit',y:-4},3],[{cloak:1,eyes:'glow',y:-3},4],[{cloak:.5,a:-30,b:-50,a2:-30,b2:-50,y:-5,eyes:'glow'},2,1],[{a:24,b:8,a2:24,b2:8,y:6,eyes:'glow',ant:-8},4,2,'back'],[{a:10,b:20,a2:10,b2:20,y:3,eyes:'shut'},5,4],[{},5,5]]),
    // a small light comes by. It holds out its hands and the light comes down in them, and is warm, and goes out. They always go out
    idle:track([[{},12],[{eyes:'left',hd:[-1,0]},14,3],[{eyes:'left',hd:[-4,1],hands:[-6,-4],mouth:'o'},16,5],[{eyes:'down',hd:[-3,3],hands:[-4,-8],mouth:'smile'},4,3],[{eyes:'happy',hd:[-3,3],hands:[-4,-8],mouth:'smile'},8],[{eyes:'down',hd:[-3,3],hands:[-4,-8]},4],[{eyes:'down',hd:[-3,4],hands:[-5,-3],mouth:'sad'},10,3],[{eyes:'shut',hd:[-1,2],mouth:'sad'},5,3],[{},7,4]],1),
    // folds up small and dark, and drinks the light out of the air; and then all of it at once, with the two eyes on its wings wide open
    attack:track([[{a:26,b:10,a2:26,b2:10,y:3,eyes:'left'},3,3],[{cloak:1,eyes:'shut',y:-3},3,2],[k=>({cloak:1,eyes:k<4?'slit':'glow',y:-3-(k>5?1:0),dx:k>5?k%2:0}),8],[k=>({a:12+k*2,b:-6+k*3,a2:12+k*2,b2:-6+k*3,spot:1,eyes:'glow',mouth:'o',y:7,dx:-4,ant:-10,hands:[-3,-4]}),2],[k=>({a:14+(k%2)*3,b:14-(k%2)*4,a2:14+(k%2)*3,b2:14-(k%2)*4,spot:1,eyes:'glow',mouth:'o',y:7-k*.2,dx:-4,ant:-8,hands:[-3,-4]}),12],[{a:-14,b:4,a2:-14,b2:4,spot:0,eyes:'shut',y:1,hd:[0,2]},6,4],[{},6,5]]),
    hurt:[[{...B0,dx:7,y:5,a:52,b:20,a2:-30,b2:-62,dim:.7,eyes:'hurt',mouth:'o',hd:[5,-3],tail:-6,ant:16,hands:[-6,-8],ph:-1.4},2],[{...B0,dx:9,y:1,a:20,b:44,a2:-46,b2:-20,dim:.45,eyes:'hurt',mouth:'o',hd:[4,0],tail:-4,ant:10,hands:[-5,-5],ph:-1.1},4],[{...B0,dx:5,y:-3,a:-26,b:-6,a2:-28,b2:-10,dim:.2,eyes:'shut',mouth:'sad',hd:[1,2],ph:-.6},3],[{...B0,dx:2,y:-2,a:-8,b:-12,a2:-8,b2:-12,ph:-.25},2]],
    // the light runs out of its wings like paint. Underneath there is only a small brown moth. And then a small light comes that does not go out
    escape:track([[{dx:7,y:5,a:52,b:20,a2:-30,b2:-62,dim:.7,eyes:'hurt',mouth:'o',hd:[5,-3],tail:-6,ant:16},3],[{dx:8,y:1,a:10,b:30,a2:-36,b2:-20,dim:.4,eyes:'hurt',mouth:'o',hd:[3,0],ant:10},3,2],[FALL,17],[{fade:1,a:-44,b:-60,a2:-44,b2:-60,cloak:0,shrink:.72,size:.7,y:-3,eyes:'shut',mouth:'sad'},1],[{fade:1,a:-50,b:-70,a2:-50,b2:-70,shrink:.5,size:.5,y:-3,eyes:'shut',mouth:'sad'},2],[k=>tiny(k+26),48]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,cy=G-46;
      const lamp=(X,Y,n=1)=>{X=Z(X);Y=Z(Y);for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const d=Math.hypot(a,b);if(d<1.5)p(X+a,Y+b,'#fffdf0');else if(d<2.3)p(X+a,Y+b,'#ffe48a');else if(n&&d<4.4&&(a+b)&1)p(X+a,Y+b,d<3.4?'#ffb45e':'#b8708a')}};
      // a piece of the northern lights: from x0 to x1, its lower edge at yb, len high. n: how much of it is left
      const curtain=(x0,x1,yb,len,w,ph,n)=>{for(let X=Math.ceil(x0);X<=x1;X++){const u=(X-x0)/(x1-x0),e=yb+Math.sin(u*7+ph)*w+Math.sin(u*17-ph*2)*w*.35,ray=Math.sin(X*1.25+2*Math.sin(X*.21+ph)),L=len*(.72+ray*.28)*Math.min(1,.2+Math.sin(u*Math.PI)*1.9);for(let j=0;j<L;j++){const t=j/L,Y=Math.floor(e-j);if(Y<0||Y>G+2)continue;if(((X*3+Y*5)%8)/8<(t>.3?(t-.3)*1.3:0)||fxRand(X*7+(Y>>1),3)>n)continue;p(X,Y,SKY[Math.max(0,11-Math.floor(t*10.5+(j&1)*.4))])}}};
      const scale=(X,Y,i,t)=>{const c=SKY[[10,9,4,3,7,5][i%6]],q=(t+i)%4;X=Z(X);Y=Z(Y);if(q===0){for(const a of[-1,0,1])p(X+a,Y,c);p(X,Y-1,'#ffffff');p(X+1,Y-1,c);p(X,Y+1,c)}else if(q===2){for(const a of[-1,0,1])p(X,Y+a,c);p(X+1,Y,c);p(X+1,Y+1,c)}else{p(X,Y,c);p(X+1,Y,c)}};
      if(mv==='arrive'){if(k<28){const d=Math.min(1,k/14),e=1-(1-d)**2,g=Math.max(0,(k-17)/10),h=g*g*(3-2*g);curtain(x-54+h*38,x+52-h*37,-4+e*(G-26)+h*16,70-h*18,7-h*4,k*.22,1)}
        star(p,k-27,x-1,cy,16,FX_C.ice);for(let i=0;i<18;i++){const t=k-27,u=t/12;if(t<0||u>1)continue;const a=i*2.4;scale(x+Math.cos(a)*(10+u*36),cy+Math.sin(a)*(8+u*24)+u*u*14,i,k)}
        if(k>=41&&k<52)for(let i=0;i<14;i++){const t=k-41;scale(x+(fxRand(i,1)-.5)*96,cy-20+fxRand(i,2)*30+t*(2+fxRand(i,3)*2),i,k)}ring(p,k-41,x,cy,20,54,[SKY[3],SKY[7],SKY[9],SKY[10]],.8,6)}
      if(mv==='idle'){const t=k%80,L=LAMP(t);if(L)lamp(x+L[0],G+L[1],t<52||t%2);if(t>=57)puff(p,t-57,x-12,G-50-(t-57)*.8,2.6);if(t>=57&&t<64)for(let i=0;i<4;i++)p(x-12+Math.sin((t+i*2)*.9)*1.6,G-51-(t-57)-i*2,'#b9a8d8');
        for(let i=0;i<6;i++){const u=((k/80*(1+i%2)+fxRand(i,1))%1),X=x-46+i*18+Math.sin(u*9+i)*4,Y=G-52+(i%3)*8+u*50;if(Y<G)scale(X,Y,i,(k>>1))}}
      if(mv==='attack'){
        if(k>=4&&k<14)for(let i=0;i<9;i++){const t=(k-4)/10,u=Math.min(1,t*1.2+fxRand(i,1)*.3),A=i/9*TAU+.4,R=(1-u)*88+6,n=16*(1-u)+3;for(let j=0;j<n;j++){const q=R+j*1.3,a=A+q*.018+k*.03,X=x+Math.cos(a)*q,Y=cy+Math.sin(a)*q*.72;if(Y<G&&u<1){p(X,Y,SKY[[10,8,4,6][i%4]]);if(j<n*.6)p(X,Y+1,SKY[[9,7,3,5][i%4]])}}}
        const w=k-14;if(w>=0&&w<16){star(p,w,x-3,cy,24,FX_C.ice);ring(p,w,x-3,cy,12,60,[SKY[4],SKY[9],SKY[10],'#ffffff'],.9,6);
          // a wave of northern lights, bright at the front, that rolls over the student
          const R=16+w*14.4,n=w<7?0:(w-6)/7;for(let q=0;q<R*1.9;q++){const a=Math.PI-.95+q/R,u=q/(R*1.9),ray=Math.sin(q*.9+2*Math.sin(q*.17+w*.6)),L=Math.min(R-8,(24+w*2)*(.7+ray*.3)*Math.min(1,.25+Math.sin(u*Math.PI)*1.6)),r0=R+Math.sin(u*9+w*.7)*4;
            for(let j=0;j<L;j++){const t=j/L,d=r0-j,X=Z(x-3+Math.cos(a)*d*1.08),Y=Z(cy+4+Math.sin(a)*d*.72);if(Y>G||X<0)continue;if(((X*3+Y*5)%8)/8<(t>.3?(t-.3)*1.35:0)||fxRand(X*7+(Y>>1),3)<n)continue;p(X,Y,SKY[Math.max(0,11-Math.floor(t*10.5))])}}}
        // coloured scales: out of the wings, up, and down on the student like hail
        for(let i=0;i<46;i++){const s=14+(i%6)*.9,d=6+(i%5),u=(k-s)/d;if(u<0)continue;const sx=x-4+(i%2?-1:1)*(16+fxRand(i,1)*28),sy=cy-26+fxRand(i,2)*34,ex=hx+22+fxRand(i,3)*44,ey=G-2-fxRand(i,4)*4;if(u<1)scale(sx+(ex-sx)*u,sy+(ey-sy)*u*u-Math.sin(u*Math.PI)*34,i,k);else{const t=k-s-d;if(t<9){const X=ex+(fxRand(i,6)-.5)*t*3.4,Y=ey-Math.max(0,Math.sin(Math.min(1,t/6)*Math.PI))*(4+fxRand(i,7)*9);if(t<6||i%2)scale(X,Y,i,k)}}}
        star(p,k-20,hx+43,G-28,14,FX_C.ice);ring(p,k-20,hx+42,G-2,8,30,[SKY[3],SKY[5],SKY[8],SKY[10]],.3,7);bits(p,k-20,hx+42,G-24,18,[SKY[3],SKY[4],SKY[9],SKY[10]],{sp:3,up:1.6,seed:6});puff(p,k-21,hx+38,G,7)}
      if(mv==='hurt'||mv==='stun')for(let i=0;i<30;i++){const s=fxRand(i,1),X=x+(fxRand(i,2)-.5)*84+k*(fxRand(i,3)-.2)*2.4,Y=G-84+fxRand(i,4)*52-Math.sin(Math.min(1,k/9)*Math.PI)*8+k*k*.22*(.6+s);if(k<14&&Y<G)scale(X,Y,i,k)}
      if(mv==='escape'){for(let i=0;i<24;i++){const X=x+(fxRand(i,2)-.5)*84+k*(fxRand(i,3)-.2)*2.4,Y=G-84+fxRand(i,4)*52+k*k*.3;if(k<10&&Y<G)scale(X,Y,i,k)}
        // drops of colour, and what they leave in the snow
        for(let i=0;i<34;i++){const s=6+(i%17)*.95,sd=i%2?-1:1,X=x+sd*(12+fxRand(i,1)*30),y0=G-84+(i%17)*3.6+fxRand(i,3)*10,t=k-s;if(t<0)continue;const Y=y0+t*t*.75,c=SKY[[9,3,7,4,10,5][i%6]],d=SKY[[8,2,6,3,9,2][i%6]];if(Y<G){p(X,Y,c);p(X,Y+1,c);p(X+1,Y+1,c);p(X,Y-1,d);p(X,Y-2,d);p(X+1,Y+2,d)}else{const h=t-Math.sqrt((G-y0)/.75),w=Math.min(7,2+h);if(h<26)for(let j=-w;j<=w;j++)if(h<12||fxRand(i*9+j,2)>(h-12)/14){p(X+j,G+1+(i%3),c);if(Math.abs(j)<w-2)p(X+j,G+2+(i%3),d)}if(h<3)for(const q of[-3,3])p(X+q*(1+h*.4),G-2-h,c)}}
        puff(p,k-23,x-6,G-44,11,BR.slice(1),2);puff(p,k-24,x+8,G-40,9,BR.slice(1),5);bits(p,k-24,x,G-46,16,BR.slice(1),{sp:2,up:.6,seed:4});
        const L=guide(k);if(L&&G+L[1]>-8){lamp(x+L[0],G+L[1]);for(let i=1;i<6;i++){const q=guide(k-i*1.5);if(q&&(k+i)%2)p(x+q[0],G+q[1]+i*.6,i<3?'#ffe48a':'#ff9a5e')}if(k===34||k===35)star(p,k-34,x+L[0],G+L[1],7,FX_C.gold)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],...Array.from({length:9},(_,i)=>[{...h[1][0],dx:h[1][0].dx-4,a:14+Math.sin(i*.9)*8,b:30+Math.sin(i*.9-1)*10,a2:-40+Math.sin(i*.9)*6,b2:-24+Math.sin(i*.9-1)*8,ph:-1.1+i*.05},2]),...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
