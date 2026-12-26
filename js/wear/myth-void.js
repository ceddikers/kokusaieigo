'use strict';
// Mythic set: the black hole. voidarmor, voidcrown, voideyes, blackhole, horizonblade (its pet, voidcat, is in js/pets/myth-void.js).
// True black, and windows that look out into space. One light: matter burning as it falls in, amber where it leaves us and ice blue where it comes.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,heat,sway,space}=M,W0=WARDROBE;
  const AM=['#2e0a10','#8a2410','#e4641a','#ffab3c','#ffe2a0','#ffffff'],IC=['#0a1440','#1c3c9c','#3f8cf0','#96d4ff','#e6f8ff','#ffffff'],BK=['#05040c','#12101f','#262338','#4a4666'],ED=['#8a2410','#e4641a','#ffab3c','#fff0c4'];

  // ================= the black hole itself. The disk of burning matter runs behind it and in front of it, and its light is bent up and over the top
  M.back('blackhole',{secs:5.4,make(snug){const G=M.glide(),z=snug?.6:1,ROCK=Array.from({length:9},(_,i)=>[hash(i,1),hash(i,2),hash(i,3)]);
    const how=T=>{if(T<0)return{r:1,d:1,hot:0,spin:1};if(T<1)return{r:1+.12*sin(T*30)*T,d:mix(1,.8,T),hot:T,spin:1+T*5};if(T<1.5){const k=ease(span(T,1,1.45));return{r:1-k,d:.8*(1-k),hot:1,spin:7}}if(T<2.7)return{r:0,d:0,hot:0,spin:1};const k=M.back_(span(T,2.7,3.5));return{r:k,d:k,hot:1-span(T,3.2,4.6),spin:1+3*(1-span(T,3.2,5))}};
    let turn=0,was=null;
    return{back(S){G.step(S);const h=how(S.T),dt=was==null||S.t<was||S.t-was>.3?0:S.t-was;was=S.t;turn+=dt*h.spin;const ph=S.posed?S.t:turn+3;
      const cx=G.to('x',(snug?5:3)+S.bx*.6-S.lag*.5,7),cy=G.to('y',(snug?4:-3)+S.by*.3,7)+sway(S.t,5,1.1*z),R=(snug?13:16.5)*z*h.r,tilt=(-17+sway(S.t,9,2.4))*rad,c=cos(tilt),s=sin(tilt),far=(snug?22:53)*h.d,near=(snug?15:19)*z*h.d,FL=.25;this.c=[cx,cy,R,tilt,far];
      if(!snug&&h.d>.05)S.lamp(cx,cy,46*h.d,'#e4641a',.42+.3*h.hot);
      if(!snug&&h.d>.6){const L=(30+4*sin(S.t*2.1))*h.d;for(const q of[-1,1])S.air(S.scan(cx-20-L*.5,cy-R-L,cx+20+L*.5,cy+R+L,(x,y)=>{const dx=x-cx,dy=y-cy,u=dx*c+dy*s,v=(-dx*s+dy*c)*q;if(v<R*.9||v>R+L)return null;const k=(v-R*.9)/L,w=(.7+k*3.2)*(1-k*.55),n=noise(u*.5+9,v*.16-S.t*7*1);return abs(u)>w||k>.35&&n<(k-.35)*1.2?null:[abs(u)<w*.4&&k<.6?'#ffffff':IC[k<.4?4:k<.75?3:2],.8*(1-k)]}),{under:1})}
      if(R>.8){
        // the light bent round the hole: a thin fierce ring, then a glow that thins out, strongest above
        S.part(S.scan(cx-R*2,cy-R*2,cx+R*2,cy+R*2,(x,y)=>{const dx=x-cx,dy=y-cy,d=hyp(dx,dy)/R,u=(dx*c+dy*s)/R,v=(-dx*s+dy*c)/R;if(d<1||d>1.75)return null;const q=(d-1)/.75,up=.5-.5*v/d,a=atan2(v,u),st=noise(a*3.2+ph*1.5,d*7);let k=(1-q)*(.5+.55*up)+(st-.5)*.5*(1-q*.5);if(d<1.1)k=1.1;else if(d<1.2)k*=.45;if(k<.17+.1*((x+y)&1))return null;const r=u<-.15?IC:AM;return[heat(r,clamp(k+.1*h.hot),x,y),k*.9]}),{sep:0,bare:1});
        S.part(S.scan(cx-R,cy-R,cx+R,cy+R,(x,y)=>hyp(x-cx,y-cy)<=R?['#04020a',0]:null),{sep:0})}
      // the disk: its streaks run faster the nearer they are. Front half only over the hole; behind it the far half
      if(far>4)S.part(S.scan(cx-far-2,cy-far*.55-2,cx+far+2,cy+far*.55+2,(x,y)=>{const dx=x-cx,dy=y-cy,u=dx*c+dy*s,v=(-dx*s+dy*c)/FL,d=hyp(u,v);if(d<near||d>far)return null;if(v<0&&hyp(dx,dy)<R+.6)return null;const q=(d-near)/(far-near),a=atan2(v,u),st=noise(a*2.4+ph*(5.2-3.6*q)+20,d*.42/z)*.65+noise(a*5+ph*(8-6*q)+40,d*.9/z)*.35;
        let k=(1-q*.95)*.72+(st-.5)*1.15+(q<.08?.4:0);if(u<0)k+=.1;if(k<.2+.3*q*((x+y)&1))return null;const r=u<-near*.35*(1+st)?IC:AM;return[heat(r,clamp(k*1.05+.2*h.hot),x,y),clamp(k)]}),{sep:0,bare:1});
      // what falls in: broken stone with one burning edge, and lights, all on the same slow spiral
      ROCK.forEach(([a,b,e],i)=>{const q=cyc(S.t*.055*(1+b)+a,1),r=mix(far*1.12,near*.8,pow(q,1.5)),w=i*2.4+q*q*9+ph*.25,u=cos(w)*r,v=sin(w)*r*.42,x=cx+u*c-v*s,y=cy+u*s+v*c,n=(i<5?2.6*(1-q*.8)+e:.6)*z;if(h.d<.5||v<0&&hyp(x-cx,y-cy)<R)return;
        if(i<5)M.ball(S,x,y,n,n*.8,BK,(X,Y,l,U,V)=>{const f=U*cos(atan2(cy-y,cx-x))+V*sin(atan2(cy-y,cx-x));return hash(floor(X-x)+i*9,floor(Y-y))<.12&&abs(U)>.6?0:f>.55?[u<0?IC[3]:AM[3],.7]:null},{sep:0});else M.dots(S,[[x,y,'#ffffff',1],[x+cos(w)*1.4,y+sin(w)*.7,u<0?IC[3]:AM[3],.8]])});
      if(S.T>=0&&!snug){const T=S.T; // everything is pulled in, a dot, and then a star is born
        if(T<1.5)M.dots(S,Array.from({length:46},(_,i)=>{const q=cyc(hash(i,5)+T*(1+hash(i,6)),1),a=i*2.4+q*2,r=(1-q)*62;return[[cx+cos(a)*r,cy+sin(a)*r,q>.6?'#ffffff':i%2?AM[3]:IC[3],.9],[cx+cos(a-.06)*(r+2),cy+sin(a-.06)*(r+2),i%2?AM[2]:IC[2],.6]]}).flat(),{under:1});
        if(T>1.4&&T<1.75){S.flash=max(S.flash,.85*(1-span(T,1.52,1.75))*(T>1.5?1:0));M.glint(S,cx,cy,'#ffffff',2)}
        if(T>1.5&&T<3.2){const k=span(T,1.5,2.7);S.lamp(cx,cy,60,'#ffab3c',(1-k)*1.3);M.shock(S,cx,cy,out(k)*66,9,k,AM);M.shock(S,cx,cy,out(span(T,1.62,2.9))*50,6,span(T,1.62,2.9),IC,.36);M.rays(S,cx,cy,12,2+k*30,(1-k)*(30+20*k)+k*32,.3+T*.3,AM[3],{under:1})}}},
      front(S){if(snug)return;const[cx,cy,R,tilt,far]=this.c;M.motes(S,9,2.2,(i,q)=>{const a=i*2.4+q*3,r=mix(30,R+2,q);if(q>.93)return null;const x=cx+cos(a)*r*1.15,y=cy+sin(a)*r*.6;return[x,y,q>.5?'#ffffff':i%2?AM[3]:IC[3],.9]},{under:1});
        const T=S.T;if(T>1.55&&T<4.6){const k=span(T,1.55,4.6);M.dots(S,Array.from({length:40},(_,i)=>{const a=hash(i,8)*2*PI,r=out(k)*(20+50*hash(i,9));return k>.55+hash(i,3)*.45?null:[cx+cos(a)*r,cy+sin(a)*r+k*k*20,i%3?AM[4]:IC[4],1]}).filter(Boolean),{under:1})}}}}});

  // ================= the blade: a tear in the sky, held open by black steel. The guard is a black hole of its own
  const WD=M.width([[8,3.4],[12,7.4],[15.5,5.6],[30,6.8],[35,8.8],[50,0]]);
  M.weapon('horizonblade',{secs:3,small:.56,z:1.24,sweep:(k,t,x,y)=>k<.14?'#ffffff':k<.3?AM[4]:k<.42?AM[2]:space(x,y,t)[0],make(z,snug){return{draw(S,H){const T=S.T,F=M.hold(S,H,z,49),px=F.px;this.F=F;
    // special: it shuts to a line of light, then tears wide open
    const open=T<0?1:T<.45?1-ease(T/.45):T<.8?0:T<2.2?M.back_(span(T,.8,1.05))*(1+.55*(1-span(T,1.2,2.2))):1,long=T<0?1:T<.45?1+.18*ease(T/.45):T<.8?1.18:mix(1.18,1,span(T,.8,1.3)),n=S.posed?0:S.t,beat=.5+.5*sin(n*3);
    F.draw(6,60,12,(t0,d,x,y)=>{const t=t0/long,a=abs(d);let w=WD(t);if(!w)return null;const notch=d>0&&(cyc(t,9.2)<1.5&&t<33)?1.5:0;w=(w-notch)*open+(open<.3?.7*px*(1-open):0);if(a>w)return null;const e=(w-a)/px;
      if(open<.25)return['#ffffff',1];if(e<1)return d<0?['#ffffff',1]:[AM[3],1];if(e<2)return[d<0?AM[4]:AM[2],.9];
      if(a>w-2.1&&t<34&&t>10&&e<4.2)return[d<0?BK[3]:BK[1],0];const q=noise(t*.5-n*4,d*.6);if(e<3&&q>.55)return[AM[2],.7];const c=space(x,y,n);return c},{});
    // two horns of black steel hold it open at the root
    if(open>.3)for(const s of[-1,1])F.draw(5,19,11,(t,d)=>{const v=d*s,m=3.4+pow((t-5)/13,1.6)*5.6*min(1.2,open),w=2.5*(1-(t-5)/14);return abs(v-m)>w?null:v-m<-w+px*1.1?[AM[2],.7]:s<0?BK[3]:BK[2]});
    // the grip
    F.draw(-11,4,2.2,(t,d)=>{if(t<-8.6)return hyp(t+9.4,d)>2.1?null:hyp(t+9.4,d)<.9?['#ffffff',1]:[AM[3],.6];return abs(d)>1.35?null:cyc(t+d*.7,3.4)<1.1?AM[d<0?3:2]:BK[d<0?2:1]});
    // the hole in the guard, its disk of fire turning across the blade
    const[cx,cy]=F.at(5.2),R=3.3*z*(T>=0&&T<.8?1+.5*ease(T/.45):1),ph=n*3,ring=back=>{const u0=-F.uy,v0=F.ux;S.part(S.scan(cx-11*z,cy-11*z,cx+11*z,cy+11*z,(x,y)=>{const dx=x-cx,dy=y-cy,u=dx*u0+dy*v0,v=(dx*F.ux+dy*F.uy)/.3,d=hyp(u,v)/z;if(d<4||d>7.6||(back?v<0:v>=0)===false)return null;const k=1-(d-4)/3.6,st=noise(atan2(v,u)*2.6+ph,d*.8);if(k+st*.7<.62)return null;return[heat(u<0?IC:AM,clamp(k*.5+st*.42),x,y),.9]}),{sep:0,bare:1})};
    ring(true);S.part(S.scan(cx-R-1,cy-R-1,cx+R+1,cy+R+1,(x,y)=>{const d=hyp(x-cx,y-cy);return d>R+.6?null:d>R-.5?['#ffffff',1]:['#04020a',0]}));ring(false)},
    front(S){if(snug)return;const F=this.F,T=S.T; // sparks run from the tip back into the guard
      M.motes(S,10,1.1,(i,q)=>{const t=mix(50,7,q*q),d=(hash(i,3)-.5)*18*(1-q)+(i%2?1:-1)*3*(1-q),[x,y]=F.at(t,d);return[[x,y,q>.6?'#ffffff':i%3?AM[3]:IC[3],1]]},{under:1});
      if(T>=.8&&T<1.8){const[x,y]=F.at(30),k=span(T,.8,1.5);S.lamp(x,y,40,AM[3],1-k);M.shock(S,x,y,out(k)*34,6,k,AM);S.flash=max(S.flash,.45*(1-span(T,.8,.95)))}
      if(T>=0&&T<.85){const[x,y]=F.at(54);M.glint(S,x,y,AM[4],2)}}}}});

  // ================= the armour of the abyss: black plate with burning seams, a mantle that is a window, and stones that circle its wearer
  {const{sew,BOX,at,guard,cuff,legs,soles,flare,clamp:cl}=W0.sewing;
    const top=sew(BOX,(x,y,s)=>y===0?ED[2]:x===6&&y<8?ED[[3,2,3,1,2,1,2,1][y]]:y===7?ED[cl(s,1,2)]:(x+y*2)%7===0&&s<3?ED[0]:x>2&&x<5&&y>1&&y<5?['#1a0f44','#33206e','#5a3aa8','#a9c4ff'][s]:BK[s]);
    const PLATE=['.......y....','..y...yKy...','.yKy.yKKKy..','.yKKyKHHKy..','yKHKKHWHKKy.','yKHHHHHHKKKy','.yKKKKKKKky.','..yaAaAaAy..','...kkkkkk...'],PC={y:ED[2],K:BK[1],k:BK[0],H:BK[2],W:BK[3],a:ED[1],A:ED[3]};
    M.suit('voidarmor',{secs:3.4,small:.7,C:{k:BK,d:['#07060f','#161327','#2a2640','#454063']},top,wear:{topC:'k',legs:'d',upper:'k',shoe:'k'},
      collar(K,ph){const{P,bx,by}=K;for(const[hip,foot,near]of legs(K)){const m=[(hip[0]+foot[0])/2,(hip[1]+foot[1])/2+1];K.part(K.limb(m,[foot[0],foot[1]+1],4.8,near?BK:[BK[0],BK[0],BK[1],BK[2]]),1);K.part([[-1,0,ED[1]],[0,-1,ED[3]],[1,0,ED[2]],[0,0,'#ffffff'],[0,1,ED[1]]].map(([i,j,c])=>[round(m[0])+i,round(m[1])+j,c]))}
        soles(K,i=>i>5?ED[3]:ED[1],i=>i>4?ED[2]:ED[0]);
        // the skirt plates, the belt with a small star in it, the high collar
        at(K,['yyyyyWyyyyy','KHKyKHKyKHK','KHKyKHKyKHK','kHky.KyyKHk','.yy...y.yy.'],{y:ED[1],W:'#ffffff',K:BK[1],H:BK[2],k:BK[0]},11,27,1);
        at(K,['y.......y','yKy...yKy','yKKKKKKKy','.yyyyyyy.'],{y:ED[2],K:BK[1]},11,17,1);
        at(K,PLATE,{...PC,a:ED[ph%2?2:1],A:ED[ph%2?3:2]},1,14,1);at(K,['..y...','.yKy..','yKHKy.','KHWHKy','kKKKKy','.yAyA.'],PC,19,17,1)},
      sleeve(K,e,h,ph){guard(K,e,h,5.6,BK,.05);cuff(K,e,h,5.4,[ED[0],ED[1],ED[2],ED[3]],3.6);cuff(K,e,h,4.6,[ED[2],ED[3],'#ffffff','#ffffff'],1.6)},
      make(z,snug){const G=M.glide(),STONES=[[-15,-9,5.2,0],[-20,5,6.4,2],[-13,18,4.4,4],[33,-4,4.8,1],[37,11,5.6,3]];
        const stones=(S,front)=>STONES.forEach(([x0,y0,r,i])=>{const T=S.T,a=S.t*.5+i*1.26,o=T>=0?ease(span(T,0,.5))*(1-ease(span(T,2.4,3.2))):0,run=T>=0?T*5:0,rx=mix(0,25,o),x=mix(14+(x0-14)*z,14+cos(i*1.256+run)*rx*1.25,o)+S.bx*.5,y=mix(y0*(snug?.8:1),10+sin(i*1.256+run)*rx*.42,o)+sin(a*2)*1.6*z+S.by*.3,near=o>.3?sin(i*1.256+run)>0:0;if(!!near!==front)return;const h=r*z;
            // a long shard of black glass with one burning face
            S.poly([[-h*.45,-h*.3],[0,-h*1.35],[h*.5,-h*.2],[h*.28,h*.9],[-h*.2,h*1.2]].map(([u,v])=>{const q=sin(a)*.25;return[x+u*cos(q)-v*sin(q),y+u*sin(q)+v*cos(q)]}),(X,Y)=>X-x>h*.22-abs(Y-y)*.1?[ED[2],.8]:X-x<-h*.18?BK[3]:hash(X,Y)>.9?['#ffffff',.7]:BK[1])});
        return{back(S){G.step(S);if(!snug)M.ground(S,27,(d,a,e,X,Y)=>{if(d<.74)return d>.66?['#ffffff',.8]:space(X,Y,S.t*.6);const q=(d-.74)/.26,n=noise(cos(a*2*PI)*3+S.t*.9,sin(a*2*PI)*3-S.t*.7+d*3),k=(1-q)*.75+(n-.5)*1.1;return k<.22+.12*((X+Y)&1)?null:[heat(a>.25&&a<.75?IC:AM,clamp(k),X,Y),k*.8]});const t=S.t,T=S.T,wide=T>=0?1+.5*ease(span(T,.2,.7))*(1-ease(span(T,2.2,3.2))):1,x=S.bx,y=S.by;if(!snug)S.lamp(8+x,22+y,30,'#5a3aa8',.3);
          stones(S,false);
          M.cloth(S,[8+x,19+y],[18+x,19+y],snug?18:20,[snug?13:25*wide,snug?4:7*wide],(u,v,s,X,Y)=>{const e=min(u,1-u)*(snug?18:30),q=noise(X*.35,Y*.3-t*2.4),end=.8+.24*noise(u*9+3,t*.7);
              if(v>end){return v>end+.16||hash(floor(X/2)+floor(t*3),floor(Y/2))>.5?null:[ED[2],.9]}if(v>end-.07)return[q>.5?ED[3]:ED[2],1];if(e<1.1)return[ED[v<.3?2:3],.8];if(v<.1)return BK[s];if(e<2.2)return BK[1];const c=space(X,Y,t*.6);return s===0&&c[0]!=='#ffffff'?['#05030d',0]:c},{z:snug?.6:1,seed:2});
          // squares of it come loose and rise
          if(!snug)M.motes(S,14,2.6,(i,q)=>{const X=-20+44*hash(i,4)-S.lag*3,Y=38-q*30-hash(i,6)*4,n=q<.5?1:0,c=[q<.4?ED[3]:ED[2],.8];return n?[[X,Y,...c],[X+1,Y,...c],[X,Y+1,...c],[X+1,Y+1,...c]]:[[X,Y,...c]]},{under:1})},
          front(S){stones(S,true);if(!snug&&S.T>=0){const T=S.T,k=span(T,.45,1.3);if(k>0&&k<1)M.shock(S,14+S.bx,36,out(k)*48,8,k,AM,.3,{under:1})}}}}})}

  // ================= the crown: seven splinters of a dead star that still hold their places in the air, and the star's last light in the middle
  {const pics=[],make=n=>W0.canvas(-7,-15,26,8,S=>{const b=[0,1,1,0][n],l=[1,0,0,1][n];
      const shard=(x,y,h,w,c=0)=>{const o=[];for(let j=0;j<h;j++){const k=j/(h-1),q=w*(k<.68?.25+k*1.1:1-(k-.68)*2.6);for(let i=-3;i<=3;i++)if(abs(i)<=q)o.push([x+i+round(c*(1-k)*2.4),y+j,i>=q-1?(k<.3?'#ffffff':ED[2]):i<=-q+.9?BK[3]:BK[1]])}S.part(o,1)};
      // the band of light it hangs over
      S.part(Array.from({length:15},(_,i)=>{const x=i+2,y=round(1.6*sin((i+.5)*PI/15));return[[x,y,(i+n*4)%8<2?'#ffffff':ED[i<3||i>11?1:2]]]}).flat(),1);
      shard(-3,-7+l,9,1.7,-2);shard(3,-10+b,10,1.9,-1);shard(17,-10+l,10,1.9,1);shard(22,-6+b,8,1.5,2);
      shard(10,-13+b,13,2.8);S.part([[10,-5+b,'#ffffff'],[9,-5+b,ED[3]],[11,-5+b,ED[3]],[10,-6+b,ED[3]],[10,-4+b,ED[3]],...(n%2?[[8,-5+b,ED[2]],[12,-5+b,ED[2]]]:[])]);
      S.part([[-5,-9,ED[3]],[23,-13,IC[3]],[6,-14,IC[3]],[14,-3,ED[3]]].filter((_,i)=>(i+n)%2))});
    W0.hats.voidcrown={float:1,...(pics[0]=make(0)),pose:P=>{const n=W0.phase(P);return pics[n]||(pics[n]=make(n))}}}

  // ================= the eyes: two eclipses, and what they have seen runs down in thin lines of light
  {const pics=[],make=n=>W0.canvas(-8,-9,16,12,S=>{
      for(const x of[1,4])S.part([[x,-1,ED[2]],[x-1,0,ED[1]],[x,0,'#0a0616'],[x-1,1,ED[2]],[x,1,'#0a0616'],[x+1,1,'#ffffff'],[x,2,ED[2]],[x+1,0,ED[3]]]);
      const d=[[0,3,2],[0,4,1],[1,5,1],[5,3,2],[5,4,1]];S.part(d.map(([x,y,c],i)=>[x,y,(i+n)%4===0?'#ffffff':ED[c]]))});
    W0.faces.voideyes={hide:1,...(pics[0]=make(0)),pose:P=>{const n=W0.phase(P);return pics[n]||(pics[n]=make(n))}}}
})();
