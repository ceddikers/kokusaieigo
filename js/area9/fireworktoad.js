'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Firework toad: the festival's firework master for a hundred winters. He tastes every ball before it goes up. He is
// enormous, he is never in a hurry, and he wears a fireman's coat because, with him, somebody has to.
{
  const C={skin:['#1c4440','#3d7a44','#80b04a','#cfe07c'],belly:['#a87448','#dcae6c','#f6dea2','#fff8dc'],wart:['#8a4222','#cc7028','#f2a440','#ffdc8c'],coat:['#16245c','#2645a0','#4274d6','#8abaf6'],red:['#74142e','#c02a38','#ee5848','#ffa07c'],white:['#9aa4cc','#d4dcf2','#f8faff','#ffffff'],
    gold:['#8a4a14','#dc8a20','#ffc83e','#fff2a6'],wood:['#5a3024','#965a36','#cc9054','#f2c88a'],teal:['#125060','#1f8a94','#4cc8c0','#b0f4e0'],pink:['#8a2c5c','#d85884','#ff94ac','#ffd0d8'],ink:'#160e26',mouth:'#4a0e28',tongue:['#9c2850','#e0587c','#ff8ea4','#ffc8d0'],hot:['#d8481e','#ff9a30','#ffdc60','#fffbe0'],ball:['#6a4226','#a8743e','#d8a864','#f6d8a0']};
  const X0=141,mix=(a,b,u)=>a+(b-a)*u,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=u=>{u=cl(u);return u*u*(3-2*u)};
  // toad's eyes: gold, with a pupil that lies on its side
  const EYE={
    calm:['..lLLLLLl..','.lLLLLLLLl.','lLLLLLLLLLl','kkkkkkkkkkk','kykkkkkkkyk','kyYkkkkkYyk','koyYYYYYyok','.kooyyyook.','..kkkkkkk..'],
    open:['..kkkkkkk..','.kyYYYYYyk.','kyYwwYYYYyk','kyYwkkkkkyk','kykkkkkkkyk','kyYkkkkkYyk','koyYYYYYyok','.kooyyyook.','..kkkkkkk..'],
    wide:['..kkkkkkk..','.kYYYYYYYk.','kYYYYYYYYYk','kYYYwkkYYYk','kYYYkkkYYYk','kYYYkkkYYYk','kyYYYYYYYyk','.kyyYYYyyk.','..kkkkkkk..'],
    back:['..kkkkkkk..','.kyYYYYYyk.','kyYYYYwwYyk','kyYYYwkkkkk','kyYYkkkkkkk','kyYYYkkkkkk','koyYYYYYyok','.kooyyyook.','..kkkkkkk..'],
    shut:['..lLLLLLl..','.lLLLLLLLl.','lLLLLLLLLLl','LLLLLLLLLLL','LkLLLLLLLkL','LLkkLLLkkLL','DLLLkkkLLLD','.DDLLLLLDD.','..DDDDDDD..'],
    happy:['..lLLLLLl..','.lLLLLLLLl.','lLLLkkkLLLl','LLkkLLLkkLL','LkLLLLLLLkL','LLLLLLLLLLL','DLLLLLLLLLD','.DDLLLLLDD.','..DDDDDDD..'],
    hurt:['..lLLLLLl..','.lkkLLLLLl.','lLLLkkLLLLl','LLLLLLkkLLL','LLLLLLLLkkL','LLLLLLkkLLL','DLLLkkLLLLD','.DkkLLLLDD.','..DDDDDDD..'],
    glare:['..lLLLLLl..','.lLLLLLLLl.','kkkLLLLLLLl','kykkkkLLLLL','kykkkkkkkLL','kyYkkkkkYkk','koyYYYYYyok','.kooyyyook.','..kkkkkkk..']};
  const EK={k:C.ink,y:C.gold[1],Y:C.gold[2],o:C.gold[0],w:'#ffffff',l:C.skin[3],L:C.skin[2],D:C.skin[1]};
  const TAMA=['.wwwwwww.','....w....','....w....','.wwwwwww.','....w.w..','....w..w.','wwwwwwwww'];
  // a paper festival tube: striped paper round a fat roll, a twist of paper for a fuse. a = lean in degrees
  const STAR=['...w...','...w...','wwwwwww','.wwwww.','..www..','.ww.ww.','.w...w.'];
  function tube(T,x,y,len,a,kind,top=1){
    const[r,q]=[[C.red,C.gold],[C.white,C.coat],[C.gold,C.red],[C.teal,C.white],[C.pink,C.white]][kind],A=rad(a-90),ux=Math.cos(A),uy=Math.sin(A),nx=-uy,ny=ux,W0=kind===2?5.4:kind===3?6.4:5,o=[],wide=t=>kind===3?W0-t/len*4.2:W0,W=wide(len);
    for(let t=0;t<=len;t+=.5)for(let W=wide(t),d=-W;d<=W;d+=.5){const e=d/W,l=e<-.45?3:e<.25?2:e<.7?1:0,b=t<3||t>len-3.4?q:kind===1?(Math.floor((t+d*.7)/4)%2?q:r):kind===3?(Math.floor(t/3.4)%2?q:r):kind===4?((Math.floor(t/3.6)+Math.floor((d+5)/3.4))%2?q:r):(Math.abs(t-len*.5)<1.1?q:r);o.push([x+ux*t+nx*d,y+uy*t+ny*d,b[l]])}
    // the end is a paper lid, seen a little from above, and the twist stands on it
    for(let d=-W;d<=W;d+=.5)for(let e=-1.6;e<=1.6;e+=.5)if((d/W)**2+(e/1.6)**2<=1)o.push([x+ux*(len+e)+nx*d,y+uy*(len+e)+ny*d,(d/W)**2+(e/1.6)**2>.62?q[3]:'#2a1430']);T.part(o,1);if(kind===0)T.map(STAR,{w:C.gold[3]},Math.round(x+ux*len*.62)-3,Math.round(y+uy*len*.62)-3);
    if(top){const bx=x+ux*len,by=y+uy*len;const s=kind%2?1:-1;T.part([0,1,2,3,4,5,6,7].map(i=>[bx+ux*i*.8+s*(i<3?0:(i-2)*.9),by+uy*Math.min(i,5)*.9+(i>5?(i-5)*.7:0),i>5?C.red[2]:i%2?C.white[3]:C.pink[2]]).flatMap(([a,b,c],i)=>i<6?[[a,b,c],[a+1,b,C.pink[1]]]:[[a,b,c]]),0)}
  }
  const TUBES=[[8,50,20,-20,4],[18,51,27,-9,1],[28,50,30,2,0],[38,46,24,13,3],[43,39,17,21,2]]; // how far along the back, how high, how long, its lean, its paper
  const turn=(S,B,a,px,py,dx,dy)=>{if(!a&&!dx&&!dy){S.part(B.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[])),0);return}const r=-rad(a),c=Math.cos(r),s=Math.sin(r),o=[];for(let y=1;y<111;y++)for(let x=1;x<199;x++){const u=x-dx-px,v=y-dy-py,X=Math.round(px+u*c-v*s),Y=Math.round(py+u*s+v*c),q=B.g[Y]&&B.g[Y][X];if(q)o.push([x,y,q])}S.part(o,0)};
  function toad(p){
    const{ox,rise,rot,sq,lean,ha,hx,hy,jaw,sac,glow,eyes,mouth,hn,hf,coat,flap,tubes,shake,tg,tl,tip,gone,lit}=p,S=bossSheet();if(gone)return S.done();
    const X=X0+ox,B=bossSheet(),kx=1+sq*.5,ky=1-sq,P=(d,h)=>[X+d*kx+h*lean,BG_+1-h*ky],px=(d,h)=>P(d,h)[0],py=h=>BG_+1-h*ky;
    const mass=(T,l,sep,paint)=>T.blob(l.map(([d,h,rx,ry,r,z])=>[px(d,h),py(h),rx*kx,ry*ky,r,z]),sep,paint);
    const hash=(x,y)=>fxRand((Math.round(x)+400)*3+Math.round(y)*7,5);
    const moss=(x,y,t)=>{const u=Math.sin((x-X)*.31+y*.17)+Math.sin(y*.4-(x-X)*.13);return t===2&&u>1.25?C.skin[1]:t===2&&hash(x>>1,y>>1)>.93?C.skin[3]:t===1&&u<-1.35?C.skin[2]:null};
    const wart=(T,d,h,r,dx=0,dy=0)=>{const[x,y]=P(d,h);T.blob([[x+dx,y+dy,r,r*.85,C.wart]],1)};
    // far arm, then the tubes in their wooden rack, then the body
    const hand=(T,x,y,up)=>{for(const[a,l]of up?[[-150,6],[-112,7],[-75,7],[-40,6]]:[[176,7],[150,7],[118,6],[60,5]]){const q=rad(a),e=[x+Math.cos(q)*l,y+Math.sin(q)*l*(up?1:.42)];T.limb([x,y],e,3.6,3.2,C.skin,0);T.blob([[e[0],e[1],2.4,2,C.wart]],0)}T.blob([[x,y,4.6,3.8,C.skin]],0)};
    const arm=(T,sh,h,w,sleeve)=>{const a=P(...sh),b=P(...h),e=[(a[0]+b[0])/2+(b[1]<a[1]-6?6:5),(a[1]+b[1])/2+3],up=b[1]<a[1]-4;const U=bossSheet();U.limb(a,e,w+2,w,C.skin,0).limb(e,b,w,w-3,C.skin,0);hand(U,b[0],b[1]-(up?0:2),up);T.part(U.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[])),1);
      if(sleeve){const m=[mix(a[0],e[0],.72),mix(a[1],e[1],.72)];T.limb(a,m,w+5,w+7,C.coat,1);const dx=e[0]-a[0],dy=e[1]-a[1],l=Math.hypot(dx,dy)||1,o=[];for(let q=-(w+8)/2;q<=(w+8)/2;q+=.5)for(let t=-1.5;t<=1.6;t+=.5)o.push([m[0]+dx/l*(t+3)-dy/l*q,m[1]+dy/l*(t+3)+dx/l*q,t>.6?C.red[q<0?2:1]:C.white[q<0?3:2]]);T.part(o,0)}};
    arm(B,[-34,28],hf,10,0);
    if(tubes>0){TUBES.forEach(([d,h,l,a,k],i)=>{if(i>=tubes)return;const[x,y]=P(d,h-8);tube(B,x+(shake?wob(i+Math.round(shake*7),shake):0),y,l+8,a+lean*40+(shake?wob(i,shake*2):0),k,1)})}
    // body: fat, low, the thigh folded up beside it
    const body=[[8,27,37,26,C.skin],[22,32,26,25,C.skin,2],[-12,20,28,19,C.skin,1]];
    mass(B,body,1,(x,y,t,nx,ny)=>moss(x,y,t));
    mass(B,[[-15,17,25,16+sac*.3,C.belly,2]],1,(x,y,t)=>t>0&&Math.abs((y-py(17))-Math.round((y-py(17))/5)*5)<.6&&x>X-34?C.belly[t-1]:null);
    // the coat: the back of the same body, cut off at the hem
    if(coat>0){const T=bossSheet();mass(T,[[12,29,35,27,C.coat],[23,33,27,26,C.coat,2]],0,(x,y,t)=>{const f=Math.sin((x-X)*.24+(y-60)*.05);return f>.86&&t>0?C.coat[t-1]:null});
      const o=[],hem=20+flap*8,front=h=>-6+Math.max(0,(44-h))*.36-Math.max(0,h-46)*.5;for(let y=1;y<BG_+2;y++)for(let x=1;x<199;x++){const c=T.g[y][x];if(!c)continue;const h=(BG_+1-y)/ky,d=(x-X-h*lean)/kx,b=hem+Math.sin(d*.2+flap*3)*1.2+Math.max(0,d-26)*.12;if(h<b||d<front(h))continue;const lvl=C.coat.indexOf(c),z=((d+60)%9)/9,tooth=b+3+Math.abs(z-.5)*12;
        const e=d-front(h);o.push([x,y,e<2.2?C.white[Math.max(1,lvl)]:e<7?C.red[lvl]:h<b+2?C.white[Math.max(0,lvl-1)]:h<tooth?C.white[lvl]:c])}B.part(o,1);
      // little letters up the collar, and 玉 in a ring on his back
      for(let i=0;i<4;i++){const h=50-i*9,[x,y]=P(front(h)+4.4,h);B.map([['.w.','www','.w.','w.w'],['www','.w.','www','.w.'],['w.w','.w.','w.w','www'],['www','w.w','www','.w.']][i],{w:C.white[2]},Math.round(x)-1,Math.round(y)-2)}
      const[cx,cy]=P(25,41),r=[];for(let a=0;a<360;a+=4)for(const q of[9.4,10.2])r.push([cx+Math.cos(rad(a))*q,cy+Math.sin(rad(a))*q*ky,C.white[a>170&&a<300?3:2]]);B.part(r,0);B.map(TAMA,{w:C.white[3]},Math.round(cx)-4,Math.round(cy)-3)}
    if(tubes>0){ // the wooden rail and rope that hold the tubes
      const o=[[3,51],[13,56],[26,57],[38,51],[48,41]].map(q=>P(...q));for(let i=0;i<4;i++)B.limb(o[i],o[i+1],5,5,C.wood,i===0);for(let i=0;i<5;i++){const[x,y]=P(TUBES[i][0]+1,[54,57,57,52,44][i]);B.limb([x-2,y+3],[x+2,y-3],2,2,C.white,0)}}
    // the thigh and the long back foot
    mass(B,[[32,11,17,12.5,C.skin,3],[23,8,11,8,C.skin,2]],1,moss);
    {const[x,y]=P(20,3);const U=bossSheet();for(const[a,b]of[[-17,1],[-13,-2],[-7,-3]])U.limb([x+4,y-1],[x+a,y+b+1],4.4,3.6,C.skin,0).blob([[x+a,y+b+1,2.5,2,C.wart]],0);U.blob([[x+7,y-1,11,4,C.skin]],0);B.part(U.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[])),1)}
    wart(B,38,15,3);wart(B,29,18,2.2);wart(B,43,9,2);wart(B,24,11,1.6);
    // the head. The jaw stays with the body; the top lifts off it like a lid
    const HX=X-20+hx+38*lean,HY=py(41)+hy,H=bossSheet(),g=[C.belly[0],C.belly[1],C.belly[2],C.belly[3]],hot=C.hot;
    const thr=[[HX-2,HY+12+sac*.35,23+sac*.62,12+sac*.55,C.belly,2],[HX-5,HY+4+jaw*.55,25,9,C.belly,3]];
    B.blob(thr,1,(x,y,t,nx,ny)=>{if(glow>0){const u=(x-HX+4)/(21+sac*.6),v=(y-HY-11-sac*.3)/(12+sac*.55),d=Math.hypot(u,v),l=glow*1.2-d+.2*Math.cos(Math.atan2(v,u)*13)*Math.min(1,d*2.2)+((x+y)&1?.05:-.05);return l>.86?hot[3]:l>.6?hot[2]:l>.34?hot[1]:l>.16?hot[0]:null}const c=Math.round((y-HY)*1.1+Math.abs(x-HX+4)*.12);return c%5===0&&t>1&&y>HY+5?C.belly[t-1]:null});
    const hinge=[HX+22,HY+1];
    if(jaw>1){const o=[],w=27;for(let x=-w;x<=24;x++){const u=(x+w)/(w+24),top=-2-jaw*.8*(1-u),bot=3+jaw*.62*(1-u*u);for(let y=top;y<=bot;y++)if(x>-w+5*Math.sin(3.14*(y-top)/(bot-top)))o.push([HX-3+x,HY+y,glow>.2&&y>bot-jaw*.4?hot[y>bot-jaw*.2?3:1]:y>bot-2.5?C.tongue[1]:y<top+jaw*.5?'#2c0820':C.mouth])}B.part(o,1);if(tl<=0)B.blob([[HX-10,HY+2+jaw*.42,14,2.6+jaw*.1,C.tongue]],0)}
    H.blob([[HX,HY-7,29,13.5,C.skin,1],[HX-15,HY-4,17,10.5,C.skin,2],[HX+12,HY-5,17,12,C.skin,1]],1,(x,y,t)=>y>HY+3?C.skin[Math.max(0,t-1)]:moss(x,y,t));
    // the lip: a pale line all the way round, and a corner that says he has seen better
    {const o=[],up=mouth==='smug'?-1.7:mouth==='grim'?1.3:0;for(let x=-29;x<=26;x++){const u=x/28,y=HY+3.6-u*u*3.4+(x>8?up*(x-8)*.3:0);o.push([HX-1+x,y,C.ink],[HX-1+x,y-1,C.skin[3]]);if(x>24)o.push([HX-1+x,y+up*1.4,C.ink],[HX+x,y+up*2.4,C.ink])}H.part(o,0)}
    H.part([[HX-28,HY-6,C.ink],[HX-27,HY-7,C.ink],[HX-22,HY-7,C.ink],[HX-21,HY-7,C.ink],[HX-28,HY-7,C.skin[3]]],0);
    // the ear patch and warts
    H.blob([[HX+18,HY-5,5,4.4,[C.skin[0],C.skin[1],C.wart[2],C.wart[3]]]],1);for(const[a,b,r]of[[8,-1,1.9],[27,-3,2.4],[25,-11,2.6],[3,-6,1.6],[-9,0,1.4]])H.blob([[HX+a,HY+b,r,r*.85,C.wart]],1);
    const E=(x,y,r,far)=>{H.blob([[x,y,r+1,r,C.skin,4]],1);let e=EYE[eyes];if(far&&(eyes==='glare'||eyes==='hurt'))e=e.map(q=>[...q].reverse().join(''));H.map(e,EK,Math.round(x)-5,Math.round(y)-4)};
    E(HX-15,HY-20,7.6,1);E(HX+5,HY-21,8.2,0);
    // brow band: twisted white and blue cloth, tied at the back of the head
    {const o=[];for(let i=0;i<=36;i++){const u=i/36,x=HX-28+i*1.38,y=HY-7.6-Math.sin(u*3.14)*3-u*3.6;for(let q=-2.2;q<=2.2;q+=.6)o.push([x,y+q,(Math.floor((i+q*1.4)/3)%2?C.coat:C.white)[q<-.8?3:q<1?2:1]])}H.part(o,1);const kx2=HX+22,ky2=HY-12;H.limb([kx2,ky2],[kx2+9,ky2-7+Math.sin(shake*3)],3.6,2.6,C.white,1).limb([kx2,ky2],[kx2+11,ky2-1],3.4,2.4,C.white,1).blob([[kx2,ky2,3.4,3.2,C.coat]],1)}
    const lift=jaw*.95+ha;const HT=bossSheet();HT.lay(H,lift,hinge[0],hinge[1],0);B.part(HT.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[])),1);
    // the tongue: from the mouth to wherever he likes, with or without an ember on the end
    if(tl>0){const a=[HX-22,HY+2+jaw*.3],b=[mix(a[0],tg[0],tl),mix(a[1],tg[1],tl)],m=[(a[0]+b[0])/2+(tg[3]||0)*tl,(a[1]+b[1])/2-tg[2]*tl],o=[],n=60;const U=bossSheet();for(let i=0;i<=n;i++){const u=i/n,x=(1-u)**2*a[0]+2*u*(1-u)*m[0]+u*u*b[0],y=(1-u)**2*a[1]+2*u*(1-u)*m[1]+u*u*b[1];U.limb([x,y],[x+.1,y],mix(6,4,u),mix(6,4,u),C.tongue,0);}U.blob([[b[0],b[1],4.6,3.8,C.tongue]],0);B.part(U.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[])),1);
      if(tip)B.blob([[b[0]-2,b[1]-2,3,3,C.hot]],0)}
    arm(B,[-1,33],hn,12,coat>0);
    turn(S,B,rot,X+4,BG_-34,0,-rise);
    return(rot?S:clipGround(S)).done();
  }
  const B0={ox:0,rise:0,rot:0,sq:0,lean:0,ha:0,hx:0,hy:0,jaw:0,sac:0,glow:0,eyes:'calm',mouth:'grim',hn:[-14,3],hf:[-42,3],coat:1,flap:0,tubes:5,shake:0,tg:[60,60,10,0],tl:0,tip:0,gone:0,dx:0,y:0,size:1};
  const HIT={ox:-1,sq:.08,lean:.11,ha:11,jaw:11,eyes:'hurt',hn:[-30,14],hf:[-50,16],shake:1.4,flap:.6,sac:4};
  const TOSS=5,GULP=14,COUGH=30,BLOOM=38; // the ball: up, down his throat, out again, open
  const ROW=[94,78,62,46,28],HOP=9,LICK=29,GO=36,BACK=62; // where the five tubes stand on the snow
  const LAND=[27,29,31,33,40],FALL=12,FLOP=20;            // his tubes come down after him, and the biggest is late
  const lastTube=k=>LAND.filter(t=>k>=t).length;
  MONSTERS.fireworktoad=boss4(toad,B0,{
    // a firework goes up and opens, and it had a toad in it. He lands on his stomach; his tubes land on him, one by one
    arrive:[[{gone:1,size:.01,rise:120,tubes:0},FALL],[(k,u)=>({rise:112*(1-u*u),tubes:0,sq:-.16,rot:-14+10*u,eyes:'wide',jaw:9,hn:[-26,44],hf:[-54,46],flap:1.5,size:.3+u*.7,mouth:'smug'}),FLOP-FALL],[{sq:.42,ox:-9,tubes:0,eyes:'shut',jaw:3,hn:[-34,3],hf:[-56,3],flap:.9,sac:9},4,1],[{sq:-.1,tubes:0,eyes:'wide',hy:-2},3,2],
      [k=>{const n=lastTube(k+27),j=[0,2,4,6,13].includes(k);return{tubes:n,sq:j?.13:.02,eyes:j?'shut':n<4?'open':'back',shake:j?1:0,ha:n===4&&!j?6:0,sac:3}},16,1],[{tubes:5,sq:.16,eyes:'hurt',shake:1.2},3,1],[{eyes:'glare',sac:9},7,4],[{},5,4]],
    // a spark from somebody else's firework comes down on his fuse. He has a tongue for that
    idle:[[k=>{const q=k%80,b=Math.sin(k/80*TAU_*4),see=q>=26&&q<41,lick=q>=41&&q<50,yum=q>=50&&q<67,out=lick?[.25,.7,1,1,1,.9,.6,.3,.08][q-41]:0;return{sac:lick?0:yum&&q<56?(q%3)*2:3+b*3,sq:b*.012+(lick?.04:0),eyes:see?'back':lick?'glare':yum?'happy':q===12||q===13||q===73?'shut':'calm',mouth:yum?'smug':'grim',ha:see?3:yum?2:0,hy:Math.round(b*.6),jaw:lick?9:yum&&q<54?q%2*3:0,tl:out,tg:[158,22,30,-46]}},80,2]],
    // he swallows a firework ball, thinks about it, and gives it back
    kiku:[[{hf:[-50,40],eyes:'open',lean:.03,ha:2},TOSS,4],[k=>({hf:[-52,56-k*2],eyes:'open',jaw:Math.min(17,k*4),ha:4,lean:.08,sq:-.03}),GULP-TOSS,3],[{jaw:0,sq:.13,eyes:'shut',sac:5,ha:-4,mouth:'smug'},3,1],
      [(k,u)=>({sac:7+u*17+(k%4<2?3:0),glow:.35+u*.7+(k%4<2?.12:0),eyes:u<.5?'wide':'hurt',sq:-.02-u*.1,lean:.04+u*.12,shake:.4+u,hn:[-20-u*6,3+u*22],hf:[-46-u*6,3+u*20],flap:u,ha:2+u*3}),COUGH-GULP-6,3],[k=>({sac:27,glow:1.15,eyes:'hurt',sq:-.13,lean:.2,shake:1.6,hn:[-28,30],hf:[-54,28],flap:1.2,ha:7,ox:wob(k,1)}),3,1],
      [{sac:2,jaw:21,glow:.5,eyes:'wide',sq:.12,lean:-.2,ox:3,hn:[-28,3],hf:[-56,3],shake:1.2,flap:1.4,ha:-3},3,1],[k=>({jaw:15-k,sac:1,eyes:'wide',sq:.1,lean:-.14,ox:3,hn:[-26,3],hf:[-54,3],flap:.8}),BLOOM-COUGH-3,2],[k=>({eyes:'happy',mouth:'smug',sac:4+Math.sin(k*.7)*3,hn:[-24,36+(k%6<3?5:0)],hf:[-46,36+(k%6<3?5:0)],sq:k%6<3?-.03:.03,ha:5}),19,4],[{},6,5]],
    // his tubes jump off and stand in a row, and one long lick lights all five
    fountains:[[{sq:.25,ox:-6,eyes:'glare',hn:[-22,3],hf:[-50,3],shake:.8,mouth:'smug'},HOP-2,5],[{sq:-.2,rise:15,tubes:0,eyes:'shut',lean:-.22,flap:1.6,hn:[-20,16],hf:[-46,18]},4,2],[{sq:.24,ox:-5,tubes:0,eyes:'shut',flap:.5},3,2,'in'],[{tubes:0,eyes:'open',ha:-3,lean:-.03},5,3],
      [k=>({tubes:0,eyes:'glare',jaw:10,sac:7,glow:.55+(k%3)*.12,tl:Math.min(1,.4+k*.2),tip:1,tg:[88,46-k,8,0],lean:.09,ha:5}),LICK-HOP-10,3],[(k,u)=>({tubes:0,eyes:'glare',jaw:12,glow:.4,tl:1,tip:1,tg:[mix(96,20,u),64+Math.sin(u*3.1)*2,mix(4,16,u),0],lean:-.13,sq:.08,hn:[-22,3],hf:[-50,3]}),GO-LICK,1],[{tubes:0,jaw:4,eyes:'open',tl:0,lean:-.05},3,3],
      [k=>({tubes:0,eyes:k<8?'open':'happy',mouth:'smug',sac:4+Math.sin(k*.6)*3,ha:3,sq:k%8<4?.02:-.01,hn:[-24,k<8?3:34+(k%6<3?4:0)],hf:[-46,3]}),BACK-GO-3,4],[(k,u)=>({tubes:Math.min(5,Math.floor(k*.9)),jaw:11,eyes:'glare',tl:1-Math.pow(u,3),tip:0,tg:[mix(20,120,ss(u)),mix(76,44,u),10+u*14,0],lean:.04+u*.05,shake:k%2,sq:k%2*.06}),7,2],[{tubes:5,sq:.08,sac:6,mouth:'smug'},3,2],[{},4,3]],
    hurt:[[HIT,5,1],[{sq:-.08,eyes:'wide',jaw:5,sac:11,lean:-.05,shake:.5,mouth:'smug'},4,2],[{sac:4,eyes:'hurt'},1,1],[{},4,3]],
    // now every fuse is lit, and he knows exactly what that means. He waves. He goes. The sky says thank you
    escape:[[HIT,5,1],[{eyes:'open',sac:5,sq:.04},4,3],[k=>({eyes:'back',ha:5,sq:-.03,shake:.5}),8,2],[k=>({eyes:'wide',ha:3,jaw:7,hn:[-24+wob(k>>1,4),34],hf:[-48-wob(k>>1,4),34],ox:wob(k,1),shake:1,sac:8}),8,2],[{eyes:'shut',sac:15,sq:.05},3,2],[k=>({eyes:'happy',mouth:'smug',sac:2,hf:[-52+(k%6<3?-3:4),62],ha:4}),9,2],[{sq:.25,ox:-6,eyes:'happy',mouth:'smug',shake:1},3,2],
      [(k,u)=>({ox:-6-11*u,rot:180*ss(u),rise:23*Math.sin(Math.min(1,u*1.1)*1.57),eyes:'wide',hn:[-26,30],hf:[-52,34],flap:1,mouth:'smug',shake:.5}),6],[k=>({rot:180+wob(k,2),ox:-17,rise:23,eyes:'happy',mouth:'smug',jaw:6,hn:[-30,34],hf:[-54,40],flap:1.4,shake:1}),4],[(k,u)=>({rot:180+Math.sin(k*.8)*6,rise:23+121*u*u,ox:-17+4*u,eyes:'happy',mouth:'smug',jaw:9,hn:[-30,42],hf:[-56,46],flap:1.6,shake:1.4,size:1-u*.9}),11],[{gone:1,rise:150,size:.01},3]]
  },{hits:{kiku:BLOOM,fountains:GO+6},shake:{arrive:FLOP,kiku:BLOOM,fountains:HOP+5},gone:96});
  MONSTERS.fireworktoad.base=B0;

  // ---- fire: everything he makes is made of sparks
  const L=MONSTERS.fireworktoad.moves,at=(mv,k)=>L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))][0];
  // where the end of tube i is, in the picture
  const end=(q,i)=>{const[d,h,l,a]=TUBES[i],h0=h-8,A=rad(a+q.lean*40-90),x=X0+q.ox+d*(1+q.sq*.5)+h0*q.lean+Math.cos(A)*(l+9),y=BG_+1-h0*(1-q.sq)+Math.sin(A)*(l+9);const r=rad(q.rot),cx=X0+q.ox+4,cy=BG_-34,u=x-cx,v=y-cy;return[cx+u*Math.cos(r)-v*Math.sin(r),cy+u*Math.sin(r)+v*Math.cos(r)-q.rise,rad(a+q.lean*40-90)+r]};
  const FIRE={gold:['#a8481a','#ff9a30','#ffe07a','#ffffff'],red:['#7a1a3c','#ee3f58','#ff9aa0','#fff0e0'],teal:['#14546c','#26b4b4','#8ef4dc','#ffffff'],pink:['#7a2468','#f062a4','#ffb0d4','#ffffff'],green:['#1d5a40','#4cc060','#c4f486','#ffffff']};
  // a chrysanthemum: shells of light that fly out, slow down, hang, and fall as rain. Each ray keeps its tail
  function bloom(p,k,x,y,R,o={}){const{pal=['gold','red','teal'],n=26,life=26,seed=1,rain=.045}=o;if(k<0||k>life)return;
    for(let s=0;s<pal.length;s++){const c=FIRE[pal[s]],m=Math.round(n*(1-s*.26)),r1=R*(1-s*.3);for(let i=0;i<m;i++){const a=i/m*TAU_+s*.13+fxRand(i,seed+s)*.07,f=.93+fxRand(i,seed+s+7)*.12,pos=t=>{const r=r1*f*(1-Math.exp(-t*.3));return[x+Math.cos(a)*r,y+Math.sin(a)*r*.96+rain*t*t]};
      const len=k<4?4:k<14?9:7;const st=k<5?.12:k<10?.25:.5;for(let j=0;j<len/st;j++){const q=j*st*2,t=k-q*.5;if(t<0)break;const[X,Y]=pos(t);if(Y>GY+3)continue;const dead=k>life*.55&&fxRand(i*31+Math.round(t*2),seed+s)<(k-life*.55)/(life*.45);if(dead)continue;const v=q<2?(k<life*.5?3:2):q<6?2:q<11?1:0;p(X,Y,c[v]);if(q<5&&k<life*.62){p(X+1,Y,c[Math.max(1,v-1)]);p(X,Y+1,c[Math.max(1,v-1)])}}
      if(k>9&&k<life-2&&(k+i*3)%5===0){const[X,Y]=pos(k);if(Y<GY)for(const[e,g]of[[-1,0],[1,0],[0,-1],[0,1],[0,0]])p(X+e,Y+g,'#ffffff')}}}
    if(k<4){const r=[7,11,8,4][k];for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d<=r&&(d<r*.7||(i+j)%2===0))p(x+i,y+j,d<r*.55?'#ffffff':d<r*.8?'#fff2b0':'#ffc850')}}}
  // a fountain: a column of sparks that leans over at the top and comes down round itself
  function fountain(p,k,x,y,h,life,seed,pal='gold'){if(k<0||k>life+9)return;const on=Math.min(1,(k+1)/3)*(k>life-4?Math.max(0,(life-k)/4):1);
    for(let i=0;i<150;i++){const r=j=>fxRand(i,seed+j),age=(k*(.11+r(1)*.04)+r(2))%1,born=k-age/(.13);if(born<-1||born>life-3)continue;const top=h*(.62+r(3)*.42),s=(r(4)-.5)*2,up=Math.sin(Math.min(1,age*1.55)*1.57),X=x+s*(1.2+age*age*23),Y=y-top*up+Math.max(0,age-.5)*Math.max(0,age-.5)*330;if(Y>GY+3)continue;const c=FIRE[age>.62&&i%2?pal:'gold'][age<.3?3:age<.72?2:age<.92?1:0];p(X,Y,c);p(X,Y+1,c);if(age<.35)p(X+1,Y,FIRE.gold[2]);if(age>.55&&i%5===0){p(X-1,Y,FIRE.gold[1]);p(X+1,Y,FIRE.gold[1]);p(X,Y-1,'#ffffff')}}
    if(on>0)for(let j=0;j<h*.66*on;j++){const w=2.6*(1-j/(h*.66))+.6+Math.sin(j*.9+k*2)*.6;for(let i=-w;i<=w;i++)p(x+i,y-j,Math.abs(i)<w*.45?'#ffffff':Math.abs(i)<w*.8?FIRE.gold[2]:FIRE.gold[1])}
    if(on>0)for(let a=0;a<12;a++){const q=a*.52+k*.7,R=4+(a*7+k*3)%5;if(Math.sin(q)<.3)p(x+Math.cos(q)*R,y+Math.sin(q)*R*.8,FIRE.gold[2+(a&1)])}}
  const fizz=(p,k,x,y)=>{p(x,y,'#ffffff');for(let i=0;i<5;i++){const a=k*1.9+i*1.257,r=2+(k*3+i*5)%4;for(let q=1;q<r;q++)p(x+Math.cos(a)*q,y+Math.sin(a)*q,FIRE.gold[q<2?3:q<3?2:1])}};
  const smoke=(p,k,x,y,seed,n=5)=>{if(k<0||k>16)return;for(let i=0;i<n;i++){const u=k-i*1.2;if(u<0)continue;const r=2+u*.28,X=x+Math.sin(u*.4+i*2+seed)*(1+u*.35),Y=y-u*1.7-i;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(a*a+b*b<=r*r&&fxRand((a|0)*7+(b|0)*13+i,seed)>u/14)p(X+a,Y+b,a+b<-r*.4?'#e8e4f4':a+b<r*.6?'#a8a4c8':'#6c6896')}};
  const kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})()),put=(p,g,x,y,a=0)=>{const h=g.length,w=g[0].length;if(!a){g.forEach((r,j)=>r.forEach((c,i)=>{if(c)p(x-w/2+i,y-h/2+j,c)}));return}const s=Math.sin(-a),c=Math.cos(-a),R=Math.ceil(Math.hypot(w,h)/2);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const q=g[Math.round(h/2+i*s+j*c)],v=q&&q[Math.round(w/2+i*c-j*s)];if(v)p(x+i,y+j,v)}};
  const tubeAt=(p,i,x,y,a=0,top=1)=>{const g=stamp('t'+i+top,26,50,T=>tube(T,13,43,TUBES[i][2]-3,0,TUBES[i][4],top));put(p,g,x,y-18,a)};
  // a firework ball: brown paper, pasted in strips, with its fuse
  const ballAt=(p,x,y,a)=>put(p,stamp('ball',21,21,T=>{T.blob([[10,11,7,7,C.ball]],0,(x,y,t)=>Math.abs(x-10-(y-11)*.3)<.8||Math.abs(y-11+(x-10)*.3)<.8?C.ball[Math.max(0,t-1)]:null);T.map(['rrrrr','rwwwr','rrwrr','rwwwr','rrrrr'],{r:C.red[1],w:C.white[2]},8,9);T.part([[10,3,C.white[2]],[11,2,C.white[1]],[11,3,C.white[1]],[10,4,C.white[1]]],0)}),x,y,a);
  const FACE=[]; // the last firework: a toad, in lights
  {const arc=(cx,cy,rx,ry,a0,a1,n,c)=>{for(let i=0;i<n;i++){const a=rad(a0+(a1-a0)*i/(n-1));FACE.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,c])}};arc(0,6,33,19,-35,215,34,'green');arc(-13,-13,9,9,150,392,15,'green');arc(13,-13,9,9,148,390,15,'green');arc(0,4,24,9,18,162,17,'red');arc(-13,-12,2.4,2.4,0,300,6,'gold');arc(13,-12,2.4,2.4,0,300,6,'gold');arc(-22,5,2,1.6,0,288,5,'pink');arc(22,5,2,1.6,0,288,5,'pink')}
  // when the big one opens, everybody puts the lights out
  const night=(p,k,on,off,x,y,r)=>{if(k<0||k>off)return;const f=k<2?.5:k<on?1:1-(k-on)/(off-on);for(let b=0;b<GY-1;b++)for(let a=0;a<ST_W;a++){const d=r?1.25-Math.hypot(a-x,b-y)/r:1;if(d<=0)continue;const m=Math.min(1,d*3)*f,z=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(b&3)*4+(a&3)]/16;if(z<m)p(a,b,b<34?'#05061c':b<64?'#080a28':'#0d1034')}};
  BOSS_BACK.fireworktoad=function(p,mv,k){if(mv==='kiku')night(p,k-BLOOM,14,26);if(mv==='fountains')night(p,k-GO,18,27);if(mv==='escape')night(p,k-62,24,33,132,38,44);if(mv==='arrive'){bloom(p,k-9,X0+4,20,44,{pal:['gold','green','pink'],seed:3,life:24})}
    if(mv==='escape'){const u=k-64;if(u>=0&&u<30)for(let i=0;i<FACE.length;i++){const[a,b,c]=FACE[i],e=1-Math.exp(-u*.42),X=132+a*e,Y=36+b*e+Math.max(0,u-14)**2*.05,F=FIRE[c];if(u>17&&fxRand(i,u>>1)<(u-17)/13)continue;for(let q=1;q<5;q++){const e2=1-Math.exp(-Math.max(0,u-q*.8)*.42);p(132+a*e2,36+b*e2+Math.max(0,u-14-q)**2*.05,F[u>12?0:1])}for(const[g,h]of[[0,0],[1,0],[0,1],[1,1]])p(X+g,Y+h,F[u%4===i%4?3:g+h?1:2])}}};
  BOSS_FX.fireworktoad=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=at(mv,k);
    if(mv==='arrive'){if(k<9){const y=GY-8-k*9;for(let q=0;q<40;q++){const w=q<5?1.4:q<16?1:.4;for(let e=-w;e<=w;e++)if(y+q<GY)p(X0+4+Math.sin((k-q*.08)*1.1)*2+e,y+q,q<5?'#ffffff':q<14?FIRE.gold[2]:(q+k)%3?FIRE.gold[1]:FIRE.gold[0])};for(const s of[-1,1])puff(p,k,X0+4+s*6,GY,6,BC.snow,s+2)}
      if(k>=FALL&&k<FLOP){const y=BG_-40-P.rise;for(let i=0;i<9;i++)for(let q=0;q<16;q++)p(X0-38+i*10,y-34-q-fxRand(i,k)*12,q<6?'#ffffff':'#8fa4e8')}
      ring(p,k-FLOP,X0,GY+2,30,104,BC.snow,.2,11);for(const s of[-1,1]){puff(p,k-FLOP,X0+s*44,GY,14,BC.snow,s+3);puff(p,k-FLOP-1,X0+s*60,GY,9,BC.snow,s+8)}bits(p,k-FLOP,X0,GY-6,40,BC.snow,{sp:5.4,up:3,seed:4,life:15});
      LAND.forEach((t,i)=>{const u=t-k,j=4-i;if(u>0&&u<8){const[x,y]=end({...B0,tubes:5},i);tubeAt(p,i,x-(TUBES[i][3]*.2),y+16-u*u*1.5-u*4,rad(TUBES[i][3]+u*16*(i%2?1:-1)))}const q=end(B0,i);star(p,k-t,q[0],q[1]+20,i===4?11:7,BC.gold);if(i===4)smoke(p,k-t-1,q[0],q[1]+16,3,3)})}
    if(mv==='idle'){const q=k%80,[x,y]=end(B0,1);if(q>=8&&q<30){const u=(q-8)/22,X=mix(118,x,u)+Math.sin(u*9)*7*(1-u),Y=mix(-3,y,u*u*.4+u*.6);fizz(p,q>>1,X,Y);for(let i=1;i<5;i++)p(X-i*1.2,Y-i*2,FIRE.gold[i%2?1:0])}if(q>=30&&q<44)fizz(p,q,x+(q>>2)%2,y+1);smoke(p,q-44,x,y,4,4);if(q>55&&q<67&&q%4<2)glint(p,(q-55)%6,X0-52,GY-58,3)}
    if(mv==='kiku'){const hx=X0-52,hy=GY-46;if(k<TOSS+1&&k>1)ballAt(p,hx-1,hy-6+k*.4,0);else if(k>TOSS&&k<GULP){const u=(k-TOSS)/(GULP-TOSS);ballAt(p,mix(hx,X0-38,u),mix(hy-8,GY-46,u*u)-Math.sin(u*3.14)*34,u*7)}
      star(p,k-GULP,X0-42,GY-44,8,BC.gold);if(k>GULP+4&&k<COUGH)for(let i=0;i<10;i++){const u=(k*.13+i*.1)%1,a=i*2.3;p(X0-24+Math.cos(a)*(30+u*16),GY-24+Math.sin(a)*(22+u*12),FIRE.gold[u<.5?2:1])}
      if(k>GULP+8&&k<COUGH)for(const s of[-1,1])smoke(p,(k+s*4)%12,X0-20+s*20,GY-64,s+3,2);
      star(p,k-COUGH,X0-58,GY-44,17,BC.gold);ring(p,k-COUGH,X0-58,GY-44,6,26,FIRE.gold,.9,7);for(let i=0;i<3;i++)smoke(p,k-COUGH-i,X0-54-i*4,GY-44+i*3,i+2,4);puff(p,k-COUGH,X0+38,GY,10,BC.snow,3);
      const cx=54,cy=36;if(k>=COUGH&&k<BLOOM){const pos=u=>[mix(X0-60,cx,u),mix(GY-46,cy,u)-Math.sin(u*3.14)*15],u=(k-COUGH+.6)/(BLOOM-COUGH);for(let q=22;q>=0;q--){const v=u-q*.022;if(v<0)continue;const[x,y]=pos(v),w=q<4?2:q<12?1:0;for(let e=-w;e<=w;e++)p(x+Math.sin(q+k*2)*q*.12,y+e+Math.cos(q*1.7+k)*q*.1,q<3?'#ffffff':q<8?FIRE.gold[2]:q%2?FIRE.gold[1]:FIRE.gold[0])}const[x,y]=pos(u);ballAt(p,x,y,k*.9);fizz(p,k,x+4,y-6)}
      bloom(p,k-BLOOM,cx,cy,62,{pal:['gold','red','teal'],n:34,seed:5,life:28,rain:.055});const h=k-BLOOM;star(p,h-1,HX+6,GY-34,15,FIRE.gold);if(h>=0&&h<24)for(let i=0;i<22;i++){const u=(h-fxRand(i,2)*12)/9;if(u>0&&u<1){const X=8+fxRand(i,3)*78,Y=GY-54+u*56;p(X,Y,FIRE[['gold','red','teal'][i%3]][3]);p(X,Y-1,FIRE[['gold','red','teal'][i%3]][2]);p(X,Y-3,FIRE[['gold','red','teal'][i%3]][1])}else if(u>=1&&u<1.5)bits(p,(u-1)*8,8+fxRand(i,3)*78,GY,4,FIRE.gold,{sp:1.6,up:1.4,seed:i,life:5})}
      for(const[t,x]of[[2,22],[5,60],[8,40]])star(p,h-t,x,GY-14-t*3,8,FIRE[t===5?'teal':'red'])}
    if(mv==='fountains'){puff(p,k-HOP,X0-20,GY,9);puff(p,k-HOP,X0+30,GY,9,BC.snow,3);ring(p,k-HOP-5,X0,GY+2,30,84,BC.snow,.2,9);for(const s of[-1,1])puff(p,k-HOP-5,X0+s*42,GY,12,BC.snow,s+5);
      const land=i=>17+i*1.4,lit=i=>LICK+2+i*1.1,go=i=>GO+i*1.5,off=i=>BACK+5.5-i*1.1; // near ones first
      for(let i=4;i>=0;i--){const x1=ROW[i],id=[2,1,3,0,4][i],o=end({...B0,rise:12,lean:-.2},id),l=land(i);let x=x1,y=GY+2,a=0;if(k<HOP)continue;if(k<l){const u=(k-HOP)/(l-HOP);x=mix(o[0],x1,u);y=mix(o[1]+24,GY+2,u*u)-Math.sin(u*3.14)*(18+i*5);a=-u*TAU_*(1+(i&1))}else if(k>=off(i)){const u=(k-off(i))/3.4;if(u>=1)continue;const e=end(B0,id);x=mix(x1,e[0],u);y=mix(GY+2,e[1]+24,u)-Math.sin(u*3.14)*14;a=u*TAU_}else if(k<l+3)a=[.2,-.13,.06][Math.floor(k-l)]||0;
        tubeAt(p,id,x,y,a,k<go(i)?1:0);puff(p,Math.floor(k-l),x1,GY,6,BC.snow,i);const h=TUBES[id][2]+7;if(k>=lit(i)&&k<go(i))fizz(p,k+i,x1+(id%2?4:-4),GY-h-3);fountain(p,Math.floor(k-go(i)),x1,GY-h+3,60-i*3,19,i*11+3,['gold','teal','pink','green','red'][i]);star(p,Math.floor(k-go(i)),x1,GY-h,9,FIRE.gold);if(k<off(i))smoke(p,Math.floor(k-go(i)-22),x1,GY-h,i,3)}
      if(k>=LICK-6&&k<GO&&P.tl>.3)fizz(p,k,P.tg[0]-3,P.tg[1]-3);
      star(p,k-GO-6,HX+8,GY-36,16,FIRE.gold);star(p,k-GO-10,HX-2,GY-24,11,FIRE.red);bits(p,k-GO-6,HX+6,GY-30,30,FIRE.gold,{sp:4.4,up:2.6,seed:6,life:15})}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){star(p,k,X0-30,GY-44,12,BC.gold);bits(p,k,X0-20,GY-40,20,[...FIRE.gold.slice(0,3),'#ff9aa0'],{sp:3.6,seed:2,life:13});const[x,y]=end(P,2);bloom(p,k-3,x+2,Math.max(12,y-8),15,{pal:['pink','gold'],n:12,life:12,seed:4,rain:.09});
      if(mv==='stun'&&k>5&&k<24)for(let i=0;i<4;i++){const a=k*.33+i*1.571;fizz(p,k+i,X0-24+Math.cos(a)*25,GY-78+Math.sin(a)*5)}}
    if(mv==='escape'){const up=46;if(k>=7&&k<up+16)for(let i=0;i<5;i++){if(k<7+i*1.2)continue;const[x,y,a]=end(P,i);if(k<up+6)fizz(p,k+i*2,x,y);else if(P.rise<140||k<up+18){const l=12+Math.min(26,(k-up-6)*4)+fxRand(i,k)*8,w0=3.4;for(let q=0;q<l;q+=.8){const w=w0*(1-q/l)+.5+Math.sin(q+k*2+i)*.5;for(let d=-w;d<=w;d+=.8)if(q<l*.6||fxRand(Math.round(q*3+d),k+i)>.4)p(x+Math.cos(a)*q-Math.sin(a)*d,y+Math.sin(a)*q+Math.cos(a)*d,Math.abs(d)<w*.4&&q<l*.6?'#ffffff':q<l*.55?FIRE.gold[2]:FIRE.gold[1])}}}
      if(k>=up+6&&k<up+22){const u=k-up-6;for(let i=0;i<4;i++)puff(p,(u+i*2)%9,X0-30+i*20+fxRand(i,u)*8,GY,11,BC.snow,i+u);for(let i=0;i<3;i++)smoke(p,u-i*2,X0-20+i*20,GY-4,i+2,5)}ring(p,k-up-6,X0,GY+2,14,96,BC.snow,.2,11);
      const v=k-64;if(v>=0&&v<3)star(p,v,132,36,14,BC.gold);if(v>16&&v<34)for(let i=0;i<16;i++){const u=v-16-fxRand(i,1)*6;if(u>0&&(u|0)%3)p(98+fxRand(i,2)*68,40+fxRand(i,3)*24+u*1.7,FIRE[['green','gold','pink'][i%3]][u<8?2:1])}}
  };
}
