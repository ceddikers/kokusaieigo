'use strict';
// Mythic set: the keeper of souls. reaperarmor, reapercrown, reapermask, bonewings, soulscythe (its pet, bonepup, is in js/pets/myth-reaper.js).
// Black violet and old bone, and one light, the jade of soul fire. The wings are a dragon's bare bones, and fire has taken the place of their skin.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,heat,sway}=M,W0=WARDROBE;
  const BV=['#0b0814','#1a1428','#30244a','#4c3c70'],BO=['#5a4a48','#98846c','#d6c49c','#fbf3d4'],JD=['#052a26','#0a6a4e','#1fcf86','#8affc0','#ffffff'],FI=['#0a6a4e','#1fcf86','#8affc0','#ffffff'];
  M.shape(JD,(a,k)=>.76+.24*noise(cos(a)*4+9,sin(a)*4+k*5)*1.3);

  // ================= the wings =================
  // one wing. o: the shoulder, s: -1 the left one, 1 the right; z size; open 0 (folded) to 1; lift: degrees; fire 0 to 1
  const wing=(S,o,s,z,open,lift,fire,t,snug)=>{const c=lift*rad,at=(x,y)=>[o[0]+s*(x*cos(c)-y*sin(c))*z,o[1]+(x*sin(c)+y*cos(c))*z],E=at(mix(4,9,open),mix(-14,-17,open)),W=at(mix(9,19,open),mix(-24,-36,open));
      // the fingers, from the first and longest one down to the last
      const F=[[-24,37],[7,40],[36,35],[65,27]].map(([a,l],i)=>{const b=(mix(78+i*5,a+sway(t,3.4,3,i*.7),open)+lift)*rad;return{a:b,l:l*z*mix(.72,1,open)}});
      const end=(f,k=1,bend=0)=>[W[0]+s*cos(f.a+bend)*f.l*k,W[1]+sin(f.a+bend)*f.l*k],body=[o[0]-s*1*z,o[1]+13*z];
      if(fire>.02){const R=42*z,l=S.scan(min(W[0]-(s<0?R:3),body[0]),W[1]-R*.7,max(W[0]+(s>0?R:3),body[0]),W[1]+R+4,(x,y)=>{const dx=(x-W[0])*s,dy=y-W[1],r=hyp(dx,dy),a=atan2(dy,dx);let q=-1,u=0,n0=0;for(let i=0;i<3;i++)if(a>=F[i].a&&a<=F[i+1].a){u=(a-F[i].a)/(F[i+1].a-F[i].a);q=r/(mix(F[i].l,F[i+1].l,u)*(1-.3*sin(u*PI)));n0=i}
            if(q<0&&a>F[3].a&&a<PI){const b=atan2(body[1]-W[1],(body[0]-W[0])*s);if(a<=b){u=(a-F[3].a)/(b-F[3].a);q=r/(mix(F[3].l,hyp(body[0]-W[0],body[1]-W[1]),u)*(1-.3*sin(u*PI)));n0=3}}
            if(q<0||q>1.12)return null;const n=noise(x*.22/z+n0*5,y*.2/z+t*3.1)*.65+noise(x*.5,y*.45+t*5)*.35;if(q>.78&&n<(q-.78)*2.6)return null;if(q>fire*1.25-(n-.5)*.4)return null;const near=min(u,1-u);const k=.12+pow(q,2.4)*.62+(n-.46)*.95+(near<.12?.12:0);return[heat(JD,clamp(k,0,.98),x,y),clamp(k*.9)]});S.part(l,{sep:0,bare:1});
        if(!snug)for(let i=0;i<4;i++){const[a,b]=end(F[i],.97);M.flame(S,a,b,(7+3*hash(i,2))*fire*z,2.3*z,FI,i+s*3,-90-s*14)}}
      const bone=(p,rr)=>M.tube(S,p.map((q,i)=>[...q,rr[i]*z]),BO,(k,v,l,x,y,d)=>null,{},6);
      for(let i=3;i>=0;i--){const f=F[i];bone([W,end(f,.5,-.05*(1-i*.2)),end(f,1)],snug?[1.5,1.1,.6]:[1.7,1.05,.45]);if(!snug){const[a,b]=end(f,.5,-.05*(1-i*.2));M.ball(S,a,b,1.7*z,1.6*z,BO,null,{sep:0})}}
      bone([o,E,W],[2.6,2.1,2.4]);M.ball(S,E[0],E[1],3*z,2.8*z,BO);M.ball(S,W[0],W[1],3.2*z,3*z,BO,(x,y)=>fire>.5&&hyp(x-W[0],y-W[1])<1.2*z?[JD[3],1]:null);
      // the hook at the wrist
      const h=at(mix(9,19,open)-3.5,mix(-24,-36,open)-8);M.tube(S,[[...W,2*z],[(W[0]+h[0])/2-s*1.6*z,(W[1]+h[1])/2-z,1.6*z],[...h,.5]],BO)};
  // the face of the dragon, as fire remembers it
  const SKULL=['..h..............h..','.hh..............hh.','.hH..............Hh.','.hHh....hhhh....hHh.','..hHhhhHHHHHHhhhHh..','...hHHHHHHHHHHHHh...','...hHHHHHHHHHHHHh...','..hHe..HHHHHH..eHh..','..hHee..HHHH..eeHh..','...hHee.HHHH.eeHh...','....hhH.HHHH.Hhh....','......hHHHHHHh......','......hHnHHnHh......','......hHHHHHHh......','.......hwhhwh.......','.......w.ww.w.......'];
  M.back('bonewings',{secs:4.6,make(snug){const G=M.glide();return{back(S){G.step(S);const t=S.t,T=S.T,z=snug?.47:1,x=snug?S.bx*.3+1:S.bx,y=S.by,lag=G.to('l',S.lag,9);
      // special: the wings close, the fire goes out, and comes back all at once
      let open=1,fire=1,beat=sway(t,3.4,4.5)+lag*2.2;if(T>=0){open=T<1.35?1-.9*ease(span(T,0,.5)):.1+.9*M.back_(span(T,1.35,1.75));fire=T<1.35?1-span(T,.1,.75):span(T,1.35,1.9);beat+=T<1.35?ease(span(T,0,.5))*16:-14*(1-span(T,1.6,2.8))*sin((T-1.35)*7)}this.fire=fire;
      if(!snug){S.lamp(-14+x,-2+y,44,JD[2],.34*fire);S.lamp(42+x,-4+y,38,JD[2],.28*fire)}
      if(T>1.35&&T<3.7&&!snug){const q=ease(span(T,1.4,1.8))*(1-ease(span(T,2.9,3.7))),Z=1.75,X0=14+x-10*Z,Y0=-52+y+6*(1-q);S.air(S.scan(X0,Y0,X0+20*Z,Y0+16*Z,(X,Y)=>{const c=(SKULL[floor((Y-Y0)/Z)]||'')[floor((X-X0)/Z)];if(!c||c==='.')return null;const n=noise(X*.25,Y*.22+t*4);if(n>q*1.15+.05)return null;return c==='e'||c==='n'?n>.4?['#ffffff',1]:[JD[3],1]:c==='w'?[JD[3],.9]:[JD[n>.55?3:n>.32?2:1],.8]}))}
      wing(S,[17+x,21+y],1,.86*z*(snug?.95:1),open,-beat*.8-4,fire,t+.4,snug);wing(S,[10+x,21+y],-1,1*z,open,-beat,fire,t,snug)},
    front(S){if(snug)return;const T=S.T,x=S.bx,y=S.by,f=this.fire;M.motes(S,16,2,(i,q)=>{if(hash(i,3)>f)return null;const l=i%2,X=l?-46+hash(i,5)*46:22+hash(i,5)*44,Y=20-hash(i,6)*34-q*24;return[X+x+sin(q*7+i)*2.5,Y+y,q<.35?'#ffffff':q<.7?JD[3]:JD[2],1-q]},{under:1});
      if(T>=0&&T<1.35){S.flash=0;M.motes(S,12,.9,(i,q)=>{const a=i*2.4,r=mix(46,3,q);return[14+x+cos(a+q*2)*r,14+y+sin(a+q*2)*r*.8,q>.6?'#ffffff':JD[2],1]},{under:1})}
      if(T>1.35&&T<2.5){const k=span(T,1.35,2.3);M.shock(S,14+x,8+y,out(k)*72,9,k,JD,.8);S.flash=max(S.flash,.5*(1-span(T,1.36,1.55)));S.lamp(14+x,8+y,70,JD[2],1.2*(1-k))}}}}});

  // ================= the scythe: its blade grows out of a dragon's mouth =================
  M.weapon('soulscythe',{secs:3.4,small:.56,z:1.1,sweep:(k,t,x,y)=>k<.14?'#ffffff':k<.3?JD[3]:k<.55?JD[2]:hash(x,y)<.6?JD[1]:null,make(z,snug){return{draw(S,H){const t=S.posed?.7:S.t,T=S.T,F=M.hold(S,H,z,24),px=F.px;this.F=F;
      // special: it drinks the souls around it and burns up to twice its size
      const hot=T<0?0:ease(span(T,.2,1.4))*(1-ease(span(T,2.4,3.3))),B=(q,d)=>{const A=hyp(q-15,d-3),C=hyp(q-7.3,d-4.1);if(A>31.5||C<31||d<0)return-1;return min((31.5-A),(C-31))};
      // the shaft: bone upon bone, bound in black
      F.draw(-20,42,3,(q,d)=>{if(q<-15)return abs(d)<=(q+20)*.42?BO[d<0?3:1]:null;if(q>-3&&q<6)return abs(d)>1.5?null:cyc(q+d,2.6)<1?BV[3]:BV[d<0?2:0];const k=cyc(q,5.4),w=k<1.5?2.1:1.25;return abs(d)>w?null:BO[d<-.5?3:d<.6?2:k<1.5?1:0]});
      // fire along the inner edge, then the blade itself
      const lick=1.6+hot*3.6;F.draw(-6,46,40,(q,d)=>{if(d<1)return null;const A=hyp(q-15,d-3),C=hyp(q-7.3,d-4.1);if(A>31.5||C>31.4)return null;const e=31.4-C,n=noise(atan2(d-4.1,q-7.3)*9+2,e*.4-t*2.4)*1.1,end=min(1,(31.5-A)/5);if(e>lick*(.4+n*2)*end)return null;const k=1-e/(lick*2.4);return[heat(FI,clamp(k+hot*.1),round(q),round(d)),.9]},{sep:0,bare:1});
      F.draw(-8,48,42,(q,d)=>{const e=B(q,d);if(e<0)return null;const A=hyp(q-15,d-3),C=hyp(q-7.3,d-4.1),inner=C-31,outer=31.5-A;if(inner<px*1.1)return['#ffffff',.9];if(inner<px*2.3)return[JD[3],.8];if(outer<px*1.1)return BV[3];
        const a=atan2(d-3,q-15);if(outer<2.4&&cyc(a*7,1)<.55)return BO[outer<1.6?3:1];if(cyc(a*4.5+.3,1)<.16&&inner<4.6)return[JD[hot>.4?3:2],.7];return BV[outer>inner?1:2]});
      // the skull: horns behind, the long jaw open over the root of the blade
      const P=(q,d,r)=>[...F.at(q,d),r*z],tube=(p,r=BO)=>M.tube(S,p.map(a=>P(...a)),r,null,{},5);
      tube([[44,-4,2.2],[50,-9,1.9],[53,-15,1.2],[51,-20,.4]]);tube([[41,-5,1.9],[43,-11,1.5],[41,-16,.4]]);
      tube([[37.5,1,1.6],[36,6,1.4],[36.6,11,.6]],[BO[0],BO[0],BO[1],BO[2]]);
      {const[a,b]=F.at(42.5,-2);M.ball(S,a,b,5.8*z,5.4*z,BO)}tube([[44,0,4],[45,6,3],[44.6,12,2],[43.6,14,1.2]]);
      const dot=(q,d,c,l)=>{const[a,b]=F.at(q,d);return[a,b,c,l]};S.part([[37.4,8],[37.6,10.4],[42.2,9],[41.9,12]].map(([q,d])=>dot(q,d,'#ffffff')),{sep:0});
      {const[a,b]=F.at(43.2,1);S.part(S.scan(a-2.4*z,b-2.4*z,a+2.4*z,b+2.4*z,(x,y)=>{const e=hyp(x-a,y-b)/z;return e>2.1?null:e<1.1?['#ffffff',1]:[JD[2],1]}),{sep:0});if(!snug)M.flame(S,a,b-1,6+hot*8,2,FI,3,-120)}},
    front(S){if(snug)return;const F=this.F,T=S.T,t=S.t;M.motes(S,9,1.5,(i,q)=>{const a=(.1+hash(i,2)*1.2),[x,y]=F.at(7.3+cos(a)*30,4.1+sin(a)*30);return[x+sin(q*6+i)*1.6,y-q*13,q<.4?'#ffffff':JD[2],1-q]},{under:1});
      // souls with a small face, drawn into the skull
      if(T>=0&&T<1.6){const[X,Y]=F.at(43,1);for(let i=0;i<7;i++){const q=span(T,.05+i*.12,.8+i*.12);if(q<=0||q>=1)continue;const a=i*2.3+q*3.4,r=(1-q)*(34+i*3)+2,x=X+cos(a)*r,y=Y+sin(a)*r*.8,s=1-q*.6;M.flame(S,x,y,9*s,3*s,FI,i,atan2(sin(a),cos(a))/rad*.3-90);if(s>.6)S.part([[x-1,y,BV[0]],[x+1,y,BV[0]],[x,y+1.6,BV[0]]],{sep:0})}}
      if(T>1.35&&T<2.6){const[X,Y]=F.at(20,14),k=span(T,1.35,2.4);S.lamp(X,Y,46,JD[2],1.1*(1-k));M.shock(S,X,Y,out(k)*44,7,k,JD);S.flash=max(S.flash,.4*(1-span(T,1.35,1.5)))}}}}});

  // ================= the shroud: ribs of bone over black, a torn mantle that ends in smoke, and two hands of the dead that wait on their master =================
  {const{sew,COAT,at,cuff,guard,legs,soles,clamp:cl}=W0.sewing;
    const rib={'2,2':1,'3,2':1,'4,2':1,'6,2':1,'7,2':1,'2,4':1,'3,4':1,'4,4':1,'6,4':1,'7,4':1,'8,4':1,'3,6':1,'4,6':1,'6,6':1,'7,6':1};
    const top=sew(COAT,(x,y,s)=>x===5&&y<9?BO[y%2?2:3]:rib[x+','+y]?BO[cl(s+1,1,3)]:rib[x+','+(y-1)]?BV[0]:y===9?JD[x%2?2:1]:BV[s]);
    const hand=(S,x,y,s,z,curl,t,fist)=>{const p=(u,v)=>[x+s*u*z,y+v*z]; // the palm looks down; fingers from the thumb outwards
      if(z>.8)M.flame(S,x-s*1,y+3,13*z,3.8*z,FI,s+5,-90-s*32);
      for(let i=3;i>=0;i--){const a=(30+i*27+sin(t*2.2-i*.7)*7)*rad,c=mix(1,-.35,cl(curl+fist,0,1)),r=(4.6-(i===0?.4:0)),k=p(cos(a)*4,sin(a)*4),m=p(cos(a)*(4+r),sin(a)*(4+r)),e=p(cos(a)*(4+r)+cos(a+.9*(1-c)*1.3)*r*c,sin(a)*(4+r)+sin(a+.9*(1-c)*1.3)*r);M.tube(S,[[...k,1.5*z],[...m,1.25*z],[...e,.6*z]],BO,null,{},3);M.ball(S,m[0],m[1],1.6*z,1.5*z,BO,null,{sep:0})}
      const th=p(-3.4,3),tt=p(-3,8);M.tube(S,[[...p(-1,1),1.6*z],[...th,1.3*z],[...tt,.6*z]],BO,null,{},3);
      M.ball(S,x,y,4.7*z,4*z,BO,(X,Y)=>cyc((X-x)*s/z+8,2.6)<.8&&Y>y?BO[1]:null);M.dots(S,[[x,y-z,JD[3],1],[x+s,y-z,'#ffffff',1]])};
    M.suit('reaperarmor',{secs:3.8,small:.72,C:{v:BV,b:BO},top,wear:{topC:'v',legs:'v',upper:'v',shoe:'v'},
      collar(K,ph){for(const[hip,foot,near]of legs(K)){const m=[(hip[0]+foot[0])/2,(hip[1]+foot[1])/2+1];K.part(K.limb(m,[foot[0],foot[1]+1],4.4,near?BO:[BO[0],BO[0],BO[1],BO[2]]),1);K.part([[round(m[0])-1,round(m[1]),BV[0]],[round(m[0])+1,round(m[1]),BV[0]],[round(m[0]),round(m[1])+2,BO[0]],[round(foot[0])-1,round(foot[1]),BO[0]],[round(foot[0])+1,round(foot[1]),BO[0]]])}
        soles(K,i=>i%2?BO[3]:BO[0],i=>i%2?BO[2]:BO[0]);
        // hip bones, a belt buckle that burns, a high torn collar
        at(K,['bBBbyjjybBb','.bBb.JJ.bB.','..b...j..b.'],{b:BO[1],B:BO[3],y:BO[2],j:JD[ph%2?3:2],J:ph%2?'#ffffff':JD[3]},10,27,1);
        at(K,['v.......v.','vV.....vV.','vVVv.vvVv.','.vVVvVVv..'],{v:BV[1],V:BV[3]},11,16,1);
        // a skull for a shoulder guard, its eyes alight
        at(K,['b.......b.','Bb.bbbb.bB','.BbBBBBbB.','..BBBBBBb.','.bBeEBeEb.','.bBeeBeeb.','..bBBnBb..','...tbtbt..'],{b:BO[1],B:BO[3],n:BV[0],t:BO[2],e:JD[1],E:ph===3?JD[1]:JD[3]},2,14,1)},
      sleeve(K,e,h,ph){guard(K,e,h,4.8,BO,.1);cuff(K,e,h,5.6,[BV[0],BV[1],BV[2],BV[3]],4);cuff(K,e,h,4.4,[JD[1],JD[2],JD[3],'#ffffff'],1.4)},
      make(z,snug){const G=M.glide();return{back(S){G.step(S);if(!snug)M.ground(S,29,(d,a,e,X,Y)=>{const n=noise(X*.15+S.t*.5,Y*.5-S.t*.25)*.7+noise(X*.34-S.t*.8,Y*.8)*.3,k=(1-d)*.55+(n-.42)*1.25;if(e(.8)<.6&&cyc(a*9+S.t*.05,1)<.62)return[JD[3],.8];if(k<.16+.14*((X+Y)&1))return null;return[JD[k>.62?2:k>.36?1:0],k*.5]});const t=S.t,T=S.T,x=S.bx,y=S.by,o=T>=0?ease(span(T,.15,.6))*(1-ease(span(T,2.8,3.6))):0;
          if(!snug)S.lamp(2+x,34+y,26,JD[2],.35);
          M.cloth(S,[8+x,18+y],[19+x,18+y],snug?19:21,[snug?14:26*(1+.3*o),snug?4:8*(1+.4*o)],(u,v,s,X,Y)=>{const n=noise(X*.3,Y*.26+t*2.2),end=.78+.2*noise(u*11+3,1),e=v-end;if(e>.0){if(e>.2||n<e*4)return null;return[heat(JD,.75-e*2.4,X,Y),.7]}if(e>-.06)return[JD[3],.8];const e2=min(u,1-u)*30;if(e2<1.2)return BO[v<.35?2:1];if(noise(u*13,v*5)>.86&&v>.5)return[JD[1],.4];return s===3&&v>.5?BV[3]:BV[max(0,s-(v>.75?1:0))]},{z:snug?.6:1,seed:4});
          // the far hand, behind
          const q=G.to('q',S.lag,6);const X=mix(41,31,o)+x*.4-q*.5,Y=mix(8,-3,o)+sway(t,3.6,2,1)+y*.3;hand(S,snug?37:X,snug?10:Y,1,snug?.6:.94,.1+.12*sin(t*1.3),t+2,T>.7&&T<2.6?0:0);
          if(o>.05&&!snug&&T>.6){const k=span(T,.6,1.3)*(1-span(T,2.5,3)),cx=14+x,cy=-14+y;S.lamp(cx,cy,30,JD[2],k);M.ball(S,cx,cy,7*k,7*k,JD,(X_,Y_)=>{const n=noise(X_*.4,Y_*.4+t*4),d=hyp(X_-cx,Y_-cy)/(7*k);return d<.5?['#ffffff',1]:[JD[n>.5?3:2],1]},{sep:0,bare:1});for(let i=0;i<5;i++)M.flame(S,cx+cos(i*1.26+t*2)*5*k,cy+sin(i*1.26+t*2)*5*k,9*k,2.6*k,FI,i)}},
        front(S){const t=S.t,T=S.T,x=S.bx,y=S.by,o=T>=0?ease(span(T,.15,.6))*(1-ease(span(T,2.8,3.6))):0,q=G.to('p',S.lag,5);
          const X=mix(-17,-4,o)+x*.4-q*.8,Y=mix(2,-4,o)+sway(t,3.6,2)+y*.3;hand(S,snug?-9:X,snug?13:Y,-1,snug?.64:1.06,.1+.12*sin(t*1.3+2),t,0);
          if(!snug&&T>2.45&&T<3.4){const k=span(T,2.45,3.2);M.shock(S,14+x,-14+y,out(k)*50,6,k,JD);S.flash=max(S.flash,.35*(1-span(T,2.45,2.6)))}
          if(!snug)M.motes(S,10,2.4,(i,g)=>[-14+hash(i,3)*46+x+sin(g*6+i)*3,38-g*26,g<.4?JD[3]:JD[2],1-g],{under:1})}}}})}

  // ================= the crown: two great horns behind the head, and a ring of soul fire on black iron =================
  M.hat('reapercrown',(S,n)=>{
      const fl=[[2,5],[6,6.6],[10,8],[14,6.6],[18,5]].map(([x,h],i)=>[x,h+[0,2,1,-1][(n+i)%4],i]);
      for(const[x,h,i]of fl)S.part(M.fill(x-4,-h-2,x+4,1,(X,Y)=>{const q=(1-Y)/h,w=q<.3?2.4:2.4*(1-(q-.3)/.72),d=X-x-sin(q*4+n*1.6+i)*1.2*q;if(q>1||abs(d)>w)return null;const e=abs(d)/max(.6,w)*.7+q*.6;return FI[clamp(round((1.15-e)*3),0,3)]}));
      const o=[];for(let x=1;x<=19;x++){const y=round(2-1.4*sin((x-1)/18*PI));o.push([x,y-1,BV[3]],[x,y,x%4===2?JD[2]:BV[2]],[x,y+1,BV[0]])}S.part(o,1);
      S.put(['.bBBb.','bBBBBb','BeBBeB','bBnnBb','.bttb.'],{b:BO[1],B:BO[3],e:n===3?BV[0]:JD[2],n:BV[0],t:BO[2]},7,-2,1)},
    (S,n)=>{for(const s of[-1,1]){const m=x=>9.5+s*x;S.horn([[m(6),4,3.6],[m(12),1,3.4],[m(15.5),-3.4,2.6],[m(13.8),-7.6,1.7],[m(10.8),-9.4,.5]],BO,1,(k,z)=>k<.16?BV[z]:floor(k*22)%3===0?BO[max(0,z-1)]:null)}});

  // ================= the mask: half a skull, with a living flame for an eye =================
  M.face('reapermask',(S,n)=>{
      S.put(['bBBBB....','BBBBBb...','BkkBBb...','BkkBb....','bBBnb....','.BBBb....','.tbtbt...','..b.b....'],{b:BO[1],B:BO[3],k:BV[0],n:BV[0],t:BO[2]},-4,-3);
      S.part([[-3,0-(n%2),JD[3]],[-2,0,'#ffffff'],[-3,0,JD[2]],[-2,-1,JD[2]],[-3,-2-(n%2),JD[2]],[-4,-3-(n>1?1:0),JD[1]]]);
      S.part([[4,0,JD[2]],[4,1,BV[0]],[5,0,JD[3]]])});
})();
