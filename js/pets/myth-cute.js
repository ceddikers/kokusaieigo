'use strict';
// The cute mythic pets (12/26): teabear, skycorgi, parfaitcat, penguinprince, ufohamster, cottonpaca, mermeow, wishstar.
// As grand as the others, but round, soft and silly: big eyes, pink cheeks, sweets and stars. The tools are in js/wear/myth.js.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,tone,sway}=M;
  const INK='#2c1826',GO=['#8a5418','#d8982c','#ffd25a','#fff4c0'],PK=['#c04a7c','#f27cab','#ffb0cf','#ffe4f0'],WH=['#a69cc4','#d8d2ea','#f6f3fd','#ffffff'],RE=['#7a1026','#c8243c','#ff5262','#ffb0a8'];
  // a pet's own corner: p puts a place on the stage, T draws a tube, F a melted body, J a ball
  const kit=(S,x,Y,z)=>{const p=(u,v)=>[x+u*z,Y+v*z];return{p,tube:(l,r,f,o)=>M.tube(S,l.map(([u,v,e])=>[...p(u,v),max(.6,e*z)]),r,f||null,o||{},4),form:(l,f,o,u=0,v=0)=>M.form(S,l,f,o||{},[...p(u,v),z]),ball:(u,v,a,b,r,f,o)=>M.ball(S,...p(u,v),a*z,b*z,r,f,o)}};
  // big shining eyes D to the left and right of (x,y). how: 0 open, 1 closed, 2 happy, 3 surprised
  const eyes=(S,[x,y],D,how,small,c=INK,i='#8a5a78')=>{x=round(x);y=round(y);for(const s of[-1,1]){
    if(small===2){const a=x+s*D;S.part(how?[[a,y,c]]:[[a,y-1,c],[a,y,c]],{sep:0});continue}
    if(small){const a=x+(s<0?-D-1:D);S.part(how===1?[[a,y,c],[a+1,y,c]]:how===2?[[a,y-1,c],[a+1,y-1,c],[a+(s<0?0:1),y,c]]:[[a,y-1,c],[a+1,y-1,c],[a,y,c],[a+1,y,c]],{sep:0});continue}
    const a=x+s*D-1;if(how===1)S.part([[a,y,c],[a+1,y+1,c],[a+2,y,c]],{sep:0});else if(how===2)S.part([[a,y,c],[a+1,y-1,c],[a+2,y,c],[a-(s<0?1:-3),y+1,c]],{sep:0});
    else{const l=[];for(let v=-2;v<2;v++)for(let u=0;u<3;u++)l.push([a+u,y+v,u===1&&v===1?i:c]);l.push([a+1,y-1,'#ffffff',.3]);if(how===3)l.push([a,y-3,c],[a+1,y-3,c],[a+2,y-3,c]);S.part(l,{sep:0})}}};
  const cheeks=(S,[x,y],D,c='#ff9cb8')=>{x=round(x);y=round(y);S.part([[x-D-1,y,c],[x-D,y,c],[x+D,y,c],[x+D+1,y,c]],{sep:0})};
  // a small mouth: 'w' a cat's, 'o' surprised, 'u' a smile
  const mouth=(S,[x,y],k,c=INK)=>{x=round(x);y=round(y);S.part(k==='w'?[[x-2,y,c],[x-1,y+1,c],[x,y,c],[x+1,y+1,c],[x+2,y,c]]:k==='o'?[[x,y,c],[x+1,y,c],[x,y+1,'#ff7a94'],[x+1,y+1,'#ff7a94']]:k==='D'?[[x-1,y,c],[x,y,c],[x+1,y,c],[x-1,y+1,'#ff7a94'],[x,y+1,'#ff7a94'],[x+1,y+1,'#ff7a94'],[x,y+2,'#ff7a94']]:[[x-1,y,c],[x,y+1,c],[x+1,y,c]],{sep:0})};
  const HEART=['.x.x.','xxxxx','xxxxx','.xxx.','..x..'],BIG=['.xx...xx.','xxxx.xxxx','xxxxxxxxx','xxxxxxxxx','xxxxxxxxx','.xxxxxxx.','..xxxxx..','...xxx...','....x....'];
  const heart=(S,x,y,c,big=0,g=.6)=>{const R=big?BIG:HEART,w=R[0].length>>1,l=[];x=round(x);y=round(y);R.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='x')l.push([x+i-w,y+j-w,i===(big?2:1)&&j===1||big&&i===1&&j===2?'#ffffff':i>w&&j>w-1?c[1]:c[2],g])}));S.part(l,{sep:0,bare:big?0:1})};
  const star=(S,x,y,r,c,a=0,o)=>S.part(S.scan(x-r-1,y-r-1,x+r+1,y+r+1,(X,Y)=>{const u=X-x,v=Y-y,q=cos(5*(atan2(v,u)+PI/2-a)),d=hyp(u,v)/r;return d>.68+.34*q?null:[c[tone(-u/r*.6-v/r*.7+.2)],.7]}),{sep:0,...o});
  const blinkAt=(t,o=0)=>cyc(t+o,3.7)<.15;

  // ---- a very small bear in a very fine cup. Its tea is always hot, and the steam comes up as hearts.
  {const BR=['#8a4e2c','#c98650','#f3bd80','#ffe2b4'],PO=['#a593bc','#dad0e8','#faf6fd','#ffffff'],TE=['#7a3410','#c0641c','#f0983c','#ffd488'];
  M.pet('teabear',{secs:4.6,small:.6,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: a teapot flies in and pours, the cup spins like the ride at the fair, and one great heart of steam comes out
    const pour=T<0?0:span(T,.5,.7)*(1-span(T,1.55,1.7)),spin=T<0?0:ease(span(T,1.7,3.2)),ride=T<0?0:sin(span(T,1.7,3.2)*PI),pot=T<0?0:ease(span(T,0,.5))*(1-ease(span(T,1.7,2.1))),joy=T>1.2&&T<4.4;
    const X=x+(T>0?sin(spin*4*PI)*7*ride:0),Y=y-(B.up+ride*7)*z,K=kit(S,X,Y,z),{p}=K,bob=sway(t,2.8,.7),turn=spin*26+(B.happy?t*8:0),W=v=>mix(5,10.6,pow(clamp((-3.6-v)/12.4),.62));
    // the saucer, and behind the rim the bear
    K.ball(0,-1.6,13.4,2.5,PO,(a,b,l,u,v)=>u*u+v*v>.74?[GO[tone(l+.2)],0]:0>1);
    K.tube([[9,-13.6,1.5],[14.6,-13.4,1.5],[14.2,-7.6,1.4],[7,-6,1.3]],PO,(s,v,l)=>l>.3?GO[2]:null);
    const h=-22.4+bob+B.sq-pour*1.5-(joy?1:0);
    for(const s of[-1,1]){K.ball(s*6.2,h-5.6,3.1,3,BR);K.ball(s*6.2,h-5.2,1.6,1.5,PK,null,{sep:0})}
    K.form([['b',0,h+9,6.6,6]],e=>BR[tone(e.l)]);K.form([['b',0,h,8.6,7.2]],e=>BR[tone(e.l+.12)]);K.ball(0,h+3,3.6,2.7,['#d8a878','#f7dcb4','#fff3dc','#ffffff'],null,{sep:0});
    const f=p(0,h+.6),how=T>1.7&&T<3.2?2:joy||B.happy?2:blinkAt(t)?1:0;eyes(S,f,small?2:4,how,small);if(!small){cheeks(S,[f[0],f[1]+2.4],6);const[a,b]=f.map(round);S.part([[a-1,b+1,INK],[a,b+1,INK],[a+1,b+1,INK],[a,b+2,INK]],{sep:0});mouth(S,[a,b+3],joy||B.happy?'D':'u')}else S.part([[round(f[0]),round(f[1]+1),INK]],{sep:0});
    // a lump of sugar on its head
    {const[a,b]=p(0,h-8.6).map(round);S.part(small?[[a,b,'#ffffff'],[a+1,b,'#e8e0f4']]:M.fill(a-2,b-2,a+2,b+1,(q,w)=>w===b-2?'#ffffff':q<a?'#f6f0fc':'#cfc2e4'))}
    // the cup
    S.part(S.scan(X-12*z,Y-17*z,X+12*z,Y-2*z,(a,b)=>{const u=(a-X)/z,v=(b-Y)/z;if(v<-16||v>-2.8)return null;const w=v>-3.8?4:W(v);if(abs(u)>w)return null;const c=u/w,l=-c*.75+.18-(v+9)*.02;if(v<-14.7)return[GO[tone(l+.25)],.15];if(v>-3.8)return GO[tone(l)];
      const g=Math.asin(clamp(c,-1,1))/PI*24+turn,q=cyc(g,8)-4,e=v+9.6;if(!small||1){const d=hyp(q,e*1.1);if(d<1.1)return PK[0];if(d<2.7)return PK[tone(l+.1)];if(abs(q)>2.3&&abs(q)<3.7&&abs(e-1.3)<.8)return'#7cc48a'}if(abs(v+5.4)<.4)return GO[2];return PO[tone(l+.15)]}));
    {const l=[];for(let u=-8.6;u<8.7;u+=.5/z)l.push([...p(u,-15.6-.3*cos(u*.2)),TE[u<-3?3:u<4?2:1],.3]);S.part(l,{sep:0})}
    for(const s of[-1,1])K.ball(s*5.4,-15.8+(B.happy?-3:0)+(joy?sway(t,.4,.8,s):0),2.2,1.9,BR);
    // steam
    if(!small)for(let i=0;i<3;i++){const g=cyc(t/3.4+i/3,1);if(g<.92)heart(S,X+(i-1)*9*z+sin(g*7+i)*3,Y-(25+g*20)*z,i%2?PK:RE,0,.7*(1-g))}
    if(pot>0){const a=pot,px=x-22*z-(1-a)*40,py=y-43*z-(1-a)*22,tl=pour*26+a*4,Q=(u,v)=>{const c=cos(tl*rad),s=sin(tl*rad);return[px+(u*c-v*s)*z,py+(u*s+v*c)*z]},q=l=>l.map(([u,v,r])=>[...Q(u,v),r*z]);
      M.tube(S,q([[-7,-3,1.2],[-12,-3,1.2],[-11,4,1.2],[-6,4,1.2]]),GO,null,{},4);M.tube(S,q([[5,3,2.6],[10,0,1.8],[12.4,-4.4,1.3]]),PO,null,{},4);const[cx,cy]=Q(0,0);M.ball(S,cx,cy,8.2*z,7*z,PO,(a,b,l,u,v)=>hyp(cyc(u*8+v*2,5)-2.5,v*7)<1.6?PK[tone(l+.1)]:abs(v+.62)<.09?GO[2]:0>1);M.ball(S,...Q(0,-7.4),2*z,1.7*z,GO);
      if(pour>0){const[a0,b0]=Q(13,-4.6),l=[];const n=round(30*span(T,.55,.75)),n0=round(30*span(T,1.5,1.65));for(let i=n0;i<n;i++){const g=i/30,A=mix(a0,X-2*z,out(g)),V=mix(b0,Y-16*z,g*g);for(let d=-1;d<2;d++)l.push([A+d,V,TE[d<0?3:d?1:2],.5])}S.part(l,{sep:0});M.motes(S,8,.5,(i,g)=>[X+(hash(i,1)-.5)*14,Y-17*z-sin(g*PI)*6,TE[3],.8])}}
    if(ride>.05&&!small){const l=[];for(let i=0;i<46;i++){const a=t*9+i*.09;l.push([X+cos(a)*17,y-7*z-ride*7+sin(a)*5,i%3?PK[2]:'#ffffff',(1-i/46)*.9])}M.dots(S,l,{under:1})}
    if(T>3){const g=span(T,3,4.4),r=out(span(T,3,3.4));if(g<1){heart(S,X,Y-(34+out(g)*12)*z,PK,1,1);S.lamp(X,Y-(34+out(g)*12)*z,24*r*(1-g),PK[2],.8);if(T<3.5)S.flash=max(S.flash,.18*(1-span(T,3,3.3)));for(let i=0;i<10;i++){const a=i*.628,q=out(span(T,3,4)),d=q*(16+8*hash(i,2));if(q<1)heart(S,X+cos(a)*d*1.2,Y-40*z+sin(a)*d*.8,i%2?PK:RE,0,1-q)}}}
  }}}})}

  // ---- a corgi with wings that are much too small for it. It does not know.
  {const CO=['#a5521a','#e38c34','#ffb962','#ffe0a4'],CL=['#93a8dc','#c6d6f6','#eef5ff','#ffffff'];
  M.pet('skycorgi',{secs:4.4,small:.56,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: it sees its own tail, chases it into a whirlwind, and comes down on the cloud with a bump
    const run=T<0?0:ease(span(T,.25,.7))*(1-span(T,2.5,2.62)),lift=T<0?0:ease(span(T,.4,1.7))*(1-pow(span(T,2.35,2.65),2))*17,fall=T>=2.65?1-span(T,2.65,3.2):0,ph=T<0?0:pow(span(T,.25,2.62),1.4)*9,f0=T>.25&&T<2.62?cos(ph*2*PI):1,f=abs(f0)<.24?(f0<0?-.24:.24):f0;
    const Y=y-(3.6+B.up+lift)*z,K=kit(S,x,Y,z),{p}=K,wig=(cyc(t,4.2)<1.5||B.happy||T>2.65)?sin(t*17)*1.5:0,sq=B.sq*.8+fall*2.4,u=a=>a*f;
    // the cloud
    const puff=[[-12,-1.6,4.6,3],[-5,-3.4,6,4],[3,-3,6.4,4],[10.5,-1.8,5,3.2],[0,-1.4,13,2.6]];M.form(S,puff.map(([a,b,c,d],i)=>['b',a+sway(t,4+i,.5,i)+(a>0?1:-1)*fall*4,b+(i<4?sway(t,3,.3,i):0),c+fall,d-fall*.8]),e=>e.v>.2?null:CL[tone(e.l+.18)],{},[x,y,z]);
    // the wings: small, white, and very busy
    const fl=sin(t*(lift>0||B.up>0?26:8))*20,wing=(o,s)=>{for(const[a,l]of[[-168,11],[-142,14],[-114,14.5]])M.feather(S,p(u(o),-16+sq),f<0?180-(a+fl*s):a+fl*s,l*1.15*z,5*z,['#b9b4e0','#e6e4f8','#ffffff','#ffffff'],{tip:['#ffffff',GO[3]],glow:.45})};wing(-1,.7);
    // the far legs, the behind with its white trousers, the long body, the near legs
    const st=B.run?sin(B.run*2*PI)*3:run>0?sin(t*40)*3:0,leg=(a,d,c)=>K.tube([[u(a),-6+sq,2.7],[u(a+d),-1.4,2.2]],c);leg(-6.4,-st,[CO[0],CO[0],CO[1],CO[2]]);leg(5.6,st,[CO[0],CO[0],CO[1],CO[2]]);
    K.form([['b',u(-10.6)+wig*.7*f,-11.4+sq,2.6,2.4]],e=>CO[tone(e.l+.3)]);
    K.form([['t',[[u(-6.6)+wig*f,-9.4+sq,6],[u(0),-9.8+sq,5.4],[u(5.6),-10.4+sq,5.6]]]],e=>{const a=e.u/f;return e.v>-7.4+sq||a>7.4?WH[tone(e.l+.4)]:hyp((a+10.6-wig)/3.6,(e.v+7.6)/4.6)<1?WH[tone(e.l+.25)]:CO[tone(e.l+.06)]});
    leg(-8+wig*.6,st,WH);leg(7,-st,WH);
    wing(1.4,1);
    // the head: two great ears, a white stripe, the tongue out
    const hx=8.6,hy=-18.6+sq*1.3+sway(t,2.6,.5),H=(a,b)=>p(u(hx+a),hy+b);
    for(const s of[-1,1]){const w=B.up>2||lift>2?-1.5:sway(t,3.1,.6,s);S.poly([H(s*2.4,-4),H(s*6.8+w,-13.4),H(s*7.8,-3)],CO[s<0?2:1]);S.poly([H(s*3.8,-5),H(s*6.4+w,-11.2),H(s*6.6,-4)],PK[s<0?2:1])}
    K.form([['b',u(hx),hy,8.2*max(.7,abs(f)),6.9],['b',u(hx+.4),hy+3.4,5.2,3.6,1.5]],e=>{const a=(e.u-u(hx))/f,b=e.v-hy;return abs(a-.4)<(b<-1?1.2+(b+7)*.12:0)||e.i===1||b>2.6&&abs(a)<6?WH[tone(e.l+.4)]:CO[tone(e.l+.12)]});
    if(f0>.2){const g=p(u(hx+.4),hy+.2),happy=B.happy||T>2.9,how=run>0?3:happy?2:blinkAt(t,1)?1:0;eyes(S,g,small?2:4,how,small);const[a,b]=g.map(round);if(!small){S.part([[a-1,b+1,INK],[a,b+1,INK],[a+1,b+1,INK],[a,b+2,INK]],{sep:0});cheeks(S,[a,b+2],6);mouth(S,[a,b+3],run>0?'o':'D')}else S.part([[a,b+1,INK],[a,b+2,'#ff7a94']],{sep:0})}
    // a red scarf with a gold star
    K.tube([[u(3.6),-13+sq,1.8],[u(7.6),-10.8+sq,2.2],[u(11.4),-12.6+sq,1.7]],RE);K.tube([[u(3.8),-12.4+sq,1.8],[u(0)-lift*.2*f,-13+sq+sway(t,1.3,1),1.4],[u(-3.4)-lift*.2*f,-14.4+sq+sway(t,1.3,1.8),.8]],RE);star(S,...p(u(7.8),-9.6+sq),(small?3.6:3)*z,GO);
    if(run>0){const l=[];for(let j=0;j<4;j++)for(let i=0;i<34;i++){const a=t*(15-j)+j*1.7+i*.1,r=(9+j*3.4)*(.6+run*.4);l.push([x+cos(a)*r*1.25,y-(3+j*8)*z+sin(a)*r*.28,i<8?'#ffffff':j%2?CL[1]:GO[3],(1-i/34)*.8])}M.dots(S,l.filter(q=>1),{});}
    if(T>.8&&T<4)for(let i=0;i<9;i++){const g=span(T,.8+i*.2,2.2+i*.2);if(g>0&&g<1)heart(S,x+cos(i*2.2+g*5)*(8+g*16),y-12-g*34,i%2?PK:RE,0,1-g)}
    if(fall>0){M.shock(S,x,y-1,out(1-fall)*30,5,1-fall,CL,.25,{under:1});for(let i=0;i<9;i++){const a=PI+i/8*PI,r=out(1-fall)*24;M.ball(S,x+cos(a)*r,y-2+sin(a)*r*.45,3.2*fall+.6,2.6*fall+.6,CL)}}
    if(T>2.7&&T<3.9)for(let i=0;i<3;i++){const a=t*5+i*2.1;star(S,...[p(u(hx),hy-10)].map(([a1,b1])=>[a1+cos(a)*8,b1+sin(a)*2.4])[0],2.6,GO,a)}
  }}}})}

  // ---- a kitten in a parfait. It was only going to taste the cream.
  {const KT=['#c9784e','#f2b482','#ffdcb4','#fff6e6'],OR=['#b85a20','#ee9440','#ffbc6c','#ffdca0'],CM=['#d6a8c0','#f3d5e2','#fff2f6','#ffffff'],GL=['#7f9fd8','#b8d4f8','#e6f4ff','#ffffff'];
  const berry=(K,u,v,r=1)=>{K.form([['b',u,v,2.6*r,2.4*r],['b',u,v+1.6*r,1.8*r,2*r]],e=>cyc(e.u*1.3+e.v*2.1,2.6)<.5?GO[2]:RE[tone(e.l+.1)]);K.tube([[u-1.6*r,v-2*r,.7],[u,v-2.6*r,.9],[u+1.6*r,v-2*r,.7]],['#2c7a3c','#4eb457','#8ee27c','#d4ffb0'])};
  M.pet('parfaitcat',{secs:4.6,small:.545,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: it dives in, something bubbles, and it comes up again on a fountain of fruit
    const dive=T<0?0:ease(span(T,.15,.5))*(1-out(span(T,1.25,1.4))),shake=T>.5&&T<1.3?sin(T*60)*1.1:0,leap=T<0?0:sin(span(T,1.25,2.5)*PI)*15,fly=T<0?0:span(T,1.25,1.5)*(1-ease(span(T,3.2,3.6)));
    const X=x+shake,Y=y-B.up*z,K=kit(S,X,Y,z),{p}=K,h=-26+sway(t,2.6,.6)+B.sq+dive*13-leap,W=v=>mix(4.2,9.8,pow(clamp((-6-v)/12),.6)),happy=B.happy||T>1.25;
    // behind: a wafer, a chocolate stick, the tail
    K.tube([[7,-16,1.5],[11.4,-31,1.5]],['#a5672c','#d89a50','#f5c884','#ffe6b8'],(s,v,l,a,b)=>(a+b)%3===0?'#b87838':null);K.tube([[5,-16,1],[6.4,-29,1]],['#3a1810','#6a3020','#985038','#d08c68'],(s)=>s<.4?PK[2]:null);
    if(dive<.5||leap>0)K.tube([[-6,-17-leap,2],[-11,-19-leap+sway(t,2,1),2],[-13,-25-leap+sway(t,2,1.6),1.9],[-10.6,-28.4-leap+sway(t,2,2),1.4]],KT,(s)=>s>.75?OR[2]:cyc(s*7,2)<.7?OR[1]:null);
    // the kitten
    if(leap>1)K.form([['b',0,h+9,5.4,6.4],['b',-3,h+15,2,2],['b',3,h+15,2,2]],e=>KT[tone(e.l+.1)]);
    for(const s of[-1,1]){S.poly([p(s*2.6,h-4),p(s*7.4,h-11.6),p(s*8,h-1.6)],s<0?OR[2]:KT[2]);S.poly([p(s*4.2,h-5),p(s*6.8,h-9.4),p(s*7,h-3)],PK[1])}
    K.form([['b',0,h,8.8,7]],e=>(e.u<-1.6&&e.v-h<-1.4+e.u*.12?OR:KT)[tone(e.l+.16)]);
    {const g=p(0,h+.8),how=happy?2:blinkAt(t,.5)?1:0;eyes(S,g,small?2:4,how,small);if(!small){cheeks(S,[g[0],g[1]+2],6);const[a,b]=g.map(round);S.part([[a,b+1,PK[0]]],{sep:0});mouth(S,[a,b+2],happy?'D':'w');for(const s of[-1,1])S.part([[a+s*7,b,KT[0]],[a+s*8,b,KT[0]],[a+s*7,b+2,KT[0]],[a+s*8,b+3,KT[0]]],{sep:0})}}
    // the cherry on top; it comes down last
    {const g=T<1.25?1:span(T,2.7,3.3),b=T<1.25?0:g<1?(1-g*g)*-46:0,by=h-8.4+(T>=1.25?b:0)-(T>=3.3?abs(sin(span(T,3.3,3.9)*2*PI))*3*(1-span(T,3.3,3.9)):0);if(T<1.25||T>2.7){K.tube([[0,by-1,.6],[1.4,by-5,.6],[4,by-6.6,.6]],['#2c6a34','#4c9c48','#7ccc60','#c0f090']);K.ball(0,by,2.8,2.6,RE)}}
    // the cream round its neck, and its paws on it
    K.form([['b',-8,-17.6,3.4,3],['b',-3.6,-16.8,4,3.4],['b',2,-16.6,4.2,3.4],['b',7.2,-17.4,3.8,3.2]],e=>CM[tone(e.l+.24)]);berry(K,-9,-20.6);if(!small)for(const[a,b,c]of[[-4,-17.6,'#7be0c8'],[1,-18.6,PK[1]],[4.8,-17,GO[2]],[8.4,-18.6,'#8ab8ff']])S.part([[...p(a,b).map(round),c]],{sep:0});
    if(dive<.3&&leap<2)for(const s of[-1,1])K.ball(s*4.4+.4,-18.4-(B.happy?2:0),2.2,1.8,KT);
    // the glass and what is in it
    S.part(S.scan(X-11*z,Y-17*z,X+11*z,Y-5*z,(a,b)=>{const u=(a-X)/z,v=(b-Y)/z;if(v<-16.6||v>-5.4)return null;const w=W(v);if(abs(u)>w)return null;if(abs(u)>w-1/z*.9)return[GL[u<0?3:1],.15];const c=u/w,e=v+sin(u*.8+1)*.5+(T>.5&&T<1.3?sin(u*2+T*40)*.8:0),l=tone(-c*.8+.1);if(c<-.5&&c>-.74&&v<-8)return['#ffffff',.2];
      if(e<-14.4)return CM[max(1,l)];if(e<-12)return PK[l];if(e<-10.6)return CM[max(1,l)];if(e<-8.6)return cyc(a*3+b*5,7)<3?'#fff0b8':OR[l];return cyc(a*5+b*3,11)<1?'#ff9aa8':RE[l]}));
    K.tube([[0,-5.6,1.3],[0,-2,1]],GL);K.ball(0,-1.2,5.8,1.5,GL);K.ball(0,-4,1.7,1.3,GL);
    if(!small)M.motes(S,5,2.4,(i,g)=>[x+(hash(i,3)-.5)*26,y-12-g*22,g<.5?'#ffffff':PK[2],1-g],{under:1});
    // the fountain of fruit
    if(fly>0){const F=[(a,b)=>berry(kit(S,a,b,1),0,0,1),(a,b)=>{M.ball(S,a,b,3.4,3.4,['#b84a08','#f08a1c','#ffb63c','#ffe69a'],(X,V,l,u,v)=>abs(hyp(u,v)-.8)<.1?'#fff2c0':cyc(atan2(v,u)*6/(2*PI),1)<.13&&hyp(u,v)<.8?'#fff2c0':0>1)},(a,b)=>{M.ball(S,a,b,2.6,2.6,['#3a2a7a','#5a4ac0','#8a80ec','#d0ccff'])},(a,b)=>{M.ball(S,a,b,3.2,3.2,['#2c6a1c','#5cae34','#98dc5c','#e4ffb0'],(X,V,l,u,v)=>hyp(u,v)<.3?'#f8ffe0':hyp(u,v)<.55&&(X+V)&1?'#24480f':0>1)}];
      for(let i=0;i<10;i++){const g=span(T,1.25+i*.03,1.8+i*.03),a=T*3.4+i*.628,r=out(g)*(17+3*sin(T*3+i)),A=X+cos(a)*r*1.15,V=mix(Y-18,Y-30+sin(a)*r*.62,out(g)),down=span(T,3.1,3.6);if(g>0&&down<1)F[i%4](A,V+down*down*40)}
      if(T<2)M.shock(S,X,Y-18*z,out(span(T,1.25,1.9))*30,6,span(T,1.25,1.9),PK,.6);if(T<1.6)S.flash=max(S.flash,.2*(1-span(T,1.25,1.55)));
      M.dots(S,Array.from({length:26},(_,i)=>{const g=span(T,1.25,2.4+hash(i,1)*.5),a=-PI/2+(hash(i,2)-.5)*2.4;return g<=0||g>=1?null:[X+cos(a)*g*44*hash(i,3),Y-18+sin(a)*g*46+g*g*44,CM[2+i%2],1]}).filter(Boolean))}
  }}}})}

  // ---- the crown prince of the penguins, aged three months
  {const GR=['#56607a','#8b99b4','#c3cede','#f0f4fa'],BK=['#10121e','#242a40','#424c6a','#7683a6'],OG=['#a8480c','#ee8420','#ffb84c','#ffe2a0'],CP=['#5c0a24','#a81838','#e23450','#ff8c88'],IC=['#4a8ed8','#8ccaf8','#d0f0ff','#ffffff'];
  M.pet('penguinprince',{secs:4.8,small:.57,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: a bow, a run, and a slide on its belly right through the picture and round again
    const sl=T>.95&&T<3.05,off=T<0?0:T<.95?0:T<1.95?pow(span(T,.95,1.95),1.25)*130:T<3.05?mix(-105,0,out(span(T,1.95,3.05))):0,wave=T<0?0:span(T,0,.2)*(1-span(T,.65,.8)),end=T>3.05&&T<4.7;
    const wad=B.run?sin(B.run*2*PI)*1.6:0,Y=y-B.up*z,K=kit(S,x+off,Y,z),{p}=K,q=B.sq,crown=(u,v,a=0)=>{const R=(m1,n)=>p(u+m1*cos(a)-n*sin(a),v+m1*sin(a)+n*cos(a));for(const[s,h]of[[-3.6,-4],[0,-5.6],[3.6,-4]]){S.poly([R(s-2,0),R(s,h),R(s+2,0)],[GO[s<0?3:s?1:2],.3]);if(!small)S.part([[...R(s,h).map(round),'#ffffff',.6]],{sep:0})}M.tube(S,[[...R(-4.8,0),1.3*z],[...R(4.8,0),1.3*z]],GO);if(!small)S.part([[...R(0,-.2).map(round),RE[2],.5],[...R(-3,-.2).map(round),IC[1],.5],[...R(3,-.2).map(round),IC[1],.5]],{sep:0})};
    const face=(u,v,r=1)=>{K.form([['b',u,v,8.2,7.4]],e=>{const a=e.u-u-.6,b=e.v-v;return hyp((a+3.4)/4.3,(b-.8)/4.7)<1||hyp((a-3.6)/4.3,(b-.8)/4.7)<1?WH[tone(e.l+.45)]:BK[tone(e.l-.05)]});
      const g=p(u+.6,v+.6),happy=B.happy||sl||end;eyes(S,g,small?2:4,happy?2:blinkAt(t,2)?1:0,small?2:0);const[a,b]=g.map(round);S.part(small?[[a,b+1,OG[2]],[a+1,b+1,OG[1]]]:[[a-1,b+1,OG[2]],[a,b+1,OG[3]],[a+1,b+1,OG[1]],[a,b+2,happy?'#ff7a94':OG[1]],...(happy?[[a,b+3,OG[0]]]:[])],{sep:0});if(!small)cheeks(S,[a,b+3],5)};
    if(sl){ // flat on its belly, the cape flying
      M.cloth(S,p(-1,-11),p(4,-10),17*z,[20*z,-6*z],(u,v,s,a,b)=>v>.88?WH[max(1,s)]:CP[s],{wave:2.4,lift:1.6,z},{});K.tube([[-11,-3,2],[-15.4,-3.4,1.6]],OG);
      K.form([['b',-2,-5.6,11,5.6]],e=>e.v>-4?WH[tone(e.l+.5)]:GR[tone(e.l+.1)]);K.tube([[-1,-7,2.4],[-7,-10.4+sin(t*20),1.8]],GR);face(9,-9.4);crown(8.4,-16.4,.1);
      const l=[];for(let i=0;i<60;i++){const a=x+off-i*1.6*z-8;l.push([a,y,i%5?IC[2]:'#ffffff',.6*(1-i/60)],[a,y+1,IC[1],.5*(1-i/60)])}M.dots(S,l);
      M.dots(S,Array.from({length:22},(_,i)=>{const g=cyc(T*2.6+hash(i,1),1);return[x+off+8-g*46*hash(i,2)-4,y-sin(g*PI)*(6+15*hash(i,3)),i%3?IC[2]:'#ffffff',1-g*.6]}));for(let i=0;i<4;i++){const g=cyc(T*1.7+i*.25,1);star(S,x+off-14-g*34,y-10-hash(i,4)*18,3.4*(1-g)+.8,i%2?GO:IC,T*8+i)}return}
    // the cape, behind
    M.cloth(S,p(-7,-16.6+q),p(6,-16.6+q),(14.8-q)*z,[10*z,6*z],(u,v,s,a,b)=>v>.84?(cyc(a*3+b*7,9)<1?BK[1]:WH[max(1,s)]):CP[s],{wave:.8,z},{});
    for(const[s,f]of[[-1,-4],[1,4]])K.ball(f+s*.4+wad*s,-1.2,3.4,1.5,OG);
    K.form([['b',wad*.4,-9.4+q*.6,8.4,8.8]],e=>hyp((e.u-1)/6.2,(e.v+8.2)/7.4)<1?WH[tone(e.l+.4)]:GR[tone(e.l+.08)]);
    K.tube([[-7.2,-14+q,2.4],[-10.4,-10.6+q-(B.happy?6:0)+wad,2.2],[-11,-7+q-(B.happy?12:0)+wad,1.4]],GR);
    const hy=-22.4+q*1.4+sway(t,2.8,.5)+wave*2.5;
    // the collar of white fur, the head, the crown
    face(.4+wave*2,hy);crown(.4+wave*2.4,hy-7+(B.up>2?-1.5:0),wave*.2);
    K.form([-6.6,-3.4,.2,3.8,6.8].map((u,i)=>['b',u,-15+q+(2-abs(i-2))*.7,2.6,2.2]),e=>cyc(round(e.x)*5+round(e.y)*3,13)<1&&!small?BK[1]:WH[tone(e.l+.35)]);star(S,...p(.4,-12.4+q),(small?3:2.6)*z,GO);
    // the sceptre
    const up=B.happy?7:T>=0&&T<.9?wave*6:end?6:0,sx=11.6,sy=-10+q-up;K.tube([[sx+.4,sy+8.6,.8],[sx+1.2,sy-8,.8]],GO);{const[a,b]=p(sx+1.4,sy-11);star(S,a,b,(small?4.4:4)*z,GO,sway(t,3,.2),{});if(!small){S.lamp(a,b,12,GO[2],.5+.2*sin(t*3));if(cyc(t,2)<.3)M.glint(S,a-1,b-1,GO[3],1)}}
    K.tube([[7,-14+q,2.4],[10.4,-11.6+q-up*.5,2.2],[sx,sy,1.7]],GR);
    if(end){const g=span(T,3.05,4.6);if(T<3.4)S.flash=max(S.flash,.16*(1-span(T,3.05,3.4)));for(let j=0;j<3;j++){const g1=span(T,3.1+j*.28,4.1+j*.28);if(g1<=0||g1>=1)continue;const cx=x+[-20,16,-2][j],cy=y-[40,46,56][j];for(let i=0;i<14;i++){const a=i*PI/7,r=out(g1)*(15-j*2);M.dots(S,[0,1,2].map(d=>[cx+cos(a)*(r-d*1.6),cy+sin(a)*(r-d*1.6)+g1*g1*9,d?[GO[2],IC[1],PK[1]][j]:'#ffffff',1-g1]))}}}
    if(!small)M.motes(S,5,3,(i,g)=>[x+(hash(i,3)-.5)*32,y-38+g*34,'#ffffff',.8*sin(g*PI)],{under:1});
  }}}})}

  // ---- a hamster from a very small planet, here to study sunflower seeds
  {const HM=['#94481c','#d88436','#ffb45e','#ffd9a0'],MT=['#46508e','#8b98d4','#cad6fa','#ffffff'],MI=['#1c8a7c','#3ed8b8','#8affdc','#e4fff6'],LI=['#ff6a8c','#ffd25a','#7dffb8','#6ac8ff','#c890ff'];
  const seed=(S,x,y,r,a)=>{const c=cos(a),s=sin(a);S.part(S.scan(x-r*1.5,y-r*1.5,x+r*1.5,y+r*1.5,(X,Y)=>{const u=((X-x)*c+(Y-y)*s)/r,v=(-(X-x)*s+(Y-y)*c)/r,w=.78*sqrt(max(0,1-u*u*.55))*(u<0?1+u*.62:1);return abs(u)>1.35||abs(v)>w*.8?null:abs(cyc(v*4,2)-1)<.36?'#f8f0e0':v<0?'#5a5468':'#38324a'}))};
  M.pet('ufohamster',{secs:5,small:.59,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: the beam lifts a sunflower seed as big as the hamster, which eats it whole and flies a lap of honour
    const beam=T<0?.55:T<2?mix(.55,1.25,ease(span(T,.1,.5))):T<4?0:mix(0,.55,span(T,4,4.5)),lift=T<0?0:ease(span(T,.5,1.75)),full=T>=1.75?1-ease(span(T,4.2,4.9)):0,lap=T>=2.3&&T<4;
    const g=span(T,2.3,4),a=ease(g)*4*PI,ox=lap?sin(a)*(24+10*sin(g*PI))*(g<.5?1:1):0,oy=lap?-(1-cos(a))*13:0,tilt=lap?cos(a)*.34*sin(g*PI):sway(t,3.4,.05)+(T>0&&T<.5?sin(T*50)*.05:0),h=15+sway(t,2.4,1.3)+B.up*.7+(T>=0&&T<2?3:0),cx=x+ox,cy=y-h*z+oy,co=cos(tilt),si=sin(tilt),R=(u,v)=>[cx+(u*co-v*si)*z,cy+(u*si+v*co)*z],IN=(X,Y)=>{const u=(X-cx)/z,v=(Y-cy)/z;return[u*co+v*si,-u*si+v*co]};
    // the beam
    if(beam>0){S.part(S.scan(cx-16*z,cy,cx+16*z,y,(X,Y)=>{const v=(Y-cy)/max(1,y-cy),w=mix(4,11.5,v)*beam*z*1.1,u=(X-cx)/w;if(abs(u)>1)return null;const b=cyc(Y*.5+t*7,4)<1.4;if(!((X+Y)&1)&&!b)return null;if(b&&(X+Y)%3===0)return null;return[abs(u)>.8?MI[2]:b?MI[3]:MI[2],.55]}),{sep:0,bare:1,under:1});M.dots(S,Array.from({length:round(22*z*beam)},(_,i,n=round(22*z*beam))=>[cx+(i/(n-1)-.5)*22*z*beam,y,MI[2],.6]),{under:1});if(!small)S.lamp(cx,y-4,20*beam,MI[1],.6);
      if(!small&&T<0)M.motes(S,4,2.6,(i,q)=>{const X=cx+(hash(i,5)-.5)*13+sin(q*9+i)*1.4,Y=y-q*(y-cy-5);return[[X,Y,'#4a4458',.1],[X,Y+1,'#f8f0e0',.1],[X+1,Y+1,'#4a4458',.1]]})}
    if(T>.45&&T<1.75){const s=1-span(T,1.55,1.75);seed(S,cx+sin(T*7)*2,mix(y-6,cy+1,lift),max(1.5,7.4*s),PI/2+sin(T*5)*.5)}
    // the hamster under its dome
    {const[dx,dy]=R(0,-2.6);S.part(S.scan(dx-12*z,dy-16*z,dx+12*z,dy+3,(X,Y)=>{const[u,v]=IN(X,Y);return v>-1||hyp(u/10.4,(v+3.4)/12.6)>1?null:[v<-11+u*.3?'#2c4a86':v<-6?'#22386e':'#1a2a58',.1]}))}
    const hv=-8.4+sway(t,1.9,.4)+(B.happy?-1:0),fat=1+full*.32,[hx,hy]=R(0,hv);
    for(const s of[-1,1]){const[a1,b1]=R(s*4.6,hv-4.6);M.ball(S,a1,b1,2.3*z,2.3*z,HM);M.ball(S,a1,b1+.3,1.1*z,1.1*z,PK,null,{sep:0})}
    M.form(S,[['b',0,4.4,5.8,4],['b',0,0,6.4*fat,5.4],['b',-4.4*fat,2,3.4*fat,3*fat],['b',4.4*fat,2,3.4*fat,3*fat]],e=>e.v>1.4-abs(e.u)*.12&&e.v<6||!small&&abs(e.u)<1&&e.v<-1?WH[tone(e.l+.45)]:HM[tone(e.l+.14)],{},[hx,hy,z]);
    {const chew=full>0&&!lap,f=[hx,hy+.4*z];eyes(S,f,small?2:4,B.happy||lap||full>0&&T<2.3?2:blinkAt(t,2.6)?1:0,small);const[a1,b1]=f.map(round);if(!small){S.part([[a1,b1+1,PK[0]]],{sep:0});cheeks(S,[a1,b1+2],6+round(full*2));S.part([[a1-1,b1+2,INK],[a1,b1+(chew&&cyc(t,.3)<.15?3:2),INK],[a1+1,b1+2,INK],[a1,b1+3,'#ffffff']],{sep:0});for(const s of[-1,1])M.ball(S,...R(s*2.6,hv+5.6),1.5,1.3,HM)}else S.part([[a1,b1+1,PK[0]]],{sep:0})}
    // the dome: only its edge and what shines on it
    {const[dx,dy]=R(0,-2.6);S.part(S.scan(dx-12*z,dy-15*z,dx+12*z,dy+3,(X,Y)=>{const[u,v]=IN(X,Y),q=hyp(u/10.4,(v+3.4)/12.6);if(v>-2||q>1)return null;if(q>1-.085/z)return[u<0?MI[3]:MI[2],.5];const e=atan2(v+3.4,u);return q>.72&&q<.72+.12/z&&(e<-2.1&&e>-2.7)?['#ffffff',.6]:q>.74&&q<.74+.1/z&&e>-.7&&e<-.45?['#ffffff',.5]:null}),{sep:0});
      const[ax,ay]=R(0,-16),[bx,by]=R(sway(t,1.4,1),-20);M.tube(S,[[ax,ay,.7],[bx,by,.6]],MT);star(S,bx,by-1.6*z,3.3*z,cyc(t,1)<.5?GO:PK);if(!small)S.lamp(bx,by-1,9,GO[2],.4)}
    // the saucer and its lights
    S.part(S.scan(cx-17*z,cy-8*z,cx+17*z,cy+8*z,(X,Y)=>{const[u,v]=IN(X,Y),q=hyp(u/15.4,(v+.2)/3.9);if(q>1)return hyp(u/7,(v-2.6)/3)<1&&v>0?[MI[tone(-u/7+.2)],.4]:null;const l=-u/15.4*.55-(v+.2)/3.9*.7+.1;return abs(v-.9+u*u*.006)<.55?PK[tone(l+.3)]:v<-1.2&&hyp(u/9.6,(v+2.6)/1.3)<1?MT[1]:MT[tone(l+.12)]}));
    for(let i=0;i<7;i++){const u=(i-3)*4.1,[a1,b1]=R(u,2.1-u*u*.012),on=cyc(i+floor(t*(T>=0?9:4)),5)<2;const c=LI[i%5];S.part(small?[[round(a1),round(b1),on?c:MT[0],on?.7:0]]:[[round(a1),round(b1),on?'#ffffff':c,on?.9:.2],[round(a1)+1,round(b1),c,on?.9:.2],[round(a1),round(b1)+1,c,on?.9:.2]],{sep:0})}
    if(lap){const l=[];for(let j=1;j<100;j++){const g2=max(0,g-j*.0024),a2=ease(g2)*4*PI;for(let d=0;d<5;d++)l.push([x+sin(a2)*(24+10*sin(g2*PI)),y-15*z-(1-cos(a2))*13+d*1.5-2,LI[d],.9*(1-j/100)])}M.dots(S,l,{under:1})}
    if(T>1.7&&T<2.5){const q=span(T,1.7,2.4);if(q<1){M.shock(S,cx,cy-4,out(q)*28,5,q,GO,.8,{under:1});M.rays(S,cx,cy-6,10,12+q*8,18+q*14,T,GO[2])}}
    if(T>4)M.motes(S,8,.8,(i,q)=>[cx+cos(i*2.4)*(8+q*14),cy-8+sin(i*2.4)*(8+q*10),LI[i%5],1-q])
  }}}})}

  // ---- an alpaca of cotton candy. Please do not lick it.
  {const A1=['#c868a8','#f49ccc','#ffc8e4','#fff0fa'],A2=['#8a70d0','#b8a0f4','#dccdff','#f8f2ff'],A3=['#5a94d8','#90c8f8','#c4e8ff','#f2fcff'],SK=['#c89a80','#f0cdb0','#ffe8d4','#ffffff'],SP=['#ff5a7c','#ffcf3c','#4cd890','#4aa8ff','#a46cff'];
  M.pet('cottonpaca',{secs:5,small:.575,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: it takes a deep breath and swells until it floats, goes off with a pop, and stands there with nothing on
    const pump=T<0?0:(ease(span(T,.1,.45))+ease(span(T,.6,.95))+ease(span(T,1.1,1.5)))/3,pop=T>=1.75,bare=pop?1-out(span(T,3.5,3.9)):0,g=T<0?1:pop?mix(1,.0,bare)*(1+.25*sin(span(T,3.5,4.2)*PI)):1+pump*.62,lift=T<0?0:pop?16*(1-pow(span(T,1.75,2.1),2)):ease(span(T,.9,1.7))*16,fr=T>=1.75&&T<3.5;
    const Y=y-(B.up+lift)*z,K=kit(S,x,Y,z),{p}=K,q=B.sq*.7,st=B.run?sin(B.run*2*PI)*3.4:lift>1?sin(t*12)*1.4:0,br=small?0:sway(t,2.6,.35),cold=fr&&T>2.2?sin(t*46)*.5:0;
    const fluff=(l,o={})=>K.form(l,e=>{const n=noise(e.u*.13+t*.1+(o.s||0)*3,e.v*.15+4)*1.7-.42+(e.u-e.v*.3)*.012,c=[A1,A2,A3][clamp(floor(n*3),0,2)];return !small&&noise(e.u*.55+7,e.v*.55)>.67&&e.l>-.3?c[max(0,tone(e.l+.2)-1)]:c[tone(e.l+.22)]});
    const leg=(u,d,far)=>{K.tube([[u,-7+q,2.1],[u+d,-1.6,1.8]],far?[SK[0],SK[0],SK[1],SK[2]]:SK);if(!small){const[a,b]=p(u+d,-.6).map(round);S.part([[a-1,b,A1[0]],[a,b,A1[0]],[a+1,b,A1[0]]],{sep:0})}};
    leg(-6,-st,1);leg(4.6,st,1);
    if(bare>.02&&T>=1.75){K.form([['t',[[-6.4+cold,-9.6,3.7],[3.4+cold,-9.8,3.6]]],['t',[[3.4+cold,-11,2.8],[6.6+cold,-18,2.2],[7.4+cold,-22,2.4]]],['b',-9.8,-10.6,1.4,1.4]],e=>SK[tone(e.l+.15)]);if(!small)S.part([[...p(-4,-9).map(round),'#ff9cb8'],[...p(-3,-9).map(round),'#ff9cb8']],{sep:0})}
    if(g>.12){const G=u=>u*g,b=(u,v,r,s=r,i=0)=>['b',-1.6+G(u+1.6),-11.6+q+G(v+11.6)+br*.4,(r+br*.6)*g+sway(t,3+i*.4,.18,i),(s+br*.5)*g];
      fluff([b(-10.8,-13.6,3.4,3.2,1)]);fluff([b(-1.6,-11.4,10,6.6),b(-7.4,-13.2,5,4.8,1),b(-2.4,-16,5.4,4.4,2),b(3,-15,5.2,4.8,3),b(5.4,-10.6,4.6,4.8,4),b(-7.6,-8.6,4.6,4,5),b(-1,-7.6,5.6,3.6,6)])}
    leg(-8,st);leg(6.4,-st);
    const hx=9+cold,hy=-26.6+q*1.5+sway(t,3,.5)-(T>0&&!pop?pump*3:0);
    if(g>.12)fluff([['t',[[5.6,-15+q,4.4*min(1.3,g)],[7.8,-20+q,4.2*min(1.3,g)],[8.4,-23.6+q,3.8*min(1.2,g)]]]],{s:.3});
    // the bow
    if(!fr||1){const[a,b]=[6.4,-18.4+q];for(const s of[-1,1])S.poly([p(a+4,b),p(a+4+s*4.6,b-3),p(a+4+s*4.6,b+2.6)],RE[s<0?2:1]);K.ball(a+4,b,1.4,1.4,RE)}
    // ears, face, the curl on its forehead
    for(const s of[-1,1])K.tube([[hx-.6+s*2.8,hy-3,1.5],[hx-1+s*4.6,hy-7.4+(fr?2.5:0)+sway(t,3,.4,s),.9]],SK);
    K.form([['b',hx,hy,5.8,5.2],['b',hx+2.8,hy+2,3.8,3]],e=>SK[tone(e.l+.24)]);
    if(g>.12)fluff([['b',hx-1.4,hy-5.6,4.8*min(1.35,g),3.2*min(1.35,g)],['b',hx+1.8,hy-5,3*min(1.3,g),2.4*g],['b',hx-4.6,hy-2.6,2.6*g,2.8*g]],{s:.6});
    {const f=p(hx+(small?1.4:1.2),hy+(small?-.2:1.4)),how=fr?(T<2.3?3:0):B.happy||T>3.6?2:T>0&&T<1.75?1:blinkAt(t,.9)?1:0;eyes(S,f,small?1.5:3,how,small?2:0,INK,'#8a6ac0');const[a,b]=f.map(round);if(!small){cheeks(S,[a-.6,b+2+(T>0&&!pop?0:0)],4+(T>0&&!pop?1:0));S.part([[a+1,b+2,PK[0]],[a+2,b+2,PK[0]]],{sep:0});mouth(S,[a+1,b+3],fr?'o':'u')}else S.part([[a+1,b+1,PK[0]]],{sep:0})}
    // sprinkles on the fluff
    if(g>.5)S.part([[-9,-14],[-5,-9],[-3.4,-17.4],[1,-12],[-6.6,-17],[3.6,-16.4],[4.6,-9],[-.6,-7],[7.4,-31],[-10,-9.6]].map(([u,v],i)=>{const[a,b]=i===8?p(hx-1.6,hy-5.4):p(-1.6+(u+1.6)*g,-11.6+(v+11.6)*g);return[round(a),round(b),SP[i%5],.25]}).flatMap(e=>small?[e]:[e,[e[0]+1,e[1]+(e[0]&1),e[2],.25]]),{sep:0});
    if(!small&&T<0)M.motes(S,5,2.8,(i,h)=>[x+(hash(i,3)-.5)*30,y-14-h*22,h<.4?'#ffffff':[A1,A2,A3][i%3][1],1-h],{under:1});
    // the pop
    if(pop&&T<3.6){const h=span(T,1.75,2.3),X=x-1,V=y-(12+16)*z;if(T<2)S.flash=max(S.flash,.32*(1-span(T,1.75,2)));if(h<1){M.shock(S,X,V,out(h)*38,8,h,A1,.85);for(let i=0;i<12;i++){const a=i*.524,r=out(h)*(20+10*hash(i,1));M.ball(S,X+cos(a)*r,V+sin(a)*r*.8,5*(1-h)+.7,4.4*(1-h)+.7,[A1,A2,A3][i%3])}}
      M.dots(S,Array.from({length:44},(_,i)=>{const e=span(T,1.75,2.9+hash(i,1)*.7);if(e<=0||e>=1)return null;const X1=X+(hash(i,2)-.5)*86*out(e),Y1=V-14*sin(min(1,e*2.4)*PI/2*1)*hash(i,3)*1.6+e*e*46;return Y1>y+1?null:[X1,Y1,SP[i%5],.9]}).filter(Boolean).flatMap(([a,b,c,l],i)=>[[a,b,c,l],[a+(i%2),b+1-(i%2),c,l]]))}
    if(T>=3.5&&T<4.5){const h=span(T,3.5,4.2);if(h<1)M.shock(S,x,y-13*z,out(h)*26,5,h,A3,.8);for(let i=0;i<5;i++){const e=span(T,3.6+i*.08,4.5);if(e<1&&e>0)heart(S,x+(i-2)*8,y-28-e*16,i%2?PK:A1,0,1-e)}}
  }}}})}

  // ---- a kitten of the sea, who brings the sea along
  {const FU=['#8d90c8','#c6cdf0','#f0f4ff','#ffffff'],SC=['#0c5a8a','#1ca0bc','#4ee0d8','#c0fff0'],FN=['#7a4ac8','#b07cf4','#ff9ee0','#ffe0f6'],WA=['#2c7ad8','#5cc0ff','#a8ecff','#ffffff'],RB=['#ff7a9c','#ffc25c','#fff08a','#7deca0','#6cc8ff','#b490ff'];
  M.pet('mermeow',{secs:4.8,small:.62,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: the bubble bursts, it leaps like a dolphin through a rainbow of its own, and splashes down into a new one
    const free=T>=.45&&T<3,g=ease(span(T,.5,2.55)),wob=T>=0&&T<.45?sin(T*60)*T*3:0,a=free?g*2*PI:0,bub=free?0:T>=3?out(span(T,3,3.5))*(1+.12*sin(span(T,3.2,4.2)*4*PI)*(1-span(T,3.2,4.2))):1;
    const ox=free?-sin(a)*20:0,oy=free?-(1-cos(a))*17:0,ang=free?(g<=0||g>=1?0:-a):sway(t,4.4,.1),by=-15.4+sway(t,3,1.1)-B.up*.8,cx=x+ox*z,cy=y+by*z+oy*z,co=cos(ang),si=sin(ang),R=(u,v)=>[(u*co-v*si),(u*si+v*co)],A=[cx,cy,z],P=(u,v)=>{const[a1,b1]=R(u,v);return[cx+a1*z,cy+b1*z]},Tq=(l,r,f)=>M.tube(S,l.map(([u,v,e])=>[...P(u,v),max(.6,e*z)]),r,f||null,{},4),bl=(u,v,r,s=r)=>['b',...R(u,v),r,s];
    // the rainbow of the leap
    if(free&&g>0){const l=[];for(let j=0;j<70;j++){const g2=g-j*.007;if(g2<=0)break;const a2=g2*2*PI;for(let d=0;d<6;d++){const r=1+(d-2.5)*.085;l.push([x-sin(a2)*20*r*z,y+(by-(1-cos(a2))*17*1-(r-1)*-17*cos(a2)*-1)*z,RB[d],.9*(1-j/70)])}}M.dots(S,l,{under:1})}
    if(bub>0){S.lamp(cx,cy,small?0:22,WA[1],.35);S.part(S.scan(cx-15*z,cy-15*z,cx+15*z,cy+15*z,(X,Y)=>{const u=(X-cx)/z,v=(Y-cy)/z,e=atan2(v,u),r=13.6*bub*(1+.025*sin(e*3+t*2.2)+wob*.04*sin(e*4)),d=hyp(u,v)/r;return d<1&&v>5+sin(u*.6+t*2.4)*.9+(small?-1:0)?[(X+Y)&1?WA[0]:'#3a8ce4',.12]:null}),{sep:0,bare:1,under:1})}
    // the tail, with fins like a silk fan
    const sw=sway(t,free?.5:2.4,free?2:1.3);for(const[d,l]of[[-46,8.6],[-8,9.4],[30,8.2]]){const[a1,b1]=P(7.4,5.6+sw);M.feather(S,[a1,b1],d-24+sw*6+ang/rad,l*z,4.6*z,FN,{glow:.35})}
    Tq([[-1.6,1,4.6],[-3.6,6,4],[.6,9+sw*.4,3],[5,8+sw*.8,2],[7.6,5.6+sw,1.4]],SC,(s,v,l,X,Y)=>!small&&cyc(X+(Y&1)*2,4)<1&&(Y&1)?SC[3]:null);
    M.feather(S,P(-5.4,2),170+sway(t,1.6,14)+ang/rad,6*z,4*z,FN,{glow:.3});
    // the kitten
    M.form(S,[bl(-1,-1,4.6,4.4)],e=>FU[tone(e.l+.2)],{},A);const up=B.happy||free?-3:0;for(const s of[-1,1])Tq([[s*3.4-.6,-1.6,1.9],[s*5.6-.6,.6+up+sway(t,2,.6,s),1.7]],FU);
    const hx=.4,hy=-6.4;for(const s of[-1,1]){S.poly([P(hx+s*2.2,hy-3.6),P(hx+s*6.8,hy-10.6),P(hx+s*7.4,hy-1.4)],FU[s<0?3:1]);S.poly([P(hx+s*3.6,hy-4.4),P(hx+s*6.2,hy-8.6),P(hx+s*6.4,hy-2.6)],FN[2])}
    M.form(S,[bl(hx,hy,8,6.5)],e=>FU[tone(e.l+.3)],{},A);
    {const f=P(hx+.4,hy+.8),happy=B.happy||free||T>3;eyes(S,f,small?2:4,happy?2:blinkAt(t,3)?1:0,small,'#1c2050','#3ab8e8');if(!small){cheeks(S,[f[0],f[1]+2],6);const[a1,b1]=f.map(round);S.part([[a1,b1+1,PK[0]]],{sep:0});mouth(S,[a1,b1+2],happy?'D':'w','#1c2050')}}
    // a shell by its ear, and a pearl
    {const[a1,b1]=P(hx-5.4,hy-5.4);for(const d of[-150,-115,-80,-45])M.feather(S,[a1,b1+2*z],d+ang/rad,5*z,3*z,FN,{glow:.3},{sep:0});M.ball(S,a1,b1+1.8*z,1.4*z,1.4*z,WH,null,{sep:0})}
    // the bubble's skin and the two fish that live in it
    if(bub>0){for(let i=0;i<(small?0:2);i++){const a1=t*1.1+i*PI,u=cos(a1)*10*bub,v=sin(a1)*2+(i?9:5.6),d=-sin(a1);if(d*1<0&&0)continue;const[X,Y]=[round(cx+u*z),round(cy+v*z)],s=d<0?-1:1,c=i?['#d8621c','#ff9a3c','#ffe08a']:['#a83a7c','#ff7ac0','#ffd0ec'];S.part([[X,Y,c[1]],[X+s,Y,c[1]],[X-s,Y,c[1]],[X,Y-1,c[2]],[X+s,Y-1,c[2]],[X,Y+1,c[0]],[X-2*s,Y-1,c[1]],[X-2*s,Y+1,c[0]],[X+2*s,Y,INK]],{sep:0})}
      S.part(S.scan(cx-17*z,cy-17*z,cx+17*z,cy+17*z,(X,Y)=>{const u=(X-cx)/z,v=(Y-cy)/z,e=atan2(v,u),r=13.6*bub*(1+.025*sin(e*3+t*2.2)+wob*.04*sin(e*4)),d=hyp(u,v)/r;if(d>1)return null;if(d>1-.072/z)return[RB[floor(cyc(e/PI*3+t*.5,6))],.5];if(d>.76&&d<.76+.09/z&&e<-1.9&&e>-2.75)return['#ffffff',.8];if(d>.78&&d<.78+.08/z&&e>.5&&e<.85)return['#ffffff',.5];return null}),{sep:0});
      if(!small)M.motes(S,4,2.2,(i,q)=>[cx-9+i*6+sin(q*8+i)*1.2,cy+10-q*19,i%2?WA[2]:'#ffffff',.6])}
    M.dots(S,Array.from({length:small?8:13},(_,i,n=small?8:13)=>[x+(i-(n-1)/2)*(small?1:1.2),y,WA[free?1:0],.2]),{under:1});
    // bursts of water
    const splash=(T0,X,Y,n)=>{const h=span(T,T0,T0+.8);if(h<=0||h>=1)return;M.shock(S,X,Y,out(h)*30,5,h,WA,.7,{under:1});M.dots(S,Array.from({length:n},(_,i)=>{const e=-PI/2+(hash(i,T0*10)-.5)*3.6,v=16+26*hash(i,2);return[X+cos(e)*v*h*1.1,Y+sin(e)*v*h+h*h*34,WA[1+i%3],1-h*.5]}).flatMap(([a1,b1,c,l],i)=>i%2?[[a1,b1,c,l]]:[[a1,b1,c,l],[a1+1,b1,c,l],[a1,b1+1,WA[1],l]]))};splash(.45,x,y-15*z,30);splash(2.55,x,y-13*z,36);if(T>2.55&&T<2.8)S.flash=max(S.flash,.2*(1-span(T,2.55,2.8)));
    if(T>3)for(let i=0;i<6;i++){const e=span(T,3+i*.12,4.4);if(e>0&&e<1){const X=x+(i-2.5)*9,Y=y-22-e*26,r=1.4+i%3*.8;S.part(S.scan(X-r-1,Y-r-1,X+r+1,Y+r+1,(a1,b1)=>{const d=hyp(a1-X,b1-Y);return d<=r+.3&&d>r-.8?[WA[2],.6]:null}),{sep:0,bare:1})}}
  }}}})}

  // ---- a star that has not fallen yet, in a cradle that is the moon
  {const ST=['#d07c14','#ffb82c','#ffe25c','#fff8c4'],MO=['#8a8cc8','#c9c4ee','#f3ecd8','#fffdf0'],CL=['#7c84c8','#aeb8ec','#dce4fc','#ffffff'],RB=['#ff8fb0','#ffc878','#fff29a','#9af0b4','#8ad0ff','#c4a4ff'];
  M.pet('wishstar',{secs:5.2,small:.57,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: it shoots up out of the picture, shooting stars rain down, and it comes back down as the last and biggest one
    const crouch=T<0?0:sin(span(T,0,.4)*PI)*2.4,go=T<.4?0:pow(span(T,.4,.85),1.7),gone=T>.85&&T<2.5,fall=T<2.5?0:span(T,2.5,3),hit=T>=3?1-span(T,3,3.7):0,rock=(sway(t,3.6,7)+(T>=3?sin((T-3)*13)*16*hit:0))*rad;
    const my=-11+sway(t,3.6,.5)-B.up*.7,cx=x,cy=y+my*z,co=cos(rock),si=sin(rock),P=(u,v)=>[cx+(u*co-v*si)*z,cy+(u*si+v*co)*z];
    // a small cloud under it all
    M.form(S,[['b',-9.4,-1.6,4,2.6],['b',-3.6,-2.8,5,3.4],['b',3,-2.6,5.4,3.6],['b',9.6,-1.6,4.2,2.8],['b',0,-1,11,2]].map(([a,b,c,d,e],i)=>[a,b+hit*.8*(i%2?1:-1)+(i?sway(t,4,.6,i):0),c+sway(t,3.4,.3,b),d,e]),e=>e.v>.2?null:CL[tone(e.l+.18)],{},[x,y,z]);
    if(!small)S.lamp(cx,cy-4,26,ST[2],.35);
    // the moon
    S.part(S.scan(cx-17*z,cy-17*z,cx+17*z,cy+17*z,(X,Y)=>{const a=(X-cx)/z,b=(Y-cy)/z,u=a*co+b*si,v=-a*si+b*co,d=hyp(u,v+1.6),e=hyp(u-1.6,v+8.2);if(d>12.4||e<11.6)return null;const l=-u*.045-(v+1.6)*.02+.12+(e-13)*-.05;return hyp(u+5.4,v-5)<1.5||hyp(u-3.4,v-8)<1.1?MO[1]:[MO[tone(l+(d>11.4?-.45:0))],.2]}));
    // a tiny star on a thread from the moon's horn
    if(!small){const[a,b]=P(12,-5.6);const n=5+sway(t,2,.6);M.dots(S,Array.from({length:round(n)},(_,i)=>[a+sin(t*1.7)*i*.2,b+i,CL[1],.1]));star(S,a+sin(t*1.7)*1,b+n+2,2.8,ST,sin(t*1.7)*.3)}
    // the star
    if(!gone){let u=.4,v=-9.4+crouch,sx=1,sy=1-crouch*.05+B.sq*-.05,ax=0,ay=0,w=sway(t,3,.07);if(go>0&&T<.86){ay=-go*96;sy=1.25;sx=.84}if(fall>0&&fall<1){ax=-(1-fall)*62;ay=-(1-fall)*78;w=T*16}if(hit>0){const h=sin(hit*3*PI)*hit;sx=1+h*.16;sy=1-h*.16}if(B.up)ay-=B.up*.7*z;
      const[qx,qy]=P(u,v),X=qx+ax,Y=qy+ay,r=(small?10.6:10.4)*z;
      // the comet's tail: a ribbon of colours
      const tail=(n,dx,dy)=>{const l=[];for(let i=0;i<n;i++){const e=i/n,A=X-dx*i,V=Y-dy*i+sin(i*.35-t*5)*1.4*e*z;for(let d=0;d<6;d++){if((d<1||d>4)&&e>.75)continue;l.push([A+(dy?(d-2.5)*1.2:0),V+(dy&&!dx?0:(d-2.5)*1.15*z*(1-e*.35))+(3.4*z),e>.86?'#ffffff':RB[d],.55*(1-e*.7)])}}M.dots(S,l,{under:1})};
      if(go>0&&T<.86)tail(46,0,-1);else if(fall>0&&fall<1)tail(46,.9,1.1);else tail(small?17:round(17+sway(t,2.4,2)),1,0);
      if(!small)S.lamp(X,Y,20,ST[2],.7);
      S.part(S.scan(X-r*1.35,Y-r*1.35,X+r*1.35,Y+r*1.35,(a,b)=>{const u1=(a-X)/sx,v1=(b-Y)/sy,q=cos(5*(atan2(v1,u1)+PI/2-w)),d=hyp(u1,v1)/r,e=.8+.215*q+.035*cos(10*(atan2(v1,u1)+PI/2-w));if(d>e)return null;const l=(-u1*.5-v1*.75)/r+.42*sqrt(max(0,1-d*d))-.1;return[ST[d>e-.09&&l<0?0:tone(l+.12)],.3]}));
      const how=fall>0&&fall<1?3:hit>0||B.happy||T>3?2:T>0&&T<.86?0:blinkAt(t,1.4)?1:0,f=[X,Y+.8*z];eyes(S,f,small?2:4,how,small,'#5a2c10','#c07420');if(!small){cheeks(S,[f[0],f[1]+2],6,'#ff9468');mouth(S,[f[0],f[1]+2],T>=0?'D':'u','#5a2c10')}
      if(!small&&cyc(t,2.4)<.35)M.glint(S,X-5,Y-6,'#ffffff',1)}
    if(!small)M.motes(S,6,2.6,(i,g)=>[x+(hash(i,4)-.5)*40,y-14-hash(i,6)*26,g<.5?'#ffffff':RB[i%6],sin(g*PI)],{under:1});
    // the rain of shooting stars
    if(T>.8&&T<3.2)for(let i=0;i<13;i++){const g=span(T,.85+i*.13,1.35+i*.13);if(g<=0||g>=1)continue;const X1=x-70+hash(i,1)*104,Y1=y-92+hash(i,2)*18,X=X1+g*46,Y=Y1+g*78,l=[];if(Y>y)continue;for(let j=0;j<20;j++)l.push([X-j*.9,Y-j*1.5,j<3?'#ffffff':RB[i%6],1-j/20],[X-j*.9+1,Y-j*1.5,RB[i%6],.8*(1-j/20)]);M.dots(S,l,{under:i%2});star(S,X,Y,3+hash(i,3)*2,ST,T*9)}
    if(T>=3&&T<4.8){const g=span(T,3,3.9);S.flash=max(S.flash,.34*(1-span(T,3,3.25)));if(g<1){M.shock(S,x,cy-8*z,out(g)*42,8,g,ST,.8);M.rays(S,x,cy-9*z,12,14+out(g)*12,22+out(g)*26,T*.8,RB[floor(T*9)%6])}for(let i=0;i<16;i++){const e=span(T,3,4.1+hash(i,1)*.6);if(e<1){const a=i*.393,r=out(e)*(20+18*hash(i,2));star(S,x+cos(a)*r,cy-9*z+sin(a)*r*.8+e*e*18,3*(1-e)+.9,[RB[i%6],RB[i%6],RB[i%6],'#ffffff'],T*5+i)}}}
  }}}})}
})();
