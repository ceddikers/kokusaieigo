'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../fight-art.js'));
// ---- Area 6, the toy workshop: a village of toys and sweets on a snowy night. A giant Christmas tree with little
// sweet-houses round its foot, hills of wrapped presents under snow, a toy factory with a gear for a sign, and a string
// of coloured bulbs from one side of the sky to the other.
LANDS[6]=({g,p,rand,W,H,G})=>{
  const box=(x0,y0,x1,y1,f)=>{for(let y=Math.round(y0);y<=y1;y++)for(let x=Math.round(x0);x<=x1;x++)p(x,y,typeof f==='function'?f(x,y):f)};
  // the night: violet at the top, mint where it meets the snow
  const sky=['#1f174e','#2b1f63','#3a2c76','#4b3f8a','#565b9c','#5a7daa','#66a2b2','#86c9ba','#a9e2c9'];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=y/(G-10)*8.6,i=Math.floor(b);g[y][x]=sky[Math.min(8,i+((b-i)>.74&&(x+y)%2?1:0))]}
  for(let i=0;i<40;i++){const y=rand(i,61)*38;p(rand(i,60)*W,y,i%4?'#8d83cc':'#ffffff')}
  for(const[x,y]of[[22,34],[137,9],[60,8]]){p(x,y,'#ffffff');for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(x+a,y+b,'#a99fe0')}
  // two flat, sleepy clouds, like candy floss
  for(const[cx,cy,w]of[[30,46,17],[133,40,14]])for(const[a,b,r]of[[0,0,.3],[-.5,.12,.2],[.45,.14,.18],[-.2,.04,.24],[.24,.04,.23]])for(let j=-r*w;j<=r*w;j++)for(let i=-r*w*1.9;i<=r*w*1.9;i++)if((i/1.9)**2+j*j<=r*r*w*w&&b*w+j<=w*.16)p(cx+a*w*1.7+i,cy+b*w+j,b*w+j>w*.04?'#6a62a4':'#7d76b4');

  // a wrapped present: front, a strip of side, ribbon, bow, and the snow lying on it. t = how near it is (0 far, 1 near)
  const TONES=[[['#4c5b95','#5a6ea4'],['#5d4b92','#6d5ca2'],['#4a6f9c','#5a83aa'],['#6b4f94','#7c60a4']],[['#7a4a8c','#91589a'],['#3f6f8e','#4c84a0'],['#8a5080','#a2608e'],['#4a5596','#5a68a8']]];
  const gift=(x,y,w,h,k,t)=>{const c=TONES[t][k%4],rb=t?['#a8a0d8','#c9c4ea']:['#7f80bd','#9598cc'],m=Math.round(x+w*.42);
    box(x,y,x+w,G,(a,b)=>a>x+w-Math.max(2,w*.16)?c[0]:b<y+2?c[1]:k%3===0&&(a+b)%6===0?c[0]:k%3===1&&(a-x)%5===0?c[0]:c[1]);
    box(m,y,m+(t?2:1),G,(a)=>a===m?rb[1]:rb[0]);if(k%2)box(x,y+h*.45,x+w,y+h*.45+(t?1:0),rb[0]);
    const n=t?3:2;for(const s of[-1,1])for(let i=0;i<=n;i++)for(let j=-i*.7;j<=i*.7;j++)p(m+.5+s*(i+1),y-3+j-(t?1:0),i===n?rb[0]:rb[1]); // the bow
    for(let a=x-1;a<=x+w+1;a++){const d=1+Math.round(rand(Math.round(a/3),k+70)*(t?2:1.4));for(let j=0;j<=d;j++)p(a,y-1+j,j===d?'#9fb4d8':t?'#dfe6f8':'#b9c9e6')}};
  // far hills of them, then nearer ones at the two sides
  for(let i=0;i<22;i++){const x=-6+i*9.6,k=Math.floor(rand(i,40)*8),h=6+15*Math.abs(Math.sin(i*.42+.9))*(.6+rand(i,41)*.4),w=9+rand(i,42)*4;gift(x,G-h,w,h,k,0)}

  // the toy factory: a hall, a tower with a gear on top, a striped chimney, round windows
  const wall=['#3f3472','#4b4082','#5a4f93'],lit=['#c98a5a','#e8b878','#f6dba0'];
  const hall=(x0,y0,x1)=>box(x0,y0,x1,G,(x,y)=>x>x1-3?wall[0]:x<x0+2?wall[2]:(y%4===0||(x+(y>>2)%2*4)%8===0)&&(x*3+y*5)%7<4?wall[0]:wall[1]);
  hall(158,58,199);hall(174,40,192);
  const pane=(x,y,r)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d<=r+1)p(x+i,y+j,d>r?'#2e2560':i===0||j===0?'#7a5470':i+j<-1?lit[2]:i+j<2?lit[1]:lit[0])}};
  pane(183,51,4);pane(166,69,3);pane(177,69,3);pane(188,69,3);pane(198,69,3);
  const snowCap=(x0,x1,y)=>{for(let x=x0-1;x<=x1+1;x++){const d=1+Math.round(rand(Math.round(x/3),77)*2);for(let j=-1;j<=d;j++)p(x,y+j,j===d?'#93a6d2':'#d3dcf3')}};
  snowCap(158,173,57);snowCap(193,199,57);
  for(let i=-11;i<=11;i++){const h=Math.round((11-Math.abs(i))*.55);for(let j=0;j<=h;j++)p(183+i,40-j,j>h-2?'#d3dcf3':i<0?'#6d5ca2':'#5a4b90')} // the tower's little roof
  for(let j=0;j<18;j++)for(let i=0;i<5;i++)p(161+i,57-j,((j+i)>>2)%2?(i>3?'#9a4a72':'#b75c80'):(i>3?'#a9a0cc':'#cfc8e6'));box(160,38,166,39,'#d3dcf3'); // the chimney is a stick of rock
  for(const[x,y,r]of[[162,34,2],[159,29,3],[153,25,4],[157,24,3]])for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r)p(x+i,y+j,i+j<0?'#9a8cc4':'#7d70ae');
  // the gear sign, held up by a post
  box(183,28,184,35,'#6d5a72');for(const[cx,cy,R0,off]of[[172,31.5,5,.2],[183.5,21.5,8.6,.4]]){const q=R0/8.6;for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const d=Math.hypot(i+.5,j+.5),a=Math.atan2(j+.5,i+.5),tooth=Math.cos(a*(q<1?6:8)+off)>.1,out=tooth?R0:R0-2.2*(q+.2)/1.2;if(d>out||d<2*q)continue;p(cx+i+.5,cy+j+.5,d<3.2*q?'#7a5438':d>out-1&&i+j>0?'#8a5f3c':i+j<-3*q?(q<1?'#c9b8d8':'#f2d08c'):q<1?'#9a86b8':'#cf9c58')}}

  // the giant tree, dark teal so that things in front of it stand out. Seven skirts of branches, each with snow on its hem
  const tx=94,top=19,foot=G-3,TR=['#143a48','#1b5055','#256a64','#358576'];
  box(tx-3,foot-6,tx+3,G,(x)=>x<tx-1?'#6a4a5e':'#4a3350');
  const skirts=7,hem=[];for(let s=skirts-1;s>=0;s--){const y0=top+s*8.4,h=13+s*1.1,w1=5.5+s*3.1;for(let j=0;j<h;j++){const half=(j/h)*w1+1.2+(j>h-3?((j-h+3)*.4):0),y=y0+j;
      for(let i=-Math.ceil(half);i<=half;i++){const u=i/half,dr=j>h-3&&(Math.round(i+60)%4===0);if(dr&&j>h-2)continue;p(tx+i,y,u<-.45?TR[3]:u<.05?TR[2]:u<.55?TR[1]:TR[0]);if((i*7+Math.round(y)*3+700)%11===0)p(tx+i,y,u<.05?TR[1]:TR[0])}
    }hem.push([y0+h-1,w1+2])}
  for(const[y,w]of hem)for(let i=-Math.round(w);i<=w;i++){const n=rand(i+90,Math.round(y));if(Math.abs(i)>w-3||n>.62)p(tx+i,y-1+(Math.abs(i)>w-2?0:Math.round(n)),i<w*.3?'#cfe9ea':'#8fb8c8')}
  // garlands of beads and the baubles
  const BA=[['#c24a68','#f08aa0'],['#d99a3e','#ffe09a'],['#5a7ed0','#a8c8ff'],['#a65ac0','#e0a8f0'],['#e8e4f6','#ffffff']];
  for(let s=0;s<6;s++){const y=top+15+s*9.4,w=4+s*3.1;for(let i=-w;i<=w;i++)if(Math.round(i+60)%2===0)p(tx+i,y+(i+w)/(2*w)*5+Math.sin((i+w)/(2*w)*3.14)*2,'#e6c98a')}
  for(let i=0;i<24;i++){const s=1+i%6,w=2.4+s*3.1,x=tx-w+rand(i,51)*w*2,y=top+9+s*8.6+rand(i,52)*4,c=BA[i%5];p(x,y,c[1]);p(x+1,y,c[0]);p(x,y+1,c[0]);p(x+1,y+1,c[0])}
  // the star, five points and a halo of loose pixels
  {const cx=tx,cy=top-4;for(let j=-15;j<=15;j++)for(let i=-15;i<=15;i++){const d=Math.hypot(i,j),ray=Math.abs(((Math.atan2(i,-j)/6.283*10+.5)%1+1)%1-.5);if(d>9&&d<(Math.round(Math.atan2(i,-j)/6.283*10)%2?12.5:15.5)&&ray<.09&&Math.round(d)%2)p(cx+i,cy+j,d<12?'#e9cfa8':'#a08fce');const a=Math.atan2(i,-j),q=((a*5/6.283%1)+1)%1,e=Math.abs(q-.5)*2,r=3+(e**1.6)*5.4;if(d<=r)p(cx+i,cy+j,d<2.6?'#fffbe0':i<0?'#ffe48e':'#f3b850')}}
  // sweet-houses round its foot, so small that the tree looks giant
  const hut=(x,w,h,c,r)=>{box(x,G-h,x+w,G,(a)=>a>x+w-2?c[0]:c[1]);for(let i=-2;i<=w+2;i++){const q=Math.round((w/2+2-Math.abs(i-w/2))*.8);for(let j=0;j<=q;j++)p(x+i,G-h-j,j>=q-1?'#e6ecfa':r)}box(x+2,G-h+3,x+3,G-h+5,lit[2]);box(x+w-4,G-4,x+w-3,G,'#5a3a58')};
  hut(75,8,8,['#8a5a6a','#a8707a'],'#7a4a78');hut(104,9,9,['#7a6a9c','#9486b4'],'#a85a78');hut(86,7,6,['#9a6e5a','#ba8c6c'],'#5a5a98');

  // a near heap of presents in each lower corner
  gift(-5,G-23,17,23,0,1);gift(7,G-13,13,13,1,1);gift(188,G-15,14,15,2,1);
  // candy-cane lamp posts, one each side of the tree
  const cane=(x,s,h)=>{const at=[];for(let j=0;j<h;j++)at.push([x,G-j]);for(let a=0;a<=170;a+=8){const q=a*Math.PI/180;at.push([x+s*(6-Math.cos(q)*6),G-h-Math.sin(q)*6])}at.push([x+s*12,G-h+2],[x+s*12,G-h+3]);
    at.forEach(([a,b],i)=>{const red=(i>>2)%2;p(a-1,b,red?'#d5627c':'#f3ecf8');p(a,b,red?'#b8486a':'#d6cce8');p(a+1,b,red?'#8f3860':'#a89cc8')});
    const lx=x+s*12,ly=G-h+4;box(lx-2,ly,lx+2,ly,'#4a3a68');box(lx-2,ly+1,lx+2,ly+5,(a,b)=>a===lx-2||a===lx+2?'#c98a5a':b<ly+4?'#fff0b8':'#f6cf80');box(lx-1,ly+6,lx+1,ly+6,'#4a3a68');
    for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const d=Math.hypot(i,j);if(d>4.4&&d<8.2&&(d<6?(i+j)%2===0:i%2===0&&j%2===0)){const y=Math.round(ly+3+j),X=lx+i;if(Math.abs(X-x)>1&&y<G)p(X,y,'#a59ac0')}}
    for(let i=-4;i<=4;i++)p(x+i,G-1-(Math.abs(i)<2?1:0),'#eef0fc')};
  cane(63,-1,38);cane(127,-1,33);

  // the string of bulbs, hung from the left edge to the star's branch and on to the tower
  const BU=['#ff8fa6','#ffd98a','#9be8c8','#a8c4ff','#e6a8f4'];let n=0;
  for(const[x0,y0,x1,y1,sag]of[[-4,13,88,24,15],[100,24,178,37,11],[190,37,206,24,4]]){const l=Math.hypot(x1-x0,y1-y0);for(let i=0;i<=l;i++){const u=i/l,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+Math.sin(u*3.14)*sag;p(x,y,'#2a2058');
      if(i%9===4){const c=BU[n++%5];p(x,y+1,'#2a2058');for(const[a,b]of[[-1,3],[0,2],[1,3],[-1,4],[0,3],[1,4],[0,4],[0,5]])p(x+a,y+b,c);p(x,y+3,'#ffffff');for(const[a,b]of[[-3,3],[3,3],[-2,6],[2,6]])p(x+a,y+b,'#6d5fa8')}}}

  // the snow: lilac, white at the lip, with a few sweets lost in it
  for(let y=G-2;y<H;y++)for(let x=0;x<W;x++){const e=G-1+Math.round(Math.sin(x/17)*.8);if(y>=e)g[y][x]=y===e?'#ffffff':y<e+9?'#e9e8fa':(x+y)%2&&y<e+11?'#e9e8fa':'#cac8ea'}
  for(let i=0;i<30;i++)p(rand(i,3)*W,G+3+rand(i,4)*13,i%2?'#ffffff':'#b4b2dc');
  for(const[x,y,a,b]of[[9,106,'#e58aa0','#b85a7c'],[78,108,'#8ed4bc','#5aa098'],[112,105,'#f0cf90','#c09a68'],[190,107,'#c69ae0','#8f68b4']]){p(x,y,a);p(x+1,y,a);p(x+2,y,b);p(x,y+1,a);p(x+1,y+1,b);p(x+2,y+1,b);p(x+1,y-1,'#ffffff');p(x-1,y+1,'#a9a6d4');p(x+3,y+1,'#a9a6d4')}
};
