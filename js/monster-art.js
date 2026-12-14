'use strict';
// The monsters, facing left. Round parts are shaded from the upper left in four flat tones, faces are hand-typed,
// and the outline is worked out the same way as the student's character, so they belong together.
const MON_W=112,MON_H=72,MON_X=56,MON_G=66; // the box; a monster stands at x=MON_X with its feet on row MON_G
const MON_C={
  snow:['#7d9bd0','#b3cbef','#deeafb','#ffffff'],fur:['#35589c','#5f8fd6','#96c3f2','#d3ecff'],cream:['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],
  navy:['#161d3d','#24305f','#364a8a','#6079bd'],ice:['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'],twig:['#3d2622','#65402f','#8f6040','#b98656'],
  carrot:['#a8431c','#dc6f24','#f79a3c','#ffc877'],red:['#7c2430','#b93a3f','#e4604f','#ff9a78'],white:['#9aa6c6','#cfd9ea','#f3f7fd','#ffffff'],
  leaf:['#1d4a3a','#2f7a50','#54ab68','#9adf95'],coal:['#171a2c','#262b45','#454d72','#8b96bd'],
};
const pxDark=c=>'#'+[1,3,5].map((i,k)=>Math.round(parseInt(c.slice(i,i+2),16)*[.36,.3,.42][k]+[14,8,20][k]).toString(16).padStart(2,'0')).join('');
const _dark={},pxEdge=c=>_dark[c]||(_dark[c]=pxDark(c));

// a small drawing sheet
function pxSheet(W=MON_W,H=MON_H){
  const g=Array.from({length:H},()=>Array(W).fill(null));
  const S={g,W,H,
    part(px,sep){
      const own=new Map();for(const[x,y,c]of px){const X=Math.round(x),Y=Math.round(y);if(X>0&&Y>0&&X<W-1&&Y<H-1&&c)own.set(Y*W+X,c)}
      if(sep){const e=new Set();for(const k of own.keys())for(const d of[-1,1,W,-W])if(!own.has(k+d))e.add(k+d);
        for(const k of e){const y=Math.floor(k/W),x=k%W;if(g[y]&&g[y][x])g[y][x]=pxEdge(g[y][x])}}
      for(const[k,c]of own)g[Math.floor(k/W)][k%W]=c;return S},
    // round masses merged by depth: [x,y,rx,ry,ramp,z]
    blob(list,sep,paint){
      const out=[],x0=Math.min(...list.map(b=>b[0]-b[2])),x1=Math.max(...list.map(b=>b[0]+b[2])),y0=Math.min(...list.map(b=>b[1]-b[3])),y1=Math.max(...list.map(b=>b[1]+b[3]));
      for(let y=Math.floor(y0);y<=y1+1;y++)for(let x=Math.floor(x0);x<=x1+1;x++){
        let best=-1e9,hit=null,sw=0,sx=0,sy=0,sz=0;
        for(const b of list){const nx=(x-b[0])/b[2],ny=(y-b[1])/b[3],d=nx*nx+ny*ny;if(d>1)continue;const nz=Math.sqrt(1-d),z=(b[5]||0)+nz*Math.min(b[2],b[3]);const k=Math.exp(z*.55);sw+=k;sx+=nx*k;sy+=ny*k;sz+=nz*k;if(z>best){best=z;hit=b}}
        if(!hit)continue;const b=hit,nx=sx/sw,ny=sy/sw,nz=sz/sw,l=-.45*nx-.68*ny+.58*nz,t=l>.8?3:l>.3?2:l>-.12?1:0;
        out.push([x,y,paint&&paint(x,y,t,nx,ny)||b[4][t]]);
      }
      return S.part(out,sep)},
    limb(a,b,w0,w1,r,sep){
      const out=[],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy||1,w=Math.max(w0,w1);
      for(let y=Math.floor(Math.min(a[1],b[1])-w);y<=Math.max(a[1],b[1])+w;y++)for(let x=Math.floor(Math.min(a[0],b[0])-w);x<=Math.max(a[0],b[0])+w;x++){
        const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l2)),ex=x-a[0]-dx*t,ey=y-a[1]-dy*t,k=w0+(w1-w0)*t;
        if(ex*ex+ey*ey<=k*k/4)out.push([x,y,r[ex+ey<-.6?3:ex+ey>.7?1:2]])}
      return S.part(out,sep)},
    // a typed picture: keys maps letters to colours, '.' is empty
    map(rows,keys,x,y,sep){return S.part(rows.flatMap((r,j)=>[...r].flatMap((c,i)=>c==='.'?[]:[[x+i,y+j,keys[c]]])),sep)},
    // a filled shape, lit face first: ice, carrots, leaves
    shard(x,y,len,w,ang,r,sep){
      const a=ang*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),out=[],n=Math.ceil(len+w);
      for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const t=i*ux+j*uy,d=-i*uy+j*ux;if(t<0||t>len)continue;
        const half=t<len*.3?w/2*(.65+.35*t/(len*.3)):w/2*(1-(t-len*.3)/(len*.7));if(Math.abs(d)>half+.15)continue;
        out.push([x+i,y+j,r[d<-half*.25?3:d<half*.35?2:1]])}
      return S.part(out,sep)},
    // put another sheet on top, turned by a degrees about (px,py) and k times the size
    lay(o,a=0,px=W/2,py=H/2,sep,k=1){const r=-a*Math.PI/180,c=Math.cos(r)/k,s=Math.sin(r)/k,out=[];
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=Math.round(px+(x-px)*c-(y-py)*s),Y=Math.round(py+(x-px)*s+(y-py)*c),q=o.g[Y]&&o.g[Y][X];if(q)out.push([x,y,q])}
      return S.part(out,sep)},
    done(){const o=g.map(r=>r.slice());for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!g[y][x]){const n=g[y+1][x]||g[y][x-1]||g[y][x+1]||g[y-1][x];if(n)o[y][x]=pxEdge(n)}return o},
  };return S;
}

