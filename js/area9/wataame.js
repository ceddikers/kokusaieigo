'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Cotton-candy star: a stick, a white suit and a voice, and on top of them the biggest hair at the festival. It is spun sugar: it grows
// every time he turns round, it comes off in a ribbon if he turns the other way, and one snowflake is enough to ruin it.
{
  const C={hair:['#a83488','#ea68b2','#ffa4d4','#ffe8f6'],wet:['#7a1c5c','#b83a84','#e0609e','#ffb0d0'],skin:['#b8744a','#e8b27c','#ffdcaa','#fff6dc'],suit:['#6a6cb8','#aab4ec','#e6ecff','#ffffff'],gold:['#9a5a14','#e09a28','#ffd84c','#fff6b0'],shoe:['#7a1f6a','#c83a9a','#ff78c0','#ffd0ea'],mint:['#1c6a7a','#2fb0b0','#7cecd8','#dcfff6'],pole:['#565c8c','#98a2cc','#dce4fa','#ffffff'],ink:'#2a1038'};
  const W=150,H=122,CX=76,GR=108,Z=Math.round,RAD=Math.PI/180,PI=Math.PI;
  const K={k:C.ink,w:'#ffffff',y:'#38c8c0',o:'#1c8a98',h:'#a8fff0',b:'#2a1c5c',c:'#8cb8ff',r:'#ff7890',d:'#c03060',p:'#ff9aa8'};
  const GLASS=['...h.......h...','..hyy.....hyy..','yybbbyy.yybbbyy','.ybcbbyyybcbbo.','.ybbbbo.ybbbbo.','.yyyoo..yyyoo..','.yo.oo..yo.oo..'];
  const EYES={open:['.www...www.','wwwww.wwwww','wkkww.wkkww','wkkww.wkkww','.www...www.'],wide:['.www...www.','wwwww.wwwww','wwkww.wwkww','wwwww.wwwww','.www...www.'],shut:['...........','...........','k...k.k...k','.kkk...kkk.'],up:['.www...www.','wkkww.wkkww','wkkww.wkkww','wwwww.wwwww','.www...www.'],hurt:['k...k.k...k','.k.k...k.k.','..k.....k..','.k.k...k.k.','k...k.k...k'],cry:['...........','k...k.k...k','.kkk...kkk.','.cc.....cc.','.cc.....cc.','.c......cc.']};
  const MOUTH={smile:['k.....k','.kkkkk.'],grin:['kkkkkkk','kwwwwwk','.kkkkk.'],la:['.kkkk.','kddddk','kddddk','kdrrdk','.kkkk.'],oo:['.kk.','kddk','kddk','.kk.'],flat:['kkkkk'],wave:['.kk..k','k..kk.'],yell:['.kkkkkk.','kwwwwwwk','kddddddk','kddddddk','kddrrddk','.krrrrk.','..kkkk..']};
  const ik=(a,b,l1,l2,s)=>{const D=Math.hypot(b[0]-a[0],b[1]-a[1])||.01,z=Math.max(1,D/(l1+l2));l1*=z;l2*=z;const d=Math.min(D,l1+l2-.05),t=Math.atan2(b[1]-a[1],b[0]-a[0]),q=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));return[a[0]+Math.cos(t+s*q)*l1,a[1]+Math.sin(t+s*q)*l1]};
  const LUMPS=[[15,3,11,9.5,0],[19,10,6.5,6,.3],[2,0,17,11,.2],[11,-7,10,8,.7],[-3,-11,11,8,1],[-15,-6,10,8.5,1.3],[-21,3,8,7,1.6]];
  function hair(S,x,y,p){
    const{hr=1,dr=0,sp=0,t=0,wetL=0}=p;if(hr<.02)return;const s=Math.sqrt(hr),R=dr>.6?C.wet:C.hair,L=LUMPS.map(([a,b,w,h,z],i)=>{const side=Math.abs(a)/20,wob=Math.sin(t*.3+i*1.7)*.5,l=i>4?wetL:0,q=Math.max(dr,l);return[x+a*s*(1-q*.12)+wob*.4,y+b*s+wob*.4+q*side*13*s-q*(1-side)*-5*s,w*s*(1-q*.2),h*s*(1-q*(1-side)*.34+q*side*.35),i>4&&l>.5?C.wet:R,z]});
    // threads that have got away, behind everything
    if(dr<.4&&hr>.35)for(const[a,l,c]of[[158,8,1],[-20,6,-1]]){let g=(a+Math.sin(t*.2+l)*5)*RAD,q=[x+Math.cos(g)*24*s,y-1*s+Math.sin(g)*8*s];for(let k=0;k<7;k++){const n=[q[0]+Math.cos(g)*2.1,q[1]+Math.sin(g)*2.1];S.limb(q,n,2.1-k*.12,2-k*.12,C.hair,k?0:1);q=n;g+=c*(.18+k*.12)}}
    S.blob(L,1,(X,Y,k)=>{if(dr>.6||wetL>.5&&X<x-8*s)return null;const a=(X-x)/s+sp*.25,b=(Y-y)/s,v=Math.sin(b*.62+Math.sin(a*.2)*1.7+a*.1),w=Math.sin(b*.62+Math.sin(a*.2)*1.7+a*.1-1.3);return v>.93&&Math.sin(a*.33+b*.2)>-.3&&k<3?C.hair[k+1]:w>.95&&Math.sin(a*.27-b*.3)>.1&&k>0?C.hair[k-1]:null})}
  function star(S,x,y,r){for(const a of[-90,-18,54,126,198])S.shard(x,y,r,r*.62,a,C.gold,0);S.part([[x-1,y-1,C.gold[3]],[x,y-1,C.gold[3]]],0)}
  function draw(p){
    const{x=0,y=0,hip=[0,-18],ch=[0,-30],hd=[-1,-40],hh=[-2,-55],lf=[-8,0],rf=[9,0],lh=[-17,-23],rh=[15,-24],le=1,re=-1,st=[-21,0,-18,-33],gl=0,eyes='glass',mouth='smile',back=0,t=0,lk=0,rk=1,fan=0,tear=0,nomic=0}=p,S=pxSheet(W,H),X=CX+x,Y=GR-y,A=([a,b])=>[X+a,Y+b];
    // legs: thin as they come, until the bells
    const leg=(h,f,k)=>{const a=[hip[0]+h,hip[1]],e=[f[0],-3.4-(f[1]||0)],m=ik(a,e,7.6,7.6,k?-1:1);S.shard(X+e[0]+1.4,Y+e[1]+1.7,9.5,5,182,C.shoe,1);S.limb(A([e[0]-3,e[1]+2.4]),A([e[0]+3,e[1]+2.2]),3.2,3.4,C.shoe,0);S.limb(A(a),A(m),6,4.8,C.suit,1).limb(A(m),A([e[0]+.6,e[1]-.4]),4.6,10.5,C.suit,0);S.part([0,1,2,3].map(i=>[Z(X+m[0]+(e[0]-m[0])*(.45+i*.16)+1.6+i*.4),Z(Y+m[1]+(e[1]-m[1])*(.45+i*.16)),C.gold[i%2?2:3]]),0)};
    leg(2.4,rf,rk);
    const sL=[ch[0]-4.4,ch[1]+1.6],sR=[ch[0]+4.6,ch[1]+1.6];
    const arm=(s,h,k,open)=>{const e=ik(s,h,8.6,8.6,k);S.limb(A(s),A(e),5,4.4,C.suit,1).limb(A(e),A(h),4.2,6.6,C.suit,0);const d=[h[0]-e[0],h[1]-e[1]],l=Math.hypot(...d)||1,u=[d[0]/l,d[1]/l];
      for(let i=0;i<3;i++){const q=.3+i*.28,c=[e[0]+d[0]*q,e[1]+d[1]*q];S.limb(A([c[0]-u[1]*2,c[1]+u[0]*2]),A([c[0]-u[1]*4.6+u[0]*-1,c[1]+Math.abs(u[0])*4.6+1]),1.3,1.1,C.gold,0)}
      S.blob([[X+h[0]+u[0]*2,Y+h[1]+u[1]*2,2.8,2.7,C.skin,1]],1);if(open)S.limb(A([h[0]+u[0]*2,h[1]+u[1]*2]),A([h[0]+u[0]*6.4-u[1]*1.4,h[1]+u[1]*6.4+u[0]*1.4]),1.9,1.6,C.skin,0).limb(A([h[0]+u[0]*2,h[1]+u[1]*2]),A([h[0]+u[0]*4.6+u[1]*3.2,h[1]+u[1]*4.6-u[0]*3.2]),1.9,1.6,C.skin,0)};
    if(!p.rf2)arm(sR,rh,re,fan);
    leg(-2.4,lf,lk);
    // the jacket is open to the waist and there is nothing in it but stick
    S.limb(A([ch[0],ch[1]+1]),A(hip),11,8,C.suit,1);if(!back){const o=[];for(let i=0;i<=11;i++){const u=i/11,c=[ch[0]+(hip[0]-ch[0])*u-1,ch[1]+(hip[1]-ch[1])*u],w=2.8*(1-u*.8);for(let j=-w;j<=w;j+=.5)o.push([Z(X+c[0]+j),Z(Y+c[1]),C.skin[j<-1?3:j<1?2:1]])}S.part(o,0)}else star(S,Z(X+ch[0]),Z(Y+(ch[1]+hip[1])/2),4.6);
    S.limb(A([hip[0]-3.6,hip[1]]),A([hip[0]+3.6,hip[1]]),3.4,3.4,C.gold,1);if(!back)S.part([[Z(X+hip[0]-1),Z(Y+hip[1]),C.mint[2]],[Z(X+hip[0]),Z(Y+hip[1]),C.mint[1]]],0);
    // neck, collar, head
    S.limb(A([ch[0],ch[1]]),A([hd[0],hd[1]+5]),3.8,3.8,C.skin,1);
    const hx=X+hd[0],hy=Y+hd[1];
    S.blob([[hx,hy-1,10.6,8.6,C.skin],[hx-.4,hy+3.4,8.4,6.8,C.skin,.6]],1);if(!back)S.blob([[hx+10,hy+1,2.4,3,C.skin]],1);
    S.shard(X+ch[0]-2,Y+ch[1]-1,10,6.6,212,C.suit,1).shard(X+ch[0]+2,Y+ch[1]-1,10,6.6,-34,C.suit,1);
    if(back)S.blob([[hx,hy-3,11,9,C.hair]],1);
    else{const fx=Z(hx-8.6),fy=Z(hy-3);
      if(eyes!=='glass'){S.map(EYES[eyes],K,fx+1,fy+(eyes==='shut'||eyes==='cry'?0:0),0);if(gl<90)S.map(GLASS,K,fx-1+Z(gl*.3),fy-9,1)}
      const m=MOUTH[mouth];S.map(m,K,fx+(mouth==='yell'?2:mouth==='oo'?4:3),fy+(mouth==='yell'?4:mouth==='la'?5:6),0);if(eyes==='glass')S.map(GLASS,K,fx-2,fy-2,1);
      S.part([[fx+13,fy+6,K.p],[fx+12,fy+6,K.p],[fx+13,fy+5,K.p]],0)}
    hair(S,X+hh[0],Y+hh[1]-5.8*Math.sqrt(p.hr===undefined?1:p.hr),p);
    // the microphone, and the pole he leans on it
    if(st&&!nomic){const a=[X+st[0],Y+st[1]],b=[X+st[2],Y+st[3]],d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d)||1,u=[d[0]/l,d[1]/l];if(p.pole!==0){S.limb(a,b,1.9,1.9,C.pole,1);S.limb([a[0]-6,Math.min(GR,a[1])],[a[0]+6,Math.min(GR,a[1])],2.6,2.6,C.gold,1)}
      S.limb([b[0]-u[0]*4,b[1]-u[1]*4],b,3,3.6,C.gold,1);S.blob([[b[0]+u[0]*3,b[1]+u[1]*3,3.9,3.9,C.pole,1]],1,(a1,b1,k)=>(a1+b1)%2?C.pole[Math.max(0,k-1)]:null)}
    if(p.rf2)arm(sR,rh,re,fan);arm(sL,lh,le,p.fanL);
    for(let b=GR+2;b<H;b++)S.g[b].fill(null);return S.done()}
  const mix=(a,b,u)=>typeof b==='number'?a+(b-a)*u:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,flip:0,y:0,hip:[0,-18],ch:[0,-30],hd:[-1,-40],hh:[-2,-55],lf:[-8,0],rf:[9,0],lh:[-17,-23],rh:[15,-24],le:1,re:-1,st:[-21,0,-18,-33],gl:0,eyes:'glass',mouth:'smile',back:0,t:0,lk:0,rk:1,fan:0,fanL:0,nomic:0,hr:1,dr:0,sp:0,wetL:0,rf2:0,pole:1},SNAP='flip le re eyes mouth back lk rk fan fanL nomic rf2 pole gl'.split(' ');
  let clock=0;const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q),t:clock++},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||j==='t'||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // everything he does starts in the knee; the head is behind it and the hair is behind the head
  const SWAY=(k,q={})=>{const a=Math.sin(k*PI/8),b=Math.sin(k*PI/8-.7),c=Math.sin(k*PI/8-1.5);return{hip:[a*2.4,-18+Math.abs(a)*.8],ch:[b*-1.2,-30],hd:[-1+b*1.4,-40],hh:[-2+c*3.2,-55+Math.abs(c)*1.2],rh:[15+b*2,-24-a*3],sp:a*6,...q}};
  const POSE={hip:[2,-17],ch:[4,-29],hd:[3,-39],hh:[3,-54],lf:[-12,0],rf:[13,0],lh:[-15,-26],rh:[22,-43],fan:1,st:[-26,0,-13,-34],mouth:'grin'};
  const TWIRL=(k,q={})=>{const b=[0,1,1,0][k%4];return{hip:[0,-19],ch:[0,-31],hd:[[-1,1,1,-1][k%4],-41],hh:[[-2,2,-2,2][k%4],-56],lf:[-2,0],rf:[3,7],lh:[-7,-29],rh:[8,-29],rf2:1,st:[-7,-13,-6,-40],pole:0,back:b,flip:k%4>1?1:0,sp:-k*40,...q}};
  const HIT={dx:9,hip:[-2,-17],ch:[4,-28],hd:[7,-37],hh:[17,-49],lf:[-11,0],rf:[9,4],lh:[-13,-41],rh:[21,-37],fan:1,fanL:1,st:[-25,0,-26,-38],eyes:'hurt',mouth:'oo',gl:14,re:1};
  const RUN=k=>({lf:[[-9,0],[-1,6],[8,2],[2,0]][k%4],rf:[[8,2],[2,0],[-9,0],[-1,6]][k%4],hip:[0,-18-(k%2)*1.4],ch:[-3,-30],hd:[-5,-40]});
  const M=MONSTERS.wataame={draw,w:W,h:H,x:CX,g:GR,land:20,gone:62,
    under(p,mp,mx,G){if(mp.nomic===1||mp.pole===0&&!mp.nomic)return;const a=mx+(mp.nomic?-mp.dx-28:mp.st[0]);if(mp.nomic){const X=Z(a);for(let i=0;i<38;i++)for(let j=-2;j<=1;j++)p(X+j,G+1-i,j<-1||j>0?C.ink:j<0?'#ffffff':'#98a2cc');for(let i=-6;i<=6;i++)for(let j=0;j<3;j++)p(X+i,G+j,j>1?'#9a5a14':'#ffd84c');for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(i*i+j*j<19)p(X+i,G-40+j,i*i+j*j>11?C.ink:(i+j)%2?'#98a2cc':'#ffffff')}for(let X=Z(a);X<204;X++){const Y=G+3+Math.sin(X*.16+1)*1.6;p(X,Y,'#4a3a78');p(X,Y+1,X%5?'#8a90c8':'#7a80ba')}},
    moves:{
    // he comes in with a wisp on his head. Every turn there is more of it. Then the pose, which he holds until it has been seen
    arrive:track([[(k,u)=>TWIRL(k,{dx:88-84*u,hr:.16+u*1.05,hh:[[-2,2,-2,2][k%4],-49-u*7],y:Math.abs(Math.sin(k*PI/4))*2}),20],[{...POSE,dx:3,hr:1.24,hh:[-10,-54],ch:[5,-28],eyes:'glass',mouth:'grin'},3,2],[{...POSE,dx:3,hr:1.12,hh:[9,-53],mouth:'grin'},3,3],[k=>({...POSE,dx:3,hh:[3+Math.sin(k*1.2)*(3-k*.4),-54],hr:1.04}),8],[{hip:[-1,-17],mouth:'smile'},4,3],[{},3,3]]),
    // two lines of a love song to himself; one snowflake; and that side of the hair goes
    idle:track([[k=>SWAY(k,{mouth:k%8<4?'la':k%8<6?'oo':'smile'}),20],[k=>SWAY(k+20,{mouth:'la',wetL:Math.min(1,k/6),hh:[-3-k*.2,-55+k*.12]}),9],[{eyes:'up',mouth:'flat',wetL:1,hh:[-5,-54],hd:[-1,-39],rh:[16,-22]},7,2],[k=>({eyes:'up',mouth:'oo',wetL:1-k/9,lh:[-17+(k%2)*3,-46-(k%4<2?0:3)],fanL:1,hh:[-3+(k%2)*2,-55-(k%2)],hd:[0,-40],rh:[14,-26]}),10,2],[{hr:1.13,hh:[-2,-57],mouth:'grin',lh:[-15,-29],hip:[0,-18.6]},3,2],[k=>SWAY(k-1.5,{mouth:'smile'}),9,3],[k=>SWAY(k+7.5,{mouth:k>2?'la':'smile'}),8]]),
    // the other way round: it comes off in a ribbon, goes round and round, and is thrown. Then he pulls; and sugar is springy
    attack:track([[{hip:[4,-15],ch:[5,-26],hd:[4,-36],hh:[7,-49],lh:[-9,-48],fanL:1,rh:[19,-19],lf:[-10,0],rf:[13,0],mouth:'grin',st:[-30,0,-28,-38],hr:1.1},7,4],[(k,u)=>TWIRL(3-k%4,{dx:4-u*4,hr:1.06-u*.66,hh:[[-2,2,-2,2][k%4],-54+u*3],lh:[-10,-52],rh:[9,-50],rf2:0,nomic:2,sp:k*50,y:1}),10],[{dx:-5,hip:[-6,-16],ch:[-9,-27],hd:[-12,-37],hh:[-13,-47],lf:[-17,0],rf:[11,0],lh:[-26,-34],rh:[12,-38],hr:.34,eyes:'glass',mouth:'yell',nomic:2},4,1],
      [k=>({dx:-2+(k%2),hip:[5,-14],ch:[9,-24],hd:[8,-34],hh:[9,-44],lf:[-9,0],rf:[15,0],lh:[-13,-29],rh:[-10,-26],rf2:1,re:1,hr:.3,mouth:'grin',nomic:2}),9,3],[{dx:7,hip:[4,-12],ch:[9,-21],hd:[13,-29],hh:[18,-38],lf:[-8,4],rf:[13,0],lh:[-9,-37],rh:[22,-30],fan:1,fanL:1,hr:1.3,eyes:'wide',mouth:'oo',nomic:2,gl:4},3,1],[{dx:7,hip:[2,-15],ch:[3,-26],hd:[3,-34],hh:[-6,-44],hr:1.2,eyes:'wide',mouth:'flat',nomic:2,lh:[-12,-22]},4,3],[{dx:4,eyes:'shut',mouth:'flat',hh:[3,-55],lh:[-13,-42],fanL:1},4,3],[{mouth:'smile'},5,4]]),
    hurt:[[{...B0,...HIT,t:2},2],[{...B0,...HIT,dx:12,hh:[-1,-47],hr:.9,hd:[5,-37],rf:[11,0],t:6},4],[{...B0,dx:6,hip:[0,-15],ch:[1,-26],hd:[0,-35],hh:[-5,-49],eyes:'open',mouth:'flat',gl:6,t:9},3],[{...B0,dx:2,hh:[0,-55],mouth:'flat',t:11},2]],
    // it all goes. What is left is a lump the size of a plum. He finds that out by hand, and tells the microphone
    escape:track([[HIT,3],[k=>({dx:11,hip:[0,-17],hh:[0,-52+k*.55],hd:[0,-39],dr:Math.min(1,k/6),hr:1-k*.035,eyes:'wide',mouth:'flat',lh:[-14,-24],rh:[15,-22],gl:3}),10,2],[(k,u)=>({dx:11,hh:[0,-48-u*1],dr:1,hr:.6-u*.54,eyes:'shut',mouth:'wave',lh:[-14,-24],rh:[15,-22],gl:3}),5],[k=>({dx:11,hh:[1,-48],dr:1,hr:.05,eyes:'up',mouth:'flat',lh:[-15,-24],rh:[[16,-41],[13,-49],[8,-53],[11,-50],[9,-53],[11,-51]][Math.min(5,k>>1)],fan:1,re:1,rf2:1,gl:99}),12,2],[k=>({dx:11,hip:[-1,-16],ch:[-2,-28],hd:[-4+(k%2),-38],hh:[-2+(k%2),-46],dr:1,hr:.05,eyes:'shut',mouth:'yell',st:[-23,0,-21,-35],lh:[-19,-28],rh:[13,-40],fan:1,gl:99}),11,1],[(k,u)=>({...RUN(k>>1),flip:1,dx:14+118*u**1.25,hh:[-3,-48-(k%2)],dr:1,hr:.05,eyes:'cry',mouth:'yell',nomic:1,lh:[-14,-47-(k%2)*2],rh:[7,-49+(k%2)*2],fan:1,fanL:1,gl:99}),18],[{dx:150,nomic:1},3]])},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star:pop,bits,ring,glint,FX_C,fxRand}=T,PK=['#ea68b2','#ffa4d4','#ffd0ea','#ffffff'],q=((M.moves[mv]||[])[k]||[])[0];
      const hr=q?[x+q.dx+q.hh[0],G+q.hh[1]-(q.y||0)]:[x,G-55];
      // the ribbon: a flat band of spun sugar along a list of points
      const band=(P,w0,w1,ph=0)=>{for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=i/P.length,w=w0+(w1-w0)*u,n=[-(b[1]-a[1])/d,(b[0]-a[0])/d];for(let s=0;s<=d;s+=.6)for(let j=-w-1;j<=w+1;j+=.6){const X=a[0]+(b[0]-a[0])*s/d+n[0]*j,Y=a[1]+(b[1]-a[1])*s/d+n[1]*j,e=Math.abs(j)>w,v=Math.sin((i*d+s)*.35+j*.9+ph);p(X,Y,e?'#8a2a78':C.hair[j<-w*.35?(v>.2?3:2):j<w*.45?(v>.75?3:2):v>0?1:1])}}};
      const fluff=(t,X,Y,n,s,v=1.5)=>{if(t<0||t>16)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*6.28,r=v*t*(.4+fxRand(i,s+1))*(1-t*.022),A=X+Math.cos(a)*r,B=Y+Math.sin(a)*r*.7+t*t*.05,z=t>11?1:2+i%2;if(t>13&&i%2)continue;for(let j=0;j<z;j++)for(let e=0;e<z;e++)if(z<3||(j+e)%4)p(A+e,B+j,PK[(i+j)%3+(j?0:1)])}};
      const note=(X,Y,c)=>{for(let j=0;j<6;j++)p(X+3,Y+j,c);p(X+4,Y,c);p(X+5,Y+1,c);p(X+5,Y+2,c);for(const[a,b]of[[1,5],[2,5],[0,6],[1,6],[2,6],[3,6],[1,7],[2,7]])p(X+a,Y+b,c)};
      if(mv==='arrive'){for(let i=0;i<3;i++){const t=k-3-i*6;if(t>=0&&t<12)fluff(t,x+(88-84*(3+i*6)/20),G-48,8,i*3+2,1.3)}if(k<20){for(let i=0;i<26;i++){const u=i/26,a=k*1.5-u*4.6,r=(8+k*.95)*(1-u*.2);if(Math.sin(a)<0&&i%2)continue;p(hr[0]+Math.cos(a)*r*1.2,hr[1]+Math.sin(a)*r*.42+u*4,PK[i<7?3:i<16?2:1])}}
        for(const t of[4,10,16])puff(p,k-t,x+88-84*t/20+6,G,5,FX_C.snow,t);puff(p,k-20,x-9,G,8);puff(p,k-20,x+17,G,8,FX_C.snow,2);pop(p,k-23,x+24,G-54,8,FX_C.gold);for(let i=0;i<5;i++)glint(p,k-23-i*2,x-26+fxRand(i,2)*58,G-72+fxRand(i,3)*44,3+i%2,FX_C.gold)}
      if(mv==='idle'){const t=k%66;for(const[s,c]of[[2,'#ffe07a'],[10,'#7cecd8'],[58,'#ffa4d4']]){const u=(t-s+66)%66;if(u<14)note(x-26-u*1.3,G-42-u*1.5+Math.sin(u*.8)*2,c)}
        const u=t-8;if(u>=0&&u<13){const X=x-34+u*1.3+Math.sin(u*.7)*2,Y=G-88+u*2;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,-1],[1,-1],[-1,1]])p(X+a,Y+b,Math.abs(a)+Math.abs(b)>1?'#c2e6ff':'#ffffff')}
        if(t>=21&&t<40)for(let i=0;i<3;i++){const v=(t-21-i*3);if(v>=0){const w=v%7;p(x-26+i*4,G-43+w*w*.8,'#ff9ac8');p(x-26+i*4,G-42+w*w*.8,'#e0609e')}}
        for(const s of[37,40,43])fluff(t-s,x-18,G-56,5,s,.9);for(let i=0;i<3;i++)glint(p,t-47-i*2,x-18+i*15,G-66+i%2*8,3,FX_C.gold)}
      if(mv==='attack'){
        // over his head it widens with each turn
        if(k>=7&&k<18){const t=k-7,P=[];for(let i=0;i<=30+t*2;i++){const u=i/(30+t*2),a=k*1.35-u*(3+t*.55),r=6+(8+t*2.3)*(1-u*.0)*Math.min(1,.25+u*1.1);P.push([hr[0]+Math.cos(a)*r*1.35,hr[1]-7-u*3+Math.sin(a)*r*.36])}band(P,1.7,2.3,k)}
        if(k>=17&&k<31){const t=k-17,S0=[hr[0]-4,hr[1]+1],E=[hx+(k<22?55:50),G-24],reach=Math.min(1,(t+1)/3.2),tight=k<21?0:Math.min(1,(k-20)/3),P=[];for(let i=0;i<=34;i++){const u=i/34*reach,am=(1-tight)*11*Math.sin(u*PI)+(tight?Math.sin(k*2.1)*1.2*Math.sin(u*PI):0);P.push([S0[0]+(E[0]-S0[0])*u,S0[1]+(E[1]-S0[1])*u-Math.sin(u*PI)*(1-tight)*16+Math.sin(u*9+k*.9)*am*.55])}band(P,2.2-tight*.9,2.4-tight*.9,k);
          // round and round the student
          const n=Math.max(0,Math.min(3,(t-2)*.9));for(let c=0;c<n;c++){const L=Math.min(1,n-c),cy=G-8-c*6,Q=[];for(let i=0;i<=16*L;i++){const a=(-10+i*12.5)*RAD;Q.push([hx+(k<22?41:36)+Math.cos(a)*16,cy+Math.sin(a)*4.2-i*.12])}if(Q.length>1)band(Q,2,2.1,c+k)}}
        pop(p,k-20,hx+44,G-26,14,PK);fluff(k-20,hx+44,G-24,26,5,2.6);ring(p,k-20,hx+42,G+1,10,34,PK,.24,7);for(let i=0;i<4;i++)puff(p,k-20,hx+24+i*12,G-1,6,PK,i);
        if(k>=22&&k<31&&k%2)for(const a of[-34,-42])for(let i=0;i<4;i++)p(x+a+i,G-42+i*2+(a===-34?0:6),'#ffffff');
        // and back it all comes
        if(k>=31&&k<34){const u=(k-30)/3,P=[];for(let i=0;i<=20;i++){const v=i/20,X=hx+56+(x-hx-56)*(u*.7+v*.3);P.push([X,G-24-(u*.7+v*.3)*20+Math.sin(v*14+k)*5])}band(P,2.6,3.6,k)}
        pop(p,k-31,x+12,G-42,12,PK);fluff(k-31,x+14,G-42,26,9,2.3);puff(p,k-32,x+20,G,8);puff(p,k-32,x-6,G,6,FX_C.snow,3);fluff(k-38,x,G-52,8,12,1)}
      if(mv==='hurt'||mv==='stun'){fluff(k,x+4,G-50,18,2,2);if(mv==='stun')for(let i=0;i<3;i++){const a=k*.35+i*2.1;if(k<20){p(x+10+Math.cos(a)*17,G-60+Math.sin(a)*4,'#ffe07a');p(x+11+Math.cos(a)*17,G-60+Math.sin(a)*4,'#ffffff');p(x+10+Math.cos(a)*17,G-59+Math.sin(a)*4,'#ffd84c')}}}
      if(mv==='escape'){fluff(k,x+4,G-50,18,2,2);
        // wet snow on it, then it runs
        if(k<10)for(let i=0;i<9;i++){const u=k*4.2-i%3*7,X=x-10+i*5;if(u>0&&u<40){p(X-u*.1,G-96+u,'#ffffff');p(X+1-u*.1,G-96+u,'#c2e6ff');p(X-u*.1,G-95+u,'#c2e6ff')}}
        if(k>=6&&k<24)for(let i=0;i<9;i++){const u=(k*1.1+i*2.7)%8,X=x-10+i*5.2,Y=G-44+u*u*.7;if(Y<G){p(X,Y,'#ff9ac8');p(X,Y+1,'#e0609e');p(X,Y-1,'#ffc6e2')}}
        if(k>=8&&k<58){const r=Math.min(1,(k-7)/14);for(let j=0;j<=4;j++)for(let i=-24;i<=24;i++){const d=(i/(23*r+.1))**2+((j-1.6)/2.4)**2;if(d<1&&(k<50||(i+j+k)%2))p(x+11+i,G+j,d>.7?'#b83a84':i<-6&&j<2?'#ffc6e2':'#ff8ac0')}}
        // the one lump that is left says hello
        glint(p,k-20,x+15,G-52,4);
        if(k>=30&&k<44){for(let i=0;i<3;i++){const u=(k-30+i*3)%9,r=5+u*3.6;for(let a=0;a<26;a++){const g=(120+a*4.6)*RAD;if((a+k)%6===0)continue;const j=a%2?1.1:-1.1;p(x-7+Math.cos(g)*(r+j),G-38+Math.sin(g)*(r+j),u<4?'#fff6b0':'#ffd84c')}}if(k%2)for(let i=0;i<6;i++){const a=(130+i*22)*RAD;for(let r=8;r<13;r++)p(x-6+Math.cos(a)*r,G-38+Math.sin(a)*r,'#ffffff')}}
        // the pole stands, thinks about it, and falls
        if(k>=41&&k<60){const f=k<46?0:Math.min(1,((k-45)/7)**2),a=(-84-f*94)*RAD,X=x-10;if(k<56||k%2){for(let i=0;i<38;i++)for(let j=-1;j<=1;j++)p(X+Math.cos(a)*i+(f>.7?0:j),G-1+Math.sin(a)*i+(f>.7?j:0),j<0?'#ffffff':j<1?'#dce4fa':'#565c8c');const c=[X+Math.cos(a)*40,G-2+Math.sin(a)*40];for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<12)p(c[0]+i,c[1]+j,i*i+j*j>7?C.ink:(i+j)%2?'#98a2cc':'#ffffff');for(let i=-5;i<=5;i++)for(let j=0;j<2;j++)p(X+i,G-1+j,j?'#9a5a14':'#ffd84c')}puff(p,k-52,x-46,G,7);ring(p,k-52,x-46,G-3,3,18,FX_C.gold,.9,6)}
        if(k>=43)for(let i=0;i<7;i++){const t=k-43-i*2;puff(p,t,x+16+i*15,G,4.6,FX_C.snow,i);if(t>=0&&t<9){p(x+8+i*16-t*1.2,G-36+t*t*.5-t*2,'#a6e0ff');p(x+9+i*16-t*1.2,G-36+t*t*.5-t*2,'#ffffff')}}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
