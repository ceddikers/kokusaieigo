'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// area 5: the hot-spring town at dusk. Old wooden inns climb both sides of a narrow valley, thick snow on every roof and lamplight
// behind the paper windows. A red arched bridge crosses the stream in the middle, and the hot water steams.
LANDS[5]=function({g,p,rand,W,H,G}){
  const SKY=['#231a46','#362352','#4f2e5b','#6d3d5c','#8e5058','#ae6951','#c98a54'],SNOW=['#5d5488','#8d82b8','#bfb5de','#eee8fb'];
  const WOOD=['#181129','#241a38','#342545','#4a3450'],HAZE=['#33244f','#432e5a','#573c64','#6b4a6c'],LIT=['#7a4439','#b06f3e','#dc9c4c','#f8cf80'];
  const box=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,typeof c==='function'?c(i,j):c)};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=y/60*6.6,i=Math.floor(b);g[y][x]=SKY[Math.min(6,i+((b-i)>.74&&(x+y)%2?1:0))]}
  for(let i=0;i<26;i++)p(rand(i,41)*W,rand(i,42)*24,i%5?'#6f5f9c':'#efe6ff');
  // a thin moon, already up
  for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)if(i*i+j*j<=34&&(i-3)**2+(j+2)**2>26)p(105+i,15+j,i+j<-3?'#fff8e6':'#e8d6d8');
  // the mountains at the head of the valley: two soft shoulders of snow, a dark wood below them
  const hill=(cx,top,s,lit,dark,cap)=>{for(let x=0;x<W;x++){const y0=top+Math.abs(x-cx)*s+Math.sin(x*.35+cx)*1.2+Math.sin(x*.9)*.7;for(let y=Math.ceil(y0);y<G;y++){const d=y-y0,face=x<cx+Math.sin(y*.5)*2;p(x,y,d<13-Math.abs(x-cx)*.22+Math.sin(x*1.3)*2.4?(face?cap[1]:cap[0]):face?lit:dark)}}};
  hill(124,41,.5,'#4a3468','#3f2c5e',['#7c6ba4','#a592c4']);hill(72,48,.42,'#412d5e','#382653',['#6d5c96','#9180b4']);
  // little houses far up the valley: just their lights and white roofs
  for(const[x,y,w]of[[70,66,7],[79,62,6],[88,67,6],[99,64,7],[108,68,6],[116,64,6]]){box(x,y,w,8,'#2c1f42');box(x-1,y-2,w+2,2,(i,j)=>j?SNOW[1]:SNOW[2]);p(x+2,y+2,LIT[2]);p(x+2,y+3,LIT[1]);if(w>6){p(x+5,y+2,LIT[2]);p(x+5,y+3,LIT[1])}}
  for(let k=0;k<16;k++){const x=62+k*4.6+rand(k,43)*3,h=8+rand(k,44)*5;for(let j=0;j<h;j++){const w=j*.3+(j%4)*.3;for(let i=-w;i<=w;i++)p(x+i,80-h+j,j%4===0&&i<1?'#7d6ca4':'#2a1e42')}}

  // ---- an inn: floors of paper windows behind a balcony, each with its own snowy eave. near = 0 far, 1 close to us
  const inn=(x,w,top,floors,fh,near,seed,o={})=>{
    const D=near?WOOD:HAZE,S=near?SNOW:['#544a7c','#7b70a6','#a499c9','#d2c9ec'],base=o.base||G,ov=near?4:3;
    box(x,top,w,base-top,(i,j)=>D[i<1?3:i>w-3?0:1]);
    for(let f=0;f<floors;f++){
      const y=top+4+f*fh,low=f===floors-1&&near,wh=fh-(near?8:6);
      // the paper windows: some rooms are lit, some are dark, one has somebody in it
      const n=Math.floor((w-4)/(near?8:6)),ww=near?6:4,gap=(w-n*ww)/(n+1);
      for(let i=0;i<n;i++){const X=Math.round(x+gap+i*(ww+gap)),on=rand(i+f*7,seed)>(low?.7:f>1&&near?.45:.3),dim=f>=2||!near;
        box(X,y,ww,wh,(a,b)=>{const bar=near?(a===2&&ww>4)||b===3:a===1;if(!on)return D[bar?0:2];return bar?(f>1&&near?'#5f3638':LIT[0]):LIT[Math.max(0,(b<1||a>ww-2?1:b<wh*.6?3:2)-(dim?1:0))]})}
      if(o.who&&o.who[0]===f){const X=Math.round(x+gap+o.who[1]*(ww+gap));box(X+1,y+wh-4,4,4,D[1]);box(X+2,y+wh-6,2,2,D[1])}
      // the balcony rail under them, and the eave over the floor below
      if(!low){const ry=y+wh-(near?2:1);for(let i=-1;i<=w;i++){p(x+i,ry,D[3]);p(x+i,ry+(near?4:3),D[0]);if((i+seed)%3===0)for(let j=1;j<(near?4:3);j++)p(x+i,ry+j,D[2])}
        const q=near?Math.min(1,Math.max(0,f-(floors-4))):0,ey=y+wh+(near?3:2);for(let i=-ov;i<w+ov;i++){const e=i<-ov+1||i>w+ov-2,t=Math.round(Math.sin(i*.5+seed+f)*.6);if(!e)p(x+i,ey-1+t,S[3-q]);p(x+i,ey+t,i<w*.6?S[2-q]:S[1-q]);p(x+i,ey+1,S[i<w*.6&&!q?1:0]);if(!e)p(x+i,ey+2,D[0])}
        if(near)for(let i=0;i<w;i+=1)if(rand(i,seed+f+3)>.8+q*.08)for(let j=0;j<1+rand(i,seed+f)*2.6;j++)p(x+i,ey+3+j,S[(j?1:2)-q])}
    }
    // the great roof: it sweeps out to its corners under a heavy quilt of snow, with a dark ridge beam along the top
    const rh=o.rh||(near?12:9),cx=x+w/2,rg=w*.24;
    for(let j=0;j<rh;j++){const u=j/(rh-1),half=rg+(w/2+ov+1.5-rg)*Math.pow(u,1.45);for(let i=-half;i<=half;i++){const v=i/half,roll=Math.sin(i*.42+seed);
      const c=j>rh-3?(j>rh-2?D[0]:D[2]):v+u*.4<-.12+roll*.07?S[3]:v+u*.3<.45+roll*.1?S[2]:v<.86?S[1]:S[0];p(cx+i,top-rh+2+j-(j>rh-5&&Math.abs(v)>.93?1:0),c)}}
    for(let i=-rg-1;i<=rg+1;i++){p(cx+i,top-rh+1,D[0]);p(cx+i,top-rh,D[2]);if(Math.abs(i)<rg+.5){p(cx+i,top-rh-1,S[i<rg*.3?3:2]);if(Math.abs(i)<rg-1)p(cx+i,top-rh-2,S[3])}}
    if(near)for(const e of[-1,1]){p(cx+e*(rg+2),top-rh,D[1]);p(cx+e*(rg+2),top-rh-1,D[0])}
    for(let i=-w/2-ov;i<w/2+ov;i++)if(rand(i+99,seed)>.72)for(let j=0;j<1+rand(i+99,seed+1)*3;j++)p(cx+i,top+2+j,S[j<1?3:1]);
  };
  // the far inns first, higher up the valley, then the near ones
  inn(48,20,47,3,12,0,5);inn(132,21,45,3,12,0,9);
  inn(20,31,32,4,15,1,3,{who:[1,2]});inn(148,30,36,4,15,1,6,{who:[0,1]});
  inn(-10,31,15,5,16,1,11);inn(176,34,12,5,16,1,17,{who:[2,1]});
  // a chimney each side, smoking gently
  // steam: round billows that thin out into holes as they climb
  const steam=(x,y,h,r,s,c=['#8f7fb0','#b7a8cc','#d9cfe6'])=>{const n=Math.ceil(h/3.4);for(let k=n;k>=0;k--){const u=k/n,R=r*(.55+Math.sin(u*2.5)*.75),X=x+Math.sin(k*1.1+s)*(1+u*3.5)+u*u*7,Y=y-k*3.4;
    for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=i*i+j*j;if(d>R*R)continue;const a=Math.round(X+i),b=Math.round(Y+j);if((a+b)%2&&(d>R*R*.5||u>.45))continue;if(rand(a*7+b*31,s+60)<(u-.35)*1.3)continue;p(a,b,i+j<-R*.4?c[2]:i+j<R*.5?c[1]:c[0])}}};
  for(const[x,y]of[[39,20],[166,22]]){box(x,y,4,9,(i)=>WOOD[i<1?3:1]);box(x-1,y-1,6,2,(i,j)=>j?WOOD[0]:SNOW[3]);steam(x+2,y-3,15,2.4,x)}
  // the banner by the first inn's door says "yu": hot water
  const YU=['.....#..','.#.####.','.##..#.#','.#...#.#','.#...#.#','.#...##.','....##..','...#....'];
  box(4,62,12,20,(i,j)=>j>17&&(i%4===3)?null:i<1?'#4f6bb0':i>10?'#24346e':'#34498c');YU.forEach((r,j)=>[...r].forEach((c,i)=>c==='#'&&p(6+i,66+j,'#e9e2fb')));box(2,60,16,2,WOOD[3]);box(2,59,16,1,SNOW[2]);
  // paper lamps along the eaves, small and warm
  for(const[x,y]of[[24,63],[46,63],[152,66],[172,66]]){p(x+1,y-1,WOOD[0]);box(x,y,3,4,(i,j)=>j===0||j===3?LIT[1]:i<1?LIT[3]:LIT[2])}

  // ---- the stream between stone banks, the lamplight broken up on it
  for(let y=80;y<G;y++){const u=(y-80)/(G-80),l=80-u*17,r=112+u*18;for(let x=0;x<W;x++){if(x>=l&&x<=r){const w=Math.sin(x*.7+y*2.1)+Math.sin(x*.23-y);p(x,y,w>1.35?'#9a86b8':w>.9?'#5f5490':u<.3?'#33306a':'#2a2a5e');const e=Math.abs(((x-l)/(r-l))-.5);if(e>.24&&e<.4&&(y%2)&&rand(x>>1,y)>.45)p(x,y,rand(x,y+9)>.6?LIT[2]:LIT[0])}
    else if(x>l-9&&x<r+9)p(x,y,(x+(y>>1)*3)%6===0||y%3===2?'#2b2142':x<96?'#574a72':'#483c64')}
    if(y<82)for(let x=l-10;x<r+10;x++)if(x<l||x>r)p(x,y,SNOW[y===80?3:2])}

  // ---- the red bridge: an arch, posts with caps, two rails, snow lying along the top
  const R=['#5c1430','#96233a','#c93d44','#ee7a5e'],arch=x=>{const u=(x-96)/25;return 80-(1-u*u)*11};
  for(let x=71;x<=121;x++){const y=arch(x),u=(x-96)/25;for(let j=0;j<5;j++)p(x,y+j,j===0?SNOW[3]:j===1?R[3]:j<4?R[2]:R[0]);if(Math.abs(u)>.62)for(let j=5;j<5+(Math.abs(u)-.62)*24;j++)p(x,y+j,R[x%4===0?0:1]);
    p(x,y-4,R[2]);p(x,y-3,R[1]);p(x,y-9,SNOW[3]);p(x,y-8,x<96?R[3]:R[2]);p(x,y-7,R[1])}
  for(let k=0;k<=6;k++){const x=71+k*50/6,y=arch(Math.min(121,x)),end=k===0||k===6;for(let j=0;j<(end?17:12);j++){p(x,y+1-j,R[2]);p(x+1,y+1-j,R[1]);if(end)p(x-1,y+1-j,R[3])}
    const t=y+1-(end?17:12);box(x-1,t,end?4:3,2,'#2b1a3a');box(x-1,t-1,end?4:3,1,SNOW[3]);if(end)box(x,t-2,2,1,SNOW[3])}
  // steam lying on the water in long flat veils, and two wisps climbing past the bridge
  for(const[x,y,w,h]of[[92,91,17,2.2],[74,89,12,2.6],[118,90,13,2.6],[84,85,9,1.6],[109,86,9,1.7],[97,82,6,1.2]])for(let j=-h;j<=h;j++)for(let i=-w;i<=w;i++){const d=(i/w)**2+(j/h)**2,a=Math.round(x+i),b=Math.round(y+j);if(d>1||d>.45&&(a+b)%2)continue;p(a,b,j<-h*.3?'#cfc4e0':j<h*.4?'#aa9bc4':'#8375a8')}
  steam(77,88,30,2.6,1);steam(115,88,20,2.4,4);

  // ---- the ground: snow, with a white lip and a little of the lamplight on it
  for(let y=G-2;y<H;y++)for(let x=0;x<W;x++){const e=G-1+Math.round(Math.sin(x/17)*.8);if(y>=e)g[y][x]=y===e?'#ffffff':y<e+9?'#e9e3f6':(x+y)%2&&y<e+11?'#e9e3f6':'#c6bbdd'}
  for(let i=0;i<30;i++)p(rand(i,3)*W,G+3+rand(i,4)*13,i%2?'#ffffff':'#ab9ecb');
};
