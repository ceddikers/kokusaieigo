'use strict';
// pets (see js/pets.js), second collection: hedgehog, shibapup, redpanda, capybara in a bath, ghostpet
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round;
  const INK='#2a2236',GLINT='#ffffff',BLUSH='#ffa3bd',MOUTH='#b8587a';
  // fill every pixel where inside(x,y) holds, shaded 4 tones (dark..light, light from the upper left) by a reference ellipse
  const fill=(g,inside,cx,cy,rx,ry,c)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const px=x+.5,py=y+.5;if(!inside(px,py))continue;
    const dx=(px-cx)/rx,dy=(py-cy)/ry,s=dx*.55+dy*.75,spot=(dx+.4)**2+(dy+.5)**2<.045;
    g[y][x]=spot||s<-.66?c[3]:s<.22?c[2]:s<.62?c[1]:c[0]}};
  const ell=(cx,cy,rx,ry)=>(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
  const oval=(g,cx,cy,rx,ry,c)=>fill(g,ell(cx,cy,rx,ry),cx,cy,rx,ry,c);
  const px=(g,pts,c)=>pts.forEach(([x,y])=>K.dot(g,x,y,c));
  // big shiny eye, 2 wide and h tall; shut = a closed line; happy = ^
  const eye=(g,x,y,st,h=3,iris='#5e4c82',ink=INK)=>{
    if(st==='shut')return px(g,[[x,y+h-1],[x+1,y+h-1],[x-1,y+h-2]],ink);
    if(st==='happy')return px(g,[[x-1,y+h-1],[x,y+h-2],[x+1,y+h-2],[x+2,y+h-1]],ink);
    for(let j=0;j<h;j++)px(g,[[x,y+j],[x+1,y+j]],ink);
    K.dot(g,x,y,GLINT);if(h>3)K.dot(g,x,y+1,GLINT);K.dot(g,x+1,y+h-1,iris)};
  const heart=(g,x,y)=>K.put(g,['ab.bb','abbbb','.bbbc','..c..'],{a:'#ffd3df',b:'#ff5c8a',c:'#e0406e'},x,y);
  const spark=(g,x,y,big)=>{K.dot(g,x,y,'#ffffff');if(big)px(g,[[x-1,y],[x+1,y],[x,y-1],[x,y+1]],'#ffd84a');else px(g,[[x-1,y-1],[x+1,y+1],[x+1,y-1],[x-1,y+1]],'#fff09a')};
  // shared motion (as in a.js): jump height and squash (+ wide, - tall) for hop (12 ticks) and cheer (20 ticks)
  const hopLift=k=>R(4*S(PI*k/12));
  const hopSquash=k=>k===0?1:k===1||k===11?.45:k>=4&&k<=8?-.5:0;
  const cheerLift=k=>k>=3&&k<=15?R(5*S(PI*(k-3)/12)):0;
  const cheerSquash=k=>k===1||k===2||k===16?1:k===0||k===17?.45:k>=5&&k<=12?-.6:0;
  const cheerAir=k=>k>=3&&k<=16;
  const cheerFx=(g,k,x,y)=>{if(k>=4&&k<=18)heart(g,x,y-((k-4)>>2));
    if(k>=6&&k<=17){const b=(k>>1)%2===0,u=(k-6)>>2;spark(g,x-2,y+1-u,b);spark(g,x+4,y+5-u,!b)}};
  // a chain of puffs (a tail): start x,y, angle a (degrees), turn per step, n steps; radius from r0 swelling by r1
  const chain=(x,y,a,turn,n,step,r0,r1)=>{const P=[];a*=PI/180;turn*=PI/180;
    for(let i=0;i<=n;i++){const t=i/n;P.push([x,y,r0+r1*S(PI*(.15+.65*t)),t]);x+=step*C(a);y+=step*S(a);a+=turn}return P};
  const inChain=P=>(X,Y)=>P.some(([x,y,r])=>(X-x)**2+(Y-y)**2<=r*r);
  const tAt=(P,X,Y)=>{let v=-1;for(const[x,y,r,t]of P)if((X-x)**2+(Y-y)**2<=r*r)v=t;return v};
  const shadow=(g,x,w)=>{for(let i=0;i<w;i++)K.dot(g,x-(w>>1)+i,H-1,'#8ea6cc')};

  // ---------- hedgehog: a round ball of quills with a cream face, and a strawberry it forgot about on its back ----------
  const QU=['#4a2e34','#6b4639','#8f6447','#b98a5c'],FA=['#d9ad86','#f2d2ac','#ffe9cc','#fff8ec'];
  const hedgehog=({lift=0,sq=0,blink,eyes,br=0,nose=0,legs=0,ber=0,fx})=>{
    const g=K.blank(),o=-lift,ry=7.3-sq*.9,rx=9.2+sq*.8,cx=11.8,cy=H-1.6-ry+o;
    // little feet
    px(g,[[7+legs,H-2+o],[8+legs,H-2+o],[7+legs,H-1+o],[8+legs,H-1+o],[9+legs,H-1+o]],FA[0]);px(g,[[17-legs,H-2+o],[18-legs,H-2+o],[17-legs,H-1+o],[18-legs,H-1+o],[19-legs,H-1+o]],FA[1]);
    // the quills: a dome with a jagged rim that bristles
    const N=15,rim=a=>{const f=(((a/(2*PI)*N+br*.3)%1)+1)%1;return 1+(.17+Math.abs(br)*.05)*(1-Math.abs(f-.5)*2)*1.6-.1};
    fill(g,(X,Y)=>{const dx=(X-cx)/rx,dy=(Y-cy)/ry;return Math.hypot(dx,dy)<=(dy>.55?.98:rim(Math.atan2(dy,dx)))&&Y<H-1.4+o},cx,cy,rx+1,ry+1,QU);
    // rows of quills: a pale tip with a dark root under it
    for(const[r,n,s]of[[.86,9,0],[.58,7,.5],[.3,4,.2]])for(let i=0;i<n;i++){const a=(165+(i+s)*(165/n))*PI/180,X=cx+C(a)*rx*r,Y=cy+S(a)*ry*r;K.dot(g,X,Y,QU[3]);K.dot(g,X+.8,Y+1,QU[0]);if(r>.5)K.dot(g,X-C(a)*-.9,Y-.9,'#e2bd86')}
    // face: a cream heart-shaped mask with a pointed snout
    const hy=cy+2+sq*.3;
    fill(g,(X,Y)=>ell(18.3,hy,5.6,4.5)(X,Y)||ell(22.4,hy+1.7,3,2.1)(X,Y),18.6,hy,6,4.8,FA);
    oval(g,14,hy-3.4,1.7,1.7,FA);K.dot(g,14,R(hy-3.6),'#f0a08c');
    K.dot(g,R(18),R(hy-4.6),QU[1]);K.dot(g,R(17),R(hy-4.4),QU[2]);
    const ey=R(hy-2.2),st=eyes||(blink?'shut':'open');
    eye(g,16,ey,st);eye(g,21,ey,st);
    px(g,[[14,ey+3],[15,ey+3]],BLUSH);K.dot(g,20,ey+4,BLUSH);
    px(g,[[24,ey+2-nose],[25,ey+2-nose],[24,ey+3-nose],[25,ey+3-nose]],INK);K.dot(g,24,ey+2-nose,'#7a6a86');
    if(st==='happy')px(g,[[21,ey+5],[22,ey+5],[23,ey+4]],MOUTH);else px(g,[[22,ey+5],[23,ey+4]],MOUTH);
    // the strawberry on its back
    const bx=6,by=R(cy-ry-2.4)-ber;K.put(g,['..gG..','.gGgG.','.RrrD.','krryrk','.krDk.','..kk..'],{k:'#4a2233',g:'#9fe884',G:'#4bb058',R:'#ffb0b4',r:'#ff4a62',D:'#c8284a',y:'#ffe08a'},bx,by);
    if(fx)fx(g);return K.outline(g)};
  PETS.hedgehog={draw(m,k){
    if(m==='hop'){const l=R(2.4*S(PI*k/12));return hedgehog({lift:l,sq:hopSquash(k),legs:k<6?1:-1,br:l>1?1:0,ber:k>=7&&k<=10?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return hedgehog({lift:R(cheerLift(k)*.6),sq:Math.max(-.2,cheerSquash(k)),eyes:air?'happy':'open',br:air?((k>>1)%2?2:-1):0,fx:g=>cheerFx(g,k,22,3)})}
    k%=40;return hedgehog({sq:S(2*PI*k/40)*.3,br:k>=10&&k<18?((k>>1)%2?1:-1):0,nose:k>=22&&k<28?(k>>1)%2:0,blink:k===33||k===34})}};

  // ---------- shibapup: a mame-shiba with a doughnut tail and a green arabesque neckerchief ----------
  const SH=['#a85a26','#d6813a','#f2a857','#ffcf8c'],SC=['#e2c3a0','#f8e4c8','#fff6e6','#ffffff'],KS=['#1f6e4e','#2f9a68','#5cc58c'];
  const shibapup=({lift=0,sq=0,blink,eyes,wag=0,ear=0,tong=0,paw=0,fx})=>{
    const g=K.blank(),o=-lift;
    // the doughnut tail over its back
    const tx=5.4+wag,ty=14+o;oval(g,tx,ty,3.9,3.8,SH);fill(g,ell(tx+1,ty+.5,2.2,2.1),tx+1,ty+.5,2.4,2.4,SC);px(g,[[R(tx+.6),R(ty+.4)],[R(tx+1.4),R(ty-.2)]],SH[1]);
    // sitting body, cream chest and paws
    const bry=5.2-sq*.8,brx=6.1+sq*.8,bcy=H-.3-bry+o;
    oval(g,12.8,bcy,brx,bry,SH);fill(g,ell(16,bcy+.9,3.2,4),16,bcy,3.4,4.4,SC);
    px(g,[[7,H-1+o],[8,H-1+o],[9,H-1+o],[10,H-1+o]],SC[1]);px(g,[[8,H-2+o],[9,H-2+o]],SH[1]);
    px(g,[[14,H-2+o],[14,H-1+o],[15,H-1+o],[15,H-2+o]],SC[2]);px(g,[[16,H-1+o],[16,H-2+o]],SC[0]);
    if(paw)px(g,[[20,R(bcy-1)],[21,R(bcy-2)],[20,R(bcy-2)],[21,R(bcy-3)]],SC[2]);else px(g,[[18,H-2+o],[17,H-1+o],[18,H-1+o]],SC[2]);
    const hy=11.4+o+sq*.6,hx=15.6;
    // ears
    K.put(g,['.c..','cbb.','cpbb','cppb'],{b:SH[2],c:SH[3],p:'#ffb39a'},9-ear,R(hy-7.4)+ear);
    K.put(g,['..b.','.bba','bbpa','bppa'],{a:SH[0],b:SH[1],p:'#f0947c'},19,R(hy-7.4));
    oval(g,hx,hy,7.3,5.2,SH);
    // cream cheeks and muzzle, and the two eyebrow dots
    fill(g,(X,Y)=>ell(hx-3.6,hy+3,3.4,2.3)(X,Y)||ell(hx+3.8,hy+3,3.3,2.3)(X,Y)||ell(hx+.6,hy+2.6,2.9,2.7)(X,Y),hx,hy+2.4,6.6,3.4,SC);
    const ey=R(hy-1.7),st=eyes||(blink?'shut':'open');
    px(g,[[12,ey-2],[13,ey-2],[18,ey-2],[19,ey-2]],SC[2]);
    eye(g,12,ey,st);eye(g,18,ey,st);
    px(g,[[9,ey+3],[10,ey+3],[21,ey+3],[22,ey+3]],BLUSH);
    px(g,[[15,ey+2],[16,ey+2]],INK);K.dot(g,15,ey+2,'#6a5a72');
    if(tong||st==='happy'){px(g,[[14,ey+4],[17,ey+4]],MOUTH);px(g,[[15,ey+4],[16,ey+4]],'#8a3050');px(g,[[15,ey+5],[16,ey+5]],'#ff8aa4');if(tong>1)K.dot(g,16,ey+6,'#ff8aa4')}
    else px(g,[[13,ey+3],[14,ey+4],[15,ey+3],[16,ey+3],[17,ey+4],[18,ey+3]],MOUTH);
    // neckerchief: a band and a knot, white curls on green
    const ny=R(hy+4.6);for(let x=10;x<=20;x++)K.dot(g,x,ny,KS[x<13?2:x<18?1:0]);px(g,[[12,ny],[15,ny],[18,ny]],'#d8f5e2');
    px(g,[[13,ny+1],[14,ny+1],[15,ny+1],[16,ny+1],[17,ny+1],[14,ny+2],[15,ny+2],[16,ny+2],[15,ny+3]],KS[1]);px(g,[[13,ny+1]],KS[2]);px(g,[[17,ny+1],[16,ny+2],[15,ny+3]],KS[0]);px(g,[[15,ny+1],[14,ny+2]],'#d8f5e2');
    if(fx)fx(g);return K.outline(g)};
  PETS.shibapup={draw(m,k){
    if(m==='hop'){const l=R(3*S(PI*k/12));return shibapup({lift:l,sq:hopSquash(k),wag:(k>>1)%2,ear:l>2?1:0,tong:1})}
    if(m==='cheer'){const air=cheerAir(k);return shibapup({lift:R(cheerLift(k)*.7),sq:cheerSquash(k),eyes:air?'happy':'open',wag:(k>>1)%2?1:-1,tong:2,paw:air&&(k>>2)%2,ear:k>6&&k<12?1:0,fx:g=>cheerFx(g,k,2,3)})}
    k%=48;return shibapup({sq:S(2*PI*k/24)*.25,wag:k>=8&&k<24?((k>>1)%2?1:-1):0,tong:k>=8&&k<26?1+((k>>2)%2):0,blink:k===38||k===39,ear:k>=30&&k<34?1:0})}};

  // ---------- redpanda: russet with white brows and cheeks, dark paws, a long ringed tail; throws its arms up when it is happy ----------
  const RP=['#8a3420','#bd4f2a','#e4763a','#ffa862'],RD=['#2c1a24','#442a30','#5e3c3c','#7a5450'],RC=['#e6c4a4','#fae6cc','#fff8ea','#ffffff'];
  const redpanda=({lift=0,sq=0,blink,eyes,tail=0,arm=0,ear=0,lean=0,fx})=>{
    const g=K.blank(),o=-lift;
    const P=chain(9,20.6+o,186+tail*.5,15+tail*.25,9,1.35,1.5,1.5).map(([x,y,r,t])=>[x,y,t>.85?r-(t-.85)*5:r,t]);
    fill(g,inChain(P),P[5][0]-.6,P[5][1]-1,5,6,RP);
    fill(g,(X,Y)=>{const t=tAt(P,X,Y);return t>.2&&t<.34||t>=.44&&t<.58||t>=.68&&t<.8},P[5][0]-.6,P[5][1]-1,5,6,RC.map((c,i)=>i<2?'#f6c892':'#ffe2b8'));
    fill(g,(X,Y)=>tAt(P,X,Y)>=.88,P[5][0]-1,P[5][1]-1,6,6,RD);
    oval(g,11.4,22.7+o,2.3,1.2,RD);oval(g,17.8,22.7+o,2.3,1.2,RD);
    // body: dark tummy, russet sides
    const bry=5.4-sq*.8,brx=5.6+sq*.8,bcy=H-.8-bry+o,hx=15+lean,hy=11+o+sq*.6;
    oval(g,14.6,bcy,brx,bry,RP);fill(g,ell(15.2,bcy+1,3.7,4),15,bcy+.6,4,4.4,RD);
    // arms: resting on the tummy, or thrown up beside the head
    if(arm){const a=arm>1?1:0;for(const[s,x]of[[-1,8.2],[1,22]]){oval(g,x,hy+5-a,1.7,2.4,RD);px(g,[[R(x-.6),R(hy+2.6-a)]],'#ffb3b8')}}
    else{oval(g,11.2,bcy-.4,1.6,2.3,RD);oval(g,18.8,bcy-.4,1.6,2.3,RD)}
    // head: white-rimmed ears, white brows, cheeks and muzzle, russet tear stripes
    oval(g,hx-5.6-ear*.3,hy-4,2.5,2.5,RC);oval(g,hx-5.2,hy-3.5,1.4,1.5,RD);
    oval(g,hx+5.6+ear*.3,hy-4,2.5,2.5,RC);oval(g,hx+5.2,hy-3.5,1.4,1.5,RD);
    oval(g,hx,hy,7,5.1,RP);
    fill(g,(X,Y)=>ell(hx-5,hy+2.2,2.2,2)(X,Y)||ell(hx+5,hy+2.2,2.2,2)(X,Y)||ell(hx,hy+2.5,2.8,2.2)(X,Y),hx,hy+1.6,7,3.6,RC);
    const ey=R(hy-1.6),st=eyes||(blink?'shut':'open'),L=R(hx-4),Q=R(hx+2);
    px(g,[[L-1,ey-2],[L,ey-2],[L+1,ey-2],[L-1,ey-1],[Q,ey-2],[Q+1,ey-2],[Q+2,ey-2],[Q+2,ey-1]],RC[2]);
    eye(g,L,ey,st);eye(g,Q,ey,st);
    px(g,[[L-2,ey+3],[Q+3,ey+3]],BLUSH);
    px(g,[[R(hx-1),ey+2],[R(hx),ey+2]],INK);K.dot(g,R(hx-1),ey+2,'#6a5a72');
    if(st==='happy'){px(g,[[R(hx-1),ey+4],[R(hx),ey+4]],'#8a3050');px(g,[[R(hx-2),ey+3],[R(hx+1),ey+3]],MOUTH);px(g,[[R(hx-1),ey+5],[R(hx),ey+5]],'#ff8aa4')}else px(g,[[R(hx-1),ey+4],[R(hx),ey+4]],MOUTH);
    if(fx)fx(g);return K.outline(g)};
  PETS.redpanda={draw(m,k){
    if(m==='hop'){const l=R(3*S(PI*k/12));return redpanda({lift:l,sq:hopSquash(k),tail:R(-20*S(2*PI*k/12)),ear:l>2?1:0})}
    if(m==='cheer'){const air=cheerAir(k);return redpanda({lift:R(cheerLift(k)*.7),sq:cheerSquash(k),eyes:air?'happy':'open',arm:air?1+((k>>1)%2):0,tail:R(-22*S(2*PI*k/8)),fx:g=>cheerFx(g,k,1,3)})}
    k%=48;return redpanda({sq:S(2*PI*k/48)*.3,tail:R(-15*S(2*PI*k/24)),blink:k===20||k===21,ear:k>=10&&k<14?1:0,lean:k>=30&&k<42?-1:0,arm:k>=32&&k<40?1:0})}};

  // ---------- capybara: having a hot bath in a little wooden tub, a yuzu balanced on its head ----------
  const CB=['#7a5238','#a0704a','#c4935f','#e2b984'],CM=['#8a6448','#b48a66','#d2ab82','#ecd0a8'],TUB=['#7e4a2a','#b0713c','#d99a56','#f7c987'],HOOP=['#7a5a2a','#d9a53a','#ffe08a'],
    BW=['#4fb0cc','#8fdcec','#d2f7ff'],YZ=['#d98a12','#ffc21f','#ffe066','#fff6b8'];
  const capybara=({lift=0,sq=0,eyes='open',dip=0,yuzu=0,yx=0,steam=0,wave=0,ear=0,splash=0,fx})=>{
    const g=K.blank(),o=-lift,wy=17+o;
    // steam curling up behind
    for(const[x,p]of[[4,0],[23,9],[8,14]]){const t=(steam+p)%24;if(t<18){const y=13-R(t*.6)+o,s=R(S(t*.6)*1.2);px(g,[[x+s,y],[x+s,y+1],[x+s+1,y-1]],t<12?'#e4f3ff':'#a9c4e6')}}
    // back and shoulders, then the long square head with a blunt nose
    const hy=12.5+o+dip,sup=(cx,cy,rx,ry,n)=>(X,Y)=>Math.abs((X-cx)/rx)**n+Math.abs((Y-cy)/ry)**n<=1;
    fill(g,(X,Y)=>ell(11.4,hy+5,5.6,4.6)(X,Y)&&Y<wy+1,11.4,hy+4,6,5,CB);
    fill(g,(X,Y)=>(sup(13,hy,6,4.5,2.6)(X,Y)||sup(18.2,hy+1.3,5,3.5,3)(X,Y))&&Y<wy+1,15,hy,9,5.2,CB);
    fill(g,(X,Y)=>sup(20.4,hy+1.4,2.9,3.4,3)(X,Y)&&Y<wy+1,20.4,hy+1,3.2,3.8,CM);
    // a small round ear at the back
    px(g,[[8-ear,R(hy-5)],[9-ear,R(hy-5)],[8-ear,R(hy-4)],[9-ear,R(hy-4)],[10-ear,R(hy-4)]],CB[1]);K.dot(g,9-ear,R(hy-4),'#6a4030');K.dot(g,8-ear,R(hy-5),CB[2]);
    const ey=R(hy-2.2);
    if(eyes==='open'){px(g,[[14,ey],[15,ey]],CB[0]);px(g,[[14,ey+1],[15,ey+1],[14,ey+2],[15,ey+2]],INK);K.dot(g,14,ey+1,GLINT)}else eye(g,14,ey,eyes);
    px(g,[[13,ey+4],[14,ey+4]],BLUSH);
    px(g,[[21,ey+1],[22,ey+1]],INK);px(g,[[19,ey+4],[20,ey+4],[21,ey+4]],'#7a4438');if(eyes==='happy')px(g,[[18,ey+3],[19,ey+5],[20,ey+5]],MOUTH);
    // the yuzu
    const zy=hy-6.4-yuzu,zx=13.4+yx;oval(g,zx,zy,2.6,2.3,YZ);px(g,[[R(zx),R(zy-3)]],'#2f7a46');px(g,[[R(zx+1),R(zy-3)],[R(zx+2),R(zy-3)]],'#6cc46f');
    // the water: a bright line with ripples running along it, and another yuzu afloat
    for(let x=4;x<=23;x++){const r=(x+wave)%6;K.dot(g,x,wy,r<2?BW[2]:BW[1]);if(!g[wy-1][x]&&r===0&&splash)K.dot(g,x,wy-1,BW[1])}
    const f=(wave>>2)%2;px(g,[[4,wy-1-f],[5,wy-1-f],[4,wy-f],[5,wy-f]],YZ[2]);K.dot(g,4,wy-1-f,YZ[3]);K.dot(g,5,wy-f,YZ[1]);
    if(splash)for(const[x,y,p]of[[2,3,0],[25,3,1],[5,5,2],[23,6,2],[1,1,1]]){const h=splash+p-2;if(h>=0)px(g,[[x,wy-y+R((h-2)**2*.4)-1]],h%2?BW[2]:BW[1])}
    // the tub: staves, a lit rim and two gold hoops
    for(let y=wy+1;y<H+o&&y<H;y++){const j=y-wy-1,ins=j>3?1:0;for(let x=3+ins;x<=24-ins;x++){const s=(x-3)%4,l=x<8?1:x>20?-1:0;K.dot(g,x,y,j===0?TUB[Math.min(3,3+l)]:s===3?TUB[0]:TUB[Math.max(1,Math.min(3,2+(s===0&&l>=0?l:0)+(l<0?-1:0)))])}}
    for(const y of[wy+2,wy+5])if(y<H)for(let x=3+(y>wy+4);x<=24-(y>wy+4);x++)K.dot(g,x,y,x<6?HOOP[2]:x<19?HOOP[1]:HOOP[0]);
    if(fx)fx(g);return K.outline(g)};
  PETS.capybara={draw(m,k){
    if(m==='hop'){const l=R(2.4*S(PI*k/12));return capybara({lift:l,dip:k<2||k>10?1:0,yuzu:k>=7&&k<=9?1:0,wave:k*2,steam:k*2,splash:k<6?k+1:0})}
    if(m==='cheer'){const air=cheerAir(k);return capybara({lift:R(cheerLift(k)*.4),dip:k<3||k>16?1:0,eyes:air?'happy':'open',yuzu:k>=6&&k<=15?R(2*S(PI*(k-5)/11)):0,yx:k>8&&k<13?1:0,wave:k*2,steam:k,splash:k>=2&&k<=8?k-1:k>=15?k-14:0,fx:g=>cheerFx(g,k,0,5)})}
    k%=72;return capybara({dip:k>=36&&k<60?1:0,eyes:k>=40&&k<58?'shut':k===16||k===17?'shut':'open',wave:k>>1,steam:k%24,ear:k>=8&&k<12||k>=22&&k<25?1:0,yx:k>=26&&k<32?-1:k>=60&&k<66?1:0})}};

  // ---------- ghostpet: a shy little ghost with a paper lantern to light the way ----------
  const GH=['#9aa8e2','#c6d0f8','#eef2ff','#ffffff'],LN=['#a82a1c','#e8502a','#ff8f3e','#ffd98a'];
  const ghostpet=({y=0,st='open',ph=0,arm=0,lamp=0,glow=0,tall=0,sh=9,peek=0,fx})=>{
    let g=K.blank();const cy=10.6-y-tall*.5,bot=19-y;
    // body: a dome flowing into a wavy hem, trailing to the left
    fill(g,(X,Y)=>{const top=ell(13,cy,7.2,7.4)(X,Y),t=(Y-cy)/(bot-cy),w=7.2+.5*S(t*2),shx=-1.2*t*t;return top||Y>=cy&&Math.abs(X-13-shx)<=w&&Y<=bot+1.5*S(X*1.15+ph)},13,cy+3.2,8,9.6,GH);
    // the hem fades to a soft violet
    for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++)if(g[Y][X]&&Y>=bot-1)g[Y][X]=(X+Y)%2||Y>=bot?'#b7b6f2':g[Y][X];
    const ey=R(cy-1),ex=11;
    if(peek){px(g,[[ex-1,ey],[ex,ey],[ex+1,ey],[ex-1,ey+1],[ex,ey+1],[ex+1,ey+1],[ex+4,ey],[ex+5,ey],[ex+6,ey],[ex+4,ey+1],[ex+5,ey+1],[ex+6,ey+1]],GH[1]);px(g,[[ex-1,ey+2],[ex,ey+2],[ex+1,ey+2],[ex+4,ey+2],[ex+5,ey+2],[ex+6,ey+2]],GH[0])}
    else{eye(g,ex,ey,st,4,'#6a62c0');eye(g,ex+5,ey,st,4,'#6a62c0')}
    px(g,[[ex-2,ey+4],[ex-1,ey+4],[ex+7,ey+4],[ex+8,ey+4]],BLUSH);
    if(st==='happy'){px(g,[[ex+2,ey+4],[ex+3,ey+4],[ex+4,ey+4]],'#8a3050');K.dot(g,ex+3,ey+5,'#ff8aa4')}else px(g,[[ex+3,ey+4]],'#7a4a8a');
    // little arms; the right one holds the lantern on a stick
    if(!peek)oval(g,5.4,cy+4.6-arm*2,1.7,1.5,GH);
    const ax=20,ay=R(cy+4-arm);oval(g,ax,ay+.5,1.8,1.5,GH);
    const lx=22+lamp,ly=ay-1;px(g,[[ax+1,ay-1],[lx+1,ly-1]],'#a87a50');
    K.put(g,['.kk.','bbbc','adda','bbbc','adda','.kk.'],{a:glow?'#ffb85c':LN[2],b:glow?LN[2]:LN[1],c:LN[1],d:glow?'#fff6d0':LN[3],k:'#6a4a3c'},lx,ly);
    if(fx)fx(g);g=K.outline(g);
    if(glow)px(g,[[lx-2,ly+3],[lx+1,ly+8],[lx+4,ly-1]],'#ffce7a');
    shadow(g,13,sh);return g};
  PETS.ghostpet={draw(m,k){
    if(m==='hop'){const a=S(PI*k/12);return ghostpet({y:R(2*a),ph:k*1.05,arm:a>.6?1:0,lamp:k<6?0:1,glow:1,tall:a>.7?1:0,sh:a>.6?5:7})}
    if(m==='cheer'){const air=k>=6&&k<=17;return ghostpet({y:k>=5&&k<=15?R(2.4*S(PI*(k-5)/11)):0,ph:k*.94,peek:k>=1&&k<=5,st:air?'happy':'open',arm:air?1+((k>>1)%2)*.5:0,lamp:air?(k>>1)%2:0,glow:(k>>1)%2,sh:air?5:8,fx:g=>cheerFx(g,k,0,4)})}
    k%=48;const a=S(2*PI*k/48);return ghostpet({y:R(1.2*a),ph:2*PI*k/24,lamp:k>=24&&k<36?1:0,glow:(k>>2)%5!==0?1:0,st:k===30||k===31?'shut':'open',arm:k>=10&&k<18?1:0,sh:a>.4?6:8})}};
}
