'use strict';
// Mythic set: the machine god. mechaarmor, mechahelm, mechavisor, mechawings, railblade (its pet, mechawolf, is in js/pets/myth-mecha.js).
// White armour plate over graphite, a little signal orange, and one light: lime plasma.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,heat,sway}=M,W0=WARDROBE;
  const WH=['#5a6478','#9aa6bc','#dfe6f0','#ffffff'],GR=['#14171f','#262b38','#414959','#6a7488'],LI=['#163c0e','#3f9c14','#8cf02c','#d8ff86','#ffffff'],OR=['#8a2c10','#e8581c','#ffa04a'],PF=['#3f9c14','#8cf02c','#d8ff86','#ffffff'];
  // something drawn along a line: o where it starts, a its direction in degrees; f(t along, d across, x, y)
  const along=(S,o,a,z,t0,t1,w,f,opt)=>{const u=cos(a*rad),v=sin(a*rad),c=[[t0,-w],[t0,w],[t1,-w],[t1,w]].map(([t,d])=>[o[0]+(t*u-d*v)*z,o[1]+(t*v+d*u)*z]),X=c.map(q=>q[0]),Y=c.map(q=>q[1]);S.part(S.scan(min(...X)-1,min(...Y)-1,max(...X)+1,max(...Y)+1,(x,y)=>{const dx=(x-o[0])/z,dy=(y-o[1])/z,t=dx*u+dy*v,d=-dx*v+dy*u;return t<t0||t>t1||abs(d)>w?null:f(t,d,x,y)}),opt)};
  const go=(o,a,z,t,d=0)=>[o[0]+(t*cos(a*rad)-d*sin(a*rad))*z,o[1]+(t*sin(a*rad)+d*cos(a*rad))*z];
  M.shape(LI,a=>.866/cos(cyc(a+PI/6,PI/3)-PI/6));

  // ================= six wings of armour plate, each with a drive at its end; and four free blades that fly beside them =================
  const PW=M.width([[0,1.6],[4,2.6],[7,5],[12,5.8],[27,6.6],[33,4.4],[37,2.6],[38,0]]);
  M.back('mechawings',{secs:4.8,make(snug){const G=M.glide();return{back(S){G.step(S);const t=S.t,T=S.T,z=snug?.54:1,x=S.bx,y=S.by,lag=G.to('l',S.lag,9);
      // special: the plates close, lock, and open wide, and wings of light stand out of them
      const shut=T<0?0:ease(span(T,0,.4))*(1-M.back_(span(T,.95,1.25))),light=T<0?.36+.04*sin(t*2.4):max(.36*(1-span(T,0,.3)),M.back_(span(T,1,1.35))*(1-.64*ease(span(T,3.6,4.5)))),hum=.75+.25*sin(t*22),O=[11+x,20+y];this.light=light;
      if(!snug)S.lamp(12+x,14+y,56,LI[2],.2+.7*light);
      const P=[[-47,1.18,1],[-14,1.04,1],[20,.8,1],[-133,1.3,0],[-166,1.14,0],[160,.88,0]];
      const angle=(i)=>{const[a,,r]=P[i];return mix(a+(r?-1:1)*(-6*light)+sway(t,3.6,2.4,i*.6)+(r?-1:1)*lag*1.6,r?-78+i*7:-102-(i-3)*7,shut)};
      if(light>.02&&!snug)for(let i=0;i<6;i++){const a=angle(i),s=P[i][1],R=P[i][2];for(let j=0;j<3;j++){const o=go(O,a,z*s,14+j*8.5),b=a+(R?-1:1)*(34-j*13),L=(46-j*5)*light*s;along(S,o,b,1,0,L,5,(q,d,X,Y)=>{const k=q/L,w=3.4*(k<.2?.4+k*3:1-(k-.2)/.8);if(abs(d)>w)return null;const n=noise(q*.3-t*14,j*3+i);if(k>.55&&n<(k-.55)*1.7)return null;const e=1-abs(d)/w;return[LI[clamp(round(1.2+e*2.6*(1-k*.45)+(n-.5)),0,4)],.95]},{sep:0,bare:1,under:1})}}
      for(const i of[2,1,0,5,4,3]){const a=angle(i),[,s,R]=P[i],Z=z*s,up=R?-1:1,rec=T>0?1.6*shut:0; // up: which side of the plate faces the sky
        // the flame of the drive
        const f=(snug?.4:1)*(light>.1?1.5:.75+.2*sin(t*17+i*2))*(1-shut);if(f>.1)along(S,go(O,a,Z,36-rec),a,Z,0,13*f,3,(q,d)=>{const k=q/(13*f),w=2.6*(1-k);return abs(d)>w?null:[k<.25&&abs(d)<1?'#ffffff':k<.5?LI[3]:LI[2],.95]},{sep:0,bare:1});
        along(S,O,a,Z,0,38,7,(q,d)=>{const w=PW(q),e=d*up;if(abs(d)>w)return null;if(q<7)return GR[e<-.4?3:e<1?2:1];const edge=(w-abs(d))*Z;
          if(q>33)return edge<1?GR[3]:q>35.4?[LI[3],.9]:GR[1];if(e>w*.34)return cyc(q,6)<1.2?GR[0]:GR[e>w*.75?1:2];
          if(abs(e-w*.1)<.75&&q>10)return cyc(q*.16-t*1.6,1)<.35?['#ffffff',1]:[LI[2],.9]; // light runs outwards in the slot
          if(edge<1.05&&e<0)return WH[3];if(abs(q-14-(e+4)*.5)<.6||abs(q-25+(e+4)*.4)<.6)return WH[0];if(q>16&&q<19&&e<-w*.45&&e>-w*.8)return OR[1];return WH[e<-w*.5?3:e<-w*.12?2:1]})}
      // the pack they hang from, with its core
      const pk=(u,v,w,h,f)=>S.part(S.scan(O[0]+(u-w)*z,O[1]+(v-h)*z,O[0]+(u+w)*z,O[1]+(v+h)*z,f));pk(0,-2,6,6,(X,Y)=>{const u=(X-O[0])/z,v=(Y-O[1])/z+2;return abs(u)+abs(v)>8.4?null:hyp(u,v)<2.4?[hyp(u,v)<1.2?'#ffffff':LI[2],hum]:WH[tone(-u*.08-v*.12)]})},
    front(S){if(snug)return;const t=S.t,T=S.T,x=S.bx,y=S.by,o=T<0?0:ease(span(T,1.3,1.8))*(1-ease(span(T,3.4,4.1)));
      // the free blades: beside the wings, and in the special a wheel of six points that fires
      for(let i=0;i<6;i++){const ra=-167+i*30.8,rest=[13+cos(ra*rad)*47,2+sin(ra*rad)*44],a=i*60+t*90*(o>.5?1:1),cx=14+x*.6,cy=4,w=[cx+cos(a*rad)*34,cy+sin(a*rad)*34],X=mix(rest[0]+x*.4-S.lag*.6,w[0],o),Y=mix(rest[1]+sway(t,2.6,2.2,i),w[1],o),b=mix(ra+sway(t,2.6,4,i),a,o);
        along(S,[X,Y],b,1.15,-6,8,3,(q,d)=>{const h=q<0?2.2:2.2*(1-q/8);return abs(d)>h+.2?null:q<-4?[LI[3],.9]:abs(d)<.6?[LI[2],.8]:d<0?WH[3]:q<2?WH[1]:GR[2]});
        if(o>.9){const f=cyc(T*5+i/6,1);if(f<.35){const n=go([X,Y],b,1,9),e=go([X,Y],b,1,60);M.dots(S,M.ln(n,e,'#ffffff').flatMap(([u,v,c])=>[[u,v,c,1],[u+1,v,LI[2],.9],[u,v+1,LI[2],.9]]))}else if(f<.5)M.glint(S,...go([X,Y],b,1,9),LI[3],1)}}
      if(T>1&&T<2.1){const k=span(T,1,1.9);M.shock(S,12+x,16+y,out(k)*76,8,k,LI,.75);S.flash=max(S.flash,.55*(1-span(T,1.02,1.22)))}
      M.motes(S,8,1.4,(i,q)=>{const l=i%2;return[(l?-34:52)+(hash(i,3)-.5)*26+x,16+hash(i,5)*14-8+q*10,q<.4?'#ffffff':LI[2],1-q]},{under:1})}}}});

  // ================= the blade that is a cannon =================
  M.weapon('railblade',{secs:3.8,small:.58,z:1.06,sweep:(k,t)=>k<.18?'#ffffff':k<.36?LI[3]:k<.6?LI[2]:floor(t*18)%2?LI[1]:null,make(z,snug){return{draw(S,H){const t=S.posed?.4:S.t,T=S.T,px=1/z;
      // special: it opens, draws breath, and fires
      const open=T<0?0:M.back_(span(T,.15,.5))*(1-ease(span(T,3,3.5))),load=T<0?0:span(T,.4,1.3)*(1-span(T,2.35,2.7)),fire=T<0?0:span(T,1.35,1.45)*(1-ease(span(T,2.2,2.6))),kick=fire>0?2.4*fire+sin(T*70)*.6*fire:0;
      const Hk={...H,hand:[H.hand[0]-H.ux*kick,H.hand[1]-H.uy*kick]},F=M.hold(S,Hk,z,50);this.F=F;this.fire=fire;this.load=load;const g=1.1+open*4.6;
      if(fire>0&&!snug){const n=130;F.draw(40,40+n,13,(q,d)=>{const w=(7.5+sin(T*50+q*.4)*1.2)*fire*min(1,(q-38)/8);const e=abs(d)/w;if(e>1)return null;const s=noise(q*.16-T*26,d*.5);return[e<.45?'#ffffff':e<.72?LI[3]:s>.4?LI[2]:LI[1],1]},{sep:0,bare:1});for(let i=0;i<3;i++){const q=cyc(T*3+i/3,1),[a,b]=F.at(48+q*46);S.lamp(a,b,24,LI[2],.6*fire)}}
      // what burns between the rails
      F.draw(6,47,g+.6,(q,d)=>{if(abs(d)>g)return null;const n=noise(q*.3-t*(8+load*20),d*.8);return[n>.62-load*.3?'#ffffff':cyc(q*.05-t*1.3,1)<.25||n>.4?LI[3]:LI[2],1]},{sep:0});
      // the upper rail: white plate, a rib of vents, a sight; the lower one: graphite with the cutting edge
      F.draw(2,52,15,(q,d)=>{const e=-d-g;if(e<0)return null;const w=q<8?3.6+(q-2)*.35:q<40?6.4:6.4*(1-(q-40)/13)+.5;if(e>w)return null;const o=(w-e)/px;if(o<1.1)return WH[3];if(e<1)return GR[1];if(q>11&&q<25&&e>1.8&&e<3.6)return cyc(q,2.8)<1.3?(load>.2?[LI[3],load]:GR[0]):WH[1];if(abs(q-28.5-(e-3)*.6)<.6||abs(q-9)<.5)return WH[0];if(q>31&&q<35&&e>2&&e<4)return OR[1];return WH[e>w*.62?3:e>w*.3?2:1]});
      F.draw(14,30,16,(q,d)=>{const e=-d-g-6.2;return e<0||e>2.2?null:q>27?[LI[2],1]:q<16||cyc(q,5)<1?GR[1]:GR[3]});
      F.draw(2,58,15,(q,d)=>{const e=d-g;if(e<0)return null;const w=q<7?2.4+q*.4:q<44?5.8+(q-7)*.05:7.6*(1-(q-44)/12);if(e>w)return null;const o=(w-e)/px;if(o<1)return q>9?['#ffffff',.6]:GR[1];if(o<2.1&&q>9)return[LI[3],.8];if(o<3.2&&q>9)return WH[1];if(cyc(q-e*.7,9)<.9)return GR[0];if(q>12&&q<20&&e<1.6)return GR[3];return GR[e<w*.45?2:1]});
      // the drum turns while it charges; the grip
      {const[a,b]=F.at(4,-g*.3),R=(5.4+open*.6)*z,u=t*60+(T>=0?900*ease(span(T,.3,2)):0);S.part(S.scan(a-R-1,b-R-1,a+R+1,b+R+1,(x,y)=>{const dx=x-a,dy=y-b,d=hyp(dx,dy);if(d>R)return null;const w=cyc(atan2(dy,dx)/rad-u,60);return d>R-1.1?WH[tone((-dx*.5-dy*.8)/R)]:d>R*.42&&w<30?[LI[load>.1?3:2],.9]:d<R*.25?OR[1]:GR[tone((-dx*.5-dy*.8)/R)]}))}
      F.draw(-11,2,2,(q,d)=>abs(d)>1.5?null:q<-9?[LI[2],.8]:cyc(q,2.6)<.9?GR[0]:GR[d<0?3:2])},
    front(S){if(snug)return;const F=this.F,T=S.T,[mx,my]=F.at(54);if(this.load>.05&&T<1.45){const L=this.load;S.lamp(mx,my,30,LI[2],L);M.dots(S,Array.from({length:22},(_,i)=>{const q=cyc(T*2.6+hash(i,2),1),a=i*2.4,r=(1-q)*(26+8*hash(i,3));return[mx+cos(a)*r,my+sin(a)*r,q>.6?'#ffffff':LI[2],1]}),{under:1});M.ball(S,mx,my,1+6*L,1+6*L,LI,(x,y)=>hyp(x-mx,y-my)<4*L?['#ffffff',1]:[LI[3],1],{sep:0,bare:1})}
      if(this.fire>0){const k=cyc(T*4,1);M.shock(S,mx,my,6+k*16,4,k,LI);S.flash=max(S.flash,.4*(1-span(T,1.38,1.55)));M.rays(S,mx,my,10,4,16+4*sin(T*60),T*3,LI[3])}
      if(T>2.4){const[a,b]=F.at(16,-10);M.dots(S,Array.from({length:26},(_,i)=>{const q=span(T,2.4+hash(i,1)*.5,3.2+hash(i,1)*.5);return q<=0||q>=1?null:[a+(hash(i,4)-.5)*20+q*3,b-q*20,q<.5?'#ffffff':WH[1],0]}).filter(Boolean),{under:1})}
      M.motes(S,5,1,(i,q)=>{const[a,b]=F.at(10+hash(i,2)*38,(hash(i,3)-.5)*12);return[a,b-q*8,q<.5?'#ffffff':LI[2],1-q]},{under:1})}}}});

  // ================= the armour: plates, a reactor in the chest, shoulder shields, and a scarf of plasma =================
  {const{sew,BOX,at,cuff,guard,legs,soles,clamp:cl}=W0.sewing;
    const top=sew(BOX,(x,y,s)=>y===0?GR[cl(s,1,3)]:x===5&&y>5||y===7?GR[cl(s-1,0,2)]:y<5&&(x===2||x===8)?GR[1]:y===8?OR[1]:y>5?GR[s]:WH[s]);
    // a shoulder shield, drawn live: z its size, s -1 the near one
    const shield=(S,x,y,z,up,t,s)=>{const p=l=>l.map(([u,v])=>[x+s*u*z,y+v*z-up]);
      S.poly(p([[-7,2],[-3,-7],[5,-6],[7,2],[4,9],[-4,8]]),(X,Y)=>{const u=(X-x)*s/z,v=(Y-y+up)/z;return v<-4.8?WH[3]:abs(v-3.2-u*.12)<.65?GR[0]:v>3.2?GR[u<0?2:1]:u>4?WH[1]:WH[s*u<-1?3:2]});
      S.poly(p([[-4,-7],[-7,-14],[-1,-8]]),WH[3]);S.poly(p([[0,-7],[-1,-16],[3,-7]]),(X,Y)=>(X-x)*s>.5?WH[1]:WH[3]);
      const l=[];for(let i=-3;i<=4;i++)l.push([x+s*i*z,y+(-1+i*.1)*z-up,cyc(i*.12-t*1.4,1)<.4?'#ffffff':LI[2],.9]);S.part(l,{sep:0});S.part(p([[-1.5,5.5],[1.5,5.5]]).map(([a,b])=>[a,b,OR[1]]),{sep:0})};
    M.suit('mechaarmor',{secs:3.6,small:.72,C:{w:WH,g:GR},top,wear:{topC:'w',legs:'g',upper:'w',shoe:'w'},
      collar(K,ph){for(const[hip,foot,near]of legs(K)){const m=[(hip[0]+foot[0])/2,(hip[1]+foot[1])/2+1];K.part(K.limb(m,[foot[0],foot[1]+1],5.2,near?WH:[WH[0],WH[0],WH[1],WH[2]]),1);K.part([[-2,0,GR[1]],[-1,0,GR[2]],[0,0,OR[1]],[1,0,GR[1]],[2,0,GR[0]],[0,2,LI[near?3:2]],[1,2,LI[2]],[-1,3,WH[0]]].map(([i,j,c])=>[round(m[0])+i,round(m[1])+j,c]))}
        soles(K,i=>i%3?LI[ph%2?3:2]:GR[1],i=>i%2?LI[2]:GR[0]);
        // hip plates, the reactor, the collar
        at(K,['wWWwgOgwWWw','wWwgGOGgwWw','ww.gGgGg.ww','w...g.g...w'],{w:WH[1],W:WH[3],g:GR[1],G:GR[3],O:OR[1]},10,27,1);
        at(K,['..lLl..','.lWWWl.','lWWWWWl','.lWWWl.','..lLl..'].map(r=>r.replace(/W/g,ph%2?'W':'V')),{l:LI[2],L:LI[3],W:'#ffffff',V:LI[4]},12,21,1);
        at(K,['Ww.....wW','GWw...wWG','.GgWwWgG.'],{w:WH[1],W:WH[3],G:GR[3],g:GR[1]},11,17,1)},
      sleeve(K,e,h,ph){guard(K,e,h,6,WH,.05);cuff(K,e,h,6.2,GR,4.4);cuff(K,e,h,5.4,[LI[1],LI[2],LI[3],'#ffffff'],2.2);cuff(K,e,h,4.8,WH,.8)},
      make(z,snug){const G=M.glide();return{back(S){G.step(S);if(!snug)M.ground(S,28,(d,a,e,X,Y)=>{if(e(.95)<.62)return cyc(a*6+S.t*.08,1)<.8?[LI[3],.8]:null;if(e(.62)<.5)return[LI[2],.5];const s=cyc(a-S.t*.32,1);if(d<.95){const g=cyc(X,6)<1||cyc(Y+floor(X/6)*2,4)<1;if(s>.8)return[g?LI[4]:LI[(X+Y)&1?2:1],.7*(s-.8)*5];return g?LI[1]:d<.62?GR[0]:GR[1]}return null});const t=S.t,T=S.T,x=S.bx,y=S.by,o=T>=0?ease(span(T,.1,.5))*(1-ease(span(T,2.8,3.4))):0,lag=G.to('l',S.lag,8);
          if(!snug)S.lamp(-6+x,18+y,28,LI[2],.3+.4*o);
          // two tails of a scarf made of light
          for(const[i,l,d]of[[1,.86,5],[0,1,0]]){const p=[],L=(snug?20:40)*l*(1+.25*o);for(let j=0;j<=10;j++){const q=j/10;p.push([10+x-q*L-lag*q*1.6,19+y+d*q+sin(q*6-t*5+i*1.4)*q*(snug?2.4:4.4)-q*L*(.1+.3*o)+q*q*6,mix(snug?1.8:3,.5,pow(q,1.6))])}
            S.tube(M.curve(p,3),(s,v,li,X,Y)=>{const n=noise(s*8-t*6,v*1.4+i*4);if(s>.62&&n<(s-.62)*1.7)return null;return[LI[clamp(round(3.4-abs(v)*1.6-s*1.4+(n-.5)*1.3),0,4)],.9]},{sep:0,bare:1})}
          shield(S,(snug?24:26)+x+o*7,16.5+y+(snug?1:0)+sway(t,3,.6,1),snug?.46:.72,o*4,t+1,1)},
        front(S){const t=S.t,T=S.T,x=S.bx,y=S.by,o=T>=0?ease(span(T,.1,.5))*(1-ease(span(T,2.8,3.4))):0;
          shield(S,(snug?5:3)+x-o*7,18+y+sway(t,3,.6),snug?.62:1,o*4,t,-1);
          // special: a shell of light, cell by cell
          if(!snug&&o>.1){const cx=14+x,cy=14+y,R=31;S.air(S.scan(cx-R-1,cy-R-1,cx+R+1,cy+R+1,(X,Y)=>{const dx=(X-cx)/R,dy=(Y-cy)/R,d=dx*dx+dy*dy;if(d>1)return null;const h=sqrt(1-d),k=1/(.6+h*.55),u=dx*k*3+T*.5,v=dy*k*3,q=v/1.5,r=floor(q+.5),a=cyc(u/1.732+(r&1)*.5,1)-.5,b=q-r,e=max(abs(a)*2,abs(b)*2*.86+abs(a)*.6),n=hash(floor(u/1.732+(r&1)*.5)+50,r+50),on=span(T,.35+n*.5,.6+n*.5)*(1-span(T,2.3+n*.6,2.5+n*.6));if(on<=0)return null;if(d>.94)return[LI[3],on];if(e>.93&&(d>.5||(X+Y)%2===0))return[on<.9?'#ffffff':LI[2],on*.8];return(on<.75||cyc(n*7+T*1.5,1)<.1)&&X%2===0&&Y%2===0?[LI[2],.4]:null})),0;
            if(T>.9&&T<1.7){const k=span(T,.9,1.6);M.shock(S,cx,36,out(k)*52,7,k,LI,.3,{under:1})}}
          if(!snug)M.motes(S,6,1.6,(i,q)=>[(hash(i,3)-.5)*34+8+x,38-q*20,q<.4?'#ffffff':LI[2],1-q],{under:1})}}}})}

  // ================= the helm: a white shell, a hawk's crest, and a broken halo =================
  M.hat('mechahelm',(S,n)=>{
      S.ball(10,5,11,9,WH,1,(x,y,q)=>y>7?null:abs(x-10)<1.2&&y<2?OR[1]:abs(x-10)<2.4&&y<3?GR[1]:y>6?GR[max(0,q-1)]:q);
      S.part([[-1,6],[0,6],[-1,7],[0,7],[1,7],[-1,8],[0,8],[1,8],[0,9]].map(([x,y])=>[x,y,GR[2]]),1);S.part([[0,7,LI[n%2?3:2]],[0,8,LI[2]]]);S.ball(20.4,7.6,2.4,3,GR,1);S.part([[20,7,LI[3]],[21,7,LI[2]]]);
      // the crest: three plates, one behind the other, that lean back like the feathers of a hawk
      for(const[x,y,a,l,w]of[[4,-1,-146,13,3.4],[7.4,-2.6,-128,13.4,3.8],[11,-3,-114,11.8,4]]){const c=cos(a*rad),q=sin(a*rad);S.part(M.fill(-12,-20,22,6,(X,Y)=>{const dx=X-x,dy=Y-y,t=dx*c+dy*q,d=-dx*q+dy*c,h=w/2*(t<l*.35?1:1-(t-l*.35)/(l*.68));if(t<-1||t>l||abs(d)>h)return null;return t>l*.74?LI[d>0?3:2]:d>h-1?WH[3]:abs(d)<.5&&t<l*.6?GR[1]:d>0?WH[2]:WH[1]}),1)}
      // the brow: one plate that comes down to a beak, with a lamp under it
      S.part(M.fill(1,-1,21,5,(x,y)=>{const h=y-(1.4-abs(x-11)*.02),e=x>10?(x-10)*.16:(10-x)*.1;if(h<-e-1||h>2.6-e)return null;return h<-e?WH[3]:h<1-e?WH[2]:h>1.8-e?GR[0]:WH[1]}),1);
      S.part([[9,1,LI[1]],[10,1,LI[2]],[11,1,LI[3]],[12,1,'#ffffff'],[13,1,LI[3]],[14,1,LI[2]],[15,1,LI[1]],[11,2,LI[2]],[12,2,LI[3]],[13,2,LI[2]],[12,3,LI[1]],...(n%2?[[12,0,LI[3]],[16,1,LI[1]],[8,1,LI[1]]]:[])]);S.part([[3,1,OR[1]],[4,1,OR[1]],[3,2,OR[0]],[19,1,OR[1]],[19,2,OR[0]]])},
    (S,n)=>{const cx=9.5,cy=4,R=14.6;for(const[a,b]of[[-158,-112],[-104,-76],[-68,-22],[-14,18],[162,194]])S.part(M.fill(-14,-20,34,22,(x,y)=>{const dx=x-cx,dy=y-cy,d=hyp(dx,dy),q=atan2(dy,dx)/rad,p=q<-170&&b>180?q+360:q;if(d>R||d<R-4||p<a||p>b)return null;const u=cyc(p/9+n*.5,1);return d>R-1.1?WH[3]:d<R-3?GR[1]:d<R-1.9&&d>R-3?(u<.5?LI[3]:LI[1]):WH[dx<0?2:1]}),1)},{clip:7});

  // ================= the visor: it never loses its target =================
  M.face('mechavisor',(S,n)=>{const c=[LI[1],LI[2],LI[3]];
      S.part(M.fill(-6,-2,7,2,(x,y)=>y===-2?(x<-4?null:GR[2]):y===2?(x<-3||x>6?null:GR[1]):(x-n*3+20)%9<2?'#ffffff':c[y+1]),1);
      const x=[1,4,3,2][n];S.part([[x,-1],[x,1],[x-1,0],[x+1,0]].map(([a,b])=>[a,b,GR[0]]));S.part([[x,0,OR[1]]]);
      S.part([[8,-3,OR[1]],[9,-3,OR[1]],[9,-2,OR[1]],[8,3,OR[1]],[9,3,OR[1]],[9,2,OR[1]],...(n%2?[[11,0,LI[3]],[12,0,LI[2]]]:[[10,0,LI[2]]])])});
})();
