'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')require('./fight-art.js');
// Passives: things that can go off by themselves when the student's character lands a hit.
// The small ones are drawn on top of the fight and never stop the character. The big moves take over the whole stage. k = time since the hit, in 1/20 s. tier = 1, 2 or 3 (levels 1, 5 and 15).
// hits = when each blow lands, so the game can show the numbers and the monster's flinch at the right moment.
// fall = when a beaten monster may run off, if that is later than the last blow. thumb = [moment, x, y] of the picture in the shop.
const PASSIVES=(()=>{
  const R=fxRand,ICE=['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'],VIO=['#4a2a8a','#8a5cf0','#ffe27a','#ffffff'],PINK=['#b8467c','#f08fb5','#ffc6da','#fff3f8'],GOLD=['#b5651d','#ffb52e','#ffe27a','#ffffff'];
  const ease=u=>1-(1-u)**3,clamp=u=>Math.max(0,Math.min(1,u));

  // 1. Snow echo: frozen copies of the student dash out and cut again
  const ICEMAP={};const frozen=c=>ICEMAP[c]||(ICEMAP[c]=(()=>{const l=[1,3,5].reduce((a,i,q)=>a+parseInt(c.slice(i,i+2),16)*[.3,.59,.11][q],0);return l<45?'#1c4f9a':l<90?'#2f7fd0':l<145?'#57b4f0':l<205?'#a6e0ff':'#ffffff'})());
  const WIND={body:[-3,2],hand:[9,20],blade:-150,behind:true,near:[-3,0],far:[1,0],farHand:[22,24],cape:3,face:'shout'},CUT={body:[7,2],hand:[24,24],blade:20,near:[-3,0],far:[9,0],farHand:[11,25],cape:6,face:'shout'},AIR={body:[0,0],hand:[17,12],blade:-115,behind:true,near:[-3,-3],far:[4,-5],farHand:[17,14],cape:5,face:'shout'};
  const COPY=[{x:60,y:0,f:0},{x:66,y:30,f:0},{x:88,y:0,f:1}];
  const echo={len:30,hits:t=>[6,10,14].slice(0,t),fx(T,k){
    for(let i=0;i<T.tier;i++){const q=k-i*4,C=COPY[i];if(q<0||q>17)continue;
      const air=i===1,go=clamp((q-2)/3),x=q<2?(C.f?112:8):C.f?112-24*ease(go):8+(C.x-8)*ease(go),y=air?C.y*(q<6?Math.sin(go*1.57)*(q<5?1:.45):0):0;
      const pose=q<6?(air?AIR:WIND):CUT,fade=q<2?.45:q<10?0:(q-9)/8,up=Math.max(0,q-10);
      heroPixels(T.look,pose).forEach((row,j)=>row.forEach((c,a)=>{if(!c)return;const n=R(a*7+j*131,3+i);if(n<fade)return;const X=C.f?x+71-a:x+a,Y=T.ST_G-52-y+j-(fade>.2&&n<fade+.35?up*1.5:0);T.p(X+(n<fade+.35?up*.6*(n-.3):0),Y,frozen(c))}));
      if(q>=2&&q<6&&!C.f)for(let l=0;l<5;l++)for(let d=0;d<16;d++)T.p(x-4-d-l*3,T.ST_G-12-y-l*8,ICE[d<5?3:d<10?2:1]);
      if(q>=6&&q<12){const k2=q-5,flip=C.f?-1:1,cx=T.mx-flip*26,cy=T.ST_G-22-(air?8:0);const p=(X,Y,c)=>T.p(C.f?2*T.mx-X:X,Y,c);T.slash(p,k2-1,{x:T.mx-26,y:cy,r:31+i*2,w:11,from:air?-130:-105,to:air?75:55,c:ICE,sweep:1,life:6})}
      T.star(T.p,q-6,T.mx-(C.f?-6:6),T.ST_G-24-i*5,12,ICE,i*.7);T.bits(T.p,q-6,T.mx,T.ST_G-24,14,ICE,{sp:3.4,seed:40+i*9});
    }}};

  // 2. Icicle rain: frost spreads along the sky, icicles grow from it, tremble, and drop one by one
  const icicle=(p,x,y,h,w)=>{for(let j=0;j<h;j++){const b=w/2*(1-j/h)**1.15*(j<2?.7:1)+.25+(j%7===3&&j<h*.7?.7:0);for(let d=-Math.ceil(b)-1;d<=b+1;d++){const e=Math.abs(d)>b;if(e&&Math.abs(d)>b+1)continue;p(x+d,y+j,e?'#1c4f8f':d<-b*.3?'#ffffff':d<b*.3?'#a6e8ff':'#57c1f0')}}};
  const rain={len:48,n:t=>[3,5,8][t-1],at(i,n){const o=[...Array(n).keys()].sort((a,b)=>R(a,n)-R(b,n)).indexOf(i);return 13+o*(n>5?1.7:2.4)},hits(t){const n=this.n(t);return[...Array(n).keys()].map(i=>Math.round(this.at(i,n)+3)).sort((a,b)=>a-b)},
    fx(T,k){const n=rain.n(T.tier),W=n*5.5+8,top=20;
      if(k<34)for(let x=-W;x<=W;x++){if(Math.abs(x)>W*clamp(k/6))continue;const h=2+Math.round(2.4*Math.sin(x*.9)+1.5*R(Math.round(x)+60,2)),gone=k>24?(k-24)/9:0;if(R(Math.round(x)+60,9)<gone)continue;const lump=Math.round((2.6+1.9*Math.sin(x*.31+1)+1.2*Math.sin(x*.77))*Math.min(1,(W-Math.abs(x))/7));for(let j=-lump-1;j<=h;j++)T.p(T.mx+x,top+j,j<-lump?'#57c1f0':j<1-lump*.3?'#ffffff':j<1?'#d4f3ff':j<h?'#a6e8ff':'#57c1f0')}
      if(k<10)for(let i=0;i<10;i++)T.glint(T.p,k-i*.7,T.mx-W+R(i,5)*W*2,top+R(i,6)*8,2,ICE);
      for(let i=0;i<n;i++){const x=T.mx+(i-(n-1)/2)*(n>5?8.5:11)+R(i,14)*3-1.5,d=rain.at(i,n),H=18+R(i,15)*10+T.tier*2,w=6+T.tier*.6,g=k-3-i*.5;if(g<0)continue;
        const land=T.ST_G-26+R(i,16)*18;
        if(k<d){const h=H*Math.min(1,g/6);icicle(T.p,x+(k>d-4?(Math.floor(k)%2?1:-1):0),top+2,h,w*Math.min(1,g/4))}
        else{const u=k-d;if(u<3){const y=top+2+(land-top-H+6)*(u/3)**1.6;for(let j=1;j<14;j+=2)T.p(x,y-j,'#d4f3ff');icicle(T.p,x,y,H,w)}
          else{T.star(T.p,u-3,x,land,T.tier>2?12:9,ICE,i);T.bits(T.p,u-3,x,land,12,ICE,{sp:3,up:2.6,seed:50+i*7,life:13})}}}
      if(T.tier>2)for(const[d,h,l]of[[-24,13,-.35],[-10,9,-.1],[12,11,.15],[27,14,.4]])T.crystal(T.p,k-26,T.mx+d,h,l,7,R(h,3)*3,15)}};

  // 3. Thunder cloud: a storm gathers over the monster, rumbles, then strikes. Bolts are far apart, so nothing strobes
  const bolt=(T,k,x0,y0,x1,y1,s,w)=>{if(k<0||k>6)return;const N=9,P=[];for(let i=0;i<=N;i++)P.push([x0+(x1-x0)*i/N+(i&&i<N?(R(i,s)-.5)*17:0),y0+(y1-y0)*i/N]);
    const seg=(a,b,w,thin)=>{const L=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*1.6);for(let i=0;i<=L;i++){const X=a[0]+(b[0]-a[0])*i/L,Y=a[1]+(b[1]-a[1])*i/L;for(let d=-w-1;d<=w+1;d++){const e=Math.abs(d);T.p(X+d,Y,e>w?(thin?null:VIO[1]):e>w*.45?VIO[2]:VIO[3])}}};
    const th=k<2?w:k<4?w*.5:0;if(k>=4){for(let i=0;i<N;i++)if(R(i,s+k)>.45)seg(P[i],P[i+1],0,1);return}
    for(const i of[3,5])if(k<3){const a=P[i],d=i%2?1:-1,b=[a[0]+d*(9+R(i,s+3)*8),a[1]+9],c=[b[0]+d*4,b[1]+10];seg(a,b,w*.3);seg(b,c,0)}
    for(let i=0;i<N;i++)seg(P[i],P[i+1],th)};
  const CLOUD=['#2a2350','#40387a','#5f57a6','#9a94dc'];
  const thunder={len:50,hits:t=>[14,22,30].slice(0,t),fx(T,k){
    const H=thunder.hits(T.tier),end=H[H.length-1]+7,grow=ease(clamp(k/9)),gone=clamp((k-end)/8),lit=H.some(h=>k>=h-1&&k<h+2),y=21;
    if(gone<1){const L=[[0,0,13],[-17,3,10],[16,3,11],[-30,6,6],[30,6,7],[-8,-6,10],[9,-6,9],[-22,-2,7]].slice(0,5+T.tier);const inC=(X,Y)=>L.some(([a,b,r])=>{const q=r*grow*(1+Math.sin(k*.35+a)*.04);return Math.hypot(X-a*grow-T.mx,(Y-b-y)*1.25)<q});
      for(let Y=2;Y<44;Y++)for(let X=T.mx-46;X<T.ST_W;X++){if(!inC(X,Y)||R(X*3+Y*89,21)<gone*1.2)continue;const up=!inC(X,Y-2),u2=!inC(X-2,Y-5),low=!inC(X,Y+4),q=up?3:u2?2:low?0:1;T.p(X,Y,lit?['#8a7be0','#b9aefc','#dcd6ff','#ffffff'][q]:CLOUD[q])}}
    if(k>4&&k<H[0]-1&&k%4<2)for(let i=0;i<5;i++)T.p(T.mx-16+R(Math.floor(k/4),i+2)*32+i,y+2+(i%2)*2,VIO[2]); // it rumbles first
    H.forEach((h,i)=>{const b=k-h,x=T.mx+[0,-11,7][i],w=1.6+T.tier*.5+(i===T.tier-1?.8:0);bolt(T,b,T.mx+[0,-14,12][i],y+8,x,T.ST_G-8,61+i*5,w);
      T.ring(T.p,b,x,T.ST_G+1,5,30+i*8,VIO,.3,8);T.star(T.p,b,x,T.ST_G-18,15+i*2,VIO,i);T.bits(T.p,b,x,T.ST_G-14,20,VIO,{sp:4.2,up:3.2,seed:70+i*6,life:13});
      if(b>=2&&b<14)for(let q=0;q<3;q++){const a=R(Math.floor(b/2)+q*5,i+30)*6.28,r=11+R(q,Math.floor(b/2))*7;for(let z=0;z<6;z++)T.p(T.mx+Math.cos(a+z*.16)*r+(z%2),T.ST_G-20+Math.sin(a+z*.16)*r*1.1,z%3?VIO[2]:VIO[3])}}) // static crawls over the monster
  }};

  // 4. Lucky cat: a beckoning cat pops out of the snow, waves gold in, and sinks again
  const CAT=['...oo..........oo.......','..owwo........owwo......','..owpwo......owpwo......','..owppwooooooowppwo.....','..owwwwwwwwwwwwwwwo.....','.owwwwwwwwwwwwwwwwwo....','.owwkkwwwwwwwwkkwwwo....','.owkwwkwwwwwwkwwkwwo....','.owwwwwwwwppwwwwwwwo....','.opPwwwwkwkkwkwwwPpo....','.owwwwwwwkwwkwwwwwwo....','..owwwwwwwwwwwwwwwo.....','...orrrrrrrrrrrrro......','..orRRRRRYyRRRRRRro.....','..owwwwwYyyYwwwwwwo.....','.owwwwwwwyyywwwwwwwo....','.owwwwoooooooowwwwwo....','.owwwoYYyyyyyyowwwWo....','owwwwoYyykkyyyowwwWWo...','owwwwoYykyykyyowwwWWo...','owwwwoYyykkyyyowwwWWo...','owwwwoYyyyyyyyowwwWWo...','owwwwwoooooooowwwwWWo...','owwooowwwwwwwwwooowWo...','.ooWwwoWWWWWWoWwwWoo....','..oooooooooooooooo......'];
  const PAW=[['..oooo..','.owwwwo.','owpwpwwo','owwwwwwo','owwppwwo','.owwwwo.','..owwwo.','..owwWo.','..owwWo.','..owwWo.','..owwWo.','.owwwWo.','.owwwWo.','owwwwWo.','wwwwwWo.','wwwwWo..','wwwwo...'],['........','........','........','........','.ooooo..','owwwwwo.','owpwpwwo','owwwwwwo','owwppwwo','.owwwwWo','..owwwWo','..owwwWo','.owwwwWo','owwwwWo.','wwwwwWo.','wwwwWo..','wwwwo...']];
  const cat={len:56,hits:()=>[10],coins:t=>[8,15,26][t-1],fx(T,k){
    const X=80,up=k<6?[6,18,30,29,25,26][k]:k<40?26:Math.max(0,26-(k-40)*5),K=T.tier>2?{o:'#6b3a10',w:'#ffd75e',W:'#eca62c',p:'#ff9a5e',P:'#ffb37a',k:'#4a2410',r:'#8f1f38',R:'#e4405a',y:'#fff0b0',Y:'#ffffff'}:{o:'#4a3550',w:'#ffffff',W:'#d9d3e6',p:'#ff9fb8',P:'#ffc6da',k:'#2b2233',r:'#8f1f38',R:'#e4405a',y:'#f5ac2c',Y:'#ffe27a'};
    if(up>0){const sway=0,q=Math.floor(k/5)%2,clip=(x,y,c)=>{if(y<=T.ST_G+3)T.p(x,y,c)};T.draw(clip,CAT,K,X,T.ST_G+4-up);const P=PAW[k>7&&k<38?q:0];T.draw(clip,P,K,X+17,T.ST_G+4-up+1)}
    T.puff(T.p,k,X+10,T.ST_G+2,8);T.puff(T.p,k-42,X+10,T.ST_G+2,7,undefined,4);
    const n=cat.coins(T.tier);for(let i=0;i<n;i++){const b=k-9-i*(22/n);if(b<0||b>15)continue;const u=b/15,e=u*u*(3-2*u),x0=T.mx-6+R(i,31)*16,y0=T.ST_G-14-R(i,32)*20,x1=T.HERO_AT+33,y1=T.ST_G-18,x=x0+(x1-x0)*e,y=y0+(y1-y0)*e-Math.sin(u*3.14)*(24+R(i,33)*20),c=T.COIN[Math.floor(k*.8+i)%4];
      if(b>13.5)T.glint(T.p,2,x1-5+R(i,34)*12,y1-8+R(i,35)*14,2);else T.draw(T.p,c,T.CK,Math.round(x-c[0].length/2),Math.round(y)-3)}
    if(k>6&&k<38)for(let i=0;i<4;i++)T.glint(T.p,(k+i*7)%16,X-4+R(i,36)*34,T.ST_G-34+R(i,37)*26,T.tier>1?3:2)}};

  // 5. Cherry blossom: petals burst from the monster, stream to the student and circle them, healing. At the top a tree blooms
  const petal=(p,x,y,a,c)=>{const s=Math.floor(a)%4,M=[['.ab','abb','bc.'],['ab.','bbc','.b.'],['.b.','bab','.c.'],['bb.','abc','...']][s];M.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.')p(x+i,y+j,q==='a'?c[3]:q==='b'?c[2]:c[1])}))};
  const sakura={len:60,hits:()=>[16],n:t=>[18,32,48][t-1],
    under(T,k){if(T.tier<3||k>60)return;const g=ease(clamp(k/10)),x=T.HERO_AT+16,fade=clamp((k-46)/12),limb=(a,b,w0,w1)=>{const L=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]));for(let i=0;i<=L*g;i++){const u=i/L,w=w0+(w1-w0)*u;for(let d=-w;d<=w;d++)if(R(Math.round(i+d*9+b[0]),8)>=fade)T.p(a[0]+(b[0]-a[0])*u+d,a[1]+(b[1]-a[1])*u,d<-w*.2?'#8a5560':'#5a3346')}},G=T.ST_G;
      limb([x,G],[x-4,G-34],4,2.6);limb([x-4,G-32],[x-16,G-56],2.4,1);limb([x-4,G-34],[x+18,G-62],2.4,1);limb([x-3,G-36],[x+2,G-70],1.8,.8);
      const b=ease(clamp((k-5)/10));if(b>0)for(const[a,c,r]of[[-12,-56,12],[4,-70,15],[22,-63,14],[38,-54,9],[6,-55,11]]){const q=r*b;for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++){const n=R(Math.round(i)*13+Math.round(j)*77+r,5);if(Math.hypot(i,j)+n*4>q||n<fade)continue;T.p(x+a+i,G+c+j,i+j*1.4<-q*.6+n*5?PINK[3]:i+j<q*.5+n*4-2?PINK[2]:PINK[1])}}},
    fx(T,k){const n=sakura.n(T.tier),hx=T.HERO_AT+32,hy=T.ST_G-22;
      T.star(T.p,k-1,T.mx-6,T.ST_G-22,9,PINK);
      for(let i=0;i<n;i++){const b=k-R(i,41)*9,life=40+R(i,42)*8;if(b<0||b>life)continue;const go=ease(clamp(b/14)),turn=R(i,43)*6.28+Math.max(0,b-5)*.23,r=16+R(i,44)*15,fin=clamp((b-life+10)/10);
        const ox=hx+Math.cos(turn)*r*(1+fin*.5),oy=hy+8-R(i,45)*30+Math.sin(turn)*r*.3-fin*16,x=T.mx-4+(ox-T.mx+4)*go,y=T.ST_G-22+(oy-T.ST_G+22)*go-Math.sin(go*3.14)*(14+R(i,46)*22);
        if(fin>.5&&k%2)continue;petal(T.p,Math.round(x),Math.round(y),turn*1.5+i,i%5===0?['#b8467c','#e0709c','#f7a5c4','#ffd9e6']:PINK)}
      for(const t of T.tier>1?[16,22,28]:[16])T.ring(T.p,k-t,hx,T.ST_G+1,6,34,PINK,.3,11);
      // the petals wrap the student once as they arrive, feet to head (the front half only, so they go round behind): the heal you can see
      for(let i=0;i<8+T.tier*4;i++){const b=k-15-i*.7;if(b<0||b>16)continue;const a=b*.6+i*.8,x=hx+Math.cos(a)*(14-b*.3),y=T.ST_G-3-b*3.1;if(Math.sin(a)<-.2||b>12&&k%2)continue;petal(T.p,Math.round(x),Math.round(y),a*2+i,i%3?PINK:['#b8467c','#e0709c','#f7a5c4','#ffd9e6'])}
      // and one big heart over the head, drawn at twice the size, with a glint
      {const u=k-26;if(u>=0&&u<22&&!(u>16&&u%2)){const H=T.HEART,X=Math.round(hx-H[0].length)-1,Y=T.ST_G-64-Math.min(u,4);
        H.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;for(const[d,e]of[[0,0],[1,0],[0,1],[1,1]])T.p(X+i*2+d,Y+j*2+e,T.HK[c])}));T.glint(T.p,u-2,X+11,Y+2,4,PINK)}}
      for(const[d,t,e]of[[-16,18,0],[12,22,4],[-3,27,-6]].slice(0,T.tier)){const u=k-t;if(u>=0&&u<16&&!(u>12&&u%2))T.draw(T.p,T.HEART,T.HK,Math.round(hx+d+Math.sin(u/2.6)*1.6)-3,Math.round(T.ST_G-36+e-u*1.2))}}};

  // 6. Fireworks: every fifth right answer in a row. A rocket climbs from the student, blooms, and its sparks rain on the monster
  const FIRE=[['#a8314f','#ff5f7d','#ffb3bf','#ffffff'],GOLD,['#1f6fae','#4fc8ff','#baf0ff','#ffffff'],['#2c8a4e','#5fe08a','#c8ffd6','#ffffff'],['#6a3fc0','#b48aff','#e3d2ff','#ffffff']];
  const SHOW=[[[-4,30,27,1,0]],[[-30,34,20,0,0],[4,26,27,1,6],[34,38,19,2,11]],[[-62,36,18,3,0],[30,40,20,2,5],[-30,24,24,0,9],[8,32,34,1,17]]];
  const fire={len:72,hits:t=>SHOW[t-1].map(s=>s[4]+18),fx(T,k){
    for(const[dx,y,r,ci,w]of SHOW[T.tier-1]){const q=k-w,x=Math.min(T.ST_W-16,T.mx+dx),c=FIRE[ci],sx=T.HERO_AT+46,sy=T.ST_G-34;if(q<0)continue;
      if(q<9){const u=q/9,e=ease(u);for(let i=0;i<9;i++){const v=ease(clamp(u-i*.035));T.p(sx+(x-sx)*v+(i%3-1)*(i>3?1:0),sy+(y-sy)*v+i*.4,i<2?'#ffffff':i<5?GOLD[2]:GOLD[1])}continue}
      const b=q-9;if(b>30)continue;const heart=T.tier===3&&w===17,N=heart?48:r>25?34:24;
      if(b<2)T.star(T.p,b,x,y,r*.7,c);
      for(let j=0;j<(heart?2:3);j++)for(let i=0;i<N/(j+1);i++){const a=i/(N/(j+1))*6.283+j*.2,R0=r*(1-j*.32),out=ease(clamp(b/9)),fall=Math.max(0,b-8)**2*.07;let X=Math.cos(a),Y=Math.sin(a);if(heart){X=16*Math.sin(a)**3/17;Y=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17}
        const die=16+R(i,j+51)*13;if(b>die||b>15&&R(i+b*3,52)>.75)continue;
        const tail=b<12?9:6,C=heart?FIRE[0]:j===1?FIRE[(ci+1)%5]:c;for(let h=tail;h>=0;h--){const q=b-h*.4;if(q<0)continue;const o=ease(clamp(q/9)),X1=x+X*R0*o,Y1=y+Y*R0*o+Math.max(0,q-8)**2*.07,col=C[b>19?(h<2?2:1):h<2?3:h<5?2:1];T.p(X1,Y1,col);if(h<2&&b<18){T.p(X1+1,Y1,col);T.p(X1,Y1+1,C[2]);T.p(X1+1,Y1+1,C[2])}}}
      T.star(T.p,b-9,T.mx-8+dx*.15,T.ST_G-22,12,c,w);T.bits(T.p,b-9,T.mx,T.ST_G-24,16,c,{sp:3.4,seed:80+w,life:13})}}};

  // ---- what they do. A hit sets off one passive at most, and the next waits until it has mostly played.
  // chance is for an ordinary hit; a right answer is BOOST times as likely. power is a share of the hit that set it off
  // (sakura: of full health, cat: of the monster's gold). Levels have no end: chance stops growing at 10, power does not.
  const P=(o,r)=>Object.assign(o,r),c=(a,b)=>l=>a+b*Math.min(l,10);
  return{
    echo:P(echo,{thumb:[10,78,50],name:['Snow echo','雪の分身'],kind:'damage',price:60,grow:1.5,chance:c(.07,.005),power:l=>.6+.1*l}),
    rain:P(rain,{thumb:[16,118,14],name:['Icicle rain','つららの雨'],kind:'damage',price:150,grow:1.5,chance:c(.05,.004),power:l=>1+.18*l}),
    sakura:P(sakura,{thumb:[24,18,48],name:['Cherry blossom','桜吹雪'],kind:'heal',price:200,grow:1.5,chance:c(.03,.003),power:l=>.08+.012*Math.min(l,20)}),
    cat:P(cat,{thumb:[30,70,50],name:['Lucky cat','招き猫'],kind:'gold',price:350,grow:1.5,chance:c(.025,.002),power:l=>.8+.12*l}),
    thunder:P(thunder,{thumb:[15,118,14],name:['Thunder cloud','雷雲'],kind:'damage',price:800,grow:1.5,chance:c(.02,.003),power:l=>2.5+.4*l}),
    fire:P(fire,{thumb:[20,110,6],name:['Fireworks','打ち上げ花火'],kind:'streak',price:1500,grow:1.5,every:5,power:l=>1+.2*l}),
  };
})();

