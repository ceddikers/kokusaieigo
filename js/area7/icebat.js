'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Icicle bat: it lives upside down on the top edge of the picture, among the icicles, and it is sure that everybody else is
// standing on the ceiling. Its ears and fangs are ice. It naps, it yawns, and it only comes down to swoop.
{
  const C={fur:['#2e2154','#523f8a','#8169bd','#b8a2ea'],ruff:['#8fa0d8','#c6d4f6','#eef4ff','#ffffff'],skin:['#2b2f78','#4c5cb4','#7b93e0','#b9cdfb'],far:['#232560','#3c4894','#5f72c0','#93a8e6'],
    bone:['#3a4aa0','#7fa0ea','#c4dcff','#ffffff'],ice:['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'],ink:'#1b1030'};
  const W=128,H=100,CX=64,TOP=22; // drawn on 100 rows with its feet at the top, then laid on a sheet with room above for when it flies
  // the faces are typed the right way up, and turned over when they are drawn
  const EYES={shut:['.............','kk..kk.kk..kk','.kkkk...kkkk.'],half:['kkkkkk.kkkkkk','kkkggk.kkkggk','.kkkk...kkkk.'],open:['.kkkk...kkkk.','kggggk.kggggk','kkkggk.kkkggk','kkkggk.kkkggk','.kkkk...kkkk.'],
    glare:['kkk.......kkk','kkkkk...kkkkk','kgggkk.kkkggk','kkkggk.kkkggk','.kkkk...kkkk.'],wide:['.kkkk...kkkk.','kggggk.kggggk','kgkggk.kgkggk','kgkggk.kgkggk','kggggk.kggggk','.kkkk...kkkk.'],one:['.kkkk........','kggggk.......','kkkggk.......','kkkggk.kk..kk','.kkkk...kkkk.'],
    hurt:['k...k...k...k','.k.k.....k.k.','..k.......k..','.k.k.....k.k.','k...k...k...k'],dizzy:['.kkkk...kkkk.','kggggk.kggggk','kgkkgk.kgkkgk','kgkggk.kgkggk','kggkkk.kggkkk','.kkkk...kkkk.']};
  const MOUTH={shut:['k...k...k','.kkk.kkk.','.ii...ii.','.i.....i.'],smile:['k.......k','kkkkkkkkk','.iikkkii.','.i.....i.'],yawn:['..kkkkkkk..','.kiimmmiik.','kmiimmmiimk','kmimmmmmimk','kmmmrrrmmmk','.kmrrrrrmk.','..kkkkkkk..'],o:['.kkkkk.','kimmmik','kimmmik','kmrrrmk','.kkkkk.'],grit:['kkkkkkkkk','kiwiwiwik','kkkkkkkkk']};
  const up=r=>r.slice().reverse();
  const curve=(a,b,c,n=7)=>Array.from({length:n},(_,i)=>{const t=(i+1)/(n+1),u=1-t;return[u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]});
  // the same shapes as pxPoly, filled row by row: a wing has thirty corners, and asking all of them about every pixel is slow
  const fill=(T,P,f,sep)=>{const o=[],n=P.length;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of P){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
    for(let b=Math.floor(y0);b<=y1;b++){const h=b+.5,c=[];for(let i=0,j=n-1;i<n;j=i++){const p=P[i],q=P[j];if(p[1]>h!==q[1]>h)c.push((q[0]-p[0])*(h-p[1])/(q[1]-p[1])+p[0])}if(!c.length)continue;
      for(let a=Math.floor(x0);a<=x1;a++){let inn=false;for(let i=0;i<c.length;i++)if(a+.5<c[i])inn=!inn;if(inn)o.push([a,b,f(a,b)])}}
    return T.part(o,sep)};
  function wing(S,X,side,o,flap,R,sep){ // three fingers fan out from the wrist, with skin between them
    const at=(x,y)=>[X+side*x,y],s=at(7,37),e=at(8+13*o,33-flap*5*o),w=at(9+24*o,37+flap*8*o),f1=at(10+46*o,29+flap*15*o),f2=at(10+39*o,13+flap*9*o),f3=at(9+23*o,6+flap*5*o),b=at(5,13);
    const pull=(p,q,k)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];return[m[0]+(w[0]-m[0])*k,m[1]+(w[1]-m[1])*k]};
    const A=[f1,f2,f3,b].map(q=>Math.atan2(q[1]-w[1],(q[0]-w[0])*side)).map(a=>a>1.6?a-6.283:a);
    fill(S,[s,e,w,f1,...curve(f1,f2,pull(f1,f2,.5)),f2,...curve(f2,f3,pull(f2,f3,.45)),f3,...curve(f3,b,pull(f3,b,.5)),b],(x,y)=>{let a=Math.atan2(y-w[1],(x-w[0])*side);if(a>1.6)a-=6.283;
      let i=0;while(i<2&&a<A[i+1])i++;const u=(a-A[i])/((A[i+1]-A[i])||1),t=(side<0?1-u:u);return R[t<.24?3:t<.6?2:1]},sep);
    for(const[q,k]of[[f3,2.2],[f2,2.4],[f1,2.8]])S.limb(w,q,k,1.4,C.bone);S.limb(s,e,5,4,C.fur).limb(e,w,3.8,3,C.bone).shard(w[0],w[1]-1,6,3.4,side<0?120:60,C.ice);
  }
  function draw(p){
    const{x=0,open=0,flap=0,tilt=0,rot=0,eyes='shut',mouth='shut',feet=[0,0],kick=[0,0],shell=0,nod=0,chip=0,clip=0,puff=0,snow=0}=p,S=pxSheet(W,H),X=CX+x,D=S;
    // two feet that hold on to the edge, and the legs
    const leg=(i,T)=>{const s=i?1:-1,free=feet[i],fx=X+s*5+kick[i],fy=free?6+free:3;T.limb([X+s*4,17],[X+s*5+kick[i]*.4,10+free*.5],5,4,C.fur,1).limb([X+s*5+kick[i]*.4,10+free*.5],[fx,fy],3.4,3,C.fur);for(const d of[-2,0,2])T.part([[fx+d,fy-1,C.ruff[2]],[fx+d,fy,C.ruff[1]],[fx+d-(free?0:1),fy+1,C.ruff[0]]])};
    if(shell<1){
      leg(1,D);if(open>=.2)wing(D,X,1,open,flap,C.far,1);
      D.blob([[X,25,10.5+puff,14,C.fur],[X-1,34,9+puff,8,C.fur,1]],1,(a,b,t)=>{const u=(a-X+2)/6.4,v=(b-27)/8.5;return u*u+v*v<1?C.ruff[Math.max(0,t-(b<24?1:0))]:(a*3+b*5)%17===0&&t>1?C.fur[t-1]:null});
      for(const[a,b,g]of[[-6,20,-110],[-1,18,-90],[3,20,-70],[-3,25,-95],[2,26,-80]])D.shard(X+a,b,5,3.4,g,C.ruff);
      if(open>=.2)wing(D,X,-1,open,flap,C.skin,1);
      else{ // wrapped up in its own wings, the near one over the far one
        const fold=(s,R,sep)=>{const P=[[1,9],[-3,8],[-8,13],[-12.5,21],[-15-puff,30],[-14.5-puff,37],[-10,43],[-3,42],[3,38],[4,28],[3,17]].map(([a,b])=>[X+(s<0?a:-a*.98),b]);
          const edge=y=>y<21?3+(y-8)*.73:y<30?12.5+(y-21)*.28+puff*(y-21)/9:15+puff-Math.max(0,y-36)*.7;
          fill(D,P,(a,b)=>{const u=((a-X)*-s+edge(b))/(edge(b)+4),q=(s<0?u:1-u*.6)*3.05,f=q-Math.floor(q),t=(f<.16?3:f<.5?2:f<.82?1:0)-(s<0?q>2?1:0:0);return f<.13&&s<0?C.bone[2]:R[Math.max(0,t)]},sep)};
        fold(1,C.far,1);fold(-1,C.skin,1);
        D.limb([X-11,42],[X+3,38],3,2.2,C.bone).shard(X-11,41,7,3.8,120,C.ice,1);
      }
      leg(0,D);
      // the head: ears of ice pointing down, a pale mask, a round nose; the ruff sits between it and the wings
      const LIT=[C.ice[0],C.ice[3],C.ice[2],C.ice[1]],F=S,hx=X-1,hy=49+nod;
      if(!chip)F.shard(hx-7,hy+5,20,10,112,LIT,1).shard(hx-7.5,hy+7,11,3.6,112,['#1c5fa8','#2a7fc4','#57c1f0','#57c1f0']);else F.shard(hx-7,hy+5,9,10,112,LIT,1);
      F.shard(hx+8,hy+5,19,10,66,LIT,1).shard(hx+8.5,hy+7,10,3.6,66,['#1c5fa8','#2a7fc4','#57c1f0','#57c1f0']);
      F.blob([[hx,hy,13,10.4,C.fur,1],[hx-1,hy-5.5,8.6,6,C.fur,2]],1,(a,b,t)=>{const u=(a-hx+1)/9.4,v=(b-hy+3)/6.4;if(u*u+v*v<1&&Math.abs(a-hx+1)>.6+Math.max(0,b-hy)*.1)return C.fur[Math.min(3,t+1)];return(a*5+b*3)%19===0&&t>1?C.fur[t-1]:null});
      for(const[a,b,l,g]of[[-12,-6,6,215],[-8,-10,6,240],[-2,-11,6,265],[5,-10,6,295],[10,-7,6,325]])F.shard(hx+a*.75,hy+b*.75,l,4.4,g,C.ruff);
      const k={k:C.ink,g:'#ffd45e',w:'#ffffff',m:'#5e1440',r:'#ff7f9c',i:C.ice[3],n:'#ff9ab4'},E=up(EYES[eyes]),M=up(MOUTH[mouth]);
      F.map(E,k,Math.round(hx-7),Math.round(hy+3-(E.length>5?2:E.length>4?1:0)));
      F.map(['nn','nn'],k,Math.round(hx-2),Math.round(hy-1)).part([[hx-2,hy,'#ffd0dc']]);
      F.map(M,{...k,i:C.ice[3]},Math.round(hx-1-M[0].length/2),Math.round(hy-2-M.length));
      F.part([[hx-9,hy+1,'#e07ab8'],[hx-8,hy+1,'#e07ab8'],[hx+6,hy+1,'#e07ab8'],[hx+7,hy+1,'#e07ab8']]);
      if(snow)F.blob([[hx-9,hy+15,4,3,C.ruff],[hx+10,hy+14,4.4,3,C.ruff],[hx,hy+9,6,3.4,C.ruff]],1);
    }
    if(shell){ // the biggest icicle in the row, or so it would like you to think
      const o=[],end=77;for(let y=2;y<end;y++){const u=(y-2)/(end-2),half=(13*(1-u)**.62+Math.sin(y*.55)*.9*(1-u)),c=X+Math.sin(u*3)*1.2;for(let a=-half;a<=half;a++){const v=a/Math.max(1,half);o.push([c+a,y,(Math.floor(y/9)+Math.round(v*2))%5===0&&v>-.2?C.ice[2]:v<-.62?C.ice[3]:v<-.1?C.ice[2]:v<.5?C.ice[1]:C.ice[0]])}}
      S.part(o,1);for(const[a,l,w]of[[-13,22,8],[13,28,9]])S.shard(X+a,1,l,w,90,C.ice,1);
      if(shell>1)S.map(up(shell>2?['.ddddddddddd.','dkkkkkdkkkkkd','dkwkgkdkwkgkd','dkgkgkdkgkgkd','dkkkkkdkkkkkd','.ddddddddddd.']:['.ddddddddddd.','ddddddddddddd','dggggddggggdd','ddddddddddddd','.ddddddddddd.']),{k:C.ink,g:'#ffd45e',w:'#ffffff',d:'#123a78'},X-7,40);
      if(shell>3)S.part([[X-6,20],[X-5,21],[X-4,23],[X-5,25],[X-3,27],[X-2,30],[X+4,33],[X+5,35],[X+3,37],[X+4,39],[X-7,34],[X-6,36]].map(([a,b])=>[a,b,'#1c4f8f']),0);
    }
    if(clip)for(let y=clip;y<H;y++)S.g[y].fill(null);
    // swing it from its feet (tilt) or turn it in the air (rot), and move it down to leave room above
    const R=pxSheet(W,H+TOP);if(!tilt&&!rot){for(let y=0;y<H;y++)R.g[y+TOP]=S.g[y];return R.done()}
    const an=-(tilt||rot)*Math.PI/180,c=Math.cos(an),q=Math.sin(an),py=tilt?3:36;
    for(let y=1;y<H+TOP-1;y++)for(let i=1;i<W-1;i++){const v=y-TOP-py,u=i-X;const Y=Math.round(py+u*q+v*c);if(Y<0||Y>=H)continue;const e=S.g[Y][Math.round(X+u*c-v*q)];if(e)R.g[y][i]=e}
    return R.done();
  }
  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i,n>1?i/(n-1):0)),up1=l=>l.map(([q,t])=>[{y:34,...q},t]);
  const KICK=[[[-4,3],[5,-3]],[[3,-3],[-2,6]],[[-5,1],[3,-4]],[[2,5],[-3,4]]];
  const HURT={tilt:-34,open:.75,flap:-1,eyes:'hurt',mouth:'o'},HURT2={tilt:-22,open:.55,flap:.4,eyes:'hurt',mouth:'o'};
  const M=MONSTERS.icebat={draw,w:W,h:H+TOP,x:CX,g:98+TOP,land:12,gone:60,moves:{
    // a row of icicles grows down from the edge of the picture. The biggest one opens its eyes, and bursts: boo!
    arrive:up1([[{shell:1,rise:78,frost:.2},3],...N(8,(i,u)=>[{shell:1,rise:Math.round(74*(1-u)**1.7),frost:.3+u*.7},1]),[{shell:1,rise:-2},1],[{shell:1},6],[{shell:2},3],[{shell:3},6],[{shell:2},2],[{shell:4,tilt:2},1],[{shell:4,tilt:-2},1],[{shell:4,tilt:3},1],[{open:1,flap:-1,eyes:'wide',mouth:'yawn',nod:2},2],[{open:1,flap:-.5,eyes:'glare',mouth:'yawn'},7],[{open:.6,flap:.5,eyes:'glare'},2],[{open:.32,flap:.2,eyes:'half',tilt:3},1],[{eyes:'half',tilt:3},3],[{tilt:-1},4]]),
    // asleep, rolled in its wings; one eye opens to see who is there, then an enormous yawn, and back to sleep
    idle:up1([[{},6],[{tilt:1,puff:.6},6],[{tilt:2,puff:1,nod:1},7],[{tilt:1,puff:.6,nod:1},6],[{},5],[{tilt:-1},4],[{tilt:-2,eyes:'one'},9],[{tilt:-1,eyes:'one',nod:1},3],[{tilt:0,eyes:'half'},3],[{eyes:'shut',mouth:'o',nod:-1,puff:1},2],[{eyes:'shut',mouth:'yawn',nod:-2,puff:1.6},2],[{eyes:'shut',mouth:'yawn',nod:-2,puff:2.4,tilt:1},8],[{eyes:'shut',mouth:'yawn',nod:-1,puff:1.4},2],[{eyes:'half',puff:.6},5],[{eyes:'half',nod:1},3],[{nod:1},3]]),
    // throws its wings open, lets go, and sweeps down through the student; round over the top, and it catches its perch again
    attack:up1([[{eyes:'half',tilt:-2},2],[{eyes:'glare',open:.35,flap:.4},1],[{eyes:'glare',mouth:'smile',open:1,flap:-1,tilt:-6},2],[{eyes:'glare',mouth:'yawn',open:1,flap:-1,tilt:-8,nod:-1},4],[{rise:-8,dx:-12,rot:22,open:.8,flap:-1,eyes:'glare',mouth:'yawn',feet:[3,3],y:36},1],[{rise:-18,dx:-42,rot:44,open:.9,flap:-1,eyes:'glare',mouth:'yawn',feet:[3,3],y:32},1],[{rise:-22,dx:-76,rot:56,open:1,flap:-.7,eyes:'glare',mouth:'yawn',feet:[3,3],y:32},1],[{rise:-20,dx:-104,rot:60,open:1,flap:.7,eyes:'glare',mouth:'yawn',feet:[3,3],y:32},1],[{rise:-8,dx:-136,rot:76,open:1,flap:.2,eyes:'glare',feet:[3,3]},1],[{rise:16,dx:-166,rot:96,open:1,flap:-.4,eyes:'glare',feet:[3,3]},1],[{rise:56,dx:-190,rot:110,open:1,eyes:'glare'},1],[{dx:-280},4],
      [{flip:1,dx:-126,rise:26,rot:52,open:1,flap:.9,eyes:'half',feet:[3,3]},2],[{flip:1,dx:-92,rise:12,rot:44,open:.9,flap:-.9,eyes:'half',feet:[3,3]},2],[{flip:1,dx:-58,rise:2,rot:36,open:1,flap:.9,eyes:'half',feet:[3,3]},2],[{flip:1,dx:-26,rise:-3,rot:20,open:.9,flap:-.9,eyes:'half',feet:[3,3]},2],[{dx:-2,open:.8,flap:.8,tilt:14,eyes:'wide',mouth:'o'},1],[{open:.5,tilt:-17,eyes:'half',flap:-.4},2],[{open:.28,tilt:10,eyes:'half'},2],[{tilt:-6,eyes:'half'},2],[{tilt:3},3]]),
    // swings from its feet like a bell
    hurt:up1([[HURT,2],[HURT2,4],[{tilt:13,open:.3,eyes:'wide',mouth:'o'},3],[{tilt:-5,eyes:'half'},2]]),stun:up1([[HURT,2],[HURT2,18],[{tilt:13,open:.3,eyes:'wide',mouth:'o'},3],[{tilt:-5,eyes:'half'},2]]),
    // one foot slips, then the other: head first into the snow, legs waving. It pops out one ear short, and wobbles away
    escape:up1([[HURT,3],[{tilt:18,open:.4,eyes:'wide',mouth:'o',feet:[9,0],kick:[-4,0]},3],[{tilt:-12,open:.4,flap:.5,eyes:'wide',mouth:'o',feet:[7,0],kick:[3,0]},3],[{open:.3,eyes:'wide',mouth:'grit',feet:[6,2],kick:[-2,1]},3],[{open:.9,flap:-1,eyes:'wide',mouth:'yawn',feet:[7,7],rise:-3},2],
      [{open:.5,flap:-1,eyes:'wide',mouth:'yawn',feet:[1,1],rise:-20,y:40},1],[{open:.4,flap:-1,eyes:'wide',mouth:'yawn',feet:[1,1],rise:-44,y:50,clip:53},1],[{open:.6,flap:-1,feet:[2,2],rise:-62,y:62,clip:35},2],
      ...N(8,i=>{const[a,b]=KICK[i%4];return[{open:.42,flap:i%2?-1:0,feet:[1+a[0],1+a[1]],kick:[b[0]*1.7,b[1]*1.7],rise:-57,y:60,clip:40},2]}),[{open:.6,flap:.2,feet:[0,0],rise:-63,y:62,clip:34},3],
      [{rise:-34,y:40,open:.6,flap:1,eyes:'dizzy',mouth:'o',chip:1,snow:1,feet:[4,4],clip:63},1],[{rise:-10,open:1,flap:-1,eyes:'dizzy',mouth:'o',chip:1,snow:1,feet:[4,4],rot:-10},3],[{rise:-14,open:1,flap:.8,eyes:'dizzy',mouth:'o',chip:1,feet:[4,4],rot:8},3],
      ...N(9,(i,u)=>[{dx:Math.round(u*112),rise:Math.round(-14+u*46+(i%2?7:-5)),open:1,flap:i%2?.9:-1,eyes:'dizzy',mouth:'o',chip:1,feet:[4,4],rot:Math.round((i%4<2?-26:14)+u*-14),y:30},2]),[{dx:170,rise:60},4]]),
  },under(p,q,mx,G){ // the frozen edge it lives on: snow, a fringe of icicles, and below it the bump that its drips have made
      const x=mx-(q.dx||0),f=q.frost==null?1:q.frost;
      for(const[a,l,w]of[[-30,5,3],[-25,10,4],[-19,6,3],[-13,4,3],[13,5,3],[19,9,4],[25,13,5],[31,6,3],[36,3,3]]){const n=l*f;for(let j=0;j<n;j++){const h=w/2*(1-j/n);for(let i=-h;i<=h;i++)p(x+a+i,2+j,i<-h*.3?'#ffffff':i<h*.4?'#a6e8ff':'#57c1f0')}}
      const r=39*Math.min(1,f*1.2);for(let i=-r;i<=r;i++){const h=3-Math.abs(i/r)**4*2+Math.sin(i*.7)*.8;for(let j=0;j<h;j++)p(x+i,j,j<h-1.4?'#ffffff':'#b9d3f6')}
      if(f===1)for(let j=0;j<6;j++){const h=3.4*(1-(j/6)**1.6);for(let i=-h;i<=h;i++)p(x-13+i,G+1-j,i<-h*.3?'#ffffff':i<h*.4?'#c4ecff':'#7cc4ee')}
    },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,I=FX_C.ice,LEN=M.moves.idle.reduce((a,q)=>a+q[1],0);
      const Z=[['###','.#.','###'],['####','..#.','.#..','####'],['#####','...#.','..#..','.#...','#####']],zed=(X,Y,n,c)=>Z[n].forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#'){p(X+i+1,Y+j+1,'#1b1440');p(X+i,Y+j,c)}}));
      if(mv==='idle'){const t=k%LEN;
        for(let i=0;i<3;i++){const u=(t-2-i*8)/26;if(u<0||u>1)continue;zed(Math.round(x-15-u*13+Math.sin(u*8)*2),Math.round(38+u*46),u<.3?0:u<.65?1:2,u<.8?'#dff1ff':'#8fb6ec')} // its zeds fall up, which is down
        const d=t-50;if(d>=0){if(d<5)p(x-13,72+(d>2?1:0),'#dff6ff');else{const Y=73+(d-4)**2*.9;if(Y<G-5){p(x-13,Y,'#ffffff');p(x-13,Y+1,'#a6e8ff')}else bits(p,d-9,x-13,G-5,6,I,{sp:1.2,up:1.2,seed:3,life:7})}}
        const b=t-50;if(b>0&&b<16)for(let i=0;i<8;i++){const u=b/16,X=x-6-b*1.3+(fxRand(i,2)-.5)*(5+b),Y=36-b*.25+(fxRand(i,3)-.5)*(4+b*.5);if(fxRand(i,4)>u){p(X,Y,'#e4f2ff');p(X+1,Y,'#a9c4ee')}}}
      if(mv==='arrive'){for(let i=0;i<5;i++)glint(p,k-9-i*3,x-22+fxRand(i,2)*44,6+fxRand(i,3)*30,2,I);const s=k-32;star(p,s,x,40,24,I,0);bits(p,s,x,30,40,I,{sp:5,up:1.6,seed:4,life:16});bits(p,s,x,56,24,I,{sp:4,up:1,seed:9,life:15});
        for(let i=0;i<9;i++){const u=s-1;if(u<0||u>17)continue;const X=x+(fxRand(i,6)-.5)*(26+u*7),Y=Math.min(G+1,14+fxRand(i,7)*46+u*1.2+u*u*.42);if(Y>=G+1&&u%2)continue;for(let j=0;j<4;j++)for(let q=0;q<3-(j>>1);q++)p(X+q,Y-3+j,q?'#7cd0f4':'#ffffff')}} // pieces of the shell come down
      if(mv==='attack'){const at=t=>{for(const[q,n]of M.moves.attack){if(t<n)return q;t-=n}return null};
        if(k>=9&&k<24)for(let t=9;t<Math.min(k,16);t++){const a=at(t),b=at(t+1);if(!a||!b)continue;const age=k-t;if(age>9)continue;for(let i=0;i<16;i++){const u=fxRand(i,t),X=x+a.dx+(b.dx-a.dx)*u,Y=36-a.rise+(a.rise-b.rise)*u+(fxRand(i,t+9)-.5)*46;if(fxRand(i,t+3)<age/9)continue;const l=Math.max(1,7-age);for(let q=0;q<l;q++)p(X+q*.95,Y-q*.35,q<l*.4?'#ffffff':'#8fd4f8')}}
        star(p,k-12,hx+42,G-26,14,I);bits(p,k-12,hx+42,G-26,26,I,{sp:3.6,seed:5});puff(p,k-12,hx+30,G,8);puff(p,k-11,x-90,G,7,FX_C.snow,3);bits(p,k-29,x,4,12,I,{sp:2,up:0,seed:7,life:12})}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-4,50,16,I,{sp:3,seed:2});bits(p,k,x,3,10,I,{sp:2.2,up:0,seed:8,life:14})}
      if(mv==='escape'){bits(p,k,x-4,50,16,I,{sp:3,seed:2});for(const t of[3,6,9])bits(p,k-t,x-5,3,6,I,{sp:1.4,up:0,seed:t,life:12});
        const s=k-16;puff(p,s,x,G-2,13);puff(p,s,x-16,G,9,FX_C.snow,3);puff(p,s,x+17,G,9,FX_C.snow,6);ring(p,s,x,G+2,8,42,FX_C.snow,.25,9);bits(p,s,x,G-4,34,FX_C.snow,{sp:4,up:4,seed:4,life:15});
        if(s>=0&&k<38)for(let i=-15;i<=15;i++){const h=5*(1-(i/15.5)**2)+fxRand(i+20,5)*1.6;for(let j=0;j<h;j++)p(x+i,G+2-j,j>h-1.6?'#ffffff':'#d5d8f2')} // the heap it is stuck in
        for(let t=0;t<16;t+=4)bits(p,k-18-t,x+(t%8?9:-9),G-6,5,FX_C.snow,{sp:1.6,up:2,seed:20+t,life:8});
        const o=k-37;puff(p,o,x,G-3,14,FX_C.snow,2);bits(p,o,x,G-4,34,FX_C.snow,{sp:4.4,up:4.4,seed:14,life:16});
        if(o>=0){const f=o<44||o%2;if(f)for(let j=0;j<11;j++){const h=4*(1-j/11);for(let i=-h;i<=h;i++)p(x-9+i-j*.35,G+1-j,i<-h*.2?'#ffffff':i<h*.4?'#a6e8ff':'#57c1f0')}if(f)for(let i=-7;i<=7;i++)p(x-9+i,G+2-(Math.abs(i)<4?1:0),'#ffffff');glint(p,o-8,x-13,G-9,3,I)}} // and the ear stays behind
    }};
}
if(typeof module!=='undefined')module.exports={};