// ---- Grumpy snowball: a fat snowball with stick arms on its hips, a carrot nose and a sprig of holly
function snowball(p){
  const{y=0,sq=0,roll=0,face='grump',arms='hips',puff=0,crack=0,size=1,x=0}=p,C=MON_C,S=pxSheet(),X=MON_X+x;
  const rx=17+sq,ry=16-sq*.9,cy=MON_G-ry-y+.5,D=pxSheet();
  const arm=(sx,side,kind,T)=>{const s=[sx,cy+1];let e,h;
    if(kind==='hips'){e=[sx+side*8,cy+3];h=[sx+side*1,cy+8]}
    else if(kind==='up'){e=[sx+side*6,cy-7];h=[sx+side*8,cy-17]}
    else if(kind==='out'){e=[sx+side*6,cy];h=[sx+side*13,cy-4]}
    else if(kind==='throw'){e=[X-16,cy-2];h=[X-29,cy+1]}
    else if(kind==='back'){e=[X+20,cy-8];h=[X+25,cy-17]}
    else{e=[sx+side*5,cy+6];h=[sx+side*7,cy+12]}
    T.limb(s,e,2.4,2,C.twig,1).limb(e,h,2,1.7,C.twig,1);
    if(kind!=='hips'){const a=Math.atan2(h[1]-e[1],h[0]-e[0]);for(const d of[-.6,.6])T.limb(h,[h[0]+Math.cos(a+d)*4,h[1]+Math.sin(a+d)*4],1.5,1.2,C.twig)}
    return h};
  const[near,far]=Array.isArray(arms)?arms:[arms,arms];
  {const U=pxSheet();arm(X-rx+3,-1,near,U);S.lay(U,roll,X,cy)}
  S.blob([[X,cy,rx,ry,C.snow]],0,(px,py,t)=>{ // lumps and dents, so it reads as packed snow
    const n=(Math.round(px-X)*7+Math.round(py-cy)*13)%29;return t===2&&n===3?C.snow[1]:t===1&&n===5?C.snow[2]:null});
  holly(D,X+2,cy-ry+1);
  const fx=X-5,fy=Math.round(cy-2),k={k:C.coal[0],w:'#ffffff',m:C.coal[1],t:C.twig[1],b:C.snow[1],r:'#f2a7b0'};
  if(face==='hurt')D.map(['k..k.....k..k','.kk.......kk.','k..k.....k..k'],k,fx-5,fy-4);
  else if(face==='dizzy')D.map(['.kk......kk..','k..k....k..k.','.kk......kk..'],k,fx-5,fy-4);
  else{const lift=face==='shout'?1:0; // heavy twig brows over small coal eyes make the grump
    D.map(['tt.......tt','.tttt.tttt.','...tt.tt...'],k,fx-4,fy-8-lift);
    D.map(face==='blink'?['...........','kkk.....kkk']:['kkkk...kkkk','kwkk...kwkk','kkkk...kkkk','.kk.....kk.'],k,fx-4,fy-4)}
  D.map(['rr..............rr'],k,fx-7,fy+2);
  if(face==='shout')D.map(['.kkkkk.','kkkkkkk','kmmmmmk','.mrrrm.'],k,fx-1,fy+5);
  else D.map(face==='dizzy'||face==='hurt'?['.kk.kk.','k..k..k']:['..kkk..','.k...k.','k.....k'],k,fx-1,fy+5);
  if(puff)D.blob([[fx-5,fy+5,4,3.4,C.snow,2],[fx+11,fy+5,4,3.4,C.snow,2]],1);
  D.shard(fx+2,fy+1,17,6,186,C.carrot,1);
  if(crack)for(const[a,b,c]of[[0,-15,1],[1,-13,1],[0,-11,1],[2,-9,1],[3,-7,1],[2,-5,1],[4,-3,2],[5,-1,2],[4,1,2],[6,3,2],[7,5,2],[6,7,2],[9,-6,2],[11,-7,2],[12,-5,2]])if(c<=crack)D.part([[X+a,cy+b,C.snow[0]],[X+a+1,cy+b,'#4a67a5']]);
  arm(X+rx-5,1,far,D);
  S.lay(D,roll,X,cy);return size===1?S.done():pxSheet().lay(S,0,X,MON_G,0,size).done();
}
const holly=(S,x,y)=>S.limb([x,y+2],[x,y-2],1.6,1.6,MON_C.twig).shard(x,y-1,10,5.4,212,MON_C.leaf,1).shard(x,y-1,10,5.4,-38,MON_C.leaf,1).blob([[x-1,y-2,2,2,MON_C.red],[x+2,y-1,2,2,MON_C.red,1]],1);

