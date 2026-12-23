'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The tea doll: for three hundred years it has carried one cup of tea to one guest, bowed, and carried it back. It is
// perfectly polite. It is only that nobody has mended the brake.
{
  const C={robe:['#4a1a6a','#8a3cb4','#c878e8','#f2c2ff'],skirt:['#3c1c5e','#6c3496','#a05cc8','#d8a0f0'],silk:['#b08a9c','#f0dccc','#fff6e4','#ffffff'],red:['#7e1530','#d8323e','#ff6a50','#ffb088'],gold:['#7a4210','#cc8420','#ffc844','#fff4b0'],wood:['#6a3420','#ac6434','#dc9a54','#ffd896'],
    skin:['#c8a0a8','#f4dcd4','#fffaf2','#ffffff'],hair:['#120e26','#26204a','#4a4280','#8a8ad0'],lac:['#4a0c1c','#a01c2c','#e0443c','#ff9a7a'],dark:'#2a1020',tea:['#2c6a34','#62a83c','#a8dc58','#e4fca0'],cup:['#5a7a9c','#b8d4e4','#f0fbff','#ffffff'],ink:'#160e26',glow:['#a8501c','#ff9c30','#ffdc70','#fffbd8']};
  const X0=147,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=u=>{u=cl(u);return u*u*(3-2*u)},mix=(a,b,u)=>a+(b-a)*u,has=(S,x,y)=>S.g[y]&&S.g[y][x];
  const poly=(pts,f)=>{const o=[],n=pts.length;let a=1e9,b=-1e9;for(const q of pts){a=Math.min(a,q[1]);b=Math.max(b,q[1])}for(let y=Math.round(a);y<=Math.round(b);y++){const xs=[],Y=Math.min(b-.01,Math.max(a+.01,y));for(let i=0;i<n;i++){const[c,d]=pts[i],[e,g]=pts[(i+1)%n];if(d>Y!==g>Y)xs.push((e-c)*(Y-d)/(g-d)+c)}xs.sort((c,d)=>c-d);for(let q=0;q+1<xs.length;q+=2){const l=Math.round(xs[q]),r=Math.round(xs[q+1]);for(let x=l;x<=r;x++){const c=f(x,y,r>l?(x-l)/(r-l):.5,(y-a)/(b-a||1));if(c)o.push([x,y,c])}}}return o};
  const spinOn=(S,B,a,px,py,dx,dy,sep=0,R=60)=>{const r=-rad(a),c=Math.cos(r),s=Math.sin(r),o=[];for(let y=Math.max(1,Math.floor(py+dy-R));y<Math.min(111,py+dy+R);y++)for(let x=Math.max(1,Math.floor(px+dx-R));x<Math.min(199,px+dx+R);x++){const u=x-dx-px,v=y-dy-py,q=has(B,Math.round(px+u*c-v*s),Math.round(py+u*s+v*c));if(q)o.push([x,y,q])}S.part(o,sep)};
  // a cog wheel, turned by a (in degrees)
  const cog=(x,y,r,n,a,R=C.gold,put)=>{const o=[],A=rad(a);for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++){const d=Math.hypot(i,j),g=Math.atan2(j,i)-A,t=Math.cos(g*n)>.05?r+1.3:r-.5;if(d>t)continue;const spoke=r>4&&d>r*.32&&d<r*.68&&Math.cos(g*4)<.35;if(spoke)continue;o.push([Math.round(x+i),Math.round(y+j),d<r*.22?C.dark:R[d>r*.8?(i+j<0?3:1):i+j<-r*.3?3:i+j<r*.5?2:1]])}return o};
  // a folding fan: gold paper, a wave along the edge. open 0..1
  const fan=(S,x,y,a,open,r=16,w=1)=>{const h=78*open+3,o=[],A=rad(a),cx=Math.cos(A),sy=Math.sin(A);for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const u=i/w,d=Math.hypot(u,j);if(d>r||d<1)continue;let g=Math.atan2(j,u)-A;g=Math.atan2(Math.sin(g),Math.cos(g))*57.3;if(Math.abs(g)>h)continue;const f=d/r,rib=Math.floor((g+h)/12),e=((g+h)%12)/12;
      const c=f<.38?C.wood[e<.4?3:1]:f>.93?C.gold[3]:f>.78?C.red[e<.5?2:1]:f>.72?C.silk[3]:f>.52&&f<.6&&rib%2?C.silk[3]:C.gold[e<.5?3:e<.85?2:1];o.push([Math.round(x+i),Math.round(y+j),c])}S.part(o,1);S.blob([[x,y,1.8,1.8,C.lac]],0)};
  const cupAt=(S,x,y,s=1)=>{S.part(poly([[x-6,y-9],[x+6,y-9],[x+5,y-2],[x+3,y],[x-3,y],[x-5,y-2]],(a,b,u,v)=>v>.36&&v<.62?['#2c5cb0','#4a88e0'][(a+b)&1?0:1]:C.cup[u<.25?3:u<.62?2:1]),1);S.part([-4,-3,-2,-1,0,1,2,3,4].map(i=>[Math.round(x)+i,Math.round(y)-9,C.tea[i<-1?3:i<2?2:1]]),0)};
  const EYE={
    calm:['.......','kkkkkkk','kwkkkwk','.wkkkw.','.wkkkw.','..kkk..'],open:['.kkkkk.','kwwkkkk','kwwkkkw','kwkkkkw','.wkkkw.','..kkk..'],wide:['.kkkkk.','kwwwwwk','kwwkwwk','kwkkkwk','kwwkwwk','.kkkkk.'],
    shut:['.......','.......','k.....k','kk...kk','.kkkkk.','.......'],happy:['.......','..kkk..','.kk.kk.','kk...kk','k.....k','.......'],hurt:['kk...kk','.kk.kk.','..kkk..','..kkk..','.kk.kk.','kk...kk'],
    dizzy:['.kkkkk.','k.....k','k.kkk.k','k.k.k.k','k.kk..k','.k...k.'],low:['.......','.......','kkkkkkk','.wkkkw.','..kkk..','.......']};
  const EK={k:C.ink,w:'#ffffff'};
  function doll(p){
    const{lean,nod,ht,roll,key,bob,hx,hy,tt,tray,cup,nx,ny,fx,fy,fn,un,ba,bb,bn,fo,neck,na,eyes,mouth,sp,win,gone,dx,sq}=p,S=bossSheet();if(gone)return S.done();
    const X=X0,G=BG_,spin=sp>=0,rt=a=>{const r=rad(lean),c=Math.cos(r),s=Math.sin(r);return[X+a[0]*c-(a[1]+31)*s,G-31-bob+a[0]*s+(a[1]+31)*c]},T=win*9;
    // the great key in its back
    const kw=Math.cos(rad(key)),K=rt([spin?0:25,-41]);if(!spin){S.limb(rt([10,-42]),[K[0]+3,K[1]],2,2,C.gold,1);const o=[];for(const s of[-1,1])for(let j=-10;j<=10;j+=.6)for(let i=-10;i<=10;i++){const d=Math.hypot(i,j);if(d<9.4&&d>4.4)o.push([Math.round(K[0]+8+i*.7),Math.round(K[1]+s*11*kw+j*Math.max(.2,Math.abs(kw))),C.gold[i+j<-5?3:i+j<4?2:d>7?0:1]])}S.part(o,1);S.blob([[K[0]+7,K[1],3.4,3.6,C.gold]],1)}
    // long wooden arms from the back
    const wood=(s,e,h,open,a,w=1)=>{S.limb(s,e,2.6,2.3,C.wood,1);S.limb(e,h,2.3,2,C.wood,1);S.blob([[e[0],e[1],3.1,3.1,C.gold]],1);if(open>=0)fan(S,h[0],h[1],a,open,17,w);S.blob([[h[0],h[1],2.8,2.8,C.wood]],1)};
    const ARM=[];
    if(spin)for(let i=0;i<4;i++){const a=rad(sp+i*90),c=Math.cos(a),s=Math.sin(a),lv=i&1?-52:-40;ARM.push({s,f:()=>{const a0=[X+c*7,G+lv-bob+s*2],h=[X+c*31,G+lv-bob-3+s*6],e=[X+c*19,G+lv-bob+3+s*4];if(i&1)wood(a0,e,h,1,c>0?-8:188,.35+.65*Math.abs(c));else{sleeve(a0,h,3);fan(S,h[0],h[1],c>0?-8:188,1,17,.35+.65*Math.abs(c))}}})}
    function sleeve(a,h,drop){const e=[(a[0]+h[0])/2+1,(a[1]+h[1])/2+drop];S.limb(h,[h[0]+(a[0]-h[0])*.2,h[1]+(a[1]-h[1])*.2],2.8,2.6,C.wood,1);const w=[mix(h[0],e[0],.34),mix(h[1],e[1],.34)],dn=spin?5:9;S.part(poly([[a[0]+(a[0]>w[0]?2:-2),a[1]-3],[w[0],w[1]-4],[w[0],w[1]+dn],[mix(w[0],a[0],.45),mix(w[1],a[1],.45)+dn+1],[mix(w[0],a[0],.72),mix(w[1],a[1],.72)+5],[a[0]+(a[0]>w[0]?3:-3),a[1]+4]],(x,y,u,v)=>{const m=Math.abs(x-w[0])<2.2;return m?C.red[v<.5?2:1]:((x*3+y*5)%17===0?C.gold[2]:C.silk[v<.28?3:v<.6?2:v<.85?1:0])}),1);S.blob([[h[0],h[1],3,2.8,C.wood]],1)}
    if(!spin&&un>0){const s=rt([6,-46]),e=[s[0]+Math.cos(rad(ba))*19*un,s[1]+Math.sin(rad(ba))*19*un],h=[e[0]+Math.cos(rad(bb))*17*un,e[1]+Math.sin(rad(bb))*17*un];wood(s,e,h,bn,bb);const s2=rt([-4,-47]),e2=[s2[0]-Math.cos(rad(ba))*17*un,s2[1]+Math.sin(rad(ba))*19*un],h2=[e2[0]-Math.cos(rad(bb))*17*un,e2[1]+Math.sin(rad(bb))*17*un];wood(s2,e2,h2,bn,180-bb)}
    for(const q of ARM)if(q.s<0)q.f();
    const NH=[X+nx,G+ny-bob],FH=[X+fx,G+fy-bob];
    if(!spin){sleeve(rt([-10,-46]),FH,4);if(fn>=0)fan(S,FH[0],FH[1],-150,fn,15)}
    // wheels under the hem
    for(const w of[14,-15]){const o=[],x=X+w,y=G-6;for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j);if(d>6.6)continue;const g=Math.atan2(j,i)-rad(roll);o.push([x+i,y+j,d>4.9?C.wood[i+j<-2?2:i+j<4?1:0]:d<1.7?C.gold[2]:Math.abs(Math.sin(g*2))<.36?C.wood[2]:C.dark])}S.part(o,1)}
    // the skirt: stiff silk in pleats, gold at the hem, and a round window so that you can see the works
    const top=G-33-bob,bot=G-7,rowW=v=>12+15*Math.pow(v,.72)+(v>.9?1:0);
    {const o=[];for(let y=Math.round(top);y<=bot;y++){const v=(y-top)/(bot-top),w=rowW(v);for(let x=Math.ceil(X-w);x<=X+w;x++){const u=(x-X)/w,pl=Math.sin(Math.asin(cl(u,-1,1))*5.2+.4+(spin?-rad(sp)*2:0)),l=-u*.75+pl*.42+(1-v)*.15,t=l>.62?3:l>.02?2:l>-.55?1:0,hem=v>.86;let c=C.skirt[t];if(hem){const q=((x-X+60)%8)-4,z=Math.hypot(q,(y-bot)*1.1-.5);c=v<.9?C.gold[Math.max(1,t)]:z<4.4&&z>2.6?C.gold[Math.max(1,t)]:C.red[Math.max(0,t-(z<1.4?0:1))]}else if(v>.3&&(Math.round(u*21)%4===0)&&(y+Math.round(u*3))%7<2)c=C.gold[Math.min(3,t+1)];o.push([x,y,c])}}S.part(o,1)}
    if(!spin){const wx=X-7,wy=G-20-bob*.5,o=[],r=8.6;for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const d=Math.hypot(i,j);if(d<=r+.6)o.push([wx+i,wy+j,d>r-1.6?C.gold[i+j<-4?3:i+j<4?2:1]:d>r-3?'#1c0c18':'#3a1420'])}S.part(o,1);const f=(L)=>S.part(L.filter(q=>Math.hypot(q[0]-wx,q[1]-wy)<r-1.8),1);f(cog(wx+4,wy+4,3.4,6,-roll*1.2-key,[C.wood[0],C.wood[0],C.wood[1],C.wood[2]]));f(cog(wx-2,wy-1,4.6,7,roll+key))}
    // body above the waist, on its own sheet
    const U=bossSheet(),sc=spin?.45+.55*Math.abs(Math.cos(rad(sp))):1,at=(a,b)=>[X+a*sc,G+b-bob];
    U.part(poly([at(-11,-50),at(9,-50),at(12,-32),at(-12,-32)],(x,y,u,v)=>C.silk[u<.3?3:u<.7?2:1]),1);
    // stiff shoulders, like wings
    const wing=(P,f)=>U.part(poly(P.map(q=>at(q[0],q[1])),(x,y,u,v)=>{const s=(f?1-u:u);return v<.1||s<.05?C.gold[f?2:3]:((x+y*2)%11===0&&(x-y)%3===0)?C.gold[2]:C.robe[f?(u<.45?2:v<.4?2:1):(v<.25?3:v<.62?2:1)]}),1);
    wing([[3,-52],[28,-57],[27,-47],[12,-32],[3,-31]],1);wing([[-4,-52],[-30,-57],[-28,-46],[-13,-31],[-5,-31]],0);
    if(!spin||Math.cos(rad(sp))>0){const n=at(-2,-32);U.part(poly([at(-7,-53),at(4,-53),n],(x,y,u,v)=>u<.24||u>.78?C.red[u<.3?2:1]:C.silk[3]),1);U.part(poly([at(-4,-53),at(2,-53),at(-1,-42)],(x,y,u,v)=>u<.3||u>.72?C.gold[2]:C.skin[1]),0);
      U.part(cog(at(17,-46)[0],at(17,-46)[1],3.2,6,20),0)}
    {const o=[];for(let i=-13;i<=13;i++)for(let j=0;j<4;j++)o.push([Math.round(X+i),Math.round(G-34-bob+j),j===0?C.silk[3]:j===3?C.silk[0]:C.silk[i<-4?3:i<5?2:1]]);U.part(o,1);U.blob([[X-3,G-32-bob,3.4,2.6,C.red],[X-7,G-31-bob,3,2,C.red],[X+1,G-31-bob,3,2,C.red]],1)}
    spinOn(S,U,lean,X,G-31-bob,0,0,1);
    // the head: white porcelain, hair in a fringe, a top knot with a cord. It can come up on a spring
    const N=rt([-2,-52]),HX_=N[0]+Math.sin(rad(lean+na))*neck,HY=N[1]-Math.cos(rad(lean+na))*neck;
    if(neck>1){const o=[],n=Math.ceil(neck*2.4),l=Math.max(2,Math.round(neck/5.5));for(let i=0;i<=n;i++){const u=i/n,a=u*l*TAU_;for(let q=0;q<2;q++)o.push([Math.round(mix(N[0],HX_,u)+Math.cos(a)*5.4),Math.round(mix(N[1],HY,u)+Math.sin(a)*1.4+q),Math.sin(a)>0?C.gold[Math.cos(a)<0?3:2]:C.gold[0]])}S.part(o,1)}else S.limb([N[0],N[1]+2],[HX_,HY],3.4,3.4,C.skin,1);
    const H=bossSheet(),hX=X,hY=G-64,fc=Math.cos(rad(ht)),fs=Math.sin(rad(ht)),F=bossSheet();
    // hair behind
    H.blob([[hX+2,hY-1,15.5,14.5,C.hair,1],[hX+4,hY+6,13,9,C.hair,1]],1,(x,y,t)=>t===3?C.hair[2]:null);
    
    if(fc>-.2){const o=-4+fs*9,ew=cl(.55+fc*.5,.4,1);
      F.blob([[hX-2+fs*3,hY+1,13*ew,12,C.skin,6],[hX-3+fs*3,hY+7,9*ew,6.5,C.skin,6]],1,(x,y,t)=>t===0?C.skin[1]:null);
      const mx=Math.round(hX+o),my=hY+3,E=EYE[eyes];F.map(E,EK,mx-9,my-5);F.map(E.map(r=>r.slice(0,7)),EK,mx+3,my-5);
      for(const s of[-7,5])for(let i=0;i<3;i++)F.part([[mx+s+i,my-9-(eyes==='wide'?2:eyes==='hurt'?-1:0),'#6a5a8a']],0);
      F.part([[-10,3],[-9,3],[-8,3],[-10,4],[-9,4],[-8,4],[6,3],[7,3],[8,3],[6,4],[7,4],[8,4]].map(([a,b])=>[mx+a,my+b,'#ff9c98']),0);
      // a jaw that drops, like every good puppet's
      const J=mouth==='open'?4:mouth==='oh'?2:0;F.part([0,1,2,3,4].flatMap(j=>[[mx-4,my+4+j,'#c89aa2'],[mx+3,my+4+j,'#c89aa2']]),0);
      if(J){const q=[];for(let j=0;j<J+1;j++)for(let i=-3;i<=2;i++)q.push([mx+i,my+4+j,j===J?C.skin[2]:C.dark]);F.part(q,0);F.part([-2,-1,0,1].map(i=>[mx+i,my+4,C.red[1]]),0)}else F.part([[-1,5],[0,5],[-2,4],[1,4]].slice(0,mouth==='smile'?4:2).concat([[-1,4],[0,4]]).map(([a,b])=>[mx+a,my+b,C.red[1]]),0)}
    if(fo>0&&fc>0){// open like two doors; the works are behind
      const g=[];for(let j=-12;j<=13;j++)for(let i=-13;i<=12;i++)if((i/12.6)**2+(j/12.6)**2<1)g.push([hX-2+i,hY+2+j,C.dark]);H.part(g,1);const inn=q=>((q[0]-hX+2)/11.6)**2+((q[1]-hY-2)/11.6)**2<1;const D=[C.gold[0],'#8a5018',C.gold[1],C.gold[2]];H.part(cog(hX+3,hY+9,5.4,9,-roll-key,D).filter(inn),1);H.part(cog(hX-8,hY+8,4,7,key+roll+20,D).filter(inn),1);H.part(cog(hX-2,hY-5,4.6,8,-key,D).filter(inn),1);
      for(const s of[-6,3]){H.blob([[hX+s,hY+1,4.2,4.2,C.glow]],1);H.part([[hX+s-1,hY+1,C.ink],[hX+s-1,hY+2,C.ink],[hX+s-2,hY+1,C.ink],[hX+s-2,hY+2,C.ink]],0)}
      const w=Math.round(fo*11),L=[],R=[];F.g.forEach((r,y)=>r.forEach((c,x)=>{if(c){const l=x<hX-3,q=1-fo*.42,ax=l?hX-15:hX+11;(l?L:R).push([Math.round(ax+(x-ax)*q)+(l?-w*.6|0:w*.6|0),y+(l?0:0),c])}}));H.part(L,1);H.part(R,1)}
    else H.part(F.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[])),0);
    // fringe and side locks go over the face
    {const o=[];for(let i=-15;i<=16;i++){const top=Math.sqrt(Math.max(0,1-((i-1)/16)**2))*15,b=fc>-.2?(i<-12||i>12?6:-5-(i+30)%3*.6):11;for(let y=Math.round(-1-top);y<=b;y++)if(fo<=0||y<-6)o.push([hX+i,hY+y,C.hair[y<-1-top+2?1:(y>-13+Math.abs(i)*.3&&y<-9.5+Math.abs(i)*.34)?(i<6?3:2):(i&3)===0?0:1]])}H.part(o,1);if(fo<=0||fo>0)for(const[a,b]of[[-15,1],[13,1]])H.part(poly([[hX+a-1,hY-4],[hX+a+3,hY-4],[hX+a+3,hY+9],[hX+a-1,hY+9]],(x,y,u)=>C.hair[u<.4?(a<0?2:1):1]),1)}
    H.blob([[hX+2,hY-19,4.6,4,C.hair],[hX+7,hY-21,5,3,C.hair]],1);H.limb([hX+2,hY-15],[hX+9,hY-12],1.6,2,C.red,1);H.limb([hX+2,hY-15],[hX-5,hY-13],1.6,2,C.red,1);H.blob([[hX+2,hY-15,2.6,2.2,C.red]],1);
    spinOn(S,H,lean+nod,X-1,G-52,HX_-X+1,HY-G+52+1,1);
    for(const q of ARM)if(q.s>=0)q.f();
    // tray and cup: in its hands, or on its head
    const plate=(x,y,a)=>{const B=bossSheet();B.part(poly([[x-13,y-2],[x+13,y-2],[x+12,y+1],[x+9,y+2],[x-9,y+2],[x-12,y+1]],(q,b,u,v)=>v<.3?C.lac[u<.6?3:2]:C.lac[u<.4?2:1]),1);if(cup)cupAt(B,x,y-2);spinOn(S,B,a,x,y,0,0,1,24)};
    if(tray===1)plate(X+hx,G+hy-bob,tt);if(tray===2){const h=[HX_+Math.sin(rad(lean+nod))*37,HY-Math.cos(rad(lean+nod))*33];S.limb([h[0]-9,h[1]+3],[h[0]+9,h[1]+3],1,1,C.lac,0);plate(h[0],h[1],lean+nod+tt)}
    if(!spin){sleeve(rt([10,-46]),NH,6);if(fn>=0)fan(S,NH[0],NH[1],-30,fn,15)}
    return clipGround(S).done();
  }
  const K0={lean:0,nod:0,ht:0,roll:0,key:20,bob:0,hx:-33,hy:-41,tt:0,tray:1,cup:1,nx:-22,ny:-38,fx:-38,fy:-38,fn:-1,un:0,ba:-40,bb:-80,bn:-1,fo:0,neck:0,na:0,eyes:'calm',mouth:'smile',sp:-1,win:0,gone:0,sq:0,dx:0,y:0,size:.62};
  // a tick is a quick turn and a stop: s(k,n) counts the ticks
  const tk=(k,n)=>Math.floor(k/n)+ss((k%n)/3);
  const HIT={lean:13,neck:12,na:14,nod:14,bob:-5,eyes:'hurt',mouth:'open',hx:-30,hy:-47,nx:-19,ny:-44,fx:-35,fy:-44,tt:16,dx:3,key:80};
  const OPEN={tray:0,fo:1,un:1,bn:1,fn:1,nx:31,ny:-32,fx:-33,fy:-33,ba:-30,bb:-56};
  const HOLD=20,STOP=27,POUR=34,BACK=54,SNAP=20,GO=28,CATCH=74,HITF=39,DOWN=22,LEAVE=36;
  const BOW=[{lean:-24,nod:-14,eyes:'shut',hx:-44,hy:-31,nx:-33,ny:-28,fx:-49,fy:-28},{lean:-6,nod:-4,eyes:'shut',hx:-36,hy:-39,nx:-25,ny:-36,fx:-41,fy:-36}];
  const LOW={lean:-7,nod:-12,eyes:'low',mouth:'calm',hy:-37,ny:-34,fy:-34,tt:-4,bob:-2};
  MONSTERS.karakuri=boss4(doll,K0,{
    // tick, tock, tick... and it runs down half way. The key looks round, and does it itself
    arrive:[[{dx:84,size:.01},2],[k=>({dx:84-tk(k,4)*10.5,roll:-tk(k,4)*70,nod:Math.floor(k/4)%2?4:-4,key:20+tk(k,4)*20,eyes:'calm'}),20],[k=>({...LOW,dx:31.5-Math.min(3.5,k*.6),roll:-350-Math.min(30,k*5),key:120+k*2,nod:-12-Math.min(3,k)}),12,4],[k=>({...LOW,dx:28+wob(k,.8),roll:-380,key:144+k*k*4.5,eyes:k<5?'low':'open',nod:-15+k}),10],[{dx:28,roll:-380,bob:4,eyes:'wide',nod:5,key:600,mouth:'oh'},3,1],[(k,u)=>({dx:28*(1-u*u),roll:-380-280*u*u,lean:10,nod:-4,key:600+k*30,eyes:'open'}),7,2],[{lean:-12,nod:-10,dx:-3,roll:-680,key:740,eyes:'wide',hx:-37,nx:-26,fx:-42},3,1],[{...BOW[0],roll:-680,key:740},9,4],[{key:740,roll:-720},5,4]],
    // it nods like a clock. It runs down a little; the key gives itself a turn
    idle:[[(k,u)=>{const b=Math.floor(k/10),e=ss((k%10)/4),n=(b%2?1:-1)*(e*2-1)*3.4,l=k<42?0:k<56?ss((k-42)/11):1-ss((k-59)/3),w=k<44?k*1.1:k<56?48+(k-44)*.3:52+(360-52)*ss((k-56)/16);return{nod:n*(1-l)-11*l+(k>60&&k<64?3:0),lean:-6*l,hy:-41+3*l,ny:-38+3*l,fy:-38+3*l,key:20+w,roll:0,eyes:k>=46&&k<59?'low':k>=59&&k<65?'wide':k===24||k===25||k===76?'shut':'calm',mouth:k>=59&&k<65?'oh':'smile',tt:Math.sin(k*.314)*1.2}},80,2]],
    // your tea. It is coming. It is coming too fast
    tea:[[{...BOW[0]},5,4],[{...BOW[0]},4],[k=>({lean:15+wob(k,1.2),nod:5,hx:-22,hy:-45,nx:-13,ny:-42,fx:-29,fy:-42,eyes:'wide',mouth:'calm',key:20+k*k*7,dx:4+k*.5+wob(k,.7),roll:k*50}),HOLD-9,4],[(k,u)=>({dx:8-72*Math.pow(u,1.2),lean:12-20*u,nod:-4,hx:-24-12*u,hy:-43,nx:-15-11*u,ny:-40,fx:-31-10*u,fy:-40,eyes:'open',mouth:'open',roll:500-900*u,key:20+k*70}),STOP-HOLD-1],[{dx:-66,lean:-30,nod:-16,hx:-49,hy:-42,nx:-38,ny:-38,fx:-54,fy:-37,tt:-34,cup:0,eyes:'wide',mouth:'open',roll:-420,key:80},4,1,'back'],[k=>({dx:-64,lean:4,nod:6,cup:0,tt:0,hx:-31,hy:-37,nx:-20,ny:-34,fx:-36,fy:-34,eyes:'wide',mouth:k<4?'oh':'open',roll:-420,key:20}),POUR-STOP+5,3],
      [{...BOW[0],dx:-62,cup:0,roll:-420},4,2],[{...BOW[1],dx:-60,cup:0,roll:-410},3,2],[{...BOW[0],dx:-60,cup:0,roll:-410},4,2],[(k,u)=>({dx:-60*(1-ss(u)),cup:k<BACK+6-50?0:1,lean:5*Math.sin(u*3.14),nod:-3,roll:-410+410*ss(u),eyes:u<.6?'open':'calm',key:20+k*24}),13,2],[{key:20},5,5]],
    // the tray goes on its head, the face opens, and out come the other two arms
    fans:[[{hy:-60,hx:-26,ny:-57,nx:-15,fy:-57,fx:-31,eyes:'open',lean:3,nod:4},4,3],[{...OPEN,fo:0,un:0,bn:-1,fn:-1,nx:26,ny:-26,fx:-30,fy:-26,eyes:'open',key:60},4,2],[k=>({...OPEN,un:0,bn:-1,fn:-1,nx:28,ny:-24,fx:-32,fy:-24,fo:ss((k+1)/3),key:60+k*40}),5,1],[k=>({...OPEN,un:ss((k+1)/3),ba:-20,bb:-20-70*ss((k-2)/3),bn:0,fn:0,key:260+k*40}),SNAP-13,1],[k=>({...OPEN,lean:wob(k,.8),nod:wob(k,1),ba:-30-Math.min(3,k)*2,bob:k<2?0:-2,key:540+k*50}),GO-SNAP,1,'back'],
      [(k,u)=>({tray:0,fo:1,sp:k*k*5,ht:k*k*5,bob:2*u,dx:6*ss(u*1.4)}),6],[(k,u)=>({tray:0,fo:1,sp:180+k*68,ht:180+k*68,bob:3+2*Math.sin(k),lean:-7,dx:6-236*Math.pow(u,1.25),roll:-k*90}),HITF-GO+2],[(k,u)=>({tray:0,fo:0,sp:900+720*(1-(1-u)*(1-u)),ht:900+900*(1-(1-u)*(1-u)),bob:2*(1-u),lean:-5*(1-u),dx:96*(1-u)*(1-u),roll:-1000-200*u}),14],
      [k=>({tray:0,un:0,fn:-1,nx:27,ny:-22+wob(k>>1,2),fx:-31,fy:-22+wob(k>>1,2),eyes:'dizzy',mouth:'open',lean:Math.sin(k*.9)*7,nod:Math.sin(k*.9-1)*9,key:20+k*8}),9,2],[{tray:0,ny:-50,nx:-22,fy:-50,fx:-40,eyes:'wide',mouth:'oh',nod:8},4,3],[{hy:-36,ny:-33,fy:-33,eyes:'shut',nod:-4,lean:-3},3,1],[{},5,5]],
    hurt:[[HIT,5,1],[{neck:7,na:-12,nod:-14,lean:-5,eyes:'dizzy',mouth:'oh',tt:-9,key:50},4,2,'back'],[{neck:3,nod:5,eyes:'shut'},1,2],[{},4,3]],
    // the head comes down the wrong way round. It puts that right, puts the tea down for you, and is off
    escape:[[HIT,5,1],[k=>({neck:9-k,na:-10+k*2,nod:-8+k*2,ht:180,lean:-4,key:50}),6,2],[(k,u)=>({ht:180-180*ss(u),nod:0,eyes:'open',mouth:'oh'}),6,1],[{...BOW[0],lean:-27,hx:-46,hy:-17,nx:-35,ny:-14,fx:-51,fy:-14},DOWN-17,4],[{...BOW[0],lean:-22,cup:0,hx:-42,hy:-26,nx:-31,ny:-23,fx:-47,fy:-23},5,3],[k=>({cup:0,eyes:'happy',lean:4,nod:4,un:ss(k/3),ba:-60,bb:-78+Math.sin(k*1.2)*16,bn:cl((k-2)/3),key:20+k*k*5,dx:k>6?wob(k,1):0}),LEAVE-27,3],[(k,u)=>({cup:0,eyes:'happy',mouth:'open',lean:12-10*u,nod:3,un:1,ba:-60,bb:-78+Math.sin(k*1.5)*18,bn:1,key:300+k*80,dx:-5*Math.sin(Math.min(1,u*3)*3.14)+112*u*u,roll:900*u*u,size:.62*(1-u*.5)}),14,2],[{gone:1,size:.01},24]]
  },{hits:{tea:POUR,fans:HITF},shake:{tea:POUR},gone:76});
  MONSTERS.karakuri.base=K0;

  // ---- tea, wind and small cogs
  const L=MONSTERS.karakuri.moves,at=(mv,k)=>L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))][0],T=C.tea,ST=['#8a90c4','#c4ccf0','#f4f8ff'];
  const stamp=(f)=>{let g;return(p,x,y,a=0)=>{if(!g){const B=bossSheet();f(B);g=B.done()}const c=Math.cos(-a),q=Math.sin(-a);for(let j=-20;j<=20;j++)for(let i=-20;i<=20;i++){const r=g[Math.round(50+i*q+j*c)],v=r&&r[Math.round(50+i*c-j*q)];if(v)p(Math.round(x)+i,Math.round(y)+j,v)}}};
  const TRAY=stamp(B=>{B.part(poly([[37,53],[63,53],[62,56],[59,57],[41,57],[38,56]],(q,b,u,v)=>v<.3?C.lac[u<.6?3:2]:C.lac[u<.4?2:1]),1);cupAt(B,50,53)});
  const CUP=stamp(B=>cupAt(B,50,54)),COG=[4,6,5].map((r,i)=>stamp(B=>B.part(cog(50,50,r,6+i,0,i===1?C.wood:C.gold),1)));
  // steam goes up in a curl
  const steam=(p,k,x,y,n=3)=>{for(let i=0;i<n;i++){const u=((k+i*(27/n))%27)/27;for(let q=0;q<7;q++){const v=u-q*.03;if(v<0)continue;const X=x-4+i*4+Math.sin(v*9+i*2)*2.6*(.4+v),Y=y-v*21;const c=ST[v<.4?2:v<.7?1:0];if(v<.85||q%2){p(X,Y,c);if(v<.6)p(X+1,Y,ST[v<.4?1:0])}}}};
  const drops=(p,k,x,y,n,o={})=>{const{sp=3,up=3,life=15,seed=1,dir=0}=o;if(k<0||k>life)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*TAU_,v=sp*(.3+fxRand(i,seed+1)),e=life*(.6+fxRand(i,seed+2)*.4);if(k>e)continue;const X=x+Math.cos(a)*v*k*.8+dir*k,Y=y+Math.sin(a)*v*k*.35-up*(.4+fxRand(i,seed+3)*.8)*k+k*k*.24;if(Y>GY+3)continue;const c=T[k<e*.35?3:k<e*.75?2:1];p(X,Y,c);p(X,Y+1,T[1]);if(i%3===0){p(X+1,Y,T[2]);p(X+1,Y+1,T[1]);p(X,Y-1,T[3])}}};
  const cogs=(p,k,x,y,n,seed,life=30)=>{if(k<0)return;for(let i=0;i<n;i++){const v=(i%2?1:-1)*(3+fxRand(i,seed)*3.4),up=3.4+fxRand(i,seed+1)*2.6;let X=x+v*k,Y=y-up*k+k*k*.36,t=(up+Math.sqrt(up*up+4*.36*(GY-y-2)))/.72;if(k>t){const q=k-t;Y=GY-2-Math.abs(Math.sin(q*.5))*9*Math.exp(-q*.14);X=x+v*t+v*.5*q}if(k<life||fxRand(i,k)>.5&&k<life+6)COG[i%3](p,X,Y,k*.4*(i%2?1:-1))}};
  // wind from the fans: long thin arcs, white in front and gold behind
  const swirl=(p,k,x,y,r,n,h=.3)=>{for(let i=0;i<n;i++){const a0=k*1.15+i*TAU_/n,R=r+(i%3)*5,Y=y-8+((i*7)%4)*8;for(let a=0;a<1.5;a+=.035){const X=x+Math.cos(a0-a)*R,Z=Y+Math.sin(a0-a)*R*h;p(X,Z,a<.45?'#ffffff':a<1?C.gold[3]:C.gold[2]);if(a<.8)p(X,Z+1,a<.4?C.gold[3]:C.gold[1])}}};
  const leaf=(p,k,x,y,n,seed,w=60)=>{for(let i=0;i<n;i++){const r=j=>fxRand(i,seed+j),X=x+(r(1)-.5)*w-k*(1.4+r(2)*3)+Math.sin(k*.4+i)*4,Y=y+(r(3)-.5)*60+k*.7+Math.sin(k*.5+i*2)*3;if(k<0||k>24-r(4)*8||Y>GY+3)continue;const f=(k+i*2>>1)%3;p(X,Y,C.gold[3]);if(f)p(X+1,Y,C.gold[2]);if(f===1)p(X,Y+1,C.gold[1]),p(X+1,Y+1,C.gold[2])}};
  const crank=(p,k,x,y)=>{for(let i=0;i<3;i++)for(let a=0;a<.9;a+=.09){const g=k*.9+i*2.1+a,X=x+Math.cos(g)*8,Y=y+Math.sin(g)*22;p(X,Y,a>.5?C.gold[3]:C.gold[2])}};
  const cupPos=P=>[X0+P.dx+P.hx,GY+P.hy-P.bob-11];
  BOSS_BACK.karakuri=function(p,mv,k){if(mv==='tea'&&k>=HOLD&&k<STOP+3)for(let i=0;i<9;i++){const P=at(mv,k),y=30+i*7,x=X0+P.dx+18+fxRand(i,k)*20,l=18+fxRand(i,k+1)*34;for(let q=0;q<l;q++)p(x+q,y,q<l*.4?'#ffffff':q<l*.7?C.robe[3]:C.robe[2])}};
  BOSS_FX.karakuri=function(p,mv,k,F){const{puff,star,bits,ring,glint,crack}=F,P=at(mv,k);
    if(mv==='idle'){const q=k%80,[x,y]=cupPos(at('idle',q));steam(p,k,x,y);if(q>=57&&q<67)crank(p,k,X0+33,GY-41);star(p,q-61,X0+33,GY-41,6,BC.gold)}
    if(mv==='arrive'){if(k>24){const[x,y]=cupPos(P);steam(p,k,x,y,2)}for(let i=0;i<5;i++)puff(p,k-2-i*4,X0+84-i*8+12,GY,4);if(k>=34&&k<45)crank(p,k,X0+61,GY-41);star(p,k-44,X0+61,GY-41,9,BC.gold);puff(p,k-47,X0+40,GY,10);for(const s of[0,1])puff(p,k-54,X0-20+s*30,GY,9,BC.snow,s);glint(p,k-60,X0-37,GY-52,4)}
    if(mv==='tea'){if(k<STOP){const[x,y]=cupPos(P);steam(p,k*(k>9?3:1),x,y)}if(k>=10&&k<HOLD+2){crank(p,k,X0+40,GY-44);puff(p,(k-10)%6,X0+22,GY,7)}star(p,k-HOLD,X0+42,GY-44,9,BC.gold);puff(p,k-HOLD,X0+16,GY,14);puff(p,k-HOLD-3,X0-20,GY,10);
      for(let i=0;i<3;i++)puff(p,k-STOP+1-i,X0-66-30+i*16,GY,11-i,BC.snow,i);ring(p,k-STOP,X0-84,GY+2,6,30,BC.snow,.3,7);
      const v=(k-STOP+1)/(POUR-STOP+1),hx=HX+1,hy=GY-32;if(v>=0&&v<1){const x=mix(X0-66-50,hx,v),y=mix(GY-53,hy,v)-Math.sin(v*3.14)*17;CUP(p,x,y,-v*3.14-v*TAU_);for(let i=0;i<14;i++){const w=v-i*.022;if(w>0){const X=mix(X0-66-50,hx,w),Y=mix(GY-55,hy,w)-Math.sin(w*3.14)*20;p(X+(i%3)-1,Y-2,T[3-(i>>2)]||T[0]);p(X+(i%3),Y-1,T[1])}}}
      const h=k-POUR;star(p,h,hx+3,hy+6,17,[T[1],T[2],T[3],'#ffffff']);drops(p,h,hx,hy,46,{sp:4.6,up:3.6,seed:4,life:18});if(h>=0&&h<12)for(let i=0;i<9;i++){const x=hx-9+i*2.3,l=Math.min(24,h*5)*(.6+fxRand(i,3)*.5),y0=hy+4+Math.max(0,h-6)*4;for(let y=y0;y<hy+4+l;y++)p(x+Math.sin(y*.4+i)*.7,y,T[(i+(y>>2))%3+1])}
      if(h>=0&&k<BACK)CUP(p,hx+(h<4?0:0),hy+2-(h===1?3:h===2?2:0),3.14+Math.sin(h*1.2)*.25*Math.exp(-h*.15));if(h>3&&h<22)steam(p,h*2,hx,hy-4,3);
      const b=(k-BACK)/6;if(b>=0&&b<1){const q=cupPos(at(mv,BACK+6)),x=mix(hx,q[0],b),y=mix(hy,q[1]+6,b)-Math.sin(b*3.14)*24;CUP(p,x,y,3.14+b*3.14)}if(k>=BACK+6){const q=cupPos(P);star(p,k-BACK-6,q[0],q[1]+4,7,BC.gold);if(k>BACK+8&&k<71)steam(p,k,q[0],q[1],2)}}
    if(mv==='fans'){const X=X0+P.dx;for(const[a,b,x0,y0,d]of[[4,12,X0-27,GY-61,1],[CATCH-9,CATCH,X0-33,GY-45,0]])if(k>=a&&k<b){const u=d?(k-a)/(b-a):1-(k-a)/(b-a),y=y0-92*(d?1-(1-u)*(1-u):u*u)-(d?4:0);TRAY(p,x0,y,d?u*.5:-u*.4);if(k%2)for(let i=0;i<3;i++)p(x0-6+i*6,y+(d?8:-18),'#ffffff')}{const q=k-CATCH;if(q>=0){const[x,y]=cupPos(P);star(p,q,x,y+8,8,BC.gold);drops(p,q,x,y,8,{sp:1.6,up:2.6,seed:7,life:10});if(q>3&&k<82)steam(p,k,x,y,2)}}if(k>=8&&k<GO){for(let i=0;i<10;i++){const a=i*.63+k*.05,l=17+((k+i*3)%6)*2;for(let q=0;q<4;q++)p(X-3+Math.cos(a)*(l+q),GY-62+Math.sin(a)*(l+q),C.glow[q<2?3:2])}}star(p,k-9,X-4,GY-62,9,C.glow);star(p,k-14,X+14,GY-50,6,BC.gold);star(p,k-17,X-14,GY-50,6,BC.gold);
      for(const[a,b]of[[-34,-36],[33,-35],[27,-74],[-24,-75]]){star(p,k-SNAP,X+a,GY+b,10,BC.gold);glint(p,k-SNAP-4,X+a-6,GY+b-8,4)}ring(p,k-SNAP,X,GY-46,12,56,BC.gold,.8,6);
      if(k>=GO+1&&k<GO+30){const u=Math.min(1,(k-GO)/6)*(k>GO+22?1-(k-GO-22)/8:1);swirl(p,k,X,GY-44,20+20*u,k<GO+4?3:6);if(k%2===0)for(let i=0;i<4;i++)p(X-20+i*13,GY+2,'#ffffff')}
      for(let i=0;i<8;i++){const q=k-GO-2-i*2,Q=at(mv,GO+2+i*2);if(k<GO+22)puff(p,q,X0+Q.dx+(i%2?14:-14),GY,8,BC.snow,i)}
      leaf(p,k-GO-4,100,40,34,3,190);star(p,k-HITF,HX+6,GY-26,19,BC.gold);star(p,k-HITF-3,HX-6,GY-14,11,BC.gold);bits(p,k-HITF,HX+2,GY-22,26,BC.gold,{sp:4,up:2.4,seed:5,life:14});
      const d=k-GO-32;if(d>=0&&d<9)for(let i=0;i<4;i++){const a=k*.5+i*1.57,x=X+Math.cos(a)*18,y=GY-84+Math.sin(a)*4;p(x,y,C.gold[3]);p(x+1,y,C.gold[2]);p(x-1,y,C.gold[2]);p(x,y-1,C.gold[2]);p(x,y+1,C.gold[1])}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,X0-12,GY-52,14,BC.gold);cogs(p,k,X0-6,GY-54,5,mv==='escape'?9:3,mv==='escape'?20:12);drops(p,k,X0-32,GY-52,14,{sp:3,up:3,seed:3,life:12})}
    if(mv==='escape'){glint(p,k-17,X0-10,GY-66,4);const cx=X0-46,cy=GY+4;if(k>=DOWN+1&&k<70){if(k<66||k%2)CUP(p,cx,cy-4,0);star(p,k-DOWN-1,cx,cy-6,6,BC.gold);if(k>DOWN+3)steam(p,k,cx,cy-10)}star(p,k-68,cx,cy-6,9,BC.gold);if(k>=LEAVE-8&&k<LEAVE+2)crank(p,k,X0+34,GY-41);puff(p,k-LEAVE-2,X0+10,GY,14);puff(p,k-LEAVE-3,X0-14,GY,11);for(let i=0;i<5;i++)puff(p,k-LEAVE-5-i*2,X0+14+i*9,GY,9,BC.snow,i);if(k>=LEAVE+4&&k<LEAVE+15)for(let i=0;i<8;i++){const x=X0+P.dx-34-fxRand(i,k)*30;for(let q=0;q<22;q++)if(P.dx<100)p(x-q,28+i*8,q<8?C.robe[2]:C.robe[3])}}
  };
}
