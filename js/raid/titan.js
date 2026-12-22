'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'),require('../raid-stage.js'));
// ---- The avalanche giant (raid): a mountain that stands up. Its rocks only float near each other, held by roots and by the light of
// the ember in its chest, and the sky shows between them. Somebody built a little shrine on its shoulder long ago, and the lamp is
// still lit. It is not angry: forty people started shouting English words at it at dawn, when it was asleep.
{
  const W=RAID_W,H=RAID_H,G=RAID_G,TAU=Math.PI*2,D=Math.PI/180,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mx=(a,b,u)=>a+(b-a)*u,ez=u=>u*u*(3-2*u),zig=x=>{const f=x-Math.floor(x);return f<.5?f*4-1:3-f*4};
  const C={rock:['#23264e','#3f4678','#6d78a8','#d3bcc0'],back:['#2c2a5a','#46467e','#6c6ca2','#9a94bc'],warm:'#ffd9b0',snow:['#8088c6','#b6bee8','#e8ebfb','#fff8ee'],ice:['#2f7cc0','#62bdea','#aee6fb','#ffffff'],iceD:['#245c9e','#3f94d0','#7fd0f2','#dcf6ff'],
    ember:['#a02c14','#f0641e','#ffb63e','#fff4b8'],gold:['#94501a','#e8a02c','#ffd95e','#fffbd8'],root:['#33202a','#57363a','#80543f','#ab7a50'],pine:['#142c40','#1f4c50','#35785a','#7ab884'],ink:'#150f26'};
  const tone=l=>l>.8?3:l>.32?2:l>-.1?1:0,lit=(nx,ny,nz)=>-.45*nx-.68*ny+.58*nz;

  // a fast sheet the size of the picture: open a part, put pixels, close it (sep darkens what lies round it)
  const own=new Int32Array(W*H);let gen=0;
  function sheet(){
    const g=new Array(W*H).fill(null),tmp=new Array(W*H),bare=new Array(W*H);let list=[];
    const S={g,open(){gen++;list=[];return S},
      put(x,y,c){x=Math.round(x);y=Math.round(y);if(!c||x<1||y<1||x>W-2||y>H-2)return S;const k=y*W+x;tmp[k]=c;if(own[k]!==gen){own[k]=gen;list.push(k)}return S},
      shut(sep=0,glow=0){const l=list;if(sep){const e=new Set();for(const k of l)for(const d of[-1,1,W,-W])if(own[k+d]!==gen)e.add(k+d);for(const k of e)if(g[k]&&!bare[k])g[k]=pxEdge(g[k])}for(const k of l){g[k]=tmp[k];bare[k]=glow}return S},
      part(px,sep,glow){S.open();for(const q of px)S.put(q[0],q[1],q[2]);return S.shut(sep,glow)},
      poly(P,f,sep){const ys=P.map(q=>q[1]),xs=P.map(q=>q[0]);S.open();for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++)for(let x=Math.floor(Math.min(...xs));x<=Math.max(...xs);x++){let inn=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y+.5!==d>y+.5&&x+.5<(c-a)*(y+.5-b)/(d-b)+a)inn=!inn}if(inn)S.put(x,y,typeof f==='function'?f(x,y):f)}return S.shut(sep)},
      map(rows,keys,x,y,sep,flip){S.open();rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')S.put(x+(flip?r.length-1-i:i),y+j,keys[c])}));return S.shut(sep)},
      spike(x,y,len,w,a,R,sep){const ux=cos(a*D),uy=sin(a*D),n=Math.ceil(len+w);S.open();for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const t=i*ux+j*uy,d=-i*uy+j*ux;if(t<0||t>len)continue;const h=w/2*(1-t/len);if(Math.abs(d)>h+.2)continue;const s=uy*d*.45-ux*d*.68;S.put(x+i,y+j,R[s>h*.25?3:s>-h*.3?2:1])}return S.shut(sep)},
      line(x0,y0,x1,y1,w,R,wig,seed,sep=1){const o=[],L=Math.hypot(x1-x0,y1-y0)||1,ux=(x1-x0)/L,uy=(y1-y0)/L;for(let d=0;d<=L;d+=.5){const b=sin(d*.19+seed)*wig,h=w*(1-.35*d/L)/2;for(let e=-h;e<=h;e+=.5)o.push([x0+ux*d-uy*(b+e),y0+uy*d+ux*(b+e),R[e<-h*.3?2:e<h*.4?1:0]])}return S.part(o,sep)},
      done(clip=G+4){const o=Array.from({length:H},(_,y)=>g.slice(y*W,y*W+W));for(let y=clip;y<H;y++)o[y].fill(null);const n=k=>g[k]&&!bare[k]?g[k]:null;for(let y=1;y<Math.min(clip,H-1);y++)for(let x=1;x<W-1;x++)if(!g[y*W+x]){const k=y*W+x,q=(y+1<clip&&n(k+W))||n(k-1)||n(k+1)||n(k-W);if(q)o[y][x]=pxEdge(q)}return o}};
    return S;
  }

  // ---- stone. A boulder is cut by flat planes, so it has real faces; the faces that look up carry snow, whichever way it rolls
  const CUT={};
  const cuts=s=>CUT[s]||(CUT[s]=[...Array.from({length:8},(_,i)=>{const a=(i*45+(fxRand(i,s)-.5)*30)*D;return[cos(a)*.99,sin(a)*.99,.14,.84+.16*fxRand(i,s+1)]}),...Array.from({length:6},(_,i)=>{const a=(i*60+20+(fxRand(i,s+2)-.5)*44)*D,z=.5+.25*fxRand(i,s+3),r=Math.sqrt(1-z*z);return[cos(a)*r,sin(a)*r,z,.74+.14*fxRand(i,s+4)]}),[.1,-.06,.99,.6]]);
  function rock(S,x,y,rx,ry,rot,seed,o={}){
    const{R=C.rock,snow=1,sep=1,Sn=C.snow}=o,c=cos(rot*D),s=sin(rot*D),P=cuts(seed).map(([a,b,z,d])=>[a*c-b*s,a*s+b*c,z,d]);S.open();
    for(let Y=Math.floor(y-ry*1.05);Y<=y+ry*1.05;Y++)for(let X=Math.floor(x-rx*1.05);X<=x+rx*1.05;X++){const u=(X-x)/rx,v=(Y-y)/ry;let a=9,b=9,n=null,up=9,out=false;
      for(const q of P){const h=q[3]-q[0]*u-q[1]*v;if(h<0){out=true;break}const z=h/q[2];if(z<a){b=a;a=z;n=q}else if(z<b)b=z;if(q[1]<-.52&&z<up)up=z}if(out)continue;
      const ur=u*c+v*s,vr=-u*s+v*c,l=lit(n[0],n[1],n[2]);let t=tone(l);
      if(snow&&(n[1]<-.52||up-a<.1*snow+.12*fxRand(Math.floor(X/3),seed+7)*snow&&n[1]<.3)){S.put(X,Y,Sn[l>.86?3:l>.42?2:1]);continue}
      if(fxRand(Math.floor(ur*8)+Math.floor(vr*8)*37,seed+5)<.07)t=Math.max(0,t-1);if(b-a<.045&&t>0&&l>.1)t=Math.min(3,t+1);
      S.put(X,Y,R[t])}
    return S.shut(sep);
  }
  // a crag: a standing peak with a wandering ridge, a sunny side and a dark side, and snow down to a ragged line
  function crag(S,x,y,w,h,lean,seed,o={}){
    const{R=C.rock,snow=.6,sep=1}=o;S.open();
    const under=o.under||0;for(let j=0;j<=h+under;j++){const Y=Math.round(y-h+j),k=Math.min(1,j/h),ax=x+lean*(1-k),L=w*.5*Math.pow(k,.82)+1+zig(j/9+seed*.37)*1.6*Math.min(1,k*4),Q=w*.5*Math.pow(k,.9)+1+zig(j/7+seed*.71)*1.8*Math.min(1,k*4);
      for(let X=Math.floor(ax-L);X<=ax+Q;X++){const u=X<ax?(X-ax)/L:(X-ax)/Q;if(under&&j>h-4+(under+3)*(1-u*u*1.25)*(.62+.38*zig(X/11+seed*.3)))continue;const r1=-.18+.3*zig(j/13+seed*.29)+.1*zig(j/5+seed),r2=.42+.26*zig(j/16+seed*.53),spur=zig(X/7.5+j/11+seed*.4);
        let t=u<r1?(spur>.72?1:2):u<r2?(spur>.55?2:1):(spur>.8?1:0);if(Math.abs(u-r1)*(X<ax?L:Q)<.8)t=3;
        const line=h*snow*(.82+.22*zig(X/6+seed)+.16*zig(X/2.7+seed*2))*(u<r1?1.08:u<r2?.95:.78);
        if(j<line)S.put(X,Y,C.snow[u<r1?3:u<r2?(spur>.5?3:2):1]);else if(j<line+h*.3&&fxRand((X>>1)+(Y>>1)*91,seed)<.1)S.put(X,Y,C.snow[u<r2?2:1]);else S.put(X,Y,R[t])}}
    return S.shut(sep);
  }
  const pine=(S,x,y,h,bend=0,sep=1)=>{const o=[];for(let j=0;j<h;j++){const up=h-j,w=(j%5)*.55+j*.26,X=x+bend*(up/h)*(up/h)*h*.6,Y=y-up+Math.abs(bend)*(up/h)*h*.18;for(let i=-Math.ceil(w);i<=w;i++)if(Math.abs(i)<=w)o.push([X+i,Y,j%5===0&&i<1||j<1?C.snow[3]:i<-w*.25?C.pine[2]:i>w*.35?C.pine[0]:C.pine[1]])}o.push([x,y,C.root[0]],[x,y+1,C.root[0]]);S.part(o,sep)};
  // the light that holds it together: a crooked bright thread
  const thread=(S,a,b,seed,g=1)=>{const o=[],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;for(let d=0;d<=L;d+=.5){const j=zig(d/11+seed*.3)*2.6+zig(d/5+seed)*1,X=a[0]+(b[0]-a[0])*d/L+nx*j,Y=a[1]+(b[1]-a[1])*d/L+ny*j;if(g>.6){o.push([X-1,Y,C.ember[1]],[X+1,Y,C.ember[1]],[X,Y-1,C.ember[1]],[X,Y+1,C.ember[1]])}}for(let d=0;d<=L;d+=.5){const j=zig(d/11+seed*.3)*2.6+zig(d/5+seed)*1;o.push([a[0]+(b[0]-a[0])*d/L+nx*j,a[1]+(b[1]-a[1])*d/L+ny*j,g>.3?C.ember[3]:C.ember[2]])}S.part(o,0,1)};
  // a bar of ice from a to b with three long faces and a shine across it
  function bar(S,a,b,w0,w1,R=C.ice,sep=1,seed=0,holes=[]){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,w=Math.max(w0,w1);S.open();
    for(let Y=Math.floor(Math.min(a[1],b[1])-w);Y<=Math.max(a[1],b[1])+w;Y++)for(let X=Math.floor(Math.min(a[0],b[0])-w);X<=Math.max(a[0],b[0])+w;X++){const t=(X-a[0])*ux+(Y-a[1])*uy,e=-(X-a[0])*uy+(Y-a[1])*ux,h=(w0+(w1-w0)*cl(t/L))/2,cap=Math.abs(e)*.45;if(t<-h*.5+cap*1||t>L+h*.5-cap||Math.abs(e)>h)continue;
      let v=(.45*uy-.68*ux)*1.25;v=e/h*(Math.abs(v)<.45?(v<0?-.45:.45):v);let gap=0;for(const[m,l,q]of holes){const r=((t-m*L)/l)**2+(e/q)**2;if(r<1)gap=1;else if(r<1.7&&gap<1)gap=2}if(gap===1)continue;const sh=((t*1.1+e*1.6+seed*7)%23+23)%23,sunny=gap===2?-.5:v+.12;S.put(X,Y,sunny>.4?(sh<14?'#ffffff':R[3]):sunny>-.12?(sh<3?R[3]:R[2]):sunny>-.5?(sh<2?R[2]:R[1]):R[0])}
    return S.shut(sep)}

  const SHRINE=['..........ss..........','.......ssssssss.......','.....ssssssssssss.....','...ssssssssssssssss...','.ssssssssssssssssssss.','sRrRrRrRrRrRrRrRrRrRrs','rr..................rr','..wwbbbbbbbwwbbbbwwd..','..wwbyybyybwwbyybwwd..','..wwbyybyybwwbyybwwd..','..wwbbbbbbbwwbyybwwd..','..wwwwwwwwwwwbyybwwd..','..wdwwdwwdwwwbbbbwdd..','.tttttttttttttttttttt.','..t...t....t....t..t..'];
  const EYES={open:['.ooo.','oyyyo','owyyo','oyyyo','.ooo.'],half:['.....','.....','oyyyo','owyyo','.ooo.'],shut:['.....','.....','.....','rrrrr','.....'],glare:['.....','oo...','oyyo.','owyyo','.ooo.'],glareR:['.....','...oo','.oyyo','owyyo','.ooo.'],wide:['ooooo','oyyyo','oywyo','oyyyo','ooooo'],hurt:['o...o','.o.o.','..o..','.o.o.','o...o'],happy:['.....','..o..','.o.o.','o...o','.....'],up:['.ooo.','oywyo','oyyyo','oyyyo','.ooo.']};

  // where every piece belongs, standing and settled: [x,y] standing, [x,y] as a mountain again
  const REST={b:0,sp:0,lean:0,sit:0,hx:0,hy:0,eye:'open',mouth:0,ex:148,ey:78,wx:124,wy:84,fa:200,grip:1,big:1,orb:0,ix:311,iy:100,jx:290,jy:146,glow:.5,beard:0,pb:0,lamp:1,brow:0,roll:0,gone:0,gate:0};
  function spots(p){
    const{b,sp,lean,sit}=p,s=(d)=>ez(cl(sit*1.5-d)),at=(x,y,X,Y,d=0,out=0,part=1)=>{const u=s(d),cx=x-236,cy=y-90,m=1+sp*.16*out;return[mx(236+cx*m+lean*part*(1.25-y/160),X,u),mx(90+cy*m-b*3*part,Y,u)]};
    return{hump:at(256,82,266,122,.1,.6),h2:at(284,80,296,128,.12,.6),h3:at(228,74,243,130,.05,.6),shoulder:at(178,65,238,119,.2,1),head:at(204,52,229,125,.3,.5),collar:at(236,70,256,125,.1,.8),ribR:at(268,91,272,136,.25,1),ribL:at(207,97,241,139,.25,1),bellyL:at(216,115,234,146,.3,1,.7),bellyR:at(257,113,268,146,.3,1,.7),core:at(236,93,252,137,.05,0),
      hip:at(236,125.5,252,149,.35,.4,.3),legL:at(209,143,228,151,.4,.2,.1),legR:at(264,142.5,284,150,.4,.2,.1),arm:at(172,67,238,126,.2,1),ice:at(288,78,296,118,.15,.6)};
  }
  function boulders(p,P){ // the landslide arm: rocks strung from the shoulder through the elbow to a fist
    const s=u=>ez(cl(p.sit*1.7-u*.5)),A=P.arm,E=[p.ex,p.ey],Q=[p.wx,p.wy],o=[],m=(a,b,t)=>[mx(a[0],b[0],t),mx(a[1],b[1],t)],end=[[246,142],[240,149],[232,150],[226,149],[222,144]];
    [[m(A,E,.42),8,8],[m(A,E,.98),10.5,10],[m(E,Q,.5),8.5,8],[m(E,Q,.82),6,6]].forEach(([q,rx,ry],i)=>{const e=end[i],u=s(1-i*.25),j=p.sp*3*(i%2?1:-1);o.push({x:mx(q[0]+j,e[0],u),y:mx(q[1]-j,e[1],u),rx,ry,rot:p.roll*(1+i*.3)+i*50,seed:20+i})});
    const u=s(0);o.fist={x:mx(Q[0],end[4][0],u),y:mx(Q[1],end[4][1],u),u};return o;
  }
  function drawArm(S,p,P){
    const o=boulders(p,P),f=o.fist,g=p.glow,B=p.big,pts=[P.arm,...o.map(q=>[q.x,q.y]),[f.x,f.y]];
    if(f.u<.6)for(let i=0;i<pts.length-1;i++){thread(S,pts[i],pts[i+1],i*3+1,g);thread(S,[pts[i][0]+3,pts[i][1]+4],[pts[i+1][0]+3,pts[i+1][1]+4],i*5+2,g*.8)}
    const fing=[];for(let i=0;i<4;i++){const a=(p.fa+(i-1.5)*(p.grip?30:38))*D,d=((p.grip?13:18)+p.sp*3)*B;fing.push([f.x+cos(a)*d*(1-f.u*.6),f.y+sin(a)*d*(1-f.u*.6),i])}
    const th=(p.fa+(p.grip?-88:-100))*D;fing.push([f.x+cos(th)*13*B*(1-f.u*.6),f.y+sin(th)*13*B*(1-f.u*.6),4]);
    for(const q of o)rock(S,q.x,q.y,q.rx,q.ry,q.rot,q.seed);
    if(f.u<.6)for(let i=1;i<o.length;i++)S.line(o[i-1].x-2,o[i-1].y+3,o[i].x+2,o[i].y+1,2.4,C.root,2.2,i*2.2);
    rock(S,f.x,f.y,15*B,13.5*B,p.roll*.5+15,31);
    for(const[x,y,i]of fing)rock(S,x,y,(i===4?6:7)*B,(i===4?5.6:6.6)*B,p.roll+i*40,40+i);
    if(f.u<.6)S.line(f.x+12*B,f.y+4,f.x-9*B,f.y+7*B,2,C.root,1.6,4);
  }
  function iceArm(S,p,P){ // the other arm: one long arch of ice, let down to the ground like a bridge
    const s=ez(cl(p.sit*1.5-.3)),A=P.ice,E=[mx(p.ix,312,s),mx(p.iy,130,s)],Q=[mx(p.jx,300,s),mx(p.jy,150,s)],sh=Math.hypot(Q[0]-E[0],Q[1]-E[1]);
    for(const[a,l,w]of[[-66,15,8],[-38,17,9],[-8,10,8]])S.spike(E[0]-2,E[1]+2,l,w,a,C.ice,1);
    bar(S,E,Q,19,16,C.ice,1,3,sh>30?[[.36,7.5,3.4],[.7,6,3]]:[]);bar(S,A,E,16,19,C.ice,1,1,sh>30?[[.52,5,2.6]]:[]);
    for(const[t,l]of[[.2,8],[.42,13],[.64,9],[.84,6]])S.spike(mx(A[0],E[0],t)-3,mx(A[1],E[1],t)+6,l,5,92,C.ice,1);
    for(const[a,b,l]of[[-12,2,12],[-6,4,14],[1,4,13],[7,2,10]])S.spike(Q[0]+a*.8,Q[1]-8,l,8,95+a*2.6,C.ice,1);
    // snow lying along the top of the arch
    const o=[];for(let t=-.05;t<=1.05;t+=.02){const x=mx(A[0],E[0],t)+4,y=mx(A[1],E[1],t)-6.4-sin(t*3.1)*1.4,n=2+Math.round(1.5*Math.abs(sin(t*13)));for(let j=0;j<n;j++)o.push([x,y+j,j===n-1?C.snow[1]:C.snow[3]])}S.part(o,1);
  }
  function headOf(S,p,P){
    const x=P.head[0]+p.hx,y=P.head[1]+p.hy,m=p.mouth,e=EYES[p.eye]||EYES.open,X=Math.round(x),Y=Math.round(y);
    rock(S,x+3,y-1,19,17,8,61,{snow:.6});rock(S,x-4,y+7,15,9,0,62,{snow:0});
    // the hollow under the brow, with two lit eyes in it
    {const o=[];for(let b=-5;b<=4;b++)for(let a=-17;a<=8;a++)if(!((b===-5||b===4)&&(a<-15||a>6)))o.push([X+a,Y+b,b<-2?'#12122e':'#1c1d42']);S.part(o,0)}
    const k={k:'#12122e',o:C.ember[1],y:C.ember[2],w:C.ember[3],r:C.rock[2]};S.map(e,k,X-16,Y-3).map(p.eye==='glare'?EYES.glareR:e,k,X-3,Y-3);
    S.poly([[x-10,y-3],[x-6,y-3],[x-4,y+6],[x-9,y+8],[x-14,y+6]],(a,b)=>a<x-9.5+(b-y)*-.2?C.rock[3]:b>y+5?C.rock[1]:C.rock[2],1);
    // a brow of snow that leans in when it is cross
    {const o=[];for(let i=-21;i<=13;i++){const d=Math.abs(i+4)/17,q=p.brow*(1-Math.abs(i+4)/11)*2.6,t=Math.round(-11+d*d*4+q+(fxRand(i+30,6)>.6?1:0));for(let j=t;j<=Math.round(-4+q+(i%4===0?1:0)-(d>.8?1:0));j++)o.push([x+i,y+j,j<=t+2?C.snow[3]:j<=t+4?C.snow[2]:C.snow[1]])}S.part(o,1)}
    // the beard: a waterfall that froze
    const by=y+9+m*13,T=ez(cl(p.sit*1.5-.3)),len=mx(44,20,T),o=[];
    for(let i=-13;i<=11;i++){const c=1-Math.abs(i+1)/14,L=(len*(.36+.64*Math.pow(c,.7))+fxRand(i+20,9)*9-4)*(1-m*.3),st=fxRand((i+20)>>1,11);for(let j=0;j<L;j++){const u=j/L,xx=x-1+i*(1-u*.28)+p.beard*u*u*7,top=by-Math.max(0,3-Math.abs(i+3)*.35);const tip=u>.86;const v=st<.28?1:st<.62?2:3;o.push([xx,top+j,tip?C.ice[3]:i>7||(i>4&&v<3)?C.ice[v>1?1:0]:(j+i*5)%17<2?C.ice[Math.max(0,v-1)]:C.ice[v]])}}
    if(m>.12)S.part((()=>{const q=[],rx=5+m*6,ry=1+m*7.5;for(let b=-ry;b<=ry;b++)for(let a=-rx;a<=rx;a++)if((a/rx)**2+(b/ry)**2<=1)q.push([x-7+a,y+10+m*6+b,(a/rx)**2+((b-1)/ry)**2<.4&&p.glow>.8?C.ember[(a/rx)**2+((b-1)/ry)**2<.14?2:1]:C.ink]);return q})(),1);
    S.part(o,1);
    S.spike(x-13,y+8,12,6,152+m*24,C.ice,1);S.spike(x-1,y+8,13,6,28-m*24,C.ice,1); // icicle moustache
  }
  // six stones go round the ember: the far half is drawn before the ribs, the near half last
  const ORB=6;
  function orbit(S,p,P,near){if(p.sit>.5)return;for(let i=0;i<ORB;i++){const a=(p.orb+i/ORB)*TAU,z=sin(a);if(z>0!==near)continue;const R_=1+p.sp*.12-p.sit*1.2,x=P.core[0]+cos(a)*44*R_,y=P.core[1]+2+z*13*R_+cos(a)*7,r=near?4.2+(i%3)*.9:3.4;S.part([[x-r*.5,y+r*.8,C.ember[2]],[x,y+r*.95,C.ember[3]],[x+r*.5,y+r*.8,C.ember[2]],[x,y+r*.95+1,C.ember[1]]],0,1);rock(S,x,y,r,r*.9,(p.orb*360+i*70)*2,90+i,{snow:.5})}}
  function draw(p0){
    const p={...REST,...p0},S=sheet();if(p.gone)return S.done();const P=spots(p),g=p.glow,k=p.sit,pb=p.pb;
    // the glow of the ember on the air inside the chest
    {const[x,y]=P.core,r=15+g*13,o=[];for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const d=Math.hypot(a,b*1.05)/r;if(d>1||((Math.round(x+a)+Math.round(y+b))&1)&&d>.55||d>.8&&(Math.round(x+a)*3+Math.round(y+b))%4)continue;o.push([x+a,y+b,d<.5?'#ffd27a':d<.75?'#ffa45c':'#f07c5a'])}S.part(o,0,1)}
    // legs and hips
    for(const[a,b,s]of[['core','hip',1],['bellyL','hip',2],['bellyR','hip',3],['core','collar',4],['core','ribR',5],['core','ribL',6],['shoulder','collar',7],['bellyL','ribL',8],['bellyR','ribR',9]])if(k<.8)thread(S,P[a],P[b],s,g);
    rock(S,...P.legR,17,12.5,12,51);rock(S,...P.legL,16,12,-20,52);rock(S,...P.hip,33,8.5,4,53);
    // the mountain it carries on its back
    crag(S,P.h2[0],P.h2[1]+2,44,44,8,5,{snow:.5,R:C.back,under:12});crag(S,P.h3[0],P.h3[1]+2,44,42,-2,9,{snow:.5,R:C.back,under:8});crag(S,P.hump[0],P.hump[1],76,70,4,2,{snow:.62,under:13});
    pine(S,P.hump[0]+24,P.hump[1]-10,13,-pb);pine(S,P.hump[0]+15,P.hump[1]-14,10,-pb);pine(S,P.h3[0]-13,P.h3[1]-12,11,-pb*.8);
    // a ledge, a path and the shrine with its lamp
    {const[x,y]=[P.h2[0]+4,P.h2[1]-28];rock(S,x,y+6,17,7,0,71,{snow:1.2});S.map(SHRINE,{s:C.snow[3],r:'#2c2348',R:'#5a4478',w:'#8a5a44',d:'#5a3638',b:'#3a2430',y:p.lamp?C.ember[3]:'#8a6a5a',t:'#5a3638'},Math.round(x)-11,Math.round(y)-12,1);
      S.part([[x-12,y-5,C.root[0]],[x-12,y-4,C.root[0]],[x-13,y-3,p.lamp?C.ember[2]:'#7a4a3a'],[x-12,y-3,p.lamp?C.ember[3]:'#7a4a3a'],[x-13,y-2,p.lamp?C.ember[1]:'#5a3638'],[x-12,y-2,p.lamp?C.ember[2]:'#5a3638']],1)}
    iceArm(S,p,P);
    // the ember, and the stones that float round it
    rock(S,P.core[0],P.core[1],11+g*2.4,12+g*2.6,p.roll*.4+20,81,{R:g>.35?C.ember:['#6a2018','#a83c1c','#d8722c','#f0b060'],snow:0,sep:0});
    if(g>.35){const[x,y]=P.core,o=[];for(let a=0;a<6;a++)for(let d=1;d<6+g*4;d+=.6)o.push([x+cos(a*1.05+.3)*d*.9,y+sin(a*1.05+.3)*d*(a%2?.6:1),d<4?'#ffffff':C.ember[3]]);S.part(o,0,1)}
    orbit(S,p,P,false);
    rock(S,...P.collar,24,9,3,54);rock(S,...P.ribR,13,18,10,55);rock(S,...P.bellyR,17,11,-14,56);rock(S,...P.bellyL,16,10,16,57);rock(S,...P.ribL,10,14,-8,58,{snow:.6});
    S.line(P.ribR[0]-6,P.ribR[1]-12,P.bellyR[0]+2,P.bellyR[1]+6,2.6,C.root,2.4,1);S.line(P.collar[0]+14,P.collar[1]+4,P.ribR[0]+4,P.ribR[1]-4,2.2,C.root,1.8,5);S.line(P.bellyL[0]-6,P.bellyL[1]-2,P.hip[0]-14,P.hip[1]+4,2.4,C.root,2,3);
    // the near shoulder with its little wood
    const arm=()=>{rock(S,...P.shoulder,21,15,-6,59,{snow:1.3});for(const[a,b,h]of[[-15,-8,10],[3,-12,11],[-5,-12,15],[-11,-9,11],[-1,-9,8]])pine(S,P.shoulder[0]+a,P.shoulder[1]+b,h,pb)};
    orbit(S,p,P,true);if(p.up)drawArm(S,p,P);arm();headOf(S,p,P);if(!p.up)drawArm(S,p,P);
    // snow banked against its feet
    {const o=[];for(let x=186;x<319;x++){const y=149+sin(x*.11)*1.6+sin(x*.29)*.9-(Math.abs(x-206)<20?2:0)-(Math.abs(x-270)<22?2:0)-(x>290?1.5:0);for(let b=Math.round(y);b<=G+3;b++)o.push([x,b,b<=Math.round(y)+1?'#fff8ee':'#f4e4ec'])}S.part(o,0,1)}
    return S.done();
  }

  // the arm that comes down among the class is drawn again in front of the students, by the effects
  const FRONT=new WeakMap();
  function front(p){if(!FRONT.has(p)){const S=sheet(),q={...REST,...p},o=[];if(p.over){drawArm(S,q,spots(q));S.done(H).forEach((r,y)=>{if(y>88)r.forEach((c,x)=>{if(c)o.push(x,y,c)})})}FRONT.set(p,o)}return FRONT.get(p)}

  // ---- the high snowfield at dawn: a sea of clouds below, far peaks standing in it, and the sun just up
  function land({g,p,rand}){
    const sky=['#2b2160','#3d2a74','#553684','#75448f','#9c5693','#c46c90','#e58a86','#f9a97c','#ffc983','#ffe39c'],HZ=108;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=Math.pow(y/HZ,1.05)*9.6,i=Math.floor(b);g[y][x]=sky[Math.min(9,i+(b-i>.66&&(x+y)%2?1:0))]}
    for(let i=0;i<34;i++){const y=rand(i,1)*30;p(rand(i)*W,y,i%4?'#8a78c4':'#ffffff')}
    const sx=62,sy=90;for(let a=0;a<10;a++){const q=(a*19-176)*D;for(let d=24;d<34+(a%3)*9;d++)if((d+a)%3)p(sx+cos(q)*d,sy+sin(q)*d,d<40?'#ffdf9a':'#ffbe86')}
    for(let j=-21;j<=21;j++)for(let i=-21;i<=21;i++){const d=Math.hypot(i,j);if(d<=13)p(sx+i,sy+j,d<9?'#fffbe0':d<11.5?'#fff0b0':'#ffe08a');else if(d<=18&&(i+j)%2===0)p(sx+i,sy+j,'#ffd488')}
    // long thin clouds, lit from below
    for(const[x,y,w]of[[30,34,44],[120,24,30],[196,40,26],[286,30,30],[10,58,30],[150,62,34]])for(let i=-w;i<=w;i++){const h=2.6*(1-(i/w)**2)+sin(i*.5+x)*.7;for(let j=0;j<h;j++)p(x+i,y+j,j>h-1.4?'#ffb48c':'#b06a9c')}
    const peak=(cx,by,h,w,c)=>{for(let j=0;j<h;j++){const k=j/h,L=w*.5*k+zig(j/6+cx)*1.2,Q=w*.5*k+zig(j/5+cx)*1.4,r=-.05+.3*zig(j/11+cx*.3);for(let X=-L;X<=Q;X++){const u=X/(X<0?L:Q),sn=j<h*(.5+.07*zig((cx+X)/8)+.04*zig((cx+X)/3));p(cx+X,by-h+j,sn?(u<r?c[3]:c[2]):u<r?c[1]:c[0])}}};
    const far=['#6a4a8c','#8a5c98','#c78fae','#ffd9c0'],nearer=['#473478','#65468a','#a87ab0','#ffc8b4'];peak(24,120,30,60,far);peak(304,120,26,70,far);peak(-4,126,46,64,nearer);peak(154,122,38,84,far);peak(132,120,22,60,nearer);for(let y=108;y<150;y++)for(let x=0;x<W;x++)if(y>111||(x+y)%2)p(x,y,y<118?'#fbcdb8':'#eeb8c2');
    // the sea of clouds
    for(let r=0;r<5;r++)for(let i=-1;i<17;i++){const x=i*22+rand(i+3,r+30)*16,y=112+r*9+rand(i+3,r+40)*5,R=9+rand(i+3,r+50)*7;for(let b=-R*.62;b<=R;b++)for(let a=-R*1.5;a<=R*1.5;a++){const d=(a/(R*1.5))**2+(b/(b<0?R*.62:R))**2;if(d>1||y+b>150)continue;const l=-a/(R*1.5)*.5-b/(R*.62)*.8;p(x+a,y+b,l>.66?'#ffe6c8':l>.1?'#fbcdb8':l>-.3?'#eeb8c2':'#dba6c4')}}
    // the snowfield: wind has combed it into low ridges
    for(let y=140;y<H;y++)for(let x=0;x<W;x++){const e=147+Math.round(sin(x/27)*1.4+sin(x/11)*.7);if(y<e)continue;g[y][x]=y===e?'#ffffff':y<e+9?'#fdeef0':y<e+11&&(x+y)%2?'#fdeef0':y<e+27?'#ecdaee':y<e+29&&(x+y)%2?'#ecdaee':'#d6c4e6'}
    for(let i=0;i<16;i++){const x=rand(i,20)*W,y=156+rand(i,21)*40,l=12+rand(i,22)*22;for(let d=0;d<l;d++)p(x+d,y+sin(d/l*3.1)*-1.5,d<l*.6?'#fffaf4':'#c9b4dc')}
    for(let i=0;i<30;i++)p(rand(i,3)*W,154+rand(i,4)*42,i%2?'#ffffff':'#c4aed8');
  }

  // ---- moves: one track of key poses each, [tick, what changes from standing still, 'in'|'out'|'line']
  function track(k,l){let a=l[0],b=null;for(const q of l){if(q[0]<=k)a=q;else{b=q;break}}const A={...REST,...a[1]},B=b?{...REST,...b[1]}:A,u=b?cl((k-a[0])/(b[0]-a[0])):0,e=b&&b[2]==='in'?u*u:b&&b[2]==='out'?1-(1-u)*(1-u):b&&b[2]==='line'?u:ez(u),o={};for(const f in A){const v=typeof A[f]==='number'&&typeof B[f]==='number'&&f!=='lamp'&&f!=='grip'?mx(A[f],B[f],e):A[f];o[f]=typeof v==='number'?Math.round(v*100)/100:v}return o}
  const film=(ts,end,f)=>ts.map((t,i)=>[f(t),(ts[i+1]==null?end:ts[i+1])-t]),steps=(a,b,s)=>{const o=[];for(let t=a;t<b;t+=s)o.push(t);return o};

  // a bird comes down on its fist. It holds its breath so as not to blow it away; when the bird has gone, out comes a long sigh
  const IDLE=72,idleAt=k=>{const q=track(k,[[0,{b:0}],[9,{b:.7,glow:.6,wy:83}],[18,{b:0,wy:85,glow:.48}],[21,{b:.4,sp:.05,wy:86,eye:'wide',glow:.55}],[30,{b:1,sp:.1,wy:84,hx:-3,hy:2,eye:'wide',glow:.62}],[36,{b:1.2,sp:.1,wy:84,hx:-4,hy:3,eye:'happy',glow:.66}],[45,{b:1.4,sp:.12,wy:83,hx:-3,hy:1,eye:'up',glow:.68}],[57,{b:-.7,hy:4,hx:-2,mouth:.34,wy:88,ey:80,eye:'shut',glow:.4}],[63,{b:-.7,hy:3,mouth:.2,wy:87,ey:80,eye:'half',glow:.42}],[72,{}]]);
    q.beard=Math.round(sin(k/IDLE*TAU*2)*30)/100;q.jx=290;q.iy+=Math.round(sin(k/IDLE*TAU)*10)/10;q.lamp=k===9||k===60||k===66?0:1;q.eye=k===12?'shut':q.eye;q.orb=Math.round(k/IDLE/ORB*1000)/1000;q.pb=Math.round(sin(k/IDLE*TAU*3)*8)/100;return q};
  const I0=idleAt(0);

  // it wakes: a mountain with a lamp on it; the snow trembles, two eyes open, and it gets up stone by stone and shakes itself
  const arriveAt=k=>{const q=track(k,[[0,{sit:1,eye:'shut',glow:.12}],[12,{sit:1,eye:'shut',glow:.12}],[14,{sit:1,eye:'half',glow:.3}],[19,{sit:1,eye:'wide',glow:.5}],[22,{sit:.96,eye:'glare',brow:.5,glow:.7}],[29,{sit:.55,sp:.5,eye:'glare',brow:.6,glow:.9,b:1},'out'],[32,{sit:.57,sp:.4,eye:'glare',brow:.6,glow:.8}],[40,{sit:0,sp:1.25,b:2.4,eye:'wide',glow:1.1,wx:128,wy:62,ey:66,lean:3},'out'],[43,{sp:-.1,b:-2,eye:'shut',glow:.8,wy:92,ey:82}],[46,{b:0,eye:'shut'}],[55,{b:1,eye:'shut'}],[58,{b:1,eye:'open',glow:.7}],[66,I0]]);
    q.orb=Math.round(k/66*2/ORB*1000)/1000;if(k>=10&&k<24)q.lean+=k%4<2?1.2:-1.2;if(k>=46&&k<55){const d=k%4<2?1:-1;q.lean+=d*4;q.hx-=d*3;q.beard=-d*1.3;q.wx+=d*4;q.pb=-d*.6}return q};

  // slide: the boulder arm goes up until every stone hangs apart in its own light, and comes down; the mountainside comes with it
  const slideAt=k=>{const up={wx:106,wy:40,ex:133,ey:64,up:true,fa:240,sp:1,glow:1.1,lean:6,hx:4,hy:-2,eye:'glare',brow:1,b:1.2,beard:.5,big:1.15,roll:-20},down={wx:186,wy:140,ex:156,ey:98,fa:110,big:1.35,sp:.25,glow:1.2,lean:-9,hx:-7,hy:7,eye:'glare',brow:1,b:-3,beard:-1.1,roll:120,over:true};
    const q=track(k,[[0,{}],[5,{wx:146,wy:106,ex:148,ey:92,lean:-3,b:-1.5,eye:'glare',brow:.8,hy:3,glow:.8,roll:15},'out'],[12,up,'out'],[20,{...up,sp:1.25,wx:103,wy:35,ex:131,ey:60,lean:8,glow:1.25,big:1.35}],[22,{...up,up:false,wx:104,wy:88,ex:134,ey:68,fa:170,lean:-3,sp:1.1,big:1.35,roll:40},'line'],[24,down,'line'],[34,{...down,sp:.1,wy:142}],[40,{...down,wx:164,wy:122,ex:146,ey:94,fa:150,big:1.15,lean:-4,hx:-4,hy:3,eye:'open',b:-1,over:true,roll:70}],[48,{wx:126,wy:94,ex:146,ey:84,eye:'open',b:1,roll:20}],[54,{eye:'happy',b:1,hx:-2,hy:1}],[60,{eye:'happy',b:0}],[68,I0]]);
    if(k>=12&&k<22){q.wx+=k%4<2?1:-1;q.lean+=k%4<2?.6:-.6}q.lamp=k>=24&&k<30?0:1;q.orb=Math.round(k/68*2/ORB*1000)/1000;return q};

  // blizzard: it breathes in and everything leans towards it; then it lets it all go, trees and all
  const blizzardAt=k=>{const inn={mouth:1,sp:1,b:2.8,pb:1,lean:7,hx:4,hy:-6,eye:'shut',glow:1.25,beard:1.2,wx:150,wy:88,ex:156,ey:80,brow:-.6},out={mouth:.75,sp:-.12,b:-3,pb:-1,lean:-9,hx:-11,hy:9,eye:'glare',brow:1,glow:.8,beard:-1.6,wx:140,wy:104,ex:150,ey:88};
    const q=track(k,[[0,{eye:'up'}],[4,{eye:'shut',mouth:.3,b:1,pb:.2,brow:-.4}],[17,inn],[20,{...inn,mouth:.5,eye:'wide',sp:1.12,b:3}],[22,out,'line'],[42,{...out,b:-4,mouth:.65}],[46,{mouth:.3,b:-3,hy:8,hx:-5,lean:-4,eye:'shut',glow:.35,wy:98,ey:86}],[50,{mouth:.4,b:.5,hy:4,hx:-3,eye:'half',glow:.4,wy:94}],[54,{mouth:.2,b:-1.5,hy:6,hx:-3,eye:'half',glow:.4,wy:96}],[58,{mouth:.1,b:1.5,hy:0,eye:'wide',glow:.5}],[60,{mouth:.6,b:-2,hy:7,hx:-7,eye:'shut',glow:.6},'line'],[64,{mouth:0,b:0,hy:2,eye:'wide'}],[72,I0]]);
    if(k>=8&&k<20)q.hx+=k%4<2?.8:-.8;if(k>=22&&k<44){q.hx+=k%4<2?1:-1;q.beard+=k%4<2?.35:-.2}q.lamp=k>=22&&k<44&&k%8<4?0:1;q.orb=Math.round(k/72*2/ORB*1000)/1000;return q};

  const HIT_={sp:1.3,lean:9,b:1,glow:1.3,eye:'hurt',brow:-1,hx:4,hy:-4,beard:1.2,wx:138,wy:76,pb:.7};
  const hurtAt=k=>track(k,[[0,HIT_],[2,{...HIT_,sp:1.45,lean:11}],[6,{sp:.35,lean:4,eye:'half',b:-1,hy:3,glow:.8}],[9,{sp:.05,eye:'half',b:-.5,hy:2}],[12,I0]]);

  // the end: it looks round to see that the lamp is still lit, yawns, sits down, and is a mountain again
  const escapeAt=k=>{const q=track(k,[[0,{...HIT_,sp:1.5}],[4,{sp:.7,lean:9,eye:'half',b:0,hy:2,glow:.8}],[9,{sp:.4,lean:-5,eye:'half',b:-1,hy:4,glow:.6,wy:98}],[13,{sp:.3,lean:3,eye:'half',hy:2,glow:.5,wy:100}],[18,{hx:7,hy:-3,eye:'up',b:.5,glow:.5,wy:98,brow:-.5}],[23,{hx:7,hy:-2,eye:'happy',b:.5,glow:.5,wy:98,brow:-.5}],[28,{mouth:1,b:2.4,sp:.4,hx:2,hy:-5,eye:'shut',glow:.6,wy:96,brow:-.6}],[33,{mouth:.6,b:2,sp:.2,eye:'shut',glow:.45,wy:104,hy:0}],[40,{sit:.6,b:-1,eye:'half',glow:.36},'in'],[43,{sit:.57,b:1.2,eye:'half',glow:.36},'out'],[54,{sit:.9,eye:'half',glow:.28}],[60,{sit:1,eye:'shut',glow:.16}],[80,{sit:1,eye:'shut',glow:.12}]]);if(k>=74)return{gone:1};return q};

  const F_IDLE=steps(0,IDLE,3),F_ARR=[0,10,12,14,19,22,25,28,31,34,37,40,43,46,48,50,52,55,59,62],F_SLIDE=[0,3,5,8,11,14,17,20,22,24,26,30,34,37,40,43,46,49,53,57,61,65],F_BLIZ=[0,3,6,9,12,15,18,20,22,24,27,30,33,36,39,42,45,49,53,57,60,64,68],F_HURT=[0,2,6,9],F_ESC=[0,2,6,10,14,18,23,27,31,34,37,40,43,47,51,55,60,74];
  const still=()=>{const o=[];draw(escapeAt(73)).forEach((r,y)=>r.forEach((c,x)=>{if(c&&x>(y<138?205:213))o.push(x,y,c)}));return o};let kept=null;

  // ---- small things the effects throw about, drawn once and kept: balls of snow, stones, and whole trees, in eight turns
  const KEEP={},keep=(id,f)=>KEEP[id]||(KEEP[id]=f());
  const stamp=(f,rot=0,edge=1)=>{const M=new Map(),S={open:()=>S,put:(x,y,c)=>{if(c)M.set(Math.round(x)+64+(Math.round(y)+64)*128,c);return S},shut:()=>S,part:o=>{o.forEach(q=>S.put(...q));return S}};f(S);let N=M;
    if(rot){N=new Map();const c=cos(rot),s=sin(rot);for(let y=-26;y<=26;y++)for(let x=-26;x<=26;x++){const q=M.get(Math.round(x*c+y*s)+64+(Math.round(-x*s+y*c)+64)*128);if(q)N.set(x+64+(y+64)*128,q)}}
    const o=[];if(edge)for(const[k,c]of N)for(const d of[-1,1,128,-128])if(!N.has(k+d))o.push((k+d)%128-64,Math.floor((k+d)/128)-64,pxEdge(c));for(const[k,c]of N)o.push(k%128-64,Math.floor(k/128)-64,c);return o};
  const ball=r=>keep('b'+r,()=>stamp(S=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=(x*x+y*y)/(r*r+.6);if(d>1)continue;const l=lit(x/r,y/r,Math.sqrt(1-Math.min(1,d)));S.put(x,y,l>.72?'#ffffff':l>.34?'#eef0fc':l>-.08?'#c6cdf0':'#98a2dc')}},0,0));
  const stone=(n,r,q)=>keep('s'+n+'_'+r+'_'+(q&7),()=>stamp(S=>rock(S,0,0,r,r*.92,(q&7)*45,20+n,{snow:.4})));
  const tree=(h,q)=>keep('t'+h+'_'+(q&7),()=>stamp(S=>pine(S,0,h/2,h),(q&7)*Math.PI/4));

  const R=RAIDS.titan={draw,weak:[236,93],gone:82,shake:{arrive:43,slide:24,blizzard:22},hits:{slide:32,blizzard:30},moves:{arrive:film(F_ARR,66,arriveAt),idle:film(F_IDLE,IDLE,idleAt),slide:film(F_SLIDE,68,slideAt),blizzard:film(F_BLIZ,72,blizzardAt),hurt:film(F_HURT,12,hurtAt),escape:film(F_ESC,78,escapeAt)},land,
    fx(p,mv,k,T){
      const{star,glint}=T,on=y=>(a,b,c)=>p(a,b+y-94,c),puff=(k,x,y,r,c,n)=>T.puff(on(y),k,x,94,r,c,n),low=(k,x,y,n,c,o)=>T.bits(on(y+4),k,x,90,n,c,o),ring=(k,x,y,a,b,c,l)=>T.ring(p,k,x,y,a,b,c,.24,l||10);
      const l=R.moves[mv],j=RaidStage.at(l,k),P={...REST,...l[j<0?l.length-1:j][0]},A=spots(P),L=RaidStage.len(l),SN=FX_C.snow;
      // a kept thing at x,y; hole: how much of it has broken away; floor: nothing is drawn below this row, so it can sink into the snow
      const put=(o,x,y,hole=0,floor=999)=>{x=Math.round(x);y=Math.round(y);for(let i=0;i<o.length;i+=3)if(y+o[i+1]<floor&&(!hole||fxRand((o[i]>>1)*7+(o[i+1]>>1)*31,5)>hole))p(x+o[i],y+o[i+1],o[i+2])};
      const m=[A.head[0]+P.hx-9,A.head[1]+P.hy+10+P.mouth*6];
      // birds: they go round the peak, and behind it
      const bird=(x,y,f,c='#fff6e8',t='#2c2450')=>{const w=[[-1,-2,-3],[-1,-1,0],[0,1,2],[0,0,-1]][f&3];x=Math.round(x);y=Math.round(y);for(const e of[-1,1]){p(x+e,y,c);p(x+e*2,y+w[0],c);p(x+e*3,y+w[1],c);p(x+e*4,y+w[2],t)}p(x,y,c);p(x,y+1,'#e0c8e0')},
        perch=(x,y,flip,hop)=>{const d=flip?-1:1;x=Math.round(x);y=Math.round(y)-(hop?2:0);for(const[a,b,c]of[[0,-1,'#4a3a78'],[1,-1,'#4a3a78'],[-1,-1,'#4a3a78'],[-2,-2,'#4a3a78'],[0,-2,'#4a3a78'],[1,-2,'#ff9a5c'],[1,-3,'#5a4a8c'],[2,-3,'#ffffff'],[2,-2,'#ff9a5c'],[3,-3,'#ffc04a'],[1,-4,'#4a3a78'],[2,-4,'#4a3a78'],[0,0,'#ff9a5c'],[1,0,'#ffd0a0']])p(x+a*d,y+b,c)},
        robin=(x,y,hop)=>{x=Math.round(x)-3;y=Math.round(y)-7-(hop?2:0);['..kkk...','.kbbbk..','.kbbwkyy','kbboook.','kbbooook','.kbcook.','..kkkk..','..y..y..'].forEach((r,b)=>[...r].forEach((q,a)=>{if(q!=='.')p(x+a,y+b,{k:'#2c2450',b:'#6a5ab0',w:'#ffffff',y:'#ffc84a',o:'#ff8a4a',c:'#ffe0b8'}[q])}))},
        round=(n,wide=1,up=0)=>{for(let i=0;i<n;i++){const a=(k/L+i*.31)*TAU,x=A.hump[0]+cos(a)*(44+i*5)*wide,y=A.hump[1]-54+i*4+sin(a)*9-up*(1+i*.3);if(sin(a)<0&&Math.abs(x-A.hump[0]-3)<(y-A.hump[1]+70)*.55)continue;bird(x,y,(k>>1)+i)}};
      // the lamp of the shrine lies on the air round it
      const lamp=(x,y,on)=>{if(!on)return;const w=(k>>3)%2;for(const[a,b]of w?[[-3,0],[0,-4],[0,3],[-2,-2],[-2,2]]:[[-4,0],[-3,-2],[-3,2],[0,-4]])p(x+a,y+b,'#ffc466')};
      // a clump of snow lets go, falls and bursts
      const clump=(u,x,y,r,to,v=0)=>{if(u<0)return;const d=u*u*.42,t=Math.sqrt((to-y)/.42);if(y+d<to){put(ball(r),x+v*u,y+d);for(let i=1;i<5;i++)p(x+v*u+(fxRand(i,r)-.5)*r*2,y+d-r-i*2.4,i%2?'#ffffff':'#c6cdf0')}else puff(Math.floor(u-t),x+v*t,to,r*1.8,SN,r+x)};
      if(mv==='idle'||mv==='hurt'||mv==='slide'||mv==='blizzard')lamp(Math.round(A.h2[0]+4)-13,Math.round(A.h2[1]-28)-3,P.lamp);

      if(mv==='idle'){round(3);
        // the small bird that sits down on its fist, and the sigh that blows it off again
        const fx_=P.wx-6,fy=P.wy-20;if(k>=8&&k<21){const u=(k-8)/13,x=mx(40,fx_,u),y=mx(14,fy-1,u*u)-sin(u*3.1)*6;bird(x,y,k>>(u>.7?0:1),'#7a62b0','#ff9a5c')}else if(k>=21&&k<49)robin(fx_+(k>32?2:0),fy+(k>32?1:0),k===31||k===32||k===41||k===45);else if(k>=49&&k<66){const u=k-49;bird(fx_-3-u*6.5,fy-u*2.2-sin(u*.9)*4,k,'#7a62b0','#ff9a5c');if(u<5)for(let i=0;i<4;i++)p(fx_-u*3+i*3,fy-u*2+(i%2)*3,'#fff0d8')}
        for(let i=0;i<4;i++)puff(k-51-i*2,m[0]-10-i*9,m[1]+7+i*4,5+i*.8,SN,i+3);
        clump(k-3,A.h2[0]+20,A.h2[1]-26,3,148);clump(k-5,A.h2[0]+15,A.h2[1]-25,4,149);clump(k-56,A.head[0]-20,A.head[1],3,110);clump(k-34,A.shoulder[0]-16,A.shoulder[1]-2,2,113);
        glint(p,k-28,A.core[0]-4,A.core[1]-5,5)}

      if(mv==='arrive'){
        lamp(Math.round(A.h2[0]+4)-13,Math.round(A.h2[1]-28)-3,1);
        if(k<11){perch(A.hump[0]+4,A.hump[1]-70,0,k===6);perch(A.h2[0]+6,A.h2[1]-41,1,k===8);perch(A.shoulder[0]-3,A.shoulder[1]-27,0,0)}else if(k<30)[[270,52],[303,86],[236,92]].forEach(([x,y],i)=>{const u=k-11;bird(x+(i-1)*u*4+u,y-u*(3+i*.5),k+i)});else round(3,1+(66-k)/40,(66-k)*.8);
        // the ground trembles, and stones begin to roll
        for(let i=0;i<7;i++)puff(k-9-i*1.6,212+i*16,148,5+i%3*2,SN,i);clump(k-10,A.hump[0]-12,A.hump[1]-40,3,148,-1.2);clump(k-12,A.hump[0]+16,A.hump[1]-44,4,149,1.2);clump(k-13,A.head[0]-12,A.head[1]-10,3,146,-.6);
        if(k>=14&&k<19)for(const e of[0,1])star(p,k-14,A.head[0]-14+e*13,A.head[1]-1,8,FX_C.gold);
        // it gets up, and the snow comes down off it in curtains
        for(let i=0;i<9;i++){puff(k-22-(i*7%5)*1.3,206+i*13,149,11+i%3*3,SN,i+20);puff(k-34-(i*3%5),210+i*13,149,8,SN,i+40)}
        if(k>=24&&k<50)for(let i=0;i<46;i++){const u=(k-24-fxRand(i,3)*15);if(u<0)continue;const x=200+fxRand(i,5)*116,y=mx(128,62,cl((k-24)/14))+fxRand(i,4)*30+u*u*.32;if(y<149){p(x,y,'#ffffff');p(x,y-1,'#eef0fc');if(i%3===0){p(x+1,y,'#c6cdf0');p(x+1,y-1,'#ffffff');p(x,y-3,'#dfe4fa')}}}
        for(let i=0;i<7;i++){const u=k-24-i*1.5;if(u>=0&&u<9){const v=u/9;put(stone(i%4,3+i%3,Math.floor(u)+i),mx(212+i*9,mx(A.shoulder[0],P.wx,i/6),v),mx(150,mx(A.shoulder[1],P.wy,i/6),v)-sin(v*3.1)*18)}}
        ring(k-39,A.core[0],A.core[1],10,70,C.ember,9);star(p,k-39,A.core[0],A.core[1],30,FX_C.gold);
        ring(k-43,250,150,20,110,C.snow,10);for(let i=0;i<8;i++)puff(k-43-i%2,206+i*14,150,12,SN,i+60);
        // and shakes itself like a wet dog
        if(k>=46&&k<62)for(let i=0;i<54;i++){const u=k-46-fxRand(i,1)*8;if(u<0||u>9)continue;const a=-2.9+fxRand(i,2)*2.7,v=5+fxRand(i,6)*5,x=A.hump[0]-26+cos(a)*(26+v*u*1.3),y=66+sin(a)*(26+v*u*.8)+u*u*.5;if(i%5===0)put(ball(2+i%2),x,y);else{p(x,y,'#ffffff');p(x+1,y,'#dfe4fa');p(x-cos(a)*2,y-sin(a)*2,'#c6cdf0')}}}

      if(mv==='slide'){round(3,1+sin(k/L*3.1)*1.1,sin(k/L*3.1)*16);
        // stones leave the ground and fly up to join the fist; light runs along the arm after them
        for(let i=0;i<10;i++){const u=(k-6-i*1.1)/7;if(u<0||u>1)continue;const x=mx(204+(i*37%60),P.wx+4,u),y=mx(152,P.wy+4,u)-sin(u*3.1)*(12+i%3*8);put(stone(i%4,3+i%4,Math.floor(u*8)+i),x,y);for(let d=1;d<5;d++)p(x+d*2.5*(1-u),y+d*4,d%2?C.ember[3]:C.ember[2]);if(u>.86)star(p,1,P.wx+4,P.wy+4,7,FX_C.gold)}
        if(k>=9&&k<22){const S0=[A.arm,[P.ex,P.ey],[P.wx,P.wy]];for(let i=0;i<5;i++){const u=((k-9)/6+i*.21)%1*2,a=S0[Math.floor(u)],b=S0[Math.floor(u)+1],v=u%1,x=mx(a[0],b[0],v),y=mx(a[1],b[1],v);for(const[q,w]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])p(x+q,y+w,q||w?C.ember[2]:'#ffffff')}}
        if(k>=12&&k<22)for(let i=0;i<8;i++){const u=(k*3+i*9)%30;p(P.wx-16+i*4.6,P.wy+18+u,'#ffffff');p(P.wx-16+i*4.6,P.wy+16+u,'#c6cdf0')}
        // down it comes
        if(k>=21&&k<25)for(let i=0;i<9;i++){const x=P.wx-20+i*6,y=P.wy-22-i%3*6;for(let d=0;d<18;d++)p(x-d*.35,y-d*1.5,d<8?'#ffffff':'#ffd9b0')}
        const o=front(l[j<0?l.length-1:j][0]);
        // the mountainside after it: a wall of snow with stones and whole trees in it, from the fist to the far end of the class
        const u=k-24;ring(u,190,152,16,96,C.snow,9);star(p,u,186,144,38,FX_C.gold);
        for(let i=0;i<4;i++)puff(u-i*.7,172+i*12,153,12+i%2*4,SN,i+5);
        if(u>=0&&u<30){const head=190-u*10.8,big=Math.min(1,.5+u*.17)*(u>19?Math.max(0,1-(u-19)/11):1),H_=b=>b<0?0:b<16?82*Math.pow(b/16,.55):b<44?82-(b-16)*.5:Math.max(0,68*Math.pow(1-(b-44)/170,1.6)),top=x=>{const b=x-head,h=H_(b)*big*Math.pow(cl((217-x)/30),.6);return h<2?999:194-h+sin(x*.21+u*.4)*2.6+sin(x*.47-u)*1.6};
          for(let x=Math.max(0,Math.floor(head));x<214;x++){const t=top(x),b=x-head;for(let y=Math.round(t);y<=194;y++){const d=y-t,n=sin(b*.23+y*.1)*3+sin(y*.33-b*.11+u*.5)*3;p(x,y,d<2?'#ffffff':d<7+n?'#f1f2fd':d<20+n*2?'#d9def6':d<42+n*2?'#c2c9ef':'#a9b1e4')}}
          const q=[];for(let i=0;i<46;i++){const b=Math.pow(fxRand(i,31),1.5)*170-(i%6===0?6:0),x=head+b,t=i%6===0?194-82*big*(.8+.24*fxRand(i,32)):top(x);if(t>190||x<-14||x>214)continue;const v=i%6===0?0:Math.pow(((fxRand(i,33)+u*.05)%1),1.3);q.push([t+v*(190-t)+sin(u*1.3+i)*1.5,x,Math.max(2,Math.round((5+fxRand(i,34)*8)*(b<60?1:.7)*(.45+big*.55))),i])}
          q.sort((a,b)=>a[0]-b[0]);
          for(const[y,x,r,i]of q){put(ball(r),x,y,0,197);if(i%4===1&&big>.35)put(stone(i%4,4+i%5,-u+i),x-r*.5,y-r*.5,0,197);if(i%5===2&&big>.3)put(tree(16+i%3*3,-Math.floor(u*.7)+i),x,Math.min(y,top(x)+6)-r-1,0,197)}
          // the lip, throwing snow ahead of it
          for(let i=0;i<40&&big>.4;i++){const v=(u*1.9+i*5)%13,x=head+8+fxRand(i,8)*26-v*3.8,y=194-84*big+fxRand(i,9)*46-v*1.8+v*v*.34;put(ball(1+i%3),x,y)}}
        for(let i=0;i<o.length;i+=3)p(o[i],o[i+1],o[i+2]);
        low(u,188,150,26,C.rock,{sp:4.4,up:3.6,seed:4,life:16});
        // what it leaves behind: drifts, and trees standing on their heads
        if(k>=40&&k<66){const d=Math.max(0,k-54)*2;[[16,190,6],[34,195,8],[62,193,7],[88,196,9],[118,193,6],[140,196,8],[172,193,7],[196,195,6]].forEach(([x,y,r],i)=>{if(k>40+i%3)put(ball(r),x,y+d*.7,0,197)});[[48,186,4],[104,187,3],[156,187,5]].forEach(([x,y,q],i)=>put(tree(18,q),x,y+d+(k<43+i?-6:0),0,195))}
        if(k>=49&&k<58)for(let i=0;i<3;i++)puff(k-50-i*2,P.wx-8+i*8,P.wy+14,5,SN,i)}

      if(mv==='blizzard'){round(3,1+sin(k/L*3.1),sin(k/L*3.1)*14);
        // it breathes in, and everything that is not tied down goes with it
        if(k>=3&&k<20)for(let i=0;i<12;i++){const y0=4+i*17,x0=-8-(i%3)*10,cx=104,cy=mx(y0,m[1],.3);for(let a=0;a<250;a++){const u=a/250,w=(((u*2.3-k*.16+i*.37)%1)+1)%1;if(w>.5||u<1-(k-2)/6)continue;const v=1-u,x=v*v*x0+2*v*u*cx+u*u*(m[0]-2),y=v*v*y0+2*v*u*cy+u*u*m[1],t=(1-u)*2.6*sin(Math.PI*w/.5);for(let b=Math.round(-t);b<=t;b++)p(x,y+b,b<0||t<1?'#ffffff':b<1?'#e4f0ff':'#a9cdf4')}}
        for(let i=0;i<6;i++){const u=(k-4-i*2.1)/8;if(u<0||u>=1)continue;const v=u*u,x=mx(-14+i*6,m[0],v),y=mx([176,60,150,26,186,110][i],m[1],Math.pow(v,.8))-sin(u*3.1)*10;put(i===3?stone(1,7,k):tree(u<.6?21:u<.86?14:8,k+i),x,y)}
        for(let i=0;i<30;i++){const u=((k*.09+fxRand(i,1))%1);if(k<3||k>19)continue;const v=u*u;put(ball(1+i%2),mx(fxRand(i,2)*170,m[0],v),mx(100+fxRand(i,3)*96,m[1],Math.pow(v,.7)))}
        if(k>=6&&k<20&&k%4===3)star(p,1,m[0],m[1],9,C.ice);
        // and then it blows
        if(k>=22&&k<46){const far=m[0]+12,reach=(k-21)*34,tail=k>40?(k-40)*42:0;
          // the wind drops from its mouth, meets the snowfield and runs along it: every flake follows one of these lines
          const wx=u=>m[0]-u*(m[0]+14),wy=(u,e,q)=>m[1]+(e-m[1])*(1-Math.pow(1-u,q)),r1=(k-21)*.17,r0=k>39?(k-39)*.16:-1;
          for(let x=Math.min(319,Math.round(m[0]));x>=0;x--){const u=(m[0]-x)/(m[0]+14),t=wy(u,38,1.5)-u*4,b=wy(u,199,7)+3;if(u>r1||u<r0-.1)continue;for(let y=Math.floor(t);y<b;y++){const n=fxRand(Math.floor((x+k*11+fxRand(y>>1,3)*40)/15),(y>>1)+500);if(u>r1-fxRand(y>>2,7)*.18||u<r0+fxRand(y>>2,8)*.12)continue;const edge=Math.min(y-t,b-y)/(6+u*10);if(n<.4+.35*u-Math.min(.0,edge)||edge<n-.55)continue;if(n<.72&&(x+y)%2)continue;p(x,y,n>.93?'#8fbdf0':n>.86?'#cfe6fd':'#ffffff')}}
          // billows of snow, and long streaks of it
          for(let i=0;i<26;i++){const u=((k*.105+fxRand(i,41))%1);if(u>r1||u<r0)continue;const q=2+fxRand(i,43)*5,e=60+fxRand(i,42)*132;put(ball(Math.max(2,Math.round((3+fxRand(i,44)*8)*Math.min(1,.3+u*1.6)))),wx(u),wy(u,e,q)+sin(k*.9+i)*2)}
          for(let i=0;i<54;i++){const a=((k*(.1+fxRand(i,14)*.05)+fxRand(i,11))%1)*1.25-.12,q=1.4+fxRand(i,13)*5.6,e=36+fxRand(i,12)*160,L=.1+fxRand(i,15)*.16,th=1+fxRand(i,16)*1.7;for(let d=0;d<44;d++){const v=d/44,u=a+v*L;if(u<.02||u>1.02||u>r1||u<r0)continue;const t=th*sin(Math.PI*v)*(.5+u);const x=wx(u),y=wy(u,e,q);for(let g=Math.round(-t);g<=t;g++){p(x,y+g,g<0||t<1?'#ffffff':g<1?'#e6f3ff':'#86b6ee');p(x-1,y+g,g<0||t<1?'#ffffff':g<1?'#e6f3ff':'#86b6ee')}}}
          // it throws the snow up where it first strikes the ground
          if(k>24&&k<43)for(let i=0;i<14;i++){const v=(k*1.3+i*3)%9;put(ball(Math.max(1,6-(v>>1))),200-i*7-v*4,190-v*(2+i%4)+v*v*.25,0,197)}
          for(let i=0;i<8;i++){const u=((k-22-i*2.6)/9);if(u<0||u>=1.05)continue;const ey=[150,86,178,120,64,164,104,186][i];put(i%4===2?stone(i%3,8,k+i):tree(u<.2?10:u<.45?15:21,-k+i),wx(u*1.04),wy(Math.min(1,u),ey,2.6)+sin(u*9+i)*5)}
          for(let i=0;i<34;i++){const u=((k*.075+fxRand(i,4))%1),d=u*far;if(d<reach&&d>tail)put(ball(1+(i+(u>.5?1:0))%3),m[0]-d,mx(m[1],44+fxRand(i,5)*158,Math.pow(u,.9)))}
          if(k<27)star(p,k-22,m[0]-3,m[1],22,C.ice)}
        // the trees that came down again, the right way up this time; the one that went down the wrong way comes out last
        if(k>=40&&k<71){const d=Math.max(0,k-60)*2.2;[[14,192,6],[40,196,8],[74,194,7],[112,196,9],[146,194,6],[180,196,8]].forEach(([x,y,r],i)=>{if(k>41+i%4)put(ball(r),x,y+d*.7,0,197)});[[28,184,18],[92,185,15],[132,184,21]].forEach(([x,y,h],i)=>{const u=k-40-i*2;if(u>=0)put(tree(h,u<4?u+4:0),x,Math.min(y,y-60+u*u*3.6)+d,0,195);puff(u-4,x,192,6,SN,i)})}
        for(let i=0;i<4;i++)puff(k-45-i*2,m[0]-8-i*8,m[1]+6+i*3,5,SN,i+3);
        if(k>=60&&k<71){const u=k-60,x=m[0]-3-u*5.4,y=m[1]-u*4+u*u*1.9;if(y<186)put(tree(8,-u),x,y);else{put(tree(8,0),148,187+Math.max(0,k-68)*3,0,193)}if(u<4)for(let i=0;i<8;i++)p(m[0]-4-u*4-i*1.5,m[1]+(i-4)*(1+u*.5),'#ffffff')}}

      if(mv==='hurt'){round(3,1.2,4);const[x,y]=A.core;ring(k,x,y,10,46,C.ember,8);for(let i=0;i<16;i++){const a=i*.39+.2,d=14+k*(4+fxRand(i,2)*3);if(k<9){p(x+cos(a)*d,y+sin(a)*d*.8,'#ffffff');p(x+cos(a)*(d-2),y+sin(a)*(d-2)*.8,C.ember[2]);if(i%4===0)put(stone(i%3,3,k+i),x+cos(a)*d*1.2,y+sin(a)*d+k*k*.4)}}for(let i=0;i<4;i++)clump(k-i,[214,250,290,184][i],[34,30,60,52][i],3+i%2,150,(i-1)*1.1)}

      if(mv==='escape'){
        if(k<74)lamp(Math.round(A.h2[0]+4)-13,Math.round(A.h2[1]-28)-3,1);
        if(k<10)for(let i=0;i<5;i++)clump(k-i,[214,250,290,184,232][i],[34,30,60,52,40][i],3+i%2,150,(i-1)*1.1);
        ring(k,A.core[0],A.core[1],10,60,C.ember,9);
        // the birds wait in the air until it has settled, and then come down and sit on it
        const to=[[A.hump[0]+4,A.hump[1]-70],[A.h2[0]+6,A.h2[1]-41],[A.shoulder[0]-3,A.shoulder[1]-27]];
        to.forEach(([x,y],i)=>{const t=56+i*5;if(k<t){const u=cl((k-t+14)/14),a=(k/72+i*.31)*TAU,X=A.hump[0]+cos(a)*(50+i*6),Y=Math.max(6,A.hump[1]-60+i*4+sin(a)*9-20*cl(k/20));bird(mx(X,x,u*u),mx(Y,y-3,u*u),k+i)}});
        for(let i=0;i<5;i++)puff(k-29-i*2,m[0]-10-i*9,m[1]+8+i*4,7,SN,i+3);
        for(let i=0;i<9;i++){puff(k-38-i%3,208+i*13,149,12+i%3*3,SN,i+20);puff(k-51-(i*2%5),212+i*12,150,8,SN,i+40)}
        for(let i=0;i<6;i++)clump(k-41-i*1.7,[230,262,292,246,276,304][i],[70,64,90,80,74,96][i],3+i%3,150);
        if(k>=74){kept=kept||still();for(let i=0;i<kept.length;i+=3)p(kept[i],kept[i+1],kept[i+2]);const a=spots(REST_END);lamp(Math.round(a.h2[0]+4)-13,Math.round(a.h2[1]-28)-3,1);perch(a.hump[0]+4,a.hump[1]-70,0,k%31===0);perch(a.h2[0]+6,a.h2[1]-41,1,k%23===0);perch(a.shoulder[0]-3,a.shoulder[1]-27,k%40<20,0);const u=(k-74)%44;for(let i=0;i<3;i++)puff(u-i*3,212-i*3,138-i*6,3+i,SN,i)}
        else to.forEach(([x,y],i)=>{if(k>=56+i*5)perch(x,y,i===1,k===58+i*5)})}
    }};
  const REST_END={...REST,...escapeAt(73)};
}
