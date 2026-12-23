'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Hungry flytrap: a pot plant that is nearly all mouth. It has very good table manners (it always puts its napkin on first) and has
// never yet caught anything. The two small mouths copy everything it does, a moment late, and that is why they are the ones who eat.
{
  const W0=236,H0=104,X0=150,G0=92,R=Math.round,PI=Math.PI,LATE=4;
  const C={leaf:['#1d5a40','#3d9a3f','#86cf48','#e2f88e'],stem:['#1f5c44','#3f9450','#7cc45a','#cdf08a'],gum:['#6d0f33','#b3204c','#ee5a80','#ffb3c0'],pot:['#7a3024','#bd5a34','#e88a4e','#ffc88a'],tooth:['#a89a78','#efe3b4','#fffbe0','#ffffff'],bib:['#a8b0d4','#dfe4f4','#ffffff','#ffffff'],check:['#8f1d3c','#d23a4c','#f26a68','#ff9a90'],soil:['#2c1a26','#4a2c30','#6e4438','#8e6048'],wood:['#8a5c34','#c79658','#f0cf8c','#fff0c0'],snow:['#8fb4cc','#cfe6ee','#f4fbfb','#ffffff'],ink:'#1b1430'};
  // eyes: two bulbs with heavy lids. l = lid, k = ink, w = white
  const EYES={
    left:['.lll..lll.','lLLLllLLLl','lllllllllll','kkwwllkkwwl','kkwwllkkwwl','.www..www.'],up:['.lll..lll.','lkkLllkkLl','wkkwllwkkwl','wwwwllwwwwl','wwwwllwwwwl','.www..www.'],right:['.lll..lll.','lLLLllLLLl','lllllllllll','wwkkllwwkkl','wwkkllwwkkl','.www..www.'],
    wide:['.www..www.','wwwwllwwwwl','wkkwllwkkwl','wkkwllwkkwl','wwwwllwwwwl','.www..www.'],cross:['.lll..lll.','lLLLllLLLl','wwwwllwwwwl','wwkkllkkwwl','wwkkllkkwwl','.www..www.'],
    shut:['.lll..lll.','lLLLllLLLl','lLLLllLLLl','llllllllll','kkkkllkkkk','.lll..lll.'],happy:['..........','.lll..lll.','lLLLllLLLl','lkkkllkkkl','kllkllkllk','..........'],hurt:['.www..www.','kwwkllkwwk','wkkwllwkkw','wkkwllwkkw','kwwkllkwwk','.www..www.'],
    sly:['..........','kk......kk','lkkk..kkkl','lllkllkllll','kkwwllkkwwl','.www..www.'],sad:['.lll..lll.','lLLkllkLLl','lkkwllwkkl','kkwwllkkwwl','kkwwllkkwwl','.www..www.'],
  };
  const lit=(nx,ny)=>{const n=nx*nx+ny*ny,l=-.5*nx-.66*ny+.52*Math.sqrt(Math.max(0,1-n));return l>.8?3:l>.32?2:l>-.12?1:0};
  // a stem along a list of points
  const tube=(S,pts,w0,w1,r,sep,mark)=>{const o=[],n=pts.length;for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,w=(w0+(w1-w0)*i/n)/2;for(let d=-w;d<=w;d+=.5){const u=d/w,t=lit(nx*u,ny*u);o.push([pts[i][0]+nx*d,pts[i][1]+ny*d,mark&&i%9===4&&Math.abs(u)<.75?r[Math.max(0,t-1)]:r[t]])}}S.part(o,sep)};
  const bez=(a,b,c,d)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1])+Math.hypot(d[0]-c[0],d[1]-c[1]),n=Math.max(4,Math.ceil(l*1.1)),o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j]))}return o};
  // the trap itself. (x,y) is the hinge at the back; it looks to the left (m=1) or to the right (m=-1); a tips the nose up; o = how far it is open
  function trap(S,x,y,a,o,L,hu,hl,m,q={}){
    const A=a*PI/180,ou=o*46*PI/180,ol=o*34*PI/180,rr=L+2,cA=Math.cos(A),sA=Math.sin(A),LOBE=[[Math.cos(ou),Math.sin(ou),hu,1],[Math.cos(ol),Math.sin(ol),hl,-1]],at=(u,v)=>[x+m*(-Math.cos(A)*u+Math.sin(A)*v),y-Math.sin(A)*u-Math.cos(A)*v],shell=[],gum=[],teeth=[],big=L>20;
    const f=(s,h)=>h*Math.pow(Math.max(0,4*s*(1-s)),.56);
    for(let j=-Math.ceil(rr);j<=rr;j++)for(let i=-Math.ceil(rr);i<=rr;i++){if(i*i+j*j>rr*rr)continue;const dx=m*i,u=-cA*dx-sA*j,v=sA*dx-cA*j;if(u<-14)continue;let hit=0;
      for(const[ct,sn,h,s]of LOBE){const U=ct*u+s*sn*v,V=s*(-s*sn*u+ct*v);if(U<0||U>L||V<0||V>h)continue;const e=f(U/L,h);if(V>e)continue;
        const nu=(U/L-.5)*1.5,nv=V/e,ku=ct*nu-sn*nv,kv=s*sn*nu+ct*nv*s,X=m*(-cA*ku+sA*kv),Y=-sA*ku-cA*kv,k=Math.hypot(X,Y)>1?1/Math.hypot(X,Y):1;let g=lit(X*k*.94,Y*k*.94);
        const c=V<(big?1.6:.8)?C.gum[big&&g>1?2:1]:big&&(R(U*.9)*7+R(V)*5)%23===0&&g>0&&V>3?C.leaf[g-1]:C.leaf[g];shell.push([x+i,y+j,c]);hit=1;break}
      if(hit||o<.06)continue;const r=Math.hypot(u,v),th=Math.atan2(v,u);if(u<-1||th>ou||th<-ol||r>L*.97)continue;const e=Math.min(Math.sin(ou-th),Math.sin(th+ol))*r;if(e>L*.17&&r>L*(.5+.1*o))continue;
      gum.push([x+i,y+j,C.gum[e<L*.05?3:e<L*.14?2:e<L*.22?1:0]])}
    S.part(gum,1);if(q.tongue&&o>.05){const T=[at(L*.3,-1),at(L*.6,-hl*.5*o-1),at(L*(.86+q.tongue*.2),-hl*.7*o-1),at(L*(.98+q.tongue*.25),-hl*.6*o-1+q.tongue*3)],b=bez(...T);tube(S,b,5,4.4,['#a8324e','#e0607a','#ff94a4','#ffd0d4'],1)}
    S.part(shell,1);
    // the teeth lace together like fingers when it shuts
    const st=big?4.4:3,tl=big?6.2:2.4;for(const[t,s,off]of[[-ol,-1,st*.5],[ou,1,0]])for(let U=(big?6:4)+off;U<L-1;U+=st){const w=Math.sin(U/L*PI)*.45+.6,n=tl*w;for(let k=0;k<=n;k+=.5){const u=U+k*.22,v=-s*k,X=Math.cos(t)*u-Math.sin(t)*v,Y=Math.sin(t)*u+Math.cos(t)*v,b=at(X,Y);teeth.push([b[0],b[1],C.tooth[k>n*.6?3:2]]);if(big&&k<n*.55)teeth.push([b[0]+1,b[1],C.tooth[1]])}}
    S.part(teeth,big?1:0);
    if(big){const[ex,ey]=at(Math.cos(ou)*L*.42-Math.sin(ou)*(hu+.5),Math.sin(ou)*L*.42+Math.cos(ou)*(hu+.5)),k={k:C.ink,w:'#ffffff',l:C.leaf[1],L:C.leaf[2]};S.blob([[ex-2.2,ey+.6,4.4,4.6,C.leaf],[ex+3.8,ey+.6,4.4,4.6,C.leaf]],1);S.map(EYES[q.eyes||'left'],k,R(ex)-5,R(ey)-3)}
    else{const[ex,ey]=at(Math.cos(ou)*L*.45-Math.sin(ou)*(hu*.8),Math.sin(ou)*L*.45+Math.cos(ou)*(hu*.8)),X=R(ex),Y=R(ey);S.part(q.eyes==='shut'?[[X-1,Y,C.ink],[X,Y,C.ink],[X+1,Y,C.ink]]:[[X-1,Y-1,'#ffffff'],[X,Y-1,'#ffffff'],[X-1,Y,q.eyes==='right'?'#ffffff':C.ink],[X,Y,q.eyes==='right'?C.ink:'#ffffff']],1)}
  }
  const BASE={dx:0,y:0,pt:0,sq:0,h:[10,-48],a:2,o:.34,n:[-9,-33,27,-33],eyes:'left',tongue:0,bib:0,m:1,s:1,b1:[-17,-29],b2:[36,-30],ba:0,bo:.4,be:'left',bs:1,late:1};
  function draw(p){
    const q={...BASE,...p},S=pxSheet(W0,H0),X=X0,by=G0-1-q.y,t=q.pt*PI/180,P=(a,b)=>[X+a*Math.cos(t)-b*Math.sin(t),by+a*Math.sin(t)+b*Math.cos(t)],hp=[X+q.h[0],by+q.h[1]],mouth=P(0,-20+q.sq);
    // the small ones: one in front of the pot's left side, one behind on the right
    const small=(b,root,k)=>{if(q.bs<.2)return;const r=P(root,-20+q.sq),e=[X+b[0],by+b[1]];tube(S,bez(r,[r[0]+(e[0]-r[0])*.7,r[1]-3],[e[0]+3,e[1]+9],e),3,2.4,C.stem,1);trap(S,e[0],e[1],q.ba+k,q.bo,12.5*q.bs,5.4*q.bs,4.6*q.bs,q.m,{eyes:q.be})};
    small(q.b2,8,4);
    // the neck
    const nk=bez(mouth,[X+q.n[0],by+q.n[1]],[X+q.n[2],by+q.n[3]],hp);
    // the label in the earth: a drawing of what it would like to eat
    {const a=P(9,-19+q.sq),b=P(14,-31+q.sq);S.limb(a,b,2,2,C.wood,1);const o=[];for(let j=-5;j<=1;j++)for(let i=-4;i<=5;i++)if(!(Math.abs(i-.5)>4&&j<-4))o.push([b[0]+i,b[1]+j,i<-2?C.wood[3]:C.wood[2]]);S.part(o,1).map(['.kk.r','kkkkr','.kk.r'],{k:'#a8482e',r:'#7a4a2c'},R(b[0])-2,R(b[1])-3)}
    // pot: rim, body, a painted zigzag
    const o=[],hh=17-q.sq;for(let j=0;j<=hh;j++){const w=12-j*.24+q.sq*.5;for(let i=-w;i<=w;i+=.5){const u=i/w,g=u<-.6?3:u<0?2:u<.62?1:0,z=Math.abs(((i+40)%6)-3)+6;o.push([...P(i,-hh+j),Math.abs(j-z)<1?(g>1?'#fff0d0':'#d9a888'):C.pot[g]])}}S.part(o,1);
    const e=[];for(let i=-13;i<=13;i+=.5)for(let j=-2.4;j<=2.4;j+=.5)if((i/13.4)**2+(j/2.6)**2<1)e.push([...P(i,-21+q.sq+j),(R(i)*3+R(j)*5+90)%7<2?C.soil[2]:C.soil[j<0?0:1]]);S.part(e,1);
    tube(S,nk,6.6,5.2,C.stem,1,1);
    const r=[];for(let j=0;j<6;j++)for(let i=-14.5;i<=14.5;i+=.5){const u=i/14.5,c=Math.sqrt(1-u*u)*1.8-1.4;r.push([...P(i,-20.6+q.sq+j+c),C.pot[j>4?0:u<-.6?3:u<.1?2:u<.66?1:0]])}S.part(r,1);
    for(const[a,w]of[[-10,4],[8,3]]){const s=[];for(let i=-w;i<=w;i+=.5)for(let j=0;j<(Math.abs(i)<w-1?2.4:1);j+=.5)s.push([...P(a+i,-20.2+q.sq+j+Math.sqrt(1-((a+i)/15)**2)*1.8-1.6),C.snow[j<1?3:2]]);S.part(s)}
    small(q.b1,-8,-4);
    // the napkin, tied behind, with the check that every good restaurant has
    {const i=Math.floor(nk.length*(q.s<.6?.7:.72)),[bx,b0]=nk[i],b=q.bib*PI/180,T=(u,v)=>[bx+u*Math.cos(b)-v*Math.sin(b),b0+u*Math.sin(b)+v*Math.cos(b)],B=[],K=q.s;if(K>.55){S.shard(bx+3,b0-1,8,4,-24+q.bib,C.bib,1).shard(bx+3,b0,8,4,22+q.bib,C.bib,1);
      for(let v=-2;v<=13*K;v+=.5){const w=v<1?5:(1-(v-1)/(12.6*K))*9.5*K;for(let u=-w;u<=w;u+=.5){const c=((Math.floor((u+40)/3)+Math.floor((v+40)/3))%2);B.push([...T(u-1,v),v<1?C.check[v<-1?2:1]:Math.abs(u)>w-1||v>11.6*K?C.check[1]:c?C.check[u<0?3:2]:C.bib[u>w*.4?1:2]])}}S.part(B,1)}}
    trap(S,hp[0],hp[1],q.a,q.o,35*q.s,14*q.s,12*q.s,q.m,{eyes:q.eyes,tongue:q.tongue});
    return S.done();
  }
  // the small ones do what it did a moment ago
  const copy=(l,loop)=>l.map(([q,n],i)=>{const j=i-LATE,b=j<0?(loop?l[l.length+j][0]:BASE):l[j][0];return[q.late?{...q,ba:b.a*.8,bo:Math.min(1,b.o*1.15),be:b.eyes==='right'?'right':/shut|happy/.test(b.eyes)?'shut':'left'}:q,n]});
  const REAR={h:[23,-53],a:34,o:1,n:[-18,-34,34,-36],eyes:'sly',bib:-16,sq:2,pt:3},FAR={h:[-88,-32],a:-3,o:0,n:[-20,-44,-46,-30],eyes:'shut',bib:46,pt:-9,sq:0};
  // where the fly is, measured from the middle of the pot. t = the tick of the idle
  const fly=t=>{if(t<18){const u=t/18;return[44-u*83+Math.sin(u*9)*6,-86+u*36+Math.cos(u*11)*6]}if(t<27)return[-38+Math.sin(t*1.4)*1.6,-48+Math.cos(t*1.9)*1.4];if(t<31){const u=(t-26)/4;return[-38+u*4,-48-u*30]}if(t<42){const u=(t-30)/12;return[-34+Math.sin(u*6.28)*12+u*13,-78+u*18-Math.sin(u*3.1)*8]}if(t<54)return[-21,-60];if(t<61){const u=(t-53)/7;return[-21+u*47,-60-Math.sin(u*3.1)*20+u*24]}return null};
  const kept=new Map();
  const M=MONSTERS.flytrap={draw,w:W0,h:H0,x:X0,g:G0,land:16,gone:46,moves:{
    // a flowerpot with one small sprout in it hops in, looking harmless. Then it grows
    arrive:copy(tween(BASE,[...[0,1,2].flatMap(i=>[[{dx:62-i*21,y:9,s:.3,h:[2,-30],n:[0,-24,2,-27],a:20,o:0,eyes:'shut',bs:0,late:0,pt:-8},2,2],[{dx:52-i*21,y:4,s:.3,h:[2,-30],n:[0,-24,2,-27],a:-4,o:0,eyes:'shut',bs:0,late:0,pt:4},1],[{dx:i===2?0:49-i*21,y:0,sq:3,s:.3,h:[2,-26],n:[0,-22,2,-24],a:0,o:0,eyes:'shut',bs:0,late:0},2]]),[{s:.3,h:[2,-30],n:[0,-24,2,-27],a:6,o:0,eyes:'shut',bs:0,late:0},5,2],[k=>({s:.3+k*.03,h:[2+(k%2)*2,-31-k],n:[0,-24,2,-28],a:6,o:0,eyes:'shut',bs:0,late:0,sq:k%2,pt:k%2?3:-3}),5],
      [{s:1.08,h:[7,-52],n:[-4,-34,14,-40],a:42,o:0,eyes:'shut',bs:.4,b1:[-11,-24],b2:[18,-25],sq:-2,late:0},3,3],[{s:1,h:[8,-50],n:[-6,-34,17,-39],a:36,o:0,eyes:'shut',bs:.5,b1:[-12,-25],b2:[24,-27],late:0},3,2],[{h:[9,-43],a:-6,o:1,eyes:'wide',tongue:1,bib:-14,sq:2,bs:1,late:0,bo:0},2,1],[{h:[10,-46],a:0,o:.9,eyes:'wide',tongue:.8,bib:6,bs:1.1,late:0,bo:1},4,2],[{o:0,eyes:'happy'},4,2],[{},6,3]])),
    // it follows a fly with great care, and shuts its mouth on nothing. The fly sits down on its nose. The small one at the back has never had this problem
    idle:copy(tween(BASE,[[{eyes:'right',h:[13,-49],a:15,o:.2},5,5],[{eyes:'up',h:[12,-50],a:20,o:.24},6,5],[{eyes:'left',h:[10,-48],a:6,o:.3},7,5],[{eyes:'sly',h:[18,-49],a:11,o:.75,n:[-14,-32,36,-34],sq:1,bib:-6},6,6],[{eyes:'sly',h:[14,-48],a:9,o:.6,n:[-14,-32,31,-34],sq:1,bib:-2},1],[{eyes:'sly',h:[12,-48],a:9,o:.47,n:[-14,-32,28,-34],sq:.5,bib:4},1],[{eyes:'shut',h:[9,-48],a:8,o:.25,n:[-14,-32,24,-34],sq:.5,bib:5},1],[{eyes:'shut',h:[5,-47],a:5,o:.04,n:[-14,-32,17,-34],bib:10},1],[{eyes:'happy',h:[4,-48],a:0,o:.08,bib:4},3,3],[k=>({eyes:'happy',h:[6,-48],a:k%4<2?3:-1,o:k%4<2?.12:0,bib:k%4<2?-3:3}),9],[{eyes:'wide',h:[9,-48],a:0,o:0},2,1],[{eyes:'cross',h:[10,-48],a:-1,o:.05},9,3],[{eyes:'up',h:[11,-48],a:14,o:.4},4,3],[{eyes:'right',h:[10,-48],a:18,o:.4},5,4],[{eyes:'sad',h:[8,-43],a:-9,o:.12,bib:5},8,5],[{},4,4]]),1).map(([q,n],k)=>[k>=54&&k<74?{...q,bo:0,...(k<59?{b2:[36+(59-k)*-.4,-32-(59-k)*.6],bo:k<58?1:0}:{b2:[36,-30+(k%4<2?0:1)],bo:k<68?(k%4<2?.3:0):.1,be:k<70?'shut':'left'})}:q,n]),
    // it draws the whole of its neck back over the pot, and then the neck goes right across the garden. It does not like how homework tastes
    attack:copy(tween(BASE,[[{eyes:'left',h:[5,-45],a:-3,o:.3,tongue:1,bib:4},4,2],[REAR,5,4],[k=>({...REAR,h:[24+(k%2),-53],o:1,a:35+(k%2)*2}),4],[{...FAR,h:[-24,-50],a:8,o:1,n:[-8,-44,0,-56],eyes:'sly',pt:-6,sq:-2,bib:30},1],[{...FAR,h:[-58,-42],a:2,o:1,n:[-14,-48,-26,-46],eyes:'sly',bib:40},1],[{...FAR,h:[-82,-35],a:-2,o:.9,eyes:'sly'},1],[FAR,2],[k=>({...FAR,o:k%4<2?.14:0,a:k%4<2?-1:-5,h:[-88,-32+(k%4<2?0:1)],n:[-20,-44+(k%4<2?3:-3),-46,-30+(k%4<2?-3:3)],eyes:k<4?'happy':'wide'}),6],[{...FAR,h:[-74,-38],o:.75,tongue:1.4,eyes:'hurt',a:4},4,2],
      [{h:[-26,-48],a:14,o:.3,n:[-26,-24,6,-62],eyes:'shut',bib:-34},2,2],[{h:[20,-46],a:26,o:.2,n:[-22,-30,34,-32],eyes:'hurt',bib:-26,pt:7,sq:1},2,1],[{h:[3,-43],a:-8,o:.5,tongue:1.2,eyes:'hurt',bib:14,pt:-3},4,2],[{h:[11,-49],a:4,o:.1,eyes:'sad',bib:-4},4,3],[{},4,3]])),
    hurt:[[{...BASE,dx:3,h:[25,-41],a:62,o:.9,n:[-10,-36,26,-24],eyes:'hurt',tongue:1.3,bib:-42,pt:9,b1:[-9,-33],b2:[38,-25],ba:40,bo:1,be:'shut'},2],[{...BASE,dx:5,h:[27,-36],a:44,o:.5,n:[-12,-40,32,-26],eyes:'hurt',tongue:1,bib:-20,pt:5,sq:1,b1:[-13,-24],b2:[36,-23],ba:-20,bo:0,be:'shut'},4],[{...BASE,dx:3,h:[15,-44],a:12,o:.2,eyes:'shut',bib:12,pt:-3,b1:[-15,-26],b2:[35,-27],bo:.6},3],[{...BASE,dx:1,h:[8,-46],a:-3,o:.3,eyes:'sad',bib:3},2]],
    // the fly goes by again. It forgets the fight, and goes after it, all of it, and the pot has to come too
    escape:tween(BASE,[[{dx:3,h:[25,-41],a:62,o:.9,n:[-10,-36,26,-24],eyes:'hurt',tongue:1.3,bib:-42,pt:9,b1:[-9,-33],b2:[38,-25],ba:40,bo:1,be:'shut'},3],[{dx:5,h:[27,-36],a:44,o:.5,n:[-12,-40,32,-26],eyes:'hurt',tongue:1,bib:-20,pt:5,sq:1,b1:[-13,-24],b2:[36,-23],ba:-20,bo:0,be:'shut'},4],[{dx:4,h:[7,-41],a:-12,o:.05,eyes:'sad',bib:4},5,4],[{dx:4,h:[9,-49],a:12,o:.3,eyes:'up',bib:-6,be:'left',ba:14},4,2],[{dx:4,h:[12,-50],a:16,o:.6,eyes:'right',tongue:1,be:'right',ba:14,bo:.8},4,2],
      [{dx:4,m:-1,h:[-16,-46],a:22,o:.9,n:[14,-30,-26,-34],eyes:'right',bib:14,pt:-6,sq:2,be:'right',ba:14,bo:1},5,2],[{dx:4,m:-1,h:[34,-50],a:4,o:1,n:[6,-46,16,-54],eyes:'right',bib:-40,pt:6,be:'right',bo:1},1],[{dx:4,m:-1,h:[80,-40],a:0,o:1,n:[14,-48,44,-34],eyes:'right',bib:-50,pt:10,be:'right',bo:1,b1:[-13,-31],b2:[25,-34]},4,2],[k=>({dx:4+k%2,m:-1,h:[82,-38],a:0,o:0,n:[24,-36,50,-38],eyes:'shut',bib:-50,pt:13+k%2*3,be:'right',bo:.2,ba:-10,b1:[-15,-31],b2:[23,-35]}),5],
      [(k,u)=>({dx:6+118*u*u,m:-1,y:k%4<2?3:0,h:[82-u*30,-36],a:0,o:0,n:[24,-34,46,-37],eyes:'shut',bib:-50,pt:26-(k%4<2?7:0),be:'shut',bo:1,ba:20-(k%4<2?30:0),b1:[-19,-36+(k%4<2?4:0)],b2:[13,-41+(k%4<2?4:0)]}),11],[{dx:190,m:-1},4]]),
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,S3=C.snow;
    const bug=(f,t,left)=>{if(!f)return;const X=R(x+f[0]),Y=R(G+f[1]);const s=left?-1:1,F=t%2?['.ww..ww..','..ww.ww..','...wwwoo.','..obbbbro','...obbboo','....ooo..']:['.........','.ww......','wwwwwwoo.','.wobbbbro','...obbboo','....ooo..'],K={w:'#ffffff',b:'#5b4fc0',r:'#ff5a72',o:'#1d1440'};F.forEach((r,j)=>[...r].forEach((c,i)=>c!=='.'&&p(X+s*(i-5),Y+j-3,K[c])))};
    const crumb=(s,X,Y,n)=>{if(s<0||s>12)return;for(let i=0;i<n;i++){const a=fxRand(i,7)*6.28,v=1+fxRand(i,8)*2.2,c=['#fffbe0','#ffffff','#f2d9a0'][i%3],X1=X+Math.cos(a)*v*s,Y1=Y+Math.sin(a)*v*s*.6-s*1.6+s*s*.24;if(Y1<G+2){p(X1,Y1,c);p(X1+1,Y1,c);p(X1,Y1+1,'#c9b8a0')}}};
    // the mouth shuts round the student, so it has to be in front of the student
    const front=q=>{const s=kept.get(q)||kept.set(q,draw(q)).get(q);for(let b=0;b<H0;b++)for(let a=0;a<X0-54;a++){const c=s[b][a];if(c)p(x-X0+a+R(q.dx),G-G0+b+2,c)}};
    if(mv==='arrive'){for(let i=0;i<3;i++){puff(p,k-3-i*5,x+49-i*21,G,6,FX_C.snow,i);bits(p,k-3-i*5,x+48-i*21,G-2,6,S3,{sp:2,up:1.6,seed:i})}bits(p,k-25,x,G-22,16,C.soil,{sp:2.6,up:2.6,seed:4});bits(p,k-25,x,G-24,8,C.leaf,{sp:2.4,up:3,seed:9});puff(p,k-25,x-10,G,5);puff(p,k-25,x+12,G,5,FX_C.snow,3);star(p,k-31,x-18,G-46,8,FX_C.gold)}
    if(mv==='idle'){const t=k%M.len;bug(fly(t),t,t<27);if(t===26||t===27){for(const[a,b]of[[-40,-52],[-44,-44],[-42,-34]])for(let i=0;i<4;i++)p(x+a-i,G+b+(b+44)*.2*i/2,'#ffffff')}if(t>=59&&t<63)glint(p,t-59,x+26,G-34,3)}
    if(mv==='attack'){puff(p,k-7,x+8,G,5);puff(p,k-13,x-8,G,8);puff(p,k-13,x+14,G,6,FX_C.snow,4);if(k>=13&&k<16)for(let i=0;i<6;i++){const l=16+fxRand(i,k)*22,y=G-58+i*8;for(let j=0;j<l;j++)p(x-20-(k-13)*22+j,y+(k-13)*3,j<l*.4?'#ffffff':'#d6f2c0')}
      if(k>=15&&k<26){const q=M.moves.attack[k][0];front(q)}star(p,k-16,x-92,G-52,13,FX_C.gold);crumb(k-16,x-104,G-36,16);crumb(k-20,x-108,G-32,8);for(const[t,a,b]of[[16,-122,-54],[16,-120,-18],[20,-126,-36]]){const s=k-t;if(s>=0&&s<3)for(let i=0;i<5;i++)p(x+a-s*3-i,G+b+(b+38)*.14*(s*2+i*.6),'#ffffff')}
      const d=k-22;if(d>=0&&d<9)for(let i=0;i<5;i++){const X=x-98-d*(1.2+i*.5),Y=G-34-d*(2-i*.2)+d*d*.32;p(X,Y,'#e8f8ff');p(X,Y+1,'#8fd0ea')}puff(p,k-28,x+6,G,6)}
    if(mv==='hurt'||mv==='stun'){star(p,k,x-8,G-42,10,FX_C.gold);bits(p,k,x-4,G-40,12,C.leaf,{sp:3,up:2.4,seed:2});bits(p,k,x,G-22,8,C.soil,{sp:2,seed:5});puff(p,k-1,x+10,G,6);if(k>2&&k<(mv==='stun'?20:9))for(let i=0;i<3;i++){const a=k*.55+i*2.09;glint(p,1+(k+i)%2,x+16+Math.cos(a)*15,G-62+Math.sin(a)*4,1)}}
    if(mv==='escape'){star(p,k,x-8,G-42,10,FX_C.gold);bits(p,k,x-4,G-40,12,C.leaf,{sp:3,up:2.4,seed:2});if(k>=11&&k<27){const u=(k-11)/15;bug([-40+u*104,-68-Math.sin(u*9)*6-u*4],k,0)}puff(p,k-25,x+4,G,8);if(k>=25&&k<28)for(let i=0;i<5;i++)for(let j=0;j<20;j++)p(x+4+(k-25)*20+j,G-62+i*8,j>12?'#ffffff':'#d6f2c0');
      if(k>=30&&k<35)for(let i=0;i<3;i++)puff(p,(k+i)%3,x-8+i*6,G,3.4,FX_C.snow,k+i);if(k>=35)for(let i=0;i<6;i++)puff(p,k-35-i*1.6,x+4+i*i*3.4,G,5,FX_C.snow,i);for(let X=x+2;X<Math.min(200,x+4+(k-34)*(k-34));X++)if(k>35&&(k<48||(X+k)%3)){p(X,G+1,'#a9cdca');p(X,G,'#ffffff')}}
  }};
  M.len=M.moves.idle.reduce((a,q)=>a+q[1],0);
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
