'use strict';
// The gate to another world: a red shrine gate stands behind the student, and through it you look down an endless tunnel of gates, always moving on
// towards a light. Blossoms blow out of it. Special: the tunnel rushes, goes dark, and something enormous opens its eye behind the gate and looks at you.
const{PI,rad,clamp,mix,ease,out,back,span,hash,noise,rgb,hex}=require('./stage.js'),sin=Math.sin,cos=Math.cos,abs=Math.abs,hyp=Math.hypot;
const LOOP=4,V=['#5e0f22','#a31f2b','#d9402f','#ff7646','#ffb27a'],K=['#17122a','#2d2648','#51477a'],PET=['#c65a8c','#ff9ec4','#ffd6e6','#ffffff'];
const blend=(a,b,k)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>mix(v,y[i],clamp(k))))};
function petals(S,n,f){for(let i=0;i<n;i++){const[x,y,k]=f(i);if(k<=0)continue;const r=Math.floor(S.t*7+hash(i,2)*9)%4,c=k<.35?PET[0]:PET[1+(i%3)],P=[[[0,0],[1,0],[0,1]],[[0,0],[1,0]],[[0,0],[1,1],[1,0]],[[0,0],[0,1]]][r];S.air(P.map(([a,b],j)=>[x+a,y+b,j?c:PET[2],.35]))}}
module.exports={key:'gate',name:['Gate of a Thousand Gates','千本鳥居の門'],LOOP,secs:7,look:{style:'ponytail',hair:'black',outfit:'kimono',weapon:'umbrella',tint:'base'},
  back(S){const T=S.u<0?-1:S.u*this.secs,on=T>=0,X=11+S.bx*.35,rush=on?ease(span(T,.2,1.2))*(1-ease(span(T,1.3,1.8))):0,black=on?ease(span(T,1.2,1.6))*(1-ease(span(T,4.7,5.1))):0;
    if(on)S.dim=.9*ease(span(T,.2,1.2))*(1-ease(span(T,5.6,6.8)));const go=S.t*2*2/LOOP+(on?mix(0,9,Math.pow(span(T,.2,1.8),2)):0),shake=black>.5&&T<2.1?Math.round(sin(T*60)):0;
    // during the special the gate grows, so what is behind it looks over the student's head. Everything below is drawn in the gate's own measures (zf)
    const zf=on?1+.55*back(span(T,1.15,1.6))*(1-ease(span(T,4.75,5.2))):1,sc=(x0,y0,x1,y1,f)=>S.scan(X+shake+(x0)*zf-1,38+(y0-38)*zf-1,X+shake+x1*zf+1,38+(y1-38)*zf+.5,(x,y)=>{const u=(x-X-shake)/zf,v=38+(y-38)/zf;return u<x0-.5||u>x1+.5||v<y0-.5||v>y1+.5?null:f(zf===1?Math.round(u):u,zf===1?Math.round(v):v,x,y)});
    S.lamp(X,14,on?64:50,black>.4?'#ffb02e':'#ffd9a0',.26+.3*rush);
    // what you see through it
    S.part(sc(-17,-13,17,38,(u,v,x,y)=>{const dx=u+S.bx*.5*0+(S.bx*.15),dy=v-17,wx=abs(dx)/17,wy=dy<0?-dy/30:dy/21,q=Math.max(wx,wy,.012),w=-Math.log(q)/.34,z=w+go,f=z-Math.floor(z),far=clamp(w/7.2);
      let c;if(q<.07)c='#fffbe6';else{const wall=wx>=wy,up=!wall&&dy<0,post=f<.36;
        if(wall&&post||up&&f<.3)c=V[f<.08?4:f<.2?3:wall&&dx>0?1:2];else if(up)c=f>.86?K[0]:['#141a4a','#1d2a6a'][noise(x*.4,y*.4+3)>.55?1:0];
        else if(wall){const g=noise(dx/q*.35+(dx>0?40:0),dy/q*.16+Math.floor(z)*3);c=g>.7?'#2f6a78':g>.5?'#1c4460':'#12264e';if(hash(Math.round(dy/q*.35)+Math.floor(z)*7,dx>0?1:2)>.86&&f>.55&&f<.8)c='#ffe08a'} // lanterns between the gates
        else c=(f<.07?'#2c2750':Math.floor(f*4)%2?'#8f86b8':'#7a70a6'); // stone steps
        c=blend(c,'#ffe6b0',Math.pow(far,1.7)*1.05);if(q>.8)c=blend(c,'#0c0a24',.35)}
      if(black>0){const d=hyp(u/19,(v-13)/27);if(d>1.25*(1-black)||hash(x,y)<black-.2)c=eye(S,T,x-X-shake,y+9.5)}
      return typeof c==='string'?[c,q<.2?.55:q<.4?.22:0]:c}),{sep:0});
    if(on&&T>1.9&&T<4.9)S.lamp(X,-12,46,'#ffb02e',.5*lid(T));
    // the gate itself: posts with black feet, two beams, the tablet, and a straw rope with paper streamers
    for(const c of[-18,18])S.part(sc(c-2,-10,c+2,38,(a,b)=>b>33?(b<34.6?K[2]:a<c?K[1]:K[0]):V[a<=c-1.4?3:a<=c-.6?3:a<c+.6?2:a<c+1.6?1:0]));
    S.part(sc(-23,-5,23,-1,(x,y)=>y<=-4.4?V[3]:y<-2?V[2]:V[1]));
    S.part(sc(-3,-12,3,-3,(x,y)=>abs(x)>2||y<=-11.5||y>=-3.4?'#ffcf4a':abs(x)<.7&&y>-10&&y<-5&&Math.round(y)%2?'#ffe9a0':K[1]));
    S.part(sc(-30,-22,30,-10,(x,y)=>{const k=abs(x)/30,a=-15.5-k*k*k*7;if(y<a-3||y>a+4)return null;return y<a-1.6?K[2]:y<a?K[0]:y<a+1.2?V[4]:y<a+2.8?V[2]:V[1]}));
    // the rope snaps when the thing behind it wakes up; its ends hang from the posts
    const torn=on&&T>1.75&&T<4.95;if(torn)for(const e of[-1,1])S.part(sc(e<0?-16:12,-1,e<0?-12:16,12,(x,y,X0,Y0)=>abs(x-e*(15.4-y*.12+sin(S.t*6+y*.4)*.5))<.8&&y<9+e?(Math.floor((X0+Y0)/2)%2?'#e8cf8e':'#b98f4a'):null));
    const rope=x=>.6+3*(1-Math.pow(x/18,2));if(!torn)S.part(sc(-16,-1,16,6,(x,y,X0,Y0)=>{const a=rope(x);return y>=a-.6&&y<=a+1.3?(Math.floor((X0+Y0)/2)%2?'#e8cf8e':'#b98f4a'):null}));
    const Z=['ww..','.ww.','ww..','.ww.','.w..'];for(let i=0;i<4;i++){const x=-12+i*8,y=rope(x)+2,g=sin(S.t*2*PI/LOOP*2+i)*1.2-S.lag*.4+(black>0||rush>0?sin(S.t*22+i)*1.4:0);if(!torn)S.part(sc(x-1,y,x+4,y+5,(a,b)=>{const r=Z[Math.floor(b-y)],q=Math.floor(a-x-g*.6*(b-y)/5);return r&&r[i%2?3-q:q]==='w'?'#ffffff':null}))}},
  front(S){const T=S.u<0?-1:S.u*this.secs,X=11+S.bx*.35;
    if(T>1.75&&T<2.7)for(let i=0;i<4;i++){const q=T-1.75-hash(i,1)*.15;if(q>0)S.put(['ww..','.ww.','ww..','.w..'],{w:'#ffffff'},X-12+i*8+(hash(i,2)-.5)*20*q+sin(q*9+i)*2,-14+q*q*60,{},Math.floor(q*8+i)%2)} // the paper streamers fall

    petals(S,11,i=>{const q=(S.t/LOOP*(1+(i%2))+hash(i,1))%1;return[X+(hash(i,3)-.5)*22-q*30*(.4+hash(i,4))+sin(q*9+i)*3,6+hash(i,5)*16+q*q*26,q<.06?0:q>.93?0:1]});
    if(T>4.95){const q=T-4.95;S.lamp(X,14,70,'#ffd6e6',.6*(1-span(T,5,6.6)));petals(S,170,i=>{const v=.45+hash(i,1)*1.1,d=hash(i,9)*.5,t=q-d;if(t<=0)return[0,0,0];const a=(hash(i,2)*360)*rad,k=out(t/1.6)*v;return[X+cos(a)*70*k+t*14*v,12+sin(a)*42*k+t*t*9+sin(t*6+i)*2,t>1.7?0:1-t/1.7+.2]})}}};
