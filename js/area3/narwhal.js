'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Narwhal knight: a noble narwhal who has read a great many books about knights. It stands upright on its tail
// on the ice, in a little helmet with a red plume, a shield strapped to one flipper and its long spiral tusk held high
// like a lance. Drawn on a sheet the size of the fight picture, like the other bosses.
const NARWHAL_C={skin:['#2b3a5e','#46608c','#6f8db8','#a9c0de'],belly:['#8ea3c0','#c3d1e3','#e6eef7','#ffffff'],spot:'#25324f',
  tusk:['#8a6a3a','#cdb07a','#f1e2b8','#fffaee'],steel:['#3a4258','#6c7896','#aab6d2','#eef3ff'],plume:['#7c1e2c','#c8323c','#ee5b5f','#ff9a8e'],
  shield:['#7c1e2c','#c8323c','#ee5b5f','#ff9a8e'],gold:['#8a5a12','#d39a2c','#f6cd5a','#fff3b0'],cloth:['#9aa6c6','#d6deee','#f6f9ff','#ffffff']};
const NARWHAL_EYES={on:['kkk..','..kk.','.kkk.','.kwk.','.kkk.'],fierce:['kk...','.kkk.','..kk.','.kwk.','.kkk.'],wide:['.....','.kkk.','kwwk.','kwkk.','.kk..'],
  shut:['.....','.....','.....','kkkk.','.....'],happy:['.....','.....','.kk..','k..k.','.....'],hurt:['.....','k..k.','.kk..','k..k.','.....']};
const NARWHAL_MOUTH={smile:['k....','.kkk.'],open:['.kk..','kmmk.','.kk..'],flat:['kkkk.'],o:['.k.','k.k','.k.']};
function narwhalShield(T,x,y,s=1){const C=NARWHAL_C,o=[];for(let j=-6*s;j<=7*s;j++)for(let i=-5*s;i<=5*s;i++){const v=j/(7*s),lim=j<0?5*s:5*s*Math.sqrt(Math.max(0,1-v*v));if(Math.abs(i)>lim)continue;
    const edge=Math.abs(i)>lim-1.3||j<-6*s+1.3,l=-i*.08-j*.06;o.push([x+i,y+j,edge?C.gold[l>0?3:2]:Math.abs(i)<.8&&j>-4*s&&j<5*s||Math.abs(j+1)<.8&&Math.abs(i)<3.5*s?C.gold[2]:C.shield[l>.2?3:l>-.2?2:1]])}
  return T.part(o,1)}
