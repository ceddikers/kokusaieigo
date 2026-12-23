'use strict';
// Dreamland (the fourth collection, 12/23): baku, the small tapir who eats bad dreams
{
  const K=PET_KIT,H=PET_H,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round;
  const{INK,BLUSH,ell,fill,oval,px,eye,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx,spark}=K.more;
  const V=['#4c3f94','#7166bf','#9a92e2','#cbc6ff'],CR=['#d0a0b0','#f4d8cc','#fff4e2','#ffffff'],LG=['#3e3280','#5a4ca4','#7c6fc6','#a89ce6'],ST=['#e08a2a','#ffc83c','#ffe88a','#fffbd8'],PK='#ff9ab4';
  // up: the trunk from hanging (0) to lifted (1); long: stretched; b: the dream bubble {x,y,r,pull}; glow: a dream lights up the tummy
  const baku=({lift=0,sq=0,st='open',up=0,long=0,legs=0,ear=0,puff=0,glow=0,nod=0,b,fx})=>{
    const g=K.blank(),o=-lift,bx=9.6,by=15.4+o+sq*.6,hx=16.4+nod*.3,hy=11.6+o+sq*.7+nod;
    // far legs, tail
    for(const x of[6+legs,14-legs]){for(let j=0;j<4;j++)px(g,[[x,H-4+j+o],[x+1,H-4+j+o],[x+2,H-4+j+o]],j>2?V[1]:LG[0])}
    px(g,[[1,R(by-2)],[0,R(by-3)],[1,R(by-3)]],V[1]);
    // the round body: a cream blanket of fur over the back half, as tapirs have, with little stars on it
    fill(g,ell(bx,by,8.4+sq*.5+puff*.3,6-sq*.5+puff*.4),bx,by,8.4,6,V);
    const cream=ell(bx-1.4,by-.2,6+puff*.3,6.6);for(let y=0;y<H;y++)for(let x=0;x<15;x++)if(g[y][x]&&cream(x+.5,y+.5)&&V.includes(g[y][x]))g[y][x]=CR[V.indexOf(g[y][x])];
    const Y=R(by);if(glow){px(g,[[7,Y-2],[8,Y-1],[7,Y],[6,Y-1]],ST[1]);px(g,[[7,Y-1]],'#ffffff');px(g,[[5,Y-1],[9,Y-1],[7,Y-3],[7,Y+1]],ST[2])}
    else{px(g,[[5,Y-3],[10,Y-2],[7,Y+1]],ST[1]);px(g,[[4,Y-3],[6,Y-3],[5,Y-4],[5,Y-2],[9,Y-2],[11,Y-2],[10,Y-3],[10,Y-1]],ST[2])}
    // near legs with pale toes
    for(const x of[3-legs,11+legs]){for(let j=0;j<4;j++)px(g,[[x,H-4+j+o],[x+1,H-4+j+o],[x+2,H-4+j+o],[x+3,H-4+j+o]],j===0?V[2]:j<3?V[1]:LG[0]);px(g,[[x,H-4+o],[x,H-3+o]],V[2]);px(g,[[x+1,H-1+o],[x+3,H-1+o]],CR[2])}
    // far ear, head, near ear
    oval(g,hx+2.6,hy-5-ear*.4,1.8,2,LG);
    oval(g,hx,hy,6+puff*.5,5.4+puff*.2,V);
    oval(g,hx-3,hy-4.6-ear,2.3,2.6,V);px(g,[[R(hx-3.6),R(hy-5-ear)],[R(hx-3.6),R(hy-4-ear)],[R(hx-2.6),R(hy-4-ear)]],PK);
    // the trunk: from between the eyes, it bends down, and up when there is something to eat
    {const a=[hx+4,hy+1.4],n=4.6+long*3.4,p=[],e=up>.5?[a[0]+3.2+long*1.4,a[1]-n+.6]:[a[0]+2.6-up,a[1]+n-1-up*3],c=[a[0]+4.6+long*.6,a[1]+(up>.5?1.8:-.6)];
      for(let i=0;i<=14;i++){const t=i/14,u=1-t;p.push([u*u*a[0]+2*u*t*c[0]+t*t*e[0],u*u*a[1]+2*u*t*c[1]+t*t*e[1],2.2-t*.9])}
      for(const q of[0,1])for(const[x,y,r]of p)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const X=Math.floor(x)+i,Z=Math.floor(y)+j,d=Math.hypot(X+.5-x,Z+.5-y);if(d>r)continue;const l=(X+.5-x)*.6+(Z+.5-y)*.8;if(q===0)K.dot(g,X,Z,V[1]);else if(l<.3)K.dot(g,X,Z,l<-.9?V[3]:V[2])}
      const[x,y]=p[14];px(g,up>.5?[[Math.floor(x),Math.floor(y)-1],[Math.floor(x)+1,Math.floor(y)-1]]:[[Math.floor(x),Math.floor(y)+1],[Math.floor(x)-1,Math.floor(y)+1]],PK);
      for(const i of[5,9])px(g,[[Math.floor(p[i][0]),Math.floor(p[i][1])]],V[1])}
    // face
    const ex=R(hx-1.6),ey=R(hy-1.8);eye(g,ex,ey,st,3,'#f0a030');px(g,[[ex-2,ey+3],[ex-1,ey+3]],BLUSH);if(puff)px(g,[[ex-2,ey+4],[ex-1,ey+4],[ex-3,ey+3]],BLUSH);
    if(st==='happy')px(g,[[ex+1,ey+5],[ex+2,ey+5]],'#8a3a78');
    // the dream: a bubble with a star asleep in it, drawn out into a thread as it goes up the trunk
    if(b){for(let y=0;y<H;y++)for(let x=0;x<28;x++){const u=x+.5-b.x,v=y+.5-b.y,w=b.r*(1-(b.pull||0)*.4),h=b.r*(1+(b.pull||0)*.5),d=Math.hypot(u/w,v/h);if(d>1)continue;
        K.dot(g,x,y,d>.72?(u+v<0?'#ffffff':'#9cc4f8'):u+v<-b.r*.5?'#f4fbff':'#cfe6ff')}
      if(b.r>2.6){const x=Math.floor(b.x),y=Math.floor(b.y);px(g,[[x-1,y],[x+1,y],[x,y-1],[x,y+1]],ST[1]);px(g,[[x,y]],'#fff6c0')}}
    if(fx)fx(g);return K.outline(g)};
  PETS.baku={draw(m,k){
    if(m==='hop')return baku({lift:R(hopLift(k)*.7),sq:hopSquash(k),legs:k<6?1:-1,ear:0,up:k>2&&k<9?.4:0});
    if(m==='cheer'){const air=cheerAir(k);return baku({lift:R(cheerLift(k)*.5),sq:cheerSquash(k),st:air?'happy':'open',up:air?1:0,legs:air&&(k>>1)%2?1:0,glow:air,fx:g=>cheerFx(g,k,4,4)})}
    k%=112;const br=S(2*PI*k/56)*.3,q={sq:br};
    // dozing, and a dream grows in the air
    if(k<30){q.st=k<22?'shut':'open';q.nod=k<22?(k%20<10?0:1):0;if(k>=10)q.b={x:23.4,y:6.4-(k-10)*.09,r:.8+(k-10)*.142}}
    else if(k<44){const t=(k-30)/14;q.up=1;q.ear=1;q.b={x:23.4,y:4.6+S(t*PI*2)*.6,r:3.6}}
    // up the trunk it goes
    else if(k<54){const t=(k-44)/10;q.up=1;q.long=t<.7?1-t*.6:0;q.ear=1;q.st='happy';q.b=t<.85?{x:23.4,y:4.4+t*2.6,r:3.6*(1-t*.85),pull:t}:null}
    else if(k<74){q.puff=k<64?1:.5;q.glow=1;q.st='happy';q.up=k<58?1:0;q.sq=k%8<4?.3:-.3}
    // and one small star comes back out
    else if(k<92){const t=k-74;q.up=1;q.st=t<4?'shut':'open';q.ear=t<4?1:0;q.fx=g=>t>1&&spark(g,25,R(6-t*.36),(t>>2)%2===0)}
    else q.st=k===98||k===99||k>107?'shut':'open';
    return baku(q)}};
}
