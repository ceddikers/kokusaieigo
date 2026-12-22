'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Santa Robot No. 2: a riveted barrel on caterpillar tracks, with a television for a face and a beard of white cable. Its sack fires
// presents out of a brass horn, and it knows that things should be delivered down a chimney. Nobody has told it about anything gentler.
{
  const C={red:['#6a1430','#bc2440','#ee4a52','#ff9488'],white:['#8a92c8','#ccd4f0','#f4f6ff','#ffffff'],steel:['#3e4270','#7c86b4','#bcc6e6','#f4f8ff'],gold:['#8c4a14','#dc8c20','#ffcc44','#fff2a4'],rubber:['#12101e','#26203a','#40385c','#645c8a'],case:['#a87c64','#dcb890','#f8e4c0','#fffaf0'],
    sack:['#4c2c30','#84543a','#bc8650','#e8bc80'],brick:['#5c2430','#a0443a','#cc6a4c','#f09c74'],mortar:'#e0c4b0',green:['#0e4c48','#1c8a68','#48c888','#b0f4c0'],led:['#0a1c30','#123446','#58f0c4','#e0fff4'],err:['#2c0c1c','#4a1428','#ff5a5a','#ffd0b8'],ink:'#160e20',blue:['#1c2c7c','#3458c4','#5c8cf0','#b0d4ff'],pink:['#7c2060','#c84890','#f484b4','#ffc4d8'],paper:['#c8a888','#f0dcb8','#fff8e4','#ffffff'],belt:['#20243c','#3a4264','#5a668e','#90a0c4']};
  const mod=(a,n)=>((a%n)+n)%n,sn=Math.sin,cs=Math.cos,OX=100,OY=94,X0=143,ease=u=>u*u*(3-2*u);
  const lit=(nx,ny)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-nx*nx-ny*ny));return l>.8?3:l>.3?2:l>-.12?1:0};
  const noise=(a,b,s)=>fxRand(Math.round(a)*37+Math.round(b)*101,s);
  function rod(T,pts,w0,w1,col,sep){const w=Math.max(w0,w1)/2+1,L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const all=L[L.length-1]||1,o=[],xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
    for(let y=Math.max(-20,Math.floor(Math.min(...ys)-w));y<=Math.max(...ys)+w;y++)for(let x=Math.floor(Math.min(...xs)-w);x<=Math.max(...xs)+w;x++){let b=null,bd=9;
      for(let i=0;i<pts.length-1;i++){const a=pts[i],c=pts[i+1],dx=c[0]-a[0],dy=c[1]-a[1],l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l2)),ex=x-a[0]-dx*t,ey=y-a[1]-dy*t,s=L[i]+Math.sqrt(l2)*t,r=(w0+(w1-w0)*s/all)/2,d=Math.hypot(ex,ey)/r;if(d<bd){bd=d;b=[ex/r,ey/r,s,(ex*dy-ey*dx)/Math.sqrt(l2)]}}
      if(bd<=1){const q=typeof col==='function'?col(lit(b[0],b[1]),b[2],b[3],s=>s/all):col[lit(b[0],b[1])];if(q)o.push([x,y,q])}}
    return T.part(o,sep)}
  const bend=(a,b,c,n=8)=>Array.from({length:n+1},(_,i)=>{const t=i/n,v=1-t;return[0,1].map(q=>v*v*a[q]+2*v*t*b[q]+t*t*c[q])});
  const box=(T,x0,y0,x1,y1,f,sep)=>{const o=[];for(let y=Math.round(y0);y<=y1;y++)for(let x=Math.round(x0);x<=x1;x++){const c=typeof f==='function'?f(x,y):f;if(c)o.push([x,y,c])}return T.part(o,sep)};
  // copy a sheet, its (ox,oy) to (x,y), turned, squashed and sheared; top: keep only what is above this row
  function put(S,G,x,y,o={}){const{a=0,sx=1,sy=1,lean=0,R=66,up=94,dn=30,sep=1,ox=OX,oy=OY,top=999}=o,r=rad(a),c=cs(r),s=sn(r),l=[];x=Math.round(x);y=Math.round(y);
    for(let j=-up;j<=dn;j++){if(y+j>top)break;for(let i=-R;i<=R;i++){const u=i-Math.round(lean*-j/60),q=G[Math.round(oy+(-u*s+j*c)/sy)],w=q&&q[Math.round(ox+(u*c+j*s)/sx)];if(w)l.push([x+i,y+j,w])}}return S.part(l,sep)}
  const KEEP={},once=(k,f)=>KEEP[k]||(KEEP[k]=(()=>{const T=bossSheet();f(T);const l=[];T.g.forEach((r,y)=>r.forEach((c,x)=>{if(c)l.push([x,y,c])}));return l})());
  const bricks=(x,y,t,R=C.brick)=>{const r=Math.floor(y/4);return mod(y,4)===0||mod(x+(mod(r,2)?4:0),8)===0?(t>1?C.mortar:R[0]):R[mod(r*5+Math.floor((x+(mod(r,2)?4:0))/8)*3,4)===0&&t>0?t-1:t]};

  // ---- small letters and figures for screens and labels
  const F3={E:['###','#..','##.','#..','###'],R:['##.','#.#','##.','#.#','#.#'],O:['###','#.#','#.#','#.#','###'],T:['###','.#.','.#.','.#.','.#.'],U:['#.#','#.#','#.#','#.#','###'],N:['#..#','##.#','#.##','#..#','#..#']};
  const BIG={1:['.##.','###.','.##.','.##.','.##.','.##.','.##.','####'],2:['.####.','##..##','....##','...##.','..##..','.##...','##....','######'],3:['.####.','##..##','....##','..###.','....##','....##','##..##','.####.'],'?':['.####.','##..##','....##','...##.','..##..','..##..','......','..##..'],'!':['##','##','##','##','##','..','##','##']};
  const small=(T,w,x,y,c)=>{let X=x;for(const l of w){F3[l].forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='#')T.part([[X+i,y+j,c]])}));X+=F3[l][0].length+1}return T};

  // ---- the face: a screen 24 by 15. (x,y) is its middle
  function screen(T,x,y,m,v,look,t){const bad=m==='error'||m==='cross',R=bad?C.err:C.led,o=[];
    for(let j=-7;j<=7;j++)for(let i=-12;i<=12;i++){if(Math.abs(i)>11&&Math.abs(j)>6)continue;let c=m==='off'?C.ink:mod(j,2)?R[0]:R[1];if(m==='static'){const n=noise(i>>1,j,t*7+3);c=n>.75?'#ffffff':n>.5?C.steel[1]:n>.3?C.led[1]:C.ink}o.push([x+i,y+j,c])}
    T.part(o,1);const k={k:R[2],w:R[3]},mp=(r,a,b)=>T.map(r,k,Math.round(a),Math.round(b)),[lx,ly]=look;
    if(m==='on'||m==='wide'||m==='glare'||m==='read'){const X=x-1+lx*2.4,Y=y-1+ly*1.6;for(const s of[-5,5]){const e=m==='wide'?['.kkk.','kwwkk','kwkkk','kkkkk','.kkk.']:['wwk','wkk','kkk','kkk','kkk'];
        if(m==='glare')mp(s<0?['kk...','kkkk.','wkkkk','kkkkk','.kkk.']:['...kk','.kkkk','kkkkk','wkkkk','.kkk.'],X+s-2,Y-3);else mp(e,X+s-(m==='wide'?2:1),Y-3)}
      if(m==='glare')mp(['.kkkkk.','k.....k'],X-3,Y+5);else if(m==='wide')mp(['.kk.','k..k','.kk.'],X-2,Y+4);else if(m==='read')mp(['kkk'],X-1,Y+5);else mp(['k.....k','.kkkkk.'],X-3,Y+4)}
    if(m==='happy'){mp(['..kk..','.kkkk.','kk..kk'],x-9,y-4);mp(['..kk..','.kkkk.','kk..kk'],x+3,y-4);mp(['kkkkkkk','.kkkkk.','..kkk..'],x-4,y+2)}
    if(m==='shut'){mp(['kkkkk'],x-8,y);mp(['kkkkk'],x+3,y);mp(['kkk'],x-2,y+4)}
    if(m==='cross'){mp(['k...k','.k.k.','..k..','.k.k.','k...k'],x-9,y-4);mp(['k...k','.k.k.','..k..','.k.k.','k...k'],x+4,y-4);mp(['.kk.kk.','k..k..k'],x-4,y+4)}
    if(BIG[m]){const g=BIG[m].map(q=>q.replace(/#/g,'k'));mp(g,x-Math.floor(g[0].length/2),y-4)}
    if(m==='load'){for(let i=-9;i<=9;i++)for(let j=-3;j<=3;j++){const e=Math.abs(i)===9||Math.abs(j)===3;if(e&&Math.abs(i)===9&&Math.abs(j)===3)continue;if(e)T.part([[x+i,y+j,R[2]]]);else if(Math.abs(j)<2&&i>-8&&i<-7+v*15)T.part([[x+i,y+j,mod(i+t,4)<2?R[3]:R[2]]])}}
    if(m==='ok')mp(['.........w','........wk','.......wk.','w.....wk..','kw...wk...','.kw.wk....','..kwk.....','...k......'],x-5,y-4);
    if(m==='error'){small(T,'ERROR',x-9,y-2,R[mod(t,4)<2?3:2])}
    if(m==='line')for(let i=-9;i<=9;i++)T.part([[x+i,y,'#ffffff']]);
    if(m!=='off'&&m!=='static')T.part([[x-10,y-6,'#ffffff'],[x-9,y-6,R[3]],[x-10,y-5,R[3]]]);return T}

  // ---- the parts
  const hose=(T,pts,sep=1)=>rod(T,pts,6,6,(t,s)=>mod(s,4)<1.3?C.rubber[0]:C.rubber[Math.min(3,t+1)],sep);
  // the glove, wrist at (x,y), reaching out in direction a (0 left, 90 down)
  const GLOVE=()=>once('glove',T=>{T.blob([[84,50,8.5,8,C.green],[87,55,7,5,C.green]],1).blob([[88,43.5,5,3.8,C.green]],1).blob([[95,50,3,6,C.white]],1);box(T,96,46,98,54,(a,b)=>C.gold[b<48?3:b<52?2:1],1);T.blob([[97,42.5,2.6,2.4,C.gold],[101,44.5,2.4,2.2,C.gold]],1).part([[80,46,C.green[3]],[81,45,C.green[3]],[82,44,'#ffffff'],[81,46,'#ffffff']])});
  function glove(T,x,y,a,soot=0,s=1){const G=[];GLOVE().forEach(([X,Y,c])=>{(G[Y]=G[Y]||[])[X]=soot&&X<94&&noise(X,Y,6)<soot*(1.25-(X-76)/22)?C.rubber[noise(X>>1,Y>>1,5)>.5?2:1]:c});return put(T,G,x,y,{a:-a,ox:99,oy:50,R:28,up:28,dn:28,sx:s,sy:s})}
  function hand(T,x,y,a){const q=(u,v)=>[x+u*cs(a)-v*sn(a),y+u*sn(a)+v*cs(a)];rod(T,[q(3,-5),q(3,5)],5,5,C.gold,1);rod(T,[q(-1,0),q(-4,-5),q(-9,-4)],4,3,C.steel,1);rod(T,[q(-1,0),q(-4,5),q(-9,4)],4,3,C.steel,1);return T}
  function tracks(T,x,g,tr){const o=[],c0=x-22,c1=x+21,cy=g-9;for(let y=g-19;y<=g;y++)for(let i=x-33;i<=x+32;i++){const t=Math.max(c0,Math.min(c1,i)),dx=i-t,dy=y-cy,d=Math.hypot(dx,dy);const s=dx===0?(dy<0?t:-t+90):Math.atan2(dy,dx)*9;const bump=mod(s+tr,6)<3;if(d>(bump?9.6:8.6))continue;
        o.push([i,y,d>6.2?C.rubber[bump?(dy<-3?3:2):1]:C.steel[dy<-4?1:0]])}T.part(o,1);
    for(const[u,r]of[[-21,5.4],[0,4.8],[20,5.4]]){const l=[];for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i,j);if(d>r)continue;const an=Math.atan2(j,i)-tr/6;l.push([x+u+i,cy+j,d<1.8?C.gold[2]:d>r-1.3?C.red[lit(i/r,j/r)]:mod(an,1.571)<.5?C.white[1]:C.red[1]])}T.part(l,1)}return T}
  // white cable, looped and looped again, with the plugs left on
  function beard(T,x,y,w){T.blob([[x,y+4,17,9,[C.white[0],C.white[0],C.white[0],C.white[0]]],[x+w,y+11,10,8,[C.white[0],C.white[0],C.white[0],C.white[0]],1]],1);
    for(let r=2;r>=0;r--){const n=[4,3,2][r];for(let i=0;i<n;i++){const X=x+(i-(n-1)/2)*8.6,Y=y+r*5.6,s=w*(r+1)*1.1;rod(T,bend([X-3.4,Y],[X+s-2.6,Y+17+(i%2)*3],[X+3.4,Y],7),4.2,4.2,(t,q,d)=>C.white[mod(q,6)<1&&t>1?t-1:t],1)}}
    for(const[u,l]of[[-10,15],[7,21]]){const X=x+u+w*4,Y=y+l;rod(T,[[x+u,y+8],[X,Y]],2.6,2.6,C.white,1);box(T,X-2,Y,X+2,Y+3,C.white[2],1);T.part([[Math.round(X)-1,Math.round(Y)+4,C.gold[2]],[Math.round(X)+1,Math.round(Y)+4,C.gold[2]]])}
    return T}
  function hat(T,x,y,w,on){const P=[0,1,2,3,4,5,6,7,8].map(i=>{const t=i/8,v=1-t;return[v*v*v*x+3*v*v*t*(x-1+w)+3*v*t*t*(x+9+w*2)+t*t*t*(x+20+w*3),v*v*v*y+3*v*v*t*(y-13)+3*v*t*t*(y-19)+t*t*t*(y-8)]});rod(T,P,26,6,(t,s)=>C.red[t],1);
    for(const[u,v]of[[-7,-5],[4,-6]])T.part([[x+u,y+v,C.red[3]],[x+u+1,y+v+1,C.red[0]]]);
    rod(T,[[x-14,y+1],[x+14,y+1]],6,6,(t,s)=>C.white[mod(s,5)<1?Math.max(0,t-1):t],1);const[a,b]=P[8];T.blob([[a+1,b+3,4.4,4.4,on?C.gold:C.brick]],1);if(on)T.part([[a-1,b+2,'#ffffff'],[a,b+2,'#ffffff'],[a-1,b+3,'#ffffff']]);return T}
  function robot(p){const{face='on',v=0,look=[-1,0],t=0,tr=0,sack=0,hb=-1,horn=0,brow=0,wag=0,hatw=0,lamp=1,ha=0,hx=0,hy=0,lh=[-30,36],la=0,gl=[27,24],ga=80,dive=0,soot=0,chim=1,noarms=0,list=0}=p,T=bossSheet(),x=OX,g=OY;
    // the sack, and the brass horn that comes out of it and over his shoulder
    const sk=Math.round(sack*5)/5,hn=Math.round(horn*4)/4,hq=hb<0?-1:Math.round(hb*10)/10;T.part(once('sack'+sk+'/'+hn+'/'+hq,T=>{const w=sk*4,horn=hn,hb=hq;T.blob([[x+29+w*.4,g-32-w*.3,15+w,19+w,C.sack],[x+27,g-52-w,8+w*.6,7+w*.5,C.sack,1]],1,(a,b,q)=>mod(a*2+b-x,13)===0&&q>0?C.sack[q-1]:null);
      box(T,x+30,g-30,x+39,g-21,(a,b)=>mod(a+b,4)<1?C.green[0]:C.green[2],1);for(const[a,b]of[[29,-30],[29,-26],[40,-28],[40,-23],[32,-31],[36,-31],[33,-20],[38,-20]])T.part([[x+a,g+b,C.paper[2]]]);
      rod(T,[[x+17,g-56-w],[x+35,g-57-w]],3.4,3.4,C.gold,1);const e=[x-29-horn*3,g-70-horn*4],P=bend([x+25,g-58-w],[x+2,g-96],e,9);
      rod(T,P,7,13,(q,s,d,f)=>{const u=f(s);return mod(s,14)<1.4?C.gold[0]:C.gold[hb>=0&&Math.abs(u-hb)<.16?Math.min(3,q+1):q]},1);if(hb>=0){const i=Math.min(8,Math.max(0,Math.floor(hb*9)));T.blob([[...P[i],9,9,C.gold]],1)}
      const an=Math.atan2(e[1]-P[7][1],e[0]-P[7][0]),r=11+horn*2,o=[];for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){const u=(i*cs(an)+j*sn(an))/(r*.46),q=(-i*sn(an)+j*cs(an))/r,d=u*u+q*q;if(d<=1)o.push([e[0]+i-2,e[1]+j,d>.66?C.gold[q<-.2?3:q<.5?2:1]:u>.1?C.gold[0]:C.ink])}T.part(o.map(([a,b,c])=>[Math.round(a),Math.round(b),c]),1)}),1);
    // far arm
    if(!noarms)hose(T,bend([x-19,g-38],[x-30,g-30],[x+lh[0]+3,g-lh[1]]));
    T.part(once('tr'+mod(Math.round(tr),24),q=>tracks(q,x,g,Math.round(tr))),1);
    // the barrel
    T.part(once('barrel',T=>{const o=[];for(let h=13;h<=48;h++){const w=21+4.5*sn((h-13)/35*3.14);for(let i=-Math.floor(w);i<=w;i++){const q=i/w,t=q<-.8?1:q<-.35?3:q<.35?2:q<.75?1:0,seam=h===36||Math.abs(q-.42)<.02&&h>30;let c=C.red[t];if(seam)c=C.red[0];else if(h===38&&mod(i,6)===0)c=C.red[3];else if(h===37&&mod(i,6)===0)c=C.red[0];
        if(h>=22&&h<=28)c=C.rubber[h===28?Math.min(3,t+1):h===22?0:Math.max(0,t-1)];if(h<=16)c=C.white[mod(i+h,5)===0?Math.max(0,t-1):t];o.push([x+i,g-h,c])}}T.part(o,1);
      box(T,x-11,g-31,x+2,g-20,(a,b)=>a-x<-8||a-x>0||g-b>28||g-b<23?C.gold[a-x<-8||g-b>28?3:g-b<23?1:2]:C.rubber[1],1);box(T,x-7,g-26,x+3,g-25,C.gold[2],0);
      T.map(['.www.','w...w','....w','..ww.','.w...','wwwww'],{w:C.white[2]},x+13,g-47)}),1);
    // a chimney pot, still stuck on his shoulder
    if(chim)T.part(once('pot'+(dive?1:0),T=>{const l=[];for(let h=44;h<=61;h++)for(let i=14;i<=25;i++)l.push([x+i,g-h,bricks(i,h,i<17?3:i<22?2:1)]);T.part(l,1);box(T,x+12,g-65,x+27,g-61,(a,b)=>C.white[b===g-65?3:a<x+16?2:1],1);if(!dive)box(T,x+15,g-65,x+24,g-64,C.ink,0)}),1);
    // head
    {const H=bossSheet(),X=OX,Y=OY-20,hw=Math.round(hatw*2)/2,bw=Math.round(wag*2.5)/2.5;H.part(once('hat'+hw+'/'+lamp,q=>hat(q,X,Y-22,hw,lamp)),1);pxPoly(H,[[X+16,Y-21],[X+20,Y-24],[X+20,Y-3],[X+16,Y]],C.case[0],1);
      const o=[];for(let j=-22;j<=0;j++)for(let i=-16;i<=16;i++){if(Math.abs(i)>14&&(j<-20||j>-2))continue;o.push([X+i,Y+j,C.case[j<-20||i<-14?3:i>13||j>-2?1:2]])}H.part(o,1);
      screen(H,X-1,Y-11,face,v,look,t);for(const[a,b]of[[14,-17],[14,-12]])H.part([[X+a,Y+b,C.red[2]],[X+a+1,Y+b,C.red[1]],[X+a,Y+b+1,C.red[1]],[X+a+1,Y+b+1,C.red[0]]]);
      H.part(once('beard'+bw,q=>beard(q,X-1,Y+1,bw)),1);
      // moustache and eyebrows of steel wool
      H.blob([[X-7,Y,7,3.4,C.white],[X-14,Y-2.4,3.4,2.8,C.white],[X+5,Y,7,3.4,C.white],[X+12,Y-2.4,3.4,2.8,C.white]],1,(a,b,q)=>mod(a*2-b*3,7)===0&&q>1?C.white[q-1]:null).blob([[X-1,Y-2,2.6,2.2,C.red]],1);
      for(const s of[-1,1])rod(H,[[X-1+s*4,Y-20+brow*(1.8)],[X-1+s*8,Y-21.5-brow*.4],[X-1+s*12,Y-20-brow*2]],4,3,C.white,1);
      put(T,H.g,x-5+hx,g-45+hy,{a:ha,ox:X,oy:Y,R:40,up:46,dn:34})}
    // the arms: a gripping hand, and the one that makes the deliveries
    if(!noarms){const hx1=x+lh[0],hy1=g-lh[1];if(list>0){const L=Math.min(list,lh[1]-2),o=[];for(let j=0;j<=L;j++){const w=Math.round(sn(j*.22+t*.25)*1.4*j/20);for(let i=-7;i<=7;i++)o.push([hx1-8+i+w,hy1-4+j,mod(j,4)===2&&i>-6&&i<(noise(j>>2,1,2)*6)?C.steel[1]:mod(j,4)===2&&i===6?C.green[1]:mod(j,4)===1&&i===5?C.green[2]:C.paper[i<-5?3:i>5?1:2]])}
        for(let q=0;q<list-L;q++)for(let j=0;j<2;j++)o.push([hx1-14-q,g-1-j-Math.round(Math.abs(sn(q*.3))*3),C.paper[j?2:1]]);T.part(o,1);rod(T,[[hx1-16,hy1-5],[hx1,hy1-5]],4,4,C.red,1)}
      hand(T,hx1,hy1,la);
      if(!dive){const[a,b]=gl;hose(T,bend([x+20,g-39],[x+33,g-(b+39)/2-4],[x+a,g-b]));glove(T,x+a,g-b,ga,soot)}
      else hose(T,[0,1,2,3,4,5,6,7,8,9].map(i=>{const t=i/9,v=1-t,h=76+dive*9;return[x+v*v*v*21+3*v*v*t*49+3*v*t*t*(42-dive*4)+t*t*t*19.5,g-(v*v*v*37+3*v*v*t*50+3*v*t*t*(h+16)+t*t*t*60)]}));
      if(dive)box(T,x+12,g-62,x+27,g-61,(a)=>C.white[a<x+16?2:1],0)}
    return T}

  // ---- the box it goes back in, the label, and the belt
  function parcel(S,X,G,p){const{wall=1,lid=1,rib=0,bow=0,tag=0,peep=0}=p,w=27,h=Math.round(40*wall),paper=(a,b,d)=>{const u=mod(a-X+(mod(Math.floor((G-b)/9),2)?6:0),12)-6,v=mod(G-b,9)-4;return Math.abs(u)+Math.abs(v)<2||u===0&&Math.abs(v)<3||v===0&&Math.abs(u)<3?C.blue[3]:C.blue[d]};
    if(h>2){pxPoly(S,[[X+w,G],[X+w+12,G-5],[X+w+12,G-5-h],[X+w,G-h]],(a,b)=>paper(a,b,0),1);box(S,X-w,G-h,X+w,G,(a,b)=>a<X-w+2?C.blue[3]:paper(a,b,a>X+w-4?1:a<X-w+12?2:b>G-5?1:2),1)}
    if(peep&&h>20)box(S,X+7,G-32,X+23,G-23,(a,b)=>Math.abs(a-X-15)>6&&(b===G-32||b===G-23)?null:Math.abs(Math.abs(a-X-14)-4)<1&&b>G-30&&b<G-25&&mod(p.t||0,16)>1?C.led[b<G-28?3:2]:C.ink,1);
    if(lid<1.01){const y=G-h-(1-lid)*60,a=(1-lid)*30;const L=bossSheet();pxPoly(L,[[70,80],[130,80],[142,75],[82,75]],C.blue[3],1);pxPoly(L,[[130,80],[142,75],[142,83],[130,88]],C.blue[0],1);box(L,70,80,130,88,(i,j)=>C.blue[j<82?3:j>86?1:2],1);
      if(rib>.5){pxPoly(L,[[96,80],[104,80],[116,75],[108,75]],C.gold[3],0);box(L,96,80,104,88,(i)=>C.gold[i<98?3:i<102?2:1],0)}put(S,L.g,X,y+2,{a,ox:100,oy:88,R:50,up:20,dn:12})}
    if(rib>0){const m=Math.round(h*Math.min(1,rib*2));box(S,X-4,G-m,X+4,G,(a)=>C.gold[a<X-2?3:a<X+2?2:1],0);if(rib>.5){const n=Math.round(w*(rib-.5)*2);box(S,X-n,G-16,X+n,G-10,(a,b)=>C.gold[b<G-14?3:b<G-11?2:1],0)}}
    if(bow>0){const y=G-h-9,s=bow;S.blob([[X-9*s,y-6*s,9*s,5.4*s,C.gold],[X+10*s,y-6*s,9*s,5.4*s,C.gold]],1).blob([[X-9*s,y-6*s,4*s,2.2*s,[C.gold[0],C.gold[0],C.gold[1],C.gold[1]]],[X+10*s,y-6*s,4*s,2.2*s,[C.gold[0],C.gold[0],C.gold[1],C.gold[1]]]],0);rod(S,[[X,y-3],[X-7*s,y+3]],4,3,C.gold,1);rod(S,[[X,y-3],[X+8*s,y+3]],4,3,C.gold,1);S.blob([[X,y-5*s,3.4,3.4,C.gold]],1)}
    if(tag){const L=bossSheet();box(L,84,80,116,93,(a,b)=>a<86||a>114||b<82||b>91?C.red[2]:C.paper[2],1);small(L,'RETURN',88,84,C.red[1]);L.part([[88,90,C.steel[1]],...Array.from({length:14},(_,i)=>[90+i,90,C.steel[1]])]);put(S,L.g,X-9,G-24,{a:-9,ox:100,oy:86,R:22,up:14,dn:14,sx:tag,sy:tag})}}
  function belt(S,x0,t){const y=BG_-10;for(let x=x0+10;x<216;x+=30)rod(S,[[x,y],[x,BG_]],4,4,C.steel,1);const o=[];for(let i=x0;i<200;i++)for(let j=0;j<10;j++){const d=i-x0<5?Math.hypot(i-x0-5,j-4.5):0;if(d>5)continue;const e=j<3||j>7||d>3;o.push([i,y-5+j,e?C.belt[mod(i+(j>5?t:-t),8)<2?3:j<2?2:1]:C.belt[0]])}S.part(o,1);for(let x=x0+6;x<204;x+=11)S.blob([[x,y,2.2,2.2,C.steel]],0)}

  const place=(p,u,h)=>{const a=rad(p.a||0),c=cs(a),s=sn(a),P=a>0?26:-26;return[X0+(p.x||0)+P+(u-P)*c+h*s,BG_-(p.up||0)+(u-P)*s-h*c]};
  // the stove-pipe that turns up over the student
  const PX=HX+3;
  function pipe(S,p){const{pd=0,gd=0,pw=0}=p;if(pd<=0)return;const b=Math.round(pd*21),x=PX+Math.round(pw);if(gd>-8){const y=b+gd;hose(S,[[x,b-6],[x,y]]);glove(S,x,y,90,.16,1.15)}
    box(S,x-9,-2,x+9,b,(a,c)=>mod(c,9)===0?C.steel[0]:C.steel[a<x-6?1:a<x-2?3:a<x+4?2:a<x+7?1:0],1);box(S,x-12,b-3,x+12,b+2,(a,c)=>C.steel[c===b-3?3:a<x-4?3:a<x+5?2:1],1);if(gd<=-8)box(S,x-8,b+1,x+8,b+2,C.ink,0)}
  function draw(p){const S=bossSheet(),{only=0,off=0,ch=0,cb=0,up=0,x=0,lean=0,sx=1,sy=1,a=0,pack=0,cv=0,t=0,gone=0}=p;if(off)return S.done();if(only){pipe(S,p);return S.done()}
    const X=X0+x,G=BG_-up;
    if(cv)belt(S,cv,t);
    if(pack<2){const H=robot(p),[ox,oy]=place(p,0,0);
      put(S,H.g,ox,oy,{a,sx,sy,lean,top:ch>0?BG_-ch+4:pack?G:999,R:64})}
    // the chimney it came up
    if(ch>0){const l=[],w0=19;for(let h=0;h<=ch;h++){const w=w0+cb*6*Math.exp(-(((h-ch*.6)/9)**2));for(let i=-Math.round(w);i<=w;i++)l.push([X0+i,BG_-h,bricks(i,h,i<-w*.6?3:i<w*.3?2:i<w*.75?1:0)])}S.part(l,1);box(S,X0-23,BG_-ch-2,X0+23,BG_-ch+4,(a,b)=>C.white[b<BG_-ch?3:a<X0-8?2:a<X0+12?2:1],1);for(const[u,d]of[[-20,3],[-9,5],[4,3],[15,6]])box(S,X0+u,BG_-ch+4,X0+u+3,BG_-ch+4+d,C.white[2],0)}
    if(pack>0){if(p.lampup)hat(S,X+3,G-46+(1-p.lampup)*14,Math.sin(t*.8)*.8,mod(t,6)<3);parcel(S,X,G,p)}
    pipe(S,p);
    return clipGround(S,BG_+2).done()}

  // ---- moves
  const BASE={dx:0,y:0,x:0,up:0,a:0,lean:0,sx:1,sy:1,face:'on',v:0,look:[-1,0],t:0,tr:0,sack:0,hb:-1,horn:0,brow:0,wag:0,hatw:0,lamp:1,ha:0,hx:0,hy:0,lh:[-30,36],la:0,gl:[27,24],ga:80,dive:0,soot:0,chim:1,noarms:0,list:0,pd:0,gd:-20,pw:0,only:0,ch:0,cb:0,pack:0,wall:0,lid:2,rib:0,bow:0,tag:0,peep:0,lampup:0,cv:0,off:0,size:1};
  const HIT={a:11,x:3,face:'static',ha:14,hx:4,hy:-3,brow:-1,wag:1.6,hatw:4,lh:[-36,52],la:.6,gl:[36,46],ga:30,sack:.7,horn:.5};
  const IN={sx:.62,chim:0,noarms:1,ch:40};
  const M=MONSTERS.santabot=boss4(draw,BASE,{
    // up a chimney instead of down one
    arrive:[[(k,u)=>({...IN,ch:40*ease(u),up:-90,size:.6}),9],[(k,u)=>({...IN,up:-90+Math.min(1,u*2.4)*56,hatw:wob(k,2),lamp:k%4<2?1:0,face:'shut'}),7],[{...IN,up:-33,hatw:-2,lamp:0,face:'shut'},4,2],[{...IN,up:-74,lamp:0,face:'shut'},3,2],
      [(k,u)=>({...IN,up:-44+u*36,cb:Math.abs(Math.sin(k*1.1)),face:k%2?'cross':'glare',brow:1,hatw:wob(k,2),lamp:k%2,x:wob(k,1)}),10,2],[{...IN,up:-15,cb:1.3,face:'cross',brow:1.6,hatw:-2},4,1],
      [(k,u)=>({up:9+Math.sin(u*2.4)*13,sx:.72+.3*u,sy:1.16-.16*u,face:'wide',brow:-1.6,hatw:-3,wag:-1,lh:[-34,20],la:-.5,gl:[34,14],ga:110,tr:k*3,size:.7}),6],[{up:0,sy:.84,sx:1.08,face:'shut',hatw:4,wag:1.4,lh:[-36,24],gl:[34,18],brow:.6},3,2,'in'],[k=>({up:0,face:'happy',brow:-1,ha:wob(k>>1,3),hatw:wob(k,1.5),lamp:k%4<2?1:0,lh:[-36,54+wob(k>>1,3)],la:.8,sy:1.02}),9,2,'back'],[{},4,4]],
    // it checks its list. It checks it twice
    idle:[[(k,u)=>{const s=(a,z)=>ease(Math.max(0,Math.min(1,(k-a)/(z-a)))),out=s(6,24)-s(58,64),rd=k>=16&&k<40,b=Math.sin(u*TAU_*3);
      return{t:k,hy:Math.round(b*1.1),sy:1+b*.008,wag:Math.sin(u*TAU_*3-.8)*.5,hatw:Math.sin(u*TAU_*3-1.4)*.9+(k>=62&&k<67?wob(k,2):0),lamp:k%12<7?1:0,sack:.12+.12*Math.sin(u*TAU_*3+1),lh:[-30-2*out,36+9*out+(k>=62&&k<66?2:0)],la:.12*out,list:out>.03?6+out*44:0,
        look:rd?[[-1,.6],[.2,.6]][k>>2&1]:k>=46&&k<56?[-1,0]:[-1,0],face:k===3||k===70?'shut':rd?'read':k>=40&&k<46?'?':k>=46&&k<52?'wide':k>=52&&k<60?'ok':k>=60&&k<68?'happy':'on',brow:rd?.4:k>=40&&k<52?-1.4:k>=60&&k<68?-1:0,ha:rd?-5:k>=40&&k<46?7:0,gl:[27,24+b*.8]}},72]],
    // three, two, one: and everything in the sack goes out by the horn
    gifts:[[k=>({face:['3','3','3','3','2','2','2','2','1','1','1','1'][k],sack:.2+k*.1,hx:wob(k,.6),sy:1-k*.007,horn:.1*(k%2),lean:k*.5,brow:.8,hatw:wob(k,1),lamp:k%2,lh:[-30,26]}),12,2],
      ...[0,1,2].flatMap(i=>[[{a:7,x:3,face:'glare',brow:1.2,sack:.9-i*.35,horn:1,hb:-1,sy:1.04,hatw:3,wag:1.2,lh:[-34,40],gl:[31,30]},2,1,'back'],[{a:0,x:3,face:'glare',brow:1.2,sack:1.1-i*.4,hb:.45,sy:.95,wag:-.6,lh:[-32,28]},2,1]]),
      // the last one is rather large
      [k=>({x:3+wob(k,1),face:'cross',brow:1.5,sack:.9-k*.05,hb:Math.min(.95,.1+k*.11),sy:.92,lean:4,hatw:wob(k,2),lamp:k%2}),9,1],[{a:13,x:6,face:'wide',brow:-1.6,sack:-.7,horn:1.2,sy:1.05,hatw:5,wag:2,lh:[-38,50],la:.6,gl:[36,38],ga:40},4,1,'back'],[k=>({x:4,face:'happy',brow:-1,sack:-.6+k*.05,ha:wob(k>>1,2),lh:[-34,50+wob(k>>1,3)],la:.7,lamp:k%4<2?1:0}),9,3],[{},5,4]],
    // down his own chimney, up somebody else's
    delivery:[[{gl:[24,82],ga:35,face:'glare',brow:.8,ha:8,sy:1.03,lh:[-32,30]},6,4],[{gl:[24,88],ga:60,face:'glare',brow:1.2,ha:11,sy:1.05,lh:[-34,30]},3,2],[{dive:1,face:'glare',sy:.93,brow:1.4,ha:-3,lh:[-28,32]},3,1,'in'],
      [(k,u)=>({dive:1+Math.abs(Math.sin(k*1.1))*.8,face:'load',v:u*.7,t:k,pd:Math.min(1,k/3)+(k===4?.12:0),pw:k===4?2:k===5?-1:0,x:wob(k,1),sy:.96,hatw:wob(k,1),lamp:k%2,lh:[-28,30]}),9],
      // it looks first. It is a careful robot
      [k=>({dive:.6,face:'load',v:.72+k*.02,t:k,pd:1,gd:[-4,0,2,2,2,-2][k],pw:0,sy:1,ha:-6}),6],[{dive:1.6,face:'load',v:.98,pd:1,gd:-20,sy:.9,brow:1.6},4,2],[{dive:.2,face:'ok',brow:-1,pd:1,gd:24,pw:0,sy:1.05,ha:-4},1],[{dive:.2,face:'ok',brow:-1,pd:1.05,gd:22,sy:1.05,ha:-4,lamp:1},5],[k=>({dive:.5+k*.1,face:'happy',brow:-1.2,pd:1,gd:22-k*3.4+wob(k,1.5),lamp:k%4<2?1:0,ha:wob(k>>1,2)}),8,1],
      [(k,u)=>({dive:1.5-u,face:'happy',brow:-1,pd:1-u*u*1.1,gd:-20}),6,1],[{gl:[24,86],ga:20,soot:.6,face:'wide',brow:-1.6,sy:1.05,look:[1,-.6]},3,1,'back'],[k=>({gl:[34+wob(k,3),44],ga:20,soot:.45-k*.05,face:'shut',brow:.6}),7,3],[{},5,4]],
    hurt:[[HIT,5,1],[{a:-5,x:0,face:'static',ha:-8,hatw:-3,wag:-1,brow:1,sack:.3,lh:[-32,28]},3,2],[{face:'cross',brow:-1.2,hatw:1},2,2],[{},3,2]],
    // something is wrong with it. Luckily the box was kept
    escape:[[HIT,5,1],[k=>({a:wob(k,3),face:k<3?'static':'error',t:k,brow:-1.6,hatw:wob(k,2),wag:wob(k,.8),lamp:k%2,lh:[-32,44+wob(k,4)],gl:[32,34+wob(k,4)],ga:40}),9,2],
      [(k,u)=>({face:'error',t:k,brow:-1.6,pack:1,wall:.02+u*.98,sy:1-.42*u,sx:1-.34*u,noarms:u>.4?1:0,chim:1,lamp:k%2,hatw:wob(k,1)}),6],[k=>({face:'wide',look:[-1,0],pack:1,wall:1,sy:.58+(k<3?.1:.04),sx:.66,noarms:1,brow:-1.6,lamp:1}),5,1],
      [(k,u)=>({face:'wide',look:[0,-1],pack:1,wall:1,lid:Math.min(1,.1+u*u),sy:.56,sx:.66,noarms:1,brow:-1.6}),5],[{pack:2,wall:1,lid:1,sy:1},2],[(k,u)=>({pack:2,wall:1,lid:1,rib:.1+u*.9,x:wob(k,1)}),6],[{pack:2,wall:1,lid:1,rib:1,bow:1.15},2,1,'back'],[k=>({t:k,pack:2,wall:1,lid:1,rib:1,bow:1,lampup:Math.min(1,k/3),peep:k>3?1:0}),7],
      [{pack:2,wall:1,lid:1,rib:1,bow:1,tag:1.5,peep:1,lampup:1},1],[{pack:2,wall:1,lid:1,rib:1,bow:1,tag:1,peep:1,lampup:.8},4,1],
      [(k,u)=>({t:k,pack:2,wall:1,lid:1,rib:1,bow:1,tag:1,peep:1,lampup:1,cv:Math.round(204-104*ease(Math.min(1,u*1.5))),up:u<.55?0:Math.sin(Math.min(1,(u-.55)/.4)*1.571)*18+(u<.95?4:0),x:u<.55?0:2}),12],
      [(k,u)=>({t:12+k*2,pack:2,wall:1,lid:1,rib:1,bow:1,tag:1,peep:1,lampup:1,cv:100,up:16+(k%5<2?1:0),x:2+100*Math.pow(u,1.2)}),17],[(k,u)=>({t:46+k*2,pack:0,sx:.01,sy:.01,noarms:1,cv:Math.round(100+u*u*104),size:Math.max(.01,1-u)}),5],[{off:1,size:.01},2]]
  },{hits:{gifts:26,delivery:32},shake:{arrive:46,gifts:43,delivery:32,escape:32},gone:84});

  // ---- presents, ribbon, bricks
  const WRAP=[[C.blue,C.gold],[C.green,C.red],[C.pink,C.white],[C.gold,C.blue],[C.red,C.green]],GIFT=[];
  const gift=i=>GIFT[i]||(GIFT[i]=(()=>{const T=bossSheet(),[A,B]=WRAP[i%5];pxPoly(T,[[94,44],[106,44],[110,41],[98,41]],A[3],1);pxPoly(T,[[106,44],[110,41],[110,53],[106,56]],A[0],1);box(T,94,44,106,56,(a,b)=>Math.abs(a-100)<2||Math.abs(b-50)<1?B[a<100?3:2]:mod(a+b*2,5)===0?A[3]:A[a<96?3:b>54?1:2],1);T.blob([[97.5,40,2.8,2,B],[103.5,40,2.8,2,B]],1).blob([[100.5,41,1.4,1.4,B]],0);return T.done()})());
  function throwGift(p,x,y,i,a=0,s=1){const G=gift(i),c=cs(a),n=sn(a),r=Math.ceil(14*s);for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const q=G[Math.round(49+(-u*n+v*c)/s)],w=q&&q[Math.round(102+(u*c+v*n)/s)];if(w)p(Math.round(x)+u,Math.round(y)+v,w)}}
  function ribbons(p,k,x,y,i,n=7,z=1){if(k<0||k>13)return;const[A,B]=WRAP[i%5];for(let j=0;j<n;j++){const a=-.3-j/(n-1)*2.5+(fxRand(j,i)-.5)*.4,L=(10+k*3.2-(k*k)*.1)*z,s0=(4+Math.max(0,k-1)*2.5)*z,R=j%2?A:B;for(let s=s0;s<L;s+=.7){if(k>8&&fxRand(Math.floor(s/2)+j*31,k)<(k-8)/6)continue;const w=sn(s*.55+j)*2.6,X=x+cs(a)*s-sn(a)*w,Y=y+sn(a)*s+cs(a)*w+s*s*.012+k*k*.06,f=cs(s*.55+j)>0;p(X,Y,R[f?3:1]);p(X,Y+1,R[f?2:0])}}
    for(let j=0;j<12*z;j++){const v=1.2+fxRand(j,i+9)*2.2,a=fxRand(j,i+4)*6.28,X=x+cs(a)*v*k,Y=y+sn(a)*v*k-k*1.6+k*k*.16;if(k<11||j%2){p(X,Y,WRAP[j%5][0][k+j&1?3:2]);p(X+1,Y,WRAP[j%5][0][2])}}}
  function rubble(p,k,x,y,n,seed){if(k<0||k>22)return;for(let i=0;i<n;i++){const v=(fxRand(i,seed)-.5)*7,h=2+fxRand(i,seed+1)*3.4;let X=x+(fxRand(i,seed+2)-.5)*30+v*k,Y=y-fxRand(i,seed+3)*34-h*k+k*k*.36;const g=GY+fxRand(i,seed+4)*5;if(Y>g){Y=g;if(k>15&&i%2)continue}for(let b=0;b<3;b++)for(let a=0;a<5;a++)p(X+a,Y+b-2,b===0?C.brick[3]:a===4||b===2?C.brick[1]:C.brick[2])}}
  function smoke(p,k,x,y,seed,R=C.steel){if(k<0||k>22)return;const u=k/22,r=2+u*4.5,X=x+sn(u*5+seed)*2.4+u*8,Y=y-u*20;for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++)if(i*i+j*j<=r*r&&fxRand(Math.round(i+20)*31+Math.round(j+20),seed)>(u-.45)*1.7)p(X+i,Y+j,R[i+j<-r*.5?3:i+j<r*.6?2:1])}
  const over=(p,mv,k)=>{const q=(M.moves[mv][k]||[])[0];if(!q||!(q.pd>0))return;M.draw({...q,only:1}).forEach((r,b)=>r.forEach((c,a)=>{if(c)p(a,b,c)}))};
  BOSS_FX.santabot=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,X=X0,cx=X+20;
    if(mv==='arrive'){for(let t=0;t<8;t+=2){puff(p,k-t,X-20,GY,7,BC.snow,t);puff(p,k-t,X+20,GY,7,BC.snow,t+1)}bits(p,k-1,X,GY-2,14,BC.snow,{sp:3,up:2.4,seed:3,life:11});for(let i=0;i<3;i++)smoke(p,k-24-i*3,X-10+i*8,GY-44,i);
      rubble(p,k-36,X,GY,22,5);star(p,k-36,X,GY-44,16,BC.gold);puff(p,k-36,X-14,GY-20,10,C.brick,1);puff(p,k-36,X+14,GY-20,10,C.brick,2);ring(p,k-43,X,GY+2,22,80,BC.snow,.2,9);puff(p,k-43,X-34,GY,11);puff(p,k-43,X+36,GY,11,BC.snow,2)}
    if(mv==='idle'){const q=k%72;for(let i=0;i<3;i++)smoke(p,(k+i*12)%36,cx,GY-67,i);if(q>=52&&q<58)glint(p,q-52,X-14,GY-64,3);if(q>=58&&q<64)for(let i=0;i<3;i++)p(X-38+i*3,GY-46-(q-58)*2+i*4,'#ffffff')}
    if(mv==='gifts'){const mz=[X-34,GY-76],put1=(t0,i,land,tx,s=1)=>{const T=land-t0,u=(k-t0)/T;if(u<0)return;const G=GY-5*s,x1=mz[0]-24,x2=(x1+tx)/2+6;
          if(u<1){let x,y;if(u<.55){const v=u/.55;x=mz[0]+(x1-mz[0])*v;y=mz[1]+(G-mz[1])*v*v-sn(v*3.14)*6}else{const v=(u-.55)/.45;x=x1+(tx-x1)*v;y=G-sn(v*3.14)*(20-s*4)-(v)*12}throwGift(p,x,y,i,-u*9,s)}
          puff(p,k-t0-T*.55,x1,GY,6*s,BC.snow,i);star(p,k-land,tx,G-12,11*s,BC.gold);ribbons(p,k-land,tx,G-12,i,7,s)};
      if(k<12&&k%4<2)glint(p,k%4,X-14,GY-72,3);[12,16,20].forEach((t,i)=>{star(p,k-t,mz[0]-3,mz[1]-2,12,BC.gold);puff(p,k-t,mz[0]-4,mz[1],7,C.steel,i);put1(t,i,[26,30,34][i],HX+[14,0,10][i])});
      star(p,k-33,mz[0]-3,mz[1]-2,18,BC.gold);puff(p,k-33,mz[0],mz[1],10,C.steel,8);
      {const u=(k-33)/10;if(u>=0&&u<1)throwGift(p,mz[0]+(HX+6-mz[0])*u,mz[1]+(GY-22-mz[1])*u*u-sn(u*3.14)*10,4,-u*5,1.9);const h=k-43;star(p,h,HX+6,GY-22,20,BC.gold);puff(p,h,HX-12,GY,10);puff(p,h,HX+24,GY,10,BC.snow,2);ribbons(p,h,HX+6,GY-18,4,7,1.6);ring(p,h,HX+6,GY+1,14,60,BC.snow,.22,9)}}
    if(mv==='delivery'){puff(p,k-9,cx,GY-66,8,C.rubber,1);for(let i=0;i<4;i++)smoke(p,k-10-i*4,cx,GY-67,i,C.rubber);for(const t of[12,16])bits(p,k-t,PX,3,6,BC.snow,{sp:2,up:.6,seed:t,life:9});bits(p,k-22,PX,24,8,C.rubber,{sp:1.4,up:.4,seed:2,life:9});
      over(p,mv,k);const h=k-32;star(p,h,PX-2,GY-36,18,BC.gold);star(p,h-1,PX+14,GY-28,9,BC.snow);star(p,h-1,PX-16,GY-30,9,BC.snow);ring(p,h,PX,GY+1,12,52,BC.snow,.24,9);puff(p,h,PX-14,GY,9);puff(p,h,PX+16,GY,9,BC.snow,2);bits(p,h,PX,GY-34,12,C.rubber,{sp:3,up:1.6,seed:6,life:10});
      if(h>=5&&h<20)for(let i=0;i<4;i++){const a=h*.4+i*1.571;glint(p,mod(h+i*2,6),PX+cs(a)*13,GY-38+sn(a)*3.4,2)}
      puff(p,k-52,cx,GY-72,9,C.rubber,3);bits(p,k-55,X+38,GY-46,10,C.rubber,{sp:2,up:1,seed:4,life:9})}
    if(mv==='hurt'||mv==='stun'){for(let i=0;i<5;i++){const a=fxRand(i,k)*6.28;if(k<6)for(let q=6;q<14;q+=1)p(X-6+cs(a)*q*1.6,GY-56+sn(a)*q,i%2?'#ffffff':'#7cf4e0')}bits(p,k,X-16,GY-40,12,C.steel,{sp:3,up:2.2,seed:5,life:12});star(p,k,X-22,GY-44,10,BC.gold)}
    if(mv==='escape'){bits(p,k,X-16,GY-40,14,C.steel,{sp:3.4,up:2.4,seed:5,life:13});star(p,k,X-22,GY-44,10,BC.gold);for(let i=0;i<4;i++)smoke(p,k-4-i*3,X-14+i*10,GY-66,i,C.rubber);puff(p,k-15,X-28,GY,9);puff(p,k-15,X+32,GY,9,BC.snow,2);
      puff(p,k-31,X-26,GY-42,7);puff(p,k-31,X+30,GY-42,7,BC.snow,3);star(p,k-38,X,GY-52,13,BC.gold);star(p,k-47,X-9,GY-24,14,[C.red[1],C.red[2],C.red[3],'#ffffff']);puff(p,k-61,X-20,GY-10,6,BC.snow,1);puff(p,k-61,X+22,GY-10,6,BC.snow,2);if(k>=48&&k<80)glint(p,(k-48)%8,X-22,GY-34,2)}
  };
}
