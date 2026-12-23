'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Card guard: twenty old picture cards that stood up one night when nobody had put them back in the box. No glue. He holds himself together by
// being very serious. Which face he has depends on which card is on top, and he cannot always choose.
{
  const PAL={k:'#1c1430',f:'#ffe2bd',F:'#dca27c',w:'#ffffff',r:'#d8324a',R:'#8e1838',y:'#ffd04a',Y:'#d08a1e',b:'#3f7fe0',B:'#1f2f7c',s:'#9ad4f6',g:'#3cae5c',G:'#1c6c4c',p:'#ff9cb8',P:'#ffd8e2',o:'#ff8a3c',c:'#fff3d6',n:'#c8d4ea',N:'#8c9cc4',v:'#7a4cc0'};
  const TEAL=['#063a4a','#0d6672','#16979a','#56d0c4'],GOLD=['#96601a','#dca432','#ffd866','#fff3b8'];
  const W=150,H=128,CX=75,GR=110,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  // the pictures: [colour of the paper, 9 x 10 typed picture]
  const PIC={fuji:['#bfe6fa',['......rr.','......rr.','...ww....','..wwww...','..wbww...','.bbbbbb..','.bbbbbbb.','bbbbbbbbb','ggggggggg','GGGGGGGGG']],fish:['#fff3d6',['.....rr..','..rr..rr.','.rrrr.r..','rwrrrrr..','kwrrrrr..','rrrrrrr..','.rrRR.r..','..rr..rr.','.ss..ss..','s..ss..ss']],moon:['#27327c',['...yyy...','..yyyyy..','.yyyyyyy.','.yyyyyyy.','.yyyyyyy.','..yyyyy..','...yyy..n','n..n...n.','.n.n..n.n','GGGGGGGGG']],plum:['#ffe0ea',['..rr.rr..','..rrrrr..','.rrryrrr.','.rryyyrr.','..rryrr..','..rrrrr.k','...r.r.k.','.k....k..','..kk.k...','....kk...']],maple:['#ffeaa8',['....o....','.o..o..o.','.ooooooo.','..ooroo..','ooororooo','..ooroo..','.oo.r.oo.','....r....','....r....','...r.....']],wave:['#e6f6ff',['....bbb..','..bbwwbb.','.bwwbbwb.','.bw..bbb.','bbw...bb.','bbbw..bb.','BbbbbbbbB','bbBBbbBBb','BBbbBBbbB','BBBBBBBBB']],brolly:['#dff2c8',['....k....','..rrrrr..','.rrwrwrr.','rrwrrrwrr','rRrRrRrRr','....y....','....y....','....y....','..y.y....','..yyy....']]};
  const FACE={
    samurai:['#8fcdec',['......kk.......','.....kkkk......','...kkkkkkkkk...','..kkkkkkkkkkk..','.kkffffffffkkk.','.kffffffffffkk.','.kkkkffffkkkkk.','.fffkkkfkkkffk.','.fkwwffkwwfffF.','.fkkwffkkwfffF.','.fffffffffffff.','.ffffFFffffffF.','.fkkkkkkkkkffF.','kkkffrrrrfkkkF.','k..ffffffffFF..','...fffkkffFF...','bbbbffkkfFbbbbb','bbbbbbffbbbbbbb']],
    princess:['#ffc6d6',['......y........','.y...yry...y...','.yyyyyyyyyyy...','..kkkkkkkkkk...','.kkkkkkkkkkkk..','kkkkwwwwwwkkkk.','kkkwkkwwkkwkkk.','kkkwwwwwwwwkkk.','kkwkkkwwkkkwkk.','kkwwkwwwwkwwkk.','kkwwwwwwwwwwkk.','kkppwwwwwwppkk.','kkwwwwrrwwwwkk.','kkkwwwrrwwwkkk.','kkkkwwwwwwkkkk.','kkkkkwwwwkkkkk.','kkkrrrwwrrrkkk.','kkrryrrrryrrkk.']],
    oni:['#ffe28c',['..y.......y....','..yy.....yy....','..yyk.k.kyy.k..','.kkkkkkkkkkkkk.','.kkkkkkkkkkkkk.','.kkrrkkrkkrrkk.','.krrrrrrrrrrrk.','.kkkkrrrrkkkkr.','.rrkkkrrkkkrrr.','.rkyyrrrkyyrrR.','.rkkyrrrkkyrrR.','.rrrrrrrrrrrrR.','.rrrrRRRrrrrRR.','.rkkkkkkkkkkrR.','.rwkkwkkwkkwrR.','.rkkkkkkkkkkRR.','..rrrrrrrrrRR..','...rrrrrrRRR...']],
    cry:['#c4d4f4',['.......n.......','......nnn......','....nnnnnnn....','...nnwwwwwnn...','..nwwwwwwwwwn..','..nwwwwwwwwwN..','.nwkwkwwkwkwN..','.nwwkwwwwkwwN..','.nwkwkwwkwkwN..','.nwswwwwwwswN..','.nwswwkkwwswN..','.nwswkkkkwswN..','.nwwwkRRkwwwN..','.nwwwkRRkwwwNN.','.nwwwwkkwwwwN..','.nwwwwwwwwwNN..','..nwwNwwNwwN...','...nn..nn..nn..']],
    fox:['#d4f0b0',['..o.......o....','.ooo.....ooo...','.oPoo...ooPo...','.oPPooooooPPo..','.oooooooooooo..','.oooooooooooo..','ooookoooookooo.','oookokoookokoo.','ooooooooooooooY','oowwwoooowwwoo.','.wwwwwoowwwwwY.','.wwwwwwwwwwwwY.','..wwwwkkwwwwY..','..wwkwkkwkwwY..','...wwkwwkwwY...','....wwwwwwY....','.....wwwwY.....','......ww.......']]};
  // one card, wherever it is and however it lies. put(x,y,colour); sx: turned about its long side (below 0: we see the back), fl: how flat it lies
  function card(put,q){const{x,y,a=0,w=12,h=15,k='back',sx=1,fl=0}=q,sxx=Math.max(.14,Math.abs(sx)),fy=1-fl*.62,c=Math.cos(a*D),s=Math.sin(a*D),n=Math.ceil(Math.hypot(w,h)/2)+1,back=k==='back'||sx<0,P=back?null:FACE[k]||PIC[k],big=!!FACE[k],m=(n+1);
    for(let j=-Math.ceil(m*fy);j<=Math.ceil(m*fy);j++)for(let i=-m;i<=m;i++){const jj=j/fy,u=(i*c+jj*s)/sxx,v=-i*s+jj*c;if(Math.abs(u)>w/2||Math.abs(v)>h/2)continue;const e=Math.min(w/2-Math.abs(u),h/2-Math.abs(v)*1),lx=Math.floor(u+w/2),ly=Math.floor(v+h/2);let o;
      if(back){const g=Math.abs(u)/w+Math.abs(v)/h,z=big||w>15?.3:.26;o=e<1?GOLD[u+v<0?2:1]:e>=2&&e<2.9&&w>7?TEAL[u+v<0?1:0]:g<z*.45?TEAL[0]:g<z?GOLD[u+v<0?2:1]:TEAL[u+v<-w*.3?3:u+v<w*.35?2:1]}
      else{const ix=lx-Z((w-(big?15:9))/2),iy=ly-Z((h-(big?18:10))/2),ch=(P[1][iy]||'')[ix];o=e<1?(u+v<0?GOLD[2]:GOLD[1]):ch&&ch!=='.'?PAL[ch]:P[0]}
      put(x+i,y+j,o)}}
  // the twenty, from the feet up. This is also the order in which he is built
  const NAME=['footL','footR','legL','legR','skirtL','skirtR','skirtM','belly1','belly2','chest1','chest2','upL','upR','handL','handR','shL','shR','head','hatL','hatR'],KIND=['fuji','wave','back','back','back','back','maple','fish','moon','plum','brolly','back','back','back','back','back','back','head','back','back'],ID=Object.fromEntries(NAME.map((n,i)=>[n,i]));
  const DRAW=['handR','upR','legR','footR','legL','footL','skirtL','skirtR','skirtM','belly2','belly1','chest2','chest1','shR','hatR','hatL','head','shL','upL','handL'].map(n=>ID[n]);
  const THROW=['shL','skirtR','belly2','shR','skirtL','chest2','hatR'].map(n=>ID[n]);
  const jit=i=>(fxRand(i,3)-.5)*9;
  // where card i is in pose p, from the middle of his feet (y goes up)
  function place(i,p){const{lean=0,sq=1,aL=[18,10],aR=[18,10],fL=[0,0],fR=[0,0],wb=1,ph=0,hs=1,hd=[0,0,0],face='samurai',fall=0,burst=0,slip=[0,0,0],by=0}=p,n=NAME[i],s=n.endsWith('L')||n==='belly1'||n==='chest1'?-1:n==='head'||n==='skirtM'?0:1;let x=0,y=0,a=jit(i),w=12,h=15;
    const ft=s<0?fL:fR,hip=[s*6.5,22*sq+by],foot=[s*8+ft[0],4+ft[1]],ld=[hip[0]-foot[0],hip[1]-foot[1]],la=Math.atan2(ld[0],ld[1])/D;
    const sh=[s*15,(48*sq)+by],A=s<0?aL:aR,dir=q=>[s*Math.sin(q*D),-Math.cos(q*D)];
    if(n.startsWith('foot')){x=lerp(foot[0],hip[0],.12);y=lerp(foot[1],hip[1],.12);a=la*.8+jit(i)*.6;w=11;h=12}
    else if(n.startsWith('leg')){x=lerp(foot[0],hip[0],.66);y=lerp(foot[1],hip[1],.66);a=la+jit(i)*.5;w=10;h=14}
    else if(n.startsWith('skirt')){x=s*10.5;y=(s?23.5:22.5)*sq+by;a=-s*17+jit(i)*.4;w=s?12:13;h=s?15:16}
    else if(n.startsWith('belly')){x=s*6.4;y=33*sq+by;w=13;h=15}
    else if(n.startsWith('chest')){x=s*6.6;y=44.5*sq+by;w=13;h=15}
    else if(n.startsWith('sh')){x=s*15.5;y=50*sq+by;a=s*62+jit(i)*.5;w=10;h=15}
    else if(n.startsWith('up')){const d=dir(A[0]);x=sh[0]+d[0]*5.5;y=sh[1]+d[1]*5.5;a=-s*A[0]+jit(i)*.4;w=8;h=13}
    else if(n.startsWith('hand')){const d=dir(A[0]),e=dir(A[0]+A[1]);x=sh[0]+d[0]*10+e[0]*6;y=sh[1]+d[1]*10+e[1]*6;a=-s*(A[0]+A[1])+jit(i)*.4;w=9;h=13}
    else if(n.startsWith('hat')){x=s*6.4+hd[0];y=80.5*sq+by+hd[1];a=s*50+hd[2];w=8;h=17}
    else{x=-1+hd[0];y=63*sq+by+hd[1];a=hd[2]+jit(i)*.2;w=19;h=23}
    const t=wb*1.3;x+=Math.sin(ph+y*.07)*t*y/50+lean*(y/60)**1.3;y+=Math.sin(ph*1.7+i)*wb*.35;a+=Math.sin(ph+i*1.3)*wb*2.2+lean*.55;
    if(n==='belly1'){x+=slip[0];y+=slip[1];a+=slip[2]}
    if(burst){const b=Math.atan2(y-34,x+.1)+(fxRand(i,5)-.5)*.9,q=(9+fxRand(i,6)*15)*burst;x+=Math.cos(b)*q;y=Math.min(n==='head'?74:84,Math.max(5,y+Math.sin(b)*q));a+=(fxRand(i,7)-.5)*110*burst}
    let fl=0;if(fall){const hd2=n==='head',u=cl(fall*1.5-i/20*.5),v=u*u;const X=hd2?-3:(fxRand(i,11)-.5)*58,Y=hd2?18:2+Math.floor(i*.55)*(1-Math.abs(X)/44);x=lerp(x,X,1-(1-u)**1.6);y=lerp(y,Y,v);a=lerp(a,hd2?-9:(fxRand(i,12)-.5)*150,u);fl=hd2?0:cl(u*1.6-.6)}
    return{x,y,a,w,h,k:KIND[i]==='head'?face:KIND[i],sx:n==='head'?hs:1,fl}}
  function draw(p){const{miss=0,bld=1,only=0,hop=0}=p,S=pxSheet(W,H),off=new Set(THROW.slice(0,miss));
    for(const i of only?[ID.head]:DRAW){if(off.has(i)||bld*24<i+4&&bld<1)continue;const q=only?{x:0,y:12+hop,a:p.ca||0,w:19,h:23,k:p.face,sx:p.hs===undefined?1:p.hs,fl:0}:place(i,p),o=[];card((X,Y,c)=>o.push([X,Math.min(GR,Y),c]),{...q,x:CX+q.x,y:GR-q.y});S.part(o,1)}
    return S.done()}
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,lean:0,sq:1,aL:[18,10],aR:[18,10],fL:[0,0],fR:[0,0],wb:1,ph:0,hs:1,hd:[0,0,0],face:'samurai',fall:0,burst:0,slip:[0,0,0],by:0,miss:0,bld:1,only:0,hop:0,ca:0},SNAP='face miss only bld'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='soft'?v*v*(3-2*v):how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);if(to.ph!==undefined)o.ph=to.ph;o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // the top card turns over: from face a to face b in six ticks
  const flip=(a,b,o={})=>[k=>({...(typeof o==='function'?o(k):o),hs:[.72,.34,.1,.3,.7,1][k],face:k<3?a:b}),6];
  const SAL={aR:[125,92]},LAND=17,NB=30,TN=THROW.length,T0=12,home=k=>40+k*2;
  const M=MONSTERS.karutaguard={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:80,moves:{
    // somebody is dealing. Feet, legs, belly... the last card is the face, and it lies the wrong way up
    arrive:track([[(k,u)=>({bld:Math.min(.999,(k+1)/NB),hs:-1,wb:1.5,ph:k*.5}),NB],[{hs:-1,sq:.95,wb:2,ph:15},2],[k=>({hs:[-.7,-.3,.1,.5,.9,1][k],ph:15.5+k*.3}),6],[k=>({...SAL,sq:1.02,ph:17.2+k*.1}),9,3],[k=>({ph:18.1+k*.15}),6,4,'soft']]),
    // do not breathe. Do not... there goes the fish. Back, fish! And now who is that? He is not a princess. He is not
    idle:track([[k=>({ph:k*.26}),14],[k=>({ph:3.6+k*.26,slip:[-k*.5,-k*.55,-k*1.6]}),12],[k=>({ph:6.8+k*.2,slip:[-6-k*.3,-6.6-k*.4,-19-k*2],hd:[-1.5,-1.5,-9],lean:-1}),6,3,'soft'],[{ph:8,aL:[24,-62],slip:[-6,-6,-16],hd:[-1.5,-1.5,-9]},5,5,'soft'],[{ph:8.3,aL:[14,-42],slip:[0,0,0],hd:[-1,-1,-5]},4,4,'soft'],[k=>({ph:8.5+k*.3,wb:2.2,lean:Math.sin(k*.9)*2.4}),7,2,'soft'],flip('samurai','princess',k=>({ph:10.6+k*.2})),[k=>({face:'princess',ph:11.8+k*.24,hd:[0,0,Math.sin(k*.5)*5]}),13],flip('princess','samurai',k=>({ph:14.9+k*.2})),[k=>({...SAL,ph:16.05+k*.15,sq:1.01}),10,7,'soft'],[k=>({ph:17.55+k*.144}),10,8,'soft']]),
    // the top card is an ogre now. In this game you must be quick
    attack:track([flip('samurai','oni',k=>({lean:k*1.1,aL:[18+k*20,10+k*6],aR:[18+k*20,10+k*6]})),[k=>({face:'oni',lean:8+(k%2),aL:[142,44],aR:[142,44],sq:.95,fL:[-3,0],fR:[3,0],hd:[1,0,6]}),6],
      [k=>{const n=k>>1,h=k%2,L=n%2===0;return{face:'oni',miss:n+1,lean:h?-4:-9,sq:.97,fL:[-6,0],fR:[4,0],aL:L?(h?[74,16]:[100,-6]):[130,44],aR:L?[130,44]:(h?[-38,-30]:[-66,-28]),hd:[-2,-1,-8],wb:1.4,ph:k}},TN*2],[{face:'oni',miss:TN,lean:-3,wb:1.6,ph:15},3,3],flip('oni','fox',k=>({miss:TN,wb:2.2,ph:15.5+k*.5})),[k=>({face:'fox',miss:cl(TN-Math.max(0,Math.floor((41+k-home(0)-5)/2)+1),0,TN),aL:[60+Math.sin(k*.8)*12,60],aR:[60-Math.sin(k*.8)*12,60],wb:1.8,ph:18.5+k*.5,by:k%2?.8:0}),19],flip('fox','samurai',{ph:18.85}),[{ph:18.85},3]]),
    hurt:track([[{dx:5,burst:.75,face:'cry',lean:6,aL:[95,20],aR:[95,20]},2],[{dx:8,burst:1.1,face:'cry',lean:9,aL:[100,20],aR:[100,20]},3,2],[{dx:6,burst:.35,face:'cry',lean:2},2],[{dx:4,face:'cry',sq:.93,wb:2.5,ph:2},3,1],[{dx:2,face:'samurai',wb:2,hs:.6},1],[{dx:1,face:'samurai',wb:1.5,ph:1},2]]),
    // that is all of him. The wind comes for the cards; the face stays, and looks round, and runs after them
    escape:track([[{dx:5,burst:.75,face:'cry',lean:6,aL:[95,20],aR:[95,20]},3],[{dx:8,burst:1.1,face:'cry',lean:9,aL:[100,20],aR:[100,20]},3,2],[{dx:8,burst:.1,face:'cry',wb:3},2],[k=>({dx:8,face:k<8?'cry':'samurai',wb:4+k*.4,ph:k*1.1,lean:Math.sin(k*1.1)*(3+k*.6),aL:[80+Math.sin(k*1.3)*30,20],aR:[80-Math.sin(k*1.3)*30,20]}),10],[(k,u)=>({dx:8,face:'cry',fall:u,wb:2*(1-u)}),9],[{dx:8,face:'cry',fall:1,wb:0},5],[k=>({dx:8,only:1,face:'cry',hop:Math.max(0,6-k*k*.7),ca:-9+Math.min(k,4)*2}),20],[{dx:8,only:1,face:'samurai',hs:.4},1],[{dx:8,only:1,face:'samurai',ca:-9},3],[{dx:8,only:1,face:'samurai',ca:9},4,2],[(k,u)=>({only:1,face:'samurai',dx:8+u*u*50+u*62,hop:Math.abs(Math.sin(k*.72))*11,ca:Math.sin(k*.72)*17}),18],[{only:1,dx:200},2]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,ring,glint,FX_C}=T;
      const one=q=>{const o=new Map();card((X,Y,c)=>o.set(Z(Y)*1000+Z(X),c),q);for(const key of o.keys())for(const d of[1,-1,1000,-1000])if(!o.has(key+d)){const K=key+d,Y=Math.floor((K+500)/1000);p(K-Y*1000,Y,'#1c1430')}for(const[K,c]of o){const Y=Math.floor((K+500)/1000);p(K-Y*1000,Y,c)}};
      const slap=(t,X,Y,n=1)=>{if(t<0||t>3)return;for(let i=0;i<8;i++){const a=i/8*TAU+.3;for(let d=0;d<4*n;d++)p(X+Math.cos(a)*(4+t*3+d),Y+Math.sin(a)*(3+t*2+d*.7),d<2?'#ffffff':'#ffd866')}};
      if(mv==='arrive'){for(let i=0;i<20;i++){const t1=Math.ceil((i+4)/24*NB)-1,u=(k-(t1-6))/6;if(u<0||u>=1)continue;const e={...B0,hs:-1},q=place(i,e),v=1-(1-u)**1.7;one({...q,x:lerp(x+86,x+q.x,v),y:lerp(G-70-fxRand(i,2)*20,G-q.y,v)-Math.sin(u*Math.PI)*10,a:q.a+(1-u)*300,sx:i===ID.head?-1:1});for(let d=0;d<7;d++)if(u<.8)p(lerp(x+86,x+q.x,v)+12+d,lerp(G-80,G-q.y,v)-Math.sin(u*Math.PI)*10,'#ffffff')}for(let i=0;i<20;i++){const t=k-Math.ceil((i+4)/24*NB)+1;if(t>=0&&t<2){const q=place(i,B0);for(const s of[-1,1])for(let d=0;d<3;d++)p(x+q.x+s*(q.w*.6+2+d+t*2),G-q.y-q.h*.4-d,'#ffffff')}}puff(p,k-5,x-8,G,4);puff(p,k-6,x+8,G,4,FX_C.snow,2);star(p,k-34,x,G-63,8,FX_C.gold);glint(p,k-41,x+14,G-74,5,FX_C.gold)}
      if(mv==='idle'){const n=M.moves.idle.length,t=k%n;if(t>=24&&t<32)for(let i=0;i<3;i++)for(let d=0;d<3;d++)p(x-15-i*2+(i-1)*d,G-80-d-(i===1?2:0),'#1c1430');slap(t-41,x-14,G-33,.7);star(p,t-51,x,G-64,7,['#ff9cb8','#ffd8e2','#ffffff','#ffffff']);if(t>=54&&t<68)for(let i=0;i<4;i++){const u=((t-54)*.07+i*.25)%1,X=x-18+i*12+Math.sin(u*7+i)*3,Y=G-62-u*26;p(X,Y,'#ff6a94');p(X+2,Y,'#ff6a94');p(X,Y+1,'#ff6a94');p(X+1,Y+1,'#ff9cb8');p(X+2,Y+1,'#ff6a94');p(X+1,Y+2,'#ff6a94')}glint(p,t-79,x+14,G-74,4,FX_C.gold)}
      if(mv==='attack'){if(k>=6&&k<12)for(let i=0;i<6;i++){const a=i*1.05+k*.3,r=30-(k-6)*3;for(let d=0;d<4;d++)p(x+4+Math.cos(a)*(r+d),G-62+Math.sin(a)*(r+d)*.8,d<2?'#ffffff':'#ff8a5c')}star(p,k-3,x,G-64,8,['#8e1838','#d8324a','#ff8a5c','#ffffff']);
        THROW.forEach((id,i)=>{const t=k-T0-i*2,sx0=x-34,sy0=G-52+(i%2)*4,tx=hx+38+fxRand(i,2)*8,ty=G-14-((i*17)%36),r=home(i),q=place(id,B0),gx=hx+26+fxRand(i,3)*48,gy=G+1+(i%3)*2;if(t<0)return;const b={w:q.w,h:q.h,k:i%2?q.k:q.k==='back'?['fuji','maple','wave','plum'][i%4]:q.k};
          if(t<5){const u=(t+1)/5,X=lerp(sx0,tx,u),Y=lerp(sy0,ty,u)-Math.sin(u*Math.PI)*3;for(let e=-1;e<=1;e++)for(let d=6;d<26;d++)if((d+e*5)%7<5)p(X+d,Y+e*3.4-d*.02,d<14?'#ffffff':'#d6e6f8');one({...b,x:X,y:Y,a:t*78+i*30,fl:.25})}
          else if(k<r){const u=cl((t-5)/6);one({...b,x:lerp(tx,gx,u),y:lerp(ty,gy,u*u)-Math.sin(u*Math.PI)*9,a:lerp(40,(fxRand(i,4)-.5)*80,u)+(1-u)*200,fl:.2+u*.8})}
          else if(k<r+5){const u=(k-r+1)/6;one({...q,x:lerp(gx,x+q.x,u),y:lerp(gy,G-q.y,u)-Math.sin(u*Math.PI)*22,a:q.a+(1-u)*360,fl:0})}
          slap(t-4,tx,ty,1.2);if(t===4||t===5)star(p,t-4,tx,ty,9,['#d08a1e','#ffd04a','#fff3b8','#ffffff']);slap(k-r-5,x+q.x,G-q.y,.6)});
        star(p,k-T0-TN*2-3,hx+42,G-26,16,FX_C.gold);puff(p,k-LAND-2,hx+36,G,7);puff(p,k-LAND-9,hx+44,G,8,FX_C.snow,3)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<12){puff(p,k-7,x-8,G,6);puff(p,k-7,x+12,G,6,FX_C.snow,3);for(let i=0;i<12;i++){const a=fxRand(i,2)*TAU,r=8+k*4.4;if(k<8)p(x+4+Math.cos(a)*r,G-40+Math.sin(a)*r*.8+k*k*.3,i%2?GOLD[2]:'#ffffff')}}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;one({x:x+3+Math.cos(a)*20,y:G-86+Math.sin(a)*4,a:k*20+i*50,w:6,h:8,k:'back'})}
      if(mv==='escape'){puff(p,k-24,x-14,G,8);puff(p,k-25,x+22,G,8,FX_C.snow,3);puff(p,k-27,x+6,G,9,FX_C.snow,5);
        // the pile, once the face is out of it: each card waits for its gust
        const pp={...B0,face:'cry',fall:1,wb:0};if(k>=32){const L=[...DRAW].filter(i=>i!==ID.head);L.forEach((i,j)=>{const q=place(i,pp),t=k-34-(L.length-1-j)*.75,X=x+8+q.x,Y=G-q.y;if(t<0){one({...q,x:X,y:Y});return}const X1=X+t*t*.8+t*3,Y1=Y-t*4-Math.sin(t*.5+i)*7;if(X1<x+90)one({...q,x:X1,y:Y1,a:q.a+t*36,fl:cl(1-t*.3),sx:Math.cos(t*.7+i)>0?1:-1})});if(k<58)for(let i=0;i<5;i++){const u=((k-32)*.09+i*.2)%1,X=x-50+u*120,Y=G-6-i*11;for(let d=0;d<16;d++)if(d%6<5)p(X+d,Y+Math.sin((X+d)*.09+i)*2.4,d>11?'#ffffff':'#dceaf8')}}
        const h=k-60;if(h>=0)for(const t of[4,9,13,17])puff(p,h-t,x+8+(t/18)**2*50+t/18*62,G,4,FX_C.snow,t)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[7][0],dx:4},18],...h.slice(8)];
}
if(typeof module!=='undefined')module.exports={};
