'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Rice-ball ninja: he trained for years in a lunch box. He moves like a shadow, he hides behind a leaf like a master, and nobody has the heart to tell
// him that his pickled plum sticks out at the top. When a grain of rice falls off him, he picks it up and puts it back.
{
  const C={rice:['#9c98c0','#d3d2e6','#f6f3f2','#ffffff'],nori:['#0f2426','#1b3d36','#2f6050','#6aa078'],plum:['#7a0f34','#c4203e','#ee4a50','#ffb0a4'],lac:['#7a1428','#c22a34','#ee5a4a','#ffc09a'],gold:['#8a5a1c','#dca03a','#ffd873','#fff6c8'],leaf:['#0f5a3a','#1f9048','#4cc45c','#b8f080'],ink:'#1c1430',pink:'#ffa2a8'};
  const W=150,H=134,CX=75,GR=114;
  const Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,_h={},hex=(a,b,u)=>{const k=a+b+Z(u*32);return _h[k]||(_h[k]='#'+[1,3,5].map(i=>Z(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),Z(u*32)/32)).toString(16).padStart(2,'0')).join(''))},ramp=(a,b,u)=>a.map((c,i)=>hex(c,b[i],u));
  // a soft tube along a line of [x,y,r], lit from the upper left; paint(q,v,tone,x,y) may colour it: q runs along it, v across it (0 = leave a hole)
  function tube(S,P,r,sep,paint){const n=P.length,near=new Map();for(let j=0;j<n-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br),ll=Math.sqrt(l2);
      for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,R=ar+(br-ar)*t,d=(ex*ex+ey*ey)/(R*R);if(d>1)continue;const k=y*W+x,o=near.get(k);if(o&&o[0]<=d)continue;near.set(k,[d,-.45*ex/R-.68*ey/R+.58*Math.sqrt(1-d),(j+t)/(n-1),(ex*-dy+ey*dx)/ll/R,x,y])}}
    const o=[];for(const[,l,q,v,x,y]of near.values()){const t=l>.8?3:l>.32?2:l>-.12?1:0,c=paint&&paint(q,v,t,x,y,l);if(c!==0)o.push([x,y,c||r[t]])}return S.part(o,sep)}
  // one sheet on another, turned about a spot
  const put=(T,o,a,ox,oy,x=ox,y=oy,sep=1,k=1)=>{const c=Math.cos(a*D)/k,d=Math.sin(a*D)/k,out=[];for(let j=1;j<T.H-1;j++)for(let i=1;i<T.W-1;i++){const u=i-x,v=j-y,q=o.g[Z(oy-u*d+v*c)]?.[Z(ox+u*c+v*d)];if(q)out.push([i,j,q])}return T.part(out,sep)};
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  // [pose or (tick,part)=>pose, ticks, ticks to get there, how]
  const tracks=(B0,SNAP)=>keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const two=(l,r)=>l.map((q,i)=>q+'...'+(r?r[i]:[...q].reverse().join('')));
  // his eyes are all you see of him, so they have to say everything. (the light in both of them is on the left)
  const EYES={cool:two(['kk.....','kkkkk..','.kwwkkk','.kwkkkk','..kkkk.'],['.....kk','..kkkkk','kkwwkk.','kkwkkk.','.kkkk..']),open:two(['..kkkk.','.kkkkkk','.kwwkkk','.kwwkkk','.kkkkkk','..kkkk.'],['.kkkk..','kkkkkk.','kwwkkk.','kwwkkk.','kkkkkk.','.kkkk..']),side:two(['kk.....','kkkkk..','.kkkwwk','.kkkkwk','..kkkk.'],['.....kk','..kkkkk','kkkkww.','kkkkkw.','.kkkk..']),shut:two(['.......','.......','kkkkkkk','.kkkkk.','.......']),happy:two(['......','..kk..','.kkkk.','kk..kk','......']),
    hurt:two(['kk...','.kkk.','...kk','.kkk.','kk...'].map(q=>q+'.')),down:two(['......','......','kkkkkk','.kwkk.','..kk..'],['......','......','kkkkkk','.kkwk.','..kk..']),dot:two(['......','..kk..','..kk..','......','......'])};
  const RR=9.5,TRI=(sq=0)=>[[0,-14.5+sq],[-14.5-sq*.7,9.5],[14.5+sq*.7,9.5]];
  // how far it is from the ground to his middle when he is turned: he is not a wheel, and it shows
  const support=(a,sq)=>Math.max(...TRI(sq).map(([x,y])=>x*Math.sin(a*D)+y*Math.cos(a*D)))+RR;
  // rice: every grain lies its own way
  const _g=new Map(),grain=(x,y,t)=>{const k=((x+99)*300+y+99)*4+t;let c=_g.get(k);if(!c)_g.set(k,c=grain0(x,y,t));return c};
  const grain0=(x,y,t)=>{let best=9,sec=9,bi=0;const i0=Math.floor(x/4),j0=Math.floor(y/3);for(let j=j0-1;j<=j0+1;j++)for(let i=i0-1;i<=i0+1;i++){const s=i*31+j*57+4000,gx=(i+.2+fxRand(s,2)*.6+(j&1)*.5)*4,gy=(j+.25+fxRand(s,3)*.5)*3,a=fxRand(s,4)*3.1,u=(x-gx)*Math.cos(a)+(y-gy)*Math.sin(a),v=-(x-gx)*Math.sin(a)+(y-gy)*Math.cos(a),d=Math.hypot(u*.62,v*1.15);if(d<best){sec=best;best=d;bi=v+u*.2}else if(d<sec)sec=d}
    return sec-best<.34?C.rice[Math.max(0,t-1)]:bi<-.4&&t>0?C.rice[Math.min(3,t+1)]:C.rice[t]};
  function body(T,x,y,p){const{sq=0,eyes='cool',mask=0,plum=1,open=0,look=0,blush=0}=p,V=TRI(sq),o=[],seg=(a,b,px,py)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((px-a[0])*dx+(py-a[1])*dy)/(dx*dx+dy*dy));return[px-a[0]-dx*t,py-a[1]-dy*t]};
    for(let j=-27;j<=20;j++)for(let i=-29;i<=29;i++){let inn=true,e=null,m=1e9;for(let q=0;q<3;q++){const a=V[q],b=V[(q+2)%3],c=(b[0]-a[0])*(j-a[1])-(b[1]-a[1])*(i-a[0]);if(c<0)inn=false;const d=seg(a,b,i,j),l=Math.hypot(d[0],d[1]);if(l<m){m=l;e=d}}
      const k=inn?0:m/RR;if(k>1)continue;const nx=k?e[0]/RR:0,ny=k?e[1]/RR:0,l=-.45*nx-.68*ny+.58*Math.sqrt(1-k*k)+(inn?-.02-i*.006-j*.006:0),t=l>.8?3:l>.3?2:l>-.16?1:0;
      const top=4.5+mask+Math.sin(i*.14+.6)*1.2+(i*i)*.004,band=j-(-10.5+(i*i)*.006+Math.sin(i*.2)*.4);let c;
      if(j>top){const f=fxRand(Z(i*.5)*7+Z(j)*3+900,5),lit=j<top+1.2;c=lit?C.nori[t>0?3:2]:f>.86?C.nori[Math.min(3,t+1)]:f<.2?C.nori[Math.max(0,t-1)]:C.nori[Math.min(2,t)]}
      else if(band>=0&&band<5)c=band<1?C.nori[t>1?3:2]:band>4?C.nori[0]:C.nori[Math.min(2,t)];
      else c=grain(i,j,t);o.push([x+i,y+j,c])}
    T.part(o,1);
    if(plum){const py=y-20+sq*.9;T.blob([[x-1,py,5.2,4.6,C.plum]],1);T.part([[x-1,py-1,C.plum[0]],[x,py,C.plum[0]],[x+1,py-2,C.plum[1]],[x-2,py+1,C.plum[0]],[x+2,py+1,C.plum[0]],[x-3,py-2,'#ffe0d8'],[x-2,py-3,'#ffe0d8']])}
    const E=EYES[eyes],k={k:C.ink,w:'#ffffff'};T.map(E,k,Z(x-1.5-E[0].length/2+look),Z(y-4-(E.length>5?1:0)+sq*.3));
    if(blush)for(const s of[-1,1])T.part([-1,0,1].flatMap(i=>[[x+look*.6-1.5+s*11.5+i,y+2,C.pink],[x+look*.6-1.5+s*11.5+i,y+3,C.pink]]));
    if(mask>4){T.map(open?['.kkk.','kmmmk','kmrrk','.kkk.']:['k...k','.kkk.'],{k:C.ink,m:'#6a1238',r:'#ff8a94'},Z(x-4+look),Z(y+4))}}
  // the chopstick he wears like a sword: red lacquer, a gold end
  function stick(T,x,y,a,l=46){const o=[],c=Math.cos(a*D),s=Math.sin(a*D);for(let i=0;i<l;i+=.5){const w=2-i/l*1.05;for(let j=-w;j<=w;j+=.5){const g=i<3.5;o.push([x+c*i-s*j,y+s*i+c*j,(g?C.gold:C.lac)[j<-w*.5?(g?3:2):j<w*.5?(g?2:1):g?1:0]])}}T.part(o,1)}
  // the green leaf from the lunch box, with its mountains. up = how much of it stands
  function baran(T,x,y,up=1,wd=1){const h=41*up,w=27*wd,o=[];for(let i=-w;i<=w;i++){const u=i/w,z=Math.abs((((u*3.5+.5)%1)+1)%1-.5)*2,t=h*(.62+z*.38-(u*u)*.1);for(let j=0;j<t;j++){const st=Math.abs((((u*10.5)%1)+1)%1-.5)<.13,e=j>t-1.6;o.push([x+i,y-j,e?C.leaf[3]:st?C.leaf[3-(u>.2?1:0)]:C.leaf[u<-.5?2:u<.35?(j%5===0?1:2):j<4?0:1]])}}T.part(o,1)}
  function draw(p){
    const{x=0,y=0,sq=0,lean=0,rot=0,roll=0,aL=[-3,-20],aR=[4,-18],L=[-8,0],R=[9,0],st=0,sa=-58,leaf=0,lx=0,ly=0,lw=1,tw=0,tl=1,arms=1,hide=0,flour=0}=p,S=pxSheet(W,H),X=CX+x;
    if(roll){const B=pxSheet(W,H),cy=GR-y+1-support(rot,sq);body(B,X,90,p);put(S,B,rot,X,90,X,cy);return S.done()}
    const B=pxSheet(W,H),by=GR-y,cy=Z(Math.min(by-24+sq*.8+(p.cr||0),by-19+(p.air?3:0)));
    if(!st&&!leaf)stick(B,X+23,cy-28,122,46);
    // the ends of the headband
    for(const[q,l]of[[0,20],[1,15]]){const P=[];let a=-8+q*26-tl*10,u=X+15,v=cy-7;for(let i=0;i<=9;i++){P.push([u,v,i===9?1:2.1]);a+=Math.sin(tw+q*1.3-i*.75)*17*(.4+i*.09)+(1-tl)*8;u+=Math.cos(a*D)*l/9;v+=Math.sin(a*D)*l/9}tube(B,P,C.nori,1)}
    // legs in seaweed, straw sandals tied on
    const foot=(q,s,T)=>{const h=[X+s*8,cy+15],f=[X+q[0],GR-1.5-q[1]-(p.air?y:0)],k=[(h[0]+f[0])/2-2.5,(h[1]+f[1])/2];tube(T,[[...h,4.6],[...k,4.2],[f[0]+.5,f[1]-2.5,3.2]],C.nori,1);T.blob([[f[0]-2,f[1]-.4,4.8,2.4,C.rice]],1);T.part([[f[0]-1,f[1]-2,C.lac[1]],[f[0]-1,f[1]-1,C.lac[1]],[f[0]-4,f[1]-1,'#d3d2e6'],...[-6,-5,-4,-3,-2,-1,0,1,2].map(i=>[f[0]+i,f[1]+1.6,C.gold[1]])])};
    const arm=(s,h,T)=>{const a=[X+s*(17+sq*.4),cy+4],e=[X+h[0],by+h[1]],d=Math.hypot(e[0]-a[0],e[1]-a[1]),k=[(a[0]+e[0])/2+s*Math.max(1,20-d)*.45,(a[1]+e[1])/2+Math.max(0,20-d)*.35];tube(T,[[...a,3.4],[...k,3.2],[lerp(k[0],e[0],.75),lerp(k[1],e[1],.75),2.8]],C.nori,1);T.blob([[e[0],e[1],3.2,3,C.rice]],1);return e};
    if(!hide){foot(R,1,B);foot(L,-1,B)}
    if(p.back)arm(1,aR,B);
    body(B,X,cy,p);
    // a knot at the side of his head
    B.blob([[X+16,cy-7,3,2.8,C.nori]],1);
    if(st){const h=[X+aL[0],by+aL[1]];stick(B,h[0]-Math.cos(sa*D)*9,h[1]-Math.sin(sa*D)*9,sa,50)}
    if(arms){if(!p.back)arm(1,aR,B);arm(-1,aL,B);if(p.sign){const h=[X+aL[0]+1,by+aL[1]];B.part([[h[0]-1,h[1]-3,C.rice[2]],[h[0]-1,h[1]-4,C.rice[3]],[h[0]-1,h[1]-5,C.rice[3]],[h[0]-1,h[1]-6,C.rice[3]],[h[0],h[1]-3,C.rice[1]],[h[0],h[1]-4,C.rice[2]],[h[0],h[1]-5,C.rice[2]],[h[0],h[1]-6,C.rice[2]]],1)}
      if(p.crumb){const h=[X+aL[0]-2,by+aL[1]-3];B.part([[h[0],h[1],'#ffffff'],[h[0]+1,h[1],'#ffffff'],[h[0]+2,h[1]-1,'#ffffff'],[h[0]+1,h[1]+1,C.rice[0]]],1)}}
    if(lean)put(S,B,lean,X,by-2);else S.part(B.g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[])),0);
    if(leaf)baran(S,X+lx,GR-ly+1,leaf,lw);
    return S.done()}
  const B0={dx:0,rise:0,flip:0,x:0,y:0,sq:0,lean:0,rot:0,roll:0,eyes:'cool',mask:0,plum:1,open:0,look:0,blush:0,aL:[-4,-16],aR:[5,-14],L:[-10,0],R:[11,0],st:0,sa:-58,leaf:0,lx:0,ly:0,lw:1,tw:0,tl:1,arms:1,hide:0,cr:0,air:0,back:0,sign:1,crumb:0},track=tracks(B0,'flip roll eyes plum open blush st arms hide air back sign crumb tw leaf'.split(' '));
  const NIN={sign:1},GUARD={aL:[-26,-22],aR:[25,-20],sign:0},HIT={eyes:'hurt',mask:7,open:1,sq:-4,lean:17,aL:[-27,-40],aR:[29,-34],L:[-15,6],R:[8,0],sign:0,tl:1.6,cr:-2,air:0};
  const SNEAK=(k,d)=>({leaf:1,lx:-7,cr:9,L:[-9+(k%4<2?3:-3),k%4<2?0:3],R:[11+(k%4<2?-3:3),k%4<2?3:0],aL:[-22,-20],aR:[14,-24],sign:0,eyes:'dot',dx:d,tw:k*.5});
  const LAND=27,ROLL=36;
  const M=MONSTERS.onigirininja={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:66,moves:{
    // a leaf comes along the counter. It stops when you look at it. A leaf, nothing more. Leaves have plums, sometimes
    arrive:track([[(k,u)=>SNEAK(k,Z(92-54*u)),11],[{...SNEAK(0,38),L:[-9,0],R:[11,0],cr:5,sq:3,eyes:'open'},7,2],[(k,u)=>SNEAK(k,Z(38-38*u)),9],[{...SNEAK(0,0),L:[-9,0],R:[11,0],cr:12,sq:2,eyes:'side'},6,2],[{leaf:1,lx:-7,ly:0,cr:12,sq:4,eyes:'shut',L:[-13,0],R:[14,0]},3,2],
      [{y:17,sq:-4,eyes:'cool',L:[-13,6],R:[14,3],air:1,st:1,sa:-140,aL:[-25,-44],aR:[27,-38],sign:0,tl:.4,tw:2},4,2],[{st:1,sa:-176,sq:3,cr:1,lean:-6,L:[-18,0],R:[16,0],aL:[-29,-19],aR:[20,-42],sign:0,tl:1.7,tw:3},8,1],[{sq:1,tw:4},3,2],[{tw:TAU},4,3]]),
    // a grain falls. Nobody saw it. He picks it up, and puts it back where it was
    idle:track([[k=>({tw:k*TAU/18,cr:k%18<9?0:1,sq:k%18<9?0:.6}),18],[{eyes:'down',look:-1,tw:1},8,2],[k=>({eyes:'side',look:2,tw:1.4+k*.3}),6,3],[k=>({eyes:'open',look:-3,tw:3+k*.3}),6,3],[{eyes:'down',look:-2,cr:2,sq:3,lean:0,aL:[-28,-4],aR:[12,-15],sign:0,L:[-12,0],R:[14,0],tw:5},7,6,'in'],[{eyes:'down',look:-2,cr:2,sq:3,lean:0,aL:[-28,-4],aR:[12,-15],sign:0,crumb:1,L:[-12,0],R:[14,0],tw:5.4},3,1],
      [{eyes:'side',look:1,aL:[-23,-34],aR:[9,-15],sign:0,crumb:1,tw:6},6,6,'in'],[k=>({eyes:'shut',aL:[-17-(k%4<2?0:2),-34],aR:[9,-15],sign:0,sq:k%4<2?1:0,tw:6.3+k*.2}),8,2],[{eyes:'happy',look:-1,blush:1,aL:[-20,-21],aR:[18,-19],sign:0,sq:-1,tw:8},7,2],[{tw:TAU*2-1.4},5,3]]),
    // he makes the sign, and he is three. (Look for the plum)
    attack:track([[{sq:4,cr:6,eyes:'shut',aL:[-3,-20],aR:[4,-18],L:[-14,0],R:[15,0],tl:.4},7,3],[{sq:-3,y:3,eyes:'cool',aL:[-3,-26],aR:[4,-24],tl:1.6},2,1],[k=>({dx:Z(-Math.sin(k*.62)*31),y:Math.abs(Math.sin(k*1.24))*9,sq:-1,eyes:'cool',st:1,sa:-60,aL:[-24,-28],aR:[22,-24],sign:0,L:[-12+(k%2)*4,2],R:[12-(k%2)*4,0],tw:k*.9,tl:1.4,air:1}),12],
      [{dx:9,cr:8,sq:4,lean:9,eyes:'cool',st:1,sa:-38,aL:[-9,-40],aR:[25,-20],sign:0,L:[-14,0],R:[17,0],tl:.5,tw:1},3,1],[(k,u)=>({dx:Z(9-60*u),y:22*Math.sin((k+1)/3*2),sq:-5,lean:-22,eyes:'cool',st:1,sa:-120,aL:[-14,-48],aR:[27,-30],sign:0,L:[-18,8],R:[20,10],air:1,tl:1.9,tw:k*2}),2],
      [k=>({dx:-66,sq:3,cr:0,lean:-13,eyes:'cool',st:1,sa:-172-k*.5,aL:[-29,-16],aR:[25,-36],sign:0,L:[-21,0],R:[19,0],tl:1.6,tw:3+k*.4}),9,1],[{dx:-34,y:20,sq:-3,eyes:'cool',st:1,sa:-70,aL:[-22,-30],aR:[22,-26],sign:0,L:[-10,8],R:[12,5],air:1,tl:.3,tw:7},3,1],[{dx:0,sq:4,cr:6,eyes:'shut',L:[-14,0],R:[15,0],aL:[-12,-20],aR:[14,-18],sign:0,tl:.4,tw:8},3,1],[{eyes:'cool',tw:10},3,2],[{tw:TAU*2},2,1]]),
    hurt:[[{...B0,...HIT,dx:6,tw:1},2],[{...B0,...HIT,dx:11,sq:-2,lean:12,cr:0,L:[-13,0],aL:[-28,-32],aR:[29,-26],tw:2.4},4],[{...B0,dx:6,eyes:'open',mask:6,open:0,sq:4,cr:5,lean:-5,blush:1,aL:[-13,-14],aR:[14,-13],sign:0,L:[-13,0],R:[14,0],tw:4},3],[{...B0,dx:1,eyes:'cool',mask:1,sq:1,aL:[-12,-14],aR:[14,-13],sign:0,tw:5.4},2]],
    // the art of vanishing. (It works on everybody who shuts his eyes.) So he goes the way rice balls have always gone
    escape:track([[{...HIT,dx:6,tw:1},3],[{...HIT,dx:10,sq:-2,lean:12,cr:0,L:[-13,0],tw:2.4},3,1],[{dx:10,eyes:'cool',aL:[-24,-40],aR:[14,-16],sign:0,sq:-2,tw:4},4,2],[{dx:10,sq:4,cr:6,eyes:'shut',aL:[-24,-6],aR:[20,-14],sign:0,tw:5},2,1,'in'],[{dx:10,eyes:'shut',cr:2,sq:1,tw:6},9,3],[{dx:10,eyes:'open',blush:1,cr:2,sq:1,tw:7},7,1],
      [{dx:10,flip:1,eyes:'side',blush:1,sign:0,aL:[-17,-26],aR:[19,-26],lean:-5,tw:8,L:[-14,3]},2,1],[k=>({dx:10+Z(k*1.4),flip:1,eyes:'open',blush:1,sign:0,y:k%3===1?3:0,lean:-15,aL:[-26,-30+(k%2)*6],aR:[22,-22-(k%2)*8],L:k%4<2?[-18,1]:[4,5],R:k%4<2?[14,5]:[-9,0],tl:1.8,tw:9+k}),6,1],
      [(k,u)=>({roll:1,dx:Z(18+k*1.9+k*k*.17),rot:20+(k*1.9+k*k*.17)*2.45,eyes:k<9?'open':'hurt',mask:7,open:1,blush:1,y:k%6===5?2:0}),26],[{roll:1,dx:210},3]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,DR=G+2-GR,pose=(m,t)=>{const l=M.moves[m];let q=l[0][0];for(const[a,n]of l){q=a;if(t<n)break;t-=n}return q};
      const keep=M.keep||(M.keep=new Map()),show=(id,q,X,Y)=>{let g=keep.get(id);if(!g){keep.set(id,g=M.draw({...B0,...q}));if(keep.size>40)keep.delete(keep.keys().next().value)}for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(g[j][i])p(X-CX+i,Y+j+DR,g[j][i])};
      const rice=(t,X,Y,n,s,v0=3,up=1.6)=>{for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=v0*(.4+fxRand(i,s+1)),u=X+Math.cos(a)*v*t,w=Math.min(G+1+i%4,Y+Math.sin(a)*v*t*.7-up*t+t*t*.22);if(t<0||t>15+i%5)continue;const h=(i+(w<G?t:0))%4;p(u,w,'#ffffff');p(u+(h%2?0:1),w+(h%2?1:0),'#ffffff');p(u+(h===1?1:h===3?-1:2),w+(h%2?1:h?1:-1)*(h%2?1:.5),'#ffffff');p(u+1,w+2,'#b5b2d0')}};
      const cloud=(t,X,Y,r,s=1)=>{for(let i=0;i<6;i++)puff(p,t-(i>>1),X+[-14,14,0,-9,10,0][i]*r,Y-[2,2,16,26,25,36][i]*r,12*r,FX_C.snow,i+s)};
      if(mv==='arrive'){for(const t of[2,6,10,20,24])puff(p,k-t,x+pose(mv,t).dx+22,G,4,FX_C.snow,t);if(k>=12&&k<17)for(const[i,j]of[[0,0],[0,1],[0,2],[0,3],[0,5]])for(let a=0;a<2;a++)p(x+44+a,G-58+j-(k===12?2:0),a?'#ffd046':'#ffffff');
        // the leaf is thrown off, and sails away over his head
        const u=k-36;if(u>=0&&u<16){const g=pxSheet(80,80),X=x-10-u*5.4,Y=G-24-Math.sin(u/15*2.7)*46+u*1.4;baran(g,40,54,1,Math.abs(Math.cos(u*.55))*.9+.1);const o=g.done();for(let j=0;j<80;j++)for(let i=0;i<80;i++)if(o[j][i])p(X-40+i,Y-40+j,o[j][i])}
        puff(p,k-36,x,G,9);puff(p,k-40,x-16,G,8);puff(p,k-40,x+18,G,8,FX_C.snow,3);glint(p,k-41,x-55,G-21,5,FX_C.gold)}
      if(mv==='idle'){const t=k%M.moves.idle.length;if(t>=14&&t<45){const u=t-14,X=x-17-Math.min(u,7)*2,Y=Math.min(G,G-31+u*u*.75-(u>6&&u<9?2:0));p(X,Y,'#ffffff');p(X+1,Y,'#ffffff');p(X+2,Y-1,'#ffffff');p(X+1,Y+1,'#a9a5c8')}if(t===20)puff(p,0,x-30,G,2);glint(p,t-57,x-24,G-37,3,FX_C.gold)}
      if(mv==='attack'){if(k<7)for(let i=0;i<14;i++){const a=i*.45+k*.5,r=33-k*1.2;p(x+Math.cos(a)*r,G-3-((k*2.4+i*5)%24)+Math.sin(a)*4,'#ffffff');p(x+1+Math.cos(a)*r,G-3-((k*2.4+i*5)%24)+Math.sin(a)*4,'#d8d6ea')}
        cloud(k-7,x,G,1);const G0={plum:0,eyes:'cool',st:1,sa:-60,aL:[-24,-28],aR:[22,-24],sign:0,air:1,tl:1.4};
        // two more of him, made of nothing but rice: one runs in low, one falls from above
        const A=k-8;for(const n of[1,2]){const go=n===1?17:20,hit=go+4,X0=x+(n===1?-1:1)*0-Math.sin(A*.62+n*2.09)*31;if(A<0||k>=hit)continue;if(k<go){show('g'+n+(k%2),{...G0,L:[-12+(k%2)*4,2],R:[12-(k%2)*4,0],sq:-1,tw:(k%2)*2},X0,-Math.abs(Math.sin(A*1.24+n))*9)}
          else{const u=(k-go+1)/4,sx=x-Math.sin((go-8)*.62+n*2.09)*31,X=sx+(hx+50-sx)*u,Y=n===1?-3:-Math.sin(u*2.4)*44;show('d'+n,{...G0,lean:-24,sq:-3,L:[-18,8],R:[20,10],sa:-150,tl:1.9},X,Y);for(let q=0;q<5;q++)for(let i=0;i<14;i++)p(X+24+i+q*3,G+Y-10-q*9,i<8?'#ffffff':'#e3dcee')}}
        for(const[t,Y]of[[21,G-16],[24,G-34]]){rice(k-t,hx+44,Y,30,t,3.2,1.8);puff(p,k-t,hx+44,Y,8);star(p,k-t,hx+42,Y,8,FX_C.snow)}
        if(k>=24&&k<31){// the cut of a chopstick, red
          const u=Math.min(1,(k-24)/2.5),t0=Math.max(0,(k-27)/4);for(let a=-118;a<=74;a+=1.1){const s=(a+118)/192;if(s>u||s<t0)continue;const th=9*Math.sin(Math.PI*Math.min(.96,s+.04))*(1-t0*.5);for(let d=0;d<th;d+=.8)p(x-60-Math.cos((a)*D)*(38-d)+2,G-26+Math.sin(a*D)*(37-d),C.lac[d<1.8?3:d<4?2:d<6.5?1:0])}}
        star(p,k-LAND,hx+42,G-22,15,['#7a1428','#ee5a4a','#ffd2b0','#ffffff']);puff(p,k-LAND,x-84,G,9);puff(p,k-LAND,x-48,G,8,FX_C.snow,4);bits(p,k-LAND,hx+42,G-20,16,C.lac,{sp:3.2,seed:8});puff(p,k-36,x-60,G,7);puff(p,k-39,x-12,G,7);puff(p,k-39,x+14,G,7,FX_C.snow,2)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<18)rice(k,x-2,G-28,26,3,2.8,1.8);
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x+13+Math.cos(a)*15,G-56+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){if(k>=6&&k<11){const u=k-6;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<6)p(x-14+i,G-44+j-(k<10?0:-24),i+j<0?'#ffffff':'#c4b8d8')}
        cloud(k-11,x+10,G,1.15);cloud(k-14,x+8,G,1,9);star(p,k-11,x-10,G-4,10,FX_C.snow);if(k>=22&&k<28)for(let i=0;i<3;i++){p(x-14+i*3,G-62,'#6a5a80');p(x-13+i*3,G-62,'#6a5a80');p(x-14+i*3,G-61,'#6a5a80');p(x-13+i*3,G-61,'#6a5a80')}
        puff(p,k-30,x+4,G,6);for(let i=0;i<9;i++){const t=ROLL+i*3;puff(p,k-t,x+pose(mv,t).dx,G,5,FX_C.snow,i);rice(k-t,x+pose(mv,t).dx,G-6,4,40+i,1.6,1.8)}star(p,k-ROLL,x+34,G-4,9,FX_C.snow)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
