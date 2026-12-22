'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Lost indoor shoe: one white school slipper with a blue toe and the name Yuki on the side, left behind on its own. It behaves
// like a puppy that has lost its owner: it sniffs about, its heel loop wags, and its tongue really is a tongue. All it wants is
// the other shoe.
{
  const C={cloth:['#8794c0','#c3d0ea','#eef4ff','#ffffff'],toe:['#173a86','#2b68d0','#62a2f6','#c6e2ff'],sole:['#8a7450','#cdb588','#f0deb4','#fff6dc'],in:['#1c2850','#33457c'],band:['#1d4496','#3f7fe0','#8fbffa','#d8ebff'],
    tongue:['#a02850','#e04a74','#ff86a2','#ffc0ce'],ink:'#23305c',loop:['#1d4496','#3f7fe0','#8fbffa','#ffffff']};
  const EYES={open:['.kkk...kkk.','kwwkk.kwwkk','kwwkk.kwwkk','kkkkk.kkkkk','kkkwk.kkkwk','.kkk...kkk.'],left:['.kkk...kkk.','wwkkk.wwkkk','wwkkk.wwkkk','kkkkk.kkkkk','kkkkk.kkkkk','.kkk...kkk.'],right:['.kkk...kkk.','kkkww.kkkww','kkkww.kkkww','kkkkk.kkkkk','kwkkk.kwkkk','.kkk...kkk.'],up:['.wwk...wwk.','kwwkk.kwwkk','kkkkk.kkkkk','kkkkk.kkkkk','kkkkk.kkkkk','.kkk...kkk.'],
    shut:['...........','...........','...........','k...k.k...k','.kkk...kkk.','...........'],happy:['...........','...........','.kkk...kkk.','k...k.k...k','...........','...........'],hurt:['...........','k..k...k..k','.kk.....kk.','.kk.....kk.','k..k...k..k','...........'],
    angry:['kk.......kk','kkkk...kkkk','kwkkk.kkkwk','kwwkk.kkwwk','kkkkk.kkkkk','.kkk...kkk.'],sad:['...kk.kk...','.kk.....kk.','kkkkk.kkkkk','kwwkk.kwwkk','kwkkk.kwkkk','kkkwk.kkkwk','.www...www.'],wide:['.kkk...kkk.','kwwwk.kwwwk','kwkwk.kwkwk','kwkwk.kwkwk','kwwwk.kwwwk','.kkk...kkk.']};
  const lerpTop=[[-30,4],[-29,10],[-27,15],[-23,19],[-17,21],[-9,24],[-3,28],[1,31],[6,31],[12,29],[19,29],[25,33],[28,34],[29,29],[30,16],[30,4]];
  const topAt=x=>{for(let i=1;i<lerpTop.length;i++){const[a,b]=lerpTop[i-1],[c,d]=lerpTop[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a))}return 4};
  // one shoe on its own little sheet, toe to the left, the middle of its sole at (46,62)
  // points evenly along a few straight pieces, with the corners taken off
  const curve=(q,step)=>{for(let t=0;t<2;t++)q=q.flatMap((a,i)=>i<q.length-1?[...(i?[]:[a]),[a[0]*.7+q[i+1][0]*.3,a[1]*.7+q[i+1][1]*.3],[a[0]*.3+q[i+1][0]*.7,a[1]*.3+q[i+1][1]*.7]]:[a]);const o=[];q.forEach((a,i)=>{const b=q[i+1];if(!b)return o.push(a);const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let k=0;k<n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])});return o};
  const TW=92,TH=76,TX=46,TY=62;
  function shoe(o={}){
    const{jaw=0,eyes='open',tongue=.5,flop=0,wag=0,droop=0,brow=0,clean=0,sq=0,mirror=0}=o,T=pxSheet(TW,TH),X=TX,G=TY,k={k:C.ink,w:'#ffffff'},lift=x=>x<-1?(-1-x)/28*jaw:0,H=x=>topAt(x)*(1-sq/40),sx=1+sq/70;
    // the heel loop: a ribbon tail that wags
    const a=(-62+wag-droop*70)*Math.PI/180,bx=X+27,by=G-H(27)+1,L=13,tip=[bx+Math.cos(a)*L,by+Math.sin(a)*L],n=[-Math.sin(a),Math.cos(a)];
    T.limb([bx-n[0]*2,by-n[1]*2],[tip[0]-n[0]*3,tip[1]-n[1]*3],3,3,C.loop,1).limb([bx+n[0]*2,by+n[1]*2],[tip[0]+n[0]*3,tip[1]+n[1]*3],3,3,C.loop,0).limb([tip[0]-n[0]*3,tip[1]-n[1]*3],[tip[0]+n[0]*3,tip[1]+n[1]*3],3.2,3.2,C.loop,0);
    // the sole: cream tread and a blue edge; at the toe it has come unstuck, and that is the mouth
    const N=Math.ceil(30*sx),s=[];for(let I=-N;I<=N;I++){const i=Math.max(-30,Math.min(30,I/sx));const e=i<-26?(-26-i)*.7:i>27?(i-27)*.8:0;for(let j=0;j<6;j++){if(j<e||j>6-e*.5)continue;s.push([X+I,G-j,j===0?((I+60)%5<2?null:C.sole[0]):j<3?C.sole[i<-10?2:1]:j===3?C.sole[3]:C.band[i<-14?2:1]])}}
    if(jaw>1)pxPoly(T,[[X-27,G-4],[X-1,G-4],[X,G-9],[X-27,G-8-lift(-27)]],(q,w)=>w>G-8?'#5a1a3c':'#3a1030',0);
    T.part(s,1);
    if(tongue>0){const l=tongue*17,pts=[[X-12,G-7-lift(-12)*.4],[X-23,G-7.5-lift(-23)*.35],[X-29-l*.35,G-6+l*.12+flop*.4],[X-30-l*.55,G-3+l*.42+flop]];const b=[],sm=curve(pts.slice(0,l>4?4:3),1.2);sm.forEach(([q,r],i)=>{const u=i/sm.length;b.push([q,Math.min(r,G+4),3+Math.sin(u*2.4)*1.4,2.5+Math.sin(u*2.4)*1,C.tongue,u*2])});T.blob(b,1);sm.forEach(([q,r],i)=>{if(i>4&&i<sm.length-3)T.part([[q,Math.min(r,G+4),C.tongue[1]]])})}
    // the opening for the foot: dark inside, the far rim behind it
    T.blob([[X+14,G-H(14)-1,12.5,4.4,C.cloth]],1).blob([[X+14,G-H(14)-.6,10.6,3,[C.in[0],C.in[0],C.in[1],C.in[1]]]],0);
    // the upper: blue rubber toe, white canvas, a striped elastic over the instep
    const u=[];for(let I=-N;I<=N;I++){const i=Math.max(-30,Math.min(30,Math.round(I/sx)));const h=H(i),l=lift(i),y0=G-h-l,y1=G-5-l*(jaw>1?1:0);for(let y=Math.round(y0);y<=y1;y++){const v=(y-y0)/Math.max(1,y1-y0),toeEdge=-19+Math.sin(v*2.6)*4.5,t=v<.13?3:v<.5+(i<-4?.1:0)?2:v<.86?1:0;
        const strap=i>1+v*5&&i<7+v*5;let c;if(i<toeEdge)c=C.toe[i<-22&&v>.2&&v<.42&&i>-27?3:t===3?2:i<-24&&v<.7?2:t===2?2:t];else if(i<toeEdge+1)c=C.toe[0];else if(strap)c=C.band[(y+i)%3===0?1:t===3?3:2];
        else{c=C.cloth[i>25?Math.max(0,t-1):t];if((i*3+y*5+400)%17===0&&t>0&&t<3)c=C.cloth[t-1];if(!clean&&((i===16&&v>.7)||(i===17&&v>.74)||(i===-9&&v>.8)))c='#a5a4b4';if(Math.abs(y-(G-9-l))<.6&&(i+60)%3&&i>9)c='#b4c4e6'}
        u.push([X+I,y,c])}}
    T.part(u,1);
    // the near rim of the opening, piped in blue
    for(let I=Math.round(4*sx);I<=26*sx;I++)T.part([[X+I,G-H(I/sx)-.4,C.band[I<14?3:2]],[X+I,G-H(I/sx)+.8,C.band[1]]]);
    // the name patch: Pochi, a dog's name, in somebody's best felt-tip
    const px=Math.round(X+13),py=Math.round(G-21*(1-sq/40));T.map(['ppppppppppppp','p..k.k..kkk.p','pkkkkk...k..p','p..k...kkkkkp','pk.k.k...k..p','p..k....k...p','ppppppppppppp'].map(r=>(mirror?[...r].reverse().join(''):r).replace(/\./g,'q')),{p:'#a9bce0',q:'#fffdf2',k:'#2a2a4a'},px,py);
    // the face, on the canvas just behind the toe, and it goes up with the jaw
    const E=EYES[eyes]||EYES.open,ex=Math.round(X-14*sx),ey=Math.round(G-H(-9)-lift(-9)+1);T.map(E,k,ex,ey-(eyes==='sad'?1:0));
    T.blob([[X-27.5*sx,G-H(-26)-lift(-27)+3.5,3,2.5,['#141c3c','#1e2a54','#3a4a80','#9ab0e0']]],1); // a scuff on the toe that makes a very good nose
    T.part([[ex-1,ey+6,'#ffb0bf'],[ex,ey+6,'#ffb0bf'],[ex+10,ey+6,'#ffb0bf'],[ex+11,ey+6,'#ffb0bf']]);
    if(eyes==='sad')T.part([[ex+9,ey+5,'#7fc8ff'],[ex+9,ey+6,'#c4ecff'],[ex+3,ey+5,'#7fc8ff'],[ex+3,ey+6,'#c4ecff']]);
    if(jaw>1)for(let i=-27;i<-3;i++)T.part([[X+i*sx,G-5-lift(i),C.toe[0]]]);
    return T;
  }
  const W=220,H=114,CX=64,CG=106;
  // turn a shoe about its toe, heel or middle and stand whatever is lowest on the ground, `up` pixels over it
  const SOFT=new Set([...C.tongue,...C.loop.slice(1)]); // the tongue and the loop do not hold it up
  const PIV={toe:[-28,0],heel:[28,0],mid:[0,-15]};
  const put=(S,T,a,piv,X,up,face=1,sep=1)=>{const r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r),[px,py]=PIV[piv]||PIV.mid,o=[];let low=-99;
    for(let j=-66;j<=66;j++)for(let i=-66;i<=66;i++){const u=Math.round(TX+px+i*c+j*s),v=Math.round(TY+py-i*s+j*c),k=T.g[v]&&T.g[v][u];if(k){o.push([i+px,j+py,k]);if(j+py>low&&!SOFT.has(k))low=j+py}}
    S.part(o.filter(q=>q[1]-low<5||up>0).map(([i,j,k])=>[X+i*face,CG-1-up+j-low,k]),sep)};
  const BASE={dx:0,rise:0,a:0,piv:'mid',up:0,x:0,face:1,jaw:3,eyes:'open',tongue:.45,flop:0,wag:0,droop:0,sq:0,mate:0,mx:90,mup:0,ma:0,mpiv:'mid',meyes:'open',mface:1,mwag:0,mtongue:.4,mjaw:3,front:0,trail:0,press:0};
  function draw(q){
    const p={...BASE,...q},S=pxSheet(W,H),me=()=>put(S,shoe({...p,mirror:p.face<0}),p.a,p.piv,CX+p.x,p.up,p.face);
    const mate=()=>put(S,shoe({clean:1,mirror:p.mface<0,eyes:p.meyes,wag:p.mwag,tongue:p.mtongue,jaw:p.mjaw}),p.ma,p.mpiv,CX+p.mx,p.mup+(p.front?0:4),p.mface);
    if(p.mate&&!p.front)mate();me();if(p.mate&&p.front)mate();return S.done();
  }

  // one shoe can only hop: the heel comes up, over it goes, down on the heel, and flat
  const hop=(from,to,n,high,o={},face=1)=>Array.from({length:n},(_,i)=>{const u=(i+1)/n,v=Math.max(0,Math.min(1,(u-.2)/.65)),d=(to-from)*face>0?-1:1;return[{...BASE,face,dx:from+(to-from)*v,rise:Math.sin(v*Math.PI)*high,a:u<=.2?-16*d:v<1?(-24+46*v)*d:0,piv:v<.5===(d>0)?'toe':'heel',sq:v>=1?5:0,wag:Math.sin(i*2)*22,flop:Math.cos(v*3.1)*5,...o},1]});
  // knocked head over heel, off its sole and into the air
  const spin=(from,to,n,high,a0,a1,o={})=>Array.from({length:n},(_,i)=>{const u=(i+1)/n;return[{...BASE,dx:from+(to-from)*u,rise:Math.sin(u*Math.PI)*high,a:a0+(a1-a0)*u,eyes:'hurt',tongue:.9,jaw:9,flop:-4,...o},1]});
  // both shoes at once, each at its own place on the ground (A is the lost one)
  const two=(A,B,o)=>{const dx=Math.min(A,B);return{...BASE,mate:1,dx,x:A-dx,mx:B-dx,face:-1,...o}};
  const strides=(()=>{const o=[];let A=-54,B=8;[['A',14],['B',42],['A',64],['B',88],['A',112],['B',136]].forEach(([w,to])=>{const from=w==='A'?A:B;for(let i=1;i<=4;i++){const u=i/4,at=from+(to-from)*u,h=Math.sin(u*Math.PI)*11,t=(u<.5?22:-14)*(u<1?1:0),X={eyes:'happy',meyes:'happy',mface:-1,tongue:.6,mtongue:.6,wag:wob(o.length,24),mwag:-wob(o.length,24)};
    o.push([w==='A'?two(at,B,{...X,up:h,a:-t,piv:'mid'}):two(A,at,{...X,mup:h,ma:-t}),1])}w==='A'?A=to:B=to});return o})();
  const upside=n=>Array.from({length:n},(_,i)=>[{...BASE,dx:11,a:180+wob(i,i<5?5-i:0),eyes:i<n-2?'hurt':'open',tongue:.35,jaw:5,wag:52+wob(i>>1,8)},1]);
  const over=n=>[...spin(0,11,3,15,0,165),...upside(n),...spin(11,2,4,12,195,352,{eyes:'wide'}),[{...BASE,sq:6,eyes:'shut',jaw:1},1]];
  // a line of single footprints: there really is only one of it
  const print=(p,X,G,c='#8fa8d6')=>{for(let i=-13;i<=13;i++)for(let j=-1;j<=1;j++)if((i/13.5)**2+(j/1.7)**2<1&&(i+40)%4!==0&&Math.abs(i-5)>1)p(X+i,G+1+j,c)};
  const M=MONSTERS.slipper={draw,w:W,h:H,x:CX,g:CG,land:24,gone:68,moves:{
    // hops in on its own, nose down between hops, following a trail that is not there
    arrive:[...hop(104,70,7,13),...tween({...BASE,dx:70},[[k=>({dx:70-k*.6,eyes:'left',jaw:1+k%2*2,tongue:0,sq:4,wag:wob(k,18)}),5,1]]),...hop(67,34,7,13),...tween({...BASE,dx:34},[[k=>({dx:34-k*.6,eyes:'right',jaw:1+k%2*2,tongue:0,sq:4,wag:wob(k,18)}),5,1]]),...hop(31,0,7,15),...tween({...BASE,sq:5},[[{sq:7,eyes:'shut'},2],[{sq:-2,jaw:9,tongue:.8,eyes:'open'},4,2],[{},3,2]])],
    // pants and wags; stands on its toe and goes tap, tap; looks round to see if anyone came; nobody did
    idle:tween(BASE,[[k=>({jaw:3+k%4*.8,flop:k%4*.8,wag:Math.sin(k*1.3)*20}),11,2],[{sq:4,eyes:'shut',jaw:1,tongue:.2,piv:'toe'},3,3],[(k,u)=>({a:-24*u,sq:4-4*u,piv:'toe',eyes:'left',jaw:1,tongue:0}),8],[{a:-24,rise:4,piv:'toe',eyes:'left',jaw:1,tongue:0},2,2],[{a:-24,piv:'toe',eyes:'shut',jaw:1,tongue:0},3,1],[{a:-24,rise:4,piv:'toe',eyes:'left',jaw:1,tongue:0},2,2],[{a:-24,piv:'toe',eyes:'shut',jaw:1,tongue:0},4,1],
      [(k,u)=>({a:-24*(1-u),piv:'toe',jaw:1,tongue:0}),8],[{eyes:'right',jaw:4,tongue:.2,wag:-16,sq:-3},9,4],[{eyes:'sad',droop:.9,jaw:1,tongue:0,sq:3},13,7],[k=>({eyes:'open',jaw:4,wag:Math.sin(k*1.6)*16}),7,5]]),
    // a play-bow, tail going; then up it goes, hangs over the student while the shadow spreads, and STAMPS. It bounces off home
    attack:[...tween(BASE,[[k=>({a:-15+wob(k,1.5),piv:'toe',eyes:'open',jaw:7,tongue:1,wag:wob(k,30),droop:-.2}),9,3],[{sq:10,eyes:'angry',jaw:1,tongue:0,wag:20},2,1]]),
      ...Array.from({length:6},(_,i)=>{const u=(i+1)/6;return[{...BASE,dx:-106*u,rise:53*Math.sin(u*Math.PI/2),a:32*(1-u),eyes:'angry',jaw:8,tongue:.8,flop:4,sq:-5*(1-u),press:u*.5},1]}),...tween({...BASE,dx:-106,rise:53},[[k=>({dx:-106,rise:53+(k<2?1:0),eyes:k<3?'wide':'angry',jaw:2,tongue:.1,a:wob(k,1.5),press:.6+k*.1,wag:20}),5,1]]),
      [{...BASE,dx:-106,rise:43,eyes:'angry',jaw:0,tongue:0,sq:-7,press:1.1},1],[{...BASE,dx:-105,rise:31,eyes:'angry',jaw:0,tongue:0,sq:12,press:1.1},3],[{...BASE,dx:-103,rise:31,eyes:'happy',jaw:3,sq:5,press:1},1],
      ...spin(-102,-46,6,0,30,360,{eyes:'happy',tongue:.6}).map(([q],i)=>[{...q,rise:[41,46,44,35,20,0][i]},1]),[{...BASE,dx:-46,sq:9,eyes:'shut',jaw:1},1],...hop(-46,0,6,17,{eyes:'happy',a:0},1),...tween({...BASE,sq:5},[[{sq:5,eyes:'happy'},1],[{jaw:6,eyes:'happy',tongue:.7},2],[{},2,2]])],
    // school-yard weather telling: kick your shoe in the air, and if it comes down the wrong way up, it will rain
    hurt:over(4),stun:over(18),
    // it gives up looking and howls at the moon. And somebody answers
    escape:[...spin(0,12,6,16,0,360),...tween({...BASE,dx:12},[[{dx:12,eyes:'sad',droop:1,jaw:1,tongue:0,sq:5},3,1]]),...hop(12,-18,5,6,{eyes:'sad',droop:1,tongue:0,wag:0}),...hop(-18,-54,5,6,{eyes:'sad',droop:1,tongue:0,wag:0}),
      ...tween({...BASE,dx:-54,face:-1},[[{dx:-54,face:-1,eyes:'sad',droop:1,sq:5,jaw:1,tongue:0,piv:'heel'},2],[k=>({dx:-54,face:-1,a:29+wob(k,1),piv:'heel',eyes:'shut',jaw:14+k%2*2,tongue:.25,droop:.5}),8,2]]),
      ...Array.from({length:13},(_,i)=>{const t=i+1,n=Math.min(2,Math.floor(i/4.34)),u=Math.min(1,(t-n*4.34)/4),B=[98,68,38,8],b=B[n]+(B[n+1]-B[n])*u;return[two(-54,b,{eyes:'wide',jaw:i<5?6:4,tongue:i<5?0:.5,wag:i<3?0:wob(i,26),sq:i%4<2&&i>4?4:0,up:i<3?5-i*2:0,mup:Math.sin(u*Math.PI)*11,ma:u<1?-22+44*u:0,meyes:'open',mwag:wob(i,24),mtongue:.7}),1]}),
      [two(-52,6,{eyes:'happy',meyes:'happy',a:5,ma:-5,wag:26,mwag:-26,tongue:.3,mtongue:.3}),2],[two(-55,9,{eyes:'happy',meyes:'happy',a:-6,ma:6,wag:-20,mwag:26}),2],[two(-52,6,{eyes:'happy',meyes:'happy',a:4,ma:-4,wag:26,mwag:-20}),2],[two(-54,8,{eyes:'happy',meyes:'shut',mface:-1,sq:4,mjaw:1}),2],...strides,[two(160,170,{mface:-1}),1]]},
    under(p,q,mx,G){const sh=(X,h,c)=>{const w=Math.max(9,28-h*.42);for(let i=-w;i<=w;i++)for(let j=-1.6;j<=1.6;j+=.8)if((i/w)**2+(j/1.7)**2<1)p(X+i,G+1+j,c)};
      if(q.press>0){const w=10+q.press*22;for(let i=-w;i<=w;i++)for(let j=-3;j<=3;j++)if((i/w)**2+(j/(1.5+q.press*2))**2<1)p(mx+i,G+1+j,q.press>.9?'#54689c':'#7c92c4');return}
      sh(mx+q.x,q.rise+q.up,'#9db4dc');if(q.mate)sh(mx+q.mx,q.mup,'#a9bfe4')},
    fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T;
      const note=(s,X,Y,c)=>{if(s<0||s>13)return;const a=X+s*1.1,b=Y-s*1.2+Math.sin(s*.8)*1.5;for(const[i,j]of[[0,0],[1,0],[0,1],[1,1],[2,0],[2,-1],[2,-2],[2,-3],[2,-4],[3,-3],[4,-2]])p(a+i,b+j,c)};
      const sniff=(s,X)=>{for(let i=0;i<2;i++){const u=((s*.3+i*.5)%1);if(s>=0&&s<5)for(let d=0;d<4;d++)p(X-6-u*5-d,G-4+i*3+(d>1?1:0),d%2||u<.6?'#dceaff':null)}};
      const cloud=(X,Y,t)=>{const c=['#34406a','#56669a','#8c9cc8','#d4e0f6'];for(let j=-10;j<=6;j++)for(let i=-19;i<=19;i++){let b=0;for(const[a,d,r]of[[-12,1,5.6],[-4,-2,7.4],[5,-1,6.6],[12,1,5.6]])if(Math.hypot(i-a,j-d)<r)b=1;if(!b||j>4)continue;p(X+i,Y+j,c[j>2?0:j>-2?1:i+j<-8?3:2])}
        for(let i=0;i<10;i++){const u=(t*.17+fxRand(i,4))%1,a=X-15+i*3.4,b=Y+6+u*17;if(u>.86){p(a-2,Y+19,'#c4ecff');p(a+2,Y+19,'#c4ecff');p(a-1,Y+20,'#ffffff');p(a+1,Y+20,'#ffffff');continue}p(a,b,'#c4ecff');p(a,b+1,'#7fd0ff');p(a,b+2,'#5cb8f0')}};
      if(mv==='arrive'){for(const[t,X]of[[6,70],[18,34],[30,0]]){puff(p,k-t,x+X,G,6,FX_C.snow,t);puff(p,k-t,x+X+22,G,5,FX_C.snow,t+2)}for(const[t,X]of[[8,96],[20,62],[32,30]])if(k>=t&&(k<t+17||(k<t+22&&k%2)))print(p,x+X+6,G);sniff(k-7,x+38);sniff(k-19,x+2)}
      if(mv==='idle')for(const t of[24,29]){const s=k-t;if(s>=0&&s<5){ring(p,s,x-30,G+1,3,14,FX_C.snow,.28,5);for(const[a,b]of[[-1,-.5],[-.7,-1],[.9,-.7]])for(let d=0;d<3;d++)p(x-30+a*(6+s+d),G-2+b*(4+s+d),'#ffe27a')}}
      if(mv==='attack'){puff(p,k-11,x+16,G,9);puff(p,k-11,x-16,G,7,FX_C.snow,3);if(k<9&&k%3===0)for(let d=0;d<3;d++){p(x+32+d,G-44-d,'#ffffff');p(x+39,G-38+d,'#ffffff')}
        if(k>=22&&k<25)for(let i=0;i<7;i++)for(let d=0;d<14+i%3*5;d++)if(d%5<4)p(x-134+i*9,G-86+(k-22)*12+d+i%2*5,i%2?'#ffffff':'#a6d4ff');
        const X=x-106;star(p,k-24,X,G-32,19,FX_C.gold);ring(p,k-24,X,G+1,14,44,FX_C.snow,.24,8);puff(p,k-24,X-18,G,7);puff(p,k-24,X+20,G,7,FX_C.snow,4);bits(p,k-24,X,G-32,14,['#ffffff','#c4d8f3','#ffe27a'],{sp:3.4,seed:3});
        puff(p,k-34,x-60,G,6);puff(p,k-34,x-34,G,6,FX_C.snow,3);if(k>36&&(k<42||k%2))print(p,x-48,G);puff(p,k-41,x-14,G,5);puff(p,k-41,x+16,G,5,FX_C.snow,2)}
      if(mv==='hurt'||mv==='stun'){const end=mv==='hurt'?7:21;puff(p,k-3,x-8,G,7);puff(p,k-3,x+30,G,7,FX_C.snow,3);if(k===3||k===end)puff(p,1,x+11,G-55,12,FX_C.snow,2);if(k>3&&k<end)cloud(x+11,G-54,k)}
      if(mv==='escape'){puff(p,k-6,x-6,G,6);puff(p,k-6,x+30,G,6,FX_C.snow,2);
        const hx=x-32,hy=G-39;for(let n=0;n<3;n++){const s=k-22-n*2.5;if(s>=0&&s<8)for(let a=-13;a<=13;a++){const r=6+s*4.4,t=-.78+a*.045;if(s<6||a%2)p(hx+Math.cos(t)*r,hy+Math.sin(t)*r,n%2?'#ffe9a0':'#ffffff')}}
        if(k>=21&&k<30)for(let i=0;i<3;i++){const u=((k-19)*.11+i*.34)%1,X=x-50-u*13-i*2,Y=G-32-Math.sin(u*2.6)*8+u*u*30;p(X,Y,'#ffffff');p(X,Y+1,'#7fc8ff');p(X+1,Y+1,'#7fc8ff')}
        const e=k-32;if(e>=0&&e<9){const y0=G-59-(e<2?e*2:e<4?4-e:0);for(let j=-1;j<12;j++)for(let i=-1;i<4;i++){const on=j>=0&&j<11&&j!==7&&i>=0&&i<3,by=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>j+b>=0&&j+b<11&&j+b!==7&&i+a>=0&&i+a<3);if(on)p(x-40+i,y0+j,j<6&&i===0?'#fff8d0':i===2?'#f0a020':'#ffd84c');else if(by)p(x-40+i,y0+j,'#4a2a10')}}
        star(p,k-42,x-23,G-14,11,FX_C.gold);for(let i=0;i<6;i++)glint(p,k-43-i,x-23+Math.cos(i*1.05-3.1)*(16+i%2*9),G-22+Math.sin(i*1.05-3.1)*(12+i%2*9),4);
        for(let i=0;i<6;i++){note(k-50-i*4,x-30+i*24,G-46,['#ffe27a','#a6e8ff'][i%2]);puff(p,k-54-i*4,x+[14,42,64,88,112,136][i],G,5,FX_C.snow,i)}}
    }};
  if(typeof module!=='undefined')module.exports={};
}