// ---- Ice fox: quick and sly, with a tail that ends in ice
const FOX_HEAD=[
  '.....nn...........nn......',
  '....nnnn.........nnnn.....',
  '....n22nn.......nn22n.....',
  '...nn2p2nn.....nn2p2nn....',
  '...n22pp2n.....n2pp22n....',
  '...n2ppp22n...n22ppp2n....',
  '...n2pp22222222222pp2n....',
  '...22222233333332222221...',
  '..2222333333333333332221..',
  '..2233333333333333333221..',
  '.223333333333333333333221.',
  '.233333333333333333333321.',
  '.333344333333333443333321.',
  '.444444433333344444433332.',
  '44444444443344444444444321',
  '444444444444444444444444..',
  'kkk44444444444444444443...',
  'kkk4444444444444444443....',
  '.4444444444444444443......',
  '..44444444444444433.......',
  '....44444444443...........'];
const FOX_EYES={sly:['kkkk.....kkkk','.gkk......gkk','.gkk......gkk','..k........k.'],wide:['.kkk.....kkk.','.gkk.....gkk.','.gwk.....gwk.','.gkk.....gkk.','..k.......k..'],shut:['.............','.............','k..k.....k..k','.kk.......kk.'],hurt:['k...........k','.kk.......kk.','...k.....k...','.kk.......kk.'],sad:['...k.....k...','..kk.....kk..','.gkk.....gkk.','.gkk.....gkk.']};
function iceFox(p){
  const{y=0,x=0,crouch=0,lean=0,head=[0,0],tail=0,legs=[0,0,0,0],eyes='sly',ear=0,open=0,bare=0,tilt=0}=p,C=MON_C,S=pxSheet(),X=MON_X+x,up=y,by=MON_G-20-up+crouch;
  // tail: a chain of soft balls swinging up behind, then ice
  const pts=[];let a=(-28-tail*.35)*Math.PI/180,tx=X+12,ty=by+1;const n=bare?5:8;
  for(let i=0;i<n;i++){pts.push([tx,ty]);tx+=Math.cos(a)*3.3;ty+=Math.sin(a)*3.3;a-=(11+tail*.5)*Math.PI/180}
  const ta=a*180/Math.PI;
  if(!bare){S.shard(tx-1,ty+1,15,7,ta+6,C.ice).shard(tx-2,ty+1,11,6,ta-34,C.ice,1).shard(tx,ty+2,11,6,ta+44,C.ice,1)}
  S.blob(pts.map(([q,w],i)=>{const r=bare?3.2-i*.35:3+Math.sin((i+1)/n*2.6)*3.6;return[q,w,r,r,i>n-3&&!bare?C.cream:C.fur,i*.3]}),1);
  const leg=(hx,hy,d,far)=>{const foot=[hx+d,MON_G-1-Math.max(0,up)*(d?.75:1)],knee=[(hx+foot[0])/2+(hx>X?2.4:-.6),(hy+foot[1])/2];
    const r=far?C.navy:C.fur;S.limb([hx,hy],knee,far?5:6,4,r,1).limb(knee,foot,4,3.2,C.navy,0).limb([foot[0]-2,foot[1]],[foot[0]+.5,foot[1]],3,3,C.navy)};
  leg(X-8+lean,by+6,legs[1],1);leg(X+12,by+5,legs[3],1);
  const cx=X-9+lean,cyy=by-1-Math.abs(lean)*.2;
  S.blob([[cx,cyy,9,9.5,C.fur,1],[X+1+lean*.5,by,11,8,C.fur,.5],[X+9,by,8.5,8.6,C.fur,.5]],1,(q,w,t,nx,ny)=>w>by+3&&q<X+8?C.cream[Math.max(1,t)]:null);
  leg(X+8,by+5,legs[2]);leg(X-11+lean,by+6,legs[0]);
  // a bib of chest fur, then the head
  S.blob([[cx-5,cyy+1,6,7,C.cream,2]],0);for(const[i,j]of[[-8,7],[-5,9],[-2,8]])S.shard(cx+i,cyy+j-2,5,4,100,C.cream);
  const H=pxSheet(),hx=Math.round(cx-22+head[0]),hy=Math.round(cyy-21+head[1]);
  const k={1:C.fur[0],2:C.fur[1],3:C.fur[2],4:C.cream[3],n:C.navy[1],p:'#e79ab6',k:C.coal[0],g:'#ffd45e',w:'#ffffff',m:'#b4455e'};
  H.map(ear?['','','',FOX_HEAD[1],FOX_HEAD[3],...FOX_HEAD.slice(5)]:FOX_HEAD,k,hx,hy);
  H.map(FOX_EYES[eyes],k,hx+5,hy+10);
  H.map(open?['.mmmmm','..mmm.']:['k....k','.kkkk.'],k,hx+4,hy+17);
  S.lay(H,tilt,cx-6,cyy-4,1);return S.done();
}

