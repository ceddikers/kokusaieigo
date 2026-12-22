'use strict';
// The nine-tailed fox: nine long tails of thick white fur behind the student, slim at the root, full, and ending in a point that curls up. They are soft: they trail
// behind every step and swing past when it stops. A blue foxfire floats at every point. Special: it starts with one tail; the others burst out one after another, each lighting its fire,
// then all nine draw in and flare wide, and the spirit of the great fox looks over the student's shoulder.
const{PI,rad,clamp,mix,ease,out,back,span,hash,noise,curve}=require('./stage.js'),sin=Math.sin,cos=Math.cos,abs=Math.abs,hyp=Math.hypot;
const FUR=['#5f6cab','#8f9dd2','#b9c5ec','#dfe6fb','#ffffff'],FIRE=['#1c2fae','#2f7cf5','#7fdcff','#f2ffff'];
const LOOP=4;
// from the back of the fan to the front, so the shorter front ones lie on top. a: the angle, L: how long, c: which way the tip curls (always up)
const TAILS=[[-80,43,-1],[-101,49,1],[-56,39,-1],[-123,51,1],[-32,34,-1],[-146,50,1],[-169,46,1],[-184,38,1],[-112,33,-1]];
const BURST=[4,3,6,2,8,0,1,5,7]; // which one comes when, in the special animation
// ---- nine soft tails. Each is a string of points with weight: the root is held firmly, the tip hardly at all, so every step, jump and blow runs down
// the tail, arrives late, swings past and settles, and no two tails do it alike. A slow wave, different for each, keeps them alive at rest.
const N=15,HZ=120;
class Tails{
  constructor(x,y){this.r=[x,y];this.f=TAILS.map(()=>null);this.t=TAILS.map((q,i)=>{const p=[];for(let k=0;k<=N;k++){const s=k/N;p.push({x:x+cos(q[0]*rad)*q[1]*s,y:y+sin(q[0]*rad)*q[1]*s,vx:0,vy:0})}return p})}
  step(t,x,y,{open=1,flare=0,grow=()=>1}){const d=1/HZ,R=this.r;R[0]+=(x-R[0])*(1-Math.exp(-26*d));R[1]+=(y-R[1])*(1-Math.exp(-26*d));
    const gust=(noise(t*.45,3)-.5)*16;
    this.t.forEach((p,i)=>{const[a0,L0,side]=TAILS[i],L=L0*Math.max(.04,grow(i))*(1+flare*.12)/N,a=-118+(a0+118)*open*(1+flare*.07+.05*sin(t*1.1)),f1=1.25+.5*hash(i,3),f2=2.6+.9*hash(i,4),h1=i*2.39,h2=i*4.1;
      let qx=R[0],qy=R[1];p[0].x=qx;p[0].y=qy;
      for(let k=1;k<=N;k++){const s=k/N,
          // the shape it would like to take: an S that ends curling up, with two waves travelling to the tip
          h=a+side*(-26*sin(s*PI*1.02)+(58+26*hash(i,5))*s*s*s)+(17*sin(t*f1-s*4.4+h1)+7*sin(t*f2-s*6.5+h2)+gust*.5)*(.06+s*1.05);
        qx+=cos(h*rad)*L;qy+=sin(h*rad)*L;const o=p[k],w=2*PI*mix(3.6,.95,Math.pow(s,.55)),z=mix(.75,.34,s),K=w*w,D=2*z*w;
        o.vx+=((qx-o.x)*K-o.vx*D)*d;o.vy+=((qy-o.y)*K-o.vy*D)*d;o.x+=o.vx*d;o.y+=o.vy*d}
      // a tail does not stretch: each point keeps its distance from the one before, and its speed follows from where it ended up
      for(let k=1;k<=N;k++){const o=p[k],b=p[k-1],dx=o.x-b.x,dy=o.y-b.y,l=hyp(dx,dy)||1e-6,X=b.x+dx/l*L,Y=b.y+dy/l*L;o.vx+=(X-o.x)/d*.12;o.vy+=(Y-o.y)/d*.12;const v=hyp(o.vx,o.vy);if(v>520){o.vx*=520/v;o.vy*=520/v}o.x=X;o.y=Y}
      const e=p[N],b=p[N-2],l=hyp(e.x-b.x,e.y-b.y)||1,X=e.x+(e.x-b.x)/l*.6,Y=e.y+(e.y-b.y)/l*.6-1,f=this.f[i]||(this.f[i]=[X,Y]),m=1-Math.exp(-15*d);f[0]+=(X-f[0])*m;f[1]+=(Y-f[1])*m})}
  // the line to draw: smooth, and joined to where the body really is now
  line(i,x,y,grow){const p=this.t[i],ox=x-this.r[0],oy=y-this.r[1],q=curve(p.map((o,k)=>{const e=Math.pow(1-Math.min(1,k/6),2);return[o.x+ox*e,o.y+oy*e]}),3),n=q.length-1;
    return q.map(([X,Y],k)=>{const s=k/n,r=s<.56?mix(1.2,6.4,Math.pow(ease(s/.56),.9)):6.4*Math.pow(1-(s-.56)/.44,.86);return[X,Y,Math.max(.4,r*(.5+.5*Math.min(1,grow)))]})}
}
const root=P=>[11+P.body[0],30+P.body[1]];
let sim=null,when=0; // the film asks for one picture after another; a single picture starts 3 seconds earlier, so the tails are already moving
function run(S,how){const t=S.t;if(!sim||t<when||t-when>.3){when=t-3;sim=new Tails(...root(S.at(when)))}let k=Math.round((t-when)*HZ);while(k-->0){when+=1/HZ;sim.step(when,...root(S.at(when)),how(when-t))}when=t;return sim}
const soften=c=>{const v=parseInt(c.slice(1),16),m=[(v>>16)*.5+14,(v>>8&255)*.53+18,(v&255)*.62+42];return'#'+m.map(x=>Math.round(Math.min(255,x)).toString(16).padStart(2,'0')).join('')};
// white fur: locks along both edges that lean towards the point, long fine strands that part from the middle, blue-grey shade underneath and at the root
function tail(S,i,p){
  S.tube(p,(s,v,l,x,y,d)=>{const e=abs(v),side=v>0?1:0,u=s*10.5+i*.41+side*.5+(noise(s*9+i*5,side*4)-.5)*1.5-d*1.2,lock=Math.floor(u),q=u-lock,deep=.1+.34*hash(lock+i*13,side);
    if(s>.13&&s<.97&&d>1-deep*q*1.25)return null;
    // strands: they start in the middle and run outwards and on towards the point
    const a=noise(s*15-e*2.6+i*7,v*3.4+i*3)-.5,b=noise(s*34-e*5+i*11,v*6+20)-.5,root=ease(1-s/.34);
    const k=l*1.02+.3+a*.66+b*.34-root*.7-(8-i)*.018+(s>.72?(s-.72)*.9:0); // the ones behind are a little darker
    const c=k>.34?4:k>.02?3:k>-.34?2:k>-.76?1:0;return s>.93?[c>2?'#e8fbff':'#9fdcff',.4]:[FUR[c],c>2?.06:0]},{shade:soften,cast:c=>FUR.includes(c)?FUR[Math.max(0,FUR.indexOf(c)-1)]:c})}
