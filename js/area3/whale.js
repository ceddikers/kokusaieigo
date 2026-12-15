'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The great white whale, the last boss of the drift-ice coast (stage 150). Far too big for the picture: only her head and
// front rise out of the sea behind the shore. She is drawn upright on a tall sheet of her own, then turned (lean) about her
// middle and cut off at the waterline, so she can rise, lean, breach and fall back with one drawing.
const WHALE_C={skin:['#5d7fb4','#9cb8e0','#d4e3f6','#f7fbff'],far:['#4a6a9c','#5d7fb4','#7f9dcc','#9cb8e0'],grey:['#6f7f9a','#a3b0c4','#cfd7e3'],
  mouth:'#2c3d66',in:['#4a1f3a','#7c3352','#c9607e'],bal:'#efe6c8',foam:['#9fd4f6','#cfeaff','#ffffff']};
const WHALE_WL=91,WHALE_L=124,WHALE_OFF=100,WHALE_WATER=['#2a6fb8','#7fc0ef','#cfeaff','#ffffff'];
const WHALE_RAIN=['#ff7d7d','#ffb35e','#ffe66e','#8fe08f','#7cc4ff','#b48cff'];
// her half-width along her length (u: 0 at the tip of her snout, 1 where the flukes start)
const whaleW=u=>u<0?0:u<.2?24*Math.sqrt(Math.max(0,1-(1-u/.2)**2)):u<.5?24+3*(u-.2)/.3:u<.9?27-18*Math.pow((u-.5)/.4,1.3):u<=1.02?Math.max(3,9-30*(u-.9)):0;
const WHALE_EYES={
  wise:['.ggggggg.','..kkkkk..','.kbwwbbk.','kbbwbbbbk','.kbbbbbk.','..kkkkk..','..g.g.g..'],
  wide:['..kkkkk..','.kwwwwwk.','kwwbbbwwk','kwbbkwbwk','kwwbbbwwk','.kwwwwwk.','..kkkkk..'],
  shut:['.ggggggg.','.........','.........','kkkkkkkkk','.kkkkkkk.','.........','..g.g.g..'],
  happy:['.........','.........','...kkk...','.kk...kk.','k.......k','.........','..g.g.g..'],
  hurt:['.........','kk.....kk','..kk.kk..','....k....','..kk.kk..','kk.....kk','.........'],
};
// turns a point of her upright drawing to where it is in the picture
function whaleTo(cx,py,a){const c=Math.cos(a),s=Math.sin(a);return(x,y)=>{const dx=x-cx,dy=y-py;return[cx+dx*c-dy*s,py+dx*s+dy*c]}}
// copies a tall drawing into the picture, turned by deg about (px,py), above the waterline only
function whaleCopy(S,B,deg,px,py){const r=-deg*Math.PI/180,c=Math.cos(r),s=Math.sin(r);
  for(let y=0;y<WHALE_WL;y++){const row=S.g[y];for(let x=1;x<199;x++){const X=Math.round(px+(x-px)*c-(y-py)*s),Y=Math.round(py+(x-px)*s+(y-py)*c)+WHALE_OFF,q=B.g[Y]&&B.g[Y][X];if(q)row[x]=q}}}
// a pair of flukes, the notch at (x,y); up=-1 draws them pointing up (diving), the pale underside showing
function whaleFlukes(B,x,y,up=1,under=0){
  const P=[[0,-3],[10,-1],[24,3],[34,9],[26,11],[14,9],[4,11],[0,8]],o=WHALE_OFF;
  for(const s of[-1,1])pxPoly(B,P.map(([a,b])=>[x+s*a,y+up*b+o]),(a,b)=>{const v=(b-o-y)*up,n=fxRand(a*7+b,3);return under?(n<.12&&v>2?'#3a4a6e':WHALE_C.skin[v<1?3:2]):WHALE_C.skin[v<2?2:v<6?1:0]},0)}

