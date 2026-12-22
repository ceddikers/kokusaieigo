'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Grumpy vending machine: it has stood outside the inn for forty winters and it has had enough of children. Its rows of cans are its
// teeth, its coin slot is its nose and the snow on its roof is its eyebrows. The recycling bin next to it thinks that it is wonderful.
{
  const W=156,H=112,X0=74,G0=94,R=Math.round,PI=Math.PI,sheet=(w=W,h=H)=>pxSheet(w,h);
  const C={
    teal:['#173a56','#2a6d80','#4fa79f','#a9e4c8'],snow:['#8f9ad0','#c6cdf0','#eef0ff','#ffffff'],steel:['#4a4f7c','#8790ba','#d0d8ee','#ffffff'],dark:['#120f2a','#231d42','#3a315e','#5c5184'],rust:['#6a2b2c','#a8522e','#d9803c','#f4b46a'],
    bin:['#1f4a9a','#3f86dc','#7cc0f8','#d8f0ff'],hood:['#17326e','#2a5cb4','#4f90e0','#a8d8ff'],red:['#7c1f35','#c2353f','#ee5f50','#ffa88a'],ink:'#140c1e'};
  // drinks, all of them hot except the ones that are not: [dark, middle, light]
  const POP=[['#8a1f38','#d9364a','#ff8a7a'],['#1f3f9a','#3f7fe0','#9ccbff'],['#5a2f1c','#96562e','#d99a5e'],['#1f6a3a','#3fae54','#a5e88a'],['#a85a14','#f0a02c','#ffe07a'],['#5a2a86','#9a55d0','#d9a8ff']];
  const EYES={grump:['kkkkkkkk','kwkkwwwk','kwkkwwwk','.kkkkkk.'],wide:['.kkkkkk.','kwwwwwwk','kwkkwwwk','kwkkwwwk','kwwwwwwk','.kkkkkk.'],side:['kkkkkkkk','kwwwkkwk','kwwwkkwk','.kkkkkk.'],up:['.kkkkkk.','kwwkkwwk','kwwkkwwk','kwwwwwwk','.kkkkkk.'],shut:['........','k......k','.kkkkkk.'],hurt:['kk...kk.','..kkk...','..kkk...','kk...kk.'],
    sad:['..kkkkk.','kkwwwwwk','kwwkkwwk','.kkkkkk.'],smug:['kkkkkkkk','kkkkkkkk','kwkkwwwk','.kkkkkk.'],seven:['kkkkkkkk','krrrrrrk','kkkkkrrk','kkkkrrkk','kkkkrrkk','kkkkkkkk']};
  const span=O=>{let x0=1e9,x1=-1,y0=1e9,y1=-1;for(let y=0;y<O.H;y++){const r=O.g[y];for(let x=0;x<O.W;x++)if(r[x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}return[x0,y0,x1,y1]};
  // sheet O turned by a degrees round its own spot (ox,oy), which comes down on (x,y); only the rows from r0 to r1
  const put=(T,O,a,ox,oy,x,y,sep=1,sx=1,sy=1,r0=0,r1=999)=>{const q=span(O);q[1]=Math.max(q[1],r0);q[3]=Math.min(q[3],r1);if(q[2]<0||q[3]<q[1])return T;const r=a*PI/180,c=Math.cos(r),s=Math.sin(r);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const u of[q[0]-ox,q[2]-ox])for(const v of[q[1]-oy,q[3]-oy]){const A=u*sx*c-v*sy*s,B=u*sx*s+v*sy*c;a0=Math.min(a0,A);a1=Math.max(a1,A);b0=Math.min(b0,B);b1=Math.max(b1,B)}
    const out=[];x=R(x);y=R(y);for(let j=Math.floor(b0)-1;j<=b1+1;j++)for(let i=Math.floor(a0)-1;i<=a1+1;i++){const u=R(ox+(i*c+j*s)/sx),v=R(oy+(-i*s+j*c)/sy);if(v<r0||v>r1)continue;const p=O.g[v]&&O.g[v][u];if(p)out.push([x+i,y+j,p])}return T.part(out,sep)};

  // ---- the cabinet, on a sheet of its own: x -20..17 is the front, 18..23 the side, y 0 (roof) to 57. BOX[lit] never changes, so it is made once
  const MX=30,MY=16,MW=66,MH=84,SPLIT=26;
  const box=lit=>{const o=[],P=(x,y,c)=>o.push([MX+x,MY+y,c]),T=C.teal,D=C.dark;
    for(let y=0;y<58;y++){const cut=y===0?3:y===1?1:0;for(let x=-20+cut;x<=17;x++){let t=x<-18?3:x<8?2:1;if(y<2)t=3;if(y>37&&y<40)t=Math.max(0,t-1);if(y===38)t=0;if(y>53)t=0;P(x,y,T[t])}
      for(let x=18;x<=23-(y<1?1:0);x++){const v=y>8&&y<30&&y%4<2&&x>19&&x<23;P(x,y,v?D[0]:T[x===18?1:y%19===7?1:0])}}
    // what forty winters do to paint
    for(const[x,y,n]of[[-20,52,5],[-19,50,3],[13,53,4],[14,51,3],[19,48,4],[20,40,3],[-17,41,2],[21,32,2]])for(let i=0;i<n;i++)for(let j=0;j<2;j++)P(x+i-(j&&i===n-1?1:0),y+j,C.rust[j?0:i<2?2:1]);
    // the sign, which is where its eyes are, and the window
    for(let y=2;y<=14;y++)for(let x=-18;x<=15;x++){const e=x===-18||x===15||y===2||y===14;P(x,y,e?D[1]:lit?(y<4||x<-15?'#fff9dc':y>11||x>12?'#f7c86a':'#ffedaa'):(y<4?'#565a86':'#454872'))}
    for(let y=15;y<=38;y++)for(let x=-19;x<=16;x++)P(x,y,(x<-17||x>14||y<17||y>36)?D[x<-18||y<16?2:1]:lit?(x+y<-1+8?'#fffbe6':y===25||y===36?'#d79a52':'#ffe9a6'):(y===25||y===36?'#2f3258':'#23244a'));
    for(let x=-17;x<=14;x++){P(x,26,D[0]);P(x,27,D[0]);P(x,25,(x+60)%5<3?(lit?'#5fb6ff':'#33508a'):lit?'#e8f4ff':'#454872');P(x,36,(x+60)%5<3?(lit?'#ff5f5a':'#7a2f48'):lit?'#ffe9e0':'#454872')}
    // buttons, the little screen, the way out for the drinks
    for(let y=40;y<=45;y++)for(let x=-17;x<=-5;x++)P(x,y,y===40||y===45||x===-17||x===-5?C.steel[y===40?2:1]:D[0]);
    for(const[x,c]of[[-1,C.red],[4,POP[4]]])for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(!((i%3===0)&&(j%3===0)))P(x+i,41+j,j===0?'#fff0d8':c[i+j>4?0:1]);
    for(let y=40;y<=45;y++)for(let x=10;x<=14;x++)P(x,y,x===12&&y>40&&y<45?D[0]:C.steel[x<11?3:x<13?2:1]);
    for(let y=47;y<=54;y++)for(let x=-15;x<=12;x++)P(x,y,y===47||x===-15||x===12?C.steel[y===47?1:2]:D[0]);
    for(let y=55;y<=57;y++)for(let x=-19;x<=22;x++)P(x,y,D[y===55?2:1]);for(const a of[-18,12])for(let i=0;i<6;i++)for(let j=0;j<2;j++)P(a+i,58+j,D[i<2&&!j?3:1]);
    return o};
  const BOX={};
  const RIM=(()=>{const l=[];for(let x=-17;x<=15;x+=4)l.push([x,15]);for(let y=19;y<=35;y+=4)l.push([16,y]);for(let x=15;x>=-17;x-=4)l.push([x,38]);for(let y=34;y>=18;y-=4)l.push([-19,y]);return l})();
  const CAN=['.ss.','abbc','awwc','awwc','abbc','abbc','.ss.'],JAR=['.ww.','.bc.','abbc','awwc','awwc','abbc','abbc'],TALL=['.ss.','abbc','abbc','awwc','abbc','abbc','.ss.'];
  const tooth=(T,x,y,i,row,lit)=>{const c=POP[(i*2+row*3+(i>2?1:0))%6];T.map([CAN,JAR,TALL][(i+row)%3],lit?{s:'#e8eefc',a:c[2],b:c[1],c:c[0],w:'#ffffff'}:{s:'#6a6e98',a:c[1],b:c[0],c:c[0],w:'#7a7ea6'},x,y,0)};
  const DIG={7:['###','..#','..#','..#'],0:['###','#.#','#.#','###'],'-':['...','###','...','...'],1:['.#.','##.','.#.','.#.']};
  function cabinet(p){
    const{lit=1,eyes='grump',brow=0,grind=0,bulbs=0,run=0,flap=0,teeth=[63,63],sold=0,num='100',snow=1,rattle=0,nose=0}=p,T=sheet(MW,MH),P=(x,y,c)=>T.part([[MX+x,MY+y,c]]);
    (BOX[lit]||(BOX[lit]=sheet(MW,MH).part(box(lit)).g)).forEach((r,y)=>{T.g[y]=r.slice()});
    for(let r=0;r<2;r++)for(let i=0;i<6;i++)if(teeth[r]>>i&1)tooth(T,MX-16+i*5+(r?-grind:grind),MY+(r?29:18)-(rattle?(i*7+rattle+r)%3:0),i,r,lit);
      else if(sold>r*6+i){const X=-16+i*5,Y=r?36:25;T.map(['rrrr','rwwr','rrrr'],{r:'#e8303a',w:'#ffd8c8'},MX+X,MY+Y-3,0)}
    if(lit)T.part([[-13,18],[-14,19],[-15,20],[-12,18],[-13,19],[-14,20],[-15,21],[9,34],[10,33],[11,32]].map(([a,b])=>[MX+a,MY+b,'#ffffff']));
    RIM.forEach(([x,y],i)=>{const on=bulbs===2||bulbs&&((i+run)%4===0||(i+run)%4===1&&bulbs>2);T.part([[MX+x,MY+y,on?'#ffffff':lit?'#c98a3a':'#4a3a5e'],[MX+x+(y===15||y===38?1:0),MY+y+(y===15||y===38?0:1),on?'#ffe04a':lit?'#8a5230':'#3a2d4e']])});
    [...num].forEach((c,i)=>(DIG[c]||DIG['-']).forEach((r,j)=>[...r].forEach((q,n)=>{if(q==='#')P(-15+i*4+n,41+j,lit?'#ff5a4a':'#5a2038')})));
    // eyes on the sign
    const e=EYES[eyes],K=lit?{k:C.ink,w:'#ffffff',r:'#ff4a3a'}:{k:'#0c0a20',w:'#8a90c0',r:'#a03a4a'},n=R(e.length/2);T.map(e,K,MX-14,MY+9-n).map(eyes==='hurt'||eyes==='sad'?e.map(r=>[...r].reverse().join('')):e,K,MX+3,MY+9-n);
    if(snow)for(const s of[-1,1]){const x=s<0?-14:12,a=brow*s;T.limb([MX+x,MY+3.6-brow*.5],[MX+(s<0?-5:3),MY+4.4+brow],5.4,4.2,C.snow,1)}
    // its nose: somebody has polished it
    T.blob([[MX-.5,MY+14.4,4,3.6,C.steel]],1).part([[-1,13],[-1,14],[-1,15],[-1,16]].map(([a,b])=>[MX+a,MY+b,nose?'#ffd24a':C.ink]));
    // the flap
    if(flap){for(let x=-13;x<=10;x++)for(let j=0;j<2;j++)P(x,48+j,C.steel[j?1:3])}else for(let y=48;y<=53;y++)for(let x=-13;x<=10;x++)P(x,y,C.steel[y===48?3:x<-10?3:x<4?2:1]),y===51&&x>-6&&x<4&&P(x,y,C.steel[0]);
    // a cap of snow, longer over one ear
    if(snow)T.blob([[MX-10,MY-1,12,5,C.snow],[MX+4,MY-3,14,6.4,C.snow],[MX+17,MY-1,8,5,C.snow],[MX+21,MY+3,4.4,5,C.snow],[MX-19,MY+1,4,3.6,C.snow]],1);
    if(snow)for(const[x,l]of[[-21,5],[23,6],[20,4]])T.shard(MX+x,MY+(x<0?3:6),l,3,90,['#57a1e0','#8fd0f8','#dff4ff','#ffffff'],0);
    return T}
  // ---- the bin. Two round holes to put the cans in, and it looks at you through them
  function bin(p){
    const{be='look',bo=0}=p,T=sheet(40,48),cx=20,g=44,B=C.bin,D=C.hood,o=[];
    for(const a of[-6,5])T.blob([[cx+a,g-1,2.8,2,C.dark]],1);
    for(let y=0;y<17;y++)for(let x=-9;x<=9;x++){const w=9-(y<8?1:0);if(Math.abs(x)>w)continue;o.push([cx+x,g-2-y,y===0?B[0]:x<-w+2?B[3]:x<3?B[2]:x<w-1?B[1]:B[0]])}T.part(o,0);
    // the label: a can
    T.map(['wwwwwwwww','wwwrrrwww','wwrrrrrww','wwrwwwrww','wwrrrrrww','wwrrrrrww','wwwrrrwww','wwwwwwwww'],{w:'#f4f8ff',r:C.red[1]},cx-6,g-14).part([[cx+2,g-14,'#c4cdf0'],[cx+2,g-7,'#c4cdf0'],[cx-6,g-7,'#c4cdf0']]);
    if(bo){const q=[];for(let x=-8;x<=8;x++)for(let j=0;j<bo+2;j++)q.push([cx+x,g-18-j,j<bo?'#3a1530':'#5a2038']);T.part(q,1);T.blob([[cx-1,g-18,4.6,2.2,['#a83a5a','#e0607a','#ff94a0','#ffc4c0']]],0)}
    const L=sheet(40,48),l=[];for(let y=0;y<10;y++){const a=-10+(y>7?y-7:0),b=10-Math.max(0,y-2)*.45;for(let x=a;x<=b;x++)l.push([cx+x,g-18-y,y<2?D[x<-7?3:x<4?2:1]:y===9||x<a+1?D[3]:x<3?D[2]:x<b-1?D[1]:D[0]])}for(let x=-10;x<=10;x++)l.push([cx+x,g-19+(0),D[x<4?1:0]]);L.part(l,0);
    const E={look:['.kkk.','kkkkk','wwkkk','wwkkk','.kkk.'],up:['.kkk.','wwkkk','wwkkk','kkkkk','.kkk.'],right:['.kkk.','kkkkk','kkkww','kkkww','.kkk.'],wide:['.kkk.','kwwwk','wwwww','kwwwk','.kkk.'],happy:['.....','.kkk.','k...k','k...k','.....'],shut:['.....','.....','k...k','.kkk.','.....'],hurt:['k...k','.k.k.','..k..','.k.k.','k...k'],sad:['.kkk.','kkkkk','kkkkk','wwkkk','.kkk.']}[be],K={k:C.dark[0],w:'#ffffff'};
    L.map(E,K,cx-8,g-26).map(E,K,cx+1,g-26);
    put(T,L,bo?8:0,cx+9,g-18,cx+9,g-18-bo,1);return T}

  function draw(p){
    const{x=0,tilt=0,foot=0,sq=0,up=0,jaw=0,bx=36,by=0,ba=0,bs=0,lie=0}=p,S=sheet(),X=X0+x-6,G=G0-3;
    const T=cabinet(p),B=bin(p),drawBin=()=>put(S,B,ba,20,44,X0+bx,G+2-by,1,1+bs*.03,1-bs*.04);
    if(lie){ // flat on its back, on the head of a friend
      drawBin();put(S,T,lie,MX+2,MY+29,X0+bx+(p.lx||0),G-by-49+(p.ly||0),1);return S.done()}
    if(!p.bf)drawBin();
    const fx=foot<0?-19:foot>0?22:1,ox=MX+fx,oy=MY+59,px=X+fx,py=G+2-up,k=1+sq*.008,j=1-sq*.014;
    if(!jaw)put(S,T,tilt,ox,oy,px,py,1,k,j);
    else{ // it opens in the middle, like a crocodile
      const r=tilt*PI/180,at=(a,b)=>{const u=(a-fx)*k,v=(b-59)*j;return[px+u*Math.cos(r)-v*Math.sin(r),py+u*Math.sin(r)+v*Math.cos(r)]},h=at(21,SPLIT),q=(tilt+jaw)*PI/180,up2=(a,b)=>{const u=a-21,v=b-SPLIT;return[h[0]+u*Math.cos(q)-v*Math.sin(q),h[1]+u*Math.sin(q)+v*Math.cos(q)]};
      const a=at(-18,27),b=at(20,27),c=up2(-18,25);pxPoly(S,[a,b,h,c],(u,v)=>u>h[0]-9?'#2a1030':'#4a1838',1);
      const m=at(-10,25.5),n=at(12,24);S.limb(m,n,6,10,['#a83a5a','#d9566e','#f58a94','#ffc0bc'],1);
      put(S,T,tilt,ox,oy,px,py,1,k,j,MY+SPLIT+1);put(S,T,tilt+jaw,MX+21,MY+SPLIT,h[0],h[1],1,1,1,0,MY+SPLIT)}
    if(p.bf)drawBin();
    return S.done()}
  // ---- moves
  const OFF={lit:0,eyes:'shut',snow:1};
  const shove=(a,b)=>[[{...OFF,dx:a,bx:47,ba:-13,be:'look'},2],[{...OFF,dx:a-4,bx:35,ba:-8,bs:-3,be:'shut',tilt:-6,foot:-1,rattle:1},1],[{...OFF,dx:R(a+(b-a)*.6),bx:36,ba:-14,be:'shut',tilt:-3,foot:-1,rattle:2},1],[{...OFF,dx:R(a+(b-a)*.88),bx:36,ba:-12,be:'shut'},1],[{...OFF,dx:b,bx:37,ba:0,bs:3,be:'shut'},2]];
  const spin=(n,o)=>Array.from({length:n},(_,i)=>[{eyes:'seven',brow:3,bulbs:1,run:-i,grind:i%2?1:-1,rattle:i%3+1,num:['717','071','170'][i%3],be:'wide',...o,dx:(o.dx||0)+(i%2?1:-1)},1]);
  const HURT={dx:5,tilt:15,foot:1,eyes:'hurt',brow:-1,rattle:1,bx:42,ba:14,be:'hurt'},HURT2={dx:7,tilt:10,foot:1,eyes:'hurt',brow:-2,rattle:2,bx:41,ba:-9,be:'shut'};
  const FULL=(1<<6)-1,left=n=>[n>=6?0:FULL&~((1<<n)-1),n<=6?FULL:FULL&~((1<<(n-6))-1)];
  const M=MONSTERS.vending={draw,w:W,h:H,x:X0,g:G0,land:20,gone:66,moves:{
    // an old machine with its lights out comes in by jerks. Something small is pushing it. Then the small thing gives it a kick
    arrive:[...shove(98,68),...shove(68,35),...shove(35,0),[{...OFF,bx:40,be:'up'},5],[{...OFF,bx:42,bs:4,be:'look'},2],[{...OFF,bx:38,by:9,ba:-10,be:'shut'},1],[{...OFF,bx:33,by:8,ba:-16,be:'shut',tilt:-5,foot:-1,rattle:1},1],[{lit:1,eyes:'wide',brow:-2,bx:37,by:3,be:'wide',rattle:2,bulbs:2},1],[{...OFF,eyes:'wide',bx:38,bs:3,be:'up'},2],[{lit:1,eyes:'wide',brow:-2,bx:37,be:'up',bulbs:2},1],[{...OFF,eyes:'wide',bx:36,be:'up'},1],[{lit:1,eyes:'wide',brow:-3,be:'happy',bulbs:2,by:2},4],[{eyes:'side',brow:1,be:'happy'},5],[{},3]],
    // it grinds its teeth. The light goes; it thumps itself on the ground until it comes back. A can falls out, and somebody small is pleased
    idle:[[{},6],[{grind:1},2],[{grind:-1},2],[{grind:1},2],[{grind:-1},2],[{},4],[{lit:0,eyes:'up',be:'up'},1],[{eyes:'up',be:'up'},2],[{lit:0,eyes:'up',be:'up'},1],[{eyes:'up',brow:-1,be:'up'},3],[{lit:0,eyes:'side',brow:1,be:'up'},5],[{lit:0,eyes:'shut',brow:2,tilt:3,foot:1,be:'up'},2],[{lit:0,eyes:'shut',brow:2,tilt:6,foot:1,be:'wide'},3],[{lit:0,eyes:'shut',brow:2,tilt:3,foot:1,be:'wide'},1],[{lit:0,eyes:'shut',brow:2,rattle:1,be:'shut',bx:37,by:1},1],[{eyes:'shut',brow:1,rattle:1,flap:1,be:'wide',bx:37},1],[{eyes:'wide',brow:1,bulbs:2,flap:1,be:'wide',bx:37},2],[{eyes:'grump',bulbs:1,flap:1,be:'look',bx:37},3],
      [{eyes:'smug',bulbs:1,run:1,bx:36,be:'look',bs:3},3],[{eyes:'smug',bx:33,by:3,be:'look',bo:4,ba:-5},4],[{eyes:'side',bx:33,bo:1,be:'happy',bs:4},2],[{eyes:'side',brow:1,bx:34,be:'happy',by:2},3],[{eyes:'side',brow:2,bx:35,be:'happy'},5],[{eyes:'side',brow:2,be:'right'},6],[{eyes:'shut',brow:1,be:'right'},2],[{brow:1,be:'look'},4]],
    // corner to corner: thud, thud. The lights go round. Seven, seven, seven! It opens wide, and it is hot drinks for everybody
    attack:[[{tilt:8,foot:1,dx:-1,brow:2,be:'wide'},2],[{sq:4,dx:-6,rattle:1,brow:2,be:'wide',by:2},1],[{tilt:-8,foot:-1,dx:-7,brow:2,be:'wide'},2],[{sq:4,dx:-12,rattle:2,brow:3,be:'wide',by:2},1],...spin(6,{dx:-12}),[{eyes:'seven',num:'777',bulbs:2,brow:3,sq:5,dx:-12,be:'wide',bs:3},3],[{jaw:14,tilt:2,foot:1,dx:-12,eyes:'wide',bulbs:2,num:'777',be:'wide'},1],[{jaw:32,tilt:4,foot:1,dx:-12,eyes:'wide',brow:-2,bulbs:2,num:'777',be:'wide',by:3},1],
      [{jaw:23,tilt:9,foot:1,dx:-8,eyes:'shut',bulbs:3,run:1,num:'777',be:'wide'},2],[{jaw:32,tilt:5,foot:1,dx:-9,eyes:'wide',brow:-2,bulbs:3,run:2,num:'777',be:'up'},1],[{jaw:23,tilt:9,foot:1,dx:-5,eyes:'shut',bulbs:3,run:3,num:'777',be:'up'},2],[{jaw:33,tilt:5,foot:1,dx:-6,eyes:'wide',brow:-2,bulbs:3,num:'777',be:'up'},1],[{jaw:22,tilt:11,foot:1,dx:-1,eyes:'shut',bulbs:3,run:1,num:'777',be:'up',bx:40},2],
      [{jaw:9,tilt:3,foot:1,eyes:'shut',be:'up',bx:42,bo:4,ba:4},1],[{sq:5,eyes:'shut',brow:1,rattle:1,be:'up',bx:45,bo:4,ba:6},2],[{eyes:'smug',brow:1,be:'up',bx:40,bo:4,ba:-5},2],[{eyes:'smug',brow:1,be:'up',bx:34,bo:5,ba:-7},3],[{eyes:'smug',brow:1,be:'up',bx:38,bo:5,ba:4},2],[{eyes:'side',brow:1,be:'up',bx:40,bo:6},2],[{eyes:'side',brow:1,be:'shut',bx:40,bo:1,bs:6},2],[{eyes:'side',brow:1,be:'happy',bx:39,by:4,bs:-3},2],[{eyes:'side',brow:1,be:'happy',bx:37},3]],
    // over it goes, and a very small friend holds it up
    hurt:[[HURT,2],[HURT2,4],[{dx:3,tilt:-5,foot:-1,eyes:'wide',brow:-2,rattle:1,bx:37,be:'wide'},3],[{dx:1,sq:4,brow:1,be:'up'},2]],
    // one last coin, straight up its nose. Out comes everything it has, every tooth in its head: sold out. And somebody carries it home
    escape:[[HURT,3],[{...HURT2,be:'shut'},3],[{dx:3,tilt:-4,foot:-1,eyes:'wide',brow:-2,bx:37,be:'wide'},2],[{dx:2,sq:3,eyes:'wide',brow:-2,be:'look'},3],[{dx:2,eyes:'wide',brow:-3,nose:1,bulbs:2,num:'100',be:'wide'},2],[{dx:2,sq:6,eyes:'shut',brow:1,nose:1,bulbs:2,num:'100',be:'wide'},2],...spin(4,{dx:2}),
      ...Array.from({length:11},(_,i)=>[{dx:2,jaw:i?i%2?34:27:20,tilt:i%2?5:8,foot:1,eyes:'wide',brow:-3,bulbs:3,run:-i,num:'000',teeth:left(Math.min(12,i+1)),sold:Math.min(12,i+1),rattle:i%3,be:'wide',by:i%4===1?3:0},1]),[{dx:2,jaw:10,tilt:2,foot:1,eyes:'shut',teeth:[0,0],sold:12,num:'000',be:'up'},1],[{dx:2,sq:6,eyes:'sad',brow:-3,teeth:[0,0],sold:12,num:'000',be:'up'},2],[{dx:2,eyes:'sad',brow:-3,teeth:[0,0],sold:12,num:'000',be:'up'},4],
      [{dx:2,lit:0,eyes:'sad',brow:-3,teeth:[0,0],be:'up'},1],[{dx:2,eyes:'sad',brow:-3,teeth:[0,0],sold:12,num:'000',be:'up'},1],[{dx:2,lit:0,eyes:'sad',brow:-3,teeth:[0,0],be:'sad'},4],[{dx:2,lit:0,eyes:'shut',brow:-3,teeth:[0,0],be:'look',bx:35,ba:-6},3],[{dx:2,lit:0,eyes:'shut',brow:-3,teeth:[0,0],be:'shut',bx:39,bs:5},2],
      [{dx:2,lit:0,eyes:'shut',brow:-3,teeth:[0,0],tilt:12,foot:1,be:'wide',bx:40},1],[{dx:2,lit:0,eyes:'wide',brow:-3,teeth:[0,0],tilt:30,foot:1,be:'wide',bx:31,ba:-14,by:2},1],[{dx:2,lit:0,eyes:'wide',brow:-3,teeth:[0,0],lie:62,lx:-2,ly:-5,be:'up',bx:22,ba:-8},1],[{dx:2,lit:0,eyes:'wide',brow:-3,teeth:[0,0],lie:84,ly:10,be:'shut',bx:15,bs:9},2],[{dx:2,lit:0,eyes:'shut',brow:-3,teeth:[0,0],lie:93,ly:2,be:'hurt',bx:15,bs:2},3],[{dx:2,lit:0,eyes:'shut',brow:-3,teeth:[0,0],lie:90,ly:1,be:'right',bx:15},2],
      ...Array.from({length:15},(_,i)=>[{dx:R(2+(i+1)*(i+20)*.24),lit:0,eyes:i<4?'shut':'sad',brow:-3,teeth:[0,0],lie:i%4<2?87:93,by:i%2?4:0,ba:i%4<2?-5:5,ly:i%2?0:2,be:'happy',bx:15},1]),[{dx:190,lit:0},2]],
  },under(p,q,mx,G){ // the light it throws on the snow
      if(q.lit===0||q.lie)return;const b=q.bulbs?2:1;for(let j=1;j<10;j++)for(let i=-30-j;i<=16;i++){const d=Math.abs(i+7)/(24+j)+j/11;if(d<1&&(d<.5||(i+j)%2===0)&&(j>1||i>-28))p(mx+i-3,G+j,d<.45*b?'#fff3cc':'#fbe3bd')}
    },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,LEN=M.moves.idle.reduce((a,q)=>a+q[1],0),HOT=['#c2452d','#f58a3c','#ffd27a','#ffffff'],SMOKE=['#a49ac8','#d8d2ee','#f6f2ff','#ffffff'];
      // a drink on the loose: four ways up
      const pop=(X,Y,f,i)=>{const c=POP[i%6];(TURN[f&3]).forEach(([a,b,q])=>p(X+a,Y+b,q==='s'?'#e8eefc':q==='S'?'#8790ba':q==='w'?'#ffffff':q==='o'?pxEdge(c[0]):c[q]))};
      const coin=(X,Y,f)=>{const w=[2,1,0,1][f&3];for(let i=-w;i<=w;i++)for(let j=-2;j<=2;j++)if(Math.abs(i)+Math.abs(j)<4)p(X+i,Y+j,i===-w?'#fff3b0':i===w&&w?'#b5651d':'#ffb52e')};
      const zap=(X,Y)=>{for(let i=0;i<3;i++)if((i+k)%2){const a=-.6-i*1.0;for(let q=0;q<5;q++)p(X+Math.cos(a)*(4+q)+(q%2),Y+Math.sin(a)*(4+q),q<2?'#ffffff':'#ffe04a')}};
      if(mv==='idle'){const t=k%LEN;if(t>=18&&t<25)zap(x+16,G-56);if(t>=36&&t<38){puff(p,t-35,x-26,G,5);puff(p,t-35,x+16,G,5,FX_C.snow,4)}bits(p,t-35,x-6,G-60,14,FX_C.snow,{sp:2.4,up:1.4,seed:4,life:12});
        if(t>=36&&t<47){const u=t-36,X=x-8+Math.max(0,u-1)*4.4,Y=G-1-(u<3?3-u:0);if(u<9)pop(X,Y,u,4);else pop(x+27+(u-9)*2,G-14-(u-9)*9,u,4)}
        if(t>50&&t<56)for(let i=0;i<2;i++){const u=t-50-i*2;if(u>0)for(let q=0;q<3;q++)p(x+36+i*3+Math.sin(u+q)*1.2,G-30-u*2-q,'#ffffff')}}
      if(mv==='arrive'){for(let n=0;n<3;n++){const t=2+n*7,a=[98,68,35][n];puff(p,k-t,x+a+12,G,6,FX_C.snow,n);bits(p,k-t,x+a+18,G-14,6,FX_C.gold,{sp:1.8,seed:n,life:7});for(let i=0;i<4;i++)puff(p,k-t-1-i,x+a-22-i*8,G,4,FX_C.snow,i+n*4);if(k>=t&&k<t+4)for(let i=0;i<4;i++)p(x+a+24+i*2,G-26-i*2+(k-t),'#ffffff')}
        if(k>21&&k<27)for(let i=0;i<2;i++){const u=(k-22+i*3)%6;p(x+34-i*8,G-30-u*2,'#dfe6ff');p(x+35-i*8,G-30-u*2,'#dfe6ff')}const s=k-30;star(p,s,x+20,G-20,9,FX_C.gold);if(s>=0&&s<7)zap(x+18,G-58);bits(p,s,x-4,G-62,22,FX_C.snow,{sp:3,up:1.4,seed:6,life:14});glint(p,k-37,x-14,G-50,3)}
      const ways=[[16,20],[19,23],[22,26]];
      if(mv==='attack'){for(const[t,d]of[[2,-6],[5,-12]]){puff(p,k-t,x-26+d,G,7,FX_C.snow,t);puff(p,k-t,x+16+d,G,6,FX_C.snow,t+3);bits(p,k-t,x-8+d,G-60,8,FX_C.snow,{sp:2,up:1.2,seed:t,life:9})}
        if(k>=12&&k<16)for(let i=0;i<9;i++){const a=-PI*(.02+i*.12),r=38+(k-12)*3,c=Math.cos(a),d=Math.sin(a);for(let q=0;q<8;q++)for(let w=0;w<2;w++)p(x-18+c*(r+q)-d*w,G-36+d*(r+q)*.92+c*w,q<3?'#ff9a2e':q<6?'#ffe04a':'#ffffff')}
        ways.forEach(([a,b],n)=>{const mx=x-32+n*3,my=G-30,tx=hx+42-n*2,ty=G-26+n*3;if(k>=a&&k<b){const u=(k-a+.5)/(b-a),X=mx+(tx-mx)*u,Y=my+(ty-my)*u-Math.sin(u*3.14)*5;for(let i=2;i<16;i++)if((i+k)%3||i<7)for(let j=-1;j<=1;j++)if(fxRand(i*3+j,k)>i/18)p(X+i*2,Y+j+Math.sin(i)*.8,HOT[i<5?2:i<10?1:0]);pop(X,Y,k+n,[0,4,2][n])}
          puff(p,k-a,mx-4,my+2,6,SMOKE,n+3);star(p,k-b,tx-2,ty,n?7:11,HOT);bits(p,k-b,tx-2,ty,n?9:18,HOT,{sp:n?2.4:3.4,seed:n*5+4})});
        // two of them lie where they fell; the third goes up, and somebody is there for it
        for(const[n,b,l,c]of[[0,20,14,0],[1,23,24,4]]){const u=k-b;if(u<0||k>43)continue;const v=Math.min(1,u/7);if(u<7||k<40||k%2)pop(hx+42+l*v,G-26+n*3+v*(24-n*3)-Math.sin(v*3.14)*12,u<7?u:n?2:1,c)}
        if(k>=26&&k<38){const u=(k-26)/12;pop(hx+38+u*(x+34-hx-38),G-20-Math.sin(u*3.14)*58-u*8,k,2)}
        if(k>=28&&k<38)for(let i=0;i<3;i++){const u=(k-28+i*3)%9;for(let q=0;q<3;q++)p(x-26+i*5+Math.sin(u+q)*1.5,G-34-u*2-q,'#f6f2ff')}
        if(k>=41&&k<46)for(const[a,b]of[[-12,-34],[0,-39],[12,-34]])p(x+37+a,G+b-(k-41),'#ffe04a'),p(x+37+a,G+b-1-(k-41),'#ffffff')}
      if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,x-20,G-30,9,FX_C.gold);bits(p,k,x-4,G-60,20,FX_C.snow,{sp:3,up:2,seed:2,life:12});if(k>8&&k<18){puff(p,k-9,x-22,G,6);puff(p,k-9,x+18,G,5,FX_C.snow,3)}}
      if(mv==='stun'&&k>2&&k<20&&k%5<3)zap(x+22,G-58);
      if(mv==='escape'){if(k>=5&&k<12){const u=(k-5)/6.5;coin(hx+50+u*(x-6-hx-50),G-20-u*22-Math.sin(u*3.14)*22,k)}glint(p,k-11,x-5,G-43,5);
        for(let i=0;i<12;i++){const t=19+i*.9,u=k-t,l=x-26-((i*29)%43),hgt=[0,0,0,5,0,5,0,0,5,0,0,5][i],n=8+i%3;if(u<0||k>67||k>60&&(k+i)%2)continue;const v=Math.min(1,u/n),b=u-n,X=x-24+(l-x+24)*v,Y=G-30+(28-hgt)*v-Math.sin(v*3.14)*(16+i%4*6)-(b>0&&b<5?Math.sin(b/5*3.14)*4:0);pop(X,Y,u<n+5?k+i:i%3?2:0,[4,2,0,1,3,5][i%6]);if(b>=0&&b<2)puff(p,b,l,G,3,FX_C.snow,i)}
        for(let t=20;t<29;t+=3)puff(p,k-t,x-28,G-32,7,SMOKE,t);if(k>=38&&k<48)for(let i=0;i<3;i++){const u=(k-38)*2+i*5;if(u<24)for(let q=0;q<4;q++)p(x+4+i*4+Math.sin(u*.4+q*.5+i)*2,G-62-u-q,'#b9b2dc')}
        puff(p,k-52,x-2,G,7);puff(p,k-52,x+34,G,7,FX_C.snow,4);for(let i=0;i<7;i++)puff(p,k-60-i*2,x+10+i*i*1.2+i*9,G,3.4,FX_C.snow,i)}
    }};
  // a can, four ways up, worked out once: [dx, dy, tone]
  const TURN=(()=>{const src=['.ooooo.','oSsssSo','o21100o','o21100o','ow1ww0o','ow1ww0o','o21100o','o21100o','oSsssSo','.ooooo.'].map(r=>[...r]),T=[0,45,90,135].map(a=>{const c=Math.cos(a*PI/180),d=Math.sin(a*PI/180),o=[];for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const u=R(3+i*c+j*d),v=R(4.5-i*d+j*c),q=src[v]&&src[v][u];if(q&&q!=='.')o.push([i,j,q==='s'?'s':q==='S'?'S':q==='w'||q==='o'?q:+q])}return o});return T})();
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
