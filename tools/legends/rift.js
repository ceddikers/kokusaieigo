'use strict';
// The sword that cuts the sky: its blade is a slit in the world, and through it you see stars going by.
// Special: one slash. Nothing happens for a moment. Then the sky itself slides open along the cut, with a galaxy behind it, and closes with a snap.
const{A,PI,rad,clamp,mix,ease,out,span,hash,noise,rgb,hex,inside,turn,OX,OY}=require('./stage.js'),sin=Math.sin,cos=Math.cos,abs=Math.abs,hyp=Math.hypot;
const LOOP=3.2,EDGE=['#ffffff','#a8f4ff','#5aa8ff','#b45cff'];let now=0,open=0;
const NEB=['#0a0826','#1a1250','#3a1f86','#7a2fb8','#d64fc0','#ff9ac8','#ffe6d0'];
// the sky behind the sky: x, y in pixels, moving at three depths
function sky(x,y,t){const s=(X,Y,m)=>{const v=hash(Math.round(X)*3+m,Math.round(Y)*7+m);return v>.982?1:v>.965?.5:0};
  const n=noise(x*.05-t*.35+7,y*.075+t*.1+3)*.6+noise(x*.13-t*.6,y*.16+20)*.3+noise(x*.4,y*.4)*.12,k=clamp(Math.floor((n-.24)*11),0,6),a=s(x-t*5,y,1),b=s(x-t*11,y-t*2,50);
  if(b===1)return['#ffffff',1.3];if(a===1)return['#bfe8ff',.9];if(a||b)return[NEB[Math.min(6,k+2)],.5];return[NEB[k],.12+k*.09]}
globalThis.HERO_ARMS.skycutter={sweep:(k,t,x,y)=>k<.16?'#ffffff':k<.3?EDGE[1]:k<.86?sky(x*1.7,y*1.7,now)[0]:EDGE[3],draw({part,hand,ux,uy}){const b=[],h=[];
  for(let y=-26;y<=26;y++)for(let x=-26;x<=26;x++){const t=x*ux+y*uy,d=-x*uy+y*ux-Math.pow(Math.max(0,(x*ux+y*uy)-4)/20,2)*2.2,X=Math.round(hand[0])+x,Y=Math.round(hand[1])+y,w=t<19?2.3:2.3*(24.6-t)/5.6;
    if(t>=3.4&&t<=24.4&&abs(d)<=w+.15){const e=w-abs(d);b.push([X,Y,d>0&&e<.95?EDGE[0]:d<0&&e<.7?EDGE[3]:sky(X*2.1,Y*2.1,now)[0]])}
    else if(t>=1.8&&t<3.6&&abs(d)<=3.4)h.push([X,Y,abs(d)>2.3?'#fff0b0':d<0?'#ffcf4a':'#b9781e']);
    else if(t>=-6&&t<1.8&&abs(d)<=1.1)h.push([X,Y,t<-4.8?'#ffcf4a':(Math.floor(t+20)+(d<0?1:0))%2?'#2b2350':'#6a5cb0'])}
  part(b,1);part(h,1)}};
