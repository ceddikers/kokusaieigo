'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Telescope bird: a red-crowned crane whose head and beak are a brass telescope and whose legs are a tripod, so it has one
// more leg than it can keep count of. It lives beside the observatory, and everything has to be looked at properly, most of all you.
{
  const C={white:['#7c84b8','#c0c9ea','#eef2fd','#ffffff'],black:['#100e26','#24254a','#42467a','#7d84b8'],red:['#7a1c34','#cc2f42','#f2605a','#ffb0a0'],brass:['#6e3a18','#b8731f','#f0b23e','#ffe89a'],
    dark:['#3a1f2a','#6b3a2a','#9c6238','#d09a5c'],wood:['#3c2238','#6e4348','#a56c50','#dca878'],glass:['#0d1440','#1d3478','#3f78c8','#a6e0ff'],hot:['#d9501e','#ff9a2e','#ffe27a','#ffffff']};
  const W=186,H=114,CX=140,GR=108,RAD=Math.PI/180;
  // what is in the lens: typed, 9 across and 13 down
  const EYE={hurt:['.........','.........','w.......w','ww.....ww','.ww...ww.','..ww.ww..','...www...','..ww.ww..','.ww...ww.','ww.....ww','w.......w'],dizzy:['..wwwww..','.w.....w.','w..www..w','w.w...w.w','w.w.w.w.w','w.w.www.w','w.w.....w','w..w....w','.w..www..','..w....w.','...wwww..'],
    star:['....w....','....w....','...www...','...wyw...','wwwyyywww','.wyyyyyw.','...yyy...','..wyyyw..','..yw.wy..','.w.....w.'],moon:['....yy...','..yyw....','.yyw.....','.yyw.....','yyyw.....','yyyw.....','yyyyw....','.yyyyww.w','.yyyyyyy.','...yyyy..']};
  const bend=([a,b,c,d],n)=>Array.from({length:n+1},(_,i)=>{const t=i/n,q=1-t,f=k=>q*q*q*a[k]+3*q*q*t*b[k]+3*q*t*t*c[k]+t*t*t*d[k];return[f(0),f(1)]});
  // where everything hangs from everything else
  function rig(p){
    const{x=0,y=0,sq=0,lean=0,nk=[0,0],aim=6,ext=.25,fold=0}=p,X=CX+x,Z=Math.round,hub=[Z(X+3+lean*.3),Z(GR-28-y+sq)],body=[Z(X+6+lean-fold*4),Z(GR-37-y+sq-fold*3)],J=[Z(body[0]-13+nk[0]+fold*5),Z(body[1]-23+nk[1]+fold*4)],a=aim*RAD,u=[-Math.cos(a),Math.sin(a)],L=27+ext*20;
    return{X,hub,body,J,a,u,L,lens:[J[0]+u[0]*L,J[1]+u[1]*L]};
  }
  // the telescope, in its own length (u) and thickness (v): eyepiece, sliding tubes, the big barrel, the hood, and the glass turned a little to us
  function scope(S,r,o){
    const{ext=.25,eye='open',iris=1,look=[0,0],lid=0,slant=0,cap=0,hot=0,glow=0}=o,{J,a,u,L}=r,s=Math.sin(a),c=Math.cos(a),M=Math.max(0,ext*20+4),A=L-21,E=[6.4,9.4],out=[];
    const xs=[J[0]-u[0]*12,J[0]+u[0]*(L+9)],ys=[J[1]-u[1]*12,J[1]+u[1]*(L+9)],x0=Math.floor(Math.min(...xs)-13),x1=Math.ceil(Math.max(...xs)+13),y0=Math.floor(Math.min(...ys)-19),y1=Math.ceil(Math.max(...ys)+13);
    const tone=(R,v,q)=>{const t=v/q;return t<-.78?R[2]:t<-.3?R[3]:t<.12?R[2]:t<.62?R[1]:R[0]},K=EYE[eye],T=[L,0],lit=q=>hot>0&&q>L-21*hot-8&&q<L;
    // the cap: hinged on top of the hood. Open, it stands up like an eyebrow; shut, it is an eyelid
    const th=(1-cap)*152*RAD,cd=[Math.sin(th),Math.cos(th)],cl=9.8-(1-cap)*3,cw=2.9+cap*3.5,cc=[L-1+cap*1.6+cd[0]*cl,-9.6+cd[1]*cl];
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const dx=x-J[0],dy=y-J[1],U=dx*u[0]+dy*u[1],V=dx*s+dy*c;let q=null;
      const e=((U-T[0])/E[0])**2+(V/E[1])**2;
      const cu=((U-cc[0])*cd[0]+(V-cc[1])*cd[1])/cl,cv0=((U-cc[0])*cd[1]-(V-cc[1])*cd[0])/cw,w=cu*cu+cv0*cv0;
      if(w<=1){const z=cap>.5?-cu*.8+cv0*.3:cv0*.6;q=w>.68?C.brass[z>.1?3:1]:cap>.5?(w<.1?C.brass[3]:w<.2?C.dark[1]:C.dark[z>.3?3:z>-.3?2:1]):C.red[z>0?2:1]}
      else if(e<=1){
        if(e>.74)q=hot?C.hot[V<0?3:2]:C.brass[V<-2?3:V<4?2:1];
        else if(glow)q=e<.3?C.hot[3]:C.hot[2];
        else{const lx=x-r.lens[0]-look[0],ly=y-r.lens[1]-look[1],d=Math.hypot(lx*1.25,ly);
          if(K){const k=K[Math.round(ly+K.length/2-.5)],m=k&&k[Math.round(lx+4)];q=m==='w'?'#ffffff':m==='y'?'#ffd85a':C.glass[V<-3?1:0]}
          else q=d<2.1*iris?'#070a22':d<4.4*iris?(ly<0?'#ffcf4a':'#f08c28'):d<5.2*iris?'#8a3c1c':C.glass[V<-4?2:V<2?1:0];
          if(!K&&(Math.abs(x-Math.round(r.lens[0]-2))<=.9&&Math.abs(y-Math.round(r.lens[1]-3.4))<=.9))q='#ffffff';
          if(lid&&V<-9.4+lid*18.8+slant*(U-L))q=V>-9.4+lid*18.8+slant*(U-L)-1.5?C.brass[0]:C.brass[V<-5?2:1]}}
      else if(U>-11&&U<L){let R,h,k=0;const cv=n=>2.6*Math.sqrt(Math.max(0,1-(V/n)**2));
        if(U>L-4+cv(9.4)*0){h=9.4;R=C.brass;k=U<L-2.6?1:0}
        else if(U>A){h=7.6;const w=U-A-cv(7.6)*.5;R=w>5&&w<13?C.dark:C.brass;k=w<1.6||w>4&&w<=5||w>13&&w<14?1:0;if(w>=6&&w<12&&V>-2.6&&V<3.4&&w%2<1&&Math.round(V)%2===0)k=2}
        else if(U>A-M){const w=A-U+cv(6)*.5,n=Math.floor(w/13),z=w-n*13;h=Math.max(4,6.6-n*.45);R=n%2?C.brass:[C.brass[1],C.brass[2],C.brass[3],'#fff6cf'];k=z>11?1:0}
        else if(U>-5){h=4;R=C.black}else{h=U<-8.6?4.4:3.2;R=U<-8.6?C.brass:C.black}
        if(Math.abs(V)<=h){q=tone(R,V,h);if(k===1)q=R[V<-h*.3?2:0];if(k===2)q=R[3];if(lit(U)&&V>-h*.7&&V<h*.7&&Math.abs(V)<h*.55)q=C.hot[Math.abs(V)<h*.22?3:Math.abs(V)<h*.42?2:1]}}
      if(q)out.push([x,y,q])}
    S.part(out,1);
    const at=(U,V)=>[J[0]+u[0]*U+s*V,J[1]+u[1]*U+c*V];
    // the little finder on top, and the focusing wheel
    const f=at(A+3,-9.6),g=at(A+12,-9.6);S.limb(at(A+7,-8),at(A+7,-9),3,3,C.dark,0).limb(f,g,3.6,4.4,C.brass,1);const w=at(A-1,6.4);S.blob([[w[0],w[1],2.6,2.6,C.dark]],1).part([[w[0]-.5,w[1]-.5,C.brass[3]]]);
    return at;
  }
  function draw(p){
    const{y=0,sq=0,feet=[[0,0],[0,0],[0,0]],fold=0,wing=0,crest=0,strap=0,tail=0,ext=.25,puff=0,roll=0}=p,S=pxSheet(W,H),r=rig(p),{X,hub,body,J}=r,[bx,by]=body;
    // three legs: a turned wooden half, a brass clamp, a thin sliding half and a spike
    const leg=(i,far)=>{const s=[-1,.12,1][i]*(1-fold),h=[hub[0]+s*3.5,hub[1]+1],fx=X+3+s*17+feet[i][0],fy=GR-1-feet[i][1]-(feet[i][1]?0:0),R=far?[C.wood[0],C.wood[0],C.wood[1],C.wood[2]]:C.wood,m=[h[0]+(fx-h[0])*.52,h[1]+(fy-h[1])*.52];
      S.limb(m,[fx,fy-2],2.6,2.2,far?[C.black[0],C.black[0],C.black[1],C.black[2]]:C.black,1).limb(h,m,5,4,R,1);S.blob([[m[0],m[1],2.9,2.5,far?C.dark:C.brass]],1).blob([[fx,fy-1,2.4,1.7,C.brass]],1)};
    leg(1,1);
    // the black plumes that hang over a crane's tail
    for(const[a,b,l,g]of[[9,-3,19,28],[8,0,20,44],[6,2,18,60],[10,-5,16,12]])S.shard(bx+a-fold*5,by+b,l,7,g+tail+fold*36,C.black,1);
    leg(2);leg(0);
    S.blob([[hub[0],hub[1]-1,5.4,4,C.brass]],1);
    // the neck goes up in an S, black in front and white behind
    const n0=[bx-8+fold*4,by-3],n=[n0,[n0[0]-7+fold*5,n0[1]-6],[J[0]+7-fold*4,J[1]+10],[J[0]+2,J[1]+1]],pts=bend(n,9);
    for(let i=0;i<pts.length-1;i++){S.limb([pts[i][0]+2.4,pts[i][1]],[pts[i+1][0]+2.4,pts[i+1][1]],6.4-i*.12,6.2-i*.12,C.white,i?0:1)}for(let i=0;i<pts.length-1;i++)S.limb([pts[i][0]-1,pts[i][1]],[pts[i+1][0]-1,pts[i+1][1]],5.4-i*.1,5.2-i*.1,C.black,0);
    // a round white body, and the wing folded over it
    const rx=14-fold*4.5+puff,ry=10.4+fold*3+puff*.8;
    S.blob([[bx,by,rx,ry,C.white],[bx-7+fold*4,by-1,9,9+puff*.6,C.white,1]],1,(a,b,t)=>{const u=Math.round(a-bx+40),v=Math.round(b-by+40);return t>1&&v>41&&(v%5===0&&(u+(v/5|0)*3)%6<3)?C.white[1]:null});
    const wy=by-3,wx=bx-2;if(!wing){for(const[l,g,R,d]of[[21,16,C.black,4],[21,8,C.white,2],[18,0,C.white,0]])S.shard(wx-3,wy+d,l-fold*4,9,g+fold*50,R,1);S.blob([[wx,wy,7,5.6,C.white,2]],1)}
    // the head is only a tuft: red crown, two plumes, and the telescope in front
    const H1=()=>{for(const[g,l]of[[-34,13],[-12,15],[8,12]])S.shard(J[0]+3,J[1]-3,l,4.6,g+crest,C.black,1);S.blob([[J[0]+1,J[1]-1,6.6,6.4,C.white]],1).blob([[J[0]+.5,J[1]-5,5.4,3.4,C.red,1]],1)};
    const at=scope(S,r,p);H1();
    // a red strap that has never been used, because it never goes anywhere without itself
    const s0=at===0?J:at(-2,3.4),s1=at(r.L-20,7),len=9+Math.abs(strap)*.2,o=[];const n1=Math.ceil(Math.abs(s1[0]-s0[0])+Math.abs(s1[1]-s0[1])+len*2);for(let i=0;i<=n1;i++){const t=i/n1,q=Math.sin(t*Math.PI);const a=s0[0]+(s1[0]-s0[0])*t+q*strap*.6,b=s0[1]+(s1[1]-s0[1])*t+q*len;o.push([a,b,C.red[2]],[a,b+1,C.red[1]])}S.part(o,1);
    if(wing){const g=wing,sx=bx-1,sy=by-5;for(let i=0;i<7;i++){const a=g+i*11-20,l=30-Math.abs(i-2)*2.6;S.shard(sx,sy,l,7.6,a,i<4?C.black:C.white,1)}for(let i=0;i<5;i++)S.shard(sx,sy,18-i,8,g+i*14-12,C.white,1);S.blob([[sx,sy,6.4,5.6,C.white,2]],1)}
    if(roll){const R=pxSheet(W,H),an=-roll*RAD,c=Math.cos(an),s=Math.sin(an),px=X+2,py=GR-1;for(let b=1;b<H-1;b++)for(let a=1;a<W-1;a++){const u=a-px,v=b-py,Y=Math.round(py+u*s+v*c);if(Y<0||Y>=H)continue;const q=S.g[Y][Math.round(px+u*c-v*s)];if(q)R.g[b][a]=q}return R.done()}
    return S.done();
  }
  // key poses, one picture a tick: [what changes from standing, ticks, ticks to get there, how]
  const mix=(a,b,u)=>typeof b==='number'?a+(b-a)*u:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,y:0,sq:0,lean:0,nk:[0,0],aim:6,ext:.25,feet:[[0,0],[0,0],[0,0]],fold:0,wing:0,crest:0,strap:0,tail:0,puff:0,roll:0,eye:'open',iris:1,look:[0,0],lid:0,slant:0,cap:0,hot:0,glow:0};
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function',end=f?null:{...B0,...q};for(let k=0;k<n;k++){const to=f?{...B0,...q(k,(k+1)/n)}:end,v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='io'?v*v*(3-2*v):how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3;if(u>=1)last=to;else{last={};for(const j in to)last[j]=mix(from[j],to[j],u)}out.push([last,1])}}return out};
  const lensAt=(q,x,G)=>{const r=rig(q);return[x+(q.dx||0)+r.lens[0]-CX,G+2-(q.rise||0)-GR+r.lens[1],r]},still=[0,0];
  // which way to look so that the middle of the glass points at a spot on the snow
  const aimAt=(X,nk,dx=0)=>{const r=rig({nk});return Math.atan2(GR-2-r.J[1],146+dx+r.J[0]-CX-X)/RAD};
  const spot=k=>k<15?104:k<25?104-62*((k-15)/10)**1.35:42; // where the hot point is, by the tick of the attack
  const UP={nk:[5,6],y:-3,crest:12,strap:-3},HURT={dx:6,ext:-.38,aim:-26,nk:[9,4],eye:'hurt',crest:-30,strap:12,wing:-62,feet:[[-5,10],[0,0],[2,0]],lean:4,tail:-14,cap:.12},HURT2={dx:9,ext:-.38,aim:-12,nk:[7,5],eye:'dizzy',crest:-14,strap:5,wing:-40,feet:[[-3,6],[0,0],[1,0]],lean:3,tail:-6,cap:.2};
  const slide=u=>{const dx=85-89*(1-(1-u)**2.2);return{dx,ext:(138+dx-104-27)/20,aim:5,iris:.6,nk:[0,1],lean:-5,feet:[[13,2],[11,0],[9,3]],crest:-20,strap:-6,tail:-10}};
  const hop=(n,x0,x1,h,t0,t1)=>[(k,u)=>({fold:1,aim:90,cap:1,ext:-.1,dx:x0+(x1-x0)*u,rise:Math.sin(u*Math.PI)*h,roll:t0+(t1-t0)*u,strap:Math.cos(u*3.1)*9,crest:Math.cos(u*3.1)*24,tail:Math.cos(u*3.1)*18}),n],SQ={fold:1,aim:90,cap:1,ext:-.1};
  const M=MONSTERS.scopebird={draw,w:W,h:H,x:CX,g:GR,land:25,gone:66,moves:{
    // the eye comes first: a telescope slides in from the edge, one tube after another, and has a good look. Then the rest of the bird catches up with it
    arrive:track([[{dx:85,ext:-.6},1],[{dx:85,ext:.5,aim:3},4,2],[{dx:85,ext:1.9,aim:8},4,2],[{dx:85,ext:3.2,aim:1},4,2],[{dx:85,ext:4.6,aim:5},4,2],[{dx:85,ext:4.6,aim:5,look:[0,-2],cap:.1},3,1],[{dx:85,ext:4.6,aim:5,cap:1},2,1],[{dx:85,ext:4.7,aim:5,iris:.55,cap:-.15},7,1],[(k,u)=>slide(u),6],
      [{dx:-4,sq:4,ext:.15,aim:9,feet:[[9,0],[6,0],[5,0]],lean:-3,crest:26,strap:-9,cap:.2},3,1],[{dx:-1,feet:[[2,7],[6,0],[4,0]],aim:4},2,1],[{feet:[[0,0],[2,6],[4,0]],crest:8},2,1],[{feet:[[0,0],[0,0],[2,5]],aim:7},2,1],[{sq:1,crest:-6},2,1],[{},3,2]]),
    // finds a star, turns the tube until it is sharp; then finds you, and has to look twice; then counts its feet. One, two, three
    idle:track([[{sq:1},4,2],[{},3,2],[{...UP,aim:-34,ext:.15},5,5],[{...UP,aim:-40,ext:.75,eye:'star',crest:18},4,3],[{...UP,aim:-40,ext:.5,eye:'star'},4,3],[{...UP,aim:-40,ext:.8,eye:'star',strap:3},8,3],[{aim:12,ext:.3,nk:[0,1],crest:-22,strap:8},5,5,'io'],[{aim:13,ext:1.05,nk:[-3,2],iris:.5,cap:-.14,crest:-8},5,4],[{aim:13,ext:1.4,nk:[-5,2],iris:.42,cap:-.2,crest:-2},9,3],
      [{ext:.2,cap:1,aim:5,crest:14,strap:-5},6,5],[{cap:0},4,2],[{feet:[[0,6],[0,0],[0,0]],aim:20,nk:[-1,1]},3,2],[{feet:[[0,0],[0,6],[0,0]],aim:26,nk:[-1,1]},3,2],[{feet:[[0,0],[0,0],[0,6]],aim:30,nk:[-1,1]},3,2],[{},5,5]]),
    // drinks in starlight through the big glass until the tube glows, bends down, and lets it out again as one hot point that comes over the snow
    attack:track([[{aim:18,sq:3,ext:-.1,lid:.25},3,2],[k=>({...UP,aim:-48,ext:.12+k*.02,nk:[8,8],y:-6,hot:Math.min(1,k/8),glow:k>2?1:0,wing:-28-k*2,puff:k*.25,feet:[[-5,0],[0,0],[5,0]]}),10,3],[{aim:30,ext:.2,nk:[-2,-3],hot:1,glow:1,wing:-70,puff:1,lean:-2,crest:-26,strap:9,feet:[[-3,0],[0,0],[3,0]]},2,2],
      [k=>({aim:aimAt(spot(k+15),[-3,-4]),ext:.42,nk:[-3,-4],hot:1,glow:1,wing:-74+(k%4<2?4:-4),lean:-1,lid:.24,slant:.2,crest:-10-k,feet:[[-3,0],[0,0],[3,0]],strap:5-k*.7}),14],[{aim:26,ext:.1,nk:[1,0],hot:.45,cap:.3,wing:-30,crest:10},2,2],[{aim:10,ext:-.1,nk:[2,1],cap:1,crest:16,strap:-6},4,2],[{aim:2,ext:.1,cap:1,nk:[1,0],sq:1},4,1],[{ext:.35,cap:-.1,iris:.7},4,2],[{},3,2]]),
    // the tube is knocked right in; it teeters on two legs of the three until the head comes out again
    hurt:[[HURT,2],[HURT2,4],[{...B0,dx:4,ext:.8,aim:14,nk:[0,1],iris:.5,crest:24,strap:-8,cap:-.15,feet:[[0,3],[0,0],[0,0]]},3],[{...B0,dx:1,ext:.1,aim:2,crest:-6},2]],
    // jammed. It pulls; it pulls harder; out it comes, much too far, and hangs. The cap falls shut. So it folds itself up, one, two, three, and hops home in the dark
    escape:track([[HURT,3],[HURT2,3],[k=>({dx:9,ext:-.38+(k%4<2?0:.1),aim:-4,nk:[4+(k%4<2?0:-3),3],eye:'open',iris:.5,lid:.4,slant:-.2,wing:-20+(k%4<2?0:14),crest:k%4<2?10:-16,strap:k%4<2?6:-4,lean:k%4<2?2:-1}),8],[{dx:9,ext:2.3,aim:2,nk:[-1,-1],iris:.45,cap:-.2,crest:-34,strap:-10,feet:[[0,3],[0,0],[0,2]]},3,1],[{dx:9,ext:2.3,aim:27,nk:[-2,1],iris:.5,look:[1,-2],crest:12,strap:8},5,3,'back'],[{dx:9,ext:2.3,aim:28,nk:[-2,2],cap:1,crest:16,sq:1},4,2,'in'],
      [{dx:9,ext:.4,aim:50,nk:[-1,2],cap:1,sq:2},3,2],[{dx:9,ext:0,aim:66,cap:1,fold:.4,feet:[[7,0],[0,0],[0,0]]},3,1],[{dx:9,ext:0,aim:80,cap:1,fold:.7,feet:[[4,0],[0,0],[-3,0]]},3,1],[{...SQ,dx:9,strap:4},3,1],[{...SQ,dx:9,y:-3,sq:1,roll:5},2,1],hop(6,10,27,13,4,15),[{...SQ,dx:27,y:-3,roll:4},1],hop(6,28,46,14,4,-10),[{...SQ,dx:47,y:-3,roll:2},1],hop(6,48,70,16,4,16),[{...SQ,dx:71,y:-3,roll:4},1],hop(5,73,96,14,4,18),[{...SQ,dx:140},4]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,Q=C.hot,at=(m,t)=>{for(const[q,n]of M.moves[m]){if(t<n)return q;t-=n}return null},steam=(X,Y,t,s=1)=>{if(t<0||t>12)return;const u=t/12,r=1+u*2.6*s;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&fxRand(Math.round(i+9)*5+Math.round(j+9)*7+Math.round(X),3)>(u-.3)*1.5)p(X+i+Math.sin(u*5+X)*1.5,Y+j-u*13,i+j<0?'#ffffff':'#c9cdee')};
      if(mv==='arrive'){glint(p,k-1,196,42,3);if(k>=26&&k<32)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2],[0,4],[1,4]])p(102+a,20+b,'#ffd45e');for(let i=0;i<6;i++)puff(p,k-32-i,x+84-i*14,G,6,FX_C.snow,i);bits(p,k-37,x-10,G-2,16,FX_C.snow,{sp:3,up:2,seed:4});puff(p,k-38,x-14,G,8,FX_C.snow,8);for(const[t,a]of[[43,-14],[45,3],[47,19]])puff(p,k-t,x+a,G,3.4,FX_C.snow,t)}
      if(mv==='idle'){const t=k%M.moves.idle.length;if(t>9&&t<30){glint(p,(t-10)%7,80,9,t>22?5:3,Q);if(t>22)glint(p,(t-22)%7,80,9,2,FX_C.snow)}for(const[i,a]of[[62,-14],[65,5],[68,20]])puff(p,t-i,x+a,G,3,FX_C.snow,i)}
      const q=at(mv,k);if(!q)return;
      if(mv==='attack'){const[X,Y,r]=lensAt(q,x,G);
        // threads of starlight run down out of the sky into the glass
        if(k>=3&&k<14)for(let i=0;i<13;i++){const a=(-176+i*12.6+fxRand(i,2)*7)*RAD,u=((k-3)*.13+fxRand(i,3))%1,R0=46+fxRand(i,4)*34,R=6+(R0-6)*(1-u*u),l=9+u*12,sx=X+Math.cos(a)*R0,sy=Y+Math.sin(a)*R0;for(let d=R;d<Math.min(R0,R+l);d+=.8){const c=(d-R)/l;p(X+Math.cos(a)*d,Y+Math.sin(a)*d,c<.25?Q[3]:c<.6?Q[2]:'#b98a5a')}
          if((k+i)%5<2)for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])p(sx+a,sy+b,a||b?'#ffe9b0':'#ffffff')}
        if(k===12||k===13)star(p,k-12,X,Y,9,Q);
        if(k>=15&&k<29){const sx=spot(k),w=k===15?.5:1,n=Math.hypot(X-sx,Y-G);const ox=(Y-G)/n,oy=(sx-X)/n;
          for(let i=2;i<n;i++){const u=i/n,h=(7.4*(1-u)+.8)*w,cx=X+(sx-X)*u,cy=Y+(G-Y)*u;for(let d=-h;d<=h;d+=.7){const e=Math.abs(d)/h,X2=Math.round(cx-ox*d*-1),Y2=Math.round(cy-oy*d*-1);if(e>.82)p(X2,Y2,Q[1]);else if(u>.72||e<.3)p(X2,Y2,Q[u>.55||e<.16?3:2]);else if((X2+Y2+k)%2===0)p(X2,Y2,Q[2])}} // a cone of light, narrowing to a point
          const s=3+(k%2);for(let j=-s;j<=s;j++)for(let i=-s*1.6;i<=s*1.6;i++){const d=Math.abs(i)/(s*1.6)+Math.abs(j)/s;if(d<=1)p(sx+i,G+j*.6,Q[d<.4?3:d<.75?2:1])}bits(p,k%4,sx,G-1,6,Q,{sp:2.4,up:2.2,seed:k>>2,life:6})}
        // the line it leaves: melted, then freezing over again
        for(let t=15;t<Math.min(k,29);t++){const a=spot(t),b=spot(t+1),age=k-t;for(let X2=Math.round(b);X2<=a;X2++)if(age<22||(X2*7)%5>age-22)for(let j=0;j<3;j++)p(X2,G+1+j-(j&&X2%5===0?1:0),age<4?Q[2-(j>1?1:0)]:age<9?(j?'#7a4a6e':Q[0]):j===1?'#6f8fd0':'#8ea6dc');if(t%2)steam(a,G-1,age-2)}
        star(p,k-25,hx+42,G-14,14,Q);bits(p,k-25,hx+42,G-8,24,Q,{sp:3.6,up:2.8,seed:6});ring(p,k-25,hx+40,G+1,5,30,Q,.25,8);for(let i=0;i<5;i++)steam(hx+32+i*5,G-8-i%2*8,k-28-i,1.3);for(let i=0;i<4;i++)steam(X-2+i*2,Y-6,k-30-i*3)}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-16,G-46,14,FX_C.gold,{sp:3,seed:2});for(let i=0;i<5;i++){const u=k-i*.6;if(u>=0&&u<16){const X=x+8+(fxRand(i,4)-.3)*30+Math.sin(u*.6+i)*3,Y=G-40+u*1.7-Math.max(0,5-u)*2.4;p(X,Y,'#ffffff');p(X+1,Y,'#eef2fd');p(X+2,Y-1,'#c0c9ea')}}}
      if(mv==='escape'){bits(p,k,x-16,G-46,14,FX_C.gold,{sp:3,seed:2});
        if(k>=6&&k<14&&k%4>1)for(let i=0;i<3;i++){const a=(-150+i*40)*RAD;for(let j=6;j<10;j++)p(x-10+Math.cos(a)*(j+3),G-52+Math.sin(a)*(j+3),Q[2])}
        const[X,Y]=lensAt(q,x,G);star(p,k-14,X+8,Y,9,FX_C.gold);if(k===23||k===24)for(const s of[-1,1])for(let j=0;j<4;j++)p(X+s*(11+j),Y-8-j,Q[2]);
        for(const[t,a]of[[29,-4],[32,4],[35,12]])puff(p,k-t,x+a,G,4,FX_C.snow,t);const L=[[40,12],[47,30],[54,49],[61,73]];for(const[t,a]of L){puff(p,k-t,x+a,G,6,FX_C.snow,t);bits(p,k-t,x+a,G-1,7,FX_C.snow,{sp:1.8,up:1.6,seed:t,life:8});if(k>t+1)for(let i=-2;i<=2;i++)for(let j=0;j<2;j++)p(x+a+i,G+1+j,'#8f90c8')} // and one neat hole after another
      }
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
