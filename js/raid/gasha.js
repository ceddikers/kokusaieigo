'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'),require('../raid-stage.js'));
// ---- The giant skeleton of the snowfield: nobody remembers whose bones it was made from, only that it is lonely. It crouches on
// its hands in the old battlefield, its back a ridge beam and its ribs the rafters, with sky and falling snow between them.
// A blue foxfire burns where its heart was (the weak point). Travellers have sheltered in its ribs and left their lanterns
// there, somebody tied a festival banner round its neck, and sparrows live in its right eye. It moves its head slowly, for them.
{
  const BONE=['#4a3f6b','#9a90ac','#ddd4c8','#fffaea'],FAR=['#262650','#454a7e','#6f78a8','#98a4c8'],DARK=['#120f2a','#1d1940','#2c2758'],FIRE=['#1f3fb0','#2f8cf0','#86e0ff','#f4ffff'],
    LAMP=['#a83020','#f0702c','#ffb84a','#fff2b8'],CLOTH=['#5c1a34','#a02f42','#d8584e','#f59a7a'],ROPE=['#6a4a3a','#a8804e','#d8b878','#f6e2ae'],SNOWY=['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],TWIG=['#3a2430','#6b4436','#9a6a46','#c99a66'];
  const G=150,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),HX=243,HY=94;
  // ---- quick drawing sheets. They draw exactly what the shared pxSheet draws, but keep their pixels in one flat list that is used again
  // for the next picture, write straight into it, and only ever look at the box they have drawn in (a phone draws these while it plays)
  const SW=RAID_W,SH=RAID_H,SN=SW*SH,stamp=new Int32Array(SN),cells=new Int32Array(SN),tint=new Array(SN).fill(null),POOL=[];let gen=0,cnt=0,used=0;
  const dot=(x,y,c)=>{if(!c)return;x=Math.round(x);y=Math.round(y);if(x>0&&y>0&&x<SW-1&&y<SH-1){const k=y*SW+x;if(stamp[k]!==gen){stamp[k]=gen;cells[cnt++]=k}tint[k]=c}};
  class Sheet{
    constructor(){this.a=new Array(SN).fill(null);this.x0=SW;this.x1=-1;this.y0=SH;this.y1=-1}
    clear(){if(this.y1>=0)this.a.fill(null,this.y0*SW,(this.y1+1)*SW);this.x0=SW;this.x1=-1;this.y0=SH;this.y1=-1;return this}
    open(){gen+=2;cnt=0;return this}
    close(sep){const a=this.a,n=cnt;if(sep)for(let i=0;i<n;i++){const k=cells[i];for(let d=0;d<4;d++){const e=d===0?k-1:d===1?k+1:d===2?k-SW:k+SW;if(stamp[e]<gen){stamp[e]=gen+1;if(a[e])a[e]=pxEdge(a[e])}}}
      let x0=this.x0,x1=this.x1,y0=this.y0,y1=this.y1;for(let i=0;i<n;i++){const k=cells[i],y=(k/SW)|0,x=k-y*SW;a[k]=tint[k];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}this.x0=x0;this.x1=x1;this.y0=y0;this.y1=y1;return this}
    at(x,y){return x>=0&&y>=0&&x<SW&&y<SH?this.a[y*SW+x]:null}
    part(px,sep){this.open();for(let i=0;i<px.length;i++){const q=px[i];dot(q[0],q[1],q[2])}return this.close(sep)}
    blob(L,sep,paint){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const b of L){x0=Math.min(x0,b[0]-b[2]);x1=Math.max(x1,b[0]+b[2]);y0=Math.min(y0,b[1]-b[3]);y1=Math.max(y1,b[1]+b[3])}this.open();const m=L.length;
      for(let y=Math.floor(y0);y<=y1+1;y++)for(let x=Math.floor(x0);x<=x1+1;x++){let best=-1e9,hit=null,sw=0,sx=0,sy=0,sz=0;
        for(let i=0;i<m;i++){const b=L[i],nx=(x-b[0])/b[2],ny=(y-b[1])/b[3],d=nx*nx+ny*ny;if(d>1)continue;const nz=Math.sqrt(1-d),z=(b[5]||0)+nz*Math.min(b[2],b[3]),k=Math.exp(z*.55);sw+=k;sx+=nx*k;sy+=ny*k;sz+=nz*k;if(z>best){best=z;hit=b}}
        if(!hit)continue;const nx=sx/sw,ny=sy/sw,l=-.45*nx-.68*ny+.58*(sz/sw),t=l>.8?3:l>.3?2:l>-.12?1:0;dot(x,y,paint&&paint(x,y,t,nx,ny)||hit[4][t])}
      return this.close(sep)}
    limb(a,b,w0,w1,r,sep){const dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy||1,w=Math.max(w0,w1);this.open();
      for(let y=Math.floor(Math.min(a[1],b[1])-w);y<=Math.max(a[1],b[1])+w;y++)for(let x=Math.floor(Math.min(a[0],b[0])-w);x<=Math.max(a[0],b[0])+w;x++){const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l2)),ex=x-a[0]-dx*t,ey=y-a[1]-dy*t,k=w0+(w1-w0)*t;if(ex*ex+ey*ey<=k*k/4)dot(x,y,r[ex+ey<-.6?3:ex+ey>.7?1:2])}
      return this.close(sep)}
    map(rows,keys,x,y,sep){this.open();for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){const c=rows[j][i];if(c!=='.')dot(x+i,y+j,keys[c])}return this.close(sep)}
    shard(x,y,len,w,ang,r,sep){const a=ang*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),n=Math.ceil(len+w);this.open();
      for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const t=i*ux+j*uy;if(t<0||t>len)continue;const d=-i*uy+j*ux,half=t<len*.3?w/2*(.65+.35*t/(len*.3)):w/2*(1-(t-len*.3)/(len*.7));if(Math.abs(d)>half+.15)continue;dot(x+i,y+j,r[d<-half*.25?3:d<half*.35?2:1])}
      return this.close(sep)}
    lay(o,a=0,px=SW/2,py=SH/2,sep,k=1){const r=-a*Math.PI/180,c=Math.cos(r)/k,s=Math.sin(r)/k,q=c*c+s*s;let x0=SW,x1=0,y0=SH,y1=0;if(o.y1<0)return this;
      for(const X of[o.x0-1,o.x1+1])for(const Y of[o.y0-1,o.y1+1]){const x=px+((X-px)*c+(Y-py)*s)/q,y=py+((Y-py)*c-(X-px)*s)/q;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
      x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(SW-1,Math.ceil(x1));y1=Math.min(SH-1,Math.ceil(y1));this.open();
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const X=Math.round(px+(x-px)*c-(y-py)*s),Y=Math.round(py+(x-px)*s+(y-py)*c);if(X>=0&&Y>=0&&X<SW&&Y<SH)dot(x,y,o.a[Y*SW+X])}
      return this.close(sep)}
    // the finished picture as rows, with its dark outline
    done(){const a=this.a,o=[];for(let y=0;y<SH;y++)o.push(a.slice(y*SW,y*SW+SW));
      for(let y=Math.max(1,this.y0-1);y<=Math.min(SH-2,this.y1+1);y++)for(let x=Math.max(1,this.x0-1),k=y*SW+x;x<=Math.min(SW-2,this.x1+1);x++,k++)if(!a[k]){const n=a[k+SW]||a[k-1]||a[k+1]||a[k-SW];if(n)o[y][x]=pxEdge(n)}return o}
  }
  const sheet=()=>{const S=POOL[used]||(POOL[used]=new Sheet());used++;return S.clear()};
  // a smooth curve through some points
  function smooth(P,step=1){const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/step));
    for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);return o}
  // a bent bone or a strip along a curve; W(u) is its width
  // (the giant hand is drawn on a taller sheet of the shared kind, which takes a list)
  function curve(S,pts,W,R,sep=1,mark){const L=smooth(pts,.7),n=L.length,o=S.open?null:[],put=o?(x,y,c)=>o.push([x,y,c]):dot;if(!o)S.open();for(let i=0;i<n;i++){const a=L[Math.max(0,i-3)],b=L[Math.min(n-1,i+3)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,u=i/(n-1),w=W(u)/2;
      for(let m=-w;m<=w;m+=.45){const v=(nx*m*-.55+ny*m*-.8)/w,t=v>.5?3:v>-.2?2:v>-.68?1:0;put(L[i][0]+nx*m,L[i][1]+ny*m,mark&&mark(u,m/w,t,i)||R[t])}}if(o)S.part(o,sep);else S.close(sep);return L}
  // a long bone with a knuckle at each end
  function bone(S,a,b,w,R,k0=1.5,k1=1.5){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
    S.blob([[a[0]+nx*w*.42,a[1]+ny*w*.42,w*k0*.5,w*k0*.46,R],[a[0]-nx*w*.42,a[1]-ny*w*.42,w*k0*.5,w*k0*.46,R]],1);
    curve(S,[a,[(a[0]+b[0])/2+nx*w*.12,(a[1]+b[1])/2+ny*w*.12],b],u=>w*(1-.3*sin(Math.min(1,Math.max(0,u*1.2-.1))*Math.PI)),R,1);
    S.blob([[b[0]+nx*w*.42,b[1]+ny*w*.42,w*k1*.5,w*k1*.46,R],[b[0]-nx*w*.42,b[1]-ny*w*.42,w*k1*.5,w*k1*.46,R]],1)}
  // a finger: three little bones, the last a blunt point
  function finger(S,P,w,R){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],q=w*(1-i*.13);if(i===P.length-2)S.shard(a[0],a[1],Math.hypot(b[0]-a[0],b[1]-a[1])+2,q*1.15,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI,R,1);else S.limb(a,b,q*.82,q*.78,R,1);S.blob([[a[0],a[1],q*.66,q*.62,R]],1)}}

  // the skull on a sheet of its own, its middle at (90,80). jaw: how far open; look: where the light in its eye is
  function skull(q){
    const S=sheet(),X=90,Y=80,{jaw,look,bird,lid,hot}=q,R=BONE;
    // the jaw hangs from under the ear
    const J=sheet();curve(J,[[X+25,Y+14],[X+24,Y+28],[X+12,Y+40],[X-6,Y+45],[X-20,Y+41]],u=>u<.3?10:13-u*3,R,0);
    J.blob([[X-12,Y+43,11,6,R]],0);for(let i=0;i<7;i++)J.map(i%3===1?['aab','aab','abb']:['.aa.'.slice(0,3),'aab','aab','abb'],{a:R[3],b:R[2]},X-23+i*5,Y+33-(i<2?0:i>4?2:1)+(i%3===1?1:0),1);
    if(jaw>1)S.blob([[X-3,Y+30,17,6+jaw*.5,[DARK[0],DARK[0],DARK[1],DARK[1]]]],0);
    if(jaw>6)S.blob([[X-6,Y+32+jaw*.2,9,3+jaw*.3,[FIRE[0],FIRE[1],FIRE[2],FIRE[3]]]],0);
    {const J2=sheet().lay(J,-jaw*.62,X+25,Y+14),d=Math.round(jaw*.5),e=jaw>3?1:0;S.open();for(let y=J2.y0;y<=J2.y1;y++)for(let x=J2.x0;x<=J2.x1;x++)dot(x+e,y+d,J2.a[y*SW+x]);S.close(1)}
    // the vault of the head, brow, cheeks and the block that holds the teeth
    S.blob([[X+7,Y-14,31,25,R,0],[X-6,Y-6,27,18,R,1],[X-21,Y+16,8,7,R,4],[X+15,Y+15,12,7,R,3],[X-9,Y+22,16,9,R,4],[X-6,Y+1,25,6,R,5]],1,(x,y,t)=>{
      if(((x-X-29)/9)**2+((y-Y-3)/12)**2<1)return R[Math.max(0,t-1)];return null});
    // eye holes, a little sad: their outer corners hang down
    const hole=(x,y,rx,ry,s)=>{const o=[];for(let j=-ry;j<=ry+2;j++)for(let i=-rx;i<=rx;i++){const yy=j-i*s*.4,d=(i/rx)**2+(yy/ry)**2;if(d<=1)o.push([x+i,y+j,d>.72&&yy>0?DARK[2]:yy<-ry*.35?DARK[0]:DARK[1]])}S.part(o,1);const r=[];for(let i=-rx+1;i<=rx-1;i++){const yy=ry*Math.sqrt(1-(i/rx)**2)+i*s*.4+1;r.push([x+i,y+yy,R[3]])}S.part(r,0)};
    hole(X-20,Y+7,8,10,-1);hole(X+7,Y+7,11,11,1);
    for(const[a,b,c,d]of[[-27,3,-14,-4],[-4,-5,17,4]])S.limb([X+a,Y+b],[X+c,Y+d],4,4.6,R,0);S.part(Array.from({length:13},(_,i)=>[X-27+i,Y+5-Math.round(i*.52),R[1]]),0).part(Array.from({length:21},(_,i)=>[X-3+i,Y-3+Math.round(i*.44),R[1]]),0);
    // the nose: an upside-down heart
    S.map(['...k....','..kkk...','..kkkk..','.kkkkkk.','.kkkdkkk','kkkd.kkk','.kk...k.'],{k:DARK[0],d:DARK[2]},X-13,Y+15,0);
    // the light that is all it has for an eye
    if(lid<1){const ex=X-20+look[0],ey=Y+7+look[1],r=hot?5.4:4,o=[];for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.abs(i)*.85+Math.abs(j)*.85+Math.hypot(i,j)*.3;if(d>r+1.6||Math.abs(j)>6*(1-lid))continue;if(((X-20-ex-i)/7)**2+((Y+7-ey-j)/9)**2>1)continue;o.push([ex+i,ey+j,d<r*.4?FIRE[3]:d<r*.75?FIRE[2]:d<r?FIRE[1]:FIRE[0]])}S.part(o,0)}
    else S.part([-4,-3,-2,-1,0,1,2,3,4].flatMap(i=>[[X-20+i,Y+9+Math.round(1.5-i*i*.1),FIRE[1]]]),0);
    // the nest in the other, and who lives there
    {const nx=X+7,ny=Y+16;const T=sheet();if(bird>0){const b=(x,y,f)=>T.map(f?['..mmm..','.mmmmm.','.wkmmkw','.wwoow.','ddwwwdd','ddwwwdd','.dwwwd.']:['..mmm..','.mmmmm.','wkwmmm.','oowwmm.','.wwwmdd','.wwwddd','..wwdd.'],{m:'#8a4a32',w:'#fff4e2',k:'#20122a',o:'#e8a83c',d:'#6a3a34'},x,y,1);b(nx-8,ny-6-Math.min(4,bird*4),0);if(bird>.4)b(nx+1,ny-7-(bird>1?3:1),1)}
      S.open();for(let y=T.y0;y<=T.y1;y++)for(let x=T.x0;x<=T.x1;x++)dot(x,y,T.a[y*SW+x]);S.close(0);
      for(const[a,b,c,d]of[[-9,2,10,3],[-10,4,9,4],[-7,5,7,5],[-9,3,3,5],[-2,5,10,2],[-12,3,-7,1],[8,3,13,0]])S.limb([nx+a,ny+b],[nx+c,ny+d],2,1.6,TWIG,0)}
    // teeth
    for(let i=0;i<7;i++){const x=X-24+i*5,h=[5,6,6,6,6,5,4][i],o=[];for(let j=0;j<h;j++)for(let k=0;k<4;k++)if(!((k===0||k===3)&&j===h-1))o.push([x+k,Y+28+j-(i>4?i-4:0)*.8+(i===0?0:0),k<2?R[3]:j===h-1?R[1]:R[2]]);S.part(o,1)}
    // cracks, and snow on its head
    for(const[a,b]of[[14,-34],[13,-32],[15,-30],[14,-28],[16,-26],[18,-25],[17,-23],[13,-27],[11,-26],[19,-22]])S.part([[X+a,Y+b,R[0]],[X+a+1,Y+b,R[1]]],0);
    {const o=[];for(let x=-19;x<=31;x++){const e=1-((x-7)/31)**2;if(e<0)continue;const top=Y-14-25*Math.sqrt(e),h=2.5+sin(x*.5)*1+sin(x*.19+1)*1.6+(Math.abs(x-7)<16?1.4:0);for(let j=-2;j<h;j++)o.push([X+x,top+j,j<h-1.6?SNOWY[3]:SNOWY[1]])}S.part(o,0)}
    return S}
  const put=(S,o,ang,ox,oy,x,y,sep=1)=>{const r=-ang*Math.PI/180,c=cos(r),s=sin(r);S.open();for(let j=-64;j<=64;j++)for(let i=-60;i<=60;i++){const u=i*c-j*s,v=i*s+j*c,Y=Math.round(oy+v),X=Math.round(ox+u),q=o.at(X,Y);if(q)dot(x+i,y+j,q)}S.close(sep)};

  // its back: from the neck over the top and down into the snow. b: breath, dx: shift of the top
  const back=q=>[[190+q.dx,63+q.dy],[214+q.dx,43+q.dy-q.b],[246+q.dx*.9,35+q.dy-q.b*1.6],[277+q.dx*.6,49+q.dy-q.b],[297+q.dx*.3,83+q.dy*.7],[306,122+q.dy*.3],[308,160]];
  // ribs: [how far along the back, near rib's tip, far rib's tip]
  const RIBS=[[.17,[205,103],[190,92]],[.27,[219,117],[203,104]],[.37,[235,125],[218,113]],[.47,[252,129],[234,118]],[.565,[268,131],[251,121]],[.65,[284,133],[269,124]],[.735,[298,137],[287,128]]];
  function lantern(S,x,y,sw,lit,k){const a=sw*.05,X=x+sin(a)*8,Y=y+8;S.part([0,1,2,3].map(i=>[x+sin(a)*i*1.4,y+i,TWIG[0]]),0);const R=lit?LAMP:['#3a2a48','#5a4460','#7a6478','#a89098'],o=[];
    for(let j=0;j<10;j++)for(let i=-5;i<=5;i++){const w=j<1||j>8?2.4:j<2||j>7?4:5.2;if(Math.abs(i)>w)continue;o.push([X+i+sin(a)*(j-4)*.7,Y-4+j,j<1||j>8?TWIG[0]:j%2===0&&Math.abs(i)>1?R[1]:lit?(Math.abs(i)<1.6&&j>2&&j<8?R[3]:i<3?R[2]:R[1]):i<0?R[2]:R[1]])}S.part(o,1);S.part([[X,Y+6,CLOTH[1]],[X,Y+7,CLOTH[2]]],0)}

  // the sign for "festival" on the banner
  const MATSURI=['..#....#...','.####.####.','#..#.#...#.','.##.#.#.#..','.#.#...#...','#..#####.#.','..........#','.#########.','.....#.....','..#..#..#..','.#..##...#.'];
  const REST={hrise:null,dx:0,dy:0,b:0,rise:1,head:[151,59],tilt:0,jaw:0,look:[-1,1],lid:0,hot:0,bird:.5,sway:0,wind:0,lamps:7,farE:[113,74],farW:[118,122],farHand:0,elbow:[193,111],wrist:[230,143],drum:[0,0,0,0],palm:0,snow:1,rib:0,glow:1};
  // what of each picture hides the effects that pass behind it, one bit a pixel. draw() leaves it here; where a worker drew the picture this
  // page has none, so it is made when the effects first ask. mask(pose) gives it, mask(pose,bits) puts in one that was made elsewhere
  const VEIL=new WeakMap(),hides=(p,has)=>{const m=new Uint8Array(RAID_W*RAID_H>>3);for(let y=0;y<RAID_H;y++)for(let x=0;x<RAID_W;x++)if(has(x,y)){const k=y*RAID_W+x;m[k>>3]|=1<<(k&7)}VEIL.set(p,m)};
  function veil(p,bits){if(bits)VEIL.set(p,bits);else if(!VEIL.has(p)){draw(p);if(!VEIL.has(p))VEIL.set(p,new Uint8Array(RAID_W*RAID_H>>3))}return VEIL.get(p)}
  const hidden=(m,x,y)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=RAID_W||y>=RAID_H)return false;const k=y*RAID_W+x;return(m[k>>3]>>(k&7)&1)===1};
  function draw(p){
    used=0;const q={...REST,...p};if(q.rise<=0&&(q.hrise==null||q.hrise<=-1))return sheet().done();
    const S=sheet(),N=sheet(),dn=Math.round((1-q.rise)*150),under=y=>y+dn>G+2,B=back(q),L=smooth(B,1),at=u=>L[Math.min(L.length-1,Math.round(u*(L.length-1)))],[hx,hy]=q.head;
    // --- the far side: shoulder, arm, ribs, all in shadow
    const fs=[176+q.dx,60+q.dy];
    RIBS.forEach(([u,,t],i)=>{const a=at(u);if(under(a[1]-6))return;const o=q.b*1.5+q.rib*(i%2?3:-3);curve(S,[[a[0],a[1]],[a[0]-14-o-i*.5,(a[1]*.62+t[1]*.38)],[t[0]-6-o,(a[1]*.2+t[1]*.8)],[t[0]+6,t[1]+q.dy*.5]],w=>(6.4-w*2.4)*(w>.965?Math.sqrt(Math.max(.05,1-((w-.965)/.035)**2)):1),FAR,1)});
    if(!under(Math.min(fs[1],q.farE[1],q.farW[1])-12))bone(S,fs,q.farE,10,FAR,1.4,1.7);
    if(!under(Math.min(q.farE[1],q.farW[1])-10)){const[e,w]=[q.farE,q.farW],dx=w[0]-e[0],dy=w[1]-e[1],l=Math.hypot(dx,dy)||1,n=[-dy/l,dx/l];bone(S,[e[0]+n[0]*3.6,e[1]+n[1]*3.6],[w[0]+n[0]*2.6,w[1]+n[1]*2.6],7,FAR,1.2,1.3);bone(S,[e[0]-n[0]*3.8,e[1]-n[1]*3.8],[w[0]-n[0]*2.8,w[1]-n[1]*2.8],6,FAR,1.2,1.2);
      if(q.farHand){const u=[dx/l,dy/l],P=(a,b)=>[w[0]+u[0]*a+n[0]*b,w[1]+u[1]*a+n[1]*b];for(const[b,s]of[[-9,1.7],[-3,1.2],[3,1.2],[9,1.7]])finger(S,[P(6,b*.5),P(18,b),P(29,b*s*.9),P(38,b*s*.8)],6,FAR);finger(S,[P(4,10),P(10,18),P(20,21)],6,FAR);S.blob([[P(3,-3)[0],P(3,-3)[1],7,6,FAR],[P(3,4)[0],P(3,4)[1],7,6,FAR]],1)}}
    // --- the back: a row of vertebrae like a ridge of roof tiles, each with its cap of snow
    for(let i=0;i<19;i++){const u=.035+i*.052,a=at(u),b=at(Math.min(1,u+.02)),c=at(Math.max(0,u-.02)),an=Math.atan2(b[1]-c[1],b[0]-c[0]),nx=sin(an),ny=-cos(an);if(a[1]>G+6||under(a[1]-20))continue;
      N.shard(a[0]+nx*3,a[1]+ny*3,13-Math.abs(i-8)*.35,8,(Math.atan2(ny,nx)+.42)*180/Math.PI,BONE,1);N.blob([[a[0],a[1],5.6,5.2,BONE]],1);if(q.snow>.3&&i>2&&i<14)N.part([0,1,2,3,4,5].map(j=>[a[0]+nx*(5+j*1.1)-1+j*.2,a[1]+ny*(5+j*1.1)-3+j*.5,SNOWY[3]]),0)}
    // shoulder blade
    const sh=[210+q.dx,60+q.dy];if(!under(sh[1]-21))pxPoly(N,[[sh[0]-5,sh[1]-7],[sh[0]+20,sh[1]-19],[sh[0]+31,sh[1]-9],[sh[0]+24,sh[1]+6],[sh[0]+8,sh[1]+13]],(x,y)=>{const v=(x-sh[0]-11)*.045+(y-sh[1]+4)*.075;return BONE[v<-.75?3:v<.55?2:1]},1);
    if(!under(sh[1]-14))curve(N,[[sh[0]-2,sh[1]-3],[sh[0]+12,sh[1]-9],[sh[0]+28,sh[1]-11]],()=>3.4,[BONE[1],BONE[2],BONE[3],BONE[3]],1);
    // --- the near ribs, curving down like rafters
    RIBS.forEach(([u,t],i)=>{const a=at(u);if(i===0||under(a[1]-6))return;const o=q.b*1.5+q.rib*(i%2?-3:3);curve(N,[[a[0],a[1]],[a[0]+4+o,a[1]*.72+t[1]*.28],[t[0]+9+o+i*.8,a[1]*.25+t[1]*.75],[t[0]-6,t[1]+q.dy*.5+3]],w=>(8-w*2.6)*(w>.965?Math.sqrt(Math.max(.05,1-((w-.965)/.035)**2)):1),BONE,1);
      if(q.snow>.5&&i>1&&i<5)N.part(Array.from({length:7},(_,j)=>[a[0]+1+j*.7+o,a[1]+8+j*1.6,SNOWY[3]]),0)});
    // the lanterns that people have left there
    const HANG=[[212,99,1],[227,108,2],[246,112,3],[262,106,4],[277,111,5],[292,108,6],[236,57,0]];HANG.forEach(([x,y],i)=>under(y-4)||lantern(i===6?S:N,x+q.dx*.3,y+q.dy*.6+q.b*.5,sin(q.sway+i*1.3)*7+q.wind*-14,i<q.lamps));
    // --- the banner round its neck and the rope that holds it, blowing back over its shoulders
    const nk=[191+q.dx,66+q.dy],w0=q.sway*2;
    const FL=[[nk[0]+4,nk[1]-10],[nk[0]+20,nk[1]-34+sin(w0)*2],[nk[0]+44-q.wind*8,nk[1]-46+sin(w0-1)*3-q.wind*4],[nk[0]+70-q.wind*14,nk[1]-43+sin(w0-2)*5+q.wind*2],[nk[0]+97-q.wind*24,nk[1]-50+sin(w0-3)*6+q.wind*10]];
    if(!under(nk[1]-66)){const FC=curve(N,FL,u=>19+u*2,CLOTH,1,(u,m,t,i)=>{if(u>.74&&(Math.abs(m)>1-(u-.74)*1.7*fxRand(Math.floor(i/9)+(m>0?40:0),3)*1.6||((i*.7+m*11)%19<3.5&&u>.86)||u>.985-fxRand(Math.floor((m+1)*4),5)*.13))return'#0';if((u-.68)**2*900+(m-.35)**2*14<.7)return'#0';
      const f=sin(u*25-w0+m*.7);let c=f>.72?3:f>-.35?2:1;if(m>.8||m<-.92)c=Math.max(0,c-1);if(Math.abs(Math.abs(m)-.72)<.07&&u>.1&&u<.9)return c>1?'#f6e6d0':'#c9a8a0';return CLOTH[c]});
    {const C=FC[Math.round(FC.length*.43)],o=[];for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++)if(i*i+j*j<70)o.push([C[0]+i,C[1]+j,i-j<-7?'#ffffff':i+j>7?'#cbb4bc':'#f6e6d8']);N.part(o,0);N.map(MATSURI,{'#':CLOTH[0]},Math.round(C[0])-5,Math.round(C[1])-5,0)}
    for(let k=N.y0*SW;k<Math.min(SN,90*SW);k++)if(N.a[k]==='#0')N.a[k]=null}
    // --- the near arm it leans on
    const as=[204+q.dx,64+q.dy];if(!under(as[1]-12))bone(N,as,q.elbow,12,BONE,1.5,1.6);
    // the rope hangs round its neck like a collar
    if(!under(nk[1]-28)){const e=sin(w0)*1.5;curve(N,[[nk[0]-8,nk[1]-22],[nk[0]+12,nk[1]-8],[nk[0]+14+e*.4,nk[1]+14],[nk[0]-2+e,nk[1]+31],[nk[0]-22,nk[1]+36]],()=>9,ROPE,1,(u,m,t,i)=>(i*.7+m*4+400)%7<1.6?ROPE[0]:null);
      for(const[a,b]of[[10,25],[-3,32]]){const x=nk[0]+a+e,y=nk[1]+b;N.limb([x,y],[x+e,y+8],5,5.6,ROPE,1);for(let i=-2;i<=2;i++)N.limb([x+e+i,y+8],[x+e*2+i*1.9,y+18],1.9,1.4,ROPE,0)}}
    // --- the head
    if(!under(hy+q.dy-50))put(N,skull(q),q.tilt,90,80,hx+q.dx,hy+q.dy);
    // all of that comes out of the snow at one line; the near hand further forward
    const H=sheet(),dh=q.hrise==null?dn:Math.round((1-q.hrise)*60);
    {const[e,w]=[q.elbow,q.wrist],dx=w[0]-e[0],dy=w[1]-e[1],l=Math.hypot(dx,dy)||1,n=[-dy/l,dx/l];bone(H,[e[0]-n[0]*4,e[1]-n[1]*4],[w[0]-n[0]*3,w[1]-n[1]*3],7.5,BONE,1.2,1.2);bone(H,[e[0]+n[0]*4,e[1]+n[1]*4],[w[0]+n[0]*3.4,w[1]+n[1]*3.4],8.5,BONE,1.3,1.3);
      const F=[[-26,17],[-13,24],[2,26],[17,22]],[wx,wy]=w;finger(H,[[wx+7,wy-1],[wx+17,wy+1],[wx+25,wy+9]],8,BONE);
      F.forEach(([a,b],i)=>{const up=q.drum[i],k=[wx+a*.45+(i-1.5)*1.5,wy+3-Math.abs(i-1.2)*.4],m=[wx+a*.86,wy+b*.3-up*.7],t=[wx+a*(q.palm?1.25:1),wy+b-up];finger(H,[k,m,[(m[0]+t[0])/2+a*.09,(m[1]+t[1])/2-3],t],8,BONE)});
      H.blob([[wx-7,wy+2,7,6,BONE],[wx+2,wy+4,7.5,6,BONE,1],[wx+8,wy,6,5.4,BONE]],1)}
    const O=sheet(),put2=(A,clip,d)=>{O.open();for(let y=Math.max(A.y0,1-d);y<=A.y1&&y+d<clip;y++)for(let x=A.x0;x<=A.x1;x++)dot(x,y+d,A.a[y*SW+x]);O.close(0)};
    if(q.glow>0){const BL={[BONE[0]]:'#2c4aa8',[BONE[1]]:'#6fa4ec',[BONE[2]]:'#c4e2f6',[FAR[0]]:'#233f98',[FAR[1]]:'#3a6cc8',[FAR[2]]:'#6fb0f0',[FAR[3]]:'#c0ecff'};for(const A of[S,N])for(let y=HY-52;y<HY+50;y++)for(let x=HX-50;x<HX+50;x++){const c=A.a[y*SW+x],n=c&&BL[c];if(!n)continue;const d=Math.hypot(x-HX,(y-HY)*.95)/q.glow;if(d<30||d<44&&c!==BONE[2]&&c!==FAR[2]||d<48&&(x+y)%2&&c!==BONE[2])A.a[y*SW+x]=n}}
    put2(S,G+1,dn);put2(N,G+1,dn);put2(H,q.rise<1||dh?G+14:RAID_H,dh);
    const mk=new Uint8Array(SN);for(const[A,d]of[[N,dn],[H,dh]])for(let y=Math.max(A.y0,-d);y<=A.y1&&y+d<SH;y++)for(let x=A.x0;x<=A.x1;x++)if(A.a[y*SW+x])mk[(y+d)*SW+x]=1;hides(p,(x,y)=>mk[y*SW+x]);
    // the drift it sits in
    {const o=[];for(let x=196;x<319;x++){const e=Math.min(1,(x-196)/30),t=G+2-Math.round((7+sin(x*.09)*2+sin(x*.21+1)*1.2+(x>276?(x-276)*.12:0))*e*Math.min(1,q.rise*2+.2));for(let y=t;y<=G+3;y++)o.push([x,y,y<=t?'#ffffff':y>t+5?'#e2d8f2':'#f1eafb'])}
      q.bank=o}
    const out=O.done();for(const[x,y,c]of q.bank)if(!H.at(x,y-dh)&&!(out[y][x]&&y>=G+1&&(H.at(x-1,y-dh)||H.at(x+1,y-dh))))out[y][x]=c;
    // lantern light on the air
    HANG.forEach(([x,y],i)=>{if(i>=q.lamps||i===6)return;const X=Math.round(x+q.dx*.3+sin((sin(q.sway+i*1.3)*7+q.wind*-14)*.05)*8),Y=Math.round(y+q.dy*.6+q.b*.5)+8+dn;for(let b=-11;b<=11;b++)for(let a=-11;a<=11;a++){const d=Math.hypot(a,b);if(d<11&&(d<8?(X+a+Y+b)%2===0:(X+a)%2===0&&(Y+b)%2===0)&&Y+b>0&&Y+b<G&&X+a<RAID_W-1&&!O.a[(Y+b)*SW+X+a])out[Y+b][X+a]=d<8?'#a85a52':'#8a4a5a'}});
    return out}

  const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
  function land({g,p,rand,W,H,G}){
    const sky=['#0e1030','#171640','#241d52','#352762','#4c3472','#6a4680','#8c5c8c'];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=y/126*6,i=Math.floor(b);g[y][x]=sky[Math.min(6,i+((b-i)>.76&&(x+y)%2?1:0))]}
    for(let i=0;i<80;i++)p(rand(i)*W,rand(i,1)*80,i%5?'#7f6fb0':i%3?'#c0b0e8':'#ffffff');
    // the moon, huge and low, with thin cloud across it
    const MX=84,MY=70,R=47,M=['#c87e7c','#e2a084','#f1c596','#fbdfb0'];
    for(let y=-R-9;y<=R+9;y++)for(let x=-R-9;x<=R+9;x++){const d=Math.hypot(x,y);if(d>R){if(d<R+8&&(x+y)%2===0&&(d<R+4||x%2===0))p(MX+x,MY+y,'#8c5c78');continue}
      let t=x*.5+y*.75<-14?3:x*.5+y*.75<20?2:1;if(d>R-1.5&&x+y>0)t=0;for(const[a,b,r]of[[-14,-10,11],[12,4,8],[-4,20,10],[20,-18,6],[-26,10,5],[4,-28,5]])if(Math.hypot(x-a,(y-b)*1.1)<r)t=Math.max(0,t-1);
      if(Math.abs(t-1.5)<1&&(x+y)%2&&Math.abs(x*.5+y*.75+14)<2)t=2;p(MX+x,MY+y,M[t])}
    for(const[x0,y0,l]of[[20,58,58],[70,84,76],[26,96,44],[250,30,60],[150,18,46]])for(let i=0;i<l;i++){const h=1+Math.round(sin(i/l*Math.PI)*2);for(let j=0;j<h;j++)p(x0+i,y0+j-(h>>1),y0>50?(j?'#7a4f80':'#a8748e'):(j?'#3c2c66':'#54407c'))}
    // hills under snow, and black pines along them
    const hill=(y0,f,c,s)=>{for(let x=0;x<W;x++){const t=y0-Math.round(sin(x*f+s)*7+sin(x*f*2.3+s*2)*3);for(let y=t;y<G;y++)p(x,y,y<t+2?c[0]:(x+y)%2&&y<t+7?c[0]:c[1])}};
    hill(117,.023,['#b49ac8','#8c74ac'],1.2);
    for(let i=0;i<34;i++){const x=rand(i,20)*W,h=9+rand(i,21)*12,y=121-Math.round(sin(x*.023+1.2)*7+sin(x*.053+2.4)*3);for(let j=0;j<h;j++){const w=j*.26+(j%4)*.5;for(let a=-w;a<=w;a++)p(x+a,y-h+j,j%4===0&&a<0?'#c9b4dc':'#33285a')}}
    hill(134,.031,['#d8c6e6','#b49fd0'],4);
    // the old field: leaning posts, spears nobody came back for, a helmet, strips of cloth
    const W0=['#2a1d3c','#4a344e','#75566a','#a98a90'],post=(x,y,h,a,w,cloth)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i+j*a,y-j,i<1?W0[3]:i<w-1?W0[2]:W0[1]);for(let i=-1;i<=w;i++){p(x+i+h*a,y-h,'#ffffff');p(x+i+h*a,y-h-1,'#f2eafc')}if(w>2)for(let j=5;j<h-4;j+=4)p(x+1+j*a,y-j,W0[0]);if(cloth)for(let j=0;j<13;j++)for(let i=0;i<5-(j>8?(j%3):0);i++)p(x+w+i+(h-6-j)*a+sin(j*.6)*1.4,y-h+6+j,i<1?cloth[2]:cloth[1])};
    post(8,140,44,.12,5);post(24,146,34,-.1,4,CLOTH);post(47,138,26,.18,4);post(66,143,40,-.05,5);post(142,138,30,.2,4,CLOTH);post(156,144,24,-.16,4);post(196,138,28,.1,4);post(310,142,50,-.12,5,CLOTH);
    for(const[x,y,h,a]of[[36,142,58,.2],[88,140,50,-.16],[96,143,44,.1],[172,140,52,.13],[302,146,40,.24]]){for(let j=0;j<h;j++)p(x+j*a,y-j,j%2?'#3a2a48':'#5a4460');for(let j=0;j<7;j++)for(let i=-1;i<=1;i++)if(Math.abs(i)<(7-j)*.4)p(x+(h+j)*a+i,y-h-j,i<0?'#e8f0ff':'#8f9cc4')}
    {const x=68,y=101,K=['..g.....g..','..gg...gg..','...ggkgg...','...kkkkk...','..kkhkkkk..','.kkhkkkkkk.','.rkrkrkrkr.','rr.......rr'];K.forEach((r,j)=>[...r].forEach((c,i)=>c!=='.'&&p(x-5+i-1,y-7+j,{g:'#e8b84a',k:'#2a2244',h:'#6a5a90',r:'#8a2c40'}[c])))}
    // the snow the class stands on
    for(let y=G-4;y<H;y++)for(let x=0;x<W;x++){const e=G-2+Math.round(sin(x/21+1)*1.4+sin(x/8)*.5);if(y>=e)g[y][x]=y===e?'#ffffff':y<e+13?'#f1eafb':(x+y)%2&&y<e+16?'#f1eafb':y<e+36?'#e2d8f2':(x+y)%2&&y<e+39?'#e2d8f2':'#cfc2e6'}
    for(let i=0;i<70;i++)p(rand(i,3)*W,G+4+rand(i,4)*44,i%3?'#ffffff':'#bfaede');
    // pampas grass, silver, bent by the wind
    const reed=(x,y,h,a)=>{for(let j=0;j<h;j++){const u=j/h,X=x+a*u*u*h*.5;p(X,y-j,u<.5?'#6a5670':'#9a849c');if(u>.62)for(let i=0;i<5-(u-.62)*7;i++)for(const c of[0,1])p(X+i*.8*Math.sign(a)+c,y-j+i*.8,i<1?'#fff6ec':i<3?'#e8d8e2':'#bfa8c2')}};
    for(let i=0;i<13;i++)reed(1+i*3.4+rand(i,30)*3,148+rand(i,31)*5,30+rand(i,32)*26,.35+rand(i,33)*.3);for(let i=0;i<9;i++)reed(290+i*4,200+rand(i,34)*4,22+rand(i,35)*18,-.4-rand(i,36)*.3);for(let i=0;i<7;i++)reed(104+i*5,146,20+rand(i,37)*16,.4);
  }

  // ---- foxfire, drawn live. s: half its width; eyes for the ones that are somebody
  function flame(p,x,y,s,k,seed=0,eyes=0){const h=s*3.1;for(let j=-s;j<=h;j+=1){const v=j<0?Math.sqrt(1-(j/s)**2):Math.pow(1-j/h,.8)*(1+.12*sin(j*.7-k*.8+seed)),sw=j>0?sin(j*.32-k*.55+seed)*j*.13:0,w=s*v;
      for(let i=-w;i<=w;i++){const e=Math.abs(i)/Math.max(.6,s),c=e+Math.max(0,j)/h*.85;if(j>h*.55&&fxRand(Math.round(i)+j*7,(k>>1)+seed)<.25)continue;p(x+i+sw,y-j,c<.32&&j>-s*.7?FIRE[3]:c<.62?FIRE[2]:c<.92?FIRE[1]:FIRE[0])}}
    if(eyes)for(const d of[-1,1]){p(x+d*Math.max(1,s*.42),y-1,DARK[0]);p(x+d*Math.max(1,s*.42),y-2,DARK[0])}}

  // ---- the moves. A key: [pose or (k,u)=>pose, ticks, ticks to get there, 'in' or 'back', ticks each picture is held]
  function film(keys,hold=3){const out=[];let last=REST;
    const mix=(a,b,u)=>{const o={};for(const k in b){const x=a[k],y=b[k];o[k]=typeof y==='number'&&typeof x==='number'?x+(y-x)*u:Array.isArray(y)&&Array.isArray(x)?y.map((v,i)=>x[i]+(v-x[i])*u):y}return o};
    for(const[pose,ticks,ease=0,how='out',st=hold]of keys){const from=last;for(let t=0;t<ticks;t+=st){const d=Math.min(st,ticks-t),k=t+d,to={...REST,...(typeof pose==='function'?pose(k,k/ticks):pose)},v=Math.min(1,k/(ease||1)),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*Math.pow(v-1,3)+1.7*Math.pow(v-1,2):1-Math.pow(1-v,3);
        last=u>=1?to:mix(from,to,u);const p=out[out.length-1];if(p&&JSON.stringify(p[0])===JSON.stringify(last))p[1]+=d;else out.push([last,d])}}
    return out}
  const LOOP=120,HD=REST.head,off=(a,x,y)=>[a[0]+x,a[1]+y];
  // waiting: it breathes though it has nothing to breathe with, its lanterns swing, its fingers drum, and it leans its head to hear the birds
  const drumAt=(k,a,n)=>[0,1,2,3].map(i=>{const v=((k-a)/n*4-i*.8);return v>0&&v<1.3?5*sin(v/1.3*Math.PI):0});
  const wait=k=>{const w=k/LOOP*TAU,ear=cl((k-38)/10)*cl((88-k)/10),e=ear*ear*(3-2*ear),click=k>=96&&k<102?1:0;return{b:sin(w*2)*1.6,sway:w,wind:sin(w*3)*.06,head:off(HD,e*5,sin(w*2)*1.3+e*3),tilt:e*13+sin(w)*1.5,look:[-1+e*3,1-e*3],bird:e>.6?(k%12<6?1.4:.8):.5,lid:k>=20&&k<24||k>=104&&k<108?1:0,
    drum:k<36?drumAt(k,2,16).map((v,i)=>v+drumAt(k,18,16)[i]):k>92?drumAt(k,96,20):[0,0,0,0],dy:click*2,elbow:[193+click,111+sin(w*2)*.8+click*3],rib:sin(w*2)*.3}};
  const HIT={dx:9,dy:-3,b:3,head:[160,46],tilt:20,jaw:13,look:[2,-3],hot:1,bird:0,wind:1,sway:1.4,rib:1.5,elbow:[200,108],drum:[6,4,5,7],farE:[122,66],farW:[126,114],glow:1.25,snow:0};
  const UP={farE:[132,12],farW:[104,-30],farHand:1};
  const moves={
    // lanterns first, small and low, like people walking home; then a hand comes up out of the field, and the whole hill under the lights gets to its feet
    arrive:film([[{rise:0,hrise:-1},14],[{rise:0,hrise:.2},2],[{rise:0,hrise:1.12,drum:[9,12,12,9]},3,2],[{rise:0,hrise:1,drum:[0,0,0,0]},5,3],
      [(k,u)=>({rise:.1+u*.72,hrise:1,lid:1,tilt:-18,head:off(HD,6,22),jaw:0,bird:0,b:-2,dx:k%4<2?1:-1,wind:.3,sway:k*.5,glow:.01,snow:1}),20,0,'out',3],[{rise:1,hrise:1,lid:1,tilt:-20,head:off(HD,8,20),dy:-3,b:4,bird:0,glow:.01,sway:1},4,4],
      [{lid:1,tilt:-16,head:off(HD,7,16),bird:0,glow:.6},5],[{hot:1,tilt:9,head:off(HD,5,-8),b:5,rib:1,jaw:5,bird:0,glow:1.3,look:[0,0]},6,3,'back',2],[{tilt:-3,head:off(HD,-2,2),bird:1.4,hot:1},5,4],[{},4]]),
    idle:film([[k=>wait(k),LOOP,0,'out',5]]),
    // the hand behind the class goes up, and up, out of the picture... a shadow grows on the snow... and down it comes
    crush:film([[{farE:[116,44],farW:[104,70],farHand:1,tilt:4,look:[-3,0],b:2},4,4,'out',2],[{...UP,tilt:15,head:off(HD,5,-3),look:[-2,-4],hot:1,b:4,dy:-2,wind:.3,sway:1},6,6,'out',2],[k=>({...UP,tilt:15+(k%8<4?1:0),head:off(HD,6,-4),look:[-2,-4],hot:1,b:4.6,dy:-3,wind:.4,jaw:4,sway:1+k*.2,elbow:[194,108]}),20,0,'out',4],
      [{farE:[130,8],farW:[108,40],tilt:4,look:[-3,4],hot:1,jaw:8,b:0},2],[{farE:[124,22],farW:[106,92],tilt:-12,head:off(HD,-7,9),look:[-3,5],hot:1,jaw:10,b:-3,dy:4,wind:-.5,drum:[5,5,5,5],elbow:[191,115],snow:0},4],[k=>({farE:[124,20],farW:[106,90],tilt:-10,head:off(HD,-6,7),look:[-3,5],hot:1,b:-2,dy:k%4<2?3:2,wind:-.2,elbow:[191,114],snow:0}),10,0,'out',4],
      [{farE:[126,16],farW:[106,58],tilt:-3,head:off(HD,-3,3),look:[-3,3],snow:0},5,5,'in',3],[{farE:[126,18],farW:[100,24],farHand:0,tilt:3,snow:0},3],[{farE:[114,46],farW:[108,84],farHand:1,snow:.6},4,4,'out',2],[{},5,4]]),
    // it breathes in: its fire shrinks to a point and every lantern leans that way. Then its jaw drops, and the cold fire of a hundred winters comes out
    flood:film([[(k,u)=>({head:off(HD,4+u*9,-u*13),tilt:u*24,b:u*8,rib:u*2,lid:.7,look:[0,1],wind:-u*.9,sway:k*.4,glow:1-u*.5,bird:k>8?0:.5,dy:-u*3,elbow:[193+u*3,111-u*3],jaw:u*2}),18,0,'out',4],[k=>({head:off(HD,13+(k%4<2?1:0),-13),tilt:25,b:8,rib:2,lid:1,wind:-.9,sway:7+k*.3,glow:.45,bird:0,dy:-3,jaw:2,elbow:[196,108]}),6,0,'out',2],
      [{head:off(HD,-10,-1),tilt:-7,jaw:21,b:-4,rib:-2,hot:1,look:[-3,3],glow:1.5,wind:1,bird:0,dy:2,sway:1},2],[k=>({head:off(HD,-11+(k%6<3?1:0),0),tilt:-7+(k%6<3?1:0),jaw:k%6<3?23:20,b:-4+(k%6<3?.7:0),rib:-2,hot:1,look:[-3,3],glow:k%6<3?1.5:1.35,wind:1.1,bird:0,dy:2,sway:1+k*.6,lamps:Math.max(2,7-Math.floor(k/3)),drum:k%6<3?[2,0,2,0]:[0,2,0,2]}),20,0,'out',3],
      [{head:off(HD,-4,9),tilt:-8,jaw:3,lid:1,b:-1,glow:.7,lamps:3,bird:0,sway:2},7,5],[{tilt:2,head:off(HD,1,0),lamps:5,bird:1.4,glow:.9},5,4],[{},5,4]]),
    hurt:film([[HIT,4],[{...HIT,dx:4,tilt:8,head:[156,60],jaw:6,rib:-1,bird:1.4,b:-1,dy:2,wind:.4,look:[4,4],drum:[0,0,0,0]},4],[{dx:1,tilt:-3,bird:1.4,snow:.4},3],[{},2]]),
    // it is allowed to rest. The lanterns go out one at a time, it lays its head on its arms, its light closes, and the snow takes it back
    escape:film([[HIT,5],[{tilt:-2,head:off(HD,3,3),look:[0,2],bird:1.4,snow:.5,glow:.95},7,5],[(k,u)=>{const e=u*u*(3-2*u);return{head:off(HD,3+e*17,3+e*25),tilt:-2-e*13,look:[1,2+e*2],lid:.2+e*.55,lamps:7-Math.floor(u*6.4),bird:u>.75?0:1.4,b:-e*4,dy:e*7,glow:.95-e*.35,elbow:[193+e*17,111+e*16],wrist:[230-e*66,143-e*19],palm:1,farE:[113+e*8,74+e*26],sway:k*.25,snow:.6}},34,0,'out',5],
      [{head:off(HD,20,28),tilt:-15,lid:1,lamps:1,bird:0,b:-4,dy:7,glow:.5,elbow:[210,127],wrist:[164,124],palm:1,farE:[121,100],sway:1},6],[{head:off(HD,20,29),tilt:-16,lid:1,lamps:0,bird:0,b:-5,dy:8,glow:.01,elbow:[210,127],wrist:[164,124],palm:1,farE:[121,100],sway:1.4},8],
      [(k,u)=>({rise:1-u*u*(3-2*u)*1.0,head:off(HD,20,29),tilt:-16,lid:1,lamps:0,bird:0,b:-5,dy:8,glow:.01,elbow:[210,127],wrist:[164,124],palm:1,farE:[121,100],sway:1.4}),30,0,'out',4],[{rise:0,hrise:-9},4]])
  };

  // ---- the great hand from above, seen from in front: drawn once, then carried up and down. Its wrist is at (106,92)
  let HAND=null;function bigHand(){if(HAND)return HAND;const S=pxSheet(RAID_W,RAID_H+60),R=[BONE[0],BONE[1],BONE[2],BONE[3]];
    const D=54;for(const[a,b]of[[[93,-4],[98,52+D]],[[119,-4],[114,52+D]]])bone(S,a,b,13,R,1.2,1.3);
    const fin=[[[88,76],[66,98],[42,118],[24,134],[14,150]],[[98,80],[84,108],[68,134],[58,154],[52,172]],[[108,82],[106,112],[104,140],[103,162],[102,180]],[[118,80],[130,107],[141,132],[148,152],[152,170]],[[124,68],[148,84],[168,102],[182,120]]].map(f=>f.map(([a,b])=>[a,b+D]));
    for(const f of fin){for(let i=0;i<f.length-1;i++){const w=14-i*1.7;if(i===f.length-2)S.shard(f[i][0],f[i][1],Math.hypot(f[i+1][0]-f[i][0],f[i+1][1]-f[i][1])+4,w*1.25,Math.atan2(f[i+1][1]-f[i][1],f[i+1][0]-f[i][0])*180/Math.PI,R,1);else{S.limb(f[i],f[i+1],w*.8,w*.74,R,1);S.limb([f[i][0]-w*.12,f[i][1]],[f[i+1][0]-w*.12,f[i+1][1]],w*.3,w*.26,[R[3],R[3],R[3],R[3]],0)}S.blob([[f[i][0],f[i][1],w*.66,w*.62,R]],1)}}
    S.blob([[93,62+D,9,8,R],[107,59+D,9,8,R,1],[119,62+D,8,7.5,R]],1);S.blob([[88,73+D,8,7,R],[100,75+D,8.5,7.5,R,1],[113,74+D,8.5,7.5,R]],1);
    const o=[];S.done().forEach((r,y)=>r.forEach((c,x)=>{if(c)o.push([x,y-D,c])}));return HAND=o}

  const poseAt=(mv,k)=>{const L=moves[mv];for(const[p,t]of L){if(k<t)return p;k-=t}return L[L.length-1][0]};
  const NOTE=['.##.','.#.#','.#..','##..','##..'];
  function fx(p,mv,k,T){
    const{star,ring,glint,crack}=T,low=d=>(x,y,c)=>p(x,y+d,c),puff=(_,k,x,y,...a)=>T.puff(low(y-94),k,x,94,...a),bits=(_,k,x,y,...a)=>T.bits(low(G-88),k,x,y-G+88,...a),snow=['#b9a6dc','#e2d8f2','#f6f0fd','#ffffff'],q={...REST,...poseAt(mv,k)},m=veil(poseAt(mv,k)),
      B=(x,y,c)=>{if(!hidden(m,x,y))p(x,y,c)},dn=(1-q.rise)*150,hx=HX+q.dx*.6,hy=HY+q.dy*.6+dn,mouth=[q.head[0]+q.dx-12,q.head[1]+q.dy+34];
    // the fire where its heart was, behind the near ribs, and the small ones that keep it company
    const heart=(s,j=k)=>{flame(B,hx,hy+s*.75,s,j);for(let i=0;i<3;i++){const u=((j*1.0+i*9)%27)/27;B(hx-6+i*6+sin(u*8+i)*3,hy-14-u*34,u<.5?FIRE[2]:FIRE[1]);B(hx-5+i*6+sin(u*8+i)*3,hy-14-u*34,FIRE[1])}};
    const company=(w,r=1,n=6)=>{for(let i=0;i<n;i++){const a=i/n*TAU+w,x=252+cos(a)*60*r,y=86+sin(a)*17*r+sin(a*2+i)*3,f=sin(a)>0;flame(f?p:B,x,y,f?3.4:2.6,k,i*5,f?1:0)}};
    // snow falling between its ribs
    const flakes=v=>{for(let i=0;i<26;i++){const t=((k*(1+i%3*.5)/120*3+fxRand(i,3))%1);B(206+fxRand(i,4)*108+sin(t*9+i)*4*v,30+t*116,i%3?'#e8e0f6':'#ffffff')}};
    if(mv==='idle'){flakes(1);heart(11.5);company(k/LOOP*TAU);
      // the sparrows sing, and it listens
      if(k>48&&k<88)for(let i=0;i<4;i++){const u=(k-48-i*8)/18;if(u<0||u>1)continue;const x=q.head[0]+26+sin(u*6+i)*5+u*8,y=q.head[1]-34-u*22;NOTE.forEach((r,b)=>[...r].forEach((c,a)=>{if(c==='#')for(const[e,f]of[[1,0],[-1,0],[0,1],[0,-1]])p(x+a+e,y+b+f,'#3a2358')}));NOTE.forEach((r,b)=>[...r].forEach((c,a)=>c==='#'&&p(x+a,y+b,i%2?'#ffe08a':'#ffb0c0')))}
      // a joint settles: click
      if(k>=96&&k<102)for(const[a,b]of[[-6,-5],[-8,0],[6,-6],[8,-1]])for(let d=0;d<3;d++)p(193+a*(1+d*.25),108+b*(1+d*.25),'#ffffff')}
    if(mv==='arrive'){
      for(let i=0;i<7;i++){const t=i*1.8,x=300-i*15-Math.min(24,(k-t)*1.1)+20,y=G-3-Math.abs(sin((k+i*3)*.5))*2;if(k<t||k>24)continue;for(let b=-6;b<=6;b++)for(let a=-6;a<=6;a++)if(Math.hypot(a,b)<6&&(Math.round(x)+a+Math.round(y)+b)%2===0)p(x+a,y+b-3,'#e8a070');for(let b=0;b<6;b++)for(let a=-2;a<=2;a++)p(x+a,y-6+b,Math.abs(a)<1?LAMP[3]:a<1?LAMP[2]:LAMP[1]);p(x,y-7,TWIG[0]);p(x,y,TWIG[0])}
      star(p,k-14,232,G-4,22,snow,0);bits(p,k-14,232,G-4,34,snow,{sp:4.4,up:3.4,seed:2,life:16});ring(p,k-14,232,G+5,10,48,snow,.26,9);for(const s of[-1,1])puff(p,k-15,232+s*20,G+8,11,snow,s+4);puff(p,k-19,226,G+16,10,snow,7);
      if(k>22&&k<48){for(let i=0;i<40;i++){const u=((k*2.3+i*7)%26)/26,x=200+fxRand(i,1)*118,top=52+dn*.62+fxRand(i,2)*26;const y=top+u*u*70;if(y<G+2){p(x,y,'#ffffff');p(x+1,y,'#d8cdf0');p(x,y+1,'#ffffff')}}
        for(let i=0;i<6;i++)puff(p,(k-22+i*3)%9,204+i*21,G+3,9,snow,i+(k>>3))}
      for(let i=0;i<5;i++)puff(p,k-45,200+i*27,G+4,14,snow,i+2);ring(p,k-45,256,G+5,30,120,snow,.2,11);
      if(k>=49&&k<54)heart(3+(k-49)*.8);star(p,k-54,hx,hy,34,FIRE,0);ring(p,k-54,hx,hy,10,64,FIRE,.8,8);if(k>=54)heart(k<58?16:12);
      if(k>=55){const e=cl((k-55)/10);company(0,.3+.7*e)}}
    if(mv==='crush'){if(k<3)bigHand();flakes(1);heart(11.5+(k<34?1.5:0));company(0);
      if(k<12)for(let i=0;i<8;i++){const y=70+((k*5+i*13)%70),x=96+i*4;if(k>2)p(x,y,'#ffffff')}
      // the shadow comes first, small and thin, then as wide as the class
      if(k>=10&&k<34){const u=(k-10)/24,rx=26+u*u*76,ry=8+u*u*30;for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=Math.hypot(i/rx,j/ry),X=Math.round(98+i),Y=Math.round(152+j);if(d<1&&(d<.55+u*.3?(X+Y)%2===0:X%2===0&&Y%2===0))p(X,Y,'#2a1a4c')}
        if(u>.5)for(let i=0;i<5;i++){const y=((k*13+i*31)%90);for(let d=0;d<9;d++)p(40+i*30,y+d,d<5?'#8a72b8':'#c9b8e8')}}
      const y=k<30?-999:k<32?-108:k<34?-46:k<36?6:k<38?-3:k<48?0:k<56?-((k-48)**2)*3.2:-999;
      if(y>-250){for(const[a,b,c]of bigHand()){const Y=b+y+8;if(Y>=0&&Y<RAID_H)p(a,Y,c)}
        if(k<34)for(let i=0;i<14;i++){const x=20+i*12;for(let d=0;d<22;d+=1)if((d+i)%4)p(x,100+y+40-d*2-fxRand(i,1)*60,'#ffffff')}}
      const b=k-34;star(p,b,104,150,70,snow,0);ring(p,b,104,162,40,190,snow,.3,13);ring(p,b-3,104,162,30,170,snow,.3,12);crack(p,b,104,150,['#8a74b8','#b9a6dc','#e2d8f2','#ffffff']);
      bits(p,b,60,150,40,snow,{sp:6,up:4.4,seed:3,life:18});bits(p,b,150,150,40,snow,{sp:6,up:4.4,seed:8,life:18});for(let i=0;i<10;i++)puff(p,b-(i%3)*.8,-4+i*24,166+(i*13)%26,15,snow,i+3);
      if(k>=48&&k<60)for(let i=0;i<16;i++){const x=20+fxRand(i,6)*160,yy=90+fxRand(i,7)*60+(k-48)*4;if(yy<184){p(x,yy,'#ffffff');p(x+1,yy,'#e2d8f2')}}
      // the sparrows would rather be somewhere else
      if(k>=34&&k<56)for(let i=0;i<2;i++){const v=k-34,x=164+i*8+v*(1.6+i),yy=60-v*2.4+sin(v+i*2)*2;const w=(v+i)%4<2?-2:2;for(const s of[-1,1]){p(x+s,yy,'#8a4a32');p(x+s*2,yy+w*.5,'#8a4a32');p(x+s*3,yy+w,'#c98a5a')}p(x,yy,'#fff4e2')}}
    if(mv==='flood'){flakes(1);
      if(k<24){heart(k<18?11.5-k*.35:5+(k%2));
        // everything small and blue is drawn in through its teeth
        for(let i=0;i<12;i++){const u=((k*1.2+i*5)%14)/14,a=i*2.1,r=(1-u)*(1-u)*96;flame(p,mouth[0]+cos(a)*r-2,mouth[1]+sin(a)*r*.6,1.4+(1-u)*1.6,k,i)}
        for(let i=0;i<14;i++){const u=((k*1.6+i*4)%16)/16,x0=mouth[0]-110+fxRand(i,2)*20,y0=mouth[1]-40+i*8;for(let d=0;d<8;d++){const v=cl(u+d*.012);p(x0+(mouth[0]-x0)*v,y0+(mouth[1]-y0)*v,d>5?'#ffffff':'#a898d0')}}}
      else heart(k<46?15+(k%2)*1.5:11.5);
      if(k<20||k>50)company(0,k<20?1-k/24:cl((k-50)/10));
      star(p,k-24,mouth[0],mouth[1],44,FIRE,.3);ring(p,k-24,mouth[0],mouth[1],10,70,FIRE,.8,8);
      if(k>=24&&k<58){
        // wind, in long curls
        for(let i=0;i<12;i++){const s=(k*11+i*47)%260,Y=118+i*6.4;for(let d=0;d<26;d++){const x=210-s+d,y=Y+sin((s-d)*.045+i)*7;if(x<mouth[0]+30&&(d+i)%7)p(x,y,d<8?'#ffffff':'#bfe6ff')}}
        // and the flood: small ones and smaller ones, each with its own two eyes, tumbling over each other through the class
        const L=[];for(let i=0;i<78;i++){const s=24+i*.27,v=k-s;if(v<0)continue;const lane=fxRand(i,5),ty=112+lane*74,sp=8+fxRand(i,6)*5,r=fxRand(i,9),X=mouth[0]+r*r*96*sin(cl(v/8)*Math.PI/2)*(.4+lane*.7)-Math.max(0,v-r*4)*sp*.8,u=cl(v/8),Y=mouth[1]+(ty-mouth[1])*u*(2-u)+sin(v*.5+i)*5;if(X<-12)continue;L.push([Y,X,2.6+fxRand(i,7)*3.6,i])}
        L.sort((a,b)=>a[0]-b[0]);for(const[Y,X,s,i]of L)flame(p,X,Y,s*Math.min(1,(k-24-i*.29)/3+.4),k,i,s>3.6?1:0)}
      for(const[t,x,y]of[[30,120,136],[32,70,156],[34,150,170],[36,30,144],[39,96,180]]){star(p,k-t,x,y,16,FIRE);bits(p,k-t,x,y,12,FIRE,{sp:3.4,up:1.8,seed:x,life:12})}
      // the lanterns it blew out are lit again, one by one
      if(k>50)for(let i=0;i<5;i++)glint(p,k-51-i*2,[262,246,277,292,236][i],[114,120,119,116,65][i],3,LAMP)}
    if(mv==='hurt'||mv==='escape'&&k<9){heart(k<4?17:12);const u=k<4?1:Math.max(0,1-(k-4)/8);company(0,1+u*.35);star(p,k,HX,HY,38,FIRE);bits(p,k,HX,HY,26,FIRE,{sp:5,up:2.2,seed:3,life:13});bits(p,k,200,60,20,snow,{sp:4,up:1.6,seed:5,life:12});
      if(k<12)for(let i=0;i<2;i++){const v=k,x=164+i*9+v*(1+i*2),y=58-v*4+v*v*.22,w=(v+i)%4<2?-2:2;for(const s of[-1,1]){p(x+s,y,'#8a4a32');p(x+s*2,y+w*.5,'#8a4a32');p(x+s*3,y+w,'#c98a5a')}p(x,y,'#fff4e2')}}
    if(mv==='escape'&&k>=9){flakes(1);
      const s=k<46?11.5-(k-9)*.12:k<56?7-(k-46)*.3:0;if(s>0)heart(s);company(0,1,k<46?6-Math.floor((k-9)/7):0);
      // a wisp of smoke from each lantern as it goes out
      for(let i=0;i<7;i++){const v=k-(12+(6-i)*5.3);if(v<0||v>12)continue;const x=[212,227,246,262,277,292,236][i],y=[99,108,112,106,111,108,57][i]+6;for(let d=0;d<6;d++)if(fxRand(d,i)>v/14)p(x+sin(v*.5+d)*2,y-v*1.8-d*1.6,d<3?'#d8cdf0':'#9a86c0')}
      // its fire goes up on its own, quietly, and stays among the stars
      if(k>=54){const u=cl((k-54)/40),e=u*u*(3-2*u),x=HX-e*22+sin(u*9)*7,y=HY-e*78;if(u<1){flame(p,x,y,4.6-u*2.4,k,1);for(let i=1;i<6;i++)if(fxRand(i,k)>.4)p(x+sin(i+k)*2,y+4+i*4,FIRE[2])}else for(const g of[0])glint(p,(k-94)%7,x,y,4,FIRE);if(u>=1)p(x,y,'#ffffff')}
      if(k>58&&k<92){for(let i=0;i<7;i++)puff(p,(k-58+i*2)%9,128+i*28,G+3,10,snow,i+(k>>3))}
      if(k>=88)for(let i=0;i<30;i++){const t=((k*1.4+i*11)%50)/50;p(120+fxRand(i,1)*196+sin(t*8+i)*3,96+t*56,'#ffffff')}
      // one sparrow stays on the old post
      if(k>44){const v=Math.min(1,(k-44)/16),x=176+(142-176)*v,y=82+(107-82)*v-sin(v*Math.PI)*22,w=v<1?(k%4<2?-2:2):0;if(v<1)for(const s of[-1,1]){p(x+s,y,'#8a4a32');p(x+s*2,y+w*.5,'#8a4a32');p(x+s*3,y+w,'#c98a5a')}else{const hop=k%26<3?1:0;['.mm..','kmmm.','owmmm','.wwm.'].forEach((r,b)=>[...r].forEach((c,a)=>c!=='.'&&p(x-2+a,y-3+b-hop,{m:'#8a4a32',k:'#20122a',o:'#e8a83c',w:'#fff4e2'}[c])))}}}
  }

  RAIDS.gasha={draw,mask:veil,weak:[HX,HY],gone:112,hits:{crush:34,flood:30},moves,land,fx};
}
