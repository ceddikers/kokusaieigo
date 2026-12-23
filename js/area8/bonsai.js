'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The thousand-year bonsai: a pine that somebody put in a blue tray when castles were new, and forgot. It got up. It carries its whole
// garden with it: a pond with one koi, a red bridge, a small house where the lamp is always on. It has one eye, in a knot, and it is mostly shut.
// arrive: the ground shakes, four times. It walks in, tray and all, and puts it down. All its snow slides off. A long quiet. The knot opens.
// idle:   it breathes; it nods; it is asleep. The koi jumps. A lump of snow falls on its nose, and it was never asleep.
// needles: it bends back like a bow, every needle on end, and whips forward. The sky is empty. Its eye looks up. Then it rains needles.
// root:   it lifts one root and drives it down through the snow. Round your feet, wooden fingers come up. A hand as big as a hut, and it shuts.
// hurt:   the whole garden tips: snow, needles, the pond, the koi (it lands back in the water).
// escape: a yawn a thousand years long. Smaller, smaller, smaller: a little tree in a little tray. It looks round, and runs.
{
  const C={bark:['#2e1c2c','#5e3c3a','#94664a','#cf9f6a'],pale:['#8a7a78','#c4b4a0','#efe4c8','#ffffff'],pine:['#0c2e38','#1a6244','#3c9a48','#a0d85a'],moss:['#46601c','#86a42c','#c0d84c','#eef690'],blue:['#141c5c','#2440a0','#4478dc','#a4ccff'],rim:['#1c2c78','#3a62c4','#7cb0f4','#e4f4ff'],water:['#2c7cb0','#58b8dc','#a8ecf4','#ffffff'],
    red:['#7a1428','#c02c30','#ee5a3c','#ffa870'],snow:['#8ca4d8','#c4d4f2','#eef4ff','#ffffff'],amber:['#a4480c','#f08c18','#ffd040','#fff8b0'],stone:['#50586c','#8890a4','#c0c8d4','#f0f4f8'],roof:['#26304c','#46587c','#7890b4','#b8cce4'],copper:['#7c3414','#d0743c','#ffb87c'],ink:'#180e1c'};
  const X0=148,G0=BG_,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const tube=(T,P,ramp,sep,paint)=>{const o=new Map();for(let j=0;j<P.length-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=(y+50)*600+x,q=o.get(k);if(q&&q[3]<=d)continue;const l=-.45*ex-.68*ey+.58*Math.sqrt(1-d),n=l>.82?3:l>.34?2:l>-.08?1:0;o.set(k,[x,y,paint&&paint(x,y,n,(j+t)/(P.length-1),ex*-dy/Math.sqrt(l2)+ey*dx/Math.sqrt(l2))||ramp[n],d])}}
    T.part([...o.values()],sep)};
  const put=(S,B,o={})=>{const{rot=0,px=X0,py=G0,dx=0,dy=0,sx=1,sy=1,sep=1}=o;let x0=200,x1=0,y0=112,y1=0;for(let y=0;y<112;y++)for(let x=0;x<200;x++)if(B.g[y][x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}if(x1<x0)return;
    const a=rad(rot),c=Math.cos(a),s=Math.sin(a),q=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([x,y])=>{const u=(x-px)*sx,v=(y-py)*sy;return[px+dx+u*c-v*s,py+dy+u*s+v*c]}),X=q.map(e=>e[0]),Y=q.map(e=>e[1]),out=[];
    for(let y=Math.max(0,Math.floor(Math.min(...Y))-1);y<=Math.min(111,Math.max(...Y)+1);y++)for(let x=Math.max(0,Math.floor(Math.min(...X))-1);x<=Math.min(199,Math.max(...X)+1);x++){const u=x-px-dx,v=y-py-dy,i=Math.round(px+(u*c+v*s)/sx),j=Math.round(py+(-u*s+v*c)/sy),k=B.g[j]&&B.g[j][i];if(k)out.push([x,y,k])}
    S.part(out,sep)};
  // two bones: where the knee goes, on the side s
  const knee=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(l1+l2-.5,Math.max(Math.abs(l1-l2)+.5,Math.hypot(dx,dy)||1)),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q)),D=Math.hypot(dx,dy)||1;return[a[0]+dx/D*q-dy/D*h*s,a[1]+dy/D*q+dx/D*h*s]};

  const kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})()),pts=(g,x,y,keep)=>{const o=[];g.forEach((r,j)=>r.forEach((c,i)=>{if(c&&(!keep||keep(i,j)))o.push([x+i,y+j,c])}));return o};
  // one cloud of needles: rows of tufts, the lower ones in shade, the top ones with the light in them, and snow if there is any
  const padG=(w,h,bri,snow,bare,sd)=>stamp(['pad',w,h,bri,snow,bare,sd].join(),w*2+22,Math.ceil(h*2+24),T=>{const cx=w+11,cy=h+14,o=[];for(let y=-h;y<=h*.7;y+=.5)for(let x=-w;x<=w;x+=.5){const e=(x/w)**2+(y<0?(y/h)**2:(y/(h*.7))**2);if(e<=1&&!(bare&&fxRand(Math.round(x),Math.round(y)+sd)<bare*.7))o.push([cx+x,cy+y,C.pine[y<-h*.3?1:0]])}T.part(o,1);
    const R=4;for(let r=0;r<R;r++){const v=r/(R-1),yy=mix(h*.5,-h*.62,v),ww=w*Math.sqrt(Math.max(.15,1-Math.pow(yy/(h*1.05),2))),n=Math.max(3,Math.round(ww*2/5)),q=[];for(let i=0;i<n;i++){if(fxRand(i+r*9,sd+3)<bare)continue;const x=mix(-ww+1,ww-1,(i+.5*(r%2)+.25)/n),L=(4.6+fxRand(i,sd+r)*1.6)*(1+bri*.55),lit=x<w*.25?1:0,sp=bri?1.25:1;
        for(let a=-3;a<=3;a++){const g=rad(-90+a*(26*sp)+x/w*24),c=Math.cos(g),s=Math.sin(g);for(let t=.5;t<=L-Math.abs(a)*.45;t+=.5){const k=Math.max(0,Math.min(3,(v>.8?1:v>.4?1:0)+(t>L*.5?1:0)+(lit&&v>.6&&t>L*.45?1:0)-(a>1?1:0)));q.push([cx+x+c*t,cy+yy+s*t*.85+1.5,C.pine[k]])}}}T.part(q,r===R-1?1:0)}
    if(snow){const s=[];for(let x=-w*.8;x<=w*.7;x+=.5){const top=-h*1.02*Math.sqrt(1-Math.pow(x/w,2))-2.4,d=(1.9+Math.sin(x*.6+sd)*1.5+fxRand(Math.round(x/3),sd)*1.4)*snow;for(let y=0;y<=d;y+=.5)s.push([cx+x,cy+top+y,C.snow[y<1?3:y<d*.6?2:1]])}T.part(s,1)}});
  const HOUSE=stamp('house',20,20,T=>{pxPoly(T,[[5,10],[15,10],[15,17],[5,17]],(x,y)=>C.pale[x<7?2:x>13?0:1],1);T.part([[8,12],[9,12],[10,12],[11,12],[8,13],[9,13],[10,13],[11,13],[8,14],[9,14],[10,14],[11,14]].map(([x,y])=>[x,y,C.amber[y<13?3:2]]),1);T.part([[10,12,C.red[0]],[10,13,C.red[0]],[10,14,C.red[0]]],0);pxPoly(T,[[1,10],[5,4],[15,4],[19,10]],(x,y)=>C.roof[(x+y)%3===0?1:y<6?3:x<8?2:1],1);T.part([[3,4],[4,3],[5,3],[6,3],[7,3],[8,3],[9,3],[10,3],[11,3],[12,3],[13,3],[14,3],[15,3],[16,4]].map(([x,y])=>[x,y,C.red[2]]),1)});
  const KOI=[['......rrw..','.....rrrkw.','.....rwwww.','....wrrrw..','....wwrs...','...rwws....','.wwrrs.....','wwwwr......','.ww.w......','..w........'],['...ww......','....rrr....','r.wwrrrwww.','rwwrrwrrrkw','rwwwrwwrrww','r..sssssss.','....ss.....'],['..w........','.ww.w......','wwwwr......','.wwrrr.....','...rwwr....','....wwrr...','....swwrr..','.....swwrk.','......swww.','.......ss..']];
  const EYES={shut:0,sleepy:.35,open:.8,wide:1,narrow:.45};
  // the big knot in the wood: rings, a lid of bark, and something very old and bright behind it
  const knot=(T,x,y,o,lx,ly,cross)=>{const w=8.4,h=7.4,q=[];for(let j=-h-1;j<=h+1;j+=.5)for(let i=-w-1;i<=w+1;i+=.5){const e=Math.sqrt((i/(w+.8))**2+(j/(h+.8))**2);if(e>1)continue;const l=-(i+j*1.2)/12;q.push([x+i,y+j,C.bark[Math.max(0,Math.min(3,(l>.3?3:l>-.2?2:1)-(((e*5.4)%1)<.38?1:0)))]])}T.part(q,1);
    if(cross){T.blob([[x,y,6.6,5.6,[C.bark[2],C.bark[3],'#ecc894','#fff0cc']]],1);T.map(['kk......','.kkkk...','...kkkk.','.....kkk','...kkkk.','.kkkk...','kk......'],{k:C.ink},x-4,y-3);return}
    if(o<.12){const z=[];for(let i=-6;i<=6;i++)z.push([x+i,y+1.6-i*i*.05,C.ink],[x+i,y+2.6-i*i*.05,C.bark[0]]);T.part(z,0);return}
    const z=[],H=5.4*o,W=6.4;for(let j=-6;j<=6;j++)for(let i=-7;i<=7;i++){const e=(i/W)**2+(j/H)**2;if(e>1.35)continue;if(e>1){z.push([x+i,y+j,C.ink]);continue}const d=Math.hypot(i-lx*2.4,(j-ly*1.8)*1.05);z.push([x+i,y+j,d<1.7?C.ink:d<2.3?C.amber[0]:d<3.7?C.amber[1]:d<5?C.amber[2]:C.amber[3]])}z.push([x+lx*2.4-2,y+ly*1.8-2,'#ffffff'],[x+lx*2.4-1,y+ly*1.8-2,'#ffffff'],[x+lx*2.4-2,y+ly*1.8-1,'#ffffff']);T.part(z.map(([a,b,c])=>[Math.round(a),Math.round(b),c]),0)};
  function draw(p){
    const{tx,ty,tilt,bend,sq,pad,bri,snow,bare,eye,lx,ly,cross,mouth,brow,f,l,sway,slosh,koi,arm,armx,small,gone,py,dig}=p,S=bossSheet();if(gone)return S.done();
    const D=small<1?bossSheet():S,X=X0,G=G0,cx=X-1+tx,cy=G-22+ty,ra=rad(tilt),ca=Math.cos(ra),sa=Math.sin(ra),tr=(a,b,r)=>[cx+a*ca-b*sa,cy+a*sa+b*ca,r];
    const barkP=(x,y,n,t,v)=>{const g=(v*2.3+Math.sin(t*17)*.5+9)%1;return C.bark[Math.max(0,Math.min(3,n-(g<.24?1:0)+(g>.86&&n>0?1:0)))]};
    // the trunk: every storm it ever stood in is still in it
    const T0=[[8,-3,9.5],[6,-6,13],[3,-9,13.4],[-5,-20,13.6],[-5,-31,11],[4,-41,8.4],[9,-49,6.4],[3,-57,4.6]],tp=(a,b,r)=>{const u=Math.max(0,-b)/57,g=rad(bend*u),y=b*(1+sq);const c=Math.cos(g),n=Math.sin(g);return tr(a*c-y*n*1,a*n+y*c,r)};
    const trunk=T0.map(e=>tp(...e)),rowP=(g,x,y,sep=1,k)=>D.part(pts(g,Math.round(x),Math.round(y),k),sep);
    const PADS=[[-43,-33,14,7,1],[34,-36,13,7,2],[-22,-52,12,6,3],[24,-54,13,6.6,4],[2,-63,17,7.4,5]],pd=(i)=>{const[a,b,w,h,s]=PADS[i],o=i===0?[armx,arm]:[0,0],q=tp(a+o[0],b+o[1]+(pad[i%pad.length]||0)),g=padG(w,h,bri,snow,bare,s);rowP(g,q[0]-w-11,Math.max(-h*2-24,q[1]-h-14))};
    const branch=(l,wire)=>{tube(D,l.map(([a,b,r])=>tp(a,b,r)),C.bark,1,barkP);if(wire){const o=[];for(let i=0;i<l.length-1;i++)for(let u=.15;u<1;u+=.34){const[a,b,r]=[0,1,2].map(j=>mix(l[i][j],l[i+1][j],u)),q=tp(a,b);for(let d=-r;d<=r;d+=.5)o.push([q[0]+d*.35,q[1]+d,C.copper[d<-r*.2?2:d<r*.4?1:0]])}D.part(o,0)}};
    // roots that are legs. Each comes out over the edge of the tray and goes down to the snow
    const leg=(i,far)=>{const a=[-31,-15,15,31][i],b=tr(a,8),ft=[X-1+[-46,-22,20,43][i]+f[i],G-1-l[i]],out=[-1,-.4,.4,1][i],k=[mix(b[0],ft[0],.5)+out*5,Math.min(b[1],ft[1])+(ft[1]-b[1])*.25-(far?0:3)],w=far?4.6:5.6,R=far?[C.bark[0],C.bark[0],C.bark[1],C.bark[2]]:C.bark;
      tube(D,[[b[0]-out*3,b[1],w],[b[0]+out*4,b[1]-1,w],[...k,w*.95],[mix(k[0],ft[0],.55)+out,mix(k[1],ft[1],.55),w*.72],[ft[0],ft[1]-1,w*.6]],R,1,far?null:barkP);
      if(!(dig&&i===0))for(const z of[-1.3,-.2,1.1])tube(D,[[ft[0],ft[1]-2,2.4],[ft[0]+z*4,ft[1]-1.6,1.9],[ft[0]+z*7.4,ft[1]+1,1]],R,1)};
    leg(1,1);leg(2,1);
    // what is behind
    branch([[2,-34,5.4],[18,-37,4.2],[28,-33,3]],0);branch([[6,-43,4.4],[17,-50,3.4],[25,-51,2.4]],0);pd(1);pd(3);
    // the garden in it
    {const B=[];for(let i=0;i<13;i++){const a=-41+i*6.8,h=3.2+fxRand(i,4)*2.4+(Math.abs(a)<18?3:0);if(a>17&&a<36)continue;B.push([...tr(a,-4),5.2,h,C.moss,fxRand(i,5)*2])}D.blob(B.map(([x,y,w,h,r,z])=>[x,y,w,h,r,z]).map(e=>[e[0],e[1],e[2],e[3],e[4],e[5]]),1,(x,y,t)=>(Math.round(x)*3+Math.round(y)*5)%7===0?C.moss[Math.max(0,t-1)]:null);
      // pond
      const w=[];for(let a=15;a<=37;a+=.5)for(let b=-6.4;b<=-3;b+=.5){const s=Math.sin(a*.5+slosh)*1.1*Math.min(2.4,1+Math.abs(tilt)*.1),e=((a-26)/11)**2;if(e<1&&b>-5.4+s*.6)w.push([...tr(a,b).slice(0,2),C.water[b<-4.4+s*.6?3:Math.sin(a*.9+slosh*2+b*2)>.55?2:1]])}D.part(w,1);
      const hs=tr(-32,-5);rowP(HOUSE,hs[0]-10,hs[1]-17);
      const L=tr(42,-6);D.map(['..s..','.sss.','sssss','.aya.','.aya.','sssss','..d..','..d..','.ddd.'],{s:C.stone[2],d:C.stone[1],a:C.stone[0],y:C.amber[2]},Math.round(L[0])-2,Math.round(L[1])-6,1);
      // bridge
      const br=[];for(let a=14;a<=38;a+=.5){const u=(a-26)/12,h=-7-6*(1-u*u);for(let b=0;b<2.4;b+=.5)br.push([...tr(a,h+b).slice(0,2),C.red[b<1?3:1]])}D.part(br,1);for(const a of[15,20.5,26,31.5,37]){const u=(a-26)/12,h=-7-6*(1-u*u),o=[];for(let b=-4.6;b<=0;b+=.5)o.push([...tr(a,h+b).slice(0,2),C.red[b<-4?3:2]]);D.part(o,1)}{const o=[];for(let a=14;a<=38;a+=.5){const u=(a-26)/12;o.push([...tr(a,-11-6*(1-u*u)).slice(0,2),C.red[2]])}D.part(o,1)}
      if(koi>0){const u=koi,q=tr(18+u*17,-6-Math.sin(u*3.1416)*17);D.map(KOI[u<.36?0:u<.66?1:2],{r:C.red[2],R:C.red[1],w:'#ffffff',s:'#d8e0f4',k:C.ink,o:C.amber[2]},Math.round(q[0])-5,Math.round(q[1])-4,1)}}
    // the trunk, and its feet spread over the moss
    for(const[a,b,c]of[[-6,-22,-3],[2,-14,-1],[16,24,-3],[10,16,0]])tube(D,[tp(a,-9,6.4),tr(mix(a,b,.6),-7,4.6),tr(b,c-2,2.6)],C.bark,1,barkP);
    tube(D,trunk,C.bark,1,barkP);
    // a strip of dead wood, silver, all the way up
    {const o=[];for(let i=0;i<60;i++){const u=1+i/59*5.4,j=Math.min(6,u|0),t=u-j,a=mix(T0[j][0],T0[j+1][0],t),b=mix(T0[j][1],T0[j+1][1],t),r=mix(T0[j][2],T0[j+1][2],t),e=.5+.26*Math.sin(u*1.7),w=1.7*Math.sin(Math.min(1,i/59+.12)*3.1);for(let d=-w;d<=w;d+=.5)o.push([...tp(a+r*e+d,b).slice(0,2),C.pale[d<-.5?2:d<.6?1:0]])}D.part(o,0)}
    leg(3,0);if(l[0]<8)leg(0,0);
    // the tray: blue glaze, waves, a pale lip
    {const e=[tr(-45,-1),tr(45,-1),tr(40,10),tr(-40,10)];pxPoly(D,e,(x,y)=>{const u=x-cx,v=y-cy,a=u*ca+v*sa,b=-u*sa+v*ca,i=Math.round(b/3.2),qx=((a+(i%2)*4.5+90)%9)-4.5,d=Math.hypot(qx,(b-i*3.2-1.8)*1.5),n=a<-26?2:a<20?1:0;return b>8.4?C.blue[0]:Math.abs(d-3.6)<.55?C.blue[Math.min(3,n+1)]:Math.abs(d-1.7)<.45?C.blue[Math.min(3,n+1)]:C.blue[n]},1);
      for(const a of[-34,30])pxPoly(D,[tr(a-4,10),tr(a+7,10),tr(a+5,13),tr(a-2,13)],()=>C.blue[0],1);
      pxPoly(D,[tr(-47,-4),tr(47,-4),tr(47,-.5),tr(-47,-.5)],(x,y)=>{const u=x-cx,v=y-cy,b=-u*sa+v*ca,a=u*ca+v*sa;return C.rim[b<-2.6?3:a<-10?2:a<28?2-(b>-1.6?1:0):1]},1)}
    // the long arm in front, with copper wire on it, and the high one
    branch([[-1,-38,6],[-13,-42,4.8],[-25+armx*.5,-36+arm*.4,4],[-38+armx,-31+arm,2.6]],1);branch([[5,-46,4.2],[-8,-50,3.4],[-19,-49,2.4]],0);pd(2);pd(4);pd(0);
    // the face
    {const E=tp(-8.5,-25.5),o=typeof eye==='number'?eye:EYES[eye];
      // a broken branch for a nose
      const n0=tp(-13,-17),n1=tp(-24,-15.5),n2=tp(-28,-17.5);
      const mo=tp(-11,-10);
      if(mouth){const w=6.4,h=mouth*5.4,q=[];for(let j=-h;j<=h;j+=.5)for(let i=-w;i<=w;i+=.5)if((i/w)**2+(j/h)**2<1)q.push([mo[0]+i,mo[1]+j,j>h*.35?C.red[1]:C.ink]);D.part(q,1)}
      tube(D,[[n0[0],n0[1],4.4],[n1[0],n1[1],3.3],[n2[0],n2[1],2.6]],C.bark,1,barkP);D.blob([[n2[0]-1,n2[1],1.9,2.4,C.pale]],0);
      knot(D,Math.round(E[0]),Math.round(E[1]),o,lx,ly,cross);
      // brow, moustache and beard, all moss
      const hair=(a,b,L,w,ph,g0)=>{const q=tp(a,b),o=[];for(let t=0;t<=L;t+=.5){const u=t/L,W=w*Math.pow(1-u,.6)+.3,xx=q[0]+Math.sin(ph+u*2.6)*sway*u+g0*t;for(let d=-W;d<=W;d+=.5)o.push([xx+d,q[1]+t,C.moss[d<-W*.4?(u<.7?3:2):d<W*.3?2:u<.4?0:1]])}D.part(o,1)};
      for(let i=0;i<4;i++){const a=-18+i*6,q=tp(a,-33.5-brow+Math.abs(i-1.5)*1.2*(brow<0?-1:1));D.blob([[q[0],q[1],4.8,3,C.moss]],1,(x,y,t)=>(Math.round(x)*3+Math.round(y))%5===0?C.moss[Math.max(0,t-1)]:null)}
      const my=mouth?mouth*4.4:0;for(const[a,L,w]of[[2,13,2.6],[-20,14,2.6],[-2,19,3],[-16,20,3],[-6,24,3.2],[-11,27,3.4]])hair(a,-9.5+my+Math.abs(a+9)*-.12,L,w,a,0);
      hair(-7,-13.5,9,3,2,.45);hair(-15,-13.5,9,3,1,-.45)}
    if(l[0]>=8)leg(0,0);
    if(small<1)put(S,D,{sx:small,sy:small,px:X,py:G});
    return clipGround(S,G0+2+(dig?0:0)).done();
  }
  const BASE={dx:0,y:0,tx:0,ty:0,tilt:0,bend:0,sq:0,pad:[0,0,0,0,0],bri:0,snow:1,bare:0,eye:.8,lx:-.7,ly:.2,cross:0,mouth:0,brow:0,f:[0,0,0,0],l:[0,0,0,0],sway:1.4,slosh:0,koi:0,arm:0,armx:0,small:1,gone:0,dig:0,size:1};
  const up=(a,b)=>[a,b,a,b,a],HIT={dx:7,tilt:9,bend:17,cross:1,brow:-3,mouth:.7,pad:[5,-4,4,-5,-6],f:[-6,-7,-7,-7],l:[5,0,0,0],sway:9,armx:-3,snow:.5,koi:.3};
  // one heavy step: two roots stay where they are, two go forward
  const step=(k,n=9)=>{const i=k/n|0,q=(k%n)/n,u=ss(q/.62),t=i%2,a=[mix(-12,12,u),mix(12,-12,u)],h=Math.sin(cl(q/.62)*3.1416)*9,thud=q>=.62?1-(q-.62)/.38:0;return{dx:100-25*(i+u),f:[a[t],a[1-t],a[t],a[1-t]].map((v,j)=>v),l:[t?h:0,t?0:h,t?h:0,t?0:h],ty:-h*.32+thud*3,tilt:(t?1:-1)*h*.45,bend:7-q*3-thud*7,pad:up(thud*3-h*.2,thud*4-h*.3),sway:6-thud*8,slosh:k*.8,eye:0,brow:0}};
  const DEEP={eye:0,brow:1.5,mouth:0},BACK={bend:21,tilt:5,bri:1,snow:0,eye:.45,sq:-.03,f:[0,0,0,0],l:[4,0,0,0],brow:2,lx:-1,sway:-6,armx:6,arm:-4},WHIP={bend:-24,tilt:-7,bare:.62,snow:0,mouth:1,eye:1,sway:12,arm:5,armx:-3,ty:2,brow:-2,l:[0,0,4,7]};
  const LIFT={l:[27,0,0,0],f:[-3,2,0,-2],tilt:8,bend:9,eye:1,ly:1,lx:-1,arm:-9,armx:4,brow:-2,pad:up(-1,-2)},STAB={dig:1,l:[-9,0,0,0],f:[3,0,0,0],tilt:-8,bend:-13,ty:3,eye:.45,brow:2.5,lx:-1,ly:.6,sway:8,pad:up(4,5),arm:5};
  MONSTERS.bonsai=boss4(draw,BASE,{
    arrive:[[k=>({...step(k)}),36,1],[{...DEEP,ty:4,sq:-.05,pad:up(4,5),sway:-3},3,1],[{...DEEP,ty:-1,pad:up(-2,-3)},3,3],[{...DEEP},7,4],[{...DEEP,eye:.3,ly:.6},3,1],[{...DEEP,eye:0},4],[{eye:1.05,brow:-4,ty:-2,sq:.03,pad:up(-3,-4),mouth:.35,bend:3},4,1],[k=>({eye:1,brow:-3,lx:k<4?-1:-.7,ly:0,mouth:0}),6,3],[{},7,6]],
    idle:[[k=>({pad:[0,1,2,3,4].map(i=>Math.sin(k*.157+i*.9)*1.2),slosh:k*.157,sway:1.4+Math.sin(k*.157),ty:Math.sin(k*.157)*.9}),20,2],[(k,u)=>({pad:[0,1,2,3,4].map(i=>Math.sin(3.14+k*.157+i*.9)*1.2),slosh:3.14+k*.157,sway:1.4-Math.sin(k*.157),ty:-Math.sin(k*.157)*.9,eye:k<8?.62:k<11?.2:k<15?.45:.1*(u<1),bend:-7*ss(u),brow:u*2,ly:.6}),20,1],
      [(k,u)=>({pad:[0,1,2,3,4].map(i=>Math.min(1,k/8)+Math.sin(k*.157+i*.9)*1.3),slosh:k*.3,koi:k>=5&&k<19?(k-4)/15:0,eye:0,brow:2,bend:-7-Math.sin(k*.157),sway:Math.sin(k*.157)*2,mouth:k%20<10?.22:0,ty:Math.min(1,k/8)+Math.sin(k*.157)}),22,1],[{eye:0,brow:3,bend:-7.4,ty:1.6,pad:up(1.4,1.4),sway:-2},4,4],[{eye:1.05,brow:-5,bend:-4.5,ty:-.4,pad:up(.4,0),sway:3,mouth:.5},6,6],[{eye:1,brow:-3,lx:.9,bend:-1},6,6],[{eye:.9,brow:-2,lx:-1,bend:0},6,2],[k=>({eye:.45,brow:2,lx:-1,slosh:0,pad:up(Math.sin(k*.5)*.8,0)}),7,2],[{},7,6]],
    needles:[[{ty:4,sq:-.06,pad:up(3,4),eye:.45,brow:2,bend:3,snow:1},5,4],[{...BACK},5,4,'out'],[k=>({...BACK,bend:21+k*.3+(k%2),tilt:5+(k%2)*.6,pad:up(k%2,1-k%2),arm:-4+(k%2)}),9,1],[{...WHIP},2,1],[k=>({...WHIP,bend:-24+wob(k,8),pad:up(wob(k,-4),wob(k+1,-4)),sway:12-k*2}),6,1],[{bare:.62,snow:0,bend:-3,eye:1.05,ly:-1.5,lx:-.8,brow:-4,mouth:.2},5,3],[k=>({bare:.62,snow:0,bend:-3,eye:1.05,ly:-1.5,lx:-1+k*.03,brow:-4}),8,1],[k=>({bare:.62,snow:0,eye:.8,brow:0,bend:Math.sin(k*.4)*1.5,lx:-1}),12,3],[{bare:.3,snow:0,bri:1,sq:.02,pad:up(-3,-3),eye:.3,brow:-1,ty:-1},3,1],[{bri:0,snow:.5,pad:up(1,1)},5,3],[{snow:1},6,4]],
    root:[[{ty:3,tilt:-3,bend:-3,eye:.45,brow:2,lx:-1,ly:1},4,3],[{...LIFT},5,3,'out'],[k=>({...LIFT,l:[27+(k%2),0,0,0],pad:up(k%2-1,-1-k%2)}),5,1],[{...STAB},2,1],[k=>({...STAB,bend:-13+wob(k,5),pad:up(4+wob(k,-5),4+wob(k+1,-5)),ty:3+(k%2)*.7}),16,1],[{...STAB,bend:-6,tilt:-4,eye:1,arm:-6,armx:2,brow:-2,mouth:.4},4,2],[k=>({...STAB,bend:-15,eye:.45,arm:7,armx:5,mouth:.8,ty:3+(k%2)}),11,1,'back'],[{...STAB,bend:-5,tilt:-3,eye:.8,arm:0,brow:0},7,4],[{l:[18,0,0,0],f:[-2,0,0,0],tilt:5,bend:5,eye:.8},5,3],[{ty:2,pad:up(2,2)},2,1],[{},7,5]],
    hurt:[[k=>({...HIT,koi:.2+k*.1}),6,1],[k=>({dx:2,tilt:-4,bend:-6,eye:.45,brow:2,koi:Math.min(.98,.76+k*.06),sway:-4,pad:up(-2,3),snow:.5}),4,2],[{snow:.5,eye:.8},3,3]],
    escape:[[k=>({...HIT,koi:.2+k*.1}),6,1],[k=>({snow:.5,koi:k<3?.8+k*.06:0,ty:4,bend:-6,eye:.4,brow:1,pad:up(3,3),sway:0}),8,4],[(k,u)=>({snow:.5,mouth:.3+u*1.05,eye:u<.3?.25:0,brow:-2-u*3,bend:4+u*8,ty:-3*u,sq:.05*u,pad:up(-3*u,-4*u),arm:-9*u,armx:-4*u,sway:3+(k%2)*.6}),15,3],[{snow:.5,mouth:0,eye:0,brow:2,ty:3,bend:-5,pad:up(3,3)},7,3],
      ...[[.8,.68],[.6,.46],[.4,.3]].flatMap(([a,b],i)=>[[{small:b*.9,eye:0,brow:1,snow:.5,size:b},2,1],[{small:b*1.1,eye:0,brow:1,snow:.5,size:b,sq:.05},2,1],[{small:b,eye:0,brow:1,snow:.5,size:b},2,1]]),[{gone:1,size:.01},44]]
  },{hits:{needles:42,root:39},shake:{root:15,needles:42},gone:98});
  const M=MONSTERS.bonsai;M.base=BASE;M.len=M.moves.idle.reduce((a,q)=>a+q[1],0);

  const show=(p,g,x,y,k)=>{for(const[a,b,c]of pts(g,Math.round(x),Math.round(y),k))p(a,b,c)};
  // pine needles come in pairs, held together at one end
  const pair=(p,x,y,a,L=12,o=.13)=>{for(const s of[-1,1]){const c=Math.cos(a+s*o),n=Math.sin(a+s*o);for(let t=0;t<=L;t+=.5){p(x+c*t+1,y+n*t,C.pine[0]);p(x+c*t,y+n*t,t>L*.6?C.pine[3]:C.pine[s<0?3:2])}}p(x,y,C.bark[2]);p(x+1,y,C.bark[1]);p(x,y-1,C.bark[3])};
  const lump=(p,x,y,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j*1.3<=r*r)p(x+i,y+j,C.snow[i+j<-r*.5?3:i+j<r*.6?2:1])};
  // the hand. up: how far out of the snow. shut: how far closed. The two at the back are drawn behind you
  const HANDS=[[-13,56,6,0],[13,57,6,0],[-27,47,6.4,1],[31,42,7,1],[2,27,6,1]];
  const hand=(p,up_,shut,front)=>{const a=Math.round(up_*10),b=Math.round(shut*6);if(a<=0)return;const g=stamp(['hand',a,b,front].join(),120,112,T=>{const X=60;HANDS.forEach(([x,h,w,z],i)=>{if(z!==front)return;const e=cl(a/10*1.35-i*.07),H=h*e,c=b/6,G=GY+5,q=i===4?[[X+x,G+6,w],[X+x+2,G-H*.5,w],[X+x+mix(4,1,c),G-H*mix(.85,.8,c),w*.7],[X+x+mix(6,-7,c),G-H*mix(1.08,.62,c),w*.36]]:[[X+x,G+6,w],[X+x*mix(1.2,1.12,c),G-H*.52,w*.86],[X+x*mix(1.36,.8,c),G-H*mix(.86,.98,c),w*.68],[X+x*mix(1.42,.02,c),G-H*mix(1.14,.8,c),w*.34]];
        tube(T,q,z?C.bark:[C.bark[0],C.bark[0],C.bark[1],C.bark[2]],1,(x,y,n,t,v)=>{const g=(v*2.3+Math.sin(t*15)*.5+9)%1;return(z?C.bark:[C.bark[0],C.bark[0],C.bark[1],C.bark[2]])[Math.max(0,Math.min(3,n-(g<.24?1:0)))]});for(const j of[1,2])T.blob([[q[j][0]-1,q[j][1],q[j][2]*1.12,q[j][2]*.95,z?C.bark:[C.bark[0],C.bark[0],C.bark[1],C.bark[2]]]],0);
        {const t=q[3],v=q[2],L=Math.hypot(t[0]-v[0],t[1]-v[1])||1;tube(T,[[t[0],t[1],w*.42],[t[0]+(t[0]-v[0])/L*4,t[1]+(t[1]-v[1])/L*4,.8]],z?C.pale:[C.pale[0],C.pale[0],C.pale[1],C.pale[2]],1)}
        if(z&&e>.6)T.blob([[q[1][0]-2,q[1][1]-2,3.6,2.4,C.moss],[q[1][0]+1,q[1][1]-1,2.6,2,C.moss]],1);if(e>.8){const t=q[2];T.map(i%2?['..l.','.lL.','l...']:['.l..','.Ll.','...l'],{l:C.pine[3],L:C.pine[2]},t[0]+(i%2?3:-6),t[1]-6,1)}});if(front&&a>4){const h=(a-4)/6*5;tube(T,[[X-30,GY+6,4+h*.3],[X-16,GY+7-h*.6,4+h*.4],[X+2,GY+7-h*.4,4+h*.5],[X+18,GY+7-h*.7,4+h*.4],[X+33,GY+6,4+h*.3]],C.bark,1,(x,y,n,t,v)=>C.bark[Math.max(0,Math.min(3,n-(((v*2.3+Math.sin(t*22)*.7+9)%1)<.26?1:0)))])}for(let y=GY+6;y<112;y++)T.g[y].fill(null)});show(p,g,HX-60,0)};
  const HT=k=>[k<22?0:k<33?.24+(k%4<2?.03:0):k<37?mix(.3,1,(k-32)/4):k<53?1:Math.max(0,1-(k-52)/6),k<38?0:k<41?[.45,1,1][k-38]:k<50?1:Math.max(0,1-(k-49)/4)];
  BOSS_BACK.bonsai=function(p,mv,k){if(mv==='root'){const[a,b]=HT(k);hand(p,a,b,0)}};
  const TINY=['......wwww........','....gwwwwwg.......','...gGGGGGGgd......','...ddggggddd.ww...','......bB...gwwwg..','.ww...bB..dgGGgd..','gwwwg.bBbbbdddd...','gGGgdbbB..........','.dddnnnnB.........','...n1234nB........','...n5678nB........','..BBnnnnBb........','....yyybbB........','UUUyYyyUUUUUUUUU..','uuuuyYuuuuuuuuu...','.uuuuyuuuuuuuu....'];
  const TE={shut:'bbbbnnnn',open:'ekkeekke',right:'eekkeekk',squint:'nnnnekke'};
  const tiny=(p,x,y,eye,run)=>{const g=stamp(['tiny',eye,run].join(),26,26,T=>{const L=[[4,0],[7,1],[12,0],[15,1]];for(const[a,z]of L){const h=run<0?0:(run%2===z?2:0),d=run<0?0:(run%2===z?-1:1);T.part([[a,18,C.bark[1]],[a+1,18,C.bark[2]],[a+d,19,C.bark[1]],[a+1+d,19,C.bark[2]],...(h?[]:[[a+d,20,C.bark[1]],[a+1+d,20,C.bark[2]],[a-1+d,21,C.bark[1]],[a+d,21,C.bark[2]],[a+1+d,21,C.bark[2]]])],1)}
      T.map(TINY.map(r=>r.replace(/[1-9]/g,c=>TE[eye][c-1])),{w:'#ffffff',G:C.pine[3],g:C.pine[2],d:C.pine[1],n:C.bark[0],b:C.bark[1],B:C.bark[2],y:C.moss[1],Y:C.moss[2],u:C.blue[1],U:C.rim[2],e:C.amber[2],k:C.ink},3,2,1)});show(p,g,x-12,y-21)};
  const Z=['zzzz','..z.','.z..','zzzz'];
  BOSS_FX.bonsai=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=X0,SN=BC.snow,PN=C.pine;
    if(mv==='arrive'){for(let i=0;i<4;i++){const t=i*9+6,cx=x+75-i*25;for(const s of[-1,1]){puff(p,k-t,cx+s*34,GY,11,SN,i*3+s);puff(p,k-t-1,cx+s*50,GY,7,SN,i*3+s+9)}ring(p,k-t,cx,GY+3,20,70,SN,.12,8);
        for(let j=0;j<5;j++){const q=k-t-j*.6;if(q>=0&&q<14){const X=cx-40+j*21,Y=GY-76+(j*37%22)+q*q*.7;if(Y<GY+2)lump(p,X,Y,2+(j%2))}}
        // the whole glasshouse feels it
        for(let j=0;j<9;j++){const q=k-t-j%3;if(q>=0&&q<11){const X=8+j*23+i*5;p(X,q*q*.9,'#ffffff');p(X,q*q*.9-2,C.snow[1])}}}
      for(let i=0;i<14;i++){const q=k-37-fxRand(i,41)*9;if(q>=0&&q<15){const X=x-52+i*7.6,Y=GY-78+fxRand(i,42)*34+q*q*(.5+fxRand(i,43)*.4);if(Y<GY)lump(p,X,Y,3+(i%2));}puff(p,k-46-i*.5,x-52+i*12,GY+1,6,SN,i+30)}
      for(const s of[-1,1])puff(p,k-37,x+s*44,GY,14,SN,s+50);
      ring(p,k-57,x-10,GY-49,8,56,C.amber,1,9);star(p,k-57,x-10,GY-49,17,C.amber);glint(p,k-60,x-13,GY-52,5,C.amber)}
    if(mv==='idle'){const q=k%M.len;
      // asleep
      for(let i=0;i<3;i++){const u=q-36-i*8;if(u>=0&&u<22&&q<66){const X=x-36-u*.7+Math.sin(u*.3)*3,Y=GY-46-u*1.5;Z.forEach((r,j)=>[...r].forEach((c,n)=>{if(c==='z'){p(X+n+1,Y+j+1,C.ink);p(X+n,Y+j,'#ffffff')}}))}}
      if(q>=46&&q<56)bits(p,q-46,x+13,GY-28,8,C.water,{sp:1.6,up:1.6,seed:3,life:9});if(q>=58&&q<69)bits(p,q-58,x+32,GY-28,10,C.water,{sp:1.8,up:1.8,seed:5,life:10});
      const u=q-54;if(u>=0&&u<11)lump(p,x-28,GY-73+u*u*.36,3.4);puff(p,q-65,x-28,GY-39,8,SN,4);bits(p,q-65,x-28,GY-40,12,SN,{sp:3,up:1.6,seed:8,life:12});
      // the lamp in the little house never goes out
      if(q%32<20)glint(p,(q%32)>>2,x-32,GY-31,2,C.amber)}
    if(mv==='needles'){for(let i=0;i<16;i++){const q=k-6-fxRand(i,31)*6;if(q>=0&&q<16){const X=x-46+i*7+q*(fxRand(i,32)*3-.6),Y=GY-84+fxRand(i,33)*34-q*(1+fxRand(i,34)*3)+q*q*(.45+fxRand(i,35)*.3);if(Y<GY)lump(p,X,Y,2+(i%3))}}puff(p,k-6,x-30,GY-70,9,SN,3);puff(p,k-6,x+6,GY-88,11,SN,5);puff(p,k-7,x+34,GY-74,9,SN,7);
      if(k>=10&&k<19)for(let i=0;i<8;i++){const a=fxRand(i,k)*6.28,R=1+fxRand(i,k+3)*4,X=x+[-28,-6,18,34,40][i%5],Y=GY-[62,84,86,68,50][i%5];for(let j=0;j<4;j++)p(X+Math.cos(a)*(16+j),Y+Math.sin(a)*(9+j),'#ffffff')}
      // away they go
      for(let i=0;i<44;i++){const q=k-20-(i%5)*.5;if(q<0||q>6)continue;const X=x-40+fxRand(i,1)*70-q*(13+i%4),Y=GY-52-fxRand(i,2)*34-q*(11+i%5*2);pair(p,X,Y,.75+fxRand(i,3)*.2,11);for(let j=0;j<8;j+=2)p(X+10+j,Y+9+j,PN[3])}
      if(k>=20&&k<27)for(let i=0;i<3;i++){const q=k-20;for(let a=-2.7;a<-.9;a+=.02){const R=62+i*7+q*5;if((a*50|0)%7<5-q*.7)p(x-6+Math.cos(a)*R*.95,GY-12+Math.sin(a)*R,i===1?'#ffffff':PN[3])}}
      // their shadows first
      if(k>=30&&k<44)for(let i=0;i<12;i++){const X=4+i*7;if(k-30>(12-i)*.6)for(let d=-2;d<=2;d++)if((X+d)%2)p(X+d,GY+3+(i*5)%7,'#9db4dc')}
      for(let i=0;i<54;i++){const X=94-i*1.75+(fxRand(i,4)-.5)*12,land=35+i*.27+fxRand(i,5)*2,q=k-land,Y=GY+1+(i*7)%9;if(q<-8||q>22+i%5)continue;const a=-1.25+(fxRand(i,6)-.5)*.16;if(q<0){const X_=X-q*4.4,Y_=Y+q*13.5;pair(p,X_+3.6,Y_-11,Math.PI+a,12);for(let j=0;j<12;j+=2)p(X_+6+j*.33,Y_-14-j,'#ffffff')}
        else{const w=q<4?Math.sin(q*2.4+i)*.16*(1-q/4):0,dn=q>17?(q-17)*3:0,A=a+w,bx=X,by=Y;for(const s of[-1,1]){const c=Math.cos(A+s*.12),n=Math.sin(A+s*.12);for(let t=dn;t<=11;t+=.5){p(bx+c*(t-dn)+1-s*(11-t)*0,by+n*(t-dn),PN[0]);p(bx+c*(t-dn),by+n*(t-dn),s<0?PN[3]:PN[2])}}if(!dn)p(bx+Math.cos(A)*11,by+Math.sin(A)*11,C.bark[2]);if(q<2)for(const s of[-1,1]){p(bx+s*(2+q*2),by-1-q,'#ffffff');p(bx+s*(3+q*2),by,'#ffffff')}}}
      star(p,k-42,HX+2,GY-26,22,[PN[1],PN[2],PN[3],'#ffffff']);for(let i=0;i<4;i++)puff(p,k-38-i*2,82-i*22,GY+3,8,SN,i+2);
      if(k>=57&&k<66)for(const[a,b]of[[-43,56],[-22,75],[2,88],[24,77],[34,58]])star(p,k-57-(b%3),x+a-1,GY-b-2,12,[PN[2],PN[3],'#ffffff','#ffffff'],b);
      for(let i=0;i<9;i++){const q=k-60-i*.6;if(q>=0&&q<9)lump(p,x-46+i*11,GY-104+q*4+((i*17)%14),1.4)}}
    if(mv==='root'){const fx=x-42;puff(p,k-5,fx,GY,8,SN,2);
      if(k>=7&&k<15)glint(p,k-8,x-11,GY-50,4,C.amber);
      if(k>=14&&k<20)for(let i=-4;i<=4;i++)for(let j=0;j<12-(k-14)*2;j++)p(fx+i*(3+(k-14)*1.6),GY-j-Math.abs(4-Math.abs(i))*2-(k-14)*2,j%3?'#ffffff':C.snow[1]);
      puff(p,k-14,fx-8,GY,14,SN,4);puff(p,k-14,fx+10,GY,14,SN,5);puff(p,k-15,fx,GY-6,12,SN,6);ring(p,k-14,fx,GY+3,6,60,SN,.14,9);
      bits(p,k-14,fx,GY-2,22,[...SN,C.bark[2]],{sp:4.6,up:3,g:.4,seed:4,life:16});
      // quiet. Then something knocks, from below: five small lumps in the snow, all round you
      HANDS.forEach(([a,,w],i)=>{const q=k-18-i*.9;if(q>=0&&k<35){const h=Math.min(6,q*1.6)+(k%3===0?1:0),X=HX+a;for(let d=-8;d<=8;d++){const t=h*(1-(d/8)**2);for(let j=0;j<t;j++)p(X+d,GY+5-j,j>t-1.6?'#ffffff':C.snow[d<2?2:1])}for(let d=-3;d<=3;d+=2)p(X+d*2,GY+6,C.snow[0])}bits(p,k-22-i,HX+a,GY,6,SN,{sp:2,up:1.6,seed:i,life:9})});
      const[a,b]=HT(k);hand(p,a,b,1);if(a>.4)for(let X=1;X<=72;X++){const h=3+Math.sin(X*.55)*1.4+Math.sin(X*.23+2)*1.3;for(let y=GY+7-h;y<=GY+7;y++)p(X,y,y<GY+8.4-h?'#ffffff':C.snow[2])}
      HANDS.forEach(([a,,w],i)=>{puff(p,k-33,HX+a,GY+3,9,SN,i+12);puff(p,k-53-i%2,HX+a,GY+3,7,SN,i+22)});bits(p,k-33,HX,GY,30,SN,{sp:5,up:4,g:.4,seed:7,life:18});
      star(p,k-39,HX+2,GY-26,27,C.amber,.3);ring(p,k-39,HX,GY-24,20,54,SN,1,7);bits(p,k-39,HX,GY-26,18,C.bark,{sp:5,up:2,seed:9,life:12});
      if(k>=40&&k<50)for(let i=0;i<6;i++){const g=i*1.05+k*.1,R=39+(k%3);for(let j=0;j<6;j++)p(HX+Math.cos(g)*(R+j),GY-26+Math.sin(g)*(R+j)*.8,j<3?'#ffffff':C.amber[2])}
      puff(p,k-60,fx,GY,13,SN,8);bits(p,k-60,fx,GY,14,SN,{sp:3.6,up:3,g:.4,seed:12,life:14});puff(p,k-66,fx-6,GY,10,SN,14)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<26){star(p,k,x-22,GY-46,16,C.amber);bits(p,k,x-16,GY-48,20,[...C.bark.slice(1),C.moss[2]],{sp:4,up:1.6,seed:3});bits(p,k,x+24,GY-28,18,C.water,{sp:3.4,up:3,g:.4,seed:6,life:15});
      for(let i=0;i<14;i++){const q=k-fxRand(i,51)*4;if(q>=0&&q<15){const X=x-46+i*7.6+q*(fxRand(i,52)*4-1),Y=GY-80+fxRand(i,53)*34-q*(1+fxRand(i,54)*4)+q*q*(.5+fxRand(i,55)*.3);if(Y<GY)lump(p,X,Y,2+(i%3))}}for(let i=0;i<9;i++){const q=k-i*.4;if(q>=0&&q<22){const X=x-40+i*10+Math.sin(q*.4+i)*4,Y=GY-66+((i*23)%20)-Math.min(q,4)*3+Math.max(0,q-3)*3.4;if(Y<GY)pair(p,X,Y,q*.3+i,8,.2)}}
      if(mv==='stun'&&k>5&&k<24)for(let i=0;i<4;i++){const a=k*.33+i*1.571;pair(p,x-12+Math.cos(a)*24-4,GY-70+Math.sin(a)*5,a*.5+.4,8,.22)}}
    if(mv==='escape'){// a yawn, and the breath of it
      for(let i=0;i<4;i++)puff(p,k-24-i*3,x-26-i*7,GY-34-i*2,5+i,SN,i+3);
      [36,42,48].forEach((t,i)=>{const R=[44,30,20][i];for(const s of[-1,1])puff(p,k-t,x+s*R,GY,13-i*2,SN,i*4+s+20);puff(p,k-t,x,GY-R,13-i*2,SN,i+30);ring(p,k-t,x,GY-R*.7,R*1.2,R*.4,C.amber,1,5);bits(p,k-t,x,GY-R,16,[PN[2],PN[3],...SN],{sp:4,up:2,seed:i+4,life:14})});
      if(k>=54&&k<98){const q=k-54,sh=(X,w)=>{for(let i=-w;i<=w;i++)for(let j=0;j<2;j++)if((i+j)%1===0)p(X+i,GY+2+j,'#9db4dc')};
        if(q<26){const sq=q<2?1:0,e=q<8?'shut':q<10?'squint':q<12?'shut':q<18?'open':q<23?'right':'open';sh(x,10);tiny(p,x,GY+2+sq,e,-1);if(q>=12&&q<18)glint(p,q-12,x-7,GY-10,2,C.amber);if(q>=20&&q<25){for(let j=0;j<4;j++)p(x-1,GY-28+j,C.ink),p(x,GY-28+j,'#ffffff');p(x-1,GY-22,C.ink);p(x,GY-22,'#ffffff')}}
        else{const u=q-26,X=x+(u<3?-u:-3+(u-3)*5),Y=GY+2-Math.abs(Math.sin(u*1.2))*4;sh(X,8);tiny(p,X,Y,'right',u>>1&1?1:0);for(let i=0;i<4;i++)puff(p,u-3-i*3,x+i*15,GY,5,SN,i)}}}
  };
}
