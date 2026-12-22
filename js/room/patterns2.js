'use strict';
// room pieces, second collection (see js/room-more.js): walls and floors
{
  const F=HOME_MORE.fill,V=HOME_MORE.view; // view[key]=1: a big scene, so its small picture in the menu is taken from further away
  const rnd=(...a)=>SquareArt.rand(...a),smo=(...a)=>SquareArt.smooth(...a),abs=Math.abs,fl=Math.floor,sin=Math.sin,hyp=Math.hypot;
  const md=(a,b)=>(a%b+b)%b,dith=(x,y)=>[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(y&3)*4+(x&3)]/16-.47;
  // a tone out of a ramp for v 0..1, the steps softened with a dot pattern
  const ramp=(r,v,x,y,k=.8)=>r[Math.max(0,Math.min(r.length-1,fl(v*r.length+dith(x,y)*k)))];
  // a small typed picture with its corner at (X,Y)
  const pic=(rows,keys,x,y,X,Y)=>{const r=rows[y-Y],c=r&&r[x-X];return c&&c!=='.'?keys[c]:null};
  const PK=480,PC=40,PS=3.2,persp=(x,d)=>{const z=d+PC;return{u:(x-480)*PS/z,v:PK/z,pu:PS/z,pv:PK/(z*z)}}; // as in patterns.js
  // floor depth in even steps: rows of things that get bigger towards the front. gives [row, 0..1 inside it, its height in pixels]
  const row=(d,s,g)=>{const t=Math.log(1+d*g/s)/g,r=fl(t),a=(Math.exp(r*g)-1)*s/g,b=(Math.exp((r+1)*g)-1)*s/g;return[r,(d-a)/(b-a),b-a]};
  HOME_MORE.pat={rnd,smo,md,dith,ramp,pic,persp,row}; // also for js/room/patterns3.js

  // ---- walls ----
  F.bamboo=(x,y)=>{
    // leaves in front: slanted blades in little fans
    const lx=fl(x/30),ly=fl((y+lx%2*13)/27);for(const[i,j]of[[0,0],[-1,0],[0,-1]]){const cx=lx+i,cy=ly+j,q=rnd(cx,cy,11);if(q<.38)continue;const ox=cx*30+15+fl(rnd(cx,cy,12)*12)-6,oy=cy*27-cx%2*13+6;
      for(const[a,l]of[[.25,11],[.75,13],[1.3,11],[2.5,12],[2,9]]){const dx=x-ox,dy=y-oy,u=dx*Math.cos(a)+dy*sin(a),w=-dx*sin(a)+dy*Math.cos(a);if(u>0&&u<l&&abs(w)<1.7*sin(Math.PI*Math.min(1,u/l+.12)))return w<-.3?'#b9e07a':q>.7?'#6db25a':'#549a52'}}
    const c=fl(x/21),w=3+fl(rnd(c,1)*2),cx=c*21+7+fl(rnd(c,2)*8),i=x-cx,n=md(y+fl(rnd(c,3)*24),25);
    if(abs(i)<=w){const s=(i+w)/(2*w+1);if(n===0)return s<.5?'#e6f2a6':'#a8c96a';if(n===1)return'#3c7a3e';if(n===24)return'#5a9a4c';return s<.18?'#8cc25c':s<.38?'#d0e88a':s<.62?'#9ccb62':s<.84?'#6faa50':'#4a8a48'}
    if(abs(i)===w+1)return'#1f5040';
    const b=fl((x+7)/12),j=md(x+7,12)-3-fl(rnd(b,4)*3),m=md(y+fl(rnd(b,5)*18),19);if(j>=0&&j<4)return m===0?'#8ac0a0':m===1?'#2c6a5c':j===0?'#5a9c84':j<3?'#478a76':'#36786a';
    return y%2&&(x+y)%5===0?'#3a7668':'#2c6458'};
  const SWEET=['a...bbb...a','aa.bbwbb.aa','.abbwbbbca.','aa.bbbcc.aa','a...bcc...a'],HEART=['.bb.bb.','bwbbbbb','bbbbbbc','.bbbbc.','..bbc..','...c...']; // a wrapped sweet, a heart
  F.candy=(x,y)=>{const s=md(x,48),n=fl(x/48);
    if(s<14)return s===0||s===13?'#e8809f':s<3?'#ffd6e2':s>10?'#f59ab4':'#ffb3c8';
    if(s<24||s>=38){const right=s>=38,e=right?s-38:s-14;if(e===0||e===9)return'#efe2d6';const v=md(y+(right?17:0)+md(n,2)*9,34);
      if(v>8&&v<15){const c=pic(HEART,right?{b:'#5fcdb8',c:'#37a392',w:'#d8fff6'}:{b:'#ff7fa6',c:'#dd4f80',w:'#ffe2ec'},e,v,2,9);if(c)return c}return v===28&&(e===4||e===5)||v===27&&e===4?'#f6d9a8':'#fffaf2'}
    const e=s-24,v=md(y+md(n,2)*17,34),c=v>14&&v<21?pic(SWEET,{a:'#ffcf5a',b:'#ff8a5c',c:'#dc5f3c',w:'#fff2dc'},e,v,2,15):null;
    return c||(e===0||e===13?'#6fc7b4':e<3?'#d8f7ee':e>10?'#94dccb':'#b2ebdd')};
  F.iceblocks=(x,y)=>{const h=17,r=fl(y/h),o=r%2*15,c=fl((x+o)/30),i=md(x+o,30),j=y%h,q=rnd(c,r,21);
    if(i===29||j===h-1)return'#5f93c9';if((i===0||i===28)&&(j===0||j===h-2))return'#79a9d8';
    if(j===0||i===0)return'#ffffff';if(j===h-2||i===28)return'#8dbde6';
    if(j<4&&j>1&&i>2&&i<8&&(i+j)%5<3)return'#ffffff'; // a gleam in the corner
    const l=smo(x/9,y/5,22)*.6+j/h*.35+q*.25;const g=md(i-j*1.2+q*20,30);if(g<3&&q>.45)return'#ecfaff';
    return ramp(['#dff4ff','#cbeafd','#b6def8','#a2d0f1'],l,x,y,.9)};
  const SPINE=[['#7c2438','#b03a4c','#d8606a'],['#1f3f6e','#33629c','#5a8fc4'],['#2a5a46','#3f8060','#68ab82'],['#8a5a1e','#c08a34','#e6bc62'],['#4a3070','#6e4c9c','#9a78c6'],['#7a4530','#a8654a','#cf9068'],['#37414f','#55647a','#8494aa']];
  F.library=(x,y)=>{const bay=md(x,74),b=fl(x/74);if(bay<5)return bay===0?'#3a1f1c':bay===1?'#a87048':bay<4?'#85533a':'#54302a';
    const H=29,s=fl((y+4)/H),j=md(y+4,H);if(j>=25)return j===25?'#b57c50':j<28?'#8a573c':'#3f2320';
    if(j===0)return'#1f1216';let i=bay-5;const seed=b*7+s*3;let at=0,n=0;
    // an ornament in some of the bays: a small globe, a plant or a sleeping owl
    const orn=rnd(b,s,31),ox=48;if(orn>.35&&i>=ox){const u=i-ox-10,v=j-24;
      if(orn>.8){if(hyp(u,v+11)<7.5)return hyp(u+2,v+13)<2?'#e8fbff':sin(u*.9+v*.5)>.3?'#5cae6c':'#4a8fd0';if(v>-3&&abs(u)<5||abs(u)<1&&v>-5)return'#d9a344'}
      else if(orn>.55){if(v>-9&&abs(u)<6-(-v>7?-1:(-v<3?1:0)))return u<-2?'#e88a5e':'#c4603f';for(const a of[-.9,-.4,.1,.6,1]){const e=u-a*(-v-8)*.9;if(v<=-8&&v>-21+abs(a)*4&&abs(e)<1.8)return e<0?'#8ed07a':'#4c9a58'}}
      else{const e=(u/6)**2+((v+8)/8.5)**2;if(e<1){if(v<-9&&v>-13&&(abs(u+2.5)<1.6||abs(u-2.5)<1.6))return v===-11?'#3a2430':'#f6e2b8';if(abs(u)<1&&v>-10&&v<-7)return'#f0a030';return v>-7&&(u+v*2)%4===0?'#e8cfa0':u<-2?'#b98a5c':'#94683f'}if(v<-14&&v>-18&&abs(abs(u)-4)<1)return'#94683f'}
      return'#2a181c'}
    while(at<=i&&n<30){const w=3+fl(rnd(seed,n,32)*4),h=15+fl(rnd(seed,n,33)*8),c=SPINE[fl(rnd(seed,n,34)*7)];
      if(i<at+w){const k=i-at,t=24-h;if(j<t)return'#2a181c';if(j===t)return c[2];const e=j-t;if((e===3||e===h-4)&&w>3)return'#e8c878';if(w>4&&e>6&&e<h-8&&k>0&&k<w-1&&(e%3===0))return'#f0e0b8';return k===0?c[2]:k===w-1?c[0]:c[1]}at+=w;n++;if(rnd(seed,n,35)>.9)at+=3}
    return'#2a181c'};
  F.stone=(x,y)=>{
    // hanging banners with a gold star
    const bx=md(x-480+54,108)-54;const X=abs(bx)===0?0:bx;if(fl((x-480+54)/108)%1===0&&abs(X-27)<=12&&y<70){const u=X-27,e=y-54-(12-abs(u))*1.1;if(e<0){if(y<9)return y<5?(abs(u)>10?'#8a5a1e':'#e6b84c'):'#c08a34';const a=Math.atan2(y-31,u)+Math.PI/2,r=hyp(u,y-31),q=Math.PI/5,s=abs(md(a,2*q)-q)/q;if(r<2.8+4.6*s**1.4)return u<0?'#ffe48a':'#f0b83e';if(abs(u)>=11||e>-2.5)return'#e6b84c';return md(u+1,8)<1?'#8a2036':u<-5?'#d0455a':u>5?'#8f2440':'#b83049'}if(e<1.4)return'#4a2a3c'}
    const h=13,r=fl(y/h),o=fl(rnd(r,41)*17),w=26,c=fl((x+o)/w),cut=fl(rnd(c,r,42)*8)+9,i0=md(x+o,w),first=i0<cut,i=first?i0:i0-cut,W=first?cut:w-cut,j=y%h,q=rnd(c*2+(first?1:0),r,43);
    if(j===h-1||i===W-1)return'#47495f';if((j===0||j===h-2)&&(i===0||i===W-2))return'#565970';if(j===0)return'#a9aec4';if(i===0)return'#989db5';if(j===h-2||i===W-2)return'#686c86';
    const m=smo(x/11,y/9,44);if(m>.72&&rnd(x,y,45)>.35)return rnd(x,y,46)>.6?'#6f9a62':'#557f55';if(rnd(x,y,47)>.95)return'#70748c';return q>.66?'#8f94ac':q>.33?'#858aa3':'#7b8099'};
  V.beachside=1;F.beachside=(x,y)=>{const hz=64,sx=500,sy=52,r=hyp(x-sx,y-sy);
    // palm leaves hanging in from the sides: a curved rib with a jagged fringe under it
    for(const[px,py,s,k]of[[388,6,1,0],[574,2,-1,1]])for(const[L,up,dn]of[[60,14,30],[50,2,44],[34,-4,46],[24,16,10]]){const t=(x-px)*s/L;if(t>=0&&t<=1){const e=y-(py-up*sin(t*2.6)+dn*t*t),w=(9-k)*sin(Math.PI*Math.min(1,t*.92+.1))-md((x-px)*s,4)*1.3;if(e>-1&&e<Math.max(.6,w))return e<.6?'#6b9a62':e<w*.5?'#2f5f55':'#22454c'}}
    if(y<hz){if(r<14)return y>sy+3&&md(y,4)<1?'#ff9a5c':r<9.5?'#fffbe0':'#fff0b0';if(r<19+dith(x,y)*5)return'#ffd98a';
      const c=smo(x/22,y/3.4,51)*.75+smo(x/7,y/2,52)*.25;if(c>.66&&y>8)return y<30?'#e98aa6':'#ffd0a0';if(c>.61&&y>8)return y<30?'#b5679c':'#ffab86';
      if(y>hz-9){const isl=9-abs(x-416)*.16-abs(sin(x*.4));if(hz-y<isl)return x<412?'#7a5a8c':'#5e477c'}
      return ramp(['#4c4590','#7a559f','#a9639f','#d97796','#f48f7f','#ffab74','#ffc57c'],y/hz,x,y,1.1)}
    if(y===hz)return'#ffe2a0';const e=y-hz;if(e>25+1.6*sin(x/17)+.8*sin(x/6)){const f=e-25-1.6*sin(x/17)-.8*sin(x/6);return f<1.5?'#ffffff':f<3?'#c99a78':rnd(x,y,53)>.95?'#fff0c8':'#efc890'}
    if(abs(x-sx)<4+e*.55&&md(x+e*3+fl(sin(e)*5),9)<6-e*.08&&e%2)return e<10?'#ffe9a8':'#ffc98c';const w=md(e*2.6+sin(x/8+e)*1.6,7);return w<1?'#e9a2a8':ramp(['#9a6ba4','#7466a8','#5262a4','#40639f'],e/32,x,y,.9)};
  V.citynight=1;F.citynight=(x,y)=>{const m=md(x-480+38,76);if(m<3)return m===1?'#5b6488':'#2a2f4c'; // the window frames
    const tower=(w,s,lo,hi)=>{const c=fl(x/w),q=rnd(c,s);return{c,q,top:112-(lo+q*(hi-lo)),i:md(x,w),w}};
    const a=tower(23,61,30,72),n=a.i;if(y>=a.top&&n<a.w-2){const body=a.q>.6?['#2b2350','#392e66']:['#1c2850','#263666'];if(a.q>.75&&n===10&&y<a.top+1)return'#ff5a6a';if(y<a.top+1)return'#5a6cac';if(n===0)return'#4a5a96';
        if(a.q>.62&&a.q<.74&&n>5&&n<11&&y>a.top+6&&y<a.top+34){const g=md(y-a.top,7);return g<1||n===6||n===10?'#ff5fb0':g<4&&n===8?'#ffd0ea':'#5a1f52'} // a neon sign
        const gx=md(n-2,5),gy=md(y-fl(a.top),6);if(gx<3&&gy>2&&n>1&&n<a.w-4){const l=rnd(a.c*9+fl(n/5),fl((y-a.top)/6),62);return l>.62?(gy===3?'#fff0b0':'#ffd25e'):l>.55?'#8fdcff':'#141c3c'}return n>a.w-6?body[0]:body[1]}
    const b=tower(15,63,52,92);if(y>=b.top){if(y<b.top+1)return'#3c4a86';if(b.q>.8&&abs(b.i-7)<1&&y<b.top+1)return'#ff5a6a';return md(b.i,4)===2&&md(y,5)<2&&rnd(b.c*5+fl(b.i/4),fl(y/5),64)>.6?'#e0a860':'#202c5c'}if(b.q>.72&&b.i===7&&y>=b.top-9)return y<b.top-8?'#ff6a78':'#3c4a86';
    const r=hyp(x-456,y-20);if(r<10)return hyp(x-460,y-17)<9.5&&r<9.4?(hyp(x-459,y-22)<2||hyp(x-453,y-16)<1.6?'#e6d49c':'#fff4cc'):'#fffbe6';if(r<15&&dith(x,y)>(r-12)*.12)return'#33407c';
    if(rnd(x,y,65)>.992&&y<60)return'#ffffff';return ramp(['#0e1436','#151d49','#1f2a5e','#2f3a78','#4c4a8c','#6d5a98'],y/92,x,y,1)};
  const FISH=[['...aa......','..abbbc..a.','.awbbbbcab.','abkbbbbbbb.','.abbbbbcbc.','..cbbbc..c.','...cc......'],['..aaa...a','.awbbb.ab','aakbbbbbb','.bbbbb.bc','..ccc...c']];
  const FK=[{a:'#ffd98a',b:'#ff9a3c',c:'#c85a24',w:'#ffffff',k:'#221830'},{a:'#ffe98a',b:'#f7c93a',c:'#b98320',w:'#ffffff',k:'#221830'},{a:'#ffc0dc',b:'#f0679c',c:'#a8386e',w:'#ffffff',k:'#221830'},{a:'#c4f4ff',b:'#58c4f0',c:'#2a7cc0',w:'#ffffff',k:'#221830'}];
  V.undersea=1;F.undersea=(x,y)=>{
    for(const[X,Y,s,k,m]of[[410,30,0,0,0],[430,41,1,1,0],[442,34,1,1,0],[496,16,0,2,1],[520,46,0,0,1],[470,56,1,3,0],[482,62,1,3,0],[494,55,1,3,0],[556,28,1,1,1],[568,35,1,1,1],[384,62,0,2,0],[590,60,0,3,1]]){const f=FISH[s],w=f[0].length,c=pic(f,FK[k],m?2*X+w-1-x:x,y,X,Y);if(c)return c}
    // the sea floor: sand, coral fans and waving weed
    const sand=86+3*sin(x/19)+2*sin(x/7);if(y>=sand)return y<sand+1.5?'#ffeebc':rnd(x,y,71)>.94?'#fff6d6':smo(x/6,y/2,72)>.6?'#d9b983':'#e9cd97';
    const c=fl(x/26),q=rnd(c,73),cx=c*26+13,h=sand-y;
    if(q<.4){for(let s=-1;s<2;s++){const wv=cx+s*5+2.4*sin(y/6+c+s),H=26+rnd(c,s,74)*20;if(h<H&&abs(x-wv)<1.9*(1-h/H)+.7)return x<wv?'#7ad08c':'#2f8f74'}}
    else if(q<.75){const P=q<.58?['#ffc2d0','#ff7f9c','#d64a74']:['#ffd8a4','#ff9f58','#d8702c'],m=x-cx; // branching coral with round tips
      for(const[a,b,c2,d2]of[[0,-3,0,13],[0,5,-7,12],[0,7,7,15],[-7,12,-8,19],[-4,9,-3,20],[7,14,10,20],[4,11,3,21]]){const dx=c2-a,dy=d2-b,t=Math.max(0,Math.min(1,((m-a)*dx+(h-b)*dy)/(dx*dx+dy*dy))),e=hyp(m-a-dx*t,h-b-dy*t);if(e<1.9){const l=m-a-dx*t;return t>.93?P[0]:l<-.6?P[0]:l>.7?P[2]:P[1]}}}
    else{const a=x-cx;if(hyp(a/8,h/9)<1)return md(fl(a+h*.6),4)<1?'#7a4ab0':a<-2?'#cba6f2':'#a276d8'}
    for(let i=0;i<3;i++){const bx=fl(x/34),by=fl(y/24),k=bx*34+6+rnd(bx,by,75+i)*22,l=by*24+5+rnd(bx,by,78+i)*14,r=1.3+rnd(bx,by,81+i)*2.1,e=hyp(x-k,y-l);if(rnd(bx,by,84+i)>.6&&e<r+.4)return e>r-.8?'#c8f4ff':x<k?'#7fd2ee':'#3f9ccc'}
    const ray=sin((x+y*.55)/17)+.6*sin((x+y*.55)/7.3);const v=y/90+(ray>.9?-.22:ray>.4?-.1:0);return ramp(['#7fdcf0','#54bfe4','#349fd4','#2580bd','#1f66a4','#1f508a'],v,x,y,.8)};
  V.goldfold=1;F.goldfold=(x,y)=>{const W=46,p=md(x-480+23,W),n=fl((x-480+23)/W),odd=md(n,2);if(p===0)return'#4a2a16';if(p===W-1)return'#7a4a1c';if(y<6||y>98)return y===5||y===99?'#e8b64c':md(p,9)===4&&y===4?'#e8b64c':'#5a2430';
    const X=x-480;
    // a red sun, a leaning pine with green clouds of needles, and two cranes
    const crane=(a,b,m)=>{const u=(X-a)*m,v=y-b;if(abs(v+u*.12)<2.4-abs(u)*.16&&abs(u)<11)return v<0?'#ffffff':'#dfe4ea';if(u<1&&u>-13&&v<0&&v>-13&&abs(v-u*.95)<3.2-(-v)*.12)return v-u*.95<-1.4?'#ffffff':-v>9?'#2c2a3c':'#e8ecf2';if(u>=10&&u<18&&abs(v+1.3+(u-10)*.5)<.9)return u>15?(u>16.4?'#d8a03c':'#d83a40'):'#ffffff';if(u<-9&&u>-18&&abs(v-1.6-(-u-9)*.2)<.7)return'#3a3448';return null};
    const cr=crane(-14,36,1)||crane(24,58,1);if(cr)return cr;
    for(const[a,b,rx,ry]of[[-70,26,24,9],[-88,44,20,8],[-52,46,17,7],[-76,64,22,8],[78,70,25,9],[96,52,20,8],[60,86,18,7]]){const u=(X-a)/rx,v=(y-b)/ry,e=u*u+v*v+.1*sin(X*.8)+.08*sin(X*1.7+y);if(e<1&&v<.55)return v<-.45||(e>.8&&v<0)?'#8fc46a':md(X+y*2,5)<1?'#1f5a44':v<.1?'#4f9458':'#2f7450'}
    for(const[a,k]of[[-72,-1],[82,1]]){const t=a+k*8*sin(y/17)+(98-y)*.06*k;if(y>30+(k>0?26:0)&&abs(X-t)<3.4+(y>88?2:0))return X<t-1?'#a06a44':md(y,6)<1?'#4a2a24':'#754632'}
    const r=hyp(X-46,y-26);if(r<13)return r>12?'#a82c30':X-46+y-26<-7?'#ec6a55':'#d8443e';
    const cl=smo(x/20,y/5,91);if(y>78&&cl>.5||y<18&&cl>.62)return cl<.55&&y>78||cl<.66&&y<18?'#c98a2c':'#ffe9a6';
    const g=fl(p/11.5),h=fl(y/12),q=rnd(n*4+g,h,92)*.3,e=(p%11.5<1||y%12===0);if(rnd(x,y,93)>.988)return'#fff6cc';return ramp(odd?['#f8d880','#f0c860','#e8b84c','#d8a43e']:['#e8b84c','#dcaa42','#cf9a38','#bd8830'],q+p/W*.45+(e?.22:0),x,y,.5)};
  V.spaceship=1;F.spaceship=(x,y)=>{const W=100,i=md(x-480+50,W)-50,n=fl((x-480+50)/W),dx=Math.max(0,abs(i)-24),dy=Math.max(0,abs(y-42)-14),e=hyp(dx,dy);
    if(e<11){if(e>9)return i+y-42<0?'#e9effb':'#6a7698';if(e>8)return'#2c3350'; // through the round-cornered window: stars and planets
      const X=x+n*37,p=n===0?[14,50,20]:n%2?[-18,34,11]:[-8,46,14],r=hyp(i-p[0],y-p[1]);
      if(r<p[2]){const s=((i-p[0])*.6+(y-p[1])*.75)/p[2],b=sin((y-p[1])*.7+sin(i*.16)*1.4);const R=n===0?(b>.35?['#ffe2b0','#f7b070','#c26a58','#5a2c5c']:['#ffc88a','#e88a5a','#a44e58','#4c2456']):n%2?['#c8fff0','#5fd8c0','#2a94a4','#1f4a78']:['#ffd8f0','#e88ad0','#9c50b0','#4a2a78'];return s<-.5?R[0]:s<.08?R[1]:s<.48?R[2]:R[3]}
      if(n===0){const a=i-p[0],b=(y-p[1])+a*.28,q=(a/33)**2+(b/6.5)**2;if(q<1&&q>.62&&(b>0||r>=p[2]))return q>.88?'#b98ad0':'#f4d6ff'}
      const t=rnd(X,y,101);if(t>.988)return'#ffffff';if(t>.975)return'#8fb0ff';return smo(X/15,y/8,102)>.62?(x+y)%2?'#3a2470':'#2a1c5c':'#0c0f2c'}
    if(e<12)return'#3a4362';const a=abs(i);
    if(a>44){if(a>48)return a===50||i===49?'#3a4362':'#5a6584';if(y>12&&y<82&&md(y,14)<5)return['#6ff0ff','#ffd25e','#ff6f9c','#8cf0a0'][md(fl(y/14)+n,4)];return a<46?'#46506e':'#8792b0'} // a strip of lamps between the windows
    if(y>78){if(y<81)return y===78?'#3a4362':'#2fd4ff';const c=fl(md(x,W)/8);if(y>84&&y<90)return md(x,8)<5?(rnd(c,n,103)>.5?'#ffd25e':'#5fd8f0'):'#3f4866';return md(x,25)===0?'#4c5676':y%16===0?'#6c7898':'#7b87a6'}
    if((a-38)**2+(y%70-8)**2<3)return'#dfe7f7';return y<4?'#5a6584':i%25===0?'#8f9bb8':y<14?'#b7c2da':'#a5b0ca'};

  // ---- floors ----
  F.sand=(x,y,d)=>{const s=1+d/70,cw=34,[r,,h]=row(d,15,.22),cx=fl((x+r*19)/cw),q=rnd(cx,r,111);
    if(q>.55){const X=cx*cw-r*19+8+rnd(cx,r,112)*18,Y=d-(d-0),mid=(Math.exp((r+.5)*.22)-1)*15/.22,u=(x-X)/s,v=(d-mid)/s*1.5,e=hyp(u,v),a=Math.atan2(v,u);
      if(q>.88){if(e<2+3.6*Math.pow(abs(Math.cos(a*2.5+q*9)),1.5))return e<1.2?'#ffd0b0':u+v<0?'#ff9a7a':'#dc6450'}  // a starfish
      else if(q>.7){if(e<4.2&&v<2.2)return abs(sin(a*6))<.35?'#d88a92':v<-1.6?'#fff4ea':'#ffc9c4'}                // a shell
      else if(e<1.8)return u+v<0?'#fff8e4':'#c3a273'}
    const w=md(d*(6/(4+d/16))+sin(x/(15+d/6)+d/9)*2.2+smo(x/20,d/9,113)*3,6);if(rnd(x,d,114)>.985)return'#fff6d8';if(rnd(x,d,115)>.97)return'#cfa971';return w<1?'#dcb981':w<2.2?'#f9e3b4':'#efd19c'};
  F.snowfield=(x,y,d)=>{
    // a line of small footprints wandering across
    const side=md(fl(x/8),2),pt=46+20*sin(x/40)+side*5,fx=md(x,8)-3.5,fy=d-pt;if(hyp(fx/2.6,fy/1.9)<1)return fy<-.4?'#9db9e0':'#bccfec';if(hyp(fx/2.9,(fy-1.4)/1.9)<1)return'#ffffff';
    const t=rnd(x,d,123);if(t>.996)return'#9ee8ff';if(t>.985)return'#ffffff';
    // low drifts: a white crest with a soft blue hollow below it
    const [r]=row(d+7*sin(x/47)+3*sin(x/19+2),13,.21),k=row(d+7*sin(x/47)+3*sin(x/19+2),13,.21)[1]+(rnd(r,0,124)-.5)*.1,on=smo(x/34+r*7,r*3,125);
    if(on>.36){if(k<.1)return'#ffffff';if(k<.22)return'#f8fbff';if(k>.94)return'#c9daf2';if(k>.8)return dith(x,d)>(.9-k)*4?'#d3e1f5':'#dfe9f8'}
    return smo(x/26,d/9,126)>.55?'#eef4fc':'#e6eef9'};
  const pebbles=(x,d,k,s)=>{ // rounded stones in perspective: [distance from the middle 0..1, id, lit 0..1]
    const p=persp(x,d),V0=p.v*s,r=fl(V0),U=p.u*k+md(r,2)*.5+rnd(r,131)*.25,c=fl(U),a=U-c-.5,b=V0-r-.5;const e=Math.pow(abs(a)*2.06,3.2)+Math.pow(abs(b)*2.12,3.2);return[e,rnd(c,r,132),-(a*.7-b*1.0)]}; // v runs away from us, so b>0 is the far, lit side
  F.cobble=(x,y,d)=>{const[e,q,l]=pebbles(x,d,1.35,2.3);if(e>1)return rnd(x,d,133)>.86&&d>6?'#5f8a52':'#3c4058';const R=q>.7?['#6a7088','#8b92aa','#aab1c6','#c9cfde']:q>.35?['#62667e','#80859d','#9ca1b6','#bbc0d0']:['#6e6470','#8d828c','#aa9ea6','#c8bcc2'];
    if(e>.78)return R[l<0?0:1];if(rnd(x,d,134)>.95)return R[1];return l>.34?R[3]:l>.02?R[2]:l>-.3?R[2]:R[1]};
  F.cookie=(x,y,d)=>{
    for(const o of[1,0]){const[r0]=row(d,17,.25),r=r0-o;if(r<0)continue;const a=(Math.exp(r*.25)-1)*17/.25,h=(Math.exp((r+1)*.25)-1)*17/.25-a,w=h*2.1,X=x-480+r*r*17+r*31+4000,c=fl(X/w);
      for(const i of[0,-1,1]){const q=rnd(c+i,r,141);if(q<.22)continue;const u=X-(c+i+.5+(rnd(c+i,r,142)-.5)*.6)*w,v=d-a-h*(.5+(rnd(c+i,r,143)-.5)*.7),R=h*(.24+q*.12),e=hyp(u/(R*1.35),v/R);
        if(e<1){const m=hyp(u/(R*1.35)+.28,v/R+.38);return m<.2?'#c89272':m<.52?'#8a563e':m<1?'#643a2b':'#472720'}if(e<1.28&&v>0)return'#b87a3e'}}
    const n=smo(x/15,d/6,144);if(abs(n-.5)<.018&&smo(x/40,d/16,145)>.45)return'#b8793a';if(rnd(x,d,146)>.968)return'#f8d798';if(rnd(x,d,147)>.968)return'#c98d4c';return n>.62?'#ebbc74':n>.38?'#e2ac62':'#d89f56'};
  F.redcarpet=(x,y,d)=>{const m=(x-480)/(34+d*.62),a=abs(m);
    if(a<1){if(a>.93)return m<0?'#fff0b4':'#d9a53c';if(a>.86)return'#f4cf6a';if(a>.83)return'#7a1830';const p=persp(x,d),U=p.u*3.4,V1=p.v*3.1,i=md(U,1)-.5,j=md(V1,1)-.5,o=md(fl(U)+fl(V1),2);
      const g=o&&abs(i)+abs(j)<.3;return g?(abs(i)+abs(j)<.13?'#ffe08a':'#e0586a'):rnd(x,d,151)>.9?'#ab2440':a>.6?'#b02642':'#c23049'}
    if(a<1.06)return'#1c1830';const p=persp(x,d),U=p.u*1.1,V1=p.v*.8,q=(fl(U)+fl(V1))%2===0,i=md(U,1),j=md(V1,1),shine=smo(x/8+d/6,d/20,152)>.68;if(i<p.pu*1.2||j<p.pv*.8)return'#1f1d38';return q?(shine?'#5a5c86':'#474a72'):(shine?'#484a72':'#383a5e')};
  F.marble=(x,y,d)=>{const p=persp(x,d),U=p.u*.8+50.5,V1=p.v*.62+50,c=fl(U),r=fl(V1),i=U-c-.5,j=V1-r-.5,gu=p.pu*.8,gv=p.pv*.62;
    if(abs(i)>.5-gu*.8||abs(j)>.5-Math.max(gv*.9,.012))return'#d9a441';const k=.5-abs(i)+(.5-abs(j));if(k<.24)return k>.19?'#f8dc8a':(i<0)===(j<0)?'#3f6a78':'#4d7f8c'; // blue diamonds where four tiles meet
    // long soft veins, running a different way on each tile
    const w=(c+r)%2?1:-1,s=i*2.6*w+j*3.4+2.2*smo(i*3+c*9,j*3+r*7,161)+.5*smo(i*8+c*5,j*8+r*3,162)+rnd(c,r,163)*3,v=abs(md(s,2.4)-1.2);
    if(v<.045)return'#aab0c4';if(v<.12)return'#d3d7e2';if(v>1.08)return'#ffffff';return(c+r)%2?'#f3f2f1':'#e7e7ee'};
  F.lilypond=(x,y,d)=>{const cell=(R,ox)=>{for(const k of[1,0,-1]){const[r0]=row(d,17,.24),r=r0+k;if(r<0)continue;const a=(Math.exp(r*.24)-1)*17/.24,h=(Math.exp((r+1)*.24)-1)*17/.24-a,w=h*3.1,X=x-480+r*23,c=fl(X/w),q=rnd(c,r,171);if(q<.4)continue;const cx=(c+.35+q*.3)*w,cy=a+h*(.4+rnd(c,r,172)*.3),u=(X-cx)/(h*1.05),v=(d-cy)/(h*.5),e=hyp(u,v),t=Math.atan2(v,u);
        if(q>.78){const L=hyp((X-cx)/(h*.52),(d-cy+h*.42)/(h*.46)),T=Math.atan2(d-cy+h*.42,X-cx);if(L<1&&d-cy<h*.02){const pt=abs(sin(T*3.5));if(L<.24)return'#ffd84a';if(L<.45+.55*pt)return L>.8*(.45+.55*pt)+.12?'#ff8fb8':u<0?'#ffe6f0':'#ffc0d8'}}
        if(e<1&&!(abs(t-.9-q)<.22&&e>.12))return e>.88?(v>0?'#2f7a4c':'#a6dc78'):abs(md(t,.785)-.39)<.05/e*.5&&e>.2?'#8acb6c':u+v<-.3?'#6cbc62':'#4ea358';
        if(hyp(u,v-.22)<1.02)return'#17506c'}return null};
    const c=cell();if(c)return c;const w=md(hyp((x-440)*.5,(d-60)*1.5),23);if(w<1)return'#7ccfdc';const n=smo(x/19,d/3.4,173);if(n>.74)return'#8fdde4';if(n>.68)return'#54b4c8';return ramp(['#3a96b4','#2f86a8','#28769c','#246a90'],d/110,x,d,1)};
  F.clouds=(x,y,d)=>{const G=.2,S=13,[r0]=row(d,S,G); // banks of cloud one behind another, each with a bumpy white top
    for(let r=r0+2;r>=0;r--){const a=(Math.exp(r*G)-1)*S/G,h=(Math.exp((r+1)*G)-1)*S/G-a,w=h*1.5,X=x-480+r*41+4000;let top=1e9;
      for(let i=-1;i<2;i++){const c=fl(X/w)+i,q=rnd(c,r,181),R=w*(.5+q*.32),u=X-(c+.5+(rnd(c,r,182)-.5)*.4)*w;if(abs(u)<R)top=Math.min(top,a+h*.75-Math.sqrt(R*R-u*u)*(.72+q*.3))}
      if(d>=top){const f=(d-top)/h+dith(x,d)*.12;return f<.07?'#ffffff':f<.42?'#fbfcff':f<.66?'#e6eeff':f<.9?'#cfdcfb':f<1.15?'#bccbf6':'#b3bdf0'}}
    return'#8ec5f4'};
  const NEON=[['#ff4f9c','#ff9ac8','#ffe0ef'],['#2fc4ff','#92e4ff','#e2f9ff'],['#ffc02e','#ffe07a','#fff8d4'],['#57dd6c','#a6f2a8','#e8ffe4'],['#9c62ff','#c8a6ff','#f0e6ff'],['#ff7a3c','#ffb48a','#ffe9da']];
  F.dancefloor=(x,y,d)=>{const p=persp(x,d),U=p.u*1.25+60,V1=p.v*.95+60,c=fl(U),r=fl(V1),i=U-c,j=V1-r,gu=p.pu*1.5,gv=Math.max(p.pv*1.1,.04);if(i<gu||i>1-gu*.6||j<gv||j>1-gv*.6)return i<gu*.5||j<gv*.5?'#0d0b22':'#1d1840';
    const q=rnd(c,r,191);if(q<.2)return'#2b2358';const N=NEON[fl(rnd(c,r,192)*6)],e=Math.max(abs(i-.5),abs(j-.5));return e<.17?N[2]:e<.33+dith(x,d)*.08?N[1]:N[0]};
  F.deck=(x,y,d)=>{const p=persp(x,d),U=p.u*.62+50.5,V1=p.v*.5+50,c=fl(U),r=fl(V1),i=U-c,j=V1-r,gu=p.pu*.62,gv=p.pv*.5;
    if(c%3===0&&abs(i-.5)<.09){return abs(i-.5)<.035?'#e8fdff':abs(i-.5)<.065?'#6ff0ff':'#1f6f94'} // light strips running into the distance
    if(i<gu||j<gv)return'#2f3750';if(i<gu*2.2||j>1-gv*1.4)return'#a4aec8';const a=Math.min(i,1-i)/gu,b=Math.min(j,1-j)/gv;if(a>3&&a<5.6&&b>2&&b<4.2)return'#d8e0f0';
    if(c%3&&rnd(c,r,201)>.6){const k=md(i*9,1);if(i>.2&&i<.8&&j>.22&&j<.78)return k<.4?'#2c3348':'#66718f'} // grates
    if(rnd(c,r,202)>.86&&i>.16&&i<.84&&j>.6&&j<.85)return md(i*9+j*4,1)<.5?'#ffc93c':'#2c2a34';return smo(x/12+d/5,d/15,203)>.64?'#8b96b2':(c+r)%2?'#75809e':'#6e7896'};
}
