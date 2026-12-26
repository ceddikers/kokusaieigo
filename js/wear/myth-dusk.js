'use strict';
// Mythic set: dusk, where day and night are one. duskarmor, duskhalo, duskeyes, duskwings, duskblade (its pet, twinpuffs, is in js/pets/myth-dusk.js).
// Everything is split down the middle: white and gold on the one side, black and crimson on the other. Two lights: gold and crimson.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,heat,sway}=M,W0=WARDROBE;
  const LW=['#8d86b4','#c4c0de','#eeecf8','#ffffff'],GO=['#8a5a20','#d0963a','#ffd466','#fff4c4','#ffffff'],DK=['#0e0812','#241226','#40203c','#6c3a58'],CR=['#4c0818','#a81430','#ff3c58','#ffa8b0','#ffffff'];
  M.shape(GO,a=>.8+.2*pow(cyc(a*11/(2*PI),1),.7));M.shape(CR,a=>.74+.26*pow(cyc(-a*9/(2*PI),1),1.6));

  // ================= eight wings =================
  // one feathered wing. a: where its first and longest feather points (degrees, for a wing on the right), n feathers, sp: how far they fan out
  const wing=(S,o,s,a,L,n,sp,t,{dark,z,snug,fold=0,seed=0})=>{const F=dark?[DK[0],DK[1],DK[2],DK[3]]:LW,tip=dark?[CR[2],CR[1]]:[GO[2],GO[1]],dir=b=>s<0?180-b:b,at=(b,r)=>[o[0]+cos(dir(b)*rad)*r*z,o[1]+sin(dir(b)*rad)*r*z];
    const a0=a+sway(t,3.8,2.6,seed*.7),arm=L*.4,E=at(a0-24,arm*.55),W=at(a0-9,arm);
    // the long feathers, then the short ones that cover their roots
    for(let i=n-1;i>=0;i--){const q=i/(n-1),r=[mix(W[0],o[0],pow(q,1.1)*.92),mix(W[1],o[1],pow(q,1.1)*.92)],b=a0+q*sp+sway(t,2.6,1.6,i*.5+seed),l=L*mix(.76,.42,pow(q,1.25))*(dark?1+.12*(hash(i,seed)-.5):1);M.feather(S,r,dir(b),l*z,(snug?4.6:6)*z,F,{tip,glow:.75,bend:(s<0?1:-1)*-10,cut:dark?1.1:0,seed:i})}
    if(!snug||L>40)for(let i=n-2;i>=0;i--){const q=(i+.5)/(n-1),r=[mix(W[0],o[0],q*.94),mix(W[1],o[1],q*.94)];M.feather(S,r,dir(a0+q*sp*.92+4),L*.27*z,5*z,dark?[DK[0],DK[1],DK[2],CR[1]]:[LW[1],LW[2],LW[3],LW[3]],{bend:0})}
    M.tube(S,[[...o,2*z],[...E,2.5*z],[...W,2.2*z]],dark?[DK[0],DK[2],DK[3],CR[2]]:[LW[1],LW[3],LW[3],'#ffffff'],null,{},5);if(!snug)M.ball(S,W[0],W[1],2.3*z,2.3*z,dark?CR:GO,(x,y)=>hyp(x-W[0],y-W[1])<1?['#ffffff',1]:null)};
  const drift=(S,i,x,y,a,l,dark)=>M.feather(S,[x,y],a,l,4,dark?DK:LW,{tip:dark?[CR[2],CR[1]]:[GO[2],GO[1]],glow:.7,bend:14});
  M.back('duskwings',{secs:5.2,make(snug){const G=M.glide();return{back(S){G.step(S);const t=S.t,T=S.T,z=snug?.52:1,x=snug?S.bx*.3+.6:S.bx,y=S.by,lag=G.to('l',S.lag,9),
      // special: the wings close round their wearer like an egg; then the egg opens
      shut=T<0?0:ease(span(T,.05,.6))*(1-span(T,1.5,1.62)),big=T<0?0:span(T,1.5,1.6)*(1-ease(span(T,1.7,3.2)));this.shut=shut;
      if(!snug){S.lamp(-18+x,2+y,46,GO[2],.3*(1-shut)+.5*big);S.lamp(44+x,2+y,44,CR[2],.34*(1-shut)+.5*big)}
      // the seam between day and night: a pillar of light as the egg opens
      if(T>1.5&&T<3){const k=span(T,1.5,2.9),w=9*(1-k)*M.back_(span(T,1.5,1.7));S.air(S.scan(14+x-w-2,-54,14+x+w+2,38,(X,Y)=>{const d=(X-14-x)/(w+.1),n=noise(X*.4,Y*.1+t*8);return abs(d)>1||abs(d)>.6&&n<.4?null:[abs(d)<.34?'#ffffff':d<0?GO[abs(d)<.7?3:2]:CR[abs(d)<.7?3:2],1]}))}
      const flap=lag*2.4+big*-13*cos((T-1.5)*7),list=[[-80,34,6,54,3],[10,36,7,56,0],[44,27,6,52,1],[-49,54,10,74,2]];
      for(const[a,L,n,sp,i]of list)for(const s of[1,-1]){const b=mix(a-flap*(i===2?1:.6)-big*4,s>0?72+i*6:74+i*6,shut);wing(S,[(s<0?10:17)+x,(snug?21:20)+y],s,b,L*(1+.1*big)*(s>0?.94:1),snug?n-2:n,mix(sp,20,shut),t+(s>0?.6:0),{dark:s>0,z:z,snug,seed:i+(s>0?9:0)})}},
    front(S){if(snug)return;const t=S.t,T=S.T,x=S.bx,y=S.by,q=this.shut;
      if(q>.45){const k=span(q,.45,1),tr=T>1?sin(T*60)*.7*span(T,1,1.5):0;for(let j=0;j<3;j++)for(const s of j%2?[1,-1]:[-1,1])for(let i=0;i<4;i++){const o=[14+x+s*(13-j*2-i*2.6)+tr,8+y+j*6-i*2.4];M.feather(S,o,s<0?mix(100,64+i*7,k):180-mix(100,64+i*7,k),(26-j*2)*k,7,s>0?DK:LW,{tip:s>0?[CR[2],CR[1]]:[GO[2],GO[1]],glow:.8,bend:s*8})}
        S.lamp(14+x,20+y,34,GO[3],.7*span(T,.8,1.5));if(T>.9)M.dots(S,S.scan(13+x,-4+y,14+x,37+y,(X,Y)=>noise(Y*.5,t*9)<span(T,.9,1.5)?['#ffffff',1]:null))}
      if(T>1.5&&T<2.8){const k=span(T,1.5,2.5);M.shock(S,14+x,16+y,out(k)*74,9,k,GO);M.shock(S,14+x,16+y,out(span(T,1.62,2.7))*58,7,span(T,1.62,2.7),CR);S.flash=max(S.flash,.7*(1-span(T,1.5,1.74)))}
      if(T>1.5)for(let i=0;i<18;i++){const k=span(T,1.5,3.6+hash(i,1)*1.5);if(k>=1)continue;const s=i%2?1:-1,X=14+x+s*out(k*1.6)*(12+46*hash(i,2))+sin(T*2.4+i)*4,Y=4-out(k*2.4)*(10+26*hash(i,3))+k*k*58;if(k>.8&&floor(T*20+i)%2)continue;drift(S,i,X,Y,sin(T*2.4+i)*50+(i%3)*40,6+3*hash(i,4),s>0)}
      else M.motes(S,4,4.6,(i,g)=>{const s=i%2?1:-1,X=14+x+s*(26+18*hash(i,2))+sin(g*9+i)*4,Y=-14+g*46;drift(S,i,X,Y,sin(g*9+i)*45+20,5,s>0);return null});
      M.motes(S,10,2.4,(i,g)=>{const s=i%2?1:-1;return[14+x+s*(16+34*hash(i,5)),24-hash(i,6)*24-g*14,g<.4?'#ffffff':s>0?CR[2]:GO[2],1-g]},{under:1})}}}});

  // ================= the blade of two halves, and the eye that keeps them together =================
  M.weapon('duskblade',{secs:3.6,small:.56,z:1.15,sweep:(k,t)=>k<.16?'#ffffff':k<.42?(floor(t*9)%2?CR[3]:GO[3]):k<.62?CR[2]:DK[1],make(z,snug){return{draw(S,H){const t=S.posed?.7:S.t,T=S.T,px=1/z,F=M.hold(S,H,z,53);this.F=F;
      // special: the two halves part, turn right round, and strike as one
      const part=T<0?0:ease(span(T,.15,.6))*(1-span(T,1.75,1.9)),whirl=T<0?0:ease(span(T,.6,1.75))*2*PI,gap=.35+(snug?0:.3*sin(t*2.4)),W=M.width([[7,3.4],[11,6.6],[14,4.6],[30,5.2],[37,7.2],[53,0]]);this.part=part;
      const base=atan2(F.uy,F.ux);for(const s of[1,-1]){const a=base+s*(part*.62)+(s>0?1:-1)*whirl*0,o=F.at(3+part*3,s*part*5),c=cos(a+s*whirl),e=sin(a+s*whirl),E={...H,hand:o,ux:c,uy:e},f=part>.01?{draw:(t0,t1,w,fn,opt)=>{const p=[[t0,-w],[t0,w],[t1,-w],[t1,w]].map(([q,d])=>[o[0]+(q*c-d*e)*z,o[1]+(q*e+d*c)*z]),X=p.map(q=>q[0]),Y=p.map(q=>q[1]);S.part(S.scan(min(...X)-1,min(...Y)-1,max(...X)+1,max(...Y)+1,(x,y)=>{const dx=(x-o[0])/z,dy=(y-o[1])/z,q=dx*c+dy*e,d=-dx*e+dy*c;return q<t0||q>t1||abs(d)>w?null:fn(q,d,x,y)}),opt)}}:F;
        f.draw(5,54,9,(q,d,X,Y)=>{const e_=d*s,seam=sin(q*.42)*1.1*(q<44?1:0);if((d-seam)*s<gap*.5)return null;let w=W(q);if(s>0){if(cyc(q,7.4)<1.7&&q>12&&q<48)w-=1.8}else if(q>11&&q<16)w+=.8;const r=(w-e_)/px;if(r<0)return null;
          if(s<0){if(r<1)return['#ffffff',1];if(r<2)return[GO[3],.8];if(r<3)return GO[1];if((d-seam)*s<gap*.5+1.1*px)return[GO[2],.8];return cyc(q+e_,8)<1&&q>16&&q<40?GO[2]:LW[r<w*.62?3:2]}
          if(r<1)return[CR[3],1];if(r<2)return[CR[2],.9];if((d-seam)*s<gap*.5+1.1*px)return[CR[2],.8];const n=noise(q*.35-t*1.6,d*.5);return n>.66?[CR[1],.4]:DK[r<w*.5?1:2]})}
      // the guard: a white wing and a black one, and the eye between them
      const wg=(s,i,l)=>{const o=F.at(4,s*2.5),a=F.a+s*(96-i*25);M.feather(S,o,a,l*z,4.4*z,s>0?DK:LW,{tip:s>0?[CR[2],CR[1]]:[GO[2],GO[1]],glow:.6,bend:-s*16,cut:s>0?1:0})};for(const s of[1,-1])for(const[i,l]of snug?[[1,10],[0,9]]:(s<0?[[1,7.5],[0,8.5]]:[[2,8],[1,11],[0,10]]))wg(s,i,l);
      F.draw(-13,2,3,(q,d)=>{if(q<-10){const r=hyp(q+11.4,d);return r>2.4?null:r<1?['#ffffff',1]:d<0?[GO[2],.7]:[CR[2],.7]}return abs(d)>1.4?null:cyc(q+d,3)<1.1?(d<0?GO[2]:CR[1]):d<0?LW[1]:DK[2]});
      {const[a,b]=F.at(6),R=3.5*z,bl=cyc(t,3.7)<.18?1:0,lx=sin(t*.9)*1.3*z,ly=cos(t*.63)*.7*z,wide=T>=0&&T<2.2?1.25:1;S.part(S.scan(a-R-2,b-R-2,a+R+2,b+R+2,(X,Y)=>{const dx=X-a,dy=Y-b,d=hyp(dx,dy);if(d>R+.9)return null;if(d>R-.2)return dx-dy*.2<0?GO[tone((-dx*.5-dy*.8)/R)]:DK[tone((-dx*.5-dy*.8)/R+.2)];if(bl||abs(dy)>R*.72*wide)return dx<0?LW[1]:DK[2];const i=hyp(dx-lx,(dy-ly)*.9);return i<.8*z?['#120414',0]:i<2.1*z?[dx-lx<0?GO[2]:CR[2],1]:['#ffffff',.6]}))}},
    front(S){if(snug)return;const F=this.F,T=S.T,t=S.t;M.motes(S,9,1.6,(i,q)=>{const s=i%2?1:-1,[a,b]=F.at(14+hash(i,2)*36,s*(5+q*8));return[a,b-q*6,q<.4?'#ffffff':s>0?CR[2]:GO[2],1-q]},{under:1});
      if(T>1.82&&T<3){const[a,b]=F.at(30),k=span(T,1.82,2.7);S.lamp(a,b,40,GO[2],1-k);M.shock(S,a,b,out(k)*36,6,k,GO);S.flash=max(S.flash,.5*(1-span(T,1.82,2)));for(const s of[1,-1])M.dots(S,S.scan(a-34,b-34,a+34,b+34,(X,Y)=>{const u=(X-a+s*(Y-b))*.7071,v=(-s*(X-a)+Y-b)*.7071,w=3*(1-abs(u)/33)*(1-k);return abs(v)>w||w<=0?null:[abs(v)<w*.4?'#ffffff':s>0?GO[2]:CR[2],1]}),{under:1})}}}}});

  // ================= the armour of dusk, and the small sun and the small moon that go round it =================
  {const{sew,COAT,at,cuff,guard,legs,soles,clamp:cl}=W0.sewing;
    const top=sew(COAT,(x,y,s)=>x===5?(y%3===1?'#ffffff':GO[3]):y===8?(x<5?GO[cl(s,1,3)]:CR[cl(s-1,0,2)]):x<5?(x===3&&y<8||(x+y)%6===0&&y>1&&y<8?GO[2]:LW[s]):(x===7&&y<8||(x-y+12)%6===0&&y>1&&y<8?CR[1]:DK[cl(s,1,3)]));
    const orb=(S,x,y,r,sun,t)=>{const C=sun?GO:CR;S.lamp(x,y,r*4,C[2],.5);if(sun)for(let i=0;i<8;i++){const a=(i*45+t*40)*rad,l=r+2+(i%2?1.4:3)+sin(t*5+i)*.5,p=[];for(let k=r;k<l;k+=.6)p.push([x+cos(a)*k,y+sin(a)*k,k<r+1.6?GO[3]:GO[2],1]);M.dots(S,p)}
      S.part(S.scan(x-r-1,y-r-1,x+r+1,y+r+1,(X,Y)=>{const dx=X-x,dy=Y-y,d=hyp(dx,dy);if(d>r)return null;if(sun)return[d<r*.5?'#ffffff':GO[tone((-dx*.5-dy*.8)/r)+1],1];return hyp(dx-r*.42,dy+r*.2)<r*.72?DK[1]:[CR[d>r-1.2?3:2],1]}),{sep:0})};
    M.suit('duskarmor',{secs:3.8,small:.72,C:{l:LW,d:DK},top,wear:{topC:'l',legs:'d',upper:'d',shoe:'d'},
      collar(K,ph){for(const[hip,foot,near]of legs(K)){const m=[(hip[0]+foot[0])/2,(hip[1]+foot[1])/2+1],R=near?LW:DK,E=near?GO:CR;K.part(K.limb(m,[foot[0],foot[1]+1],4.8,R),1);K.part([[-2,-1,E[1]],[-1,-1,E[2]],[0,-1,E[3]],[1,-1,E[2]],[0,0,E[2]],[0,1,E[1]],[-1,3,E[1]],[0,3,E[2]],[1,3,E[1]]].map(([i,j,c])=>[round(m[0])+i,round(m[1])+j,c]))}
        soles(K,i=>i>5?GO[3]:GO[1],i=>i>4?CR[2]:CR[0]);
        at(K,['LLLWgrDDDD','WLWGgrRdDd','LW.GgrR.Dd','L..gg.rr.D'],{L:LW[2],W:LW[3],g:GO[2],G:GO[1],r:CR[2],R:CR[1],D:DK[2],d:DK[1]},11,27,1);
        at(K,['W........D','wW......Dd','.WWg..rDD.','..WggrrD..'],{W:LW[3],w:LW[1],g:GO[2],r:CR[1],D:DK[3],d:DK[1]},11,16,1);
        // the clasp: half a sun and half a moon
        at(K,['.gGrR.','gGWwRr','gWWwwr','gGWwRr','.gGrR.'],{g:GO[1],G:GO[ph%2?3:2],W:'#ffffff',w:CR[3],R:CR[ph%2?2:1],r:CR[0]},13,20,1)},
      sleeve(K,e,h,ph){guard(K,e,h,5.4,LW,.05);cuff(K,e,h,5.8,GO,3.4);cuff(K,e,h,5,[CR[0],CR[1],CR[2],CR[3]],1.4)},
      make(z,snug){const G=M.glide();const spot=(S)=>{const T=S.T,m=T<0?0:ease(span(T,.2,1))*(1-ease(span(T,2.7,3.5))),a=S.t*1.15+(T>=0?ease(span(T,0,3))*8*PI:0),r=mix(snug?20:29,3.6,m),cx=14+S.bx,cy=mix(snug?20:22,-15,m)+S.by;return{m,a,cx,cy,p:[0,PI].map(b=>({x:cx+cos(a+b)*r,y:cy+sin(a+b)*r*mix(.3,1,m),near:sin(a+b)>0}))}};
        return{back(S){G.step(S);if(!snug)M.ground(S,27,(d,a,e,X,Y)=>{const u=cos(a*2*PI)*d+.16*sin(sin(a*2*PI)*d*PI),day=u<0,C=day?GO:CR,b=cyc(a*16+S.t*.1*(day?1:-1),1);if(abs(u)<.026)return['#ffffff',.9];if(e(.95)<.62)return[C[3],.8];if(e(.7)<.5)return[C[2],.5];if(d>.72&&d<.94)return(day?abs(b-.5)<.24:b<d*1.6-1.1)?[C[2],.6]:day?C[1]:DK[1];return d<.7?day?((X+Y)&1?C[2]:C[1]):((X+Y)&1?DK[1]:C[0]):null});const t=S.t,T=S.T,x=S.bx,y=S.by,w=T>=0?1+.4*ease(span(T,.2,.7))*(1-ease(span(T,2.6,3.6))):1,o=spot(S);this.o=o;
          // a mantle of two colours; its hem is cut like feathers
          const cl_=(a,b,len,sp,dark,seed)=>M.cloth(S,a,b,len,sp,(u,v,s,X,Y)=>{const f=cyc(u*(dark?4:4.6),1),hem=1-.13*abs(f-.5)*2-(dark?.1*hash(floor(u*4),3):0);if(v>hem)return null;const E=dark?CR:GO,e=min(u,1-u)*30;if(v>hem-.06)return[E[3],.8];if(v>hem-.13)return[E[2],.6];if(e<1.2)return E[cl(s,1,2)];if(v>.45&&(f<.09||cyc(v*7+abs(f-.5)*1.6,1)<.13))return E[1];return(dark?DK:LW)[dark?cl(s,0,3):s]},{z:snug?.6:1,seed});
          if(!snug)S.lamp(0+x,30+y,28,GO[2],.25);cl_([15+x,18+y],[20+x,18+y],snug?18:20,[1,snug?5:13*w],true,3);cl_([8+x,18+y],[15+x,18+y],snug?18:20,[snug?12:22*w,1],false,1);
          this.o.p.forEach((q,i)=>{if(!q.near&&o.m<.5)orb(S,q.x,q.y,snug?2.6:4,!i,t)})},
        front(S){const t=S.t,T=S.T,o=this.o;if(!snug){const l=[];for(let i=1;i<26;i++)for(const j of[0,1]){const a=o.a+j*PI-i*.055,r=mix(29,3.6,o.m);if(sin(a)<0&&o.m<.5)continue;const c=j?CR:GO;l.push([o.cx+cos(a)*r,o.cy+sin(a)*r*mix(.3,1,o.m),i<7?c[3]:i<16?c[2]:c[1],1-i/28])}M.dots(S,l)}
          // special: sun and moon meet over the head and become one sign
          if(o.m>.85&&!snug){const k=span(o.m,.85,1),R=13*k,{cx,cy}=o,u=-o.a*.6;S.lamp(cx,cy,44,GO[3],k*.8);S.air(S.scan(cx-R-6,cy-R-6,cx+R+6,cy+R+6,(X,Y)=>{const dx=X-cx,dy=Y-cy,d=hyp(dx,dy);if(d>R+5)return null;const c=cos(u),s=sin(u),a=dx*c+dy*s,b=-dx*s+dy*c;if(d>R+3.4)return[b>0?GO[2]:CR[2],.9];if(d>R)return null;const h1=hyp(a-R/2,b),h2=hyp(a+R/2,b);if(h1<R*.16)return['#120414',0];if(h2<R*.16)return['#ffffff',1];const light=h1<R/2||b>0&&h2>=R/2;return light?[d>R-1.3?GO[2]:'#ffffff',.9]:[d>R-1.3?CR[2]:DK[1],d>R-1.3?.9:0]}));M.rays(S,cx,cy,12,R+7,R+7+8*k,t,GO[3],{under:1})}
          else o.p.forEach((q,i)=>{if(q.near||o.m>=.5)orb(S,q.x,q.y,snug?2.6:4,!i,t)});
          if(!snug&&T>2.7&&T<3.6){const k=span(T,2.7,3.4);M.shock(S,o.cx,-15+S.by,out(k)*46,6,k,k<.5?GO:CR);S.flash=max(S.flash,.4*(1-span(T,2.7,2.86)))}}}}})}

  // ================= the halo: gold on the one side, on the other it has broken; and one horn =================
  M.hat('duskhalo',(S,n)=>{
      // the horn, on the dark side
      S.horn([[14,1,3.2],[19,-3,2.8],[21.5,-7,1.9],[19.8,-11.5,.6]],[DK[0],DK[1],DK[3],CR[2]],1,(k,z)=>floor(k*16)%3===0?(z>1?CR[1]:DK[0]):null);
      // a small white wing over the ear
      for(const[a,l]of[[-172,9],[-150,11],[-128,10]]){const o=[];for(let i=0;i<=l;i+=.5)for(let d=-1.6;d<=1.6;d+=.5){const w=i<l*.6?1.5:1.5*(1-(i-l*.6)/(l*.45));if(abs(d)<=w)o.push([3+cos(a*rad)*i-sin(a*rad)*d,3+sin(a*rad)*i+cos(a*rad)*d+(n%2?-.4:0),i>l*.74?GO[2]:d<-.3?LW[3]:LW[2]])}S.part(o,1)}
      const o=[];for(let x=1;x<=18;x++){const y=round(2-1.4*sin((x-1)/17*PI)),d=x>9;o.push([x,y,d?CR[1]:GO[3]],[x,y+1,d?DK[1]:GO[1]])}S.part(o,1);S.part([[9,-1,GO[3]],[10,-1,CR[2]],[8,0,GO[2]],[9,0,'#ffffff'],[10,0,CR[3]],[11,0,CR[1]],[9,1,GO[2]],[10,1,CR[2]]],1)},
    (S,n)=>{const cx=9.5,cy=3,R=12.4;S.part(M.fill(-8,-20,28,18,(x,y)=>{const d=hyp(x-cx,y-cy),a=cyc(atan2(y-cy,x-cx)/rad+90,360);if(d>R||d<R-3.6||a<184)return null;return d>R-1.1?GO[2]:d<R-2.6?GO[1]:cyc(a+n*12,48)<14?'#ffffff':GO[3]}),1);
      [[8,0],[38,2],[70,1],[104,3],[140,1.5]].forEach(([a,f],i)=>{const u=f+[0,1,1,0][(n+i)%4]*.8;S.part(M.fill(-8,-20,30,20,(x,y)=>{const ox=cos((a+12-90)*rad)*u,oy=sin((a+12-90)*rad)*u,d=hyp(x-ox-cx,y-oy-cy),b=cyc(atan2(y-oy-cy,x-ox-cx)/rad+90,360);if(d>R||d<R-3.6||b<a+(d-R)*1.4||b>a+24+(d-R)*2)return null;return d>R-1.1?CR[2]:d<R-2.6?DK[0]:DK[2]}),1)});
      for(const a of[196,226,270,314,344]){const c=cos((a-90)*rad),s=sin((a-90)*rad);S.part([[cx+c*(R+1.4),cy+s*(R+1.4),GO[3]],[cx+c*(R+2.4),cy+s*(R+2.4),GO[2]],...(n%2?[[cx+c*(R+3.4),cy+s*(R+3.4),GO[2]]]:[])])}});

  // ================= the eyes: one sees the day, the other the night =================
  M.face('duskeyes',(S,n)=>{const eye=(x,C)=>S.part([[x-1,-1,DK[0]],[x,-1,DK[0]],[x+1,-1,DK[0]],[x-1,0,C[1]],[x,0,C[3]],[x+1,0,C[2]],[x-1,1,C[2]],[x,1,DK[0]],[x+1,1,C[2]],[x,2,C[1]],[x+1,2,C[1]]]);eye(1,GO);eye(5,CR);
      S.part([[-2,-1,GO[2]],[-3,-2,GO[2]],[-1,3,GO[2]],[-1,4,n%2?'#ffffff':GO[3]],[-2,3,GO[3]],[0,3,GO[3]],[-1,2,GO[3]]]);S.part([[6,2,CR[2]],[6,3,CR[2]],[6,4,CR[n%2?3:1]],[5,3,CR[1]],...(n>1?[[6,5,CR[2]]]:[])])},{hide:1});
})();
