'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Cloud sheep: its wool is a real cloud, so it floats, and its thin legs only dangle. It is fairly calm about this, until it
// is annoyed and the weather turns. Under all that wool there is a very small sheep, and it would rather you did not know.
{
  const C={wool:[['#8088c4','#b4c0ea','#dfe6fb','#ffffff'],['#6a6ba6','#9a9fce','#c8cfee','#eef0ff'],['#3f3c70','#66649c','#9190c2','#bdbfe4'],['#1d1938','#38325e','#5b5488','#8f86c0']],
    face:['#161226','#2a2444','#443c68','#6c6296'],skin:['#b06a80','#e09c9e','#f8c8bc','#ffe8dc'],hoof:['#4a3a5c','#7a6890','#a998bc','#d6c8e6'],bolt:['#d98a1e','#ffd23e','#fff3a0','#ffffff']};
  const W=132,H=94,CX=66,GR=88;
  const EYES={ // a sheep's pupils are bars
    calm:['lllll.lllll','wkkkw.wkkkw','wwwww.wwwww'],shut:['...........','l...l.l...l','.lll...lll.'],wide:['.www...www.','wwwww.wwwww','wkkkw.wkkkw','wwwww.wwwww','.www...www.'],storm:['ll.......ll','yylll.lllyy','ykkky.ykkky','.yyy...yyy.'],
    hurt:['ll..l.l..ll','..ll...ll..','ll..l.l..ll'],cry:['..ll...ll..','ll.......ll','l...l.l...l','.lll...lll.','.tt.....tt.'],happy:['...........','.lll...lll.','l...l.l...l'],aside:['lllll.lllll','wwkkk.wwkkk','wwwww.wwwww'],down:['lllll.lllll','wwwww.wwwww','wkkkw.wkkkw']};
  const MOUTH={shut:['n..n','.nn.','.nnn'],chew:['n..n','.nn.','nnn.'],baa:['n..n','mmmm','mrrm','mmmm'],o:['n..n','.mm.','.mm.'],flat:['n..n','....','nnnn'],sad:['n..n','.nn.','n..n']};
  // [x,y,radius,flatness]: the back ones first. Each keeps its own light and shade, and shares a little of the whole cloud's
  const PUFFS=[[-15,-8,6,1],[-5,-17,6,1],[8,-20,6.5,1],[20,-15,6,1],[29,-6,5.5,1],[-9,-10,8.5,.95],[2,-15,10,.95],[14,-13,9.5,.95],[23,-6,8.5,.95],[-18,-3,8,.95],[29,3,7,.85],[-23,5,6.5,.8],[-5,-4,10.5,.9],[9,-5,11.5,.9],[20,2,9.5,.85],[-12,4,9,.85],[2,5,11,.75],[14,7,9,.65]];
  function cloud(S,X,Y,l,R,rx,ry,base,ph){
    const o=[];let x0=1e9,x1=0,y0=1e9;for(const[a,b,r,f]of l){x0=Math.min(x0,a-r);x1=Math.max(x1,a+r);y0=Math.min(y0,b-r*f)}
    for(let y=Math.floor(y0);y<=base+1;y++)for(let x=Math.floor(x0);x<=x1;x++){if(y>base+Math.sin(x*.45+ph)*.8)continue;let best=-1e9,l1=0;
      for(let i=0;i<l.length;i++){const q=l[i],nx=(x-q[0])/q[2],ny=(y-q[1])/(q[2]*q[3]),d=nx*nx+ny*ny;if(d>1)continue;const nz=Math.sqrt(1-d),z=i*.8+nz*q[2]*.8;if(z>best){best=z;l1=-.5*nx-.72*ny+.5*nz}}
      if(best<-1e8)continue;const gx=(x-X)/rx,gy=(y-Y)/ry,v=l1*.95+(-.35*gx-.75*gy+.4)*.42,t=v>.8?3:v>.26?2:v>-.2?1:0;o.push([x,y,R[y>base-2.4&&t?t-1:t]])}
    return S.part(o,1);
  }
  function draw(p){
    const{x=0,y=12,sq=0,tilt=0,ph=0,puff=0,wool=1,dark=0,head=1,hd=[0,0],eyes='calm',mouth='shut',legs=[0,0,0,0],pop=4,knee=0,frizz=0,crackle=0,ear=0}=p;
    const S=pxSheet(W,H),X=CX+x,k=wool,L=14+3*Math.min(1,k*1.4),cy=Math.round(GR-5-L-y+sq*.6),R=C.wool[dark],B=S,w=1+puff*.05;
    // thin legs, bent a little at the knee, with pale hooves; they hang out of the cloud
    const leg=(i,T)=>{if(i>=pop&&k>.2)return;const far=i%2,lx=X+[-10,-3,11,18][i]*(.5+.5*k)+1,a=(90+legs[i])*Math.PI/180,l=L-(far?1.5:0),b=a+(knee+Math.abs(legs[i])*.5)*Math.PI/180*(i%2?1:-1),m=[lx+Math.cos(a)*l*.5,cy+3+Math.sin(a)*l*.5],e=[m[0]+Math.cos(b)*l*.5,m[1]+Math.sin(b)*l*.5];
      const Q=far?[C.face[0],C.face[0],C.face[1],C.face[2]]:C.face;T.limb([lx,cy+3],m,3.4,2.8,Q,1).limb(m,e,2.8,2.4,Q).blob([[e[0]-.6,e[1]-.3,2.3,1.8,far?[C.hoof[0],C.hoof[0],C.hoof[1],C.hoof[2]]:C.hoof]],0)};
    leg(1,B);leg(3,B);
    // the small sheep that is really in there
    if(k<.75){B.blob([[X+3,cy,13,8,C.skin],[X-6,cy-2,7,7,C.skin,1]],1,(a,b,t)=>(Math.round(a)*5+Math.round(b)*3)%14===0&&t>0?C.skin[t-1]:null);B.blob([[X+16,cy-3,3,2.6,C.wool[0]]],1)}
    leg(0,B);leg(2,B);
    // the wool: puffs that swell and drift against each other, flat underneath like any cloud in fair weather
    if(k>.12){const f=.3+.7*k,l=PUFFS.map(([a,b,r,q],i)=>[X+3+(a*w+Math.sin(ph+i*1.9)*1.2)*f*(1+sq*.02),cy-2+(b*w+Math.cos(ph+i*2.3))*f*(1-sq*.03),(r*w+Math.sin(ph+i*1.3)*.5)*(.15+.85*k),q]);
      if(frizz)for(let i=0;i<17;i++){const a=(-205+i*14.4)*Math.PI/180;B.shard(X+3+Math.cos(a)*22*f,cy-3+Math.sin(a)*12*f,15+(i*7%4)*2,8,a*180/Math.PI,R,1)}
      cloud(B,X+3,cy-4,l,R,34*f,22*f,cy+9*f,ph);
      // curls of wool, which are also what clouds look like when you are bored
      const K={c:R[1],d:R[0]};if(k>.6)for(const[a,b,f]of[[-7,-7,0],[8,-10,1],[16,-1,0],[-1,2,1]])B.map(f?['.cc.','c..c','.c.c','..c.']:['.cc.','c..c','c.c.','.c..'],K,Math.round(X+3+a*w*k),Math.round(cy-2+b*w*k));
      if(crackle){const Z=[[[-24,-10],[-17,-12],[-16,-7],[-9,-10]],[[8,-24],[12,-17],[17,-20],[22,-13]],[[24,-4],[31,-9],[32,-3],[39,-7]]][(crackle-1)%3];for(let i=0;i<3;i++)B.limb([X+3+Z[i][0],cy-2+Z[i][1]],[X+3+Z[i+1][0],cy-2+Z[i+1][1]],1.9,1.6,C.bolt,1)}}
    if(head){ // a long black face with drooping ears and a cap of cloud
      const hx=Math.round(X-12-17*k*w+hd[0]),hy=Math.round(cy-8+4*k+hd[1]),F=B,e=EYES[eyes],m=MOUTH[mouth],q={l:'#cdc2f0',w:'#ffffff',k:'#1a1030',y:'#ffd84a',t:'#8fd6ff',n:'#f0a0b4',m:'#4a1230',r:'#ff7f9c'};
      F.limb([hx+6,hy-4],[hx+12,hy-1+ear*-5],5,3.4,C.face,1);
      F.blob([[hx,hy-1,8.6,8,C.face,1],[hx-2,hy+6,6.4,5.6,C.face,2]],1);
      F.limb([hx-5,hy-5],[hx-12,hy-2+ear*-5],5,3.4,C.face,1).part([[hx-10,hy-2+ear*-4,'#c77a94'],[hx-9,hy-3+ear*-3,'#c77a94']]);
      const T=C.wool[k>.12?dark:0];F.blob([[hx-3,hy-7,4.6,3.6,T],[hx+3,hy-8,5,4.2,T,1],[hx+7,hy-6,4,3.4,T]],1);
      F.map(e,q,Math.round(hx-6.5),Math.round(hy-(e.length>3?4:3)));F.map(m,q,Math.round(hx-5),Math.round(hy+5));
    }
    return tilt?pxSheet(W,H).lay(S,tilt,X,cy).done():S.done();
  }
  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i,n>1?i/(n-1):0)),TAU=Math.PI*2,withY=l=>l.map(([q,t])=>[{y:12,...q},t]);
  const HURT={dx:6,frizz:1,tilt:13,eyes:'hurt',mouth:'baa',legs:[34,16,-18,-36],ear:1,y:14},HURT2={dx:9,frizz:1,tilt:7,eyes:'hurt',mouth:'baa',legs:[22,30,-34,-20],y:13};
  const idle=t=>{const ph=t/76*TAU,q={y:12+Math.round(Math.sin(ph*2)),ph,legs:[0,1,2,3].map(i=>Math.round(Math.sin(ph*4+i*1.7)*9))};
    if(t<28)return{...q,eyes:t>=14&&t<16?'shut':'calm',mouth:t%8<4?'chew':'shut',hd:[0,t%8<4?0:1]};
    if(t<42){const u=(t-28)/12;return{...q,y:q.y+Math.round(Math.min(1,u)*4),puff:Math.round(Math.min(1,u)*8)/2,eyes:t<32?'wide':'shut',mouth:'o',hd:[0,-Math.round(Math.min(1,u)*2)],ear:u}}
    if(t<44)return{...q,y:q.y+2,puff:2.5,sq:1,eyes:'hurt',mouth:'baa',hd:[-2,0]};if(t<48)return{...q,puff:t<46?.5:0,sq:t<46?3:1.5,eyes:'hurt',mouth:'baa',hd:[-2,2]};
    if(t<62)return{...q,eyes:'happy',mouth:'shut',hd:[0,0]};return{...q,eyes:t<72?'aside':'calm',mouth:'flat'}};
  const STORM={eyes:'storm',mouth:'flat'};
  const M=MONSTERS.cloudsheep={draw,w:W,h:H,x:CX,g:GR,land:26,gone:62,moves:{
    // one small cloud floats in. Pop, pop, pop, pop: four legs. It strains, and pop: a head
    arrive:withY([...N(11,(i,u)=>[{head:0,pop:0,dx:Math.round(98*(1-u)**1.5),y:30+Math.round(Math.sin(i)*1.4),ph:i*.6},2]),[{head:0,pop:0,y:30,ph:7},3],[{head:0,pop:0,y:29,ph:7.3,sq:3},2],[{head:0,pop:1,y:31,ph:7.6,sq:-2,legs:[24,0,0,0]},2],[{head:0,pop:2,y:31,ph:7.9,sq:-1,legs:[-8,24,0,0]},2],[{head:0,pop:3,y:31,ph:8.2,sq:-1,legs:[0,-8,-24,0]},2],[{head:0,pop:4,y:31,ph:8.5,sq:-1,legs:[0,0,8,-24]},2],[{head:0,y:30,ph:8.8,legs:[20,-16,16,-20]},2],[{head:0,y:30,ph:9.1,legs:[-16,20,-20,16]},2],[{head:0,y:29,ph:9.4,sq:4,puff:1},4],[{y:32,ph:9.7,sq:-3,hd:[-4,-1],eyes:'wide',mouth:'baa',ear:1},5],[{y:26,ph:10,eyes:'wide',mouth:'shut',legs:[12,-9,9,-12]},2],[{y:16,ph:10.3,eyes:'shut',legs:[-14,-14,14,14]},2],[{y:10,ph:10.6,sq:3,eyes:'shut',hd:[0,2]},2],[{ph:11},3]]),
    // chews, dangles, feels something coming, swells up... and lets go of a shower of snow. Much better
    idle:N(38,i=>[idle(i*2),2]),
    // the weather turns: it blackens and crackles, sends a small storm of its own over the student's head, and there it strikes
    attack:withY([[{...STORM,hd:[0,2]},2],[{...STORM,dark:1,puff:1,hd:[1,3],ph:.4},3],[{...STORM,dark:2,puff:2.2,hd:[1,3],ph:.8,y:14},3],[{...STORM,dark:3,puff:3.2,crackle:1,hd:[2,4],dx:2,ph:1.2,y:15,legs:[10,10,-10,-10]},2],[{...STORM,dark:3,puff:3.6,crackle:2,hd:[2,4],dx:4,ph:1.6,y:16,legs:[13,13,-13,-13]},2],[{...STORM,dark:3,puff:4,crackle:3,hd:[2,4],dx:5,ph:2,y:16,legs:[14,14,-14,-14]},3],
      [{eyes:'storm',mouth:'baa',dark:3,puff:0,sq:3,dx:-7,hd:[-5,-1],tilt:-6,ph:2.4,y:12,legs:[-24,-20,-16,-22],ear:1},3],[{eyes:'storm',mouth:'baa',dark:3,puff:.6,dx:-5,hd:[-3,0],tilt:-3,ph:2.8,legs:[-12,-10,-8,-12]},3],[{...STORM,dark:3,puff:1,dx:-3,ph:3.2,crackle:2},3],[{...STORM,dark:3,puff:1,dx:-2,ph:3.5,hd:[0,-2]},2],[{eyes:'storm',mouth:'baa',dark:3,puff:2.4,dx:-2,hd:[-2,-3],crackle:1,ph:3.8,ear:1},3],[{...STORM,dark:3,puff:1,ph:4.2,crackle:3},2],[{eyes:'aside',mouth:'flat',dark:2,ph:4.6},3],[{eyes:'aside',mouth:'flat',dark:1,ph:5},3],[{eyes:'aside',mouth:'o',ph:5.4},5]]),
    hurt:withY([[HURT,2],[HURT2,4],[{dx:5,sq:2,eyes:'wide',mouth:'flat',y:11,legs:[-9,-9,9,9]},3],[{dx:1,sq:1},2]]),
    // it bursts into tears, and so does its wool. When it has rained itself out there is only a small bare sheep, which hurries off
    escape:withY([[HURT,3],[HURT2,3],[{dx:9,dark:1,eyes:'cry',mouth:'sad'},3],...N(12,(i,u)=>[{dx:9,dark:u>.12?2:1,wool:Math.round((1-u**1.15*.82)*50)/50,y:Math.round(12*(1-u)),eyes:'cry',mouth:i%2?'sad':'baa',hd:[0,i%2],ph:i*.7,legs:[0,0,0,0].map((_,j)=>Math.round(Math.sin(i+j*1.7)*8*(1-u)))},2]),
      [{dx:9,wool:0,y:0,eyes:'shut',mouth:'flat'},3],[{dx:9,wool:0,y:0,eyes:'down',mouth:'flat',hd:[1,2]},6],[{dx:9,wool:0,y:0,eyes:'wide',mouth:'o',ear:1,hd:[0,-1]},4],...N(6,i=>[{dx:9+i%2,wool:0,y:0,eyes:'hurt',mouth:'flat',hd:[i%2?-1:0,1],legs:[-7,-5,7,5]},1]),
      ...N(12,(i,u)=>[{flip:1,dx:Math.round(12+u*100),wool:0,y:i%2?6:1,eyes:i%4<2?'hurt':'aside',mouth:'flat',legs:i%2?[32,26,-30,-26]:[-16,-20,18,22],tilt:i%2?5:-4,ear:i%2},i%2?2:1]),[{dx:150,wool:0,y:0},4]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,I=FX_C.ice,B=C.bolt;
      const flakes=(t,X,top,n,w,seed)=>{if(t<0)return;for(let i=0;i<n;i++){const s=fxRand(i,seed)*16,u=t-s;if(u<0)continue;const Y=top+u*(1.5+fxRand(i,seed+1)*.9);if(Y>G)continue;const X2=X+(fxRand(i,seed+2)-.5)*w+Math.sin(u*.4+i)*2;p(X2,Y,'#ffffff');if(i%3===0){p(X2+1,Y,'#dfe9ff');p(X2,Y+1,'#dfe9ff')}}};
      const rain=(X,top,w,n)=>{for(let i=0;i<n;i++){const l=G-top,u=(k*4.2+fxRand(i,3)*l)%l,X2=X+(fxRand(i+Math.floor((k*4.2+fxRand(i,3)*l)/l)*7,4)-.5)*w;for(let j=0;j<4;j++)if(top+u+j<G)p(X2-j*.2,top+u+j,j<1?'#5f9be0':j<3?'#8fd0f8':'#e4f6ff');if(u>l-5){p(X2-2,G-1,'#bfe4ff');p(X2+2,G-2,'#bfe4ff')}}};
      const zap=(X,y0,y1,s,w)=>{let cx=X;const n=6;let px=X,py=y0;for(let i=1;i<=n;i++){const Y=y0+(y1-y0)*i/n,X2=i===n?X:X+(fxRand(i,s)-.5)*17;const m=Math.ceil(Math.abs(Y-py));for(let j=0;j<=m;j++){const u=j/m,a=px+(X2-px)*u,b=py+(Y-py)*u;for(let d=-w-1;d<=w+1;d++)p(a+d,b,Math.abs(d)>w?B[0]:Math.abs(d)>w*.5?B[1]:B[3])}if(i===3)for(let j=0;j<9;j++){p(X2+j*(s%2?1:-1),Y+j*1.1,B[2]);p(X2+j*(s%2?1:-1)+1,Y+j*1.1,B[1])}px=X2;py=Y}};
      if(mv==='arrive'){const pops=[[27,-9],[29,-2],[31,12],[33,19]];for(const[t,a]of pops)puff(p,k-t,x+a,G-38,5,FX_C.snow,t);puff(p,k-43,x-14,G-58,8,FX_C.snow,3);bits(p,k-43,x-28,G-52,16,FX_C.snow,{sp:3,up:1.6,seed:5});puff(p,k-54,x,G,6,FX_C.snow,8)}
      if(mv==='idle'){const t=k%76;flakes(t-42,x+3,G-24,26,50,11);puff(p,t-42,x-14,G-24,7,FX_C.snow,3);puff(p,t-42,x+18,G-24,8,FX_C.snow,5);puff(p,t-43,x+2,G-22,8,FX_C.snow,9);if(t<10)flakes(t+34,x+3,G-24,26,50,11);
        const u=t-46;if(u>=0&&u<32){const X=x+14+u*.7,Y=G-64-u*.45;for(let j=-5;j<=2;j++)for(let i=-7;i<=7;i++)if(((i+2.5)**2+(j+.5)**2<8.5||(i-1.6)**2+(j+1.6)**2<10||(i-5)**2+(j-.4)**2<5)&&j<2&&fxRand(i*7+j+50,2)>(u-10)/22)p(X+i,Y+j,j<-2||j<0&&i<0?'#ffffff':j<1?'#d9e0fa':'#a9b2dc')}} // a wisp that has got away
      if(mv==='attack'){
        if(k>=3&&k<16)for(let i=0;i<10;i++){const u=(k*.14+i*.1)%1,a=i*2.4,r=48*(1-u);const X=x+3+Math.cos(a)*r,Y=G-40+Math.sin(a)*r*.6;p(X,Y,'#8f86c0');p(X+1,Y,'#5b5488');p(X+2,Y,'#5b5488')} // dark scraps are drawn in
        const u=Math.min(1,Math.max(0,(k-15)/8)),e=u*u*(3-2*u),X=x-30-e*(x-30-hx-42),Y=G-52-Math.sin(u*3.1)*12-e*13,gone=k-33;
        if(k>=15&&gone<8){const l=[[-9,2,5],[9,2,5.4],[-4,-2,6.5],[4,-3,6.8],[0,3,6]],s=Math.min(1,.55+u*.5),pic=new Map();for(let j=-11;j<=7;j++)for(let i=-16;i<=16;i++){let v=null;for(const[a,b,r]of l){const nx=(i-a*s)/(r*s),ny=(j-b*s)/(r*s*.9),d=nx*nx+ny*ny;if(d>1||j>5)continue;const q=-.5*nx-.7*ny+.4*Math.sqrt(1-d);v=q>.62?3:q>.2?2:q>-.2?1:0}
            if(v!==null&&!(gone>0&&fxRand(i*31+j,5)<gone/8))pic.set(i+','+j,C.wool[3][j>3?Math.max(0,v-1):v])}
          for(const[q,c]of pic){const[i,j]=q.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(gone<=0&&!pic.has((i+a)+','+(j+b)))p(X+i+a,Y+j+b,'#120e28');}for(const[q,c]of pic){const[i,j]=q.split(',').map(Number);p(X+i,Y+j,c)}
          if(k>20&&k<26&&k%2){p(X-5,Y+2,B[1]);p(X-4,Y+1,B[2]);p(X-3,Y+2,B[2]);p(X-2,Y,B[1])}
          if(k>=23&&k<33)for(let i=0;i<4;i++){const q=(k*3+i*9)%40;p(X-8+i*5,Y+6+q,'#8fd0f8');p(X-8+i*5,Y+7+q,'#5f9be0')}
          if(k===26||k===27||k===29)zap(X,Y+4,G-6,k===29?4:7,k===26?2:1)}
        star(p,k-26,hx+42,G-22,17,B);bits(p,k-26,hx+42,G-20,26,B,{sp:4,up:3,seed:5});ring(p,k-26,hx+40,G+1,6,34,B,.25,8);puff(p,k-27,hx+30,G,6);puff(p,k-27,hx+54,G,6,FX_C.snow,4);for(let i=0;i<4;i++){const u=k-29-i*2;if(u>=0&&u<14){const X=hx+34+i*6+Math.sin(u*.5+i)*2,Y=G-36-u*1.3;p(X,Y,'#8c86a8');p(X+1,Y,'#6a6488')}}}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-10,G-34,18,FX_C.snow,{sp:3.4,seed:2});for(let i=0;i<3;i++)puff(p,k-i,x-10+i*16,G-44,6,FX_C.snow,i);if(k<8&&k%2)for(let i=0;i<5;i++){const a=fxRand(i+k,3)*6.28;for(let j=0;j<5;j++)p(x+3+Math.cos(a)*(26+j)+(j%2?1:-1),G-36+Math.sin(a)*(20+j),B[j%2?1:2])}}
      if(mv==='escape'){bits(p,k,x-10,G-34,18,FX_C.snow,{sp:3.4,seed:2});for(let i=0;i<3;i++)puff(p,k-i,x-10+i*16,G-44,6,FX_C.snow,i);
        const X=x+12,r=k<9?0:Math.min(26,(k-9)*1.1)-Math.max(0,k-64)*1.2;if(r>0)for(let j=-3;j<=3;j++)for(let i=-r;i<=r;i++){const d=(i/r)**2+(j/3.4)**2;if(d>1)continue;const Y=G+3+j;if(j<0&&Math.abs(i)<14&&k>34)continue;p(X+i,Y,d>.72?'#8fb8e8':(Math.round(i*3+j*5+(k>>2))%13===0)?'#e4f6ff':j<0?'#7db4ec':'#62a0e2')} // the puddle it leaves
        if(k>=9&&k<33){const u=(k-9)/24;rain(X,G-24+u*13,54*(1-u*.72),Math.round(22-u*8))}if(k>=33&&k<36)rain(X,G-14,10,3);
        for(let i=0;i<6;i++){const s=k-49-i*3.2;puff(p,s,x+18+i*17,G,4,FX_C.snow,i)}
        const b=k-43;if(b>0&&b<12)for(let i=0;i<6;i++){const u=b/12;if(fxRand(i,8)>u)p(x-12-b*1.2+fxRand(i,2)*5,G-24-b*.4+fxRand(i,3)*5,'#eaf2ff')}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
