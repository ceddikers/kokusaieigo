'use strict';
// Mythic pieces for a master of paper charms, as in old court tales of the onmyoji (our own): charmrobe, charmcap, paperguard, stormfan.
// White paper, deep violet silk and red ink; the light is the orchid fire that runs along the signs.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,sway}=M,W0=WARDROBE;
  const PA=['#8c82b4','#c6bee2','#f2eefb','#ffffff'],VI=['#1c0f3a','#3a2270','#6240ac','#9a78de'],RD=['#7a1020','#c4202c','#f24a3c','#ffa088'],GO=['#80521a','#cc922e','#ffd468','#fff4c0'],OR=['#6a1c9c','#b444e6','#e493ff','#fbe2ff','#ffffff'],INK='#2a1a3c';
  // one paper charm with its red sign: a which way it hangs, turn how much of its face is seen (-1 to 1)
  const charm=M.charm=(S,x,y,a,L,W,turn=1,i=0,g=0,o)=>{const c=cos(a),s=sin(a),w=max(.5,W*abs(turn)),l=[];S.part(S.scan(x-L,y-L,x+L,y+L,(X,Y)=>{const dx=X-x,dy=Y-y,u=(dx*c+dy*s)/(L/2),v=(-dx*s+dy*c)/(w/2);if(abs(u)>1||abs(v)>1)return null;if(turn<0)return[PA[abs(v)>.7?0:1],g*.4];
      const k=u*3.2,h=v*1.6,line=L<15?abs(h)<.36&&u>-.5&&u<.42||hyp(k+2.1,h)<.62:abs(u)>.78?abs(v)<.7&&W>3:i%3===0?abs(hyp(k,h)-1.1)<.5||abs(h)<.32&&abs(k)>1:i%3===1?abs(h)<.34||abs(cyc(k,1.6)-.8)<.34:abs(h+sin(k*2.2)*.7)<.42;return line&&W>2.4?[RD[g>.5?2:1],g]:[PA[v<-.3?3:2],g*.6]}),o)};
  // the five-pointed sign, drawn as lines of light
  const sign=(S,cx,cy,R,a,k,flat=1)=>{const l=[],p=i=>[cx+cos(a+i*4*PI/5)*R,cy+sin(a+i*4*PI/5)*R*flat];for(let i=0;i<5;i++){const q=clamp(k*5-i),[x,y]=p(i),[u,v]=p(i+1),n=max(1,round(hyp(u-x,v-y)*q));if(q<=0)break;for(let j=0;j<=n;j++){const f=j/n*q;l.push([mix(x,u,f),mix(y,v,f),j%7<2?'#ffffff':OR[2],.9])}}M.dots(S,l)};
  M.shape(OR,(a,k)=>max(.707/max(abs(cos(a+k)),abs(sin(a+k))),.707/max(abs(cos(a+k+PI/4)),abs(sin(a+k+PI/4)))));

  // ================= the guardian: hundreds of charms have folded themselves into a giant =================
  M.back('paperguard',{secs:5,make(snug){const G=M.glide();return{
    back(S){G.step(S);const t=S.t,T=S.T,z=snug?.5:1,lag=G.to('l',S.lag,4);
      // special: it falls apart into charms, they make the sign, and it folds itself together again, far bigger
      const gone=T<0?0:ease(span(T,.1,.6))*(1-ease(span(T,1.7,2.15))),big=T<0?0:ease(span(T,1.7,2.2))*(1-ease(span(T,4.1,4.8))),clap=T<0?0:ease(span(T,2.45,2.68))*(1-ease(span(T,3.5,4))),Z=z*(1+.2*big);
      const X=(snug?4:-6)+S.bx*.5-lag*.8*z,Y=(snug?4:-7)+S.by*.4+sway(t,3.8,snug?.5:1.5)-big*4;this.o={X,Y,Z,gone,big,clap};const at=(u,v)=>[X+u*Z,Y+v*Z];
      if(!snug){S.lamp(X,Y,40,OR[1],.45+.4*big);const R=31;S.air(S.scan(X-R,Y-R,X+R,Y+R,(x,y)=>{const u=x-X,v=y-Y,d=hyp(u,v);if(d>R||d<R-5)return null;const a=atan2(v,u)/(2*PI);return d>R-1.1||d<R-4?[OR[1],.5]:cyc(a*30+t*.35,1)<.42?[OR[2],.5]:null}),{under:1});if(gone<.2)sign(S,X,Y,25.6,-PI/2-t*.12,1)}
      if(gone>=1)return;const keep=(x,y)=>gone<=0||hash(floor(x/3),floor(y/3))>gone;
      const sheet=(p,f)=>{const q=p.map(([a,b])=>at(a,b));S.part(S.scan(min(...q.map(a=>a[0]))-1,min(...q.map(a=>a[1]))-1,max(...q.map(a=>a[0]))+1,max(...q.map(a=>a[1]))+1,(x,y)=>M.inside(q,x+.01,y+.01)&&keep(x,y)?f((x-X)/Z,(y-Y)/Z,x,y):null))};
      // a fan of folded paper behind the head, each blade with one red seal
      if(!snug)for(const j of[0,8,1,7,2,6,3,5,4]){const g=-90+(j-4)*24+sway(t,3.6,2,j),q=g*rad,r=(13+1.4*sin(t*1.8+j))*Z,L=(j%2?23:27)*Z,o=[X+cos(q)*r,Y-5*Z+sin(q)*r];if(gone>=.3)continue;M.feather(S,o,g,L,8.4*Z,[PA[0],PA[1],PA[2],PA[3]],{tip:[OR[3],OR[2]],glow:.8});M.ball(S,o[0]+cos(q)*L*.56,o[1]+sin(q)*L*.56,1.9*Z,1.9*Z,RD,null,{sep:0})}
      // the skirt: five folds that swing one after the other, violet in the depth between them
      sheet([[-15,17],[15,17],[21+sway(t,3,1),37],[-21+sway(t,3,1,1),37]],(u,v)=>[VI[abs(u)<9?0:1],0]);
      for(const[i,u]of[[0,-13],[4,13],[1,-6.6],[3,6.6],[2,0]]){const d=sway(t,2.8,1.8,i*.8)-lag*.8,w=4.6,b=38-abs(i-2)*1.4;sheet([[u-w*.8,15],[u+w*.8,15],[u*1.34+w+d,b],[u*1.34+d,b+3],[u*1.34-w+d,b]],(x,y)=>{const c=u*(1+(y-15)/23*.34)+d*(y-15)/23,e=x-c;if(y>b-2.2-abs(e)*.3+.6)return[OR[2],.6];if(y>b-4.4)return[VI[2],0];return[PA[e<-w*.45?3:e<w*.1?2:e<w*.55?1:0],e<0?.15:0]})}
      // the body: a coat that crosses over the breast, bound with a broad sash
      sheet([[-20,8],[-8,3],[8,3],[20,8],[17,24],[-17,24]],(u,v)=>{if(v>18&&v<23)return abs(u)<3.4&&v<22.6?[GO[u<0?3:2],.4]:[RD[v<19.2?2:cyc(u,4)<1?0:1],0];const x=abs(u)-(v-3)*.5;if(u*1+0>=-(v-3)*.5&&abs(u-(10-(v-3)*.78))<1.2||abs(u+(10-(v-3)*.78))<1.2&&v<13)return[OR[1],.4];if(abs(u-(10-(v-3)*.78))<2.6||abs(u+(10-(v-3)*.78))<2.6&&v<13)return[VI[2],0];return[PA[u<-9?3:u<2?2:u<11?1:0],.1]});
      // the sleeves: long, square and heavy, with violet in the opening and a hand of light
      for(const s of[-1,1]){const up=big*9,in_=clap*(s>0?9:12),a=s*(31-in_)+sway(t,3.4,1,s),b=8-up*1.1-clap*3+sway(t,2.9,1.2,s*2),q=[[s*12,4],[s*20,6],[a+s*3,b-6],[a+s*7,b+15+up*.3],[a+s*3,b+18+up*.3],[a-s*9,b+17],[s*14,16]];
        sheet(q,(u,v)=>{const e=(u-a)*s,low=v-(b+11.6);if(e>3.6)return low>1?[GO[2],.4]:[VI[e>5.4?2:0],0];if(low>2.8)return[OR[2],.5];if(low>.6)return[VI[2],0];if(low>-1)return GO[s<0?3:2];const k=cyc((u-s*12)*s*.42+v*.3,5);return[PA[k<.9?0:k<3?s<0?3:2:s<0?2:1],.1]});this['h'+s]=at(a+s*2,b+4)}
      // the hat, the head, and the sheet of paper that is its face
      M.form(S,[['t',[[0,-14,6.4],[-1,-21,5.4],[-4,-27,3.6]]]],e=>keep(e.x,e.y)?[e.v>-14.6?GO[2]:VI[tone(e.l)],e.v>-14.6?.4:0]:null,{},[X,Y,Z]);
      M.form(S,[['b',0,-6,11.4,11]],e=>keep(e.x,e.y)?PA[max(0,tone(e.l)-1)]:null,{},[X,Y,Z]);
      const eye=T<0&&cyc(t,5.4)<.14?.15:1+big*.35;sheet([[-8.6,-15],[8.6,-15],[9.4+sway(t,2.4,.6),8],[0+sway(t,2.4,.8),10.6],[-9.4+sway(t,2.4,.6),8]],(u,v)=>{const w=5.4*(1-pow(u/7.4,2))*eye*.62;if(abs(u)<7.4&&abs(v+3)<w){const d=hyp(u,(v+3)/max(.5,eye));return d<1.3?['#ffffff',1]:d<2.9?[RD[1],1]:abs(v+3)>w-1.1?[INK,0]:[RD[3],.8]}if(abs(u)<7.4&&abs(v+3)<w+1.1)return[RD[1],.7];
          if(v<-9.6&&abs(abs(u)-abs(v+15)*.42)<.75||abs(v+13)<.6&&abs(u)<4)return[INK,0];if(v>1.6&&v<8&&(abs(u)<.7||abs(cyc(v,2.8)-1.2)<.6&&abs(u)<3.6-(v-2)*.2))return[RD[1],.3];return[PA[u<-7?3:u>7?1:2],.25]});
      if(!snug)S.lamp(...at(0,-3),11+7*big,RD[2],.75)},
    front(S){const t=S.t,T=S.T,{X,Y,Z,gone,big,clap}=this.o,n=snug?4:7;
      // charms that go round it, and through the special
      for(let i=0;i<n;i++){const a=t*.5+i*2*PI/n,f=sin(a)>-.2&&(snug||abs(cos(a)-.42)>.3);if(!f&&gone<.05)continue;charm(S,X+cos(a)*(snug?17:36)+(snug?2:4),Y+8*Z+sin(a)*(snug?5:12),PI/2+cos(a)*.25,(snug?6.4:10),snug?3.4:5.2,.55+.45*abs(cos(a*1.5+t)),i,.5)}
      if(snug)return;M.motes(S,7,2.6,(i,q)=>[X-30+hash(i,2)*62,34-q*40,OR[1+i%3],1-q],{under:1});if(T<0)return;
      const cx=14,cy=4;if(gone>0&&T<2.2)for(let i=0;i<15;i++){const a0=i*2.4,k=ease(span(T,.1+hash(i,2)*.2,.95+hash(i,2)*.2)),e=ease(span(T,1.65,2.1)),j=i%5,q=(i%3+.5)/3,A=-PI/2+T*1.1,p=m=>[cx+cos(A+m*4*PI/5)*37,cy+sin(A+m*4*PI/5)*31],[x0,y0]=[X+(hash(i,4)-.5)*36,Y+(hash(i,5)-.5)*46],m=floor(i/3),[u,v]=p(m),[u1,v1]=p(m+1),gx=mix(u,u1,q),gy=mix(v,v1,q),x=mix(mix(x0,gx,k),x0,e)+sin(k*PI)*cos(a0)*16,y=mix(mix(y0,gy,k),y0,e)+sin(k*PI)*sin(a0)*12;charm(S,x,y,mix(a0,atan2(v1-v,u1-u),k),13,6.4,k<1?cos(T*11+i):1,i,k)}
      if(T>.95&&T<1.9){sign(S,cx,cy,37,-PI/2+T*1.1,span(T,.95,1.3),31/37);if(T>1.3&&T<1.5)S.flash=max(S.flash,.3)}
      if(T>1.75&&T<2.6){const k=span(T,1.75,2.5);M.shock(S,X,Y+4,out(k)*56,8,k,OR);S.flash=max(S.flash,.4*(1-span(T,1.75,1.95)))}
      // it brings its hands together, and the sound can be seen
      if(clap>.6){const[hx,hy]=[18+S.bx,-3+S.by];for(let j=0;j<3;j++){const k=span(T,2.66+j*.24,3.5+j*.24);M.shock(S,hx,hy,out(k)*(66-j*10),7,k,j===1?[RD[1],RD[2],RD[3],'#ffffff']:OR,1)}if(T<2.85)S.flash=max(S.flash,.5*(1-span(T,2.66,2.85)));for(let i=0;i<10;i++){const k=span(T,2.66,3.6+hash(i,1)*.6),a=i*PI/5+.1;if(k>0&&k<1)charm(S,hx+cos(a)*out(k)*62,hy+sin(a)*out(k)*50,a,10,5,cos(k*9+i),i,1-k)}}}}}});

  // ================= the fan: as wide as a door, painted with wind and a red sun =================
  M.weapon('stormfan',{secs:4,small:.62,z:1.1,sweep:(k,t,x,y)=>k<.18?'#ffffff':k<.4?PA[2]:k<.68?OR[2]:hash(x,y)<.4?OR[1]:null,make(z,snug){
    const fan=(S,x,y,R,a,half,t,g=0)=>S.part(S.scan(x-R-2,y-R-2,x+R+2,min(39,y+R+2),(X,Y)=>{const dx=X-x,dy=Y-y,d=hyp(dx,dy)/R,b=cyc(atan2(dy,dx)/rad-a+180,360)-180;if(abs(b)>half+1.4&&d>.12)return null;const n=9,q=(b+half)/(2*half)*n,f=cyc(q,1),tip=1-.045*abs(f-.5)*2;if(d>tip||d<.02)return null;if(d<.09)return[GO[d<.05?3:2],.4];if(abs(b)>half-1.6/d*(20/R))return[RD[b<0?2:1],0];
        if(d<.42)return f<.42?[d<.4?GO[f<.2?3:2]:GO[1],0]:null;if(d>tip-.055)return[GO[f<.5?3:2],.4];if(d<.47)return[GO[1],0];
        // the picture: a sun, clouds, and three bands of wind
        const u=d*cos(b*rad),v=d*sin(b*rad),lit=f<.5?1:0;if(hyp(u-.74,v+.2)<.135)return[RD[lit?2:1],.5];const w=d-.6-.05*sin(b*.12+t*1.6);if(abs(w)<.024||abs(w-.09)<.02&&b>-14||abs(w-.2)<.02&&b>8)return[OR[lit?2:1],.6+g*.4];if(d>.86)return[VI[lit?3:2],0];if(d>.8&&(X+Y)&1)return[VI[3],0];return[PA[lit?3:2],0]}));
    return{draw(S,H){const t=S.posed?.7:S.t,T=S.T,F=M.hold(S,H,z,30),shut=T<0?0:ease(span(T,.05,.35))*(1-out(span(T,.75,.9))),wave=T<0?0:sin(span(T,.95,1.35)*PI)*-46+sin(span(T,1.9,2.35)*PI)*50,h=mix(50,5,shut)+(T<0?sway(t,3.2,2.4):0),a=F.a+25+wave+shut*-26,[x,y]=F.at(1.5);this.o=[x,y,a];const R=33*z;
        if(!snug)S.lamp(x+cos(a*rad)*R*.6,y+sin(a*rad)*R*.6,26,OR[1],.3+.4*shut);fan(S,x,y,R,a,h,t,T>0?1:0);
        // two long cords with tassels
        if(!snug)for(const i of[0,1]){const p=[];for(let j=0;j<=7;j++)p.push([x-S.lag*j*.35-j*(1.5+i*.5),min(38,y+j*(1.3+i*.7)+sin(t*3-j*.7+i)*j*.35),.8]);M.tube(S,p,[VI[1],VI[2],VI[3],OR[2]]);const e=p[7];S.poly([[e[0]-1.4,e[1]],[e[0]+1.4,e[1]],[e[0]+2,e[1]+4],[e[0]-2,e[1]+4]],(X,Y)=>RD[X&1?2:1])}},
      front(S){if(snug)return;const t=S.t,T=S.T,[x,y,a]=this.o;M.motes(S,5,2.2,(i,q)=>{const b=(a-40+hash(i,2)*80)*rad,r=20+q*22;return[x+cos(b)*r+q*8,y+sin(b)*r+sin(q*9+i)*2,OR[1+i%3],1-q]});if(T<0)return;
        // special: one stroke sends blades of wind, the other calls a whirlwind full of charms
        for(let j=0;j<3;j++){const k=span(T,1.05+j*.12,1.95+j*.12);if(k<=0||k>=1)continue;const X0=24+out(k)*(70-j*6),R=25+k*13-j*4;S.air(S.scan(X0-R,2-R,X0+R*.4,2+R,(X,Y)=>{const u=X-X0+R*.55,v=(Y-2)*.94,d=hyp(u,v),e=atan2(v,u);if(abs(e)>1.15)return null;const w=5.4*cos(e*1.3)*(1-k*.6),q=R*.95-d;return q>0&&q<w?[q<w*.3?'#ffffff':q<w*.65?OR[3]:OR[2],1]:q>w&&q<w+3&&noise(e*7,d*.3+T*9)>.62?[OR[1],.6]:null}))}
        if(T>1.95&&T<3.85){const g=ease(span(T,1.95,2.3))*(1-ease(span(T,3.35,3.85))),X=62-(1-span(T,1.95,2.5))*30,l=[],b=[];for(let i=0;i<420;i++){const q=(i%140)/140,A=q*15+T*13+floor(i/140)*2.1,r=(5+q*q*22)*g,Y=38-q*78*g,px=X+sin(q*4-T*3)*4*q+cos(A)*r,py=Y+sin(A)*r*.24;(sin(A)>0?l:b).push([px,py,sin(A)>.5?'#ffffff':OR[1+floor(i/140)],g],[px,py+1,OR[sin(A)>0?2:1],g*.7])}M.dots(S,b);S.lamp(X,8,36,OR[1],.6*g);for(let i=0;i<11;i++){const q=cyc(hash(i,1)+T*.5,1),A=T*8+i*1.7,r=(7+q*q*24)*g;if(g>.2)charm(S,X+cos(A)*r,38-q*74*g+sin(A)*r*.24,A,8.4,4.4,cos(A*1.3),i,.7)}M.dots(S,l)}
        if(T>1.05&&T<1.25)S.flash=max(S.flash,.3*(1-span(T,1.05,1.25)))}}}});

  // ================= the robe of the old court =================
  {const{sew,COAT,at,cuff,guard,legs,flare,clamp:cl}=W0.sewing;
    const top=sew(COAT,(x,y,s)=>y===7?RD[cl(s,1,2)]:x===5&&y<7?VI[cl(s,1,3)]:x===6&&y<2||x===4&&y<2?RD[1]:y>8?VI[cl(s,0,2)]:PA[s]);
    M.suit('charmrobe',{secs:3.8,small:.72,C:{p:PA,v:VI},top,wear:{topC:'p',legs:'v',upper:'v',shoe:'p'},
      collar(K,ph){for(const[hip,foot,near]of legs(K))K.part(K.limb(hip,[foot[0],foot[1]-.4],6,near?VI:[VI[0],VI[0],VI[1],VI[2]]),1);
        flare(K,8,(q,s,j,x)=>j>7?RD[2]:j>6?VI[1]:j>3&&(x+j)%6===0?OR[2]:PA[cl(s,0,3)],3);at(K,['rRrRrRrRrR','.r......r.'],{r:RD[1],R:RD[2]},11,26,1);
        // the sign on the breast, in light
        at(K,['..o..','ooOoo','.oOo.','.o.o.'],{o:OR[1],O:OR[3]},12,20)},
      sleeve(K,e,h,ph){const w=ph%2;K.part([[-3,-1],[-4,0],[-4,1],[-4,2],[-4,3],[-3,4],[-2,5]].flatMap(([a,b],i)=>[0,1,2,3,4,5].map(k=>[round(h[0])+a+k-1,round(h[1])+b+(w&&i>4?1:0),i>5?RD[2]:i>4?VI[2]:k<1?PA[3]:k<4?PA[2]:PA[1]])).filter((q,i,l)=>q[0]<round(h[0])+2||q[1]>round(h[1])+2),1);cuff(K,e,h,5.6,PA,3.2)},
      make(z,snug){const G=M.glide();return{back(S){G.step(S);if(!snug)M.ground(S,28,(d,a,e,X,Y)=>{const s=cyc(a*8+S.t*.1,1);if(e(.95)<.62)return[OR[3],.8];if(e(.66)<.5)return[OR[2],.7];if(d>.7&&d<.92){if(abs(s-.5)<.26)return abs(d-.81)<.035?RD[1]:abs(s-.5)<.07?RD[2]:[PA[2],.2];return VI[0]}if(d<.66){const q=cyc(a*5-S.t*.1,1);return abs(q-.5)<.12+.16*(1-d)?[OR[1],.6]:(X+Y)&1?VI[1]:VI[0]}return null});const t=S.t,T=S.T,x=S.bx,y=S.by,w=T>=0?1+.45*ease(span(T,.2,.8))*(1-ease(span(T,2.8,3.6))):1;if(!snug)S.lamp(-4+x,30+y,28,OR[1],.3);
          // the train: white over violet, with a flight of paper birds up from the hem
          M.cloth(S,[10+x,19+y],[19+x,19+y],snug?18:20,[snug?14:31*w,snug?4:9*w],(u,v,s)=>v>.94?[OR[2],.6]:VI[cl(s,0,3)],{z:snug?.6:1,seed:2});
          M.cloth(S,[8+x,18+y],[18+x,18+y],snug?16:18,[snug?12:25*w,snug?3:6*w],(u,v,s,X,Y)=>{const e=min(u,1-u)*30;if(v>.94)return[RD[2],.2];if(v>.88)return VI[2];if(e<1.2)return RD[1];if(!snug)for(const[a,b,r]of[[.3,.62,5],[.62,.42,4],[.2,.3,3.4]]){const q=(u-a)*28,p=(v-b)*19;if(abs(abs(q)*.5-p-1)<.95&&abs(q)<r||abs(q)<.8&&p>-1.6&&p<2.4)return[OR[1],.5]}return PA[v<.1?3:s]},{z:snug?.6:1,seed:4})},
        front(S){if(snug)return;const t=S.t,T=S.T,x=S.bx,y=S.by;M.motes(S,5,2.8,(i,q)=>[-10+hash(i,2)*44+x,38-q*26,OR[1+i%3],1-q]);if(T<0)return;
          // special: charms rise from the sleeves and stand round the wearer like a wall; the ground carries the sign
          const k=ease(span(T,.2,.8))*(1-ease(span(T,2.9,3.6))),R=33*k;if(R>2){S.air(S.scan(14-R+x,36-R*.3,14+R+x,41,(X,Y)=>{const d=hyp(X-14-x,(Y-36)/.27)/R;return d>1?null:d>.93?['#ffffff',1]:d>.8&&d<.85?[OR[2],.8]:null}),{under:1});const l=[],p=i=>[14+x+cos(-PI/2+T*.7+i*4*PI/5)*R*.8,36+sin(-PI/2+T*.7+i*4*PI/5)*R*.8*.27];for(let i=0;i<5;i++)l.push(...M.ln(p(i),p(i+1),OR[2]).map(q=>[...q,.9]));M.dots(S,l,{under:1})}
          const n=9;for(const front of[0,1])for(let i=0;i<n;i++){const a=i*2*PI/n+T*1.8;if((sin(a)>0)!==!!front)continue;const q=ease(span(T,.25+i*.035,.8+i*.035)),off=ease(span(T,2.75,3.5)),r=26*q+off*46;if(q<=0||off>=1)continue;charm(S,14+x+cos(a)*r,24+y+sin(a)*r*.27-q*2+sin(T*4+i)*1.4-off*14,PI/2+(1-q)*4+off*3,front?13:10.6,front?6.6:5,off>0?cos(off*8+i):max(.3,abs(sin(a))),i,k,front?undefined:{under:1})}
          if(T>.75&&T<1.5){const q=span(T,.75,1.45);M.shock(S,14+x,37,out(q)*54,7,q,OR,.28,{under:1});S.flash=max(S.flash,.35*(1-span(T,.75,.92)))}}}}})}

  // ================= the tall cap of the court, with a charm on it and two cords =================
  M.hat('charmcap',(S,n)=>{const w=[0,1,0,-1][n];S.horn([[10,-2.4,5.4],[7.6,-4.4,4.7],[3.6,-6.2,3.6],[-1,-7,2.3],[-4.4,-6,1.3]],[VI[0],VI[1],VI[2],VI[3]],1,(k,z)=>floor(k*26)%6===0?VI[0]:null);
      const o=[];for(let x=2;x<=18;x++){const y=round(1.6-1.4*sin((x-2)/16*PI));o.push([x,y-1,GO[3]],[x,y,RD[2]],[x,y+1,GO[1]])}S.part(o,1);
      // the charm in front
      S.part(M.fill(7,-8,12,0,(x,y)=>{const u=x-9.5;if(abs(u)>2.6)return null;return y===-8||y===0?GO[2]:x===7?PA[3]:x===12?PA[1]:(y===-7&&abs(u)<2)||(x===(y&1?9:10)&&y>-6)||(y===-4&&abs(u)<2)||(y===-1&&abs(u)<2)?RD[n%2?2:1]:PA[2]}),1);
      for(const[x,d]of[[1,-1],[18,1]]){for(let j=0;j<9;j++)S.part([[x+(j>4&&w*d>0?d:0),2+j,j%3?RD[2]:GO[3]]],0);S.part([[x+(w*d>0?d:0),11,GO[3]],[x+(w*d>0?d:0),12,OR[2]],[x+(w*d>0?d:0),13,OR[1]]],0)}},
    (S,n)=>{// two paper charms float behind the head
      for(const[cx,cy,a]of[[-7,3+[0,1,1,0][n],-18],[25,1+[1,0,0,1][n],16]]){const c=cos(a*rad),s=sin(a*rad);S.part(M.fill(cx-7,cy-9,cx+7,cy+9,(x,y)=>{const u=(x-cx)*c+(y-cy)*s,v=-(x-cx)*s+(y-cy)*c;if(abs(u)>2.7||abs(v)>6)return null;return abs(v)>5.2?OR[2]:abs(u)<.6&&abs(v)<4||abs(abs(v)-2.2)<.6&&abs(u)<1.8?RD[2]:u<0?PA[3]:PA[2]}),1)}});
})();
