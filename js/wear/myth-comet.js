'use strict';
// Mythic pieces in the manner of a magical-hero story (our own hero): cometcoat, cometbow, ribbonwings, cometwand.
// Cream and coral satin with gold edges; the light is the tail of a comet, from coral to mint.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,sway}=M,W0=WARDROBE;
  const CO=['#9c2458','#e2508c','#ff8fb8','#ffd0e2','#ffffff'],CM=['#b89a9c','#e6d2c8','#fff6ea','#ffffff'],GO=['#9a5c18','#e2a030','#ffd968','#fff8c8'],MI=['#1c7a86','#3cc4be','#96f0dc','#e6fff6'];
  // how far (x,y) is from the middle of a five-pointed star, 1 at its edge. in_: how deep the corners are cut
  const star=M.star=(x,y,R,a=-PI/2,in_=.48)=>{const f=abs(cyc(atan2(y,x)-a+PI/5,2*PI/5)-PI/5),r=R*in_,s=sin(PI/5),c=cos(PI/5);return hyp(x,y)*(r*s*cos(f)+(R-r*c)*sin(f))/(R*r*s)};
  const gem=(S,cx,cy,R,a,c=GO,g=.7,o)=>S.part(S.scan(cx-R,cy-R,cx+R,cy+R,(X,Y)=>{const x=X-cx,y=Y-cy,d=star(x,y,R,a,.52);if(d>1)return null;const k=cyc((atan2(y,x)-a)/(2*PI)*10,2)<1,l=(-x*.5-y*.8)/R+(k?.28:-.28);return[d>.86&&R>5?c[l>0?3:1]:c[clamp(tone(l+.15),1,3)],g]}),o);
  // a comet: its head at (x,y), flying towards a
  const comet=(S,x,y,a,L,w,k=1)=>{const c=cos(a),s=sin(a),l=[];for(let i=0;i<L;i++){const q=i/L,h=w*(1-q)*k;for(let d=-h;d<=h;d+=.8)l.push([x-c*i-s*d,y-s*i+c*d,q<.12?'#ffffff':q<.35?CO[3]:q<.65?abs(d)<h*.5?MI[2]:CO[2]:MI[1],(1-q)*k])}M.dots(S,l);if(w>1)gem(S,x,y,w*2.1*k,a,GO,1,{sep:0,bare:1})};
  M.shape(CO,(a,k)=>.6+.4*M.teeth(a+PI/2+k,5));

  // ================= the wings: one great bow of satin =================
  M.back('ribbonwings',{secs:5,make(snug){const G=M.glide();return{
    back(S){G.step(S);const t=S.t,T=S.T,x=S.bx*.8,y=S.by*.8,z=snug?.5:1,lag=G.to('l',S.lag,6),cx=(snug?11:9)+x,cy=(snug?17:14)+y,open=T<0?1:1+.16*ease(span(T,.8,1.3))*(1-ease(span(T,3.6,4.6)))-.45*ease(span(T,0,.5))*(1-ease(span(T,.55,.8)));this.c=[cx,cy];
      if(!snug){S.lamp(cx-18,cy-14,30,CO[1],.35);S.lamp(cx+20,cy-14,28,MI[1],.3)}
      // special: a star as tall as a tree opens behind them
      if(T>.7&&T<4.7&&!snug){const g=M.back_(span(T,.7,1.2))*(1-ease(span(T,4,4.7))),R=43*g,a=-PI/2+T*.35;if(R>2){S.air(S.scan(cx-R-3,cy-10-R-3,cx+R+3,cy-10+R+3,(X,Y)=>{const u=X-cx,v=Y-cy+10,d=star(u,v,R,a,.46);if(d<1)return d>.93?['#ffffff',1]:d>.85?[GO[2],.9]:d>.68&&d<.72?[CO[2],.6]:null;const h=hyp(u,v);return abs(h-R*.985)<.8?[MI[2],.8]:null}));for(let i=0;i<5;i++){const b=a+i*2*PI/5;gem(S,cx+cos(b)*R,cy-10+sin(b)*R,4.6*g,b,GO,1)}}}
      // the tails, which end in light
      for(const[i,a0,L]of[[0,158,46],[1,126,38]]){const p=[],n=snug?.55:1;for(let j=0;j<=10;j++){const q=j/10,b=(a0+sin(q*5-t*2.6+i*2)*16*q)*rad;p.push([cx+cos(b)*L*q*n-lag*q*1.6,min(38,cy+sin(b)*L*q*n+q*q*3),mix(1.6,3.2,q)*(snug?.7:1)])}S.tube(M.curve(p,3),(q,v,l_)=>{if(q>.9&&abs(v)<(q-.9)*9)return null;return abs(v)>.72?[GO[v<0?3:1],.2]:q>.62&&cyc(q*22,1)<.4?[MI[2],.4]:[CO[clamp(round(1.6-v*.8+sin(q*11-t*2.6)*.8),0,3)],.1]})}
      // the loops: satin that turns over at the ends. Drawn far ones first
      // a loop widens to its end, where the satin is folded back; its folds all run to the knot
      const loop=(a,L,W,i,far)=>{const b=(a+sway(t,2.7,3.4,i)+(a>-90?lag:-lag)*1.2)*rad,len=L*z*open,w=W*z,c=cos(b),s=sin(b),up=c<0?1:-1,R_=far?MI:CO;S.part(S.scan(cx-len-w,cy-len-w,cx+len+w,cy+len+w,(X,Y)=>{const dx=X-cx,dy=Y-cy,v=(-dx*s+dy*c)/w,u=(dx*c+dy*s)/len/(1-.17*pow(abs(v),2)*0+.0)+.13*(1-min(1,v*v));if(u<.1||u>1.04)return null;const h=.13+.87*pow(clamp((u-.1)/.9),.82)-.05*sin(u*8+t*2+i),e=v/h;if(abs(e)>1)return null;
            if(abs(e)>1-1.6/(h*w)||u>1.04-1.8/len)return[GO[e*up>0?3:1],.35];if(u>.9)return[R_[e*up>.1?2:1],0];if(u>.86)return[R_[0],0];
            if(star(X-cx-c*len*.6-s*w*.0,Y-cy-s*len*.6,(far?3:4.6)*z,t*.6+i)<1)return[far?'#ffffff':GO[3],.8];
            const f=sin(e*7.4+i*1.3+sin(t*1.5+i)*.4)*1.15+e*up*.75+(u<.34?-1.1:0),sheen=abs(u-.62-sin(t*.9+i)*.12+e*.1)<.016&&!far;return[sheen?'#ffffff':R_[clamp(round(1.62+f*.9),0,3)],sheen?.6:.12]}))};
      loop(-164,33,11,1,1);loop(-14,32,11,2,1);if(!snug){loop(-103,33,9,5,1);loop(-76,33,9,6,1)}loop(-133,42,18,3);loop(-45,41,18,4);
      const p=1+.08*sin(t*3.2);M.ball(S,cx,cy,4.6*z,4*z,CO);gem(S,cx,cy-.4,6.4*z*p,-PI/2+sway(t,4,.12),GO,.8)},
    front(S){if(snug)return;const t=S.t,T=S.T,[cx,cy]=this.c;M.motes(S,10,2.8,(i,q)=>{const X=cx-34+hash(i,2)*70+sin(q*6+i)*4,Y=cy-26+q*46;return hash(i,4)<.3?[[X,Y,'#ffffff',1],[X+1,Y,GO[2],.6],[X-1,Y,GO[2],.6],[X,Y+1,GO[2],.6],[X,Y-1,GO[2],.6]]:[X,Y,[CO[2],MI[2],GO[2]][i%3],1-q]});
      if(T>1.2&&T<4.6)for(let i=0;i<9;i++){const k=span(T,1.2+i*.27,2.05+i*.27);if(k<=0||k>=1)continue;const X=mix(-6+i*11,-46+i*11,k)+18,Y=mix(-56,40,k);comet(S,X,Y,atan2(96,-40),20,2.4,min(1,(1-k)*5));if(k>.92)M.shock(S,X,37,8,3,.2,CO,.4)}
      if(T>.7&&T<1.6){const k=span(T,.7,1.5);M.shock(S,cx,cy-10,out(k)*56,7,k,CO);S.flash=max(S.flash,.4*(1-span(T,.7,.9)))}}}}});

  // ================= the wand: a comet, caught at the end of a staff =================
  M.weapon('cometwand',{secs:4,small:.6,z:1,sweep:(k,t,x,y)=>k<.16?'#ffffff':k<.36?GO[2]:k<.62?CO[2]:hash(x,y)<.45?MI[2]:null,make(z,snug){return{draw(S,H){const t=S.posed?.6:S.t,T=S.T,F=M.hold(S,H,z,52),up=T<0?0:ease(span(T,.1,.9))*(1-ease(span(T,3,3.7))),[x,y]=F.at(39);this.o=[x,y];this.F=F;
        // the staff: cream lacquer wound with a coral ribbon
        F.draw(-15,29,1.5,(q,d)=>abs(d)>1.3?null:cyc(q-d*1.2,6.4)<2.4?CO[d<0?3:1]:CM[d<-.2?3:d<.7?2:1]);F.draw(-19,-14.6,2.2,(q,d)=>abs(d)<(q+19.4)*.5?GO[d<-.4?3:d<.6?2:1]:null);for(const q of[-10,6.5,25])F.draw(q,q+2.4,2.4,(a,d)=>abs(d)<2.1?GO[d<-.7?3:d<.8?2:1]:null);
        // the tail: five streams of satin and light sweep back from the star
        for(const[i,g,L,w]of[[0,104,30,2.6],[4,-92,25,2.4],[1,122,34,3.2],[3,-112,29,3],[2,150,24,2.6]]){const p=[],s=g>0?1:-1;for(let j=0;j<=8;j++){const q=j/8,b=(F.a+g+s*46*q*q+sway(t,2.4,7,i-q*2.4)*q)*rad,r=(3+L*q*(1+up*.3))*z;p.push([x+cos(b)*r-S.lag*q*1.2,y+sin(b)*r,max(.5,w*z*pow(1-q,.7))])}const c=i%2?CO:i===2?GO:MI;S.tube(M.curve(p,3),(q,v)=>q>.86&&cyc(q*30,1)<.4?null:[abs(v)<.3&&q<.7?'#ffffff':c[clamp(round(2.6-abs(v)*1.2-q*1.1),0,3)],.8*(1-q*.6)],{})}
        M.ball(S,...F.at(29.5),3*z,3*z,CO,(X,Y,l)=>l>.5?['#ffffff',.8]:null);
        if(!snug)S.lamp(x,y,24+16*up,GO[2],.5+.3*up);gem(S,x,y,(10.4+.4*sin(t*4)+up*2.4)*z,F.a*rad+(T<0?sin(t*1.3)*.3:t*.9+ease(span(T,0,1.4))*10*PI),GO,1);if(!snug)M.dots(S,[[x-1,y-1,'#ffffff',1],[x,y-1,'#ffffff',1],[x-1,y,'#ffffff',1]]);
        if(!snug)for(let i=0;i<2;i++){const a=t*2.2+i*PI,l=[];for(let j=0;j<10;j++){const b=a-j*.13;l.push([x+cos(b)*14.5,y+sin(b)*5.5-cos(b)*4,j<2?'#ffffff':i?MI[2]:CO[2],1-j/10])}M.dots(S,l)}
        if(!snug&&cyc(t,2.2)<.36)M.glint(S,...F.at(48.5),'#fff8c8',1)},
      front(S){if(snug)return;const t=S.t,T=S.T,[x,y]=this.o;M.motes(S,8,1.7,(i,q)=>[x+(hash(i,1)-.5)*20-q*6,y+q*24,[GO[2],CO[2],MI[2]][i%3],1-q]);
        if(T<0)return;
        // special: a seal of light opens before the star, and a great comet goes through it, with seven small ones
        const cx=45,cy=8,k=ease(span(T,.35,.95))*(1-ease(span(T,3,3.6))),R=25*k;
        if(R>1){S.lamp(cx,cy,40,CO[2],.6*k);S.air(S.scan(cx-R*.5-1,cy-R-1,cx+R*.5+1,cy+R+1,(X,Y)=>{const u=(X-cx)/.42,v=Y-cy,d=hyp(u,v)/R;if(d>1)return null;const a=atan2(v,u);if(d>.94)return['#ffffff',1];if(d>.8)return cyc(a*12/(2*PI)+T*1.6,1)<.5?[CO[2],.8]:null;if(d>.75)return[GO[2],.9];const e=star(u,v,R*.75,T*1.7,.4);return e<1&&e>.8?[MI[2],1]:null}))}
        if(T>.95&&T<3.3){const l=span(T,1.15,1.9);if(l>0&&l<1)comet(S,mix(cx-6,130,pow(l,.8)),mix(cy,cy-6,l),-.06,58,10,1);for(let i=0;i<7;i++){const q=span(T,1.35+i*.21,1.95+i*.21);if(q>0&&q<1){const a=(i-3)*.17;comet(S,cx+cos(a)*q*80,cy+sin(a)*q*80+sin(q*PI)*(i%2?-9:9),a,24,2.6,min(1,q*6))}}if(l>0&&l<.5){M.shock(S,cx,cy,out(l*2)*34,7,l*2,CO,1);S.flash=max(S.flash,.45*(1-l*3))}}
        if(T<1.1)M.dots(S,Array.from({length:30},(_,i)=>{const q=cyc(T*1.8+hash(i,1),1),a=i*2.4+q*2,d=(1-q)*34;return[x+cos(a)*d,y+sin(a)*d,[GO[2],CO[2],MI[2]][i%3],q]}))}}}});

  // ================= the coat =================
  {const{sew,COAT,at,cuff,guard,legs,flare,clamp:cl}=W0.sewing;
    const top=sew(COAT,(x,y,s)=>y===7?GO[s>1?2:1]:x===5&&y<7?GO[y%3===0?3:1]:y<2&&x>2&&x<8?CO[cl(s,1,3)]:y>8?CO[cl(s,0,2)]:CM[s]);
    M.suit('cometcoat',{secs:4,small:.72,C:{w:CM,p:[CO[0],CO[1],CO[2],CO[3]]},top,wear:{topC:'w',legs:'w',upper:'w',shoe:'p'},
      collar(K,ph){for(const[hip,foot,near]of legs(K)){K.part(K.limb([(hip[0]+foot[0])/2,(hip[1]+foot[1])/2+1.6],[foot[0],foot[1]+1],4.4,near?[CO[0],CO[1],CO[2],CO[3]]:[CO[0],CO[0],CO[1],CO[2]]),1);K.part([-2,-1,0,1,2].map(i=>[round((hip[0]+foot[0])/2)+i,round((hip[1]+foot[1])/2)+1,GO[near?(i<0?3:2):1]]))}
        // two rows of points, like the petals of a star
        flare(K,8,(q,s,j,x)=>{const e=cyc(x,5)-2;return j>7-abs(e)*1.1?null:j>6-abs(e)*1.1?GO[2]:MI[cl(s,0,2)]},3);flare(K,5.6,(q,s,j,x)=>{const e=cyc(x+2,5)-2;return j>5.4-abs(e)?null:j>4.4-abs(e)?GO[3]:CO[cl(s,0,3)]},2);
        at(K,['gGgGgGgGgG'],{g:GO[1],G:GO[2]},11,26,1);
        // the bow at the neck, with a star
        at(K,['CC.....CC','cCCc.cCCc','.cC.G.Cc.','...GWG...','..c.g.c..','.cC...Cc.'],{c:CO[1],C:CO[2],G:GO[2],W:'#ffffff',g:GO[1]},11,16,1)},
      sleeve(K,e,h,ph){cuff(K,e,h,5.8,CM,3.4);cuff(K,e,h,5.4,[CO[0],CO[1],CO[2],CO[3]],1.8);cuff(K,e,h,4.8,GO,.9)},
      make(z,snug){const G=M.glide();return{back(S){G.step(S);if(!snug)M.ground(S,28,(d,a,e,X,Y)=>{const u=cos(a*2*PI)*d,v=sin(a*2*PI)*d,q=star(u,v,.72,S.t*.22-PI/2,.46);if(e(.95)<.62)return[GO[2],.7];if(e(.8)<.6){const s=cyc(a*3-S.t*.16,1);return s<.62?[s>.52?'#ffffff':s>.3?CO[2]:MI[2],.8]:null}if(q<1)return q>.8?[GO[3],.8]:(X+Y)&1?CO[2]:CO[1];return d<.78&&(X+Y)&1?[CO[0],0]:null});const t=S.t,T=S.T,x=S.bx,y=S.by,w=T>=0?1+.5*ease(span(T,.3,1))*(1-ease(span(T,3,3.8))):1;if(!snug)S.lamp(2+x,30+y,28,CO[1],.28);
          // a cape cut like the tail of a comet: stars at the top, light at the hem
          M.cloth(S,[8+x,18+y],[18+x,18+y],snug?17:19,[snug?12:23*w,snug?3:6*w],(u,v,s,X,Y)=>{const f=abs(cyc(u*4,1)-.5)*2,hem=1-.16*f;if(v>hem)return null;if(v>hem-.07)return[GO[3],.6];const e=min(u,1-u)*30;if(e<1.2)return[GO[2],.2];if(v>.7)return[MI[cl(s,1,3)],.3];if(v>.56)return(X+Y)&1?[MI[2],.2]:[CO[cl(s,1,3)],0];const h=hash(floor(u*13),floor(v*9));if(h>.86&&v>.12)return['#ffffff',.7];return CO[v<.1?3:s]},{z:snug?.6:1,seed:7});
          if(!snug&&T>=.25&&T<3.6){const g=ease(span(T,.25,.8))*(1-ease(span(T,3,3.6))),R=30*g;S.air(S.scan(14-R,36-R*.3,14+R,36+R*.3,(X,Y)=>{const u=X-14-x,v=(Y-36)/.27,d=hyp(u,v)/max(1,R);if(d>1||Y>40)return null;if(d>.92)return['#ffffff',1];const q=star(u,v,R*.9,T*1.2,.42);return q<1&&q>.76?[GO[2],.9]:d>.76&&d<.82?[CO[2],.8]:null}))}},
        front(S){if(snug)return;const t=S.t,T=S.T,x=S.bx,y=S.by;M.motes(S,5,2.4,(i,q)=>[-8+hash(i,2)*40+x,38-q*24,[GO[2],CO[2],MI[2]][i%3],1-q]);
          if(T<0)return;
          // special: ribbons of light wind up from the ground round the wearer, then burst into stars
          const up=ease(span(T,.3,1.7)),off=ease(span(T,1.7,2.1));if(T>.3&&off<1)for(const j of[0,1]){const l=[];for(let i=0;i<150;i++){const q=i/150*up,a=q*4.6*PI*2*.55+j*PI+T*5,Y=40-q*56,r=17-q*5+off*34;if(sin(a)<-.1&&Y>-3)continue;const c=j?MI:CO,X=14+x+cos(a)*r;for(let d=-1;d<2;d++)l.push([X,Y+sin(a)*r*.24+d*1.1,d<0?'#ffffff':c[d?1:2],1-off])}M.dots(S,l)}
          if(T>1.7&&T<3.4){const k=span(T,1.7,2.6);M.shock(S,14+x,14+y,out(k)*52,8,k,CO);S.flash=max(S.flash,.45*(1-span(T,1.7,1.95)));for(let i=0;i<14;i++){const q=span(T,1.7,2.8+hash(i,1)*.6);if(q>0&&q<1){const a=i*2*PI/14+.2,r=out(q)*(40+18*hash(i,2));gem(S,14+x+cos(a)*r,14+y+sin(a)*r*.86+q*q*16,(4.8-q*3.6)*(1+hash(i,4)*.4),T*4+i,[GO,CO,MI][i%3],1,{sep:0,bare:1})}}}}}}})}

  // ================= the bow for the hair, and a star of gold over the forehead =================
  M.hat('cometbow',(S,n)=>{const o=[];for(let x=2;x<=18;x++){const y=round(1.4-1.4*sin((x-2)/16*PI));o.push([x,y,GO[3]],[x,y+1,GO[1]])}S.part(o,1);
      const w=[0,1,0,-1][n],lp=(a,L,W,u0)=>{const c=cos(a*rad),s=sin(a*rad);S.part(M.fill(-12,-20,22,8,(x,y)=>{const dx=x-4,dy=y+2.6,v=(-dx*s+dy*c)/W,u=(dx*c+dy*s)/L+.14*(1-min(1,v*v));if(u<.08||u>1.05)return null;const h=.18+.82*u,e=v/h,q=e*(c<0?1:-1);if(abs(e)>1)return null;return abs(e)>.76||u>.92?GO[q>0?3:1]:u>.78?CO[q>0?2:1]:u>.7?CO[0]:CO[clamp(round(1.7+q*1.1+sin(e*5+u0)*.6),1,3)]}),1)};
      lp(-172+w*2,12.4,6.4,0);lp(-14-w*2,13,6.6,2);
      for(const[x0,d]of[[1,-1],[5,1]])for(let i=0;i<7;i++)S.part([0,1,2].map(j=>[x0+d*floor(i*.4)+j-(d<0?2:0)+(i>4?w*d:0),-2+i,j===(d<0?0:2)?GO[2]:CO[i>4&&j===1?1:2]]),0);
      S.part(M.fill(-1,-10,9,0,(x,y)=>{const q=star(x-4,y+3.4,4.9,-PI/2+w*.12,.52);return q>1?null:(x-4)*.5+(y+3.4)*.8<-.6?GO[3]:(x-4)*.5+(y+3.4)*.8<1?GO[2]:GO[1]}),1);S.part([[4,-4,'#ffffff'],[3,-3,'#ffffff']]);
      S.part([[13,-2,GO[3]],[12,-1,GO[3]],[13,-1,'#ffffff'],[14,-1,GO[2]],[11,0,GO[2]],[12,0,GO[3]],[13,0,GO[2]],[14,0,GO[2]],[15,0,GO[1]],[12,1,GO[1]],[14,1,GO[0]],[13,2,n%2?MI[3]:MI[2]],[13,3,MI[1]]],1)});
})();
