'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Towel ghost: somebody forgot a towel in the big bath a hundred years ago, and it has been having a lovely time ever since.
// There is nobody inside. It gets heavy, it wrings itself out, it shakes itself flat. And it wears a small towel on its head, of course.
{
  const W=168,H=114,X0=100,G0=104,R=Math.round,PI=Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
  const C={dry:['#8d84bc','#c9c0e2','#f3edf6','#ffffff'],wet:['#5c66a8','#8f9cd6','#c2cdf2','#e9efff'],blue:['#1b2f7c','#2a56bd','#5b93ea','#a9cdfb'],ink:'#20133a',hat:['#b0702e','#efb44e','#ffdf84','#fff6cf'],red:'#e8574a'};
  const EYES={bliss:['.kkk.','k...k'],open:['.kk.','kwkk','kwkk','kkkk','.kk.'],heavy:['kkkkk','.kwk.','.kkk.'],sly:['kk...','kkkk.','.kwkk','..kk.'],angry:['kk...','.kkk.','.kwkk','.kkkk','..kk.'],wide:['.kkk.','kwwwk','kwkwk','kwwwk','.kkk.'],hurt:['kk...','.kkk.','...kk','.kkk.','kk...'],dizzy:['.kkk.','k...k','k.k.k','k.kk.','.k...'],shut:['k...k','.kkk.'],strain:['kk...','..kk.','kkkkk']};
  const MOUTH={small:['k..k','.kk.'],cat:['k..k..k','.kk.kk.'],o:['.kk.','kmmk','kmmk','.kk.'],big:['.kkkkk.','kmmmmmk','kmrrrmk','.krrrk.','..kkk..'],wave:['.kk..k','k..kk.'],grit:['.kkkkkk.','kwkwwkwk','kwkwwkwk','.kkkkkk.'],flat:['kkkk'],tongue:['kkkkkk','.kmrrk','..krrk','...kk.']};
  const MARK=['....b..b..b..','...b..b..b...','...b..b..b...','....b..b..b..','.b..b..b..bb.','bb.b..b..b.bb','b..b..b..b..b','b...........b','bb.........bb','.bbb.....bbb.','...bbbbbbb...'];
  const WAVE=['..wwww..','.w....w.','w..ww..w','..w..w..'],wave=(a,d)=>{const r=WAVE[7-d];return r&&r[((R(a)%8)+8)%8]==='w'}; // the pattern along its edge
  const onBand=(a,d,t)=>d===2||d===9?C.blue[t>2?1:0]:d>2&&d<9?(wave(a,d)?C.blue[3]:C.blue[t>2?2:1]):null;
  const cat=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);

  // a tight twist of towel along a line of points; the end of it is not twisted, and flies open
  function rope(S,P,w0,w1,wet,end=1,ph=0){
    const o=[],N=P.length-1,pts=[];let s=0;
    for(let i=0;i<N;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(N,i+2)],n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*2)+1;for(let j=0;j<n;j++)pts.push([cat(a[0],b[0],c[0],d[0],j/n),cat(a[1],b[1],c[1],d[1],j/n)])}pts.push(P[N]);
    const M=pts.length;let q=pts[0];for(let i=0;i<M;i++){const a=pts[Math.max(0,i-2)],b=pts[Math.min(M-1,i+2)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,v=i/(M-1);s+=Math.hypot(pts[i][0]-q[0],pts[i][1]-q[1]);q=pts[i];
      const open=end?clamp((v-.8)/.2):0,w=mix(w0,w1,v)+Math.sin(s*.75+ph)*.7*(1-open)+open*4.5,E=(1-v)*(M-1)*.5;
      for(let k=-w;k<=w;k+=.5){const u=k/w,lit=nx*u*-.45+ny*u*-.8,z=((s*.13+u*.34+ph*.1)%1+1)%1;let c;
        if(open>.25&&E<11)c=onBand(k,R(E),2)||(wet?C.wet:C.dry)[lit>.3?3:lit>-.4?2:1];
        else{const t=z<.16?0:clamp((z<.5?3:2)-(lit<-.35?1:0),0,3);c=z>.62&&z<.8?C.blue[lit<-.3?1:2]:(wet?C.wet:C.dry)[t]}
        o.push([pts[i][0]+nx*k,pts[i][1]+ny*k,c])}}
    return S.part(o,1)}

  // two corners of the towel are its hands
  function hand(S,a,b,wet,flick=0){const K=wet?C.wet:C.dry,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,o=[],L=l+6;
    for(let i=-2;i<=L;i+=.5)for(let k=-6;k<=6;k+=.5){const v=clamp(i/L),w=mix(5.2,3.6,v)+(v>.7?(v-.7)*7:0),drop=Math.max(0,v-.45)**2*(9+flick)*(1+k*.03);if(Math.abs(k)>w)continue;const d=L-i-(k>0?-k*.5:0);if(d<0)continue;const t=k<-w*.35?3:k<w*.45?2:1;
      o.push([a[0]+ux*i-uy*k,a[1]+uy*i+ux*k+drop,d>1.5&&d<3?C.blue[1]:d>=3&&d<6?(R(k)&1?C.blue[3]:C.blue[1]):d>=6&&d<7.4?C.blue[1]:K[ux<0?3-t:t]])}
    return S.part(o,1)}

  // the small one on its head: folded in three
  function hat(S,x,y,a,w=12){const c=Math.cos(a*PI/180),s=Math.sin(a*PI/180),H=C.hat,o=[];for(let j=-6;j<=2;j+=.5)for(let i=-w;i<=w;i+=.5){const J=j+i*i*.018;if(Math.abs(i)>w-(j<-5||j>1?1:0))continue;const r=Math.floor(j),e=i-w;o.push([x+i*c-J*s,y+i*s+J*c,e>-7&&e<-5||e>-4&&e<-3?C.red:H[r===-2?0:r<-5?3:i<3-w?3:r===1?1:r===-1||r===-5?3:2]])}return S.part(o,1)}

  function ghost(S,p){
    const{x=0,y=0,h=56,lean=0,ph=0,amp=2,fl=.35,tw=0,soak=0,wide=0,eyes='bliss',mouth='small',hl=[-19,2],hr=[19,2],cheek=1,bend=0,look=0,arms=1,cut=1,wv=2.4,spin=0}=p;
    const X=X0+x,B=G0-6-y,top=B-h,HH=26,o=[],flip=e=>e.map(r=>[...r].reverse().join(''));
    const mid=t=>X+lean*t*t+Math.sin(t*4.2-ph)*amp*t+Math.sin(t*PI)*bend;
    const half=t=>{const y0=h*t;let w=y0<HH*.62?15.5*Math.sqrt(clamp(1-(1-y0/(HH*.62))**2)):15.5+wide*.5;const u=clamp((t-.34)/.66);w+=u*(fl*13+wide)-Math.sin(clamp((t-.3)/.4)*PI)*1.6;
      if(tw){const k=clamp((t-.36)/.16)*tw,n=4.6+Math.sin(y0*.75+spin)*.8+clamp((t-.86)/.14)*5;w=mix(w,n,k)}return w};
    const s=[mid(.5),top+h*.5];
    if(arms&&hr)hand(S,[s[0]+half(.5)*.84,s[1]-tw*5],[X+hr[0],s[1]+hr[1]],soak>.75);
    for(let y0=0;y0<h*cut+9;y0++){const t=y0/h,c=mid(Math.min(t,1.12)),w=half(Math.min(t,1));if(w<.6)continue;
      for(let a=-Math.floor(w+.4);a<=w+.4;a++){const u=a/(w+.4),v=Math.abs(u),k=clamp((t-.36)/.16)*tw,end=cut<1?h*cut:h+(1-k)*(Math.sin(u*5+ph)*wv+v*v*v*5)+k*(1-v)*3;if(y0>end)continue;
        const d=Math.floor(end-y0),K=t>1.02-soak*.95+Math.sin(u*6)*.03?C.wet:C.dry;let l=u<-.62?3:u<.28?2:u<.78?1:0;
        const f=Math.sin(u*8.5+ph*.7+t*1.6)*clamp((t-.4)*2.4);if(k<.6){if(f>.72)l--;else if(f<-.7&&u<.5)l++;if(y0<4&&u<.5)l=3}
        else{const z=(((y0*.13+u*.36+spin*.16)%1)+1)%1;l=z<.16?0:z<.5?3:2;if(u>.45)l--;if(z>.62&&z<.8){o.push([c+a,top+y0,C.blue[u>.4?1:2]]);continue}}
        l=clamp(l,0,3);let q=cut<1?null:onBand(u*21,d,l);
        if(!q&&k<.3){const r=MARK[R(y0-h*.6)];if(r&&r[R(u*w)+6]==='b')q=C.blue[l>1?1:0]}
        o.push([c+a,top+y0,q||K[l]])}}
    S.part(o,1);
    if(arms&&hl)hand(S,[s[0]-half(.5)*.84,s[1]-tw*5],[X+hl[0],s[1]+hl[1]],soak>.75);
    const e=EYES[eyes],n=e[0].length,k={k:C.ink,w:'#ffffff',m:'#7c1f4a',r:'#ff7f9c'},fx=R(mid(.31)-2+look),fy=R(top+h*.31),ey=fy-R(e.length/2);S.map(e,k,fx-6-R(n/2),ey).map(/angry|sly|strain|hurt/.test(eyes)?flip(e):e,k,fx+7-R(n/2),ey);
    if(cheek)for(const a of[-12,8])S.map(['.aaa.','abbba','.bbb.'],{a:cheek>1?'#ff6f86':'#ffb4b8',b:cheek>1?'#ff8a98':'#ff9aa6'},fx+a,fy+3);
    const M=MOUTH[mouth];S.map(M,k,fx-R(M[0].length/2)+1,fy+4);
    if(p.hat!==0){const a=p.hat||[0,0,0];hat(S,mid(.02)+a[0],top+1+a[1],a[2]+lean*.3)}}

  // a thing folded by somebody who has worked at an inn all her life: w wide, n layers, and its eyes shut
  function folded(S,x,y,w,n,o){const q=[],L=n*4,D=9;for(let j=0;j<D+L;j++)for(let i=-w/2;i<=w/2;i++){const s=j<D?(D-j)*.55:0,top=j<D;if(j===D+L-1&&Math.abs(i)>w/2-1.5)continue;
      const v=(j-D)%4,r=!top&&i<-w/2+2.5+(v===0||v===3?1:0);let c=top?C.dry[j===0?2:3]:v===3?C.dry[0]:C.dry[r?1:v===0?3:2];const e=i-w/2;if(e>-10&&e<-3)c=e>-4.5||e<-8.5?C.blue[top||v<3?1:0]:(R(i)+j)%3?C.blue[v===3&&!top?0:2]:C.blue[3];q.push([x+i+s,y-D-L+j,c])}
    S.part(q,1);if(o)o(x,y-L)}

  // and this is what they make out of you in the really good hotels
  function swan(S,x,y,p){const{dip=0,nk=0,eyes='bliss'}=p,Y=y-dip,D=C.dry;
    for(const[a,b,l,w,g]of[[-15,-12,15,9,206],[-14,-9,13,8,190]])S.shard(x+a,Y+b,l,w,g,D,1);
    const o=[];for(let j=-19;j<=0;j++)for(let i=-22;i<=19;i++){const u=(i+1)/20,v=(j+7)/(j<-7?12:7.5);if(u*u+v*v>1)continue;const z=(j+19)*.17+u*u*1.2-u*.5,f=z-Math.floor(z),d=(i+20)-(j+19)*.3;let c=D[f<.14?0:f<.45?3:f<.8?2:1];if(d>5&&d<13)c=d<6.4||d>11.6?C.blue[1]:(R(d)+j)%3?C.blue[2]:C.blue[3];o.push([x+i,Y+j,c])}S.part(o,1);
    const N=[[15,-8],[21,-16],[15,-26],[10,-34],[14,-42+nk],[21,-42+nk]].map(([a,b])=>[x+a,Y+b]),q=[],g=n=>N[clamp(n,0,N.length-1)];
    for(let i=0;i<N.length-1;i++)for(let j=0;j<24;j++){const t=j/24,X=cat(g(i-1)[0],g(i)[0],g(i+1)[0],g(i+2)[0],t),Z=cat(g(i-1)[1],g(i)[1],g(i+1)[1],g(i+2)[1],t),v=(i+t)/(N.length-1),w=mix(6.4,4.6,v)+(v>.8?1.4:0);for(let a=-w;a<=w;a+=.5)for(let b=-1;b<=1;b++){const l=a/w,z=(v*6.6+l*.3+1)%1;q.push([X+a,Z+b,z<.12?D[0]:z>.6&&z<.74?C.blue[l>.3?1:2]:D[l<-.3?3:l<.45?2:1]])}}S.part(q,1);
    const hx=x+20,hy=Y-42+nk;S.shard(hx+4,hy+1,10,6,8,['#c25a2a','#f08a3a','#ffb55a','#ffe0a0'],1).blob([[hx,hy,6.4,5.4,D]],0);
    S.map(EYES[eyes],{k:C.ink,w:'#ffffff'},R(hx-1),R(hy-2)).map(['aa','aa'],{a:'#ff9aa6'},R(hx-3),R(hy+1));hat(S,hx-3,hy-6,-6,7)}

  function draw(p){
    const S=pxSheet(W,H),{x=0}=p,X=X0+x,G=G0-2,k={k:C.ink,w:'#ffffff'};
    if(p.form==='heap'){ // a wet towel on the floor, and something under it that isn't there
      const{up=0,w=26}=p,o=[],hgt=a=>{const u=a/w;return Math.max(0,(1-u*u)*9+Math.sin(a*.45)*1.6+Math.exp(-(a*a)/(120+up*4))*up)};
      for(let a=-w;a<=w;a++){const t=hgt(a);for(let j=0;j<=t;j++){const s=(hgt(a+1.5)-hgt(a-1.5))*.5,f=Math.sin(a*.5+j*.18+Math.sin(j*.4));let l=s>.5?3:s>-.8?2:1;if(f>.7)l--;if(f<-.8)l++;o.push([X+a,G-j,onBand(a*1.2,j+4-R((a+w)*.13+Math.sin(a*.3)*1.4),l)||C.wet[clamp(l,0,3)]])}}
      S.part(o,1);if(p.eyes){const e=EYES[p.eyes],Y=G-R(9+up)+7;S.map(e,k,X-8,Y).map(e,k,X+3,Y)}
      if(p.hat)hat(S,X+p.hat[0],G-9-up+p.hat[1],p.hat[2]);return S.done()}
    if(p.form==='fly'){rope(S,p.pts.map(([a,b])=>[X+a,G-b]),7,5,1);return S.done()}
    if(p.form==='fold'){const{n=2,w=34,eyes='shut',by=0}=p;folded(S,X,G-by,w,n,(a,b)=>{const e=EYES[eyes];S.map(e,k,a-9,b+1).map(e,k,a-1,b+1).map(['aa','aa'],{a:'#ff9aa6'},a-11,b+3).map(['aa','aa'],{a:'#ff9aa6'},a+5,b+3);if(p.hat)hat(S,a+2+p.hat[0],b-8+p.hat[1],p.hat[2])});return S.done()}
    if(p.form==='sheet'){const{w=36,h=48,by=10,flap=0,eyes='bliss'}=p,o=[],y0=G-by-h;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const d=h-1-j,u=i/w,f=Math.sin(u*9+j*.05),l=u<.1?3:u>.9?0:f>.8?1:j<2?3:2;o.push([X-w/2+i,y0+j+Math.sin(u*6)*.8,h>30&&onBand(i,d,l)||C.dry[l]])}S.part(o,1);
      if(flap){const q=[],fh=Math.abs(flap);for(let j=0;j<fh;j++)for(let i=0;i<w;i++)q.push([X-w/2+i,flap>0?G-by-j:G-by-h+j,onBand(i,R((fh-1-j)*12/fh),1)||C.dry[j<1?0:1]]);S.part(q,1)}
      const e=EYES[eyes],n=w<26?5:7;S.map(e,k,X-n-2,y0+11).map(e,k,X+n-2,y0+11).map(['.kk.'],k,X-2,y0+16).map(['.aa.','aaaa'],{a:'#ff9aa6'},X-n-4,y0+14).map(['.aa.','aaaa'],{a:'#ff9aa6'},X+n,y0+14);hat(S,X,y0+1+(p.hy||0),0,w<26?9:12);return S.done()}
    if(p.form==='swan'){swan(S,X,G,p);return S.done()}
    const whip=()=>rope(S,p.whip.map(([a,b])=>[X+a,G-b]),5.4,3,1,1,p.spin||0);
    if(p.whip&&p.behind)whip();ghost(S,p);if(p.whip&&!p.behind)whip();
    return S.done()}

  // ---- moves
  const MID=[0,30],WET={soak:1,h:52,wide:5},w=(whip,o)=>({tw:1,cut:.62,arms:0,soak:.5,eyes:'angry',mouth:'grit',cheek:2,whip:[MID,...whip],...o});
  const HURT={dx:5,bend:13,lean:-9,eyes:'hurt',mouth:'wave',hl:[-20,-14],hr:[20,-16],hat:[-4,-9,-24],fl:.7,ph:2},HURT2={dx:8,bend:8,lean:4,eyes:'dizzy',mouth:'wave',hl:[-20,8],hr:[21,-6],hat:[-2,-3,-14],ph:3,amp:3};
  const M=MONSTERS.towel={draw,w:W,h:H,x:X0,g:G0,land:15,gone:66,moves:{
    // somebody throws a wet towel. It lands like a wet towel. Then a part of it sits up
    arrive:[[{form:'fly',dx:58,pts:[[24,74],[10,84],[-6,72],[-20,80]]},2],[{form:'fly',dx:34,pts:[[18,74],[10,58],[-8,62],[-18,48]]},2],[{form:'fly',dx:12,pts:[[20,48],[12,30],[-6,34],[-18,16]]},2],[{form:'heap',w:34},2],[{form:'heap',w:28},7],[{form:'heap',up:7},2],[{form:'heap',up:3},3],[{form:'heap',up:16},2],[{form:'heap',up:27,eyes:'shut'},2],[{form:'heap',up:27,eyes:'open'},4],
      [{...WET,h:40,wide:8,eyes:'open',mouth:'small',arms:0,hat:0},1],[{...WET,h:60,wide:0,y:5,eyes:'open',mouth:'big',hl:[-20,-14],hr:[20,-14],hat:0},2],[{soak:.8,h:53,wide:3,eyes:'open',mouth:'o',hat:[0,-26,24],look:-1},1],[{soak:.8,h:54,wide:2,eyes:'open',mouth:'o',hat:[0,-13,-14]},1],[{soak:.6,h:49,wide:5,eyes:'shut',mouth:'flat',hl:[-20,-3],hr:[20,-3]},2],[{soak:.4,h:57,eyes:'bliss',cheek:2},3],[{soak:.2,eyes:'bliss',cheek:2,ph:1},5],[{},3]],
    // a happy towel; a heavy towel; a very heavy towel; and then it wrings itself out, and shakes itself flat
    idle:[[{},5],[{ph:.8,y:1},5],[{ph:1.6,y:1,soak:.12},4],[{ph:2.4,soak:.3,eyes:'open'},4],[{ph:3,soak:.5,h:55,wide:1,eyes:'open',look:1},4],[{ph:3.5,soak:.72,h:54,wide:2.5,eyes:'heavy',mouth:'wave',hl:[-19,5],hr:[19,5]},4],[{ph:3.8,soak:.9,h:53,wide:4,eyes:'heavy',mouth:'wave',hl:[-19,7],hr:[19,7]},2],[{ph:4,...WET,eyes:'heavy',mouth:'wave',hl:[-19,8],hr:[19,8]},4],[{ph:4,soak:1,h:54,wide:2,eyes:'strain',mouth:'flat',hl:[-17,4],hr:[17,4]},2],
      [{soak:1,h:55,tw:.45,eyes:'strain',mouth:'grit',hl:[-17,12],hr:[17,10],cheek:2},1],[{soak:.95,h:56,tw:.75,spin:1,eyes:'strain',mouth:'grit',arms:0,cheek:2},1],...[2,3,4,5].map((q,i)=>[{soak:.9-i*.17,h:57,tw:1,spin:q,eyes:'strain',mouth:'grit',arms:0,look:i%2?1:-1,cheek:2},1]),[{soak:.25,h:58,tw:1,spin:5,eyes:'strain',mouth:'grit',arms:0,cheek:2},4],[{soak:.15,h:58,tw:.72,spin:3,eyes:'shut',mouth:'o',arms:0,cheek:2},1],[{soak:.05,h:58,tw:.45,spin:2,eyes:'shut',mouth:'o',hl:[-17,8],hr:[17,6],cheek:2},1],[{h:58,tw:.2,eyes:'open',mouth:'o',hl:[-19,2],hr:[19,0],cheek:2},1],[{h:57,fl:1,y:3,eyes:'open',mouth:'big',hl:[-23,-14],hr:[23,-14],cheek:2,wv:3.4},3],[{fl:.8,y:3,ph:5,eyes:'bliss',mouth:'big',hl:[-23,-10],hr:[23,-10],cheek:2},3],[{fl:.5,y:2,ph:5.6,eyes:'bliss',mouth:'cat',hl:[-21,-3],hr:[21,-3],cheek:2},4],[{y:1,ph:6,mouth:'cat',cheek:2},6]],
    // round and round, all the way back, and CRACK
    attack:[[{eyes:'sly',mouth:'cat',hl:[-21,-6],hr:[21,-6],y:1},3],[{tw:.5,h:55,dx:3,eyes:'strain',mouth:'grit',hl:[-13,15],hr:[13,13],soak:.3},1],[{tw:1,h:55,dx:6,spin:2,eyes:'strain',mouth:'grit',arms:0,soak:.4,cheek:2},1],[{tw:1,h:53,dx:9,spin:4,eyes:'strain',mouth:'grit',arms:0,soak:.5,cheek:2},2],[w([[10,20],[24,14],[38,20],[50,32]],{dx:11,behind:1,h:52,lean:-3}),3],[w([[14,28],[28,42],[32,64],[24,84]],{dx:7,behind:1,h:54,spin:1}),2],[w([[17,38],[22,64],[8,84],[-14,92]],{dx:-4,behind:1,h:56,y:3,spin:2,mouth:'big'}),1],[w([[-2,44],[-16,66],[-38,78],[-58,68]],{dx:-17,h:56,y:3,spin:3,mouth:'big'}),2],
      [w([[-14,37],[-30,43],[-50,35],[-72,27]],{dx:-28,h:53,spin:4,mouth:'big',lean:4}),2],[w([[-14,34],[-28,44],[-46,42],[-62,50]],{dx:-28,h:53,spin:5,mouth:'big',lean:4}),2],[w([[-12,28],[-24,18],[-40,16],[-52,28]],{dx:-22,h:54,spin:6,mouth:'cat',eyes:'sly'}),2],[w([[-8,20],[-16,10],[-28,7],[-40,8]],{dx:-13,h:55,spin:7,mouth:'cat',eyes:'sly'}),2],[{tw:1,h:56,dx:-6,spin:6,eyes:'shut',mouth:'o',arms:0,soak:.3},1],[{tw:.5,h:57,dx:-3,y:2,eyes:'shut',mouth:'o',hl:[-19,4],hr:[19,2]},1],[{h:57,fl:1,y:4,eyes:'open',mouth:'big',hl:[-23,-14],hr:[23,-14],cheek:2,wv:3.4},2],[{fl:.8,y:3,ph:5,eyes:'sly',mouth:'cat',hl:[-22,-9],hr:[22,-9],cheek:2},3],[{fl:.5,y:1,ph:5.6,eyes:'sly',mouth:'cat',hl:[-17,8],hr:[17,8]},6],[{y:1,ph:6,mouth:'cat'},3]],
    // there is nothing in there to hit, so it folds up round the sword
    hurt:[[HURT,2],[HURT2,4],[{dx:3,bend:-6,lean:3,eyes:'dizzy',mouth:'wave',ph:4,hl:[-20,-2],hr:[19,6],hat:[1,0,8]},3],[{dx:1,bend:2,eyes:'heavy',mouth:'flat',ph:5},2]],
    // spun round and round until it is dry. Dry and warm! Then somebody's good hands fold it: in half, in half again, pat pat. And then
    escape:[[HURT,3],[{...HURT2,eyes:'hurt'},2],[{dx:5,tw:.5,soak:.8,h:55,eyes:'dizzy',mouth:'wave',hl:[-22,-2],hr:[22,-2],spin:1},1],...Array.from({length:8},(_,i)=>[{dx:R(5-i*.6),tw:1,soak:.8-i*.1,h:56,y:i>>1,eyes:'dizzy',mouth:i%2?'wave':'o',hl:[[-23,-23,-8,8][i%4],-4],hr:[[23,8,-8,23][i%4],-6],spin:i*3,look:[0,3,0,-3][i%4]},1]),[{dx:0,h:58,y:5,fl:1,wide:3,eyes:'open',mouth:'o',hl:[-23,-12],hr:[23,-12],wv:3.4,cheek:2},2],[{dx:0,h:55,y:3,fl:.8,wide:4,eyes:'bliss',mouth:'big',hl:[-22,-6],hr:[22,-6],ph:1,cheek:2},5],
      [{form:'sheet',eyes:'wide'},2],[{form:'sheet',eyes:'open',h:27,by:24,flap:11},1],[{form:'sheet',eyes:'open',h:26,by:24},2],[{form:'sheet',eyes:'shut',w:27,h:26,by:22},1],[{form:'sheet',eyes:'shut',w:19,h:25,by:20},2],[{form:'fold',n:2,w:34,by:8,eyes:'shut'},1],[{form:'fold',n:2,w:37,eyes:'strain',hat:[0,-9,0]},1],[{form:'fold',n:2,w:36,hat:[0,1,0]},1],[{form:'fold',n:2,w:34,hat:[0,0,0]},6],[{form:'fold',n:2,w:34,eyes:'open',hat:[0,-1,0]},3],[{form:'fold',n:3,w:32,by:4,eyes:'wide',hat:[0,-6,8]},1],
      [{form:'swan',dip:7,nk:-1,eyes:'wide'},2],[{form:'swan',eyes:'wide'},4],[{form:'swan',nk:2,eyes:'bliss',dip:-1},4],...Array.from({length:14},(_,i)=>[{form:'swan',dx:R((i+1)*(i+7)*.46),dip:[0,1,2,1][i&3],nk:[0,1,2,1][i&3],eyes:'bliss'},1]),[{form:'swan',dx:190},3]],
  },under(p,q,mx,G){ // what drips out of it
      const n=q.tw>.6?1:q.soak>.6||q.form==='heap'?.75:q.soak>.3?.4:0;if(!n)return;const w=30*n;for(let j=-3;j<=3;j++)for(let i=-w;i<=w;i++){const d=(i*i)/(w*w)+(j*j)/(9*n+1);if(d<1)p(mx+i,G+3+j,d>.78?'#8fb4ec':j<0&&(i+j*3)%11<4?'#ffffff':'#b9d6f8')}
    },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,LEN=M.moves.idle.reduce((a,q)=>a+q[1],0),WA=['#4f8fd8','#9fd0f8','#e4f6ff','#ffffff'];
      const drop=(X,Y,l=2)=>{for(let i=0;i<=l;i++)p(X,Y-i,i?WA[1]:WA[3]);p(X+1,Y,WA[0])};
      const drip=(X,Y,t)=>{if(t<0||t>9)return;const y=Y+t*t*.55;if(y<G+2)drop(X,y,1+(t>2));else if(y<G+14){p(X-2,G+1-(y-G)*.2,WA[2]);p(X+2,G+1-(y-G)*.2,WA[2])}};
      const spray=(t,X,Y,n,r,seed)=>{if(t<0||t>7)return;for(let i=0;i<n;i++){const a=i/n*6.28+fxRand(i,seed)*.5,v=r*(.6+fxRand(i,seed+3)*.6)*(1-(1-t/8)**2),c=WA[t<3?3:t<5?2:1],u=X+Math.cos(a)*(14+v),z=Y+Math.sin(a)*(12+v*.8)+t*t*.35;if(z<G+2){p(u,z,c);p(u+1,z,WA[1]);if(t<4)p(u,z-1,c)}}};
      const warm=(t,X,Y)=>{for(let i=0;i<3;i++){const u=(t*1.1+i*9)%27;for(let q=0;q<5;q++)if((u+q)%27<20)p(X-10+i*10+Math.sin((u+q)*.45+i)*2,Y-u-q,q%2?'#efeaff':'#cfc6ee')}};
      if(mv==='idle'){const t=k%LEN;if(t<20)warm(t,x,G-70);for(let i=0;i<16;i++){const b=15+i*1.7;drip(x-22+((i*17)%45),G-10,R(t-b))}
        if(t>=35&&t<45)for(let i=0;i<12;i++){const u=(t+i*1.7)%5;drop(x-7+((i*7)%15),Math.min(G+2,G-16+u*u*.8),3)}
        if(t>=36&&t<46)for(let i=0;i<8;i++){const s=i%2?1:-1,u=(t+i*1.3)%6,X=x+s*(5+u*4),Y=G-20-(i>>1)*4-u*2+u*u*.9;p(X,Y,WA[3]);p(X+s,Y,WA[1]);p(X,Y-1,WA[2])}
        spray(t-47,x,G-32,26,30,3)}
      if(mv==='arrive'){for(let i=0;i<4;i++)if(k<6)drop(x+54-k*9+i*7,G-74+k*7+i*5,2);const s=k-6;if(s>=0&&s<9)for(let i=0;i<20;i++){const d=(i%2?1:-1)*(8+i*1.6),v=.6+fxRand(i,2)*.8,X=x+d*(1+s*.13),Y=G-2-s*5.4*v+s*s*.72;if(Y<G+2){drop(X,Y,2)}}ring(p,s,x,G+2,36,56,WA,.16);for(let i=0;i<8;i++)drip(x-14+i*4,G-10,k-29-i);spray(k-26,x,G-34,14,16,5)}
      if(mv==='attack'){for(let i=0;i<5;i++)if(k>4&&k<8)p(x+3+i*3-6,G-8+((k+i)%4)*2,WA[2]);
        const sw=(t0,A)=>{const t=k-t0;if(t<0||t>3)return;for(let i=0;i<=130;i++){const a=i/130;if(a<t*.24)continue;const[u,v]=A(a),n=(4-t)*Math.sin(a*3.1);for(let q=0;q<n;q++)p(u,v+q,q?WA[2]:WA[3])}};
        sw(12,a=>[x+18-a*92,G-88-Math.sin(a*2.6)*8+a*a*30]);
        const cx=hx+42,cy=G-27;star(p,k-15,cx,cy,14,[WA[1],'#ffffff','#fff3b0','#ffffff']);spray(k-15,cx,cy,18,24,9);bits(p,k-15,cx,cy,12,WA,{sp:3,up:1.6,seed:3,life:12});if(k>=15&&k<18)for(const a of[-2.5,-1.9,-1.3,-.6])for(let q=0;q<6;q++)p(cx+Math.cos(a)*(17+q+(k-15)*3),cy+Math.sin(a)*(17+q+(k-15)*3),'#ffffff');
        spray(k-27,x,G-34,16,22,6)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,x-16,G-32,9,FX_C.gold);spray(k,x+2,G-32,16,20,4)}
      if(mv==='escape'){for(let t=6;t<14;t++){const u=k-t;if(u<0||u>5)continue;for(let i=0;i<6;i++){const a=i/6*6.28+t,c=Math.cos(a);p(x+3+c*(14+u*7),G-28+Math.sin(a)*4+u*u*.9,WA[3]);p(x+3+c*(12+u*7),G-28+Math.sin(a)*4+u*u*.9,WA[1])}}
        if(k>=14&&k<21)warm(k,x,G-66);puff(p,k-14,x-22,G-26,6);puff(p,k-14,x+22,G-26,6,FX_C.snow,3);for(const t of[23,26])if(k>=t&&k<t+3)for(const s of[-1,1])for(let q=0;q<5;q++)p(x+s*(22+q+(k-t)*3),G-36-q*.5,'#ffffff');puff(p,k-30,x-22,G,5);puff(p,k-30,x+20,G,5,FX_C.snow,2);
        if(k>=33&&k<39){const u=k-33;for(let i=0;i<3;i++)for(const[a,b]of[[0,0],[1,0],[2,0],[1,1],[0,2],[1,2],[2,2]])if(u>i)p(x+14+i*6+a,G-24-i*7+b-u*.5,'#ffffff')}
        const s=k-42;star(p,s,x,G-22,15,FX_C.gold);puff(p,s,x-18,G-6,8);puff(p,s,x+18,G-8,8,FX_C.snow,4);bits(p,s,x,G-26,16,FX_C.gold,{sp:3,up:1.6,seed:8,life:14});glint(p,k-47,x+26,G-50,5);glint(p,k-51,x-18,G-24,4);for(let i=0;i<6;i++){const u=k-54-i*2;if(u>=0&&u<6){const X=x-20+(i*2+1)*(i*2+7)*.46;for(let q=0;q<9-u;q++)p(X-q*2,G+2,u<3?'#ffffff':'#c6cdf0')}glint(p,u,x-10+i*i*2.6,G-22-(i%3)*9,3)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