function whaleDraw(q){
  const{h=80,lean=-12,sq=0,eyes='wise',m=0,fin=150,ffin=30,puff=0,ox=0,tail=0,wave=0,bob=0}=q,C=WHALE_C,S=bossSheet(),o=WHALE_OFF;
  const B=pxSheet(200,330),cx=160+ox;
  if(tail>0){ // diving: only her tail is left, flukes up, waving goodbye
    const top=WHALE_WL-46*tail,st=[];for(let j=Math.floor(top);j<WHALE_WL+12;j++){const w=5+(j-top)*.08;for(let x=Math.floor(cx-w);x<=cx+w;x++){const n=(x-cx)/w;st.push([x,j+o,C.skin[n<-.4?3:n<.3?2:1]])}}
    B.part(st,0);whaleFlukes(B,cx,top,-1,1);whaleCopy(S,B,wave,cx,WHALE_WL);
    const out=S.done();whaleFoam(out,cx-12,cx+12,wave);return out;
  }
  const L=WHALE_L*(1-sq*.01),T=WHALE_WL-h+bob,py=T+L*.45,k=1+sq*.012,W=u=>whaleW(u)*k;
  // the far flipper, behind her
  {const u=.5,bx=cx+W(u)*.6,by=T+L*u+o;B.shard(bx,by,30,9,ffin,C.far,0)}
  // her body: lit from the upper left; the throat grooves run down her front
  const body=[];for(let j=Math.floor(T);j<=Math.ceil(T+L);j++){const u=(j-T)/L,w=W(u);if(w<=0)continue;
    const wl=w+(puff&&u>.2&&u<.58?Math.sin((u-.2)/.38*Math.PI)*5*puff:0);
    for(let x=Math.floor(cx-wl);x<=cx+w;x++){const nx=x<cx?(x-cx)/wl:(x-cx)/w,l=-.55*nx+.45*Math.sqrt(Math.max(0,1-nx*nx))-.05-(u>.6?.4*(u-.6):0);
      let t=l>.52?3:l>.16?2:l>-.28?1:0;if(nx<-.22&&nx>-.93&&u>.34&&u<.64&&(x-Math.round(cx)+300)%3===0)t=Math.max(0,t-1);
      body.push([x,j+o,C.skin[t]])}}
  B.part(body,0);
  whaleFlukes(B,cx,T+L,1,0);
  // knobs along the front of her snout, barnacle freckles on top
  for(let d=3;d<24;d+=5){const w=W(d/L);B.blob([[cx-w,T+d+o,1.8,1.6,C.skin]],0)}
  for(const[f,d,s]of[[-.3,6,1],[.1,4,0],[-.55,12,1],[.35,9,0],[-.15,15,1],[.5,17,1],[-.7,23,0],[.2,21,1],[.62,27,0]]){const x=Math.round(cx+f*W(d/L)),y=Math.round(T+d)+o;
    B.part(s?[[x,y,C.grey[1]],[x+1,y,C.grey[2]],[x,y+1,C.grey[0]],[x+1,y+1,C.grey[1]]]:[[x,y,C.grey[0]],[x+1,y,C.grey[1]]])}
  // the blowhole, on her back near the top
  {const bx=Math.round(cx+W(.17)*.42),by=Math.round(T+.17*L)+o;B.part([[bx-2,by,C.mouth],[bx-1,by+1,C.mouth],[bx+2,by,C.mouth],[bx+1,by+1,C.mouth]])}
  // the mouth: a long line down her front; open, the lower jaw swings out and the baleen shows
  {const end=Math.round(.36*L),line=[];for(let d=3;d<=end;d++){const u=d/L,x=Math.round(cx-W(u)*.42-(d>end-4?(d-end+4)*.6:0)),y=Math.round(T+d)+o,g=Math.round(m*9*(1-d/end));
      if(g>0){for(let i=1;i<=g;i++)line.push([x-i,y,i===1?C.bal:i<g*.5?C.in[1]:C.in[0]]);if(d>end*.55)line.push([x-g+1,y,C.in[2]]);for(let i=0;i<Math.round(g*.6);i++)line.push([Math.round(cx-W(u))-1-i,y,C.skin[2]])}
      line.push([x,y,C.mouth])}
    line.push([Math.round(cx-W(end/L)*.42)-3,Math.round(T+end)-1+o,C.mouth]);B.part(line,0)}
  // the near flipper, long and knobbly
  {const u=.47,bx=cx-W(u)*.72,by=T+L*u+o,a=fin*Math.PI/180;B.shard(bx,by,46,12,fin,C.skin,1);
    for(let d=8;d<40;d+=7){const w=6*Math.sin(Math.min(1,d/44)*Math.PI)*.8+1;B.part([[Math.round(bx+Math.cos(a)*d-Math.sin(a)*-w),Math.round(by+Math.sin(a)*d+Math.cos(a)*-w),C.skin[1]]])}}
  whaleCopy(S,B,lean,cx,py);
  // the eye is put on after turning, so it stays crisp
  const to=whaleTo(cx,py,lean*Math.PI/180),[ex,ey]=to(cx-W(.39)*.66,T+.39*L);if(ey<WHALE_WL-4)S.map(WHALE_EYES[eyes]||WHALE_EYES.wise,{k:'#1f2b4f',b:'#33508f',w:'#ffffff',g:'#7d93bd'},Math.round(ex)-4,Math.round(ey)-3);
  const out=S.done();
  // white water where she meets the sea
  if(h>-4&&h<L+14){const[l]=to(cx-W(Math.min(1,(WHALE_WL-T)/L)),WHALE_WL),[r]=to(cx+W(Math.min(1,(WHALE_WL-T)/L)),WHALE_WL);whaleFoam(out,Math.min(l,r),Math.max(l,r),h)}
  return out;
}
function whaleFoam(g,a,b,seed){for(let x=Math.floor(a-6);x<=b+6;x++){if(x<1||x>198)continue;const n=Math.sin(x*.7+seed*.3)*1.2+Math.sin(x*.23-seed*.11),hgt=x<a||x>b?1:2+Math.round(n);
  for(let j=0;j<=hgt;j++)g[WHALE_WL-1-j][x]=WHALE_C.foam[j===hgt?2:j>0?1:(x+j)%2?1:0]}}

