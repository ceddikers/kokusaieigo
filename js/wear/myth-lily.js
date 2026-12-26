'use strict';
// Mythic set: the red spider lily (higanbana), the flower that opens on the far bank. lilyarmor, lilycrown, lilymask, lilybloom, lilyblade
// (its pet, lilyoni, is in js/pets/myth-lily.js). Black lacquer, crimson and gold; the light is the red of the flower itself.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,heat,sway}=M,W0=WARDROBE,ceil=Math.ceil;
  const BL=['#0c0709','#1e1116','#38222b','#6e4854'],CR=['#5a0614','#ae0e26','#f22e40','#ff9288','#fff0e6'],GO=['#7a4a14','#c88a2c','#ffd060','#fff2b8'],ST=['#12241a','#24482e','#4a7a44','#8cb060'];
  // one flower. R: how far its petals reach; open 0 (a bud) to 1; g: how much it glows
  const lily=M.lily=(S,cx,cy,R,open,rot,t,{snug,g=.5,stamens=12,petals=7}={})=>{const at=(a,r)=>[cx+cos(a*rad)*r,cy+sin(a*rad)*r*.9],up=(a,k)=>mix(-90+(cos(a*rad)>0?1:-1)*(6+8*abs(cos(a*rad))),a,k);
      const st=(i)=>{const a0=-90+(i-(stamens-1)/2)*(300/stamens),a=up(a0,open),s=cos(a*rad)>0?-1:1,l=[],L=R*mix(.9,1.32,open);for(let q=0;q<=1;q+=1/(L*1.3)){const[x,y]=at(a+s*34*q*q*open+sway(t,2.8,3,i)*q,L*q);l.push([x,y,q<.35?CR[1]:q<.8?CR[2]:CR[3],q*.6*g])}S.part(l,{sep:snug?0:1});const e=l[l.length-1];S.part([[e[0],e[1],GO[3],1],[e[0]+s*-1,e[1],GO[2],1],...(R>14?[[e[0],e[1]-1,GO[2],1]]:[])],{sep:0})};
      if(!snug)for(let i=0;i<stamens;i+=2)st(i);
      const n=petals;for(let k=0;k<n;k++){const i=k%2?n-1-(k>>1):k>>1,a0=rot+i*360/n+sway(t,3.6,2.4,i),a=up(cyc(a0+90,360)-90,open),s=cos(a*rad)>0?-1:1,p=M.curve([[...at(a,R*.06),R*.05],[...at(a,R*.42),R*.105],[...at(a+s*12*open,R*.8),R*.1],[...at(a+s*27*open,R*mix(.98,.99,open)),R*.075],[...at(a+s*42*open,R*mix(1,.82,open)),.4]],5).map(q=>[q[0],q[1],max(.55,q[2])]);
        S.tube(p,(q,v,l)=>abs(v)<.26&&q>.12&&q<.86?[CR[3],g*.7]:[CR[l>.1?2:l>-.55?1:0],l>.1?g*.5:0],{sep:R<11&&k?0:1})}
      if(snug)return;for(let i=1;i<stamens;i+=2)st(i);S.part([[cx,cy,GO[3],1],[cx-1,cy,GO[2],1],[cx,cy-1,GO[2],1],[cx+1,cy,CR[3],1]],{sep:0})};
  // a butterfly of light: f the beat of its wings, a the way it leans
  const fly=M.fly=(S,x,y,z,f,a=0)=>{const w=.25+.75*abs(cos(f)),c=cos(a),s=sin(a),l=[];for(const k of[-1,1])for(let v=-4.4;v<=4;v+=.5)for(let u=.4;u<=5.6;u+=.5){const top=hyp((u-2.9)/2.9,(v+1.6)/2.7),bot=hyp((u-2)/2,(v-1.9)/2.1);if(top>1&&bot>1)continue;const e=min(top,bot),X=k*u*w*z,Y=v*z;l.push([x+X*c-Y*s,y+X*s+Y*c,e>.72?CR[1]:e>.42?CR[2]:u<1.6?GO[2]:GO[3],.9])}for(let v=-2;v<=2.4;v+=.6)l.push([x-v*z*s,y+v*z*c,BL[0],0]);S.air(l)};
  // a loose petal
  const petal=(S,x,y,a,l,c=2)=>{const u=cos(a),v=sin(a),o=[];for(let i=-l;i<=l;i+=.6){const b=i*i/(l*l)*1.4;o.push([x+u*i-v*b,y+v*i+u*b,i>0?CR[min(4,c+1)]:CR[c],.8]);if(abs(i)<l*.6)o.push([x+u*i-v*(b+1),y+v*i+u*(b+1),CR[max(0,c-1)],.4])}S.air(o)};
  M.shape(CR,(a,k)=>.7+.3*sqrt(abs(cos(a*3.5+k*.8))));

  // ================= the flowers on the back =================
  M.back('lilybloom',{secs:5,make(snug){const G=M.glide();return{back(S){G.step(S);const t=S.t,T=S.T,z=snug?.46:1,x=snug?S.bx*.3+2.4:S.bx,y=S.by,lag=G.to('l',S.lag,8);
      // special: the flowers close, and when they open again a whole field opens with them
      const open=T<0?1:T<1.15?1-.92*ease(span(T,.05,.75)):.08+.92*M.back_(span(T,1.15,1.7)),big=T<0?1:1+.16*span(T,1.15,1.5)*(1-ease(span(T,2.6,4))),F=[[30-lag*.7,-13,17.5,2],[-27-lag,12,14.5,4],[0-lag*1.1,-14,24,1]];this.f=[];
      if(!snug)for(const[a,b,R]of F)S.lamp(a+x,b+y,R*1.9,CR[2],.3*open);
      for(const[a,b,R,i]of F){const cx=(snug?13+(a-14)*.55:a)+x*.7+sway(t,4,1.2,i),cy=(snug?15+(b-16)*.5:b)+y*.5+sway(t,5,.8,i*2),root=[13+(i-2)*1.5+x*.6,33+y*.4];
        M.tube(S,[[...root,1.3*z],[mix(root[0],cx,.45)+(i===2?4:-4)*z,mix(root[1],cy,.5),1.2*z],[cx,cy+R*.1*z,1*z]],ST,null,{},6);this.f.push([cx,cy,R*z]);lily(S,cx,cy,R*z*big,open,i*17+sway(t,7,5,i),t+i,{snug,g:T>1.15&&T<2.6?1:.5,stamens:R>20?14:10})}
      // the field on the far bank
      if(T>1&&!snug)for(let i=0;i<15;i++){const X=-44+i*8.6+3*(hash(i,1)-.5),g=ease(span(T,1.15+abs(i-7)*.07,1.6+abs(i-7)*.07))*(1-ease(span(T,3.7+hash(i,4)*.5,4.3+hash(i,4)*.5)));if(g<.05)continue;const h=(9+8*hash(i,2))*g;M.tube(S,[[X,39,.6],[X+sway(t,3,1.2,i),39-h,.6]],ST);lily(S,X+sway(t,3,1.2,i),39-h,5.4+2*hash(i,3),g,i*30,t,{snug:1,g:.8,petals:5})}},
    front(S){if(snug)return;const t=S.t,T=S.T,x=S.bx,y=S.by,f=this.f;
      // butterflies stay near the flowers; in the special a cloud of them bursts out
      const n=T>1.15?13:4;for(let i=0;i<n;i++){const s=t*(.5+.2*hash(i,1))+i*2,home=f[i%3];let X=home[0]+cos(s)*(home[2]+4)+sin(s*2.3)*4,Y=home[1]+sin(s*1.3)*home[2]*.8-4;if(i>=4||T>1.15){const k=span(T,1.15,3.4+hash(i,2));if(i>=4&&k>=1)continue;const b=i*2.4+k*2,r=out(k)*(26+30*hash(i,3));if(i>=4){X=home[0]+cos(b)*r+sin(T*3+i)*4;Y=home[1]+sin(b)*r*.7-k*k*30}}fly(S,X,Y,.62+.3*hash(i,5),t*(9+3*hash(i,6))+i,sin(s*2)*.5)}
      const wind=T<0?0:span(T,1.1,1.5)*(1-span(T,3.2,4.6));M.motes(S,8+round(wind*26),wind>.1?1.7:3.6,(i,q)=>{if(wind>.1){const a=i*2.4+q*5,r=16+q*46;petal(S,14+x+cos(a)*r,20+y+sin(a)*r*.45-q*22,a*2,1.8+hash(i,3),2)}else petal(S,-34+hash(i,2)*90+sin(q*8+i)*5,-16+q*52,q*9+i,1.8,2);return null});
      if(T>1.15&&T<2.4){const k=span(T,1.15,2.2);M.shock(S,14+x,6+y,out(k)*72,9,k,CR,.85);S.flash=max(S.flash,.45*(1-span(T,1.16,1.36)))}}}}});

  // ================= the long blade =================
  M.weapon('lilyblade',{secs:3.8,small:.5,z:1,sweep:(k,t,x,y)=>k<.14?'#ffffff':k<.3?CR[3]:k<.6?CR[2]:hash(x,y)<.4?CR[1]:null,make(z,snug){const bow=q=>-pow(max(0,q-6)/58,2)*7;return{draw(S,H){const t=S.posed?.8:S.t,T=S.T,F=M.hold(S,H,z,62),px=F.px;this.F=F;const run=T<0?cyc(t*.45,1.6)*70:span(T,0,.5)*90,hot=T<0?0:span(T,.1,.5)*(1-span(T,2.6,3.5));
      F.draw(5,66,11,(q,d0)=>{const d=d0-bow(q),w=q>58?2.7*sqrt(max(0,1-pow((q-58)/7,1.5))):2.7;if(abs(d)>w||q>65)return null;const e=(d+w)/px,b=(w-d)/px,line=abs(q-run)<3; // d<0 the back, d>0 the edge
        if(b<1.05)return['#ffffff',1];if(b<2.2)return[line?'#ffffff':CR[3],1];const wave=.5+sin(q*.75)*.5+sin(q*.31)*.35;if(d>wave-hot*1.5)return[line?'#ffffff':CR[2],1];if(d>wave-1.1-hot*1.5)return[CR[1],.6];return e<1.05?BL[3]:q<16&&abs(d+1)<.7?GO[2]:BL[1]});
      F.draw(4,9,3.4,(q,d)=>abs(d)<2.9?GO[d<-.8?3:d<1?2:1]:null);
      // the grip: red cord over black, and the guard, a lily cut from gold
      F.draw(-15,3,2.2,(q,d)=>{if(q<-13.4)return abs(d)<1.9?GO[d<0?3:1]:null;if(abs(d)>1.55)return null;const k=cyc(q,3.6),v=abs(abs(k-1.8)-abs(d)*1.1);return v<.6?CR[d<0?2:1]:BL[d<0?2:1]});
      {const[a,b]=F.at(3.6);for(let i=0;i<6;i++){const g=(i*60+30+F.a)*rad,c=cos(g),s=sin(g),f=.55+.45*abs(sin(i*60*rad+30*rad));M.tube(S,[[a+c*1.4*z,b+s*1.4*z,1.5*z],[a+c*3.2*f*z,b+s*3.2*f*z,1.3*z],[a+c*5*f*z,b+s*5*f*z,.6*z]],GO)}M.dots(S,[[a,b,'#ffffff',1],[a+1,b,CR[2],1]])}
      // a cord with a bell
      if(!snug){const[a,b]=F.at(-14.5),p=[];for(let i=0;i<=6;i++)p.push([a-S.lag*i*.22-i*.9+sin(t*2.6-i*.5)*i*.3,b+i*.9,.7]);M.tube(S,p,[CR[0],CR[1],CR[2],CR[2]]);const e=p[6];M.ball(S,e[0],e[1]+1.6,1.9,1.9,GO);}},
    front(S){if(snug)return;const F=this.F,T=S.T,t=S.t;M.motes(S,5,2.4,(i,q)=>{const[a,b]=F.at(14+hash(i,2)*48,3);petal(S,a+q*8+sin(q*8+i)*2,b+q*26,q*8+i,1.6,2);return null});
      if(T<0)return;const cx=32,cy=6; // three cuts nobody can follow, and a flower opens where they cross
      [[.55,-34,1],[.8,28,-1],[1.05,-82,1]].forEach(([at,a,s],j)=>{const k=span(T,at,at+.62);if(k<=0||k>=1)return;const c=cos(a*rad),e=sin(a*rad),L=52,run_=span(k,0,.22);S.air(S.scan(cx-L,cy-L,cx+L,cy+L,(X,Y)=>{const dx=X-cx,dy=Y-cy,u=(dx*c+dy*e)/L*s,v=(-dx*e+dy*c);if(abs(u)>1||u*.5+.5>run_)return null;const w=4.4*(1-u*u)*(1-span(k,.3,1)),b=v-s*(1-u*u)*7+s*3;return abs(b)>w?null:[abs(b)<w*.45?'#ffffff':abs(b)<w*.75?CR[3]:CR[2],1]}))});
      if(T>1.35&&T<3.5){const o=M.back_(span(T,1.35,1.75)),g=1-ease(span(T,2.9,3.5));S.lamp(cx,cy,40,CR[2],g);if(g>.05)lily(S,cx,cy,22*g,o,T*24,T,{g:1,stamens:14});const k=span(T,1.35,2.2);M.shock(S,cx,cy,out(k)*40,6,k,CR);S.flash=max(S.flash,.4*(1-span(T,1.35,1.5)));M.dots(S,[]);for(let i=0;i<16;i++){const q=span(T,1.5,3.3+hash(i,1)*.5);if(q>0&&q<1)petal(S,cx+cos(i*2.4)*out(q)*34,cy+sin(i*2.4)*out(q)*22+q*q*26,q*9+i,2,2)}}}}}});

  // ================= the robe: black haori over crimson hakama, a lacquered shoulder guard, two endless ribbons =================
  {const{sew,BODICE,COAT,at,cuff,guard,legs,soles,flare,clamp:cl}=W0.sewing;
    const top=sew(COAT,(x,y,s)=>y===8||y===7?(x%4===1?GO[3]:GO[y===7?2:1]):x===5&&y<7||x===4&&y>3&&y<7||x===6&&y<4?CR[cl(s,1,3)]:x===3&&y<7||x===7&&y<4?GO[1]:y>8?CR[cl(s,0,2)]:BL[s]);
    M.suit('lilyarmor',{secs:3.6,small:.72,C:{b:BL,c:[CR[0],CR[1],CR[2],CR[3]]},top,wear:{topC:'b',legs:'c',upper:'c',shoe:'b'},
      collar(K,ph){flare(K,9,(q,s,j)=>j>7?GO[2]:j>6?CR[0]:CR[cl(s,0,2)],3);
        at(K,['gGgGgGgGgG','.rR.GG.Rr.','.r..gg..r.'],{g:GO[1],G:GO[2],r:CR[1],R:CR[2]},11,27,1);
        at(K,['C.......C','cCw...wCc','.bcw.wcb.','..bcwcb..'],{b:BL[1],c:CR[1],C:CR[2],w:'#fff0e6'},11,16,1);
        // the crest: a small lily in gold
        at(K,['g.g.g','.gGg.','..g..'],{g:GO[2],G:GO[3]},12,21)},
      sleeve(K,e,h,ph){cuff(K,e,h,6.4,BL,4.8);cuff(K,e,h,6.4,[GO[0],GO[1],GO[2],GO[3]],2.4);cuff(K,e,h,5.6,[CR[0],CR[1],CR[2],CR[3]],1.2)},
      make(z,snug){const G=M.glide();return{back(S){G.step(S);if(!snug)M.ground(S,28,(d,a,e,X,Y)=>{for(let i=0;i<3;i++){const q=cyc(S.t*.22+i/3,1);if(q>.15&&e(q)<.62*(1.15-q*.5))return[q<.6?CR[3]:CR[2],.8*(1-q)+.1]}const n=noise(X*.12,Y*.7+S.t*.6);return d>.93?null:n>.62?CR[1]:n>.5&&(X+Y)&1?CR[0]:BL[0]});const t=S.t,T=S.T,x=S.bx,y=S.by,w=T>=0?1+.4*ease(span(T,.2,.8))*(1-ease(span(T,2.5,3.4))):1,lag=G.to('l',S.lag,7);if(!snug)S.lamp(-8+x,28+y,28,CR[2],.28);
          // the ribbons
          for(const[i,l,d,h]of[[1,.82,-6,1],[0,1,2,0]]){const p=[],L=(snug?18:44)*l*mix(1,1.15,w-1);for(let j=0;j<=12;j++){const q=j/12;p.push([11+x-q*L-lag*q*1.7,24+y+d*q+sin(q*7-t*3.4+i*1.8)*q*(snug?2.4:6)-(snug?4:12)*q*q*h,mix(snug?1.6:2.5,snug?1.2:2.2,q)])}
            S.tube(M.curve(p,3),(q,v,l_)=>q>.93?[GO[v<0?3:2],.3]:abs(v)>.62?[GO[v<0?2:1],0]:q>.84?[CR[3],.6]:[CR[clamp(round(1.5-v*.9+sin(q*14-t*3.4)*.7),0,2)],.25])}
          // the haori: lilies in gold and red come up from the hem
          const flowers=(X,Y)=>{for(const[fx,fy,r]of[[-9,34,7.4],[2,31,5]]){const dx=X-fx-x+S.lag*.9,dy=Y-fy-y,d=hyp(dx,dy),a=atan2(dy,dx);if(d<1.1)return[GO[3],.8];if(d<r&&cyc(a*6/(2*PI)+d*.06,1)<.46-(d/r)*.2)return[CR[d>r*.7?3:2],.4]}return null};
          M.cloth(S,[8+x,18+y],[19+x,18+y],snug?18:20,[snug?13:25*w,snug?4:8*w],(u,v,s,X,Y)=>{const e=min(u,1-u)*32;if(v>.93)return[GO[2],.5];if(v>.86)return CR[cl(s,1,2)];if(e<1.3)return CR[2];const f=!snug&&v>.3&&flowers(X,Y);return f||BL[v<.12&&s>1?3:s]},{z:snug?.6:1,seed:5})},
        front(S){const t=S.t,T=S.T,x=S.bx,y=S.by,n=snug?.62:.82,X=snug?6:5,Y=snug?18.4:18.4;
          // the shoulder guard: five rows of black lacquer, laced in red
          for(let i=3;i>=0;i--){const x0=X-6*n-i*.7*n+x,y0=Y+(i*3.1-2)*n+y+(i?sway(t,3,.3,i):0),w=(11.6-i*.3)*n;S.part(S.scan(x0,y0-1,x0+w,y0+5*n,(u,v)=>{const q=(u-x0)/w,r=(v-y0)/n-q*1.6;return r<0||r>3.1?null:r>2?(i===3?GO[2]:CR[q<.5?2:1]):r<.9?BL[3]:BL[q<.35?2:1]}))}
          S.poly([[-8,-3],[6,-1.6],[7,-4],[0,-6.6],[-6,-6]].map(([u,v])=>[X+u*n+x,Y+v*n+y+1]),(u,v)=>v<Y+y-4.4*n?GO[2]:v<Y+y-3*n?CR[2]:CR[1]);S.part([[X-2+x,Y-2.6*n+y,CR[2],.8],[X-1+x,Y-2.6*n+y,CR[3],.8]],{sep:0});
          if(snug)return; // special: a whirl of petals hides its wearer for a moment; flowers open round the feet
          const k=T<0?0:span(T,.1,.6)*(1-span(T,1.7,2.2));M.motes(S,round(10+80*k),k>.05?1.3:3.4,(i,q)=>{if(T>=0&&T<2.4){if(k<.02)return null;const a=i*2.4+T*9+q*3,r=13+9*hash(i,2)+5*sin(q*PI),Y_=40-q*56;petal(S,14+x+cos(a)*r,Y_+sin(a)*r*.28,a+PI/2,2+hash(i,4),sin(a)>0?2:1)}else petal(S,-24+hash(i,4)*62+sin(q*8+i)*4,2+q*36,q*8+i,1.7,2);return null});
          if(T>1.7&&T<3.4){const g=M.back_(span(T,1.7,2.1))*(1-ease(span(T,2.9,3.4))),q=span(T,1.7,2.6);M.shock(S,14+x,37,out(q)*50,7,q,CR,.3,{under:1});S.flash=max(S.flash,.35*(1-span(T,1.7,1.86)));for(const[i,X_]of[-16,-6,33,43].entries())if(g>.05)lily(S,X_,33+(i%2)*2,8*g,g,i*40,T,{snug:1,g:.9,petals:6})}}}}})}

  // ================= the ornament: a flower over one ear, gold combs, and two small horns of an oni =================
  {const flower=(S,cx,cy,R,n,st)=>{const p=(b,r)=>[cx+cos(b*rad)*r,cy+sin(b*rad)*r];S.part(M.fill(floor(cx-R*.4),floor(cy-R*.4),ceil(cx+R*.4),ceil(cy+R*.4),(x,y)=>hyp(x-cx,y-cy)<R*.4?CR[1]:null),1);
      for(let i=0;i<st;i++){const a=(-90+(i-(st-1)/2)*300/st)*rad,r=R*1.34+(i+n)%2;S.part(M.ln([cx,cy],[cx+cos(a)*r,cy+sin(a)*r],CR[3]));S.part([[cx+cos(a)*r,cy+sin(a)*r,GO[3]],[cx+cos(a)*r,cy+sin(a)*r-1,GO[2]]])}
      for(let i=0;i<6;i++){const a=i*60+30+n*2,s=cos(a*rad)>0?-1:1;S.horn([[...p(a,1),1.2],[...p(a,R*.5),1.9],[...p(a+s*16,R*.88),1.6],[...p(a+s*36,R*.96),.7]],[CR[0],CR[1],CR[2],CR[3]],1)}S.part([[cx,cy,GO[3]],[cx+1,cy,GO[2]],[cx,cy+1,GO[2]],[cx+1,cy+1,GO[1]]])};
    M.hat('lilycrown',(S,n)=>{const o=[];for(let x=1;x<=19;x++){const y=round(1-1.5*sin((x-1)/18*PI));o.push([x,y,GO[3]],[x,y+1,x%3===n%3?CR[2]:BL[1]],[x,y+2,GO[1]])}S.part(o,1);
        // a gold crest: two long curved blades, and a red stone where they meet
        for(const d of[-1,1])S.horn([[10+d,0,1.7],[10+d*5.4,-3.4,1.6],[10+d*8.2,-8,1.2],[10+d*7.4,-12.5,.5]],GO,1);S.part([[9,-1,GO[3]],[10,-2,GO[3]],[11,-1,GO[1]],[10,-1,'#ffffff'],[9,0,CR[3]],[10,0,CR[2]],[11,0,CR[1]],[10,1,GO[1]],[8,0,GO[2]],[12,0,GO[0]]],1);
        for(const[x,l]of[[-1,8],[1,6]]){for(let j=0;j<l;j++)S.part([[x+(j>l/2&&n%2?-1:0),8+j,j%2?GO[2]:CR[2]]]);S.part([[x+(n%2?-1:0),8+l,GO[3]],[x+(n%2?-1:0),9+l,GO[1]]])}
        },
      (S,n)=>{for(const[a,l]of[[-148,18],[-128,19],[-28,17]]){const c=cos(a*rad),s=sin(a*rad);S.part(M.ln([9.5+c*8,5+s*8],[9.5+c*l,5+s*l],GO[2]),1);S.part([[9.5+c*l,5+s*l,CR[2]],[9.5+c*l-1,5+s*l,CR[3]],[9.5+c*l,5+s*l-1,CR[3]],[9.5+c*l+1,5+s*l,CR[1]]],1)}flower(S,19,2,9.4,n,7)})}

  // ================= the mask: the lower half of an oni's face in red lacquer =================
  M.face('lilymask',(S,n)=>{S.put(['c.......c','cC.....Cc','cCCcccCCr','.CGCCCGCr','.rwkkkwr.','..rCCCr..','...gGg...'],{c:CR[1],C:CR[2],r:CR[0],G:GO[2],w:'#fff0e6',k:BL[0],g:GO[1]},-2,1,1);
      S.part([[1,-2,CR[2]],[2,-3,CR[2]],[5,-2,CR[2]],[6,-3,CR[1]],[0,-1,CR[1]],[-3,-1,CR[2]],[-4,-2,CR[2]],[-5,-3,CR[1]]]);S.part(n%2?[[-3,8,GO[3]],[-3,7,CR[2]]]:[[-2,8,GO[3]],[-3,7,CR[2]]])});
})();
