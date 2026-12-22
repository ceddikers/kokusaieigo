'use strict';
// The word brush: a great writing brush as tall as the student, its ink alive with gold. In old belief a word has a spirit in it and comes true when it is written.
// Special: a paper scroll unrolls across the sky and the student writes an ENGLISH word on it in one breath (in the game: the word they just got right).
// A red seal stamps it, the ink turns to gold, and the letters lift off the paper and fly at the enemy.
const{A,PI,rad,clamp,mix,ease,out,back,span,hash,noise}=require('./stage.js'),sin=Math.sin,cos=Math.cos,abs=Math.abs,hyp=Math.hypot;
const LOOP=3.2,INK=['#0d0b1c','#221f3d','#4a4672'],AU=['#a35c12','#f0a92e','#ffe27a','#fffbe0'],PAP=['#b89a78','#dcc4a0','#f4e6cb','#fffaf0'];
globalThis.HERO_ARMS.wordbrush={sweep:(k,t,x,y)=>noise(x*.5,y*.5+t*9)<k*.55?null:k<.18?AU[2]:k<.75?INK[0]:INK[1],draw({part,hand,ux,uy}){const h=[],b=[];
  for(let y=-28;y<=28;y++)for(let x=-28;x<=28;x++){const t=x*ux+y*uy,d=-x*uy+y*ux,X=Math.round(hand[0])+x,Y=Math.round(hand[1])+y;
    if(t>=-9&&t<11.6&&abs(d)<=1.5)h.push([X,Y,t<-7.6||t>10?(d<0?'#ffe27a':'#c98a1e'):abs((t+40)%6-3)<.6?'#ffcf4a':d<-.5?'#c23a4c':d>.6?'#4d1024':'#8c1d33']);
    else if(t>=11.6&&t<13.6&&abs(d)<=2.3)h.push([X,Y,d<-.8?'#ffe27a':d>1?'#a35c12':'#f0a92e']);
    else if(t>=13.4&&t<=25){const q=(t-13.4)/11.6,w=q<.36?mix(2.2,3.9,q/.36):3.9*Math.pow(1-(q-.36)/.64,.85)+.25,s=noise(d*1.6+9,t*.2);if(abs(d)<=w)b.push([X,Y,q>.42+s*.2?(d<-w*.3&&q<.85?INK[2]:q>.9?AU[1]:INK[d>0?0:1]):d<-w*.35?'#ffffff':d>w*.45?'#b9a88e':s>.5?'#f4e6cb':'#dcc9a6'])}}
  part(b,1);part(h,1)}};
// the letters as brush strokes, on a grid 5 wide and 7 high
const ABC={B:[[[.2,-.1],[0,3.5],[.1,7.1]],[[0,.2],[2.6,0],[3.7,1.6],[2.4,3.2],[.4,3.5]],[[.4,3.5],[3.4,3.5],[4.4,5.2],[3,6.9],[.1,7]]],R:[[[.2,-.1],[0,3.5],[.1,7.3]],[[0,.2],[2.8,0],[3.9,1.7],[2.6,3.4],[.3,3.7]],[[1.4,3.7],[2.9,5.6],[4.9,7.3]]],A:[[[2.4,-.3],[1.3,3.6],[-.3,7.3]],[[2.3,-.1],[3.5,3.8],[4.9,7.3]],[[.7,4.7],[2.4,4.4],[4.1,4.6]]],V:[[[-.2,-.1],[1,3.8],[2.4,7.2]],[[2.4,7.2],[3.5,3.6],[5.1,-.5]]],E:[[[.2,.1],[0,3.5],[.1,6.9]],[[0,.2],[2.2,.1],[4.3,-.2]],[[.2,3.5],[2,3.4],[3.6,3.2]],[[0,6.9],[2.4,7],[4.8,6.5]]]};
const WORD='BRAVE',Z=4.1,X0=-44,Y0=-41,STEP=24.5,STROKES=[];[...WORD].forEach((ch,i)=>ABC[ch].forEach(st=>{const p=[];for(let k=0;k<=40;k++){const t=k/40,[a,b,c]=st.length===3?st:[st[0],st[2],st[4]];
  if(st.length===3)p.push([(1-t)*(1-t)*a[0]+2*t*(1-t)*(2*b[0]-(a[0]+c[0])/2)+t*t*c[0],(1-t)*(1-t)*a[1]+2*t*(1-t)*(2*b[1]-(a[1]+c[1])/2)+t*t*c[1]]);
  else{const n=st.length-1,u=t*n,j=Math.min(n-1,Math.floor(u)),f=u-j,g=q=>st[clamp(q,0,n)];p.push([0,1].map(m=>.5*(2*g(j)[m]+(g(j+1)[m]-g(j-1)[m])*f+(2*g(j-1)[m]-5*g(j)[m]+4*g(j+1)[m]-g(j+2)[m])*f*f+(3*g(j)[m]-g(j-1)[m]-3*g(j+1)[m]+g(j+2)[m])*f*f*f)))}}
  STROKES.push({i,p:p.map(([x,y])=>[X0+i*STEP+x*Z,Y0+y*Z])})}));