// ---- moves
const WHALE0={h:80,lean:-12,sq:0,eyes:'wise',m:0,fin:192,ffin:30,puff:0,ox:0,tail:0,wave:0,bob:0,size:.01};
const WHALE_HIT={h:72,lean:-2,sq:3,eyes:'hurt',m:.4,fin:228,ffin:60};
MONSTERS.whale=boss4(whaleDraw,WHALE0,{
  // the sea swells and darkens, a shape grows under it, and she rises with the water pouring off; one spout to say hello
  arrive:[[{h:-46,eyes:'shut'},14,1],[{h:24,lean:-4,eyes:'shut',fin:165},10,10,'in'],[{h:94,lean:-17,eyes:'shut',fin:175,sq:-2},12,12],[{h:80,eyes:'shut'},6,6],[{eyes:'wide'},4,1],
    [{puff:1,sq:3,h:77,eyes:'shut'},6,5],[{puff:0,sq:-3,h:85,eyes:'wise',m:.2},8,2],[{},6,5]],
  idle:[[(k,u)=>({h:80+Math.sin(u*TAU_)*2.5,lean:-12+Math.sin(u*TAU_+1)*2,fin:192+Math.sin(u*TAU_*2)*14,ffin:30+Math.sin(u*TAU_*2+1)*8,eyes:k>30&&k<34?'shut':'wise',puff:k>52&&k<58?.5:0}),80]],
  // a deep breath in, and the biggest spout of the winter: it comes down on the student as icy hail
  spout:[[{puff:1,sq:3,h:75,eyes:'shut',lean:-8},12,10],[{puff:0,sq:-3,h:87,eyes:'wide',m:.2,lean:-14},3,1],[k=>({sq:-3+wob(k,.6),h:87,eyes:'wide',m:.2,lean:-14}),10],[{eyes:'happy'},8,5],[{},8,6]],
  // under, gone... then the whole whale leaps out of the sea and comes down in a wave that rolls up the shore
  breach:[[{h:70,sq:3,fin:210},5,4],[{h:-30,lean:0,eyes:'shut',fin:170},10,10,'in'],[{h:-60,lean:0,eyes:'shut'},8,1],
    [(k,u)=>{const e=1-(1-u)**2;return{h:-60+215*e,lean:-24*e,ox:-12*e,eyes:'wide',m:.3,fin:205,ffin:10}},10],
    [(k,u)=>({h:155-215*u*u,lean:-24-48*u,ox:-12-26*u,eyes:'wide',m:.3,fin:210,ffin:10}),9],[{h:-60,lean:0,ox:0,eyes:'shut'},4,1],[{h:80,lean:-12,eyes:'wise'},12,12],[{},5,4]],
  hurt:[[WHALE_HIT,6,1],[{h:78,lean:-16,eyes:'wide',fin:178,sq:-1},4,3],[{},4,3]],
  // she sings a long song, sinks, and her tail comes up to wave goodbye before it slips under
  escape:[[WHALE_HIT,5,1],[(k,u)=>({eyes:'happy',m:.22+.14*Math.sin(k*.5),h:82+Math.sin(u*TAU_)*3,lean:-18,fin:192+Math.sin(k*.3)*25}),30],[{h:-12,lean:-4,eyes:'shut',m:0,fin:170},18,18,'in'],
    [{h:-60,tail:.02},2,1],[(k,u)=>({h:-60,tail:Math.sin(Math.min(1,u*1.6)*Math.PI/2),wave:Math.sin(k*.42)*14*Math.min(1,u*2)}),30],[(k,u)=>({h:-60,tail:1-u*1.1,wave:-u*8}),10]]
},{hits:{spout:24,breach:48},shake:{arrive:26,spout:13,breach:39},gone:98});

