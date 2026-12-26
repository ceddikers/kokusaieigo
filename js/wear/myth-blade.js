'use strict';
// Mythic set: a thousand swords. bladearmor, bladehelm, bladescar, bladering, bladeking (its pet, gryphcub, is in js/pets/myth-blade.js).
// Bright steel over dark violet cloth, a little gold, and one light: violet lightning, which holds everything together.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,heat,sway}=M,W0=WARDROBE;
  const ST=['#3a4260','#7e8aac','#c6d0e4','#ffffff'],VI=['#280c56','#6420d0','#a262ff','#dcc2ff','#ffffff'],NV=['#0f0c1e','#1f1838','#362a5c','#58488c'],GO=['#6e4614','#bc8226','#f4c04c','#fff0ac'],BK=['#101018','#24242e','#40404e','#686878'];
  M.shape(VI,(a,k)=>1-.24*M.teeth(a,9,k*.2)-.12*M.teeth(a,14));

  // ================= twelve swords, no two alike. t runs from the guard to the tip, d across =================
  const T_=[
    {w:[[0,2.3],[20,2],[27,0]],c:ST,g:5.4,gc:GO},                                                        // the long sword of a knight
    {w:[[0,.95],[24,.85],[30,0]],c:ST,g:3.4,gc:ST,cup:1},                                                // a rapier
    {w:[[0,1.6],[12,2.2],[20,3.1],[26,0]],c:ST,g:3,gc:GO,bow:7},                                         // a scimitar
    {w:[[0,2.6],[22,2.2],[28,0]],c:['#5c1a10','#c04a20','#ff9a40','#ffe6a8'],g:4.6,gc:BK,wave:1},        // a blade like a flame
    {w:[[0,2.6],[4,3.4],[19,4.7],[22,4.2],[23.5,0]],c:BK,g:3.4,gc:GO,hole:18},                            // a great cleaver
    {w:[[0,1.5],[26,1.5],[29,0]],c:['#30121c','#8c1c30','#e6e8f4','#ffffff'],g:2.6,gc:BK,bow:3.4},       // a katana
    {w:[[0,1.8],[8,3.6],[14,2.4],[27,0]],c:VI,g:3.4,gc:NV},                                              // crystal
    {w:[[0,2.4],[8,2.4],[10,3.4],[24,2.4],[27,0]],c:ST,g:4,gc:NV,fork:12},                               // two points
    {w:[[0,2.9],[23,2.5],[29,0]],c:['#1c3c5c','#3c80b4','#94d8f8','#ffffff'],g:6.4,gc:ST},               // the ice claymore
    {w:[[0,1],[9,1],[12,4],[16,3.2],[28,0]],c:['#1c4a30','#3c9458','#a0e8a0','#f4ffe4'],g:3.6,gc:GO},    // a leaf
    {w:[[0,2],[4,2.8],[8,1.9],[12,2.8],[16,1.9],[20,2.6],[27,0]],c:GO,g:4.6,gc:ST},                      // the sword of a king, all gold
    {w:[[0,2.6],[22,2.8],[28,0]],c:NV,g:4.4,gc:VI,saw:1}];                                               // black teeth
  const sword=M.sword=(S,x,y,a,z,k,light=0,opt)=>{const q=T_[k%12],c=cos(a*rad),s=sin(a*rad),n=31*z,W=M.width(q.w),px=1/z,flip=c*.5-s*.0-(-s*.8)>0?1:1;S.part(S.scan(x-abs(c)*n-7,y-abs(s)*n-7,x+abs(c)*n+7,y+abs(s)*n+7,(X,Y)=>{const dx=(X-x)/z,dy=(Y-y)/z,t=dx*c+dy*s;let d=(-dx*s+dy*c);if(t<-8||t>31)return null;const lit=(-s)*d*-.5+c*d*.86<0; // the side that looks up
      if(t<0){if(t<-6.4)return hyp(t+7,d)<1.7?q.gc[lit?3:2]:null;return abs(d)<1.05?(cyc(t,2.2)<.8?q.gc[1]:NV[lit?2:1]):null}
      if(t<2.1)return abs(d)<q.g?q.gc[lit?3:abs(d)>q.g-1?1:2]:null;if(q.cup&&t<4.6)return hyp(t-2,d)<3?q.gc[lit?3:1]:null;
      if(q.bow)d+=pow(t/27,2)*q.bow;let w=W(t);if(q.wave)d+=sin(t*.95)*1.15;if(q.saw&&cyc(t,3.4)<1.3&&d>0)w-=1.3;if(q.fork&&t>q.fork&&abs(d)<(t-q.fork)*.16)return null;if(q.hole&&hyp(t-q.hole,d-1.4)<1.3)return null;const e=(w-abs(d))/px;if(e<0)return null;
      if(light&&e<1)return['#ffffff',light];if(e<1.05)return lit?q.c[3]:q.c[2];if(abs(d)<.55*px&&t<20&&w>1.7)return q.c[0];return lit?q.c[2]:q.c[1]}),opt)};
  M.back('bladering',{secs:5.4,make(snug){const G=M.glide();return{back(S){G.step(S);const t=S.t,T=S.T,z=snug?.56:1,x=S.bx,y=S.by,N=9,cx=G.to('x',(snug?11:6)+x*.5-S.lag*.35,8),cy=G.to('y',(snug?11:2)+y*.3,8)+sway(t,5,.8*z),spin=T<0?0:T<.55?300*pow(T/.55,2):0,A=t*10+spin;this.c=[cx,cy];
      if(!snug)S.lamp(cx,cy,50,VI[1],.42);
      // the circle they hang on: two rings of light with signs between them
      const on=T<0?1:1-.75*span(T,.5,.8)*(1-span(T,3.4,3.9)),R0=13.5*z;if(on>.3)S.air(S.scan(cx-R0-2,cy-R0-2,cx+R0+2,cy+R0+2,(X,Y)=>{const dx=X-cx,dy=Y-cy,d=hyp(dx,dy)/z,a=cyc(atan2(dy,dx)/rad+A*1.6,360);if(abs(d-13.3)<.62*px_(z))return[VI[2],.8];if(abs(d-9)<.5*px_(z)&&!snug)return[VI[1],.6];const q=floor(a/18);if(!snug&&d>10&&d<12.4&&cyc(a/18,1)<.55&&hash(q,floor(d*1.1))>.42)return[cyc(q-t*4,20)<3?'#ffffff':VI[2],.7];return null}));
      this.sw=[];for(let i=0;i<N;i++){const j=[0,8,1,7,2,6,3,5,4][i],a=-204+j*28.5+sway(t,5.2,1.6,j*.7)+spin,r=(12.5+1.8*sin(t*1.7+j*2.1))*z,p=[cx+cos(a*rad)*r,cy+sin(a*rad)*r];let q=[p[0],p[1],a],hot=0,show=1;
        if(T>=0){const gx=-46+i*(120/(N-1))+(i%2?2:-2),land=1+.1*((i*5)%N);const lie=[gx,14+4*hash(i,3),90+(hash(i,4)-.5)*22];
          if(T>=.55&&T<land-.12){const k=span(T,.55,.85);q=[mix(p[0],p[0]*.6+gx*.4,k),mix(p[1],-95,k*k),mix(a,-90,min(1,k*2))];hot=1;show=k<1}
          else if(T>=land-.12&&T<3.3+i*.02){const k=span(T,land-.12,land);q=[lie[0],mix(-70,lie[1],k*k),lie[2]+(T>land&&T<land+.35?sin((T-land)*70)*5*(1-(T-land)/.35):0)];hot=T<land+.2?1:0}
          else if(T>=3.3){const k=ease(span(T,3.3+i*.02,3.95+i*.02));let b=cyc(a+180-lie[2],360)-180;q=[mix(lie[0],p[0],k),mix(lie[1],p[1],k)-sin(k*PI)*14,lie[2]+b*k];hot=k<1?.6:0}
          this.sw.push([q[0],q[1],land])}
        if(show)sword(S,q[0],q[1],q[2],z*(T>=.55&&T<3.4?1:[.92,1.14,1.02,1.2,1.3,1.2,1.02,1.14,.92][j]),[2,6,1,8,0,10,7,9,5][j],hot)}},
    front(S){if(snug)return;const T=S.T,t=S.t,[cx,cy]=this.c,n=floor(t*7);
      if(T<0||T>4){const i=floor(hash(n,3)*6),a=(i*28.5-190)*rad,b=a+(1+floor(hash(n,4)*2))*28.5*rad;if(hash(n,5)>.35){const p=[cx+cos(a)*(34+8*hash(n,6)),cy+sin(a)*(34+8*hash(n,6))],q=[cx+cos(b)*38,cy+sin(b)*38];if(min(p[1],q[1])<8)M.bolt(S,p,q,n,VI[2],3)}}
      if(T>=0){for(const[X,Y,land]of this.sw){const k=span(T,land,land+.55);if(T>=land&&k<1){M.shock(S,X,38,out(k)*13,4,k,VI,.32,{under:1});for(let j=0;j<5;j++)M.dots(S,[[X+(j-2)*k*6,38-sin(k*PI)*(5+3*hash(j,round(X))),j%2?'#ffffff':VI[2],1]])}}
        // when all of them stand, lightning runs from sword to sword
        if(T>2.15&&T<3.15){const s=this.sw.slice().sort((a,b)=>a[0]-b[0]),m=floor(T*16);for(let i=0;i<s.length-1;i++)if(hash(i,m)>.25)M.bolt(S,[s[i][0],s[i][1]-4],[s[i+1][0],s[i+1][1]-4],m+i*7,VI[2],7);if(T<2.6){for(const s_ of[-1,1])M.bolt(S,[14+s_*8,-54],[14+S.bx+s_*2,-1],m+s_*3,VI[3],9);S.flash=max(S.flash,.6*(1-span(T,2.15,2.4)))}S.lamp(14,20,64,VI[2],.7*(1-span(T,2.2,3.1)))}}
      M.motes(S,6,1.6,(i,q)=>{const a=hash(i,3)*2*PI,r=16+20*hash(i,5);return[cx+cos(a)*r,cy+sin(a)*r-q*9,q<.4?'#ffffff':VI[2],1-q]},{under:1})}}}});
  const px_=z=>max(1,.75/z);

  // ================= the sword of the last king: broken in the final battle, and still no one can stop it =================
  M.weapon('bladeking',{secs:3.8,small:.56,z:1.06,sweep:(k,t)=>k<.16?'#ffffff':k<.32?VI[3]:k<.58?VI[2]:floor(t*22)%2?VI[1]:ST[2],make(z,snug){const CUT=[17,27.5,38,60],zig=(d,i)=>(abs(cyc(d*.32+i*.7,2)-1)-.5)*4.2*(i%2?1:-1)+d*.55*(i%2?1:-1),W=M.width([[5,3.6],[9,6.2],[13,5],[40,6.4],[46,5.6],[57,0]]);
    return{draw(S,H){const t=S.posed?.9:S.t,T=S.T,F=M.hold(S,H,z,58),px=F.px;this.F=F;
      // special: the pieces swarm out, find each other, and for one stroke the sword is whole
      const wild=T<0?0:ease(span(T,.05,.4))*(1-ease(span(T,1.05,1.4))),whole=T<0?0:ease(span(T,1.05,1.4))*(1-M.back_(span(T,2.7,3.1))),apart=(1-whole);this.whole=whole;
      const steel=(q,d)=>{const w=W(q),e=(w-abs(d))/px;if(e<0)return null;if(e<1.05)return d<0?['#ffffff',.5]:[VI[3],.8];if(e<2.1)return d<0?ST[3]:[VI[2],.6];const f=abs(d)<1.5&&q>12&&q<47;if(f)return abs(d+1.1)<.5?ST[0]:cyc(q,6)<2&&abs(d)<.8?[VI[whole>.5?4:2],1]:ST[1];return d<0?ST[2]:ST[1]};
      const at=[];for(let i=0;i<4;i++){const m=i?(CUT[i-1]+CUT[i])/2-(i===3?3:0):11,go=i*(snug?2.2:2.9)*apart,sx=(sin(t*2.1+i*1.3)*(.3+i*.2)+(i%2?.6:-.4))*apart*(snug?.5:1),ro=(sin(t*1.7+i*2)*.04*i+(i===1?.05:i===2?-.04:0))*apart*(snug?.4:1),w=i?wild:0,b=T*9+i*1.26,ox=mix(go,go+cos(b)*17-6,w),oy=mix(sx,sin(b)*20,w),r=ro+w*T*7*(i%2?1:-1),c=cos(r),s=sin(r);at.push([F.at(i?(w>.05?m+ox:CUT[i-1]+ox+1):m,oy),F.at(i===3||w>.05?m+ox:CUT[i]+ox-1,oy)]);
        F.draw(w>.02?-20:max(5,m-8+ox),w>.02?74:m+12+ox,w>.02?30:9,(q,d)=>{const a=q-ox-m,b_=d-oy,u=a*c+b_*s+m,v=-a*s+b_*c;if(u<5||u>58||abs(v)>8)return null;if(i&&u<CUT[i-1]+zig(v,i-1)+(whole>.98?0:.35))return null;if(u>CUT[i]+zig(v,i))return null;const k=steel(u,v);if(!k)return null;const near=min(i?u-CUT[i-1]-zig(v,i-1):9,CUT[i]+zig(v,i)-u);return near<px*1.15&&i<4&&u<54?[whole>.5?'#ffffff':VI[3],.9]:k},{sep:1})}
      if(apart>.3&&!S.posed){const n=floor(t*12);for(let i=0;i<3;i++)for(const s of snug?[0]:[-2.4,2.4])if(hash(i+s,n)>.25)M.bolt(S,at[i][1].map((v,j)=>v+s*[-F.uy,F.ux][j]*z),at[i+1][0].map((v,j)=>v+s*[-F.uy,F.ux][j]*z),n*3+i+s,VI[2],wild>.1?7:1.6)}
      // the guard: a pair of steel wings, and the stone of kings
      for(const s of[-1,1])for(const[a,l]of snug?[[74,8]]:s<0?[[66,7.5]]:[[104,8],[80,10],[58,8.6]])M.feather(S,F.at(4.6,s*1.6),F.a+s*a,l*z,4*z,ST,{tip:[VI[3],VI[2]],glow:.6,bend:-s*8});
      F.draw(-12,3,2.4,(q,d)=>q<-9.6?(hyp(q+10.6,d)<1.9?GO[d<0?3:1]:null):abs(d)>1.45?null:cyc(q+d*.8,3)<1?GO[d<0?3:1]:NV[d<0?3:1]);
      {const[a,b]=F.at(4.4);M.ball(S,a,b,3.1*z,3.1*z,GO,(X,Y)=>hyp(X-a,Y-b)<1.8*z?[hyp(X-a,Y-b)<.8?'#ffffff':VI[2],1]:null)}},
    front(S){if(snug)return;const F=this.F,T=S.T,t=S.t;M.motes(S,6,1,(i,q)=>{const[a,b]=F.at(18+hash(i,2)*40,(hash(i,3)-.5)*14);return[a,b-q*7,q<.5?'#ffffff':VI[2],1-q]},{under:1});
      if(T>1.35&&T<2.7){const k=span(T,1.35,1.9),[a,b]=F.at(34);S.lamp(a,b,48,VI[2],1.1*(1-span(T,1.4,2.6)));M.shock(S,a,b,out(k)*42,6,k,VI);S.flash=max(S.flash,.6*(1-span(T,1.35,1.58)));const n=floor(T*18),[p,q]=F.at(58);if(T<2.3){M.bolt(S,[p+(hash(n,1)-.5)*30,-54],[p,q],n,VI[3],10);for(let i=0;i<4;i++){const c=hash(i,n)*2*PI;M.bolt(S,F.at(20+i*9),[a+cos(c)*26,b+sin(c)*26],n+i,VI[2],5)}M.glint(S,p,q,VI[3],2)}}}}}});

  // ================= the armour of the sword saint: steel, a violet cloak full of storm, and blades for shoulder guards =================
  {const{sew,BOX,at,cuff,guard,legs,soles,clamp:cl}=W0.sewing;
    const top=sew(BOX,(x,y,s)=>y===0?GO[cl(s,1,3)]:x===5&&y<8?ST[y%2?0:3]:y===7?GO[cl(s,1,3)]:y===4&&s?ST[cl(s-2,0,3)]:y>7?NV[s]:ST[s]);
    const plate=(S,o,a,l,w,z,c=ST)=>{const u=cos(a*rad),v=sin(a*rad),n=l+w;S.part(S.scan(o[0]-n*z,o[1]-n*z,o[0]+n*z,o[1]+n*z,(X,Y)=>{const dx=(X-o[0])/z,dy=(Y-o[1])/z,t=dx*u+dy*v,d=-dx*v+dy*u+pow(max(0,t)/l,2)*-3*(u<0?-1:1);if(t<-2||t>l)return null;const h=w/2*(t<l*.4?1:1-(t-l*.4)/(l*.62));if(abs(d)>h)return null;const e=d*(u<0?-1:1);return h-abs(d)<1/z?(e<0?'#ffffff':[VI[3],.7]):abs(e)<.6?ST[0]:e<0?c[2]:c[1]}))};
    M.suit('bladearmor',{secs:3.6,small:.72,C:{s:ST,n:NV},top,wear:{topC:'s',legs:'n',upper:'s',shoe:'s'},
      collar(K,ph){for(const[hip,foot,near]of legs(K)){const m=[(hip[0]+foot[0])/2,(hip[1]+foot[1])/2+1];K.part(K.limb(m,[foot[0],foot[1]+1],5,near?ST:[ST[0],ST[0],ST[1],ST[2]]),1);K.part([[0,-3,ST[3]],[-1,-2,ST[3]],[0,-2,ST[2]],[1,-2,ST[1]],[-1,-1,GO[2]],[0,-1,GO[3]],[1,-1,GO[1]],[0,2,VI[near?2:1]],[0,3,VI[near?3:2]]].map(([i,j,c])=>[round(m[0])+i,round(m[1])+j,c]))}
        soles(K,i=>i>5?ST[3]:ST[0],i=>i>4?ST[2]:ST[0]);
        // hanging blades for a skirt, a belt with the stone of kings
        at(K,['gGgGvGgGgGg','sS.sSVSs.sS','sS.sSsSs.sS','.S..sSs...S','.....S.....'],{g:GO[1],G:GO[2],v:VI[2],V:VI[3],s:ST[1],S:ST[3]},10,27,1);
        at(K,['S.......S','sS.....Ss','.nSg.gSn.','..nnGnn..'],{s:ST[1],S:ST[3],n:NV[2],g:GO[2],G:GO[3]},11,16,1);
        at(K,['..v..','.vVv.','vVWVv','.vVv.','..v..'],{v:VI[1],V:VI[ph%2?3:2],W:'#ffffff'},13,20,1)},
      sleeve(K,e,h,ph){guard(K,e,h,5.4,ST,.05);cuff(K,e,h,6,ST,4.2);cuff(K,e,h,5.4,GO,2.4);cuff(K,e,h,4.4,[VI[1],VI[2],VI[3],'#ffffff'],1)},
      make(z,snug){const G=M.glide();return{back(S){G.step(S);if(!snug)M.ground(S,27,(d,a,e,X,Y)=>{const b=cyc(a*10+S.t*.12,1),s=abs(b-.5);if(e(.95)<.6)return[VI[3],.8];if(e(.6)<.5)return[VI[2],.6];if(d>.6&&d<.95){if(s*.9<.34*(1-(d-.6)/.36))return[d>.8?'#ffffff':VI[2],.8];return(X+Y)&1?VI[1]:VI[0]}return d<.6?(noise(X*.3,Y*.8+S.t*2)>.66?[VI[2],.6]:(X+Y)&1?VI[0]:NV[0]):null});const t=S.t,T=S.T,x=S.bx,y=S.by,w=T>=0?1+.45*ease(span(T,.5,.8))*(1-ease(span(T,2.6,3.4))):1,n=snug?.62:1;if(!snug)S.lamp(-6+x,28+y,30,VI[1],.4);
          // three blades stand behind each shoulder
          for(const[i,[a,l]]of[[-164,17],[-146,21],[-126,18],[-18,15],[-38,18]].entries())plate(S,[(i<3?9:20)+x,20+y],a+sway(t,3.2,1.6,i)+(i<3?1:-1)*10*(w-1)*2,l,6,n);
          const k=t*2.2;M.cloth(S,[8+x,18+y],[19+x,18+y],snug?18:20.5,[snug?14:30*w,snug?4:9*w],(u,v,s,X,Y)=>{const e=min(u,1-u)*34,tear=.86+.14*abs(cyc(u*5.5,1)-.5)*2;if(v>tear)return null;if(v>tear-.06)return[VI[3],.8];if(e<1.2)return ST[cl(s+1,1,3)];if(v<.12)return NV[s];
              const f=abs(noise(u*7+floor(k*2)*3,v*6)-.5);if(!snug&&f<.022&&v>.25&&hash(floor(k*2),floor(u*3))>.45)return[VI[4],1];const c=v>.62?[VI[0],VI[0],VI[1],VI[2]]:[NV[0],NV[1],VI[0],NV[3]];return c[(X+Y)%2&&v>.5&&v<.7?cl(s-1,0,3):s]},{z:snug?.6:1,seed:6,wave:1.2})},
        front(S){const t=S.t,T=S.T,x=S.bx,y=S.by,n=snug?.62:1;
          // the shoulder guard: three curved blades, one over the other
          for(const[a,l,w,i]of[[-172,13,7,2],[-150,14,7.4,1],[-124,12.5,7,0]])plate(S,[(snug?8:9.4)+x,(snug?19:19.6)+y],a+sway(t,3,1,i),l,w,n);
          M.ball(S,(snug?7:7.6)+x,19+y,3*n,2.8*n,GO,(X,Y)=>hyp(X-(snug?7:7.6)-x,Y-19-y)<1.4*n?[VI[3],1]:null);if(snug)return;
          const m=floor(t*9);if(hash(m,1)>.55||T>.5&&T<2.6){const a=hash(m,2)*2*PI;M.bolt(S,[14+x+cos(a)*9,24+y+sin(a)*13],[14+x+cos(a+1.4)*13,24+y+sin(a+1.4)*15],m,VI[2],3)}
          // special: the storm comes down on its wearer, who only stands there
          if(T>.35&&T<1.5){const q=floor(T*18);for(const s of[-1,0,1])if(hash(q,s+4)>.25)M.bolt(S,[14+x+s*14+(hash(q,s+9)-.5)*12,-54],[14+x+s*3,3+y],q*5+s,VI[3],11);S.flash=max(S.flash,.55*(1-span(cyc(T-.35,.38),0,.16)));S.lamp(14+x,16+y,62,VI[2],.9)}
          if(T>.45&&T<2.9){const k=span(T,.45,1.3);M.shock(S,14+x,37,out(k)*58,8,k,VI,.3,{under:1});const g=1-span(T,2,2.9);for(let i=0;i<9;i++){const q=cyc(T*1.3+hash(i,2),1),X=-10+i*6+x;S.air(M.ln([X,38-q*46],[X,38-q*46-(5+6*hash(i,4))*g],k_=>k_<.3?VI[2]:'#ffffff').map(p=>[...p,1]),{under:1})}}
          M.motes(S,7,1.7,(i,q)=>[-14+hash(i,3)*46+x,38-q*24,q<.4?'#ffffff':VI[2],1-q],{under:1})}}}})}

  // ================= the helm: wings of steel =================
  M.hat('bladehelm',(S,n)=>{
      S.ball(10,5,10.6,8.6,ST,1,(x,y,q)=>y>7?null:y>5?GO[max(1,q)]:abs(x-10)<1?ST[0]:q);
      S.part([[-1,6],[0,6],[1,6],[-1,7],[0,7],[1,7],[2,7],[-1,8],[0,8],[1,8],[0,9],[1,9],[0,10]].map(([x,y])=>[x,y,ST[x<1?2:1]]),1);S.part([[0,7,GO[3]],[1,8,GO[1]]]);
      // the crest, a blade that stands on end, and the stone
      S.part(M.fill(7,-11,13,3,(x,y)=>{const h=3-y,w=h<5?2.4:2.4*(1-(h-5)/9);return abs(x-10)>w?null:abs(x-10)>w-1?(x<10?'#ffffff':VI[3]):x<=10?ST[2]:ST[1]}),1);
      S.part([[10,1,GO[3]],[9,2,GO[3]],[10,2,VI[3]],[11,2,GO[2]],[8,3,GO[2]],[9,3,VI[3]],[10,3,'#ffffff'],[11,3,VI[n%2?3:2]],[12,3,GO[1]],[9,4,GO[2]],[10,4,VI[2]],[11,4,GO[1]],[10,5,GO[1]]],1)},
    (S,n)=>{for(const s of[-1,1])for(const[a,l,i]of[[-10,13,3],[-28,17,2],[-46,18.5,1],[-63,18,0]]){const g=(s<0?180-a:a)+(n%2?s*2:0),u=cos(g*rad),v=sin(g*rad),ox=9.5+s*8,oy=5;S.part(M.fill(-14,-20,34,16,(x,y)=>{const dx=x-ox,dy=y-oy,t=dx*u+dy*v,d=-dx*v+dy*u;if(t<0||t>l)return null;const h=t<l*.6?2.5:2.5*(1-(t-l*.6)/(l*.42));if(abs(d)>h)return null;const e=d*s;return t>l*.82?VI[e<0?3:2]:h-abs(d)<1?(e<0?'#ffffff':ST[1]):e<0?ST[2]:ST[1]}),1)}},{clip:6});

  // ================= the scar: lightning that never quite left =================
  M.face('bladescar',(S,n)=>{const b=[[7,-4],[6,-3],[6,-2],[5,-1],[6,0],[5,1],[5,2],[6,3],[5,4],[5,5]];S.part(b.map(([x,y],i)=>[x,y,(i+n*3)%10<3?'#ffffff':VI[2]]));S.part([[7,-3,VI[1]],[4,2,VI[1]],[7,0,VI[1]],[6,5,VI[1]]]);
      for(const x of[0,4])S.part([[x,-1,NV[0]],[x+1,-1,NV[0]],[x,0,VI[3]],[x+1,0,'#ffffff'],[x,1,VI[2]],[x+1,1,VI[3]]]);
      S.part(n%2?[[-1,0,VI[2]],[-2,-1,VI[2]],[-3,-1,VI[1]]]:[[-1,0,VI[2]],[-2,0,VI[1]],[-3,-1,VI[2]],[-4,-2,VI[1]]])},{hide:1});
})();
