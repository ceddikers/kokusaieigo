'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Crystal spider: glass feet get cold in a mine in winter, and she has eight of them. She has finished seven socks. She hangs head down
// where the light is good, and knits; please do not make her lose count.
{
  const C={rose:['#7c1f6e','#d63d98','#ff86c0','#ffd8ee'],viol:['#4a2a92','#8a5ce0','#bf9cff','#efe2ff'],cyan:['#1c6c9c','#35bfdc','#92f0f2','#eafffc'],sun:['#b4562a','#ffa63e','#ffdc74','#fffbd6'],glass:['#4f8cc0','#9adcf4','#d8f8ff','#ffffff'],fur:['#8c78bc','#cdc0ea','#f5effd','#ffffff'],
    red:['#8a1c3a','#e23e52','#ff7f7a','#ffc4b4'],mint:['#14705c','#2fbd8a','#86ecb0','#e0ffe4'],blue:['#24409c','#3f7ce8','#86b8ff','#dcecff'],yarn:['#a24a18','#f08a2a','#ffbe58','#ffebb0'],cream:['#b49a9c','#ecdcc8','#fff8e8','#ffffff'],wood:['#7a4420','#c88440','#f0bc74','#fff0c0'],ink:'#1c1034'};
  const W=150,H=126,CX=75,GR=112,AY=42,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,HANG=94-GR+AY-4; // HANG: the row of the picture where the thread is tied to her
  const EYES={open:['..kkk..','.kkkkk.','kwwkkkk','kwwkkkk','kkkkkvk','kkkkvVk','.kkvVk.','..kkk..'],down:['.......','.lllll.','lllllll','kkkkkkk','kwwkkkk','kwwkkvk','.kkkvk.','..kkk..'],wide:['.kkkkk.','kwwwkkk','kwwwkkk','kwwwkkk','kkkkkkk','kkkkkwk','kvvkwwk','.kkkkk.'],shut:['.......','.......','.......','k.....k','kk...kk','.kkkkk.','.......','.......'],joy:['.......','.......','.kkkkk.','kk...kk','k.....k','.......','.......','.......'],
    hurt:['.......','k......','.kkk...','...kkk.','.....kk','...kkk.','.kkk...','k......'],mad:['kk.....','kkkk...','kwwkkk.','kwwkkkk','kkkkkvk','kkkkvVk','.kkvVk.','..kkk..'],up:['..kkk..','.wwkkk.','kwwkkkk','kkkkkkk','kkkkkkk','kkkvvkk','.kvVVv.','..kkk..']};
  const flip=m=>m.map(r=>[...r].reverse().join('')),MOUTH={smile:['k...k','.kkk.','.w.w.'],tiny:['.kk.','k..k'],o:['.kk.','kmmk','kmmk','.kk.'],oh:['.kkkk.','kmmmmk','kmttmk','.kkkk.'],set:['kkkk'],grin:['kkkkkk','kwmmwk','.kttk.','..kk..'],sad:['.kkk.','k...k'],wave:['.k..k.','k.kk.k']};
  // the gem: cut faces, each one flat colour. When she turns, the light walks over them
  const OUT=[[-5,-19],[5,-19],[13,-11],[16.5,0],[12,11],[5,18],[-5,18],[-12,11],[-16.5,0],[-13,-11]],INN=OUT.map(([x,y])=>[x*.52-1.6,y*.5-2.4]);
  const FACETS=[];for(let i=0;i<10;i++){const j=(i+1)%10,c=[-1.6,-2.4];FACETS.push([OUT[i],OUT[j],INN[i]],[OUT[j],INN[j],INN[i]],[INN[i],INN[j],c])}
  const HUE=['rose','rose','viol','rose','cyan','rose','rose','sun','rose','viol','rose','rose','cyan','rose','rose'];
  function gem(T,turn,flash){FACETS.forEach((f,i)=>{const mx=(f[0][0]+f[1][0]+f[2][0])/3,my=(f[0][1]+f[1][1]+f[2][1])/3,ring=i%3;const l=-mx/17*.55-my/19*.75+(ring===2?.34:0)+Math.sin(turn*TAU+i*2.1)*.34+(fxRand(i,3)-.5)*.5+flash*.8;const r=C[HUE[(i*7+(flash>.6?1:0))%15]];
      pxPoly(T,f.map(([a,b])=>[CX+a,AY+18+b]),r[l>.62?3:l>.12?2:l>-.42?1:0],0)});
    // the edges of the cut that look at the light
    const e=[];for(let i=6;i<11;i++){const a=INN[i%10],b=INN[(i+1)%10];for(let u=0;u<=1;u+=.1)e.push([CX+lerp(a[0],b[0],u),AY+18+lerp(a[1],b[1],u),'#ffffff'])}for(const i of[8,9])for(let u=0;u<.8;u+=.12)e.push([CX+lerp(INN[i][0],OUT[i][0],u),AY+18+lerp(INN[i][1],OUT[i][1],u),C.rose[3]]);T.part(e,0)
      .part([[-8,-9],[-7,-9],[-8,-8],[-9,-7],[-9,-6]].map(([a,b])=>[CX+a,AY+18+b,'#ffffff']),0);
    // a silver cap where the thread is tied on
    T.blob([[CX,AY-1,5.6,3,['#5c6a9c','#a6b4dc','#e6eefc','#ffffff']]],1).blob([[CX,AY-4,2.4,2.2,['#5c6a9c','#a6b4dc','#e6eefc','#ffffff']]],1)}
  const KEEP=new Map(),cut=(t,f)=>{t=((Z(t*36)%36)+36)%36;f=Z(f*8);const k=t*20+f;if(!KEEP.has(k)){const G=pxSheet(W,H);gem(G,t/36,f/8);G.all=G.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[]));KEEP.set(k,G)}return KEEP.get(k)};
  const REST=[[-23,9,-2,-9],[23,8,3,-13],[-33,15,-38,40],[33,13,39,37],[-26,29,-27,57],[26,29,30,55]],TUCK=[[-20,14,-2,-9],[20,13,3,-13],[-22,22,-14,44],[22,22,15,45],[-19,38,-8,55],[19,38,9,55]],KICK=[[-20,12,-2,-9],[20,11,3,-13],[-21,38,-19,67],[24,34,18,66],[-12,44,-7,72],[14,44,8,71]],
    FLAIL=[[-27,8,-41,-7],[24,8,3,-13],[-35,26,-52,14],[34,17,51,5],[-27,38,-41,55],[27,38,46,46]],FALLS=[[-22,10,-34,-16],[22,10,33,-18],[-30,18,-47,2],[31,17,47,0],[-26,28,-42,26],[26,28,43,25]],STAND=[[-26,17,-32,57],[26,16,34,57],[-37,22,-46,57],[37,21,47,57],[-21,31,-20,57],[20,31,20,57]],SPLAY=[[-34,36,-46,57],[34,35,47,57],[-42,42,-58,57],[42,41,59,57],[-26,44,-33,57],[26,44,33,57]],SAIL=[[-31,16,-31,-2],[31,16,31,-2],[-25,20,-22,-1],[25,20,22,-1],[-17,40,-13,62],[17,40,12,65]];
  const SOCK=['red','sun','blue','mint','bare','viol'];
  function draw(p){
    const{rot=0,turn=0,flash=0,lg=REST,hL=[-12,61],hR=[7,61],eyes='open',mouth='smile',hd=[0,0],hr=0,gr=0,hat=0,ht=0,kn=0,knit=1,scarf=10,sw=0,sail=0,wag=0,look=[0,0]}=p,S=rot?pxSheet(W,H):null,B=pxSheet(W,H),X=CX,at=(a,b)=>[X+a,AY+b];
    // a leg: two rods of glass, a ball at the knee, and a sock
    const leg=(T,i,q)=>{const s=i%2?1:-1,a=at(s*(5+i),30+i*1.6),k=at(q[0],q[1]),f=at(q[2]+(i===4?wag*.6:0),q[3]-(i===4?Math.abs(wag):0)),L=Math.hypot(f[0]-k[0],f[1]-k[1])||1,ux=(f[0]-k[0])/L,uy=(f[1]-k[1])/L;
      T.limb(a,k,4.2,3.6,C.glass,1).limb(k,f,3.6,2.6,C.glass,0).blob([[k[0],k[1],2.7,2.7,C.cyan]],1);const c=C[SOCK[i]];if(!c){T.part([[f[0],f[1]+1,C.glass[2]],[f[0],f[1]+2,C.glass[1]]],0);return}
      const o=pxSheet(28,28),ox=Z(f[0])-14,oy=Z(f[1])-14,F=[f[0]-ox,f[1]-oy],toe=q[3]<0&&i<2&&lg!==FALLS?0:s;o.limb([F[0]-ux*6,F[1]-uy*6],F,5,5,c,0).limb(F,[F[0]+(toe?toe*3.4:ux*2),F[1]+(toe?.8:uy*2)],5,4.4,c,0);
      const g=[];for(let y=Z(f[1])-12;y<Z(f[1])+12;y++)for(let x=Z(f[0])-12;x<Z(f[0])+12;x++){const v=o.g[y-oy]&&o.g[y-oy][x-ox];if(!v)continue;const t=(x-f[0])*ux+(y-f[1])*uy,n=c.indexOf(v);g.push([x,y,t<-5?C.cream[n<2?1:3]:t>-3.4&&t<-1.8?C.cream[n<2?1:2]:v])}T.part(g,1)};
    const blanket=()=>{if(!sail)return;// a blanket, knitted in a hurry, with warm air under it
      const o=[],R=38*sail,cy=AY-5;for(let i=-R;i<=R;i++){const u=i/R,top=-25*sail*Math.sqrt(1-u*u*.98),bot=4*Math.abs(Math.sin(u*TAU*.99))*(1-Math.abs(u)*.3)*-1+2;for(let j=top;j<=bot;j++){const row=Math.floor((j-u*u*6+40)/5)%4,c=[C.yarn,C.cream,C.mint,C.red][row],l=-u*.7+(-j/25-.3)*.9,v=((Z(i)+Z(Math.abs(j)))%4<1)?-1:0,t=cl((l>.55?3:l>-.1?2:l>-.6?1:0)+v,0,3);o.push([X+i,cy+j,c[t]])}}B.part(o,1);
      const b=[];for(let i=-R;i<=R;i+=3)b.push([X+i,cy+3+(i%2?1:0),C.cream[2]]);B.part(b,0)};
    if(!sail)for(const i of[3,2,1,0])leg(B,i,lg[i]);
    // the gem hangs from the neck. On the ground it sits up behind her
    {const G=cut(turn,flash);if(gr)B.lay(G,gr,X,AY+34,1);else B.part(G.all,1)}
    blanket();for(const i of sail?[5,4,3,2,1,0]:[5,4])leg(B,i,lg[i]);
    // the head, all fluff
    const E=pxSheet(W,H),hx=X-3+hd[0],hy=AY+39+hd[1];
    for(const[a,b,g,l]of[[-14,2,170,5],[-13,6,150,5],[-9,10,126,5],[-3,12,100,5],[4,12,80,5],[10,9,50,5],[14,4,22,5]])E.shard(hx+a*.8,hy+b*.8,l,6,g,C.fur,0);
    E.blob([[hx,hy,14.4,12.4,C.fur]],0,(a,b,t)=>t>1&&(Z(a)*7+Z(b)*5)%23===0?C.fur[t-1]:null);
    const k={k:C.ink,w:'#ffffff',v:'#7a4ae0',V:'#c49cff',m:'#7a1a44',t:'#ff8aa0',l:C.fur[1]},ex=Z(hx-11+look[0]),ey=Z(hy-5+look[1]),e=EYES[eyes],two=eyes==='hurt'||eyes==='mad'?flip(e):e;
    if(eyes==='wide')E.map(['.kkk.....kkk.','k...........k'],k,ex+2,ey-3);
    E.map(e,k,ex,ey).map(two,k,ex+9,ey);
    // two more, small, because she is what she is
    const sm=eyes==='shut'||eyes==='joy'||eyes==='hurt'?['...','kkk']:['.k.','wkk','.k.'];E.map(sm,k,ex-1,ey-3).map(sm,k,ex+14,ey-3);
    for(const a of[-2,14])E.part([[ex+a,ey+8,'#ff9cb4'],[ex+a+1,ey+8,'#ff9cb4'],[ex+a+2,ey+8,'#ff9cb4'],[ex+a+1,ey+9,'#ffb8c8']],0);
    const m=MOUTH[mouth];E.map(m,k,ex+8-Z(m[0].length/2),ey+9);
    // a hat, of course
    const T=pxSheet(W,H),ty=hy-11-hat;T.blob([[hx+1,ty-2,11,8.4,C.yarn]],0,(a,b,t)=>b>ty?0||C.yarn[t]:Math.floor((b-ty+30)/3)%2?C.cream[Math.min(3,t+1)]:(Z(a)%3===0&&t>0?C.yarn[t-1]:null));for(let y=Z(ty)+2;y<H;y++)T.g[y].fill(null);
    {const o=[];for(let i=-13;i<=13;i++)for(let j=0;j<5;j++){if(Math.abs(i)===13&&(j===0||j===4))continue;const q=j-(i/13)**2*-1.4,l=i<-6?3:i<4?2:1;o.push([hx+1+i,ty-1+q,(i+60)%3===0?C.red[l-1]:C.red[j===0?Math.min(3,l+1):j===4?l-1:l]])}T.part(o,1)}
    T.blob([[hx+4+ht*.12,ty-11,4.6,4.4,C.cream]],1,(a,b,t)=>(Z(a)*3+Z(b)*5)%7===0?C.cream[Math.max(0,t-1)]:null);
    E.lay(T,ht,hx+1,ty+3,1);B.lay(E,hr,hx,hy-4,1);
    // needles, and what is on them; then the two front feet that hold them
    const HL=at(...hL),HR=at(...hR),mid=[(HL[0]+HR[0])/2,(HL[1]+HR[1])/2+5];
    if(knit){if(scarf>0){const o=[],w=5.4;for(let j=0;j<=scarf;j++){const b=Math.sin(j*.22+sw)*(j/scarf)*2.6+sw*.4*(j/14);for(let i=-w;i<=w;i++){const c=Math.floor(j/3)%2?C.cream:C.yarn,v=(i+60+(j%2))%3===0?1:0;if(j>scarf-3&&(i+60)%3===2)continue;o.push([mid[0]+i+b,mid[1]-1+j,c[Math.max(0,(i<-3?3:i<3?2:1)-v)]])}}B.part(o,1)}const n=(h,s,q)=>{const a=(s<0?-14:194)+q,u=Math.cos(a*D),v=Math.sin(a*D);B.limb([h[0]-u*5,h[1]-v*5],[h[0]+u*15,h[1]+v*15],2.2,1.6,C.wood,1).blob([[h[0]-u*6,h[1]-v*6,2,2,C.red]],1)};n(HR,1,-kn*9);n(HL,-1,kn*11);}
    for(const[h,s]of[[HR,1],[HL,-1]]){const a=at(s*11-2,46),el=[(a[0]+h[0])/2+s*8,(a[1]+h[1])/2+2];B.limb(a,el,4,3.6,C.glass,1).limb(el,h,3.6,3,C.glass,0).blob([[h[0],h[1],3.6,3.3,s<0?C.blue:C.sun]],1);B.part([[h[0]+s*2,h[1]-3,C.cream[2]],[h[0]+s*3,h[1]-2,C.cream[2]],[h[0]+s*4,h[1]-1,C.cream[1]]],0)}
    if(!rot)return B.done();return S.lay(B,rot,X,AY,0).done();
  }
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const HOME=[0,-16],B0={dx:0,rise:0,rot:0,turn:0,flash:0,lg:REST,hL:[-12,61],hR:[7,61],eyes:'open',mouth:'smile',hd:[0,0],hr:0,gr:0,hat:0,ht:0,kn:0,knit:1,scarf:10,sw:0,sail:0,wag:0,look:[0,0],an:HOME,line:1,ball:[-30,0,0],yarn:1},SNAP='eyes mouth knit an line yarn look'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);o.rise=Z(o.rise);last=o;out.push([o,1])}}return out};
  // on a thread of length L tied at an, th degrees to the right
  const SW=(th,L,an=HOME)=>({dx:an[0]+L*Math.sin(th*D),rise:HANG-an[1]-L*Math.cos(th*D),rot:-th,an}),L0=HANG-HOME[1],MID=[-49,-16];
  const KN=k=>({kn:[0,1,1,0,-1,-1][k%6],hL:[-12,61+(k%6<3?0:1)],hR:[7,61+(k%6<3?1:0)]});
  const M=MONSTERS.crystalspider={draw,w:W,h:H,x:CX,g:GR,land:23,gone:70,moves:{
    // first a ball of wool. Then, head first and much too fast, its owner; the thread stretches, and stretches, and she looks at the snow from very near
    arrive:track([[k=>({rise:110,ball:[-6-k*2.4,[46,28,8,0,8,11,8,0,4,3,0,0][k],k*.7],yarn:0,line:0}),12],[(k,u)=>({rise:104-122*u,lg:FALLS,eyes:'wide',mouth:'oh',hat:5+k,ht:-8,hL:[-22,30],hR:[18,28],knit:0}),5],[{rise:-19,lg:TUCK,eyes:'wide',mouth:'set',hat:-1,knit:0,hL:[-12,44],hR:[8,44]},6,1],[{rise:17,lg:FALLS,eyes:'shut',mouth:'wave',hat:4,hL:[-20,34],hR:[16,33],knit:0,turn:.4},4,3],[{rise:-7,lg:TUCK,eyes:'shut',mouth:'wave',knit:0,hat:0,turn:.6},4,3],[{rise:4,eyes:'joy',mouth:'tiny',scarf:4},4,3],[{turn:1,rise:-1,scarf:8},3,3],[{turn:1},4,2]]).map(([q,n],i)=>[i<12?q:{...q,ball:[-32,0,q.ball[2]]},n]),
    // knit, knit; a small cold draught on the foot with no sock. Then the ball of wool runs away, and has to be fetched back
    idle:track([[k=>({...KN(k),turn:k/22,rot:Math.sin(k/22*TAU)*1.6,eyes:k===9||k===10?'shut':'down',mouth:'tiny'}),22],[k=>({turn:1,eyes:'open',mouth:'wave',wag:k%4<2?2.5:0,look:[-1,0]}),8,1],[k=>({...KN(k),turn:1,eyes:'down',mouth:'tiny',ball:[-32-Math.min(k*2.4,24),0,k*.6]}),11],[{eyes:'wide',mouth:'o',hd:[-2,-1],hat:4,lg:FLAIL.map((q,i)=>i<2?REST[i]:q.map((v,j)=>lerp(REST[i][j],v,.2))),ball:[-58,0,7],turn:1},5,2],[{eyes:'mad',mouth:'set',hL:[-20,53],hR:[-4,56],rot:1,ball:[-58,1,7],turn:1},4,3],
      [(k,u)=>({eyes:'mad',mouth:'set',hL:[-9+k,55],hR:[8+k,52],rot:0,ball:[-58+26*u,Math.sin(u*3.14)*13,7-u*5],turn:1}),6,2],[{eyes:'joy',mouth:'smile',ball:[-32,0,2],turn:1},8,3],[{turn:1,ball:[-32,0,0]},4,2]]).map(([q,n])=>[{...q,ball:q.ball[0]===-30?[-32,0,0]:q.ball},n]),
    // a new thread to the middle of the roof; she pulls it back as far as it goes, tucks in all eight feet, and lets go
    attack:track([[{eyes:'mad',mouth:'set',hL:[-24,30],hR:[8,54],hd:[-2,0],knit:0},4,2],[{...SW(32,56,MID),knit:0,eyes:'mad',mouth:'set',lg:TUCK,hr:8,scarf:6},3,2],[k=>({...SW(48+(k>4?(k%2)*1.5:0),58,MID),eyes:'mad',mouth:'grin',lg:TUCK,hr:28,knit:0,hL:[-9,48],hR:[6,48],ht:8,flash:Math.min(.5,k*.09)}),10,5],
      [(k,u)=>{const v=u*u*(3-2*u)*.94;return{...SW(48-79*v,58-10*Math.sin(Math.min(1,v*1.5)*1.57),MID),eyes:'mad',mouth:'grin',lg:k<3?TUCK:KICK,knit:0,hL:k<3?[-9,48]:[-13,66],hR:k<3?[6,48]:[2,67],hr:20-k*7,ht:-12,flash:.5,hat:k>1?3:0}},7,2],[{...SW(-31,50,MID),eyes:'shut',mouth:'grin',lg:KICK,knit:0,hL:[-13,63],hR:[2,64],hr:-14,flash:1,hat:4,ht:14},3,1],
      [(k,u)=>({...SW(-31+82*(.5-Math.cos(u*3.14)/2),50+12*u,MID),eyes:'joy',mouth:'smile',lg:FALLS.map((q,i)=>i<2?REST[i]:q),knit:0,hL:[-20,40],hR:[16,38],hr:-10+22*u,ht:-10}),9,3],[{...SW(-13,L0),eyes:'open',mouth:'smile',knit:1,scarf:6},4,3],[{...SW(7,L0),scarf:9},4,4],[{},4,3]]).map(([q,n],i)=>[{...q,ball:[-32,0,0]},n]),
    hurt:[[{...B0,...SW(17,L0),lg:FLAIL,hL:[-26,32],hR:[20,42],eyes:'hurt',mouth:'oh',hat:8,ht:26,flash:1,knit:0,hr:14},2],[{...B0,...SW(23,L0),lg:FLAIL.map(q=>q.map((v,i)=>v+(i%2?5:-3))),hL:[-24,26],hR:[22,34],eyes:'hurt',mouth:'wave',hat:5,ht:34,turn:.4,flash:.6,knit:0,hr:20},4],[{...B0,...SW(-9,L0),lg:TUCK,eyes:'wide',mouth:'o',hat:1,ht:-12,turn:.7,knit:0,hr:-6,hL:[-10,48],hR:[6,48]},3],[{...B0,...SW(2.5,L0),eyes:'open',mouth:'sad',turn:.97,scarf:9},2],[{...B0,eyes:'open',mouth:'sad',turn:1},1]].map(([q,n])=>[{...q,dx:Z(q.dx),rise:Z(q.rise),ball:[-32,0,0]},n]),
    // the thread breaks. For a moment nothing happens, because she has not looked. Then she is on the ground; and what does one do on the ground? One knits
    escape:track([[{...SW(20,L0),lg:FLAIL,hL:[-26,32],hR:[20,42],eyes:'hurt',mouth:'oh',hat:8,ht:26,flash:1,knit:0,hr:14},3,1],[{...SW(-12,L0),lg:TUCK,eyes:'wide',mouth:'o',knit:0},4,3],[{eyes:'open',mouth:'smile',knit:0,line:0,hL:[-14,52],hR:[8,52]},5,2],[{eyes:'up',mouth:'tiny',line:0,knit:0,hr:6,hL:[-14,52],hR:[8,52]},4,1],[{eyes:'open',mouth:'wave',line:0,knit:0,hL:[-24,34],hR:[8,52],lg:REST.map((q,i)=>i?q:[-24,8,-30,-10])},4,1],
      [(k,u)=>({rise:-12*u*u,eyes:'wide',mouth:'oh',line:0,knit:0,lg:FALLS,hat:9,hL:[-22,28],hR:[18,28]}),3],[{rise:-12,gr:58,lg:SPLAY,hd:[0,6],eyes:'hurt',mouth:'wave',hat:-3,line:0,knit:0,hL:[-16,57],hR:[10,57]},5,1],[{rise:-10,gr:48,lg:STAND,eyes:'mad',mouth:'set',line:0,scarf:3,hL:[-11,54],hR:[6,54]},3,2],
      [k=>({rise:-10+(k%2),gr:48+(k%2)*3,lg:STAND,eyes:'mad',mouth:'grin',line:0,kn:k%2?1.6:-1.6,scarf:4+k,hL:[-11-(k%2)*2,53],hR:[6+(k%2)*2,52+(k%2)],turn:k*.2,hat:k%2}),9],
      [{rise:-9,gr:20,lg:SAIL,sail:.55,eyes:'shut',mouth:'grin',line:0,knit:0,hL:[-14,50],hR:[8,50],flash:.6},2,1],[{rise:-3,lg:SAIL,sail:1.06,eyes:'joy',mouth:'grin',line:0,knit:0,hL:[-14,50],hR:[8,50]},3,2],[(k,u)=>({rise:-3+12*u,sail:1,lg:SAIL,eyes:'wide',mouth:'o',line:0,knit:0,rot:Math.sin(k*.5)*5,hL:[-14,50],hR:[8,50]}),7],
      [(k,u)=>({rise:9+128*Math.pow(u,1.35),dx:10*Math.sin(u*2.4),sail:1,lg:SAIL.map((q,i)=>i<4?q:q.map((v,j)=>v+Math.sin(k*.6+i)*3)),eyes:'joy',mouth:'smile',line:0,knit:0,rot:Math.sin(3.5+k*.32)*7,hL:[-14,50],hR:[21,40+(k%4<2?-6:3)]}),23],[{dx:200,rise:150,yarn:0,ball:[200,0,0]},2]]).map(([q,n],i)=>[{...q,ball:[-32+(i>=33&&i<43?(i%2)*3:0),i>48?Math.max(0,(i-54)**1.62*1.4)||0:0,i*(i>33&&i<43?.9:.02)]},n]),
  },under(p,q,mx,G){// the thread, the wool, and the ball
      const X=146,A=[mx,HANG-(q.rise||0)],O=[X+q.an[0],q.an[1]];if(q.line){const n=Z(Math.hypot(A[0]-O[0],A[1]-O[1]));for(let i=0;i<=n;i++){const u=i/n,x=lerp(O[0],A[0],u),y=lerp(O[1],A[1]-4,u);p(x+1,y,'#5d6aa8');p(x,y,i%7<4?'#ffffff':'#c8d6fa');if(i%17===9){p(x-1,y,'#ffffff');p(x+1,y,'#aef4ff');p(x,y+1,'#aef4ff')}}}
      const[bx,by,br]=q.ball,x=X+bx,y=G-5-by;if(q.yarn&&(q.rise||0)<140){const r=-(q.rot||0)*D,hx=q.hR[0]-5,hy=q.hR[1]+3,E=[A[0]+hx*Math.cos(r)+hy*Math.sin(r),A[1]-hx*Math.sin(r)+hy*Math.cos(r)],n=Z(Math.hypot(E[0]-x,E[1]-y))+8,sag=Math.max(0,30-Math.abs(E[1]-y)*.4);for(let i=0;i<=n;i++){const u=i/n,Y=lerp(y,E[1],u)+Math.sin(u*3.14)*sag*(1-u);p(lerp(x,E[0],u),Math.min(G+1,Y),i%3?C.yarn[2]:C.yarn[1])}}
      for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i,j);if(d>6.2)continue;const a=br+.5,u=i*Math.cos(a)+j*Math.sin(a),v=-i*Math.sin(a)+j*Math.cos(a),l=(-i-j*1.2)/8+.1,g=(u>0?Math.abs(((v+u*.3+30)%2.6)-1.3)<.45:Math.abs(((u-v*.4+30)%2.6)-1.3)<.45)?1:0,t=cl((l>.5?3:l>-.15?2:1)-g,0,3);p(x+i,y+j,d>5.4?'#5a2618':C.yarn[t])}},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,PALE=['#ffd4ea','#fff2c8','#d0fbe0','#cdf3ff','#e4d6ff'],RB=['#ff8ac4','#ffd66e','#a4f4b0','#8ee8ff','#c8a6ff'],at=(m,t)=>{const l=M.moves[m];return l[cl(t,0,l.length-1)][0]};
      // little windows of coloured light, that the gem throws about
      const spots=(cx,ph,n,a=1)=>{for(let i=0;i<n;i++){const u=((i/n+ph)%1+1)%1,X=cx-34+u*70,Y=G+3+((i*5)%9),w=2+(i%3);if(Math.abs(u-.5)>.46*a)continue;for(let j=0;j<2+i%2;j++)for(let q=-w;q<=w;q++)p(X+q-j,Y+j,PALE[i%5])}};
      // splinters of a rainbow: short bars, spinning
      const chips=(t,X,Y,n,sp,s,life=13)=>{if(t<0||t>life)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=sp*(.4+fxRand(i,s+1)*.8),e=life*(.6+fxRand(i,s+2)*.4);if(t>e)continue;const px=X+Math.cos(a)*v*t,py=Y+Math.sin(a)*v*t*.8-t+t*t*.16,g=t*.7+i,c=RB[i%5];if(py>G+3)continue;for(let q=-2;q<=2;q++)p(px+Math.cos(g)*q,py+Math.sin(g)*q,Math.abs(q)<1?'#ffffff':c);p(px,py+1,c)}};
      if(mv==='arrive'){for(const[t,X]of[[3,x-13],[7,x-23],[10,x-30]])puff(p,k-t,X,G,3);if(k>=12&&k<17)for(let i=0;i<5;i++)for(let q=0;q<14;q++)p(x-18+i*9,(k-12)*20-30-q+fxRand(i,2)*18,q<6?'#ffffff':'#b8a6e8');puff(p,k-17,x-6,G+1,6);puff(p,k-17,x+6,G+1,5,FX_C.snow,3);chips(k-23,x,42,12,2,5,10);glint(p,k-34,x-8,38,5,['#d63d98','#ff86c0','#ffd8ee','#ffffff']);if(k>34)spots(x,(k-34)/80,7,(k-34)/12)}
      if(mv==='idle'||(mv==='hurt'||mv==='stun')&&k<M.moves[mv].reduce((a,q)=>a+q[1],0)){spots(x,k/80+(mv==='idle'?.15:0),7);if(mv==='idle'){const t=k%M.moves.idle.length;glint(p,t-4,x-9,36,4,['#d63d98','#ff86c0','#ffd8ee','#ffffff']);glint(p,t-54,x+7,48,3,['#1c6c9c','#35bfdc','#92f0f2','#ffffff']);
        if(t>=22&&t<30)for(let i=0;i<3;i++)for(let q=0;q<5;q++)p(x-44+((t-22)*2.4+i*4)%14+q,G-10+i*3,q%4?'#d8f8ff':'#9adcf4')}}
      if(mv==='attack'){spots(x,k/80,7,k<7?1:0);if(k>=3&&k<6){const u=(k-2)/3,a=[x-24,58],b=[x-49,-2];for(let i=0;i<=60*u;i++)p(lerp(a[0],b[0],i/60),lerp(a[1],b[1],i/60),i%3?'#ffffff':'#c8d6fa')}star(p,k-5,x-49,2,6,['#5d6aa8','#a6b4dc','#e6eefc','#ffffff']);
        if(k>=9&&k<17){const q=at(mv,k),r=48*D,gx=146+q.dx+18*Math.sin(r),gy=HANG-q.rise+18*Math.cos(r);for(let i=0;i<12;i++){const u=1-((k*.11+i/12)%1),a=i*2.4;for(let j=0;j<3;j++)p(gx+Math.cos(a)*(16+u*22+j),gy+Math.sin(a)*(16+u*22+j),RB[i%5])}}
        // the way she came is a rainbow
        if(k>=17&&k<30){const t0=17,t1=Math.min(k,23);for(let b=0;b<5;b++)for(let s=t0;s<t1;s+=.05){const a=at(mv,Math.floor(s)),c=at(mv,Math.min(23,Math.floor(s)+1)),f=s%1,th=-lerp(a.rot,c.rot,f)*D,ax=146+lerp(a.dx,c.dx,f),ay=HANG-lerp(a.rise,c.rise,f),d=12+b*5.4;if(k-s>3&&fxRand(Z(s*7),b)<(k-s-3)/6)continue;if(k-s<1.2)continue;for(let w=0;w<5.4;w+=.8)p(ax+Math.sin(th)*(d+w),ay+Math.cos(th)*(d+w),w<.8?'#ffffff':RB[b])}}
        star(p,k-23,hx+52,G-20,17,C.rose);chips(k-23,hx+50,G-22,30,3.4,7,14);puff(p,k-23,hx+48,G,9);if(k>36&&k<M.moves.attack.length)spots(x,k/80,7,(k-36)/12)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14)chips(k,x+8,50,22,3,3,13);if(mv==='stun'&&k>3&&k<21)for(let i=0;i<5;i++){const a=k*.4+i*TAU/5,q=at(mv,2);star(p,k%2,x+q.dx+34+Math.cos(a)*17,54+Math.sin(a)*5,3,[RB[i],RB[i],RB[i],'#ffffff'])}
      if(mv==='escape'){if(k>=7&&k<16){const u=k-7;for(let i=0;i<30;i++){const s=i/30;p(x+Math.sin(s*6+u)*u*.9*s,Math.max(-4,-6+(28-u*5)*s),i%7<4?'#ffffff':'#c8d6fa')}star(p,u,x,24,7,FX_C.snow)}
        puff(p,k-22,x-18,G,9);puff(p,k-22,x+20,G,9,FX_C.snow,3);ring(p,k-22,x,G+2,12,54,FX_C.snow,.25,9);if(k>=23&&k<30)for(let i=0;i<4;i++){const a=k*.6+i*1.57;star(p,1,x-3+Math.cos(a)*17,G-26+Math.sin(a)*4,3,FX_C.gold)}
        if(k>=30&&k<40)for(let i=0;i<7;i++){const a=fxRand(i,k)*TAU;for(let q=0;q<4;q++)p(x-3+Math.cos(a)*(11+q),G-7+Math.sin(a)*(7+q)*.7,i%2?'#ffffff':'#ffbe58')}
        // the warm air that lifts her
        if(k>38&&k<58)for(let i=0;i<14;i++){const u=((k*.09+fxRand(i,2))%1),X=x-24+i*3.6+Math.sin(u*7+i)*2,Y=G-u*46;for(let q=0;q<4;q++)p(X+Math.sin((u*46+q)*.5)*1.2,Y+q,u<.4?'#ffc34a':u<.75?'#ff9a4a':'#e8745a')}star(p,k-39,x,G-60,9,FX_C.gold);glint(p,k-62,x+10,18,4)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0]},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