// her pose at tick k of a move, for the effects that follow her
const whalePose=(mv,k)=>{const l=MONSTERS.whale.moves[mv];return l&&l[Math.max(0,Math.min(l.length-1,Math.floor(k)))][0]};
function whaleSpots(q){const h=q.h,cx=160+(q.ox||0),T=WHALE_WL-h+(q.bob||0),L=WHALE_L*(1-(q.sq||0)*.01),k=1+(q.sq||0)*.012,to=whaleTo(cx,T+L*.45,(q.lean||0)*Math.PI/180);
  return{cx,T,hole:to(cx+whaleW(.17)*k*.42,T+.17*L),mouth:to(cx-whaleW(.12)*k*.6,T+.12*L),top:to(cx,T+3)}}
function whaleNote(p,x,y,two,c){const f=two?['.####','.#..#','.#..#','##.##','##.##']:['..##','..#.','..#.','###.','###.'];x=Math.round(x);y=Math.round(y);
  f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(x+i+a,y+j+b,'#24345e')}));f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')p(x+i,y+j,c)}))}
// a column of spray from her blowhole up to row top
function whaleColumn(p,X,Y,top,k,w0=2){for(let y=Math.floor(top);y<=Y;y++){const u=(Y-y)/Math.max(1,Y-top),w=w0+u*7+Math.sin(y*.45+k*1.3)*1.1;
  for(let i=-w;i<=w;i++){const e=Math.abs(i)/w;if(e>.75&&fxRand(Math.round(i)+y*13,k)<.5)continue;p(X+i+u*u*-6,y,e<.35?'#ffffff':e<.7?'#cfeaff':'#7fc0ef')}}
  for(let i=0;i<10;i++){const a=fxRand(i,k>>1)*6.28,r=6+fxRand(i,7)*10;p(X-6+Math.cos(a)*r,top+Math.sin(a)*r*.5,WHALE_RAIN[(i+k)%6])}}
// the wall of sea water and ice that rolls up the shore after a breach; its front is at x
function whaleWave(p,x,size){for(let d=0;d<70;d++){const X=x+d;if(X<0||X>199)continue;const H=(d<7?26*Math.sqrt(d/7):26-(d-7)*.38)*size;if(H<1)continue;
  for(let j=0;j<H;j++){const Y=GY+2-j,top=H-j;p(X,Y,top<2?'#ffffff':top<4?'#cfeaff':top<6&&(d+j)%2?'#7fc0ef':j%5===2&&(d+Math.floor(j/5)*3)%7<3?'#7fc0ef':j<H*.4?'#24609f':'#2a6fb8')}}
  for(let d=0;d<9;d++){const X=x-Math.sin(d/8*3)*5,Y=GY+2-26*size+d*1.4;p(X,Y,'#ffffff');p(X+1,Y,'#cfeaff')} // the curl at the front
  for(const[d,s]of[[12,5],[28,7],[47,4]]){const H=(26-(d-7)*.38)*size;if(H<3)continue;for(let i=-s;i<=s;i++)for(let j=0;j<3;j++)p(x+d+i+j*.5,GY+2-H-2+j+i*.15,j?'#d4e8fa':'#ffffff')}}

