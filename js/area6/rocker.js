'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Rocking reindeer: painted wood on two curved runners, with a lamp for a nose. It cannot take one step. It can only rock, and it has
// got very far on that, because in its own opinion it can also fly.
{
  const W0=208,H0=118,X0=124,G0=110,R_=Math.PI/180;
  const C={wood:['#6a2c1c','#b05c2c','#e09a4c','#ffd68c'],cream:['#a8744c','#e0b888','#fbe6bc','#fffaea'],red:['#741636','#c02440','#ee5048','#ffa088'],green:['#114a44','#1f7a5c','#3fae72','#a4ec9c'],gold:['#7c4a1c','#c98a2e','#f6cc54','#fff4b8'],yarn:['#8c86c0','#c8cae8','#f0f1ff','#ffffff'],horn:['#6a3a1c','#b07438','#e8b060','#ffe8b0'],nose:['#8c0f34','#e02440','#ff5a4c','#ffd0b0'],dark:['#3a2038','#5c3450','#80506a','#a87c88']};
  const mix=(a,b,t)=>a+(b-a)*t,mod=(a,n)=>((a%n)+n)%n,cl=(v,a,b)=>v<a?a:v>b?b:v;
  const hx=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
  // Everything is given in the toy's own space, standing level: x to the right, y up from the snow. The runners are part of a circle of radius RO
  // about a point RO above the snow, so rocking is rolling: turn by a and the whole toy also moves along by RO*a.
  const RO=74,K=.82;
  // where the toy stands for a pose: cx, cy is the middle of the circle, for a tilt of A. Tipped past the ends of its runners it lies on whatever is lowest
  const headAt=(p,u,v)=>{const h=(p.head||0)*R_,c=Math.cos(h),s=Math.sin(h),n=p.np||[-21,52];return[n[0]+u*c+v*s,n[1]-u*s+v*c]};
  function stand(p){const A=(p.a||0)*R_,c=Math.cos(A),s=Math.sin(A),g=G0-1-(p.y||0)+(p.low||0);if(!p.over)return{A,c,s,cx:X0+(p.x||0)+(p.slide?0:RO*A*K),cy:g-RO*K};
    const low=[[-41,13],[41,13],[-20,3],[0,0],[20,3],[34,38],[5,42],[13,42],headAt(p,-25,-2),headAt(p,9,33),headAt(p,-4,26),headAt(p,18,8)].reduce((m,[u,v])=>Math.max(m,u*s+(RO-v)*c),-1e9);
    return{A,c,s,cx:X0+(p.x||0)-(2*c-(RO-30)*s)*K,cy:g-low*K}}
  const put=(b,u,v)=>[b.cx+(u*b.c-(RO-v)*b.s)*K,b.cy+(u*b.s+(RO-v)*b.c)*K];
  const nose=p=>put(stand(p),...headAt(p,-21,-1.6)); // the effects use this too
  function draw(p){
    const{a=0,x=0,y=0,head=0,ear=0,lag=0,eyes='open',look=[-1,0],lamp=1,mouth='smile',bell=0,slide=0,low=0,jaw=0}=p,S=pxSheet(W0,H0),st=stand(p),{c,s,cx,cy}=st,at=(u,v)=>put(st,u,v),turn=p.over||Math.abs(a+head)>62?mod(Math.round((a+head)/90),4):0;
    const light=(nx,ny)=>-(nx*c-ny*s)*.52-(nx*s+ny*c)*.8; // the light stays where it is while the toy turns
    // a shape between two rows of points in the toy's space, or along a line: filled by walking the picture
    const solid=(P,col,sep=1)=>{const Q=P.map(q=>at(q[0],q[1])),o=[];let y0=1e9,y1=-1e9;for(const q of Q){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
      for(let j=Math.floor(y0);j<=y1;j++){const X=[];for(let i=0;i<Q.length;i++){const[ax,ay]=Q[i],[bx,by]=Q[(i+1)%Q.length];if(ay<=j&&by>j||by<=j&&ay>j)X.push(ax+(j-ay)/(by-ay)*(bx-ax))}X.sort((m,n)=>m-n);for(let i=0;i+1<X.length;i+=2)for(let q=Math.round(X[i]);q<=X[i+1];q++){const dx=(q-cx)/K,dy=(j-cy)/K,u=dx*c+dy*s,v=RO-(-dx*s+dy*c),k=col(u,v);if(k)o.push([q,j,k])}}return S.part(o,sep)};
    const line=(P,w0,w1,R,sep=1,mark)=>{const o=[],L=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],d=P[i+1],e=P[i+2]||d,n=Math.max(2,Math.ceil(Math.hypot(d[0]-b[0],d[1]-b[1])*1.4));for(let j=0;j<n+(i===P.length-2?1:0);j++){const t=j/n,t2=t*t,t3=t2*t;L.push([0,1].map(q=>.5*(2*b[q]+(d[q]-a[q])*t+(2*a[q]-5*b[q]+4*d[q]-e[q])*t2+(3*b[q]-a[q]-3*d[q]+e[q])*t3)))}}
      const Q=L.map(q=>at(q[0],q[1]));Q.forEach((q,i)=>{const f=Q[Math.max(0,i-1)],g=Q[Math.min(Q.length-1,i+1)],l=Math.hypot(g[0]-f[0],g[1]-f[1])||1,nx=-(g[1]-f[1])/l,ny=(g[0]-f[0])/l,t=i/(Q.length-1),w=mix(w0,w1,t)/2*K;for(let d=-w;d<=w;d+=.55){const z=-(nx*d*.52+ny*d*.82)/w,k=z>.6?3:z>-.1?2:z>-.62?1:0;o.push([q[0]+nx*d,q[1]+ny*d,mark?mark(t,d/w,k):R[k]])}});return S.part(o,sep)};
    const ball=(u,v,rx,ry,R,sep=1,paint)=>{const q=at(u,v),o=[];rx*=K;ry*=K;for(let j=-Math.ceil(ry);j<=ry;j++)for(let i=-Math.ceil(rx);i<=rx;i++){const d=(i/rx)**2+(j/ry)**2;if(d>1.02)continue;const z=-(i/rx)*.52-(j/ry)*.8+(1-d)*.25,k=z>.62?3:z>.02?2:z>-.5?1:0;o.push([q[0]+i,q[1]+j,paint?paint(i,j,k):R[k]])}return S.part(o,sep)};
    const grain=(R,u,v,k,f=.5)=>{const g=mod(v*1+Math.sin(u*.32+f)*1.3+f*7,5.2);return g<.7&&k>0?hx(R[k],R[k-1],.55):R[k]};
    // the far runner and the far legs, in shade
    const arc=(r,h,a0=-31,a1=33)=>{const o=[];for(let i=a0;i<=a1;i+=1.6)o.push([r*Math.sin(i*R_),RO-r*Math.cos(i*R_)+h]);return o};
    const F=arc(RO,5),FI=arc(RO-4.4,5).reverse(),dk=R=>[R[0],R[0],R[1],R[1]];
    solid(F.concat(FI).map(q=>[q[0]+4,q[1]]),(u,v)=>C.red[0]);
    for(const[a0,b0]of[[[-9,26],[-15,10]],[[15,26],[24,11]]])line([a0,[(a0[0]+b0[0])/2-1,18],b0],6,4.4,dk(C.wood));
    // the bars that join the runners
    for(const u of[-26,-2,24]){const q=RO-Math.sqrt((RO-3)**2-u*u);ball(u+2,q+3,4,2,C.wood)}
    // the tail: a tuft of wool, always late
    line([[23,33],[28+lag*.4,37-lag*.2],[33+lag,38-lag*.8]],7,4,C.yarn);
    // the near legs come later; the body, turned on a lathe
    const B=[[-15,34],[-12,38],[-4,39],[8,37.5],[18,38.5],[24,35],[25,29],[22,23],[14,20.5],[2,21],[-8,20],[-15,23],[-18,28]];
    solid(B,(u,v)=>{const n=((v-29.5)/10),m=((u-3)/24),z=light(m*.7,-n),k=z>.6?3:z>.02?2:z>-.5?1:0,spot=v<33&&v>22&&u>9&&[[13,31],[18,33],[20,28],[15,26]].some(([i,j])=>Math.hypot(u-i,v-j)<1.4);return spot?C.cream[2]:v<23.4?C.cream[Math.max(0,k)]:grain(C.wood,u,v,k,.2)});
    // near legs, straight pegs with a hoof
    for(const[a0,b0]of[[[-12,25],[-19,8]],[[19,25],[27,9.5]]]){line([a0,[(a0[0]+b0[0])/2-.6,(a0[1]+b0[1])/2],b0],8,5,C.wood,1,(t,d,k)=>t>.76?C.dark[Math.min(3,k+1)]:t>.68?C.cream[k]:C.wood[k])}
    // the near runner: red, with a gold line, and snow on the toes of it
    solid(arc(RO,0).concat(arc(RO-5,0).reverse()),(u,v)=>{const r=Math.hypot(u,RO-v),f=RO-r;return f>3.6?C.red[3]:f>1.3&&f<2.7?(mod(Math.asin(cl(u/r,-1,1))/R_+40,7)<1.6?C.gold[3]:C.gold[2]):C.red[f<1.4?1:2]});
    for(const e of[-1,1]){const q=e<0?-32:34;ball(RO*Math.sin(q*R_),RO-RO*Math.cos(q*R_)+3,4.2,4.2,C.gold)}
    // the saddle and its strap of bells
    solid([[-3,39],[3,38],[10,39.5],[12,38],[12,29],[10,27.5],[-1,27.5],[-3,29]],(u,v)=>v<29.4||u<-1.8||u>10.6?C.gold[v<29.4?(mod(u,3)<1.5?2:1):2]:C.green[light((u-4)/9,-(v-34)/6)>.35?3:v>33?2:1]);
    line([[-2,40.5],[4,38.6],[12,41]],4.4,4.4,C.red);
    // neck, chest and the ruff of wool
    const Hd=head*R_,hc=Math.cos(Hd),hs=Math.sin(Hd),hd=(u,v)=>headAt(p,u,v);// the head, turned about the top of the neck
    const nk=hd(2,-2);line([[-11,31],[(-13+nk[0])/2-1,(33+nk[1])/2],nk],15,11,C.wood,1,(t,d,k)=>d>.55?C.cream[k]:C.wood[k]);
    for(let i=0;i<5;i++){const t=.12+i*.2,q=[mix(-7,nk[0]+7,t),mix(38,nk[1]+5,t)];ball(q[0]+lag*.35*(1-t)+1,q[1],3.6,3,C.yarn)}
    line([[-20.5,34],[-14,31.5],[-6,34.5]],4,4,C.red);for(const[u,v,i]of[[-20,33,0],[-14.5,30,1],[-8.5,32,2]]){const q=[u+bell*(i%2?1:-1)*.8,v-1.5];ball(q[0],q[1],2.6,2.6,C.gold);const e=at(q[0],q[1]);S.part([[e[0],e[1]+1,C.gold[0]]])}
    // antlers: the far one, the ears, the head, the near one
    const horn=(o,R)=>{for(const[w,...P]of[[4.6,[0,-1],[4,8],[4,16],[9,24]],[3.8,[3,6],[-3,10],[-5,17]],[3.8,[4,13],[11,14],[15,20]]])line(P.map(q=>hd(o[0]+q[0],o[1]+q[1])),w,3,R)};
    horn([6.5,8.5],[C.horn[0],C.horn[0],C.horn[1],C.horn[1]]);
    line([hd(7,7),hd(12,9+ear*.5),hd(17,8+ear)],5,2,C.wood);
    const HB=[[7,9],[2,11],[-4,9],[-9,3],[-17,0],[-20,-3],[-19,-8],[-13,-10],[-5,-9],[2,-7],[8,-3],[9,4]];
    solid(HB.map(q=>hd(...q)),(u,v)=>{const X=u-(p.np||[-21])[0],Y=v-(p.np||[0,52])[1],i=X*hc-Y*hs,j=X*hs+Y*hc,z=light((i+4)/14*.7,-(j-1)/9),k=z>.55?3:z>0?2:z>-.5?1:0;return i<-11?C.cream[k]:j<-6.2?C.cream[Math.max(0,k)]:grain(C.wood,u,v,k,.7)});
    if(jaw)line([hd(-16,-9-jaw*.4),hd(-10,-11-jaw),hd(-4,-10-jaw*.4)],4,3.4,C.cream);
    // the lamp
    const nq=hd(-21,-1.6),nR=lamp===2?['#e02440','#ff6a58','#ffd8b0','#ffffff']:lamp?C.nose:['#3c1c38','#6c2c48','#94485a','#c88890'];ball(nq[0],nq[1],4.6,4.6,nR);{const q=at(...nq);S.part([[-2,-2],[-1,-2],[-2,-1]].map(([i,j])=>[q[0]+i,q[1]+j,lamp?'#ffffff':'#d8a0a8']))}
    // the bridle and the face. The map stays upright, a little easier to read
    line([hd(-11.5,3),hd(-11.5,-3),hd(-12,-9.5)],2,2,C.red,0);line([hd(-11.5,-3),hd(-2,-4),hd(6,3)],1.8,1.8,C.red,0);
    const E=at(...hd(-3.6,3)),ex=Math.round(E[0]),ey=Math.round(E[1]),spin=(L,X,Y,f)=>S.part(L.map(([i,j,k])=>[[X+i,Y+j,k],[X-j,Y+i,k],[X-i,Y-j,k],[X+j,Y-i,k]][f])),pic=(rows,o)=>rows.flatMap((r,j)=>[...r].map((q,i)=>[i-(r.length>>1),j-o,{k:'#2a1430',w:'#ffffff',e:'#fff2d0'}[q]])).filter(q=>q[2]);
    const l=[...look];spin(pic(EYES[eyes],3),ex,ey,turn);
    if(/open|wide|cross|up/.test(eyes)){const L=eyes==='cross'?[-2,1]:eyes==='up'?[0,-2]:l,r=eyes==='wide'?0:1;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)S.part([[ex+L[0]+i,ey+L[1]+j,'#2a1430']]);if(r)S.part([[ex+L[0]-1,ey+L[1]-1,'#ffffff']])}
    const mq=at(...hd(-13,-6.5)),ms={smile:[[-3,-1],[-2,0],[-1,1],[0,1],[1,1],[2,0]],flat:[[-3,0],[-2,0],[-1,0],[0,0],[1,0]],o:[[-1,-1],[0,-1],[-2,0],[1,0],[-1,1],[0,1]],grit:[[-3,0],[-2,-1],[-1,0],[0,-1],[1,0],[2,-1]],smug:[[-3,1],[-2,1],[-1,1],[0,0],[1,-1]]}[mouth];if(ms)spin(ms.map(q=>[...q,'#6a2030']),Math.round(mq[0]),Math.round(mq[1]),turn);
    horn([-.5,9],C.horn);
    if(p.stars)for(let i=0;i<4;i++){const q=(i*90+p.stars*30)*R_,e=at(...hd(-2,18));S.map(['.g.','ggg','.g.'],{g:C.gold[Math.sin(q)>0?3:1]},Math.round(e[0]+Math.cos(q)*13)-1,Math.round(e[1]+Math.sin(q)*4)-1,1)}
    if(y<=0&&!p.free)for(let q=G0+3;q<H0;q++)S.g[q].fill(null);return S.done();
  }
  const EYES={open:['..kkkkk..','.kwwwwwk.','kwwwwwwwk','kwwwwwwwk','kwwwwwwwk','.kwwwwwk.','..kkkkk..'],shut:['.........','.........','.........','k.......k','.k.....k.','..kkkkk..'],happy:['.........','..kkkkk..','.k.....k.','k.......k'],angry:['kk.......','kkkk.....','kwkkkkk..','kwkkwwkkk','kwkkwwwwk','.kwwwwwk.','..kkkkk..'],
    hurt:['kk.....kk','.kkk.kkk.','...kkk...','.kkk.kkk.','kk.....kk'],sleepy:['.........','.........','kkkkkkkkk','kkkkkkkkk','kwkkkwwwk','.kwkwwwk.','..kkkkk..']};EYES.wide=EYES.cross=EYES.up=EYES.open;
  // on its back: head folded away, antlers for a prow, and the lamp at the masthead
  const BACK={over:1,a:-180,dx:-42,np:[-27,38],head:-107,low:4,lag:5,ear:4},SLIDE=[-39,-34,-26,-15,-1,16,36,59,84,112];
  const rock=(l,o)=>l.map(([a,n,q])=>[{a,...o,...q},n]);
  const M=MONSTERS.rocker={draw,w:W0,h:H0,x:X0,g:G0,land:18,gone:66,moves:{
    // it comes galloping in over the roofs, very pleased with itself. Then it remembers that it is made of wood
    arrive:[...Array.from({length:17},(_,i)=>{const u=(i+1)/17;return[{slide:1,dx:Math.round(92-92*(1-(1-u)**1.7)),rise:Math.round(25+Math.sin(u*9)*4),a:Math.round(Math.sin(i*.8)*11),head:Math.sin(i*.8+1)*5,lag:4+i%2*2,bell:i%2?1:-1,eyes:i>10?'happy':'open',mouth:'smug',lamp:2},1]}),[{slide:1,dx:0,rise:26,a:2,eyes:'happy',mouth:'smug',lamp:2,lag:3},3],[{slide:1,dx:0,rise:26,eyes:'open',mouth:'flat',lag:-1},4],[{slide:1,dx:0,rise:26,eyes:'open',look:[-1,1],mouth:'flat',head:-13},4],[{slide:1,dx:0,rise:26,eyes:'wide',look:[0,0],mouth:'o',head:3,ear:4},5],[{slide:1,dx:0,rise:22,eyes:'wide',look:[0,-1],mouth:'o',head:6,ear:8,lag:6},1],[{slide:1,dx:0,rise:12,eyes:'wide',look:[0,-1],mouth:'o',head:8,ear:9,lag:9},1],
      [{low:3,eyes:'shut',mouth:'grit',head:-9,ear:-6,lag:-4,bell:1,lamp:0},2],...rock([[9,1,{lamp:0}],[17,1],[21,2,{lamp:2}],[12,1],[-2,1],[-13,1],[-17,2],[-8,1],[4,1],[10,1],[11,2]],{eyes:'hurt',mouth:'grit',bell:1}),...rock([[5,1],[-2,1],[-6,2],[-2,1],[2,1,{}],[3,1],[1,1]],{eyes:'open',mouth:'flat'}),[{eyes:'open'},1]],
    // rocking along quite happily when the lamp goes out
    idle:[...rock([[1,1],[2,1],[3,1],[4,2],[3,1],[2,1],[1,1],[0,1],[-1,1],[-2,1],[-3,1],[-4,2],[-3,1],[-2,1],[-1,1],[0,1],[1,1],[2,1],[3,2],[2,1],[1,1]],{}),[{lamp:0},2],[{lamp:1},1],[{lamp:0},3],[{lamp:0,eyes:'cross',mouth:'flat'},6],[{lamp:0,eyes:'cross',mouth:'flat',head:-2,ear:3},3],[{lamp:0,eyes:'shut',mouth:'grit',head:2,ear:-2},2],[{lamp:0,eyes:'shut',mouth:'grit',head:-1,ear:3},1],[{lamp:2,eyes:'cross',mouth:'o'},3],[{lamp:2,eyes:'happy',mouth:'smile'},6],[{lamp:1,eyes:'happy'},2],[{},2]],
    // there, and back, and further there, and further back, up on the very end of its runners, and then all of it comes forward at once
    attack:[...rock([[-7,1],[-10,2],[2,1],[13,1],[17,2],[3,1],[-13,1],[-18,2],[4,1],[22,1],[29,1]],{eyes:'angry',mouth:'grit',bell:1}).map(([q,n],i)=>[{...q,lag:q.a*-.25,bell:i%2?1:-1},n]),[{a:31,eyes:'angry',mouth:'grit',head:8,lag:-6,ear:-4,lamp:2},2],
      [{a:14,dx:-14,eyes:'angry',mouth:'grit',head:-6,lag:5,lamp:2},1],[{a:-10,dx:-34,eyes:'angry',mouth:'grit',head:-46,lag:8,lamp:2},1],[{a:-26,dx:-43,eyes:'angry',mouth:'grit',head:-66,lag:9,lamp:2,ear:5},2],[{a:-28,dx:-44,eyes:'angry',mouth:'grit',head:-60,lag:6,lamp:2},4],[{a:-23,dx:-41,eyes:'happy',mouth:'smug',head:6,lag:0,bell:1},2],[{a:-6,dx:-27,eyes:'happy',mouth:'smug',lag:-4,bell:-1},1],[{a:12,dx:-12,eyes:'happy',mouth:'smug',lag:-5,bell:1},1],[{a:20,dx:-3,eyes:'happy',mouth:'smug',head:4,bell:-1},3],
      ...rock([[11,1],[0,1],[-9,1],[-11,2],[-5,1],[2,1],[5,2],[2,1],[-1,1],[0,2]],{eyes:'open',mouth:'smug'})],
    hurt:[[{a:20,dx:6,eyes:'hurt',mouth:'o',head:14,lag:-7,ear:-6,lamp:0,bell:1},2],[{a:27,dx:5,eyes:'hurt',mouth:'grit',head:4,lag:-2,lamp:2,bell:-1},4],[{a:16,dx:3,eyes:'wide',mouth:'flat',lamp:0,lag:3},1],[{a:2,dx:1,eyes:'wide',mouth:'flat',lamp:2,lag:4},1],[{a:-9,eyes:'open',mouth:'flat',lag:3},2],[{a:-3,eyes:'open'},1],[{},1]],
    // back, forward, and a very little too far forward. Upside down, with its runners in the air, it finds that it is a sledge
    escape:[[{a:18,dx:8,eyes:'hurt',mouth:'o',head:14,lag:-7,ear:-6,lamp:0,bell:1},2],[{a:26,dx:9,eyes:'hurt',mouth:'grit',head:4,lag:-2,lamp:2,bell:-1},3],...rock([[14,1],[-6,1],[-22,1],[-30,1],[-34,2],[-37,3,{head:8}],[-34,2,{head:14}],[-36,2,{head:10}],[-40,2,{head:4}]],{eyes:'wide',look:[0,0],mouth:'o',dx:12}),
      ...[[-54,-11,[-22,50],-14],[-76,-21,[-23,47],-36],[-104,-31,[-25,43],-62],[-136,-38,[-26,40],-84],[-164,-42,[-27,38],-104]].map(([a,dx,np,head])=>[{...BACK,a,dx,np,head,eyes:'shut',mouth:'grit'},1]),[{...BACK,a:-190,low:4,eyes:'hurt',mouth:'grit',lamp:0,stars:1},2],[{...BACK,a:-173,low:2,eyes:'hurt',mouth:'o',lamp:0,stars:2},2],[{...BACK,a:-184,low:3,eyes:'hurt',mouth:'flat',lamp:0,stars:3},2],[{...BACK,eyes:'hurt',mouth:'flat',lamp:0,stars:4},2],[{...BACK,eyes:'open',look:[0,0],mouth:'flat',lamp:0},3],[{...BACK,eyes:'open',look:[-1,-1],mouth:'flat',lamp:0},4],[{...BACK,eyes:'open',look:[1,-1],mouth:'flat',lamp:0,ear:4},3],[{...BACK,eyes:'happy',mouth:'smile',lamp:2},4],
      [{...BACK,a:-172,dx:-44,eyes:'open',look:[1,-1],mouth:'smile',lamp:2},2],...SLIDE.map((d,i)=>[{...BACK,a:i%3===1?-184:-180,low:i%3===1?2:4,dx:d,eyes:'happy',mouth:'smile',lamp:2,lag:6,bell:i%2?1:-1},1]),[{...BACK,dx:170},3]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,list=M.moves[mv],when=t=>{if(t<0)return null;for(const[q,n]of list){if(t<n)return q;t-=n}return null},tip=t=>{const q=when(t);if(!q)return null;const n=nose(q);return[x+(q.dx||0)-X0+n[0],G-G0+2-(q.rise||0)+n[1],q]};
    // a bell: a little arc of sound on each side
    const ding=(t,X,Y)=>{if(t<0||t>6)return;const r=5+t*2;for(const e of[-1,1])for(let a=-40;a<=40;a+=t>3?16:7)p(X+e*Math.cos(a*R_)*r,Y+Math.sin(a*R_)*r,C.gold[t<2?3:t<4?2:1])};
    const shine=(t)=>{const n=tip(t);if(n&&n[2].lamp===2)glint(p,k%2?1:2,n[0]-1,n[1]-1,5,[C.nose[2],C.nose[2],'#ffd8b0','#ffffff'])};
    if(mv==='arrive'){if(k<17)for(let i=0;i<34;i++){const t=k-i*.45,q=when(Math.floor(t));if(!q||t<0)continue;const X=x+(q.dx||0)+34+fxRand(i,k>>2)*8,Y=G-q.rise-6+fxRand(i,5)*16-8;if(i>20&&i%2)continue;const s=i%5===0;p(X,Y,C.gold[s?3:2]);if(s)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(X+a,Y+b,C.gold[2])}if(k<20)shine(k);
      for(const t of[3,8,13])ding(k-t,x+(when(Math.min(k,16)).dx||0)-14,G-46);
      if(k>=20&&k<33)for(let i=0;i<7;i++){const t=k-20-i*.7;if(t<0||t>9)continue;p(x+20+i*4,G-26+t*t*.5+i%3*4,C.gold[t>5?1:2])} // the magic runs out
      if(k>=28&&k<33)for(const[a,b,c,d]of[[-34,-84,-3,-2],[-30,-89,-2,-3],[-24,-91,0,-3]])for(let i=0;i<3;i++)p(x+a+c*i*.6,G+b+d*i*.6,'#ffffff');
      if(k>=33&&k<36)for(let i=0;i<7;i++)for(let j=0;j<16;j++)if(j%4)p(x-36+i*11,G-70-j-(36-k)*3+i%2*9,'#ffffff');
      const s=k-35;ring(p,s,x,G-1,8,46,FX_C.snow,.24);for(const e of[-1,1]){puff(p,s,x+e*26,G,10,FX_C.snow,e+3);puff(p,s-1,x+e*38,G-3,7,FX_C.snow,e+8)}bits(p,s,x,G-4,22,FX_C.snow,{sp:4,seed:5});ding(s,x-14,G-34);ding(s-4,x+4,G-38);ding(s-9,x-26,G-34)}
    if(mv==='idle'){const c=k%LOOP;ding(c-6,x-10,G-30);ding(c-15,x-20,G-30);for(const t of[OUT,OUT+3])if(c-t>=0&&c-t<4){const n=tip(t);for(let i=0;i<4;i++){const a=i*1.6+c;p(n[0]+Math.cos(a)*(6+c-t),n[1]+Math.sin(a)*(6+c-t),C.gold[3])}}if(c>=OUT+18&&c<OUT+27)shine(c)}
    if(mv==='attack'){for(const[t,X]of[[2,-34],[6,30],[10,-40],[13,40]]){puff(p,k-t,x+X,G,t>8?7:5,FX_C.snow,t);ding(k-t,x-14+X*.4,G-34)}shine(k);
      if(k>=16&&k<26)for(let i=x-78;i<x+24;i++){const f=k>21;if(f&&(i+k)%2)continue;p(i,G+3+((i-x+30)/60)**2*-2,'#b9b4e0');p(i,G+4+((i-x+30)/60)**2*-2,'#ffffff')}
      const s=k-18;star(p,s,H+44,G-26,15,FX_C.gold);bits(p,s,H+42,G-24,18,FX_C.gold,{sp:4,seed:6});puff(p,s,H+40,G,9);puff(p,s,H+60,G,7,FX_C.snow,4);for(let i=0;i<3;i++)ding(s-i*2,H+54+i*7,G-30-i*4);puff(p,k-27,x+34,G,6)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){for(let i=0;i<3;i++)ding(k-i*2,x-12+i*9,G-36-i*3);bits(p,k,x-10,G-34,12,[C.wood[0],C.wood[1],C.wood[2],C.wood[3]],{sp:3.4,seed:7,life:14});puff(p,k-1,x+38,G,6)}
    if(mv==='escape'){if(k>=12&&k<22)for(const e of[0,1])for(let i=0;i<3;i++)p(x-30+e*62+(k%2),G-68+e*20-i*2,'#ffffff');
      const s=k-FALL,X=x-42;ring(p,s,X,G,8,50,FX_C.snow,.24);for(const e of[-1,1])puff(p,s,X+e*28,G,11,FX_C.snow,e+4);bits(p,s,X,G-3,24,FX_C.snow,{sp:4.4,seed:9});ding(s,X+8,G-26);ding(s-3,X+18,G-20);
      const t=k-GO;if(t>=0){shine(k);for(let i=0;i<10;i++){puff(p,t-3-i,x+SLIDE[i]-30,G+1,i>3?7:5,FX_C.snow,i);if(i%3===0)ding(t-3-i,x+SLIDE[i],G-34)}
        const a=x-66+Math.max(0,t-12)**2*3,b=Math.min(200,x+SLIDE[cl(t-2,0,9)]+(t>1?20:-60));for(let i=a;i<b;i++)if(t<14||i%2){p(i,G+3,'#b9b4e0');p(i,G+4,'#ffffff')}}}
  }};
  const upTo=(l,f)=>{let t=0;for(const[q,n]of l){if(f(q))return t;t+=n}return t};
  const LOOP=upTo(M.moves.idle,()=>0),OUT=upTo(M.moves.idle,q=>q.lamp===0),FALL=upTo(M.moves.escape,q=>q.stars),GO=upTo(M.moves.escape,q=>q.a===-172);
  // the light of the nose hangs in the air for a moment, like a tail lamp in a photograph
  for(const mv of['arrive','attack','escape']){const T=[],E=4,N=9*E;let old=null;for(const[q,l]of M.moves[mv]){const at=T.length,f=old&&!q.np===!old.np?old:q;for(let i=0;i<l*E;i++){const u=Math.min(1,(i+1)/E),m=v=>(f[v]||0)+((q[v]||0)-(f[v]||0))*u,e=nose({...q,a:m('a'),head:m('head')});T.push([m('dx')-X0+e[0],2-G0-m('rise')+e[1],q.lamp===2||(q.lamp==null&&mv==='attack')])}
    const w=T.slice(Math.max(0,at+E-N),at+E);if(w.length>1&&(mv!=='escape'||q.over&&q.lamp===2))q.trail=w;old=q}}
  M.under=(p,q,mx,G)=>{const L=q.trail;if(!L)return;const x=mx-(q.dx||0),n=L.length;for(let i=1;i<n;i++){const a=L[i-1],b=L[i];if(!a[2]||!b[2])continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.6)continue;const w=(i+36-n)/36,r=w>.72?2:w>.4?1:0,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
    for(let j=0;j<=l;j+=.7){const X=x+a[0]+(b[0]-a[0])*j/l,Y=G+a[1]+(b[1]-a[1])*j/l;if(!r&&Math.floor(j)%4>1)continue;for(let e=-r;e<=r;e++)p(X+nx*e,Y+ny*e,!e&&r?'#ffe4c8':Math.abs(e)===2?'#d02c50':'#ff6660')}}};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:(h[1][0].dx||0)-4},18],...h.slice(2)];
}
