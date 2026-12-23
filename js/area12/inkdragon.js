'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The ink dragon, the last one. Somebody dipped a great brush once, and did not lift it until there was a dragon: thick and wet at the neck,
// dry and broken at the tail, where the paper shows through. One thing was left out, and everybody knows why. With an eye, it would fly away.
// arrive: the stroke is written. Then horns, mane, claws. A picture; it is very good; it has no eye. The red seal comes off the page and gives it one.
// idle:   he winds through his clouds. The seal in his eye slips and hangs upside down. He blinks it straight, with dignity.
// scroll: he runs off the paper like water. An empty page. Then one stroke, right across it, as thick as a house, and you are standing in the way.
// black:  he breathes in all the clouds, and breathes out ink, until there is nothing but black, and one red eye. It shuts. It opens next to you.
// hurt:   the stroke breaks up, all its hairs apart, and closes again.
// escape: he bows. He has an eye now, so he does what they always do: up, and up. The seal comes down after him, and signs the picture.
{
  const C={ink:['#0c0e20','#1e2440','#3c4868','#8894ac'],face:['#646a80','#b4aa98','#eaddbc','#fffaea'],mane:['#0c0e20','#20263e','#46526e','#a4aebc'],gold:['#8a5414','#d09428','#f8c850','#fff2b4'],red:['#7c1418','#c42c20','#ee5230','#ff9468'],cloud:['#7c8890','#a8aca4','#cfc8b0','#f0e6cc'],rim:'#f8ecce',mouth:['#3c0c18','#7c1418','#c43c34'],line:'#0c0e20'};
  const G=BG_,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const kept={},keep=(id,f)=>kept[id]||(kept[id]=f());

  // ---- the way he goes. His body lies on the piece of it that his head has just been over, so he really does follow his own nose
  const REST=[[106,41],[120,39],[138,27],[162,20],[184,31],[187,50],[168,62],[144,61],[125,70],[127,85],[149,89],[173,82],[190,87],[198,75]];
  const make=P=>{const Q=smooth(P,4),L=[0];for(let i=1;i<Q.length;i++)L.push(L[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));return{Q,L,n:L[L.length-1]}};
  const back=REST.slice().reverse(),LEN=make(back).n;
  const WAY={a:make([...back,[92,37],[88,23],[106,13],[142,15],[190,17],[250,22],[430,26],[440,64],[280,66],[200,66],[120,64],[40,64],[-34,60],[-66,44],[-30,34],[40,33],[130,34],[230,36],[272,60],[240,76],...back]),b:make([...back,[90,46],[78,34],[88,16],[116,10],[146,18],[150,42],[126,54],[104,40],[108,14],[126,-20],[134,-120],[134,-420],[134,-600]])};
  const on=(w,d)=>{const{Q,L,n}=w;d=cl(d,0,n);let a=0,b=L.length-1;while(b-a>1){const m=a+b>>1;if(L[m]<=d)a=m;else b=m}const u=(d-L[a])/(L[b]-L[a]||1);return[mix(Q[a][0],Q[b][0],u),mix(Q[a][1],Q[b][1],u)]};
  const reach=(w,from,f)=>{for(let d=from;d<w.n;d++)if(f(on(w,d)))return d;return w.n};
  const D_OUT=reach(WAY.a,LEN,q=>q[0]>420),D_IN=reach(WAY.a,D_OUT+30,q=>q[0]<214),D_HIT=reach(WAY.a,D_IN,q=>q[0]<58),D_TOP=reach(WAY.a,D_HIT+60,q=>q[0]>120),D_END=WAY.a.n;

  // ---- the head, facing left. (HX_,HY_) is where the neck goes in
  const HX_=62,HY_=44,EXY=[41,33];
  const SEAL=['.rrrrr.','rcccccr','rcrrrcr','rcrkrcr','rcrrrcr','rcccccr','.rrrrr.'],SEALT=['...r...','..rcr..','.rcrcr.','rcrkrcr','.rcrcr.','..rcr..','...r...'],DOT='#4a0c18';
  const eyeAt=(T,e,x,y)=>{const o=[],W=7.4,H={shut:0,smile:0,hurt:0,half:4,angry:6.4,wide:7.4,blank:6.6,see:6.4,slip:6.4,tilt:6.4,left:6.4,right:6.4}[e];
    if(!H){if(e==='hurt')for(let i=-6;i<=6;i++)for(const s of[-1,1])for(let w=0;w<2;w++)o.push([x+i,y+i*.7*s+w,C.line]);else for(let i=-7;i<=7;i++)for(let w=0;w<2.4;w++)o.push([x+i,y+(e==='smile'?-1:1)*(3-i*i*.09)*(e==='smile'?1:1)+w-(e==='smile'?-2:2),C.line]);T.part(o,0);return}
    for(let b=-H-1;b<=H+1;b++)for(let a=-W-2;a<=W+2;a++){const d=(a/W)**2+(b/H)**2,D=(a/(W+1.6))**2+(b/(H+1.6))**2,lid=e==='angry'?b<-3+a*.42:e==='half'?b<-1:false;if(D>1)continue;o.push([x+a,y+b,d>1||lid?C.line:a+b<-6?'#ffffff':a+b>7?'#d8ccb4':'#fffaf0'])}T.part(o,0);
    if(e!=='blank'){const[a,b]={angry:[-2,1],wide:[-1,0],see:[-2,0],slip:[-1,4],tilt:[0,2],left:[-4,0],right:[4,0],half:[-1,2]}[e],M=e==='tilt'||e==='slip'?SEALT:SEAL;const q=[];M.forEach((r,j)=>[...r].forEach((c,i)=>{const X=a+i-3,Y=b+j-3;if(c==='.'||(X/W)**2+(Y/H)**2>.98||(e==='angry'&&Y<-3+X*.42)||(e==='half'&&Y<-1))return;q.push([x+X,y+Y,c==='k'?DOT:c==='c'?(e==='wide'?'#fff4d8':'#ffd8b8'):j<3&&i<4?C.red[2]:C.red[1]])}));T.part(q,0)}};
  // one lock of hair, one touch of the brush: it comes down round, bends, and leaves in single hairs
  const lock=(T,x,y,ang,len,w,curl,dark=0)=>{const o=[];let g=rad(ang);for(let i=0;i<len*2;i++){const t=i/len/2,h=w*(t<.18?.55+t*2.5:1-Math.pow((t-.18)/.82,1.5)*.94),nx=-Math.sin(g),ny=Math.cos(g);for(let v=-h;v<=h+1.2;v+=.5){const hair=Math.round(v*1.5)+20;if(v>h){if(t<.7&&t>.06)o.push([x+nx*v,y+ny*v,t<.5?'#cfc4a4':C.ink[3]]);continue}if(t>.62&&fxRand(hair,ang+len|0)<(t-.62)*1.5&&fxRand(i>>3,hair)<.8)continue;const l=(nx*v*-.4-ny*v*.9)/w;o.push([x+nx*v,y+ny*v,C.ink[Math.max(0,Math.min(3,(l>.42?2:l>.1?1:0)+(l>.66&&t>.1&&t<.6?1:0)-(t>.6?1:0)))]])}x+=Math.cos(g)*.5;y+=Math.sin(g)*.5;g+=rad(curl/len/2*(.4+t*1.2))}T.part(o,1)};
  const head=(eye,jaw,puff)=>keep('h'+[eye,jaw,puff],()=>{const T=pxSheet(116,100),j=jaw,pf=puff*4,st=(x,y,l,w,g)=>T.shard(x,y,l,w,g,[C.ink[0],C.ink[0],C.ink[1],C.ink[2]],1);
    // mane: every lock is one touch of the brush
    for(const[x,y,g,l,w,c]of[[56,34,-58,34,4.6,70],[60,37,-34,42,5,48],[63,42,-12,46,5.2,30],[62,48,8,42,5,-14],[58,53,28,36,4.6,-30]])lock(T,x,y,g-pf,l+puff*2,w,c,1);
    // horns, gold
    for(const[a,b,s]of[[55,21,.8],[48,20,1]]){const l=(x0,y0,x1,y1,w0,w1)=>T.limb([a+x0*s,b+y0*s],[a+x1*s,b+y1*s],w0*s,w1*s,C.gold,1);l(0,3,6,-6,6.6,5.2);l(6,-6,18,-11,5,4);l(18,-11,31,-9,3.8,1.2);l(9,-8,12,-17,3.8,1.4)}
    for(const[x,y,g,l,w,c]of[[52,29,-44,27,4,60],[57,37,-20,32,4.4,38],[58,45,4,31,4.4,12],[54,51,30,27,4,-24]])lock(T,x,y,g-pf,l+puff,w,c);
    T.shard(56,31,15,9,-24,C.face,1);T.shard(57,31,11,5,-24,[C.red[0],C.red[0],C.red[1],C.red[1]],0);
    // lower jaw, and what is behind it
    if(j>0){pxPoly(T,[[52,42],[24,40],[19,44],[21,46+j*.9],[34,50+j],[52,50]],(x,y)=>x>44?C.mouth[0]:y>43+j*.62?C.mouth[2]:C.mouth[1],0)}
    for(const[x,y,g,l,w,c]of[[42,52,72,20,3.4,-50],[36,53,88,23,3.6,-56],[29,52,104,20,3.2,-60]])lock(T,x,y+j*(1.05-(x-25)*.02),g,l,w,c);
    T.blob([[34,49+j*1.02,12,4.8,C.face],[25,47.8+j*1.16,5.6,4,C.face],[48,47+j*.4,9,7,C.face]],1);
    for(const[x,l]of[[22,5.4],[28,4],[34,3.6]])if(j>2)T.shard(x,46+j*1.05,Math.min(l+1.6,j+1),3.4,-90,['#c8bca8','#fff8e8','#ffffff','#ffffff'],1);
    // skull, cheek, a short heavy muzzle and a nose like a bun
    T.blob([[46,33,14.5,12,C.face],[53,41,10,9.6,C.face],[36,37.6,13,9,C.face,1],[26,37,9,8,C.face,2],[22,32.5,7.4,6.6,C.face,4]],1,(x,y,t)=>x>45&&y>36&&((Math.round(x)+Math.round(y)*2)%6===0)?C.face[Math.max(0,t-1)]:null);
    // the ridge of the nose, in folds
    for(const[x,y]of[[29,28.4],[33,27.4],[37,26.4]]){const o=[];for(let i=-2;i<=6;i++)o.push([x+i*.35+Math.sin(i*.6),y+i*.9,C.ink[i<0?1:2]]);T.part(o,0)}
    // the line of the mouth goes up at the end. He cannot help it
    {const o=[];for(let i=0;i<=33;i++){const x=18+i,y=43.8-Math.sin(i/33*5.4)*1.4-(i>25?(i-25)*.5:0);o.push([x,y,C.line],[x,y+1,C.line]);if(i>4&&i<24)o.push([x,y-1.6,C.face[1]])}T.part(o,0)}
    for(const[x,l]of[[21,8],[28,4.4],[34,3.8],[40,3.4]])T.shard(x,44.4,j>2?l+1:l*.8,4,92,['#c8bca8','#fff8e8','#ffffff','#ffffff'],1);
    T.map(['..kk.','.kkkk','kkk..','.k...'],{k:C.line},16,33);
    // cheek fins, and wrinkles of a brush that was nearly dry
    for(const[x,y,g,l,w,c]of[[51,45,30,17,2.6,-50],[52,40,8,17,2.6,-40]])lock(T,x,y,g-pf,l,w,c);
    eyeAt(T,eye,EXY[0],EXY[1]);
    // brow
    const E=/angry|hurt/.test(eye)?[[28,24,20,22,3.6,-60],[38,28,-26,24,3.4,-20]]:/wide|blank/.test(eye)?[[29,25,-36,26,3.4,40],[40,19,-20,20,3,-24]]:[[28,28,-28,27,3.8,34],[41,22,-14,21,3.2,-26]];for(const[x,y,g,l,w,c]of E)lock(T,x,y,g,l,w,c);
    const g=T.done(),o=g.map(r=>r.slice());for(let y=1;y<99;y++)for(let x=1;x<115;x++)if(!g[y][x]&&(g[y][x-1]||g[y][x+1]||g[y-1][x]||g[y+1][x]))o[y][x]=C.rim;return o});

  // ---- clouds: flat washes, with curls. Made once and moved about
  const cloud=(w,h,sd)=>keep(['c',w,h,sd].join(),()=>{const W=w*2+12,H=h*2+12,T=pxSheet(W,H),B=[],n=Math.max(4,Math.round(w/4.6));for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,r=h*(.42+.42*fxRand(i,sd))*(1-u*u*.5);B.push([W/2+u*(w-r),H/2+h*.35-r*.55,r*1.25,r])}
    const o=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let e=9,b0=null;for(const b of B){const d=Math.hypot((x-b[0])/b[2],(y-b[1])/b[3]);if(d<e){e=d;b0=b}}const flatY=H/2+h*.55;if(e>1||y>flatY)continue;const t=(y-b0[1])/b0[3]+(x-b0[0])/b0[2]*.4;o.push([x,y,e>.84&&t<.3?C.cloud[3]:t<-.25?C.cloud[2]:t<.35?C.cloud[1]:C.cloud[0]])}T.part(o,0);
    for(const b of B.filter((q,i)=>i%2===0&&q[3]>4)){const q=[];for(let a=0;a<5.4;a+=.16){const r=b[3]*(.7-a*.12);q.push([b[0]+Math.cos(a-2.4)*r*1.2,b[1]+Math.sin(a-2.4)*r,a>3.4?'#949a98':'#717c86'])}T.part(q,0)}
    const g=T.g,z=g.map(r=>r.slice());for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!g[y][x]&&(g[y+1][x]||g[y][x-1]||g[y][x+1]||g[y-1][x]))z[y][x]='#7a858c';return z});
  const CL=[[152,42,26,13,1],[184,70,20,10,2],[104,80,22,10,3],[122,14,20,8,4],[176,97,30,11,5],[112,98,28,10,6]];

  function draw(p){
    const{gone,way,D,lm,wm,amp,ph,seen,dry,hv,eye,jaw,puff,ha,hd,wh,clo,cx,legs,claw,nob}=p,S=bossSheet(),g=S.g;if(gone)return g;
    const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>0&&x<199&&y>0&&y<BG_+2)g[y][x]=c},puts=(st,x,y,hole)=>{const H=st.length,W=st[0].length;x=Math.round(x-W/2);y=Math.round(y-H/2);for(let b=0;b<H;b++)for(let a=0;a<W;a++){const c=st[b][a];if(c&&!(hole>0&&fxRand((a+x)>>1,((b+y)>>1)+hole*0)<hole))set(x+a,y+b,c)}};
    const cloudAt=i=>{const[x,y,w,h,s]=CL[i];if(clo>.02)puts(cloud(w,h,s),x+Math.sin(ph*1+i*2)*4*(i%2?1:-1)+cx*(1+i%3*.3),y+Math.sin(ph+i)*1.4,1-clo)};
    for(const i of[0,1,2,3])cloudAt(i);
    const w=WAY[way],L=LEN*lm,P=[],N=Math.ceil(L);
    // the line of the stroke, from the head back
    for(let i=0;i<=N;i+=2){const s=i/L,q=on(w,D-i),e=on(w,D-i+3),b=on(w,D-i-3),l=Math.hypot(e[0]-b[0],e[1]-b[1])||1,tx=(e[0]-b[0])/l,ty=(e[1]-b[1])/l,a=Math.sin(i*.052+ph)*amp*Math.min(1,s*3.2),f=1-ss(s/.17);P.push([q[0]-ty*a+hd[0]*f,q[1]+tx*a+hd[1]*f])}
    const hw=s=>(s<.08?8+s*18:s<.32?9.4+(s-.08)*7.6:s<.62?11.2-(s-.32)*8:s<.88?8.8-(s-.62)*17:4.4-(s-.88)*28)*wm;
    const T=P.map((q,i)=>{const a=P[Math.max(0,i-2)],b=P[Math.min(P.length-1,i+2)],l=Math.hypot(a[0]-b[0],a[1]-b[1])||1;return[(a[0]-b[0])/l,(a[1]-b[1])/l]});
    const leg=(s,sw,far)=>{const i=Math.min(P.length-1,Math.round(s*L/2));if(s>seen||!P[i])return;const q=P[i],t=T[i],k=T[0][0]<.12?1:-1,R=far?[C.ink[0],C.ink[0],C.ink[0],C.ink[1]]:[C.ink[0],C.ink[0],'#171b32',C.ink[2]],h=hw(s)*.5,o=[q[0],q[1]+h*.6],kn=[o[0]+k*(7+sw*2),o[1]+9],f=[kn[0]-k*(13+sw*6),kn[1]+4-Math.abs(sw)*4],O=pxSheet(200,112);
      O.limb(o,kn,8.6*wm,6.4,R,0).limb(kn,f,6.4,4.6,R,1);for(const[a,l]of[[-20,12],[8,11],[34,9]])O.shard(kn[0]+k*1,kn[1]-1,l,5,k>0?a:180-a,R,1);
      for(const a of[-34,-8,18,50]){const A=(k>0?180:0)+(k>0?-1:1)*a*(1-claw*.35),z=[f[0]+Math.cos(rad(A))*6,f[1]+Math.sin(rad(A))*6];O.limb(f,z,4.2,3.4,R,1);O.shard(z[0],z[1],7+claw*1.5,4,A+(k>0?-1:1)*(18+claw*20),C.gold,1)}
      const r=O.done();for(let y=1;y<111;y++)for(let x=1;x<199;x++)if(!r[y][x]&&(r[y][x-1]||r[y][x+1]||r[y-1][x]||r[y+1][x]))set(x,y,C.rim);for(let y=1;y<111;y++)for(let x=1;x<199;x++)if(r[y][x])set(x,y,r[y][x])};
    const DR=.56-dry*.55;
    const body=(s1,s0)=>{for(let d=Math.min(seen,s1)*L;d>=s0*L;d-=.5){const s=d/L,x=d/2,i=Math.min(P.length-2,x|0),u=x-i,X=mix(P[i][0],P[i+1][0],u),Y=mix(P[i][1],P[i+1][1],u);if(X<-24||X>224||Y<-24||Y>124)continue;const tx=T[i][0],ty=T[i][1],h=hw(s),k=cl(-tx*2.4,-1,1),sg=k<0?-1:1,m=(d%10)/10,sp=s<.8&&s>.04?6.4*wm*Math.max(0,1-m*1.25)*Math.abs(k):0;
        const wet=seen<1&&s>seen-.05?1:0;
        for(let c=-h-1.2-(sg>0?sp:0);c<=h+1.2+(sg<0?sp:0);c+=.5){const v=c/h,back=-v*sg,q=v*k; // c<0: the left side of him as he goes
          // hairs that ran out of ink
          const hair=Math.round(c*1.25/wm)+60,run=(s-DR-fxRand(hair,7)*.26)/.42*(dry>.1&&legs>-9&&(Math.abs(s-.475)<.07||Math.abs(s-.64)<.06)?.25:1);if(run>0&&fxRand(Math.floor((d+hair*3)/9)+hair*17,8)<run*1.15)continue;
          const px=X+ty*c*-1*-1,py=Y-tx*c;let col;const a=Math.abs(v);
          if(a>1){const e=(Math.abs(c)-h);if(back>0&&e<sp)col=e>sp-1.6?C.rim:e>sp-3?C.ink[2]:C.ink[0];else if(e<1.2&&run<.1)col=C.rim;else continue}
          else if(q>.42){const z=(d%6.4);col=z<1.3?C.ink[1]:q>.86?C.face[0]:z<3?C.face[1]:C.face[2]}
          else{const lx=ty*v,ly=-tx*v,li=-.5*lx-.75*ly,cw=7.6*wm,H2=4.4*wm,jx=Math.floor(d/cw),e=(()=>{let r=null;for(let z=jx+1;z>=jx-1&&r===null;z--){const yy=c+(z&1?H2:0),n=Math.round(yy/(H2*2)),R=Math.hypot((d-z*cw)/1.1,yy-n*H2*2);if(R<H2*1.25)r=R/(H2*1.25)}return r===null?1:r})();
            col=e>.84?C.ink[li>.42?3:li>.05?2:1]:C.ink[li>.62?2:li>.3?1:0];if(run>0&&col===C.ink[0]&&fxRand(hair,3)>.6)col=C.ink[2]}
          if(wet)col=C.ink[0];set(px,py,col)}}};
    if(!nob){body(1,.5);cloudAt(4);if(legs>-9)leg(.65,-legs,0);body(.5,.0);if(legs>-9)leg(.485,legs,0)}
    if(hv){const q=P[0],t=T[0],R=t[0]>.12,A=R?Math.atan2(t[1],t[0]):Math.atan2(-t[1],-t[0]),a=(A*.75+rad(R?-ha:ha)),st=head(eye,Math.round(jaw),Math.round(puff)),c=Math.cos(-a),s=Math.sin(-a),f=R?-1:1,at=(x,y)=>{const u=(x-HX_)*f,v=y-HY_;return[q[0]+u*c+v*s,q[1]-u*s+v*c]};
      const thread=(x,y,dx,dy,l,wv)=>{const z=at(x,y),o=[];let X=z[0],Y=z[1],g0=Math.atan2(dy,dx*f)+a;for(let i=0;i<l;i++){o.push([X,Y]);X+=Math.cos(g0);Y+=Math.sin(g0);g0+=(Math.sin(i*.17-wh*2+wv)*.11+wv*.012)*f}o.forEach(([x,y],i)=>{const w2=i<l*.35?1:0;for(let b=-1;b<=1+w2;b++)for(let e=-1;e<=1;e++)set(x+e,y+b,C.rim)});o.forEach(([x,y],i)=>{set(x,y,C.ink[0]);if(i<l*.35)set(x,y+1,C.ink[1])})};
      if(hv>1)thread(24,40,.4,1,38,-2.4);
      const o=[];for(let y=-68;y<=68;y++)for(let x=-70;x<=70;x++){const u=(x*c-y*s)*f,v=x*s+y*c,k=st[Math.round(HY_+v)]&&st[Math.round(HY_+v)][Math.round(HX_+u)];if(k)set(q[0]+x,q[1]+y,hv===1?(k===C.rim?k:C.ink[1]):k)}
      if(hv>1)thread(19,40,-1,.5,44,2.2)}
    cloudAt(5);
    return g;
  }
  const BASE={dx:0,y:0,way:'a',D:LEN,lm:1,wm:1,amp:2,ph:0,seen:1,dry:0,hv:2,eye:'see',jaw:0,puff:0,ha:0,hd:[0,0],wh:0,clo:1,cx:0,legs:0,claw:0,nob:0,gone:0,size:1.2};
  const SHIT=26,BHIT=41;
  const PH=k=>k*TAU_/40;
  const MAD={eye:'angry',puff:1,claw:1},HIT={eye:'hurt',jaw:9,dry:.58,amp:9,hd:[12,-3],ha:16,puff:3,claw:0,legs:1};
  const GO=(a,b,n)=>k=>mix(a,b,(k+1)/n);
  MONSTERS.inkdragon=boss4(draw,BASE,{
    arrive:[[{gone:1,size:.1},3],[(k,u)=>({hv:0,clo:0,seen:Math.max(.02,1-(1-u)**1.6),legs:-10,size:.6}),17,1],[{hv:1,clo:0,eye:'blank',legs:-10},3,1],[{hv:2,clo:.4,eye:'blank',legs:0},2],[{clo:.8,eye:'blank'},2],[{eye:'blank'},14],
      [k=>({eye:k<3?'shut':'wide',hd:[k<3?5:2,k<3?3:0],ha:k<3?-8:0,puff:k<3?2:0,claw:0}),6,1],[{eye:'left'},3],[{eye:'right'},3],[k=>({...MAD,jaw:11,hd:[-4,-6+(k%2)],ha:13,puff:3,amp:4+(k%2),ph:PH(k),wh:k*.4,legs:Math.sin(k)*.5,cx:k*1.6,clo:1}),12,3,'back'],[{ph:0,wh:0,cx:4},4,4],[{},3,3]],
    idle:[[k=>({ph:PH(k),wh:PH(k),amp:2.2,hd:[Math.sin(PH(k))*1.6,Math.sin(PH(k)+1)*2.4],ha:Math.sin(PH(k)+.6)*3,legs:Math.sin(PH(k))*.5,claw:Math.max(0,Math.sin(PH(k)-1)),jaw:k>14&&k<24?Math.sin((k-14)/10*3.14)*4:0,eye:k===8||k===9?'shut':k>26&&k<34?'left':'see'}),40,3],
      [k=>{const n=k<8?0:k<16?1:k<22?2:3;return{ph:PH(k),wh:PH(k),amp:2.2,hd:[Math.sin(PH(k))*1.6+(n===2?wob(k,2.4):0),Math.sin(PH(k)+1)*2.4+(n===1?2:0)],ha:Math.sin(PH(k)+.6)*3-(n===1?9:0),legs:Math.sin(PH(k))*.5,claw:Math.max(0,Math.sin(PH(k)-1)),puff:n===2?2:0,eye:k<4?'see':n===0?'tilt':n===1?'slip':n===2?'shut':k<27?'wide':k<30?'see':'see'}},40,1]],
    // the whole scroll
    scroll:[[k=>({...MAD,hd:[k*2.2,2+k*.5],ha:-10,amp:2+k*.9,ph:k*.2,wh:k*.3,legs:-.6,cx:k}),6,4],[k=>({...MAD,D:mix(LEN,D_OUT+LEN*.86,((k+1)/9)**1.35),amp:3,ph:1.2+k*.5,wh:2+k*.8,legs:1,jaw:3,clo:Math.max(0,1-k*.14),cx:6+k*5,size:1.2-k*.12}),9,1],[{hv:0,nob:1,clo:0,size:.05},6],
      [k=>({...MAD,D:[mix(D_IN,D_HIT,.12),mix(D_IN,D_HIT,.42),mix(D_IN,D_HIT,.72),mix(D_IN,D_HIT,.9)][k],lm:1.5,wm:1.75,amp:1,ph:k*.4,wh:k,jaw:11,legs:1,clo:0,puff:3,size:1.6}),4,1],
      [k=>({...MAD,D:mix(D_HIT+20,D_TOP+250,(k+1)/11),lm:1.5,wm:1.75-(k>7?(k-7)*.14:0),amp:2,ph:1.6+k*.4,wh:4+k,jaw:k<3?11:4,legs:1,clo:0,puff:2,dry:k*.012,size:1.6}),11,1],
      [(k,u)=>({D:mix(D_TOP+250,D_END,1-(1-u)**1.5),lm:mix(1.5,1,ss(u*1.3)),wm:mix(1.2,1,u),amp:2,ph:6+k*.3,wh:15+k*.5,legs:1-u,clo:ss((u-.3)*1.6),cx:20*(1-u),eye:u<.8?'angry':'see',size:.6+u*.6}),14,1],[{D:D_END,eye:'smile',ph:TAU_*2,wh:TAU_*3.5,hd:[0,2]},7,3],[{D:D_END,ph:TAU_*2,wh:TAU_*3.5},3,3]],
    // nothing but black
    black:[[k=>({eye:'half',jaw:4,hd:[2,-1],ph:k*.1,cx:0}),4,3],[k=>({...MAD,jaw:7,hd:[5+k*.5,-3-(k%2)],ha:12,puff:2,wm:1+k*.018,amp:2,ph:.4+k*.1,wh:k*.5,clo:Math.max(0,1-k*.12),cx:-k*2.4,legs:-.4}),10,2],[{...MAD,eye:'shut',jaw:0,hd:[8,-6],ha:16,wm:1.17,clo:0,puff:3,amp:3,ph:1.4},3,2],
      [k=>({...MAD,jaw:12,hd:[-9+(k%2),3],ha:-4,wm:Math.max(1,1.14-k*.012),clo:0,puff:3,amp:3,ph:1.6+k*.2,wh:5+k*.5,legs:.6}),16,2,'back'],[k=>({eye:'see',clo:0,ph:5+k*.05,wh:12,hd:[-6,2],jaw:0,size:.4}),8,3],[k=>({eye:k<9?'angry':'smile',clo:ss((k-6)/9),cx:8-k*.5,ph:5.4+k*.055,wh:12+k*.04,hd:[-2,1],size:1.2}),16,3],[{ph:TAU_,wh:TAU_*2},4,4]],
    hurt:[[k=>({...HIT,hd:[12+wob(k,1.4),-3],ph:k*.9}),5,1],[k=>({eye:'shut',dry:.4-k*.08,amp:5,ph:4.4+k*.4,puff:2,hd:[-2+wob(k,1.6),3],jaw:2}),4,2],[{eye:'angry',ph:TAU_,puff:1},1,1],[{ph:TAU_},3,3]],
    escape:[[k=>({...HIT,hd:[12+wob(k,1.4),-3],ph:k*.9}),6,1],[k=>({eye:k<5?'shut':'half',dry:.5-k*.04,amp:3,ph:5.4+k*.1,hd:[-3,9],ha:-12,jaw:1,clo:.8}),9,3],[{eye:'see',ph:6.4,hd:[-2,2]},3,2],[{eye:'smile',ph:6.5,hd:[-7,11],ha:-20,clo:1},7,4],[{eye:'see',ph:6.6,hd:[0,-3],ha:8,puff:1},3,2],
      [(k,u)=>({way:'b',D:mix(LEN,WAY.b.n,.22*u+.78*Math.pow(u,1.9)),eye:u<.4?'smile':'see',amp:3*(1-u),ph:6.6+k*.3,wh:k*.4,legs:1,clo:1-ss(u*1.3-.3),cx:-u*14,jaw:u<.3?5:0,puff:1,size:1.2*(1-u)}),27,1],[{gone:1,size:.01},17]]
  },{hits:{scroll:SHIT-1,black:BHIT},shake:{arrive:42,scroll:SHIT-1,black:BHIT},gone:62});
  const MM=MONSTERS.inkdragon;MM.base=BASE;MM.len=MM.moves.idle.length;

  // ---- ink that flies, runs and covers
  const at=(mv,k)=>MM.moves[mv][Math.max(0,Math.min(MM.moves[mv].length-1,Math.floor(k)))][0];
  const drops=(p,k,x,y,n,seed,o={})=>{const{sp=4,up=3,life=16,dir=0,big=1}=o;if(k<0||k>life)return;for(let i=0;i<n;i++){const r=j=>fxRand(i,seed+j),a=r(1)*6.28,X=x+(Math.cos(a)*sp*r(2)+dir*(.4+r(6)))*k,Y=y+Math.sin(a)*sp*r(3)*k*.5-up*k*(.4+r(4)*.6)+k*k*.36,R=(1+r(5)*2*(1-k/life))*big;if(Y>GY+2)continue;for(let b=-R-1;b<=R+1;b++)for(let d=-R-1;d<=R+1;d++){const e=b*b+d*d;if(e<=R*R)p(X+d,Y+b,b+d<-R*.6?C.ink[3]:C.ink[0]);else if(e<=(R+.8)**2&&R>1.8&&b+d>R*.8)p(X+d,Y+b,C.ink[3])}}};
  const seal=(p,x,y,r,a,c=C.red)=>{const s=Math.sin(a),q=Math.cos(a);for(let b=-r*1.5;b<=r*1.5;b++)for(let d=-r*1.5;d<=r*1.5;d++){const u=(d*q+b*s)/r,v=(-d*s+b*q)/r;if(Math.abs(u)>1||Math.abs(v)>1)continue;const i=Math.round(u*3)+3,j=Math.round(v*3)+3,m=SEAL[j]&&SEAL[j][i],e=Math.max(Math.abs(u),Math.abs(v))>1-1.4/r;p(x+d,y+b,e?c[1]:m==='k'?DOT:m==='c'?'#fff0dc':u+v<-.5?c[2]:c[1])}};
  // the same eye, when there is nothing else
  const bigEye=(p,x,y,r,o)=>{for(let b=-r;b<=r;b++)for(let a=-r*1.5;a<=r*1.5;a++){const H=r*.86*o*Math.sqrt(Math.max(0,1-(a/(r*1.42))**2)),lid=-H+Math.max(0,a+r*.5)*-.0+(a<0?0:0);if(b<lid||b>H)continue;const e=b<lid+1.6||b>H-1.2;p(x+a,y+b,e?C.face[0]:a+b>r*.9?'#d8ccb4':'#fffaf0')}
    const s=r*.56;for(let b=-s;b<=s;b++)for(let a=-s;a<=s;a++){const H=r*.86*o*Math.sqrt(Math.max(0,1-((a-r*.1)/(r*1.42))**2))-1;if(Math.abs(b)>H)continue;const i=Math.round(a/s*3)+3,j=Math.round(b/s*3)+3,m=SEAL[j][i];if(m!=='.')p(x-r*.1+a,y+b,m==='k'?DOT:m==='c'?'#ffe4c8':a+b<-s*.5?C.red[2]:C.red[1])}};
  const NIGHT='#0a0b1a';
  const KAN=['.......#.......','.#############.','.#...........#.','.#.#########.#.','...............','...............','.#############.','.....#...#.....','.....#...#.....','.....#...#.....','....#....#...#.','...#.....#...#.','.##......#####.'];
  BOSS_FX.inkdragon=function(p,mv,k,FX){const{puff,star,bits,ring,glint}=FX,fl=Math.floor(k),SN=BC.snow;
    if(mv==='idle'){const q=k%MM.len;if(q>=16&&q<30){const u=q-16;for(let i=0;i<3;i++){const s=u-i*2;if(s<0||s>9)continue;const st=cloud(7,4,20+i),X=50-s*3,Y=45-s*.9-i*2;st.forEach((r,b)=>r.forEach((c,a)=>{if(c&&fxRand((a+i*9)>>1,b>>1)>s/9)p(X+a-6,Y+b-6,c)}))}}glint(p,q-64,84,30,4,C.gold);const d=q%27;if(d<14){const x=[190,152,176][q/27|0],y=[92,70,86][q/27|0]+d*d*.2;if(y<GY)for(let j=0;j<3;j++)p(x,y-j,C.ink[j?1:0])}}
    if(mv==='arrive'){if(k>=3&&k<21){const s=at(mv,k).seen,q=on(WAY.a,LEN-s*LEN);drops(p,(k*1.3)%5,q[0],q[1],9,fl,{sp:5,up:2,life:6});
        // the brush that nobody holds
        const wd=Math.max(2,11*(1-s*.75));for(let j=0;j<62;j++){const X=q[0]+j*.34,Y=q[1]-j;if(j<22){const h=wd*Math.sin(Math.min(1,(j+2)/20)*1.571)*.8;for(let a=-h;a<=h;a+=.5)p(X+a,Y,Math.abs(a)>h-1?C.rim:j<13?C.ink[a<-h*.3?2:0]:C.face[a<0?3:1])}else{const h=j<26?6:3.4;for(let a=-h;a<=h;a+=.5)p(X+a,Y,Math.abs(a)>h-1?C.line:j<26?C.gold[a<0?3:1]:C.red[a<-1?2:a<1.5?1:0])}}}
      drops(p,k-20,96,38,10,3,{sp:4,up:2});
      // the seal
      const E=[85,30];if(k>=32&&k<42){const u=ss((k-32)/8),X=mix(178,E[0],u),Y=mix(36,E[1],u)-Math.sin(u*3.14)*10;if(k<40)seal(p,X,Y,5+Math.sin(u*3.14)*8,Math.sin(u*9)*.22)}
      if(k>=40&&k<43)seal(p,E[0],E[1],[15,11,8][fl-40],0);star(p,k-41,E[0],E[1],30,C.red);ring(p,k-41,E[0],E[1],8,60,C.red,.8,9);bits(p,k-41,E[0],E[1],20,C.red,{sp:6,up:3,seed:4,life:16});
      if(k>=54&&k<66)for(let i=0;i<4;i++){const r=14+((k-54)*6+i*13)%54;for(let a=-.6;a<=.6;a+=.02){const X=62-Math.cos(a)*r*1.2+16,Y=46+Math.sin(a)*r;p(X,Y,C.rim);p(X+1,Y,C.ink[0]);p(X+2,Y,C.ink[0])}}drops(p,k-54,66,48,16,30,{sp:6,up:3,dir:-3})}
    if(mv==='scroll'){if(k>=6&&k<14){const q=on(WAY.a,at(mv,k).D);drops(p,(k*1.1)%5,Math.min(190,q[0]),q[1]+6,6,fl,{life:7})}
      // an empty page. A drop. Another drop
      for(const[t,x]of[[15,160],[17,120],[19,84]]){const u=k-t;if(u>=0&&u<3)for(let j=-3;j<=3;j++)for(let i=-2;i<=2;i++)if(i*i/4+j*j/9<=1)p(x+i,30+u*28+j,C.ink[i+j<-2?3:0]);drops(p,k-t-3,x,GY,8,t,{sp:3,up:2.4,life:9});if(k>=t+3&&k<SHIT+18)for(let i=-6;i<=6;i++)for(let j=-1;j<=1;j++)if((i/6)**2+(j/1.6)**2<1)p(x+i,GY+2+j,C.ink[0])}
      if(k>=21&&k<SHIT+12){const g=draw(at(mv,k));for(let y=26;y<GY+2;y++)for(let x=1;x<120;x++)if(g[y][x])p(x,y,g[y][x])}
      if(k>=21&&k<30)for(let i=0;i<10;i++){const x=205-((k*47+i*53)%240),y=34+i*6;for(let j=0;j<30;j++)if(j<14||fxRand(j>>1,i)>.4)p(x+j,y,i%3?C.ink[0]:C.ink[2])}
      star(p,k-SHIT+1,HX+12,GY-28,28,C.red);drops(p,k-SHIT+1,HX+8,GY-28,30,8,{sp:9,up:4,dir:-2,life:20,big:1.4});ring(p,k-SHIT+1,HX+8,GY+1,14,70,C.ink,.22,10);for(let i=0;i<5;i++)puff(p,k-SHIT-i,HX+44-i*18,GY+2,12,SN,i);
      // what it leaves on the snow, until it is dry
      if(k>=SHIT&&k<SHIT+22){const u=(k-SHIT)/22;for(let x=2;x<198;x++)for(let j=0;j<5;j++)if(fxRand(x>>2,j+40)>.25+u*.75&&fxRand(x,j+50)>u)p(x,GY+2+j,C.ink[j===0?2:0])}}
    if(mv==='black'){const m=[62,54];
      if(k>=5&&k<17)for(let i=0;i<22;i++){const u=((k*.09+fxRand(i,3))%1),a=2.2+fxRand(i,4)*2.2,r=(1-u)*70,x=m[0]+8+Math.cos(a)*r,y=m[1]-6-Math.sin(a)*r*.8;for(let j=0;j<5*(1-u)+1;j++)p(x+Math.cos(a)*j*1.6,y-Math.sin(a)*j*1.3,C.cloud[j<3?0:1])}
      if(k>=17&&k<45){const R=k<31?(k-16)**1.55*4.2:999;if(R<230){for(let y=0;y<112;y++)for(let x=0;x<200;x++){const dx=(x-m[0])*.86,dy=y-m[1],a=Math.atan2(dy,dx),e=R+(Math.abs(Math.sin(a*3+k*.21))*13+Math.abs(Math.sin(a*7-k*.13))*6)*Math.min(1,R/70)-Math.hypot(dx,dy)-Math.max(0,dx)*.24;if(e>17)p(x,y,NIGHT);else if(e>10)p(x,y,C.ink[1]);else if(e>4)p(x,y,C.ink[2]);else if(e>1.4)p(x,y,C.cloud[0]);else if(e>0)p(x,y,C.rim)}}
        else for(let y=0;y<112;y++)for(let x=0;x<200;x++)p(x,y,(k<BHIT||k>BHIT+1)?NIGHT:C.rim);
        // where his eye was, it still is
        if(k>=22&&k<33){const o=k<30?1:k<31?.5:k<32?.2:0;if(o)bigEye(p,82,37,9,o)}
        // and now it is here
        if(k>=35&&k<BHIT){const o=[.25,.7,1,1.05,1,1][fl-35]||1;bigEye(p,HX+48,GY-56,22,o);
          const u=ss((k-37)/4);if(k>=37)for(const s of[-1,1])for(let i=0;i<14;i++){const x=2+i*15+(s>0?7:0),L=22+(i%3===1?12:0)-i*.8,base=s<0?mix(-26,34,u):mix(140,104,u);for(let j=0;j<L;j++){const w=6.4*(1-(j/L)**1.3);for(let a=-w;a<=w;a+=.5)p(x+a,base-s*(j),a<-w*.2?'#ffffff':a<w*.5?C.face[2]:C.face[0])}for(let j=0;j<10;j++)for(let a=-7;a<=7;a++)if(fxRand((x+a)>>1,j+i)>.12*j)p(x+a,base+s*j,C.red[j<2?2:1])}}
        if(k>=BHIT&&k<BHIT+2){for(let i=0;i<26;i++){const a=i*.2417,r0=16+fxRand(i,2)*14;for(let j=r0;j<150;j+=.7){const w=(j-r0)*.05;for(let b=-w;b<=w;b+=.8)p(HX+8+Math.cos(a)*j-Math.sin(a)*b,GY-28+Math.sin(a)*j+Math.cos(a)*b,NIGHT)}}star(p,k-BHIT,HX+8,GY-28,34,C.red)}}
      // the black runs down and away
      if(k>=43&&k<58){const u=k-43;for(let x=0;x<200;x++){const nq=(w,z)=>{const i=Math.floor(x/w),f=ss(x/w-i);return mix(fxRand(i,z),fxRand(i+1,z),f)},n=nq(5,60)*.6+nq(17,61)*.4,y0=(u*u*.55+u*3)*(1+n*.9)-n*8;for(let y=Math.max(0,Math.round(y0));y<112;y++){const d=y-y0;p(x,y,d<1.4?C.rim:d<3?C.ink[2]:d<6?C.ink[1]:NIGHT)}if(n>.62&&y0>4)for(let j=0;j<7;j++)if(x%4===1)p(x,y0-14-j,C.ink[0])}}
      drops(p,k-BHIT-2,HX+8,GY-30,18,5,{sp:6,up:4});ring(p,k-BHIT-3,HX+8,GY+1,10,60,C.ink,.22,9)}
    if(mv==='hurt'||mv==='escape'){drops(p,k,120,46,22,3,{sp:7,up:3.4,life:18});star(p,k,112,42,14,C.red)}
    if(mv==='escape'){for(let i=0;i<8;i++){const u=k-36-i*2.2;if(u>=0&&u<16)glint(p,u*.6,96+fxRand(i,2)*60,14+fxRand(i,3)*50,2+i%3,C.gold)}drops(p,k-34,120,60,14,9,{sp:5,up:3,life:20});
      // the end. It is signed
      const X=150,Y=54,r=17;if(k>=58&&k<65)seal(p,X,mix(-30,Y,((k-57)/7)**2),r+(65-k)*.8,(65-k)*.05);
      if(k>=65){for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const e=Math.max(Math.abs(a),Math.abs(b));if(e>15&&fxRand(a+40,b+40)<.3||Math.abs(a)+Math.abs(b)>r*1.86)continue;const c=KAN[Math.floor((b+13)/2)],on2=c&&c[Math.floor((a+15)/2)]==='#';p(X+a,Y+b,on2?'#fff0dc':fxRand((a+60)*3+b,70)>.95?C.red[2]:C.red[1])}star(p,k-65,X,Y,26,C.red);ring(p,k-65,X,Y,14,50,C.red,.8,8);bits(p,k-65,X,Y,14,C.red,{sp:5,up:2,seed:8,life:14})}}
  };
}
