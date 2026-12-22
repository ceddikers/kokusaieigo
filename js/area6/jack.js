'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Jack-in-the-box: a painted box with a crank and, inside, a jester on a very long spring who cannot wait to shout
// "Boo!". All you see at first is his eyes under the lid. The crank turns by itself, but never while he is looking at it.
{
  const W0=176,H0=128,X0=122,G0=122,sheet=()=>pxSheet(W0,H0);
  const lay=(S,D,a,px,py,sep,tx=px,ty=py)=>{let x0=999,x1=0,y0=999,y1=0;D.g.forEach((r,y)=>r.forEach((c,x)=>{if(c){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}));if(x1<x0)return;const o=[];
    const q=a*Math.PI/180,c=Math.cos(q),s=Math.sin(q),X=[],Y=[];for(const[u,v]of[[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){X.push(tx+(u-px)*c-(v-py)*s);Y.push(ty+(u-px)*s+(v-py)*c)}
    for(let y=Math.max(0,Math.floor(Math.min(...Y)));y<=Math.min(H0-1,Math.max(...Y)+1);y++)for(let x=Math.max(0,Math.floor(Math.min(...X)));x<=Math.min(W0-1,Math.max(...X)+1);x++){const u=Math.round(px+(x-tx)*c+(y-ty)*s),v=Math.round(py-(x-tx)*s+(y-ty)*c),k=D.g[v]&&D.g[v][u];if(k)o.push([x,y,k])}S.part(o,sep)};
  // a smooth line through a few points
  const curve=(P,step)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/step));for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);return o};
  const C={red:['#7a1630','#c22c42','#ee5550','#ff9a80'],side:['#5a1030','#8f1f3c','#b83244','#d9504e'],gold:['#94561c','#d9952e','#ffcf5a','#fff2b8'],cream:['#b98f8a','#f0d6bc','#fff3dc','#ffffff'],teal:['#125a6a','#1f8f94','#4cc8b8','#b0f4dc'],
    face:['#c08a92','#f6d5c6','#fff1e4','#ffffff'],pink:['#7d1450','#c62a70','#f0589a','#ffa6cc'],green:['#14594a','#2a9a68','#5fd08a','#c0f8c4'],steel:['#3f4870','#7f8cb8','#c4d0ec','#ffffff'],glove:['#8e9cc8','#dfe6f8','#ffffff','#ffffff'],hole:'#1e0c28'};
  const K={k:'#2a0f24',w:'#ffffff',m:'#6a1436',r:'#ff6a7c',d:'#1f8f94',p:'#ff9aa8',y:'#ffd98a',v:'#c9b8e4'};
  const EYES={open:['.kk...kk.','kwkk.kwkk','kkkk.kkkk','.kk...kk.'],boo:['wwww.wwww','wkkw.wkkw','wkkw.wkkw','wwww.wwww'],glad:['.........','.kk...kk.','k..k.k..k','.........'],hurt:['k..k.k..k','.kk...kk.','.kk...kk.','k..k.k..k'],
    dizzy:['.kkk.kkk.','k..k.k..k','k.kk.k.kk','.k....k..'],uh:['.ww...ww.','wkkw.wkkw','wwww.wwww','.ww...ww.']};
  const MOUTH={grin:['m.......m','mwwwwwwwm','.mrrrrrm.','..mmmmm..'],boo:['..mmmmm..','.mwwwwwm.','.mrrrrrm.','.mrrrrrm.','..mmmmm..'],wavy:['.........','.mm.mm.mm','m..m..m..'],o:['..mmm..','.mrrrm.','..mmm..'],tiny:['.mmm.']};
  // the jester from the collar up: round pale face, a three-horned hat with bells, sleeves and big gloves. The neck is at (0,0)
  function jester(T,nx,ny,p){const{eyes='open',mouth='grin',hat=0,arms='wide',arms2=arms}=p,cy=ny-11;
    const horn=(pts,r,w)=>{const l=curve(pts,1.5);for(let i=1;i<l.length;i++){const k=1-i/l.length;T.limb(l[i-1],l[i],w*(.35+.65*k),w*(.35+.65*k),r,0)}const e=l[l.length-1];T.blob([[e[0],e[1]+1,2.3,2.3,C.gold]],1);T.part([[e[0],e[1]+2,K.k]])};
    const hand=(s,kind)=>{const sh=[nx+s*6,ny-1],h={wide:[17,-7],up:[19,-19],down:[10,9],out:[20,-1],reach:[13,-27],hold:[8,3],ear:[13,-13]}[kind],e=[(sh[0]+nx+s*h[0])/2+(kind==='ear'?s*4:kind==='up'?s*6:0),(sh[1]+ny+h[1])/2+(kind==='up'||kind==='reach'?0:2)],q=[nx+s*h[0],ny+h[1]];
      T.limb(sh,e,4.6,4.2,s<0?C.pink:C.green,1).limb(e,q,4.2,4,s<0?C.green:C.pink,0);T.blob([[q[0],q[1],3.5,3.2,C.glove],[q[0]-s*1.4,q[1]-2.8,1.5,1.9,C.glove,1]],1)};
    hand(1,arms2);
    // the hat, behind and over the head
    horn([[nx+2,cy-6],[nx+5+hat*.4,cy-15],[nx+11+hat*1.4,cy-19-Math.abs(hat)*.2],[nx+16+hat*1.6,cy-14]],C.pink,8);
    T.blob([[nx,cy,10.2,9.4,C.face]],1);
    T.blob([[nx-4.5,cy-6.4,5.4,4.4,C.pink],[nx+4.5,cy-6.4,5.4,4.4,C.green],[nx,cy-8.4,5,3.6,C.pink,1]],1);
    horn([[nx-5,cy-6],[nx-12+hat*.5,cy-12],[nx-18+hat,cy-9],[nx-19+hat*1.2,cy-1-Math.abs(hat)*.3]],C.green,8);horn([[nx+6,cy-6],[nx+13+hat*.5,cy-11],[nx+18+hat,cy-6],[nx+18+hat*1.2,cy+2-Math.abs(hat)*.3]],C.green,7.4);
    const band=[];for(let i=-9;i<=9;i++){const y=cy-4.4+Math.abs(i)*.12;band.push([nx+i,y,C.gold[i<-3?3:i<4?2:1]],[nx+i,y+1,C.gold[(i+30)%4<2?2:1]]);if((i+30)%4===0)band.push([nx+i,y+2,C.gold[1]])}T.part(band,0);
    // face: nose, cheeks, a painted tear
    T.map(EYES[eyes],K,nx-6,cy-1-(eyes==='boo'?1:0));T.part([[nx+4,cy+3,K.d],[nx+4,cy+4,K.d]]);T.part([[nx-8,cy+3,K.p],[nx-7,cy+3,K.p],[nx+6,cy+3,K.p],[nx+7,cy+3,K.p]]);
    T.blob([[nx-1.5,cy+2.6,1.7,1.6,C.red]],0);T.part([[nx-2,cy+2,'#ffd0c0']]);const m=MOUTH[mouth];T.map(m,K,nx-1-Math.floor(m[0].length/2),cy+4);
    // the ruff, points in two colours
    for(let i=-3;i<=3;i++)T.shard(nx+i*3,ny-2.4,7,5.4,90+i*-15,i%2?C.gold:C.teal,1);T.blob([[nx,ny-2,8.4,1.6,C.gold]],1);
    hand(-1,arms)}
  // the spring from a to b: the same seven coils however far it is pulled. up = the way the head points
  function spring(S,a,b,rot,sway=0){const q=rot*Math.PI/180,L=Math.max(6,Math.hypot(b[0]-a[0],b[1]-a[1])),c1=[a[0]+sway,a[1]-L*.55],c2=[b[0]-Math.sin(q)*L*.5+sway,b[1]+Math.cos(q)*L*.5],n=7,N=n*30,back=[],front=[],r=6.4-Math.min(1.6,L/70);
    for(let i=0;i<=N;i++){const u=i/N,v=1-u,x=v*v*v*a[0]+3*v*v*u*c1[0]+3*v*u*u*c2[0]+u*u*u*b[0],y=v*v*v*a[1]+3*v*v*u*c1[1]+3*v*u*u*c2[1]+u*u*u*b[1],dx=3*v*v*(c1[0]-a[0])+6*v*u*(c2[0]-c1[0])+3*u*u*(b[0]-c2[0]),dy=3*v*v*(c1[1]-a[1])+6*v*u*(c2[1]-c1[1])+3*u*u*(b[1]-c2[1]),l=Math.hypot(dx,dy)||1,
      w=u*n*6.283,o=Math.cos(w)*r,t=Math.sin(w)*1.7,X=x-dy/l*o+dx/l*t,Y=y+dx/l*o+dy/l*t;
      if(Math.sin(w)<0)back.push([X,Y,C.steel[0]],[X,Y+1,C.steel[0]]);else{const k=C.steel[o<-r*.3?3:o<r*.5?2:1];front.push([X,Y,k],[X,Y+1,C.steel[1]])}}
    S.part(back,1);S.part(front,1)}
  const STAR=['...y...','..yyy..','yyyyyyy','.yyyyy.','.yy.yy.','yy...yy'];
  function draw(p){
    const{x=0,by=0,tilt=0,sq=0,gap=0,lid=0,crank=0,look=-1,peep='open',jack=null}=p,D=sheet(),S=tilt?sheet():D,X=X0+x,gy=G0-1-by,bh=29-sq,w0=Math.round(X-19-sq*.5),w1=Math.round(X+9+sq*.3),dp=10,rise=i=>-Math.round(i*.55),top=gy-2-bh;
    const mouth=[X-1,top+2];
    // the lid thrown open: it stands up behind the box, its yellow lining towards us
    if(lid>0){const l=[];const a=Math.min(1,lid);for(let j=0;j<=Math.round(19*a);j++)for(let i=w0-1;i<=w1+1;i++){const X1=i+dp+Math.round(j*.18*(1.6-a)),Y1=top-5-j,e=i<w0+1||i>w1-1||j>Math.round(19*a)-2||j<1;l.push([X1,Y1,e?C.gold[i<w0+3?3:j<1?0:2]:(i+j+200)%6===0||(i-j+200)%6===0?C.teal[1]:C.teal[i<X-6?2:1]])}D.part(l,1)}
    // inside: dark
    if(lid>0||gap>0){const l=[];for(let j=0;j<=5;j++)for(let i=w0+1;i<=w1-1;i++)l.push([i+Math.round(j*1.8),top-j+1,C.hole]);if(!lid)for(let j=0;j<=gap+2;j++)for(let i=w0+1;i<=w1+Math.max(0,dp*(1-j/(gap+2))-1);i++)l.push([i,top-j,C.hole]);D.part(l)}
    if(jack){const J=pxSheet(84,84),{to,rot=0,sway=0}=jack,n=[mouth[0]+to[0],mouth[1]+to[1]];if(Math.hypot(...to)>3)spring(D,mouth,n,rot,sway);jester(J,42,50,jack);lay(D,J,rot,42,50,1,n[0],n[1])}
    // front and side: red paint, gold corners, a band of diamonds and a star in a ring
    const fr=[];for(let j=0;j<bh;j++)for(let i=w0;i<=w1;i++){const y=top+j,u=(i-w0)/(w1-w0),b=j<2||j>bh-3||i<w0+2||i>w1-2,m=(w0+w1)/2,mj=bh/2,d=Math.hypot((i-m),(j-mj)*1.03),t=u<.2?3:u<.68?2:1;
      let c=b?C.gold[j<1||i<w0+1?3:j>bh-2||i>w1-1?0:u<.5?2:1]:d<9.6?(d>8.2?C.gold[i+j<m+mj?3:1]:C.teal[i-m+j-mj<-5?2:1]):(()=>{const q=Math.abs((i-w0+1)%7-3.5)/3.2+Math.abs((j+2)%9-4.5)/4.2;return q<.62?C.cream[t]:C.red[t]})();fr.push([i,y,c])}
    const sd=[];for(let i=1;i<=dp;i++)for(let j=0;j<bh;j++){const y=top+j+rise(i),b=j<2||j>bh-3||i>dp-2;sd.push([w1+i,y,b?C.gold[j<1?2:i>dp-1||j>bh-2?0:1]:(i+Math.floor(j/2)+40)%4===0?C.side[0]:C.side[i<4?2:1]])}
    for(const[a,b]of[[w0+3,0],[w1-3,0],[w1+dp-2,-5]])D.blob([[a,gy+b-1,2.8,2.4,C.gold]],1);
    D.part(sd,1);D.part(fr,0);D.map(STAR,{y:C.gold[2]},Math.round((w0+w1)/2)-3,Math.round(top+bh/2)-3);D.part([[Math.round((w0+w1)/2)-1,top+bh/2-1,C.gold[3]],[Math.round((w0+w1)/2),top+bh/2-2,C.gold[3]],[Math.round((w0+w1)/2)-1,top+bh/2,C.gold[3]]]);
    // the crank on the side: a brass boss, an arm, a wooden knob
    {const ax=w1+dp-3,ay=top+Math.round(bh/2)-2,q=crank*Math.PI/180,kx=ax+3+Math.cos(q)*3,ky=ay+Math.sin(q)*8;D.blob([[ax,ay,2.6,3,C.gold]],1).limb([ax,ay],[ax+4,ay],2.6,2.6,C.gold,0).limb([ax+4,ay],[kx+2,ky],2.2,2,C.steel,1).limb([kx+2,ky],[kx+6,ky],2,2,C.steel,0).blob([[kx+8,ky,3,2.8,C.teal]],1)}
    // the lid, shut or held up a little with his eyes in the gap
    if(!lid){const t0=top-gap,l=[];
      if(gap>2){const e=peep==='shut'?['.............','.............','kkkkk...kkkkk','.............']:look<0?['.www.....www.','wkkww...wkkww','wkkww...wkkww','.www.....www.']:look>0?['.www.....www.','wwkkw...wwkkw','wwkkw...wwkkw','.www.....www.']:['.www.....www.','wwkww...wwkww','wwkww...wwkww','.www.....www.'];if(peep==='wide'){e[0]=e[3]='wwwww...wwwww'}D.map(e,peep==='shut'?{k:'#9a86b8'}:K,Math.round((w0+w1)/2)-7+look*3,top-Math.min(gap,5)-(gap>7?1:0));
        for(const s of[-1,1])for(let i=0;i<3;i++)D.part([[Math.round((w0+w1)/2)-1+s*9+i,top-1,C.glove[2]],[Math.round((w0+w1)/2)-1+s*9+i,top,C.glove[i===2?1:2]],[Math.round((w0+w1)/2)-1+s*9+i,top+1,C.glove[1]]])}
      const back=top-6;for(let i=w0-2;i<=w1+2;i++)for(let j=0;j<4;j++)l.push([i,t0-4+j,j===0?C.gold[3]:j===3?C.gold[0]:C.gold[i<X-10?3:i<X+2?2:1]]);
      for(let i=1;i<=dp;i++){const f=i/dp,y=Math.round((t0-4)*(1-f)+(back-4)*f);for(let j=0;j<4;j++)l.push([w1+2+i,y+j,C.gold[j===3?0:1]])}
      const n=Math.max(0,5-gap*.8);for(let j=1;j<=n;j++)for(let i=w0-1;i<=w1+1;i++)l.push([i+Math.round(j*dp/6),t0-4-j,(i+j*2+200)%8<4?C.red[i<X-8?3:2]:C.cream[i<X-8?3:2]]);
      D.part(l,1)}
    if(tilt)lay(S,D,tilt,tilt>0?X+16:X-19,gy+1,0);
    for(let r=G0+1;r<H0;r++)S.g[r].fill(null);
    return S.done();
  }
  // he looks away: the crank turns. He looks round: it stops
  const idle=[];{let c=0;const turn=(n,o,s=720/21)=>{for(let i=0;i<n;i++){c+=s;idle.push([{gap:7,crank:c,...o},2])}},hold=(n,o)=>idle.push([{gap:7,crank:c,...o},n]);
    turn(9,{look:-1});hold(2,{look:0});hold(9,{look:1});hold(2,{look:0});turn(3,{look:-1});hold(10,{look:1,peep:'wide',gap:8});turn(3,{look:0});turn(6,{look:-1});hold(2,{peep:'shut'})}
  const BOO={to:[-80,-18],rot:-186,sway:-4,eyes:'boo',mouth:'boo',arms:'out',arms2:'out',hat:3};
  const wag=(d,h,o={})=>({to:[d,-32+Math.abs(d)*.3],rot:d*1.3,sway:-d*.3,eyes:'dizzy',mouth:'wavy',arms:'down',arms2:'down',hat:h,...o});
  const HIT={dx:6,tilt:7,sq:3,lid:1,jack:{to:[5,-7],rot:24,eyes:'hurt',mouth:'o',arms:'up',arms2:'up',hat:6}};
  const hop=(x0,x1)=>{const d=x1-x0;return[
    [{dx:x0,sq:-3,lid:1,jack:{to:[d*.4,-31],rot:-46,eyes:'open',mouth:'grin',arms:'reach',hat:5}},2],[{dx:x0,lid:1,jack:{to:[d*.95,-28],rot:-130,eyes:'open',mouth:'grin',arms:'reach',hat:5}},1],
    [{dx:x0,sq:1,lid:1,jack:{to:[d,-3],rot:-182,eyes:'glad',mouth:'grin',arms:'out',hat:-3}},4],
    [{dx:Math.round(x0+d*.3),by:16,tilt:-14,lid:1,jack:{to:[d*.7,-1+15],rot:-182,eyes:'glad',mouth:'grin',arms:'out',hat:-3}},1],[{dx:Math.round(x0+d*.7),by:27,tilt:-8,lid:1,jack:{to:[d*.3,22],rot:-181,eyes:'glad',mouth:'grin',arms:'out',hat:-3}},1],[{dx:x1,by:13,crank:90,gap:2},1],[{dx:x1,sq:6,crank:120},3]]};
  const M=MONSTERS.jack={draw,w:W0,h:H0,x:X0,g:G0,land:17,gone:71,moves:{
    // he travels like an inchworm: out he springs, plants himself on his hands, and pulls the box over on top of him
    arrive:[...hop(88,42),...hop(42,0),[{sq:-2,by:3,crank:150},2],[{sq:2,crank:180},3],[{gap:3,look:0,crank:204},3],[{gap:6,look:0,peep:'shut',crank:204},2],[{gap:7,look:-1,crank:360},4]],
    idle,
    // the lid clacks shut, the crank races, the box bulges, and then... BOO! all the way across and upside down
    attack:[[{gap:7,peep:'shut',crank:20},1],[{sq:2,crank:60},2],...[0,1,2,3,4,5,6].map(i=>[{x:i%2?1:-1,sq:i%2?-1:1,gap:i%3===1?2:0,look:0,crank:120+i*75},1]),[{sq:6,crank:650},3],
      [{sq:-4,lid:1,by:2,crank:690,jack:{to:[-3,-31],rot:-3,eyes:'boo',mouth:'grin',arms:'up',hat:-7}},2],[{sq:-1,lid:1,crank:700,jack:{to:[-34,-38],rot:-62,sway:-3,eyes:'boo',mouth:'grin',arms:'reach',hat:7}},1],[{lid:1,crank:700,jack:{to:[-67,-38],rot:-128,sway:-3,eyes:'boo',mouth:'grin',arms:'reach',hat:7}},1],
      [{sq:1,lid:1,crank:700,jack:{...BOO,to:[-82,-20],hat:-6}},2],...[0,1,2,3].map(i=>[{lid:1,crank:700,jack:{...BOO,to:[-80+(i%2)*2,-20-(i%2)*2],eyes:'glad',mouth:i%2?'grin':'boo',hat:i%2?3:-2,arms:i%2?'wide':'out'}},2]),
      [{lid:1,sq:-2,crank:700,jack:{to:[-50,-38],rot:-90,eyes:'glad',mouth:'grin',arms:'down',hat:-7}},1],[{lid:1,sq:-2,crank:700,jack:{to:[-12,-29],rot:-20,eyes:'glad',mouth:'grin',arms:'down',hat:-7}},1],[{sq:7,crank:720},3],[{sq:-2,by:2,crank:720},2],[{sq:1,crank:720},2],[{gap:5,look:-1,peep:'shut',crank:720},2],[{gap:7,look:-1,crank:744},4]],
    // the blow knocks the lid open and him half out of it
    hurt:[[HIT,2],[{dx:9,tilt:4,sq:0,lid:1,jack:{to:[9,-15],rot:34,sway:-3,eyes:'dizzy',mouth:'wavy',arms:'down',arms2:'down',hat:9}},4],[{dx:5,sq:-1,lid:1,jack:{to:[-3,-9],rot:-12,eyes:'dizzy',mouth:'wavy',arms:'hold',hat:-5}},2],[{dx:2,sq:4},2],[{gap:7,look:0,peep:'wide'},2]],
    // out to the end of his spring, swinging like a metronome; snapped back in; the box rocks and falls over; and at last
    // he fires himself out sideways, and the box has to follow
    escape:[[HIT,2],[{dx:9,tilt:4,sq:-3,lid:1,jack:wag(4,2,{to:[4,-32],eyes:'hurt',mouth:'o',arms:'up',arms2:'up'})},2],...[[31,8,3],[10,9,1],[-16,3,1],[-34,-8,3],[-10,-9,1],[14,-2,1],[27,7,3],[4,7,1],[-23,-7,3],[0,-6,1],[15,5,3]].map(([d,h,n])=>[{dx:9,sq:0,lid:1,tilt:d>18?-2:d<-18?3:0,jack:wag(d,h)},n]),[{dx:9,lid:1,jack:wag(2,0,{eyes:'uh',mouth:'tiny'})},5],
      [{dx:9,lid:1,sq:2,jack:{to:[1,-20],rot:0,eyes:'uh',mouth:'o',arms:'reach',arms2:'reach',hat:0}},1],[{dx:9,sq:8,crank:40},3],[{dx:0,by:9,sq:-3,crank:60},2],[{dx:-10,sq:3,tilt:-10,crank:60},2],[{dx:-16,by:2,tilt:11,crank:60},2],[{dx:-22,tilt:-8,crank:60},2],[{dx:-26,tilt:18,crank:60},2],[{dx:-26,tilt:38,crank:60},2],[{dx:58,x:-84,tilt:66,crank:60},1],[{dx:58,x:-84,tilt:90,crank:60},5],[{dx:58,x:-84,tilt:90,crank:150},2],
      [{dx:58,x:-84,tilt:90,lid:1,crank:150,jack:{to:[-2,-9],rot:-70,eyes:'uh',mouth:'tiny',arms:'hold',arms2:'hold',hat:-4}},1],[{dx:58,x:-84,tilt:90,lid:1,crank:150,jack:{to:[-3,-12],rot:-80,eyes:'uh',mouth:'tiny',arms:'hold',arms2:'hold',hat:3}},6],
      [{dx:58,x:-84,tilt:90,lid:1,crank:60,jack:{to:[0,-30],rot:0,eyes:'open',mouth:'boo',arms:'reach',arms2:'reach',hat:0}},1],[{dx:58,x:-84,tilt:90,lid:1,sq:-2,crank:60,jack:{to:[0,-50],rot:0,eyes:'open',mouth:'boo',arms:'reach',arms2:'reach',hat:0}},4],...[62,80,112,150].map((d,i)=>[{dx:d,x:-84,tilt:90,by:[0,5,10,3][i],lid:1,crank:60,jack:{to:[0,-50+i*8],rot:0,eyes:'open',mouth:'boo',arms:'reach',arms2:'reach'}},1]),[{dx:190,gap:0},5]],
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
  const NOTES=[['.kkk.','.kywk','.kykk','kky..','kyyk.','.kk..'],['kkkkkkk','kyyyyyk','kykkkyk','kyk.kyk','yyk.yyk','yyk.yyk']],BIG=[['wwwwww..','wyyyyyy.','yyy..yyy','yyy..yyy','yyyyyy..','yyyyyyy.','yyy..yyy','ooo..ooo','ooooooo.','oooooo..'],['..wwww..','.wyyyyy.','yyy..yyy','yyy..yyy','yyy..yyy','yyy..yyy','yyy..yyy','ooo..ooo','.oooooo.','..oooo..'],['www','yyy','yyy','yyy','yyy','yyy','.y.','...','ooo','ooo']];let sign=null;
  const word=()=>sign||(sign=[BIG[0],BIG[1],BIG[1],BIG[2]].map(r=>pxSheet(12,14).map(r,{w:'#fff6c8',y:'#ffd25e',o:'#f0903a'},2,2).done()));
  const PAPER=['#ff7088','#ffd25e','#6fd6c4','#a8c4ff','#ffffff','#7fe09a'],NC=['#ffd25e','#ff9ec0','#8ce8d4'];
  M.under=(p,q,mx,G)=>{if(q.x>-20||q.x==null)return;const c=mx+q.x+36,w=22;for(let i=-w;i<=w;i++)for(let j=0;j<3;j++)if((i/w)**2+((j-1)/1.6)**2<1)p(c+i,G+j,'#9db4dc')}; // the shadow when he lies on his side
  M.fx=(p,mv,k,T)=>{const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T;
    const pic=(rows,key,X,Y)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(X+i,Y+j,key[c])}));
    const note=(t,X,Y,i)=>{if(t<0||t>20||t>15&&t%2)return;pic(NOTES[i%2],{k:'#2a1040',y:NC[i%3],w:'#ffffff'},Math.round(X-t*.7+Math.sin(t*.4+i)*3),Math.round(Y-t*1.1))};
    // paper squares that flutter down turning over, and lie on the snow for a while
    const paper=(t,X,Y,n,seed,vx=0,sp=3.4,life=44)=>{if(t<0||t>life)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*6.283,v=sp*(.4+fxRand(i,seed+1)*.8),d=(1-Math.exp(-t/5))*5,land=G+1+Math.floor(fxRand(i,seed+2)*6);let X1=X+(Math.cos(a)*v+vx)*d+Math.sin(t*.45+i*2)*2,Y1=Y+(Math.sin(a)*v-1.6)*d*.8+t*t*.03+t*.5;const down=Y1>=land;if(down){Y1=land;X1=X+(Math.cos(a)*v+vx)*d}if(t>life-10&&(t+i)%3===0)continue;
      const c=PAPER[i%6],f=down?1:Math.floor(t*.6+i)%4;p(X1,Y1,c);if(f!==1)p(X1,Y1+1,c);if(f!==2)p(X1+1,Y1,c);if(f===0)p(X1+1,Y1+1,i%2?c:'#ffffff')}};
    const thump=(t,X,r=8,s=1)=>{puff(p,t,X-16,G,r,FX_C.snow,s);puff(p,t,X+16,G,r,FX_C.snow,s+3);ring(p,t,X,G+1,16,40,FX_C.snow,.22,7)};
    if(mv==='arrive'){puff(p,k-3,x+42,G,7);thump(k-10,x+42);puff(p,k-16,x-4,G,7,FX_C.snow,5);thump(k-23,x,9,7);bits(p,k-23,x,G-6,12,FX_C.snow,{sp:3,seed:4});note(k-31,x-6,G-44,0)}
    if(mv==='idle'){const c=k%67;[1,8,15,33,49,55,61].forEach((t,i)=>{note(c-t,x-2+(i%3)*4,G-44,i);note(c+67-t,x-2+(i%3)*4,G-44,i)})}
    if(mv==='attack'){[2,4,6,8,10].forEach((t,i)=>note((k-t)*1.4,x-10+i*7,G-40,i));puff(p,k-13,x-20,G,7);puff(p,k-13,x+20,G,7,FX_C.snow,4);star(p,k-13,x-4,G-46,12,FX_C.gold);paper(k-13,x-4,G-42,16,3);
      const s=k-17;star(p,s,H+46,G-30,13,FX_C.gold);paper(s,x-82,G-34,34,11,-.4,4.2);bits(p,s,H+44,G-28,12,FX_C.gold,{sp:3,seed:8});
      if(s>=0&&s<12)word().forEach((L,n)=>{const t=s-n*.8;if(t<0)return;const j=t<1?5:t<2?-3:t<3?-1:Math.round(Math.sin(s*1.3+n*2));L.forEach((r,b)=>r.forEach((c,a)=>{if(c)p(H+12+n*10+a,G-74+[2,0,1,-1][n]+j+b,s>10&&(a+b)%2?null:c)}))})
      if(s>=0&&s<7)for(const r of[8+s*3,3+s*3])for(let a=-38;a<=38;a+=3){if(s>4&&fxRand(a+40,2)<.5)continue;const q=(180+a)*Math.PI/180;p(x-92+Math.cos(q)*r,G-32+Math.sin(q)*r,s<3?'#ffffff':'#ffcf5a')}
      thump(k-29,x,8)}
    if(mv==='hurt'||mv==='stun'){bits(p,k,x-10,G-28,12,FX_C.gold,{sp:2.8,seed:2});paper(k,x-2,G-40,12,5,.3,3,24)}
    if(mv==='escape'){bits(p,k,x-10,G-28,12,FX_C.gold,{sp:2.8,seed:2});paper(k,x+4,G-42,16,5,.2,3.2);
      thump(k-31,x+9,9);thump(k-36,x-12,5,4);puff(p,k-40,x-2,G,6);thump(k-47,x+8,10,6);bits(p,k-47,x+8,G-4,16,FX_C.snow,{sp:3.4,up:2,seed:7});note(k-52,x+4,G-32,0);note(k-54,x+8,G-32,1);
      star(p,k-62,x+30,G-18,10,FX_C.gold);paper(k-61,x+34,G-18,18,17,.8,3);for(let i=0;i<5;i++)puff(p,k-66-i,x+[-4,8,28,54,80][i],G,7,FX_C.snow,i);
      for(let i=0;i<4;i++){const t=(k-6-i*5);if(t>=0&&t<7&&k<27)glint(p,t,x+9+[-14,20,-22,12][i],G-94+i*6,2,FX_C.gold)}}
  };
}
