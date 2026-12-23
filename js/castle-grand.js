'use strict';
// The class castle from step 5 on, as it is on its own screen (js/castle.js): bigger and finer than the one in the village (js/castle-art.js).
// Three layers of see-through dots, drawn one over the other: back(step, cls, f) what moves behind it, body(step, cls) the castle, which stands still, and
// front(step, cls, f) what moves before it. f runs from 0 to FRAMES-1. 5 crystal, 6 gold, 7 the dragon, 8 islands, 9 the star gate, 10 wings and flight.
const CastleGrand=(()=>{
  const W=268,H=268,X=134,G=204,FRAMES=24,{sin,cos,PI,abs,round,floor,min,max,pow,hypot}=Math,TAU=PI*2;
  const STONE=['#141a40','#232c60','#364283','#5264ab','#7f94d2','#c4d4f6'],DARK=['#0f1434','#1a2150','#28326e','#3e4c90','#6072b4','#9db0e4'],SNOW=['#5f7fc0','#93b0e4','#cbdcf8','#ffffff'],GOLD=['#5c2c10','#a4601a','#dc9828','#ffd04a','#fff4b8'],ICE=['#123a90','#1e72d4','#46beff','#a4eeff','#ffffff'],ROCK=['#12173a','#212857','#363f7a','#535f9e','#7d8bc6'];
  const ROOF=[null,['#3a0c2c','#7a1838','#b82c48','#ec5a5c','#ffa890'],['#101a58','#1c3490','#3060cc','#5c9cf4','#b0dcff'],['#08302e','#115648','#208a5c','#4cc078','#b4f0a4']];
  const seen={},num=h=>seen[h]||(seen[h]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
  const noise=(x,y,s=0)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s+3,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  const layer=()=>new Uint8ClampedArray(W*H*4);
  // one dot, counted from the middle of the castle's foot; a: how solid
  const dot=(L,x,y,c,a=1)=>{x=round(x)+X;y=round(y)+G;if(x<0||y<0||x>=W||y>=H||a<=0||!c)return;const k=(y*W+x)*4,[r,g,b]=num(c),A=L[k+3]/255,o=a+A*(1-a);L[k]=(r*a+L[k]*A*(1-a))/o;L[k+1]=(g*a+L[k+1]*A*(1-a))/o;L[k+2]=(b*a+L[k+2]*A*(1-a))/o;L[k+3]=o*255};
  // light in rings, each step a little weaker
  const glow=(L,cx,cy,r,c,a,n=5,sq=1)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const k=1-hypot(x,y*sq)/r;if(k>0)dot(L,cx+x,cy+y,c,Math.ceil(k*n)/n*a*k)}};
  const tone=u=>u<-.84?5:u<-.5?4:u<-.02?3:u<.42?2:u<.8?1:0;
  // a round tower: cut stones, a ledge with snow on it, teeth if it has no roof
  function tower(L,cx,base,w,h,{r=STONE,teeth=0,ledge=2}={}){
    const x0=round(cx-w/2);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=(i+.5)/w*2-1,row=j/5|0,off=row%2*4,edge=j%5===4,side=(i+off)%7===0;let t=tone(u);if(edge&&noise(i>>2,row,cx)>.3)t--;else if(side&&noise(i,row,cx+1)>.4)t--;else if(noise((i+off)/7|0,row,cx+2)>.86)t++;if(j<3)t-=1;dot(L,x0+i,base-h+j,r[max(0,min(5,t))])}
    if(ledge){const e=ledge;for(let i=-e;i<w+e;i++){const u=(i+.5)/w*2-1,t=tone(u*.9);dot(L,x0+i,base-h-3,SNOW[u<.3?3:2]);dot(L,x0+i,base-h-2,r[min(5,t+1)]);dot(L,x0+i,base-h-1,r[max(0,t)]);dot(L,x0+i,base-h,r[0]);if((i+e)%4<2){dot(L,x0+i,base-h+1,r[max(0,t-1)]);dot(L,x0+i,base-h+2,r[0])}}}
    if(teeth)for(let i=-ledge;i<w+ledge;i++)if((i+ledge)%6<4)for(let j=0;j<5;j++){const u=(i+.5)/w*2-1;dot(L,x0+i,base-h-4-j,j===4?SNOW[u<.3?3:2]:r[min(5,max(0,tone(u)+((i+ledge)%6===0?1:(i+ledge)%6===3?-1:0)))])}}
  // a tall roof that curves in and flares at its foot
  function roof(L,cx,y,half,h,R,{gold=0,flag=null,snow=0}={}){
    for(let j=0;j<h;j++){const t=(j+1)/h,w=half*(pow(t,1.28)*.86+max(0,t-.82)*.8)+.5;for(let i=-Math.ceil(w);i<=w;i++){if(abs(i)>w)continue;const u=i/w,row=j/4|0,low=j%4===3,scale=(i+row*2+64)%4===0;let k=u<-.72?3:u<-.28?4:u<.08?3:u<.5?2:u<.8?1:0;if(low||scale&&j%4>1)k--;if(j<4)k=min(4,k+1);dot(L,cx+i,y-h+j,R[max(0,k)])}
      if(snow&&j>2&&j<h-3)for(let i=-floor(w);i<-w+w*(.25+.5*noise(cx,j>>2,8));i++)dot(L,cx+i,y-h+j,i<-w+2?SNOW[3]:SNOW[2])}
    const w=half+1.4;for(let i=-round(w);i<=w;i++){dot(L,cx+i,y,GOLD[i<-w*.4?4:i<w*.4?3:2]);dot(L,cx+i,y+1,GOLD[i<0?2:1]);if((i+40)%4===0)dot(L,cx+i,y+2,GOLD[2])}
    for(let j=0;j<6;j++)dot(L,cx,y-h-j,GOLD[j===2?4:3]);dot(L,cx-1,y-h-3,GOLD[4]);dot(L,cx+1,y-h-3,GOLD[2]);dot(L,cx-1,y-h,GOLD[3]);dot(L,cx+1,y-h,GOLD[1])}
  // a pointed window full of warm light
  const win=(L,x,y,w,h,c=['#fff8d0','#ffdf7a','#ff9c3c'])=>{glow(L,x+w/2-.5,y+h/2,w+5,'#ffb04a',.4,4);for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const top=j<w/2?abs(i-(w-1)/2)-j-.6:-1;if(top>.6)continue;const rim=i<0||i>=w||j<0||j>=h||top>-.4;dot(L,x+i,y+j,rim?'#0f1434':c[j<h*.3?0:j<h*.7?1:2])}if(w>3)for(let j=1;j<h;j++)dot(L,x+(w>>1),y+j,'#8a4a1c')};
  // a cut crystal from (x, y), l long, w wide, leaning by an angle: three faces and a hard bright edge
  function crystal(L,x,y,l,w,deg,C=ICE,base=.22){const a=deg*PI/180,ax=cos(a),ay=sin(a),r=l+w;for(let q=-r;q<=r;q++)for(let p=-r;p<=r;p++){const s=(p*ax+q*ay)/l,v=-p*ay+q*ax;if(s<0||s>1)continue;const half=w/2*(s<base?.62+.38*s/base:1-pow((s-base)/(1-base),1.15));if(half<.35||abs(v)>half)continue;const u=(ax<-.2?-v:v)/half,sgn=ay<0?u:-u;let k=sgn<-.72?4:sgn<-.18?3:sgn<.38?2:1;if(sgn>.82)k=0;if(k===2&&noise((s*9)|0,sgn*3|0,l)>.7)k=3;if(s>.86)k=min(4,k+1);dot(L,x+p,y+q,C[k])}}
  const fir=(L,x,y,h)=>{for(let j=0;j<h;j++){const w=1+(j%6)*.85+j*.17;for(let i=-floor(w);i<=w;i++)dot(L,x+i,y-h+j,j%6<2&&i<w*.3?SNOW[j%6?2:3]:i<-w*.35?'#2a7a66':i<w*.35?'#17504f':'#0c2c3a')}};
  // the crystal at the top, the castle's heart, is the light the whole castle is seen by
  const HEART={5:-100,6:-118},heartY=n=>n<6?HEART[5]:HEART[6];

  function body(step,cls){
    const L=layer(),gold=step>=6,R=gold?GOLD:ROOF[cls],C=ROOF[cls],hy=heartY(step),sky=step>9;
    ground(L,sky);
    // ---- behind: crystals as tall as towers
    for(const[x,y,l,w,a]of[[-52,-8,70,15,-104],[52,-8,70,15,-76],[-70,-4,50,13,-116],[70,-4,50,13,-64],[-34,-20,78,14,-97],[34,-20,78,14,-83]])crystal(L,x,y,l,w,a);
    // ---- the far towers
    if(gold)for(const s of[-1,1]){tower(L,s*70,0,14,52,{r:DARK});win(L,s*70-1,-42,3,8);win(L,s*70-1,-26,3,7);roof(L,s*70,-55,10,30,R)}
    // ---- the great tower, in three parts, and the bridges to its sisters
    const mid=gold?18:0;
    for(const s of[-1,1]){tower(L,s*27,0,15,86+mid,{r:DARK});for(const y of[-76,-60,-44])win(L,s*27-1,y-mid,3,9);roof(L,s*27,-89-mid,11,34,R);
      for(let i=0;i<14;i++){const x=s*(9+i),d=floor(5*sin(i/13*PI));for(let j=0;j<4;j++)dot(L,x,-67-mid+j,j?STONE[s<0?4-j:3-j]:SNOW[3]);for(let j=0;j<6-d;j++)dot(L,x,-63-mid+j,STONE[1])}}
    tower(L,0,0,30,62+mid,{teeth:1,ledge:3});tower(L,0,-62-mid,20,hy===-100?26:28,{ledge:3});win(L,-5,-83-mid,3,12);win(L,3,-83-mid,3,12);
    if(gold)for(const s of[-1,1])for(let j=0;j<34;j++)for(let i=0;i<5;i++)if(!(j>30&&abs(i-2)<j-31)){dot(L,s*11+(i-2),-60-mid+22+j,j===0||i===0?GOLD[3]:i===4?GOLD[1]:C[i===1?3:2])}
    // a round window like a flower, in the class's colour
    const ry=gold?-62:-48;glow(L,0,ry,17,gold?'#ffd86a':C[3],.5);for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++){const d=hypot(x,y);if(d>9.4)continue;const a=Math.atan2(y,x),p=abs(((a/TAU*8)%1+1)%1-.5);dot(L,x,ry+y,d>8.3?GOLD[y<0?4:2]:d>7.4?'#1a1238':d<2.2?'#ffffff':d<3?GOLD[2]:p>.4?'#1a1238':d>5.4?C[4]:p<.2?'#fff4b8':C[3])}
    // golden claws hold the heart
    for(const s of[-1,1])for(let j=0;j<26;j++){const t=j/25,x=s*(9+sin(t*PI)*5-t*4);for(let i=0;i<3-(t>.7?1:0);i++)dot(L,x+(s<0?i:-i),hy+11-j*1.1,GOLD[s<0?4-i:max(1,2-i+(i?0:1))])}
    for(let i=-9;i<=9;i++)for(let j=0;j<3;j++)dot(L,i,hy+10+j,GOLD[max(0,(i<-3?4:i<4?3:2)-j)]);
    crystal(L,0,hy+9,step<6?40:44,17,-90,ICE,.42);crystal(L,-6,hy+9,16,7,-112);crystal(L,6,hy+9,16,7,-68);
    // ---- the near towers
    for(const s of[-1,1]){tower(L,s*48,0,18,58,{ledge:3});win(L,s*48-2,-49,4,11);win(L,s*48-2,-31,4,9);roof(L,s*48,-61,13,34+(gold?4:0),R);
      if(step>7||gold)for(let j=0;j<22;j++)for(let i=0;i<4;i++)if(!(j>19&&(i===1||i===2)))dot(L,s*48+(i-2)+(s<0?6:-5),-50+j,j===0?GOLD[3]:C[3-(i>1?1:0)-(i>2?1:0)])}
    // ---- the wall, with lamps, and the great gate
    for(let x=-76;x<76;x++)for(let y=-20;y<2;y++){const row=(y+20)/5|0,off=row%2*4,u=x/76;let t=u<-.5?4:u<.1?3:u<.6?2:1;if((y+20)%5===4&&noise(x>>2,row,3)>.25||(x+off+140)%8===0&&noise(x,row,4)>.35)t--;else if(noise((x+off+140)>>3,row,6)>.86)t++;dot(L,x,y,STONE[max(0,min(5,t-(y<-17?1:0)))])}
    for(let x=-76;x<76;x++){dot(L,x,-21,SNOW[3]);if((x+76)%8<5)for(let j=0;j<5;j++)dot(L,x,-22-j,j===4?SNOW[3]:STONE[(x+76)%8===0?4:(x+76)%8===4?1:3])}
    for(const x of[-66,-58,-36,-28,28,36,58,66]){glow(L,x,-11,6,'#ffa040',.55,3);for(const[p,q,c]of[[0,-1,'#fff4b8'],[0,0,'#ffd86a'],[-1,0,'#ffb04a'],[1,0,'#ff8a3c'],[0,1,'#c0501c'],[0,-2,'#5c2c10'],[-1,-2,'#5c2c10'],[1,-2,'#5c2c10']])dot(L,x+p,-11+q,c)}
    for(const s of[-1,1]){tower(L,s*76,2,14,30,{teeth:1});win(L,s*76-1,-22,3,8)}
    tower(L,0,2,30,38,{r:STONE,teeth:1,ledge:2});for(const s of[-1,1]){tower(L,s*18,3,11,44);win(L,s*18-1,-34,3,8);roof(L,s*18,-44,8,22,R)}
    glow(L,0,-8,24,'#ffb04a',.55);for(let y=-25;y<3;y++)for(let x=-10;x<=10;x++){const d=y<-15?hypot(x,(y+15)*.95):abs(x);if(d>10.4)continue;dot(L,x,y,d>9?GOLD[x<0?4:2]:d>8?'#3a1c14':y>-3?'#ff9c3c':d<4?'#fffbe0':d<6.4?'#ffe48a':'#ffc04a')}
    for(let y=-24;y<-12;y++)for(const x of[-6,-3,0,3,6])if(hypot(x,(y+15)*.95)<8||y>-15)dot(L,x,y,'#5c2c10');for(let x=-7;x<=7;x++)dot(L,x,-15,'#5c2c10');for(const x of[-6,-3,0,3,6])dot(L,x,-12,GOLD[4]);
    // ---- wide steps down from the gate, and the light that falls on them
    for(let j=0;j<12;j++){const w=11+j*1.25;for(let x=-floor(w);x<=w;x++)dot(L,x,3+j,j%3===0?(abs(x)<w*.55?'#fff0c0':SNOW[3]):j%3===1?(abs(x)<w*.5?'#ffcf80':SNOW[2]):(abs(x)<w*.45?'#c08a70':SNOW[0]))}
    // ---- at its feet: crystals and firs
    for(const[x,y,l,w,a]of[[-86,6,24,9,-118],[-92,9,15,7,-140],[86,6,24,9,-62],[92,9,15,7,-40],[-32,7,13,6,-104],[-37,8,8,5,-130],[33,7,13,6,-76],[38,8,8,5,-50]]){glow(L,x,y-5,15,'#46beff',.3,4);crystal(L,x,y,l,w,a)}
    for(const[x,y,h]of[[-58,9,22],[-50,12,16],[-66,12,15],[57,10,23],[66,13,16],[49,13,14]])fir(L,x,y,h);
    // the heart's light on every edge that looks up at it
    const M=L.slice();for(let y=1;y<H;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4;if(M[k+3]<250||M[k-W*4+3]>200)continue;const d=hypot(x-X,y-G-hy);if(d<74)dot(L,x-X,y-G,'#a4eeff',.6*(1-d/74))}
    if(sky)keel(L);return L}
  // the snowy hill it stands on; in the sky it is cut to an island
  function ground(L,sky){for(let x=-104;x<=104;x++){const u=abs(x)/105,top=round(12-13*pow(1-pow(u,2.4),.5)+noise(x>>3,1,2)*1.5),end=sky?5+15*pow(1-pow(u,2.2),.6):26;for(let y=top;y<end;y++){const d=y-top,shade=x/104+d*.018+noise(x>>4,(y+(x>>4)%2*2)>>2,5)*.18;dot(L,x,y,d<1?SNOW[3]:d<3?SNOW[x<30?3:2]:sky&&y>end-3?SNOW[0]:SNOW[shade<-.62?3:shade<.55?2:1])}}}
  // the rock under the flying castle, with the root of the heart growing out of it
  function keel(L){
    const deep=x=>{const u=abs(x)/98;return u>1?0:8+38*pow(1-pow(u,1.5),1.2)*(.8+.34*noise(x>>3,2,7))+4*sin(x*.55)};
    const T=layer();for(let x=-98;x<=98;x++){const y0=12+8*pow(1-pow(abs(x)/105,2.2),.6),d=deep(x),n=noise(x>>3,3,1)*.5;for(let y=0;y<d;y++){const u=x/98+n*.5-.2,t=y/d;let k=u<-.5?4:u<-.1?3:u<.3?2:1;if(noise(x>>2,(y+(x>>2)%3*2)>>2,6)>.68)k++;if(t>.72)k--;if((x+300)%8===0)k--;if(y>d-1.5)k=0;dot(T,x,y0-4+y,ROCK[max(0,min(4,k))])}}
    for(const[x,y,l,w,a]of[[0,30,34,17,90],[-15,30,22,10,102],[16,29,24,10,79],[-34,24,17,8,100],[36,24,19,8,82],[-58,20,13,6,98],[60,20,12,6,84]]){glow(T,x,y+l*.4,l+4,'#46beff',.5,5);crystal(T,x,y,l,w,a)}
    for(let k=0;k<L.length;k+=4)if(L[k+3]<255&&T[k+3]){const a=L[k+3]/255,b=T[k+3]/255,o=a+b*(1-a);for(let c=0;c<3;c++)L[k+c]=(L[k+c]*a+T[k+c]*b*(1-a))/o;L[k+3]=o*255}}

  // ---- 7: the dragon. It lies round the great tower in two turns; the far side is drawn behind the castle. Its body breathes and its head sways
  const HEAD=['.............................GG.......','......................GG....Go........','.....................Gg...GGg.........','....................Gg..GGgo....GG....','...................Gg.GGgo....GGg.....','..................GgGGgo...GGGgo......','................dddgggd..GGGggo.......','..............ddccccccddGGggoo....GG..','....dd......ddWWccccccccdGggo..GGGg...','..ddWWddddddWWWWWddcccccbdggGGGGgo....','.dWWWWWWWWWWWWWWdyykccccbbdGGGggo.....','dWkWWWWWWWWWWccccddkcccbbbdgggoo..GGG.','dWWWWWWWccccccccccccccbbbbdGgoGGGGgo..','dccccccccccccccccbbccbbbbbbdGGGggo....','.dddtdddtdddtddddbbbbbbbbbbdgggo......','...dtrrrtrrrtrrrrdbbbbbbbbbdGgGGGG....','....drrrrrrrrrrrrrdbbbbbbbdgGGggo.....','...ddtrrtrrrtrrrdbbbbbbbbdGggo........','..dccdtddtdddtddcccbbbbbdgggo.........','..dcccccccccccccccbbbbbdGgo...........','...dbbbbbbbbbbbbbbbbbddggo............','....ddddddddddddddddd.GGo.............','......GG.Gg.GG........Go..............','.......Gg.Gg.Gg.......................'];
  const HK={G:GOLD[4],g:GOLD[3],o:GOLD[1],W:'#ffffff',c:'#b8f4ff',b:'#4cb8f0',d:'#0c1c58',k:'#0c1038',y:'#ffe23c',t:'#ffffff',r:'#ff5a4c'};
  const TURNS=560,NECK=64;
  const spine=f=>{const a=f/FRAMES*TAU,P=[],n=TURNS;for(let i=0;i<=n;i++){const t=i/n,th=(-.3+t*3.02)*PI,z=sin(th),R=84-t*30+sin(a+t*9)*1.2;P.push([cos(th)*R,-24-t*74+z*8+sin(a+t*12)*1.4,z])}
    // the neck rises from the last turn: a curve through these points
    const l=P[n],bob=sin(a)*1.8,C=[[l[0]+8,l[1]],[l[0],l[1]],[-66,-98+bob*.3],[-73,-114+bob*.6],[-62,-128+bob],[-66,-142+bob],[-78,-149+bob]];
    for(let k=1;k<C.length-2;k++)for(let i=1;i<=16;i++){const t=i/16,q=c=>.5*(2*C[k][c]+(C[k+1][c]-C[k-1][c])*t+(2*C[k-1][c]-5*C[k][c]+4*C[k+1][c]-C[k+2][c])*t*t+(3*C[k][c]-C[k-1][c]-3*C[k+1][c]+C[k+2][c])*t*t*t);P.push([q(0),q(1),2])}return P};
  function dragon(L,f,near){
    const a=f/FRAMES*TAU,P=spine(f),N=P.length,wide=i=>i<210?1.2+i*.028:i>TURNS?7.1-(i-TURNS)*.022:7.1,mine=i=>(P[i][2]>0)===near;
    const nrm=i=>{if(i<TURNS-8)return[0,-1];const p=P[max(0,i-2)],q=P[min(N-1,i+2)],x=q[0]-p[0],y=q[1]-p[1],m=hypot(x,y)||1;let u=-y/m,v=x/m;if(P[i][2]<2&&v>0){u=-u;v=-v}return[u,v]};
    if(near)for(let i=0;i<N;i+=26)if(mine(i))glow(L,P[i][0],P[i][1],19,'#46beff',.3,4);
    // its back: a mane like golden fire
    for(let i=18;i<N-2;i+=i<TURNS?9:3){if(!mine(i))continue;const[u,v]=nrm(i),w=wide(i),long=i>TURNS+16?12:4+w*.55,b=sin(a*2+i*.4)*.35,x=P[i][0]+u*w,y=P[i][1]+v*w,tx=-v,ty=u;for(let k=0;k<long;k++){const t=k/long,p=(P[i][2]<2?(P[i][2]>0?1:-1):1)*(t*t*long*.8*(1+b));for(let q=0;q<(1-t)*6;q++)dot(L,x+u*k*.8+tx*-p+tx*q*.7,y+v*k*.8+ty*-p+ty*q*.7,GOLD[t<.25?2:t<.65?3:4])}}
    const skin=(h,t)=>{const scale=((t+(h>.2?0:3))%6+6)%6<1.2;return h<-.58?(((t%4)+4)%4<1?GOLD[1]:near?GOLD[4]:GOLD[2]):h<-.44?'#1e5cb8':near?(h>.74?'#ffffff':scale?(h>.25?'#46beff':'#1e72d4'):h>.32?'#c8f8ff':h>-.08?'#7adcff':'#3ca4ec'):(h>.6?'#7adcff':scale?'#1a5cb4':h>0?'#3c96dc':'#2470bc')};
    let len=0;const at=P.map((p,i)=>len+=i?hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]):0);
    for(const rim of[1,0])for(let i=0;i<N;i++){if(!mine(i))continue;const w=wide(i)+rim*1.4;
      if(i<TURNS-8){const way=P[i+1][0]>P[i][0]?1:-1,R=floor(w);for(let q=-R;q<=R;q++){const e=floor(Math.sqrt(w*w-q*q));for(let p=-e;p<=e;p++)dot(L,P[i][0]+p,P[i][1]-q,rim?'#0c1c58':skin(q/w,floor(at[i]+p*way)))}}
      else{const[u,v]=nrm(i),j=min(N-1,i+1);for(let e=0;e<1;e+=.34)for(let q=-w;q<=w;q+=.5)dot(L,P[i][0]+(P[j][0]-P[i][0])*e+u*q,P[i][1]+(P[j][1]-P[i][1])*e+v*q,rim?'#0c1c58':skin(q/w,floor(at[i])))}}
    // a claw on each front turn
    if(near)for(const i of[230,520]){const x=P[i][0],y=P[i][1]+6;['.dbbbd...','.dbccbd..','..dbccbd.','...dbccd.','..dbccbd.','.dcccccbd','dGdcGdcGd','.G..G..G.'].forEach((r,q)=>[...r].forEach((c,p)=>{if(c!=='.')dot(L,x+p-4,y+q,HK[c])}))}
    if(near){const[x,y]=P[N-1],hx=round(x-24),hy=round(y-13);glow(L,x-6,y,32,'#a4eeff',.45,5);
      for(const[k,l,s]of[[0,26,1],[1,20,-1]])for(let i=0;i<l;i++){const t=i/l;for(let q=0;q<2-t;q++)dot(L,hx+3-t*13+sin(a+t*5+k)*2,hy+13+s*(t*t*20)-(s<0?2:0)+q,GOLD[t<.3?2:t<.7?3:4])}
      HEAD.forEach((r,q)=>[...r].forEach((c,p)=>{if(c!=='.')dot(L,hx+p,hy+q,HK[c])}));glow(L,hx+18,hy+10,6,'#fff08a',.75,3)}}

  // ---- 8: islands that hang in the air round it, with water running down from them
  function island(L,cx,cy,w,deep,f,{fall=0,foot=0,make}={}){
    const a=f/FRAMES*TAU;
    if(fall){const x0=cx+fall*(w-6);if(!foot)glow(L,x0,-4,18,'#a4eeff',.5,4,1.8);for(let y=cy+2;y<foot;y++){const t=(y-cy)/(foot-cy),h=3+floor(t*2.2);for(let i=-h;i<=h;i++){const o=(i*5+40)%7,m=(((y-f*2+o)%12)+12)%12;dot(L,x0+i,y,m<3?'#ffffff':m<7?ICE[3]:abs(i)===h?ICE[1]:ICE[2],(t>.8?1-(t-.8)*2.4:1)*(abs(i)===h?.7:.95))}}for(let i=0;i<12;i++){const u=((i/12+f/FRAMES)%1);dot(L,x0+(noise(i,3)-.5)*24,foot-2-u*12,'#ffffff',(1-u)*.9)}}
    for(let x=-w;x<=w;x++){const u=abs(x)/w,d=deep*pow(1-pow(u,1.8),.9)*(.7+.42*noise((cx+x)>>2,1,w))+3;for(let y=-2;y<d;y++){let k=x<-w*.45?4:x<-w*.05?3:x<w*.45?2:1;if(noise((cx+x)>>1,y>>2,4)>.7)k++;if((x+60)%6===0)k--;if(y>d-2||x===w||x===-w)k=0;dot(L,cx+x,cy+y,y<0?SNOW[3]:y<2?SNOW[x<w*.3?3:2]:y<4&&noise(cx+x,2)>.4?SNOW[1]:ROCK[max(0,min(4,k))])}}
    for(const[x,l]of[[-w*.45,8],[0,12],[w*.4,9]]){glow(L,cx+x,cy+deep*.75+l/2,9,'#46beff',.4,3);crystal(L,cx+x,cy+deep*(x?.55:.8),l,5,90)}
    make(cx,cy-2)}
  function islands(L,cls,f,up){
    const a=f/FRAMES*TAU,b=p=>round(sin(a+p)*1.6),R=ROOF[cls];
    // steps of light lead up to them
    if(!up)for(const[x0,y0,x1,y1,h]of[[-70,-60,-88,-72,2],[70,-60,84,-92,3]])for(let i=1;i<4;i++){const t=i/4,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t-h*sin(t*PI);glow(L,x,y,6,GOLD[3],.5,3);for(let p=-2;p<=2;p++)dot(L,x+p,y,GOLD[4])}
    island(L,up?-89:-88,(up?-22:-70)+b(0),17,24,f,{fall:-1,foot:up?50:0,make:(x,y)=>{tower(L,x+3,y,9,17);win(L,x+2,y-12,3,6);roof(L,x+3,y-19,7,18,R);fir(L,x-8,y+1,13);fir(L,x+12,y+1,9)}});
    island(L,up?88:87,(up?-34:-100)+b(2),18,26,f,{fall:1,foot:up?50:0,make:(x,y)=>{tower(L,x-4,y,11,24);win(L,x-5,y-18,3,8);roof(L,x-4,y-26,8,24,R);tower(L,x+7,y,8,11);win(L,x+6,y-8,2,5);roof(L,x+7,y-13,6,13,R)}});
    if(!up)island(L,52,-164+b(4),10,13,f,{make:(x,y)=>{fir(L,x-3,y+1,14);fir(L,x+4,y+1,9)}})}

  // ---- 9: the star gate behind the heart, and its beam
  function gate(L,hy,f){
    const a=f/FRAMES*TAU,cy=hy-8,line=(r,c,al,w=1)=>{for(let i=0;i<r*7;i++){const b=i/(r*7)*TAU;for(let q=0;q<w;q++)dot(L,cos(b)*(r-q),cy+sin(b)*(r-q),c,al)}};
    glow(L,0,cy,66,GOLD[3],.42,6);line(56,GOLD[3],1,2);line(52,GOLD[2],.9);line(41,GOLD[3],.95);line(26,GOLD[2],.8);
    // two squares turning against each other, and signs between the rings
    for(const[n,s,r,c]of[[3,1/3,41,GOLD[3]],[3,1/3,41,GOLD[2]]].map((v,i)=>[...v,i]).map(([n,s,r,c,i])=>[n,s*(i?-1:1),r,c]))for(let k=0;k<n;k++){const p=(k+s*f/FRAMES*3/n*1)/n*TAU-PI/2+(s<0?PI/3:0),q=p+TAU/n;for(let t=0;t<=1;t+=.012)dot(L,r*(cos(p)*(1-t)+cos(q)*t),cy+r*(sin(p)*(1-t)+sin(q)*t),c,.85)}
    for(let i=0;i<24;i++){const b=(i+f/FRAMES)/24*TAU,x=cos(b)*46.5,y=cy+sin(b)*46.5;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++)if(noise(i%6,p+q*3+9,3)>.42)dot(L,x+p,y+q,GOLD[4])}
    const S=['....Y....','....W....','...YWY...','yYYWWWYYy','.yYWWWYy.','..YWWWY..','..YWYWY..','.yYy.yYy.','.y.....y.'];for(let i=0;i<8;i++){const b=(i-f/FRAMES)/8*TAU-PI/2,x=cos(b)*56,y=cy+sin(b)*56;glow(L,x,y,9,GOLD[4],.55,3);S.forEach((r,q)=>[...r].forEach((c,p)=>{if(c!=='.')dot(L,x+p-4,y+q-4,c==='W'?'#ffffff':c==='Y'?GOLD[4]:GOLD[2])}))}
    }
  const beam=(L,hy,f)=>{for(let y=-G;y<hy-28;y++)for(let x=-9;x<=9;x++){const k=1-abs(x)/9.5,w=.9+.1*sin((y+f*4)*TAU/16);dot(L,x,y,k>.72?'#ffffff':k>.4?ICE[3]:ICE[2],(k>.72?.95:k>.4?.55:.25)*w)}};

  // ---- 10: wings of light, and the moon behind them
  function wings(L,f){const a=f/FRAMES*TAU,flap=sin(a)*4;
    for(const s of[-1,1])for(const[row,n,l0,l1,d0,d1]of[[0,11,122,70,-76,12],[1,9,86,48,-72,14],[2,7,54,30,-66,16]])for(let i=n-1;i>=0;i--){const t=i/(n-1),deg=(d0+(d1-d0)*t+flap*(1-t*.4)*(1+row*.2))*PI/180,len=l0+(l1-l0)*pow(t,1.1),rx=16+t*3,ry=-88+t*20,w=(row?6:8);
      for(let k=0;k<len;k+=.5){const u=k/len,bend=deg+u*u*.34-.1,x=rx+cos(bend)*k,y=ry+sin(bend)*k,h=w*(u<.12?.5+u*4:u>.72?pow((1-u)/.28,.6):1),nx=-sin(bend),ny=cos(bend);
        for(let q=-h;q<=h;q+=.6){const v=q/h,edge=v>.62,c=edge?(u<.45?GOLD[2]:'#6aa8f0'):v<-.6?'#ffffff':u<.22?GOLD[3]:u<.45?GOLD[4]:u<.72?'#ffffff':'#cdf4ff';dot(L,s*(x+nx*q),y+ny*q,c,edge?.75:.92-.22*u)}}}}
  function moon(L,hy){const cy=hy-6,r=72;glow(L,0,cy,106,'#6f94ff',.45,6);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=hypot(x,y);if(d>r)continue;const u=(x+y*.6)/r;let k=u<-.35?0:u<.35?1:2;for(const[p,q,z]of[[-34,-30,13],[22,-44,10],[-10,-52,6],[44,-8,12],[-50,4,8],[30,26,9]]){const e=hypot(x-p,y-q);if(e<z)k=e>z-2&&x-p+y-q>0?0:min(3,k+1)}dot(L,x,cy+y,['#7f9cea','#6480d4','#4c66ba','#3a509e'][k],d>r-1.5?.7:1)}}

  // what is furthest away and never moves: the moon of step 10
  function far(step){const L=layer();if(step>9)moon(L,heartY(step));return L}
  function back(step,cls,f){const L=layer(),a=f/FRAMES*TAU,hy=heartY(step);
    if(step>9)wings(L,f);
    if(step>8)gate(L,hy,f);
    glow(L,0,hy-10,74,'#46beff',.42+.05*sin(a),7);if(step>8)beam(L,hy,f);
    if(step>7)islands(L,cls,f,step>9);
    if(step>6)dragon(L,f,false);
    return L}
  function front(step,cls,f){const L=layer(),a=f/FRAMES*TAU,hy=heartY(step);
    glow(L,0,hy-10,26,'#a4eeff',.45+.12*sin(a),5);
    for(let i=0;i<9;i++){const b=a+i/9*TAU,z=sin(b),x=cos(b)*(19+i%3*3),y=hy-12+z*5+((i*7)%5-2)*4;if(z>-.2)crystal(L,x,y+2,5+i%3,3,-90)}
    // gold glints run over the roofs
    if(step>5)for(let i=0;i<10;i++){const u=(f/FRAMES+noise(i,1))%1,[x,y]=[[-48,-80],[48,-80],[-27,-124],[27,-124],[-70,-68],[70,-68],[-18,-55],[18,-55],[-44,-70],[52,-72]][i];if(u<.22){const k=u<.07||u>.16?1:2;for(let q=-k;q<=k;q++){dot(L,x+q,y,GOLD[4]);dot(L,x,y+q,GOLD[4])}dot(L,x,y,'#ffffff')}}
    if(step>6){dragon(L,f,true);for(let i=0;i<26;i++){const u=(f/FRAMES+noise(i,1))%1,x=(noise(i,2)-.5)*190,y=-6-noise(i,5)*70-u*80;dot(L,x,y,i%3?GOLD[4]:ICE[3],sin(u*PI));if(i%5===0)for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]])dot(L,x+p,y+q,GOLD[3],sin(u*PI)*.7)}}
    return L}
  // ROOM: how many dots of sky a step needs above its foot
  return{far,body,back,front,W,H,X,G,FRAMES,FROM:5,ROOM:{5:158,6:172,7:176,8:190,9:198,10:236}};
})();
if(typeof module!=='undefined')module.exports={CastleGrand};
