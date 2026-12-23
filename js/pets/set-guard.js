'use strict';
// Four guardians (the fourth collection, 12/23): blacktortoise, the guardian of the north, and the snake that has never once left its side
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round,F=Math.floor,abs=Math.abs,hyp=Math.hypot,max=Math.max,min=Math.min;
  const{INK,BLUSH,fill,ell,oval,px,eye,heart,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx,twinkle}=K.more;
  const SH=['#081820','#11302f','#1b4c48','#357c6c'],GL=['#1f9a6c','#46e6a0','#c4ffe0'],SK=['#34485a','#567a86','#8cb8b4','#d4f0e2'],GO=['#8a5a1c','#d09a34','#ffd86a','#fff4c0'],SN=['#1a6ab4','#3cb4f0','#96e6ff','#eafcff'];
  // e: how far its head is out (0 hidden, 1 out), s: where the snake's head is and how its eyes are
  const tortoise=({lift=0,sq=0,st='open',e=1,up=0,legs=0,sx=17,sy=4,sst='open',tong=0,flip=0,pulse=0,wag=0,fx})=>{
    let hide=0;const g=K.blank(),o=-lift,cx=11.4,cy=14.4+o+sq*.6,rx=9+sq*.5,ry=7.4-sq*.6;
    // a rope of snake through points, r thick, banded
    const rope=(p,r,r1=r)=>{const n=p.length-1,q=[];for(let i=0;i<=80;i++){const t=i/80*n,a=min(n-1,F(t)),k=t-a,h=j=>{const A=p[max(0,a-1)][j],B=p[a][j],D=p[a+1][j],E=p[min(n,a+2)][j];return .5*(2*B+(D-A)*k+(2*A-5*B+4*D-E)*k*k+(3*B-A-3*D+E)*k*k*k)};q.push([h(0),h(1),r+(r1-r)*i/80,i])}
      for(const[x,y,w]of q)for(let Y=F(y-w-1);Y<=y+w+1;Y++)for(let X=F(x-w-1);X<=x+w+1;X++){const d=hyp(X+.5-x,Y+.5-y);if(d>w&&d<=w+.9&&g[Y]&&g[Y][X])g[Y][X]=K.dark(g[Y][X])}
      for(const[x,y,w,i]of q)for(let Y=F(y-w-1);Y<=y+w+1;Y++)for(let X=F(x-w-1);X<=x+w+1;X++){const dx=X+.5-x,dy=Y+.5-y;if(hyp(dx,dy)<=w)K.dot(g,X,Y,i%12<2?SN[0]:dx*.5+dy<-w*.3?SN[3]:dx*.5+dy<w*.35?SN[2]:SN[1])}};
    // the snake's tail tip on the ground behind, and its neck rising from behind the shell
    rope([[4,H-2.4+o],[1.6,H-3.4+o-wag],[1.4,H-6+o-wag]],1.2,.6);
    rope([[4,17+o],[2.4,11+o+sq],[4.6,5.6+o+sq],[(4+sx)/2,min(sy,5)-1.2+o+(sy>6?-1:0)],[sx-(flip?-1.6:1.6),sy+o]],1.5,1.3);
    // far feet, tail
    px(g,[[7-legs,H-2+o],[8-legs,H-2+o],[7-legs,H-1+o],[8-legs,H-1+o],[17+legs,H-2+o],[18+legs,H-2+o],[17+legs,H-1+o],[18+legs,H-1+o]],SK[0]);
    // head and neck
    if(e>.15){const hx=18.6+e*3.6,hy=15.6+o-up*2;for(let i=0;i<=8;i++)oval(g,17+(hx-17)*i/8,17.4+o+(hy-16.6)*i/8*.6,2.2,2.2,SK);oval(g,hx,hy,3.9,3.6,SK);
      const E=R(hx-.4),Y=R(hy-2);eye(g,E,Y,st,3,'#2fbf86');px(g,[[E-1,Y+3],[E,Y+3]],BLUSH);px(g,st==='happy'?[[E+2,Y+4],[E+3,Y+3],[E+1,Y+4]]:[[E+2,Y+4],[E+3,Y+4]],'#38485c');
      px(g,[[R(hx-1),R(hy-4)],[R(hx),R(hy-4)],[R(hx+1),R(hy-3.4)]],GO[2]);px(g,[[R(hx-2),R(hy-3.4)]],GO[1]);K.dot(g,R(hx),R(hy-4),GO[3]);px(g,[[R(hx-2.4),R(hy+3)],[R(hx-2.4),R(hy+4)]],'#dfeee8')} // a small gold crest, a wise beard
    else hide=1
    // the shell: black jade in six-sided plates, light in the seams
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x+.5-cx,Y=y+.5-cy,d=(X/rx)**2+(Y/ry)**2;if(d>1||Y>4.2)continue;const l=-X/rx*.5-Y/ry*.75+.3*Math.sqrt(1-d);
      let a=99,b=99;for(let q=-3;q<=3;q++)for(let r=-2;r<=1;r++){const D=hyp((X-(q+(r&1?.5:0))*5.6)*.98,(Y-r*4.7-1.2)*1.06);if(D<a){b=a;a=D}else if(D<b)b=D}
      const seam=b-a<1,wave=(F(X+Y*.6+40-pulse*22))%22;
      K.dot(g,x,y,seam?(pulse>0&&wave<4?'#ffffff':GL[l>.35?2:l>-.1?1:0]):SH[l>.62?3:l>.18?2:l>-.3?1:0])}
    for(let x=0;x<W;x++){const X=x+.5-cx;if(abs(X)<rx+.6)for(let j=0;j<2;j++)K.dot(g,x,R(cy+4.2)+j,abs(X)>rx-.4&&j?null:j?GO[X<4?1:0]:GO[X<-4?3:X<4?2:1])} // a gold rim
    if(hide){fill(g,ell(19.2,15.8+o,2.6,3),19,15,9,9,['#060e14','#060e14','#060e14','#060e14']);if(st==='open')px(g,[[18,15+o],[20,15+o]],'#ffffff'),px(g,[[18,16+o],[20,16+o]],GL[1])} // only two eyes in the dark
    // near feet, round and heavy
    for(const[x,d]of[[4,legs],[14,-legs]]){for(let i=0;i<4;i++)for(let j=0;j<3;j++)K.dot(g,x+i+d,H-3+j+o,j===0?SK[3]:i===3?SK[1]:SK[2]);px(g,[[x+d,H-1+o],[x+2+d,H-1+o]],'#f4fff8')}
    // one loop of the snake lies over the shell
    rope([[2.8,16.4+o+sq],[6.4,18.2+o+sq],[10.4,17+o+sq],[13.6,13.4+o+sq],[14.4,9.6+o+sq]],1.35,1.2);
    // the snake's head
    const x=R(sx-2),y=R(sy-2+o),m=flip?-1:1,at=(a,b)=>[flip?x+4-a:x+a,y+b];
    const hd=['.lll..','lLLLl.','LLeLLl','mLLLLm','.mmmm.'];for(let j=-1;j<6;j++)for(let i=-1;i<7;i++){const on=(a,b)=>hd[b]&&hd[b][a]&&hd[b][a]!=='.';if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1))){const[X,Y]=at(i,j);if(g[Y]&&g[Y][X])g[Y][X]=K.dark(g[Y][X])}}
    hd.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;const[X,Y]=at(i,j);K.dot(g,X,Y,{l:SN[3],L:SN[2],m:SN[1],e:INK}[c])}));
    if(sst==='open'){px(g,[at(3,2),at(3,1)],INK);px(g,[at(2,1)],'#ffffff');px(g,[at(2,2)],INK)}else if(sst==='shut'){px(g,[at(2,2),at(3,2)],INK);px(g,[at(2,1)],SN[2])}else{px(g,[at(1,2),at(2,1),at(3,2)],INK);px(g,[at(2,2)],SN[2])}
    px(g,[at(1,3)],BLUSH);px(g,[at(0,0),at(1,-1)],GO[2]);
    if(tong)px(g,[at(6,4),at(7,3),...(tong>1?[at(7,5)]:[])],'#ff4f6e');
    if(fx)fx(g);return K.outline(g)};
  PETS.blacktortoise={draw(m,k){let g;
    if(m==='hop')return tortoise({lift:R(hopLift(k)*.6),sq:hopSquash(k),legs:k<6?1:-1,sx:17,sy:4+(k>2&&k<9?1:0),wag:k<6?1:0});
    if(m==='cheer'){const air=cheerAir(k);return tortoise({lift:R(cheerLift(k)*.4),sq:cheerSquash(k),st:air?'happy':'open',sst:air?'happy':'open',up:air?1:0,sx:17+(air?((k>>1)%2?1:-1):0),sy:air?6:4,pulse:air?(k%10)/10+.05:0,wag:(k>>1)%2,fx:g=>cheerFx(g,k,21,4)})}
    // the story: the snake comes down to look, the tortoise hides, the snake looks for it everywhere, there it is again
    k%=112;const b=S(2*PI*k/28)*.3,p={sq:b,wag:(k>>3)%2,pulse:k%56<22?(k%56)/22+.02:0};
    if(k<26)Object.assign(p,{sx:17+R(S(k*.35)),sy:4,tong:k>14&&k<20?1+(k>>1)%2:0,st:k===8||k===9?'shut':'open'});
    else if(k<32)Object.assign(p,{sx:19,sy:4+(k-26),up:0});
    else if(k<42)Object.assign(p,{sx:20,sy:9,tong:k>33&&k<40?1+(k>>1)%2:0,st:k>36?'shut':'open'});
    else if(k<46)Object.assign(p,{sx:19,sy:7,e:k<44?.5:0,st:'shut'});
    else if(k<70)Object.assign(p,{sx:k<54?19:k<62?12:18,sy:k<54?6:k<62?4:5,flip:k>=54&&k<62?1:0,e:0,st:k<50||k===56||k===57||k===66?'shut':'open'});
    else if(k<76)Object.assign(p,{sx:18,sy:4,e:(k-69)/6,sst:'open'});
    else if(k<98)Object.assign(p,{sx:18,sy:5,st:'happy',sst:'happy',up:(k>>2)%2*.5});
    else Object.assign(p,{sx:17,sy:4});
    g=tortoise(p);if(k>=78&&k<96)heart(g,22,4-((k-78)>>3));return g}};
}