BOSS_BACK.whale=function(p,mv,k,t){
  // swells over the whole sea, bigger while she moves
  const big=1+(mv==='arrive'&&k<50?1.6:0)+(mv==='breach'&&k>20&&k<62?2.2:0)+(mv==='escape'&&k>40?1:0);
  for(let b=0;b<7;b++){const y0=68+b*4,A=(1+b*.45)*big;for(let x=0;x<200;x++){const y=y0+Math.sin(x*.05+b*1.3-t*.06)*A;if((x*3+b*7+Math.floor(t/3))%11<4)p(x,y,b<3?'#9fd4f6':'#cfeaff');else if((x+b)%5===0)p(x,y+1,'#24609f')}}
  // the water darkens where she is about to come up
  const D=mv==='arrive'?(k<12?k/12:k<26?1:Math.max(0,1-(k-26)/8)):mv==='breach'?(k<5?0:k<23?Math.min(1,(k-5)/10):Math.max(0,1-(k-23)/5)):0;
  if(D>0)for(let y=70;y<WHALE_WL+1;y++)for(let x=110;x<200;x++){const e=((x-160)/(8+30*D))**2+((y-84)/(3+7*D))**2;if(e<1&&(x+y)%2===0)p(x,y,e<.4?'#163f73':'#1b4c86')}
  // a mist with a rainbow in it, brightest after a spout
  const f=.1+(mv==='spout'&&k>22?.7*Math.max(0,1-(k-22)/50):0)+(mv==='arrive'&&k>58?.35:0)+(mv==='escape'&&k>92?.75:0);
  for(let a=0;a<180;a+=.6){const q=a*Math.PI/180;for(let r=0;r<6;r++){const R=92-r,x=Math.round(90+Math.cos(q)*R),y=Math.round(124-Math.sin(q)*R);if(y<66&&fxRand(x*131+y,5)<f)p(x,y,WHALE_RAIN[r])}}
};

