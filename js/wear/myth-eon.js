'use strict';
// Mythic set: the clockwork of the world. eonarmor, eoncrown, eoneye, skyclock, hourhand (its pet, clockowl, is in js/pets/myth-eon.js).
// Ivory and old brass over navy enamel, and one light, the teal of running time. The clock on the back shows the real time.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,heat,sway}=M,W0=WARDROBE;
  const IV=['#6b5a52','#a8957c','#e2d3b0','#fffbe6'],BR=['#4a2814','#8e5a20','#d99a34','#ffe07a'],TL=['#0a3a44','#127c80','#2fd6c4','#a8fff0','#ffffff'],NV=['#0d1230','#1b2552','#2f4080','#4f69b4'];
  // the hands of the real time in degrees from the top: [hour, minute, second]. A small still picture shows ten past ten
  const hands=S=>{if(S.posed)return[305,55,200];const d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,q=s%1,tick=floor(s)+ease(span(q,0,.16))+.35*sin(span(q,.1,.4)*PI*2)*(1-span(q,.1,.4));return[(d.getHours()%12+m/60)*30,m*6,(tick-1)*6]};
  M.shape(TL,a=>M.teeth(a,24)>.5?1:.9);M.shape(BR,a=>M.teeth(a,12)>.5?1:.88);

  // ================= the great clock of the sky =================
  M.back('skyclock',{secs:5,make(snug){const G=M.glide(),z=snug?.56:1;return{back(S){G.step(S);const t=S.t,T=S.T,R=27*z,
      // special: time runs away, breaks open, runs backwards, and falls into place again
      run=T<0?0:T<1.25?1700*pow(T/1.25,2.4):T<1.65?1700:1700*(1-ease(span(T,1.65,3.5))),open=T<0?0:M.back_(span(T,1.2,1.6))*(1-ease(span(T,3.1,3.6))),hot=T<0?0:span(T,0,1.2)*(1-span(T,3.6,4.8)),
      cx=G.to('x',(snug?7:4)+S.bx*.5-S.lag*.35,8),cy=G.to('y',(snug?4:-2)+S.by*.3,8)+sway(t,6,.8*z),[ha,ma,sa]=hands(S),A=t*14+run*.25,I=R-4.4*z;this.c=[cx,cy,R,open];
      if(!snug)S.lamp(cx,cy,52,TL[2],.26+.4*hot);
      // the wheels that drive it, outside the rim
      const OLD=['#24140e','#4a2c16','#8a5a24','#c48a34'];      const far=open*9;M.gear(S,cx-R*.8-far,cy+R*.74+far*.6,9.5*z,12,-A*2.6,OLD);M.gear(S,cx+R*.72+far,cy-R*.82-far*.6,8*z,10,-A*3.1,IV,{arms:5});M.gear(S,cx-R*.98-far*1.3,cy-R*.42-far*.3,6*z,8,-A*4,NV.map((c,i)=>i>2?BR[3]:c));if(!snug)M.gear(S,cx-R*1.12-far,cy+R*.2,4.4,7,A*5.4,OLD);
      // the face: night-blue enamel with a map of stars, a window onto the works, twelve ivory hours
      const wx=-R*.3,wy=R*.36,wr=R*.27,face=(x,y)=>{const d=hyp(x,y);if(d>I)return null;const w=hyp(x-wx,y-wy);if(w<wr){if(w>wr-1.1)return BR[tone((-(x-wx)*.5-(y-wy)*.8)/wr)];const q=atan2(y-wy,x-wx)-A*4*rad,g=wr*(cyc(q*8/(2*PI),1)<.5?.78:.6);return w<g&&w>wr*.2?(w>wr*.42&&cyc(q*3/(2*PI),1)<.5?[TL[1],.3]:BR[tone((-(x-wx)*.5-(y-wy)*.8)/wr+.2)]):w<=wr*.2?[TL[3],.8]:[TL[0],.2]}
          const a=cyc(atan2(y,x)/rad+90,360),hh=round(a/30)%12,da=abs(cyc(a-hh*30+180,360)-180)*rad*d,main=hh%3===0,on=hh===round(ha/30)%12||hot>.4;if(d>I*(main?.68:.76)&&d<I*.93&&da<(main?1.25:.8)*max(.7,z))return on?[TL[3],.9]:da<.6||main?IV[3]:IV[2];
          if(abs(d-I*.58)<.42)return NV[3];if(d>I-1.1)return NV[0];const h=hash(round(x)+90,round(y)+70);if(h>.965)return[h>.985?'#ffffff':'#9fb6f0',h>.985?.5:0];return NV[clamp(round(1.35-.55*(x*.5+y*.8)/I+noise(x*.12+8,y*.12+t*.1)*.9-.45),0,2)]},
        px=S.scan(cx-I-14*open,cy-I-14*open,cx+I+14*open,cy+I+14*open,(x,y)=>{const dx=x-cx,dy=y-cy;if(open<.02)return face(dx,dy);const w0=floor(cyc(atan2(dy,dx)/rad+90,360)/30);for(const w of[w0,(w0+1)%12,(w0+11)%12]){const m=(w*30+15-90)*rad,o=open*(7+4*hash(w,3)),X=dx-cos(m)*o,Y=dy-sin(m)*o;if(floor(cyc(atan2(Y,X)/rad+90,360)/30)===w){const c=face(X,Y);if(c)return c}}return null});
      if(open>.05){S.lamp(cx,cy,34,TL[3],open*.8);M.dots(S,S.scan(cx-13,cy-13,cx+13,cy+13,(x,y)=>{const d=hyp(x-cx,y-cy)/(12*open+.1);return d>1?null:[d<.4?TL[4]:d<.7?TL[3]:TL[2],1]}))}
      S.part(px,{sep:0});
      // the rim: brass with sixty lights, and each second of this minute is lit
      const O=R*(1+.3*open),rim=S.scan(cx-O-3,cy-O-3,cx+O+3,cy+O+3,(x,y)=>{const dx=x-cx,dy=y-cy,d=hyp(dx,dy)-(O-R),a=cyc(atan2(dy,dx)/rad+90+(open>0?run*.1:0),360);if(d<I-.4||d>R+1.8*z)return null;if(d>R&&cyc((a+A*.5)/10,1)>.52)return null;const l=(-dx*.5-dy*.8)/O;if(d>I+1.3*z&&d<I+2.6*z+.5){const s=floor(a/6),q=cyc(a/6,1);return q<(snug?.6:.42)?s<=cyc(sa,360)/6||hot>.3?[TL[3],.8]:BR[0]:BR[tone(l-.3)]}return d<I+.7?IV[tone(l+.3)]:BR[tone(l+(d>R-.8?.35:0))]});S.part(rim);
      // twelve o'clock has a jewel
      {const a=(-90-(open>0?run*.1:0))*rad,x=cx+cos(a)*(O-1.6*z),y=cy+sin(a)*(O-1.6*z);S.part([[0,-2,IV[3]],[-1,-1,IV[3]],[0,-1,TL[3],1],[1,-1,IV[2]],[-2,0,IV[2]],[-1,0,TL[3],1],[0,0,'#ffffff',1],[1,0,TL[2],1],[2,0,IV[1]],[0,1,TL[2],1],[-1,1,IV[1]],[1,1,IV[1]],[0,2,IV[1]]].map(([i,j,c,l])=>[x+i,y+j,c,l]))}
      // the hands: a leaf with an eye in it, and the thin teal one that counts
      const hand=(a,len,w,c,eye)=>{const u=cos((a-90)*rad),v=sin((a-90)*rad);S.part(S.scan(cx-len-2,cy-len-2,cx+len+2,cy+len+2,(x,y)=>{const dx=x-cx,dy=y-cy,q=(dx*u+dy*v)/len,d=-dx*v+dy*u,s=d*(u>0?1:-1);if(q<-.22||q>1)return null;const h=w*(q<.45?.42+max(0,.2-abs(q-.1)):q<.7?.42+(q-.45)*2.6:1.07*(1-(q-.7)/.3))+.25;return abs(d)>h?null:eye&&abs(q-.68)<.075&&abs(d)<.8?[TL[3],1]:c[s<-.3?3:s<h*.5?2:1]}),{shade:c=>LegendArt.dark(c)})};
      hand(ha+run*.4,R*.5,3.1*z,IV,!snug);hand(ma+run,R*.76,2.7*z,BR,!snug);
      {const a=(sa+run*2-90)*rad,l=[];for(let r=-R*.2;r<R*.84;r+=.7)l.push([cx+cos(a)*r,cy+sin(a)*r,r>R*.7?'#ffffff':TL[2],1]);M.dots(S,l);if(!snug&&hot>.1)for(let i=1;i<9;i++)M.dots(S,l.filter((_,k)=>k%2).map(([x,y])=>{const q=i*.12*(T<1.4?-1:1),dx=x-cx,dy=y-cy;return[cx+dx*cos(q)-dy*sin(q),cy+dx*sin(q)+dy*cos(q),i<4?TL[2]:TL[1],.6*hot]}))}
      M.ball(S,cx,cy,2.5*z,2.5*z,BR,(x,y)=>hyp(x-cx,y-cy)<1?['#ffffff',1]:0||undefined)},
    front(S){if(snug)return;const[cx,cy,R,open]=this.c,T=S.T; // grains of time rise from it; when it breaks open, a ring of light runs out and everything holds its breath
      M.motes(S,10,3,(i,q)=>{const a=hash(i,4)*2*PI,x=cx+cos(a)*(R-2),y=cy+sin(a)*(R-2);return[x+sin(q*6+i)*2,y-q*16,q<.3?'#ffffff':i%2?TL[2]:BR[3],1-q]},{under:1});
      if(T>1.2&&T<2.3){const k=span(T,1.2,2);M.shock(S,cx,cy,out(k)*70,8,k,TL);S.flash=max(S.flash,.6*(1-span(T,1.22,1.42)))}
      if(T>3.5&&T<4.4){const k=span(T,3.5,4.2);M.shock(S,cx,cy,R+out(k)*22,5,k,BR,1,{under:1});M.rays(S,cx,cy-R,8,1,9*(1-k),0,TL[3])}
      if(open>.3&&T>1.6)for(let i=0;i<12;i++){const a=i*30*rad+T*.5,q=R+16+3*sin(T*4+i);M.glint(S,cx+cos(a)*q,cy+sin(a)*q,i%3?TL[2]:BR[3],0,{under:1})}}}}});

  // ================= the hour hand of the world, taken down and sharpened =================
  M.weapon('hourhand',{secs:3.4,small:.56,z:1.12,sweep:(k,t)=>k<.16?'#ffffff':k<.34?TL[3]:k<.5?TL[2]:floor(t*24)%2?TL[1]:BR[2],make(z,snug){return{draw(S,H){const t=S.posed?1.3:S.t,T=S.T,F=M.hold(S,H,z,52),px=F.px,A=t*40+(T>=0?900*ease(span(T,0,1.6)):0);this.F=F;
      // special: the strokes it has not struck yet stand in the air, then all fall into one
      const fan=T<0?0:ease(span(T,.1,.7))*(1-ease(span(T,1.5,1.95)));
      const W=M.width([[6,2.2],[10,4.6],[13,2.6],[22,3],[25,5.4],[34,5.4],[36,3.4],[38,7.4],[41,6],[55,0]]);
      if(fan>.02&&!snug)for(let i=6;i>0;i--){const a=(H.a-i*26*fan)*rad,E=M.hold(S,{...H,ux:cos(a),uy:sin(a)},z,1);E.draw(6,55,9,(q,d)=>{const w=W(q),e=w-abs(d);return e<0||e>1.3*px?null:[i<3?TL[3]:TL[2],.9-.1*i]},{sep:0,bare:1,under:1})}
      const hx=29.5,L=(q,d)=>tone(-d*.32+(q%2<1?.02:0));
      F.draw(6,55,9,(q,d)=>{const w=W(q),e=(w-abs(d))/px;if(e<0)return null;const o=hyp(q-hx,d);if(o<4.1){if(o>3)return BR[d<0?2:1];const s=sin(t*3)*.5;return[o<1.3?'#ffffff':o<2.2+s*.4?TL[3]:TL[2],1]}
        if(e<1)return d<0?['#ffffff',.5]:[TL[2],.9];if(e<2)return d<0?IV[3]:[TL[3],.7];
        if(q>38){return abs(d)<.65?BR[2]:abs(d)>w-2.6*px?IV[2]:IV[d<0?3:1]}if(abs(d)<.6&&q<25)return BR[1];return IV[clamp(L(q,d),1,3)]});
      // small teeth down the shaft, a guard that is a running wheel, a second wheel at the pommel
      F.draw(14,22,5,(q,d)=>abs(d)>2.4&&abs(d)<4&&cyc(q,3)<1.4?BR[d<0?3:1]:null);
      F.draw(-11,4,2,(q,d)=>abs(d)>1.4?null:cyc(q,3)<1?BR[d<0?3:1]:NV[d<0?3:1]);
      const[gx,gy]=F.at(6),[qx,qy]=F.at(-12);M.gear(S,gx,gy,7*z,10,A,BR,{hole:.42,arms:5});M.ball(S,gx,gy,2.3*z,2.3*z,IV,(x,y)=>hyp(x-gx,y-gy)<1.1*z?[TL[3],1]:null);if(!snug)M.gear(S,qx,qy,3.4*z,7,-A*2,BR,{hole:.5,arms:0});
      // the counting hand goes round over the wheel
      {const a=(A*1.7)*rad,l=[];for(let r=0;r<8.4*z;r+=.7)l.push([gx+cos(a)*r,gy+sin(a)*r,r>6*z?'#ffffff':TL[2],1]);M.dots(S,l)}},
    front(S){if(snug)return;const F=this.F,T=S.T;M.motes(S,8,1.8,(i,q)=>{const[x,y]=F.at(29.5,0),a=hash(i,7)*2*PI;return[x+cos(a)*(4+q*9),y+sin(a)*(4+q*9)-q*5,q<.4?'#ffffff':TL[2],1-q]},{under:1});
      if(T>1.85&&T<2.8){const[x,y]=F.at(29.5),k=span(T,1.85,2.6);M.shock(S,x,y,out(k)*34,6,k,TL);S.lamp(x,y,40,TL[2],1-k);S.flash=max(S.flash,.5*(1-span(T,1.85,2.02)));M.rays(S,x,y,12,4,8+22*(1-k),0,TL[3],{under:1})}}}}});

  // ================= the coat of the keeper of time =================
  {const{sew,COAT,at,cuff,guard,legs,soles,flare,line,clamp:cl}=W0.sewing;
    const top=sew(COAT,(x,y,s)=>x===5&&y<9?y%3===1?TL[2]:BR[3]:x===4||x===6?BR[y%3?2:1]:y===8?BR[cl(s,1,3)]:x<3&&y<4?IV[s]:x>7&&y<6?IV[cl(s,1,2)]:NV[s]);
    M.suit('eonarmor',{secs:3.6,small:.72,C:{n:NV,i:IV},top,wear:{topC:'n',legs:'i',upper:'n',shoe:'n'},
      collar(K,ph){for(const[hip,foot,near]of legs(K)){const m=[(hip[0]+foot[0])/2,(hip[1]+foot[1])/2+1];K.part(K.limb(m,[foot[0],foot[1]+1],4.6,near?NV:[NV[0],NV[0],NV[1],NV[2]]),1);K.part(line([m[0]-2,m[1]],[m[0]+2,m[1]],BR[near?3:2]));K.part([[round(foot[0]),round(foot[1])-1,TL[near?3:2]]])}
        soles(K,i=>i>5?BR[3]:BR[1],i=>i>4?BR[2]:BR[0]);
        at(K,['iI.....iIi','iIi...iIi.','.iIy.yIi..','..iygyi...','...yGy....','...ygy....','....y.....'],{i:IV[1],I:IV[3],y:BR[3],g:TL[2],G:'#ffffff'},10,17,1);
        at(K,['yyyyyyyyyy','nNybBbyNnn'],{y:BR[2],n:NV[1],N:NV[2],b:TL[1],B:ph%2?'#ffffff':TL[3]},11,27,1);
        // a watch on its chain
        K.part([[18,28,BR[3]],[19,29,BR[2]],[20,30,BR[3]],[20,31,BR[2]]].map(([x,y,c])=>[x+K.bx,y+K.by,c]));at(K,['.yy.','yiIy','yTiy','.yy.'],{y:BR[2],i:IV[2],I:IV[3],T:TL[2]},19,31,1)},
      sleeve(K,e,h,ph){cuff(K,e,h,6.4,IV,4.2);cuff(K,e,h,5.8,BR,2.6);cuff(K,e,h,4.6,[TL[1],TL[2],TL[3],TL[4]],1.2)},
      make(z,snug){const G=M.glide();return{back(S){G.step(S);if(!snug)M.ground(S,27,(d,a,e,X,Y)=>{const h=cyc(a+.25,1),on=(q,w,r)=>d<r&&abs(cyc(h-q+.5,1)-.5)*d*2*PI*27<w;if(e(.95)<.62)return[BR[3],.4];if(e(.74)<.5)return BR[1];if(on(cyc(S.t*.12,1),.8,.62))return[TL[3],.9];if(on(cyc(S.t*.01+.15,1),1.3,.44))return IV[3];if(d>.76&&d<.93)return abs(cyc(h*12+.5,1)-.5)<.13?[floor(h*12+.5)%3?TL[2]:'#ffffff',.8]:NV[1];return d>.95?null:(X+Y)&1?NV[1]:NV[0]});const t=S.t,T=S.T,x=S.bx,y=S.by,wide=T>=0?1+.45*ease(span(T,.2,.8))*(1-ease(span(T,2.3,3.4))):1;
          // two long tails, ivory within, and on the outside the works of a clock in gold thread
          const works=(X,Y)=>{for(const[gx,gy,r,s]of[[-7,34,6.4,1],[3,28,4.6,-1.4],[-1,37,4,1.8],[11,34,5,-1]]){const dx=X-gx-x+S.lag*.8,dy=Y-gy-y,d=hyp(dx,dy),a=atan2(dy,dx)+t*.7*s,e=r-(cyc(a*r*1.4/(2*PI),1)<.5?0:1.2);if(d<e&&d>r*.5||d<1.1)return d>r*.72?BR[3]:BR[2]}return null};
          M.cloth(S,[9+x,18+y],[19+x,18+y],snug?18:20,[snug?12:22*wide,snug?4:7*wide],(u,v,s,X,Y)=>{if(v>.93)return[TL[3],.8];if(v>.86)return BR[cl(s,1,3)];const e=min(u,1-u)*30;if(e<1.2)return BR[cl(s+1,1,3)];const w=!snug&&works(X,Y);if(w)return s?w:BR[1];return u>.47&&u<.53+v*.12?IV[cl(s,1,3)]:NV[s]},{z:snug?.6:1,seed:1})},
        front(S){const t=S.t,T=S.T,x=S.bx,y=S.by,A=t*36+(T>=0?700*ease(span(T,0,1.8)):0);
          // a shoulder guard that is a running wheel, over two ivory plates
          S.poly([[2,17],[8,13],[14,16],[13,21],[4,23]].map(([u,v])=>[8+(u-8)*(snug?.8:1)+x,18+(v-18)*(snug?.8:1)+y]),(X,Y)=>Y-y<16?IV[3]:X-x<6?IV[2]:IV[1]);
          M.gear(S,5.5+x,18+y,snug?4.6:6.6,snug?7:10,A,BR,{hole:.46,arms:5});M.ball(S,5.5+x,18+y,snug?1.5:2.4,snug?1.5:2.4,IV,(X,Y)=>hyp(X-5.5-x,Y-18-y)<1.2?[TL[3],1]:null);
          if(!snug)M.gear(S,21.5+x,17.5+y,4,7,-A*1.4,BR,{hole:.5,arms:4});
          // three watches keep going round their wearer on a thread of light
          if(snug)return;const o=T>=0?ease(span(T,.1,.7))*(1-ease(span(T,2.4,3.3))):0,r=mix(27,34,o),cx=13+x,cy=mix(24,18,o)+y,q=t*.7+(T>=0?ease(span(T,.1,2.8))*4*PI:0),th=[];for(let i=0;i<100;i++){const a=i/100*2*PI;if(sin(a)<0||i%2&&o<.3)continue;th.push([cx+cos(a)*r,cy+sin(a)*r*.3,i%4?TL[2]:TL[3],.8])}M.dots(S,th);
          for(let i=0;i<3;i++){const a=q+i*2*PI/3;if(sin(a)<-.1&&abs(cos(a))<.62)continue;const X=cx+cos(a)*r,Y=cy+sin(a)*r*.3,R=3.6+.7*sin(a);S.part([[X,Y-R-1,BR[2]],[X-1,Y-R-2,BR[3]],[X+1,Y-R-2,BR[1]],[X,Y-R-3,BR[3]]]);S.part(S.scan(X-R,Y-R,X+R,Y+R,(u,v)=>{const dx=u-round(X),dy=v-round(Y),d=hyp(dx,dy);return d>R?null:d>R-1.2?BR[tone((-dx*.5-dy*.8)/R)]:abs(dx)<.6&&dy<=0||dx>=0&&dx<2&&dy===0?NV[0]:IV[3]}))}
          if(T>1.7&&T<2.7){const k=span(T,1.7,2.6);M.shock(S,cx,36,out(k)*46,7,k,TL,.3,{under:1})}}}}})}

  // ================= the crown: a wheel turns behind the head like a rising sun, and over the brow two hands stand at ten past ten =================
  M.hat('eoncrown',(S0,n)=>{const S={part:(l,sep)=>S0.part(l.map(([x,y,c])=>[x,y-2,c]),sep)};
      S.part(M.ln([9,-1],[3,-9],BR[3]),1);S.part([[2,-10,IV[3]],[3,-10,IV[3]],[2,-9,IV[3]],[4,-9,BR[1]],[3,-11,'#ffffff']]);S.part(M.ln([10,-1],[17,-7],IV[2]),1);S.part([[17,-8,IV[3]],[18,-8,IV[3]],[18,-7,IV[2]]]);
      const o=[];for(let x=1;x<=19;x++){const y=round(3-1.6*sin((x-1)/18*PI));o.push([x,y-1,BR[3]],[x,y,(x+n)%4?NV[2]:TL[3]],[x,y+1,BR[1]])}S.part(o,1);
      S.part([[10,-3,IV[3]],[9,-2,IV[3]],[11,-2,IV[2]],[10,-2,TL[3]],[8,-1,IV[3]],[9,-1,TL[3]],[10,-1,'#ffffff'],[11,-1,TL[2]],[12,-1,IV[1]],[8,0,IV[2]],[9,0,TL[2]],[10,0,TL[3]],[11,0,TL[1]],[12,0,IV[1]],[9,1,IV[1]],[10,1,TL[1]],[11,1,IV[1]],[10,2,IV[1]]],1)},
    (S,n)=>{const cx=9.5,cy=6;S.part(M.fill(-10,-16,30,23,(x,y)=>{const dx=x-cx,dy=y-cy,d=hyp(dx,dy),a=cyc(atan2(dy,dx)/rad+90+n*6,360),e=cyc(a/24,1)<.5?16:13.6;if(d>e||d<9.6)return null;const l=(-dx*.5-dy*.8)/16;return d<10.8?IV[tone(l+.3)]:d<12.6?cyc(a/12,1)<.5?floor(a/12)%5===n?'#ffffff':TL[2]:NV[0]:BR[tone(l+(d>13.6?.3:.05))]}),1)});

  // ================= the eye that reads the hours: a glass over one eye, its fine hands always turning =================
  {const pics=[],make=n=>W0.canvas(-8,-8,14,12,S=>{const o=[],cx=4,cy=1,R=3.6;for(let y=-4;y<=6;y++)for(let x=-1;x<=9;x++){const d=hyp(x-cx,y-cy);if(d>R+.4)continue;o.push([x,y,d>R-.8?BR[tone((-(x-cx)*.5-(y-cy)*.8)/R)]:d<.6?'#ffffff':(x+y+n)%4===0?TL[3]:TL[2]])}S.part(o);
      const a=n*90;S.part([1,2].map(r=>[round(cx+cos(a*rad)*r),round(cy+sin(a*rad)*r),NV[0]]));S.part([[cx,cy-1,NV[0]],[cx,cy,'#ffffff']]);
      S.part([[1,4,BR[2]],[0,5,BR[3]],[-1,6,BR[2]],[-2,6,BR[3]],[-3,5,BR[2]],[-4,4,BR[3]],[-5,3,BR[2]]]);if(n%2)S.part([[7,-2,'#ffffff'],[8,-3,TL[3]]])});
    W0.faces.eoneye={...(pics[0]=make(0)),pose:P=>{const n=W0.phase(P);return pics[n]||(pics[n]=make(n))}}}
})();
