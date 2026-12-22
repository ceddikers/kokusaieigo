'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Candy-cane flamingo: feathers of spun sugar and a neck that is one long candy cane, ribbon and all. She trained for the ballet,
// she is quite sure that everyone is looking at her, and she has never yet admitted to a wobble.
{
  const W0=160,H0=106,X0=104,G0=100,R_=Math.PI/180;
  const C={pink:['#a83f8e','#ec79b2','#ffb4d2','#ffe8f2'],blue:['#6a62c2','#9aa2ee','#c6d6ff','#f4f8ff'],leg:['#8c1f58','#d83f78','#ff7d9c','#ffc4cc'],far:['#5a1a54','#8e2e70','#ba4c86','#dc7ea6'],
    red:['#8c1236','#d8283e','#f45a54','#ff9c86'],white:['#a8a4d4','#dcdcf4','#ffffff','#ffffff'],bow:['#0f5a50','#1f9a72','#58d098','#c4ffd8'],beak:['#b06a74','#f0c0a8','#fff0dc','#ffffff'],ink:['#1a1030','#2e2048','#4c3a6c','#8878ac']};
  const mix=(a,b,t)=>a+(b-a)*t,rot=(x,y,a)=>{const c=Math.cos(a*R_),s=Math.sin(a*R_);return[x*c-y*s,x*s+y*c]};
  // a smooth line through a few points, a point every half pixel or so
  const line=P=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*2));for(let j=0;j<n;j++){const t=j/n,q=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);o.push([q(0),q(1)])}}o.push(P[P.length-1]);return o};
  // a round-shaded rod along such a line; col(tone, how far along, across)
  const rod=(S,L,w0,w1,col,sep)=>{const o=[];let s=0;for(let i=0;i<L.length;i++){const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,w=mix(w0,w1,i/(L.length-1))/2;if(i)s+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);
      for(let d=-w;d<=w;d+=.55){const u=d/w,z=-(nx*u*.55+ny*u*.8),t=z>.5?3:z>-.12?2:z>-.62?1:0;const c=col(t,s,d);if(c)o.push([L[i][0]+nx*d,L[i][1]+ny*d,c])}}S.part(o,sep)};
  // necks, from the chest up to the head: six points from the place where the neck leaves the body, then the way the head points
  const NECK={
    cane:[[0,0],[-3,-9],[1,-19],[0,-29],[-8,-35.5],[-16,-30],2],
    high:[[0,0],[0,-10],[2,-21],[1,-32],[-6,-39],[-14,-35],-14],
    proud:[[0,0],[1,-9],[7,-18],[7,-29],[0,-36],[-9,-33],-26],
    sink:[[0,0],[-5,-6],[0,-13],[0,-20],[-8,-26],[-16,-20],12],
    preen:[[0,0],[-7,-8],[-6,-20],[2,-27],[11,-24],[14,-15],128],
    admire:[[0,0],[-7,-8],[-6,-20],[2,-28],[11,-28],[17,-22],166],
    coil:[[0,0],[8,-6],[9,-18],[15,-29],[25,-30],[30,-21],150],
    over:[[0,0],[-4,-13],[-14,-27],[-30,-35],[-46,-30],[-54,-18],50],
    hook:[[0,0],[-11,-8],[-26,-14],[-42,-15],[-54,-8],[-53,5],104],
    tug:[[0,0],[-9,-10],[-24,-18],[-39,-20],[-50,-12],[-48,1],108],
    down:[[0,0],[-6,-9],[-4,-19],[-12,-25],[-20,-20],[-22,-9],74],
    peer:[[0,0],[-6,-7],[-5,-17],[-10,-24],[-18,-21],[-18,-10],98],
    ring:[[0,0],[4,-9],[-3,-18],[5,-28],[-1,-37],[-10,-35],-18],
    ring2:[[0,0],[-7,-9],[4,-18],[-4,-27],[-9,-35],[-17,-29],16],
    hide:[[0,0],[-2,-6],[3,-12],[3,-19],[-4,-25],[-12,-20],4],
  };
  const neckOf=(n,blend)=>{const a=NECK[n];if(!blend)return a;const b=NECK[blend[0]],t=blend[1];return a.map((q,i)=>i<6?[mix(q[0],b[i][0],t),mix(q[1],b[i][1],t)]:mix(q,b[i],t))};
  const EYES={ // painted lids, and lashes that go up at the back
    proud:['.vvvv.l','vvvvvl.','kkkkkk.','.wbkw..','..ww...'],open:['..kkk.l','.kwwwl.','.kbkwkl','.kbkwk.','..kkk..'],shut:['.......','.......','k....kl','.kkkk..','..l.l..'],wide:['.kkkk..','kwwwwkl','kwkkwk.','kwkkwk.','kwwwwk.','.kkkk..'],hurt:['kk...kk','..k.k..','...k...','..k.k..','kk...kk'],
    side:['..kkk.l','.kkkkl.','.wwbkk.','.wwbkw.','..kkk..'],angry:['kk.....','.kkkk.l','.wbkkl.','.wbkwk.','..kkk..'],down:['.vvvv.l','vvvvvl.','kvvvk..','.kbkk..','..kk...'],smile:['.......','.kkkk.l','k....kl','.......']};
  // the head hangs from the end of the cane: x,y its middle, a the way the beak points (0 left, 90 down, 180 right)
  function head(S,x,y,a,o){const{eyes='proud',open=0,flush=0}=o,back=Math.cos(a*R_)<-.2,f=back?-1:1,q=back?a-180:a,at=(u,v)=>{const[c,d]=rot(u*f,v,-q);return[x+c,y+d]};
    const poly=(P,col,sep)=>fill(S,P.map(([u,v])=>at(u,v)),col,sep);
    // a curl of spun sugar for a crest
    S.blob([[...at(1.4,-7.4),4.2,3.4,C.blue],[...at(5,-9.6),3.4,2.8,C.blue,1],[...at(8.4,-9.4),2.4,2.2,C.blue,1]],1);
    // the bent beak: pale, with a black tip; the lower half drops when she opens it
    const j=open*3.4;poly([[-4,2],[-10,2.6+j*.4],[-14,5.6+j],[-15,9.4+j],[-12,9+j],[-4,5.6]],(a,b)=>C.beak[0],1);if(open)poly([[-5,2.4],[-10,2.8],[-13,5],[-11,4+j*.7],[-5,4.4]],()=>'#8c1f48',0);
    poly([[-4,-3.4],[-10,-3],[-14.6,.4],[-16.6,5.6],[-17,10.4],[-13.8,8],[-9.4,4.2],[-3,4]],(px,py)=>{const[u0,v]=rot(px-x,py-y,q),u=u0*f;return u<-12.8||v>5.6?C.ink[u<-14.8&&v<6.6?3:u<-14?1:0]:v<-1.4?C.beak[3]:v<1.6?C.beak[2]:C.beak[1]},1);
    S.blob([[x,y,8,7.2,C.pink,1],[...at(-3.4,1.4),5.2,4.8,C.pink,1]],1);
    const e=EYES[eyes],[ex,ey]=at(-1,-.8),rows=f<0?e.map(r=>[...r].reverse().join('')):e;S.map(rows,{k:'#2a1030',w:'#ffffff',b:'#8a3ac0',v:'#c07aee',l:'#2a1030'},Math.round(ex-3),Math.round(ey-e.length/2));
    const[bx,by]=at(1,4.4);S.part([[bx,by,flush?'#ff3f70':'#ff7fa6'],[bx+1,by,flush?'#ff3f70':'#ff7fa6'],[bx+2,by,flush?'#ff3f70':'#ff7fa6'],[bx+1,by+1,flush?'#ff3f70':'#ff7fa6']]);
  }
  // a leg: hip, the joint that bends backwards, foot. toe: how far the toes point down
  function leg(S,h,j,f,far,toe=0,sep=1){const r=far?C.far:C.leg;S.limb(h,j,4.2,3.2,r,sep).limb(j,f,3.2,3,r,0).blob([[j[0],j[1],2.5,2.4,r,2]],0);
    if(toe>.5){S.limb(f,[f[0]-2.5,f[1]+5],3.4,1.6,r,0)}
    else{S.part([[-6,0,1],[-5,0,2],[-4,0,2],[-3,0,1],[-2,0,2],[-1,0,2],[0,0,1],[1,0,1],[2,0,0],[-4,-1,3],[-3,-1,2],[-2,-1,3],[-1,-1,2],[0,-1,2],[1,-1,1],[-2,-2,3],[-1,-2,2],[0,-2,2],[1,-2,1]].map(([a,b,t])=>[f[0]+a,f[1]+b,r[t]]),0)}}
  // spun sugar: a heap of puffs, each with threads wound round and round in it. [x,y,rx,ry,ramp,z]
  const floss=(S,l,sep,k=0)=>{const o=[];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const b of l){x0=Math.min(x0,b[0]-b[2]);x1=Math.max(x1,b[0]+b[2]);y0=Math.min(y0,b[1]-b[3]);y1=Math.max(y1,b[1]+b[3])}const mx=(x0+x1)/2,my=(y0+y1)/2,hx=(x1-x0)/2,hy=(y1-y0)/2;
    for(let y=Math.floor(y0);y<=y1+1;y++)for(let x=Math.floor(x0);x<=x1+1;x++){let z=-1e9,h=null,hu=0,hv=0;for(const b of l){const u=(x-b[0])/b[2],v=(y-b[1])/b[3],d=u*u+v*v;if(d>1)continue;const q=(b[5]||0)*3+Math.sqrt(1-d)*b[3];if(q>z){z=q;h=b;hu=u;hv=v}}
      if(!h)continue;const d=Math.hypot(hu,hv),l1=-.45*hu-.68*hv,l2=-.4*(x-mx)/hx-.75*(y-my)/hy,v=l1*.75+l2*.55+.22,th=Math.sin(d*h[3]*1.25+Math.atan2(hv,hu)*1+k+(h[5]||0)*2);let t=v>.62?3:v>.12?2:v>-.34?1:0;if(th>.86&&t<3)t++;else if(th<-.9&&t>0&&d<.86)t--;o.push([x,y,h[4][t]])}
    S.part(o,sep)};
  // the same shapes as pxPoly, filled row by row
  const fill=(T,P,f,sep)=>{const o=[],n=P.length;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of P){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
    for(let b=Math.floor(y0);b<=y1;b++){const h=b+.5,c=[];for(let i=0,j=n-1;i<n;j=i++){const p=P[i],q=P[j];if(p[1]>h!==q[1]>h)c.push((q[0]-p[0])*(h-p[1])/(q[1]-p[1])+p[0])}if(!c.length)continue;
      for(let a=Math.floor(x0);a<=x1;a++){let inn=false;for(let i=0;i<c.length;i++)if(a+.5<c[i])inn=!inn;if(inn)o.push([a,b,f(a,b)])}}
    return T.part(o,sep)};
  // four long feathers from the shoulder c, all along her side or thrown up and fanned
  const feathers=(S,c,a,len,wing,B,u)=>{for(const[i,n]of wing>.3?[[3,.74],[2,.9],[1,1],[0,.9]]:[[3,.72],[2,.88],[1,1],[0,1]]){const q=(a+(i-1.5)*mix(-7,22,wing))*R_,l=(len+u)*n,k=(wing-.2)*5,cs=Math.cos(q),sn=Math.sin(q);
    rod(S,line([c,[c[0]+cs*l*.5-sn*k*.6,c[1]+sn*l*.5+cs*k*.6],[c[0]+cs*l,c[1]+sn*l]]),7.4,5.4+u*.6,(t,s)=>B[Math.max(0,t-(s>l-1.4?1:0))],1);S.blob([[c[0]+cs*l,c[1]+sn*l,2.6,2.6,B]],0)}};
  const LEN=27; // how high her hips are
  function draw(p){
    const{x=0,y=0,low=0,tilt=0,sq=0,neck='cane',to=null,nx=0,ny=0,ha=0,eyes='proud',open=0,wing=0,near=[0,-13,-1,0,0],far=[11,-14,-2,-11,1],puffed=0,bare=99,bow=0,tail=0,flush=0,grow=1,spin=0,parts=5,wa=null,sway=0,turn=0}=p,S=pxSheet(W0,H0),X=X0+x,gy=G0-1-y+low;
    const hip=[X+3+sway,gy-LEN+sq],at=(u,v)=>{const[a,b]=rot(u,v,tilt);return[hip[0]+a,hip[1]+b]},P=C.pink,B=C.blue,u=puffed,g=grow;
    // a leg is [joint x, joint y, foot x, foot y, toes down]: measured from under her hips
    const legAt=(l,a)=>[at(a,0),[X+1+l[0]+sway*.5,gy+l[1]*(LEN-sq)/LEN],[X+1+l[2]+(l[3]?sway:0),gy+l[3]]];
    if(parts>3){const l=legAt(far,3);leg(S,l[0],l[1],l[2],1,far[4])}
    if(parts>3){const l=legAt(near,-1);leg(S,l[0],l[1],l[2],0,near[4])}
    if(parts>2&&wing>.4)feathers(S,at(1,-12),mix(-20,-58,wing)+tilt*.4,17,wing,[C.blue[0],C.blue[0],C.blue[1],C.blue[2]],u);
    // tail: wisps drawn out and curled up at the ends
    if(parts>2)for(const[a,b,c,d,w,r]of[[15,-11,23,-13,4.6,B],[14,-8,26,-7,5.4,P],[11,-13,19,-19,4.6,P]]){const t=tail,q=line([at(6,-8),at(a,b+t*.3),at(c+u*2,d+t),at(c+3+u*2,d-4+t*1.4),at(c+u,d-6.4+t*1.4),at(c-2+u,d-4+t*1.4)]);rod(S,q,w+3+u,1.8,(t1,s)=>r[Math.max(0,t1-(Math.floor(s/2.2)%4===3?1:0))],1)}
    if(g>.1)floss(S,[[0,-9,13,9.6,P,0],[-7,-10,8.4,8,P,1],[8,-10,8,7.4,P,.6],[1,-14,8.6,6.4,P,1],[-2,-4,9,5.6,P,.8],[9,-5,5.6,4.4,B,.5]].map(([a,b,rx,ry,r,z])=>[...at(a*g-(1-g)*10,b*g-(1-g)*9),(rx+u*1.7)*g,(ry+u*1.4)*g,r,z]),1,spin);
    // the neck, planted in her chest, and the head on the end of it
    const n0=neckOf(neck,to),base=at(-10,-11),N=n0.slice(0,6).map(([a,b],i)=>[base[0]+a+nx*i/5,base[1]+b+ny*i/5]),L=line(N),e=L[L.length-1],ang=n0[6]+ha;
    rod(S,L,7.6,6.6,(t,s,d)=>{const f=((s+d*.9)%9+9)%9,w=s>bare;return w?(f<.9&&t>0?C.white[t-1]:C.white[t]):d>-2.4&&d<-1.2&&f>1.4&&f<3.4?'#ffd9cc':f<4.6?C.red[t]:C.white[t]},1);
    if(parts<2)S.blob([[e[0],e[1],3,3,C.white]],0);if(parts>1){const h=rot(-5,1.4,-ang);head(S,e[0]+h[0]*.7,e[1]+1.6,ang,{eyes,open,flush})}
    // chest feathers round the foot of the neck
    if(g>.1)floss(S,[[-9.6,-7,6.6,5,P,1],[-13.4,-9.6,4.6,3.8,P,1.4],[-5,-9,5.4,4.6,P,1.2]].map(([a,b,rx,ry,r,z])=>[...at(a*g-(1-g)*10,b*g-(1-g)*9),(rx+u)*g,(ry+u*.8)*g,r,z]),1,spin+2);
    // the ribbon that every candy cane is sold with
    if(parts>2){const k=L[Math.min(L.length-1,20)],b=bow,q=(s,c)=>s*(5.4)+c;
      S.limb([k[0]-1,k[1]+1],[k[0]-4-b*.5,k[1]+9],3.4,3,C.bow,1).limb([k[0]+1,k[1]+1],[k[0]+4-b*.8,k[1]+10],3.4,3,C.bow,1);
      for(const s of[-1,1])fill(S,[[k[0]+s,k[1]-1],[k[0]+s*7,k[1]-5+s*b*-.4],[k[0]+s*10,k[1]-3+s*b*-.4],[k[0]+s*10,k[1]+3+s*b*-.4],[k[0]+s*7,k[1]+4+s*b*-.4],[k[0]+s,k[1]+2]],(a,c)=>{const v=c-k[1],w=Math.abs(a-k[0]);return w>4&&w<8&&Math.abs(v+s*b*.3)<1.4?C.bow[0]:v<-2?C.bow[3]:v<1?C.bow[2]:C.bow[1]},1);
      S.blob([[k[0],k[1],2.8,2.8,C.bow,4]],1)}
    // the wing: four long feathers, folded along her side or thrown up and fanned (wing 0 to 1)
    if(parts>2){const a=wa==null?mix(22,-84,wing):wa,c=at(mix(-4,-1,wing),-11);feathers(S,c,a+tilt*(1-wing*.4),17+wing*3,wing,B,u);
      floss(S,[[c[0]+Math.cos(a*R_)*2,c[1]+Math.sin(a*R_)*2+1,6,5,B,0],[c[0]+Math.cos(a*R_)*7,c[1]+Math.sin(a*R_)*6+1,4.6,4,B,.4]],0,spin)}
    for(let r=G0+1;r<H0;r++)S.g[r].fill(null);
    const o=S.done();if(!turn)return o;
    return o.map(r=>r.map((_,i)=>{const j=2*X0-i;return j>=0&&j<W0?r[j]:null})); // turned round on the spot
  }
  // on the other leg; both feet down; the free leg straight out behind her, higher than her head: an arabesque
  const OTHER={near:[9,-15,-5,-12,1],far:[3,-13,4,0,0]},BOTH={far:[5,-13,5,0,0]},UP={far:[21,-33,44,-41,0]};
  const PLANT={parts:0,grow:0,low:36},NEST={grow:1,low:24};
  const HIT={neck:'ring',eyes:'hurt',open:1,puffed:1.8,wing:.8,tilt:13,tail:-5,bow:4},HIT2={neck:'ring2',eyes:'hurt',open:1,puffed:1.2,wing:.6,tilt:8,tail:3,bow:-4};
  const WHITE={bare:0},COVER={...WHITE,neck:'hide',wing:.62,wa:-116,turn:1,eyes:'side',flush:1};
  const run=(from,to,n)=>Array.from({length:n},(_,i)=>{const q=i%4;return[{...COVER,dx:Math.round(from+(to-from)*i/(n-1)),y:q%2?3:0,tilt:-6,sq:q%2?0:1,ny:q%2?-1:1,tail:q%2?3:-2,bow:q%2?3:-3,near:[[-3,-15,-11,0,0],[2,-13,2,-2,1],[8,-12,14,-4,1],[6,-19,0,-9,1]][q],far:[[8,-12,14,-4,1],[6,-19,0,-9,1],[-3,-15,-11,0,0],[2,-13,2,-2,1]][q]},1]});
  const M=MONSTERS.flamingo={draw,w:W0,h:H0,x:X0,g:G0,land:16,gone:62,moves:{
    // a candy cane drops out of the sky and sticks in the snow; spun sugar winds itself round it, round and round, until there is a bird on it
    arrive:[[{parts:0,grow:0,rise:80},1],[{parts:0,grow:0,rise:44},1],[{parts:0,grow:0,rise:4},1],[{...PLANT,to:['ring',.7]},1],[{...PLANT,to:['ring2',.6]},1],[{...PLANT,to:['ring',.35]},2],[{...PLANT,to:['ring2',.2]},2],[PLANT,3],
      ...[.16,.3,.42,.52,.6,.68,.75,.82,.88,.93,.97,1].map((g,i)=>[{parts:0,grow:g,low:36-i,spin:i*1.1,to:[i%2?'ring':'ring2',.12]},1]),[{...NEST,parts:2,eyes:'shut',puffed:1},2],[{...NEST,parts:2,eyes:'open',to:['high',.5]},3],[{...NEST,parts:3,eyes:'wide',open:1,wing:.8,puffed:2.4,tail:-6,neck:'high'},2],[{...NEST,parts:3,eyes:'shut',wing:.2,puffed:.6,sq:1,neck:'sink'},2],
      [{...BOTH,low:14,eyes:'open',neck:'cane',tail:3},1],[{...BOTH,low:3,eyes:'open',neck:'high',tail:4,bow:2},1],[{...BOTH,y:2,eyes:'side',neck:'high',tail:-3},3],[{...BOTH,sq:1,eyes:'side'},2],[{far:[10,-16,1,-10,1],eyes:'shut',wing:.3},2],[{eyes:'smile',neck:'proud',wing:.9,tail:-4},8],[{eyes:'proud',neck:'cane',to:['proud',.4],wing:.3},2],[{},3]],
    // she preens, and likes what she sees; she tries the other leg... nobody saw that
    idle:[[{},7],[{sq:1,tail:1},5],[{sq:1,eyes:'shut',tail:1},2],[{sq:1,to:['preen',.18],eyes:'proud',tail:1},1],[{to:['preen',.5],eyes:'proud',tail:1},1],[{to:['preen',.8],eyes:'shut'},1],[{neck:'preen',eyes:'shut',wing:.1},3],[{neck:'preen',eyes:'shut',wing:.14,ny:2,nx:1,tail:-2},2],[{neck:'preen',eyes:'shut',wing:.1,ny:-1},2],[{neck:'preen',eyes:'shut',wing:.14,ny:2,nx:1,tail:-2},2],[{neck:'preen',to:['admire',.6],eyes:'open',wing:.1},2],[{neck:'admire',eyes:'smile',wing:.12,tail:-2},8],[{neck:'admire',to:['preen',.6],eyes:'smile',wing:.08,tail:-2},1],[{to:['preen',.8],eyes:'proud',tail:-1},1],[{to:['preen',.55],eyes:'proud',tail:-1},1],[{to:['preen',.35],eyes:'proud'},1],[{to:['proud',.3],eyes:'proud'},3],
      [{...BOTH,eyes:'side',to:['proud',.2]},3],[{...OTHER,eyes:'proud',to:['proud',.7]},4],[{...OTHER,eyes:'side',to:['proud',.4]},1],[{...OTHER,eyes:'side',sway:1,to:['ring2',.12]},2],...[[0,-.1,.06],[-1,-.3,.12],[-2,-.5,.2],[-2,-.66,.26],[-1,-.4,.3],[0,-.1,.36],[1,.2,.4],[2,.45,.44],[1,.3,.4],[0,0,.34],[-1,-.1,.26]].map(([w,n,g],i)=>[{...OTHER,eyes:'wide',open:i>1?1:0,sway:w,to:[n<0?'ring':'ring2',Math.abs(n)],wing:g,tail:w,bow:-w},1]),[{...BOTH,sway:-1,eyes:'wide',open:1,tail:-1,bow:1,to:['ring',.06],wing:.22},1],[{...BOTH,sway:-1,eyes:'wide',to:['sink',.1],wing:.18},1],[{...BOTH,eyes:'wide',to:['sink',.2],wing:.16},1],[{...BOTH,sq:1,eyes:'wide',to:['sink',.25],wing:.16},2],[{far:[8,-14,2,-4,1],eyes:'side',sq:1,to:['sink',.2],wing:.14},1],[{far:[10,-16,1,-10,1],eyes:'side',neck:'cane',wing:.1,sq:1},4],[{eyes:'shut',neck:'cane',to:['proud',.6],flush:1},5],[{eyes:'proud',to:['proud',.3]},1]],
    // up on her toes with her neck right back; then an arabesque: over it comes, and she has you by the collar like a coat on a hook
    attack:[[{...BOTH,sq:3,eyes:'angry',neck:'sink',tail:3},3],[{eyes:'angry',neck:'high',to:['coil',.55],tilt:6,wing:.5},1],[{eyes:'angry',neck:'coil',tilt:13,wing:1,tail:-5,y:2,near:[0,-13,-1,0,1],far:[-6,-19,-13,-8,1]},8],[{eyes:'angry',neck:'coil',tilt:17,wing:1,tail:-6,y:2,near:[0,-13,-1,0,1],far:[-7,-20,-15,-9,1],bow:3},2],
      [{...UP,dx:-19,eyes:'angry',open:1,neck:'high',to:['over',.5],tilt:-6,wing:.9,y:5,near:[1,-13,3,-2,1],tail:6,bow:-4},1],[{...UP,dx:-34,eyes:'angry',open:1,neck:'over',tilt:-16,wing:1,y:1,tail:7,bow:-5},1],[{...UP,dx:-43,ny:-3,eyes:'angry',neck:'hook',tilt:-24,wing:1,tail:4,bow:-2},3],[{...UP,dx:-42,ny:-3,eyes:'proud',neck:'tug',tilt:-21,wing:.9,tail:2},2],[{...UP,dx:-43,ny:-3,eyes:'proud',neck:'hook',tilt:-23,wing:1},2],[{...UP,dx:-41,ny:-3,eyes:'proud',neck:'tug',tilt:-19,wing:.9,tail:-2},4],
      [{dx:-27,y:9,eyes:'shut',neck:'over',to:['high',.6],tilt:4,wing:1,near:[1,-15,3,-4,1],far:[8,-13,8,-3,1],tail:-4},2],[{dx:-8,y:6,eyes:'shut',neck:'high',tilt:4,wing:.9,near:[1,-15,3,-4,1],far:[8,-13,8,-3,1],tail:-5},2],[{...BOTH,sq:3,eyes:'shut',neck:'sink',wing:.8,tail:4,bow:2},2],[{near:[-4,-13,-9,0,0],far:[7,-9,10,0,0],sq:7,eyes:'shut',neck:'down',tilt:-9,wing:.9,tail:-4},6],[{...BOTH,sq:2,eyes:'proud',neck:'sink',wing:.3},2],[{eyes:'proud'},3]],
    // a candy cane rings when you hit it
    hurt:[[{...HIT,dx:7},2],[{...HIT2,dx:10},1],[{...HIT,dx:10,tilt:10},1],[{...HIT2,dx:9},2],[{dx:5,to:['ring',.5],eyes:'wide',puffed:.6,wing:.3,tilt:-3},3],[{dx:1,to:['ring2',.25],eyes:'side'},2]],
    // something cracks; the red comes off her neck in one long stripe and falls round her feet. She has never been so embarrassed
    escape:[[{...HIT,dx:7},2],[{...HIT2,dx:10},1],[{...HIT,dx:10,tilt:10},1],[{...HIT2,dx:10},2],[{...BOTH,dx:10,to:['ring',.4],eyes:'wide',puffed:.8,wing:.3},4],
      ...[52,45,38,31,24,17,10,4].map((b,i)=>[{...BOTH,dx:10,bare:b,eyes:i<3?'wide':'side',to:['ring',i%2?.2:.05],puffed:.5,wing:.2},1]),[{...BOTH,...WHITE,dx:10,neck:'cane',to:['peer',.5],eyes:'down'},2],[{...BOTH,...WHITE,dx:10,neck:'peer',eyes:'down'},7],[{...BOTH,...WHITE,dx:10,neck:'peer',to:['cane',.6],eyes:'wide',flush:1},2],
      [{...BOTH,...WHITE,dx:10,neck:'high',eyes:'wide',open:1,puffed:2.6,wing:1,tail:-7,flush:1,y:2},7],[{...BOTH,...COVER,turn:0,dx:10,sq:2,eyes:'side'},4],[{...BOTH,...COVER,dx:12,sq:1,eyes:'side'},3],[{...COVER,dx:16,tilt:-14,near:[4,-13,14,0,0],far:[-4,-16,-9,-7,1],tail:3},2],[{...COVER,dx:19,tilt:-20,near:[4,-13,17,0,0],far:[-5,-16,-12,-8,1],tail:4,eyes:'shut'},3],...run(28,150,15),[{...COVER,dx:190},6]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,SUG=[C.pink[1],C.pink[2],C.blue[2],'#ffffff'],MINT=[C.red[0],C.red[1],C.red[2],'#ffffff'];
    // tufts of spun sugar: they hang in the air, turn over, and melt
    const tuft=(t,X,Y,n,seed,sp=2)=>{if(t<0||t>26)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*6.283,v=sp*(.5+fxRand(i,seed+1)),d=v*(1-Math.exp(-t*.28))*7,X1=X+Math.cos(a)*d+Math.sin(t*.22+i)*2,Y1=Math.min(G+1,Y+Math.sin(a)*d*.7+t*t*.05),r=t<16?1.6:1;if(t>14&&fxRand(i,seed+2)<(t-14)/13)continue;const R=i%3?C.pink:C.blue;
      for(let j=-1;j<=1;j++)for(let q=-2;q<=2;q++)if((q/1.8)**2+(j/r)**2<=1.3)p(X1+q,Y1+j,R[j<0?3:q<0?2:1])}};
    // chips of candy cane, striped, that bounce and lie there
    const chips=(t,X,Y,n,seed)=>{if(t<0||t>36)return;for(let i=0;i<n;i++){const vx=(fxRand(i,seed)-.5)*4.4,vy=-1.4-fxRand(i,seed+1)*2.2,g=G+1+Math.floor(fxRand(i,seed+2)*5),t1=(-vy+Math.sqrt(vy*vy+2*.42*(g-Y)))/.42,u=Math.min(t,t1),b=Math.min(5,Math.max(0,t-t1)),X1=X+vx*u+vx*.4*b,Y1=t<t1?Y+vy*t+.21*t*t:g-Math.max(0,b*(5-b)*.5);if(t>28&&(t+i)%2)continue;const h=i%2?C.red:C.white;p(X1,Y1,h[3]);p(X1+1,Y1,h[1]);p(X1,Y1+1,h[1]);p(X1+1,Y1+1,h[0])}};
    if(mv==='arrive'){const X=x-13;
      if(k<3)for(let i=0;i<14;i++)p(X-6+(i%4)*4,G-60-[80,44,4][k]+i*-3+20,i%3?'#ffffff':C.red[2]);
      puff(p,k-3,X,G,8);ring(p,k-3,X,G+1,5,22,FX_C.snow,.25,7);bits(p,k-3,X,G-3,12,FX_C.snow,{sp:2.8,up:2.4,seed:4});
      // threads of sugar come flying round it from all sides, and are wound in
      const s=k-8;if(s>=0&&s<20)for(let n=0;n<8;n++){const t=s-n*1.35;if(t<0||t>10)continue;const u=t/10,R=n%3===1?C.blue:C.pink;for(let j=0;j<44;j++){const v=Math.min(1.1,u*1.15)-j*.0105;if(v<0||v>1)continue;const a=n*2.4+v*8.4,r=50*(1-v)**1.1+9,Y=G-15-n*.6+Math.sin(a)*r*.36-(1-v)*16,X1=X+7+Math.cos(a)*r;p(X1,Y,R[j<16?3:2]);p(X1+1,Y,R[j<16?3:2]);p(X1,Y+1,R[j<26?2:1]);if(j<26)p(X1+1,Y+1,R[1])}}
      star(p,k-24,x-28,G-32,8,SUG);tuft(k-29,x,G-22,12,5,2);puff(p,k-33,x,G,7);glint(p,k-44,x-24,G-72,3,FX_C.gold);glint(p,k-47,x+16,G-60,3,FX_C.gold);glint(p,k-50,x-6,G-80,2,FX_C.gold)}
    if(mv==='idle'){const c=k%LOOP;for(const t of[20,24])tuft(c-t,x+4,G-42,3,t,1);glint(p,c-29,x+22,G-66,3,FX_C.gold);glint(p,c-33,x+2,G-74,2,FX_C.gold);tuft(c-56,x+2,G-38,5,7,1.6);
      if(c>55&&c<65)for(const[a,b]of[[-36,-74],[-31,-79],[-24,-81]])for(let i=0;i<3;i++)p(x+a-i*(a+30)*-.1,G+b-i,'#ffffff')} // startled
    if(mv==='attack'){glint(p,k-9,x+20,G-58,3,FX_C.ice);puff(p,k-14,x+2,G,6);
      if(k>=14&&k<22){const u=k-14;for(let a=0;a<46;a++){const q=(-40-a*2.7)*R_,r=58-(a%3);if(u<2&&a>(u+1)*26||u>=2&&fxRand(a,3)<(u-1)*.18||u>4&&a<u*7)continue;const X=x-34+Math.cos(q)*r,Y=G-30+Math.sin(q)*r*.86;for(let j=0;j<5-(u>>1);j++)p(X-Math.cos(q)*j,Y-Math.sin(q)*j,Math.floor((a+j)/4)%2?C.red[j?1:2]:'#ffffff')}} // the arc of the cane, striped too
      star(p,k-16,H+46,G-40,13,MINT);bits(p,k-16,H+46,G-40,16,MINT,{sp:3.4,seed:5});tuft(k-16,x-30,G-34,7,9,1.6);
      for(const t of[19,23])for(let i=0;i<4;i++)if(k>=t&&k<t+3)p(H+58+i*3+(k-t)*2,G-54-(i%2)*4+i,'#ffffff');
      puff(p,k-14,x-20,G,5,FX_C.snow,4);puff(p,k-31,x,G,6);glint(p,k-35,x-26,G-34,2,FX_C.gold)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){tuft(k,x+2,G-34,mv==='escape'?16:11,3,2.4);chips(k,x-10,G-56,mv==='escape'?9:4,6);
      if(k<9)for(const s of[-1,1])for(let r=0;r<3;r++){const u=k-r*2;if(u<0||u>5)continue;for(let a=-24;a<=24;a+=2){const q=a*R_,R=12+u*3;p(x-12+(k<3?7:10)+s*Math.cos(q)*R,G-60+Math.sin(q)*R,u<2?'#ffffff':C.red[3])}}} // ting!
    if(mv==='escape'){const X=x-9,t0=10;star(p,k-6,x-4,G-60,8,MINT);
      if(k>=6&&k<16)for(const[a,b]of[[0,0],[1,1],[0,2],[1,3],[2,4],[1,5],[0,6],[1,7]])p(x+a,G-64+b,'#5a1030');
      // the stripe: comes down round her neck in loops, lies in a coil on the snow, and is pulled away after her
      const s=k-t0;if(s>=0){const N=4,leave=k-45;for(let n=0;n<N;n++){const at=n*1.6,fall=Math.max(0,s-at),y0=G-62+n*7,land=G+2-n*4,Y=Math.min(land,y0+fall*fall*.9),down=Y>=land,rx=down?11-n*.8:5.6+fall*.3,ry=down?3.2:2;if(leave>=0&&leave>n*3+6)continue;const half=leave>=0&&leave>n*3?(leave-n*3)/6:0;
          for(let a=0;a<360;a+=4){if(a<half*360)continue;if(!down&&a>180&&a<360&&fall<6)continue;const q=a*R_,X1=X+Math.cos(q)*rx+(down?Math.sin(n*2)*1.5:0),Y1=Y+Math.sin(q)*ry;p(X1,Y1+1,C.red[0]);p(X1,Y1,a>180?C.red[1]:C.red[2]);if(a<=180)p(X1,Y1-1,C.red[3])}}
        if(leave>=0){const head=x+20+Math.max(0,leave-3)*8.6,tail=leave>20?X+8+(leave-20)*13:X+8;for(let a=Math.round(tail);a<Math.min(202,head-6);a++){const Y=G+1+Math.sin(a*.16+leave*.4)*1.6+(head-a<26?-20*((26-head+a)/26)**2:0);p(a,Y,C.red[2]);p(a,Y-1,C.red[3]);p(a,Y+1,C.red[0])}}}
      if(k>=28&&k<36)for(let i=0;i<7;i++){const a=(-150+i*20)*R_,r=15+(k-28)*1.6;if(k>33&&i%2)continue;for(let j=0;j<4;j++)p(x-6+Math.cos(a)*(r+j),G-66+Math.sin(a)*(r+j),'#ffffff')} // eek!
      // one foot is stuck fast in melted sugar
      if(k>=36&&k<64){const u=k-46,F=x+1;for(let i=-9;i<=9;i++)for(let j=0;j<3;j++)if((i/9.5)**2+((j-1)/1.7)**2<1&&(k<56||(i+j+k)%2))p(F+i,G+1+j,C.pink[j?1:3]);
        if(u>=0&&u<7)for(let n=0;n<4;n++){const X1=F+4+u*4.6+n,Y1=G-5-u*1.6;for(let q=0;q<=20;q++){const v=q/20;if(u>4&&v>.3&&v<.75)continue;const a=F-4+n*3;p(a+(X1-a)*v,G+(Y1-G)*v+Math.sin(v*3.14)*(3+n),C.pink[n%2?3:2])}}}
      for(let i=0;i<8;i++)puff(p,k-51-i*2,x+22+i*15,G,4,FX_C.snow,i);tuft(k-50,x+22,G-30,7,14,1.6)}
  }};
  const LOOP=M.moves.idle.reduce((a,q)=>a+q[1],0),h=M.moves.hurt;M.moves.stun=[[{...h[0][0]},2],[{...HIT2,dx:6},18],...h.slice(4)];
}
