'use strict';
// More skills for the skills menu: Blizzard and Snow fort. They join Stage.SKILLS (js/fight-art.js) and are drawn the same way.
(()=>{
  const F=typeof ST_G!=='undefined'?{Stage,ST_G}:require('./fight-art.js'),S=F.Stage.SKILLS,G=F.ST_G,HA=typeof HERO_AT!=='undefined'?HERO_AT:2;
  const R=fxRand,SNOW=FX_C.snow,ICE=FX_C.ice,clamp=u=>Math.max(0,Math.min(1,u)),io=u=>{u=clamp(u);return u*u*(3-2*u)},out=u=>1-(1-clamp(u))**3;
  // the stage's own small effects (the same as inside js/fight-art.js, which keeps its copies to itself)
  const bits=(p,k,x,y,n,c,o={})=>{const{sp=3,up=2.5,life=12,g=.35,seed=1,dir=0}=o;if(k<0||k>life)return;
    for(let i=0;i<n;i++){const a=R(i,seed)*6.283,v=sp*(.35+R(i,seed+1)*.8),end=life*(.55+R(i,seed+2)*.45);if(k>end)continue;
      const X=x+Math.cos(a)*v*k*.75+dir*k,Y=Math.min(G+2,y+Math.sin(a)*v*k*.6-up*k+g*k*k/2*1.2),q=c[Math.max(0,3-Math.floor(k/end*4))];p(X,Y,q);if(i%3===0&&k<end*.6){p(X+1,Y,q);p(X,Y+1,q);p(X+1,Y+1,c[1])}}};
  const puff=(p,k,x,y,r,c=SNOW,seed=1)=>{const life=9;if(k<0||k>life)return;const u=k/life;
    for(let i=0;i<7;i++){const a=R(i,seed)*6.283,Q=r*(.35+.35*R(i,seed+1))*(u<.35?.6+u*1.2:1.02-(u-.35)*.3),cx=x+Math.cos(a)*r*(.4+u*.9),cy=y-Math.abs(Math.sin(a))*r*.55-u*3;
      for(let j=-Q;j<=Q;j++)for(let q=-Q;q<=Q;q++)if(j*j+q*q<=Q*Q&&R(Math.round(cx+q)*31+Math.round(cy+j),seed)>(u-.25)*1.35)p(cx+q,Math.min(G+2,cy+j),c[q+j<-Q*.5?3:q+j<Q*.5?2:1])}};
  const star=(p,k,x,y,s,c,ang=-.5)=>{if(k<0||k>5)return;
    if(k<2){const Q=s*(k?1:.75);for(let j=-Q;j<=Q;j++)for(let i=-Q;i<=Q;i++){const a=i*Math.cos(ang)+j*Math.sin(ang),b=-i*Math.sin(ang)+j*Math.cos(ang),q=Math.pow(Math.abs(a)/Q,.6)+Math.pow(Math.abs(b)/(Q*.62),.6);if(q<=1)p(x+i,y+j,q<.62?c[3]:q<.85?c[2]:c[1])}}
    else for(let i=0;i<8;i++){const a=ang+i*.785+R(i,3)*.3,r0=s*(.35+k*.2),l=s*(.5-k*.07)*(i%2?.7:1.1);for(let d=0;d<l;d+=.7)p(x+Math.cos(a)*(r0+d),y+Math.sin(a)*(r0+d),c[d>l*.6?3:d>l*.25?2:1])}};
  const ring=(p,k,x,y,r0,r1,c,flat=.32,life=9)=>{if(k<0||k>life)return;const u=k/life,r=r0+(r1-r0)*(1-(1-u)**2),w=3.4*(1-u)+1;
    for(let a=0;a<360;a+=360/(r*7)){if(u>.4&&R(Math.floor(a/14),5)<(u-.4)*1.5)continue;const q=a*Math.PI/180;for(let d=0;d<w;d+=.8)p(x+Math.cos(q)*(r-d),y+Math.sin(q)*(r-d)*flat,c[d<1?3:d<w*.6?2:1])}};
  const glint=(p,k,x,y,s,c=ICE)=>{if(k<0||k>6)return;const r=[1,s,s+1,s,2,1,0][Math.floor(k)];for(let i=-r;i<=r;i++){p(x+i,y,c[Math.abs(i)<r*.6?3:2]);p(x,y+i,c[Math.abs(i)<r*.6?3:2])}};
  const slash=(p,k,o)=>{const{x,y,r,w,from,to,c,flat=1,sweep=2,life=7}=o;if(k<0||k>=life)return;
    const head=Math.min(1,(k+1)/sweep),tail=k<sweep?0:Math.min(1,(k-sweep+1)/(life-sweep))**.8;
    for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j/flat);let a=Math.atan2(j/flat,i)*180/Math.PI;const t=(a-from)/(to-from);if(t<tail||t>head||d>r)continue;
      const th=w*Math.sin(Math.PI*Math.min(.97,t**1.5+.02))*(1-tail*.45)-R(Math.floor(a/5),9)*2.2,q=r-d;if(q<th)p(x+i,y+j,c[q<th*.3?3:q<th*.62?2:q<th*.86?1:0])}};
  // an ice shard pointing along a, and a clump of packed snow
  const shard=(p,x,y,a,L=6,W=2.3)=>{const c=Math.cos(a),s=Math.sin(a);for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const t=i*c+j*s,d=-i*s+j*c,w=W*(1-Math.abs(t)/L);if(Math.abs(t)>L)continue;
    if(Math.abs(d)<=w+.25)p(x+i,y+j,d<-w*.25?ICE[3]:t>0?ICE[2]:ICE[1]);else if(Math.abs(d)<=w+1.2)p(x+i,y+j,'#1c4f8f')}};
  const clump=(p,x,y,r=2.6)=>{for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=Math.hypot(i,j);if(d<=r+.9)p(x+i,y+j,d>r?'#4a5f96':i+j<-r*.3?'#ffffff':i+j<r*.7?'#deeafb':'#b3cbef')}};

  // draws f's pixels with a dark edge round them, so a pale flash still reads on a white monster
  const inked=(p,dark,f)=>{const m=new Map();f((x,y,c)=>{if(c)m.set((Math.round(y)+16)*512+Math.round(x)+16,c)});
    m.forEach((c,q)=>{for(const d of[1,-1,512,-512])if(!m.has(q+d))p(q%512-16+(d===1?1:d===-1?-1:0),Math.floor(q/512)-16+(d===512?1:d===-512?-1:0),dark)});m.forEach((c,q)=>p(q%512-16,Math.floor(q/512)-16,c))};
  const hit=(p,k,x,y,s,c,a)=>{if(k>=0&&k<=5)inked(p,'#1c3f7a',q=>star(q,k,x,y,s,c,a))};

  // ======== Blizzard: the sword spins overhead and pulls the sky's snow into a funnel, the funnel is thrown along the
  // ground to the monster, two shards and two clumps from inside it strike in turn, then it draws in and bursts
  const BX=HA+47,BY=47,BH=[42,46,50,54,60]; // the funnel's foot on the spinning sword; the blows
  const spin=k=>k<28?.3*k+.008*k*k:14.672+.75*(k-28); // it turns faster and faster, then holds its speed
  // where the funnel is and how big: foot x,y, height, radius at the foot and the top, lean of the top, burst (0-1)
  const storm=(k,m)=>{if(k<6||k>=67)return null;
    if(k<30){const g=io((k-6)/18);return{x:BX,y:BY,H:3+25*g,rb:3,rt:7+21*g,lean:0}}
    if(k<40){const u=(k-30)/10,e=out(u);return{x:BX+(m-4-BX)*e,y:BY+(G+2-BY)*out(u*2.4),H:28+22*e,rb:3+13*e,rt:28+8*e,lean:-(out(u+.1)-out(u-.1))*30}} // thrown: fast, then slowing, the top dragging behind
    const q=k-40,s={x:m-4,y:G+2,H:50,rb:16,rt:36,lean:9*Math.sin(q*.8)*Math.exp(-q/4)}; // and swings past when it stops
    if(k>=55){const d=io((k-55)/4);s.rb*=1-.45*d;s.rt*=1-.4*d;s.H-=6*d} // it draws in before it bursts
    if(k>=60){const b=(k-59)/7;s.burst=b;s.rb*=1+b*2.4;s.rt*=1+b*1.5}
    return s};
  const layer=(s,u)=>[s.x+s.lean*u*u,s.y-u*s.H,s.rb+(s.rt-s.rb)*u**1.2];
  // side 1 = the near half of each turn (drawn in front), -1 = the far half (drawn behind the student and the monster)
  const funnel=(p,k,s,side)=>{const a0=spin(k),n=Math.max(1,Math.round(s.H/4.8)),b=s.burst||0;
    for(let j=0;j<=n;j++){const u=j/n,[cx,y,rx]=layer(s,u),ry=Math.max(1.5,rx*.24),ns=2;
      for(let q=0;q<ns;q++){if(b&&R(j*5+q,31)<b*1.4)continue;const L=(1.5+R(j*5+q,32)*.9)*(1-b*.5),h=a0*(1.25-u*.45)+j*1.9+q*6.283/ns;
        for(let a=0;a<L;a+=.8/rx){const A=h-a,sn=Math.sin(A);if((sn>=0?1:-1)!==side)continue;const f=1-a/L,X=cx-Math.cos(A)*rx,Y=y+sn*ry;
          p(X,Y,side<0?(f>.6?SNOW[1]:SNOW[0]):f>.85?SNOW[3]:f>.45?SNOW[2]:f>.2?SNOW[1]:SNOW[0]);if(side>0&&f>.7&&rx>9)p(X,Y+1,SNOW[2])}}}};
  const motes=(p,k,s,side)=>{const a0=spin(k),b=s.burst||0;for(let i=0;i<24;i++){const u=R(i,33),A=a0*(1.4-u*.5)+R(i,34)*6.283,sn=Math.sin(A);if((sn>=0?1:-1)!==side||b&&R(i,36)<b*1.2||k<10+i*.6)continue;
    const[cx,y,rx]=layer(s,u),r=rx*(.5+R(i,35)*.45);p(cx-Math.cos(A)*r,y+sn*r*.24,side>0?SNOW[3]:SNOW[1])}};
  // what flies out of it: layer, the angle it is let go at (near side, right or left), shard or clump, where it strikes
  const SHOTS=[[.4,.12,1,-12,-6],[.6,.18,0,6,-12],[.25,.1,1,-10,6],[.5,.16,0,9,-2]];
  const shot=(k,m,i)=>{const[u,ra,,dx,dy]=SHOTS[i],t=BH[i]-4,A=spin(k)*1.1+ra*Math.PI-spin(t)*1.1,s=storm(Math.min(k,t),m);if(!s)return null;const[cx,y,rx]=layer(s,u),r=rx*.95;
    return[cx-Math.cos(A)*r,y+Math.sin(A)*r*.24,Math.sin(A),m-4+dx,G-22+dy]};
  const shots=(p,k,m,side)=>SHOTS.forEach((o,i)=>{const t=BH[i]-4;if(k<17+i*2||k>=BH[i])return;const q=shot(k,m,i);if(!q)return;
    if(k<t){if((q[2]>=0?1:-1)!==side)return;if(k<20+i*2){glint(p,k-17-i*2,q[0],q[1],2,o[2]?ICE:SNOW);return}o[2]?shard(p,q[0],q[1],-spin(k)*1.1):clump(p,q[0],q[1]);return}
    if(side<0)return;const P=shot(t,m,i),f=(k-t)/4,at=v=>{const w=1-v,mx=P[0]+(P[3]-P[0])*.55,my=Math.max(P[1],P[4])+8;return[w*w*P[0]+2*w*v*mx+v*v*P[3],w*w*P[1]+2*w*v*my+v*v*P[4]]}; // let go: it swings on round the near side and into the monster
    for(let z=1;z<7;z++){const[a,b]=at(Math.max(0,f-z*.05));p(a,b,z<3?SNOW[3]:SNOW[1]);if(z<4)p(a,b+1,SNOW[2])}const[x,y]=at(f),[x0,y0]=at(Math.max(0,f-.1));o[2]?shard(p,x,y,Math.atan2(y-y0,x-x0)):clump(p,x,y,3.6)});

  const UP={body:[0,-2],hand:[29,4],farHand:[22,10],face:'shout',cape:-1},POINT={body:[3,1],hand:[25,17],blade:-12,near:[-2,0],far:[5,0],farHand:[14,24],face:'shout'};
  const TURN=[[-35,0],[-62,1],[-95,1],[-125,1],[-140,1],[-118,0],[-88,0],[-60,0]]; // one turn of the sword over the head: angle, and whether it is on the far side
  S.blizzard={len:82,hits:BH,hit:BH[0],flash:60,shake:[60,5],
    hero:[[{body:[-2,3],hand:[13,26],blade:165,near:[-2,0],far:[1,0],farHand:[18,27],cape:-1,face:'shout'},4],[{body:[0,-1],hand:[24,13],blade:-80,farHand:[22,18],face:'shout',cape:-2},2],
      ...[2,1].flatMap((d,r)=>TURN.map(([a,b],i)=>[{...UP,blade:a,behind:!!b,body:[0,-2+(i%4===2?1:0)],cape:r*2-1},d])),
      [{body:[-2,-1],hand:[19,7],blade:-165,behind:true,farHand:[20,12],face:'shout',cape:-2},1],[{body:[7,2],hand:[24,24],blade:22,near:[-3,0],far:[9,0],farHand:[11,25],cape:6,face:'shout'},1],[{body:[7,2],hand:[24,25],blade:28,near:[-3,0],far:[9,0],farHand:[11,25],cape:7,face:'shout'},7],
      [{...POINT,body:[5,2],cape:6},3],...[0,1,2].map(i=>[{...POINT,cape:i%2?5:3},4]),[{...POINT,body:[1,1],hand:[22,13],blade:-62,cape:2},6],
      [{...POINT,body:[5,1],hand:[26,18],blade:-4,cape:7},2],[{...POINT,body:[2,1],hand:[25,19],blade:-4,cape:8,head:[-1,0]},4],[{body:[0,2],hand:[20,27],cape:4},4],[{cape:1},12]],
    under(p,k,m){const s=storm(k,m);if(!s)return;funnel(p,k,s,-1);motes(p,k,s,-1);shots(p,k,m,-1)},
    fx(p,k,m){if(k>=82)return;const s=storm(k,m);
      if(k>=5&&k<28)for(let i=0;i<44;i++){const t0=5+R(i,60)*14,u=(k-t0)/8;if(u<0||u>=1)continue; // the snow in the sky is pulled in, turning
        const th=Math.PI*(.95+R(i,61)*1.1),r0=40+R(i,62)*50,at=v=>{const r=r0*(1-v)**1.3+5,a=th+v*1.7;return[BX+Math.cos(a)*r*1.25,36+Math.sin(a)*r*.7]};
        for(let z=3;z>=0;z--){const[x,y]=at(Math.max(0,u-z*.05));p(x,y,z?SNOW[z>1?0:1]:u<.3?SNOW[2]:SNOW[3]);if(!z&&i%3===0){p(x+1,y,SNOW[2]);p(x,y+1,SNOW[1])}}}
      if(k>=34&&k<64){const n=Math.round(16*Math.min(clamp((k-33)/8),clamp((64-k)/7)));for(let i=0;i<n;i++){const v=9+R(i,40)*6,l=5+R(i,41)*9,x=52+(k*v+R(i,42)*200)%160,y=14+R(i,43)*(G-12); // the wind runs from the student to the monster
        for(let q=0;q<l;q++)p(x-q,y-q*.18,q<2?SNOW[3]:q<l*.6?SNOW[2]:SNOW[1])}}
      if(s){funnel(p,k,s,1);motes(p,k,s,1)}shots(p,k,m,1);
      slash(p,k-31,{x:HA+38,y:G-26,r:22,w:7,from:-90,to:40,c:SNOW,sweep:1,life:5}); // the throw
      for(let k2=32;k2<40;k2+=2)puff(p,k-k2,storm(k2,m).x,G+1,4+(k2-30)*.4,SNOW,k2); // it kicks up snow as it goes
      SHOTS.forEach((o,i)=>{const b=k-BH[i],x=m-4+o[3],y=G-22+o[4];hit(p,b,x,y,o[2]?14:12,o[2]?ICE:SNOW,o[2]?-.6:.4);bits(p,b,x,y,14,o[2]?ICE:SNOW,{sp:3,up:2,seed:70+i*5,life:11});if(!o[2])puff(p,b,x,y+4,6,SNOW,i)});
      // the burst: the last and biggest blow, a gust both ways and snow thrown up
      {const b=k-60,x=m-4;hit(p,b,x,G-24,24,ICE,0);ring(p,b,x,G+2,12,72,SNOW,.22,9);bits(p,b,x,G-22,40,SNOW,{sp:6,up:3.5,life:16,seed:44});bits(p,b,x,G-22,16,ICE,{sp:5,up:2.5,life:14,seed:47});
        for(const d of[-1,1])puff(p,b-1,x+d*30,G,9,SNOW,d+5);
        if(b>=0&&b<6)for(let i=0;i<12;i++){const d=i%2?1:-1,y=G-6-R(i,45)*46,l=(14+R(i,46)*14)*(1-b/7),x0=x+d*(12+b*(13+R(i,47)*5));for(let q=0;q<l;q++)p(x0+d*q*-1,y,q<3?SNOW[3]:q<l*.6?SNOW[2]:SNOW[1])}}
      // then the snow it threw up comes down, and is gone a flake at a time
      for(let i=0;i<30;i++){const t0=61+R(i,50)*3,b=k-t0;if(b<0)continue;const x1=m-4+(R(i,51)-.5)*130,top=G-56+R(i,52)*26,land=G+1+Math.floor(R(i,53)*6),fall=8+R(i,54)*5,stay=1+Math.floor(R(i,55)*3);
        let x,y;if(b<3){const e=out(b/3);x=m-4+(x1-m+4)*e;y=G-22+(top-G+22)*e}else{const v=(b-3)/fall;if(v>1+stay/fall)continue;x=x1+Math.sin(b*.5+i)*2;y=Math.min(land,top+(land-top)*v*v*.4+(land-top)*v*.6)}
        p(x,y,i%3?SNOW[3]:SNOW[2]);if(i%4===0&&y<land)p(x+1,y,SNOW[2])}}};

  // ======== Snow fort: the sword is driven into the snow, the bottom row of blocks heaves up out of it, more blocks spring
  // out and drop onto the stack with weight, and a cap of fresh snow settles on top. A half kamakura in front of the student
  const FX=HA+42,FW=38,WD='#4a5f96'; // the wall's left edge and width; its outline
  const key=(x,y)=>(y+16)*512+x+16,kx=q=>q%512-16,ky=q=>Math.floor(q/512)-16;
  // seen from the side: low where the student stands behind it, curving up to a flat top, rounded at the far corner
  const tall=x=>x<16?8+13*Math.sqrt(1-((16-x)/16)**2):x>FW-4?21-(4-Math.sqrt(16-(x-FW+4)**2))*1.4:21;
  // cut into blocks, 7 rows high and 10 wide, each row offset by half: every block lit from the upper left
  const BR=(()=>{const L=new Map();for(let x=0;x<FW;x++)for(let y=G+3-Math.round(tall(x));y<=G+2;y++){const r=Math.floor((G+2-y)/7),c=Math.floor((x+(r%2)*5)/10),id=r*10+c;if(!L.has(id))L.set(id,{r,c,px:[]});L.get(id).px.push([FX+x,y])}
    const B=[...L.values()].sort((a,b)=>a.r-b.r||a.c-b.c);for(const b of B)if(b.px.length<14){const n=B.filter(o=>o!==b&&o.r===b.r&&o.px.length>=14).sort((o,q)=>Math.abs(o.c-b.c)-Math.abs(q.c-b.c))[0];if(n){n.px.push(...b.px);b.px=[]}}
    const out=B.filter(b=>b.px.length);out.forEach((b,i)=>{const own=new Set(b.px.map(([x,y])=>key(x,y)));b.i=i;b.cx=b.px.reduce((a,q)=>a+q[0],0)/b.px.length;b.y1=Math.max(...b.px.map(q=>q[1]));
      b.px=b.px.map(([x,y])=>[x,y,!own.has(key(x,y-1))?'#ffffff':!own.has(key(x-1,y))?'#f4f9ff':!own.has(key(x,y+1))?'#9db4dc':!own.has(key(x+1,y))?'#b9cdec':R(x*7+y*13,9)<.07?'#c4d8f3':'#e2eefc'])});
    let n=[0,0,0];for(const b of out){b.t=[7,12,18][b.r]+n[b.r]*[1.5,1.8,2][b.r];n[b.r]++}return out})(); // when each block comes up
  const CAP=Math.ceil(Math.max(...BR.map(b=>b.t+(b.r?6:3)))),FL=CAP+10; // the cap goes on when the last block has landed
  // the blocks as pixels: place(b) = [dx,dy,lowest row drawn] or nothing; cap = how much of the snow cap is on (0-1); dmg = 0-3
  const build=(place,cap,dmg,rub=dmg>1)=>{const m=new Map();for(const b of BR){const q=place(b);if(!q)continue;const dx=Math.round(q[0]),dy=Math.round(q[1]),cl=q[2]==null?999:q[2];for(const[x,y,c]of b.px)if(y+dy<=cl)m.set(key(x+dx,y+dy),c)}
    if(cap>0)for(let x=FX;x<FX+FW;x++){if(Math.abs(x-FX-FW/2)>FW/2*cap+.5)continue;let y=null;for(let Y=G-26;Y<G+3;Y++)if(m.has(key(x,Y))){y=Y;break}if(y==null)continue; // fresh snow over the top, in lumps
      const th=1+(R(x,14)>.55?1:0)+(Math.abs(x-FX-24)<6?1:0);for(let j=0;j<=th;j++)m.set(key(x,y-j),'#ffffff');if(R(x,15)<.35)m.set(key(x,y+1),'#f4f9ff')}
    const SH={'#ffffff':'#e2eefc','#f4f9ff':'#d5e3f8','#e2eefc':'#c4d8f3','#c4d8f3':'#b3cbef','#b9cdec':'#9db4dc','#9db4dc':'#8fa9d6'};
    m.forEach((c,q)=>{const x=kx(q)-FX,y=ky(q)-G;if(x>=FW-2||x===FW-3&&(x+y)%2)m.set(q,SH[c]||c)}); // the side away from the light a shade darker
    if(dmg>0){for(const[x,y,r]of dmg>1?[[36,-19,2.4],[38,-9,3.6]]:[[36,-19,2.4]])for(const q of[...m.keys()])if(Math.hypot(kx(q)-FX-x,ky(q)-G-y)<=r)m.delete(q); // bites knocked out of it
      if(rub)for(const[x,y,r]of[[41,1,1.6],[45,2,1.1]])for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(Math.hypot(i,j*1.3)<=r)m.set(key(FX+x+i,G+y+j),j<0?'#ffffff':'#c4d8f3')} // and lying at its foot
    return m};
  const CRACKS=[[1,[[33,-10],[32,-8],[33,-7],[31,-5]]],[1,[[35,-3],[34,-1],[35,1]]],[2,[[24,-19],[23,-16],[25,-14],[24,-11],[26,-8],[25,-5],[27,-2],[26,1]]],[2,[[9,-6],[10,-3],[8,0]]],[2,[[29,-18],[31,-15],[30,-13]]],[3,[[14,-14],[16,-10],[15,-6],[17,-2]]]];
  const paint=(p,m,dmg,jx=0,sh=1)=>{if(sh)for(let x=FX+FW-6;x<FX+FW+6;x++)for(let y=G+1;y<G+4;y++)if((x+y)%2||x<FX+FW+2)p(x+jx,y,'#b7caea'); // its shadow on the snow
    m.forEach((c,q)=>{for(const d of[1,-1,512,-512])if(!m.has(q+d))p(kx(q+d)+jx,ky(q+d),WD)});m.forEach((c,q)=>p(kx(q)+jx,ky(q),c));
    for(const[l,P]of CRACKS){if(dmg<l)continue;for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1],n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let s=0;s<=n;s++){const x=FX+Math.round(a+(c-a)*s/n),y=G+Math.round(b+(d-b)*s/n);
      if(m.has(key(x,y))){p(x+jx,y,WD);if(m.has(key(x+1,y)))p(x+1+jx,y,'#ffffff')}}}}};
  const whole=()=>[0,0],SX=FX+15; // SX: where the sword goes in
  S.fort={len:FL,
    hero:[[{body:[0,-1],hand:[24,13],blade:-80,farHand:[22,18],face:'shout',cape:-2},2],[{body:[-1,-2],hand:[24,10],blade:-95,farHand:[22,16],near:[0,-1],far:[0,-2],face:'shout',cape:-3},3],
      [{body:[5,4],hand:[27,28],blade:62,near:[-3,0],far:[7,0],farHand:[22,27],cape:6,face:'shout'},1],[{body:[4,5],hand:[26,29],blade:70,near:[-3,0],far:[6,0],farHand:[23,28],cape:4,face:'shout'},16],
      [{body:[3,3],hand:[25,27],blade:50,near:[-2,0],far:[5,0],farHand:[22,27],cape:2,face:'calm'},4],[{body:[0,1],hand:[21,26],blade:-20,cape:1},4],[{cape:2,face:"happy"},FL-30]],
    fx(p,k,m,h){if(k>=FL)return;const cap=k<CAP?0:[.35,.7,1][Math.min(2,k-CAP)];
      hit(p,k-6,SX,G,8,SNOW,0);puff(p,k-6,SX,G+2,6,SNOW,3);bits(p,k-6,SX,G-2,14,SNOW,{sp:2.6,up:2.4,seed:21});ring(p,k-6,SX+4,G+2,4,30,SNOW,.3,8); // the sword goes in
      if(h)paint(p,build(b=>{const f=k-b.t;if(f<0)return null;if(!b.r)return[0,[5,1.5,-1,0][Math.min(3,Math.floor(f))],G+2]; // the bottom row heaves up out of the snow
        if(f<5){const u=f/5,x0=b.cx+8,y0=G+8,by=b.y1-3;return[x0+(b.cx-x0)*u-b.cx,y0+(by-y0)*u-4*13*u*(1-u)-by]}return[0,f<6?1:0]},cap,0),0,0,k>=13); // the rest spring out of it and drop on with weight
      BL_FX(p,k);puff(p,k-CAP,FX+FW/2,G-21,5,SNOW,7);glint(p,k-CAP-2,FX+FW/2+3,G-22,4,ICE)},
    // while it stands: left = blows it can still take (3, 2, 1, then 0 when broken), at = when it last took one
    stay(p,t,left,at,o){if(o.he&&o.he[2]==='fort'&&t-o.he[0]<FL)return;const f=at==null?99:t-at;
      if(left<=0){if(f>=22)return; // it falls apart: the top blocks tip and drop, the rest slump, and each goes up in a puff
        const bt=b=>[6,4,2][b.r]+b.c*.75+R(b.i,17)*.6,gone=b=>[1,3,4][b.r],sp=b=>(b.cx-FX-FW/2)*.1;
        paint(p,build(b=>{const g=f-bt(b);if(g<0)return[f<5?[-2,1,-1,1,0][f]:0,0];if(g>=gone(b))return null;return[sp(b)*g,b.r?Math.min(G+2-b.y1,.8*g*g+g):1]},f<2?1:0,2,0),f<4?3:2,0,f<7);
        for(const[x,r]of[[41,1.6],[45,1.1]])puff(p,f-2,FX+x,G+2,3+r,SNOW,x); // the rubble at its foot goes too
        BR.forEach(b=>{const g=f-bt(b)-gone(b);puff(p,g,b.cx+sp(b)*gone(b),G-1,b.r?6:7,SNOW,b.i+40);bits(p,g,b.cx,G-3,6,SNOW,{sp:2,up:1.6,seed:50+b.i,life:8})});
        hit(p,f,FX+FW,G-12,12,SNOW,.3);return}
      const dmg=3-left,jx=f<5?[-2,1,-1,1,0][f]:0,m=build(whole,1,dmg);paint(p,m,dmg,jx);
      if(f<12){hit(p,f,FX+FW,G-12,9,SNOW,.3);bits(p,f,FX+FW,G-12,14,SNOW,{sp:2.6,up:2.2,dir:1.2,seed:60+left,life:10});puff(p,f-1,FX+FW-3,G+1,5,SNOW,left)} // a blow lands: chips fly and it jolts
      else{const n=Math.floor(t/17),q=t-n*17-Math.floor(R(n,3)*9),x=FX+3+Math.floor(R(n,5)*(FW-6));if(R(n,4)<.7&&q>=0&&q<7){let y=G-26;while(y<G&&!m.has(key(x,y)))y++;glint(p,q,x,y,2,ICE)}}}}; // now and then a glint of ice
  // the snow each block comes out of, and the puff when it lands
  const BL_FX=(p,k)=>BR.forEach(b=>{const f=k-b.t;if(b.r){puff(p,f,b.cx+8,G+3,4,SNOW,b.i);puff(p,f-5,b.cx,b.y1+1,4,SNOW,b.i+9)}else{puff(p,f-1,b.cx,G+2,4,SNOW,b.i);bits(p,f,b.cx,G-4,5,SNOW,{sp:1.6,up:1.8,seed:30+b.i,life:8})}});
})();
