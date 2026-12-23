'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Tunnel worm: as long as the mine, because it made the mine. Rings of stone with embers between them, a round head full of turning
// teeth, two headlamps to see by. It comes out of one hole and goes into the next, and there is air under it. It is always eating.
// arrive: out of the far hole, over, down the next one; the body runs and runs; then two lamps look out of a third hole, and up it comes
// idle: it chews; the mouthful goes down the neck, under the ground and over the arch; one lamp goes out, it shakes its head; a small jewel comes back up
// bore: up, back, the teeth scream, and the turning head comes down on you, bites into the ground and jams. ridge: it goes under, and the
// ground stands up in a line, all the way to you, and there it is. hurt: teeth and sparks. escape: it goes home, and it takes a while; there is a red lamp on its tail
{
  const C={rock:['#40294e','#785470','#ad8a90','#e0c2aa','#fff2dc'],steel:['#3b3a60','#6c7298','#a9b3cf','#e6eefa','#ffffff'],brass:['#7a4418','#c98426','#f6c44c','#fff0a8'],bone:['#a58c98','#dccbc4','#fbf0dc','#ffffff'],lava:['#9c2a1e','#f0641e','#ffa63a','#ffe27a'],cry:['#1e7fa8','#4fd0ea','#c4fbff'],ink:'#1c0f2a',gum:'#6e1c3c',throat:'#260a20',snow:['#a3aede','#ccd6f4','#eef3ff','#ffffff'],grit:['#43325a','#75608a','#a896b4','#e2d4dc']};
  const GY=BG_,HX=48,Z=Math.round,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,RP=8.6,RH=20,H1=124,H2=150,H3=188;
  const curve=(c,n=26)=>{const m=c.length/2,at=i=>{i=clamp(i,0,m-1);return[c[i*2],c[i*2+1]]},o=[];for(let j=0;j<=n;j++){const u=j/n*(m-1),i=Math.min(m-2,Math.floor(u)),t=u-i,[a,b,d,e]=[at(i-1),at(i),at(i+1),at(i+2)];o.push([0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t*t*t)))}return o};
  // the ringed body along a line; flow moves the rings along it, bulge is a mouthful on its way
  function body(S,P,r0,r1,flow,bulge,hot,low){const n=P.length,near=new Map(),L=[0];for(let j=1;j<n;j++)L.push(L[j-1]+Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]));const all=L[n-1]||1,rr=j=>{const u=L[j]/all;return lerp(r0,r1,u)+(bulge>=0?5*Math.exp(-(((u-bulge)*all/9)**2)):0)};
    for(let j=0;j<n-1;j++){const[ax,ay]=P[j],[bx,by]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy;if(l2<.01)continue;const l=Math.sqrt(l2),tx=dx/l,ty=dy/l,ra=rr(j),rb=rr(j+1),w=Math.max(ra,rb);
      for(let y=Math.max(1,Math.floor(Math.min(ay,by)-w));y<=Math.min(low,Math.max(ay,by)+w);y++)for(let x=Math.max(1,Math.floor(Math.min(ax,bx)-w));x<=Math.min(198,Math.max(ax,bx)+w);x++){const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,R=ra+(rb-ra)*t,d=(ex*ex+ey*ey)/(R*R);if(d>1)continue;const k=y*200+x,o=near.get(k);if(o&&o[0]<=d)continue;near.set(k,[d,(-ex*ty+ey*tx)/R,L[j]+t*l,tx,ty,x,y])}}
    const out=[];for(const[d,v,s0,tx,ty,x,y]of near.values()){const s=(s0+flow)/RP,id=Math.floor(s),q=s-id;if(d>(.88+.14*Math.sin(q*Math.PI))**2)continue;const nz=Math.sqrt(Math.max(0,1-v*v)),al=(q-.52)*.95,nx=-ty*v+tx*al,ny=tx*v+ty*al,h=fxRand(id+400,3);let l=-.5*nx-.74*ny+.42*nz+(h-.5)*.16,c;
      const pit=fxRand(id*7+Math.floor((v+1)*3.2)*3+Math.floor(q*2.4)+900,5);if(pit>.86)l-=.28;else if(pit<.1)l+=.24;const t=l>.86?4:l>.5?3:l>.1?2:l>-.32?1:0;c=C.rock[t];
      if(q<.13)c=Math.abs(v)<.82?C.lava[Math.abs(v)<.45+hot*.3?(hot>.5?3:2):1]:C.rock[0];else if(q>.9)c=C.rock[Math.max(0,t-1)];
      if(((id%4)+4)%4===1){const a=(v+.18)/.3,b=(q-.52)/.3;if(a*a+b*b<1)c=a+b<-.5?C.cry[2]:a+b<.35?C.cry[1]:C.cry[0]}
      out.push([x,y,c])}
    S.part(out,1);return P}
  function lamp(S,x,y,r,lid,ang,look,lit,red){const o=[];for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++){const d=Math.hypot(i,j);if(d>r+1.6)continue;const l=-i*.6-j*.8;let c;if(d>r-.2)c=C.brass[l>r*.45?3:l>-r*.2?2:l>-r*.8?1:0];else{const px=i-look[0]*r*.42,py=j-look[1]*r*.42,pd=Math.hypot(px,py);c=lit?(red?(d<r*.5?'#ffd0b0':d<r*.8?'#ff5a4a':'#c8203a'):i+j<-r*.75?'#ffffff':d<r*.62?'#fff7c0':'#ffe06a'):(i+j<-r*.6?'#a8b0cc':'#5d6288');if(!red&&pd<r*.4)c=C.ink;if(!red&&lit&&Math.hypot(px+1,py+1)<.8)c='#ffffff';if(j+i*ang<-r+2*r*lid)c=C.steel[j+i*ang>-r+2*r*lid-1.3?0:j<-r*.35?3:2]}o.push([x+i,y+j,c])}S.part(o,1)}
  function head(S,p){const{hd,ha,e=.74,turn=0,gape=.6,lid=[.25,.25],ang=0,look=[-1,0],lit=[1,1],up=[0,0]}=p,a=rad(ha),A=[Math.cos(a),Math.sin(a)],U=[-A[1],A[0]],R=RH,c=[hd[0],hd[1]],at=(i,j)=>[c[0]+A[0]*i+U[0]*j,c[1]+A[1]*i+U[1]*j],dep=Math.sqrt(1-e*e)*17;
    const eye=(i)=>{const s=i?-13:2,q=at(s-dep*.35+up[0]*.5,R+7+up[i]),b=at(s*.6-dep*.5,R-4);S.limb(b,q,6,5,C.steel,1);lamp(S,Z(q[0]),Z(q[1]),i?6:6.6,lid[i],(i?-1:1)*ang,look,lit[i],0)};eye(1);
    // the drum behind the teeth, with a warning stripe
    {const o=[],w=R+4;for(let y=Math.floor(c[1]-w-14);y<=c[1]+w+14;y++)for(let x=Math.floor(c[0]-w-14);x<=c[0]+w+14;x++){const dx=x-c[0],dy=y-c[1],i=dx*A[0]+dy*A[1],j=dx*U[0]+dy*U[1];const t=clamp((-i+Math.sqrt(Math.max(0,1-(j/R)**2))*R*e*0)/(dep+3)),r=lerp(R+1.5,14,t*t);if(i>0||i<-dep-7||Math.abs(j)>r)continue;const back=i+dep+4+Math.sqrt(Math.max(0,1-(j/r)**2))*4;if(back<0)continue;const v=j/r,l=.72*v*(U[1]<0?1:-1)*Math.abs(U[1])+(-U[0]*v*.6)+.45*Math.sqrt(1-v*v)-.05,k=l>.75?3:l>.3?2:l>-.2?1:0;
        const f=-i/(dep+3);let q=C.steel[k];if(f>.28&&f<.72)q=((Math.floor((j+i*.8+turn*0+200)/4.4))%2)?C.brass[k]:C.ink;else if(f>.86&&Math.abs(j%6)<1.2)q=C.steel[Math.min(4,k+1)];o.push([x,y,q])}S.part(o,1)}
    // the face: a rim with picks on it, a ring of teeth, a second ring going the other way, and a warm dark hole
    {const o=[],w=R*1.2;for(let y=Math.floor(c[1]-w);y<=c[1]+w;y++)for(let x=Math.floor(c[0]-w);x<=c[0]+w;x++){const dx=x-c[0],dy=y-c[1],i=(dx*A[0]+dy*A[1])/(R*e),j=(dx*U[0]+dy*U[1])/R,q=Math.hypot(i,j),th=Math.atan2(j,i)/TAU_;if(q>1.17)continue;const l=(-dx*.6-dy*.8)/R/Math.max(.3,q);let col;
        const f1=(((th*11+turn)%1)+1)%1,t1=1-Math.abs(2*f1-1),f2=(((th*8-turn*.8)%1)+1)%1,t2=1-Math.abs(2*f2-1),close=(1-gape);
        if(q>1){const g=(((th*11+turn+.5)%1)+1)%1;if(Math.abs(g-.5)>.2*(1.2-(q-1)*4))continue;col=C.steel[g<.5?4:2]}
        else if(q>.87)col=C.steel[l>.6?3:l>.1?2:l>-.5?1:0];
        else if(q>.5-close*.06){const d=(.87-q)/(.33+close*.12);col=d<t1?C.bone[f1<.42?3:f1<.62?2:f1<.8?1:0]:q>.83?C.gum:q<.57?C.steel[l>.2?2:1]:C.gum}
        else{const d=(.5-close*.06-q)/(.3+close*.2);col=d<t2*1.05?C.brass[f2<.4?3:f2<.68?2:1]:q<.24*gape+.02?C.lava[q<.1?3:q<.17?2:1]:q<.34?'#5c1626':C.throat}
        o.push([x,y,col])}S.part(o,1)}
    eye(0)}
  function hole(S,x,s,front){if(s<.05)return;const rx=17*s,o=[];if(!front){for(let j=-5;j<=4;j++)for(let i=-rx-2;i<=rx+2;i++){const d=(i/(rx+2))**2+((j+.5)/5)**2;if(d<=1)o.push([x+i,GY+1+j,d>.78?C.grit[j<0?2:1]:j<-1?'#120818':C.throat])}S.part(o,0);for(let n=0;n<6;n++){const a=n/5*2-1,r=(2.2+fxRand(n+Z(x),3)*2)*s;S.blob([[x+a*(rx+1),GY-3-(1-a*a)*2.4*s,r+1,r,C.grit]],1)}}
    else for(let n=0;n<8;n++){const a=n/7*2-1,r=(2.6+fxRand(n+Z(x),7)*2.4)*s;S.blob([[x+a*(rx+3),GY+1.6+(1-a*a)*2.2*s,r+1.6,r,n%3===1?C.snow:C.grit]],1)}}
  function draw(p){const S=bossSheet();if(p.gone)return S.done();const{n,a,h,nr,ar,fn,fa,bn,ba,hot,on,tail}=p,low=GY+3;
    for(let i=0;i<3;i++)hole(S,[H1+p.h1,H2,H3][i],h[i],0);
    if(ar[0]>.5||ar[1]>.5){const P=curve(a);body(S,P,ar[0],ar[1],fa,ba,hot,low);if(tail){const[x,y]=P[0];if(y<GY-2)lamp(S,Z(x),Z(y),4.6,0,0,[0,0],Math.floor(p.turn*2)%2?1:0,1)}}
    {if(nr>.5)body(S,curve(n),12.5,nr,fn,bn,hot,low);if(on){head(S,p);for(let y=low+1;y<112;y++)S.g[y].fill(null)}}
    for(let i=0;i<3;i++)hole(S,[H1+p.h1,H2,H3][i],h[i],1);
    return S.done()}
  // ---- moves
  const ARCH=[H3,GY+8,H3-1,62,H2+17,43,H2+1,62,H2,GY+8],along=(c,u0,u1)=>{const q=curve(c,60),o=[];for(let i=0;i<5;i++){const j=lerp(u0,u1,i/4)*60,k=Math.min(59,Math.floor(j)),t=j-k;o.push(lerp(q[k][0],q[k+1][0],t),lerp(q[k][1],q[k+1][1],t))}return o};
  // a neck from a hole at b to the head, leaning back by s; the head hangs in front of its end
  const neck=(x,y,ha=180,s=9,b=H1)=>{const a=rad(ha),ex=x-Math.cos(a)*13,ey=y-Math.sin(a)*13;return{hd:[x,y],ha,n:[b,GY+10,lerp(b,ex,.12)+s*.8,lerp(GY,ey,.34),lerp(b,ex,.42)+s,lerp(GY,ey,.7),lerp(b,ex,.8)+s*.5,lerp(GY,ey,.98)-2,ex,ey]}};
  const TI=72,B0={...neck(103,43),a:ARCH,h:[1,1,1],h1:0,nr:12,ar:[10,10],fn:0,fa:0,bn:-1,ba:-1,hot:0,on:1,tail:0,e:.74,turn:0,gape:.6,lid:[.25,.25],ang:0,look:[-1,.2],lit:[1,1],up:[0,0],size:.01,gone:0};
  const IDLE=k=>{const t=((k%TI)+TI)%TI,w=t/TI*TAU_,fl=t>=26&&t<41,sh=t>=34&&t<41,sway=Math.sin(w*2),bp=t-54,o={...neck(103+Math.sin(w)*2+(sh?wob(t,2.4):0),43+sway*2+(bp>-6&&bp<0?bp*-.5:0),180+Math.sin(w+1)*3+(sh?wob(t,5):0),9+Math.sin(w)*1.5),turn:t*4/TI*4,fa:0,a:ARCH.map((v,i)=>i>1&&i<8?v+(i%2?Math.sin(w*2-i*.6)*1.3:Math.sin(w+i)*.8):v),gape:.5+Math.sin(w*4)*.2};
    o.lid=fl?[.2,t<34&&t%4<2?.25:.45]:t>64&&t<68?[1,1]:[.25,.25];o.lit=[1,fl&&(t<30?t%3:sh?t%2:1)&&t<40&&(t>=30||t%3)?0:1];o.look=t<14?[-1,.2]:t<26?[-.6,.9]:fl?[1,-.4]:bp>-2&&bp<10?[-1,-.8]:[-1,.2];if(fl&&!sh)o.up=[2,-1];
    if(t>=4&&t<16)o.bn=1-(t-4)/12;if(t>=20&&t<36)o.ba=1-(t-20)/16;if(bp>=0&&bp<5)o.gape=1,o.up=[2,2];else if(bp>=-7&&bp<0)o.gape=0,o.lid=[.5,.5];return o};
  const at0=along(ARCH,.01,.5),hid={nr:0,on:0},spinT=(k,v=.5)=>k*v;
  const BITE=30,ERUPT=38;
  // out of the ground at the student's feet
  const below=(y,ha=112,x=62)=>({...neck(x,y,ha,-5,74),h1:74-H1});
  MONSTERS.rockworm=boss4(draw,B0,{
    arrive:[[(k,u)=>({...hid,ar:[0,0],h:[0,0,u]}),9],[(k,u)=>{const v=1-(1-u)**1.5,g=along(ARCH,0,Math.max(.08,v)),q=[g[8],g[9]],t=Math.atan2(g[9]-g[7],g[8]-g[6])/Math.PI*180;return{h:[0,clamp((u-.6)*3),1],ar:[0,0],n:g,nr:12,on:1,hd:q,ha:t,e:.62,turn:k*.45,gape:1,lid:[.1,.1],look:[-.4,.5],fn:-k*3}},13],
      [k=>({...hid,h:[clamp((k-7)/4),1,1],fa:-k*4.4,ba:k<8?1-k/8:k<14?1-(k-6)/8:-1,ar:[10,10],a:ARCH.map((v,i)=>i>1&&i<8&&i%2?v+Math.sin(k*1.1+i)*2.4:v)}),13],
      [k=>({...neck(H1-3,k<3?130-k*6:k<9?113:113+(k-9)*4,180,0),nr:0,lid:k===5?[1,1]:[.2,.2],look:k<6?[-1,0]:[1,0],fa:-57-k*.8,turn:4}),12],
      [{...neck(104,32,192,15),turn:8,gape:1,lid:[0,0],e:.82,hot:1},4,3,'back'],[k=>({...neck(100+wob(k,1.4),35+(k%2),184,12),turn:8+k*.4,gape:1,lid:[.1,.1],ang:.35,hot:1,e:.82}),11,3],[k=>IDLE(TI-7+k),7,6]],
    idle:[[k=>IDLE(k),TI,4]],
    bore:[[k=>({...neck(112,36,186,14),turn:k*.2,gape:.3,lid:[.45,.45],ang:.5}),7,6],[(k,u)=>({...neck(125+wob(k,.6+u),34+wob(k>>1,.6),198+u*6,19),turn:1.4+k*k*.05,gape:1,lid:[.4,.4],ang:.6,hot:1,look:[-1,.8],e:.8}),17,7],
      [(k,u)=>({...neck(lerp(116,66,u),lerp(34,62,u*u),lerp(186,122,u),lerp(16,-2,u)),turn:16+k*.9,gape:1,lid:[.3,.3],ang:.6,hot:1,e:lerp(.8,.6,u),look:[-1,.6]}),6],
      [k=>({...neck(65+wob(k,1.2),67+Math.min(5,k*.6)+(k%2),118+wob(k,3),-3),turn:22+k*.9,gape:1,lid:[.3,.3],ang:.6,hot:1,e:.58,look:[-1,.4],a:ARCH.map((v,i)=>i>1&&i<8?v+wob(k+i,.8):v),fn:0}),11,1],
      // the teeth stop. The rest of it does not
      [k=>({...neck(64,72,118,-3+Math.sin(k*1.2)*3),turn:32,gape:.6,lid:[0,0],look:[k<4?-1:1,k<4?.6:-.4],e:.58,fn:k*3.4,fa:-k*3.4,up:[2,2]}),8,1],[{...neck(76,58,140,14),turn:32,gape:1,lid:[1,1],e:.66,up:[-3,-3]},3,2],[k=>({...neck(100+Math.sin(k*.9)*3,40+Math.cos(k*.9)*2,182+Math.sin(k*.9)*12,13),turn:32-k*.1,gape:.8,lid:[.2,.5],look:[Math.cos(k*.9),Math.sin(k*.9)],up:[Math.sin(k),-Math.sin(k)]}),10,4],[k=>IDLE(TI-6+k),6,5]],
    ridge:[[{...neck(108,35,190,12),lid:[.4,.4],ang:.6,gape:.2,turn:.5},6,5],[(k,u)=>({...neck(lerp(108,H1-3,u),lerp(32,126,u*u),lerp(194,182,u),lerp(12,0,u)),turn:1+k*.5,gape:1,ang:.6,lid:[.4,.4],a:ARCH.map((v,i)=>i%2?v+Math.max(0,u-.45)*92:v),fa:-k*3}),12,2],[(k,u)=>({...hid,ar:[0,0],h:[1-u*.6,1-u*.6,1-u*.6]}),ERUPT-20],
      [(k,u)=>({...below(lerp(104,54,1-(1-u)**2),lerp(222,206,u),70),turn:k*.8,gape:1,ang:.6,lid:[.2,.2],hot:1,e:.8,ar:[0,0],h:[1,.4,.4]}),4],[k=>({...below(51+(k%2),198+wob(k,3),68+wob(k,1)),turn:4+k*.7,gape:1,ang:.5,lid:[.1,.1],hot:1,e:.84,ar:[0,0],h:[1,.4,.4]}),9,2],[{...below(126,190,72),turn:12,gape:.4,e:.7,ar:[0,0],h:[1,.4,.4]},5,5,'in'],[(k,u)=>({...hid,ar:[0,0],h:[u,lerp(.4,1,u),lerp(.4,1,u)]}),5],
      [(k,u)=>({...neck(lerp(H1-3,107,u),lerp(122,40,1-(1-u)**2),184,lerp(0,13,u)),turn:k*.4,gape:.8,a:ARCH.map((v,i)=>i%2?v+(1-u)*54:v),fa:k*3,lid:[.1,.1]}),8],[k=>IDLE(TI-7+k),7,6]],
    hurt:[[{...neck(122,30,214,20),lid:[1,1],gape:1,turn:.3,up:[-3,3],e:.86,hot:1,a:ARCH.map((v,i)=>i>1&&i<8&&i%2?v-5:v)},3,1],[{...neck(124,38,166,19),lid:[0,.4],lit:[1,0],gape:.8,turn:.6,look:[1,1],up:[3,-3],e:.84,a:ARCH.map((v,i)=>i>1&&i<8&&i%2?v+3:v)},3,2],[{...neck(114,46,190,14),lid:[.2,.6],lit:[1,1],gape:.4,turn:.8,look:[0,1],up:[2,0]},3,3],[{...neck(108,44,184,11),lid:[.1,.5],gape:.4,turn:.9,look:[1,.2]},2,2],[IDLE(0),3,3]],
    escape:[[{...neck(122,30,214,20),lid:[1,1],gape:1,turn:.3,up:[-3,3],e:.86,hot:1},4,1],[k=>({...neck(112+Math.sin(k*.7)*7,42+Math.cos(k*.7)*3,184+Math.sin(k*.7)*16,13),lid:[.1,.5],lit:[1,k%3?0:1],gape:.5,turn:1+k*.05,look:[Math.cos(k*.8),Math.sin(k*.8)],up:[Math.sin(k)*2,-Math.sin(k)*2]}),12,4],[{...neck(106,48,170,10),lid:[.6,.7],lit:[1,0],gape:.1,turn:1.6,look:[-.6,1]},7,4],
      [(k,u)=>({...neck(lerp(106,H1-3,u),lerp(48,128,u*u),lerp(172,182,u),lerp(10,0,u)),turn:1.6+k*.2,gape:.4,lid:[.6,.8],lit:[1,0],fa:-k*3}),10],[k=>({...hid,fa:-30-k*6,h:[1,1,1],ba:(k%7)/7<1?1-(k%7)/7:-1,a:ARCH.map((v,i)=>i>1&&i<8&&i%2?v+Math.sin(k*1.2+i)*2:v)}),14],
      [(k,u)=>({...hid,a:along(ARCH,Math.min(.97,.04+u*.95),1),ar:[lerp(10,4.5,clamp(u*3)),lerp(10,5.5,u)],fa:-114-k*5,tail:1,turn:k*.25}),15],[(k,u)=>({...hid,ar:[0,0],h:[1-u,1-u,1-u*.98]}),9],[{gone:1,ar:[0,0],...hid,h:[0,0,0]},3]],
  },{hits:{bore:BITE,ridge:ERUPT},shake:{bore:BITE,ridge:ERUPT,arrive:47},gone:82});
  const poseAt=(mv,k)=>{const l=MONSTERS.rockworm.moves[mv]||MONSTERS.rockworm.moves.idle;return l[mv==='idle'?((k%l.length)+l.length)%l.length:clamp(k,0,l.length-1)][0]};
  BOSS_FX.rockworm=function(p,mv,k,F){const{puff,star,bits,ring,crack,glint}=F,P=poseAt(mv,k),G=GY,R4=C.rock.slice(1);
    const stone=(X,Y,r,s)=>{for(let j=0;j<r;j++)for(let i=0;i<r;i++)if(r<3||(i+j>0&&i+j<2*r-2)||s%2)p(X+i,Y+j,(s%3?C.grit:R4)[i+j<r*.7?3:i+j<r*1.3?2:1])};
    const spray=(t,X,n,pow,s=0,Y0=G-1)=>{if(t<0||t>26)return;for(let i=0;i<n;i++){const a=-1.57+(fxRand(i,s+2)-.5)*2.1,v=pow*(.5+fxRand(i,s+5)*.7),Y=Y0+Math.sin(a)*v*t+t*t*.3,X1=X+Math.cos(a)*v*t*.95;if(Y>G+2+i%4){if(t<20||(t+i)%2)stone(X1,G+1+i%4,1+i%4,i)}else stone(X1,Y,1+i%5,i)}};
    // a slab of the floor, standing up: light on the left, snow on its head, embers at its foot
    const slab=(X,h,w,lean,s)=>{for(let j=0;j<h;j++){const u=j/h,hw=w*(1-u*.82)*(1+(fxRand(j>>2,s)-.5)*.24),cx=X+lean*j;for(let i=-hw;i<=hw;i++){const v=i/hw;let c=u>.8?C.snow[v<.2?3:1]:C.rock[v<-.6?4:v<-.1?3:v<.5?2:1];if((Z(i)*3+j*5+s)%13===0)c=C.rock[1];if(j<3)c=C.lava[(Z(i)+j+k)%4?1:2];p(cx+i,G+2-j,c)}p(cx-hw-1,G+2-j,C.ink);p(cx+hw+1,G+2-j,C.ink)}};
    const mound=(X,w,h,s=0)=>{for(let i=-w;i<=w;i++){const e=h*(1-(i/w)**2)*(.85+fxRand(Z(i)+60,s+(k>>1))*.3);for(let j=0;j<e;j++)p(X+i,G+2-j,fxRand(Z(i)+90,j+s)>.86?C.grit[2]:C.snow[e-j<1.8?3:i<0?2:1])}};
    const sparks=(X,Y,n,s)=>{for(let i=0;i<n;i++){const a=fxRand(i,k+s)*TAU_,r=RH+2+fxRand(i,k*3+s)*12;for(let q=0;q<3;q++)p(X+Math.cos(a)*(r+q),Y+Math.sin(a)*(r+q),q?C.lava[2]:'#ffffff')}},gem=(X,Y)=>{['.wc.','wccd','cccd','.dd.'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(X+i-2,Y+j-2,{w:'#ffffff',c:C.cry[1],d:C.cry[0]}[c])}))};
    if(mv==='arrive'){if(k<10)mound(H3,Math.min(18,6+k*1.4),Math.min(9,k),2);spray(k-9,H3,34,5.4,1);for(const s of[-1,1])puff(p,k-9,H3+s*16,G,10,BC.snow,s+2);spray(k-18,H2,26,4.2,4);puff(p,k-19,H2-12,G,9);puff(p,k-19,H2+14,G,9,BC.snow,3);ring(p,k-20,H2,G+2,14,52,BC.snow,.22,9);
      if(k>=22&&k<33){const X=lerp(H2-16,H1,(k-22)/9);mound(X,13,7,k)}spray(k-29,H1,14,3,6);spray(k-47,H1,40,6,8);for(const s of[-1,1])puff(p,k-47,H1+s*18,G,11,BC.snow,s+4);ring(p,k-48,H1,G+2,20,86,BC.snow,.2,11);
      if(k>=50&&k<62){const[X,Y]=P.hd;for(let n=0;n<3;n++){const r=((k*2.6+n*9)%27)+26;for(let i=0;i<46;i++){const a=Math.PI+(i/45-.5)*1.5;if((i+k)%5)p(X+Math.cos(a)*r,Y+Math.sin(a)*r,r<36?'#ffffff':r<44?C.brass[3]:C.brass[2])}}for(let i=0;i<9;i++){const u=((k*.09+i*.31)%1);stone(X-24-u*44,Y-14+i*4+(i-4)*u*7+u*u*9,1+i%3,i)}}}
    if(mv==='idle'){const t=k%TI,[X,Y]=P.hd;for(let i=0;i<5;i++){const u=(t+i*14.4)%TI;if(u<11)stone(X-12+i*4+Math.sin(i)*3,Y+16+u*1.2+u*u*.42,1+i%3,i)}for(let i=0;i<7;i++){const u=(t*1.5+i*21)%TI;if(u<24)p((i%2?H2:H3)+(i-3)*4+Math.sin(u*.4+i)*2,G-4-u*1.1,u<8?C.lava[3]:u<16?C.lava[2]:C.lava[1])}
      if(t>=27&&t<40&&t%3===0)star(p,1,X+10,Y-27,5,['#ffffff','#fff7c0','#ffffff','#c4fbff']);const b=t-54;if(b>=0&&b<17){const gx=X-22-b*1.3,gy=Y-b*2.4+b*b*.36;if(gy<G-1)gem(gx,gy);else gem(gx,G)}glint(p,t-66,X-43,G-3,5,['#ffffff','#c4fbff','#ffffff','#4fd0ea']);if(b>=17&&b<20)gem(X-44,G);for(let i=0;i<3;i++)puff(p,b-i*2,X-25-i*5,Y-i*3,4+i,['#8a7ea8','#c4bad4','#f0eaf6','#ffffff'],i)}
    if(mv==='bore'){const[X,Y]=P.hd;if(k>=9&&k<BITE)sparks(X,Y,Math.min(22,k-6),1);if(k>=9&&k<24)for(let i=0;i<14;i++){const a=i*.45+k*.6,r=RH+22-((k*2+i*5)%18);for(let q=0;q<4;q++)p(X+Math.cos(a+q*.07)*r,Y+Math.sin(a+q*.07)*r,q<2?'#ffffff':C.brass[3])}
      if(k>=24&&k<BITE+1)for(let n=0;n<4;n++){const q=poseAt(mv,k-n-1).hd;for(let i=0;i<26;i++)if((i+n+k)%(n+2)===0){const a=i/26*TAU_;p(q[0]+Math.cos(a)*RH,q[1]+Math.sin(a)*RH,n<2?'#ffffff':C.brass[3])}}
      const e=k-BITE;if(e>=0&&e<12){for(let i=0;i<16;i++){const a=3.5+fxRand(i,k)*2.6,v=8+fxRand(i,k+5)*26;stone(HX+8+Math.cos(a)*v,G-4+Math.sin(a)*v*.9,1+i%4,i)}for(let i=0;i<14;i++){const a=3.3+fxRand(i,k+9)*2.9,v=10+fxRand(i,k+2)*22;for(let q=0;q<4;q++)p(HX+10+Math.cos(a)*(v+q),G-6+Math.sin(a)*(v+q),q<1?'#ffffff':C.lava[q<3?3:2])}}
      star(p,e,HX+4,G-22,22,C.lava);spray(e,HX+8,40,5.6,3);spray(e-5,HX+6,26,4.6,7);for(let i=0;i<4;i++)puff(p,e-i*3,HX+10+(i%2?20:-18),G,11,BC.snow,i);ring(p,e,HX+8,G+2,16,70,BC.snow,.22,10);crack(p,e,HX+8,30,C.lava);
      const j=k-41;if(j>=0&&j<8){for(let i=0;i<3;i++)if((j+i)%3)for(let q=0;q<4;q++)p(X+16+i*8+q,Y-32-i*4-q,'#ffffff');for(const s of[-1,1])for(let q=0;q<3;q++)if(j%2)p(X-24+s*4,Y-6+q*3,'#ffffff')}star(p,k-49,HX+16,G-12,15,BC.gold);spray(k-49,HX+14,18,4,9);if(k>=52&&k<64)for(let i=0;i<4;i++){const a=k*.45+i*TAU_/4;star(p,k%2,X+6+Math.cos(a)*22,Y-31+Math.sin(a)*4,3,BC.gold)}}
    if(mv==='ridge'){spray(k-15,H1,24,4.4,1);puff(p,k-15,H1-16,G,10);puff(p,k-15,H1+16,G,10,BC.snow,3);puff(p,k-17,H2,G,8);puff(p,k-17,H3,G,8,BC.snow,2);
      // the line: every slab a little taller than the last
      for(let i=0;i<8;i++){const t=k-20-i*2.3,X=H1-13-i*8.6;if(t<0)continue;const up=t<3?t/3*1.18:t<5?1.08:1,down=clamp((k-54-i*.8)/6),h=(13+i*3.4)*up*(1-down);if(h>1)slab(X,h,6.2+i*.35,(i%2?-.16:.12),i*7);if(t<14)for(let q=0;q<4;q++)stone(X+(fxRand(q,i)-.5)*20,G-h-t*3.2+t*t*.4,1+q%3,q+i);puff(p,t,X+3,G,6,BC.snow,i)}
      if(k>=18&&k<ERUPT)mound(lerp(H1,HX+16,(k-18)/(ERUPT-19)),10,6,k);const e=k-ERUPT;star(p,e,HX+4,G-24,21,BC.gold);spray(e,HX+20,46,6.6,5);spray(e-3,HX+10,24,5,9);for(const s of[-1,1])puff(p,e,HX+22+s*20,G,12,BC.snow,s+2);ring(p,e,HX+18,G+2,18,84,BC.snow,.22,11);if(e>=1&&e<12){const[X,Y]=P.hd;sparks(X,Y,14,4)}spray(k-55,74,18,3.6,2);puff(p,k-55,74,G,9);spray(k-62,H1,30,5,7);for(const s of[-1,1])puff(p,k-62,H1+s*17,G,10,BC.snow,s+5);puff(p,k-63,H2,G,8);puff(p,k-63,H3,G,8,BC.snow,2)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<26){const[X,Y]=P.hd;bits(p,k,104,42,26,C.bone,{sp:4,up:2.4,seed:2,life:14});bits(p,k,106,44,18,C.lava.slice(0,4),{sp:3.6,up:2,seed:6,life:12});spray(k,112,16,3.6,3,52);if(k>=3&&k<9&&k%2)star(p,1,X+14,Y-26,6,['#ffffff','#fff7c0','#ffffff','#c4fbff'])}
    if(mv==='stun'&&k>5&&k<24){const[X,Y]=P.hd;for(let i=0;i<4;i++){const a=k*.42+i*TAU_/4;star(p,k%2,X+6+Math.cos(a)*24,Y-32+Math.sin(a)*4,3,BC.gold)}}
    if(mv==='escape'){for(let i=0;i<3;i++)puff(p,k-13-i*4,H1-46-i*3,G-48+i*2,5,['#8a7ea8','#c4bad4','#f0eaf6','#ffffff'],i);spray(k-32,H1,20,3.8,2);puff(p,k-32,H1-15,G,9);puff(p,k-32,H1+15,G,9,BC.snow,2);for(let i=0;i<5;i++){puff(p,k-34-i*3,H2-10,G,5,BC.snow,i);puff(p,k-34-i*3,H3+8,G,5,BC.snow,i+3)}spray(k-62,H2,14,3.2,5);puff(p,k-62,H2,G,9);for(const X of[H1,H2,H3])for(let i=0;i<3;i++)puff(p,k-65-i*2,X-8+i*8,G+1,6,BC.snow,i)}
  };
}
if(typeof module!=='undefined')module.exports={};
