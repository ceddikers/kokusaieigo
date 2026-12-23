'use strict';
// pets (see js/pets.js), The glass garden (12/23): bumblebee
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,PI=Math.PI,R=Math.round,F=Math.floor,max=Math.max,min=Math.min,abs=Math.abs;
  const{px,oval,eye,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx,shadow}=K.more;

  // ---------- bumblebee: a furry ball with wings much too small for it and a bag full of pollen. It falls asleep in the air ----------
  const YE=['#d8841c','#ffba34','#ffdc6c','#fff4bc'],DK=['#2c1c3a','#46304e','#684a68','#927090'],WH=['#c8a898','#f0dcc4','#fff8e8','#ffffff'],AQ=['#5cc0cc','#b4f0ec','#f0fffc'],RO=['#a82a5c','#e8568a','#ffa0bc'],BAG=['#7a4a34','#b47a4c','#e4b478'],PO=['#ffc438','#ffe884','#fffcd6'];
  // y: the middle of the body; nod: how far the face hangs; flap: 0 up, 1 half, 2 down; bub: the size of the bubble at the nose
  const bee=({y=11,sq=0,st='open',nod=0,flap=0,bub=0,feet=0,look=0,ear=0,fx})=>{
    const g=K.blank(),cx=13,cy=y+1.6+sq*.5,rx=9.4+sq*.5,ry=7-sq*.6;
    shadow(g,13,max(5,R(5+(y-6)*.7)));
    // the far wing, then antennae with a grain of pollen on each
    const wing=(x,far)=>{const Y=cy-ry+.8;const c=[AQ[0],AQ[1],far?AQ[1]:AQ[2],'#ffffff'];if(flap===0)oval(g,x-.6,Y-1.6,1.7,2.4,c);else if(flap===1)oval(g,x-1.6,Y-.9,2.3,1.6,c);else oval(g,x-2.2,Y+.4,2.4,1.3,c)};
    wing(13,1);
    // little feet
    for(const[x,d]of[[8,0],[12,1],[16,0]]){const f=R(cy+ry-.6);px(g,[[x,f],[x+(feet&&d?1:0),f+1]],DK[1])}
    // the ball of fur: its edge is all tufts, its bands bend with it
    for(let j=0;j<H-1;j++)for(let i=0;i<W;i++){const u=(i+.5-cx)/rx,v=(j+.5-cy)/ry,d=Math.hypot(u,v),a=Math.atan2(v,u);if(d>1-.09*abs(S(a*7+.5)))continue;
      const p=u+v*v*.22+.04*S(j*2.4),s=u*.5+v*.78,c=p<-.7?WH:p<-.4?DK:p<-.14?YE:p<.14?DK:YE;g[j][i]=c[s<-.6?3:s<.16?2:s<.6?1:0]}
    // tufts of light in the fur
    for(const[x,q,c]of[[10,-3,YE[3]],[7,-2,DK[3]],[13,-3,DK[3]],[12,0,DK[2]]])K.dot(g,x,R(cy+q),c);
    wing(9.8,0);
    // the face
    const ex=R(cx+2.2)+look,q=R(cx+6)+look,ey=R(cy-2.6+nod);
    eye(g,ex,ey,st,3,'#c8782a');eye(g,q,ey,st,3,'#c8782a');px(g,[[ex-1,ey+3],[ex,ey+4],[q+1,ey+3]],'#ff9a9a');
    const m=ex+2;if(st==='happy'){px(g,[[m,ey+3],[m+1,ey+3],[m,ey+4]],'#a83a50');K.dot(g,m+1,ey+4,'#ff8aa0')}else if(st==='shut')K.dot(g,m,ey+3,'#a85a3a');else px(g,[[m,ey+3],[m+1,ey+3]],'#a85a3a');
    const ay=R(cy-ry)+R(nod*.6);for(const[x,d]of[[15,0],[19,1]]){px(g,[[x,ay],[x+1,ay-1-ear]],DK[1]);px(g,[[x+2,ay-2-ear+(st==='shut'?1:0)]],PO[0]);if(ear)K.dot(g,x+1,ay-1,DK[1])}
    // the bag on its pink strap, heaped with pollen
    const bx=7,by=R(cy+3);for(let i=0;i<=8;i++)K.dot(g,R(12.6-i*.4),R(cy-ry+1+i*(by-cy+ry-1.4)/8),RO[i<3?2:1]);
    px(g,[[bx,by-1],[bx+1,by-1],[bx+2,by-1],[bx+3,by-1]],PO[0]);px(g,[[bx+1,by-1]],PO[2]);
    for(let j=0;j<4;j++)for(let i=-1;i<5;i++)if(i>-1&&i<4||j===0)K.dot(g,bx+i,by+j,j===0?RO[i<3?2:1]:BAG[i<1?2:i<3?1:0]);K.dot(g,bx+1,by+2,PO[1]);K.dot(g,bx+2,by+2,PO[1]);
    if(bub>.4){const X=cx+9.6+bub*.4,Y=ey+3;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const d=Math.hypot(i+.5-X,j+.5-Y);if(d<=bub)K.dot(g,i,j,d>bub-.9&&bub>1.2?(i+j<X+Y-1?'#ffffff':'#7cc8e8'):'#d8f6fa')}}
    if(fx)fx(g);return K.outline(g)};
  const ease=t=>t<0?0:t>1?1:t*t*(3-2*t),FLAP=[0,1,2,1];
  // grains of pollen that fall out of the bag
  const dust=(g,k,x,y)=>{for(let i=0;i<4;i++){const t=(k+i*6)%24;if(y+t*.7<H-2)K.dot(g,x+S(i*2.4+t*.3)*2+i-2,y+t*.7,t<10?PO[1]:PO[0])}};
  PETS.bumblebee={draw(m,k){
    if(m==='hop')return bee({y:11.4-hopLift(k)*.7,sq:hopSquash(k)*.7,flap:FLAP[k%4],feet:k<6?1:0,fx:g=>dust(g,k*2,7,14)});
    if(m==='cheer'){const air=cheerAir(k);return bee({y:12-cheerLift(k)*.5,sq:cheerSquash(k)*.8,st:air?'happy':'open',flap:FLAP[k%4],feet:(k>>1)%2,fx:g=>cheerFx(g,k,21,3)})}
    k%=128;
    // awake and busy, but the eyes grow heavy
    if(k<36){const y=11+S(k*PI/9)*.8;return bee({y,st:k>=22&&k<25||k>=29&&k<33?'shut':'open',nod:k>=29&&k<33?1:0,flap:FLAP[k%4],look:k>=6&&k<16?1:0,fx:g=>k<20&&dust(g,k,7,y+5)})}
    // asleep: the wings go slower and slower, down it sinks
    if(k<88){const t=k-36,y=11+ease(t/50)*4.6+S(t*.35)*.4;return bee({y,st:'shut',nod:1,sq:S(t*.35)*.3,flap:FLAP[(t>>2)%4],bub:t<6?0:t<48?1.7+S(t*.35)*1.1:0,fx:g=>{const z=(t+6)%22;if(t>8&&t<46&&z<16)px(g,z<8?[[23,6-(z>>2)],[24,6-(z>>2)],[24,7-(z>>2)],[23,8-(z>>2)],[24,8-(z>>2)]]:[[23,3-(z>>3)],[24,3-(z>>3)],[25,3-(z>>3)],[24,4-(z>>3)],[23,5-(z>>3)],[24,5-(z>>3)],[25,5-(z>>3)]],'#dff4ff')}})}
    // the ground! up again, as if nothing had happened
    if(k<98){const t=k-88,y=15.6-ease(t/8)*6.6;return bee({y,sq:t<3?.8:-.7,ear:1,flap:FLAP[k%4],feet:k%2,fx:g=>{if(t<8){px(g,[[24,2],[24,3],[24,4],[24,6]],PO[0]);px(g,[[25,2],[25,3]],PO[1])}dust(g,k*2,7,y+5)}})}
    const t=k-98,y=9+ease(t/20)*2+S(t*PI/15)*.8;return bee({y,st:t>=6&&t<18?'happy':t===22||t===23?'shut':'open',flap:FLAP[k%4],look:t>19?-1:0,fx:g=>t<24&&dust(g,k,7,y+5)})}};
}
