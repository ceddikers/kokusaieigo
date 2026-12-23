'use strict';
// The ember mine (12/23): magmaarmor, geodecrown, lavacracks, magmawings, crystalpick.
// Charcoal stone with a pale edge, dark iron, brass. The glow is molten orange, in every piece; a few cyan and violet crystals.
(()=>{
  const W0=WARDROBE,{round,floor,max,min,sin,cos,PI,abs,hypot:hyp,sqrt}=Math,rad=PI/180,cyc=(n,m)=>(n%m+m)%m;
  const ST=['#1e172a','#352c45','#584d67','#92859c'],EDGE='#d2c4ce',IR=['#29304a','#4c5878','#8797b4','#e2ecf6'],BR=['#6e3c14','#bc761e','#f4b83e','#fff0a4'],MG=['#a81c10','#f04a14','#ff9a24','#ffe678'],HOT='#fffbe0',
    CY=['#0c5c8c','#1c9cd8','#5cdcf8','#c4f8ff'],VI=['#451a86','#7c38d0','#b478f8','#e6c8ff'];
  // molten stone breathes: the tones [dim, middle, bright] at step n of 4
  const BREATH=[[MG[0],MG[1],MG[2]],[MG[1],MG[2],MG[3]],[MG[1],MG[3],HOT],[MG[1],MG[2],MG[3]]];
  // a slab of rock seen as f(u along, v across) for backTools.along: pale on the edge towards the light, a molten crack down the middle
  const lit=a=>.6*sin(a*rad)-.8*cos(a*rad)>=0?1:-1;
  const zig=(u,s)=>[0,.9,.3,-.8,-.2,.7,0,-.9][cyc(floor(u/1.7+s),8)];

  // ================= the outfit: armour of black stone. The near shoulder is a small volcano, and it is awake =================
  {
    const{sew,BOX,lag,beat,clamp,at,one,cape,flare,twinkle,cuff,guard,legs,soles}=W0.sewing,{along}=W0.backTools;
    const kind=k=>typeof k==='string'&&k.startsWith('mine-')?k.slice(5):null;
    const top=sew(BOX,(x,y,s)=>{
      if(y===0)return EDGE;if(y===6)return BR[clamp(s,0,2)];
      if(y===3&&x<9)return MG[1];if(x===6&&y>3)return MG[2];
      if(y===1||y===4)return ST[clamp(s+1,1,3)];return ST[clamp(s,0,2)]});
    Object.assign(WD_C,{minestone:ST,minedark:['#1c1626','#332c40','#544a62','#8a7e94']});
    W0.tops.minemagma=top.rows;
    W0.outfits.magmaarmor={mineset:'magmaarmor',collar:'mine-a',tail:'mine-a',wide:'mine-a',top:'minemagma',topC:'minestone',c:top.c,legs:'minedark',upper:'minestone',shoe:'minestone',skirt:'minestone',sleeve:5};
    const keys=b=>({L:EDGE,H:ST[3],M:ST[2],D:ST[1],K:ST[0],1:b[0],2:b[1],3:b[2],w:HOT,y:BR[2],Y:BR[3],o:BR[1]});

    const COLLAR=K=>{const{P,bx,by}=K,ph=beat(P),b=BREATH[ph],b2=BREATH[(ph+2)%4],C=keys(b),C2=keys(b2);
      // greaves: a split stone on each shin, a spike at the knee, molten soles
      for(const[h,f,near]of legs(K)){const m=[(h[0]+f[0])/2,(h[1]+f[1])/2+1],x=round(m[0]),y=round(m[1]);
        K.part(K.limb(m,[f[0],f[1]+1.4],near?5:4.4,near?[ST[0],ST[1],ST[2],ST[3]]:[ST[0],ST[0],ST[1],ST[2]]),1);
        K.part(near?[[x-2,y-1,EDGE],[x-1,y-1,ST[3]],[x-1,y-2,EDGE],[x,y+1,b[1]],[x+1,y+2,b[2]],[x,y+3,b[1]],[x-2,y+2,ST[3]]]:[[x+1,y-1,ST[3]],[x,y+1,b[0]],[x+1,y+2,b[1]]])}
      soles(K,i=>i>5?b[2]:i%2?b[1]:b[0],i=>i>4?b[2]:b[0]);
      // the belt: brass, and in its buckle a drop of the mountain's heart
      at(K,['.yYYy.','yo33oy','Y3ww3o','yo33oo','.yooo.'],C,12,25,1);
      at(K,['...2.','1.23.','.2w32','..32.','...1.'],C,15,20);
      // a collar of broken stone
      at(K,['L.LH.LM.L.','LHMHHMHDMK','.31223213.'],C,10,17,1);
      // the far shoulder, then the volcano
      at(K,['....L....','L..LH..L.','HL.LM.LH.','HMLHMDHMK','HMM2MDMDK','HM3MM2DDK','.2MMD1DK.','.KDDDDK..'],C2,18,12,1);
      at(K,[
        '....33w3.....',
        '...L2ww2K....',
        '..LH23w2DK...',
        '..LHM23MDK...',
        '.LHMMM32MDK..',
        '.LHMD23MMDK..',
        'LHMMM3MM2DDK.',
        'LHMM23DM12DK.',
        'LHMMM32MM1DK.',
        'LHHMMD32MDDK.',
        '.LLHHHM3HDK..',
        '.KDDDDD3DKK..',
        '.......2.....'],C,1,10,1);
      // what it throws up
      const s=round(lag(P)*.3),e=[[[5,7,MG[3]],[3,4,MG[2]]],[[6,6,HOT],[4,3,MG[2]],[2,7,MG[1]]],[[4,6,MG[3]],[7,3,MG[2]],[5,1,MG[1]]],[[5,5,HOT],[3,2,MG[1]],[7,6,MG[2]]]][ph];
      K.part(e.map(([x,y,c])=>[x+bx-s,y+by,c]))};

    // behind: spikes of basalt from the back, and a cape of lava that has a crust already
    const cell=(a,b)=>{let q=9,q2=9;const I=floor(a),J=floor(b);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const m=I+i,n=J+j,h=sin(m*127.1+n*311.7)*43758.5,g=sin(m*269.5+n*183.3)*43758.5,d=hyp(a-m-.2-.6*(h-floor(h)),b-n-.2-.6*(g-floor(g)));if(d<q){q2=q;q=d}else if(d<q2)q2=d}return[q2-q,q]};
    const TAIL=K=>{const{P,bx,by}=K,l=lag(P),ph=beat(P);
      const spike=(x,y,a,n,w,s)=>{a-=l*1.3;const k=lit(a),b=BREATH[(ph+s)%4];K.part(along([x+bx,y+by],a,n,w,(u,v)=>{if(u<0||u>n)return null;const h=w/2*(u<n*.55?1:(n-u)/(n*.45))+.2,q=v*k;if(abs(v)>h)return null;if(q>h-1.1)return EDGE;if(abs(v-zig(u,s)*.8)<.55&&u<n*.86)return b[u>n*.5?2:1];return q>h*.2?ST[3]:q>-h*.45?ST[2]:ST[1]}).filter(p=>p[0]>-16&&p[1]>-14),1)};
      spike(19,21,-34,18,5.4,2);spike(18,20,-58,18,5,0);spike(9,23,-172,19,5,1);spike(9,22,-150,23,6,3);spike(11,20,-127,20,5.4,0);
      cape(K,18.5,15,(u,v,s,x,y,d)=>{const[g,c]=cell(u*2.3+v*.8,v*2.5),z=(v*1.3-ph/4+u*.2),glow=.5+.5*cos(z*2*PI),e=.13+v*.12+glow*.04;
        if(v>.95)return MG[3];if(v>.88)return MG[2];if(g<e*.55)return glow>.72?MG[3]:v>.3?MG[2]:MG[1];if(g<e)return glow>.5?MG[1]:MG[0];
        return c<.24&&s>0?ST[3]:ST[clamp(s-1,0,2)]},(u,v)=>v<.9+.1*sin(u*17+1)+.04*sin(u*41));
      for(const[x,y,g]of[[[-14,8,1],[30,24,0],[-9,-2,0]],[[-12,4,0],[31,20,1],[-7,2,0]],[[-14,1,0],[29,17,0],[-4,-6,1]],[[-11,-3,1],[32,12,0],[-13,14,0]]][ph])twinkle(K,x+bx,y+by,g,[MG[3],MG[1]])};
    const SLEEVE=(K,W,e,h)=>{const b=BREATH[beat(K.P)];guard(K,e,h,6.2,ST,.1);cuff(K,e,h,6,[BR[0],BR[1],BR[2],BR[3]],3.3);const m=[(e[0]+h[0])/2-1,(e[1]+h[1])/2];K.part([[0,-1,b[1]],[1,0,b[2]],[0,1,b[1]],[2,1,b[1]],[-1,2,b[0]],[-1,-2,EDGE],[-2,-1,EDGE]].map(([x,y,c])=>[round(m[0])+x,round(m[1])+y,c]))};
    const SKIRT=K=>{const b=BREATH[beat(K.P)];flare(K,8,(u,v,s,x,y,j,i)=>{const q=u*4,k=floor(q),f=q-k;if(j===0)return BR[clamp(s,1,3)];const edge=8-abs(f-.55)*2.6-(k%2);if(j>edge)return null;if(f<.2&&k>0)return b[j>5?2:1];if(j>edge-1.1)return b[f<.6?2:1];if(f<.42)return j<3?EDGE:ST[3];if(j===3+k%2)return ST[0];return ST[clamp(s+(j<4?1:0),0,2)]},2.4)};
    const wrap=(name,key,f)=>{const old=W0[name];W0[name]=(K,W,...r)=>kind(W[key])?f(K,W,...r):old(K,W,...r)};
    wrap('collar','collar',COLLAR);
    wrap('tail','tail',K=>{const low=max(K.P.near[1],K.P.far[1])<0?99:37;TAIL({...K,part:(px,sep)=>K.part(px.filter(q=>q[1]<=low),sep)})});
    wrap('sleeve','wide',(K,W,e,h)=>{const{hx,hy}=K;SLEEVE({...K,part:(px,sep)=>K.part(px.filter(([x,y])=>x<16+hx||x>23+hx||y<11+hy||y>16+hy),sep)},W,e,h)});
    const skirt=W0.skirt;W0.skirt=(K,W)=>W.mineset?SKIRT(K):skirt(K,W);
  }

  // ================= the hat: a geode, broken open. Rough stone outside, bands of agate at the edge, and crystals growing out =================
  const crystal=(S,x,y,a,n,w,r,shine=-9,sep=1)=>{const c=cos(a*rad),s=sin(a*rad),k=lit(a),o=[],m=n+w;for(let j=floor(y-m);j<=y+m;j++)for(let i=floor(x-m);i<=x+m;i++){const p=i-x,q=j-y,u=p*c+q*s,v=(-p*s+q*c)*k,cap=w*.95,h=u<n-cap?w/2:w/2*(n-u)/cap;if(u<0||u>n||abs(v)>h+.15)continue;
      const f=v/(w/2);if(u>n-cap&&abs(f)<.3*(n-u)/cap+.1)o.push([i,j,'#ffffff']);else if(abs(u-shine+f*1.4)<.9)o.push([i,j,'#ffffff']);else o.push([i,j,f>.42?r[3]:f>-.12?r[2]:f>-.62?r[1]:r[0]])}return S.part(o,sep)};
  {
    const pics=[],make=n=>W0.canvas(-9,-17,28,12,S=>{
      const sh=(o,l)=>{const q=cyc(n+o,4);return q===3?-9:(q+.8)*l/3.4},b=BREATH[n];
      // the shell, broken open: x -2 to 20. The far edge stands up behind, the near one is lower
      const far=[9,-2,-5,-6,-7,-7,-6,-6,-6,-7,-7,-7,-6,-6,-6,-7,-7,-6,-5,-4,-2,-1,9],near=[9,-3,-5,-5,-4,-3,-1,0,1,1,0,1,2,2,2,1,0,1,-1,-3,-3,-2,9],o=[],q=[];
      for(let x=-2;x<=20;x++){const u=(x-9)/11.4;for(let y=far[x+2];y<=2;y++){const j=y-far[x+2];q.push([x,y,j===0?(x<7?ST[3]:ST[2]):j===1?ST[0]:cyc(x*3+y*5,7)<2?VI[1]:VI[0]])}
        const t=near[x+2],low=round(6-u*u*1.2);for(let y=t;y<=low;y++){const j=y-t,l=-u*.75-(y+1)/9*.55;let c;if(j===0)c='#f4e8ff';else if(j===1)c=VI[1];
          else{const a=floor((x+y*.5+20)/4.4),k=cyc(a*5+floor((y-x*.3+20)/3.6)*3,7);c=ST[max(0,min(3,(l>.42?3:l>.05?2:l>-.42?1:0)+(k<2?-1:k>5?1:0)))]}o.push([x,y,c])}}
      S.part(q,1);
      crystal(S,3.4,2,-128,12,5.4,CY,sh(2,12));crystal(S,16.4,2,-46,12,5.4,VI,sh(1,12));
      crystal(S,12.6,3,-72,17,7,CY,sh(3,17));crystal(S,6.8,3,-103,18,7.6,VI,sh(0,18));
      crystal(S,10,4,-86,10.6,5.2,[VI[1],VI[2],VI[3],'#ffffff'],sh(2,10));crystal(S,15,4,-62,8,4.2,CY,sh(1,8));
      S.part(o,1);
      // a molten seam through the stone
      S.part([[2,1,0],[2,2,1],[3,3,2],[4,4,2],[5,4,1],[6,5,2],[7,5,2],[8,5,1],[4,5,0],[13,4,1],[14,5,2],[15,4,2],[16,3,1],[17,3,0]].map(([x,y,k])=>[x,y,b[k]]));
      const T=[[3,-14],[24,-7],[-4,-7],[17,-12]][n],[X,Y]=T;S.part([[X,Y,'#ffffff'],[X-1,Y,'#ffffff'],[X+1,Y,'#ffffff'],[X,Y-1,'#ffffff'],[X,Y+1,'#ffffff'],[X-2,Y,CY[2]],[X+2,Y,CY[2]],[X,Y-2,CY[2]],[X,Y+2,CY[2]]]);
    });
    W0.hats.geodecrown={clip:3,...(pics[0]=make(0)),pose:P=>{const n=W0.phase(P);return pics[n]||(pics[n]=make(n))}};
  }

  // ================= the face: something hot under the skin. Cracks run from one eye down the cheek, and a spark jumps out =================
  {
    const pics=[],make=n=>W0.canvas(-10,-9,18,12,S=>{
      const b=BREATH[n];
      S.part([[1,0,HOT],[1,1,b[2]],[1,2,b[1]]]);
      S.part([[0,3,1],[0,4,2],[-1,5,1],[-1,3,2],[-2,2,1],[-3,2,0]].map(([x,y,k])=>[x,y,b[k]]));S.part([[1,3],[-1,4],[-2,3]].map(([x,y])=>[x,y,'#8a3420']));
      const e=[[-5,1],[-6,-1],[-7,-3],[-6,-5]][n];S.part([[e[0],e[1],n<2?MG[3]:MG[2]]]);
    });
    W0.faces.lavacracks={...(pics[0]=make(0)),pose:P=>{const n=W0.phase(P);return pics[n]||(pics[n]=make(n))}};
  }

  // ================= the back: wings of black rock. Every feather is a split stone with a molten edge, and the tips drip =================
  {
    const{along,lag,tick}=W0.backTools;
    // the wings glow quietly: they never flash, and only two drops fall (big moving effects round a student distract)
    const GLOW=[[MG[0],MG[1],MG[2]],[MG[0],MG[1],MG[2]],[MG[1],MG[1],MG[2]],[MG[0],MG[1],MG[2]]];
    W0.backs.magmawings=K0=>{const low=max(K0.P.near[1],K0.P.far[1])<0?99:36,K={...K0,part:(px,sep)=>K0.part(px.filter(q=>q[0]>-16&&q[1]>-14&&q[1]<=low),sep)},{bx,by}=K,l=lag(K.P),t=tick(K),T=cyc(t,4),flap=[0,1.5,3,1.5][T];
      const drops=[];
      // one feather: pale stone towards the light, molten on the other side and at the point
      const feather=(o,a,n,w,s,far,bend=0,top=0)=>{const k=lit(a),b=GLOW[(T+s)%4],R=far?[ST[0],ST[0],ST[1],ST[2]]:ST;
        K.part(along(o,a,n,w+abs(bend),(u,v0)=>{if(u<0||u>n)return null;const z=u/n,v=(v0-bend*z*z)*k,h=w/2*(z<.5?.64+z*.72:1-Math.pow((z-.5)/.5,1.5))+.25;if(abs(v)>h)return null;
          if(z>.9)return b[2];if(v<-h+1.05)return z>.3?(z>.62?b[2]:b[1]):MG[0];if(v>h-1)return z<.3?(far?ST[2]:EDGE):top?(far?ST[3]:EDGE):b[z>.62?2:1];if(v>h-2&&z>.3&&!top)return R[0];if(z>.3&&z<.8&&abs(v-zig(u,s)*.55)<.5)return s%2?R[0]:b[z>.55?1:0];return v>h*.3?R[3]:v>-h*.2?R[2]:R[1]}),1);
        const c=cos(a*rad),q=sin(a*rad);if(s%2===0)drops.push([o[0]+c*n-q*bend,o[1]+q*n+c*bend,s])};
      const bone=(p,w,far)=>{for(let i=1;i<p.length;i++)K.part(K.limb(p[i-1],p[i],w-i*.5,far?[ST[0],ST[0],ST[1],ST[2]]:[ST[0],ST[1],ST[2],EDGE]),1)};
      const wing=(sx,sy,wx,wy,dir,far,F1,F2)=>{const o=[sx+bx,sy+by],A=(l*2.4+flap)*dir,turn=(x,y)=>{const c=cos(-A*rad*.6),s=sin(-A*rad*.6);return[o[0]+x*c-y*s,o[1]+x*s+y*c]},w=turn(wx,wy),m=turn(wx*.42,wy*.72);
        // from the inside out below, then the long ones round the wrist
        [...F2].reverse().forEach(([q,a,n],i)=>{const p=q<.5?[o[0]+(m[0]-o[0])*q*2,o[1]+(m[1]-o[1])*q*2]:[m[0]+(w[0]-m[0])*(q*2-1),m[1]+(w[1]-m[1])*(q*2-1)];feather(p,a-A*.7,n,7.4,i+1,far,dir*1.4)});
        [...F1].reverse().forEach(([a,n],i)=>feather(w,a-A,n,7.8,i,far,dir*1.6,i===0));
        bone([o,m,w],far?4.2:5,far);
        // the wrist: a claw of stone, an ember in the joint
        K.part(along(w,far?-80-A:-104-A,6,4,(u,v)=>u<0||u>6||abs(v)>2*(1-u/6)+.2?null:v*dir>0?ST[3]:EDGE),1);const b=GLOW[T];K.part([[0,0,MG[3]],[1,0,b[2]],[0,1,b[2]],[-1,0,b[1]],[0,-1,b[1]]].map(([x,y,c])=>[round(w[0])+x,round(w[1])+y,c]))};
      wing(19-max(0,bx-1),22,11,-11,-1,1,[[30,11],[2,15],[-24,16],[-54,18]],[[.2,66,11],[.7,48,12]]);
      wing(11,23,-12,-11,1,0,[[150,12],[178,15],[-156,16],[-126,19]],[[.05,108,14],[.42,120,15],[.8,132,15]]);
      // drops: they swell at the tip, let go and fall
      drops.filter((d,i)=>i%3===1).slice(-2).forEach(([x,y],i)=>{const q=(T+i*2)%4,X=max(-14,round(x)),Y=round(y)+[1,2,5,9][q];if(Y<37)K.part(q<1?[[X,Y,MG[2]]]:[[X,Y-1,MG[1]],[X,Y,MG[2]]])})};
  }

  // ================= the weapon: a pickaxe as big as a door. One arm is iron, the other is a crystal that found the iron first =================
  {
    const{plot,beat,at,star,inside}=W0.armTools;
    // the slash: splinters of crystal, with sparks from the stone behind them
    HERO_ARMS.crystalpick={sweep:(k,t,x,y)=>{const z=cyc(floor(t*13)+floor(k*2.6),3);return k<.15?'#ffffff':k<.45?(z?CY[2]:CY[3]):k<.72?(z===1?VI[2]:CY[1]):cyc(x*3+y*5,4)===0?MG[3]:MG[1]},draw(K0){
      const reach=36-K0.hand[1],need=K=>19*K.uy+max(0,K.ux)*12.6,K=(()=>{let q=K0,i=0;while(need(q)>reach&&i++<40){const a=Math.atan2(q.uy,q.ux)-(q.ux<0?-3:3)*rad;q={...q,ux:cos(a),uy:sin(a)}}return q})(),n=beat(K,4),b=BREATH[n],long=K.ux>.1?max(10.6,min(15.6,(reach-19*K.uy)/K.ux-2)):15.6,slip=max(0,K.hand[0]+max(24*K.ux,19*K.ux-15*K.uy+3)-51); // near the ground the crystal turns away from us; the hands slide up the shaft when it would leave the picture
      const arc=d=>19-d*d*.026;
      plot((t0,d)=>{const a=abs(d),t=t0+slip;
        // the block that holds it all: brass, with an ember behind a grille
        if(t>15&&t<23&&a<=3.2-(t>21.8?.8:0)){if(hyp(t-19,d)<1.9)return[3,hyp(t-19,d+.4)<.9?HOT:b[2]];return[3,t<16||t>22?BR[d<0?3:1]:a>2.4?BR[d<0?3:0]:BR[d<0?2:1]]}
        // iron: a long beak, bright along its upper edge
        if(d<-2&&d>-13){const u=(-d-2)/11,h=3.4*(1-u*.94)+.2,q=t-arc(d);if(abs(q)<=h)return[2,q>h-1?IR[3]:q>h*.1?IR[2]:q>-h*.55?IR[1]:IR[0]]}
        // the shaft: old wood, wound with leather, an iron foot
        if(t>=-8.6&&t<15.4&&a<=1.5){if(t<-6.6)return[0,d<0?IR[3]:IR[1]];if(t>-3.4&&t<3.6)return[0,cyc(t+d*.7,2.4)<1?'#e8a05c':d<0?'#a85a2c':'#6e3420'];return[0,cyc(t*1+0,5.6)<.9?BR[d<0?3:1]:d<-.5?'#c08a5c':d<.6?'#8a5a3c':'#5c3828']}
        // crystal: three spears of it, the long one in front
        const spear=(t0,d0,g,len,w,r,sh)=>{const c=cos(g*rad),s=sin(g*rad),p=d-d0,q=t-t0,u=p*c+q*s,v=-p*s+q*c,cap=w*1.3,h=u<len-cap?w/2:w/2*(len-u)/cap;if(u<0||u>len||abs(v)>h+.1)return null;const f=v/(w/2);if(abs(u-sh-f)<.6)return'#ffffff';return f>.4?r[3]:f>-.15?r[2]:f>-.6?r[1]:r[0]};
        const z=[3,7,11,-9][n],c1=spear(19.2,1.6,-9,long,7.4,CY,z);if(c1)return[2,c1];const c2=spear(20.6,1.4,26,10.6,5,VI,z-3);if(c2)return[1,c2];const c3=spear(17,1.6,-36,9.4,4.6,VI,z-2);if(c3)return[1,c3];
      },4)(K);
      const S=[[14,17],[27,8],[10,10],[23,-9]];for(const i of[n,(n+2)%4]){const[x,y]=at(K,S[i][0]-slip,S[i][1]);if(y<36)K.part(inside(i===n?star(x,y,i<3?CY[2]:MG[2]):[[x,y,MG[3]]]))}
    }};
    if(!HERO_WEAPONS.includes('crystalpick'))HERO_WEAPONS.push('crystalpick');
  }
})();
