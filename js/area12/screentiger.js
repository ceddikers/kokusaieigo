'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The tiger of the folding screen. The painter who made him had never seen a tiger. He had a cat, and a rug. So this is what came out: a
// terrible beast with the heart, the eyes and the manners of a cat. Where he is out of the gold he is alive; where he is not, he is flat paint.
// arrive: a shut screen hops in and opens: clack, clack, clack. A nice old picture. Nothing happens. Then one painted eye moves.
// idle:   he breathes, his painted tail swings. A painted butterfly comes out of the gold too, and sits down on his nose.
// pounce: he goes back into the paint, flat, and there he crouches and wiggles. Then all of him comes out at once. His white shape is left behind.
// jaws:   inside the picture he comes nearer and nearer until the screen is only face. The screen folds, falls on its side, and it has teeth.
// hurt:   he is knocked back into the picture.
// escape: he pulls himself in and shuts the screen after him, all but the tail.
{
  const C={fur:['#8c3410','#d8661a','#f8983a','#ffd07c'],white:['#a48c94','#e0d0c4','#fdf4e4','#ffffff'],gold:['#a8741c','#d09a2c','#e8bc48','#f8dc80','#fff4c0'],lac:['#0e0a18','#2a1c34','#5c4468'],brass:['#8a5418','#d89a34','#ffe08c','#fff8d0'],silk:['#143c4c','#1f6470','#3a94941'.slice(0,7)],red:['#6c1028','#b8283c','#e8505c','#ff9c98'],pink:['#a83c50','#e87884','#ffb0ac'],ink:'#1a1220',bam:['#1c5440','#2f8058','#68ac68'],rock:['#28586c','#3c8480','#78b090'],eye:['#c86c08','#ffc424','#fff08c']};
  const G=BG_,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const kept={},keep=(id,f)=>kept[id]||(kept[id]=f());
  const tube=(T,P,ramp,sep,paint)=>{const o=new Map();for(let j=0;j<P.length-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,L=Math.sqrt(l2),w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=(y+80)*600+x+100,q=o.get(k);if(q&&q[3]<=d)continue;const l=-.45*ex-.68*ey+.58*Math.sqrt(1-d),n=l>.82?3:l>.34?2:l>-.08?1:0;o.set(k,[x,y,paint&&paint(x,y,n,(j+t)/(P.length-1),(ey*dx-ex*dy)/L)||ramp[n],d])}}
    T.part([...o.values()],sep)};
  const knee=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],D=Math.hypot(dx,dy)||1,d=Math.min(l1+l2-.5,Math.max(Math.abs(l1-l2)+.5,D)),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q));return[a[0]+dx/D*q-dy/D*h*s,a[1]+dy/D*q+dx/D*h*s]};

  // ---- his face. Round eyes, because the cat was looking at a fish when it was painted
  const EK={k:C.ink,o:C.eye[0],y:C.eye[1],l:C.eye[2],w:'#ffffff'};
  const EYE={see:['..kkkkkk..','.kllyyyok.','klyyyyyyok','kykkyyyyok','kykkyyyyok','kyyyyyyyok','.kyyyyook.','..kkkkkk..'],angry:['kkk.......','kkkkkk....','klykkkkkk.','kykkyykkkk','kykkyyyyok','kyyyyyyyok','.kyyyyook.','..kkkkkk..'],wide:['..kkkkkk..','.kwwwwwwk.','kwwwwwwwwk','kwwwkkwwwk','kwwwkkwwwk','kwwwwwwwwk','.kwwwwwwk.','..kkkkkk..'],
    cross:['..kkkkkk..','.kllyyyok.','klyyyyyyok','kyyyyyyyok','kyyyyyykkk','kyyyyyykkk','.kyyyyook.','..kkkkkk..'],shut:['..........','..........','..........','k........k','kk......kk','.kkkkkkkk.','...kkkk...','..........'],hurt:['..........','kkk.......','.kkkk.....','...kkkkk..','...kkkkk..','.kkkk.....','kkk.......','..........'],
    back:['..kkkkkk..','.kllyyyok.','klyyyyyyok','kyyyyykkok','kyyyyykkok','kyyyyyyyok','.kyyyyook.','..kkkkkk..'],up:['..kkkkkk..','.klykkyok.','klyykkyyok','kyyyyyyyok','kyyyyyyyok','kyyyyyyyok','.kyyyyook.','..kkkkkk..'],smug:['..........','.kkkkkkkk.','kkkkkkkkkk','kykkyyyyok','kykkyyyyok','.kyyyyook.','..kkkkkk..','..........'],down:['..kkkkkk..','.kllyyyok.','klyyyyyyok','kyyyyyyyok','kykkyyyyok','kykkyyyyok','.kyyyyook.','..kkkkkk..']};
  const flip=r=>r.map(s=>[...s].reverse().join(''));
  const HW=64,HH=62,head=(eye,jaw,tong,ear)=>keep('h'+[eye,jaw,tong,ear],()=>{const T=pxSheet(HW,HH),x=32,y=30,st=(a,b,l,w,g)=>T.shard(x+a,y+b,l,w,g,[C.ink,C.ink,C.ink,C.ink],0);
    for(const[a,g]of[[-11,-1],[12,1]]){T.blob([[x+a+g*ear*.3,y-12+ear*.8,5.6,5.8-ear*.35,C.fur]],1);T.blob([[x+a-g*.4,y-10.6+ear*.8,3,3.4-ear*.2,[C.fur[0],C.pink[0],C.pink[1],C.pink[2]]]],0)}
    // the ruff
    for(const[a,b,l,w,g]of[[11,6,12,8,12],[11,2,11,7,-12],[9,10,12,8,38],[-10,8,10,7,158],[-11,4,9,6,184],[-7,11,10,8,128],[5,12,11,8,64],[-2,12,10,9,96]])T.shard(x+a,y+b,l,w,g,C.white,1);
    T.blob([[x,y,16.4,13.4,C.fur],[x+2,y+5,14,9,C.fur,-3]],1);
    T.blob([[x+11.5,y+6,5.4,5.4,C.white],[x-11.5,y+6.4,3.6,4.8,C.white]],0);
    // brush marks
    for(const[a,b,l,w,g]of[[-2,-12.6,8,2.8,90],[-7,-10.6,11,2.6,-4],[-6,-7.6,9,2.6,2],[-9,-11,5,2.4,200],[7,-10,6,2.4,-20],[16.4,-3,8,3,186],[17,1,7,2.8,180],[16,8.6,8,2.6,196],[-16,-2,4,2.6,0],[-15.6,8,4,2.4,-14]])st(a,b,l,w,g);
    // the light over the eyes, and the eyes
    T.blob([[x-9.4,y-6,4.4,3,C.white],[x+6.4,y-6,5,3,C.white]],0);
    const hurt=eye==='hurt',E=EYE[eye],E2=/hurt|cross|shut|angry/.test(eye)?flip(E):E,ey=y-5;T.map(E.map(r=>r.slice(eye==='cross'?0:0)),EK,x-15,ey);T.map(E2,EK,x+1,ey);if(!/hurt|shut|smug/.test(eye))T.part([[x-13,ey+1,'#ffffff'],[x-12,ey+1,'#ffffff'],[x-13,ey+2,'#ffffff'],[x+3,ey+1,'#ffffff'],[x+4,ey+1,'#ffffff'],[x+3,ey+2,'#ffffff']],0);
    // mouth: everything a cat has, but more of it
    const mx=x-3.5,my=y+7;
    if(jaw>0){const j=jaw;T.blob([[mx,my+4+j,7.6,4.6,C.white]],1);const o=[];for(let b=0;b<=j+4;b+=.5)for(let a=-7;a<=7;a+=.5){const e=(a/7)**2+((b-j*.4)/(j*.7+2.6))**2;if(e<=1)o.push([mx+a,my+1+b,b>j*.72+1&&Math.abs(a)<4.4?C.red[b>j*.72+2.4?2:3]:e>.72?C.red[1]:'#4c0c20'])}T.part(o,1);
      for(const[a,b,l,g]of[[-5,2,4.6,90],[4.2,2,4.6,90],[-3.8,j+4,3.6,-90],[3.2,j+4,3.6,-90]])if(l<j+4)T.shard(mx+a,my+b,Math.min(l,j+1),2.8,g,['#c8b8b0','#fff8e8','#fff8e8','#ffffff'],0)}
    T.blob([[mx-4.6,my,5.8,4.6,C.white],[mx+4.2,my+.2,6.2,4.8,C.white]],1);T.part([[0,-1],[0,0],[0,1],[0,2],[-1,3],[1,3]].map(([a,b])=>[mx+a,my+b,C.ink]),0);
    for(const[a,b]of[[-7,0],[-5,2],[-7.5,2],[5,0],[7,1],[5,2.4]])T.part([[mx+a,my+b,C.white[0]]],0);
    T.map(['.kkkkkk.','kpqqqppk','.krpprk.','..kkkk..'],{k:C.ink,p:C.pink[1],q:C.pink[2],r:C.pink[0]},Math.round(mx)-4,Math.round(my)-6);
    if(tong)T.map(tong>1?['.kkkk.','krsssk','krsssk','.krsk.','..kk..']:['kkkk','ksrk','.kk.'],{k:C.ink,r:C.red[2],s:C.red[3]},Math.round(mx)-(tong>1?6:2),Math.round(my)+2);
    // whiskers
    for(const[a,b,dx,dy]of[[-9,0,-9,-3],[-9,2,-9,1],[9,1,11,-3],[9,3,11,1.5]]){const o=[];for(let i=0;i<=11;i++){const u=i/11;o.push([mx+a+dx*u,my+b+dy*u+u*u*2.6,'#ffffff'])}T.part(o,1)}
    return T.done()});

  // ---- all of him, on a sheet of his own; the shoulder stands over x=tx
  const SW=250,TX0=24;
  const beast=p=>{const{tx,ty,rt,arch,hd,ha,eye,jaw,tong,ear,nf,ff,nh,fh,tail,tw,br}=p,T=pxSheet(SW,118),X=tx+TX0,Y=G-36-ty,ra=rad(rt),c=Math.cos(ra),s=Math.sin(ra),tr=(a,b)=>[X+22+(a-22)*c-b*s,Y+(a-22)*s+b*c];
    const FF=C.fur.map((q,i)=>C.fur[Math.max(0,i-1)]),sh=tr(1,2),hp=tr(47,1);
    const leg=(a,foot,hind,far)=>{const F=[X+foot[0],G-4-ty*0-foot[1]],R=far?FF:C.fur,band=(x,y,n,t,v)=>t>.86?C.white[far?Math.max(0,n-1):n]:(t*(hind?6.6:6)+v*.3+9)%1<.17+.17*t&&t>.07&&v*(hind?-1:1)<.7?C.ink:null;
      if(hind){const k=knee(a,[F[0]+3,F[1]-9],15,13,1),h=[F[0]+4,F[1]-8];tube(T,[[a[0],a[1],11],[k[0],k[1],8],[h[0],h[1],5],[F[0],F[1],4.6]],R,1,band)}
      else{const k=knee(a,F,16,16,-1);tube(T,[[a[0],a[1],9.6],[k[0],k[1],6.8],[F[0],F[1]-1,5.6]],R,1,band)}
      T.blob([[F[0]-3,F[1]+.4,7.4,4.6,far?[C.white[0],C.white[0],C.white[1],C.white[2]]:C.white]],1);T.part([[-5,1],[-5,2],[-5,3],[-1,1],[-1,2],[-1,3]].map(([u,v])=>[F[0]-1+u,F[1]+v,C.white[0]]),0);if(!far)T.part([[-10,3],[-10,4],[-6,4],[-6,5],[-2,4],[-2,5]].map(([u,v])=>[F[0]+u,F[1]+v,C.ink]),0)};
    // tail
    {const b=tr(58,-6),P=[[b[0]-6,b[1]+2,4.6]];let a=rad(tail[0]),x=b[0],y=b[1];for(let i=0;i<9;i++){P.push([x,y,4.2-i*.1]);a+=rad(tail[1]+Math.sin(tw+i*.6)*tail[2]);x+=Math.cos(a)*5.4;y+=Math.sin(a)*5.4}tube(T,P,C.fur,1,(x,y,n,t,v)=>t>.9?C.ink:(t*8.4+v*.12)%1<.36?C.ink:v>.5?C.white[n]:null)}
    leg(tr(4,6),ff,0,1);leg(tr(44,6),fh,1,1);
    const L=48,B=[[...tr(-4,-1),13.4+br*.4],[...tr(8,-.6),14.6+br],[...tr(24,1-arch),13.4+br],[...tr(40,-.4-arch*.7),13.6+br*.5],[...tr(50,1),12.4]];
    tube(T,B,C.fur,1,(x,y,n,t,v)=>{if(v>.52)return C.white[n];const q=(t*7.4-v*.16+Math.sin(t*23)*.08+9)%1,w=.36-.36*Math.max(0,v+.2)-(Math.floor(t*7.4)&1?.12*(v>-.2?3:0):0);return q<w?C.ink:null});
    leg(tr(47,5),nh,1,0);leg(tr(3,5),nf,0,0);
    // chest and head
    const h=[X-19+hd[0],Y-8+hd[1]];tube(T,[[...tr(0,-1),13],[mix(X,h[0]+4,.62),mix(Y,h[1]+3,.62),12.4]],C.fur,0,(x,y,n,t,v)=>v<-.2?C.white[n]:null);
    const g=head(eye,jaw,tong,ear),r=-rad(ha),co=Math.cos(r),si=Math.sin(r),o=[];for(let b=-34;b<=36;b++)for(let a=-34;a<=34;a++){const u=Math.round(32+a*co-b*si),v=Math.round(30+a*si+b*co),k=g[v]&&g[v][u];if(k)o.push([h[0]+a,h[1]+b,k])}T.part(o,1);
    return{g:T.done(),h}};
  // what every colour becomes when it is only paint
  const FLAT=new Map();{const put=(r,f)=>r.forEach((c,i)=>FLAT.set(c,f[i]));put(C.red,['#7c3034','#a84c44','#c06a58','#d08a74']);put(C.pink,['#a45c4c','#c88468','#d89c80']);put(C.fur,['#c87c34','#e09a48','#e09a48','#e8ac5c']);put(C.white,['#dcc890','#f6ecc8','#f6ecc8','#fbf4dc']);put(C.eye,['#b47820','#f0cc58','#f0cc58']);FLAT.set('#ffffff','#f4e8c0')}
  const INKF='#5a3c34',flat=c=>FLAT.get(c)||INKF;

  // ---- the picture without him: gold leaf in squares, bamboo, a rock. Old, and a little rubbed
  const PW=100,PH=78,PIC=keep('pic',()=>{const g=[];for(let y=0;y<PH;y++){g.push([]);for(let x=0;x<PW;x++){const i=x/9.2|0,j=y/9.6|0,sx=x%9.2<1,sy=y%9.6<1,n=fxRand(i*7+j*31,3);g[y].push(sx||sy?(fxRand(x*3+y*5,8)>.25?3:2):fxRand(x+y*100,4)>.985?1:n>.8?3:2)}}
    const s=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(g[y]&&x>=0&&x<PW)g[y][x]=c};
    for(let x=0;x<PW;x++){const h=6+5*Math.sin(x*.07+1)+2*Math.sin(x*.31);for(let y=PH-h;y<PH;y++)s(x,y,y<PH-h+1.2?'#c89a40':(x+y*2)%7===0?'#b0863c':'#bf9440')}
    const cane=(x,l,w,sd)=>{for(let y=0;y<PH-6;y++){const X=x+Math.sin(y*.03+sd)*2+l*y;for(let a=0;a<w;a++)s(X+a,y,y%15<1?C.bam[0]:a<w*.4?C.bam[2]:C.bam[1])}},lf=(x,y,n,a)=>{for(let i=0;i<n;i++){const u=i/n,w=Math.sin(Math.min(1,u*1.4+.15)*3.1)*1.9;for(let d=-w;d<=w;d+=.5)s(x+Math.cos(a)*i-Math.sin(a)*d,y+Math.sin(a)*i+Math.cos(a)*d,d<0?C.bam[1]:C.bam[0])}};
    cane(8,.03,5,0);cane(17,-.02,3.4,2);cane(85,.02,4.4,1);cane(92,-.03,3,3);
    for(const[x,y]of[[12,8],[20,17],[5,24],[84,6],[92,16],[78,12],[30,6]])for(const a of[.5,1.1,1.8,2.5])lf(x,y,10+(x+a*7)%4,a);
    for(let i=0;i<340;i++){const u=fxRand(i,21)*34,x=56+u,h=(1-Math.pow((u-17)/17,2))*13;s(x,PH-2-fxRand(i,22)*h,C.rock[fxRand(i,23)*h>h*.6?2:i%3?1:0])}
    return g});
  // the same face, when it is as big as the screen
  const NEAR=()=>keep('near',()=>{const T=pxSheet(PW+4,PH+4),x=50,y=36,F=['#c87c34','#e09a48','#e8ac5c','#f0c078'],W=['#dcc890','#f0e2b8','#fbf4dc','#fffbea'],K=INKF,o=[];for(let b=0;b<PH+4;b++)for(let a=0;a<PW+4;a++)o.push([a,b,F[(a+b*2)%23<1?0:b<12?1:2]]);T.part(o,0);
    const st=(a,b,l,w,g)=>T.shard(x+a,y+b,l,w,g,[K,K,K,K],0);for(const[a,b,l,w,g]of[[0,-36,22,9,90],[-15,-30,32,6,-3],[-12,-21,26,5,3],[-22,-34,15,6,232],[24,-34,15,6,-50],[50,-20,20,8,186],[51,-4,17,7,178],[50,14,22,7,190],[50,28,18,6,205],[-50,-20,18,8,-6],[-51,-4,13,7,2],[-50,14,16,7,-10],[-50,28,16,6,-25]])st(a,b,l,w,g);
    T.blob([[x-24,y-19,15,7,W],[x+24,y-19,15,7,W]],0);
    for(const s of[-1,1]){const e=x+s*24,f=y-3,q=[];for(let b=-16;b<=16;b++)for(let a=-17;a<=17;a++){const d=(a/16.4)**2+(b/14.4)**2;if(d>1)continue;const r=Math.hypot(a+3,b-1),lid=b<-7+a*s*-.32;q.push([e+a,f+b,lid||d>.84?K:r<4.6?K:r<6.4?'#b47820':d>.62&&a+b>4?'#d8a838':a+b<-10?'#fbeea8':'#f0cc58'])}T.part(q,0);T.part([[-8,-4],[-7,-4],[-8,-3],[-7,-3],[-6,-4],[-8,-2]].map(([a,b])=>[e+a,f+b,'#fffbea']),0)}
    {const q=[];for(let b=0;b<=26;b++)for(let a=-22;a<=22;a++)if((a/22)**2+((b-6)/18)**2<1)q.push([x+a,y+24+b,b>12&&Math.abs(a)<13?'#c06a58':'#5c2828']);T.part(q,1);for(const s of[-1,1]){T.shard(x+s*15,y+27,16,8,90,W,1);T.shard(x+s*6,y+27,7,5,90,W,1)}}
    T.blob([[x-14,y+19,17,11,W],[x+14,y+19,17,11,W]],1);for(const[a,b]of[[-20,16],[-13,19],[-22,22],[-15,25],[20,16],[13,19],[22,22],[15,25]])T.part([[x+a,y+b,K],[x+a+1,y+b,K]],0);pxPoly(T,[[x-10,y+5],[x+10,y+5],[x+7,y+11],[x,y+16],[x-7,y+11]],(a,b)=>b<y+8?'#e8b49c':'#c88468',1);T.part([0,1,2,3,4,5,6].flatMap(i=>[[x,y+16+i,K],[x+1,y+16+i,K]]),0);
    for(const s of[-1,1])for(const[b,d]of[[14,-9],[19,-1],[24,7]]){const q=[];for(let i=0;i<30;i++){const u=i/30;for(let w=0;w<(u<.6?2:1);w++)q.push([x+s*(20+i),y+b+d*u+u*u*3+w,'#fffbea'])}T.part(q,1)}
    return T.g});
  const TONE=[[C.gold[0],C.gold[1],C.gold[2],C.gold[3]],['#8c5c18','#b07c24','#cc9a34','#dcb452']];
  const FLY=[['bbb...bbb','boob.boob','bobbkbbob','.bbbkbbb.','..bokob..','.bob.bob.','.bb...bb.'],['.bb...bb.','.bob.bob.','.bobkbob.','..bbkbb..','..bokob..','..bb.bb..','..b...b..'],['...b.b...','...b.b...','...bkb...','...bkb...','...bkb...','....k....','.........']];
  // the empty place he leaves in the picture
  const HOLE=()=>keep('hole',()=>beast({...ONE,...CROUCH}).g);

  // the screen: four panels, x0 its left edge, w how wide each is
  const screen=(S,p,A)=>{const{ox,w,dep,bare,zoom,cut,rip,fly,oy}=p,E=[ox];for(const q of w)E.push(E[E.length-1]+q);const set=(x,y,c)=>{if(x>0&&x<S.W-1&&y>0&&y<S.H-1)S.g[y][x]=c},top=G-77,H=77;const full=[0,25,50,75,100],hole=bare?HOLE():null;
    const px=x=>x+98; // picture column to stage column of the beast
    for(let i=0;i<4;i++){if(w[i]<.6)continue;const near=i%2===0,d=dep*(1-Math.min(1,w[i]/25)*.35);for(let x=Math.ceil(E[i]);x<E[i+1];x++){const u=(x-E[i])/w[i],bk=near?u:1-u,y0=top+bk*d,y1=G+1-bk*d,U=full[i]+u*25,edge=Math.min(x-E[i],E[i+1]-1-x);
      for(let y=Math.ceil(y0);y<=y1;y++){const v=(y-y0)/(y1-y0),V=v*H,m=Math.min(V,H-V);let c;
        if(edge<1||m<1.6)c=C.lac[edge<1&&x-E[i]<1?2:m<.8&&V<2?2:near?1:0];
        else if(m<3)c=C.lac[0];
        else if((i===0&&x-E[i]<4)||(i===3&&E[i+1]-1-x<4)||m<7){c=(x+y)%4===0||(x-y+400)%4===0?C.brass[near?1:0]:C.silk[near?1:0]}
        else{let q=PIC[Math.min(PH-1,V|0)][Math.min(PW-1,U|0)];c=typeof q==='number'?TONE[near?0:1][q]:near?q:pxMid(q);
          const bx=Math.round((zoom===1?px(U):(px(U)-150)/zoom+p.fx)+TX0),by=Math.round(zoom===1?top+V:(top+V-58)/zoom+p.fy);
          if(rip>0){const e=Math.hypot((px(U)-cut)*1.25,top+V-(G-34));for(const r of[rip,rip-7,rip-14])if(r>6&&Math.abs(e-r)<1.1&&rip<62)c=C.gold[e<r?4:0]}
          if(hole){const z=hole[by]&&hole[by][bx];if(z)c=FLAT.has(z)?(near?'#fbf6e8':'#e4dcc8'):(bx+by)%3?'#c8b48c':c}
          if(zoom>1.5){const r=zoom/2.9,a=Math.round(50+(U-50)/r),b=Math.round(39+(V-39)/r),e=NEAR();const z=e[b]&&e[b][a];if(z&&(r>.98||((a-50)/50)**2+((b-39)/40)**2<1))c=near?z:pxMid(z);set(x,y,c);continue}
          const z=A&&A[by]&&A[by][bx];if(z&&(zoom!==1||px(U)>=cut))c=near?flat(z):pxMid(flat(z))}
        set(x,y,c)}}}
    // brass on the corners
    for(let i=0;i<4;i++){if(w[i]<6)continue;const near=i%2===0,d=dep*(1-Math.min(1,w[i]/25)*.35);for(const[x,bk]of[[E[i]+1,near?0:1],[E[i+1]-2,near?1:0]])for(const[y,g]of[[top+bk*d+1,1],[G-bk*d-1,-1]]){const s=x<E[i]+4?1:-1;S.part([[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[0,2],[0,3]].map(([a,b])=>[x+a*s,y+b*g,C.brass[a+b<1?3:a+b<2?2:1]]),0)}}
    return E};
  const _mid={},pxMid=c=>_mid[c]||(_mid[c]='#'+[1,3,5].map((i,k)=>Math.round(parseInt(c.slice(i,i+2),16)*[.86,.8,.76][k]).toString(16).padStart(2,'0')).join(''));

  // ---- the screen on its side, with teeth: two jaws, each of two panels
  const JL=70,JT=25,JAW=up=>keep('jaw'+up,()=>{const T=pxSheet(JL+2,JT+2),o=[];for(let y=0;y<JT;y++)for(let x=0;x<JL;x++){const m=Math.min(x,JL-1-x,y,JT-1-y),fold=Math.abs(y-(JT>>1))<1,lip=!up&&x>30&&Math.abs(y-7-Math.sin((x-30)/9)*1.6)<.8,lit=up?y>JT/2:y<JT/2;let c;if(m<1)c=C.lac[2];else if(m<2.4||fold)c=C.lac[fold?1:0];else if(m<4.2)c=(x+y)%4===0||(x-y+400)%4===0?C.brass[1]:C.silk[1];
        else{const st=(x*.13+Math.sin(y*.24)*.35+.2)%1<.3&&x<44&&(up?y>6:y<20),wh=up?x>45&&y<13||x<30&&y<8:y<9||x>48;c=lip?C.pink[0]:st&&!wh?C.ink:wh?C.white[lit?2:1]:C.fur[lit?2:1];if(fxRand(x+y*80,3)>.985)c=C.gold[3]}
        o.push([x+1,y+1,c])}T.part(o,0);
      if(up){T.blob([[34,16,8.6,6.4,C.white]],0);T.map(['..kkkkkkkkk..','.kllyyyyyyok.','kllyyyyyyyyok','klyyyyyykkyok','klyyyyykkkkok','klyyyyykkkkok','kyyyyyyykkyok','.kyyyyyyyook.','..kkkkkkkkk..'],EK,27,11);const b=[];for(let i=0;i<15;i++)for(let j=0;j<3;j++)b.push([27+i,21-i*.32+j,C.ink]);T.part(b,0);for(const[x,y]of[[50,8],[54,10],[53,5],[58,7]])T.part([[x,y,C.white[0]],[x+1,y,C.white[0]]],0);T.blob([[66,17,5,5,[C.pink[0],C.pink[1],C.pink[2],'#ffe0d8']]],1)}
      return T.g});
  const slab=(S,tex,x,y,a,s,sep=1)=>{ // local: l runs from the hinge to the tip (left), h away from the mouth (s=-1 up, 1 down)
    const g=rad(a),ux=-Math.cos(g),uy=Math.sin(g)*s,nx=s<0?-uy:uy,ny=s<0?ux:-ux,o=[];for(let Y=Math.floor(y-86);Y<=y+60;Y++)for(let X=Math.floor(x-JL-12);X<=x+24;X++){const dx=X-x,dy=Y-y,l=dx*ux+dy*uy,h=dx*nx+dy*ny;if(l<0||l>=JL||h<0||h>=JT)continue;const c=tex[1+(h|0)][1+(l|0)];if(c)o.push([X,Y,c])}S.part(o,sep)};
  const jaws=(S,p)=>{const{jx,jy,jo,chew}=p,up=jo,dn=jo*.42,at=(l,s)=>{const g=rad(s<0?up:dn);return[jx-Math.cos(g)*l,jy+Math.sin(g)*l*s]};
    // the red silk inside
    if(jo>5){const a=at(50,-1),b=at(50,1);pxPoly(S,[[jx+2,jy],a,[mix(a[0],b[0],.5)+16,mix(a[1],b[1],.5)],b],(x,y)=>{const u=(jx-x)/46;return u<.3?'#3c0a1c':(Math.floor((y-jy)/(1+u*3))&3)===0?C.red[0]:C.red[1]},1);
      const t0=at(8,1),t1=at(34,1),t2=at(54,1);tube(S,[[t0[0],t0[1]-3,5],[t1[0],t1[1]-7-chew,5.6],[t2[0],t2[1]-7+chew*2,4.6],[t2[0]-7,t2[1]-3+chew*2,3]],C.red,1,(x,y,n,t,v)=>Math.abs(v)<.14&&t<.9?C.red[1]:null)}
    const IV=['#c0a898','#f0e4d0','#fffaf0','#ffffff'];
    for(const[l,n,w]of[[62,17,9],[50,8,6],[42,8,6],[34,8,6],[26,7,6]]){const q=at(l,-1),r=at(l-5,1);S.shard(q[0],q[1]-2,n+1,w,90+up*.5,IV,1);S.shard(r[0],r[1]+2,n*.86+1,w,-90-dn*.5,IV,1)}
    slab(S,JAW(1),jx,jy,up,-1);slab(S,JAW(0),jx,jy,dn,1);
    if(jo<12){const q=at(61,-1),r=at(53,1);S.shard(q[0],q[1]-3,17,9,90,IV,1);S.shard(r[0],r[1]+3,12,7,-90,IV,1)}
    S.blob([[jx,jy,5.6,5.6,C.brass]],1);S.blob([[jx,jy,2.2,2.2,[C.brass[0],C.brass[0],C.brass[1],C.brass[1]]]],0)};

  function draw(p){
    const{gone,big,cut,rot,hop,ox,w,on,fly}=p,S=bossSheet();if(gone)return S.done();
    if(big){jaws(S,p);return clipGround(S).done()}
    const B=on?beast(p):null,D=rot||hop?bossSheet():S;if(B){p={...p,fx:B.h[0]-TX0,fy:B.h[1]}}
    screen(D,p,B&&B.g);
    if(D!==S){const cx=ox+w.reduce((a,b)=>a+b)/2,a=-rad(rot),c=Math.cos(a),s=Math.sin(a),o=[],py=G-(Math.abs(rot)>30?38:0);for(let y=1;y<111;y++)for(let x=1;x<199;x++){const X=Math.round(cx+(x-cx)*c-(y-py+hop)*s),Y=Math.round(py+(x-cx)*s+(y-py+hop)*c),q=D.g[Y]&&D.g[Y][X];if(q)o.push([x,y,q])}S.part(o,0)}
    // what is out here is alive
    if(B&&cut>-50)for(let y=1;y<111;y++)for(let x=1;x<199;x++){const q=B.g[y][x+TX0];if(q&&x<cut+Math.sin(y*.5)*1.2)S.g[y][x]=q}
    // the tail that did not get in
    if(p.stuck){const x=ox+w.reduce((a,b)=>a+b),P=[];let a=rad(-20+p.stuck*14),X=x-1,Y=G-30-hop;for(let i=0;i<8;i++){P.push([X,Y,3.8]);a+=rad(-14+Math.sin(p.tw+i*.7)*18);X+=Math.cos(a)*4.4;Y+=Math.sin(a)*4.4}tube(S,P,C.fur,1,(x,y,n,t,v)=>t>.88?C.ink:(t*7)%1<.34?C.ink:null)}
    if(fly[2]){const f=FLY[[0,1,2,1][((fly[3]%4)+4)%4|0]],gold=fly[0]>cut+4&&fly[2]<2,K=gold?{b:'#5c84a0',o:'#d8d4a8',k:INKF}:{b:'#3a78f0',o:'#b8f0ff',k:C.ink};S.map(f,K,Math.round(fly[0])-4,Math.round(fly[1])-4,gold?0:1)}
    return clipGround(S).done();
  }
  const PORT=147,ONE={tx:125,ty:0,rt:0,arch:0,hd:[0,0],ha:0,eye:'see',jaw:0,tong:0,ear:0,nf:[-6,0],ff:[8,0],nh:[52,0],fh:[40,0],tail:[-60,-6,8],tw:0,br:0};
  const REST={x:187,y:36};
  const CROUCH={tx:128,ty:-9,rt:5,arch:-2,hd:[-1,7],nf:[-12,0],ff:[-2,0],nh:[52,0],fh:[42,0],tail:[-50,-8,8]};
  const W0=[24.6,24.6,24.6,24.6],SHUT=[4,4,4,4];
  const BASE={dx:0,y:0,...ONE,cut:PORT,ox:99,w:W0,dep:4.5,bare:0,zoom:1,fx:0,fy:0,rip:0,on:1,rot:0,hop:0,big:0,jx:170,jy:70,jo:0,chew:0,stuck:0,fly:[REST.x,REST.y,1,2],gone:0,size:1.25,oy:0};
  const IN={cut:-99},OUT={cut:260},GRR={eye:'angry',ear:4};
  const HIT=25,CH=31;
  // where the butterfly is
  const path=smooth([[187,36],[178,28],[164,36],[150,26],[136,34],[122,20],[104,14],[92,24],[86,40],[94,48],[101,50]],6),back=smooth([[101,50],[96,30],[108,14],[128,10],[150,16],[168,24],[180,30],[187,36]],6),on=(P,u)=>P[Math.round(cl(u)*(P.length-1))];
  const breath=k=>Math.sin(k*TAU_/20);
  const C_BIT={tx:62,ty:0};
  MONSTERS.screentiger=boss4(draw,BASE,{
    arrive:[[{gone:1,size:.2},3],[(k,u)=>{const q=k/4,f=q-Math.floor(q);return{...IN,ox:mix(220,140,(Math.floor(q)+ss(f*1.25))/3),w:SHUT,dep:1,rot:-9*Math.sin(f*3.14)+(f<.1?4:0),hop:Math.sin(f*3.14)*13,on:0,fly:[0,0,0,0],size:.4}},12,1],[{...IN,ox:140,w:SHUT,dep:1,on:0,fly:[0,0,0,0],size:.4},4,1],
      ...[1,2,3,4].map(n=>[{...IN,ox:[0,132,122,110,99][n],w:SHUT.map((q,i)=>i>=4-n?24.6:q),dep:n<4?7:4.5,eye:'shut',jaw:0,tail:[-60,-6,0],size:.4+n*.2,...(n<4?{fly:[0,0,0,0]}:{})},3,2,'back']),[{...IN,eye:'shut',tail:[-60,-6,0]},9,1],[{...IN,eye:'back',tail:[-60,-6,0]},3],[{...IN,eye:'see',tail:[-60,-6,0]},4],
      [k=>({tx:125,hd:[-3,-3],cut:mix(98,PORT,ss((k+1)/3)),eye:'wide',rip:8+k*9,ear:0}),5,1],[k=>({hd:[-5,-6+(k%2)],ha:7,jaw:9,...GRR,rip:53+k*3,tx:122,tail:[-80,4,8],br:1}),10,2],[{eye:'smug',hd:[0,1]},5,3],[{},3,3]],
    idle:[[k=>{const f=on(path,(k-2)/40),t=k*TAU_/40;const l=k>18?1:0;return{br:breath(k)*.8,hd:[l*-cl((k-18)/8)*2,breath(k-3)*.9-(k>22&&k<36?3*Math.sin((k-22)/14*3.14):0)],tail:[-60,-6,8+2*Math.sin(t)],tw:t*2,eye:k<16?(k===8||k===9?'shut':'see'):k<30?'up':k<38?'see':'cross',ha:k>22&&k<34?6:0,fly:[...f,1,k],arch:breath(k)*.6,nf:[-6,k>30&&k<38?Math.sin((k-30)/8*3.14)*9:0]}},42,3],
      [k=>({br:.8,hd:[-2,k*.08],eye:'cross',tail:[-60,-6,3],tw:TAU_*2.1,fly:[101,50+k*.08,2,k<8?2:k>>1]}),12,2],[k=>({br:1.8,hd:[0+k*.7,-1.6*k],ha:3*k,eye:'shut',ear:3,tail:[-60,-6,3],tw:TAU_*2.1,fly:[102+k*.7,50-1.6*k,2,2],jaw:3}),4,2],
      [k=>({hd:[-8,7-k],ha:-12,jaw:6,eye:'shut',ear:6,tail:[-95,4,4],tw:TAU_*2.1,fly:[...on(back,k*.1),1,k],arch:3}),4,1],[k=>({hd:[-1,0],eye:k<12?'back':'smug',ear:0,tail:[-60,-6,8],tw:TAU_*(2.1+.9*k/18),br:breath(62+k)*.8,fly:[...on(back,.34+k/17*.66),1,k]}),18,5]],
    pounce:[[k=>({tx:125+k*1.2,cut:mix(PORT,88,ss((k+1)/6)),rip:6+k*8,hd:[2,1]}),6,1],[{...IN,...CROUCH,...GRR},3,3],[k=>({...IN,...CROUCH,...GRR,tx:128+wob(k>>1,2),arch:k&2?-5:1,rt:5+(k&2?3:-1),tail:[-50,-8,20],tw:k*1.3,nh:[52,k%4<2?3:0],fh:[42,k%4<2?0:3]}),10,1],[{...IN,...CROUCH,...GRR,hd:[-1,10],arch:-5,tail:[-20,-4,2]},HIT-19-3,1],
      [k=>({...OUT,...GRR,bare:1,tx:[104,80,62][k],ty:[12,19,10][k],rt:[-10,-2,9][k],hd:[-8,k*3-2],jaw:9,nf:[-30,[22,26,8][k]],ff:[-22,[28,32,12][k]],nh:[66,[4,14,16][k]],fh:[58,[8,18,20][k]],tail:[10,-2,6],size:1.6}),3,1],
      [k=>({...OUT,...GRR,bare:1,...C_BIT,tx:58,ty:-6+k*.5,rt:6,hd:[-4,8+(k%2)],jaw:7-(k%3)*2,arch:3,nf:[-22,0],ff:[-6,0],nh:[46,0],fh:[36,0],tail:[-100,8,8],tw:k,size:1.6}),6,1],
      [(k,u)=>({...OUT,bare:1,eye:'wide',tx:mix(60,104,u),ty:Math.sin(u*3.14)*20,rt:-8*Math.sin(u*3.14),hd:[-2,-2],nf:[-8,Math.sin(u*3.14)*30],ff:[4,Math.sin(u*3.14)*26],nh:[50,Math.sin(u*3.14)*14],fh:[42,Math.sin(u*3.14)*16],tail:[-40,-4,10],tw:k,size:1.6}),7,2],
      [{...OUT,bare:1,tx:104,eye:'back',ty:-2,hd:[0,-2],ear:0,size:1.6},5,2],[k=>({...OUT,bare:1,tx:104,eye:'smug',hd:[-2,5],ha:-6,nf:[-16,17+(k%4<2?2:0)],tong:k%4<2?2:1,size:1.6}),9,3],
      [(k,u)=>{const l=i=>Math.max(0,Math.sin(k*1.1+i*3.14))*5;return{cut:mix(158,PORT,cl(u*1.5)),bare:1,tx:mix(104,125,ss(u)),eye:'shut',hd:[0,-4],ha:4,nf:[-6,l(0)],ff:[8,l(1)],nh:[52,l(1)],fh:[40,l(0)],tail:[-70,-4,8],tw:k*.5}},11,3],[{rip:20,eye:'see'},4,3]],
    jaws:[[k=>({tx:125+k*1.5,cut:mix(PORT,88,ss((k+1)/6)),rip:6+k*8,hd:[2,1]}),6,1],[k=>({...IN,...GRR,zoom:[1.25,1.6,2,2.4,2.7,2.9,2.9,2.9][k],eye:'angry',fly:[0,0,0,0]}),8,1],[k=>({...IN,...GRR,zoom:2.9,jaw:5,w:W0.map(q=>q*[.8,.55,.4][k]),ox:mix(99,120,k/2),dep:6,hop:[0,-0,3][k],fly:[0,0,0,0]}),3,1],
      [k=>({...IN,...GRR,zoom:2.9,jaw:5,w:W0.map(q=>q*.46),ox:118,dep:4,rot:-[25,58,82][k],hop:[14,16,8][k],fly:[0,0,0,0]}),3,1],
      [k=>({big:1,jx:178,jy:G-25+[0,2,0,0][Math.min(3,k)],jo:Math.min(6,k*2),size:1.4}),3],[k=>({big:1,jx:178+k*.8+wob(k,.4),jy:G-26,jo:40+(k%3),chew:Math.sin(k)*1.4,size:1.4}),CH-23-3,3,'back'],
      [k=>({big:1,jx:[160,126,104][k],jy:G-[32,35,30][k],jo:[37,38,26][k],size:1.6}),3,1],
      [k=>({big:1,jx:97+(k%3),jy:G-25-[0,1,2,1,0,3,1,0][k],jo:[0,0,0,5,0,6,0,0][k],size:1.6}),8,1],[k=>({big:1,jx:104,jy:G-28,jo:30-k*3,chew:2,size:1.6}),3,2],
      [(k,u)=>({big:1,jx:mix(108,176,u),jy:G-26-Math.sin(u*3.14)*18,jo:4,size:1.4}),5,1],[k=>({...IN,on:0,w:W0.map(q=>q*.46),ox:118,dep:4,rot:-[80,48,16][k],hop:[8,15,8][k],fly:[0,0,0,0]}),3,1],[{...IN,w:W0.map(q=>q*.46),ox:118,dep:6,eye:'smug',fly:[0,0,0,0]},2,1],[{...IN,eye:'smug'},4,3,'back'],
      [k=>({cut:mix(98,PORT,ss((k+1)/3)),eye:'smug',tong:2,hd:[-2,-1],rip:8+k*9}),8,1],[{},4,3]],
    hurt:[[k=>({cut:112,tx:140,hd:[4,-2+(k%2)],ha:10,eye:'hurt',jaw:5,ear:6,rot:5-k*.6,rip:10+k*8,tail:[-90,8,14],tw:k,nf:[-14,8],ff:[4,4]}),5,1],[{cut:128,tx:130,eye:'wide',rot:-2,ear:3,hd:[0,2],rip:52},3,2],[{eye:'angry',ear:3},1,1],[{},3,3]],
    escape:[[k=>({cut:112,tx:140,hd:[4,-2+(k%2)],ha:10,eye:'hurt',jaw:5,ear:6,rot:5-k*.6,rip:10+k*8,tail:[-90,8,14],tw:k,nf:[-14,8]}),6,1],[k=>({eye:'shut',tong:1,hd:[-2+Math.sin(k*.8)*4,9],ha:Math.sin(k*.8)*10-6,ear:6,rt:3,ty:-3,rip:58}),11,3],
      [k=>({cut:mix(PORT,90,ss((k+1)/6)),tx:126+k*2,eye:'down',hd:[1,4],ear:6,rip:8+k*8}),6,2],[{...IN,tx:134,eye:'smug',hd:[0,2]},3,2],
      ...[1,2,3,4].map(n=>[{...IN,tx:134,eye:'shut',ox:[0,112,122,132,140][n],w:W0.map((q,i)=>i<n?4:q),dep:n<4?7:1,stuck:n>2?.1:0,size:1.2-n*.2,fly:[0,0,0,0]},3,2,'back']),[k=>({...IN,on:0,ox:140,w:SHUT,dep:1,stuck:1+Math.sin(k),tw:k*1.4,fly:[0,0,0,0],size:.4}),8,1],[{...IN,on:0,ox:140,w:SHUT,dep:1,rot:-5,fly:[0,0,0,0],size:.4},3,1],
      [(k,u)=>{const q=k/4,f=q-Math.floor(q);return{...IN,on:0,ox:mix(140,222,(Math.floor(q)+ss(f*1.25))/3),w:SHUT,dep:1,rot:9*Math.sin(f*3.14),hop:Math.sin(f*3.14)*13,fly:[0,0,0,0],size:.4}},12,1],[{gone:1,size:.01},7]]
  },{hits:{pounce:HIT,jaws:CH},shake:{arrive:46,pounce:HIT,jaws:CH},gone:68});
  const MM=MONSTERS.screentiger;MM.base=BASE;MM.len=MM.moves.idle.length;

  // ---- effects: gold leaf, thin as breath, that comes off the screen in little squares and takes its time
  const at=(mv,k)=>MM.moves[mv][Math.max(0,Math.min(MM.moves[mv].length-1,Math.floor(k)))][0];
  const leafs=(p,k,x,y,n,seed,o={})=>{const{sp=5,life=26,up=1,dir=0}=o;if(k<0||k>life)return;for(let i=0;i<n;i++){const r=j=>fxRand(i,seed+j),a=r(1)*6.28,v=(1+r(2))*sp,e=1-Math.exp(-k*.34),X=x+Math.cos(a)*v*e*3+dir*e*(8+r(5)*22)+Math.sin(k*.4+i)*2.4,Y=y+Math.sin(a)*v*e*2.4-up*e*6+Math.max(0,k-3)**1.25*(.5+r(3)*.5);if(k>life-r(4)*10||Y>GY+3)continue;const f=(k+i)%6,w=[3,3,2,1,2,3][f],c=C.gold[[4,3,2,0,2,3][f]];for(let b=0;b<3;b++)for(let q=0;q<w;q++)p(X+q+(f>3?b*.5:0),Y+b,b===2?C.gold[1]:c);if(f===0&&i%3===0){p(X+1,Y-2,'#ffffff');p(X+1,Y+4,'#ffffff');p(X-2,Y+1,'#ffffff');p(X+5,Y+1,'#ffffff')}}};
  const near=q=>{const g=draw({...q,big:0});return g};
  BOSS_FX.screentiger=function(p,mv,k,FX){const{puff,star,bits,ring,glint,crack}=FX,SN=BC.snow,GD=C.brass;
    if(mv==='idle'){const q=k%MM.len;glint(p,q-6,150,24,4,GD);glint(p,q-46,112,30,3,GD);if(q>=58&&q<66)for(let i=0;i<12;i++){const u=q-58,a=2.6+fxRand(i,4)*1,v=4+fxRand(i,5)*5;p(96+Math.cos(a)*v*u*1.1,58+Math.sin(a)*v*u*.5+u*u*.3,'#ffffff');p(97+Math.cos(a)*v*u*1.1,58+Math.sin(a)*v*u*.5+u*u*.3,'#a8d0e8')}leafs(p,q-59,140,40,6,9,{sp:4,life:20})}
    if(mv==='arrive'){for(const t of[7,11,15]){const x=[193,166,148][(t-7)/4];puff(p,k-t,x-8,GY,8,SN,t);puff(p,k-t,x+12,GY,8,SN,t+2)}for(const[i,t]of[[0,20],[1,23],[2,26],[3,29]]){const x=[160,140,118,99][i];star(p,k-t,x,50,11,GD);leafs(p,k-t,x+8,44,7,t);puff(p,k-t,x,GY,8,SN,t)}
      if(k>=46&&k<56)for(let i=0;i<3;i++){const r=12+((k-46)*4+i*11)%40;for(let a=-.5;a<=.5;a+=.03){const X=92-Math.cos(a)*r*1.5,Y=54+Math.sin(a)*r*1.2;p(X,Y,'#ffffff');p(X+1,Y,C.gold[3])}}leafs(p,k-45,130,40,12,40)}
    if(mv==='pounce'){leafs(p,k-2,112,50,8,3);for(let i=0;i<2;i++)leafs(p,k-(HIT-3),138,48,16,60+i*20,{sp:9,dir:-1.2,life:34});star(p,k-(HIT-3),134,50,26,GD);
      if(k>=HIT-3&&k<HIT+2)for(let i=0;i<8;i++){const y=26+i*8,x=60+((i*37)%30);for(let j=0;j<34;j++)if(j<22||j%2)p(x+j,y-j*.12,i&1?'#ffffff':C.gold[3])}
      if(k>=HIT-1&&k<HIT+8){const g=draw({...at(mv,k),w:[0,0,0,0]});for(let y=1;y<GY+2;y++)for(let x=1;x<120;x++){const c=g[y][x];if(c)p(x,y,c)}}
      star(p,k-HIT,HX+10,GY-24,22,GD);ring(p,k-HIT,HX+8,GY+1,10,58,SN,.24,9);for(let i=0;i<5;i++)puff(p,k-HIT-(i&1),HX-22+i*17,GY+2,12,SN,i);crack(p,k-HIT,HX+10,34,SN);
      // three marks of the claw
      if(k>=HIT&&k<HIT+6)for(let i=0;i<3;i++)for(let j=0;j<26;j++){const u=j/26,w=Math.sin(u*3.14)*2.2*(1-(k-HIT)/7);for(let d=-w;d<=w;d+=.5)p(HX-4+i*10+u*-14+d,GY-48+j*1.5,Math.abs(d)<w*.4?'#ffffff':C.gold[3])}
      puff(p,k-41,100,GY,9,SN,3);puff(p,k-41,124,GY,9,SN,5);glint(p,k-66,140,50,5,GD)}
    if(mv==='jaws'){leafs(p,k-2,112,50,8,3);star(p,k-17,148,50,14,GD);leafs(p,k-17,148,40,16,12,{sp:7});puff(p,k-21,120,GY+1,12,SN,3);puff(p,k-21,170,GY+1,12,SN,4);ring(p,k-21,146,GY+2,12,60,SN,.2,8);
      if(k>=CH-3&&k<CH+1)for(let i=0;i<7;i++){const y=22+i*10;for(let j=0;j<40;j++)if(j<26||j%2)p(110+((i*31)%24)+j,y,i&1?'#ffffff':C.gold[3])}
      if(k>=CH-2&&k<CH+11){const q=at(mv,k),g=draw(q);const lo=k<CH;for(let y=1;y<GY+2;y++)for(let x=1;x<199;x++){const c=g[y][x];if(c&&(!lo||y>q.jy+6))p(x,y,c)}}
      star(p,k-CH,HX+6,GY-26,24,GD);if(k>=CH&&k<CH+5)for(let i=0;i<12;i++){const a=i*.524+.2,r=34+(k-CH)*6;for(let j=0;j<9-(k-CH)*1.5;j++)p(HX+18+Math.cos(a)*(r+j)*1.3,GY-26+Math.sin(a)*(r+j)*.8,'#ffffff')}
      leafs(p,k-CH,HX+20,GY-44,18,70,{sp:8,life:28});for(let i=0;i<4;i++)puff(p,k-CH,HX-12+i*22,GY+2,11,SN,i);for(const t of[4,6])leafs(p,k-CH-t,HX+14,GY-20,5,t+30,{sp:4,life:16});
      puff(p,k-51,146,GY,12,SN,6);star(p,k-54,100,50,10,GD);leafs(p,k-53,140,44,9,90)}
    if(mv==='hurt'||mv==='escape')leafs(p,k-1,118,46,12,22,{sp:7,life:24});
    if(mv==='escape'){for(const[t,x]of[[26,112],[29,122],[32,132],[35,142]]){star(p,k-t,x,50,9,GD);leafs(p,k-t,x+6,40,5,t)}glint(p,k-46,162,58,4,GD);for(const t of[53,57,61])puff(p,k-t,[165,192,206][(t-53)/4],GY,8,SN,t)}
  };
}