function flame(S,x,y,h,i,o={}){ // a foxfire: a round heart with a tongue that leans and flickers
  if(h<1.2)return;const k=Math.floor(S.t*12)+i*5,f=(hash(k,i)-.5)*1.6,w=h*.36+.5;
  S.part(S.scan(x-w-2,y-h-1,x+w+2,y+h*.4+1,(X,Y)=>{const q=(y+h*.36-Y)/(h*1.3);if(q<0||q>1)return null;const c=x+f*q*q*2+sin(q*5+S.t*9+i)*.5*q,r=q<.3?w*Math.sqrt(1-Math.pow((.3-q)/.3,2)):w*Math.pow(1-(q-.3)/.7,1.15);const d=abs(X-c);if(d>r+.1)return null;const e=d/Math.max(.6,r)+q*.55;return e<.42?[FIRE[3],1]:e<.8?[FIRE[2],1]:e<1.15?[FIRE[1],1]:[FIRE[0],.8]}),{sep:0,bare:1,...o})}
module.exports={key:'ninetails',name:['Nine-Tailed Fox','九尾の狐'],LOOP,secs:6.2,
  look:{style:'long',hair:'black',skin:0,eyes:'amber',outfit:'sailor'},
  how(T){if(T<0||T>6.2)return{open:1,flare:0,grow:()=>1};const at=i=>.9+BURST[i]*.27,fold=ease(span(T,3.3,3.72))*(1-out(span(T,3.95,4.08)));
    return{open:T<3.3?mix(.5,1,ease(span(T,.9,3)))*(T<.5?mix(2,1,ease(T/.5)):1):mix(1,.1,fold),flare:out(span(T,3.95,4.1))*(1-ease(span(T,4.7,5.6))),grow:i=>BURST[i]===0?1:T<.6?1-ease(span(T,.05,.5)):back(span(T,at(i),at(i)+.34))}},
  back(S){const T0=S.u<0?-1:S.u*this.secs;S.T0=T0;S.tips=[];if(T0>=0){S.dim=ease(span(T0,.1,.8))*(1-ease(span(T0,5.4,6.1)));S.flash=.55*Math.max(0,1-abs(T0-4.02)/.09);spirit(S,T0)}
    const H=T0<0?()=>this.how(-1):d=>this.how(T0+d<0?-1:T0+d),now=H(0),sm=run(S,H),flare=now.flare,[rx,ry]=root(S.P);
    TAILS.forEach((q,i)=>{const g=now.grow(i);if(g<=.05)return;const p=sm.line(i,rx,ry,g);tail(S,i,p);S.tips.push([i,sm.f[i],g])});
    for(const[i,[x,y],g]of S.tips)if(g>.8)flame(S,x,y,(3.6+1.7*noise(S.t*7,i*3))*(1+flare*1.1),i);},
  front(S){ // sparks rising from the fires
    for(let i=0;i<9;i++){const q=((S.t/LOOP*3+hash(i,7))%1),tp=S.tips[i%S.tips.length];if(!tp||S.tips.length<3)continue;const x=tp[1][0]+sin(q*7+i)*2.5+(hash(i,2)-.5)*5,y=tp[1][1]-4-q*13;if(q<.85)S.part([[x,y,q<.4?FIRE[3]:q<.65?FIRE[2]:FIRE[1],1]],{sep:0,bare:1,under:1})}
    if(S.u>=0){const T0=S.T0;spirit(S,T0,1);const r=out(span(T0,3.98,4.6)),a=1-span(T0,3.98,4.7);if(a>0&&r>0)ring(S,14+S.bx,22+S.by,r*58,a)
      for(let n=0;n<9;n++){const k=T0-(.9+n*.27);if(k>0&&k<.32&&n>0){const i=BURST.indexOf(n),tp=S.tips.find(q=>q[0]===i);if(tp)burst(S,tp[1][0],tp[1][1],k/.32,i)}}}},
};
function ring(S,cx,cy,r,a){S.part(S.scan(cx-r-3,cy-r-3,cx+r+3,cy+r+3,(x,y)=>{const d=hyp(x-cx,(y-cy)*1.08),w=1+5*a,an=Math.atan2(y-cy,x-cx),e=(r-d)/w+noise(an*7+20,r*.2)*.5;if(e<0||e>1)return null;if(a<.5&&noise(an*5+9,3)>a*1.7)return null;return e<.25?[FIRE[3],1]:e<.55?[FIRE[2],1]:[FIRE[1],.9]}),{sep:0,bare:1,under:1})}
function burst(S,x,y,k,i){const o=[];for(let j=0;j<8;j++){const a=j*PI/4+i,r0=2+k*7,r1=r0+(1-k)*4;for(let r=r0;r<r1;r++)o.push([x+cos(a)*r,y+sin(a)*r,k<.4?FIRE[3]:FIRE[2],1])}S.part(o,{sep:0,bare:1})}
// the great fox's face in blue fire, over the student: ears, long cheeks, narrow burning eyes, the marks on its brow
function spirit(S,T0,eyes){const a=ease(span(T0,4,4.35))*(1-ease(span(T0,5.1,5.9)));if(a<=0)return;const cx=15,cy=-13-out(span(T0,4,4.5))*8,z=.92+.04*sin(T0*3);
  if(!eyes)S.lamp(cx,cy,60,'#2f7cf5',.42*a);
  S.part(S.scan(cx-44,cy-38,cx+44,cy+44,(X,Y)=>{const x=(X-cx)/z,y=(Y-cy)/z,ax=abs(x);
    const wob=(noise(X*.16+3,Y*.16-S.t*5)-.5)*5;
    // outline of the head as the half width at each height
    let w=y<-14?-1:y<4?mix(17,29,ease((y+14)/18)):y<30?mix(29,3.4,Math.pow((y-4)/26,.8)):-1;const cheek=y>0&&y<17?4*Math.max(0,sin((y)*.75)):0;
    const ear=y<=-8&&y>=-36?ax>mix(8,23,(-8-y)/28)-1&&ax<mix(27,26,(-8-y)/28):false,inE=ear&&ax>mix(8,23,(-8-y)/28)+3.4&&ax<mix(27,26,(-8-y)/28)-3&&y>-28;
    const e=w<0?-9:w+cheek+wob*.6-ax;if(e<0&&!ear)return null;
    const lim=a*(1.15);if((!eyes||a<.95)&&hash(X,Y)>lim*(.62+.38*((X+Y)%2)))return null; // it is made of light: thin, with gaps
    if(eyes&&(y<-7||y>8||ax<4))return null;const eye=hyp((ax-13.5-(-y+1)*.55)/7.4,(y-1+(ax-13.5)*.42)/2.5)<1;if(eye)return hyp((ax-13)/2,(y-1)/2)<1?['#ffffff',1.6]:['#ffd66a',1.6];if(eyes)return null;
    if(ax<1.4&&y>-13&&y<-4||hyp((ax-5.5)/1.6,(y+10)/3.4)<1)return['#ff6a4a',1.2];
    if(ax<3&&y>25&&y<29)return['#ffffff',1];if(y>19&&abs(ax-(29-y)*.55)<.7&&y<28)return['#d8f6ff',1];
    if(inE)return(X+Y)%2?null:['#1c2fae',.5];
    if(ear?(ax>mix(27,26,(-8-y)/28)-1.6||ax<mix(8,23,(-8-y)/28)+.8||y<-33):e<1.7)return['#d8f6ff',1.1];
    if(e<4)return[FIRE[2],.8];return(X+Y*2+Math.floor(S.t*8))%3===0?[FIRE[1],.55]:(X+Y)%2?['#1b3fb4',.4]:null}),{sep:0,bare:1})}
