'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Rolling ladybird: the best bowler in the garden, and also the ball. It wears six small rain boots and it is very proud of its seven spots,
// which were never stuck on properly. It has never found out how to stop, and after every roll the spots are somewhere else.
{
  const C={red:['#7c1236','#c81f36','#f04a3c','#ff9a72'],ink:['#120e24','#221c3c','#3c3460','#7468a4'],boot:['#96521a','#dc9a22','#ffd046','#fff4b0'],wing:['#6fa6d8','#a9dcf2','#dcf6ff','#ffffff'],belly:['#2a1838','#46284e','#6a4068','#9a6a8c'],w:'#ffffff',cream:'#fff0d8',blush:'#ff7f9c',k:'#120e24'};
  const W=136,H=96,CX=68,GR=82,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180;
  const two=r=>r.map(q=>q+'.'+q),EYES={open:two(['.wwww.','wwwwww','kkwwww','kwwwww','kkwwww','.wwww.']),down:two(['.wwww.','wwwwww','wwwwww','wkkwww','wkwwww','.kkww.']),back:two(['.wwww.','wwwwww','wwwwkk','wwwwwk','wwwwkk','.wwww.']),up:two(['.wkkw.','wwkwww','wwkkww','wwwwww','wwwwww','.wwww.']),
    wide:two(['.wwww.','wwwwww','wwwwww','wkkwww','wwwwww','.wwww.']),aim:[['......','ww....','wwww..','kkwwww','kwwwww','.kkww.'],['......','....ww','..wwww','kkwwww','kwwwww','.kkww.']].reduce((a,b)=>a.map((q,i)=>q+'.'+b[i])),shut:two(['......','......','......','wwwwww','......','......']),happy:two(['......','.wwww.','w....w','w....w','......','......']),
    hurt:two(['w....w','.w..w.','..ww..','..ww..','.w..w.','w....w']),dizzy:two(['.wwww.','wkkkkw','kwwwkw','kwkwkw','wkwkww','.wwww.']),sad:[['......','....ww','..wwww','wwwwww','kkwwww','.kkww.'],['......','ww....','wwww..','wwwwww','kkwwww','.kkww.']].reduce((a,b)=>a.map((q,i)=>q+'.'+b[i]))};
  const MOUTH={smile:['p...p','.ppp.'],o:['.pp.','prrp','prrp','.pp.'],grin:['wwwwwww','.wwwww.','..www..'],flat:['ppppp'],wavy:['.p..p.','p.pp.p'],sad:['.ppp.','p...p']};
  // the seven spots: where each one belongs on the shell (as seen from here, -1 to 1), and three ways for them to be wrong
  const HOME=[[-.5,-.5],[-.22,.06],[.24,-.34],[.68,-.02],[-.5,.36],[.24,.36],[.3,-.92]];
  const FRONT=[[-.86,-.1],[-.55,-.02],[-.68,-.4],[-.3,.12],[-.78,.26],[-.46,.36],[-.4,-.3]];
  const BACK=[[.42,-.62],[.36,.1],[.66,-.32],[.84,.02],[.56,.3],[.24,.42],[.12,-.2]];
  const HEAP=[[-.62,.36],[-.22,.44],[.2,.46],[.58,.34],[-.02,.04],[.38,-.02],[.2,-.4]];
  // one red shell, lit from the upper left. rot turns what is on it, not the light
  function shell(S,cx,cy,rx,ry,{rot=0,spots=HOME,blur=0,ball=0,cut=99,sep=1,dark=0,eyes=1,pop=1}){
    const o=[],V=spots.map(([a,b])=>{const d=Math.hypot(a,b),k=d>.97?.97/d:1;a*=k;b*=k;return[a,b,Math.sqrt(1-a*a-b*b)]}),turns=blur?[0,-.33*blur,-.66*blur,-blur]:[0],c0=turns.map(q=>[Math.cos((rot+q)*D),Math.sin((rot+q)*D)]);
    for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const nx=(x-cx)/rx,ny=(y-cy)/ry,d=nx*nx+ny*ny;if(d>1)continue;if(y-cy>cut-nx*nx*3.4)continue;const nz=Math.sqrt(1-d),l=-.45*nx-.68*ny+.58*nz;
      let t=l>.86?3:l>.34?2:l>-.08?1:0,rim=0,hit=0,seam=0,face=0;if(dark)t=Math.max(0,t-1);
      for(const[c,s]of c0){const a=nx*c+ny*s,b=-nx*s+ny*c;if(ball){const f=-.94*a+.1*b+.32*nz;if(f>.76)face=Math.max(face,f)}
        for(const[i,v]of V.entries()){const g=a*v[0]+b*v[1]+nz*v[2]-(i===6?.955:.968)-(pop<1?(1-pop)*.04:0);if(g>0){rim=hit&&g<.0075?1:0;hit++}}const m=.12*a+.74*b+.66*nz;if(Math.abs(m)<.045)seam++}
      let q=C.red[t];const n=c0.length;if(seam*2>=n)q=t>1?C.red[1]:C.red[0];if(hit>=(n>1?2:1))q=n>1&&hit<3?C.red[0]:rim&&n<2?(l>.2?C.ink[3]:C.ink[2]):C.ink[l>.62?2:l>.1?1:0];if(face&&eyes)q=C.ink[l>.5?2:1];if(l>.965&&!dark)q='#fff0e4';o.push([x,y,q])}
    S.part(o,sep);
    // the ball has a face, squeezed shut, and it goes round with everything else
    if(ball&&eyes){const[c,s]=c0[0];for(const e of[-.3,.16]){const pts=[];for(let i=-2;i<=2;i++){const a=-.86+Math.abs(i)*.05,b=e+i*.045;const nx=a*c-b*s,ny=a*s+b*c;pts.push([cx+nx*rx,cy+ny*ry,C.w])}S.part(pts,0)}}
    return S}
  const spotAt=(S,x,y,rx,ry)=>{const o=[];for(let j=-Math.ceil(ry);j<=ry;j++)for(let i=-Math.ceil(rx);i<=rx;i++){const d=(i/rx)**2+(j/ry)**2;if(d<=1.05)o.push([x+i,y+j,j<-ry*.45?(i<rx*.2?'#a79ad0':C.ink[3]):i*.6+j<ry*.3?C.ink[2]:C.ink[1]])}S.part(o,1)};
  function feeler(S,x,y,a,len,s){let g=a,X=x,Y=y;const n=7;for(let i=0;i<n;i++){const x1=X+Math.cos(g*D)*len/n,y1=Y+Math.sin(g*D)*len/n;S.limb([X,Y],[x1,y1],2.2,2,C.ink,0);X=x1;Y=y1;g+=s}S.blob([[X,Y,2.7,2.6,C.boot]],1)}
  function draw(p){
    const{y=0,sq=0,tilt=0,head=[0,0],nod=0,eyes='open',mouth='smile',fa=[0,0],spots=HOME,open=0,flap=0,stuck=0,ball=0,rot=0,blur=0,legs='stand',ph=0,arm=null,arm2=null,fs=[],hold=0,bare=0,red=0,pop=1}=p,S=pxSheet(W,H),by=GR-y;
    if(ball){const r=20.6;const cy=by-r+.5+sq*.8,B=pxSheet(W,H);if(!blur)for(const s of[-1,1]){const a=(rot+184+s*17)*D;feeler(B,CX+Math.cos(a)*(r-2),cy+Math.sin(a)*(r-2),rot+184+s*46,9,s*12)}
      shell(B,CX,cy,r+sq,r-sq*.8,{rot,spots:HEAPS[ball]||HOME,blur,ball:1});S.lay(B,0,CX,cy,1);return S.done()}
    const B=pxSheet(W,H),rx=23+sq,ry=22-sq,cx=CX+5,cy=by-22+sq*.9,hx=CX-19+head[0],hy=by-19+head[1]+sq*.7;
    // six legs in six rain boots
    const LX=[-13,1,16],foot=i=>{const k=i%3,near=i<3,s=ph?Math.sin(ph+i*2.1+(near?0:3.1)):0,lift=ph?Math.max(0,Math.cos(ph+i*2.1+(near?0:3.1)))*3.4:0;return[cx+LX[k]*1.08-3+s*4+(near?0:4),by-(legs==='air'?-4-Math.sin(i*2+flap*3):lift)-(near?0:1.4)]};
    const leg=(T,i)=>{const k=i%3,near=i<3,[fx,fy]=foot(i),h=[cx+LX[k]*.86+(near?0:3),by-11];if(legs==='kick'){const a=(112-k*34+(near?0:12))*D,e=[h[0]+Math.cos(a)*9,h[1]+Math.sin(a)*8];T.limb(h,e,3.4,3,C.ink,1);T.blob([[e[0]-1,e[1],3.4,2.6,C.boot]],1);return}
      T.limb(h,[fx+1,fy-4],3.4,3,C.ink,1);T.blob([[fx+.6,fy-3.6,2.5,2.6,C.boot,.2],[fx-.8,fy-1.4,3.7,2.1,C.boot,1]],1)};
    for(const i of[3,4,5])if(!(i===3&&arm2))leg(B,i);
    // under the shell: a soft dark body, and it shows when the shell is open
    B.blob([[cx+1,by-14,rx-3,8.6,C.belly]],1,(a,b,t)=>Z(a-cx+50)%7<1?C.belly[Math.max(0,t-1)]:null);
    const nx=CX-13,ny=by-29+sq,up=open;
    if(up>.06){const F=pxSheet(W,H);shell(F,cx+1,cy-1,rx-1,ry-1,{spots:bare?[]:[[.1,-.3],[.6,-.1],[-.4,-.1]],cut:12,dark:1});B.lay(F,-74*up,nx,ny,1);
      // the thin wings: two long drops of glass that beat
      for(const s of[1,0]){const a=(-14-up*(s?12:-10)+flap*(s?20:24))*D,L=46*Math.min(1,up*1.4),o=[];for(let j=-14;j<=14;j+=.6)for(let i=0;i<=L;i+=.6){const u=i/L,w=9.4*Math.sin(Math.min(1,u*1.05)**.8*3.05);if(Math.abs(j)>w)continue;const e=Math.abs(j)>w-1.3||u>.96,v=Math.abs(j-(u-.2)*3)<.6||Math.abs(j+u*5)<.6;o.push([nx+6+Math.cos(a)*i-Math.sin(a)*j,ny+4+Math.sin(a)*i+Math.cos(a)*j,e?C.wing[0]:v?C.wing[1]:j<0?C.wing[3]:C.wing[2]])}B.part(o,1)}}
    const N=pxSheet(W,H);shell(N,cx,cy,rx,ry,{spots:bare?[]:spots,cut:12.6-sq*.5,pop});
    if(up>.06)B.lay(N,-46*up,nx,ny,1);else{if(stuck){const o=[];for(let i=0;i<17;i++)for(let j=-3;j<=3;j++){const w=3.4*Math.sin(Math.min(1,i/16)*2.9+.2);if(Math.abs(j)<=w)o.push([cx+rx-6+i,by-13+j+i*.32+stuck*Math.sin(i*.5),Math.abs(j)>w-1?C.wing[0]:j<0?C.wing[3]:C.wing[2]])}B.part(o,1)}B.lay(N,0,CX,cy,1)}
    for(const i of[2,1,0])if(!(i===0&&arm))leg(B,i);
    // the head: black, with two white patches, and eyes that say everything
    const Q=pxSheet(W,H);feeler(Q,hx+3,hy-8,-74+fa[1],13,5);feeler(Q,hx-4,hy-8,-112+fa[0],14,-6);
    Q.blob([[hx+8,hy+1,8,11,C.ink]],0,(a,b,t)=>Math.hypot((a-hx-9.5)/3.6,(b-hy+4.5)/3.2)<1?(t>1?C.w:'#d8d0ea'):null);
    Q.blob([[hx,hy,12.4,11.2,red?[C.ink[0],'#4a1836','#7a2448','#b04a6a']:C.ink,1]],1);
    const e=EYES[eyes],k={w:C.w,k:C.k,p:C.blush,r:'#8a2448'};Q.map(e,k,Z(hx-10),Z(hy-5));Q.part([[hx-11,hy+3,C.blush],[hx-10,hy+3,C.blush],[hx-10,hy+4,C.blush],[hx+3,hy+3,C.blush],[hx+4,hy+3,C.blush],[hx+3,hy+4,C.blush]]);const m=MOUTH[mouth];Q.map(m,k,Z(hx-3.5-m[0].length/2),Z(hy+(m.length>2?3:4)));
    if(nod)B.lay(Q,nod,hx+7,hy+3,1);else B.lay(Q,0,hx,hy,1);
    for(const[a,s]of[[arm2,4],[arm,0]])if(a){const h=[cx-14+s,by-12],g=[CX+a[0],by+a[1]];B.limb(h,[(h[0]+g[0])/2-1,(h[1]+g[1])/2+2],3.4,3.2,C.ink,1).limb([(h[0]+g[0])/2-1,(h[1]+g[1])/2+2],g,3.2,3,C.ink,0);B.blob([[g[0],g[1],3.2,2.9,C.boot]],1)}
    // an armful of spots, one on top of the other
    if(hold)for(let i=hold-1;i>=0;i--)spotAt(B,CX-37+Math.sin(i*1.7+flap)*1.4-i*.3,by-10-i*4,5.4,2.5);
    if(tilt)S.lay(B,tilt,CX,by-6,1);else S.lay(B,0,CX,by,1);
    for(const f of fs)spotAt(S,CX+f[0],GR+f[1],f[2],f[3]);
    return S.done();
  }
  const HEAPS={1:HOME,2:FRONT,3:BACK};
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,flip:0,size:1,y:0,sq:0,tilt:0,head:[0,0],nod:0,eyes:'open',mouth:'smile',fa:[0,0],spots:HOME,open:0,flap:0,stuck:0,ball:0,rot:0,blur:0,legs:'stand',ph:0,arm:null,arm2:null,fs:[],hold:0,bare:0,red:0,pop:1},SNAP='flip size ball blur ph bare red hold stuck rot fs flap'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const FLY=k=>({open:1,flap:k%2?1:-1,legs:'air',fa:[14+(k%2)*6,20-(k%2)*6]}),HOPS=[[-.6,-.7],[-.2,-.36],[.3,-.6],[.7,-.36],[-.7,-.12],[.3,0],[.2,-.96]];
  const GONE=HOME.filter((s,i)=>i!==5);
  const jig=(A,k,n=.05)=>A.map(([a,b],i)=>[a+((k+i)%2?n:-n),b]);
  const lerpS=(A,B,u)=>A.map((a,i)=>[a[0]+(B[i][0]-a[0])*u,a[1]+(B[i][1]-a[1])*u]);
  // the roll out, and the long way back: it goes past its own place, and has to come back again
  const OUT=[4,-14,-36,-58,-76],BACKX=u=>-76+76*(u<.7?1.26*(1-(1-u/.7)**1.6):1.26-.26*(1-Math.cos((u-.7)/.3*Math.PI))/2);
  const FALLS=[[-20,0],[27,1],[-31,3],[36,3],[-9,4],[14,5],[24,6]];
  const M=MONSTERS.ladybird={draw,w:W,h:H,x:CX,g:GR,land:16,gone:66,moves:{
    // flies in, which is not what it is good at: down a corkscrew, and onto its chin. The spots arrive a moment later
    arrive:track([[(k,u)=>({...FLY(k),dx:78-66*u+Math.sin(u*9)*13,rise:66*(1-u)**1.3+Math.sin(u*12)*6,tilt:Math.sin(u*9+1)*16,eyes:u<.5?'happy':'wide',mouth:u<.5?'smile':'o'}),22],[{sq:6,tilt:-7,open:.35,legs:'stand',eyes:'shut',mouth:'wavy',spots:FRONT,fa:[-34,-40],head:[-2,5]},3,1],[{sq:-2,y:4,stuck:1,eyes:'dizzy',mouth:'o',spots:FRONT,fa:[20,24]},3,1],[{sq:2,stuck:1,eyes:'dizzy',mouth:'wavy',spots:FRONT,fa:[-10,-8]},4,2],[{stuck:1.4,eyes:'back',mouth:'flat',spots:FRONT,head:[2,-1]},5,3],[k=>({sq:k%2?2:-1,tilt:k%2?4:-4,eyes:'shut',mouth:'flat',spots:lerpS(jig(FRONT,k,.1),HOME,Math.min(1,k/6)),fa:[k%2?18:-18,k%2?14:-14],stuck:k<3?1:0}),8],[{eyes:'happy',mouth:'grin',sq:-1,fa:[-8,8]},5,3],[{},3,3]]),
    // one spot is loose. It slides, slowly, all the way down, and falls off. It is found, licked, and slapped back on
    idle:track([[k=>({fa:[Math.sin(k*.5)*5,Math.sin(k*.5+1)*5],sq:k%8<4?0:.8}),10],[k=>({eyes:k<3?'shut':'open',sq:.5}),6],[(k,u)=>({spots:HOME.map((s,i)=>i===5?[.2-.16*u,.36+.4*u*u]:s),sq:k%8<4?0:.8,eyes:k<8?'open':'back',mouth:k<8?'smile':'flat',fa:[Math.sin(k*.5)*4,k<8?3:16]}),14],[k=>({spots:GONE,fs:[[4,-10+k*4.6,5,2.6]],eyes:'back',mouth:'o',fa:[22,24]}),2],[{spots:GONE,fs:[[3,0,6,2.2]],eyes:'wide',mouth:'o',sq:-1,y:0,fa:[26,30]},4,2],[{spots:GONE,fs:[[3,0,6,2.2]],eyes:'down',mouth:'flat',head:[3,5],nod:-10,arm:[-6,-3],fa:[-6,6],sq:1},6,4],[{spots:GONE,fs:[[-29,-15,4,5]],eyes:'down',mouth:'o',head:[2,0],arm:[-24,-13],fa:[6,8]},4,1],[{spots:GONE,fs:[[-27,-11,4,5]],eyes:'happy',mouth:'smile',arm:[-23,-10],head:[0,2],fa:[-8,-4]},4,2],[{spots:HOME,eyes:'shut',mouth:'grin',arm:[9,-15],sq:1,tilt:1,head:[2,0],fa:[24,28]},3,3],[{eyes:'happy',mouth:'grin',sq:-1,fa:[-14,-10]},8,3],[{},5,4]]),
    // stands up tall, slams itself shut, is drawn back like the ball in a bowler's hand; then nothing can stop it, not even itself
    attack:track([[{sq:-3,y:3,tilt:14,eyes:'aim',mouth:'grin',legs:'stand',fa:[16,22],head:[-1,-4]},4,2],[{ball:1,rot:-20,sq:3},1],[k=>({ball:1,rot:20+k*40,dx:[4,11,17,21,22,20][k],sq:k>3?2.4:0}),6],[k=>({ball:1,rot:-k*78-60,blur:46,dx:OUT[k],y:[0,1,0,1,3][k]}),5],[{ball:1,rot:-30,dx:-76,y:8,sq:-4},2],[(k,u)=>({ball:3,rot:-30+u*400,dx:BACKX(u),y:Math.max(0,Math.sin(Math.min(1,u*1.9)*Math.PI))*15,blur:u<.55?26:0}),14],[{spots:HEAP,eyes:'dizzy',mouth:'wavy',sq:4,tilt:7,fa:[-30,34],head:[1,3]},3,1],[k=>({spots:HEAP,eyes:'dizzy',mouth:'wavy',tilt:k%6<3?-6:5,head:[k%6<3?-3:2,1],fa:[k%6<3?20:-20,k%6<3?20:-20],sq:1}),7],[k=>({spots:lerpS(jig(HEAP,k,.09),HOME,k/4),sq:k%2?2:-1,tilt:k%2?3:-3,eyes:'shut',mouth:'flat',fa:[k%2?16:-16,k%2?12:-12]}),5],[{eyes:'happy',mouth:'grin'},3,2]]),
    // the shell flies open and all seven spots jump off it, and come down where they like
    hurt:[[{...B0,dx:7,tilt:13,y:5,open:.95,flap:1,legs:'kick',eyes:'hurt',mouth:'o',bare:1,fs:[[-22,-58,5,2.2],[-6,-68,3,5],[9,-73,5,3.4],[25,-70,5,2],[40,-60,2.6,5],[47,-43,5,3],[-36,-46,5,3.6]],fa:[44,52]},2],[{...B0,dx:10,tilt:7,open:.5,flap:-1,eyes:'hurt',mouth:'wavy',bare:1,fs:[[-15,-52,3,5],[-2,-59,5,2.4],[11,-63,2.8,5],[24,-61,5,3.6],[35,-52,5,2.2],[40,-37,3,5],[-30,-42,5,2.2]],fa:[24,34],sq:1},4],[{...B0,dx:5,sq:4,eyes:'shut',mouth:'wavy',spots:BACK,fa:[-26,-30],head:[-1,3]},3],[{...B0,dx:1,eyes:'dizzy',mouth:'flat',spots:lerpS(BACK,HOME,.5),sq:-1},2]],
    // no spots at all. A plain red ladybird! It has never been so ashamed. It picks them up as fast as it can and flies home with its arms full
    escape:track([[{dx:7,tilt:13,y:5,open:.95,flap:1,legs:'kick',eyes:'hurt',mouth:'o',bare:1,fa:[44,52]},3],[{dx:10,tilt:5,open:.4,eyes:'hurt',mouth:'wavy',bare:1,fa:[20,30]},4,1],[{dx:10,bare:1,eyes:'back',mouth:'o',head:[3,-1],fa:[8,14]},5,2],[{dx:10,bare:1,red:1,eyes:'wide',mouth:'o',sq:-3,y:4,fa:[30,36]},2,1],[{dx:10,bare:1,red:1,eyes:'sad',mouth:'sad',sq:4,head:[2,4],arm:[-31,-12],arm2:[-15,-10],fa:[-34,-36]},6,2],
      ...[[2,-6],[4,22],[6,8]].flatMap(([n,X])=>[[k=>({dx:X,bare:1,red:1,ph:1+k*1.5,eyes:'down',mouth:'flat',hold:n-2,arm:n>2?[-37,-6]:null,sq:1}),4,4],[{dx:X,bare:1,red:1,hold:n,arm:[-37,-6],arm2:[-31,-7],eyes:'down',mouth:'o',head:[-1,4],nod:-8,sq:3,fa:[14,18]},2,1]]),
      [{dx:8,bare:1,hold:6,arm:[-37,-6],arm2:[-31,-7],eyes:'shut',mouth:'flat',sq:5,open:.7,fa:[-20,-16]},4,3],[(k,u)=>({...FLY(k),dx:8+118*u**1.7,rise:4+58*u**1.3+Math.sin(k*.9)*3,tilt:-10+Math.sin(k*.9)*6,bare:1,hold:6,arm:[-37,-6],arm2:[-31,-7],eyes:k<8?'aim':'happy',mouth:k<8?'flat':'smile'}),22],[{dx:150,bare:1},2]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T;
      const dot=(X,Y,rx=5,ry=2.2)=>{for(let j=-Math.ceil(ry)-1;j<=ry+1;j++)for(let i=-Math.ceil(rx)-1;i<=rx+1;i++){const d=(i/rx)**2+(j/ry)**2;if(d<=1.05)p(X+i,Y+j,i*.6+j<-ry*.5?C.ink[3]:i*.6+j<ry*.4?C.ink[2]:C.ink[1])}};
      const buzz=(X,Y,s)=>{for(let q=0;q<5;q++){const a=-1.2+q*.5;if((q+k)%2)for(let d=0;d<3;d++)p(X+Math.cos(a)*(s+d)+8,Y+Math.sin(a)*(s+d),'#ffffff')}};
      const pose=(m,t)=>{const l=M.moves[m];let q=t;for(const[a,n]of l){if(q<n)return a;q-=n}return l[l.length-1][0]};
      if(mv==='arrive'){if(k<22){const q=pose(mv,k);buzz(x+q.dx+16,G-q.rise-40,18);for(let i=1;i<9;i++){const o=pose(mv,Math.max(0,k-i*1.5));if(k-i*1.5>0&&i%2)p(x+o.dx+20,G-o.rise-20,i<5?'#ffffff':'#ffd0c0')}}puff(p,k-22,x-22,G,10);puff(p,k-22,x+20,G,8,FX_C.snow,4);ring(p,k-22,x,G+1,14,40,FX_C.snow,.25,7);bits(p,k-22,x-10,G-4,20,FX_C.snow,{sp:3.4,up:2,seed:3});puff(p,k-28,x,G,5,FX_C.snow,6);glint(p,k-46,x-2,G-38,4,['#ff9a72','#ffd0c0','#ffffff','#ffffff'])}
      if(mv==='idle'){const t=k%70;puff(p,t-32,x+3,G,3);glint(p,t-55,x+10,G-22,4,FX_C.gold);if(t>=54&&t<57)for(let q=0;q<7;q++){const a=q/7*TAU,d=8+(t-54)*3;for(let w=0;w<2;w++)p(x+9+Math.cos(a)*(d+w),G-14+Math.sin(a)*(d+w),'#ffffff')}}
      if(mv==='attack'){puff(p,k-4,x-10,G,6);puff(p,k-4,x+12,G,6,FX_C.snow,3);
        if(k>=5&&k<11)for(let i=0;i<3;i++)puff(p,(k+i*2)%5,x+[4,11,17,21,22,20][k-5]-20-i*3,G,4+k*.3,FX_C.snow,k+i);
        // two clean grooves, like a bowling lane, and the snow it throws up behind it
        if(k>=11&&k<44){const e=x+OUT[Math.min(4,k-11)];for(let X=x+20;X>e-6;X--)if(k<30||T.fxRand(X,3)>(k-30)/13){p(X,G+1,'#a9b8e0');p(X,G+2,'#ffffff');if((X&3)<3)p(X,G+6,'#b4c2e6');p(X,G+7,'#ffffff')}}
        if(k>=11&&k<17){const X=x+OUT[Math.min(4,k-11)];for(let i=0;i<4;i++)puff(p,i+1,X+20+i*11,G,8-i*1.3,FX_C.snow,k+i);for(let i=0;i<6;i++)for(let q=0;q<16;q++)p(X+24+q+i*3,G-6-i*6,q<6?'#ffffff':q<11?'#ffc8b4':'#f08a72')}
        star(p,k-16,hx+46,G-20,17,['#c81f36','#f04a3c','#ffd046','#ffffff']);ring(p,k-16,hx+42,G-20,8,36,['#c81f36','#f04a3c','#ffd046','#ffffff'],.95,6);bits(p,k-16,hx+42,G-14,28,FX_C.snow,{sp:4.4,up:2.6,seed:5});puff(p,k-16,hx+36,G,11);
        // the student goes over like the last pin: four white pins of snow jump up and fall
        for(let i=0;i<4;i++){const t=k-16;if(t<0||t>15)continue;const X=hx+30+i*8-(3-i)*t*.9,Y=G-10-t*(4.2+i%2*1.2)+t*t*.36,a=t*(.5+i*.13)+i;if(Y>G)continue;const L=[1.6,2.3,2.7,2.3,1.5,1.2,1.7,1.5];for(let q=0;q<8;q++)for(let w=-L[q];w<=L[q];w++)p(X+Math.cos(a)*w-Math.sin(a)*(4-q)*1.2,Y+Math.sin(a)*w+Math.cos(a)*(4-q)*1.2,q===5?'#f04a3c':w<L[q]*.3?'#ffffff':'#b8c8ea')}
        puff(p,k-27,x+18,G,7);puff(p,k-32,x,G,8);if(k>=33&&k<42)for(let i=0;i<4;i++){const a=k*.55+i*TAU/4;dot(x-17+Math.cos(a)*15,G-43+Math.sin(a)*4,2,1.6)}}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-8,G-26,14,['#c81f36','#f04a3c','#ffd046','#ffffff'],{sp:3.2,seed:2});const n=mv==='stun'?18:4;for(let i=0;i<7;i++)puff(p,k-3-n,x-10+i*5,G-34,2,FX_C.snow,i);if(mv==='stun'&&k>3&&k<20)for(let i=0;i<3;i++){const a=k*.5+i*TAU/3;star(p,k%2,x-14+Math.cos(a)*14,G-46+Math.sin(a)*4,3,FX_C.gold)}}
      if(mv==='escape'){bits(p,k,x-8,G-26,16,['#c81f36','#f04a3c','#ffd046','#ffffff'],{sp:3.4,seed:2});
        // where each spot falls, and when it is picked up again: two, two and two
        const TAKE=[24,30,24,30,36,36,999];
        for(let i=0;i<7;i++){const[a,b]=FALLS[i],X1=x+7+a,Y1=G+1+b;if(k>=TAKE[i])continue;const u=Math.min(1,k/(8+i%3));if(u<1){const s=[-22,40,-36,47,-6,9,25][i],e=[-56,-58,-44,-42,-66,-71,-68][i];dot(x+7+s+(a-s)*u,G+e-Math.sin(u*2.4)*12+(Y1-G-e)*u*u,4.6,2.2+Math.abs(Math.sin(k*.9+i))*2.6)}
          else if(i<6||k<48)dot(X1,Y1,5.6,2.2);else{const t=k-48,h=t<10?Math.abs(Math.sin(t/5*Math.PI))*(t<5?5:9):Math.abs(Math.sin((t-10)/4*Math.PI))*8;const X=X1+(t<10?0:(t-10)*4.4);dot(X,Y1-5-h,t<4?5.4:4,t<4?3+t*.5:4.8)}if(k>8&&k<18)puff(p,k-9-i%3,X1,G,3,FX_C.snow,i)}
        puff(p,k-42,x+8,G,9);puff(p,k-42,x-14,G,7,FX_C.snow,3);if(k>=42){const q=pose(mv,k);buzz(x+q.dx+16,G-q.rise-38,18)}
        if(k>=58&&k<74&&(k-58)%4<3)puff(p,(k-58)%4,x+31+(k-58)*4.4-8,G,3,FX_C.snow,k)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