function narwhalDraw(p){
  const{sq=0,tilt=0,tusk=232,visor=0,eyes='on',mouth='smile',na=130,nl=13,fa=60,sink=0,sway=0,cloth=0,shieldAt=1,plume=1}=p,C=NARWHAL_C,X=BX,G=BG_;
  const T=bossSheet(),vy=y=>G-(G-y)*(1-sq*.022),wx=x=>X+(x-X)*(1+sq*.016);
  // the far flipper first, behind the body (it holds the polishing cloth)
  const fsh=[wx(X+5),vy(G-35)],ft=[fsh[0]+Math.cos(rad(fa))*13,fsh[1]+Math.sin(rad(fa))*13];T.limb(fsh,ft,7,4.6,C.skin,1);
  // tail flukes resting on the ice, and a narrow tail stock up into the body
  T.blob([[wx(X-10),G-3,10,3,C.skin],[wx(X+17),G-3,9.5,3,C.skin],[wx(X+3),vy(G-10),7,8.5,C.skin,1]],1);
  // one long body standing up: a broad chest, a pale front, speckles on the back
  T.blob([[wx(X+2),vy(G-23),13.5,12.5,C.skin],[wx(X+1),vy(G-30),14.5,12,C.skin,.5],[wx(X),vy(G-38),15.5,12.5,C.skin,1],[wx(X-4),vy(G-50),12.5,10.5,C.skin,2],[wx(X-13),vy(G-46),6.5,5,C.skin,3]],1,(x,y,t,nx,ny)=>{
    if(nx<-.42&&y>vy(G-45)&&y<vy(G-13))return C.belly[t];
    const h=fxRand(Math.floor(x/3)*31+Math.floor(y/3),77);if(nx>-.3&&h<.2&&(Math.round(x)%3)+(Math.round(y)%3)<2)return t>2?C.skin[1]:C.spot;return null});
  // the tusk: one long spiral, from the upper lip, tapering to a point
  {const a=rad(tusk),ux=Math.cos(a),uy=Math.sin(a),bx=wx(X-17),by=vy(G-47),L=46,o=[];
    for(let i=0;i<=L;i+=.5){const w=3.3*(1-i/L)+.7;for(let d=-w;d<=w;d+=.5){const X2=bx+ux*i-uy*d,Y2=by+uy*i+ux*d,st=((i*.9+d*1.3)%4+4)%4<1.1,l=-d/w;
      o.push([X2,Y2,st?C.tusk[l>.3?1:0]:C.tusk[l>.45?3:l>-.2?2:1]])}}T.part(o,1)}
  // the face
  const k={k:'#141a2e',w:'#ffffff',m:'#5e1428'},ex=Math.round(wx(X-12)),ey=Math.round(vy(G-53));
  if(visor<.5)T.map(NARWHAL_EYES[eyes],k,ex,ey);T.map(NARWHAL_MOUTH[mouth],k,Math.round(wx(X-17)),Math.round(vy(G-43)));
  T.part([[ex+4,ey+5,'#f2a0b4'],[ex+5,ey+5,'#f2a0b4']]);
  // the helmet: a steel dome with a band, the visor up on the brow or down over the eyes, and a plume that sways
  {const hx=wx(X-2),hy=vy(G-58)+visor*1.5,H=bossSheet();
    if(plume){const l=[];for(let i=0;i<=14;i++){const u=i/14;l.push([hx+1+u*20+sway*u*u*1.2,hy-10-Math.sin(u*2.9)*8+u*u*9+Math.abs(sway)*u*.4,4.8-u*2.6,4.2-u*2.2,C.plume,i*.15])}H.blob(l,1,(x,y,t)=>(Math.round(x*2+y*3)%7===0&&t>1)?C.plume[1]:null)}
    H.blob([[hx,hy,11,9,C.steel]],1);const cut=[];for(let y=Math.round(hy)+4;y<=hy+10;y++)for(let x=hx-12;x<=hx+12;x++)cut.push([x,y]);for(const[x,y]of cut){const X2=Math.round(x),Y2=Math.round(y);if(H.g[Y2])H.g[Y2][X2]=null}
    const band=[];for(let x=-11;x<=11;x++)for(let j=0;j<2;j++)band.push([hx+x,hy+2+j,C.gold[j?1:x<0?3:2]]);H.part(band,1);
    const vv=[],vtop=hy+(visor?2:-6),vh=visor?7:4;for(let j=0;j<vh;j++)for(let i=-11;i<=-1;i++){const slit=visor&&(j===2||j===4)&&i<-3&&i>-10;vv.push([hx+i,vtop+j,slit?'#141a2e':C.steel[j===0?3:i<-8?2:1]])}H.part(vv,1);
    H.part([[hx-3,hy-6,C.steel[3]],[hx-2,hy-7,C.steel[3]],[hx-1,hy-7,C.steel[3]],[hx,hy-8,C.steel[2]]]);T.part(H.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[])),1)}
  // the near flipper, in front, with its shield
  {const sh=[wx(X-6),vy(G-33)],t=[sh[0]+Math.cos(rad(na))*nl,sh[1]+Math.sin(rad(na))*nl];T.limb(sh,t,7,5,C.skin,1);
    if(shieldAt)narwhalShield(T,Math.round(shieldAt===2?(sh[0]+t[0])/2-2:t[0]-1),Math.round(shieldAt===2?(sh[1]+t[1])/2+3:t[1]+2))}
  if(cloth){const cx=Math.round(ft[0]),cy=Math.round(ft[1]);T.blob([[cx,cy,3.6,2.6,C.cloth],[cx+2,cy+2,2,2.4,C.cloth]],1)}
  const L=bossSheet();L.lay(T,tilt,X,G-4);
  const S=bossSheet();if(sink){const o=[];L.g.forEach((r,y)=>r.forEach((c,x)=>{if(c)o.push([x,y+sink,c])}));S.part(o,0)}else S.part(L.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[])),0);
  return clipGround(S,G+2).done();
}

