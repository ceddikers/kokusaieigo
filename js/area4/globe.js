'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Dizzy globe: the classroom globe, who loves nothing better than going round, and always goes round too long. Its face is
// only drawn on, so past a certain speed it gets dragged round the back. The brass stand has no face at all, and does all the worrying.
{
  const C={sea:['#1b2f8c','#2468d0','#45a4f2','#b8ecff'],sick:['#2f5e4c','#5f9f62','#9ccb74','#e2f6b0'],land:['#1e6040','#43a046','#8acc52','#dcf48e'],sand:['#a0703a','#dcac50','#f6d880','#fff4c4'],
    ice:['#8ea6dc','#cfe0f8','#f2f8ff','#ffffff'],jp:['#a01c38','#ec3a4c','#ff6a66','#ffb8a4'],brass:['#6e3a16','#c47c22','#f8c244','#fff2ae'],wood:['#481c22','#83382c','#c06a40','#f0b074'],ink:'#0f1136'};
  const W=190,H=136,X=80,G=126,R=19,TAU=Math.PI*2,R0=Math.round,rd=d=>d*Math.PI/180;
  // ---- the world, two degrees to a square. 0 sea, 1 land, 2 desert, 3 ice
  const world=(()=>{
    const g=Array.from({length:90},()=>new Uint8Array(180)),fill=(q,c,k=1,ox=0,oy=0)=>{const P=q.map(([a,b])=>[((a-ox)*k+ox+180)/2,(90-(b-oy)*k-oy)/2]);for(let y=0;y<90;y++){const h=y+.5,z=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length];if(a[1]>h!==b[1]>h)z.push((b[0]-a[0])*(h-a[1])/(b[1]-a[1])+a[0])});z.sort((a,b)=>a-b);for(let i=0;i+1<z.length;i+=2)for(let x=Math.ceil(z[i]-.5);x+.5<z[i+1];x++)g[y][(x+180)%180]=c}};
    for(const q of[[[-168,66],[-156,71],[-125,70],[-110,68],[-95,71],[-82,69],[-88,63],[-94,59],[-90,56],[-82,54],[-80,52],[-77,56],[-78,62],[-70,61],[-64,59],[-56,53],[-66,49],[-64,45],[-70,42],[-75,37],[-81,31],[-80,25],[-83,29],[-90,30],[-97,27],[-97,21],[-94,18],[-88,21],[-87,15],[-83,14],[-81,8],[-86,10],[-95,15],[-105,20],[-112,30],[-120,34],[-124,41],[-124,48],[-132,55],[-145,60],[-164,55],[-158,59],[-166,61]],
      [[-78,8],[-72,12],[-62,11],[-51,4],[-35,-6],[-39,-14],[-41,-22],[-48,-27],[-54,-34],[-58,-38],[-65,-42],[-68,-50],[-69,-55],[-74,-50],[-73,-38],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-79,2]],
      [[-6,35],[10,37],[11,33],[20,31],[32,31],[37,20],[43,12],[51,11],[42,-1],[40,-10],[35,-20],[32,-28],[26,-34],[18,-34],[14,-22],[12,-14],[13,-6],[9,1],[9,4],[0,5],[-8,4],[-13,8],[-17,14],[-16,22],[-10,30]],[[44,-14],[50,-13],[47,-25],[44,-25]],
      [[-9,43],[-1,44],[-4,48],[2,51],[8,54],[9,57],[11,54],[20,55],[22,60],[30,60],[22,65],[17,61],[12,56],[5,60],[12,66],[25,71],[40,67],[60,69],[70,73],[90,75],[105,78],[115,74],[140,73],[160,70],[180,68],[178,63],[163,60],[162,56],[157,51],[155,58],[143,59],[137,54],[138,50],[130,43],[127,41],[121,40],[118,38],[122,36],[120,33],[121,29],[117,23],[109,21],[106,18],[109,12],[105,9],[101,13],[104,2],[100,6],[98,12],[94,17],[90,22],[82,16],[80,11],[77,8],[73,18],[71,21],[66,25],[57,26],[51,29],[49,30],[56,24],[59,22],[52,16],[44,13],[39,21],[35,28],[36,36],[28,37],[27,40],[33,42],[41,42],[37,46],[30,46],[28,42],[24,40],[23,37],[20,41],[13,45],[18,40],[16,38],[10,44],[3,43],[-1,38],[-9,37]],
      [[-6,50],[2,52],[-2,58],[-7,57]],[[95,5],[105,-6],[106,-2],[100,4]],[[109,1],[117,7],[118,1],[115,-4],[110,-3]],[[131,-1],[141,-3],[150,-10],[143,-9],[135,-5]],[[119,18],[123,18],[126,7],[122,7]],[[114,-22],[122,-17],[130,-12],[136,-12],[140,-17],[142,-11],[146,-19],[153,-26],[150,-37],[143,-39],[138,-35],[130,-32],[117,-35],[114,-28]],[[172,-35],[178,-38],[172,-46],[166,-46],[171,-41]]])fill(q,1);
    for(let y=0;y<90;y++)for(let x=0;x<180;x++){const lat=89-y*2,lon=x*2-179;if(g[y][x]===1&&(lat>13&&lat<31&&lon>-18&&lon<58||lat<-19&&lat>-31&&lon>117&&lon<143||lat>37&&lat<46&&lon>80&&lon<110||lat>27&&lat<37&&lon<-103))g[y][x]=2;if(lat>67&&g[y][x]||lat>79||lat<-68-Math.sin(lon/22)*4)g[y][x]=3}
    fill([[-72,78],[-60,82],[-30,83],[-18,78],[-22,71],[-40,65],[-44,60],[-52,65],[-54,70],[-68,76]],3);
    for(let y=0;y<90;y++)for(let x=0;x<180;x++){const lat=89-y*2,lon=x*2-179;if(((lon-136)/24)**2+((lat-37)/19)**2<1)g[y][x]=0} // room round Japan
    return g})();
  const RAMP=[C.sea,C.land,C.sand,C.ice];
  // this globe was made in Japan, so Japan is typed by hand, in red, and on the large side
  const JAPAN=['.........##.','........####','.........###','........##..','............','.......##...','.......##...','......###...','...#####....','.####.......','##..##......','##..........'];
  // ---- the face, drawn on the front of the ball
  const EYES={open:['.nnnn...nnnn.','nwwwwn.nwwwwn','nkkwwn.nkkwwn','nkkwwn.nkkwwn','nkkwwn.nkkwwn','nwwwwn.nwwwwn','.nnnn...nnnn.'],look:['.nnnn...nnnn.','nwwwwn.nwwwwn','nwwkkn.nwwkkn','nwwkkn.nwwkkn','nwwkkn.nwwkkn','nwwwwn.nwwwwn','.nnnn...nnnn.'],up:['.nnnn...nnnn.','nwkkwn.nwkkwn','nwkkwn.nwkkwn','nwwwwn.nwwwwn','nwwwwn.nwwwwn','nwwwwn.nwwwwn','.nnnn...nnnn.'],
    happy:['.............','.kkkk...kkkk.','kkkkkk.kkkkkk','k....k.k....k','.............','.............','.............'],wide:['.nnnn...nnnn.','nwwwwn.nwwwwn','nwwwwn.nwwwwn','nwkkwn.nwkkwn','nwkkwn.nwkkwn','nwwwwn.nwwwwn','.nnnn...nnnn.'],shut:['.............','.............','.............','kk..kk.kk..kk','.kkkk...kkkk.','.............','.............'],
    angry:['kkk.......kkk','nkkkk...kkkkn','nwwkkk.kkkwwn','nkkwwn.nkkwwn','nkkwwn.nkkwwn','nwwwwn.nwwwwn','.nnnn...nnnn.'],hurt:['.............','kk..k...k..kk','..kkk...kkk..','...k.....k...','..kkk...kkk..','kk..k...k..kk','.............'],smug:['.............','kkkkkk.kkkkkk','kkkkkk.kkkkkk','nkkwwn.nkkwwn','nkkwwn.nkkwwn','.nnnn...nnnn.','.............'],
    giddy0:['.nnnnn..nnnnn.','nwwwwwnnwwwwwn','nwkkkwnnwkkkwn','nwkwkwnnwkwkwn','nwkwwwnnwkwwwn','nwkkkknnwkkkkn','.nnnnn..nnnnn.'],giddy1:['.nnnnn..nnnnn.','nkwwwwnnkwwwwn','nkwkkwnnkwkkwn','nkwwkwnnkwwkwn','nkkkkwnnkkkkwn','nwwwwwnnwwwwwn','.nnnnn..nnnnn.']};
  const MOUTH={smile:['k.....k','kk...kk','.kkkkk.'],grin:['kkkkkkk','kwwwwwk','.krrrk.','..kkk..'],o:['.kkk.','kmmmk','kmrmk','.kkk.'],wavy:['.kk...kk.','k..k.k..k','....k....'],grit:['kkkkkkkk','kwkwwkwk','kkkkkkkk'],shout:['.kkkkkk.','kmmmmmmk','kmmmmmmk','kmrrrrmk','.krrrrk.','..kkkk..'],flat:['.kkkkk.'],small:['k...k','.kkk.']};
  const FK={n:'#1c2866',w:'#ffffff',k:C.ink,m:'#5a1238',r:'#ff7f9c',p:'#ff8fa8',g:'#6fae5c'},faces={};
  const face=(e,m,sick)=>faces[e+m+sick]||(faces[e+m+sick]=(()=>{const f=Array.from({length:39},()=>Array(39).fill(null)),put=(r,x,y)=>r.forEach((q,j)=>[...q].forEach((c,i)=>c!=='.'&&(f[y+j][x+i]=FK[c])));
    const E=EYES[e]||EYES.open,Q=MOUTH[m],c=sick?'g':'p';put([c+c+c,c+c+c],5,22);put([c+c+c,c+c+c],23,22);put(E,E[0].length>13?8:9,13);put(Q,15-(Q[0].length>>1),22);return f})());
  // the ball: turn = how far the world has turned, fa = how far the face has been dragged round, roll = turned like a wheel, smear = too fast to see
  function ball(S,x,y,o){
    const{turn=0,fa=0,roll=0,smear=0,eyes='open',mouth='smile',sick=0,snow=0,storm=0,sr=0}=o,F=face(eyes,mouth,sick>.4?1:0),RR=R+snow*3,px=[],a=rd(roll+23.4),c=Math.cos(a),s=Math.sin(a),fc=Math.cos(rd(roll)),fs=Math.sin(rd(roll)),A=rd(fa),X0=R0(x),Y0=R0(y),green=RR*(1.05-2.1*sick);
    // where Japan is just now, and how much the edge of the world squeezes it
    const jl=rd(138+turn),jc=Math.cos(jl),ju=Math.sin(jl)*.8*RR,jx=ju*.918+11.4*.397,jy=R0(ju*.397-11.4*.918-5.5);
    const N=Math.ceil(RR);for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const d=(i*i+j*j)/(RR*RR+5);if(d>1)continue;const z=Math.sqrt(1-d),l=-.5*i/RR-.64*j/RR+.6*z+((i+j)&1?.035:-.035),t=l>.93?3:l>.36?2:l>-.12?1:0;
      const u=(i*c+j*s)/RR,v=(-i*s+j*c)/RR,cl=Math.sqrt(Math.max(.0001,1-v*v));let k=null;
      const p=i*fc+j*fs,q=R0((-i*fs+j*fc)),cf=Math.sqrt(Math.max(.0001,1-(q/RR)**2)),fl=Math.atan2(p/RR,z)-A,fx=fl===Math.atan2(p/RR,z)?R0(p):R0(RR*cf*Math.sin(fl));if(Math.cos(fl)>0&&q>=-19&&q<=19&&fx>=-19&&fx<=19)k=F[q+19][fx+19];
      if(!k){const sea=j>green&&sick>0?C.sick:C.sea;let lon=(Math.atan2(u,z)*180/Math.PI-turn)/2+90,lat=Math.floor((90+Math.asin(Math.max(-1,Math.min(1,v)))*180/Math.PI)/2);if(smear>.05){const b=Math.floor(v*RR/1.6+40),w=2+smear*30;if(smear>.45)lon=lon+turn/2;lon=Math.floor((lon+fxRand(b,3)*w)/w)*w+(smear>.45?fxRand(b,8)*180:0)} // so fast that only its bands are left
        let e;if(jc>.2&&smear<.3){const w=JAPAN[q-jy];if(w&&w[R0((p-jx)/jc+5.5)]==='#')k=C.jp[t]}
        if(!k)e=world[Math.max(0,Math.min(89,lat))][((Math.floor(lon)%180)+180)%180];
        const jp=!!k;if(!jp)k=e?RAMP[e][t]:sea[t];if(smear>.6&&fxRand(Math.floor(v*RR/1.6+40),Math.floor(turn/9)+Math.floor((lon+turn/2)/18))>.86)k='#e8f8ff';
        else if(!jp&&!e&&t<3&&t>0&&Math.abs(v*RR)<.55)k=sea[t+1];
        if(snow>.02){const n=Math.sin(u*8+v*3+4)*.4+Math.sin(v*9-u*4+z*5)*.4+Math.sin(u*17+v*13)*.2;if(n<snow*2.3-1.15)k=C.ice[t]}}
      px.push([X0+i,Y0+j,k])}
    S.part(px,1);
    if(storm>.05)swirl((q,w,k)=>{if((q-X0)**2+(w-Y0)**2<(R-1)**2)S.g[w][q]=k},X0-5,Y0-1,storm*13,sr,.86,0);
  }
  // a typhoon, seen from space
  function swirl(p,x,y,r,rot,sq,worn){const K=['#6c86c8','#a9c2ee','#e2eeff','#ffffff'];const n=Math.ceil(r);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=Math.hypot(i,j/sq)/r;if(d>1||d<.13)continue;const a=Math.atan2(j/sq,i),s=Math.cos(a*2+Math.log(d+.06)*4.6+rot)-(d*1.4-.95);if(s<worn-(worn?0:.3))continue;if(s<worn){p(R0(x+i),R0(y+j),'#34468c');continue}if(worn&&fxRand(R0(i+40)*7+R0(j+40),5)<worn*.6)continue;
    p(R0(x+i),R0(y+j),K[s<.3+worn?0:(i+j)<-r*.25&&s>.7?3:s>1.1?3:s>.62?2:1])}}
  // ---- the stand. A brass arm in a half circle, on a turned wooden foot, on two small feet that it would rather nobody saw
  const FOOT=(()=>{const S=pxSheet(44,28),rows=[[15,1],[15.5,1],[15,2],[15.2,2],[13.4,0],[12,0],[9.6,0],[6.6,0],[4.4,0],[3,2],[2.6,2],[3.6,2]],o=[];rows.forEach(([h,m],j)=>{for(let i=-Math.floor(h);i<=h;i++){const u=i/h,t=u<-.62?2:u<-.2?3:u<.35?2:u<.75?1:0,q=m===2?C.brass:C.wood;o.push([22+i,24-j,q[Math.max(0,j===4?t-1:m===1?t-1+(j?1:0):t)]])}});S.part(o);return S})();
  function put(S,T,ox,oy,x,y,a,sep){const r=rd(-a),c=Math.cos(r),s=Math.sin(r),o=[],n=Math.ceil(Math.hypot(T.W,T.H)*.72);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const u=R0(ox+i*c-j*s),v=R0(oy+i*s+j*c),k=T.g[v]&&T.g[v][u];if(k)o.push([x+i,y+j,k])}S.part(o,sep)}
  const BASE={dx:0,sx:0,tip:0,lean:0,flex:0,hop:0,legs:0,step:0,mir:0,held:1,ox:0,oy:0,jx:0,jy:0,turn:0,fa:0,roll:0,smear:0,eyes:'open',mouth:'smile',sick:0,snow:0,storm:0,sr:0,only:0};
  function draw(q){
    const p={...BASE,...q},S=pxSheet(W,H),up=p.legs*6+p.hop,bx=X+p.sx,by=G-1-up,free=p.held<.5,off=p.oy>84,loose=()=>off||ball(S,X+p.ox,G-R-p.oy-p.snow*3,p);
    if(p.only>.5){loose();return S.done()}
    if(p.legs>.3)for(const s of[1,-1]){const w=p.step+(s>0?Math.PI:0),fx=bx+s*4+Math.cos(w)*6*(p.step?1:0),fy=G-1-p.hop-Math.max(0,Math.sin(w))*4;S.limb([bx+s*5,by-1],[fx,fy-2],2.6,2.4,s>0?C.wood:C.brass,1).blob([[fx-1.4,fy-.8,3.6,2.1,s>0?[C.wood[0],C.wood[0],C.wood[1],C.wood[2]]:C.wood]],1)}
        const a=rd(p.tip),at=(x,y,b=a)=>[bx+x*Math.cos(b)-y*Math.sin(b),by+x*Math.sin(b)+y*Math.cos(b)],n0=at(0,-10),L=rd(p.tip+p.lean),RA=23.4+p.flex*2,ac=[n0[0]+Math.sin(L)*(RA+1),n0[1]-Math.cos(L)*(RA+1)];
    // the arm, from pole to pole round the right-hand side, marked off in degrees
    const f1=p.mir>.5?-1:1,o=[],a0=-66.6+(p.tip+p.lean)*f1+p.flex*18,a1=113.4+(p.tip+p.lean)*f1-p.flex*8;for(let j=-29;j<=29;j++)for(let i=-29;i<=29;i++){const d=Math.hypot(i,j)-RA;if(Math.abs(d)>2.3)continue;let g=Math.atan2(j,i*f1)*180/Math.PI;while(g<a0-20)g+=360;if(g>a1)continue;if(g<a0)continue;const f=d/2.6,m=Math.hypot(i,j),l=(-.5*i/m-.64*j/m)*f+.62*Math.sqrt(1-f*f);
      const t=l>.62?3:l>.3?2:l>-.02?1:0;o.push([ac[0]+i,ac[1]+j,Math.abs(d)<1&&R0(g-a0)%15<3?C.brass[Math.max(0,t-2)]:C.brass[t]])}
    S.part(o,1);put(S,FOOT,22,24,bx,by,p.tip,1);
    const pole=(g,r=RA)=>[ac[0]+f1*Math.cos(rd(g))*r,ac[1]+Math.sin(rd(g))*r],N=pole(a0),Z=pole(a1);
    if(!free){for(const[P,g]of[[N,a0],[Z,a1]])S.limb(P,pole(g,R-1),2,2,C.brass,1);ball(S,ac[0]+p.jx,ac[1]+p.jy,{...p,roll:p.roll+p.tip+p.lean})}
    S.blob([[...pole(a0,RA+2),3.3,3.3,C.brass]],1).blob([[...pole(a1,RA+1),2.7,2.7,C.brass]],1);
    if(free&&p.oy>=0)loose();
    return S.done();
  }
  // the numbers of the slow turn: one lap of the idle ends exactly where it began, so many times round
  const HOME=-214,T0=HOME+360*6-52,giddy=k=>k%6<3?'giddy0':'giddy1',ez=u=>u*u*(3-2*u);
  const idle=(k,g=k)=>g<26?{turn:HOME+g*5.4,eyes:g<9?'open':g<20?'up':'happy',mouth:g<9?'small':'smile',lean:Math.sin(g*.24)*1.4}: // round comes Japan, and it is always pleased to see it
    g<32?{turn:HOME+140-(g-26)*3,eyes:'smug',mouth:'smile',lean:(g-26)*1.6,flex:(g-26)*.06}: // just one quick go...
    g<54?(()=>{const u=(g-32)/22,q=Math.pow(u,1.7),f=g<41?wob(g,2)*(g>36):-9+729*Math.pow((g-41)/13,1.5);return{turn:HOME+122+(T0-HOME-122)*q,smear:Math.min(1,u*1.8),fa:g===53?720:f,eyes:g<38?'happy':'wide',mouth:g<41?'grin':'shout',lean:8-u*8+wob(g,1),flex:.3+wob(g,.15)}})():
    g<76?{turn:T0+Math.sin(g*.5)*7,sick:g<62?(g-54)/8:g<70?1:Math.max(0,1-(g-69)/7),eyes:giddy(g),mouth:'wavy',smear:g<57?[.9,.6,.2][g-54]:0,lean:g<57?[0,-5,-10][g-54]:Math.sin((g-54)*.36+3.4)*10*(1-(g-54)/40),jx:g<56?0:Math.cos((g-54)*.36)*1.4}:
    {turn:T0+(HOME+2160-T0)*ez((g-76)/8),eyes:g<82?'shut':'open',mouth:g<80?'flat':'small',lean:g<82?wob(g,3):0};
  const HURT={dx:6,lean:22,tip:9,flex:1.3,roll:140,eyes:'hurt',mouth:'shout'},hit=n=>tween(BASE,[[HURT,2,1],[k=>({dx:n>9?5:9,lean:13+wob(k,1.4),tip:4,flex:.7,roll:186+wob(k,3),eyes:n>9?giddy(k):'wide',mouth:'o',sick:n>9?Math.min(1,k/6):0}),n,2],[{dx:4,lean:-7,roll:330,eyes:'wide',mouth:'o'},3,3],[{dx:1,lean:3,roll:360,eyes:'open',mouth:'flat'},3,2]]);
  // coming: the stand first, then the world. t in ticks: where the ball is, over the ground
  const fall=t=>t<5?[66-t*6,104-t*t*4.2]:t<13?[36-(t-5)*4.4,Math.sin((t-5)/8*Math.PI)*52+(t-5)*2.1]:[1,17];
  const run=(k,sp=.95)=>({legs:1,step:.6+k*sp,hop:0});
  // rolling away: it starts so slowly that you could stop it with a finger
  const away=t=>-33+.34*Math.pow(Math.max(0,t),1.86),chase=t=>t<0?0:t*5.2;
  const M=MONSTERS.globe={draw,w:W,h:H,x:X,g:G,land:21,gone:68,moves:{
    // an empty stand comes trotting in, and looks for something. The world drops out of the sky, bounces once, and is caught
    arrive:tween(BASE,[[(k,u)=>({...run(k),dx:92-92*u,held:0,oy:900,tip:wob(k>>1,3),lean:-8}),15],[{legs:1,held:0,oy:900,lean:-20,flex:.3},4,2],[{legs:1,held:0,oy:900,lean:24,tip:3},4,2],
      [k=>{const[a,b]=fall(k);return{...(k<5?{legs:1}:run(k,1.3)),held:0,dx:k<5?-1:k<9?9:4,ox:a,oy:b,turn:k*30,roll:-k*40,eyes:'wide',mouth:'shout',lean:k<5?20:k<9?8:-2,flex:.6}},13],
      [{legs:0,flex:1.6,jy:4,tip:-4,lean:-6,turn:500,roll:-360,smear:.8,eyes:'shut',mouth:'grit'},2],[(k,u)=>({turn:500+(HOME+1080-500)*(1-(1-u)**2),roll:-360,fa:360*(1-(1-u)**2),smear:.8*(1-u*1.4),eyes:k<9?'wide':'happy',mouth:'grin',lean:Math.sin(k*.7)*7*(1-u),flex:Math.max(0,1-k*.25)}),14],[{turn:HOME+1080,roll:-360,fa:360,eyes:'open',mouth:'smile'},4,2]]),
    idle:Array.from({length:84},(_,k)=>[{...BASE,...idle(k)},1]),
    // spins until the weather comes loose: a typhoon grows on its forehead, and is thrown
    attack:tween(BASE,[[{turn:HOME-20,lean:10,flex:.4,eyes:'smug',mouth:'smile'},3,3],[(k,u)=>({dx:4+wob(k,.6),turn:HOME+k*k*9,lean:13+u*8+wob(k,1),tip:u*5,flex:.5+u*.5,smear:Math.min(1,.3+u),eyes:'angry',mouth:'grit',storm:u,sr:-k*.8}),10,2],
      [{dx:-9,turn:HOME+960,lean:-30,tip:-8,flex:-.4,eyes:'angry',mouth:'shout',smear:.4},2,1],[k=>({dx:-9,turn:HOME+960+k*9,lean:-27+k*.5,tip:-6,eyes:'angry',mouth:'shout'}),7,1],[{dx:-3,turn:HOME+1050,lean:9,eyes:'wide',mouth:'o'},4,4],[{turn:HOME+1064,lean:-4,eyes:'happy',mouth:'grin'},5,4],[(k,u)=>({turn:HOME+1064+16*u,eyes:'happy',mouth:'grin'}),7,3],[{turn:HOME+1080},4]]),
    hurt:hit(4),stun:hit(18),
    // out it pops, and off it rolls, picking up snow as it goes: an ice age. The stand would like its world back
    escape:[...tween(BASE,[[HURT,3,1],[(k,u)=>({dx:6,held:0,ox:-2-u*18,oy:22+Math.sin(u*2.2)*32,roll:-60*u,lean:-14,flex:-1,eyes:'wide',mouth:'shout'}),5],[(k,u)=>({dx:6,held:0,ox:-20-u*14,oy:46*(1-u*u),roll:-60-60*u,lean:-14+wob(k,6),flex:wob(k,.8),eyes:'wide',mouth:'shout'}),5],[(k,u)=>({dx:6,held:0,ox:-34-u*5,oy:Math.sin(u*Math.PI)*9,roll:-120-u*18,lean:-20,eyes:'shut',mouth:'grit'}),5],
        [(k,u)=>({dx:6,held:0,ox:-39,oy:0,roll:-138+138*ez(u)+Math.sin(k*.8)*4,lean:-24,flex:.2,eyes:k<4?'hurt':'look',mouth:k<4?'flat':'small'}),9]]),
      ...Array.from({length:43},(_,i)=>{const t=i+1,x=away(t),d=6+chase(t-19),gone=x>84;return[{...BASE,held:0,only:0,dx:R0(d),mir:t>13?1:0,legs:t>8?1:0,...(t>19?run(t,1.15):{}),hop:t===14||t===15?5:0,ox:gone?0:x-R0(d),oy:gone?900:0,roll:(x+33)*2.9,turn:0,snow:Math.min(1,Math.max(0,(x+26)/92)),eyes:t<10?'look':t<18?'wide':'shut',mouth:t<10?'small':t<18?'o':'shout',lean:t<14?-24+Math.min(46,Math.max(0,t-4)*7):t<19?-14+wob(t,2):22+wob(t>>1,4),tip:t<20?0:11+wob(t>>1,3),flex:t<14?.2:.7},1]}),[{...BASE,dx:240},3]]},
    under(p,q,mx,G){if(q.held>.5||q.oy>300)return;const X0=mx+q.ox,w=Math.max(4,16-q.oy*.2);for(let i=-w;i<=w;i++)for(let j=0;j<3;j++)if((i/w)**2+((j-1)/1.6)**2<1)p(X0+i,G+j,'#9db4dc');
      if(q.snow>0)for(let a=mx-q.dx-39;a<X0;a++)for(let j=0;j<3;j++)if(j===1||(a+j*3)%4)p(a,G+j,j?'#a9bfe0':'#c2d3ea')}, // the bare track where the snow was
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,S=FX_C.snow,CL=['#6c86c8','#a9c2ee','#e2eeff','#ffffff'];
      const pic=(r,K,X,Y)=>r.forEach((q,j)=>[...q].forEach((c,i)=>c!=='.'&&p(X-(q.length>>1)+i,Y-(r.length>>1)+j,K[c])));
      const TINY=[[['..gg.gg.','.ggGggGg','gg.gbg.g','g..bb..g','...b....','..bb....','.yyyyy..'],{g:'#2f8a40',G:'#8adc5c',b:'#8a5230',y:'#f6d880'}],[['...w...','..ww...','.www.r.','wwww.r.','...b.b.','rrrrrrr','.wwwww.'],{w:'#ffffff',r:'#e84a4c',b:'#5a3a2c'}],[['.kkk..','kkwkk.','oowwk.','.kwwk.','kwwwwk','kwwwwk','.oo.oo'],{k:'#1c2444',w:'#ffffff',o:'#ff9a2c'}]];
      if(mv==='arrive'){for(const t of[2,8,13])puff(p,k-t,x+92-t*6,G,4,S,t);const e=k-17;if(e>=0&&e<7)pic(['.kkk.','kwwwk','.kkwk','.kwwk','.kwk.','.kkk.','.kwk.','.kkk.'],{k:'#4a2a10',w:'#ffe27a'},x-2,G-54-(e<2?e*2:3));
        puff(p,k-28,x+36,G,9);ring(p,k-28,x+36,G+1,6,22,S,.25,7);bits(p,k-36,x,G-36,14,FX_C.gold,{sp:3,seed:3});star(p,k-36,x+21,G-50,8,FX_C.gold);glint(p,k-50,x-14,G-52,3)}
      if(mv==='idle'){const t=k%84;glint(p,t-13,x+1,G-49,4,['#ff6a66','#ffb8a4','#fff2ae','#ffffff']);
        if(t>40&&t<54)for(let i=0;i<4;i++){const a=(t*47+i*90)*Math.PI/180;for(let j=0;j<9;j++){const b=a-j*.08,c=Math.cos(b)*27,d=Math.sin(b)*7;if(d>-1||Math.abs(c)>19)p(x-1+c*.92-d*.4,G-35+d+c*.4,j<4?'#ffffff':'#a6d4ff')}}
        if(t>=55&&t<77){const u=t-55;for(const i of[0,1,2]){const a=u*.42+i*2.09,c=Math.cos(a)*25,d=Math.sin(a)*6,X=x-4+c,Y=G-53+d;if(d<0&&Math.abs(c)<13)continue; // what goes round a dizzy world
            if(i===0)pic(['.mmm.','mMMmm','mMmMm','mmMMd','.mmd.'],{m:'#e8dca8',M:'#fffbe0',d:'#a89a78'},X,Y);else if(i===1)pic(Math.sin(a)>0?['....ww..','ww..www.','wwwwwwwr','..www...','.ww.....']:['..ww....','.www..ww','rwwwwwww','...www..','.....ww.'],{w:'#ffffff',r:'#ff6a66'},X,Y);else pic(['b.g.b','bbgbb','b.g.b'],{b:'#6ab4ff',g:'#ffd45e'},X,Y)}}}
      if(mv==='attack'){puff(p,k-13,x+14,G,8);puff(p,k-13,x-16,G,7,S,4);
        if(k>=4&&k<13)for(let i=0;i<7;i++){const u=(k*.17+i*.143)%1,a=i*2.2+k*.5,r=44*(1-u);p(x+4+Math.cos(a)*r,G-38+Math.sin(a)*r*.7,CL[u>.6?3:2]);p(x+4+Math.cos(a-.09)*r*1.05,G-38+Math.sin(a-.09)*r*.73,CL[1])}
        const s=k-13;if(s>=0&&s<22){const u=Math.min(1,(s+1)/9),X=(x-26)+(hx+42-x+26)*u,Y=G-46+18*u-Math.sin(u*3)*7,r=s<9?13+17*u:30+(s-9)*.6,w=Math.max(0,(s-10)*.14);
          if(s<12)for(let i=0;i<10;i++){const a=fxRand(i,s)*20-10;for(let j=0;j<5;j++)p(X+a*1.4+j*2.2+r*.7,G+1-Math.abs(a)*.3-j*1.5,j%2?'#ffffff':S[2])} // the snow goes up into it
          swirl(p,X,Y,r,-s*.95,.9,w);
          if(s<9)TINY.forEach(([r1,K],i)=>{const a=-s*.7+i*2.09;pic(r1,K,X+Math.cos(a)*r*.82,Y+Math.sin(a)*r*.7)});
          if(s>7&&s<16&&s%3<2)for(const q of[0,1]){let a=X-14+q*24+(s>>1)*3%7,b=Y+4;for(let i=0;i<12;i++){p(a,b,'#fff6a0');p(a+1,b,'#ffd23c');b+=1.5;a+=i%4<2?-1.4:1.6}}}
        const e=k-21;star(p,e,hx+42,G-28,13,FX_C.ice);puff(p,e,hx+30,G,9);puff(p,e,hx+54,G,9,S,3);bits(p,e,hx+42,G-26,24,S,{sp:4,up:3,seed:6});
        if(e>=0&&e<21&&(e<16||e%2))TINY.forEach(([r1,K],i)=>{const v=[2.6,3.6,1.7][i],t=Math.min(e,[11,14,12][i]);pic(r1,K,hx+44+v*t,Math.min(G-2,G-34-[3.4,4.6,3][i]*t+.42*t*t))})}
      if(mv==='hurt'||mv==='stun'){star(p,k-1,x-18,G-36,8,FX_C.gold);bits(p,k,x-10,G-36,14,['#2468d0','#45a4f2','#b8ecff','#ffffff'],{sp:2.8,seed:2})}
      if(mv==='escape'){const X=x;star(p,k-3,X+2,G-52,9,FX_C.gold);puff(p,k-13,X-34,G,10);ring(p,k-13,X-34,G+1,6,26,S,.25,8);puff(p,k-18,X-39,G,6,S,3);
        const e=k-39;if(e>=0&&e<8){const y0=G-69-(e<2?e*2:e<4?4-e:0);pic(['.kkk.','kwwwk','kwwwk','kwwwk','kwwwk','.kwk.','.kkk.','kwwwk','.kkk.'],{k:'#4a2a10',w:'#ffd84c'},X+4,y0)}
        const t=k-27;if(t>4&&t<34){const b=X+away(t);if(b<215)for(let i=0;i<6;i++){const u=((t*.23+i*.17)%1);p(b-12-u*16-i,G-1-Math.sin(u*3)*(7+i%3*3),'#ffffff');p(b-11-u*16-i,G-1-Math.sin(u*3)*(7+i%3*3),S[1])}}
        for(let i=0;i<8;i++)puff(p,t-20-i*3,X+2+chase(i*3+1),G,5,S,i)}
    }};
  if(typeof module!=='undefined')module.exports={};
}
