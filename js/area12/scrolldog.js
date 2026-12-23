'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Scroll dog: a dachshund whose middle is a picture scroll, and nobody knows how long. The front half is brave and quick. The back half would rather stay
// here and scratch. They agree about once a day, by accident
{
  const C={ink:['#100c20','#2a2644','#4c4a76','#969ad0'],tan:['#8a3a14','#cc6a20','#f4a23c','#ffdc90'],ear:['#1a1028','#4a2430','#7c4038','#b46a50'],red:['#7e1420','#d02c24','#ff5a3a','#ffb48a'],gold:['#8a5212','#dc9a24','#ffd450','#fff6b8'],roll:['#16245a','#2850a4','#4a86dc','#a4d4ff'],nose:['#0a0818','#1c1830','#3c3a5c','#d8dcff'],eye:'#0e0a1e'};
  const W=248,H=104,CX=124,GR=90,PW=126,Z=Math.round,D=Math.PI/180,TAU=Math.PI*2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  const EYE={open:['.kkkk.','kwwwwk','kkkwwk','kkkwwk','kwwwwk','.kkkk.'],shut:['......','......','k....k','.kkkk.','......','......'],happy:['......','.kkkk.','k....k','......','......','......'],wide:['.kkkk.','kwwwwk','kwkkwk','kwkkwk','kwwwwk','.kkkk.'],back:['.kkkk.','kwwwwk','kwwkkk','kwwkkk','kwwwwk','.kkkk.'],mad:['kk....','kkkkk.','kkwwkk','kkkwwk','.kkkk.','......'],hurt:['k...k.','.k.k..','..k...','.k.k..','k...k.','......'],half:['......','kkkkkk','kkkwwk','kwwwwk','.kkkk.','......'],down:['......','kkkkkk','kwwwwk','kkkwwk','.kkkk.','......']};
  // the picture on the scroll. It is read from right to left, and it has an end
  const PIC=(()=>{const S=pxSheet(PW,24),o=[],B=['#1c3272','#2c56a8'],put=(x,y,c)=>o.push([x,y,c]);
    for(let x=0;x<PW;x++)for(let y=0;y<24;y++){let c=y<4||y>19?(y===3||y===20?'#ffd450':(x+y*2)%6===0?'#ffd450':(x+y)%4<2?B[0]:B[1]):y>16?'#f6d9a0':'#fff4d6';put(x,y,c)}
    const cloud=(x,y,l)=>{for(let i=0;i<l;i++){put(x+i,y,'#ffd450');if(i>1&&i<l-2)put(x+i,y+1,'#f2b838')}};
    // first a mountain and the sun
    for(let y=6;y<17;y++)for(let x=-15;x<=15;x++){const w=1.6+(y-6)**1.28*.75;if(Math.abs(x)<=w)put(108+x,y,y<9||y<11&&(x+y)%3===0?'#ffffff':x>w*.25?'#2c56a8':'#4a86dc')}
    for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<11)put(119+i,8+j,'#e8402c');cloud(112,13,11);cloud(95,8,8);
    // then a small dog after a large bone
    for(const[x,y,s]of[[70,9,['........kk','kk......kk','.kkkkkkkkk','.kkkkkkkk.','.kkkkkkk..','.k.k..k.k.','k..k..k..k']]])s.slice().forEach((r,j)=>[...r].reverse().forEach((c,i)=>c==='k'&&put(x+i+7,y+j,'#2a2644')));put(77,10,'#e8402c');put(78,10,'#e8402c');
    ['ww....ww','wwwwwwww','wwwwwwww','ww....ww'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='w')put(64+i,8+j,j===3?'#d8b890':'#ffffff')}));for(const[a,b]of[[64,7],[65,7],[70,7],[71,7],[63,8],[72,8],[63,11],[72,11],[64,12],[65,12],[70,12],[71,12],[66,8],[69,8],[67,8],[68,8]])put(a,b,'#7c4038');cloud(80,6,9);for(const x of[63,69,75,82,88])put(x,16,'#3e9a5a'),put(x+1,15,'#3e9a5a'),put(x+2,16,'#3e9a5a');
    // then the sea, and a boat
    for(let x=30;x<60;x++)for(let y=11;y<20;y++){const h=13+Math.sin(x*.8)*1.6;if(y>=h&&y<20)put(x,y,y<h+1?'#ffffff':(x+y*2)%7<2?'#a4d4ff':y>16?'#1c3272':'#2c70c0')}
    for(let j=0;j<8;j++)for(let i=0;i<=j*.8;i++)put(45-i,4+j,i%3===2?'#e8402c':'#ffffff');for(let j=4;j<12;j++)put(46,j,'#4a2430');for(let i=-5;i<=5;i++)put(45+i,12,'#7c4038'),Math.abs(i)<4&&put(45+i,13,'#4a2430');
    // and that was all
    for(let x=0;x<29;x++)for(let y=4;y<20;y++)put(x,y,'#d8342a');for(let i=0;i<29;i++)if(i%4<2)put(i,4,'#ff6a4c'),put(i,19,'#ff6a4c');
    const F={T:['www','.w.','.w.','.w.','.w.','.w.'],H:['w.w','w.w','www','w.w','w.w','w.w'],E:['www','w..','ww.','w..','w..','www'],N:['w..w','ww.w','w.ww','w..w','w..w','w..w'],D:['ww.','w.w','w.w','w.w','w.w','ww.']};
    let px=9;for(const c of'THE'){F[c].forEach((r,j)=>[...r].forEach((q,i)=>q==='w'&&put(px+i,5+j,'#fff4d6')));px+=4}px=9;for(const c of'END'){F[c].forEach((r,j)=>[...r].forEach((q,i)=>q==='w'&&put(px+i,13+j,'#fff4d6')));px+=F[c][0].length+1}
    const g=Array.from({length:24},()=>Array(PW).fill('#fff4d6'));for(const[x,y,c]of o)if(x>=0&&x<PW&&y>=0&&y<24)g[y][x]=c;return g})();
  const DK=new Map(),dark=(c,f)=>{const k=c+f;let r=DK.get(k);if(!r){const n=parseInt(c.slice(1),16),q=[n>>16,n>>8&255,n&255].map((v,i)=>Math.max(0,Math.round(v*f*(i===2?1.06:1))));r='#'+q.map(v=>Math.min(255,v).toString(16).padStart(2,'0')).join('');DK.set(k,r)}return r};
  const BASE={dx:0,f:-16,b:15,yf:0,yb:0,fold:0,wv:0,ph:0,sag:0,hd:[0,0],ha:0,eyes:'open',mouth:'shut',look:0,lf:[0,0],lb:[0,0],sit:0,scr:0,tail:0,low:0,spin:0,ear:0,only:0};
  function draw(p0){const p={...BASE,...p0},{dx,f,b,yf,yb,fold,wv,ph,sag,hd,ha,eyes,mouth,look,lf,lb,sit,scr,tail,low,spin,ear}=p,S=pxSheet(W,H),XF=CX+f-dx,XB=CX+b-dx,GF=GR-yf,GB=GR-yb;
    const leg=(hx,hy,G,a,u,n,far,toe=0)=>{const fx=hx+a,fy=G-2-u,kx=(hx+fx)/2+(n?-1.5:2),ky=(hy+fy)/2;S.limb([hx,hy],[kx,ky],8,6,C.ink,1).limb([kx,ky],[fx,fy-1],6,5,C.tan,1).blob([[fx-2,fy,4.6,2.4,C.tan]],1);S.part([[fx-5,fy+1,C.tan[0]],[fx-3,fy+1,C.tan[0]]])};
    const step=(q,o)=>[Math.sin(q[1]+o)*q[0],Math.max(0,Math.cos(q[1]+o))*q[0]*.55];
    // ---- the back half: hips, a tail with its own opinions, two legs
    {const s=sit*6,hx=XB+10,hy=GB-19+s;const t0=[hx+8,hy-4],ta=(tail-52)*D,m=[t0[0]+Math.cos(ta)*10,t0[1]+Math.sin(ta)*10],te=[m[0]+Math.cos(ta-.5)*10,m[1]+Math.sin(ta-.5)*10];S.limb(t0,m,5.4,4,C.ink,1).limb(m,te,4,2.4,C.ink,0);
      const A=step(lb,0),B=step(lb,Math.PI);leg(hx-3+sit*2,hy+4,GB,B[0]-sit*5,B[1],0,1);
      S.blob([[hx,hy,12,10.6,C.ink],[hx+4,hy+1.5,9,9,C.ink]],1,(x,y,t)=>y>hy+7&&x<hx+4?C.tan[Math.max(1,t)]:null);
      if(scr){const w=scr%2?3:-1;S.blob([[hx+1,hy+3,7,6.5,C.ink,2]],1);S.limb([hx-2,hy],[XB-1,GB-26+w],6,5,C.ink,1).limb([XB-1,GB-26+w],[XB-7,GB-32-w],5,4.6,C.tan,1).blob([[XB-8,GB-33-w,3.6,2.6,C.tan]],1)}
      else{S.blob([[hx+1+sit*2,hy+4,7.4,7.2,C.ink,2]],1);leg(hx+2+sit,hy+7,GB,A[0]-sit*7,A[1],0,0)}}
    // ---- the front half, behind the scroll: chest and legs
    const fy=GF-21+low,cx=XF-10;{const A=step(lf,0),B=step(lf,Math.PI);leg(cx+1,fy+5,GF,B[0]-3,B[1],1,1);
      S.blob([[cx,fy,11.5,11.5-low*.2,C.ink],[cx-3,fy-4,9,9,C.ink]],1,(x,y,t)=>((x-cx+8)/5)**2+((y-fy-2)/8)**2<1?C.tan[Math.max(1,t)]:null);leg(cx-1,fy+7,GF,A[0]-1,A[1],1,0)}
    // ---- the scroll between them
    const len=Math.max(4,XB-XF),yt=x=>{const u=cl((x-XF)/len),e=Math.sin(u*Math.PI);return lerp(GF-34+low,GB-34+sit*4,u)+sag*4*u*(1-u)+wv*Math.sin((x-XF)*.13-ph)*Math.min(1,e*1.6)+fold*(Math.abs(((x-XF)%8+8)%8-4)-2)*1.6*Math.min(1,e*2)};
    {const o=[];for(let x=Math.ceil(XF);x<=XB;x++){const y=yt(x),sl=yt(x+1)-yt(x-1),c=PW-1-Math.round((XB-x)*(1+fold*1.2)),sh=sl>.55?.8:sl<-.7?1.12:1;for(let j=0;j<24;j++){const q=PIC[j][cl(c,0,PW-1)];o.push([x,Z(y)+j,sh===1?q:dark(q,sh)])}}S.part(o,1)}
    // ---- its two rods
    const rod=(x,y,r,s)=>{const o=[];for(let i=-Math.ceil(r);i<=r;i++){const n=i/r,l=n<-.55?1:n<.05?3:n<.55?2:0;if(Math.abs(n)>1)continue;for(let j=-1;j<25;j++){const q=(Z(Math.asin(cl(n,-1,1))*r+s)+j*2+60);o.push([x+i,y+j,j<1||j>22?C.gold[l===0?0:l]:q%7===0&&j%4!==0?C.gold[Math.max(1,l)]:C.roll[l===3&&j<3?3:Math.min(2,l)]])}}S.part(o,1);for(const e of[-5,26]){S.blob([[x,y+e+(e<0?1:1),r*.5+1.6,2.8,C.red]],1)}};
    rod(XB,yt(XB),4.4+Math.max(0,(110-len)*.018),spin);rod(XF,yt(XF),4,-spin);
    // ---- neck, collar and head
    const nx=cx-4,ny=fy-7,hx=cx-9+hd[0],hy=fy-20+hd[1];S.limb([nx+1,ny+3],[hx+3,hy+2],15,12,C.ink,1);{const m=[lerp(nx,hx+3,.35),lerp(ny,hy,.35)],a=Math.atan2(hy-ny,hx+3-nx)+Math.PI/2;S.limb([m[0]-Math.cos(a)*7,m[1]-Math.sin(a)*7],[m[0]+Math.cos(a)*7,m[1]+Math.sin(a)*7],4.4,4.4,C.red,1);S.blob([[m[0]-4,m[1]+3.6,2.8,2.8,C.gold]],1);S.part([[m[0]-4,m[1]+4.5,C.gold[0]]])}
    const K=pxSheet(70,56),X=42,Y=24;
    if(mouth==='open'||mouth==='bite'||mouth==='pant'){const w=mouth==='bite'?11:mouth==='open'?8:5;K.limb([X-4,Y+5],[X-17,Y+4+w],7,4,C.tan,1);pxPoly(K,[[X-3,Y+3],[X-19,Y+4],[X-17,Y+3+w],[X-5,Y+6]],'#6a1428',0);K.limb([X-7,Y+4+w*.45],[X-15,Y+4+w*.85],3.4,3,['#c84058','#ff7a88','#ff9aa4','#ffc8cc'],0);if(mouth!=='pant')for(const i of[-17,-13,-9])K.part([[X+i,Y+w+2+(i<-15?0:i<-12?-1:-3),'#ffffff'],[X+i,Y+w+1+(i<-15?0:i<-12?-1:-3),'#ffffff']],0)}
    K.limb([X-3,Y+1.5],[X-20,Y+2.5],13,7.6,C.ink,1);K.limb([X-6,Y+4.5],[X-19,Y+4.4],5.6,4.4,C.tan,0);
    K.blob([[X,Y-1,10.5,9.4,C.ink],[X-5,Y,8,7,C.ink]],0,(x,y,t)=>((x-X+4)/5.5)**2+((y-Y-5.4)/3.2)**2<1?C.tan[Math.max(1,t)]:null);
    if(mouth==='bite'||mouth==='grr')for(const i of[-20,-16,-12])K.part([[X+i,Y+7,'#ffffff'],[X+i,Y+8,'#ffffff']],0);
    if(mouth==='shut'||mouth==='grr')K.part([[X-19,Y+6,C.tan[0]],[X-17,Y+6,C.tan[0]],[X-15,Y+6,C.tan[0]],[X-13,Y+6,C.tan[0]],[X-11,Y+5,C.tan[0]],[X-10,Y+4,C.tan[0]]],0);if(mouth==='o')K.blob([[X-14,Y+7,2.4,2,['#40101c','#40101c','#6a1428','#6a1428']]],1);
    K.blob([[X-22.5,Y+.6,3.6,3,C.nose]],1);
    K.map(EYE[eyes],{k:C.eye,w:'#ffffff'},X-9,Y-6,0);K.blob([[X-6,Y-8.6,2.4,1.4,C.tan]],0);if(eyes==='open'||eyes==='half'||eyes==='mad'){const o=[];for(const[a,b]of[[-10,-4],[-10,-3],[-3,-4],[-3,-3],[-7,0],[-6,0]])o.push([X+a,Y+b,C.ink[2]]);K.part(o,0)}
    {const e=ear*D,a=[X+4,Y-6],q=(l,w)=>{const g=Math.PI/2-.12+e*-1;return[a[0]+Math.cos(g)*l+w*Math.sin(g),a[1]+Math.sin(g)*l-w*Math.cos(g)]},m=q(8,0),t=q(15,0);K.limb([a[0]-1,a[1]],m,8,11,C.ear,1).limb(m,t,11,9,C.ear,0)}
    {const o=[],r=ha*D,c=Math.cos(r),q=Math.sin(r),m=look?-1:1;for(let j=0;j<62;j++)for(let i=-34;i<=34;i++){const u=i*m,v=j-28,s=K.g[Z(Y+u*q+v*c)]?.[Z(X+u*c-v*q)];if(s)o.push([Z(hx)+i+(look?4:0),Z(hy)+v,s])}S.part(o,1)}
    return clipGround(S).done()}
  // ---- moves. f is where the front half is and b is where the back half is
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)?b.map((v,i)=>mix(a[i],v,u)):b,SNAP='eyes mouth look scr'.split(' ');
  const track=(keys,from0=BASE)=>{const out=[];let last=from0;for(const[q,n,e=1,how='out']of keys){const from=last,fn=typeof q==='function';for(let k=0;k<n;k++){const to={...BASE,...(fn?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.f=Z(o.f);o.b=Z(o.b);o.dx=Z((o.f+o.b)/2);o.y=0;last=o;out.push([o,1])}}return out};
  const F0=BASE.f,B0=BASE.b,LAND=20,REACH=-64;
  const wag=(k,s=1)=>Math.sin(k*s)*20,trot=(k,a=5,s=.9)=>[a,k*s];
  const HIT={f:-2,b:14,fold:1,yf:9,yb:3,eyes:'hurt',mouth:'open',ha:-16,hd:[4,-3],lf:[6,1],lb:[6,2],tail:-30,ear:-50};
  const M=MONSTERS.scrolldog={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:58,moves:{
    // the front half comes in, and in, and in. Where is the rest? A tug. Another. There it is, on its bottom
    arrive:track([[(k,u)=>({f:lerp(90,-50,u),b:lerp(90,-50,u)+Math.min(118,31+u*140),lf:trot(k,7,1.1),yf:Math.abs(Math.sin(k*1.1))*3,mouth:'pant',eyes:'happy',ear:-14-wob(k,8),wv:2,ph:k*.9}),17],[{f:-50,b:68,sag:7,mouth:'pant',eyes:'open'},4,2],[{f:-50,b:68,sag:7,look:1,eyes:'back',mouth:'shut',hd:[2,-2]},6,1],
      [{f:-45,b:68,sag:9,look:1,eyes:'mad',mouth:'grr',low:3},3,2],[{f:-60,b:62,sag:-1,eyes:'shut',mouth:'grr',low:4,hd:[-4,3],lf:[7,1.4]},4,1],[{f:-54,b:62,sag:6,eyes:'mad',mouth:'grr',low:3},2,2],
      [(k,u)=>({f:lerp(-62,-26,u*u),b:lerp(62,2,Math.pow(u,1.25)),sit:1,sag:2,wv:2.4,ph:-k,eyes:u<.5?'shut':'back',look:0,mouth:'grr',low:3,hd:[-3,2],lf:[6,1.2],tail:u*20,spin:k*4}),9],[{f:-22,b:-2,sit:1,fold:1,yf:5,eyes:'wide',mouth:'o',ha:-10,hd:[-3,-3],ear:-40,tail:-20},3,1],[{f:-18,b:18,sit:.6,eyes:'shut',fold:.2},3,2],[{},5,3]]),
    // an interesting smell, over there. The back half has an itch, right here. The scroll has the last word
    idle:track([[k=>({tail:wag(k,.9),mouth:k%8<4?'pant':'open',eyes:k%12>9?'shut':'open',hd:[0,k%8<4?0:1]}),12],[k=>({hd:[-3,9+(k%4<2?0:1)],ha:26,eyes:'down',tail:0,f:F0-k*.6}),6,4],[(k,u)=>({f:F0-4-u*34,hd:[-4,10+(k%4<2?0:1)],ha:28,eyes:'down',lf:trot(k,4,.8),sit:Math.min(1,k/3),scr:k>4?1+(k>>1)%2:0,tail:8,sag:u*3,spin:k*2}),20,2],[k=>({f:F0-38,hd:[-1,-1],eyes:'open',mouth:'o',sit:1,scr:1+(k>>1)%2,sag:3,tail:8,ear:6}),5,2],[k=>({f:F0-38,look:1,hd:[2,-2],eyes:'back',mouth:'shut',sit:1,scr:k<4?1+(k>>1)%2:0,sag:3,tail:10}),9,1],
      [(k,u)=>({f:F0-38+38*Math.pow(u,1.25),eyes:'wide',mouth:'o',hd:[lerp(2,-3,cl(k/5)),lerp(-2,0,cl(k/5))],lf:[cl(k/5)*8,1.5],sit:1-u*.8,ear:cl(k/5)*20,spin:-k*3,tail:u*-20,wv:1.2,ph:-k*.7}),14],[{f:F0+2,b:B0+1,fold:.45,eyes:'shut',mouth:'shut',hd:[-1,1],ear:-10,tail:-30,lf:[4,1.5]},3,3],[k=>({tail:wag(k,.9),eyes:'happy',mouth:'shut'}),6,3],[{},3,2]]),
    // the front half attacks. The back half has not been told
    attack:track([[{f:F0+3,low:6,hd:[1,5],ha:6,eyes:'mad',mouth:'grr',tail:0,ear:10},7,3],[k=>({f:F0+6,low:7,hd:[2,5],ha:4,eyes:'mad',mouth:'grr',tail:10,ear:10,sit:1,lf:[k%2?2:-2,1.2]}),4,2],[(k,u)=>({f:lerp(F0,REACH+8,u),yf:Math.sin(u*2)*13,low:0,hd:[-5,2],ha:4,eyes:'mad',mouth:k>2?'bite':'grr',lf:k<3?[9,k*1.3]:[9,4.8],sit:1,scr:1+(k>>1)%2,tail:14,ear:-46,wv:3,ph:k*1.3,spin:k*6}),LAND-12],[{f:REACH,yf:12,hd:[-5,3],ha:-4,eyes:'shut',mouth:'grr',lf:[8,4.6],sit:1,scr:1,tail:14,ear:-20,wv:2,ph:9},3,1],
      [{f:REACH+2,yf:7,eyes:'wide',mouth:'o',hd:[0,-2],sit:1,scr:0,tail:-20,sag:-3,lf:[4,1]},3,1],[(k,u)=>({f:lerp(REACH+2,F0+7,u*u),yf:7*(1-u)+4*Math.sin(u*3),eyes:'wide',mouth:'open',ha:-8,hd:[-6,0],lf:[9,1.4],sit:1-u,tail:-20,ear:52,wv:2.6,ph:-k*1.5,spin:-k*7}),6],[{f:F0+10,b:B0+8,fold:1,yb:7,yf:3,eyes:'hurt',mouth:'open',ha:-12,ear:-30,tail:-40,lb:[6,1]},3,1],[k=>({f:F0,b:B0+2,look:1,eyes:'mad',mouth:'grr',hd:[2,-1],tail:30}),6,2],[{},4,3]]),
    hurt:track([[HIT,3,1],[{...HIT,f:2,b:20,yf:3,yb:0,fold:.8,ha:-8},3,1],[{f:-8,b:20,eyes:'shut',mouth:'grr',hd:[1,2],wv:3,ph:2,ear:14},3,2],[{eyes:'shut'},2,2]]),
    // the back half has had enough, and goes. The scroll is longer than anyone thought, but it has an end
    escape:track([[HIT,3,1],[{...HIT,f:2,b:20,yf:3,yb:0,fold:.8,ha:-8},4,1],[k=>({f:-6,b:18,eyes:k%4<2?'hurt':'shut',mouth:'pant',hd:[k%4<2?-2:1,3],ha:k%4<2?6:-4,low:2,tail:-10}),6,2],[{f:-8,b:20,eyes:'half',mouth:'pant',hd:[0,2],yb:5,tail:-40,low:2},3,2],[(k,u)=>({f:-10,b:lerp(18,-10+PW-3,Math.pow(u,1.1)),eyes:u<.3?'half':u<.7?'open':'back',mouth:u<.3?'pant':'shut',look:u>.7?1:0,lb:trot(k,9,1.4),yb:Math.abs(Math.sin(k*1.4))*4,hd:[0,u<.3?2:0],wv:2.4*(1-u),ph:-k,sag:4*(1-u),spin:k*7,tail:-10}),13],
      [{f:-10,b:-10+PW-2,sag:-1,eyes:'wide',mouth:'o',look:1,hd:[3,-1],ear:-8},6,1],[{f:-7,b:-10+PW+1,sag:-1,eyes:'wide',mouth:'o',ear:-10,hd:[-3,-2]},3,1],[(k,u)=>({f:-7+Math.pow(u,1.5)*132,b:PW-9+Math.pow(u,1.5)*132,yf:8+Math.sin(k*1.6)*3,eyes:'wide',mouth:'open',ha:-12,hd:[-9,1],lf:[10,1.4+(k%2)*.4],ear:58,wv:1.4,ph:-k*1.5}),12],[{f:150,b:150+PW,eyes:'wide'},3]]),
  },under(p,mp,mx,G){if(p.f===undefined)return;const at=mx-(p.dx||0),s=(X,y,w)=>{const r=w-(y||0)*.35;if(r>2)for(let j=0;j<3;j++)for(let i=-r+(j===1?0:3);i<r-(j===1?0:3);i++)mp(at+X+i,G-1+j,'#a8bce0')};s(p.f-9,p.yf,15);s(p.b+10,p.yb,14);if(p.b-p.f>46)s((p.f+p.b)/2,14,(p.b-p.f)/2-22)},
  fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,INK=['#2a2644','#4c4a76','#969ad0','#ffffff'];
      const zed=(X,Y,s,c)=>{for(let i=0;i<s;i++){p(X+i,Y,c);p(X+i,Y+s-1,c);p(X+s-1-i,Y+i,c)}},line=(X,Y,a,l,c)=>{for(let i=0;i<l;i++)p(X+Math.cos(a)*i,Y+Math.sin(a)*i,c)};
      const itch=(X,Y,t)=>{if(t%4<2)for(const a of[-2.5,-2,-1.4])line(X+Math.cos(a)*9,Y+Math.sin(a)*7,a,4,'#2a2644')},huh=(X,Y)=>{for(let j=0;j<8;j++)if(j!==5){p(X,Y+j,'#d23a26');p(X+1,Y+j,'#d23a26')}};
      if(mv==='arrive'){for(let i=0;i<5;i++)puff(p,k-i*3-3,x+72-i*24,G,6,FX_C.snow,i);puff(p,k-31,x-44,G,7);for(let i=0;i<4;i++)puff(p,k-37-i*2,x+60-i*17,G,8,FX_C.snow,i);star(p,k-46,x-14,G-24,14,FX_C.gold);puff(p,k-46,x-6,G,9);puff(p,k-46,x+12,G,7,FX_C.snow,5)}
      if(mv==='idle'){const t=k%78;if(t>=14&&t<36&&t%6<4){const X=x-52-(t-16)*1.7*(t>18?1:0);for(const s of[0,4])line(X-4-(t%6),G-13+s,Math.PI-.3+s*.12,3,'#4c4a76')}
        if(t>=23&&t<47)itch(x+6,G-35,t);if(t>=66&&t<74){star(p,t-66,x,G-26,8,FX_C.gold)}}
      if(mv==='attack'){puff(p,k-11,x-8,G,9);puff(p,k-13,x-26,G,8,FX_C.snow,2);if(k>=12&&k<LAND)for(let i=0;i<4;i++)line(x-40-(k-12)*5+i*4,G-46+i*11,0,12+i%2*6,i%2?'#ffffff':'#969ad0');if(k>=12&&k<24)itch(x+6,G-35,k);
        star(p,k-LAND,hx+38,G-31,16,FX_C.gold);bits(p,k-LAND,hx+38,G-31,12,FX_C.gold,{sp:3.4,up:1,life:13});ring(p,k-LAND,hx+38,G-31,4,17,FX_C.snow);
        if(k>=23&&k<26)huh(x+14,G-54);star(p,k-33,x+2,G-28,15,FX_C.gold);puff(p,k-33,x-6,G,8);puff(p,k-33,x+20,G,8,FX_C.snow,3);bits(p,k-33,x+2,G-28,9,INK,{sp:2.6,up:2,life:12})}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<24){star(p,k-1,x-12,G-28,12,FX_C.gold);puff(p,k-1,x+10,G,8);puff(p,k-3,x+22,G,6,FX_C.snow,3)}
      if(mv==='escape'){if(k>=13&&k<17)huh(x+36,G-52);for(let i=0;i<6;i++)puff(p,k-17-i*2,x+18+i*17,G,7,FX_C.snow,i);if(k>=29&&k<33)for(const y of[-38,-6])line(x+20+(k-29)*8,G+y,0,9,'#ffffff');if(k>=36)glint(p,k-29,x+2,G-32,4);for(let i=0;i<5;i++)puff(p,k-39-i*2,x-8+i*20,G,8,FX_C.snow,i+2);if(k>=38&&k<50)for(let i=0;i<4;i++)line(x-40+(k-38)*9-i*5,G-44+i*10,0,14,i%2?'#ffffff':'#969ad0')}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[1][0],2],[{...h[4][0]},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
