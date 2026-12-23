'use strict';
// Festival night (12/23): a goldfish from the festival that never went home in a bag. It carries its own ball of water, and swims through the air in it
{
  const K=PET_KIT,H=PET_H,W=PET_W,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round,max=Math.max,min=Math.min,abs=Math.abs;
  const{BLUSH,px,eye,shadow,hopLift,cheerLift,cheerAir,cheerFx}=K.more;
  const WT=['#2f7fe0','#5ab2f6','#96dcff','#dcf8ff'],RD=['#b81c1c','#ee3c20','#ff6e34','#ffb070'],VE=['#d83420','#ff7040','#ffb488','#ffeadc'],WH=['#ecc4c4','#fff0e6','#ffffff'];
  // y: up or down; w: how the ball wobbles (+ wide, - tall); t: the clock for the tail; dx: where the fish is in its ball; st: eyes
  const fish=({y=0,w=0,t=0,dx=0,dy=0,st='open',turn=0,fx,beat=1})=>{
    const g=K.blank(),cx=15.5,rx=10+w,ry=9-w*.9,cy=max(ry+.9,11.2+y),lit=(u,v)=>-u*.55-v*.8;
    // the ball of water: light runs round its edge
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){const X=i+.5-cx,Y=j+.5-cy,a=Math.atan2(Y,X),k=1+S(a*3+t*PI/16)*.035,e=Math.hypot(X/rx,Y/ry)/k;if(e>1)continue;const l=lit(X/rx,Y/ry);g[j][i]=e>.86?(l>.1?WT[3]:l>-.55?WT[2]:WT[3]):l>.42?WT[2]:l>-.35?WT[1]:WT[0]}
    // the fish has its own page, so it gets its own dark line, also over the water
    const f=K.blank(),fx0=cx+1.3+dx,fy=cy+.7+dy,pt=(x,y,c)=>{x=R(x-.5);y=R(y-.5);if(x>0&&x<W-1&&y>0&&y<H-2)f[y][x]=c};
    // the veil tail: three long fins that hang and wave, thin at the ends
    for(const[a0,n,o,b]of[[.08,9.5,1,0],[-.72,11.5,0,1],[.66,12.5,2,1]])for(let s=0;s<n;s+=.4){const q=s/n,wv=S(t*2*PI/16-s*.42+o)*(.3+q*1.7)*beat,x=fx0-4.4-s*C(a0*(1-q*.35))*1,yy=fy+s*S(a0)*(1-q*.25)+wv+q*q*1.4,r=(b?1:.7)*(.7+S(q*PI*.8)*1.75)*(q>.72?(1.1-q)*2.6:1);
      for(let v=-r;v<=r;v+=.5)pt(x,yy+v,abs(v)>r-.6&&q>.25?VE[3]:q<.3?VE[v<0?1:0]:q<.68?VE[(R(s*1.2)+(v>0?1:0))%3===0?1:2]:VE[(R(s*1.4))%3===0?2:3])}
    // the back fin
    for(let i=-3;i<=2;i++){const h=3.4-abs(i+1.2)*.7+S(t*2*PI/16+i*.6)*.5;for(let j=0;j<h;j++)pt(fx0+i-j*.45,fy-4.2-j,j>h-1.3?VE[3]:VE[1])}
    // the body, round as a coin purse
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){const X=i+.5-fx0,Y=j+.5-fy,e=(X/6)**2+(Y/(4.7-(X<0?-X*.22:0)))**2;if(e>1)continue;const l=lit(X/6.3,Y/5.1);
      let c=l>.52?RD[3]:l>-.02?RD[2]:l>-.5?RD[1]:RD[0];const b=Y-1.7-X*.05+S(X*1.1)*.4;if(b>0&&X>-4.4)c=WH[b>1.7?0:X<2?2:1];else if(X<-.4&&X>-4.6&&(i+(j%2))%2===0&&Y>-3&&b<-.6)c=l>.2?RD[3]:RD[1];if(X<-5)c=RD[1];f[j][i]=c}
    // the cheek line and the small fin that paddles
    const pd=R(S(t*2*PI/8)*1.1);pt(fx0-.6,fy+1.2+(pd<0?-1:0),VE[3]);pt(fx0-1.6,fy+1.6+pd*.6,VE[3]);pt(fx0-2.6,fy+2+pd,VE[3]);pt(fx0-1.6,fy+2.6+pd*.6,VE[2]);pt(fx0-.6,fy+2.2,VE[1]);
    // face
    const ex=R(fx0+1.2)-turn*2,ey=R(fy-2.6);if(turn){eye(f,ex-1,ey,st,3,'#8a2a10');eye(f,ex+3,ey,st,3,'#8a2a10');px(f,[[ex-2,ey+3],[ex+5,ey+3]],BLUSH);px(f,[[ex+1,ey+3],[ex+2,ey+3]],'#a01c28')}
    else{eye(f,ex+1,ey,st,3,'#8a2a10');px(f,[[ex,ey+3],[ex-1,ey+3]],BLUSH);px(f,[[ex+4,ey+3],[ex+3,ey+4]],'#a01c28')}
    const o=K.outline(g),p=K.outline(f);for(let j=0;j<H-2;j++)for(let i=0;i<W;i++)if(p[j][i])o[j][i]=p[j][i];
    // what shines on the front of the ball
    const hx=cx-rx*.56,hy=cy-ry*.66;px(o,[[R(hx),R(hy)],[R(hx)+1,R(hy)-1],[R(hx)+2,R(hy)-1],[R(hx)-1,R(hy)+1]],'#ffffff');px(o,[[R(cx+rx*.6),R(cy+ry*.62)],[R(cx+rx*.72),R(cy+ry*.46)]],'#ffffff');
    shadow(o,15,y<-2?7:9,'#86b4dc');if(fx)fx(o);return o};
  const bub=(g,x,y,big)=>{x=R(x);y=R(y);if(y<1)return;px(g,big?[[x,y-1],[x-1,y],[x+1,y],[x,y+1]]:[[x,y]],big?'#8cd8ff':'#e8fbff');if(big)px(g,[[x-1,y-1]],'#ffffff')};
  PETS.skygoldfish={draw(m,k){
    if(m==='hop'){const l=hopLift(k);return fish({y:-R(l*.7),w:k<2||k>10?1.2:-.8*S(k/12*PI),t:k*3,beat:1.3})}
    if(m==='cheer'){const air=cheerAir(k);return fish({y:-R(cheerLift(k)*.6),w:S(k/20*4*PI)*1.1,t:k*2.4,beat:1.5,turn:1,st:air?'happy':'open',dy:S(k/20*4*PI)*.8,fx:g=>{cheerFx(g,k,2,4);if(air)px(g,[[2,14-k%4],[27,12-k%5],[25,3+k%3]],'#8cd8ff')}})}
    k%=96;const q={y:R(-1.2*S(k/48*2*PI)),w:S(k/24*2*PI)*.45,t:k,dx:0};
    // it swims back a little, dashes, and bumps the ball: the water wobbles; then it looks at you and blows a bubble
    if(k>=20&&k<30)q.dx=-1.6*S((k-20)/10*PI/2);else if(k>=30&&k<34)q.dx=-1.6+(k-30)*1.1;else if(k>=34&&k<48){q.dx=2.2*(1-(k-34)/14);q.w=C((k-34)*1.1)*1.5*(1-(k-34)/14)}
    if(k===10||k===11||k===54||k===55)q.st='shut';if(k>=56&&k<82){q.turn=1;if(k>=66&&k<78)q.st='happy'}
    if(k>=28&&k<48)q.beat=1.5;
    q.fx=g=>{const u=k-60;if(u>=0&&u<24)bub(g,23+S(u*.45)*.8,9-u*.34,u>5);const v=k-36;if(v>=0&&v<12)px(g,[[26,R(12-v*.5)],[27,R(8+v*.6)]],'#96dcff')};
    return fish(q)}};
}
