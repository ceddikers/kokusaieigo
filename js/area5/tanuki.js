'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Teapot tanuki: long ago a young tanuki turned itself into an iron tea kettle, and it has never quite got all the way back. It goes on
// practising. Something is always wrong: the tail, the belly, or both. Once, though, it earned its rice by walking a rope, and that it can do.
{
  const W=136,H=104,X0=68,G0=86,R=Math.round,PI=Math.PI,sheet=(w=W,h=H)=>pxSheet(w,h);
  const C={
    iron:['#20284a','#3d5479','#6a8dab','#bfe2e6'],copper:['#6e2a2c','#b3543a','#ee945a','#ffdca6'],grip:['#6b3c22','#b07a3a','#e2b566','#fbe6a8'],
    fur:['#58455f','#94798a','#c9ab9f','#f1dfc6'],dark:['#1f1630','#382a48','#544060','#7d6684'],cream:['#b99c98','#e8d2b8','#fff3dc','#ffffff'],leaf:['#1c5c3c','#36953f','#7ad04a','#d3f58c'],
    stone:['#474a70','#74789c','#a5a9c6','#dcdfee'],snow:['#8f9ad0','#c6cdf0','#eef0ff','#ffffff'],hair:['#14122c','#25244a','#3e4276','#6c74ae'],red:['#7c1f35','#c2353f','#ee5f50','#ffa88a'],blue:['#1c2f78','#2f5bb8','#5a93e6','#a9d2ff'],boot:['#3a2030','#69402f','#99663e','#cc9a5e'],
    smoke:['#86a9b8','#bfdcd0','#ecf8e4','#ffffff'],tea:['#2f6a3a','#6fae3c','#bfe45c','#f6ffbe'],steel:['#4a4f7c','#8790ba','#d0d8ee','#ffffff'],ink:'#140c1e'};
  // one eye; the other is the same, or its mirror picture
  const EYES={open:[['.www.','wkkww','wkkww','.www.']],wide:[['.www.','wwwww','wkkww','wkkww','.www.']],shut:[['.....','c...c','.ccc.']],squint:[['cc...','..cc.','cc...'],1],look:[['.www.','wwwkk','wwwkk','.www.']],up:[['.wkkw','wwkkw','wwwww','.www.']],down:[['ccccc','wwwww','wkkww','.kk..']],smug:[['ccccc','wkkww','.www.']],
    hurt:[['c...c','.c.c.','..c..','.c.c.','c...c']],spin:[['.www.','wkkkw','wkwkw','wwwkw','.kkw.']],happy:[['.ccc.','c...c','c...c']]};
  const eyesOn=(T,x,y,e,gap=12)=>{const[m,mir]=EYES[e]||EYES.open,o=y-R(m.length/2)+(m.length>4?1:0);T.map(m,K,x-R(gap/2)-3,o,0).map(mir?m.map(r=>[...r].reverse().join('')):m,K,x+R(gap/2)-2,o,0)};
  const MOUTH={shut:['k.k.k','.k.k.'],smile:['k.....k','.kkkkk.'],o:['.kk.','kmmk','kmmk','.kk.'],grin:['kkkkkkk','kwwwwwk','.kkkkk.'],yell:['.kkkkk.','kmmmmmk','kmtttmk','.kkkkk.'],wavy:['.k..k.','k.kk.k'],pout:['.kk.','k..k']};
  const K={k:C.ink,w:'#ffffff',c:C.cream[2],m:'#5e1430',t:'#f0707f'};
  const span=O=>{let x0=1e9,x1=-1,y0=1e9,y1=-1;for(let y=0;y<O.H;y++){const r=O.g[y];for(let x=0;x<O.W;x++)if(r[x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}return[x0,y0,x1,y1]};
  // sheet O turned by a degrees round its own spot (ox,oy), which comes down on (x,y); sx,sy squash it
  const put=(T,O,a,ox,oy,x,y,sep=1,sx=1,sy=1)=>{const q=span(O);if(q[2]<0)return T;const r=a*PI/180,c=Math.cos(r),s=Math.sin(r);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const u of[q[0]-ox,q[2]-ox])for(const v of[q[1]-oy,q[3]-oy]){const A=u*sx*c-v*sy*s,B=u*sx*s+v*sy*c;a0=Math.min(a0,A);a1=Math.max(a1,A);b0=Math.min(b0,B);b1=Math.max(b1,B)}
    const out=[];x=R(x);y=R(y);for(let j=Math.floor(b0)-1;j<=b1+1;j++)for(let i=Math.floor(a0)-1;i<=a1+1;i++){const u=R(ox+(i*c+j*s)/sx),v=R(oy+(-i*s+j*c)/sy),p=O.g[v]&&O.g[v][u];if(p)out.push([x+i,y+j,p])}return T.part(out,sep)};

  // ---- the kettle: neck, a shoulder covered in iron nails, a brim round the middle, a round bottom. (cx,by) = the middle of its bottom
  const half=j=>j<2?10:j<13?10+10.6*Math.sqrt(1-((13-j)/11.6)**2):j<15?23:19.8*Math.sqrt(1-((j-15)/15.6)**2);
  const POT=(()=>{const o=[];for(let j=0;j<=26;j++){const h=half(j);for(let i=-Math.floor(h);i<=h;i++){const u=i/(h+.4),v=(j-12)/15,z=Math.sqrt(Math.max(0,1-u*u*.86-v*v*.5)),l=-.5*u-.62*v+.5*z;let t=l>.82?3:l>.3?2:l>-.16?1:0;
      if(j===0)t=Math.min(3,t+1);if(j===1)t=0;if(j===13)t=u<.1?3:u<.7?2:1;if(j===14)t=u<-.3?1:0;if(j===15)t=0;
      if(j>3&&j<12){const row=j%4,off=(Math.floor(j/4)%2)*2+(i<0?-i:i)%4;if(row===1&&off%4===0)t=Math.min(3,t+1);if(row===2&&off%4===0)t=Math.max(0,t-1)}
      if(j===26)t=0;o.push([i,j-26,C.iron[t]])}}return o})();
  const pot=(T,cx,by,sep=1)=>T.part(POT.map(([a,b,c])=>[cx+a,by+b,c]),sep);
  const lid=(T,cx,y,a=0)=>{const O=sheet(40,30),o=[];for(let j=-4;j<=1;j++){const h=j>=0?11:9.6*Math.sqrt(1-((j)/5)**2);for(let i=-Math.floor(h);i<=h;i++){const u=i/h;o.push([20+i,18+j,C.copper[j===1?(u<0?1:0):j===0?(u<.2?3:2):u<-.45?3:u<.25?2:1]])}}O.part(o,0).blob([[20,12.5,2.8,2.4,C.copper]],1);put(T,O,a,20,18,cx,y)};
  const handle=(T,cx,y,a=0,hw=1)=>{const P=[];for(let i=0;i<=14;i++){const q=PI-PI*i/14;P.push([cx+Math.cos(q)*15.5*hw+a*Math.sin(q),y-Math.pow(Math.sin(q),.8)*17])}for(let i=0;i<14;i++)T.limb(P[i],P[i+1],i>4&&i<9?4.6:3.2,i>4&&i<9?4.6:3.2,i>4&&i<9?C.grip:C.iron,i===0||i===5);
    for(const i of[5,7,9])T.part([[P[i][0],P[i][1]-1.6,C.grip[0]],[P[i][0],P[i][1]-.4,C.grip[0]],[P[i][0],P[i][1]+1,C.grip[0]]])};
  const spout=(T,cx,by)=>{T.limb([cx-16,by-13],[cx-26,by-19],8.6,6,C.iron,1).limb([cx-26,by-19],[cx-29,by-25],6,4.4,C.iron,0).part([[cx-31,by-27,C.iron[3]],[cx-30,by-27,C.iron[2]],[cx-29,by-27,C.iron[2]],[cx-28,by-27,C.iron[1]],[cx-27,by-27,C.iron[1]]])};
  // ---- the animal in it
  const tail=(T,x,y,a,curl,n=11,fat=1)=>{const L=[];let X=x,Y=y,q=a;for(let i=0;i<n;i++){const t=i/10,r=(2.8+Math.sin(Math.min(1,t*1.1)*2.6)*5.4)*fat;L.push([X,Y,r,r,i>8?C.dark:Math.floor(i/2)%2?C.dark:C.fur,i*.7]);X+=Math.cos(q*PI/180)*3.5;Y+=Math.sin(q*PI/180)*3.5;q+=curl}T.blob(L,1);return[X,Y]};
  const leafOn=(T,x,y,a=0)=>{const O=sheet(28,20),o=[];['.....ll.....','..lLLLLl....','.LLHHLLLLl..','sLLLLmmmmmLs','.dLLLLLLLd..','..ddLLLd....','.....dd.....'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')o.push([8+i,6+j,{l:C.leaf[2],L:C.leaf[1],H:C.leaf[3],m:C.leaf[0],d:C.leaf[0],s:C.leaf[0]}[c]])}));O.part(o,0).part([[20,8,C.leaf[0]],[21,8,C.leaf[1]],[22,7,C.leaf[1]]]);put(T,O,a,14,12,x,y)};
  function head(T,hx,hy,p){ // hx,hy: the middle of the face
    const{eyes='open',mouth='shut',ht=0,leaf=1,la=0,ll=0,ear=0,puff=0,sweat=0}=p,O=sheet(64,60),x=33,y=34;
    for(const[a,s]of[[-7,-1],[8,1]])O.blob([[x+a+ear*s,y-8.5+ear,4.6,4.6,C.fur]],1).blob([[x+a+ear*s,y-8+ear,2.6,2.8,C.dark]],0);
    for(const[a,b,g]of[[-10,5,168],[-9,8,150],[11,5,12],[10,8,32]])O.shard(x+a,y+b,7+puff,5.4,g,C.fur,0);
    O.blob([[x,y-1,12.4,9.4,C.fur],[x-6-puff*.6,y+4.5,7+puff,5.4+puff*.4,C.fur,1],[x+7+puff*.6,y+4.5,7+puff,5.4+puff*.4,C.fur,1]],1,(a,b,t)=>{const u=a-x,v=b-y;if(Math.abs(u+1.5)<1.6+Math.max(0,-v-4)*.5&&v<0)return C.cream[Math.min(3,t+1)];
      if(((u+7.6)/5.2)**2+((v-1.2-(u+7)*-.25)/4.6)**2<1||((u-5.6)/5.4)**2+((v-1.2-(u-5.6)*.25)/4.6)**2<1)return C.dark[t>1?1:0];return null});
    O.blob([[x-3,y+5.4,5.6+puff*.6,3.8+puff*.3,C.cream]],0);
    O.map(['.kkk.','kHkkk','.kkk.'],{k:C.ink,H:'#a79bd0'},x-6,y+2);eyesOn(O,x-1,y+1,eyes);
    const m=MOUTH[mouth];O.map(m,K,x-3-R(m[0].length/2),y+6);
    if(sweat)O.map(['.b.','bwb','bbb'],{b:'#6fc8ff',w:'#ffffff'},x+11,y-9+sweat);
    if(leaf)leafOn(O,x-1,y-11-ll,la);
    put(T,O,ht,x,y+6,hx,hy+6)}
  const paw=(T,a,b,w=6,far)=>{const r=far?C.dark:C.fur;T.limb(a,b,w+.6,w-.8,r,1).blob([[b[0]-.6,b[1],3.6,2.8,far?[C.dark[0],C.dark[0],C.dark[1],C.dark[2]]:C.dark]],1)};

  // a cloud with curls in it, the green of powdered tea. u: 0 nothing, 1 all of it, up to 2: coming apart
  const LOBE=[[0,-22,15,.3],[-18,-14,12,.3],[18,-15,12,.6],[-11,-35,12,.6],[11,-37,12,.9],[-22,-3,9,.3],[21,-4,9,.3],[0,-6,13,.2],[0,-48,9,.9],[-20,-27,9,.6],[21,-28,9,.9]];
  const smoke=(T,cx,by,u,seed=0)=>{const out=Math.max(0,u-1),L=[],curl=[];LOBE.forEach(([a,b,r,t],i)=>{if(u<t)return;const k=fxRand(i,seed+3),far=Math.max(0,out-.66)*2.6,rr=r*(1-far*(.25+k*.3))*(u<t+.12&&u<1?.7:1);const x=cx+a*(.95+far*.5),y=by+b-far*(6+k*9);
    L.push([x,y,rr,rr*.92,C.smoke,k*4]);if(rr>7&&i%4!==2)curl.push([x,y,i%2?1:-1])});
    if(!L.length)return;const Q=sheet();Q.blob(L,0,out?(p,q,t,u,v)=>u*.7+v*.75>.75-out*1.6?'x':null:null);if(out<.5)for(const[x,y,s]of curl)Q.part([[-4,1],[-4,0],[-4,-1],[-3,-2],[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-2],[3,-1],[3,0],[2,1],[1,2],[0,1],[-1,0]].map(([p,q])=>[x+p*s,y+q,C.smoke[q<-1?1:0]]),0);
    const o=[];Q.g.forEach((r,y)=>r.forEach((c,x)=>{if(c&&c!=='x')o.push([x,y,c])}));T.part(o,1)};

  // ---- what it turns into. (X,G): the ground under it
  function lantern(S,X,G,p){
    tail(S,X+9,G-9,-20+(p.wag||0),-9,11,.95);const st=(u,j)=>C.stone[Math.max(0,Math.min(3,(u<-.5?3:u<.1?2:u<.65?1:0)+j))],row=(y,h,j=0)=>{const o=[];for(let i=-h;i<=h;i++)o.push([X+i,y,(i*7+y*13+400)%23===0?st(i/h,j-1):st(i/h,j)]);return o};
    const b=[];for(let j=0;j<5;j++)b.push(...row(G-1-j,j<3?12:10,j===2||j===4?1:0));S.part(b,1);const c=[];for(let j=0;j<13;j++)c.push(...row(G-6-j,j===6?6:5,j===6?1:0));S.part(c,1);
    const d=[];for(let j=0;j<4;j++)d.push(...row(G-19-j,9+j,j===3?1:0));S.part(d,1);const e=[];for(let j=0;j<13;j++)e.push(...row(G-23-j,9));S.part(e,1);
    const w=[];for(let j=0;j<9;j++)for(let i=-7;i<=6;i++)if(!((j===0||j===8)&&(i===-7||i===6)))w.push([X+i,G-33+j,(p.lit?i+j<-3?'#fff6c0':j>6?'#f7a63a':'#ffd55e':i+j<-2?'#5a5078':'#3a3058')]);S.part(w,1);
    eyesOn(S,X,G-28,p.eyes||'open',8);
    const f=[];for(let j=0;j<8;j++)f.push(...row(G-36-j,R(17-j*1.75),j===0?-1:j===1?1:0));f.push([X-18,G-37,C.stone[3]],[X-18,G-38,C.stone[3]],[X+18,G-37,C.stone[0]],[X+18,G-38,C.stone[1]]);S.part(f,1);
    S.blob([[X,G-46,3.2,3.4,C.stone]],1);const s=[];for(let i=-13;i<=13;i++){const h=R(43-Math.abs(i)*.42);for(let j=0;j<3;j++)s.push([X+i,G-h-j,C.snow[j===2?3:i<4?2:1]])}S.part(s,1).blob([[X,G-49,3.4,2.4,C.snow]],1);
    leafOn(S,X-1,G-51,p.la||0)}
  function student(S,X,G,p){
    tail(S,X+13,G-13,-24+(p.wag||0),-9,11,.9);
    S.part((()=>{const o=[];for(let j=0;j<22;j++){const l=-8,r=14+j*.45+((j>18)?-(j%2):0);for(let i=l;i<=r;i++)o.push([X+i,G-31+j,C.red[i<2?2:i<9?1:0]])}return o})(),1);
    for(const a of[-7,7])S.limb([X+a,G-9],[X+a,G-5],7,6.4,C.blue,1).blob([[X+a-1.4,G-2.6,5.4,3.4,C.boot]],1);
    const O=sheet(60,50);pot(O,30,40);put(S,O,0,30,40,X,G-5,1,.86,.86);const l=[];for(let i=-15;i<=14;i++)for(let j=0;j<4;j++)l.push([X+i,G-29+j+R((i/15)**2*-1),C.red[j===0?3:i<3?2:1]]);S.part(l,1);
    // the brave sword of a hero, or something out of the kitchen
    const hx=X-19,hy=G-20;S.limb([hx,hy],[hx-8,hy-15+(p.swing||0)],2.6,2.4,C.steel,1).blob([[hx-10,hy-18+(p.swing||0),5,4.4,C.steel]],1).blob([[hx-10,hy-19+(p.swing||0),3,2,[C.steel[0],C.steel[0],C.steel[1],C.steel[1]]]],0);S.limb([X-13,G-24],[hx,hy],6,5.4,C.blue,1).blob([[hx,hy,3.2,3.2,C.dark]],1);
    const hy2=G-39,E=[[-9,-9],[9,-9]];for(const[a,b]of E)S.blob([[X+a,hy2+b,4.2,4.2,C.fur]],1).blob([[X+a,hy2+b+.6,2.2,2.4,C.dark]],0);
    S.blob([[X,hy2,14,11.4,C.hair]],1);S.blob([[X-2,hy2+4,11,7.4,[ '#c98a74','#f2bd96','#ffdcb8','#fff0dc']]],1);for(const[a,g]of[[-11,96],[-6,88],[-1,100],[4,84],[9,92]])S.shard(X+a,hy2-6,9,6.4,g,C.hair,0);
    S.map(['.ppp......ppp.','ppkkp....pkkpp','ppkkp....pkkpp','ppkkp....pkkpp','.ppp......ppp.'],{p:'#a5786c',k:C.ink},X-10,hy2+1).map(p.eyes==='look'?['ww','ww']:['w'],{w:'#ffffff'},X-(p.eyes==='look'?7:8),hy2+2).map(p.eyes==='look'?['ww','ww']:['w'],{w:'#ffffff'},X+(p.eyes==='look'?1:0),hy2+2).map(['kkk','.k.'],{k:C.ink},X-5,hy2+5);S.map(p.mouth==='o'?['.k.','kmk','.k.']:p.mouth==='wavy'?['.k.k','k.k.']:['k..k','.kk.'],K,X-5,hy2+8);
    leafOn(S,X,hy2-12,p.la||0)}

  function draw(p){
    const{x=0,form='tanuki',bob=0,sq=0,tilt=0,hd=[0,0],legs=[0,0,0,0],lift=[0,0,0,0],ta=0,tc=0,hin=0,lid:lp=0,lt=0,sit=0,pray=0,puff=0,smoke:sm=0,seed=0,holes=null,fan=0,grip=0,air=0,legIn=0,pv=0}=p,S=sheet(),X=X0+x,G=G0-1;
    if(form==='none'){smoke(S,X,G,sm,seed);return S.done()}
    if(form==='lantern'||form==='student'){(form==='lantern'?lantern:student)(S,X,G,p);if(sm)smoke(S,X,G,sm,seed);return S.done()}
    const B=sheet(),by=G-(form==='pot'||legIn?1:6)+bob,cx=X+3;
    if(form==='pot'){ // the one and only perfect disguise of its life
      if(!p.bare)spout(B,cx,by);handle(B,cx,by-24,grip,p.hw);B.part(Array.from({length:21},(_,i)=>[cx-10+i,by-26,C.ink]),0);if(lp>3){B.part(Array.from({length:19},(_,i)=>[cx-9+i,by-28,C.ink]).concat(Array.from({length:19},(_,i)=>[cx-9+i,by-29,C.ink]),Array.from({length:17},(_,i)=>[cx-8+i,by-30,C.ink])),0);B.map(p.peek===2?['wwk...wwk','wwk...wwk']:['kww...kww','kww...kww'],K,cx-5,by-29)}pot(B,cx,by);lid(B,cx,by-27-lp,lt)
    }else{
      // the four corners of an animal, and which hole each comes out of
      if(p.swap){tail(B,cx-15,by-9,214-ta,10,11);head(B,cx+20+hd[0],by-15+hd[1],p)}else if(!p.noTail){const e=tail(B,cx+15-sit,by-9-(sit?1:0),-34+ta,-10+tc,11,p.bris?1.18:1);if(fan){const f=sheet(60,60),o=[];for(let q=-150;q<=-30;q+=2)for(let r=3;r<=19;r+=.7){const s=Math.floor((q+150)/15);o.push([30+Math.cos(q*PI/180)*r,42+Math.sin(q*PI/180)*r,r<8?C.grip[s%2?1:2]:r>17.6?'#fff3b0':r>12&&r<14.4?'#ffffff':C.red[s%2?1:2]])}f.part(o,0);put(B,f,fan,30,42,e[0]-2,e[1]+2)}}
      const hip=[[-13,-5],[12,-5],[-7,-5],[17,-5]],leg=(i,far)=>{if(legIn>=1)return;const a=[cx+hip[i][0]*.8,by+hip[i][1]],b=[cx+hip[i][0]+legs[i],(air?by+7:G-2)-lift[i]];paw(B,[a[0],a[1]],[b[0],legIn?by+1:b[1]],7,far)};
      leg(2,1);leg(3,1);
      handle(B,cx,by-24,grip);if(lp>2)B.part(Array.from({length:21},(_,i)=>[cx-10+i,by-26,i>2&&i<18?'#c98a2e':C.ink]),0);pot(B,cx,by);if(!p.nolid)lid(B,cx,by-27-lp,lt);else B.part(Array.from({length:19},(_,i)=>[cx-9+i,by-26,C.ink]),0);
      leg(1);if(!pray)leg(0);
      if(p.swap&&p.swap>1)paw(B,[cx-6,by-10],[cx-20,by-6],6);if(hin<3&&!p.swap){const hx=cx-20+hd[0]+hin*7,hy=by-16+hd[1]+hin;B.blob([[cx-15,by-12,7,7,C.fur]],1);head(B,hx,hy,p)}
      if(pray){paw(B,[cx-13,by-8],[cx-25+hd[0]*.5,by-6+(pray>1?-1:0)],6);paw(B,[cx-10,by-5],[cx-24+hd[0]*.5,by-3+(pray>1?-1:0)],6)}
    }
    const px=air?cx:pv?X+pv:X,py=air?by-14:G;put(S,B,tilt,px,py,px,py,0,1+sq*.012,1-sq*.02);
    if(sm)smoke(S,X,G,sm,seed);
    return S.done();
  }
  // ---- moves
  const POOF=(a,b,seed)=>[[{...a,smoke:.4,seed},1],[{...a,smoke:.75,seed},1],[{form:'none',smoke:1,seed},2],[{...b,smoke:1.32,seed},1],[{...b,smoke:1.6,seed},1],[{...b,smoke:1.88,seed},1]];
  const PRAY={hd:[2,-4],bob:1,pray:1,eyes:'squint',mouth:'wavy',ta:7},LAMP={form:'lantern',eyes:'smug'},HERO={form:'student'},SAD={eyes:'down',mouth:'pout',hd:[0,3],ta:-26,tc:5,ear:1,sweat:2};
  const STEP=[[5,-5,-5,5],[1,-1,-1,1],[-5,5,5,-5],[-1,1,1,-1]],LIFT=[[3,0,0,3],[0,2,2,0],[0,3,3,0],[2,0,0,2]];
  const hop=(a,b,h,q)=>[[{...q,dx:a,sq:5},1],[{...q,dx:R(a+(b-a)*.3),rise:R(h*.8),sq:-3,lid:3,tilt:5},1],[{...q,dx:R(a+(b-a)*.65),rise:h,lid:5,tilt:2},1],[{...q,dx:b,rise:2,lid:2,tilt:-4},1],[{...q,dx:b,sq:4},1]];
  const HURT={dx:6,hin:3,sq:-3,lid:8,lt:14,legs:[-4,4,-3,4],bris:1,ta:16,tilt:9},HURT2={dx:9,eyes:'spin',mouth:'wavy',hd:[1,1],ht:8,lid:2,lt:-8,legs:[-3,3,-2,3],bris:1,ta:10,tilt:4,la:12};
  const CLOUD={},cloud=u=>CLOUD[u]||(CLOUD[u]=(()=>{const S=sheet();smoke(S,X0,G0-1,u,7);return S.done()})());
  const M=MONSTERS.tanuki={draw,w:W,h:H,x:X0,g:G0,land:20,gone:64,moves:{
    // somebody's kettle comes sliding over the snow like a curling stone. Out pops a head, where the tail should be. Try again
    arrive:[...Array.from({length:15},(_,i)=>{const u=1-(1-i/14)**2;return[{form:'pot',bare:1,dx:R(92*(1-u)),hw:R(Math.cos(i*(1.25-i*.035)+.55)*20)/20||.1,tilt:i<9?2:0},1]}),[{form:'pot',bare:1,tilt:-7},1],[{form:'pot',bare:1,tilt:3},1],[{form:'pot',bare:1},6],[{form:'pot',bare:1,lid:2,lt:6},1],[{form:'pot',bare:1,lid:1,lt:-5},1],[{form:'pot',bare:1,lid:2,lt:5},1],
      [{swap:1,legIn:1,bob:-2,sq:-3,lid:7,eyes:'happy',mouth:'smile',leaf:0},2],[{swap:1,legIn:1,eyes:'happy',mouth:'smile',leaf:0,ta:6},4],[{swap:1,legIn:1,eyes:'look',mouth:'shut',leaf:0,ta:-6},2],[{swap:1,legIn:1,eyes:'wide',mouth:'o',leaf:0,hd:[1,-1]},5],
      [{form:'pot',bare:1,sq:5},2],[{form:'pot',bare:1,sq:3,lid:2,lt:-6},1],[{sq:-4,lid:9,lt:10,eyes:'wide',mouth:'yell',leaf:0,ta:14,legs:[-2,2,-2,2]},2],[{sq:3,lid:2,eyes:'open',mouth:'smile',leaf:0,ta:-4},2],[{eyes:'up',mouth:'smile',leaf:0,hd:[0,-1]},4],[{eyes:'shut',hd:[0,1]},2],[{},3]],
    // it can be anything it likes! A stone lantern. What is that at the back? Then a hero. Perhaps not
    idle:[[{},4],[{ta:5,eyes:'look',lid:1},4],[{ta:9,eyes:'smug',mouth:'smile',lid:0},5],[PRAY,3],[{...PRAY,pray:2,la:14,ta:10},3],...POOF(PRAY,LAMP,1),[LAMP,2],[{...LAMP,lit:1,wag:4},5],[{...LAMP,lit:1,eyes:'look',wag:9},4],[{...LAMP,lit:1,eyes:'wide',wag:-3},4],...POOF({...LAMP,lit:1,eyes:'wide',wag:-3},HERO,2),
      [HERO,2],[{...HERO,swing:-3,wag:6},5],[{...HERO,eyes:'look',mouth:'o',swing:2},4],[{...HERO,eyes:'look',mouth:'wavy',wag:-6,swing:4},3],...POOF({...HERO,eyes:'look',mouth:'wavy',wag:-6,swing:4},SAD,3),[SAD,5],[{...SAD,hd:[0,4],sweat:4,lid:1},4],[{eyes:'shut',ta:-10,hd:[0,1]},2]],
    // the rope trick: up it hops, off it runs with a fan in its tail, it stops, and the tea does not
    attack:[[{eyes:'smug',mouth:'grin',rope:.4,ta:6},2],[{eyes:'smug',mouth:'grin',rope:1,sq:9,hd:[0,3],ta:-10},4],[{air:1,rise:26,dx:-2,tilt:9,sq:-5,rope:1,eyes:'wide',mouth:'smile',legs:[-3,3,-3,3],ta:-16},1],[{air:1,rise:50,dx:-5,sq:-2,rope:1,eyes:'wide',mouth:'smile',legs:[3,-3,3,-3],ta:-6},1],[{rise:31,on:1,dx:-7,sq:7,rope:1,eyes:'wide',mouth:'grin',fan:14,ta:26,tc:3},1],[{rise:40,on:1,dx:-9,tilt:7,sq:-2,rope:1,eyes:'wide',mouth:'grin',fan:-14,ta:12,tc:3},2],
      ...[-17,-27,-38,-49,-58].map((dx,i)=>[{rise:36+(i%2)*2,on:1,dx,tilt:[-6,5,-7,6,-4][i],rope:1,eyes:'happy',mouth:'grin',fan:i%2?-16:16,ta:i%2?24:12,tc:3,legs:STEP[i%4],lift:LIFT[i%4]},1]),[{rise:35,on:1,dx:-62,tilt:15,rope:1,eyes:'wide',mouth:'o',fan:24,ta:2,tc:3,lid:1,legs:[-5,-4,-5,-4]},1],[{rise:34,on:1,dx:-63,tilt:-16,rope:1,eyes:'wide',mouth:'yell',fan:-30,ta:28,tc:3,lid:9,lt:-20,hd:[2,-4],legs:[-2,0,-2,0]},1],
      [{rise:34,on:1,dx:-64,tilt:-31,rope:1,eyes:'wide',mouth:'yell',fan:-34,ta:36,tc:3,nolid:1,hd:[3,-6],legs:[-2,3,-2,3],lift:[0,3,0,3]},2],[{rise:36,on:1,dx:-64,tilt:-26,rope:1,eyes:'wide',mouth:'yell',fan:-28,ta:32,tc:3,nolid:1,hd:[3,-6],legs:[-2,4,-2,4],lift:[0,4,0,4]},3],[{rise:37,on:1,dx:-63,tilt:4,rope:1,eyes:'happy',mouth:'grin',fan:10,ta:18,tc:3,lid:1},4],[{rise:36,on:1,dx:-63,tilt:14,rope:1,eyes:'wide',mouth:'o',fan:30,ta:2,tc:3,legs:[-4,1,-2,3],lift:[4,0,3,0]},2],[{rise:27,on:1,dx:-62,tilt:-12,sq:6,rope:1,eyes:'wide',mouth:'yell',fan:-30,ta:30,tc:3},1],[{rise:17,on:1,dx:-60,sq:9,rope:1,eyes:'squint',mouth:'wavy',ta:-20},2],
      [{air:1,rise:52,dx:-46,tilt:60,rope:2,eyes:'spin',mouth:'yell',legs:[-3,3,-3,3]},1],[{air:1,rise:60,dx:-31,tilt:160,rope:2,eyes:'spin',mouth:'yell',legs:[3,-3,3,-3]},1],[{air:1,rise:50,dx:-17,tilt:260,rope:3,eyes:'spin',mouth:'yell',legs:[-3,3,-3,3]},1],[{air:1,rise:24,dx:-6,tilt:330,rope:3,eyes:'spin',mouth:'yell',legs:[3,-3,3,-3]},1],[{sq:10,lid:7,lt:12,eyes:'squint',mouth:'wavy',legs:[-5,5,-4,5],ta:18},2],[{sq:-2,lid:3,lt:-8,eyes:'spin',mouth:'smile',ta:8},2],[{sq:2,eyes:'spin',mouth:'smile',ht:-5},3],[{eyes:'shut'},2]],
    // bonggg. It takes a while to stop, being iron
    hurt:[[HURT,2],[HURT2,4],[{dx:4,eyes:'spin',mouth:'o',lid:1,lt:5,ht:-6,tilt:-3},3],[{dx:1,eyes:'shut'},2]],
    // without the leaf... poof! It is, for the first time, a perfect kettle. And it cannot get out again
    escape:[[HURT,3],[{...HURT2,leaf:0},2],[{dx:9,eyes:'up',mouth:'o',leaf:0,hd:[0,-2],ta:4},4],[{dx:8,eyes:'up',mouth:'o',leaf:0,sq:7,hd:[0,1]},2],[{dx:4,air:1,rise:15,tilt:18,eyes:'wide',mouth:'yell',leaf:0,hd:[-2,-4],legs:[-9,3,-6,3],lift:[14,0,12,0],ta:-14},3],[{dx:2,sq:8,eyes:'squint',mouth:'wavy',leaf:0,hd:[0,3],legs:[-4,4,-3,4]},2],...POOF({dx:2,eyes:'wide',mouth:'o',leaf:0,bris:1,ta:12},{form:'pot',dx:2},5),
      [{form:'pot',dx:2},7],[{form:'pot',dx:2,lid:5,lt:-3,peek:1},4],[{form:'pot',dx:2,lid:5,lt:3,peek:2},4],[{form:'pot',dx:2,sq:3},2],[{form:'pot',dx:2,tilt:5,lid:1},1],[{form:'pot',dx:2,tilt:-5,lid:2},1],[{form:'pot',dx:2,tilt:6,lid:1},1],[{form:'pot',dx:2,tilt:-4},1],[{form:'pot',dx:2,lid:5,peek:2},3],...[0,1,2,3,4].flatMap(i=>hop(2+i*20,22+i*20,9+i%2*3,{form:'pot'})),[{form:'pot',dx:150},4]],
  },under(p,q,mx,G){ // the rope, with little flags, and as low as an iron kettle makes it
      if(!q.rope)return;const y0=47,top=x=>{if(q.on){const f=G-q.rise+1,a=mx-14,b=mx+16;return x<a?y0+(f-y0)*Math.pow(Math.max(0,x/a),1.25):x>b?y0+(f-y0)*Math.pow(Math.max(0,(200-x)/(200-b)),1.25):f}return y0+(q.rope===2?Math.sin(x/9)*5:q.rope===3?Math.sin(x/7)*3+(x>90?0:0):0)};
      for(let x=0;x<200;x++){if(q.rope<1&&x<200*(1-q.rope*1.3))continue;const y=top(x);p(x,y-1,(x%5)<2?'#c98a4a':'#ffe9b0');p(x,y,(x%5)<3?'#e2b566':'#8a5230');p(x,y+1,'#4a2440');if(x%16<7){const j=x%16,h=j<4?j*1.7+1:(6-j)*2+1.6;for(let i=0;i<h;i++)p(x,y+2+i,Math.floor(x/16)%2?j<3?'#ff9a78':'#d9414a':j<3?'#ffffff':'#c4cdf0')}}
    },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,LEN=M.moves.idle.reduce((a,q)=>a+q[1],0),TEA=C.tea;
      const steam=(X,Y,n,seed=0,w=2)=>{for(let i=0;i<n;i++){const u=((k*.7+i*37/n+seed*7)%26)/26,X1=X+Math.sin(u*7+i*2.1+seed)*(1+u*3)+(i%3-1)*w;for(let j=0;j<4;j++){const c=u<.35?'#ffffff':u<.7?'#e8e4f6':'#b9b2dc';if(u>.55&&(j+k+i)%2)continue;p(X1+Math.sin(u*7+j*.6)*1.2,Y-u*22-j,c);if(u<.6&&j<3)p(X1+1+Math.sin(u*7+j*.6)*1.2,Y-u*22-j,c)}}};
      const LEAF=[['.lLLl..','lLHHLLd','.LLLLdd','..ddd..'],['...l...','..lHL..','..LHd..','..LLd..','...d...'],['..lll..','dLLHHLl','ddLLLL.','..ddd..'],['.......','lLLLLLd','.ddddd.']],leaf=(X,Y,f)=>LEAF[f&3].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(X-3+i,Y-2+j,{l:C.leaf[2],L:C.leaf[1],H:C.leaf[3],d:C.leaf[0]}[c])}));
      if(mv!=='idle'&&mv!=='escape'){const u=k-M.moves[mv].reduce((a,q)=>a+q[1],0)+4;if(u>=0&&u<4)cloud([.75,1,1.32,1.6][Math.floor(u)]).forEach((r,j)=>r.forEach((c,i)=>{if(c)p(x-X0+i,G-G0+j+2,c)}))}
      if(mv==='idle'){const t=k%LEN;if(t<14||t>LEN-14)steam(x+3,G-41,3);if(t>=14&&t<17||t>=17&&t<19)for(let i=0;i<4;i++)if((t+i)%2)p(x-6+i*3+(i%2),G-52-(t-13)*2-i%2*3,TEA[3]);
        if(t>=29&&t<37)for(const[a,b]of[[-24,-34],[-26,-29],[-24,-24],[25,-24]])if((k>>1)%2)for(let i=0;i<4;i++)p(x+a+(a<0?-i:i),G+b+(b===-34?-i*.5:b===-24?i*.5:0),i<2?'#fff6c0':'#ffc94a');
        if(t>=53&&t<60)glint(p,t-53,x-29,G-38,4,FX_C.ice);if(t>=LEN-5)for(let i=0;i<3;i++)p(x-34-(t-LEN+6)*1.4-i*2,G-20+i%2,'#dfe6ff')}
      if(mv==='arrive'){if(k<16)for(let i=0;i<8;i++)puff(p,k-i*2,x+96-i*13,G,4.4,FX_C.snow,i);puff(p,k-14,x-22,G,7,FX_C.snow,4);bits(p,k-14,x-18,G-2,12,FX_C.snow,{sp:2.4,seed:3,dir:-.6});
        for(const t of[27,45]){star(p,k-t,x+(t===27?24:-20),G-40,7,FX_C.gold);bits(p,k-t,x+3,G-34,9,TEA,{sp:2,up:2.6,seed:t,life:11})}puff(p,k-45,x,G,8,FX_C.snow,6);
        if(k>=40&&k<54){const u=Math.min(1,(k-40)/12);leaf(x-20+Math.sin(u*9)*11*(1-u),6+u*41,k>>1)}}
      if(mv==='attack'){if(k>=2&&k<5)for(let i=0;i<6;i++)p(90+i*9,38+(i+k)%2*8,'#ffffff');puff(p,k-6,x,G,8);if(k>=8&&k<17)steam(x+3-(k-8)*6,G-82,2,1);
        const s=k-17;if(s>=0&&s<4){ // it leaves the kettle all in one lump and goes the way the kettle was going
          const u=(s+.7)/3.8,at=v=>[x-76-v*32,18+v*v*42-Math.sin(v*3.14)*7];for(const[g,o,c]of[[1.2,0,TEA[0]],[0,0,TEA[1]],[-1.6,-.9,TEA[2]],[-3.6,-1.8,TEA[3]]])for(let v=Math.max(0,u-.5);v<=u;v+=.03){const[a,b]=at(v),r=1.8+(v-u+.5)*11+Math.sin(v*41)*1.1+g;if(r>0)for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++)if(Math.hypot(i,j)<=r+(v>u-.06?Math.sin(Math.atan2(j,i)*5+k*2)*1.8:0))p(a+i+o,b+j+o,c)}
          for(let i=0;i<16;i++){const v=u-.05-fxRand(i,4)*.6;if(v<-.1)continue;const[a,b]=at(v),X=a+(fxRand(i,5)-.35)*22,Y=b-3-fxRand(i,6)*9;p(X,Y,TEA[3]);p(X,Y+1,TEA[2]);if(i%2){p(X+1,Y+1,TEA[1]);p(X+1,Y,TEA[2])}}for(let i=0;i<7;i++){const[a,b]=at(Math.max(0,u-.2-i*.08));for(let j=0;j<4;j++)if((i+j+k)%3)p(a+6+Math.sin(i*2+j)*2,b-8-i*1.5-j,'#ffffff')}}
        // and the lid goes up, turns over, and comes down where it belongs
        if(k>=18&&k<23){const u=(k-18)/5,X=x-82+u*22,Y=6-Math.sin(u*3.14)*8+u*12,a=k%2;for(let i=-9;i<=9;i++)for(let j=-3;j<=1;j++)if(Math.abs(i)<9.5-Math.abs(j)*1.6)p(X+i,Y+j+(a?i*.35:-i*.2),j===1?C.copper[0]:C.copper[i<-3?3:i<3?2:1])}
        star(p,k-20,hx+38,G-32,13,TEA);bits(p,k-20,hx+38,G-32,30,TEA,{sp:3.6,up:2.4,seed:6,life:14});bits(p,k-21,hx+36,G-24,16,TEA,{sp:2.6,up:1,seed:9,life:12});
        if(k>=21&&k<36){for(let i=0;i<5;i++){const u=(k-21-i)*1.7;if(u>0&&u<22)for(let j=0;j<4;j++)p(hx+27+i*5,G-32+u-j,TEA[j?1:3])}}
        if(k>=22&&k<44){const w=Math.min(17,(k-21)*3);for(let i=-w;i<=w;i++)for(let j=0;j<3;j++)if((i/w)**2+((j-1)/1.6)**2<1&&!(k>38&&(i+j+k)%2))p(hx+36+i,G+1+j,j===0?TEA[2]:TEA[1]);steam(hx+36,G-34,5,3,5)}
        puff(p,k-37,x,G,11);puff(p,k-37,x-20,G,8,FX_C.snow,4);puff(p,k-37,x+22,G,8,FX_C.snow,7);ring(p,k-37,x,G+1,10,44,FX_C.snow,.25,8);star(p,k-37,x+3,G-14,11,FX_C.gold)}
      const bong=(X,Y,s)=>{for(let n=0;n<3;n++){const u=s-n*2.5;if(u<0||u>8)continue;const r=20+u*5;for(const e of[-1,1])for(let a=-34;a<=34;a+=2){if(u>4&&fxRand((a+40)>>2,n)<(u-4)*.22)continue;const q=a*PI/180;for(let d=0;d<2;d++)p(X+e*Math.cos(q)*(r-d),Y+Math.sin(q)*(r-d),FX_C.gold[d?1:u<3?3:2])}}};
      if(mv==='hurt'||mv==='stun'||mv==='escape'){bong(x+10,G-20,k);bits(p,k,x+6,G-34,10,TEA,{sp:2.4,up:2.4,seed:2})}
      if(mv==='stun'&&k>4&&k<20)steam(x+8,G-44,2);
      if(mv==='escape'){if(k>=3){const u=k-3,g=G+1;let X=x-12-Math.min(u,26)*1.7+Math.sin(u*.42)*8,Y=Math.min(g,G-46-Math.sin(Math.min(1,u/8)*1.57)*16+Math.max(0,u-5)*2.3);if(u>31){X=x-12-26*1.7+Math.sin(31*.42)*8;Y=g}if(k>50){const v=k-50;X+=v*v*.36+v*2;Y=g-Math.abs(Math.sin(v*.5))*12}leaf(X,Y,Y<g||k>50?(k>>1):3)}
        glint(p,k-24,x-12,G-22,4);glint(p,k-27,x+18,G-30,3);if(k>22&&k<46&&!(k>28&&k<39))steam(x-24,G-29,2);
        for(let i=0;i<5;i++){const t=52+i*5-3;puff(p,k-t,x+24+i*20,G,5,FX_C.snow,i);if(k-t>=0&&k-t<3)for(const e of[-1,1])for(let q=0;q<3;q++)p(x+24+i*20+e*(24+q*2+(k-t)*2),G-6-q*2,FX_C.gold[2])}
        if(k>49&&k<74)steam(x+2+(k-49)*4-26,G-34,2,2)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
