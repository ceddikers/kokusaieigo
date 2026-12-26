'use strict';
// The final form of a mythic weapon attacks in a way of its own: a black hole opens, swords rain, a comet falls. Two sizes: the quick one for the hits the
// student lands while thinking (attack), the great one for a right answer (word). The other pieces in their final form send their companions along.
// Drawn in the fight picture (js/fight-art.js, Stage.frame): u is the time since the hit lands (20 a second, less than 0 before it), big is the great one.
const MythBlows=(()=>{
  const{PI,clamp,mix,ease,out,noise,hash,turn}=LegendArt,A=MythAwake,{sin,cos,abs,hypot:hyp,floor,round,ceil,max,min,atan2,sqrt,pow}=Math,W='#ffffff',cyc=(n,m=1)=>(n%m+m)%m,span=(u,a,b)=>clamp((u-a)/(b-a));
  const L=k=>A.SETS[k].light,LAND={attack:5,word:10};
  // ---- tools. c: {p the pen, G the ground, X Y the middle of the monster, H where the student stands, hand (of the newest move only), and the fight's own effects}
  const mote=(c,k,t,i,a,z,x,y)=>{for(const[u,v,q]of A.MOTE[k](t,i,a,z))c.p(x+u,y+v,q)};
  // a cut: a long thin leaf of light through (x,y). It opens at once and closes slowly
  const cut=(c,u,x,y,deg,len,w,r,life=7)=>{if(u<0||u>=life)return;const a=deg*PI/180,ca=cos(a),sa=sin(a),go=min(1,(u+1)/1.6),h=w*(1-pow(u/life,1.4));
    for(let s=-len/2;s<=len/2;s+=.6){const q=s/len+.5;if(q>go)break;const e=h*pow(sin(PI*q),.8);for(let d=-e;d<=e;d+=.7){const f=abs(d)/max(.6,e);if(u>life*.55&&hash(round(s),round(d*3))<(u/life-.5)*1.5)continue;c.p(x+ca*s-sa*d,y+sa*s+ca*d,r[f<.45?3:f<.78?2:1])}}};
  // lightning from the sky
  const bolt=(c,u,x0,x1,r,seed=1,w=2)=>{if(u<0||u>4)return;let x=x0;const n=11,y1=c.G+1;for(let i=0;i<n;i++){const y=y1*i/n,nx=i===n-1?x1:mix(x0,x1,(i+1)/n)+(hash(i,seed+floor(u))-.5)*20;for(let q=0;q<=1;q+=.08){const X=mix(x,nx,q),Y=y+q*y1/n;for(let d=-w;d<=w;d++){if(u>2&&(round(X)+round(Y)+d)%2)continue;c.p(X+d,Y,r[abs(d)>=w?1:abs(d)>=w-1&&w>1?2:3])}}x=nx}};
  // a ball of light, ragged at its edge
  const glow=(c,x,y,r,q,t=0)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=hyp(i,j)/r+noise(i*.5+t,j*.5-t)*.28-.1;if(d<=1)c.p(x+i,y+j,q[d<.5?3:d<.78?2:1])}};
  // lines that are drawn into the point (x,y)
  const pull=(c,u,x,y,n,R,q,twist=1.6)=>{for(let i=0;i<n;i++){const s=cyc(u*.17+hash(i,3)),a=i*2.4+s*twist,l=2+s*4;for(let b=0;b<l;b++){const e=(1-s)*R+b;c.p(x+cos(a-b*.05)*e,y+sin(a-b*.05)*e*.85,q[s>.6?3:s>.3?2:1])}}};
  const fly=(c,u,n,f)=>{for(let i=0;i<n;i++)f(i,u,hash(i,51),hash(i,52),hash(i,53))};

  // ---- how the student stands. A list replaces the usual move; without one it is the usual swing or dash
  const aim={body:[2,1],hand:[22,23],farHand:[26,23],blade:-2,near:[-3,0],far:[4,0],face:'shout'},lift={body:[0,0],hand:[21,15],blade:-78,farHand:[25,16],near:[-1,0],far:[2,0],face:'shout'},
    push={body:[4,1],hand:[27,20],blade:-20,near:[-3,0],far:[7,0],farHand:[26,22],cape:4,face:'shout'},wind={body:[-3,2],hand:[8,20],blade:-150,behind:true,near:[-3,0],far:[1,0],farHand:[22,24],cape:-1,face:'shout'},done={body:[3,1],hand:[22,25],blade:-20,near:[-1,0],far:[4,0]};
  const fast=(a,b,n=7)=>[[wind,1],[a,4],[b,n],[done,3],[{},2]],slow=(a,b,n=14)=>[[wind,2],[a,8],[b,n],[done,5],[{},5]];

  // a skull of light: the top part and the jaw apart, o how far they are open. z: half its width
  const skull=(c,x,y,z,o,q,on)=>{const n=ceil(z*1.35);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const u=i/z,v=j/z,X=round(x)+i,Y0=round(y)+j;if(!on(X,Y0))continue;let k=null;
      const top=hyp(u*1.02,(v+.42)/.86)<1&&v<.34,cheek=v>=.1&&v<.52&&abs(u)<.62-(v-.1)*.35,jaw=v>=.52&&v<1.06&&abs(u)<.56-pow(max(0,v-.62),2)*1.4;
      if(top||cheek){const l=-u*.5-(v+.42)*.75,ex=hyp((abs(u)-.42)/.27,(v+.12+abs(u)*.1)/.27),nose=abs(u)<.11+(v-.1)*.35&&v>.1&&v<.3;k=ex<1?(hyp((abs(u)-.4)/.09,(v+.1)/.1)<1?3:-1):ex<1.22?1:nose?-1:v>.4&&cyc(u*5.5+.5)<.2?-1:l>.42?3:l>-.1?2:1;c.p(X,Y0-round(o),k<0?'#04211c':q[k])}
      else if(jaw){k=v<.68&&cyc(u*5.5+.5)<.2?-1:v<.68?3:u<-.15?2:1;c.p(X,Y0+round(o*.8),k<0?'#04211c':q[k])}}};
  // a tiger's head of light, z half its width
  const tiger=(c,x,y,z,q,on=()=>true)=>{const n=ceil(z*1.15);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const u=i/z,v=j/z,a=abs(u);if(!on(round(x+i),round(y+j)))continue;
      const ear=hyp((a-.68)/.27,(v+.72)/.3)<1,head=hyp(a/.98,(v+.02)/.84)<1+.07*sin(atan2(v,a)*17)*(a>.6?1:0),chin=a<.5&&v>.5&&v<1;if(!ear&&!head&&!chin)continue;let k=v<-.35?2:a>.72?1:2;
      if(ear&&!head)k=hyp((a-.68)/.13,(v+.7)/.16)<1?0:2;
      if(v<-.25&&(a<.06||abs(a-.24-(v+.5)*.12)<.055&&v>-.72||abs(a-.44)<.05&&v>-.62))k=-1; // the stripes of the brow and the cheeks
      if(a>.62&&v>-.3&&abs(cyc(v*3.6+a*1.4)-.5)<.17)k=-1;
      const ey=v+.14-(a-.34)*-.42;if(hyp((a-.38)/.21,ey/.105)<1)k=a>.3&&a<.44?-1:4;else if(abs(ey+.13)<.05&&a>.14&&a<.62)k=-1; // slanted eyes under heavy brows
      if(hyp(a/.4,(v-.3)/.22)<1)k=3;if(a<.13&&v>.08&&v<.2)k=-1; // muzzle and nose
      if(a<.36-(v-.45)*.25&&v>.42&&v<.88)k=(a>.17&&a<.28&&(v<.42+.26-(abs(a-.225))*3||v>.88-.2+abs(a-.225)*3))?3:v>.6&&a<.14?5:-1; // the roar
      c.p(x+i,y+j,k<0?'#062a1c':k===4?'#ffe07c':k===5?'#d8344c':q[k])}};
  const BLOW={
    // a black hole opens where the sword points, swallows the light round it, and closes with a flash
    horizonblade:{set:'void',fx(c,u,big){const{X,Y}=c,q=L('void'),R=big?21:14,E=big?9:6,g=u<-4?0:u<1?ease((u+4)/5):u<E?1+.05*sin(u*2):1-(u-E)/2,r=R*max(0,g);
        if(u>-5&&u<E)pull(c,u+9,X,Y,big?40:24,R*3.1,q,2.4);
        if(r>1)for(let j=-r*1.7;j<=r*1.7;j++)for(let i=-r*2.7;i<=r*2.7;i++){const a=i*.97-j*.24,b=i*.24+j*.97,d=hyp(a,b),e=hyp(a,b*7),h=d/r,flow=noise(cos(atan2(b,a)-u*.5)*3+9,h*5),lane=noise(a*.22-u*1.5*Math.sign(b+.01),b*1.3+4);
            if(e>r*1.02&&e<r*2.6&&(b>-.6||d>r)){const k=(e/r-1.02)/1.58;if(lane>k*.72){c.p(X+i,Y+j,q[k<.24?3:k<.55?2:k<.85?1:0]);continue}}if(h<=1)c.p(X+i,Y+j,'#06020d');else if(h<1.1)c.p(X+i,Y+j,W);else if(h<1.5&&flow>(h-1.1)*1.7)c.p(X+i,Y+j,q[h<1.22?3:h<1.34?2:1])}
        const f=u-E-1;if(f>=0&&f<7){const l=(big?74:48)*(1-f/7);for(let i=-l;i<=l;i++){const w=1.8*(1-abs(i)/l);for(let d=-w;d<=w;d++){c.p(X+i,Y+d,abs(d)<.8?W:q[2]);c.p(X+d,Y+i*.62,abs(d)<.8?W:q[2])}}}c.star(c.p,f,X,Y,big?22:14,q);c.ring(c.p,f,X,Y,6,big?64:42,q,.9,8);c.bits(c.p,f,X,Y,big?30:16,q,{sp:4,up:2,seed:8})}},
    // the cut of a scythe as big as a house; a right answer also brings the skull it belongs to, and it bites
    soulscythe:{set:'reaper',fx(c,u,big){const{X,Y,G}=c,q=L('reaper');c.slash(c.p,u+1,{x:X-10,y:Y-4,r:big?48:38,w:big?17:13,from:-160,to:74,c:q,sweep:2,life:8});if(big)c.slash(c.p,u-5,{x:X+6,y:Y,r:42,w:13,from:-20,to:-230,c:q,sweep:2,life:7});
        if(big&&u>-8&&u<9){const s=u<0?pow(clamp((u+8)/8),2):1,o=20*(1-s)+(u<2?0:1.5);skull(c,X,Y,25,o,q,(i,j)=>u>=5?(i+j+floor(u))%2===0:u>-5||(i+j)%2===0)}
        c.star(c.p,u,X-4,Y,big?20:12,q);fly(c,u,big?8:4,(i,k,a,b)=>{const v=k-1-a*3;if(v<0||v>15||v>11&&floor(v)%2)return;mote(c,'reaper',k*.05+i,i,-PI/2,big?1.2:1,X-22+b*44+sin(v*.5+i)*4,Y+6-v*(2.4+a*1.6))})}},
    // the hands of a great clock spin back to twelve, and the hour strikes
    hourhand:{set:'eon',under(c,u,big){const{X,Y}=c,q=L('eon'),R=big?36:26,e=u<-6?0:u<0?out((u+6)/5):1,f=max(0,u-4)/(big?11:8);if(e<=0||f>=1)return;const S=['#454f82','#8c9ad0','#dce6ff',W];
        for(let i=0;i<12;i++){const a0=i*PI/6,m=a0+PI/12,o=f*R*1.2,ox=cos(m)*o,oy=sin(m)*o+f*f*18;for(let b=0;b<PI/6;b+=.012){const a=a0+b-PI/2;for(let d=0;d<3.4;d+=.8){if(f>.4&&hash(floor(b*40),i)<(f-.4)*1.7)continue;c.p(X+ox+cos(a)*(R*e-d),Y+oy+sin(a)*(R*e-d),S[d<.9?3:d<2.2?2:1])}}
          for(let d=5;d<(i%3?8:11);d+=.7)for(let w=0;w<2;w++)c.p(X+ox+cos(a0-PI/2)*(R*e-d)+w,Y+oy+sin(a0-PI/2)*(R*e-d),q[2])}
        if(!f)for(const[v,l,w]of[[.95,.82,1.5],[.31,.55,2]]){const a=u<0?-PI/2+u*u*v*.35:-PI/2;for(let s=-4;s<R*l*e;s+=.6)for(let d=-w;d<=w;d+=.8)c.p(X+cos(a)*s-sin(a)*d,Y+sin(a)*s+cos(a)*d,abs(d)<.8?W:q[2])}},
      fx(c,u,big){const{X,Y,G}=c,q=L('eon');if(u>=0&&u<7){const w=(big?6:4)*(1-u/7);for(let y=-20;y<=G+2;y++)for(let d=-w;d<=w;d++)if(u<4||hash(y,floor(d))>.4)c.p(X+d,y,abs(d)<w*.45?W:abs(d)<w*.8?q[2]:q[1])}if(big)cut(c,u-3,X,Y,-14,120,5,q);
        c.star(c.p,u,X,Y,big?21:14,q);c.ring(c.p,u,X,G+1,8,big?64:44,q);fly(c,u,big?9:5,(i,k,a,b)=>{const v=k-1;if(v<0||v>13)return;const s=(a-.5)*7;mote(c,'eon',k*.2+i,i,0,.8+b*.6,X+s*v,Y-4-v*(3.5+b*2)+v*v*.42)})}},
    // swords out of the sky, one after another, and then the thunder they carry
    bladeking:{set:'blade',fx(c,u,big){const{X,G}=c,q=L('blade'),n=big?6:4,E=big?9:7,AT=big?[-3,1,-1,2,-2,0]:[-1,1,0,2],drop=(x,at,a,z,i,deep)=>{const v=u-at;if(v<-4||u>E+3||u>E&&(i+floor(u))%2)return;const L0=z*5.2,ty=G+deep-L0*sin(a),y=v<0?ty+v*32:ty+(v<1?2:0),X0=x-cos(a)*L0;
            if(v<0)for(let s=-1;s<=1;s++)for(let l=0;l<26;l++)c.p(X0-cos(a)*(z*5+l)+s*z*.8,y-sin(a)*(z*5+l),q[s?1:2]);mote(c,'blade',0,i,a,z,X0,y);c.puff(c.p,v,x,G,z>4?12:6,['#7f9ccf','#bcd2ee','#e6f1ff',W],i);c.star(c.p,v,x,G-4,z>4?16:8,q)};
          for(let i=0;i<n;i++){const s=(i-(n-1)/2)/((n-1)/2);drop(X+s*(big?46:30),AT[i],PI/2-s*.34+(hash(i,8)-.5)*.16,(big?3:2.7)+hash(i,9)*.6,i,3)}
          if(big)drop(X,E-2,PI/2+.06,6.4,9,6);
        bolt(c,u-E,X-24,X,q,4,big?3:2);if(big)bolt(c,u-E-2,X+30,X+3,q,8,2);c.star(c.p,u-E,X,G-22,big?26:15,q);c.ring(c.p,u-E,X,G+1,8,big?74:46,q);c.bits(c.p,u-E,X,G-20,big?36:18,q,{sp:4.6,up:3,seed:4})}},
    // day and night cross: a golden cut, a violet cut, and the feathers of both
    duskblade:{set:'dusk',under(c,u,big){if(!big||u<-7||u>13)return;const{X,Y}=c,e=u<0?out((u+7)/7):1,f=max(0,u-9)/4;for(const s of[-1,1])for(let i=0;i<7;i++){const a=(-90+s*(14+i*17)*e)*PI/180,r=26+(i%2)*5;if(f&&hash(i,s+4)<f)continue;mote(c,'dusk',0,s<0?0:1,a,3.1-.16*i,X+cos(a)*r+s*4,Y+2+sin(a)*r*.95)}},
      fx(c,u,big){const{X,Y}=c,g=['#d0963a','#ffd466','#fff4c4',W],v=L('dusk'),l=big?116:80,w=big?6.5:4.6;cut(c,u+1,X,Y,40,l,w,g,8);cut(c,u-2,X,Y,-40,l,w,v,8);c.star(c.p,u,X,Y,big?16:11,g);c.star(c.p,u-3,X,Y,big?24:15,v);
        fly(c,u,big?14:8,(i,k,a,b,d)=>{const m=k-3;if(m<0||m>14||m>11&&m%2)return;const h=i*2.4,s=2.2+a*2.6;mote(c,'dusk',0,i,h+m*(b-.5)*.7,1+d*.6,X+cos(h)*s*m*(1.4-m*.035),Y+sin(h)*s*m*.8+m*m*.1)})}},
    // white light goes in, and all its colours come out
    prismblade:{set:'prism',hero:{attack:fast({...aim,blade:-14,body:[0,1]},{...aim,blade:-6}),word:slow({...aim,blade:-20,body:[0,1]},{...aim,blade:-6})},fx(c,u,big){const{X,Y}=c,x0=c.H+88,y0=c.G-22,h=big?3.6:2.4,on=u>-4&&u<(big?9:6);if(on){const s=ease((u+4)/3.5),e=u>3?max(.3,1-(u-3)/(big?7:4)):1;for(let x=x0;x<mix(x0,X-4,s);x++)for(let d=-h*e;d<=h*e;d+=.8)c.p(x,mix(y0,Y,(x-x0)/max(1,X-x0))+d+sin(x*.5+u*2)*.4,abs(d)>h*e*.7?['#c69aff','#7cdcff'][x>>2&1]:W)}
        const C=['#ff5a80','#ff9a48','#ffe04a','#5ae08c','#4ac8f4','#7088ff','#b474ff'],l=(big?92:64)*ease((u+1)/3),f=max(0,u-(big?8:5))/5;if(u>-1&&f<1)for(let i=0;i<7;i++){const a=(-48+i*(big?14:12)+(big?sin(u*.35)*7:0))*PI/180;for(let r=5;r<l;r+=.7){const w=.6+r*(big?.075:.06);for(let d=-w;d<=w;d+=.8){const x=X+cos(a)*r-sin(a)*d,y=Y+sin(a)*r+cos(a)*d;if(r>l*.62&&(round(x)+round(y))%2||hash(round(r),i)<f)continue;c.p(x,y,abs(d)<w*.35?mixW(C[i]):C[i])}}}
        c.star(c.p,u,X,Y,big?20:13,['#c69aff','#ffd4f4','#ffffff',W]);fly(c,u,big?12:7,(i,k,a,b)=>{const m=k-1;if(m<0||m>13)return;const h=-2.6+i*4.2/(big?12:7);mote(c,'prism',0,i,h+m*(a-.5),1.1+b*.9,X+cos(h)*m*(3+a*2),Y+sin(h)*m*(3+b*2)+m*m*.24)})}},
    // the sword folds open and fires
    railblade:{set:'mecha',hero:{attack:[[{...aim,body:[1,1],face:'calm'},2],[aim,3],[{...aim,dx:-4,body:[-1,1],blade:-6,cape:-3},2],[{...aim,dx:-3,body:[0,1],blade:-4},6],[done,2],[{},2]],word:[[{...aim,body:[1,1],face:'calm'},3],[aim,7],[{...aim,dx:-7,body:[-2,2],blade:-7,cape:-4},3],[{...aim,dx:-6,body:[-1,2],blade:-4,cape:-3},11],[done,5],[{},5]]},
      fx(c,u,big){const{X,Y}=c,q=L('mecha'),x0=c.H+(big?88:90),y0=c.G-(u<0?17:20),E=big?12:7,N=big?-9:-5;if(u<0&&u>=N){const s=1-u/N;pull(c,u+20,x0,y0,big?26:16,(big?34:22)*(1.1-s*.4),q,.6);glow(c,x0,y0,1+s*(big?9:6),q,u)}
        if(u>=0&&u<E){const h=(big?11:6.5)*(u<1?.6:u>E-4?(E-u)/4:1);for(let x=x0-4;x<210;x++){const w=h+sin(x*.35-u*3)*1.1+min(0,x-x0)*.9;for(let d=-w;d<=w;d++){const s=abs(d)/max(1,w);c.p(x,y0+d,s<.45?W:s<.66?q[2]:s<.86?q[1]:hash(x+floor(u*7),round(d))>.4?q[0]:null)}}
          for(const k of[0,1,2]){const x=x0+14+cyc(u*9+k*34,100),r=h+4+k%2*3;for(let a=0;a<6.28;a+=.09)c.p(x+cos(a)*r*.32,y0+sin(a)*r,q[sin(a)<0?2:1])}glow(c,x0,y0,h*1.25,q,u);
          fly(c,u,big?18:10,(i,k,a,b)=>{const s=cyc(k*.2+a),h2=-2.4+b*4.8;c.p(X+cos(h2)*s*30,Y+sin(h2)*s*26,q[s<.4?3:2]);c.p(X+cos(h2)*s*30+1,Y+sin(h2)*s*26,q[1])})}
        c.star(c.p,u,X,Y,big?24:15,q);c.ring(c.p,u-1,X,Y,8,big?56:38,q,1,9);for(let i=0;i<(big?5:3);i++)c.puff(c.p,u-E-i,x0-6-i*7,y0-2-i*2,5,['#2c3444','#4c586e','#8492aa','#c4d0e0'],i)}},
    // one stroke, too fast to see. Then the flower opens
    lilyblade:{set:'lily',fx(c,u,big){const{X,Y,G}=c,q=L('lily'),B=big?3:2;if(u>=-1&&u<B)for(let x=-10;x<210;x++){const e=1-abs(x-X)/150;if(hash(x,floor(u)+9)<e)c.p(x,Y+(x-X)*-.16,W)}cut(c,u-B,X,Y,-9,big?190:130,big?6:4,q,6);
        const s=out(span(u,B,B+6)),f=span(u,B+9,B+(big?17:13)),R=(big?37:27)*s;if(s>0&&f<1){const cx=X,cy=Y+8;for(let p=0;p<15;p++){const st=p>7,n=st?7:8,m=st?p-8:p,g=(m-(n-1)/2)/((n-1)/2),a0=-PI/2+g*(st?1.05:1.5),M=R*(st?1.5-abs(g)*.15:1.06+.12*(m%2)),bend=(g||.1)>0?1:-1;let x=cx,y=cy;
            for(let r=0;r<M;r+=.5){const k=r/M,e=a0+bend*k*k*(st?1.25:2.5)*(.55+.45*s);x+=cos(e)*.5;y+=sin(e)*.5;const w=st?.35:(big?2.5:2)*sin(PI*min(1,k*.9+.07))+.35,Y1=y+f*(10+k*14);for(let d=-w;d<=w;d+=.7){const px=x-sin(e)*d,py=Y1+cos(e)*d;if(hash(round(px),round(py))<f*1.25)continue;c.p(px,py,st?q[k>.6?2:1]:q[k>.8?3:d*bend<-w*.25?2:d*bend<w*.45?1:0])}}
            if(st)for(const[i,j]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]])if(f<.6)c.p(x+i,y+f*24+j,i||j?q[2]:W)}glow(c,cx,cy,2+s*2,q,u)}
        c.star(c.p,u-B,X,Y,big?20:13,q);fly(c,u,big?24:12,(i,k,a,b,d)=>{const v=k-B-2-d*4;if(v<0||v>18)return;const x=X-34+a*68+sin(v*.5+i)*5-v*.8,y=min(G+1,Y-24+b*22+v*2);c.p(x,y,q[2]);c.p(x+1,y,q[1]);c.p(x,y+1,q[1]);if(v%4<2)c.p(x+1,y-1,q[3])})}},
    // the orb wakes up: a tiger leaps out of it, and leaves its claws behind
    spiritorb:{set:'ki',hero:{attack:fast({...push,body:[2,1],hand:[25,19]},push),word:slow({...lift,hand:[24,16]},push)},fx(c,u,big){const{X,Y}=c,q=L('ki'),N=big?-7:-4,x0=c.H+50,y0=c.G-30;
        if(u>=N&&u<0){const s=1-u/N,x=mix(x0,X-6,s*s),y=mix(y0,Y,s)-sin(s*PI)*6;for(let i=0;i<22;i++)for(let d=-3;d<=3;d++){const w=3.6*(1-i/22);if(abs(d)<=w)c.p(x-12-i*1.6,y+d*1.8+sin(i*.6-u*2)*2,q[i<6?2:i<14?1:0])}glow(c,x,y,11+s*(big?12:5),[q[0],q[0],q[1],q[2]],u);tiger(c,x,y,8+s*(big?11:6),q)}
        if(u>=0&&u<6&&big)tiger(c,X-2,Y-2,19+u*2.4,q,(i,j)=>u<2||(i+j+floor(u))%2===0);
        const n=big?4:3;for(let i=0;i<n;i++){const o=(i-(n-1)/2)*(big?11:9);cut(c,u-i*.5,X+o,Y+o*.25,62,big?66:46,big?4.5:3.4,q,8)}c.ring(c.p,u,X,Y,8,big?62:42,q,.8,8);c.star(c.p,u,X,Y,big?20:12,q);c.bits(c.p,u,X,Y,big?34:18,q,{sp:4.4,up:2.4,seed:12})}},
    // it leaves the hand, goes through, turns round and comes back
    starshuriken:{set:'shadow',hero:{attack:[[wind,2],[{...push,bare:true},3],[{...push,body:[5,2],bare:true},5],[{...lift,hand:[25,18],bare:true},2],[{...done,blade:-45},3],[{},2]],word:[[wind,4],[{...wind,body:[-5,3]},2],[{...push,bare:true},5],[{...push,body:[5,2],bare:true},7],[{...lift,hand:[25,18],bare:true},3],[{...done,blade:-45},6],[{},6]]},
      fx(c,u,big){const{X,Y}=c,q=L('shadow'),x0=c.H+42,y0=c.G-32,T0=-3,T1=big?11:7,n=big?3:1;for(let i=0;i<n;i++)for(let g=2;g>=0;g--){const v=u-g*.7-i*1.1,s=(v-T0)/(T1-T0);if(s<0||s>1)continue;const a=s*2*PI,far=X+24-x0,off=(i-(n-1)/2)*15,x=x0+far*(1-cos(a))/2,y=mix(y0,Y,sin(PI*s))-sin(a)*-9+(s<.5?1:-1)*sin(a)*5+off*sin(PI*s)-(s>.5?sin((s-.5)*2*PI)*22:0);
            if(g){for(const[j,k,o]of A.MOTE.shadow(v*.05,i,0,i===(n>>1)?3.3:2))if((j+k)%(g+1)===0)c.p(x+j,y+k,q[g===1?1:0])}else mote(c,'shadow',v*.05,i,0,i===(n>>1)?3.3:2,x,y)}
        cut(c,u,X,Y,-6,big?120:86,big?6:4,q);cut(c,u-(big?5:4),X,Y-4,24,big?104:72,big?5:3.4,q);if(big)cut(c,u-3,X,Y,-52,96,5,['#5a0a1c','#a81430','#ff6070',W]);c.star(c.p,u,X,Y,big?20:13,q);c.star(c.p,u-(big?5:4),X,Y-4,big?16:10,q);c.bits(c.p,u,X,Y,big?26:14,q,{sp:3.6,seed:6})}},
    // make a wish, quickly
    cometwand:{set:'comet',hero:{attack:fast(lift,{...push,hand:[26,18],blade:-30}),word:slow(lift,{...push,hand:[26,18],blade:-30})},fx(c,u,big){const{X,Y,G}=c,q=L('comet'),pk=['#8c2464','#ec5a9c','#ffa0c8',W],gd=['#9a5c18','#e2a030','#ffd968',W],fall=(u,x,z,l)=>{const N=-6;if(u<N||u>5)return;const s=min(1,(u-N)/-N),X0=x-92,Y0=-46,px=mix(X0,x,s),py=mix(Y0,G-12,s),a=atan2(G-12-Y0,x-X0);
            for(let i=3;i<l;i++){const e=i/l,gone=max(0,u)/5;if(e<gone||u>0&&hash(i,3)<gone*.8)continue;for(const[o,r]of[[-1,pk],[0,gd],[1,q]]){const w=z*1.3*(1-e*.75),m=o*z*2.5*(1-e*.35)+sin(i*.22-u)*z*e*2.4;for(let d=-w;d<=w;d+=.8)c.p(px-cos(a)*i-sin(a)*(m+d),py-sin(a)*i+cos(a)*(m+d),r[e<.12?3:abs(d)<w*.5?2:1])}}
            if(u<=1)mote(c,'comet',u*.1,0,a,z,px,py)};
        if(big)for(let i=0;i<4;i++){const x=X-34+i*23;fall(u-2-i*1.4,x,1.5,34);c.star(c.p,u-2-i*1.4,x,G-12,9,gd)}fall(u,X,big?3.6:2.7,big?78:58);
        const s=u/9;if(u>=0&&s<1){const R=(big?52:34)*out(s);for(let a=0;a<6.283;a+=.012){const t=(1-abs(cyc(a*5/6.283+.75)-.5)*2)*.6283,r=R*.42*.5878/(sin(t)+.42*sin(.6283-t));for(let d=0;d<4*(1-s)+1;d+=.8)if(s<.45||hash(floor(a*14),2)>(s-.4)*1.6)c.p(X+cos(a)*(r-d),Y+sin(a)*(r-d),gd[d<1?3:2])}}
        c.star(c.p,u,X,Y,big?24:15,gd);c.ring(c.p,u,X,G+1,8,big?70:46,q);fly(c,u,big?11:6,(i,k,a,b)=>{const v=k-1;if(v<0||v>17||v>13&&v%2)return;const h=(a-.5)*8,y=Y-v*(4+b*3)+v*v*.55,g=G-3,yy=y>g?g-abs(sin((v-8)*.7))*5:y;const t=A.spin(3.4,v*.4+i,1,(m,n)=>{const d=hyp(m,n),e=abs(cyc(atan2(n,m)*5/6.283+.25)-.5)*2;return d<1.4+2*e*e?(i%3?gd[2]:i%2?pk[2]:q[2]):null});for(const[m,n,o]of t)c.p(X+h*v+m,yy+n,o)})}},
    // the storm carries the charms to the monster, they close the circle, and the sky answers
    stormfan:{set:'charm',hero:{attack:fast({...wind,hand:[9,17]},{...push,blade:10}),word:slow({...wind,hand:[9,15],body:[-4,2]},{...push,blade:10})},fx(c,u,big){const{X,Y,G}=c,q=L('charm'),n=big?8:5,x0=c.H+50;
        for(let i=0;i<(big?5:3);i++){const s=(u+5-i*1.2)/8;if(s<0||s>1)continue;const cx=mix(x0,X+20,s),r=12+s*(big?24:16);for(let a=-1.15;a<=1.15;a+=.03){const w=2.6*cos(a*1.3)*(1-s*.5);for(let d=0;d<w;d+=.8)if(hash(floor(a*9),i)>s*.75)c.p(cx+cos(a)*r-d,Y+sin(a)*r*1.1,q[d<.8?3:2])}}
        const E=big?11:7;fly(c,u,n,(i,k,h)=>{const s=(k+5-i*.25)/5;if(s<0||k>E)return;const a=i*2*PI/n+k*.24,R=big?31:23,tx=X+cos(a)*R,ty=Y+sin(a)*R*.42;if(s<1)mote(c,'charm',k*.1,i,0,1.1,mix(x0,tx,s),mix(G-30,ty,s)-sin(s*PI)*18);else mote(c,'charm',k*.1,i,0,big?1.5:1.2,tx,ty)});
        if(u>0&&u<E)for(let a=0;a<6.283;a+=.03){const R=big?31:23;if(cyc(a*4-u*.8)<.55)c.p(X+cos(a)*R,Y+sin(a)*R*.42,q[2])}
        bolt(c,u,X-16,X,q,2,big?3:2);if(big){bolt(c,u-4,X+30,X+8,q,7,2);bolt(c,u-8,X-40,X-6,q,11,3)}c.star(c.p,u,X,Y,big?22:14,q);if(big){c.star(c.p,u-4,X+8,Y,14,q);c.star(c.p,u-8,X-4,Y,20,q)}c.ring(c.p,u,X,G+1,8,big?64:42,q);
        fly(c,u,big?9:5,(i,k,a,b)=>{const v=k-E+3-a*2;if(v<0||v>9)return;const x=X-26+i*52/((big?9:5)-1),h=(8+b*9)*sin(PI*min(1,(v+1)/10));for(let y=0;y<h;y++){const w=(1-y/h)*3.4;for(let d=-w;d<=w;d++)c.p(x+d+sin(y*.5+k*1.3+i)*1.2,G+1-y,q[abs(d)<w*.35?3:abs(d)<w*.7?2:1])}})}},
  };
  const mixW=c=>c; // the heart of a ray keeps its colour
  // the companions of the other pieces fly along: where they start, for each piece
  const FROM={back:[[2,-62],[34,-68],[-6,-44],[50,-58]],outfit:[[44,-14],[2,-10]],hat:[[30,-58]],face:[[44,-40]],pet:[[4,-20],[16,-26]]};
  function volley(c,u,big,with_){let n=0;for(const[part,set]of with_)for(const[i,[dx,dy]]of FROM[part].slice(0,big?4:part==='back'?2:1).entries()){const at=-3+n++*.9,s=(u-at)/6;if(s<0)continue;const q=set.light,y1=c.Y-10+hash(n,5)*20,x1=c.X-8+hash(n,6)*14;if(s<1){const x=mix(c.H+dx,x1,s*s*(1.6-.6*s)),y=mix(c.G+dy,y1,s)-sin(PI*s)*(10+n%3*7);for(let k=1;k<7;k++){const e=max(0,s-k*.035),X=mix(c.H+dx,x1,e*e*(1.6-.6*e)),Y=mix(c.G+dy,y1,e)-sin(PI*e)*(10+n%3*7);c.p(X,Y,q[k<3?2:1]);c.p(X,Y+1,q[1])}mote(c,set.key,u*.05,i,0,1.25,x,y)}else{const v=u-at-6;c.star(c.p,v,x1,y1,8,q);c.bits(c.p,v,x1,y1,5,q,{sp:2.4,seed:n,life:8})}}}
  const kept=new Map();
  // the blow of a look, or null: {hero(move), under(c,k,move), fx(c,k,move), own: a new attack takes the place of the usual one}
  function of(look){if(!look||!look.evo||!look.evo.includes('3'))return null;const id=look.evo+[look.outfit,look.hat,look.back,look.weapon,look.face,look.pet];let o=kept.get(id);if(o!==undefined)return o;
    const lv=A.levels(look)||{},w=lv.weapon&&lv.weapon[0]>2?BLOW[look.weapon]:null,with_=['back','pet','hat','outfit','face'].filter(p=>lv[p]&&lv[p][0]>2).map(p=>[p,lv[p][1]]);
    o=w||with_.length?{own:!!w,hero:m=>w&&w.hero&&w.hero[m]||null,under(c,k,m){if(w&&w.under&&k-LAND[m]<20)w.under(c,k-LAND[m],m==='word')},fx(c,k,m){const u=k-LAND[m];if(u>24)return;if(w)w.fx(c,u,m==='word');volley(c,u,m==='word',with_)}}:null;
    if(kept.size>100)kept.clear();kept.set(id,o);return o}
  return{of,BLOW,LAND};
})();
if(typeof module!=='undefined')globalThis.MythBlows=MythBlows;
