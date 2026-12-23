'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Weepy watering can: a tin can that goes about like a very young elephant. Its spout is its trunk and it is full to the brim, so the
// smallest thing makes it run over. It does not know that everything it cries on begins to grow.
{
  const X0=68,W0=137,H0=98,G0=84,R=Math.round,PI=Math.PI;
  const C={tin:['#a8622a','#e8a83a','#ffd95e','#fff6b8'],steel:['#5a6490','#97a6c8','#d3def0','#ffffff'],ear:['#b8583e','#ea8a5c','#ffb488','#ffd8b4'],leg:['#96562c','#d6943a','#f6c752','#ffeb9c'],nail:['#c8b48c','#fff0cc','#ffffff','#ffffff'],wood:['#6a3a2c','#a8643e','#dc9a5a','#ffcf90'],water:['#2a72c8','#58b4f2','#a8e4ff','#ffffff'],snow:['#8fb4cc','#cfe6ee','#f4fbfb','#ffffff'],green:['#1f6a42','#3fa04c','#86d058','#d8f490'],ink:'#231434',pink:'#f58a80'};
  // far eye, near eye, and the brows, which are nearly always like this
  const EYES={
    teary:['...dd...dd....','.dd.......dd..','.kkkk...kkkkk.','kwwkkk.kwwkkkk','kwwkkk.kwwkkkk','kkkkkk.kkkkkkk','kbbbwk.kbbbbwk','.kbbk...kbbbk.'],brim:['...dd...dd....','.dd.......dd..','.kkkk...kkkkk.','kwwkkk.kwwkkkk','kkkkkk.kkkkkkk','kbbbbk.kbbbbbk','bbbbwb.bbbbbwb','.bbbb...bbbbb.'],
    down:['...dd...dd....','.dd.......dd..','.kkkk...kkkkk.','kkkkkk.kkkkkkk','kkkkkk.kkkkkkk','kwwkkk.kwwkkkk','kwwkkk.kwwkkkk','.kkkk...kkkkk.'],wide:['..d.......d...','.kkkk...kkkkk.','kwwwwk.kwwwwwk','kwwwwk.kwwwwwk','kkkwwk.kkkwwwk','kkkwwk.kkkwwwk','kwwwwk.kwwwwwk','.kkkk...kkkkk.'],
    happy:['..............','..............','..............','..kk.....kkk..','.kkkk...kkkkk.','kk..kk.kk...kk','..............','..............'],shut:['...dd...dd....','.dd.......dd..','..............','..............','kk..kk.kk...kk','.kkkk...kkkkk.','..kk.....kkk..','..............'],
    squeeze:['..............','.dd.......dd..','kk..........kk','..kk......kk..','....kk..kk....','..kk......kk..','kk..........kk','..............'],hurt:['..............','..............','k...k...k...k.','.k.k.....k.k..','..k.......k...','.k.k.....k.k..','k...k...k...k.','..............'],
    up:['...dd...dd....','.dd.......dd..','.kkkk...kkkkk.','kkwwkk.kkwwkkk','kkwwkk.kkwwkkk','kkkkkk.kkkkkkk','kkkkkk.kkkkkkk','.kkkk...kkkkk.'],
  };
  const MOUTH={wobble:['.k..k..','k.kk.kk'],bawl:['..kkkkkk..','.kmmmmmmk.','kmmmmmmmmk','kmmmmmmmmk','kmmttttmmk','.kttttttk.','..kkkkkk..'],sob:['.kkkkk.','kmmmmmk','kmtttmk','.kkkkk.'],smile:['k.....k','.kkkkk.'],o:['.kk.','kmmk','.kk.'],grit:['kkkkkkk','kwkwkwk','kkkkkkk']};
  const lit=(nx,ny)=>{const n=nx*nx+ny*ny,l=-.5*nx-.66*ny+.52*Math.sqrt(Math.max(0,1-n));return l>.8?3:l>.32?2:l>-.12?1:0};
  const bez=(a,b,c,d,n=30)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j]))}return o};
  const B0={dx:0,rise:0,y:0,sq:0,a:0,tr:[-9,3,-19,6,-22,-9],ear:0,far:0,eyes:'teary',mouth:'wobble',feet:[0,0,0,0],lift:[0,0,0,0],tail:0,wl:0,dent:0,flower:0,sit:0,flip:0,hop:0};
  // where the end of the trunk is, from the middle of the feet, and which way it points
  const spin=(p,x,y)=>{const a=p.a*PI/180,c=Math.cos(a),s=Math.sin(a),v=y+12;return[x*c-v*s,-12+x*s+v*c-p.y]};
  const trunk=q=>{const r=[-13,-21+q.sq*.5],t=q.tr,P=[r,[r[0]+t[0],r[1]+t[1]],[r[0]+t[2],r[1]+t[3]],[r[0]+t[4],r[1]+t[5]]].map(([x,y])=>spin(q,x,y));return bez(...P,34)};
  const rose=q=>{const l=trunk({...B0,...q}),b=l[l.length-1],a=l[l.length-4],d=Math.atan2(b[1]-a[1],b[0]-a[0]);return[b[0]+Math.cos(d)*7,b[1]+Math.sin(d)*7,d]};
  function draw(p){
    const q={...B0,...p},S=pxSheet(W0,H0),X=X0,gy=G0-1,B=pxSheet(W0,H0),bx=X,by=gy,at=(x,y)=>{const[a,b]=spin(q,x,y);return[X+a,gy+b]};
    // legs like four small buckets. The far ones first
    const leg=(i,x,far)=>{const h=at(x,-13),f=q.sit?[h[0]-6+q.feet[i],h[1]+9-q.lift[i]]:[X+x+q.feet[i],gy-q.lift[i]-q.hop],r=far?[C.leg[0],C.leg[0],C.leg[1],C.leg[1]]:C.leg,o=[],n=Math.max(4,Math.hypot(f[0]-h[0],f[1]-h[1]));for(let j=0;j<=n;j+=.5){const t=j/n,w=4+t*1.1,cx=h[0]+(f[0]-h[0])*t,cy=h[1]+(f[1]-h[1])*t;for(let u=-w;u<=w;u+=.5)o.push([cx+u,cy,t>.8&&t<.9?C.steel[far?0:u<0?2:1]:r[u<-w*.45?3:u<w*.15?2:u<w*.65?1:0]])}S.part(o,1);S.part([[f[0]-4,f[1],C.nail[far?0:1]],[f[0]-3,f[1],C.nail[far?0:1]],[f[0]-1,f[1],C.nail[far?0:1]],[f[0],f[1],C.nail[far?0:1]],[f[0]+2,f[1],C.nail[far?0:0]]])};
    leg(2,-3,1);leg(3,15,1);
    // the tail is a bit of wire with a bow on it
    {const a=at(16,-27),t=q.tail,l=bez(a,[a[0]+7,a[1]-1-t*.4],[a[0]+9,a[1]+5-t],[a[0]+11,a[1]+6-t*1.5],14);S.part(l.flatMap(([x,y])=>[[x,y,C.steel[2]],[x,y+1,C.steel[0]]]),1);const e=l[14];S.blob([[e[0]-1.4,e[1]+1,2.6,2.2,C.water],[e[0]+2.6,e[1]+1,2.6,2.2,C.water]],1).part([[e[0]+.6,e[1]+1,C.water[0]]])}
    // everything from here is one stiff piece of tin, drawn straight and then tipped
    const top=-41+q.sq,cxy=(x,y)=>[bx+x,by+y];
    // an ear is a big soft flap with a point at the bottom, pink inside
    const ear=(x,y,a,r,far)=>{const u=a*PI/180,c=Math.cos(u),s=Math.sin(u),z=(m,n)=>[bx+x+m*c-n*s,by+y+m*s+n*c],A=z(r*.78,-r*.1),D=z(r*.72,r*.72);B.blob([[A[0],A[1],r*.86,r*.92,C.tin,1],[D[0],D[1],r*.52,r*.62,C.tin,.4]],1,(X,Y,t,nx,ny)=>{const d=Math.min(Math.hypot((X-A[0])/(r*.86),(Y-A[1])/(r*.92)),Math.hypot((X-D[0])/(r*.52),(Y-D[1])/(r*.62))+.12);return far?C.tin[Math.max(0,t-1)]:d<.68?C.ear[d>.56&&nx+ny<0?0:Math.min(3,t)]:null})};
    ear(-10,top+9,-176-q.far,12,1);
    // the handle, with a wooden grip in the middle
    {const l=bez(cxy(-7,top-2),cxy(-6,top-19),cxy(17,top-19),cxy(17,top+6),40);const o=[];l.forEach(([x,y],i)=>{const g=i>13&&i<27;for(let d=-1.4;d<=(g?1.6:1);d+=.5)for(let e=-(g?0:1.2);e<=(g?0:1.2);e+=.6)o.push([x+e,y+d,(g?C.wood:C.steel)[d<-.8?3:d<.4?2:d<1?1:0]])});B.part(o,1)}
    // the can: enamel over tin, two steel bands, a row of rivets, a painted daisy, and chips
    const o=[],bot=-11;for(let y=top;y<=bot+4;y++){const t=(y-top)/(bot-top),w=16+t*2.6+q.sq*.35;for(let x=-Math.ceil(w);x<=w;x++){const u=x/w;if(Math.abs(u)>1)continue;const c=Math.sqrt(1-u*u)*4;if(y>bot+c-.4)continue;const low=y-c,k=u<-.82?1:u<-.42?3:u<.2?2:u<.68?1:0;let v=C.tin[k];const band=low>bot-4.6&&low<bot-2.2||low>top-.6&&low<top+1.6;if(band)v=C.steel[k];else if(Math.abs(low-(bot-6.4))<.5&&(x+60)%5===0)v=C.steel[Math.min(3,k+1)];
        o.push([bx+x,by+y,v])}}B.part(o,1);
    B.map(['..w.w..','.wwwww.','wwyowwl','.wooow.','wwooowl','.wwlwl.','..w.l..'],{w:'#ffffff',l:'#cdd6f0',y:'#ffe27a',o:'#f0803c'},bx+7,by-20-R(q.sq*-.3),1); // a painted daisy
    for(const[a,b,n]of[[-16,-15,3],[1,-36,2],[4,-14,3]])for(let i=0;i<n;i++)B.part([[bx+a+i,by+b,C.steel[1]],[bx+a+i,by+b+1,i<n-1?C.steel[0]:null]]); // chips in the enamel
    // the opening: water to the very edge, and the half lid that is its forehead
    const w=[];for(let i=-16;i<=16;i++)for(let j=-4;j<=4;j++){const d=(i/16.4)**2+(j/4.4)**2;if(d>1)continue;const lv=j+q.wl*i/16;w.push([bx+i,by+top+j,d>.78?C.steel[j<0?1:i<0?3:2]:lv<-1.6?C.tin[0]:lv<-.4?C.water[3]:(i*3+j*7+99)%9<2?C.water[2]:C.water[1]])}B.part(w,1);
    B.blob([[bx-7,by+top+1,10.4,7,C.tin,1],[bx-3,by+top+1.4,8,5.4,C.tin]],1,(x,y)=>y>by+top+3.6-Math.abs(x-bx+6)*.12?C.steel[x<bx-8?3:x<bx-1?2:1]:null);
    if(q.dent)B.part([-4,-3,-2,-1,0,1,2,3].flatMap(i=>[-2,-1,0,1,2].filter(j=>(i/4.4)**2+(j/2.4)**2<1).map(j=>[bx-9+i,by+top-1+j,i*.5+j<-1.2?C.tin[0]:i*.5+j<.6?C.tin[1]:C.tin[3]])));
    else{const s=[];for(let i=-12;i<=-3;i++)for(let j=0;j<(i<-10||i>-5?1:2);j++)s.push([bx+i,by+top-6+Math.abs(i+7)*.3+j+(i>-5?1:0),C.snow[j?2:3]]);B.part(s)}
    // the face
    const K={k:C.ink,w:'#ffffff',b:C.water[1],d:C.tin[0],m:'#8a1f42',t:'#ff8c96'},ex=bx-15,ey=by+top+9;
    B.map(EYES[q.eyes],K,ex,ey-1);for(const[a,b]of[[-15,8],[2,8]])B.part([[bx+a,ey+b,C.pink],[bx+a+1,ey+b,C.pink],[bx+a+2,ey+b,C.pink],[bx+a+1,ey+b+1,C.pink]]);
    const mo=MOUTH[q.mouth];B.map(mo,K,bx-(q.mouth==='bawl'?8:q.mouth==='sob'||q.mouth==='grit'?6:5),ey+(q.mouth==='bawl'?9:10));
    ear(4,top+8,4+q.ear,15,0);
    B.part([[bx+7,by+top+6,C.steel[3]],[bx+8,by+top+6,C.steel[1]],[bx+7,by+top+9,C.steel[3]],[bx+8,by+top+9,C.steel[1]]]);
    // tip it over its feet
    {const a=-q.a*PI/180,c=Math.cos(a),s=Math.sin(a),out=[];for(let j=-64;j<=12;j++)for(let i=-46;i<=46;i++){const v=j+12,g=B.g[by+R(-12+i*s+v*c)],z=g&&g[bx+R(i*c-v*s)];if(z)out.push([X+i,gy+j-q.y,z])}S.part(out,1)}
    leg(0,-9,0);leg(1,9,0);
    // the trunk: tin rings, and the rose at the end with its small holes
    const l=trunk(q),n=l.length,tr=[];l.forEach(([x,y],i)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(n-1,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/m,ny=(b[0]-a[0])/m,h=4.6-i/n*2;for(let d=-h;d<=h;d+=.45){const t=lit(nx*d/h,ny*d/h);tr.push([X+x+nx*d,gy+y+ny*d,i%6===3?C.tin[Math.max(0,t-1)]:i%6===4&&t>1?C.tin[3]:C.tin[t]])}});S.part(tr,1);
    const e=l[n-1],a=l[n-4],d=Math.atan2(e[1]-a[1],e[0]-a[0]),ux=Math.cos(d),uy=Math.sin(d),ro=[];for(let t=-1;t<=5;t+=.4){const h=2.8+Math.max(0,t)*.95;for(let v=-h;v<=h;v+=.45)ro.push([X+e[0]+ux*t-uy*v,gy+e[1]+uy*t+ux*v,C.steel[lit(-uy*v/h,ux*v/h)]])}S.part(ro,1);
    const f=[];for(let v=-7;v<=7;v+=.45)for(let t=-2.2;t<=2.2;t+=.45){if((v/7.2)**2+(t/2.4)**2>1)continue;f.push([X+e[0]+ux*(5.6+t)-uy*v,gy+e[1]+uy*(5.6+t)+ux*v,Math.abs(t)<1.1&&(R(v)+20)%3===0?C.steel[0]:v*ux-t<0?C.steel[3]:C.steel[2]])}S.part(f,1);
    if(q.flower)bloom((x,y,c)=>S.part([[x,y,c]]),X+e[0]+ux*8,gy+e[1]+uy*8,1);
    return S.done();
  }
  const bloom=(p,x,y,n)=>{for(const[i,j]of[[0,-2],[1,-2],[2,-1],[2,1],[0,2],[1,2],[-1,1],[-2,0],[-1,-1],[-2,-1],[2,0],[-1,2]])p(x+i,y+j,'#ffffff');for(const[i,j]of[[-2,1],[1,3],[3,1]])if(n)p(x+i,y+j,'#ff9ab4');p(x,y,'#ffb52e');p(x+1,y,'#f58a3c');p(x,y+1,'#ffd96a');p(x+1,y+1,'#ffb52e');p(x,y-1,'#fff0a8');p(x+1,y-1,'#ffd96a')};
  const TROT=k=>{const a=k%4<2;return{feet:a?[-4,3,3,-3]:[3,-3,-4,3],lift:a?[3,0,0,3]:[0,3,3,0],y:k%2?2:0,ear:k%2?10:-4,wl:k%4<2?1.6:-1.6,tail:k%4<2?3:-2}};
  const UPT=[-10,-5,-12,-20,-4,-26],OUT=[-10,0,-18,-7,-27,-14],LOW=[-9,4,-15,10,-19,15];
  const ONE=(k,q)=>({...B0,...q});
  const M=MONSTERS.wateringcan={draw,w:W0,h:H0,x:X0,g:G0,land:19,gone:66,moves:{
    // it comes in backwards, because it does not want to see who is there. It bumps into the silence, turns round, and there you are
    arrive:tween(B0,[[(k,u)=>({...TROT(k),flip:1,dx:84-52*u,eyes:'shut',tr:LOW,mouth:'grit'}),16],[{flip:1,dx:30,eyes:'wide',mouth:'o',tr:LOW,ear:-10,tail:6},4,2],[{flip:1,dx:30,eyes:'up',mouth:'o',tr:[-10,2,-20,0,-24,-12],ear:16,tail:9,sq:-1},6,3],[{flip:1,dx:28,sq:4,eyes:'shut',mouth:'grit',tr:LOW,ear:24,wl:2},2,2],
      [{dx:16,y:10,hop:9,sq:-3,a:6,eyes:'wide',mouth:'o',tr:UPT,ear:-34,far:20,wl:-2.4,tail:10,feet:[-3,3,-2,3]},3,1],[{dx:4,y:4,hop:3,sq:-2,a:2,eyes:'wide',mouth:'o',tr:UPT,ear:-24,far:14},2,1],[{sq:4,eyes:'wide',mouth:'o',tr:OUT,ear:16,wl:2.4,feet:[-3,3,-2,2]},2,1],[{sq:-1,eyes:'wide',mouth:'o',tr:OUT,ear:-26,far:16},6,2],[{eyes:'brim',mouth:'wobble',ear:12},7,4],[{},3,3]]),
    // a drop falls off the end of its trunk, and up comes a flower. It has never been so happy. It has a good smell of the flower, and sniffs it right up
    idle:tween(B0,[[{ear:4},4,3],[{sq:-2,ear:-8,wl:1.6,eyes:'brim',a:1},2,1],[{ear:4,wl:-1.4},5,3],[{sq:-2,ear:-8,wl:1.4,eyes:'brim',a:1},2,1],[{ear:4,wl:-1,eyes:'brim'},6,3],[{eyes:'down',tr:[-9,3,-20,5,-24,-4],ear:6,a:-1},7,4],[{eyes:'wide',mouth:'o',tr:[-9,0,-18,-3,-24,-9],ear:-22,far:14,sq:-1},6,2],
      [k=>({eyes:'happy',mouth:'smile',tr:[-9,1,-18,0,-23,-8+(k%4<2?0:2)],ear:k%4<2?-20:8,far:k%4<2?14:0,tail:k%4<2?6:-4,sq:k%4<2?-1:1,a:k%4<2?1:-1}),12],[{eyes:'happy',mouth:'smile',tr:[-8,6,-18,9,-22,7],a:-4,ear:4},6,4],[{eyes:'shut',mouth:'grit',tr:[-9,6,-18,8,-22,5],a:0,sq:-1,ear:-4,far:4},4,4],[{eyes:'wide',mouth:'o',tr:[-9,2,-20,3,-24,-8],flower:0,ear:-20,far:12},6,4],[{eyes:'down',mouth:'o',tr:[-9,4,-18,9,-22,4],ear:8,a:-2},7,3],[{eyes:'brim',ear:10,sq:1},5,3],[{},4,4]]),
    // one sob, two sobs, a very long breath; and then all of it comes out of the front
    attack:tween(B0,[[{eyes:'brim',sq:1,ear:8},2,1],[{eyes:'brim',mouth:'sob',sq:-2,y:1,ear:-10,tr:[-9,1,-18,-1,-22,-14]},2,1],[{eyes:'brim',mouth:'grit',sq:2,ear:10},2,1],[{eyes:'squeeze',mouth:'o',a:12,sq:-4,y:1,ear:-40,far:26,tr:[-8,-6,-6,-22,6,-27],lift:[5,0,4,0],feet:[-4,1,-4,1],wl:2.6,tail:8},7,4],[{eyes:'squeeze',mouth:'bawl',a:-7,sq:2,ear:26,far:-6,tr:OUT,feet:[-3,2,-2,2],wl:-2.4,tail:-4},1],
      [k=>({eyes:'squeeze',mouth:'bawl',a:-7+(k%2?2:0),sq:k%2?0:2,ear:k%4<2?26:12,far:k%4<2?-6:4,tr:[-10,0,-18,-7+(k%4<2?0:3),-27,-14+(k%4<2?0:4)],feet:[-3,2,-2,2],wl:k%2?2:-2,tail:k%4<2?-4:5}),15],[{eyes:'shut',mouth:'sob',sq:-1,ear:-6,tr:[-9,2,-18,2,-22,-12]},3,2],[{eyes:'brim',sq:1,ear:6},3,2],[{},3,3]]),
    hurt:[[ONE(0,{dx:6,a:15,sq:-2,y:2,eyes:'hurt',mouth:'bawl',ear:-44,far:28,tr:[-8,-6,-10,-22,2,-28],lift:[7,0,6,0],feet:[-5,2,-5,2],wl:3,tail:10,dent:1}),2],[ONE(0,{dx:9,a:8,sq:2,eyes:'hurt',mouth:'sob',ear:-26,far:16,tr:[-10,-2,-16,-12,-10,-22],feet:[-3,3,-2,3],lift:[2,0,1,0],wl:-2.6,tail:6,dent:1}),4],[ONE(0,{dx:5,a:-3,sq:2,eyes:'shut',mouth:'wobble',ear:16,wl:2,dent:1}),3],[ONE(0,{dx:1,sq:-1,eyes:'brim',ear:-4,wl:-1}),2]],
    // it has a dent. It cries on to the snow under its own feet; and what was asleep in there wakes up, and takes it out through the roof
    escape:tween(B0,[[{dx:6,a:15,sq:-2,y:2,eyes:'hurt',mouth:'bawl',ear:-44,far:28,tr:[-8,-6,-10,-22,2,-28],lift:[7,0,6,0],feet:[-5,2,-5,2],wl:3,tail:10,dent:1},3],[{dx:8,a:8,sq:2,eyes:'hurt',mouth:'sob',ear:-26,far:16,tr:[-10,-2,-16,-12,-10,-22],feet:[-3,3,-2,3],wl:-2.6,dent:1},4],[{dx:8,eyes:'down',mouth:'o',tr:LOW,ear:10,dent:1,a:-3},4,3],[{dx:8,eyes:'brim',mouth:'wobble',tr:LOW,ear:14,dent:1,sq:2},3,2],
      [k=>({dx:8,eyes:'squeeze',mouth:'bawl',a:3+(k%2?2:0),sq:k%2?-1:1,ear:k%4<2?20:4,far:6,tr:[-9,3,-16,8,-19+(k%4<2?0:2),14],wl:k%2?2:-2,dent:1}),12],[{dx:8,eyes:'wide',mouth:'o',tr:LOW,ear:-26,far:16,dent:1,sq:-2,y:1},4,2],
      [(k,u)=>({dx:8,rise:R(u*13),eyes:'wide',mouth:'o',sit:1,feet:[-3,3,-3,3],lift:[k%2,1-k%2,1-k%2,k%2],tr:OUT,ear:-34,far:22,dent:1,a:k%2?3:-3,wl:k%2?2:-2}),5],[(k,u)=>({dx:8+Math.sin(u*5)*3,rise:R(13+118*u**1.7),eyes:k<4?'up':'happy',mouth:k<4?'o':'smile',sit:1,feet:[-3,3,-3,3],lift:[k%4<2?3:0,k%4<2?0:3,k%4<2?0:3,k%4<2?3:0],tr:[-9,-5,-14,-18+(k%4<2?0:5),-22+(k%4<2?0:6),-26+(k%4<2?0:3)],ear:k%4<2?-36:10,far:k%4<2?24:0,a:k%8<4?4:-4,tail:k%4<2?8:-4}),18],[{dx:220,rise:150,sit:1},8]]),
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,W=C.water,I=['#3f8ac8','#8fd6f4','#dff6ff','#ffffff'];
    const drop=(X,Y,z=1)=>{p(X,Y-2,W[2]);p(X-1,Y-1,W[3]);p(X,Y-1,W[2]);p(X+1,Y-1,W[1]);p(X-1,Y,W[2]);p(X,Y,W[1]);p(X+1,Y,W[0]);if(z>1){p(X-2,Y,W[2]);p(X+2,Y,W[0]);p(X-1,Y+1,W[1]);p(X,Y+1,W[0]);p(X+1,Y+1,W[0])}else p(X,Y+1,W[0])};
    const map=(F,X,Y,K)=>F.forEach((r,j)=>[...r].forEach((c,i)=>c!=='.'&&p(R(X)+i-3,R(Y)+j-3,K[c]))),blobs=(X,Y,z)=>map(z?['...o...','..o3o..','.o321o.','o32210o','o32110o','.o110o.','..ooo..']:['..o..','.o3o.','o321o','o210o','.ooo.'],X,Y,{o:'#1f5cae',0:W[1],1:W[1],2:W[2],3:W[3]}),chip=(X,Y,z)=>map(z?['..ooo..','.o332o.','o33221o','o32211o','o22110o','.o110o.','..ooo..']:['.ooo.','o332o','o321o','o210o','.ooo.'],X,Y,{o:'#4a86c0',0:I[1],1:I[2],2:I[2],3:I[3]});
    const gem=(X,Y)=>{for(const[a,b,c]of[[0,-2,3],[-1,-1,3],[0,-1,3],[1,-1,2],[-2,0,3],[-1,0,2],[0,0,2],[1,0,1],[2,0,0],[-1,1,1],[0,1,1],[1,1,0],[0,2,0]])p(X+a,Y+b,I[c])};
    const spike=(s,X,h,lean,w)=>{if(s<0||s>19)return;const u=s<2?.5+s*.35:1;for(let j=0;j<h*u;j++){const e=w*(1-j/(h*u))+.4;for(let i=-e;i<=e;i++){if(s>12&&fxRand(R(X+i)*7+j,s)<(s-12)*.15)continue;p(X+i+lean*j,G+1-j,i<-e*.3?I[3]:i<e*.4?I[2]:I[1])}p(X+lean*j+e+1,G+1-j,I[0])}};
    const splash=(s,X,Y)=>{if(s<0||s>5)return;for(const e of[-1,1]){p(X+e*(1+s),Y-s*1.6+s*s*.4,W[2]);p(X+e*(2+s*1.6),Y-s+s*s*.35,W[3])}};
    const pose=(m)=>{let t=k;for(const[q,n]of M.moves[m]){if(t<n)return q;t-=n}return M.moves[m][M.moves[m].length-1][0]};
    if(mv==='arrive'){for(let i=0;i<4;i++)puff(p,k-2-i*4,x+82-i*13,G,3.4,FX_C.snow,i);if(k<16)for(let i=0;i<3;i++){const s=(k+i*2)%6;drop(x+66-k*3.4+i*9,G-44-s*2+s*s*.7)}puff(p,k-28,x+28,G,6);puff(p,k-33,x-10,G,8);puff(p,k-33,x+14,G,8,FX_C.snow,3);bits(p,k-33,x+4,G-46,12,W,{sp:2.4,up:2.6,seed:6});if(k>=35&&k<41)for(const[a,b,c,d]of[[-34,-50,-3,-2],[-26,-57,-2,-3],[-39,-41,-4,-1]])for(let i=0;i<4;i++)p(x+a+c*i*.7,G+b+d*i*.7,i<2?'#ffd257':'#fff0b0')}
    if(mv==='idle'){const t=k%M.len,X=x-39;
      if(t>=11&&t<16)drop(x-41,G-28+(t-11));if(t>=16&&t<20){const s=t-16;drop(X,G-24+s*s*2.6)}splash(t-20,X,G);
      if(t>=21&&t<53){const s=t-21,h=Math.min(9,s*1.6);for(let j=0;j<h;j++){const a=X+Math.sin(j*.5)*.8;p(a,G-j,C.green[2]);p(a+1,G-j,C.green[0])}if(s>2){p(X-2,G-3,C.green[2]);p(X-1,G-2,C.green[1]);p(X-3,G-4,C.green[3]);p(X+3,G-4,C.green[1]);p(X+2,G-3,C.green[0]);p(X+4,G-5,C.green[2])}if(s<7)for(const[a,b]of[[0,0],[1,0],[0,-1],[1,-1]])p(X+a,G-h+b,s>4?'#ffd0dc':C.green[3]);else if(t<52)bloom(p,X,G-h-2,1);
        if(s>=7&&s<12)glint(p,s-7,X+1,G-h-2,4)}
      if(t>=52&&t<56){const u=(t-52)/4;for(let i=0;i<6;i++){const v=Math.min(1,u+i*.1);p(X+4*v+Math.sin(i*2+t)*2*(1-v),G-10-v*5+i%3,i%2?'#ffffff':'#ff9ab4')}}
      if(t>=53&&t<71){const s=t-53,h=s<8?9:Math.max(3,9-(s-8)*.8);for(let j=0;j<h;j++){const a=X-(s>8?Math.max(0,j-3)*(s-8)*.09:0);p(a,G-j,C.green[2]);p(a+1,G-j,C.green[0])}if(s<14){p(X-2,G-3,C.green[2]);p(X-1,G-2,C.green[1]);p(X+3,G-4,C.green[1]);p(X+2,G-3,C.green[0])}}}
    if(mv==='attack'){for(const t of[3,5])bits(p,k-t,x-4,G-46,8,W,{sp:2,up:2.6,seed:t,life:9});puff(p,k-13,x-10,G,8);puff(p,k-13,x+16,G,6,FX_C.snow,2);
      // five jets out of the rose. On the way they turn to ice
      for(let s=13;s<29;s++){const age=k-s;if(age<0||age>6)continue;let q=B0,t=s;for(const[a,n]of M.moves.attack){if(t<n){q=a;break}t-=n}const[rx,ry]=rose(q);for(let i=0;i<6;i++){const u=(age+i*.16)/6;if(u>1)continue;const tx=H+18+fxRand(s*6+i,3)*48,ty=-4-fxRand(s*6+i,4)*42,X=x+rx+(tx-x-rx)*u,Y=G+ry+(ty-ry)*u-Math.sin(u*PI)*(14+i*4);if(u<.5)i%3?blobs(X,Y,i%3===2):drop(X,Y,2);else i%3?chip(X,Y,i%3===2):gem(X,Y)}}
      if(k>=13&&k<29)for(const e of[-1,1])for(let i=0;i<3;i++){const s=(k+i*2)%6,X=x-9+e*(8+s*2.6),Y=G-34-s*3+s*s*.75;if(Y<G)drop(X,Y)} // and out of both eyes
      star(p,k-19,H+44,G-28,11,FX_C.ice);for(let i=0;i<5;i++)bits(p,k-19-i*2,H+28+fxRand(i,5)*28,G-10-fxRand(i,6)*30,8,I,{sp:2.6,seed:i,life:9});[[-22,9,-.3,3],[-12,16,-.12,4],[0,11,.06,3.4],[12,19,.12,4.4],[23,12,.26,3.6],[31,7,.4,3]].forEach(([a,h,l,w],i)=>spike(k-19-i%3*2,H+38+a,h,l,w));for(let i=0;i<3;i++)puff(p,k-19-i*3,H+24+i*16,G,6,FX_C.snow,i)}
    if(mv==='hurt'||mv==='stun'){star(p,k,x-8,G-24,10,FX_C.gold);for(let r=0;r<2;r++){const s=k-1-r*2;if(s>=0&&s<5)for(const e of[-1,1])for(let a=-34;a<=34;a+=4){const q=a*PI/180,d=27+s*4;p(x+4+e*Math.cos(q)*d,G-27+Math.sin(q)*d,s<3?'#ffffff':'#ffe27a');p(x+4+e*Math.cos(q)*(d+1),G-27+Math.sin(q)*d,'#ffb52e')}}bits(p,k,x+8,G-48,18,W,{sp:2.8,up:3,seed:2});puff(p,k-2,x+14,G,6)}
    if(mv==='escape'){star(p,k,x-8,G-24,10,FX_C.gold);bits(p,k,x+8,G-48,18,W,{sp:2.8,up:3,seed:2});const X=x+8,q=pose('escape'),up=k<62?q.rise||0:150;
      if(k>=14&&k<27)for(const e of[-1,1])for(let i=0;i<5;i++){const s=(k*1.1+i*1.5)%8,a=X-9+e*(7+s*2.6),Y=G-36-s*3.4+s*s*.72;if(Y<G)drop(a,Y,i%2+1);else splash(s-6,a,G)}
      if(k>=16&&k<34){const w=Math.min(20,(k-15)*2.4);for(let i=-w;i<=w;i++)for(let j=0;j<3;j++)if((i/w)**2+((j-1)/1.7)**2<1)p(X+i,G+1+j,j?(i*3+k)%9<3?W[2]:W[1]:W[2])}
      // what comes up
      const sp=(a,h,s)=>{for(let j=0;j<h;j++){p(a+s*j*.3,G-j,C.green[2]);p(a+1+s*j*.3,G-j,C.green[0])}if(h>2){p(a-1+s*h*.3,G-h,C.green[3]);p(a+s*h*.3,G-h-1,C.green[3]);p(a+2+s*h*.3,G-h,C.green[2]);p(a+3+s*h*.3,G-h-1,C.green[3])}};
      if(k>=20&&k<60)for(const[a,t,m,s]of[[-23,20,8,-1],[-14,24,5,1],[24,22,7,1],[17,26,4,-1]])if(k>=t&&(k<52||fxRand(a+40,k)>(k-52)/9))sp(X+a,Math.min(m,(k-t)*1.4),s);
      if(k>=29&&k<74){const lf=(cx,cy,l,w,s,g=C.green)=>{for(let i=0;i<=l;i++){const t=i/l,h=w*Math.sin(PI*Math.min(1,t**.7*.96+.02)),y=cy-Math.sin(t*2.2)*l*.16;for(let j=-h;j<=h;j++){if(k>60&&fxRand(R(cx+s*i)*5+R(y+j),k)<(k-60)/13)continue;p(cx+s*i,y+j,Math.abs(j)<.6?g[3]:j<0?g[2]:j>h-1.2?g[0]:g[1])}}};
        const top=G+1-up;for(let y=G+1;y>=Math.max(-2,top);y--){if(k>60&&fxRand(y,k)<(k-60)/13)continue;const a=X+Math.sin(y*.09+up*.05)*Math.min(4,up*.08),g=Math.min(4,1.6+up*.03+(y-top)*.02);for(let i=-g;i<=g;i++)p(a+i,y,C.green[i<-g*.4?3:i<g*.2?2:i<g*.7?1:0]);if((G-y)%9===4)p(a-g,y,C.green[0])}
        for(let i=0;i<6;i++){const d=16+i*19;if(up>d+4){const y=G-d,n=Math.min(14,(up-d)*.45),a=X+Math.sin(y*.09+up*.05)*3;lf(a+(i%2?3:-3),y,n,n*.26,i%2?1:-1)}}
        if(top>-20){const n=Math.min(24,8+up*1.3);lf(X-1,top+1,n,5,-1);lf(X+1,top+1,n,5,1)}}
      puff(p,k-29,X-14,G,8);puff(p,k-29,X+14,G,8,FX_C.snow,3);bits(p,k-29,X,G-2,20,FX_C.snow,{sp:3,up:3,seed:8});for(let i=0;i<9;i++){const s=k-35-i*2;if(s>=0&&s<15)drop(X-20+fxRand(i,3)*40,G-14-i*9+s*s*.6)}}
  }};
  M.len=M.moves.idle.reduce((a,q)=>a+q[1],0);
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
