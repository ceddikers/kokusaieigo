'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'),require('../raid-stage.js'));
// ---- The eight-headed ice serpent (raid): the Yamata no Orochi, frozen in a mountain lake for a thousand years and now half thawed.
// Eight heads on one body, and they have had a thousand years to get tired of each other. A torii and a few cedars are still caught
// on its back, and the old sword it swallowed shines in the clear ice where the eight necks meet.
{
  const W=RAID_W,H=RAID_H,G=RAID_G,TAU=Math.PI*2,D=Math.PI/180,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mx=(a,b,u)=>a+(b-a)*u,ez=u=>u*u*(3-2*u);
  const C={jade:['#123a55','#1c7078','#3fb295','#b0f2c6'],mid:['#13305a','#1c5a78','#36958f','#86d8b8'],far:['#16275a','#234a7c','#3a7698','#6cb0b4'],
    belly:['#84587a','#cf9c94','#f4dabb','#fffbe6'],bellyM:['#6a5282','#b0889a','#dcbfb4','#f6e6d2'],bellyF:['#4a4a80','#7a72a2','#a89cb8','#d0c6d2'],
    ice:['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'],iceD:['#1d5a9e','#3a93d2','#74cdf2','#d8f6ff'],gold:['#94501a','#e8a02c','#ffd95e','#fffbd8'],
    bone:['#7a6488','#c4aeb4','#f0e2cc','#ffffff'],red:['#6e1626','#b42a34','#ea5840','#ffa878'],straw:['#7a5630','#b98d4c','#e6c47c','#fff2bc'],
    fur:['#8f9cc8','#cdd8f0','#f4f8ff','#ffffff'],plum:['#43205c','#7a3a94','#b868c8','#eab0f0'],amber:['#8a3f14','#d9761e','#ffae3c','#ffe08a'],pink:['#7a2448','#cc4a78','#ff8aa4','#ffd0d8'],mint:['#1a6a6a','#3cb8a4','#8cf0c8','#e2fff0'],blue:['#26408c','#4a72cc','#86b0f4','#d2e6ff'],
    cedar:['#0f2a38','#1a4a48','#2f7258','#6cae80'],mouth:['#3a0c22','#6e1c36','#a83a50','#e88a90'],ink:'#170e22'};
  const _mix={},mix=(a,b,u)=>{const k=a+b+u;return _mix[k]||(_mix[k]='#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u).toString(16).padStart(2,'0')).join(''))};
  const tone=l=>l>.8?3:l>.3?2:l>-.12?1:0,lit=(nx,ny)=>-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-nx*nx-ny*ny));

  // a fast sheet the size of the picture: open a part, put pixels, close it (sep darkens what lies round it)
  const own=new Int32Array(W*H),near=new Float32Array(W*H),idx=new Int32Array(W*H);let gen=0;
  function sheet(){
    const g=new Array(W*H).fill(null),tmp=new Array(W*H);let list=[];
    const S={g,open(){gen++;list=[];return S},
      put(x,y,c){x=Math.round(x);y=Math.round(y);if(!c||x<1||y<1||x>W-2||y>H-2)return S;const k=y*W+x;tmp[k]=c;if(own[k]!==gen){own[k]=gen;list.push(k)}return S},
      shut(sep=0){const l=list;if(sep){const e=new Set();for(const k of l)for(const d of[-1,1,W,-W])if(own[k+d]!==gen)e.add(k+d);for(const k of e)if(g[k])g[k]=pxEdge(g[k])}for(const k of l)g[k]=tmp[k];return S},
      part(px,sep){S.open();for(const q of px)S.put(q[0],q[1],q[2]);return S.shut(sep)},
      poly(P,f,sep){const ys=P.map(q=>q[1]),xs=P.map(q=>q[0]);S.open();for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++)for(let x=Math.floor(Math.min(...xs));x<=Math.max(...xs);x++){let inn=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y+.5!==d>y+.5&&x+.5<(c-a)*(y+.5-b)/(d-b)+a)inn=!inn}if(inn)S.put(x,y,typeof f==='function'?f(x,y):f)}return S.shut(sep)},
      blob(x,y,rx,ry,R,sep,paint){S.open();for(let b=Math.floor(y-ry);b<=y+ry+1;b++)for(let a=Math.floor(x-rx);a<=x+rx+1;a++){const u=(a-x)/rx,v=(b-y)/ry;if(u*u+v*v>1)continue;const t=tone(lit(u,v));S.put(a,b,paint&&paint(a,b,t)||R[t])}return S.shut(sep)},
      map(rows,keys,x,y,sep,flip){S.open();rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')S.put(x+(flip?r.length-1-i:i),y+j,keys[c])}));return S.shut(sep)},
      // a tapering spike with a lit side
      spike(x,y,len,w,a,R,sep){const ux=cos(a*D),uy=sin(a*D),n=Math.ceil(len+w);S.open();for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const t=i*ux+j*uy,d=-i*uy+j*ux;if(t<0||t>len)continue;const h=w/2*(1-t/len);if(Math.abs(d)>h+.2)continue;const s=uy*d*-1*-.45+ -ux*-1*d*-.68;S.put(x+i,y+j,R[s>h*.25?3:s>-h*.3?2:1])}return S.shut(sep)},
      done(clip=G+3){const o=Array.from({length:H},(_,y)=>g.slice(y*W,y*W+W));for(let y=clip;y<H;y++)o[y].fill(null);for(let y=1;y<Math.min(clip,H-1);y++)for(let x=1;x<W-1;x++)if(!g[y*W+x]){const k=y*W+x,n=(y+1<clip&&g[k+W])||g[k-1]||g[k+1]||g[k-W];if(n)o[y][x]=pxEdge(n)}return o}};
    return S;
  }

  // ---- necks: a curve from the body (b, leaving at angle ba) to the head's joint (e, arriving along angle ea)
  function curve(b,ba,l0,e,ea,l1){
    const p=[b,[b[0]+cos(ba*D)*l0,b[1]+sin(ba*D)*l0],[e[0]+cos(ea*D)*l1,e[1]+sin(ea*D)*l1],e],o=[];let L=0,X=b[0],Y=b[1],n=0;
    for(let i=0;i<=400;i++){const t=i/400,u=1-t,x=u*u*u*p[0][0]+3*u*u*t*p[1][0]+3*u*t*t*p[2][0]+t*t*t*p[3][0],y=u*u*u*p[0][1]+3*u*u*t*p[1][1]+3*u*t*t*p[2][1]+t*t*t*p[3][1];L+=Math.hypot(x-X,y-Y);if(L>=n||i===400){const dx=x-X,dy=y-Y,m=Math.hypot(dx,dy)||1;o.push({x,y,tx:dx/m,ty:dy/m,d:L});n=L+1}X=x;Y=y}
    if(o.length>1){o[0].tx=o[1].tx;o[0].ty=o[1].ty}return o;
  }
  // skin: scales on the back, pale scutes on the belly (side: which side the belly is on), an old casing of ice near the body
  function neck(S,q,o){
    const{r0,r1,R=C.jade,B=C.belly,side=1,cased=0,seed=1,spine=1,sep=1,snow=1}=o,L=q[q.length-1].d||1,rad=d=>r0+(r1-r0)*Math.pow(cl(d/L),.75);
    if(spine)for(let d=cased*.7+6;d<L-3;d+=7.5){const s=q[Math.min(q.length-1,Math.round(d))],r=rad(d),a=Math.atan2(-s.tx*-side,-s.ty*side*1)/D;const nx=-s.ty*side,ny=s.tx*side;S.spike(s.x+nx*(r-1.5),s.y+ny*(r-1.5),5.5+r*.28,6,Math.atan2(ny-s.ty*.7,nx-s.tx*.7)/D,R===C.far?C.iceD:C.ice,0)}
    S.open();const id=gen;
    for(let i=0;i<q.length;i++){const s=q[i],r=rad(s.d);for(let y=Math.max(1,Math.floor(s.y-r));y<=Math.min(H-2,s.y+r+1);y++)for(let x=Math.max(1,Math.floor(s.x-r));x<=Math.min(W-2,s.x+r+1);x++){const dd=(x-s.x)**2+(y-s.y)**2;if(dd>r*r)continue;const k=y*W+x,v=dd/(r*r);if(own[k]!==id){S.put(x,y,'#000000');near[k]=v;idx[k]=i}else if(v<near[k]){near[k]=v;idx[k]=i}}}
    const x0=Math.max(1,Math.floor(Math.min(...q.map(s=>s.x))-r0-2)),x1=Math.min(W-2,Math.max(...q.map(s=>s.x))+r0+2),y0=Math.max(1,Math.floor(Math.min(...q.map(s=>s.y))-r0-2)),y1=Math.min(H-2,Math.max(...q.map(s=>s.y))+r0+2);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const k=y*W+x;if(own[k]!==id)continue;
      const s=q[idx[k]],r=rad(s.d),ox=x-s.x,oy=y-s.y,nx=s.ty*side,ny=-s.tx*side,v=cl((ox*nx+oy*ny)/r,-1,1),d=s.d+ox*s.tx+oy*s.ty,l=lit(nx*v,ny*v);let t=tone(l+.04),c;
      const jag=cased?cased+(fxRand(Math.round((v+1)*3),seed)-.5)*9+Math.abs(v)*4:0;
      if(d<jag){const sh=((x+y*2+seed*7)%23+23)%23;t=Math.min(3,t+(sh<2?1:0));c=d>jag-1.6?C.ice[3]:C.ice[t]}
      else if(v>.34){const seam=((d%4.6)+4.6)%4.6<1.15;c=B[seam?Math.max(0,t-1):t];if(v<.46)c=B[0]}
      else{const th=Math.asin(v)*r/3.1,row=Math.floor(d/4.2),fr=d/4.2-row,cc=th+(row&1)*.5,f=cc-Math.floor(cc);if(fr<.3&&f>.2&&f<.8)t=Math.max(0,t-1);else if(t===2&&fr>.55&&f>.35&&f<.6)t=3;c=R[t]}
      if(snow&&d>=jag&&ny*v<-.62&&v<.3&&fxRand(Math.floor(d/9),seed+4)<.55*snow&&fxRand(Math.floor(d/2.2),seed+5)<.85)c=ny*v<-.86?'#ffffff':'#cfe4fb';
      S.put(x,y,c)}
    return S.shut(sep);
  }

  // ---- the heads. Each is drawn in its own terms: f pixels forward of the joint, d pixels down, then turned
  const prof=P=>{const lo=P[0][0],hi=P[P.length-1][0],T=[];for(let x=lo;x<=hi+.01;x+=.25){let i=0;while(i<P.length-2&&P[i+1][0]<x)i++;const[a,b]=P[i],[c,d]=P[i+1],m=j=>{const p=P[Math.max(0,j-1)],q=P[Math.min(P.length-1,j+1)];return(q[1]-p[1])/(q[0]-p[0]||1)},h=c-a,t=(x-a)/h,t2=t*t,t3=t2*t;T.push((2*t3-3*t2+1)*b+(t3-2*t2+t)*h*m(i)+(-2*t3+3*t2)*d+(t3-t2)*h*m(i+1))}return x=>x<lo||x>hi?null:T[Math.round((x-lo)*4)]};
  const TOP=prof([[-9,0],[-7,-5],[-3,-8.5],[2,-10],[7,-9],[10,-6],[14,-4.8],[18,-5.4],[22,-6.4],[25,-5],[27,-2],[28,1]]),BOT=prof([[-9,2],[-7,6],[-2,7.4],[3,6],[8,3.8],[14,2.8],[20,3.2],[25,4],[27,3],[28,1]]);
  const JT=prof([[-5,4],[1,4.4],[6,3.8],[14,2.8],[21,3],[24,4.4]]),JB=prof([[-5,7],[1,10.4],[8,10.2],[16,8.6],[21,7.4],[24,4.8]]);
  const EYE={open:['kkkkkk.','kyrkryk','kyrkryk','.kyyyk.','..kkk..'],glare:['kk.....','kkkkk..','krkkykk','.krryyk','..kkkk.'],shut:['.......','.......','k.....k','.kk.kk.','..kkk..'],half:['.......','kkkkkkk','kggggck','.kkryk.','..kkk..'],
    wide:['.kkkkk.','kyyyyyk','kyrkryk','kyrkryk','kyyyyyk','.kkkkk.'],hurt:['k...k..','.kk..k.','...kk..','.kk..k.','k...k..'],happy:['.......','..kkk..','.kk.kk.','k.....k','.......'],up:['.kkkkk.','kyrkryk','kyyryyk','kyyyyyk','.kkkkk.'],
    left:['.kkkkk.','kyyyyyk','krkyyyk','krkyyyk','kyyyyyk','.kkkkk.'],right:['.kkkkk.','kyyyyyk','kyyyrkk','kyyyrkk','kyyyyyk','.kkkkk.'],wise:['ffffff.','.kkkkkf','kyrkykk','.kkkkk.']};
  const KIND=[ // k: size, sn: how long the snout is, hair: the mane
    {k:1.16,sn:1,hair:C.fur,R:C.jade,B:C.belly,beard:1,horn:19},           // 0 the elder: a beard, long brows, whiskers
    {k:1.08,sn:.9,hair:C.red,R:C.jade,B:C.belly,horn:15},                   // 1 the hunter: always looking at the class
    {k:1.1,sn:.72,hair:C.amber,R:C.jade,B:C.belly,horn:15,broken:1},        // 2 the brawler: a broken horn, a scar, a chipped tooth
    {k:.84,sn:.62,hair:C.mint,R:C.mid,B:C.bellyM,horn:6,big:1},               // 3 the little one: everything is new to it
    {k:1,sn:.86,hair:C.plum,R:C.mid,B:C.bellyM,horn:13},                   // 4 and 5 the quarrellers
    {k:1,sn:.78,hair:C.pink,R:C.jade,B:C.belly,horn:12},
    {k:.96,sn:.75,hair:C.blue,R:C.mid,B:C.bellyM,horn:11,block:1},           // 6 the one still frozen in a block of ice
    {k:1.1,sn:.8,hair:C.blue,R:C.jade,B:C.belly,horn:13},                  // 7 the sleeper
  ];
  function head(S,x,y,a,F,K,o={}){
    const{jaw=0,eye='open',tongue=0,glow=0,wag=0}=o,k=K.k,ca=cos(a*D),sa=sin(a*D),fx=-ca*F,fy=sa,dx=sa*F,dy=ca,sn=K.sn||1,at=(f0,d)=>{const f=f0>8?8+(f0-8)*sn:f0;return[x+(f*fx+d*dx)*k,y+(f*fy+d*dy)*k]},ang=t=>{const c=cos(t*D),s=sin(t*D);return Math.atan2(fy*c+dy*s,fx*c+dx*s)/D};
    const R=K.R,B=K.B,hr=K.hair,box=34*k;
    const each=f=>{for(let Y=Math.floor(y-box);Y<=y+box;Y++)for(let X=Math.floor(x-box);X<=x+box;X++){const u=(X-x)/k,v=(Y-y)/k,p=u*fx+v*fy;f(X,Y,p>8?8+(p-8)/sn:p,u*dx+v*dy)}};
    const spk=(f,d,len,w,t,r,sep)=>{const[p,q]=at(f,d);S.spike(p,q,len*k,w*k,ang(t),r,sep)};
    const horn=(f0,d0,len,bend,r,broke)=>{const o=[];let[p,q]=at(f0,d0),t=ang(broke?-128:-140);const n=broke?len*.42:len;for(let i=0;i<=n*k;i+=.5){const u=i/(len*k),w=(2.7*(1-u)+.55)*k;t+=bend*F*.5/k;p+=cos(t*D)*.5;q+=sin(t*D)*.5;for(let b=-w;b<=w;b+=.5)for(let c=-w;c<=w;c+=.5)if(b*b+c*c<=w*w)o.push([p+c,q+b,r[Math.floor(i/3)%2&&b+c>-w*.8?1:b+c<-w*.4?3:b+c<w*.5?2:1]])}
      if(broke)for(const s of[-1.6,0,1.6])o.push([p+s,q-1-Math.abs(s),r[3]],[p+s,q-2,r[2]]);S.part(o,1)};
    // the far horn, then the mane behind the cheek
    horn(0,-8,K.horn*.85,1.6,[C.bone[0],C.bone[0],C.bone[1],C.bone[2]]);
    for(const[f,d,l,w,t]of[[-6,-5,15,8,-158],[-7,-1,17,9,-176],[-7,3,16,9,166],[-5,6,13,8,148],[-1,8,9,7,128]])spk(f,d,l,w,t+wag*(l>14?1:.6),hr,0);
    // the lower jaw on its hinge, and what is inside the mouth
    const jc=cos(jaw*D),js=sin(jaw*D);
    if(jaw>4){const P=[at(0,4),at(10,3),at(25,3.4),at(1+(23-1)*jc-(4-4.4)*js,4.4+(23-1)*js+(4-4.4)*jc),at(1+(8-1)*jc-(6)*js,4.4+(8-1)*js+3*jc)];
      S.poly(P,(X,Y)=>{const u=(X-x)/k,v=(Y-y)/k,f=u*fx+v*fy;return glow>.5?(f<10?C.ice[3]:f<18?C.ice[2]:C.ice[1]):glow>0?(f<9?C.ice[2]:C.ice[0]):f<6?C.mouth[0]:C.mouth[1]},0);
      if(!glow){const o=[];for(let i=4;i<17;i+=.5){const u=i/17,f=1+i*jc*1,d=5.2+i*js*.82-sin(u*3)*1.6;const[p,q]=at(f,d);o.push([p,q,C.mouth[3]],[p,q+1,C.mouth[2]])}S.part(o,0)}}
    S.open();each((X,Y,f,d)=>{const u=f-1,v=d-4.4,f2=1+u*jc+v*js,d2=4.4-u*js+v*jc,t0=JT(f2),t1=JB(f2);if(t0==null||d2<t0||d2>t1)return;const w=(d2-t0)/(t1-t0||1),n=w*1.5-.5;S.put(X,Y,B[tone(lit(dx*n,dy*n)-.06)])});S.shut(1);
    if(jaw>4&&!K.big)for(const f of[7,12,17,21]){const u=f-1,p=1+u*jc+1.2*js,q=4.4+u*js-1.2*jc-.2;spk(p,q,4.2,3.4,jaw-88,C.fur,0)}
    // skull and snout
    S.open();each((X,Y,f,d)=>{const t0=TOP(f),t1=BOT(f);if(t0==null||d<t0||d>t1)return;const w=(d-t0)/(t1-t0||1);let nd=w*1.75-1,nf=f>20?(f-20)/9:f<-4?(f+4)/7:0;const cheek=Math.hypot((f-1)/8,(d-2)/6);if(cheek<1&&d>0)nd=(d-1)/6*.7;
        nf=cl(nf,-.8,.8);nd=cl(nd,-.92,.92);const l=lit(fx*nf+dx*nd,fy*nf+dy*nd);let t=tone(l+.03);if(f>5&&d>t1-1.9)return S.put(X,Y,B[Math.max(1,Math.min(3,t+1))]);
        const row=Math.floor((d+20)/3),q=((f+40+(row&1)*2)%4+4)%4;if(f<12&&d>-6&&d<5&&q<1&&((d+20)%3)<1.2)t=Math.max(0,t-1);S.put(X,Y,R[t])});S.shut(1);
    // upper teeth: two fangs and a few small ones
    for(const[f,l]of K.big?[[21,2.6]]:[[22.5,K.broken?3:6],[17,3.4],[12.5,4.2]])spk(f,3.2,l,3.4,90,C.fur,0);
    // nostril and whisker
    {const[p,q]=at(23,-2.6);S.part([[p,q,C.ink],[p+F,q,C.ink],[p,q-1,R[3]],[p+F,q-1,R[3]]],0)}
    if(K.broken){const o=[];for(let i=-3;i<=4;i+=.5){const[p,q]=at(12.5-i*.35,-3+i);o.push([p,q,'#f6b8a8'])}S.part(o,0)}
    // brow ridge, eye
    {const[p,q]=at(6,-7.4);S.blob(p,q,6.4*k,3*k,R,0,(X,Y,t)=>R[Math.min(3,t+1)])}
    {const E=EYE[eye]||EYE.open,[p,q]=at(6.6,-3.6),big=K.big&&eye!=='shut';S.map(E,{k:C.ink,y:'#ffe060',r:'#ff4a26',g:R[1],c:R[2],f:C.fur[2]},Math.round(p)-3,Math.round(q)-Math.floor(E.length/2),big?1:0,F<0)}
    if(K.beard){ // long white brows and a beard with a tie in it
      for(const[f,d,l,t]of[[9,-8,8,-150],[6,-9.4,11,-164],[3,-9,12,-172]])spk(f,d,l,4,t+wag*.5,C.fur,0);
      const j=(f,d)=>{const u=f-1,v=d-4.4;return[1+u*jc-v*js,4.4+u*js+v*jc]};for(const[f,l,w,t]of[[4,13,7,108],[8,18,8,100],[13,22,8,95],[17,18,7,86],[20,12,6,78]]){const[p,q]=at(...j(f,8.4));S.spike(p,q,l*k,w*k,mx(ang(t),90+wag*.4,.7),C.fur,0)}
    }
    horn(-3,-8,K.horn,1.5,C.bone,K.broken);
    {const o=[];let[p,q]=at(24,1),t=ang(150);for(let i=0;i<(K.beard?20:12)*k;i++){t+=(K.beard?-3.2:-5)*F+wag*.12;p+=cos(t*D);q+=sin(t*D);o.push([p,q,i<3?hr[1]:hr[2]])}S.part(o,0)}
    if(tongue){const o=[];for(let i=0;i<tongue;i++){const[p,q]=at(27+i,2.6+sin(i*.7)*1.2);o.push([p,q,'#e8405a'])}for(const s of[-1,1])for(let i=0;i<3;i++){const[p,q]=at(27+tongue+i,2.6+sin(tongue*.7)*1.2+s*i*.8);o.push([p,q,'#ff7a86'])}S.part(o,0)}
  }

  // ---- things caught in the ice
  function crystal(S,x,y,w,h,lean,R=C.ice,sep=1,seed=0){ // a standing block: three faces and a slanting top
    const tip=[x+lean*h+(fxRand(seed,2)-.5)*w*.5,y-h],l=[x-w/2+lean*h*.72,y-h*(.7+fxRand(seed,3)*.12)],r=[x+w/2+lean*h*.7,y-h*(.62+fxRand(seed,4)*.14)];
    S.poly([[x-w/2,y],l,tip,r,[x+w/2,y]],(a,b)=>{const t=(y-b)/h,u=(a-x-lean*(y-b))/(w/2),e=((a*2+b+seed*5)%19+19)%19;return u<-.42?R[3]:u<.18?(e<2?R[3]:R[2]):u<.62?R[1]:R[0]},sep);
  }
  const floe=(S,x,y,w,h,tilt,seed,R=C.ice)=>{const dx=w/2,s=tilt*w/2;S.poly([[x-dx,y+s],[x-dx*.6,y+s*.6-h*.5],[x+dx*.7,y-s*.7-h*.6],[x+dx,y-s],[x+dx*.9,y-s+h],[x-dx*.8,y+s+h]],(a,b)=>{const m=y+s*-(a-x)/dx;return b<m-h*.05?'#ffffff':b<m+h*.42?'#dff2ff':(a+seed)%7===0?R[2]:R[1]},1)};
  const cedar=(S,x,y,h,l=0)=>{const o=[];for(let j=0;j<h;j++){const w=(j%4)*.5+j*.3;for(let i=-Math.ceil(w);i<=w;i++)if(Math.abs(i)<=w)o.push([x+i+l*(h-j)*.1,y-h+j,j%4===0&&i<1?'#e6f2ff':i<-w*.2?C.cedar[2]:i>w*.4?C.cedar[0]:C.cedar[1]])}o.push([x,y,'#3a2430'],[x,y+1,'#3a2430']);S.part(o,1)};
  function torii(S,x,y,a){ // a real shrine gate, no bigger than a head; one end of its top beam has snapped and hangs
    const ca=cos(a*D),sa=sin(a*D),P=(u,v)=>[x+u*ca-v*sa,y+u*sa+v*ca],bar=(u0,v0,u1,v1,w0,w1,f,sep)=>{const dx=u1-u0,dy=v1-v0,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;S.poly([P(u0+nx*w0,v0+ny*w0),P(u1+nx*w1,v1+ny*w1),P(u1-nx*w1,v1-ny*w1),P(u0-nx*w0,v0-ny*w0)],f,sep)};
    const post=(X)=>C.red[2];for(const u of[-9,9]){bar(u,0,u*.92,-25,2,1.6,C.red[1],1);bar(u-.7,-1,u*.92-.7,-25,.7,.6,C.red[3],0);bar(u,1,u,-3,2.2,2.2,C.ink,0)}
    bar(-11,-18,11,-18,1.3,1.3,C.red[2],1);bar(0,-18,0,-24,1.5,1.5,C.gold[2],1);
    bar(-14,-25,9,-26,1.7,1.7,C.red[2],1);bar(-15.5,-28,9,-28.4,1.5,1.4,'#241630',1);bar(-15.5,-30,9,-30.4,1.2,1.1,'#ffffff',0);
    bar(10,-26,17,-19,1.7,1.5,C.red[2],1);bar(11,-29,19,-21.5,1.2,1.2,'#241630',1); // the snapped end
    S.part([[...P(9,-27),C.straw[2]],[...P(10,-25),C.straw[3]]],0);
  }
  function rope(S,a,b,y,sag,sway){ // shimenawa: a twisted straw rope with folded white papers, tied round the block long ago
    const o=[],at=x=>y+sag*(1-((x-(a+b)/2)/((b-a)/2))**2);for(let x=a;x<=b;x+=.4)for(let e=-3.2;e<=3.2;e+=.4){const w=3.2-(Math.abs(x-(a+b)/2)/(b-a))*1.6;if(Math.abs(e)>w)continue;const st=((x+e*1.1)%4.4+4.4)%4.4;o.push([x,at(x)+e,C.straw[st<1.1?0:e>1.3?1:e<-1?3:2]])}S.part(o,1);
    [[a+5,1],[b-6,-1]].forEach(([x0,f],n)=>{const zz=[];for(let j=0;j<13;j++){const w=sway*j*.12*(n?1.2:1),st=Math.floor(j/4);for(let e=0;e<5;e++)zz.push([x0+w+(st%2?f*2:0)+e-2,at(x0)+3+j,j%4===3?'#a9b8dc':e===4?'#dfe8f8':'#ffffff'])}S.part(zz,1)});
  }
  const JEWEL=['..ooo..','.oWWGo.','oWGoGGo','oGGGGGo','.oogGgo','...oGgo','..oGgo.','..ooo..'];
  const SWORD=['....ooo....','...oGgGo...','...ogogo...','....oGo....','....oro....','....oRo....','....oro....','.oo.oGo.oo.','oGGoGWGogGo','.ogGGWGGgo.','..oooWooo..','...owWeo...','...owWeo...','..owwWeeo..','..owwWeeo..','..owwWeeo..','..owwWeeo..','...owWeo...','...owWeo...','...owWeo...','...owWeo...','..owwWeeo..','..owwWeeo..','..owwWeeo..','..owwWeeo..','...owWeo...','...owWeo...','...owWeo...','....oWo....','....oWo....','.....o.....'];
  function heart(S,x,y,g){ // the clear block with the old sword in it: it glows as far as g lets it
    const P=[[x-18,y],[x-23,y-22],[x-16,y-42],[x-3,y-54],[x+11,y-46],[x+20,y-27],[x+17,y]];
    S.poly(P,(a,b)=>{const u=a-x,v=b-(y-25),dist=Math.min(Math.hypot(Math.max(0,Math.abs(u)-1),Math.max(0,Math.abs(v)-15)),Math.hypot(Math.max(0,Math.abs(u)-4),Math.max(0,Math.abs(v+9)-1))),q=(dist-((a+b)%2)*1.5)/(2.6+g*8);
      const L=x-14+Math.abs(b-y+24)*.12,Q=x+11-Math.abs(b-y+26)*.1,edge=((a*2-b+300)%27)<2;
      if(a<L)return b<y-40+(L-a)*2?'#ffffff':edge?'#ffffff':'#c8f2ff';if(a>Q)return edge?C.ice[2]:b<y-30?C.ice[1]:C.ice[0];
      if(q<.5)return'#fff3b8';if(q<1)return'#ffd873';if(q<1.5)return'#ffb978';if(q<2)return'#e8c8b8';return edge?'#d8f6ff':b>y-9?C.ice[1]:'#7fd4f6'},1);
    const o=[];for(const[a,b,c,d]of[[x-3,y-54,x-13,y-40],[x-3,y-54,x+10,y-42],[x-13,y-40,x-14,y],[x+10,y-42,x+10,y]])for(let t=0;t<=1;t+=.03)o.push([mx(a,c,t),mx(b,d,t),t<.7?'#ffffff':C.ice[2]]);S.part(o,0);
    S.map(SWORD,{o:'#8a3c18',g:C.gold[1],G:C.gold[2],W:'#ffffff',w:'#fff0b0',e:'#ffc658',r:'#b42a34',R:'#ea5840'},Math.round(x)-6,Math.round(y)-42,0);
  }

  // ---- the whole serpent. h: for each head its joint (x,y), tilt a, F (1 looks left), the way its neck arrives (ea,l), jaw, eye...
  const BASE=[[232,130,-96,44],[213,132,-112,40],[206,140,-140,30],[222,124,-104,46],[242,126,-86,30],[262,128,-66,34],[280,126,-44,44],[330,142,-150,10]];
  const NUM={dx:0,dy:0,ba:0,l0:1,jaw:0,tongue:0,glow:0,wag:0,bubble:0,chip:0,jx:0,jy:0,up:1};
  const REST=[
    {x:222,y:33,a:4,F:1,ea:58,l:36,eye:'wise',cased:22},{x:164,y:64,a:10,F:1,ea:10,l:30,eye:'glare',jaw:14,cased:20},{x:174,y:99,a:-6,F:1,ea:24,l:20,eye:'open',cased:10},{x:166,y:28,a:-16,F:1,ea:36,l:34,eye:'up',cased:30},
    {x:235,y:61,a:8,F:-1,ea:128,l:20,eye:'glare',jaw:12,cased:20},{x:287,y:59,a:6,F:1,ea:44,l:24,eye:'glare',jaw:4,cased:24},{x:291,y:27,a:0,F:1,ea:22,l:30,eye:'left',jaw:20,cased:52},{x:296,y:113,a:8,F:1,ea:14,l:14,eye:'shut',jaw:3,cased:0}].map(r=>({...NUM,lit:1,ice:0,...r}));
  const FROZEN=K=>({...K,R:['#2f6fae','#62b4e4','#a8e2fb','#f4fdff'],B:['#4a86c0','#8cc8ec','#ccf0fd','#ffffff'],hair:C.ice});
  function neckOf(i,h){const[bx,by,ba,l0]=BASE[i],K=h.ice?FROZEN(KIND[i]):KIND[i];return{q:curve([bx,by+h.sink],ba+h.ba,l0*h.l0,[h.x+h.dx,h.y+h.dy],h.ea,h.l),r0:KIND[i].R===C.jade?8.6:7.4,r1:5.4*K.k,R:K.R,B:K.B,side:h.F,cased:h.cased,seed:i*11+3}}
  const spot=(i,h,f,d)=>{const K=KIND[i],ca=cos(h.a*D),sa=sin(h.a*D),g=f>8?8+(f-8)*(K.sn||1):f;return[h.x+h.dx+(-ca*h.F*g+sa*h.F*d)*K.k,h.y+h.dy+(sa*g+ca*d)*K.k]};
  // (the block of ice and the jewel over it stay inside the picture: on a tall screen there is more sky above row 0)
  const whole=(p,i)=>{const h={...REST[i],sink:p.sink||0,...((p.h||[])[i]||{})};if(KIND[i].block)h.dy=Math.max(h.dy,32-h.y);return h};
  function drawHead(S,i,h){const K=h.ice?FROZEN(KIND[i]):KIND[i];if(h.y+h.dy>172)return;neck(S,neckOf(i,h).q,neckOf(i,h));
    const x=h.x+h.dx,y=h.y+h.dy;head(S,x,y,h.a,h.F,K,h);if(K.block)iceBlock(S,x-7,y-1,h.a,h.chip,h.glow);
    if(h.bubble>.8){const r=h.bubble,[a,b]=spot(i,h,25,1),X=a-r*.7,Y=b-r*.7,o=[];for(let b=-r;b<=r;b+=.5)for(let a=-r;a<=r;a+=.5){const d=Math.hypot(a,b);if(d<=r)o.push([X+a,Y+b,d>r-1?'#6fc0ee':a+b<-r*.75?'#ffffff':'#c8ecfc'])}S.part(o,1)}
    // its jewel hangs in the air over its brow
    if(h.lit>=0){const[a,b]=spot(i,{...h,a:h.a*.4},K.block?-2:5,K.block?-26:-19);S.map(JEWEL,h.lit?{o:'#8a3c18',G:C.gold[2],g:C.gold[1],W:'#ffffff'}:{o:'#24508c',G:C.ice[1],g:C.ice[0],W:C.ice[3]},Math.round(a+h.jx)-3,Math.max(2,Math.round(b+h.jy)-4),1)}}
  function iceBlock(S,x,y,a,chip,glow){ // a rough cube of ice round the head: what is inside shows through, paler
    const ca=cos(a*D),sa=sin(-a*D),P=[[-22,-16],[-13,-21],[12,-20],[20,-13],[21,12],[13,17],[-16,16],[-23,9]].map(([u,v])=>[x+u*ca-v*sa,y+u*sa+v*ca]),g=S.g.slice();
    S.poly(P,(X,Y)=>{const u=(X-x)*ca+(Y-y)*sa,v=-(X-x)*sa+(Y-y)*ca,q=g[Y*W+X],s=((u*1.1+v+90)%40+40)%40,in_=u<17&&v>-15&&v<13;
      if(v<-15.5)return'#ffffff';if(u>17)return C.ice[1];if(v>13)return C.iceD[1];if(q&&in_)return mix(q,glow?'#e8fcff':'#9fe2fb',glow?.4:s<3?.55:.16);if(s<4||s>6&&s<8)return'#e8faff';return glow?'#e0fbff':s>24?'#5fbfee':'#86d6f8'},1);
    const o=[];for(let i=0;i<=1;i+=.03)o.push([mx(P[7][0]+1,P[4][0]-4,i),mx(P[0][1]+4,P[3][1]+4,i)-1,'#ffffff'],[mx(P[4][0]-4,P[4][0]-3,i),mx(P[3][1]+2,P[4][1]+2,i),'#e8faff']);S.part(o,0);
    for(const[u,l]of[[-14,6],[-6,4],[4,8],[11,5]])S.spike(x+u,y+16,l,4,90,C.ice,0);
    if(chip){const o=[];let X=x-20,Y=y-12;for(let i=0;i<chip;i++){X+=1.4;Y+=(fxRand(i,8)-.3)*3;o.push([X,Y,C.ice[0]],[X,Y-1,'#ffffff'])}S.part(o,0)}
  }
  // what lies in front of the class while the necks reach over it: kept for the effects, drawn over the students
  const FRONT=new WeakMap();
  function front(p){if(!FRONT.has(p)){const S=sheet(),o=[];ORDER.forEach(i=>{const h=whole(p,i);if(h.over)drawHead(S,i,h)});S.done(H).forEach((r,y)=>{if(y>88)r.forEach((c,x)=>{if(c&&x<206)o.push(x,y,c)})});FRONT.set(p,o)}return FRONT.get(p)}
  const ORDER=[6,3,0,4,5,1,2,7];
  // sink: how far the body has gone down; ice: the broken ice in front (0 to 1). The gate, the trees and the sword never go under
  function draw(p){
    const{glow=.25,gate=0,sink=0,ice=1,wag=0,gone=0,left=1}=p,S=sheet();if(gone)return S.done();
    const hs=REST.map((r,i)=>whole(p,i)),over=hs.map((h,i)=>h.over?i:-1).filter(i=>i>=0),up=(...l)=>{for(const i of l)if(!over.includes(i))drawHead(S,i,hs[i])},K=sink,floor=Math.min(1,K/46),sunk=K>=100;
    up(6);
    // the great coil behind, with the gate and the trees that grew on it
    if(K<56)neck(S,curve([330,155+K],-112,52,[236,155+K],-74,62),{r0:19,r1:16,R:C.mid,B:C.bellyM,side:1,cased:0,seed:50,spine:1,sep:1,snow:1.6});
    up(3,0);
    if(!sunk){cedar(S,253,Math.min(150,107+K),12,-1);cedar(S,303,Math.min(149,100+K),15,1);cedar(S,310,Math.min(150,104+K),10,1);torii(S,271,Math.min(148,102+K),(-8+gate)*(1-floor));cedar(S,288,Math.min(149,101+K),8,1)}
    up(4,5);
    if(K<50)neck(S,curve([332,122+K],-168,34,[246,160+K],-50,34),{r0:15,r1:13,R:C.jade,B:C.belly,side:1,cased:0,seed:60,spine:1,sep:1,snow:1.4});
    up(1);if(!sunk){crystal(S,256,152+Math.min(K,22),16,38,.12,C.iceD,1,3);crystal(S,203,152+K,15,32,-.2,C.iceD,1,5)}up(2);
    if(!sunk){const d=Math.min(K,24);heart(S,229,153+d,glow);rope(S,208,250,102+d,4,wag)}
    up(7);for(const i of over)drawHead(S,i,hs[i]);
    // broken ice along the front, and snow blown against it
    if(ice>0){for(const[x,w,hh,l,s]of[[198,12,21,-.3,1],[272,13,17,.1,2],[262,10,12,-.1,3],[314,13,27,-.12,6],[245,11,15,-.1,7]])if(x>205||left>.3)crystal(S,x,154,w,hh*ice*(x>205?1:left),l,C.ice,1,s);
      for(const[x,y,w,t,s]of[[184,148,28,.12,1],[212,150,26,-.16,2],[240,151,24,.1,3],[268,150,30,.07,4],[300,150,32,-.1,5],[160,151,22,-.08,6]])if(x>220||left>.3)floe(S,x,y+(1-ice)*6+(x>220?0:(1-left)*6),w,5,t*ice,s)}
    {const o=[];for(let x=146;x<319;x++){const y=151+sin(x*.13)*1.3+sin(x*.31)*.8;for(let b=Math.round(y);b<=G+3;b++)o.push([x,b,b===Math.round(y)?'#ffffff':'#e3edfb'])}S.part(o,0)}
    return S.done(G+4);
  }

  // ---- the lake: black mountains, the last light behind them, one star, and ice
  function land({g,p,rand}){
    const sky=['#121a50','#18246a','#213583','#2f4f9e','#4470b6','#6594c8','#90b8d8','#c0d2dc','#f0d8cc','#f8c8a8'],HZ=112;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=Math.pow(y/HZ,1.05)*9.4,i=Math.floor(b);g[y][x]=sky[Math.min(9,i+(b-i>.66&&(x+y)%2?1:0))]}
    for(let i=0;i<60;i++){const y=rand(i,1)*48;p(rand(i)*W,y,i%5?'#5a7cc4':'#ffffff')}
    // a thin new moon
    for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++)if(i*i+j*j<=81&&(i-4)**2+(j+3)**2>74)p(66+i,26+j,i+j<-6?'#ffffff':'#fff0d0');
    // two walls of black mountains, and the light between them
    const ridge=(P,a,b,cap,seed,line)=>{for(let x=0;x<W;x++){let i=0;while(i<P.length-2&&P[i+1][0]<=x)i++;const[x0,y0]=P[i],[x1,y1]=P[i+1],u=(x-x0)/(x1-x0||1),top=mx(y0,y1,u)+Math.round((rand(x>>2,seed)-.5)*4+sin(x*.7+seed)*.8),up=y1<y0,pk=up?1-u:u,tall=HZ-Math.min(y0,y1);
      for(let y=Math.round(top);y<HZ+4;y++){const d=y-top,zig=line*tall*(1-pk*.9)*(.55+.45*Math.abs(((x+seed*3)%9)/4.5-1));const side=up?((x+(y>>1))%13<9?a:b):b;p(x,y,d<zig&&tall>18?(up?cap[0]:cap[1]):d>10&&rand((x>>1)+(y>>2)*77,seed)<.05?a:side)}}};
    ridge([[-6,66],[20,46],[44,74],[58,62],[78,36],[104,70],[118,62],[152,100],[200,109],[262,107],[286,78],[302,86],[326,50]],'#1a2658','#111a44',['#8aa8dc','#4c68ac'],3,.42);
    ridge([[-6,88],[26,76],[60,99],[92,86],[134,107],[180,111],[270,111],[300,96],[326,84]],'#0f1738','#0a1030',['#3a508e','#26386c'],7,.3);
    // the lake: the last light lies along the middle of it; cracks and blown snow
    for(let y=HZ;y<H;y++)for(let x=0;x<W;x++){const u=(y-HZ)/36,m=1-Math.min(1,Math.abs(x-205)/110),k=u*3.2+(1-m)*1.6+((x+y)%2)*.4,sh=['#f0d8cc','#b8cfe0','#8fb4d8','#6c94c8','#5479b4'][Math.min(4,Math.floor(k))],e=147+Math.round(sin(x/23)*1.1+sin(x/9)*.6);
      if(y<e){g[y][x]=(x*5+y*17)%41===0&&y%3===0?'#dbeaf6':sh}
      else g[y][x]=y===e?'#ffffff':y<e+10?'#e3edfb':y<e+12&&(x+y)%2?'#e3edfb':y<e+30?'#d0def4':y<e+32&&(x+y)%2?'#d0def4':'#bccfec'}
    for(let i=0;i<11;i++){let x=rand(i,20)*W,y=HZ+5+rand(i,21)*27;for(let j=0;j<16+rand(i,22)*20;j++){p(x,y,'#e6f4fc');x+=1.4;y+=(rand(j,i+30)-.5)*1.3}}
    for(let i=0;i<46;i++)p(rand(i,3)*W,152+rand(i,4)*44,i%2?'#f6faff':'#a9bfe4');
  }

  // ---- moves. Each head has its own track: [tick, what changes from its rest, 'in'|'out'|'line']
  function track(k,i,l){let a=l[0],b=null;for(const q of l){if(q[0]<=k)a=q;else{b=q;break}}const A={...REST[i],...a[1]};if(!b)return A;const B={...REST[i],...b[1]},u=cl((k-a[0])/(b[0]-a[0])),e=b[2]==='in'?u*u:b[2]==='out'?1-(1-u)*(1-u):b[2]==='line'?u:ez(u),o={...A};for(const f in A)if(typeof A[f]==='number'&&typeof B[f]==='number'&&f!=='F'&&f!=='lit'&&f!=='ice')o[f]=mx(A[f],B[f],e);return o}
  const film=(ts,end,f)=>ts.map((t,i)=>[f(t),(ts[i+1]==null?end:ts[i+1])-t]);
  const steps=(a,b,s)=>{const o=[];for(let t=a;t<b;t+=s)o.push(t);return o};
  const clean=h=>h.map(q=>{const o={};for(const f in q)o[f]=typeof q[f]==='number'?Math.round(q[f]*10)/10:q[f];return o});

  // they never agree on anything, least of all on how to pass the time
  const IDLE=72,idleAt=k=>{const u=k/IDLE,w=(n,ph=0)=>sin(u*TAU*n+ph),h=[];
    h[0]={dx:w(1)*3,dy:w(1,1.4)*2,a:4+w(1,.6)*3+(k>=33&&k<54?7:0),wag:w(2)*5,eye:k===12||k===57?'shut':k>=33&&k<54?'half':'wise',jy:w(2,2)*1.5};
    h[1]={dx:w(2)*5-2,dy:w(1,2)*3,a:10+w(2,1)*5,jaw:14+w(2,2)*8,wag:w(2,2)*6,tongue:[6,9,42,45].includes(k)?7:k===3||k===39?3:0,eye:k===27?'shut':'glare',jy:w(2,1)*1.5};
    h[2]={dx:w(1,3)*2+(k>=48&&k<60?(k%6<3?3:-3):0),dy:w(2,1)*2,a:-6+w(1,2)*4+(k>=48&&k<60?(k%6<3?7:-7):0),jaw:k>=60&&k<66?26:4,wag:w(2,1)*5+(k>=48&&k<60?(k%6<3?12:-12):0),eye:k>=48&&k<60?'shut':k===21?'shut':'open',jy:w(1,1)*2};
    // a snowflake comes down on the little one's nose, and it sneezes
    const n=track(k,3,[[0,{}],[21,{a:-20,dy:-2}],[24,{a:-8,dy:1}],[33,{a:-26,dy:-5,dx:5}],[36,{a:16,dy:7,dx:-7,jaw:34},'line'],[42,{a:-4,dy:2}],[54,{}],[72,{}]]);h[3]={...n,eye:k<21?'up':k<30?'wide':k<39?'shut':k<54?'happy':'up',jy:w(2)*2,wag:w(3)*5};
    // nose to nose: a push, a push back
    const push=track(k,4,[[0,{dx:0}],[15,{dx:0}],[18,{dx:6},'line'],[30,{dx:5}],[33,{dx:-6},'line'],[48,{dx:-5}],[60,{dx:0}],[72,{dx:0}]]).dx;
    h[4]={dx:push,dy:w(3)*1.5,a:8+w(3,1)*4,jaw:k<33?(k%6<3?18:5):6,eye:k>=33&&k<42?'wide':'glare',wag:w(3)*6,jy:w(1,4)*2};h[5]={dx:push+1,dy:w(3,2)*1.5,a:6-w(3,2)*4,jaw:k>=33&&k<66?(k%6<3?20:5):4,eye:k>=18&&k<27?'wide':'glare',wag:w(3,2)*6,jy:w(1,5)*2};
    h[6]={dx:w(1,1)*2,dy:w(1,2.5)*2,a:w(1)*2,jaw:20,eye:k<24?'left':k<33?'right':k<36?'shut':k<57?'left':'right',jy:w(2,3)*1.5};
    h[7]={dy:w(2,1)*1.2,a:8+w(2,1)*2,bubble:3+w(2,-.4)*2.6,eye:'shut',jaw:3+w(2,1)*2,jy:w(2,1)*1.5+2};
    return{h:clean(h.map((q,i)=>({...REST[i],...q}))),glow:Math.round((.25+w(2)*.08)*50)/50,wag:Math.round(w(2,1)*4),gate:0}};
  const I0=idleAt(0),home=i=>I0.h[i],mapH=f=>clean(REST.map((r,i)=>f(i))),A8=[0,1,2,3,4,5,6,7];

  // it wakes: one head after another breaks the ice, the pair come up through the same hole, and the coil heaves up with the gate on its back
  const UP=[25,12,16,30,20,20,34,40],arriveAt=k=>{
    const b=BASE,h=A8.map(i=>{const t=UP[i],under={x:b[i][0]-(i===7?20:0),y:176,l0:.4,l:12,ea:80,a:-50,eye:'shut',jaw:0},R={roar:{dx:-7,dy:-3,a:REST[i].a-10,jaw:i===7?4:30,eye:i===7?'shut':i===0?'wise':i===3?'happy':'glare'}};
      return track(k,i,[[0,under],[t,under],[t+(i===6?8:5),{dy:-10,dx:i===4?6:i===5?-6:3,a:REST[i].a-16,jaw:i===7?0:30,eye:i===7?'shut':'wide'},'out'],[t+(i===6?12:9),{dy:3,dx:i===4?4:i===5?-4:0,jaw:4,eye:i===4||i===5?'hurt':i===7?'shut':REST[i].eye}],[50,{}],[54,R.roar,'out'],[59,R.roar],[66,home(i)]])});
    const sink=k<24?90:k<38?Math.round(90*(1-ez((k-24)/14))-4*sin((k-24)/14*3.14)):k<42?-3:0;
    return{h:clean(h),sink,ice:k<12?1:k<17?1.25:1,left:k<12?0:1,glow:k<12?.3+(k>=6?.3:0):k<38?.4:k<54?.25:k<60?.7:I0.glow,wag:k<44?0:k<52?5:0,gate:k>=36&&k<44?(k%6<3?8:-6):0}};

  // wave: five necks go over the class one after another, near to far; last of all comes the frozen one, block and all
  const HIT={2:[20,186,136],4:[24,152,134],5:[24,136,140],1:[28,104,138],0:[32,68,136],6:[38,40,140]};
  const waveAt=k=>{const h=A8.map(i=>{const r=REST[i],H=HIT[i];
      if(!H){ // the little one cheers them on; the sleeper only bounces
        let q={};const near=[20,24,28,32,38].find(t=>k>=t&&k<t+4),big=k>=38&&k<46;
        if(i===3)q={dy:near?-7:k%8<4?-2:3,a:near?-24:-10,eye:near?'happy':'wide',jaw:near?24:6,dx:near?-3:2};else q={dy:near?-(big?7:4):0,a:8+(near?-7:0),eye:k>=40&&k<48?'half':'shut',bubble:k<38?4+(near?1:0):0};
        const e=ez(cl((k-54)/10)),I=home(i),o={...r,...q};for(const f of['dx','dy','a','jaw','bubble'])o[f]=mx(o[f],I[f]||0,e);if(e>.5)o.eye=I.eye;return o}
      const[t,x,y]=H,far=(BASE[i][0]-x),blk=i===6,back={dx:blk?6:20,dy:blk?6:9,a:r.a+(blk?8:14),jaw:0,F:r.F,eye:'glare'},wind={dx:blk?4:15,dy:blk?-6:-12,a:-26,jaw:blk?20:34,F:1,ea:i===4?50:r.ea,eye:'glare',over:true},
        mid={x:mx(x,BASE[i][0],.42),y:44,dx:0,dy:0,a:26,jaw:36,F:1,ea:-24,l:26+far*.2,l0:1.3+far*.004,ba:8,eye:'glare',over:true},down={x,y,a:blk?34:58,jaw:i===2?0:6,F:1,ea:blk?-52:-64,l:46+far*.36,l0:(66+far*.36)/BASE[i][3],ba:i===2?40:14,eye:i===4||i===5?'hurt':i===6?'shut':'glare',chip:blk?14:0,over:true};
      return track(k,i,[[0,{...home(i)}],[6,back,'out'],[t-8,back],[t-4,wind,'out'],[t-2,mid,'line'],[t,down,'line'],[t+(blk?8:5),{...down,y:y+2}],[t+(blk?13:10),{...mid,y:40,jaw:4,eye:i===4||i===5?'glare':blk?'hurt':'half',chip:blk?14:0,over:true}],[t+(blk?18:16),{F:r.F,eye:blk?'hurt':r.eye,chip:blk?14:0}],[66,home(i)]])});
    return{h:clean(h),glow:k>=16&&k<44?.6:.25,wag:k>=20&&k<46?(k%4<2?5:-4):0,gate:[20,24,28,32,38].some(t=>k>=t&&k<t+2)?6:0}};

  // storm: even the sleeper wakes for this. All eight rear back into a crown, open together, and eight breaths meet in one
  const FAN=[{x:211,y:27,ea:78,l:36},{x:160,y:72,ea:18,l:40},{x:180,y:103,ea:24,l:20},{x:171,y:40,ea:34,l:40},{x:243,y:62,ea:86,l:22,F:1},{x:262,y:24,ea:64,l:36},{x:298,y:52,ea:50,l:26},{x:303,y:97,ea:62,l:16}];
  const stormAt=k=>{const h=A8.map(i=>{const r=REST[i],fan={...FAN[i],a:-16,jaw:0,eye:'glare',lit:1},tr=k%4<2?1:-1;
      const q=track(k,i,[[0,{...home(i),eye:i===7?'half':home(i).eye,bubble:0}],[5,{dx:(228-r.x)*.16,dy:8,a:r.a+16,jaw:0,eye:i===7?'wide':'shut'},'out'],[10,fan,'out'],[17,{...fan,dx:3,dy:-3,a:-24,jaw:8,glow:.4}],[20,{...fan,dx:-9,dy:2,a:4,jaw:42,glow:1},'line'],[34,{...fan,dx:-7,dy:2,a:9,jaw:42,glow:1}],[44,{...fan,dx:-6,dy:3,a:14,jaw:38,glow:1}],[47,{dy:7,a:22,jaw:20,eye:i===7?'half':i===3?'happy':'shut',tongue:i===6?0:5}],[54,{dy:5,a:16,jaw:12,eye:i===7?'shut':'half',tongue:i===6?0:4}],[62,home(i)]]);
      if(k>=11&&k<44)q.dx+=tr;if(q.glow<.35)q.glow=0;return q});
    return{h:clean(h),glow:k<6?.25:k<11?.6:k<18?.9:k<46?1.15:.25,wag:k>=20&&k<46?8+(k%4<2?2:0):0,gate:k>=20&&k<46?(k%4<2?4:-1):0}};

  const hurtAt=k=>{const h=A8.map(i=>track(k,i,[[0,{dx:12,dy:-5+(i%3)*3,a:REST[i].a-22,jaw:i===6?20:28,eye:i===7?'wide':'hurt'}],[2,{dx:14,dy:-3+(i%3)*3,a:REST[i].a-26,jaw:i===6?20:30,eye:i===7?'wide':'hurt'}],[6,{dx:5,dy:4,a:REST[i].a+8,jaw:8,eye:i===7?'half':i===6?'left':'half'}],[12,home(i)]]));return{h:clean(h),glow:k<2?1.2:k<6?.7:.35,wag:k<6?7:2,gate:k<6?6:0}};

  // the end: one by one they give up, bow their heads and let the ice have them. The sleeper wakes last and wonders where they all are
  const BOW=[30,19,7,10,14,14,24,99],DOWN=[{x:223,y:50,a:30,ea:66},{x:168,y:78,a:30},{x:181,y:101,a:20},{x:178,y:44,a:30},{x:240,y:70,a:16,ea:120},{x:282,y:70,a:16,ea:60},{x:289,y:38,a:14},{}];
  const under=k=>k<48?0:k<64?Math.round(78*Math.pow((k-48)/16,1.4)):78;
  const escapeAt=k=>{const sk=under(k),h=A8.map(i=>{const r=REST[i],t=BOW[i],hit={dx:13,dy:-4,a:r.a-24,jaw:28,eye:'hurt'};
      if(i===7){const q=track(k,i,[[0,{...hit,eye:'wide'}],[6,{eye:'shut',bubble:0}],[34,{eye:'shut',bubble:5}],[38,{eye:'wide',dy:-12,a:-6,F:1,bubble:0},'out'],[42,{eye:'wide',dy:-12,a:-10,F:-1,ea:150,dx:-14}],[46,{eye:'wide',dy:-12,a:-4,F:1}],[50,{eye:'happy',dy:-9,a:14,jaw:0}],[53,{eye:'happy',dy:-4,a:20,jaw:0,cased:20}],[54,{eye:'happy',dy:-2,a:22,cased:80,ice:1,lit:0}],[74,{eye:'happy',dy:0,a:24,cased:80,ice:1,lit:0}]]);if(k>50)q.dy+=sk*1.6;return q}
      const L=DOWN[i],d={...L,eye:i===4||i===5||i===3?'happy':'shut',jaw:0},tired={dy:5,a:r.a+12,jaw:i===3?30:8,eye:i===3?'shut':i===6?'left':'half'},q=track(k,i,[[0,hit],[5,{...tired,dx:4}],[t,tired],[t+4,{...d,cased:60}],[t+7,{...d,y:L.y+2,cased:110,lit:0}],[t+8,{...d,y:L.y+2,cased:160,ice:1,lit:0}],[74,{...d,y:L.y+2,cased:160,ice:1,lit:0}]]);q.dy+=sk*2;return q});
    return{h:clean(h),sink:sk,left:k<48?1:Math.round(cl(1-(k-48)/12)*10)/10,glow:k<2?1.2:k<6?.6:.3,wag:k<6?7:0,gone:k>=70?1:0}};

  const F_IDLE=steps(0,IDLE,3),F_ARR=[0,6,12,14,16,18,20,23,26,29,32,35,38,41,44,48,52,59,62],F_WAVE=[0,3,6,10,14,16,18,20,22,24,26,28,30,32,34,36,38,40,43,46,49,52,56,60,63],F_STORM=[0,3,5,8,10,13,17,20,22,26,30,34,38,42,46,49,52,55,59],F_HURT=[0,2,6,9],F_ESC=[0,3,7,11,15,19,23,27,31,35,38,42,46,51,55,59,62,65,70];
  const still=()=>{const S=draw({...escapeAt(69),gone:0}),o=[];S.forEach((r,y)=>r.forEach((c,x)=>{if(c&&x>(y<138?205:213))o.push(x,y,c)}));return o};let kept=null;
  const R=RAIDS.orochi={draw,weak:[229,124],gone:80,shake:{arrive:36,wave:38,storm:28},hits:{wave:24,storm:32},moves:{arrive:film(F_ARR,66,arriveAt),idle:film(F_IDLE,IDLE,idleAt),wave:film(F_WAVE,66,waveAt),storm:film(F_STORM,62,stormAt),hurt:film(F_HURT,12,hurtAt),escape:film(F_ESC,74,escapeAt)},land,
    fx(p,mv,k,T){
      const{star,glint}=T,on=y=>(a,b,c)=>p(a,b+y-94,c),puff=(k,x,y,r,c,n)=>T.puff(on(y),k,x,94,r,c,n),bits=(k,x,y,n,c,o)=>T.bits(on(G),k,x,y-G+94,n,c,o),low=(k,x,y,n,c,o)=>T.bits(on(y+4),k,x,90,n,c,o),ring=(k,x,y,a,b,c,l)=>T.ring(p,k,x,y,a,b,c,.24,l||10);
      const l=R.moves[mv],j=RaidStage.at(l,k),P=l[j<0?l.length-1:j][0],nose=(i,f=27)=>spot(i,whole(P,i),f,3);
      const burst=(k,x,y,s=1,n=1)=>{ring(k,x,y+2,8*s,34*s,C.ice);puff(k,x-9*s,y,9*s,FX_C.snow,n);puff(k,x+9*s,y,9*s,FX_C.snow,n+3);puff(k-1,x,y,8*s,C.ice,n+6);low(k,x,y,Math.round(20*s),C.ice,{sp:3.6*s,up:2.8,seed:n,life:14});for(let i=0;i<5;i++)if(k>=0&&k<16){const a=fxRand(i,n)*6.28,L=Math.min(k*4+5,(12+fxRand(i,n+1)*10)*s);for(let d=4;d<L;d++)p(x+cos(a)*d+(fxRand(d>>1,i+n)-.5)*2,y+2+sin(a)*d*.3,k<9?'#4a8ccc':'#8fb6e0')}};
      const drop=(k0,x,y)=>{if(k0>=0&&y+k0*k0*.35<148){p(x,y+k0*k0*.35,'#ffffff');p(x,y+k0*k0*.35-1,C.ice[2])}};
      if(mv==='arrive'){
        // eyes light up under the ice, two by two, and it begins to crack
        const E=[[262,176],[232,164],[290,168],[246,188],[306,184],[276,158],[222,180],[302,160]];
        if(k<27)E.forEach(([x,y],i)=>{const u=k-i*1.2,go=k-14-i*1.3;if(u<0||go>3)return;const r=Math.min(1,(u+1)/4)*(go>0?1-go/3.5:1),shut=(k+i*5)%13===0;
          for(let b=-7;b<=7;b++)for(let a=-17;a<=17;a++){const d=(a/(17*r))**2+(b/(7*r))**2;if(d<1&&(d<.55||(a+b)%2===0))p(x+a,y+b,d<.3?'#2c4a86':d<.6?'#4a6cae':'#7f9fd6')}
          if(u>2&&go<1)for(const e of[-1,1])for(let a=0;a<6;a++)for(let b=0;b<(shut?1:a<1||a>4?2:4);b++){const X=x+e*(3+a),Y=y-a*.45+b-(a<1||a>4?-1:0);p(X,Y,shut?'#8a2a3c':b===0||a>4?'#d9301c':a===2?'#3a0c12':a<4&&b===1?'#fff0a0':'#ff8a2a')}});
        if(k>=5&&k<26)for(let i=0;i<9;i++){const a=i*.7+.2,L=Math.min((k-5)*7,46+fxRand(i,2)*26);for(let d=0;d<L;d++){const x=248+cos(a)*d*1.2+(fxRand(d>>2,i)-.5)*4,y=136+sin(a)*d*.24+(fxRand(d>>2,i+9)-.5)*2;if(y>114&&y<150)p(x,y,(d&3)?'#ffffff':'#2f6fae')}}
        [1,2,4,0,3,6].forEach((i,n)=>burst(k-UP[i]-1,[262,238,214,222,240,286,280][i]+(i===4?14:0),149,i===6?1.4:1.1,n*7+2));
        for(let i=0;i<6;i++)puff(k-28-i*1.4,214+i*18,149,11,FX_C.snow,i);burst(k-36,268,149,2,40);burst(k-45,296,148,1,50);
        if(k>=30&&k<52)for(let i=0;i<26;i++){const u=k-30-fxRand(i,3)*8;if(u<0)continue;const y=96+fxRand(i,4)*16+u*u*.3;if(y<149){p(246+fxRand(i,5)*70,y,'#ffffff');p(247+fxRand(i,5)*70,y,C.ice[2])}}
        // the first roar of the year: eight at once
        if(k>=53&&k<63)for(const i of[0,1,2,3,4,5]){const[x,y]=nose(i,30),F=REST[i].F;for(let q=0;q<3;q++){const r=3+((k-53)*1.6+q*4)%13;for(let a=-.8;a<=.8;a+=.12)if(r>4&&fxRand(Math.round(a*9)+q,k>>1)>.25)p(x-F*cos(a)*r,y+sin(a)*r,r<8?'#ffffff':C.ice[2])}}}
      if(mv==='idle'){const c=k%72;
        glint(p,c-2,229,121,4);glint(p,c-38,232,136,3);
        for(let i=0;i<5;i++){const q=(c+i*15)%72;drop(q-10,[272,280,291,297,214][i],[50,50,52,51,112][i])}
        // the little one's snowflake, and the sneeze
        const flake=(x,y,b)=>{for(const[a,e]of b?[[0,0],[1,0],[-1,0],[0,1],[0,-1],[2,2],[-2,-2],[2,-2],[-2,2]]:[[0,0],[1,0],[-1,0],[0,1],[0,-1]])p(x+a,y+e,a||e?'#dff4ff':'#ffffff')};
        const[nx,ny]=nose(3,23);if(c<24)flake(nx+1+sin(c*.4)*5*(1-c/24),-4+(ny-1)*(c/24),1);else if(c<36)flake(nx,ny-5,1);
        if(c>=36&&c<48){const u=c-36;for(let i=0;i<16;i++){const v=2+fxRand(i,4)*3,a=2.75+fxRand(i,5)*.9;p(nx-4+cos(a)*v*u*.9-0,ny+2+sin(a)*v*u*.5+u*u*.06,i%3?'#ffffff':'#8cf0c8')}for(let i=0;i<3;i++)puff(u-i,nx-7-i*5,ny+5+i*2,4,FX_C.snow,i+3)}
        // the quarrel
        const[qx,qy]=nose(4,28);star(p,c-18,qx,qy-2,6,FX_C.warm);star(p,c-33,qx,qy-2,6,FX_C.warm);for(const[t,d]of[[18,-1],[33,1],[48,-1]])for(let i=0;i<3;i++)puff(c-t-2-i,qx+d*(5+i*2),qy-6-i*4,3.4,FX_C.snow,t+i);
        if(c>=4&&c<32||c>=36&&c<64){const x=qx+(c<33?-14:8),y=qy-22+(c%6<3?0:1);for(const[a,b]of[[0,0],[1,0],[2,1],[2,2],[5,0],[4,1],[4,2],[0,5],[1,5],[2,4],[5,5],[4,4]])p(x+a,y+b,'#ff5a4a')}
        // zzz
        for(let i=0;i<2;i++){const u=(c+i*36)%72;if(u<40){const x=274-u*.2+sin(u*.2)*2,y=100-u*.55,b=u>18?5:4;for(const[e,c2]of[[1,'#24345e'],[0,'#ffffff']])for(let j=0;j<b;j++){p(x+j+e,y+e,c2);p(x+j+e,y+b-1+e,c2);p(x+b-1-j+e,y+j+e,c2)}}}}
      if(mv==='wave'){
        const o=front(P);for(let i=0;i<o.length;i+=3)p(o[i],o[i+1],o[i+2]);
        for(const i of[2,4,5,1,0,6]){const[t,x,y]=HIT[i],n=i===6?[x-16,y+22]:[x-14,y+24],u=k-t;
          // the rush of air as it comes down
          if(u>=-3&&u<1)for(let q=0;q<7;q++){const X=n[0]+30-q*3+fxRand(q,i)*8,Y=n[1]-70+q*7;for(let d=0;d<16;d++)p(X-d*.45,Y+d*1.6,d>10?'#ffffff':C.ice[2])}
          burst(u,n[0],n[1],i===6?2:1.15,i*9+4);star(p,u,n[0],n[1]-4,i===6?24:15,C.ice);
          if(i===5)for(let q=0;q<4;q++){const a=k*.5+q*1.57;if(u>=1&&u<12)star(p,(k+q)%3,x+8+cos(a)*14,y-14+sin(a)*5,3,FX_C.gold)}
          if(i===6){bits(u,n[0],n[1]-10,34,C.ice,{sp:5,up:3.6,seed:9,life:17});if(u>=0&&u<20)for(const[d,h,e]of[[-14,20,1],[10,24,2],[26,16,3],[44,20,4],[62,13,5],[82,17,6]])T.crystal(on(n[1]-(d&7)),u,n[0]+d,h,d*.004-.05,8,e,15+e%3*2)}}}
      if(mv==='storm'){
        const Q=[92,50],hue=i=>[C.fur,C.red,C.amber,C.mint,C.plum,C.pink,C.blue,C.ice][i];
        // light climbs out of the sword and up all eight necks
        if(k>=6&&k<21)for(const i of A8){const h=whole(P,i),q=neckOf(i,h).q;for(let e=0;e<5;e++){const u=(k-6)/9-e*.09-(i%3)*.05;if(u<0||u>1)continue;const s=q[Math.floor(u*(q.length-1))];for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]])p(s.x+a,s.y+b,a||b?'#ffd95e':'#ffffff')}}
        if(k>=9&&k<21)for(const i of A8){const[x,y]=nose(i);for(let e=0;e<9;e++){const u=((k*.11+e*.111)%1),a=e*2.4+i,r=24*(1-u)+2;p(x-3+cos(a)*r,y+sin(a)*r*.8,hue(i)[u>.6?3:2])}}
        star(p,k-20,229,124,16,FX_C.gold);
        const ribbon=(x0,y0,x1,y1,w0,w1,c,sd,reach=1,bow=0,core=.3)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),up=Math.abs(dy)>Math.abs(dx),n=Math.ceil(up?Math.abs(dy):Math.abs(dx)),z=L/n;
          for(let i=0;i<=n*reach;i++){const u=i/n,d=u*L,w=mx(w0,w1,u)*(1+.18*sin(d*.35-k*1.7+sd))*z,o=sin(d*.09-k*.8+sd)*1.8*sin(u*3.14)+bow*4*u*(1-u),X=x0+dx*u,Y=y0+dy*u;
            for(let e=-Math.round(w);e<=w;e++){const v=Math.abs(e)/w;if(v>.7&&fxRand(Math.floor(d/3)+e*7,k+sd)<.45)continue;const f=((d*1.1-k*9+e*1.5+sd*5)%17+17)%17;p(up?X+o+e:X,up?Y:Y+o+e,v<core?(f<3?c[3]:'#ffffff'):v<.62?(f<6?'#ffffff':c[3]):v<.84?c[2]:c[1])}}};
        // where the storm touches the ground: from the near end of the class to the far end
        const foot=k<28?202:202-(k-28)*12.4,j0=k-20;
        for(let i=0;i<10;i++){const x=196-i*20,t=28+(202-x)/12.4,y=[172,186,160,178,190,166,182,158,174,188][i];T.crystal(on(y),k-t,x,20+fxRand(i,5)*12,(fxRand(i,6)-.6)*.3,9+fxRand(i,7)*3,0,50+i*.9-t);T.crystal(on(y),k-t,x+7,12+fxRand(i,8)*7,.3,6,1,50+i*.9-t);low(k-50-i*.9,x+3,y-8,9,C.ice,{sp:2.6,up:1.6,seed:i+60,life:10})}
        if(k>=28&&k<45){{ribbon(Q[0],Q[1],foot,178,9,24,C.ice,3,Math.min(1,(k-27)/2),0,.2);const L=Math.hypot(foot-Q[0],178-Q[1]),ux=(foot-Q[0])/L,uy=(178-Q[1])/L;for(let i=0;i<8;i++)for(let d=8;d<L*Math.min(1,(k-27)/2);d+=.7){const w=mx(9,24,d/L),a=d*.075-k*.9+i*TAU/8,e=sin(a)*w;if(cos(a)<-.1)continue;p(Q[0]+ux*d-uy*e,Q[1]+uy*d+ux*e,hue(i)[2]);p(Q[0]+ux*d-uy*e+1,Q[1]+uy*d+ux*e,hue(i)[3])}}for(let i=0;i<4;i++)puff((k+i*2)%7,foot-10+i*8,176+(i%2)*8,11,FX_C.snow,k-(k+i*2)%7+i);star(p,k%3,foot,174,20,C.ice);
          for(let i=0;i<46;i++){const u=((k*.17+fxRand(i,1))%1),X=foot+30-u*110,Y=118+fxRand(i,2)*74+sin(k*.8+i)*3;for(let d=0;d<4+fxRand(i,3)*7;d++)p(X+d,Y-d*.25,d<4?'#ffffff':C.ice[2])}}
        if(k>=20&&k<45){for(const i of[6,5,0,4,7,3,1,2]){const[x,y]=nose(i,25);ribbon(x,y,Q[0],Q[1],3,5,hue(i),i*3,Math.min(1,(j0+1)/3),[-4,0,0,2,-2,-24,-4,26][i])}
          const r=k<28?6+(k-20)*1.8:19+sin(k*1.9)*1.6;if(k>=22)for(let b=-r-2;b<=r+2;b++)for(let a=-r-2;a<=r+2;a++){const d=Math.hypot(a,b),q=Math.atan2(b,a)*3+d*.45-k*1.3;if(d>r+1.5)continue;p(Q[0]+a,Q[1]+b,d>r-.5?C.ice[1]:d<r*.45?'#ffffff':sin(q)>.2?'#ffffff':sin(q)>-.5?C.ice[3]:hue(Math.abs(Math.round(q))%8)[2])}
          if(k>=22)for(let i=0;i<8;i++){const a=i*TAU/8+k*.35,R=r+6;p(Q[0]+cos(a)*R,Q[1]+sin(a)*R*.5,'#ffd95e');p(Q[0]+cos(a)*R+1,Q[1]+sin(a)*R*.5,'#ffffff')}}
        ring(k-45,Q[0],Q[1],8,44,C.ice,9);bits(k-45,Q[0],Q[1],40,['#7fb8ea','#a6e8ff','#ffffff','#ffffff'],{sp:3.6,up:.6,seed:21,life:18});
        if(k>=47&&k<58)for(const i of[0,1,2,3,5]){const[x,y]=nose(i,30);puff((k-47+i)%6,x-3,y+2,4,FX_C.snow,i)}}
      if(mv==='hurt'||mv==='escape'&&k<12){star(p,k,229,122,22,FX_C.gold);ring(k,229,122,10,40,FX_C.gold,8);bits(k,229,118,26,C.ice,{sp:4,up:2.4,seed:2,life:13});bits(k,229,118,12,FX_C.gold,{sp:3.4,up:2,seed:8,life:11})}
      if(mv==='escape'){
        for(const i of A8){const t=i===7?54:BOW[i]+7,d=i===7?[290,116]:[DOWN[i].x-8,DOWN[i].y],u=k-t;if(u<-2||u>24)continue;for(let q=0;q<4;q++)glint(p,u-q,d[0]-12+fxRand(q,i)*26,d[1]-10+fxRand(q,i+9)*18,3,C.ice);bits(u,d[0]+6,d[1]-16,8,FX_C.gold,{sp:1.6,up:1.6,seed:i+3,life:12});bits(u,d[0],d[1],10,C.ice,{sp:2.2,up:1,seed:i+20,life:10});puff(u,d[0]-6,d[1]+6,6,C.ice,i)}
        for(let i=0;i<7;i++){puff(k-49-i*2.4,216+(i*37)%96,149,12,FX_C.snow,i+2);low(k-50-i*2,216+(i*37)%96,146,8,C.ice,{sp:2.4,up:2,seed:i+70})}ring(k-50,262,150,20,64,C.ice,13);ring(k-60,262,150,20,64,C.ice,13);
        // and the little shrine stands on the lake again, as if nothing had happened
        if(k>=70){kept=kept||still();for(let i=0;i<kept.length;i+=3)p(kept[i],kept[i+1],kept[i+2])}
        if(k>=60)for(let i=0;i<9;i++){const u=((k+i*9)%50)/50;p(214+fxRand(i,2)*90+sin(u*7+i)*3,146-u*56,i%2?'#ffe9a0':'#ffffff')}if(k>=60)glint(p,(k-62)%22,229,136,5)}
    }};
}