BOSS_FX.whale=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,Wt=WHALE_WATER,q=whalePose(mv,k),at=q&&whaleSpots(q);
  const drips=(n,seed)=>{if(!at)return;for(let i=0;i<n;i++){const s=fxRand(i,seed),x=at.cx-26+s*52,y0=at.T+10+fxRand(i,seed+1)*50,u=(k*1.7+i*7)%26;if(y0+u*2<WHALE_WL)p(x,y0+u*2,u<6?'#ffffff':'#cfeaff')}};
  if(mv==='arrive'){
    if(k<24)for(let i=0;i<8;i++){const u=((k+i*5)%16)/16;p(140+fxRand(i,2)*40+Math.sin(u*6+i)*2,WHALE_WL-u*16+8,u<.5?'#cfeaff':'#ffffff')}
    ring(p,k-24,160,WHALE_WL+2,14,62,Wt,.22,11);for(const s of[-1,1])puff(p,k-24,160+s*30,WHALE_WL,12,Wt,s+3);bits(p,k-24,160,WHALE_WL-20,40,Wt,{sp:4.4,up:3.2,seed:3,life:18});
    if(k>24&&k<50)drips(14,4);
    if(k>=52&&k<64){const[X,Y]=at.hole;whaleColumn(p,X,Y,Math.max(Y-50,Y-(k-52)*18),k)}if(k>=60)bits(p,k-60,at?at.hole[0]-6:150,20,16,Wt,{sp:2.4,up:.5,seed:9,life:12})}
  if(mv==='idle'){const c=k%80;if(c>52&&c<62){const s=whaleSpots(whalePose('idle',c)),[X,Y]=s.hole;bits(p,c-53,X,Y-2,12,Wt,{sp:1.6,up:1.8,seed:5,life:8})}
    if(c>8&&c<40){const s=whaleSpots(whalePose('idle',c));for(let i=0;i<3;i++){const u=((c+i*9)%28)/28;p(s.cx-24+i*20,s.T+40+u*40,'#ffffff')}}}
  if(mv==='spout'){const[X,Y]=at.hole;
    if(k<12)for(let i=0;i<10;i++){const a=fxRand(i,1)*6.28,u=1-((k+i*1.3)%6)/6,r=8+u*22;for(let d=0;d<3;d++)p(X+Math.cos(a)*(r+d),Y-6+Math.sin(a)*(r+d)*.6,'#ffffff')}
    if(k>=12&&k<30){const top=k<26?Math.max(0,Y-(k-12)*30):Math.min(Y,(k-26)*24);whaleColumn(p,X,Y,top,k,3)}star(p,k-12,X,Y-4,12,Wt);ring(p,k-12,X,Y,6,30,Wt,.5,8);
    // the spout comes down on the student as icy hail
    for(let i=0;i<46;i++){const s=11+i*.45,v=k-s;if(v<0)continue;const x=6+fxRand(i,1)*72+v*-.4,y=-10-fxRand(i,2)*18+v*9;
      if(y<GY){for(let d=1;d<4;d++)p(x+d*.13,y-d*2,'#cfeaff');p(x,y,'#ffffff');p(x+1,y,'#a6e8ff');p(x,y+1,'#a6e8ff');p(x+1,y+1,'#57c1f0')}else if(y<GY+20){const b=(y-GY)/9;p(x-1-b,GY+1-b,'#ffffff');p(x+1+b,GY+1-b,'#ffffff')}}
    star(p,k-24,HX+14,GY-24,16,Wt);bits(p,k-24,HX+14,GY-20,28,Wt,{sp:3.6,up:1.6,seed:6,life:14});puff(p,k-26,HX+14,GY,10,Wt,2);for(let i=0;i<4;i++)glint(p,k-30-i*3,40+i*22,30+fxRand(i,4)*20,3,['#b48cff','#7cc4ff','#ffe66e','#ffffff'])}
  if(mv==='breach'){
    if(k<16)drips(10,2);if(k>=14&&k<24)for(let i=0;i<10;i++){const u=((k+i*3)%10)/10;p(144+fxRand(i,3)*34,WHALE_WL-u*12,'#ffffff')}
    // out of the sea: a burst of water, and drops trailing her
    ring(p,k-23,160,WHALE_WL+2,16,66,Wt,.22,10);bits(p,k-23,160,WHALE_WL-10,44,Wt,{sp:4.8,up:4,seed:4,life:18});puff(p,k-23,145,WHALE_WL,13,Wt,1);puff(p,k-23,175,WHALE_WL,13,Wt,2);
    if(k>=23&&k<42&&at)for(let i=0;i<16;i++){const a=fxRand(i,5);p(at.cx-30+a*60+fxRand(i,k)*4,at.T+60+fxRand(i,6)*60+(k%3),'#ffffff')}
    // the crash, then the wave
    for(let i=0;i<6;i++)puff(p,k-39-i*.6,96+i*16,WHALE_WL,13,Wt,i+4);ring(p,k-39,140,WHALE_WL+2,24,88,Wt,.2,13);bits(p,k-39,136,WHALE_WL-14,60,Wt,{sp:5.4,up:4.6,seed:8,life:22});
    for(let i=0;i<4;i++){const v=k-39;if(v<0||v>20)continue;const x=110+i*20-v*(1.4+i*.5),y=WHALE_WL-12-v*(5-i*.6)+v*v*.45;if(y<GY)for(let a=-3;a<=3;a++)for(let b=0;b<3;b++)p(x+a,y+b+a*(i%2?.4:-.4),b?'#d4e8fa':'#ffffff')}
    if(k>=39&&k<58){const x=130-(k-39)*11;whaleWave(p,x,k<48?Math.min(1,(k-38)/4):Math.max(0,1-(k-48)/9))}
    star(p,k-48,HX+12,GY-22,18,Wt);bits(p,k-48,HX+12,GY-18,34,Wt,{sp:4.2,up:2.4,seed:9,life:15});puff(p,k-50,HX-4,GY,11,Wt,3);puff(p,k-50,HX+30,GY,11,Wt,5)}
  if(mv==='hurt'||mv==='stun'){bits(p,k,140,40,22,Wt,{sp:3.4,up:1.8,seed:2,life:14});star(p,k,136,44,9,Wt)}
  if(mv==='escape'){if(k<8)bits(p,k,140,40,22,Wt,{sp:3.4,up:1.8,seed:2,life:14});
    // her song, a long one
    for(let i=0;i<9;i++){const s=5+i*3.2,u=(k-s)/24;if(u<0||u>1||!at&&k>35)continue;const m=whaleSpots(whalePose('escape',Math.min(k,30))).mouth;if(u>.8&&k%2)continue;whaleNote(p,m[0]-6-u*52+Math.sin(u*7+i)*4,m[1]-u*42,i%3===1,WHALE_RAIN[i%6])}
    if(k>35&&k<55)drips(14,7);if(k>=53&&k<60)for(let i=0;i<8;i++)puff(p,k-53-i*.5,130+i*8,WHALE_WL,8,Wt,i);
    if(k>=56&&k<88)for(let i=0;i<6;i++){const u=((k+i*5)%14)/14,q2=whalePose('escape',k),top=WHALE_WL-46*(q2.tail||0);if(q2.tail>.3)p(160-30+i*12+(q2.wave||0)*.2,top+8+u*30,'#ffffff')}
    puff(p,k-92,160,WHALE_WL,14,Wt,4);ring(p,k-92,160,WHALE_WL+2,10,56,Wt,.22,10);bits(p,k-92,160,WHALE_WL-6,30,Wt,{sp:3.8,up:3.4,seed:6,life:16})}
};
if(typeof module!=='undefined')module.exports={whaleDraw,WHALE0,WHALE_C,whaleW};
