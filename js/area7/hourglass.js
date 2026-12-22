'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The keeper of time: somebody very tall in a midnight robe, folded round a giant hourglass that runs with snow instead of
// sand. Under the hood there is no face, only twelve small lights and two hands, and what time it is there is how he feels.
{
  const C={robe:['#0b0926','#1d1850','#38308a','#6a62cc'],in:['#05040f','#0c0a26','#15123c','#1d1950'],brass:['#5e3222','#a96a2e','#e9b454','#fff0b4'],wood:['#331a36','#5f3150','#955468','#cc8c88'],snow:['#8f9ede','#c6d4f6','#eef4ff','#ffffff'],glass:['#4a78c8','#8fc4f0','#d4f0ff','#ffffff'],gold:['#a96a2e','#f0b84a','#ffe794','#ffffff'],steel:['#3a5596','#7fa6dc','#c4dff8','#ffffff']};
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
  const X=BX-3,G=BG_-1,MID=G-45; // he turns over about the middle of himself
  // the glass: how wide it is at each height, 0 at the plates and 1 at the neck
  const wide=v=>2+15.5*Math.pow(Math.cos(cl(v)*Math.PI/2),.6),NK=G-32,BH=23,TOP=G-62;
  // snow in the two halves. a: how much is in the half next to his head. g: which way is down for him just now
  function glass(T,a,flow,g,w,tot=1){const o=[],lines=[];
    for(let y=NK-BH;y<=NK+BH;y++){const up=y<NK,v=1-Math.abs(y-NK)/BH,r=wide(v),am=(up?a:1-a)*tot,under=(g>0)!==up; // under: this half is the one the snow falls into
      for(let x=-Math.floor(r);x<=Math.floor(r);x++){const e=Math.abs(x)/r;let c=null;
        if(under){const h=am*19*(1-Math.pow(Math.abs(x)/17,1.6)*.5)+(am>.02?1.2:0),d=(1-(1-v))*BH;if(d<h){const l=-x/r*.5+(d>h-1.6?.6:d>h-4?.25:0);c=C.snow[l>.5?3:l>-.05?2:l>-.38?1:0]}}
        else{const top=am*18,d=(1-v)*BH;if(am>.01&&d<top-Math.max(0,5-Math.abs(x)*.9)*(flow?1:.2)){const l=-x/r*.5+(d>top-3?.45:0);c=C.snow[l>.5?3:l>-.05?2:l>-.38?1:0]}}
        if(!c&&e<.86){const s=-x/r-(y-NK)/BH*.3;if(x<-r*.55&&x>-r*.72&&v<.75&&v>.12)c='#a9d6f6'}
        if(c)o.push([X+x,y,c])}
      for(const s of[-1,1]){lines.push([X+s*Math.floor(r+1),y,s<0?C.glass[3]:C.glass[1]]);if(v>.5)lines.push([X+s*Math.floor(r),y,s<0?C.glass[2]:C.glass[0]])}}
    if(flow>0){const n=flow>1?1:flow;for(let i=0;i<BH-1;i++){const q=NK+g*i;if((1-a)*tot*19>BH-i-1&&g>0||a*tot*19>BH-i-1&&g<0)break;if(n<1&&fxRand(i+Math.floor(w*3),3)>n)continue;o.push([X+(i%7===Math.floor(w*2)%7?1:0),q,'#ffffff']);if(n>=1&&i%3)o.push([X-1,q,'#c6d4f6'])}}
    T.part(o,0);T.part(lines,0)}
  function frame(T){
    const plate=(y,d)=>{pxPoly(T,[[X-26,y],[X+26,y],[X+27,y+3],[X+24,y+6.5],[X-24,y+6.5],[X-27,y+3]],(x,b)=>{const u=(x-X+27)/54,v=(b-y)/6.5,t=(d>0?v:1-v);return t<.2?C.brass[u<.4?3:u<.75?2:1]:t>.8?C.brass[u<.5?1:0]:(Math.round(x-X)+40)%8<2?C.brass[u<.5?2:1]:C.wood[u<.3?3:u<.62?2:1]},1)};
    plate(TOP,1);plate(G-8,-1);
    for(const s of[-1,1]){const x=X+s*23,o=[];for(let y=TOP+7;y<=G-9;y++){const v=(y-(TOP+7))/(G-16-TOP),m=Math.abs(v-.5),r=2.1+(m<.05?1.7:0)+(m>.44?1:0)+Math.sin(v*TAU_*5)*.35,k=((y*.9+0)%6+6)%6;for(let i=-r;i<=r;i+=.5){const l=i/r,b=m<.05||m>.44;const tw=((y+i*1.4+(s>0?0:3))%6+6)%6;o.push([x+i,y,b?C.brass[l<-.3?3:l<.4?2:1]:tw<1.2?C.brass[l<0?2:1]:C.wood[l<-.3?3:l<.35?2:1]])}}T.part(o,1)}
    T.limb([X-6,NK],[X-4,NK],2,2,C.brass,0).limb([X+4,NK],[X+6,NK],2,2,C.brass,0)}
  // the robe, down each side of the glass, hem full of small stars
  function robe(T,s,w,open){const o=[],top=G-66,h=67;for(let j=0;j<=h;j++){const v=j/h,sway=Math.sin(v*4-w+s)*1.6*v,inn=v<.1?mix(8,25,v/.1):25.5+Math.sin(v*3.14)*1+v*v*open*4,out=mix(12,34,Math.pow(cl(v*3.2),.6))+v*11+open*v*5+sway+Math.max(0,v-.86)*26*(s>0?1:.7);
      for(let i=inn;i<=out;i+=.5){const u=(i-inn)/(out-inn||1),f=Math.sin(u*8.5+v*2.4-w*.6+(s>0?2:0)),l=f*.55+(s<0?u*.55:-u*.5)-(v>.9?.3:0)+(v<.12?.4:0);if(v>.95&&Math.sin(i*1.1+s)>.4-(1-v)*8)continue;
        let c=C.robe[l>.62?3:l>.12?2:l>-.42?1:0];if(u<.5/(out-inn)*2.4&&v>.1)c=C.gold[j%6<4?1:0];if(v>.84&&v<.875)c=C.gold[f>0?2:1];o.push([X+s*i,top+j,c])}}
    T.part(o,1);for(let i=0;i<9;i++){const v=.2+fxRand(i,s+4)*.6,u=.3+fxRand(i,s+8)*.55,q=mix(27,mix(32,42,v),u);T.part([[X+s*q,top+v*h,i%3?'#8f8ae0':'#ffe794']],0)}}
  // the shoulders: a mantle over the top plate, held with a moon clasp
  function mantle(T,open){const y=G-68;pxPoly(T,[[X-14,y-3],[X+14,y-3],[X+27,y+2],[X+34+open*3,y+13],[X+24,y+11],[X+14,y+14],[X,y+20],[X-14,y+14],[X-24,y+11],[X-34-open*3,y+13],[X-27,y+2]],(i,j)=>{const u=(i-X)/34,v=(j-y)/18,f=Math.sin(u*13+v*2),l=-u*.5-v*.55+f*.42;return C.robe[l>.45?3:l>0?2:l>-.5?1:0]},1);
    const o=[],E=[[-34-open*3,13],[-24,11],[-14,14],[0,20],[14,14],[24,11],[34+open*3,13]];for(let i=0;i<6;i++){const[a,b]=[E[i],E[i+1]],n=Math.ceil(b[0]-a[0]);for(let t=0;t<n;t++){const u=t/n,xx=X+a[0]+t,yy=y+mix(a[1],b[1],u);o.push([xx,yy-1,C.gold[i<3?2:1]],[xx,yy,C.gold[i<3?1:0]])}}T.part(o,0);
    T.blob([[X,y+20,3.2,3.2,C.gold]],1);T.part([[X,y+20,C.in[1]],[X+1,y+19,C.in[1]],[X+1,y+20,C.in[1]],[X+1,y+21,C.in[1]]],0)}
  // the hood, and the time inside it
  function hood(T,x,y,tilt,hh,mh,lit,sec,glow){const H=bossSheet(),a=100,b=56;
    pxPoly(H,[[a-13,b+12],[a-15,b+2],[a-12,b-8],[a-4,b-15],[a+5,b-17],[a+14,b-20],[a+22,b-17],[a+17,b-12],[a+17,b-3],[a+18,b+6],[a+16,b+13],[a+3,b+17]],(i,j)=>{const u=(i-a)/16,v=(j-b)/16,f=Math.sin(u*5+v*3+1),l=-u*.6-v*.7+f*.3;return C.robe[l>.75?3:l>.2?2:l>-.35?1:0]},1);
    H.blob([[a-2,b+1,11.5,12,C.in]],1);const e=[];for(let i=0;i<64;i++){const q=i/64*TAU_,X1=a-2+Math.cos(q)*12.2,Y1=b+1+Math.sin(q)*12.8;e.push([X1,Y1,C.gold[Math.sin(q+2.4)>.2?2:Math.sin(q+2.4)>-.5?1:0]])}H.part(e,0);
    for(let i=0;i<12;i++){const q=i/12*TAU_-Math.PI/2,on=lit>i/12,c=!on?'#2a2560':i%12===Math.floor(sec)%12?'#ffffff':i%3===0?'#ffe794':'#f0b84a';H.part([[a-2+Math.round(Math.cos(q)*8.4),b+1+Math.round(Math.sin(q)*8.6),c],...(on&&i%3===0?[[a-2+Math.round(Math.cos(q)*8.4)+(i===3?-1:i===9?1:0),b+1+Math.round(Math.sin(q)*8.6)+(i===0?1:i===6?-1:0),c]]:[])],0)}
    if(glow>0){const hand=(d,l,c)=>{const q=rad(d-90);for(let t=0;t<=l;t+=.4)H.part([[a-2+Math.cos(q)*t,b+1+Math.sin(q)*t,c]],0)};hand(mh,7,'#ffffff');hand(hh,4.6,'#ffe794');H.part([[a-2,b+1,'#ffffff'],[a-1,b+1,'#ffe794'],[a-2,b+2,'#ffe794']],0)}
    const r=-rad(tilt),c=Math.cos(r),s=Math.sin(r),o=[];for(let j=-26;j<=26;j++)for(let i=-26;i<=26;i++){const q=H.g[Math.round(b+i*s+j*c)],k=q&&q[Math.round(a+i*c-j*s)];if(k)o.push([x+i,y+j,k])}T.part(o,1)}
  // a clock hand as long as a spear: heart-shaped blade, ring, long shaft
  const spears={},spear=(len,a)=>{const id=len+'/'+(Math.round(a/3)*3);if(spears[id])return spears[id];const q=rad(Math.round(a/3)*3),c=Math.cos(q),s=Math.sin(q),o=[],L=len;
    for(let j=-L-6;j<=L+6;j++)for(let i=-L-6;i<=L+6;i++){const t=i*c+j*s,d=-i*s+j*c,e=Math.abs(d);let k=null;const u=t/L;
      if(t>=-L*.32&&t<=L*.62&&e<=1.1)k=C.steel[d<0?3:1];if(t>L*.58&&t<=L){const v=(t-L*.58)/(L*.42),w=v<.3?ss(v/.3)*5.2:5.2*Math.pow(1-(v-.3)/.7,.85);if(e<=w)k=e>w-1.2?C.steel[d<0?3:1]:v>.18&&v<.46&&e<w-2?null:C.steel[d<0?2:1]}
      const r1=Math.hypot(t-L*.42,d);if(r1<=3.6&&r1>1.7)k=C.gold[d<0?2:1];const r2=Math.hypot(t+L*.32,d);if(r2<=3&&r2>1.2)k=C.gold[d<0?2:1];if(k)o.push([i,j,k])}
    return spears[id]=o};
  const joint=(T,x,y,r=2.4)=>T.blob([[x,y,r,r,C.brass]],1);
  function arm(T,sh,h,bend,hold,a,len){const m=[(sh[0]+h[0])/2,(sh[1]+h[1])/2],dx=h[0]-sh[0],dy=h[1]-sh[1],l=Math.hypot(dx,dy)||1,e=[m[0]-dy/l*bend,m[1]+dx/l*bend];
    T.limb(sh,e,3.2,2.4,C.brass,1).limb(e,h,2.6,2,C.brass,1);joint(T,e[0],e[1]);T.limb(sh,[mix(sh[0],e[0],.5),mix(sh[1],e[1],.5)],9,7.5,C.robe,1);const q=[mix(sh[0],e[0],.5),mix(sh[1],e[1],.5)];T.blob([[q[0],q[1],3.4,3.4,C.gold]],0);T.blob([[q[0],q[1],2,2,C.in]],0);
    if(hold){T.part(spear(len,a).map(([i,j,k])=>[h[0]+i,h[1]+j,k]),1)}T.blob([[h[0],h[1],2.8,2.6,C.brass]],1);T.part([[h[0]-2,h[1]+2,C.brass[2]],[h[0]+1,h[1]+3,C.brass[1]],[h[0]-3,h[1],C.brass[3]]],0)}
  const LEN=[31,26,26,31],SH=[[-24,-61],[24,-61],[-29,-46],[29,-46]];
  // what he becomes: an egg timer with a hood, and feet
  const MINI=['BBBBBBBBBBBBBB','bBBBBBBBBBBBBb','.w.gwwwwwwg.w.','.w.gwwwwwwg.w.','.w..gwwwwg..w.','.w...gwwg...w.','.b....gg....b.','.w...gwwg...w.','.w..g.ww.g..w.','.w.g..ww..g.w.','.w.g.wwww.g.w.','bBBBBBBBBBBBBb','BBBBBBBBBBBBBB'];
  function mini(T,x,y,sq,w,lean,hh,mh,lit){const M=bossSheet(),a=100,b=80,f=Math.sin(w)*2.4;M.blob([[a-4+f,b-1,2.6,1.8,C.brass],[a+4-f,b-1,2.6,1.8,C.brass]],1);
    M.map(MINI,{B:C.brass[2],b:C.brass[1],w:C.snow[2],g:C.glass[1]},a-7,b-15,1);M.part(Array.from({length:9},(_,j)=>[[a-6,b-13+j,C.wood[3]],[a+5,b-13+j,C.wood[1]]]).flat(),0);
    pxPoly(M,[[a-10,b-12],[a-10,b-22],[a-6,b-29],[a+2,b-32],[a+11,b-36],[a+9,b-29],[a+11,b-21],[a+10,b-12],[a+5,b-14],[a,b-13],[a-5,b-14]],(i,j)=>{const u=(i-a)/10,v=(j-b+22)/9,l=-u*.6-v*.6;return C.robe[l>.6?3:l>.1?2:l>-.4?1:0]},1);
    M.blob([[a-1,b-21,7,7,C.in]],1);const o=[];for(let i=0;i<40;i++){const q=i/40*TAU_;o.push([a-1+Math.cos(q)*7.3,b-21+Math.sin(q)*7.3,C.gold[Math.sin(q+2.4)>0?2:1]])}for(let i=0;i<4;i++){const q=i/4*TAU_-Math.PI/2;if(lit>i/4)o.push([a-1+Math.round(Math.cos(q)*5),b-21+Math.round(Math.sin(q)*5),'#ffe794'])}
    if(lit>.9)for(const[d,l,c]of[[mh,4,'#ffffff'],[hh,3,'#ffe794']]){const q=rad(d-90);for(let t=0;t<=l;t+=.4)o.push([a-1+Math.cos(q)*t,b-21+Math.sin(q)*t,c])}M.part(o,0);
    const out=[],r=-rad(lean),c=Math.cos(r),s=Math.sin(r),ky=1-sq*.05,kx=1+sq*.04;for(let j=-40;j<=3;j++)for(let i=-20;i<=20;i++){const J=j/ky,I=i/kx,q=M.g[Math.round(b+I*s+J*c)],k=q&&q[Math.round(a+I*c-J*s)];if(k)out.push([x+i,y+j,k])}T.part(out,1)}

  const BASE={dx:0,ox:0,oy:0,rot:0,sq:0,hd:[0,0],ht:0,hh:305,mh:60,lit:1,sec:0,a:.62,tot:1,flow:1,w:0,open:0,h1:[-46,-56],h2:[42,-60],h3:[-41,-24],h4:[39,-26],b:[8,-8,8,-8],w1:-100,w2:-84,w3:112,w4:84,held:4,k:1,small:0,mx:0,my:0,msq:0,ml:0,arms:1,glow:1};
  const buf=()=>bossSheet(),rim=T=>{const g=T.g,o=[];for(let y=1;y<111;y++)for(let x=1;x<199;x++){const c=g[y][x];if(c===C.robe[0]||c===C.robe[1]){if(!g[y][x+1])o.push([x,y,'#6f67cc']);else if(!g[y-1][x]&&x>X)o.push([x,y,'#554cae'])}}T.part(o,0);return T};
  function draw(p){p={...BASE,...p};const T=buf(),{rot,w}=p;if(p.small>.5){mini(T,X+p.mx,G+1-p.my,p.msq,w,p.ml,p.hh,p.mh,p.lit);rim(T);return clipGround(T,BG_+2).done()}
    const hx=X+1+p.hd[0],hy=G-71+p.hd[1]+p.sq,H=[p.h1,p.h2,p.h3,p.h4],A=[p.w1,p.w2,p.w3,p.w4],AR=i=>{if(p.arms>.5)arm(T,[X+SH[i][0],G+SH[i][1]+p.sq],[X+H[i][0],G+H[i][1]+p.sq*.6],p.b[i],p.held>i+.5,A[i],LEN[i])};
    AR(1);AR(3);robe(T,1,w,p.open);robe(T,-1,w,p.open);glass(T,p.a,p.flow,1,w,p.tot);frame(T);mantle(T,p.open);AR(0);AR(2);
    hood(T,hx,hy,p.ht,p.hh,p.mh,p.lit,p.sec,p.glow);rim(T);
    if(Math.abs(rot)<.5&&Math.abs(p.ox)<.5&&Math.abs(p.oy)<.5&&p.k===1)return clipGround(T,BG_+3).done();
    const S=buf(),r=-rad(rot),c=Math.cos(r)/p.k,s=Math.sin(r)/p.k,o=[],cy=MID,by=mix(G+1,cy,p.k);for(let y=0;y<112;y++)for(let x=0;x<200;x++){const dx=x-X-p.ox,dy=y-by-p.oy,q=T.g[Math.round(cy+dx*s+dy*c)],k=q&&q[Math.round(X+dx*c-dy*s)];if(k)o.push([x,y,k])}S.part(o,0);
    return clipGround(S,BG_+3).done();
  }

  // ---- how he moves: in ticks, like everything he looks after
  const tick=(k,n)=>{const i=Math.floor(k/n),f=k-i*n;return f<1?i+.6:f<2?i+1.14:i+1}; // a second hand: jump, shiver, stay
  const FOLD={h1:[-24,-34],h2:[26,-34],h3:[-22,-20],h4:[24,-20],held:0,b:[14,-14,10,-10]};
  // the pendulum: he comes down out of the sky on the end of it
  const PIV=[X,-64],SWING=k=>k<14?mix(62,-40,ss(k/14)):k<25?mix(-40,27,ss((k-14)/11)):k<34?mix(27,-14,ss((k-25)/9)):mix(-14,0,ss((k-34)/6)),FAR=k=>k<14?mix(.42,.6,k/14):k<25?mix(.6,.82,ss((k-14)/11)):k<34?mix(.82,.96,ss((k-25)/9)):mix(.96,1,ss((k-34)/6)),RL=k=>mix(30,MID-8,cl((FAR(k)-.42)/.58))-PIV[1];
  const hang=k=>{const a=SWING(k),q=rad(a),z=FAR(k);return{rot:-a,k:z,ox:Math.sin(q)*RL(k),oy:PIV[1]+Math.cos(q)*RL(k)-mix(G+1,MID,z)}};
  const HIT={hd:[7,-1],ht:16,sq:4,h1:[-49,-74],h2:[44,-78],h3:[-47,-34],h4:[44,-36],w1:-60,w2:-120,w3:150,w4:30,hh:215,mh:320,open:1.6,flow:0};
  // one great wheel, thrown twice
  const S_OF=k=>k<26?k:k<35?26:k<45?mix(26,9,ss((k-35)/10)):k<48?9:9+(k-48)*2.2;
  const TURN=k=>k<26?0:k<35?[0,38,64,60,60,130,186,177,180][k-26]:k<45?180:k<49?mix(180,360,ss((k-44)/4))%360:0;

  MONSTERS.hourglass=boss4(draw,BASE,{
    arrive:[[k=>({...FOLD,...hang(k),lit:Math.min(1,Math.floor(k/3.4)/12),hh:0,mh:tick(k,3)*30,ht:-SWING(k+2)*.25,w:k*.5,open:1.2,flow:.4}),40],[{...FOLD,oy:-9,hh:0,mh:0,ht:4},4,2],[{...FOLD,oy:-3,hh:0,mh:0,open:2},1],[{...FOLD,sq:5,hh:0,mh:0,open:2.4,ht:-8,hd:[-1,3]},5,1],[{hh:0,mh:0,h1:[-50,-72],h2:[45,-76],h3:[-47,-34],h4:[45,-36],w1:-74,w2:-104,w3:140,w4:44,open:1.4,ht:5,hd:[0,-1],b:[4,-4,4,-4]},8,3,'back'],[{},10,8]],
    // the snow sticks. He looks in. He taps the glass. Everything is all right again.
    idle:[[(k,u)=>{const S=k>=26&&k<53,t=k<30?0:k<36?ss((k-30)/6):k<58?1:k<68?1-ss((k-58)/10):0,tap=k===44||k===45||k===50||k===51?1:0,j=k%7===0?1:0;
      return{w:u*TAU_*2,sec:Math.floor(k/7),flow:S?0:1,a:.62,hd:[-3*t+Math.sin(u*TAU_)*.6*(1-t),7*t+Math.sin(u*TAU_*2)*.8*(1-t)],ht:-15*t+(j?2:0),hh:S?k<30?330:215:305,mh:S?k<30?30:145:60+(j?6:0),h1:[-46,-56+Math.sin(u*TAU_*2+.6)*1.4],h2:[42,-60+Math.sin(u*TAU_*2+1)*1.4],h4:[39,-26+Math.sin(u*TAU_*2+2)*1.2],h3:[mix(-41,-29+tap*3,t),mix(-24+Math.sin(u*TAU_*2+1.6)*1.2*(1-t),-32,t)],w3:mix(112,186,t),b:[8,-8,mix(8,13,t),-8]}},84,3]],
    rewind:[[k=>({hd:[2,-1],ht:9,h1:[-52,-52+(k%2)],h3:[-50,-22-(k%2)],w1:-60,w3:62,h2:[40,-76],w2:-118,h4:[43,-40],w4:20,open:.9+k*.06,w:k*.5,hh:330,mh:30,b:[2,-2,2,-8]}),9,4],[{hd:[-6,2],ht:-14,h1:[-54,-44],h3:[-53,-30],w1:-172,w3:176,h2:[44,-52],w2:-46,w4:50,open:2,b:[-2,-10,2,-8],hh:290,mh:75},7,1,'out'],
      [{hd:[-5,-1],ht:-6,hh:215,mh:320,flow:1},10,4],
      [k=>({rot:TURN(k+26),oy:k<8?-Math.sin(k/8*3.14)*4:0,h1:[-44,-52],h2:[42,-52],hh:0,mh:0,w:k*.5,flow:k<8?0:1}),9,0],
      [(k,u)=>({rot:180,hh:305-u*360,mh:60-ss(u)*1080,a:.62+.3*ss(u),sec:60-k,h1:[-46,-62],h2:[44,-64],w1:-100-k*36,w2:-80-k*36,w3:112-k*36,w4:68-k*36,w:-k*.9,open:1,b:[4,-4,4,-4]}),10,2],
      [k=>({rot:TURN(k+45),hh:0,mh:k*200,a:.9,flow:1,h1:[-40,-60],h2:[40,-60],open:1.6}),4,0],
      [{hd:[-7,3],ht:-17,h1:[-55,-40],h3:[-54,-26],w1:178,w3:182,h2:[45,-46],w2:-30,w4:40,open:2.4,sq:3,a:.88,hh:290,mh:75,b:[-3,-10,2,-8]},9,1,'out'],[{a:.7,ht:3},5,4],[{},9,6]],
    strike:[[{hd:[0,3],ht:0,...FOLD,held:4,w1:-60,w2:-120,w3:120,w4:60,sq:4,hh:330,mh:30},8,6],[{h1:[-50,-80],h2:[45,-82],h3:[-52,-40],h4:[46,-42],held:0,b:[2,-2,2,-2],open:2.2,hd:[0,-2],ht:4,hh:0,mh:0},8,2,'back'],
      ...[[0,-6,-30],[1,14,90],[2,2,180],[3,-14,270]].map(([i,t,m])=>[k=>({h1:i===0?[-50,-50+Math.max(0,3-k)*3]:[-50,-76],h2:i===1?[24,-84+Math.min(k,3)]:[45,-80],h3:i===3?[-34,-34]:[-52,-40],h4:i===2?[40,-54+Math.min(k,2)]:[46,-42],held:0,b:[4,-4,4,-4],open:1.4+(k<2?1:0),ht:t,hd:[t*.2,k<2?2:0],hh:i*90,mh:0,sec:i*3,glow:1}),6,1]),
      [{h1:[-40,-86],h2:[38,-88],h3:[-46,-58],h4:[43,-60],held:0,b:[6,-6,6,-6],open:.6,hd:[0,-1],hh:350,mh:350,ht:0},6,4],[{h1:[-32,-46],h2:[32,-46],h3:[-30,-28],h4:[32,-28],held:0,open:2.6,sq:5,hd:[-3,6],ht:-10,hh:0,mh:0,b:[12,-12,8,-8]},8,1,'out'],[{h1:[-50,-70],h2:[45,-74],h3:[-48,-34],h4:[45,-36],held:0,hh:0,mh:0,b:[4,-4,4,-4]},8,5],[{},8,5]],
    hurt:[[{...HIT,rot:9,ox:4},5,1],[(k,u)=>({...HIT,rot:-4*(1-u),ox:2*(1-u),mh:320+k*140,hh:215+k*60,ht:mix(16,-6,u),flow:k%2}),5],[{},4,4]],
    escape:[[{...HIT,rot:9,ox:4},5,1],[(k,u)=>({a:mix(.5,.04,u),flow:1,hh:215,mh:145,ht:-8*ss(u*3),hd:[-2,5*ss(u*3)],w:k*.2,h1:[-44,-46],h2:[42,-48],w1:-110,w2:-70}),13,4],
      // the last grain
      [k=>({a:0,flow:0,hh:180,mh:180,ht:-14,hd:[-3,8],h1:[-42,-40],h2:[41,-42],h3:[-30,-20],w1:-120,w2:-62,w3:120}),7,3],
      [k=>({a:0,tot:1-Math.min(1,k/9),flow:0,lit:1-Math.floor(k/1.5)/12,glow:k<14?1:0,hh:180,mh:180,ht:-14+Math.min(6,k*.5),hd:[-3,8],h1:[-39,-22],h2:[39,-24],h3:[-37,-12],h4:[38,-14],held:0,b:[12,-12,10,-10],open:-.4}),16,5],
      [k=>({a:0,tot:0,flow:0,lit:0,glow:0,...FOLD,arms:k<3?1:0,k:[1,.96,.84,.88,.72,.76,.58,.62,.5][k],hd:[0,Math.min(12,k*3)],open:-.6}),9,0],
      [{small:1,msq:7,lit:0,hh:180,mh:180},2,0],[{small:1,lit:0,hh:180,mh:180},5,2],[k=>({small:1,lit:1,hh:305,mh:60,ml:k<4?0:wob(k,3)*2,msq:k<2?-3:0,my:k<2?2:0}),8,0],
      [(k,u)=>{const h=k%5,j=Math.floor(k/5);return{small:1,lit:1,hh:305,mh:60+j*30,mx:(j+Math.min(1,(h+1)/4))*17,my:h<3?[6,10,6][h]:0,msq:h>=3?5:-2,ml:h<3?9:0,w:k*1.3}},22,0]]
  },{hits:{rewind:52,strike:46},shake:{arrive:45,rewind:52,strike:46},gone:108});

  // ---- the great wheel
  const wheels={},wheel=a=>{const id=((Math.round(a/5)*5)%36+36)%36;if(wheels[id])return wheels[id];const o=[],R=16;for(let y=-20;y<=20;y++)for(let x=-20;x<=20;x++){const d=Math.hypot(x,y),q=Math.atan2(y,x)*180/Math.PI-id,t=((q%36)+36)%36,tooth=t<19,lim=tooth?R+3.4:R;let c=null;const l=(-x*.6-y*.8)/Math.max(1,d);
      if(d<=lim&&d>10.4)c=d>lim-1.1?C.brass[l>.1?3:l>-.5?1:0]:d<11.6?C.brass[l>.1?0:2]:C.brass[l>.55?3:l>-.1?2:1];
      else if(d<=10.4){const s=((q%72)+72)%72,w=Math.abs((s>36?72-s:s))*Math.PI/180*d;if(d<5)c=d<1.8?'#1d1850':C.brass[l>.2?3:l>-.4?2:1];else if(w<1.7)c=C.brass[l>0?2:1]}
      if(c&&d>12&&l>.62&&(x*7+y*3)%5!==0)c=y<-9?C.snow[3]:c;if(c)o.push([x,y,c])}
    const set=new Set(o.map(q=>q[0]+','+q[1])),e=[];for(const[x,y]of o)for(const[a2,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(x+a2)+','+(y+b);if(!set.has(n)){set.add(n);e.push([x+a2,y+b,'#2a1420'])}}return wheels[id]=e.concat(o)};
  const putAt=(p,o,x,y)=>{x=Math.round(x);y=Math.round(y);for(const[i,j,c]of o)p(x+i,y+j,c)};
  // where it is, by its own time: made at 0-9, let go, over the student's head, and to bits on the far side
  const ROLL=s=>s<9?[92,GY-18]:s<13?[mix(92,66,(s-9)/4),GY-18]:s<20?[mix(66,4,(s-13)/7),GY-18-Math.sin((s-13)/7*3.14)*42]:null;
  const AIM=s=>s<9?[92,GY-18]:[mix(92,HX+8,(s-9)/9),GY-18];
  function smash(p,b,x,y,F){if(b<0||b>17)return;for(let i=0;i<10;i++){const q=i/10*TAU_+.3,v=1.7+fxRand(i,5)*2.1,X1=x+Math.cos(q)*(9+v*b*1.15),Y1=Math.min(GY,y+Math.sin(q)*9+(Math.sin(q)*v-2.3)*b+b*b*.21);if(b>13&&i%2)continue;const a=q+b*.5*(i%2?1:-1),c=Math.cos(a),s=Math.sin(a);for(let m=-4;m<=4;m++)for(let n=-2;n<=2;n++){const e=Math.abs(m)===4||Math.abs(n)===2;p(X1+m*c-n*s,Y1+m*s+n*c,e?'#2a1420':C.brass[n<0?3:m<0?2:1])}}
    F.bits(p,b,x,y,26,C.gold,{sp:4.4,up:2.4,seed:4,life:15});F.puff(p,b,x,GY,12,BC.snow,3)}
  const ROMAN={12:['#.#.#.#','#.#.#.#','.#..#.#','#.#.#.#','#.#.#.#'],3:['#.#.#','#.#.#','#.#.#','#.#.#','#.#.#'],6:['#.#.#','#.#.#','#.#.#','#.#.#','.#..#'],9:['#.#.#','#.#.#','#..#.','#.#.#','#.#.#']};
  const roman=(p,n,x,y,c,e)=>{const f=ROMAN[n],X1=Math.round(x-f[0].length/2),Y1=Math.round(y-2),d=[];f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')d.push([X1+i,Y1+j])}));if(e)for(const[a,b]of d)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])p(a+i,b+j,e);for(const[a,b]of d)p(a,b,c)};
  const line=(p,x0,y0,x1,y1,c)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1));for(let i=0;i<=n;i++)p(mix(x0,x1,i/n),mix(y0,y1,i/n),c)};
  // a dial of light. n: how much of its rim is there, on: which quarters have struck
  function dial(p,x,y,R,n,cols,on=[]){const N=Math.round(R*6.4);for(let i=0;i<N*n;i++){const q=i/N*TAU_-Math.PI/2;p(x+Math.cos(q)*R,y+Math.sin(q)*R,cols[1]);if(i%3)p(x+Math.cos(q)*(R+3),y+Math.sin(q)*(R+3),cols[0])}
    for(let i=0;i<60*n;i++){const q=i/60*TAU_-Math.PI/2,b=i%5===0;for(let r=0;r<(b?4:1);r++)p(x+Math.cos(q)*(R-1-r),y+Math.sin(q)*(R-1-r),cols[b?2:0])}
    [12,3,6,9].forEach((m,i)=>{if(n<i/4+.02)return;const q=i/4*TAU_-Math.PI/2,h=on[i];roman(p,m,x+Math.cos(q)*(R-9),y+Math.sin(q)*(R-8),h?'#ffffff':cols[2],h?C.gold[1]:null)})}
  const DX=HX+1,DY=GY-27,DR=36,SL=27,AT=[[0,-1,90],[1,0,180],[0,1,-90],[-1,0,0]],STRUCK=i=>16+i*6+1;
  const poseAt=(mv,k)=>{for(const[q,d]of MONSTERS.hourglass.moves[mv]){if(k<d)return{...BASE,...q};k-=d}return BASE};
  // where each clock hand is while nobody is holding it: thrown up, waiting in the sky, in at its hour, all in together, home
  function handAt(i,k){const h=[[-50,-80],[45,-82],[-52,-40],[46,-42]][i],home=[X+h[0],G+h[1]],[ax,ay,ang]=AT[i],t=STRUCK(i),stop=[28,21,26,21][i],near=stop+SL,far=near+13;
    if(k<8)return null;const w=d=>[DX+ax*d,DY+ay*d];
    if(k<t-1){const u=ss((k-8)/Math.min(9,t-9)),e=w(far);return[mix(home[0],e[0],u),mix(home[1],e[1],u)-Math.sin(u*3.14)*18*(i===2?.4:1),ang+(1-u)*720]}
    if(k<41)return[...w(k<t?far-9:near-[5,2,-2,0][Math.min(3,k-t)]),ang];
    if(k<46)return[...w(near+(k-40)*2),ang];if(k<53)return[...w(SL+[7,9,16,24,28,29,29][k-46]),ang];
    const u=ss((k-53)/9);if(u>=1)return null;const a=w(SL+29);return[mix(a[0],home[0],u),mix(a[1],home[1],u)-Math.sin(u*3.14)*26,ang+u*540]}
  const SKY=[70,41];

  BOSS_BACK.hourglass=function(p,mv,k,t){
    if(mv==='arrive'&&k<46){const u=k<40?SWING(k):0,q=rad(u),e=k<40?RL(k)-42*FAR(k):RL(40)-46-(k-40)*14;if(k<44)for(let d=0;d<e;d+=.7){const x=PIV[0]+Math.sin(q)*d,y=PIV[1]+Math.cos(q)*d,b=Math.floor(d)%12<2;p(x-1,y,C.brass[b?3:2]);p(x,y,C.brass[b?2:1]);p(x+1,y,C.brass[0]);if(b)p(x-2,y,C.brass[2]),p(x+2,y,C.brass[0])}}
    if(mv==='rewind'&&k>=26&&k<60){const n=Math.min(1,(k-25)/8),f=k>53?(60-k)/7:1,back=k<46,m=k<35?0:back?-ss((k-35)/10)*1080:(k-46)*170,col=['#5a4699','#9479d6','#ffd98a'];if(f>=1||k%2){dial(p,SKY[0],SKY[1],37,n,col);
        for(let a=0;a<90;a+=1.2){const q=rad(m+(back?a:-a)-90);if(k>=35&&(Math.round(a)%3||a<20))for(let r=6;r<30;r+=2.2-a/90)if(fxRand(Math.floor(a),Math.floor(r))>a/90)p(SKY[0]+Math.cos(q)*r,SKY[1]+Math.sin(q)*r,a<22?'#a98be0':'#5f4a9c')}
        const q=rad(m-90),h=rad(m/12-90);line(p,SKY[0],SKY[1],SKY[0]+Math.cos(q)*30,SKY[1]+Math.sin(q)*30,'#ffe794');line(p,SKY[0]+1,SKY[1],SKY[0]+1+Math.cos(q)*28,SKY[1]+Math.sin(q)*28,'#f0b84a');line(p,SKY[0],SKY[1],SKY[0]+Math.cos(h)*19,SKY[1]+Math.sin(h)*19,'#ffffff')}}
    if(mv==='strike'&&k>=9&&k<47){const n=ss((k-9)/8),on=[0,1,2,3].map(i=>k>=STRUCK(i)),last=on.filter(Boolean).length,m=k>=41?mix(270,360,ss((k-41)/4)):k<17?0:mix((last-1)*90-90,(last-1)*90,ss((k-STRUCK(last-1)+1)/2)),q=rad(m-90),col=k>=43?['#a96a2e','#ffe794','#ffffff']:['#4a4aa8','#8fa8f0','#dfeaff'];
      dial(p,DX,DY,DR,n,col,on);if(k>=14){for(let a=0;a<40;a+=2){const z=rad(m-a-90);if(last&&k-STRUCK(last-1)<3)for(let r=5;r<21;r+=1.5)p(DX+Math.cos(z)*r,DY+Math.sin(z)*r,a<16?'#8fa8f0':'#4a4aa8')}line(p,DX,DY,DX+Math.cos(q)*22,DY+Math.sin(q)*22,'#ffffff');line(p,DX+1,DY,DX+1+Math.cos(q)*20,DY+Math.sin(q)*20,'#ffe794')}
      const h=handAt(3,k);if(h&&k>=STRUCK(3)-1)putAt(p,spear(SL,h[2]),h[0],h[1])}
  };
  BOSS_FX.hourglass=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F;
    if(mv==='arrive'){for(const[t,x,y]of[[13,88,26],[24,186,30],[33,124,28]]){const b=k-t;if(b>=0&&b<4)for(const a of[-24,0,24]){const q=rad(a+(x<X?180:0)),r=20+b*4;line(p,x+Math.cos(q)*r,y+Math.sin(q)*r,x+Math.cos(q)*(r+7-b*1.5),y+Math.sin(q)*(r+7-b*1.5),b<2?'#ffffff':'#ffe794')}}
      const b=k-45;for(const s of[-1,1]){puff(p,b,X+s*32,GY,13,BC.snow,s+3);puff(p,b-2,X+s*48,GY,9,BC.snow,s+7)}ring(p,b,X,GY+2,24,86,BC.snow,.2,10);bits(p,b,X,GY-6,26,BC.snow,{sp:4.4,up:2.4,seed:3,life:13});for(const d of[1,5,9])ring(p,b-d,X+1,G-71,14,62,C.gold,1,9);star(p,b-2,X-1,G-70,11,C.gold)}
    if(mv==='idle'){const t=k%84;for(const s of[44,50]){const b=t-s;if(b>=0&&b<3)for(const a of[-50,0,50]){const q=rad(a+180);line(p,X-9+Math.cos(q)*(3+b*2),NK+Math.sin(q)*(3+b*2),X-9+Math.cos(q)*(5+b*2),NK+Math.sin(q)*(5+b*2),'#ffffff')}}glint(p,t-54,X+13,G-50,4,C.gold);bits(p,t-53,X,NK+12,10,BC.snow,{sp:1.6,up:1.2,seed:6,life:7})}
    if(mv==='rewind'){const s=S_OF(k),second=k>=46,q=second?AIM(Math.min(18,s)):ROLL(s),b=k-52;
      if(s>=2&&(second?k<52:!!q)){const g=s<9?ss((s-1)/7):1,a=s<9?-s*s*4:-(92-q[0])*3.4-324,W=wheel(a);if(g<1){for(const[i,j,c]of W)p(q[0]+i*g,q[1]+j*g,c)}else{if(k>=48)for(let j=-15;j<=15;j+=3){const x=q[0]+Math.sqrt(260-j*j)-2;line(p,x,q[1]+j,x+9+fxRand(j+20,k)*20,q[1]+j,j%2?'#ffe794':C.brass[1+(j+15)%2])}putAt(p,W,q[0],q[1])}
        if(s<9&&!second)for(let i=0;i<3;i++)bits(p,(k+i*3)%7,q[0]+12,GY-2,5,BC.snow,{sp:2.6,up:1.6,seed:i+(k>>2),life:7,dir:1})}
      // the tracks it leaves in the snow, which are gone again when it has not been there yet
      if((q||s>=20)&&k<72)for(let x=92+(k>62?-(k-62)*5:0);x>(s>=13&&!second?66:q?q[0]:66);x-=5)if(s>9){p(x,GY+2,'#8f9ad0');p(x+1,GY+2,'#8f9ad0');p(x,GY+3,'#a9b2e0')}
      if(!second){smash(p,s-20,6,GY-20,F);puff(p,s-13,66,GY,8,BC.snow,2);if(k>=36&&k<45&&k%2)for(let i=0;i<9;i++)line(p,20+i*20,8+fxRand(i,k)*70,30+i*20,8+fxRand(i,k)*70,'#8a68c0')}
      if(b>=0){star(p,b,HX+4,GY-22,28,C.gold);smash(p,b,HX+4,GY-18,F);ring(p,b,HX+4,GY+2,14,78,BC.snow,.22,11);ring(p,b,HX+4,GY-20,12,54,C.gold,1,8);for(const v of[-1,1])puff(p,b,HX+4+v*26,GY,13,BC.snow,v+3);bits(p,b,HX+4,GY-20,34,BC.snow,{sp:5,up:3,seed:9,life:16})}
      puff(p,k-34,X-20,GY,9,BC.snow,1);puff(p,k-34,X+20,GY,9,BC.snow,4)}
    if(mv==='strike'){for(let i=0;i<4;i++){const h=handAt(i,k),t=STRUCK(i),b=k-t;if(h&&!(i===3&&k>=t-1&&k<47)){const S=spear(SL,h[2]);for(const[a,c,q]of S)if(!(i===2&&h[1]+c>GY+3)||k<11||k>54)p(Math.round(h[0])+a,Math.round(h[1])+c,q)}
        const[ax,ay]=AT[i],ex=DX+ax*[0,24,0,24][i],ey=DY+ay*[30,0,28,0][i];glint(p,b,ex,ey,8,C.gold);if(b>=0&&b<6)ring(p,b,ex,ey,3,17,C.gold,1,6);if(i===2)puff(p,b,DX,GY+1,8,BC.snow,2)}
      const b=k-46;if(b>=0){star(p,b,DX,DY+2,32,C.gold);ring(p,b,DX,DY,DR,74,C.gold,1,9);ring(p,b,DX,GY+2,16,82,BC.snow,.22,11);for(const v of[-1,1])puff(p,b,DX+v*26,GY,13,BC.snow,v+3);
        if(b<13)for(let i=0;i<24;i++){const q=i/24*TAU_+.1,r=DR+b*(2.4+fxRand(i,3)*2),x=DX+Math.cos(q)*r,y=DY+Math.sin(q)*r+b*b*.1,a=q+b*.4;if(b>8&&i%2)continue;for(let m=-3;m<=3;m++)p(x+Math.cos(a)*m,y+Math.sin(a)*m,b<4?'#ffffff':i%2?'#ffe794':'#8fa8f0')}bits(p,b,DX,DY+6,34,C.gold,{sp:5,up:2.8,seed:9,life:16})}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){star(p,k,X-12,G-44,13,C.gold);bits(p,k,X-8,G-44,22,C.gold,{sp:4,up:1.6,seed:2,life:13});bits(p,k,X-8,G-40,16,BC.snow,{sp:3.4,up:2,seed:5,life:13})}
    if(mv==='escape'){const b=k-22;if(k>=17&&k<23){const y=NK+(k-17)*4;p(X,y,'#ffffff');p(X+1,y,'#ffffff');p(X,y+1,'#ffffff');p(X,y-2,'#c6d4f6')}glint(p,k-22,X,G-18,4,BC.snow);
      for(const d of[3,8,13]){ring(p,b-d,X+1,G-71,14,66,C.gold,1,10)}
      // the clock hands fall, and are only snow
      for(let i=0;i<4;i++){const u=k-27-i,h=[[-42,-40],[41,-42],[-30,-20],[41,-26]][i];if(u>=0&&u<9){const y=Math.min(GY-1,G+h[1]+u*u*.8),S=spear(LEN[i],[-120,-62,120,68][i]);for(const[a,c,q]of S)if(y+c<GY+2&&fxRand(a+30,c+30)>u/9)p(X+h[0]+a,y+c,q)}bits(p,u-5,X+h[0],GY-6,12,BC.snow,{sp:2,up:1.6,seed:i,life:11})}
      for(let i=0;i<5;i++)puff(p,k-26-i*2,X-20+i*10,GY+1,6,BC.snow,i);
      for(const[t,r]of[[42,9],[44,8],[46,10],[48,9]]){puff(p,k-t,X-24+(t-42)*2,GY,r,BC.snow,t);puff(p,k-t,X+24-(t-42)*2,GY,r,BC.snow,t+1)}
      const z=k-50;puff(p,z,X,G-14,17,BC.snow,3);star(p,z,X,G-16,12,C.gold);bits(p,z,X,G-16,22,C.gold,{sp:3.6,up:2.4,seed:7,life:13});
      const e=k-58;if(e>=0&&e<7)for(const s of[-1,1])for(let i=0;i<2;i++){const r=13+i*4+(k%2);for(let a=-34;a<=34;a+=5){const q=rad(a+(s>0?0:180));p(X-1+Math.cos(q)*r,G-20+Math.sin(q)*r,i?'#f0b84a':'#ffe794')}}
      for(let j=0;j<5;j++){puff(p,k-68-j*5,X+(j+1)*17,GY,4,BC.snow,j)}}
  };
}
