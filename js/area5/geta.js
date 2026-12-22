'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Runaway clogs: a left and a right that strolled out of the bath house by themselves one night. The left one is old, chipped and
// cross. The right one is new (the price is still on it) and thinks that it is faster. Neither will let the other go first.
{
  const W0=139,H0=100,X0=69,G0=90,R=Math.round,PI=Math.PI;
  const C={
    old:['#4e2c1e','#875233','#b9794a','#e8b57c'],neu:['#8d6136','#cb9c5d','#efcc8e','#fff2c8'],
    red:['#7a1630','#c02a44','#ec6070','#ffc6be'],blue:['#1f3270','#3a5db6','#6a98e6','#dceaff'],snow:['#8f9fcf','#c6d3f0','#eef4ff','#ffffff'],ink:'#2a1018',
  };
  // each eye is typed: a ball, a pupil that can look about, and lids over the top
  const BALL=['..oooo..','.owwwwo.','owwwwwwo','owwwwwwo','owwwwwso','.owwsso.','..oooo..'],PUP=['.kk','kwk','kkk','.kk'],DOT=['kk','kk'];
  const LID={cross:['bb......','bbbb....','oobbbb..','..oobbbo','....oobo'],smug:['..bbbb..','.bbbbbb.','bbbbbbbb','oooooooo'],sad:['......bb','....bbbb','..bbbboo','obbboo..'],
    shut:['........','........','........','o......o','.oo..oo.','...oo...'],hurt:['........','oo......','..ooo...','.....ooo','..ooo...','oo......'],dizzy:['..oooo..','.owwwwo.','owoooowo','owowwowo','owowoowo','.owwwwo.','..oooo..']};
  const MOUTH={flat:['kkkkkkk'],frown:['..kkkk..','.k....k.','k......k'],teeth:['kkkkkkkkk','kwkwkwkwk','kwkwkwkwk','kkkkkkkkk'],shout:['.kkkkkk.','kmmmmmmk','kmmmmmmk','kmtttmmk','.kkkkkk.'],smirk:['.......k','k.....kk','.kkkkkk.'],grin:['kkkkkkkkk','kwwwwwwwk','.kmmmmmk.','..kkkkk..'],o:['.kkk.','kmmmk','kmmmk','.kkk.'],wavy:['.kk...kk.','k..kkk..k']};
  const grain=(who,i,j)=>(R(i+Math.sin(j*.17+who*2.4)*1.7+Math.sin(j*.05)*2)+44)%6===0;
  const curve=(P,n=10)=>Array.from({length:n+1},(_,k)=>{const u=k/n,v=1-u;return[0,1].map(d=>v*v*v*P[0][d]+3*v*v*u*P[1][d]+3*v*u*u*P[2][d]+u*u*u*P[3][d])});

  // standing up on its heel, the top of the clog towards us: a long board with a face, and the strap across it like a big moustache.
  // Sheets are 76 square, the heel at (38,66)
  function up(who,q={}){
    const{eyes='open',look=[0,0],mouth='flat',st=1,tag=0}=q,S=pxSheet(76,76),w=who?C.neu:C.old,band=who?C.blue:C.red,X=36,G=66,h=48;
    // the two teeth stick out behind it
    for(const y of[-41,-18]){const o=[];for(let j=0;j<=8;j++)for(let i=0;i<=12;i++)o.push([X+12+i,G+y+j,i>10?w[j<1?3:2]:j<2?w[3]:w[j>7?0:i<6?0:1]]);S.part(o,1);S.part([[X+24,G+y+1,C.snow[3]],[X+24,G+y+2,C.snow[2]],[X+24,G+y+3,C.snow[2]],[X+24,G+y+6,C.snow[2]],[X+23,G+y+8,C.snow[1]]])}
    const half=j=>{const t=-j,a=t>h-7?t-(h-7):0,b=t<4?4-t:0;return 12.6-a*a*.15-b*b*.18-(t<h/2?.6:0)};
    const side=[],top=[];for(let j=-h;j<=0;j++){const a=half(j);for(let i=0;i<=3;i++)side.push([X+a+i,j+G,w[i>2?0:1]]);for(let i=-Math.floor(a);i<=a;i++){const u=i/a;top.push([X+i,G+j,grain(who,i,j)?w[u>.72?0:1]:u<-.84||j<-h+2?w[3]:u<.72?w[2]:w[1]])}}
    S.part(side,1).part(top,0);
    if(!who){S.part([[X+9,G-1,w[0]],[X+10,G-2,w[0]],[X+11,G-3,w[0]],[X+8,G-1,w[0]],[X-10,G-7,w[0]],[X-9,G-6,w[0]],[X-9,G-5,w[0]],[X-8,G-4,w[0]]]);
      S.map(['.pp...pp.','.ppp.ppp.','...ppp...','.ppp.ppp.','.pp...pp.'],{p:'#f3dfc4'},X+3,G-13,0)} // a sticking plaster on a crack
    // the strap, with its shadow on the wood
    const e=(s)=>curve([[X+s*.5,G-29],[X+s*(5+st*3),G-32-st*2],[X+s*(9+st*5),G-26+(1-st)*5],[X+s*12.5,G-10]]);
    for(const s of[1,-1]){const P=e(s);S.part(P.flatMap(([a,b])=>[[a-s*1.5,b+3,w[0]],[a-s*2.5,b+3,w[0]]]));for(let k=0;k<P.length-1;k++)S.limb(P[k],P[k+1],5.4,5.4,band,k?0:1);for(let k=1;k<P.length-1;k+=2)S.part([[P[k][0],P[k][1],band[3]],[P[k][0]+1,P[k][1],band[3]],[P[k][0],P[k][1]+1,band[3]]])}
    S.blob([[X,G-29,3.4,3,band]],1);
    if(who){const t=tag,x=X+11,y=G-31,m=[x+7+t*2,y-2-Math.abs(t)];S.limb([x,y],m,1.2,1.2,C.snow).map(['.wwwww.','wwrwrww','wwwrwww','wwrrrww','wwwrwww','wwwwwww','wkkwkkw','wwwwwww'],{w:'#fffdf4',r:'#d9304f',k:'#7a7f9c'},m[0]-2,m[1],1)} // the price
    const k={o:C.ink,w:'#ffffff',s:'#d3cbe4',k:C.ink,b:w[who?1:1],m:'#7a1a34',t:'#ff8f9c'},E=[0,1].map(n=>{const g=BALL.map(r=>[...r]),put=(m,a,b,all)=>m.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.'&&g[b+j]&&(all||'ws'.includes(g[b+j][a+i])))g[b+j][a+i]=c}));
      if(eyes==='hurt'||eyes==='shut'){g.forEach(r=>r.fill('.'));put(n?LID[eyes].map(r=>[...r].reverse().join('')):LID[eyes],0,0,1)}else if(eyes==='dizzy')put(LID.dizzy,0,0,1);
      else{put(eyes==='wide'?DOT:PUP,(eyes==='wide'?3:1)+look[0],(eyes==='wide'?3:2)+look[1]);if(LID[eyes])put(n&&eyes!=='smug'?LID[eyes].map(r=>[...r].reverse().join('')):LID[eyes],0,0,1)}return g.map(r=>r.join(''))});
    S.map(E[0],k,X-9,G-44,0).map(E[1],k,X,G-44,0);if(who)S.part([[X-10,G-36,'#ff9f98'],[X-9,G-36,'#ff9f98'],[X+8,G-36,'#ff9f98'],[X+9,G-36,'#ff9f98']]);
    const m=MOUTH[mouth],mw=m[0].length;S.map(m,k,X-Math.floor(mw/2),G-20-(m.length>3?1:0));return S}
  // lying on its teeth the way a clog should, seen from the side: nobody would think that there was anything odd about it
  function flat(who,q={}){
    const{st=1}=q,S=pxSheet(76,76),w=who?C.neu:C.old,band=who?C.blue:C.red,X=38,G=66;
    for(const t of[-14,8]){const o=[];for(let j=0;j<=9;j++)for(let i=0;i<=5;i++)o.push([X+t+3+i,G-3-j,w[i>4?0:1]]);S.part(o,0);const f=[];for(let j=0;j<=9;j++)for(let i=0;i<=5;i++)f.push([X+t+i,G-j,j<1?C.snow[2]:w[i<1?3:i<4?2:1]]);S.part(f,1)}
    const o=[],s=[];for(let i=-21;i<=21;i++){const e=Math.max(0,Math.abs(i)-15),lift=i<-13?(-13-i)*.18:0;for(let j=0;j<=7;j++)if(j>=e*e*.16&&j<=7-e*e*.05)o.push([X+i,G-20+j-lift,(j*2+R(Math.sin(i*.13+who*2)*2)+8)%5===0?w[1]:i<-6?w[3]:i<15?w[2]:w[1]]);for(let j=0;j<=3;j++)if(e<6||j<2)s.push([X+i,G-13+j-lift,j===0?w[3]:i<8?w[2-(j>2?1:0)]:w[1-(j>2?1:0)]])}
    S.part(s,0).part(o,0).part(s,0);
    const loop=(x,y,h)=>{const P=curve([[X-8,G-17],[X-5,G-20-h*1.3*st],[X+6,G-20-h*1.25*st],[X+x,G+y]]);for(let k=0;k<P.length-1;k++)S.limb(P[k],P[k+1],3.8,3.8,band,k?0:1);for(let k=1;k<P.length-1;k+=2)S.part([[P[k][0],P[k][1],band[3]],[P[k][0]+1,P[k][1],band[3]]])};
    loop(15,-19,11);loop(11,-14,10);S.blob([[X-8,G-17,2.4,2,band]],1);return S}
  // the underneath: two bars, packed with snow
  function under(who){const S=pxSheet(76,76),w=who?C.neu:C.old,X=37,G=66,o=[];for(let j=-46;j<=0;j++){const t=-j,a=t>37?t-37:0,b=t<5?5-t:0,h=13.4-a*a*.115-b*b*.16;for(let i=-Math.floor(h);i<=h;i++)o.push([X+i,G+j,grain(who,i,j)?w[0]:i<-8?w[2]:w[1]])}
    S.part(o);for(const y of[-39,-18]){const q=[];for(let j=0;j<=9;j++)for(let i=-13;i<=13;i++)q.push([X+i,G+y+j,j<6?(j<1?w[3]:i<-6?w[3]:w[2]):w[0]]);S.part(q,1).blob([[X-4,G+y+3,5,1.8,C.snow],[X+4,G+y+3,4,1.4,C.snow]],0)}return S}
  const picture=(who,q)=>q.how==='flat'?flat(who,q):q.how==='under'?under(who):up(who,q);
  const spun=(who,q,mid)=>{const s=picture(who,q),r=q.r||0;return r?pxSheet(76,76).lay(s,r,mid?37:q.how==='flat'?(r>0?52:24):r>0?48:27,mid?(q.how==='flat'?52:43):66):s}; // it rocks on the edge that it leans over
  const FAR=-5; // the new one stands a little further off
  const made=new Map(); // the two of them keep the same faces in many pictures
  function draw(p){
    const{x=0,a=[],b=[],tie=0,front=0}=p,S=pxSheet(W0,H0),X=X0+x,pa={x:-19,y:0,r:0,...a},pb={x:17,y:0,r:0,...b};
    const one=(who,q)=>{if(q.gone)return;const id=who+JSON.stringify([q.how,q.r,q.eyes,q.look,q.mouth,q.st,q.tag]),T=made.get(id)||made.set(id,spun(who,q)).get(id),bx=R(X+q.x)-37,by=G0-1+(who?FAR+1:0)-R(q.y)-66;S.part(T.g.flatMap((r,j)=>r.flatMap((c,i)=>c?[[bx+i,by+j,c]]:[])),1)};
    if(front){one(0,pa);one(1,pb)}else{one(1,pb);one(0,pa)}
    if(tie){ // the two straps, pulled out into one rope with a great knot in the middle
      const z=pa.x<pb.x?1:-1,s=[X+pa.x+12*z-1,G0-14-pa.y],e=[X+pb.x-12*z-1,G0-18-pb.y],m=[(s[0]+e[0])/2,(s[1]+e[1])/2+(1-tie)*7-2],rope=(u,v,r)=>{const n=Math.max(2,R(Math.hypot(v[0]-u[0],v[1]-u[1])/3));for(let k=0;k<n;k++)S.limb([u[0]+(v[0]-u[0])*k/n,u[1]+(v[1]-u[1])*k/n],[u[0]+(v[0]-u[0])*(k+1)/n,u[1]+(v[1]-u[1])*(k+1)/n],3.6,3.6,k%3===2?C.snow:r,k?0:1)};
      rope(s,m,C.red);rope(m,e,C.blue);S.limb(m,[m[0]-7,m[1]-6],3.4,2.4,C.blue,1).limb(m,[m[0]+7,m[1]-7],3.4,2.4,C.red,1).limb(m,[m[0]-4,m[1]+7],3,2,C.red,1).limb(m,[m[0]+5,m[1]+6],3,2,C.blue,1).blob([[m[0],m[1],3.8,3.6,C.red]],1).part([[m[0],m[1]-1,C.blue[2]],[m[0]+1,m[1],C.blue[2]],[m[0]-1,m[1]+1,C.blue[1]]])}
    return S.done();
  }
  // a clog in flight is drawn by the stage itself, so it can go anywhere: fly=[x,y,turn,how,eyes,mouth] in stage pixels, by its middle
  const kept={},flying=(p,mp)=>{if(!mp.fly)return;const[x,y,r,how,eyes,mouth]=mp.fly,id=[r,how,eyes,mouth].join(),s=kept[id]||(kept[id]=spun(0,{how,r,eyes,mouth,st:1.15},1).done());s.forEach((q,j)=>q.forEach((c,i)=>c&&p(R(x)+i-37,R(y)+j-(how==='flat'?52:43),c)))};
  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/(n-1)));
  // walking with nobody in them: one swings while the other stands; heel up first, heel down first
  const SW=[[.2,4,-20],[.55,7,-9],[.85,4,13],[1,0,0]];
  function stroll(steps){const l=[],pos=[-19+24*Math.ceil(steps/2),17+24*Math.floor(steps/2)];
    for(let s=0;s<steps;s++){const w=s%2,from=pos[w];for(const[u,y,r]of SW){const at=pos.slice();at[w]=from-24*u;const dx=R((at[0]+at[1]+2)/2),o=[0,1].map(i=>({how:'flat',x:at[i]-dx,...(i===w?{y,r}:{})}));l.push([{dx,a:o[0],b:o[1]},1])}pos[w]=from-24}return l}
  const F={how:'flat'},L=[-1,0],BACK=[3,0]; // looking at each other
  const M=MONSTERS.geta={draw,w:W0,h:H0,x:X0,g:G0,land:21,gone:62,under(p,mp){flying(p,mp)},moves:{
    // clack, clack, clack: a pair of clogs strolls in with nobody wearing them. They stop. Then they get up on their heels
    arrive:[...stroll(8),[{a:F,b:F},9],[{a:{...F,r:-9,y:1},b:F},1],[{a:{...F,r:42,y:4},b:F},1],[{a:{r:-24,y:3,eyes:'shut',st:1.3},b:F},1],[{a:{r:9,eyes:'wide',mouth:'o',st:1.2},b:F},2],
      [{a:{eyes:'cross',mouth:'frown'},b:{...F,r:42,y:4}},1],[{a:{eyes:'cross',mouth:'frown'},b:{r:-24,y:3,eyes:'shut',st:1.3}},1],[{a:{eyes:'cross',look:BACK,mouth:'frown'},b:{r:9,eyes:'wide',mouth:'grin',st:1.2,tag:2}},2],[{a:{eyes:'cross',look:BACK,mouth:'shout',st:1.25},b:{eyes:'smug',mouth:'smirk',tag:-1}},4],[{a:{eyes:'cross',mouth:'frown'},b:{eyes:'cross',mouth:'frown'}},3]],
    // the new one edges in front; the old one notices, and edges in front of that; it gets a shove from behind, and says so
    idle:[[{a:{eyes:'cross',mouth:'frown'},b:{eyes:'cross',mouth:'frown'}},7],[{a:{eyes:'cross',mouth:'frown',st:.9},b:{eyes:'open',mouth:'flat',tag:1}},4],[{a:{eyes:'cross',mouth:'frown'},b:{eyes:'open',look:L,mouth:'smirk'}},4],
      [{a:{eyes:'cross',mouth:'frown'},b:{eyes:'open',look:L,mouth:'smirk',x:14,r:-9,y:1,tag:2}},2],[{a:{eyes:'cross',mouth:'frown'},b:{eyes:'smug',mouth:'smirk',x:10,r:5,tag:-1}},2],[{a:{eyes:'cross',mouth:'frown'},b:{eyes:'smug',mouth:'smirk',x:10}},5],
      [{a:{eyes:'open',look:BACK,mouth:'flat'},b:{eyes:'smug',mouth:'smirk',x:10}},3],[{a:{eyes:'cross',look:BACK,mouth:'teeth',st:1.3},b:{eyes:'smug',mouth:'grin',x:10}},6],
      [{a:{eyes:'cross',mouth:'teeth',x:-22,r:-9,y:1,st:1.2},b:{eyes:'smug',mouth:'grin',x:10}},2],[{a:{eyes:'smug',mouth:'smirk',x:-27,r:5,st:1.1},b:{eyes:'open',mouth:'o',x:10,tag:1}},2],[{a:{eyes:'smug',mouth:'grin',x:-27},b:{eyes:'cross',mouth:'teeth',x:10,st:1.3}},6],
      [{a:{eyes:'smug',mouth:'grin',x:-27},b:{eyes:'cross',mouth:'teeth',x:12,r:9,st:1.3,tag:-2}},4],[{a:{eyes:'smug',mouth:'grin',x:-27},b:{eyes:'cross',mouth:'shout',x:5,r:-10,tag:3}},1],[{a:{eyes:'wide',mouth:'o',x:-30,r:-13,st:1.3},b:{eyes:'cross',mouth:'shout',x:5,r:-10,tag:2}},2],[{a:{eyes:'wide',mouth:'o',x:-30,r:-13,st:1.2},b:{eyes:'smug',mouth:'grin',x:6}},2],[{a:{eyes:'hurt',mouth:'wavy',x:-30,r:4},b:{eyes:'smug',mouth:'grin',x:6}},4],
      [{a:{eyes:'cross',look:BACK,mouth:'shout',x:-27,r:5,st:1.3},b:{eyes:'smug',mouth:'smirk',x:6}},3],[{a:{eyes:'cross',look:BACK,mouth:'shout',x:-24,st:1.3},b:{eyes:'smug',mouth:'smirk',x:6,look:L}},2],[{a:{eyes:'cross',look:BACK,mouth:'shout',x:-24,st:1.2},b:{eyes:'smug',mouth:'smirk',x:10,r:5}},2],[{a:{eyes:'cross',mouth:'teeth',x:-21,r:-4,st:1.1},b:{eyes:'shut',mouth:'smirk',x:13,r:5,tag:-1}},3],[{a:{eyes:'cross',mouth:'frown'},b:{eyes:'shut',mouth:'frown'}},4]],
    // tomorrow's weather: kick a clog as high as you can, and see which way up it lands. The new one does the kicking
    attack:[[{a:{eyes:'open',look:BACK,mouth:'smirk',x:-17,r:6},b:{eyes:'open',look:L,mouth:'smirk'}},3],[{dx:-6,a:{eyes:'shut',mouth:'teeth',x:-13,r:-6,st:.8},b:{eyes:'smug',mouth:'grin',x:20,r:16,tag:1}},2],[{dx:-9,a:{eyes:'shut',mouth:'teeth',x:-13,r:-4,st:.7},b:{eyes:'cross',mouth:'teeth',x:22,r:30,tag:2,st:1.2}},2],[{dx:-9,a:{eyes:'shut',mouth:'teeth',x:-13,r:-5,st:.6},b:{eyes:'cross',mouth:'teeth',x:22,r:35,tag:1,st:1.3}},4],
      [{a:{eyes:'wide',mouth:'shout',y:9,x:-16,r:-32,st:1.4},b:{eyes:'cross',mouth:'shout',x:14,r:-36,y:2,tag:4,st:1.3}},1],[{a:{gone:1},fly:[116,26,-70,'','wide','shout'],b:{eyes:'cross',mouth:'shout',x:10,r:-40,y:1,tag:3}},1],[{a:{gone:1},fly:[103,-2,-130,'under'],b:{eyes:'wide',mouth:'grin',x:10,r:-30,look:[-1,-1]}},1],
      [{a:{gone:1},b:{eyes:'open',mouth:'grin',look:[0,-2],x:12,r:-8}},2],...[[52,-34,40,'under'],[46,-12,90,''],[41,12,130,'under']].map(([X,Y,r,w])=>[{a:{gone:1},fly:[X,Y,r,w,'wide','shout'],b:{eyes:'open',look:[-1,-2],mouth:'o',x:14}},1]),[{a:{gone:1},fly:[37,34,196,'flat'],b:{eyes:'wide',mouth:'o',x:15}},1],[{a:{gone:1},fly:[36,40,186,'flat'],b:{eyes:'wide',mouth:'o',x:15}},1],
      [{a:{gone:1},fly:[36,55,180,'flat'],b:{eyes:'shut',mouth:'teeth',x:16,r:6}},2],[{a:{gone:1},fly:[36,53,175,'flat'],b:{eyes:'smug',mouth:'grin',x:16}},3],[{a:{gone:1},fly:[35,54,183,'flat'],b:{eyes:'smug',mouth:'grin',x:16,y:3,r:-4}},3],
      ...N(9,(i,u)=>[{a:{gone:1},fly:[R(38+(125-38)*u),R(46+(70-46)*u-Math.sin(u*PI)*34),R((220+u*500)/15)*15,i%4===1?'under':'','shut','grin'],b:{eyes:i<6?'smug':'open',look:i<6?[0,0]:L,mouth:'grin',x:16,y:i%4===1?3:0}},1]),
      [{a:{eyes:'smug',mouth:'grin',r:7,st:.8},b:{eyes:'open',look:L,mouth:'grin'}},2],[{a:{eyes:'smug',mouth:'smirk',r:-3},b:{eyes:'smug',mouth:'smirk'}},4],[{a:{eyes:'cross',mouth:'frown'},b:{eyes:'cross',mouth:'frown'}},1]],
    // knocked into one another; one falls across the other; each says that it was the other
    hurt:[[{dx:5,a:{x:-12,y:3,r:27,eyes:'hurt',mouth:'shout',st:1.5},b:{x:18,r:14,eyes:'hurt',mouth:'shout',st:1.5,tag:3}},2],[{dx:9,a:{x:-9,r:35,eyes:'dizzy',mouth:'wavy',st:.6},b:{x:20,r:20,eyes:'hurt',mouth:'teeth',st:.6,tag:-2}},4],[{dx:5,a:{x:-17,r:-12,eyes:'wide',mouth:'o',st:1.2},b:{x:16,r:-6,eyes:'wide',mouth:'o',tag:1}},3],[{dx:1,a:{eyes:'cross',look:BACK,mouth:'shout',st:1.2},b:{eyes:'cross',look:L,mouth:'shout',st:1.2}},2]],
    // their straps are in a knot. One pulls left, one pulls right; twang. Then, for the first time ever, they go the same way, in step
    escape:[[{dx:5,a:{x:-12,y:3,r:27,eyes:'hurt',mouth:'shout',st:1.5},b:{x:18,r:14,eyes:'hurt',mouth:'shout',st:1.5,tag:3}},2],[{dx:9,a:{x:-9,r:35,eyes:'dizzy',mouth:'wavy',st:.6},b:{x:20,r:20,eyes:'hurt',mouth:'teeth',st:.6,tag:-2}},4],
      [{dx:-5,tie:.2,a:{x:-20,eyes:'open',look:BACK,mouth:'o',st:.5},b:{x:18,eyes:'open',look:L,mouth:'o',st:.5}},5],...N(4,i=>[{dx:-5,tie:.6+i*.13,a:{x:-23-i*4,r:i%2?-15:-8,eyes:'cross',mouth:'teeth',st:.45},b:{x:21+i*4,r:i%2?8:15,eyes:'cross',mouth:'teeth',st:.45,tag:i%2}},2]),
      [{dx:-5,tie:1,a:{x:-38,r:-22,eyes:'shut',mouth:'teeth',st:.4},b:{x:36,r:22,eyes:'shut',mouth:'teeth',st:.4}},4],[{dx:-5,tie:.1,a:{x:-15,y:5,r:20,eyes:'hurt',mouth:'shout',st:.5},b:{x:13,y:5,r:-20,eyes:'hurt',mouth:'shout',st:.5,tag:3}},2],[{dx:-5,tie:.2,a:{x:-19,eyes:'open',look:BACK,mouth:'flat',st:.5},b:{x:17,eyes:'open',look:L,mouth:'flat',st:.5}},5],[{dx:-5,tie:.2,a:{x:-19,eyes:'shut',mouth:'frown',st:.45},b:{x:17,eyes:'shut',mouth:'frown',st:.45}},4],
      ...[[-14,'open','teeth'],[12,'wide','o'],[-10,'open','grin'],[0,'open','grin']].map(([r,e,m],i)=>[{dx:-3+i*7,flip:1,tie:.25,a:{x:18,r,eyes:e,mouth:m,st:.5},b:{x:-18,r:-r*.6,eyes:e,mouth:m,st:.5}},2]),
      ...N(16,(i,u)=>[{dx:R(24+i*7.6),flip:1,tie:.25,a:{x:18,y:[3,7,6,1][i%4],r:[-14,-6,8,4][i%4],eyes:'shut',mouth:'grin',st:[.5,.8,.9,.5][i%4]},b:{x:-18,y:[3,7,6,1][i%4],r:[-14,-6,8,4][i%4],eyes:'shut',mouth:'grin',st:[.5,.8,.9,.5][i%4],tag:[2,0,-2,0][i%4]}},1]),[{dx:170,a:{gone:1},b:{gone:1}},8]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C}=T,Q=C.snow,chip=['#8c5636','#bb7f4f','#ecc88a','#fff0c4'];
    // the marks of two teeth in the snow, and the clack
    const mark=(X,far)=>{const y=G+(far?-1:3);for(const t of[-10,11])for(let i=-3;i<=3;i++){p(X+t+i,y,'#a398c6');p(X+t+i,y+1,Math.abs(i)<3?'#b9aed8':null)}};
    const clack=(s,X,Y)=>{if(s<0||s>4)return;for(const[a,l]of[[-155,4],[-90,5],[-25,4]]){const q=a*PI/180;for(let d=3+s;d<3+s+l-s*.7;d++)p(X+Math.cos(q)*d,Y+Math.sin(q)*d*.8,s<2?'#ffffff':'#ffe2a0')}};
    const step=(t,X,far)=>{if(k>=t){if(k<t+44)mark(X,far);puff(p,k-t,X,G+(far?-5:1),4,Q,t);clack(k-t,X-22,G-6-(far?6:0))}};
    if(mv==='arrive'){for(let s=0;s<8;s++){const w=s%2,X=x+(w?17:-19)+24*(3-(s>>1));step(s*4+3,X,w)}puff(p,k-43,x-19,G,6,Q,3);clack(k-43,x-30,G-6);puff(p,k-48,x+17,G-4,6,Q,4);clack(k-48,x+30,G-8)}
    if(mv==='attack'){for(let i=0;i<3;i++)puff(p,k-5-i,x+30+i*4,G-4,4,Q,i);
      star(p,k-11,x-3,G-16,13,FX_C.gold,.4);puff(p,k-11,x-12,G,8,Q,4);bits(p,k-11,x-6,G-16,18,chip,{sp:3.2,up:2,seed:4,life:9});
      if(k>=12&&k<16)for(let i=0;i<5;i++)for(let j=0;j<9;j++)p(x-22+i*5-(k-12)*5,G-46-(k-12)*14+j*2,Q[j%2?1:3]);
      if(k>=13&&k<21){const w=4+(k-13)*1.7;for(let i=-w;i<=w;i++)for(let j=0;j<3;j++)if((i/w)**2+((j-1)/1.6)**2<1)p(36+i,G+j,'#8a80b4')} // where it will come down
      star(p,k-21,H+34,G-36,14,FX_C.gold,.2);bits(p,k-21,H+34,G-38,16,chip,{sp:3,seed:6});for(let i=0;i<3;i++){const u=k-22-i;if(u>=0&&u<11&&(u<8||u%2)){const a=u*.5+i*2.1;const X=H+34+Math.cos(a)*17,Y=G-30+Math.sin(a)*4;p(X,Y,'#fff6cf');p(X-1,Y,'#ffb52e');p(X+1,Y,'#ffb52e');p(X,Y-1,'#ffb52e');p(X,Y+1,'#ffb52e')}}
      // it came down teeth up, so: rain. A very small cloud, for one
      const c=k-30;if(c>=0&&c<20){const w=Math.min(1,(c+1)/4),cy=G-54,cx=H+33;if(c>=3&&c<18)for(let i=0;i<9;i++){const u=((c*.17+fxRand(i,4))%1);for(let q=0;q<3;q++)p(cx-13+i*3.4-u*2,cy+5+u*26+q,q?'#8fd0f4':'#d8f4ff');if(u>.86)p(cx-15+i*3.4,cy+31,'#d8f4ff')}
        for(const[a,b,r]of[[-10,1,5],[-2,-3,7],[8,-1,6],[14,2,4]])for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d<=r*w&&b+j<5&&!(c>14&&fxRand(R(a+i)*7+R(b+j)*3,2)<(c-14)*.2))p(cx+a+i,cy+b+j,b+j>3?'#5d5f8e':i+j<-r*.5?'#dfe4f6':i+j<r*.4?'#a9b1d6':'#7f86b4')}}
      puff(p,k-38,x-19,G,6,Q,5);clack(k-38,x-38,G-6)}
    if(mv==='idle'){const s=k%70;for(const[t,X,Y]of[[17,x-6,G-10],[33,x-42,G-6]])clack(s-t,X,Y);const q=s-46;if(q>=0&&q<5)star(p,q,x-12,G-24,6,chip)}
    if(mv==='hurt'||mv==='stun'){star(p,k,x+2,G-34,9,chip,.3);bits(p,k,x-4,G-26,14,chip,{sp:2.8,seed:2});clack(k-2,x+20,G-50)}
    if(mv==='escape'){star(p,k,x+2,G-34,9,chip,.3);bits(p,k,x-4,G-26,14,chip,{sp:2.8,seed:2});
      if(k>11&&k<23)for(const e of[-1,1])puff(p,(k-11)%6,x-5+e*(30+(k-11)),G+(e<0?1:-5),4,Q,k>>2);
      star(p,k-23,x-5,G-28,12,FX_C.gold,.3);bits(p,k-23,x-5,G-24,14,chip,{sp:2.6,seed:7});
      for(let i=0;i<4;i++){const X=x+24+i*30,t=45+i*4;puff(p,k-t,X-14,G+1,5,Q,i);puff(p,k-t,X+18,G-4,5,Q,i+5);clack(k-t,X+30,G-8)}}
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
