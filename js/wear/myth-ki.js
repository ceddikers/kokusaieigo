'use strict';
// Mythic pieces of a tiger-fist master (our own hero): fightergi, spirithair, tigerspirit, spiritorb.
// White clothes with an indigo sash, a striped mane, and one light: the blue-white fire of the tiger's spirit.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,sway}=M,W0=WARDROBE;
  const AU=['#0c3aa0','#1f7ef4','#62caff','#c4f2ff','#ffffff'],WT=['#8a8db4','#c4c8e2','#eff1fb','#ffffff'],IN=['#12143a','#232866','#3d48a4','#6e80de'],HR=['#a01c1c','#f0501c','#ffa232','#ffec98'],BK=['#0c0a14','#1e1c2c','#38364e','#626080'],GO=['#8a5a18','#d89a30','#ffd566','#fff4c4'];
  M.shape(AU,(a,k)=>.72+.28*pow(cyc(a*7/(2*PI)+k*.35,1),1.5));

  // ================= the spirit itself: a tiger as big as a house stands behind its fighter =================
  M.back('tigerspirit',{secs:4.8,make(snug){const G=M.glide();return{
    back(S){G.step(S);const t=S.t,T=S.T,z=snug?.5:1,lag=G.to('l',S.lag,5);
      // special: it lowers its head, roars so that the air shakes, and strikes with both paws
      const roar=T<0?0:ease(span(T,.5,.85))*(1-ease(span(T,2.3,2.7))),low=T<0?0:ease(span(T,0,.5))*(1-ease(span(T,.5,.8))),shake=roar>.5?sin(T*70)*.9:0,grow=1+.13*roar,claw=T<0?0:sin(span(T,2.6,3.5)*PI);
      const Z=z*grow*(snug?1:1.14),X=(snug?1:-7)+S.bx*.5-lag*.8*z+shake,Y=(snug?2:-11)+S.by*.4+sway(t,3.6,snug?.4:1.4)+low*5,mis=(e,k=0)=>noise(e.u*.17+3,e.v*.17-t*.9)>.62-k; // the fire it is made of has holes
      if(!snug){S.lamp(X,Y,42,AU[1],.5+.4*roar);S.lamp(X-4,Y+26,30,AU[1],.35)}
      const IN_=['#071a5c','#0c3aa0','#1a5fe0','#3f9cff'];
      const stripe=(u,v)=>{const a=abs(u);return v<-4.4&&(a<1||abs(v+11.4-a*.62)<.9&&a>1&&a<8||abs(v+7.6-a*.5)<.8&&a>1.4&&a<6)||a>9.6&&(abs(v+4.4-(17-a)*.42)<.9||abs(v-.6-(17-a)*.22)<.9||abs(v-5.2+(17-a)*.05)<.9)};
      // the edge towards the light is white fire, the far edge blue fire; within, it is as dark as deep water
      const C=(e,k=0)=>e.top||e.left?[AU[e.top?4:3],.9]:e.right||e.bot?[AU[2],.6]:[IN_[clamp(tone(e.l+k),0,3)],.15],g=.45;
      // the body: a stream of fire that comes up from the ground
      if(!snug)M.form(S,[['t',[[-30-lag,36,4],[-29-lag,22,10],[-20,8,14],[-8,0,14]]],['t',[[-6,2,14],[-9,18,15],[-12,37,10]]],['t',[[-2,4,13],[8,18,10],[14,36,6]]]],e=>{const h=noise(e.u*.13,e.v*.12+t*1.7);if(h<(e.v-4)*.019+.1)return null;if(h<(e.v-4)*.019+.17)return[AU[3],.8];return cyc(e.v*.55+sin(e.u*.4)*2-e.u*.12,6.4)<1.4?[AU[2],.6]:[IN_[clamp(tone(e.l),0,3)],.15]},{bare:1,sep:0},[S.bx*.6,S.by*.4,1]);
      // the ears, the head
      const at=[X,Y,Z];
      for(const s of[-1,1]){M.form(S,[['b',s*12.4,-11.4,5,5.4]],e=>C(e),{},at);M.form(S,[['b',s*12.2,-10.4,2.5,3]],e=>[AU[2],.5],{sep:0},at)}
      const jaw=roar*8+claw*4;
      if(jaw>.4)M.form(S,[['b',0,9+jaw,7.8,4.8]],e=>C(e),{},at),M.form(S,[['b',0,8+jaw*.55,6.4,2.4+jaw*.5]],e=>e.v>8+jaw*.8?['#ff7a90',.5]:['#04082c',0],{sep:0},at);
      M.form(S,[['b',0,-1,17,12.6],['b',-12.4,3.4,7,7],['b',12.4,3.4,7,7],['b',0,-6.4,11,7.4],['b',-4.4,7.2,5.8,4.6,9],['b',4.4,7.2,5.8,4.6,9]],e=>{const w=e.i>3;if(!w&&stripe(e.u,e.v))return[AU[3],.8];if(w)return e.top?[AU[4],.6]:[AU[clamp(tone(e.l+.4)+1,2,4)],.5];if(abs(e.v+3.6-abs(e.u)*.42*-1)<.9&&abs(e.u)>2&&abs(e.u)<10.6)return[AU[4],.8];return C(e,.1)},{},at);
      // whisker tufts, nose, fangs
      for(const s of[-1,1])for(const[a,l]of[[12,8],[34,7]])M.feather(S,[X+s*14*Z,Y+(5+a*.08)*Z],s>0?a:180-a,l*Z,4*Z,AU,{glow:g});
      S.poly([[-2.6,3.2],[2.6,3.2],[0,6]].map(([a,b])=>[X+a*Z,Y+b*Z]),['#ff9ab0',.5],{sep:0});
      for(const s of[-1,1]){S.poly([[s*5.6,10.4],[s*3,10.8],[s*4.4,15.4+roar*1.5]].map(([a,b])=>[X+a*Z,Y+b*Z]),['#ffffff',.6]);if(jaw>3)S.poly([[s*4.4,8.6+jaw],[s*2.4,8.6+jaw],[s*3.6,4.6+jaw]].map(([a,b])=>[X+a*Z,Y+b*Z]),['#ffffff',.6])}
      // the eyes: the only gold there is
      const blink=T<0&&cyc(t,5)<.13;for(const s of[-1,1]){if(blink)S.part(M.ln([X+s*3.6*Z,Y+.4*Z],[X+s*9*Z,Y-1.6*Z],AU[0]),{sep:0});else{S.poly([[s*3,1.2],[s*9.6,-3.4],[s*8.6,1.4],[s*5,2.4]].map(([a,b])=>[X+a*Z,Y+b*Z]),(x,y)=>[y<Y-1.2*Z?GO[2]:GO[3],1],{});S.part([[X+s*6.4*Z,Y-.6*Z,'#201004',0],[X+s*6.4*Z,Y+.4*Z,'#201004',0]],{sep:0})}if(!snug)S.lamp(X+s*6.4*Z,Y-.6,8+6*roar,GO[2],.6)}
      // fire along the top of its head
      for(let i=0;i<(snug?4:7);i++){const n=snug?4:7,u=(i-(n-1)/2)*(26/n);M.flame(S,X+u*Z,Y+(-11.6+abs(u)*.2)*Z,(9+4*sin(i*2+t*3)+6*roar)*Z,4.6*Z,[AU[1],AU[2],AU[3],AU[4]],i,-90-u*1.6+lag*3)}
      // the far paw rests on the air
      const paw=(px,py,r,a)=>{M.form(S,[['b',0,0,7,6],['b',5.6,-3.6,3,2.7],['b',7,0,3,2.7],['b',5.6,3.4,3,2.7]],e=>cyc(e.u+8,4)<1.2&&e.i===0&&e.u<2?[AU[3],.8]:C(e,.1),{},[px,py,r]);for(const[u,v]of[[8,-4.6],[9.6,0],[8,4.4]])S.poly([[px+u*r,py+(v-1.1)*r],[px+(u+4.4)*r,py+(v+.6)*r],[px+u*r,py+(v+1.3)*r]],['#ffffff',.8])};this.paw=paw;this.c=claw;
      if(!snug)paw(33+S.bx+sway(t,3.1,1)-claw*6,-9+S.by+sway(t,2.7,1.4)-claw*10,.84);else paw(26+S.bx*.4,5+sway(t,3,.5),.46);
      if(roar>.6&&!snug)for(let i=0;i<4;i++){const k=cyc(T*1.5+i*.25,1);M.shock(S,X+2,Y+12,12+k*66,4,k*.95,AU,.8,{under:1})}
      if(T>.8&&T<1)S.flash=max(S.flash,.3)},
    front(S){if(snug)return;const t=S.t,T=S.T;M.motes(S,9,1.8,(i,q)=>[-28+hash(i,3)*72,38-q*(34+20*hash(i,5)),AU[2+i%3],1-q],{under:1});
      if(T>2.7&&T<3.9){ // two strokes of three claws, one across the other
        for(const[j,s]of[[0,1],[1,-1]]){const k=span(T,2.75+j*.28,3.45+j*.28);if(k<=0||k>=1)continue;const r=span(k,0,.25),f=1-span(k,.35,1);for(let i=-1;i<2;i++){S.air(S.scan(-14,-44,84,38,(x,y)=>{const u=(x-34)/36*s,v=(y+4)/34;const a=(u*.7+v*.72),b=(-u*.72+v*.7)*34-i*8.4+a*a*7;if(abs(a)>1||a*.5+.5>r)return null;const w=3.2*(1-a*a)*f;return abs(b)>w?null:[abs(b)<w*.5?'#ffffff':abs(b)<w*.8?AU[3]:AU[1],1]}))}if(k<.12)S.flash=max(S.flash,.3)}}}}}});

  // ================= the eye of the tiger, held by three claws of light =================
  M.weapon('spiritorb',{secs:4.2,small:.62,z:1.12,sweep:(k,t,x,y)=>k<.2?'#ffffff':k<.45?AU[3]:k<.75?AU[2]:hash(x,y)<.4?AU[1]:null,make(z,snug){
    const orb=(S,x,y,r,t,hot=0)=>{
      for(let i=0;i<3;i++){const a0=t*1.3+i*2*PI/3,R=r*1.5,p=[];for(let j=0;j<=7;j++){const q=j/7,b=a0+q*1.75;p.push([x+cos(b)*R*(1.06-.2*q),y+sin(b)*R*(1.06-.2*q),max(.5,r*.26*sin(PI*pow(1-q,.62)*.92+.1))])}S.tube(p,(q,v,l)=>[v<-.1||q>.8?'#ffffff':v<.5?AU[3]:AU[2],.9],{})}
      // the eye of the tiger: gold with a slit that narrows and widens, in a stone of deep blue with burning stripes
      const slit=(.17+.07*sin(t*1.9)+hot*.16)*r,lx=sin(t*.8)*r*.12,shut=!hot&&cyc(t,4.6)<.15;S.part(S.scan(x-r-2,y-r-2,x+r+2,y+r+2,(X,Y)=>{const u=X-x,v=Y-y,d=hyp(u,v)/r;if(d>1)return null;const l=(-u*.5-v*.8)/r;if(d>.86)return[l>-.1?'#ffffff':AU[2],1];
        const lid=r*.56*(1-pow(u/(r*.84),2));if(!shut&&abs(v)<lid){const e=hyp((u-lx),v*.92)/r;if(e<.5){if(abs(u-lx)<slit*(1-pow(v/(r*.56),2)))return['#0a0a20',0];return[e<.24?GO[3]:e<.4?GO[2]:GO[1],1]}return[AU[3],.6]}if(abs(abs(v)-abs(lid))<1.1)return['#ffffff',.9];
        return cyc(atan2(v,u)*2.3+d*2,1.05)<.34?[AU[2],.8]:[l>.2?'#1a5fe0':'#0c3aa0',.2]}),{sep:1});if(!snug)S.part([[x-r*.5,y-r*.6,'#ffffff',1],[x-r*.5+1,y-r*.6,'#ffffff',1]],{sep:0})};
    return{draw(S,H){const t=S.posed?.7:S.t,T=S.T,F=M.hold(S,H,z,20),[hx,hy]=F.at(0),full=T<0?0:ease(span(T,.1,1.1))*(1-span(T,1.15,1.35)),fire=T>=1.15&&T<2.95,back=T<0?1:T<1.15?1:T<3.1?0:out(span(T,3.1,3.7)),r=(8.4+sin(t*3)*.4+full*8)*z*back,[x,y]=F.at(17+full*5,1);this.o=[x,y,r];this.H=[hx,hy];
        // strips of cloth round the fist, and light that jumps from the hand to the ball
        M.ball(S,hx,hy,2.7*z,2.4*z,WT);
        if(r>1){if(!snug)S.lamp(x,y,24+full*20,AU[2],.8);orb(S,x,y,r,t,full);if(!snug)for(let i=0;i<2;i++){const s=floor(t*11)+i*9;if(hash(s,3)<.55){const a=hash(s,4)*2*PI;M.bolt(S,[x+cos(a)*r*.8,y+sin(a)*r*.8],[x+cos(a+.5)*r*1.9,y+sin(a+.5)*r*1.9],s,AU[2],3)}}}},
      front(S){if(snug)return;const t=S.t,T=S.T,[x,y,r]=this.o,[hx,hy]=this.H;
        if(T<0||T>3.6){M.motes(S,8,1.1,(i,q)=>{const a=i*2.4+hash(i,2)*3,d=(1-q)*(12+8*hash(i,3))+r;return[x+cos(a+q)*d,y+sin(a+q)*d,q<.5?AU[2]:'#ffffff',q]});return}
        // special: light runs in from all sides, and then all of it goes the other way at once
        if(T<1.15){const k=span(T,.05,1);M.dots(S,Array.from({length:46},(_,i)=>{const q=cyc(T*1.7+hash(i,1),1),a=i*2.4,d=(1-q)*(46+16*hash(i,2))+r;return[0,1,2].map(j=>[x+cos(a+q*.8)*(d+j*1.6),y+sin(a+q*.8)*(d+j*1.6),j?AU[2]:'#ffffff',q*k*(1-j*.25)])}).flat())}
        else if(T<2.95){const k=span(T,1.15,2.75),X=mix(hx+2,62,ease(k)),Y=hy-4-sin(min(1,k*1.05)*PI)*17,run=sin(T*15),g=.75,z=.7+.5*out(span(k,0,.35)),mouth=ease(span(k,.12,.3))*(1-ease(span(k,.75,.95)));
          S.lamp(X,Y,46,AU[1],.8);const tail=q=>{const u=max(0,k-q),x_=mix(hx+2,62,ease(u)),y_=hy-4-sin(min(1,u*1.05)*PI)*17;return[(x_-X)/z,(y_-Y)/z]},p=[0,.05,.1,.16,.23,.31,.4].map((q,i)=>{const[u,v]=tail(q);return[u-i*5.2,v+3+sin(T*13-i*.9)*i*.7,max(.6,8.6-i*1.25)]});
          const C=e=>cyc(e.u*.9+abs(e.v)*.35,6.6)<1.7&&e.i<2?[AU[0],.3]:[AU[clamp(tone(e.l+.2)+(e.top||e.left?1:0),1,4)],g];
          M.form(S,[['t',p],null,['t',[[-3,6,4],[9+run*4,13,3.2],[18+run*4,12-run*3,3.4]]],['t',[[-9,6,3.8],[1-run*4,15,3],[9-run*4,16+run*3,3.2]]]],C,{bare:1},[X,Y,z]);
          M.form(S,[['b',6,-9.6,3.4,4],['b',0,-9.8,3,3.6]],e=>[AU[e.i?1:2],g],{},[X,Y,z]);
          M.form(S,[['b',9,8+mouth*2.6,5.4,2.6]],C,{},[X,Y,z]);M.form(S,[['b',7,-1,9.6,8.4],['b',15,1.4,5.4,4.2]],e=>e.i===1?[AU[e.l>-.1?4:3],g]:abs(cyc(e.u+e.v*.5,5)-2)<.7&&e.v<0&&e.u<8?[AU[0],.3]:C(e),{},[X,Y,z]);
          for(const[u,v,d]of[[17,5,1],[13.4,5.4,1],[12,7+mouth*3,-1]])S.poly([[u-1.3,v],[u+1.3,v],[u,v+d*3.8]].map(([a,b])=>[X+a*z,Y+b*z]),['#ffffff',1],{sep:0});S.part([[X+19.6*z,Y-1*z,AU[0]],[X+19*z,Y-1*z,AU[0]]],{sep:0});S.poly([[9,-3.4],[13.6,-4.6],[13,-1.8]].map(([a,b])=>[X+a*z,Y+b*z]),[GO[2],1],{sep:0});
          M.motes(S,20,.7,(i,q)=>[X-6-q*40,Y+(hash(i,5)-.5)*26+q*6,i%2?AU[2]:'#ffffff',1-q]);if(T<1.5)S.flash=max(S.flash,.45*(1-span(T,1.15,1.5)));if(T<2)M.shock(S,hx+9,hy-3,out(span(T,1.15,2))*42,7,span(T,1.15,2),AU,1);if(k>.78){const q=span(k,.78,1);M.shock(S,72,Y,out(q)*34,7,q*.9,AU,1)}}
        else if(T<3.6)M.motes(S,14,.9,(i,q)=>[hx+8+(hash(i,1)-.5)*20,hy-q*26,AU[1+i%3],1-q])}}}});

  // ================= the clothes: a training jacket that has seen many mountains =================
  {const{sew,COAT,at,cuff,guard,legs,flare,clamp:cl}=W0.sewing;
    const top=sew(COAT,(x,y,s)=>y===7||y===8?BK[cl(s,1,3)]:x===5&&y<7||x===4&&y>3&&y<7||x===6&&y<4||x===3&&y>5&&y<7?IN[cl(s,1,2)]:WT[s]);
    M.suit('fightergi',{secs:4,small:.72,C:{w:WT,i:IN},top,wear:{topC:'w',legs:'w',upper:'w',shoe:'i'},
      collar(K,ph){for(const[hip,foot,near]of legs(K)){K.part(K.limb(hip,[foot[0],foot[1]+.6],5,near?WT:[WT[0],WT[0],WT[1],WT[2]]),1);K.part([-2,-1,0,1,2].map(i=>[round(foot[0])+i,round(foot[1])+2,IN[near?2:1]]))}
        flare(K,6,(q,s,j,x)=>j>5?(cyc(x,3)?IN[2]:null):j>4?IN[1]:WT[cl(s,0,3)],1);
        at(K,['kKKKKkKKKKk','.kK.KKk.k..','.k...kK....'],{k:BK[1],K:BK[2]},11,25,1);
        // the badge: a small blue flame
        at(K,['..a..','.aba.','abcba','.bcb.'],{a:AU[1],b:AU[2],c:AU[4]},13,19)},
      sleeve(K,e,h,ph){guard(K,e,h,5,IN,.1);cuff(K,e,h,5.2,[WT[0],WT[1],WT[2],WT[3]],3);cuff(K,e,h,4.8,[BK[0],BK[1],BK[2],BK[3]],1.2)},
      make(z,snug){const G=M.glide();
        // two wisps of the spirit keep watch
        const wisps=(S,t,x,y,near)=>{for(const i of[0,1]){const a=t*1.25+i*PI;if((sin(a)>0)!==near)continue;const X=14+x+cos(a)*23,Y=25+y+sin(a)*5+sway(t,2.3,1.4,i);M.flame(S,X,Y+2,11,3.6,[AU[1],AU[2],AU[3],AU[4]],i,-90+cos(a+PI/2)*-34);S.part([[X-1,Y,AU[0]],[X+1,Y,AU[0]]],{sep:0})}};
        // special: fangs of blue fire come up out of the ground in a ring; the far ones are drawn behind
        const fangs=(S,T,t,x0,near)=>{for(let i=0;i<11;i++){const a=i*2*PI/11+.3,f=sin(a)>.05;if(f!==near)continue;const at=.75+(i*5%11)*.045,g=M.back_(span(T,at,at+.3))*(1-ease(span(T,2.9+i*.04,3.4+i*.02)));if(g<.05)continue;const X=x0+cos(a)*31,Y=37+sin(a)*5,h=(f?9:33)*g*(.85+.3*hash(i,4)),bend=-cos(a)*9*g,p=[];for(let j=0;j<=8;j++){const q=j/8;p.push([X+bend*q*q,Y-h*q,max(.5,(f?4:5.2)*(1-pow(q,1.5)))])}S.tube(p,(q,v,l)=>noise(q*5-t*3,v*2+i)>.78?null:cyc(q*7-abs(v)*.7,2)<.5?[AU[0],.3]:[AU[clamp(round(1.6-v*.9+q*1.4),1,4)],.7],{bare:1})}};
        return{back(S){G.step(S);if(!snug)M.ground(S,28,(d,a,e,X,Y)=>{const c=abs(noise(cos(a*2*PI)*3.2+7,sin(a*2*PI)*3.2+d*1.4)-.5),p=.5+.5*sin(S.t*2.4-d*5);if(e(.94)<.6)return cyc(a*8-S.t*.06,1)<.72?[AU[3],.8]:null;if(d<.93&&c<.05*(1.25-d))return[p>.55?'#ffffff':AU[3],.9];if(d<.93&&c<.1*(1.25-d))return[AU[2],.5];if(d>.7&&d<.92&&cyc(a*22,1)<.4)return[AU[1],.3];return null});const t=S.t,T=S.T,x=S.bx,y=S.by,lag=G.to('l',S.lag,8),k=T<0?0:T<.7?-.5*ease(span(T,0,.6)):(1.15-.15*sin(T*30)*.4)*(1-ease(span(T,2.9,3.7)))*out(span(T,.7,.9));this.k=k;
            // the ends of the belt
            for(const[i,l,d]of[[0,1,3],[1,.78,9]]){const p=[],L=(snug?15:27)*l;for(let j=0;j<=9;j++){const q=j/9;p.push([12+x-q*L*(.75+.25*max(0,k))-lag*q*1.5,26+y+d*q+sin(q*6-t*4.2+i*1.6)*q*(snug?1.6:3)-max(0,k)*q*16,mix(snug?1.3:1.7,snug?1.1:1.8,q)])}S.tube(M.curve(p,3),(q,v,l_)=>[q>.9?WT[v<0?3:2]:BK[l_>.2?3:l_>-.4?2:1],0])}
            if(!snug){S.lamp(14+x,24+y,30+max(0,k)*18,AU[1],.3+.45*max(0,k));if(T>0)fangs(S,T,t,14+x,false);wisps(S,t,x,y,false)}},
          front(S){if(snug)return;const t=S.t,T=S.T,x=S.bx,y=S.by,k=max(0,this.k);
            wisps(S,t,x,y,true);if(T>0)fangs(S,T,t,14+x,true);
            // special: a deep breath, and then the ground gives way
            if(T>=0&&T<.7)M.dots(S,Array.from({length:30},(_,i)=>{const q=cyc(T*2+hash(i,1),1),a=i*2.4,d=(1-q)*36+4;return[14+x+cos(a)*d,20+y+sin(a)*d,q<.5?AU[2]:'#ffffff',q]}));
            if(T>=.7&&T<3.4){const g=span(T,.7,1.6);M.shock(S,14+x,37,out(g)*70,9,g,AU,.28,{under:1});S.flash=max(S.flash,.5*(1-span(T,.7,.95)))}}}}})}

  // ================= the hair: it stands up and burns, whatever it was like before =================
  M.hat('spirithair',(S,n)=>{const w=i=>[0,1,.4,-.8][(n+i)%4];
      // it streams back in the wind, striped like the tiger's own; two tufts stand up like ears
      for(const[x,y,a,l,r]of[[3,9.4,152,11,3.2],[2.4,6,174,12.6,4],[4.4,2.4,-164,15,4.3],[10,.6,-152,17,4]]){const A=(a+w(x|0)*3)*rad,L=l+w((x|0)+1)*.8,p=q=>[x+cos(A)*L*q-sin(A)*sin(q*PI)*2.6,y+sin(A)*L*q+cos(A)*sin(q*PI)*2.6-q*q*3];S.horn([[...p(0),r],[...p(.35),r*.9],[...p(.7),r*.58],[...p(1),.45]],HR,1,(k,z)=>k>.82?HR[z>1?3:2]:k>.3&&cyc(k*4.2,1)<.24&&z<3?BK[z>1?2:1]:null)}
      for(const[x,a]of[[5.5,-112],[14,-68]]){const A=(a+w(x|0)*2)*rad;S.horn([[x,1,3],[x+cos(A)*5,1+sin(A)*5,2.4],[x+cos(A)*9,1+sin(A)*9,.6]],HR,1);S.part([[x+cos(A)*4,1+sin(A)*4,BK[2]],[x+cos(A)*5,1+sin(A)*5,BK[2]],[x+cos(A)*3,1+sin(A)*3,BK[1]]])}
      for(const[x,a,l]of[[8,68,5],[12.5,112,4.6]]){const A=(a+w(x|0)*3)*rad;S.horn([[x,1,1.9],[x+cos(A)*l*.5,1+sin(A)*l*.5,1.5],[x+cos(A)*l,1+sin(A)*l,.5]],HR,1)}
      const s=[[-10,-6],[-11,0],[-4,-10],[-10,9]][n%4];S.part([[s[0],s[1],HR[2]],[s[0],s[1]-1,HR[3]]])},
    null,{hair:HR});
})();
