'use strict';
// Dragon palace (the fourth collection, 12/23): a moon jellyfish with a light inside, and the small fish that lives among its arms
{
  const K=PET_KIT,H=PET_H,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round,F=Math.floor,max=Math.max;
  const{BLUSH,px,eye,shadow,hopLift,cheerLift,cheerAir,cheerFx}=K.more;
  const B=['#5c86d8','#86c4f0','#bdeff6','#f4ffff'],LT=['#7ab0ee','#a4e2f4','#dcfff8','#ffffff'],RG=['#e87ab0','#ffb0d0','#ffe0ee'],AR=['#c880d8','#f0a8d4','#ffd8ea'],TN=['#58b4d8','#9ce8ec','#e0fffa'];
  // y: up or down; sq: + wide and flat (open), - tall and narrow (it has just pushed); t: the clock for the arms; lit 0-1; fish [x,y,facing] behind or in front
  const jelly=({y=0,sq=0,t=0,st='open',lit=0,fish,front,fx,w=1})=>{
    const g=K.blank(),cx=14,cy=max(7.7-sq,9.6+y)+sq*.3,rx=8.6+sq*1.3,ry=6.8-sq*1,rim=cy+3.4-sq*.4,c=lit>.6?LT:B;
    const swim=f=>{const[a,b,d]=f,X=R(a),Y=R(b),P=['.oo.y','oWkoy','.oO.y'].map(r=>d>0?[...r].reverse().join(''):r);K.put(g,P,{o:'#ff9a3a',O:'#e8662a',W:'#ffffff',k:'#5a2418',y:'#ffd86a'},X-2,Y-1)};
    // fine threads at the back, each one a wave that runs down
    for(const[i,n,o]of[[-6.4,7,0],[-3.4,9,1.4],[3.6,9,2.6],[6.6,7,4]])for(let j=0;j<n-sq;j++){const x=cx+i*(1+sq*.12)-(i*.035*j)*(sq<0?1.6:.4)+S(t*2*PI/28-j*.55+o)*(.35+j*.13)*w,Y=rim+j;if(Y<H-1.5)px(g,[[F(x),R(Y)]],j%3===2?TN[2]:TN[j>5?0:1])}
    if(fish)swim(fish);
    // two frilled arms in the middle
    for(const[i,n,o]of[[1.8,8,2],[-1.8,9.4,0]])for(let j=0;j<n-sq;j++){const q=j/n,x=cx+i+S(t*2*PI/28-j*.5+o)*(.3+j*.12)*w,r=1.7-q*1.1+((j+(o?1:0))%2?.35:0),Y=R(rim-1+j);if(Y<H-1)for(let u=-2;u<=2;u++)if(Math.abs(u)<=r)px(g,[[F(x)+u,Y]],u<-r*.4?AR[2]:u>r*.3?AR[0]:AR[1])}
    // the bell: a high dome with a scalloped hem
    for(let v=0;v<H;v++)for(let u=0;u<PET_W;u++){const X=u+.5-cx,Y=v+.5-cy,hem=3+(R(Math.abs(S((X/rx)*PI*2.5)))?1:0)-sq*.4;if(Y>hem)continue;const e=Y<0?(X/rx)**2+(Y/ry)**2:(X/(rx+(Y>1?.4:0)))**2;if(e>1)continue;
      const l=X/rx*.6+Y/ry*.75;let k=l<-.62?c[3]:l<.12?c[2]:l<.5?c[1]:c[0];if(Y>hem-1.1)k=X<rx*.45?'#ffffff':c[2];else if(Y>hem-2.1&&Y>1)k=c[l<.3?1:0];if(e>.8&&Y<0&&X<0)k=c[2];g[v][u]=k}
    // four rings like a clover, seen through the top; they shine in turn
    const top=R(cy-ry*.52);[[-4,1],[-1,-1],[3,-1],[6,1]].forEach(([a,b],i)=>{const X=F(cx+a*.95-.6),Y=top+b,on=lit>0&&(lit>.9||F(t/3)%4===i);px(g,[[X-1,Y],[X,Y-1],[X+1,Y]],on?'#ffffff':RG[i<2?1:0]);px(g,[[X,Y]],on?'#fff0a8':RG[2])});
    px(g,[[F(cx-rx*.62),R(cy-ry*.45)],[F(cx-rx*.62)+1,R(cy-ry*.6)]],'#ffffff');
    // face, looking right
    const ey=R(cy-1.2);eye(g,12,ey,st,3,'#4a7ae0');eye(g,18,ey,st,3,'#4a7ae0');px(g,[[10,ey+2],[21,ey+2]],BLUSH);px(g,[[15,ey+2],[16,ey+2]],st==='happy'?'#e0508a':'#8a5a9c');
    if(front)swim(front);
    const o=K.outline(g);shadow(o,14,y<-2?7:9,'#9cc0dc');if(fx)fx(o);return o};
  // bubbles that rise
  const bub=(g,x,y,big)=>{x=R(x);y=R(y);px(g,big?[[x,y-1],[x-1,y],[x+1,y],[x,y+1]]:[[x,y]],big?'#b8f4f8':'#e8ffff');if(big)px(g,[[x-1,y-1]],'#ffffff')};
  // one push: it closes fast, floats up, then opens slowly and sinks a little
  const push=(k,n)=>{const p=k/n;return p<.18?-S(p/.18*PI/2):p<.4?-1+1.5*(p-.18)/.22:.5*C((p-.4)/.6*PI/2)};
  PETS.jellyfishpet={draw(m,k){
    if(m==='hop')return jelly({y:-R(hopLift(k)*.75),sq:push((k+2)%12,12)*1.1,t:k*7/3,w:1.3});
    if(m==='cheer'){const air=cheerAir(k),a=k/20*2*PI;return jelly({y:-R(cheerLift(k)*.6),sq:push(k,10*2),t:k*2.8,st:air?'happy':'open',lit:air?1:.5,w:1.6,[S(a)>0?'front':'fish']:[14-C(a)*10,14+S(a)*3,S(a)>0?1:-1],fx:g=>cheerFx(g,k,3,4)})}
    k%=112;const b=k%28,q={y:R(-1.3*S(((b-3)/28)*2*PI)),sq:push(b,28)*.9,t:k,lit:0};
    // the light goes round the rings, then the whole bell shines
    if(k>=56&&k<92)q.lit=k<76?.5:1;
    if(k===40||k===41||k===70||k===71)q.st='shut';if(k>=76&&k<90)q.st='happy';
    // the fish looks out, swims round the front, and goes home
    if(k<16)q.fish=[14+k*.1,17,1];else if(k<28)q.fish=[15.6+(k-16)*.62,17-(k-16)*.1,1];else if(k<40)q.fish=[23+S((k-28)/12*PI)*.8,15.8+S((k-28)/12*2*PI)*.8,1];
    else if(k<64)q.front=[23-(k-40)*.8,15.8+S((k-40)/24*PI)*3,-1];else if(k<76)q.fish=[4+S((k-64)/12*PI)*-.6,15.8-(k-64)*.1,k<70?-1:1];else q.fish=[4+Math.min(10,(k-76)*.4),14.6+(k-76)*.1,1];
    q.fx=g=>{const u=k-42;if(u>=0&&u<22)bub(g,24+S(u*.5)*.7,13-u*.6,u>7);const v=k-84;if(v>=0&&v<20)bub(g,3+S(v*.5)*.7,11-v*.5,v>8)};
    return jelly(q)}};
}
