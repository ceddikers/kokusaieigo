'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Present mimic: a parcel nobody ordered. The two loops of its bow are its eyes, the ends of the ribbon are its arms
// and legs, and it dangles its own label, "FOR YOU", like an anglerfish. When anyone looks round it is only a present.
{
  const W0=132,H0=100,X0=68,G0=94,sheet=()=>pxSheet(W0,H0);
  const lay=(S,D,a,px,py,sep,k=1,tx=px,ty=py)=>{let x0=999,x1=0,y0=999,y1=0;D.g.forEach((r,y)=>r.forEach((c,x)=>{if(c){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}));if(x1<x0)return;const o=[];
    const q=a*Math.PI/180,c=Math.cos(q),s=Math.sin(q),X=[],Y=[];for(const[u,v]of[[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){X.push(tx+((u-px)*c-(v-py)*s)*k);Y.push(ty+((u-px)*s+(v-py)*c)*k)}
    for(let y=Math.max(0,Math.floor(Math.min(...Y)));y<=Math.min(S.H-1,Math.max(...Y)+1);y++)for(let x=Math.max(0,Math.floor(Math.min(...X)));x<=Math.min(S.W-1,Math.max(...X)+1);x++){const u=Math.round(px+((x-tx)*c+(y-ty)*s)/k),v=Math.round(py+(-(x-tx)*s+(y-ty)*c)/k),q=D.g[v]&&D.g[v][u];if(q)o.push([x,y,q])}S.part(o,sep)};
  const curve=(P,step)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/step));for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);return o};
  // three parcels, one inside the other: [paper, ribbon, dots, back of the paper]
  const PAPER=[
    {p:['#1f4f9e','#3b86d8','#6fb8f2','#b4e2ff'],r:['#8c1446','#dc3470','#ff7aa6','#ffc2d6'],dot:'#ffffff',dot2:'#cfe6ff'},
    {p:['#a35a16','#eaa22e','#ffd25e','#fff0b0'],r:['#5a2a86','#8f4fc8','#bf8cf0','#e6ccff'],dot:'#e0503a',dot2:'#c23a34'},
    {p:['#1d6a52','#38aa78','#7ae0a4','#ccffdc'],r:['#a8431c','#f0702c','#ffa65a','#ffdcae'],dot:'#ffffff',dot2:'#d6ffe6'}];
  const CARD=['#7a4a2c','#a8703e','#d09a5e','#ecc692'],TOOTH=['#c9c2dc','#f4f0ff','#ffffff'],IN='#3a0f34',BACK=['#c8bfe0','#ece6f8','#ffffff'];
  // the paper's own pattern, so it stays on the paper wherever the paper goes
  const print=(C,i,j,t)=>{const a=((i%10)+10)%10,b=((j%8)+8)%8,odd=Math.floor(j/8)%2?5:0,u=(a+odd)%10;return b===3&&(u===2||u===4)||u===3&&(b===2||b===4)||b===3&&u===3?(t<1?C.dot2:C.dot):b===7&&u===8?C.p[Math.min(3,t+1)]:C.p[t]};
  // a flat ribbon along some points, turning over as it goes, with a swallow-tail end
  function ribbon(T,P,w,r,sep=1,twist=0,fork=1){const l=curve(P,.8),o=[],n=l.length;for(let i=0;i<n;i++){const a=l[Math.max(0,i-1)],b=l[Math.min(n-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L,u=i/n,t=Math.sin(u*7+twist),h=w/2*(.55+.45*Math.abs(Math.sin(u*3.5+twist*.5+.6)));
      for(let d=-h;d<=h;d+=.7){if(fork&&i>n-4&&Math.abs(d)<(i-n+4)*.7)continue;o.push([l[i][0]+nx*d,l[i][1]+ny*d,r[t>.35?(d<0?3:2):t>-.4?2:d<0?1:0]])}}T.part(o,sep)}
  const LABEL=['wwwwwwwwwwwww','wkkk.kk.kk..w','wk..k.k.k.k.w','wkk.k.k.kk..w','wk..k.k.k.k.w','wk...k..k.k.w','w...........w','wk.k.k..k.k.w','wk.k.k.k.k.kw','w.k.k.k.k.k.w'];
  const TAG=['.wwwwwwwwwwwwww','wwkkkwkkkwkkwww','wwkwwwkwkwkwkww','wwkkwwkwkwkkwww','wwkwwwkwkwkwkww','wwkwwwkkkwkwkww','wwwwwwwwwwwwwww','wwkwkwkkkwkwkww','wwkwkwkwkwkwkww','wwwkwwkwkwkwkww','wwwkwwkkkwkkkww','.wwwwwwwwwwwwwd'];
  // one parcel. w,h: its box; b: how big the bow is; up: how high it stands on its ribbon legs; jaw: how far the lid is open
  function gift(T,cx,gy,o){const{size=0,w=34,h=24,b=1,up=0,jaw=0,eyes='open',look=-1,droop=0,feet=[0,0],armL=null,armR=null,sq=0,tongue=0,teeth=1,torn=0,rib=1,tag=0,lean=0,swing=0,puffed=0}=o,C=PAPER[size],r=C.r;
    const H=h-sq,hw=(w+sq*.7)/2,bot=gy-up,top=bot-H,k=w/34,px=cx+lean;
    // legs: two ribbon ends, springy
    if(up>1)for(const s of[1,-1]){const fx=cx+s*hw*.5+feet[s<0?0:1],a=[px+s*hw*.45,bot-1],lift=feet[s<0?0:1]?1:0;ribbon(T,[a,[a[0]+3*k+(fx-a[0])*.3,bot+up*.35],[fx-1*k,bot+up*.7],[fx+1,gy-1.5-lift],[fx-6*k,gy-1-lift]],5.4*k,r,1,s,1)}
    const arm=(s,kind)=>{if(!kind)return null;const a=[px+s*(hw-1),top+H*.42],q={tag:[[s*8,3],[s*14,-7],[s*19,-15]],hip:[[s*8,-1],[s*9,7],[s*1,9]],up:[[s*8,-2],[s*9,-12],[s*13,-21]],out:[[s*8,3],[s*15,0],[s*21,-6]],grab:[[-10,-7],[-22,-9],[-31,-3]],down:[[s*6,4],[s*7,10],[s*11,15]],pat:[[s*7,-6],[s*4,-14],[-s*5,-15]],drum:[[s*8,1],[s*11,8],[s*6,H*.5+up-2]]}[kind].map(([i,j])=>[a[0]+i*k,a[1]+j*k]);
      ribbon(T,[a,...q],5*k,r,1,s+swing*.2,kind!=='tag');return q[q.length-1]};
    arm(1,armR);
    // inside of the mouth, seen when the lid tips back from its right-hand edge
    const lid=pxSheet(T.W,T.H),lh=Math.round(7*k),lw=hw+2*k,pv=[px+hw,top];
    if(jaw>0){const l=[],a=jaw*Math.PI/180;for(let y=0;y<=hw*2*Math.sin(a)+2;y++)for(let x=0;x<=hw*2;x++){const f=Math.atan2(y,x)*180/Math.PI;if(f<=jaw&&Math.hypot(x,y)<=hw*2)l.push([pv[0]-x,pv[1]-y+1,x<5*k?'#260a26':IN])}T.part(l,0);
      if(tongue)ribbon(T,[[px+hw*.4,top],[px-hw*.3,top-3*k-jaw*.08],[px-hw*.9,top-1],[px-hw-6*k,top+5*k+Math.sin(swing)*2],[px-hw-3*k,top+9*k]],5.6*k,['#a8641c','#eaa42e','#ffd25e','#fff0b0'],1,swing,1)}
    // the box: paper, a ribbon down the middle and one round it
    const fr=[],mid=Math.round(px-1),rw=Math.max(1,Math.round(3*k)),bulge=puffed*3;for(let j=0;j<H;j++){const y=top+j,hb=hw+Math.sin(j/H*3.14)*bulge;for(let i=-Math.round(hb);i<=Math.round(hb);i++){const u=(i+hb)/(2*hb),t=u<.16?3:u<.62?2:u<.88?1:0,x=Math.round(px)+i;let c=print(C,i+40,j+40,t);
        if(j<1)c=C.p[Math.min(3,t+1)];if(j>H-2)c=C.p[Math.max(0,t-1)];if(torn&&Math.hypot((i-hw*.45)*.9,j-H*.42)<4.4+((i*5+j*3)%3))c=Math.hypot((i-hw*.45)*.9,j-H*.42)<3.2?CARD[(i+j)%5?2:1]:BACK[1];
        if(rib>0){const v=x-mid;if(Math.abs(v)<=rw&&j>=H*(1-rib))c=r[v<-rw+1?3:v<rw?2:0];else if(rib>=1&&Math.abs(j-Math.round(H*.55))<=rw-1)c=r[j<H*.55-1*k?3:j>H*.55+1*k?0:t>1?2:1]}fr.push([x,y,c])}}T.part(fr,1);
    if(rib>=1)T.blob([[mid,top+Math.round(H*.55),2.6*k,2.4*k,r]],1);
    const zig=(TT,x0,x1,y,dir)=>{const l=[],n=Math.max(3,Math.round(5*k));for(let x=x0;x<=x1;x++){const q=((x-x0)%n)/n,d=Math.round((1-Math.abs(q*2-1))*4.6*k);for(let j=0;j<=d;j++)l.push([x,y+dir*j,j===d?TOOTH[0]:TOOTH[q<.5?2:1]])}TT.part(l,1)};
    if(jaw>3&&teeth)zig(T,Math.round(px-hw+1),Math.round(px+hw-6*k),top-1,-1);
    // the lid, with the bow on it. Drawn shut, then tipped
    {const x0=Math.round(px-lw),x1=Math.round(px+lw),l=[];if(jaw>3&&teeth)zig(lid,Math.round(px-hw+1+2*k),Math.round(px+hw-6*k),top+1,1);
      for(let j=0;j<lh;j++)for(let x=x0;x<=x1;x++){const u=(x-x0)/(x1-x0),t=u<.16?3:u<.62?2:u<.88?1:0;let c=print(C,x-Math.round(px)+45,j+42,t);if(j===0)c=C.p[3];if(j===lh-1)c=C.p[0];const v=x-mid;if(rib>0&&Math.abs(v)<=rw)c=r[v<-rw+1?3:v<rw?2:0];l.push([x,top-lh+j,c])}lid.part(l,1);
      if(b>0){const by=top-lh-1,q=b*k;
        for(const s of[1,-1]){const d=droop+(s>0?swing*.6:-swing*.6),cx2=mid+s*9.4*q,cy=by-6.4*q+d,L=pxSheet(T.W,T.H);
          // tails of the bow
          ribbon(lid,[[mid+s*2,by-1],[mid+s*7*q,by+1*q],[mid+s*11*q,by+3*q+Math.max(0,d)*.3]],4*q,r,1,s,1);
          L.blob([[cx2,cy,8.4*q,6.8*q,r],[mid+s*4*q,by-2.6*q,4.6*q,3.4*q,r]],1);
          const ex=cx2+s*.4*q,E=eyes==='peek'?(s<0?'sly':'shut'):eyes,er=E==='shut'?0:5.2*q;
          if(er){const e=pxSheet(T.W,T.H),l2=[],wd=E==='wide'||E==='mad'?1.12:1,lk=look*2.1*q;for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){const dd=Math.hypot(x/(er*wd),y/(er*.94*wd));if(dd>1)continue;let c=dd>.86?'#5a1038':x+y>3.4*q?'#d6d2ee':'#ffffff';
                const pu=Math.hypot(x-lk,y-(E==='sad'?1.4*q:0)),pr=(E==='wide'?1.5:2.5)*q;if(dd<.92&&pu<pr)c=pu<pr*.55&&x-lk<0&&y<0?'#7a8ad0':'#1c0a24';
                if(E==='sly'&&y<-1.2*q||E==='mad'&&y<-2.4*q+x*s*-.55||E==='sad'&&y<-1.6*q+x*s*.5)c=r[y<-3*q?2:1];l2.push([ex+x,cy+y,c])}L.part(l2,0);
            if(E==='hurt'){const l3=[];for(let i=-3;i<=3;i++){l3.push([ex+i*q,cy+i*q,'#1c0a24'],[ex+i*q,cy-i*q,'#1c0a24'])}L.part(l3)}}
          else{const l4=[];for(let y=-6;y<=6;y++)for(let x=-7;x<=7;x++){const d=Math.hypot((x-s*.8*q)/(5*q),(y-.5*q)/(3.2*q));if(d<1)l4.push([cx2+x,cy+y,d>.72?r[0]:y>.6*q?r[1]:'#4a0a2c'])}L.part(l4)} // shut: only a loop of ribbon
          lay(lid,L,s*d*2.2,mid,by,1)}
        lid.blob([[mid,by-2.2*q,3.2*q,3*q,r,2]],1);lid.part([[mid-1,by-3.4*q,r[3]]])}
      lay(T,lid,jaw,pv[0],pv[1],1)}
    const h1=arm(-1,armL);
    // the label on its string
    if(tag&&h1){const a=h1,sw=swing*1.2,bx=a[0]-7+sw,byy=a[1]+7,s=[];for(let i=0;i<=7;i++)s.push([a[0]+sw*i/7,a[1]+i,'#fff0c8']);T.part(s,1);const L=pxSheet(T.W,T.H);L.map(TAG,{w:'#fff6e0',k:'#a8283c',d:'#d9b88a'},bx-1,byy);L.part([[bx+6,byy,'#a8641c']]);lay(T,L,0,a[0]+sw,byy,1)}
  }
  // a loose sheet of paper given by its four corners: the pattern on one side, white on the other
  function leaf(T,q,C,wave=0,sep=1){const[a,b,c,d]=q,o=[],n=76,m=60,turn=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])<0;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,x=(a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v,y=(a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v+Math.sin(u*5+v*2+wave)*wave*.6,f=Math.cos(u*5+v*2+wave);
      o.push([x,y,turn?BACK[f>.3?2:f>-.5?1:0]:print(C,Math.round(u*46),Math.round(v*34),f>.4?3:f>-.4?2:1)])}T.part(o,sep)}
  // the box half folded: the front wall is up by f, the side flaps still lean out
  function folding(T,cx,gy,f,C,w=34,h=24,inside){const hw=w/2,H=Math.max(1.4,h*Math.min(1,f*1.15)),a=(1-f)*82*Math.PI/180,L=h*.8;
    for(const s of[-1,1])leaf(T,[[cx+s*hw,gy-1],[cx+s*(hw+Math.sin(a)*L),gy-1-Math.cos(a)*L],[cx+s*(hw+Math.sin(a)*L)-s*2,gy-Math.cos(a)*L-3],[cx+s*(hw-3),gy-3]],s<0?C:C,0,1);
    if(inside)inside();const o=[];for(let j=0;j<H;j++)for(let i=-hw;i<=hw;i++){const u=(i+hw)/w,t=u<.16?3:u<.62?2:u<.88?1:0;o.push([cx+i,gy-1-j,j>H-2?BACK[1]:print(C,i+40,40+h-j,t)])}T.part(o,1)}
  const BOX=[{w:34,h:24},{w:23,h:16},{w:14,h:10}];
  function unfold(T,X,gy,p){const n=p.size||0;folding(T,X,gy,p.f,PAPER[n],BOX[n].w,BOX[n].h,()=>p.inner.mode==='open'?unfold(T,X,gy-1,p.inner):gift(T,X+(p.inner.x||0),gy-1-(p.inner.y||0),{...BOX[p.inner.size],...p.inner}))}
  function draw(p){const S=sheet(),{mode='gift',x=0,y=0,tilt=0,hide=0}=p,X=X0+x,gy=G0-y;if(hide)return S.g;
    if(mode==='leaf')leaf(S,p.q.map(([a,b])=>[X+a,gy+b]),PAPER[0],p.wave||0);
    else if(mode==='fold')folding(S,X,gy,p.f,PAPER[0]);
    else if(mode==='open')unfold(S,X,gy,p);
    else{const D=tilt?sheet():S,q={...BOX[p.size||0],...p};gift(D,X,gy,q);if(tilt)lay(S,D,tilt,X,gy,0)}
    for(let r=G0+1;r<H0;r++)S.g[r].fill(null);return S.done()}
  // a sheet of paper on the wind: how far right, how high, its slant, how much of its face shows
  const sheetAt=(dx,cy,ang,wx,wave,wy=1)=>{const a=ang*Math.PI/180,c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[u*23*wx*c-v*17*wy*s,cy+u*23*wx*s*.8+v*17*wy*c];return{mode:'leaf',dx,wave,q:[P(-1,-1),P(1,-1),P(1,1),P(-1,1)]}};
  const FLAT={mode:'leaf',q:[[-24,-5],[22,-5],[27,-1],[-19,-1]],wave:0},ID={up:8,eyes:'open',armL:'tag',armR:'hip',tag:1},S1={size:1,eyes:'shut'},S2={size:2,eyes:'shut'};
  const one=i=>({mode:'open',f:0,inner:{...S1,...i}}),two=i=>({mode:'open',f:0,inner:{mode:'open',size:1,f:0,inner:{...S2,...i}}});
  const hop=(dx,y,o)=>({...S2,eyes:'open',look:1,up:2.6,dx,y,...o});
  const M=MONSTERS.present={draw,w:W0,h:H0,x:X0,g:G0,land:19,gone:72,moves:{
    // a sheet of wrapping paper blows in, lies there like litter, folds itself into a box and ties its own bow
    arrive:[[sheetAt(66,-66,24,1,0),2],[sheetAt(46,-58,8,.9,1.5),2],[sheetAt(30,-60,-22,.7,3),3],[sheetAt(10,-48,-34,.35,4),2],[sheetAt(-8,-36,-12,-.6,5),3],[sheetAt(-4,-26,16,-.9,6),2],[sheetAt(6,-20,30,.5,7,.7),2],[sheetAt(4,-10,8,.95,8,.4),2],[FLAT,6],
      [{mode:'leaf',q:[[-24,-10],[22,-5],[27,-1],[-19,-1]],wave:0},2],[FLAT,2],[{mode:'fold',f:.12},1],[{mode:'fold',f:.45},1],[{mode:'fold',f:.85},2],[{b:0,rib:0,sq:6},2],[{b:0,rib:.5,sq:-3},1],[{b:0,rib:1},1],[{b:.45,eyes:'shut',sq:-1},1],[{b:1.22,eyes:'shut',sq:2},2],[{eyes:'shut'},6],[{eyes:'peek',look:1},3],[{eyes:'peek',look:-1},4],[{eyes:'sly',up:3,sq:2},1],[{...ID,up:11,swing:5,sq:-2},2],[{...ID,up:7,swing:2},2]],
    idle:[[ID,4],[{...ID,swing:2,up:9},4],[{...ID,swing:3,up:9,jaw:5},4],[{...ID,swing:1},3],[{...ID,swing:-2,up:7,sq:1},4],[{...ID,swing:0,jaw:20,tongue:1,eyes:'sly'},5],[{...ID,swing:2,jaw:25,tongue:1,eyes:'sly'},5],[{...ID,swing:1,jaw:4,eyes:'sly'},3],
      [{...ID,eyes:'wide',look:1,up:10,swing:-1},1],[{...ID,armR:'out',eyes:'wide',look:1,up:11,swing:-3},5],[{...ID,eyes:'wide',look:0,up:9},1],[{up:7,eyes:'wide',look:0,armL:'drum',armR:'hip'},1],[{up:5,eyes:'wide',look:0,armL:'drum'},1],[{up:3,eyes:'shut'},1],[{eyes:'shut',b:1.05},1],[{sq:2,eyes:'shut',b:1.1},2],[{eyes:'shut'},8],[{eyes:'peek',look:1},2],[{eyes:'peek',look:-1},3],[{up:2,eyes:'sly'},1],[{up:4,eyes:'sly',armL:'drum'},1],[{up:6,eyes:'open',armL:'drum',armR:'hip'},1],[{...ID,up:8,swing:3},1]],
    attack:[[{...ID,eyes:'wide',up:11},1],[{sq:4,eyes:'shut',b:1.1},2],[{eyes:'shut'},5],[{eyes:'peek',look:-1},4],[{sq:8,eyes:'mad',jaw:7},3],[{dx:-26,y:18,sq:-5,jaw:44,eyes:'mad',armL:'grab',armR:'up',stretch:1},2],[{dx:-62,y:20,jaw:76,eyes:'mad',armL:'grab',armR:'up',tilt:-10,stretch:1},2],
      [{dx:-79,y:10,sq:7,jaw:1,eyes:'mad',tilt:-6,armR:'up',stretch:1},3],[{dx:-77,y:9,jaw:16,eyes:'sly',armR:'out',stretch:1},2],[{dx:-77,y:9,jaw:1,sq:4,eyes:'sly',armR:'out',stretch:1},2],[{dx:-77,y:9,eyes:'wide',look:1,armR:'out',stretch:1},3],
      [{dx:-34,y:24,tilt:16,sq:-3,eyes:'wide',droop:5,armL:'out',stretch:1},2],[{dx:5,sq:10,eyes:'shut',droop:5,b:.9,rib:.6},2],[{sq:-3,b:.45,eyes:'shut',rib:1},1],[{sq:1,b:1.22,eyes:'shut'},2],[{eyes:'shut'},4],[{eyes:'peek',look:-1},3],[{up:4,eyes:'sly',armL:'drum',sq:1},1],[{...ID,up:10,swing:4},1]],
    hurt:[[{dx:13,up:7,sq:-3,tilt:12,jaw:62,eyes:'hurt',armL:'up',armR:'up',droop:5,swing:4,torn:1},2],[{dx:9,up:6,tilt:7,jaw:24,eyes:'hurt',armL:'out',armR:'up',droop:4,swing:-3,torn:1},5],[{dx:4,up:6,jaw:6,eyes:'wide',armL:'down',armR:'hip',droop:2,torn:1},3],[{...ID,dx:1,up:9,eyes:'mad',swing:3},2]],
    // the ribbon comes off and the paper falls open: a smaller present. And inside that one, a smaller one
    escape:[[{dx:13,up:7,sq:-3,tilt:12,jaw:62,eyes:'hurt',armL:'up',armR:'up',droop:5,swing:4,torn:1},2],[{dx:4,up:5,tilt:-4,jaw:5,eyes:'sad',armL:'down',armR:'down',droop:5,torn:1},3],[{up:7,eyes:'wide',look:1,armL:'out',armR:'down',rib:.7,torn:1},3],[{up:6,eyes:'wide',look:-1,armL:'pat',armR:'pat',rib:.45,torn:1,swing:3},2],[{up:6,eyes:'wide',look:1,armL:'pat',armR:'pat',rib:.45,torn:1,swing:-3},2],[{up:2,sq:5,eyes:'shut',b:.6,rib:.2,torn:1},1],
      [{b:0,rib:0,sq:-3,torn:1},1],[{b:0,rib:0,sq:2,torn:1},3],[{mode:'open',f:.85,inner:S1},1],[{mode:'open',f:.4,inner:{...S1,sq:-2}},1],[one({sq:3}),2],[one({}),2],[one({eyes:'peek',look:-1}),3],[one({eyes:'open',look:-1,up:4}),3],[one({eyes:'open',look:1,up:4}),3],[one({eyes:'sad',look:-1,up:3,b:.8,rib:.5}),2],[one({eyes:'wide',look:0,up:4,b:.7,rib:.4}),2],
      [one({b:0,rib:0,sq:2}),1],[{mode:'open',f:0,inner:{mode:'open',size:1,f:.7,inner:S2}},1],[{mode:'open',f:0,inner:{mode:'open',size:1,f:.3,inner:S2}},1],[two({sq:2}),2],[two({}),2],[two({eyes:'open',look:-1,up:2.6}),4],[two({eyes:'wide',look:1,up:2.6}),3],[two({eyes:'wide',look:-1,up:2.6}),3],
      [hop(0,0,{sq:3,up:0,papers:1}),1],[hop(8,9,{papers:1}),2],[hop(16,0,{sq:2,papers:1}),2],[hop(24,9,{papers:2}),2],[hop(32,0,{sq:2,papers:3}),2],[hop(42,10,{papers:4}),2],[hop(52,0,{sq:2,papers:5}),2],[hop(62,9,{papers:6}),2],[hop(76,0,{papers:7}),2],[{hide:1,dx:100,papers:8},2],[{hide:1,dx:100,papers:9},2]]
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
  const stamp=(p,g,X,Y,ox,oy)=>g.forEach((r,j)=>r.forEach((c,i)=>{if(c)p(X+i-ox,Y+j-oy,c)}));
  // the two papers left lying there, then the wind takes them; and the ribbon legs, which reach all the way back
  const left=[];const papers=n=>left[n]||(left[n]=(()=>{const S=sheet();if(n<4){for(const i of[0,1])folding(S,X0,G0-i,0,PAPER[i],BOX[i].w,BOX[i].h)}else{const a=n-4,q=(C,x,y,w,t,wv)=>leaf(S,sheetAt(0,y,t,w,wv).q.map(([i,j])=>[X0+x+i,G0+j]),C,wv);q(PAPER[0],0,-24-a*3,[.5,-.8,.9,-.5,.7,.8][a],a*34-20,a*2);if(a<5)q(PAPER[1],8,-14-a*4,[.4,.5,-.5,.4,.5,.4][a],40-a*30,a)}return S.done()})());
  M.under=(p,q,mx,G)=>{if(q.papers){const n=q.papers;stamp(p,papers(n),mx-q.dx+(n<4?0:[8,22,38,58,84,116][n-4]),G,X0,G0)}
    if(q.stretch)for(const s of[1,-1]){const x0=146+s*9,x1=mx+s*9,y1=G-q.y-3-(s>0?4:0);const r=s>0?['#5e0c30',...PAPER[0].r]:PAPER[0].r,n=Math.abs(x1-x0)+4;for(let i=0;i<=n;i++){const u=i/n,X=x0+(x1-x0)*u,Y=G+(y1-G)*(1-(1-u)**2)+Math.sin(u*Math.PI)*(s>0?1:4)+Math.sin(u*11+s)*1.2-(s>0?2*u:0),w=2.6-Math.sin(u*Math.PI)*1.3;for(let d=-Math.ceil(w)-1;d<=w+1;d++)if(Y+d<G+3)p(X,Y+d,Math.abs(d)>w?r[0]:d<-w*.3?r[3]:d<w*.4?r[2]:r[1])}}};
  const LID=[0,1,2,3].map(()=>null),flyLid=(n,a)=>{const k=n*4+a;return LID[k]||(LID[k]=(()=>{const S=pxSheet(48,48),D=pxSheet(48,48),C=PAPER[n],w=n?13:19,o=[];for(let j=0;j<(n?5:7);j++)for(let i=-w;i<=w;i++)o.push([24+i,21+j,j?print(C,i+45,j+42,i<-w*.6?3:i<w*.3?2:1):C.p[3]]);D.part(o);lay(S,D,[0,55,115,160][a],24,24,0);return S.done()})())};
  M.fx=(p,mv,k,T)=>{const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T;
    // torn scraps of the wrapping: a patterned face and a white back, turning over as they come down
    const scraps=(t,X,Y,n,seed,C=PAPER[0],sp=3.4,vx=0,life=40)=>{if(t<0||t>life)return;for(let i=0;i<n;i++){const a=-Math.PI*(.05+fxRand(i,seed)*.9),v=sp*(.5+fxRand(i,seed+1)*.8),d=(1-Math.exp(-t/6))*6,land=G+1+Math.floor(fxRand(i,seed+2)*6);let X1=X+(Math.cos(a)*v+vx)*d+Math.sin(t*.4+i*2)*2.5,Y1=Y+Math.sin(a)*v*d+t*t*.045+t*.35;const down=Y1>=land;if(down){Y1=land;X1=X+(Math.cos(a)*v+vx)*d}if(t>life-9&&(t+i)%3===0)continue;
      const f=down?0:Math.floor(t*.5+i)%4,back=down?i%2:f>1,c=back?BACK[2]:C.p[2],e=back?BACK[0]:C.p[1],big=i%3===0;X1=Math.round(X1);Y1=Math.round(Y1);const w=f%2?1:3+(big?1:0),l=down?1:f%2?4:3;for(let b=0;b<l;b++)for(let q=0;q<w;q++)if(!(b===0&&q===w-1&&w>1))p(X1+q-(f%2?0:b%2),Y1+b,b===l-1?e:!back&&b===1&&q===1?C.dot:c)}};
    // curls of ribbon, let go
    const curl=(t,X,Y,vx,vy,C=PAPER[0],seed=1,L=16,life=26)=>{if(t<0||t>life)return;const x0=X+vx*t,y0=Math.min(G-1,Y+vy*t+t*t*.14);for(let i=0;i<L;i++){if(t>life-8&&(i+t)%3===0)continue;const a=i*.55+t*.35+seed,X1=x0+i*1.1,Y1=y0+Math.sin(a)*3.4;p(X1,Y1,C.r[Math.cos(a)>0?3:2]);p(X1,Y1+1,C.r[Math.cos(a)>0?2:1])}};
    const bang=(X,Y)=>{for(let j=0;j<9;j++)for(let i=0;i<4;i++){const on=j<5||j>6;if(on)p(X+i,Y+j,i===0||i===3||j===0||j===8||j===4&&0?'#5a1038':'#ffd25e')}};
    const land=(t,r=7)=>{puff(p,t,x-14,G,r);puff(p,t,x+15,G,r,FX_C.snow,4)};
    if(mv==='arrive'){land(k-26,5);land(k-32,6);curl(k-36,x-14,G-26,-1.2,-1.8,PAPER[0],1);curl(k-37,x+4,G-24,1.3,-1.4,PAPER[0],3,12);glint(p,k-41,x-9,G-34,2,FX_C.gold);glint(p,k-45,x+12,G-16,2,FX_C.ice);puff(p,k-55,x-12,G,5)}
    if(mv==='idle'){const c=k%62;if(c>=32&&c<38)bang(x-2,G-66+(c===32?3:c===33?-2:0));puff(p,c-42,x-15,G,5);puff(p,c-42,x+16,G,5,FX_C.snow,4);glint(p,c-45,x-12,G-26,2,FX_C.ice);glint(p,c-49,x+13,G-32,2,FX_C.gold)}
    if(mv==='attack'){land(k-1,5);glint(p,k-9,x-9,G-33,2,FX_C.gold);puff(p,k-15,x-10,G,8);puff(p,k-15,x+10,G,8,FX_C.snow,3);
      const s=k-19;star(p,s,H+44,G-32,13,FX_C.warm);bits(p,s,H+44,G-32,12,FX_C.warm,{sp:3,seed:8});scraps(s,H+52,G-34,8,3,PAPER[0],2.6);
      if(s>=0&&s<4)for(const j of[-1,1])for(let i=-12;i<=12;i++){const d=Math.max(1,6-Math.abs(((i+15)%6)-3)*2),y0=G-32+j*(s<1?9:3+s);for(let e=0;e<d;e++)if(s<3||(i+e)%2)p(H+42+i,y0-j*e,e>d-2?'#c9c2dc':'#ffffff')}
      land(k-28,8);if(k>=28)ring(p,k-28,x,G+1,12,34,FX_C.snow,.22,7);curl(k-30,x-14,G-30,-1.1,-1.7,PAPER[0],1,12);glint(p,k-34,x+9,G-36,2,FX_C.gold)}
    if(mv==='hurt'||mv==='stun'){scraps(k,x+2,G-36,14,5,PAPER[0],3.6);bits(p,k,x-10,G-28,10,FX_C.gold,{sp:2.8,seed:2})}
    if(mv==='escape'){scraps(k,x+2,G-36,16,5,PAPER[0],3.8);bits(p,k,x-10,G-28,12,FX_C.gold,{sp:2.8,seed:2});const X=146;
      curl(k-5,X+14,G-22,1.5,-1.2,PAPER[0],2,14);curl(k-13,X-6,G-34,-1.4,-2.2,PAPER[0],1,20,30);curl(k-13,X+2,G-34,1.8,-2.4,PAPER[0],3,18,30);
      const lid=(t,n,h,vx)=>{if(t<0||t>13)return;const Y=G-h-t*4.6+t*t*.5;if(Y<G+4)stamp(p,flyLid(n,Math.floor(t/2)%4),Math.round(X+t*vx),Math.round(Y),24,24)};lid(k-17,0,28,4);lid(k-37,1,20,-4);
      for(const s of[-1,1]){puff(p,k-19,X+s*36,G,6,FX_C.snow,s+3);puff(p,k-39,X+s*24,G-1,4,FX_C.snow,s+5)}
      curl(k-36,X-4,G-22,-1.2,-1.8,PAPER[1],1,12);curl(k-36,X+2,G-22,1.5,-1.9,PAPER[1],3,12);scraps(k-37,X,G-12,8,9,PAPER[1],2.6);glint(p,k-22,X-7,G-24,2,FX_C.gold);glint(p,k-42,X+4,G-14,1,FX_C.ice);
      const t=k-52;for(let i=0;i<4;i++)puff(p,t-6-i*4,X+18+i*17,G,3,FX_C.snow,i)}
  };
}
