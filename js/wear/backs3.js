'use strict';
// shop pieces, second collection (js/unlocks.js prices them): backs, drawn like js/wear/backs2.js.
// Each piece plots itself behind the body from the pose; loose parts lag with pose.cape, and move with a number taken from the pose.
(()=>{
  const rad=Math.PI/180,round=Math.round,S=Math.sin,C=Math.cos,abs=Math.abs,hyp=Math.hypot,put=WARDROBE.put;
  const scan=(x0,y0,x1,y1,f)=>{const o=[];for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return o};
  const lag=P=>Math.max(-4,Math.min(7,P.cape));
  // later pixels win, so several shapes become one part
  const layer=l=>{const m=new Map();for(const q of l.flat())m.set(q[0]+','+q[1],q);return[...m.values()]};
  // a shape along an axis from o at angle a: f(u along, v across, x, y) gives a colour or nothing
  const along=(o,a,len,w,f)=>{const c=C(a*rad),s=S(a*rad),n=len+w+1;return scan(o[0]-n,o[1]-n,o[0]+n,o[1]+n,(x,y)=>{const dx=x-o[0],dy=y-o[1];return f(dx*c+dy*s,-dx*s+dy*c,x,y)})};
  // a number that changes from picture to picture of a move, for flicker and flutter
  const tick=K=>round(K.P.cape*3+K.by*2+K.bx+K.P.near[0]+K.P.far[1]*2+K.P.hand[1]+(K.P.face==='blink'?1:0));
  const cyc=(n,m)=>(n%m+m)%m;
  // a thin unbroken string along a curve from a through c to b
  const string=(a,c,b,col)=>{const m=new Map();for(let i=0;i<=60;i++){const t=i/60,x=round((1-t)*(1-t)*a[0]+2*t*(1-t)*c[0]+t*t*b[0]),y=round((1-t)*(1-t)*a[1]+2*t*(1-t)*c[1]+t*t*b[1]);m.set(x+','+y,[x,y,typeof col==='function'?col(t):col])}return[...m.values()]};
  // a four-pointed twinkle
  const star=(x,y,c,big)=>{x=round(x);y=round(y);return[[x,y,'#ffffff'],[x-1,y,c],[x+1,y,c],[x,y-1,c],[x,y+1,c],...(big?[[x-2,y,c],[x+2,y,c],[x,y-2,c],[x,y+2,c]]:[])]};
  // soft noise, 0 to 1, for clouds
  const rnd=(x,y)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  const soft=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,u=f*f*(3-2*f),v=g*g*(3-2*g);return(rnd(a,b)*(1-u)+rnd(a+1,b)*u)*(1-v)+(rnd(a,b+1)*(1-u)+rnd(a+1,b+1)*u)*v};

  WARDROBE.backTools={scan,lag,layer,along,tick,cyc,string,star,rnd,soft}; // for js/wear/backs4.js

  Object.assign(WARDROBE.backs,{
    // a big golden toy key in the back: it turns as you move, so its two round loops open and close
    windupkey(K){const{bx,by}=K,t=tick(K),c=[1,.84,.46,.84][cyc(t,4)],X=0+bx,Y=25+by,g=['#7a4a12','#c0811f','#f2bf3f','#ffe88f','#fffbe0'];
      K.part(scan(X,Y-2,X+11,Y+2,(x,y)=>x>X+7?(abs(y-Y)<=2?[g[3],g[2],g[2],g[1],g[0]][y-Y+2]:null):abs(y-Y)<=1?[g[3],g[2],g[1]][y-Y+1]:null),1); // the shaft and its collar
      K.part(scan(X-6,Y-13,X+6,Y+13,(x,y)=>{const dx=x-X,v=(y-Y)/c,a=abs(v),r=hyp(dx/5.1,(a-6.3)/5.6),hole=hyp((dx+.2)/2.2,(a-7)/2.6);
        if(!(r<=1&&hole>1||hyp(dx/3.2,v/3.4)<=1))return null;
        if(hyp(dx,y-Y)<1.2)return'#a8323c'; // the red pin in the middle
        const l=-dx*.55/5.1-(v>0?a-6.3:6.3-a)*.8/5.6; // light from the upper left, on each loop
        if(hole<1.45&&r<=1)return l>.1?g[0]:g[3];return l>.62?g[4]:l>.2?g[3]:l>-.35?g[2]:g[1]}),1);
      // turning marks
      if(c<1)K.part([[X-6,Y-8],[X-7,Y-7],[X-7,Y-6],[X-6,Y+8],[X-7,Y+7],[X-7,Y+6]].map(([x,y])=>[x,y,'#fff6b8']))},

    // a rod bent by the fish of a lifetime: a red sea bream, which means good luck
    fishingrod(K){const{bx,by}=K,l=lag(K.P),t=tick(K),sw=l*3+[0,4,0,-4][cyc(t,4)],tip=[Math.max(-8.5,-5+bx-l*.4),-3+by*1+max0(l)*.5],m=[tip[0]-sw*.05,tip[1]+8];
      K.part(string([15+bx,35+by],[5+bx,-3+by],tip,q=>q<.16?'#3a2a22':q<.3?(cyc(round(q*40),2)?'#d9a45a':'#8a5a26'):cyc(round(q*30),7)===0?'#ffd34a':q<.6?'#2f7fd0':'#8fd0ff').flatMap(([x,y,c],i,a)=>i<a.length*.62?[[x,y,c],[x+1,y,c==='#2f7fd0'?'#1d4f8a':c]]:[[x,y,c]]),1);
      // the reel
      K.part(put(['.sS.','sSWk','ssSk','.kk.'],{s:'#7d84a8',S:'#b4bcd8',W:'#ffffff',k:'#3b4560'},8+bx,17+by),1);
      K.part(string(tip,[tip[0],tip[1]+4],m,'#f2f6fc'));
      const r=['#8a1a2e','#cf2f3f','#ff6458','#ffab8f'],bl='#ffe6d6';
      K.part(along(m,90+sw,20,8,(u,v)=>{const q=u/14.5,h=5.4*Math.pow(S(Math.PI*Math.pow(Math.max(0,Math.min(1,q)),.62)),.75);
        if(u>=0&&u<=14&&abs(v)<=h){if(hyp(u-3.6,v+1)<.75)return'#1c1430';if(hyp(u-3.6,v+1)<1.7)return'#ffffff';if(u<1.1)return r[1];
          if(abs(u-6-abs(v+.4)*-.5)<.55&&abs(v)<h-.8)return r[0]; // gill
          if(v>h*.45)return bl;if(u>7&&v<1&&cyc(round(u)*2+round(v)*3,7)===0)return'#7fd8ff';return v<-h*.45?r[3]:v<h*.1?r[2]:r[1]}
        if(u>=5&&u<=12.5&&v<0&&v>=-h-2.3+abs(u-8)*.25)return cyc(round(u),2)?r[1]:r[0]; // back fin
        if(u>=8&&u<=11&&v>0&&v<=h+1.8)return r[1];
        if(u>13&&u<=19&&abs(v)<=.9+(u-13)*.85&&!(u>16.5&&abs(v)<(u-16.5)*1.1))return cyc(round(v+20),2)?r[2]:r[1]}),1); // tail
      K.part([[round(m[0]),round(m[1]),'#ffffff'],[round(m[0])-1,round(m[1]),'#b4bcd8']])},

    // a giant shrimp sushi strapped on, with a happy face on the rice
    bigsushi(K){const{bx,by}=K,l=lag(K.P),t=tick(K),o=[Math.max(0,3+bx),25+by+(cyc(t,4)===1?-1:0)],a=-9-l*1.5,rc=['#a9b4cc','#d5ddea','#f3f6fb','#ffffff'],e=['#b23a1a','#f06a2a','#ff9a52','#ffc791'],n=['#14241f','#20382f','#3a5a48'];
      K.part(along(o,a,15,12,(u,v)=>{ // rice
        if(abs(u)>9.6||v<-2||v>8)return null;const cu=Math.max(0,abs(u)-6.6),cv=Math.max(0,v-5);if(hyp(cu,cv)>3)return null;
        const g=rnd(round(u)+40,round(v*1.3)+9);if(v>6.4||u>8)return g>.6?rc[1]:rc[0];return g>.82?rc[1]:g>.4||v<2?rc[3]:rc[2]}),1);
      K.part(along(o,a,16,13,(u,v)=>{ // the shrimp lies over it, its tail in the air
        if(u<-8.5){const q=-8.5-u;if(q<=5.4){const f=v+2.4+q*.75;if(abs(f-.9*0)<=.9+q*.62&&!(q>3.4&&abs(f)<(q-3.4)*.8))return q<1?e[1]:abs(f)<.5?'#ffd0a0':f<0?'#ff5a4a':'#c8262e'}}
        const top=-6.6+u*u*.035,bot=1.2-u*u*.012+S(u*.9)*.5;if(abs(u)>10||v<top||v>bot)return null;
        const s=cyc(u+(v+3)*(v+3)*.12+30,4.6);if(s<1.5)return v<top+2?'#ffffff':'#ffe9d6';return v<top+1.4?e[3]:v<-2?e[2]:v<bot-1?e[1]:e[0]}),1);
      K.part(along(o,a,14,12,(u,v)=>{if(u<3.6||u>7.4||v<-6.9+u*u*.03||v>8.4-Math.max(0,u-6)*.8)return null;return u<4.6?n[2]:cyc(round(v*1.5+u),5)===0?n[2]:u>6.4?n[0]:n[1]}),1);
      const f=(u,v)=>[round(o[0]+u*C(a*rad)-v*S(a*rad)),round(o[1]+u*S(a*rad)+v*C(a*rad))],k='#3a2a3a',E1=f(-6,3.4),E2=f(-1.4,3.4),M=f(-3.7,5);
      const shut=K.P.face==='happy'||K.P.face==='blink';
      K.part([...[E1,E2].flatMap(([x,y])=>shut?[[x-1,y,k],[x,y-1,k],[x+1,y,k]]:[[x,y,k],[x,y-1,k]]),[M[0]-1,M[1],k],[M[0],M[1]+1,k],[M[0]+1,M[1],k],[E1[0]-1,E1[1]+2,'#ff9ab0'],[E2[0]+1,E2[1]+2,'#ff9ab0']])},

    // a festival drum: red barrel, gold studs, a skin painted with the character for good luck, two sticks ready on top
    taiko(K){const{bx,by}=K,l=lag(K.P),t=tick(K),X=Math.max(-5,1+bx),Y=23+by,R=9.6,r=['#5a0f1c','#9a1f2a','#d8353a','#ff7a62'],g=['#a8701e','#f0bd48','#ffe99a'],w=['#d9c4a0','#f3e4c4','#fffaf0'],k='#2a1a24',beat=cyc(t,2);
      // sticks tucked in, tapping in turn
      for(const[x0,y0,x1,y1]of[[X+1,Y-7,X-5,Y-20+beat*2],[X-3,Y-6,X-12+4,Y-16+(1-beat)*2]])K.part([...K.limb([x0,y0],[x1,y1],2,['#8a5a26','#b9803c','#e0b070','#ffe0ac']),...K.limb([x1,y1],[x1,y1],2.6,['#b9803c','#d9a45a','#f5d08a','#fff0d0'])],1);
      K.part(scan(X-R,Y-R-1,X+R+7,Y+R+1,(x,y)=>{ // the barrel, going back behind the body
        const c=Math.max(0,Math.min(6,x-X)),dy=y-Y,h=R+S(c/6*Math.PI)*.8;if(hyp(x-X-c,dy)>h)return null;const q=dy/R;if(c>1&&abs(x-X-5.5)<.6&&hyp(0,dy)<R)return g[q<-.2?2:1];return q<.1?r[2]:q<.6?r[1]:r[0]}),1);
      K.part(scan(X-R,Y-R,X+R,Y+R,(x,y)=>{const dx=x-X,dy=y-Y,d=hyp(dx,dy),a=Math.atan2(dy,dx),lit=-dx*.55-dy*.75;if(d>R)return null;
        if(d>R-2.3){const q=cyc(a/rad/24,1);if(d<R-.7&&abs(q-.5)<.24)return lit>0?g[2]:g[1];return lit>4?r[3]:lit>-2?r[2]:r[1]}
        const row=['....k....','.kkkkkkk.','....k....','..kkkkk..','.........','.kkkkkkk.','.k.....k.','.k.....k.','.kkkkkkk.'][round(dy)+4];if(row&&row[round(dx)+4]==='k')return k;
        return d>R-3.2?w[0]:lit>1?w[2]:w[1]}),1);
      // purple cords with tassels
      for(const[x,s]of[[X-6,0],[X-2,1]])K.part([...K.limb([x,Y+7],[x-l*.5-s,Y+10+s],1.6,['#4a2a8a','#6a42b8','#9a6fe0','#cdb0ff']),...K.limb([x-l*.5-s,Y+10+s],[x-l*.6-s,Y+11+s],2.4,g.concat('#fff6c8'))],1);
      if(beat)K.part([[X-11,Y-9],[X-12,Y-10],[X-12,Y-5],[X-13,Y-5]].map(([x,y])=>[x,y,'#fff6b8']))},

    // four curling tentacles, with pale suckers on the inside of every curl
    octoarms(K){const{bx,by}=K,l=lag(K.P),t=tick(K),near=['#8a1a48','#d8365c','#ff6f74','#ffb8a4'],far=['#5c1440','#9a2450','#c84562','#e87a80'],su=['#ffe9d8','#f7b9ae'];
      const arm=(o,a,len,w0,curl,late,r,i)=>{const m=new Map(),n=len*2;let x=o[0],y=o[1],h=a+S((t+i*2)*1.1)*7-l*2.2*(o[0]<14+bx?1:-.4);
        for(let j=0;j<=n;j++){const q=j/n,R=(w0*(1-q)+1.5*q)/2,c=C(h*rad),s=S(h*rad),sd=Math.sign(curl);
          for(let Y=Math.floor(y-R-1);Y<=y+R+1;Y++)for(let X=Math.floor(x-R-1);X<=x+R+1;X++){const dx=X-x,dy=Y-y,d=hyp(dx,dy);if(d>R+.15)continue;const v=(-dx*s+dy*c)*sd/R,lit=(-dx*.6-dy*.8)/R;
            const sk=v>.42&&q>.1&&r===near&&cyc(j,6)<3.4;m.set(X+','+Y,[X,Y,sk?su[v>.8?1:0]:lit>.45?r[3]:lit>-.25?r[2]:r[1]])}
          x+=c*.5;y+=s*.5;h+=curl*(q<late?.25:1)*(1+q*1.4)}
        return[...m.values()]};
      const A=[[[16+bx,23+by],-46,31,4.6,4.3,.4,far,3],[[17+bx,29+by],16,28,4.4,-5,.42,far,4]],B=[[[12+bx,24+by],-136,34,5.2,-4.6,.42,near,0],[[12+bx,30+by],166,34,5.4,4.7,.42,near,2]];
      for(const q of[...A,...B])K.part(arm(...q),1)},

    // a whole peacock's fan behind you, two rows of shining eyes. It folds a little in a dash and spreads for a win
    peacock(K){const{bx,by}=K,l=lag(K.P),t=tick(K),o=[12.5+bx,28+by],w=1-Math.max(0,l-1)*.035+(K.P.face==='happy'?.05:0),mid=-100-l*3,gr=['#0d3f3a','#14605a','#1f8f72','#3fc48a','#a6f0a0'];
      const reach=a=>{const q=cyc(a+180,360)-180;return q<-150?18.5:q<-120?22:q<-95?26:q<-60?27:q<-30?23:19},half=100*w;
      K.part(scan(o[0]-26,o[1]-31,o[0]+27,o[1]+6,(x,y)=>{const dx=x-o[0],dy=y-o[1],r=hyp(dx,dy);let a=Math.atan2(dy,dx)/rad;let q=cyc(a-mid+180,360)-180;if(abs(q)>half+3)return null;const R=reach(a)-1.2;if(r>R)return null;
        const f=cyc(q/(half/6)+.5,1)-.5,bar=cyc(r+abs(f)*9,3);if(abs(f)<.08)return'#5fd890';if(abs(f)>.43)return gr[0];if(r<9)return bar<1?gr[2]:gr[1];return bar<1?'#2bab7c':bar<2?gr[2]:'#1a7a62'}),1);
      const eye=(x,y,R,i)=>scan(x-R-1,y-R-1,x+R+1,y+R+1,(X,Y)=>{const d=hyp(X-x,Y-y)/R,li=hyp(X-x+R*.3,Y-y+R*.35)/R;if(d>1)return null;if(li<.24&&cyc(i+t,3)===0)return'#ffffff';return d>.78?(Y<y?'#b6f58a':'#4fc46a'):d>.55?(Y<y?'#ffe066':'#e8a020'):d>.34?'#35d0d8':'#2430a8'});
      const pt=(q,k)=>{const a=mid+q*half,R=reach(a)*k;return[o[0]+C(a*rad)*R,Math.min(36,o[1]+S(a*rad)*R)]};
      for(let i=0;i<6;i++){const[x,y]=pt((i-2.5)/3,.66);K.part(eye(x,y,2.4,i))}
      for(let i=0;i<7;i++){const[x,y]=pt((i-3)/3,1);K.part(eye(x,y,3.2,i+1),1)}},

    // a slow wheel of blue and violet fox flames. The wheel turns and every flame flickers from picture to picture
    foxfire(K){const{bx,by}=K,l=lag(K.P),t=tick(K),o=[12+bx-l*.5,18+by],R=16,rot=cyc(t,5)*12;
      const bl=['#2434c8','#3f8cff','#86e4ff','#ffffff'],vi=['#7a22c0','#c45cff','#ffb4ff','#ffffff'];
      // glowing motes on the circle they ride on
      const m=[];for(let i=0;i<30;i++){if(i%5===0)continue;const a=(i*12+rot)*rad;m.push([round(o[0]+C(a)*R),round(o[1]+S(a)*R*.92),i%5===4?'#c8e4ff':i%5===3?'#7f9cff':'#4a58c8'])}K.part(m);
      for(let i=0;i<6;i++){const a=(i*60+rot)*rad,x=o[0]+C(a)*R,big=i%2===0,h=(big?14:12)+(cyc(t+i,2)?1.5:0),y=Math.min(o[1]+S(a)*R*.92,38.4-h*.32),w=big?9:7.6,c=big?bl:vi,f=(cyc(t+i,2)?1:-1)*1.5-l*.6,Y0=y-h*.68;
        K.part(scan(x-9,Y0-1,x+9,Y0+h+1,(X,Y)=>{const q=(Y-Y0)/h;if(q<0||q>1)return null;const e=1-q,cx=x+f*e*e*1.8-f*.9*S(e*Math.PI)*.5;
          // the round body, a long tip and a second small tongue at the side
          const hw=q>.62?w/2*Math.sqrt(Math.max(0,1-((q-.62)/.38)**2)):w/2*Math.pow(q/.62,1.35)+.35,s=f>0?-1:1,tx=x+s*w*.34,tq=(q-.24)/.4,side=tq>0&&tq<1&&abs(X-tx)<=tq*1.5+.2;
          const d=abs(X-cx);if(d>hw&&!side)return null;
          const k=hyp((X-x)/(w*.5),(Y-(Y0+h*.7))/(h*(Y<Y0+h*.7?.62:.34)));return k<.36?c[3]:k<.66?c[2]:k<.95?c[1]:c[0]}),1);
        if(cyc(i+t,3)===0)K.part([[round(x+f*1.8),round(Y0-3),c[2]]])}},

    // wings of cut crystal, ice blue at the back and rose at the tips; a gleam runs along the facets
    crystalwings(K){const{bx,by}=K,l=lag(K.P),s=l*2.6+[0,3,0,-3][cyc(tick(K),4)],t=tick(K),g=cyc(t,5)/5,o=[11+bx,23+by],o2=[17+bx,22+by];
      const ramps=[['#2a3a9c','#4f7cf0','#8fd0ff','#e4faff'],['#2f55b8','#4fa6f0','#9ce8ff','#f0feff'],['#4a45b8','#7f86f8','#bcc8ff','#f4f6ff'],['#6a3cb4','#a873f0','#dcb8ff','#fbf0ff'],['#8f3a9c','#d86ad8','#ffb0ec','#fff0fb'],['#a83a78','#f0689c','#ffb4cc','#fff2f6']];
      const shard=(o,a,len,w,ci)=>{const c=ramps[ci];return along(o,a,len,w,(u,v)=>{const q=(u-4)/(len-4);if(q<0||q>1)return null;const h=w/2*(q<.6?.4+q:(1-q)/.4+.04);if(abs(v)>h)return null;
        if(abs(q-g-v*.05)<.045&&q>.12)return'#ffffff';
        const k=v/h; // facets: a bright one above, a clear middle, a deep one below, with a cut across the shoulder
        if(q>.6)return k<-.1?c[3]:k<.45?c[2]:c[1];return k<-.42?c[3]:k<.12?(q<.22?c[1]:c[2]):k<.6?c[1]:c[0]})};
      const far=[[8,11,4.6,5],[-14,15,5.4,4],[-35,20,6,3],[-57,24,6.4,2]],near=[[142,11,4.6,5],[164,14.5,5.2,4],[-172,18.5,5.8,3],[-148,22,6.4,2],[-126,25.5,6.8,1],[-104,27,6.8,0]];
      for(const[a,n,w,c]of far)K.part(shard(o2,a+s*.7,n,w,c),1);
      for(const[a,n,w,c]of near)K.part(shard(o,a-s,n,w,c),1);
      K.part(put(['.c.','cWc','bcb'],{c:'#9ce8ff',W:'#ffffff',b:'#4f7cf0'},round(o[0])-2,round(o[1])-1),1);
      near.forEach(([a,n],i)=>{if(cyc(i+t,3)===0){const A=(a-s)*rad;K.part(star(o[0]+C(A)*n*.96,o[1]+S(A)*n*.96,'#d8f8ff',cyc(i+t,2)===0))}});
      if(cyc(t,2))K.part(star(o2[0]+C((s*.7-57)*rad)*22,o2[1]+S((s*.7-57)*rad)*22,'#ffd8f6'))},

    // a cape cut out of deep space: clouds of light drift through it, a small galaxy turns in the middle and the hem breaks into stars
    nebula(K){const{bx,by}=K,l=lag(K.P),t=tick(K),T=cyc(t,8),floor=38,y0=15+by,y1=Math.min(floor,38+by*1),H=Math.max(14,y1-y0);
      const sp=['#0c0828','#191046','#2c1a72','#4b2aa6','#7a3cd0','#b85ce8','#f088e0','#ffc4ea'],tl=['#123a7a','#1f6fc0','#4fc0f0','#b0f2ff'];
      const L=y=>{const s=Math.max(0,(y-y0)/H);return Math.max(-15.4,9+bx-21*Math.pow(s,.52)-Math.max(-1.5,l)*s*.9+S(s*6+T*1.6)*1.3*s)},hem=x=>y1-1.2+S(x*.75+T*1.9)*1.6;
      const gx=-1.5+bx-l*.5,gy=y0+H*.56;
      K.part(scan(-17,y0-1,29+bx,floor,(x,y)=>{if(y<y0)return null;const e=x-L(y);if(e<0||x>18+bx+9*Math.pow(Math.max(0,(y-y0)/H),1.5)+S(T*1.6+y*.6)*.8)return null;const b=hem(x)-y;if(b<0)return null;
        if(e<1)return b>3?'#ffd0f4':'#a8ecff';if(b<1)return cyc(x+T,3)?'#ff9ae6':'#8fd8ff';if(e<2)return sp[5];
        // the galaxy: two arms round a bright heart
        const dx=x-gx,dy=(y-gy)*1.45,d=hyp(dx,dy);if(d<1.3)return'#ffffff';if(d<7.4){const q=cyc(Math.atan2(dy,dx)/rad*2/360-d*.18+T/8,1);if(q<.46-d*.03)return d<3?'#fff0c0':d<4.6?'#ffb8e8':'#c88aff'}
        if(cyc(x*11+y*17+(cyc(x+y,3)===0?T*3:0),41)===0)return'#ffffff';if(cyc(x*5+y*19,67)===0)return'#ffe9a0';
        const n=soft(x*.17+T*.12+9,y*.2+3)*.65+soft(x*.4-T*.1+40,y*.42+20)*.35,m=soft(x*.15-T*.1+70,y*.17+50);
        if(m>.62&&d>8&&y>y0+5)return tl[m>.8?3:m>.73?2:m>.67?1:0];const k=Math.max(0,Math.min(7,Math.floor((n-.15)*11.8)));return sp[d<9?Math.min(2,k):k]}),1);
      // a tall collar behind the neck
      K.part(put(['p.......','pp......','pvp.....','pvvp....','.pvvp...','.pvvvp..','..pvvvpp'],{p:'#ffd0f4',v:'#5a34b8'},3+bx,13+by));
      // stars that have come loose
      [[-9,24],[-12,31],[-6,16],[-13,36],[-3,10]].forEach(([x,y],i)=>{const on=cyc(i*2+T,5);if(on<3)K.part(on===0?star(Math.max(-13,x+bx-l),y+by*.8,i%2?'#ffb0ee':'#9ce8ff',i<2):[[Math.max(-15,round(x+bx-l)),round(y+by*.8),on===1?'#ffffff':'#d9a8ff']])})},

    // the grandest of all: six wings of white and gold, a turning ring of light behind them, and falling sparks
    seraph(K){const{bx,by}=K,l=lag(K.P),t=tick(K),s=l*2.4+[0,3,1,-2][cyc(t,4)],o=[11.5+bx,22+by],o2=[17+bx,21+by],g=['#a8620f','#d98f1c','#ffc23a','#ffe27a','#fff6cc','#ffffff'];
      // the ring of light, its rays turning
      const c=[15+bx,9+by],rt=cyc(t,4)*7.5;
      K.part(scan(c[0]-16,c[1]-16,c[0]+16,c[1]+16,(x,y)=>{const d=hyp(x-c[0],y-c[1]),a=cyc(Math.atan2(y-c[1],x-c[0])/rad-rt,30)-15;if(abs(d-11.8)<.75)return a>0?g[4]:g[3];if(d>13.2&&d<16&&abs(a)*d*rad<(16.2-d)*.42)return g[4];if(abs(d-9.6)<.5&&abs(a)<8)return g[2]}));
      // one wing: n curved feathers spread from angle A, white near the body and gold at the ends, with a row of short ones over their roots
      const wing=(O,A,len,dir,n,sp,far)=>{if(!far)len=Math.min(len,(O[0]+15.5)/Math.max(.55,abs(C((A-8)*rad))));const G=far?['#8a5210','#b0741a','#dc9c2a','#f2c456','#ffe6a0','#fff3cc']:g;
        return scan(O[0]-len-2,O[1]-len-2,O[0]+len+2,O[1]+len+2,(x,y)=>{const dx=x-O[0],dy=y-O[1],r=hyp(dx,dy);if(r>len+1)return null;
          const a=dir*(cyc(Math.atan2(dy,dx)/rad-A+180,360)-180)-dir*dir*13*(r/len)**2+6,f=a/sp*n;if(r<4&&abs(a)<75)return G[5];if(f<-.12||f>=n)return null;
          const i=Math.max(0,Math.floor(f)),q=Math.max(0,f-i),R=len*(1-.46*i/n),tip=R*(.84+.16*Math.sqrt(Math.max(0,1-(2*q-1)**2)));if(r>tip)return null;
          const k=r/R,arc=q*sp/n*rad*r,c=len*.44*(1-.35*i/n)*(.82+.18*Math.sqrt(Math.max(0,1-(2*cyc(f+.5,1)-1)**2)));
          if(abs(r-c)<.55)return G[2];if(r<c)return cyc(f+.5,1)*sp/n*rad*r<.8&&r>c*.55?G[3]:G[5];
          if(i>0&&arc<1)return G[k>.85?0:k>.6?1:2];return k>.92?G[2]:k>.76?G[3]:k>.6||arc>sp/n*rad*r-1?G[4]:G[5]})};
      K.part(wing(o2,14+s*.5,16,1,4,48,1),1);K.part(wing(o2,-26+s*.6,20,1,4,34,1),1);K.part(wing(o2,-72+s*.8,27,1,5,40,1),1);
      K.part(wing([o[0]-.5,o[1]+4],168-s*.5,19,-1,5,52),1);K.part(wing([o[0]-1,o[1]+1],-158-s*.7,24,-1,5,36),1);K.part(wing(o,-106-s,30,-1,6,42),1);
      K.part(put(['.y.','yWy','.y.'],{y:'#ffe27a',W:'#ffffff'},round(o[0])-1,round(o[1])));
      [[-9,8],[-6,33],[27,3],[-2,-4],[30,28]].forEach(([x,y],i)=>{const on=cyc(i+t,4);if(on<2)K.part(star(x+bx,y+by+on,'#ffe27a',on===0&&i<3))})},
  });
  function max0(v){return Math.max(0,v)}
})();