// Every small passive starts from the student, so it never just appears: the sword goes up, a flash in the passive's
// colour leaves the blade and streaks to where the passive begins (the sky, the snow, the monster), and only then does
// it start. delay = how long that takes, in 1/20 s; the passive's own hits come that much later. Fireworks already
// start from the student, as a rocket.
(()=>{
  const R=fxRand,clamp=u=>Math.max(0,Math.min(1,u)),ICE=['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'],VIO=['#4a2a8a','#8a5cf0','#ffe27a','#ffffff'],
    PINK=['#b8467c','#f08fb5','#ffc6da','#fff3f8'],GOLD=['#b5651d','#ffb52e','#ffe27a','#ffffff'];
  // the student gathers, throws the sword up, holds it there while the passive starts, then settles
  const CALL=[[{body:[0,1],hand:[19,25],blade:-25,cape:2,face:'shout'},2],[{body:[0,-1],hand:[24,15],blade:-72,face:'shout',cape:-2,farHand:[23,20]},2],
    [{body:[0,-2],hand:[25,14],blade:-76,face:'shout',cape:-3,farHand:[22,21],near:[0,-1],far:[0,-1]},8],[{hand:[24,17],blade:-70,face:'happy',farHand:[22,22]},5],[{hand:[23,22],blade:-55},3]];
  const tip=T=>{const h=T.hand;return h?[h.x+Math.cos(h.a)*15,h.y+Math.sin(h.a)*15]:[T.HERO_AT+46,T.ST_G-44]};
  function cause(T,k,c,to){
    const[x0,y0]=tip(T);T.glint(T.p,k-1,Math.round(x0),Math.round(y0),4,c);
    if(!to)return;const[x1,y1]=to,L=Math.hypot(x1-x0,y1-y0),n=Math.ceil(L);
    // the streak: a comet from the blade to the start of the passive in 3 steps. A round head, a tail that thins behind
    // it, a dark outline like a sprite's: all outlines first, then the colour, then the hot middle, so it reads as one shape
    if(k>=2&&k<5){const head=clamp((k-1)/3),tail=clamp(head-.45),dots=[];for(let i=Math.floor(tail*n);i<=head*n;i++){const u=i/n,v=(u-tail)/Math.max(.01,head-tail);dots.push([x0+(x1-x0)*u,y0+(y1-y0)*u,.4+2.1*v*v])}
      for(const pass of[0,1,2])for(const[x,y,r]of dots){const R=pass?r-(pass-1)*1.1:r+1;if(R<=0)continue;for(let j=-Math.ceil(R);j<=R;j++)for(let i=-Math.ceil(R);i<=R;i++)if(i*i+j*j<=R*R+.3)T.p(Math.round(x+i),Math.round(y+j),pass===0?c[0]:pass===1?(r>1.6?c[2]:c[1]):c[3])}}
    T.glint(T.p,k-5,Math.round(x1),Math.round(y1),5,c);T.bits(T.p,k-5,x1,y1,10,c,{sp:2.4,up:1.4,life:9,seed:Math.round(x1)})}
  const SRC={echo:{c:ICE,d:3},rain:{c:ICE,d:6,to:T=>[T.mx,21]},thunder:{c:VIO,d:6,to:T=>[T.mx,22]},cat:{c:GOLD,d:6,to:()=>[90,94]},sakura:{c:PINK,d:6,to:T=>[T.mx-4,T.ST_G-26]}};
  // passiveCause(A,{c:colours,d:delay,to:T=>[x,y]}): gives a small passive the raised sword and the comet. Other files use it too.
  const wrap=(A,o)=>{const fx=A.fx;return Object.assign(A,{hero:CALL,col:o.c,delay:o.d,len:A.len+o.d,thumb:[A.thumb[0]+o.d,A.thumb[1],A.thumb[2]],fx(T,q){cause(T,q,o.c,o.to&&o.to(T));if(q>=o.d)fx.call(A,T,q-o.d)}})};
  globalThis.passiveCause=wrap;for(const[k,o]of Object.entries(SRC))wrap(PASSIVES[k],o);
  PASSIVES.fire.col=GOLD;
})();