const T0=1.15,T1=3.55,EACH=(T1-T0)/STROKES.length,at=(k,t)=>clamp((t-T0-k*EACH)/(EACH*.78));
// ink on the page: worked out once per pixel: which stroke covers it, how far along, how near its middle
const PAGE=new Map();STROKES.forEach((s,k)=>s.p.forEach(([x,y],j)=>{const t=j/40,r=(t<.1?mix(2.1,3.1,t/.1):t<.6?mix(3.1,2.2,(t-.1)/.5):mix(2.2,.9,(t-.6)/.4));for(let Y=Math.floor(y-r);Y<=y+r;Y++)for(let X=Math.floor(x-r);X<=x+r;X++){const d=hyp(X-x,Y-y)/r;if(d>1)continue;const key=X+','+Y,o=PAGE.get(key);if(!o||d<o.d&&o.k===k)PAGE.set(key,{x:X,y:Y,k:o&&o.k!==k?o.k:k,t:o&&o.k!==k?o.t:t,d:o?Math.min(o.d,d):d,i:s.i,dry:t>.5&&noise(X*.35+k*9,Y*1.3)>1.35-t*.75})}}));
module.exports={key:'brush',name:['Word Brush','言霊の筆'],LOOP,secs:7,look:{style:'bun',hair:'brown',outfit:'hanten',weapon:'sword'},weapon(){return'wordbrush'},
  move(T){return T>5.05&&T<5.9?{move:'attack',mt:Math.min(.6,(T-5.05)*1.1)}:{move:'idle',mt:0}},
  tip(T){let k=clamp(Math.floor((T-T0)/EACH),0,STROKES.length-1);const q=(T-T0-k*EACH)/EACH,s=STROKES[k].p;if(q<=.78)return s[Math.round(clamp(q/.78)*40)];const n=STROKES[Math.min(STROKES.length-1,k+1)].p[0],e=ease((q-.78)/.22);return[mix(s[40][0],n[0],e),mix(s[40][1],n[1],e)]},
  pose(S){const T=S.u<0?-1:S.u*this.secs;if(T<.9||T>4.4)return{};const p=this.tip(T),on=ease(span(T,.9,T0))*(1-ease(span(T,T1+.1,T1+.45))),k=clamp((p[0]-X0)/118),a=Math.atan2(p[1]-20,p[0]-18)/rad;return{hand:[mix(20,mix(15,26,k),on),mix(25,17+(p[1]-Y0)/29*3,on)],blade:mix(-45,a<-180?a+360:a,on),behind:on>.5&&p[0]<4,body:[Math.round(on*(k*4-2)),Math.round(on*-1)],face:on>.5?'shout':'calm',farHand:[22,24],cape:Math.round(on*(1.5-k*3))}},
  back(S){const T=S.u<0?-1:S.u*this.secs;if(T<0)return;S.dim=.8*ease(span(T,.2,.9))*(1-ease(span(T,5.9,6.8)));
    const op=out(span(T,.35,1.05)),cl=ease(span(T,5.7,6.3)),l=-55+136*cl,r=mix(-55,83,op),gold=span(T,4.1,4.75),fly=T-5.25;if(r-l>2&&cl<1){
      const wave=x=>sin(x*.06+T*2)*1.6;S.part(S.scan(l,-52,r,-3,(x,y)=>{const w=wave(x),v=y-w;if(v<-48||v>-6)return null;if(v<-46.6||v>-7.4)return PAP[0];if(v<-44||v>-10)return(Math.round(x)+Math.round(v))%4===0?'#c98a1e':'#8c1d33';const n=noise(x*.9,v*.35),g=gold*1.3-(x-X0)/118*.9-noise(x*.3,y*.3)*.2;if(g>.12)return g<.2?['#ffe27a',1]:n>.82?'#3a1840':n<.12?'#1c0c26':'#2a1132';return n>.82?PAP[1]:n<.12?PAP[3]:PAP[2]}));
      for(const x of[l,r])S.part(S.scan(x-2,-52,x+2,-2,(a,b)=>b<-49||b>-5?(a<x?'#ffe27a':'#c98a1e'):a<x-1?'#c23a4c':a<x+1?'#8c1d33':'#4d1024'));
      if(gold>0)S.lamp(14,-26,80,'#ffcf4a',.55*gold*(1-span(T,5.3,5.8)));
      if(fly<.12){const px=[];for(const q of PAGE.values()){if(q.dry||at(q.k,T)<q.t||T<T0+q.k*EACH)continue;const y=q.y+wave(q.x),g=gold*1.25-(q.x-X0)/118*.9-noise(q.x*.3,q.y*.3)*.2;px.push(g>.12?[q.x,y,g<.2?AU[3]:q.d<.3?AU[3]:q.d<.72?AU[2]:AU[1],.55]:[q.x,y,q.d<.35&&q.t<.3?INK[1]:INK[0]])}S.part(px,{sep:gold>.5?1:0})}
      // the red seal
      const z=T-3.75;if(z>0&&fly<.12){const k=z<.1?1.7-z*7:1,h=5.5*k;S.part(S.scan(70-h,-22-h,70+h,-22+h,(x,y)=>{const u=(x-70)/k,v=(y+22)/k;if(abs(u)>4.4||abs(v)>4.4)return null;return abs(u)>3.4||abs(v)>3.4?'#d8323f':(Math.round(u)+9)%3===1&&abs(v)<2.6||Math.round(v)===0?'#ffe6d6':'#d8323f'}),{sep:0});if(z<.2)S.air(Array.from({length:12},(_,i)=>{const a=i*PI/6;return[70+cos(a)*(6+z*50),-22+sin(a)*(6+z*50),'#ff8a7a',.8]}))}}
    if(fly>-.12&&fly<.05)S.flash=.5},
  front(S){const T=S.u<0?-1:S.u*this.secs,a=S.P.blade*rad;
    if(T<0||T>6.2){const hx=S.P.hand[0]+S.bx,hy=S.P.hand[1]+S.by,x=hx+cos(a)*24,y=hy+sin(a)*24;for(let i=0;i<3;i++){const q=(S.t/LOOP*2+i/3)%1,k=q*q;S.air([[x,y+1+k*(36-y),INK[0]],[x,y+k*(36-y),q<.5?AU[1]:INK[1],q<.5?.8:0]],{under:0})}
      for(let i=0;i<4;i++){const q=(S.t/LOOP+hash(i,3))%1;S.air([[x+sin(q*8+i*2)*4,y-3-q*13,q<.5?AU[3]:AU[1],.9]],{under:1})}return}
    if(T>T0&&T<T1){const p=this.tip(T);S.star(p[0],p[1]+sin(p[0]*.06+T*2)*1.6,AU[2],2,1.2);S.lamp(p[0],p[1],18,'#ffcf4a',.6);for(let i=0;i<9;i++){const q=(T*2.6+hash(i,1))%1;S.air([[p[0]+(hash(i,2)-.5)*16*q,p[1]-6*q+26*q*q,i%2?INK[0]:AU[1],i%2?0:.8]])}}
    // the letters come off the page: each gathers, then flies to the right as a comet of gold
    const fly=T-5.13;if(fly>0&&fly<1.5)for(let n=0;n<WORD.length;n++){const t=fly-(WORD.length-1-n)*.09;const k=t<=0?0:Math.pow(clamp(t/.62),2.2),cx=X0+n*STEP+9,cy=Y0+14,dx=k*(150-cx+20),z=1-k*.35,px=[];if(k>=1)continue;
      for(const q of PAGE.values()){if(q.i!==n||q.dry)continue;const x=cx+(q.x-cx)*z+dx,y=cy+(q.y-cy)*z+k*26-(t<=0?0:sin(clamp(t/.3)*PI)*4);px.push([x,y,q.d<.3?AU[3]:q.d<.72?AU[2]:AU[1],.8]);if(k>.02&&hash(q.x,q.y)>.72)for(let j=1;j<4;j++)px.push([x-j*(3+k*16)*(.5+hash(q.y,q.x)),y-j*k*1.5,j<2?AU[2]:AU[1],.9])}S.air(px)}}};
