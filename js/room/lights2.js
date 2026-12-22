'use strict';
// room pieces, second collection (see js/room-more.js): lights
// (fireflies, tikitorch, campfire, streetlamp, moonlamp, jellylamp, candelabra, discoball, lighthouse, starprojector)
// The drawing tools (fill, air, flame...) come from js/room/furniture2.js, which loads just before this file.
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.round,F=Math.floor,abs=Math.abs;
  const{fill,poly,dots,air,tube,twinkle,flame,steam,leafy,rnd}=HOME_MORE.tools;
  const ROSE=['#a83a68','#dd6c94','#f7a1ba','#ffd9e2'],MINT=['#2f7f74','#57b8a2','#8fe0c4','#d6fbe8'],INK=['#14121c','#221e2c','#3a3548','#5d566e'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],
    LEAF=['#1f5a3c','#35824a','#5cb05a','#a6dc78'],ROCK=['#4b4c66','#72758f','#9da2b8','#cdd3e2'],SAND=['#c09a62','#e2c188','#f6dfae','#fff4d6'],BAM=['#7a6a2c','#b09a44','#dcc868','#f8ecaa'],
    IRON=['#16283a','#25445a','#3a667c','#7fb0bc'],SEA=['#1d4f8c','#2f7cc0','#5cb0e6','#c2ecff'],NAVY=['#151a3e','#232c62','#36448c','#6d80cc'],LILAC=['#4a2f7a','#7350b0','#9c7ad8','#d0bcf4'];

  // ---- a jar of fireflies, two of them already out
  FR.fireflies=6;TOY.fireflies='sparkle';GLOW.fireflies={c:'#e4ff8a',y:20,r:28};
  art.fireflies=[52,58,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,w=y=>{const j=G-1-y;return j<2?11+j*.7:j<29?13:j<33?13-(j-28)*1.1:8.5};
    // the glass: dark dusk inside, brighter near the bottom where they gather
    fill(S,X-14,G-37,X+14,G-1,(x,y)=>{const a=w(y),i=x-X;if(abs(i)>a)return null;if(i<-a+1.2)return'#b8e4e0';if(i>a-1.2)return'#3a7480';const d=Math.hypot(i,(y-G+17)*.8);return d<7?'#3f7a5c':d<11?((x+y)&1?'#3f7a5c':'#2c5c58'):'#234a54'},1);
    fill(S,X-12,G-9,X+12,G-2,(x,y)=>{const t=G-6-sin((x-X)*.35)*1.2;return y<t||abs(x-X)>w(y)-2?null:y<t+1.5?LEAF[2]:rnd(x,y)>.8?'#84573a':'#5a3a2a'});
    for(const[a,h,b]of[[-9,9,-2],[-7,13,-1],[-4,8,1],[4,11,-1],[7,14,2],[9,8,1]])S.limb([X+a,G-6],[X+a+b,G-6-h],1.2,1,LEAF);
    S.limb([X+1,G-6],[X+1,G-10],2,2,['#d9b58e','#f6ddb8','#fff3dc','#ffffff']).blob([[X+1,G-11,3.6,2.4,C.red]]);dots(S,'#ffffff',[X,G-12],[X+2,G-11]);
    // the glint down the glass, a gingham cloth with string over the top
    for(let j=0;j<18;j++)if(j%8<6)S.part([[X-9,G-28+j,'#dff8f0']]);dots(S,'#dff8f0',[X-8,G-29],[X-7,G-30]);
    fill(S,X-12,G-44,X+12,G-35,(x,y)=>{const j=y-G+44,a=j<5?9.5-(j<1?1.5:0):8+(j-5)*1.1;if(abs(x-X)>a||j>8+(((x-X+40)>>1)%2))return null;const q=((x-X+60)>>1)%2+((y-G+60)>>1)%2;return j===5?'#e2c08a':q===2?'#b93a3f':q===1?'#f09a8a':'#fff6ee'},1);
    S.part([[X-3,G-38],[X-4,G-37],[X-3,G-36],[X+1,G-38],[X+2,G-37],[X+1,G-36],[X-1,G-38],[X-2,G-35],[X,G-35]].map(([a,b])=>[a,b,'#c49a68']));
    // the fireflies, each on its own round, winking
    const o=[];for(let i=0;i<8;i++){const p=f/6*2*PI,out=i>5,x=out?X+(i===6?-19:19)+sin(p+i)*2:X+sin(p*(i%2?1:-1)+i*2.1)*(4+i%3*2.4),y=out?G-(i===6?40:26)+cos(p+i)*3:G-19+cos(p+i*1.7)*(5+i%2*4),on=(f+i*2)%6<4;
      if(on)o.push(...[[-1,0],[-1,1],[2,0],[2,1],[0,-1],[1,-1],[0,2],[1,2]].map(([a,b])=>[x+a,y+b,out?'#a8d848':'#8cc84a']),[x,y,'#ffffe0'],[x+1,y,'#fff88a'],[x,y+1,'#fff88a'],[x+1,y+1,'#e8f060']);else o.push([x,y,'#a8c84a'],[x+1,y,'#6a8a3c'])}air(S,o);
  }];

  // ---- a bamboo torch from a warm beach
  FR.tikitorch=6;TOY.tikitorch='pop';GLOW.tikitorch={c:'#ffc062',y:56,r:36};
  art.tikitorch=[54,80,(S,X,G,room,K)=>{
    const{box,C}=K;
    S.blob([[X,G-3,19,4.5,SAND]],1,(x,y,t)=>rnd(x,y)>.86?SAND[Math.max(0,t-1)]:null);
    S.limb([X-13,G-4],[X-2,G-32],3,3,BAM,1).limb([X+13,G-4],[X+2,G-32],3,3,BAM,1);
    S.limb([X,G-3],[X,G-48],5,5,BAM,1);for(const y of[-12,-22,-41])S.part([-2,-1,0,1,2].flatMap(i=>[[X+i,G+y,BAM[0]],[X+i,G+y-1,BAM[3]]]));
    // long leaves tied round the pole, with a red flower and a string of shells
    for(const[a,l]of[[205,15],[180,17],[155,14],[-25,15],[0,17],[25,14]]){const s=abs(a)>90?-1:1;S.shard(X+s*2,G-31,l,6,a,LEAF,1)}
    S.limb([X-5,G-31],[X+5,G-31],2.4,2.4,['#8a6a46','#c49a68','#e2c08a','#f4dcae'],1);
    for(let i=0;i<5;i++){const a=-PI/2+i*PI*2/5;S.blob([[X-3+cos(a)*3.2,G-34+sin(a)*3,2.4,2.4,ROSE]],1)}S.blob([[X-3,G-34,1.8,1.8,C.gold]],1);dots(S,'#fff0b0',[X-2,G-36],[X-1,G-37]);
    // the woven cup and its flame
    fill(S,X-9,G-59,X+9,G-46,(x,y)=>{const j=y-G+59,a=9-j*.45;return abs(x-X)>a?null:j<2?BAM[3]:j===2?BAM[0]:((x-X+40)>>1)%2===(j>>1)%2?BAM[x<X-3?3:x<X+4?2:1]:BAM[x<X?1:0]},1);
    flame(S,X-3,G-60,8,11,K.f,6,2);flame(S,X+4,G-60,7,9,K.f,6,4);flame(S,X,G-59,11,17,K.f,6,0);
    // a shell and a starfish in the sand
    S.blob([[X-12,G-5,3,2.4,ROSE]],1);dots(S,'#a83a68',[X-12,G-6],[X-12,G-5],[X-14,G-5],[X-10,G-5]);for(let i=0;i<5;i++){const a=-PI/2+i*PI*2/5;S.limb([X+12,G-5],[X+12+cos(a)*3.6,G-5+sin(a)*3],2,1,C.gold)}
    const o=[];for(let i=0;i<3;i++){const t=(K.f/6+i/3)%1;o.push([X+sin(t*7+i*2)*5,G-70-t*7,t<.5?'#ffc93e':'#e88a3c'])}air(S,o);
  }];

  // ---- a campfire with marshmallows on the go
  FR.campfire=6;TOY.campfire='pop';GLOW.campfire={c:['#ffb04a','#ffa040'],y:18,r:46};
  art.campfire=[74,60,(S,X,G,room,K)=>{
    const{C,WHITE}=K,f=K.f;
    for(const[a,b]of[[-20,-9],[-10,-12],[10,-12],[20,-9]])S.blob([[X+a,G+b,5.5,4,ROCK]],1);
    // embers, crossed logs with cut ends, the flames between them
    S.blob([[X,G-7,16,4,['#7c2430','#c4401a','#ff8a2a','#ffc93e']]],0,(x,y,t)=>rnd(x,y,f%3)>.6?'#ffc93e':null);
    S.limb([X-15,G-8],[X+8,G-17],6,5,C.bark,1).limb([X+15,G-8],[X-8,G-17],6,5,C.bark,1);
    flame(S,X-8,G-9,10,18,f,6,2.2);flame(S,X+8,G-9,10,16,f,6,4.1);flame(S,X,G-8,17,34,f,6,0);
    S.limb([X-19,G-5],[X+12,G-9],6,6,C.bark,1).limb([X+19,G-5],[X-3,G-7],6,6,C.bark,1);
    for(const s of[-1,1]){const x=X+s*19;S.blob([[x,G-5,3.4,3.4,['#a8683a','#d39a5e','#f0c890','#fff0d0']]],1);dots(S,'#a8683a',[x,G-5],[x-1,G-6],[x+1,G-4])}
    dots(S,C.bark[0],[X-10,G-6],[X-9,G-6],[X-8,G-6],[X+3,G-8],[X+4,G-8],[X+8,G-5],[X+9,G-5]);
    for(const[a,b,w]of[[-25,-4,5],[-14,-2,6],[-2,-1.5,6.5],[11,-2,6],[24,-4,5]])S.blob([[X+a,G+b-1,w,3.8,(a&1)?C.stone:ROCK]],1);
    // two sticks with marshmallows: one white, one toasted
    S.limb([X-32,G-3],[X-13,G-28],1.6,1.4,C.wood,1);S.limb([X-15,G-26],[X-11,G-31],5,5,WHITE,1);S.limb([X+32,G-3],[X+14,G-25],1.6,1.4,C.wood,1);S.limb([X+16,G-23],[X+12,G-28],5,5,['#a8683a','#e0b070','#fbe2b4','#fff6e0'],1);
    const o=[];for(let i=0;i<6;i++){const t=(f/6+i/6)%1;o.push([X+sin(t*6+i*2.4)*(5+i),G-38-t*17,t<.4?'#fff4bc':t<.75?'#ffb52e':'#e0641e'])}air(S,o);
  }];

  // ---- a street lamp on a snowy evening
  FR.streetlamp=6;GLOW.streetlamp={c:'#ffe6a6',y:78,r:34};TOY.streetlamp='zap';
  art.streetlamp=[60,102,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,L=['#e0a02e','#ffd25e','#fff0b0','#ffffff'];
    // plinth, fluted foot, post with rings
    S.part(box(X-9,G-4,19,4,IRON),1).part(box(X-6,G-9,13,5,IRON),1);poly(S,[[X-5,G-9],[X-2,G-24],[X+3,G-24],[X+6,G-9]],(x,y)=>IRON[x<X-1?3:x<X+2?2:1],1);
    S.limb([X,G-22],[X,G-66],3.4,3,IRON,1);for(const y of[-24,-46,-66])S.part(box(X-3,G+y,7,3,IRON),1);
    // the cross arm with curls, a basket of flowers and a sign with a star
    S.limb([X-17,G-56],[X+17,G-56],2.2,2.2,IRON,1).limb([X-11,G-56],[X-2,G-48],1.4,1.4,IRON,1).limb([X+11,G-56],[X+2,G-48],1.4,1.4,IRON,1);for(const s of[-1,1])S.blob([[X+s*18,G-56,1.8,1.8,C.gold]],1);
    S.limb([X-14,G-55],[X-18,G-46],1,1,IRON).limb([X-14,G-55],[X-9,G-46],1,1,IRON);S.blob([[X-14,G-43,6.5,4.5,C.bark]],1);leafy(S,[[X-14,G-46,7.5,3,LEAF]]);leafy(S,[[X-19,G-41,2.4,4,LEAF],[X-9,G-40,2.2,4,LEAF]]);for(const[a,b,r]of[[-18,-47,ROSE],[-14,-48,C.gold],[-10,-47,ROSE],[-20,-42,C.gold],[-9,-41,ROSE],[-15,-45,MINT]])S.blob([[X+a,G+b,1.8,1.8,r]],1);
    S.limb([X+10,G-55],[X+10,G-51],1,1,IRON).limb([X+17,G-55],[X+17,G-51],1,1,IRON);S.part(box(X+7,G-51,14,10,C.blue),1);S.part([[0,-3],[-1,-1],[0,-2],[1,-1],[-3,-1],[-2,-1],[2,-1],[3,-1],[0,-1],[-1,0],[0,0],[1,0],[-2,2],[-1,1],[1,1],[2,2],[-2,1],[2,1]].map(([a,b])=>[X+13+a,G-45+b,'#ffd25e']));
    // the lantern: glass wider at the top, a bright bulb, a hat of iron with snow on it
    S.part(box(X-5,G-70,11,3,IRON),1);
    poly(S,[[X-6,G-70],[X-10,G-86],[X+11,G-86],[X+7,G-70]],(x,y)=>{const d=Math.hypot(x-X,(y-G+78)*.8);return d<3.2?'#ffffff':d<5.6?L[2]:x<X-6?L[2]:x>X+6?L[0]:L[1]},1);S.limb([X-4,G-71],[X-5,G-86],1,1,[IRON[1],IRON[1],IRON[1],IRON[2]]).limb([X+4,G-71],[X+5,G-86],1,1,[IRON[1],IRON[1],IRON[1],IRON[2]]);
    poly(S,[[X-13,G-86],[X-5,G-94],[X+6,G-94],[X+14,G-86]],(x,y)=>IRON[x<X-4?3:x<X+4?2:1],1);S.blob([[X-3,G-93,8,3,C.snow],[X+5,G-91,6,2.4,C.snow]],1).blob([[X,G-96,1.8,2,C.gold]],1);S.blob([[X-6,G-9,5,2,C.snow],[X+7,G-4,5,2,C.snow],[X-10,G-4,4,1.8,C.snow]],1);
    // snow falling through the light
    const o=[];for(let i=0;i<9;i++){const t=(f/6+rnd(i,1))%1,x=X-26+i*6.5+sin(t*6+i)*2,y=G-92+((t+i*.31)%1)*84,big=i%3===0;o.push([x,y,'#ffffff']);if(big)o.push([x-1,y,'#dceefc'],[x+1,y,'#dceefc'],[x,y-1,'#dceefc'],[x,y+1,'#dceefc'])}air(S,o);
  }];

  // ---- a sleeping moon on a cloud
  FR.moonlamp=6;TOY.moonlamp='sparkle';GLOW.moonlamp={c:'#fff0b0',y:42,r:42};
  art.moonlamp=[72,82,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,M=['#e0a84a','#ffd674','#fff0b4','#ffffff'],cy=G-39,nod=f>2&&f<5?1:0;
    S.limb([X-4,G-8],[X-4,G-22],3,3,C.gold,1);
    // the crescent, lit softly from inside, with a few round craters
    fill(S,X-28,cy-25,X+24,cy+25,(x,y)=>{const a=Math.hypot(x-X+2,y-cy),b=Math.hypot(x-X-9,y-cy+5);if(a>23.5||b<18.5)return null;for(const[p,q,r]of[[-19,-9,2.6],[-9,16,2.2],[8,17,1.8],[-22,1,1.6]]){const d=Math.hypot(x-X-p,y-cy-q);if(d<r)return x+y<X+p+cy+q-1?M[0]:M[1]}
      const l=(-(x-X+2)*.55-(y-cy)*.7)/23;return a>22||l<-.45?M[l<-.2?0:1]:b<20||l>.62?M[3]:l>.05?M[2]:((x+y)&1)&&l>-.15?M[2]:M[1]},1);
    // asleep: a closed eye, a rosy cheek, a small smile, a nose on the inner curve
    dots(S,'#8a4a2c',[X-20,cy],[X-19,cy+1],[X-18,cy+2],[X-17,cy+2],[X-16,cy+2],[X-15,cy+1],[X-14,cy],[X-14,cy+9],[X-13,cy+10],[X-12,cy+11],[X-11,cy+11],[X-10,cy+10]);S.blob([[X-19,cy+7,2.6,1.8,ROSE]]);S.blob([[X-8,cy+4,2.6,2,[M[1],M[2],M[3],M[3]]]],1);
    // a striped nightcap over the top horn, its tail hanging down
    S.limb([X-13,cy-17],[X+1,cy-27],15,8,C.blue,1).limb([X+1,cy-27],[X+14,cy-24],8,5,C.blue,1).limb([X+14,cy-24],[X+19,cy-13+nod],5,3,C.blue,1);dots(S,'#ffd25e',[X-8,cy-24],[X-7,cy-20],[X-2,cy-26],[X+4,cy-28],[X+2,cy-24],[X+10,cy-26],[X+16,cy-20]);
    S.limb([X-21,cy-16],[X-7,cy-11],4.4,4.4,C.snow,1);S.blob([[X+19,cy-9+nod,3.6,3.6,C.snow]],1);
    // little stars on threads
    for(const[a,l,r]of[[7,19,0],[13,30,1]]){const y0=cy-20,sw=R(sin(f/6*2*PI+r)*1);S.part(Array.from({length:l},(_,j)=>[X+a+(j>l*.6?sw:0),y0+j-2,'#fff0b4']));const x=X+a+sw,y=y0+l+1;S.part([[0,-3],[-1,-2],[0,-2],[1,-2],[-3,-1],[-2,-1],[-1,-1],[0,-1],[1,-1],[2,-1],[3,-1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[-2,1],[-1,1],[1,1],[2,1],[-3,2],[3,2]].map(([p,q])=>[x+p,y+q,p<0&&q<1?'#ffffff':'#ffd674']),1)}
    // the cloud it rests on
    S.blob([[X-18,G-7,11,7,C.snow],[X-4,G-10,13,9,C.snow,2],[X+13,G-8,12,7.5,C.snow,1],[X-2,G-4,26,4.5,C.snow]],1);
    // z z z and twinkles
    const z=(x,y,n,c)=>air(S,Array.from({length:n},(_,i)=>[[x+i,y,c],[x+n-1-i,y+i,c],[x+i,y+n-1,c]]).flat());z(X+22,cy-22-(f>>1),4,'#ffffff');if(f>1)z(X+28,cy-30-(f>>1),3,'#c2d6f6');
    for(const[i,a,b]of[[0,-31,-14],[2,27,12],[4,-27,-60+30]]){const n=(f+i)%6;if(n<4)twinkle(S,X+a,cy+b,n===1||n===2?1:0)}
  }];

  // ---- a tall tank where jellyfish drift
  FR.jellylamp=6;TOY.jellylamp='splash';GLOW.jellylamp={c:['#7fe4ff','#ff9ad6','#b8a0ff'],y:42,r:36};
  art.jellylamp=[48,88,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,p=f/6*2*PI;
    // foot and lid of dark metal with lights on
    S.part(box(X-17,G-5,35,5,STEEL),1).part(box(X-15,G-13,31,8,INK),1);for(let i=0;i<4;i++)S.part([[X-9+i*6,G-9,['#ff6a9a','#ffd25e','#7fe4ff','#8fe0c4'][(i+f)%4]],[X-8+i*6,G-9,'#ffffff']]);
    // the water: darker up high, bright from below, slow light in it
    fill(S,X-14,G-76,X+14,G-14,(x,y)=>{const i=x-X,t=(y-G+76)/62,w=t+sin(x*.35+p)*.035+(((x+y)&1)?.03:0);if(i<-12.5)return'#d6f6ff';if(i>12.5)return'#123a72';return w<.2?'#142a66':w<.42?'#1a3f86':w<.64?'#2059a4':w<.84?'#2c7cc4':'#46a6de'},1);
    for(const[a,h]of[[-9,10],[-6,6],[6,8],[10,12]])S.part(Array.from({length:h},(_,j)=>[X+a+R(sin(j*.6+p)*.8),G-15-j,j<h*.5?'#1f6a5c':'#46a87a']));S.blob([[X,G-15,9,2.6,['#c09a62','#e2c188','#f6dfae','#fff4d6']]]);S.blob([[X+3,G-17,2.4,2,ROSE]]);
    // a jellyfish: the bell opens and closes, frilled arms and thin threads trail behind it
    const jelly=(x,y,r,ph,c)=>{const q=sin(p+ph),w=r*(1+q*.13),h=r*(.95-q*.13);
      for(let k=0;k<5;k++){const a=(k-2)/2*w*.72,l=r*(k%2?2.1:1.6);S.part(Array.from({length:R(l)},(_,j)=>[x+a*(1-j/l*.25)+sin(j*.55-p+ph+k)*(.4+j*.13),y+1+j,k%2?c[1]:j%3?c[2]:c[3]]))}
      S.part(Array.from({length:R(r*1.3)},(_,j)=>[0,1].map(i=>[x-.5+i+sin(j*.8-p+ph)*1.2,y+1+j,c[3-i]])).flat());
      fill(S,x-w-1,y-h-1,x+w+1,y+2,(a,b)=>{const u=(a-x)/w,v=(b-y)/h;if(v>0)return abs(u)<=1&&b<=y+1.2&&((a+100)%3)?c[1]:null;const d=u*u+v*v;return d>1?null:d>.74?c[3]:u<-.15&&v<-.35&&d<.5?'#ffffff':(u+.05)**2+(v+.42)**2<.07?c[0]:c[2]})};
    jelly(X-2,G-54+sin(p)*2.4,8,0,['#b83a86','#e86cb0','#ff9ed2','#ffe0f2']);jelly(X+6,G-29+sin(p+2.4)*2,4.6,2.2,['#5a4ac0','#8a7ce8','#b8b0ff','#ecebff']);jelly(X-8,G-29+sin(p+4)*1.8,3.2,4,['#1f8aa0','#4fd0dc','#a0f4f4','#ffffff']);
    // bubbles, and light down the glass
    for(let i=0;i<5;i++){const t=(f/6+i*.23)%1;S.part([[X-10+i*5+sin(t*6+i),G-18-t*54,'#d6f6ff']])}
    for(let j=0;j<44;j++)if(j%20<15)S.part([[X-11,G-68+j,'#bfeaff']]);
    S.part(box(X-16,G-80,33,5,STEEL),1).part(box(X-7,G-83,15,3,INK),1);
  }];

  // ---- five golden arms, five candles
  FR.candelabra=6;TOY.candelabra='bell';GLOW.candelabra={c:'#ffe0a0',y:58,r:42};
  art.candelabra=[74,92,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,A=C.gold,f=K.f,WAX=['#d9b58e','#f6ddb8','#fff6e4','#ffffff'];
    // foot: a wide dish, then a ball with red stones, the twisted stem
    S.blob([[X,G-3,17,4,A]],1).blob([[X,G-7,11,3.6,A]],1).blob([[X,G-13,5.5,5.5,A]],1);for(const a of[-3,0,3])S.part([[X+a,G-13,C.red[2]],[X+a,G-14,C.red[3]]]);
    S.limb([X,G-17],[X,G-60],3.4,3,A,1);for(let y=G-44;y<G-18;y+=4)S.part([[X-1,y+1,A[0]],[X,y,A[0]],[X+1,y-1,A[0]]]);for(const[y,r]of[[-22,3.4],[-34,4.4],[-47,3.6]])S.blob([[X,G+y,r,r*.8,A]],1);
    // the arms: long curves with a curl of leaf where they leave the stem
    const cup=(x,y,h,ph)=>{S.blob([[x,y,5,2.4,A]],1);S.part(box(x-2,y-h,5,h,WAX),1);S.part([[x-2,y-h+1],[x-2,y-h+2],[x+2,y-h+1]].map(([a,b])=>[a,b,'#ffffff']));S.part([[x+2,y-h+2,WAX[1]],[x+2,y-h+3,WAX[1]],[x+3,y-h+4,WAX[1]]]);S.part([[x,y-h-1,INK[1]]]);flame(S,x,y-h-1,5.4,10,f,6,ph)};
    for(const s of[-1,1]){for(const[r,y0,up]of[[27,-34,22],[14,-47,14]]){tube(S,Array.from({length:15},(_,i)=>{const t=i/14*PI/2;return[X+s*r*sin(t),G+y0+7*sin(t*2)*.9-up*(1-cos(t))]}),2.8,A)}
      tube(S,Array.from({length:11},(_,i)=>{const t=i/10*4.4,r=5*(1-i/14);return[X+s*(8+cos(t)*r),G-28+sin(t)*r]}),1.6,A);
      // drops of crystal, swaying
      for(const[a,y,p]of[[20,-39,0],[10,-41,2]]){const d=R(sin(f/6*2*PI+p));S.part([[X+s*a,G+y,A[1]],[X+s*a,G+y+1,A[1]]]);S.part([[0,0,3],[-1,1,3],[0,1,2],[1,1,1],[-1,2,2],[0,2,2],[1,2,1],[0,3,1]].map(([i,j,k])=>[X+s*a+i+d,G+y+2+j,C.blue[k]]),1)}}
    cup(X-27,G-57,10,1);cup(X+27,G-57,10,3.6);cup(X-14,G-62,11,5);cup(X+14,G-62,11,2.4);cup(X,G-62,14,0);
  }];

  // ---- a mirror ball with its own dance floor lights
  FR.discoball=6;TOY.discoball='music';GLOW.discoball={c:['#ff7fc8','#7fe4ff','#ffe066','#a8ff9a','#b8a0ff'],y:54,r:50};
  art.discoball=[84,96,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,cx=X,cy=G-57,r=19,POP=[['#c4307a','#ff5fae','#ffa6d4','#ffffff'],['#1f7fb8','#45c4ff','#a8ecff','#ffffff'],['#c88a10','#ffcf3e','#fff0a0','#ffffff'],['#2f9a4a','#6fe07a','#c4ffc0','#ffffff'],['#6a48c8','#9c7cff','#d4c4ff','#ffffff']];
    // the stand: a curved arm over the ball from a box with a speaker
    tube(S,[[X-27,G-12],...Array.from({length:21},(_,i)=>{const t=PI*1.02-i/20*PI*.52;return[cx+cos(t)*29,cy+3-sin(t)*32]})],3.6,STEEL);S.limb([X,cy-29],[X,cy-r],1.6,1.6,STEEL,1).blob([[X,cy-r-2,3,2,STEEL]],1);
    S.part(box(X-34,G-15,69,14,INK),1);S.part(box(X-34,G-15,69,2,STEEL));S.blob([[X,G-7,6,5.4,STEEL]],1).blob([[X,G-7,4,3.6,['#0b0a12','#14121c','#221e2c','#3a3548']]]);
    // the coloured lamps along the box, taking turns
    for(let i=0;i<4;i++){const x=X+[-26,-15,15,26][i],on=(i+f)%2===0,c=POP[(i+(f>>1))%5];S.blob([[x,G-7,4,4,on?[c[1],c[2],'#ffffff','#ffffff']:['#2b2547','#3a3548','#483e70','#5d566e']]],1)}
    // the ball: rows of little mirrors turning, each catching a different light
    fill(S,cx-r,cy-r,cx+r,cy+r,(x,y)=>{const u=(x-cx)/r,v=(y-cy)/r,d=u*u+v*v;if(d>1)return null;const la=Math.asin(v),lo=Math.asin(Math.max(-1,Math.min(1,u/Math.max(.05,cos(la)))))+f/6*(PI*2/18),row=F((la/PI+.5)*13),n=18,co=F(lo/(PI*2)*n+40),fr=(la/PI+.5)*13%1,fc=((lo/(PI*2)*n+40)%1);
      const l=-.55*u-.7*v,edge=fr*r/4.1<.75||fc*r*cos(la)/3<.55;const h=rnd(co%n,row,17),c=h>.52?POP[F(h*50)%5]:['#5a6690','#8f9cc4','#c4d0ee','#ffffff'],k=l>.5?3:l>.08?2:l>-.42?1:0;if(edge&&d<.93)return l>.2?'#8f9cc4':'#3a4170';return c[Math.max(0,Math.min(3,k+(rnd(co%n,row+f*3,5)>.86?1:0)))]},1);
    twinkle(S,cx-7,cy-9,f%3===0?2:1,'#d4f4ff');if(f%2)twinkle(S,cx+8,cy+3,1,'#ffd4ec');
    // spots of light sailing round the room
    const o=[];for(let i=0;i<12;i++){const a=(i+f/6)/12*2*PI,R1=i%2?37:31,x=cx+cos(a)*R1,y=cy+2+sin(a)*R1*.92,c=POP[i%5];if(y>G-20)continue;o.push([x,y,c[2]],[x+1,y,c[2]],[x,y+1,c[1]],[x+1,y+1,c[1]])}air(S,o);
  }];

  // ---- a lighthouse on its rock, the beam going round
  FR.lighthouse=6;TOY.lighthouse='bell';GLOW.lighthouse={c:'#fff0b0',y:82,r:36};
  art.lighthouse=[104,108,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,f=K.f,p=f/6*2*PI,ly=G-81,RED=['#8c1a2a','#c92a34','#f04a44','#ff9a80'];
    // rock and the sea round it
    S.blob([[X-14,G-9,14,7,ROCK],[X+12,G-9,16,7,ROCK],[X,G-14,17,8,ROCK,2]],1,(x,y,t)=>rnd(x>>1,y,9)>.85?ROCK[Math.max(0,t-1)]:null);
    // the tower, narrower as it climbs, in red and white
    const w=y=>7+(y-(G-74))/60*5.5;
    fill(S,X-14,G-74,X+14,G-14,(x,y)=>{const a=w(y),u=(x-X)/a;if(abs(u)>1)return null;const b=F((y-G+74)/12),r=b%2?WHITE:RED,q=u<-.6?3:u<.2?2:u<.7?1:0;return(y-G+74)%12===11?r[Math.max(0,q-1)]:r[q]},1);
    for(const[a,y]of[[-2,-54],[3,-40]])S.part(box(X+a-2,G+y-3,4,6,['#e0a02e','#ffd25e','#fff0b0','#ffffff']),1);
    fill(S,X-5,G-27,X+5,G-14,(x,y)=>{const i=x-X,j=y-G+27;return j<5&&i*i+(j-5)**2>26?null:abs(i)>4||j<5&&i*i+(j-5)**2>16?C.wood[2]:i===0?C.blue[0]:C.blue[i<0?2:1]},1);dots(S,'#ffd25e',[X+2,G-19]);
    S.part(box(X-6,G-14,13,2,C.stone),1).part(box(X-8,G-12,17,2,C.stone),1);
    // a cottage at its side with a red roof
    S.part(box(X+14,G-24,16,12,WHITE),1).part(box(X+20,G-20,5,5,['#e0a02e','#ffd25e','#fff0b0','#ffffff']),1);poly(S,[[X+12,G-23],[X+17,G-31],[X+28,G-31],[X+33,G-23]],(x,y)=>(y-G+40)%3===0?RED[1]:RED[x<X+20?3:2],1);S.part(box(X+25,G-36,4,6,C.stone),1);
    // the gallery, the lamp room and its dome
    S.part(box(X-11,G-76,23,3,C.stone),1);for(let i=0;i<6;i++)S.part([0,1,2,3].map(j=>[X-10+i*4,G-80+j,INK[2]]));S.part(Array.from({length:21},(_,i)=>[X-10+i,G-80,INK[2]]));
    const front=f===2,back=f===5;S.part(box(X-6,G-89,13,13,back?['#a8701c','#d08a2c','#e8b04a','#ffd25e']:['#e0a02e','#ffd25e','#fff0b0','#ffffff']),1);S.blob([[X,ly-1,front?5.5:3.4,front?5.5:4,['#fff0b0','#ffffff','#ffffff','#ffffff']]]);S.part([0,1,2,3,4,5,6,7,8,9,10,11,12].flatMap(j=>[[X-3,G-89+j,INK[2]],[X+3,G-89+j,INK[2]]]));
    S.blob([[X,G-90,9,6.5,RED]],1,(x,y)=>y>G-89?RED[0]:null);S.limb([X,G-96],[X,G-101],1.6,1.6,C.gold,1).blob([[X,G-98,2,2,C.gold]],1);
    // the beam: out to the left, round the front, out to the right, away behind
    const o=[],beam=(s,l,h)=>{for(let i=0;i<l;i++){const a=1.5+i/l*h;for(let j=-Math.ceil(a);j<=a;j++){const x=X+s*(8+i),y=ly-1+j;if(abs(j)>a)continue;const e=abs(j)/a,k=i/l;if(k>.55?((x+y)&1)||(k>.8&&x%2):e>.55&&((x+y)&1))continue;o.push([x,y,e<.4&&k<.6?'#ffffff':'#fff0b0'])}}};
    if(f===0||f===4)beam(f?1:-1,42,8);if(f===1||f===3)beam(f===1?-1:1,24,11);if(f===0||f===4)beam(f?-1:1,10,2);air(S,o);if(front){twinkle(S,X,ly-1,2,'#fff0b0');for(const[a,b]of[[-11,-9],[11,-9],[-12,7],[12,7],[-15,0],[15,0]])air(S,[[X+a,ly-1+b,'#fff0b0'],[X+a*1.2,ly-1+b*1.2,'#ffe08a']])}
    // waves and spray, a gull going by
    for(const[y0,s,r,q]of[[G-9,1,1,0],[G-6,-1,2,5]])fill(S,X-38,y0,X+38,G-1,(x,y)=>{const u=(x-X)/38;if(abs(u)>1-(((y-G+8)/9)**2)*.12)return null;const m=((x-X+240+s*f*2+q)%12)/12,t=y0+2.4-sin(m*PI)*2.6,j=y-t;return j<0?null:j<1.3?'#ffffff':j<2.6?SEA[3]:SEA[r]},1);
    const gx=X-34+f,gy=G-54-R(sin(p)*2),up=f%2;air(S,[[gx,gy,'#ffffff'],[gx+1,gy,'#ffffff'],[gx+2,gy,'#ffa636'],[gx-1,gy-(up?1:0),'#ffffff'],[gx-2,gy-(up?2:-1),'#ffffff'],[gx-3,gy-(up?2:-1),'#c4d2ec'],[gx+1,gy-(up?1:-1),'#e6eefb'],[gx+2,gy-(up?2:-1),'#c4d2ec']]);
  }];

  // ---- a star projector: a brass and midnight-blue machine that fills the air with planets
  FR.starprojector=6;TOY.starprojector='sparkle';GLOW.starprojector={c:['#a8c4ff','#c8b0ff','#a8f0ff'],y:58,r:54};
  art.starprojector=[112,108,(S,X,G,room,K)=>{
    const{box,C}=K,A=C.gold,f=K.f,p=f/6*2*PI,cy=G-33;
    // the light it throws: a fan of dithered blue
    const fan=[];for(let y=G-103;y<cy-9;y++){const a=(cy-y)*.72;for(let x=F(X-a);x<=X+a;x++){const e=abs(x-X)/a,h=(cy-y)/70;if(e>.94&&(x+y)%2===0&&h<.8||h<.3&&(x+y)%2===0&&e<.8||h<.5&&(x+y*2)%5===0||h<.95&&rnd(x,y,3)>.965)fan.push([x,y,h<.3?'#a8c4ff':h<.6?'#7a96d8':'#8a86c8'])}}
    // three legs of brass, a shelf with a book of stars, the cradle
    for(const a of[-17,17])S.limb([X,G-17],[X+a,G-2],3,2.6,A,1);S.limb([X,G-15],[X,G-2],3,2.6,A,1);for(const a of[-17,0,17])S.blob([[X+a,G-2,2.6,1.8,C.wood]],1);
    S.blob([[X,G-17,9,3.4,A]],1);tube(S,Array.from({length:17},(_,i)=>{const t=PI*(.04+i/16*.92);return[X+cos(t)*17,cy+sin(t)*16]}),3,A);for(const s of[-1,1])S.blob([[X+s*17,cy,3.4,3.4,A]],1);
    // the ball: midnight blue, a brass belt, pinholes that shine as it turns
    S.blob([[X,cy,13.5,13.5,NAVY]],1);fill(S,X-13,cy-13,X+13,cy+13,(x,y)=>{const u=(x-X)/13.5,v=(y-cy)/13.5;if(u*u+v*v>.96)return null;const b=y-cy-(u*u-1)*-2;return abs(b)<1.6?A[u<-.4?3:u<.3?2:1]:null});
    for(let i=0;i<14;i++){const la=(rnd(i,2,31)-.5)*2.2,lo=F(rnd(i,3,31)*7)/7*2*PI+f/6*(PI*2/7),x=X+sin(lo)*cos(la)*12,y=cy+sin(la)*12;if(cos(lo)<.15||abs(y-cy-1.5)<2.6)continue;S.part([[x,y,'#ffffff'],[x+1,y,'#a8ecff'],[x,y+1,'#a8ecff']])}
    S.blob([[X,cy-14,4.4,2.4,A]],1).blob([[X,cy-15.5,2.6,1.6,['#8fd0ff','#c8ecff','#ffffff','#ffffff']]],1);
    S.part(box(X-24,G-6,9,6,C.red),1).part([[X-21,G-4,A[2]],[X-20,G-3,A[2]],[X-22,G-3,A[2]],[X-21,G-3,A[3]]]);
    air(S,fan,1);
    // what it shows: a ringed planet, a moon, a small green world, a comet, each on its round
    const orb=(a,rx,ry)=>[X+cos(a)*rx,G-77+sin(a)*ry],planet=(x,y,r,c,paint)=>S.blob([[x,y,r,r,c]],1,paint);
    const[sx,sy]=[X+1,G-80];planet(sx,sy,9.5,['#c4602a','#f0a03e','#ffd07a','#fff2c0'],(x,y,t)=>(R(y-sy)+20)%5===0?['#a84a24','#d9802e','#f0b05a','#ffe09a'][t]:null);
    fill(S,sx-18,sy-7,sx+18,sy+7,(x,y)=>{const u=(x-sx)/17,v=(y-sy-(x-sx)*-.16)/5,d=u*u+v*v;if(d>1||d<.5)return null;if(v<0&&Math.hypot(x-sx,y-sy)<9.6)return null;return d>.88||d<.6?'#b8a0ff':'#ecebff'},1);
    {const[x,y]=orb(PI*.9+sin(p)*.12,38,16);planet(x,y,5.6,NAVY.map((_,i)=>['#1f7a8a','#3fb4b8','#8fe8d8','#e0fff4'][i]),(a,b,t)=>rnd(a>>1,b>>1,41)>.66?['#2f7a50','#54ab68','#9adf95','#dcffd0'][t]:null)}
    {const[x,y]=orb(-PI*.12+sin(p+1)*.12,40,18);planet(x,y,5,['#8f9cc4','#c4d0ee','#eef2ff','#ffffff']);S.part([[x-1,y+1,'#a3b2d6'],[x+2,y-1,'#a3b2d6'],[x,y-2,'#c4d0ee']])}
    {const[x,y]=orb(PI*.42+sin(p+3)*.1,44,14);planet(x,y,3.4,LILAC)}
    // a constellation, and stars that wink in turn
    const T=[[-46,-98],[-36,-91],[-27,-96],[-18,-101]],o=[];for(let i=0;i<3;i++){const[a,b]=T[i],[c,d]=T[i+1];for(let k=1;k<6;k++)if(k%2)o.push([X+a+(c-a)*k/6,G+b+(d-b)*k/6,'#8fb0e6'])}air(S,o);
    T.forEach(([a,b],i)=>twinkle(S,X+a,G+b,(f+i)%6<2?1:0,'#c8ecff'));
    [[28,-100],[44,-95],[-49,-78],[-24,-64],[26,-58],[49,-70],[18,-97],[-40,-60]].forEach(([a,b],i)=>{const n=(f+i*2)%6;if(n<5)twinkle(S,X+a,G+b,n===2?2:n===1||n===3?1:0,i%2?'#ffe89a':'#c8b0ff')});
    {const x=X+20+f*5,y=G-104+f*1.6+2;air(S,Array.from({length:11},(_,i)=>[x-i*1.4,y-i*.45,i<2?'#ffffff':i<5?'#c8ecff':(i&1)?'#8fb0e6':null]))}
  }];
}
