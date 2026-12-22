'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The old boiler: the iron furnace that has heated every bath in town for ninety years. One eye is its pressure gauge, so
// everybody can see its temper, the other is the little window on the fire, and its nose is a tap that drips. The guests dry
// their towels on its arm. It is not angry with the student, only worried about the water getting cold.
{
  const C={iron:['#1b1a38','#33355e','#565d8e','#97a6d0'],copper:['#6e2f2a','#b3592c','#e58b45','#ffd09a'],brass:['#7d4a1a','#c98a2a','#ffc94a','#fff2b0'],red:['#7c1f35','#c2353f','#ee5f50','#ffa88a'],
    dial:['#b9a88e','#e6d8bc','#fff6e0','#ffffff'],cloth:['#8f9fd0','#cbd8f2','#f4f8ff','#ffffff'],fire:['#c22a1e','#ff6a1f','#ffb02e','#fff0a0'],hot:['#5a1a36','#a62a30','#e4572c','#ffae4a','#ffe08a'],
    rubber:['#7a1f3b','#c43a4f','#f0706b','#ffb8a5'],knit:['#a08cc8','#dccdf0','#f6edff','#ffffff'],ice:['#3a5596','#6f9bd0','#a9d2ee','#e2f5fd'],smoke:['#77709c','#aaa3c8','#d6d0e8','#f3f0fb'],steam:['#a9b8dc','#d3def2','#f1f6fe','#ffffff'],
    snow:['#8f97cc','#c3c8e8','#ebecfb','#ffffff'],ink:'#120f28'};
  const IRON=new Map(C.iron.map((c,i)=>[c,i])),WARM=new Set([...C.rubber,...C.knit,C.ink]),X0=149,cold={};
  const chill=c=>cold[c]||(cold[c]=IRON.has(c)?C.ice[IRON.get(c)]:'#'+[1,3,5].map((i,k)=>Math.round(parseInt(c.slice(i,i+2),16)*.6+[176,212,246][k]*.4).toString(16).padStart(2,'0')).join(''));
  // a length of pipe: lit along its upper left
  const tube=(T,a,b,w0,w1,R,sep)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;let nx=-uy,ny=ux;if(nx*-.6+ny*-.8<0){nx=-nx;ny=-ny}const w=Math.max(w0,w1)/2+1,o=[];
    for(let y=Math.floor(Math.min(a[1],b[1])-w);y<=Math.max(a[1],b[1])+w;y++)for(let x=Math.floor(Math.min(a[0],b[0])-w);x<=Math.max(a[0],b[0])+w;x++){const t=((x-a[0])*ux+(y-a[1])*uy)/L;if(t<-.02||t>1.02)continue;const s=((x-a[0])*nx+(y-a[1])*ny)/((w0+(w1-w0)*t)/2);if(Math.abs(s)>1)continue;
      o.push([x,y,R[s>.78?2:s>.25?3:s>-.35?2:s>-.8?1:0]])}return T.part(o,sep)};
  const wheel=(T,x,y,r,a)=>{const o=[];for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d>r+.4)continue;let c=null;if(d>r-2.6)c=C.red[i+j<-r*.5?3:i+j<r*.45?2:d>r-.8?0:1];else for(let q=0;q<4;q++){const b=rad(a+q*90);if(Math.abs(-i*Math.sin(b)+j*Math.cos(b))<1&&i*Math.cos(b)+j*Math.sin(b)>=0)c=C.red[j<0?2:1]}if(d<2.6)c=C.brass[i+j<-1?3:i+j<2?2:1];if(c)o.push([x+i,y+j,c])}return T.part(o,1)};
  const size=p=>{const rx=28+p.sq*.8+p.fat,ry=27-p.sq*.9+p.fat*.8,cy=BG_-p.rise-7-ry+p.fat*.5;return{rx,ry,cy,top:cy-ry-1}};
  // where a point of the body is on the picture, once it leans
  const spot=(p,x,y)=>{const a=rad(p.lean),X=X0+p.ox,G=BG_-p.rise;return[X+(x-X)*Math.cos(a)-(y-G)*Math.sin(a),G+(x-X)*Math.sin(a)+(y-G)*Math.cos(a)]};
  function boiler(p){
    const{ox,rise,sq,fat,lean,door,glow,heat,pr,eyes,al,ar,wl,wr,lid,feet,frost,bottle,tw,fl,chat,mound,gone}=p;
    const S=bossSheet();if(gone)return S.done();
    const X=X0+ox,G=BG_-rise,B=bossSheet(),{rx,ry,cy,top}=size(p);
    // three cast-iron feet with claws
    const foot=(d,l)=>{const fx=X+d*(1+fat*.012),fy=G-l,hy=Math.min(cy+ry*.62,fy-6);tube(S,[fx-d*.18,hy],[fx,fy-3],10,6,C.iron,1);S.blob([[fx-1,fy-2,6.4,3.4,C.iron]],1);for(const i of[-6,-3,0])S.part([[fx+i,fy,C.iron[3]],[fx+i,fy-1,C.iron[2]]])};
    foot(4,0);foot(20,feet[1]);foot(-19,feet[0]);
    const arm=(s,h,a,T)=>{const sh=[X+s*(rx-3),cy-5],hd=[X+h[0],G+h[1]],hug=Math.abs(h[0])<rx-2,el=hug?[X+s*(rx+5),(sh[1]+hd[1])/2+7]:[hd[0]-s*(Math.abs(h[0])>40?0:-3),sh[1]];
      tube(T,sh,el,7,7,C.iron,1);T.blob([[el[0],el[1],4.4,4.4,C.iron]],1);tube(T,el,hd,7,7,C.iron,0);
      const f=(q,u,w)=>{const c=[q[0]+(u[0]-q[0])*w,q[1]+(u[1]-q[1])*w],l=Math.hypot(u[0]-q[0],u[1]-q[1])||1,n=[(u[0]-q[0])/l*1.3,(u[1]-q[1])/l*1.3];tube(T,[c[0]-n[0],c[1]-n[1]],[c[0]+n[0],c[1]+n[1]],10,10,C.copper,1)};
      f(sh,el,.12);f(el,hd,.35);wheel(T,hd[0],hd[1],8,a);return[sh,el]};
    const front=ar[0]<rx-2;if(!front)arm(1,ar,wr,B);
    // the hat: a brim, a tall pipe with a copper band, and a lid that lifts when it puffs
    const hx=X+3,hy=top+1;B.blob([[hx,hy+2,17,5,C.iron]],1);tube(B,[hx,hy+1],[hx+1.5,hy-17],18,17,C.iron,1);tube(B,[hx+.2,hy-1],[hx+.6,hy-5],19,19,C.copper,1);tube(B,[hx+1.3,hy-15],[hx+1.5,hy-17.5],20,20,C.iron,1);
    for(const d of[-7,0,7])B.part([[hx+d,hy-3,C.brass[3]]]);
    {const q=hy-18-lid;if(lid>1)for(const d of[-6,8])tube(B,[hx+1+d,hy-17],[hx+1+d,q],2,2,C.iron,0);pxPoly(B,[[hx-10,q],[hx+13,q],[hx+4,q-6],[hx,q-6]],a=>C.iron[a<hx-2?3:a<hx+5?2:1],1);B.blob([[hx+2,q-7,2,2,C.brass]],1)}
    // the belly: riveted plates and two hoops
    B.blob([[X,cy,rx,ry,C.iron],[X,cy-ry*.72,rx*.68,ry*.36,C.iron,1]],1,(a,b,t)=>{const u=(a-X)/rx,v=(b-cy)/ry;if(Math.abs(u)>1)return null;const e=Math.sqrt(1-u*u);
      for(const h of[-.5,.56]){const d=(v-(h+.13*e))*ry;if(Math.abs(d)<2.1){const ph=Math.asin(u)*6.5+.5,on=Math.abs(ph-Math.round(ph))<.17;return on&&d<.4&&d>-1.6?C.iron[3]:on&&d<1.5&&d>0?C.iron[0]:C.iron[Math.min(3,Math.max(1,t))]}if(Math.abs(d)<3.1)return C.iron[Math.max(0,t-1)]}
      const s=Math.asin(u)*2.2+.4,q=(s-Math.round(s))*rx*.45*e;if(Math.round(s)&&v>-.3&&v<.52){if(Math.abs(q)<.55)return C.iron[Math.max(0,t-1)];if(Math.abs(q-2.4)<.6&&Math.round(b-cy+60)%6===0)return C.iron[Math.min(3,t+1)]}
      if(t===0&&u>.93*Math.sqrt(Math.max(0,1-v*v))-.03&&v>-.6&&v<.8)return C.iron[1];return null});
    // the fire door is its mouth. It is hinged along the bottom, so it drops open like a jaw
    const mx=Math.round(X-8),my=Math.round(cy+ry*.36)+Math.round(chat),mw=13,mh=7;
    const F=(a,b)=>{const u=(b-(my-mh))/(mh*2),n=Math.sin(a*.9+fl*1.3)*.18+Math.sin(a*.43-fl*.9)*.16;if(glow<.08)return u>.7&&(a+b)%3===0?'#4a3a52':'#241c38';const v=u+n+glow*.45-.35;const i=v>.82?3:v>.52?2:v>.28?1:0;return u>.74&&(Math.round(a)*5+Math.round(b)*3)%7<2?'#7a1a20':C.fire[Math.min(i,glow>.3?3:1)]};
    const frame=[];for(let b=-mh-3;b<=mh+2;b++)for(let a=-mw-3;a<=mw+3;a++){const top2=Math.max(0,Math.abs(a)-mw*.45)*.5;if(b<-mh-3+top2||Math.abs(a)>mw+2)continue;frame.push([mx+a,my+b,C.copper[a+b*2<-16?3:a+b*2<6?2:1]])}B.part(frame,1);
    const inn=[];for(let b=-mh;b<=mh;b++)for(let a=-mw;a<=mw;a++){if(b<-mh+Math.max(0,Math.abs(a)-mw*.45)*.5)continue;inn.push([mx+a,my+b,F(mx+a,my+b)])}B.part(inn,1);
    if(door<.12){ // shut: an iron door with a grate that grins
      const o=[];for(const[a,b]of inn){const i=a-mx,j=b-my,slot=j>-4&&j<4&&Math.abs(i)<mw-1&&((i+60)%5)<2.5;if(!slot)o.push([a,b,C.iron[j<-mh+2?3:i<-mw+2?3:j>mh-2||i>mw-2?0:(j===4||((i+60)%5)<3.5&&j>-4&&j<4)?1:2]])}B.part(o,0);B.part([[mx+mw-1,my-5,C.brass[3]],[mx+mw-2,my-5,C.brass[2]]])}
    else{ // open: teeth along the top, and the door lies out in front like a tongue
      for(let i=-10;i<=10;i+=5)B.shard(mx+i,my-mh,6,4,90,C.iron,1);
      const dl=6+door*Math.max(8,Math.min(17,G-my-mh)),sl=door*9;pxPoly(B,[[mx-mw,my+mh],[mx+mw,my+mh],[mx+mw-sl+3,my+mh+dl],[mx-mw-sl-3,my+mh+dl]],(a,b)=>{const v=(b-my-mh)/dl;return v>.86?C.iron[3]:Math.abs((a+v*sl-mx)%6)<1?C.iron[0]:glow>.2?(v<.3?C.fire[1]:v<.55?C.hot[1]:C.iron[1]):C.iron[1]},1)}
    // the brass tap for a nose
    const ny0=Math.round(cy-ry*.13);tube(B,[X-9,ny0],[X-15,ny0+.5],5,5,C.brass,1);tube(B,[X-15,ny0-1],[X-15,ny0+5],5,4,C.brass,1);B.part([[X-14,ny0-4,C.brass[2]],[X-15,ny0-4,C.brass[3]],[X-16,ny0-4,C.brass[3]],[X-13,ny0-4,C.brass[1]],[X-15,ny0-3,C.brass[2]],[X-14,ny0-3,C.brass[1]]]);
    // left eye: the window on the fire. right eye: the pressure gauge, whose needle is where it looks
    const ex=Math.round(X-20),ey=Math.round(cy-ry*.42),gx=Math.round(X+3),gy=Math.round(cy-ry*.44),shut=eyes==='shut'||eyes==='happy',K=[C.ink,C.ink,C.ink,C.ink];
    B.blob([[ex,ey,6.6,7,C.brass]],1);B.blob([[ex,ey,4.6,5,glow>.08?[C.fire[1],C.fire[1],C.fire[2],C.fire[3]]:['#3a3558','#3a3558','#5a5680','#7d7aa4']]],0);
    B.blob([[gx,gy,12,12,C.brass]],1);{const o=[];for(let b=-10;b<=10;b++)for(let a=-10;a<=10;a++){const d=Math.hypot(a,b);if(d>9.6)continue;let q=Math.atan2(b,a)*180/Math.PI;if(q<120)q+=360;const v=(q-150)/240;o.push([gx+a,gy+b,d>6.8&&v>.72&&v<=1.02?C.red[d>8.4?1:2]:d>7.6&&v>=0&&v<=.72&&Math.abs(v*8-Math.round(v*8))<.13?'#5a4a68':a+b>9?C.dial[1]:C.dial[2]])}B.part(o,0)}
    if(!shut){const q=rad(150+pr*240);B.limb([gx-Math.cos(q)*2.6,gy-Math.sin(q)*2.6],[gx+Math.cos(q)*8.4,gy+Math.sin(q)*8.4],eyes==='wide'?3:3.6,1.4,K,0);
      if(eyes==='hurt'){for(const[x,y,r]of[[ex,ey,4],[gx,gy,7]]){const o=[];for(let i=-r;i<=r;i++)for(const w of[0,1])o.push([x+i+w,y+i*.8,C.ink],[x+i+w,y-i*.8,C.ink]);B.part(o,0)}}
      else{const r=eyes==='wide'?2.2:3.2,lk=eyes==='wide'?0:1;B.blob([[gx-lk,gy,r,r,K]],0).part([[gx-lk-1,gy-1,'#ffffff'],[gx-lk,gy-1,'#ffffff']]);
        B.blob([[ex-1,ey,eyes==='wide'?1.6:2.4,eyes==='wide'?1.6:2.6,K]],0).part([[ex-2,ey-1,'#ffffff']])}
      // iron lids: they come down like a cap over each eye
      const l=eyes==='angry'?[.36,.24]:eyes==='sad'?[.3,-.2]:eyes==='sleepy'?[.5,0]:eyes==='wide'||eyes==='hurt'?null:[.2,.05];
      if(l)for(const[x,y,r,s]of[[ex,ey,6.6,1],[gx,gy,12,-1]]){const o=[];for(let b=-r-1;b<=r;b++)for(let a=-r-1;a<=r+1;a++){if(Math.hypot(a,b)>r+1)continue;const e=-r+l[0]*2*r-a*l[1]*s*(s>0?-1:1);if(b<=e)o.push([x+a,y+b,C.iron[b>e-1.2?0:b<-r+3?3:2]])}B.part(o,1)}
    }else for(const[x,y,r]of[[ex,ey,6.6],[gx,gy,12]]){const o=[];for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){if(Math.hypot(a,b)>r)continue;o.push([x+a,y+b,C.iron[a+b*1.4<-r*.9?3:a+b<r*.5?2:1]])}B.part(o,1);const e=[],n=Math.round(r*.62);for(let i=-n;i<=n;i++){const v=eyes==='happy'?Math.abs(i)*.55-n*.4:n*.35-Math.abs(i)*.45;e.push([x+i,y+v,C.ink],[x+i,y+v+1,C.ink])}B.part(e,0)}
    if(bottle){ // a rubber hot-water bottle in a knitted cover, held tight
      const bx=X-10,by=my+1;tube(B,[bx,by-13],[bx,by-18],6,8,C.rubber,1);B.blob([[bx,by+1,13,12,C.knit,1],[bx,by-9,7,5,C.knit]],1,(a,b,t)=>Math.abs(Math.round(b)-by-1)<2?C.rubber[2]:((Math.round(b)+Math.round(a)%2)%3===0&&t>0)?C.knit[t-1]:null);B.map(['.w.w.','wwwww','wwwww','.www.','..w..'],{w:C.rubber[1]},bx-2,by-8)}
    if(front)arm(1,ar,wr,B);
    const[a,b]=arm(-1,al,wl,B);
    // a guest's towel, drying on the arm
    if(!bottle){const tx=(a[0]*.3+b[0]*.7),ty=a[1]*.3+b[1]*.7-4,o=[];for(let i=-6;i<=6;i++){for(let j=0;j<=21;j++){const s=tw*(j/21)*(j/21)*9+Math.sin(j*.3+tw*3)*Math.abs(tw)*1.2,f=Math.sin(i*.9+j*.12);if(j===21&&i%2)continue;let c=C.cloth[f>.3?3:f>-.5?2:1];if(j===17)c='#3f63b8';if(j<4&&j>1)c=C.cloth[j===3?1:3];o.push([tx+i+s,ty+j,c])}}B.part(o,1);
      B.map(['..b..b..b..','.b..b..b...','.b..b..b...','..b..b..b..','b.b..b..b.b','b.........b','bb.......bb','.bbbbbbbbb.'],{b:'#3f63b8'},Math.round(tx-5+tw*3),Math.round(ty+7))}
    // onto the picture, leaning; red hot from the bottom up, or white with frost from the top down
    const g=S.g,h=B.g,ca=Math.cos(rad(-lean)),sa=Math.sin(rad(-lean)),edge=G-94+96*frost;
    for(let y=1;y<111;y++)for(let x=1;x<199;x++){let c;if(!lean)c=h[y][x];else{const u=Math.round(X+(x-X)*ca-(y-G)*sa),v=Math.round(G+(x-X)*sa+(y-G)*ca);c=h[v]&&h[v][u]}
      if(!c)c=g[y][x];if(!c)continue;
      if(heat>0&&y>top-2&&Math.abs(x-X)<rx+3){const i=IRON.get(c),v=i===undefined?0:heat*1.35-(cy+ry-y)/(ry*2)+Math.sin(x*.4+y*.2)*.04;if(v>.04)c=C.hot[y>cy+ry*.86?Math.min(i,2):i+(v>.95?1:0)]}
      if(frost>0&&!WARM.has(c)){const e=edge+Math.sin(x*.55)*3+((x*7+y*3)%5)-2;if(y<=e)c=e-y<2.5?'#ffffff':(x*3+y*5)%29===0?'#ffffff':chill(c)}
      g[y][x]=c}
    if(frost>0)for(const[a2,b2,l]of[[-14,-62,5],[-10,-62,9],[-5,-61,6],[16,-61,8],[20,-60,5],[-39,-36,5],[34,-37,7],[39,-37,5],[-15,-12,6],[-4,-8,8],[2,-8,5],[14,-11,7]])if(G+b2<edge-4&&!(bottle&&Math.abs(a2)>30))for(let j=0;j<Math.min(l,(edge-G-b2)*.4);j++)for(let i=0;i<(j<l*.5?3:j<l*.8?2:1);i++)S.part([[X+a2+i,G+b2+j,i?C.ice[2]:'#ffffff']]);
    // buried in a heap of snow, which it melts
    if(mound>.02){const m=mound,w=.72+m*.28,L=[[0,0,24,30,3],[-6,-28,22,30,2],[9,-22,24,26,1],[-25,-6,19,24,4],[25,-8,20,24,3],[-36,2,14,14,6],[37,2,13,16,6],[-13,0,17,17,8],[13,2,18,15,8]];
      S.blob(L.map(([a,b,q,r,z])=>[X-1+a*w,BG_+2+b*m,q*w,Math.max(2,r*m+2),C.snow,z*.8]),1,(a,b,t)=>(Math.round(a)*5+Math.round(b)*9)%43===0?C.snow[Math.max(0,t-1)]:null)}
    const O=clipGround(S).done();if(mound>.02)for(let x=0;x<200;x++)O[BG_+2][x]=null;return O;
  }
  const B0={ox:0,rise:0,sq:0,fat:0,lean:0,door:0,glow:.5,heat:0,pr:.15,eyes:'on',al:[-46,-46],ar:[37,-20],wl:0,wr:0,lid:0,feet:[0,0],frost:0,bottle:0,tw:0,fl:0,chat:0,mound:0,gone:0,dx:0,y:0,size:1};
  const HIT={ox:8,lean:11,door:.8,lid:9,eyes:'hurt',glow:.9,pr:.9,tw:1.1,al:[-38,-62],ar:[40,-46],wl:120,wr:-120,fl:3};
  const HUG={bottle:1,al:[-21,-27],ar:[8,-22],glow:0,pr:0,eyes:'happy'};
  const puffing=(k,n)=>{const q=k%n;return q<2?5:q<4?2:0};
  MONSTERS.boiler=boss4(boiler,B0,{
    // the snow slides off a roof and buries it; only the hat is left, and the hat begins to puff
    arrive:[[{gone:1,mound:1,size:.01},5],[{mound:1.04,glow:0,pr:0,eyes:'shut',sq:2},3],[{mound:.96,glow:0,pr:0,eyes:'shut'},7,3],[{mound:.93,glow:.2,pr:0,eyes:'shut',lid:6},2,1],[{mound:.84,glow:.2,pr:0,eyes:'shut'},6,3],[{mound:.8,glow:.5,pr:.1,eyes:'shut',lid:8},2,1],[{mound:.62,glow:.7,pr:.2,eyes:'shut'},6,4],
      [k=>({mound:.62-k*.075,glow:1.1,pr:.3+k*.03,eyes:'sleepy',heat:.35,lid:puffing(k,4),chat:k%2,fl:k}),8,2],[{mound:0,glow:1,pr:.7,eyes:'wide',sq:-3,lid:9,al:[-46,-60],ar:[42,-52],wl:200,wr:-200,heat:.2},4,2],[{sq:4,eyes:'angry',pr:.4,wl:180,wr:-180},4,2,'in'],[{eyes:'angry',wl:180,wr:-180},6,3],[{wl:180,wr:-180},4,3]],
    // a joint starts to hiss; it looks, reaches for the valve, turns it off, and is very pleased with itself
    idle:[[(k,u)=>{const b=Math.sin(u*TAU_*3),his=k>=22&&k<42,turn=k<31?0:k<40?(k-31)/9:1;return{sq:b*.9,lid:puffing(k+60,24),fl:k*.7,glow:.55+Math.sin(k*.8)*.08,tw:Math.sin(u*TAU_*2)*.22+(his?wob(k>>1,.12):0),
      pr:his?.3+Math.sin(k*1.3)*.05:.15+Math.sin(u*TAU_*2)*.03,eyes:k>=22&&k<31?'wide':k>=31&&k<41?'angry':k>=43&&k<58?'happy':[8,9,66].includes(k)?'shut':'on',ar:k>=24&&k<42?[40,-38+Math.sin(turn*9)*2]:k>=42&&k<46?[38,-28]:[37,-20+b*.6],wr:-Math.floor(turn*8)*45,wl:his?wob(k,3):0,al:[-46,-46-b*.6],chat:0}},72,2]],
    // it breathes in until the fire roars, drops its door, and heaves the whole firebox out across the snow
    coals:[[{lean:4,sq:2,eyes:'shut',al:[-44,-40]},4,3],[(k,u)=>({lean:5+u*4,fat:u*4,glow:.6+u*1.2,heat:u*.5,pr:.15+u*.55,eyes:'angry',al:[-42,-56-u*4],ar:[42,-40-u*8],wl:u*90,wr:-u*90,chat:k%2,fl:k}),11,2],
      [{lean:9,fat:3,sq:2,door:1,glow:1.9,heat:.5,pr:.8,eyes:'angry',al:[-42,-62],ar:[43,-50],lid:3,fl:12},2,1,'in'],[k=>({lean:10,fat:3,door:1,glow:1.9,heat:.5,pr:.8+wob(k,.03),eyes:'angry',al:[-42,-62],ar:[43,-50],fl:14+k*2}),5],
      [{lean:-13,ox:-7,sq:3,fat:-2,door:1,glow:1.9,heat:.3,pr:.9,eyes:'angry',al:[-52,-26],ar:[41,-54],tw:-1.2,fl:24},2,2,'in'],[k=>({lean:-13+(k>8?k-8:0),ox:-7,sq:2,fat:-2,door:1,glow:1.7-k*.09,pr:.8-k*.03,eyes:'angry',al:[-52,-26+wob(k,.6)],ar:[41,-54],tw:-1+k*.12,fl:26+k*2}),13],
      [{lean:2,door:.7,glow:.5,eyes:'sleepy'},4,4],[{sq:3,door:0,eyes:'shut',glow:.4},3,1,'in'],[{sq:-2,lid:7,eyes:'happy',glow:.4},5,2],[{},5,4]],
    // every valve shut. It swells and rattles, the rivets go, and then so does it
    blow:[[(k,u)=>({eyes:'sleepy',wl:-u*270,wr:u*270,al:[-46,-48+wob(k,1)],ar:[39,-24+wob(k+1,1)],sq:u*2}),9,2],[(k,u)=>({wl:-270,wr:270,fat:u*8,heat:u*1.05,pr:.15+u*.85+(k>8?wob(k,.03):0),glow:.5+u,eyes:k>5?'wide':'on',ox:k>6?wob(k,.4+u*1.2):0,chat:k%2,al:[-46-u*4,-42+u*4],ar:[44,-26],tw:wob(k,.1+u*.2),fl:k,sq:-u}),18,2],
      [k=>({wl:-270,wr:270,fat:8,sq:7,heat:1.1,pr:1,glow:1.6,eyes:'shut',ox:wob(k,1),al:[-50,-30],ar:[45,-20]}),4,2],[(k,u)=>({wl:-270,wr:270,rise:Math.pow(u,1.3)*122,fat:0,sq:-7,heat:.9,pr:1,glow:1.4,eyes:'wide',al:[-40,-12],ar:[38,-8],tw:-1,size:.01}),4,1],[{gone:1,rise:122,ox:-104,size:.01},11],
      [(k,u)=>({ox:-104,rise:104*(1-u*u),fat:2,sq:-5,heat:.5,pr:.6,glow:1,eyes:'wide',al:[-38,-70],ar:[36,-70],tw:1,lid:7,size:.01}),4,0],[{ox:-104,sq:12,heat:.4,pr:.5,eyes:'shut',al:[-46,-22],ar:[42,-16],size:.01},2,0],[k=>({ox:-104,sq:9-k,heat:.3,pr:.4,eyes:'angry',al:[-46,-24],ar:[42,-18],size:.01}),5,2],
      [(k,u)=>({ox:-104+104*u,rise:Math.sin(u*Math.PI)*38,sq:-3,pr:.3,lean:Math.sin(u*Math.PI)*-10,eyes:'on',al:[-42,-20],ar:[38,-14],tw:-.8,size:.01}),9],[{sq:8,eyes:'shut',lid:8,al:[-46,-34],ar:[38,-16]},3,1],[{sq:-2,eyes:'happy',lid:3},5,3],[{},5,4]],
    hurt:[[HIT,5,1],[{ox:2,lean:-4,lid:0,door:0,pr:.5,eyes:'wide',tw:-.6,sq:2},4,3],[{},4,3]],
    // the fire goes out. Frost comes down over it from the hat, and it goes home hugging a hot-water bottle
    escape:[[HIT,5,1],[(k,u)=>({glow:k%4<2?.6*(1-u):.12,pr:.4*(1-u),eyes:'wide',lid:k===3||k===8?4:0,sq:u*3,al:[-46,-46+u*14],fl:k}),12,3],[(k,u)=>({glow:0,pr:0,eyes:'sad',frost:u*1.02,sq:3,chat:k%2,ox:wob(k,u*.9),al:[-46,-32],ar:[36,-14]}),15,2],[k=>({glow:0,pr:0,eyes:k<5?'sad':'wide',frost:1.02,sq:3,chat:k%2,ox:wob(k,1),al:[-46,-32],ar:[36,k<5?-14:-30]}),8],
      [{...HUG,frost:.95,sq:-1},3,2],[(k,u)=>({...HUG,frost:.95-u*.3,sq:1,lean:Math.sin(u*TAU_)*3}),11,2],[(k,u)=>{const q=k/4*Math.PI,l=Math.sin(q);return{...HUG,frost:.65,dx:104*Math.pow(u,1.2),lean:l*5,feet:[Math.max(0,l)*5,Math.max(0,-l)*5]}},24,2],[{gone:1,size:.01},2]]
  },{hits:{coals:29,blow:50},shake:{arrive:5,coals:22,blow:50},gone:76});
  MONSTERS.boiler.base=B0;

  // ---- what the moves throw about: chimney smoke, glowing coals, popped rivets, one great jet of steam
  const at=(mv,k)=>{const l=MONSTERS.boiler.moves[mv];return l[Math.max(0,Math.min(l.length-1,Math.floor(k)))][0]};
  const cloud=(p,x,y,r,u,R,seed)=>{if(u>=1||r<.6)return;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d>r||fxRand(Math.round(x+i)*31+Math.round(y+j)*7,seed)<(u-.45)*1.9)continue;p(x+i,Math.min(GY+2,y+j),R[i+j*1.4<-r*.7?3:i+j<r*.3?2:i+j<r*1.1?1:0])}};
  // one puff out of the hat: it rolls up and away, growing
  const chuff=(p,k,x,y,r,seed,R=C.smoke)=>{if(k<0||k>16)return;const u=k/16;for(let i=0;i<4;i++){const a=fxRand(i,seed)*6.3;cloud(p,x+k*1.1+Math.cos(a)*r*(.4+u),y-k*1.5-r*.4+Math.sin(a)*r*(.3+u*.7),r*(.55+u*.6)*(.7+fxRand(i,seed+1)*.4),u,R,seed+i)}};
  const hiss=(p,k,x,y,a,len,seed,wide=.34)=>{if(k<0)return;const L=Math.min(len,k*7+5);for(let i=0;i<L;i++){const w=.8+i*wide;for(let d=-w;d<=w;d+=.8){const n=fxRand(Math.floor((i-k*5)/4)*13+Math.round(d*.8),seed),u=i/len;if(n<(u-.35)*1.1)continue;p(x+Math.cos(a)*i-Math.sin(a)*d,Math.min(GY+2,y+Math.sin(a)*i+Math.cos(a)*d),C.steam[Math.abs(d)<w*.4||n>.7?3:Math.abs(d)<w*.8?2:1])}}};
  const lump=(p,x,y,r,a,cool,seed)=>{const c=Math.cos(a),s=Math.sin(a),q=1.1+fxRand(seed,4)*.25;for(let j=-Math.ceil(r)-1;j<=r+1;j++)for(let i=-Math.ceil(r)-1;i<=r+1;i++){const u=i*c+j*s,v=(-i*s+j*c)*q,d=Math.max(Math.abs(u),Math.abs(v),(Math.abs(u)+Math.abs(v))*.76);if(d>r+.9)continue;
    const l=(-i*.6-j*.8)/r,crust=Math.sin(u*.8+seed)+Math.sin(v*.9+seed*2.3)>.5-cool*1.6;p(x+i,y+j,d>r?'#3a1030':crust?(l>.35?'#8a4a6a':l>-.3?'#54264c':'#341638'):l>.45?'#fff0a0':l>.05?'#ffb02e':l>-.45?'#ff6a1f':'#c22a1e')}};
  const mark=(p,x,w)=>{for(let i=-w;i<=w;i++)for(let j=0;j<4;j++)if((i/w)**2+((j-1.5)/2)**2<1)p(x+i,GY+j,'#8f93c8')};
  const rivet=(p,k,x,y,a,seed)=>{if(k<0||k>13)return;const X=x+Math.cos(a)*k*7,Y=y+Math.sin(a)*k*6+k*k*.45;if(Y>GY+2)return;for(let q=1;q<4;q++)p(X-Math.cos(a)*q*3,Y-Math.sin(a)*q*2-q*.5*k*.2,q<2?'#ffe08a':'#ff9a4a');for(let j=-1;j<=2;j++)for(let i=-1;i<=2;i++)if(Math.hypot(i-.5,j-.5)<1.9)p(X+i,Y+j,i+j<1?C.iron[3]:C.iron[1])};
  const plip=(p,k,x,y)=>{if(k<0)return;const Y=y+k*k*.55;if(Y<GY-1){p(x,Y,'#8fd6ff');p(x,Y+1,'#ffffff');p(x,Y-1,'#57a8e8')}else{const u=k-Math.sqrt((GY-1-y)/.55);if(u<4)for(const s of[-1,1]){p(x+s*(1+u),GY-u*(3-u)*.8,'#c8ecff');p(x+s*(2+u*1.5),GY+1,'#8fd6ff')}}};
  BOSS_FX.boiler=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,hot=C.fire,hat=q=>{const z=size(q);return spot(q,X0+q.ox+5,z.top-18-q.lid)},P=at(mv,k),[hx,hy]=hat(P);
    if(mv==='arrive'){
      if(k<7)for(let i=0;i<46;i++){const a=fxRand(i,1)*6.3,d=Math.sqrt(fxRand(i,2)),X=X0+Math.cos(a)*d*34*(1-k*.02),Y=-64+Math.sin(a)*d*24+k*24-(i%9===0?26:0);if(Y<GY)cloud(p,X,Y,i%9===0?2+fxRand(i,3)*3:4+(1-d)*7+fxRand(i,3)*2,0,C.snow,i)}
      puff(p,k-5,X0-44,GY,14,BC.snow,1);puff(p,k-5,X0+42,GY,13,BC.snow,2);bits(p,k-5,X0,GY-40,30,BC.snow,{sp:5,up:2.4,seed:3,life:14});ring(p,k-5,X0,GY+2,30,78,BC.snow,.2,9);
      for(const[t,r]of[[15,5],[23,6],[32,5],[36,6],[41,8]]){const q=hat(at('arrive',t));chuff(p,k-t,q[0],q[1]-4,r,t)}
      if(k>=18&&k<42)for(let i=0;i<8;i++){const u=((k*.09+i*.125)%1);cloud(p,X0-42+i*12+Math.sin(u*6+i)*3,GY-24-u*46,3+u*3,u*u,C.steam,i+(k*.09+i*.125|0))}
      if(k>=30&&k<42)for(let i=0;i<6;i++)plip(p,(k+i*5)%9,X0-34+i*13,GY-34+i%3*8);
      star(p,k-39,X0-28,GY-50,8,hot);puff(p,k-43,X0-24,GY,9);puff(p,k-43,X0+24,GY,9,BC.snow,5);bits(p,k-39,X0,GY-20,22,['#8fd6ff','#c8ecff','#ffffff','#ffffff'],{sp:4,up:2,seed:8})}
    if(mv==='idle'){const q=k%72;for(const t of[-12,12,36,60]){const h=hat(at('idle',(t+72)%72));chuff(p,q-t,h[0],h[1]-3,t===36?6:4.5,t+20)}
      plip(p,q-10,X0-15,GY-33);plip(p,q-60,X0-15,GY-33);
      if(q>=22&&q<40){const a=at('idle',q);hiss(p,q-22,X0+42,GY-41,-.75+Math.sin(q)*.06,q<34?22:22-(q-34)*3.4,5,.3)}
      for(let i=0;i<2;i++)glint(p,q-44-i*5,X0+46-i*8,GY-46+i*20,3)}
    if(mv==='coals'){const mx=X0-10,my=GY-24;chuff(p,k-1,hx,hy-3,4,3);
      if(k>=4&&k<20)for(let i=0;i<26;i++){const u=(k*.11+i*.0385)%1,a=2+fxRand(i,2)*2.6,r=54*(1-u)+4,X=mx-4+Math.cos(a)*r,Y=my+Math.sin(a)*r*.7;if(Y<GY)for(let q=0;q<3+u*3;q++)p(X+Math.cos(a)*q,Y+Math.sin(a)*q*.7,u>.6?'#ffb02e':i%2?'#ffffff':'#cbd8f2')}
      star(p,k-15,mx-8,my+10,8,hot);puff(p,k-16,mx-16,GY,7);bits(p,k-15,mx-6,my,14,hot,{sp:2.6,up:2,seed:4});
      // the wave: a crest of coals that rolls all the way across, melting a dark track into the snow
      const w=k-21;if(w>=0&&w<34){const u=Math.min(1,w/8),f=mx-24-u*(mx-24-HX+4),dim=w>9?(w-9)/22:0;
        for(let x=Math.round(f)+4;x<mx-14;x++)for(let j=0;j<4;j++)if(fxRand(x,j+3)>dim*1.1&&(j<3||x%3))p(x,GY+j,w-(mx-24-x)/12<5?(j<2?'#ffb02e':'#ff6a1f'):fxRand(x,9)>.6+dim*.4?'#e4572c':j===0?'#6a3a5a':'#8a6a92');
        const lift=w<9?Math.sin(Math.min(1,w/4+.25)*1.57):Math.max(0,1-(w-8)/4),spread=w>8?Math.min(1,(w-8)/5):0;
        for(let i=21;i>=0;i--){const v=i/21,row=i%3,lag=v*34*(.4+u*.6)+row*2,hgt=[0,8,17][row]*(1-v*.8)*lift,X=f+lag-spread*fxRand(i,8)*18-(1-spread)*hgt*.35,r=3.2+fxRand(i,2)*2.2;if(X>mx-10||fxRand(i,12)<dim)continue;const Y=GY-r+1-hgt-(1-spread)*Math.abs(Math.sin(w*.9+i))*2;
          if(row===2&&w<9)for(let q=2;q<9;q++)if((q+i+w)%3)p(X+q+3,Y-3-q*.5,q<4?'#ffb02e':'#ff6a1f');lump(p,X,Y,r,w*.7+i,Math.max(0,w-8)/24,i)}
        if(w<11)for(let i=0;i<14;i++){const v=fxRand(i,w);p(f+v*40,GY-20-fxRand(i,w+2)*22,hot[1+i%3])}
        for(let i=0;i<5;i++){const v=(w-3-i*1.5)/14;if(v>0&&v<1)cloud(p,mx-34-i*17+v*8,GY-8-v*32,3+v*4,v*v,C.steam,i+3)}}
      star(p,k-29,HX+16,GY-18,17,hot);bits(p,k-29,HX+14,GY-14,30,hot,{sp:4.4,up:2.8,seed:6,life:14});ring(p,k-29,HX+14,GY+2,8,46,hot,.24,8);puff(p,k-30,HX-8,GY,9,C.steam,3);puff(p,k-30,HX+34,GY,8,C.steam,4);
      star(p,k-41,mx,my,7,BC.gold);{const h=hat(at('coals',45));chuff(p,k-44,h[0],h[1]-2,6.5,7)}}
    if(mv==='blow'){
      if(k<9&&k%3===0){glint(p,1,X0-46,GY-56,3);glint(p,1,X0+48,GY-34,3)}
      if(k>=9&&k<30)for(let i=0;i<4;i++){const s=i%2?1:-1,Y=GY-22-i*13,q=(k+i*3)%6;for(let d=0;d<4;d++)p(X0+s*(44+q*1.5)+d*s,Y-d*.5*(q%2?1:-1),k>18?'#ffb02e':'#ffffff')}
      for(const[t,x,y,a]of[[16,-16,-60,-2.4],[20,20,-54,-.7],[23,-30,-20,3.5],[25,8,-14,-1.2],[27,30,-32,-.2]]){star(p,k-t,X0+x,GY+y,6,hot);rivet(p,k-t,X0+x,GY+y,a,t);if(k>=t&&k<31)hiss(p,k-t,X0+x,GY+y,a,13,t,.25)}
      // up it goes: the safety valve is underneath
      const j=k-31;if(j>=0&&j<16){const by=Math.max(-10,GY-Math.pow(Math.min(1,(j+1)/4),1.3)*122),fade=j>5?(j-5)/10:0;for(let y=by-6,n=0;y<GY-3;y+=5,n++){const d=(y-by)/(GY-by+1),r=4+d*8+fxRand(n,5)*3;cloud(p,X0+(fxRand(n,6)-.5)*(6+d*10)+Math.sin(y*.09+j*.35)*fade*9,y-fade*12+j%2,r*(1+fade*.4),fade*.95,C.steam,n)}
        if(j<7)for(let i=0;i<9;i++){const X=X0-11+i*2.8,y0=by+fxRand(i,j)*30;for(let q=0;q<14+fxRand(i,j+3)*22;q++)if(y0+q<GY-8)p(X+(X-X0)*q*.02,y0+q,i%2?'#ffffff':'#d3def2')}
        for(let i=0;i<7;i++){const a=i/6*Math.PI;cloud(p,X0+Math.cos(a)*(14+j*6),GY-Math.sin(a)*4-2,Math.max(1,10-j*.4),j/14,C.steam,i+40)}bits(p,j,X0,GY-6,24,hot,{sp:5,up:2,seed:2})}
      const X=X0-104;if(k>=34&&k<51)mark(p,X,5+Math.min(1,(k-34)/15)*30);
      if(k>=46&&k<50){const y=GY-104*(1-((k-45)/4)**2)-88;for(let i=0;i<8;i++)for(let q=0;q<26;q++)p(X-30+i*9,y-q+i%3*5,q<10?'#ffffff':'#ffd9a0')}
      puff(p,k-50,X-34,GY,14,BC.snow,2);puff(p,k-50,X+36,GY,14,BC.snow,3);ring(p,k-50,X,GY+2,26,86,BC.snow,.22,10);star(p,k-50,X+20,GY-10,18,hot);bits(p,k-50,X+6,GY-10,34,BC.snow,{sp:5.4,up:3,seed:9,life:15});F.crack(p,k-50,X,60,BC.snow);
      if(k>=57&&k<66){const q=at('blow',k),a=X0+q.ox,b=GY-q.rise;mark(p,a,28);if(k>57)hiss(p,3,a+8,b-2,1.2,16,k,.5)}for(let i=0;i<4;i++){const q=at('blow',57+i*2);puff(p,k-57-i*2,X0+q.ox+8,Math.min(GY,GY-q.rise+8),6,C.steam,i)}
      puff(p,k-66,X0-26,GY,11,BC.snow,5);puff(p,k-66,X0+28,GY,11,BC.snow,6);ring(p,k-66,X0,GY+2,26,62,BC.snow,.22,8);{const h=hat(at('blow',66));chuff(p,k-66,h[0],h[1]-2,7,4)}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){bits(p,k,X0-14,GY-44,16,hot,{sp:3.4,seed:2});star(p,k,X0-24,GY-40,9,BC.gold);chuff(p,k,X0+12,GY-84,7,2);if(mv==='stun'&&k>4&&k<22)for(let i=0;i<3;i++){const a=k*.35+i*2.09;glint(p,2,X0+6+Math.cos(a)*24,GY-82+Math.sin(a)*4,2)}}
    if(mv==='escape'){
      for(const[t,r]of[[8,4],[13,3]])chuff(p,k-t,X0+6,GY-82,r,t,['#4a4468','#6a6488','#8d87aa','#aaa6c6']);chuff(p,k-17,X0-14,GY-20,5,9,['#4a4468','#6a6488','#8d87aa','#aaa6c6']);
      if(k>=18&&k<34)for(let i=0;i<12;i++){const u=(k-18-fxRand(i,1)*10)/9;if(u>0&&u<1)glint(p,Math.floor(u*6),X0-36+fxRand(i,2)*76,GY-84+fxRand(i,3)*76,2,FX_C.ice)}
      if(k>=26&&k<41)for(const s of[-1,1])for(let i=0;i<3;i++)for(let d=0;d<5;d++)p(X0+s*(42+(k%2)*2+d*.4),GY-64+i*16+d,d%4<2?'#ffffff':'#a9d2ee');
      puff(p,k-40,X0-10,GY-26,8,C.steam,3);for(let i=0;i<5;i++){const u=((k*.06+i*.2)%1);if(k>42&&k<74)cloud(p,X0+at('escape',k).dx-10+Math.sin(u*7+i)*4,GY-44-u*24,2+u*2.4,u*u,C.steam,i)}
      for(let i=0;i<8;i++)puff(p,k-55-i*3,X0+at('escape',55+i*3).dx-18,GY,5,BC.snow,i)}
  };
}
