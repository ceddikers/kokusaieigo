'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Fallen star: a star child who was shooting across the sky, showing off, and fell. It has a plaster on its head and a
// scorched tail, it is sulking, and it wants to go home. It walks on two of its five points like a pair of compasses.
{
  const C={
    gold:['#a8482e','#ee9a2c','#ffd452','#fff7c4'],glow:['#f2a236','#ffd95e','#fff6b4','#ffffff'],fire:['#8a2a3a','#e0563a','#ff9a48','#ffe08a'],
    char:['#17101f','#2f2436','#54404e','#8a6a6a'],tape:['#c98a80','#f0c6b4','#fff0e4','#ffffff'],
  };
  const EYES={ // two eyes, seven pixels between their middles; they look left, at the student
    sulk:['bbb.......bbb','..bbb...bbb..','.kkkk...kkkk.','.kwkk...kwkk.','.kkkk...kkkk.','..kk.....kk..'],
    shut:['bb.........bb','.bbb.....bbb.','.............','.k..k...k..k.','..kk.....kk..','.............'],
    up:['..bb.....bb..','bb.........bb','.kwwk...kwwk.','.kkwk...kkwk.','.kkkk...kkkk.','..tt.....tt..'],
    wide:['.bb.......bb.','.............','.wwww...wwww.','.wkkw...wkkw.','.wkkw...wkkw.','.wwww...wwww.'],
    hurt:['.............','k...k...k...k','.kkk.....kkk.','...kk...kk...','.kkk.....kkk.','k...k...k...k'],
    cry:['..bb.....bb..','bb.........bb','.k..k...k..k.','..kk.....kk..','..tt.....tt..','.ttt.....ttt.'],
    happy:['.............','.............','..kk.....kk..','.k..k...k..k.','.k..k...k..k.','.............'],
    fierce:['bbb.......bbb','.bbbbb.bbbbb.','..kkk...kkk..','.kwkk...kwkk.','.kkkk...kkkk.','..kk.....kk..'],
  };
  const MOUTH={pout:['..kkk..','.k...k.','..rr...'],flat:['kkk'],o:['.kk.','kmmk','kmmk','.kk.'],sob:['.kkkkk.','kmmmmmk','kmrrrmk','.k.k.k.'],smile:['k....k','krrrrk','.kkkk.'],grit:['kkkkkkk','kwkwkwk','kkkkkkk']};
  // soft tapering limbs melted into one body and lit as one: [ax,ay,ra,bx,by,rb,z]
  function soft(S,list,ramp,sep,paint){
    const o=[],n=list.length;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const q=list.map(([ax,ay,ra,bx,by,rb,z=0])=>{const m=Math.max(ra,rb);x0=Math.min(x0,ax-ra,bx-rb);x1=Math.max(x1,ax+ra,bx+rb);y0=Math.min(y0,ay-ra,by-rb);y1=Math.max(y1,ay+ra,by+rb);
      const dx=bx-ax,dy=by-ay;return{ax,ay,ra,rd:rb-ra,dx,dy,l:1/(dx*dx+dy*dy||1),z,X0:Math.min(ax,bx)-m,X1:Math.max(ax,bx)+m,Y0:Math.min(ay,by)-m,Y1:Math.max(ay,by)+m}});
    for(let y=Math.floor(y0);y<=y1+1;y++)for(let x=Math.floor(x0);x<=x1+1;x++){let sw=0,sx=0,sy=0,sz=0;
      for(let i=0;i<n;i++){const c=q[i];if(x<c.X0||x>c.X1||y<c.Y0||y>c.Y1)continue;const u=x-c.ax,v=y-c.ay;let t=(u*c.dx+v*c.dy)*c.l;t=t<0?0:t>1?1:t;const r=c.ra+c.rd*t,nx=(u-c.dx*t)/r,ny=(v-c.dy*t)/r,d=nx*nx+ny*ny;if(d>1)continue;
        const nz=Math.sqrt(1-d),k=Math.exp((c.z+nz*r)*.5);sw+=k;sx+=nx*k;sy+=ny*k;sz+=nz*k}
      if(!sw)continue;const l=(-.46*sx-.7*sy+.56*sz)/sw,t=l>.78?3:l>.24?2:l>-.2?1:0;o.push([x,y,paint&&paint(x,y,t)||ramp[t]])}
    return S.part(o,sep);
  }
  function draw(p){
    const{x=0,y=0,sq=0,tilt=0,roll=0,arms=[18,18],legs=[0,0],lift=[0,0],top=0,eyes='sulk',mouth='pout',look=[0,0],glow=0,tail=0,wave=0,size=1,blur=0,pivot=0}=p;
    const S=pxSheet(),R=glow>1?C.glow:glow?[C.gold[1],'#ffb93e',C.glow[1],'#fffbe0']:C.gold,L=22,deg=Math.PI/180;
    let X=MON_X+x,cy=MON_G-1-21.6+sq*1.1-y;const rot=(tilt+roll)*deg,at=(a,r)=>[X+Math.cos(a)*r,cy+Math.sin(a)*r];
    if(pivot){const f=(90-pivot*36)*deg;X+=(Math.cos(f)-Math.cos(f+tilt*deg))*24;cy+=(Math.sin(f)-Math.sin(f+tilt*deg))*24}if(!roll){X=Math.round(X);cy=Math.round(cy*2)/2} // it rocks over on one foot, and that foot stays where it is
    // the comet tail behind: three tongues that part from one root, gold, then red, then burnt black and full of holes
    if(tail<9){const T=[];for(const[i,a,l,w]of[[2,17,21,8],[0,-40,23,8],[1,-13,31,11]]){const n=Math.round(l*(1+tail*.14));for(let j=0;j<n;j++){const u=j/n,A=(a+tilt*.7+Math.sin(wave+i*2+u*2.8)*12*u)*deg,cx=X+6+Math.cos(A)*(j+3),c2=cy+2+Math.sin(A)*(j+3)-u*u*4,h=w*(u<.35?.8+u*.6:1.01*(1-((u-.35)/.65)**1.5))/2;
      for(let d=-h;d<=h;d+=.5){const q=d<-h*.35?3:d<h*.35?2:1,k=u+(fxRand(j,i+5)-.5)*.1+Math.abs(d/Math.max(.6,h))*.12;if(k>.7&&fxRand(j*13+Math.round(d*2),i+9)<.16)continue;
        T.push([cx-Math.sin(A)*d,c2+Math.cos(A)*d,k<.3?C.gold[q]:k<.5?C.fire[q]:k<.62?C.fire[q-1]:k<.68?C.char[3]:C.char[q-(k>.85?1:0)]])}}}
      S.part(T,0)}
    // five points: the top one is soft and flops over, the side ones are arms, the lower ones are legs
    const B=[],arm=(a,len,bend,z)=>{const m=at(a,len*.55),q=a+bend*deg,e=[m[0]+Math.cos(q)*len*.45,m[1]+Math.sin(q)*len*.45];B.push([X,cy,11.4-sq*.1,m[0],m[1],7,z],[m[0],m[1],7,e[0],e[1],2.9,z]);return e};
    arm(rot-90*deg,L-sq*.8,24+top,0);
    arm(rot+(-162-arms[0]+18)*deg,L+sq*.5,-arms[0]*.5,.2);arm(rot+(-18+arms[1]-18)*deg,L+sq*.5,arms[1]*.5,0);
    arm(rot+(126+legs[0]+sq*2.4)*deg,L-lift[0]-sq*.4,-4,.3);arm(rot+(54+legs[1]-sq*2.4)*deg,L-lift[1]-sq*.4,4,.1);
    if(blur){ // spinning: whirling streaks in place of a face
      soft(S,B,R,1,(a,b,t)=>{const d=Math.hypot(a-X,b-cy),q=(Math.atan2(b-cy,a-X)/deg-roll*1.6+d*7+3600)%72;return d>4&&q<16?C.glow[3]:d>3&&q<30?R[1]:null});return S.done()}
    soft(S,B,R,1);
    {const a0=Math.abs(tilt+roll)<7,F=a0?S:pxSheet(),k={k:'#3a1428',b:'#8a3426',w:'#ffffff',m:'#6e1a30',r:'#ff7f86',t:'#8fd6ff'},ex=Math.round(X-8+look[0]),ey=Math.round(cy-6+look[1]);
      F.map(EYES[eyes],k,ex,ey);F.part([[ex-1,ey+6,'#ff8f68'],[ex,ey+6,'#ff8f68'],[ex+1,ey+6,'#ff8f68'],[ex+11,ey+6,'#ff8f68'],[ex+12,ey+6,'#ff8f68'],[ex+13,ey+6,'#ff8f68']]);
      const m=MOUTH[mouth];F.map(m,k,ex+Math.round(6.5-m[0].length/2),ey+(m.length>3?6:7));
      // the plaster, across its forehead
      F.limb([X+1,cy-13],[X+9,cy-8],5,5,C.tape,1).part([[X+4,cy-12,C.tape[1]],[X+5,cy-11,C.tape[1]],[X+5,cy-10,C.tape[0]],[X+4,cy-11,C.tape[0]],[X+1,cy-13,C.tape[0]],[X+8,cy-8,C.tape[0]]]);
      if(!a0)S.lay(F,tilt+roll,X,cy)}
    return size===1?S.done():pxSheet().lay(S,0,X,MON_G,0,size).done();
  }
  const lerp=(a,b,u)=>a+(b-a)*u,N=(n,f)=>Array.from({length:n},(_,i)=>f(i,n>1?i/(n-1):0));
  const arch=(u,h)=>Math.round(4*h*u*(1-u)),SIT={y:-9,legs:[27,-27],arms:[34,34]};
  const M=MONSTERS.fallstar={draw,land:13,gone:58,moves:{
    // falls out of the sky, on fire, and turns two cartwheels on its points; it sits up, looks at where it was, and sulks
    arrive:[...N(7,(i,u)=>[{dx:Math.round(lerp(8,34,u)),rise:Math.round(lerp(92,2,u)),roll:30+i*37,blur:1,glow:2,tail:9,size:Math.round((.5+u*.4)*20)/20},1]),[{dx:36,y:-6,roll:-216,sq:5,eyes:'hurt',mouth:'o'},2],
      ...N(7,(i,u)=>[{dx:lerp(31,14,u),rise:arch(lerp(.12,.95,u),22),roll:-240-i*33,eyes:'hurt',mouth:'o',arms:[0,0],wave:i},1]),[{dx:12,y:-3,roll:-432,sq:3,eyes:'hurt',mouth:'o'},1],
      ...N(5,(i,u)=>[{dx:lerp(10,2,u),rise:arch(lerp(.15,.9,u),10),roll:-450-i*54,eyes:'hurt',mouth:'o',arms:[0,0],wave:i+7},1]),[{...SIT,sq:3,eyes:'hurt',mouth:'o',top:20},3],[{...SIT,eyes:'shut',mouth:'flat',tilt:4},3],[{...SIT,eyes:'up',mouth:'o',top:-22,arms:[-12,34],wave:2},7],[{sq:3,eyes:'shut',mouth:'pout',wave:3},2],[{sq:1,tilt:-3,wave:4},3],[{wave:5},3]],
    // stamps about on two points, heaves a sigh, looks up at the gap it left in the sky, then notices it is being watched. Hmph
    idle:[[{wave:0},6],[{pivot:-1,tilt:-4,lift:[0,1],arms:[22,14],wave:.4},1],[{pivot:-1,tilt:-7,lift:[0,3],arms:[26,10],wave:.7},3],[{pivot:-1,tilt:-3,arms:[22,14],wave:1},1],[{sq:1,wave:1.2},2],[{pivot:1,tilt:4,lift:[1,0],arms:[14,22],wave:1.6},1],[{pivot:1,tilt:7,lift:[3,0],arms:[10,26],wave:1.9},3],[{pivot:1,tilt:3,arms:[14,22],wave:2.2},1],[{sq:1,wave:2.4},2],
      [{wave:2.8},3],[{wave:3.3,sq:-1,arms:[10,10],eyes:'shut',mouth:'flat'},5],[{wave:3.8,sq:1,arms:[26,26],eyes:'shut',mouth:'o',top:6},1],[{wave:4.2,sq:3,arms:[34,34],eyes:'shut',mouth:'o',top:12},5],[{wave:4.8,sq:3,arms:[34,34],top:12},4],[{wave:5.3,sq:1,arms:[28,28],top:2,eyes:'up',mouth:'flat'},1],[{wave:5.7,eyes:'up',mouth:'flat',top:-14,arms:[26,22],look:[0,-1]},6],[{wave:6.2,eyes:'up',mouth:'flat',top:-20,arms:[26,6],look:[0,-1]},1],[{wave:6.6,eyes:'up',mouth:'flat',top:-22,arms:[26,-6],look:[0,-1]},9],[{wave:7.2,eyes:'wide',mouth:'flat',top:-14,arms:[24,4]},3],[{wave:7.8,eyes:'shut',tilt:3,look:[1,0],top:4,arms:[28,26],sq:1},1],[{wave:8.3,eyes:'shut',tilt:4,look:[2,0],top:12,arms:[30,30],sq:1},7],[{wave:9,sq:1,tilt:1,arms:[24,24]},2]],
    // lights up, whirls, and shoots clean across the picture; it comes back in from the other side and skids to a stop
    attack:[[{sq:3,eyes:'shut',arms:[36,36]},2],[{sq:6,eyes:'fierce',mouth:'grit',glow:1,arms:[34,34],dx:3},2],[{sq:5,eyes:'fierce',mouth:'grit',glow:1,arms:[30,30],dx:4,top:-4},2],[{sq:6,eyes:'fierce',mouth:'grit',glow:2,arms:[34,34],dx:3,top:-8},2],
      [{rise:7,roll:-30,blur:1,glow:2,dx:4},1],[{rise:13,roll:-74,blur:1,glow:2,dx:4},1],[{rise:16,roll:-125,blur:1,glow:2,dx:0},1],[{rise:15,roll:-190,blur:1,glow:2,dx:-34,tail:2,size:.9},1],[{rise:11,roll:-250,blur:1,glow:2,dx:-76,tail:2.4,size:.9},1],[{rise:9,roll:-310,blur:1,glow:2,dx:-104,tail:2.4,size:.9},1],[{rise:16,roll:-370,blur:1,glow:2,dx:-152,tail:2.4,size:.9},1],[{rise:26,roll:-430,blur:1,glow:2,dx:-200,tail:2.4,size:.9},1],[{dx:-260},5],
      [{rise:30,roll:-30,blur:1,glow:2,dx:78,tail:2,size:.9},1],[{rise:19,roll:-90,blur:1,glow:2,dx:54,tail:2,size:.9},1],[{rise:9,roll:-150,blur:1,glow:1,dx:32,tail:1},1],[{rise:1,roll:-216,blur:1,dx:16},1],[{sq:5,tilt:9,eyes:'hurt',mouth:'grit',dx:7,arms:[0,0]},2],[{sq:3,tilt:-5,eyes:'hurt',mouth:'flat',dx:2},4],[{sq:1,eyes:'shut',mouth:'flat',tilt:3},3],[{},3]],
    hurt:[[{dx:6,tilt:20,sq:-2,eyes:'hurt',mouth:'o',arms:[-12,-4],lift:[0,7],top:34,wave:2},2],[{dx:9,tilt:13,eyes:'hurt',mouth:'sob',arms:[-8,10],lift:[0,4],top:20,wave:3},4],[{dx:5,tilt:-5,sq:2,eyes:'cry',mouth:'sob',arms:[30,30],wave:4},3],[{dx:1,sq:1,eyes:'cry',wave:5},2]],
    // sits down and cries; then it starts to shine, its feet leave the ground, and it floats home, waving, into its place
    escape:[[{dx:6,tilt:20,sq:-2,eyes:'hurt',mouth:'o',arms:[-12,-4],lift:[0,7],top:34},3],[{...SIT,dx:9,sq:3,eyes:'hurt',mouth:'o',top:30},3],...N(3,i=>[{...SIT,dx:9,sq:i%2?1:0,eyes:'cry',mouth:'sob',top:16+i%2*8,arms:i%2?[20,38]:[38,24],wave:i},3]),[{...SIT,dx:9,eyes:'wide',mouth:'flat',glow:1,arms:[10,24],top:4},4],[{dx:9,y:1,eyes:'wide',mouth:'o',glow:1,arms:[-4,-4],legs:[-8,8],top:-18},3],[{dx:9,rise:4,eyes:'wide',mouth:'o',glow:1,arms:[2,2],legs:[8,-14],lift:[2,0],top:-20},3],[{dx:9,rise:8,eyes:'happy',mouth:'smile',glow:1,legs:[-10,10],lift:[0,3],top:-20,arms:[-10,8]},3],
      ...N(13,(i,u)=>{const e=u*u*(3-2*u);return[{dx:Math.round(9+Math.sin(u*7)*6*(1-u)+u*3),rise:Math.round(9+e*59),size:Math.round((1-e*.86)*50)/50,eyes:'happy',mouth:'smile',glow:u>.5?2:1,top:-22,arms:[i%2?-10:18,14],legs:i%4<2?[-10,2]:[2,10],lift:i%4<2?[0,3]:[3,0],tilt:Math.round(Math.sin(u*9)*7*(1-u)),wave:i*.7,tail:u>.6?9:0},2]}),[{dx:12,rise:70,size:.1,glow:2,tail:9},4]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,A=['#a8402e','#f08a2e','#ffd95e','#fffbe0'],LEN=l=>l.reduce((a,q)=>a+q[1],0);
      const at=(m,t)=>{for(const[q,n]of M.moves[m]){if(t<n)return q;t-=n}return null};
      // a ribbon of light laid along the way the star has just flown: gold, then rose, then holes
      const trail=(m,from,to,life)=>{const h=at(m,k)||{dx:999},hx=x+(h.dx||0),hy=G-24*(h.size||1)-(h.y||h.rise||0);for(let t=from;t<to&&t<=k;t++){const a=at(m,t),b=at(m,t+1);if(!a||!b||t+1>k)continue;const x0=x+a.dx,x1=x+b.dx,y0=G-24*(a.size||1)-(a.y||a.rise||0),y1=G-24*(b.size||1)-(b.y||b.rise||0),n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));
          for(let i=0;i<n;i++){const u=i/n,age=(k-t-u)/life;if(age>1||age<0)continue;const w=9*(1-age)**.7*(t===from?u**.6:1),X=x0+(x1-x0)*u,Y=y0+(y1-y0)*u;if(Math.hypot(X-hx,Y-hy)<15)continue;for(let d=-w;d<=w;d++){const v=Math.abs(d)/w+age*.75;if(fxRand(Math.round(X)*17+Math.round(Y+d)*5,3)<(age-.25)*1.25)continue;p(X,Y+d,v<.35?'#fffbe0':v<.62?'#ffd95e':v<.95?'#f79a3a':v<1.3?'#d9506a':'#7a3a8a')}}}};
      const tail=(X,Y,n=3)=>{for(let i=0;i<n;i++){const u=((k*.8+i*11)%33)/33,sx=X+u*5+Math.sin(u*7+i*2)*2,sy=Y-u*20;if(u<.85){const r=u<.25?1:2;for(let j=0;j<r;j++)for(let q=0;q<r;q++)if(u<.6||(q+j+k)%2)p(sx+q,sy+j,u<.4?'#6a5668':'#8c7c98')}}};
      if(mv==='arrive'){trail('arrive',0,6,10);const s=k-7,X=x+34;star(p,s,X,G-6,20,A,0);ring(p,s,X,G+2,8,46,FX_C.snow,.25,9);bits(p,s,X,G-4,30,FX_C.snow,{sp:4.4,up:3.4,seed:4,life:14});bits(p,s,X,G-8,16,A,{sp:3.6,up:3,seed:8,life:13});for(const d of[-14,2,16])puff(p,s,X+d,G,9,FX_C.snow,d+20);
        puff(p,k-16,x+12,G,8,FX_C.snow,5);bits(p,k-16,x+12,G-3,12,A,{sp:2.4,seed:9});puff(p,k-22,x-20,G,6,FX_C.snow,6);puff(p,k-22,x+24,G,6,FX_C.snow,2);if(k>21&&k<LEN(M.moves.arrive))tail(x+34,G-24)}
      if(mv==='idle'){const t=k%LEN(M.moves.idle);tail(x+36,G-29);for(const a of[11,18])puff(p,t-a,x+(a===11?14:-14),G,3,FX_C.snow,a);
        const s=t-30;if(s>=0&&s<12)for(let i=0;i<9;i++){const u=s/12,X=x-10-s*1.5+fxRand(i,2)*6*(1+u),Y=G-20-s*.5+(fxRand(i,3)-.5)*7;if(fxRand(i,4)>u*.9){p(X,Y,'#e4ecff');p(X+1,Y,'#b9c6ec')}} // the sigh, white in the cold
        const d=t-46;if(d>=0&&d<9){const Y=G-24+Math.max(0,d-3)**1.7;if(Y<G+1){p(x-5,Y,'#a6e0ff');p(x-5,Y+1,'#8fd6ff');p(x-4,Y+1,'#ffffff')}}glint(p,t-42,x+12,20,3,FX_C.ice)}
      if(mv==='attack'){if(k<9)for(let i=0;i<14;i++){const u=(k*.13+i*.071)%1,a=i*2.4,r=42*(1-u);p(x+3+Math.cos(a)*r,G-22+Math.sin(a)*r,A[u>.55?3:2])}
        if(k>=6&&k<11)for(let i=0;i<10;i++){const a=i*.628+k*.35;for(let r=27+(k%2)*3;r<35+(i%2)*6+(k%2)*3;r++)if(r%4)p(x+4+Math.cos(a)*r,G-24-(k>7?9:0)+Math.sin(a)*r,r<32?'#fffbe0':'#ffd95e')}
        puff(p,k-8,x+4,G,8);trail('attack',10,17,8);trail('attack',21,25,7);star(p,k-13,H+42,G-26,17,A);bits(p,k-13,H+42,G-26,26,A,{sp:4,seed:5,life:15});bits(p,k-14,H+20,G-34,12,A,{sp:2.4,up:1,seed:7,life:16});
        for(let i=0;i<4;i++)puff(p,k-24-i,x+20-i*7,G,7-i,FX_C.snow,i+2)}
      if(mv==='hurt'||mv==='stun')bits(p,k,x-8,G-26,16,A,{sp:3,up:2,seed:2});
      if(mv==='escape'){bits(p,k,x-8,G-26,16,A,{sp:3,up:2,seed:2});puff(p,k-3,x-14,G,6);puff(p,k-3,x+32,G,6,FX_C.snow,4);
        if(k>6&&k<17)for(let i=0;i<6;i++){const u=((k+i*3)%8)/8,s=i%2?1:-1,X=x+9+s*(9+u*13),Y=G-22-Math.sin(u*3)*7+u*u*20;p(X,Y,'#8fd6ff');p(X,Y+1,'#d8f3ff')}
        for(let i=0;i<20;i++){const b=17+i*1.5,u=k-b;if(u<0||u>13)continue;const q=at('escape',Math.min(k,Math.floor(b)));if(!q)continue;p(x+(q.dx||0)+(fxRand(i,2)-.5)*26*(q.size||1),G-22*(q.size||1)-(q.rise||0)+u*1.5+fxRand(i,3)*12,A[u<5?3:u<9?2:1])} // star dust sheds as it goes
        const X=x+12,Y=G-73,s=k-56;if(s>=0){const r=[8,12,10,7,5,4,3,3,4,3,2,3][Math.min(11,s>>1)];if(s<130)for(let i=-r;i<=r;i++){const c=Math.abs(i)<r*.4?'#ffffff':Math.abs(i)<r*.75?'#fff3a8':'#ffb93e';p(X+i,Y,c);p(X,Y+i,c)}
          if(s<130)for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])p(X+a,Y+b,'#fffbe0');star(p,s,X,Y,15,A,.4);bits(p,s,X,Y,14,A,{sp:2,up:.2,g:.08,seed:6,life:15})}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
