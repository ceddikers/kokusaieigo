'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- General Rice Cooker: he has never lost a dinner. He goes to war on two tracks of chopsticks that run over measuring cups, gives his orders with a
// rice paddle, and wears the time that is left where other people wear a mouth. He is strict because everybody must eat while it is hot.
{
  const C={enamel:['#1c2858','#2c50a0','#4c88dc','#b0dcff'],lid:['#7480a4','#bcc6de','#f0f3fa','#ffffff'],steel:['#48526e','#8c9ab8','#ccd8ea','#ffffff'],gold:['#8a4a12','#dc901c','#ffcc40','#fff4b0'],cord:['#12121e','#2a2c40','#4c5070','#8c90b0'],glove:['#8088b4','#c8cee6','#f8f8ff','#ffffff'],pad:['#8c5a26','#cc9a4c','#f4d08c','#fff4cc'],red:['#5c1020','#b02030','#ea4848','#ffa088'],black:['#120c18','#2a2030','#4c3e50','#8c7c90'],rice:['#a4a6c8','#dadcec','#fbfaf4','#ffffff'],steam:['#92a4cc','#c8d6ee','#f2f8ff','#ffffff'],pot:['#1c1824','#38323e','#605868','#a098a8'],plum:['#7c1430','#c82840','#f46070','#ffc0b8'],ink:'#120c18'};
  const LED=[['#0c4450','#38d8c8','#c8fff4'],['#5c3010','#ff9c30','#ffe8a8'],['#5c1020','#ff4c4c','#ffc8b8'],['#142834','#28505c','#407480']];
  const X0=141,Z=Math.round,mix=(a,b,u)=>a+(b-a)*u,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const EYE={calm:['.xxxx.','xxxxxx','xx..xx','xx..xx','xxxxxx','.xxxx.'],left:['.xxxx.','xxxxxx','..xxxx','..xxxx','xxxxxx','.xxxx.'],shut:['......','......','......','xxxxxx','xxxxxx','......'],up:['.x..x.','xx..xx','xxxxxx','xxxxxx','xxxxxx','.xxxx.'],wide:['.xxxx.','xx..xx','x....x','x....x','xx..xx','.xxxx.'],happy:['......','..xx..','.xxxx.','xx..xx','x....x','......'],glareL:['x.....','xxx...','xxxxx.','xx..xx','xxxxxx','.xxxx.'],glareR:['.....x','...xxx','.xxxxx','xx..xx','xxxxxx','.xxxx.'],hurtL:['xx....','..xx..','....xx','..xx..','xx....','......'],hurtR:['....xx','..xx..','xx....','..xx..','....xx','......'],sad:['......','xxxxxx','.xxxx.','..xx..','..xx..','......']};
  const DIG={0:['###','#.#','#.#','#.#','#.#','#.#','###'],1:['..#','..#','..#','..#','..#','..#','..#'],2:['###','..#','..#','###','#..','#..','###'],3:['###','..#','..#','###','..#','..#','###'],4:['#.#','#.#','#.#','###','..#','..#','..#'],5:['###','#..','#..','###','..#','..#','###'],6:['###','#..','#..','###','#.#','#.#','###'],7:['###','..#','..#','..#','..#','..#','..#'],8:['###','#.#','#.#','###','#.#','#.#','###'],9:['###','#.#','#.#','###','..#','..#','###'],':':['.','.','#','.','#','.','.'],' ':['...','...','...','...','...','...','...'],'-':['...','...','...','###','...','...','...'],E:['###','#..','#..','###','#..','#..','###'],r:['...','...','...','###','#..','#..','#..'],O:['###','#.#','#.#','#.#','#.#','#.#','###'],K:['#.#','#.#','#.#','##.','#.#','#.#','#.#'],F:['###','#..','#..','###','#..','#..','#..'],'!':['#','#','#','#','#','.','#'],';':['.','.','.','.','.','.','.']};
  const BODY=[[22,29],[25,33.5],[30,37.6],[38,40.6],[46,41.4],[53,40.4],[58,38.6],[59.5,38]],LID=[[58.5,39.6],[60,40.6],[62,40.4],[64,38.6],[68,34.6],[72,27.6],[75,19.4],[77,10],[78,3]];
  const prof=(P,h)=>{if(h<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(h<=P[i][0]){const u=(h-P[i-1][0])/(P[i][0]-P[i-1][0]);return mix(P[i-1][1],P[i][1],u)}return P[P.length-1][1]};
  const all=g=>{const o=[];g.forEach((r,y)=>r.forEach((c,x)=>{if(c)o.push([x,y,c])}));return o};
  const HINGE=[37,59];
  // the end of the valve, for whoever draws the steam: [x, y, which way it points in degrees]
  const nozzle=q=>{const l=q.v,a=rad(q.va),bx=X0+q.ox+q.bx,by=BG_+1-hb(q,75)-q.rise;const n=8;let x=bx,y=by,t=0;for(let i=0;i<n;i++){t=a*((i+1)/n);x+=-Math.sin(t)*(l+3)/n;y-=Math.cos(t)*(l+3)/n}return[x,y,q.va]};
  const hb=(q,h)=>(17+(Math.min(h,59.5)-22)*.96+Math.max(0,h-59.5)*.88)*(1-q.sq)+17*q.sq+q.bob;
  function general(p){
    const{ox,rise,rot,sq,bob,bx,tr,lid,heap,v,va,hat,hatOn,eyes,led,time,swell,A,pa,flag,B:B2,ba,lit,gone}=p,S=bossSheet();if(gone)return S.done();const T=bossSheet(),X=X0+ox,ky=1-sq,kx=1+sq*.5+swell*.06,G1=BG_+1,CXB=X+bx,Y=h=>G1-hb(p,h);
    // ---- the tracks: a loop of lacquered chopsticks round four measuring cups
    const track=(dx,dy,far)=>{const L=33,R=9,cy=G1-10-dy,cx=X+dx,P0=4*L+TAU_*R,at=s=>{s=((s%P0)+P0)%P0;if(s<2*L)return[cx-L+s,cy-R,0,-1];s-=2*L;if(s<Math.PI*R){const a=s/R-Math.PI/2;return[cx+L+Math.cos(a)*R,cy+Math.sin(a)*R,Math.cos(a),Math.sin(a)]}s-=Math.PI*R;if(s<2*L)return[cx+L-s,cy+R,0,1];s-=2*L;const a=s/R+Math.PI/2;return[cx-L+Math.cos(a)*R,cy+Math.sin(a)*R,Math.cos(a),Math.sin(a)]};
      const o=[];for(let y=-R-1;y<=R+1;y++)for(let x=-L-R-1;x<=L+R+1;x++){const e=Math.hypot(Math.max(0,Math.abs(x)-L),y);if(e<=R+.6)o.push([cx+x,cy+y,e>R-3?C.black[1]:far?C.black[0]:C.black[y<-3?0:1]])}T.part(o,1);
      const n=28,st=P0/n;for(let i=0;i<n;i++){const[x,y,nx,ny]=at(i*st-tr),c=far?[C.black[0],C.black[1],C.black[2],C.black[2]]:i%4===0?C.black:C.red,q=[];for(let a=-2.4;a<=2.4;a+=.5)for(let b=-1.6;b<=2.4;b+=.5){const l=(-nx*b-ny*b)*.2+(ny*a-nx*a)*-.25;q.push([x+nx*b-ny*a,y+ny*b+nx*a,i%4===2&&!far&&Math.abs(a)<.8?C.gold[2]:c[b>1.4?(ny<.3?3:1):b>0?2:1]])}T.part(q,1)}
      if(far)return;
      for(const[wx,r]of[[-L,7],[-11,5.6],[11,5.6],[L,7]]){const a0=tr/r,w=[],x0=cx+wx,y0=cy+(r<7?1:0);for(let y=-r-1;y<=r+1;y++)for(let x=-r-1;x<=r+1;x++){const d=Math.hypot(x,y);if(d>r)continue;const l=(-x*.6-y*.8)/r;let c=d>r-1.6?C.steel[l>.2?3:l>-.4?2:1]:d>r-2.8?C.steel[l>.1?0:1]:C.steel[l<-.35?3:l<.25?2:1];const t=Math.atan2(y,x)-a0,m=((t/TAU_*8)%1+1)%1;if(d<r-2.6&&d>r-5&&m<.24)c=C.ink;w.push([x0+x,y0+y,c])}
        T.part(w,1);const hx=x0+Math.cos(a0)*2.6,hy=y0+Math.sin(a0)*2.6;T.limb([x0-Math.cos(a0)*(r-3),y0-Math.sin(a0)*(r-3)],[x0+Math.cos(a0)*(r-3),y0+Math.sin(a0)*(r-3)],2,2,C.red,0);T.blob([[x0,y0,2.3,2.3,C.gold]],1)}};
    track(8,4,1);
    // ---- arms are flex. One ends in a plug
    const cord=(a,b,sag,w=4.2)=>{const o=[],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1]))+6,m=[(a[0]+b[0])/2+sag[0],(a[1]+b[1])/2+sag[1]];for(let i=0;i<=n;i++){const u=i/n,x=(1-u)**2*a[0]+2*u*(1-u)*m[0]+u*u*b[0],y=(1-u)**2*a[1]+2*u*(1-u)*m[1]+u*u*b[1];for(let e=-w/2;e<=w/2;e+=.5)for(let f=-w/2;f<=w/2;f+=.5)if(e*e+f*f<=w*w/4)o.push([x+e,y+f,C.cord[e+f<-w*.3?3:e+f<w*.1?2:1]])}
      const seen=new Map();for(const[x,y,c]of o)seen.set(Z(x)+Z(y)*400,[x,y,c]);T.part([...seen.values()],1)};
    const shR=[CXB+38*kx,Y(47)],shL=[CXB-37*kx,Y(45)],hR=[X+B2[0]*.92,G1-B2[1]],hL=[X+A[0],G1-A[1]];
    {cord(shR,hR,[9,8]);const a=rad(ba),c=Math.cos(a),s=Math.sin(a),q=[];for(let i=-3;i<=11;i+=.5)for(let j=-4.5;j<=4.5;j+=.5){let k=null;if(i<6&&Math.abs(j)<4.4-(i<-1?(-1-i)*.9:0))k=C.lid[j<-2.4?3:j<1.6?2:1];else if(i>=6&&(Math.abs(j-2.2)<.9||Math.abs(j+2.2)<.9))k=C.gold[j<0?3:2];if(k)q.push([hR[0]+i*c-j*s,hR[1]+i*s+j*c,k])}T.part(q,1);T.part([[hR[0]+2*c,hR[1]+2*s,C.red[2]],[hR[0]+2*c+1,hR[1]+2*s,C.red[2]],[hR[0]+2*c,hR[1]+2*s+1,C.red[1]],[hR[0]+2*c+1,hR[1]+2*s+1,C.red[1]]])}
    // ---- turned metal, seen a little from above: every ring dips towards us
    const turned=(sheet,P,cx,y0,dip,col)=>{const o=[],top=P[P.length-1][0],bot=P[0][0];for(let y=Math.floor(y0(top)-1);y<=y0(bot)+dip;y++){for(let x=Math.floor(cx-44*kx);x<=cx+44*kx;x++){
        // a point is inside if some ring passes over it
        const z=(G1-y-p.bob-17*sq)/ky-17,h1=z<36?22+z/.96:59.5+(z-36)/.88;let hh=cl(h1,bot,top),R=prof(P,hh)*kx,n=(x-cx)/R;if(Math.abs(n)>1){continue}let c=Math.sqrt(1-n*n);if(h1<bot){const n2=(x-cx)/(prof(P,bot)*kx);if(Math.abs(n2)>1||h1<bot-dip*Math.sqrt(1-n2*n2)/ky)continue}
        const slope=(prof(P,hh+1)-prof(P,hh-1))*.3,l=-.6*n+.56*c-slope*.55,k=col(n,h1+dip*c/ky,l,c,x,y);if(k)o.push([x,y,k])}}sheet.part(o,1)};
    const shade=(r,l,n)=>r[l>.84?3:l>.34?2:l>-.12?1:0];
    // the pot and what is in it, when there is something to see
    if(lid>4){turned(T,[[56,36],[60,38.4],[62,38.6]],CXB,Y,3,(n,h,l)=>shade(C.pot,l,n));const q=[];for(let y=-6;y<=5;y++)for(let x=-37;x<=37;x++)if((x/36.4)**2+(y/5)**2<=1)q.push([CXB+x*kx,Y(62)+y,y<-1?C.pot[0]:C.pot[1]]);T.part(q,0);
      if(heap>0){const w=33,o=[];for(let x=-w;x<=w;x++){const u=x/w,t=Math.sqrt(1-u*u)*(3+heap)+Math.sin(x*.7)*.8*(heap>2?1:.3),b=Math.sqrt(1-u*u)*4;for(let y=-t;y<=b;y++){const l=-u*.7-(y/(t+1))*.75,g=fxRand(Z(x*.6)+90,Z(y*.9)+(x&1)*3+40);o.push([CXB+x*kx,Y(62)+y,C.rice[g>.86?1:l>.45?3:l>-.15?2:g>.4?1:0]])}}T.part(o,1)}}
    // the body: blue enamel, like a marching band, with the light of the kitchen window on it
    turned(T,BODY,CXB,Y,4,(n,h,l,c,x,y)=>{const r=C.enamel;if(h>60)return shade(C.steel,l,n);if(h>57.6)return shade(C.gold,l,n);if(h>28&&h<30.4)return shade(C.gold,l-.1,n);let k=l>.84?3:l>.34?2:l>-.12?1:0;const e=(n+.62)/.13,f=(h-46)/9;if(e*e+f*f<1)return f<.1&&f>-.12?r[2]:r[3];if(n>.9)k=Math.max(k,1);if(k===1&&l>.26&&((x+y)&1))k=2;if(k===0&&l>-.2&&((x+y)&1))k=1;return r[k]});
    // shoulder boards with a fringe
    for(const s of[-1,1]){const a=CXB+s*35*kx,b=Y(55.5),o=[];for(let i=-7;i<=7;i++){const u=i/7,t=Math.sqrt(1-u*u);for(let j=-3.4*t;j<=2.4*t;j++)o.push([a+i,b+j+Math.abs(i-s*-7)*.1,C.gold[j<-1.4?3:j<1?2:1]]);const l=3+((i+20)%2)*1.4+t*1.5;for(let j=1;j<l+2;j++)if((i+20)%2===0||j<3)o.push([a+i,b+j+1.4*t,C.gold[j>l?0:(i+20)%4<2?2:1]])}T.part(o,1);T.part([[a-1,b-1,C.red[2]],[a,b-1,C.red[2]],[a-1,b,C.red[1]],[a,b,C.red[1]]])}
    // ---- the display
    {const w=24,h=10.6,cx=CXB-6,cy=Y(42.4),o=[];for(let y=-h-2;y<=h+2;y++)for(let x=-w-2;x<=w+2;x++){const c2=(a,b)=>{const u=Math.max(0,Math.abs(x)-a+4),v2=Math.max(0,Math.abs(y)-b+4);return u*u+v2*v2<=17&&Math.abs(x)<=a&&Math.abs(y)<=b};if(!c2(w+2,h+2))continue;const inn=c2(w,h);o.push([cx+x,cy+y,!inn?C.steel[x+y*1.6<-8?3:x+y*1.6<14?2:1]:!lit?((x*.7+y+60)%26<3?'#24343c':'#101a22'):(Z(y)&1)?'#0a1a22':'#0d222a'])}T.part(o,1);
      if(lit){const L=LED[Z(led)],q=[],put=(x,y)=>{for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])q.push([cx+x+a,cy+y+b,L[0]])},on=[];const e=eyes==='glare'?[EYE.glareL,EYE.glareR]:eyes==='hurt'?[EYE.hurtL,EYE.hurtR]:[EYE[eyes],EYE[eyes]];e.forEach((g,i)=>g.forEach((r,j)=>[...r].forEach((c,k)=>{if(c==='x')on.push([k-14+i*18-1,j-9,j<2?2:1])})));
        const wd=[...time].reduce((a,c)=>a+DIG[c][0].length*(c===':'||c===';'?1:1.34)+2,-2);let tx=-wd/2-1;for(const c of time){const g=DIG[c],wide=g[0].length>1;g.forEach((r,j)=>[...r].forEach((d,k)=>{if(d==='#'){on.push([Z(tx)+k*(wide?1.5:1),j+1,j<1?2:1]);if(wide&&k<2&&r[k+1]==='#')on.push([Z(tx)+k*1.5+.8,j+1,j<1?2:1])}}));tx+=g[0].length*(wide?1.34:1)+2}
        for(const[x,y]of on)put(Z(x),y);for(const[x,y,k]of on)q.push([cx+Z(x),cy+y,L[k]]);T.part(q,0);for(let i=0;i<5;i++)T.part([[cx+w-4-i,cy-h+2+i,'#2c4a54'],[cx+w-3-i,cy-h+2+i,'#2c4a54']],0)}
      // two buttons, one for now and one for later
      const bt=(x,y,r,c)=>T.blob([[x,y,r,r*.9,c]],1);bt(cx+w+6.5,Y(48),3.4,lit&&led>1.5?C.red:C.gold);bt(cx+w+6.5,Y(40),2.7,C.steel);}
    // ---- lid: white enamel. It turns on a hinge at his back
    {const U=lid?bossSheet():T,dome=[...LID];turned(U,dome,CXB,Y,3,(n,h,l,c,x,y)=>{if(h<62)return shade(C.steel,l,n);let k=l>.7?3:l>.2?2:l>-.2?1:0;const e=(n+.5)/.2,f=(h-69)/2.6;if(e*e+f*f<1)return'#ffffff';if(k===3)k=2;if(l>.86)k=3;if(h>62.6&&h<64)k=Math.max(0,k-1);if(k===1&&l>.12&&((x+y)&1))k=2;return C.lid[k]});
      // the button that opens it
      {const x=CXB-6,y=Y(61)+3;U.blob([[x,y,7,3,C.steel]],1);U.blob([[x,y-.4,4.4,1.7,C.red]],0)}
      if(lid){const a=[CXB+HINGE[0]*kx,Y(HINGE[1])],R=bossSheet();if(lid>12){const r=-rad(lid),q=[],k=cl((lid-12)/60),ry=2+k*9;for(let y=-ry;y<=ry;y++)for(let x=-38;x<=38;x++){const d=(x/38)**2+(y/ry)**2;if(d<=1)q.push([a[0]-37*kx+x*kx,a[1]+y,d>.86?C.steel[3]:d>.72?C.steel[1]:((x+4)/9)**2+(y/(ry*.26))**2<1?C.steel[0]:x+y<-10?C.steel[3]:C.steel[2]])}const V=bossSheet();V.g.forEach(()=>{});V.part(all(U.g),0);V.part(q,1);R.lay(V,lid,a[0],a[1],0)}else R.lay(U,lid,a[0],a[1],0);T.part(all(R.g),1);T.blob([[a[0]-1,a[1],3.4,3.4,C.steel]],1)}}
    // ---- the valve, which blows steam; and the cap that hides it
    if(v>0&&lid<30){const a=rad(va),n=10;let x=CXB,y=Y(75),t=0;const o=[],pts=[];for(let i=0;i<=n*3;i++){t=a*(i/(n*3));pts.push([x,y,t,i/(n*3)]);x-=Math.sin(t)*(v+3)/(n*3);y-=Math.cos(t)*(v+3)/(n*3)}for(const[X1,Y1,t1,u]of pts){const w=5.2+(u>.8?2.2:0)+(u<.15?2:0);for(let e=-w;e<=w;e+=.5)for(const f of[0,.5,1])o.push([X1+Math.cos(t1)*e-Math.sin(t1)*f,Y1-Math.sin(t1)*e-Math.cos(t1)*f,(u>.8?C.gold:C.steel)[e<-w*.4?3:e<w*.35?((i=>i)(Z(u*v)%5)===0&&u<.8?1:2):e<w*.8?1:0]])}T.part(o,1);const e=pts[pts.length-1],m=[];for(let i=-5.6;i<=5.6;i+=.5)for(let j=-2;j<=2;j+=.5)if((i/5.6)**2+(j/2)**2<=1)m.push([e[0]+Math.cos(e[2])*i-Math.sin(e[2])*j,e[1]-Math.sin(e[2])*i-Math.cos(e[2])*j,C.ink]);T.part(m,0)}
    if(hatOn&&lid<30)cap(T,CXB+hat[0],Y(75)-hat[1],hat[2]);
    // the running board, over the top of the tracks
    {const o=[];for(let x=-45;x<=45;x++)for(let y=0;y<4;y++){if(Math.abs(x)>42&&y>2)continue;o.push([X+x,G1-23+y+(Math.abs(x)>40?(Math.abs(x)-40)*.5:0),y===0?C.enamel[3]:y===3?C.gold[1]:C.enamel[x<-20?2:x<30?2:1]])}T.part(o,1)}
    track(0,0,0);
    // ---- the baton
    cord(shL,hL,[-9,8]);{const a=rad(pa),c=Math.cos(a),s=Math.sin(a),q=[];for(let i=-6;i<=34;i+=.5){const w=i<13?1.9:i<17?1.9+(i-13)*1.3:i<28?7.4+Math.sin((i-17)/11*3.14)*.9:7.6*Math.sqrt(Math.max(0,1-((i-28)/6.4)**2));for(let j=-w;j<=w;j+=.5){const dot=i>18&&i<31&&(Z(i)%4===0)&&(Z(j+20)%4===(Z(i/4)%2?0:2))&&Math.abs(j)<w-1.6;q.push([hL[0]+i*c-j*s,hL[1]+i*s+j*c,C.pad[dot?1:j<-w*.35?3:j<w*.5?2:1]])}}T.part(q,1);
      if(flag>0){const f=[],fx=hL[0]+30*c,fy=hL[1]+30*s;for(let i=0;i<=20;i+=.5)for(let j=-1;j<=13;j+=.5){const wv=Math.sin(i*.35-flag)*2.2*(i/20);f.push([fx+i,fy+j+wv,C.lid[Math.cos(i*.35-flag)>.5?3:Math.cos(i*.35-flag)>-.5?2:1]])}T.part(f,1)}
      T.blob([[hL[0],hL[1],5,4.6,C.glove]],1);for(const j of[-2.2,.4,3])T.part([[hL[0]-c*2-s*0+j*.2-1,hL[1]+j,C.glove[1]],[hL[0]-c*2,hL[1]+j,C.glove[1]]])}
    // all of it, tilted and lifted
    if(!rot&&!rise)S.part(all(T.g),0);else if(!rot)S.part(all(T.g).map(([x,y,c])=>[x,y-Z(rise),c]),0);else{const r=-rad(rot),c=Math.cos(r),s=Math.sin(r),px=X+(rot>0?40:-40),py=G1;for(let y=1;y<111;y++)for(let x=1;x<199;x++){const u=x-px,w=y+rise-py,g=T.g[Z(py+u*s+w*c)],q=g&&g[Z(px+u*c-w*s)];if(q)S.g[y][x]=q}}
    return(rot?S:clipGround(S)).done()}
  // a band leader's cap: blue, gold and red band, a rice ball, and a hard black peak that points where he is looking
  function cap(T,x,y,a){const U=pxSheet(48,40),o=[];U.blob([[25,16,15,6.6,C.enamel],[22,14,13,5.6,C.enamel,1]],1);for(let i=-13;i<=12;i++)for(let j=0;j<5;j++)o.push([24+i,19+j+Math.abs(i)*-.04,(j===0||j===4?C.gold:C.red)[i<-6?3:i<5?2:1]]);U.part(o,1);const q=[];for(let i=-20;i<=3;i++)for(let j=0;j<4;j++){const u=(i+8.5)/11.5;if(Math.abs(u)<=1&&j<3.6*Math.sqrt(1-u*u)+.6)q.push([24+i,23+j,C.black[j===0?3:j<2?2:1]])}U.part(q,1);U.map(['...w...','..www..','.wwwww.','.wnnnw.','wwnnnww'],{w:C.rice[2],n:C.ink},16,12,1);
    const g=U.done(),r=-rad(a),c=Math.cos(r),s=Math.sin(r),l=[];for(let j=-24;j<=24;j++)for(let i=-24;i<=24;i++){const k=g[Z(24+i*s+j*c)],w=k&&k[Z(24+i*c-j*s)];if(w)l.push([x+i,y+j,w])}T.part(l,0)}
  const B0={dx:0,y:0,size:1,ox:0,rise:0,rot:0,sq:0,bob:0,bx:0,tr:0,lid:0,heap:0,v:0,va:0,hat:[-1,1,0],hatOn:1,eyes:'calm',led:0,time:'12:00',swell:0,A:[-46,38],pa:-112,flag:0,B:[50,33],ba:70,lit:1,gone:0};
  const HIT={rot:7,bob:1,sq:.02,lid:11,hat:[7,3,22],eyes:'hurt',led:2,time:'Err',A:[-54,56],pa:-60,B:[56,50],ba:-30,ox:4,tr:-6};
  const roll=(d,k)=>({ox:d,tr:d*-1,bob:k%2?.9:0,hat:[-1,1+(k%4<2?1:0),0]});
  const FIRE=27,OPEN=26,CLOSE=59,BURST=63,IN=26;
  MONSTERS.ricecooker=boss4(general,B0,{
    // a dark machine comes in under its own power, stops hard, and is switched on
    arrive:[[(k,u)=>({...roll(118*(1-u)**1.3,k),lit:0,eyes:'shut'}),IN],[{rot:-6,tr:2,ox:-3,bob:-1,lit:0,hat:[-6,1,-10],A:[-50,44],pa:-140,B:[46,40],ba:20},3,2],[{ox:0,sq:.07,lit:0,hat:[0,3,4]},3,2],[{lit:0,B:[33,48],ba:180},6,4],[{B:[37,49],ba:180,time:'88:88',eyes:'wide',sq:.02},4,1],[{time:'--:--',eyes:'shut',B:[50,36]},3,2],[k=>({eyes:'glare',time:'12:00',A:[-50,40],pa:-150-Math.min(1,k/3)*0,B:[20,83],ba:200,bob:k<3?2:0,hat:[-1,k<3?3:1,0]}),10,4],[{},6,5]],
    // the minutes go by. The steam lifts his cap; it is not mentioned
    idle:[[k=>{const q=k%80,b=(k>>2)&1,up=q>=38&&q<58?Math.sin((q-38)/20*Math.PI):0,look=q>=40&&q<60,t=q<20?'12:00':q<40?'11:59':q<60?'11:58':'11:57';return{bob:b*.8,sq:Math.sin(k/80*TAU_*2)*.008,time:(q%10<5)?t:t.replace(':',';'),eyes:q===8||q===9||q===66||q===67?'shut':look?'up':q>=20&&q<36?'left':'calm',hat:[-1+Math.sin(q*.6)*up*1.6,1+up*8,Math.sin(q*.5)*up*13],v:up>0?Math.min(4,up*7):0,A:[-46+(q>=62&&q<76?Math.sin((q-62)/14*Math.PI)*3:0),38+Math.sin(k/80*TAU_*2)*1.4+(q>=62&&q<76&&q%4<2?3:0)],pa:-112+Math.sin(k/80*TAU_*2)*3,B:[50,33+Math.sin(k/80*TAU_*2+1)*1.4]}},80,2]],
    // take aim; pressure; and everything that was in the steam valve
    valve:[[{A:[-62,42],pa:-172,eyes:'glare',led:1,time:'00:30',B:[50,40],ba:20,ox:2},7,4],[(k,u)=>({v:20*ss(u*1.5),va:78*ss((u-.35)*1.6),hat:[4+14*ss(u*2-.3),2+9*Math.sin(cl(u*2-.3)*3.14)-3*ss(u*2-.3),24*ss(u*2-.3)],eyes:'glare',led:u>.6?2:1,time:u<.3?'00:20':u<.6?'00:10':'00:05',swell:u*.8,sq:-.05*u,bob:k%2*u*1.6,bx:u>.5?wob(k,.7):0,A:[-60,40],pa:-168,B:[52,38+k%2],ox:2+u*5}),14,3],[k=>({v:15,va:80,hat:[18,-1,24],eyes:'shut',led:2,time:'00:01',swell:1.4,sq:.09,bx:wob(k,1),bob:k%2,A:[-56,48],pa:-120,B:[54,46],ba:-20,ox:8}),FIRE-21,2],
      [k=>({v:23,va:84,hat:[20,k%2+1,28],eyes:'wide',led:2,time:'00:00',swell:.6-k*.04,rot:k<3?4:2,ox:4+Math.min(9,k*2.4),tr:-k*7,bob:k%2*1.4,A:[-58,54],pa:-80,B:[55,52],ba:-40}),15,1],[k=>({v:14,va:104,hat:[19,-1,26],eyes:'sad',led:0,time:'00:00',sq:.05,ox:12,tr:-100,A:[-46,34],pa:-108,B:[50,34]}),6,4],[{v:8,va:60,hat:[8,6,14],eyes:'shut',time:'--:--',B:[32,80],ba:215,ox:9,tr:-97},5,4],[k=>({v:0,hat:[-1,1,0],eyes:'calm',B:[24,82],ba:210,ox:5-k,tr:-93+k}),4,3],[{ox:0,tr:-88.3},6,5]],
    // three; two; one; dinner
    rice:[[k=>({A:[-50,58],pa:-96,time:'00:03',eyes:'glare',led:1,bob:k<3?2:0,hat:[-1,k<3?4:1,0]}),8,3],[k=>({A:[-50,60],pa:-88,time:'00:02',eyes:'glare',led:1,bob:k<3?2.4:0,lid:k<3?4:0,hat:[-1,k<3?6:1,0],swell:.3}),8,1],[k=>({A:[-50,62],pa:-96,time:'00:01',eyes:'glare',led:2,bob:k%2*1.6,lid:k<3?6:k%2*2,hat:[-1,k<3?8:2,k%2*4],swell:.7,sq:-.04}),7,1],[{A:[-54,44],pa:-150,time:'00:00',eyes:'shut',led:2,sq:.16,swell:1,hat:[-1,0,0]},OPEN-23,2],
      [k=>({lid:100-(k>3?4*Math.sin(k*.8)*Math.exp(-k*.14):0),hatOn:0,heap:Math.max(3,14-k*.9),time:k%4<2?'00:00':'  ;  ',eyes:'happy',led:0,sq:k<3?-.09:-.01,bob:k<8?k%2:0,A:[-54,66],pa:-84,B:[58,54],ba:-50}),16,2],[{lid:98,hatOn:0,heap:3,eyes:'left',time:'00:00',A:[-70,60],pa:-160},4,3],...[0,1].flatMap(i=>[[{lid:98,hatOn:0,heap:3,eyes:'happy',time:'00:00',A:[-73,46],pa:-184,sq:.03},2,1,'in'],[{lid:98,hatOn:0,heap:3,eyes:'happy',time:'00:00',A:[-70,60],pa:-158},3,2]]),[{lid:98,hatOn:0,heap:3,eyes:'happy',time:' OK ',A:[-52,48],pa:-120},CLOSE-56,2],[{lid:0,hatOn:1,hat:[0,9,-10],sq:.09,eyes:'shut',time:' OK ',A:[-46,36]},3,2,'in'],[k=>({hat:[-1,1,0],eyes:'happy',time:' OK ',bob:k%6<3?1:0}),7,2],[{},4,3]],
    hurt:[[HIT,5,1],[{rot:-3,lid:5,hat:[-3,5,-14],eyes:'hurt',led:2,time:'E-02',ox:2,bob:1},4,2],[{eyes:'wide',led:1,time:'--:--'},1,1],[{},4,3]],
    // he knows when a meal is finished. The cap is a different matter
    escape:[[HIT,5,1],[k=>({eyes:'hurt',led:2,time:k%4<2?'Err':'  ;  ',ox:4,lid:k%2*4,bob:k%2}),7,2],[{eyes:'sad',led:0,time:'00:00',sq:.06,A:[-46,30],pa:-100,B:[48,28],hat:[-3,1,-6]},6,4],[k=>({flag:1+k*.5,A:[-52,56],pa:-86+Math.sin(k*.7)*9,eyes:'sad',time:'OFF',B:[50,40]}),13,4],[(k,u)=>({flag:8+k*.5,A:[-52,56],pa:-86+Math.sin(k*.7)*9,eyes:'sad',time:'OFF',ox:Z(118*u*u),tr:-118*u*u,bob:k%2,hatOn:u>.18?0:1,hat:[-1-22*u,1+u*8,-30*u],rot:0}),18,1],[{gone:1,size:.01,ox:130},24]]
  },{hits:{valve:FIRE+3,rice:OPEN+11},shake:{arrive:IN+3,valve:FIRE,rice:OPEN+11},gone:78});
  MONSTERS.ricecooker.base=B0;

  // ---- steam and rice
  const L=MONSTERS.ricecooker.moves,at=(mv,k)=>L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))][0];
  // puffs that run into each other: first all the edges, then all the middles
  const steam=(p,l0)=>{const l=[];for(const[x,y,r,a]of l0){l.push([x,y,r,a]);if(r>1.8&&r<9)l.push([x-r*.85,y+r*.35,r*.68,a],[x+r*.8,y+r*.45,r*.6,a])}for(const pass of[0,1])for(const[x,y,r0,a=0]of l){const r=pass?r0:r0+1;if(r<.8)continue;for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=(i*i+j*j)/(r*r);if(d>1||a>0&&fxRand(Z(x+i)*3+200,Z(y+j)+60)<a)continue;const s=(i*.7+j*1.1)/r;p(x+i,y+j,pass?C.steam[s<-.25?3:s<.62?2:1]:C.steam[0])}}};
  // cooked rice: white, a little violet in the shade, and you can see the grains
  const grain=(x,y,t)=>{const g=fxRand((Z(x)>>1)+300,Z(y)+100);return C.rice[g>.84?Math.max(0,t-1):t]};
  const lump=(p,x,y,r)=>{for(let j=-Z(r);j<=r;j++)for(let i=-Z(r)-1;i<=r+1;i++){const d=(i/(r+.6))**2+(j/r)**2;if(d>1)continue;const e=d>.72,s=(i+j*1.2)/r;p(x+i,y+j,e&&s>.3?C.rice[0]:grain(i+r*7,j,s<-.4?3:s<.6?2:1))}};
  const grains=(p,t,x,y,n,seed,v=3.4,up=2.4)=>{if(t<0||t>17)return;for(let i=0;i<n;i++){const a=fxRand(i,seed)*TAU_,w=v*(.3+fxRand(i,seed+1)),X=x+Math.cos(a)*w*t,Y=y+Math.sin(a)*w*t*.5-t*up+t*t*.27;if(Y>GY+3)continue;p(X,Y,C.rice[3]);p(X+1,Y,C.rice[2]);p(X+(i%2),Y+1,C.rice[1])}};
  // the hill: rough at first, then patted into a lunch, with a window for her face
  const hill=(p,h,neat,cx,face)=>{const w=mix(38,31,neat);for(let x=-w-3;x<=w+3;x++){const u=x/w,rough=(1-neat)*(Math.sin(x*.55)*2+Math.sin(x*.21+1)*3),t=Math.abs(u)>1?0:h*(neat>.5?Math.pow(Math.max(0,1-Math.abs(u)**2.6),.5):Math.pow(Math.max(0,1-Math.abs(u)),.75)*1.05+.0)+(Math.abs(u)<.96?rough:0);for(let y=0;y<t;y++){const Y=GY+2-y,X=cx+x;if(face&&((X-HX-2)/8.4)**2+((Y-GY+22)/7.6)**2<1)continue;const v=y/h,l=-u*.75+v*.7-.15,edge=y>t-1.4||Math.abs(x)>w-1;p(X,Y,edge?C.rice[l>.3?1:0]:grain(X,Y,l>.42?3:l>-.28?2:l>-.6?1:0))}}};
  // the little flag of a children's lunch, with a smile on it
  const flagAt=(p,x,y,k)=>{for(let j=0;j<17;j++){p(x,y-j,C.pad[1]);p(x+1,y-j,C.pad[0])}for(let i=0;i<13;i++)for(let j=0;j<9;j++){const w=Z(Math.sin(i*.5-k*.6)*1.1*(i/12)),e=(i===4||i===8)&&(j===2||j===3)||(i===4||i===8)&&j===5||i>4&&i<8&&j===6;p(x+2+i,y-17+j+w,e?C.ink:i===12||j===8?C.gold[1]:C.gold[2])}};
  const beep=(p,t,x,y)=>{if(t<0||t>5)return;for(const s of[-1,1])for(let i=-1;i<=1;i++)for(let q=0;q<5;q++){const d=28+t*2+q;p(x+s*d,y+i*(4+t*.6)+i*q*.4,'#ffffff');p(x+s*d,y+1+i*(4+t*.6)+i*q*.4,C.gold[2])}};
  const lost=[X0-28,GY-5]; // where the cap comes down
  BOSS_FX.ricecooker=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=at(mv,k);
    if(mv==='arrive'){if(k<IN+2)for(let i=0;i<4;i++)puff(p,(k+i*2)%9,X0+P.ox-30+i*28,GY,5+i%2*2,BC.snow,i+(k/9|0)*4);if(k<IN)for(let i=0;i<12;i++){const x=X0+P.ox-60+fxRand(i,k)*120;p(x,GY+3-fxRand(i,k+9)*4,C.pad[2])}for(const s of[-1,1])puff(p,k-IN-3,X0+s*46,GY,12,BC.snow,s+3);ring(p,k-IN-3,X0,GY+2,30,90,BC.snow,.2,9);star(p,k-IN-12,X0+29,GY-46,6,BC.gold);beep(p,k-IN-12,X0-6,GY-43);if(k>IN+18&&k<IN+23)glint(p,k-IN-18,X0-8,GY-79,4)}
    if(mv==='idle'){const q=k%80;if(q>=34&&q<66){const l=[];for(let i=0;i<7;i++){const u=((q-34)*.075+i*.143)%1,b=q-34-u*13;if(b<0||b>20)continue;const s=i%2?1:-1;l.push([X0-1+s*(12+u*20)+Math.sin(u*6+i)*2,GY-66-u*14,1+Math.sin(u*3.14)*3.4])}steam(p,l)}if(q%20===0||q%20===1)glint(p,q%20,X0+25,GY-48,2)}
    if(mv==='valve'){if(k<8&&k>2)for(let i=0;i<3;i++)for(let q=0;q<6;q++)p(X0-100-q-(k-3)*3,GY-52+i*6+(i-1)*(k-3),'#ffffff');
      if(k>=9&&k<FIRE){const l=[],u0=(k-9)/18;for(let i=0;i<8;i++){const u=(k*.12+i*.125)%1,s=i%2?1:-1;l.push([X0+P.ox+s*(38+u*16*u0),GY-58-u*14,(1.4+u0*3)*Math.sin(u*3.14)])}steam(p,l);for(let i=0;i<10;i++){const u=1-(k*.11+i*.1)%1,a=i*.63,d=48+u*24;for(let q=0;q<4;q++)p(X0+P.ox+Math.cos(a)*(d+q),GY-46+Math.sin(a)*(d+q)*.72,q<2?C.gold[2]:'#ffffff')}}
      const t=k-FIRE,n=nozzle(at(mv,Math.min(k,FIRE+13)));if(t>=0&&t<26){const l=[],on=t<15,x1=HX+4,y1=GY-26;
        // the jet: from the mouth of the gun to her, and then it has nowhere to go but round
        if(on)for(let i=0;i<13;i++){const u=(i+(k*.37)%1)/13,d=u*1.05;if(u>(t+1.2)/3)continue;l.push([mix(n[0]-4,x1,d),mix(n[1],y1,Math.pow(d,1.25))+Math.sin(i*1.9+k*1.3)*(1+u*3),4+u*9+Math.sin(i*2.4+k)*1.4])}
        if(t>=2)for(let i=0;i<13;i++){const g=cl((t-2)/5),a=i/13*TAU_+.3,o=cl((t-13)/12),r=(8+fxRand(i,3)*5)*g*(1-o*.8);l.push([x1+Math.cos(a)*(17+g*8+fxRand(i,4)*6)*g,y1+4+Math.sin(a)*15*g-o*26-Math.max(0,t-4)*.5+Math.sin(k*.5+i)*1.5,r,Math.max(0,o-.7)])}
        if(t>=2&&t<15)l.push([x1,y1+3,15*cl((t-1)/3)],[x1-14,y1+12,12*cl((t-1)/4)],[x1+15,y1+12,12*cl((t-1)/4)]);steam(p,l);
        if(on)for(let i=0;i<9;i++){const u=(k*.21+i*.111)%1,a=(i-4)*2.4;for(let q=0;q<9;q++){const d=u-q*.012;if(d>0)p(mix(n[0]-4,x1+18,d),mix(n[1]+a*.5,y1+a*1.6,Math.pow(d,1.25)),q<5?'#ffffff':C.steam[1])}}}
      star(p,t,n[0]-5,n[1]+1,18,BC.gold);ring(p,t,n[0]-5,n[1]+1,6,30,BC.snow,.9,6);puff(p,t,X0+53,GY,9,BC.snow,3);star(p,t-3,HX+4,GY-28,15,BC.snow);bits(p,t-3,HX+4,GY-26,24,['#8fd8ff','#ffffff','#c8f0ff'],{sp:3.8,up:2.4,seed:4,life:14});
      if(k>=FIRE+15&&k<FIRE+23){const u=(k-FIRE-15)/8,q=nozzle(P);steam(p,[[q[0]-2-u*5,q[1]+3-u*9,3+u*2,u*.7]])}
      // pink cheeks
      if(k>=FIRE+17&&k<FIRE+30)for(let i=0;i<3;i++){const u=(k*.09+i*.33)%1;for(let q=0;q<4;q++)p(HX-7+i*8+Math.sin(u*6+i)*2,GY-37-u*13-q,q%3?'#ffffff':C.steam[1])}}
    if(mv==='rice'){for(const t of[0,8,16])beep(p,k-t,X0-6,GY-43);if(k>=23&&k<OPEN)for(let i=0;i<10;i++)for(let q=0;q<4;q++){const a=i/10*TAU_,d=50+q+(k-23)*2;p(X0+Math.cos(a)*d,GY-46+Math.sin(a)*d*.72,C.gold[2])}
      if(k>=8&&k<OPEN)steam(p,[0,1,2,3].map(i=>{const u=(k*.14+i*.25)%1,s=i%2?1:-1;return[X0+s*(39+u*9),GY-60-u*8,(1.5+k*.06)*Math.sin(u*3.14)]}));
      const t=k-OPEN,mx=X0,my=GY-55;if(t>=0){star(p,t,mx-6,my-6,20,BC.gold);
        // up it goes: a whole field's worth
        if(t<12){for(let i=0;i<46;i++){const b=fxRand(i,21)*7,u=t-b;if(u<0||u>8)continue;const s=(fxRand(i,22)-.5)*2,x=mx+s*(16+u*1.2)-u*u*.9,y=my+2-u*9.5+u*u*.12;if(y>-8)lump(p,x,y,2.6+fxRand(i,23)*3.4)}}
        if(t<14)steam(p,[0,1,2,3,4,5].map(i=>{const u=(t*.09+i*.166)%1,s=i%2?1:-1;return[mx+s*(26+u*14),my-6-u*24,5.5-u*4]}));else if(k<CLOSE)steam(p,[0,1,2].map(i=>{const u=(k*.05+i*.33)%1;return[mx-14+i*14+Math.sin(u*6+i)*3,my-9-u*20,.8+Math.sin(u*3.14)*3.4]}))
        // and down
        const f=t-6;if(f>=0&&f<14)for(let i=0;i<54;i++){const b=fxRand(i,31)*8,u=f-b;if(u<0)continue;const s=(fxRand(i,32)-.5)*2,x=HX+3+s*30*(1-u*.02)+(1-cl(u/5))*14,y=-12+u*13+u*u*1.1;if(y<GY-6-14*(1-Math.abs(s)))lump(p,x,y,2.8+fxRand(i,33)*3.6)}
        const g=cl((t-10)/8);if(g>0&&k<BURST){const n=k>=54?1:k>=49?.6:k>=48?.4:0,hop=k===49||k===54?-3:k===50||k===55?1.4:0;hill(p,mix(50*ss(g),40,ss(n))+hop,n,HX+3,n>.3);if(k>=57)flagAt(p,HX+3,GY-37-(k<58?6:0),k)}
        for(const s of[-1,1])puff(p,t-11,HX+3+s*34,GY,10,BC.snow,s+4);grains(p,t-11,HX+3,GY-20,34,7);star(p,t-11,HX+3,GY-44,13,BC.gold)}
      // pat, pat
      for(const h of[49,54]){star(p,k-h,HX+10,GY-42,9,BC.gold);grains(p,k-h,HX+4,GY-38,12,h,2.4,1.6)}
      if(k>=CLOSE+2&&k<CLOSE+7){const u=k-CLOSE-2;for(const s of[-1,1])steam(p,[[X0+s*(42+u*3),GY-58,4-u*.6,u*.18]])}
      if(k>=BURST){const u=k-BURST;grains(p,u,HX+3,GY-20,90,51,4.4,2.8);for(let i=0;i<16;i++){const a=fxRand(i,61)*TAU_,w=2+fxRand(i,62)*3,x=HX+3+Math.cos(a)*(10+w*u),y=GY-18+Math.sin(a)*(9+w*u*.5)-u*2.6+u*u*.42;if(y<GY+2&&u<11)lump(p,x,y,Math.max(1,4-u*.25))}star(p,u,HX+3,GY-24,16,BC.snow);if(u<9)flagAt(p,HX+3+u*2.4,GY-36-u*5+u*u*.8,k)}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<16){star(p,k,X0-34,GY-46,13,BC.gold);grains(p,k,X0-18,GY-58,26,2);bits(p,k,X0-26,GY-42,14,['#c8fff4','#38d8c8','#ffffff'],{sp:3.6,seed:2,life:12});if(k>1&&k<12)steam(p,[0,1,2].map(i=>[X0-30+i*22,GY-64-k*2,4-k*.2,k*.07]));
      if(mv==='stun'&&k>4&&k<24)for(let i=0;i<5;i++){const a=k*.32+i*TAU_/5;lump(p,X0+2+Math.cos(a)*32,GY-88+Math.sin(a)*4,2.4)}}
    if(mv==='escape'){if(k>=18&&k<30)steam(p,[0,1].map(i=>{const u=(k-18)/12;return[X0-20+i*46,GY-60-u*22,3.4,u*.8]}));if(k>=31&&k<52)for(let i=0;i<4;i++)puff(p,(k+i*2)%9,X0+P.ox-40+i*24,GY,6,BC.snow,i+(k/9|0)*4);
      // rice falls off the back all the way to the door
      if(k>=33)for(let i=0;i<12;i++){const x=X0-34+i*8;if(k-33>i*1.2&&x<198){p(x,GY+2-(i%3),C.rice[3]);p(x+1,GY+2-(i%3),C.rice[2]);p(x,GY+3-(i%3),C.rice[0])}}
      // the cap; and a plug on a very long flex that comes back for it
      const u=k-34;if(u>=0&&k<74){let x=mix(X0-6,lost[0],cl(u/8)),y=mix(GY-78,lost[1],cl(u/8)**2)-Math.sin(cl(u/8)*3.14)*7,a=-200*0+Math.sin(u*.9)*26*(1-cl(u/9));const v=k-56,far=212;let hx=null;if(v>=0){hx=v<7?mix(far,lost[0]+15,ss(v/7)):v<11?lost[0]+15:mix(lost[0]+15,far+30,((v-11)/7)**2);if(v>=11)x=hx-15}
        const g=KEPT.cap||(KEPT.cap=(()=>{const T=pxSheet(60,50);cap(T,30,25,0);return T.done()})());const r=-rad(a),c=Math.cos(r),s=Math.sin(r);if(hx!==null){for(let X=hx+8;X<204;X+=.5){const Y=lost[1]-4+Math.sin((X-hx)*.09+k*.5)*4*cl((X-hx-8)/30);for(let j=-2;j<=2;j++)p(X,Y+j,C.cord[j<-1?3:j<1?2:1]);p(X,Y+3,C.ink);p(X,Y-3,C.ink)}}
        for(let j=-24;j<=24;j++)for(let i=-24;i<=24;i++){const q=g[Z(25+i*s+j*c)],w=q&&q[Z(30+i*c-j*s)];if(w)p(x+i,y+j,w)}
        if(hx!==null){for(let i=-3;i<=9;i++)for(let j=-5;j<=5;j++){const o=Math.abs(j)===5||i===-3||i===9;p(hx+i,lost[1]-4+j,o?C.ink:C.lid[j<-2?3:j<2?2:1])}for(const j of[-3,2])for(let i=0;i<6;i++){p(hx-4-i,lost[1]-4+j,C.gold[2]);p(hx-4-i,lost[1]-3+j,C.gold[0])}if(v===7||v===8)star(p,v-7,lost[0]+8,lost[1]-4,7,BC.gold)}
        puff(p,u-8,lost[0],GY,7,BC.snow,2)}}
  };
  const KEPT={};
}
if(typeof module!=='undefined')module.exports={};
