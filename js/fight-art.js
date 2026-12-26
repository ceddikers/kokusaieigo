'use strict';
// The fight stage: abilities and their effects. Everything is whole pixels in a few flat tones, and everything is
// worked out from the time, so any moment can be drawn again. Time is counted in 1/20 s.
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('./hero-art.js'),require('./monster-art.js'));
const ST_W=200,ST_H=112,ST_G=94,HERO_AT=2,MON_AT=146; // stage size, the ground row, and where each side stands
const FX_C={gold:['#b5651d','#ffb52e','#ffe27a','#ffffff'],ice:['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'],warm:['#c2452d','#f58a3c','#ffc56e','#fff3d6'],snow:['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],red:['#7c2430','#d9304f','#ff7d92','#ffffff']};
const fxRand=(i,s=0)=>{let h=Math.imul(i+1,374761393)^Math.imul(s+7,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};

// the scenery of later areas: LANDS[area]=({g,p,rand,W,H,G})=>{} fills g (rows of colours) with the pen p. See js/area4/land.js
const LANDS={};
// what goes on above it when the picture is taller than the scene (a computer, a sideways tablet): LANDS_UP[area]=({p,rand,W,H,G,land})=>{}.
// Same places as the scene: y=-1 is the row just above it, y=-H the top. Without one, the top colour is carried up as a sky
const LANDS_UP={};
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('./winter-land.js'));
// area 1: the winter village at night, the same place as the pages' background (js/winter-land.js) seen from closer. Dark and quiet behind the
// fighters; the lamps are in the middle, between them
// two curtains of light, mixed with the night by hand (three strengths of each colour), so they are smooth without see-through paint
const northern=(p,W)=>{
  const L=WinterLand,night=[11,20,66],mixes=['#4df0b4','#30d2a6','#2aaab0','#3a80c6','#5560c0','#6a4aac'].map(c=>[.2,.36,.54,.74].map(k=>'#'+[1,3,5].map((i,n)=>Math.round(night[n]+(parseInt(c.slice(i,i+2),16)-night[n])*k).toString(16).padStart(2,'0')).join('')));
  for(const[at,tall,much,s]of[[2,34,.62,60],[21,40,1,7]])for(let x=0;x<W;x++){
    const y0=Math.round(at+Math.sin(x/31+s)*7+Math.sin(x/13+s*2)*2.4),n=tall*(.6+.5*L.wave(x/5,s)),k=much*(.45+.75*L.wave(x/12,s+1))*(.8+.35*L.hash(x>>1,s+2));
    for(let j=0;j<n;j++){const u=j/n,v=k*(j<1?.75:Math.pow(1-u,1.2))*4,i=Math.floor(v)+(L.dots(x,y0-j&3,v%1)?1:0)-1;if(i>=0)p(x,y0-j,mixes[Math.min(5,Math.floor(u*6))][Math.min(3,i)])}}
};
LANDS[1]=function({g,p,W,H,G}){
  const L=WinterLand,sky=['#0a1138','#0d1642','#121e50','#182961','#203675','#2b488c','#3a5da3'];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)g[y][x]=L.ramp(sky,Math.max(0,y-6)/(G-16),x,y);
  for(let i=0;i<54;i++){const x=L.hash(i)*W,y=2+L.hash(i,1)*56;p(x,y,i%5?i%2?'#5f7dc0':'#48619f':'#dbe8ff');if(i%18===0)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(x+a,y+b,'#6f8fd0')}
  northern(p,W);
  L.range(p,{W,G,base:G-6,high:52,step:44,seed:5,mist:20,c:{rim:'#8fb0df',lit:'#5f82ba',mid:'#48699f',shade:'#304d85',deep:'#273f73',rock:'#3f5f97',mist:'#35568f'}});
  L.range(p,{W,G,base:G,high:32,step:30,seed:13,mist:12,c:{rim:'#6684bb',lit:'#3f5c96',mid:'#324c83',shade:'#22376a',deep:'#1b2d5a',rock:'#2a4377',mist:'#223c70'}});
  L.forest(p,{W,G,high:17,seed:6,c:{dark:'#0a1a31',lit:'#12304a',snow:'#5f7fb4'}});
  const dusk={dark:'#081628',mid:'#0e263d',lit:'#173a52',snow:'#a9c3e8',fall:'#5a78ac',trunk:'#20182a'};
  L.pine(p,8,G,36,1,dusk);L.pine(p,24,G,22,2,dusk);L.pine(p,71,G,24,3,dusk);L.pine(p,193,G,38,4,dusk);L.pine(p,178,G,25,5,dusk);L.pine(p,144,G,21,6,dusk);
  L.house(p,122,G,8,{dim:1,flip:true,long:11});L.pine(p,110,G,19,7,dusk);L.house(p,97,G,11,{dim:1,long:14});L.lantern(p,112,G,['#2c3b63','#53699b']);
  // the snow, with the lamplight lying on it
  const snow=['#ffffff','#dbe8fa','#cddcf4','#bccfed','#a9c0e4'],lamps=[[97,17],[122,12],[112,5]];
  for(let y=G-2;y<H;y++)for(let x=0;x<W;x++){const e=G-1+Math.round(Math.sin(x/17)*.8);if(y<e)continue;const u=(y-e)/(H-e),d=y-e-6-L.wave(x/29,31)*6,low=d>=0&&d<4?(1-d/4)*.35*Math.min(1,L.wave(x/19,32)*1.6):0;
    let c=y===e?snow[0]:L.ramp(snow.slice(1),u*.8+low,x,y);for(const[lx,r]of lamps)if(y>e&&L.dots(x,y,(1-Math.hypot((x-lx)/r,(y-e)/5))*.9))c=y<e+3?'#ffe3ab':'#f3d9b8';g[y][x]=c}
  for(let i=0;i<34;i++)p(L.hash(i,3)*W,G+3+L.hash(i,4)*13,i%2?'#f4f9ff':'#9bb4de');
};
// higher up: more stars, and the tops of the northern lights
LANDS_UP[1]=function({p,W,H}){
  const L=WinterLand;for(let i=0;i<H*W/170;i++){const x=L.hash(i,40)*W,y=-1-L.hash(i,41)*H;p(x,y,i%4?i%2?'#5f7dc0':'#48619f':'#dbe8ff');if(i%17===0)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(x+a,y+b,'#6f8fd0')}
  northern(p,W);
};
const Stage=(()=>{
  const blank=()=>Array.from({length:ST_H},()=>Array(ST_W).fill(null));
  const pen=g=>(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<ST_W&&y<ST_H)g[y][x]=c};
  const bgs={};
  function land(area=1){
    if(bgs[area])return bgs[area];if(area===2)return bgs[2]=shrine();if(area===3)return bgs[3]=coast();const g=blank(),p=pen(g);if(LANDS[area]){LANDS[area]({g,p,rand:fxRand,W:ST_W,H:ST_H,G:ST_G});return bgs[area]=g}LANDS[1]({g,p,W:ST_W,H:ST_H,G:ST_G});
    return bgs[1]=g;
  }
  // area 3: the drift-ice coast at midday. Bright sky, a white sun, the sea with floes of ice, a lighthouse on the cape
  function coast(){
    const g=blank(),p=pen(g),sky=['#3d8fd9','#4f9fe2','#64b0ea','#7cc1f0','#97d1f5','#b4def8','#d2ecfb'],SEA=66;
    for(let y=0;y<ST_H;y++)for(let x=0;x<ST_W;x++){const b=y/SEA*6.4,i=Math.floor(b);g[y][x]=sky[Math.min(6,i+((b-i)>.74&&(x+y)%2?1:0))]}
    const sx=150,sy=18;for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){const d=Math.hypot(i,j);if(d<=7)p(sx+i,sy+j,'#ffffff');else if(d<=9)p(sx+i,sy+j,'#fffbe0');else if(d<=11&&(i+j)%2===0)p(sx+i,sy+j,'#e8f6ff')}
    // clouds, flat underneath
    const cloud=(cx,cy,w)=>{for(const[a,b,r]of[[0,0,w*.32],[-w*.3,2,w*.24],[w*.3,2,w*.22],[w*.12,-2,w*.24]])for(let j=-r;j<=r;j++)for(let i=-r*1.6;i<=r*1.6;i++){if((i/1.6)**2+j*j>r*r||cy+b+j>cy+4)continue;p(cx+a+i,cy+b+j,j+b>1?'#d9ecfa':'#ffffff')}};
    cloud(36,20,26);cloud(96,12,18);cloud(184,34,16);
    // the far cape with snow, and the sea
    for(let x=0;x<ST_W;x++){const h=Math.max(0,14-Math.abs(x-30)*.28)+Math.max(0,9-Math.abs(x-62)*.35);for(let y=SEA-Math.round(h);y<SEA;y++)p(x,y,y<SEA-h+3?'#ffffff':x%5===0?'#9fb8d6':'#c3d6ea')}
    for(let y=SEA;y<ST_G;y++)for(let x=0;x<ST_W;x++){const u=(y-SEA)/(ST_G-SEA);g[y][x]=u<.25?'#2f7fc9':u<.6?'#2a6fb8':'#24609f';if((x*7+y*13)%23===0&&u<.7)g[y][x]='#7fc0ef'}
    for(let x=0;x<ST_W;x++)if(x%3)p(x,SEA,'#9fd4f6');
    // floes of drift ice, smaller far away
    for(let i=0;i<14;i++){const y=SEA+3+fxRand(i,31)*(ST_G-SEA-8),k=.4+(y-SEA)/(ST_G-SEA),w=(6+fxRand(i,32)*14)*k,x=fxRand(i,33)*ST_W,h=Math.max(1,w*.22);
      for(let j=0;j<h+2;j++)for(let a=-w;a<=w;a++){const e=Math.abs(a)>w-1-j*.4;if(e&&j<h)continue;p(x+a,y+j,j<h?(j===0?'#ffffff':'#eaf6ff'):'#8fc3ea')}}
    // the lighthouse on its rock
    const lx=80,ly=ST_G-6;for(let j=0;j<10;j++)for(let i=-9+j*.3;i<=9-j*.2;i++)p(lx+i,ly-j+4,j<2?'#ffffff':i<0?'#6c7f99':'#4f6079');
    for(let j=0;j<30;j++){const w=4-j*.06;for(let i=-w;i<=w;i++)p(lx+i,ly-6-j,Math.floor(j/6)%2?'#d9364a':(i<0?'#ffffff':'#d7e3f0'))}
    for(let i=-4;i<=4;i++){p(lx+i,ly-37,'#2b3550');p(lx+i,ly-42,'#2b3550')}for(let j=38;j<42;j++)for(let i=-3;i<=3;i++)p(lx+i,ly-j,Math.abs(i)<2?'#fff3a0':'#ffd25e');for(let i=-2;i<=2;i++)p(lx+i,ly-43-Math.abs(i)*.5+.5,'#d9364a');
    // gulls
    for(const[x,y]of[[70,26],[78,30],[124,40]]){p(x-2,y-1,'#ffffff');p(x-1,y,'#ffffff');p(x,y,'#e0e8f2');p(x+1,y,'#ffffff');p(x+2,y-1,'#ffffff')}
    // the shore: snow over ice, a few blue cracks
    for(let y=ST_G-2;y<ST_H;y++)for(let x=0;x<ST_W;x++){const e=ST_G-1+Math.round(Math.sin(x/17)*.8);if(y>=e)g[y][x]=y===e?'#ffffff':y<e+9?'#e6f2fc':(x+y)%2&&y<e+11?'#e6f2fc':'#c4dcf2'}
    for(let i=0;i<30;i++)p(fxRand(i,3)*ST_W,ST_G+3+fxRand(i,4)*13,i%2?'#ffffff':'#a8cbea');
    return g;
  }
  // area 2: the shrine on the hill at the first sunrise of the year. Warm sky, a red gate far off, stone lanterns, snow
  function shrine(){
    const g=blank(),p=pen(g),sky=['#2a1f5c','#3d2a72','#5e3384','#8a3f88','#b9517f','#e06f6e','#f59a6a','#ffc27a'];
    for(let y=0;y<ST_H;y++)for(let x=0;x<ST_W;x++){const b=y/(ST_G-14)*7,i=Math.floor(b);g[y][x]=sky[Math.min(7,i+((b-i)>.74&&(x+y)%2?1:0))]}
    for(let i=0;i<22;i++){const y=fxRand(i,1)*30;p(fxRand(i)*ST_W,y,i%3?'#b49ad8':'#ffffff')}
    // the sun just under the far ridge, and its rays
    const sx=86,sy=74;for(let j=-20;j<=20;j++)for(let i=-20;i<=20;i++){const d=Math.hypot(i,j);if(d<=17)p(sx+i,sy+j,d<12?'#fff3c4':d<15?'#ffe08a':'#ffc56e');else if(d<20&&(i+j)%2===0)p(sx+i,sy+j,'#ffb36a')}
    for(let a=-8;a<=8;a++){const q=(a*11-90)*Math.PI/180;for(let d=22;d<34+Math.abs(a%3)*6;d++)if(d%2)p(sx+Math.cos(q)*d,sy+Math.sin(q)*d,'#ffd59a')}
    const ridge=(s,base,amp,w,lit,shade,cap)=>{for(let k=-1;k<ST_W/w+1;k++){const cx=k*w+fxRand(k+9,s)*w*.5,h=amp*(.6+fxRand(k+9,s+1)*.5);
      for(let x=-h;x<=h;x++)for(let y=base-h+Math.abs(x);y<ST_G;y++)p(cx+x,y,y-(base-h)<h*.36+((Math.round(x)&3)-1)?x<0?cap[1]:cap[0]:x<0?shade:lit)}};
    ridge(4,80,34,58,'#5a3a7c','#4a3070',['#f0b8c8','#c98aaa']);ridge(7,90,20,40,'#43306a','#3a295e',['#d9a0be','#a8789e']);
    // the gate on the hill, small and far
    const tx=84,ty=ST_G-6,red='#c8323c',dk='#7c1e2c';for(let j=0;j<26;j++)for(const c of[-10,10]){p(tx+c,ty-j,red);p(tx+c+1,ty-j,dk)}
    for(let i=-16;i<=17;i++){const lift=Math.max(0,Math.abs(i)-12)*.5;p(tx+i,ty-28-lift,'#2a1830');p(tx+i,ty-27-lift,dk);p(tx+i,ty-26-Math.round(lift*.6),red)}for(let i=-13;i<=14;i++){p(tx+i,ty-20,red);p(tx+i,ty-19,dk)}
    for(let i=-16;i<=17;i++){const lift=Math.max(0,Math.abs(i)-12)*.5;p(tx+i,ty-29-lift,'#fff4f4')}
    // pines with snow and a plum tree in flower
    const pine=(cx,h)=>{for(let j=0;j<h;j++){const w=(j%6)*.6+j*.24;for(let x=-w;x<=w;x++)p(cx+x,ST_G-h+j,j%6===0&&x<1?'#f2e6f2':x>w*.2?'#1f2a3a':'#2c3d48')}};
    pine(8,30);pine(22,22);pine(188,34);pine(172,24);
    for(let i=0;i<5;i++)p(60+i,ST_G-12-i*1.6,'#3a2230');for(let i=0;i<4;i++)p(64+i,ST_G-19-i,'#3a2230');for(let i=0;i<18;i++){const a=fxRand(i,21)*6.28,r=3+fxRand(i,22)*7;p(66+Math.cos(a)*r,ST_G-24+Math.sin(a)*r*.7,i%3?'#ff9ab8':'#ffffff')}
    // stone lanterns either side of the path
    const lamp=x=>{const st=['#4b4668','#6e6890','#9b95b8'],o=[[-2,0,4,9],[-5,-12,10,3],[-3,-9,6,5],[-6,-16,12,4],[-2,-18,4,2]];for(const[a,b,w,h]of o)for(let i=0;i<w;i++)for(let j=0;j<h;j++)p(x+a+i,ST_G-1+b+j-8,i<1?st[2]:i>w-2?st[0]:st[1]);for(let i=-1;i<=1;i++)p(x+i,ST_G-14,'#ffd27a');for(let i=-6;i<6;i++)p(x+i,ST_G-26,'#ffffff')};
    lamp(46);lamp(124);
    for(let y=ST_G-2;y<ST_H;y++)for(let x=0;x<ST_W;x++){const e=ST_G-1+Math.round(Math.sin(x/17)*.8);if(y>=e)g[y][x]=y===e?'#ffffff':y<e+9?'#f4e6ee':(x+y)%2&&y<e+11?'#f4e6ee':'#d9c6dc'}
    for(let i=0;i<30;i++)p(fxRand(i,3)*ST_W,ST_G+3+fxRand(i,4)*13,i%2?'#fffafc':'#c9b0cf');
    return g;
  }

  // ---- effects. Each is called with k, the time since it began
  const bits=(p,k,x,y,n,c,o={})=>{const{sp=3,up=2.5,life=12,g=.35,seed=1,dir=0}=o;if(k<0||k>life)return;
    for(let i=0;i<n;i++){const a=fxRand(i,seed)*6.283,v=sp*(.35+fxRand(i,seed+1)*.8),end=life*(.55+fxRand(i,seed+2)*.45);if(k>end)continue;
      const X=x+Math.cos(a)*v*k*.75+dir*k,Y=Math.min(ST_G+2,y+Math.sin(a)*v*k*.6-up*k+g*k*k/2*1.2),q=c[Math.max(0,3-Math.floor(k/end*4))];p(X,Y,q);if(i%3===0&&k<end*.6){p(X+1,Y,q);p(X,Y+1,q);p(X+1,Y+1,c[1])}}};
  const puff=(p,k,x,y,r,c=FX_C.snow,seed=1)=>{const life=9;if(k<0||k>life)return;const u=k/life;
    for(let i=0;i<7;i++){const a=fxRand(i,seed)*6.283,R=r*(.35+.35*fxRand(i,seed+1))*(u<.35?.6+u*1.2:1.02-(u-.35)*.3),cx=x+Math.cos(a)*r*(.4+u*.9),cy=y-Math.abs(Math.sin(a))*r*.55-u*3;
      for(let j=-R;j<=R;j++)for(let q=-R;q<=R;q++)if(j*j+q*q<=R*R&&fxRand(Math.round(cx+q)*31+Math.round(cy+j),seed)>(u-.25)*1.35)p(cx+q,Math.min(ST_G+2,cy+j),c[q+j<-R*.5?3:q+j<R*.5?2:1])}};
  // a hot four-point flash that splits into flying streaks
  const star=(p,k,x,y,s,c,ang=-.5)=>{if(k<0||k>5)return;
    if(k<2){const R=s*(k?1:.75);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const a=i*Math.cos(ang)+j*Math.sin(ang),b=-i*Math.sin(ang)+j*Math.cos(ang),q=Math.pow(Math.abs(a)/R,.6)+Math.pow(Math.abs(b)/(R*.62),.6);if(q<=1)p(x+i,y+j,q<.62?c[3]:q<.85?c[2]:c[1])}}
    else for(let i=0;i<8;i++){const a=ang+i*.785+fxRand(i,3)*.3,r0=s*(.35+k*.2),l=s*(.5-k*.07)*(i%2?.7:1.1);for(let d=0;d<l;d+=.7)p(x+Math.cos(a)*(r0+d),y+Math.sin(a)*(r0+d),c[d>l*.6?3:d>l*.25?2:1])}};
  // the big sweep: white at the front edge, ragged behind, burning away from its tail
  const slash=(p,k,o)=>{const{x,y,r,w,from,to,c,flat=1,sweep=2,life=7}=o;if(k<0||k>=life)return;
    const head=Math.min(1,(k+1)/sweep),tail=k<sweep?0:Math.min(1,(k-sweep+1)/(life-sweep))**.8;
    for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j/flat);let a=Math.atan2(j/flat,i)*180/Math.PI;const t=(a-from)/(to-from);if(t<tail||t>head||d>r)continue;
      const th=w*Math.sin(Math.PI*Math.min(.97,t**1.5+.02))*(1-tail*.45)-fxRand(Math.floor(a/5),9)*2.2,q=r-d;if(q<th)p(x+i,y+j,c[q<th*.3?3:q<th*.62?2:q<th*.86?1:0])}};
  // a ring lying on the ground, or standing round something
  const ring=(p,k,x,y,r0,r1,c,flat=.32,life=9)=>{if(k<0||k>life)return;const u=k/life,r=r0+(r1-r0)*(1-(1-u)**2),w=3.4*(1-u)+1;
    for(let a=0;a<360;a+=360/(r*7)){if(u>.4&&fxRand(Math.floor(a/14),5)<(u-.4)*1.5)continue;const q=a*Math.PI/180;for(let d=0;d<w;d+=.8)p(x+Math.cos(q)*(r-d),y+Math.sin(q)*(r-d)*flat,c[d<1?3:d<w*.6?2:1])}};
  const crystal=(p,k,x,h,lean,w,wait,hold)=>{k-=wait;if(k<0)return;const up=k<1?.45:k<2?1.12:1,H=h*up;if(k>hold)return;
    for(let j=-2;j<=H;j++){const t=j/H,half=w/2*(t<.62?.8+t*.35:(1-t)/.38);for(let d=-half-1;d<=half+1;d++){const e=Math.abs(d)>half;if(e&&t>.98)continue;
      p(x+lean*Math.max(0,j)+d,ST_G+1-j,e?'#1c4f8f':d<-half*.35?'#ffffff':d<half*.2?'#a6e8ff':d<half*.65?'#57c1f0':'#2a7fc4')}}};
  const crack=(p,k,x,len,c)=>{if(k<0||k>26)return;for(const s of[-1,1]){let X=x,Y=ST_G+3;for(let i=0;i<Math.min(len,k*14+6);i++){X+=s;if(fxRand(i,s+4)>.72)Y+=fxRand(i,s+8)>.5?1:-1;Y=Math.max(ST_G+1,Math.min(ST_G+8,Y));p(X,Y,k<5?c[3]:k<12?c[1]:'#5d82bd');if(k<12)p(X,Y+1,c[0]);if(i%9===5)for(let q=0;q<4;q++)p(X+s*q,Y+q*(i%2?1:-1)*.7,k<8?c[2]:'#7d9bd0')}}};
  const glint=(p,k,x,y,s,c=FX_C.gold)=>{if(k<0||k>6)return;const r=[1,s,s+1,s,2,1,0][Math.floor(k)];for(let i=-r;i<=r;i++){p(x+i,y,c[Math.abs(i)<r*.6?3:2]);p(x,y+i,c[Math.abs(i)<r*.6?3:2])}};
  const draw=(p,rows,keys,x,y)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(x+i,y+j,keys[c])}));
  const HEART=['.oo.oo.','orROrRo','oRRRRRo','oRRRRRo','.oRRRo.','..oRo..','...o...'],HK={o:'#7c2430',r:'#ffffff',R:'#ff6f87',O:'#ff9fb0'};
  const COIN=[['..ooo..','.oYYYo.','oYwyyYo','oYyyyYo','oYyyyYo','.oyyyo.','..ooo..'],['.ooo.','oYYyo','oYwyo','oYyyo','oYyyo','oyyyo','.ooo.'],['.o.','oYo','oYo','oYo','oYo','oyo','.o.'],['.ooo.','oyYYo','oywYo','oyyYo','oyyYo','oyyyo','.ooo.']],CK={o:'#8a4f12',y:'#ffb52e',Y:'#ffe27a',w:'#ffffff'};
  const BELL=['...........rr...rr...........','..........rRRr.rRRr..........','..........rRRRrRRRr..........','...........rrRoRrr...........','............oYYYo............','..........ooYYyyyoo..........','.........oYwYYyyyydo.........','........oYwYYYyyyyydo........','........oYwYYyyyyyydo........','.......oYwYYYyyyyyyddo.......','.......oYwYYYyyyyyyddo.......','.......oYwYYyyyyyyyddo.......','......oYYwYYyyyyyyyyddo......','......oYwYYYyyyyyyyyddo......','.....oYYwYYyyyyyyyyyyddo.....','....oYYwYYYyyyyyyyyyyyddo....','...oWWWWWWWYYYYYYYYyyyyddo...','...oddddddddddddddddddddoo...','....ooooooooooooooooooooo....','............oYyddo...........','............oyyddo...........','.............oooo............'],BK={o:'#5d3310',d:'#c27a1e',y:'#f5ac2c',Y:'#ffd766',w:'#fff6cf',W:'#fffbe6',r:'#7c2430',R:'#e4604f'};

  // ---- poses for the abilities: dx and dy move the whole character
  const back={body:[-3,2],hand:[8,21],blade:-158,behind:true,near:[-3,0],far:[1,0],farHand:[22,24],cape:-1,face:'shout'};
  const cut={body:[7,2],hand:[24,24],blade:22,near:[-3,0],far:[9,0],farHand:[11,25],cape:6,face:'shout'};
  const SKILLS={
    // every right answer: a dash through the monster with a gold sweep
    word:{len:34,hero:[[{...back},2],[{...back,body:[-5,3],near:[-5,0],hand:[6,22]},6],[{...cut,dx:40,body:[9,3],blade:-40,hand:[22,19],cape:7},1],[{...cut,dx:64},2],[{...cut,dx:66,blade:30,hand:[24,26]},7],
        [{dx:50,dy:13,body:[0,-1],near:[-3,-2],far:[2,-3],hand:[21,22],cape:-3},2],[{dx:24,dy:17,body:[0,-1],near:[-2,-3],far:[2,-4],hand:[21,21],cape:-4},2],[{dx:9,dy:8,near:[0,-1],far:[1,-1],hand:[21,22],cape:-3},2],[{body:[0,3],hand:[20,27],cape:3},3],[{cape:1},3]],
      hit:10,fx(p,k,m){for(let i=0;i<3;i++)glint(p,k-2-i*1.5,HERO_AT+14-i*3,ST_G-34+i*6,3);
        if(k===8||k===9)for(let i=0;i<7;i++){const y=ST_G-8-i*5,l=34+fxRand(i,4)*40,x=k===8?20:54;for(let q=0;q<l;q++)p(x+q,y,FX_C.gold[q>l*.7?3:q>l*.3?2:1])}
        slash(p,k-9,{x:m-28,y:ST_G-22,r:40,w:15,from:-135,to:62,c:FX_C.gold,sweep:2,life:8});star(p,k-10,m-2,ST_G-22,17,FX_C.gold);bits(p,k-10,m,ST_G-22,26,FX_C.gold,{sp:4,seed:3});puff(p,k-8,HERO_AT+26,ST_G,7)},flash:10},
    // heavy strike: leap, grow the blade into ice, bring it down, and the ground answers
    frost:{len:58,hero:[[{body:[-1,4],hand:[17,29],blade:20,far:[2,0],near:[-2,0],cape:2},6],[{dx:22,dy:16,body:[0,-1],hand:[17,14],blade:-110,behind:true,near:[-3,-2],far:[3,-4],cape:6,face:'shout'},2],[{dx:40,dy:25,body:[-1,-1],hand:[14,12],blade:-118,behind:true,near:[-3,-4],far:[4,-5],farHand:[17,13],cape:3,face:'shout'},2],[{dx:46,dy:27,body:[-2,-1],hand:[13,12],blade:-124,behind:true,near:[-4,-5],far:[4,-6],farHand:[16,13],cape:0,face:'shout'},9],
        [{dx:54,dy:14,body:[5,0],hand:[25,15],blade:-35,near:[-5,-4],far:[5,-3],cape:9,face:'shout'},1],[{dx:58,body:[8,5],hand:[26,27],blade:18,near:[-4,0],far:[9,0],farHand:[23,27],cape:8,face:'shout'},2],[{dx:58,body:[8,6],hand:[26,28],blade:20,near:[-4,0],far:[9,0],farHand:[23,28],cape:2,face:'shout'},15],
        [{dx:44,dy:13,body:[0,-1],near:[-3,-2],far:[2,-3],hand:[21,22],cape:-3},2],[{dx:24,dy:17,body:[0,-1],near:[-2,-3],far:[2,-4],hand:[21,21],cape:-4},2],[{dx:8,dy:7,near:[0,-1],far:[1,-1],hand:[21,22],cape:-3},2],[{body:[0,3],hand:[20,27],cape:3},4]],
      hit:20,fx(p,k,m,h){
        if(k>=9&&k<=21&&h){ // the ice blade, growing along the real sword
          const n=k<19?Math.min(1,(k-8)/5):1,L=16+21*n,a=h.a,ux=Math.cos(a),uy=Math.sin(a);for(let j=-48;j<=48;j++)for(let i=-48;i<=48;i++){const t=i*ux+j*uy,d=-i*uy+j*ux,w=Math.min((3+3.4*n)*(1+(Math.floor(t/5)%2?.16:0)),(L-t)*.6);if(t<4||t>L||Math.abs(d)>w+1)continue;
            p(h.x+i,h.y+j,Math.abs(d)>w?'#1c4f8f':d<-w*.3?'#ffffff':d<w*.25?'#a6e8ff':d<w*.65?'#57c1f0':'#2a7fc4')}}
        if(k>=9&&k<18&&h)for(let i=0;i<12;i++){const u=((k*.12+i*.083)%1),a=i*2.4+k*.08,r=34*(1-u);p(h.x-10+Math.cos(a)*r,h.y-12+Math.sin(a)*r,FX_C.ice[u>.6?3:2])} // frost gathers into it
        if(k===19)slash(p,1,{x:m-34,y:ST_G-30,r:46,w:20,from:-120,to:60,c:FX_C.ice,sweep:1,life:4});
        crack(p,k-20,m-12,74,FX_C.ice);ring(p,k-20,m-8,ST_G+2,8,64,FX_C.ice);star(p,k-20,m-10,ST_G-6,22,FX_C.ice,0);
        for(const[d,H,l,w,t]of[[-20,15,-.35,8,2],[-6,12,-.15,7,4],[8,15,.1,9,3],[22,12,.3,7,4],[36,15,.45,8,5],[47,9,.5,6,6]])crystal(p,k-20,m+d-4,H,l,w,t,18-t+fxRand(H,2)*5);
        bits(p,k-20,m-6,ST_G-8,30,FX_C.ice,{sp:5,up:3.4,seed:6});for(const[d,t]of[[-18,18],[-2,20],[14,21],[30,22]])bits(p,k-20-t,m+d,ST_G-16,10,FX_C.ice,{sp:2.4,up:1.2,seed:20+d,life:10});
        puff(p,k-6,HERO_AT+30,ST_G,8);puff(p,k-21,m-30,ST_G,10,FX_C.snow,5);puff(p,k-21,m+34,ST_G,9,FX_C.snow,8)},flash:20,shake:[20,6],under(p,k,m){for(const[d,H,l,w,t]of[[-13,50,-.16,13,1],[19,56,.13,14,2],[31,40,.28,11,3],[43,25,.42,9,4],[-25,26,-.42,9,3]])crystal(p,k-20,m+d,H,l,w,t,18-t+fxRand(H,2)*5)}},
    // heal: a mug of hot cocoa, and the warmth spreads out from it
    cocoa:{len:60,hero:[[{item:'mug',hand:[22,27],face:'calm'},6],[{item:'mug',hand:[23,25],face:'happy'},8],[{item:'mug',hand:[21,19],head:[0,0],face:'blink',body:[0,0]},3],[{item:'mug',hand:[21,17],head:[-1,0],face:'blink',body:[-1,0]},10],[{item:'mug',hand:[22,24],body:[0,1],face:'blink'},5],[{item:'mug',hand:[24,20],body:[0,-3],near:[0,-3],far:[0,-4],face:'happy',cape:-2},4],[{item:'mug',hand:[23,24],body:[0,1],face:'happy',cape:2},4],[{item:'mug',hand:[23,25],face:'happy'},14]],
      fx(p,k,m,h){const x=HERO_AT+33,y=ST_G-18;
        if(h&&k<17||h&&k>26&&k<60)for(let i=0;i<3;i++){const u=((k*.07+i*.33)%1);for(let q=0;q<4;q++)p(h.x+2+Math.sin(u*7+i*2+q*.4)*2,h.y-5-u*13-q,u<.5?'#ffffff':u<.8?'#d3ecff':null)} // steam
        for(const t of[27,32,37])ring(p,k-t,x,ST_G+1,6,34,FX_C.warm,.3,11);
        if(k>=27&&k<56)for(let i=0;i<22;i++){const s=fxRand(i,2)*16,u=(k-27-s)/13;if(u<0||u>1)continue;const X=x-22+fxRand(i,3)*44+Math.sin(u*6+i)*2,Y=ST_G-2-u*(30+fxRand(i,5)*14);p(X,Y,FX_C.warm[u<.4?3:u<.75?2:1]);if(i%2)p(X,Y+1,FX_C.warm[1])}
        for(const[d,t,e]of[[-20,30,0],[12,33,3],[-5,37,-6],[19,41,-2]]){const u=k-t;if(u>=0&&u<15&&!(u>11&&u%2))draw(p,HEART,HK,Math.round(x+d+Math.sin(u/2.6)*1.6)-3,Math.round(ST_G-32+e-u*1.25))}}},
    // double gold: ring the golden bell and coins come down with the snow
    bell:{len:74,hero:[[{body:[-1,2],hand:[15,27],blade:35,cape:1},4],[{body:[0,-1],hand:[24,15],blade:-72,face:'shout',cape:-2,farHand:[23,20]},6],[{body:[0,0],hand:[24,15],blade:-72,face:'happy',farHand:[22,22]},16],[{body:[0,-5],hand:[25,15],blade:-72,near:[0,-5],far:[0,-6],face:'happy',cape:-2,farHand:[24,18]},4],[{body:[0,2],hand:[24,19],blade:-72,face:'happy',cape:3,farHand:[22,23]},3],[{hand:[25,16],blade:-72,face:'happy',farHand:[22,24]},26],[{hand:[23,22],blade:-55},4]],
      fx(p,k,m){const cx=100;
        glint(p,k-5,HERO_AT+52,ST_G-50,5);
        if(k>=8&&k<66){const d=k-8,y=d<4?-26+d*9:k>60?10-(k-60)**2*1.2:[12,9,10][Math.min(2,d-4)],sw=d>6&&k<56?Math.sin((d-6)*.72)*(1-(d-6)/60)*7:0; // the bell drops in and swings from its bow
          BELL.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;const lag=c==='o'&&j>18||j>18?-1.5:1;p(cx-14+i+sw*j/BELL.length*lag,y+j-Math.abs(sw)*.12*Math.abs(i-14)/14,BK[c])}));
          for(const t of[16,25,34]){const u=k-t;for(const s of[-1,1])if(u>=0&&u<9)for(let a=-36;a<=36;a+=1.4){if(u>4&&fxRand(Math.floor(a/9),t)<(u-4)*.2)continue;const q=a*Math.PI/180,R=17+u*5;p(cx+s*Math.cos(q)*R,y+13+Math.sin(q)*R,FX_C.gold[u<3?3:u<6?2:1]);p(cx+s*Math.cos(q)*(R-1),y+13+Math.sin(q)*(R-1),FX_C.gold[1])}}}
        for(let i=0;i<34;i++){const t=17+i*1.05+fxRand(i,6)*3,u=k-t;if(u<0||u>26)continue;const x=8+((i*61)%184),land=ST_G+1+(i%4)*3,f=u*u*.42+u*1.6,fall=-8+f;let y=fall;
          if(fall>land){const t0=(-1.6+Math.sqrt(2.56+1.68*(land+8)))/.84,b=u-t0;y=b<7?land-Math.max(0,3.4*b-.5*b*b):land}if(u>20&&u%2)continue;const c=COIN[Math.floor(u*.8+i)%4];draw(p,c,CK,Math.round(x-c[0].length/2),Math.round(y)-7);if(y>=land&&u%9===i%9)glint(p,1,x,y-5,2)}
        if(k>30&&k<70)for(let i=0;i<6;i++)glint(p,(k+i*5)%22,HERO_AT+14+fxRand(i,8)*40,ST_G-6-fxRand(i,9)*38,2)}},
  };

  const _lift={},lift=c=>_lift[c]||(_lift[c]='#'+[1,3,5].map((i,k)=>Math.round(parseInt(c.slice(i,i+2),16)*.55+[255,244,216][k]*.45).toString(16).padStart(2,'0')).join(''));
  const at=(list,k)=>{for(const[p,d]of list){if(k<d)return p;k-=d}return null};
  const total=l=>l.reduce((a,[,d])=>a+d,0);
  const loop=(l,k)=>at(l,k%total(l));
  // each pose of the monster on screen is drawn once and kept, for the last two monsters. A monster with its own drawing box (w) is big,
  // so a worker draws its poses ahead (js/draw-help.js); while one is not here yet, the last picture stays a moment longer
  const _kept=new Map();const posed=(M,p,mon)=>{let K=_kept.get(M);if(!K){K={pics:new Map(),last:null,waits:null};_kept.set(M,K);if(_kept.size>2)_kept.delete(_kept.keys().next().value);if(M.w&&typeof DrawHelp!=='undefined')K.waits=DrawHelp.want(mon,M,(q,rows)=>K.pics.set(q,rows))}
    let s=K.pics.get(p);if(!s){if(K.last&&K.waits&&K.waits.has(p))return K.last;K.pics.set(p,s=M.draw(p))}return K.last=s};
  // events: [time, 'hero' or 'mon', move] . Draws one moment.
  function frame(show,t,look={},mon='snowball'){
    const g=land(show.area||1).map(r=>r.slice()),p=pen(g),ev=show.events,M=MONSTERS[mon];
    const last=w=>{let b=null;for(const e of ev)if(e[1]===w&&e[0]<=t)b=e;return b};
    // a mythic weapon in its final form has attacks of its own (js/wear/myth-blows.js), and evolved companions fly along
    const blow=typeof MythBlows!=='undefined'?MythBlows.of(look):null,hits=e=>blow&&e[1]==='hero'&&(e[2]==='attack'||e[2]==='word');
    const he=last('hero'),me=last('mon');let hp=null,hk=0,sk=null,mp=null,mk=0,mv=null;
    if(he){hk=t-he[0];sk=SKILLS[he[2]];hp=at(blow&&(he[2]==='attack'||he[2]==='word')&&blow.hero(he[2])||(sk?sk.hero:HERO_MOVES[he[2]]),hk)}const big=ev.filter(e=>e[1]==='pass'&&PASSIVES[e[2]].hero&&e[0]<=t&&t-e[0]<PASSIVES[e[2]].len&&!(he&&he[0]>e[0])).pop();if(big){const q=at(PASSIVES[big[2]].hero,t-big[0]);if(q)hp=q}
    hp=hp||loop(HERO_MOVES.idle,t);
    if(me){mk=t-me[0];mv=me[2];mp=at(M.moves[mv],mk);if(!mp&&mv==='escape')mp='gone'}else if(show.wait&&(show.events.length||show.empty))mp='gone';mp=mp||loop(M.moves.idle,t);
    const mx=MON_AT+(mp.dx||0),shadow=(x,w)=>{for(let i=-w;i<=w;i++)for(let j=0;j<3;j++)if((i/w)**2+((j-1)/1.6)**2<1)p(x+i,ST_G+j,'#9db4dc')};
    const field={p,G:ST_G,X:MON_AT-2,Y:ST_G-24,H:HERO_AT,...tools};for(const e of ev)if(hits(e)&&t>=e[0])blow.under(field,t-e[0],e[2]);
    for(const e of ev){const s=e[1]==='hero'&&SKILLS[e[2]];if(s&&s.under&&t>=e[0])s.under(p,t-e[0],MON_AT)}
    if(me&&M.boss&&typeof BOSS_BACK!=='undefined'&&BOSS_BACK[mon])BOSS_BACK[mon](p,mv,mk,t); // a boss can bring its own sky
    for(const e of ev){const s=e[1]==='pass'&&PASSIVES[e[2]];if(s&&s.under&&t>=e[0])s.under({...tools,p,g,look,at,mx:MON_AT,tier:e[3]||1},t-e[0])}
    if(mp!=='gone'){shadow(mx,(M.boss?Math.max(8,42-(mp.y||0)*.35):17-Math.min(13,((mp.y||0)+(mp.rise||0))*.5))*(mp.size||1));if(M.under)M.under(p,mp,mx,ST_G);
      const W=M.w||MON_W,H=M.h||MON_H,s=posed(M,mp,mon),soft=me&&/hurt|stun|escape/.test(mv);const G=M.g||MON_G,X0=M.x||MON_X,flat=big&&PASSIVES[big[2]].squash?PASSIVES[big[2]].squash(t-big[0]):1,wide=1+(1-flat)*.5; // a passive can press the monster flat
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=flat===1?x:Math.round(X0+(x-X0)/wide),b=flat===1?y:Math.round(G-(G-y)/flat),c=s[b]&&s[b][mp.flip?W-1-a:a];if(c)p(mx-X0+x,ST_G-G+y+2-(M.boss?mp.y||0:mp.rise||0),soft&&mk<1?lift(c):c)}}
    const hx=HERO_AT+(hp.dx||0),hy=ST_G-52-(hp.dy||0);shadow(hx+33+(hp.body?hp.body[0]:0),12-Math.min(6,(hp.dy||0)*.2));
    const legend=typeof LegendArt!=='undefined',petMove=he&&he[2]==='attack'&&hk<12?'hop':he&&he[2]==='victory'&&hk<20?'cheer':'idle',great=legend&&!show.hide&&LegendArt.wide(look)&&!hp.item,bigPet=great&&LegendArt.worn(look).includes('pet');
    if(great){if(bigPet)shadow(HERO_AT+16,13);for(const[x,y,c]of LegendArt.scene(look,hp,t,bigPet?{x:-3,y:38+(hp.dy||0),move:petMove,k:petMove==='idle'?t:hk}:null))p(hx+HERO_X+x,hy+HERO_Y+y,c)}
    else if(!show.hide)heroPixels(look,typeof LEGENDS!=='undefined'&&LEGENDS[look.back]?{...hp,clock:t/20,fx:t>>2}:look.evo?{...hp,fx:t>>2}:hp).forEach((r,y)=>r.forEach((c,x)=>p(hx+x,hy+y,c)));
    // the pet stays put beside the character, drawn in front so wings and back pieces never hide it: it hops along with an attack and cheers at a win
    if(!show.hide&&!bigPet&&look.pet&&typeof PETS!=='undefined'&&PETS[look.pet]){const mv=petMove,q=petPixels(look.pet,mv,mv==='idle'?t:hk,petStep(look)),top=ST_G+2-(PET_H-1);
      shadow(HERO_AT+12,7);q.forEach((r,y)=>r.forEach((c,x)=>p(HERO_AT+x,top+y,c)))}
    // a skill that stays up for a while (the snow fort): show.fort = how many hits it still blocks, show.fortAt = when it last blocked one
    for(const k in SKILLS)if(SKILLS[k].stay&&show[k]!=null)SKILLS[k].stay(p,t,show[k],show[k+'At'],{hp,hx,hy,mon:MON_AT,he});
    const b=hp.body||[0,0],hd=hp.hand||[20,25],hand={x:hx+HERO_X+b[0]+hd[0],y:hy+HERO_Y+b[1]+hd[1],a:(hp.blade==null?-45:hp.blade)*Math.PI/180};
    for(const e of ev){const k=t-e[0];if(k<0)continue;const s=e[1]==='hero'&&SKILLS[e[2]],mine=hits(e);if(mine)blow.fx(field,k,e[2]);if(mine&&blow.own)continue;if(s&&k<=s.len+30)s.fx(p,k,MON_AT,e===he?hand:null);
      if(e[1]==='hero'&&e[2]==='attack'){star(p,k-5,MON_AT-18,ST_G-20,8,FX_C.gold);bits(p,k-5,MON_AT-16,ST_G-20,8,FX_C.gold,{sp:2,life:8})}
      if(e[1]==='pass'&&PASSIVES[e[2]]&&k<=PASSIVES[e[2]].len)PASSIVES[e[2]].fx({...tools,p,g,look,at,mx:MON_AT,tier:e[3]||1,hand},k);
      if(e[1]==='mon'&&!(e[3]&&k>=e[3]))monFx(p,mon,e[2],k); /* e[3]: the attack was blocked when it landed, so its effect stops there */if(e[1]==='gold')gold(p,k,e[2])}
    if((M.boss||M.fx)&&me&&mp!=='gone'&&mk>=total(M.moves[mv]))monFx(p,mon,'idle',t); // the idle effects play between moves (steam, zzz, glints)
    for(let i=0;i<26;i++){const v=.35+fxRand(i,12)*.5,y=(fxRand(i,11)*ST_H+t*v)%ST_H;p(fxRand(i,10)*ST_W+Math.sin(t/14+i)*4,y,v>.6?'#ffffff':'#b9cdf0')}
    if(me&&M.shake&&M.shake[mv]){const k=mk-M.shake[mv];if(k>=0&&k<8){const d=[4,-3,3,-2,2,-1,1,0][k];return[...Array(ST_H)].map((_,y)=>g[Math.max(0,Math.min(ST_H-1,y+d))])}}
    // one white-hot picture on the biggest blow, and a short shudder
    if(sk&&sk.shake){const k=hk-sk.shake[0];if(k>=0&&k<sk.shake[1]){const d=[3,-2,2,-1,1,0][k];return[...Array(ST_H)].map((_,y)=>g[Math.max(0,Math.min(ST_H-1,y+d))])}}
    for(const e of ev)if(e[1]==='pass'&&PASSIVES[e[2]].shakes)for(const[a,n]of PASSIVES[e[2]].shakes){const k=t-e[0]-a;if(k>=0&&k<n){const d=[4,-3,3,-2,2,-1,1,0][Math.min(7,Math.floor(k*8/n))];return[...Array(ST_H)].map((_,y)=>{const q=y+d;return g[q<0?-q:q>=ST_H?2*ST_H-2-q:q]})}}
    return g;
  }
  // coins spill out where the monster stood, bounce, then fly to the student. n coins; all home after goldTime(n)
  const goldTime=n=>26+n;
  const tools={bits,puff,star,slash,ring,crystal,glint,draw,COIN,CK,HEART,HK,lift,ST_W,ST_H,ST_G,HERO_AT};
  function gold(p,k,n){
    const hx=HERO_AT+33,hy=ST_G-20;
    for(let i=0;i<n;i++){const x0=MON_AT+4,y0=ST_G-20,x1=MON_AT-26+(i*37%58),g=ST_G+2+i%3*3,go=17+i;if(k<0)return;
      const b=k-go;if(b>=8){glint(p,b-8,hx-6+fxRand(i,3)*12,hy-6+fxRand(i,4)*12,2);continue}
      let x,y;if(b>=0){const u=(b/8)**1.7;x=x1+(hx-x1)*u;y=g-4+(hy-g+4)*u-Math.sin(u*3.14)*(16+i%3*6)}
      else{const u=Math.min(1,k/9);x=x0+(x1-x0)*Math.min(1,k/13);y=k<9?y0+(g-4-y0)*u*u-Math.sin(u*3.14)*(20+i%4*5):g-4-Math.max(0,Math.sin((k-9)/5*3.14))*(k<14?5:0)}
      const c=COIN[Math.floor(k*.7+i)%4];draw(p,c,CK,Math.round(x-c[0].length/2),Math.round(y)-3)}
  }
  // the ice king's moves: when the throne lands, and what flies
  function kingFx(p,mv,k){
    const x=MON_AT,crown=(X,Y,a)=>{const T=pxSheet(52,52);kingCrown(T,26,30,a);T.done().forEach((r,j)=>r.forEach((c,i)=>p(X-26+i,Y-30+j,c)))};
    if(mv==='arrive'){
      if(k<17)for(let i=-(6+k*2);i<=6+k*2;i++)for(let j=0;j<3;j++)if((i/(6+k*2))**2+((j-1)/1.6)**2<1)p(x+i,ST_G+j,'#8ba3cf'); // a growing shadow says where
      if(k>=12&&k<17)for(let i=0;i<9;i++)for(let j=0;j<16;j++)p(x-34+i*9,(k-13)*20-30+j+fxRand(i)*26,FX_C.ice[2+(j>10)]);
      crack(p,k-17,x,60,FX_C.ice);ring(p,k-17,x,ST_G+2,30,90,FX_C.snow,.22,10);for(const s of[-1,1]){puff(p,k-17,x+s*40,ST_G,13,FX_C.snow,s+4);puff(p,k-18,x+s*56,ST_G,8,FX_C.snow,s+9)}bits(p,k-17,x,ST_G-4,34,FX_C.snow,{sp:5.5,up:3,seed:4,life:15});
      if(k>=24&&k<36){const u=(k-24)/12;crown(x-9+Math.sin(u*5)*3,-14+u*u*38,u*360)} // and here comes the crown
      star(p,k-36,x-8,ST_G-72,9,FX_C.gold);glint(p,k-63,x-8,ST_G-80,5)}
    if(mv==='idle')return;
    if(mv==='stomp'){
      if(k>=4&&k<13)for(let i=0;i<16;i++){const u=(k*.13+i*.0625)%1,a=i*2.4,r=58*(1-u);p(x+Math.cos(a)*r,ST_G-20+Math.sin(a)*r*.6,FX_C.ice[u>.6?3:2])}
      if(k>=12&&k<25)for(let i=0;i<46;i+=3)p(x-92+i+((k/2|0)%2),ST_G+4,'#57c1f0'); // where it will hit
      puff(p,k-12,x-26,ST_G,9);puff(p,k-12,x+28,ST_G,9,FX_C.snow,3);
      crack(p,k-25,x-30,100,FX_C.ice);ring(p,k-25,x-4,ST_G+2,30,110,FX_C.ice,.2,11);star(p,k-25,x-34,ST_G-4,15,FX_C.ice,0);bits(p,k-25,x-20,ST_G-6,30,FX_C.ice,{sp:5,up:3.2,seed:6});
      // spikes run along the ground to the student, each taller than the last
      [0,1,2,3,4,5].forEach(i=>{const w=1+i*1.5,X=x-46-i*13;crystal(p,k-25,X,13+i*5,-.16-.04*(i%2),8+i,w,17-i);puff(p,k-25-w,X,ST_G,5,FX_C.snow,i);bits(p,k-42-i*.5,X,ST_G-14,7,FX_C.ice,{sp:2,up:1,seed:30+i,life:9})});
      star(p,k-33,HERO_AT+38,ST_G-20,13,FX_C.ice)}
    if(mv==='bellow'){
      const mx=x-34,my=ST_G-42;
      if(k>=5&&k<20)for(let i=0;i<26;i++){const u=(k*.09+i*.0385)%1,r=70*(1-u)+4,a=2.5+fxRand(i,2)*1.4;for(let q=0;q<4;q++)p(mx+12+Math.cos(a)*(r+q),my+Math.sin(a)*(r+q)*.7,FX_C.snow[u>.5?3:2])} // the whole sky goes in
      if(k>=20&&k<42){const reach=Math.min(1,(k-19)/5),fade=k>37?(k-37)/5:0;
        for(let i=0;i<120;i++){const u=((k*.12+fxRand(i,1))%1);if(u>reach||fxRand(i,7)<fade)continue;const X=mx-u*118,sp=5+u*30,Y=my+u*14+(fxRand(i,2)-.5)*2*sp+Math.sin(k*.9+i)*1.5,l=3+fxRand(i,3)*9;if(Y>ST_G+4)continue;
          if(i%7===0)for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){if(Math.abs(a)+Math.abs(b)<3)p(X+a,Y+b,a+b<0?'#ffffff':'#a6e8ff')}else for(let q=0;q<l;q++)p(X+q,Y-q*.12,i%3?(q<l*.4?'#ffffff':'#c4ecff'):'#6fcdf4')}
        for(let i=0;i<5;i++)puff(p,(k*1.0+i*2)%9,mx-8-i*25*reach,my+10+i*5+fxRand(i+k,4)*8,5+i*2.2,FX_C.snow,i+(k/9|0)*7)}
      if(k>=24&&k<42&&k%5===0)star(p,1,HERO_AT+40,ST_G-24,8,FX_C.ice)}
    if(mv==='hurt'||mv==='escape'&&k<14)bits(p,k,x-26,ST_G-50,16,FX_C.ice,{sp:3,seed:2});
    if(mv==='escape'){ // the crown spins off, bounces once and rocks to a stop, left behind
      const gx=x-52;let X,Y,a;if(k<12){const u=k/12;X=x-8+(gx+8-x)*u;Y=ST_G-72+u*u*64-Math.sin(u*3.14)*26;a=-u*540}else if(k<20){const u=(k-12)/8;X=gx-u*6;Y=ST_G-8-Math.sin(u*3.14)*13;a=-u*180-180}else{const u=k-20;X=gx-6;Y=ST_G-6;a=Math.sin(u*.8)*18*Math.exp(-u/10)}
      crown(X,Y,a);puff(p,k-12,gx,ST_G,6);if(k>28)for(let i=0;i<3;i++)glint(p,(k+i*7)%21,gx-16+i*11,ST_G-16-i%2*6,3);
      for(let i=0;i<8;i++){puff(p,k-45-i*2,x-30+i*i*1.9+i*4,ST_G,8,FX_C.snow,i);bits(p,k-45-i*2,x-34+i*i*1.9+i*4,ST_G,6,FX_C.snow,{sp:2.5,seed:i,dir:-1,life:8})}}
  }
  // what the monsters' own moves throw about
  function monFx(p,mon,mv,k){
    if(mon==='king')return kingFx(p,mv,k);
    if(MONSTERS[mon].boss)return BOSS_FX[mon](p,mv,k,{puff,star,bits,ring,crack,glint});
    if(MONSTERS[mon].fx)return MONSTERS[mon].fx(p,mv,k,{x:MON_AT,G:ST_G,H:HERO_AT,puff,star,bits,ring,glint,FX_C,fxRand});
    const x=MON_AT;
    if(mon==='snowball'){
      if(mv==='arrive'){for(let i=0;i<12;i+=2)puff(p,k-i,x+94-i*8,ST_G,3+i*.35,FX_C.snow,i);puff(p,k-12,x,ST_G,9)}
      if(mv==='idle')return;
      if(mv==='attack'){const ball=(bx,by,r)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d<=r+.9)p(bx+i,by+j,d>r?'#4a5f96':i+j<-r*.3?'#ffffff':i+j<r*.7?'#deeafb':'#b3cbef')}};
        if(k>=3&&k<10)ball(x+32,ST_G-38,Math.min(5,2+(k-3)*.8));if(k>=10&&k<15){const u=(k-10)/5;ball(x-34-u*64,ST_G-19-Math.sin(u*3.1)*13,5);for(let i=1;i<9;i++)if(i%2)p(x-30-u*64+i*2.4,ST_G-19-Math.sin(Math.max(0,u-i*.03)*3.1)*13,'#deeafb')}
        star(p,k-15,HERO_AT+44,ST_G-22,10,FX_C.snow);bits(p,k-15,HERO_AT+42,ST_G-22,20,FX_C.snow,{sp:3,seed:4});puff(p,k-15,HERO_AT+42,ST_G-14,8)}
      if(mv==='hurt')bits(p,k,x-8,ST_G-22,14,FX_C.snow,{sp:2.6,seed:2});
      if(mv==='escape'){bits(p,k,x-8,ST_G-22,14,FX_C.snow,{sp:2.6,seed:2});bits(p,k-14,x+6,ST_G-18,44,FX_C.snow,{sp:4.4,up:3,seed:5,life:14});puff(p,k-14,x+6,ST_G-8,18);puff(p,k-15,x+6,ST_G,13,FX_C.snow,4);for(let i=0;i<5;i++)puff(p,k-26-i*2,x+10+i*16,ST_G,5,FX_C.snow,i)}
    }else if(mon==='fox'){
      if(mv==='arrive'){for(let i=0;i<6;i++)bits(p,k-i*2,x+84-i*14,ST_G-26-(i%2)*9,5,FX_C.ice,{sp:1.2,up:.6,g:.12,seed:30+i,life:10});puff(p,k-6,x+34,ST_G,5);puff(p,k-11,x-6,ST_G,9)}
      if(mv==='attack'){glint(p,k-5,x-18,ST_G-34,3,FX_C.ice);puff(p,k-9,x+8,ST_G,7);for(const[s,q]of[[0,0],[7,1],[14,2]])slash(p,k-11-q*.5,{x:HERO_AT+62,y:ST_G-30+s*.7,r:24-q*2,w:5,from:-20,to:-190,c:FX_C.ice,sweep:1,life:5});star(p,k-11,HERO_AT+44,ST_G-22,9,FX_C.ice)}
      if(mv==='hurt')bits(p,k,x-8,ST_G-24,10,FX_C.ice,{sp:2.4,seed:2});
      if(mv==='escape'){bits(p,k-8,x+30,ST_G-46,30,FX_C.ice,{sp:3.4,seed:5,life:15});star(p,k-8,x+30,ST_G-46,13,FX_C.ice);puff(p,k-29,x+10,ST_G,7);puff(p,k-33,x+50,ST_G,6)}
    }else{
      if(mv==='attack'){puff(p,k-9,x,ST_G,7);for(let i=0;i<4;i++)puff(p,k-11-i,x-28-i*10,ST_G,6,FX_C.snow,i+3);star(p,k-12,HERO_AT+42,ST_G-12,11,FX_C.snow);bits(p,k-12,HERO_AT+42,ST_G-8,18,FX_C.snow,{sp:3,seed:8})}
      if(mv==='hurt')bits(p,k,x-8,ST_G-24,10,FX_C.snow,{sp:2.4,seed:2});
      if(mv==='escape'&&k>=3){ // the scarf flutters down and stays behind
        const u=Math.min(1,(k-3)/17),sx=x-8+Math.sin(u*9)*9*(1-u),sy=ST_G-46+u*u*46,R=MON_C.red,W=MON_C.white;if(k<46||k%2&&k<54)for(let i=0;i<34;i++){const yy=sy+Math.sin(i/4+k*.5*(1-u))*(4*(1-u)+(u===1?.8:1));for(let j=-3;j<=2;j++)p(sx-10+i,yy+j,j===-3||j===2?'#4a1a2a':(Math.floor(i/4)%2?W:R)[j<-1?3:j<1?2:1])}
        if(k>18)puff(p,k-20,x+2,ST_G,5)}
    }
  }
  return{frame,SKILLS,total,goldTime,tools:{...tools,crack}};
})();
if(typeof module!=='undefined')module.exports=Object.assign(globalThis,{fxRand,FX_C,LANDS,LANDS_UP}),module.exports={Stage,LANDS,LANDS_UP,ST_W,ST_H,ST_G};
