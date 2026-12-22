'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../fight-art.js'));
// Area 7: the top of the highest mountain, on a clear winter night. The clouds are a moonlit sea far below, a few dark peaks
// stand out of it like islands, the Milky Way leans across the sky with Orion beside it, and somebody is awake in the observatory.
LANDS[7]=function({g,p,rand,W,H,G}){
  const sky=['#07050f','#0b0818','#110c23','#181130','#21173f','#2d1f51','#3d2a65','#533a7b'],SEA=66;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=y/SEA*7.2,i=Math.floor(b);g[y][x]=sky[Math.min(7,i+((b-i)>.74&&(x+y)%2?1:0))]}
  // ---- the Milky Way: soft noise along a leaning line, in four steps, with dark lanes through the middle
  const noise=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),q=(m,n)=>rand(m*57+n*131+900,s);
    return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b};
  const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],milk=['#1f1640','#33245f','#4f3b86','#7a65b3','#b3a3dc'];
  const ux=Math.cos(-.66),uy=Math.sin(-.66),band=(x,y)=>{const a=(x-46)*ux+(y-32)*uy,d=-(x-46)*uy+(y-32)*ux+Math.sin(a*.05)*3;return[a,d]};
  for(let y=0;y<SEA+4;y++)for(let x=0;x<W;x++){const[a,d]=band(x,y);if(Math.abs(d)>30)continue;
    const n=noise(a*.11+20,d*.17+20,3)*.62+noise(a*.27+40,d*.36+40,5)*.38,core=Math.exp(-((d/11)**2)),wide=Math.exp(-((d/19)**2));
    const lane=Math.exp(-(((d-2-Math.sin(a*.09)*4)/3)**2))*(.35+noise(a*.16,d*.3,8)*.75);
    let v=(core*.62+wide*.42)*(.42+n*1.02)-lane*.62;v*=1-Math.max(0,(y-44)/26);v*=Math.max(0,Math.min(1,(108-x)/16)); // it sinks into the haze above the clouds
    const t=v*5.2+(BAY[y&3][x&3]/16-.5)*.8,i=Math.floor(t);if(i>0)g[y][x]=milk[Math.min(4,i-1)]}
  // stars: thick inside the band, thin outside, a few with a cross of light
  for(let i=0;i<150;i++){const a=rand(i,41)*170-85,d=(rand(i,42)+rand(i,43)-1)*20,x=46+a*ux-d*uy,y=32+a*uy+d*ux;if(y<58&&x<100)p(x,y,i%5===0?'#ffffff':i%3?'#a596d2':'#d8cdf4')}
  for(let i=0;i<64;i++){const y=rand(i,1)*58,x=rand(i)*W;if(x>100&&x<138&&y<50)continue;p(x,y,i%6===0?'#ffffff':i%3?'#6a5b9c':'#a99bd0')}
  const cross=(x,y,c,q,r=1)=>{p(x,y,c);for(let i=1;i<=r;i++)for(const[a,b]of[[i,0],[-i,0],[0,i],[0,-i]])p(x+a,y+b,q)};
  cross(178,14,'#ffffff','#8f80c4');cross(190,38,'#ffe9c4','#8a6f8e');cross(28,8,'#ffffff','#a99bd0');
  // ---- Orion: the red shoulder, the blue foot, the belt of three, the little sword under it. Empty sky round him so he can be found
  const ox=106,oy=8,O=[[3,4,'#ff9a5c','#a8502e',1],[20,6,'#dbe6ff','#6f7ec4',1],[9.6,21,'#ffffff','#7f8fd0',0],[12.6,19.6,'#ffffff','#7f8fd0',0],[15.6,18.2,'#ffffff','#7f8fd0',0],[6,36,'#e6ecff','#6674b8',0],[24,34,'#a9ccff','#4f78c8',1],[12,1,'#c6cdf2','#5a5c9c',0]];
  for(const[a,b,c,q,r]of O){const x=Math.round(ox+a),y=Math.round(oy+b);for(let j=0;j<2;j++)for(let i=0;i<2;i++)p(x+i,y+j,c);if(r)for(const[i,j]of[[0,-1],[1,-1],[0,2],[1,2],[-1,0],[-1,1],[2,0],[2,1]])p(x+i,y+j,q);else if(q)p(x+2,y+1,q),p(x+1,y+2,q)}
  p(ox+13,oy+25,'#cdb8ee');p(ox+13,oy+27,'#f0b8d8');p(ox+14,oy+27,'#c890c0');p(ox+14,oy+29,'#b0a4dc');
  // Sirius, down along the line of the belt
  cross(94,48,'#ffffff','#8fb4f4',2);p(93,47,'#8fb4f4');p(95,49,'#8fb4f4');p(95,47,'#8fb4f4');p(93,49,'#8fb4f4');
  // ---- the sea of clouds, far rows first, with peaks like islands standing between the rows
  // each row is a bank of wide soft pillows melted together, lit from the upper left, and fading into haze lower down
  const row=(base,rx,ry,step,s,tone)=>{const l=[];for(let k=-1;k*step<W+step*2;k++){const q=.55+rand(k+5,s+1)*.75,cx=k*step+rand(k+5,s)*step*.9;l.push([cx,base+3-rand(k+5,s+2)*ry*.5,rx*q,ry*(.6+q*.5)]);
      l.push([cx+(rand(k+5,s+3)-.5)*rx*1.6,base+2-ry*q*.55,rx*q*.42,ry*q*.62])}
    for(let x=0;x<W;x++){const near=l.filter(b=>Math.abs(x-b[0])<b[2]);let deep=0;for(let y=Math.floor(base-ry*2.4);y<G+2;y++){let sw=0,sx=0,sy=0,sz=0;
      for(const b of near){const nx=(x-b[0])/b[2],ny=(y-b[1])/b[3],d=nx*nx+ny*ny;if(d>1)continue;const nz=Math.sqrt(1-d),k=Math.exp(nz*b[3]*.7);sw+=k;sx+=nx*k;sy+=ny*k;sz+=nz*k}
      if(!sw&&!deep&&y<base+3)continue;deep++;const lum=sw?-.5*sx/sw-.7*sy/sw+.42*sz/sw:.1,haze=Math.max(0,(y-base)/ry-.1)*.5,t=(lum-haze)*3.1+.55+(BAY[y&3][x&3]/16-.5)*.5;
      g[y][x]=tone[Math.max(0,Math.min(3,Math.floor(t)))]}}};
  const peak=(cx,base,h,k=1)=>{for(let j=0;j<=h;j++){const l=j*.95*k+rand(j,cx)*1.6,r=j*.8*k+rand(j,cx+1)*1.6;for(let x=-l;x<=r;x++){const y=base-h+j,snow=j<h*.55+((Math.round(x)&3)-1.5)*1.5;
      p(cx+x,y,x<-j*.08?(snow?'#6b66a4':'#2c2450'):snow&&x<j*.25?'#39306a':'#17102c')}}};
  row(68,13,4,11,60,['#372a5f','#463a7a','#5b5094','#8176b8']);
  peak(24,76,17,1.05);peak(118,74,11,1.15);peak(133,75,7,1.2);peak(168,78,22,1);peak(180,78,13,1.1);
  row(74,19,5.4,15,70,['#403874','#524c8e','#6d6bac','#9a99d2']);
  peak(66,84,12,1.15);
  row(82,26,7,21,80,['#4d4a88','#6564a4','#8586c2','#b3b8e4']);
  row(91,34,7,26,90,['#5f60a2','#7b7fbc','#9fa5d8','#bfc7ea']);
  // ---- the observatory on its snowy rock: a white dome, the slit rolled open, the lamp on inside and the telescope looking out
  const X=88,B=G-5,dome=['#6a6a9e','#a3a8d2','#dfe4f8','#ffffff'];
  for(let j=0;j<11;j++){const l=17+j*1.1+rand(j,51)*2,r=17+j*.9+rand(j,52)*2;for(let x=-l;x<=r;x++)p(X+x,B-3+j,j<2?(x<4?'#ffffff':'#d3d8f0'):x<-l*.45?'#8f90c0':(Math.round(x)*5+j*3)%11<4?'#3a3260':'#554d84')}
  for(let j=0;j<11;j++)for(let i=-12;i<=12;i++){const u=i/12;p(X+i,B-3-j,j===10?dome[u<0?2:1]:j===9?'#4d4a7c':u<-.62?dome[3]:u<.05?dome[2]:u<.6?dome[1]:dome[0])}
  for(let j=0;j<=15;j++)for(let i=-14;i<=14;i++){const d=(i/14.4)**2+(j/14.8)**2;if(d>1)continue;const l=-.5*i/14.4+.62*j/14.8+.5*Math.sqrt(1-d);p(X+i,B-14-j,l>.78?dome[3]:l>.42?dome[2]:l>.08?dome[1]:dome[0])}
  for(let j=2;j<=15;j++){const c=2.6+j*.16,w=2.6;for(let i=-w-1;i<=w+1;i++){const x=c+i;if((x/14.4)**2+(j/14.8)**2>1)continue;p(X+x,B-14-j,Math.abs(i)>w?(i<0?'#8a8cc0':'#54507f'):j<5?'#ffd98a':j<10?'#ffb04e':'#e07a3c')}} // lamplight in the slit
  for(let q=0;q<13;q++)for(let w=-1;w<=1;w++)p(X+3+q*.62+w*.8,B-20-q*.8+w*.6,w<0?'#e6ecff':w?'#3d3a66':'#8f94c6'); // the telescope
  for(let j=0;j<7;j++)for(let i=-2;i<=1;i++)p(X-6+i,B-3-j,j===6&&(i===-2||i===1)?'#54507f':i===-2||i===1||j===6?'#6a6a9e':'#ffc66a'); // the door, and light on the step
  for(let i=-5;i<=1;i++)p(X-6+i,B-2,'#ffe6b4');p(X+7,B-8,'#ffc66a');p(X+8,B-8,'#ffc66a');p(X+7,B-7,'#ffb04e');p(X+8,B-7,'#ffb04e');
  // ---- the summit: snow, scored by the wind, and at each edge a drift it has carved into a curling lip
  for(let y=G-2;y<H;y++)for(let x=0;x<W;x++){const e=G-1+Math.round(Math.sin(x/17)*.8);if(y>=e)g[y][x]=y===e?'#ffffff':y<e+9?'#dfe0f6':(x+y)%2&&y<e+11?'#dfe0f6':'#b9b8df'}
  for(let i=0;i<13;i++){const y=G+3+Math.floor(rand(i,33)*13),x=rand(i,34)*W,l=6+rand(i,35)*16;for(let q=0;q<l;q++){p(x+q,y-(q>l*.6?1:0),y<G+9?'#bfbfe4':'#9e9dcd');if(q>1&&q<l-2)p(x+q,y+1-(q>l*.6?1:0),'#f6f6ff')}}
  const drift=(x0,s,h,w)=>{for(let j=0;j<=h;j++){const u=j/h,far=u<.66?w*(1-u/.66)**1.6+w*.2:w*.2+(u-.66)*h*.95-Math.max(0,u-.9)*h*1.6; // hollow below, a lip above
    for(let i=0;i<=far;i++){const v=far-i,groove=(j*2+Math.floor(i*.5))%9<2;p(x0+s*i,G+1-j,u>.9||v<1?'#ffffff':u>.66&&u<.74?'#8f8dc2':groove?'#a5a4d2':v<w*.22?'#eceefc':i<w*.3&&u<.8?'#bcbbe0':'#d8d8f2')}}};
  drift(0,1,17,20);drift(W-1,-1,24,22);
};
if(typeof module!=='undefined')module.exports={};
