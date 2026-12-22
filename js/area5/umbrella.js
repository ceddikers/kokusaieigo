'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- One-legged umbrella: an old paper umbrella somebody left at the inn a hundred years ago. It grew an eye and a leg while it
// waited. It cannot bear snow on its paper, and the only thing it knows how to do to people is to be over their heads.
{
  const W0=112,H0=100,X0=56,G0=86,sheet=()=>pxSheet(W0,H0),PI=Math.PI,R=Math.round,mix=(a,b,u)=>a+(b-a)*u;
  const C={
    red:['#6a1534','#ad2140','#dc4650','#f98f74'],ring:['#a3765e','#dcb888','#f6e2b6','#fff8e2'],back:['#8a5f4c','#c49a6e','#e9cb98','#fbe9c4'],lac:['#1a1328','#36274a','#5b4872','#a08fba'],
    bam:['#75451f','#b57c3c','#e6b765','#ffe6a4'],skin:['#a05638','#d88f5c','#f5c08c','#ffe3bd'],geta:['#5f3520','#9a6236','#cd9553','#f2c887'],patch:['#4a5a9a','#6c80c4','#93a8e2','#c4d4fa'],snow:['#8f9fcf','#c6d3f0','#eef4ff','#ffffff'],
  };
  const BALL=['....kkkkk....','..kkwwwwwkk..','.kwwwwwwwwwk.','kwwwwwwwwwwsk','kwwwwwwwwwwsk','kwwwwwwwwwwsk','kwwwwwwwwwwsk','kwwwwwwwwwssk','.kwwwwwwwssk.','..kksssskkk..','....kkkkk....'];
  const IRIS=['.kkkk.','kkggkk','kgkkGk','kgkkGk','kkGGkk','.kkkk.'],DOT=['.kk.','kkkk','kkkk','.kk.'];
  const LIDS={
    sly:['....rrrrr....','..rrrrrrrrr..','.rrrrrrrrrrr.','rrrrrrrrrrrrr','kkkkkkkkkkkkk'],
    cross:['.............','.rrrr........','.rrrrrrr.....','rkkkrrrrrrrr.','...kkkkrrrrrr','......kkkkkkk'],
    shut:['.............','.............','.............','.............','kk.........kk','.kkk.....kkk.','...kkkkkkk...','..k...k...k..','.k....k....k.','.............'],
    hurt:['.............','kkk..........','..kkkk.......','.....kkkk....','........kkkk.','........kkkk.','.....kkkk....','..kkkk.......','kkk..........','.............'],
    dizzy:['....kkkkk....','..kkwwwwwkk..','.kwwkkkkkwwk.','kwwkwwwwwkwwk','kwkwwkkkwwkwk','kwkwkwwkwwkwk','kwkwkwwwwkwwk','kwwkwkkkkwwwk','.kwwkwwwwwwk.','..kkwkkkkkk..','....kkkkk....'],
  };
  const MOUTHS={flat:['.......','.kkkkk.'],smirk:['kk....kk','.kkkkkk.','..kwwk..'],grin:['kkkkkkkkk','kwmwmwmwk','.kmmmmmk.','..kkkkk..'],o:['.kkk.','kmmmk','kmmmk','kmmmk','.kkk.'],wail:['.kkkkkk.','kmmmmmmk','kmmmmmmk','kkk..kkk'],pout:['..kkkk..','.k....k.']};
  // the shape of the paper: W out to the rib ends, D down to them, P how round it is
  const shape=o=>({W:mix(8.5,38,o),D:mix(41,21,o),P:mix(.82,.5,o)});

  function canopy(T,X,A,o,spin,inv,snow,tear){
    const{W,D,P}=shape(o),px=[],tips=[],n=PI/6,dir=inv?-1:1,B=inv?C.back:C.red;
    for(let j=0;j<=D+7;j++){const half=W*Math.pow(Math.min(1,j/D),P);for(let i=-Math.ceil(half);i<=half;i++){const u=Math.max(-1,Math.min(1,i/(half+.01))),f=Math.acos(-u),q=(f+spin+PI*8)/n,fr=q-Math.floor(q),sag=Math.sin(PI*fr),hem=D+Math.sin(f)*(inv?1:2+o*3.4)-sag*(1.6+o*2.2);
      if(j>hem)continue;const gap=Math.min(fr,1-fr)*n*Math.sin(f)*half,rib=gap<.62&&j>3,t=j/D,pan=((Math.floor(q)%12)+12)%12;
      if(tear&&(pan===8&&t>.5||pan===11&&t>.72&&fr>.4))continue; // a panel gone
      const l=-.62*u+(.5-fr)*(.75-o*.3)+(.55-t)*.55,s=l>.62?3:l>.02?2:l>-.6?1:0,ringed=!inv&&t>.68&&t<.9;
      let c=(ringed?C.ring:B)[s];if(rib)c=inv?C.bam[Math.min(3,s+1)]:(ringed?C.ring:B)[Math.max(0,s-1)];if(t<.1)c=C.lac[s];
      // an old hole, mended with blue paper and big stitches
      if(!inv&&pan===7&&t>.5&&t<.74&&fr>.16&&fr<.9){c=C.patch[s];if((j+R(fr*9))%4===0&&(fr<.3||fr>.76||t<.55||t>.69))c='#ffffff'}
      px.push([X+i,A+dir*j,c]);if(rib&&j>hem-1.2)tips.push([X+i,A+dir*j,u])}}
    T.part(px,1);
    for(const[a,b]of tips)T.part([[a,b+dir,C.bam[2]],[a,b+dir*2,C.bam[inv?3:1]],...(inv?[[a,b-3,C.bam[2]],[a,b-4,C.bam[1]]]:[])]);
    if(!inv){T.limb([X,A-1],[X,A-5],3.4,2.4,C.lac,1).blob([[X,A-6,2,2,C.bam]],1);
      if(snow>0){const s=[];for(let i=-R(W*.86);i<=W*.8;i++){const y=A+D*Math.pow(Math.abs(i)/W,1/P),h=snow*(4.8*(1-(i/W)**2)*(.75+Math.sin(i*.62+1)*.35)+1);for(let j=-h;j<=1;j++)if(h>.5)s.push([X+i,y+j,C.snow[j<-h*.3?3:j<.3?2:1]])}
        for(let j=-snow*3.2;j<=1;j++)for(let i=-4;i<=4;i++)if((i/(2+snow*2))**2+(j/(1+snow*3.2))**2<=1)s.push([X+i,A-7+j,C.snow[j>0?1:i<1?3:2]]);T.part(s,1)}}
  }
  function eye(T,X,Y,kind,look,turn,mouth){
    const sq=Math.cos(turn);if(sq<.3)return;const K={k:'#260d1c',w:'#ffffff',s:'#d6cfe6',g:'#ffd44a',G:'#e08a1e',r:C.red[2],m:'#7a1630'},rows=BALL.map(r=>[...r]);
    const stamp=(m,a,b)=>m.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.'&&rows[b+j]&&'ws'.includes(rows[b+j][a+i]))rows[b+j][a+i]=c}));
    if(kind==='wide')stamp(DOT,4+look[0],4+look[1]);else if(kind!=='hurt'&&kind!=='dizzy'){stamp(IRIS,3+look[0],3+look[1]);rows[4+look[1]][4+look[0]]='w'}
    if(kind==='hurt'||kind==='shut')for(const r of rows)r.fill('.');
    if(LIDS[kind])LIDS[kind].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')rows[j][i]=c}));
    const lay=(m,x,y,sep)=>{const w=m[0].length,n=Math.max(2,R(w*sq));T.map(m.map(r=>Array.from({length:n},(_,i)=>r[Math.min(w-1,Math.floor(i/n*w))]).join('')),K,R(x-n/2),y,sep)};
    lay(rows.map(r=>r.join('')),X,R(Y-5),kind==='hurt'||kind==='shut'?0:1);if(mouth&&MOUTHS[mouth])lay(MOUTHS[mouth],X-1,R(Y+8),0);
  }
  const board=(x,y)=>{const o=[];for(let i=-11;i<=9;i++)for(let j=0;j<4;j++)if(!((j===0||j===3)&&(i===-11||i===9)))o.push([x+i,y+1+j,C.geta[j===0?3:j===1?((i+30)%6===0?1:2):j===2?((i+27)%7<2?0:1):0]]);for(const t of[-8,3])for(let i=0;i<5;i++)for(let j=0;j<4;j++)o.push([x+t+i,y+5+j,C.geta[i<1?3:i<3?1:0]]);return o};
  const STRAP=['#7c1830','#c42f48','#ee6474','#ffc0b8'],strap=(x,y)=>[[-6,1,1],[-6,0,2],[-5,-1,3],[-4,-2,2],[-3,-3,3],[-2,-3,2],[-1,-3,2],[0,-2,1],[1,-1,1],[2,0,1],[2,1,0],[-5,0,1],[-4,-1,1],[-3,-2,1],[-2,-2,1],[-1,-2,1],[0,-1,0],[1,0,0]].map(([a,b,c])=>[x+a,y+b,STRAP[c]]);
  function draw(p){
    const{x=0,open=.42,spin=0,tilt=0,crouch=0,kick=0,foot=0,snow=0,look=[0,0],eyes='open',mouth='flat',inv=0,tear=0,leg=1,shoe=1,nod=0,bend=0,tuck=0,bury=0,face=1}=p,S=sheet(),B=sheet(),X=X0+x+1,G=G0-1;
    const A=G-60+crouch,kx=X+kick*.55+crouch*.5,fx=X-1+kick,fy=G-8-tuck,{W,D,P}=shape(open);
    // the bamboo pole turns into a leg, and the leg ends in a clog
    if(leg){B.limb([X,A+6],[X,A+36],2.8,2.8,C.bam);const my=(A+35+fy)/2;B.limb([X,A+34],[kx-1,my],6.6,5.4,C.skin,1).limb([kx-1,my],[fx+2,fy-2],5.8,3.6,C.skin,0);
      const F=sheet();if(shoe)F.part(board(fx,fy),1);F.blob([[fx-2,fy-.6,7.2,2.8,C.skin],[fx+2,fy-2.6,3.4,3.2,C.skin,1]],1).part([[fx-6,fy-1,C.skin[1]],[fx-6,fy,C.skin[0]],[fx-6,fy+1,C.skin[0]]]);
      if(shoe)F.part(strap(fx,fy));B.lay(F,foot,fx+1,fy-1,1)}
    const K=sheet(),ay=inv?A+19:A+nod;canopy(K,X,ay,open,spin,inv,snow,tear);
    if(face){const ey=inv?ay-D*.55:ay+D*(.40+open*.12),hw=W*Math.pow((inv?.55:.5),P),turn=spin-.2;eye(K,X+Math.sin(turn)*hw*.62,ey,eyes,look,turn,mouth)}
    B.lay(K,bend,X,A+36,1);S.lay(B,tilt,X,G-28);
    for(let r=G0+1-bury;r<H0;r++)S.g[r].fill(null);
    if(bury)S.blob([[X-6,G0+1-bury,6,3.4,C.snow],[X+5,G0+1-bury,7,4,C.snow],[X-1,G0+2-bury,7,4,C.snow,1]],1);
    return S.done();
  }
  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/(n-1)));
  const HERE=-107; // over the student's head
  const M=MONSTERS.umbrella={draw,w:W0,h:H0,x:X0,g:G0,land:20,gone:62,moves:{
    // falls point first out of the sky and sticks in the snow like something left behind. Then the clog on its handle wiggles
    arrive:[...N(4,i=>[{dx:4,rise:78-i*24,tilt:180,open:0,eyes:'shut',face:0},1]),[{dx:4,rise:-6,bury:6,tilt:186,open:.04,face:0},1],[{dx:4,rise:-6,bury:6,tilt:173,open:.02,face:0},2],[{dx:4,rise:-6,bury:6,tilt:183,open:0,face:0},2],[{dx:4,rise:-6,bury:6,tilt:180,open:0,face:0},7],
      [{dx:4,rise:-6,bury:6,tilt:180,open:0,eyes:'shut',mouth:'',foot:14},3],[{dx:4,rise:-6,bury:6,tilt:180,open:.04,eyes:'open',mouth:'',foot:-10,look:[2,0]},4],[{dx:4,rise:-6,bury:6,tilt:180,open:.04,eyes:'open',mouth:'',foot:8,look:[-1,1]},4],[{dx:4,rise:-9,bury:9,tilt:180,open:.1,crouch:3,eyes:'shut',mouth:''},2],
      [{dx:3,rise:16,tilt:130,open:0,eyes:'wide',mouth:'o',kick:5},1],[{dx:2,rise:20,tilt:60,open:.1,eyes:'wide',mouth:'o',kick:4},1],[{dx:1,rise:12,tilt:16,open:.3,eyes:'wide',mouth:'o'},1],[{crouch:9,open:.62,eyes:'shut',mouth:'grin',spin:.1},2],[{crouch:3,open:.5,eyes:'sly',mouth:'grin'},4],[{},3]],
    // the snow settles on it, which it hates; it glares up, wobbles on its one leg, and spins the lot off
    idle:[...N(14,(i,u)=>[{snow:Math.min(1,u*1.05),tilt:R(Math.sin(i*.9)*2.4),kick:R(Math.sin(i*.9+2)*1.4),open:.42+Math.sin(i*.5)*.015,eyes:i===6?'shut':i>9?'cross':'open',look:i>9?[0,-1]:i>3&&i<9?[2,0]:[0,0],mouth:i>8?'pout':'flat',crouch:i>9?1:0},3]),
      [{snow:1,crouch:2,open:.38,eyes:'cross',look:[0,-1],mouth:'pout'},1],[{snow:1,crouch:3,open:.33,eyes:'cross',look:[0,-1],mouth:'pout'},1],[{snow:1,crouch:5,open:.29,eyes:'cross',look:[0,-1],mouth:'pout'},4],[{snow:.9,crouch:4,open:.34,eyes:'shut',mouth:'pout'},1],[{snow:.8,crouch:3,open:.39,eyes:'shut',mouth:'grin'},1],...N(13,(i,u)=>[{spin:i*PI/3,crouch:R(2-Math.sin(u*PI)*3),open:[.45,.5,.56][i]||(i>9?[.55,.5,.45][i-10]:.6),eyes:'shut',mouth:'grin'},1]),
      [{open:.42,eyes:'sly',mouth:'smirk',tilt:-3,crouch:2},3],[{open:.3,eyes:'sly',mouth:'smirk'},8],[{eyes:'shut'},2],[{},4]],
    // leaps furled like a rocket, SNAPS open, sails over on the wind, and shuts itself on the student's head
    attack:[[{crouch:5,open:.24,eyes:'sly',mouth:'smirk',look:[-1,0]},3],[{crouch:12,open:.02,eyes:'sly',mouth:'grin',tilt:-4,look:[-1,0]},5],[{dx:-12,rise:18,open:0,tilt:-24,eyes:'open',mouth:'o',kick:5,foot:30},1],[{dx:-28,rise:30,open:0,tilt:-20,eyes:'open',mouth:'o',kick:6,foot:30,tuck:4},1],
      [{dx:-40,rise:27,open:1,tilt:-8,eyes:'wide',mouth:'grin',kick:3,foot:10,tuck:8},2],[{dx:-56,rise:28,open:.94,tilt:12,eyes:'open',mouth:'grin',kick:-4,look:[-1,1],tuck:9},2],[{dx:-74,rise:26,open:.97,tilt:5,eyes:'open',mouth:'grin',look:[-1,1],tuck:9},2],[{dx:-92,rise:25,open:.95,tilt:-9,eyes:'open',mouth:'grin',kick:4,look:[-1,1],tuck:10},2],[{dx:HERE,rise:27,open:1,eyes:'sly',mouth:'grin',look:[0,1],tuck:13},2],
      [{dx:HERE,rise:-10,open:.5,leg:0,eyes:'shut',mouth:'grin'},1],[{dx:HERE,rise:-15,open:.4,leg:0,eyes:'shut',mouth:'grin'},2],...N(4,i=>[{dx:HERE+(i%2?2:-2),rise:-14,open:.44,leg:0,eyes:'sly',mouth:'grin',tilt:i%2?6:-6},2]),
      [{dx:HERE+6,rise:22,open:1,eyes:'wide',mouth:'grin',kick:2,tuck:10},1],[{dx:-72,rise:30,open:.9,tilt:16,eyes:'open',mouth:'grin',kick:-4,tuck:6},2],[{dx:-38,rise:24,open:.8,tilt:10,eyes:'open',mouth:'smirk',kick:-3,tuck:3},2],[{dx:-12,rise:12,open:.7,tilt:-4,eyes:'open',mouth:'smirk'},2],[{crouch:8,open:.6,eyes:'shut',mouth:'smirk'},2],[{crouch:2,open:.45},2],[{},2]],
    // it is knocked shut, folds in the middle and hops backwards on its heel
    hurt:[[{dx:6,open:.04,bend:24,tilt:10,kick:-7,foot:-30,eyes:'hurt',mouth:'wail'},2],[{dx:11,open:.62,bend:-10,tilt:14,crouch:5,kick:-4,eyes:'hurt',mouth:'wail',spin:.2},4],[{dx:6,open:.2,bend:4,tilt:-6,eyes:'wide',mouth:'o',kick:3},3],[{dx:1,crouch:3,open:.38,mouth:'pout'},2]],
    // the wind gets under it. It leans, it hops, it holds on; it goes inside out, and bowls away down the street on its own ribs
    escape:[[{dx:6,open:.04,bend:24,tilt:10,kick:-7,foot:-30,eyes:'hurt',mouth:'wail'},2],[{dx:11,open:.62,bend:-8,tilt:14,crouch:5,kick:-4,eyes:'hurt',mouth:'wail'},3],
      ...N(4,i=>[[{dx:9-i*11,open:.52+i*.1,tilt:-12-i*3,crouch:6,kick:-4,eyes:'cross',mouth:'pout',look:[-1,0]},2],[{dx:3-i*11,rise:4,open:.6+i*.1,tilt:-17-i*2,crouch:2,kick:3,foot:-12,eyes:i>2?'wide':'cross',mouth:i>1?'wail':'pout',look:[-1,0]},2]]).flat(),
      [{dx:-32,open:1,tilt:-6,crouch:2,kick:-3,eyes:'wide',mouth:'o'},2],[{dx:-32,open:.86,inv:1,tilt:8,eyes:'wide',mouth:'',kick:2},1],[{dx:-32,open:.62,inv:1,tear:1,tilt:-6,eyes:'wide',mouth:'',kick:-2,crouch:-2},2],[{dx:-32,open:.7,inv:1,tear:1,tilt:3,eyes:'wide',mouth:'',look:[2,0]},5],
      ...N(18,(i,u)=>[{dx:R(-28+u*158),rise:R(Math.abs(Math.sin(u*PI*4))*(20-u*8))+1,open:.7,inv:1,tear:1,tilt:20+i*41,eyes:'dizzy',mouth:'',shoe:0,kick:i%2?5:-5},1]),[{dx:150,inv:1},14]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C}=T,Q=C.snow,scrap=['#ad2140','#dc4650','#f6e2b6','#fff8e2'];
    const wind=(n,k0,k1,y0,y1)=>{if(k<k0||k>k1)return;for(let i=0;i<n;i++){const u=((k*.075+fxRand(i,31))%1),X=-20+u*250,Y=y0+fxRand(i,32)*(y1-y0)+Math.sin(u*7+i)*3,l=10+fxRand(i,33)*16;for(let q=0;q<l;q++)p(X+q,Y+Math.sin((X+q)*.09+i)*2,q>l*.7?'#ffffff':q>l*.35?'#d3dcf4':(q%2?'#a9b0da':null))}};
    const at=(m,t)=>{for(const[a,d]of M.moves[m]){if(t<d)return a;t-=d}return null};
    const clog=(X,Y,a)=>{const s=CLOG[((R(a/45)%8)+8)%8];s.forEach((r,j)=>r.forEach((c,i)=>c&&p(R(X)+i-16,R(Y)+j-17,c)))};
    if(mv==='arrive'){const s=k-4;if(k<4)for(let i=0;i<3;i++)for(let j=0;j<14;j++)p(x-3+i*4+4,G-92+k*24+j-i%2*6,Q[j>8?3:1]);puff(p,s,x-6,G,8,Q,2);puff(p,s,x+14,G,8,Q,3);bits(p,s,x+5,G-2,14,Q,{sp:2.6,up:2.6,seed:4});ring(p,s,x+5,G+1,4,20,Q,.25,7);
      if(k>8&&k<17&&k%4<3)p(x+4,G-62,'#ffffff');puff(p,k-31,x+5,G,6,Q,6);puff(p,k-36,x-12,G,7,Q,7);puff(p,k-36,x+14,G,7,Q,8);star(p,k-36,x,G-52,7,Q)}
    if(mv==='idle'){const s=k%80;for(let i=0;i<7;i++){const u=((s+i*6)%42)/42;if(s<42)p(x-14+i*5+Math.sin(u*8+i)*2,G-92+u*34,'#ffffff')} // the flakes that settle on it
      const q=s-51;if(q>=0&&q<17)for(let i=0;i<30;i++){const t=q-i*.27;if(t<0||t>8)continue;const a=i*1.9,r=16+t*4.2,X=x+Math.cos(a)*r,Y=G-42+Math.sin(a)*r*.22+t*t*.6-3;p(X,Y,Q[t<5?3:2]);if(i%2===0&&t<6){p(X+1,Y,Q[3]);p(X,Y+1,Q[1]);p(X+1,Y+1,Q[2])}}}
    if(mv==='attack'){puff(p,k-8,x,G,9,Q,3);for(let i=0;i<5;i++)if(k>=8&&k<12)for(let j=0;j<8;j++)p(x-6-(k-8)*13+i*3,G-10-(k-8)*13+j*2,Q[j%2?3:1]);
      ring(p,k-10,x-40,G-64,30,54,Q,.3,7);bits(p,k-10,x-40,G-68,30,Q,{sp:4.8,up:1.4,seed:7,life:13});for(const e of[-1,1])star(p,k-10,x-40+e*40,G-60,8,Q,.4); // SNAP
      if(k>=11&&k<20)for(let i=0;i<3;i++)for(let q=0;q<9;q++)p(x-24-(k-12)*8+q*2+i*9,G-40-i*13+Math.sin(q*.6+k)*2,Q[q>5?1:3]);
      // shut over the student: drawn again in front of them, so that only their boots stick out
      if(k>=20&&k<31){const q=at('attack',k),s=draw(q);s.forEach((r,b)=>r.forEach((c,a)=>{if(c)p(x-X0+a+q.dx,G-G0+b+2-(q.rise||0),c)}));
        for(let i=0;i<4;i++){const u=(k-20-i*2);if(u>=0&&u<8)for(const e of[-1,1])for(let q2=0;q2<4;q2++)p(x+HERE+e*(27+u*1.4+q2),G-34+i*8-q2*(i-1.5)*.5,Q[u<4?3:1])}}
      for(const e of[-1,1])star(p,k-20,x+HERE+e*24,G-18,9,Q,.2);puff(p,k-20,x+HERE-18,G,8,Q,4);puff(p,k-20,x+HERE+18,G,8,Q,5);bits(p,k-20,x+HERE,G-30,22,Q,{sp:3.6,up:2.4,seed:9});puff(p,k-42,x,G,8,Q,6)}
    if(mv==='hurt'||mv==='stun'){bits(p,k,x-4,G-40,14,scrap,{sp:2.6,seed:2,life:14});bits(p,k,x,G-50,10,Q,{sp:2.4,seed:5})}
    if(mv==='escape'){bits(p,k,x-4,G-40,14,scrap,{sp:2.6,seed:2,life:14});wind(16,5,46,14,G-4);
      const s=k-23;const E=x-32;for(const e of[-1,1])star(p,s,E+e*32,G-60,9,Q,.3);bits(p,s,E,G-54,18,scrap,{sp:3.6,up:2.4,seed:8,life:16});ring(p,s,E,G-46,30,48,Q,.3,7);
      for(let i=0;i<5;i++)puff(p,k-35-i*4,x+5+i*36,G,6,Q,i);
      // the clog comes off, lands, thinks about it, and goes hopping after its umbrella
      const c=k-31;if(c>=0&&c<34){const X=x-44;if(c<8)clog(X+c,G-18-c*7+c*c*1.12,c*45);else if(c<14)clog(X+8,G-3,0);else{const u=c-14;clog(X+8+u*u*.3+u*3,G-3-Math.abs(Math.sin(u*.8))*10,u%4<2?-45:0)}puff(p,c-8,X+8,G,5,Q,4)}}
  }};
  // the clog on its own, turned eight ways
  const CLOG=[0,1,2,3,4,5,6,7].map(n=>{const T=pxSheet(32,32),B=pxSheet(32,32);B.part(board(17,14)).part(strap(17,14));T.lay(B,n*45,16,17);return T.done()});
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
