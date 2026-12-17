'use strict';
// More big moves: First sunrise and Avalanche. Same shape as the ones in js/passives.js; the shared tools are in BIG_KIT.
(()=>{
  const{R,clamp,GOLD,SNOW,dim,night,span,front,each,ink,inside,poly,line}=BIG_KIT;
  const dith=(x,y,l)=>l>=4||l===3&&(x&1)+(y&1)<2||l===2&&(x+y&1)===0||l===1&&!(x&1)&&!(y&1); // see-through in quarters
  const dense=W=>{const o=[];for(let i=0;i<W.length-1;i++){const[a,b]=W[i],[c,d]=W[i+1],n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let s=0;s<n;s++)o.push([Math.round(a+(c-a)*s/n),Math.round(b+(d-b)*s/n)])}o.push(W[W.length-1]);return o};
  const at=(list,k)=>{for(const[t,v]of list)if(k<t)return v;return list[list.length-1][1]}; // a value that changes in steps

  // ======== 5. Avalanche: the sword goes into the snow, a crack runs up the mountain, and the mountain comes down
  const EDGE='#2c3a70',MR=['#0f1733','#17224a','#22325f'],MS=['#33497f','#5570aa','#88a2d6','#cbdcf8'],SPARK=['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'];
  // a heap of snow: bulges drawn bottom first, each lit on its own with a shadowed crease under it, one dark edge round the lot
  const heap=(p,B,base,keep)=>{const m=new Map(),put=(x,y,c)=>{if(x>-8&&x<208&&y>-8&&y<120)m.set((y+8)*512+x+8,c)};if(base)base(put);
    (keep?B:B.slice().sort((a,b)=>b[1]-a[1])).forEach(([X,Y,r])=>{X=Math.round(X);Y=Math.round(Y);for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=Math.hypot(i,j);if(d>r)continue;const l=(i*.8+j)/r;put(X+i,Y+j,d>r-1.5&&i*.5+j>r*.3?SNOW[0]:l<-.5?SNOW[3]:l<.3?SNOW[2]:SNOW[1])}});ink(p,m,EDGE)};
  // one loose lump with its own edge
  const lump=(p,x,y,r)=>heap(p,[[x,y,r]]);
  // the mountain: a tall peak right over the monster and a lower one beside it, the snow running down in fingers of every length, a gully down the face
  const MT=[[18,106],[56,72],[78,58],[96,47],[108,36],[118,30],[128,34],[140,27],[156,18],[170,11],[178,6],[186,12],[196,19],[208,24],[216,30],[216,106]],gx=y=>170-(y-14)*.34;
  const FING=[...Array(26)].map((_,i)=>{const x=24+R(i,70)*185;return[x,4+R(i,71)**1.5*28,1.2+R(i,72)*2.4,(x-178)/90*.6+(R(i,73)-.5)*.2]}); // fingers of every length, leaning down the fall line
  let MTN=null;const mountain=()=>MTN||(MTN=poly(MT,(x,y)=>{const sl=29+Math.sin(x*.11)*4+R(x>>2,74)*3,lit=x<178+(y-6)*.38&&!(x>118&&x<128+(y-30)*.2&&y>30&&x>118+(y-30)*.9),rim=!inside(MT,x-1.99,y-1.99);
    let snow=y<sl;if(!snow)for(const[fx,L,w,lean]of FING){const t=y-sl;if(t>=0&&t<L&&Math.abs(x-fx-t*lean)<w*(1-t/L)+.3){snow=true;break}}
    if(snow&&Math.abs(x-gx(y))<1&&y>20)return MS[1];
    if(snow)return rim&&lit?MS[3]:lit?MS[2]:MS[1];return rim?MR[2]:lit?MR[2]:MR[1]}));
  const COR=[[155,21],[163,15],[171,10],[178,4],[182,7],[175,13],[167,18],[158,23]];
  let CRK=null;const cracks=G=>CRK||(CRK=[dense([[52,G+7],[57,G+6],[62,G+7],[68,G+5],[75,G+6],[82,G+4],[90,G+5],[97,G+3],[105,G+4],[112,G+2],[118,G+2]]),dense([[118,77],[124,70],[122,64],[130,58],[128,52],[137,46],[135,40],[145,34],[143,29],[152,26],[158,23]])]);
  // a crack of light that tears along its path, then cools in steps to a dark scar. Its forks open as it passes; it closes from the far end
  const tear=(T,p,P,k,t0,dur,shut)=>{if(k<t0)return;const n=P.length;let head=-1;
    P.forEach(([x,y],i)=>{const age=k-t0-i/n*dur;if(age<0)return;head=i;if(shut&&k>shut+(n-i)/n*6)return;
      const c=age<1.5?'#ffffff':age<4?'#a6e8ff':age<9?'#57c1f0':age<16?'#2a7fc4':'#1a2a5a';p(x,y+1,'#070c24');p(x,y,c);if(age<4)p(x,y-1,'#57c1f0');
      if(i%13===7)for(let q=1;q<5;q++)p(x+q*(i%2?1:-1)*.6,y+(i%26<13?q:-q)*.8,age<5?'#a6e8ff':'#1a2a5a')});
    if(head>=0&&head<n-1)T.glint(p,2,P[head][0],P[head][1],3,SPARK)};
  // the snow front coming down the gully, nearer and bigger every frame
  const yF=k=>20+56*clamp((k-39)/19)**1.5,Rh=y=>3+(y-20)*.3,FAR=[MS[1],MS[2],MS[3],'#e3edfc'];
  // the wall behind the trees, then the same wall coming down: [top, half width, centre x, bottom, boil, squareness]. Flat-topped while it stands, a round heap once it lands
  const DOME=k=>k<65?[79-at([[57,0],[58,9],[59,19],[60,30],[61,41],[62,50],[63,56],[64,60],[65,62]],k),Math.min(58,40+(k-57)*2.6),150,T0.G+1,1,3]
    :[at([[66,24],[67,31],[68,40],[69,50],[70,58],[71,66],[72,75],[79,79],[100,80],[104,85],[108,90]],k),at([[66,62],[67,63],[68,62],[69,58],[70,54],[71,50],[72,47],[100,46],[104,40],[108,32]],k),150-4*clamp((k-65)/5),T0.G+5,clamp((74-k)/8),k<71?3:2];
  const T0={G:94};
  const surface=(x,D)=>{const[top,w,cx,bot,,n]=D,a=Math.min(1,Math.abs(x-cx)/w);return bot-(bot-top)*Math.sqrt(Math.max(0,1-a**n))}; // the top of the heap at x
  const bulges=(k,D)=>{const[top,w,cx,bot,boil]=D,F=[],C=[],ry=bot-top,sc=Math.min(1,w/56);
    for(let i=0;i<16;i++){const row=Math.floor(i/5),a=((i%5)/2-1+(row%2)*.25)*.72+(R(i,82)-.5)*.4,r=(3+R(i,84)*7)*sc+1,x=cx+a*w;F.push([x,bot-(bot-surface(x,D))*(.08+row*.22+R(i,83)*.14)+r*.3,r*(1+.06*boil*Math.sin(k*.9+i*1.7))])} // lumps all over its face
    for(let i=0;i<18;i++){const a=-1+2*(i+.5)/18+(R(i,80)-.5)*.06,r=((6+R(i,81)*6)*sc+1.5)*(1+.1*boil*Math.sin(k*1.1+i*2.3))*(Math.abs(a)>.9?.75:1),x=cx+a*(w-r*.45);C.push([x,surface(x,D)+r*.55-boil*a*5,r])} // big lumps all along the crest, higher toward the mountain
    if(D[5]>2)for(const s of[-1,1])for(let v=.15;v<.8;v+=.22){const r=(5+R(v*9+s,89)*3)*sc+1;C.push([cx+s*(w-r*.6),bot-v*ry,r])} // and down its sides
    return F.sort((a,b)=>b[1]-a[1]).concat(C.sort((a,b)=>b[1]-a[1]))};
  // the body is in shadow in a band just under the crest, so the crest hangs over it
  const dome=(p,k,D,more=[])=>{const[top,w,cx,bot,,n]=D,ry=bot-top;heap(p,bulges(k,D).concat(more.sort((a,b)=>b[1]-a[1])),put=>{for(let y=Math.floor(top);y<=bot;y++)for(let x=Math.floor(cx-w);x<=cx+w;x++){const a=Math.abs(x-cx)/w,b=(bot-y)/ry;if(a**n+b*b<=.92)put(x,y,n>2&&b>.62&&b<.86?SNOW[0]:SNOW[1])}},1)};
  // powder streaming up off the crest of the wall
  const spray=(T,p,k,D)=>{for(let b=0;b<15;b++){const t=56+b*.6,age=k-t;if(age<0||age>9)continue;const x=D[2]+(R(b,86)*2-1)*D[1]*.85;T.puff(p,age,x,surface(x,D)-4-age*1.6,5+R(b,87)*4,SNOW,b+120)}};
  const ROCKS=[[-26,-48,70,6],[22,-42,74,5],[-4,-60,79,7]]; // three lumps the crash throws up, coming down on the heap one by one: [dx, top, lands, size]
  const avalanche={len:120,hits:()=>[65,70,74,79],shakes:[[65,14],[70,4],[74,4],[79,8]],
    squash:k=>k<65||k>=71?1:k<67?.78:k<69?.86:.94,
    hero:[[{head:[-1,0],face:'calm'},8],[{body:[0,-2],hand:[28,12],blade:84,farHand:[26,13],near:[0,-2],far:[0,-2],face:'shout',cape:-2},7],[{body:[2,4],hand:[27,23],blade:88,farHand:[25,23],near:[-2,0],far:[3,0],face:'shout',cape:3},2],
      [{body:[2,3],hand:[27,24],blade:88,farHand:[25,24],near:[-2,0],far:[3,0],face:'calm',cape:1},40],[{body:[1,3],head:[-1,0],hand:[27,24],blade:88,farHand:[25,24],near:[-2,0],far:[3,0],face:'hurt',cape:6},16],
      [{body:[2,3],hand:[27,24],blade:88,farHand:[25,24],near:[-2,0],far:[3,0],face:'calm',cape:2},20],[{body:[0,-2],hand:[24,17],blade:-62,farHand:[22,22],near:[0,-2],far:[0,-2],face:'happy',cape:-2},3],[{hand:[24,22],blade:-55,face:'happy'},24]],
    under(T,k){if(k>120)return;const m=front(T),G=T.ST_G,g=T.g;T0.G=G;night(T,span(k,10,14,120),.62);const lv=Math.floor(span(k,10,14,120)*4+1e-9),
      back=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<T.ST_W&&y<T.ST_H&&!m.has(y*T.ST_W+x)&&dith(x,y,lv))g[y][x]=c},
      over=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<T.ST_W&&y<=G+1)g[y][x]=c};
      each(mountain(),back);
      // the cornice: a lip of snow over the shoulder that trembles, then snaps off in three pieces and drops into the gully
      if(k<45){const sh=k>=33&&k<38?(k&1?1:-1):0;for(let q=0;q<3;q++){const f=k<38?0:k-38,x0=155+q*9,dy=f*f*.6+f*q*.5,dx=sh-f*(.6+q*.3);if(f>6)continue;
        const sl=poly(COR,(x,y)=>x>=x0&&x<x0+9?(y<7+(178-x)*.7?SNOW[3]:SNOW[2]):null),mv=new Map();sl.forEach((c,key)=>mv.set(key+Math.round(dy)*512+Math.round(dx),c));ink(back,mv,EDGE)}
        if(k<38)line(back,158,24,182,9,1,'#070c24');if(k>=31&&k<38)line(back,157,23,181,8,1,k<33?'#ffffff':k<35?'#a6e8ff':'#57c1f0')} // its fracture glows
      if(k>=33&&k<40)for(let i=0;i<5;i++){const q=(k-33+i*2)%6;back(158+i*4.5,22-i*3+q*q*.7,q<3?SNOW[3]:MS[3])} // bits fall off it while it shakes
      // the crack: along the snow from the sword, into the trees, then up the mountain to the cornice
      const[c1,c2]=cracks(G);tear(T,(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<T.ST_W&&y<T.ST_H)g[y][x]=c},c1,k,16,7,96);if(k<40)tear(T,back,c2,k,23,8);
      if(k>=39&&k<106){const F=Math.min(k,58),Y=yF(F),thin=at([[62,1],[65,.7],[68,.4],[999,0]],k);
        // the track it leaves: churned snow down the couloir, rough at the edges
        if(k>=58)for(let y=20;y<79;y++){const c=gx(y),h=1.5+(y-18)*.16;for(let x=Math.floor(c-h-2);x<=c+h+2;x++){const e=Math.abs(x-c)/h+(R(y*3+(x>c?1:0),90)-.5)*.35;if(e<=1.05)back(x,y,e>.85?MS[0]:R(x*5+y*71,92)<.2?MS[2]:MS[1])}}
        // the powder it throws up stays behind it and rises off the slope: a plume up the couloir
        for(let b=0;b<36;b++){const tb=40+b*.5,age=k-tb;if(age<0||age>9||tb>58.5)continue;const yb=yF(tb),r=Rh(yb);T.puff(back,age,gx(yb)+(R(b,91)*2-1)*r*.6,yb-r*.4-age*.9,1.5+r*.45,yb<58?FAR:SNOW,b+100)}
        if(thin){const B=[],hs=y=>(1+(y-18)*.12)*thin,body=put=>{for(let y=18;y<=Y;y++){const c=gx(y),h=hs(y);for(let x=Math.floor(c-h);x<=c+h;x++){const s=(x-c)/h;put(x,y,s<-.3?SNOW[3]:s<.4?SNOW[2]:SNOW[1])}}};
          // the stream pouring down from where the cornice was, lumps boiling along its edges
          for(let y=Y-3;y>20;y-=2.6+(y-18)*.05)for(const s of[-1,1]){const r=(1+(y-18)*.05)*(.8+R(Math.round(y)*2+s,94)*.5)*thin;B.push([gx(y)+s*hs(y)*.85,y+Math.sin(k*.8+y*.5)*.5,r])}
          // and its head: a ball of lumps rolling down toward us, the front ones moving down its face, bigger every frame
          if(k<59){const r=Rh(Y),cx=gx(Y),L=[];B.push([cx,Y,r*.62]);for(let j=0;j<10;j++){const a=j*.63+k*.5,z=Math.cos(a);if(z<-.1)continue;L.push([z,[cx+(R(j,95)-.5)*1.5*r,Y+Math.sin(a)*r*.52,r*(.36+R(j,96)*.16)*(.75+.25*z)]])}L.sort((a,b)=>a[0]-b[0]).forEach(q=>B.push(q[1]))}
          heap(back,B,body,1)}}
      // the wall rises over the trees behind the monster, powder streaming off its crest
      if(k>=57&&k<65){const D=DOME(k);spray(T,over,k,D);dome(over,k,D)}},
    fx(T,k){const p=T.p,G=T.ST_G,mx=T.mx;T0.G=G;
      // where the sword went in: snow over the buried blade, a little heap round it, and the snow it threw
      if(k>=15&&k<92&&T.hand){const h=T.hand,x=Math.round(h.x+Math.cos(h.a)*9);for(let y=G-1;y<G+7;y++)for(let i=-2;i<=2;i++){const c=T.g[y]&&T.g[y][x+i+6];if(c)p(x+i,y,c)}
        for(const[i,j,c]of[[-3,0,SNOW[1]],[-2,-1,SNOW[2]],[-1,-1,SNOW[3]],[1,-1,SNOW[2]],[2,-1,SNOW[1]],[3,0,SNOW[0]],[-2,0,SNOW[2]],[2,0,SNOW[1]],[-1,0,SNOW[3]],[1,0,SNOW[2]],[0,0,SNOW[2]]])p(x+i,G+j,c);
        T.puff(p,k-15,x,G+1,6);T.bits(p,k-15,x,G-2,12,SNOW,{sp:2.4,up:2.4,seed:44,life:10});T.glint(p,k-15,x-1,G-6,4,SPARK)}
      // the crest comes over the monster: streaks of falling snow, then the wall itself, down onto it and into a heap
      if(k>=63&&k<69)for(let i=0;i<14;i++){const u=k-63,x=mx-56+i*8+R(i,45)*6,y=8+R(i,46)*26+u*(10+R(i,47)*5);if(y<G+2)line(p,x,y,x+1,y-9,1,i%2?'#ffffff':SNOW[1])}
      // powder boiling up off it and out of the crash, behind the heap: puffs that keep coming, fewer and smaller in steps, then none
      if(k>=65&&k<90)spray(T,p,k,DOME(64));
      for(let b=0;b<30;b++){const t=65+b*.8,age=k-t;if(age<0||age>9)continue;const s=b%2?1:-1,x=mx-4+s*(8+R(b,48)*(20+b*1.6))*(s<0?.85:1);T.puff(p,age,x,surface(x,DOME(Math.min(72,Math.round(t))))-4-R(b,50)*10,b<12?11:b<22?8:5,SNOW,b+140)}
      // the crest topples: its lumps come over the top and fall down the front, over the monster, bigger as they come. They are one body with the heap
      const top=[];if(k>=63&&k<69){const D=DOME(64);for(let i=0;i<9;i++){const a=-.66+i*.165+(R(i,97)-.5)*.1,x=D[2]+a*D[1],u=clamp((k-63-R(i,98)*2)/3.2);if(u<=0||u>=1)continue;const y0=surface(x,D)+8,r=(8+R(i,99)*4)*(1+u*.35);top.push([x-u*4,y0+(G-4-r*.5-y0)*u*u,r])}}
      if(k>=65&&k<108)dome(p,k,DOME(k),top);else if(top.length)heap(p,top);
      for(const[t,h]of[[100,1],[104,2]])for(let i=-5;i<=5;i++){const D=DOME(t),x=D[2]+i*D[1]/5.5;T.puff(p,k-t-Math.abs(i)*.3,x,surface(x,D)+3,8-Math.abs(i)*.4,SNOW,i+h*20)} // it slumps in steps, puffing
      if(k>=108)for(let i=-3;i<=3;i++)T.puff(p,k-108-Math.abs(i)*.4,mx+i*10,G,7,SNOW,i+50);
      // lumps thrown out along the snow, rolling to a stop
      if(k>=65&&k<84)for(let i=0;i<10;i++){const s=i%2?1:-1,u=k-65,e=1-Math.pow(.8,u),x=mx+s*(44+(10+R(i,87)*26)*e)*(s<0?.9:1),y=G+3+R(i,88)*4-Math.abs(Math.sin(u*.7+i))*3*(1-e);if(u<15||(i+k)%2)lump(p,x,y,2+R(i,89)*2.5);if(u===15)T.puff(p,0,x,y,4,SNOW,i)}
      // three lumps the crash threw up come down on the heap, one by one
      ROCKS.forEach(([dx,top,t,r],i)=>{const s=65+i,u=(k-s)/(t-s);if(u<0||u>=1)return;const x=mx+(i-1)*6+(dx-(i-1)*6)*u,land=surface(x,DOME(t))-r*.6,y0=G-34+i*7,y1=G+top,y=u<.5?y0+(y1-y0)*(1-(1-2*u)**2):y1+(land-y1)*(2*u-1)**2;lump(p,x,y,r)});
      ROCKS.forEach(([dx,,t],i)=>{const x=mx+dx,y=surface(x,DOME(t));T.puff(p,k-t,x,y,9,SNOW,i+30);T.bits(p,k-t,x,y-4,16,SNOW,{sp:3.6,up:3,seed:60+i,life:12});T.star(p,k-t,x,y-3,i===2?15:10,SNOW,.3)});
      // the impact: a burst of powder that boils up and out, then settles in steps
      T.star(p,k-65,mx-6,G-30,30,SNOW,0);T.ring(p,k-65,mx,G+4,16,110,SNOW,.26,13);T.ring(p,k-68,mx,G+4,10,80,SNOW,.26,11);T.bits(p,k-65,mx,G-20,60,SNOW,{sp:6.5,up:4.5,life:20,seed:9});
      // the wind of it reaches the student
      if(k>=66&&k<80)for(let i=0;i<12;i++){const u=k-66-R(i,52)*4;if(u<0)continue;const x=mx-40-u*13-R(i,53)*20,y=G-50+R(i,54)*48,l=4+R(i,55)*8;if(x>4)line(p,x,y,x+l,y,1,i%3?SNOW[2]:'#ffffff')}
      if(k>=80&&k<106)for(let i=0;i<30;i++){const q=(k-80+R(i,56)*28)%28,x=mx-50+R(i,57)*100+Math.sin(q*.3+i)*3,y=20+q*2.4+R(i,58)*20;if(y<G-1&&(k<98||i%2))p(x,y,i%3?'#ffffff':SNOW[1])} // the last of the powder sifting down
    }};

  // ======== 6. First sunrise: the sword is raised to the horizon, the year's first sun comes up and one of its rays strikes
  const SX=98,SR=22,SKY=['#fff3c4','#ffe08a','#ffc27a','#f59a6a','#e06f6e','#b9517f','#8a3f88','#5e3384','#3d2a72','#2a1f5c'];
  const RY=[...Array(202)].map((_,x)=>Math.round(Math.min(76,...[[6,52],[38,58],[66,53],[132,55],[166,49],[198,57]].map(([a,b])=>b+Math.abs(x-a)*.5))+R(x>>1,5)*1.6)); // the far range
  const sunY=k=>k<26?99:k<80?[96,88,80,72,64,56,49,43,39][Math.min(8,Math.floor((k-26)/3))]:[39,48,58,70,84,99][Math.min(5,Math.floor((k-80)/2))];
  const warm=k=>k<18?10:k<80?Math.min(Math.max(7,9-Math.floor((k-18)/3)),Math.round((sunY(k)-39)/7.4)):Math.min(10,Math.round((sunY(k)-39)/7.4)+Math.floor((k-80)/6));
  const RAY=k=>at([[36,0],[38,40],[40,80],[42,130],[52,190],[54,120],[56,60],[57,30],[73,0],[80,190],[82,120],[84,60],[86,0]],k);
  const BEAM=k=>at([[58,0],[59,1],[60,4],[61,12],[64,8],[65,12],[68,8],[69,12],[73,9],[74,20],[75,9],[76,5],[77,2],[78,0]],k);
  const FLARE=['#c8323c','#ff9a3c','#ffe27a','#ffffff'];
  const sunrise={len:120,hits:()=>[60,64,68,73],shakes:[[60,5],[64,4],[68,4],[73,12]],
    hero:[[{face:'calm'},8],[{body:[0,-1],hand:[25,17],blade:-40,farHand:[23,19],face:'shout',cape:-1},3],[{body:[0,-2],hand:[28,14],blade:-28,farHand:[25,16],near:[0,-2],far:[0,-2],face:'calm',cape:-2},46],
      [{body:[4,1],hand:[29,21],blade:-6,near:[-2,0],far:[6,0],farHand:[25,22],face:'shout',cape:5},2],[{body:[4,1],hand:[29,21],blade:-6,near:[-2,0],far:[6,0],farHand:[25,22],face:'shout',cape:2},26],[{body:[1,1],hand:[23,25],blade:20,face:'calm',cape:1},8],[{hand:[24,22],blade:-55,face:'happy'},27]],
    under(T,k){if(k>120)return;const m=front(T),g=T.g,G=T.ST_G;night(T,span(k,8,16,120),.9,'#05061a');
      const sky=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<T.ST_W&&y<RY[x]&&!m.has(y*T.ST_W+x))g[y][x]=c};
      // stars come out in the deep dark, before the light and again after it
      if(k>=6&&k<104)for(let i=0;i<40;i++){if(k<8+i*.3||k>98+i*.15)continue;const tw=(k+i*7)%26<2;sky(R(i,60)*200,R(i,61)*60,tw?'#ffffff':i%3?'#4a5a9a':'#8a9ad0')}
      // the sky warms in bands round the place the sun comes up; the nearer the sun, the brighter. Rays are one band brighter
      const w=warm(k),sy=sunY(k),L=RAY(k);if(w<10)for(let y=0;y<77;y++)for(let x=0;x<T.ST_W;x++){if(y>=RY[x])continue;const b=Math.hypot((x-SX)/2.4,74-y)/8.2;let c=Math.floor(b)+w+(b%1>.8&&(x+y&1)?1:0);
        if(L&&c<SKY.length){const a=Math.atan2(y-sy,x-SX)*12/Math.PI+48,ri=Math.floor(a),r=Math.hypot(x-SX,y-sy),ln=L*(.45+R(ri,68)*.55);if(r>SR+3&&r<ln&&a-ri<.1+R(ri,67)*.3)c-=r<ln-14?2:1} // each ray its own width and reach
        if(c<SKY.length)sky(x,y,SKY[Math.max(0,c)])}
      // the sun, in rings, redder while it is low
      if(sy-SR<77){const lo=sy>66,hot=k>=58&&k<78;for(let j=-SR-3;j<=SR+3;j++)for(let i=-SR-3;i<=SR+3;i++){const d=Math.hypot(i,j)/SR;if(d>1.13||d>1&&(i+j&1))continue;
        sky(SX+i,sy+j,d>1?'#ff9a5e':d>.9?(lo?'#c8323c':'#f0603c'):d>.74?(lo?'#f0603c':'#ff9a3c'):d>.5?(lo?'#ffa04e':'#ffd25e'):hot?'#ffffff':lo?'#ffd08a':'#fff3c4')}}
      // the far range against it, the light catching its edge near the sun
      const lv=Math.floor(span(k,4,8,108)*4+1e-9),shine=k<18?0:Math.min(44,[2,6,14,26,40,44][Math.floor((k-18)/2)]||0)*(k<92?1:k<96?.5:0);
      for(let x=0;x<T.ST_W;x++)for(let y=RY[x];y<G;y++){if(m.has(y*T.ST_W+x)||!dith(x,y,lv))continue;const top=y===RY[x],near=Math.abs(x-SX);
        g[y][x]=top&&near<shine?(near<shine*.3?'#ffffff':'#ffe27a'):top&&w<6?(near<shine+14&&w<3?'#ff9a3c':'#5e2a5a'):y<RY[x]+2&&near<shine*.6?'#3a1838':'#0b0a20'}
      if(shine)for(let x=Math.ceil(SX-shine);x<=SX+shine;x++){const y=RY[x]-1;if(Math.abs(x-SX)<shine*.6&&(x&1||Math.abs(x-SX)<shine*.3))sky(x,y,w<10?'#ffd25e':'#ffb84e')}
      // warm light falls on the snow while the sun is up
      const glow=w>6?0:Math.round((7-w)/2)/4*.42;if(glow)for(let y=G-1;y<T.ST_H;y++)for(let x=0;x<T.ST_W;x++)g[y][x]=dim(g[y][x],glow,'#ffb4b0')},
    fx(T,k){const p=T.p,G=T.ST_G,mx=T.mx,sy=sunY(k),tx=mx-16,ty=G-25,a=Math.atan2(ty-sy,tx-SX),ux=Math.cos(a),uy=Math.sin(a),qx=SX+ux*SR,qy=sy+uy*SR;
      // a spark leaves the raised sword for the horizon
      if(T.hand&&k>=10&&k<20){const h=T.hand,x0=h.x+Math.cos(h.a)*15,y0=h.y+Math.sin(h.a)*15,x1=SX,y1=RY[SX]-1;T.glint(p,k-10,Math.round(x0),Math.round(y0),4,GOLD);
        if(k>=12&&k<15){const hd=clamp((k-11)/3),tl=clamp(hd-.45),n=Math.ceil(Math.hypot(x1-x0,y1-y0));for(const pass of[0,1,2])for(let i=Math.floor(tl*n);i<=hd*n;i++){const u=i/n,v=(u-tl)/Math.max(.01,hd-tl),r0=.4+2.1*v*v,r=pass?r0-(pass-1)*1.1:r0+1;if(r<=0)continue;
          for(let j=-Math.ceil(r);j<=r;j++)for(let q=-Math.ceil(r);q<=r;q++)if(q*q+j*j<=r*r+.3)p(Math.round(x0+(x1-x0)*u+q),Math.round(y0+(y1-y0)*u+j),pass===0?GOLD[0]:pass===1?(r0>1.6?GOLD[2]:GOLD[1]):GOLD[3])}}
        T.glint(p,k-15,x1,y1,5,GOLD)}
      // the light gathers: the rays fold in and a ring of it closes on the sun's edge facing the monster
      if(k>=51&&k<59){const r=34-(k-51)*4.4;for(let i=0;i<28;i++){if((i+k)%3===0)continue;const b=i/28*6.283;p(qx+Math.cos(b)*r,qy+Math.sin(b)*r*.8,r<14?'#ffffff':'#ffe27a')}
        for(let i=0;i<14;i++){const u=((k-51)/8+i*.07)%1,b=i*2.4,r2=40*(1-u);p(qx+Math.cos(b)*r2,qy+Math.sin(b)*r2,FLARE[u>.6?3:2])}}
      // the beam: hard bands, red at the edge to white in the core, light running down it toward the monster
      const bw=BEAM(k);if(bw){const Lb=Math.hypot(tx-qx,ty-qy),hw=bw/2;for(let t=0;t<=Lb;t+=.5)for(let d=-hw;d<=hw;d+=.5){const e=Math.abs(d)/Math.max(.5,hw),run=((t-k*7)%14+14)%14<4;
        p(qx+ux*t-uy*d,qy+uy*t+ux*d,bw>=20?(e>.85?'#ffe27a':'#ffffff'):bw<2?'#ffffff':e>.8?FLARE[0]:e>.52?FLARE[1]:e>.24?(run?'#fff3c4':FLARE[2]):'#ffffff')}
        // where it lands: a white-hot spot that flickers between two sizes, and the snow under the monster lit gold
        const s=k%2?3:4;for(let j=-s;j<=s;j++)for(let i=-s;i<=s;i++){const d=Math.hypot(i,j);if(d<=s)p(tx+i,ty+j,d<s-1.6?'#ffffff':'#ffe27a')}
        for(let i=-30;i<=30;i++)for(let j=0;j<4;j++)if((i/30)**2+((j-1.5)/2)**2<1&&(i+j&1||Math.abs(i)<16))p(mx+i,G+j+1,Math.abs(i)<14?'#ffe27a':'#ffb84e')}
      for(const[h,i]of[[60,0],[64,1],[68,2]]){T.star(p,k-h,tx,ty,15+i*2,FLARE,i*.6-.4);T.bits(p,k-h,tx,ty,18,GOLD,{sp:4.5,up:2.4,life:14,seed:120+i});T.ring(p,k-h,mx,G+2,8,54,GOLD,.28,9)}
      // the last blow: a white-gold burst, two rings and shards that fly out and cool
      const q=k-73;T.star(p,q,tx+4,ty,34,FLARE,.3);T.ring(p,q,mx,G+2,12,108,FLARE,.28,13);T.ring(p,q-3,mx,G+2,10,72,GOLD,.28,11);T.ring(p,q,tx+4,ty,8,60,GOLD,.7,10);T.bits(p,q,tx,ty,56,GOLD,{sp:6.5,up:4,life:20,seed:130});
      if(q>=0&&q<26)for(let i=0;i<34;i++){if(q>14+R(i,62)*12||q>14&&(q+i)%4===0)continue;const b=R(i,63)*6.283,sp=2+R(i,64)*4.5,e=1-Math.pow(.84,q),x=tx+4+Math.cos(b)*sp*e*10,y=ty+Math.sin(b)*sp*e*7+q*q*.04,c=i%3?GOLD:FLARE,z=q<6?3:q<13?2:1;
        for(let u=-z;u<=z;u++)for(let v=-z;v<=z;v++)if(Math.abs(u)+Math.abs(v)<=z)p(x+u,y+v,Math.abs(u)+Math.abs(v)===z&&z>1?c[1]:v<0||u<0?c[3]:c[2])}
      if(k>78&&k<104)for(let i=0;i<12;i++)T.glint(p,(k-78-i*1.7)%14,mx-40+R(i,65)*80,G-60+R(i,66)*54,2,GOLD)}};

  Object.assign(PASSIVES,(()=>{const P=(o,r)=>Object.assign(o,{big:1,grow:1.5},r);return{
    avalanche:P(avalanche,{base:0.0003,step:0.00015,thumb:[57,118,18],fall:108,name:['Avalanche','雪崩'],price:2.5e6,power:l=>130+15*l}),
    sunrise:P(sunrise,{base:0.0002,step:0.0001,thumb:[61,92,26],fall:86,name:['First sunrise','初日の出'],price:6e6,power:l=>170+20*l}),
  }})());
})();
