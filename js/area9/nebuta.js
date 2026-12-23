'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The lantern warrior: paper, paste and wire, and a hundred lamps inside. A whole town needed a year to paint him. He pulls
// the most terrible face he can, because that is his job and it makes the little ones laugh. The snake is his oldest friend.
{
  const X0=144,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=u=>{u=cl(u);return u*u*(3-2*u)},mix=(a,b,u)=>a+(b-a)*u,has=(S,x,y)=>S.g[y]&&S.g[y][x];
  // paints: the edge of a form, where the paper is thick, up to the place in front of the lamp
  const C={red:['#8e1030','#dc2434','#ff5a34','#ffb060'],blue:['#1c2a9a','#2a68e8','#4cc0ff','#d0faff'],yel:['#b4580c','#ffa414','#ffdc3c','#fffcc0'],grn:['#0c5c56','#12a86c','#5ce87c','#e0ffb0'],pink:['#82186e','#e03a98','#ff84c0','#ffe0ec'],
    skin:['#c8602c','#ffbc6c','#ffe6a8','#fffbe4'],wht:['#c08a5c','#ffe0a4','#fff6d4','#ffffff'],hair:['#100c22','#1a1840','#2e347c','#4a6cd0'],lac:['#1c0c1c','#3a1424','#6a2030','#b84a40'],gold:['#7a4210','#d08a1c','#ffcc48','#fff6b8'],ink:'#180e20'};
  const D4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const spinOn=(S,B,a,px,py,dx,dy,sep=0,R=70)=>{const r=-rad(a),c=Math.cos(r),s=Math.sin(r),o=[];for(let y=Math.max(1,Math.floor(py+dy-R));y<Math.min(111,py+dy+R);y++)for(let x=Math.max(1,Math.floor(px+dx-R));x<Math.min(199,px+dx+R);x++){const u=x-dx-px,v=y-dy-py,q=has(B,Math.round(px+u*c-v*s),Math.round(py+u*s+v*c));if(q)o.push([x,y,q])}S.part(o,sep)};
  // tone from the lamp inside: d = 0 in the middle of a form, 1 at its edge
  const T=(d,e=0)=>d+e<.4?3:d+e<.7?2:d+e<.93?1:0;
  // a paper tube along a line; f(d,s,q,x,y): d 0..1 to the edge, s how far along (pixels), q which side
  function tube(S,pts,r,f,sep=1){const M=new Map();let s=0;const L=[0];for(let i=1;i<pts.length;i++)L.push(s+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
    for(let i=0;i<pts.length;i++){const[a,b]=pts[i],R=r(L[i]/(s||1)),n=pts[Math.min(pts.length-1,i+1)],m=pts[Math.max(0,i-1)],tx=n[0]-m[0],ty=n[1]-m[1],tl=Math.hypot(tx,ty)||1;for(let y=Math.floor(b-R);y<=b+R+1;y++)for(let x=Math.floor(a-R);x<=a+R+1;x++){const e=Math.hypot(x-a,y-b)/R;if(e>1)continue;const k=y*200+x,o=M.get(k);if(!o||e<o[0])M.set(k,[e,L[i],((x-a)*-ty+(y-b)*tx)/tl/R,x,y])}}
    S.part([...M.values()].map(v=>[v[3],v[4],f(v[0],v[1],v[2],v[3],v[4])]),sep)}
  const line=(a,b,st=1.2)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));return Array.from({length:n+1},(_,i)=>[mix(a[0],b[0],i/n),mix(a[1],b[1],i/n)])};
  const poly=(pts,f)=>{const o=[],n=pts.length;let a=1e9,b=-1e9;for(const q of pts){a=Math.min(a,q[1]);b=Math.max(b,q[1])}for(let y=Math.round(a);y<=Math.round(b);y++){const xs=[],Y=Math.min(b-.01,Math.max(a+.01,y));for(let i=0;i<n;i++){const[c,d]=pts[i],[e,g]=pts[(i+1)%n];if(d>Y!==g>Y)xs.push((e-c)*(Y-d)/(g-d)+c)}xs.sort((c,d)=>c-d);for(let q=0;q+1<xs.length;q+=2){const l=Math.round(xs[q]),r=Math.round(xs[q+1]);for(let x=l;x<=r;x++){const c=f(x,y,r>l?(x-l)/(r-l):.5,(y-a)/(b-a||1));if(c)o.push([x,y,c])}}}return o};
  const ball=(S,x,y,rx,ry,f,sep=1)=>{const o=[];for(let j=-Math.ceil(ry);j<=ry+1;j++)for(let i=-Math.ceil(rx);i<=rx+1;i++){const a=i/rx,b=j/ry,d=Math.hypot(a,b);if(d<=1)o.push([Math.round(x+i),Math.round(y+j),f(d,a,b,i,j)])}S.part(o,sep)};
  const EYE={
    glare:['...kkkkkkk..','.kkyyyyyyykk','kywwwwwwwwyk','kwwkkkwwwwwk','kwkkwkkwwwwk','kwkkkkkwwwwk','kwwkkkwwwwwk','kywwwwwwwwyk','.kkyyyyyykk.','...kkkkkk...'],
    open:['...kkkkkk...','.kkyyyyyykk.','kywwwwwwwwyk','kwwwwwwwwwwk','kwwwkkkwwwwk','kwwkkwkkwwwk','kwwkkkkkwwwk','kywwkkkwwwyk','.kkyyyyyykk.','...kkkkkk...'],
    up:['...kkkkkk...','.kkyykkkykk.','kywwkkwkkwyk','kwwwkkkkkwwk','kwwwwkkkwwwk','kwwwwwwwwwwk','kwwwwwwwwwwk','kywwwwwwwwyk','.kkyyyyyykk.','...kkkkkk...'],
    down:['...kkkkkk...','.kkyyyyyykk.','kywwwwwwwwyk','kwwwwwwwwwwk','kwwwwwwwwwwk','kwwkkkwwwwwk','kwkkwkkwwwwk','kykkkkkwwwyk','.kkkkkyyykk.','...kkkkkk...'],
    shut:['............','............','............','kk........kk','.kkk....kkk.','..kkkkkkkk..','.k.k.kk.k.k.','............','............','............'],
    happy:['............','............','...kkkkkk...','.kkkkkkkkkk.','kkk......kkk','k..........k','............','............','............','............'],
    hurt:['kk........kk','.kkk....kkk.','...kkk.kkk..','.....kkk....','...kkk.kkk..','.kkk....kkk.','kk........kk','............','............','............']};
  const EK={k:C.ink,w:'#ffffff',y:'#ffd84a'};
  const MOUTH={grit:['..kkkkkkkkkkkkkk..','.krrrrrrrrrrrrrrk.','krwwkwwkwwkwwkwwrk','krwwkwwkwwkwwkwwrk','krkkkkkkkkkkkkkkrk','krwwkwwkwwkwwkwwrk','.krrrrrrrrrrrrrrk.','..kkkkkkkkkkkkkk..'],
    roar:['..kkkkkkkkkkkkkk..','.krrrrrrrrrrrrrrk.','krwwkwwkwwkwwkwwrk','krwkddddddddddkwrk','krkddddddddddddkrk','krkdddpppppppddkrk','krwkdpppppppppkwrk','krwwkwwkwwkwwkwwrk','.krrrrrrrrrrrrrrk.','..kkkkkkkkkkkkkk..'],
    smile:['k................k','kkkkkkkkkkkkkkkkkk','.kwwkwwkwwkwwkwwk.','.krwkwwkwwkwwkwrk.','..krrppppppppprk..','...kkkkkkkkkkkk...'],
    oh:['......kkkkkk......','.....krrrrrrk.....','....krddddddrk....','....krddddddrk....','....krddppddrk....','.....krrrrrrk.....','......kkkkkk......'],
    wave:['..................','...kkk....kkk.....','..kwwwkkkkwwwkkk..','.krwwkwwkwwkwwrrk.','..kkkwwkkkkwwkkk..','.....kkk...kkk....']};
  const MK={k:C.ink,r:'#e02c34',w:'#ffffff',d:'#3c0c20',p:'#ff7a5a'};
  // the crest of a wave: blue bands and white fingers
  const CREST=[[1.1,0],[1.02,.4],[.86,.72],[.52,.96],[.06,1.02],[-.42,.9],[-.72,.64],[-.74,.42],[-.52,.54],[-.24,.56],[-.02,.44],[.04,.24],[-.04,0]];
  function wave(S,x,y,w,h,ph,flip=1){const P=smooth(CREST.map(q=>[x+q[0]*w*flip,y-q[1]*h]),2),cx=x-.1*w*flip,cy=y-h*.5;S.part(poly(P,(a,b)=>{const g=Math.sin(Math.hypot((a-cx)/w*1.05,(b-cy)/h)*17-ph*TAU_);return C.blue[g>.7?3:g>.1?2:g>-.62?1:0]}),1);
    const n=P.length,o=[];for(let i=Math.floor(n*.2);i<n*.68;i++){const[a,b]=P[i],r=1.5+1*Math.sin(i*1.3+ph*TAU_)**2;for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++)if(q*q+j*j<=r*r)o.push([a+q,b+j,C.wht[j>r*.3?1:3]])}S.part(o,1);
    for(let i=0;i<5;i++){const[a,b]=P[Math.floor(n*(.44+i*.05))];S.blob([[a-1.5*flip,b+3+i%2,1.9,2.6,[C.wht[1],C.wht[2],C.wht[3],C.wht[3]]]],1)}}
  function float(p){
    const{lean,hr,hx,hy,lx,ly,lo,la,rx,ry,sa,sn,nx,ny,nj,lit,on,fl,mouth,eyes,roll,wv,hb,wx,gone,flame,brow}=p,S=bossSheet();if(gone)return S.done();
    const X=X0,G=BG_,rt=(a,b)=>{const r=rad(lean),c=Math.cos(r),s=Math.sin(r);return[X+(a-X)*c-(b-80)*s,80+(a-X)*s+(b-80)*c]};
    // behind: the big wave
    wave(S,177,82,20,50,wv);
    // the great paper sword, held up behind
    const RH=rt(rx,ry),blade=(B)=>{const a=rad(sa),ux=Math.cos(a),uy=Math.sin(a),px=-uy,py=ux,pts=[],n=52,sg=Math.cos(a)>.2?-1:1;for(let i=0;i<=n;i++){const s=i*1.12+6,b=Math.pow(i/n,2)*7*sg;pts.push([RH[0]+ux*s+px*b,RH[1]+uy*s+py*b])}
      B.limb([RH[0]-ux*9,RH[1]-uy*9],[RH[0]+ux*7,RH[1]+uy*7],3.6,3.6,C.lac,1);
      tube(B,pts,u=>u>.84?Math.max(.8,4.4*(1-u)/.16):4.4,(d,s,q,x,y)=>{const e=q*sg,f=Math.sin(s*.34-flame*1.6)*.55+.1;return e>.62?C.wht[3]:e>.42?C.yel[3]:e<f-.35&&s<48?C.red[e<f-.8?1:2]:e<f&&s<50?C.yel[1]:C.yel[e<-.7?1:e<.1?2:3]});
      B.limb([RH[0]+ux*6+px*5.5,RH[1]+uy*6+py*5.5],[RH[0]+ux*6-px*5.5,RH[1]+uy*6-py*5.5],3.6,3.6,C.gold,1)};
    const ik=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(l1+l2-.2,Math.hypot(dx,dy)||1),g=Math.atan2(dy,dx),c=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return[a[0]+Math.cos(g+s*c)*l1,a[1]+Math.sin(g+s*c)*l1]};
    // an arm: a wide red sleeve with yellow whirls, then a blue guard, then the fist
    const arm=(B,s,h,b,open)=>{const e=ik(s,h,17,16,b);tube(B,line(s,e),u=>8.4-u*1.2,(d,l,q)=>{const w=Math.sin(l*.62+q*2.6);return w>.62?C.yel[T(d,-.1)]:w>.42?C.wht[T(d)]:C.red[T(d,.1)]});
      tube(B,line(e,h),u=>6-u*1.4,(d,l,q)=>l<2.4?C.gold[T(d,.2)]:(Math.floor(l/2.6)&1)?C.blue[T(d,.12)]:C.blue[T(d,-.25)]);tube(B,[h,h],()=>5,(d,l,q)=>C.gold[T(d)]);
      if(open){const a=rad(la),c=[h[0]+Math.cos(a)*5-1,h[1]+Math.sin(a)*5];for(const[g,l,o]of[[-.62,12,-3.6],[-.2,14.5,-1.2],[.2,14.5,1.4],[.62,12.5,3.8]]){const f=[c[0]-Math.sin(a)*o,c[1]+Math.cos(a)*o];tube(B,line(f,[f[0]+Math.cos(a+g*open)*l,f[1]+Math.sin(a+g*open)*l]),u=>2.5-u*.4,(d,l2)=>l2>l-2.6&&d<.6?C.red[2]:C.skin[T(d,.1)])}tube(B,line([c[0]-Math.sin(a)*3,c[1]+Math.cos(a)*3],[c[0]+Math.cos(a+1.45)*10,c[1]+Math.sin(a+1.45)*10]),()=>2.5,d=>C.skin[T(d,.1)]);ball(B,c[0],c[1],6.4,6,(d,i,j)=>(Math.abs(Math.hypot(i-.7,j-.5)-.8)<.1&&d<.75)?C.skin[0]:C.skin[T(d)])}
      else{ball(B,h[0],h[1],5.6,5.2,d=>C.skin[T(d)]);const a=rad(sa),px=-Math.sin(a),py=Math.cos(a);for(let i=-1.5;i<=1.5;i++)B.blob([[h[0]-3*Math.sign(Math.cos(a)||1)*Math.abs(px)+Math.cos(a)*i*2.6,h[1]+Math.sin(a)*i*2.6+Math.abs(py)*3,2,2,C.skin]],0)}};
    // the snake: once round behind him and once in front
    const sw=i=>Math.sin(sn*TAU_-i*.9),scale=g=>(d,s,Q)=>{const q=Q*g;if(q>.4)return(s%4<1.2)?C.yel[1]:C.yel[T(d,-.2)];const z=Math.hypot((s%10-5)/3.4,(q+.3)/.5);return z<.62?C.wht[2]:z<1.05?C.grn[0]:C.grn[T(d,.02)]};
    tube(S,smooth([rt(122,74),rt(150,60),rt(178,50+sw(1)),[188,58+sw(2)],[188,70],[180,78]],1.2),u=>5.6,scale(-1));
    arm(S,rt(166,50),RH,-1,0);
    // the body: a painted coat, crossed at the front, with armour over it
    const B=bossSheet();
    ball(B,X+1,68,28,20,(d,i,j,x,y)=>{const g=Math.hypot(((x+40)%14)-7,((y+44+(Math.floor((x+40)/14)&1)*7)%14)-7);return g>4.4&&g<5.7?C.blue[3]:g<2.6?C.yel[g<1.4?3:2]:C.blue[T(d,.2)]});
    for(const s of[-1,1])B.part(poly([[X-2+s*17,43],[X-2+s*9,42],[X-4-s*8,76],[X-4+s*2,78]],(x,y,u)=>{const a=Math.abs(u-.5)*2;return a>.55?C.wht[a>.88?1:3]:C.red[a<.25?2:1]}),1);
    B.part(poly([[X-10,43],[X+6,43],[X-3,58]],(x,y,u,v)=>C.skin[T(Math.abs(u-.5)*1.6+v*.3)]),1);
    ball(B,X-2,79,24,6.5,(d,i,j,x)=>((x+60)%8<4)?C.pink[T(d)]:C.yel[T(d)]);ball(B,X-4,76,6,5.4,(d,i,j)=>{const g=Math.atan2(j,i);return d>.78?C.gold[1]:d>.62?C.gold[3]:d>.3&&Math.sin(g*3+d*5)>.2?C.red[1]:C.gold[2]});
    spinOn(S,B,lean,X,80,0,0,1);
    // shoulder plates: rows of cords
    const plate=(x,y,a,w=1)=>{const Q=bossSheet();Q.part(poly([[92,44],[108,44],[111,62],[89,62]],(i,j,u,v)=>{const r=Math.floor(v*5),d=Math.abs(u-.5)*2;return v<.12||v>.92||d>.93?C.gold[2]:(v*5)%1<.2?C.ink:[C.red,C.yel,C.pink,C.yel,C.red][Math.min(4,r)][T(d,.2)]}),1);const q=rt(x,y);spinOn(S,Q,a+lean,100,46,q[0]-100,q[1]-46,1,24)};
    plate(168,44,-24);
    // the head, on its own sheet, round (100,56)
    const H=bossSheet(),hw=(i)=>Math.sin(hb*TAU_-i*1.1);
    [[-158,17,24],[-136,16,27],[-112,17,27],[-88,17,29],[-64,18,30],[-40,19,30],[-18,18,29],[4,17,27],[26,15,24]].forEach(([a,w,l],i)=>{const g=rad(a+hw(i)*4),c=[103,54],m=[c[0]+Math.cos(g)*l*.62,c[1]+Math.sin(g)*l*.62],e=[c[0]+Math.cos(g+.28)*l*1.12,c[1]+Math.sin(g+.28)*l*1.12-2];tube(H,smooth([c,m,e],1.1),u=>u<.5?6.4:Math.max(.7,6.4*(1-u)*2),(d,s,q)=>C.hair[Math.abs(q-.1)<.16?3:Math.abs(q+.5)<.2?2:d>.8?0:1])});
    ball(H,99,56,17,17.5,(d,i,j,x,y)=>{// kumadori: red paint that follows the anger in a face
      const a=Math.atan2(j-.05,i+.15),up=Math.abs(i+.18)<.09+(-j-.3)*.12&&j<-.2,ch=j>.0&&j<.85&&d>.5&&Math.abs(Math.sin(a*4.4+.9))<.42&&i>.1;return up||ch?C.red[T(d,.05)]:C.skin[T(d*.92)]});
    ball(H,115,57,3.6,5.4,(d)=>C.skin[T(d,.1)]);
    // the beard, the nose, the mouth
    const M=MOUTH[mouth],my=mouth==='smile'?64:mouth==='wave'?65:63;for(let i=0;i<7;i++){const x=85+i*4.6;tube(H,line([x,69],[x-1.5+(i-3)*.9,78-Math.abs(i-3)*1.5+hw(i)*.5]),u=>3.1*(1-u*.8),(d,s,q)=>C.hair[Math.abs(q)<.25?2:1],0)}
    H.map(M,MK,86,my);
    ball(H,93,58.5,5,4,(d,i,j)=>C.skin[T(d*.9)]);ball(H,97,60,2.6,2.4,d=>C.skin[T(d,.2)]);H.part([[90,61],[91,61],[95,61]].map(([a,b])=>[a,b,C.ink]),0);
    const E=EYE[eyes],big=!/shut|happy|hurt/.test(eyes);if(big){ball(H,105.5,51,7.6,6.6,d=>C.red[1],0);ball(H,87,51,6,6.4,d=>C.red[1],0)}H.map(E,EK,100,46);H.map(E.map(r=>r.slice(0,4)+r.slice(6)),EK,81,46);
    // brows like two flames
    for(const[x,s]of[[98,1],[92,-1]]){const n=brow,q=smooth(s>0?[[x,46+n],[x+7,43-n*.2],[x+14,41-n],[x+21,33-n]]:[[x,46+n],[x-5,43-n*.2],[x-10,41-n],[x-15,34-n]],1);tube(H,q,u=>u<.6?2.7:Math.max(.7,2.7*(1-u)*2.5),(d,s2,q2)=>Math.abs(q2)<.24?'#4a4cb0':C.ink)}
    // a twisted cloth round the brow, and a knot
    tube(H,smooth([[84,41],[90,37],[100,35.6],[110,38],[116,44]],1),()=>2.7,(d,s,q)=>((s+q*3+60)%6<3)?C.wht[T(d)]:C.red[T(d,-.1)]);
    for(const[a,b]of[[122,36],[124,45]])tube(H,line([116,43],[a,b+hw(2)]),u=>1.6+u*1.6,(d,s)=>s%4<2?C.wht[T(d)]:C.red[T(d)]);
    const HP=rt(X-8+hx,36+hy);
    {// (the front arm goes under the chin)
    }
    spinOn(S,H,hr+lean,100,56,HP[0]-100,HP[1]-56,1,52);
    plate(118,46,24);const LH=rt(lx,ly);arm(S,rt(121,54),LH,-1,lo);
    if(p.front){blade(S);const a=rad(sa),q=Math.abs(Math.cos(a))>.7;ball(S,RH[0],RH[1],5.6,5.2,d=>C.skin[T(d)]);for(let i=-1.5;i<=1.5;i++)ball(S,RH[0]+Math.cos(a)*i*2.7-Math.abs(Math.sin(a))*3,RH[1]+Math.sin(a)*i*2.7+(q?1:0),2.1,q?3.6:2,d=>C.skin[T(d,.1)])}else{const Q=bossSheet();blade(Q);/* behind everything drawn so far */const o=[];for(let y=1;y<111;y++)for(let x=1;x<199;x++)if(!has(S,x,y)&&has(Q,x,y))o.push([x,y,Q.g[y][x]]);for(const q of o)S.g[q[1]][q[0]]=q[2];ball(S,RH[0],RH[1],5.4,5,d=>C.skin[T(d)])}
    // front of the snake, and its head
    const N=[nx,ny+sw(4)*1.2],pts=smooth([[182,76],[166,77+sw(1)*.6],[146,73+sw(2)*.8],[128,76+sw(3)*.8],[113,75+sw(3.4)],[N[0]+9,N[1]+6],[N[0]+3,N[1]+1]],1.2);tube(S,pts,u=>5.8-u*1.2,scale(-1));
    {const K=bossSheet(),x=100,y=56,j=nj*5;if(j>.6){tube(K,line([x+4,y+3],[x-7,y+4+j]),u=>3.2-u*.9,(d,s,q)=>C.yel[T(d)]);K.part(poly([[x+3,y],[x-8,y+1],[x-6,y+3+j],[x+3,y+3]],()=>'#7a1430'),0);tube(K,smooth([[x+1,y+2],[x-6,y+3+j*.4],[x-12,y+1+j*.5+sw(1)]],1),()=>1,d=>'#ff4a5a',0);K.part([[x-13,y+sw(1)+j*.5],[x-14,y-1+sw(1)+j*.5],[x-14,y+2+sw(1)+j*.5]].map(q=>[...q,'#ff4a5a']),0)}
      ball(K,x+2,y-1,7.6,5.8,(d,i,q)=>q>.45&&j<.6?C.yel[T(d)]:C.grn[T(d)],1);ball(K,x-5.5,y+.6,5.6,3.6,(d,i,q)=>C.grn[T(d)],0);if(j>.6)K.part([[x-9,y+4],[x-9,y+5],[x-5,y+4],[x-5,y+5]].map(q=>[...q,'#ffffff']),0);
      K.part([[x-10,y-1,C.ink],[x-8,y-1,C.ink]],0);ball(K,x+1,y-3,3.1,3,(d,i,q)=>d>.72?C.ink:'#fff2a0',0);K.part([[x,y-3],[x,y-4],[x,y-2],[x+1,y-3]].map(q=>[...q,C.ink]),0);tube(K,smooth([[x-2,y-6],[x+3,y-8],[x+9,y-10]],1),u=>1.7*(1-u*.6),d=>C.red[2]);tube(K,smooth([[x+7,y+1],[x+11,y+2],[x+14,y]],1),u=>1.8*(1-u*.6),d=>C.red[2]);
      spinOn(S,K,p.nr||0,x,y,N[0]-x,N[1]-y,1,24)}
    // the stand: black lacquer, a lit picture of the sea, a fringe, and wheels
    for(const w of[106,130,158,184]){const r=5;ball(S,w,G-3,r,r,(d,i,j)=>{const g=Math.atan2(j,i)-rad(roll);return d>.72?C.lac[2]:d<.3?C.gold[2]:Math.abs(Math.sin(g*2))<.4?C.lac[3]:C.lac[0]})}
    S.part(poly([[95,80],[195,80],[193,90],[97,90]],(x,y,u,v)=>{const g=y-80;if(g<2||g>8||x<98||x>191)return g===0?C.gold[2]:C.lac[x<100?2:g<2?2:1];if(Math.abs((x-97)%24)<1.5)return C.gold[1];const c=((x+wv*12)%12)-6,q=Math.hypot(c,(y-89)*1.2);return q>6.4?C.wht[2]:q>5?C.blue[0]:q>3.6?C.blue[3]:q>2?C.blue[1]:C.blue[2]}),1);
    // light: how bright each lamp is, from the stand up
    clipGround(S);let g=S.done();
    if(wx<1){const o=g.map(r=>r.slice().fill(null));for(let y=0;y<g.length;y++)for(let x=1;x<199;x++){const X2=Math.round(X+(x-X)/(Math.abs(wx)<.06?.06:wx)),q=X2>0&&X2<199&&g[y][X2];if(q)o[y][x]=q}g=o}
    if(lit===1&&on>=1&&!fl)return g;const lim=94-on*100;
    return g.map((r,y)=>r.map((c,x)=>{if(!c)return c;const e=cl((y-lim)/7),z=D4[(y&3)*4+(x&3)]/16,L=lit*(e>z?1:.12)*(fl&&Math.hypot(x-HP[0],y-HP[1])<25?1-fl:1),k=Math.floor(cl(L,0,1.6)*15+z)/3;return tone(c,k)}))}
  // the same paint with the lamp at k: 0 out, 5 as usual, 8 blazing
  const MEM={};
  function tone(c,k){if(k===5)return c;const key=c+k,m=MEM[key];if(m)return m;const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),l=(v[0]*.3+v[1]*.59+v[2]*.11)/255;let o;if(k<5){const u=k/5,n=[18+l*62,20+l*74,48+l*104];o=v.map((a,i)=>mix(n[i]*.72+a*.2,a,u*u*.4+u*.6))}else{const u=(k-5)/3*(l<.22?0:.3+l*.5);o=v.map((a,i)=>mix(a,[255,250,200][i],cl(u*.62)))}
    return MEM[key]='#'+o.map(a=>Math.round(cl(a,0,255)).toString(16).padStart(2,'0')).join('')}
  const K0={lean:0,hr:0,hx:0,hy:0,lx:97,ly:52,lo:1,la:-112,rx:177,ry:31,sa:-160,sn:0,nx:97,ny:67,nr:0,nj:0,lit:1,on:1,fl:0,mouth:'grit',eyes:'glare',roll:0,wv:0,hb:0,wx:1,flame:0,brow:0,front:1,gone:0,dx:0,y:0,size:1.15};
  const HIT={lean:9,hr:12,hx:3,hy:1,lx:100,ly:46,la:-80,eyes:'hurt',mouth:'oh',nj:1,ny:62,lit:.72,brow:-3,rx:176,ry:62,sa:-104,hb:.3};
  const MIE={lx:90,ly:46,la:-128,lo:1.25,brow:2,mouth:'grit',eyes:'glare',nj:.8,ny:63,sa:-157};
  const ON=32,WAKE=46,CUT=20,HITS=26,OUT=12,BLAZE=26,FALL=36,HITD=41,PAT=24,TURN=38,ROLL=46;
  const BACKSW={lean:6,hr:7,hx:2,rx:177,ry:66,sa:-98,lx:92,ly:50,la:-168,lo:.7,eyes:'glare',mouth:'grit',brow:3,nj:.6,ny:64};
  const DARK={lit:.1,hy:6,hr:-6,brow:3,eyes:'shut',mouth:'grit',lx:104,ly:60,la:-150,lo:.6,rx:172,ry:42,sa:-164,ny:71,lean:-2};
  const TALL={lit:1.6,hy:-2,hr:4,eyes:'open',mouth:'roar',brow:-1,lx:92,ly:34,la:-105,lo:1.4,rx:179,ry:24,sa:-168,nj:1,ny:60,nx:95,lean:2};
  MONSTERS.nebuta=boss4(float,K0,{
    // something enormous is rolled in, and it is quite dark. Then somebody finds the switch
    arrive:[[k=>({dx:112*Math.pow(1-k/27,1.5),lit:.1,eyes:'shut',brow:1,roll:-k*40,y:k%6<2?1:0,hr:k%6<2?1.5:-1,hb:k*.03,sn:k*.02,size:.4+k*.03}),27],[{lit:.1,eyes:'shut',brow:1,roll:-1080,lean:-6,hr:-5,sn:.6},3,2],[{lit:.1,eyes:'shut',brow:1,roll:-1080,sn:.6},4,3],[k=>({lit:1,on:cl((k+1)/11),eyes:'shut',brow:1,roll:-1080,sn:.6+k*.01,hb:.8}),WAKE-34],
      [k=>({...MIE,lit:1.45-k*.07,eyes:'open',mouth:'roar',y:k<2?2:0,hb:.8+k*.05,sn:.72+k*.02}),6,2,'back'],[(k,u)=>({...MIE,hr:Math.sin(u*TAU_)*9,hx:-Math.sin(u*TAU_)*2,hy:1-Math.cos(u*TAU_),hb:1.1+k*.04,sn:.84+k*.012,eyes:'glare'}),11,2],[{hb:2,sn:1},6,5]],
    // the light in him breathes. One lamp is loose
    idle:[[(k,u)=>{const b=Math.sin(u*TAU_*2),f=k===50||k===51||k===54||k===58||k===59?.6:0,lk=k>=50&&k<66;return{lit:1+.15*b,fl:f,hr:Math.sin(u*TAU_)*2.6-(lk?3:0),hy:-b*.8,ly:52+Math.sin(u*TAU_*2+1)*1.4,la:-112+Math.sin(u*TAU_*2)*5,sa:-160+Math.sin(u*TAU_*2-.6)*1.6,sn:u*2,hb:u*2,wv:u,flame:u*4,nx:97+Math.sin(u*TAU_+2)*2,ny:67-Math.sin(u*TAU_)*2,nj:k>=18&&k<27?1:0,eyes:k===12||k===13||k===70||k===71?'shut':lk?'up':'glare',mouth:k>=54&&k<64?'wave':'grit',brow:lk?-3:b*.5}},80,2]],
    // the great paper sword, once across the street
    sweep:[[{...BACKSW,lit:1},9,8],[k=>({...BACKSW,lit:1.05+k*.03,rx:177+wob(k,.7),lean:6+k*.2,flame:k*.35,hb:k*.06,sn:.1+k*.02}),CUT-9,2],[(k,u)=>{const v=u*u*(2-u);return{lean:8-21*v,hr:6-14*v,dx:-20*v,rx:177-60*v,ry:66-8*v,sa:-98-104*v,lx:98+10*v,ly:52+12*v,la:-168+40*v,lo:.7,lit:1.3,mouth:'roar',eyes:'open',brow:1,flame:3+k*.5,hb:.7,nj:1,ny:66+4*v,roll:-60*v}},HITS-CUT+1],[k=>({lean:-13+wob(k,1)*(k<5?1:0),hr:-8,dx:-20,rx:117,ry:58,sa:-204,lx:108,ly:64,la:-128,lo:.7,lit:1.25-k*.03,mouth:'roar',eyes:'glare',brow:2,flame:5+k*.3,hb:.8+k*.05,ny:70,nj:.6,roll:-60}),11,1],[(k,u)=>({dx:-20*(1-u),lean:-13*(1-u)+4*Math.sin(u*3.14),hr:-8*(1-u),rx:mix(117,177,u),ry:mix(58,31,u)-10*Math.sin(u*3.14),sa:mix(-204,-160,u),mouth:'smile',eyes:'glare',roll:-60*(1-u),hb:1.4+k*.05,sn:.8+k*.02,flame:7}),12,2],[{hb:2,sn:1},4,4]],
    // out goes the light. And when it comes back, his shadow is much too big
    shadow:[[(k,u)=>({lit:1-.9*u-(k%3===1?.1:0),hy:6*u,hr:-6*u,brow:3*u,eyes:u<.6?'down':'shut',lx:97+7*u,ly:52+8*u,la:-112-38*u,lo:1-.4*u,ny:67+4*u,sa:-160-4*u,ry:31+11*u,hb:k*.04,sn:k*.02}),OUT],[k=>({...DARK,hb:.5+k*.02,sn:.25+k*.01,lean:-2+wob(k,.4)}),BLAZE-OUT],[k=>({...TALL,lit:1.6-(k%2)*.12,y:k<2?3:0,hb:.8+k*.06,sn:.4+k*.03,flame:k*.4,hr:4+wob(k,1)}),FALL-BLAZE,2,'back'],[k=>({...TALL,lit:1.5,lean:-5,hr:-7,lx:88,ly:58-Math.max(0,4-k)*3,la:-190,eyes:'glare',hb:1.4+k*.05,sn:.7+k*.02}),HITD-FALL+4,3,'in'],[k=>({lit:1.45-k*.04,eyes:'happy',mouth:'smile',hy:k%4<2?-1.5:.5,hr:k%4<2?-3:2,lean:k%4<2?1:-1,ly:48,la:-118,brow:-2,hb:1.6+k*.04,sn:.8+k*.02,nj:k%4<2?1:.3}),11,3],[{hb:2,sn:1},7,6]],
    hurt:[[HIT,5,1],[{lean:-5,hr:-8,lit:.86,eyes:'shut',mouth:'wave',brow:-2,ny:69,hb:.6,sn:.5},4,3],[{lit:1.12,hb:.8,sn:.8},1,2],[{hb:1,sn:1},4,3]],
    // his light goes out. The snake knows which lamp it is. And then the whole parade goes home
    escape:[[HIT,5,1],[k=>({lit:[.9,.4,.75,.25,.6,.16,.36,.1][Math.min(7,k)],hy:Math.min(7,k),hr:-Math.min(9,k*1.4),brow:-4,eyes:'down',mouth:'wave',lx:103,ly:58,la:-160,lo:.6,rx:177,ry:64,sa:-97,ny:69,hb:.4,sn:.3+k*.02}),10,3],[(k,u)=>({lit:.1,hy:7,hr:-9+3*u,brow:-4,eyes:u<.6?'down':'open',mouth:u<.6?'wave':'oh',lx:103,ly:60,la:-160,lo:.6,rx:177,ry:64,sa:-97,nx:97+9*ss(u*1.6),ny:69-31*ss(u*1.6)+(u>.8?2:0),nr:34*ss(u*1.6),nj:u>.75?1:0,sn:.5+k*.02,hb:.5}),PAT-15],[k=>({lit:1.5-k*.05,on:cl((k+1)/4),hy:-2,hr:2,brow:-3,eyes:k<3?'open':'happy',mouth:'smile',lx:91,ly:42,la:-105+Math.sin(k*1.15)*24,lo:1.2,nx:97,ny:63,nj:k%4<2?1:.3,hb:.6+k*.05,sn:.8+k*.03,y:k<3?2:0}),TURN-PAT,2],[(k,u)=>({wx:Math.cos(u*3.1416),eyes:'happy',mouth:'smile',brow:-3,lx:91,ly:42,la:-110,lo:1.2,hb:1.4+k*.05,sn:1.2,lit:1.15,roll:k*30}),ROLL-TURN,1],
      [(k,u)=>({wx:-1,eyes:'happy',mouth:k%8<4?'smile':'roar',brow:-3,lx:91,ly:42,la:-105+Math.sin(k*1.1)*22,lo:1.2,hy:k%6<3?-1.5:1,hr:k%6<3?-3:3,lean:k%6<3?1.5:-1.5,y:k%6<3?1:0,hb:1.8+k*.05,sn:1.4+k*.03,lit:1.15,dx:118*Math.pow(u,1.6),roll:240+500*u,size:1.15*(1-u*.4)}),30],[{gone:1,size:.01},26]]
  },{hits:{sweep:HITS,shadow:HITD},shake:{sweep:HITS,shadow:HITD,arrive:WAKE},gone:102});
  MONSTERS.nebuta.base=K0;

  // ---- light, painted fire, and a shadow
  const L=MONSTERS.nebuta.moves,at=(mv,k)=>L[mv][mv==='idle'?((Math.floor(k)%80)+80)%80:Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))][0],INK='#120722';
  const dz=(x,y)=>(D4[(y&3)*4+(x&3)]+.5)/16;
  // a painted flame: a curl with a black line round it, red, orange, yellow
  const flame=(p,x,y,h,w,k,lean=0)=>{if(h<3)return;const n=Math.ceil(h);for(let j=0;j<n;j++){const v=j/n,W=w*(v<.25?.72+v*1.1:1-Math.pow((v-.25)/.75,1.25)),c=x+Math.sin(v*4.4-k*.75)*w*.42*v+lean*v*h;for(let i=-Math.ceil(W)-1;i<=W+1;i++){const d=Math.abs(i)/Math.max(.6,W);if(d>1+1.3/Math.max(.6,W))continue;const q=d>1?INK:d>.72?'#d8202c':d+v*.55>.72?'#ff6a24':d+v*.8>.5?'#ffb42c':'#fff09a';p(c+i,y-j,q)}}p(x+Math.sin(4.4-k*.75)*w*.42+lean*h,y-n,INK)};
  const GF=['....rr......','...rRRr..rw.','.rrRRRRrrRr.','rkRROORRRrw.','rRROOORRRRr.','.rRROORRrrw.','..wrrrrw..rw','....rr......'],GK={r:'#c41e30',R:'#ff5a34',O:'#ffc860',w:'#fff2d8',k:INK};
  const lamp=(p,x,y,k)=>{for(let j=6;j<24;j++)p(x-1,y+j,j%6<1?'#d8a050':'#7a4a28');const D=[];GF.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')D.push([Math.round(x+5-i),Math.round(y-2+j),GK[c]])}));for(const[a,b]of D)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])p(a+i,b+j,INK);for(const q of D)p(...q);for(let a=0;a<12;a++)if((a+k>>1)%3===0)p(x+Math.cos(a*.52)*11,y+2+Math.sin(a*.52)*9,'#ffb04a')};
  let SH=null;const shade=()=>{if(SH)return SH;const g=float({...K0,...TALL,lit:1,nx:97,ny:60});return SH=g.map((r,y)=>r.map(c=>c&&y<81?1:0))};
  // his shadow on the street, s times his size
  const loom=(p,s,x0,f)=>{const g=shade();for(let y=0;y<GY+1;y++)for(let x=0;x<200;x++){const u=Math.round(X0-6+(x-x0)/s),v=Math.round(81-(GY-y)/s);if(u<1||u>198||v<0||!g[v]||!g[v][u])continue;if(f<1&&dz(x,y)>f)continue;p(x,y,dz(x,y)<(GY-y)/150?'#34123e':'#220c32')}
    if(f<.7)return;const e=(a,b,r,q)=>{const X=x0+(a-X0+6)*s,Y=GY-(81-b)*s;for(let j=-r;j<=r;j++)for(let i=-r*1.25;i<=r*1.25;i++)if((i/r/1.25)**2+(j/r)**2<=1&&j>i*q-r*.55)p(X+i,Y+j,Math.hypot(i,j)<r*.36?'#c02020':'#ffe060')};e(144.5,29,5*s,.45);e(123.5,29,3.8*s,-.45);
    for(let i=-13;i<=13;i++){const X=x0+(132+i-X0+6)*s,Y=GY-(81-46+Math.abs(i)*.22)*s,h=(3-(Math.abs(i%4)))*1.1*s;for(let a=0;a<s;a+=.6)for(let j=-h*.6;j<h;j++)p(X+a,Y+j,'#ff7a30')}};
  BOSS_BACK.nebuta=function(p,mv,k){const P=at(mv,k),li=P.gone?0:(P.lit||0)*cl(P.on);
    if(mv==='shadow'){const d=k<OUT?k/OUT:k<BLAZE?1:0;if(d>0)for(let y=0;y<112;y++)for(let x=0;x<200;x++)if(dz(x,y)<d)p(x,y,y<GY?'#04030e':'#141030');
      if(k>=BLAZE&&k<HITD+13){const f=k<HITD+4?1:1-(k-HITD-4)/9,r0=(k-BLAZE+2)*48,W=['#fff0a8','#ffd05c','#ffa03c','#e8683a','#a83c48'];for(let y=0;y<112;y++)for(let x=0;x<200;x++){const r=Math.hypot(x-X0,(y-48)*1.15);if(r>r0||dz(x,y)>=f)continue;if(y<GY)p(x,y,W[Math.max(0,Math.min(4,Math.floor(r/32+dz(x,y)-.2+(Math.floor(Math.atan2(y-48,x-X0)*7+100)%2?.35:0))))]);else if(dz(x,y)<.6)p(x,y,r<90?'#fff0b0':'#ffc87c')}
        const s=.45+.75*ss((k-BLAZE)/8);loom(p,s,mix(112,72,ss((k-BLAZE)/8))-(k>=FALL?Math.min(5,k-FALL)*1.4:0),k<HITD+3?1:1-(k-HITD-3)/9)}
      return}
    if(li>.3&&P.wx>.9){const cx=X0+(P.dx||0);for(let y=GY;y<GY+12;y++)for(let x=Math.max(0,cx-60);x<Math.min(200,cx+60);x++){const X=Math.round(x),r=Math.hypot((x-cx)/60,(y-GY)/12);if(r<1&&dz(X,y)<(1-r)*.9*li)p(X,y,'#ffe4a4')}}};
  BOSS_FX.nebuta=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=at(mv,k),PAPER=['#ff5a34','#ffdc3c','#5ce87c','#ffffff'];
    const conf=(q,n,x,w,seed,life=40)=>{if(q<0||q>life)return;for(let i=0;i<n;i++){const r=j=>fxRand(i,seed+j),X=x+(r(1)-.5)*w+Math.sin(q*.3+i)*4,Y=-6-r(2)*26+q*(1.7+r(3)*1.4);if(Y<0||Y>GY+6)continue;const f=(q+i*3>>1)%4,c=[C.red,C.yel,C.grn,C.pink,C.blue][i%5];p(X,Y,c[2]);if(f)p(X+1,Y,c[f===2?3:1]);if(f>1)p(X,Y+1,c[1]),p(X+1,Y+1,c[2])}};
    if(mv==='idle'){const q=k%80;for(const s of[50,54,58])star(p,q-s,X0-24,11,5,BC.gold);for(let i=0;i<4;i++){const u=((k*.6+i*20)%80)/80,x=X0-44+i*28+Math.sin(u*9+i)*4,y=74-u*66;if(u>.08&&u<.8)p(x,y,u<.5?'#ffd860':'#ff8a3c')}}
    if(mv==='arrive'){for(let i=0;i<5;i++)puff(p,k-3-i*5,X0+80-i*22,GY,8,BC.snow,i);for(const s of[0,1])puff(p,k-28,X0-40+s*76,GY,13,BC.snow,s);star(p,k-ON,X0-40,GY-10,8,BC.gold);if(k>=34&&k<WAKE)for(let i=0;i<14;i++){const y=GY-(k-34)/11*94+fxRand(i,k)*8,x=X0-46+fxRand(i,k+2)*96;p(x,y,'#fff6b8');p(x+1,y,'#ffcc48')}
      const w=k-WAKE;ring(p,w,X0-8,40,20,110,BC.gold,.8,8);ring(p,w-3,X0-8,40,10,80,[C.red[1],C.red[2],C.red[3],'#ffffff'],.8,8);star(p,w-1,92,42,12,BC.gold);if(w>=0&&w<9)for(let i=0;i<22;i++){const a=i*TAU_/22+.1,r=58+w*7;for(let q=0;q<13-w;q++)p(X0-8+Math.cos(a)*(r+q),42+Math.sin(a)*(r+q)*.8,i%2?'#ffdc3c':'#ff5a34')}conf(w,46,120,180,3)}
    if(mv==='sweep'){const X=X0+(P.dx||0);if(k>=5&&k<CUT+1)for(let i=0;i<5;i++){const v=i/4;flame(p,172-v*4+Math.sin(k+i)*.6,GY-34-v*46+4,(5+v*7)*Math.min(1,(k-4)/8),3+v*1.4,k+i*2,-.15)}star(p,k-CUT+4,174,12,14,BC.gold);
      if(k>=CUT&&k<HITS+9){// one big stroke of the brush, and fire along it
        const u=cl((k-CUT)/(HITS-CUT)),v=u*u*(2-u),a1=-98-104*v,fade=Math.max(0,k-HITS)/9,a0=mix(-98,-202,fade*.95),cx=X0-9-v*16,cy=GY-38;for(let a=a0;a>a1;a-=.7){const g=rad(a),t=cl((a-a0)/(a1-a0||1)),w=17*Math.sin(Math.min(1,t*1.15)*1.7)*(1-fade*.7);for(let q=0;q<w;q+=.8){const R=71-q,x=cx+Math.cos(g)*R*1.06,y=cy+Math.sin(g)*R*.92,e=q/w;if(y<GY+4)p(x,y,q<1?INK:e<.22?'#ffffff':e<.45?'#ffe45c':e<.72?'#ff8a2c':'#dc2434')}}
        for(let i=0;i<8;i++){const t=(i+.5)/8,a=mix(a0,a1,t);if(a1>a-3)continue;const g=rad(a);flame(p,cx+Math.cos(g)*73,cy+Math.sin(g)*66+4,(9+i%3*4)*(1-fade),4,k+i*3,.25)}}
      const h=k-HITS;star(p,h,HX+8,GY-24,21,BC.gold);ring(p,h,HX+6,GY+1,10,46,[C.red[1],C.red[2],C.yel[2],'#ffffff'],.3,9);if(h>=0&&h<18)for(let i=0;i<9;i++)flame(p,HX-22+i*7,GY+3-(i%2)*2,(13+((i*5)%4)*5)*Math.min(1,(h+1)/3)*(h>9?1-(h-9)/9:1),4.4,k+i*2,-.12);conf(h-1,20,60,120,8,34);for(let i=0;i<3;i++)puff(p,h-1-i,X-60+i*22,GY,10,BC.snow,i)}
    if(mv==='shadow'){if(k>OUT-2&&k<BLAZE){const o=Math.min(1,(k-OUT+2)/6);for(const[x,w,s]of[[142,7,1],[123,5.4,-1]])for(let j=-5;j<=5;j++)for(let i=-w;i<=w;i++){const e=(i/w)**2+(j/(5*o))**2;if(e<=1&&j>i*s*.42-2.6)p(x+i,43+j,Math.hypot(i+2,j)<2?INK:e>.6?'#ff9a2c':'#ffe860')}
        if(k>OUT+6)for(const x of[104,108])p(x,62,'#c8ff60');glint(p,k-OUT-7,138,38,5)}
      const b=k-BLAZE;star(p,b,X0-8,40,26,BC.gold);ring(p,b,X0-8,40,20,130,['#ffa03c','#ffd05c','#fff0a8','#ffffff'],.85,7);
      // the hand of the shadow comes down
      if(k>=FALL-3&&k<HITD+11){const u=cl((k-FALL+3)/(HITD-FALL+3)),y=mix(-44,GY-15,u*u),f=k<HITD+3?1:1-(k-HITD-3)/8,cx=HX+3;const q=(X,Y,c)=>{if(Y<GY+4&&dz(Math.round(X),Math.round(Y))<f)p(X,Y,c)};for(let Y=-2;Y<y-6;Y++){const w=8+(y-Y)*.06;for(let i=-w;i<=w;i++)q(cx+10+(y-Y)*.32+i,Y,i>w-1.6?'#ff9a3c':i<-w+1.2?'#a83c58':INK)}
        for(const[a,l,r]of[[150,17,4],[118,24,4.2],[92,26,4.4],[66,24,4.2],[28,19,4]]){const g=rad(a);for(let d=0;d<l;d+=.8)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const m=Math.hypot(i,j),R=r*(1-Math.pow(d/l,3)*.7);if(m<=R)q(cx+Math.cos(g)*(9+d)+i,y+Math.sin(g)*(4+d)+j,m>R-1.3&&d>3?(i>0?'#ff9a3c':'#a83c58'):INK)}}
        for(let j=-12;j<=12;j++)for(let i=-14;i<=14;i++)if((i/14)**2+(j/12)**2<=1)q(cx+i,y+j,INK);for(const[a,l,r]of[[150,17,2.6],[118,24,2.8],[92,26,3],[66,24,2.8],[28,19,2.6]]){const g=rad(a);for(let d=0;d<l*.8;d+=.8)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(Math.hypot(i,j)<=r)q(cx+Math.cos(g)*(9+d)+i,y+Math.sin(g)*(4+d)+j,INK)}}
      const h=k-HITD;for(const s of[-1,1])for(let i=0;i<3;i++)puff(p,h-i,HX+4+s*(16+i*10),GY,13-i*2,BC.snow,i);ring(p,h,HX+4,GY+1,12,64,['#6a2458','#a83c78','#ffa03c','#fff0a8'],.28,9);star(p,h,HX+4,GY-22,20,['#6a2458','#e8683a','#ffd05c','#ffffff'])}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,X0-14,44,17,BC.gold);bits(p,k,X0-10,42,26,PAPER,{sp:4.4,up:2.6,seed:4,life:18})}
    if(mv==='escape'){for(const s of[7,9,11])star(p,k-s,X0-24+s*2,20+s,6,BC.gold);if(k>=PAT-3&&k<PAT+3)glint(p,k-PAT+3,118,34,5);const w=k-PAT;ring(p,w,X0-8,44,16,96,BC.gold,.8,8);star(p,w,112,34,14,BC.gold);conf(w-2,64,110,220,5,70);conf(w-20,50,110,220,9,60);
      for(let i=0;i<4;i++)puff(p,k-TURN-i*2,X0-30+i*20,GY,10,BC.snow,i);for(let i=0;i<5;i++){const x=-14-i*17+(k-ROLL+4)*4.6;if(k>=ROLL-4&&x>-14&&x<214)lamp(p,x,60-Math.abs(Math.sin(k*.45+i*1.3))*9+(i%2)*5,k+i)}}
  };
}
