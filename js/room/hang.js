'use strict';
// room pieces, the ten worlds (see js/room-more.js): things that hang from the ceiling
// (paperchain, windchime, cranes, starmobile, candygarland, batmobile, pteranodon, pixelhearts, lanternrow, icicles, lighttruss, wisteria, toyplanes, chandelier)
// G is the ceiling, the top line of the picture: everything is drawn at G and below. A light's height is counted from there too, so it is below zero.
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.round,F=Math.floor,abs=Math.abs,hyp=Math.hypot,max=Math.max,min=Math.min,md=(a,b)=>(a%b+b)%b;
  const{fill,poly,dots,air,tube,flame,rnd}=HOME_MORE.tools;
  const RED=['#8c1f34','#cf3346','#f2606a','#ffb4ac'],PINK=['#a83a68','#e8649c','#ff9cc2','#ffdcea'],GOLD=['#8a5414','#d09228','#f8c848','#fff0a8'],SKY=['#2a5c9c','#4a94d8','#86c6f4','#dcf2ff'],MINT=['#1f7468','#3cb094','#80dcb8','#d8fbe8'],LILAC=['#4a2f7a','#7a54b8','#ac88e4','#e0ccff'],
    WHITE=['#8a90b4','#c4cbe2','#eef1fa','#ffffff'],ORANGE=['#a0481c','#e07a2c','#ffa850','#ffe0a8'],LEAF=['#1f5a3c','#35824a','#5cb05a','#a6dc78'],STEEL=['#3c4060','#707898','#a8b0cc','#eaeefc'],INK=['#14121c','#262438','#403c5a','#6a6488'],WOOD=['#5a3420','#8c5836','#b87e50','#e4b484'],ICE=['#5c8cc8','#94c4ec','#ccecff','#ffffff'],CREAM=['#b48a64','#e4c49c','#fbe8c8','#fffaec'];
  const sway=(f,n,a,p=0)=>sin(f/n*2*PI+p)*a;
  // a thread, without an outline of its own; and the little hook that holds it
  const thread=(S,x0,y0,x1,y1,c='#d8c8a8')=>{const n=max(1,Math.ceil(max(abs(x1-x0),abs(y1-y0)))),o=[];for(let i=0;i<=n;i++)o.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c]);return air(S,o,1)};
  const hook=(S,G,...xs)=>S.part(xs.flatMap(x=>[[x,G,'#e8c060'],[x+1,G,'#a87428'],[x,G+1,'#a87428']]));
  // a star with folded points; sq: how narrow it looks while it turns
  const star=(S,x,y,r,c,sq=1,rot=0)=>fill(S,x-r-1,y-r-1,x+r+1,y+r+1,(i,j)=>{const a=(i-x)/max(.22,sq),b=j-y,t=md(Math.atan2(b,a)+PI/2+rot,2*PI/5),k=abs(t-PI/5)/(PI/5);return hyp(a,b)<r*(.46+.6*Math.pow(k,1.5))?(hyp(a,b)<r*.2?c[3]:t<PI/5?(b>0?c[1]:c[2]):b>r*.3?c[2]:c[3]):null},1);
  // a hanging line between two points: x and how low it is there
  const swag=(x0,x1,y,deep)=>t=>[x0+(x1-x0)*t,y+deep*(1-(2*t-1)**2)];

  // ---- a paper chain in two loops, with a big paper star where they meet
  FR.paperchain=4;PACE.paperchain=7;TOY.paperchain='pop';
  art.paperchain=[108,36,(S,X,G,room,{f})=>{
    const C=[RED,WHITE,MINT,GOLD,SKY,PINK];
    for(const s of[-1,1]){const at=swag(X+s*49,X+s*4,G+4,17+sway(f,4,1.3,s)),n=13,P=[...Array(n)].map((_,i)=>at(i/(n-1)));
      const ring=(i,rx,ry,w)=>{const[x,y]=P[i],c=C[(i+(s>0?2:0))%6],b=P[min(n-1,i+1)],a=P[max(0,i-1)],g=Math.atan2(b[1]-a[1],b[0]-a[0]),p=cos(g),q=sin(g);fill(S,x-6,y-6,x+6,y+6,(u,v)=>{const m=(u-x)*p+(v-y)*q,o=-(u-x)*q+(v-y)*p,d=hyp(m/rx,o/ry);return d<=1&&hyp(m/(rx-w),o/(ry-w))>=1?c[u-x+v-y<-2.2?3:u-x+v-y<2.4?2:1]:null},1)};
      for(let i=0;i<n;i+=2)ring(i,3.9,3.9,1.7);for(let i=1;i<n;i+=2){const[x,y]=P[i],c=C[(i+(s>0?2:0))%6];S.blob([[x,y,3.1,1.9,c]],1)}}
    hook(S,G,X-49,X+48,X);S.part([-49,0,49].flatMap(d=>[[X+d,G+2,'#c8a060'],[X+d,G+3,'#c8a060']]));
    star(S,X,G+11+sway(f,4,.6),9,GOLD);for(const[d,c,h]of[[-3,RED,8],[0,WHITE,11],[3,MINT,8]])fill(S,X+d-1,G+19,X+d+1,G+19+h,(x,y)=>x+R(sin(y*.6+f/4*2*PI))>X+d+1?null:c[x<X+d?3:2],1);
  }];

  // ---- a glass wind chime with a goldfish on it; the paper strip catches the wind
  FR.windchime=6;PACE.windchime=6;TOY.windchime='bell';
  art.windchime=[34,48,(S,X,G,room,{f})=>{
    const a=sway(f,6,1),b=sway(f,6,1,-.8);hook(S,G,X);S.part([[X,G+2,'#d8485a'],[X,G+3,'#d8485a'],[X,G+4,'#d8485a']]);
    // the strip, painted with a wave and a sun
    fill(S,X-8,G+26,X+9,G+44,(x,y)=>{const j=y-G-26,k=X+R(a*1.4+b*j*.2+sin(j*.3+f)*.5),i=x-k;if(abs(i)>3||j<0||j>17)return null;if(j===0&&i)return null;const w=11+sin(i*1.4+j*.2)*1.4;return j>w+3?'#2f6fc0':j>w+1?'#5fa8e8':j>w?'#ffffff':hyp(i,j-6)<2.1?'#f0505a':i>2?'#dcd2ea':'#fffaf0'},1);
    thread(S,X,G+18,X+a,G+26,'#e4606e');S.blob([[X+a*.6,G+22,2.2,2,GOLD]],1);
    // the bell
    fill(S,X-12,G+4,X+12,G+20,(x,y)=>{const i=x-X,j=y-G-13,d=j<0?hyp(i/9.6,j/8.6):abs(i)/(9.6+max(0,j-3)*.5);if(d>1||j>6)return null;if(j===6)return i<-3?'#ffffff':i<5?'#7cc4ec':'#4a94cc';if(j===5)return i<4?'#ffffff':'#c8ecfc';if(d>.88)return i+j<0?'#ffffff':'#6cb4e0';if(hyp(i+5,(j+3)*.8)<1.8||abs(i+7)<1&&j>-1&&j<3)return'#ffffff';return i+j<-2?'#c8f0fc':i+j<5?'#a4dcf4':'#84c4ea'},1);
    dots(S,'#f0484e',[X,G+11],[X+1,G+11],[X+2,G+11],[X-1,G+12],[X,G+12],[X+1,G+12],[X+2,G+12],[X+3,G+12],[X,G+13],[X+1,G+13],[X+2,G+13],[X+4,G+11],[X+5,G+10],[X+4,G+13],[X+5,G+14],[X+5,G+12]);dots(S,'#ffb0a0',[X+1,G+11],[X+5,G+11],[X+5,G+13]);dots(S,'#2a1a3c',[X-1,G+12]);dots(S,'#58b088',[X-5,G+15],[X-4,G+16],[X-6,G+16],[X-6,G+14]);
    dots(S,'#e8c060',[X-1,G+4],[X,G+4],[X+1,G+4]);
  }];

  // ---- strings of paper cranes, folded one by one
  FR.cranes=6;PACE.cranes=6;TOY.cranes='sparkle';
  const CRANE=['.......3.......','.......32......','......332......','.33...3322...2.','3.3...3322..22.','..33.33222.22..','...3333222221..','....33322211...','.....332211....','.......21......'];
  art.cranes=[104,52,(S,X,G,room,{f})=>{
    const C=[RED,ORANGE,GOLD,MINT,SKY,LILAC,PINK];hook(S,G,X-20,X+19);S.part([-20,20].map(d=>[X+d,G+2,'#c8a060']));
    S.limb([X-43,G+4],[X+43,G+4],2.6,2.6,WOOD,1);for(const d of[-40,-20,0,20,40])S.part([[X+d,G+3,'#fff0c8'],[X+d,G+4,'#e8c060'],[X+d,G+5,'#c89038']]);
    [[-40,2,0],[-20,3,2],[0,3,4],[20,3,6],[40,2,1]].forEach(([d,n,c],i)=>{let px=X+d,py=G+5;for(let k=0;k<n;k++){const y=G+8+k*12+(i%2?0:i===2?5:6),x=X+d+R(sway(f,6,.5+k*.45,i*1.1));thread(S,px,py,x,y+2,'#e8d8b0');px=x;py=y+7;const r=C[(c+k)%7];S.map(k%2?CRANE.map(q=>[...q].reverse().join('')):CRANE,{1:r[0],2:r[1],3:r[2]},x-7,y,1);const m=k%2?-1:1;S.part([[x,y,r[3]],[x,y+1,r[3]],[x-m,y+2,r[3]],[x-m,y+3,r[3]],[x-m,y+4,r[3]],[x-m*5,y+3,r[3]],[x-m*7,y+4,'#fff4d8'],[x-m*3,y+6,r[3]],[x-m*2,y+7,r[3]]])}});
  }];

  // ---- a mobile of stars and a moon, turning slowly
  FR.starmobile=6;PACE.starmobile=7;TOY.starmobile='star';GLOW.starmobile={c:'#ffe6a0',y:-24,r:24};
  art.starmobile=[78,50,(S,X,G,room,{f})=>{
    const t=f/6*2*PI,k=cos(t)*.12+.88,tilt=sin(t)*1.2;hook(S,G,X);thread(S,X,G+2,X,G+9);
    const L=X-R(26*k),Q=X+R(26*k),y1=G+10+tilt,y2=G+10-tilt;S.limb([L,y1],[Q,y2],2,2,WOOD,1).blob([[X,G+9,2.2,2.2,RED]],1);
    thread(S,L,y1+1,L,G+17);thread(S,X,G+11,X,G+22);thread(S,Q,y2+1,Q,G+18);
    // the moon, asleep
    {const y=G+25+tilt,m=L;fill(S,m-9,y-9,m+9,y+9,(x,j)=>{const a=x-m,b=j-y;if(hyp(a,b)>8||hyp(a-4.5,b+2)<6.3)return null;return a+b<-6?'#fffbe0':a+b<1?'#ffe486':'#ecb23c'},1);dots(S,'#8a5414',[m-5,y+1],[m-4,y+2],[m-3,y+1]);dots(S,'#ff9c7c',[m-4,y+4])}
    star(S,X,G+31,10,GOLD,.8+.2*cos(t),0);dots(S,'#8a5414',[X-2,G+30],[X-2,G+31],[X+2,G+30],[X+2,G+31],[X-1,G+33],[X,G+33],[X+1,G+33]);dots(S,'#ff9c7c',[X-4,G+32],[X+4,G+32]);
    const a=9*(.8+.2*sin(t)),y=G+19-tilt;S.limb([Q-a,y],[Q+a,y],1.8,1.8,WOOD,1);thread(S,Q-a,y+1,Q-a,y+7);thread(S,Q+a,y+1,Q+a,y+14);star(S,Q-a,y+11,5.6,SKY,.75+.25*sin(t));star(S,Q+a,y+18,5.6,PINK,.75+.25*cos(t+1));
    if(f%3===0)air(S,[[X+7,G+24,'#ffffff'],[L-9,G+18,'#ffffff'],[Q+3,G+28,'#ffffff']]);
  }];

  // ---- a garland of sweets on a twisted sugar rope
  FR.candygarland=4;PACE.candygarland=7;TOY.candygarland='pop';
  art.candygarland=[110,44,(S,X,G,room,{f})=>{
    const A=swag(X-50,X,G+3,9),B=swag(X,X+50,G+3,9),P=[...Array(61)].map((_,i)=>A(i/60)).concat([...Array(61)].map((_,i)=>B(i/60)));
    const w=(i,l)=>sway(f,4,l,i*1.3),hang=(t,l)=>{const[x,y]=t<0?A(1+t):B(t);thread(S,x,y+2,x,y+l,'#fff0dc');return[R(x),R(y+l)]};
    // a cane, a lollipop, a doughnut, a wrapped sweet, a lollipop, a cane
    const stripe=(x,y,c)=>md(x+y,5)<2.4?c[1]:'#fff6f0';
    const cane=(x,y,c,s)=>{const T=pxSheet(S.W,S.H);T.limb([x+s*3,y+4],[x+s*3,y+19],3.6,3.6,WHITE);fill(T,x-6,y-2,x+6,y+5,(i,j)=>{const d=hyp(i-x,j-y-4);return j<=y+4&&d<5&&d>1.3?'#ffffff':null});T.limb([x-s*3,y+4],[x-s*3,y+6],3.6,3.6,WHITE);const o=[];T.g.forEach((q,j)=>q.forEach((v,i)=>v&&o.push([i,j,stripe(i*s,j,c)])));S.part(o,1);S.part([[x-1,y,'#ffffff'],[x,y,'#ffffff']])};
    const lolly=(x,y,c,d)=>{S.limb([x,y+10],[x,y+20],1.8,1.8,WHITE,1);fill(S,x-7,y-1,x+7,y+13,(i,j)=>{const a=i-x,b=j-y-6,q=hyp(a,b);if(q>6.6)return null;if(q>5.6)return a+b<0?c[3]:c[0];return md(Math.atan2(b,a)/(2*PI)*2+q*.26,1)<.5?(a+b<-3?c[3]:c[2]):a+b<-3?'#ffffff':d},1)};
    {const[x,y]=hang(-.77,4);cane(x+R(w(0,1)),y,RED,-1)}{const[x,y]=hang(-.5,3);lolly(x+R(w(1,1)),y,PINK,'#fff2dc')}
    {const[x,y]=hang(-.22,4),a=x+R(w(2,1)),b=y+6;fill(S,a-8,b-7,a+8,b+7,(i,j)=>{const u=i-a,v=j-b,q=hyp(u,v),e=6+sin(Math.atan2(v,u)*6)*.6;if(q>7.2||q<2.2)return null;if(q>e)return u+v<0?'#f8d8a0':'#c88848';if(q<3)return'#c04c84';if(md(i*3+j*5,11)===0)return['#fff27a','#8cf0ff','#ffffff'][md(i+j,3)];return u+v<-4?'#ffc4dc':u+v<4?'#ff94be':'#e8689c'},1)}
    {const[x,y]=hang(.22,5),a=x+R(w(3,1)),b=y+4;poly(S,[[a-4,b],[a-10,b-4],[a-10,b+5]],(i,j)=>(j-b)%2?MINT[2]:MINT[3],1);poly(S,[[a+4,b],[a+11,b-4],[a+11,b+5]],(i,j)=>(j-b)%2?MINT[1]:MINT[2],1);fill(S,a-6,b-5,a+6,b+5,(i,j)=>{const u=i-a,v=j-b;if(hyp(u,v)>5.4)return null;return md(u+v*.6,4)<2?(u+v<-3?'#ffffff':'#eafff4'):u+v<-3?MINT[3]:u+v<3?MINT[2]:MINT[1]},1)}
    {const[x,y]=hang(.5,3);lolly(x+R(w(4,1)),y,SKY,'#fff2dc')}{const[x,y]=hang(.77,4);cane(x+R(w(5,1)),y,PINK,1)}
    // the rope and its bows
    const o=[];P.forEach(([x,y],i)=>{const c=md(i,6)<3;o.push([x,y,c?'#ff8cb8':'#ffffff'],[x,y+1,c?'#f0649c':'#fff0f4'],[x,y+2,c?'#c03c74':'#dcb8c8'])});S.part(o,1);
    for(const d of[-50,0,50]){S.blob([[X+d-3,G+3,3,2.4,RED],[X+d+3,G+3,3,2.4,RED],[X+d,G+3,1.8,1.8,PINK,2]],1);S.part([[X+d,G,'#ffb4ac'],[X+d,G+1,'#f2606a']])}
  }];

  // ---- bats on threads, flapping round a crooked branch
  FR.batmobile=4;PACE.batmobile=4;TOY.batmobile='zap';
  const bat=(S,x,y,k,c,big=1)=>{ // k: wings, 1 up to -1 down
    for(const s of[-1,1]){const e=[x+s*6*big,y-k*3.6*big-2.5],t=[x+s*13.4*big,y-k*5*big+2],q=[x+s*10.4*big,y-k*3.6*big+5],r=[x+s*6.6*big,y-k*2.4*big+5.4];poly(S,[[x+s*1.5,y-2],e,[e[0]+s*2.4,e[1]+.4],t,q,[x+s*8.6*big,y-k*3*big+2.8],r,[x+s*4.8*big,y-k*1.4+2.8],[x+s*2,y+4.6*big]],(i,j)=>{const m=(i-x)*s;return m>5*big&&m<6.4*big||m>9*big&&m<10*big?c[0]:j<e[1]+2?c[2]:c[1]},1)}
    S.blob([[x,y+1,3.2*big,3.8*big,c],[x,y-2*big,3.2*big,2.9*big,c,1]],1);for(const s of[-1,1])S.part([[x+s*2*big,y-5*big,c[2]],[x+s*2*big,y-5*big-1,c[1]],[x+s*(2*big-1),y-5*big,c[2]]]);
    S.part([[x-1,y-2*big-1,'#fff27a'],[x+1,y-2*big-1,'#fff27a'],[x-1,y-2*big,'#fff27a'],[x+1,y-2*big,'#fff27a'],[x-1,y,'#ffffff']])};
  art.batmobile=[92,50,(S,X,G,room,{f})=>{
    hook(S,G,X-16,X+14);S.part([[X-16,G+2,'#c8a060'],[X+14,G+2,'#c8a060'],[X-16,G+3,'#c8a060']]);tube(S,[[X-36,G+7],[X-24,G+4],[X-8,G+6],[X+8,G+4],[X+22,G+6],[X+37,G+4]],3,INK);tube(S,[[X-24,G+5],[X-31,G+2]],1.8,INK);tube(S,[[X+22,G+5],[X+29,G+9]],1.8,INK);tube(S,[[X+4,G+5],[X+9,G+9]],1.6,INK);
    [[-31,18,LILAC,1,0],[-12,32,['#5c1c4c','#94347c','#d060ac','#ffb0dc'],1,2],[9,16,['#2c2f78','#4a54b0','#7c8ce4','#c4d0ff'],1,1],[31,27,LILAC,1.15,3]].forEach(([d,h,c,b,p],i)=>{const k=[1,.2,-1,.1][(f+p)%4],y=G+h+[1,0,-1,0][(f+p)%4];thread(S,X+d,G+7,X+d,y-3,'#a89cc8');bat(S,X+d,y,k,c,b)});
  }];

  // ---- a wooden pteranodon that beats its wings
  FR.pteranodon=6;PACE.pteranodon=5;TOY.pteranodon='roar';
  art.pteranodon=[108,52,(S,X,G,room,{f})=>{
    const w=sin(f/6*2*PI),y=G+22+R(w*2),SKIN=['#1c5c68','#2f8c8c','#5cbcac','#b4ecd0'],WEB=['#a8481c','#e07a34','#ffae5c','#ffe0a0'];
    for(const s of[-1,1]){const e=[X+s*18,y-5-w*6],m=[X+s*31,y-5-w*8],t=[X+s*50,y+5-w*11],at=(a,b)=>[X+s*a,y+b];
      thread(S,X+s*20,G+2,X+s*18,e[1],'#e8d8b0');hook(S,G,X+s*20);
      poly(S,[at(3,-3),e,m,t,at(41,9-w*7),at(34,8-w*5),at(28,13-w*3),at(20,10-w*2),at(14,14-w),at(5,9)],(i,j)=>{const d=(i-X)*s,q=(j-y)+w*d*.2,r=q*1.6-d*.5;return md(r+60,12)<1.3&&d>8?WEB[0]:j<e[1]+4+max(0,d-31)*.4?WEB[3]:q>6?WEB[1]:WEB[2]},1);
      tube(S,[at(4,-2),e,m,t],2.6,SKIN);for(const k of[0,1])S.limb([m[0]-s*k*2,m[1]],[m[0]-s*(k*2-1),m[1]-4],1.4,1,CREAM,1)}
    // legs and tail behind, the body, then the head with its long beak and crest
    for(const s of[-1,1])S.limb([X+s*3,y+7],[X+s*5,y+14],2.2,1.6,SKIN,1).part([[X+s*5-1,y+15,WEB[2]],[X+s*5+1,y+15,WEB[2]]]);
    S.blob([[X,y+2,6,8,SKIN],[X,y-3,5,4.5,SKIN]],1,(a,b,t)=>abs(a-X-1)<2.6&&b>y?CREAM[min(3,t+1)]:null);
    const hx=X-1,hy=y-2;S.shard(hx+2,hy-3,18,6,-28,WEB,1).blob([[hx,hy,5,4.4,SKIN]],1).shard(hx-3,hy+1,20,6.4,152,CREAM,1);S.limb([hx-5,hy+4],[hx-15,hy+9.4],.9,.9,['#8a5a3a','#8a5a3a','#8a5a3a','#8a5a3a']);
    S.part([[hx-2,hy-1,'#ffffff'],[hx-1,hy-1,'#1a1420'],[hx-2,hy-2,'#ffffff'],[hx-1,hy-2,'#1a1420'],[hx-3,hy-3,SKIN[0]],[hx-2,hy-3,SKIN[0]]]);
  }];

  // ---- hearts made of big square dots, beating one after another
  FR.pixelhearts=4;PACE.pixelhearts=6;TOY.pixelhearts='coin';GLOW.pixelhearts={c:['#ff6fb8','#ff6fb8','#5fe0ff'],y:-22,r:30};
  const HEART=['.aa.bb.','awabbbc','aaabbbc','.abbbc.','..bbc..','...c...'];
  art.pixelhearts=[92,48,(S,X,G,room,{f})=>{
    const heart=(x,y,z,c)=>S.part(HEART.flatMap((r,j)=>[...r].flatMap((q,i)=>q==='.'?[]:[...Array(z*z)].map((_,n)=>[x+(i-3.5)*z+n%z,y+j*z+F(n/z),{a:c[2],b:c[1],c:c[0],w:'#ffffff'}[q]]))),1);
    const H=[['#a01c58','#f0408c','#ff8cc0'],['#1c6cb0','#2cb4ec','#8cf0ff'],['#b07a10','#f8c82c','#fff08c'],['#3c8c1c','#7cd83c','#ccff8c'],['#5c2cb0','#9c5cf0','#d0a8ff']];
    [[-34,14,0,2],[-17,25,1,2],[2,13,2,3],[21,27,3,2],[36,13,4,2]].forEach(([d,h,c,z],i)=>{const on=(f+i)%4===0,y=G+h+(on?-1:0);S.part([[X+d,G,H[c][1]],[X+d+1,G,H[c][1]],[X+d,G+1,H[c][2]],[X+d+1,G+1,H[c][2]]]);
      const o=[];for(let j=G+4;j<y-1;j+=4)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])o.push([X+d+a,j+b,(j+f*4)%16<5?'#ffffff':H[c][1]]);air(S,o,1);heart(X+d+1,y+(z===3?1:0),z,on?H[c].map((q,k)=>k?H[c][2]:H[c][1]):H[c]);
      if(on)air(S,[[-1,-1],[1,-1],[-1,1],[1,1]].flatMap(([a,b])=>[0,1].flatMap(k=>[[X+d+1+a*(z*4+1)+k,y+z*3+b*z*3,'#ffffff']])))});
  }];

  // ---- red and white paper lanterns on a rope, lit from inside
  FR.lanternrow=4;PACE.lanternrow=8;TOY.lanternrow='drum';GLOW.lanternrow={c:['#ffb066','#ffc27a','#ffb066'],y:-20,r:46};
  art.lanternrow=[110,42,(S,X,G,room,{f})=>{
    const rope=swag(X-50,X+50,G+2,6),L=[...Array(5)].map((_,i)=>[rope(.1+i*.2),i]);
    for(const[[x0,y0],i]of L){const red=i%2===0,x=R(x0+sway(f,4,.8,i*1.2)),y=R(y0)+13,lit=(f+i)%4===0?.12:0,c=red?['#a81c2c','#e03c3c','#ff7452','#ffc88a']:['#d8a878','#f8dcae','#fff2cc','#ffffff'];
      S.part([[x0,y0+1,'#e8d0a0'],[x0,y0+2,'#e8d0a0'],[x,y0+3,'#e8d0a0']]);
      // the tassel
      S.part([[x,y+10,'#f0b83e'],[x,y+11,'#ffe08a']]);fill(S,x-1,y+12,x+1,y+16,(a,b)=>a===x?(red?'#ffe08a':'#f0505a'):red?'#e0a030':'#c02c40',1);
      fill(S,x-9,y-8,x+9,y+8,(a,b)=>{const u=(a-x)/8.8,v=(b-y)/7.6,d=u*u+v*v;if(d>1)return null;const rib=(b-y+20)%3===0,l=1.12+lit-hyp(u+.12,v*.8-.1)*1.05+(u<-.2?.08:0);let t=l>.92?3:l>.58?2:l>.2?1:0;if(rib)t=max(0,t-1);return c[t]},1);
      if(red)fill(S,x-3,y-3,x+3,y+3,(a,b)=>{const q=hyp(a-x,b-y);return q<3.4&&q>1.9||q<.9?'#fff0b0':null});else S.map(['...rrr...','...rrr...','.rr.r.rr.','rrrryrrrr','.rryyyrr.','...ryr...','..rr.rr..','..rr.rr..'],{r:lit?'#ff6470':'#ec4656',y:'#ffd23f'},x-4,y-4);
      S.limb([x-3,y-8],[x+3,y-8],2.4,2.4,INK,1).limb([x-2.6,y+8],[x+2.6,y+8],2.2,2.2,INK,1);dots(S,'#e8b840',[x-3,y-8],[x,y-8],[x+3,y-8]);
    }
    const o=[];for(let i=0;i<=100;i++){const[x,y]=rope(i/100);o.push([x,y,i%4<2?'#f8e8c0':'#c89c5c'],[x,y+1,i%4<2?'#c89c5c':'#94683c'])}S.part(o);for(const d of[-50,50]){S.part([[X+d,G,'#e8c060'],[X+d,G+1,'#a87428']]);S.part([[X+d,G+3,'#e0405a'],[X+d,G+4,'#e0405a'],[X+d-Math.sign(d),G+5,'#c02c44'],[X+d,G+5,'#e0405a'],[X+d,G+6,'#c02c44']])}
  }];

  // ---- icicles along a frosted edge, with snowflakes turning between them
  FR.icicles=6;PACE.icicles=6;TOY.icicles='bell';GLOW.icicles={c:'#cfe8ff',y:-18,r:40};
  const FLAKE=['.....w.....','...w.w.w...','....www....','ww...w...ww','.www.w.www.','...wwbww...'],FLAKES=[...FLAKE,...FLAKE.slice(0,5).reverse()];
  art.icicles=[110,46,(S,X,G,room,{f})=>{
    const l=[13,8,20,11,0,16,27,12,0,9,19,33,15,0,12,24,9,0,17,29,12,0,18,10,22,7];let x=X-51;
    l.forEach((h,i)=>{if(h){const w=h>22?6:h>14?5:4;fill(S,x-4,G,x+4,G+3+h,(a,b)=>{const t=(b-G)/(h+3),e=w/2*(1-t)*(1+.16*sin(b*1.1+i))+.5,u=a-x;if(abs(u)>e)return null;return u<-e*.3?'#ffffff':t>.86?'#ffffff':u>e*.45?ICE[0]:(b+i)%7===0?ICE[3]:t<.3?ICE[1]:ICE[2]},1)}x+=4.1});
    // the frost they grow from
    fill(S,X-53,G,X+53,G+6,(a,b)=>{const e=3.4+1.4*sin(a*.42)+.8*sin(a*1.1);return b-G<e?(b-G<e-2?'#ffffff':b-G<e-1?'#e4f2ff':'#b4d4f4'):null},1);
    [[-34.5,20,0],[-19,29,2],[1.5,18,1],[17,30,4],[34,19,3]].forEach(([d,h,p],i)=>{const q=[1,.8,.45,.2,.45,.8][(f+p)%6],a=R(X+d),y=G+h;thread(S,a,G+4,a,y-1,'#eaf4ff');S.part(FLAKES.flatMap((r,j)=>[...r].flatMap((c,k)=>c==='.'?[]:[[a+(k-5)*q,y+j,c==='b'?'#7cc0f8':i%2?'#e4d8ff':'#ffffff']])),1)});
    const T=[[-43,18],[-27,24],[-7,30],[9,22],[26,27],[45,20]][f];air(S,[[0,0],[-1,0],[1,0],[0,-1],[0,1],[-2,0],[2,0],[0,-2],[0,2]].map(([a,b])=>[X+T[0]+a,G+T[1]-10+b,'#ffffff']));
  }];

  // ---- a metal truss with four lamps that change colour
  FR.lighttruss=4;PACE.lighttruss=9;TOY.lighttruss='music';GLOW.lighttruss={c:['#ff7ad0','#6cd0ff','#ffe07a','#b48cff'],y:-30,r:44};
  art.lighttruss=[110,50,(S,X,G,room,{f})=>{
    const C=[['#a02474','#f04cb4','#ff9cdc','#fff0fa'],['#1c5cac','#3ca8f4','#94dcff','#f4fcff'],['#b07818','#f8c838','#ffec94','#fffce4'],['#5430a8','#9464f0','#cca8ff','#f8f0ff']];
    // beams of light first, so that the lamps cover where they begin
    const o=[];[-38,-13,13,38].forEach((d,i)=>{const c=C[(i+f)%4],l=[7,3,-3,-7][i];for(let j=0;j<21;j++){const w=3.5+j*.34,x=X+d+l*(.3+j*.045);for(let a=Math.ceil(-w);a<=w;a++){const X1=R(x+a),Y1=G+25+j;if((X1+Y1)%2===0&&(j<13||(X1-Y1)%4===0))o.push([X1,Y1,j<7?c[2]:c[1]])}}});air(S,o,1);
    for(const d of[-40,-14,14,40]){S.part([0,1,2,3].map(j=>[X+d,G+j,j%2?'#707898':'#d8def0']))}
    for(let i=0;i<8;i++){const a=X-50+i*12.5;S.limb([a,G+12],[a+6.2,G+5],1.7,1.7,STEEL,1).limb([a+6.2,G+5],[a+12.5,G+12],1.7,1.7,STEEL,1)}
    for(const y of[4.5,12.5])S.limb([X-51,G+y],[X+51,G+y],2.8,2.8,STEEL,1);for(const d of[-51,51])S.limb([X+d,G+4],[X+d,G+13],2.6,2.6,STEEL,1);
    [-38,-13,13,38].forEach((d,i)=>{const c=C[(i+f)%4],l=[7,3,-3,-7][i],x=X+d,ux=l/12;S.limb([x-5,G+14],[x-5,G+20],1.5,1.5,STEEL,1).limb([x+5,G+14],[x+5,G+20],1.5,1.5,STEEL,1).limb([x-5,G+14],[x+5,G+14],1.6,1.6,STEEL,1);
      poly(S,[[x-4-ux*4,G+15],[x+4-ux*4,G+15],[x+6+ux*3,G+24],[x-6+ux*3,G+24]],(a,b)=>{const u=a-x+ux*4-(b-G-15)*ux*.8;return u<-3?'#8c88b0':u<0?'#5a5680':u<3?'#3c385c':'#262440'},1);fill(S,x-8,G+22,x+9,G+28,(a,b)=>{const q=hyp((a-x-ux*3)/6.6,(b-G-24.5)/2.5);return q>1?null:q>.8?'#d8def0':q<.45?c[3]:a<x?c[3]:c[2]},1)});
  }];

  // ---- wisteria: long trails of flowers from an old vine
  FR.wisteria=6;PACE.wisteria=7;TOY.wisteria='sparkle';GLOW.wisteria={c:'#d8b8ff',y:-26,r:38};
  art.wisteria=[110,52,(S,X,G,room,{f})=>{
    const V=['#5c34a0','#8450cc','#ac7ce8','#d8b4fc','#f8ecff'],K=['#9c3c94','#c860b8','#ec94d8','#fcc4ec','#fff0fc'];
    const trail=(d,h,w,p,c)=>{const o=[];for(let j=0;j<h;j++){const t=j/h,x=X+d+sway(f,6,t*t*3.2,p),e=w*(t<.14?.55+t*3.2:Math.pow(1-(t-.14)/.86,.72))+.5;for(let a=Math.ceil(-e);a<=e;a++){const r=rnd(a+R(d),j,31),q=rnd((a+80+(j>>1)%2)>>1,(j>>1)+R(d)*3,32);if(abs(a)>e-1&&r<.4)continue;let k=3-t*2.1+(q-.5)*2.2-(a/e)*.75;o.push([x+a,G+5+j,c[max(0,min(4,R(k)))]])}}S.part(o,1)};
    for(const[d,h,w,p,c]of[[-38,21,4.6,0,K],[-20,27,4.6,1,V],[-1,23,4.6,2,K],[19,29,4.8,3,V],[38,22,4.6,4,K]])trail(d,h,w,p,c===V?V.map((q,i)=>V[max(0,i-1)]):K.map((q,i)=>K[max(0,i-1)]));
    for(const[d,h,w,p]of[[-46,30,5,.5],[-29,40,5.8,1.5],[-10,33,5.4,2.4],[9,42,6,3.2],[28,35,5.6,4],[46,27,5,5]])trail(d,h,w,p,V);
    tube(S,[[X-52,G+3],[X-36,G+1],[X-18,G+4],[X,G+1],[X+16,G+4],[X+34,G+1],[X+52,G+3]],3.2,WOOD);tube(S,[[X-40,G+4],[X-24,G+1],[X-8,G+4],[X+8,G+2],[X+26,G+4],[X+42,G+2]],2,WOOD);
    [[-47,150],[-40,40],[-33,125],[-24,60],[-15,130],[-6,40],[4,140],[13,50],[22,125],[33,60],[41,140],[48,35]].forEach(([d,a],i)=>S.shard(X+d,G+3,8+i%3,4.4,a,LEAF,1));
    air(S,[[-22,18,V[3]],[17,30,V[4]],[38,24,K[3]]].flatMap(([d,h,c],i)=>{const t=((f+i*2)%6)/6,x=X+d+sin(t*6+i)*2,y=G+h+t*15;return[[x,y,c],[x+1,y,c]]}));
  }];

  // ---- a toy plane flying round and round, and a little balloon that has more time
  FR.toyplanes=12;PACE.toyplanes=4;TOY.toyplanes='engine';
  art.toyplanes=[104,50,(S,X,G,room,{f})=>{
    const t=f/12*2*PI,cx=X-14,px=cx+cos(t)*27,z=sin(t),py=G+22+z*6,front=z>=-.01,s=z>0?-1:1,k=.86+.14*z,bx=X+36,by=G+20+R(sin(t)*1.3);
    const plane=()=>{const T=pxSheet(S.W,S.H),q=abs(sin(t))*.45+.55,at=(a,b)=>[px+a*s*q*k,py+b*k+(a*cos(t)*.0)];
      T.limb(at(2,-5.4),at(2,5),1.4,1.4,WOOD).limb(at(-3,-5.4),at(-3,5),1.4,1.4,WOOD);
      poly(T,[at(-14,-7),at(-10,-6.6),at(-7.5,-1),at(-13,0)],GOLD[2],1);T.limb(at(-12,0),at(6,.4),3,6.6*k,RED,1);T.blob([[...at(8,.4),3*q+.6,3.6*k,GOLD]],1);
      T.limb(at(-6,-6),at(6,-6),2.8,2.8,CREAM,1).limb(at(-5,4.6),at(6,4.6),2.8,2.8,CREAM,1);poly(T,[at(-14,.2),at(-8,.2),at(-9,2.6),at(-14,2.4)],CREAM[1],1);
      T.blob([[...at(-1,-2.6),2.2,2,['#5a3420','#8c5836','#f6c8a0','#ffe4c8']]],1);T.part([[...at(0,-3.4),'#3c4060'],[...at(1,-3.4),'#8cd8f8'],[...at(-4,.4),'#ffffff'],[...at(-3,.4),'#ffffff'],[...at(-3.4,1.4),'#ffffff']]);
      T.limb(at(3,5),at(3,8),1.4,1.4,STEEL).blob([[...at(3,8.4),1.7,1.7,INK]],1);
      const h=f%2?6:2.4;T.limb(at(11.5,.4-h),at(11.5,.4+h),1.5,1.5,WHITE,1);const o=[];T.g.forEach((r,j)=>r.forEach((c,i)=>c&&o.push([i,j,c])));S.part(o,1);if(f%2===0)air(S,[-6,-4,4,6].map(j=>[...at(11.5,.4+j*k),'#eef1fa']),1)};
    hook(S,G,cx,bx);S.part([[cx,G+2,'#c8a060'],[cx,G+3,'#c8a060']]);const pole=()=>{thread(S,cx,G+7,px,py-7*k,'#e8d8b0');S.limb([cx-3,G+5],[cx+3,G+5],3,3,WOOD,1).blob([[cx,G+5,2.4,2.4,GOLD,3]],1)};
    // a cloud in the middle of the ring
    const cloud=()=>{thread(S,cx,G+7,cx,G+17,'#e8d8b0');S.blob([[cx-6,G+23,5.4,4,WHITE],[cx+1,G+20,6.4,5,WHITE,1],[cx+8,G+23.4,5,3.6,WHITE],[cx,G+25,9,3,WHITE]],1)};
    if(front){cloud();pole();plane()}else{plane();cloud();pole()}
    // the balloon
    thread(S,bx,G+2,bx,by-12,'#e8d8b0');for(const a of[-4,4])thread(S,bx+a*1.2,by+9,bx+a*.8,by+17,'#c8a878');
    fill(S,bx-12,by-13,bx+12,by+11,(x,y)=>{const u=x-bx,v=y-by,w=v<1?11*Math.sqrt(max(0,1-(v/12)**2)):11-(v-1)**1.6*.26;if(w<=0||abs(u)>w||v>10)return null;const a=Math.asin(max(-1,min(1,u/w)))/(PI/2)*2.5,b=[SKY,CREAM,RED,CREAM,SKY][max(0,min(4,R(a)+2))],l=-u/w*.6-v/12*.7;return v>8?GOLD[u<0?2:1]:b[l>.45?3:l>-.2?2:1]},1);
    fill(S,bx-4,by+16,bx+4,by+22,(x,y)=>(x+y)%2?WOOD[2]:x<bx?WOOD[3]:WOOD[1],1);S.limb([bx-4.4,by+16],[bx+4.4,by+16],2,2,WOOD,1);
  }];

  // ---- the chandelier: gold arms, candles, and strings of crystal
  FR.chandelier=6;PACE.chandelier=4;TOY.chandelier='gold';GLOW.chandelier={c:['#ffe2a0','#ffd88c','#ffe8b4'],y:-24,r:66};
  art.chandelier=[110,52,(S,X,G,room,{f})=>{
    const GL=['#7c4410','#c88420','#f8c840','#fff4b4'],CR=['#7ca4dc','#b8dcfa','#e8f8ff','#ffffff'];
    const beads=(x0,y0,x1,y1,deep,seed)=>{const n=R(hyp(x1-x0,y1-y0+deep)/2.6),o=[];for(let i=0;i<=n;i++){const t=i/n,x=R(x0+(x1-x0)*t),y=R(y0+(y1-y0)*t+deep*4*t*(1-t)),on=(i+f*2+seed)%9===0;o.push([x,y,on?'#ffffff':CR[i%2+1]],[x,y+1,on?'#ffffff':CR[i%2]]);if(on)o.push([x+1,y,'#ffffff'],[x+1,y+1,CR[1]])}S.part(o)};
    const drop=(x,y,h,i)=>{const on=(f+i)%6===0;fill(S,x-2,y,x+2,y+h,(a,b)=>{const t=(b-y)/h,e=t<.6?t*2.6+.3:(1-t)*4.4+.2;return abs(a-x)>e?null:on?'#ffffff':a<x?CR[3]:a===x?CR[2]:t>.6?'#c4a8f4':CR[0]},1)};
    // the plate on the ceiling, the chain and the stem
    fill(S,X-9,G,X+9,G+3,(x,y)=>abs(x-X)<9-(y-G)*2.2?GL[y===G?3:x<X?2:1]:null,1);S.part([4,5,6,7].map(j=>[X,G+j,j%2?GL[3]:GL[1]]));
    // arms at the back, then the long ones: each a curve, a cup, a candle and its flame
    const arm=(d,y0,low,y1,sd)=>{const s=Math.sign(d),P=[];for(let i=0;i<=10;i++){const t=i/10,u=1-t,q=(a,b,c,e)=>u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*e;P.push([X+q(s*2,d*.35,d*1.05,d),G+q(y0,low,low+2,y1)])}tube(S,P,2.4,GL);
      const x=X+d,y=G+y1;S.blob([[x,y,4.4,1.9,GL]],1);S.limb([x,y-2],[x,y-6],3,3,CREAM,1);flame(S,x,y-7,4.6,7,f,6,sd,['#ff8a2a','#ffb83e','#ffe27a','#fffbe0'])};
    for(const[d,a]of[[-14,1],[14,3]])arm(d,19,29,20,a);
    fill(S,X-5,G+8,X+5,G+42,(x,y)=>{const j=y-G,e=j<10?1.6+(j-8)*.9:j<14?3.8-(j-10)*.7:j<20?1.4+(j-14)*.3:j<26?3.6+sin((j-20)/6*PI)*1.4:j<31?2:j<36?4.4-(j-31)*.3:j<39?2.6-(j-36)*.7:0,u=x-X;return abs(u)>e?null:u<-e*.4?GL[3]:u<e*.35?GL[2]:GL[1]},1);
    beads(X-3,G+11,X-29,G+17,8,2);beads(X+3,G+11,X+29,G+17,8,6);beads(X-29,G+17,X-46,G+18,5,1);beads(X+29,G+17,X+46,G+18,5,4);
    for(const[d,a]of[[-46,0],[46,4],[-29,2],[29,5]])arm(d,abs(d)>40?30:26,abs(d)>40?44:39,abs(d)>40?26:25,a);
    // strings from cup to cup, and the drops
    beads(X-46,G+29,X-30,G+28,7,3);beads(X+30,G+28,X+46,G+29,7,5);
    [[-46,29,7],[-29,28,8],[29,28,8],[46,29,7],[-38,38,6],[38,38,6],[-14,23,6],[14,23,6]].forEach(([d,y,h],i)=>drop(X+d,G+y,h,i));
    S.blob([[X,G+42,4.4,4.4,CR]],1,(x,y,t)=>(x+y+f)%5===0?'#ffffff':(x-y)%4===0?'#c4a8f4':null);S.part([[X,G+47,GL[2]],[X,G+48,GL[1]]]);
    const T=[[-40,33],[20,38],[-20,36],[4,42],[-47,34],[36,36]][f];air(S,[[0,0,'#ffffff'],...[[-1,0],[1,0],[0,-1],[0,1],[-2,0],[2,0],[0,-2],[0,2]].map(([a,b])=>[a,b,'#fffbe0'])].map(([a,b,c])=>[X+T[0]+a,G+T[1]+b,c]));
  }];
}
