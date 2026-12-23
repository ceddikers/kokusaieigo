'use strict';
// Cyber Tokyo (the fourth collection, 12/23): robocat, a cat with a screen for a face and a plug for a tail.
// Its story while it waits: it looks about, its battery runs low, a socket of light comes up out of the ground, it plugs its tail in, fills up, and is delighted.
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,PI=Math.PI,R=Math.round,F=Math.floor,abs=Math.abs;
  const{oval,px,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx}=K.more;
  const SH=['#2e2670','#524aac','#8a84e8','#d0d2ff'],DK=['#141030','#262052','#413a88','#6a64c0'],CY=['#0a6cb8','#12b4f0','#5cf0ff','#d8ffff'],MG=['#8a1080','#f02ca8','#ff7cd4','#ffd8f4'],YE='#e8ff3a',RED='#ff4a5c';
  // what the screen shows, 12 wide and 7 high: c its light colour, d dimmer, m magenta
  const FACE={
    open:['............','..cc....cc..','..cc....cc..','..cc....cc..','............','.m..c.c...m.','.....c......'],
    left:['............','.cc....cc...','.cc....cc...','.cc....cc...','............','m..c.c...m..','....c.......'],
    right:['............','...cc....cc.','...cc....cc.','...cc....cc.','............','..m..c.c...m','......c.....'],
    shut:['............','............','............','..cc....cc..','............','.m..c.c...m.','.....c......'],
    happy:['............','..cc....cc..','.c..c..c..c.','.c..c..c..c.','............','.m..cccc..m.','.....cc.....'],
    low:['............','............','.ccc....ccc.','..c......c..','............','.....cc.....','....c..c....'],
    empty:['............','.cccccccccc.','.c........cc','.cr.......cc','.c........cc','.cccccccccc.','............'],
    love:['.mm.mm.mm.mm','.mmmmm.mmmmm','..mmm...mmm.','...m.....m..','............','.....cccc...','......cc....'],
  };
  const charge=n=>['............','.cccccccccc.','.c........cc','.c........cc','.c........cc','.cccccccccc.','............'].map((r,j)=>j<2||j>4?r:[...r].map((c,i)=>i>=2&&i<2+n?'g':c).join(''));
  const robocat=({lift=0,sq=0,f='open',legs=0,ear=0,tail='up',wag=0,tilt=0,sock=0,glow=0,scan=0,fx})=>{
    const g=K.blank(),o=-lift,hy=9.4+o+sq*.6+tilt,by=18.4+o+sq*.3;
    // the socket of light, and the tail: a cable with a two-pin plug
    if(sock){const h=sock>1?5:3;for(let y=0;y<h;y++)px(g,[[1,H-1-y],[2,H-1-y],[3,H-1-y],[4,H-1-y]],y===h-1?CY[3]:y%2?CY[1]:CY[2]);if(sock>1)px(g,[[2,H-4],[3,H-4]],DK[0])}
    const T=tail==='plug'?[[8,19],[6,20.4],[4.6,19],[3.4,17],[2.6,16.4]]:tail==='down'?[[8,20],[5,21.6],[3,21.6],[1.6,20.4]]:[[8,19],[5,20],[3,18],[2.6,15],[2.4+wag,12.6]];
    for(let i=1;i<T.length;i++)for(let t=0;t<=1;t+=.12){const x=T[i-1][0]+(T[i][0]-T[i-1][0])*t,y=T[i-1][1]+(T[i][1]-T[i-1][1])*t+o;px(g,[[F(x),F(y)]],glow&&(i*8+F(t*8)-glow)%6<2?CY[3]:DK[3]);px(g,[[F(x)+1,F(y)]],DK[2])}
    const[ex,ey]=T[T.length-1].map(F);
    if(tail==='plug'){px(g,[[1,16],[2,16],[3,16],[4,16],[1,17],[2,17],[3,17],[4,17]],MG[1]);px(g,[[1,16],[2,16]],MG[2]);px(g,[[2,18],[3,18]],YE)}
    else if(tail==='down')px(g,[[ex,ey+o],[ex,ey+1+o],[ex-1,ey+o],[ex-1,ey+1+o]],MG[1]);
    else{px(g,[[ex-1,ey+o],[ex,ey+o],[ex+1,ey+o],[ex+2,ey+o],[ex-1,ey-1+o],[ex,ey-1+o],[ex+1,ey-1+o],[ex+2,ey-1+o]],MG[1]);px(g,[[ex-1,ey-1+o],[ex,ey-1+o]],MG[2]);px(g,[[ex-1,ey-2+o],[ex+2,ey-2+o],[ex-1,ey-3+o],[ex+2,ey-3+o]],YE)}
    // legs: dark joints, pale feet with a light under each
    for(const[x,d,c]of[[8,-legs,1],[17,legs,1],[11,legs,2],[20,-legs,2]]){px(g,[[x+d,21+o],[x+1+d,21+o]],DK[1]);px(g,[[x+d,22+o],[x+1+d,22+o],[x+2+d,22+o]],SH[c]);px(g,[[x+d,23+o],[x+1+d,23+o],[x+2+d,23+o]],lift?CY[2]:SH[c-1])}
    // body: a pale shell, a dark belly line, a small light on its side
    oval(g,14.6,by,7.4,3.6-sq*.3,SH);for(let x=9;x<21;x++)K.dot(g,x,by+2.4,DK[2]);px(g,[[10,R(by-1)],[11,R(by-1)]],glow?CY[3]:CY[1]);px(g,[[10,R(by)],[11,R(by)]],CY[0]);
    // ears: tall, with a lit inside; they turn like aerials, and fold down a little when it is in the air
    const ey0=R(hy-9.4),en=7+Math.min(0,ey0);for(const[x0,s]of[[8,-1],[21,1]])for(let n=0;n<en;n++){const j=n*6/(en-1),w=.5+j*.6,x=x0+s*(6-j)*.32+ear*s*(6-j)*.22,Y=Math.max(0,ey0)+n;for(let i=-4;i<=4;i++){if(abs(i)>w)continue;K.dot(g,x+i,Y,j>2&&abs(i)<w-1.3?(j>4?MG[1]:MG[2]):i<-w+1.2?SH[3]:i>w-1.2?SH[1]:SH[2])}}
    // the head: a wide shell with cut corners round a dark glass
    const y0=R(hy-4.6),y1=y0+9;
    for(let y=y0;y<=y1;y++)for(let x=5;x<=24;x++){const e=(y===y0||y===y1)?2:(y===y0+1||y===y1-1)?1:0;if(x<5+e||x>24-e)continue;K.dot(g,x,y,y===y0||x===5+e&&y<y1-2?SH[3]:y===y1||x===24-e?SH[0]:x>22||y===y1-1?SH[1]:SH[2])}
    for(let y=y0+2;y<=y0+8;y++)for(let x=8;x<=21;x++){if((x===8||x===21)&&(y===y0+2||y===y0+8))continue;K.dot(g,x,y,(y-y0+scan)%4===0?'#1c1a4c':'#100e2c')}
    for(const y of[y0+5,y0+7]){px(g,[[6,y],[5,y],[4,y],[3,y+(y>y0+5?1:0)]],CY[2]);px(g,[[23,y],[24,y],[25,y],[26,y+(y>y0+5?1:0)]],CY[1])} // whiskers of light
    const weak=f==='low'||f==='empty',m=typeof f==='number'?charge(f):FACE[f];K.put(g,m,{c:weak?'#8c8cc8':CY[2],m:MG[1],r:RED,g:f>7?'#7dff9a':YE},9,y0+2);if(!weak)px(g,[[9,y0+2],[10,y0+2]],'#3a3890');
    // a light between the ears: red when it is tired
    px(g,[[13,y0],[14,y0],[15,y0],[16,y0]],weak?RED:scan%4<2?CY[3]:CY[2]);
    if(fx)fx(g);return K.outline(g)};
  const bolt=(g,x,y,c)=>px(g,[[x+1,y],[x,y+1],[x+1,y+1],[x+1,y+2],[x,y+3]],c);
  PETS.robocat={draw(m,k){
    if(m==='hop')return robocat({lift:R(hopLift(k)*.55),sq:hopSquash(k),legs:k>2&&k<9?1:0,ear:k>2&&k<9?-1:0,wag:k<6?1:0,f:k>2&&k<9?'happy':'open',scan:k>>1});
    if(m==='cheer'){const air=cheerAir(k);return robocat({lift:R(cheerLift(k)*.32),sq:cheerSquash(k),f:air?(k<10?'happy':'love'):'open',legs:air?((k>>1)%2?1:-1):0,wag:(k>>1)%2?1:-1,ear:(k>>1)%2?1:-1,scan:k>>1,fx:g=>cheerFx(g,k,0,5)})}
    k%=160;const p={sq:S(2*PI*k/32)*.3,scan:k>>2,wag:k%32<16?0:1};
    if(k<14)p.f='open';else if(k<16)p.f='shut';else if(k<30){p.f='left';p.ear=-1}else if(k<44){p.f='right';p.ear=1}else if(k<54)p.f=k%4<2?'open':'shut';
    else if(k<70){p.f='low';p.tilt=k<58?1:2;p.tail='down';p.ear=k<60?0:1}else if(k<80){p.f=(k>>1)%3?'empty':'low';p.tilt=2;p.tail='down';p.sock=k<74?0:k<77?1:2}
    else if(k<126){p.tail='plug';p.sock=2;p.glow=k>>1;p.f=k<84?'empty':Math.min(8,1+F((k-84)/5));p.tilt=k<88?2:k<96?1:0}
    else if(k<148){p.f=k<134?'happy':k<142?'love':'happy';p.wag=(k>>2)%2?1:-1;p.lift=k<142?R(1.6*abs(S(PI*(k-126)/8))):0;p.sock=k<128?2:k<130?1:0}else p.f=k<150?'shut':'open';
    p.fx=g=>{if(k>=84&&k<126){const t=(k-84)%14;if(t<10)bolt(g,t%4<2?1:0,R(13-t*.8),t<6?YE:CY[2])}if(k>=128&&k<146){const t=k-128;px(g,[[1,12-(t>>1)],[2,11-(t>>1)],[0,11-(t>>1)],[1,10-(t>>1)]],CY[2]);px(g,[[26,9-(t>>2)],[27,8-(t>>2)]],YE)}};
    return robocat(p)}};
}
