'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Gingerbread man: fresh from the cutter, an icing quiff, three gumdrop buttons and a bite out of his head that he
// is very proud of (somebody thought he was delicious). He is a biscuit, so he is flat: side-on there is almost nothing of him.
{
  const W0=116,H0=94,X0=58,G0=88,Z=.89,sheet=()=>pxSheet(W0,H0); // his own drawing box, tall enough for an arm to fly over him; Z is his size
  // lay a sheet on another, turned: only the part that has something in it is looked at
  const lay=(S,D,a,px,py,sep)=>{let x0=W0,x1=0,y0=H0,y1=0;D.g.forEach((r,y)=>r.forEach((c,x)=>{if(c){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}));if(x1<x0)return;const o=[];
    if(!a){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(D.g[y][x])o.push([x,y,D.g[y][x]]);S.part(o,sep);return}
    const q=a*Math.PI/180,c=Math.cos(q),s=Math.sin(q),X=[],Y=[];for(const[u,v]of[[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){X.push(px+(u-px)*c-(v-py)*s);Y.push(py+(u-px)*s+(v-py)*c)}
    for(let y=Math.max(0,Math.floor(Math.min(...Y)));y<=Math.min(H0-1,Math.max(...Y)+1);y++)for(let x=Math.max(0,Math.floor(Math.min(...X)));x<=Math.min(W0-1,Math.max(...X)+1);x++){const u=Math.round(px+(x-px)*c+(y-py)*s),v=Math.round(py-(x-px)*s+(y-py)*c),k=D.g[v]&&D.g[v][u];if(k)o.push([x,y,k])}S.part(o,sep)};
  const C={dough:['#7c3f20','#ad6430','#d18c49','#f0bc7c'],side:['#5e2c18','#86481f','#a8602c','#c27c40'],crumb:['#c98a4a','#f3d3a0','#fbe7c2'],ice:['#b9c2e4','#e6eafa','#ffffff','#ffffff'],
    red:['#8a1c3a','#d8385a','#ff7088','#ffc2cc'],yel:['#a8641c','#eaa42e','#ffd25e','#fff0b0'],grn:['#1f6a48','#3fae68','#86e08e','#d4ffd0'],pink:['#a83c72','#e86a9c','#ff9ec0','#ffd6e4']};
  const K={k:'#3a1a14',w:'#ffffff',s:'#c6cdea',d:'#7c3f20',m:'#5a1f1a',r:'#f2707c',p:'#ff9ec0',y:'#ffe27a'};
  const EYES={
    smug:['dddd..dddd','kkww..kkww','kkww..kkww','.ww....ww.'],open:['.ww....ww.','kkww..kkww','kkww..kkww','kkww..kkww','.ww....ww.'],
    up:['.wk....wk.','wwkk..wwkk','wwww..wwww','wwww..wwww','.ww....ww.'],side:['.ww....ww.','wwkk..wwkk','wwkk..wwkk','wwww..wwww','.ww....ww.'],
    shut:['..........','..........','w..w..w..w','.ww....ww.'],happy:['..........','.ww....ww.','w..w..w..w'],angry:['dd......dd','wddd..dddw','kkww..kkww','kkww..kkww','.ww....ww.'],
    wide:['.www..www.','wwwww.wwww','wkkww.kkww','wkkww.kkww','wwwww.wwww','.www..ww..'],hurt:['w..w..w..w','.ww....ww.','.ww....ww.','w..w..w..w'],
    star:['.kkk...kkk.','kwwkk.kwwkk','kwwkk.kwwkk','kkkwk.kkkwk','.kkk...kkk.'],
  };
  const MOUTH={smug:['......m.','mm...mm.','.mmmmm..'],smile:['m.....m','.m...m.','..mmm..'],o:['.mmm.','mrrrm','mrrrm','.mmm.'],grin:['mmmmmmm','mwwwwwm','.mrrrm.','..mmm..'],wavy:['.m...m.','m.m.m.m','...m...'],chew:['.....','.mmm.','m...m'],flat:['mmmmm']};
  const smin=(a,b,k)=>{const h=Math.max(0,k-Math.abs(a-b))/k;return Math.min(a,b)-h*h*k/4};
  const cap=(x,y,a,b,r)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)-r};
  const BITE=[[13.5,-55.5,6],[7.6,-54.4,3.1],[9.4,-49.4,3.1],[14,-46.8,3]]; // four tooth marks in the top of his head
  // how far a point is from the edge of the biscuit (inside is below 0): the body with its arms and legs melted together, or the head
  const arm=(s,a,l)=>{const q=a*Math.PI/180,o=[s*8,-27.5];return[o,[o[0]+s*Math.sin(q)*l,o[1]+Math.cos(q)*l]]};
  function field(p,head){const{armL=96,armR=96,lenL=13,lenR=13,legL=[0,0],legR=[0,0],lost=0,sq=0}=p,parts=[];
    if(!lost)parts.push([...arm(-1,armL,lenL),5]);parts.push([...arm(1,armR,lenR),5]);parts.push([[-4.5,-15],[-8+legL[0],-5.6-legL[1]],5.4],[[4.5,-15],[8+legR[0],-5.6-legR[1]],5.4]);
    return(x,y)=>{y=y/Z*(1+sq*.02);x=x/Z/(1+sq*.022);let b=-99;if(head){for(const[u,v,r]of BITE)b=Math.max(b,r-Math.hypot(x-u,y-v));return[(Math.hypot(x/1.1,(y+44))-12.6)*Z,b*Z]}
      let d=(Math.hypot(x/10.6,(y+22.5)/12.5)-1)*10.6;for(const[a,b,r]of parts)d=smin(d,cap(x,y,a,b,r),3.2);if(lost)b=Math.max(b,6.4-Math.hypot(x+15,y+29),2.6-Math.hypot(x+9.5,y+33.5));return[d*Z,b*Z]}}
  // the flat biscuit: front (icing, face) or the plain baked back with the marks of the cooling rack
  const box=[-31,-58,31,2];
  const baked={}; // the same shape is only worked out once
  function biscuit(p,back,head){const id=[+back,+!!head,p.sq||0,...head?[]:[p.armL,p.armR,p.lenL,p.lenR,p.legL,p.legR,p.lost]].join();if(baked[id])return baked[id];const f=field(p,head),o=[],box=head?[-14,-53,14,-26]:[-31,-46,31,2],w=box[2]-box[0]+3,F=[];for(let y=box[1]-1;y<=box[3]+1;y++)for(let x=box[0]-1;x<=box[2]+1;x++)F.push(f(x,y));
    for(let y=box[1];y<=box[3];y++)for(let x=box[0];x<=box[2];x++){const n0=(y-box[1]+1)*w+x-box[0]+1,[d,b]=F[n0],a=Math.max(d,b);if(a>0)continue;
      const gx=F[n0+1][0]-F[n0-1][0],gy=F[n0+w][0]-F[n0-w][0],l=-(gx*.55+gy*.8),n=(x*7+y*13+x*y*3+900)%23;let c;
      if(b>-2.7&&d<-.8)c=C.crumb[b>-.8?0:n%3?1:2]; // the bitten edge is pale inside
      else if(d>-1.5)c=C.dough[l>.35?3:l<-.5?0:1];
      else if(!back&&!head&&d<-2.3&&d>-3.6)c=l<-.7?C.ice[1]:C.ice[2]; // icing piped round him, just inside the edge
      else if(!back&&!head&&d<=-3.6&&d>-4.5&&l<.1&&l>-3&&n%2)c=C.dough[1];
      else if(back)c=(x+y+90)%7===0||(x-y+90)%7===0?C.dough[1]:C.dough[n===3?1:2];
      else c=n===3||n===11?C.dough[1]:n===7||d<-6&&x+y<-34&&n%4===0?C.dough[3]:C.dough[2];
      o.push([x,y,c])}
    return baked[id]=o}
  const drop=(T,x,y,r,ramp,w=1)=>{T.blob([[x,y,r*w,r*.92,ramp]],1);if(w>.5)T.part([[x-1,y-1,'#ffffff'],[x+1,y+1,ramp[3]]])};
  function draw(p){
    const{x=0,tilt=0,rot=null,turn=16,eyes='smug',mouth='smug',v=1,hide=0,sq=0,quiff=0,piece=null,brow=0,puffed=0,y=0,lost=0,armR=96,lenR=13,sprinkle=1}=p,S=sheet();if(hide)return S.g;
    const X=X0+x,gy=G0-1,q=turn*Math.PI/180;let c=Math.cos(q),s=Math.sin(q);const back=c<0,D=sheet(),T=5;if(Math.abs(c)>.92)c=Math.sign(c);
    const at=(u,w,z)=>[X+u*c-z*s,gy+w-y];
    // his thickness: the same shape again and again from the far side to the near one
    const n=Math.max(1,Math.round(Math.abs(s)*T));
    const slab=(o,sep)=>{const side=[];for(let i=0;i<n;i++){const z=(back?-1:1)*(-T/2+T*i/n);for(const[a,b]of o){const[u,w]=at(a,b,z);side.push([u,w,C.side[i<1?0:i<n-1?1:2]])}}D.part(side,sep);if(Math.abs(c)<=.12)return;
      const z=(back?-1:1)*T/2,m=new Map();for(const[a,b,k]of o){const[u,w]=at(a,b,z);m.set(Math.round(u)*999+Math.round(w),[u,w,k])}D.part([...m.values()],0)};
    // his quiff stands up from the top of his head, a swirl of icing with sprinkles on it
    const curl=()=>{const[u,w]=at(-4.6,-49+sq*.8,0),k=Math.max(.55,Math.abs(c)),l=quiff;D.blob([[u+3*k,w,6*k,3.4,C.ice],[u-1*k+l*.3,w-3.6,5.4*k,3.2,C.ice,1],[u-4.4*k+l*.7,w-6.4,3.6*k,2.6,C.ice,2],[u-7*k+l,w-6.2+Math.abs(l)*.2,2.2*k,1.8,C.ice,2]],1);
      if(sprinkle)D.part([[u+4*k,w-1,C.red[1]],[u+5*k,w-1,C.red[1]],[u-1*k,w-4,C.grn[1]],[u-1*k,w-3,C.grn[1]],[u+1*k,w+1,C.yel[1]],[u+2*k,w+1,C.yel[1]],[u-5*k+l*.7,w-7,C.pink[1]]])};
    const drops=()=>[[-22.6,C.red],[-16.8,C.yel],[-11,C.grn]].forEach(([b,r])=>{const[u,w]=at(-1.5,b*(1-sq*.02),T/2+1);drop(D,u,w,2.5,r,Math.max(.55,Math.abs(c)))});
    if(back){curl();drops()}
    slab(biscuit(p,back),0);slab(biscuit(p,back,1),1);
    if(Math.abs(c)>.12){const z=(back?-1:1)*T/2;if(!back){const face=(rows,fx,fy)=>{const l=[];rows.forEach((r,j)=>[...r].forEach((h,i)=>{if(h!=='.'){const[u,w]=at(fx+i,fy+j,z);l.push([u,w,K[h]])}}));D.part(l)};
        const e=EYES[eyes],my=Math.round(-32.6+sq*.7),ey=Math.round(-38.6-e.length/2+sq*.8);
        face(e,-9,ey);if(eyes!=='hurt'&&eyes!=='star'&&eyes!=='angry')face(brow?['.ww.......','w..w..www.']:['.www..www.'],-9,ey-2-(brow?1:0)); // icing eyebrows
        face(['pp.........pp','pp.........pp'],-11,-35+Math.round(sq*.7));const m=MOUTH[mouth];face(m,-4-Math.round(m[0].length/2),my-1);
        if(puffed)face(['.ddd.','dyyyd','dyyyd','.ddd.'].map(r=>r.replace(/y/g,'.')),puffed>0?-13:1,-36);
        // a pink icing bow tie
        face(['pp...pp','ppprppp','pprrrpp','pp...pp'],-5,Math.round(-29.4+sq*.5))}}
    if(!back){drops();curl()}
    // the arm that came off
    if(piece){const[a,b,r,bit=0]=piece,P=sheet(),px=Math.round(X+a*Z),py=Math.round(gy+b*Z);const l=[];for(let j=-7;j<=7;j++)for(let i=-12;i<=10;i++){const d=cap(i,j,[-5.4,0],[6,0],4.2),t=bit>1?Math.max(5-Math.hypot(i-4,j+2),6-Math.hypot(i-6,j-3)):bit?Math.max(4.6-Math.hypot(i-8,j+3),5-Math.hypot(i-9,j-3)):Math.max(3-Math.hypot(i-10,j-2),3-Math.hypot(i-10,j+3));if(Math.max(d,t)>0)continue;
        l.push([px+i,py+j,t>-1.5?C.crumb[1]:d>-1.3?C.dough[i+j<0?3:0]:d>-2.6&&i<8?C.ice[2]:C.dough[2]])}P.part(l);lay(D,P,r,px,py,1)}
    if(rot!=null)lay(S,D,rot,X,gy-26,0);else lay(S,D,tilt,X,gy+1,0);
    if(v!==1){const Q=sheet(),l=[];for(let r=0;r<H0;r++){const from=Math.round(G0-(G0-r)/v);if(S.g[from])S.g[from].forEach((k,a)=>k&&l.push([a,r,k]))}
      if(v<.5)for(const[a,r,k]of l)Q.part([[a,r+2,C.side[1]],[a,r+1,C.side[2]]]);return Q.part(l).done()} // lying down (or getting up): seen from low, so squeezed flat
    for(let r=G0+1;r<H0;r++)S.g[r].fill(null);
    return S.done();
  }
  const STEP=(from,to,n)=>Array.from({length:n},(_,i)=>[{dx:Math.round(from+(to-from)*i/(n-1)),flip:1,tilt:i%2?9:-9,legL:i%2?[-5,5]:[4,0],legR:i%2?[-4,0]:[5,5],rise:i%2?3:1,armR:i%2?140:60,lost:1,eyes:'wide',mouth:'grin',brow:1,quiff:-5,piece:i%2?[17,-34,-60,2]:[20,-27,-20,2]},1]);
  const turnTo=(l,o={})=>l.map(([t,n])=>[{turn:t,...o},n]);
  const HIT={dx:6,tilt:17,armL:128,armR:140,legL:[-5,4],eyes:'hurt',mouth:'o',quiff:7,sq:-1};
  const M=MONSTERS.ginger={draw,w:W0,h:H0,x:X0,g:G0,land:15,gone:60,moves:{
    // a giant cutter stamps him out of the snow (see fx). He lies there, warm, then peels himself up like a sticker
    arrive:[[{hide:1},13],[{v:.33,turn:0,eyes:'shut',mouth:'smile'},8],[{v:.38,turn:0,eyes:'wide',mouth:'smile',tilt:-2},4],[{v:.55,turn:0,eyes:'wide',mouth:'o',armL:120,armR:120},1],[{v:.85,turn:0,eyes:'wide',mouth:'o',armL:130,armR:130},1],[{sq:-3,turn:0,eyes:'wide',mouth:'grin',armL:150,armR:150,quiff:-3},3],
      [{sq:2.5,eyes:'happy',mouth:'grin',armL:70,armR:70,quiff:2},3],[{sq:-1,eyes:'happy',mouth:'grin',armL:138,armR:138,legR:[3,3],tilt:-4,quiff:-1},8],[{sq:1},3],[{},3]],
    // he rocks from foot to foot, shows off his bite, then turns side-on: look how thin! and back
    idle:[...turnTo([[16,2],[38,1],[50,1],[60,1],[68,1],[75,1],[82,1],[85,1],[90,9],[85,1],[82,1],[75,1],[68,1],[60,1],[50,1],[38,1],[16,3]],{eyes:'side',armL:92,armR:92}),[{eyes:'smug',brow:1,mouth:'smile'},7],[{eyes:'shut'},2],[{sq:.5},4],
      [{},4],[{tilt:-3,legR:[1,3],armR:104,armL:88,quiff:1},5],[{sq:.6},3],[{tilt:3,legL:[-1,3],armL:104,armR:88,quiff:-1},5],[{sq:.6},3],[{eyes:'up',armR:150,lenR:14,brow:1},3],[{eyes:'up',armR:162,lenR:17,brow:1,mouth:'smile',tilt:-2},7],[{eyes:'happy',armR:158,lenR:16,brow:1,mouth:'smile',tilt:-2},5],[{eyes:'smug',armR:120},3],[{},4]],
    // he leans back, and throws himself: a spinning star of biscuit that comes home like a boomerang
    attack:[[{sq:2,eyes:'angry',mouth:'flat',armL:70,armR:70},3],[{dx:5,rot:-26,rise:1,eyes:'angry',mouth:'grin',armL:120,armR:126,legL:[-4,2],legR:[4,2],quiff:4},6],[{dx:7,rot:-32,rise:1,eyes:'angry',mouth:'grin',armL:120,armR:126,legL:[-4,2],legR:[4,2],quiff:5},1],
      ...[-12,-30,-48,-64,-74].map((d,i)=>[{dx:d,rot:60+i*84,rise:[5,9,9,6,3][i],turn:0,eyes:'angry',mouth:'grin',armL:122,armR:122,legL:[-6,3],legR:[6,3]},1]),[{dx:-75,rot:20,rise:3,turn:0,eyes:'angry',mouth:'grin',armL:122,armR:122,legL:[-6,3],legR:[6,3]},2],
      ...[-66,-54,-42,-31,-21,-12,-5].map((d,i)=>[{dx:d,rot:-30-i*66,rise:Math.round(3+26*Math.sin((i+1)/8*3.14)),turn:0,eyes:'shut',mouth:'grin',armL:122,armR:122,legL:[-6,3],legR:[6,3]},1]),[{sq:3.5,eyes:'shut',mouth:'grin',armL:80,armR:80,quiff:3},2],[{sq:-1,eyes:'happy',mouth:'grin',armL:138,armR:138,quiff:-2},5],[{sq:1},3]],
    // the blow sends him twirling round on one foot like a shop sign: front, edge, plain back, edge, front
    hurt:[[HIT,2],[{...HIT,dx:9,tilt:11,quiff:4,eyes:'hurt',mouth:'wavy',armL:120,armR:120},4],[{dx:7,turn:70,eyes:'hurt',tilt:4,armL:110,armR:110},1],[{dx:6,turn:180,tilt:3,armL:110,armR:110},2],[{dx:4,turn:285,tilt:2,eyes:'wide'},1],[{dx:2,turn:-20,eyes:'wide',mouth:'flat'},2]],
    // an arm snaps off. He catches it, looks at it, tries it. Not bad at all! Then he remembers where he is
    escape:[[{...HIT,lost:1,piece:[-27,-46,-50]},2],[{...HIT,dx:9,tilt:12,lost:1,piece:[-20,-72,-150],quiff:5},2],[{...HIT,dx:10,tilt:9,lost:1,mouth:'wavy',piece:[0,-84,-240]},2],[{dx:10,lost:1,eyes:'up',mouth:'o',armR:110,piece:[19,-70,-330]},2],[{dx:10,lost:1,eyes:'side',mouth:'o',armR:86,piece:[24,-46,-400]},1],
      [{dx:10,lost:1,sq:1,eyes:'side',mouth:'flat',armR:88,piece:[23,-30,-66]},7],[{dx:10,lost:1,eyes:'open',mouth:'o',armR:88,piece:[23,-30,-66],tilt:3},5],[{dx:10,lost:1,eyes:'side',mouth:'flat',brow:1,armR:88,piece:[23,-30,-66]},5],
      [{dx:10,lost:1,sq:-1,eyes:'shut',mouth:'o',armR:142,lenR:12,piece:[11,-39,180]},3],[{dx:10,lost:1,sq:1.5,eyes:'shut',mouth:'chew',armR:128,puffed:1,piece:[16,-36,190,1]},3],[{dx:10,lost:1,sq:0,eyes:'shut',mouth:'flat',armR:124,puffed:1,piece:[17,-35,190,1]},2],[{dx:10,lost:1,sq:1.5,eyes:'shut',mouth:'chew',armR:128,puffed:1,piece:[16,-36,190,1]},3],
      [{dx:10,lost:1,sq:-2,eyes:'star',mouth:'grin',armR:150,quiff:-3,piece:[18,-43,-80,1]},9],[{dx:10,lost:1,sq:1,eyes:'wide',mouth:'flat',armR:100,quiff:2,piece:[22,-31,-66,1]},4],...STEP(18,128,13),[{hide:1,dx:150},6]],
  },
  fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,CR=[C.dough[0],C.dough[1],C.dough[2],C.crumb[1]],SUG=[C.pink[1],C.ice[0],C.ice[1],'#ffffff'];
    // crumbs that fall and lie about on the snow
    const crumb=(t,X,Y,n,seed,far=14)=>{if(t<0||t>34)return;for(let i=0;i<n;i++){const vx=(fxRand(i,seed)-.5)*far/6,up=1+fxRand(i,seed+1)*1.6,land=G+1+fxRand(i,seed+2)*5;let y=Y-up*t+.27*t*t,X2=X+vx*Math.min(t,12);if(y>land)y=land;if(t>24&&(i+t)%3===0)continue;const c=CR[1+Math.floor(fxRand(i,seed+3)*3)];p(X2,y,c);if(i%3===0){p(X2+1,y,c);p(X2,y+1,CR[0])}}};
    const steam=(X,Y,n)=>{for(let i=0;i<n;i++){const u=((k+i*9)%26)/26;if(u>.9)continue;for(let q=0;q<3;q++)if(u<.6||(q+k)%2)p(X-14+i*9+Math.sin(u*7+i*2+q*.5)*2,Y-u*24-q,u<.5?'#ffffff':'#d6d4f0')}};
    if(mv==='arrive'){
      // the cutter: his own outline in tin, a hand high, seen from low like the snow it stamps
      const h=k<6?74-(k*k/36)*74:k<13?0:Math.min(110,(k-13)*(k-13)*2.4),v=k<6?1-(k/6)**1.6*.67:.33+Math.min(.5,Math.max(0,k-13)*.1),band=Math.round(7*(1-v))+1,wig=k===8||k===10?1:k===9?-1:0,o=M.edge||(M.edge=(()=>{const f=field({}),q=field({},1),l=[];for(let y=box[1];y<=box[3];y++)for(let u=box[0];u<=box[2];u++){const d=Math.min(f(u,y)[0],q(u,y)[0]);if(d>.2&&d<1.9)l.push([u,y])}return l})());
      if(k<20)for(const pass of[0,1])for(const[u,w]of o){const far=w<-24;if(far===!!pass)continue;const Y=G+1+w*v-h;for(let j=0;j<band;j++)p(x+u+wig,Y-j,j===band-1?'#ffffff':far?'#6a76a4':u<-6?'#c3cde6':u<8?'#93a0c8':'#7480ac')}
      if(k<6)for(let i=-6-k*4;i<=6+k*4;i++)for(let j=0;j<3;j++)if((i/(6+k*4))**2+((j-1)/1.6)**2<1&&h>14)p(x+i,G+j,'#a9a6d4');
      for(const s of[-1,1])puff(p,k-6,x+s*20,G,8,FX_C.snow,s+3);ring(p,k-6,x,G+1,20,46,FX_C.snow,.22,8);bits(p,k-6,x,G-6,14,FX_C.snow,{sp:3.4,up:2,seed:5});star(p,k-6,x-22,G-10,6,FX_C.snow);
      if(k>=14)steam(x,G-(k<27?8:50),4);puff(p,k-28,x,G,7);glint(p,k-36,x+17,G-54,3,FX_C.gold);glint(p,k-39,x-20,G-44,2,FX_C.gold)}
    if(mv==='idle'){const c=k%83;glint(p,c-69,x+14,G-50,3,FX_C.gold)}
    if(mv==='attack'){puff(p,k-10,x+4,G,7);
      if(k>=10&&k<17)for(let i=0;i<16;i++){const u=k-10-i*.32;if(u<0)continue;const X=x-12-u*14,Y=G-34+Math.sin(i*.9+k*.7)*14;p(X+10,Y,i%3?SUG[3]:CR[2]);p(X+12,Y,i%3?SUG[1]:CR[1]);if(i%2)p(X+14,Y,SUG[1])} // a wake of icing and crumbs
      star(p,k-15,H+45,G-28,12,CR);crumb(k-15,H+48,G-30,22,4,26);bits(p,k-15,H+45,G-28,14,SUG,{sp:3.2,seed:8});
      for(let i=0;i<5;i++)crumb(k-17-i,x-60+i*12,G-38,2,20+i,5);puff(p,k-24,x,G,7);ring(p,k-24,x,G+1,8,26,FX_C.snow,.25,7)}
    if(mv==='hurt'||mv==='stun'){crumb(k,x-6,G-34,16,2,24);bits(p,k,x-6,G-34,8,SUG,{sp:2.6,seed:3})}
    if(mv==='escape'){crumb(k,x-10,G-32,18,2,24);bits(p,k,x-6,G-34,8,SUG,{sp:2.6,seed:3});star(p,k,x-14,G-32,8,CR);
      crumb(k-29,x+14,G-34,14,9,14);crumb(k-34,x+14,G-34,9,12,12);for(const[t,a,b]of[[37,-14,-56],[39,30,-48],[42,-20,-40]])glint(p,k-t,x+10+a,G+b,3,FX_C.gold);
      if(k>=37&&k<47)for(const[a,b]of[[-24,-50],[33,-56]])[['.r.r.'],['rwrrr'],['rrrrr'],['.rrr.'],['..r..']].forEach(([r],j)=>[...r].forEach((h,i)=>{if(h!=='.')p(x+10+a+i,G+b+j-(k-37)*.6,h==='w'?'#ffffff':C.red[j>2?1:2])}));
      for(let i=0;i<13;i++){crumb(k-50-i,x+14+i*9,G-26,5,30+i,10);puff(p,k-50-i,x+12+i*9,G,4,FX_C.snow,i)}}
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
