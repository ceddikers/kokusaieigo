'use strict';
// The moon and its rabbit: a full moon hangs behind the student. The rabbit in it really pounds its rice cakes, and thin clouds drift past.
// Special: an eclipse. The shadow slides over, the moon goes red, then black with a burning crown of light, and two red eyes open in the dark.
const{PI,rad,clamp,mix,ease,out,span,hash,noise,turn}=require('./stage.js'),sin=Math.sin,cos=Math.cos,abs=Math.abs,hyp=Math.hypot;
const LOOP=4,M=['#8d7fb0','#c7aeb0','#efd79a','#fff0be','#fffdf0'],R=['#a47c62','#d3ad74'],CL=['#3b4690','#5f70bf','#9fb2ec','#dfe9ff'],r0=22.5;
const RABBIT=['......11..11..','......11..11..','.......1..11..','.......11.11..','........1111..','.......11111..','......11e1111.','......1111111.','.......11111..','......1111111.','.....11111111.','....111.11111.','.......111111.','......1111111.','......11111111','.....111..1111'];
module.exports={key:'moon',name:['Moon Rabbit','月のうさぎ'],LOOP,secs:7,look:{style:'bob',hair:'silver',outfit:'kimono',eyes:'violet',weapon:'snowstaff'},
  back(S){const T=S.u<0?-1:S.u*this.secs,cx=1+S.bx*.45-S.lag*.3,cy=-1+S.by*.3+sin(S.t*2*PI/LOOP)*.8,on=T>=0,cover=on?ease(span(T,.5,2.3)):0,back=on?ease(span(T,4.7,5.1)):0,off=on?mix(52,0,cover)-back*56:99,full=on&&T>2.3&&T<4.75,total=on?ease(span(T,2.1,2.5))*(1-span(T,4.66,4.76)):0;
    if(on){S.dim=.95*ease(span(T,.5,2.2))*(1-ease(span(T,4.7,6.4)));S.flash=.75*Math.max(0,1-abs(T-4.74)/.12)}
    S.lamp(cx,cy,on?mix(62,76,back):58,total>.5?'#ff7a5a':'#ffe9b0',on?mix(.42*(1-cover*.8),.75,back*(1-span(T,5.2,6.8)*.5)):.34);
    if(total>0){ // the crown: long streamers in uneven bunches, always moving a little
      S.air(S.scan(cx-60,cy-56,cx+60,cy+50,(x,y)=>{const d=hyp(x-cx,y-cy)-r0,a=Math.atan2(y-cy,x-cx);if(d<-1)return null;const n=noise(a*4+20,S.t*.7)*.65+noise(a*13+50,S.t*1.6)*.35,L=(5+Math.pow(n,2.4)*66)*total*(1+.16*sin(T*7)*.5),q=d/L;if(q>1||hash(x,y)<q*q*.75)return null;return q<.16?['#ffffff',1]:q<.36?['#fff0c0',.9]:q<.62?['#ffb070',.7]:['#e0506a',.55]}))}
    const px=S.scan(cx-r0-1,cy-r0-1,cx+r0+1,cy+r0+1,(x,y)=>{const dx=x-cx,dy=y-cy,d=hyp(dx,dy);if(d>r0)return null;
      const sh=hyp(dx-off,dy-off*.22)-r0*1.05; // <0: in the shadow
      let l=(-dx*.5-dy*.62)/r0+.62-Math.pow(d/r0,5)*.75;const n=noise(x-cx+70,(y-cy)*1.1+30);const cr=[[-12,-9,4.2],[9,-13,3],[-15,5,2.6],[12,8,3.4],[1,15,2.8],[-3,-17,2]].some(([a,b,r])=>{const q=hyp(dx-a,dy-b);if(q<r){l-=q>r-1.2&&(dx-a+dy-b)<0?.42:.2;return 0}});
      l+=(noise(dx*.19+9,dy*.19+4)-.5)*.5;const k=l>.86?4:l>.42?3:l>.04?2:l>-.3?1:0;
      if(!on||sh>1.2)return[M[k],on?.18+.3*back:.2];
      if(full){const e=r0-d;return e<1.2&&noise(Math.atan2(dy,dx)*9,S.t*2)>.42?['#ff5a52',1.1]:e<2.6?'#2a0d2c':'#0c0618'}
      if(sh>-1.4)return['#ff8a5a',.7];return cover<1&&sh>-9?['#8a2c3e','#a83a40','#c4503f'][k>2?2:k>1?1:0]:['#3a1230','#561a34','#74253a'][k>2?2:k>1?1:0]});S.part(px,{sep:0});
    // the rabbit and its mallet: 4 beats of rest and lift, then the blow
    const b=(S.t*8%8)|0,hit=[0,0,1,2,2,2,0,0][b],ry=cy-9+(hit===0?1:0),rx=cx-7;
    if(!full&&!(on&&cover>.75&&!back)){const col=on&&cover>.2&&!back?R[0]:R[0];const c={1:[col,0],e:['#fff6d6',.2]};S.put(RABBIT,c,rx,ry,{sep:0});
      const h=[rx+4,ry+11],a=[-172,-120,-78][hit];S.part(S.scan(h[0]-15,h[1]-15,h[0]+8,h[1]+9,(x,y)=>{const u=(x-h[0])*cos(a*rad)+(y-h[1])*sin(a*rad),v=-(x-h[0])*sin(a*rad)+(y-h[1])*cos(a*rad);return u>0&&u<9&&abs(v)<.8||u>=7&&u<=11.4&&abs(v)<=3.6?col:null}),{sep:0});
      S.put(['1111111','.11111.','..111..','.11111.'],c,rx-8,cy+5,{sep:0});if(hit===0&&b%8<2)S.air([[rx-9,cy+3],[rx,cy+2],[rx-6,cy]].map(([x,y])=>[x,y,M[4],.6]))}
    if(full&&T>2.9){const o=ease(span(T,2.9,3.15))*(1-ease(span(T,4.4,4.6)))*(abs(T-3.75)<.07?.15:1),lx=sin(clamp((T-3.1)*2.2,0,3))*1.6;for(const e of[-1,1]){const ex=cx-2+e*7+lx-3,ey=cy-7;S.air(S.scan(ex-5,ey-4,ex+5,ey+4,(x,y)=>{const u=(x-ex)*e,v=y-ey+u*.36;if(hyp(u/4.4,v/(2.9*o+.01))>1)return null;return hyp(u/1.3,v/2.2)<1&&o>.5?['#ffe0d0',1.3]:['#ff2f45',1.5]}))}
      S.lamp(cx,cy-6,30,'#ff2f45',.3*o)}
    if(on&&T>4.62&&T<5.3){const q=T-4.62,x=cx-15.8,y=cy-15.8;for(let i=0;i<8;i++){const a=i*PI/4+.2,L=(i%2?13:32)*(1-q/.7);S.air(Array.from({length:Math.ceil(L)},(_,k)=>[x+cos(a)*k,y+sin(a)*k,k<L*.5?'#ffffff':'#ffe9b0',1.2]))}S.lamp(x,y,50,'#ffffff',1-q/.7)}
    clouds(S,cx,15,0)},
  front(S){clouds(S,4,38.5,1);for(let i=0;i<9;i++){const q=(S.t/LOOP+hash(i,3))%1,x=-26+hash(i,1)*74,y=30-q*52;if(sin(q*PI)*1.2>hash(i,Math.floor(S.t*6)))S.air([[x+sin(q*6+i)*3,y,q>.5?'#ffffff':'#ffe9b0',.8]],{under:1})}}};
// flat banks of cloud with a lit upper edge
function clouds(S,cx,y0,f){const H=f?3:5;S.part(S.scan(cx-40,y0-H-3,cx+(f?52:40),y0+H,(x,y)=>{const k=1-Math.pow(abs(x-cx-(f?6:0))/(f?46:39),2),n=noise(x*.085-S.t*(f?.55:.3)+f*30,3+f)*1.1+noise(x*.24-S.t*(f?.9:.5),9)*.5,top=y0+H*.4-n*k*H*1.55+(f?1.5:0),b=y0+H*.4+n*k*1.7-(f?0:.4);if(y<top||y>b||n*k<.42)return null;return y<top+1?CL[3]:y<top+2.3?CL[2]:(x+y)%2&&y<top+3.4?CL[2]:CL[1]}),{sep:1})}
