'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The music-room piano: it plays by itself every night and is sure that nobody has ever played it properly. The lid is
// its upper jaw, the keys are its lower teeth, the red felt key cover is its tongue, the strings hold the jaw up, and the
// metronome on its head keeps strict time. It wears a white bow tie because it is always about to give a concert.
{
  const C={lac:['#0c0d26','#191c42','#2f3570','#8c9ce0'],shine:'#dfe8ff',gold:['#7d4410','#d08a24','#ffc94a','#fff2b0'],iv:['#8d86ac','#cfc8d8','#f4eee2','#ffffff'],ebon:['#0b0c22','#1b1d40','#4a528c'],
    felt:['#5e0f2a','#a01c3c','#d83a54','#ff8a90'],wood:['#4a2412','#84481f','#c27c3a','#f0bd7c'],mouth:['#2c0c2c','#4a163e','#6e2450'],cloth:['#8a93c4','#bcc7ea','#e9eefc','#ffffff'],ink:'#0d0d26'};
  const EK={L:C.lac[1],l:C.lac[2],h:C.lac[3],k:C.ink,w:'#ffffff',i:C.iv[2],s:C.iv[1],y:C.gold[2],Y:C.gold[3],o:C.gold[1]};
  // the near eye. The far one is the same, a little smaller. They sit on top of the lid like a frog's
  const EYES={proud:['.....lhhhhl.....','...lhhhllllll...','..lhhllllllllL..','.lhlllllllllllL.','lhllllllllllllLL','kkkkkkkkkkkkkkkk','kwYykkkwwwwwwisk','kwyykkkwwwwwwisk','kwyykkkwwwwwiisk','.kwyykwwwwwwisk.','..kwwwwwwwiisk..','...kkwwwwiskk...','.....kkkkkk.....'],
    shut:['.....lhhhhl.....','...lhhhllllll...','..lhhllllllllL..','.lhlllllllllllL.','lhllllllllllllLL','lhllllllllllllLL','lhllllllllllllLL','llllllllllllllLL','klllllllllllllLk','.kkllllllllllkk.','..kkkkllllkkkk..','....kkkkkkkk....','................'],
    down:['.....lhhhhl.....','...lhhhllllll...','..lhhllllllllL..','.lhlllllllllllL.','lhllllllllllllLL','lhllllllllllllLL','kkkkkkkkkkkkkkkk','kwwwwwwwwwwwwisk','kwYykkkwwwwwiisk','.kwykkkwwwwwisk.','..kwkkkwwwiisk..','...kkwwwwiskk...','.....kkkkkk.....'],
    glare:['................','................','lhh.............','.lhhhhl.........','..kllhhhhll.....','.kkkkklllhhhhl..','.kwwkkkkklllhhll','kwYykkkwwkkkkllL','kwyykkkwwwwwwkkk','.kwyykwwwwwwisk.','..kwwwwwwwiisk..','...kkwwwwiskk...','.....kkkkkk.....'],
    wide:['.....kkkkkk.....','...kkwwwwwwkk...','..kwwwwwwwwwik..','.kwwwwwwwwwwwik.','kwwwyyywwwwwwwik','kwwyyyyywwwwwwik','kwwyykkywwwwwwik','kwwyykkywwwwwwik','kwwwyyywwwwwwisk','.kwwwwwwwwwwisk.','..kwwwwwwwiisk..','...kkwwwwiskk...','.....kkkkkk.....'],
    hurt:['.....lhhhhl.....','...lhhhllllll...','..lkkllllllkkL..','.lhlkkllllkklLL.','lhlllkkllkkllLLL','lhllllkkkkllllLL','lhllllkkkkllllLL','llllkkllllkkllLL','klkkllllllllkkLk','.kkllllllllllkk.','..kkkkllllkkkk..','....kkkkkkkk....','................']};
  const FAR=e=>e.map(r=>r.slice(0,4)+r.slice(6)).filter((_,i)=>i!==3); // two columns and a row smaller
  const NOTE={a:['...##..','...###.','...#.##','...#..#','...#...','.###...','####...','.##....'],b:['..#####','..#####','..#...#','..#...#','..#...#','.##..##','###.###','##..##.'],c:['...#...','...#...','...#...','...#...','.###...','####...','.##....']};
  const NC=[['#ffe27a','#fff6cf'],['#8fe6ff','#ffffff'],['#ff9ab8','#ffe0ea'],['#b8f0a0','#f0ffe4']];
  const note=(p,kind,x,y,c,edge='#1a1440')=>{const m=NOTE[kind],X=Math.round(x)-3,Y=Math.round(y)-4,on=(i,j)=>m[j]&&m[j][i]==='#';for(let j=-1;j<=m.length;j++)for(let i=-1;i<=7;i++)if(on(i,j))p(X+i,Y+j,j<3?c[1]:c[0]);else if(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1))p(X+i,Y+j,edge)};
  const CLEF=['....##...','...#..#..','...#..#..','...#.##..','...###...','..###....','.###.....','##.###...','#.#####..','#.#.#..#.','#..##..#.','.#..#.#..','..####...','....#....','.##.#....','.##.#....','..##.....'];
  // copy a sheet onto another: scaled about (px,py), then turned a degrees, then moved
  const put=(S,o,a,px,py,kx=1,ky=1,tx=0,ty=0,sep=1)=>{const r=rad(a),c=Math.cos(r),s=Math.sin(r),out=[];let x0=999,x1=-1,y0=999,y1=-1;
    for(let y=0;y<o.H;y++){const w=o.g[y];for(let x=0;x<o.W;x++)if(w[x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}}if(x1<0)return S;
    const X=[],Y=[];for(const u of[x0-1,x1+1])for(const v of[y0-1,y1+1]){const i=(u-px)*kx,j=(v-py)*ky;X.push(px+tx+i*c-j*s);Y.push(py+ty+i*s+j*c)}
    const X0=Math.max(1,Math.floor(Math.min(...X))),X1=Math.min(S.W-2,Math.ceil(Math.max(...X))),Y1=Math.min(S.H-2,Math.ceil(Math.max(...Y)));
    for(let y=Math.max(1,Math.floor(Math.min(...Y)));y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=x-tx-px,j=y-ty-py,u=Math.round(px+(i*c+j*s)/kx),v=Math.round(py+(-i*s+j*c)/ky),q=o.g[v]&&o.g[v][u];if(q)out.push([x,y,q])}
    return S.part(out,sep)};
  const HX_=188,HY=47,BLACK=new Set([0,1,3,4,5,7,8,10,11]); // the hinge of the jaw; the white keys that have a black one after them

  // how far a white key is down (+) or popped out of its place (-)
  const keyAt=(i,p)=>{const{kd=0,kw=-9,mess=0,stuck=0,t=0}=p;let d=kd*4;const w=Math.abs(i-kw);if(w<1.6)d=Math.max(d,4*(1-w/1.9));if(i===6)d=Math.max(d,stuck*5);if(mess)d-=mess*(fxRand(i,3+Math.floor(t/2))*9-2.5);return Math.round(d)};
  function metronome(T,x,y,a,open){ // a wooden pyramid with a swinging arm
    pxPoly(T,[[x-8,y],[x+8,y],[x+4,y-21],[x-4,y-21]],(q,w)=>{const u=(q-x+8)/16;return C.wood[u<.3?3:u<.62?2:1]},1);
    pxPoly(T,[[x-9,y],[x+9,y],[x+9,y-3],[x-9,y-3]],(q,w)=>w<y-2.4?C.gold[3]:q<x?C.gold[2]:C.gold[1],1);
    pxPoly(T,[[x-5,y-5],[x+5,y-5],[x+2.4,y-18],[x-2.4,y-18]],C.wood[0],0);for(let i=0;i<5;i++)T.part([[x-1,y-6-i*2.6,C.wood[2]],[x+1,y-6-i*2.6,C.wood[2]]],0);
    const q=rad(a-90),ex=x+Math.cos(q)*24,ey=y-4+Math.sin(q)*24;T.limb([x,y-4],[ex,ey],1.8,1.8,['#c4cbe6','#e8edfb','#ffffff','#ffffff'],0);T.blob([[x+Math.cos(q)*15,y-4+Math.sin(q)*15,3.2,2.8,C.gold]],1);
    T.blob([[x,y-22,3,2.2,C.gold]],1)}
  function leg(T,x,top,G,l=0,wide=0){const g=G-l; // a turned leg with a brass castor
    T.blob([[x,top+3,6+wide,4.6,C.lac],[x,top+7,3.8+wide*.5,4,C.lac]],1).limb([x,top+8],[x,g-7],5.4,3.6,C.lac,0);T.blob([[x,g-7,3.6,1.8,C.gold]],1);T.blob([[x-.5,g-3,3.2,3.2,C.gold]],1).part([[x-1,g-3,C.gold[0]],[x,g-3,C.gold[0]]],0)}
  function pianoDraw(p){
    const{lid=16,tilt=0,sq=0,eyes='proud',look=0,tongue=0,tl=1,met=0,foot=0,snap=0,vib=0,t=0,cover=0,legs=0,rise=0,off=0}=p,S=bossSheet(),B=bossSheet(),G=BG_-3;if(off)return S.done();
    const under=(x,y=HY)=>{const c=Math.cos(rad(lid)),s=Math.sin(rad(lid)),i=x-HX_,j=y-HY;return[HX_+i*c-j*s,HY+i*s+j*c]}; // where a point of the shut lid is now
    // legs at the back, then the lyre with its bow tie and the brass foot
    leg(B,146,72,G,legs>0?legs*3:0);leg(B,187,68,G,legs<0?-legs*3:0,1);
    // the inside of the mouth: a dark lining, the gold plate, and the strings that hold the jaw up
    const f=under(110),m=under(124,HY-3),e=[105,53];
    pxPoly(B,[[HX_+2,HY+6],[HX_,HY-4],m,[(m[0]*2+e[0])/3+5,(m[1]*2+e[1])/3],[(m[0]+e[0]*2)/3+6,(m[1]+e[1]*2)/3],[e[0]+7,60],[150,62]],(x,y)=>{const u=(HX_-x)/70;return C.mouth[(x+y)%2&&u>.62?2:u>.5?2:u>.22?1:0]},0);
    
    for(let i=0;i<8;i++){const x=118+i*8,lo=[x+4,x<144?56:HY+2],hi=under(x+7,HY+2),n=Math.max(4,Math.ceil(Math.hypot(hi[0]-lo[0],hi[1]-lo[1])));if(n<5&&lid<3)continue;
      if(7-i<snap){const l=Math.min(9,n*.4),o=[];for(let q=0;q<l*2;q+=.5){const a=q*.7;o.push([lo[0]+Math.cos(a)*(1+q*.22)-q*.2,lo[1]-q*.4+Math.sin(a)*(1+q*.2),C.iv[q%2<1?2:1]])}B.part(o,0);continue} // a broken one curls up
      const o=[];for(let q=0;q<=n;q++){const u=q/n,w=Math.sin(u*3.14)*vib*Math.sin(t*2.1+i*1.7)*2;o.push([lo[0]+(hi[0]-lo[0])*u+w,lo[1]+(hi[1]-lo[1])*u,i%3===1?C.gold[3]:q%4===3?C.iv[1]:C.iv[3]])}B.part(o,0)}
    {const A=[],q=under(118,HY+1),w=[109,52];for(let i=0;i<=60;i++){const u=i/60,X=q[0]+(w[0]-q[0])*u+Math.sin(u*3.14)*5,Y=q[1]+(w[1]-q[1])*u;for(let a=0;a<4;a++)A.push([X+a,Y,C.gold[a<1?3:a<2?2:a<3?1:0]])}B.part(A,1)} // the gold pillar of the harp
    // the case: a deep body behind, a thin key bed in front, all in black lacquer
    const lac=(x,y,top,bot)=>{const v=(y-top)/(bot-top),g=((x*1.4-y+t*0)%46+46)%46;return v<.09?C.shine:v<.2?C.lac[3]:g<5&&v<.75?C.lac[3]:g<9&&v<.8?C.lac[2]:v<.5?C.lac[2]:v<.82?C.lac[1]:C.lac[0]};
    pxPoly(B,[[148,46],[190,46],[197,51],[199,58],[196,66],[186,73],[148,75]],(x,y)=>x>193?C.lac[y<56?2:0]:lac(x,y,46,75),1);
    // the keys: ivory teeth with ebony between them
    pxPoly(B,[[92,53],[150,53],[150,64],[92,64]],C.ebon[0],0);
    for(let i=0;i<13;i++){const x=94+i*4,d=keyAt(i,p),o=[];for(let y=50+d;y<=62;y++)for(let a=0;a<3;a++)o.push([x+a,y,y===50+d?C.iv[3]:y>60?C.iv[1]:a===2?C.iv[1]:C.iv[2]]);if(d<0)for(let a=0;a<3;a++)o.push([x+a,62,C.iv[0]]);B.part(o,0)}
    for(let i=0;i<13;i++)if(BLACK.has(i)){const x=96+i*4,d=Math.round((keyAt(i,p)+keyAt(i+1,p))/2),o=[];for(let y=49+d;y<=56+d*.5;y++)for(let a=0;a<3;a++)o.push([x+a,y,a===0&&y<55+d*.5?C.ebon[2]:y===49+d?C.ebon[2]:C.ebon[a===2?0:1]]);B.part(o,0)}
    pxPoly(B,[[89,62],[150,62],[150,73],[97,74],[91,71]],(x,y)=>lac(x,y,62,74),1);
    for(const[a,b,y0]of[[88,94,50],[146,154,47]])pxPoly(B,[[a,y0+2],[a+2,y0],[b,y0],[b,66],[a,66]],(x,y)=>y<y0+1?C.shine:x<a+2?C.lac[3]:x<b-2?C.lac[2]:C.lac[0],1);
    B.map(['g.gg.g.g..gg.g.gg','gg.g.ggg.g.g.gg.g'],{g:C.gold[2]},112,66,0); // the maker's name in gold
    // lyre, bow tie, foot
    for(const s of[-1,1])B.limb([124+s*5,75],[124+s*2.4,84],2.4,2.4,C.gold,1);for(const s of[-1,0,1])B.part(Array.from({length:8},(_,j)=>[124+s*2,76+j,C.iv[2]]),0);
    pxPoly(B,[[118,83],[131,83],[129,89],[116,89]],(x,y)=>y<84?C.lac[3]:C.lac[x<122?2:1],1);
    {const O=bossSheet();O.limb([122,88],[111,89],3.4,4,C.gold,1).blob([[110,88.5,5,2.7,C.gold]],0);put(B,O,foot*34,121,88)}
    for(const s of[-1,1])pxPoly(B,[[124,76.5],[124+s*9,72+s*.4],[124+s*9,82-s*.4],[124,78.5]],(x,y)=>C.iv[y<75?3:y<79?2:1],1);B.blob([[124,77.4,2.4,2.6,C.iv]],1);
    leg(B,99,73,G,legs>0?0:0);
    // the lid, drawn shut and then opened
    const L=bossSheet(),N=bossSheet();metronome(N,162,35,met);put(L,N,-Math.min(16,Math.max(4,lid))*.75,162,35);
    pxPoly(L,[[91,51],[89,45],[91,39],[98,35],[112,33],[140,32],[168,33],[186,37],[196,42],[197,47],[190,48],[100,47],[97,51]],(x,y)=>{const top=x<98?35+(98-x)*.9:x<140?35-(x-98)*.07:x<168?32+(x-140)*.036:33+(x-168)*.32,v=(y-top)/(48-top),g=((x+y*.8)%52+52)%52;return x<93?C.lac[y<44?3:1]:v<.1?C.shine:v<.22?C.lac[3]:g<4?C.lac[3]:g<8?C.lac[2]:v<.45?C.lac[2]:v<.8?C.lac[1]:C.lac[0]},1);
    for(let x=99;x<186;x++)L.part([[x,46,C.gold[x%16<2?3:2]],[x,47,C.gold[x%16<2?2:1]]],0); // the long brass hinge is its lip
    for(const x of[104,122,140,158,176])L.part([[x,45,C.gold[1]],[x+1,45,C.gold[3]]],0);
    L.blob([[95,42,2.4,2.8,C.gold]],1).part([[95,41,C.ink],[95,42,C.ink],[95,43,C.ink],[94,43,C.ink]],0); // a keyhole for a nose
    put(B,L,lid,HX_,HY);
    {const E=EYES[eyes],a=under(140,34),b=under(121,34);B.map(FAR(E),EK,Math.round(a[0])-7+look,Math.round(a[1])-9,1).map(E,EK,Math.round(b[0])-8+look,Math.round(b[1])-9,1)}
    // the tongue: the red felt that covers the keys, hanging out of the corner of the mouth
    if(tl>0){const O=[],n=Math.round(31*tl);B.limb([119,53],[107,48],5,9,C.felt,1);for(let i=0;i<n;i++){const u=i/31,sw=Math.sin(u*2.6-t*.25)*1.6*u+tongue*u*u*16,y=45+i-Math.abs(tongue)*u*u*7,e=n-1-i,w=i<3?[3,4.6,5.5][i]:e<4?[3,4.4,5.2,5.7][e]:6;
      for(let a=-Math.floor(w);a<=w;a++){const m=a===0&&i>5&&e>5;O.push([106+sw+a,y,e<2?C.gold[(a&1)?3:1]:e===2?C.gold[2]:m?C.felt[1]:C.felt[a<-3||i<2?3:a<3?2:1]])}}B.part(O,1)}
    if(cover){ // under the dust sheet: it hangs from whatever is highest in each column
      const top=[];for(let x=0;x<200;x++){let y=0;while(y<BG_-3&&!B.g[y][x])y++;top[x]=y+3}const O=[],ease=[];for(let x=80;x<200;x++){let m=99;for(let d=-7;d<=7;d++){const q=top[Math.min(199,Math.max(0,x+d))]+Math.abs(d)*1.1;if(q<m)m=q}ease[x]=m-2}
      for(let x=84;x<200;x++){const fold=Math.sin(x*.34+Math.sin(x*.11)*2+t*.12),bot=BG_-2+Math.round(Math.sin(x*.5+t*.4)*1.6);for(let y=Math.round(ease[x]);y<=bot;y++){const v=(y-ease[x])/40,l=.75-v*.35+fold*(.15+v*.45);O.push([x,y,C.cloth[y<ease[x]+1.5?3:l>.72?3:l>.35?2:l>.02?1:0]])}}
      const e1=under(121,33),e2=under(140,32),on=cover>1;S.part(O,1);if(on)for(const[q,r]of[[e1,5.4],[e2,4.4]])S.blob([[q[0],q[1]+3,r,r,['#e8b84a','#ffd25e','#ffe27a','#fff6cf']]],1).part([0,1,2,3,4,5].map(i=>[q[0]-3+i%2,q[1]+2+(i>>1),C.ink]),0);return clipGround(S).done()}
    put(S,B,tilt,HX_,G,1+sq*.004,1-sq*.011,0,3);return clipGround(S).done();
  }

  // ---- moves
  const P0={dx:0,y:0,lid:16,tilt:0,sq:0,eyes:'proud',look:0,tongue:0,tl:1,met:0,foot:0,snap:0,vib:0,t:0,cover:0,legs:0,off:0,kd:0,kw:-9,mess:0,stuck:0};
  const tick=(k,n=9,a=26)=>Math.sin(k/n*Math.PI)*a,run=k=>{const q=k%26;return q<13?q:25-q};
  const HIT={dx:6,lid:17,tilt:6,mess:1,eyes:'hurt',tongue:-1,met:-48,vib:1,sq:-4,legs:1};
  const ESC=[5,11,8,15,10,27];
  const M=MONSTERS.piano=boss4(pianoDraw,P0,{
    // a ghost in a white sheet rolls in and looks round... it is only the dust cover. Off it goes, and a flourish
    arrive:[[(k,u)=>({cover:1,lid:5,dx:118*Math.pow(1-u,1.7),t:k,tilt:0}),16],[(k)=>({cover:1,lid:5,t:16+k*.3}),5],[k=>({cover:2,lid:9,t:18,look:0}),9,4],[k=>({cover:2,lid:4,t:18+k,sq:3}),4,3],
      [{lid:21,tilt:4,sq:-2,eyes:'wide',tl:.35,met:30,vib:1,mess:.4},3,2,'back'],[(k,u)=>({lid:20-k*.25,tilt:2*(1-u),eyes:'shut',kw:u*15-1,vib:1,met:tick(k,4),t:k}),14,2],[{lid:9,sq:6,kd:1,eyes:'shut'},3,1,'in'],[{lid:20,eyes:'proud'},5,3],[{},4,4]],
    // it plays a run, one key sticks, it looks down at it, stamps its foot, and the key jumps back up
    idle:[[(k,u)=>{const play=k<34||k>62,st=k>=34&&k<56;return{met:st?tick(34,9)*(k<40?1-(k-34)/6:0):tick(k<34?k:k-22),kw:play?run(k<34?k*.62:(k-62)*.7+2):-9,vib:play?.6:k===56||k===57?1:0,lid:16+(st?(k<52?-2:3):Math.sin(k*.35)*1.6),eyes:st?(k<38?'wide':k<52?'down':'shut'):k===12||k===13||k>=68&&k<72?'shut':'proud',stuck:st?1:0,foot:k>=46&&k<52?1:k===52?.5:0,sq:k>=53&&k<56?3:0,look:st&&k>40?-1:0,t:k,tongue:Math.sin(k*.18)*.12}},76]],
    // it rears up on its back leg and comes down on every key at once
    chord:[[{tilt:11,lid:5,eyes:'shut',met:-30,foot:1,mess:.25,tongue:.3},8,6],[k=>({tilt:12+wob(k,.5),lid:4,eyes:'glare',met:-34,foot:1,mess:.3,tongue:.3,t:k}),6],[{tilt:-4,lid:27,sq:9,kd:1,eyes:'glare',vib:1,tongue:-.9,met:40},2,2,'in'],
      [k=>({tilt:-3,lid:25-k*.3+wob(k,.8),sq:6,kd:1,eyes:'glare',vib:1,tongue:-.7,met:40,t:k*3}),12],[{lid:14,eyes:'shut',met:-10},6,4],[{},6,5]],
    // it sings a line of music over the student's head... stops the metronome... and shuts its mouth
    score:[[{lid:6,eyes:'shut',sq:3,met:20},5,4],[(k,u)=>({lid:17+Math.sin(k*1.05)*5,tilt:1.5+Math.sin(k*.52)*1.5,sq:1+Math.cos(k*1.05)*1.5,eyes:k%6<4?'proud':'shut',kw:run(k*.9),vib:1,met:tick(k,3,30),t:k,tongue:Math.sin(k*.5)*.4}),24,3],[{lid:19,tilt:4,eyes:'wide',met:0,look:-1,foot:1,tl:.8},8,3],
      [{lid:-1,tilt:-3,sq:7,eyes:'glare',met:0,tl:.7,kd:1},2,1,'in'],[k=>({lid:0,tilt:-2,sq:5-k*.3,eyes:'glare',met:tick(k,3,8),tl:.7,t:k}),10],[{lid:20,eyes:'proud'},5,4],[{},5,4]],
    hurt:[[HIT,6,1],[{lid:7,tilt:-2,mess:.7,eyes:'wide',tongue:.6,met:30,dx:3,t:4},4,3],[{},4,3]],
    // ping. ... ping ping ping. The jaw comes down on its own tongue, and it rolls off, out of tune
    escape:[[HIT,ESC[0],1],[k=>({lid:15,eyes:k<3?'wide':'down',snap:k<3?0:1,vib:k>2&&k<7?1:0,t:k,met:0,mess:.12}),ESC[1],2],[k=>({lid:14+wob(k,.7),eyes:'wide',snap:1,look:k%8<4?-1:1,met:0,sq:2,t:k}),ESC[2]],
      [k=>({lid:14-k*.35+(k%2?2:0),eyes:'wide',snap:1+Math.floor(k/2),vib:1,t:k,tilt:wob(k,.8),met:wob(k,14)}),ESC[3]],[k=>({lid:k<1?6:-2,snap:8,eyes:k<2?'hurt':k<8?'hurt':'wide',sq:k<3?10:4,tl:.75,tongue:k<3?-.5:0,met:-60,mess:.5,t:k}),ESC[4]],
      [(k,u)=>({dx:128*u*u,lid:k%6<3?5:-1,snap:8,eyes:'hurt',tl:.75,tongue:-.8,mess:1,t:k,tilt:wob(k>>1,2.2),legs:wob(k>>1,1),met:wob(k>>1,50)}),ESC[5]-2],[{off:1,dx:130},2]]
  },{hits:{chord:26,score:39},shake:{arrive:54,chord:15,score:37},gone:80});

  // ---- what the moves throw about: piano keys out of the ground, a line of music, the dust sheet, broken strings
  const KX=i=>84-i*7,IV=C.iv;
  const bigKey=(p,x,h,black)=>{h=Math.round(h);if(h<1)return;const w=black?4:6;for(let j=0;j<=h;j++)for(let i=-1;i<=w;i++){const e=i<0||i===w||j===h;p(x+i,GY+1-j,e&&(j<h||i>=0&&i<w)?'#1a1440':e?null:black?(j>=h-2?'#7c86c8':i<1?C.ebon[2]:C.ebon[1]):j>=h-3?(j===h-1?'#ffffff':IV[3]):i<2?IV[2]:i<4?IV[2]:IV[1])}
    if(!black&&h>5)for(let i=0;i<w;i++)p(x+i,GY+1-h+4,IV[0])};
  BOSS_FX.piano=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=MON_AT_;
    if(mv==='arrive'){for(let i=0;i<5;i++)puff(p,k-3-i*3,x+70-i*20,GY,5,BC.snow,i);
      const u=k-34;if(u>=0&&u<22){ // the sheet flies off up and to the right, like the ghost it wanted to be
        const X=150+u*3.4,Y=34-Math.sin(Math.min(1,u/9)*1.57)*22+u*u*.05,fl=Math.sin(u*.9);for(let i=-26;i<=26;i++){const d=Math.abs(i)/26,h=Math.sqrt(1-d*d)*13,len=16+Math.sin(i*.5+u*.8)*4+d*4;for(let j=-h;j<=len;j++){const f=Math.sin(i*.42+j*.05+u*.7),e=j<-h+1||j>len-1||Math.abs(i)>25;{const c=e?'#4a5490':C.cloth[f>.45?3:f>-.35?2:1],a=X+i+Math.round(j*.35),b=Y+j-Math.round(i*.18);p(a,b,c);p(a+1,b,c)}}}}
      puff(p,k-34,110,GY,10,BC.snow,4);puff(p,k-34,180,GY,10,BC.snow,5);bits(p,k-34,150,50,18,C.cloth,{sp:4,up:2,seed:4});
      for(let i=0;i<5;i++){const q=k-38-i*2;if(q>=0&&q<16)note(p,'abcab'[i],96-q*1.2-i*3+Math.sin(q*.5+i)*3,40-q*2-i*2,NC[i%4])}
      puff(p,k-54,100,GY,8);puff(p,k-54,186,GY,8,BC.snow,3);ring(p,k-54,140,GY+2,24,70,BC.gold,.2,8)}
    if(mv==='idle'){const q=k%76;for(const[a,c]of[[4,0],[16,1],[28,2],[66,3]]){const u=q-a;if(u>=0&&u<18)note(p,'abca'[c],98-u*.7+Math.sin(u*.5)*2.5,36-u*1.3,NC[c])}
      const s=q-34;if(s>=0&&s<8){for(const a of[-2.4,-1.57,-.7])for(let d=3;d<6;d++)p(119+Math.cos(a)*(d+s*.4),44+Math.sin(a)*(d+s*.4),s<4?'#ff7d92':'#a01c3c')}
      puff(p,q-52,106,GY,6);bits(p,q-52,106,GY-2,8,BC.snow,{sp:2.4,up:1.6,seed:3,life:8});if(q>=53&&q<62)note(p,'c',119,46-(q-53)*2.4,NC[0])}
    if(mv==='chord'){puff(p,k-3,186,GY,7);const s=k-15;puff(p,s,99,GY,11);puff(p,s,146,GY,9,BC.snow,2);ring(p,s,122,GY+2,12,52,BC.gold,.22,8);star(p,s,99,GY-6,11,BC.gold);
      // the keyboard rises out of the snow and a wave runs along it, step by step, to the student
      if(s>=0&&s<30){const h=[],lay=i=>{const a=s-i*.7;return a<0?0:Math.min(3,a)*(s>23?Math.max(0,1-(s-23)/5):1)};for(let i=0;i<11;i++){const v=(s-i*1.25-.5)/5.5;h[i]=lay(i)+(v>0&&v<1?Math.sin(v*3.14)**.8*(13+i*2.1):0)}
        for(let i=10;i>=0;i--)if([0,1,3,4,5,7,8].includes(i%7)&&i<10)bigKey(p,KX(i)-3,Math.max(h[i],h[i+1])*.96+(h[i]>2?5:0),1);
        for(let i=10;i>=0;i--)bigKey(p,KX(i),h[i],0)}
      for(let i=0;i<8;i++)puff(p,s-i*1.25-1,KX(i)+3,GY,4.5,BC.snow,i);
      star(p,s-11,HX+4,GY-22,18,BC.gold);bits(p,s-11,HX+2,GY-20,22,BC.gold,{sp:4,seed:5});for(let i=0;i<6;i++){const u=s-11-i*.5;if(u>=0&&u<16)note(p,'abcbac'[i],HX-20+i*10+(i-2.5)*u*.7,GY-28-Math.sin(Math.min(1,u/12)*3.14)*22+u*.6,NC[i%4])}}
    if(mv==='score'){const s=k-7,mx=100,my=44,Y=X=>{const u=Math.max(0,Math.min(1,(mx-X)/62));return my-(my-20)*u*u*(3-2*u)+Math.sin(X*.1-Math.min(k,33)*.3)*(k<30?3:1.4)*(1-u*.4)};
      const reach=Math.min(98,s*8),off=k>=37?(k-37)/11:0;
      if(s>=0&&off<1)for(let l=0;l<5;l++)for(let d=0;d<reach;d++){const X=mx-d;if(fxRand(d>>1,l)<off*1.2)continue;const f=Math.min(1,d/14);p(X,Y(X)+(l-2)*4*f+(off?off*off*14:0),l===2?'#ffffff':'#c4d4ff')}
      if(s>11&&off<.4)CLEF.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')p(4+i,Math.round(Y(8))-9+j,j<8?'#ffffff':'#ffe27a')})) // a clef
      for(let i=0;i<7;i++){const go=11+i*2.7,X1=22+i*10,u=Math.min(1,(k-go)/9);if(k<go)continue;const line=(i*2%5-2)*4;let X=mx-(mx-X1)*(1-(1-u)**2),yy=Y(X)+line*Math.min(1,u*2);
        if(k>=37){const v=(k-37)/3;if(v>=1)continue;const tx=HX-14+i*6,ty=GY-14-i%3*6;X=X1+(tx-X1)*v;yy=Y(X1)+line+(ty-Y(X1)-line)*v*v;for(let q=1;q<5;q++)p(X-(tx-X1)*.1*q,yy-9-q*4,NC[i%4][1])}
        else if(k>=29)yy+=wob(k+i,k>33?1:0)-Math.max(0,k-33);note(p,'abcacba'[i],X,yy,NC[i%4])}
      if(k>=29&&k<37){const q=k-29,X=52,yy=7;for(let a=-5;a<=5;a++)p(X+a,yy-Math.sqrt(30-a*a)*.9+5-1,q<6?'#ffffff':'#c4d4ff'),p(X+a,yy-Math.sqrt(30-a*a)*.9+5,'#ffffff');p(X,yy+4,'#ffffff');p(X+1,yy+4,'#ffffff');p(X,yy+5,'#ffffff');p(X+1,yy+5,'#ffffff')} // a hold sign: silence
      puff(p,k-37,96,GY,8);star(p,k-37,96,50,10,BC.gold);star(p,k-40,HX+2,GY-20,19,BC.gold);star(p,k-41,HX-10,GY-10,11,['#2a7fc4','#8fe6ff','#d6f6ff','#ffffff']);star(p,k-41,HX+16,GY-12,11,['#a01c3c','#ff9ab8','#ffe0ea','#ffffff']);ring(p,k-40,HX+2,GY+2,10,52,BC.gold,.24,9);
      bits(p,k-40,HX+2,GY-14,26,BC.gold,{sp:4.4,up:2.4,seed:7,life:14});for(let i=0;i<5;i++){const u=k-41;if(u>=0&&u<13)note(p,'cabca'[i],HX+(i-2)*(8+u*2.4),GY-18-Math.sin(u/13*3.14)*(14+i%2*8)+u*.8,NC[(i+1)%4])}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){bits(p,k,x-34,GY-50,14,IV,{sp:3,seed:2});for(let i=0;i<4;i++){const u=k-i;if(u>=0&&u<13)note(p,'abca'[i],104+i*9+(i-2)*u*1.2,38-Math.sin(u/13*3.14)*16+u*.5,NC[i])}}
    if(mv==='escape'){const at=i=>ESC.slice(0,i).reduce((a,b)=>a+b,0),ping=(t,i)=>{const u=k-t;if(u<0||u>9)return;const X=178-i*8,Y0=36-i*3;for(let q=0;q<16;q++){const a=q*.5+u*.8;p(X-u*2.6+Math.cos(a)*(1+q*.24),Y0-u*3+q*.7+Math.sin(a)*(1+q*.2),q%3?'#ffffff':'#ffe27a')}star(p,u,X,Y0+4,6,BC.gold)};
      ping(at(1)+3,0);for(let i=1;i<8;i++)ping(at(3)+i*2,i);const s=k-at(4);puff(p,s-1,99,GY,11);puff(p,s-1,186,GY,10,BC.snow,2);ring(p,s-1,140,GY+2,20,78,BC.snow,.22,9);star(p,s-1,100,48,15,BC.gold);if(s>2&&s<24)for(let i=0;i<4;i++){const a=k*.4+i*1.57;star(p,1,132+Math.max(0,s-10)**2*.18+Math.cos(a)*20,20+Math.sin(a)*5,3,BC.gold)}
      const g=k-at(5);for(let i=0;i<7;i++){puff(p,g-3-i*3,104+i*i*2.2,GY,6,BC.snow,i);const u=g-4-i*3;if(u>=0&&u<16)note(p,'cabacba'[i],96+i*i*2+Math.sin(u*.9+i)*4,54-u*1.1,[['#8a9a5a','#c4cf8a'],['#8a6aa8','#c4a4dc']][i%2],'#241a34')}
      for(let i=0;i<5;i++){const u=g-2-i*4;if(u>=0&&u<20){const X=100+i*i*3+u*.6,v=Math.min(1,u/8),Y=GY-34+34*v*v-(u>8?Math.abs(Math.sin((u-8)*.5))*4*(1-(u-8)/12):0);for(let a=0;a<3;a++)for(let b=0;b<7;b++)p(X+(u<8&&u%4<2?b:a),Y-(u<8&&u%4<2?a:b),i%2?C.ebon[1]:IV[b?2:3])}}}
  };
}
if(typeof module!=='undefined')module.exports={};
