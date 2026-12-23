'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Busy bee swarm: there is no monster here. There are forty bees, and they have practised. A face, a heart, a question mark, a fist: everybody knows
// their place, and everybody is there in time, except for one, who sleeps with a nightcap on and flies in when the picture is already finished.
{
  const Y3=[['#8a4a10','#d98a1c','#f7b52c','#ffd968'],['#a85c10','#f0a01e','#ffcb3c','#ffec90'],['#c07818','#fbb828','#ffdc58','#fffac0']],DK=['#241430','#3c2446'],WG=['#9cc4ec','#dcf0ff','#ffffff'],CAP={c:'#2c4ca4',C:'#5a86e8',d:'#a8c6ff',W:'#ffffff'};
  const W=214,H=114,CX=132,GR=106,N=40,LZ=39,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  // one bee, looking left: y yellow (dark to light 0-3), k stripes, w wing, e eye. Two pictures of the wings
  const BEE=[['...vww.vw','...vwwvww','.23kv2kv.','23330k20k.','2e220k10ks','1e110k10k.','.110k00k.'],['.........','....vvwww','.23k2vwwv','23330k20k.','2e220k10ks','1e110k10k.','.110k00k.']];
  const pad=r=>{const w=Math.max(...r.map(q=>q.length));return r.map(q=>q.padEnd(w,'.'))},ROT={L:r=>r,R:r=>r.map(q=>[...q].reverse().join('')),U:r=>[...r[0]].map((_,i)=>r.map(q=>q[i]).reverse().join('')),D:r=>[...r[0]].map((_,i)=>r.map(q=>q[q.length-1-i]).join(''))};
  const PIC={};for(const d in ROT)PIC[d]=BEE.map(r=>ROT[d](pad(r)));
  // the late one: twice as fat, in a nightcap
  const FAT={sleep:['...cCd.........','..cCCCdd.......','.WcCCCCCd.vw...','WWWcCCCCd.vwwvw','.W.WWWWWWWvwvww','...23332kk2kkw.','..2333322kk2kk.','..2kk2222kk1kks','..12222211kk1kk','..1pp1111kk0kk.','...1111100kk0..','.....00000.....'],
    wake:['....cCd........','..cCCCCdd......','.cCCCCCCd.vww..','WWcCCCCCd.vwwvw','WW.WWWWWWWvwvww','.W.23332kk2kkw.','..2ww3322kk2kk.','..2wk2222kk1kks','..1wk22211kk1kk','..1pp1111kk0kk.','...1mm1100kk0..','.....00000.....'],
    yawn:['...cCd.........','..cCCCdd.......','.WcCCCCCd.vw...','WWWcCCCCd.vwwvw','.W.WWWWWWWvwvww','...23332kk2kkw.','..2333322kk2kk.','..2kk2222kk1kks','..1mmmp211kk1kk','..1mrmp11kk0kk.','...1mm1100kk0..','.....00000.....']};
  const key=(q)=>({0:q[0],1:q[1],2:q[2],3:q[3],k:DK[0],s:DK[1],e:DK[0],w:WG[2],v:WG[0],p:'#ff9a8a',m:'#5a1a3a',r:'#ff7f8c',...CAP}),KEYS=[...Y3.map(key),{...key(['#241430','#3a2a52','#544070','#7c68a0']),k:'#181024',s:'#181024',e:'#ffffff',w:'#4a3a68',v:'#34264c'},{...key(['#e09a30','#ffd860','#fff0a0','#ffffff']),k:'#8a4a24',s:'#a86030'}];
  function draw(p){const S=pxSheet(W,H),{b=[],mid=[0,-40],lz='sleep',flap=0}=p;
    const put=(rows,k,x,y)=>S.map(rows,k,Z(CX+x-rows[0].length/2),Z(GR+y-rows.length/2),1),seen=(x,y)=>x<63&&y>-100&&x>-126&&y<4;
    b.map((q,i)=>[q,i]).filter(([q,i])=>i!==LZ&&q&&seen(q[0],q[1])).sort((a,c)=>a[0][1]-c[0][1]||a[1]-c[1]).forEach(([q,i])=>{const l=-(q[0]-mid[0])*.55-(q[1]-mid[1])*.8,t=q[3]===2?3:q[3]?4:l>12?2:l>-14?1:0;put(PIC[q[2]||'L'][(flap+i)>>1&1],KEYS[t],q[0],q[1])});
    const z=b[LZ];if(z&&seen(z[0],z[1])){let r=FAT[lz];if(z[2]==='R')r=ROT.R(r);if(flap>1)r=r.map(q=>q.replace('vwwvw','.vvvw').replace('vwvww','vwwww'));put(r,KEYS[1],z[0],z[1])}
    return S.done()}
  // ---- the pictures they have practised: forty places each, the last one belongs to the late bee
  const grid=(rows,sx,sy,cx,cy)=>{const o=[],w=rows[0].length;rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')o.push([cx+(i-(w-1)/2)*sx,cy+(j-(rows.length-1)/2)*sy])}));return o};
  const ringOf=(n,rx,ry,cx,cy,a0=-90)=>Array.from({length:n},(_,i)=>[cx+Math.cos((a0+i*360/n)*D)*rx,cy+Math.sin((a0+i*360/n)*D)*ry]);
  const face=(eyes,mouth,feel)=>[...ringOf(23,29,26,0,-38),...feel,...eyes,...mouth];
  const FEEL=[[-9,-70],[-14,-76],[9,-70],[14,-76]],EY=[[-14,-51,2],[-14,-46,2],[-14,-41,2],[5,-51,2],[5,-46,2],[5,-41,2]],SMILE=[[-19,-32],[-14.5,-26.5],[-9,-23],[7,-23],[12.5,-26.5],[17,-32]];
  const SH={
    face:face(EY,[...SMILE,[-1,-22]],FEEL),
    blink:face([[-18,-45,2],[-14,-45,2],[-11,-45,2],[2,-45,2],[5,-45,2],[9,-45,2]],[...SMILE,[-1,-22]],FEEL),
    // eyes shut tight, a round mouth
    ouch:face([[-21,-52,2],[-13,-46.5,2],[-21,-41,2],[13,-52,2],[5,-46.5,2],[13,-41,2]],[...ringOf(6,9.5,6.5,-3,-26,0),[-1,-21]],FEEL.map(([x,y])=>[x*1.5,y+3])),
    heart:(()=>{const o=grid(['.##..##.','########','########','########','.######.','..####..','...##...'],7.6,7.2,0,-40),i=o.findIndex(q=>q[1]>-20);o.push(...o.splice(i,1));return o})(),
    ask:(()=>{const o=[],P=[];for(let a=-190;a<=42;a+=4)P.push([Math.cos(a*D)*20,-58+Math.sin(a*D)*20]);for(let i=1;i<=6;i++)P.push([14.9-i*2.3,-44.6+i*2]);for(let i=1;i<=7;i++)P.push([1-i*.15,-32+i*1.6]);for(const e of[-1,1]){const L=P.map((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[q[0]-(b[1]-a[1])/l*4*e,q[1]+(b[0]-a[0])/l*3.8*e]}),c=[0];for(let i=1;i<L.length;i++)c.push(c[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const n=e<0?22:17;for(let i=0;i<n;i++){const d=i/(n-1)*c[c.length-1];o.push(L[c.findIndex(v=>v>=d-.01)])}}o.push([-1,-9]);return o})(),
    // four fingers, one over the other, a thumb across them, and a wrist
    fist:(()=>{const o=[];[-57,-61,-60,-55].forEach((y,j)=>{for(let i=0;i<3;i++)o.push([-17+j*11.6,y+i*5.6])});for(let j=0;j<2;j++)for(let i=0;i<4;i++)o.push([-5+i*7.6+j*1.5,-42.5+i*i*.5+j*5,1]);o.push([-19,-41],[-18,-35],[-12,-38]);for(let i=0;i<5;i++)o.push([-11+i*7,-32.5+i*.8,2]);for(let i=0;i<5;i++)o.push([-16+i*8,-26]);for(let j=0;j<2;j++)for(let i=0;i<3;i++)o.push([-8+i*8,-19.5+j*6]);o.push([24,-34]);return o})(),
    arrow:(()=>{const o=[];for(let i=0;i<5;i++)for(let j=0;j<3;j++)o.push([-32+i*7,-40+(j-1)*7]);[9,7,5,3,1].forEach((n,i)=>{for(let j=0;j<n;j++)o.push([4+i*7,-40+(j-(n-1)/2)*6.4])});o.push(...o.splice(0,1));return o})(),
    burst:Array.from({length:N},(_,i)=>{const a=i*2.39996,r=17+Math.sqrt(i/N)*31+fxRand(i,4)*8;return[Math.cos(a)*r*1.05,-40+Math.sin(a)*r*.8]})};
  // everybody takes the place that is nearest to where they are in the face
  for(const n in SH)if(n!=='face'){const left=SH[n].slice(0,LZ),out=Array(N);out[LZ]=SH[n][LZ];const prs=[];for(let i=0;i<LZ;i++)left.forEach((q,j)=>prs.push([(SH.face[i][0]-q[0])**2+(SH.face[i][1]-q[1])**2,i,j]));prs.sort((a,b)=>a[0]-b[0]);const used=new Set();for(const[,i,j]of prs)if(!out[i]&&!used.has(j)){out[i]=left[j];used.add(j)}SH[n]=out}
  // ---- flying. keys: {s:shape or (i,t)=>place, at:tick, wave:ticks until the last bee goes, dur:how long one flies, late:tick for the late bee, order}
  const ORD={right:i=>clamp((40-SH.face[i][0])/80),left:i=>clamp((SH.face[i][0]+36)/72),up:i=>clamp((-SH.face[i][1]-10)/68),any:i=>(i*17%N)/N};
  function fly(n,keys,o={}){const place=(k,i,t)=>typeof k.s==='function'?k.s(i,t):SH[k.s][i],st=Array.from({length:N},(_,i)=>({k:0,from:null,t0:-99,x:place(keys[0],i,0)[0],y:place(keys[0],i,0)[1],px:null})),out=[];
    for(let t=0;t<n;t++){const g=o.group?o.group(t):null,b=st.map((q,i)=>{const lazy=i===LZ;for(let j=q.k+1;j<keys.length;j++){const k=keys[j],s=lazy?k.late??k.at+(k.wave||0)+7:k.at+Z(ORD[k.order||'right'](i)*(k.wave||0));if(t>=s){q.k=j;q.from=[q.x,q.y];q.t0=s}}
          const k=keys[q.k],to=place(k,i,t),v=q.from?clamp((t-q.t0+1)/(lazy?k.ldur||(k.dur||5)*1.5:k.dur||5)):1,u=v<1?v*v*(3-2*v):1,ox=q.x;q.x=to[0];q.y=to[1];if(v<1){const dx=to[0]-q.from[0],dy=to[1]-q.from[1],l=Math.hypot(dx,dy)||1,arc=Math.sin(Math.PI*u)*Math.min(12,l*.22)*(i%2?1:-1)*(k.arc??1);q.x=q.from[0]+dx*u-dy/l*arc;q.y=q.from[1]+dy*u+dx/l*arc}
          let x=q.x,y=q.y;if(g&&!(lazy&&!g.all)){const c=g.c||[0,-40],a=(g.rot||0)*D,X=(x-c[0])*(g.sx??1),Y=(y-c[1])*(g.sy??1);x=c[0]+X*Math.cos(a)-Y*Math.sin(a)+(g.x||0);y=c[1]+X*Math.sin(a)+Y*Math.cos(a)+(g.y||0)}
          const ph=(t+i*5)%14,bob=lazy?Z(Math.sin(t*TAU/18)*1.4):o.still&&o.still(t)?0:ph<7?0:1,vx=q.px===null?0:x-q.px[0],vy=q.px===null?0:y-q.px[1];q.px=[x,y];
          const d=lazy?(vx>1.5?'R':'L'):Math.abs(vx)+Math.abs(vy)<2.2?'L':Math.abs(vx)>=Math.abs(vy)*.8?(vx>0?'R':'L'):vy>0?'D':'U';return[Z(x),Z(y)+bob,o.dir&&!lazy?o.dir(t,i)||d:d,to[2]&&v>=.5?to[2]:0]});
      const m=g?[(g.x||0),(g.c?g.c[1]:-40)+(g.y||0)]:[0,-40];out.push([{dx:0,rise:0,flip:0,size:o.size?o.size(t):1.05,b,mid:m,lz:o.lz?o.lz(t):'sleep',flap:t&3},1])}return out}
  // the flight in: one long line, once round in a loop
  const LINE=(i,t)=>{const d=t*8.2-(i===LZ?70:i)*4.3-62,x=66-d;if(d<66)return[Math.max(x,-2),-22-Math.sin(clamp(d/66)*Math.PI*.5)*4];const a=(d-66)/25;if(a<TAU*1.05)return[-2-Math.sin(a)*25,-51+Math.cos(a)*25];const e=d-66-25*TAU*1.05;return[-2-e*.5,-28-e*.2]};
  const M=MONSTERS.beeswarm={draw,w:W,h:H,x:CX,g:GR,land:18,gone:62,moves:{
    arrive:fly(64,[{s:(i,t)=>i===LZ?[90,-60]:LINE(i,t+8)},{s:'heart',at:18,wave:15,dur:6,late:99,order:'any'},{s:'face',at:43,wave:7,dur:5,late:46,ldur:12}],{lz:t=>t<56?'sleep':t<61?'yawn':'sleep',group:t=>t>37&&t<43?{sx:[1.1,1.13,1.06,.98,1][t-38],sy:[1.1,1.13,1.06,.98,1][t-38]}:{}}),
    // a question mark, and everybody waits for the dot
    idle:fly(84,[{s:'face',at:0},{s:'blink',at:11,wave:0,dur:2,late:999},{s:'face',at:14,wave:0,dur:2,late:999},{s:'ask',at:18,wave:22,dur:5,late:999},{s:i=>i===LZ?[-20,-19]:SH.ask[i],at:41,wave:0,dur:1,late:39,ldur:5},{s:'ask',at:42,wave:0,dur:1,late:49,ldur:8},{s:'face',at:60,wave:20,dur:5,late:70,ldur:9}],{lz:t=>t>=45&&t<57?'wake':t>=66&&t<76?'yawn':'sleep'}),
    // the fist. One is missing. It comes, too, and hits as hard as it can
    attack:fly(46,[{s:'face',at:0},{s:'fist',at:0,wave:5,dur:4,late:99,order:'left'},{s:(i,t)=>{const q=SH.burst[i];return[-90+q[0]*.62,-34+(q[1]+40)*.62]},at:19,wave:0,dur:3,late:99,arc:0},{s:(i,t)=>[-100,-34],at:22,wave:0,dur:99,late:22,ldur:7,arc:0},{s:'face',at:24,wave:8,dur:9,late:32,ldur:11}],
      {lz:t=>t<18?'sleep':t<42?'wake':'yawn',group:t=>t<5?{x:t*2,y:-t*.5}:t<15?{x:10+Math.min(6,(t-4)*1.2)+(t>9&&t%2?1:0),y:-3-Math.min(13,(t-4)*2.2),sx:.97,sy:1}:t<18?{x:[-18,-66,-97][t-15],y:[-26,-26,2][t-15],sx:t===16?1.12:.96,sy:t===17?1.14:1}:t<19?{x:-98,y:12,sx:1.24,sy:.72}:{},still:t=>t>5&&t<20,dir:t=>t>5&&t<20?'L':null}),
    hurt:fly(12,[{s:(i,t)=>{const a=SH.face[i],q=SH.ouch[i];return i===LZ?[20,-74]:[q[0]*1.34+9+Math.max(0,26+a[0])*.14,-40+(q[1]+40)*1.24,q[2]]}},{s:(i,t)=>[SH.ouch[i][0]*1.06+7,SH.ouch[i][1]+1,SH.ouch[i][2]],at:2,wave:0,dur:2,late:4,ldur:4,arc:0},{s:'face',at:8,wave:1,dur:3,late:8,ldur:4}],{lz:()=>'wake',size:()=>1.2,still:t=>t<8}),
    // all over the place; then an arrow; that way! One of them has not been told
    escape:fly(62,[{s:(i,t)=>{const a=SH.face[i],q=SH.ouch[i];return i===LZ?[20,-74]:[q[0]*1.34+9+Math.max(0,26+a[0])*.14,-40+(q[1]+40)*1.24,q[2]]}},{s:(i,t)=>{if(i===LZ)return[-22,-17];const q=SH.burst[i],a=t*.24*(i%3?1:-1)+i;return[q[0]*.86+Math.cos(a)*7,q[1]+Math.sin(a)*6]},at:3,wave:2,dur:4,late:3,ldur:7,order:'any'},{s:'arrow',at:13,wave:9,dur:6,late:999,order:'any'},{s:(i,t)=>[120,-46],at:47,wave:0,dur:1,late:47,ldur:15,arc:.5}],
      {lz:t=>t<4?'wake':t<43?'sleep':'wake',size:t=>t<34?1.1:t<53?.55:.01,group:t=>t<29?{}:t<34?{x:-(t-28)*2.4,sx:1-(t-28)*.03,sy:1+(t-28)*.02}:t<47?{x:-12+(t-33)**2*2.6,sx:1.12,sy:.94}:{},dir:t=>t>=26?'R':null}),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,HON=['#d98a1c','#ffc832','#fff2a0','#ffffff'];
      const at=(m,t,i)=>{const l=M.moves[m],q=l[clamp(t,0,l.length-1)][0].b[i];return[x+q[0],G+q[1]]};
      // pollen falls from their legs, here and there, and glitters
      const dust=(m,t,n,s)=>{for(let i=0;i<n;i++){const T0=16,ph=Z(fxRand(i,s)*T0),r=t-((t+ph)%T0),u=t-r;if(r<0||u>12)continue;const[X,Y]=at(m,r,(i*7+r*3)%LZ);if(X>200)continue;p(X+Math.sin(u*.5+i)*1.6,Y+4+u*1.9,HON[(u+i)%4])}};
      const zed=(X,Y,s,c='#ffffff')=>{for(let i=0;i<=s;i++)for(const[a,b]of[[i,0],[i,s],[s-i,i]]){p(X+a,Y+b+1,'#2c3c7c');p(X+a,Y+b,c)}},zzz=(m,t)=>{for(let i=0;i<2;i++){const u=(t+i*10)%20;if(u>16)continue;const[X,Y]=at(m,t,LZ);if(X<196)zed(X+5+u*.5+Math.sin(u*.5)*2,Y-9-u*.9,u>8?4:3,'#dcecff')}},bang=(X,Y)=>{for(let j=0;j<9;j++)if(j!==6)for(const e of[-1,0,1,2])p(X+e,Y+j,e===-1||e===2?'#7a3a10':j<3?'#fff2a0':'#ffc832')};
      if(mv==='arrive'){dust(mv,k,6,3);if(k>=36&&k<44)for(let i=0;i<10;i++){const a=i*36*D,r=34+(k-36)*2.2;for(let q=0;q<2;q++)p(x+Math.cos(a)*(r+q),G-40+Math.sin(a)*(r+q)*.86,HON[q+1])}puff(p,k-59,x-1,G-24,5,['#f7b52c','#ffd968','#fff2a0','#ffffff']);if(k<56)zzz(mv,k)}
      if(mv==='idle'){const q=k%84,t=(q+16)%84;dust(mv,q,5,8);if(t<42||t>76)zzz(mv,q);if(t>=45&&t<50){const[X,Y]=at(mv,q,LZ);bang(X-2,Y-20)}
        // the place of the dot, still empty: tick, tick, tick
        if(t>=41&&t<55&&t%4<3)for(let i=0;i<10;i++){const a=(i*36+t*6)*D;p(x-2+Math.cos(a)*8,G-11+Math.sin(a)*7,i%2?'#ffffff':'#ffc832')}if(t>=57&&t<63)for(let i=0;i<8;i++){const a=i*45*D,r=10+(t-57)*1.8;for(let q=0;q<2;q++)p(x-2+Math.cos(a)*(r+q),G-11+Math.sin(a)*(r+q)*.8,HON[q+1])}}
      if(mv==='attack'){dust(mv,k,8,5);if(k>=8&&k<15)for(let i=0;i<6;i++){const u=(k*1.7+i*3)%9,Y=G-68+i*10;for(let q=0;q<5;q++)p(x-26-u*2.6+q+18,Y,'#ffffff')}
        // stripes in the air behind the fist
        if(k>=16&&k<22)for(let i=0;i<6;i++)for(const e of[0,1]){const R0=34+i*8+e,a0=-14-Math.max(0,k-18)*34,a1=k===16?-88:k===17?-148:-176;for(let a=a0;a>a1;a-=1.1)if(((a*.35+i*3)%9+9)%9<7-(k-16)*.8-e*2)p(x-46+Math.cos(a*D)*(R0+18),G-26+Math.sin(a*D)*(R0+4)*.86,i%2?'#ffc832':i%3?'#3c2446':'#fff2a0')}
        star(p,k-18,hx+40,G-30,22,HON);for(let i=0;i<3;i++)ring(p,k-18-i*2,hx+40,G-30,4,25-i*4,HON,.9);bits(p,k-18,hx+38,G-28,26,HON,{sp:4.4,seed:3,dir:-1});for(let i=0;i<5;i++)puff(p,k-18-i,hx+58-i*13,G,7,FX_C.snow,i);
        if(k<17)zzz(mv,k);if(k>=18&&k<22){const[X,Y]=at(mv,k,LZ);bang(X-2,Y-20)}
        // pon
        star(p,k-30,hx+46,G-40,8,['#5a86e8','#a8c6ff','#ffffff','#ffffff']);puff(p,k-30,hx+46,G-40,4,HON)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){bits(p,k,x-6,G-40,20,HON,{sp:3.4,seed:6});for(let i=0;i<8;i++){const u=k,a=fxRand(i,7)*TAU,X=x+Math.cos(a)*(12+u*2.4),Y=G-40+Math.sin(a)*(10+u*2)+u*u*.12;if(u<11)for(let j=0;j<3;j++)p(X+j*Math.cos(u+i),Y+j*Math.sin(u+i),j?'#dcf0ff':'#9cc4ec')}}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x+6+Math.cos(a)*24,G-80+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){dust(mv,k,8,9);if(k>=30&&k<44)for(let i=0;i<9;i++){const u=(k-30)-i*.5;if(u>4){const X1=x-14+Math.min(80,(u-4)**2*2),Y=G-60+i*5;for(let q=0;q<16;q++)if((q+i)%7<5)p(X1-q-fxRand(i,2)*20,Y,i%2?'#ffc832':'#fff2a0')}}
        if(k>9&&k<42)zzz(mv,k);if(k>=43&&k<48){const[X,Y]=at(mv,k,LZ);bang(X-2,Y-20)}if(k>=48)for(let i=0;i<4;i++)puff(p,k-48-i*2,x-14+i*22,G-20-i*5,4,['#f7b52c','#ffd968','#fff2a0','#ffffff'],i)}
    }};
  M.moves.idle.push(...M.moves.idle.splice(0,16)); // begin with the face, looking at the student
  const h=M.moves.hurt;M.moves.stun=[...h.slice(0,2),[{...h[4][0],dx:-3},18],...h.slice(8)];
}
if(typeof module!=='undefined')module.exports={};