const CUT={x:12,y:-9,a:-21},H=T=>{const o=out(span(T,1.85,2.25))*(1-Math.pow(span(T,4.15,4.42),3));return o*17};
const local=(x,y)=>{const c=cos(CUT.a*rad),s=sin(CUT.a*rad),dx=x-CUT.x,dy=y-CUT.y;return[dx*c+dy*s,-dx*s+dy*c]};
module.exports={key:'rift',name:['Skycutter','天ノ裂'],LOOP,secs:6,look:{style:'spiky',hair:'silver',outfit:'ninja',eyes:'violet'},weapon(S){now=S.t;return'skycutter'},
  move(T){return T<.7?{move:'idle',mt:T}:T<1.45?{move:'attack',mt:.12}:T<1.65?{move:'attack',mt:.25+(T-1.45)}:T<4.5?{move:'attack',mt:.55}:T<4.7?{move:'attack',mt:.7}:{move:'idle',mt:T-4.7}},
  back(S){const T=S.u<0?-1:S.u*this.secs;now=S.t;if(T<0)return;const ox=S.bx,h=H(T);
    S.dim=.85*ease(span(T,.5,1.3))*(1-ease(span(T,4.6,5.7)));S.flash=.8*Math.max(0,1-abs(T-1.9)/.08)+.6*Math.max(0,1-abs(T-4.42)/.07);
    if(T>1.5&&T<1.95||T>4.4&&T<4.62){const r=T<2?out(span(T,1.5,1.58)):1-span(T,4.4,4.62);S.air(S.scan(-60,-54,88,40,(x,y)=>{const[a,b]=local(x,y);return abs(a)<84*r&&abs(b)<=.9*(1-Math.pow(abs(a)/88,4))+.1?['#ffffff',1.4]:null}))}
    if(h>.3){S.lamp(CUT.x,CUT.y,80,'#7a5cff',.34*h/17);
      const core=[-14+T*1.5,1];S.air(S.scan(-60,-54,88,48,(x,y)=>{const[a,b]=local(x,y),p=1-Math.pow(abs(a)/88,2.2);if(p<=0)return null;const jag=(noise(a*.22+(b>0?50:0),2)-.5)*5.5+(noise(a*.7+(b>0?90:0),7)-.5)*2.4,w=h*p+jag*Math.min(1,h/6)*p,e=w-abs(b);if(e<0)return null;
        if(e<1)return[EDGE[0],1.3];if(e<2)return[b<0?EDGE[1]:EDGE[3],1];if(e<3&&hash(Math.round(a*2),3)>.4)return[b<0?EDGE[2]:'#6a2fb8',.8];
        // a spiral galaxy turns in the middle, and a ringed planet goes by
        const gx=a-core[0],gy=(b-core[1])*2.1,r=hyp(gx,gy),t=Math.atan2(gy,gx)+r*.2-T*.9,arm=(cos(t*2)+1)/2;if(r<3)return['#ffffff',1.6];if(r<5.4)return['#fff0c8',1.3];if(r<25){const q=arm*(1-r/25)+noise(x*.6,y*.6)*.35;if(q>.86)return['#ffffff',1.1];if(q>.66)return['#ffc2ea',.9];if(q>.48)return['#c86af0',.6];if(q>.36)return['#5a3ac8',.4]}
        const px=a-(58-T*5),py=b+1,pr=hyp(px,py),ring=hyp(px+py*.5,(py-px*.22)*3.2);if(pr<5.2)return[(-px-py)>3?'#fff0c8':(-px-py)>-1?'#ffb46a':(-px-py)>-4.6?'#c8604a':'#5a2452',.4];if(ring>7&&ring<9.8)return['#ffe6b8',.6];
        return sky(x,y,T*2.4)}));
      // the pieces of sky that broke off, drifting away
      for(let i=0;i<26;i++){const t=T-1.86-hash(i,8)*.12;if(t<=0||t>2.4)continue;const a0=(hash(i,1)-.5)*140,sd=i%2?1:-1,b0=sd*3,k=out(t/1.5),b=b0+sd*(9+22*hash(i,2))*k,a=a0*(1+.18*k),c=cos(CUT.a*rad),s=sin(CUT.a*rad),o=[CUT.x+a*c-b*s,CUT.y+a*s+b*c+t*t*2.5],z=(1.6+3.4*hash(i,3))*(1-span(t,1.3,2.4));if(z<.7)continue;const q=turn([[-1.2,-1],[1,-1.3],[1.4,.4],[-.3,1.3]],o,hash(i,4)*360+t*(hash(i,5)-.5)*260,z);
        S.poly(q,(x,y)=>(x+y-o[0]-o[1])<-z*.5?[EDGE[1],.8]:hash(i,6)>.5?'#23306e':'#1a2458',{bare:0})}
      for(let i=0;i<16;i++){const q=(T*1.1+hash(i,1))%1,a=(hash(i,2)-.5)*120,[x,y]=[CUT.x+a*cos(CUT.a*rad),CUT.y+a*sin(CUT.a*rad)+h*.5+q*40];S.air([0,1,2,3].map(k=>[x-k*.5,y-k*1.6,k?EDGE[1]:'#ffffff',1-k*.2]))}}},
  front(S){const hx=S.P.hand[0]+S.bx,hy=S.P.hand[1]+S.by,a=S.P.blade*rad;
    for(const t of[8,14,20])S.lamp(hx+cos(a)*t,hy+sin(a)*t,11,'#8a5cff',.3);
    for(let i=0;i<7;i++){const q=(S.t/LOOP*2+hash(i,3))%1,t=8+hash(i,1)*16,x=hx+cos(a)*t+(hash(i,2)-.5)*5-q*4,y=hy+sin(a)*t+q*15;if(q<.85)S.air([[x,y,q<.3?'#ffffff':q<.6?EDGE[1]:EDGE[3],.9]],{under:1})}
    if(S.u>=0){const T=S.u*this.secs;if(T>.8&&T<1.45){const q=(T-.8)/.65;for(let i=0;i<14;i++){const k=(q*2.2+hash(i,1))%1,r=(1-k)*24,b=hash(i,2)*2*PI;S.air([[hx+cos(a)*12+cos(b)*r,hy+sin(a)*12+sin(b)*r,k>.6?'#ffffff':EDGE[2],1]])}}
      if(T>4.45&&T<4.8)S.star(hx+cos(a)*4,hy+sin(a)*4,EDGE[1],Math.round(7*(1-(T-4.45)/.35)),1.4)}}};
