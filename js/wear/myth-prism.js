'use strict';
// Mythic set: the kaleidoscope. prismarmor, prismcrown, prismgems, prismwheel, prismblade (its pet, prismfoal, is in js/pets/myth-prism.js).
// Opal white and silver, and white light that comes apart into the seven colours of the rainbow. The colours always wander on.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,heat,sway}=M,W0=WARDROBE;
  const OP=['#8a86b8','#c6c4ea','#ebe8fb','#ffffff'],SV=['#45456a','#8488b0','#c4cbe6','#ffffff'];
  const RB=M.RB=[['#86123e','#e03a6e','#ff88a8','#ffdce6'],['#8e3c10','#ee7c2c','#ffb06a','#ffe6cc'],['#8a6208','#f0bc28','#ffe26e','#fff6cc'],['#0e6038','#30c072','#80eea4','#dcffe6'],['#0c5a7e','#28aee0','#7cdcff','#dcf6ff'],['#22308e','#4a68ee','#90a8ff','#e0e6ff'],['#4c1c8a','#9450ea','#c69aff','#f0e2ff']];
  const hue=k=>RB[cyc(floor(k),7)];
  // a crystal: a long six-sided stone from o in the direction a; c its colours; the light side is the upper left one
  const crystal=M.crystal=(S,o,a,len,w,c,{z=1,glow=0,opt}={})=>{if(len<2)return;const u=cos(a*rad),v=sin(a*rad),side=-v*.5+u*.8>0?-1:1,n=(len+w)*z;S.part(S.scan(o[0]+min(0,u*n)-w*z,o[1]+min(0,v*n)-w*z,o[0]+max(0,u*n)+w*z,o[1]+max(0,v*n)+w*z,(x,y)=>{const dx=(x-o[0])/z,dy=(y-o[1])/z,t=dx*u+dy*v,d=(-dx*v+dy*u)*side,h=w/2*(t<len*.12?.7+t/len*2.5:t<len*.68?1:1-(t-len*.68)/(len*.33));if(t<0||t>len||abs(d)>h)return null;const e=d/h;return[e<-.38?c[3]:e<.3?c[2]:c[1],glow]}),opt)};
  const RING=RB.map((c,j)=>{const r=[c[1],c[2],c[3]];M.shape(r,(a,k)=>cos(PI/7)/cos(cyc(a+j*.12+k*.9,2*PI/7)-PI/7));return r});

  // ================= the great window of glass, that turns, and breaks, and is whole again =================
  const cells=[];{const ring=(n,f)=>{for(let i=0;i<n;i++)cells.push({i,n,...f(i)})},P=(r,a)=>[r*cos(a*rad),r*sin(a*rad)],step=360/14;
    ring(14,i=>{const a=i*step-90,l=i%2?28:32;return{r:0,p:[P(18.6,a-step*.4),P(24,a-step*.44),P(l,a),P(24,a+step*.44),P(18.6,a+step*.4)],k:i/2}});
    ring(14,i=>{const a=i*step-90+step/2;return{r:1,p:[P(10.6,a-step*.36),P(17.8,a-step*.44),P(18.2,a),P(17.8,a+step*.44),P(10.6,a+step*.36)],k:i/2+3}});
    ring(7,i=>{const a=i*360/7-90;return{r:2,p:[P(3.4,a),P(7.4,a-22),P(10.2,a),P(7.4,a+22)],k:i+1}});
    ring(7,i=>{const a=(i+.5)*360/7-90;return{r:2,p:[P(4,a),P(9.6,a-14),P(9.6,a+14)],k:i+4,pale:1}})}
  M.back('prismwheel',{secs:5.2,make(snug){const G=M.glide();return{back(S){G.step(S);const t=S.t,T=S.T,z=snug?.56:1,x=S.bx,y=S.by,cx=G.to('x',(snug?8:5)+x*.5-S.lag*.35,8),cy=G.to('y',(snug?5:-2)+y*.3,8)+sway(t,6,.8*z);this.c=[cx,cy];
      // special: every pane flies out by itself, they swim round like fish, and find their places again
      const off=T<0?0:out(span(T,.5,1.1))*(1-ease(span(T,2.7,3.7))),swim=T<0?0:ease(span(T,.5,3.7))*360,crack=T>=0&&T<.5?sin(T*70)*.8*T:0,A=t*9+(T<0?0:ease(span(T,0,.5))*30);
      if(!snug){S.lamp(cx-12,cy-8,48,RB[0][2],.2);S.lamp(cx+16,cy-6,46,RB[4][2],.22);S.lamp(cx,cy+14,46,RB[6][2],.2);if(off>.05)S.lamp(cx,cy,60,'#ffffff',off*.35)}
      // long stones behind it, turning the other way
      for(let i=0;i<7;i++){const a=i*360/7-A*.7+13,r=(24+off*14)*z;crystal(S,[cx+cos(a*rad)*r,cy+sin(a*rad)*r],a+off*200,(snug?12:15),5.4,hue(i+t*.5+3),{z,glow:.35})}
      // the leading: silver, round every pane
      if(off<.03){S.part(S.scan(cx-34*z,cy-34*z,cx+34*z,cy+34*z,(X,Y)=>{const dx=(X-cx)/z,dy=(Y-cy)/z,d=hyp(dx,dy),q=cyc((atan2(dy,dx)/rad+90-A)/(360/14)+.5,1)-.5;if(d>25&&abs(q)>.5-(d-25)*.052||d>33.4)return null;return['#1c1a3e','#3a3a66','#6a6e9c','#c4cbe6'][tone((-dx*.5-dy*.8)/30)]}))}
      const glare=cyc(t*.32,1)*130-65;for(const c of cells){const s=c.r===1?-1:1,h=c.i/c.n,a0=(c.r===1?-A*1.3:A)*rad,m=c.p.reduce((o,q)=>[o[0]+q[0]/c.p.length,o[1]+q[1]/c.p.length],[0,0]);let a=a0,gx=0,gy=0,g=1;
          if(off>0){const b=atan2(m[1],m[0])+a0+swim*rad*(c.r===1?-1:1)*(.7+.5*hash(c.i,c.r)),r0=hyp(...m),R=(r0+off*(12+20*hash(c.i,c.r+5)))*(1+.08*sin(T*5+c.i));const o=atan2(m[1],m[0])+a0;gx=cos(b)*R-cos(o)*r0;gy=sin(b)*R*(1-off*.2)-sin(o)*r0;a=a0+off*T*(2+3*hash(c.i,9));if(off>.02){const mx=cos(o)*r0,my=sin(o)*r0;gx+=mx;gy+=my}}
          const ca=cos(a),sa=sin(a),pt=([u,v])=>{if(off>0){u-=m[0];v-=m[1]}return[cx+(u*ca-v*sa+gx+crack*(hash(c.i,c.r)-.5)*3)*z,cy+(u*sa+v*ca+gy)*z]},p=c.p.map(pt),H=c.pale?OP:hue(c.k+t*.5),mid=p.reduce((o,q)=>[o[0]+q[0]/p.length,o[1]+q[1]/p.length],[0,0]);
          S.poly(p,(X,Y)=>{const l=(-(X-mid[0])*.5-(Y-mid[1])*.8)/(4.4*z),gl=abs((X-cx)*.8+(Y-cy)*.6-glare*z)<4.5*z;return[H[gl||l>.86?3:l>.02?2:1],gl?.9:.4]},{sep:snug?0:1,shade:q=>off>0?LegendArt.dark(q):q})}
      if(off<.4)M.ball(S,cx,cy,3.4*z,3.4*z,OP,(X,Y,l)=>l>.2?['#ffffff',1]:null)},
    front(S){if(snug)return;const T=S.T,t=S.t,[cx,cy]=this.c;for(let i=0;i<5;i++){const q=cyc(t*.45+i/5,1),k=floor(t*.45+i/5),a=hash(i,k)*2*PI,r=12+20*hash(i+4,k);if(q<.3){const X=cx+cos(a)*r,Y=cy+sin(a)*r;if(Y<4||X<0)M.glint(S,X,Y,hue(i*2+k)[2],q>.08&&q<.2?2:0)}}
      if(T>.5&&T<1.7){const k=span(T,.5,1.5);for(let j=0;j<7;j++)M.shock(S,cx,cy,out(k)*(76-j*4),4,k,RING[j]);S.flash=max(S.flash,.6*(1-span(T,.5,.72)))}
      if(T>3.65&&T<4.7){const k=span(T,3.65,4.5);S.lamp(cx,cy,56,'#ffffff',1-k);M.rays(S,cx,cy,14,34,36+18*(1-k),0,'#ffffff',{under:1});M.glint(S,cx,cy,'#ffffff',2)}}}}});

  // ================= the blade that takes light apart =================
  M.weapon('prismblade',{secs:3.6,small:.56,z:1.15,sweep:(k,t)=>k<.12?'#ffffff':RB[clamp(floor((k-.12)/.88*7),0,6)][2],make(z,snug){return{draw(S,H){const t=S.posed?1:S.t,T=S.T,px=1/z,F=M.hold(S,H,z,52);this.F=F;
      // special: seven blades, one of each colour, open like a fan; and white light again
      const fan=T<0?0:M.back_(span(T,.2,.75))*(1-ease(span(T,2,2.4)));
      const W=M.width([[5,3],[10,5.4],[34,6.6],[52,0]]),cut=(q,d,H_,g)=>{const w=W(q),r=(w-abs(d))/px;if(r<0)return null;const ridge=q>36?1.8*(1-(q-36)/16):1.8;if(r<1)return[d<0?'#ffffff':H_[2],g];if(abs(d)<ridge)return abs(d+ridge)<px*1.1?['#ffffff',g]:[H_[cyc(q+t*9,17)<2.4?3:2],g*.8];if(d<0)return cyc(q*.8+d,12)<1.2?H_[2]:[H_[3],g*.5];return cyc(q*.8-d,12)<1.2?H_[2]:H_[1]};
      if(fan>.02)for(const j of[0,6,1,5,2,4,3]){const a=(F.a+(j-3)*(snug?0:19)*fan)*rad,E=M.hold(S,{...H,ux:cos(a),uy:sin(a)},z,1);E.draw(5,53,8,(q,d)=>cut(q,d,RB[j],.9),{})}
      else{
        // the rainbow that leaves the blade on the far side
        if(!snug)F.draw(12,40,30,(q,d,x,y)=>{if(d<4)return null;const k=(q-14-d*.12)/22*7;if(k<0||k>=7)return null;const l=(d-4)/(17+3*sin(t*2+floor(k)));if(l>1||cyc(k,1)<.12||l>.35&&((x+y)&1)||l>.7&&(x&1))return null;return[RB[6-floor(k)][l<.4?2:1],.6*(1-l)]},{sep:0,bare:1});
        F.draw(5,53,8,(q,d)=>{const w=W(q),r=(w-abs(d))/px;if(r<0)return null;const H_=hue(q*.13-t*.9+d*.05);return cut(q,d,H_,1)})}
      // a cluster of young stones for a guard, silver round the grip
      if(1)for(const[a,l,w,k]of[[112,9,4,0],[-118,6,4,3],[62,12,4.4,5],[-52,9,4.4,2]]){crystal(S,F.at(4),F.a+a,l,w,hue(k+t*.5),{z,glow:.5})}
      M.ball(S,...F.at(4.4),3.4*z,3.4*z,SV,(x,y)=>{const[a,b]=F.at(4.4);return hyp(x-a,y-b)<1.7*z?['#ffffff',1]:null});
      F.draw(-11,2,2,(q,d)=>abs(d)>1.35?null:cyc(q+d*.6,3)<1?hue(q*.4+t*.5)[2]:SV[d<0?3:1]);crystal(S,F.at(-9.6),F.a+180,6,4,hue(t*.5+4),{z,glow:.5})},
    front(S){if(snug)return;const F=this.F,T=S.T,t=S.t;for(let i=0;i<3;i++){const q=cyc(t*.8+i/3,1),k=floor(t*.8+i/3);if(q<.35)M.glint(S,...F.at(12+36*hash(i,k),(hash(i+3,k)-.5)*9),hue(i*2+k)[2],q>.1&&q<.24?2:0)}
      if(T>2.3&&T<3.3){const[a,b]=F.at(30),k=span(T,2.3,3.1);S.lamp(a,b,46,'#ffffff',1.1*(1-k));S.flash=max(S.flash,.5*(1-span(T,2.3,2.5)));for(let j=0;j<7;j++)M.shock(S,a,b,out(k)*(44-j*3),3,k,RING[j])}}}}});

  // ================= the opal robe: its train is all the colours of the light, and stones grow where it goes =================
  {const{sew,COAT,at,cuff,guard,legs,soles,clamp:cl}=W0.sewing;
    const top=sew(COAT,(x,y,s)=>x===5&&y<8?RB[(y*2+1)%7][2]:y===8?SV[cl(s,1,3)]:(x+y*2)%9===2&&s?RB[(x+y)%7][3]:x===4&&y<8||x===6&&y<8?SV[2]:OP[s]);
    M.suit('prismarmor',{secs:3.8,small:.72,C:{o:OP,s:SV},top,wear:{topC:'o',legs:'o',upper:'o',shoe:'s'},
      collar(K,ph){for(const[hip,foot,near]of legs(K)){const m=[(hip[0]+foot[0])/2,(hip[1]+foot[1])/2+1];K.part(K.limb(m,[foot[0],foot[1]+1],4.6,near?SV:[SV[0],SV[0],SV[1],SV[2]]),1);const c=RB[(ph*2+(near?0:3))%7];K.part([[0,-2,c[3]],[-1,-1,c[3]],[0,-1,c[2]],[1,-1,c[1]],[0,0,c[1]]].map(([i,j,q])=>[round(m[0])+i,round(m[1])+j,q]))}
        soles(K,i=>RB[(i+ph)%7][2],i=>RB[(i+ph+3)%7][1]);
        at(K,['sSsSsSsSsSs','.a.bScScd.e'],{s:SV[1],S:SV[3],a:RB[0][2],b:RB[2][2],c:'#ffffff',d:RB[4][2],e:RB[6][2]},11,27,1);
        at(K,['S.......S','sSa...cSs','.sSbdbSs.','..sSSSs..'],{s:SV[1],S:SV[3],a:RB[0][2],b:RB[2][2],d:'#ffffff',c:RB[5][2]},11,16,1);
        // a great opal on the breast
        const o=(ph*2)%7;at(K,['.SSS.','SabcS','SdWeS','SfghS','.sSs.'],{S:SV[3],s:SV[1],W:'#ffffff',a:RB[o][3],b:RB[(o+1)%7][2],c:RB[(o+2)%7][2],d:RB[(o+6)%7][2],e:RB[(o+3)%7][2],f:RB[(o+5)%7][2],g:RB[(o+4)%7][2],h:RB[(o+3)%7][1]},13,20,1)},
      sleeve(K,e,h,ph){cuff(K,e,h,6,OP,4.4);cuff(K,e,h,5.6,[RB[ph][1],RB[ph][2],RB[(ph+2)%7][2],RB[(ph+4)%7][2]],2.8);cuff(K,e,h,4.8,SV,1.2)},
      make(z,snug){const G=M.glide(),SP=Array.from({length:13},(_,i)=>({x:-30+i*7.4+3*hash(i,1),l:12+15*hash(i,2)+(i%3?0:6),f:i%2,a:-90+(i-6)*4.4+8*(hash(i,3)-.5)}));
        const spires=(S,front)=>{const T=S.T;if(T<.3||snug)return;for(const[i,p]of SP.entries()){if(!!p.f!==front)continue;const g=M.back_(span(T,.35+abs(i-6)*.07,.75+abs(i-6)*.07)),b=span(T,2.5+abs(i-6)*.05,2.62+abs(i-6)*.05);const l=p.l*g*(front?.55:1);if(b<1&&g>.05)crystal(S,[p.x+S.bx,39+(front?1:-1)],p.a,l,front?5.4:7,hue(i+T),{glow:.6});if(b>0){const q=span(T,2.55+abs(i-6)*.05,3.7);if(q<1)M.dots(S,Array.from({length:9},(_,j)=>{const a=j*2.4,H=hue(i+j);return[p.x+cos(a)*q*13,38-hash(i,j)*p.l+sin(a)*q*9-q*14+q*q*20,q<.35?'#ffffff':H[2],1-q]}))}}};
        return{back(S){G.step(S);if(!snug)M.ground(S,28,(d,a,e,X,Y)=>{const w=cyc(a*7+S.t*.12,1),H=hue(a*7+S.t*.12);if(e(.62)<.5)return['#ffffff',.8];if(d>.62){const l=1-abs(w-.5)*1.5;if((d-.62)/.38>l)return null;return[w<.5?H[3]:H[2],.6]}return w<.1?['#ffffff',.5]:(X+Y)&1?H[2]:OP[3]});const t=S.t,T=S.T,x=S.bx,y=S.by,w=T>=0?1+.35*ease(span(T,.2,.8))*(1-ease(span(T,2.7,3.6))):1;
          if(!snug){S.lamp(-10+x,30+y,26,RB[0][2],.25);S.lamp(4+x,34+y,24,RB[4][2],.25)}spires(S,false);
          // stones that stand like a collar behind the shoulders
          for(const[i,[a,l]]of[[-158,11],[-136,15],[-112,13],[-24,10],[-46,13]].entries()){const n=snug?.62:1,o=[(i<3?8:20)+x,18+y+sway(t,3,.7,i)];crystal(S,[o[0]+cos(a*rad)*5*n,o[1]+sin(a*rad)*5*n],a+sway(t,3.4,2,i),l,5.4,hue(i*1.5+t*.5),{z:n,glow:.5})}
          M.cloth(S,[8+x,18+y],[19+x,18+y],snug?18:20,[snug?14:28*w,snug?4:8*w],(u,v,s,X,Y)=>{const e=min(u,1-u)*32,end=.9+.1*sin(u*19)*.6;if(v>end)return null;const k=u*7+v*2.6-t*.55+noise(u*5,v*3-t*.3)*1.2,C=hue(k);if(e<1.1)return SV[cl(s+1,1,3)];if(v>end-.07)return['#ffffff',.8];if(v<.16)return OP[s];const f=cyc(k,1);if(v<.34&&(X+Y)%2)return OP[max(1,s)];return[f<.14?C[3]:C[s>1?3-(s===2?1:0):s?2:1],.25+v*.3]},{z:snug?.6:1,seed:3,wave:1.15})},
        front(S){spires(S,true);if(snug)return;const T=S.T,x=S.bx,y=S.by;M.motes(S,11,2.2,(i,g)=>{const H=hue(i);return[-24+hash(i,4)*50+x+sin(g*5+i)*2,38-g*28,g<.35?'#ffffff':H[2],1-g]},{under:1});
          if(T>.35&&T<1.4){const k=span(T,.35,1.3);for(let j=0;j<7;j++)M.shock(S,14+x,37,out(k)*(56-j*4),3.4,k,RING[j],.28,{under:1})}
          if(T>2.5&&T<2.8)S.flash=max(S.flash,.35*(1-span(T,2.5,2.75)))}}}})}

  // ================= the crown: seven stones, one of each colour, stand behind the head like rays =================
  M.hat('prismcrown',(S,n)=>{const o=[];for(let x=1;x<=19;x++){const y=round(2-1.6*sin((x-1)/18*PI));o.push([x,y-1,SV[3]],[x,y,x%3===1?RB[(floor(x/3)+n)%7][2]:SV[2]],[x,y+1,SV[0]])}S.part(o,1);
      const g=(x,y,c)=>S.part([[x,y-2,c[3]],[x-1,y-1,c[3]],[x,y-1,'#ffffff'],[x+1,y-1,c[2]],[x-1,y,c[2]],[x,y,c[2]],[x+1,y,c[1]],[x,y+1,c[1]]],1);g(4,-1,RB[(n+2)%7]);g(16,-1,RB[(n+5)%7]);
      S.part([[10,-6,'#ffffff'],[9,-5,'#ffffff'],[10,-5,OP[2]],[8,-4,OP[3]],[9,-4,RB[n][3]],[10,-4,'#ffffff'],[11,-4,OP[1]],[8,-3,OP[2]],[9,-3,RB[(n+1)%7][2]],[10,-3,RB[(n+3)%7][2]],[11,-3,OP[1]],[12,-3,OP[0]],[8,-2,OP[2]],[9,-2,RB[(n+4)%7][2]],[10,-2,RB[(n+5)%7][2]],[11,-2,OP[0]],[9,-1,OP[1]],[10,-1,OP[0]],[10,0,SV[0]]],1)},
    (S,n)=>{const cx=9.5,cy=6;for(const i of[0,6,1,5,2,4,3]){const a=(-90+(i-3)*25)*rad,l=[16,17.5,18.5,19.5,18.5,17.5,16][i]+[0,.8,0,-.8][(n+i)%4],c=RB[(i+n)%7],u=cos(a),v=sin(a);S.part(M.fill(-14,-20,34,16,(x,y)=>{const dx=x-cx,dy=y-cy,t=dx*u+dy*v,d=-dx*v+dy*u,h=t<10?1.6:t<l*.78?2.9:2.9*(1-(t-l*.78)/(l*.23));if(t<7||t>l||abs(d)>h)return null;return d<-h*.4?c[3]:d<h*.35?c[2]:c[1]}),1)}});

  // ================= jewels on the cheeks, and light in the eyes =================
  M.face('prismgems',(S,n)=>{const g=(x,y,c)=>S.part([[x,y,'#ffffff'],[x+1,y,c[2]],[x,y+1,c[2]],[x+1,y+1,c[1]]]);g(-4,1,RB[(n)%7]);g(-2,3,RB[(n+2)%7]);g(6,3,RB[(n+4)%7]);S.part([[-5,3,RB[(n+3)%7][2]],[-1,1,RB[(n+5)%7][2]],[1,3,RB[(n+6)%7][2]],[5,2,RB[(n+1)%7][2]]]);
      if(n===0)S.part([[0,-3,RB[4][3]],[0,-2,'#ffffff'],[-1,-2,RB[0][3]],[1,-2,RB[2][3]],[0,-1,RB[6][3]]]);if(n===2)S.part([[7,-3,'#ffffff'],[7,-4,RB[4][3]],[7,-2,RB[0][3]],[6,-3,RB[2][3]],[8,-3,RB[6][3]]])});
})();
