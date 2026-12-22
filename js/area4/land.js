'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Area 4: the school at night. A long three-storey junior high after dark, moonlight on the snow, two or three rooms
// still lit, and the clock in the middle gable. Everything behind the fighters stays dark and quiet, so pale things stand out.
LANDS[4]=function({g,p,rand,W,H,G}){
  const box=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,typeof c==='function'?c(i,j):c)};
  // the sky, deep blue-teal and lighter towards the ground
  const sky=['#081a33','#0a213d','#0d2b48','#113853','#16475f','#1e586b','#2a6c78','#3b8286'];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=y/66*7,i=Math.floor(b);g[y][x]=sky[Math.min(7,i+((b-i)>.72&&(x+y)%2?1:0))]}
  for(let i=0;i<46;i++){const x=rand(i)*W,y=rand(i,1)*40;p(x,y,i%5?'#4f86a0':'#e8f8ff');if(i%15===0){p(x-1,y,'#6aa5b8');p(x+1,y,'#6aa5b8');p(x,y-1,'#6aa5b8');p(x,y+1,'#6aa5b8')}}
  // the moon, nearly full, with a soft ring and three grey seas
  const mx=139,my=17,seas=[[-3,-2,2.6],[2,3,2],[3,-4,1.4]];
  for(let j=-16;j<=16;j++)for(let i=-16;i<=16;i++){const d=Math.hypot(i,j),shade=Math.hypot(i-3.2,j-2.4);
    if(d<=9.3){let c=shade>9.6?'#ffffff':d>8.4&&i+j>0?'#c9d6c8':'#fbf6dc';for(const[a,b,r]of seas)if(Math.hypot(i-a,j-b)<r)c='#dfe0c6';p(mx+i,my+j,c)}
    else if(d<=12.4&&(i+j)%2===0)p(mx+i,my+j,'#3f7f8e');else if(d<=15.6&&(i+j*2)%4===0)p(mx+i,my+j,'#1f5268')}
  // thin clouds: one crosses the foot of the moon
  const cloud=(x,y,l,c,e)=>{for(let i=0;i<l;i++){const u=i/l,h=Math.sin(u*Math.PI)*1.5+(Math.sin(i*.6)>.5?.6:0);for(let j=-Math.floor(h);j<=Math.min(1,h);j++)p(x+i,y+j,j<0?e:c);if(h<.5&&i%2)p(x+i,y,c)}};
  cloud(112,24,44,'#2b6176','#5e97a2');cloud(150,9,34,'#1b4a62','#356f82');cloud(16,30,40,'#1b4a62','#2f697c');cloud(52,14,24,'#123a55','#1f5268');
  // far hills, with the lights of the town under them
  for(let x=0;x<W;x++){const h=8+Math.sin(x/23+1)*4+Math.sin(x/9)*1.6,y0=58-Math.round(h);for(let y=y0;y<G;y++)p(x,y,y<y0+2&&x%3?'#4d8790':y<y0+1?'#4d8790':'#1a4a60')}

  // ---- the school. Three floors of 12, a flat roof with a railing, a gable in the middle with the clock
  const L=14,R=187,T=55,wall=['#1c3a55','#274b68','#32597a','#41708c'],glass=['#0f2540','#163150','#2a5272'],warm=['#c47a2c','#ffc45c','#ffe49a','#fff6cf'],mid=90,TW=13;
  // railing, a water tank and a stair hut on the roof, all snowed on
  for(let x=L+2;x<R-1;x++){p(x,T-5,'#2f5f74');if((x-L)%5===2)for(let j=1;j<5;j++)p(x,T-j,'#264f66')}
  box(156,T-11,15,10,(i,j)=>j===0?'#cfe6f2':i<3?'#3b667e':i>11?'#1c3a55':'#2b5068');box(155,T-12,17,1,'#f2fbff');box(158,T-1,2,1,'#1c3a55');box(167,T-1,2,1,'#1c3a55');
  box(28,T-9,17,9,(i,j)=>i<2?'#3b667e':'#274b68');box(27,T-10,19,1,'#f2fbff');box(28,T-9,17,1,'#a9cbe0');box(36,T-6,5,6,'#142c47');
  // the wall
  box(L,T,R-L,G-T,(i,j)=>j===0?'#4a7c94':i<1?wall[3]:wall[1]);
  box(L-2,T-1,R-L+4,2,(i,j)=>j?'#a9cbe0':'#f2fbff');for(let i=0;i<16;i++)box(L+rand(i,40)*(R-L),T+1,3+rand(i,41)*4,1,'#a9cbe0'); // snow hangs over the edge
  // windows: classrooms of four, a pillar between them, a snowy sill under each
  const rooms=[];for(let f=0;f<3;f++){const y=T+3+f*12;let n=0;for(let x=L+3;x<R-16;x+=19){if(x+17>mid-TW&&x<mid+TW+1)continue;rooms.push([x,y,f,n++])}}
  const lit={'0:5':1,'2:2':2,'0:2':3}; // which rooms are still lit
  for(const[x,y,f,n]of rooms){const on=lit[f+':'+n];
    box(x-2,T+1,1,G-T-1,wall[3]);box(x-1,T+1,1,G-T-1,wall[0]);
    for(let i=0;i<4;i++){const X=x+i*4;
      box(X,y,3,6,(a,b)=>on?(b===0?warm[1]:a===0?warm[3]:warm[2]):a+b*.5===2.5&&(i+n+f)%3===0||a+b*.5===3.5&&(i+n+f)%3===0?glass[2]:b<1?'#122a47':glass[1]);
      if(on)for(let a=0;a<3;a++)p(X+a,y+3,'#ffd479')}
    box(x,y+6,15,1,on?'#ffe9c4':'#a9cbe0');box(x,y+7,15,1,wall[0]);
    if(on)for(let i=0;i<15;i++)if(i%2)p(x+i,y+8,'#5f6f78')}
  // the lit rooms: somebody marking late, a curtain left half drawn, and the skeleton in the science room
  const dk='#6b3d22';for(const[x,y,f,n]of rooms){const on=lit[f+':'+n];
    if(on===2){box(x+5,y+3,2,1,dk);box(x+4,y+4,4,2,dk);box(x+5,y+2,2,1,dk);p(x+9,y+5,dk);p(x+10,y+4,dk);p(x+10,y+5,dk)}
    if(on===1){box(x,y,3,6,(a)=>a%2?'#f0a24a':'#ffcf80');box(x+4,y,1,6,'#f0a24a')}
    if(on===3){box(x,y,15,6,(a,b)=>a%4===3?wall[1]:b<1?'#a8642a':'#d08a3c');box(x+4,y,3,3,'#ffffff');p(x+4,y+1,'#3a2030');p(x+6,y+1,'#3a2030');p(x+4,y+2,'#d08a3c');p(x+5,y+3,'#ffffff');box(x+4,y+4,3,1,'#ffffff');p(x+5,y+5,'#ffffff');p(x+3,y+4,'#ffffff');box(x+10,y+4,3,2,'#7a4426');box(x+10,y+2,2,2,'#57a8c6')}}
  // the middle tower: gable, clock, tall stair windows and the entrance
  const gy=38;box(mid-TW,gy,TW*2+1,G-gy,(i,j)=>i<2?'#4a7c94':i>TW*2-2?wall[1]:wall[2]);
  for(let j=0;j<8;j++)for(let i=-j*2-1;i<=j*2+1;i++)p(mid+i,gy-7+j,Math.abs(i)>j*2-2?(i<0?'#ffffff':'#cfe6f2'):wall[2]);
  for(let i=-TW-2;i<=TW+2;i++){p(mid+i,gy,Math.abs(i)>TW-2?(i<0?'#ffffff':'#cfe6f2'):wall[2]);if(Math.abs(i)>TW-1)p(mid+i,gy+1,'#a9cbe0')}
  const cy=gy+7;for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j);if(d<=5.3)p(mid+i,cy+j,d>4.5?'#f4e2a8':'#fff8dc');else if(d<=6.5)p(mid+i,cy+j,i+j<0?'#5d8ea0':'#16314c')}
  for(const[a,b]of[[0,-4],[4,0],[0,4],[-4,0]])p(mid+a,cy+b,'#a8733a');for(const[a,b]of[[0,0],[0,-1],[0,-2],[0,-3],[-1,1],[-2,2]])p(mid+a,cy+b,'#2a2440'); // the hands say half past seven or so
  for(const s of[-1,1]){box(mid+s*5-2,cy+11,5,18,(i,j)=>j%6===5?wall[1]:i===0?glass[2]:glass[1]);box(mid+s*5-2,cy+29,5,1,'#a9cbe0')}
  box(mid-12,G-15,25,2,(i,j)=>j?'#a9cbe0':'#ffffff');box(mid-11,G-13,23,1,wall[0]);box(mid-9,G-12,19,12,(i,j)=>i%5===4||i===0?'#41708c':j<2?'#2a5272':'#142c47');
  box(mid-3,G-12,7,2,(i,j)=>i===1||i===2&&j||i===4&&!j?'#ffffff':'#3fd08a');for(let i=-5;i<=5;i++)if(i%2)p(mid+i,G-9,'#1f6a62'); // the green way-out sign
  for(const s of[-1,1])box(mid+s*11-(s<0?0:1),G-12,2,12,(i)=>i?wall[1]:'#4a7c94');

  // hedges along the foot of the wall, thick with snow
  for(let x=0;x<W;x++){if(Math.abs(x-mid)<13)continue;const h=6+Math.round(Math.sin(x*.55)*.9+Math.sin(x*.21));for(let j=0;j<h;j++)p(x,G-j,j>h-3?(j===h-1?'#e4f3fb':'#a9cbe0'):(x*3+j*5)%7===0?'#2a5a60':'#16384a')}

  // ---- the schoolyard's edges: a flagpole, bare cherry trees, the iron bars
  const line=(x0,y0,x1,y1,w,c)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*1.4);for(let i=0;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u;for(let a=0;a<w;a++)p(x+a,y,a===0&&w>1?c[1]:c[0])}};
  const bark=['#1a1830','#3a3350'],snow=(x,y)=>{p(x,y-1,'#eaf6ff')};
  const tree=(x,y,ang,len,w,seed,d=0)=>{const a=ang*Math.PI/180,x1=x+Math.cos(a)*len,y1=y+Math.sin(a)*len;line(x,y,x1,y1,w,bark);
    if(Math.abs(Math.cos(a))>.45)for(let i=0;i<=len;i++){const u=i/len;if(rand(i+d*9,seed+3)>.28)snow(x+(x1-x)*u,y+(y1-y)*u)}
    if(len<4.5||d>5)return;const n=d<1?3:2;for(let i=0;i<n;i++){const s=n===3?i-1:i?1:-1;tree(x1,y1,ang+s*(24+rand(seed+i,d+50)*20)+(ang<-90?-3:3)*(i-.5),len*(.66+rand(seed+i,d+60)*.16),Math.max(1,w-(d<1?2:1)),seed*2+i+1,d+1)}};
  tree(3,G+1,-80,18,5,3);tree(193,G+1,-101,20,5,7);
  for(const[x,s]of[[4,1],[195,2]])for(let i=-6;i<=6;i++)for(let j=0;j<3;j++)if(j<3-Math.abs(i)*.4)p(x+i,G-j,'#eaf6ff');
  const fx=72;for(let y=24;y<G;y++){p(fx,y,'#8fb4c8');p(fx+1,y,'#2f5a74')}box(fx-1,22,4,2,'#d9c27a');p(fx-1,22,'#ffffff');box(fx-3,G-4,8,4,(i,j)=>j===0?'#eaf6ff':'#2b5068');
  // the snow of the schoolyard, bluish under the moon, with one line of footprints going home
  for(let y=G-2;y<H;y++)for(let x=0;x<W;x++){const e=G-1+Math.round(Math.sin(x/17)*.8);if(y>=e)g[y][x]=y===e?'#ffffff':y<e+9?'#d3e8f0':(x+y)%2&&y<e+11?'#d3e8f0':'#a9c9d8'}
  for(let i=0;i<30;i++)p(rand(i,3)*W,G+3+rand(i,4)*13,i%2?'#f6fdff':'#9bbfd0');
};