// ---- moves: [pose, ticks, ticks to get there, how], as in bosses.js. y lifts the whole knight (the stage does that), dx moves it
const NARWHAL0={dx:0,y:0,sq:0,tilt:0,tusk:232,visor:0,eyes:'on',mouth:'smile',na:130,nl:13,fa:60,sink:0,sway:0,cloth:0,shieldAt:1,plume:1};
const NARWHAL_HIT={dx:7,tilt:9,visor:1,mouth:'open',tusk:250,na:100,sway:-4,sq:2};
MONSTERS.narwhal=boss4(narwhalDraw,NARWHAL0,{
  // out of the sea in a high arc, nose first; it lands on its tail, flourishes the tusk and salutes
  arrive:[[(k,u)=>{const h=95*Math.sin(Math.PI*u)-60*(1-u);return{dx:42-42*u,y:Math.max(0,h),sink:Math.max(0,-h),tilt:80-130*u,tusk:200,eyes:'fierce',mouth:'o',sway:6*u}},24],[{sq:10,tilt:0,eyes:'shut',sway:-5},2,1],[{sq:-2,eyes:'wide'},4,3],
    [{tusk:165,eyes:'fierce',mouth:'open',tilt:-4,sway:3},5,4],[{tusk:262,eyes:'fierce',tilt:3,sway:-3},4,3,'back'],[{tusk:232},4,3],
    [{na:248,nl:18,shieldAt:2,eyes:'shut',mouth:'smile'},5,4],[k=>({na:248,nl:18,shieldAt:2,eyes:'shut',sway:wob(k,1)}),10],[{},5,4]],
  // it bounces on its tail; now and then it polishes its tusk with a cloth and admires it
  idle:[[(k,u)=>{const ph=k>=46&&k<78,b=Math.abs(Math.sin(k*.2));return{y:ph?0:b*3.2,sq:ph?Math.sin(k*.5)*.4:(b<.25?2.2:-.4),sway:Math.sin(k*.2+1)*3,
      cloth:ph?1:0,fa:ph?208+Math.sin((k-46)*.45)*24:60,tusk:ph?226:232,eyes:ph?(k>70?'happy':'shut'):k%40>36?'shut':'on',mouth:ph&&k>70?'open':'smile'}},92]],
  // the tusk comes down like a lance; a dash across the ice, a poke, and a long skid back
  joust:[[{tusk:180,tilt:6,sq:4,eyes:'fierce',mouth:'flat',sway:5,na:150},8,5],[k=>({tusk:180+wob(k,1.5),tilt:6,sq:4,eyes:'fierce',mouth:'flat',sway:5+wob(k,1),na:150}),6],
    [{dx:-50,tusk:174,tilt:-14,sq:-2,eyes:'fierce',mouth:'open',sway:9,na:150},4,4,'in'],[k=>({dx:-50+wob(k,1),tusk:174,tilt:-12,eyes:'fierce',mouth:'open',sway:8,na:150}),4],
    [{dx:-40,tusk:200,tilt:8,eyes:'wide',mouth:'o',sway:-6},4,3],[(k,u)=>({dx:-40+40*u,tusk:200+32*u,tilt:8*(1-u)+wob(k,1.2)*(1-u),eyes:'on',sway:-6+6*u}),16],[{sq:3},3,2],[{},4,3]],
  // down into a hole in the ice; the water bursts up under the student and freezes as it falls
  geyser:[[{sq:6,tusk:262,eyes:'fierce',mouth:'flat',na:200,sway:4},7,5],[(k,u)=>({sink:76*u*u,tusk:268,eyes:'shut',mouth:'flat',sq:-3,na:230,sway:-6*u}),8],[{sink:90,tusk:268},26],
    [(k,u)=>({sink:90*(1-u)*(1-u),tusk:250,eyes:'wide',mouth:'open',sq:-4,sway:7}),8],[{sq:6,eyes:'shut',mouth:'smile',tusk:232},3,2],[{tusk:160,eyes:'fierce',sway:3},4,3],[{},6,4]],
  // the visor clangs shut over its eyes
  hurt:[[NARWHAL_HIT,6,1],[{tilt:-3,visor:1,na:248,nl:18,shieldAt:2,sway:3},5,2],[{visor:0,na:248,nl:18,shieldAt:2,eyes:'wide'},3,2],[{},3,3]],
  // a deep formal bow, a flop into a hole, and away under the ice with only the tusk and plume showing
  escape:[[NARWHAL_HIT,5,1],[{visor:0,eyes:'wide',mouth:'o'},5,3],[{tilt:-26,tusk:205,eyes:'shut',mouth:'smile',na:70,nl:12,sway:7},9,6],[k=>({tilt:-26,tusk:205,eyes:'shut',na:70,nl:12,sway:7+wob(k>>1,1)}),8],[{eyes:'happy'},5,4],
    [{tilt:-60,sink:20,tusk:220,eyes:'shut',mouth:'o',sway:9},5,3,'in'],[(k,u)=>({tilt:-20*(1-u),sink:20+38*u,tusk:262,eyes:'shut',sway:-5}),6],
    [(k,u)=>({sink:58+wob(k>>2,1),dx:u*u*150,tusk:262+wob(k>>2,3),sway:-7+wob(k>>2,2),tilt:wob(k>>2,2)}),34]]
},{hits:{joust:18,geyser:31},shake:{arrive:25,joust:18,geyser:31},gone:77});

