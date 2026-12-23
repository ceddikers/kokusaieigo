'use strict';
// The class castle: it stands on the hill above the village and grows with the gold a class gives (PracticeCore.GIFT). castle(step, cls, f) draws it:
// step 0 to 10, cls 1 to 3 (its roofs have the class's colour), f the moving picture (0 to FRAMES-1). Drawn at the size it has in the square, and bigger in js/castle.js.
const CastleArt=(()=>{
  const W=148,H=122,X=74,G=108,FRAMES=24,SKY=28, // SKY: rows above the first seven castles, for the one that flies
    sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs,round=Math.round;
  const STONE=['#4a5488','#7a88ba','#aebbdf','#e6eefc'],DEEP=['#343c6c','#56629a','#8391c2','#bccaea'],SNOW=['#7d9bd0','#b3cbef','#deeafb','#ffffff'],GOLD=['#8a5210','#d0901e','#f8c840','#fff2b0'],WOOD=['#4a2c22','#7a4a30','#a8703f','#d8a868'],ICE=['#3f8fd0','#74c6f4','#b8ecff','#ffffff'];
  const ROOF=[null,['#6e1a38','#ac2c48','#e2525c','#ff9c8c'],['#1c2f7c','#2f55b4','#4f8ae4','#a0d0ff'],['#14523e','#24805a','#48b074','#a8e8a0']];
  const noise=(x,y,s=0)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s+3,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  // ---- 9: northern lights, w by h dots of [colour, how solid 0 to 1]: curtains with a bright lower edge, fading upwards in fixed steps. It repeats every FRAMES
  const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  function aurora(w,h,f=0){
    const g=Array.from({length:h},()=>Array(w).fill(null)),a=f/FRAMES*2*PI,m=w/2;
    for(const[y0,tall,k,p,C]of[[.56,.55,.043,2.4,['#8fb8ff','#6f8cf0','#7a6fe0','#8a5fd0']],[.86,.72,.034,0,['#d6ffe6','#6ff0b4','#3fcfa8','#4a9fd0']]])for(let i=0;i<w;i++){
      const u=i-m,fold=sin(u*k+p+sin(a)*.4)+.45*sin(u*k*2.2+p*2-sin(a+1)*.5),y=round(h*y0+fold*h*.09),n=h*tall*(.7+.2*sin(u*.21+p+sin(a)*.8)+.1*sin(u*.5+cos(a)*1.2)),end=Math.min(1,(m-abs(u))/(w*.2)),ray=.8+.2*sin(u*.62+p*3+sin(a)*.7);
      for(let j=0;j<n;j++){const t=j/n,Y=y-j;if(Y<0||Y>=h)continue;const v=(j<1?.85:.62*Math.pow(1-t,1.25))*end*ray+(BAYER[(Y&3)*4+(i&3)]/16-.5)*.07,q=Math.round(v*9)/9;if(q>.05)g[Y][i]=[C[j<1?0:t<.28?1:t<.6?2:3],q]}}
    return g}
  // clouds from x0 to x1, in two rows, lit from the left; put(x, y, colour). y: where their middle is
  function clouds(put,x0,x1,f=0,y=0,deep=0){
    const a=f/FRAMES*2*PI;
    for(const[row,C]of[[0,['#6f88c8','#93abe0','#b4c8f0']],[1,['#a9bfe8','#d3e0fa','#ffffff']]])for(let n=Math.floor(x0/21)+1;n*21<x1;n++){
      const cx=n*21+row*10+sin(a+n*1.9+row*2)*1.5,end=deep?1:Math.min(1,(1-abs(cx)/74)*2.4),cy=y+row*6+noise(n,row,3)*3-1,B=[[0,0,7,6],[-6,2,6,4],[6,2,6,4],[-11,4,4,2.4],[11,4,4,2.4]].map(([p,q,w,h])=>[p*end,q,w*end*(.85+.3*noise(n,p+20,row)),h*end*(.85+.4*noise(n,p+30,row))]);
      if(end<.45)continue;for(let q=-8;q<=(deep||6);q++)for(let p=-17;p<=17;p++){let v=9,l=0;for(const[bx,by,w,h]of B){const d=((p-bx)/w)**2+((q-by)/h)**2;if(d<v){v=d;l=(p-bx)/w*.18+(q-by)/h}}if(v<=1||deep&&q>3&&abs(p)<14)put(round(cx)+p,round(cy)+q,C[q>5||l>.45?0:l>-.4?1:2])}}}
  // ---- 8 to 10: what is added round the finished castle g. at(x, y) counts from the middle of the castle's foot; lift: how high the castle of step 10 flies
  function above(g,step,R,f,lift){
    const HH=H+SKY,up=step>9?lift:0,o=Array.from({length:HH},()=>Array(W).fill(null)),a=f/FRAMES*2*PI,ROCK=['#2c3264','#48508c','#6a76b0','#96a6d6'];
    const at=(x,y,c)=>{x=round(X+x);y=round(G+SKY+y);if(c&&x>=0&&y>=0&&x<W&&y<HH)o[y][x]=c};
    // the ring of stars turns round the highest tower: the far half behind it, the near half in front
    const STAR=['...Y...','...W...','yYYWYYy','.YWWWY.','..YWY..','.YY.YY.','.y...y.'],star=(x,y,near,t)=>{STAR.forEach((r,q)=>[...r].forEach((c,p)=>{if(c!=='.')at(x+p-3,y+q-3,near?(c==='W'?'#fff6c8':c==='Y'?GOLD[2]:GOLD[1]):c==='W'?GOLD[2]:c==='Y'?GOLD[1]:GOLD[0])}));if(t)for(const[p,q]of[[5,-1],[-5,-1],[0,-5]])at(x+p,y+q,GOLD[3])};
    const ring=near=>{for(let i=0;i<200;i++){const b=i/200*2*PI,z=sin(b);if(z>0===near)at(cos(b)*56,-88-up+z*9,i%4<2?(near?'#ffe9a0':'#a88a5a'):(near?'#d0a040':'#6f6288'))}
      for(let i=0;i<8;i++){const b=(i+f/FRAMES)/8*2*PI,z=sin(b);if(z>0===near)star(cos(b)*56,-88-up+z*9,near,near&&(f>>2)%4===i%4)}};
    // an island: snow on top, rock under it, water running over its edge
    const island=(cx,cy,w,deep,side,kind,ph)=>{cy+=round(sin(a+ph))-up;const px=[],set=(x,y,c)=>px.push([cx+x,cy+y,c]);
      const fx=side*(w-5),foot=up?-4:-3;for(let y=1;cy+y<foot;y++){const t=y/(foot-cy),wide=t>.6?3:2;for(let i=-wide;i<=wide;i++){if(t>.7&&(BAYER[((cy+y)&3)*4+((cx+fx+i)&3)])/16<(t-.7)*2.4)continue;at(cx+fx+i,cy+y,ICE[[3,1,2,3,1,2,3][i+3]===((y-f+[0,3,1,5,2,4,0][i+3]+48)%6>>1)+1?3:abs(i)===wide?1:(y-f+[0,3,1,5,2,4,0][i+3]+48)%6<3?2:1])}}
      if(!up)for(let i=0;i<7;i++)at(cx+fx+(i-3)*1.6,foot-1-abs(round(sin(a*2+i*1.7)*2)),i%2?'#ffffff':'#b8ecff');
      for(let x=-w;x<=w;x++){const e=1-Math.pow(abs(x)/w,1.7),d=round(deep*e*(.72+.4*noise(x>>1,3,w)))+2;for(let y=-1;y<=d;y++)set(x,y,y<1?(y<0?SNOW[3]:SNOW[2]):y===1?SNOW[1]:y>=d-1||abs(x)===w?ROCK[0]:x<-w*.35?(noise(x>>1,y>>1,5)>.55?ROCK[3]:ROCK[2]):x>w*.3?ROCK[noise(x>>1,y>>1,5)>.6?0:1]:ROCK[noise(x>>1,y>>1,5)>.55?2:1])}
      for(const x of[-w*.4,w*.25])for(let j=0;j<5;j++)set(round(x)+(j>2?1:0),round(deep*.62)+j,ICE[j<2?1:j<4?2:3]); // crystal under it
      if(kind==='tower'){for(let y=-13;y<-1;y++)for(let x=-3;x<=3;x++)set(x-side*2,y,x===-3?STONE[3]:x===3?STONE[0]:(y%4===0?STONE[1]:STONE[2]));for(let j=0;j<9;j++)for(let i=-Math.ceil(j*.62);i<=j*.62+.4;i++)set(i-side*2,-22+j,j>7?GOLD[i<0?3:2]:R[i<-j*.25?3:i<j*.2?2:1]);for(let j=0;j<4;j++)for(let i=0;i<2;i++)set(i-side*2,-10+j,j?'#ffd86a':'#fff4b8');set(-side*2,-23,GOLD[3])}
      else for(const[x,h]of[[-side*4,13],[-side*0+(side>0?-9:8),8]])for(let j=0;j<h;j++){const q=1+(j%4)*.9+j*.13;for(let i=-Math.floor(q);i<=q;i++)set(x+i,j-h-1,j%4===0?SNOW[3]:i<-q*.3?'#2c7653':i<q*.4?'#1a5046':'#0f2f38')}
      const has=new Set(px.map(q=>q[0]+','+q[1]));for(const[x,y]of px)for(const[p,q]of[[1,0],[-1,0],[0,1]])if(!has.has((x+p)+','+(y+q)))at(x+p,y+q,'#1c2250');for(const[x,y,c]of px)at(x,y,c)};
    if(up){ // a shaft of light holds the castle up
      for(let y=-lift+6;y<9;y++)for(let x=-22;x<=22;x++){const n=1-abs(x)/23;if(n*17>BAYER[((y+f)&3)*4+(x&3)])at(x,y,n>.72?'#fff6c8':n>.4?'#ffe27a':'#e0b45a')}}
    if(step>8)ring(false);
    island(-54,-78,12,17,-1,'firs',0);island(55,-67,12,16,1,'tower',2);
    for(const[x,y,p]of[[-38,-99,1],[66,-46,3],[43,-94,4],[-67,-54,5]]){const d=round(sin(a+p)*1.4)-up;for(let j=0;j<6;j++)for(let i=-[3,3,3,2,1,0][j];i<=[3,4,3,2,2,1][j];i++)at(x+i,y+j+d,j===0?SNOW[3]:j===1&&i<3?SNOW[2]:ROCK[i<-1?3:i<1?2:i<3?1:0])}
    // the castle itself. When it flies, its hill is cut to an island with a rocky keel
    const half=d=>66*Math.sqrt(Math.max(0,1-(d/(up?8:1e9))**2));
    if(up){const deep=lift-2;for(let x=-56;x<=56;x++){const e=1-Math.pow(abs(x)/57,2.1),d=round(4+deep*e*(.7+.42*noise(x>>2,1,8)+.12*sin(x*.9)));for(let y=0;y<=d;y++){const n=noise(x>>2,(y+(x>>2)%2)>>2,6);at(x,y-up+2,y>=d-1?ROCK[0]:y<2?SNOW[1]:x<-14?ROCK[n>.6?3:2]:x>20?ROCK[n>.6?1:0]:ROCK[n>.55?2:1])}}
      for(const[x,l]of[[-34,9],[-19,13],[-9,11],[0,20],[10,12],[21,13],[36,9]])for(let j=0;j<l;j++){const q=(1-j/l)*(x?2.6:4.4);for(let i=-Math.floor(q);i<=q;i++)at(x+i,-up+4+deep*(.3+.3*(1-abs(x)/57))+j,ICE[i<0?3:i<1?2:1])}}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=g[y][x];if(!c)continue;const d=y-G;if(up&&d>1&&abs(x-X)>half(d-1))continue;at(x-X,d-up,c)}
    if(step>8)ring(true);
    // clouds under it (js/castle.js goes on with them to the edges of the screen)
    if(up)clouds(at,-64,64,f,3);
    return o}
  function castle(step,cls=1,f=0,lift=26,glow=true){
    const S=pxSheet(W,H),R=ROOF[cls]||ROOF[1],lit=step>=4,gold=step>=6,air=[];
    // a wall of cut stone, lit from the left; the joints are drawn, and one stone in nine is a little lighter
    const wall=(x,y,w,h,r=STONE,sep=1)=>{const o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++){const row=j>>2,off=row%2*3,u=i/w,joint=j%4===3||(i+off)%6===5;o.push([x+i,y+j,i===0?r[3]:i===w-1?r[0]:joint?r[u>.7?0:1]:noise((i+off)/6|0,row,x)>.86?r[3]:r[u>.72?1:2]])}S.part(o,sep)};
    const teeth=(x,y,w,r=STONE)=>{for(let i=0;i<w;i+=5){const n=Math.min(3,w-i);S.part(Array.from({length:n*3},(_,k)=>[x+i+k%n,y-3+(k/n|0),k<n?SNOW[3]:r[k%n===n-1?1:2]]))}};
    // a window: dark until the lights are on, then each flickers a little in its own time
    const win=(x,y,w=3,h=5)=>{const on=lit&&noise(x,y,4)<.92,c=on?[(noise(x,f>>2,9)>.8?'#ffc04a':'#ffd86a'),'#fff4b8']:['#2a3160','#3c4680'];S.part(Array.from({length:w*h},(_,k)=>{const i=k%w,j=k/w|0;return j===0&&(i===0||i===w-1)&&w>2?null:[x+i,y+j,j===0||i===0?c[1]:c[0]]}).filter(Boolean));if(on&&glow)S.part([[x,y+h,'#f0a848'],[x+w-1,y+h,'#f0a848']])};
    // a pointed roof with snow on its left side; gilded later
    const roof=(cx,y,half,h,flag=0)=>{const o=[];for(let j=0;j<h;j++){const w=half*Math.pow(j/h,.86)+.4+(j>h-3?1:0);for(let i=-Math.ceil(w);i<=w;i++){if(abs(i)>w)continue;const u=i/w,edge=j>h-2;o.push([cx+i,y-h+1+j,edge?(gold?GOLD[u<0?3:2]:R[0]):(j%4===3?R[u>.2?0:1]:R[u<-.45?3:u<.25?2:1])])}}S.part(o,1);
      const s=[];for(let j=1;j<h-2;j++){const w=half*Math.pow(j/h,.86);const n=noise(cx,j>>1,7)*w*.7+w*.18;for(let i=-Math.floor(w);i<-w+n;i++)s.push([cx+i,y-h+1+j,i<-w+1.5?SNOW[3]:SNOW[2]])}if(step<7||cx!==X)S.part(s);
      if(gold)S.part([[cx,y-h,GOLD[3]],[cx,y-h-1,GOLD[2]],[cx-1,y-h+1,GOLD[2]],[cx+1,y-h+1,GOLD[1]]]);
      if(flag){const n=7,o2=[];for(let j=0;j<8;j++)o2.push([cx,y-h-j,'#e8eefc']);for(let i=0;i<n;i++){const d=round(sin(f/8*2*PI-i*.8)*1.1*(i/n));for(let j=0;j<5-(i>4?i-4:0);j++)o2.push([cx+1+i,y-h-8+j+d,j===0?R[3]:j>3?R[1]:R[2]])}S.part(o2)}};
    // ---- the hill, with a path up to the gate
    S.blob([[X,G+12,60,24,SNOW],[X-34,G+8,26,14,SNOW],[X+36,G+9,24,14,SNOW]],0);S.part(Array.from({length:12},(_,j)=>Array.from({length:7+(j>>1)},(_,i)=>[X-4-(j>>2)+i+round(sin(j*.5)*1.6),G-2+j,(i+j)%5===0?'#8ea3cf':'#b4c6e8'])).flat());
    if(step===0){ // a place marked out: stones waiting, a rope, a board with a castle drawn on it
      for(const x of[-34,-14,14,34])S.limb([X+x,G-11],[X+x,G-1],2.6,2.6,WOOD,1).part([[X+x-1,G-12,'#ffffff'],[X+x,G-12,'#ffffff'],[X+x+1,G-12,'#dfeafc']]);const r=[];for(const a of[-34,14])for(let i=0;i<=20;i++)r.push([X+a+i,G-8+round((1-((i-10)/10)**2)*3),R[i%4<2?3:2]]);S.part(r,1);
      for(const[x,y]of[[20,-5],[28,-5],[24,-11],[-31,-5]])wall(X+x-4,G+y,8,6,STONE);
      S.limb([X-5,G-14],[X-5,G-1],2.4,2.4,WOOD,1).limb([X+7,G-14],[X+7,G-1],2.4,2.4,WOOD,1);S.part(Array.from({length:22*15},(_,k)=>{const i=k%22,j=k/22|0;return[X-10+i,G-28+j,i<1||j<1?WOOD[3]:i>20||j>13?WOOD[0]:'#fff6dc']}),1);
      S.map(['....r....r..','.r..rr...rr.','.rr.r....r..','.r.sss..sss.','sss.sssssss.','s.ssss.ssss.','ssssss.ssss.'],{r:R[2],s:'#7a88ba'},X-5,G-25);return finish()}
    // ---- 5: the upper keep and its crystal buttresses stand behind the rest
    if(step>=5){
      for(const[a,b,l,w,an]of[[-40,-10,46,12,-108],[40,-10,46,12,-72],[-49,-6,32,10,-122],[49,-6,32,10,-58],[-55,-3,18,7,-140],[55,-3,18,7,-40]])S.shard(X+a,G+b,l,w,an,ICE,1);
      for(const s of[-1,1]){wall(X+s*17-4,G-66,8,24,DEEP);win(X+s*17-1,G-60,2,4);roof(X+s*17,G-66,6,15)}
      wall(X-9,G-74,18,34);teeth(X-10,G-74,20);win(X-5,G-69,3,6);win(X+2,G-69,3,6);roof(X,G-75,11,gold?17:18,gold?0:1)}
    // ---- 3: a tower on each side
    if(step>=3)for(const s of[-1,1]){const x=X+s*31;wall(x-7,G-46,14,42);S.part(Array.from({length:18},(_,i)=>[[x-9+i,G-47,STONE[i>13?1:3]],[x-9+i,G-46,STONE[i>13?0:2]],[x-9+i,G-45,STONE[0]]]).flat(),1);win(x-1,G-41,3,6);win(x-1,G-29,3,5);roof(x,G-48,10,20,1)}
    // ---- 2: the keep
    if(step>=2){wall(X-15,G-45,30,42);S.part(Array.from({length:34},(_,i)=>[[X-17+i,G-46,STONE[i>26?1:3]],[X-17+i,G-45,STONE[i>26?0:2]]]).flat(),1);
      if(step<5)roof(X,G-46,19,25,step<3?1:0);else teeth(X-17,G-46,34);
      win(X-10,G-38,4,7);win(X+6,G-38,4,7);win(X-2,G-40,5,9);
      if(gold)for(const x of[-13,11])S.part(Array.from({length:3*14},(_,k)=>{const i=k%3,j=k/3|0;return j===13&&i===1?null:[X+x-(x>0?0:0)+i,G-40+j,j===0?GOLD[3]:i===0?R[3]:i===2?R[1]:R[2]]}).filter(Boolean))}
    // ---- 1: the wall and the gate
    wall(X-44,G-17,88,17);teeth(X-44,G-17,88);for(const s of[-1,1]){wall(X+s*46-5,G-24,10,24,DEEP);teeth(X+s*46-5,G-24,10,DEEP)}
    wall(X-12,G-23,24,24,DEEP);teeth(X-12,G-23,24,DEEP);const gate=[];for(let j=0;j<16;j++)for(let i=-6;i<=6;i++)if(j>3||i*i+(4-j)**2*1.6<40)gate.push([X+i,G-15+j,lit?(j>9?'#ffb84a':abs(i)<4?'#fff0a8':'#ffd060'):(i%4===0?WOOD[0]:j%5===0?WOOD[1]:WOOD[2])]);S.part(gate,1);
    if(lit){for(let i=-6;i<=6;i+=3)S.part([0,1,2,3,4].map(j=>[X+i,G-14+j,'#8a5210']));for(const x of[-38,-29,-20,20,29,38]){const on=(x+(f>>1))%5!==0;S.part([[X+x-1,G-12,'#c03a40'],[X+x,G-12,'#ff8a5c'],[X+x+1,G-12,'#c03a40'],[X+x-1,G-11,'#ff9a5c'],[X+x,G-11,on?'#fff4b8':'#ffd86a'],[X+x+1,G-11,'#e4604f'],[X+x,G-10,'#c03a40'],[X+x,G-13,'#3a2430']])}}
    else S.part([[X+3,G-7,GOLD[2]],[X+3,G-6,GOLD[1]]]);
    S.part(Array.from({length:26},(_,i)=>[X-13+i,G-27,noise(i>>1,2)>.5?SNOW[3]:null]).filter(p=>p[2]));
    // snow on the ledges, firs at its feet
    for(const[x,y,h]of[[-53,2,17],[-46,5,13],[52,3,18],[45,6,12]]){const o=[];for(let j=0;j<h;j++){const w=1+(j%5)*.9+j*.16;for(let i=-Math.floor(w);i<=w;i++)o.push([X+x+i,G+y-h+j,j%5===0?SNOW[3]:i<-w*.3?'#2c7653':i<w*.4?'#1a5046':'#0f2f38'])}S.part(o,1)}
    if(gold){const cy=G-98+3,k=f%4<2;S.map(k?['...y...','...Y...','.yYWYy.','yYWWWYy','.yYWYy.','..Y.Y..','.y...y.']:['...Y...','...W...','yYYWYYy','.YWWWY.','..YWY..','.YY.YY.','.y...y.'],{y:GOLD[1],Y:GOLD[2],W:'#fff6c8'},X-3,cy)}
    return finish();
    // ---- 7: a dragon of light flies round it; what is behind the castle is drawn only where nothing else is
    function finish(){
      const g=S.done(),pad=g=>[...Array.from({length:SKY},()=>Array(W).fill(null)),...g];if(step<7)return pad(g);
      const put=(x,y,c,front)=>{x=round(x);y=round(y);if(x>0&&y>0&&x<W-1&&y<H-1&&(front||!g[y][x]))g[y][x]=c},n=84,B=['#1f6fc0','#46b8f0','#a4f0ff','#ffffff'],turn=(f/FRAMES)*2*PI;
      const at=i=>{const a=turn-i*.088;return[X+cos(a)*(50+i*.13),G-88+i*.8+sin(a)*3.5,sin(a),a]};
      // from the tail to the head; the far side goes behind the towers
      const thick=i=>i>n-30?.5+(n-i)*.107:i<10?3.1:3.7;
      for(const far of[1,0]){if(!far)for(let i=n;i>=5;i-=.5){const[x,y,z]=at(i),w=thick(i)+1;if(z>0)for(let q=-5;q<=5;q++)for(let p=-5;p<=5;p++)if(p*p+q*q<=w*w)put(x+p,y+q,'#174a8c',1)}
      for(let i=n;i>=5;i-=.5){const[x,y,z]=at(i);if(far!==(z<=0?1:0))continue;const w=thick(i),front=!far;
        if(i%4===0){put(x,y-w-1,'#f8c840',front);put(x,y-w-2,'#fff2b0',front);if(i<n-20)put(x+1,y-w-1,'#d0901e',front)}
        for(let q=-4;q<=4;q++)for(let p=-3;p<=3;p++){const d=p*p*1.3+q*q;if(d<=w*w)put(x+p,y+q,q<-w*.45?B[3]:q<w*.05?B[2]:q<w*.6?(i%3===0?B[2]:B[1]):'#fff2c8',front);}
        if(i===20||i===52)for(let k=0;k<5;k++)put(x+(k>2?k-2:0)-1,y+w+k*.8,k>3?'#ffffff':'#f8c840',front)}} // little legs
      const[hx,hy,hz]=at(3),flip=hz>0,head=['..g..g........','.gG.gG........','.gGgG.www.....','mmgGwwwcww....','mmcwwwwwkwwww.','.mmcccwwwwwwwk','mmcbccccwwwww.','.mm.bbccrrrr..','....bbbccccc..','......bbbb....'],K={g:'#d0901e',G:'#fff2b0',w:B[3],c:B[2],b:B[1],m:'#f8c840',k:'#1c2050',r:'#e2525c'};
      head.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')put(hx+(flip?6-i:i-6),hy+j-5,K[c],hz>-.2)}));
      const wx=flip?-1:1;for(let k=0;k<9;k++)put(hx+wx*(6+k),hy+1+sin(k*.7+f*.8)*1.6-k*.35,'#f8c840',hz>-.2); // a whisker
      for(let i=0;i<16;i++){const r=(f/FRAMES+noise(i,1))%1,x=X+(noise(i,2)-.5)*132,y=G-10-r*88;put(x,y,r<.6?'#fff6c8':'#8ceaff');if(i%4===0&&r<.7){put(x-1,y,'#f8c840');put(x+1,y,'#f8c840');put(x,y-1,'#f8c840');put(x,y+1,'#f8c840')}}
      return step<8?pad(g):above(g,step,R,f,lift)}
  }
  return{castle,aurora,clouds,W,H:H+SKY,X,G:G+SKY,FRAMES,TOP:[0,0,0,0,0,0,0,0,0,0,26]}; // TOP: how much higher than the others a castle reaches
})();
if(typeof module!=='undefined')module.exports={CastleArt};
