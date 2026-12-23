'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The one nobody scooped: he has been in the goldfish pool of every winter festival since there were festivals. Ten thousand
// paper scoops have tried. He wears the best of them. He would never say so, but he has begun to wonder what a home is like.
{
  const C={red:['#74102e','#cc2a34','#f65c3c','#ffaa70'],wen:['#8c1e1c','#e24a1e','#ff8a34','#ffd07c'],white:['#c0b4e0','#e8e2f8','#fffaf6','#ffffff'],gold:['#8a4a14','#dc8a20','#ffc83e','#fff2a6'],lip:['#8a1c3c','#e0506a','#ff94a0','#ffd2d0'],
    fin:[['#7a1434','#a61e38','#d03a3e'],['#a8283e','#dc4440','#f86c4c'],['#c8485a','#f2705a','#ff9a74'],['#d8809c','#ffa494','#ffc8ac'],['#c8a4d4','#f4d0dc','#fff0ea']],
    water:['#1c4a9c','#3a8ede','#8adcf8','#f4ffff'],ink:'#160e26',paper:['#b4b0d4','#e4e2f4','#ffffff'],rim:[['#a82a5c','#ff6a94','#ffb4c8'],['#1f5ea8','#4aa4f0','#a8dcff'],['#1f7a4c','#46c878','#aef4bc'],['#a86a10','#ffc030','#fff0a0'],['#6a3aa8','#a878f0','#dcc4ff']]};
  const X0=126,Y0=55,mix=(a,b,u)=>a+(b-a)*u,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=u=>{u=cl(u);return u*u*(3-2*u)};
  // a fin is one sheet of silk on many thin rays: it starts along a line a-b, fans out, hangs, and a wave runs down it
  const OWN=new Uint8Array(200*112);
  function veil(S,o){
    const{a,b,ang,spread,len,bend=0,drop=0,wave=16,ph=0,rays=9,tone=0,tune=3}=o,on=[],w=Math.hypot(b[0]-a[0],b[1]-a[1]),NU=Math.ceil(Math.abs(rad(spread))*len*1.22+w*1.3)+4;
    for(let i=0;i<=NU;i++){const u=i/NU,L=len*(o.shape?o.shape(u):1)*(.9+.1*Math.abs(Math.sin(Math.PI*rays*u))),m=Math.ceil(L*1.25);let x=mix(a[0],b[0],u),y=mix(a[1],b[1],u);const t0=ang+(u-.5)*spread,r=(u*rays)%1;
      for(let j=0;j<=m;j++){const v=j/m,s=Math.sin(ph-v*4.2+u*tune);let g=t0+bend*v+wave*s*v;if(drop){const d=((90-g+540)%360)-180;g+=d*Math.min(1,drop*v*v)}const X=Math.round(x),Y=Math.round(y);
        if(X>0&&Y>0&&X<199&&Y<111){const c=Math.cos(ph-v*4.2+u*tune),st=C.fin[Math.min(4,Math.floor(v*4.3+(v>.965?1:0)+((X+Y)&1?.22:-.22)))]||C.fin[0];const l=c*.62+(r<.2?-.75:r<.42?.35:0)+tone+(u<.12?.3:0),k=Y*200+X;if(!OWN[k]){OWN[k]=1;on.push(k)}S.g[Y][X]=st[l>.34?2:l>-.42?1:0]}
        x+=Math.cos(rad(g))*L/m;y+=Math.sin(rad(g))*L/m}}
    const e=[];for(const k of on)for(const d of[1,-1,200,-200])if(!OWN[k+d])e.push(k+d);for(const k of e){const y=k/200|0,x=k%200,q=S.g[y]&&S.g[y][x];if(q&&!OWN[k]){S.g[y][x]=pxEdge(q);OWN[k]=2;on.push(k)}}for(const k of on)OWN[k]=0}
  // a paper scoop: a ring on a handle. torn 0 whole, 1 a hole, 2 only rags
  function poi(put,x,y,r,a,rim,torn,flat=1,hl=1){const A=rad(a),ux=Math.cos(A),uy=Math.sin(A),R=C.rim[rim];
    for(let q=r;q<r+r*1.7*hl;q+=.5)for(let d=-(r>8?1.6:.8);d<=(r>8?1.6:.8);d+=.6)put(x+ux*q-uy*d,y+(uy*q+ux*d)*flat,R[d<-.4?2:d<.5?1:0]);
    for(let j=-r-1;j<=r+1;j+=.7)for(let i=-r-1;i<=r+1;i+=.7){const d=Math.hypot(i,j);if(d>r+.4)continue;const X=x+i,Y=y+j*flat;if(d>r-(r>8?2.4:1.6)){put(X,Y,R[i+j<-r*.5?2:i+j<r*.7?1:0]);continue}
      if(torn){const g=Math.atan2(j-r*.1,i+r*.1),e=r*(torn>1?.74:.56)*(1+.26*Math.sin(g*5+rim*2)+.16*Math.sin(g*11+rim));if(Math.hypot(i+r*.1,j-r*.1)<e)continue}
      put(X,Y,C.paper[i+j<-r*.1?2:i+j<r*.8?((Math.round(X)+Math.round(Y))%5===0?2:1):0])}}
  const EYE={
    calm:['...kkkkkk...','.kkoooooookk','koLLLLLLLLok','kLLLLLLLLLLk','kkkkkkkkkkkk','kwkkkkkyyywk','kwkkkkkyyywk','.wwkkkyyyww.','..wwwwwwww..','...kkkkkk...'],
    open:['...kkkkkk...','..kwwwwwwk..','.kwyyyyyywk.','kwykkkkyyywk','kwkwwkkkyywk','kwkwkkkkyywk','kwkkkkkkyywk','.kwykkkyywk.','..kwwwwwwk..','...kkkkkk...'],
    wide:['...kkkkkk...','..kwwwwwwk..','.kwwwwwwwwk.','kwwwyyywwwwk','kwwykkkywwwk','kwwykkkywwwk','kwwwyyywwwwk','.kwwwwwwwwk.','..kwwwwwwk..','...kkkkkk...'],
    down:['...kkkkkk...','..kLLLLLLk..','.kLLLLLLLLk.','kkkkkkkkkkkk','kwyyyyyyyywk','kwykkkkyyywk','kwkkkkkkyywk','.kwkwkkkywk.','..kwwwwwwk..','...kkkkkk...'],
    shut:['............','............','............','k..........k','kk........kk','.kkk....kkk.','...kkkkkk...','..k..k..k...','............','............'],
    happy:['............','............','...kkkkkk...','.kkkk..kkkk.','kkk......kkk','k..........k','............','............','............','............'],
    hurt:['............','.kk......kk.','..kkk..kkk..','....kkkk....','.....kk.....','....kkkk....','..kkk..kkk..','.kk......kk.','............','............'],
    glare:['............','kkkk........','kkkkkkkk....','kwkkkkkkkkkk','kwkwwkkkyykk','kwkwkkkkyywk','kwkkkkkkyywk','.kwykkkyywk.','..kwwwwwwk..','...kkkkkk...']};
  const EK={k:C.ink,w:'#ffffff',y:C.gold[2],o:C.wen[3],L:C.wen[2]};
  const FAR=e=>e.map(r=>r.slice(1,3)+r.slice(4,6)+r.slice(7,11)); // the far eye is the same eye, seen from the side
  const turn=(S,B,a,px,py,dx,dy,sx=1,sc=1,R=0,sep=0)=>{const r=-rad(a),c=Math.cos(r),s=Math.sin(r),o=[],xa=R?Math.max(1,Math.floor(px+dx-R)):1,xb=R?Math.min(199,px+dx+R):199,ya=R?Math.max(1,Math.floor(py+dy-R)):1,yb=R?Math.min(111,py+dy+R):111;for(let y=ya;y<yb;y++)for(let x=xa;x<xb;x++){const u=(x-dx-px)/sx/sc,v=(y-dy-py)/sc,X=Math.round(px+u*c-v*s),Y=Math.round(py+u*s+v*c),q=B.g[Y]&&B.g[Y][X];if(q)o.push([x,y,q])}S.part(o,sep)};
  const CROWN={};
  function crownOn(H,px,py,n){[[-11,0,-24,0,2],[11,0,26,1,1],[0,-3,2,3,2]].forEach(([a,b,g,c,t],i)=>{if(i>=n)return;const U=bossSheet(),q=(x,y,c)=>{const a=Math.round(x),b=Math.round(y);if(a>0&&b>0&&a<199&&b<111)U.g[b][a]=c};poi(q,px+a+g*.1,py+b-10-(i===2?1:0),i===2?7.4:6.4,90+g,c,t,1,.9);H.part(U.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c]]:[])),1)});
    const o=[];for(let i=-15;i<=15;i+=.5)for(let q=-2.6;q<=2.6;q+=.5){const z=Math.floor((i+q*1.3+40)/3.2)%2;o.push([px+i,py+3+i*i*.022+q,C.gold[q<-1.2?(z?3:2):q<1?(z?2:1):(z?1:0)]])}H.part(o,1);H.blob([[px-3,py+3,3,3,C.water]],1)}
  function king(p){
    const{ox,oy,rot,puff,ph,tail,tb,tl,ts,fin,pec,eyes,mouth,crown,cx:cdx,cy:cdy,ca,blow,gone,wx,fold,sc}=p,S=bossSheet();if(gone)return S.done();
    const B=bossSheet(),X=X0,Y=Y0,R=27+puff,k=1-fold*.62;
    // tail: four lobes, the far pair first
    const tr=[[X+R*1.02,Y-10],[X+R*1.14,Y-3],[X+R*1.12,Y+5],[X+R*.94,Y+12]];
    const lobe=(i,ang,len,spread,tone,tune)=>veil(B,{a:tr[Math.max(0,i-1)],b:tr[Math.min(3,i+1)],ang:ang+tail,spread:spread*ts*k,len:len*tl*(1-fold*.3),bend:tb,drop:.42*(1-Math.abs(rot%360)/180>0?1:0)*(1-fold*.4),wave:15*(1-fold*.7),ph:ph*TAU_+i*1.5,rays:7,tone,tune,shape:u=>.72+.28*Math.sin(Math.PI*cl(u*1.05))});
    lobe(1,-34,40,56,-.3,2.4);lobe(3,68,40,58,-.3,2.6);
    // far breast fin and the belly fins
    veil(B,{a:[X-10,Y+R*.7],b:[X+4,Y+R*.82],ang:104-pec*.7,spread:46*k,len:19,wave:14,ph:ph*TAU_*1+2,rays:5,tone:-.35,drop:.2});
    // back fin: a sail
    veil(B,{a:[X+3,Y-R*.86],b:[X+R*.98,Y-R*.42],ang:-58+fin,spread:58*k,len:25*(1-fold*.4),bend:34,wave:11,ph:ph*TAU_+1,rays:8,tone:.1,tune:2.2,shape:u=>1.08-.42*u});
    lobe(1,-6,43,52,.05,2.8);lobe(2,38,45,56,.12,2.2);
    // the body: a ball of red gold, white underneath, with one white saddle
    const body=[[X+5,Y,R*1.03,R*.95,C.red],[X+R*.86,Y-1,R*.5,R*.5,C.red],[X-R*.45,Y+1,R*.7,R*.78,C.red,1]];
    B.blob(body,1,(x,y,t,nx,ny)=>{const u=x-X,v=y-Y,n=Math.sin(u*.31+1)*2.2+Math.sin(v*.37+u*.12)*2,pat=v>R*.42+n||Math.hypot((u-R*.42)/12,(v+R*.72)/12)<1+n*.06||Math.hypot((u-R*.86)/8,(v+R*.2)/7)<1+n*.09,r=pat?C.white:C.red;
      const q=u+90,col=Math.floor(q/4.8),b=((v+90+(col&1)*3.3)%6.6)-3.3,a=q-col*4.8,e=4.6-b*b*.3;if(u>-R*.2&&t>0){if(Math.abs(a-e)<.62)return r[Math.max(0,t-1)];if(a<e&&a>e-1.7&&Math.abs(b)<1.7&&t>1)return pat?r[3]:t>2?C.gold[3]:C.red[3]}return r[t]});
    // the hood that very grand goldfish have: bumps like a raspberry, over the brow and the cheeks
    const W=C.wen,bump=[[-24,-15,8,7],[-15,-20,9,7.5],[-5,-21,8.5,7.5],[3,-16,7.5,7],[-31,-8,5.5,6],[3,-8,6,6.5],[-1,9,6,6],[-7,15,7,5.5],[-17,17,7,5],[-27,12,6,6]].map(([a,b,c,d],i)=>[X+a*(1+puff*.022),Y+b*(1+puff*.022)+Math.sin(ph*TAU_+i)*.3,c+puff*.1,d+puff*.1,W,3+(i%3)*.7]);
    B.blob(bump,1);B.blob([[X-15,Y-2,16+puff*.4,14.5+puff*.45,W,8],[X-25,Y+2,10+puff*.2,10.5+puff*.4,W,8]],0,(x,y,t)=>t===2&&fxRand(Math.round(x)*5+Math.round(y),3)>.95?W[3]:null);
    B.part([[-5,-23],[-15,-22],[4,-17],[-25,-17],[4,-8],[0,9],[-7,15],[-18,17],[-28,12]].flatMap(([a,b])=>[[X+a-2,Y+b-2,W[3]],[X+a-1,Y+b-2,'#fff0c4'],[X+a-2,Y+b-1,W[3]]]),0);
    // gill plate: a line of gold
    {const o=[];for(let a=-62;a<=66;a+=3)o.push([X-7+Math.cos(rad(a))*(17+puff*.3),Y+1+Math.sin(rad(a))*(17+puff*.3),C.gold[a<-20?3:a<30?2:1]]);B.part(o,0)}
    // face
    const E=EYE[eyes],ex=Math.round(X-16-puff*.2),ey=Math.round(Y-9);if(!/shut|happy|hurt/.test(eyes))B.blob([[ex+6,ey+5,7.4,6.6,C.gold,9]],1);B.map(E,EK,ex,ey);
    {const F=FAR(E),fx=Math.round(X-34-puff*.3);if(!/shut|happy|hurt/.test(eyes))B.blob([[fx+4,ey+5,5,6,C.gold,9]],1);B.map(F,EK,fx,ey)}
    // royal brows, thin and high
    const br=eyes==='glare'?2:eyes==='wide'?-3:eyes==='hurt'?-1:0;B.limb([ex+1,ey-3+br],[ex+10,ey-4-(eyes==='glare'?1:0)],1.8,1.3,[C.red[0],C.red[0],C.red[0],C.red[1]],0);B.limb([X-34,ey-3-(eyes==='glare'?1:0)],[X-28,ey-3+br],1.6,1.6,[C.red[0],C.red[0],C.red[0],C.red[1]],0);
    // cheeks and lips
    B.part([[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[1,2],[2,2]].map(([a,b])=>[X-5+a,Y+5+b,'#ff9a90']),0);
    const mx=X-27-blow*3-puff*.2,my=Y+7;if(mouth==='o'){const r=3.4+blow*1.6;B.blob([[mx,my,r+.6,r,C.lip,14]],1);B.blob([[mx-.8,my,Math.max(1.2,r*.5),Math.max(1.3,r*.52),[C.ink,C.ink,'#4a0e28','#4a0e28']]],0)}
    else if(mouth==='smile')B.part([[-5,-1],[-4,0],[-3,1],[-2,1],[-1,1],[0,1],[1,1],[2,0],[3,-1]].map(([a,b])=>[mx+a,my+b,C.ink]),0);
    else if(mouth==='wail'){B.blob([[mx,my+1,5,5,C.lip,14]],1);B.blob([[mx-.4,my+1.6,3.4,3.4,[C.ink,'#4a0e28','#4a0e28','#4a0e28']]],0)}
    else{B.blob([[mx,my-1,4.4,2.2,C.lip,14],[mx+.4,my+1.8,3.6,2,C.lip,14]],1);B.part([[-3,0],[-2,0],[-1,1],[0,1],[1,0],[2,0],[3,1]].map(([a,b])=>[mx+a,my+b,C.lip[0]]),0)}
    // near breast fin, like a sleeve
    veil(B,{a:[X-2,Y+9],b:[X+8,Y+15],ang:56+pec,spread:66*k,len:25,wave:16,ph:ph*TAU_*2+.6,rays:6,tone:.2,drop:.25,tune:2,shape:u=>.8+.2*Math.sin(Math.PI*u)});
    // the crown: scoops with their paper gone, stuck in a gold rope
    if(crown){const px=X-13,py=Math.round(Y-R*.9+1);let H=CROWN[crown];if(!H){H=CROWN[crown]=bossSheet();crownOn(H,100,60,crown)}turn(B,H,ca,100,66,px-100+cdx,py-60+cdy,1,1,34,1)}
    turn(S,B,rot,X,Y,ox,oy,wx,sc);
    return clipGround(S).done();
  }
  const K0={ox:0,oy:0,rot:0,puff:0,ph:0,tail:0,tb:0,tl:1,ts:1,fin:0,pec:0,eyes:'calm',mouth:'pout',crown:3,cx:0,cy:0,ca:0,blow:0,gone:0,wx:1,fold:0,sc:1,dx:0,y:0,size:.8};
  const HIT={ox:9,oy:7,rot:24,eyes:'hurt',mouth:'wail',fold:.75,tb:44,fin:26,pec:-50,ca:22,cx:5,cy:-6,ph:.5};
  const RIP=22,CAP=43,TEAR=40,SLAP=23,WASH=31,OFF=29,IN=37,POP=50,TINY=44;
  const DIVE={rot:-62,oy:7,tl:.88,ox:5,tb:-34,ts:.8,tail:-8,fin:-26,pec:46,eyes:'glare',mouth:'pout'};
  MONSTERS.goldfishking=boss4(king,K0,{
    // one more scoop comes up with him on it. It tears. It always tears. He keeps the best ones
    arrive:[[{gone:1,crown:2,oy:74,fold:1,size:.01},3],[(k,u)=>({crown:2,fold:1,ts:.6,oy:74*Math.pow(1-u,2)+4,rot:9,tb:50,eyes:'shut',ph:.02*k,size:.5}),12],[k=>({crown:2,fold:1,ts:.6,oy:4+k*.7,rot:9+wob(k,1),tb:54,eyes:k<3?'shut':'down',ph:.3+.02*k}),RIP-15],[k=>({crown:2,fold:.8,oy:11-k,rot:4,tb:30,eyes:'down',mouth:'pout',ph:.45+k*.02}),4,2],
      [(k,u)=>({crown:2,fold:0,ts:1.18,tl:1.05,oy:-3,rot:-5,puff:3,fin:-12,pec:-34,eyes:'shut',ph:.6+k*.045}),9,5],[k=>({crown:2,ts:1.05,eyes:'open',ph:1+k*.03,oy:-1}),CAP-35,4],[{crown:3,oy:5,puff:-1,eyes:'shut',cy:2,ph:1.3},3,1],[k=>({crown:3,ph:1.4+k*.04,eyes:'calm',cy:0}),5,3],[{ph:2},6,5]],
    // somebody tries from below, with a new scoop. He gives it a moment, for politeness
    idle:[[(k,u)=>{const q=k%80,up=q>=26&&q<TEAR,lift=up?ss((q-26)/8)*4:q>=TEAR?4*(1-ss((q-TEAR)/6)):0,b=Math.sin(u*TAU_*2);return{ph:u*2,oy:b*1.8-lift,rot:Math.sin(u*TAU_)*2-(up?2:0),eyes:up?'down':q>=TEAR&&q<TEAR+16?'shut':q===12||q===13||q===70?'shut':'calm',mouth:q>=TEAR+4&&q<TEAR+22?'o':'pout',puff:q>=TEAR&&q<TEAR+8?1.5:b*.4,pec:Math.sin(u*TAU_*2+1)*12,fin:b*4,cy:up&&q<30?1:0,ca:b*1.5}},80,2]],
    // over he goes, tail and all
    wave:[[{rot:22,oy:-3,ox:-4,tb:26,eyes:'glare',pec:-30,ph:.2,puff:2},6,4,'back'],[k=>({...DIVE,oy:7+wob(k,.6),ph:.3+k*.02,rot:-62-k*.6}),SLAP-10,4],[(k,u)=>({...DIVE,rot:-68-132*Math.pow(u,1.3),ox:5-9*u,oy:7+4*u,ts:1.15,tl:1.12,tb:-34+70*u,ph:.6+k*.06,eyes:'glare'}),4],[k=>({rot:-202-k*.8,ox:-4,oy:11-k*.4,ts:1.3,tl:1.12,tb:36-k*4,ph:.9+k*.03,fin:14,eyes:'shut',mouth:'wail'}),8,1],
      [(k,u)=>({rot:-206-154*ss(u),ox:-4*(1-u),oy:8*(1-u)-Math.sin(u*3.14)*5,tb:20*(1-u),ph:1.1+k*.06,ts:1.1,eyes:u<.6?'shut':'open'}),12],[k=>({rot:-360,ph:1.8+k*.02,eyes:'happy',mouth:'smile',puff:2,pec:-30}),10,4],[{rot:-360,ph:2},7,6]],
    // the bubble: in, in, in, and out
    bubble:[[(k,u)=>({puff:11*ss(u),mouth:'o',blow:.2,eyes:'wide',ox:-3*u,oy:9*u,rot:4*u,pec:-46*u,fin:8*u,ph:k*.03,tl:1-.06*u,cy:-u}),12,2],[k=>({puff:11+wob(k,.5),mouth:'pout',eyes:'shut',ox:-3,oy:9,rot:5,pec:-46,fin:8,ph:.4,tl:.94,cy:-1}),4],[(k,u)=>({puff:11-15*u,mouth:'o',blow:1-(k%2)*.12,eyes:u<.5?'shut':'open',ox:-3,oy:9-8*u,rot:5-10*u,pec:-46+70*u,tb:-14*u,ph:.4+k*.04}),OFF-16,1],[k=>({puff:-3,mouth:'o',blow:.3,eyes:'open',ox:-3,rot:-4,ph:.9+k*.03,pec:20}),IN-OFF,3],
      [k=>({mouth:'smile',eyes:'open',ph:1.15+k*.03,rot:3,oy:Math.sin(k*.6)*2,pec:Math.sin(k*.6)*16}),POP-IN-4,4],[{mouth:'smile',eyes:'happy',pec:-78,rot:9,ph:1.6,puff:2,oy:-3},4,2],[{mouth:'smile',eyes:'happy',pec:44,rot:-9,ph:1.7,oy:3,tb:-18},3,1],[k=>({mouth:'smile',eyes:'happy',ph:1.75+k*.02,oy:Math.sin(k*.9)*2}),9,3],[{ph:2},7,5]],
    hurt:[[HIT,5,1],[{ox:4,oy:3,rot:-9,eyes:'wide',mouth:'wail',tb:-26,fold:.2,ca:-10,cy:2,ph:.7},4,3],[{ph:1,eyes:'shut'},1,1],[{ph:1},4,3]],
    // without a crown he is quite a small fish. And this scoop does not tear
    escape:[[HIT,5,1],[{ox:3,oy:1,rot:-7,eyes:'wide',mouth:'o',ca:-16,cx:-6,cy:-4,ph:.7},4,3],[(k,u)=>({rot:-3,eyes:'down',mouth:'o',cx:-6-26*u,cy:-4-Math.sin(u*3.14)*9+53*u*u,ca:-16-164*u,ph:.8+k*.03}),9],[k=>({crown:0,rot:-9,oy:3,eyes:'down',mouth:'pout',ph:1.1+k*.03}),9,3],[k=>({crown:0,eyes:'open',mouth:'pout',ph:1.4+k*.03}),4,2],[k=>({crown:0,eyes:'happy',mouth:'smile',ph:1.5+k*.03,puff:k%4<2?2:0,oy:-2}),6,2],[(k,u)=>({crown:0,eyes:'happy',mouth:'smile',ph:1.7+k*.06,rot:-14*k,sc:1-.8*ss(u),oy:-2,size:.8-.6*u}),TINY-37],[{gone:1,crown:0,sc:.2,size:.01},38]]
  },{hits:{wave:WASH,bubble:POP},shake:{wave:SLAP,arrive:RIP},gone:84});
  MONSTERS.goldfishking.base=K0;

  // ---- water, paper and little fish
  const W=C.water,L=MONSTERS.goldfishking.moves,at=(mv,k)=>L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))][0];
  const FISH=[['......ro....','...rrooo..wp','..roOoooorw.','.rkooooorrp.','rooOoooorwr.','.woooowr..wp','..wwwrr.....','....rp......'],['......ro....','...rrooo.wp.','..roOoooorw.','.rkooooorrp.','rooOoooorw..','.woooowr.wp.','..wwwrr..p..','....p.......']],FK={r:C.red[1],o:C.red[2],O:C.red[3],w:'#ffffff',p:'#ffc0b4',k:C.ink};
  const fish=(p,x,y,k,face=-1,a=0)=>{const f=FISH[(k>>1)&1],X=Math.round(x),Y=Math.round(y),c=Math.cos(a),s=Math.sin(a),D=[];f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.'){const u=(i-5.5)*-face,v=j-3.5;D.push([Math.round(X+u*c-v*s),Math.round(Y+u*s+v*c),FK[q]])}}));for(const[a,b]of D)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])p(a+i,b+j,'#5a1024');for(const[a,b,q]of D){p(a,b,q);if(a%1===0&&(c*c<.9))p(a+1,b,q)}for(const[a,b,q]of D)p(a,b,q)};
  const drops=(p,k,x,y,n,o={})=>{const{sp=3,up=3,life=15,seed=1,dir=0}=o;if(k<0||k>life)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*TAU_,v=sp*(.3+fxRand(i,seed+1)),e=life*(.6+fxRand(i,seed+2)*.4);if(k>e)continue;const X=x+Math.cos(a)*v*k*.8+dir*k,Y=y+Math.sin(a)*v*k*.35-up*(.4+fxRand(i,seed+3)*.8)*k+k*k*.24;if(Y>GY+3)continue;const c=k<e*.4?W[3]:k<e*.75?W[2]:W[1];p(X,Y,c);p(X,Y+1,W[1]);if(i%3===0&&k<e*.6){p(X+1,Y,W[2]);p(X+1,Y+1,W[1]);p(X,Y-1,'#ffffff')}}};
  // a pool that opens in the snow
  const pool=(p,k,x,rx,on,life)=>{if(k<0||k>life)return;const u=Math.min(1,k/on)*(k>life-8?(life-k)/8:1),r=rx*ss(u);if(r<2)return;for(let j=-6;j<=6;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i/r,j/(6*r/rx));if(d>1)continue;const w=Math.sin(d*14-k*.8);p(x+i,GY+5+j,d>.9?'#ffffff':d>.8?W[2]:w>.72?W[2]:w>-.1?W[1]:W[0])}};
  const scrap=(p,k,x,y,n,seed)=>{if(k<0||k>26)return;for(let i=0;i<n;i++){const r=j=>fxRand(i,seed+j),X=x+(r(1)-.5)*26+(r(2)-.5)*k*2.2+Math.sin(k*.5+i*2)*3,Y=y+(r(3)-.5)*6-Math.min(k,4)*r(4)*3+Math.max(0,k-3)*(1+r(5)*.8);if(Y>GY+4)continue;const f=(k+i*3>>1)%4,c=C.paper;[[0,0],[1,0],[0,1],[1,1],[2,0],[-1,1]].slice(0,f===0?6:f===2?4:2).forEach(([a,b])=>p(X+a,Y+b,c[(a+b+f)%2?2:1]))}};
  // the wave: it leans over at the top and has fingers of foam
  const CREST=smooth([[2.3,0],[1.7,.13],[1.12,.38],[.66,.76],[.2,1],[-.3,1.06],[-.74,.92],[-1.02,.66],[-1.06,.44],[-.86,.6],[-.56,.68],[-.28,.56],[-.18,.34],[-.3,.14],[-.62,0]].map(q=>[q[0]*40,q[1]*40]),2).map(q=>[q[0]/40,q[1]/40]);
  function surf(p,k,x,h,w){const pts=CREST.map(([a,b])=>[x+a*w,GY+3-b*h]),n=pts.length;let y0=GY+3-h*1.1;const ys=Math.floor(y0);
    for(let y=ys;y<=GY+3;y++){const xs=[];for(let i=0;i<n;i++){const[a,b]=pts[i],[c,d]=pts[(i+1)%n];if(b>y+.5!==d>y+.5)xs.push((c-a)*(y+.5-b)/(d-b)+a)}xs.sort((a,b)=>a-b);for(let q=0;q+1<xs.length;q+=2)for(let X=Math.ceil(xs[q]);X<=xs[q+1];X++){const u=(X-x)/w+.28,v=(GY+3-y)/h-.36,r=Math.hypot(u*.8,v),g=Math.sin(r*21-k*.9+Math.atan2(v,u)*1.2);p(X,y,g>.55?W[2]:g>-.15?W[1]:g>-.7?'#2a66bc':W[0])}}
    // foam along the back of it and at its fingertips
    for(let i=Math.floor(n*.08);i<n*.62;i++){const[a,b]=pts[i],r=1.2+1.7*fxRand(i,k>>1)*Math.min(1,h/26);for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++)if(q*q+j*j<=r*r)p(a+q,b+j,j>r*.3?'#cfeafc':'#ffffff')}
    for(let i=0;i<7;i++){const[a,b]=pts[Math.floor(n*(.4+i*.034))],l=h*(.1+.1*fxRand(i,(k>>1)+3));for(let q=0;q<l;q++){p(a-1-q*.35+(q>l*.6?1:0),b+q,'#ffffff');if(q<l*.6)p(a-q*.35,b+q,'#cfeafc')}}
    for(let i=0;i<16;i++){const u=(k*.21+fxRand(i,4))%1,a=x-w*(.2+fxRand(i,5)*1.1)-u*9,b=GY-h*(.75+fxRand(i,6)*.5)-Math.sin(u*3.1)*7;p(a,b,'#ffffff');if(i%3===0)p(a+1,b,W[2])}
    for(let X=x-w*.7;X<x+w*2.2;X+=2)if(fxRand(Math.round(X),k>>1)>.3)for(let q=0;q<2;q++)p(X+q,GY+2-fxRand(Math.round(X),k)*3,'#ffffff')}
  // a soap-thin ball of water
  function bubble(p,k,x,y,r,o=0){const wx=1+Math.sin(k*.7)*.06,wy=1-Math.sin(k*.7)*.06,n=Math.ceil(r*7);for(let j=-r*1.1;j<=r*1.1;j++)for(let i=-r*1.1;i<=r*1.1;i++){const d=Math.hypot(i/wx,j/wy);if(d>r-1)continue;const X=Math.round(x+i),Y=Math.round(y+j);if(Y>GY+3)continue;const e=d/r;if(e>.84?(X+Y)%2===0:e>.62?(X%2===0&&Y%2===0):(X%4===0&&(Y+(X>>2&1)*2)%4===0))p(X,Y,i+j>r*.3?'#9ab8ff':'#a8ecff')}
    for(let a=0;a<n;a++){const q=a/n*TAU_,X=x+Math.cos(q)*r*wx,Y=y+Math.sin(q)*r*wy,s=Math.cos(q+2.3);if(Y>GY+3)continue;p(X,Y,s>.55?'#ffffff':s>-.2?W[2]:W[1]);if(r>8){const c=Math.cos(q-.8);if(c>.72)p(x+Math.cos(q)*(r-3)*wx,y+Math.sin(q)*(r-3)*wy,c>.93?'#ffd0f0':'#ff9ad0');if(c>.8)p(x+Math.cos(q)*(r-5)*wx,y+Math.sin(q)*(r-5)*wy,'#fff2a6')}}
    const h=Math.max(1,r*.2);for(let j=-h*.6;j<=h*.6;j++)for(let i=-h;i<=h;i++)if((i/h)**2+(j/h/.6)**2<=1)p(x-r*.5+i-j*.6,y-r*.52+j+i*-.2,'#ffffff');if(r>9){p(x-r*.72,y-r*.2,'#ffffff');p(x-r*.73,y-r*.12,'#ffffff')}}
  const small=(p,k,x,y,n,seed)=>{for(let i=0;i<n;i++){const u=(k-i*2.2)/20;if(u<0||u>1)continue;const r=1+fxRand(i,seed)*2,X=x+Math.sin(u*8+i)*3-u*5,Y=y-u*30-i;for(let a=0;a<360;a+=360/(r*7))p(X+Math.cos(rad(a))*r,Y+Math.sin(rad(a))*r,a>180&&a<290?'#ffffff':W[2])}};
  const crownAt=(p,x,y,a)=>{const c=Math.cos(-a),s=Math.sin(-a);const g=crownAt.g||(crownAt.g=(()=>{const T=bossSheet();crownOn(T,60,60,3);return T.done()})());for(let j=-26;j<=26;j++)for(let i=-26;i<=26;i++){const q=g[Math.round(52+i*s+j*c)],v=q&&q[Math.round(60+i*c-j*s)];if(v)p(x+i,y+j,v)}};
  BOSS_BACK.goldfishking=function(p,mv,k){if(mv==='arrive'){pool(p,k,X0+6,46,5,34)}if(mv==='escape')pool(p,-1,0,0,1,1)};
  BOSS_FX.goldfishking=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=at(mv,k);
    if(mv==='arrive'){const fy=y=>Y0+30+y;if(k>=2&&k<RIP){const y=k<15?fy(P.oy):fy(P.oy)-1;if(y<GY+8)poi((a,b,c)=>{if(b<GY+6)p(a,b,c)},X0+4,Math.min(y,GY+6),34,36,0,0,.3,1);for(let i=0;i<9;i++){const u=(k*1.7+i*5)%16,X=X0-26+i*7.5;if(y+u<GY+4)p(X,y+7+u,W[2]),p(X,y+8+u,W[1])}}
      if(k>=RIP&&k<RIP+11){const u=k-RIP;poi((a,b,c)=>{if(b<GY+6)p(a,b,c)},X0+4+u*2.5,fy(9)+u*u*.5+u,34,36+u*2,0,2,.3,1)}
      drops(p,k-3,X0,GY-2,34,{sp:4.6,up:4.4,seed:3,life:17});for(const s of[-1,1]){drops(p,k-5,X0+s*34,GY,14,{sp:2,up:3.6,seed:s+8,life:14})}
      scrap(p,k-RIP,X0+2,Y0+36,18,5);star(p,k-RIP,X0-2,Y0+34,13,['#a79cd0','#e4e2f4','#ffffff','#ffffff']);drops(p,k-26,X0+14,Y0,26,{sp:5,up:1.4,seed:9,life:14});ring(p,k-RIP-6,X0+6,GY+5,12,50,W,.2,9);
      const v=(k-33)/(CAP-33);if(v>=0&&v<1){const X=mix(X0+30,X0-12,v),Y=mix(-12,Y0-38,v*v)-Math.sin(v*3.1)*2;poi(p,X,Y,7.4,90+v*720,3,2,1,.9)}star(p,k-CAP,X0-13,Y0-38,9,BC.gold);for(let i=0;i<3;i++)glint(p,k-CAP-3-i*3,X0-24+i*12,Y0-39-(i%2)*5,3)}
    if(mv==='idle'){const q=k%80;if(q>=16&&q<TEAR){const u=ss((q-16)/10),y=mix(GY+16,Y0+29+P.oy,u),x=X0+4+(1-u)*22;poi((a,b,c)=>{if(b<GY+2||a>150)p(a,b,c)},x,y,22,34,4,0,.34,1.6)}else if(q>=TEAR&&q<TEAR+14){const u=q-TEAR;poi((a,b,c)=>{if(b<GY+12)p(a,b,c)},X0+4+u*2.4,Y0+26+u*u*.36,22,34+u,4,2,.34,1.6)}scrap(p,q-TEAR,X0+4,Y0+30,8,7);small(p,q-TEAR-5,X0-31,Y0+4,4,3)}
    if(mv==='wave'){for(let i=0;i<12;i++)if(k>=6&&k<SLAP-3){const u=(k*.12+i/12)%1,a=-2.6+i*.23,d=54*(1-u)+20;p(X0+22+Math.cos(a)*d,Y0-10+Math.sin(a)*d,W[u>.5?3:2]);p(X0+23+Math.cos(a)*d,Y0-10+Math.sin(a)*d,W[1])}
      if(k>=SLAP-4&&k<SLAP+1)for(let i=0;i<5;i++)for(let a=0;a<46;a+=1.2){const g=rad(-64-(k-SLAP+4)*34-a),R=52+i*5;p(X0+Math.cos(g)*R,Y0+6+Math.sin(g)*R*.95,a<14?'#ffffff':a<30?W[2]:W[1])}
      const u=k-SLAP;star(p,u,78,GY-4,18,W);ring(p,u,80,GY+3,14,66,W,.2,10);drops(p,u,80,GY-2,40,{sp:4.6,up:4.6,seed:4,life:18});puff(p,u,96,GY,10,BC.snow,3);
      if(u>=0&&u<20){const x=86-u*6.4,h=44*Math.min(1,(u+1.6)/5)*(u>13?1-(u-13)/9:1);for(let i=0;i<3;i++){const q=u-3-i*2;if(q>0&&q<13)fish(p,x+30+i*13+q*.6,GY-14-i*5-Math.sin(q/13*3.14)*22,k+i,-1,-.7+q*.12)}surf(p,k,x,h,25);if(u>3)for(let i=0;i<2;i++)fish(p,x+8+i*15,GY-9-i*3+Math.sin(k+i*2)*2,k+i,-1,.1)}
      star(p,k-WASH,HX+10,GY-28,17,W);drops(p,k-WASH,HX+4,GY-24,36,{sp:4,up:4,seed:12,life:18,dir:-1});
      for(let i=0;i<3;i++){const q=k-WASH-6-i*3;if(q>=0&&q<22){const X=14+i*22-q*.7;fish(p,X,GY+1-Math.abs(Math.sin(q*.55))*9*(1-q/26),k+i,-1,Math.sin(q*.55)*.4)}} // left behind, flapping, then away
    }
    if(mv==='bubble'){const mx=X0-34,my=Y0+7;if(k<13)for(let i=0;i<16;i++){const u=(k*.13+fxRand(i,1))%1,a=2.3+fxRand(i,2)*1.7,d=56*(1-u)+5;for(let q=0;q<3;q++)p(mx+Math.cos(a)*(d+q),my+Math.sin(a)*(d+q)*.8,q<1?'#ffffff':W[2])}
      if(k>=16&&k<OFF){const u=(k-16)/(OFF-16),r=3+21*ss(u);bubble(p,k,mx+P.ox-4-r,my+P.oy+1,r)}
      else if(k>=OFF&&k<POP){const u=ss((k-OFF)/(IN-OFF)),r=mix(24,29,u),x=mix(mx-31,HX-1,u),y=mix(my+1,GY-27,u)-Math.sin(u*3.14)*8;bubble(p,k,x,y,r);if(k>IN-3){const a=(k-IN)*.42;fish(p,x+Math.cos(a)*19,y+Math.sin(a)*15-2,k,Math.sin(a)>0?-1:1,0)}for(let i=0;i<4;i++){const q=(k*.07+i*.25)%1;p(x-10+i*6+Math.sin(q*9)*2,y+20-q*38,'#ffffff');p(x-9+i*6+Math.sin(q*9)*2,y+20-q*38,W[2])}}
      const b=k-POP;if(b>=0&&b<7)for(let a=0;a<360;a+=9){if(b>2&&fxRand(a,3)<b*.13)continue;const R=29+b*3.4,l=4-b*.4;for(let q=0;q<l;q++){const X=HX-1+Math.cos(rad(a))*(R+q),Y=GY-27+Math.sin(rad(a))*(R+q);if(Y<GY+3)p(X,Y,b<2?'#ffffff':q<1?'#ffffff':(a/9)%3?W[2]:'#ff9ad0')}}
      star(p,b,HX+2,GY-30,20,W);drops(p,b,HX,GY-30,46,{sp:5,up:3,seed:6,life:19});if(b>=0&&b<14)fish(p,HX+16+b*2.4,GY-42-Math.sin(b/14*3.14)*24+b*1.2,k,1,b*.12);small(p,b-2,HX+4,GY-14,5,8)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<16){star(p,k,X0-18,Y0+4,13,BC.gold);drops(p,k,X0-10,Y0+4,26,{sp:4,up:2.2,seed:2,life:14});for(let i=0;i<5;i++){const u=k-i*.4;if(u<0||u>14)continue;const X=X0+10+Math.cos(i*1.3)*u*3,Y=Y0+Math.sin(i*2.1)*u*2-u+u*u*.2;for(const[a,b,c]of[[0,0,3],[1,0,2],[0,1,2],[1,1,1],[-1,0,2],[0,-1,3]])if((u+i|0)%3||a>=0)p(X+a,Y+b,C.gold[c])}
      if(mv==='stun'&&k>5&&k<24)small(p,k-5,X0-14,Y0-26,6,4)}
    if(mv==='escape'){const land=18,cx=X0-13-32,cy=GY-9;if(k>=land){const q=k-land,b=q<6?Math.sin(q/6*3.14)*4:0;if(k<80)crownAt((a,b,c)=>{if(k<74||fxRand(a*7+b,k)>(k-73)*.16)p(a,b,c)},cx,cy-b+1,rad(-172+Math.sin(q*.9)*9*Math.exp(-q*.2)));star(p,k-75,cx,cy-6,10,BC.gold);puff(p,q,cx,GY,7);bits(p,q,cx,GY-3,10,BC.gold,{sp:2.4,up:2,seed:4,life:10});if(q>12&&k<74)glint(p,(q-12)%17,cx-8,GY-12,3)}
      if(k>=30&&k<TINY+4)for(let i=0;i<20;i++){const u=(k*.09+i/20)%1,a=i*2.4+k*.3,R=40*(1-u*.8);p(X0+Math.cos(a)*R,Y0+Math.sin(a)*R*.8,BC.gold[u<.5?2:3]);p(X0+1+Math.cos(a)*R,Y0+Math.sin(a)*R*.8,W[2])}
      star(p,k-TINY,X0,Y0,14,BC.gold);ring(p,k-TINY,X0,Y0,5,30,W,.9,8);small(p,k-TINY,X0+4,Y0+4,7,5);
      const v=k-TINY;if(v>=0){const LAND=16,UP=23,px=v<13?mix(46,96,ss(v/11)):v<UP?96:96-(v-UP)*2.2,py=v<13?mix(GY-26,GY-34,ss(v/11)):v<UP?GY-34+(v>=LAND&&v<LAND+4?[3,5,3,1][v-LAND]:0):GY-34-(v-UP)**1.55*1.2;let fx,fy,a=0;if(v<8){fx=X0-v*.8;fy=Y0+Math.sin(v*.9)*3}else if(v<LAND){const u=(v-8)/(LAND-8);fx=mix(X0-6,px+2,u);fy=mix(Y0,py-5,u)-Math.sin(u*3.14)*20;a=-.8+u*1.2}else{fx=px+2;fy=py-5+(v>UP?0:0);a=Math.sin(v*1.1)*.2*(v<UP?1:.4)}
        if(py>-30){poi(p,px,py,13,158,0,0,.42,1.5);if(v>=LAND&&v<LAND+4)for(let i=-6;i<=6;i++)p(px+i,py+4-(i*i)*.06,C.paper[0]);fish(p,fx,fy,k,-1,a)}
        star(p,v-LAND,px+2,py-4,8,['#a79cd0','#e4e2f4','#ffffff','#ffffff']);for(let i=0;i<4;i++)glint(p,(v-LAND-2-i*4),px-12+i*8,py-9-(i%2)*7,3);if(v>UP)for(let i=0;i<6;i++){const u=(v*.12+i/6)%1;p(px-8+i*4,py+6+u*22,W[u<.5?3:2])}}}
  };
}