// ---- Scarf thief: a small shifty penguin in a scarf far too long for it
const PENGUIN_EYES={shifty:['kkkk..kkkk','wkkw..wkkw','wkkw..wkkw'],look:['kkkk..kkkk','wwkk..wwkk','wwkk..wwkk'],wide:['wwww..wwww','wkkw..wkkw','wkkw..wkkw','wwww..wwww'],shut:['..........','kkkk..kkkk'],hurt:['k..k..k..k','.kk....kk.','k..k..k..k'],angry:['kk......kk','wkkk..kkkw','wkkw..wkkw']};
function scarfThief(p){
  const{y=0,x=0,tilt=0,sq=0,eyes='shifty',wing=0,feet=[0,0],wave=0,lift=0,scarf=1,open=0,flat=0}=p,C=MON_C,S=pxSheet(),X=MON_X+x,B=pxSheet(),rx=13+sq*.6,ry=18-sq,cy=MON_G-2-ry-y;
  const k={k:C.coal[0],w:'#ffffff',o:C.carrot[1],O:C.carrot[2],l:C.carrot[3],d:C.carrot[0],m:'#b4455e'};
  const foot=(fx,fy,T)=>T.map(['..oOOo','.OOOOOd','dOdOdOd'],k,Math.round(fx)-4,Math.round(fy)-2,1);
  const flip=(sx,side,T,far)=>{const a=(90+side*(18+wing))*Math.PI/180;T.limb([sx,cy-1],[sx+Math.cos(a)*13,cy-1+Math.sin(a)*13],6,3.4,far?C.navy:[C.navy[0],C.navy[1],C.navy[2],C.navy[3]],1)};
  if(!flat){foot(X+5+feet[1],MON_G-Math.max(0,y+(feet[1]?1:0)),S)}
  if(!flat)flip(X-rx+3,1,B,1);
  B.blob([[X,cy+2,rx,ry-2,C.navy],[X-1,cy-ry+11,rx-1.5,10.5,C.navy,1]],1,(q,w,t)=>{
    const u=(q-X+4)/(rx-3.5),v=(w-cy-5)/(ry-7);if(u*u+v*v<1)return C.white[Math.min(3,t+1)];
    const e=(q-X+7.5)/4.6,f=(q-X-.5)/4.6,h=(w-(cy-ry+12))/5;if(e*e+h*h<1||f*f+h*h<1)return C.white[Math.min(3,t+1)];return null});
  B.map(['.n','nn','n.'].map(r=>r),{n:C.navy[2]},X+1,cy-ry-1).map(['nn.','.nn'],{n:C.navy[2]},X+2,cy-ry-1); // a tuft
  const ex=X-9,ey=Math.round(cy-ry+9);B.map(PENGUIN_EYES[eyes],k,ex,ey);
  B.map(open?['..lOOo.','OOOOOOo','.mmmmm.','.ooooo.']:['..lOOo.','OOOOOOo','.ddddd.'],k,X-11,ey+4,1);
  const stripe=i=>Math.floor((i+400)/4)%2?C.white:C.red,ny=cy-ry+20;
  if(scarf){ // round the neck, then a tail that trails far behind
    const len=34,tail=[],an=(flat?-82:tilt)*Math.PI/180,py=flat?MON_G-12:MON_G-2,qx=rx-3,qy=ny-py,ax=X+qx*Math.cos(an)-qy*Math.sin(an),ay=py+qx*Math.sin(an)+qy*Math.cos(an); // tied on at the neck, however it leans
    for(let i=0;i<len;i++){const u=i/len,sag=Math.min(MON_G-3,ay+2+u*u*8+(1-lift)*u*26*(1-u*.25)+Math.sin(i/4.5-wave)*(1+u*3.4)*(.5+lift));
      const r=stripe(i);for(let j=-3;j<=2;j++)tail.push([ax+i,sag+j,r[j<-1?3:j<1?2:1]])}
    for(let j=-3;j<=2;j+=2)tail.push([ax+len,tail[tail.length-1][1]-2+j,C.red[2]],[ax+1+len,tail[tail.length-1][1]-2+j,C.red[1]]);
    S.part(tail,1);
    const ring=[];for(let i=-rx-1;i<=rx;i++){const d=Math.sqrt(Math.max(0,1-(i/(rx+1.5))**2))*3;for(let j=-3;j<=2;j++)ring.push([X+i,ny-2+d+j,stripe(i+j*.5)[j<-1?3:j<1?2:1]])}
    B.part(ring,1);B.blob([[X+rx-3,ny,4,4,C.red,3]],1)}
  flip(X+rx-6,-1,B,0);
  if(flat)foot(X+9,MON_G-4,S),foot(X+13,MON_G-2,S);
  S.lay(B,flat?-82:tilt,X,flat?MON_G-12:MON_G-2,1);
  if(!flat)foot(X-5+feet[0],MON_G-Math.max(0,y+(feet[0]?1:0)),S);
  return S.done();
}

