'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Boxing cactus: champion of the hothouse, three years running, because nobody has wanted to come close. It is proud of everything about
// itself except one thing: it is covered in needles, and it cannot stand needles.
{
  const X0=75,W0=151,H0=104,G0=90,R=Math.round,PI=Math.PI;
  const C={body:['#12484c','#1f7c66','#40b382','#b0f0b2'],glove:['#7a1232','#cc2a3e','#f4604e','#ffb69a'],white:['#8f9ccc','#d2dcf2','#f8fbff','#ffffff'],shorts:['#33206c','#5a3cb4','#8a6ae6','#c8b4ff'],gold:['#a8641c','#eca32c','#ffd964','#fff6b8'],pink:['#b03a78','#ee6a9c','#ffa6c4','#ffe4ec'],rope:['#8a5a34','#c99650','#f0cd80','#fff0bc'],ink:'#14202c',spine:'#fff4cc'};
  const EYES={
    cool:['bbbb....bbbbb','.bbbb..bbbbb.','.kkkk..kkkkk.','.kkww..kkwww.','.kkww..kkwww.','..ww....www..'],fierce:['bb.........bb','bbbb.....bbbb','..bbb..bbbb..','.kkww..kkwww.','.kkww..kkwww.','..ww....www..'],
    right:['bbbb....bbbbb','.bbbb..bbbbb.','.kkkk..kkkkk.','.wwkk..wwwkk.','.wwkk..wwwkk.','..ww....www..'],down:['.............','bbbb....bbbbb','.bbbb..bbbbb.','.wwww..wwwww.','.kkww..kkwww.','..kk....kkw..'],
    wide:['.bbb....bbb..','b..........b.','.wwww..wwwww.','.wwww..wwwww.','.wkkw..wkkww.','..ww....www..'],shut:['bbbb....bbbbb','.bbbb..bbbbb.','.............','.k..k..k...k.','.kkkk..kkkkk.','.............'],
    happy:['.bbb....bbb..','b...b..b...b.','.............','..kk....kkk..','.k..k..k...k.','.............'],ow:['...bb..bb....','bbb......bbb.','.kk......kk..','...kk..kk....','.kk..t...kkt.','.t........t..'],
    hurt:['.............','.k..k..k...k.','..kk....k.k..','..kk.....k...','.k..k...k.k..','.......k...k.'],
  };
  const MOUTH={smirk:['.......k','k.....kk','.kkkkk..'],guard:['kkkkkkkk','kwwwwwwk','.kwwwwk.','..kkkk..'],yell:['.kkkkkk.','kwwwwwwk','kmmmmmmk','kmmttmmk','.kkkkkk.'],o:['.kkk.','kmmmk','kmmmk','.kkk.'],blow:['.kk.','kmmk','.kk.'],wavy:['.kk..kk.','k..kk..k'],flat:['kkkkkk']};
  const BLOOM=[['...PP.LL...','..PLLPLLP..','PPPLPyPLPPP','PLLPyyyPLLP','.PPPoyoPPP.','..PLP.PLP..','...PP.PP...'],['...........','.PP....PP..','PLLP.PPLLP.','PLPPyyPPLP.','PP.PooP.PP.','P...PP...P.','...........'],['...........','...........','.....yy....','....yyyy...','.....oo....','...........','...........']];
  const lit=(nx,ny)=>{const n=nx*nx+ny*ny,l=-.5*nx-.66*ny+.52*Math.sqrt(Math.max(0,1-n));return l>.8?3:l>.32?2:l>-.12?1:0};
  const B0={dx:0,rise:0,y:0,sq:0,a:0,b:0,hip:[0,-17],n:[-21,-32],na:-70,f:[15,-27],fa:-115,fb:1,px:0,py:0,ne:[-4,8],fe:[7,5],lf:[-8,0],rf:[9,0],eyes:'cool',mouth:'smirk',tw:0,fl:0,spk:2.4,flip:0,roll:0,red:0};
  function draw(p){
    const q={...B0,...p},S=pxSheet(W0,H0),X=X0,Y=G0-1-q.y,hp=[X+q.hip[0],Y+q.hip[1]],L=43-q.sq;
    // the spine: it starts at the hips, leans by a and bends by b on the way up
    const sp=[];{let x=hp[0],y=hp[1]+7;for(let i=0;i<=L*2;i++){const t=i/(L*2),an=(q.a+q.b*t)*PI/180;sp.push([x,y,Math.sin(an),Math.cos(an)]);x+=Math.sin(an)*.5;y-=Math.cos(an)*.5}}
    const wd=t=>(12+q.sq*.35)*(t<.12?.86+t*1.1:1)*(t>.74?Math.sqrt(Math.max(0,1-((t-.74)/.262)**2)):1),on=(t,u)=>{const s=sp[Math.max(0,Math.min(sp.length-1,R(t*(sp.length-1))))];return[s[0]+s[3]*u,s[1]+s[2]*u]};
    const spike=(x,y,dx,dy,n)=>{const m=Math.hypot(dx,dy)||1,o=[];for(let i=0;i<=n;i+=.5)o.push([x+dx/m*i,y+dy/m*i,C.spine]);S.part(o)};
    // legs in boxing boots
    const leg=(h,f,far)=>{const a=[hp[0]+h,hp[1]+4],b=[X+f[0],Y-f[1]-4],k=[(a[0]+b[0])/2-1.6,(a[1]+b[1])/2],r=far?[C.body[0],C.body[0],C.body[1],C.body[2]]:C.body,w=far?[C.white[0],C.white[0],C.white[1],C.white[2]]:C.white;S.limb(a,k,7,6.4,r,1).limb(k,b,6.4,5.6,r,0);
      S.blob([[b[0]-1.6,b[1]+2.4,5.2,2.9,w,1],[b[0]+.6,b[1]-.6,3.6,4,w]],1).part([[b[0]-2,b[1]-1,C.glove[1]],[b[0]-1,b[1]-1,C.glove[1]],[b[0]-3,b[1]+1,C.glove[1]],[b[0]-2,b[1]+1,C.glove[1]],[b[0]-6,b[1]+4,C.glove[1]],[b[0]-5,b[1]+4,C.glove[1]],[b[0]-4,b[1]+4,C.glove[1]],[b[0]-3,b[1]+4,C.glove[1]],[b[0]-2,b[1]+4,C.glove[1]],[b[0]-1,b[1]+4,C.glove[1]],[b[0],b[1]+4,C.glove[0]],[b[0]+1,b[1]+4,C.glove[0]],[b[0]+2,b[1]+4,C.glove[0]],[b[0]+3,b[1]+4,C.glove[0]]])};
    // an arm: thick and ribbed, out from the side, round the elbow, and into a glove. g = the way the fist points
    const arm=(s,h,g,e,far)=>{const a=on(.47,s*9),b=[X+h[0],Y+h[1]],u=g*PI/180,ux=Math.cos(u),uy=Math.sin(u),w=[b[0]-ux*6,b[1]-uy*6],c=[(a[0]+w[0])/2+e[0],(a[1]+w[1])/2+e[1]],o=[],n=Math.ceil((Math.hypot(a[0]-c[0],a[1]-c[1])+Math.hypot(w[0]-c[0],w[1]-c[1]))*1.3)+2,r=far?[C.body[0],C.body[0],C.body[1],C.body[2]]:C.body;
      for(let i=0;i<=n;i++){const t=i/n,v=1-t,x=v*v*a[0]+2*v*t*c[0]+t*t*w[0],y=v*v*a[1]+2*v*t*c[1]+t*t*w[1],tx=2*v*(c[0]-a[0])+2*t*(w[0]-c[0]),ty=2*v*(c[1]-a[1])+2*t*(w[1]-c[1]),m=Math.hypot(tx,ty)||1;for(let d=-4.3;d<=4.3;d+=.5){const z=lit(-ty/m*d/4.3,tx/m*d/4.3);o.push([x-ty/m*d,y+tx/m*d,Math.abs(Math.abs(d)-1.5)<.3?r[Math.max(0,z-1)]:Math.abs(d)<.3&&i%7===3?C.spine:r[z]])}
        if(i%9===5&&q.spk>.5)for(const k of[-1,1])spike(x-ty/m*4*k,y+tx/m*4*k,-ty*k,tx*k,q.spk*.8)}S.part(o,1);
      const gl=far?[C.glove[0],C.glove[0],C.glove[1],C.glove[2]]:C.glove,cf=[];for(let i=-4;i<=0;i+=.5)for(let d=-4.8;d<=4.8;d+=.5)cf.push([w[0]+ux*i-uy*d,w[1]+uy*i+ux*d,(i>-1.2)?gl[1]:C.white[far?1:lit(-uy*d/5,ux*d/5)]]);S.part(cf,1);
      const z=ux<0?1:-1,G=q.red&&!far?1.25:1;S.blob([[b[0],b[1],7*G,6.5*G,gl,1],[b[0]+ux*3,b[1]+uy*3+.6,5.8*G,5.6*G,gl,1],[b[0]+ux*.5+uy*5*z,b[1]+uy*.5-ux*5*z,3.4*G,2.9*G,gl,2.4]],1)};
    leg(5,q.rf,1);if(q.fb<.5)arm(1,q.f,q.fa,q.fe,1);
    leg(-4,q.lf,0);
    // the needles along the edge
    if(q.spk>.5)for(let i=1;i<9;i++)for(const s of[-1,1]){const t=.2+i*.09,u=wd(t),a=on(t,s*u*.94),b=on(t+.03,s*(u+5));spike(a[0],a[1],b[0]-a[0],b[1]-a[1],q.spk+(i%2)*.8+(t>.74?.6:0))}
    // the body, with folds
    const o=[];for(let i=0;i<sp.length;i++){const t=i/(sp.length-1),w=wd(t),s=sp[i];for(let u=-w;u<=w;u+=.5){const v=u/w,ny=t>.74?-(t-.74)/.26*.9:0;let z=lit(v*.98*s[3]+ny*s[2],v*s[2]*.98+ny*s[3]);const f=v*Math.sqrt(Math.max(.4,w/12)),k=Math.min(Math.abs(f+.72),Math.abs(f+.26),Math.abs(f-.26),Math.abs(f-.7));if(k<.05)z=Math.max(0,z-1);o.push([s[0]+s[3]*u,s[1]+s[2]*u,C.body[z]])}}S.part(o,1);
    for(const[a,b]of[[.9,-.5],[.9,.48],[.8,.94],[.68,-.95],[.55,.93],[.34,-.5],[.38,.02],[.34,.55],[.24,-.05],[.26,-.92],[.24,.9],[.96,0]]){const[x,y]=on(a,wd(a)*b*.94);S.part([[x,y,C.spine],[x-1,y-1,C.spine]])}
    // the flower on its head
    {const[x,y]=on(1,0),s=sp[sp.length-1];S.map(BLOOM[q.fl],{P:C.pink[1],L:C.pink[2],y:C.gold[2],o:C.gold[1]},R(x+s[2]*3)-5,R(y)-5,1)}
    // shorts
    {const w=[];for(let j=0;j<11;j++)for(let i=-13-j*.2;i<=13+j*.2;i++){if(j>7&&Math.abs(i-1)<(j-7)*1.1)continue;const u=i/13.5;w.push([hp[0]+i,hp[1]-3+j,j<3?C.gold[j===0?3:u<.2?2:1]:Math.abs(Math.abs(i)-10)<1.1?C.gold[u<0?2:1]:C.shorts[u<-.55?3:u<0?2:u<.6?1:0]])}S.part(w,1)}
    // the towel round its neck
    {const st=(i)=>i===2||i===3,w=[];for(let i=-12;i<=12;i+=.5){const c=on(.46,i),g=Math.sqrt(Math.max(0,1-(i/13)**2))*3.4;for(let j=-1.8;j<=1.8;j+=.5)w.push([c[0],c[1]+g+j,C.white[j<-.8?3:j<.8?2:1]])}
      const end=(u,l,k)=>{const c=on(.46,u);for(let j=0;j<l;j+=.5)for(let i=-2.6;i<=2.6;i+=.5)w.push([c[0]+i+q.tw*k*(j/l)**1.4*7,c[1]+2+j-Math.abs(q.tw)*(j/l)*3,st(R(l-j)-1)?'#5b86e0':C.white[i<-1.2?3:i<1.2?2:1]])};end(9,14,1);end(-8.5,10,.8);S.part(w,1)}
    // the face
    {const[x,y]=on(.69,-2.5),K={k:C.ink,w:'#ffffff',b:'#0c3438',m:'#8a1c40',t:'#ff8fa0'},ek={...K,t:'#8adcff'};S.map(EYES[q.eyes],ek,R(x)-6,R(y)-5);const m=MOUTH[q.mouth],[mx,my]=on(.555,-3.5);S.map(m,K,R(mx)-(m[0].length>>1),R(my)-1);S.map(['..TT','.TtT','TtT.','TT..'],{T:'#ffd9a4',t:'#d99a6a'},R(x)-1,R(y)+1)}
    if(q.fb>=.5)arm(1,q.f,q.fa,q.fe,1);
    arm(-1,q.n,q.na,q.ne,0);
    if(!q.roll)return S.done();
    // over it goes, all in one piece
    const T=pxSheet(W0,H0),a=-q.roll*PI/180,c=Math.cos(a),s=Math.sin(a),px=X+(q.px||0),py=Y+(q.py||0),out=[];for(let y=1;y<H0-1;y++)for(let x=1;x<W0-1;x++){const g=S.g[R(py+(x-px)*s+(y-py)*c)],z=g&&g[R(px+(x-px)*c-(y-py)*s)];if(z&&y<=G0)out.push([x,y,z])}return T.part(out).done();
  }
  const GUARD={n:[-21,-32],na:-75,f:[15,-28],fa:-115,fb:1};
  const bounce=(k,q={})=>{const u=[0,1,2,1][(k>>1)%4];return{sq:u*.8,n:[-21,-32+u],f:[15,-27+u],tw:[0,.15,0,-.15][(k>>1)%4],lf:[-8,(k>>1)%4===3?1:0],...q}};
  const SKIP=k=>{const u=(k%6)/6,h=Math.max(0,Math.sin(u*PI*2-.5))*7;return{y:h,sq:h>3?-2:2,n:[-19,-20+(k%3)],na:160,ne:[-6,3],f:[21,-20+(k%3)],fa:20,fe:[5,3],fb:1,lf:[-5,h>3?3:0],rf:[6,h>3?4:0],eyes:k%12<9?'happy':'cool',mouth:'smirk',tw:h>3?-.5:.4}};
  const RUN=k=>[{lf:[-13,1],rf:[12,5]},{lf:[-4,0],rf:[3,6]},{lf:[10,5],rf:[-12,1]},{lf:[4,6],rf:[-3,0]}][k%4];
  const M=MONSTERS.cactusboxer={draw,w:W0,h:H0,x:X0,g:G0,land:21,gone:54,moves:{
    // it comes in with its skipping rope, showing off. That is a mistake, for somebody with needles
    arrive:tween(B0,[[(k,u)=>({...SKIP(k),dx:R(74-74*u)}),30],[{sq:3,n:[-21,-17],na:150,f:[22,-17],fa:30,fb:1,eyes:'wide',mouth:'o',tw:.6},2,1],[{sq:0,n:[-22,-21],na:150,f:[23,-21],fa:30,fb:1,eyes:'wide',mouth:'o',lf:[-6,0],rf:[7,0]},6,2],[{sq:0,n:[-19,-15],na:120,f:[20,-15],fa:60,fb:1,eyes:'right',mouth:'flat',b:4},6,3],[{sq:-2,n:[-24,-40],na:-60,f:[24,-40],fa:-120,fe:[9,8],ne:[-9,8],fb:1,eyes:'happy',mouth:'guard',b:-4},4,2],[k=>bounce(k),6,3]]),
    // left, left, right, and a beautiful pose. Then it wipes its brow with the back of its arm. It does that every time
    idle:tween(B0,[[k=>bounce(k),16],[{n:[-29,-33],na:-130,eyes:'fierce',mouth:'guard'},1],[{n:[-38,-33],na:180,ne:[-1,3],b:-2,hip:[-1,-17],eyes:'fierce',mouth:'guard',tw:.5},2],[{n:[-27,-33],na:-120,eyes:'fierce',mouth:'guard'},1],[{eyes:'fierce',mouth:'guard',n:[-20,-32]},2],[{n:[-29,-34],na:-130,eyes:'fierce',mouth:'guard'},1],[{n:[-39,-34],na:180,ne:[-1,3],b:-2,hip:[-1,-17],eyes:'fierce',mouth:'guard',tw:.6},2],[{n:[-27,-33],na:-120,eyes:'fierce',mouth:'guard',tw:.3},1],[{eyes:'cool',mouth:'smirk'},2],
      [{n:[-25,-47],na:-65,ne:[-11,10],f:[25,-47],fa:-115,fe:[11,10],fb:1,eyes:'happy',mouth:'guard',b:-3,sq:-1,spk:3},11,5],[{n:[-20,-38],na:-60,f:[20,-20],fa:60,fe:[6,2],fb:1,eyes:'cool',mouth:'smirk',b:0},4,4],[{n:[-6,-52],na:-10,ne:[-14,6],f:[20,-19],fa:60,fe:[6,2],fb:1,eyes:'shut',mouth:'smirk',b:3},5,4],
      [{n:[-24,-50],na:-60,ne:[-10,8],f:[19,-22],fa:40,fe:[6,2],fb:1,eyes:'ow',mouth:'yell',b:3,spk:3.2,tw:-.5},3,1],[k=>({n:[-20+(k%2?2:-2),-38+(k%2?2:-2)],na:-70+(k%2?20:-20),ne:[-7,8],f:[15,-25+k*.4],fa:k<3?-40:-90,fe:[5,5],eyes:'ow',mouth:'wavy',b:3}),6],[{n:[-17,-36],na:-80,ne:[-9,9],f:[14,-26],fa:-110,eyes:'down',mouth:'blow',b:-2,sq:1},8,3],[{eyes:'right',mouth:'flat',n:[-20,-26],na:-80,f:[14,-23],b:1},6,3],[{eyes:'cool',mouth:'flat',n:[-20,-28],na:-80,f:[14,-24]},4,3],[{},3,3]]),
    // the dancing feet, the wound-up arm, one step, and the straight right that made its name. Then it remembers what is inside the glove
    attack:tween(B0,[[k=>({...GUARD,...(k%4<2?{lf:[-13,0],rf:[13,2],hip:[-1,-16]}:{lf:[5,2],rf:[-4,0],hip:[1,-17]}),y:k%2,eyes:'fierce',mouth:'guard',tw:k%4<2?.5:-.5,b:k%4<2?-3:3}),8],[{hip:[6,-13],a:7,b:3,n:[29,-27],na:-20,ne:[0,9],f:[-17,-31],fa:-110,fb:0,eyes:'fierce',mouth:'guard',lf:[-11,4],rf:[13,0],tw:-.9,sq:2,red:1},4,3],[k=>({hip:[7,-13],a:9,b:4,n:[32+(k%2?1.5:-1),-28+(k%2?-1:1)],na:-20,ne:[0,9],f:[-17,-31],fa:-110,fb:0,eyes:'fierce',mouth:'guard',lf:[-12,7],rf:[13,0],tw:-1,sq:2,red:1}),6],
      [{dx:-26,hip:[-3,-14],a:-10,b:-6,n:[-12,-34],na:180,ne:[4,8],f:[8,-28],fa:-130,fb:0,eyes:'fierce',mouth:'yell',lf:[-17,2],rf:[16,0],tw:.8,red:1},1],[{dx:-42,hip:[-8,-13],a:-20,b:-10,n:[-42,-30],na:180,ne:[0,2],f:[10,-27],fa:-60,fb:0,fe:[8,4],eyes:'fierce',mouth:'yell',lf:[-21,0],rf:[20,0],tw:1.4,sq:-2,red:1},1],[{dx:-46,hip:[-9,-13],a:-22,b:-10,n:[-52,-29],na:180,ne:[0,0],f:[11,-26],fa:-60,fb:0,fe:[8,4],eyes:'fierce',mouth:'yell',lf:[-23,0],rf:[21,0],tw:1.6,sq:-2,red:1},1],
      [{dx:-46,hip:[-9,-12],a:-22,b:-9,n:[-50,-29],na:180,ne:[0,0],f:[12,-24],fa:-50,fb:0,fe:[8,4],eyes:'fierce',mouth:'guard',lf:[-23,0],rf:[21,0],tw:.8,sq:-1,red:1},6,1],[{dx:-44,hip:[-2,-15],n:[-22,-44],na:-60,ne:[-9,8],b:5,eyes:'ow',mouth:'yell',f:[15,-30],fa:-110,lf:[-12,4],rf:[10,0],tw:-.7,sq:-2,y:3},4,2],[(k,u)=>({dx:R(-44+44*u),y:k%4<2?3:0,n:[-18+(k%2?2:-2),-38],na:-80+(k%2?15:-15),ne:[-7,9],f:[15,-28],fa:-110,eyes:'ow',mouth:'blow',lf:k%4<2?[-4,4]:[-10,0],rf:k%4<2?[10,0]:[4,4],b:-3,tw:k%4<2?.6:-.3}),9],[{eyes:'cool',mouth:'smirk',b:2},4,3],[{},1]]),
    hurt:[[{...B0,dx:6,y:2,hip:[2,-17],a:10,b:26,n:[-24,-44],na:-120,ne:[-6,6],f:[24,-40],fa:-50,fe:[8,6],fb:1,eyes:'hurt',mouth:'yell',lf:[-12,5],rf:[7,0],tw:-1.4,spk:5,sq:-3},2],[{...B0,dx:9,hip:[3,-15],a:8,b:14,n:[-22,-24],na:130,ne:[-6,2],f:[22,-26],fa:50,fe:[7,2],fb:1,eyes:'hurt',mouth:'wavy',lf:[-10,0],rf:[11,0],tw:-.5,spk:4,sq:2,fl:1},4],[{...B0,dx:5,hip:[1,-16],a:-2,b:-9,n:[-22,-22],na:110,f:[16,-20],fa:60,eyes:'down',mouth:'wavy',tw:.4,sq:2,fl:1},3],[{...B0,dx:1,b:3,eyes:'fierce',mouth:'flat',sq:0},2]],
    // the needles that were knocked out of it are standing in the snow, and it goes over backwards, slowly, like a tree
    escape:tween(B0,[[{dx:6,y:2,hip:[2,-17],a:10,b:26,n:[-24,-44],na:-120,ne:[-6,6],f:[24,-40],fa:-50,fe:[8,6],fb:1,eyes:'hurt',mouth:'yell',lf:[-12,5],rf:[7,0],tw:-1.4,spk:5,sq:-3},2],[{dx:9,hip:[3,-15],a:8,b:14,n:[-22,-24],na:130,ne:[-6,2],f:[22,-26],fa:50,fe:[7,2],fb:1,eyes:'hurt',mouth:'wavy',lf:[-10,0],rf:[11,0],tw:-.5,spk:0,sq:2,fl:1},4],[{dx:7,b:-14,a:-4,n:[-20,-14],na:95,ne:[-5,0],f:[17,-14],fa:85,fe:[5,0],fb:1,eyes:'shut',mouth:'wavy',spk:0,fl:1,tw:.5,sq:1},4,3],[{dx:7,b:12,a:3,n:[-16,-14],na:95,ne:[-5,0],f:[19,-14],fa:85,fe:[5,0],fb:1,eyes:'hurt',mouth:'wavy',spk:0,fl:1,tw:-.5},4,3],
      [{dx:3,roll:8,b:0,a:0,n:[-15,-15],na:95,f:[17,-15],fa:85,fb:1,eyes:'shut',mouth:'smirk',spk:0,fl:1,px:8},3,3],[{dx:-2,roll:30,b:0,n:[-15,-15],na:95,f:[17,-15],fa:85,fb:1,eyes:'shut',mouth:'smirk',spk:0,fl:1,px:8},2,2,'in'],[{dx:-14,roll:84,b:0,n:[-15,-15],na:95,f:[17,-15],fa:85,fb:1,eyes:'shut',mouth:'smirk',spk:0,fl:1,px:8,py:-6},2,2,'in'],[{dx:-14,roll:84,sq:1,n:[-15,-15],na:95,f:[17,-15],fa:85,fb:1,eyes:'shut',mouth:'smirk',spk:0,fl:1,px:8,py:-6},4],[{dx:-14,roll:84,sq:1,n:[-15,-15],na:95,f:[17,-15],fa:85,fb:1,eyes:'wide',mouth:'flat',spk:0,fl:1,px:8,py:-6},3],
      [{dx:6,rise:18,b:-6,n:[-24,-50],na:-80,ne:[-9,8],f:[24,-50],fa:-100,fe:[9,8],fb:1,eyes:'wide',mouth:'yell',spk:0,fl:2,tw:-1.6,sq:-4,lf:[-10,5],rf:[11,5]},1],[{dx:10,rise:32,b:-8,n:[-25,-52],na:-80,ne:[-9,8],f:[25,-52],fa:-100,fe:[9,8],fb:1,eyes:'wide',mouth:'yell',spk:0,fl:2,tw:-1.8,sq:-4,lf:[-11,7],rf:[12,7]},4,2],[{dx:18,rise:14,b:4,n:[-22,-44],na:-80,f:[22,-44],fa:-100,fe:[9,8],fb:1,eyes:'wide',mouth:'yell',spk:0,fl:2,tw:-1,lf:[-6,0],rf:[7,0]},2,2,'in'],
      [(k,u)=>({flip:1,dx:R(22+102*u**1.25),y:k%2?4:1,...RUN(k),a:-8,b:-10,n:[8,-13],na:20,ne:[6,6],f:[16,-13],fa:160,fe:[8,4],eyes:'ow',mouth:'yell',spk:0,fl:2,tw:-1.5+(k%2)*.5}),14],[{dx:200,flip:1},6]]),
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,OW=['#c2452d','#ff8a4c','#ffe07a','#ffffff'];
    const needle=(X,Y,a,l=5)=>{for(let i=0;i<=l;i++){p(X+Math.cos(a)*i,Y+Math.sin(a)*i+1,'#7a5a3c');p(X+Math.cos(a)*i,Y+Math.sin(a)*i,i>l-2?'#ffffff':C.spine)}};
    const fly=(s,X,Y,n,seed)=>{if(s<0||s>11)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*6.28,v=2.4+fxRand(i,seed+1)*3,x1=X+Math.cos(a)*v*s,y1=Y+Math.sin(a)*v*s*.7-s+s*s*.2;if(y1<G)needle(x1,y1,a+s*.12,4)}};
    const ouch=(s,X,Y)=>{if(s<0||s>7)return;for(let i=0;i<8;i++){const a=i*.785+.3,r=6+s*1.3,l=s<4?4:2;for(let j=0;j<l;j++)p(X+Math.cos(a)*(r+j),Y+Math.sin(a)*(r+j),OW[j<l/2?2:1])}};
    const petal=(s,X,Y,n)=>{for(let i=0;i<n;i++){const u=s-i*1.5;if(u<0||u>26)continue;const y1=Y+u*(1.5+i%2*.4);if(y1>G)continue;const x1=X+Math.sin(u*.35+i*2)*6+i*2;p(x1,y1,C.pink[2]);p(x1+1,y1,C.pink[1]);p(x1,y1+1,C.pink[3])}};
    if(mv==='arrive'){
      if(k<30){const u=(k%6)/6*PI*2+1.2,X=x+74-74*(k+1)/30,yh=G-21,A=[X-22,yh],B=[X+22,yh],c=Math.cos(u),back=Math.sin(u)<0;for(let i=0;i<=60;i++){const t=i/60,q=Math.sin(t*PI),Y=yh+(c>0?22*c:44*c)*q**.7;if(Y>G+1)continue;const a=A[0]+(B[0]-A[0])*t+(t-.5)*12*q;if(back&&Math.abs(a-X)<14&&Y>G-60)continue;p(a,Y,C.rope[i%4<2?2:1]);p(a,Y+1,C.rope[0])}
        if(k%6===5||k%6===0)for(const e of[-1,1])puff(p,2,X+e*9,G,4,FX_C.snow,k)}
      // pling
      const s=k-30;ouch(s,x+10,G-30);if(s>=0&&s<26){for(const e of[-1,1])for(let i=0;i<22;i++){const f=Math.min(1,s/7),t=i/22,a=x+e*(23-t*4+Math.sin(t*5+s*.4)*2*(1-f)),Y=Math.min(G+1,G-19+t*(20+f*6)*(.4+f*.6)-(1-f)*Math.sin(t*3)*14);if(s>19&&fxRand(i,s)<(s-19)/7)continue;const lay=Y>=G+1?e*(i-16)*1.2:0;p(a+Math.max(-9,Math.min(9,lay)),Y,C.rope[i%4<2?2:1]);p(a+Math.max(-9,Math.min(9,lay)),Y+1,C.rope[0])}}glint(p,k-45,x-22,G-46,3)}
    if(mv==='idle'){const t=k%M.len;for(const a of[17,23])if(t>=a&&t<a+2)for(let i=0;i<3;i++)for(let j=0;j<7-i;j++)p(x-48-j-(t-a)*3,G-38+i*5,j<3?'#ffffff':'#ffd0b8');for(const[a,X,Y]of[[32,-31,-55],[35,31,-54],[37,2,-66]])glint(p,t-a,x+X,G+Y,3);ouch(t-48,x-22,G-52);if(t>=49&&t<57)for(const e of[-1,1]){const s=t-49;p(x-4+e*(8+s*2),G-50-s*2+s*s*.5,'#a8e4ff');p(x-4+e*(8+s*2),G-49-s*2+s*s*.5,'#58b4f2')}
      if(t>=59&&t<65)for(let i=0;i<4;i++){const s=(t+i*2)%5;p(x-11-s*1.4,G-36+i-1.5,s<3?'#ffffff':'#cfe8f4')}}
    if(mv==='attack'){if(k<8&&k%2===0)for(const e of[-1,1])puff(p,1+k%3,x+e*11,G,4,FX_C.snow,k);if(k>=10&&k<18)for(let i=0;i<8;i++){const u=((k*.16+i*.125)%1),a=i*2.4+k*.1,r=22*(1-u)+7;p(x+22+Math.cos(a)*r,G-34+Math.sin(a)*r,OW[u>.6?3:2]);p(x+22+Math.cos(a)*(r+1),G-34+Math.sin(a)*(r+1),OW[1])}glint(p,k-15,x+18,G-38,5);puff(p,k-18,x+14,G,10);puff(p,k-19,x-20,G,8,FX_C.snow,4);
      if(k>=19&&k<23)for(let i=0;i<7;i++){const y=G-46+i*3.4,l=30+fxRand(i,k)*26,o=(k-19)*9;for(let j=0;j<l-o;j++)p(x-14+o+j,y+10,j<l*.3?'#ffe07a':'#ffffff')}
      star(p,k-21,H+36,G-29,20,OW);star(p,k-23,H+34,G-29,12,OW,.3);ring(p,k-21,H+38,G-29,5,26,OW,1.1,7);fly(k-21,H+42,G-29,12,5);for(let i=0;i<3;i++)puff(p,k-21-i,x-68-i*6,G,7,FX_C.snow,i);
      ouch(k-28,x-66,G-46)}
    if(mv==='hurt'||mv==='stun'){star(p,k,x-8,G-34,11,OW);fly(k,x+4,G-34,12,2);petal(k,x+16,G-64,3)}
    if(mv==='escape'){star(p,k,x-8,G-34,11,OW);const N=[[16,1],[22,-.8],[28,.5],[35,-.3],[41,.7]];if(k<9)N.forEach(([a,b],i)=>{const u=k/8;needle(x+6+(a-4)*u,G-38-Math.sin(u*PI)*26+u*34,-1.57+b*(1-u)*4+k*.8*(1-u),6)});else if(k<48)N.forEach(([a,b],i)=>{if(k<40||fxRand(i,k)>.5)for(let j=0;j<=5;j++){p(x+a+b*j*.4+1,G+1-j,'#7a5a3c');p(x+a+b*j*.4,G+1-j,j>3?'#ffffff':C.spine)}});petal(k,x+16,G-64,4);
      if(k>=10&&k<20)for(let i=0;i<3;i++){const a=k*.55+i*2.09;star(p,k%2,x+8+Math.cos(a)*15,G-66+Math.sin(a)*4,3,FX_C.gold)}
      puff(p,k-23,x+14,G,11);puff(p,k-23,x+36,G,9,FX_C.snow,3);puff(p,k-23,x-4,G,8,FX_C.snow,5);ring(p,k-23,x+18,G+1,12,38,FX_C.snow,.22,8);ouch(k-30,x+24,G-12);bits(p,k-30,x+20,G-4,14,FX_C.snow,{sp:3,up:3,seed:4});puff(p,k-37,x+26,G,8);
      for(let i=0;i<7;i++)puff(p,k-39-i*2,x+30+i*i*1.6+i*7,G,5,FX_C.snow,i);if(k>=38&&k<52){const u=(k-37)/14,X=x+22+102*u**1.25;for(let i=0;i<3;i++){const s=(k+i*2)%5;p(X-18-s*4,G-46+i*3-s,'#a8e4ff');p(X-19-s*4,G-46+i*3-s,'#58b4f2')}}}
  }};
  M.len=M.moves.idle.reduce((a,q)=>a+q[1],0);
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
