'use strict';
// The nine-tailed fox, for the three students with the most damage in each class: nine long tails of thick white fur behind the student, slim at the root,
// full, and ending in a point that curls up. They are soft: they trail behind every step and swing past when it stops. A blue foxfire floats at every point.
// Special: it starts with one tail; the others burst out one after another, each lighting its fire, then all nine draw in and flare wide, and the
// spirit of the great fox looks over the student's shoulder.
(()=>{
  const{PI,rad,clamp,mix,ease,out,back,span,hash,noise,curve}=LegendArt,sin=Math.sin,cos=Math.cos,abs=Math.abs,hyp=Math.hypot,SECS=6.2;
  const FUR=['#5f6cab','#8f9dd2','#b9c5ec','#dfe6fb','#ffffff'],FIRE=['#1c2fae','#2f7cf5','#7fdcff','#f2ffff'];
  // from the back of the fan to the front, so the shorter front ones lie on top. [the angle, how long, which way the tip curls (always up)]
  const TAILS=[[-80,43,-1],[-101,49,1],[-56,39,-1],[-123,51,1],[-32,34,-1],[-146,50,1],[-169,46,1],[-184,38,1],[-112,33,-1]];
  const SNUG=[[-78,37,-1],[-99,38,1],[-55,33,-1],[-119,34,1],[-32,27,-1],[-140,28,1],[-162,23,1],[-180,20,1],[-110,27,-1]]; // the small version stays inside the character's picture
  const BURST=[4,3,6,2,8,0,1,5,7]; // which one comes when, in the special animation
  // ---- nine soft tails. Each is a string of points with weight: the root is held firmly, the tip hardly at all, so every step, jump and blow runs down
  // the tail, arrives late, swings past and settles, and no two tails do it alike. A slow wave, different for each, keeps them alive at rest.
  const N=15,HZ=120,D=1/HZ,REST={open:1,flare:0,grow:()=>1};
  const ROW=Array.from({length:N+1},(_,k)=>{const s=k/N,w=2*PI*mix(3.6,.95,Math.pow(s,.55)),z=mix(.75,.34,s);return{s,bend:sin(s*PI*1.02),cube:s*s*s,free:.06+s*1.05,K:w*w,Z:2*z*w}});
  const SELF=TAILS.map((_,i)=>({f1:1.25+.5*hash(i,3),f2:2.6+.9*hash(i,4),h1:i*2.39,h2:i*4.1,curl:58+26*hash(i,5)}));
  class Tails{
    constructor(x,y,list,t){this.r=[x,y];this.list=list;this.f=list.map(()=>null);this.t=list.map((_,i)=>this.aim(i,t,REST,0).map(([X,Y])=>({x:X,y:Y,vx:0,vy:0})))}
    // the shape a tail would like to take: an S that ends curling up, with two waves travelling to the tip. pull: bent back by a move (the small version)
    aim(i,t,{open,flare,grow},pull=0){const[a0,L0,side]=this.list[i],q=SELF[i],L=L0*Math.max(.04,grow(i))*(1+flare*.12)/N,a=-118+(a0+118)*open*(1+flare*.07+.05*sin(t*1.1)),gust=(noise(t*.45,3)-.5)*8;let x=this.r[0],y=this.r[1];const o=[[x,y]];
      for(let k=1;k<=N;k++){const r=ROW[k],s=r.s,h=(a+side*(-26*r.bend+q.curl*r.cube)+(17*sin(t*q.f1-s*4.4+q.h1)+7*sin(t*q.f2-s*6.5+q.h2)+gust)*r.free-pull*2.5*s)*rad;x+=cos(h)*L;y+=sin(h)*L;o.push([x,y])}
      o.L=L;return o}
    step(t,x,y,how){const R=this.r;R[0]+=(x-R[0])*(1-Math.exp(-26*D));R[1]+=(y-R[1])*(1-Math.exp(-26*D));
      this.t.forEach((p,i)=>{const q=this.aim(i,t,how),L=q.L;p[0].x=R[0];p[0].y=R[1];
        for(let k=1;k<=N;k++){const o=p[k],r=ROW[k];o.vx+=((q[k][0]-o.x)*r.K-o.vx*r.Z)*D;o.vy+=((q[k][1]-o.y)*r.K-o.vy*r.Z)*D;o.x+=o.vx*D;o.y+=o.vy*D}
        // a tail does not stretch: each point keeps its distance from the one before, and its speed follows from where it ended up
        for(let k=1;k<=N;k++){const o=p[k],b=p[k-1],dx=o.x-b.x,dy=o.y-b.y,l=hyp(dx,dy)||1e-6,X=b.x+dx/l*L,Y=b.y+dy/l*L;o.vx+=(X-o.x)/D*.12;o.vy+=(Y-o.y)/D*.12;const v=hyp(o.vx,o.vy);if(v>520){o.vx*=520/v;o.vy*=520/v}o.x=X;o.y=Y}
        const[X,Y]=this.tip(p),f=this.f[i]||(this.f[i]=[X,Y]),m=1-Math.exp(-15*D);f[0]+=(X-f[0])*m;f[1]+=(Y-f[1])*m})}
    tip(p){const e=p[N],b=p[N-2],l=hyp(e.x-b.x,e.y-b.y)||1;return[e.x+(e.x-b.x)/l*.6,e.y+(e.y-b.y)/l*.6-1]}
    // the small version without a clock: simply the shape for this moment
    pose(t,x,y,pull){this.r=[x,y];this.t.forEach((p,i)=>{this.aim(i,t,REST,pull).forEach(([X,Y],k)=>{p[k].x=X;p[k].y=Y});this.f[i]=this.tip(p)})}
    // the line to draw: smooth, and joined to where the body really is now
    line(i,x,y,grow,fat){const p=this.t[i],ox=x-this.r[0],oy=y-this.r[1],q=curve(p.map((o,k)=>{const e=Math.pow(1-Math.min(1,k/6),2);return[o.x+ox*e,o.y+oy*e]}),3),n=q.length-1,F=6.4*fat;
      return q.map(([X,Y],k)=>{const s=k/n,r=s<.56?mix(1.2,F,Math.pow(ease(s/.56),.9)):F*Math.pow(1-(s-.56)/.44,.86);return[X,Y,Math.max(.4,r*(.5+.5*Math.min(1,grow)))]})}
  }
  const soften=(m=>c=>{let v=m.get(c);if(!v){const n=parseInt(c.slice(1),16);m.set(c,v='#'+[(n>>16)*.5+14,(n>>8&255)*.53+18,(n&255)*.62+42].map(x=>Math.round(Math.min(255,x)).toString(16).padStart(2,'0')).join(''))}return v})(new Map());
  const cast=c=>{const n=FUR.indexOf(c);return n<0?c:FUR[Math.max(0,n-1)]};
  // white fur: locks along both edges that lean towards the point, long fine strands that part from the middle, blue-grey shade underneath and at the root
  function tail(S,i,p){
    S.tube(p,(s,v,l,x,y,d)=>{const e=abs(v),side=v>0?1:0,u=s*10.5+i*.41+side*.5+(noise(s*9+i*5,side*4)-.5)*1.5-d*1.2,lock=Math.floor(u),q=u-lock,deep=.1+.34*hash(lock+i*13,side);
      if(s>.13&&s<.97&&d>1-deep*q*1.25)return null;
      // strands: they start in the middle and run outwards and on towards the point
      const a=noise(s*15-e*2.6+i*7,v*3.4+i*3)-.5,b=noise(s*34-e*5+i*11,v*6+20)-.5,root=ease(1-s/.34);
      const k=l*1.02+.3+a*.66+b*.34-root*.7-(8-i)*.018+(s>.72?(s-.72)*.9:0); // the ones behind are a little darker
      const c=k>.34?4:k>.02?3:k>-.34?2:k>-.76?1:0;return s>.93?[c>2?'#e8fbff':'#9fdcff',.4]:[FUR[c],0]},{shade:soften,cast})}
  function flame(S,x,y,h,i){ // a foxfire: a round heart with a tongue that leans and flickers
    if(h<1.2)return;const k=Math.floor(S.t*12)+i*5,f=(hash(k,i)-.5)*1.6,w=h*.36+.5;
    S.part(S.scan(x-w-2,y-h-1,x+w+2,y+h*.4+1,(X,Y)=>{const q=(y+h*.36-Y)/(h*1.3);if(q<0||q>1)return null;const c=x+f*q*q*2+sin(q*5+S.t*9+i)*.5*q,r=q<.3?w*Math.sqrt(1-Math.pow((.3-q)/.3,2)):w*Math.pow(1-(q-.3)/.7,1.15);const d=abs(X-c);if(d>r+.1)return null;const e=d/Math.max(.6,r)+q*.55;return e<.42?[FIRE[3],1]:e<.8?[FIRE[2],1]:e<1.15?[FIRE[1],1]:[FIRE[0],.8]}),{sep:0,bare:1})}
  // the special animation at T seconds: how far the fan is open, how much it flares, and how much of each tail is out
  function how(T){if(T<0||T>SECS)return REST;const at=i=>.9+BURST[i]*.27,fold=ease(span(T,3.3,3.72))*(1-out(span(T,3.95,4.08)));
    return{open:T<3.3?mix(.5,1,ease(span(T,.9,3)))*(T<.5?mix(2,1,ease(T/.5)):1):mix(1,.1,fold),flare:out(span(T,3.95,4.1))*(1-ease(span(T,4.7,5.6))),grow:i=>BURST[i]===0?1:T<.6?1-ease(span(T,.05,.5)):back(span(T,at(i),at(i)+.34))}}
  function ring(S,cx,cy,r,a){S.part(S.scan(cx-r-3,cy-r-3,cx+r+3,cy+r+3,(x,y)=>{const d=hyp(x-cx,(y-cy)*1.08),w=1+5*a;if(d>r||d<r-w-1)return null;const an=Math.atan2(y-cy,x-cx),e=(r-d)/w+noise(an*7+20,r*.2)*.5;if(e<0||e>1)return null;if(a<.5&&noise(an*5+9,3)>a*1.7)return null;return e<.25?[FIRE[3],1]:e<.55?[FIRE[2],1]:[FIRE[1],.9]}),{sep:0,bare:1,under:1})}
  function burst(S,x,y,k,i){const o=[];for(let j=0;j<8;j++){const a=j*PI/4+i,r0=2+k*7,r1=r0+(1-k)*4;for(let r=r0;r<r1;r++)o.push([x+cos(a)*r,y+sin(a)*r,k<.4?FIRE[3]:FIRE[2],1])}S.part(o,{sep:0,bare:1})}
  // the great fox's face in blue fire, over the student: ears, long cheeks, narrow burning eyes, the marks on its brow
  function spirit(S,T,eyes){const a=ease(span(T,4,4.35))*(1-ease(span(T,5.1,5.9)));if(a<=0)return;const cx=15,cy=-13-out(span(T,4,4.5))*8,z=.92+.04*sin(T*3);
    if(!eyes)S.lamp(cx,cy,56,'#2f7cf5',.5*a);
    S.part(S.scan(cx-44,cy-38,cx+44,cy+44,(X,Y)=>{const x=(X-cx)/z,y=(Y-cy)/z,ax=abs(x);
      if(eyes){if(y<-7||y>8||ax<4)return null;return hyp((ax-13.5-(-y+1)*.55)/7.4,(y-1+(ax-13.5)*.42)/2.5)<1?hyp((ax-13)/2,(y-1)/2)<1?['#ffffff',1.6]:['#ffd66a',1.6]:null}
      const wob=(noise(X*.16+3,Y*.16-S.t*5)-.5)*5;
      // outline of the head as the half width at each height
      let w=y<-14?-1:y<4?mix(17,29,ease((y+14)/18)):y<30?mix(29,3.4,Math.pow((y-4)/26,.8)):-1;const cheek=y>0&&y<17?4*Math.max(0,sin(y*.75)):0;
      const q=(-8-y)/28,ear=y<=-8&&y>=-36?ax>mix(8,23,q)-1&&ax<mix(27,26,q):false,inE=ear&&ax>mix(8,23,q)+3.4&&ax<mix(27,26,q)-3&&y>-28;
      const e=w<0?-9:w+cheek+wob*.6-ax;if(e<0&&!ear)return null;
      if(hash(X,Y)>a*1.15*(.62+.38*((X+Y)%2)))return null; // it is made of light: thin, with gaps
      if(ax<1.4&&y>-13&&y<-4||hyp((ax-5.5)/1.6,(y+10)/3.4)<1)return['#ff6a4a',1.2];
      if(ax<3&&y>25&&y<29)return['#ffffff',1];if(y>19&&abs(ax-(29-y)*.55)<.7&&y<28)return['#d8f6ff',1];
      if(inE)return(X+Y)%2?null:['#1c2fae',.5];
      if(ear?(ax>mix(27,26,q)-1.6||ax<mix(8,23,q)+.8||y<-33):e<1.7)return['#d8f6ff',1.1];
      if(e<4)return[FIRE[2],.8];return(X+Y*2+Math.floor(S.t*8))%3===0?[FIRE[1],.55]:(X+Y)%2?['#1b3fb4',.4]:null}),{sep:0,bare:1})}
  LEGENDS.ninetails={secs:SECS,make(snug){const list=snug?SNUG:TAILS,fat=snug?.82:1;let sim=null,when=0,tips=[];
    return{
      // a move across the picture (P.dx, in fights) pulls at the tails too, but only a little: the picture's edge is near
      back(S){const P=S.P,T=S.T,dx=(P.dx||0)*.3,rx=11+S.bx,ry=30+S.by;tips=[];if(T>=0)spirit(S,T);
        if(S.posed){if(!sim)sim=new Tails(rx,ry,list,S.t);sim.pose(S.t,rx,ry,S.lag)}
        else{if(!sim){sim=new Tails(rx+dx,ry,list,S.t-.5);when=S.t-.5}else if(S.t<when||S.t-when>.6)when=S.t-.1; // away for a while: go on from here
          let k=Math.round((S.t-when)*HZ);const h=how(T);while(k-->0){when+=D;sim.step(when,rx+dx,ry,T<0?h:how(T+when-S.t))}}
        const now=how(T),f=S.posed?0:dx;
        list.forEach((_,i)=>{const g=now.grow(i);if(g<=.05)return;let p=sim.line(i,rx+f,ry,g,fat);if(f)p=p.map(([x,y,r])=>[x-f,y,r]);tail(S,i,p);tips.push([i,[sim.f[i][0]-f,sim.f[i][1]],g])});
        for(const[i,[x,y],g]of tips)if(g>.8)flame(S,x,y,(3.6+1.7*noise(S.t*7,i*3))*(1+now.flare*1.1)*(snug?.8:1),i)},
      front(S){const T=S.T;if(!snug)for(let i=0;i<9;i++){const q=(S.t*.75+hash(i,7))%1,p=tips[i%tips.length];if(!p||tips.length<3)continue;const x=p[1][0]+sin(q*7+i)*2.5+(hash(i,2)-.5)*5,y=p[1][1]-4-q*13;if(q<.85)S.part([[x,y,q<.4?FIRE[3]:q<.65?FIRE[2]:FIRE[1],1]],{sep:0,bare:1,under:1})} // sparks rising from the fires
        if(T>=0){spirit(S,T,1);const r=out(span(T,3.98,4.6)),a=1-span(T,3.98,4.7);if(a>0&&r>0)ring(S,14+S.bx,22+S.by,r*58,a);
          for(let n=1;n<9;n++){const k=T-(.9+n*.27);if(k>0&&k<.32){const i=BURST.indexOf(n),p=tips.find(q=>q[0]===i);if(p)burst(S,p[1][0],p[1][1],k/.32,i)}}}},
    }}};
  WARDROBE.backs.ninetails=K=>LegendArt.snug('ninetails',K);
})();
