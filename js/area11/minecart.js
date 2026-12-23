'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Runaway mine cart: the tub is its upper jaw and the frame on wheels is the lower one. It loves speed the way a dog loves an open car
// window, and it has never once waited for rails: it lays them in front of itself and takes them up behind. Its passengers are asleep.
{
  const C={red:['#7a1430','#c42a34','#f2503c','#ff9c74'],jawc:['#1e1f3e','#3b416c','#6470a4','#b4c0e6'],iron:['#2b2e52','#525c8c','#8d9ac8','#dbe4fb'],tooth:['#8791bf','#d3dcf4','#ffffff','#ffffff'],cream:['#c7a58a','#f3dcb4','#fff6dc','#ffffff'],gold:['#8a4a14','#d88e22','#ffcd4a','#fff4b8'],
    stone:['#4d4670','#7d76a4','#b1aad0','#e6e2f8'],coal:['#5b3a1e','#a8702c','#e8b244','#ffeb9c'],ice:['#1f6f9c','#35b0d0','#86eaf0','#f0fffc'],wood:['#432230','#7c4438','#b87048','#eaa868'],tongue:['#a02a58','#e84f7c','#ff8fa6','#ffd0d4'],ink:'#1a0f2c',mouth:'#3c0c26'};
  const W=160,H=156,CX=80,GR=96,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,WR=6.6;
  const EYES={eager:['.kkkkk..kkkkk.','kwwwwwkkwwwwwk','kwwwwwkkwwwwwk','kkkkwwkkkkkwwk','kkwkwwkkkwkwwk','kkkkwwkkkkkwwk','kwwwwwkkwwwwwk','.kwwwk..kwwwk.','..kkk....kkk..'],shut:['..............','..............','..............','kk...kkkk...kk','.kkkkk..kkkkk.','..............','..............','..............'],
    angry:['kkk.........kk','kkkkk.....kkkk','kwkkkkkkkkkkwk','kkkwwwkkkkwwwk','kkkkwwkkkkkwwk','kkwkwwkkkwkwwk','.kkkww.kkkkww.','..kkk...kkkk..'],wide:['.kkkkk..kkkkk.','kwwwwwkkwwwwwk','kwwwwwkkwwwwwk','kwkkwwkkwkkwwk','kwkkwwkkwkkwwk','kwwwwwkkwwwwwk','kwwwwwkkwwwwwk','.kkkkk..kkkkk.'],
    hurt:['kk....kkkk....','.kkk....kkkk..','...kkk....kkkk','.....kk.....kk','...kkk....kkkk','.kkk....kkkk..','kk....kkkk....','..............'],joy:['..............','..kkk....kkk..','.kkkkk..kkkkk.','kkk.kkkkkk.kkk','kk...kkkk...kk','..............','..............','..............'],
    back:['.kkkkk..kkkkk.','kwwwwwkkwwwwwk','kwwwwwkkwwwwwk','kwwwkkkkwwwkkk','kwwkkkkkwwkkkk','kwwkwkkkwwkwkk','.kwkkk..kwkkk.','..kkk....kkk..'],dizzy:['.kkkkk..kkkkk.','kwwwwwkkwwwwwk','kwkkkwkkwkkkwk','kwkwkwkkwkwkwk','kwkkwwkkwkkwwk','kwwwwkkkwwwwkk','.kkkk...kkkk..','..............']};
  // three lumps of ore, each cut differently: outline, and the lines between the faces
  const LUMP=[{r:C.stone,p:[[-7,2],[-6,-5],[-1,-8],[5,-6],[8,0],[6,6],[-5,6]]},{r:C.coal,p:[[-6,3],[-7,-3],[-3,-7],[4,-8],[7,-2],[6,6],[-4,6]]},{r:C.ice,p:[[-6,5],[-7,-2],[-3,-5],[-2,-11],[1,-6],[4,-9],[6,-3],[7,5]]}];
  const FACE={zzz:['kk...kk','.......','..kk...'],wow:['kk...kk','kk...kk','..kk...','..kk...'],look:['wk...wk','kk...kk','.......','..kk...'],glad:['.k...k.','k.k.k.k','.......','..kk...']};
  function lump(T,i,x,y,face='zzz',a=0){const L=LUMP[i],c=Math.cos(a*D),s=Math.sin(a*D);poly(T,L.p.map(([u,v])=>[x+u*c-v*s,y+u*s+v*c]),(X,Y)=>{const u=X-x,v=Y-y,l=-u*.6-v*.9;if(i===1&&((Z(u)*3+Z(v)*5+70)%13)<2)return C.stone[l>0?2:1];if(i===0&&((Z(u)*5+Z(v)*3+90)%17)<2)return C.ice[2];return L.r[l>6?3:l>.6+(u>1?-1.4:0)?2:l>-4.6?1:0]},1);
    T.map(FACE[face],{k:C.ink,w:'#ffffff'},Z(x-4.5),Z(y-2))}
  const legs=(T,x,y,k)=>{for(const s of[-1,1]){const u=Math.sin(k*1.5+(s>0?Math.PI:0));T.limb([x+s*3,y+5],[x+s*3+u*3,y+9-Math.max(0,u)*2],2,2,C.stone,0).part([[x+s*3+u*3+1,y+9-Math.max(0,u)*2,C.stone[0]],[x+s*3+u*3,y+9-Math.max(0,u)*2,C.stone[0]]])}};
  const paste=(p,T,x,y)=>{const o=T.done();o.forEach((r,j)=>r.forEach((c,i)=>{if(c)p(x-(T.W>>1)+i,y-(T.H>>1)+j,c)}))};
  // rails. The beams stay where they are in the world; only which ones are there changes. put(x,y,c) is a pen, X the world
  function sleeper(put,x,y,a=0){const c=Math.cos(a),s=Math.sin(a);for(let i=-2;i<=2;i++)for(let j=0;j<4;j++)put(x+i*c-j*s,y+i*s+j*c,j===3?C.wood[0]:i<-1?C.wood[3]:i<1?C.wood[2]:C.wood[1])}
  function rail(put,x0,x1,y,live){for(let n=Math.ceil(x0/9);n*9<=x1;n++){const X=n*9,a=Math.min(1,(X-x0)/9),b=Math.min(1,(x1-X)/9),u=live?Math.min(a,b):1;sleeper(put,X+(u<1?(a<b?-1:1)*(1-u)*4:0),y+1-(1-u)*9,u<1?(a<b?-1:1)*(1-u)*1.3:0)}
    for(let x=Z(x0);x<=x1;x++){const e=live&&(x-x0<7?(7-(x-x0))**2*.09:x1-x<7?(7-(x1-x))**2*.09:0)||0;put(x,y-e,C.iron[3]);put(x,y+1-e,C.iron[1]);if(!((x+90)%9<2))put(x,y+2-e,'#7f86b8')}}
  // a filled shape row by row, and a sheet laid on another one, turned: both look only where there is something
  const poly=(T,pts,f,sep)=>{const o=[],xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),a0=Math.floor(Math.min(...xs)),a1=Math.max(...xs),b1=Math.max(...ys);for(let b=Math.floor(Math.min(...ys));b<=b1;b++){const c=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[x1,y1]=pts[i],[x2,y2]=pts[j];if(y1>b+.5!==y2>b+.5)c.push((x2-x1)*(b+.5-y1)/(y2-y1)+x1)}if(!c.length)continue;for(let a=a0;a<=a1;a++){let n=0;for(const x of c)if(a+.5<x)n++;if(n&1)o.push([a,b,typeof f==='function'?f(a,b):f])}}return T.part(o,sep)};
  // the same as T.part(o,1), but quick for a big piece
  const onto=(T,o)=>{const m=new Uint8Array(W*H),g=T.g;for(const[x,y]of o)if(x>0&&y>0&&x<W-1&&y<H-1)m[y*W+x]=1;for(const[x,y]of o){const k=y*W+x;if(m[k]!==1)continue;for(const d of[-1,1,W,-W]){const n=k+d;if(!m[n]){m[n]=2;const Y=n/W|0,X=n%W;if(g[Y][X])g[Y][X]=pxEdge(g[Y][X])}}}for(const[x,y,c]of o)if(m[y*W+x]===1)g[y][x]=c;return T};
  const turn=(T,O,a,px,py)=>{let x0=W,x1=0,y0=H,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(O.g[y][x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}const r=-a*D,c=Math.cos(r),s=Math.sin(r),q=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([x,y])=>[px+(x-px)*c+(y-py)*s,py-(x-px)*s+(y-py)*c]),lo=i=>Math.max(0,Math.floor(Math.min(...q.map(t=>t[i])))-1),hi=(i,m)=>Math.min(m-1,Math.ceil(Math.max(...q.map(t=>t[i])))+1),X0=lo(0),X1=hi(0,W),Y1=hi(1,H),o=[];
    for(let y=lo(1);y<=Y1;y++)for(let x=X0;x<=X1;x++){const X=Math.round(px+(x-px)*c-(y-py)*s),Y=Math.round(py+(x-px)*s+(y-py)*c),e=O.g[Y]&&O.g[Y][X];if(e)o.push([x,y,e])}return onto(T,o)};
  function draw(p){
    const{dx=0,tilt=0,jaw:jw=0,hop=0,tub=0,eyes='eager',tongue=0,oh=[0,0,0],of=['zzz','zzz','zzz'],ox=[0,0,0],lever=8,rl=31,rr=31,live=0,rail:rl1=1,wipe=0,ores=1,glow=0,sit=0,wob=0,wh=0}=p,jaw=jw+5,S=pxSheet(W,H),B=pxSheet(W,H),X=CX,G=GR-1-hop,wa=dx/WR+wh;
    if(rl1&&!sit){const o=[];if(!dx&&!live)rail((a,b,c)=>o.push([a,b,c]),CX-rl,CX+rr,GR,0);
      const q=[];if(live||dx){q.length=0;rail((a,b,c)=>q.push([a-dx,b,c]),CX-rl+dx,CX+rr+dx,GR,live)}S.part(dx||live?q:o,0)}
    const at=(a,b)=>[X+a,G+b];
    // the lower jaw: frame, scoop and teeth, all one casting
    const wheel=(cx,cy,far)=>{const o=[],r=far?WR-.6:WR;for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const d=Math.hypot(i,j);if(d>r+.35)continue;const l=(-i-j*1.3)/r,a=(((Math.atan2(j,i)-wa)/TAU*5)%1+1)%1;let c;if(d>r-1.7)c=C.iron[far?(l>.4?1:0):l>.5?3:l>-.5?2:1];else if(d<2)c=far?C.iron[1]:C.gold[l>0?3:1];else c=Math.abs(a-.5)<.16+.5/d*.4?C.iron[far?1:2]:far?'#1f1f3c':'#2a1c3a';o.push([X+cx+i,G+cy+j,c])}B.part(o,1)};
    for(const s of[-9,13])wheel(s,-WR-1.4,1);
    // inside of the mouth
    const TT=pxSheet(W,H),hinge=at(19,-15);
    poly(B,[at(-23,-13),at(18,-13),at(20,-19),...[at(-26,-20-Math.sin(jaw*D)*30)]],(a,b)=>glow&&b>G-20?'#8a1a2c':C.mouth,0);
    if(tongue){const o=[],n=20+tongue*7;let tx=X-2,ty=G-15;for(let i=0;i<n;i++){const u=i/n,w=2.7-(u>.8?(u-.8)*7:0);tx-=1;ty+=-(.18)+(tongue>0?Math.sin(i*.5-wob)*u*.7-.12*u:.2);for(let j=-w;j<=w;j++)o.push([tx,ty+j,Math.abs(j)<.6&&u<.8?C.tongue[1]:C.tongue[j<-w*.3?3:j<w*.5?2:1]])}B.part(o,1)}
    poly(B,[at(-28,-19),at(-21,-15),at(19,-15),at(21,-8),at(-19,-7),at(-25,-10)],(a,b)=>{const l=(G-8-b)/8;return C.jawc[a<X-23&&b<G-11?3:b<G-13.4?3:l>.35?2:1]},1);
    for(let i=0;i<7;i++){const a=-24+i*6,o=[],l=i?6:8;for(let j=0;j<l;j++)for(let q=-2.6+j*2.6/l;q<=2.6-j*2.6/l;q++)o.push([X+a+q+(i?0:-.6),G-15-j-(i?0:1.4),C.tooth[q<0?2:q<1?1:0]]);B.part(o,1)}
    for(const a of[-16,-2,12])B.part([[X+a,G-11,C.iron[3]],[X+a+1,G-11,C.iron[0]],[X+a,G-10,C.iron[0]]]);
    // passengers, then the tub in front of them
    if(ores)for(const i of[1,0,2])lump(TT,i,X+[-13,1,14][i]+ox[i],G-44-oh[i]-tub+[0,-2,1][i],of[i],oh[i]*(i-1)*3);
    // the brake. It has never been used, so it is still beautiful
    {const b=at(22,-22-tub),t=[b[0]+Math.sin(lever*D)*26,b[1]-Math.cos(lever*D)*26];TT.limb(b,t,2.6,2.2,C.iron,1).blob([[t[0],t[1]-1,3,3,C.gold]],1)}
    const y0=G-41-tub,sh=[[X-26,y0+3],[X+24,y0+3],[X+19,G-18-tub],[X-22,G-18-tub]];
    for(let i=0;i<7;i++){const a=-20+i*6-(i?0:1),o=[],l=i?7:9;for(let j=0;j<l;j++)for(let q=-2.7+j*2.7/l;q<=2.7-j*2.7/l;q++)o.push([X+a+q,G-18-tub+j,C.tooth[q<0?2:q<1?1:0]]);TT.part(o,1)}
    poly(TT,sh,(a,b)=>{const u=a-X,v=b-y0,rib=u>-1&&u<2&&false,rust=fxRand((u>>1)+60+(v>>1)*41,3);
      if(v>20)return C.iron[u<-18?3:(u+60)%6<1?1:2]; // the iron lip the teeth sit in
      {const q=u+20,f=Math.max(6-q*.62,q>5&&q<13?7.6-(q-5)*.8:0,q>11&&q<23?6.4-(q-11)*.5:0)-(v>18?0:0);if(q>=0&&20-v<f)return C.gold[20-v>f-1.3?1:q<8?3:2]}
      if(rust>.965||v>17.4&&rust>.8||v<5&&rust>.86)return C.iron[v<8?2:1];
      const l=1.05-v*.045-(u+26)*.012;return C.red[l>.86?3:l>.28?2:1]},1);
    for(const a of[-22,18]){poly(TT,[[X+a+(a<0?-1:1),y0+3],[X+a+3+(a<0?-1:1),y0+3],[X+a+3+(a<0?1:-1.6),G-20-tub],[X+a+(a<0?1:-1.6),G-20-tub]],q=>C.iron[q<X+a+1?3:q<X+a+2?2:1],0);for(let j=6;j<20;j+=6)TT.part([[X+a+1,y0+j,C.iron[3]],[X+a+2,y0+j+1,C.iron[0]]])}
    // rim
    poly(TT,[[X-29,y0],[X+26,y0],[X+25,y0+4],[X-28,y0+4]],(a,b)=>b<y0+1?C.iron[3]:b<y0+3?C.iron[a<X-10?3:2]:C.iron[1],1);for(let i=-24;i<25;i+=8)TT.part([[X+i,y0+2,C.iron[0]],[X+i,y0+1,'#ffffff']]);
    // number one (it gave itself the number), the eyes and the lids. While the tub is nearly level they go on after it is turned, so their pixels stay whole
    const face=(T,mx,my)=>{const X=mx,y0=my;{const o=[];for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)if(i*i+j*j<36)o.push([X+10+i,y0+13+j,i*i+j*j>25?C.cream[1]:C.cream[2]]);T.part(o,0).map(['.kk.','kkk.','.kk.','.kk.','.kk.','kkkk'],{k:C.red[0]},X+8,y0+10)}
    T.map(EYES[eyes],{k:C.ink,w:'#ffffff'},Z(X-20),Z(y0+6));
    // two iron lids; they say most of it
    {const b={angry:[1.6,.4],wide:[-2,-.12],hurt:[-1,-.3],joy:[-1,-.2],shut:[2,.06],back:[-1,-.25],dizzy:[-.6,-.3]}[eyes]||[-.8,.12];for(const s of[0,1]){const o=[];for(let i=-4;i<=4;i++)for(let j=0;j<3;j++)if(j||Math.abs(i)<4)o.push([X-16.6+s*7.6+i,y0+3+b[0]+j+i*(s?-1:1)*b[1],C.iron[j?(i<1?2:1):3]]);T.part(o,1)}}};
    if(jaw>13)face(TT,X,y0);
    turn(B,TT,jaw,hinge[0],hinge[1]);
    if(jaw<=13){const q=jaw*D,c=Math.cos(q),n=Math.sin(q),r=(u,v)=>[hinge[0]+(u-hinge[0])*c-(v-hinge[1])*n,hinge[1]+(u-hinge[0])*n+(v-hinge[1])*c],e=r(X-14,y0+10);face(B,Z(e[0])+14,Z(e[1])-10)}
    for(const s of[-13,9])wheel(s,-WR,0);
    if(tilt||sit)turn(S,B,tilt,p.px===undefined?X:X+p.px,GR-1);else{const o=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(B.g[y][x])o.push([x,y,B.g[y][x]]);onto(S,o)}
    return S.done();
  }
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&typeof b[0]==='number'?b.map((v,i)=>mix(a[i],v,u)):b;
  const Z3=['zzz','zzz','zzz'],W3=['wow','wow','wow'],B0={dx:0,rise:0,tilt:0,px:0,jaw:0,hop:0,tub:0,eyes:'eager',tongue:0,oh:[0,0,0],ox:[0,0,0],of:Z3,lever:8,rl:31,rr:31,live:0,rail:1,ores:1,glow:0,sit:0,wob:0,wh:0,lp:null,flat:null},SNAP='eyes of live rail ores glow sit wob px lp flat'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // the loop: its lowest point in the world, its size. a = how far round (0 at the bottom, 90 = up the left side)
  const LX=-44,LR=35,round=a=>({dx:LX-Math.sin(a*D)*LR,rise:LR-Math.cos(a*D)*LR,tilt:a,sit:1,rail:0});
  const M=MONSTERS.minecart={draw,w:W,h:H,x:CX,g:GR,land:25,gone:58,moves:{
    // first only the rails, clack clack clack. Then it, much too fast, and the end of the rails. Everybody on board flies up
    arrive:track([[k=>({dx:130,rail:0,flat:[60-k*13,120]}),8],[(k,u)=>({dx:130-150*u,rail:0,flat:[-58,120],jaw:12,tongue:1,wob:k*1.7,eyes:'joy',lever:26,tub:k%2,oh:[k%2*2,(k+1)%2*2,k%2*2]}),7],[k=>({dx:-22-k*2,rail:0,flat:[-58,120-k*22],tilt:-13+k*2,px:-16,jaw:3,eyes:'wide',oh:[9+k*4,14+k*5,10+k*4],ox:[-3-k,-4-k,-3],of:W3,lever:-26}),3,1],[{rl:29,rr:34,dx:-28,tilt:-4,px:-16,jaw:0,eyes:'wide',oh:[20,27,19],ox:[-6,-5,-4],of:W3,lever:-20},3,2],[{dx:-26,eyes:'shut',tub:-1,oh:[-2,-3,-2],of:W3,lever:14,jaw:0},2,2,'in'],[{dx:-26,eyes:'eager',tub:1,oh:[1,2,1],of:['look','wow','look'],lever:4},4,2],[(k,u)=>({dx:-26+26*u*u*(3-2*u),live:1,eyes:'eager',of:k<5?['zzz','look','zzz']:Z3,tongue:0,tub:k%3<1?1:0}),10],[{},3,1]]),
    // it cannot stand still: a little back, a little forward. At the end of the rail is a bump, and the bump wakes everybody
    idle:track([[k=>({tub:k%4<2?1:0,jaw:k%4<2?0:2,lever:8+(k%4<2?2:-1),oh:[k%8<4?0:1,k%8<4?1:0,0]}),12],[(k,u)=>({dx:7*Math.sin(u*Math.PI/2),live:1,eyes:'eager',jaw:3,tub:k%2,lever:4}),6],[{dx:7,eyes:'joy',jaw:9,tongue:1,wob:1},3,1],[k=>({dx:7,eyes:'joy',jaw:9,tongue:1,wob:1+k*1.2,tub:k%2}),5],[(k,u)=>({dx:7-14*u**1.2,live:1,eyes:'joy',jaw:9,tongue:1,wob:7+k*1.2,lever:16}),7],[{dx:-8,tilt:0,px:-16,eyes:'wide',jaw:8,oh:[6,9,7],of:W3,lever:-6},1],[{dx:-8,tilt:-2,px:-16,eyes:'wide',jaw:7,oh:[9,13,10],of:W3,lever:-12},1],[{dx:-8,tilt:-2,px:-16,eyes:'shut',jaw:6,oh:[9,12,9],of:W3,lever:2},2,1],[{dx:-8,tilt:0,px:-16,eyes:'shut',jaw:6,oh:[5,7,5],of:W3,lever:4},1],[{dx:-8,eyes:'shut',jaw:3,oh:[1,2,1],of:W3,lever:8},1],[{dx:-7,eyes:'back',tub:-1,oh:[0,0,0],of:W3,lever:12},3,2],[{dx:-7,eyes:'back',of:['look','look','wow']},9,2],[{dx:-7,eyes:'back',of:['zzz','look','zzz']},6,1],[{dx:-7,eyes:'eager',of:Z3},5,1],[(k,u)=>({dx:-7+7*u,live:1,tub:k%2}),6]]),
    // a run-up, the rails go ahead and make a loop, and it goes round with its mouth open. The passengers get off at the top
    attack:track([[{dx:5,eyes:'angry',jaw:2,tilt:2,px:12,lever:-6},3,2],[k=>({dx:12+(k%2),eyes:'angry',jaw:5,tilt:9,px:12,tub:k%2?1:0,lever:-16,live:0,wh:-k*1.1,oh:[k%2,1-k%2,k%2],of:k>3?W3:Z3,rl:43,lp:[0,Math.min(1,k/6)]}),8,2],
      [{dx:-14,eyes:'angry',jaw:14,tongue:1,wob:1,tilt:-2,lever:30,of:W3,rail:0,lp:[0,1]},1],[{...round(0),jaw:18,tongue:1,wob:2,eyes:'angry',lever:30,of:W3,lp:[0,1]},1],...[40,78,114,150,186,222,258,300,340].map((a,i)=>[{...round(a),jaw:a>90?24:18,tongue:1,wob:3+i*1.4,eyes:a>90&&a<280?'joy':'angry',lever:30,of:W3,ores:a<110?1:0,oh:a>60?[4,6,4]:[1,2,1],lp:[Math.max(0,(a-150)/360),1]},1]),
      [{dx:-62,rail:0,jaw:34,tilt:-2,px:12,eyes:'angry',lever:30,ores:0,lp:[.6,1]},1],[{dx:-73,rail:0,jaw:38,eyes:'angry',lever:26,ores:0,lp:[.8,1]},1],[{dx:-77,rail:1,jaw:0,tilt:-7,px:-16,eyes:'shut',lever:-20,ores:0},1],[k=>({dx:-76+k,jaw:k%2*3,tilt:-3+k,px:-16,eyes:'joy',lever:4,ores:0}),5,1],
      [(k,u)=>({dx:-71+71*(u<.5?2*u*u:1-2*(1-u)**2),live:1,ores:k>8?1:0,of:W3,oh:k>8?[Math.max(0,14-(k-9)*7),Math.max(0,20-(k-9)*7),Math.max(0,10-(k-9)*7)]:[0,0,0],eyes:k<7?'joy':'eager',jaw:k<7?5:0,tub:k%2,lever:-4}),12],[{of:['look','wow','look'],tub:-1},3,1],[{of:['zzz','look','zzz']},3,2],[{},2]]),
    hurt:track([[{dx:7,tilt:17,px:14,jaw:20,eyes:'hurt',oh:[8,12,9],ox:[-4,-5,-6],of:W3,lever:40,tongue:.3,wob:2},2],[{dx:11,tilt:10,px:14,jaw:12,eyes:'hurt',oh:[12,17,12],ox:[-7,-8,-9],of:W3,lever:26,tongue:.3,wob:4},4,2],[{dx:7,tilt:-3,px:-14,jaw:0,eyes:'shut',tub:-1,oh:[1,2,1],of:W3,lever:-10,live:0},3,2],[{dx:2,eyes:'eager',of:['look','wow','look']},2,1]]),
    // all wheels in reverse, and gone. It forgot something
    escape:track([[{dx:7,tilt:17,px:14,jaw:20,eyes:'hurt',oh:[8,12,9],ox:[-4,-5,-6],of:W3,lever:40,tongue:.3,wob:2},3],[{dx:11,tilt:6,px:14,jaw:10,eyes:'dizzy',oh:[2,3,2],of:W3,lever:20},4,2],[k=>({dx:11,eyes:'dizzy',jaw:5+(k%4<2?3:0),tongue:.4,wob:k,tilt:0,tub:k%4<2?1:0,of:['look','wow','look'],lever:10-k*3}),8,2],
      [{dx:8,eyes:'wide',jaw:6,of:['look','look','look']},4,2],[k=>({dx:7,eyes:'back',jaw:2,tilt:-6,px:-16,tub:k%2,wh:k*1.6,lever:-26,of:['look','wow','look']}),6,2],
      [(k,u)=>({dx:14+k*22,live:1,eyes:'back',jaw:9,tilt:-3,px:-16,ores:0,lever:-34,tongue:0,rr:36}),9],[{dx:230,ores:0},2]]),
  },
  // the rails of the loop, behind everything
  under(p,q,mx,G){if(q.flat)rail(p,146+q.flat[0],146+q.flat[1],G+2,q.flat[0]>-58);if(!q.lp)return;const X0=146+LX,YC=G-LR+1,[a,b]=q.lp,o=(x,y,c)=>p(x,y,c),fl=Math.min(1,b*1.6);rail(o,X0+46-110*fl,mx+34,G+2,0);
    for(let u=a;u<=b;u+=.0016){const t=u*TAU,s=Math.sin(t),c=Math.cos(t),X=X0-s*LR,Y=YC+c*LR,side=u<.06?-(u*60):u>.94?(1-u)*60:0;for(const[r,k]of[[-2,'#241d40'],[-1,C.iron[3]],[0,C.iron[2]],[1,C.iron[1]],[2,'#241d40']])p(X-s*r+side,Y+c*r,k)}
    for(let i=1;i<24;i++){const u=i/24;if(u<a||u>b||i<2||i>22)continue;const t=u*TAU,s=Math.sin(t),c=Math.cos(t);for(let r=2;r<7;r++)for(let w=-2;w<=2;w++)p(X0-s*(LR+r)+c*w,YC+c*(LR+r)+s*w,r===6?C.wood[0]:w<0?C.wood[3]:w<1?C.wood[2]:C.wood[1])}},
  fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,pose=(m,t)=>{const l=M.moves[m];return(l[Math.max(0,Math.min(t,l.length-1))]||l[0])[0]};
      // sparks from a wheel: hot short lines, thrown one way
      const SP=['#c2481c','#ff9a2e','#ffe27a','#ffffff'],sparks=(X,Y,dir,n,s)=>{for(let i=0;i<n;i++){const u=((k*.21+fxRand(i,s))%1),v=9+fxRand(i,s+1)*20,a=-.15-fxRand(i,s+2)*.8,l=3*(1-u)+1;for(let q=0;q<l;q++){const d=u*v+q;p(X+dir*Math.cos(a)*d,Math.min(G+2,Y+Math.sin(a)*d+u*u*9),SP[Math.max(0,3-Z(u*3.4))])}}};
      const zed=(X,Y,s,c)=>{for(let i=0;i<s;i++){p(X+i,Y,c);p(X+i,Y+s-1,c);p(X+s-1-i,Y+i,c)}};
      const single=(i,X,Y,f,a,w)=>{const T1=pxSheet(34,34);if(w!==undefined)legs(T1,17,17,w);lump(T1,i,17,17,f,a);paste(p,T1,Z(X),Z(Y))};
      const speed=(X,n)=>{for(let i=0;i<n;i++){const y=G-6-i*8-(k*3+i*5)%6;for(let q=0;q<14+i%3*5;q++)if(q%6<5)p(X+q+(i*13+k*9)%24,y,q<5?'#ffffff':'#cbb6de')}};
      if(mv==='arrive'){for(let i=0;i<14;i++){const t=i*.52;puff(p,k-t-1,x+120-i*10,G+2,2.6,FX_C.snow,i)}if(k>=7&&k<15)speed(x+pose(mv,k).dx+30,5);if(k>=14&&k<20){sparks(x+pose(mv,k).dx-16,G,-1,14,3);sparks(x+pose(mv,k).dx+6,G,-1,10,7)}puff(p,k-14,x-44,G,9);puff(p,k-14,x-54,G,7,FX_C.snow,3);puff(p,k-20,x-38,G,6);puff(p,k-20,x-14,G,6,FX_C.snow,5)}
      if(mv==='idle'){const t=k%M.moves.idle.length;if(t<33||t>60){const z=[[-13,0],[14,9]];for(const[a,s]of z){const u=((k+s)%18)/18;zed(x+a+4+u*7+Math.sin(u*6)*2,G-54-u*15,u<.4?3:4,u>.75?'#a79bd0':'#ffffff')}}if(t>=33&&t<38){sparks(x-22,G,-1,7,4)}if(t===33||t===34)star(p,t-33,x-26,G-2,5,FX_C.gold)}
      if(mv==='attack'){if(k>=3&&k<11){sparks(x+pose(mv,k).dx+14,G,1,14,5);puff(p,(k-3)%5,x+38,G,6,FX_C.snow,k>>2)}for(let i=0;i<9;i++)puff(p,k-4-i*.6,x-20-i*13,G+2,3,FX_C.snow,i);
        if(k>=11&&k<14)speed(x+pose(mv,k).dx+32,5);puff(p,k-12,x+8,G,9);puff(p,k-13,x-24,G,8,FX_C.snow,4);
        if(k>12&&k<24){const q=pose(mv,k),a=q.tilt;if(q.sit)for(let j=1;j<8;j++){const t=(a-j*7)*D;if(a-j*7>0)for(const r of[LR-12,LR-22,LR-30])if((j+r+k)%3)p(x+LX-Math.sin(t)*r,G-LR+Math.cos(t)*r,j<4?'#ffffff':'#cbb6de')}}
        // three lumps of ore, in the air, thinking
        const t=k-16;if(t>=0&&k<41){for(let i=0;i<3;i++){const x0=x+LX+[-10,2,13][i],y0=G-LR*2+30,land=[7,8,8][i],X1=x0+[-8,4,14][i];if(t<=land){const u=t/land;single(i,x0+(X1-x0)*u,y0+(G-6-y0)*u*u,'wow',u*90*(i-1))}
            else{const w=t-land,go=3+i;if(w<go)single(i,X1,G-6+(w<2?1:0),'look',0);else{const v=Math.min(1,(w-go)/(23-land-go)),bx=X1+(x+pose(mv,39).dx+[-13,1,14][i]-X1)*v,up=Math.max(0,(v-.6)/.4);if(k<39)single(i,bx,G-9-(up?0:Math.abs(Math.sin(w*1.3))*4)-up*(2-up)*(48+[8,14,7][i]),'wow',0,up?undefined:w)}}puff(p,t-land,X1,G,5,FX_C.snow,i)}}
        star(p,k-25,hx+46,G-22,14,FX_C.gold);bits(p,k-25,hx+46,G-20,26,SP,{sp:3.8,up:2,seed:3});ring(p,k-25,hx+46,G+1,8,30,FX_C.snow,.25,7);puff(p,k-25,hx+40,G,10);puff(p,k-25,hx+62,G,8,FX_C.snow,6);if(k>=25&&k<28)sparks(x-86,G,-1,12,9)}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-14,G-26,16,SP,{sp:3,seed:2});puff(p,k-1,x+20,G,7);if(mv==='hurt')puff(p,k-6,x-8,G,6)}
      if(mv==='stun'&&k>3&&k<20)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x+10+Math.cos(a)*20,G-66+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){bits(p,k,x-14,G-26,16,SP,{sp:3,seed:2});puff(p,k-3,x+4,G,7);if(k>=19&&k<25)sparks(x-4,G,-1,14,5),sparks(x+16,G,-1,14,8);if(k>=25&&k<34){speed(x+pose(mv,k).dx-46,5);for(let i=0;i<3;i++)puff(p,k-25-i,x+20+i*22,G,8,FX_C.snow,i)}
        const t=k-25;if(t>=0)for(let i=0;i<3;i++){const X=x+7+[-13,1,14][i],y0=G-44+[0,-2,1][i],w=t-4-i*.7;if(w<0)single(i,X,y0-Math.min(2,t),'wow',0);else if(w<6)single(i,X+(i-1)*w*.8,Math.min(G-6,y0+w*w*1.5),'wow',0);else{const v=w-6,go=5+(2-i)*3,X2=X+(i-1)*4.8;if(v<go)single(i,X2,G-6+(v<1?1:0),i===1&&v>4?'wow':'look',0);else{const d=v-go;single(i,X2+d*(3.2+d*.12),G-10-Math.abs(Math.sin(d*.9))*5,'wow',0,d)}}puff(p,w-5,X+(i-1)*4,G,5,FX_C.snow,i)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[5][0],dx:h[5][0].dx-4},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
