'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Paper plane squadron: five test papers that would rather fly than be shown at home. They fly in the order of their marks: the 100 in front, with its
// glasses on, then 85, 70 and 43. The 12 comes last. It has never flown straight in its life, and it is the only one who enjoys it.
{
  const W=212,H=130,CX=152,GR=106,Z=Math.round,D=Math.PI/180,TAU=Math.PI*2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,sm=u=>{u=cl(u);return u*u*(3-2*u)};
  const PAP=['#8d93bd','#c3cbe6','#eef1fb','#ffffff'],INK='#1b1836',PEN='#e0262e',PEN2='#ff6a5c',LINE='#9cc0ee';
  // score, length, the crayon it was coloured with, and where it flies
  const WHO=[{n:'100',L:50,c:['#8e1428','#dc2f36','#ff6a58','#ffb09a'],at:[-22,46]},{n:'85',L:37,c:['#123c86','#2470d8','#58a8f8','#b4deff'],at:[7,70]},{n:'70',L:36,c:['#0e5a3c','#1e9a52','#58cc6a','#b8f4a0'],at:[30,52]},{n:'43',L:35,c:['#a45a10','#f09a1c','#ffcc3c','#fff0a0'],at:[27,31]},{n:'12',L:34,c:['#5e2090','#9a44d8','#c884ff','#ecc8ff'],at:[3,14]}];
  const DIG={0:['kkk','k.k','k.k','k.k','kkk'],1:['.k.','kk.','.k.','.k.','kkk'],2:['kkk','..k','kkk','k..','kkk'],3:['kkk','..k','.kk','..k','kkk'],4:['k.k','k.k','kkk','..k','..k'],5:['kkk','k..','kkk','..k','kkk'],7:['kkk','..k','..k','.k.','.k.'],8:['kkk','k.k','kkk','k.k','kkk']};
  // eyes: a big pair for the leader (with glasses), smaller ones for the rest
  const BIG={ok:['.kkkk.','kwwwwk','kkkwwk','kkkwwk','kwwwwk','.kkkk.'],smug:['.kkkk.','kbbbbk','kkkkkk','kkkwwk','kwwwwk','.kkkk.'],shut:['.kkkk.','kbbbbk','kbbbbk','kkkkkk','kbbbbk','.kkkk.'],wide:['.kkkk.','kwwwwk','kwkwwk','kwwwwk','kwwwwk','.kkkk.'],back:['.kkkk.','kwwwwk','kwwkkk','kwwkkk','kwwwwk','.kkkk.'],mad:['kkkkk.','kkkkwk','kkkkwk','kkkwwk','kwwwwk','.kkkk.'],hurt:['.kkkk.','kkwwkk','kwkkwk','kwkkwk','kkwwkk','.kkkk.'],sad:['.kkkk.','kwbbbk','kwwbbk','kkkwwk','kkkwwk','.kkkk.']};
  const SML={ok:['.kkk.','kwwwk','kkkwk','kkkwk','.kkk.'],smug:['.kkk.','kkkkk','kkkwk','kwwwk','.kkk.'],shut:['.....','.....','kkkkk','.k.k.','.....'],wide:['.kkk.','kwwwk','kwkwk','kwwwk','.kkk.'],back:['.kkk.','kwwwk','kwkkk','kwkkk','.kkk.'],mad:['kkk..','kkkk.','kkkwk','kwwwk','.kkk.'],hurt:['k...k','.k.k.','..k..','.k.k.','k...k'],sad:['.kkk.','kwkkk','kkkwk','kkkwk','.kkk.'],joy:['.....','..k..','.k.k.','k...k','.....']};
  const MOU={line:['kkk'],smile:['k..k','.kk.'],open:['kkkk','krrk','.kk.'],o:['.kk.','k..k','.kk.'],sad:['.kk.','k..k'],tongue:['kkkk','.rr.','.rr.']};
  // a paper dart, folded properly: two wings, and a keel of two leaves. a: which way it goes on the picture (0 is left), roll: over its own nose, yaw: towards you
  const ZB=new Float32Array(W*H),CB=Array(W*H).fill(null);
  function plane(S,q,i){
    const w=WHO[i],L=w.L*(q.s||1),a=q.a*D,r=q.roll*D,yw=(q.yaw===undefined?16:q.yaw)*D,ct=20*D,bent=q.bent||0,fl=q.fl||0;
    const pt=(f,u,s)=>{let y=u*Math.cos(r)+s*Math.sin(r),z=-u*Math.sin(r)+s*Math.cos(r),x=-f; // roll
      const X1=x*Math.cos(yw)+z*Math.sin(yw)*.9,Z1=-x*Math.sin(yw)+z*Math.cos(yw);x=X1;z=Z1; // turned a little to you
      const Y=y*Math.cos(ct)-z*Math.sin(ct),Q=z*Math.cos(ct)+y*Math.sin(ct),X=x*Math.cos(a)+Y*Math.sin(a),V=-x*Math.sin(a)+Y*Math.cos(a);
      return[CX+q.x+(q.m?-X:X)*L,GR-q.y-V*L,Q]};
    const up=.13+fl*.16,N=[.5,bent?-.02:0,0],nb=[.3,.0,0],T=[-.46,up,.47],T2=[-.46,up,-.47],B=[-.5,.02,.03],B2=[-.5,.02,-.03],K=[-.44,-.31,0];
    const tri=[],face=(p,uv,kind)=>tri.push({p:p.map(v=>pt(...v)),uv,kind,o:p});
    const wing=(t,b,k)=>{if(bent){const m1=[.24,.03,.02*Math.sign(t[2])],m2=[.24,up*.27,t[2]*.27],n=[.3,-.02-.1*bent,.05*bent];face([n,m1,m2],[[.2,0],[.26,0],[.26,1]],k);face([m1,b,t],[[.26,0],[1,0],[1,1]],k);face([m1,t,m2],[[.26,0],[1,1],[.26,1]],k)}else face([N,b,t],[[0,.5],[1,0],[1,1]],k)};
    wing(T2,B2,'far');wing(T,B,'near');face([bent?nb:N,B2,K],[[0,.5],[1,0],[1,1]],'keel2');face([bent?nb:N,B,K],[[0,.5],[1,0],[1,1]],'keel');
    const bx=[W,0,H,0],li=[-.42,.78,.46];
    for(const t of tri){const[A,Bq,Cq]=t.p,ux=Bq[0]-A[0],uy=A[1]-Bq[1],uz=(Bq[2]-A[2])*L,vx=Cq[0]-A[0],vy=A[1]-Cq[1],vz=(Cq[2]-A[2])*L;let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const nl=Math.hypot(nx,ny,nz)||1;const flip=nz<0?-1:1;nx*=flip/nl;ny*=flip/nl;nz*=flip/nl;
      const l=nx*li[0]+ny*li[1]+nz*li[2],tone=l>.62?3:l>.3?2:l>-.05?1:0,under=t.kind==='near'||t.kind==='far'?flip*(t.kind==='near'?1:-1)>0:0;
      const den=(Bq[1]-Cq[1])*(A[0]-Cq[0])+(Cq[0]-Bq[0])*(A[1]-Cq[1]);if(Math.abs(den)<.01)continue;
      const x0=Math.floor(Math.min(A[0],Bq[0],Cq[0])),x1=Math.ceil(Math.max(A[0],Bq[0],Cq[0])),y0=Math.floor(Math.min(A[1],Bq[1],Cq[1])),y1=Math.ceil(Math.max(A[1],Bq[1],Cq[1]));bx[0]=Math.min(bx[0],x0);bx[1]=Math.max(bx[1],x1);bx[2]=Math.min(bx[2],y0);bx[3]=Math.max(bx[3],y1);const ia=1/den,lo=-.04;
      for(let y=Math.max(1,y0);y<=Math.min(H-2,y1);y++)for(let x=Math.max(1,x0);x<=Math.min(W-2,x1);x++){const b0=((Bq[1]-Cq[1])*(x-Cq[0])+(Cq[0]-Bq[0])*(y-Cq[1]))*ia,b1=((Cq[1]-A[1])*(x-Cq[0])+(A[0]-Cq[0])*(y-Cq[1]))*ia,b2=1-b0-b1;if(b0<lo||b1<lo||b2<lo)continue;
        const z=b0*A[2]+b1*Bq[2]+b2*Cq[2]+(t.kind==='keel'?.004:0),key=y*W+x;if(CB[key]&&ZB[key]>=z)continue;
        const u=b0*t.uv[0][0]+b1*t.uv[1][0]+b2*t.uv[2][0],v=(b0*t.uv[0][1]+b1*t.uv[1][1]+b2*t.uv[2][1]);let c=PAP[tone];
        if(t.kind==='near'||t.kind==='far'){const d=u<.02?0:v; // the coloured end of the wing, a crayon line along its edge, ruled lines, marks of the red pen
          if(u>.86)c=w.c[u>.965?Math.max(0,tone-1):tone];else if(u>.8)c=PAP[Math.min(3,tone+1)];else if(!under&&u>.2&&(Z(u*L)%6===0))c=tone>1?LINE:'#8ea6da';if(!under&&u>.18&&u<.8){const m=marks(i,u*L,(d-.5)*u*L*.5);if(m)c=tone>0?m:'#a8264a'}}
        else if(u>.93)c=w.c[tone];
        ZB[key]=z;CB[key]=c}}
    // a streamer of coloured paper behind: it always knows where the plane has been
    {const e=pt(-.48,0,0),dx=Math.cos(a)*(q.m?-1:1),dy=-Math.sin(a),n=q.tail===undefined?(i?11:15):q.tail,rb=[];for(let j=0;j<n;j++){const s=Math.sin(j*.55-(q.ph||0))*(1+j*.13),X=e[0]+dx*j+dy*s,Y=e[1]+dy*j+dx*s*(dx<0?-1:1),cc=Math.cos(j*.55-(q.ph||0));for(let m=0;m<(j>n-3?2:3);m++)rb.push([X,Y+m-1,w.c[cc>.3?(m?2:3):cc>-.5?(m>1?1:2):m>1?0:1]])}S.part(rb,1)}
    {const g=S.g,X0=Math.max(1,bx[0]-1),X1=Math.min(W-2,bx[1]+1),Y0=Math.max(1,bx[2]-1),Y1=Math.min(H-2,bx[3]+1);for(let y=Y0;y<=Y1;y++)for(let x=X0,j=y*W+X0;x<=X1;x++,j++){const c=CB[j];if(c)g[y][x]=c;else if(g[y][x]&&(CB[j-1]||CB[j+1]||CB[j-W]||CB[j+W]))g[y][x]=pxEdge(g[y][x])}for(let y=Y0;y<=Y1;y++)CB.fill(null,y*W+X0,y*W+X1+1)}
    // the crease, where the two wings meet
    // the mark, in red, on the keel
    const kv=tri[tri.length-1].p,area=Math.abs((kv[1][0]-kv[0][0])*(kv[2][1]-kv[0][1])-(kv[2][0]-kv[0][0])*(kv[1][1]-kv[0][1]));
    if(area>L*L*.13){const m=pt(-.22-(i?0:.0),-.115,0),rows=[0,1,2,3,4].map(j=>[...w.n].map(c=>DIG[c][j]).join('.')),x=Z(m[0]-rows[0].length/2+.5),y=Z(m[1]-2);S.part(rows.flatMap((_,j)=>[...rows[0]].map((c,m)=>[x+m,y+j])).concat([...rows[0]].map((c,m)=>[x+m,y-1])).filter(([m,b])=>S.g[b]&&S.g[b][m]&&S.g[b][m]!==INK).map(([m,b])=>[m,b,'#ffffff']),0);S.map(rows,{k:PEN},x,y);if(!i){const ul=[];for(let j=0;j<rows[0].length;j++)ul.push([x+j,y+6,PEN2]);S.part(ul.filter(([a1,b1])=>S.g[b1]&&S.g[b1][a1]),0)}}
    if(i===4){const c=pt(.12,.04,.08),tp=[];for(let j=0;j<4;j++)for(let m=0;m<6;m++)tp.push([c[0]+m-2+j*.6,c[1]+j-1,m===0||m===5?'#d8b84c':'#ffe89a']);S.part(tp,1)} // sticky tape
    // the face
    const E=i?SML:BIG,g=E[q.eyes||'ok']||E.ok,k={k:INK,w:'#ffffff',b:'#c3cbe6',r:'#ff6a7c'},rt=Math.cos(a)<-.2!==!!q.m,h=g.length,wd=g[0].length,fl2=rows=>rt?rows.map(R=>[...R].reverse().join('')):rows,e1=pt(.3,.07,-.03),e2=pt(.3-(wd+.0)/L*1.02,.09,.03);
    for(const[e,n]of[[e2,1],[e1,0]]){const x=Z(e[0]-wd/2),y=Z(e[1]-h/2-1);S.map(fl2(g),k,x,y,1)}
    if(!i){const m=[Z((e1[0]+e2[0])/2),Z((e1[1]+e2[1])/2)];S.part([[m[0],m[1]-1,'#c88a18'],[m[0]-1,m[1]-1,'#ffcb4c']],0)}
    const mm=MOU[q.mouth||'line'],p3=pt(.2,-.07,.02);S.map(fl2(mm),k,Z(p3[0]-1),Z(p3[1]-0),0)}
  // red pen on the wings: rings for the right answers, crosses for the wrong ones, and a flower for the leader
  const RING=['.k.','k.k','.k.'],CROSS=['k.k','.k.','k.k'],FLOW=['..k.k..','.k.k.k.','k.kkk.k','.kk.kk.','k.kkk.k','.k.k.k.','..k.k..'];
  const MK=[[[33,2,FLOW]],[[25,3,RING]],[[24,3,RING]],[[23,3,CROSS]],[[17,1,CROSS],[25,4,CROSS]]];
  const marks=(i,a,b)=>{for(const[x,y,m]of MK[i]){const r=Z(b-y+(m.length-1)/2),c=Z(a-x+(m.length-1)/2);if(m[r]&&m[r][c]==='k')return PEN}return null};
  const EDGE='#2c2548';
  function draw(p){const S=pxSheet(W,H);for(const i of p.ord||[4,3,2,1,0])if(p.q[i])plane(S,p.q[i],i);
    // white paper on pale paper: the outline is ink
    let ya=H,yb=0,xa=W,xb=0;for(const q of p.q)if(q){const R=36*(q.s||1)+14;ya=Math.min(ya,GR-q.y-R);yb=Math.max(yb,GR-q.y+R);xa=Math.min(xa,CX+q.x-R);xb=Math.max(xb,CX+q.x+R)}ya=Math.max(1,Math.floor(ya));yb=Math.min(H-1,Math.ceil(yb));xa=Math.max(1,Math.floor(xa));xb=Math.min(W-1,Math.ceil(xb));
    const g=S.g,o=g.map((r,y)=>y<ya||y>=yb?r:r.slice());for(let y=ya;y<yb;y++)for(let x=xa;x<xb;x++)if(!g[y][x]){const n=g[y+1][x]||g[y][x-1]||g[y][x+1]||g[y-1][x];if(n)o[y][x]=n===INK?INK:EDGE}return o}
  // ---- how they fly. A way is a list of [tick, x, y, {turn, roll, eyes, mouth...}]; the line between is round, and what is not said stays as it was
  const NUM='a roll yaw s bent fl tail'.split(' '),DEF={a:0,roll:-20,yaw:16,s:1,bent:0,fl:0,eyes:'ok',mouth:'line'};
  function way(keys){const K=[];let last={...DEF};for(const[t,x,y,o={}]of keys){last={...last,cut:0,free:0,hold:0,...o};K.push({t,x,y,...last})}
    return t=>{let i=0;while(i<K.length-1&&K[i+1].t<=t)i++;const A=K[i],B=K[i+1];if(!B||B.cut||t<=A.t)return{...A,x:A.x,y:A.y};
      const P=i&&!A.cut?K[i-1]:A,Q=K[i+2]&&!K[i+2].cut?K[i+2]:B,n=B.t-A.t,u=(t-A.t)/n,h=(p,a,b,q)=>{const m0=(b-p)/(B.t-P.t||1)*n*(A.stop?0:1),m1=(q-a)/(Q.t-A.t||1)*n*(B.stop?0:1),v=u*u,w=v*u;return(2*w-3*v+1)*a+(w-2*v+u)*m0+(-2*w+3*v)*b+(w-v)*m1};
      const o={...A,x:h(P.x,A.x,B.x,Q.x),y:h(P.y,A.y,B.y,Q.y)};for(const k of NUM)if(A[k]!==undefined)o[k]=lerp(A[k],B[k],sm(u));
      if(B.free){const e=.02,U=u;const f=v=>{const w2=v*v,w3=w2*v,g=(p,a,b,q)=>{const m0=(b-p)/(B.t-P.t||1)*n,m1=(q-a)/(Q.t-A.t||1)*n;return(2*w3-3*w2+1)*a+(w3-2*w2+v)*m0+(-2*w3+3*w2)*b+(w3-w2)*m1};return[g(P.x,A.x,B.x,Q.x),g(P.y,A.y,B.y,Q.y)]},a=f(U-e),b=f(U+e);o.a=Math.atan2(a[1]-b[1],a[0]-b[0])/D*1;o.a=-o.a}
      return o}}
  // five ways and a length make a move
  const flight=(ways,n,ord)=>{const F=ways.map(w=>typeof w==='function'?w:way(w));return Array.from({length:n},(_,k)=>[{dx:0,y:26,q:F.map((f,i)=>{const o=f(k);delete o.cut;delete o.t;delete o.free;delete o.stop;delete o.hold;o.ph=(k*.7+i*2)%TAU;return o.gone?null:o}),...(ord&&ord.o?{ord:ord.o(k)}:{})},1])};
  const HOME=WHO.map(w=>w.at),IDLE=72;
  // resting in the air: each has its own time
  const bob=(i,k)=>[HOME[i][0]+Math.sin(k/IDLE*TAU*2+i*1.4)*1.3,HOME[i][1]+Math.sin(k/IDLE*TAU*3+i*1.9)*2,Math.sin(k/IDLE*TAU*3+i*1.9+1)*3,-20+Math.sin(k/IDLE*TAU*2+i)*4];
  const FACE=[['smug','line'],['ok','smile'],['ok','line'],['ok','line'],['joy','tongue']];
  const idle=Array.from({length:IDLE},(_,k)=>{const q=[0,1,2,3,4].map(i=>{const[x,y,a,roll]=bob(i,k);return{...DEF,x,y,a,roll,eyes:FACE[i][0],mouth:FACE[i][1],ph:(k/IDLE*TAU*8+i*2)%TAU}});
    // the 12 looks about, forgets itself, and flies a loop round the 43
    if(k>=18&&k<46){const u=sm((k-18)/28),an=u*TAU*2,R=15;q[4]={...q[4],x:q[4].x+Math.sin(an)*R*1.35*-1,y:q[4].y+(1-Math.cos(an))*-1*R*.0+(1-Math.cos(an))*R*.62,a:an/D,eyes:'joy',mouth:'open'}}
    if(k>=22&&k<50)q[3].eyes=k<28?'ok':'back';if(k>=26&&k<46){q[2].eyes='back'}
    if(k>=30&&k<40){q[0].eyes='back';q[0].mouth='sad'}if(k>=40&&k<50){q[0].eyes='mad';q[0].mouth='open';q[0].a+=wob(k>>1,2)}if(k>=46&&k<56){q[4].eyes='wide';q[4].mouth='o'}if(k>=50&&k<58){q[0].eyes='shut'}
    if(k%36===9)q[1].eyes='shut';if(k%36===13)q[2].eyes='shut';return[{dx:0,y:26,q},1]});
  const at=(i,o={})=>[HOME[i][0],HOME[i][1],{...DEF,a:0,eyes:FACE[i][0],mouth:FACE[i][1],...o}],end=(t,i,o)=>{const b=bob(i,0);return[t,b[0],b[1],{a:b[2],roll:b[3],s:1,yaw:16,bent:0,eyes:FACE[i][0],mouth:FACE[i][1],stop:1,...o}]};
  const start=(i,o)=>end(0,i,o),LAND=26,HIT=[-102,36]; // the student's forehead
  const dive=(i,go)=>[start(i),[5,HOME[i][0]+8,HOME[i][1]+6,{a:22,eyes:'mad',mouth:'line',stop:0}],[go,18-i*2,52+i*3,{a:4,roll:-10}],[go+2,-24,48,{free:1}],[go+4,-84,33+i*2,{free:1,eyes:'mad',mouth:'open'}],[go+6,-150,52+i*5,{free:1}],[go+7,-200,70,{free:1}],[go+8+i,90,HOME[i][1]+14,{cut:1,a:-4,eyes:'ok',mouth:'line'}]];
  const LIFT=28,RUNG=[10,52],RL=22,TURN=13; // when they go; the great loop: where, how big, how many ticks
  // first its own way, then after the 12 round the loop it has always wanted to show them, smaller and smaller, and off over the top
  const join=(i,t0,keys,ox,oy,face)=>{const w=way(keys),last=keys[keys.length-1],h=[last[1]-ox,last[2]-oy],f0=i%4?0:.95,end=TURN*(1.5-f0/TAU),pos=t=>{const f=f0+Math.min(t,end)/TURN*TAU,r=lerp(RL*.8,RL,sm(t/TURN)),q=Math.max(0,t-end),u=sm(t/8),X=RUNG[0]-r*Math.sin(f)+q*10,Y=RUNG[1]-r*Math.cos(f)+q*q*.3;return[lerp(h[0]-t*3.4,X,u),lerp(h[1]+t*.4,Y,u)]};
    return k=>{const t=k-t0;if(t<0)return w(k);const a=pos(t),b=pos(t+.2),dx=b[0]-a[0],dy=b[1]-a[1],m=t>=end,g=Math.atan2(dy,m?dx:-dx),z=lerp(1,.6,sm(t/TURN)),X=m?-1:1;
      return{...DEF,...face,s:z,m,x:a[0]+X*(ox*Math.cos(g)+oy*Math.sin(g))*z,y:a[1]+(oy*Math.cos(g)-ox*Math.sin(g))*z,a:g/D,tail:9,roll:m?lerp(180,-20,sm((t-end)/4)):-20,...(a[0]>105?{gone:1}:{})}}};
  const M=MONSTERS.paperplanes={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:73,moves:{
    // one plane comes in, very correct. Then it turns out to have been four, one behind the other. And then there is the fifth
    arrive:flight([
      [[0,72,66,{a:6,eyes:'smug',roll:-24}],[13,-14,46,{a:-2}],[17,-24,48,{a:0,stop:1}],[24,-22,50,{eyes:'smug',stop:1}],[33,-22,50,{eyes:'back'}],[42,-22,50,{eyes:'back',mouth:'sad',stop:1}],end(47,0,{eyes:'shut'})],
      ...[1,2,3].map(i=>[[0,72,66,{a:6,roll:-24,s:.8}],[13,-12,46,{a:-2,s:.8}],[17,-20,48,{a:0,stop:1,s:.85}],[21,HOME[i][0]+4,HOME[i][1]+[0,-5,1,6][i],{a:[0,-14,-3,12][i],roll:-60,s:1,eyes:'mad'}],[25,...at(i,{stop:1,eyes:'ok'})],[34,...at(i,{eyes:'back',stop:1})],[43,...at(i,{stop:1})],end(47,i)]),
      [[0,90,90,{gone:1}],[25,86,70,{gone:0,cut:1,a:0,roll:-20,eyes:'joy',mouth:'open'}],[28,56,66,{a:0,free:0}],[31,30,34,{a:-60}],[33,16,14,{a:-24}],[36,-8,10,{a:50}],[39,-10,34,{a:170}],[42,10,36,{a:255}],end(47,4,{a:360})]],48,{o:k=>k<18?[4,3,2,1,0]:[4,3,2,1,0]}),
    idle,
    // they dive one by one, beautifully, and miss. The last one dives like nobody ever dived, and does not
    attack:flight([
      [...dive(0,8),[34,8,56,{a:0}],end(39,0,{eyes:'back',mouth:'o'}),[44,HOME[0][0],HOME[0][1],{eyes:'back'}],end(48,0)],
      [...dive(1,11),[36,14,78,{a:4}],end(41,1,{eyes:'back'}),end(48,1)],
      [...dive(2,14),[38,30,58,{a:2}],end(43,2,{eyes:'back'}),end(48,2)],
      [...dive(3,17),[40,36,40,{a:2}],end(45,3,{eyes:'back'}),end(48,3)],
      [start(4),[6,14,22,{eyes:'joy',mouth:'open',stop:0,a:0}],[14,22,34,{a:20,eyes:'wide',mouth:'o'}],[18,16,40,{a:8,eyes:'mad',mouth:'tongue'}],[20,-14,58,{a:36,eyes:'joy',mouth:'open'}],[22,-44,80,{a:6}],[24,-72,66,{a:-50}],[LAND,...HIT,{a:-44,eyes:'shut',mouth:'open'}],[LAND+2,HIT[0]+4,HIT[1]+1,{a:-24,eyes:'hurt',mouth:'o',bent:1}],[31,-76,62,{a:150,eyes:'hurt'}],[36,-40,50,{a:330,eyes:'wide',bent:1}],[42,-2,20,{a:366,eyes:'joy',mouth:'tongue',bent:.6}],end(48,4,{a:360})]],49),
    hurt:flight([0,1,2,3,4].map(i=>{const d=[[16,6,-52],[14,-10,-120],[12,8,90],[10,12,150],[6,14,-200]][i],h=HOME[i],e={eyes:'hurt',mouth:'o'};return[[0,h[0]+d[0]*.75,h[1]+d[1]*.8,{a:d[2]*.7,roll:-20+i*30,...e}],[1,h[0]+d[0],h[1]+d[1],{a:d[2],roll:-40+i*40,...e}],[5,h[0]+d[0]*1.05,h[1]+d[1]*.7,{a:d[2]*1.08,roll:-40+i*36,...e}],[9,h[0]+3,h[1]-2,{a:d[2]*.1,roll:-24,eyes:'wide'}],end(12,i)]}),13),
    // the leader's nose is bent: it cannot fly straight any more. But somebody knows how to fly when you cannot fly straight
    escape:flight([
      join(0,LIFT,[[0,HOME[0][0]+12,54,{a:-40,eyes:'hurt',mouth:'open',bent:1}],[2,HOME[0][0]+18,58,{a:-52,bent:1}],[5,4,52,{a:-8,roll:-60}],[9,-18,30,{a:-44,roll:20,eyes:'wide'}],[12,-10,15,{a:-10,roll:-10}],[15,-14,9,{a:0,roll:-14,stop:1,eyes:'sad',mouth:'sad'}],[24,-14,9,{stop:1,eyes:'sad'}],[25,-14,12,{eyes:'wide',mouth:'o'}],[LIFT,-15,29,{a:38}]],-3,8,{eyes:'joy',mouth:'open',bent:1,roll:-24}),
      ...[1,2,3].map(i=>{const h=HOME[i],d=[0,-120,90,150][i];return join(i,LIFT+4*i,[[0,h[0]+10,h[1]+5,{a:d*.7,roll:i*30,eyes:'hurt',mouth:'o'}],[2,h[0]+14,h[1]+6,{a:d,roll:i*36}],[8,h[0]+2,h[1]+3,{a:0,roll:-20,eyes:'wide'}],[14,...at(i,{stop:1,eyes:'ok',mouth:'sad'})],[26,...at(i,{stop:1,eyes:'wide',mouth:'o'})],[LIFT+4*i,...at(i,{stop:1,eyes:'ok',mouth:'smile'})]],0,0,{eyes:'joy',mouth:'open'})}),
      join(4,LIFT,[[0,HOME[4][0]+6,HOME[4][1]+10,{a:140,eyes:'hurt',mouth:'o'}],[2,HOME[4][0]+8,HOME[4][1]+14,{a:200}],[8,14,26,{a:360,eyes:'wide'}],[14,16,20,{a:360,eyes:'wide',stop:1}],[18,12,14,{a:354,eyes:'sad',mouth:'sad'}],[22,-2,5,{a:350,eyes:'mad',mouth:'line'}],[24,-9,4,{a:360,eyes:'mad',mouth:'smile',stop:1}],[LIFT,-13,20,{a:398,eyes:'joy',mouth:'tongue'}]],0,0,{eyes:'joy',mouth:'tongue'})],74),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,RD=['#8e1428','#dc2f36','#ff8a70','#ffffff'],PW=PAP;
      const P=(m,t)=>{const l=M.moves[m],q=l[Math.max(0,Math.min(l.length-1,t))][0].q;return q};
      // the wind behind a diving plane: broken lines in its own colour
      const wind=(m,i,a,b)=>{for(let t=a;t<=b;t++){const g=k-t;if(g<0||g>6)continue;const A=P(m,t)[i],B=P(m,t+1)[i];if(!A||!B||Math.hypot(A.x-B.x,A.y-B.y)>80)continue;for(let u=0;u<1;u+=.05)for(let j=-1;j<=1;j++){const n=Math.floor((t+u)*3);if(fxRand(n,i*7+j+3)<g*.15)continue;p(x+lerp(A.x,B.x,u)+4,G-2-lerp(A.y,B.y,u)+j*4+(j?0:1),WHO[i].c[j?3:g<3?2:1]);if(!j&&g<4)p(x+lerp(A.x,B.x,u)+4,G-1-lerp(A.y,B.y,u)+1,WHO[i].c[1])}}};
      // confetti: red marks that have come off the paper
      const marksFly=(t,X,Y,n,s,v0=2.4)=>{if(t<0||t>20)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=v0*(.5+fxRand(i,s+1)),e=12+fxRand(i,s+2)*8;if(t>e)continue;const X1=X+Math.cos(a)*v*Math.min(t,8)*1.2+Math.sin(t*.5+i)*2,Y1=Math.min(G,Y+Math.sin(a)*v*Math.min(t,6)-t+t*t*.12);(i%3?CROSS:RING).forEach((r,j)=>[...r].forEach((c,m)=>{if(c==='k')p(X1+m-1,Y1+j-1,i%4?RD[1]:RD[2])}))}};
      if(mv==='arrive'){wind(mv,0,0,12);star(p,k-18,x+4,G-52,13,FX_C.gold);wind(mv,4,25,41);glint(p,k-22,x-42,G-60,4)}
      if(mv==='idle'){const t=k%IDLE;wind(mv,4,19,43);if(t>=40&&t<50&&t%4<3)for(let i=0;i<3;i++)for(let j=0;j<4;j++)p(x-46+i*5-j*.4,G-72-j-i%2*2,RD[1]);glint(p,t-58,x-42,G-60,3)}
      if(mv==='attack'){[8,11,14,17].forEach((g,i)=>{wind(mv,i,g,g+6);puff(p,k-g-4,hx+30-i*6,G,5,FX_C.snow,i)});wind(mv,4,18,LAND);
        star(p,k-LAND,hx+40,G-38,17,WHO[4].c);marksFly(k-LAND,hx+40,G-40,13,4,3);bits(p,k-LAND,hx+40,G-38,20,[WHO[4].c[1],WHO[4].c[2],WHO[4].c[3],'#ffffff'],{sp:3.6,up:2,seed:7});puff(p,k-LAND,hx+32,G,7);
        if(k>=28&&k<43)for(let i=0;i<3;i++){const a=k*.5+i*2.1;star(p,k%2,hx+34+Math.cos(a)*15,G-56+Math.sin(a)*4,3,RD)}
        if(k>39&&k<49)for(let j=0;j<10;j++)for(const X of[x-46,x-41])if(j<6||j>7)for(let i=0;i<(j>7||j<4?3:2);i++)p(X+i+(j<6?-j*.2:-1),G-72+j,j<6?RD[1]:RD[1])}
      if(mv==='hurt'||mv==='stun'||mv==='escape'){marksFly(k,x-10,G-50,16,9,3);for(let i=0;i<5;i++)star(p,k-(i>>1),x+HOME[i][0],G-HOME[i][1]-4,7,WHO[i].c)}
      if(mv==='stun'&&k>3&&k<22)for(let i=0;i<4;i++){const a=k*.4+i*TAU/4;star(p,k%2,x+Math.cos(a)*30,G-88+Math.sin(a)*5,3,RD)}
      if(mv==='escape'){puff(p,k-13,x-30,G,6);puff(p,k-14,x+6,G,6,FX_C.snow,4);if(k>15&&k<25){const u=(k-15)/9;for(let j=0;j<2;j++)for(let i=0;i<2;i++)p(x-26+i,G-14+u*12+j,'#5cb8f0');p(x-26,G-15+u*12,'#c8ecff')}
        puff(p,k-26,x-16,G,8);puff(p,k-26,x+8,G,7,FX_C.snow,5);wind(mv,4,LIFT,56);for(const i of[1,2,3])wind(mv,i,LIFT+4*i,56+4*i);star(p,k-LIFT-20,x+10,G-76,9,FX_C.gold)}
    },under(p,mp,mx,G){(mp.q||[]).forEach((q,i)=>{if(!q||q.y>70)return;const w=(WHO[i].L*.3)*(1-q.y/110),X=mx+q.x;for(let i2=-w;i2<=w;i2++)for(let j=0;j<2;j++)if(Math.abs(i2)<w-j)p(X+i2,G+2+(i%3)*2+j,'#d3bd94')})}};
  const h=M.moves.hurt;M.moves.stun=[[h[1][0],2],...Array.from({length:9},(_,i)=>[{...h[5][0],q:h[5][0].q.map((q,j)=>({...q,a:q.a+Math.sin(i*.9+j)*7,y:q.y+Math.sin(i*.7+j*2)*1.5}))},2]),...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