// The big moves: expensive passives, each a small scene. The stage goes dark, one huge thing happens, then it goes quiet.
// under() draws behind the monster and the student, fx() in front. k = 1/20 s since it began.
Object.assign(PASSIVES,(()=>{
  const R=fxRand,rad=Math.PI/180,clamp=u=>Math.max(0,Math.min(1,u)),out=u=>1-(1-clamp(u))**3,io=u=>{u=clamp(u);return u*u*(3-2*u)};
  const ICE=['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'],GOLD=['#b5651d','#ffb52e','#ffe27a','#ffffff'],SNOW=['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],PINK=['#b8467c','#f08fb5','#ffc6da','#fff3f8'];
  // night falls in fixed steps, never a smooth fade
  const _dim={},dim=(c,a,to)=>{const key=a+to;const m=_dim[key]||(_dim[key]={});return m[c]||(m[c]='#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*(1-a)+parseInt(to.slice(i,i+2),16)*a).toString(16).padStart(2,'0')).join(''))};
  const night=(T,u,most=.72,to='#070a24')=>{const a=Math.round(clamp(u)*5)/5*most;if(a>0)for(const row of T.g)for(let x=0;x<T.ST_W;x++)row[x]=dim(row[x],a,to)};
  const span=(k,a,b,len,o)=>Math.min(clamp(k/a),clamp((len-k)/b)); // in over a, out over b
  const TREES=new Set(['#4d6ea6','#12263f','#1b3a52','#1f2a3a','#2c3d48']); // the far pines: the forest's and the shrine's
  // what stands in front of something far away: the trees and the snow
  const front=T=>{const m=new Set();for(let y=56;y<T.ST_H;y++)for(let x=0;x<T.ST_W;x++)if(y>=T.ST_G-3||TREES.has(T.g[y][x]))m.add(y*T.ST_W+x);return m};
  const scan=(x0,y0,x1,y1,f)=>{const o=new Map();for(let y=Math.max(-2,Math.floor(y0));y<=Math.min(113,y1);y++)for(let x=Math.max(-2,Math.floor(x0));x<=Math.min(201,x1);x++){const c=f(x,y);if(c)o.set((y+8)*512+x+8,c)}return o};
  const each=(m,f)=>m.forEach((c,q)=>f(q%512-8,Math.floor(q/512)-8,c));
  // lays a shape down with a dark edge round it
  const ink=(p,m,dark)=>{const e=new Set();m.forEach((c,q)=>{for(const d of[1,-1,512,-512])if(!m.has(q+d))e.add(q+d)});e.forEach(q=>p(q%512-8,Math.floor(q/512)-8,dark));each(m,p)};
  const inside=(P,x,y)=>{let n=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)n=!n}return n};
  const poly=(P,f)=>scan(Math.min(...P.map(q=>q[0]))-1,Math.min(...P.map(q=>q[1]))-1,Math.max(...P.map(q=>q[0]))+1,Math.max(...P.map(q=>q[1]))+1,(x,y)=>inside(P,x+.01,y+.01)?typeof f==='string'?f:f(x,y):null);
  const line=(p,x0,y0,x1,y1,w,c)=>{const L=Math.ceil(Math.hypot(x1-x0,y1-y0)*1.3);for(let i=0;i<=L;i++){const x=x0+(x1-x0)*i/L,y=y0+(y1-y0)*i/L;for(let a=0;a<w;a++)for(let b=0;b<w;b++)p(x+a-(w>>1),y+b-(w>>1),c)}};
  // shafts of light with hard edges
  const shaft=(T,x,w,u,c)=>{if(u<=0)return;const h=w/2*u;for(let y=0;y<T.ST_G+2;y++)for(let d=-h;d<=h;d++){const e=Math.abs(d)/h;T.p(x+d,y,e>.82?c[0]:e>.6?c[1]:e>.32?c[2]:c[3])}};

  // ======== 1. Giant cat paw: the hills have ears
  const CW=['#8b83a8','#cfc8de','#f4f0fa','#ffffff'],CO=['#9a4f1f','#d97c2c','#f7a545','#ffcb78'],CB=['#1c1a30','#34304d','#4c4769','#69638a'],CATX=96,heads={};
  const catHead=(T,k,mask)=>{
    const up=out((k-8)/14)-io((k-82)/14);if(up<=0)return;const cx=CATX,cy=Math.round(46+(1-up)*64+Math.round(Math.sin(k/7)*.8)),p=(x,y,c)=>{if(y>=0&&y<T.ST_H&&x>=0&&x<T.ST_W&&!mask.has(Math.round(y)*T.ST_W+Math.round(x)))T.p(x,y,c)};
    const ear=s=>poly([[cx+s*41,cy-6],[cx+s*36,cy-43],[cx+s*8,cy-25]],(x,y)=>{const a=(x-cx)*s;return inside([[33,-12],[33.5,-35],[17,-23]],a,y-cy)?(a>28?'#f08fb5':'#ffc6da'):(s<0?CO:CB)[a>33?1:2]});
    const keep=heads[cy]||(heads[cy]={});if(!keep.ears)keep.ears=[ear(-1),ear(1)];for(const e of keep.ears)ink(p,e,'#1a1530');
    const head=keep.head||(keep.head=scan(cx-48,cy-34,cx+48,cy+60,(x,y)=>{const a=(x-cx)/45,b=(y-cy)/(y<cy?31:34);let d=Math.pow(Math.abs(a),2.3)+Math.pow(Math.abs(b),2.2);if(y>cy+16)d=Math.abs(x-cx)/(38+(y-cy-16)*.5);if(d>1)return null;
      const l=-.5*a-.75*b+.25+(R(x*3+y*59,4)-.5)*.06,t=l>.62?3:l>-.12?2:l>-.62?1:0,ramp=x-cx<-10+Math.sin(y*.3)*2&&y-cy<-5-(x-cx+20)*.35?CO:x-cx>13+Math.sin(y*.35)*2&&y-cy<-2+(x-cx-28)*.2?CB:CW;return ramp[t]}));
    ink(p,head,'#1a1530');
    // eyes: shut, then they open and shine, then shut again in a smile
    const open=k<24?0:k<27?(k-23)/4:k<63?1:0,look=clamp((k-28)/6)*3;
    for(const s of[-1,1]){const ex=cx+s*19,ey=cy+1;
      if(open<=0){const happy=k>=63;for(let i=-9;i<=9;i++)for(let w=0;w<3;w++)p(ex+i,ey+(happy?Math.round(i*i*.07):4-Math.round(i*i*.05))+w-(happy?3:0),s>0?'#0d0a1c':'#2b2233');continue}
      const H=11*open,m=scan(ex-13,ey-13,ex+13,ey+13,(x,y)=>{const a=(x-ex)/11.5,b=(y-ey)/H;if(a*a+b*b>1)return null;const q=Math.abs(x-ex-look)/(k>44?6.5:3.2),z=(y-ey)/(H*.86);if(q*q+z*z<1)return'#120c22';if((x-ex+4)**2+(y-ey+5)**2<7)return'#ffffff';return b<-.45?'#d98a1e':b<.25?'#ffc93c':'#fff0a0'});
      ink(p,m,'#120c22');if((x=>x)(open)>=1)for(const[a,b]of[[-4,-5],[-3,-5],[-4,-4],[-3,-4],[-5,-4],[-4,-6],[4,4]])p(ex+a+1,ey+b,'#ffffff')}
    ink(p,poly([[cx-4,cy+12],[cx+4,cy+12],[cx,cy+16]],'#f08fb5'),'#8a3560');
    for(let i=0;i<=9;i++)for(const s of[-1,1]){const y=cy+17+Math.round(Math.sin(i/9*3.14)*4);p(cx+s*i,y,'#3a2c4a');p(cx+s*i,y+1,'#3a2c4a')}
    for(const s of[-1,1]){for(const[i,j]of[[0,0],[1,-1],[2,2]])line(p,cx+s*27,cy+12+i*4,cx+s*50,cy+9+i*6,1,'#ffffff');for(let y=-2;y<=2;y++)for(let x=-4;x<=4;x++)if(x*x/16+y*y/4<=1)p(cx+s*31+x,cy+11+y,'#ffb3c9')}
  };
  // the paw: pads toward us while it waits, fur side when it comes down
  const paw=(T,x,y,pads)=>{const p=T.p,arm=scan(x-24,-2,x+24,y-6,(X,Y)=>{const a=(X-x)/(18+(Y-y)*-.02);return Math.abs(a)>1?null:((Y-y+400)%26<9&&a>-.2)?CO[a<-.3?3:a<.45?2:1]:CW[a<-.45?3:a<.5?2:1]});
    const foot=scan(x-32,y-28,x+32,y+10,(X,Y)=>{const a=(X-x)/28,b=(Y-y+8)/15;let ok=a*a+b*b<1;for(const t of[-19,-6.5,6.5,19])if(Math.hypot((X-x-t)/8.4,(Y-y-(Math.abs(t)>10?-1:2))/8)<1)ok=1;if(!ok)return null;const l=-.45*a-.7*b;return CW[l>.5?3:l>-.3?2:l>-.75?1:0]});
    const m=new Map([...arm,...foot]);ink(p,m,'#1a1530');
    if(pads){each(scan(x-14,y-22,x+14,y-3,(X,Y)=>{const a=(X-x)/12,b=(Y-y+11)/7;return a*a+b*b<1&&!(b>.55&&Math.abs(a)<.25)?(b<-.3?'#ffb3cc':'#f58bb0'):null}),p);for(const t of[-19,-6.5,6.5,19])each(scan(x+t-5,y-9,x+t+5,y+6,(X,Y)=>{const a=(X-x-t)/4.2,b=(Y-y-(Math.abs(t)>10?-2:1))/4.8;return a*a+b*b<1?(b<-.2?'#ffb3cc':'#f58bb0'):null}),p)}
    else for(const t of[-12.5,0,12.5])for(let j=-4;j<8;j++)p(x+t,y+j+(t?-1:1),'#6d6488')};
  const giant={len:100,squash:k=>k<50||k>=86?1:k<78?.2:[.35,.7,1.25,1.4,1.2,.9,.96,1][Math.floor(k-78)],hits:()=>[50],shakes:[[50,12],[20,3]],hero:[[{head:[0,0],face:'calm'},22],[{head:[-1,0],body:[-1,0],face:'shout',farHand:[23,20],cape:1},26],[{body:[-2,2],near:[-2,0],face:'hurt',cape:-4,hand:[17,27],blade:20},8],[{body:[0,0],face:'blink'},6],[{body:[0,-4],near:[0,-4],far:[0,-5],hand:[26,16],blade:-72,face:'happy',cape:-2},4],[{hand:[26,16],blade:-72,face:'happy'},30]],
    under(T,k){if(k>100)return;const m=front(T);night(T,span(k,10,10,100),.6);catHead(T,k,m);
      if(k>56&&k<100){ // the print it leaves in the snow
        const a=k>90&&k%2;if(!a)for(const[dx,dy,rx,ry]of[[0,8,11,3.4],[-15,4,4.6,1.9],[-5,2.6,4.6,1.9],[6,2.6,4.6,1.9],[16,4,4.6,1.9]])for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if(x*x/rx/rx+y*y/ry/ry<=1)T.p(T.mx+x+dx,T.ST_G+dy+y,y<-ry*.2?'#4b5f96':'#7288bd')}},
    fx(T,k){const x=T.mx;
      if(k>=30&&k<48){const s=clamp((k-28)/18);for(let a=-30*s;a<=30*s;a++)for(let j=-5*s;j<=5*s;j++)if(a*a/(900*s*s)+j*j/(25*s*s)<=1&&(Math.round(a)+Math.round(j))%2)T.p(x+a,T.ST_G+3+j,'#121a3f')} // its shadow grows
      let y=null;if(k>=28&&k<47)y=-30+out((k-28)/8)*48+(k>38?Math.round(Math.sin((k-38)*1.9)*1.4):0)-(k>43?(k-43)*4:0);else if(k>=47&&k<50)y=[20,52,84][k-47];else if(k>=50&&k<62)y=T.ST_G-2-(k<52?2:0);else if(k>=62&&k<72)y=T.ST_G-4-((k-62)/10)**2*150;
      if(y!==null)paw(T,x+(k>38&&k<44?Math.round(Math.sin(k*1.9)):0),y,k<46);
      if(k>=46&&k<50)for(let i=0;i<9;i++)line(T.p,x-34+i*8.5,0,x-34+i*8.5,20+R(i,7)*50,1,i%2?'#ffffff':'#c4d8f3');
      T.ring(T.p,k-50,x,T.ST_G+3,16,110,SNOW,.26,13);T.ring(T.p,k-53,x,T.ST_G+3,10,74,SNOW,.26,11);
      for(const s of[-1,1])for(let i=0;i<6;i++)T.puff(T.p,k-50-i*1.3,x+s*(26+i*13),T.ST_G+1,11-i,SNOW,i+s*3+9);T.bits(T.p,k-50,x,T.ST_G-4,60,SNOW,{sp:6.5,up:5,life:20,seed:9});
      for(let i=0;i<4;i++)T.star(T.p,k-50,x-30+i*20,T.ST_G-6,12,GOLD,i);
      if(k>72&&k<96)for(const[d,t]of[[-26,72],[20,75],[2,78]]){const u=k-t;if(u>=0&&u<16)T.draw(T.p,T.HEART,T.HK,Math.round(CATX+d+Math.sin(u/2.6)*2)-3,Math.round(26-u*1.1))}}};

  // ======== 2. Star sword: the stars join up into a sword, and it falls
  const SL=88,SH=(t,d)=>{const a=Math.abs(d);if(t>=22){const h=Math.min(7.5+(t<30?(30-t)*.25:0),(SL-t)*.62);if(a>h)return null;if(a>h-1.4)return 1;if(a<1.1&&t<SL-14)return 4;return d<0?3:2}
    if(t>=16)return a<=17-Math.abs(t-19)*1.6?(Math.hypot(t-19,d)<3.4?4:a>15?5:t<19?5:6):null;if(t>=3)return a<=2.2?(Math.floor(t/2.5)%2?7:8):null;return Math.hypot(t-1,d)<=3.6?5:null};
  const SC={1:'#4fb4ff',2:'#a9dcff',3:'#e6f6ff',4:'#ffffff',5:'#f2b53a',6:'#ffe27a',7:'#4a3aa0',8:'#7f6be0'},NODES=[[0,0],[19,-16],[19,16],[19,0],[30,-7],[30,7],[58,-7],[58,7],[88,0]],LINKS=[[0,3],[1,3],[3,2],[1,4],[2,5],[4,6],[5,7],[6,8],[7,8]];
  const starSword={len:98,hits:()=>[54,58,62,66,71],shakes:[[54,12],[71,7]],hero:[[{head:[-1,0],face:'calm'},12],[{hand:[24,15],blade:-72,face:'shout',farHand:[23,20],body:[0,-1],cape:-1},36],[{body:[3,2],hand:[24,26],blade:30,near:[-2,0],far:[5,0],face:'shout',cape:5},14],[{body:[1,1],hand:[21,26],blade:0},8],[{},34]],
    at(k){ // where the sword is: the guard-end, its angle
      if(k<36)return{x:54,y:50,a:-17};if(k<48){const u=io((k-36)/10);return{x:54+(146-54)*u,y:50+(-74-50)*u,a:-17+107*u}}if(k<54){const y=[-76,-78,-79,-60,-26,6][k-48];return{x:146,y,a:90}}return{x:146,y:10,a:90}},
    under(T,k){if(k>98)return;night(T,span(k,10,14,98),.78);
      for(let i=0;i<70;i++){const tw=(k+i*5)%24<3;T.p(R(i,60)*200,R(i,61)*72,k>6&&k<96?(tw?'#ffffff':i%3?'#7f9be0':'#c8d8ff'):null);} // the whole sky comes out
      shaftUnder(T,k-54)},
    fx(T,k){const S=starSword.at(k),c=Math.cos(S.a*rad),s=Math.sin(S.a*rad),W=(t,d)=>[S.x+t*c-d*s,S.y+t*s+d*c],p=T.p;
      const solid=k<30?0:k<36?(k-30)/6:k<71?1:0;
      if(solid>0){const m=scan(Math.min(S.x,W(SL,0)[0])-20,Math.min(S.y,W(SL,0)[1])-20,Math.max(S.x,W(SL,0)[0])+20,Math.max(S.y,W(SL,0)[1])+20,(x,y)=>{const dx=x-S.x,dy=y-S.y,t=dx*c+dy*s,d=-dx*s+dy*c;if(k<36&&t>SL*solid)return null;if(k>=54&&y>T.ST_G+2)return null;const q=SH(t,d);return q?SC[q]:null});
        ink(p,m,'#1c2a80');
        if(k>=36)for(let i=0;i<5;i++){const u=((k*.06+i*.21)%1),[a,b]=W(26+u*58,(R(i,63)-.5)*8);T.glint(p,3,a,b,1,ICE)}}
      if(k<40){ // joining the stars
        LINKS.forEach(([a,b],i)=>{const u=clamp((k-10-i*2)/4);if(u<=0)return;const A=W(...NODES[a]),B=W(...NODES[b]);line(p,A[0],A[1],A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,1,'#a9dcff')});
        NODES.forEach((n,i)=>{const q=k-5-i*1.6;if(q<0)return;const[a,b]=W(...n);if(q<6)T.glint(p,q,a,b,5,ICE);for(const[i2,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])p(a+i2,b+j,'#ffffff')})}
      if(k>=50&&k<54)for(const d of[-16,-9,9,16])line(p,146+d,0,146+d,S.y+60,1,'#a9dcff');
      T.star(p,k-54,T.mx,T.ST_G-6,30,ICE,0);T.ring(p,k-54,T.mx,T.ST_G+3,10,100,ICE,.28,13);T.ring(p,k-59,T.mx,T.ST_G+3,10,70,GOLD,.28,11);crackle(T,k-54);T.bits(p,k-54,T.mx,T.ST_G-6,54,ICE,{sp:6,up:5,life:20,seed:11});T.bits(p,k-58,T.mx,T.ST_G-6,30,GOLD,{sp:5,up:6,life:20,seed:12});
      if(k>=71){const q=k-71;T.star(p,q,T.mx,T.ST_G-38,30,GOLD,.3);T.ring(p,q,T.mx,T.ST_G-36,8,70,GOLD,.6,9);
        for(let i=0;i<46;i++){if(q>13+R(i,64)*12)continue;const t=4+R(i,65)*80,a=(R(i,66)-.5)*2.6+(i%2?Math.PI:0),sp=1.5+R(i,67)*4.5,e=1-Math.pow(.86,q),x=T.mx+Math.cos(a)*sp*e*9,y=10+t*.95+Math.sin(a)*sp*e*6-q*.5+q*q*.03,c=i%3?ICE:GOLD,z=q<6?3:q<13?2:1;if(q>13&&(q+i)%4===0)continue;
          for(let u=-z;u<=z;u++)for(let v=-z;v<=z;v++)if(Math.abs(u)+Math.abs(v)<=z)p(x+u,y+v,Math.abs(u)+Math.abs(v)===z&&z>1?c[1]:v<0||u<0?c[3]:c[2])}}}};
  function shaftUnder(T,k){if(k<0||k>26)return;const u=k<3?(k+1)/3:1-(k-3)/23,c=['#2f63c8','#63a6f5','#a9dcff','#ffffff'];shaft(T,T.mx,62*u,1,c);for(const[d,w]of[[-44,9],[42,11],[-62,5],[58,4]])if(k>2)shaft(T,T.mx+d,w*u,1,c)}
  function crackle(T,k){if(k<0||k>34)return;for(const s of[-1,1]){let X=T.mx,Y=T.ST_G+4;for(let i=0;i<Math.min(70,k*18+8);i++){X+=s;if(R(i,s+70)>.7)Y+=R(i,s+74)>.5?1:-1;Y=Math.max(T.ST_G+1,Math.min(T.ST_G+9,Y));T.p(X,Y,k<8?'#ffffff':k<18?'#57c1f0':'#5d82bd');if(k<18)T.p(X,Y+1,'#2a7fc4')}}}

  // ======== 3. Flash cut: a crouch in the dark, one dash, a silence, and every cut lands at once
  const CUTS=[[-24,.1,66],[22,-.35,62],[4,.75,58],[-58,.3,70],[70,-.1,60],[-38,-.15,74],[46,.2,66],[12,-.6,64],[-70,.05,60]];
  const READY={body:[-3,5],hand:[9,26],blade:165,near:[-4,0],far:[4,0],farHand:[14,27],cape:-1,face:'calm'},DONE={body:[6,4],hand:[25,24],blade:-8,near:[-4,0],far:[8,0],farHand:[11,24],cape:7,face:'calm'},SHEATH={body:[0,1],hand:[16,27],blade:140,farHand:[17,27],cape:1,face:'blink'};
  const flash={len:104,hits:()=>[58,60,63,66],shakes:[[58,12]],hero:[[READY,10],[{...READY,cape:1},10],[{...DONE,dx:40},1],[{...DONE,dx:134},4],[{...DONE,dx:136,cape:4},12],[{...DONE,dx:136,cape:1,hand:[24,26],blade:20},10],[{...SHEATH,dx:136},18],[{dx:96,dy:22,near:[-2,-3],far:[2,-4],cape:-4,face:'calm'},3],[{dx:52,dy:30,near:[-2,-3],far:[2,-4],cape:-4},3],[{dx:16,dy:16,near:[0,-1],far:[1,-1],cape:-3},3],[{body:[0,3],hand:[20,27],cape:3},4]],
    under(T,k){if(k>=20)k+=14;if(k>118)return;night(T,span(k,6,14,118),k>=34&&k<72?.94:.7,'#05061a')},
    fx(T,k){if(k>=20)k+=14;const p=T.p,mx=T.mx,my=T.ST_G-26;
      // petals on the wind, and a gleam that runs down the blade to its tip
      if(k>=4&&k<38)for(let i=0;i<16;i++){const x=205-((k-4)*(3.2+R(i,76)*2)+R(i,77)*210)%215,y=18+R(i,78)*74+Math.sin(k*.22+i)*4,c=i%3?PINK:['#7c2430','#e4604f','#ff9a78','#ffd0c0'];p(x,y,c[3]);p(x+1,y,c[2]);p(x+1,y+1,c[1]);if((k>>2)+i&1)p(x+2,y+1,c[2])}
      if(k>=9&&k<15)T.glint(p,2,31-(k-9)*3.6,T.ST_G-4+(k-9)*.6,2,GOLD);if(k>=15&&k<20)T.glint(p,(k-15)*1.3,12,T.ST_G-1,8,GOLD);
      if(k>=34&&k<39)for(let i=0;i<8;i++){const y=T.ST_G-6-i*5,q=k-34;line(p,Math.min(199,q*52),y,Math.min(199,60+q*60+R(i,72)*40),y,1,i%2?'#ffffff':'#ff7d92')}
      // thin lines that only hang there
      if(k>=40&&k<74)CUTS.forEach(([o,a,l],i)=>{const q=k-40-i*1.6;if(q<0)return;const u=clamp(q/1.6),ang=a+(o>0?Math.PI:0),dx=Math.cos(ang),dy=Math.sin(ang),cx=mx+o*.12,cy=my+o*.22,hot=q<3;line(p,cx-dx*l,cy-dy*l,cx-dx*l+dx*2*l*u,cy-dy*l+dy*2*l*u,hot?2:1,hot?'#ffffff':i%3?'#ffc2cc':'#ffffff')});
      if(k>=60&&k<72)T.glint(p,(k-64)*.8,178,T.ST_G-20,7,GOLD); // click
      if(k>=72){const q=k-72;CUTS.forEach(([o,a,l],i)=>{const z=q-i*.7;if(z<0||z>9)return;const w=[3,11,9,7,5.5,4,3,2,1,.6][Math.floor(z)],ang=a+(o>0?Math.PI:0),dx=Math.cos(ang),dy=Math.sin(ang),cx=mx+o*.12,cy=my+o*.22,L=l*1.5;for(let t=-L;t<=L;t+=.7){const h=w/2*(1-(t/L)**2);for(let d=-h;d<=h;d+=.7){const e=Math.abs(d)/h;p(cx+dx*t-dy*d,cy+dy*t+dx*d,e>.75?'#b32342':e>.45?'#ff7d92':'#ffffff')}}});
        T.star(p,q,mx,my,38,FX_C.red,.4);T.ring(p,q-1,mx,T.ST_G+2,12,104,FX_C.red,.28,13);T.bits(p,q,mx,my,60,FX_C.red,{sp:7,up:3,life:20,seed:14});
        for(let i=0;i<46;i++){const b=q-2-R(i,73)*6;if(b<0||b>42)continue;const x=mx+(R(i,74)-.5)*190*out(b/16)-b*.5,y=my-16+(R(i,75)-.5)*64*out(b/8)+b*b*.016+Math.sin(b*.3+i)*2;if(b>34&&b%2)continue;const s=Math.floor(b*.3+i)%3,c=i%3?PINK:['#7c2430','#e4604f','#ff9a78','#ffd0c0'];for(const[u,v,q]of[[[0,0,3],[1,0,3],[2,0,2],[0,1,2],[1,1,2],[2,1,1],[1,2,1]],[[0,0,3],[1,0,2],[1,1,2],[2,1,2],[2,2,1],[3,2,1]],[[1,0,3],[1,1,2],[0,1,3],[0,2,2],[1,2,1]]][s])p(x+u,y+v,c[q])}}}};

  // ======== 4. Aurora dragon: first far away behind the trees, then right here
  const DR=[['#0f5f6e','#22a39a','#63e0c0','#d8fff0'],['#1d4f9a','#3f8fe0','#86ccff','#e6f7ff'],['#4b2f9a','#7d5fe0','#b9a2ff','#f0e8ff']];
  const FAR=u=>[-70+u*350,30+Math.sin(u*9+.4)*12-u*8],NEAR=u=>[-46+u*330,10+Math.sin(u*5.4)*7+Math.exp(-(((u-.57)/.19)**2))*60-io((u-.6)/.5)*50];
  function dragon(T,p,path,u,len,r){ // len = body length as a share of the path, r = thickness
    const N=90,P=[...Array(N+1)].map((_,i)=>path(u-len*i/N)),[hx,hy]=P[0],[bx,by]=P[4],a=Math.atan2(hy-by,hx-bx),c=Math.cos(a),s=Math.sin(a),W=(x,y)=>[hx+(x*c-y*s)*r/9,hy+(x*s+y*c)*r/9],Q=l=>l.map(q=>W(...q)),fin=T.k*.5;
    const body=new Map(),spine=new Map(),set=(m,x,y,v)=>{x=Math.round(x);y=Math.round(y);if(x>-3&&x<203&&y>-6&&y<114)m.set((y+8)*512+x+8,v)};
    for(let i=N;i>=2;i--){const[x,y]=P[i],[x2,y2]=P[Math.max(0,i-1)],L=Math.hypot(x2-x,y2-y)||1,nx=(y2-y)/L,ny=-(x2-x)/L,w=r*(i<8?.8+i*.025:i>N-34?Math.max(.12,(N-i)/34):1),hue=i/12+fin*.12,step=Math.max(1,Math.ceil(L/.8));
      for(let q=0;q<step;q++){const X=x+(x2-x)*q/step,Y=y+(y2-y)*q/step,up=ny<0?1:-1; // the back is whichever side faces the sky
        if(i%5<3)for(let h=0;h<r*.75*(1-Math.abs(i%5-1)*.35)*(i>N-30?.5:1);h++)set(spine,X+nx*up*(w+h)-(x2-x)/L*h*.7,Y+ny*up*(w+h)-(y2-y)/L*h*.7,h>r*.35?'#ffffff':'#ffd9f0');
        for(let d=-w;d<=w;d+=.6){const e=d*up/w,ramp=DR[Math.floor(hue+(R(i*7+Math.round(d*2),95)-.5)*.5+9)%3];set(body,X+nx*d,Y+ny*d,e<-.45?(i%3?'#fff6d8':'#e8d2a0'):e>.72?ramp[3]:((i*2+Math.round(d*1.4))%5===0&&r>5)?ramp[0]:e>.1?ramp[2]:ramp[1])}}
      }
    ink(p,spine,'#3b2370');
    // small legs tucked along the body
    if(r>6)for(const i of[20,52]){const[x,y]=P[i];line(p,x,y+r-1,x-7,y+r+6,4,'#123c55');line(p,x,y+r-1,x-7,y+r+6,2,DR[1][1]);for(const d of[-3,0,3])line(p,x-7,y+r+6,x-10+d,y+r+10,1,'#fff6d8')}
    ink(p,body,'#101a4a');
    // mane, horns, jaw, skull
    for(let i=0;i<9;i++){const y0=-9+i*2.3,wav=Math.sin(fin*1.3+i)*3,l=20-Math.abs(i-3)*1.6;ink(p,poly(Q([[2,y0-2.5],[-l*.5,y0-3+wav*.4],[-l,y0+wav-1],[-l*.45,y0+2+wav*.4],[2,y0+2.5]]),i%2?'#ffd9f0':'#ffffff'),'#7d5fe0')}
    for(const[o,q]of[[2,'#d99a2e'],[0,'#ffe27a']]){const A=Q([[1,-7-o*.5],[-8,-16-o*.5],[-19,-20-o*.5],[-11,-17-o*.5],[-13,-25-o*.5]]);line(p,...A[0],...A[1],r>6?3:1,o?'#6b3a10':q);line(p,...A[1],...A[2],r>6?2:1,o?'#6b3a10':q);line(p,...A[3],...A[4],r>6?2:1,o?'#6b3a10':q)}
    const j=T.jaw||0;ink(p,poly(Q([[-3,4],[8,5+j*3],[23,6+j*9],[24,9+j*9],[10,11+j*6],[-4,9]]),(x,y)=>DR[0][1]),'#101a4a');if(j>.2)each(poly(Q([[4,4],[20,4],[20,6+j*7],[8,6+j*4]]),'#c43a5a'),p);
    ink(p,poly(Q([[-7,-8],[0,-11],[8,-10],[13,-6],[23,-6],[28,-3],[28,2],[23,4],[8,5],[-6,8]]),(x,y)=>{const q=-(x-hx)*s*9/r+(y-hy)*c*9/r;return q<-6?DR[0][3]:q<0?DR[0][2]:DR[0][1]}),'#101a4a');
    if(r>6){for(const x of[12,17,22])each(poly(Q([[x-1.7,4],[x+1.7,4],[x,8]]),'#ffffff'),p);
      ink(p,scan(hx-30,hy-30,hx+30,hy+30,(x,y)=>{const dx=(x-hx)*9/r,dy=(y-hy)*9/r,X=dx*c+dy*s-7,Y=-dx*s+dy*c+3.5,d=X*X/20+Y*Y/16;return d>1?null:(X-1)**2/3+Y*Y/9<1?'#14102a':X<-1&&Y<-1?'#ffffff':'#ffd23f'}),'#14102a');
      const n=Q([[25,-2]])[0];p(...n,'#0f3f4e');p(n[0]+1,n[1],'#0f3f4e');const ck=Q([[2,3]])[0];for(let a=0;a<4;a++)for(let b=0;b<2;b++)p(ck[0]+a,ck[1]+b,'#ff9fc0');
      for(const s2 of[0,1])for(let i=0;i<34;i++){const q=W(25-i*1.1,1+s2*3+Math.sin(i*.2-fin*1.4+s2)*i*.22+i*.12*(s2?1:-1.4));p(q[0],q[1],i<26?'#ffe27a':'#fff6d8')}}
    else{const e=W(6,-4);p(...e,'#ffe27a')}
    return[hx,hy]}
  const aurora=(T,k,u)=>{if(u<=0)return;const C=[['#1f8f7a','#38d0a0','#a8ffd8'],['#2a62b8','#4fb0f5','#b8ecff'],['#5a3ab0','#9a7cf5','#e2d2ff']];
    for(const[b,y0,h,sp]of[[0,20,26,.05],[1,12,22,-.04],[2,27,20,.06]])for(let x=0;x<T.ST_W;x++){const base=y0+Math.sin(x*.035+k*sp+b*2)*9+Math.sin(x*.09-k*.07+b)*3,H=h*u*(.6+.4*Math.sin(x*.21+k*.11+b*3));for(let q=0;q<H;q++){const v=q/H;if(v>.25&&(x+Math.round(base)-q&1)&&v>.55||v>.75&&x%3)continue;T.p(x,base-q,v<.08?C[b][2]:v<.4?C[b][1]:C[b][0])}}};
  const NA=44,NB=44,nearU=k=>(k-NA)/NB;
  const drake={len:124,hits:()=>[67,71,75,79,92],shakes:[[66,9],[92,12]],hero:[[{head:[-1,0],face:'calm'},14],[{hand:[24,15],blade:-72,face:'happy',farHand:[23,20],cape:-1},28],[{body:[-2,3],near:[-2,0],hand:[17,27],blade:20,face:'shout',cape:-3},18],[{body:[-1,1],cape:4,face:'shout',hand:[19,26],blade:0},14],[{},14],[{body:[0,-4],near:[0,-4],far:[0,-5],hand:[26,16],blade:-72,face:'happy',cape:-2},4],[{hand:[26,16],blade:-72,face:'happy'},32]],
    under(T,k){if(k>124)return;const m=front(T);night(T,span(k,10,14,124),.66);aurora(T,k,span(k,14,16,124));const g=T.g,p=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<T.ST_W&&y<T.ST_H&&!m.has(y*T.ST_W+x))g[y][x]=c};
      if(k>=8&&k<46)dragon({...T,k},p,FAR,(k-8)/30,.5,4.2)},
    fx(T,k){const p=T.p;if(k>=NA&&k<NA+NB+24){const u=nearU(k),jaw=clamp((k-54)/5)*clamp((72-k)/4);dragon({...T,k,jaw},p,NEAR,u,.62,9);}
      for(const[h,i]of[[67,0],[71,1],[75,2],[79,3]]){T.star(p,k-h,T.mx-8+i*6,T.ST_G-26+(i%2)*8,16,i%2?FX_C.ice:PINK,i);T.bits(p,k-h,T.mx,T.ST_G-22,16,i%2?ICE:['#22a39a','#63e0c0','#d8fff0','#ffffff'],{sp:5,up:2,life:15,seed:80+i})}
      // and then the cold it left behind goes off
      if(k>=80&&k<92)for(let i=0;i<22;i++){const u=((k-80)/12+i*.045)%1,a=i*2.4,r=46*(1-u);p(T.mx+Math.cos(a)*r,T.ST_G-24+Math.sin(a)*r*.8,DR[i%3][u>.5?3:2])}
      for(const[d,H,l,w,t]of[[-34,24,-.5,9,2],[-19,40,-.28,12,1],[0,56,-.02,15,0],[20,42,.26,12,1],[36,25,.5,9,2],[52,14,.6,7,3],[-50,13,-.6,7,3]])T.crystal(p,k-92,T.mx+d,H,l,w,t,17-t+R(H,2)*5);
      T.star(p,k-92,T.mx,T.ST_G-30,34,['#22a39a','#63e0c0','#d8fff0','#ffffff'],.3);T.ring(p,k-92,T.mx,T.ST_G+3,12,104,ICE,.28,13);T.ring(p,k-96,T.mx,T.ST_G+3,12,76,['#7d5fe0','#b9a2ff','#f0e8ff','#ffffff'],.28,11);T.bits(p,k-92,T.mx,T.ST_G-20,54,ICE,{sp:6.5,up:4,life:20,seed:90});
      if(k>96)for(let i=0;i<18;i++)T.glint(p,(k-96-i*1.3)%14,20+R(i,91)*165,14+R(i,92)*64,2,i%2?ICE:PINK)}};

  // the tools above, for the big moves in other files (js/big-more.js...)
  globalThis.BIG_KIT={R,rad,clamp,out,io,ICE,GOLD,SNOW,PINK,dim,night,span,TREES,front,scan,each,ink,inside,poly,line,shaft};
  // base = the chance on every hit, step = how much each right answer adds to it until the move goes off.
  // power is a share of a right answer's hit (30 = 3000%)
  const P=(o,r)=>Object.assign(o,{big:1,grow:1.5},r);
  return{
    flash:P(flash,{base:0.0015,step:0.0007,thumb:[62,110,48],fall:70,name:['Flash cut','一閃'],price:25e3,power:l=>30+4*l}),
    giant:P(giant,{base:0.001,step:0.0004,thumb:[40,66,12],fall:88,name:['Giant cat paw','巨大ネコパンチ'],price:80e3,power:l=>45+6*l}),
    star:P(starSword,{base:0.0007,step:0.0003,thumb:[60,118,6],fall:76,name:['Star sword','星座の剣'],price:3e5,power:l=>65+9*l}),
    dragon:P(drake,{base:0.0004,step:0.0002,thumb:[62,84,10],fall:112,name:['Aurora dragon','オーロラ龍'],price:1e6,power:l=>100+12.5*l}),
  };
})());
const passiveTier=l=>l>=15?3:l>=5?2:1;
if(typeof module!=='undefined'){module.exports=Object.assign(globalThis,{PASSIVES,passiveTier});for(const f of['passives-more','big-more','big-more2'])require('./'+f+'.js')}