const lid=T=>ease(span(T,1.95,2.35))*(1-ease(span(T,4.55,4.8)))*(1-.92*Math.max(0,1-abs(T-3.62)/.1));
// the eye: wrinkled dark skin, lids that part, a burning iris with a slit that narrows when it finds you
function eye(S,T,x,y){const o=lid(T),look=T<2.6?0:T<3.05?mix(0,-6,ease(span(T,2.6,2.75))):T<3.6?mix(-6,6,ease(span(T,3.05,3.25))):mix(6,1,ease(span(T,3.62,3.7))),h=12.6*o*Math.sqrt(Math.max(0,1-(x/24)**2)),slant=x*.09;y-=slant;
  if(abs(y)>h){const w=abs(y)-h,n=sin(w*1.25-abs(x)*.12+noise(x*.2,y*.1)*2);return w<1.3&&o>.03?'#7a2238':n>.72?'#3a1a3e':n>-.3?'#1c0f2c':'#120a20'}
  const dx=x-look,d=hyp(dx,y),a=Math.atan2(y,dx),slit=T>3.7?mix(3.6,1.3,ease(span(T,3.7,3.95))):3.4;if(hyp((dx+4)/2.4,(y+5)/2)<1)return['#ffffff',1.4];
  if(abs(dx)<slit*Math.sqrt(Math.max(0,1-(y/11.5)**2)))return'#0a0412';
  if(d<12.4){const r=noise(a*7+30,d*.22);return d>11?['#6a1408',.4]:r>.62?['#fff2a0',1.1]:d<6?['#ffd23c',1]:r>.36?['#ffab1f',.8]:['#e06a10',.6]}
  return h-abs(y)<1.6?'#a8586a':noise(x*.5,y*.9)>.66?'#e08a86':'#f6dcc8'}
