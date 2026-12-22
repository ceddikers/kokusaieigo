'use strict';
// shop pieces, the ten worlds (js/unlocks.js prices them): backs, with the tools of js/wear/backs3.js.
// Each piece plots itself behind the body from the pose; loose parts lag with pose.cape, and move with a number taken from the pose.
(()=>{
  const{scan,lag,layer,along,tick,cyc,string,star}=WARDROBE.backTools,put=WARDROBE.put,rad=Math.PI/180,round=Math.round,floor=Math.floor,S=Math.sin,C=Math.cos,abs=Math.abs,hyp=Math.hypot,PI=Math.PI,max=Math.max,min=Math.min;
  const GOLD=['#80511c','#c08428','#f0bd48','#ffe99a'];
  // a box turned by a degrees about its centre o: f(u across, v down) gives a colour or nothing
  const slab=(o,a,w,h,f)=>{const c=C(a*rad),s=S(a*rad),n=hyp(w,h)/2+1;return scan(o[0]-n,o[1]-n,o[0]+n,o[1]+n,(x,y)=>{const dx=x-o[0],dy=y-o[1],u=dx*c+dy*s,v=-dx*s+dy*c;return abs(u)>w/2||abs(v)>h/2?null:f(u,v,x,y)})};
  const inside=(p,x,y)=>{let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)n=!n}return n};
  // a ball lit from the upper left
  const ball=(x,y,rx,ry,r,f)=>scan(x-rx-1,y-ry-1,x+rx+1,y+ry+1,(X,Y)=>{const u=(X-x)/rx,v=(Y-y)/ry,d=u*u+v*v;if(d>1)return null;const l=-.45*u-.68*v+.58*Math.sqrt(1-d),t=l>.88?3:l>.4?2:l>-.08?1:0,c=f?f(X,Y,t,u,v):r[t];return typeof c==='number'?r[c]:c});
  // a smooth curve through points [x,y,...]: n places along it, each with every value blended
  const curve=(p,n)=>{const N=p.length-1,o=[];for(let i=0;i<=n;i++){const t=i/n*N,a=min(N-1,floor(t)),k=t-a;o.push(p[0].map((_,j)=>{const A=p[max(0,a-1)][j],B=p[a][j],D=p[a+1][j],E=p[min(N,a+2)][j];return .5*(2*B+(D-A)*k+(2*A-5*B+4*D-E)*k*k+(3*B-A-3*D+E)*k*k*k)}))}return o};

  Object.assign(WARDROBE.backs,{
    // a croissant as big as you are, fresh from the oven, on a leather strap. A sparrow has noticed
    croissant(K){const{bx,by}=K,l=lag(K.P),t=tick(K),q0=max(0,l)*.4,o=[-4.4+bx-q0,20.5+by],R=11,sw=-14-l*1.8+[0,2,0,-2][cyc(t,4)],B=['#6e3212','#b0601e','#e09a38','#fac45e','#ffe8a8'];
      const arc=(q,r)=>{const a=(-118+q*236+sw)*rad;return[o[0]+C(a)*r,o[1]+S(a)*r*1.06]};
      K.part(scan(-17,o[1]-22,o[0]+22,o[1]+22,(x,y)=>{const dx=x-o[0],dy=(y-o[1])/1.06,r=hyp(dx,dy),a=cyc(Math.atan2(dy,dx)/rad-sw+118,360),q=a/236;if(q>1)return null;
        const m=1-abs(q*2-1),th=.9+7*Math.pow(m,.72),v=(r-R)/th;if(abs(v)>1)return null; // two pointed horns and a fat middle
        const g=(q-.5)*7.4+.5,f=g-floor(g),bul=1-abs(f-.5)*2; // seven rolls of dough
        if(bul<.16)return B[0];if(bul<.34)return B[1];const nx=C(Math.atan2(dy,dx))*v,ny=S(Math.atan2(dy,dx))*v,L=-nx*.5-ny*.75+bul*.42-.1;
        return bul>.62&&abs(L-.62)<.16?'#fff8dc':L>.5?B[4]:L>.08?B[3]:L>-.4?B[2]:B[1]}),1);
      // the strap over the middle, with a gold buckle
      const s0=arc(.62,R-5.6),s1=arc(.62,R+7.6);K.part(K.limb(s0,s1,2.6,['#4a2016','#7a3a24','#a85a34','#cf8250']),1);
      for(const q of[.62]){const[x,y]=arc(q,R);K.part(put(['YYY','YkO','YOO'],{Y:GOLD[3],O:GOLD[1],k:'#4a2016'},round(x)-1,round(y)-1),1)}
      // the sparrow, pecking at the upper horn
      const[hx,hy]=arc(.17,R+3.4),p=cyc(t,4)===1?1:0;K.part(put(['..rrr...','.rrkrr..','owwwrbb.','.wwwBBbb','..wBBb.b','..o.o...'],{r:'#b8582c',b:'#6a3a24',B:'#a86c3c',w:'#fff6e4',k:'#1c1424',o:'#f0a030'},round(hx)-3,round(hy)-5+p),1)},

    // three small ghosts holding on behind, one after the other
    ghosttrio(K){const{bx,by}=K,l=lag(K.P),t=tick(K),e='#2a2348';
      const G=[['#8f9ad8','#c4ccf6','#eef1ff','#ffffff'],['#d88ab4','#f8bcd6','#ffe6f0','#ffffff'],['#6cc4c4','#a8ece4','#e0fff8','#ffffff']];
      const ghost=(cx,cy,r,c,k,face)=>{const ph=(t+k*2)*1.3;
        K.part(scan(cx-r-3,cy-r-1,cx+r+3,cy+r*1.6+2,(x,y)=>{const v=(y-cy)/r;if(v<-1)return null;const w=v<0?Math.sqrt(1-v*v):1-v*.12,sway=v>0?S(ph+v*2)*v*1.1-v*v*.8:0,u=(x-cx-sway)/r;if(abs(u)>w)return null;
          const hem=1.42+S((u*2.6+ph*.5)*PI*.9)*.2;if(v>hem)return null;const s=u*.62+v*.5;return v>hem-.28?c[1]:s<-.42?c[3]:s<.36?c[2]:s<.8?c[1]:c[0]}),1);
        const E=(x,y,q)=>K.part(q.map(([a,b,k])=>[round(x)+a,round(y)+b,k])),y=cy-.6;
        if(face===0)E(cx,y,[[0,0,e],[0,1,e],[4,0,e],[4,1,e],[0,-1,e],[4,-1,e],[2,2,'#e0607c'],[2,1,e],[-1,2,'#ffa6c4'],[5,2,'#ffa6c4']]);
        if(face===1)E(cx,y,[[-1,1,e],[0,0,e],[1,1,e],[3,1,e],[4,0,e],[5,1,e],[2,2,e],[-1,2,'#ff7fae'],[5,2,'#ff7fae']]);
        if(face===2)E(cx,y,[[0,0,e],[0,1,e],[3,0,e],[3,1,e],[1,3,e],[2,3,e],[1,2,'#e0607c'],[2,2,'#e0607c'],[-1,2,'#8ad8f0'],[4,2,'#8ad8f0']]);
        // two small hands
        K.part([...K.limb([cx+r*.75,cy+r*.55],[cx+r*1.35,cy+r*.35],2.4,c),...K.limb([cx+r*.2,cy+r*.9],[cx+r*.95,cy+r*.95],2.2,c)],1)};
      const b=i=>[0,-1.4,0,1.4][cyc(t+i,4)],X=(x,k)=>max(-9.8,x+bx-l*k);
      ghost(X(-10,.7),12+by*.8+b(1),5.3,G[1],1,1);ghost(X(-7,.9),29.5+by*.7+b(2)*.8,5,G[2],2,2);ghost(X(2,.4),18+by+b(0)*.7,6.4,G[0],0,0)},

    // three great plates that glow from the inside, and a tail with small ones and four spikes
    stegoplates(K){const{bx,by}=K,l=lag(K.P),t=tick(K),pulse=[0,1,2,1][cyc(t,4)],w=[0,2,0,-2][cyc(t,4)]-l*.5,G=['#174a4e','#23716c','#3fa886','#8fe0b0'],H=['#a8865c','#e6cc9a','#fff3d2','#ffffff'];
      const E=[['#0c5a6a','#12a0a4','#4fe4cc','#d4fff0'],['#0f6a70','#18b8ac','#7cf4d4','#f0fffa'],['#14808a','#2cd8c0','#b4ffe8','#ffffff']][pulse],F=['#a83a1c','#f0702c','#ffb04a','#ffe08a'];
      const p=curve([[13+bx,29+by,3.2],[6+bx,33.4+by*.9,3.2],[-1.5+bx-l*.6,35+by*.6,2.6],[-8.6+bx*.7-l*.8,33.4+by*.5-max(0,l)*.4+w*.4,1.9],[-13.4+bx*.5-l*.2,28+by*.5-max(0,l)*.8+w,1.1]],60);
      // one plate: a leaf that stands out from the back, teal at its heart and orange at the edge
      const plate=(x,y,a,n,wd)=>K.part(along([x,y],a,n,wd,(u,v)=>{const q=u/n;if(q<-.05||q>1)return null;const h=wd/2*(q<.5?.56+q*.88:Math.pow((1-q)/.5,.78));if(abs(v)>h)return null;const k=min(h-abs(v),(1-q)*n*.62);
        return k<1.1?F[v<0?1:2]:k<2.1?F[v<0?2:3]:abs(v)<.55&&q<.72?E[3]:k<3.2?E[1]:E[2]}),1);
      const tp=(k,a,n,wd)=>{const q=p[k];plate(q[0],q[1]-q[2]*.4,a,n,wd)};
      const px=new Map();for(const[x,y,r]of p)for(const[X,Y,c]of scan(x-r-1,y-r-1,x+r+1,y+r+1,(X,Y)=>{const u=(X-x)/r,v=(Y-y)/r;if(u*u+v*v>1)return null;const s=u*.4+v*.85;return s<-.45?G[3]:s<.15?G[2]:s<.62?G[1]:'#e8d890'}))px.set(X+','+Y,[X,Y,c]);
      tp(42,-116+w*2,6,4.8);tp(31,-112+w*1.6,7,5.4);tp(20,-112+w,7.4,6);
      const e=p[60],m=p[51];for(const[q,a]of[[e,-150],[m,170],[e,-60],[m,-58]])K.part(along([q[0],q[1]],a+w*2,6,3.2,(u,v)=>u<0||u>6||abs(v)>1.7*(1-u/6.2)?null:v<-.2?H[2]:H[1]),1);
      K.part([...px.values()],1);
      const s=l*2+[0,-1.5,0,1.5][cyc(t,4)];
      plate(11+bx,24+by,-171-s,18.5,9.6);plate(12+bx,14.6+by,-134-s,21,10.4);plate(11+bx,19.6+by,-154-s,24,12.4)},

    // a game cartridge the size of a door. The picture on its label is a game of its own, and somebody is playing it
    cartridge(K){const{bx,by}=K,l=lag(K.P),t=tick(K),T=cyc(t,4),o=[max(-2.5,-1.5+round(bx-max(0,l)*.4)),21.5+by],a=abs(l)>2?-l*1.8:0,P=['#3a2470','#5c3fa8','#8a68dc','#c4a8ff'],
        W=['xxx.x.xxx.xxx','x...x.x...x.x','xx..x.x.x.x.x','x...x.x.x.x.x','xxx.x.xxx.xxx'];
      K.part(slab([o[0]+2,o[1]+1],a,22,28,()=>'#2a1a56'),1); // its thickness
      K.part(slab(o,a,22,28,(u,v)=>{if(abs(u)>10&&abs(v)>13)return null;
        if(v>11){if(abs(u)>9)return P[0];return cyc(floor(u+40),3)===0?'#4a2a14':v>12.6?GOLD[2]:GOLD[3]} // gold contacts
        if(v>9.6)return P[0];if(u<-10)return P[3];if(u>10)return P[0];if(v<-13)return P[3];
        if(v<-9)return abs(u)<9?(cyc(floor(v+20),2)?P[1]:P[2]):P[2]; // grip
        const X=floor(u+7.5),Y=floor(v+7.5); // the label: a picture of 15 by 15 in a white frame
        if(X<-1||X>15||Y<-1||Y>15)return u+v*.4<-5?P[2]:P[1];if(X<0||X>14||Y<0||Y>14)return'#fff6e0';
        if(Y<7){const c=Y>0&&Y<6&&X>0&&X<14&&W[Y-1][X-1]==='x';return c?(Y<3?'#ffffff':'#ffe9a0'):Y===0?'#ff7aa8':'#e8307c'}
        if(Y>12)return Y===13?'#8cf080':cyc(X+T,4)<2?'#35a850':'#2a8a48';
        const run=[2,3,4,3][T],hop=T===1||T===2?1:0,s=['.rr.','.sk.','bbb.','b.b.'][Y-9+hop];if(s&&X>=run&&X<run+4&&s[X-run]!=='.')return{r:'#ffffff',s:'#ffd9b0',k:'#2a2036',b:'#2f7ce0'}[s[X-run]]; // our hero, running
        if(X>=12&&Y>=11)return X===12?'#ffe27a':'#f0a030';if((X===8||X===9)&&Y===9+(T%2))return'#ffe45c';
        return hyp(X-10.5,Y-11)<2.6?'#ffe27a':['#3a2a8a','#6a2fa8','#b83aa8','#f0609a','#ff8a7a','#ffb87a'][Y-7]}),1)},

    // a New Year's gate pine, tied to the back: three cut bamboos, pine, plum blossom and a fan
    kadopack(K){const{bx,by}=K,l=lag(K.P),t=tick(K),o=[1+bx-max(0,l)*.4,28+by],w=[0,1,0,-1][cyc(t,4)]-l*.5,B=['#2c6a34','#4a9a44','#84c85c','#c8ee90'],N=['#123f38','#1d6048','#34905a','#74c878'];
      // pine: tufts of needles
      const tuft=(x,y,a,n,k)=>{const q=[];for(let i=-4;i<=4;i++){const A=(a+i*17)*rad,L=n*(1-abs(i)*.07);for(let j=1;j<=L;j+=.6)q.push([round(x+C(A)*j),round(y+S(A)*j),N[j>L-1.6?3:cyc(i,2)?k:max(0,k-1)]])}K.part(layer([q]),1)};
      tuft(o[0]-6,o[1]-3,-168+w*3,9,2);tuft(o[0]+7,o[1]-12,-62+w*3,9,2);
      // the bamboos, each cut on the slant, its pale heart showing
      const tube=(x,top,r)=>K.part(scan(x-r,top-5,x+r,o[1],(X,Y)=>{const u=(X-x)/r,cut=top+u*r*1.15;if(abs(u)>1||Y<cut-1.6)return null;const e=Y-cut;if(e<3.4-abs(u)*1.2)return e<-.6||e>2.4-abs(u)*1.2||abs(u)>.72?'#f4f6c0':'#d8b86a';const j=cyc(Y-top,9);if(j<1)return B[0];if(j<2)return B[3];return u<-.45?B[3]:u<.2?B[2]:u<.65?B[1]:B[0]}),1);
      tube(o[0]+5,4+by,3.4);tube(o[0]-6,8+by,3.2);tube(o[0]-1,-1+by,3.7);
      tuft(o[0]-5,o[1]-2,-176+w*2,8,2);tuft(o[0]+2,o[1]-3,-112,6,2);tuft(o[0]-2,o[1]-2,-146,6,1);
      // the straw pot and its red and white cord
      K.part(scan(o[0]-9,o[1]-2,o[0]+9,min(38,o[1]+9),(x,y)=>{const u=(x-o[0])/8.4,v=y-o[1]+2,q=1-(v>8?.08:0);if(abs(u)>q)return null;if(v<1.5)return'#fff0b8';if(v>=4&&v<7){const c=cyc(floor(x+v*1.2+60),4)<2;return c?(v<5?'#ff7a6c':'#d8303c'):v<5?'#ffffff':'#dcd4e4'}return cyc(x*3+round(v),4)===0?'#a8742c':u<-.4?'#f4d488':u<.4?'#dcb05c':'#b8863c'}),1);
      K.part(put(['.yy.yy.','ywwYwwy','.yyYyy.','..y.y..','.yy.yy.'],{y:GOLD[2],Y:GOLD[3],w:'#fff6d0'},round(o[0])-4,round(o[1])+2),1);
      // the fan, open in front: red and white folds, a gold edge
      K.part(scan(o[0]-16,o[1]-13,o[0]+11,o[1]+2,(x,y)=>{const dx=x-o[0]+1.5,dy=y-o[1]-1,r=hyp(dx,dy),a=Math.atan2(dy,dx)/rad+w;if(r>11.6||a<-164||a>-16)return null;const f=cyc((a+164)/14.8,2);if(r>10.4)return f<1?'#fff2b8':GOLD[2];if(r<2.6)return GOLD[1];return f<1?(f<.5?'#ff6a5c':'#d8283a'):f<1.5?'#ffffff':'#e0d8ea'}),1);
      for(const[x,y,c]of[[-11,-2,'#ff8aa4'],[8,-3,'#ff8aa4'],[-8,2,'#ffffff']])K.part(put(['.x.','xyx','.x.'],{x:c,y:'#ffc83a'},round(o[0])+x-1,round(o[1])+y-1),1)},

    // one snowflake, taller than you are, turning slowly in its own light
    bigflake(K){const{bx,by}=K,l=lag(K.P),t=tick(K),o=[10+bx-max(0,l)*.5,18+by],R=21,rot=cyc(t,5)*12+l*2,c=['#2c6ad0','#5aa8f4','#a4e0ff','#e8fbff','#ffffff'];
      K.part(scan(o[0]-R-1,o[1]-R-1,o[0]+R+1,min(39,o[1]+R+1),(x,y)=>{const dx=x-o[0],dy=y-o[1],r=hyp(dx,dy);if(r>R+.4)return null;const A=Math.atan2(dy,dx)/rad-rot,s=cyc(A+30,60)-30,u=r*C(s*rad),v=r*S(s*rad),q=abs(v),lit=-dx*.5-dy*.8>0;
        if(q<1.15)return u>R-2.6&&q>(R-u)*.6?null:v<0===lit?c[4]:c[3]; // the six arms
        // side branches, in pairs, longest in the middle
        for(const[b,n]of[[7.5,5],[12.5,6.2],[17,3.4]]){const p=u-b,m=(p*.5+q*.866),d=abs(-p*.866+q*.5);if(m>0&&m<n+1&&d<(m>n-1.4?1.35:.85))return m>n-1.4?c[2]:lit?c[3]:c[2]}
        // a plate of ice in the middle, clear and blue
        const h=r*C((cyc(A,60)-30)*rad);if(h<6)return h>5?c[4]:h>3.6?c[1]:h>2.6?c[3]:c[2];if(h>8.4&&h<9.3&&q>1.5)return c[1];
        return null}),1);
      for(let i=0;i<6;i++){if(cyc(i*2+t,3))continue;const a=(i*60+rot)*rad,x=o[0]+C(a)*R*.93,y=o[1]+S(a)*R*.93;if(y<38)K.part(star(x,y,'#8fdcff',i%2===0))}},

    // two loudspeakers that can be heard two valleys away: the cones jump, the lights climb, rings of sound roll out
    speakerpack(K){const{bx,by}=K,l=lag(K.P),t=tick(K),T=cyc(t,4),K0=['#12101f','#221e3a','#3a3462','#6a60a8'],N=['#ff3fa0','#ff8fd0'],Q=['#22c8f0','#a4f4ff'],kick=[0,1,.4,.8][T];
      const box=(o,a,w,h,cs,far)=>{const at=(u,v)=>[o[0]+u*C(a*rad)-v*S(a*rad),o[1]+u*S(a*rad)+v*C(a*rad)];
        K.part(slab(o,a,w,h,(u,v)=>{const e=min(w/2-abs(u),h/2-abs(v));if(e<.6&&abs(u)>w/2-1.6&&abs(v)>h/2-1.6)return null;if(e<1)return u<0&&abs(u)>w/2-1||v<0&&abs(v)>h/2-1?K0[3]:K0[0];if(e<2)return N[v<0?1:0];return far?K0[1]:u+v*.5<-3?K0[2]:K0[1]}),1);
        for(const[u,v,r,i]of cs){const[x,y]=at(u,v),R=r+(i?kick*.5:(1-kick)*.4);
          K.part(scan(x-R-1,y-R-1,x+R+1,y+R+1,(X,Y)=>{const d=hyp(X-x,Y-y)/R,s=(X-x)*.6+(Y-y)*.8;if(d>1)return null;return d>.84?(s<0?'#e4e8f8':'#8890b4'):d>.72?K0[0]:d>.38?(d>.6||s>R*.1?'#4a4474':'#38325c'):s<-R*.12?Q[1]:d>.26?Q[0]:'#1470a8'}),1)}};
      // rings of sound
      for(let i=0;i<3;i++){const r=13+cyc(T+i*4,12)*.95;if(r>21)continue;K.part(scan(-15,-13,8+bx,38,(x,y)=>{const dx=x-1-bx,dy=y-20-by,d=hyp(dx,dy),a=cyc(Math.atan2(dy,dx)/rad,360);return abs(d-r)<.55&&(abs(a-218)<17||abs(a-145)<13)?r<16?'#ffc4ea':r<19?'#e06ac8':'#8a4ab8':null}))}
      const f=[27+bx,19+by],n=[max(-2.6,-.5+bx-max(0,l)*.4),21+by],s=[0,1,0,-1][T];
      box(f,9+s,13,26,[[0,-6.4,3.6,0],[0,4.4,5,1]],1);
      box(n,-8-s-l,17,31,[[0,-8,4.6,0],[0,3.6,7,1]]);
      // level lights along the bottom of the near one
      const at=(u,v)=>{const a=(-8-s-l)*rad;return[n[0]+u*C(a)-v*S(a),n[1]+u*S(a)+v*C(a)]};
      for(let i=0;i<6;i++){const h=1+cyc(T*2+i*3,3);for(let j=0;j<3;j++){const[x,y]=at(-5.4+i*2.1,13-j*1.2);K.part([[round(x),round(y),j<h?['#4cf07a','#ffe04a','#ff4a5c'][j]:'#2a2448']])}}},

    // wings of coloured glass set in gold, one great leaf and one petal on each side. Light falls through one pane after another
    leafwings(K){const{bx,by}=K,l=lag(K.P),t=tick(K),s=l*2.2+[0,3,0,-3][cyc(t,4)],o=[max(11,11+bx),24+by],o2=[17+bx,23+by],RIM=['#ffe9a0','#d8962c'],VEIN='#8a5418';
      const G=[['#0c7a50','#22c07a','#84f4a4','#eaffdc'],['#4f9414','#9cd828','#e2fa74','#fdffdc'],['#0f74a0','#20bce0','#8cf4fa','#eeffff'],['#c07c0c','#ffbe28','#ffe678','#fffde0'],['#b8205c','#ff5494','#ffacca','#ffeef6'],['#6428b0','#a45cf4','#d8acff','#faf0ff'],['#c84a14','#ff8a34','#ffc07c','#fff2de']];
      // a pane is what lies between two veins, left or right of the mid-rib; cs gives its colour, from the body to the tip
      const wing=(O,a,n,w,cs,steps,bend,k,petal)=>K.part(along(O,a,n,w,(u,v0)=>{const q=u/n;if(q<.07||q>1)return null;const v=v0-bend*S(PI*q),h=w/2*Math.pow(S(PI*Math.pow(q,petal?1.25:.92)),petal?.6:.72),e=min(h-abs(v),(1-q)*n*.8);if(e<0)return null;
        if(e<1)return RIM[v<0?0:1];if(abs(v)<.5)return RIM[0];
        const f=q*steps-abs(v)/w*1.5,i=floor(f+1),g=f+1-i;if(g*n/steps<.95&&i>0&&q>.16)return VEIN;
        const c=G[cs[cyc(i*2+(v<0?0:1),cs.length)]],on=cyc(i*2+(v<0?0:1)+k-t,7)===0,b=g>.62?2:1;return on?c[3]:v<0?c[b+(g>.3&&e>2?0:0)]:c[g>.72?2:g<.34?0:1]}),1);
      wing(o2,24+s*.6,17,11,[4,5,4,4,6,3],3,0,3,1);wing(o2,-44+s*.8,28,14,[0,0,1,2,2,0,5,2,4,5,4,4],4.4,1.6,1);
      wing(o,156-s*.6,24,15,[5,4,4,5,4,6,6,3],3.4,0,2,1);wing(o,-137-s,34,18,[0,2,1,0,2,1,1,0,2,5,5,4,4,4],5,-1.8,0);
      K.part(put(['.yy.','yWWy','yWWy','.yy.'],{y:GOLD[2],W:'#ffffff'},round(o[0])-3,round(o[1])-1),1);
      for(const[a,n,k]of[[-137-s,33,0],[156-s*.6,23,2]])if(cyc(t+k,4)===0)K.part(star(o[0]+C(a*rad)*n,max(-13,o[1]+S(a*rad)*n),'#d8ffc0',1))},

    // a hot-air balloon on a rope, with a white bear in the basket who is in no hurry
    airballoon(K){const{bx,by}=K,l=lag(K.P),t=tick(K),w=[0,1,0,-1][cyc(t,4)],X=max(-6.4,-4.5+bx*.8-l*.6),Y=2.4+by*.8+w*.5,B=[Math.max(-8,X-l*.35),27+by*.75+w*.6],R=10.6;
      const C1=[['#a81c30','#e8384a','#ff7a70','#ffb8a8'],['#c8a878','#f0dcb4','#fff6e0','#ffffff'],['#1c4a9c','#2f7ce0','#6fb4ff','#c4e4ff'],['#c8860c','#ffbe1e','#ffe05a','#fff8b8']];
      // the rope to the shoulders, and the four that carry the basket
      K.part(string([B[0]+3,B[1]],[6+bx,30+by],[13+bx,24+by],q=>cyc(round(q*26),3)?'#d8a860':'#8a5a2c'));
      for(const[a,b]of[[-4.4,-3],[-1.4,-1],[1.6,1],[4.6,3]])K.part(string([X+a,Y+12],[X+(a+b)/2,Y+16],[B[0]+b,B[1]-3],'#c49a68'));
      K.part(scan(X-R-1,Y-R-2,X+R+1,Y+15,(x,y)=>{const v=(y-Y)/R,u0=x-X;let h;if(v<-1)return null;if(v<.25)h=Math.sqrt(max(0,1-v*v))*R;else{const q=(v-.25)/1.05;if(q>1)return null;h=R*(.968-.56*q*q*(1.6-.6*q)-.06*q)}const u=u0/h;if(abs(u)>1)return null;
        const m=Math.asin(u)/PI+.5,g=m*6,i=floor(g),c=C1[i%2],lit=-u*.5-v*.62+(abs(g-i-.5)<.2?.14:0);if(g-i<.09&&i>0)return c[0];
        const s=lit>.62?3:lit>.12?2:lit>-.42?1:0;if(abs(v-.05)<.17){const z=cyc(round(u*8+40),4)<2;return abs(v-.05)>.11?GOLD[lit>.1?3:2]:z?'#ffe45c':lit>.1?'#3f8cf0':'#1c4a9c'}return c[s]}),1);
      K.part(scan(X-4,Y+12,X+4,Y+14,(x,y)=>abs(x-X)>4.4-(y-Y-12)*.6?null:cyc(round(x+20),2)?'#d8303c':'#fff0c0'),1);
      K.part([[round(X),round(Y+16),'#ffe27a'],[round(X),round(Y+15),t%2?'#ffffff':'#ff9a2e'],[round(X)+1,round(Y+16),'#ff9a2e'],[round(X)+(t%2?0:1),round(Y+15),'#ffb84a']]);
      // the bear, who waves
      const up=cyc(t,4)<2;K.part(put([up?'ww...ww.w':'ww...ww..',up?'wpwwwpw.w':'wpwwwpw..',up?'wwwwwwwww':'wwwwwwwww','wwkwkwwwe','ewwnwwe..','.rrrrrr..','..rr.....'],{w:'#ffffff',e:'#cdd6ea',p:'#ffb0bc',k:'#221626',n:'#221626',r:'#e8343a'},round(B[0])-3,round(B[1])-6),1);
      // the basket
      K.part(scan(B[0]-5,B[1],B[0]+5,B[1]+6,(x,y)=>{const u=x-B[0],v=y-B[1];if(abs(u)>4.6-(v>5?1:0))return null;if(v<1)return'#f0c078';return cyc(round(u)+(floor(v/2)%2)*2+20,4)<2?(u<0?'#d89a50':'#b87a38'):u<0?'#a86a30':'#7c4820'}),1);
      for(const s of[-1,1])K.part([[round(B[0]+s*5),round(B[1]+2),'#e8dcc0'],[round(B[0]+s*5),round(B[1]+3),'#c8b48c'],[round(B[0]+s*5),round(B[1]+4),'#a89068']],1)},

    // the grandest: a dragon of the sky, all gold, that lies in the air in one long loop behind you with a pearl in its claw
    skydragon(K){const{bx,by}=K,l=lag(K.P),t=tick(K),T=cyc(t,4),g=['#6e3606','#a8620c','#e89a1c','#ffc83c','#ffe98c','#fffbe0'],J=['#0c5a48','#12a070','#48e09c','#c8ffdc'],W=(i,a)=>S((i*1.7+T)*PI/2)*a;
      const x=(v,k=1)=>v+bx*k-l*.5*(1-k*.4),y=(v,k=1)=>v+by*k;
      // the whole body as one curve: the tail, down the right side, behind the back, up the left to the neck
      const p=curve([[x(35,.5),y(1,.7)+W(0,1),.7],[x(37,.5),y(9,.7)+W(1,1),1.7],[x(33,.6),y(18,.7)+W(2,1),2.6],[x(24),y(24),3.2],[x(13),y(29),3.6],[x(2.6),y(33.4,.6),3.9],[max(-7.6,x(-7,.6)),y(30,.6)+W(3,.8),4.3],[max(-9,x(-8.8,.6)),y(21,.7)+W(4,1),4.3],[max(-6.4,x(-4,.7)),y(14,.8)+W(5,.8),4],[x(1.6,.8),y(8.4,.9),3.6],[max(-4,x(-1.6,.8)),y(1.6,.9),3.2]],150);
      const seg=(a,b)=>{const m=new Map();for(let i=a;i<=b;i++){const[X,Y,r]=p[i],[nx,ny]=p[min(150,i+1)],[ox,oy]=p[max(0,i-1)],h=Math.atan2(ny-oy,nx-ox),c=C(h),s=S(h);
          for(const q of scan(X-r-1,Y-r-1,X+r+1,Y+r+1,(A,B)=>{const dx=A-X,dy=B-Y,d=hyp(dx,dy)/r;if(d>1)return null;const v=(-dx*s+dy*c)/r; // v<0: the back, v>0: the belly
              if(v>.42)return cyc(i,6)<1.6?'#d88a3c':v>.8?'#f0b878':'#fff0c4';const sc=cyc(i+(cyc(round(v*2.4),2)?3:0),6);return v<-.78?g[5]:sc<1.1?g[v<-.2?2:1]:sc<2.6?g[v<0?5:4]:v<-.1?g[4]:g[3]}))m.set(q[0]+','+q[1],q)}return[...m.values()]};
      // the jade mane, along the outer side of every bend
      const mane=(a,b,n,z)=>{for(let i=a;i<=b;i+=z){const[X,Y,r]=p[i],[nx,ny]=p[min(150,i+2)],[ox,oy]=p[max(0,i-2)],h=Math.atan2(ny-oy,nx-ox)/rad-90;K.part(along([X+C(h*rad)*(r-1),Y+S(h*rad)*(r-1)],h-42+W(i,9),n,5,(u,v)=>u<0||u>n||abs(v)>2.5*(1-u/n)+.2?null:v<-.4?J[3]:v<.8?J[2]:J[1]),1)}};
      mane(12,60,4.6,7);
      for(const[d,n]of[[-34,7],[30,7],[0,10]])K.part(along([p[0][0],p[0][1]+1.4],-84+d+W(0,12),n,6,(u,v)=>{const q=u/n;return q<0||q>1||abs(v)>2.5*S(PI*Math.pow(q,.6))+.2?null:v<-.4?J[3]:v<.9?J[2]:J[1]}),1); // the tuft of the tail
      K.part(seg(0,70),1);mane(76,142,5.4,7);K.part(seg(62,150),1);
      // a claw holding the pearl, which shines
      const c=p[102],Q=[max(-5.4,c[0]+6.6),c[1]+3];K.part(K.limb([c[0]+2,c[1]+1],[Q[0]-2,Q[1]-1],2.8,[g[1],g[2],g[3],g[4]]),1);
      K.part(ball(Q[0]+1.4,Q[1]+.4,3.5,3.5,['#7a7ae0','#b0c8ff','#ecf6ff','#ffffff'],(A,B,q,u,v)=>u*.5+v>.35&&q>0?'#f4bcf4':q),1);
      K.part([[Q[0]-2.4,Q[1]-1.8],[Q[0]-2.6,Q[1]+.6],[Q[0]-1.6,Q[1]+3],[Q[0]+.6,Q[1]-3]].flatMap(([a,b])=>[[round(a),round(b),g[5]],[round(a)-1,round(b),g[3]]]),1);
      // the head, looking the way you look: mane, antlers, open jaws
      const hx=round(max(-6,x(-4,.8))),hy=round(max(-10,y(-7,.9)));
      for(const[a,n,dx,dy]of[[222,8,2,2],[150,8,3,7],[200,10,2,4],[174,10,2,6]])K.part(along([hx+dx+1,hy+dy],a+W(a,6),n,6,(u,v)=>u<0||u>n||abs(v)>2.8*(1-u/n)+.3?null:v<-.4?J[3]:v<.9?J[2]:J[1]),1);
      for(const d of[1,0])K.part([[4,1],[3,0],[2,-1],[1,-2],[0,-3],[-1,-3],[2,-2],[3,-3],[3,-4]].map(([a,b])=>[hx+a+d*4,hy+b,d?'#c8803c':b<-1?'#fff4d0':'#f0c478']),1);
      K.part(put([
        '....555.......',
        '..5444455.....',
        '.444EEEE4..44.',
        '4444EkkE444554',
        '34444EE44444n4',
        '3344444433333.',
        '333333322222w.',
        '.333wrrwrrwr..',
        '.2333rrrrrr...',
        '..22333w33w...',
        '...2222333....'],{5:g[5],4:g[4],3:g[3],2:g[2],k:'#1c1024',E:T%2?'#ffffff':'#ffe8e0',w:'#ffffff',r:'#c8243a',n:'#a8620c'},hx,hy),1);
      K.part([[4,11],[5,12],[6,11],[7,11],[5,11],[6,12],[6,13],[8,11]].map(([a,b],i)=>[hx+a,hy+b,J[i%2?3:2]]),1); // a small beard
      // two long whiskers in the wind
      K.part(string([hx+13,hy+5],[hx+19,hy+5+W(1,1)],[hx+18-l*.6,hy-2+W(2,1.4)],'#fff2b0'));
      [[-13,6],[29,-5],[-14,37],[13,-10]].forEach(([a,b],i)=>{const on=cyc(i+t,4);if(on<2)K.part(star(max(-14,a+bx*.5),max(-12,min(37,b+by*.6)),'#ffe27a',on===0))})},

  });
})();
