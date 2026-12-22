'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Hot-spring egg: the hardest egg in town, ask anybody. It has a toothpick, a scar and a stare. Everybody has also seen the crack,
// and everybody knows that an egg that has been in the hot spring for thirty minutes is very, very soft inside.
{
  const W=136,H=134,X0=88,G0=122,R=Math.round,PI=Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
  const C={shell:['#7a4326','#bd7c4a','#eab580','#ffe6c2'],white:['#a9a3cf','#dcdcf2','#f8f8ff','#ffffff'],yolk:['#c8501a','#f58a1c','#ffb930','#ffe88a'],ink:'#2a1422',net:['#1c5a3a','#2f9a58','#6fd08a'],rock:['#2c2c50','#505580','#8087b2','#bcc4e2'],pool:['#2f8fa8','#62c6cc','#a4e8dc','#e8fff4'],wood:['#6a3a1c','#b8753a','#e8b06a','#ffdca4'],tape:['#9a90c4','#dfe0f8','#ffffff']};
  const EYES={hard:['kkkkkk','.kwkkk','.kwkk.','..kk..'],side:['kkkkkkk','kkkwwwk','kkkwwk.','.kkkk..'],back:['kkkkkkk','kwwwkkk','.kwwkkk','..kkkk.'],up:['kkkkk.','.kwkk.','.kkkk.','..kk..'],down:['kkkkkk','..kkk.','..kwk.','......'],wide:['.kkkk.','kwwwwk','kwkkwk','kwkkwk','kwwwwk','.kkkk.'],shut:['kkkkkk','......','kkkkk.'],mad:['kk....','kkkk..','.kwkkk','.kwkk.','..kk..'],hurt:['kk....','.kkk..','...kk.','.kkk..','kk....'],
    round:['.kkk.','kwwkk','kwkkk','kkkkk','.kkk.'],tear:['.kkk.','kwwkk','kwkkk','kkwkk','.kkk.'],happy:['.kkk.','k...k'],shy:['kk...','..kk.','kk...'],soft:['k...k','.kkk.'],uh:['.kkk.','kwwwk','kwkwk','kwwwk','.kkk.']};
  const MOUTH={line:['kkkkkk'],smirk:['.....k','kkkkk.'],grit:['kkkkkkkk','kwkwwkwk','kkkkkkkk'],o:['.kk.','kmmk','kmmk','.kk.'],shout:['.kkkkkk.','kwwwwwwk','kmmmmmmk','kmrrrrmk','.kkkkkk.'],wave:['.kk..kk.','k..kk..k'],frown:['.kkkk.','k....k'],small:['.kk.','k..k'],yell:['.kkkk.','kmmmmk','kmrrmk','kmrrmk','.kkkk.'],smile:['k...k','.kkk.']};
  const flipM=m=>m.map(r=>[...r].reverse().join(''));

  // the shape of an egg, t from the top (0) to the bottom (1); a second one, w wide, for the soft egg that sags
  const EW=20,EH=48,edge=t=>EW*Math.sqrt(clamp(1-(t<.6?((.6-t)/.6)**2:((t-.6)/.4)**2)))*(t<.6?.9+t/6:1);
  const spots=(a,b)=>{const u=R(a),v=R(b);return((u*7+v*13+((u*v)&7)*3)%47+47)%47===0||(((u>>1)*11+(v>>1)*17)%61+61)%61===0};
  // cracks: a jagged ring round the shell where it will come apart, drawn as far as c (0..1), and short ones over one eye
  const ZIG=[0,-3,2,-2,4,-1,3,-4,1,-3,3,0,-2,2,-3,1,3,-2,2,0];
  const seam=a=>{const u=(a+EW)/(2*EW)*(ZIG.length-1),i=clamp(Math.floor(u),0,ZIG.length-2);return mix(ZIG[i],ZIG[i+1],u-i)};

  // the shell on a sheet of its own, standing on (0,0); part: 0 all of it, 1 the top, 2 the bottom. SEAM is where it opens
  const SEAM=.62,BW=60,BH=66,BX=30,BY=60,sheet=(w=W,h=H)=>pxSheet(w,h);
  const KEEP={},shell=(T,part,p)=>{const k=part+'/'+(p.tape?1:0)+'/'+(p.crack||0)+'/'+(p.glow||0);(KEEP[k]||(KEEP[k]=shell0(sheet(BW,BH),part,p).g)).forEach((r,y)=>{T.g[y]=r.slice()});return T};
  function shell0(T,part,p){const o=[],{crack=0,glow=0}=p;
    for(let j=0;j<=EH;j++){const t=j/EH,w=edge(t);if(w<1)continue;for(let a=-Math.ceil(w);a<=w;a++){const u=a/EW,sy=EH*SEAM+seam(a);if(part===1&&j>sy||part===2&&j<=sy)continue;
        const nx=a/Math.max(w,4),ny=t*2-1,l=-nx*.55-ny*.62+.35+Math.sqrt(Math.max(0,1-nx*nx*.8-ny*ny*.6))*.25;let k=l>.78?3:l>.18?2:l>-.42?1:0;if(nx>.72&&k<1&&ny<.75)k=1;let c=C.shell[k];
        if(spots(a,j)&&k)c=C.shell[k-1];if(l>1.02&&a<-4)c='#fff8ea';
        const e=Math.abs(j-sy);if(crack&&u<crack*2-1&&e<1.1)c=glow&&e<.8?C.yolk[3]:C.ink;else if(crack&&u<crack*2-1&&j-sy>1&&j-sy<2.2)c=C.shell[3];
        o.push([BX+a,BY-EH+j,c])}}
    T.part(o,0);if(part!==2&&!p.tape)T.map(['..k......','.kyk..k..','..kyk.k..','..kyykk..','.kyyyk...','kykyyyk..','.k.kyykk.','....kyyk.','...k.kyk.','......k..'],{k:C.ink,y:C.yolk[glow?3:2]},BX+3,BY-EH+3);return T}
  // the net it was boiled in: a rope mesh over the lower half
  let MESH;const net=T=>T.part(MESH||(MESH=net0()),0);
  function net0(){const o=[];for(let j=R(EH*.7);j<=EH;j++){const t=j/EH,w=edge(t);if(w<2)continue;for(let a=-Math.ceil(w);a<=w;a++){const q=Math.asin(clamp(a/w,-1,1))*10.5,m=(q+j*.95+100)%8.5,n=(q-j*.95+200)%8.5,top=j-EH*.7;if(top<2||m<1.7||n<1.7)o.push([BX+a,BY-EH+j,top<1?C.net[2]:(m<.8||n<.8)&&a<8?C.net[2]:C.net[a>w*.5?0:1]])}}return o}

  const span=O=>{let x0=1e9,x1=-1,y0=1e9,y1=-1;for(let y=0;y<O.H;y++){const r=O.g[y];for(let x=0;x<O.W;x++)if(r[x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}return[x0,y0,x1,y1]};
  // sheet O turned by a degrees round its own spot (ox,oy), which comes down on (x,y)
  const put=(T,O,a,ox,oy,x,y,sep=1,sx=1,sy=1)=>{const q=span(O);if(q[2]<0)return T;const r=a*PI/180,c=Math.cos(r),s=Math.sin(r);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const u of[q[0]-ox,q[2]-ox])for(const v of[q[1]-oy,q[3]-oy]){const A=u*sx*c-v*sy*s,B=u*sx*s+v*sy*c;a0=Math.min(a0,A);a1=Math.max(a1,A);b0=Math.min(b0,B);b1=Math.max(b1,B)}
    const out=[];x=R(x);y=R(y);for(let j=Math.floor(b0)-1;j<=b1+1;j++)for(let i=Math.floor(a0)-1;i<=a1+1;i++){const u=R(ox+(i*c+j*s)/sx),v=R(oy+(-i*s+j*c)/sy),p=O.g[v]&&O.g[v][u];if(p)out.push([x+i,y+j,p])}return T.part(out,sep)};

  // its hard face
  function face(T,p){const{eyes='hard',mouth='smirk',brow=0,pick=1,tape=0,fx=0,fy=0}=p,x=BX-3+fx,y=BY-EH+20+fy,k={k:C.ink,w:'#ffffff',m:'#7a1f36',r:'#ff7f8c'},e=EYES[eyes],m=MOUTH[mouth],n=R(e.length/2);
    T.map(e,k,x-9,y-n).map(/side|back/.test(eyes)?e:flipM(e),k,x+5,y-n);
    if(eyes!=='wide'&&eyes!=='hurt'){T.limb([x-11,y-5-brow*.6],[x-3,y-3+brow],3.4,2.8,[C.ink,C.ink,'#4a2436','#6a3a44']).limb([x+12,y-5-brow*.6],[x+4,y-3+brow],3.4,2.8,[C.ink,C.ink,'#4a2436','#6a3a44'])}else T.part([-9,-8,-7,-6,6,7,8,9].map(a=>[x+a+1,y-6-(eyes==='wide'?1:0),C.ink]));
    const mx=x+1-R(m[0].length/2),my=y+6;T.map(m,k,mx,my);if(pick)for(let i=0;i<9;i++)T.part([[mx-1-i,my+1-i*.35-(pick-1)*i*.4,i>6?'#ffffff':C.wood[2]],[mx-1-i,my+2-i*.35-(pick-1)*i*.4,C.wood[0]]]);
    if(tape){const a=x+10,b=y-12+(tape>1?1:0);for(const s of[-1,1])T.limb([a-5,b-3*s],[a+5,b+3*s],4,4,[C.tape[0],C.tape[0],C.tape[1],C.tape[2]],s<0?1:0);T.part([[a-1,b,C.tape[0]],[a+1,b,C.tape[0]],[a,b-1,C.tape[0]],[a,b+1,C.tape[0]]])}
    return T}

  // its own private bath: a ring of rocks with snow on them, and water the colour of a hot spring. Made once for each size
  const POOL={},list=S=>{const l=[];S.g.forEach((r,y)=>r.forEach((c,x)=>{if(c)l.push([x-45,y-26,c])}));return l},pool=(k,part)=>POOL[k+part]||(POOL[k+part]=(()=>{const S=sheet(90,46),X=45,Y=26,rx=30*k,ry=6.5*k,rock=(a,r,q)=>S.blob([[X+Math.cos(a)*(rx+2.5),Y+Math.sin(a)*(ry+1.5)+1,r*1.25*(.5+k/2),r*(.5+k/2),C.rock]],1,(x,y,t,nx,ny)=>ny<-.22+nx*.15+(q%3)*.1?(t>2?'#ffffff':'#dfe4fa'):null);
    if(part!=='front')[[3.35,4],[3.9,5],[4.45,4],[5.05,5.4],[5.6,4.2],[6.05,4]].forEach(([a,r],q)=>rock(a,r,q));
    const o=[];for(let b=-9;b<=9;b++)for(let a=-34;a<=34;a++){const d=(a/(rx+1))**2+(b/(ry+1))**2;if(d>1||part==='front'&&b<ry*.12)continue;const w=Math.sin(a*.35+b*2.1);o.push([X+a,Y+b,d>.86?C.pool[0]:w>.86?C.pool[3]:w>.2?C.pool[2]:C.pool[1]])}S.part(o,0);
    if(part!=='back')[[.12,4.4],[3.02,5],[.6,5.4],[2.6,4.2],[1.0,4.2],[2.15,5.6],[1.35,5.2],[1.72,4]].forEach(([a,r],q)=>rock(a,r,q));
    return part==='all'?list({g:S.done()}):list(S)})()),lay=(S,l,x,y)=>{x=R(x);y=R(y);for(const[a,b,c]of l){const r=S.g[y+b];if(r&&x+a>0&&x+a<S.W-1)r[x+a]=c}},
    half=()=>POOL.half||(POOL.half=(()=>{const S=sheet(90,46),T=sheet(BW,BH);shell(T,2,{tape:1});net(T,{});S.blob([[43,19,15,4,['#3a1a1a','#3a1a1a','#5a2f22','#7a4326']]],0);put(S,T,-10,BX,BY-EH*.2,45,26,1,.84,.84);return list({g:S.done()})})()); // the part of its shell that it leaves behind

  // what is really in there. w and h are its size; it wobbles like a pudding
  function softy(S,x,y,p){const{w=17,h=26,wob=0,eyes='round',mouth='small',cap=0,hands='out',lean=0,yolk=1}=p,o=[];
    for(let j=0;j<=h;j++){const t=j/h,hw=w*(t<.74?Math.sqrt(1-(1-t/.74)**2)*(.84+t*.2):1-Math.max(0,t-.9)*1.2)*(1+Math.sin(t*5+wob)*.05);for(let a=-Math.ceil(hw);a<=hw;a++){const u=a/hw,ny=t*2-1,l=-u*.5-ny*.55+.42,q=l>.8?3:l>.02?2:l>-.5?1:0,c=lean*(1-t);let k=C.white[q];
        const yx=(a-1)/(w*.5),yy=(j-h*.74)/(h*.21),d=yx*yx+yy*yy;if(yolk&&d<1)k=d>.72?(q>1?'#ffe9b8':'#f5d8b4'):yx*.6+yy*.8<-.45?C.yolk[3]:yx*.6+yy*.8<.35?C.yolk[2]:C.yolk[1];o.push([x+a+c,y-h+j,k])}}
    S.part(o,1);const X=x+lean*.7-1,Y=y-h+R(h*.36),k={k:C.ink,w:'#ffffff',m:'#7a1f36',r:'#ff7f8c'},e=EYES[eyes],m=MOUTH[mouth],n=R(e.length/2);
    S.part([[X-6,y-h+3,'#ffffff'],[X-5,y-h+2,'#ffffff'],[X-7,y-h+4,'#ffffff']]);S.map(e,k,X-8,Y-n).map(eyes==='shy'?flipM(e):e,k,X+4,Y-n).map(m,k,X+1-R(m[0].length/2),Y+3);for(const a of[-11,8])S.map(['aaa','aaa'],{a:'#ff9fb0'},X+a,Y+2);
    const hand=(a,b)=>S.blob([[a,b,3.4,3,C.white]],1);
    if(hands==='cover'){hand(x-5,y-h*.4);hand(x+6,y-h*.38)}else if(hands==='face'){hand(X-6,Y+1);hand(X+7,Y+1)}else if(hands==='up'){hand(x-w-1,y-h*.75);hand(x+w+1,y-h*.75)}else if(hands==='hug'){hand(x-w-3,y-h*.5);hand(x-w-2,y-h*.25)}else if(hands){hand(x-w,y-h*.42);hand(x+w,y-h*.42)}
    if(cap){const T=sheet(BW,BH);shell(T,1,{});put(S,T,cap===2?-16:lean*1.6-4,BX,BY-EH*.42,X+1,y-h*.76+(cap===3?4:cap===2?-6:0),1,.82,.62)}
    return S}

  function egg(S,X,base,p){
    const{rot=0,sx=1,sy=1,gap=0,ga=0,tag=1,nt=1,sw=0}=p,O=[BX,BY-EH*.5],cy=base-EH*.5*sy,r=rot*PI/180;
    // the tail of the net, and the tag from the shop
    if(nt&&tag){const u=17,v=9,qx=X+u*Math.cos(r)-v*Math.sin(r),qy=cy+u*Math.sin(r)+v*Math.cos(r);S.limb([qx,qy],[qx+11,qy-3+sw],3,2.4,[C.net[0],C.net[0],C.net[1],C.net[2]],1).limb([qx+11,qy-3+sw],[qx+14,qy+2+sw],2.4,2.4,[C.net[0],C.net[0],C.net[1],C.net[2]],1);const q=[];for(let j=0;j<11;j++)for(let i=0;i<9;i++)if(i+j>1&&i-j<7)q.push([qx+10+i+j*.12*sw,qy+2+sw+j,i<1||j<1?C.wood[3]:i>7||j>9?C.wood[0]:j%4===2?C.wood[1]:C.wood[2]]);S.part(q,1).map(['r.r','rrr','.r.'],{r:'#c2353f'},R(qx+13),R(qy+6+sw))}
    if(!gap&&!ga){const T=sheet(BW,BH);shell(T,0,p);if(nt)net(T,p);face(T,p);return put(S,T,rot,O[0],O[1],X,cy,1,sx,sy)}
    const B=sheet(BW,BH),A=sheet(BW,BH),ax=X+Math.sin(r)*gap,ay=cy-Math.cos(r)*gap,mx=mix(X,ax,.5)-Math.sin(r)*6,my=mix(cy,ay,.5)+5;shell(B,2,p);if(nt)net(B,p);shell(A,1,p);
    if(p.empty)S.blob([[X-Math.sin(r)*6,cy+6,EW*.9,5,['#3a1a1a','#3a1a1a','#5a2f22','#7a4326']]],1);
    else{S.blob([[mx,my,EW*.86,gap*.6+6,C.white]],1);const e=EYES[p.peek||'uh'],k={k:C.ink,w:'#ffffff'};if(gap>5){S.map(e,k,R(mx)-8,R(my)-3).map(e,k,R(mx)+4,R(my)-3).map(['aaa','aaa'],{a:'#ff9fb0'},R(mx)-11,R(my)+2).map(['aaa','aaa'],{a:'#ff9fb0'},R(mx)+9,R(my)+2)}else S.blob([[mx+1,my,EW*.5,2.5,C.yolk]],0)}
    put(S,B,rot,O[0],O[1],X,cy,1,sx,sy);if(p.empty===2)return S;face(A,p);
    if(ga){const hx=X+17*Math.cos(r)-6*Math.sin(r),hy=cy+17*Math.sin(r)+6*Math.cos(r);return put(S,A,rot+ga,BX+17,BY-EH*.38,hx,hy,1,sx,sy)}
    return put(S,A,rot,O[0],O[1],ax,ay,1,sx,sy)}

  function draw(p){
    const S=sheet(),{x=0,y=0,pool:pk=1,dx=0}=p,X=X0+x,G=G0-2,P=X0-dx,near=pk&&Math.abs(dx)<10,hand=(a,b)=>S.blob([[a,b,3.8,3,C.white]],1); // the bath stays where it is when the egg moves
    if(near)lay(S,pool(pk,'back'),P,G-8);
    const wet=near&&p.in!==0,part=S.part;if(wet)S.part=(l,sep)=>part(l.filter(q=>q[1]<G-8||q[1]<G-3&&((q[0]-P)/29)**2+((q[1]-G+8)/7)**2<1),sep); // nothing shows through the front of it
    if(!p.none){if(p.soft)softy(S,X+(p.ox||0),G-y,p);else egg(S,X,G-y,p)}S.part=part;
    if(near){lay(S,pool(pk,'front'),P,G-8);if(p.shells)lay(S,half(),P-50,G-7)}
    if(p.out){const[a,b,q]=p.out;softy(S,X+a,G-b,q)}
    if(p.arm)hand(P-21,G-10-(p.arm>1?1:0));if(p.hd)hand(X+p.hd[0],G-p.hd[1]);
    return S.done()}

  // ---- moves
  const B={tape:1,arm:1},roll=(l,o)=>l.map(([a,b,c,n])=>[{tape:1,dx:a,rot:b,y:c||0,eyes:'mad',mouth:'grit',brow:2,pick:0,tag:0,...o},n||1]);
  const HURT={dx:5,rot:16,gap:11,y:4,tape:1,eyes:'hurt',mouth:'wave',pick:0,sw:-4},HURT2={dx:8,rot:9,gap:3,tape:1,eyes:'hurt',mouth:'wave',pick:0,sw:3};
  const soft=(o,n)=>[{soft:1,...o},n];
  const M=MONSTERS.egg={draw,w:W,h:H,x:X0,g:G0,land:15,gone:62,moves:{
    // the ground bubbles; up goes the hot water, and an egg with it. Down it comes, into its own bath, as if it had meant to
    arrive:[[{none:1,pool:0},4],[{none:1,pool:.4},5],[{none:1,pool:.7},3],[{none:1,pool:1},1],[{y:26,rot:-30,eyes:'wide',mouth:'yell',pick:0,tape:1,in:0},1],[{y:62,rot:-70,eyes:'wide',mouth:'yell',pick:0,tape:1,in:0},1],[{none:1},5],[{y:66,rot:-200,eyes:'wide',mouth:'yell',pick:0,tape:1,in:0},1],[{y:30,rot:-345,eyes:'wide',mouth:'yell',pick:0,tape:1,in:0},1],[{y:-30,eyes:'shut',mouth:'line',pick:0,tape:1},2],[{y:-30,eyes:'up',mouth:'line',pick:0,tape:1,rot:4},5],[{y:5,sy:1.05,eyes:'shut',mouth:'line',pick:0,tape:1},2],[{y:-2,sy:.95,sx:1.04,eyes:'shut',mouth:'line',tape:1},2],[{...B,eyes:'shut',mouth:'smirk',arm:2},4],[{...B,eyes:'side',pick:2,rot:-3},6],[{...B},4]],
    // it looks hard at everybody. Pik: off comes the plaster. Did you see that? Did YOU see that? It puts on a new one. You saw nothing
    idle:[[{...B},6],[{...B,pick:2.4},2],[{...B},2],[{...B,pick:2.4},2],[{...B,rot:-5,sw:1,eyes:'side'},2],[{...B,rot:-9,sw:3,eyes:'side'},4],[{...B,rot:0,brow:1},1],[{...B,rot:7,sw:-2,brow:1,eyes:'back'},4],[{...B,rot:0,eyes:'up',tape:0},2],[{tape:0,glow:1,eyes:'wide',mouth:'o',pick:0,arm:1,sy:1.04,y:1},5],[{tape:0,eyes:'side',mouth:'line',rot:-8,sw:2,arm:1,pick:0},5],[{tape:0,glow:1,eyes:'back',mouth:'line',rot:7,sw:-2,arm:1,pick:0},5],[{tape:0,eyes:'shut',mouth:'line',pick:0,arm:1,hd:[12,52]},2],[{tape:1,eyes:'shut',mouth:'grit',pick:0,arm:1,hd:[11,39],sy:.95,sx:1.03},3],[{...B,eyes:'shut',mouth:'o',pick:0,rot:-3,sw:1},4],[{...B,eyes:'side',mouth:'o',pick:0,rot:-3,sw:0},4],[{...B,eyes:'shut',brow:-1,pick:1},4],[{...B,brow:1},7]],
    // out of the bath and down the lane like a bowling ball. It is going to be a headbutt. Then the lid comes off, and out jumps a hug
    attack:[[{...B,eyes:'mad',mouth:'grit',brow:2,sy:.9,sx:1.06,y:-3,pick:0},3],...roll([[-5,-14,16],[-16,-80,10],[-28,-160,2],[-40,-245],[-51,-320]]),[{tape:1,dx:-55,rot:16,eyes:'mad',mouth:'shout',brow:2,pick:0,tag:0},2],[{tape:1,dx:-60,rot:-30,eyes:'mad',mouth:'shout',brow:2,pick:0,tag:0},1],[{tape:0,dx:-58,rot:-8,ga:52,empty:1,eyes:'wide',mouth:'o',pick:0,tag:0,out:[-14,36,{w:12,h:31,eyes:'happy',mouth:'yell',hands:'up'}]},1],[{tape:0,dx:-56,rot:6,ga:70,empty:1,eyes:'wide',mouth:'o',pick:0,tag:0,out:[-30,42,{w:16,h:23,eyes:'happy',mouth:'yell',hands:'hug',lean:-3}]},3],
      [{tape:0,dx:-55,rot:2,ga:62,empty:1,eyes:'wide',mouth:'o',pick:0,tag:0,out:[-46,25,{w:19,h:20,wob:2,eyes:'happy',mouth:'smile',hands:'hug'}]},3],[{tape:0,dx:-55,ga:64,empty:1,eyes:'wide',mouth:'o',pick:0,tag:0,out:[-46,25,{w:17,h:24,wob:4,eyes:'uh',mouth:'small',hands:'hug'}]},4],[{tape:0,dx:-55,ga:64,empty:1,eyes:'side',mouth:'line',pick:0,tag:0,out:[-45,25,{w:18,h:22,eyes:'shy',mouth:'wave',hands:'face'}]},4],[{tape:0,dx:-55,ga:64,empty:1,eyes:'side',mouth:'line',pick:0,tag:0,out:[-26,44,{w:14,h:26,eyes:'shy',mouth:'wave',hands:'face'}]},1],[{tape:0,dx:-55,ga:58,empty:1,eyes:'shut',mouth:'line',pick:0,tag:0,out:[-4,36,{w:15,h:24,eyes:'shy',mouth:'wave',hands:'face'}]},1],
      [{tape:0,dx:-55,sy:.88,sx:1.08,eyes:'shut',mouth:'grit',pick:0,tag:0},2],...roll([[-46,70],[-33,150],[-20,240],[-8,330,14]],{tape:0,eyes:'wide',mouth:'line',brow:0}),[{y:-12,sy:.94,sx:1.05,tape:0,eyes:'shut',mouth:'line',pick:0},2],[{y:2,tape:1,eyes:'shut',mouth:'grit',pick:0,arm:1,hd:[11,40]},2],[{...B,eyes:'side',mouth:'o',pick:0,rot:-3},4],[{...B},3]],
    // so that is what is in there. Shut, quick
    hurt:[[HURT,2],[HURT2,4],[{dx:3,rot:-7,tape:1,eyes:'side',mouth:'grit',pick:0,sw:2,brow:-1},3],[{rot:-2,tape:1,eyes:'side',mouth:'line',pick:0,arm:1},2]],
    // pik. Pik, pik, pik. No shell! It is terribly shy. It borrows one piece, pulls it down over its eyes, and leaves on its stomach
    escape:[[HURT,3],[{...HURT2,dx:6},2],[{dx:0,tape:0,crack:.55,glow:1,eyes:'up',mouth:'line',pick:0},3],[{tape:0,crack:.75,glow:1,rot:-5,eyes:'wide',mouth:'o',pick:0},2],[{tape:0,crack:1,glow:1,rot:5,eyes:'wide',mouth:'wave',pick:0},2],[{tape:0,crack:1,glow:1,gap:3,rot:-3,eyes:'wide',mouth:'yell',pick:0},1],[{tape:0,crack:1,glow:1,gap:15,peek:'uh',rot:3,eyes:'hurt',mouth:'yell',pick:0},1],
      soft({w:15,h:33,y:2,eyes:'uh',mouth:'small',hands:'up',shells:1},1),soft({w:19,h:24,wob:2,eyes:'uh',mouth:'small',hands:'up',shells:1},1),soft({w:17,h:29,wob:4,eyes:'uh',mouth:'small',hands:0,shells:1},4),soft({w:18,h:27,eyes:'round',mouth:'o',hands:'cover',shells:1,lean:2},3),soft({w:18,h:25,eyes:'shy',mouth:'wave',hands:'cover',shells:1,lean:-2},3),soft({w:18,h:26,eyes:'shy',mouth:'wave',hands:'cover',shells:1,lean:2},3),
      soft({w:16,h:31,ox:3,eyes:'round',mouth:'o',hands:'up',shells:1,lean:5},2),soft({w:18,h:27,y:0,eyes:'happy',mouth:'small',hands:'up',cap:2,shells:1},2),soft({w:19,h:24,y:0,eyes:'soft',mouth:'small',hands:'cover',cap:3,shells:1},4),soft({w:15,h:29,y:22,dx:-16,eyes:'soft',mouth:'small',hands:'cover',cap:1},1),soft({w:15,h:29,y:20,dx:-32,eyes:'round',mouth:'o',hands:'up',cap:1},1),soft({w:14,h:31,y:1,dx:-46,eyes:'round',mouth:'o',hands:'up',cap:1,lean:-3},1),soft({w:23,h:15,y:0,dx:-48,eyes:'hurt',mouth:'yell',hands:'up',cap:1,lean:6},3),
      ...Array.from({length:14},(_,i)=>soft({w:22,h:i%2?17:15,wob:i,y:0,pool:i<8?1:i<10?.7:i<11?.4:0,dx:R(-48+(i+1)*(i+7)*.5),eyes:i<4?'shy':'soft',mouth:'wave',hands:'up',cap:1,lean:7},1)),[{none:1,pool:0,dx:190},4]],
  },under(p,q,mx,G){const k=q.pool==null?1:q.pool,d=q.dx||0;if(!k||Math.abs(d)<10)return;for(const[a,b,c]of pool(k,'all'))p(mx-d+a,G-8+b,c);if(q.soft&&k===1)for(const[a,b,c]of half())p(mx-d-50+a,G-7+b,c)
    },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,LEN=M.moves.idle.reduce((a,q)=>a+q[1],0),WA=[C.pool[0],C.pool[1],C.pool[2],'#ffffff'],SH=[C.shell[0],C.shell[1],C.shell[2],C.shell[3]],STEAM=['#a49ac8','#cdc6ea','#efeaff','#ffffff'];
      const steam=(t,X,n=4)=>{for(let i=0;i<n;i++){const u=(t*.9+i*11)%34,s=X+[-31,27,-26,33][i%4];for(let q=0;q<7;q++){const v=u+q;if(v>30)continue;const a=s+Math.sin(v*.32+i)*3,b=G-12-v*1.35;p(a,b,STEAM[v<14?3:v<23?2:1]);if(v<20)p(a+1,b,STEAM[1])}}};
      const splash=(t,X,n,h,seed=1)=>{if(t<0||t>10)return;for(let i=0;i<n;i++){const s=(i/(n-1)-.5)*2,v=.6+fxRand(i,seed)*.6,a=X+s*(20+t*3.4*v),b=G-9-h*v*t/3.2+t*t*.72;if(b<G){p(a,b,WA[3]);p(a,b+1,WA[2]);p(a+1,b,WA[1]);if(t<5){p(a,b-1,WA[3]);p(a+1,b+1,WA[1])}}}};
      const bub=(t,X)=>{for(let i=0;i<5;i++){const u=(t+i*3)%9,a=X-18+i*9,b=G-9+(i%2)*3;if(u<6){p(a,b-1-u*.3,WA[3]);p(a-1,b-u*.3,WA[2]);p(a+1,b-u*.3,WA[2])}}};
      const plaster=(t,X,Y)=>{if(t<0||t>13)return;const a=X-t*1.6,b=Y-t*3.2+t*t*.42,f=Math.floor(t/2)%2;if(b>G)return;for(let i=-3;i<=3;i++)for(const s of[-1,0,1]){p(a+i,b+(f?i*.6:-i*.6)+s,s?C.tape[1]:C.tape[2])}p(a,b,C.tape[0])};
      const pik=(t,X,Y)=>{if(t>=0&&t<4)for(const a of[-2.4,-1.6,-.7])for(let q=0;q<4;q++)p(X+Math.cos(a)*(5+q+t*1.5),Y+Math.sin(a)*(5+q+t*1.5),q<2?C.yolk[3]:'#ffffff')};
      if(mv==='idle'){const t=k%LEN;steam(k,x);bub(k,x);pik(t-23,x+10,G-48);plaster(t-23,x+9,G-42);glint(p,t-47,x+9,G-40,3);if(t>=49&&t<57)for(let i=0;i<2;i++){const u=t-49-i*4;if(u<0||u>5)continue;const a=x-14-u*1.6,b=G-30-u*1.8;p(a,b,'#ffffff');p(a+1,b,'#ffffff');p(a+1,b-1,'#ffffff');p(a+1,b-2,'#ffffff');p(a+1,b-3,'#ffffff');p(a+2,b-3,'#ffffff')}}
      if(mv==='arrive'){if(k<12){for(let i=0;i<4;i++){const r=k*1.6;if((k+i)%3)puff(p,(k+i)%5,x-12+i*8,G,3+r*.2,STEAM,i)}bub(k,x)}
        if(k>=12&&k<21){const t=k-12,h=t>4?100-(t-4)*25:Math.min(100,t*46),w=t>4?9-(t-4):12;for(let j=0;j<h;j++){const y=G-7-j,m=w*(.84+.13*Math.sin(j*.23+t*1.9)+.1*Math.sin(j*.61-t*2.7))+(j<9?(9-j)*.8:0)-(h-j<9?(1-Math.sqrt(1-((9-(h-j))/9)**2))*w:-(h-j<20?3:0));for(let i=-m;i<=m;i++){const v=i/m,q=Math.sin(i*.9+Math.sin(j*.13+t)*2)+Math.sin(j*.4+i*.5-t*4)*.5;p(x+i,y,Math.abs(v)>.84?WA[3]:q>.75?WA[3]:v>.45?WA[0]:q<-.5?WA[1]:WA[2])}}for(let i=0;i<14;i++){const a=(i%2?1:-1)*(12+fxRand(i,t)*12),b=G-8-fxRand(i,t+5)*Math.min(86,h);if(b>0){p(x+a,b,WA[3]);p(x+a,b+1,WA[2])}}puff(p,t,x-24,G-6,9,STEAM);puff(p,t,x+24,G-6,9,STEAM,5)}
        splash(k-23,x,26,15,3);ring(p,k-23,x,G-6,12,42,WA,.25);for(let i=0;i<3;i++)if(k>24&&k<30){const u=(k-24+i*2)%6;p(x-4+i*4,G-22-u*2,WA[3])}splash(k-30,x,14,8,7);if(k>28)steam(k,x);glint(p,k-38,x-24,G-31,4)}
      if(mv==='attack'){if(k<4||k>36)steam(k,x);splash(k-3,x,20,11,5);for(let i=0;i<5;i++)puff(p,k-5-i,x-22-i*9,G,5,FX_C.snow,i);
        const cx=hx+42;star(p,k-12,x-34,G-46,8,FX_C.gold);star(p,k-15,cx+2,G-32,13,[C.yolk[1],C.yolk[2],'#fff3c4','#ffffff']);bits(p,k-15,cx,G-32,20,['#a9a3cf','#dcdcf2','#ffffff','#ffffff'],{sp:3.2,up:1.8,seed:4});for(let i=0;i<3;i++){const u=k-16-i*2;if(u>=0&&u<9)for(const[a,b]of[[-1,-1],[1,-1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[-1,1],[0,1],[1,1],[0,2]])p(cx-14+i*15+Math.sin(u+i)*2+a,G-52-u*2.4+b,b<0||a<0?'#ff9fb0':'#f0567a')}
        for(let i=0;i<4;i++)puff(p,k-30-i,x-50+i*12,G,4,FX_C.snow,i);splash(k-34,x,22,12,8);glint(p,k-37,x+9,G-40,3)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,x-16,G-28,9,FX_C.gold);bits(p,k,x-4,G-26,14,SH,{sp:3,up:2.2,seed:3,life:12});splash(k,x+2,14,8,4)}
      if(mv==='hurt'||mv==='stun')steam(k,x);
      if(mv==='escape'){if(k<52)steam(k,x);for(const[t,a,b]of[[5,8,-46],[8,-10,-22],[10,10,-20],[12,0,-24]])pik(k-t,x+a,G+b);const s=k-14;star(p,s,x,G-26,15,[C.yolk[1],C.yolk[2],'#fff3c4','#ffffff']);bits(p,s,x,G-26,30,SH,{sp:4,up:2.6,seed:9,life:16});splash(s,x,18,9,6);
        if(k>=16&&k<23)for(const a of[-1,1])for(let q=0;q<4;q++)p(x+a*(22+q),G-34+q*.3,'#ffffff');if(k>=22&&k<33)for(let i=0;i<3;i++){const u=(k+i*4)%11,a=x-16+i*15;if(u<7){p(a,G-34-u,'#ff9fb0');p(a+1,G-35-u,'#ff9fb0')}}
        splash(k-39,x,20,11,2);star(p,k-42,x-48,G-4,10,FX_C.gold);puff(p,k-42,x-70,G,6);puff(p,k-42,x-26,G,6,FX_C.snow,3);for(let i=0;i<12;i++)puff(p,k-46-i,x-66+i*(i+7)*.5,G+1,4,FX_C.snow,i);if(k>=46&&k<61){const e=x-66+(k-45)*(k-39)*.5;for(let i=0;i<36;i++){const a=e-i*2;if(a>x-60)p(a,G+2,(i+k)%4?'#b9c4ea':'#ffffff')}}
        for(let i=0;i<3;i++)puff(p,k-53-i*2,x-18+i*18,G-4,9,STEAM,i+2)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
