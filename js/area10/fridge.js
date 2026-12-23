'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The abominable fridge: nobody has defrosted it since before you were born. The ice has grown fur, the fur has grown arms, and what was
// forgotten on the shelves pays rent. It talks with the letter magnets on its door, and it only knows short words.
// arrive:  an old fridge slides in and stands there, quite innocent. Something knocks, from inside. Fur, arm, arm; the magnets find their places.
// idle:    somebody in the freezer pushes the door open to look at you. OOPS. A big blue finger pushes it shut again.
// blizzard: eyes and letters slide down out of the way, it shivers, and the little door at the top flies open: winter comes out of it.
// vacuum:  the big door opens, and it was a mouth. All the air goes in, the flour, the spoons; it leaps, and slams. BAM.
// hurt:    the magnets jump off, both doors fly open, and it grabs everything back.
// escape:  it has started to drip. The lodgers have had enough: out they come, the cheese, the pudding and the milk, and carry their house away.
{
  const C={mint:['#10506a','#24929e','#62d0c6','#d2fcee'],side:['#0c3a54','#176a80','#2f9ca2','#7cd8cc'],fur:['#5a78b8','#a2c2ec','#e2f0fe','#ffffff'],skin:['#1e3a86','#3a6cc8','#6ca6f0','#b8dcff'],chrome:['#48507a','#8e9abe','#d6def0','#ffffff'],ice:['#2c5ea8','#5ca4e0','#a8dcfa','#f0fcff'],
    red:['#8a1228','#d8283c','#ff5c58','#ffb0a0'],yel:['#a85c10','#eca020','#ffd63c','#fff4a8'],grn:['#1c6a3a','#3cae48','#86dc58','#dcffb0'],pnk:['#a02a68','#ea5a98','#ff9cc0','#ffdcea'],org:['#9c3c10','#ea6c1c','#ff9e3c','#ffdc9c'],pur:['#4c2a8a','#8450d0','#b48cf4','#e4d4ff'],cream:['#9a8ab0','#d8cce0','#fbf4ea','#ffffff'],brn:['#4a2418','#8a4a28','#c07c44','#f0bc7c'],ink:'#161026',deep:'#142456'};
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const lit=(nx,ny,d)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-d));return l>.82?3:l>.32?2:l>-.12?1:0};
  const rod=(T,P,f,sep=1)=>{const M=new Map(),fn=typeof f==='function'?f:t=>f[t];let s=0;for(let i=0;i<P.length-1;i++){const[ax,ay,ar]=P[i],[bx,by,br]=P[i+1],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w+1;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w+1;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/L/L),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=y*400+x,q=M.get(k);if(q&&q[0]<=d)continue;M.set(k,[d,x,y,fn(lit(ex,ey,d),s+L*t,(ex*-dy+ey*dx)/L,x,y)])}s+=L}
    return T.part([...M.values()].map(v=>[v[1],v[2],v[3]]),sep)};
  const oval=(T,x,y,rx,ry,f,sep=1)=>{const o=[];for(let j=-Math.ceil(ry);j<=ry+1;j++)for(let i=-Math.ceil(rx);i<=rx+1;i++){const a=i/rx,b=j/ry,d=a*a+b*b;if(d<=1){const c=typeof f==='function'?f(lit(a,b,d),a,b,d,x+i,y+j):f[lit(a,b,d)];if(c)o.push([x+i,y+j,c])}}return T.part(o,sep)};
  // turn and stretch a whole sheet about its foot
  const spin=(S,B,a,px,py,qx,qy,sx=1,sy=1)=>{const r=rad(-a),c=Math.cos(r),s=Math.sin(r),o=[];for(let y=1;y<111;y++)for(let x=1;x<199;x++){const u=x-qx,v=y-qy,g=B.g[Math.round(py+(u*s+v*c)/sy)],k=g&&g[Math.round(px+(u*c-v*s)/sx)];if(k)o.push([x,y,k])}S.part(o,0)};
  const bez=(a,b,c,r0,r1,n=14)=>Array.from({length:n+1},(_,i)=>{const u=i/n,v=1-u;return[v*v*a[0]+2*v*u*b[0]+u*u*c[0],v*v*a[1]+2*v*u*b[1]+u*u*c[1],mix(r0,r1,u)]});
  const FONT={A:'01110 10001 10001 11111 10001 10001 10001',B:'11110 10001 10001 11110 10001 10001 11110',C:'01111 10000 10000 10000 10000 10000 01111',D:'11110 10001 10001 10001 10001 10001 11110',E:'11111 10000 10000 11110 10000 10000 11111',H:'10001 10001 10001 11111 10001 10001 10001',I:'111 010 010 010 010 010 111',L:'10000 10000 10000 10000 10000 10000 11111',M:'10001 11011 10101 10101 10001 10001 10001',N:'10001 11001 10101 10101 10011 10001 10001',O:'01110 10001 10001 10001 10001 10001 01110',P:'11110 10001 10001 11110 10000 10000 10000',R:'11110 10001 10001 11110 10100 10010 10001',S:'01111 10000 10000 01110 00001 00001 11110',U:'10001 10001 10001 10001 10001 10001 01110',W:'10001 10001 10001 10101 10101 11011 10001',Y:'10001 10001 01010 00100 00100 00100 00100','!':'11 11 11 11 11 00 11'};
  const LC=[C.red,C.yel,C.pnk,C.org,C.pur,C.grn];
  // the lodgers. f: how they feel ('' calm, 'o' alarmed), leg: walking phase or -1 for none
  const lodger=(T,who,x,y,f='',leg=-1)=>{const eye=(a,b)=>{T.part([[x+a,y+b,'#ffffff'],[x+a+1,y+b,'#ffffff'],[x+a,y+b+1,'#ffffff'],[x+a+1,y+b+1,'#ffffff'],[x+a,y+b+2,'#ffffff'],[x+a+1,y+b+2,'#ffffff'],[x+a,y+b+(f==='o'?1:1),C.ink],[x+a,y+b+(f==='o'?1:2),C.ink]],0)};
    if(leg>=0)for(const s of[-1,1]){const l=Math.sin(leg+(s>0?3.14:0));rod(T,[[x+s*3,y-2,1],[x+s*3+l*3,y+4-Math.max(0,Math.cos(leg+(s>0?3.14:0)))*2,1.1],[x+s*3+l*3-1.4,y+4-Math.max(0,Math.cos(leg+(s>0?3.14:0)))*2,1]],[C.ink,C.ink,C.ink,C.ink],0)}
    if(who==='cheese'){const o=[];for(let i=-9;i<=8;i++){const h=5+(i+9)*.5;for(let j=0;j<h;j++)o.push([x+i,y-j,j>h-2.4?C.yel[3]:((i+7)**2+(j-3)**2<4||(i-5)**2+(j-3)**2<5)?C.yel[0]:C.yel[j<2?1:2]])}T.part(o,1);for(let i=-7;i<9;i+=2){const h=5+(i+9)*.5,n=3+(i*7&3);for(let j=0;j<n;j++)T.part([[x+i+(j>1?(i&2?1:-1):0),y-h+2-j,C.grn[j>1?3:i%4?2:1]],[x+i+1,y-h+2-j*.6,C.grn[1]]],0)}eye(-3,-8);eye(1,-8)}
    if(who==='pudding'){const o=[];for(let j=0;j<13;j++){const w=8-j*.3;for(let i=-w;i<=w;i++)o.push([x+i,y-j,j>9?(i<0?C.brn[2]:C.brn[1]):j>7&&Math.sin(i*1.3)>.1?C.brn[1]:i<-w*.5?C.yel[3]:i>w*.5?C.yel[1]:C.yel[2]])}T.part(o,1);oval(T,x,y-15,2.4,2.4,C.red);eye(-4,-7);eye(1,-7);T.part([[x-2,y-2,C.brn[0]],[x-1,y-3,C.brn[0]],[x,y-2,C.brn[0]]],0)}
    if(who==='milk'){const o=[];for(let j=0;j<16;j++)for(let i=-5;i<=5;i++){if(j>11&&Math.abs(i)>5-(j-11))continue;o.push([x+i,y-j,j>11?C.skin[i<0?3:2]:j<3?C.skin[2]:i>2?C.cream[1]:C.cream[3]])}for(let i=-2;i<=2;i++)o.push([x+i,y-16,C.skin[2]],[x+i,y-17,C.skin[3]]);T.part(o,1);eye(-4,-9);eye(0,-9)}
    if(who==='fish'){const o=[];for(let j=0;j<11;j++)for(let i=-9;i<=9;i++)o.push([x+i,y-j,j>8||i<-7?C.ice[3]:i+j*2===4||i+j*2===6?C.ice[3]:C.ice[2]]);T.part(o,1);oval(T,x-1,y-5,5,3,C.org,0);T.part([[x+5,y-7,C.org[1]],[x+5,y-6,C.org[2]],[x+5,y-5,C.org[1]],[x+5,y-4,C.org[2]],[x+5,y-3,C.org[1]],[x+4,y-5,C.org[1]],[x-4,y-6,'#ffffff'],[x-3,y-6,C.ink]],0)}};
  const L=108,R=161,SD=11,W=R-L,TOP=15,F0=18,F1=42,D0=46,D1=87,FT=89;
  // a door that turns on its right edge. face(T): the outside at its real place; back(T): the inside, mirrored
  const door=(B,y0,y1,th,face,back)=>{if(th<2){face(B);return}const T=bossSheet(),c=Math.cos(rad(th)),s=Math.sin(rad(th)),o=[],m=(y0+y1)/2,w=W*Math.abs(c);(c>0?face:back)(T);
    for(let i=0;i<=w;i++){const u=w<1?0:i/w,x=c>0?R-i:R+i,k=1+s*.16*u;for(let y=Math.floor(m-(m-y0)*k);y<=m+(y1-m)*k;y++){const q=T.g[Math.round(m+(y-m)/k)],z=q&&q[Math.round(R-u*W)];if(z)o.push([x,y,z])}}
    // its thickness
    const ex=c>0?R-w:R+w,k=1+s*.16,t=1+s*4;for(let i=0;i<t;i++)for(let y=Math.floor(m-(m-y0)*k)+1;y<m+(y1-m)*k-1;y++)o.push([c>0?ex-i:ex+(i-t+1),y,i<1?C.mint[3]:i<t-1?C.cream[y%6<1?1:2]:C.mint[1]]);B.part(o,1)};
  const panel=(T,y0,y1,rt,rb)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=L;x<=R;x++){const a=Math.min(x-L,R-x),t=y-y0,b=y1-y,r=t<b?rt:rb,q=Math.min(t,b);if(a<r&&q<r&&Math.hypot(r-a,r-q)>r+.3)continue;const u=(x-L)/W,h=x-L<2||t<2?3:x-L<5||t<4?2:R-x<3||b<2?0:R-x<7||b<4?1:2;o.push([x,y,Math.abs(u-.2-(y-y0)*.004)<.035&&t>5&&b>6?C.mint[3]:Math.abs(u-.29-(y-y0)*.004)<.012&&t>5&&b>6?C.mint[3]:C.mint[h]])}T.part(o,1)};
  const handle=(T,y0,y1)=>rod(T,[[L+5,y0,2],[L+4,y0+3,2.2],[L+4,y1-3,2.2],[L+5,y1,2]],C.chrome,1);
  const SCAT=[[-3,43,40],[7,24,-60],[8,10,80],[-14,24,-30],[4,44,100],[-14,-6,-70],[14,16,50],[-30,8,20]];
  function draw(p){
    const{lean,sx,sy,fz,dr,ey,eyes,lk,brow,word,wy,fur,a0,a1,h0,h1,feet,mag,off,shiver,who,peek,carry,wet,gone,inh,lamp}=p,S=bossSheet();if(gone)return S.done();
    const B=bossSheet(),up=carry*11,q=k=>Math.sin(shiver*TAU_+k);
    // ---- the lodgers carry their house
    if(carry>.02){lodger(B,'cheese',121,FT+4,'',p.step);lodger(B,'pudding',141,FT+4,'',p.step+2);lodger(B,'milk',160,FT+4,'',p.step+4)}
    const H=bossSheet();
    // an arm: a shaggy sleeve of frost and a blue hand. h: 'fist','open','point'
    const arm=(T,s,h,g,far)=>{const sh=far?[R+SD-3,50]:[L+3,51],e=[s[0],s[1]],dx=e[0]-sh[0],dy=e[1]-sh[1],D=Math.hypot(dx,dy)||1,b=Math.max(0,Math.sqrt(Math.max(0,38*38-D*D)))*.55,w0=cl(-dy/14),m=[(sh[0]+e[0])/2+(far?1:-1)*b*mix(Math.abs(dy)/D,1.15,w0),(sh[1]+e[1])/2+mix((far?-1:1)*b*dx/D+3,b*.5,w0)];if(fur<.35)return;
      const P=bez(sh,m,e,6.4*fur,5.2*fur,12),lx=e[0]-m[0],ly=e[1]-m[1],l=Math.hypot(lx,ly)||1,ux=lx/l,uy=ly/l,hx=e[0]+ux*5,hy=e[1]+uy*5;
      // hand
      const sk=C.skin;for(const[a,n]of h==='point'?[[0,11]]:h==='open'?[[-38,8],[-10,9.6],[18,9],[62,7]]:[]){const r=Math.atan2(uy,ux)+rad(a*(far?-1:1));rod(T,[[hx+Math.cos(r)*3,hy+Math.sin(r)*3,2.7],[hx+Math.cos(r)*n,hy+Math.sin(r)*n,2.3]],sk,1);T.part([[hx+Math.cos(r)*(n+1),hy+Math.sin(r)*(n+1),'#ffffff'],[hx+Math.cos(r)*(n+1),hy+Math.sin(r)*(n+1)+1,sk[3]]],0)}
      oval(T,hx,hy,6.2,5.8,sk);if(h!=='open'){const r=Math.atan2(uy,ux);for(const a of[-50,-14,22,56]){if(h==='point'&&a===-14)continue;oval(T,hx+Math.cos(r+rad(a))*4.6,hy+Math.sin(r+rad(a))*4.6,2.5,2.5,sk)}}
      // sleeve: locks that point down the arm
      for(let r=0;r<P.length;r+=2)for(const s of[-1,1]){const[x,y,w]=P[r],n=P[Math.min(P.length-1,r+1)],v=P[Math.max(0,r-1)],tx=n[0]-v[0],ty=n[1]-v[1],z=Math.hypot(tx,ty)||1,nx=-ty/z*s,ny=tx/z*s,wg=q(r)*.6;rod(T,[[x+nx*w*.45,y+ny*w*.45,3.2*fur],[x+nx*(w+2.2)+tx/z*5+wg,y+ny*(w+2.2)+ty/z*5+2,.6]],s*nx+ny>0?[C.fur[0],C.fur[0],C.fur[1],C.fur[1]]:C.fur,.6)}
      rod(T,P,(t,u,o,x,y)=>((u*.45+Math.abs(o)*2.4+(o>0?1.4:0))%3)<.8?C.fur[Math.max(0,t-1)]:C.fur[t],0)};
    arm(H,a1,h1,0,1);
    // ---- feet
    if(feet>.05&&carry<.5)for(const[x,s]of[[L+12,0],[R-4,1]]){const l=p['f'+s];oval(H,x-3,FT+3-l,9,4.4,(t,i,j)=>i<-.35?C.skin[t]:C.fur[t]);for(const d of[-9,-6,-3])oval(H,x-3+d*.9,FT+5-l,2.1,1.9,C.skin,.5);for(let i=-3;i<=4;i++)rod(H,[[x+i*2.2,FT-1-l*.5,2.4],[x+i*2.2-1,FT+3+(i&1)*1.2-l,.6]],i>1?[C.fur[0],C.fur[0],C.fur[1],C.fur[1]]:C.fur,.5)}
    // ---- the cabinet: side, rounded top, frame
    {const o=[];for(let y=TOP;y<=FT;y++)for(let x=R-8;x<=R+SD;x++){const a=R+SD-x,t=y-TOP;if(a<9&&t<9&&Math.hypot(9-a,9-t)>9.3||a<3&&FT-y<3&&a+FT-y<2)continue;const u=(x-R)/SD;o.push([x,y-Math.round(u*2),t<3?C.side[3]:u<.2?C.side[2]:u<.7?C.side[1]:C.side[0]])}H.part(o,1);
      for(let y=52;y<82;y+=5)H.part([[R+4,y,C.side[0]],[R+5,y,C.side[0]],[R+6,y,C.side[0]],[R+7,y,C.side[0]],[R+4,y+1,C.side[2]],[R+5,y+1,C.side[2]],[R+6,y+1,C.side[2]]],0);
      const f=[];for(let y=TOP;y<=FT;y++)for(let x=L-1;x<=R+1;x++){const a=Math.min(x-L+1,R+1-x),t=y-TOP;if(a<8&&t<8&&Math.hypot(8-a,8-t)>8.3)continue;f.push([x,y,t<2?C.mint[3]:x<L+1?C.mint[2]:y>FT-2?C.mint[0]:C.mint[1]])}H.part(f,1)}
    // ---- inside: winter. y0..y1, th = how far the door is open
    const hole=(y0,y1,big)=>{const o=[],x0=L+3,x1=R-2,V=p.suck;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const u=(x-x0)/(x1-x0),v=(y-y0)/(y1-y0),e=Math.min(x-x0,x1-x,y-y0,y1-y),g=Math.hypot(u-.5,(v-.12)*(big?1.2:.7));let c=e<2?C.cream[e<1?1:3]:g<.2?'#fff8d8':g<.36?C.ice[3]:g<.62?C.ice[2]:g<.86?C.ice[1]:C.ice[0];
        if(V>.02&&e>=2){const dx=(x-(x0+x1)/2)/(big?1:1.6),dy=(y-(y0+y1)/2)/1.1,r=Math.hypot(dx,dy),A=Math.atan2(dy,dx)+r*.19-p.vs*TAU_,z=Math.sin(A*3);if(r<27*V)c=r<7*V?C.ink:z>.5?C.ice[2]:z>-.2?C.skin[1]:C.deep}
        o.push([x,y,c])}H.part(o,0)};
    if(fz>3){hole(F0+1,F1-1,0);const f=[];for(let i=0;i<W-8;i++){const h=3+Math.sin(i*.4)*1.6+Math.sin(i*.9);for(let j=0;j<h;j++)f.push([L+5+i,F1-3-j,j>h-1.6?'#ffffff':C.fur[2]])}H.part(f,0);if(p.suck<.02||1){lodger(H,'fish',L+38,F1-4);}
      for(let i=0;i<8;i++)rod(H,[[L+7+i*5.6,F0+3,1.9],[L+7+i*5.6,F0+6+(i*5&3)*1.4,.6]],C.ice,.4)}
    if(peek>.02)lodger(H,'cheese',L+13-(1-peek)*-14,F1-3,'');
    if(dr>3){hole(D0+1,D1-1,1);const J=p.suck>.02?1:0;
      for(const y of J?[57]:[57,72]){const o=[];for(let x=L+5;x<=R-4;x++)o.push([x,y,'#ffffff'],[x,y+1,C.ice[1]]);if(!J||inh)H.part(o,0)}
      if(inh){const w=J?Math.sin(p.vs*TAU_*3)*1.5:0;lodger(H,'pudding',L+16+w,56,J?'o':'');lodger(H,'milk',L+40+w,J?84:71.4,J?'o':'');lodger(H,'cheese',L+(J?13:16)-w,J?82:71,J?'o':'')}
      const f=[];for(let i=0;i<W-8;i++){const h=4+Math.sin(i*.31)*2+Math.sin(i*.8);for(let j=0;j<h;j++)f.push([L+5+i,D1-3-j,j>h-1.7?'#ffffff':C.fur[2]])}H.part(f,0);
      // its teeth
      for(let i=0;i<7;i++){const x=L+8+i*6.2;rod(H,[[x,D0+3,2.9],[x,D0+8+(i%2)*3.4,.7]],C.ice,1);if(dr>60)rod(H,[[x+2,D1-3,2.8],[x+2,D1-7-((i+1)%2)*2.6,.7]],C.ice,1)}}
    // ---- the magnets, wherever they are now
    const M0=[0,1,2,3,4,5,6,7],sc=i=>{const[a,b,c]=SCAT[i%8];return[a*mag,b*mag,c*mag]};
    const eyeAt=i=>{const s=sc(i);return[L+(i?35.5:17)+s[0]+off[0],mix(33.5,61,ey)+s[1]+off[1]+(p.ej||0)*(i?1:-1)]};
    const paper=T=>{
        if(ey<.5){const o=[];for(let j=0;j<19;j++)for(let i=0;i<16;i++)o.push([L+30+i+j*.08,D0+23+j,j>17||i>14?C.cream[1]:j>13?C.fur[2]:'#fffaf0']);T.part(o,1);T.part([[36,8],[37,8],[38,8],[35,9],[39,9],[36,10],[37,10],[38,10],[35,11],[39,11],[34,12],[40,12],[35,13],[39,13],[36,13],[37,13],[38,13]].map(([a,b])=>[L+a,D0+22+b,C.skin[1]]),0);T.part([[36,9],[38,9]].map(([a,b])=>[L+a,D0+22+b,C.ink]).concat([[37,9.6]].map(([a,b])=>[L+a,D0+22+b,C.org[1]]),[[36,7],[37,7],[38,7],[37,6]].map(([a,b])=>[L+a,D0+22+b,C.red[1]])),0);oval(T,L+37,D0+23.5,2,2,C.red,1);
          // a shopping list
          const l=[];for(let j=0;j<14;j++)for(let i=0;i<10;i++)l.push([L+13+i-j*.06,D0+26+j,j%3===1&&i>1&&i<8-(j&2)?C.skin[2]:C.yel[3]]);T.part(l,1);oval(T,L+17.5,D0+26,1.8,1.8,C.grn,1)}};
    const OVER=ey<.35&&fz<3&&mag<.3,brows=(T,i)=>{const[x,y]=eyeAt(i),r=i?7.2:7.8,P=[],n=brow*(i?-1:1);for(let u=-3;u<=3;u++)P.push([x+u*2.8,y-r-2.6+n*u*.55-(9-u*u)*.3+1,Math.abs(u)>2.5?1.1:2.4-Math.abs(u)*.12]);rod(T,P,(t,l)=>l<1.6||l>16?C.brn[1]:C.yel[t],1)};
    const face=(T,w)=>{if(w==='d')paper(T);for(const i of[0,1]){const[x,y]=eyeAt(i),r=i?7.2:7.8;if((mix(33.5,61,ey)>46)!==(w==='d')&&mag<.3)continue;if(mag>=.3&&(y>46)!==(w==='d'))continue;
        oval(T,x,y,r+1.4,r+1.4,C.chrome,1);oval(T,x,y,r,r,(t,a,b,d)=>d>.84?C.cream[a+b<0?1:2]:'#ffffff',.5);
        if(eyes==='dizzy'){const o=[];for(let n=0;n<26;n++){const g=n*.5+p.dz*TAU_,z=n*.23;o.push([x+Math.cos(g)*z,y+Math.sin(g)*z,C.skin[0]])}T.part(o,0)}
        else if(eyes==='shut'||eyes==='happy'){for(let n=-r+2;n<=r-2;n++){const u=n/(r-2),d=eyes==='happy'?-(1-u*u)*3+1:(1-u*u)*2.4-.5;T.part([[x+n,y+d,C.ink],[x+n,y+d+1,C.ink]],0)}}
        else{const z=eyes==='wide'?2.7:3.3,a=x+lk[0]*(r-z-1.4),b=y+lk[1]*(r-z-1.4);oval(T,a,b,z,z,(t,i,j,d)=>C.ink,0);T.part(eyes==='wide'?[[a-1,b-1,'#ffffff']]:[[a-1,b-1,'#ffffff'],[a-1,b-2,'#ffffff'],[a-2,b-1,'#ffffff']],0);
          if(eyes==='half'||eyes==='glare'){const o=[];for(let j=-r;j<=r;j++)for(let n=-r;n<=r;n++){const l=eyes==='half'?-r*.18:-r*.2+(i?-1:1)*n*.42;if(n*n+j*j<=r*r&&j<l)o.push([x+n,y+j,j>l-1.4?C.ink:C.skin[j<-r*.4?1:2]])}T.part(o,0)}}
        if(!OVER)brows(T,i);}
      if(w==='d'){// the letters
        const g=[...word],ws=g.map(c=>FONT[c]?FONT[c].split(' ')[0].length*1.5+2.6:4),tot=ws.reduce((a,b)=>a+b,0)-2,yy=mix(D0+15,D0+30,ey)+wy;let x=L+27-tot/2;g.forEach((c,i)=>{const f=FONT[c];if(!f){x+=4;return}const s=sc(i+2),z=f.split(' '),wd=z[0].length*1.5,cx=x+wd/2+s[0]*.6,cy=yy+s[1]*.5+Math.abs(i-(g.length-1)/2)*-.9*p.arc+(p.lb?q(i*1.7)*p.lb:0),a=rad((i%2?7:-6)+s[2]),cs=Math.cos(a),sn=Math.sin(a),o=[],K=LC[(i*2+word.charCodeAt(0))%6];
          for(let v=-9;v<=9;v++)for(let u=-8;u<=8;u++){let on=0,h;for(const d of[-.36,.36])for(const g of[-.3,.3]){const e=Math.floor((u+d)*cs/1.5+(v+g)*sn/1.5+wd/3);h=Math.floor((-(u+d)*sn+(v+g)*cs)/1.5+3.5);if(z[h]&&z[h][e]==='1')on=1}if(on)o.push([Math.round(cx)+u,Math.round(cy)+v,K[v<-3?3:v>3?1:2]])}T.part(o,1);x+=ws[i]});
        // a strawberry for a nose, and somebody's drawing, much admired
        if(ey<.5&&mag<.5){const nx=L+27+off[0],ny=D0+3.5+off[1]*.3;oval(T,nx,ny+1,3.6,3.6,(t,a,b)=>((a*3|0)+(b*3|0))%3===1&&t>0?C.yel[2]:C.red[t]);T.part([[nx-2,ny-3,C.grn[1]],[nx-1,ny-3,C.grn[2]],[nx,ny-4,C.grn[1]],[nx+1,ny-3,C.grn[2]],[nx+2,ny-3,C.grn[1]]],.5)}
}};
    const freezer=T=>{panel(T,F0,F1,7,2);handle(T,F0+6,F1-3);face(T,'f')},main=T=>{panel(T,D0,D1,2,3);handle(T,D0+4,D0+22);if(fz<3||1)face(T,'d')};
    const inner=(y0,y1,big)=>T=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=L;x<=R;x++){const e=Math.min(x-L,R-x,y-y0,y1-y);o.push([x,y,e<2?C.chrome[1]:e<4?C.cream[3]:e<5?C.cream[0]:C.cream[2]])}T.part(o,0);if(big)for(const y of[56,72,85]){const o=[];for(let x=L+6;x<R-5;x++)for(let j=0;j<5;j++)o.push([x,y-j,j===4?C.chrome[3]:C.ice[2]]);
        if(y<60)for(const x of[14,24,34,44])oval(T,L+x,y-6,4,5,C.cream,1);else if(y<75){rod(T,[[L+14,y-4,4],[L+14,y-9,4],[L+14,y-12,1.8]],C.red,1);rod(T,[[L+27,y-4,4],[L+27,y-8,4],[L+27,y-12,2]],C.grn,1);rod(T,[[L+41,y-4,4.4],[L+41,y-9,4]],C.org,1)}T.part(o,.5)}};
    door(H,D0,D1,dr,main,inner(D0,D1,1));
    {const o=[];for(let x=L;x<=R;x++)for(let j=0;j<3;j++)o.push([x,F1+1+j,C.chrome[j===0?3:j===1?2:0]]);H.part(o,0)}
    door(H,F0,F1,fz,freezer,inner(F0,F1,0));
    // light under the door
    if(lamp>.05){const o=[];for(let x=L+3;x<R-2;x++)if((x*7)%5<lamp*5)o.push([x,F1+4,'#fffbe0'],[x,F1+5,C.ice[3]]);H.part(o,0)}
    // ---- the frost has grown fur: a mop over the top, down the sides
    if(fur>.03){const lock=(x,y,l,a,w,dk)=>{const g=rad(a+q(x*.3)*4),e=[x+Math.cos(g)*l*fur,y+Math.sin(g)*l*fur+wet*3];rod(H,[[x,y,w*Math.min(1,fur*1.3)],[(x+e[0])/2+1,(y+e[1])/2,w*.7*fur],[e[0],e[1],.6]],dk?[C.fur[0],C.fur[0],C.fur[1],C.fur[2]]:C.fur,.7)};
      for(let i=0;i<6;i++)lock(R+SD-1,TOP+8+i*5,9,70-i*3,3.6,1);
      for(let i=0;i<5;i++)lock(L+1,TOP+9+i*6,8+(i%2)*2,112+i*3,3.4,0);
      for(let i=10;i>=0;i--){const u=i/10,x=L+1+u*(W+SD-1);lock(x,TOP+2-Math.sin(u*3.14)*2,(i<2||i>8?11:5.5)+(i*5%4)*1.1,mix(122,62,u),4.2,u>.82)}
      for(let i=9;i>=0;i--){const u=i/9,x=L+5+u*(W+SD-10);lock(x,TOP,8+(i*3%4)*1.4,mix(205,335,u),4,u>.8)}
      const m=[];for(let i=0;i<=64;i++){const u=i/64,x=L+1+u*(W+SD-2),h=(5+Math.sin(u*3.14)*3+Math.sin(i*.9)*1)*fur;for(let j=0;j<h;j++)m.push([x,TOP+3-j,j>h-2?'#ffffff':(i*3+j*5)%11<2?C.fur[1]:C.fur[u>.85?1:2]])}H.part(m,0);
      for(const[x,l]of[[L+4,7],[L+51,6],[L+58,8]])rod(H,[[x,TOP+9,1.9],[x,TOP+9+(l+5)*fur,.6]],C.ice,.7)}
    if(OVER)for(const i of[0,1])brows(H,i);
    arm(H,a0,h0,0,0);
    if(lean||sx!==1||sy!==1||up)spin(B,H,lean,140+(p.pv||0),FT+4,140+(p.pv||0),FT+4-up,sx,sy);else return H.done();
    return clipGround(B,BG_+3).done()}
  const B0={lean:0,pv:0,sx:1,sy:1,fz:0,dr:0,ey:0,ej:0,eyes:'half',lk:[-1,.2],brow:2,word:'COLD',wy:0,arc:1,lb:0,fur:1,a0:[93,72],a1:[184,73],h0:'fist',h1:'fist',feet:1,f0:0,f1:0,mag:0,off:[0,0],shiver:0,who:0,peek:0,carry:0,step:0,wet:0,gone:0,inh:1,lamp:0,suck:0,vs:0,dz:0,dx:0,y:0,size:1};
  const flow=(k,keys,n)=>{let i=keys.length-1;while(i&&keys[i][0]>k)i--;const a={...B0,...keys[(i+keys.length-1)%keys.length][1]},b={...B0,...keys[i][1]},u=ss((k-keys[i][0]+1)/n),o={};for(const q in b)o[q]=typeof b[q]==='number'?mix(a[q],b[q],u):Array.isArray(b[q])?b[q].map((v,j)=>mix(a[q][j],v,u)):u<.35?a[q]:b[q];return o};
  const HIT={lean:9,pv:24,fz:20,dr:34,eyes:'dizzy',brow:-3,word:'OUCH',a0:[91,58],a1:[184,56],h0:'open',h1:'open',mag:.22,f0:4,arc:-1};
  const NEW={fur:0,feet:0,mag:1,eyes:'wide',word:'COLD',lk:[0,0],brow:0};
  const STOP=12,KNOCK=[17,21],FUR=26,ARM=[30,34],FACE=38,BL=20,BHIT=24,OPEN=8,SLAM=31;
  MONSTERS.fridge=boss4(draw,B0,{
    arrive:[[(k,u)=>({...NEW,dx:112*(1-u)*(1-u),lean:-9*(1-u)*u*4,pv:20}),STOP],[k=>({...NEW,lean:[6,4,1,-2,-1][k],pv:-20}),5],[k=>({...NEW,fz:k<2?9:0,dx:k%2?2:-2,sy:k<2?1.02:1}),4],[k=>({...NEW,dr:k<2?8:0,dx:k%2?3:-3,lamp:k<3?1:0}),5],[(k,u)=>({...NEW,feet:.3,fur:[.4,1.2,1.12,1][k],sy:[1.05,1.06,1,1][k],a0:[106,60],a1:[172,60],h0:'none'}),4],
      [k=>({...NEW,fur:1,feet:1,a0:[90,38],a1:[172,58],h0:'open',lean:-3,pv:-20}),4,2,'back'],[k=>({...NEW,fur:1,feet:1,a0:[90,38],a1:[187,40],h0:'open',h1:'open',lean:3,pv:20}),4,2,'back'],[{mag:0,eyes:'wide',lk:[-1,0],brow:-1,a0:[92,48],a1:[186,50],h0:'open',h1:'open'},7,6],[{eyes:'glare',brow:5,a0:[91,36],a1:[187,38],h0:'open',h1:'open',lb:1.4,shiver:1,sy:1.04,lean:-4,pv:-20},7,3,'back'],[{shiver:1},5,5]],
    idle:[[k=>{const o=flow(k,[[0,{}],[14,{lk:[.4,.7]}],[24,{fz:60,peek:1,lk:[0,-1],eyes:'wide',brow:-1}],[36,{fz:62,peek:1,lk:[.2,-.8],eyes:'wide',word:'OOPS',brow:-3,a0:[92,64]}],[44,{fz:34,peek:.7,a0:[98,36],h0:'point',word:'OOPS',brow:-3,eyes:'wide',lk:[-.6,-.6]}],[51,{fz:0,a0:[103,34],h0:'point',word:'OOPS',brow:-2,eyes:'shut'}],[60,{lk:[1,-.7],eyes:'half',brow:-2,word:'OOPS'}],[69,{}]],7),s=k/80;o.shiver=s*4;o.lb=.7;const b=Math.sin(s*TAU_*2);o.a0=[o.a0[0]+b*.8,o.a0[1]+b*1.6];o.a1=[o.a1[0]-b*.8,o.a1[1]-Math.sin(s*TAU_*2+.8)*1.6];o.sy*=1+b*.012;if(k===6||k===7||k===66||k===67)o.eyes='shut';if(k>=51&&k<54)o.lean=[2,1,0][k-51];return o},80]],
    blizzard:[[{ey:1,eyes:'wide',lk:[0,-1],brow:-1,word:'BRRR',a0:[91,60],a1:[186,60]},6,5],[k=>({ey:1,eyes:k<7?'shut':'glare',brow:4,lk:[-1,0],word:'BRRR',lb:1.6,shiver:k*.31,dx:k%2?-1.2:1.2,sy:.97-k*.004,sx:1.02,a0:[104,66],a1:[172,66],h0:'fist',lamp:k/12,fz:k>8?(k%2?9:3):0,ej:k%2?.8:-.8}),BL-8,3],[{ey:1,eyes:'shut',brow:3,word:'BRRR',lean:8,pv:20,sy:.95,sx:1.03,a0:[100,56],a1:[180,52],lamp:1},2,2],
      [(k,u)=>({ey:1,fz:[40,122][k]||128,eyes:'glare',brow:5,lk:[-1,0],word:'SNOW',lean:8-17*u,pv:-22,a0:[90,46],a1:[186,44],h0:'open',h1:'open',sy:1.04}),2],[k=>({ey:1,fz:126+wob(k,4),eyes:'glare',brow:5,lk:[-1,0],word:'SNOW',lb:1.5,shiver:k*.27,lean:-9+wob(k,.9),pv:-22,dx:wob(k,1),a0:[90,46],a1:[186,44],h0:'open',h1:'open',sy:1.03}),17],
      [(k,u)=>({ey:1,fz:126*(1-u*u),eyes:'half',brow:0,word:'SNOW',lean:-9*(1-u)}),5],[k=>({ey:1,eyes:'happy',brow:-1,word:'HI !',lean:k<2?3:0,pv:20}),7],[{ey:0},8,7]],
    vacuum:[[{eyes:'wide',brow:-1,word:'YUM!',a0:[101,66],h0:'open',lean:2,pv:20},OPEN-2,4],[(k,u)=>({dr:u*60,word:'YUM!',eyes:'glare',brow:3,a0:[98,60],h0:'open',lean:4,pv:20}),2],[k=>({dr:Math.min(128,75+k*14),suck:Math.min(1,k/6),vs:k*.07,eyes:'wide',brow:k<6?-1:4,lk:[-.8,1],lean:5+wob(k,.7),pv:22,sy:1.03,sx:1.02,a0:[91,54],a1:[186,42],h0:'open',h1:'open',shiver:k*.2,f0:2}),SLAM-OPEN-5],
      [{dr:128,suck:1,vs:1.3,eyes:'glare',brow:5,lk:[-1,.4],lean:11,pv:22,sy:.94,sx:1.04,a0:[94,38],a1:[187,36],h0:'open',h1:'open'},2,2],[(k,u)=>({dr:[126,70,0][k],suck:.8,vs:1.4,eyes:'glare',brow:5,lean:11-22*u,pv:-20,dx:-44*u,y:[12,10,0][k],a0:[90,44],a1:[184,40],h0:'open',word:'BAM!'}),3],[k=>({dx:-44,word:'BAM!',lb:k<4?2.4:0,shiver:k*.3,eyes:k<5?'shut':'glare',brow:5,lean:k<2?-7:-3,pv:-20,sy:k<2?.9:1,sx:k<2?1.07:1,mag:k<2?.12:0,a0:[91,66],a1:[185,62]}),9],
      [k=>({dx:-44,eyes:'shut',word:'YUM!',brow:0,sx:1.03+(k%4<2?.04:0),sy:.98,a0:[103,74],a1:[174,76],h0:'open'}),8,3],[k=>({dx:-44,fz:k<4?26:0,eyes:'wide',word:'OOPS',brow:-3,sy:k<3?1.04:1,lk:[0,-1]}),6],[(k,u)=>({dx:-44*(1-ss(u)),f0:Math.max(0,Math.sin(k*1.2))*4,f1:Math.max(0,-Math.sin(k*1.2))*4,lean:Math.sin(k*1.2)*2,eyes:'half',lk:[-1,.2],word:'OOPS'}),11],[{},5,4]],
    hurt:[[HIT,5,1],[{lean:-4,pv:-22,fz:10,dr:16,eyes:'dizzy',dz:.5,brow:-3,word:'OUCH',a0:[94,64],a1:[178,58],h0:'open',h1:'open',mag:.08,arc:-1},4,2],[{eyes:'shut',word:'OUCH',a0:[97,56]},1,1],[{word:'OUCH'},4,3]],
    escape:[[HIT,5,1],[k=>({fz:10,dr:20+wob(k,3),eyes:'dizzy',dz:k*.05,brow:-3,word:'OUCH',a0:[91,70],a1:[186,72],h0:'open',h1:'open',arc:-1,wet:.3,lean:wob(k,1.4)}),7],[(k,u)=>({eyes:'wide',lk:[k<6?-1:.6,1],brow:-3,word:'OH NO',fur:1-u*.55,wet:u,a0:[92,76+u*4],a1:[185,78+u*4],h0:'open',h1:'open'}),13,2],[k=>({dr:Math.min(118,k*24),eyes:'wide',lk:[-.4,1],brow:-3,word:'OH NO',fur:.42,wet:1,a0:[93,80],a1:[184,82],inh:k<5?1:0,fz:0}),13],[(k,u)=>({dr:118*(1-u),inh:0,eyes:'wide',lk:[-1,1],brow:-3,fur:.36,wet:1,word:'OH NO',a0:[100,76],a1:[178,76]}),4],
      [k=>({carry:Math.min(1,[.3,.8,1.2,1,1,1,1,1][k]),step:0,fur:.3,eyes:'wide',lk:[-.5,1],brow:-2,word:'BYE',lean:wob(k,2),wet:1}),8],[(k,u)=>({carry:1,step:k*1.3,fur:.3,wet:1,eyes:'happy',brow:-1,word:'BYE',lb:1,shiver:k*.2,dx:112*Math.pow(u,1.4),lean:Math.sin(k*1.3)*3,y:Math.abs(Math.sin(k*1.3))*1.6,size:1-u*.3}),28],[{gone:1,size:.01},5]]
  },{hits:{blizzard:BHIT,vacuum:SLAM},shake:{arrive:FUR,blizzard:BL,vacuum:SLAM},gone:95});
  const M=MONSTERS.fridge;M.base=B0;

  // ---- weather
  const Mv=M.moves,ICE=C.ice,SN=['#a8c8f0','#dcecfe','#ffffff','#ffffff'];
  const kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})());
  const put=(p,g,x,y,a=0,z=1)=>{const h=g.length,w=g[0].length,s=Math.sin(-a),c=Math.cos(-a),R=Math.ceil(Math.hypot(w,h)/2*z);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const u=(i*c-j*s)/z,v=(i*s+j*c)/z,q=g[Math.round(h/2+v)],k=q&&q[Math.round(w/2+u)];if(k)p(x+i,y+j,k)}};
  // a snowflake with six arms, r big, turned by a
  const flake=(p,x,y,r,a,c=SN)=>{for(let i=0;i<6;i++){const g=a+i*1.0472,cs=Math.cos(g),sn=Math.sin(g);for(let q=0;q<=r;q++){p(x+cs*q,y+sn*q,c[q>r*.6?1:2]);if(r>3&&Math.abs(q-r*.6)<.6)for(const s of[-1,1])for(let e=1;e<=r*.38;e++)p(x+cs*q+Math.cos(g+s*.9)*e,y+sn*q+Math.sin(g+s*.9)*e,c[1])}}};
  const cube=(p,x,y,a,z=1)=>put(p,stamp('cube',15,15,T=>{const o=[];for(let j=0;j<9;j++)for(let i=0;i<9;i++)o.push([3+i,3+j,j<2||i<2?ICE[3]:i+j===8||i+j===9?ICE[3]:i>6||j>6?ICE[1]:ICE[2]]);T.part(o,1)}),x,y,a,z);
  const who=(p,n,x,y,a,f='',leg=-1)=>put(p,(()=>{const id=n+f+(leg<0?'':Math.round(leg*3)%19);return stamp(id,30,34,T=>lodger(T,n,15,24,f,leg<0?-1:(Math.round(leg*3)%19)/3))})(),x,y-7,a);
  const fork=(p,x,y,a)=>put(p,stamp('spoon',30,12,T=>{rod(T,[[4,6,1.2],[20,6,1.4]],C.chrome,1);oval(T,23,6,4.6,3.6,C.chrome,1)}),x,y,a);
  const crystal=(p,x,y,h,a,w=3)=>{const s=Math.sin(rad(a)),c=Math.cos(rad(a));for(let q=0;q<h;q++){const r=q<h*.7?w:w*(1-(q-h*.7)/(h*.3));for(let i=-r;i<=r;i++)p(x+s*q+i*c,y-c*q+i*s,i<-r+1.2?ICE[3]:i<r*.1?ICE[2]:i<r-.8?ICE[1]:ICE[0])}};
  BOSS_FX.fridge=function(p,mv,k,F){const{puff,star,bits,ring:hoop,glint}=F,P=(mv==='idle'?Mv.idle[((k%80)+80)%80]:Mv[mv][Math.max(0,Math.min(Mv[mv].length-1,Math.floor(k)))])[0],dx=P.dx||0;
    const chill=(x,y,k,s,n=5)=>{if(k<0||k>18)return;for(let i=0;i<n;i++){const u=k-i;if(u<0)continue;const X=x-u*1.2-i*2,Y=y+u*u*.06+Math.sin(u*.5+i)*1.5,r=1.4+u*.22;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(a*a+b*b<=r*r&&fxRand((a|0)*7+(b|0)*13+i,s)>u/16)p(X+a,Y+b,a+b<0?SN[2]:SN[1])}};
    if(mv==='idle'){const q=k%80;for(let i=0;i<3;i++)chill(L+8+i*20,F1+3,(q+i*27)%80-8,i+3,4);chill(L+6,F1-3,q-24,8,5);chill(L+4,F1-6,q-32,9,5);if(q>=51)star(p,q-51,L-1,30,9,BC.snow);if(q>=61&&q<68)glint(p,q-61,L+30,22,4)}
    if(mv==='arrive'){for(let i=0;i<5;i++)puff(p,k-i*2,L-6+112*Math.pow(1-i*2/STOP,2),GY,8+i,BC.snow,i);for(const s of[0,1])puff(p,k-STOP,L-6-s*12,GY,15-s*3,BC.snow,s+4);
      KNOCK.forEach((t,i)=>{star(p,k-t+2,L+(i?20:30),i?64:28,13+i*4,BC.snow);chill(L+6,i?86:36,k-t+2,i+2,6)});const u=k-FUR;star(p,u,L+31,20,36,SN);hoop(p,u,L+31,40,20,96,SN,.8,9);bits(p,u,L+31,24,46,SN);for(let i=0;i<9;i++)if(u>=0&&u<15){const a=-2.9+i*.33;flake(p,L+31+Math.cos(a)*u*8,24+Math.sin(a)*u*6+u*u*.35,3+i%3,u*.3+i,SN)}
      ARM.forEach((t,i)=>{star(p,k-t,i?R+SD:L,50,16,SN);puff(p,k-t,i?R+SD+6:L-8,56,8,BC.snow,i)});for(let i=0;i<4;i++)star(p,k-FACE-4-i,L+13+i*9,D0+13,6,BC.gold)}
    if(mv==='blizzard'){for(let i=0;i<26;i++){const t=(k+i*3)%14;if(k<4||k>=BL)break;const a=i*2.4,r=34-t*2.4;if(r>3)p(L+16+Math.cos(a)*r*1.4,F0+10+Math.sin(a)*r,SN[t>9?2:1])}
      if(k>10&&k<BL)for(let i=0;i<4;i++)chill(L+4+i*14,F1+4,(k*2+i*5)%16,i,4);
      const u=k-BL;hoop(p,u-1,L,26,8,60,SN,1,7);if(u>=0&&u<23){const on=u<17,ox=L-2,oy=30,n=on?190:Math.max(0,150-(u-17)*26),reach=Math.min(1,(u+1)/4);
        // the wind: long curling strokes that fill the way from the little door to you
        for(let s=0;s<20;s++){const f=fxRand(s,2),sp=.1+fxRand(s,3)*.05;for(let w=0;w<3;w++){const h=((u*sp*1.6+f+w*.33)%1),l=.17;if(!on&&h<(u-17)*.16)continue;for(let e=0;e<l;e+=.008){const a=h-e;if(a<0||a>reach)continue;const X=ox-a*124,wd=7+a*44,Y=oy+a*a*112+a*20+(s/9.5-1)*wd*.6+Math.sin(a*9+s*1.3-u*.4)*(2+a*4);if(Y>GY+4)continue;p(X,Y,e<.07?SN[2]:e<.12||s%3?SN[0]:ICE[1]);if(e<.1)p(X,Y+1,SN[1])}}}
        for(let i=0;i<n;i++){const a=(fxRand(i,5)+u*(.09+fxRand(i,6)*.05))%1;if(a>reach||!on&&a<(u-17)*.16)continue;const X=ox-a*128,wd=5+a*40,Y=oy+a*a*112+a*20+(fxRand(i,7)-.5)*wd*1.5,r=i%5===0?1.5:.5;if(Y>GY+4)continue;for(let b=-r;b<=r;b++)for(let c=-r;c<=r;c++)p(X+c,Y+b,SN[i%3?2:1])}
        for(let i=0;i<9;i++){const a=(fxRand(i,8)+u*.085)%1;if(a>reach||!on&&a<(u-17)*.16)continue;const X=ox-a*126,Y=oy+a*a*112+a*20+(fxRand(i,9)-.5)*(6+a*34),z=.5+a*.6;if(Y>GY)continue;if(i<5)flake(p,X,Y,3+a*5,u*.35+i);else if(i<8)cube(p,X,Y,u*.5+i,z);else who(p,'fish',X,Y,u*.4)}}
      const h=k-BHIT;star(p,h,HX+8,GY-28,20,ICE);if(h>=0&&h<34){const g=Math.min(1,h/5),d=h>24?(h-24)/10:0;// ice grows round your feet, and lets go again
        for(const[a,l,t,w]of[[-17,12,-24,2.6],[14,18,16,3.4],[23,11,30,2.6],[-9,8,-10,2.4],[5,9,6,2.4]])if(d<.25)crystal(p,HX+a+(h>21?wob(h,.7):0),GY+3,l*g,t,w);if(h>=26)for(let i=0;i<16;i++){const a=-2.8+i*.16*1.1,q=h-26,X=HX+3+Math.cos(a)*(8+q*(2+i%3)),Y=GY-4+Math.sin(a)*q*3.4+q*q*.45;for(let e=0;e<3;e++)p(X+e,Y+e%2,ICE[e+1])}
        // a drift
        for(let i=-24;i<=26;i++){const H=(4+Math.cos(i*.09)*4+Math.sin(i*.5))*g*(1-d);for(let j=0;j<H;j++)p(HX+2+i,GY+4-j,j>H-1.5?SN[2]:SN[j<2?0:1])}}}
    if(mv==='vacuum'){const cx=L+27+dx,cy=64,u=k-OPEN;if(u>=0&&u<SLAM-OPEN-1){const g=Math.min(1,u/5);for(let i=0;i<44;i++){const a=(fxRand(i,2)+u*(.055+fxRand(i,3)*.04))%1,b=a*a,sd=fxRand(i,4)-.5,l=6+a*13;for(let e=0;e<l;e++){const w=Math.min(1,b+e*.004),X=mix(-8,cx-22,w),sp=(1-w)*88+13,Y=mix(58,cy,w)+sd*sp+Math.sin(w*7+i)*2.4;if(a>g*1.2-.1&&u<5)continue;if(Y<GY+4)p(X,Y,e<l*.35?SN[0]:SN[i%3?2:1])}}
        // the flour gets up from the counter, and what was lying on it
        for(let i=0;i<70;i++){const a=(fxRand(i,6)+u*.07)%1,b=a*a,X=mix(fxRand(i,7)*96-6,cx-10,b),Y=mix(GY+3,cy+(fxRand(i,8)-.5)*26,b)-Math.sin(a*3.1)*9*fxRand(i,9);if(u>2)p(X,Y,SN[i%2+1]),p(X+1,Y,SN[2])}
        [[3,'s'],[7,'c'],[10,'f'],[13,'s'],[15,'c']].forEach(([t,w],i)=>{const a=(u-t)/9;if(a<0||a>1)return;const b=a*a,X=mix(4+i*13,cx,b),Y=mix(GY-2,cy+(i%3-1)*9,b)-Math.sin(a*3.14)*(16+i*4),z=1-b*.5;if(w==='s')fork(p,X,Y,u*.7+i);else if(w==='c')cube(p,X,Y,u*.6,z);else flake(p,X,Y,6*z,u*.4)});
        for(let i=0;i<5;i++){const a=u*.5+i*1.257,r=30-((u*2+i*6)%26);for(let e=0;e<8;e++)p(cx+Math.cos(a+e*.09)*r*.8,cy+Math.sin(a+e*.09)*r*.75,e>5?SN[2]:SN[0])}}
      const h=k-SLAM,X=L-44;star(p,h,X-8,GY-34,40,['#5ca4e0','#a8dcfa','#ffffff','#fff8d8']);hoop(p,h,X-8,GY-32,12,80,['#5ca4e0','#a8dcfa','#ffffff','#ffffff'],1,9);hoop(p,h-2,X-8,GY+1,14,110,SN,.2,10);for(let i=0;i<5;i++)puff(p,h-i*.7,X-4-i*13,GY,14-i,BC.snow,i+2);puff(p,h,R-30,GY,12,BC.snow,9);bits(p,h,X-6,GY-34,34,SN);
      if(h>=0&&h<12)for(let i=0;i<7;i++){const y=GY-62+i*10;for(let e=0;e<16;e++)p(X-10-h*8-e-(3-Math.abs(i-3))*7,y,e>11?SN[0]:SN[2])}
      if(h>18&&h<34){const q=h-18;chill(L-40,30,q,3,7);flake(p,L-44-q*1.6,28-q*1.1+Math.sin(q*.5)*3,5,q*.2)}}
    const spill=(h,n)=>{star(p,h,L+18,GY-44,20,BC.gold);hoop(p,h,L+20,GY-44,8,52,SN,1,7);if(h>=0&&h<18){[C.red,C.yel,C.pnk,C.org,C.pur,C.grn].slice(0,n).forEach((c,i)=>{const a=-2.7+i*.42,v=5+i%3,X=L+24+Math.cos(a)*v*h,Y=54+Math.sin(a)*v*h*.9+h*h*.42;if(Y<GY+3)for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if((i%2?Math.abs(x)+Math.abs(y)<3:1))p(X+x,Y+y,c[y<0?3:y>1?1:2])});for(let i=0;i<4;i++){const a=-2.6+i*.6,Y=34+Math.sin(a)*h*4+h*h*.4;if(Y<GY)cube(p,L+10+Math.cos(a)*h*5,Y,h*.5+i,.8)}}};
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<16)spill(k,6);
    if(mv==='stun'&&k>4&&k<24)for(let i=0;i<3;i++){const a=k*.36+i*2.09;flake(p,L+31+Math.cos(a)*30,12+Math.sin(a)*5,4,k*.2)}
    if(mv==='escape'){const D=12;if(k>D&&k<58)for(let i=0;i<12;i++){const t=(k*1+i*5)%13,x=L-14+fxRand(i,2)*92,y=26+fxRand(i,3)*30+t*t*.5;if(y<GY+3){p(x,y,ICE[3]);p(x,y+1,ICE[2]);p(x,y+2,ICE[1]);p(x+1,y+2,ICE[2])}else if(t<13)for(const s of[-1,1])p(x+s*2,GY+1,ICE[2])}
      if(k>D){const w=Math.min(1,(k-D)/26)*(k>84?Math.max(0,1-(k-84)/12):1);for(let j=0;j<4;j++)for(let i=-46*w;i<=46*w;i++){if((i/46)**2+((j-1.5)/2.4)**2<w)p(L+32+i,GY+1+j,j===0||(i+k)%17<3?ICE[3]:j<3?ICE[2]:ICE[1])}}
      // out come the lodgers, one, two, three, and get under it
      [['cheese',30],['pudding',33],['milk',36]].forEach(([n,t],i)=>{const a=(k-t)/8;if(a<0||k>=42+1)return;const X=mix(L+20+i*6,[121,141,160][i]-(i===0?10:0),Math.min(1,a)),Y=a<1?mix(72,GY-1,a)-Math.sin(a*3.14)*14:GY-1;who(p,n,X,Y,a<1?Math.sin(a*6)*.3:0,'',a>1?k*1.1:0)});
      for(let i=0;i<3;i++)puff(p,k-38-i*3,[111,141,160][i],GY,6,BC.snow,i);star(p,k-46,L+30,GY,20,BC.snow);for(let i=0;i<9;i++)puff(p,k-54-i*3,L+4+112*Math.pow(i*3/28,1.4),GY,5,BC.snow,i)}
  };
}
