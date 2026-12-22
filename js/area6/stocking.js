'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Stocking caterpillar: one long knitted stocking that got tired of waiting to be filled and went out to fill itself. The white cuff is
// its mouth, the buttons are its eyes (they never matched), and whatever it has swallowed goes down the inside as a bump you can watch.
{
  const W0=208,H0=112,X0=128,G0=104,R_=Math.PI/180;
  const C={red:['#741636','#b82440','#e4484c','#ff8a74'],green:['#114a44','#1f7a5c','#3fae72','#96e29a'],white:['#8a8cc0','#c4c8ea','#eef0ff','#ffffff'],gold:['#8a5218','#d09028','#f8cc58','#fff2b0'],blue:['#23306e','#3a5cb4','#62a0ec','#b8e4ff'],pink:['#7c2a68','#c04c96','#f084b8','#ffc8dc'],
    hole:['#2a0c28','#481436','#6e2044','#902c50'],steel:['#5a5e94','#9aa0cc','#d4dcf4','#ffffff']};
  const mix=(a,b,t)=>a+(b-a)*t,mod=(a,n)=>((a%n)+n)%n,cl=(v,a,b)=>v<a?a:v>b?b:v;
  // a smooth line through the points, cut into steps of about a pixel: [x,y,s,nx,ny]
  const line=P=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c,n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*1.5));for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}o.push(P[P.length-1].slice(0,2));
    let s=0;return o.map((p,i)=>{const a=o[Math.max(0,i-1)],b=o[Math.min(o.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;if(i)s+=Math.hypot(p[0]-o[i-1][0],p[1]-o[i-1][1]);return[p[0],p[1],s,-(b[1]-a[1])/l,(b[0]-a[0])/l]})};
  // the line it lies along, from the cuff (the mouth, left) to the toe (right); the numbers are from the middle of its foot, up is minus
  const POSE={
    rest:[[-30,-37],[-19,-39],[-9,-31],[-4,-18],[6,-10],[21,-9],[36,-9],[50,-9]],
    up:[[-31,-41],[-20,-43],[-9,-35],[-4,-20],[6,-10],[21,-9],[36,-9],[50,-9]],
    down:[[-32,-31],[-21,-34],[-10,-29],[-5,-17],[6,-10],[21,-9],[36,-9],[50,-9]],
    arch:[[-28,-33],[-18,-36],[-8,-29],[-3,-18],[4,-14],[14,-22],[25,-18],[32,-9]],
    rear:[[-8,-66],[2,-70],[13,-63],[15,-46],[8,-30],[8,-14],[22,-9],[40,-9]],
    lunge:[[-78,-46],[-62,-50],[-44,-44],[-28,-32],[-14,-18],[4,-10],[22,-9],[40,-9]],
    over:[[-90,-13],[-90,-27],[-87,-42],[-73,-54],[-51,-48],[-26,-26],[2,-10],[30,-9]],
    lift:[[-86,-46],[-82,-58],[-71,-67],[-54,-65],[-37,-53],[-18,-30],[4,-10],[30,-9]],
    gulp:[[-36,-52],[-24,-55],[-12,-47],[-5,-30],[4,-14],[18,-9],[34,-9],[48,-9]],
    back:[[-14,-50],[-3,-54],[8,-46],[10,-30],[14,-14],[26,-10],[40,-9],[54,-9]],
    curl:[[-16,-30],[-8,-37],[2,-33],[4,-20],[10,-12],[22,-9],[35,-9],[46,-9]]};
  const WID=[8.5,8.5,8.4,8.6,9.4,9.2,9,7.4];
  const lerpC=(a,b)=>'#'+[1,3,5].map(i=>Math.round((parseInt(a.slice(i,i+2),16)*.55+parseInt(b.slice(i,i+2),16)*.45)).toString(16).padStart(2,'0')).join('');
  const SOFT={};for(const k of['red','green','white','gold','blue'])SOFT[k]=C[k].map((c,i)=>i?lerpC(c,C[k][i-1]):c);
  const NAME=new Map(['red','green','white','gold','blue'].map(k=>[C[k],SOFT[k]]));
  // a button: two rims, four holes (which wander when it looks about), and an eyelid of knitting
  const BUT=(S,x,y,r,R,mood,look=[-1,0])=>{const o=[],lid={half:-1,sleepy:1,angry:-2}[mood];for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d>r+.35)continue;const L=mood==='angry'?j-i*.7<-1.5:lid!=null&&j<=lid;o.push([x+i,y+j,L?C.red[j<-r+1.5?3:2]:mood==='shut'?C.red[d>r-.8&&j>0?1:2]:d>r-.75?R[i+j<0?3:1]:d>r-1.6?R[1]:R[2]])}
    S.part(o,1);const k='#241038',[a,b]=look;if(mood==='shut'){S.part(Array.from({length:r*2-1},(_,i)=>i-r+1).map(i=>[x+i,y+1+(Math.abs(i)<r-1?1:0),k]))}
    else if(mood==='x')S.part([-2,-1,0,1,2].flatMap(i=>[[x+i,y+i,k],[x+i,y-i,k]]));else S.part([[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,j])=>[x+i+a,y+j+b,k]).filter(q=>!(lid!=null&&q[1]-y<=lid&&mood!=='angry')));
    if(lid!=null&&mood!=='angry')S.part(Array.from({length:r*2+1},(_,i)=>[x+i-r,y+lid+(0),k]).filter(q=>Math.hypot(q[0]-x,lid)<=r+.3))};
  // a ball of wool, turned by a (degrees). The strands run three ways, as they do when it is wound by hand
  const wool=(S,x,y,r,a=0)=>{const c=Math.cos(a*R_),q=Math.sin(a*R_),o=[];for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){if(i*i+j*j>(r+.3)**2)continue;const u=(i*c+j*q)/r,v=(-i*q+j*c)/r,g=v<-.28+.3*u?0:u>.22-.2*v?1:2,d=[u*.35+v+Math.cos(u*2)*.3,u-v*.35+v*v*.3,u*.7+v*.75-u*u*.3][g]*r+40,m=mod(d,3.2),n=Math.floor(d/3.2)+g*2,z=-(i*.5+j*.78)/r;
      let t=z>.6?3:z>-.1?2:z>-.62?1:0;const R=n%5===0?C.white:n%7===3?C.green:C.red;o.push([x+i,y+j,m<.9?(t?SOFT.red[t]:C.red[0]):R[t]])}S.part(o,1)};
  const gift=(S,x,y,w,h,R,B,a=0)=>{const o=[],c=Math.cos(a*R_),q=Math.sin(a*R_),n=Math.ceil(Math.hypot(w,h));for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const u=i*c+j*q,v=-i*q+j*c;if(Math.abs(u)<=w/2&&Math.abs(v)<=h/2)o.push([x+i,y+j,Math.abs(u)<1.1||Math.abs(v)<.8?B[2]:v<-h/2+1.6?R[3]:u>w/2-2?R[1]:R[2]])}
    S.part(o,1);S.part([[-3,-2],[-2,-3],[-2,-2],[-1,-1],[0,-1],[1,-1],[2,-2],[2,-3],[3,-2]].map(([i,j])=>{const u=i,v=j-h/2;return[x+u*c-v*q,y+u*q+v*c,B[i<0?3:2]]}),0)};
  const yarn=(S,a,m,b,wv=0)=>{const o=[],n=Math.ceil((Math.hypot(m[0]-a[0],m[1]-a[1])+Math.hypot(b[0]-m[0],b[1]-m[1]))*1.4);for(let i=0;i<=n;i++){const t=i/n,q=1-t,w=wv*Math.sin(t*22)*Math.sin(t*3.14);o.push([q*q*a[0]+2*q*t*m[0]+t*t*b[0],q*q*a[1]+2*q*t*m[1]+t*t*b[1]+w,C.red[mod(i,5)<3?2:1]])}S.part(o,1)};
  function draw(p){
    const{pose='rest',to=null,x=0,y=0,open=.35,eyes='open',look=0,bumps=[],from=0,till=1,wob=0,ph=0,feet=1,squash=0,tongue=0,ribbon=0,lash=0,ball=null,knit=0,band=0,ww=0,thread=0,gifts=null,noBody=0}=p,S=pxSheet(W0,H0),X=X0+x,G=G0-1-y;
    let P=POSE[pose];if(to)P=P.map((a,i)=>[0,1].map(q=>mix(a[q],POSE[to[0]][i][q],to[1])));if(p.pts)P=p.pts;
    P=P.map((a,i)=>[a[0]*(1-squash*.02)+Math.sin(i*1.4+ph)*wob,a[1]*(1-squash*.03)+Math.cos(i*1.7+ph)*wob]);
    const L=line(P.map(a=>[X+a[0],G+a[1]])),n=L.length,T=L[n-1][2],o=[],wid=s=>{const u=s/T*(WID.length-1),i=Math.min(WID.length-2,Math.floor(u));let w=mix(WID[i],WID[i+1],u-i);if(s>T-8)w*=Math.sqrt(Math.max(.05,1-((s-T+8)/8.6)**2));for(const[c,r]of bumps)w+=r*Math.exp(-(((s/T-c)*T/7)**2));return w};
    const at=(u,d=0)=>{const q=L[cl(Math.round(u*(n-1)),0,n-1)];return[q[0]+q[3]*d,q[1]+q[4]*d]};
    if(gifts)for(const g of gifts)gift(S,X0+g[0],G0-1-g[1],g[2],g[3],C[g[4]],C[g[5]],g[6]||0);
    // little mitten feet along the bottom
    if(feet&&!noBody)for(const[u,l]of[[.6,0],[.74,1],[.9,0]]){if(u<from||u>till)continue;const q=at(u,0),lift=p.step?(mod(p.step+l,2)?3:0):0;if(q[1]>G-24)S.blob([[q[0]-2,G-1-lift,4.6,3,C.green],[q[0]+2,G-2-lift,3,2.4,C.green]],1)}
    // the knitting: V after V, in stripes, with a darker heel and toe and one patch
    const last=Math.floor(n*till);
    for(let i=Math.ceil(n*from);i<last;i++){const q=L[i],s=q[2],w=wid(s),back=T-s;for(let d=-w;d<=w;d+=.5){const z=-(q[3]*d*.62+q[4]*d*.82)/w;let t=z>.62?3:z>-.12?2:z>-.68?1:0;
        const a=Math.abs(mod(d+20,4)-2),k=mod(s+a*.9,3)<1&&t<3;
        const st=mod(s-9,17),toe=back<11,heel=s>T*.42&&s<T*.6&&d*(q[3]*.3+q[4])>w*.15&&q[1]>G-30;let R=toe?C.green:heel?C.green:st<6?C.white:st>10.5&&st<12.5?C.green:C.red;
        if(s>T*.66&&s<T*.66+9&&Math.abs(d+2)<4.6){const e=s-T*.66<1||s-T*.66>8||Math.abs(d+2)>3.8;R=e?C.gold:C.blue;if(e)t=mod(Math.round(s+d),3)===0?0:2}
        if(q[1]+q[4]*d<=G+.6)o.push([q[0]+q[3]*d,q[1]+q[4]*d,k?NAME.get(R)[t]:R[t]])}}
    if(!noBody)S.part(o,1);
    if(till<1&&till>0){const q=at(till-.005),w=wid(T*till),h=[];for(let d=-w;d<=w;d+=.5)for(let e=-2;e<=2;e+=.5)if((d/w)**2+(e/2.2)**2<=1)h.push([q[0]+L[last-1][3]*d+L[last-1][4]*e,q[1]+L[last-1][4]*d-L[last-1][3]*e,C.hole[1]]);S.part(h,1)}
    if(from>0&&!noBody){const i0=Math.ceil(n*from),q=L[i0];if(q){const w=wid(q[2]),e=[];for(let d=-w;d<=w;d+=.5)e.push([q[0]+q[3]*d,q[1]+q[4]*d+(mod(Math.round(d+w),3)?0:-1),C.white[3]]);S.part(e)}}
    // the cuff: a thick roll of white wool round a dark way in
    if(from<=0&&!p.nocuff){const q=L[0],e=L[Math.min(n-1,5)],ax=q[0]-e[0],ay=q[1]-e[1],l=Math.hypot(ax,ay)||1,ux=ax/l,uy=ay/l,ww0=10+open*3.4+ww,m=2.4+open*6,cx=q[0]+ux*1,cy=q[1]+uy*1,h=[];
      const ro=[],N=26;for(let i=0;i<N;i++){const a=i/N*6.283,px=Math.cos(a)*ww0,pz=Math.sin(a)*m,X1=cx-uy*px+ux*pz,Y1=cy+ux*px+uy*pz;ro.push([X1,Y1,Math.sin(a)])}
      const tuft=(a)=>S.blob(a.map(([X1,Y1])=>[X1,Y1,3.5,3.4,C.white]),1,(i,j,t)=>t>0&&mod(i*3+j*5,7)===0?C.white[t-1]:null);
      {const b=L[Math.min(n-1,9)],u=b[4]>0?-1:1,x0=b[0]+b[3]*u*8,y0=b[1]+b[4]*u*8;for(const k of[0])S.part(Array.from({length:40},(_,i)=>i/40*6.283).flatMap(a=>[2.6,3.4].map(r=>[x0-ux*3+Math.cos(a)*r*.8,y0-4+Math.sin(a)*r*1.3,C.gold[Math.sin(a)<-.2?3:2]])),1)}
      tuft(ro.filter(r=>r[2]<=.1).concat([1,2,3].flatMap(k=>[-1,-.5,0,.5,1].map(d=>[cx-ux*(k*1.8+1)-uy*d*ww0*.86,cy-uy*(k*1.8+1)+ux*d*ww0*.86,0]))));
      for(let a=-ww0+1.5;a<=ww0-1.5;a+=.5)for(let b=-m+.6;b<=m-.4;b+=.5)if((a/(ww0-1.5))**2+(b/(m-.4))**2<=1)h.push([cx-uy*a+ux*b,cy+ux*a+uy*b,C.hole[b>m*.45?3:b>0?1:0]]);S.part(band?h.map(([a,b,c],i)=>[a,b,C.white[mod(Math.round(a)*3+Math.round(b)*5,7)===0?1:2]]):h,0);
      if(tongue||ribbon){const b=[];for(let i=0;i<=ribbon+tongue;i+=.5)for(let d=-1.6;d<=1.6;d+=.5)b.push([cx+ux*i-uy*(d+2),cy+uy*i+ux*(d+2)+i*i*.04,C.gold[d<-.4?3:d<.8?2:1]]);S.part(b,1)}
      tuft(ro.filter(r=>r[2]>.1));
      // the buttons: one blue, one gold and too big
      if(eyes)for(const[d,s0,r,R]of[[8.4,.5,4,C.blue],[2.6,8,5,C.gold]].slice(0,p.count==null?2:p.count)){const e=L[cl(Math.round((15+s0)/T*(n-1)),0,n-1)],w=e[4]>0?-d:d;BUT(S,Math.round(e[0]+e[3]*w),Math.round(e[1]+e[4]*w),eyes==='wide'?r+1:r,R,eyes,look||[-1,0])}}
    // two needles, going like anything, at the row that is being knitted
    if(knit){const q=L[cl(Math.ceil(n*from),0,n-1)],x0=q[0]-2,y0=q[1]-1;for(const e of[-1,1]){const a=(e<0?-128:-62)*R_+(knit%2?e:-e)*.2,l=34;S.limb([x0-Math.cos(a)*9,y0-Math.sin(a)*9],[x0+Math.cos(a)*l,y0+Math.sin(a)*l],1.6,2.6,C.steel,1);S.blob([[x0+Math.cos(a)*(l+1),y0+Math.sin(a)*(l+1),3.2,3.2,e<0?C.gold:C.blue]],1)}}
    if(ball){const[bx,by,br,ba]=ball,x1=X0+bx,y1=G0-br-by;if(thread){const q=L[cl(Math.ceil(n*from),0,n-1)];yarn(S,[x1+(q[0]<x1?-2:2),y1-br+1],[(x1+q[0])/2,Math.min(y1-br,q[1])-thread],[q[0],q[1]],p.loose||0)}
      wool(S,x1,y1,br,ba);const T1=(a,r)=>[x1+Math.cos((a+ba)*R_)*r,y1+Math.sin((a+ba)*R_)*r];
      if(p.stuck)for(const[a,w,h,c,b]of p.stuck){const q=T1(a,br+1);gift(S,q[0],q[1],w,h,C[c],C[b],a+ba+90)}
      if(p.be)for(const[a,d,r,R]of[[-150,.5,4,C.blue],[-62,.42,5,C.gold]].slice(0,p.bn||2)){const q=T1(a,br*d);BUT(S,Math.round(q[0]),Math.round(q[1]),r,R,p.be,look||[-1,0])}
      if(p.cap){const q=T1(-90,br-1);const a=ba*R_,o=[];for(let j=-9;j<=2;j++)for(let i=-9;i<=9;i++){const w=Math.sqrt(Math.max(0,1-(j/9.5)**2))*8.5;if(Math.abs(i)>w)continue;const z=-(i*.5+j*.6)/9;o.push([q[0]+i*Math.cos(a)-j*Math.sin(a),q[1]+i*Math.sin(a)+j*Math.cos(a),j>0?C.white[z>0?3:2]:mod(j+Math.abs(mod(i,4)-2),3)===0?SOFT.green[z>.3?3:2]:C.green[z>.5?3:z>-.2?2:1]])}S.part(o,1)}}
    if(p.fly){const[fx,fy,fa]=p.fly,o=[],c=Math.cos(fa*R_),q=Math.sin(fa*R_);for(let j=-9;j<=2;j+=.7)for(let i=-9;i<=9;i+=.7){const w=Math.sqrt(Math.max(0,1-(j/9.5)**2))*8.5;if(Math.abs(i)<=w)o.push([X0+fx+i*c-j*q,G0-fy+i*q+j*c,C.green[-(i*.5+j*.6)/9>.3?3:2]])}S.part(o,1)}
    for(let q=G0+3;q<H0;q++)S.g[q].fill(null);return S.done();
  }
  const roll=(x0,x1,r)=>(x1-x0)/r/R_; // how far a ball turns when it rolls from x0 to x1
  const SWAY=(n,q)=>Array.from({length:n},(_,i)=>[q(i),1]);
  const IN={pose:'over',dx:-22,open:.7,band:1,ww:8,eyes:'shut'};
  const HELD=[[{...IN,open:1,ww:10,squash:2,eyes:'wide',bumps:[[.05,9],[.16,8]]},2],[{...IN,bumps:[[.05,9],[.19,9]]},3],[{...IN,eyes:'half',bumps:[[.04,12],[.16,6]],wob:.8,ph:1},2],[{...IN,eyes:'wide',bumps:[[.08,6],[.19,12]],wob:.8,ph:3},2],[{...IN,eyes:'half',bumps:[[.04,11],[.17,7]],wob:.8,ph:5},2],[{...IN,bumps:[[.06,9],[.16,9]],squash:4},2]];
  const LEFT=[[-4,5,10,9,'blue','gold',0],[17,6,12,11,'green','red',0],[38,5,9,9,'gold','red',0]];
  const M=MONSTERS.stocking={draw,w:W0,h:H0,x:X0,g:G0,land:18,gone:66,moves:{
    // a ball of wool rolls in, two needles go for it like anything, and there is a stocking: toe first, mouth last
    arrive:[...[88,66,46,27,10,-4,-15,-24,-30,-33].map((x,i)=>[{noBody:1,nocuff:1,feet:0,ball:[x,[0,3,5,4,1,0,2,2,0,0][i],14,roll(-33,x,14)]},1]),[{noBody:1,nocuff:1,feet:0,ball:[-33,0,14,-6]},2],[{noBody:1,nocuff:1,feet:0,from:.985,knit:1,ball:[-33,0,14,0],thread:4},2],
      ...SWAY(22,i=>{const u=(i+1)/22;return{from:Math.max(.0,.97*(1-u**1.25)),nocuff:1,feet:u>.4?1:0,step:i,knit:i,ball:[-33-Math.max(0,u-.7)*34+(i%2),i%3===0?2:0,Math.round(14-u*10.5),-i*47],thread:12+i%2*5}}),
      [{eyes:null,open:.9,squash:-3},2],[{count:1,eyes:'wide',open:.5},4],[{count:2,eyes:'wide',open:.5,look:[-1,0]},3],[{eyes:'shut',open:0,squash:3},2],[{pose:'gulp',eyes:'shut',open:1},4],[{pose:'gulp',to:['rest',.5],eyes:'sleepy',open:.6},1],[{to:['down',.4],eyes:'half',open:.1},2],[{},3]],
    // something it swallowed comes back up to have a look round, and is sent down again
    idle:[[{},5],[{to:['arch',.12]},1],[{to:['arch',.26],step:1},2],[{to:['arch',.12]},1],[{bumps:[[.9,2]]},2],...[.84,.77,.7,.62,.54].map((c,i)=>[{bumps:[[c,4]],eyes:i>2?'wide':'open',look:i>2?[1,1]:0},2]),...[.45,.36,.27].map((c,i)=>[{bumps:[[c,4.5]],eyes:'wide',look:[1,i?0:1],open:.2},1]),[{bumps:[[.16,5]],eyes:'wide',open:0,ww:2,look:[0,0]},2],[{bumps:[[.07,4]],eyes:'wide',open:.1,ww:2,ribbon:7},2],[{bumps:[[.07,4]],eyes:'wide',open:.15,ww:2,ribbon:13},4],
      [{bumps:[[.07,4]],eyes:'half',open:.1,ww:2,ribbon:13,look:[-1,0]},4],[{bumps:[[.07,4]],eyes:'half',open:.1,ww:2,ribbon:13,look:[1,0]},5],[{bumps:[[.12,5]],eyes:'shut',open:0,ww:1,to:['up',.3]},2],...[.24,.36,.5,.64].map(c=>[{bumps:[[c,4.5]],eyes:'shut',open:0},1]),[{bumps:[[.8,3]],eyes:'half',open:0},2],[{eyes:'wide',open:.55,ww:1},2],[{eyes:'half',open:.05},6],[{eyes:'half'},4]],
    // up it rears, down it comes, over the student as far as the boots. Then it does what a stocking does with whatever is in it
    attack:[[{to:['back',.4],eyes:'half',look:[-1,0]},1],[{pose:'back',eyes:'half',ribbon:7,open:.3},3],[{pose:'back',to:['rear',.6],eyes:'angry',open:.8,step:1},1],[{pose:'rear',eyes:'angry',open:1.1,ribbon:9},4],[{pose:'rear',eyes:'angry',open:1.1,ribbon:6,wob:.8,ph:2},3],[{pose:'rear',eyes:'angry',open:1.2,ribbon:9,wob:.8,ph:5},3],[{pose:'rear',to:['back',.3],eyes:'angry',open:1.3},1],[{pose:'lift',dx:-12,eyes:'angry',open:1.5,ww:4},1],[{pose:'over',to:['lift',.35],dx:-20,eyes:'angry',open:1.4,ww:7},1],...HELD,
      [{pose:'lift',dx:-16,eyes:'x',open:1.5,ww:4,squash:-2},2],[{pose:'gulp',to:['lift',.25],dx:-6,eyes:'wide',open:.6},1],[{pose:'gulp',eyes:'shut',open:0,squash:3},3],[{to:['up',.5],eyes:'half',open:0},5],[{eyes:'half'},3]],
    // folded up like a concertina, with a hiccup
    hurt:[[{pose:'back',dx:8,eyes:'x',open:1.2,squash:9,wob:1.6,ph:1},2],[{pose:'curl',dx:13,eyes:'x',open:.2,squash:5,bumps:[[.5,3]]},4],[{pose:'curl',to:['rest',.5],dx:7,eyes:'wide',open:0,ww:2,bumps:[[.12,4]]},2],[{to:['curl',.2],dx:2,eyes:'half',open:.6},2],[{},1]],
    // a loose end. Row after row it comes undone and winds itself up, and what is left at the end is a ball, very surprised, in a small green hat
    escape:[[{pose:'back',dx:8,eyes:'x',open:1.2,squash:9,wob:1.6,ph:1},2],[{pose:'curl',dx:10,eyes:'x',open:.2,squash:5},3],[{to:['up',.4],eyes:'wide',open:.2,ball:[-44,0,3,0],thread:3},3],[{to:['down',.5],eyes:'wide',open:.1,look:[-1,1],ball:[-44,0,3,20],thread:2},5],[{pose:'gulp',eyes:'wide',open:1.2,ball:[-43,1,4,60],thread:9},2],
      ...SWAY(24,i=>{const u=(i+1)/24,r=Math.round(4+Math.sqrt(u)*11),f=.02+.93*u;return{from:f,step:i+1,ball:[-42+u*4+(i%2),i%2?1:0,r,i*51],thread:14-u*4+(i%2)*4,loose:3,gifts:LEFT.map((g,n)=>f>[.5,.66,.84][n]?g:null).filter(Boolean),bn:i>2?2:1,be:i>0?'wide':null}}).map((q,i)=>i<24?q:q),
      ...[0,1,2,3].map(i=>[{noBody:1,nocuff:1,ball:[-38,0,15,0],be:'wide',look:[1,-1],fly:[[24,34],[2,50],[-18,54],[-34,46]][i].concat(-30-i*90),gifts:LEFT},1]),[{noBody:1,nocuff:1,ball:[-38,0,15,0],be:'shut',cap:1,gifts:LEFT},2],[{noBody:1,nocuff:1,ball:[-38,0,15,0],be:'wide',cap:1,gifts:LEFT},3],[{noBody:1,nocuff:1,ball:[-38,0,15,0],be:'wide',look:[1,1],cap:1,gifts:LEFT},3],[{noBody:1,nocuff:1,ball:[-40,0,15,-8],be:'half',cap:1,gifts:LEFT},2],
      ...[-36,-31,-24,-15,-4,9,24,41,60,82].map((x,i)=>{const at=[-14,7,28],A=j=>roll(-38,at[j],15);return[{noBody:1,nocuff:1,ball:[x,i%3===2?2:0,15,roll(-38,x,15)],be:'wide',cap:1,gifts:LEFT.filter((g,j)=>x<at[j]),stuck:LEFT.map((g,j)=>x>=at[j]?[60-A(j),g[2],g[3],g[4],g[5]]:null).filter(Boolean)},1]}),[{noBody:1,nocuff:1,dx:140,feet:0},3]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,F=(a,b)=>fxRand(a,b);
    // ends of wool, curling as they fly
    const lint=(t,X,Y,n,seed,sp=2.4,life=22)=>{if(t<0||t>life)return;for(let i=0;i<n;i++){const a=F(i,seed)*6.283,v=sp*(.4+F(i,seed+1)*.8),X1=X+Math.cos(a)*v*t*(1-t/60),Y1=Math.min(G+2+i%4,Y+Math.sin(a)*v*t-t*.9+t*t*.09),R=[C.red,C.red,C.white,C.green][i%4],n1=t>life-6?3:7;for(let q=0;q<n1;q++)p(X1+q*.7-2,Y1+Math.sin(q*1.1+t*.5+i)*1.6,R[q%3?2:3])}};
    const box=(X,Y,R,B)=>{for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++)p(X+i,Y+j,Math.abs(j)===3||Math.abs(i)===4?R[0]:i===0||j===0?B[2]:j<-1?R[3]:R[2]);for(const i of[-2,-1,1,2])p(X+i,Y-4-Math.abs(i)%2,B[2])};
    if(mv==='arrive'){for(let i=0;i<8;i++)puff(p,k-i-1,x+[88,66,46,27,10,-4,-15,-24][i]+8,G,4,FX_C.snow,i);puff(p,k-9,x-40,G,5);
      star(p,k-12,x+46,G-10,7,FX_C.ice);if(k>=14&&k<36){const u=(k-13)/22,X=x+48-78*u**1.4,Y=G-12-26*Math.max(0,u-.45)*1.8;if(k%2)for(const s of[-1,1])for(let i=0;i<3;i++)p(X+s*(6+i),Y-10-i,'#ffffff');lint(k-20,X,Y,4,3,1.4,14);lint(k-28,X,Y,4,5,1.4,14)} // click clack
      // the needles have somewhere else to be
      for(const e of[-1,1]){const t=k-36;if(t<0||t>16)continue;const X=x-30+e*(6+t*3.4),Y=G-46-t*8+t*t*.16,a=(e<0?-128:-62)*R_+e*t*.7;for(let i=-9;i<30;i++)for(const w of[0,1])p(X+Math.cos(a)*i+w,Y+Math.sin(a)*i,C.steel[w?1:i>10?3:2]);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<6)p(X+Math.cos(a)*31+i,Y+Math.sin(a)*31+j,(e<0?C.gold:C.blue)[j<0?3:2])}
      puff(p,k-36,x-32,G-38,7,W1,3);lint(k-36,x-30,G-38,8,9);star(p,k-38,x-17,G-46,5,FX_C.ice);star(p,k-42,x-12,G-38,6,FX_C.gold)}
    if(mv==='idle'){const c=k%LOOP,t=c-BURP;if(t>=0&&t<12)for(const[q,s]of[[0,2],[5,1]]){const X=x-42-t*1.3-q,Y=G-40-t*.8-q*.6;if(t>8&&(t+q)%2)continue;for(let a=0;a<6.28;a+=.5)p(X+Math.cos(a)*(s+t*.12),Y+Math.sin(a)*(s+t*.12),'#ffffff')}} // excuse me
    if(mv==='attack'){puff(p,k-5,x+36,G,4);puff(p,k-16,x+18,G,6);puff(p,k-16,x-2,G,5,FX_C.snow,4);const s=k-18;
      if(s>=0&&s<12){const l=HELD.reduce((a,[q,n])=>(a.t<=s&&(a.q=q),a.t+=n,a),{t:0,q:HELD[0][0]}).q;for(const[i,j,c]of front(l))p(x+l.dx-X0+i,G-G0+j+2,c)
        ring(p,s,H+34,G-1,4,20,FX_C.snow,.3);puff(p,s,H+18,G,6);puff(p,s,H+52,G,6,FX_C.snow,3);
        if(s>3&&s%4<2)for(const[X,Y,e]of[[H+10,G-34,-1],[H+58,G-30,1],[H+12,G-18,-1]])for(let i=0;i<4;i++)p(X+e*i,Y-i*(e<0?1:.4),'#ffffff')}
      // and out comes the student: wrapped, with a bow on
      const u=k-30;lint(u,H+36,G-30,14,21,3);star(p,u,H+40,G-34,11,FX_C.gold);
      if(u>=0&&u<27){const f=u>20?(u-20)*(u-19):0,X=H+36+(u<2?-2:0),Y=G-1+f,B=C.gold,ink='#4a2410';if(!(u>23&&u%2)){
        // round the middle, and down the front
        for(const[i0,i1,j0,j1]of[[0,3,-17,-4],[-10,9,-12,-9]])for(let j=j0-1;j<=j1+1;j++)for(let i=i0-1;i<=i1+1;i++){const out=i<i0||i>i1||j<j0||j>j1;if(out&&(i0===0?j>-13&&j<-8||j<j0||j>j1:i<i0||i>i1))continue;p(X+i,Y+j,out?ink:i0===0?B[i===0?3:i===3?1:2]:B[j===j0?3:j===j1?1:2])}
        // the bow, on top: two fat loops, two tails, a knot
        const by=Y-37-(u===1?4:u===2?2:u===4?-1:0),L=[];for(const e of[-1,1]){for(let j=-6;j<=5;j++)for(let i=0;i<=12;i++){const w=i<9?1.6+i*.5:6*Math.sqrt(Math.max(0,1-((i-8.5)/3.6)**2)),c=-i*.16;if(Math.abs(j-c)<=w)L.push([e*i,j-1,Math.hypot(i-7.5,(j-c)*1.5)<2.6?B[0]:j-c<-w*.3?B[3]:j-c>w*.45?B[1]:B[2]])}for(let i=0;i<6;i++)for(const w of[0,1,2])L.push([e*(1+i*.9)+w-1,2+i,B[w===2?1:2]])}
        for(let j=-3;j<=2;j++)for(let i=-2;i<=2;i++)L.push([i,j-1,Math.abs(i)===2||j===2?B[1]:j<-1?B[3]:B[2]]);
        for(const[i,j]of L)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(X+1+i+a,by+j+b,ink);for(const[i,j,c]of L)p(X+1+i,by+j,c)}}
      glint(p,k-34,H+48,G-42,4,FX_C.gold);glint(p,k-38,H+24,G-34,3,FX_C.gold)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){lint(k,x-6,G-34,12,31,2.8);const t=k-6;if(mv!=='escape'&&t>=0&&t<18){const X=x-34-t*1.9,Y=t<10?G-34-t*3+t*t*.62:G-3-Math.abs(Math.sin((t-10)*.5))*5;if(t<14||t%2)box(Math.round(X),Math.round(Y),C.blue,C.gold);star(p,t,x-30,G-36,6,FX_C.snow)}}
    if(mv==='escape'){const u=k-15;if(u>=0&&u<24)for(let i=0;i<3;i++)lint((u*3+i*7)%10,x-30+u*3,G-16-Math.max(0,20-u*2),3,i+40+Math.floor(u/3),1.6,10);[24+3,24+7,24+11].forEach((t,i)=>puff(p,k-t,x+LEFT[i][0],G,4,FX_C.snow,i));
      puff(p,k-43,x-38,G-32,5,FX_C.snow,8);glint(p,k-46,x-30,G-46,3,FX_C.gold);
      const X=[-36,-31,-24,-15,-4,9,24,41,60,82],r=k-53;X.forEach((a,i)=>puff(p,r-i,x+a-10,G,4,FX_C.snow,i+3)); // and the last of the thread goes after it, snaking over the snow
      if(r>=0&&r<18){const a=x-44+Math.max(0,r-6)**2*1.5,b=Math.min(202,x+X[Math.min(9,r)]);for(let i=a;i<b;i++){const Y=G+2+Math.sin(i*.24+r*.4)*1.7;p(i,Y,C.red[i%6<3?2:1]);p(i,Y+1,C.red[0])}}}
  }};
  // the front of the stocking, to go over the student: worked out once for each picture of it
  const seen=new Map(),front=q=>{let l=seen.get(q);if(!l){l=[];draw(q).forEach((r,j)=>r.forEach((c,i)=>{if(c&&i<X0-40)l.push([i,j,c])}));seen.set(q,l)}return l};
  const W1=C.white;let LOOP=0,BURP=0;for(const[q,n]of M.moves.idle){if(q.open===.55)BURP=LOOP;LOOP+=n}
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
