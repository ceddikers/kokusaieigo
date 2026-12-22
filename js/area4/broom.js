'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Cleaning-duty broom: the captain of cleaning time. A bamboo handle, a rag tied on as a headscarf, and an enormous straw
// moustache that is also its two legs. It cannot stand a single flake of snow on the ground, and it is snowing.
{
  const C={straw:['#7c4818','#bc7c2a','#e6b24a','#fbe296'],dark:'#4c2810',cane:['#55702c','#8caa42','#c2d46a','#f0f6b0'],rag:['#4a2c86','#7c50c8','#b494f0','#f4ecff'],cord:['#7c1a30','#c8323e','#f4705e','#ffb49c'],tin:['#3a4c74','#6a86b0','#a6c0dc','#eef7ff'],wood:['#6a3c1c','#a8682e','#d89a50','#f4cc8a']};
  // 11 wide: heavy brows and two eyes; the pupils look left at the student
  const EYES={open:['bbb.....bbb','bbbbb.bbbbb','wkkbb.wkkbb','wkkww.wkkww','.www...www.'],glare:['bbb.....bbb','bbbbb.bbbbb','.bbbb.bbbb.','wkkww.wkkww','...........'],down:['bbb.....bbb','bbbbb.bbbbb','wwwbb.wwwbb','wkkww.wkkww','.kk....kk..'],up:['bbb.....bbb','bkkbb.bkkbb','wkkww.wkkww','wwwww.wwwww','.www...www.'],
    shut:['...........','bbb.....bbb','bbbbb.bbbbb','...........','kkkkk.kkkkk'],wide:['.bbb...bbb.','...........','.www...www.','wwkww.wwkww','wwkww.wwkww','.www...www.'],hurt:['...........','kk.......kk','..kk...kk..','....k.k....','..kk...kk..','kk.......kk'],sad:['...bb.bb...','.bbb...bbb.','bb.......bb','wkkww.wwkkw','wkkww.wwkkw','.www...www.'],smug:['bbb.....bbb','bbbbb.bbbbb','...........','kkkkk.kkkkk','.kkk...kkk.']};
  const W=180,H=132,X=90,G=122,rnd=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)};
  const BASE={dx:0,rise:0,tilt:0,nod:0,sq:0,sw:0,lx:0,ly:0,rx:0,ry:0,splay:0,bald:0,bend:0,ha:0,flap:0,eyes:'open',pan:[-27,-20],pa:0,arm:1,spin:0,tag:0,jump:0};
  const PAN=(()=>{const S=pxSheet(48,48);S.limb([24,15],[24,5],3.8,3.4,C.wood,0);S.part([[24,6,C.wood[0]],[23,6,C.wood[0]]]);
    pxPoly(S,[[14,15],[34,15],[39,34],[9,34]],(x,y)=>{const u=(y-15)/19,l=14-u*5,r=34+u*5;if(y>32)return C.tin[3];if(y<16)return C.tin[3];if(x<l+3.4)return x<l+1.2?C.tin[3]:C.tin[2];if(x>r-3.4)return x>r-1.4?C.tin[0]:C.tin[1];if(y<20)return y>18.6?C.tin[0]:C.tin[2];if(x<l+4.4||x>r-4.6)return C.tin[0];
      const w=(x-24)/(1+u*.45);return Math.abs(w+(y-27)*.35-2)<1.7?C.tin[3]:Math.round(w+40)%4===0?C.tin[0]:y>28?C.tin[2]:C.tin[1]},1);return S})();
  function core(p){
    const{tilt,nod,sq,sw,lx,ly,rx,ry,splay,bald,bend,ha,flap,eyes,pan,pa,arm,tag,jump}=p,S=pxSheet(W,H),t=tilt*Math.PI/180,q=1-sq/40,wd=1+sq/50,R=(x,y)=>[X+x*wd*Math.cos(t)-y*q*Math.sin(t),G+x*wd*Math.sin(t)+y*q*Math.cos(t)-jump];
    // the legs, which are a moustache: strands of straw from the cord down and out, curling up at the ends
    const lobe=(sg,sx,up)=>{const px=[],n=bald>.6?9:27;for(let i=0;i<n;i++){const u=i/(n-1),r0=R(sg*(.5+u*9),-26+u*.6),sp=splay*(4+u*22),long=bald>.6?.24+rnd(i,3)*.12:1,k=rnd(i,sg+2);
        let ex=X+sg*(3+u*30+sp)*wd+sx*(.75+u*.35)+sw*(1+u*.12*-sg),ey=G-1-up-Math.pow(u,3)*11-k*2.4-splay*(6+u*26+k*5);const cx=X+(r0[0]-X)*.5+sg*(3+u*19+sp*.5)+sw*.32+sx*.25,cy=G-9-up*.7-splay*(4+u*18)+u*u*4;
        for(let j=0;j<=24;j++){const v=j/24*long,a=(1-v)*(1-v),b=2*v*(1-v),c=v*v,x=r0[0]*a+cx*b+ex*c,y=r0[1]*a+cy*b+ey*c,edge=u>.9,tone=v>.93?3:Math.max(0,Math.min(3,Math.round((sg<0?2.3:1.5)+(k-.5)*1.5-v*.9+(u>.72?.7:0)-(u<.16?1.3:0))));
          px.push([x,y,C.straw[tone]]);px.push([x+(sg<0?1:-1),y,C.straw[Math.max(0,tone-(edge?0:1))]]);if(v<.5)px.push([x,y+1,C.straw[Math.max(0,tone-1)]])}}
      return px};
    // the cane, the loop at its top and the duty tag
    const top=R(0,-49),a0=(tilt*.9+nod+ha)*Math.PI/180;let x=top[0],y=top[1],a=a0;const cane=[];for(let i=0;i<41;i++){a=a0+bend*(i/41)*Math.PI/180;x+=Math.sin(a);y-=Math.cos(a);cane.push([x,y,a,i])}
    const px=[];for(const[cx,cy,ca,i]of cane){const nx=Math.cos(ca),ny=Math.sin(ca),node=i%13===10;for(let w=-2;w<=2;w+=.5)px.push([cx+nx*w,cy+ny*w,node?C.cane[0]:i%13===11?C.cane[3]:C.cane[w<-1?3:w<.4?2:w<1.4?1:0]])}
    const e=cane[40],g=(tag+8)*Math.PI/180;S.limb([e[0],e[1]+2],[e[0]+5,e[1]+5],1,1,C.cord,0);const tx=e[0]+5+Math.sin(g)*3,ty=e[1]+5+Math.cos(g)*3;S.part(px,1);
    const T=pxSheet(24,24);for(let j=0;j<11;j++)for(let i=0;i<7;i++)if(!(j===0&&(i===0||i===6)))T.part([[9+i,4+j,j===1&&i===3?C.dark:(j===4||j===6||j===8)&&i>0&&i<6&&(i!==3||j===6)?'#5a3414':i===0?'#fff4cc':i>5?'#cfa866':'#f0d79c']]);
    const TT=pxSheet(24,24).lay(T,-tag,12,4).done();const tl=[];TT.forEach((r,j)=>r.forEach((c,i)=>c&&tl.push([tx-12+i,ty-4+j,c])));S.part(tl,0);
    // the far arm: a wisp of straw with its fist on its hip
    const arc=(A,B,Q,r)=>{const o=[];for(let j=0;j<=16;j++){const v=j/16;o.push([(1-v)**2*A[0]+2*v*(1-v)*B[0]+v*v*Q[0],(1-v)**2*A[1]+2*v*(1-v)*B[1]+v*v*Q[1],r+(v>.85?1:0),r+(v>.85?.8:0),C.straw,v*2])}S.blob(o,1)};
    if(arm&&bald<.6)arc(R(8,-29),R(28,-33),R(13,-17),2.2);
    S.part(lobe(1,rx,ry),1);S.part(lobe(-1,lx,ly),1);
    const P=[X+pan[0],G+pan[1]-jump];if(arm)arc(R(-10,-25),[(R(-10,-25)[0]+P[0])/2-2,R(-10,-25)[1]+4],[P[0]+3,P[1]-12],2.2);
    // the head: a bound bundle of straw with a rag round it
    const B=pxSheet(64,64),bx=32,by=44;pxPoly(B,[[bx-11,by],[bx-12,by-8],[bx-10,by-20],[bx+10,by-20],[bx+12,by-8],[bx+11,by]],(i,j)=>{const u=(i-bx+12)/24,l=Math.floor(i+Math.sin(j*.2+i)*.6);return C.straw[Math.max(0,Math.min(3,Math.round(3.1-u*2.7-(l%3===0?.8:0)+(l%5===0?.6:0))))]},1);
    for(const[yy,w]of[[by-1,11.6],[by+1,11]])for(let i=-w;i<=w;i++)B.part([[bx+i,yy,C.cord[i<-5?2:i<5?1:0]],[bx+i,yy+1,C.cord[(Math.round(i)+20)%3===0?0:1]]]);
    // the rag: purple checks, knotted at the back with two loose ends
    const kx=bx+11,ky=by-21;for(const[d,l]of[[-16,11],[20,10]]){const z=(d+flap)*Math.PI/180,o=[];for(let j=0;j<=8;j++){const v=j/8;o.push([kx+Math.cos(z)*l*v,ky+Math.sin(z)*l*v+Math.sin(v*3+flap*.1)*1.4,1.4+v*1.9,1.2+v*1.4,C.rag,v])}B.blob(o,1)}
    pxPoly(B,[[bx-12,by-17],[bx-12,by-21],[bx-7,by-26],[bx+5,by-27],[bx+11,by-23],[bx+13,by-18],[bx+6,by-17],[bx-4,by-15]],(i,j)=>{const A=((i-bx+40)>>1)%2,D=((j+40)>>1)%2,s=i>bx+7?1:0;return C.rag[Math.max(0,(A&&D?1:A||D?2:3)-s)]},1);
    B.blob([[kx,ky,2.6,2.4,C.rag]],1);
    const F=EYES[eyes]||EYES.open;B.map(F,{b:C.dark,w:'#ffffff',k:'#1a0e1c'},bx-9,by-14);
    B.blob([[bx-3.5,by-4.6,3.2,2.8,C.cord]],1); // the knot of the cord makes a red nose
    const m=R(0,-26);const HH=pxSheet(64,64).lay(B,tilt+nod,bx,by).done(),hl=[];HH.forEach((r,j)=>r.forEach((c,i)=>c&&hl.push([m[0]-bx+i,m[1]-by+j,c])));S.part(hl,0);
    // the dustpan, held like a shield
    if(arm){const N=pxSheet(48,48).lay(PAN,pa,24,24).done(),nl=[];N.forEach((r,j)=>r.forEach((c,i)=>c&&nl.push([P[0]-24+i,P[1]-24+j,c])));S.part(nl,0)}
    return S;
  }
  function draw(q){const p={...BASE,...q},S=core(p);return p.spin?pxSheet(W,H).lay(S,p.spin,X,G-46).done():S.done()}
  // one stroke, walking left: lean back, then push, the whole moustache going forward in one swing
  const stroke=(from,to)=>[[k=>({dx:from,sw:17,tilt:9,ha:7,tag:14,pan:[-25,-31],pa:8,flap:-10,eyes:'open'}),4,4],[(k,u)=>({dx:from+(to-from)*u,sw:17-41*u,tilt:9-20*u,ha:7-14*u,tag:14-34*u,pan:[-26,-32],pa:6,flap:20*u,eyes:'glare',ly:k%4<2?3:0,ry:k%4<2?0:3}),7]];
  const HURT={splay:1,jump:7,dx:8,tilt:11,ha:9,eyes:'hurt',pan:[-35,-37],pa:-38,flap:-24,tag:-30};
  const hit=n=>tween(BASE,[[HURT,2,1],[k=>({...HURT,jump:n>9?0:3,dx:n>9?5:9,splay:.8,tilt:9+wob(k,1),pan:[-35,-32+wob(k,2)],pa:-24+wob(k,12),tag:wob(k,16)}),n,2],[{dx:4,splay:.3,tilt:-4,eyes:'wide',pan:[-31,-24],pa:10,ha:-6},3,2],[{dx:1,sq:3,eyes:'glare'},2,2]]);
  // upside down with its cane in the snow at `at`, leaning th degrees
  const pole=(at,th,o)=>{const t=th*Math.PI/180;return{dx:at+46*Math.sin(t),rise:46*Math.cos(t)-44,spin:180+th,bald:1,arm:0,eyes:'wide',flap:20,...o}};
  const SHY={bald:1,jump:-9,eyes:'sad',pan:[5,-19],pa:0},SAT={bald:1,jump:-17,pan:[-29,-34]};
  const M=MONSTERS.broom={draw,w:W,h:H,x:X,g:G,land:22,gone:62,moves:{
    // sweeps the whole path in front of itself as it comes, scoops up the heap, and throws it over its shoulder
    arrive:tween(BASE,[[{dx:84},1],...stroke(84,56),...stroke(56,28),...stroke(28,0),[{pan:[-43,-8],pa:-14,tilt:-12,sw:-6,eyes:'down',ha:-6},4,3],[{pan:[-14,-52],pa:74,tilt:10,sw:8,ha:10,eyes:'smug',arm:1,flap:-20},4,2],[{pan:[-24,-30],pa:10,eyes:'smug',tag:14},3,2],[{},3,2]]),
    // a flake comes down. It glares, sweeps it off, is very pleased; and another flake comes down
    idle:tween(BASE,[[k=>({sq:Math.sin(k*.5)*1.4,tag:Math.sin(k*.45)*9,eyes:k<7?'open':'up',flap:Math.sin(k*.6)*8}),13,3],[{eyes:'down',nod:-5,tilt:-3,sq:2},7,3],
      ...[0,1].flatMap(()=>[[(k,u)=>({sw:-18+30*u,tilt:-3,nod:-4,eyes:'glare',pan:[-25,-31],pa:6,tag:-14+26*u,ry:2*u}),5,5],[(k,u)=>({sw:12-30*u,tilt:-3,nod:-4,eyes:'glare',pan:[-25,-31],pa:6,tag:12-26*u,ly:2*u,flap:12*u}),4]]),[(k,u)=>({eyes:'shut',tilt:-3,nod:-4,sw:-18+18*u,pan:[-25-2*u,-31+11*u],pa:6-6*u,tag:-10}),3],[(k,u)=>({eyes:'shut',tilt:-3+3*u,nod:-4+4*u,tag:-6}),2],[{eyes:'smug',sq:-2,nod:4,tag:8},8,4],[{eyes:'up',nod:3},5,2],[{eyes:'down',nod:-5,tilt:-3,sq:2},4,3],[k=>({eyes:'glare',nod:-5+wob(k,.8),tilt:-3,sq:3,tag:wob(k,7)}),9,2],[{eyes:'shut',sq:4,nod:3},7,4],[{},5,5]]),
    // winds right back, then one enormous sweep: a breaker of snow, dust and everything anyone ever dropped in class
    attack:tween(BASE,[[k=>({dx:7,sw:28,tilt:17,ha:16,pan:[-14,-36],pa:22,eyes:'glare',tag:30+wob(k,5),flap:-20,sq:3+wob(k,.6),ly:3}),9,5],[{dx:-13,sw:-34,tilt:-20,ha:-16,bend:-22,pan:[-33,-44],pa:-18,eyes:'glare',tag:-50,flap:36},2,2,'in'],[k=>({dx:-13,sw:-31+k*.8,tilt:-19,ha:-11,pan:[-33,-42],pa:-14,eyes:'glare',tag:-30+k*5,flap:30-k*2}),10,2],
      [{dx:-6,sw:12,tilt:4,ha:4,pan:[-27,-30],eyes:'glare',tag:20},5,4],[{dx:-3,sw:-12,tilt:-4,ha:-3,pan:[-27,-30],eyes:'smug',tag:-10},4,3],[{eyes:'smug',sq:-2,nod:4,tag:8},7,3],[{},4,3]]),
    hurt:hit(4),stun:hit(18),
    // every straw stands on end, and falls out. It covers itself with the dustpan, shuffles off, and leaves by pole vault
    escape:[...tween(BASE,[[HURT,3,1],[k=>({dx:8,splay:.12+k*.05,sq:3,eyes:'shut',tilt:wob(k,1.4),tag:wob(k,14),pan:[-29,-21],pa:wob(k,5)}),6,2],[{...SAT,dx:8,jump:0,eyes:'wide',pan:[-32,-36],pa:-20,flap:-30},2,1],[{...SAT,dx:8,eyes:'wide',pa:-8,sq:4},7,3,'in'],[{...SAT,dx:8,eyes:'down',nod:-9},5,2],[{...SHY,dx:8,sq:-3,eyes:'wide',flap:-24},3,1],[{...SHY,dx:8},5,2]]),
      ...Array.from({length:10},(_,i)=>[{...BASE,...SHY,flip:1,dx:8-i*.4,rise:Math.abs(Math.sin((i+1)*.63))*6,tilt:wob(i>>1,4),tag:wob(i>>2,16),flap:wob(i>>1,14)},1]),
      ...Array.from({length:5},(_,i)=>{const u=(i+1)/5,q=pole(4,-46,{});return[{...BASE,...q,jump:0,dx:4+(q.dx-4)*u,rise:-17*(1-u)+q.rise*u+Math.sin(u*3.14)*26,spin:(180-46)*u,flap:30},1]}),
      ...[-46,-42,-34,-22,-7,9,25].map((th,i)=>[{...BASE,...pole(4,th,{bend:[20,48,62,54,34,12,-14][i]})},1]),...Array.from({length:11},(_,i)=>[{...BASE,...pole(4,25,{bend:wob(i,10)}),dx:23+(i+1)*8.4,rise:-2+(i+1)*9.6-(i+1)*(i+1)*.12,spin:205+i*17,flap:wob(i,20)},1]),[{...BASE,dx:200,rise:140,bald:1,arm:0},3]]},
    fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,S=FX_C.snow;
      const flake=(X,Y)=>{for(const[i,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[2,2],[-2,2],[2,-2],[-2,-2],[3,0],[-3,0],[0,3],[0,-3]])p(X+i,Y+j,'#ffffff');for(const[i,j]of[[1,1],[-1,1],[1,-1],[-1,-1]])p(X+i,Y+j,'#a6d4ff')};
      const heap=(X,w,h,sh=0)=>{for(let i=-w;i<=w;i++){const t=h*Math.sqrt(Math.max(0,1-(i/w)**2))*(.93+.07*Math.sin(i*.55+(sh>>1)));for(let j=0;j<=t;j++)p(X+i,G+1-j,j>t-1.6?'#ffffff':i>w*.35?S[1]:j<t*.4?S[1]:S[2])}};
      const pencil=(X,Y,a)=>{const c=Math.cos(a),z=Math.sin(a);for(let i=-7;i<=7;i++)for(const j of[-1,0,1])p(X+i*c-j*z,Y+i*z+j*c,i<-5?'#ff8a9e':i===-5?'#c4d2ea':i>6?'#2a2030':i>4?'#f6e4c0':['#fff0a0','#ffc83c','#e08a1c'][j+1])};
      const ball=(X,Y,r=4)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+1)p(X+i,Y+j,(i*3+j*5+40)%7===0?'#9aa8c8':i+j<-1?'#ffffff':i+j<3?'#e4eaf6':'#b4c0dc')};
      const leaf=(X,Y,a)=>{for(let i=-4;i<=4;i++){const w=2.3*Math.cos(i*.36);for(let j=-w;j<=w;j+=.7)p(X+i*Math.cos(a)-j*Math.sin(a),Y+i*Math.sin(a)+j*Math.cos(a),Math.abs(j)<.5?'#8a3a14':j<0?'#f49a44':'#cc5c1c')}};
      // straw lying about where it fell
      const straws=(X,n,s,fade)=>{for(let i=0;i<n;i++){const a=fxRand(i,21)*6.28,t0=6+fxRand(i,22)*8,t=Math.min(1,s/t0),far=(fxRand(i,23)-.5)*2,X1=X+far*(8+30*t),Y1=G+1-fxRand(i,24)*(6-Math.abs(far)*5)-(1-t)*18-Math.sin(t*3.14)*(8+fxRand(i,25)*16),r=t<1?a+s*.35:fxRand(i,26)*.5-.25;if(fade&&(i+s)%3<fade)continue;for(let j=-5;j<=5;j++)for(let w=0;w<2;w++)p(X1+j*Math.cos(r)-w*Math.sin(r)*.9,Math.min(G+3,Y1+j*Math.sin(r)*.8+w*Math.abs(Math.cos(r))),C.straw[Math.max(0,(j>2?3:1+i%2)-w)])}};
      if(mv==='arrive'){const n=Math.min(k,M.moves.arrive.length-1),q=M.moves.arrive[n][0];const at=[5,16,27].reduce((v,t,i)=>k>=t?84-28*i-28*Math.min(1,(k-t)/6):v,84);
        if(k<36){const g=Math.min(1,(k+6)/34);heap(x+at-52,9+g*10,5+g*10,k);if(k%11>4)for(let i=0;i<5;i++){const u=(k*.21+i*.2)%1;p(x+at-60-u*12-i*2,G-6-Math.sin(u*3)*12,'#ffffff');p(x+at-34+i*7,G-1-(k+i)%3,'#ffffff')}for(let i=0;i<3;i++)puff(p,k-9-i*11,x+at-62,G,6,S,i)}
        else if(k<41)heap(x-52,19*(1-(k-35)/7),15*(1-(k-35)/7),k); // into the pan it goes, and out over its shoulder
        for(let i=0;i<26;i++){const s=k-37-fxRand(i,2)*3;if(s<0||s>15)continue;const X1=x-20+s*(5+fxRand(i,3)*5),Y=G-62-s*(3.4+fxRand(i,4)*1.6)+s*s*.44;if(Y<G)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])p(X1+a,Y+b,S[a+b?2:3])}puff(p,k-37,x-16,G-58,9,S,3);glint(p,k-45,x-34,G-26,5)}
      if(mv==='idle'){if(k<13)flake(x-49+Math.sin(k*.5)*3,G-62+k*4.8);else if(k<24)flake(x-49,G-1);puff(p,k-24,x-52,G,6);puff(p,k-32,x-58,G,5,S,3);if(k>=24&&k<32)flake(x-49-(k-23)*7,G-2-Math.sin((k-23)*.36)*13);
        glint(p,k-38,x-34,G-26,5);if(k>=37&&k<48)flake(x-49+Math.sin(k*.5)*3,G-54+(k-37)*4.8);else if(k>=48&&(k<68||k%2))flake(x-49,G-1);
        if(k>=54&&k<62)for(const s of[-1,1])for(let i=0;i<5;i++)p(x+s*(16+i%2+(k-54)),G-52-i-(k-54),i%2||k<59?'#ffffff':null)}
      if(mv==='attack'){puff(p,k-9,x-22,G,9);puff(p,k-9,x+18,G,8,S,3);
        // the stroke itself, in the air
        if(k>=9&&k<14)for(let i=0;i<34;i++){const a=.25+i*.075,q=k-9;if(q>1&&i<(q-1)*11)continue;for(let r=0;r<4-q*.6;r++)p(x-6+Math.cos(a)*(40+r),G-14+Math.sin(a)*(17+r*.5)-0,r<1?'#ffffff':'#b8d8ff')}
        if(k>=10&&k<23){const u=(k-10)/12,F=x-44+(H+42-x+44)*u,h=8+25*Math.min(1,u*1.7),w=20+h*.5,cy=h*.46,cr=h*.33;
          for(let i=-10;i<=w*1.7;i++){const topY=i<6?h*Math.sqrt(Math.max(0,1-((6-i)/16)**2)):h*Math.exp(-(((i-6)/w)**2))*(.94+.06*Math.sin(i*.9+k*1.4));for(let y=0;y<=topY;y++){const d=Math.hypot(i+2,y-cy);if(d<cr&&i<cr*.75||y<cy&&i< -4&&d<cr*1.7)continue;const ring1=d<cr+2.2,edge=y>topY-2.2,in0=topY-y,st=i>-6&&(Math.abs(in0-6-Math.sin(i*.35+k)*1.1)<.7||Math.abs(in0-13-Math.sin(i*.28+k*.8)*1.5)<.7)&&(i+k*3)%13>3;p(F+i,G+1-y,edge?'#ffffff':ring1?S[1]:st?'#c0a48c':fxRand(i+90,y+3)>.955?'#8a6a50':in0<5?S[3]:in0<14?S[2]:S[1])}}
          for(let i=0;i<9;i++){const v=(k*.23+i*.11)%1;p(F-9+fxRand(i,8)*26+v*6,G-h-v*9+4,'#ffffff');if(i%2)p(F-8+fxRand(i,8)*26+v*6,G-h-v*9+4,'#c4d8f3')}
          pencil(F+12+Math.cos(k*.8)*3,G-h*.72,k*.75);ball(F+25,G-h*.42+Math.sin(k)*2);leaf(F+2,G-h-3+Math.sin(k*.9)*2,k*.6);if(u>.25)ball(F-1,G-h*.5+1,3)
          for(let i=0;i<4;i++)puff(p,k-11-i*3,x-52-i*24,G,6,S,i)}
        const X1=H+43;star(p,k-22,X1-6,G-18,13,FX_C.gold);puff(p,k-22,X1-10,G-6,14);puff(p,k-22,X1+6,G-14,12,S,3);puff(p,k-23,X1-18,G,10,S,5);bits(p,k-22,X1,G-14,30,['#ffffff',S[2],'#cdb49c'],{sp:4.4,up:2.4,seed:4});
        const s=k-22;if(s>=0&&s<20&&(s<16||k%2)){const t=Math.min(s,9),y=v=>Math.min(G-1,G-26-v*t+.5*t*t);pencil(X1+6+t*3.4,y(3.2),s<9?s*.9:.12);ball(X1+2+t*2.2+Math.max(0,Math.min(5,s-9)),y(2)-2);leaf(X1-6+Math.sin(s*.5)*7,Math.min(G,G-42+s*2.3),Math.sin(s*.5)*.8)}
        glint(p,k-34,x-34,G-26,5)}
      if(mv==='hurt'||mv==='stun'){star(p,k-1,x-30,G-34,8,FX_C.gold);for(let i=0;i<12;i++){const s=k-fxRand(i,31)*2;if(s<0||s>14)continue;const a=fxRand(i,32)*6.28,X1=x+(fxRand(i,33)-.5)*30+Math.cos(a)*s*3.2,Y=Math.min(G+1,G-20-s*(2+fxRand(i,34)*2)+s*s*.34);if(s<11||i%2)for(let j=-3;j<=3;j++)p(X1+j*Math.cos(a+s*.5),Y+j*Math.sin(a+s*.5),C.straw[j>1?3:2])}
        if(k<4||mv==='stun'&&k<20&&k%6<2)for(let i=0;i<3;i++)for(let j=0;j<4;j++){const a=-2.5+i*.5;p(x-35+Math.cos(a)*(16+j),G-36+Math.sin(a)*(16+j),'#ffffff')}}
      if(mv==='escape'){const s=k-9;puff(p,s,x+8-16,G-10,14,['#7c4818','#bc7c2a','#e6b24a','#fbe296']);puff(p,s,x+8+16,G-10,14,['#7c4818','#bc7c2a','#e6b24a','#fbe296'],4);puff(p,s-1,x+8,G-4,15,S,2);if(s>=0&&k<66)straws(x+8,30,s,k>58?1+(k-58>>2):0);
        if(k>=24&&k<40){const X1=k<31?x+4:x+9;for(const i of[-6,-5,-4,5,6,7])p(X1+i-3,G-27,i%2?'#ff8a7a':'#ffb0a0')}
        for(const i of[0,1,2])puff(p,k-35-i*5,x+2,G,4,S,i);
        const c=k-41;if(c>=0&&c<21&&(c<16||k%2)){const N=pxSheet(48,48).lay(PAN,c<7?-c*51:(c<12?wob(c,12-c):0),24,24).done(),Y=Math.min(G-10,G-14-c*4.6+c*c*.72),X1=x+8-Math.min(c,8)*4.4;N.forEach((r,j)=>r.forEach((q,i)=>q&&p(X1-24+i,Y-24+j,q)));ring(p,c-7,X1,G+1,8,22,S,.25,6)}
        puff(p,k-46,x+4,G,7);puff(p,k-53,x+6,G,8,S,2);if(k>53&&k<64)for(let i=0;i<4;i++)for(let j=0;j<5;j++)if((j+k)%2)p(x+16+(k-54)*8+i*3-j*5,G-52-(k-54)*8+i*6+j*5,'#ffffff')}
    }};
  if(typeof module!=='undefined')module.exports={};
}