// ---- what the moves throw about
const NARWHAL_W=['#1e5aa0','#3d8fd9','#9fd4f6','#ffffff'],NARWHAL_ICE=['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'];
function narwhalHole(p,x,y,rx,open=1){const r=rx*open;if(r<1)return;for(let j=-4;j<=4;j++)for(let i=-r-2;i<=r+2;i++){const d=(i/r)**2+(j/(3.4*open+.4))**2;if(d>1.35)continue;p(x+i,y+j,d>1?(j<0?'#ffffff':'#b8d4ee'):d>.7?'#2a6fb8':j<-1?'#3d8fd9':'#1e4f8c')}}
function narwhalSplash(p,k,x,y,n,seed,h=1){for(let i=0;i<n;i++){const r=q=>fxRand(i+seed*37,q),u=k-r(1)*3;if(u<0||u>14)continue;const vx=(r(2)-.5)*3.2,vy=-(2+r(3)*3)*h,X=x+vx*u*1.6,Y=y+vy*u+.32*u*u;if(Y<y+2){p(X,Y,NARWHAL_W[u<5?3:u<9?2:1]);if(i%2)p(X+1,Y,NARWHAL_W[2])}}}
function narwhalIcicle(p,x,y,l){for(let j=0;j<l;j++){const w=Math.max(0,(1-j/l)*2.2);for(let i=-w;i<=w;i++)p(x+i,y+j,i<-w*.3?'#ffffff':i<w*.4?'#a6e8ff':'#57c1f0')}}
BOSS_FX.narwhal=function(p,mv,k,F){const{puff,star,bits,ring,crack,glint}=F,X=BX,G=BG_;
  const blow=(t,x,y)=>{for(let i=0;i<9;i++){const u=t-i*.6;if(u<0||u>12)continue;const a=-1.57+(i-4)*.2,X2=x+Math.cos(a)*u*1.4,Y2=y+Math.sin(a)*u*1.9+u*u*.08;p(X2,Y2,u<6?'#ffffff':'#cfe6f8');if(u<5)p(X2+1,Y2,'#ffffff')}};
  if(mv==='arrive'){const at=u=>{const h=95*Math.sin(Math.PI*u)-60*(1-u);return[X+42-42*u,G-34-Math.max(0,h)]};
    narwhalHole(p,X+42,G+3,18,k<26?1:Math.max(0,1-(k-26)/8));narwhalSplash(p,k,X+42,G,26,1,1.4);
    if(k>3&&k<24)for(let i=1;i<7;i++){const[a,b]=at(Math.max(0,(k-i*1.2)/24));if(b<G-4)p(a+10,b+6,NARWHAL_W[i<3?3:2]),p(a+11,b+6,NARWHAL_W[2])}
    for(const s of[-1,1])puff(p,k-24,X+s*22,G,11,BC.snow,s+3);ring(p,k-24,X,G+2,20,66,BC.snow,.22,9);bits(p,k-24,X,G-6,22,BC.snow,{sp:4,up:2.2,seed:5});
    star(p,k-35,X-60,G-62,8,BC.gold);glint(p,k-39,X-58,G-88,5);if(k>=48&&k<62)glint(p,(k-48)%7,X-26,G-62,3)}
  if(mv==='idle'){const c=k%92;if(c<12||c>=24&&c<36)blow(c%24,X+4,G-63);if(c>=72&&c<80)glint(p,c-72,X-44,G-86,4);if(c>=48&&c<72&&c%6<3)p(X-30+Math.sin(c)*4,G-70,'#ffffff')}
  if(mv==='joust'){if(k>=14&&k<26)for(let i=0;i<6;i++){const x0=X-52+(k<18?(k-14)*13:52-(k-18)*1.5)+i*9;for(let d=0;d<6;d++)p(x0+d,G-30+i*5%14,'#ffffff')}
    for(let i=0;i<5;i++)puff(p,k-14-i,X-50+i*12,G,6,BC.snow,i);star(p,k-18,HX+14,G-36,16,BC.gold);bits(p,k-18,HX+14,G-36,22,BC.gold,{sp:4,seed:7});ring(p,k-18,HX+14,G-36,6,30,BC.gold,.9,7);
    if(k>=26&&k<42)for(let i=0;i<3;i++)puff(p,(k-26)%9,X-40+(k-26)*2.5+i*6,G,4+i,BC.snow,i+k)}
  if(mv==='geyser'){const open=k<6?0:k<14?Math.min(1,(k-6)/4):k<45?1:k<60?1-(k-45)/15:0;narwhalHole(p,X,G+3,20,open);if(k>=12&&k<18)narwhalSplash(p,k-12,X,G,18,2,.9);if(k>=49&&k<60)narwhalSplash(p,k-49,X,G,24,3,1.1);
    // the ice cracks under the student, then the water comes up
    const sx=HX+14;if(k>=18&&k<31){crack(p,k-18,sx,26,NARWHAL_ICE);if(k%2)for(let i=0;i<3;i++)p(sx-8+i*8,G-1-fxRand(i,k)*3,'#ffffff')}
    if(k>=29&&k<42){const t=k-29,hgt=Math.min(1,t/2.5)*72*(t>9?1-(t-9)/4:1);for(let j=0;j<hgt;j++){const w=9+Math.sin(j*.4+t)*2+(j>hgt-8?(j-hgt+8)*.9:0);for(let i=-w;i<=w;i++){const e=Math.abs(i)/w;if(e>.86&&(i+j+t)%3)continue;p(sx+i,G+1-j,e<.25?'#ffffff':e<.55?NARWHAL_W[2]:e<.8?NARWHAL_W[1]:NARWHAL_W[0])}}
      narwhalSplash(p,t,sx,G-hgt,20,4,1.4);star(p,t-2,sx,G-36,16,NARWHAL_W);ring(p,t,sx,G+2,10,50,NARWHAL_W,.22,9)}
    // and freezes as it falls
    if(k>=38&&k<58)for(let i=0;i<9;i++){const t=k-38-fxRand(i,8)*5;if(t<0)continue;const x=sx-22+fxRand(i,9)*44,y=G-70-fxRand(i,10)*20+t*t*.5+t*2;if(y<G-4)narwhalIcicle(p,x,y,6+fxRand(i,11)*5);else if(t<16)bits(p,Math.min(8,(y-G+4)/4),x,G-2,6,NARWHAL_ICE,{sp:2,seed:i})}}
  if(mv==='hurt'||mv==='stun'){if(k<4)for(let i=0;i<8;i++){const a=i/8*TAU_;p(X-4+Math.cos(a)*(10+k*3),G-60+Math.sin(a)*(7+k*2),'#ffffff')}star(p,k,X-8,G-60,9,['#3a4258','#aab6d2','#eef3ff','#ffffff']);bits(p,k,X-6,G-58,10,['#3a4258','#6c7896','#aab6d2','#ffffff'],{sp:2.6,seed:2})}
  if(mv==='escape'){if(k>=20&&k<34)glint(p,(k-20)%7,X-40,G-30,3);const open=k<30?0:k<36?(k-30)/4:k<46?1:Math.max(0,1-(k-46)/10);narwhalHole(p,X,G+3,20,Math.min(1,open));if(k>=33)narwhalSplash(p,k-33,X,G,24,6,1.1);
    if(k>=43&&k<80){const u=Math.min(1,(k-43)/34),dx=u*u*150;for(let x=X+6;x<X+dx+4;x++)if(x<200){p(x,G+1,x%4?'#2a6fb8':'#9fd4f6');p(x,G+2,'#b8d4ee')}
      for(let i=0;i<3;i++)puff(p,(k-43+i*3)%9,X+dx-6+i*5,G,4,NARWHAL_W.slice().reverse(),i+k)}}
};
if(typeof module!=='undefined')module.exports={narwhalDraw,NARWHAL_C,NARWHAL0};
