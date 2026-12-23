'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Lonely scarecrow: his work is to frighten birds. He has never been any good at it. He stood in the field for a very long time with his arms wide
// open, and one day somebody finally came and sat on them. He does not tell the crows what he is for. They know. They stay anyway.
// arrive: he comes down like a spear, sticks in the snow and twangs; his bucket comes down after him; then, one by one, his friends.
// idle:   the crow on his sleeve pulls at the straw in his cuff. It tickles. The little one on the bucket has to hold on.
// spin:   the crows know this one and get out of the way. He winds himself up, coat and all, and lets go: a top with sleeves.
// drop:   they take him by the coat, pull him out like a carrot, carry him over like a plank, look down, and look at each other.
// hurt:   he bends right over and springs back; feathers, straw, and the bucket down over his eyes.
// escape: his leg slips out from under him. So they take his scarf in their beaks and pull him home like a sledge, and he waves.
{
  const C={coat:['#4a1a34','#8a3346','#c25a52','#f09c7a'],in:['#1e0c24','#2e1230','#4a1a34','#5e2440'],sack:['#7a5434','#b98c54','#e2c084','#fbe9ba'],straw:['#9a5a1c','#dc9a2a','#ffd652','#fff6b0'],tin:['#39406a','#6d7ea8','#aebfdc','#f4faff'],wood:['#4a2a24','#7e4c34','#b47c4c','#e4b478'],
    scarf:['#1c2c6a','#2f54ac','#5a8ee0','#b4dcff'],cream:['#b89a8a','#ecd8b8','#fff4dc','#ffffff'],crow:['#101028','#25265a','#454a96','#8f9ae6'],beak:['#a04a14','#ee8c1e','#ffc040','#fff0a0'],blue:['#23407e','#3f74b8','#7ab4e4','#d4f0ff'],gold:['#94601c','#dca02c','#ffd45c','#fff4b4'],moss:['#2c5a3c','#4e8c4c','#8cc464','#dcf4a0'],
    snow:['#9db8de','#cfe0f4','#f2f8ff','#ffffff'],rust:'#b0603c',ink:'#1e1028',w:'#ffffff'};
  const GY=BG_,HX=36,Z=Math.round,D=Math.PI/180,TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  const EYES={calm:[['.kkk.','kwkkk','kkokk','kkkkk','.kkk.'],['.kkkk.','kwwkkk','kwkokk','kkkkok','kkkkkk','.kkkk.']],wide:[['.www.','wkkkw','wkkkw','wkkkw','.www.'],['.wwww.','wkkkkw','wkwkkw','wkkkkw','wkkkkw','.wwww.']],shut:[['.....','.....','kkkkk','.b.b.','.....'],['......','......','kkkkkk','.b..b.','......']],happy:[['.....','.kkk.','kk.kk','k...k','.....'],['......','.kkkk.','kk..kk','k....k','......']],
    sad:[['.....','..kkk','kkwkk','kkkkk','.kkk.'],['......','kkk...','kkwkkk','kkkkkk','.kkkk.','......']],swirl:[['.kkk.','k...k','k.k.k','k.kkk','.k...'],['.kkkk.','k....k','k.kk.k','k.k..k','k.kkkk','.k....']],x:[['k...k','.k.k.','..k..','.k.k.','k...k'],['k....k','.k..k.','..kk..','..kk..','.k..k.','k....k']],tight:[['k....','.kk..','...kk','.kk..','k....'],['....k','..kk.','kk...','..kk.','....k']],
    left:[['.kkk.','wkkkk','kokkk','kkkkk','.kkk.'],['.kkkk.','wwkkkk','wkkkkk','kokkkk','kkkkkk','.kkkk.']],down:[['.kkk.','kkkkk','kkkkk','kwkok','.kkk.'],['.kkkk.','kkkkkk','kkkkkk','kwwkok','kwkkkk','.kkkk.']],fierce:[['kk...','kkkk.','kwkkk','kkokk','.kkk.'],['....kk','.kkkkk','kwwkkk','kwkokk','kkkkkk','.kkkk.']]};
  const MOUTH={smile:['k.........k','bk..b..b.kb','..kkkkkkk..','...b..b....'],flat:['..b..b..b..','.kkkkkkkkk.','..b..b..b..'],grin:['k.........k','kkkkkkkkkkk','bkwkwkwkwkb','..kkkkkkk..'],laugh:['kkkkkkkkkkk','kmmmmmmmmmk','.kmmrrrmmk.','..kkrrrkk..','....kkk....'],o:['..kkk..','.kmmmk.','.kmmmk.','..kkk..'],big:['.kkkkk.','kmmmmmk','kmmmmmk','kmrrrmk','.kkkkk.'],sad:['...b..b....','..kkkkkkk..','bk..b..b.kb','k.........k'],wavy:['.kk...kk...','k..k.k..k.k','bb..k.b..k.']};
  const put=(rows,a,h,cx,cy)=>{const r=rows[Z(cy-h+rows.length/2-.5)];return r&&r[Z(a-cx+r.length/2-.5)]};
  function tube(S,P,ramp,sep,paint){const n=P.length,W=S.W,near=new Map();for(let j=0;j<n-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br),ll=Math.sqrt(l2);
      for(let y=Math.max(0,Math.floor(Math.min(ay,by)-w));y<=Math.min(S.H-1,Math.max(ay,by)+w);y++)for(let x=Math.max(0,Math.floor(Math.min(ax,bx)-w));x<=Math.min(W-1,Math.max(ax,bx)+w);x++){const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,R=ar+(br-ar)*t,d=(ex*ex+ey*ey)/(R*R);if(d>1)continue;const k=y*W+x,o=near.get(k);if(o&&o[0]<=d)continue;near.set(k,[d,-.5*ex/R-.62*ey/R+.58*Math.sqrt(1-d),(j+t)/(n-1),(ex*-dy+ey*dx)/ll/R,x,y])}}
    const o=[];for(const[,l,q,v,x,y]of near.values()){const t=l>.82?3:l>.36?2:l>-.12?1:0,c=paint&&paint(q,v,t,x,y);if(c!==0)o.push([x,y,c||ramp[t]])}S.part(o,sep);return S}
  const place=(x,y,g)=>{const c=Math.cos(g*D),s=Math.sin(g*D);return(a,h)=>[x+a*c+h*s,y+a*s-h*c]};
  // paint something in its own upright grid (a across, h up), wherever and however far over it is leaning
  function plate(S,f,a0,a1,h0,h1,fn,sep,fine=1){const o=[];if(fine)for(let h=h0;h<=h1;h+=.5)for(let a=a0;a<=a1;a+=.5){if(a%1===0&&h%1===0)continue;const c=fn(a,h);if(c)o.push([...f(a,h),c])}
    for(let h=h0;h<=h1;h++)for(let a=a0;a<=a1;a++){const c=fn(a,h);if(c)o.push([...f(a,h),c])}return S.part(o,sep)}

  // ---- a crow. x,y = its feet; fl = 0 sitting, else 100 + the angle of its wings; dir -1 looks left
  function crow(S,x,y,[, , ,fl,hd=0,bk=0,ey=0,dr=-1],s=1){
    const d=dr<0?-1:1,R=C.crow,q=(a,b)=>[x+a*d*s,y+b*s],e=Z(ey),air=fl>20,by=-8,eye=(a,b)=>{const[u,v]=q(a,b),U=Z(u),V=Z(v);if(e===1){S.part([[U-1,V,C.crow[3]],[U,V+1,C.crow[3]],[U+1,V,C.crow[3]]],0);return}const o=[];const n=s<.8?1:e===2?2:1;for(let j=-n;j<=(s<.8?0:1);j++)for(let i=-1;i<=(e===2?1:s<.8?0:1);i++)o.push([U+i,V+j,C.w]);S.part(o,0);S.part([[U+(e===3?-d:d)*.4-.1,V,C.ink],...(s<.8?[]:[[U+(e===3?-d:d)*.4-.1,V+(e===2?-1:1),C.ink]])],0)};
    const ang=(g)=>d>0?g:180-g,sh=(a,b,l,w,g,r,p)=>S.shard(...q(a,b),l*s,w*s,ang(g),r,p),bl=(L,p,pt)=>S.blob(L.map(([a,b,rx,ry,r,z])=>[...q(a,b),rx*s,ry*s,r||R,z]),p,pt);
    const wing=(far)=>{const w=(fl-100)*D,o=[],r=far?[R[0],R[0],R[1],R[2]]:R,sx=far?1:-1,L=17;// the wing: an arm and five long feathers
      const E=[sx+Math.cos(w)*-5*(far?-.6:1),-10-Math.sin(w)*9];for(let i=0;i<5;i++){const g=w-(i-1)*.27*(w>0?1:-1)*1,b=[lerp(sx,E[0],1-i*.24),lerp(-10,E[1],1-i*.24)],l=L-i*2.4,m=far?.55:1;const t=[b[0]-Math.cos(g)*l*(far?-.45:.9)*.8-i*.8,b[1]-Math.sin(g)*l];S.limb(q(...b),q(...t),5*s,2.2*s,i%2?[r[0],r[0],r[1],r[2]]:[r[0],r[1],r[2],r[3]],i===0?1:0)}
      S.limb(q(sx,-9),q(...E),5.5*s,5*s,r,0)};
    if(air){wing(1);for(const g of[168,182,196])sh(-5,by+1,10,4,g,R,0);bl([[0,by,8,5.4]],1);S.limb(q(-1,-4),q(-3,-1),1.4,1,C.beak,0).limb(q(2,-4),q(0,-1),1.4,1,C.beak,0)}
    else{sh(-4,-7,13,5,152,R,1);sh(-4,-6,11,4,140,[R[0],R[0],R[1],R[2]],0);for(const a of[-1.5,2])S.limb(q(a,-3),q(a,0),1.4,1.3,C.beak,0).limb(q(a,0),q(a+2.6,0),1.3,1,C.beak,0);bl([[0,by,7,6.2],[2,by-2,5.4,5]],1);
      bl([[-2.4,by-.4,5.8,4.2]],1,(a,b,t)=>(Z(a-x)*d+Z(b-y)*3+60)%6===0&&t<3&&t>0?R[t-1]:null);sh(-4,by+1,10,4,158,R,0)}
    const hx=air?7:4,hy=(air?-12:-15)+hd;bl([[hx,hy,5.6,5.2]],1);for(const g of[215,240])sh(hx-3,hy-3,5,2.4,g,R,0);
    if(bk>.3)sh(hx+3.4,hy+2.2,6,3,22+bk*16,C.beak,1);sh(hx+3.2,hy+(bk>.3?-.2:1),8,4.8,bk>.3?-14*bk:8,C.beak,1);eye(hx+1.6,hy-1)}

  const armAt=(P,u)=>{const n=P.length-1,j=Math.min(n-1,Math.floor(u*n)),t=u*n-j;return[lerp(P[j][0],P[j+1][0],t),lerp(P[j][1],P[j+1][1],t),lerp(P[j][2],P[j+1][2],t)]};
  function draw(p){
    const{x,up,lean,bend,sq,turn,L,R,le,re,open,flare,head,hat,hand,eyes,mouth,brow,scarf,A,B,c,dig,face,cloth,pull}=p,S=bossSheet(),ky=1-sq,kx=1+sq*.55;
    // the pole is a spring: every piece of him is hung on this curve
    const SP=[];{let X=BX+x,Y=GY-up,a=lean;for(let h=0;h<=100;h++){SP.push([X,Y,a]);X+=Math.sin(a*D)*ky;Y-=Math.cos(a*D)*ky;a=lean+bend*Math.min(1,h/58)}}
    const DN=4,f0=(a,h)=>{const i=clamp(Math.floor(h),0,99),q=SP[i],e=(h-i)*ky,g=q[2]*D,s=Math.sin(g),k=Math.cos(g);return[q[0]+e*s+a*kx*k,q[1]-e*k+a*kx*s]},f=(a,h)=>f0(a,h-DN),fine=Math.abs(lean)+Math.abs(bend)>.6||Math.abs(sq)>.01,T=turn*D,ct=Math.cos(T);
    // the leg
    plate(S,f0,-3,3,-5,24,(a,h)=>{const w=h<-1?2.6+(h+1)*.5:2.7-(h>14?.3:0);if(Math.abs(a)>w)return;const g=(h*7+a*3+70)%11<2;return C.wood[a<-1.4?3:a<.8?(g?1:2):a<2?1:0]},0,fine);
    // sleeves
    const reach=(s,h,e)=>{const s0=[s*11*(Math.abs(ct)*.5+.5)*(ct<0?-1:1),51],t=[h[0]*ct,h[1]],dx=t[0]-s0[0],dy=t[1]-s0[1],l=15.5,q=Math.min(2*l-.1,Math.hypot(dx,dy)||1),b=Math.sqrt(Math.max(0,l*l-q*q/4))*Math.min(1,Math.abs(ct)+.3),m=[(s0[0]+t[0])/2,(s0[1]+t[1])/2],n=[-dy/q,dx/q],k=(n[1]>0?1:-1)*(e<0?-1:1)*Math.min(1,Math.abs(e));const el=[m[0]-n[0]*b*k,m[1]-n[1]*b*k];return[s0,el,t]};
    const AL=reach(-1,L,le),AR=reach(1,R,re),pts=(Q)=>{const[a,b,t]=Q.map(q=>f(...q));return[[...a,6.4],[lerp(a[0],b[0],.7),lerp(a[1],b[1],.7),6.2],[...b,6.2],[lerp(b[0],t[0],.6),lerp(b[1],t[1],.6),6.8],[...t,7.6]]},PL=pts(AL),PR=pts(AR);
    const sleeve=(P,s,dark)=>{const e=P[4],b=P[2],g=Math.atan2(e[1]-b[1],e[0]-b[0]),ca=Math.cos(g),sa=Math.sin(g),r=dark?[C.coat[0],C.coat[0],C.coat[1],C.coat[2]]:C.coat;
      // the loose cloth hanging under the arm, in rags
      const dr=[];for(let i=0;i<=26;i++){const u=.2+i/26*.8,q=armAt(P,u),l=(3+Math.sin(u*2.6)*4.4+(i%5<2?2.6:i%5<4?1:-1))*cloth;for(let k=0;k<l+q[2]-2;k++)for(const w of[0,.6])dr.push([q[0]+w,q[1]+k+1,k>l+q[2]-4.2?C.coat[0]:(i%6<2?C.coat[0]:C.coat[1])])}S.part(dr,1);
      tube(S,P,r,1,(q,v,t)=>{if(q>.965)return C.in[1];if(q>.9)return r[Math.min(3,t+1)];if(q>.87)return r[0];if(s<0&&q>.4&&q<.58&&v>-.72&&v<.45)return q<.415||q>.565||v<-.6||v>.33?C.cream[2-(Z(q*60)&1)*1]:C.gold[Math.min(3,t+((Z(q*30)+Z(v*3))&1?0:0))];if(s>0&&q>.52&&q<.68&&v>-.6&&v<.6)return q<.535||q>.665||v<-.48||v>.48?C.cream[2-(Z(q*60)&1)]:((Z(q*34)+Z(v*3)+20)&1?C.blue[t]:C.cream[t]);return(Math.sin(q*31+v*1.6)>.9&&t>0)?r[t-1]:null})
      const G=g/D;for(const[k,l,w]of[[-3,8,3],[3,8,3],[-2,10,3.2],[2,10,3.2],[-1,11,3],[1,11,3],[0,12,3.6]])S.shard(e[0]+ca*2-sa*k*1.2,e[1]+sa*2+ca*k*1.2,l,w,G+k*10*open,C.straw,k===-3||k===0?1:0)};
    const rf=Math.sin(T)>.05,near=rf?1:-1;if(ct<0){/* arms have swapped sides */}
    const back=near<0?[PR,1]:[PL,-1],front=near<0?[PL,-1]:[PR,1];
    // coat skirts: the dark inside, straw, then the outside
    const wAt=h=>h>50?15-(h-50)**2*.32:h>38?lerp(12,15.2,(h-38)/12):lerp(18.5+flare*13,12,Math.pow(clamp((h-20)/18),.8)),lowest=20+flare*9,hem=(ph,u)=>lowest-2.6*Math.sqrt(Math.max(0,1-u*u))+[0,2,3.4,1.2,2.6,.4,3,1][((Z(ph*4.6)%8)+8)%8]*.9;
    plate(S,f,-32,32,Z(lowest)-1,Z(lowest)+6,(a,h)=>{const w=wAt(h);return Math.abs(a)<w-1&&h>lowest+1-1.6*Math.sqrt(Math.max(0,1-(a/w)**2))?C.in[1]:0},1,fine);
    {const b=SP[0];for(const[a,g,l]of[[-9,104,7],[9,76,7],[-5,98,8],[5,82,8],[0,90,5],[-3,95,9],[3,85,9]]){const q=f(a*(1+flare*.5),lowest+3);S.shard(q[0],q[1],l,3.4,g+SP[22][2]+(flare*-a*3),C.straw,0)}}
    sleeve(...back,1);
    plate(S,f,-32,32,14,56,(a,h)=>{const w=wAt(h);if(!(w>0)||Math.abs(a)>w)return;const u=a/w,z=Math.sqrt(1-u*u),ph=Math.asin(u)-T,cs=Math.cos(ph),sn=Math.sin(ph);if(h<hem(ph,u))return;const low=clamp((37-h)/16),l=-.5*u+.62*z+(h-37)*.008+Math.cos(ph*6+.8)*.34*low-(h<hem(ph,u)+1.3?.4:0)-(h>34&&h<37?.3:0);let t=l>.84?3:l>.36?2:l>-.08?1:0;
      // the rope he wears for a belt
      if(h>=37&&h<=39)return C.straw[(Z(ph*7)+h+60)%3===0?0:l>.3?3:l>-.1?2:1];
      const box=(a0,a1,h0,h1)=>sn>a0&&sn<a1&&h>=h0&&h<=h1?(sn<a0+.09||sn>a1-.09||h<h0+1||h>h1-1?1:2):0,st=((Z(sn*14)+h+40)&1);
      if(cs>0){const op=-.3+(h-37)*.004;let b;if(h>39){const lp=(h-40)/15*.42;if(sn>op-.03-lp&&sn<op&&h>43)return C.coat[Math.min(3,t+1)];if(sn>op+.05&&sn<op+.05+lp&&h>43)return C.coat[Math.min(3,t+1)];if(h>43&&sn>=op&&sn<=op+.05+(h>49?.1:0))return C.straw[2]}
        if(Math.abs(sn-op)<.04)return C.coat[0];if((h===41||h===33||h===28)&&sn>op+.08&&sn<op+.26)return h===33?C.moss[2]:C.gold[3];if((h===40||h===32||h===27)&&sn>op+.08&&sn<op+.26)return h===32?C.moss[0]:C.gold[0];
        if(b=box(.12,.68,22,31))return b===1?(st?C.cream[2]:C.blue[0]):((Z(sn*9)+20&1)?(Z(h/2)&1?C.blue[t]:C.blue[Math.max(0,t-1)]):(Z(h/2)&1?C.cream[Math.max(1,t)]:C.blue[t]));
        if(b=box(-.86,-.5,26,34))return b===1?(st?C.cream[1]:C.moss[0]):C.moss[t];
        if(b=box(.34,.86,42,50))return b===1?(st?C.cream[2]:C.gold[0]):C.gold[(Z(sn*12)&1)&&t>0?t-1:t]}
      else{let b;if(b=box(-.5,.35,24,35))return b===1?(st?C.cream[2]:C.gold[0]):C.gold[t];if(b=box(-.3,.5,42,50))return b===1?(st?C.cream[2]:C.blue[0]):C.blue[t];if(Math.abs(sn)<.05)return C.coat[0]}
      return C.coat[t]},1,fine);
    // rope ends, and a tuft where the coat has given up
    if(ct>.2&&Math.abs(lean)<50){const q=f(-4,37),w=cloth-1;for(const[a,l]of[[-3,11],[2,14]]){const e=[q[0]+a+w*6+Math.sin(SP[37][2]*-D)*4,q[1]+l];S.limb(q,e,1.8,1.5,C.straw,1).shard(e[0],e[1]-1,5,3.4,90-w*20,C.straw,0)}S.blob([[...q,2.6,2.2,C.straw]],1);
      const k=f(10,45);for(const[g,l]of[[-20,6],[14,7],[48,5]])S.shard(k[0],k[1],l,2.4,g+SP[45][2],C.straw,g<0?1:0)}
    // scarf end: hangs behind, or flies
    const N=f(0,57),na=SP[57][2],[sg,sw,sp,sl]=scarf,tail=()=>{const P=[];let a=sg,X=N[0]+Math.cos(na*D)*8,Y=N[1]+Math.sin(na*D)*8;for(let i=0;i<=10;i++){P.push([X,Y,i>9?3:3.8]);X+=Math.cos(a*D)*sl/10;Y+=Math.sin(a*D)*sl/10;a+=Math.sin(sp-i*.75)*sw}tube(S,P,C.scarf,1,(q,v,t)=>(Math.floor(q*9.9)%3===1)?C.cream[t]:null);const e=P[10],g=Math.atan2(e[1]-P[9][1],e[0]-P[9][0])/D;for(const k of[-1,0,1])S.shard(e[0]-k*Math.sin(g*D)*2.4,e[1]+k*Math.cos(g*D)*2.4,5,2.2,g+k*8,C.cream,0)};
    if(sg<70||sg>250)tail();sleeve(...front,0);if(sg>=70&&sg<=250)tail();
    {const o=[];for(const a of[-10,-6,-2,2,6,10]){const q=f(a,56-(1-(a/10)**2)*3.2);o.push([...q,4.6,3.8,C.scarf,-Math.abs(a)*.1])}S.blob(o,1,(X,Y,t)=>{const i=Z((X-N[0])*Math.cos(na*D)+(Y-N[1])*Math.sin(na*D))+40;return i%8<3?C.cream[t]:null})}
    // head: a flour sack
    const hg=na+head[2],ho=f(head[0],55+head[1]),h1=place(ho[0],ho[1],hg),HR=13.6,ft=(turn+face)*D;
    plate(S,h1,-15,15,-2,26,(a,h)=>{const v=(h-12)/13,q=1-v*v;if(q<=0)return;const w=HR*Math.pow(q,.42)*(1-v*.05);if(Math.abs(a)>w)return;const u=a/w,z=Math.sqrt(Math.max(0,1-u*u))*Math.sqrt(q),l=-.45*u+.5*v+.6*z-(h>20?.5:0);let t=l>.78?3:l>.3?2:l>-.14?1:0;
      const ph=Math.asin(clamp(u,-1,1))-ft,cs=Math.cos(ph),fa=HR*Math.sin(ph);
      if(cs>.08){const E=EYES[eyes],k={k:C.ink,w:C.w,o:C.gold[1],b:C.sack[0],m:'#5a1a34',r:'#ff8a90'};let m=put(E[0],fa,h,-9,11.5)||'.';if(m==='.')m=put(E[1],fa,h,1.5,12)||'.';if(m==='.')m=put(MOUTH[mouth],fa,h,-4,4)||'.';if(m!=='.')return k[m];
        // brows are two stitches; the nose is a scrap of red felt; one cheek is a patch
        for(const[cx,s]of[[-9,1],[1.5,-1]]){const bh=16+Math.abs(brow)*.0+(fa-cx)*brow*.34*s+(brow===0?.5:0);if(Math.abs(fa-cx)<3&&Math.abs(h-bh)<.6)return C.wood[0]}
        if(h>=7&&h<=9&&Math.abs(fa+5)<=h-6.6)return h===9?C.coat[2]:C.coat[1];
        if(Math.hypot(fa-6.7,h-6.5)<2.7)return'#f49a86';if(Math.hypot((fa+12)*1.3,h-7)<2.2)return'#f49a86';
        if(Math.abs(fa-10)<.6&&h>2)return h%3===0?C.sack[0]:C.sack[1];if((h%3===0)&&Math.abs(fa-10)<2)return C.sack[0]}
      else if(Math.abs(fa)<.8)return h%3?C.sack[0]:C.sack[1];
      if((Z(a)+Z(h)*3+90)%5===0&&t>0)t--;return C.sack[t]},1,fine||Math.abs(hg)>.6);
    // tufts of straw between the sack and the bucket
    for(const[a,g,l,b]of[[-12,158,7,17],[12,24,8,17],[-9,128,9,20],[9,54,9,20],[-6,112,10,22],[6,70,10,22],[-2,98,11,23],[2,84,9,23],[-11,146,8,18],[11,38,8,18]]){const q=h1(a,b);S.shard(q[0],q[1],l,3,g+hg,C.straw,0)}
    // the bucket, and its handle under his chin
    const bo=h1(hat[0],16.6+hat[1]),b1=place(bo[0],bo[1],hg+hat[2]);
    {const P=[];for(let i=0;i<=14;i++){const g=Math.PI*(i/14),q=b1(Math.cos(g)*-16+Math.sin(g)*hand,2-Math.sin(g)*22);P.push([...q,1.1])}tube(S,P,C.tin,1);const m=P[7],n=P[6],o=P[8];S.limb([lerp(m[0],n[0],1.1),lerp(m[1],n[1],1.1)],[lerp(m[0],o[0],1.1),lerp(m[1],o[1],1.1)],3.6,3.6,C.wood,1)}
    plate(S,b1,-18,18,-4,20,(a,h)=>{const w=h<2.5?16.6:lerp(15.4,12.2,(h-2)/12);if(Math.abs(a)>w)return;const u=a/w,z=Math.sqrt(1-u*u),e=h+z*2.6;if(e<1.2||h>14+z*1.2)return;const ph=Math.asin(u)-T,l=-.62*u+.42*z;let t=l>.62?3:l>.2?2:l>-.3?1:0;if(u>-.62&&u<-.44)t=3;if(e<3.6)return C.tin[e<2?Math.max(0,t-1):Math.min(3,t+1)];if(e<4.8)return C.tin[0];const r=h+z*1.8;if(r>10.4&&r<11.5)return C.tin[Math.max(0,t-1)];if(r>=11.5&&r<12.5)return C.tin[Math.min(3,t+1)];
      const cs=Math.cos(ph),sn=Math.sin(ph);if(cs>0&&Math.hypot((sn-.42)*11,h-7)<2.8+((Z(sn*20)+h)&1)*.8)return Math.hypot((sn-.42)*11,h-7)<1.6?C.rust:'#d08a5a';if(cs>0&&Math.hypot((sn+.1)*12,(h-9)*1.3)<2.6)return C.tin[h>9?0:3];return C.tin[t]},1,fine||Math.abs(hg+hat[2])>.6);
    for(const s of[-1,1])S.blob([[...b1(s*15.6,2.4),1.8,1.8,C.gold]],1);
    clipGround(S,dig>.5?GY+1:GY+4);
    // friends
    const sit=(c,q)=>[lerp(BX+c[0],q[0]+c[0],c[2]),lerp(GY+c[1],q[1]+c[1],c[2])],on=(P,u)=>{const q=armAt(P,u);return[q[0],q[1]-q[2]+1]};
    if(pull>.1){const q=sit(A,on(PL,.66));S.limb([q[0]+(A[7]<0?-9:9),q[1]-13+A[4]],[q[0]+(A[7]<0?-9:9)-9*pull,q[1]-9+A[4]],1.8,1.4,C.straw,1)}
    crow(S,...sit(B,on(PR,.8)),B);crow(S,...sit(A,on(PL,.66)),A);crow(S,...sit(c,b1(0,14.5)),c,.62);
    return S.done()}

  // ---- moves
  const B0={y:0,size:.6,x:-3,up:0,pull:0,lean:0,bend:0,sq:0,turn:0,face:0,L:[-40,49],R:[37,49],le:1,re:1,open:1,flare:0,cloth:1,head:[0,0,0],hat:[0,0,-5],hand:0,eyes:'calm',mouth:'smile',brow:0,scarf:[78,4,0,30],A:[0,0,1,0,0,0,0,-1],B:[0,0,1,0,0,0,0,-1],c:[0,0,1,0,0,0,0,-1],dig:1};
  const HX0=-3,L0=B0.L,R0=B0.R,fly=(k,o=0)=>100+Math.sin((k+o)*1.57+.6)*52,AWAY=(d=-1)=>[70,-140,0,100,0,0,0,d],hov=(k,x,y,o,d=-1,ey=0)=>[x+Math.sin(k*.35+o)*2,y-Math.sin((k+o)*1.57)*1.6,0,fly(k,o),0,0,ey,d];
  // a crow flies in from (x,y) and sits down
  const land=(k,t,n,x,y,d=-1)=>{const u=clamp((k-t)/n);if(u<=0)return[x,y,0,fly(k),0,0,0,d];if(u<1){const e=1-(1-u)**2;return[x*(1-e),y*(1-e)-Math.sin(u*3.14)*8,e,fly(k),0,0,0,d]}const b=k-t-n;return[0,0,1,0,b<2?4:b<4?-1:0,0,0,d]};
  const breathe=k=>({bend:Math.sin(k*TAU/80)*1.8,scarf:[78+Math.sin(k*TAU/40)*5,4,k*TAU/20,30],hand:Math.sin(k*TAU/40)*1.2});
  // where a place on the leaning pole is in the picture, for the ones who hold on to it
  const at3=(x,up,lean,h)=>[x+Math.sin(lean*D)*h,-up-Math.cos(lean*D)*h];
  const NOBODY={A:AWAY(),B:AWAY(),c:AWAY()},FALL=8,TW=14;
  const hatFall=t=>90*(1-(t/18)**2);
  const HIT={lean:9,bend:17,L:[-36,62],R:[28,62],hat:[-2,15,14],eyes:'x',mouth:'big',brow:1,A:[-4,-10,1,150,0,1,2,-1],B:[2,-10,1,60,0,1,2,-1],c:[-6,-8,1,140,0,1,2,-1],scarf:[150,10,1,32],open:1.7,hand:5,cloth:.8},
    HELD={lean:7,bend:11,L:[-37,42],R:[33,40],hat:[-1,-6,-9],eyes:'shut',mouth:'wavy',A:[0,-1,1,60,0,0,2,-1],B:[0,0,1,0,3,0,1,-1],c:[0,0,1,0,4,0,2,-1],scarf:[96,6,2,30],open:1.3};
  const SP0=14,GO=20,ON=30,TURN=k=>k<38?75*(k-SP0)-75:1725+435*(1-(1-clamp((k-37)/20))**3),SX=k=>k<GO?HX0:k<ON?lerp(HX0,-84,((k-GO+1)/(ON-GO))**1.7):k<34?-84+(k-ON)*1.5:lerp(-78,HX0,1-(1-clamp((k-33)/17))**2);
  const hy=(q,y)=>lerp(-124,y,Math.min(clamp((q-21)/7),clamp((45-q)/6)));
  const LX=-70,CX=-55,CUP=62,DR=35,BANG=41;
  const plank=(k,x,up,lean,o)=>{const a=at3(x,up,lean,9),b=at3(x,up,lean,46),c=at3(x,up,lean,28);return{x,up,lean,A:[a[0]+2,a[1]-2-Math.sin(k*1.57)*1.5,0,fly(k,1),0,0,0,-1],B:[b[0],b[1]-13-Math.sin(k*1.57+2)*1.5,0,fly(k,2),0,0,0,-1],c:[c[0],c[1]-14,0,0,Math.sin(k*.8)*1.5,0,0,-1],...o}};
  const flat=(k,x,up,o)=>{const c=at3(x,up,86,30);return{x,up,lean:86,size:.01,dig:0,L:[-30,58],R:[3,36],c:[c[0],c[1]-13,0,0,0,0,0,1],...o}};
  const moves={
    arrive:[[(k,u)=>({size:.01,dig:0,up:125*(1-u)**1.2,x:HX0+34*(1-u),lean:15,L:[-25,70],R:[24,70],hat:[0,hatFall(k),-20],eyes:'wide',mouth:'big',brow:1,scarf:[285,8,k,32],cloth:.5,...NOBODY}),FALL],
      [k=>({sq:k<1?.16:k<2?.06:0,lean:15*Math.exp(-k/4),bend:-40*Math.cos(k*1.2)*Math.exp(-k/6),L:[-40,49+22*Math.sin(k*1.2)*Math.exp(-k/6)],R:[37,49-22*Math.sin(k*1.2)*Math.exp(-k/6)],hat:[0,Math.max(-6,hatFall(k+FALL)),-20+k*1.4],eyes:k<9?'swirl':'shut',mouth:'wavy',scarf:[90-40*Math.cos(k*1.2)*Math.exp(-k/6),8,k,30],...NOBODY,...(k>=10?{sq:[.13,.08,.03,0][k-10],hat:[0,-6,3]}:{})}),TW],
      [{hat:[0,-6,3],mouth:'sad',eyes:'shut',L:[-38,42],R:[35,42],...NOBODY},5,3],
      [k=>({hat:k<9?[0,-6,3]:[0,k<11?4:0,-5],eyes:k<9?'shut':k<14?'wide':k<19?'left':'wide',mouth:k<9?'sad':k<22?'o':'grin',c:land(k,0,8,60,-80),A:land(k,3,11,80,-100),B:land(k,8,11,70,-110),L:[-40,49-(k>=14&&k<17?8-(k-14)*3:0)+(k<9?-6:0)],R:[37,49-(k>=19&&k<22?8-(k-19)*3:0)+(k<9?-6:0)],brow:k<9?0:.6}),23,1],
      [k=>({eyes:'happy',mouth:'laugh',head:[0,0,-5],L:[-39,55],R:[36,55],sq:k%4<2?.04:0}),8,3],[{},4,3]],
    // eighty ticks: he stands; a peck, another, and the straw comes out; it tickles; she shows it to him; she puts it back
    idle:[[k=>breathe(k),14],[k=>({...breathe(k+14),A:[-3,0,1,0,k%6<3?7:1,0,0,-1],eyes:k>5?'left':'calm',L:[-40,49-(k%6<3?1:0)]}),12,2],
      [k=>({...breathe(k+26),pull:1,A:[0,0,1,0,-1,0,0,-1],eyes:'happy',mouth:'laugh',head:[0,k%4<2?-1:0,-5],sq:k%4<2?.035:0,L:[-40,50],R:[37,k%4<2?53:51],B:[0,0,1,0,0,0,2,-1],c:[0,k%4<2?-3:0,1,k%4<2?140:60,0,1,2,-1],hat:[0,k%4<2?1:0,-5]}),18,3],
      [k=>({...breathe(k+44),pull:1,A:[0,0,1,0,0,0,0,1],eyes:'left',mouth:'smile',head:[-1,0,-7],face:-6,B:[0,0,1,0,k>8?3:0,0,k>8?1:0,-1]}),16,4],
      [k=>({...breathe(k+60),A:[-3,0,1,0,k<5?7:2,0,0,-1],pull:k<5?.6:0,eyes:k>9?'shut':'left',mouth:'smile',B:[0,0,1,0,3,0,1,-1]}),11,3],[k=>breathe(k+71),9,4]],
    spin:[[k=>({eyes:'fierce',mouth:'grin',turn:-20,L:[-30,56],R:[28,56],A:hov(k,-46,-66-k*8,0),B:hov(k,38,-62-k*8,2),c:hov(k,2,-88-k*8,1)}),5,3],
      [k=>({size:.01,turn:-75,sq:.17,L:[-30,38],R:[30,38],bend:wob(k,1.5)-6,head:[0,-2,0],eyes:'fierce',mouth:'grin',brow:-1,face:40,scarf:[60,14,2,22],A:hov(k,20,-120,0),B:hov(k,42,-120,2),c:hov(k,34,-130,1)}),SP0-5,3],
      [k=>{const q=k+SP0,t=TURN(q),c=Math.cos(t*D);return{size:.01,dig:0,x:SX(q),up:q>GO&&q<48?2+(q%3?0:1):0,turn:t,flare:q<44?1:Math.max(0,1-(q-44)/10),lean:q<GO?0:q<ON-3?-9:q<ON?-15:q<ON+3?-21:q<48?9:0,le:q<48?0:1,re:q<48?0:1,L:[-44,q<48?51:49],R:[44,q<48?51:49],open:1.6,cloth:q<46?.7:1,eyes:q<ON?'fierce':q<40?'happy':'swirl',mouth:q<40?'grin':'wavy',scarf:[c>0?-12:192,7,q,30],hat:[0,q<46?2:0,-5],A:hov(q,14,hy(q,-50),0),B:hov(q,40,hy(q,-38),2),c:hov(q,30,hy(q,-72),1)}},46-SP0],
      [k=>{const q=k+46;return{size:.01,x:SX(q),turn:TURN(q),flare:Math.max(0,.8-k*.12),bend:Math.sin(k*.7)*14*Math.exp(-k/9),lean:Math.sin(k*.7+.6)*5*Math.exp(-k/9),eyes:'swirl',mouth:'wavy',head:[Math.sin(k*.7)*2,0,Math.sin(k*.7)*8],L:[-40,47+Math.sin(k*.7)*5],R:[38,47-Math.sin(k*.7)*5],scarf:[90,8,k,30],A:land(k,5,8,14,-120),B:land(k,2,8,42,-120),c:land(k,8,7,30,-120)}},16,2],[{size:.01},6,4]],
    drop:[[k=>({eyes:'wide',mouth:'o',brow:1,L:[-36,58+k*.6],R:[33,58+k*.6],A:[0,-2,1,fly(k),0,0,0,-1],B:[0,-2,1,fly(k,2),0,0,0,-1],c:hov(k,0,-90,1),sq:-.03}),4,3],
      [k=>({size:.01,eyes:'tight',mouth:'wavy',brow:1,L:[-28,72+wob(k)],R:[26,72-wob(k)],A:[0,-1,1,fly(k),0,0,0,-1],B:[0,-1,1,fly(k,2),0,0,0,-1],c:hov(k,0,-92,1),sq:-.09-k*.004,cloth:1.2,scarf:[90,2,k,32]}),7,3],
      [(k,u)=>{const e=u*u*(3-2*u),w=clamp((u-.25)/.75),v=w*w*(3-2*w);return plank(k,lerp(HX0,CX,v),lerp(8,CUP,1-(1-u)**2),-84*v,{size:.01,dig:0,sq:k<2?-.1:0,L:[lerp(-28,-20,v),lerp(72,58,v)],R:[lerp(26,15,v),lerp(72,40,v)],eyes:'wide',mouth:'big',brow:1,scarf:[lerp(90,60,v),8,k,30],...(v<.5?{A:[0,-1,1,fly(k),0,0,0,-1],B:[0,-1,1,fly(k,2),0,0,0,-1],c:hov(k,0,-120,1)}:{})})},15],
      [k=>plank(k,CX,CUP+Math.sin(k*1.57)*1.4,-84,{size:.01,dig:0,L:[-20,58],R:[15,40+(k%6<2?1:0)],eyes:k<4?'down':'calm',mouth:k<4?'wavy':'flat',brow:1,scarf:[70,7,k,30],hand:3}),DR-26,3],
      [k=>({...plank(k,CX,k<2?CUP:lerp(CUP,14,((k-1)/4)**2),-84,{}),size:.01,dig:0,L:[-34,58],R:[34,58],open:1.7,eyes:'wide',mouth:'big',brow:1,scarf:[280,8,k,30],hat:[0,k*1.2,0],A:hov(k,CX-14,-CUP-14-k*3,1,-1,2),B:hov(k,CX-48,-CUP-22-k*3,0,-1,2),c:hov(k,CX-34,-CUP-8-k*2,2,-1,2)}),BANG-DR],
      [k=>({size:.01,dig:0,x:CX,up:k<1?11:14+Math.max(0,Math.sin(k*.75)*5*(k<5)),lean:-86,sq:k<1?-.05:0,L:[-36,60],R:[34,62],open:1.8,hat:[0,k<7?Math.sin(k/7*3.14)*15:0,k<7?k*51:0],eyes:k<7?'x':'swirl',mouth:'wavy',scarf:[200,6,k,28],A:hov(k,CX-10,-60,1,-1,2),B:hov(k,CX-52,-70,0,1,2),c:hov(k,CX-30,-50,2,-1,2)}),10],
      [k=>({size:.01,x:CX,eyes:'wide',mouth:'grin',L:[-36,60],R:[33,60],bend:k>3?Math.sin(k*1.4)*10:0,A:hov(k,CX-6,-86,1,1),B:hov(k,CX-40,-80,0,1),c:hov(k,CX-24,-98,2,1)}),6,4,'back'],
      [k=>{const q=(k%6)/6,h=Math.sin(q*3.14);return{size:.01,dig:0,x:lerp(CX,HX0,(k+1)/12),up:h*15,sq:k%6===0?.14:0,lean:9,eyes:'happy',mouth:'grin',L:[-38,50+h*10],R:[35,50+h*10],scarf:[130,8,k,30],c:land(k,3,8,-54+k*4,-100,1),A:land(k,5,9,-60+k*4,-70,1),B:land(k,2,9,-20+k*4,-84,1)}},12],
      [k=>({size:.01,sq:[.15,.08,0,0,0][k]||0,bend:Math.sin(k*1.4)*6*Math.exp(-k/4),eyes:'happy',mouth:'smile',A:land(k+12,5,9,0,0,-1)}),7,1]],
    hurt:[[HIT,3,1],[k=>({...HELD,head:[0,0,wob(k,1.5)]}),6,1],[{},4,4]],
    escape:[[HIT,4,1],[k=>({...HELD,hat:[0,0,-8],eyes:'swirl',lean:-9,bend:-6,L:[-38,58],R:[35,40],A:hov(k,-50,-66-k,0),B:hov(k,44,-62-k,1),c:hov(k,6,-92,2)}),6,4],
      [(k,u)=>({size:.01,dig:0,x:lerp(HX0,LX,Math.min(1,u*1.4)),up:lerp(0,14,u)+Math.sin(u*3.14)*14,lean:86*u**1.4,L:[-34,66],R:[30,64],open:1.6,eyes:'wide',mouth:'big',brow:1,hat:[0,u*8,0],scarf:[200,8,k,30],A:hov(k,-50,-72,0),B:hov(k,44,-70,1),c:hov(k,6,-94,2)}),6],
      [k=>flat(k,LX,k<1?11:14+(k<5?Math.sin(k*.78)*4:0),{L:[-26,46],hat:[0,k<7?8+Math.sin((k+1)/8*3.14)*12:-6,k<7?k*51:4],eyes:'x',mouth:'wavy',scarf:[-14,3,k,30],A:hov(k,-6,-54,0,1,2),B:hov(k,24,-60,1,-1,2),c:hov(k,-38,-52,2,1,2)}),11],
      [k=>flat(k,LX,14,{hat:[0,k<4?-6:0,k<4?4:-3],L:[k<4?-15:-20,k<4?72:60],eyes:k<4?'shut':'left',mouth:k<4?'sad':'smile',scarf:[-10,2,k,lerp(28,36,clamp(k/6))],A:hov(k,lerp(-6,30,clamp(k/6)),lerp(-54,-20,clamp(k/6)),0,1),B:hov(k,lerp(24,39,clamp(k/6)),lerp(-60,-31,clamp(k/6)),1,1)}),10],
      [k=>{const x=LX+(k<3?k*2:k<8?6:6+(k-7)**1.8*1.02),d=x-LX;return flat(k,x,14+(k>8&&k%4<2?1:0),{L:[-34,58+Math.sin(k*.8)*12],eyes:'happy',mouth:'laugh',scarf:[-10+(k%2),1,k,37],A:hov(k,31+d,-20,0,1),B:hov(k,40+d,-31,1,1)})},30],[{x:200,size:.01,dig:0,A:[200,0,0,0,0,0,0,1],B:[200,0,0,0,0,0,0,1],c:[200,0,0,0,0,0,0,1]},1]]
  };
  MONSTERS.scarecrow=boss4(draw,B0,moves,{hits:{spin:ON,drop:BANG},shake:{spin:ON,drop:BANG},gone:62});
  const M=MONSTERS.scarecrow.moves,pose=(mv,k)=>M[mv][clamp(Math.floor(k),0,M[mv].length-1)][0];
  // his own shadow, when he is not where he should be
  if(typeof BOSS_BACK!=='undefined')BOSS_BACK.scarecrow=(p,mv,k)=>{if(k>=M[mv].length)return;const P=pose(mv,k);if(P.size>.02)return;const l=Math.abs(Math.sin(P.lean*D)),X=BX+P.x+Math.sin(P.lean*D)*44,w=Math.max(6,lerp(26,46,l)-Math.max(0,P.up-14)*.25);for(let i=-w;i<=w;i++)for(let j=0;j<4;j++)if((i/w)**2+((j-1.5)/2)**2<1)p(X+i,GY+j,'#9db4dc')};
  // a straw: it tumbles, falls, and lies where it fell
  const straws=(p,k,x,y,n,o={})=>{const{sp=3.4,up=3,seed=1,dir=0,life=26}=o;if(k<0||k>life)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*TAU,v=sp*(.35+fxRand(i,seed+1)*.9),t=k,dr=Math.exp(-t*.045),X=x+(Math.cos(a)*v+dir)*t*dr;let Y=y+(Math.sin(a)*v*.7-up)*t*dr+t*t*.16;const down=Y>GY+1+i%4,g=down?fxRand(i,seed+2)*.5-.25:a+t*(.35+fxRand(i,3)*.4);if(down)Y=GY+1+i%4;if(k>life-6&&(i+k)%3===0)continue;for(let q=-3;q<=3;q++){p(X+Math.cos(g)*q,Y+Math.sin(g)*q,C.straw[q<-1?3:q<2?2:1]);if(!down&&i%3===0)p(X+Math.cos(g)*q,Y+Math.sin(g)*q+1,C.straw[0])}}};
  const plume=(p,k,x,y,i)=>{if(k<0||k>34)return;const X=x+Math.sin(k*.28+i)*7,Y=Math.min(GY+2,y+k*1.7),g=Math.cos(k*.28+i)*.7;for(let q=-3;q<=3;q++){p(X+Math.cos(g)*q,Y+Math.sin(g)*q,C.crow[q<-1?3:1]);if(Math.abs(q)<2)p(X+Math.cos(g)*q,Y+Math.sin(g)*q+1,C.crow[2])}};
  const heap=(p,X,d,k0=0)=>{for(let i=-11;i<=12;i++){const h=(4.6*Math.sqrt(Math.max(0,1-(i/12)**2))+(i%5===0?.8:0))*d;for(let j=0;j<h+2;j++)p(X+i,GY+2-j,j>h+.4?C.snow[3]:j>h-1.4?C.snow[3]:i+j*2>5?C.snow[0]:i>-3?C.snow[1]:C.snow[2])}for(const[a,s]of[[-7,-1],[6,1],[9,1]])for(let q=0;q<4;q++)p(X+a+s*q*.7,GY-1-q,C.straw[q>2?3:q>0?2:1])};
  BOSS_FX.scarecrow=function(p,mv,k,F){const{puff,star,bits,ring,crack,glint}=F,X0=BX+HX0;
    if(mv==='idle'){heap(p,X0,1);const q=k%80;if(q>=26&&q<32)star(p,q-26,X0-46,GY-50,4,C.straw);return}
    if(k<M[mv].length){const P=pose(mv,k);if(P.dig>.5)heap(p,BX+P.x,1)}
    if(mv==='arrive'){const q=k-FALL+1;if(k<FALL)for(let i=0;i<7;i++){const P=pose('arrive',k);for(let j=0;j<12;j++)p(BX+P.x-18+i*8+j*.3+14,GY-P.up-50-i%3*9-j*2,j<5?'#ffffff':'#d6ecff')}
      ring(p,q,X0,GY+2,6,46,C.snow,.24,9);for(const s of[-1,1])puff(p,q,X0+s*10,GY,10,C.snow,s+3),puff(p,q-1,X0+s*22,GY,7,C.snow,s+5);bits(p,q,X0,GY,22,C.snow,{sp:3.6,up:4,seed:3});straws(p,q,X0,GY-30,16,{seed:4});crack(p,q,X0,26,C.snow);
      star(p,k-18,X0+2,GY-76,9,C.straw);for(const[t,x]of[[36,-28],[41,24]])plume(p,k-t,X0+x,GY-74,x)}
    if(mv==='spin'){const P=pose('spin',k),X=BX+P.x;
      if(k>=5&&k<SP0)for(let i=0;i<10;i++){const u=((k*.14+i/10)%1),a=i*2.4+k*.2,d=50*(1-u)+6;for(let q=0;q<4;q++)p(X+Math.cos(a)*(d+q),GY-40+Math.sin(a)*(d+q)*.7,i%2?C.straw[3]:'#ffffff')}
      if(k>=SP0&&k<48){const fade=k>40?(k-40)/8:0;for(const[h,r0,n,c,w]of[[50,50,2,C.straw,3],[46,45,2,C.coat,4],[41,40,2,C.snow,2],[18,33,3,C.coat,3],[60,21,2,C.scarf,2]])for(let i=0;i<n;i++)for(let q=0;q<46;q++){const a=k*1.31+i*TAU/n+h*.2-q*.034;if(Math.sin(a)<-.15||fxRand(q>>2,i+k)<fade)continue;const x=X+Math.cos(a)*r0+Math.sin(P.lean*D)*h,y=GY-P.up-h+Math.sin(a)*r0*.2+Math.cos(a)*r0*Math.sin(P.lean*D);const m=Math.max(1,w*(1-q/46)+.4);for(let j=0;j<m;j++)p(x,y+j,c[q<10?3:q<26?2:1])}
        for(let i=0;i<4;i++){const j=k-i*2;if(j<SP0)continue;puff(p,i*2+1,BX+SX(j)+(i%2?7:-7),GY,5+i,C.snow,j)}
        for(let i=0;i<9;i++){const a=k*1.7+i*.9,u=(k+i*3)%7;p(X+Math.cos(a)*(6+u*4),GY-u*3,'#ffffff');p(X+Math.cos(a)*(6+u*4)+1,GY-u*3,C.snow[1])}}
      // the furrow his leg cuts in the snow
      if(k>GO&&k<62){let lo=X0;for(let j=GO;j<=k;j++)lo=Math.min(lo,BX+SX(j));for(let x=lo;x<X0;x++){if(k>54&&fxRand(x,3)<(k-54)/8)continue;const w=Z(Math.sin(x*.5));p(x,GY+3+w,'#8fb0dc');p(x,GY+4+w,'#ffffff');if(x%4===0)p(x,GY+2+w,'#ffffff')}}
      star(p,k-ON,HX+14,GY-26,22,C.straw);ring(p,k-ON,HX+16,GY+2,8,54,C.snow,.22,9);straws(p,k-ON,HX+16,GY-34,26,{seed:8,sp:4.6});bits(p,k-ON,HX+14,GY-24,22,C.snow,{sp:4,seed:4});for(const s of[-1,1])puff(p,k-ON,HX+14+s*16,GY,10,C.snow,s+2);star(p,k-ON-3,HX+4,GY-36,12,C.snow);
      if(k>=48&&k<64)for(let i=0;i<3;i++){const a=k*.45+i*2.09;if(Math.sin(a)>-.7)star(p,1+(k+i)%2,X+Math.cos(a)*19,GY-84+Math.sin(a)*4,3,C.straw)}}
    if(mv==='drop'){const U=11;for(let i=0;i<3;i++)if(k>=4&&k<U)puff(p,(k+i*3)%9,X0-9+i*9,GY,4,C.snow,i);
      const q=k-U;ring(p,q,X0,GY+2,5,34,C.snow,.26,8);bits(p,q,X0,GY,26,C.snow,{sp:3.6,up:5,seed:6,life:15});for(const s of[-1,1])puff(p,q,X0+s*8,GY,9,C.snow,s+3);straws(p,q,X0,GY-14,10,{seed:12,up:4});star(p,q,X0,GY-4,12,C.snow);
      if(q>=0&&k<62)for(let i=-6;i<=6;i++)for(let j=0;j<3;j++)if((i/6)**2+((j-1)/1.6)**2<1)p(X0+i,GY+1+j,k>56&&(i+j)%2?'#ffffff':'#7f9ccc');
      if(k>=U&&k<DR)for(let i=0;i<4;i++){const t=U+3+i*6;straws(p,k-t,BX+pose('drop',t).x-20,GY-pose('drop',t).up,2,{seed:20+i,sp:1,up:0})}
      for(let i=0;i<4;i++)plume(p,k-DR-i,30+i*22,14+i*3,i*2);
      if(k>DR+2&&k<BANG)for(let i=0;i<9;i++)for(let j=0;j<9;j++)p(12+i*10,GY-pose('drop',k).up-20-j-fxRand(i,k)*8,j<4?'#ffffff':'#d6ecff');
      const b=k-BANG;ring(p,b,50,GY+2,16,96,C.snow,.16,10);for(let i=0;i<7;i++)puff(p,b-(i%2),6+i*17,GY,12-Math.abs(i-3),C.snow,i);straws(p,b,48,GY-14,46,{seed:9,sp:5.4,up:3.4,life:30});star(p,b,HX+8,GY-28,24,C.straw);bits(p,b,50,GY-6,28,C.snow,{sp:4.6,up:3,seed:7});crack(p,b,50,48,C.snow);
      for(const[t,x]of[[52,CX],[63,(CX+HX0)/2],[69,HX0]]){for(const s of[-1,1])puff(p,k-t,BX+x+s*8,GY,7,C.snow,t+s);straws(p,k-t,BX+x,GY-24,5,{seed:t,sp:2})}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<20){star(p,k,X0-14,GY-46,13,C.straw);bits(p,k,X0-10,GY-46,14,C.snow,{sp:3.2,seed:2});straws(p,k,X0-6,GY-46,20,{seed:2,sp:3.8,up:2.4,dir:.8,life:22});for(let i=0;i<4;i++)plume(p,k-i,X0-30+i*20,GY-66+i%2*8,i*1.7);star(p,k-5,X0+2,GY-78,6,C.gold);
      if(mv==='stun'&&k>4&&k<22)for(let i=0;i<3;i++){const a=k*.4+i*2.09;if(Math.sin(a)>-.8)star(p,1+(k+i)%2,X0+10+Math.cos(a)*20,GY-82+Math.sin(a)*4,3,C.gold)}}
    if(mv==='escape'){const T=16,q=k-T;for(let i=0;i<5;i++)puff(p,q-(i%2),86+i*20,GY,11-i%2*3,C.snow,i);ring(p,q,126,GY+2,14,60,C.snow,.18,9);straws(p,q,122,GY-14,24,{seed:5,sp:4,life:30});for(const s of[-1,1])puff(p,k-10,X0-4+s*7,GY,6,C.snow,s);
      const G0=37;if(k>=G0){const E=M.escape.length,P=pose('escape',Math.min(k,E-2)),xs=BX+P.x;for(let x=80;x<Math.min(200,xs+4);x++){if(k>E&&fxRand(x,2)<(k-E)/14)continue;for(const y of[2,6])p(x,GY+y+Z(Math.sin(x*.3)*.6),'#8fb0dc'),p(x,GY+y+1,'#ffffff')}
        if(k<E)for(let i=0;i<3;i++)puff(p,(k+i*3)%9,xs+4+i*6,GY+2,5,C.snow,i+k)}
      for(let i=0;i<3;i++)plume(p,k-44-i*5,130+i*22,34+i*6,i*2)}
  };
}
