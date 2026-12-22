'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'),require('../raid-stage.js'));
// ---- The castle mammoth: asleep it is a snowy hill, and long ago people built a castle town on the hill. When it got up they simply
// stayed. A hearth in the castle's stone foot, on its flank, keeps the whole town warm (the weak point). One tusk is a frozen
// river; the other broke, and the town's smith bound it with iron. It fights because it was woken up, and it would rather not.
{
  const FUR=['#3a2140','#70404a','#ad6a42','#e2ab68'],DIM=['#281a3a','#452b48','#694450','#8a6060'],FROST=['#7fa6d8','#c2def4','#ffffff'],SNOWY=['#8fb0dc','#c6def4','#ecf6ff','#ffffff'],ICE=['#2c6cae','#69b4e4','#b6e6fa','#ffffff'],ICED=['#274c86','#4a82bc','#7fb6de','#b6dcf0'],
    WALL=['#8a86ae','#cfcfe2','#f6f3f0','#ffffff'],TILE=['#141c3c','#25325e','#3d5086','#6a80b4'],STONE=['#33335a','#5c5f8a','#8c92b6','#bcc4dc'],IRON=['#1c1a34','#3a3858','#6a6a8e','#a8aac8'],RED=['#5c1430','#a42238','#dc4844','#ff9270'],GOLD=['#7a4012','#cc8a20','#ffce4a','#fff3ac'],WOOD=['#33203a','#643c40','#96604a','#c8925e'],
    WARM=['#4c2c4a','#8a5058','#c4806a','#f0b888'],HOT=['#a82a1c','#ee6a22','#ffb63c','#fff2b4'],SKIN=['#33203c','#5c3c50','#86606a','#b08c88'],WHITEFLAG=['#9fb0d4','#cdd8ec','#f2f6fd','#ffffff'];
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
  const G=150,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),GATE=[252,91];
  function smooth(P,step=1){const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/step));
    for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);return o}
  function curve(S,pts,W,R,sep=1,mark){const L=smooth(pts,.7),n=L.length;S.open();for(let i=0;i<n;i++){const a=L[Math.max(0,i-3)],b=L[Math.min(n-1,i+3)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,u=i/(n-1),w=W(u)/2;
      for(let m=-w;m<=w;m+=.45){const v=(nx*m*-.55+ny*m*-.8)/w,t=v>.5?3:v>-.2?2:v>-.68?1:0;dot(L[i][0]+nx*m,L[i][1]+ny*m,mark&&mark(u,m/w,t,i)||R[t])}}S.close(sep);return L}
  const rect=(S,x,y,w,h,c,sep)=>{S.open();const f=typeof c==='function';for(let j=0;j<h;j++)for(let i=0;i<w;i++)dot(x+i,y+j,f?c(i,j):c);S.close(sep)};
  // lay one sheet on another, dx and dy further on
  const over=(S,A,dx,dy,sep,clip=SH)=>{S.open();if(A.ks)for(let i=0;i<A.ks.length;i++){const k=A.ks[i],y=(k/SW)|0;dot(k-y*SW+dx,y+dy,A.col[i])}else for(let y=A.y0;y<=A.y1&&y+dy<clip;y++)for(let x=A.x0,k=y*SW+x;x<=A.x1;x++,k++)if(A.a[k])dot(x+dx,y+dy,A.a[k]);S.close(sep)};

  // one long lock of wool, a few strands lying together, frozen at the tip like an icicle
  function lock(S,x,y,len,w,sw,R,ice=.26){S.open();for(let j=0;j<=len;j++){const t=j/len,h=Math.max(.5,w/2*(t<.5?1:1-(t-.5)*1.7)),X=x+sw*t*t+sin(t*3+x)*1.1,f=t>1-ice*(.8+fxRand(Math.round(x),3)*.5);
      for(let i=-Math.ceil(h);i<=h;i++){const v=i/h,st=(i+Math.round(x)+Math.round(sin(t*3+x)))%3===0;if(Math.abs(i)>h+.3)continue;dot(X+i,y+j,f?FROST[v<0?2:v<.6?1:0]:i>=h-1?R[0]:R[t<.1?1:v<-.3?(st?2:3):st?1:v<.35?2:1])}}S.close(0)}
  // the short wool on its big round parts: strands down the form
  const wool=R=>(x,y,t)=>{const s=(Math.round(x+sin(y*.23)*1.6)*5+Math.floor((y+Math.round(x)*7%9)/7)*3)%11;return R[s<2?Math.max(0,t-1):s===5&&t<3?t+1:t]};
  // ---- the town. A storey: white walls with windows, and a curved roof of dark tiles deep in snow
  let win=0;function windows(S,q,x,y,w,h,n,wd=2){for(let i=0;i<n;i++){const X=Math.round(x+w*(i+.5)/n-wd/2),on=fxRand(win++,7)<q.lit;rect(S,X,y,wd,h,on?(a,b)=>b===0?HOT[2]:a===0?HOT[3]:HOT[2]:TILE[1],0);if(on&&wd>2)rect(S,X+1,y+1,1,1,HOT[1],0)}}
  function roof(S,cx,y,top,wide,h,snow=.62,gold=0){S.open();for(let j=0;j<h;j++){const t=j/(h-1||1),hw=top/2+(wide-top)/2*Math.pow(t,1.5);for(let i=-Math.ceil(hw);i<=hw;i++){const lift=j>h-3&&Math.abs(i)>hw-3?1.4:0,sn=t<snow+sin(i*.8+cx)*.13,st=((Math.round(cx+i)%3)+3)%3===0;
        dot(cx+i,y+j-lift,j===h-1?(st?TILE[3]:TILE[0]):sn?(j===0?SNOWY[3]:i>hw*.45||t>snow-.16?SNOWY[1]:SNOWY[i<0?3:2]):st?TILE[1]:TILE[i<0?3:2])}}S.close(1);
    if(gold)for(const s of[-1,1])S.part([[cx+s*(top/2),y-1,GOLD[2]],[cx+s*(top/2),y-2,GOLD[2]],[cx+s*(top/2+1),y-3,GOLD[3]],[cx+s*(top/2-1),y-1,GOLD[1]]],0)}
  function storey(S,q,cx,base,w,h,rw,rh,top,n,gold){const x=Math.round(cx-w/2);rect(S,x,base-h,w,h,(i,j)=>j===0?WALL[0]:j>h-3?WOOD[i%4?1:0]:i<2?WALL[3]:i>w*.72?WALL[1]:WALL[2],1);windows(S,q,x+1,base-h+2,w-2,Math.max(2,h-5),n,w>30?3:2);roof(S,cx,base-h-rh+1,top,rw,rh,.6,gold)}
  function flag(S,x,y,h,sw,c,w=6,len=15){S.open();for(let j=0;j<h;j++)dot(x,y-j,WOOD[j%2?1:2]);S.close(0).open();for(let j=0;j<len;j++)for(let i=0;i<w;i++){const u=(i+j*.25)/w,Y=y-h+1+j+sin(u*2.4+sw)*1.5*(i/w),X=x+1+i+(j/len)*sin(sw)*1.4;if(j===len-1&&i%3===1)continue;dot(X,Y,(j>3&&j<6||j>8&&j<10)&&i>0&&i<w-1?c[0]:c[sin(u*4+sw)>.35?3:sin(u*4+sw)>-.5?2:1])}S.close(1)}

  const REST={dy:0,white:0,bob:0,cb:0,rear:0,head:[0,0],nod:0,trunk:[[127,99],[113,103],[104,92],[111,82]],ear:0,eye:'calm',mouth:0,sway:0,surrender:0,lit:.82,heat:1,gates:0,fold:0,knee:0,shake:0,far:0,step:0,away:0};
  const away=v=>[222+v*62,G+1-v*6,.86*Math.pow(.13,v)];
  const RGB=new Map(),rgb=c=>{let r=RGB.get(c);if(!r)RGB.set(c,r=parseInt(c.slice(1),16));return r},hex=v=>Math.max(0,Math.min(255,Math.round(v/20)*20)).toString(16).padStart(2,'0');
  function small(O,S,v){const[cx,cy,s]=away(v),f=Math.min(.72,v*.85),n=1/s;O.open();for(let y=Math.max(1,Math.floor(cy-150*s));y<=cy+2;y++)for(let x=Math.max(1,Math.floor(cx-108*s));x<=Math.min(SW-2,cx+132*s);x++){const X0=212-(x+.5-cx)*n,Y0=G+(y-.5-cy)*n;let r=0,g=0,b=0,c=0,t=0,w=0;
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){t++;const k=S.at(Math.round(X0+i),Math.round(Y0+j));if(k){const h=rgb(k);r+=h>>16;g+=h>>8&255;b+=h&255;c++;if(k===HOT[1]||k===HOT[2]||k===HOT[3])w++}}
      if(c*2<t)continue;if(w>t*(s>.5?.4:.2)){dot(x,y,HOT[w>t*.6?3:2]);continue}r/=c;g/=c;b/=c;dot(x,y,'#'+hex(r+(88-r)*f)+hex(g+(132-g)*f)+hex(b+(152-b)*f))}O.close(0)}
  // what of each picture hides the effects that pass behind it, one bit a pixel. draw() leaves it here; where a worker drew the picture this
  // page has none, so it is made when the effects first ask. mask(pose) gives it, mask(pose,bits) puts in one that was made elsewhere
  const VEIL=new WeakMap(),hides=(p,has)=>{const m=new Uint8Array(RAID_W*RAID_H>>3);for(let y=0;y<RAID_H;y++)for(let x=0;x<RAID_W;x++)if(has(x,y)){const k=y*RAID_W+x;m[k>>3]|=1<<(k&7)}VEIL.set(p,m)};
  function veil(p,bits){if(bits)VEIL.set(p,bits);else if(!VEIL.has(p)){draw(p);if(!VEIL.has(p))VEIL.set(p,new Uint8Array(RAID_W*RAID_H>>3))}return VEIL.get(p)}
  const hidden=(m,x,y)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=RAID_W||y>=RAID_H)return false;const k=y*RAID_W+x;return(m[k>>3]>>(k&7)&1)===1};
  // things that look the same from one picture to the next are drawn once and kept
  const KEPT=new Map(),keep=(id,f)=>{let K=KEPT.get(id);if(!K){const u=used,S=sheet();f(S);const ks=[],col=[];for(let y=S.y0;y<=S.y1;y++)for(let x=S.x0,k=y*SW+x;x<=S.x1;x++,k++)if(S.a[k]){ks.push(k);col.push(S.a[k])}KEPT.set(id,K={ks,col});used=u}return K};

  // the castle and its town, without the flags
  function castle(S,q){win=0;
    for(const[x,y,h]of[[214,62,20],[222,60,24],[288,68,25],[296,72,20],[206,58,15]]){S.open();for(let j=0;j<h;j++){const w=j*.24+(j%5)*.55;for(let i=-w;i<=w;i++)dot(x+i,y-h+j,j%5===0&&i<1?SNOWY[2]:i<0?'#2f6458':'#1d443f')}S.close(0)}
    // the keep, four roofs high, a wing on either side
    storey(S,q,226,66,18,9,28,8,9,2);storey(S,q,281,67,19,9,30,8,10,2);
    storey(S,q,253,66,45,11,60,8,38,5);storey(S,q,253,49,34,9,48,7,27,4);storey(S,q,253,35,23,8,36,7,17,3);storey(S,q,253,22,14,7,27,8,10,2,1);
    // a gable on the second roof
    pxPoly(S,[[253,41],[262,48],[244,48]],(x,y)=>y>46?TILE[0]:Math.abs(x-253)>(y-41)*1.05-1.5?SNOWY[3]:WALL[2],1);S.part([[252,46,GOLD[2]],[253,46,GOLD[2]],[254,46,GOLD[1]],[253,45,GOLD[3]]],0);
    // the stone foot, curving down over its side like a saddle
    for(const[n,ya,yb]of[['a',64,86],['b',87,112]])if(n==='a'||q.dy<60)over(S,keep('foot'+n+(q.heat>.2),F=>{
    const CE=[];for(let r=0;r<8;r++)for(let c=0;c<13;c++)CE.push([204+c*8.4+(r%2)*4+fxRand(c,r)*4.4,64+r*6.6+fxRand(c,r+30)*3.2,fxRand(c,r+60)]);
    F.open();for(let y=ya;y<=yb;y++){const t=(y-64)/48,x0=218-Math.pow(t,2.1)*15,x1=288+Math.pow(t,2.1)*15;for(let x=Math.round(x0);x<=x1;x++){let a=1e9,b=1e9,n=null;const r0=Math.floor((y-64)/6.6),c0=Math.floor((x-204)/8.4);for(let r=Math.max(0,r0-1);r<=Math.min(7,r0+1);r++)for(let c=Math.max(0,c0-2);c<=Math.min(12,c0+1);c++){const e=CE[r*13+c];const dx=(x-e[0])*.8,dy=y-e[1],d=dx*dx+dy*dy;if(d<a){b=a;a=d;n=e}else if(d<b)b=d}
        const g=Math.sqrt(b)-Math.sqrt(a),lt=(x-n[0])*.5+(y-n[1]),near=Math.hypot(x-GATE[0],y-GATE[1]),W0=near<23+n[2]*7&&q.heat>.2?WARM:STONE,k=g<.75?0:lt<-1.6?3:lt<1.4?2:1;dot(x,y,y<66?SNOWY[3]:y<68&&(x*7)%5<3?SNOWY[1]:W0[k&&(n[2]>.66||x>279)?Math.max(1,k-1):k])}}F.close(1);
    }),0,0,1);
    // the wall along the top with its little roofs, and slits that open
    for(let i=0;i<9;i++){const x=214+i*9;rect(S,x,58,8,6,(a,b)=>b<1?SNOWY[3]:b<2?TILE[2]:b===2?TILE[0]:a<1?WALL[3]:WALL[2],0);rect(S,x+3,61,2,2,TILE[0],0)}
    // stairs down from the wall, with lamps
    S.open();for(let i=0;i<46;i++)for(let a=0;a<10;a++){const X=219-Math.round(Math.pow(i/46,2.1)*13)+a+Math.round(sin(i*.12)*1.5);dot(X,66+i,a===0?WOOD[0]:a===9?RED[i%6<2?2:1]:i%4===0?SNOWY[3]:i%4===1?SNOWY[1]:STONE[a<5?1:0])}S.close(1);for(const[x,y]of[[231,72],[228,84],[222,97]])S.part([[x,y-1,WOOD[0]],[x,y,HOT[3]],[x+1,y,HOT[2]],[x,y+1,HOT[2]],[x+1,y+1,HOT[1]],[x,y+2,WOOD[0]]],0);
    S.open();for(let j=0;j<34;j++)for(let i=0;i<9;i++){if(j>31&&i%3===1)continue;dot(278+i+Math.round(Math.pow(j/40,2)*7),66+j,[[7,1.2],[11,2.2],[16,3.2]].some(([y,r])=>Math.abs(i-4)*.8+Math.abs(j-y)<=r)?'#f6e6d0':i===0||i===8?GOLD[1]:RED[i<3?3:i<6?2:1])}S.close(1);
    // houses going down its hind quarters, and two on its shoulder
    for(const[x,b,w,r]of[[299,78,13,20],[309,90,12,18],[300,96,13,20],[310,107,12,17],[206,62,12,19],[193,58,12,20]])storey(S,q,x,b,w,7,r,6,6,2)}

  // the hearth that heats the town
  function hearth(S,q){
    const[gx,gy]=GATE,h=q.heat;S.open();for(let j=-17;j<=17;j++)for(let i=-17;i<=17;i++){const d=Math.hypot(i,j);if(d<=17)dot(gx+i,gy+j,d>15.6?IRON[0]:d>12?(Math.floor((Math.atan2(j,i)/TAU+1)*12)%2===0&&d>13&&d<14.6?GOLD[2]:i+j<-8?IRON[3]:i+j<6?IRON[2]:IRON[1]):d>11?IRON[0]:h<.15?(d<8?'#4a2436':IRON[0]):d<3+h*3.4?HOT[3]:d<6+h*2.6?HOT[2]:d<9.4?HOT[1]:HOT[0])}
    S.close(1);for(const a of[-6,0,6])rect(S,gx+a-1,gy-10+(a?2:0),2,a?16:20,IRON[0],0);rect(S,gx-10,gy-1,20,2,IRON[0],0);rect(S,gx-3,gy-18,6,4,(a,b)=>GOLD[b<1?3:a<3?2:1],1);}

  // the head, tusks, trunk and the watch tower on top; it turns about the neck at (186,88)
  function headSheet(q){
    const S=sheet(),w=q.white>.5,R=w?SNOWY:FUR,X=157,Y=72,deep=q.dy>60;
    // the far tusk, whole: a frozen river, out past everything and up, with the light of the ice in it
    over(S,keep('tusk2',T=>curve(T,[[149,94],[128,108],[100,106],[80,82],[89,48]],u=>14.5*(1-u*.7)*(u>.95?.7:1),ICE,1,(u,m,t)=>{const v=(u*62+m*3)%9;return u<.3+m*.05?ICED[v<1?Math.max(0,t-1):t]:v<1&&m>-.3?ICE[Math.max(0,t-1)]:Math.abs(m-.12-sin(u*14)*.3)<.09&&u>.06?'#ffffff':null})),0,0,0);
    // the trunk
    if(!deep)curve(S,[[141,82],...q.trunk],u=>17-u*9.5,SKIN,1,(u,m,t,i)=>i%7<1.3&&m>-.85?SKIN[Math.max(0,t-1)]:u<.34&&Math.abs(m)<.96&&(i+Math.round(m*5))%5<2?FUR[t]:null);
    {const a=q.trunk[3],b=q.trunk[2],d=Math.atan2(a[1]-b[1],a[0]-b[0]);S.blob([[a[0]+cos(d)*2,a[1]+sin(d)*2,4,3.8,SKIN]],1);S.part([[a[0]+cos(d)*4,a[1]+sin(d)*4,SKIN[0]],[a[0]+cos(d)*4+1,a[1]+sin(d)*4,SKIN[0]]],0)}
    // cheeks and the great dome
    over(S,keep('dome'+w,T=>T.blob([[X+2,Y-6,27,27,R,0],[X-7,Y+12,20,18,R,1],[X+14,Y+10,20,20,R,-1]],1,wool(R))),0,0,1);
    if(q.mouth>0)S.blob([[X-6,Y+29,8,3+q.mouth*.5,[RED[0],RED[0],RED[1],RED[2]]]],1);
    // wool on the cheeks, then the near ear
    if(!deep)for(const[a,b,l,z]of[[-6,20,12,5],[-1,22,16,6],[4,23,20,6],[9,22,23,6],[14,20,25,6],[19,17,26,6],[24,12,27,6],[28,6,28,6],[-3,14,12,5],[2,15,16,6],[7,15,18,6],[12,13,20,6],[17,10,20,6],[22,6,20,6],[26,0,20,6]])lock(S,X+a,Y+b,l,z,q.nod*-.12+sin(q.sway+a)*1.2,R);
    // the eye: small, old and patient
    S.blob([[X-9,Y+4,7,6,SKIN]],1);
    S.map({calm:['.hhhhh..','hkkkkkh.','kkabkkk.','.kabkwk.','..kkkk..'],shut:['........','........','kk...kk.','.kkkkk..','........'],wide:['.kkkkk..','kwaabwk.','kwakbwk.','kwaabwk.','.kkkkk..'],angry:['hh......','kkkhh...','kaakkkh.','.kakbwk.','..kkkk..'],hurt:['k....k..','.kk.kk..','...k....','.kk.kk..','k....k..'],soft:['........','..kkkk..','.k....k.','k......k','........']}[q.eye],{k:'#1a1028',a:'#ffc45a',b:'#c87a28',w:'#ffffff',f:R[1],h:R[0]},X-13,Y+1);
    // the near tusk: snapped off short long ago. The smith put three iron bands round it and a gold cap at the root
    if(!deep)over(S,keep('tusk1',T=>{curve(T,[[156,94],[147,104],[135,111],[123,113]],u=>19-u*5,ICE,1,(u,m,t,i)=>{for(const a of[.42,.62,.8])if(Math.abs(u-a)<.052)return Math.abs(Math.abs(m)-.5)<.13&&Math.abs(u-a)<.02?GOLD[3]:IRON[t];const v=(u*40+m*3)%8;if(u>.9)return m<-.2?'#ffffff':ICE[1];return v<1?ICE[Math.max(0,t-1)]:null});for(const[x,y,l,a,w]of[[125,108,13,-158,5],[124,113,8,178,4],[125,117,11,160,5]])T.shard(x,y,l,w,a,ICE,1);
      curve(T,[[162,89],[153,98]],()=>21,GOLD,1,u=>u<.16||u>.84?GOLD[0]:null)}),0,0,1);
    // a mop of wool over the brow
    for(const[a,b,l,z,s]of[[-20,-13,13,5,-3],[-16,-17,16,6,-4],[20,-19,24,6,5],[15,-22,24,6,4],[10,-25,25,6,3],[-11,-21,20,6,-4],[5,-27,26,6,1],[-6,-24,23,6,-3],[0,-26,26,7,-1]])lock(S,X+a,Y+b,l,z,s+sin(q.sway+a)*1.4,R,.3);
    // the ear: small, round and cold, with wool round its edge
    {const e=q.ear,E=[X+15,Y-7],P=[[E[0]-3,E[1]-3],[E[0]+6+e*3,E[1]-7-e*3],[E[0]+15+e*7,E[1]-2-e*4],[E[0]+18+e*8,E[1]+9-e*6],[E[0]+13+e*7,E[1]+20-e*7],[E[0]+5+e*2,E[1]+18-e*3],[E[0]-1,E[1]+8]];pxPoly(S,P,(x,y)=>{const u=(x-E[0]-7-e*4)/(9+e*4),v=(y-E[1]-7+e*3)/13,d=u*u+v*v;return d<.42?(u+v<-.2?SKIN[1]:SKIN[2]):R[u+v<-.3?3:u+v<.6?2:1]},1);for(const[a,b,l]of[[4,16,8],[8,18,8],[12,16,8],[15,10,8]])lock(S,E[0]+a+e*(a*.5),E[1]+b-e*6,l,4.6,e*4,R)}
    // the watch tower between its ears
    over(S,keep('tower'+(q.lit>.4),T=>{win=40;rect(T,X-9,Y-34,22,5,(i,j)=>j<1?WOOD[3]:WOOD[i%4?2:0],1);for(const a of[-8,-2,4,10])T.limb([X+a,Y-30],[X+a+(a<2?2:-2),Y-23],2.4,2.4,WOOD,0);storey(T,{lit:q.lit>.4?1:0},X+2,Y-34,15,8,25,7,8,2)}),0,0,1);
    flag(S,X+13,Y-44,14,q.sway+1,q.surrender>.3?WHITEFLAG:RED,6,11);
    return S}

  function legNear(S,x,top,foot,R){S.blob([[x,top+4,14,17,R],[x-1,(top+foot)/2,13,20,R],[x-1,foot-13,12,12,R]],1,wool(R));S.blob([[x-2,foot-5,14,6.5,SKIN]],1);for(const a of[-11,-5,1])S.blob([[x+a,foot-2,2.8,2.6,[SKIN[1],SKIN[3],'#d8c4b8','#f4e8dc']]],0);
    for(const[a,b,l]of[[-10,-20,13],[-5,-18,14],[0,-19,13],[5,-17,13],[10,-20,14],[-11,-32,16],[-6,-30,17],[-1,-32,16],[4,-30,17],[9,-32,16],[-8,-42,16],[-3,-43,17],[2,-42,16],[7,-43,17],[11,-41,14],[-10,-52,15],[-5,-54,16],[0,-55,16],[5,-54,16],[10,-52,15]])lock(S,x+a,foot+b,l,6.4,0,R)}
  function draw(p){
    used=0;const q={...REST,...p};if(q.far>=1)return sheet().done();
    const S=sheet(),A=sheet(),w=q.white>.5,R=w?SNOWY:FUR,b=q.bob,under=y=>y+q.dy>G+2;
    // the hind legs stay where they are when it rears
    if(!under(86))over(S,keep('hind'+w,T=>{T.limb([272,108],[270,142],22,18,DIM,1);T.blob([[269,145,11,6,DIM]],1);legNear(T,297,112,G,R)}),0,0,0);
    // far front leg, then the body: hindquarters, barrel and the high shoulders
    if(under(96));else if(q.fold<.3&&q.knee<.3){A.limb([214,112],[213+q.step*3,142],22,19,DIM,1);A.blob([[212+q.step*3,145,12,6,DIM]],1)}else{const f=Math.max(q.fold,q.knee);A.limb([216,112],[200,126-q.fold*3],20,17,DIM,1);A.limb([200,126-q.fold*3],[206+q.knee*22,146-f*9],17,14,DIM,1)}
    over(A,keep('body'+w,T=>T.blob([[287,103,31,35,R,0],[248,103,46,35,R,0],[204,90,32,40,R,1],[186,92,18,30,R,0]],1,wool(R))),0,Math.round(b),1);
    // wool, hung in tiers like shingles, the lowest longest
    const lowR=w?[SNOWY[0],SNOWY[0],SNOWY[1],SNOWY[2]]:[FUR[0],FUR[0],FUR[1],FUR[2]];
    [[115,19],[108,19],[100,18],[92,17],[84,16],[76,15],[68,14]].forEach(([y,l],r)=>{for(let i=0;i<30;i++){const x=180+i*4.8+(r%2)*2.4,top=x<200?64:x<230?52+(x-200)*.4:66+(x>290?(x-290)*.9:0),ly=y+fxRand(i,r)*4+b,L=l+fxRand(i,r+9)*6-(r<2&&x>222&&x<276?5:0);if(x>317||under(ly-5)||ly<top+6||x>222&&x<284&&y<98)continue;
        lock(A,x,ly-4,L,6.4,sin(q.sway+i*.35)*1.1+q.shake*(i%2?3:-3),y>104||x>302?lowR:R)}});
    // the near front leg
    if(under(90));else if(q.fold<.3&&q.knee<.3)legNear(A,197-q.step*4,108+b,G-Math.max(0,q.step)*4,R);
    else{const z=Math.max(q.fold,q.knee),k=[180,138-z*12],f=[188+q.knee*24,146-z*(q.knee>q.fold?10:6)];A.blob([[f[0]+4,f[1]+1,9,7.5,SKIN]],1);A.blob([[k[0]+(f[0]-k[0])*.5,k[1]+(f[1]-k[1])*.5,11+q.knee*5,11-q.knee*2,R],[k[0]+2,k[1],13,12,R,2],[k[0]+10,k[1]-14,15,18,R,1]],1,wool(R));for(let i=0;i<3;i++)A.blob([[f[0]+9,f[1]-3+i*3.4,2.6,2.2,[SKIN[1],SKIN[3],'#d8c4b8','#f4e8dc']]],0);for(const[a,c,l]of[[-10,-4,11],[-5,-8,15],[0,-10,17],[5,-10,17],[10,-12,18],[14,-14,18]])lock(A,k[0]+a+3,k[1]+c,l,6.4,0,R)}
    // saddle cloth and girths under the castle, then the castle, its flags apart
    if(!under(98))over(A,keep('cloth',T=>{T.open();for(let x=203;x<=303;x++){const u=(x-253)/50,y1=117-u*u*4+Math.abs(sin(x*.32))*2.4;for(let y=100;y<y1;y++)dot(x,y,y>y1-3?GOLD[y>y1-2?1:2]:(Math.floor((x+y)/7)+Math.floor((x-y+400)/7))%2?RED[1]:RED[2])}T.close(1);for(let i=0;i<9;i++){const x=209+i*11,u=(x-253)/50,y=117-u*u*4;T.limb([x,y],[x,y+6],2.4,3.6,GOLD,1)}}),0,Math.round(b),1);
    const d=Math.round(b+q.cb),fc=t=>q.surrender>t?WHITEFLAG:RED;flag(A,220,47+d,26,q.sway,fc(.2),7,16);flag(A,286,50+d,24,q.sway+1.6,fc(.5),7,16);
    over(A,keep('town'+[Math.round(q.lit*10),q.heat>.2,q.dy<60],T=>castle(T,{...q,lit:Math.round(q.lit*10)/10})),0,d,1);
    if(q.gates>.2)over(A,keep('slits'+(q.gates>.7),T=>{for(let i=0;i<9;i++)rect(T,216+i*9,60,4,3,(a,b)=>q.gates>.7?HOT[b?2:3]:HOT[1],0)}),0,d,0);
    const hh=Math.round(q.heat*4)/4;over(A,keep('hearth'+hh,T=>hearth(T,{heat:hh})),0,d,1);
    // snow lying along its shoulder
    A.open();for(let x=180;x<216;x++){const y=(x<200?58+(200-x)*(200-x)*.045:56+(x-200)*.25)+b,h=3+sin(x*.6)*1.3;for(let j=0;j<h;j++)dot(x,y+j,j<h-1.4?SNOWY[3]:SNOWY[1])}A.close(0);
    // the head, and the rope bridge from its tower to the shoulder
    if(q.dy+q.head[1]<112){const H=headSheet(q),r=rad(q.nod),c=cos(r),s=sin(r),at=(x,y)=>[186+(x-186)*c-(y-88)*s+q.head[0],88+(x-186)*s+(y-88)*c+q.head[1]+b];
    {const a=at(168,40),e=[190,51+b+q.cb];A.open();for(let i=0;i<=26;i++){const t=i/26,x=a[0]+(e[0]-a[0])*t,y=a[1]+(e[1]-a[1])*t+sin(t*Math.PI)*3.4;dot(x,y,WOOD[i%2?2:3]);dot(x,y+1,WOOD[0]);dot(x,y-5,RED[2]);if(i%4===0)for(let j=1;j<5;j++)dot(x,y-j,RED[1])}A.close(0)}
    over(A,Math.abs(q.nod)>.4?sheet().lay(H,q.nod,186,88):H,Math.round(q.head[0]),Math.round(q.head[1]+b),1)}
    if(Math.abs(q.rear)>.4)S.lay(A,q.rear,288,124,1);else over(S,A,0,0,1);
    let O=S;if(q.dy){O=sheet();over(O,S,0,Math.round(q.dy),0,G+1)}
    if(q.away){O=sheet();small(O,S,q.away)}
    const out=O.done();hides(p,(x,y)=>out[y][x]);return out}

  // the arena: a snow plain as wide as the sky, pine woods along its edge, and the green aurora
  const curtain=(x,i)=>i===0?34+sin(x*.026+.6)*16+sin(x*.071)*5:i===1?58+sin(x*.021+3)*13+sin(x*.06+1)*5:22+sin(x*.031+4.4)*10;
  function land({g,p,rand,W,H,G}){
    const sky=['#081428','#0b1d36','#0f2a46','#143a56','#1c4f66','#2c6a78','#4a8a8e'],BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=Math.pow(y/132,1.3)*6,i=Math.floor(b);g[y][x]=sky[Math.min(6,i+((b-i)>.7&&(x+y)%2?1:0))]}
    for(let i=0;i<110;i++)p(rand(i)*W,rand(i,1)*92,i%5?'#4d7c9a':i%3?'#a8d8e0':'#ffffff');
    // curtains of light: bright along the foot, fading upwards in rays, violet at the top
    const A=['#12505a','#1c8468','#3cc47e','#9af0a6'],V=['#2a2f66','#43458a'];
    for(const n of[2,1,0])for(let x=0;x<W;x++){const y0=curtain(x,n),L=(n===0?34:n===1?26:20)*(.7+.5*fxRand(Math.floor(x/3),n)+.25*sin(x*.4)),pw=n===0?1:.72;for(let j=0;j<L;j++){const v=(1-j/L)*pw*(.78+.3*fxRand(Math.floor(x/2),n+5)),d=(BY[(x&3)+((Math.round(y0-j)&3)<<2)]+.5)/16,q=v*4.4+d-1.2,k=Math.floor(q);if(k>=0)p(x,y0-j,A[Math.min(3,k)]);else if(j>L*.55&&d>.62)p(x,y0-j,V[j%3?0:1])}for(let j=1;j<4;j++)if((x+j)%2&&n<2)p(x,y0+j,A[j<2?1:0])}
    // far white mountains with the green light on them
    const ridge=(x,s)=>Math.abs(((x*.021+s)%2+2)%2-1)*17+Math.abs(((x*.057+s*2)%2+2)%2-1)*7;
    for(let x=0;x<W;x++){const t=Math.round(122-ridge(x,.4)),u=ridge(x+2,.4)-ridge(x-2,.4);for(let y=t;y<G;y++)p(x,y,y<t+1?'#d4f4ea':u<0?((x+y*2)%5<1?'#5f9aa8':'#7cb4ba'):((x*2+y)%7<1?'#7cb4ba':'#3f7688'))}
    // the pine woods, three rows deep, snow on their shoulders
    const pine=(x,y,h,c)=>{for(let j=0;j<h;j++){const w=j*.24+(j%5)*.62;for(let a=-w;a<=w;a++)p(x+a,y-h+j,j%5===0&&a<w*.3||j<2?c[2]:a<0?c[1]:c[0])}for(let j=0;j<3;j++)p(x,y+j,c[0])};
    for(let i=0;i<74;i++)pine(i*4.4+rand(i,20)*4,130+rand(i,22)*3,9+rand(i,21)*9,['#235264','#2f6a76','#a8dcd8']);
    for(let x=0;x<W;x++)for(let y=130+Math.round(sin(x*.05)*1.5);y<G;y++)p(x,y,y<134?'#b4e0e0':(x+y)%2&&y<137?'#b4e0e0':'#8cc0cc');
    for(let i=0;i<44;i++){const x=i*7.6+rand(i,23)*7;if(x>66&&x<116&&i%3)continue;pine(x,139+rand(i,24)*3,15+rand(i,25)*15,['#123a4a','#1c5058','#d4f0f0'])}
    for(let x=0;x<W;x++)for(let y=140+Math.round(sin(x*.031+2)*2);y<G;y++)p(x,y,y<142?'#ecfafa':'#bfe2ea');
    for(const[x,h]of[[2,52],[13,40],[26,30],[312,46],[302,30]])pine(x,146,h,['#0c2a3c','#164450','#e8f8fa']);
    // the snow the class stands on, green light lying across it in long low bands
    for(let y=G-5;y<H;y++)for(let x=0;x<W;x++){const e=G-3+Math.round(sin(x/26+2)*1.5+sin(x/9)*.5);if(y<e)continue;const b=sin(x*.02+y*.21)+sin(x*.047-y*.13)*.5;g[y][x]=y===e?'#ffffff':y<e+12?'#eef9fc':b>1.02||b>.86&&(x+y)%2?'#d2f4e4':y<e+30?((x+y)%2&&y>e+27?'#d0e8f4':'#e0f1f9'):((x+y)%2&&y<e+33?'#e0f1f9':'#cbe3f1')}
    for(let i=0;i<70;i++)p(rand(i,3)*W,G+3+rand(i,4)*45,i%3?'#ffffff':'#a8cce4');
    // its old tracks: round pits as big as ponds, coming from far away
    for(const[x,y,r]of[[306,158,9],[284,170,12],[312,184,15],[262,190,16],[232,176,11]])for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j*2.7)/r;if(d<=1)p(x+i,y+j,d>.84?(j<0?'#9cc0de':'#ffffff'):j<-r*.12?'#86b0d4':'#b4d2e8')}
  }

  // ---- the moves
  function film(keys,hold=3){const out=[];let last=REST;   // key: [pose|(k,u)=>pose, ticks, ease ticks, 'out'|'in'|'back', ticks per picture]
    const mix=(a,b,u)=>{const o={};for(const k in b){const x=a[k],y=b[k];o[k]=typeof y==='number'&&typeof x==='number'?x+(y-x)*u:Array.isArray(y)&&Array.isArray(x)?y.map((v,i)=>Array.isArray(v)?v.map((w,j)=>x[i][j]+(w-x[i][j])*u):x[i]+(v-x[i])*u):y}return o};
    for(const[pose,ticks,ease=0,how='out',st=hold]of keys){const from=last;for(let t=0;t<ticks;t+=st){const d=Math.min(st,ticks-t),k=t+d,to={...REST,...(typeof pose==='function'?pose(k,k/ticks):pose)},v=Math.min(1,k/(ease||1)),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*Math.pow(v-1,3)+1.7*Math.pow(v-1,2):1-Math.pow(1-v,3);
        last=u>=1?to:mix(from,to,u);const p=out[out.length-1];if(p&&JSON.stringify(p[0])===JSON.stringify(last))p[1]+=d;else out.push([last,d])}}
    return out}
  const T0=REST.trunk,UP=[[126,90],[112,74],[104,54],[95,36]],ROAR=[[122,94],[104,86],[93,68],[100,52]],COIL=[[128,98],[116,106],[104,102],[110,92]],HANG=[[131,96],[122,106],[116,114],[108,120]],bend=(P,f)=>P.map(([x,y],i)=>{const[a,b]=f(i);return[x+a,y+b]});
  const IL=120,hump=(k,a,b)=>k>a&&k<b?Math.pow(sin((k-a)/(b-a)*Math.PI),.8):0;
  // idle: it breathes, the town rides up and down on it; the trunk swings, and once a round it reaches up and blows the snow off its own nose
  const idle=k=>{const t=k/IL*TAU,r=hump(k,58,94),s=sin(t);return{bob:1-cos(2*t),cb:sin(2*t-1.1)*.7,sway:3*t,nod:sin(2*t-.6)*1.3+r*5,ear:Math.max(hump(k,16,30),hump(k,102,116))*.8,eye:k>40&&k<=45||k>112&&k<=116?'shut':r>.5?'soft':'calm',heat:1+sin(4*t)*.22,mouth:r>.6?2:0,trunk:bend(T0,i=>[(s*4+cos(2*t)*1.5)*i*.6-r*i*3,cos(t)*i*.9-r*i*8])}};
  const HILL={white:1,dy:67,lit:0,heat:0,eye:'shut',nod:-3,trunk:COIL};
  const AW={away:0,step:0,surrender:1,eye:'soft',heat:.8,lit:1};
  const moves={
    // a snowy hill with a sleeping village. The windows light one by one, the hearth is lit, and the hill stands up
    arrive:film([[{...HILL,head:[0,50]},8],[{...HILL,lit:.35},5,5,'back',2],[{...HILL,lit:.82,heat:.3},4,0],[{...HILL,lit:.82,heat:1,dy:64,shake:1},3,0],[(k)=>({...HILL,lit:.82,heat:1,dy:40+(k%4<2?1:0),eye:'soft',shake:k%4<2?1:-1}),12,5,'back',2],[{white:1,dy:0,bob:-1,nod:5,eye:'calm',cb:2},8,7,'out',2],
      [k=>({dy:0,shake:k%4<2?2:-2,nod:k%4<2?7:-5,ear:1,eye:'shut',cb:k%4<2?1:-1,sway:k}),8,0,'out',2],[{nod:13,trunk:UP,mouth:6,ear:.9,eye:'angry',cb:-1,heat:1.4},10,4,'back',3],[idle(0),10,9,'out',5]]),
    idle:film([[k=>idle(k),IL]],5),
    // rears up over the class, town and all, and comes down with everything it weighs
    stamp:film([[{bob:4,nod:-9,eye:'angry',ear:.5,trunk:COIL,cb:1},7,5,'out',3],[{rear:12,fold:1,nod:-1,bob:5,head:[0,5],eye:'angry',ear:1,trunk:ROAR,mouth:5,cb:-1,heat:1.3},11,8,'back',2],[k=>({rear:14+(k%4<2?1:0),fold:1,nod:1,bob:5,head:[0,6],eye:'angry',ear:1,trunk:ROAR,mouth:6,cb:0,heat:1.5}),8,3,'out',2],[{rear:-1,bob:4,nod:-13,eye:'angry',ear:.3,trunk:COIL,cb:3},4,4,'in',2],
      [{bob:5,nod:-14,eye:'shut',ear:.9,trunk:COIL,cb:4,shake:1},3],[{bob:3,nod:-11,eye:'angry',ear:.6,trunk:COIL,cb:-5,shake:-1},4],[{bob:3,nod:-10,eye:'angry',ear:.2,trunk:COIL,cb:0},9],[idle(0),16,12,'out',6]]),
    // the trunk goes up, the hearth rings like a gong, the gates open and the whole town lets fly
    volley:film([[{bob:4,nod:-10,eye:'shut',ear:.2,trunk:COIL,gates:.4,heat:1.2},8,6,'out',3],[{nod:15,bob:-1,trunk:UP,mouth:7,ear:1,eye:'angry',gates:1,heat:1.7,cb:-2},6,4,'back',2],[k=>({nod:15+(k%4<2?1:-1),bob:-1,trunk:bend(UP,i=>[k%4<2?i*.7:0,0]),mouth:7,ear:.8+(k%4<2?.2:0),eye:'angry',gates:1,heat:1.7,cb:k%4<2?2:-1,sway:k*.8}),28,0,'out',2].map((v,i)=>i===4?2:v),
      [{nod:4,mouth:2,trunk:T0,gates:.5,heat:1.2,ear:.3},10,8,'out',5],[idle(0),14,10,'out',4]]),
    hurt:film([[{nod:12,head:[5,-3],eye:'hurt',ear:1,mouth:4,shake:2,cb:4,rear:2,heat:1.8,trunk:UP},3],[{nod:6,head:[3,-1],eye:'hurt',ear:.7,mouth:2,shake:-1,cb:-3,heat:.7,trunk:T0},3],[idle(0),6,5,'out',3]]),
    // it goes down on its front knees, the flags turn white one after another, it bows; then it gets up, turns round and walks home through the snow
    escape:film([[{nod:9,head:[4,-1],eye:'hurt',ear:.9,cb:3,heat:.6,shake:1},5],[{nod:-2,bob:2,eye:'shut',heat:.6,cb:-1},4,3,'out',2],[{knee:1,rear:-8,nod:-7,eye:'shut',heat:.6,trunk:HANG,cb:2},9,7,'in',3],[{knee:1,rear:-8,nod:-7,eye:'shut',heat:.6,trunk:HANG,surrender:.25},6],[{knee:1,rear:-8,nod:-6,eye:'soft',heat:.7,trunk:HANG,surrender:.4,sway:1},5],[{knee:1,rear:-8,nod:-6,eye:'soft',heat:.8,trunk:HANG,surrender:1,sway:2},7],
      [{knee:1,rear:-9,nod:-13,eye:'shut',heat:.8,trunk:HANG,surrender:1,sway:3},7,3],[{surrender:1,eye:'soft',nod:3,heat:.8,sway:4,lit:1},9,8,'out',3],
      [(k,u)=>({...AW,away:Math.ceil(k/4)/11,step:Math.ceil(k/4)%2?1:-1,bob:Math.ceil(k/4)%2?0:2,sway:k*.5}),40,0,'out',4],[{far:1},4]])
  };

  // ---- what is drawn live, over everything
  const poseAt=(mv,k)=>{const L=moves[mv];for(const[p,t]of L){if(k<t)return p;k-=t}return L[L.length-1][0]};
  const TEAL=['#1c8468','#3cc47e','#9af0a6','#e0ffd8'],SMOKE=['#5a7c98','#8fb0c4','#c4dce6'],DUST=['#8fb0dc','#c6def4','#ecf6ff','#ffffff'],FIRE=['#a82a1c','#ee6a22','#ffb63c','#fff2b4'],BLOOM=[['#b01c54','#ff5470','#ffb0a0','#ffffff'],['#1c6cc0','#4cc0ff','#b8f0ff','#ffffff'],['#b06a10','#ffc83c','#fff09c','#ffffff'],['#7a2cb0','#d070ff','#f4c8ff','#ffffff'],['#1c8468','#5ce08c','#c8ffc0','#ffffff']];
  // where a point of the town is in this pose
  const place=(q,x,y)=>{const r=rad(q.rear),c=cos(r),s=sin(r),b=Math.round(q.bob+q.cb);y+=b;return[288+(x-288)*c-(y-124)*s,124+(x-288)*s+(y-124)*c+q.dy]};
  const headAt=(q,x,y)=>{const r=rad(q.nod),c=cos(r),s=sin(r),X=186+(x-186)*c-(y-88)*s+q.head[0],Y=88+(x-186)*s+(y-88)*c+q.head[1]+q.bob,R=rad(q.rear),C=cos(R),Z=sin(R);return[288+(X-288)*C-(Y-124)*Z,124+(X-288)*Z+(Y-124)*C+q.dy]};
  function spike(p,x,y,h,w,lean,u){for(let j=0;j<h*u;j++){const t=(j+h*(1-u))/h*0+j/(h*u),hw=w/2*(1-t);for(let i=-Math.ceil(hw);i<=hw;i++){if(Math.abs(i)>hw+.2)continue;const v=i/(hw+.4);p(x+i+lean*j,y-j,t>.86?'#ffffff':v<-.55?'#ffffff':v<-.05?ICE[2]:v<.5?ICE[1]:ICE[0])}}for(let i=-w*.8;i<=w*.8;i++)p(x+i,y+1,i%3?'#ffffff':DUST[1])}
  function bloom(p,a,x,y,R,ramp,seed){if(a<0||a>22)return;if(a<2){for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)if(i*i+j*j<26-a*6)p(x+i,y+j,'#ffffff');return}
    const e=1-Math.pow(1-Math.min(1,a/10),3),n=26,drop=Math.pow(Math.max(0,a-5),2)*.05;for(const[f,m,z]of[[1,n,0],[.66,15,1],[.34,8,3]])for(let i=0;i<m;i++){const g=i/m*TAU+fxRand(i,seed)*.1+f*2,r=R*f*e,l=a<8?R*f*.5*(1-a/16):a<14?5:2;if(a>17&&(i+a)%2)continue;
      for(let s=0;s<l;s++){const rr=r-s;if(rr<1||a>12&&(i+s+a)%2)break;const x1=x+cos(g)*rr,y1=y+sin(g)*rr+drop*(1-s/R),c=s<2?3:s<l*.45?2:s<l*.8?1:0;p(x1,y1,ramp[z===3?3:Math.max(0,c-(a>14?1:0))]);if(s<2&&a<16&&z<1)p(x1+1,y1,ramp[2])}
      if(a>8&&a<20&&(i+(a>>1))%4===0){const X=x+cos(g)*r,Y=y+sin(g)*r+drop;for(const[u,v]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])p(X+u,Y+v,'#ffffff')}}}
  function arrow(p,x,y,dx,dy,k){const l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l;for(let i=0;i<9;i++)p(x-ux*i,y-uy*i,i>6?RED[2]:WOOD[2]);for(let i=-1;i<10;i++){const w=i<0?1:i<4?2.4:i<7?1.6:.7,z=sin(i*1.3+k*1.7)*(i>3?1.2:.3);for(let m=-w;m<=w;m+=.8){const e=Math.abs(m)/w+i*.13;p(x-ux*(i-2)-uy*(m+z),y-uy*(i-2)+ux*(m+z)-(i>4?1:0),FIRE[e<.55?3:e<1?2:e<1.5?1:0])}}}
  function fx(p,mv,k,T){
    const{star,ring,glint}=T,low=d=>(x,y,c)=>p(x,y+d,c),puff=(_,a,x,y,...z)=>T.puff(low(y-94),a,x,94,...z),bits=(_,a,x,y,...z)=>T.bits(low(G-88),a,x,y-G+88,...z),pose=poseAt(mv,k),q={...REST,...pose},m=veil(pose),B=(x,y,c)=>{if(!hidden(m,x,y))p(x,y,c)},t=k/IL*TAU;
    const call=(tx,ty,a,n)=>{for(let i=0;i<n;i++){const b=a-i*6;if(b<0||b>9)continue;for(let g=-1;g<=1;g+=.05){const r=5+b*4.4,A=-Math.PI*.62+g*.75;p(tx+cos(A)*r,ty+sin(A)*r,DUST[b<5?3:2]);if(b<6)p(tx+cos(A)*(r-1),ty+sin(A)*(r-1),DUST[1])}}};
    // the aurora breathes: brighter rays walk along the foot of the curtains, behind the mammoth
    for(let x=0;x<RAID_W;x++)for(const n of[0,1]){const w=sin(x*.11+(n?2:-3)*t)+sin(x*.043-t);if(w<1.05)continue;const y=curtain(x,n);for(let j=0;j<(w-1)*22;j++)if((x+j)%2||j<3)B(x,y-j,j<2?TEAL[3]:j<8?TEAL[2]:TEAL[1])}
    const flakes=(n,sp,wind,c=DUST)=>{for(let i=0;i<n;i++){const s=1+i%2,y=(fxRand(i,41)*200+k*200*s*sp/IL)%200,x=((fxRand(i,42)*320+sin(t*2+i)*4-k*320*wind*s/IL)%320+320)%320;p(x,y,c[2+(i%2)]);if(i%6===0)p(x+1,y,c[1])}};
    const home=q.dy<20&&!q.away&&!q.far&&!q.white;
    if(q.heat>.2&&!q.away&&!q.far){const[gx,gy]=place(q,GATE[0],GATE[1]),h=q.heat;
      // heat from the hearth: rays of light, and sparks that climb the wall
      for(let i=0;i<12;i++){const a=i/12*TAU+t*2,l=22+sin(k*.4+i*2)*3+h*5;for(let r=19;r<l;r+=2){const x=gx+cos(a)*r,y=gy+sin(a)*r;if(y<G)p(x,y,r<22?HOT[3]:HOT[2])}}
      for(let i=0;i<7;i++){const u=((k/30+fxRand(i,8))%1),x=gx-9+fxRand(i,9)*18+sin(u*7+i)*3,y=gy-12-u*38;if(y<G)p(x,y,u<.4?HOT[3]:u<.75?HOT[2]:HOT[0])}}
    if(!q.away&&!q.far&&q.lit>.3&&q.surrender<2){// smoke from the chimneys of the town
      for(const[a,b,s]of[[208,45,0],[301,60,1],[311,90,2],[283,49,3]]){const[x,y]=place(q,a,b);for(let j=0;j<4;j++){const u=((k/40+j/4+s*.13)%1),r=.8+u*2.8,X=x+u*u*11+sin(u*5+s)*1.5,Y=y-u*24;for(let e=-3;e<=3;e++)for(let d=-3;d<=3;d++)if(d*d+e*e<=r*r&&Y+e<G&&(u<.55||(d+e+Math.round(X+Y)+8)%2))p(X+d,Y+e,SMOKE[d+e<-1?2:d+e<1.6?1:0])}}}
    if(home){// the watchman goes his round along the wall with a lantern; when the ground moves he holds on
      const busy=mv!=='idle',w=busy?.5:k/IL,back=w>.5,x0=busy?mv==='volley'?232:246:218+(w<.5?w*2:2-w*2)*66,[x,y]=place(q,x0,57),d=back?-1:1,jump=mv==='volley'&&k>12&&k<46?Math.abs(sin(k*.8))*2:0,f=(k>>2)%2,X=Math.round(x),Y=Math.round(y-jump);
      for(const[a,b,c]of[[0,0,f?'#1a1430':null],[1,0,f?null:'#1a1430'],[0,-1,'#2c3a7c'],[1,-1,'#2c3a7c'],[0,-2,'#4a62b4'],[1,-2,'#2c3a7c'],[0,-3,'#f0c090'],[1,-3,'#f0c090'],[-1,-4,'#c89048'],[0,-4,'#f0c870'],[1,-4,'#f0c870'],[2,-4,'#c89048'],[0,-5,'#c89048'],[1,-5,'#c89048']])if(c)p(X+a,Y+b,c);
      const lx=X+(d>0?4:-3);if(!busy||mv==='volley'){p(lx,Y-3,WOOD[0]);for(const[a,b]of[[0,-2],[0,-1],[1,-2],[1,-1]])p(lx+a,Y+b,a+b<-1?HOT[3]:HOT[2]);if(k%6<4)for(const[a,b]of[[-2,-1],[3,-2],[0,1],[1,-4]])p(lx+a,Y+b,HOT[1])}}

    if(mv==='idle'){flakes(34,1,1);
      const b=k-70;if(b>=0&&b<24){const[x,y]=headAt({...REST,...idle(74)},94,56);for(let i=0;i<4;i++)puff(p,b-i*2,x-3-i*5-b*.3,y-3-i*4,3+i*.7,DUST,i+3);bits(p,b,x,y,12,DUST,{sp:1.7,up:1.6,life:22,g:.07,seed:5,dir:-1})}
      if(k>18&&k<30||k>104&&k<116){const a=(k>60?k-104:k-18),[x,y]=headAt(q,176,84);bits(p,a,x,y,7,DUST,{sp:.8,up:.5,life:13,seed:k>60?8:7})}}
    if(mv==='arrive'){flakes(34,1,1);
      if(k<34){const b=k<21?0:k-21;for(let x=196;x<319;x++){const e=cl((x-196)/16)*cl((332-x)/30),h=(k<21?6:Math.max(3,9-b*.4))*e+sin(x*.17)*1.6*e+(k>20?(fxRand(x>>2,k>>1)*3):0);for(let j=0;j<h;j++)p(x,G+2-j,j>h-1.5?'#ffffff':j>h-4?DUST[2]:DUST[1])}}
      if(k>8&&k<18)for(let i=0;i<3;i++){const[x,y]=place(q,[226,253,281][i],[58,20,58][i]);glint(p,k-9-i*2,x,y,4,HOT)}
      if(k>=17&&k<21){const[x,y]=place(q,...GATE);star(p,k-17,x,Math.min(y,G-6),12,HOT)}
      if(k>=21&&k<44)for(let i=0;i<9;i++)puff(p,(k-21-(i%4)*3),138+i*22,G-2-(i%2)*5,6+i%3*2,DUST,i);
      if(k>=36)bits(p,k-36,240,70,46,DUST,{sp:4.4,up:2.6,life:26,g:.16,seed:3});if(k>=40)bits(p,k-40,160,60,26,DUST,{sp:3,up:2,life:22,g:.16,seed:9});
      if(k>=36&&k<52)for(let i=0;i<8;i++)puff(p,k-36-(i%3)*2,150+i*22,60+(i*37)%70,8,DUST,i+20);
      if(k>=49&&k<66){const[x,y]=headAt(q,93,34);call(x,y,k-49,2)}}
    if(mv==='stamp'){flakes(34,1,1);const a=k-30;
      if(k>8&&k<30){for(let i=0;i<14;i++){const u=((k-8)/16+fxRand(i,3))%1,x=196+fxRand(i,4)*120,y=70+u*u*82;if(y<G)for(const[d,e]of[[0,0],[1,0],[0,1]])p(x+d,y+e,DUST[2+(i%2)])}
        // its shadow grows over the snow in front of the class
        const s=cl((k-10)/16);for(let y=-9;y<=9;y++)for(let x=-60;x<=60;x++)if(Math.pow(x/60,2)+Math.pow(y/9,2)<s&&(x+y)%2===0)p(172+x,168+y,'#4a6a9c')}
      if(a>=0){if(a<3)for(let i=0;i<22;i++){const g=Math.PI+i/21*Math.PI,l=30+fxRand(i,a)*50;for(let r=16;r<l;r+=1.2)p(196+cos(g)*r*1.5,150+sin(g)*r*.7,'#ffffff')}
        for(let i=0;i<2;i++)ring(p,a-i*3,200,152,10,84,DUST,.24,8);T.crack(p,a,192,96,['#5a86b8','#a8cce4','#ffffff']);
        // the wave: ice bursts up in three rows, running from its feet to the far end of the class, with a crest of snow in front
        for(const[row,y,n,h0]of[[0,154,17,30],[1,172,17,40],[2,195,17,52]])for(let i=0;i<n;i++){const s=1+row*.8+i*.72,b=a-s;if(b<0||b>19)continue;const g=fxRand(i,row+50),u=b<2?.55+b*.25:b<3?1.08:b<13?1:1-(b-13)/7;spike(p,200-i*12.4+g*7-row*3,y+g*3,(h0*(.6+g*.6))*(i%3===1?.62:1),7+row*2+g*4,-.14-g*.16,u);if(b<7)bits(p,b,200-i*12.4,y-6,3,DUST,{sp:1.8,up:2.6,life:10,g:.2,seed:i+row*20})}
        const f=202-a*15;if(f>-50)for(let i=0;i<9;i++){puff(p,2+(i%3),f+i*7-8,150+i*5.4,11-(i%3)*2,DUST,i+a)}
        if(a>16&&a<30)for(let i=0;i<9;i++)puff(p,a-17-(i%3),6+i*23,166+(i%3)*12,6,DUST,i+60);
        for(let i=0;i<5;i++)puff(p,a-(i%3),190+i*25,148,10,DUST,i+80);
        // snow slides off every roof
        bits(p,a-2,253,44,34,DUST,{sp:2.8,up:1.4,life:24,g:.2,seed:12});bits(p,a-3,300,84,16,DUST,{sp:1.4,up:1,life:20,g:.2,seed:13});bits(p,a-2,160,48,16,DUST,{sp:1.8,up:1,life:20,g:.18,seed:14})}}
    if(mv==='volley'){flakes(26,1,1);const[gx,gy]=place(q,...GATE),[tx,ty]=headAt(q,93,34);
      for(let i=0;i<4;i++){const a=k-9-i*8;if(a>=0&&a<14){ring(p,a,gx,gy,16,62,GOLD,1,13);if(a<8)ring(p,a,gx,gy,14,56,HOT,1,8)}}
      if(k===9||k===10)star(p,k-9,gx,gy,26,HOT);
      call(tx,ty,k-13,5);
      // the first flight goes up over the wall; the arrows fall on the class with fire on their heads
      for(let i=0;i<26;i++){const s=12+i*.42+fxRand(i,60)*2,f=11+fxRand(i,61)*4,u=(k-s)/(f*1.5),x0=217+(i%9)*9,x1=10+((i*53)%184),y0=60,y1=156+((i*29)%38);if(u<0)continue;
        if(u<1){const P=v=>[x0+(x1-x0)*v,y0+(y1-y0)*v-150*v*(1-v)*(1.05+fxRand(i,62)*.3)],[x,y]=P(u),[X,Y]=P(Math.max(0,u-.02));arrow(p,x,y,x-X,y-Y,k+i);for(let j=1;j<4;j++){const[a,b]=P(Math.max(0,u-j*.035));if((j+k+i)%2)p(a,b,FIRE[j<2?1:0])}if(u<.12)puff(p,(k-s)*2,x0-2,y0,3,SMOKE.concat('#ffffff'),i)}
        else{const a=k-s-f*1.5;if(a<13){arrow(p,x1,y1,-.35,1,k+i);for(let j=0;j<11-a*.5;j++){const w=(1-j/12)*3.4*(.7+.3*sin(k+j)),o=sin(j*.8+k*1.3+i)*(j*.16);for(let m=-w;m<=w;m++)p(x1+m+o,y1+1-j,FIRE[Math.abs(m)<w*.4&&j<7?3:Math.abs(m)<w*.75?2:j>7?0:1])}if(a<9)bits(p,a,x1,y1-2,4,FIRE,{sp:1.5,up:2,life:9,g:.14,seed:i})}}}
      // fireworks from the keep
      [[44,40,36,0,20],[92,26,32,1,24],[16,84,34,2,27],[70,74,34,3,30],[118,44,30,4,33],[36,30,34,2,37]].forEach(([x,y,R,c,s],i)=>{const a=k-s,[x0,y0]=place(q,238+i*6,52);if(a<0&&a>-8){const u=1+a/8;for(let j=0;j<9;j++){const v=Math.max(0,u-j*.03),X=x0+(x-x0)*v+sin(v*9+i)*2,Y=y0+(y-y0)*v-34*v*(1-v)*4*.5;if(v>0)p(X,Y,j<2?'#ffffff':FIRE[j<4?3:j<6?2:1]);if(j<3&&v>0)p(X+1,Y,FIRE[2])}}
        bloom(B,a,x,y,R,BLOOM[c],i*7+1)})}
    if(mv==='hurt'){flakes(20,1,1);const[gx,gy]=place(q,...GATE);star(p,k,gx,gy,20,HOT);ring(p,k-1,gx,gy,10,44,GOLD,1,9);bits(p,k,gx,gy,20,HOT,{sp:3.4,up:2.4,life:12,g:.2,seed:4});bits(p,k,253,36,24,DUST,{sp:2.6,up:1.6,life:13,g:.22,seed:5});bits(p,k,160,50,10,DUST,{sp:2,up:1.4,life:13,g:.22,seed:6})}
    if(mv==='escape'){const w=cl((k-44)/16);flakes(34+Math.round(w*170),1+Math.round(w),1+Math.round(w));
      if(k>=17&&k<34){for(let i=0;i<6;i++)puff(p,k-18-(i%3),168+i*13,G-2,7,DUST,i);ring(p,k-18,190,152,6,70,DUST,.25,12)}
      if(k<16){const[gx,gy]=place(q,...GATE);bits(p,k,gx,gy,18,HOT,{sp:2.6,up:2,life:14,g:.18,seed:9});bits(p,k-9,253,40,24,DUST,{sp:2.4,up:1,life:16,g:.2,seed:15})}
      for(const[s,x,y]of[[24,223,26],[24,166,32],[36,290,30]]){const a=k-s;if(a>=0&&a<9){const[X,Y]=place(q,x,y);glint(p,a,X,Y,6,DUST);bits(p,a,X,Y,6,WHITEFLAG,{sp:1.2,up:1.2,life:9,seed:s+x})}}
      // the storm closes in while it turns round
      if(k>=42&&k<66){const x0=336-(k-42)*25;for(let y=0;y<RAID_H;y++){const e=x0+sin(y*.07+k*.3)*14+sin(y*.19)*6-y*.12,a=Math.max(0,Math.floor(e)),b=Math.min(RAID_W-1,Math.floor(e+286));const R1=y>>1,L=46+fxRand(R1,80)*80,o=fxRand(R1,81)*L+k*(17+fxRand(R1,82)*14),l1=L*(.25+fxRand(R1,83)*.35),h=fxRand(y,84);for(let x=a;x<=b;x++){const d=Math.min((x-e)/40,(e+286-x)/60),v=(x+(y>>2)*3+o)%L;if(d<1&&d<((x*7+y*13)%17)/17-(v<l1?.25:0))continue;p(x,y,v<l1?(v<4||h>.55?DUST[2]:'#ffffff'):v<l1+9?DUST[2]:h>.62?DUST[0]:DUST[1])}}}
      if(k>=60){const g=k-60;for(let i=0;i<46;i++){const x=((fxRand(i,71)*380-g*(9+fxRand(i,72)*7))%380+380)%380-30,y=fxRand(i,73)*196,l=6+fxRand(i,74)*12;for(let j=0;j<l;j++)p(x+j,y+j*.16,DUST[i%3?3:2])}
        // its windows can be seen for a long time
        const n=Math.max(0,Math.min(1,(k-66)/34)),[cx,cy,s]=away(q.away||1);if(k<108)for(let i=0;i<9;i++){if(k>100&&(i+(k>>1))%3)continue;const[a,b]=[[252,91],[244,60],[262,60],[250,43],[256,30],[299,73],[309,85],[193,54],[159,40]][i],x=cx-(a-212)*s,y=cy-(G-b)*s;if(k>94||(i+k)%5)p(x,y,HOT[i%3?2:3]);if(s<.6&&i%2===0)p(x+1,y,HOT[2])}}}
  }

  RAIDS.mammoth={draw,mask:veil,weak:GATE,gone:110,hits:{stamp:30,volley:36},moves,land,fx};
}