// Moves, in the same form as the character's: [pose, how long in 1/20 s]. dx slides the whole monster.
// hit = the picture on which a blow lands.
const MONSTERS={
  snowball:{draw:snowball,moves:{
    arrive:[...[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>[{dx:88-i*8,size:.4+i*.05,roll:(11-i)*47,arms:'out',face:'shout'},1]),[{sq:3,arms:'down',face:'blink'},2],[{sq:-2,y:3,arms:'up',face:'shout'},2],[{sq:2,arms:'down'},2],[{},3]],
    idle:[[{},8],[{sq:.6},4],[{sq:1},6],[{sq:1,face:'blink'},2],[{sq:.5},3],[{},6],[{sq:-1,puff:1},4],[{sq:-1.4,puff:1,face:'blink'},5],[{sq:1.4,face:'shout',breath:1},3],[{sq:.8},4]],
    attack:[[{sq:1.5,arms:['hips','down']},3],[{dx:3,sq:-1,arms:['out','back'],ball:1,face:'shout'},7],[{dx:-5,sq:1.5,arms:['throw','hips'],face:'shout',throw:1},2],[{dx:-5,sq:2,arms:['throw','hips'],face:'shout'},5],[{dx:-2,sq:.5},3],[{sq:1,puff:1,face:'blink'},5]],
    hurt:[[{dx:5,sq:-2.5,face:'hurt',arms:'up'},2],[{dx:8,sq:-1,face:'hurt',arms:'out'},4],[{dx:4,sq:2,face:'hurt',arms:'down'},3],[{dx:1,sq:.5},2]],
    // most of its snow is knocked off, and the tiny one left rolls away in a panic
    escape:[[{dx:6,sq:-2.5,face:'hurt',arms:'up',crack:1},3],[{dx:6,sq:-1,face:'dizzy',arms:'out',crack:1},4],[{dx:6,sq:-1,face:'dizzy',arms:'down',crack:2},5],[{dx:6,sq:3,face:'dizzy',arms:'down',crack:2},2],[{dx:6,size:.55,face:'shout',arms:'up'},3],[{dx:6,size:.55,sq:2,face:'blink',arms:'down'},2],[{dx:6,y:9,size:.55,face:'shout',arms:'up'},3],[{dx:6,size:.55,sq:2,face:'shout',arms:'out'},3],...[1,2,3,4,5,6,7,8,9,10].map(i=>[{dx:6+i*8,size:.55,roll:i*52,y:i%4===2?5:0,arms:'out',face:'shout'},1]),[{dx:140},6]],
  }},
  fox:{draw:iceFox,moves:{
    arrive:[[{dx:70,y:8,legs:[-9,-6,8,6],lean:-2,tail:-14,eyes:'wide'},2],[{dx:52,y:12,legs:[-9,-7,9,7],lean:-2,tail:-16},2],[{dx:34,y:5,legs:[-7,-9,5,8],tail:-8},2],[{dx:24,crouch:3,legs:[-5,-2,-3,-5],tail:8},2],[{dx:12,y:7,legs:[-9,-6,8,6],lean:-2,tail:-14},2],[{dx:0,y:2,legs:[-7,-5,3,4],tail:-4},1],[{crouch:4,legs:[-4,-1,-2,1],tail:14,head:[0,1]},3],[{crouch:1,tail:6},2],[{},3]],
    idle:[[{},6],[{tail:5},5],[{tail:9,crouch:1},5],[{tail:6,crouch:1,eyes:'shut'},2],[{tail:0,crouch:1},5],[{tail:-5},5],[{tail:-4,ear:1},2],[{tail:-2},4],[{head:[-1,2],tail:3,tilt:-6},8],[{tail:2},3]],
    attack:[[{crouch:4,dx:3,tail:14,head:[1,2],legs:[-3,-1,2,4]},2],[{crouch:6,dx:6,tail:20,head:[2,3],legs:[-4,-1,3,6],glint:1},7],[{dx:-24,y:14,lean:-3,legs:[-11,-8,10,8],tail:-18,head:[-2,-1],open:1},2],[{dx:-58,y:7,lean:-3,legs:[-11,-9,9,10],tail:-20,head:[-3,1],open:1,bite:1},2],[{dx:-58,crouch:4,legs:[-6,-3,-3,1],tail:12,open:1},4],[{dx:-34,y:12,legs:[-5,-3,6,4],tail:10},2],[{dx:-10,y:8,legs:[-6,-4,4,2],tail:6},2],[{crouch:4,legs:[-4,-2,0,2],tail:10},3],[{crouch:1,tail:4},2]],
    hurt:[[{dx:6,crouch:2,lean:3,head:[3,-3],tilt:10,eyes:'hurt',tail:-16,legs:[-4,-2,2,5],open:1},2],[{dx:9,crouch:4,lean:2,head:[2,1],eyes:'hurt',tail:-10,ear:1,legs:[-4,-2,2,5]},4],[{dx:5,crouch:2,tail:4,ear:1},3],[{dx:1,tail:3},2]],
    escape:[[{dx:7,crouch:2,lean:3,head:[3,-3],tilt:10,eyes:'hurt',tail:-16,legs:[-4,-2,2,5],open:1},3],[{dx:9,crouch:4,eyes:'hurt',tail:-4,legs:[-4,-2,2,5]},5],[{dx:9,crouch:3,eyes:'wide',bare:1,tail:0,shatter:1},8],[{dx:9,crouch:3,eyes:'wide',bare:1,tail:0,flip:1,head:[0,0]},5],[{dx:9,crouch:4,eyes:'sad',bare:1,tail:4,ear:1},8],[{dx:18,y:5,bare:1,legs:[-9,-6,8,6],lean:-2,flip:1,eyes:'shut'},2],[{dx:38,y:9,bare:1,legs:[-9,-7,9,7],flip:1,lean:-2,eyes:'shut'},2],[{dx:60,y:3,bare:1,legs:[-5,-8,3,6],flip:1,eyes:'shut'},2],[{dx:84,y:8,bare:1,legs:[-9,-6,8,6],flip:1,eyes:'shut'},2],[{dx:120,bare:1,flip:1},6]],
  }},
  penguin:{draw:scarfThief,moves:{
    arrive:[...[0,1,2,3].map(i=>[{dx:72-i*9,tilt:i%2?7:-7,feet:i%2?[-3,0]:[0,-3],wing:14,wave:i*1.2,lift:.35,eyes:'look'},3]),[{dx:40,flip:1,eyes:'wide',scarf:1,wave:5},7],...[4,5,6,7].map(i=>[{dx:72-i*9,tilt:i%2?7:-7,feet:i%2?[-3,0]:[0,-3],y:0,wing:14,wave:i*1.2,lift:.35,eyes:i>5?'shifty':'look'},3]),[{eyes:'wide',sq:-1,wing:40,lift:.5,wave:9},5],[{sq:1},3]],
    idle:[[{wave:0},6],[{sq:.6,wave:1},5],[{sq:1,wave:2,eyes:'look'},8],[{sq:1,wave:3,eyes:'shut'},2],[{sq:.4,wave:4},6],[{wave:5,tilt:-4,feet:[0,-2],wing:8},3],[{wave:6},3],[{wave:6.3,tilt:4,feet:[-2,0],wing:8},3]],
    attack:[[{sq:2,wing:20,eyes:'angry'},3],[{dx:5,sq:3,wing:50,tilt:8,eyes:'angry',lift:.2},6],[{dx:-12,y:12,tilt:-40,wing:60,eyes:'angry',lift:.9,open:1,wave:2},2],[{dx:-36,flat:1,eyes:'angry',lift:1,wave:3,open:1,wing:20,trail:1},1],[{dx:-62,flat:1,eyes:'angry',lift:1,wave:4,open:1,wing:20,trail:1,bite:1},2],[{dx:-54,y:8,tilt:20,eyes:'wide',wing:60,lift:.7,wave:5},2],[{dx:-38,tilt:6,feet:[2,0],wing:20,lift:.3,wave:6,eyes:'look'},3],[{dx:-24,tilt:-6,feet:[0,2],wing:20,lift:.3,wave:7,eyes:'look'},3],[{dx:-11,tilt:6,feet:[2,0],wing:20,lift:.2,wave:8,eyes:'look'},3],[{sq:1,wave:9},2]],
    hurt:[[{dx:6,tilt:16,wing:60,eyes:'hurt',open:1,lift:.8,wave:1,feet:[-3,0]},2],[{dx:9,tilt:10,wing:50,eyes:'hurt',lift:.5,wave:2},4],[{dx:5,tilt:-5,wing:20,eyes:'wide',lift:.2,wave:3},3],[{dx:1,sq:1,wave:4},2]],
    escape:[[{dx:7,tilt:16,wing:60,eyes:'hurt',open:1,lift:.8,wave:1},3],[{dx:9,tilt:-6,wing:60,eyes:'hurt',open:1,scarf:0,drop:1},4],[{dx:9,wing:50,eyes:'wide',open:1,scarf:0,sq:-1},7],[{dx:9,wing:8,eyes:'look',scarf:0,sq:1},6],[{dx:16,flip:1,tilt:8,feet:[-3,0],wing:40,eyes:'look',scarf:0,y:1},2],[{dx:30,flip:1,tilt:-8,feet:[0,-3],wing:40,eyes:'look',scarf:0},2],[{dx:44,flip:1,tilt:8,feet:[-3,0],wing:40,eyes:'look',scarf:0,y:1},2],[{dx:60,flip:1,tilt:-8,feet:[0,-3],wing:40,eyes:'look',scarf:0},2],[{dx:78,flip:1,tilt:8,feet:[-3,0],wing:40,eyes:'look',scarf:0,y:1},2],[{dx:120,scarf:0},6]],
  }},
};
// frozen in place by the heavy strike: the hurt pose, held
for(const m of Object.values(MONSTERS)){const h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
if(typeof module!=='undefined')module.exports={MONSTERS,MON_W,MON_H,MON_X,MON_G,MON_C,pxSheet,pxEdge,snowball,iceFox,scarfThief};
