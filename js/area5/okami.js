'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The nine-tailed innkeeper: she has run the best inn in town for four hundred years and has never once raised her voice.
// Welcome. Mind the step. Her tails, on the other hand, have ideas of their own, and one of them likes her hairpin.
{
  const C={fur:['#8583bd','#c3c3ea','#eeeefc','#ffffff'],mist:['#6f86cf','#a3c3f2','#d5effe','#ffffff'],fire:['#2c3da6','#3f7fe6','#86d6ff','#eafcff'],silk:['#1c1748','#38307e','#5a4fb0','#9187de'],gold:['#8a5218','#cf8f2c','#ffcb52','#fff3b4'],red:['#6e1838','#b82c4c','#e8586a','#ffa8a6'],lac:['#1a1230','#3a2850','#6a4a78','#a888b0'],wood:['#6a4030','#a86c44','#dca468','#ffd9a0'],
    white:['#a9b0d0','#d8def0','#f6f8ff','#ffffff'],ink:'#140c1e',rouge:'#e0506c',blush:'#f7b8c8',petal:['#f2a0b8','#ffd6de','#ffffff']};
  const X0=142,K=[C.ink,C.ink,C.ink,C.ink],lerp=(a,b,u)=>a+(b-a)*u,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=u=>u*u*(3-2*u);
  // the nine tails: where each one starts, how far round the fan it stands, and its own small tune
  const TAIL=[0,1,2,3,4,5,6,7,8].map(i=>({len:[52, 57, 60, 62, 64, 58, 55, 53, 51][i],off:[-124, -97, -70, -45, 25, 49, 73, 97, 121][i],tune:[2,3,1,2,3,1,2,1,3][i],ph:i*2.4,curl:[34, 28, 22, 16, -10, -16, -22, -28, -34][i],bend:[-14, -13, -12, -10, 10, 12, 13, 14, 14][i]}));
  const curve=(p,i)=>{const t=TAIL[i],X=X0+p.ox,G=BG_-p.rise,d=.22,u=ease(clamp(p.sw*(1+8*d)-i*d)),f=clamp(p.fold-(8-i)),nt=i===6?p.nt:0;
    let a=lerp(p.base+t.off*p.spread/22.5,-195+i*4.4,u),L=t.len*p.len*lerp(1,2.42-i*.15,u)*(1-f*f),c=lerp(t.curl*p.open,-12+Math.sin(i)*4,u),am=(p.amp*lerp(1,.5,u))*(1-f);
    if(nt){a=lerp(a,2,nt);c=lerp(c,-126+Math.sin(p.ph*.9)*7,nt);L=lerp(L,86,nt);am*=1-nt*.7}
    const n=Math.round(12+u*9),pts=[];let x=X+4+(i-4)*(.9*p.open+p.low*.13),y=G-27+p.low+Math.abs(i-4)*.7;for(let j=0;j<=n;j++){const q=j/n;const r=(2.6+Math.sin(Math.pow(q,1.25)*2.86)*5.6)*.9*(p.wid*lerp(1,1.3,u))*(1-f*.62);pts.push([x,y,Math.max(.7,j===n?r*.3:q>.9?r*.72:r),q]);
      const g=rad(a+c*q*1.5+t.bend*p.open*(1-u)*(1-nt)*Math.sin(q*4.4)+am*Math.sin(p.ph*TAU_/80*t.tune+t.ph-q*2.4)*q);x+=Math.cos(g)*L/n;y=Math.min(G+1,y+Math.sin(g)*L/n)}return pts};
  const tipOf=(p,i)=>{const c=curve(p,i);return c[c.length-1]};
  // fox-fire: blue, cool, and very well behaved
  const flame=(put,x,y,s,k,face)=>{const h=s*2.5;for(let j=-h;j<=s;j++){const v=j/s,w=j>0?Math.sqrt(Math.max(0,1-v*v))*s:s*Math.pow(1+j/h,.75)*(1-.1*Math.sin(k*1.3+j)),bend=j<0?Math.sin(k*.9+j*.5)*(-j/h)*s*.5:0;for(let i=-Math.ceil(w);i<=w;i++){const e=Math.abs(i)/(w+.4),t=j>s*.55||e>.82?0:e>.55||j<-h*.62?1:e>.3||j<-h*.25?2:3;put(x+i+bend,y+j,C.fire[t])}}
    if(face){for(const d of[-1,1]){put(x+d*s*.42,y-s*.1,C.fire[0]);put(x+d*s*.42,y-s*.1+1,C.fire[0])}}};
  // a tail is one long soft tube, shaded across its width, with the blue creeping up it in points
  const NEAR=new Float32Array(200*112).fill(9),SEAM='#66609c';
  const drawTail=(T,p,i)=>{const f=clamp(p.fold-(8-i));if(f>=1)return;const P=curve(p,i),n=P.length,g=T.g,on=[];
    for(let j=0;j<n-1;j++){const[ax,ay,ar,aq]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br),ll=Math.sqrt(l2);
      for(let y=Math.max(1,Math.floor(Math.min(ay,by)-w)),y1=Math.min(110,Math.max(ay,by)+w);y<=y1;y++)for(let x=Math.max(1,Math.floor(Math.min(ax,bx)-w)),x1=Math.min(198,Math.max(ax,bx)+w);x<=x1;x++){
        const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,R=ar+(br-ar)*t,d=(ex*ex+ey*ey)/(R*R);if(d>1)continue;const k=y*200+x;if(NEAR[k]<=d)continue;if(NEAR[k]===9)on.push(k);NEAR[k]=d;
        const nx=ex/R,ny=ey/R,l=-.45*nx-.68*ny+.58*Math.sqrt(1-d),v=(ex*-dy+ey*dx)/ll/R,q=aq+t/(n-1),z=q-.07*Math.abs(((v*1.5+9)%1)-.5)*2-.03*v,tone=l>.8?3:l>.3?2:l>-.12?1:0,hair=z<.7&&tone<3&&tone>0&&((q*34+i*3)%7)<2.2&&Math.abs(v-.16)<.09;
        g[y][x]=(z>.8?C.fire:z>.71?C.mist:C.fur)[Math.max(0,tone-(hair?1:0))]}}
    for(const k of on)for(const e of[1,-1,200,-200]){const m=k+e;if(NEAR[m]!==9)continue;const y=m/200|0,x=m%200;if(g[y][x]&&y>0&&y<111)g[y][x]=SEAM}for(const k of on)NEAR[k]=9;
    if(i>=p.sent&&i<p.lit){const o=[];flame((x,y,c)=>o.push([x,y,c]),P[n-1][0],P[n-1][1]-3,3.6+Math.sin(p.ph*1.7+i)*.5,p.ph+i*2);T.part(o,0)}
    if(i===6&&p.pin===2)pinAt(T,P[n-1][0]-2,P[n-1][1]+1,1)};
  // her best hairpin: gold, with a red bead and two little chains that will not hang still
  const pinAt=(T,x,y,sw)=>{T.limb([x-6,y+3],[x+4,y-2],1.4,1.4,C.gold,0);T.blob([[x+5,y-2,2.6,2.6,C.red]],1);T.part([[x+4,y-4,C.red[3]],...[0,1,2,3].map(q=>[x+5+Math.sin(sw+q*.4)*q*.5,y+1+q,C.gold[q===3?3:2]]),...[0,1,2,3,4].map(q=>[x+7+Math.sin(sw+q*.4)*q*.6,y+q,C.gold[q===4?3:2]])],0)};
  // one sheet on another, turned about a point: only the part that has something on it
  const onto=(S,B,rot,px,py)=>{let x0=200,x1=0,y0=112,y1=0;for(let y=0;y<112;y++){const r=B.g[y];for(let x=0;x<200;x++)if(r[x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}}if(x1<x0)return;const out=[],a=rad(rot),c=Math.cos(a),s=Math.sin(a);
    if(!rot){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(B.g[y][x])out.push([x,y,B.g[y][x]])}
    else{const q=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([x,y])=>[px+(x-px)*c-(y-py)*s,py+(x-px)*s+(y-py)*c]),X0_=Math.max(0,Math.floor(Math.min(...q.map(e=>e[0])))-1),X1_=Math.min(199,Math.max(...q.map(e=>e[0]))+1),Y0_=Math.max(0,Math.floor(Math.min(...q.map(e=>e[1])))-1),Y1_=Math.min(111,Math.max(...q.map(e=>e[1]))+1);
      for(let y=Y0_;y<=Y1_;y++)for(let x=X0_;x<=X1_;x++){const X=Math.round(px+(x-px)*c+(y-py)*s),Y=Math.round(py-(x-px)*s+(y-py)*c),v=B.g[Y]&&B.g[Y][X];if(v)out.push([x,y,v])}}
    S.part(out,1)};
  const BLOOM=['.p.p.','ppwpp','.wgw.','ppwpp','.p.p.'],SPRIG=['..p..','.pwp.','..p..'];
  const EYES={smile:['...ccc..','.cc...cr','c......r'],shut:['c......r','.cc..ccr','...cc...'],open:['.ccccc..','cgkkgwcr','.ggggc..'],wide:['..ccc..','.cwwwc.','.ckkwc.','.ckkwc.','.ckkwc.','..ccc..'],hurt:['c...c','.c.c.','..c..','.c.c.','c...c']};
  function okami(p){
    const{ox,rise,wx,sq,rot,ha,hx,hy,eyes,mouth,al,ar,fa,fopen,ears,pin,body,front,gone,ph,sway}=p,S=bossSheet();if(gone)return S.done();const X=X0+ox,G=BG_-rise;
    const tails=()=>{for(let i=0;i<9;i++)if(!(i===6&&p.nt>.3))drawTail(S,p,i)};if(!front)tails();
    if(body){const B=bossSheet(),U=bossSheet(),wy=G-36+sq;
      const dress=(T,y0,y1,w,cx,fold)=>{const o=[];for(let y=Math.round(y0);y<=y1;y++){const t=(y-y0)/(y1-y0),W=w(t),c=cx(t);for(let x=-Math.ceil(W);x<=W;x++){const u=x/W;if(Math.abs(u)>1)continue;o.push([X+c+x,y,fold(u,t,x,y)])}}T.part(o,1)};
      // under the hem: white socks, red straps
      for(const d of[-7,3])B.blob([[X+d+sway*.8,G-1,5,2.6,C.white]],1).part([[X+d-1+sway*.8,G-2,C.red[1]],[X+d+sway*.8,G-1,C.red[1]]]);
      // the skirt, with plum blossom drifting down it to the hem
      const W=t=>11+Math.pow(t,1.7)*7.4-sq*.1,CX=t=>sway*t*t*1.6-1;dress(B,wy,G-2,W,CX,(u,t)=>{if(t>.94)return C.red[u<-.3?2:1];const e=.02+t*.2;if(Math.abs(u-e)<.05)return C.silk[0];if(u>e-.17&&u<e&&t>.05)return C.silk[3];const f=t>.3&&(Math.abs(u+.62-t*.12)<.05||Math.abs(u-.62)<.05);const s=(u<-.6?3:u<.02?2:u<.6?1:0);return C.silk[Math.max(0,s-(f?1:0))]});
      const bl=(T,m,x,y)=>T.map(m,{p:C.petal[0],w:C.petal[2],g:C.gold[2]},Math.round(x),Math.round(y));
      {const f=t=>[CX(t),wy+(G-2-wy)*t];for(const[x,t,m]of[[-14,.72,BLOOM],[-6,.56,SPRIG],[5,.66,BLOOM],[-9,.36,SPRIG],[9,.42,SPRIG],[-4,.82,SPRIG]]){const[c,y]=f(t);bl(B,m,X+c+x-1,y-1)}}
      // the obi: gold brocade with a red cord, and its great square knot behind
      pxPoly(U,[[X+8,wy-13],[X+19,wy-14],[X+20,wy+1],[X+9,wy+2]],(a,b)=>C.gold[(Math.round(a+b)%6===0)?3:b<wy-10?2:a>X+16?0:1],1);
      dress(U,G-57+sq*1.4,wy-9,t=>8.5+Math.sin(Math.min(1,t*1.7)*1.57)*4.3,t=>-.5,(u,t)=>C.silk[u<-.6?3:u<.05?2:u<.6?1:0]);
      pxPoly(U,[[X-12,wy-11],[X+11,wy-11],[X+10.5,wy+2],[X-12,wy+2]],(a,b)=>{const q=Math.round(b-wy+11);if(q===6||q===7)return C.red[a<X-4?3:a<X+5?2:1];const d=(Math.round(a-X)+40)%8,e=q%6;const z=Math.abs(d-4)+Math.abs(e-3);return C.gold[z===3?1:a<X-6?3:a<X+5?2:1]},1);U.blob([[X-3,wy-4.5,2.6,2.4,C.red]],1);
      // collar: white, then red, crossed the proper way
      {const o=[];for(let q=0;q<13;q++)for(let w=0;w<5;w++){const y=G-57+sq*1.4+q;o.push([X-9+q*.75+w*.9,y,w<2?C.white[3]:w<3?C.red[1]:C.silk[3]]);if(q<8)o.push([X+6-q*.8-w*.9,y,w<2?C.white[2]:w<3?C.red[1]:C.silk[2]])}U.part(o,0)}
      // head and neck
      const H=bossSheet(),HX_=X-3+hx,HY_=G-70+hy+sq*1.6;U.limb([X-1,G-54+sq*1.4],[HX_+1,HY_+5],8,9,C.fur,1);
      const ear=(x,y,a,s)=>{H.shard(x,y,17*s,11,a,C.fur,1);H.shard(x+Math.cos(rad(a))*2.5,y+Math.sin(rad(a))*2.5,11.5*s,5.4,a,[C.red[1],C.red[2],C.blush,C.blush],0);H.shard(x+Math.cos(rad(a))*12*s,y+Math.sin(rad(a))*12*s,5.5*s,4,a,C.fire,0)};
      ear(HX_+8,HY_-6,-64+ears*24,1);ear(HX_-5,HY_-7,-106-ears*16,1);
      for(const[a,b,g,l]of[[8,2,16,13],[8,6,38,12],[5,9,66,8],[-5,8,132,8]])H.shard(HX_+a,HY_+b,l,9,g,C.fur,0);
      H.blob([[HX_+1,HY_-1,12.4,10.4,C.fur],[HX_+3,HY_+3,11.4,8.4,C.fur],[HX_-5,HY_+3,8.6,7,C.fur,1],[HX_-9,HY_+4.4,6.4,5,C.fur,1.6],[HX_-12.5,HY_+5,4,3.4,C.fur,2]],1);
      if(pin===1)pinAt(H,HX_+10,HY_-9,ph*.2+sway);
      H.blob([[HX_-15.6,HY_+3,2.1,1.7,K]],0).part([[HX_-16,HY_+2,'#ffffff']]);
      {const E=EYES[eyes],k={c:C.ink,r:C.rouge,w:'#ffffff',g:'#ffcf4a',k:C.ink},y=Math.round(HY_-1-(E.length>3?1:0));H.map(E,k,Math.round(HX_-10)+(E[0].length<8?1:0),y);H.map(E.map(r=>r.slice(-7)),k,Math.round(HX_+3),y);
        H.part([[HX_-7,HY_-6,C.rouge],[HX_-6,HY_-6,C.rouge],[HX_+4,HY_-6,C.rouge],[HX_+5,HY_-6,C.rouge],[HX_-1,HY_-8,C.rouge],[HX_-1,HY_-7,C.rouge],[HX_-2,HY_-7,C.rouge],[HX_,HY_-7,C.rouge]]);H.part([[HX_+6,HY_+4,C.blush],[HX_+7,HY_+4,C.blush],[HX_+8,HY_+4,C.blush],[HX_+7,HY_+5,C.blush],[HX_+6,HY_+5,C.blush]])}
      const M={smile:[[-14,7],[-13,8],[-12,8],[-11,8],[-10,8],[-9,7],[-8,7],[-7,6]],flat:[[-14,8],[-13,8],[-12,8],[-11,8]],o:[[-14,7],[-13,7],[-12,7],[-14,8],[-13,8],[-12,8],[-14,9],[-13,9],[-12,9]],wavy:[[-15,8],[-14,7],[-13,8],[-12,7],[-11,8],[-10,7]]}[mouth];H.part(M.map(([a,b])=>[HX_+a,HY_+b,C.ink]));
      onto(U,H,ha,HX_+2,HY_+8);
      // sleeves long enough to hide a tray, a ledger, or a smile
      const sleeve=(s,h,fan)=>{const sx=X+s*9-1,sy=G-51+sq*1.3,hx=X+h[0],hy=G+h[1]+sq,sg=h[2]||0,up=clamp((sy-hy)/20),dr=17-up*1,mx=lerp(sx,hx,.45),my=lerp(sy,hy,.45);
        const pt=[[sx-s*2,sy-5],[hx,hy-5],[hx+(hx<sx?-1.5:1.5),hy+4],[hx+sg*.8-(hx-sx)*.06,hy+dr],[mx+sg+s*2,Math.max(my,hy)+dr+1.5],[sx+s*3,sy+9]];const m=[(pt[1][0]+pt[3][0])/2,(pt[1][1]+pt[3][1])/2],lx=pt[3][0]-pt[1][0],ly=pt[3][1]-pt[1][1],ll=Math.hypot(lx,ly)||1,sd=Math.sign((mx-m[0])*-ly+(my-m[1])*lx)||1;
        pxPoly(U,pt,(a,b)=>{const e=((a-pt[1][0])*-ly+(b-pt[1][1])*lx)/ll*sd;if(e<1.4&&b>hy-3)return C.white[2];if(e<2.8&&b>hy-3)return C.red[1];const v=(b-sy)/30+(a-X)*.012*(s>0?1:.6);return C.silk[v<-.12?3:v<.28?2:v<.62?1:0]},1);
        bl(U,BLOOM,lerp(mx,hx,.45)+sg*.6-2,Math.max(my,hy)+dr-9);bl(U,SPRIG,lerp(sx,hx,.35)-1,lerp(sy,hy,.35)+3);
        if(fan)fanAt(U,hx-1,hy-1,fa,fopen);U.blob([[hx-(hx<sx?1.5:-1.5),hy,3.6,3.4,C.fur]],1)};
      sleeve(1,ar,0);sleeve(-1,al,1);
      onto(B,U,rot,X,wy);
      if(wx<1){const D=bossSheet();for(let y=0;y<112;y++)for(let x=0;x<200;x++){const q=X+(x-X)/Math.max(.08,wx);if(Math.abs(x-X)<60){const c=B.g[y][Math.round(q)];if(c)D.g[y][x]=c}}onto(S,D,0,X,G)}else onto(S,B,0,X,G)}
    if(p.nt>.3&&!front)drawTail(S,p,6);if(front)tails();
    return clipGround(S).done();
  }
  function fanAt(T,x,y,a,open){if(open<.12){T.limb([x-Math.cos(rad(a))*3,y-Math.sin(rad(a))*3],[x+Math.cos(rad(a))*14,y+Math.sin(rad(a))*14],3,4,C.gold,1);T.part([0,1,2].map(q=>[x+Math.cos(rad(a))*(4+q),y+Math.sin(rad(a))*(4+q),C.red[2]]));return}
    const o=[],R=19,s=open*66;for(let j=-R-1;j<=R+1;j++)for(let i=-R-1;i<=R+1;i++){const d=Math.hypot(i,j);if(d>R)continue;let g=Math.atan2(j,i)*180/Math.PI-a;g=((g+540)%360)-180;if(Math.abs(g)>s)continue;const rib=((g+s)%(s/4.5))<s/11;o.push([x+i,y+j,d<7?(rib?C.lac[2]:null):d>R-1.6?C.gold[3]:d>R-5.4&&g<-s*.2&&g>-s*.62?'#fff6d8':d<8.4?C.gold[2]:C.red[rib?1:g<0?2:1]])}T.part(o.filter(q=>q[2]),1)}
  const B0={ox:0,rise:0,wx:1,sq:0,rot:0,ha:0,hx:0,hy:0,eyes:'smile',mouth:'smile',al:[-9,-41,0],ar:[-1,-40,0],fa:-128,fopen:0,ears:0,pin:1,body:1,front:0,gone:0,ph:0,sway:0,base:-90,spread:22.5,len:1,wid:1,open:1,amp:13,fold:0,sw:0,nt:0,low:0,lit:0,sent:0,dx:0,y:0,size:1};
  const T0=80,go=(k,n=1)=>({ph:((k*n)%T0+T0)%T0}); // the tails keep time through everything she does
  const HOLD={al:[-9,-41,0],ar:[-1,-40,0]},BOWED={rot:-58,ha:-6,eyes:'shut',al:[-5,-39,-3],ar:[1,-38,-3],sq:1.5,sway:2};
  const HIT={eyes:'wide',mouth:'o',rot:11,ha:6,ears:1,spread:26,wid:1.22,amp:26,al:[-25,-64,7],ar:[-6,-60,6],fa:-60,sway:-5,hy:-1};
  const FLICK=33,TRAVEL=11,SWEEP=22,AR=20;
  MONSTERS.okami=boss4(okami,B0,{
    // nine blue lights come in from the dark and stand in a row. They are the ends of nine tails, and behind the tails is the innkeeper
    arrive:[[{gone:1,size:.01},AR],[(k,u)=>({body:0,front:1,low:19,spread:2.2,open:.2,wid:.35+u*1.15,len:.25+1.02*(1-(1-u)**2),amp:5,lit:9,...go(k),size:.3+.5*u}),8],[{body:0,front:1,low:19,spread:3.4,open:.2,wid:1.5,len:1.2,amp:3,lit:9,ph:9},3,1],
      [(k,u)=>({...BOWED,front:k<1?1:0,low:19*(1-u),spread:4+20.5*(1-(1-u)**3),open:.2+.8*u,wid:1.4-.4*u,amp:6,lit:9-k*1.6,...go(10+k)}),7],[k=>({...BOWED,rot:-60+wob(k>>2,1),amp:9,...go(17+k)}),8,1],[k=>({...HOLD,ha:4,...go(25+k),pin:1}),7,6],[{},4,3]],
    // eight tails behave. One would like to borrow her hairpin. She does not even open her eyes
    idle:[[k=>{const nt=k<18?0:k<32?ease((k-18)/14):k<39?1:k<44?1-.13*ease((k-38)/6):k<49?.87+wob(k,.012):k<56?.87-.87*ease((k-49)/7):0,tap=k>=46&&k<54?1-Math.abs(k-49.5)/4.5:0,has=k>=38&&k<49,b=Math.sin(k/80*TAU_*2);return{ph:k,nt,pin:has?2:1,sq:b*.55,sway:Math.sin(k/80*TAU_)*1.6,ears:[33,35,37].includes(k)?.8:has?.4:0,ha:k>=33&&k<38?wob(k,1.6):has?-3:k>=54&&k<62?3:0,
      eyes:'smile',mouth:has&&k<46?'flat':'smile',al:[-9+22*tap,-41-b*.5-37*tap,tap*5],ar:[-1,-40-b*.5,0],fa:-128+84*tap,hy:b*.4}},T0,2]],
    // the lamps are lit, one by one, and sent out to meet the guest
    foxfire:[[{al:[-16,-60,3],ar:[2,-42,1],fa:-104,fopen:1,eyes:'shut',ha:3,ph:6,amp:8},6,4],[k=>({al:[-16,-61,3],ar:[15,-46-k*.3,2],fa:-104+Math.sin(k*.35)*4,fopen:1,eyes:'open',ha:3-k*.1,lit:Math.min(9,1+Math.floor(k/2)),amp:8,spread:22.5+k*.14,ph:6+k,rot:k*.2,len:1+k*.004}),20,4],[k=>({al:[10,-66,8],ar:[17,-50,6],fa:-62,fopen:1,eyes:'open',rot:8,ha:5,lit:9,amp:6,spread:25.4,ph:26+k,sway:-3}),FLICK-26,3],
      [k=>({al:[-34,-47,-9+k*2],ar:[14,-45,-6],fa:-184,fopen:1,eyes:'open',rot:-11,ha:-3,lit:9,sent:Math.min(9,Math.floor((k+1)/1.5)),amp:9,spread:23,ph:32+k,sway:5}),15,2],[k=>({al:[-14,-62,1],ar:[0,-41,0],fa:-104,fopen:1,eyes:'smile',ph:47+k}),9,4],[k=>({ph:56+k}),7,5]],
    // nine tails close like a fan, and come over, one, two, three, four, five, six, seven, eight, nine
    fan:[[{al:[-18,-56,2],ar:[4,-44,0],fa:-100,fopen:1,eyes:'open',base:-72,spread:15,ph:5,amp:7},7,5],[k=>({al:[4,-60,5],ar:[17,-48,5],fa:-66,fopen:1-Math.min(1,k/4),eyes:'open',base:-34+wob(k,1.2),spread:4.6,open:.35,amp:3,ph:7+k,sq:3,rot:10,ha:-4,sway:-5,hy:1,wid:1.06}),12,5],[{al:[2,-66,8],ar:[18,-54,8],fa:-60,fopen:0,eyes:'open',base:-28,spread:4,open:.3,amp:2,ph:20,sq:5,rot:14,ha:-6,sway:-6},SWEEP-19,1],
      [(k,u)=>({al:[-34,-50-Math.sin(u*3.1)*6,-8],ar:[12,-60,-8],fa:-186,fopen:Math.min(1,k/3),eyes:'open',base:-28,spread:4,open:.3,amp:6,ph:22+k,sw:u,rot:lerp(8,-13,ease(Math.min(1,u*2.4))),ha:-3,sway:lerp(-5,6,u),wx:k===2||k===4?.55:k===3?.16:1}),16],[k=>({al:[-34,-48,-3],ar:[10,-52,-3],fa:-184,fopen:1,eyes:'smile',base:-90,spread:22.5,amp:8,ph:38+k,sw:1,rot:-12,sway:4}),5,1],
      [(k,u)=>({al:[-20,-54,2],ar:[3,-43,1],fa:-120,fopen:1,eyes:'smile',sw:1-u,ph:43+k,rot:-12*(1-u),amp:8+6*Math.sin(u*3)}),12],[k=>({fopen:0,ph:55+k}),8,5]],
    hurt:[[HIT,5,1],[{...HIT,rot:-4,ha:-3,spread:20,wid:1.05,ears:.5,eyes:'shut',mouth:'wavy',al:[-14,-60,-4]},4,2],[{},4,3]],
    // well. A good innkeeper knows when a guest has won. The deepest bow in the house, and the tails are put away one at a time
    escape:[[HIT,5,1],[k=>({...HOLD,eyes:'shut',ph:10+k,ears:.3}),6,3],[k=>({...HOLD,ha:3,ph:16+k}),5,2],[k=>({...BOWED,rot:-66,fold:k<7?0:Math.min(9,(k-7)*.36+.2),amp:9,ph:21+k}),33,6],[{...HOLD,fold:9,ph:0,ha:3},6,5],
      [k=>({fold:9,al:[-20,-68,4],ar:[10,-46,3],eyes:'smile',fopen:1,fa:-100,ha:2}),5,3],[k=>({fold:9,al:[-14,-72,14],ar:[16,-62,-12],eyes:'shut',fopen:1,fa:-80,sway:6,wx:[.7,.3,.12,.5,.95,.5,.15,.1][k]}),8],[{gone:1,size:.01},3]]
  },{hits:{foxfire:FLICK+TRAVEL,fan:SWEEP+7},shake:{fan:SWEEP+7},gone:88});
  MONSTERS.okami.base=B0;

  const L=MONSTERS.okami.moves,at=(mv,k)=>L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))][0];
  const LEAF=[['..ro.','.rROo','rRRr.','drr..'],['.rr..','oRRr.','.rROd','..rr.'],['.....','rrOrr','drrrd','.....'],['d.rr.','.rROr','.oRr.','..r..']];
  const leafAt=(p,x,y,f,g)=>LEAF[f&3].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.'&&y+j<GY+8)p(x+i-2,y+j-2,(g?{r:C.gold[1],R:C.gold[2],o:C.gold[3],O:C.gold[3],d:C.gold[0]}:{r:C.red[1],R:C.red[2],o:C.red[3],O:C.gold[2],d:C.red[0]})[c])}));
  const pop=(p,k,x,y)=>{if(k<0||k>4)return;for(let a=0;a<360;a+=45)for(let q=0;q<2;q++)p(x+Math.cos(rad(a))*(3+k*2+q),y+Math.sin(rad(a))*(3+k*2+q),k<2?'#ffffff':C.fire[2])};
  const poof=(p,k,x,y,r,seed)=>{if(k<0||k>11)return;const e=Math.min(1,(k+2)/5);for(let i=0;i<11;i++){const f=Math.sqrt((i+.4)/11),a=i*2.4+seed,s=Math.max(0,1-Math.pow(Math.max(0,k-1)/(10-(1-f)*4),1.2)),d=r*f*(.6+.55*e)+k*f,R=r*(.46-f*.14)*s;const X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d*.85-k*.6;if(R>.8)for(let v=-R;v<=R;v++)for(let u=-R;u<=R;u++){const q=u*u+v*v;if(q>R*R||Y+v>GY+3)continue;const l=-(u*.52+v*.85)/R+Math.sqrt(Math.max(0,1-q/R/R))*.25;p(X+u,Y+v,C.fur[l>.7?3:l>.1?2:l>-.4?1:0])}}};
  // the road the lamps take: up over the bridge, down again, and along to the guest, all in step
  const road=(x0,y0,u)=>{const g=Math.min(1,u*2.4),X=lerp(x0,HX+7,u),Y=lerp(y0,lerp(30,GY-20,ease(clamp((u-.25)/.75))),ease(g));return[X,Y-Math.sin(u*Math.PI)*8+Math.sin(u*10)*5*(1-u)]};
  const KEY=[['..gggg....','.gG..Gg...','gG....gggg','gG....gGGG','.gG..Gg...','..gggg....']];
  // the key to the best room, on its wooden tag, spinning flat on the snow until it stops
  const roomKey=(p,x,y,a,w)=>{const c=Math.cos(a),s=Math.sin(a),dot=(u,v,q)=>{const X=x+u*c*w-v*s*.3,Y=y+u*s*.45+v*(w<1?1:1);p(X,Y,q)};for(let v=-3;v<=3;v++)for(let u=-9;u<=2;u+=.6)dot(u,v*.9,Math.abs(v)===3||u<-8.4||u>1.4?C.wood[0]:v<0?C.wood[3]:C.wood[2]);for(const[u,v]of[[-6,-1],[-5,-1],[-4,-1],[-3,-1],[-5,0],[-5,1],[-4,1],[-3,0],[-3,1],[-6,1]])dot(u,v,C.red[1]);for(let u=2;u<5;u+=.6)dot(u,0,C.red[2]);for(let q=0;q<360;q+=20)dot(7+Math.cos(rad(q))*2.6,Math.sin(rad(q))*2.6,C.gold[q>150&&q<320?3:2]);for(let u=9.6;u<16;u+=.6)dot(u,0,C.gold[2]);dot(14,1,C.gold[1]);dot(14,2,C.gold[1]);dot(15.6,1,C.gold[1]);dot(15.6,2,C.gold[1])};
  BOSS_FX.okami=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=at(mv,k);
    if(mv==='arrive'){const end=at('arrive',AR);if(k<AR)for(let i=0;i<9;i++){const u=clamp((k+2-i)/11);if(u<=0)continue;const[tx,ty]=[X0+4+(i-4)*4.4,GY-20+Math.abs(4-i)*1.2-Math.max(0,k-15)*.8],e=ease(u),X=lerp(212,tx,e),Y=lerp(46-i*3,ty,e)+Math.sin(u*8)*12*(1-u);flame(p,X,Y,5.4-u*1.4,k+i*2,u<1);if(u<1)for(let q=1;q<4;q++)p(X+q*4,Y-q*(i%2?1:-1)+1,C.fire[3-q])}
      if(k<AR)for(let x=X0-24;x<X0+30;x++)for(let y=GY;y<GY+5;y++)if((x*3+y*5+k)%7<Math.min(3,k/5)&&Math.abs(x-X0-4)<26-(y-GY)*4)p(x,y,'#b9dcff');
      ring(p,k-31,X0,GY+2,18,72,C.fire,.2,9);for(const s of[-1,1])for(let i=0;i<2;i++)puff(p,k-31-i,X0+s*(20+i*14),GY,11-i*3,BC.snow,i+s+2);bits(p,k-31,X0,GY-40,30,BC.snow,{sp:4.4,up:1.5,seed:4,life:13});for(let i=0;i<9;i++){const u=k-31;if(u>=0&&u<20)leafAt(p,X0+Math.cos(i*.7)*u*(3+i%3),GY-46+Math.sin(i*.7)*u*2-u*1.4+u*u*.13,u+i>>1,i%2)}}
    if(mv==='idle'){const q=k%T0,X=X0+7,Y=GY-80;pop(p,q-38,X+6,Y);star(p,q-49,X+4,Y+2,6,BC.gold);if(q>=54&&q<61)glint(p,(q-54)%4,X+4,Y+2,3)}
    if(mv==='foxfire'){for(let i=0;i<9;i++){const q=6+i*2;if(k>=q&&k<q+5){const t=tipOf(at(mv,k),i);pop(p,k-q,t[0],t[1]-4)}}
      for(let i=0;i<9;i++){const t0=FLICK+i*1.5,u=(k-t0)/TRAVEL;if(u<0)continue;const o=tipOf(at(mv,Math.ceil(t0)),i);if(u<1){const[x,y]=road(o[0],o[1]-3,u);for(let q=1;q<5;q++){const[a,b]=road(o[0],o[1]-3,Math.max(0,u-q*.045));if(q%2||k%2)for(const d of[-1,0,1])if(!d||q<3)p(a+2,b+d+1,C.fire[q<3?2:1])}flame(p,x,y,5.6,k+i*2,1)}
        else{const b=Math.floor(k-t0-TRAVEL),x=HX+7+(i%3-1)*7,y=GY-14-(i*7%22);if(b<7){star(p,b,x,y,i?9:15,C.fire);for(let q=0;q<8;q++){const a=q*.785+i,d=3+b*2.6;for(let w=0;w<Math.max(1,3-b*.5);w++)p(x+Math.cos(a)*(d+w),y+Math.sin(a)*(d+w)*.8-b*.4,C.fire[b<3?3:2])}}}}
      ring(p,k-FLICK-TRAVEL,HX+6,GY+2,8,40,C.fire,.24,8);
      if(k>=FLICK&&k<FLICK+6)for(let i=0;i<9;i++){const u=k-FLICK,y=GY-70+i*7;for(let q=0;q<14-u*2;q++)p(X0-42-u*9-q-fxRand(i,2)*14,y+Math.sin((q+u*4)*.25)*1.5,q<6?'#ffffff':'#c9d8ff')}}
    if(mv==='fan'){if(k>=12&&k<SWEEP)for(let i=0;i<8;i++){const u=((k-12)*.13+i/8)%1,a=2.6+i*.32,d=60*(1-u);for(let q=0;q<5;q++)p(X0+34+Math.cos(a)*(d+q),GY-34+Math.sin(a)*(d+q)*.7,'#ffffff')}
      // the wind each tail brings over with it, and the snow it knocks up when it lands
      const D=16;if(k>=SWEEP&&k<SWEEP+D)for(let i=0;i<9;i++){const u=clamp(((k-SWEEP+1)/D)*(1+8*.22)-i*.22);if(u<=.15||u>=1)continue;const t=tipOf(P,i);for(let n=1;n<5;n++){const o=tipOf({...P,sw:Math.max(0,P.sw-n*.035)},i);for(let q=0;q<3;q++)p(o[0]+q,o[1]+q-1,n<3?'#ffffff':'#bfe4ff')}}
      for(let i=0;i<9;i++){const b=k-SWEEP-6-i*1.15;if(b<-.5||b>14)continue;const x=24+i*9.5;puff(p,Math.round(b),x,GY,13-i*.7,BC.snow,i);if(b<9)for(let q=0;q<7;q++){const a=1.1+fxRand(q,i)*1.1,v=3+fxRand(q,i+9)*3.4,X=x+Math.cos(a)*v*b,Y=GY-Math.sin(a)*v*b+b*b*.42;if(Y<GY)p(X,Y,'#ffffff'),p(X+1,Y,C.fur[1])}}
      star(p,k-SWEEP-7,HX+12,GY-20,22,C.fire);ring(p,k-SWEEP-7,HX+14,GY+3,16,90,BC.snow,.16,11);
      for(let i=0;i<8;i++){const u=k-SWEEP-3-i;if(u>=0&&u<20)leafAt(p,X0-10-i*9-u*3.4,GY-60-fxRand(i,3)*24+u*u*.16+Math.sin(u*.6+i)*3,u+i>>1,i%2)}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<12){star(p,k,X0-14,GY-46,11,BC.gold);bits(p,k,X0-8,GY-46,18,BC.snow,{sp:3.4,seed:2});for(let i=0;i<6;i++){const u=k-i*.5;if(u>=0&&u<13)leafAt(p,X0-10+Math.cos(i)*u*3.2,GY-52+Math.sin(i*1.7)*u*2-u+u*u*.2,u+i>>1,i%2)}
      if(mv==='stun'&&k>4&&k<22)for(let i=0;i<3;i++){const a=k*.35+i*2.09;flame(p,X0+4+Math.cos(a)*20,GY-90+Math.sin(a)*4,2.2,k+i)}}
    if(mv==='escape'){const F0=16+7;for(let i=0;i<9;i++){const q=Math.round(F0+(8-i)/.36*-1+8/.36*0+22+.8-(0))-0,j=8-i,t0=Math.round(F0+(j+.8)/.36);if(k>=t0&&k<t0+5){const c=curve({...at(mv,t0-2),fold:0},i),m=c[Math.floor(c.length*.35)];pop(p,k-t0,m[0],m[1])}}
      const G0=60;for(const s of[-1,1])puff(p,k-G0,X0+s*14,GY,7,BC.snow,s+3);poof(p,k-G0-6,X0-1,GY-38,30,2);
      for(let i=0;i<16;i++){const u=k-G0-5-i*.25;if(u<0||u>30)continue;const a=i*1.13+u*.24,R=8+u*2.1,X=X0+Math.cos(a)*R*(1.15),Y=Math.min(GY+2+i%4*2,GY-44+Math.sin(a)*R*.5+u*u*.075+i%5*3-6);if(u>23&&(u|0)%2)continue;leafAt(p,X,Y,Y>GY?2:(u+i|0)>>1,i%2)}
      // and the key
      const z=k-G0-8;if(z>=0){const y=z<7?GY-46+z*z*.98:z<11?GY+2-Math.sin((z-7)/4*3.14)*6:GY+3,sp=z<11?z*1.1:12.1+(1-Math.exp(-(z-11)*.16))*9;roomKey(p,X0-4,y,z>26?0:sp,1);star(p,z-7,X0-4,GY,7,BC.gold);if(z>=16)glint(p,(z-16)%9,X0+8,GY,3)}}
  };
}
