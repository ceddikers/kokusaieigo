'use strict';
// Mythic pieces in the manner of a ninja manga (our own ninja): shadowgarb, shadowmask, crowmoon, starshuriken.
// Midnight cloth and one long scarlet scarf, against one light: a great yellow moon.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,sway}=M,W0=WARDROBE;
  const BK=['#07070f','#14152c','#292b50','#4d5088'],CR=['#5a0a1c','#a81430','#ea3450','#ff9098'],MO=['#c07a1c','#f4b93c','#ffe07c','#fff6cc','#ffffff'],ST=['#343a58','#6f7a9c','#b4c2dc','#ffffff'],RM=['#241c78','#5a55d8','#9fb0ff','#eaf0ff'];
  // a crow: f the beat of its wings, z its size, d which way it flies
  const crow=(S,x,y,z,f,d=1,c=BK,eye=MO[2])=>{const w=sin(f),P=(u,v)=>[x+u*z*d,y+v*z],wing=(k,far)=>{const h=-w*8.5,q=[P(2.4,-.6),P(1.6+k,h*.55-1),P(-1.2+k,h-1.2),P(-2.2+k,h*.8-.2),P(-3.4+k,h*.72+.6),P(-3.2+k,h*.45+.4),P(-3,-.2)];S.poly(q,far?c[1]:(X,Y)=>c[Y<y+h*z*.5?3:2],{sep:0})};
    wing(1.4,1);S.poly([P(-2.4,-.7),P(-7,-.9),P(-6.6,.4),P(-7,1.6),P(-2.4,.9)],c[1],{sep:0});S.part(S.scan(x-5*z,y-4*z,x+8*z,y+3*z,(X,Y)=>{const u=(X-x)/z*d,v=(Y-y)/z;if(hyp(u/3.5,v/1.5)<1||hyp((u-3.6)/1.7,(v+.9)/1.5)<1)return v<-.4?c[2]:c[1];return u>4.6&&u<7.4&&abs(v+.6)<(7.4-u)*.42?ST[1]:null}),{sep:0});wing(0,0);S.part([[x+3.8*z*d,y-1.2*z,eye,.8]],{sep:0})};
  M.shape(MO,a=>1-.4*M.teeth(a,4));M.shape(ST,a=>1-.4*M.teeth(a,4));

  // ================= the moon, and those who live in front of it =================
  M.back('crowmoon',{secs:5,make(snug){const G=M.glide();return{
    back(S){G.step(S);const t=S.t,T=S.T,x=S.bx,y=S.by,lag=G.to('l',S.lag,4),R=snug?14:28,cx=(snug?4:-3)+x*.3-lag*.4,cy=(snug?4:-9)+y*.25;this.c=[cx,cy,R];
      // special: a shadow goes over the moon and turns it red; a crow as large as the sky opens its wings there
      const red=T<0?0:ease(span(T,.3,1.3))*(1-ease(span(T,3.9,4.7))),wing=T<0?0:ease(span(T,1.1,1.9))*(1-ease(span(T,3.4,4)));this.red=red;const P=red>.5?RM:MO;
      if(!snug){S.lamp(cx,cy,R*2.1,P[1],.55);S.lamp(cx,cy,R*1.4,P[2],.4)}
      S.part(S.scan(cx-R,cy-R,cx+R,cy+R,(X,Y)=>{const u=(X-cx)/R,v=(Y-cy)/R,d=hyp(u,v);if(d>1)return null;const p=hyp(u+1.9-red*2.9+(red>=1?0:0),v+.5)<1.15&&red>0&&red<1;let k=.8-u*.36-v*.44-(d>.93?-.2:d>.8?.2*(d-.8)/.13:0)+(noise(u*4+9,v*4)-.5)*.3;for(const[a,b,r]of[[-.35,-.3,.22],[.3,-.45,.13],[.18,.28,.3],[-.5,.32,.14],[.62,.02,.12],[-.05,-.68,.1],[.45,.62,.1],[-.72,-.02,.09]]){const e=hyp(u-a,v-b)/r;if(e<1)k-=e>.8?.05:.24;else if(e<1.18&&u-a>0)k+=.1}const q=k*3.2+((X+Y)&1?.18:-.18),c=p?RM:P;return[c[clamp(round(q),0,3)],.5]}));
      // thin clouds go across it
      for(let i=0;i<(snug?1:3);i++){const s=11+i*5,q=cyc(t/s+i*.37,1),X0=cx+(q-.5)*R*3,Y0=cy+[.42,-.25,.75][i]*R;S.part(S.scan(X0-R*.75,Y0-3,X0+R*.75,Y0+3,(X,Y)=>{const u=(X-X0)/(R*.75),h=(1-u*u)*(1.1+noise(X*.13,i*9)*2.4);return hyp(X-cx,Y-cy)<R-.5&&abs(Y-Y0)<h*.8?[Y<Y0?BK[3]:BK[2],0]:null}),{sep:0})}
      // the giant
      if(wing>0){const o=wing,c=[cx,cy+3];for(const s of[-1,1]){const A=q=>[c[0]+s*(5+q*26*o),c[1]-7-sin(q*PI*.62)*15*o];for(let i=8;i>=0;i--){const q=i/8,[a,b]=A(q),g=mix(82,-34,pow(q,1.5))+(1-o)*30;M.feather(S,[a,b],s>0?g:180-g,(12+13*q)*(.5+.5*o),5.4,[BK[0],BK[1],BK[2],BK[3]],{})}const l=[];for(let i=0;i<=10;i++){const[a,b]=A(i/10);l.push([a,b,3.2-i*.17])}S.tube(l,(q,v)=>v*s<-.45?[RM[2],.7]:[BK[v*s<.2?3:2],0])}M.form(S,[['b',0,2,7,10],['b',0,-9,5.6,5.4],['t',[[0,-8,2.6],[0,-3.4,.7]],6]],e=>e.i===2?ST[tone(e.l)]:BK[tone(e.l)],{},[c[0],c[1],1]);for(const s of[-1,1])S.part([[c[0]+s*2.6,c[1]-10,RM[3],1],[c[0]+s*3.6,c[1]-11,RM[2],1],[c[0]+s*2.6,c[1]-9,RM[2],1]],{sep:0});S.lamp(c[0],c[1]-10,16,RM[2],.8)}
      // a bare branch with somebody on it
      const br=(l,w)=>M.tube(S,l.map(([u,v,r])=>[cx+u*(R/25),cy+v*(R/25)+sway(t,5,.4,u),max(.6,r*w)]),BK);if(!snug){br([[-34,31,2.2],[-22,20,2],[-12,14,1.6],[0,11,1.1],[11,5,.6]],1);br([[-20,18.6,1.4],[-17,6,1],[-9,-2,.6]],1);br([[-6,12.4,1],[2,18,.8],[9,18.4,.5]],1);for(const[a,b,i]of[[-9,-2,1],[11,5,2],[9,18.4,3],[-3,11.4,4]])S.part([[cx+a,cy+b-1,CR[2],.2],[cx+a+1,cy+b,CR[1]],[cx+a,cy+b,CR[2]],[cx+a-1,cy+b,CR[3]]],{sep:0});
        const hop=cyc(t,6)<.5?-abs(sin(cyc(t,.5)*4*PI))*2:0;if(wing<.1){const[a,b]=[cx-12.4,cy+9.6+hop+sway(t,5,.4,-12)];M.form(S,[['b',0,0,3.4,2.7],['b',3,-2.7,2.1,2],['t',[[-2,1,1.5],[-6,3,.8]]]],e=>BK[tone(e.l+.2)],{},[a,b,1]);S.poly([[a+4.6,b-3.6],[a+7.4,b-2.2],[a+4.6,b-1.8]],ST[1]);S.part([[a+3.4,b-3,CR[3],1]],{sep:0})}}
      else br([[-22,20,2],[-8,12,1.6],[8,8,1]],.7);
      // crows behind the shoulder
      const n=snug?1:3;for(let i=0;i<n;i++){const a=t*(.55+i*.09)+i*2.2;if(sin(a)<0)crow(S,cx+cos(a)*R*1.12,cy+sin(a*2)*R*.3-R*.25+i*5,snug?.62:.72+.12*i,t*9+i*2,-sin(a)>0?(cos(a)*0+1):1)}},
    front(S){if(snug)return;const t=S.t,T=S.T,[cx,cy,R]=this.c;
      for(let i=0;i<3;i++){const a=t*(.55+i*.09)+i*2.2;if(sin(a)>=0)crow(S,cx+cos(a)*R*1.12,cy+sin(a*2)*R*.3-R*.25+i*5,.72+.12*i,t*9+i*2,-1)}
      M.motes(S,5,4.2,(i,q)=>{const X=cx-R+hash(i,3)*R*2.6+sin(q*9+i)*4,Y=cy-6+q*50;return[[X,Y,BK[2],0],[X+1,Y+(q*9&1),BK[1],0],[X-1,Y+1-(q*9&1),BK[3],0]]});
      if(T>1.1&&T<4.4){for(let i=0;i<22;i++){const k=span(T,1.1+hash(i,1)*.5,2.7+hash(i,2)*1.4);if(k<=0||k>=1)continue;const a=-PI*.62+i*.33+hash(i,3),r=out(k)*(58+30*hash(i,4));crow(S,cx+cos(a)*r*1.35,cy+sin(a)*r*.8+sin(k*9+i)*3,.6+.55*hash(i,5),t*16+i,cos(a)<0?-1:1)}if(T<1.35)S.flash=max(S.flash,.22*(1-span(T,1.1,1.35)))}}}}});

  // ================= the shuriken: four blades, taller than whoever throws it =================
  M.weapon('starshuriken',{secs:3.9,small:.52,z:1.1,sweep:(k,t,x,y)=>k<.16?'#ffffff':k<.4?MO[2]:k<.7?ST[1]:hash(x,y)<.35?BK[3]:null,make(z,snug){
    const blade=(S,cx,cy,R,a,blur=0,o)=>{S.part(S.scan(cx-R-1,cy-R-1,cx+R+1,cy+R+1,(X,Y)=>{const dx=X-cx,dy=Y-cy,d=hyp(dx,dy);if(d>R)return null;const g=cyc(atan2(dy,dx)-a,PI/2)-PI/4,f=d/R;if(d<R*.12)return null;if(d<R*.21)return CR[tone(-dx/d*.5-dy/d*.8)];if(d<R*.27)return MO[clamp(tone(-dx/d*.5-dy/d*.8),0,2)];
        const u=d*cos(g),v=d*sin(g),w=u<R*.3?R*.27*(u/(R*.3))+R*.05:R*.33*pow(max(0,1-(u-R*.3)/(R*.7)),.86),c=v+(u>R*.3?sin((u/R-.3)*4.4)*R*.09:0);if(abs(c)>w)return blur&&hash(floor(f*18),floor((atan2(dy,dx)-a)*6))<blur*.5?[ST[2],.4]:null;
        if(w-abs(c)<1.15)return['#ffffff',.6];if(abs(c)<.62)return ST[0];const l=(cos(atan2(dy,dx))*-.5-sin(atan2(dy,dx))*.8)*.5+(c<0?.34:-.34);return w-abs(c)<2.6?ST[l>0?3:2]:u>R*.34&&u<R*.5?CR[l>0?2:1]:BK[l>.2?3:l>-.25?2:1]}),o)};
    return{draw(S,H){const t=S.posed?0:S.t,T=S.T,F=M.hold(S,H,z,36),R=19*z,[x,y]=F.at(17),fly=T>=.55&&T<2.75,tw=T<0?0:ease(span(T,0,.5));this.o=[x,y];this.F=F;
        // the grip: a red cord round the ring, its ends loose
        if(!fly){const step=snug?0:floor(t*.8)*PI/2+ease(span(cyc(t*.8,1),.72,1))*PI/2;const a=F.a*rad+PI/4+step+tw*tw*14+(T>=2.75?(1-out(span(T,2.75,3.3)))*-14:0);blade(S,x,y,R,a,T>=0&&T<.55?tw:0);if(!snug&&cyc(t,2.6)<.4&&T<0)M.glint(S,x+cos(a)*R*.7,y+sin(a)*R*.7,'#ffffff',1)}
        F.draw(-3,4.4,1.8,(q,d)=>abs(d)<1.5?CR[cyc(q,2.4)<.9?0:d<0?2:1]:null);if(!snug)for(const i of[0,1]){const p=[],[a,b]=F.at(-3);for(let j=0;j<=6;j++)p.push([a-S.lag*j*.3-j*(1.3+i*.4),b+j*(1+i*.6)+sin(t*4-j*.7+i)*j*.35,1]);M.tube(S,p,CR)}},
      front(S){if(snug)return;const T=S.T,t=S.t,[x,y]=this.o;if(T<.55||T>=2.9)return;
        // special: thrown, it becomes three, and all three come home
        const pos=(k,j)=>{const a=k*2*PI,w=[46,54,40][j],h=[13,-24,-3][j];return[x+(1-cos(a))/2*w*1.0+(j===2?12*sin(a):0),y+sin(a)*h+(1-cos(a))*[-4,-6,-13][j]]},k=ease(span(T,.55,2.75)*.92+.04);
        for(const j of[1,2,0]){const l=[];for(let i=1;i<44;i++){const q=k-i*.0052;if(q<=0)break;const[a,b]=pos(q,j),c=1-i/44;for(let d=-2;d<3;d++)if(abs(d)<=2.4*c)l.push([a,b+d*1.6,i<6?'#ffffff':j===0?MO[2]:j===1?MO[1]:CR[2],c])}M.dots(S,l);const[a,b]=pos(k,j);blade(S,a,b,j?14:18,T*(26-j*3),1,{});S.lamp(a,b,20,MO[1],.35)}
        if(T>1.35&&T<2.2){const q=span(T,1.4,2.1),[a,b]=pos(.5,0);if(q>0&&q<1)M.shock(S,min(82,a+6),b,out(q)*24,5,q,MO,1)}if(T>2.7)M.shock(S,x,y,out(span(T,2.7,3))*18,4,span(T,2.7,3),ST,1)}}}});

  // ================= the clothes: midnight, net and leather, and the scarf =================
  {const{sew,COAT,at,cuff,guard,legs,flare,clamp:cl}=W0.sewing;
    const top=sew(COAT,(x,y,s)=>y===7||y===8?CR[cl(s,0,2)]:y<3&&x>3&&x<7?((x+y)&1?BK[3]:BK[1]):x+y===11||x+y===12?BK[3]:x===5&&y>2&&y<7?BK[0]:BK[cl(s,0,2)]);
    // a shadow of the ninja itself, made of night. u: how it leans
    const shade=(S,x,y,k,run,t)=>{const keep=(X,Y)=>noise(X*.22+x,Y*.2-t*2)<k*1.25-.12;M.form(S,[['b',0,-27,8.4,7.6],['b',-1,-13,5.4,7],['t',[[-2,-8,2.6],[-3-run*4,-1,2.2]]],['t',[[2,-8,2.6],[3+run*4,-1,2.2]]],['t',[[3,-15,2],[9,-13,1.7]]],['t',[[-7,-31,2],[-13,-33+run*2,.8]]]],e=>keep(e.x,e.y)?[e.top||e.left?'#7a5cf0':BK[tone(e.l-.1)],e.top||e.left?.6:0]:null,{},[x,y,1]);S.part([[x+2,y-26,CR[3],1],[x+3,y-26,CR[2],1],[x+5,y-26,CR[3],1],[x+6,y-26,CR[2],1]],{sep:0});const p=[];for(let j=0;j<=6;j++)p.push([x-3-j*3.4,y-19-run*j*.6+sin(j*.8-t*9)*j*.4,1.6-j*.12]);S.tube(p,(q,v,l,X,Y)=>keep(X,Y)?[CR[v<0?2:1],.2]:null)};
    M.suit('shadowgarb',{secs:3.8,small:.72,C:{b:BK},top,wear:{topC:'b',legs:'b',upper:'b',shoe:'b'},
      collar(K,ph){for(const[hip,foot,near]of legs(K)){const p=q=>[mix(hip[0],foot[0],q),mix(hip[1],foot[1],q)];for(const q of[.72,1.1,1.5])K.part(K.limb(p(q-.1),p(q),4.6,near?ST:[ST[0],ST[0],ST[1],ST[1]]),0)}
        flare(K,5,(q,s,j,x)=>j>4?CR[1]:BK[cl(s,0,2)],1);at(K,['rRRRrRRRRr','.rR.....r.'],{r:CR[0],R:CR[2]},11,25,1);
        // the badge: a crescent
        at(K,['.mM','mM.','mM.','.mM'],{m:MO[1],M:MO[2]},13,19)},
      sleeve(K,e,h,ph){guard(K,e,h,5,ST,.1);cuff(K,e,h,5,BK,2.6);cuff(K,e,h,4.6,[CR[0],CR[1],CR[2],CR[3]],1)},
      make(z,snug){const G=M.glide();return{back(S){G.step(S);if(!snug)M.ground(S,28,(d,a,e,X,Y)=>{const n=noise(X*.13+S.t*.35,Y*.5+S.t*.2),k=1.08-d+(n-.5)*.7;if(k<.16)return null;if(k<.26)return['#7a5cf0',.6];const m=hyp((X-24-S.bx)/7,(Y-41)/1.7),q=hyp((X-26.4-S.bx)/6.4,(Y-40.7)/1.5);if(m<1&&q>=1&&cyc(Y+S.t*2,3)>.4)return[MO[2],.8];return cyc(Y*.9+sin(X*.2+S.t)*.8,4)<.8?BK[1]:BK[0]});const t=S.t,T=S.T,x=S.bx,y=S.by,lag=G.to('l',S.lag,8);this.hide=T>=0?span(T,.25,.35):0;
          // the scarf: two ends, longer than the ninja is tall
          for(const[i,l,d,w]of[[1,.8,6,2.6],[0,1,-4,3.3]]){const p=[],L=(snug?18:50)*l,W=snug?.62:1;for(let j=0;j<=14;j++){const q=j/14;p.push([10+x-q*L-lag*q*2,18.5+y+d*q*W+sin(q*7.4-t*3.8+i*1.9)*q*(snug?2.2:6.4)-(snug?3:9)*q*q,(w*(.72+.4*q))*W])}
            S.tube(M.curve(p,3),(q,v,l_)=>{if(q>.9&&cyc(v*1.9+.3,1)<(q-.9)*7)return null;return abs(v)>.74?[CR[v<0?3:0],0]:[CR[clamp(round(1.5-v*.8+sin(q*15-t*3.8)*.8),0,2)],.12]})}
          if(!snug)M.motes(S,6,2.6,(i,q)=>[x-6+hash(i,2)*34,38-q*16,BK[3],0],{under:1})},
        front(S){const t=S.t,T=S.T,x=S.bx,y=S.by,n=snug?.6:.8;
          // the collar of the scarf, and a plate on the shoulder
          M.tube(S,[[7.6+x,17+y,2*n+.6],[12+x,19.4+y,2.5*n+.5],[18+x,18+y,1.9*n+.5]],CR,null,{},4);const X=7+x,Y=21+y;for(let i=1;i>=0;i--)S.part(S.scan(X-5.4*n,Y-3*n+i*2.6*n,X+5*n,Y+3*n+i*2.6*n,(a,b)=>{const u=(a-X)/(5*n),v=(b-Y-i*2.6*n)/(3*n);return u*u+v*v>1||v>.55?null:v>.2?ST[1]:u<-.2&&v<0?ST[3]:v<-.3?ST[2]:BK[2]}));
          if(snug)return;
          // special: smoke, and there are three of them; the shadows run out, strike, and are smoke again
          if(T<0)return;const puff=(px,py,T0,s=1)=>{const k=span(T,T0,T0+.75);if(k<=0||k>=1)return;for(let i=0;i<11;i++){const a=i*.571+hash(i,T0*9),r=out(k)*(9+9*hash(i,2))*s,q=(4.6+2.6*hash(i,4))*s*(k<.25?k*4:1-(k-.25)/.75);if(q>.6)M.ball(S,px+cos(a)*r,py+sin(a)*r*.8-k*7,q,q*.92,['#3c3a5c','#75739c','#b6b4d2','#f0eefa'])}};
          const run=span(T,.4,1.2),home=span(T,2.5,3),k=min(1,span(T,.3,.6)*1.2)*(1-home);if(k>0){const d=ease(run)*30,hop=abs(sin(T*9))*3;shade(S,14-d,38-hop,k,sin(T*22),t);shade(S,14+d*1.35,38-abs(sin(T*9+1.4))*3,k,sin(T*22+2),t)}
          puff(14+x,24+y,.1,1.15);puff(-16,24,2.45);puff(54,24,2.45);
          if(T>1.3&&T<2.4)for(let i=0;i<8;i++){const q=span(T,1.3+i*.09,1.55+i*.09);if(q<=0||q>=1)continue;const s=i%2?1:-1,a=[-16,54][i%2],b=12+hash(i,1)*20,c=a+s*-1*46;S.air(S.scan(min(a,c),b-12,max(a,c),b+12,(X,Y)=>{const u=(X-a)/(c-a),v=Y-b-(u-.5)*(hash(i,3)-.5)*24;if(u<q-.55||u>q*1.5)return null;const w=2*(1-abs(u*2-1))*(1-q*.5);return abs(v)<w?[abs(v)<w*.5?'#ffffff':MO[2],1]:null}))}}}}})}

  // ================= the mask: only the eyes are left to see, and they shine =================
  M.face('shadowmask',(S,n)=>{S.put(['b.......b','bBBBbBBBb','.BcBBBBb.','.bBcBBb..','..bBBb...'],{b:BK[1],B:BK[2],c:BK[3]},-2,2,1);
      const eye=x=>S.part([[x-1,-1,BK[0]],[x,-1,BK[0]],[x+1,-1,BK[0]],[x-1,0,MO[2]],[x,0,'#ffffff'],[x+1,0,MO[1]],[x,1,MO[1]]]);eye(1);eye(5);
      // the light of the eyes stays in the air for a moment
      S.part([[-2,0,MO[1]],[-3,-1,MO[2]],...(n%2?[[-4,-1,MO[1]]]:[[-4,-2,MO[1]],[-5,-2,MO[0]]])])},{hide:1});
})();
