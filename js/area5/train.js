'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The snow-country locomotive: an old gentleman of a steam engine. The headlamp is his one eye, the brass handrail his
// moustache, the snowplough his jaw. He has never once been late, and the student is standing on his line.
{
  const C={blk:['#15172f','#2c3159','#4c578a','#8f9fd0'],red:['#6e1a35','#b82d3e','#e8504a','#ff9c82'],steel:['#4a4f7c','#8790ba','#c9d2ea','#ffffff'],brass:['#7d4a1a','#c98a2a','#ffc94a','#fff2b0'],
    snow:['#9aa0d4','#cdd1f0','#f0f1fd','#ffffff'],wood:['#4a2036','#7c3242','#a84e4a','#d07e62'],glow:['#c9762a','#ffb84a','#ffe08a','#fff8d8'],smoke:['#5f5a86','#9691ba','#cbc6e0','#f1eefa'],soot:['#2a2444','#453f66','#6e6890','#a49fc2'],
    steam:['#a9b8dc','#d3def2','#f1f6fe','#ffffff'],hot:['#c22a1e','#ff6a1f','#ffb02e','#fff0a0'],navy:['#141a42','#253070','#3d4da0','#6f82cc'],skin:['#b06a4a','#e8a878','#ffd0a4','#ffe6cc'],white:['#a9b0d0','#d8def0','#f6f8ff','#ffffff'],ink:'#0f0c22'};
  const XF=100,LX=60; // where his nose stands, and where it is on his own long sheet
  const FONT={S:['.##','#..','.#.','..#','##.'],N:['#..#','##.#','#.##','#..#','#..#'],O:['.##.','#..#','#..#','#..#','.##.'],W:['#...#','#...#','#.#.#','#.#.#','.#.#.']};
  const word=(T,t,x,y,c)=>{for(const ch of t){const f=FONT[ch];T.map(f,{'#':c},x,y);x+=f[0].length+1}return T};
  const rows=(T,y0,y1,f,R,sep)=>{const o=[];for(let y=Math.round(y0);y<=y1;y++){const[cx,w]=f(y);for(let x=Math.ceil(cx-w);x<=cx+w;x++){const u=(x-cx)/w;o.push([x,y,R[u<-.8?2:u<-.3?3:u<.35?2:u<.75?1:0]])}}return T.part(o,sep)};
  const EYE=(T,x,y,r,p)=>{const{eyes,lx,ly,lamp}=p,K=[C.ink,C.ink,C.ink,C.ink];
    T.blob([[x,y,r+3,r+3,C.brass]],1);T.blob([[x,y,r+.6,r+.6,lamp>.3?[C.glow[1],C.glow[2],C.glow[3],'#ffffff']:lamp>.05?['#8a6a6a','#b8977a','#d8c49a','#efe6c4']:['#4a4f7c','#6d74a0','#9aa3c8','#c9d2ea']]],0);
    if(eyes==='shut'||eyes==='happy'){const o=[];for(let b=-r-1;b<=r+1;b++)for(let a=-r-1;a<=r+1;a++)if(Math.hypot(a,b)<=r+1)o.push([x+a,y+b,C.blk[a+b*1.4<-r*.9?3:a+b<r*.5?2:1]]);T.part(o,1);const e=[],n=r-3;for(let i=-n;i<=n;i++){const v=eyes==='happy'?i*i/n*.55-2:2-i*i/n*.45;e.push([x+i,y+v,C.ink],[x+i,y+v+1,C.ink])}T.part(e,0);return}
    if(eyes==='hurt'){const o=[];for(let i=-5;i<=5;i++)for(const w of[0,1,2])o.push([x+i+w-1,y+i*.8,C.ink],[x+i+w-1,y-i*.8,C.ink]);T.part(o,0)}
    else{const q=eyes==='wide'?2.6:4.4;T.blob([[x+lx,y+ly,q,q,K]],0);T.part([[x+lx-2,y+ly-2,'#ffffff'],[x+lx-1,y+ly-2,'#ffffff'],[x+lx-2,y+ly-1,'#ffffff']]);if(q>4)T.part([[x+lx+1,y+ly+2,'#ffe08a']])}
    const l={angry:[.34,.32],on:[.2,.06],sad:[.36,-.26],sleepy:[.56,-.06]}[eyes];
    if(l){const o=[];for(let b=-r-2;b<=r;b++)for(let a=-r-2;a<=r+2;a++){if(Math.hypot(a,b)>r+2)continue;const e=-r+l[0]*2*r+a*-l[1];if(b<=e)o.push([x+a,y+b,C.blk[b>e-1.4?0:b<-r+4?3:2]])}T.part(o,1)}};
  function wheels(T,xf,wh){
    const cy=81,W=[[xf+61,13],[xf+85,13]];
    T.blob([[xf+45,87,6,7.4,C.blk]],1).blob([[xf+45,87,2.4,3,C.steel]],1);
    for(const[cx,r]of W){const o=[],rx=11;for(let j=-r-1;j<=r+1;j++)for(let i=-rx-1;i<=rx+1;i++){const d=Math.hypot(i/rx,j/r);if(d>1.04)continue;let c=null;if(d>.86)c=C.steel[i+j<-6?3:i+j<5?2:1];else if(d>.7)c=C.blk[i+j<0?2:1];else{const a=Math.atan2(j/r,i/rx)-rad(wh),q=((a/(Math.PI*2)*8)%1+8)%1;c=Math.abs(q-.5)>.5-.075/Math.max(.2,d)?C.red[j<0?2:1]:'#1b1734';if(((a%6.283)+6.283)%6.283>2.5&&((a%6.283)+6.283)%6.283<3.8&&d>.42)c=C.red[1]}if(d<.24)c=C.steel[i+j<0?2:1];o.push([cx+i,cy+j,c])}T.part(o,1)}
    // the rods: a crank on each wheel, and a piston that slides
    const q=rad(wh),pin=W.map(([cx])=>[cx+Math.cos(q)*5.4,cy+Math.sin(q)*6.6]),px=pin[0][0]-Math.sqrt(26*26-(pin[0][1]-80)**2)+1;
    T.limb([xf+48,80],[px,80],2.4,2.4,C.steel,1).limb([px,80],pin[0],4,4,C.steel,1).limb(pin[0],pin[1],4.4,4.4,C.steel,1);for(const s of pin)T.blob([[s[0],s[1],3,3,C.brass]],1);T.blob([[px,80,3,3.4,C.steel]],1);
  }
  function coach(T,x0){ // the carriage he pulls, seen only when he goes by
    pxPoly(T,[[x0,34],[x0+92,38],[x0+92,82],[x0,84]],(a,b)=>b<40?C.wood[3]:b>74?C.wood[0]:b<64&&b>46&&(a-x0)%18>4?((a-x0)%18<7||b<49?C.glow[3]:(a-x0)%18===11?C.wood[1]:C.glow[b>58?1:2]):Math.abs(b-68)<1?C.brass[2]:C.wood[(a-x0)%6===0?1:2],1);
    pxPoly(T,[[x0-2,29],[x0+94,33],[x0+94,39],[x0-2,36]],(a,b)=>b<33+(a-x0)*.03+(a*7%5<2?1:0)?C.snow[3]:C.snow[1],1);for(const d of[14,28,64,78])T.blob([[x0+d,87,7,7.4,C.blk]],1).blob([[x0+d,87,3,3,C.steel]],1)}
  function train(p){
    const{ox,rise,fr,lean,jaw,mou,gulp,flare,swell,wh,lit,car,cph,cface,gone}=p,S=bossSheet();if(gone&&car<-90)return S.done();
    const far=ox<-30,T=pxSheet(far?330:180,112),xf=LX+fr,X=v=>xf+v,rear=LX+83;
    if(!gone){
      const Fx=X(27),Fy=50,RX=20+swell*.6,RY=24+swell,Cx=rear-6,By=52,BR=19+swell*1.3;
      if(far){pxPoly(T,[[rear+30,56],[rear+66,56],[rear+66,84],[rear+30,84]],(a,b)=>b<60?C.blk[3]:b>78?C.blk[0]:C.blk[(a|0)%9===0?1:2],1);T.blob([[rear+40,55,9,5,C.blk],[rear+54,55,11,6,C.blk]],1,(a,b)=>(Math.round(a*3+b*5)%7<2)?C.blk[3]:null);for(const d of[38,58])T.blob([[rear+d,87,7,7.4,C.blk]],1).blob([[rear+d,87,3,3,C.steel]],1);coach(T,rear+72)}
      // the cab, with its lamp lit and snow on the roof
      pxPoly(T,[[rear-8,34],[rear+28,37],[rear+28,84],[rear-8,82]],(a,b)=>{const i=a-rear,j=b-34;if(j>6&&j<22&&i>0&&i<21){if(i===10||i===11)return C.blk[1];return lit>.5?(j<9||i<3?C.glow[3]:C.glow[2]):lit>.1?C.glow[1]:'#3a3558'}if(j>5&&j<23&&i>-2&&i<23)return C.brass[i+j<14?2:1];return C.blk[i<-5?3:j>40?1:j===28?3:2]},1);
      pxPoly(T,[[rear-12,28],[rear+30,31],[rear+30,37],[rear-12,35]],(a,b)=>b<31+(a-rear)*.07+(Math.round(a*7)%5<2?1:0)?C.snow[3]:C.blk[1],1);
      // the boiler: a long drum with brass bands, darker underneath
      const o=[],n=Cx-Fx;for(let x=Math.round(Fx);x<=Cx+8;x++){const t=(x-Fx)/n,cy=Fy+(By-Fy)*t,r=RY-1+(BR-RY+1)*t+Math.sin(Math.max(0,Math.min(1,t))*Math.PI)*swell*1.6;for(let y=Math.ceil(cy-r);y<=cy+r;y++){const v=(y-cy)/r,b=x-RX*.86*Math.sqrt(1-v*v)-Fx;if(b<-1)continue;let c=C.blk[v<-.88?2:v<-.48?3:v<.08?2:v<.6?1:0];for(const a of[13,30,47])if(Math.abs(b-a*(n/62))<1.2)c=C.brass[v<-.75?2:v<-.35?3:v<.2?2:v<.6?1:0];if(Math.abs(b-5)<.6&&Math.round(y)%4===0)c=C.blk[v<.2?3:2];
        const top=cy-r;if(y<top+2.5+Math.sin(x*.5)*1.2+(x%9<3?1.4:0)&&b>8)c=C.snow[y<top+2?3:2];o.push([x,y,c])}}T.part(o,1);
      // domes and whistle
      const dome=(d,h,w,R)=>{const cx=X(d)*.6+(LX+d)*.4,y=31;rows(T,y-h,y+2,b=>[cx,b<y-h+w*.6?w*Math.sqrt(Math.max(.1,1-((y-h+w*.6-b)/(w*.6+.5))**2)):w+(b>y-1?2:0)],R,1)};
      dome(54,10,7,C.blk);dome(71,9,6,C.brass);
      const wx=LX+63;T.limb([wx,30],[wx,20],2,2,C.brass,1).blob([[wx,18,2.6,3.6,C.brass]],1).part([[wx-1,15,C.brass[3]],[wx,14,C.brass[2]],[wx+1,15,C.brass[2]]]);
      // the funnel. A bulge goes up it when he brings up coal
      const fy=28,ft=11-flare*1.5;rows(T,ft,fy,b=>{const t=(fy-b)/(fy-ft),g=gulp>0?Math.exp(-(((t-gulp)*4.2)**2))*5:0;return[X(33),(t>.86?9.5+flare:t<.12?9:6.2+t*1.2)+g]},C.blk,1);rows(T,ft+3,ft+4,()=>[X(33),9.4+flare],C.brass,0);T.part(Array.from({length:Math.round(16+flare*2)},(_,i)=>[X(33)-8-flare+i,ft,i%5<2?C.snow[3]:C.blk[0]]),0);
      // running board, then wheels and rods under it
      pxPoly(T,[[X(44),67],[rear-6,68],[rear-6,72],[X(44),71]],(a,b)=>b<68.6?C.snow[3]:C.blk[b<70?3:1],1);wheels(T,xf,wh);
      pxPoly(T,[[X(36),73],[X(51),73],[X(53),87],[X(38),87]],(a,b)=>C.blk[a<X(40)?3:b<76?3:b>84?0:a>X(49)?1:2],1);T.part([[X(43),79,C.brass[3]],[X(46),79,C.brass[2]],[X(43),83,C.brass[2]],[X(46),83,C.brass[1]]]);
      // the face: the round door of the smokebox
      const cx=Math.round(Fx-1);T.blob([[Fx,Fy,RX,RY,C.blk]],1);{const q=[];for(let a=0;a<360;a+=1.2){const r=rad(a);for(const d of[0,1])q.push([Fx+Math.cos(r)*(RX-1.5-d),Fy+Math.sin(r)*(RY-1.5-d),C.steel[a>150&&a<290?(d?2:3):a>40&&a<120?0:1]])}T.part(q,0);for(let a=8;a<360;a+=24)T.part([[Fx+Math.cos(rad(a))*(RX-5),Fy+Math.sin(rad(a))*(RY-5),C.blk[3]]])}
      EYE(T,cx-2,40,9,p);
      // the moustache: two brass handrails that curl up at the ends
      for(const s of[-1,1]){const w=s<0?13:15,q=[];for(let i=0;i<=w;i++){const t=i/w,y=64+Math.sin(t*2.4)*3.4+mou*t*t*1.2-(t>.72?(t-.72)*14:0);const h=t<.7?2.4:1.6;for(let j=-h/2;j<=h/2+.5;j++)q.push([cx-2+s*(i+1),y+j,C.brass[j<-.4?3:j<.8?2:1]])}T.part(q,1)}T.blob([[cx-2,64.5,2.2,2.2,C.brass]],1);
      // the red beam is his lip; behind it, when the plough drops, there are teeth
      const jy=jaw;if(jaw>.6){pxPoly(T,[[X(3),76],[X(47),78],[X(44),84+jy],[X(0),82+jy]],'#1a0f26',1);for(let i=0;i<6;i++)T.shard(X(8+i*7),77+i*.3,Math.min(8,jy+1),5,90,C.steel,0)}
      pxPoly(T,[[X(4),71],[X(47),72.5],[X(47),79],[X(4),76.5]],(a,b)=>C.red[b<73.4?3:b<77?2:1],1);for(const d of[10,38])T.blob([[X(d),74.6,4,4,C.steel]],1).blob([[X(d)-1,74,2,2,C.red]],0);
      // the plough: two curved blades that meet in a sharp keel
      const k=jy;pxPoly(T,[[X(1),80+k],[X(16),78+k],[X(8),88+k],[X(-3),98+k],[X(-9),98+k]],(a,b)=>C.red[b<82+k?3:(a-X(-6))/(98+k-b+6)<.55?3:2],1);
      pxPoly(T,[[X(16),78+k],[X(48),81+k],[X(52),98+k],[X(-3),98+k],[X(8),88+k]],(a,b)=>{const v=(b-78-k)/18;return b<81+k+(a-X(16))*.06?C.red[3]:v>.62&&v<.78?C.white[(a|0)%9<5?3:1]:v>.8?C.steel[v>.95?0:1]:C.red[v<.35?2:1]},1);
      {const q=[];for(let i=0;i<34;i++){const x=X(14)+i,y=79+k+i*.09-Math.abs(Math.sin(i*.55))*2-(i<8?1:0);for(let j=y;j<81+k+i*.09;j++)q.push([x,j,j<y+1.4?C.snow[3]:C.snow[1]])}T.part(q,1)}
    }
    // onto the picture: he may rear up on his back wheels
    const g=S.g,h=T.g,px=rear,ca=Math.cos(rad(-lean)),sa=Math.sin(rad(-lean)),d=LX-XF-ox;
    for(let y=1;y<111;y++)for(let x=1;x<199;x++){let c;const a=x+d,b=y+rise;if(!lean)c=h[Math.round(b)]&&h[Math.round(b)][Math.round(a)];else{const u=Math.round(px+(a-px)*ca-(b-94)*sa),v=Math.round(94+(a-px)*sa+(b-94)*ca);c=h[v]&&h[v][u]}if(c)g[y][x]=c}
    if(!gone){ // his number plate, kept level so that it can always be read
      const a=LX+fr+24,b=58,ca2=Math.cos(rad(lean)),sa2=Math.sin(rad(lean)),x=Math.round(px+(a-px)*ca2-(b-94)*sa2-d),y=Math.round(94+(a-px)*sa2+(b-94)*ca2-rise);
      pxPoly(S,[[x-12,y-4],[x+12,y-4],[x+12,y+4],[x-12,y+4]],(u,v)=>v<y-3||u<x-11||v>y+2||u>x+10?C.brass[v<y-3?3:2]:C.red[1],1);word(S,'SNOW',x-9,y-3,C.brass[3])}
    if(car>-90)handcar(S,car,cph,cface);
    return clipGround(S).done();
  }
  // the station-master on his little pump trolley. He has the same moustache.
  function handcar(S,x,ph,face){
    const G=94,l=Math.sin(ph)*4.5,f=face,man=x+f*-6;
    for(const d of[-8,8]){S.blob([[x+d,G-3,4,4,C.steel]],1).blob([[x+d,G-3,1.6,1.6,C.red]],0);const a=ph*1.4;S.part([[x+d+Math.cos(a)*2.6,G-3+Math.sin(a)*2.6,C.blk[1]],[x+d-Math.cos(a)*2.6,G-3-Math.sin(a)*2.6,C.blk[1]]])}
    pxPoly(S,[[x-14,G-10],[x+14,G-10],[x+14,G-6],[x-14,G-6]],(a,b)=>C.wood[b<G-9?3:b<G-7?2:1],1);S.blob([[x-15,G-8,2,3,C.steel],[x+15,G-8,2,3,C.steel]],1);
    // legs, coat, cap
    const y=G-10-Math.max(0,l)*.5;S.limb([man-2,y-8],[man-3,G-11],4,4,C.navy,1).limb([man+2,y-8],[man+3,G-11],4,4,C.navy,1);S.blob([[man-3-(f<0?1:0),G-11,3,2,C.blk],[man+3-(f<0?1:0),G-11,3,2,C.blk]],1);
    S.limb([man,y-8],[man+f*1.5,y-16],10,9,C.navy,1);S.part([0,3,6].map(i=>[man+f*2.4,y-15+i,C.brass[3]]));
    const hx=man+f*2.4,hy=y-22;S.blob([[hx,hy,6,5.6,C.skin]],1);S.blob([[hx,hy-4.6,6.6,3,C.navy]],1);S.part(Array.from({length:12},(_,i)=>[hx-6+i,hy-3,C.red[2]]));S.part([1,2,3,4,5,6,7].map(i=>[hx+f*(i+1),hy-2,C.ink]));S.part([[hx+f*3,hy-5,C.brass[3]]]);
    S.part([[hx+f*2,hy,C.ink],[hx+f*2,hy+1,C.ink],[hx+f*5,hy,C.ink],[hx+f*5,hy+1,C.ink]]);S.part([-1,0,1,2,3,4,5,6,7].map(i=>[hx+f*i,hy+3+(i===-1||i===7?-1:0),'#ffffff']).concat([0,1,2,4,5,6].map(i=>[hx+f*i,hy+4,'#d8def0'])));
    // the pump: a see-saw on a post
    const pv=[x+f*5,G-22],e1=[pv[0]-f*9,pv[1]+l*.8],e2=[pv[0]+f*8,pv[1]-l*.8];S.limb([pv[0],G-10],pv,4,3,C.red,1).limb(e1,e2,2.6,2.6,C.steel,1);for(const e of[e1,e2])S.limb([e[0],e[1]-2],[e[0],e[1]+2],2.4,2.4,C.wood,1);
    S.limb([man+f*1.5,y-14],[e1[0],e1[1]],3.4,3,C.navy,1).blob([[e1[0],e1[1],2.2,2.2,C.white]],1);
  }
  const B0={ox:0,rise:0,fr:0,lean:0,jaw:0,mou:0,gulp:0,flare:0,swell:0,wh:20,lit:1,lamp:1,lx:-3,ly:0,eyes:'on',car:-99,cph:0,cface:1,gone:0,dx:0,y:0,size:1};
  const chug=(k,n=1)=>({swell:Math.sin(k*.52)*.7*n,mou:Math.sin(k*.52+1)*.7*n});
  const HIT={ox:8,fr:7,lean:6,eyes:'hurt',mou:5,jaw:6,flare:3,swell:2,wh:-30,lamp:.5};
  const TOOTS=[10,17,27]; // when each smoke ring leaves the funnel
  MONSTERS.train=boss4(train,B0,{
    // a wall of snow comes in from the right with something puffing behind it. It stops, it crumbles, and there he is
    arrive:[[(k,u)=>({ox:132*(1-u)**1.5,wh:1400*(1-u)**1.5+20,rise:k%3===0?1:0,eyes:'shut',mou:2}),26],[{fr:7,lean:-2,eyes:'shut',mou:3},3,1],[{fr:-2,lean:1,eyes:'shut'},4,3],[{eyes:'sleepy'},4,1],[k=>({eyes:'shut',lean:wob(k>>1,1.6),fr:wob(k>>1,1)}),6],[{eyes:'wide',lx:-3},5,1],
      [{fr:4,swell:2,eyes:'shut',mou:2},4,3],[k=>({lean:4,fr:-2,eyes:'happy',mou:-4+wob(k,.5),flare:1.5,swell:-.5}),9,2],[{},5,4]],
    // a sparrow lands on his funnel. He holds his breath for as long as he can
    idle:[[(k,u)=>{const hold=k>=34&&k<54?(k-34)/20:0,puff=k>=54&&k<58;return{...chug(k,hold?0:1),...(hold?{swell:hold*3.4,mou:2+wob(k,hold*.8),gulp:k>44?(k-44)/11:0,fr:hold*2}:{}),...(puff?{flare:3-(k-54)*.7,swell:k>54?-.6:1,lean:k>54&&k<57?1.6:.8,mou:-3,fr:k>54?-1:1}:{}),
      eyes:[12,13,72].includes(k)?'shut':hold>.55?'shut':k>=27&&k<54||puff?'wide':k>=58&&k<69?'happy':'on',lx:k>=20&&k<54?-1:-3,ly:k>=27&&k<54?-4:0}},80,2]],
    // he backs away out of the picture. There is a whistle, then his lamp on the snow, and then all of him at once
    plough:[[{fr:5,lean:-2,jaw:5,eyes:'angry',mou:-3,swell:2},6,3],[(k,u)=>({ox:134*Math.pow(u,1.7),fr:3,jaw:4,eyes:'angry',mou:-2,wh:20+640*Math.pow(u,1.7),rise:k%3===0?1:0}),12,1],[{gone:1,ox:134,size:.01},16],
      [(k,u)=>({ox:130-52*(k+1),fr:-6,jaw:6,eyes:'angry',mou:-4,flare:2,wh:-k*77,rise:k%2?2:0,size:.01}),9],[{gone:1,ox:-345,size:.01},8],
      [(k,u)=>({ox:122*(1-u)**2,fr:4*u,lean:-2*u,jaw:2*(1-u),eyes:u>.7?'shut':'on',wh:20+700*(1-u)**2,mou:3*u}),16],[{fr:-3,lean:2.5,mou:-3,eyes:'happy'},4,2],[{},5,4]],
    // three shovels of coal, three smoke rings, thrown over the student like hoops at a fair
    cinders:[[{fr:6,swell:1.5,lean:-1,eyes:'angry',mou:2},5,3],...[0,1,2].flatMap(i=>[[(k,u)=>({fr:7+i,swell:2+u*(1.4+i*.6),lean:-1.5-i*.5,eyes:'shut',mou:3+wob(k,.6),gulp:.05+u*.95}),[5,5,8][i],1],[{fr:-4-i,lean:4+i*1.6,flare:3.4+i,swell:-1,eyes:i>1?'wide':'on',mou:-4,jaw:i},2,1]]),
      [k=>({fr:-3+k*.3,lean:6-k*.55,flare:3-k*.25,eyes:'wide',mou:-3}),9],[k=>({eyes:'happy',...chug(k*2),mou:-3+wob(k>>1,.8)}),12,2],[{},5,4]],
    hurt:[[HIT,5,1],[{ox:-2,fr:-3,lean:-2,eyes:'wide',mou:-2},4,3],[{},4,3]],
    // out of steam. The station-master comes by on his trolley, and pushes him home
    escape:[[HIT,5,1],[k=>({fr:3+k*.2,swell:k%7<2?2:-k*.06,eyes:k<7?'on':'sleepy',lamp:1-k*.05,lit:1-k*.05,mou:2+k*.18,jaw:k*.28,lean:-k*.1,flare:k%7<2?2:0}),19,2],
      [(k,u)=>({fr:6,swell:-1.2,eyes:'sleepy',lamp:0,lit:0,mou:5.4,jaw:5.3,lean:-1.9,car:216-140*(1-(1-u)**1.6),cph:-k*.9,cface:-1}),15],[{fr:6,swell:-1.2,eyes:'sleepy',lamp:0,lit:0,mou:5.4,jaw:5.3,lean:-1.9,car:76,cface:1},5,0],[{fr:0,ox:3,swell:-1.2,eyes:'wide',lamp:0,lit:0,mou:0,jaw:1,lean:1,car:78,cph:1.5},3,1],
      [(k,u)=>({ox:3+136*Math.pow(u,1.5),swell:-1.2,eyes:'shut',lamp:0,lit:0,mou:2+Math.sin(k*.9),jaw:1,lean:Math.sin(k*.45)*.8,wh:20+520*Math.pow(u,1.5),car:78+136*Math.pow(u,1.5),cph:1.5+k*.9,size:1-u*.99}),30],[{gone:1,size:.01},2]]
  },{hits:{plough:37,cinders:TOOTS[2]+9},shake:{arrive:26,plough:36,cinders:36},gone:80});
  MONSTERS.train.base=B0;

  // ---- what the moves throw about: chimney smoke, a wall of snow, the light of the lamp, smoke rings full of cinders
  const L=MONSTERS.train.moves,at=(mv,k)=>L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))][0],top=q=>[XF+33+q.ox+q.fr+Math.sin(rad(q.lean))*78,9-q.flare*1.5-Math.sin(rad(q.lean))*45-q.rise];
  const cloud=(p,x,y,r,u,R,seed)=>{if(u>=1||r<.6)return;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d>r||fxRand(Math.round(x+i)*31+Math.round(y+j)*7,seed)<(u-.45)*1.9)continue;p(x+i,Math.min(GY+2,y+j),R[i+j*1.4<-r*.7?3:i+j<r*.3?2:i+j<r*1.1?1:0])}};
  const chuff=(p,k,x,y,r,seed,R=C.smoke,life=16)=>{if(k<0||k>life)return;const u=k/life;for(let i=0;i<4;i++){const a=fxRand(i,seed)*6.3;cloud(p,x+k*1.2+Math.cos(a)*r*(.4+u),y-k*1.1-r*.4+Math.sin(a)*r*(.3+u*.7),r*(.55+u*.6)*(.7+fxRand(i,seed+1)*.4),u,R,seed+i)}};
  const hiss=(p,k,x,y,a,len,seed,wide=.3)=>{if(k<0)return;const n=Math.min(len,k*7+5);for(let i=0;i<n;i++){const w=.8+i*wide;for(let d=-w;d<=w;d+=.8){const v=fxRand(Math.floor((i-k*5)/4)*13+Math.round(d*.8),seed);if(v<(i/len-.35)*1.1)continue;p(x+Math.cos(a)*i-Math.sin(a)*d,Math.min(GY+2,y+Math.sin(a)*i+Math.cos(a)*d),C.steam[Math.abs(d)<w*.4||v>.7?3:Math.abs(d)<w*.8?2:1])}}};
  const spark=(p,k,x,seed)=>{for(let i=0;i<9;i++){const a=2.7+fxRand(i,seed+k)*.7,d=3+fxRand(i,seed+k+1)*16;for(let q=0;q<4;q++)p(x+Math.cos(a)*(d+q),GY-Math.sin(a)*(d+q)*.7,C.hot[q>1?3:2])}};
  // the wall of snow he pushes in front of him: h is how much of it still stands
  const wall=(p,x,h,seed)=>{const T=bossSheet(),b=[[x-2,GY+6,34,Math.max(6,44*h),C.snow,-6],[x+8,GY+2,24,Math.max(4,56*h),C.snow,-5]];for(let i=0;i<22;i++){const a=fxRand(i,seed)*2-1,v=fxRand(i,seed+1),r=5+fxRand(i,seed+2)*8;b.push([x+3+a*(34-v*13),GY+2-v*(54-Math.abs(a)*20)*h,r+1,Math.max(3,r*(.45+h*.55)),C.snow,fxRand(i,seed+3)*7-1])}T.blob(b,0,(a,d,t)=>(Math.round(a)*5+Math.round(d)*9)%37===0?C.snow[Math.max(0,t-1)]:null);T.done().forEach((r,y)=>{if(y<GY+3)r.forEach((c,q)=>{if(c)p(q,y,c)})})};
  // a smoke ring lying nearly flat. If the student stands in it, its far side passes behind them
  const hoop=(p,x,y,rx,w,seed,spin,R,gap)=>{for(const near of[0,1])for(let a=0;a<360;a+=5){const q=rad(a),sn=Math.sin(q);if((sn>0)!==!!near)continue;const X=x+Math.cos(q)*rx,Y=y+sn*rx*.3,r=w*(.8+.28*Math.sin(a*.105+spin));if(!near&&gap&&Math.abs(X-gap)<11)continue;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i+j*j>r*r)continue;const l=-i*.5-j*.9;p(X+i,Y+j,R[l>r*.55?3:l>-r*.1?2:l>-r*.7?1:0])}if((a/5+seed)%6<1)p(X,Y+1,C.hot[2+near]),p(X+1,Y+1,C.hot[1])}};
  const SPARROW={sit:['..bbb...','.bwkbb..','oowwbbb.','.wwwbbbb','.wwbbbdd','..ww.d..','..o.o...'],up:['.d...d..','.bd.db..','.bbbbb..','bwkbbbb.','oowwbbdd','..wwb...','........'],down:['..bbb...','.bwkbb..','oowwbbb.','.wbbbbdd','.bdwbd..','.d...d..','........']};
  const bird=(p,x,y,f,flip,soot)=>SPARROW[f].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(x+(flip?4-i:i-4),y+j-7,soot?{b:'#3a3458',d:'#241f3e',w:'#5a5480',k:'#ffffff',o:'#ffb84a'}[c]:{b:'#b06a42',d:'#6a3a34',w:'#fff2e0',k:C.ink,o:'#ffb84a'}[c])}));
  BOSS_FX.train=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=at(mv,k);
    if(mv==='arrive'){
      for(let t=0;t<26;t+=3){const q=top(at(mv,t));chuff(p,k-t,q[0],q[1]-2,6,t)}
      if(k<48){const x=XF+(k<26?at(mv,k).ox:0)-2,h=k<27?1:k<42?Math.max(0,1-((k-27)/14)**1.4):0;
        if(h>.05)wall(p,x-(1-h)*8,h,3);for(let i=0;i<5;i++)if(k<26)cloud(p,x-34-fxRand(i,k)*8,GY-4-fxRand(i,k+1)*16,3+fxRand(i,k+2)*4,.2,C.snow,i+k)}
      for(let i=0;i<9;i++){const u=k-28-i*1.2;if(u>=0&&u<9)cloud(p,XF-26+i*8,GY-46+fxRand(i,2)*20+u*u*.8,5-u*.25,u/10,C.snow,i)}
      puff(p,k-26,XF-32,GY,12,BC.snow,1);puff(p,k-32,XF-36,GY,13,BC.snow,2);puff(p,k-33,XF+34,GY,12,BC.snow,3);ring(p,k-26,XF-4,GY+2,20,64,BC.snow,.2,9);
      if(k>=41&&k<47)bits(p,(k-41)*1.4,XF+20,GY-50,16,BC.snow,{sp:4,seed:k>>1});
      if(k>=55&&k<65){hiss(p,k-55,XF+63+P.ox,15,-1.2,22,4,.34);for(const t of[56,60]){const u=k-t;if(u>=0&&u<6)for(let a=-62;a<8;a+=2.4){const q=rad(a);for(let w=0;w<2;w++)p(XF+63+Math.cos(q)*(16+u*4+w)*-1,16+Math.sin(q)*(16+u*4+w)*.8,w?'#ffe08a':'#ffffff')}}}
      for(const t of[56,60])chuff(p,k-t,XF+34,6,6,t)}
    if(mv==='idle'){const q=k%80;for(const t of[-6,2,10,18,62,70]){if(t===-6)continue;const h=top(at(mv,t));chuff(p,q-t,h[0],h[1]-2,t<30?4:3.4,t+9)}{const h=top(at(mv,74));chuff(p,q+6,h[0],h[1]-2,3.4,83)}
      // the sparrow
      const lip=XF+34;if(q>=17&&q<28){const u=(q-17)/11;bird(p,206-(206-lip)*u,-4+Math.sin(u*3.1)*20+u*14,q%2?'up':'down')}
      else if(q>=28&&q<54){const h=top(at(mv,q)),hop=[33,34,41,42,49].includes(q)?2:0;bird(p,h[0]+(q>36&&q<44?-1:1),h[1]+1-hop,'sit',q>36&&q<44)}
      else if(q>=54&&q<72){const u=q-54;chuff(p,u,lip,6,8,5,C.soot);const v=u<5?-Math.sin(u/5*1.6)*4:0;bird(p,lip+1+(u<6?0:(u-6)*7),(u<6?4+v:3+Math.sin(u)*2-(u-6)*.4),q%2?'up':'down',u>=6,1)}
      if(q>=40&&q<54&&q%3===0)for(const s of[-1,1])for(let d=0;d<3;d++)p(XF+26+s*(27+d),30+d*s*.4,'#ffffff')}
    if(mv==='plough'){
      for(let t=6;t<18;t+=3){const q=top(at(mv,t));chuff(p,k-t,q[0],q[1]-2,7,t)}for(let i=0;i<4;i++)puff(p,k-7-i*3,XF+60+at(mv,7+i*3).ox,GY,6,C.steam,i);
      if(k>=2&&k<8)for(const s of[0,1])hiss(p,k-2,XF+42+P.ox,GY-8,2.6+s*.5,16,s+2,.3);
      // far off to the right: a whistle, a trembling in the snow, a light
      if(k>=18&&k<27)for(const t of[18,22]){const u=k-t;if(u>=0&&u<7)for(let a=138;a<222;a+=1.6){if(u>4&&fxRand(Math.floor(a/7),t)<(u-4)*.25)continue;const q=rad(a);for(let w=0;w<2;w++)p(208+Math.cos(q)*(14+u*7+w),34+Math.sin(q)*(14+u*7+w),w?'#ffe08a':'#ffffff')}}
      if(k>=22&&k<37){const e=Math.min(1,(k-21)/9),src=k<34?206:XF+P.ox+24,y0=42;for(let y=8;y<GY+14;y++)for(let x=0;x<Math.min(200,src-8);x++){const d=src-x,h=6+d*.26,v=Math.abs(y-y0-d*.07)/h;if(v>1||d>220*e)continue;const n=((x&1)*2+(y&1)*3+((x>>1&1)^(y>>1&1))*.5)/4+.1,den=(1-v)*.62*e*(1-d/330);if(den>n*.9)p(x,y,y>GY?'#fff6d0':v<.35?'#fff0b8':'#ffd98a')}}
      if(k>=22&&k<36)for(let i=0;i<22;i++){const u=(k*1.3+i*2.1)%5;p(6+i*9,GY-1-u*(5-u)*.35*(k-20)*.16,'#ffffff')}
      if(k>=34&&k<44){const f=XF+P.ox-10;for(let i=0;i<9;i++)for(let q=0;q<34;q++)p(f+60+i*17+q,12+i*9,q<20?'#ffffff':'#c9d2ea');
        // the bow wave: snow thrown up and over on both sides of the keel
        for(let i=0;i<30;i++){const u=fxRand(i,k),v=fxRand(i,k+5),a=.15+u*2.7,R=22+v*26;cloud(p,f+10-Math.cos(a)*-R*.9-R*.5,GY+2-Math.sin(a)*R*(1.1-u*.3),9-v*5.5,.1,C.snow,i+k)}
        for(let i=0;i<10;i++){const a=2.2+i*.12,d=30+fxRand(i,k)*30;for(let q=0;q<9;q++)p(f+6+Math.cos(a)*(d+q),GY-Math.sin(a)*(d+q),q>4?'#ffffff':C.snow[1])}
        for(let i=0;i<26;i++)p(f-34+fxRand(i,k)*70,GY-8-fxRand(i,k+3)*70,'#ffffff')}
      for(let t=34;t<43;t++){const q=at(mv,t),h=XF+33+q.ox;if(k>=t)for(const e of[0,26])if(h+e>-20&&h+e<215)chuff(p,k-t,h+e,8+fxRand(t,e)*4,8,t+e)}
      // the track he leaves
      if(k>=36&&k<66){const e=k>52?(k-52)/14:0;for(let x=0;x<200;x++)if(x>XF+P.ox-30||k>38)for(const y of[GY+3,GY+4,GY+8,GY+9])if(fxRand(x,y)>e)p(x,y,y%5===3?'#8f93c8':'#b8b8e0')}
      star(p,k-37,HX+16,GY-24,20,BC.snow);bits(p,k-37,HX+10,GY-14,40,BC.snow,{sp:5,up:3.4,seed:6,life:15});puff(p,k-38,HX-14,GY,15,BC.snow,5);puff(p,k-38,HX+24,GY,15,BC.snow,6);puff(p,k-40,HX+60,GY,12,BC.snow,7);
      if(k>=52&&k<66){spark(p,k,XF+58+P.ox,1);spark(p,k,XF+82+P.ox,7)}for(let t=51;t<67;t+=4){const q=top(at(mv,t));chuff(p,k-t,q[0],q[1]-2,5,t)}for(let i=0;i<3;i++)puff(p,k-64-i,XF+30+i*18,GY,8,C.steam,i);puff(p,k-66,XF-14,GY,9,BC.snow,3)}
    if(mv==='cinders'){
      for(const t of[4,11,18,22])if(k>=t&&k<t+3)for(let i=0;i<10;i++)p(XF+92+fxRand(i,t)*8,46+fxRand(i,t+1)*14,C.hot[1+i%3]); // the firebox door, opening and shutting
      TOOTS.forEach((t,i)=>{const h=top(at(mv,t)),u=(k-t)/9,rest=[GY-7,GY-15,GY-24][i],rx=15+i*2,w=[2.6,2.8,3.4][i];chuff(p,k-t,h[0]+4,h[1]-2,4+i,t,C.soot);
        if(u>=0&&u<1){const X=h[0]-(h[0]-HX-3)*u,Y=Math.max(8,h[1]-1)+(rest-h[1]+4)*u*u;hoop(p,X,Y,8+(rx-8)*Math.min(1,u*1.6),w,i,k,C.smoke);for(let q=0;q<4;q++)p(X+8+q*4,Y-4-q*2+fxRand(q,k)*4,C.hot[1+q%3])}
        else if(u>=1&&k<TOOTS[2]+9+3){const s=k-t-9;hoop(p,HX+3,rest+(s===1?2:s===2?-1:0)+(k>=TOOTS[2]+9?2:0),rx+(s===1?2:0),w,i,k*.6,C.smoke,HX);puff(p,s,HX-12,rest+4,4,C.soot,i);puff(p,s,HX+20,rest+4,4,C.soot,i+3)}});
      const b=k-TOOTS[2]-9;star(p,b,HX+4,GY-22,20,C.hot);bits(p,b,HX+4,GY-18,40,C.hot,{sp:4.8,up:3.2,seed:3,life:15});ring(p,b,HX+4,GY+2,10,52,C.hot,.24,8);
      for(let i=0;i<9;i++){const u=(b-1-(i%3))/15;if(u>0&&u<1)cloud(p,HX+4+Math.cos(i*.7)*(8+u*24),GY-10-fxRand(i,2)*24-u*20,4+u*4,u*u,C.smoke,i)}
      for(let i=0;i<14;i++){const u=b-2-fxRand(i,1)*4;if(u>0){const X=HX-20+fxRand(i,2)*48,Y=GY-34+u*u*.3+u*2;if(Y<GY+1)p(X,Y,C.soot[0]),p(X+1,Y,C.soot[1]);else if(b<20)p(X,GY+1+i%4,'#6e6890')}}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){bits(p,k,XF+14,GY-46,16,BC.gold,{sp:3.4,seed:2});star(p,k,XF+8,GY-42,9,BC.gold);const h=top(at('hurt',2));chuff(p,k,h[0],h[1]-2,8,2,C.soot);hiss(p,k<7?k:99,XF+46,GY-10,2.8,k<7?18:0,3);
      if(mv==='stun'&&k>4&&k<22)for(let i=0;i<3;i++){const a=k*.35+i*2.09;glint(p,2,XF+34+Math.cos(a)*22,GY-84+Math.sin(a)*4,2)}}
    if(mv==='escape'){for(const[t,r]of[[7,5],[12,4],[19,2.6]]){const h=top(at(mv,t));chuff(p,k-t,h[0],h[1]-1,r,t,C.smoke)}
      if(k>=6&&k<24)hiss(p,3,XF+44,GY-8,2.7,Math.max(0,15-(k-6)*.8),k%3,.3);
      if(k>=26&&k<40)for(let i=0;i<2;i++)puff(p,(k+i*3)%7,P.car+16,GY,3,BC.snow,i+k%3);
      star(p,k-44,XF-12,GY-8,7,BC.gold);if(k>=45&&k<74)for(let i=0;i<3;i++){const t=45+i*2+Math.floor((k-45-i*2)/7)*7;if(t>=45)puff(p,k-t,at(mv,t).car-14,GY,5,BC.snow,i+t)}
      // the station-master's sweat, and a sleepy breath of steam
      if(k>=47&&k<72&&k%6<4){const X=P.car-2,Y=GY-38-(k%6);p(X,Y,'#a9d8ff');p(X,Y+1,'#57c1f0');p(X-5,Y+3,'#a9d8ff')}
      for(let i=0;i<3;i++){const u=((k*.05+i*.33)%1);if(k>50&&k<74)glyph(p,u<.5?'z':'Z',XF+36+P.ox+u*14,8-u*2-i,'#cfd2f0')}}
  };
}
