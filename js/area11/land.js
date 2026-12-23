'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../fight-art.js'));
// Area 11: the ember mine. Deep under a snowy mountain a cave as big as a town, lit from below: a river of lava, far down, and a thin fall
// of it at the back. An old rail bridge on wooden legs crosses it, and one small cart was left there with its lamp on. High on the left the
// roof has fallen in; one shaft of cold daylight comes down there, and the snow with it.
{
const kit=({g,p,rand,W,G,Y0,Y1})=>{ // everything the cave is made of. g[0] is row Y0
  const R=Math.round,hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,u)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>R(v+(y[i]-v)*Math.max(0,Math.min(1,u))).toString(16).padStart(2,'0')).join('')};
  const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],bay=(x,y)=>(BAY[y&3][x&3]+.5)/16;
  const box=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,typeof c==='function'?c(i,j):c)};
  const VX=94,LAVA=['#9c2b22','#d94c1e','#ff8a2a','#ffc34a','#fff0a8'],ICE=['#1f5f8e','#2fa3c4','#6fe0e6','#d8fff8'];
  // light in the air: three steps, broken up into dots
  const glow=(cx,cy,r,c,a=.5,sq=1)=>{for(let y=Math.max(Y0,R(cy-r*sq));y<=Math.min(Y1-1,cy+r*sq);y++)for(let x=Math.max(0,R(cx-r));x<=Math.min(W-1,cx+r);x++){const d=Math.hypot(x-cx,(y-cy)/sq)/r;if(d>=1)continue;const s=Math.floor((1-d)*3.4+bay(x,y)*.9-.3);if(s>0)g[y-Y0][x]=mix(g[y-Y0][x],c,a*Math.min(3,s)/3)}};
  // ---- rock: cut into flat faces. Each face has one tone; the edge that looks at the lava is warm. inside(x,y) says where it is
  const rock=(inside,o)=>{const{r,sz,sx=.8,seed,rim,lit=.0}=o,pts=new Map(),pt=(i,j)=>{const k=(i+500)*4096+j;if(!pts.has(k))pts.set(k,[(i+.15+rand(i*13+j*71+500,seed)*.7)*sz*sx,(j+.15+rand(i*37+j*17+900,seed+1)*.7)*sz,rand(i*7+j*29+300,seed+2)]);return pts.get(k)};
    for(let y=Y0;y<Math.min(G,Y1);y++)for(let x=0;x<W;x++){if(!inside(x,y))continue;const ci=Math.floor(x/sz/sx),cj=Math.floor(y/sz);let a=1e9,b=1e9,q=null,q2=null;
      for(let j=cj-1;j<=cj+1;j++)for(let i=ci-1;i<=ci+1;i++){const t=pt(i,j),d=Math.abs(x-t[0])/sx*.9+Math.abs(y-t[1])*.8+Math.hypot(x-t[0],y-t[1])*.4;if(d<a){b=a;q2=q;a=d;q=t}else if(d<b){b=d;q2=t}}
      const low=Math.max(0,(y-46)/48)*(1-Math.abs(x-VX)/150),f=q[2]*1.5+low*1.5+(typeof lit==='function'?lit(x,y):lit);let n=Math.max(0,Math.min(r.length-2,Math.floor(f)));
      if(b-a<1.25&&q2)n=q2[1]>q[1]+1&&low<.5||q2[0]>q[0]?Math.max(0,n-1):n+1;let c=r[Math.min(r.length-1,n)];
      if(!inside(x,y-1)&&y!==0)c=o.top||r[r.length-1];else{const s=x<VX?1:-1;if(rim&&(!inside(x+s,y)||!inside(x+s,y+1))&&(y>18||y<0))c=rim[y>62?1:0]}
      g[y-Y0][x]=c}};
  const F3=['#241a3a','#2e2145','#3a2a50','#4b365f'];
  const HX=40,open=(x,y,k=1)=>Math.hypot((x-HX)/(15*k),(y-3.5)/(8.5*k))+Math.abs(Math.sin(Math.atan2(y-3.5,x-HX)*3.5+.6))*.26-.1+Math.sin(Math.atan2(y-3.5,x-HX)*9)*.05;
  // ---- crystals: a bright side, a dark side, and a light of their own
  const crystal=(x,y,l,w,a)=>{const q=a*Math.PI/180,c=Math.cos(q),s=Math.sin(q);for(let t=0;t<=l;t+=.5){const h=w*(t>l*.72?(l-t)/(l*.28):.8+t/l*.25);for(let d=-h;d<=h;d+=.5){const u=d/Math.max(.6,h);p(x+c*t-s*d,y+s*t+c*d,u<-.45?ICE[3]:u<.1?ICE[2]:u<.6?ICE[1]:ICE[0])}}};
  const bunch=(x,y,k,dir)=>{glow(x+dir*4*k,y-3*k,24*k,'#2fb8d8',.42);for(const[a,l,w,o]of[[-62,9,1.6,3],[-128,8,1.5,-3],[-20,8,1.4,2],[-100,14,2.3,0],[-42,11,1.9,1]])crystal(x+o*k*(dir>0?1:-1),y,l*k,w*k,dir>0?a:-180-a)};
  const seam=(x,y,a)=>{glow(x,y-2,9,'#2fb8d8',.3);for(let i=-4;i<=5;i++)for(let j=0;j<3;j++)if(Math.abs(i-.5)+j*1.4<5)p(x+i,y+j,j?'#3c2850':'#8a6690');crystal(x-1,y,3,.8,a-40);crystal(x+2,y,3,.8,a+38);crystal(x,y,5.4,1.2,a)};
  const N1=['#1c1430','#251a3c','#312249','#43305a'];
  const nearL=(x,y)=>x<9+Math.sin(y*.19)*3+Math.max(0,y-66)*.32+Math.max(0,20-Math.max(0,y))*.5,nearR=(x,y)=>x>190+Math.sin(y*.17+1)*3-Math.max(0,y-66)*.3-Math.max(0,20-Math.max(0,y))*.5;
  const WD=['#2b1828','#4d2c34','#7a4a3e','#a86c48','#d99a62'];
  const post=(x,y0,w,s)=>{for(let y=y0;y<G;y++)for(let i=0;i<w;i++){const u=s>0?i/w:1-(i+1)/w,gr=(y*5+i*37+(y>>3)*11)%23;p(x+i,y,u>.8?WD[4]:u>.55?WD[3]:u>.2?WD[2]:WD[1]);if(gr<2||(i===2&&(y+40)%19<8))p(x+i,y,WD[u>.55?2:1])}};
  const beam=(xa,xb,y,h)=>{for(let x=xa;x<=xb;x++)for(let j=0;j<h;j++){p(x,y+j,j===0?'#e8f2ff':j===1?'#a9bfe6':j<3?WD[3]:j<h-1?WD[2]:WD[1]);if(j>1&&(x*7+j*31)%29<4)p(x,y+j,WD[1])}};
  const lamp=(x,y)=>{glow(x,y+5,26,'#ffa648',.5);p(x,y-3,'#6a5878');p(x,y-2,'#6a5878');p(x-1,y-1,'#6a5878');p(x+1,y-1,'#6a5878');box(x-2,y,5,2,i=>['#e0b46a','#b8863e','#b8863e','#7c5230','#4d2c34'][i]);box(x-2,y+2,5,6,(i,j)=>i===0||i===4?'#6a4028':j<1||j>4?LAVA[2]:i===2?'#fffbe0':LAVA[3]);box(x-3,y+8,7,2,i=>['#e0b46a','#e0b46a','#b8863e','#b8863e','#7c5230','#7c5230','#4d2c34'][i])};
  return{R,mix,bay,box,VX,LAVA,ICE,glow,rock,F3,HX,open,crystal,bunch,seam,N1,nearL,nearR,WD,post,beam,lamp};
};
LANDS[11]=function({g,p,rand,W,H,G}){
  const{R,mix,bay,box,VX,LAVA,ICE,glow,rock,F3,HX,open,crystal,bunch,seam,N1,nearL,nearR,WD,post,beam,lamp}=kit({g,p,rand,W,G,Y0:0,Y1:H});
  // ---- the air of the cave: warm haze low down, cold and dark under the roof
  const air=['#2c2a55','#383061','#47376b','#5a3f72','#714975','#8d5474','#ad626d','#d07a62','#f39c5c','#ffc274'];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=Math.abs(x-VX)/100,b=y/92*8.6-u*u*2.6-.4+bay(x,y)*.5-.25+Math.exp(-(((x-VX)/20)**2))*Math.max(0,(y-30)/60)*1.6;g[y][x]=air[Math.max(0,Math.min(9,Math.floor(b)))]}
  const col=(cx,w,top,s,wob=1)=>(x,y)=>{const n=Math.sin(y*.21+s)*1.6*wob+Math.sin(y*.57+s*2)*1*wob,t=top>0?(y-top)/(G-top):1;return y>=top+Math.abs(x-cx)*.35+Math.sin(x*.8+s)*1.2&&Math.abs(x-cx+n*.5)<w*(.55+t*t*.55)+n*.5};
  // farthest: needles and pillars, hardly darker than the haze
  const F1=['#7a4c76','#845178','#925a79','#a76877'];
  const far=[col(58,7,34,1),col(72,4,48,2),col(116,5,42,3),col(131,8,30,4),col(108,3,60,7),col(80,3,62,5)];
  for(const f of far)rock(f,{r:F1,sz:9,seed:11,rim:['#b97078','#e8966a'],top:'#b2707c'});
  // the cliff at the very back, a cave mouth in it, and the lava that comes out and falls
  const cliff=(x,y)=>{const d=x-VX;return y>18+Math.abs(d)*.5+Math.sin(x*.55)*1.6+Math.sin(x*1.3)*.8+(d>9?5:0)&&Math.abs(d)<19+(y-20)*.12+Math.sin(y*.24)*2+Math.sin(y*.7)};
  rock(cliff,{r:['#653f6c','#704672','#7e4e74','#95606f'],sz:8,seed:13,rim:['#a8687a','#f0a468'],top:'#a5708a'});
  for(let j=-6;j<=5;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i/6,j/5.4);if(d<1&&j<4)p(VX+i,29+j,d>.8?'#4a2a4c':d>.55?'#8a3a44':d>.3?LAVA[1]:LAVA[2])}
  glow(VX,30,15,'#ff8a42',.4);glow(VX,68,40,'#ff9a4a',.5);
  for(let y=31;y<80;y++){const w=2.2+(y-31)*.04+Math.sin(y*.5)*.5;for(let i=-w-1;i<=w+1;i++){const e=Math.abs(i)>w,v=(y*3+R(i*2)*7+400)%11;p(VX+i+Math.sin(y*.13)*.8,y,e?LAVA[1]:v<3?LAVA[4]:Math.abs(i)<w*.5?LAVA[3]:LAVA[2])}}
  // ---- both sides of the cave: great plain walls. Quiet here, somebody is going to stand in front of them
  const F2=['#4e3768','#5b4072','#6b4c7c','#805a84'];
  const wallL=(x,y)=>x<48-Math.max(0,34-y)*.3+Math.sin(y*.17)*3+Math.sin(y*.45+1)*1.3+Math.max(0,y-60)*.16,wallR=(x,y)=>x>143+Math.max(0,30-y)*-.5+Math.sin(y*.15+2)*3+Math.sin(y*.5)*1.2-Math.max(0,y-58)*.2;
  rock(wallL,{r:F2,sz:12,seed:21,rim:['#98607c','#f09a66'],top:'#8a5f82'});rock(wallR,{r:F2,sz:12,seed:22,rim:['#98607c','#f09a66'],top:'#8a5f82'});
  // ---- the river, coming towards us
  const bank=y=>{const t=(y-78)/(G-78);return 5+t*24+t*t*10},mid=y=>VX+Math.sin((y-78)*.22)*3*(1-(y-78)/20);
  for(let y=78;y<G;y++)for(let x=0;x<W;x++){const d=Math.abs(x-mid(y))/bank(y),t=(y-78)/16;if(d<1){const f=Math.sin(x*.28/(.35+t)+y*1.9)+Math.sin(x*.13+y*.9)*.7;g[y][x]=d>.94?LAVA[1]:f>1?LAVA[4]:f>.15?LAVA[3]:LAVA[2];
      const q=rand(Math.floor((x-VX)/(3+t*7)+40)+Math.floor((y-78)/3)*50,31);if(q>.74&&d<.86&&t>.1)g[y][x]=(y-78)%3===0?'#c25a3a':'#6b2c3c'}
    else if(d<1.7+t*.4){const u=(d-1)/.8;g[y][x]=u<.14?'#ffb45e':u<.4?'#b45c58':(x*3+y*5)%9<2?'#8a4c62':'#744260'}}
  glow(VX,90,64,'#ff8a42',.36,.34);
  // ---- the bridge: rails on beams, on tall wooden legs with crosses
  {const wd=['#2e1a34','#4c2a3c','#7c4640','#b8704a','#f0a865'],Y=59,x0=44,x1=146,sag=x=>R(Math.sin((x-x0)/(x1-x0)*Math.PI)*1.6);
    for(const[a,h]of[[62,31],[78,28],[110,28],[126,31]]){for(let j=0;j<h;j++){const s=j*.11,s0=R(a-1.5-s),s1=R(a+1.5+s);p(s0-1,Y+3+j,wd[a<VX?1:3]);p(s0,Y+3+j,wd[a<VX?2:2]);p(s1,Y+3+j,wd[2]);p(s1+1,Y+3+j,wd[a<VX?3:1])}
      for(const j of[7,16,25])if(j<h)for(let i=-3-j*.12;i<=3+j*.12;i++)p(a+i,Y+3+j,wd[i*(a<VX?1:-1)>0?3:1]);for(let j=8;j<16;j++){const u=(j-8)/8*2-1;p(a+u*3,Y+3+j,wd[1]);p(a-u*3,Y+3+j,wd[2])}}
    for(const[a,b]of[[44,62],[62,78],[78,110],[110,126],[126,146]]){const n=b-a;for(let i=0;i<=n;i++){const u=Math.abs(i/n*2-1);if(u>.35)p(a+i,Y+4+(1-u)*-3+u*u*7+(n>20?0:0),wd[1])}}
    for(let x=x0;x<=x1;x++){const y=Y+sag(x);p(x,y+2,wd[3]);p(x,y+3,wd[1]);if(x%4<2)p(x,y+1,wd[2]);p(x,y,x%9?'#8f7f9c':'#d8c4cc')}
    // the little cart somebody left on it, with its lamp
    const cx=101,cy=Y+1;glow(cx-6,cy-7,11,'#ffc56a',.55);for(let j=0;j<5;j++)for(let i=-5+(j>>1);i<=5-(j>>1);i++)p(cx+i,cy-7+j,j===0?'#a893ae':i<-2?'#7d6a8c':i<3?'#594868':'#3c3050');for(const i of[-3,3]){p(cx+i,cy-2,'#2a2038');p(cx+i+1,cy-2,'#2a2038');p(cx+i,cy-1,'#8f7f9c')}
    for(const[i,j,c]of[[-3,-8,1],[-2,-9,2],[-1,-8,1],[1,-8,1],[2,-9,2],[2,-10,3],[3,-8,1]])p(cx+i,cy+j,ICE[c]);p(cx-6,cy-7,'#fff3b8');p(cx-6,cy-6,'#ffc34a');p(cx-7,cy-7,'#ffc34a')}
  // ---- the hole in the roof and the shaft of daylight
  const hx=y=>39+y*.2;
  const roof=(x,y)=>{const e=8+Math.sin(x*.11+1)*3.2+Math.sin(x*.31)*1.8+Math.max(0,Math.abs(x-VX)-34)*.13+7*Math.exp(-(((x-HX)/20)**2)),k=x/9,i=Math.floor(k),f=Math.abs(k-i-.5)*2,l=Math.abs(x-HX)<17?0:rand(i,41)*17*(1-f)**1.3;return y<e+l};
  rock(roof,{r:F3,sz:10,seed:31,rim:null,lit:-.2});
  // looking up through it: the sky, then the broken thickness of the roof, blue where the day reaches it, icicles, and snow about to fall
  for(let y=0;y<20;y++)for(let x=16;x<66;x++){const d=open(x,y);if(d<1){const b=(x-HX)*.02+y*.12+bay(x,y)*.8;g[y][x]=b<.35?'#dff0ff':b<.95?'#b4d8f8':b<1.5?'#8dbcf0':'#6fa3e2'}else if(d<1.34+Math.sin(x*1.1)*.05){const f=((x*3+(y>>1)*5)%9<3?1:0)+(d<1.12?1:0);g[y][x]=y>5?['#434a80','#5d6ca6','#93aede'][f]:['#34345f','#414775','#586696'][f]}}
  for(let y=0;y<G;y++)for(let x=0;x<W;x++){const a=(x-hx(y))/(11+y*.12),d=Math.abs(a);if(d>1||y<12&&open(x,y)<1.3)continue;const s=(1-d*d)*2.1*(1-y/200)+bay(x,y)*.8-.3;if(s>.5&&y>9)g[y][x]=mix(g[y][x],'#a9d2ff',s>1.5?.32:s>1?.23:.13)}
  // the top of a fir, looking in
  for(let j=0;j<9;j++){const w=(j%3)*.9+j*.35;for(let i=-w;i<=w;i++)if(open(HX+8+i-j*.2,j)<1)p(HX+8+i-j*.2,j,j%3===0?'#f4fbff':i<0?'#4d7ba6':'#35608c')}
  for(const[i,l]of[[-12,3],[-9,6],[-6,4],[-2,7],[2,4],[5,8],[9,5],[12,3]]){const y0=R(3.5+Math.sqrt(Math.max(0,1-(i/19)**2))*10.6);for(let j=0;j<l;j++){p(HX+i,y0+j,j<l*.5?'#d8efff':'#8fc2ee');if(j<l*.4)p(HX+i+1,y0+j,'#7fa6dc')}}
  // far small ones in the walls
  for(const q of[[168,38,-52],[172,58,-118],[30,58,-52],[159,20,-70]])seam(...q);
  // ---- nearest: the dark sides of the tunnel we are standing in, its timber, and its lamps
  rock(nearL,{r:N1,sz:11,seed:51,rim:['#6a4a78','#c0706a']});rock(nearR,{r:N1,sz:11,seed:52,rim:['#6a4a78','#c0706a']});
  bunch(6,80,1,1);bunch(195,70,.95,-1);
  post(13,14,6,1);post(181,16,6,-1);beam(-2,27,9,7);beam(173,201,11,7);
  for(const[x,y,s]of[[19,16,1],[180,18,-1]])for(let j=0;j<9;j++)for(let i=0;i<3;i++)p(x+s*(8-j)+(s>0?-i:i)+(s>0?0:-0),y+j,WD[i===0?4:i===1?3:1]); // corner braces
  for(const[x,y]of[[15,12],[184,14]]){p(x,y+1,'#c9b8d2');p(x+1,y+1,'#6a5878')}
  lamp(24,20);lamp(176,22);
  // ---- the ground: snow, cold under the hole and warm where it looks at the lava
  for(let y=G-3;y<H;y++)for(let x=0;x<W;x++){const e=G-1+R(Math.sin(x/17)*.8-2.2*Math.exp(-(((x-57)/13)**2)));if(y<e)continue;let c=y===e?'#ffffff':y<e+9?'#dcdff4':(x+y)%2&&y<e+11?'#dcdff4':'#afb0d8';
    const w=1.05-Math.hypot((x-VX)/52,(y-G)/13),s=Math.floor(w*2.6+bay(x,y)*.7-.1);if(s>0&&y>=e)c=mix(c,'#ffb27a',.24*Math.min(2,s));const q=1-Math.hypot((x-58)/19,(y-G-2)/9);if(q+bay(x,y)*.4-.2>.2&&y>e)c=mix(c,'#e6f6ff',.7);g[y][x]=c}
  for(let i=0;i<24;i++)p(rand(i,3)*W,G+3+rand(i,4)*13,i%2?'#ffffff':'#9a9acb');
  // bits of coal and of crystal that fell from a cart
  for(const[x,y,k]of[[16,106,0],[74,103,0],[113,108,1],[128,101,0],[187,105,1],[44,108,1],[162,108,0]]){const c=k?ICE:['#2a2040','#4a3a5e','#7d6a8c','#b7a6c2'];p(x,y,c[1]);p(x+1,y,c[0]);p(x,y-1,c[3]);p(x+1,y-1,c[2]);p(x-1,y,c[2]);p(x+2,y,c[0]);if(k)p(x,y-2,c[3]);for(let i=0;i<4;i++)p(x-1+i,y+1,'#9a9acb')}
};
// ---- the cave above the scene, for tall screens. The roof down there was only a thick shelf of rock: over it is a second hall, bigger than the first,
// with its own lake of lava, whose light comes over the edge. A walkway of old planks goes across; the lamps of a village of miners are still on.
LANDS_UP[11]=function({p:pen,rand,W,H}){
  const T=-H,g=Array.from({length:H},()=>Array(W).fill('#2c2a55')),p=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&x<W&&y>=T&&y<0)g[y-T][x]=c};
  const{R,mix,bay,box,VX,LAVA,ICE,glow,rock,F3,HX,open,crystal,bunch,seam,N1,nearL,nearR,WD,lamp}=kit({g,p,rand,W,G:94,Y0:T,Y1:0}),FX=112; // FX = where the upper fall comes down
  // the air: warm over the lake, plum, then blue and high
  const air=['#2a2b58','#323264','#3d386f','#4a3f79','#5a4780','#6e5083','#875a80','#a36778','#c27a6c'];
  for(let y=T;y<0;y++)for(let x=0;x<W;x++){const u=Math.abs(x-FX)/100,b=8.2+(y+14)/15*(1-Math.min(.42,Math.max(0,-y-60)/300))-u*u*2+bay(x,y)*.6-.3;g[y-T][x]=air[Math.max(0,Math.min(8,Math.floor(b)))]}
  // far cliffs and needles, one behind the other
  const col=(cx,w,top,s)=>(x,y)=>{const n=Math.sin(y*.21+s)*1.8+Math.sin(y*.57+s*2),t=(y-top)/(4-top);return y>=top+Math.abs(x-cx)*.4+Math.sin(x*.8+s)*1.3&&Math.abs(x-cx+n*.5)<w*(.5+t*t*.7)+n*.5};
  const tooth=(cx,w,top,l,s)=>(x,y)=>{const n=Math.sin(y*.3+s)*1.2,t=(y-top)/l;return y>=T&&t<1&&Math.abs(x-cx+n)<w*(t<0?1:(1-t)**.8)};
  for(const f of[col(66,8,-82,1),col(137,11,-104,3),col(84,5,-58,5),col(151,6,-66,6),col(54,5,-60,2)])rock(f,{r:['#5f477e','#694e84','#75568a','#866392'],sz:9,seed:61,rim:['#9a7098','#9a7098'],top:'#a07a9e',lit:(x,y)=>.2+(y+80)/90});
  // the cliff the lava comes out of
  const cliff=(x,y)=>{const d=x-FX;return y>-134+Math.abs(d)*.8+Math.sin(x*.55)*1.8+Math.sin(x*1.3)&&Math.abs(d)<15+(y+134)*.09+Math.sin(y*.2)*2.4+Math.sin(y*.63)*1.1};
  rock(cliff,{r:['#573f76','#63477c','#725284','#875f84'],sz:10,seed:62,rim:['#b0768a','#b0768a'],top:'#a67a9c',lit:(x,y)=>.1+Math.max(0,(y+90)/70)});
  for(let j=-7;j<=6;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i/7,j/6.4);if(d<1&&j<5)p(FX+i,-113+j,d>.8?'#43305e':d>.55?'#8a3a50':d>.3?LAVA[1]:LAVA[2])}
  glow(FX,-112,26,'#ff8a42',.45);glow(FX,-26,62,'#ff9a5a',.5,.8);
  for(let y=-111;y<-8;y++){const w=1.9+(y+111)*.022+Math.sin(y*.5)*.5;for(let i=-w-1;i<=w+1;i++){const v=(y*3+R(i*2)*7+4000)%11;p(FX+i+Math.sin(y*.13)*.9,y,Math.abs(i)>w?LAVA[1]:v<3?LAVA[4]:Math.abs(i)<w*.5?LAVA[3]:LAVA[2])}}
  // the side walls, plain and high, with ledges
  const wl=(x,y)=>x<37+Math.sin(y*.09)*5+Math.sin(y*.31)*1.8+Math.max(0,-y-120)*.12+(((-y+6)%52)<5?6-((-y+6)%52):0),wr=(x,y)=>x>164+Math.sin(y*.08+2)*5+Math.sin(y*.36)*1.6-Math.max(0,-y-120)*.12-(((-y+30)%58)<5?6-((-y+30)%58):0);
  const F2={r:['#3f2f58','#4b3866','#5a4474','#6d5282','#85648e'],sz:12,rim:['#a8748c','#a8748c'],top:'#a07fa8',lit:(x,y)=>.35+Math.max(0,(y+70)/80)*.9};
  rock(wl,{...F2,seed:63});rock(wr,{...F2,seed:64});
  // far lamps on the ledges, each with its small pool of light
  const far=(x,y)=>{glow(x,y,9,'#ffb458',.5);p(x,y,'#fff3b8');p(x,y+1,'#ffc34a');p(x-1,y,'#ffc34a');p(x+1,y,'#e08a3a');p(x,y-1,'#7c5230')};
  for(const[x,y]of[[29,-52],[172,-91],[25,-106],[137,-112],[66,-90],[170,-148],[33,-160]])far(x,y);
  // the walkway: planks on ropes, with a rail, and a ladder that goes up from it
  {const Y=x=>-70+Math.sin((x-36)/130*Math.PI)*7;for(let x=36;x<=166;x++){const y=Y(x);p(x,y,x%4?WD[3]:WD[1]);p(x,y+1,WD[1]);p(x,y-7+Math.sin((x*.24))*.7,'#8a6a70');if(x%13===10)for(let j=1;j<7;j++)p(x,y-j,WD[2]);p(x,y-1,(x*7)%11<3?'#cfd8f4':null)}
    for(const x of[62,101,140]){const y=Y(x)+3;p(x,y-1,'#6a5878');glow(x,y+3,12,'#ffb04c',.5);box(x-1,y,3,1,'#b8863e');box(x-1,y+1,3,3,i=>i===1?'#fffbe0':LAVA[3]);box(x-1,y+4,3,1,'#7c5230')}
    for(let y=-74;y>-128;y--){p(35,y,WD[4]);p(40,y,WD[2]);if(y%4===0)box(36,y,4,1,WD[3])}}
  // a high roof, if the window is tall enough to see it: long teeth of stone
  const top=(x,y)=>{const e=-196+Math.sin(x*.07+1)*7+Math.sin(x*.29)*2.4-Math.sin(x/200*Math.PI)*12,k=x/13,i=Math.floor(k),f=Math.abs(k-i-.5)*2;return y<e+rand(i,66)*34*(1-f)**1.25};
  rock(top,{r:['#33284f','#3d305c','#4b3b6b','#65517f'],sz:11,seed:65,rim:['#7d6596','#7d6596'],lit:.1});
  // ---- the shelf itself. At its lower edge it is the dark roof you know; higher it catches the light of the lake
  const edge=x=>-21-Math.sin(x*.045+.6)*6-Math.sin(x*.17)*2-Math.sin(x*.61)*1.2-Math.max(0,38-x)*.5-Math.max(0,x-164)*.5;
  const shelf=(x,y)=>y>edge(x);
  rock(shelf,{r:[...F3,'#5f4672','#7c5a80','#a8748a'],sz:10,seed:31,rim:null,top:'#e09a78',lit:(x,y)=>-.2+Math.max(0,-y-1)/(-edge(x))*3.3*(1-Math.min(.5,Math.abs(x-FX)/190))});
  for(let x=0;x<W;x++)if(Math.abs(x-FX)>52+rand(x>>2,71)*14){const y=Math.floor(edge(x))+1;p(x,y,'#f4f8ff');p(x,y+1,(x+y)%2?'#c3cdee':null)} // snow that drifted in
  // ---- the dark sides of the tunnel run up and out
  const N2=[...N1,'#5a4478'],nl=(x,y)=>nearL(x,y)&&x<20+Math.sin(y*.19)*3-Math.max(0,-y-30)*.1,nr=(x,y)=>nearR(x,y)&&x>180+Math.sin(y*.17+1)*3+Math.max(0,-y-30)*.1;
  rock(nl,{r:N2,sz:11,seed:51,rim:['#7a5a8c','#7a5a8c'],lit:(x,y)=>Math.min(.9,-y/60)});rock(nr,{r:N2,sz:11,seed:52,rim:['#7a5a8c','#7a5a8c'],lit:(x,y)=>Math.min(.9,-y/60)});
  // the rest of the hole in the roof
  for(let y=Math.max(T,-16);y<0;y++)for(let x=16;x<66;x++){const d=open(x,y);if(d<1){const b=(x-HX)*.02+y*.12+bay(x,y)*.8;p(x,y,d>.84?'#7fb0e6':b<-.2?'#b4d8f8':'#dff0ff')}else if(d<1.4+Math.sin(x*1.1)*.05){const f=((x*3+(y>>1)*5+90)%9<3?1:0)+(d<1.12?1:0);p(x,y,['#34345f','#414775','#586696'][f])}else if(d<1.5&&(x+y)%2)p(x,y,'#34345f')}
  // crystals
  bunch(14,-34,1.1,1);bunch(188,-58,1.25,-1);bunch(10,-128,1.5,1);bunch(192,-172,1.4,-1);
  for(const q of[[150,-14,-70],[78,-12,-100],[160,-120,-120],[26,-82,-60],[41,-186,-50],[131,-20,-80]])seam(...q);
  for(let i=0;i<26;i++){const x=40+rand(i,81)*122,y=-30-rand(i,82)*190;p(x,y,i%3?'#8f86c4':'#ffd9a0')}
  for(let y=T;y<0;y++)for(let x=0;x<W;x++)pen(x,y,g[y-T][x]);
};
}
if(typeof module!=='undefined')module.exports={};
