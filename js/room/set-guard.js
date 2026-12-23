'use strict';
// Four guardians (the fourth collection, 12/23): a temple hall where the four beasts of the sky are at home.
// guardwall, guardfloor, compassfour, guardthrone, fourflames, tigerstatue, guardscreen, birdmobile, guardorbs, and the air
// Black lacquer and old gold, and four lights: azure for the east, vermilion for the south, white for the west, green for the north.
{
  const M=HOME_MORE,art=M.art,FR=M.frames,PACE=M.pace,GLOW=M.glow,TOY=M.toy,FILL=M.fill,{sin,cos,PI,round:R,floor:F,abs,hypot:hyp,max,min,sqrt,atan2}=Math;
  const{fill,poly,dots,air,tube,twinkle,flame,rnd}=M.tools,{smo,md,dith,ramp,persp}=M.pat;
  const LQ=['#0e0b18','#1f1b30','#39334f','#7b7399'],GD=['#6e4414','#b07a20','#e2b248','#ffeeb0'],AZ=['#0b3f94','#1c86e4','#62ccff','#dcf9ff'],VM=['#8c1418','#e2371c','#ff8038','#ffd890'],WT=['#8390bc','#c4d0ec','#f2f6ff','#ffffff'],GN=['#063a30','#0f7a58','#38cc8c','#c0ffd8'],RL=['#4a0e1a','#86202a','#bc3a34','#f0806a'];
  const FOUR=[AZ,VM,WT,GN];
  // a smooth line through points of any length, s places for each step
  const curve=(P,s=6)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)];for(let k=0;k<s;k++){const t=k/s;o.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(P[P.length-1]);return o};
  // a long body through points [x,y,r]: paint(i,v,t) with i along it, v from the back (-1) to the belly (1), t the light 0-3
  const body=(S,P,r,sep=1,paint)=>{const m=new Map(),n=P.length;for(let i=0;i<n;i++){const[x,y,w]=P[i],a=P[max(0,i-1)],b=P[min(n-1,i+1)],h=atan2(b[1]-a[1],b[0]-a[0]),c=cos(h),s=sin(h);
      for(let Y=F(y-w);Y<=y+w+1;Y++)for(let X=F(x-w);X<=x+w+1;X++){const dx=X-x,dy=Y-y,d=hyp(dx,dy)/w;if(d>1)continue;const l=-(dx*.5+dy*.8)/w,t=l>.5?3:l>-.15?2:l>-.65?1:0,v=(-dx*s+dy*c)/w;m.set(X+','+Y,[X,Y,paint&&paint(i,v,t,X,Y)||r[t]])}}return S.part([...m.values()],sep)};

  // ================= the four beasts, painted about (x,y), z times 11 pixels to each side. r: their colours; p moves them, 0 to 1
  const BEAST=[
    // the azure dragon, climbing
    (S,x,y,z,r,p=0)=>{const w=a=>sin(p*2*PI+a)*.5*z,P=curve([[7,15,.5],[2,14,1.3],[-5,11,1.9],[-8,6,2.3],[-4,2,2.5],[3,0,2.6],[8,-4,2.6],[6,-9,2.4],[0,-10.4,2.2]].map(([a,b,c],i)=>[x+a*z+w(i),y+b*z,max(.7,c*z)]),R(5*z));
      for(let i=R(6*z);i<P.length-2;i+=R(4.4*z)){const[a,b,c]=P[i],q=P[i+2],h=atan2(q[1]-b,q[0]-a)-PI/2;S.shard(a+cos(h)*c*.6,b+sin(h)*c*.6,3.6*z,2.6*z,h*180/PI-40,[r[1],r[2],r[3],r[3]],1)}
      body(S,P,r,1,(i,v)=>v>.4?r[3]:i%R(4*z)===0?r[0]:null);
      for(const[a,b,c,d]of[[-6,3,-10,0],[6,-1,10.6,2],[-5,10,-9.4,14]]){S.limb([x+a*z,y+b*z],[x+c*z,y+d*z],1.8*z,1.2*z,r,1);dots(S,r[3],[x+c*z-1,y+d*z],[x+c*z,y+d*z+1],[x+c*z+1,y+d*z])}
      const X=R(x-1*z),Y=R(y-10.6*z);S.blob([[X-3*z,Y,3.6*z,3*z,r]],1).blob([[X-7*z,Y+.8*z,3.2*z,2*z,r]]);S.limb([X-1*z,Y-2*z],[X+3.4*z,Y-5*z],1.4*z,1,GD,1).limb([X-3*z,Y-2.4*z],[X-.4*z,Y-6*z],1.4*z,1,GD,1);dots(S,'#1a1020',[X-4*z,Y-1],[X-4*z-1,Y-1]);dots(S,'#ffffff',[X-4*z-1,Y-1]);dots(S,r[0],...Array.from({length:R(5*z)},(_,i)=>[X-9*z+i,Y+1.6*z]));
      S.part(curve([[X-9*z,Y,1],[X-12*z,Y-2*z+w(1),1],[X-11*z,Y-5*z+w(2),1]],5).map(q=>[q[0],q[1],r[3]]))},
    // the vermilion bird, wings up
    (S,x,y,z,r,p=0)=>{const k=sin(p*2*PI)*7;
      for(const[a,l,q]of[[96,17,-5],[74,16,4],[118,15,-4]]){const P=curve([[0,3,1.4],[cos(a*PI/180)*l*.5+q*.2,3+sin(a*PI/180)*l*.45,1.2],[cos(a*PI/180)*l*.7+q*.7+k*.1,3+sin(a*PI/180)*l*.75,1.3],[cos(a*PI/180)*l*.6+q,3+sin(a*PI/180)*l*.86,.7]].map(([a,b,c])=>[x+a*z,y+b*z,max(.7,c*z)]),R(5*z));body(S,P,r,1);const e=P[R(P.length*.72)];S.blob([[e[0],e[1],1.9*z,1.9*z,GD]],1);dots(S,AZ[2],[e[0],e[1]])}
      for(const s of[-1,1])for(const[a,l]of[[8,9],[-12,12],[-31,14],[-49,14.4],[-66,13],[-82,10]])S.shard(x+s*2*z,y,l*z,4.2*z,s>0?a-k:180-a+k,a<-20?r:[r[0],r[1],r[2],r[3]],1);
      S.blob([[x,y+1*z,3*z,4*z,r]],1);S.limb([x,y-1*z],[x-1*z,y-8*z],2.6*z,2*z,r,1).blob([[x-1.4*z,y-9*z,2.6*z,2.2*z,r]],1);S.shard(x-3*z,y-9*z,3.4*z,2.2*z,170,GD,1);dots(S,'#1a1020',[x-2*z,y-9.4*z]);for(const a of[-60,-85,-35])S.limb([x-.6*z,y-10.6*z],[x-.6*z+cos(a*PI/180)*4*z,y-10.6*z+sin(a*PI/180)*4*z],1.2*z,1,GD,1)},
    // the white tiger, seated
    (S,x,y,z,r,p=0)=>{const w=sin(p*2*PI)*1.4*z,K='#241e34',st=(...l)=>{for(const[a,b,c,d]of l)S.limb([x+a*z,y+b*z],[x+c*z,y+d*z],1.3*z,.8*z,[K,K,K,K])};
      body(S,curve([[6,13,1.6],[11,11,1.6],[11.6,5,1.5],[8.6,1,1.4],[10.6,-3+w/z,1.5]].map(([a,b,c])=>[x+a*z,y+b*z,c*z]),R(5*z)),r,1,i=>i%R(5*z)<z*1.4?K:null);
      S.blob([[x+1*z,y+8*z,7*z,7*z,r],[x-1*z,y+3*z,6*z,6*z,r]],1);st([5,3,7,4.6],[6,6.6,3.6,7],[6.8,9.6,4,9.4]);
      for(const a of[-4,1.6])S.limb([x+a*z,y+6*z],[x+a*z-.6*z,y+14*z],3.4*z,3.4*z,r,1).blob([[x+a*z-1.2*z,y+14.4*z,2.6*z,1.6*z,r]],1);
      for(const s of[-1,1])S.blob([[x-1*z+s*5*z,y-9*z,2.2*z,2.4*z,r]],1).blob([[x-1*z+s*5*z,y-8.6*z,1*z,1.2*z,VM.map(()=>'#f0a0a0')]]);
      S.blob([[x-1*z,y-4.4*z,7*z,5.8*z,r]],1);st([-1,-9.6,-1,-7.4],[-3,-9,-2.4,-7.6],[1,-9,.4,-7.6],[-7.6,-3.6,-5.6,-3.4],[-7.2,-1.6,-5.4,-2],[5.6,-3.6,3.6,-3.4],[5.2,-1.6,3.4,-2]);
      for(const s of[-1,1])S.limb([x-1*z+s*2*z,y-4.6*z],[x-1*z+s*4*z,y-5.4*z],1.3*z,1.1*z,[K,K,K,K]),dots(S,AZ[2],[x-1*z+s*3*z,y-4.4*z]);
      S.blob([[x-1*z,y-1.4*z,2.4*z,1.6*z,WT]]);dots(S,'#e06a70',[x-1*z,y-2.4*z],[x-1*z-1,y-2.4*z]);dots(S,K,[x-1*z,y-1.2*z],[x-1*z-1,y-.4*z],[x-1*z+1,y-.4*z])},
    // the black tortoise and its snake
    (S,x,y,z,r,p=0)=>{const w=sin(p*2*PI)*.8*z,sn=[AZ[0],AZ[1],AZ[2],AZ[3]];
      body(S,curve([[-9,7,1],[-10.6,0,1.4],[-8,-7,1.6],[-1,-10,1.6],[5,-8,1.6],[7.6,-10.6+w/z,1.5]].map(([a,b,c])=>[x+a*z,y+b*z,c*z]),R(5*z)),sn,1,i=>i%R(6*z)<z?sn[0]:null);
      for(const[a,b]of[[-6,11],[5,11.6]])S.limb([x+a*z,y+8*z],[x+a*z,y+b*z],3.6*z,3.6*z,r,1);
      S.limb([x+7*z,y+6*z],[x+10*z,y+3.6*z],3.4*z,3.4*z,r,1).blob([[x+10.4*z,y+2.6*z,3*z,2.6*z,r]],1);dots(S,'#1a1020',[x+11*z,y+2*z]);dots(S,'#ffffff',[x+11*z-1,y+2*z]);
      fill(S,x-10*z,y-5*z,x+9*z,y+10*z,(X,Y)=>{const a=(X-x+.6*z)/(8.6*z),b=(Y-y-4*z)/(6.6*z);if(a*a+b*b>1||b>.82)return null;let m=99,n=99;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const D=hyp(a*8.6-(i+(j&1?.5:0))*5.4,b*6.6-j*4.6);if(D<m){n=m;m=D}else if(D<n)n=D}const l=-a*.5-b*.8;return b>.66?GD[a<0?3:2]:(n-m)*z<1.1?r[3]:r[l>.45?2:l>-.2?1:0]},1);
      body(S,curve([[-8.6,5,1.4],[-3,7,1.5],[2,4,1.5],[4,-2,1.4],[3,-6,1.2]].map(([a,b,c])=>[x+a*z,y+b*z,c*z]),R(5*z)),sn,1,i=>i%R(6*z)<z?sn[0]:null);
      const X=x+7.8*z,Y=y-10.8*z+w;S.blob([[X,Y,2.6*z,2*z,sn]],1);dots(S,'#1a1020',[X+.8*z,Y-.4]);dots(S,'#ff5a6a',[X+3.2*z,Y+.6*z],[X+4*z,Y+.2*z])},
  ];

  // ================= the wall: an open hall. Four war banners hang between red pillars, and beyond them stone peaks stand in the morning mist
  const still=(w,h,draw)=>{let g;return(x,y)=>{if(!g){const S=pxSheet(w,h);draw(S);g=S.done()}const r=g[y];return r&&r[x]||null}};
  const CLOTH=[['#08285e','#0f4796','#1a68c4'],['#6e1016','#a8221c','#d43c24'],['#7480a8','#a0accc','#c6d0e6'],['#052822','#0b4a3c','#14705a']];
  const banner=CLOTH.map((C,k)=>still(28,58,S=>{const X=14;
    fill(S,X-11,3,X+11,52,(x,y)=>{const u=abs(x-X),low=51-abs(u-5.5)*1.1-(u>10?2:0);if(y>low+0)return null;if(u>10||y>low-2||y<5)return GD[x<X?3:2];if(u>8.6||y>low-3.4||y<6)return GD[0];return C[sin((x-X)*.62+sin(y/11)*.8+1)>.35?2:sin((x-X)*.62+sin(y/11)*.8+1)>-.5?1:0]},1);
    for(let i=-10;i<=10;i+=2){const u=abs(i),low=51-abs(u-5.5)*1.1;S.part([[X+i,low+1,GD[2]],[X+i,low+2,GD[1]]])}
    S.limb([X-12,3],[X+12,3],3,3,LQ,1).blob([[X-12,3,1.8,1.8,GD],[X+12,3,1.8,1.8,GD]],1);
    BEAST[k](S,X,26,.82,k===2?['#5c4a78','#b0b8d8','#f4f6ff','#ffffff']:k===3?['#0a5a44','#22a474','#6ce8b0','#e0ffe8']:k===0?['#1470c0','#48b4f4','#a4e6ff','#ffffff']:['#c8420e','#ff8a2a','#ffc850','#fff4c0'])}));
  const peak=(X,c,w,h)=>{const u=abs(X-c)/w;return u>1?0:h*Math.pow(1-u,.62)*(1+.05*sin(X*1.7))};
  M.view.guardwall=1;FILL.guardwall=(x,y)=>{const X=x-480,i=md(X+94,188)-94,a=abs(i);
    // the beam: gold clouds on black, with a row of small brackets under it
    if(y<11){if(y<1||y===8)return GD[2];if(y===1||y===7)return GD[0];if(y>8)return md(X,9)<5?(y===9?GD[1]:GD[0]):'#120e1e';const m=md(X,18)-9,q=hyp(m,(y-7)*1.3);return abs(q-3)<.7||abs(q-6)<.7&&y<6?GD[y<4?3:2]:LQ[y<3?2:1]}
    // pillars of red lacquer with gold rings
    for(const c of[-94,-47,47,94]){const u=i-c;if(abs(u)<=7){const cap=y<17?1.5:y>64&&y<74?1.5:0,w=5.5+cap;if(abs(u)<w){const v=u/w;if(cap)return y===16||y===65||y===73?GD[0]:GD[v<-.4?3:v<.35?2:1];if(y===22||y===24||y===58||y===60)return GD[v<-.3?3:v<.4?2:1];if(y===23||y===59)return[AZ,VM,WT,GN][c<0?(c<-60?2:0):c>60?1:3][2];return y>74?LQ[v<-.6?2:v<-.2?3:v<.3?2:1]:RL[v<-.7?1:v<-.25?3:v<.25?2:v<.7?1:0]}if(abs(u)<w+1)return'#120e1e'}}
    if(y>=11&&y<68)for(const[c,k]of[[-71,2],[-26,0],[26,1],[71,3]]){const q=i-c+14;if(q>=0&&q<28){const b=banner[k](q,y-10);if(b)return b}}
    // the low wall under the opening: calm black panels, a thin gold line
    if(y>=66){if(y<72)return[GD[3],GD[2],GD[0],LQ[2],LQ[1],'#17132a'][y-66];const p=min(41-min(a,99)<0?abs(min(abs(a-47),abs(a-94)))-6:41-a,y-76);const t=smo(X/16,y/9,811);if(p<0)return'#2a2444';if(p<1)return GD[1];if(p<2)return'#1c182e';if(p===4&&y<170)return'#4c4270';return t>.62?'#3a3260':t<.36?'#2f2850':'#352d58'}
    // the sky, a great pale moon, and the peaks one behind another
    const hz=66,n=smo(X/13,y/5,821);let c=ramp(['#1a2358','#263a7e','#3c5ca8','#6c88c8','#a8b4dc','#ecd4c8','#ffe6b8'],(y-10)/56,x,y,1);
    {const r=hyp(i,y-28);if(r<10.5)c=r<9.6&&smo(X/4+3,y/4,822)>.6?'#f0e6d0':i+y-28<-7?'#ffffff':'#fff6dc';else if(r<12.5)c=(x+y)%2?'#c4cce8':c}
    for(const[a0,sp,h,col,lit]of[[9,31,34,'#6a86bc','#94acd8'],[24,37,30,'#3e5a94','#6484bc'],[2,47,24,'#1f3466','#3c5890']]){const j=F((X+a0)/sp),v=rnd(j,sp,823),H=peak(X+a0,j*sp+sp/2+v*6-3,sp*(.34+v*.14),h*(.62+v*.5)),e=y-(hz-H);if(H>1&&e>=0){const mist=y>hz-7-n*7&&(x+y)%2===0||y>hz-3-n*4;c=mist?'#dce4f4':e<1.2?lit:rnd(F(X/2),F(y/4),824)>.72&&e>3?lit:col}}
    if(n>.66&&y>34&&y<58&&a>14)return'#e8ecf8';return c};

  // ================= the floor: black stone polished like water, one great compass of gold in it
  FILL.guardfloor=(x,y,d)=>{const p=persp(x,d),U=p.u,W=(p.v-4.5)*.92,r=hyp(U,W),t=atan2(W,U),g=max(p.pu,p.pv*.9);
    if(d<3)return d<1?GD[3]:d<2?GD[2]:GD[0];
    if(abs(r-2.75)<max(.035,g*.55))return GD[2];if(abs(r-2.98)<max(.02,g*.42))return GD[1];
    // four long points, each with a stone in its own colour, and four short ones
    for(let k=0;k<4;k++){const a=k*PI/2,q=r*cos(t-a),e=abs(r*sin(t-a)),L=1.05*(1-abs(q-3.95)/1.05);if(q>2.98&&q<5){const s=hyp(q-3.75,e*1.2);if(s<.24)return FOUR[[0,3,2,1][k]][s<.12?3:2];if(s<.33)return GD[1];if(e<L*.3)return r*sin(t-a)>0?GD[1]:GD[2]}const b=a+PI/4,Q=r*cos(t-b),E=abs(r*sin(t-b));if(Q>2.98&&Q<3.8&&E<(3.8-Q)*.22)return GD[1]}
    const c=F(U/1.5+50.5),q=F(p.v/1.5+20),i=U/1.5+50.5-c,j=p.v/1.5+20-q,n=smo(U*1.6+c*7,p.v*2+q*3,831),v=rnd(c,q,832);
    if(i<p.pu*.6||j<p.pv*.5)return'#1b1730';if(i<p.pu*1.3||j<p.pv*1.1)return'#4a4270';
    const sh=md(x*.6+d*1.2,150);if(sh<5)return'#413a62';return ramp(['#28223e','#2e2848','#363056','#3e3762'],.25+v*.4+(n-.5)*.5,x,d,.5)};

  // ================= the throne: black lacquer steps, a gold back like a gate, the azure dragon round one side, the white tiger lying along the other
  FR.guardthrone=6;PACE.guardthrone=5;TOY.guardthrone='drum';GLOW.guardthrone={c:['#a8e4ff','#fff0c8','#ffffff','#fff0c8'],y:62,r:58};
  art.guardthrone=[120,110,(S,X,G,room,K)=>{const{box}=K,f=K.f,a=f/6*2*PI,br=sin(a);
    // steps
    S.part(box(X-54,G-7,109,8,LQ),1).part(box(X-54,G-7,109,2,GD));S.part(box(X-46,G-14,93,8,LQ),1).part(box(X-46,G-14,93,2,GD));
    for(let i=-4;i<=4;i++)S.part([[X+i*11,G-3,GD[2]],[X+i*11-1,G-3,GD[1]],[X+i*11+1,G-3,GD[1]],[X+i*11,G-4,GD[3]]]);
    // the back: a gold gate, a dark sky inside it with the four lights round a pearl
    const back=(x,y,m)=>{const u=abs(x-X),t=G-94+u*u*.022+m;return y>=t&&u<=30-m*1.2-(y<G-60?0:(y-G+60)*.05)};
    fill(S,X-32,G-98,X+32,G-14,(x,y)=>{if(!back(x,y,0))return null;if(!back(x,y,1.5))return GD[x<X?3:1];if(!back(x,y,4))return md(x+y*2,7)<2?GD[3]:GD[x<X?2:1];if(!back(x,y,5.4))return GD[0];
      const r=hyp(x-X,y-G+64);if(r<17){const q=md(atan2(y-G+64,x-X)/(PI/2)+.5,4)|0;if(r>14.4)return GD[r>16?1:3];const w=md(r*1.1-f*1.0+q*1.5,6);return w<1.2&&r>7?FOUR[[0,1,2,3][q]][2]:w<2.2&&r>7?FOUR[q][1]:LQ[0]}
      return smo(x/5,y/3,841)>.68?LQ[2]:LQ[1]},1);
    S.blob([[X,G-64,5.6,5.6,['#c8a45c','#fff0c0','#ffffff','#ffffff']]],1);
    // the crown of the back: a flame of gold, four stones
    for(const[d,h,c]of[[-22,8,2],[-11,11,0],[11,11,1],[22,8,3]]){const y=G-93+d*d*.022;S.shard(X+d,y+3,h,6,-90+d*.9,GD,1);S.blob([[X+d,y+1,1.8,1.8,FOUR[c]]],1)}
    S.shard(X,G-90,16,9,-90,GD,1);S.blob([[X,G-94,2.8,2.8,md(f,6)<3?WT:['#e2b248','#ffeeb0','#ffffff','#ffffff']]],1);
    // the seat: red silk, gold edge
    S.part(box(X-32,G-34,65,20,LQ),1).part(box(X-32,G-34,65,2,GD)).part(box(X-32,G-17,65,2,GD));
    fill(S,X-27,G-41,X+27,G-34,(x,y)=>{const u=abs(x-X)/27.5,v=(y-G+38)/4;return u**4+v*v>1.1?null:y<G-39?'#ff6a48':y>G-36?'#8c1418':md(x-X,13)===0?'#a81e1c':'#d03324'},1);
    for(let i=-2;i<=2;i++)S.blob([[X+i*12,G-25,2.6,2.6,FOUR[md(i,4)]]],1);
    // the tiger: along the right side, its head the end of the arm
    const wt=['#7c86b4','#b8c4e4','#eef2ff','#ffffff'],Q='#241e34';
    body(S,curve([[X+38,G-16,2.6],[X+50,G-22,2.6],[X+52,G-34,2.4],[X+47,G-44+br,2.2],[X+51,G-53+br*2,2.2]],9),wt,1,i=>i%8<2?Q:null);
    S.blob([[X+41,G-26,9.4,11,wt],[X+38,G-36,8,8,wt]],1);for(const[x0,y0,x1,y1]of[[47,-34,43,-33],[49,-29,44,-28],[49,-23,44,-23],[45,-40,41,-38]])S.limb([X+x0,G+y0],[X+x1,G+y1],1.8,1,[Q,Q,Q,Q]);
    S.limb([X+36,G-30],[X+33,G-17],6,6,wt,1).blob([[X+32,G-15.4,4.6,2.8,wt]],1);S.limb([X+44,G-24],[X+45,G-17],6,6,wt,1).blob([[X+44,G-15.4,4.6,2.8,wt]],1);
    {const x=X+35,y=G-46+(br>.5?1:0);for(const s of[-1,1])S.blob([[x+s*7,y-7.4,3.2,3.4,wt]],1).blob([[x+s*7,y-7,1.5,1.7,['#f0a0a0','#f0a0a0','#ffb8b0','#ffb8b0']]]);S.blob([[x,y,10,8.4,wt]],1);
      for(const[a0,b0,a1,b1]of[[0,-8,0,-4.6],[-3,-7.4,-2,-5],[3,-7.4,2,-5],[-9.4,0,-6.4,.4],[-9,3,-6,2.6],[9.4,0,6.4,.4],[9,3,6,2.6]])S.limb([x+a0,y+b0],[x+a1,y+b1],1.7,1,[Q,Q,Q,Q]);
      for(const s of[-1,1]){S.limb([x+s*2.4,y-.4],[x+s*5.6,y-2.4],1.6,1.4,[Q,Q,Q,Q]);dots(S,f===2?'#ffffff':AZ[2],[x+s*3,y+.6],[x+s*4,y+.6]);dots(S,'#ffffff',[x+s*4,y+1])}
      S.blob([[x,y+4.4,4,2.8,WT]]);dots(S,'#e0586a',[x-1,y+2.6],[x,y+2.6],[x+1,y+2.6],[x,y+3.4]);dots(S,Q,[x,y+4.6],[x-1,y+5.4],[x-2,y+5.4],[x+1,y+5.4],[x+2,y+5.4])}
    // the dragon: up the left side, over the shoulder of the back, its head the other arm
    const w=(k,n=1)=>sin(a+k)*n,P=curve([[X-30,G-12,1],[X-42,G-11,2.6],[X-52,G-17,3.8],[X-50,G-28,4.6],[X-40,G-34,5],[X-34,G-44,5],[X-40+w(1,.6),G-56,5],[X-50+w(2,.6),G-62,5],[X-53+w(2,.6),G-73,4.8],[X-45,G-82+w(3,.6),4.6],[X-35,G-79+w(3,.6),4.2],[X-32,G-70,3.8]],14);
    for(let i=20;i<P.length-14;i+=8){const[x,y,r]=P[i],q=P[i+2],h=atan2(q[1]-y,q[0]-x)-PI/2;S.shard(x+cos(h)*r*.7,y+sin(h)*r*.7,6,4.4,h*180/PI-35+w(i,6),[AZ[1],AZ[2],AZ[3],'#ffffff'],1)}
    body(S,P,AZ,1,(i,v,t)=>v>.48?(i%6<1?GD[1]:GD[t>1?3:2]):md(i-abs(v+.1)*4,7)<1.3?AZ[max(0,t-2)]:md(i-f*(P.length/6),P.length)<5?AZ[3]:null);
    for(const[i,dx,dy]of[[70,-9,4],[42,9,7]]){const[x,y]=P[i],e=[x+dx,y+dy];S.limb([x,y],e,4,3.4,AZ,1);for(const[c,d]of[[-3,1],[0,3],[3,1]])S.limb(e,[e[0]+c,e[1]+d],1.6,1,GD,1)}
    {const x=X-36,y=G-61+w(0,.7);for(const[c,l]of[[-112,11],[-150,12],[170,11],[-80,8]])S.shard(x-1,y-1,l,5,c+w(l,5),[AZ[1],AZ[2],AZ[3],'#ffffff'],1);
      S.map([
        '.hh.......................',
        '.gHhh.....hh..............',
        '..gghHh...gHh.............',
        '....gghHh..ghH............',
        '......gghHh.ghHh..........',
        '...4....ggh44gh4......44..',
        '...344..44455554.....4554.',
        '....33444433333554..445n4.',
        '.44..34443qqqqq35544444444',
        '..3444443qqeEEq33444444443',
        '...33444332qqEq33333333332',
        '....3443322222233322222222',
        '.43333332WrrWrrWrrWrrWrW..',
        '..3223332rrrrRRrrrrrr.....',
        '...2.3322rrrRRRRrrrrr.....',
        '.43333322WrrrrWrrWrrW.....',
        '..3..23332222222222233....',
        '......2333344444443332....',
        '.......22233333333322.....',
        '..........4..3..4.........'],{h:GD[3],H:'#ffffff',g:GD[1],5:'#ffffff',4:AZ[3],3:AZ[2],2:AZ[1],n:'#0a1c50',q:'#0a1c50',e:'#ffb82e',E:f===2?'#ffffff':'#fff29a',W:'#ffffff',r:'#5a1024',R:'#e04858'},R(x-8),R(y-13),1);
      for(const[k,l]of[[1,9],[2,12]]){const c=curve([[x+15,y-3+k],[x+20,y+k*3-3-w(k,1)],[x+16+k*2,y+l+w(k+1,1.4)]],6);S.part(c.map(q=>[q[0],q[1],k<2?'#ffffff':AZ[3]]),1)}}
    [[-56,-92],[54,-66],[-14,-104],[20,-101]].forEach(([x,y],i)=>twinkle(S,X+x,G+y,md(f+i*2,6)>2?0:md(f+i*2,6),FOUR[i][2]))}];

  // ================= the lamp: four braziers on black posts, and in each the fire of one guardian
  FR.fourflames=6;PACE.fourflames=3;TOY.fourflames='zap';GLOW.fourflames={c:['#8adcff','#ffb070','#ffffff','#90f0c0'],y:64,r:62};
  art.fourflames=[96,104,(S,X,G,room,K)=>{const{box}=K,f=K.f;
    S.part(box(X-42,G-5,85,6,LQ),1).part(box(X-42,G-5,85,2,GD));for(const s of[-1,1])S.blob([[X+s*40,G-1,3.6,2.6,GD]],1);
    [[-13,64,0,24],[14,56,2,22],[-33,38,3,20],[34,34,1,20]].forEach(([d,h,k,fh],i)=>{const x=X+d,c=FOUR[k],y=G-h;
      S.part(box(x-5,G-9,11,5,LQ),1).part(box(x-5,G-9,11,1,GD));S.limb([x,G-8],[x,y+8],3.6,3,LQ,1);for(const t of[.3,.66])S.part(box(x-2,R(G-8-(h-16)*t),5,3,GD),1);
      for(const s of[-1,1])S.limb([x+s*2,y+15],[x+s*8,y+6],2,1.6,GD,1);
      // the light on the post, the fire, the bowl in front of it
      flame(S,x+.5,y+2,17,fh,f,6,i*1.7,k===2?['#90a4dc','#c8d8ff','#f2f8ff','#ffffff']:[c[0],c[1],c[2],c[3]]);flame(S,x-3,y+2,8,fh*.55,f,6,i*1.7+2,[c[1],c[2],c[3],'#ffffff']);
      fill(S,x-10,y,x+10,y+8,(a,b)=>{const u=abs(a-x),v=b-y,wd=10-v*v*.12;return u>wd?null:v<1?GD[3]:v<2?GD[a<x?2:1]:v===4&&md(a-x,4)<2?c[2]:LQ[a<x-5?3:a<x?2:a<x+5?1:0]},1);S.blob([[x,y+5,2.2,2.2,c]],1);
      const q=md(f+i*2,6)/6;S.part([[x+sin(q*6+i)*5,y-fh-1-q*7,c[3]],[x+4-sin(q*5+i)*4,y-fh+5-q*8,c[2]]],0)})}];

  // ================= the statue: a tiger of white stone that is not quite stone
  FR.tigerstatue=8;PACE.tigerstatue=5;TOY.tigerstatue='drum';GLOW.tigerstatue={c:'#a4e4ff',y:58,r:40};
  art.tigerstatue=[84,102,(S,X,G,room,K)=>{const{box}=K,f=K.f,a=f/8*2*PI,b=sin(a)*.9,open=f>2?1:0,Q='#38325a',wt=['#7480ac','#acb8dc','#e6ecfc','#ffffff'];
    S.part(box(X-32,G-6,65,7,LQ),1).part(box(X-32,G-6,65,2,GD));S.part(box(X-27,G-19,55,14,LQ),1).part(box(X-27,G-19,55,2,GD)).part(box(X-27,G-8,55,2,GD));
    for(let i=-2;i<=2;i++)S.part([[0,-1],[-1,0],[0,0],[1,0],[0,1]].map(([p,q])=>[X+i*10+p,G-13+q,p||q?GD[q<0?3:1]:WT[2]]));
    const st=(...l)=>{for(const[p,q,r,s]of l)S.limb([X+p,G+q],[X+r,G+s],2.4,1,[Q,Q,Q,Q])};
    // the tail, the haunch, the chest that breathes
    body(S,curve([[X+16,G-23,3.4],[X+28,G-25,3.4],[X+32,G-36,3.2],[X+27,G-46,3],[X+30+sin(a)*2,G-57+cos(a),3]],9),wt,1,i=>i%9<2?Q:null);
    S.blob([[X+10,G-32,14,13,wt]],1);S.blob([[X-1,G-43-b*.5,14+b*.6,15+b*.6,wt]],1);st([22,-38,16,-36],[24,-31,17,-30],[22,-25,16,-26],[12,-50,8,-47],[13,-44,8,-42]);
    S.blob([[X+15,G-21.5,8,3.4,wt]],1);
    for(const x of[-9,5]){S.limb([X+x,G-42],[X+x-1,G-24],8.6,8,wt,1).blob([[X+x-2,G-22,6,3.8,wt]],1);dots(S,Q,[X+x-4,G-20],[X+x-1,G-20]);st([x+4,-37,x,-36],[x+4,-32,x,-31])}
    S.blob([[X-2,G-44-b*.4,7,6.4,WT]]);
    // the collar: gold, with four small stones
    S.part(Array.from({length:23},(_,i)=>{const u=i-11;return[[X-2+u,R(G-50-u*u*.035-b*.4),GD[u<-3?3:u<5?2:1]],[X-2+u,R(G-49-u*u*.035-b*.4),GD[0]]]}).flat(),1);S.blob([[X-2,G-47-b*.4,2.8,2.8,AZ]],1);
    const x=X-2,y=R(G-63-b);
    for(const s of[-1,1])S.blob([[x+s*11,y-11,4.8,5,wt]],1).blob([[x+s*11,y-10.4,2.4,2.8,['#8c7ab0','#b49ccc','#d4bce0','#d4bce0']]]);
    S.blob([[x,y,15.4,13,wt]],1).blob([[x-12,y+5,4,4.6,wt],[x+12,y+5,4,4.6,wt]]);
    for(const[p,q,r,s]of[[0,-12.6,0,-7],[-5,-12,-3.6,-8],[5,-12,3.6,-8],[-14.6,-2,-10,-1],[-15,2.6,-10.6,2.6],[14.6,-2,10,-1],[15,2.6,10.6,2.6],[-13,7,-9.6,6],[13,7,9.6,6]])S.limb([x+p,y+q],[x+r,y+s],2.4,1,[Q,Q,Q,Q]);dots(S,Q,[x-3,y-7],[x-2,y-7],[x+2,y-7],[x+3,y-7],[x-1,y-5],[x+1,y-5],[x,y-5]);
    for(const s of[-1,1]){S.limb([x+s*3,y-1.4],[x+s*9,y-4],2,1.6,[Q,Q,Q,Q]);if(open){['kkkkkkk','kaWWaak','kAWaaAk','.kAAAk.','..kkk..'].forEach((r,j)=>S.part([...r].flatMap((c,i)=>c==='.'?[]:[[x+(s<0?-9:3)+i,y-1+j,{k:Q,a:AZ[2],A:AZ[1],W:'#ffffff'}[c]]])));}else S.part([4,5,6,7,8].map(i=>[x+s*i,y+(i===4||i===8?0:1),Q]))}
    S.blob([[x-3,y+6,4.4,3.6,WT],[x+3,y+6,4.4,3.6,WT]]);dots(S,'#e0687c',[x-2,y+2.6],[x-1,y+2.6],[x,y+2.6],[x+1,y+2.6],[x+2,y+2.6],[x-1,y+3.6],[x,y+3.6],[x+1,y+3.6]);dots(S,Q,[x,y+5],[x,y+6],[x-1,y+7],[x-2,y+7],[x-3,y+6.6],[x+1,y+7],[x+2,y+7],[x+3,y+6.6]);dots(S,'#8c98c4',[x-5,y+5],[x-4,y+7],[x+5,y+5],[x+4,y+7]);
    // light drifts from the eyes when they are open
    if(open)air(S,[[x+10,y-1],[x+11,y-2],[x+12,y-2-f%2],[x+14,y-3-f%2],[x+16,y-4],[x+18,y-6+f%3]].slice(0,2+f%5).map(([p,q],i)=>[p,q,i<2?'#ffffff':AZ[2]]))}];

  // ================= the screen: four leaves of gold, a guardian painted on each. When nobody looks, they move
  FR.guardscreen=8;PACE.guardscreen=5;TOY.guardscreen='gold';GLOW.guardscreen={c:'#ffe6a0',y:32,r:44};
  art.guardscreen=[114,66,(S,X,G,room,K)=>{const f=K.f;
    [0,2,1,3].forEach((k,i)=>{const x0=X-54+i*27,sk=i%2?-1:1;
      fill(S,x0,G-61,x0+26,G,(x,y)=>{const u=x-x0,o=R((sk>0?u:26-u)*.12),t=y-(G-61)-o,b=G-y-(3-o);if(t<0||b<0)return null;if(u<1||u>25||t<1||b<1)return LQ[t<1||u<1?3:1];if(u<3||u>23||t<3||b<3)return LQ[1];if(u<4||u>22||t<4||b<4)return GD[1];
        const leaf=md(x-x0,10)===4||md(t,10)===3,n=smo(x/7+k*9,y/4,851),dark=sk<0;if(n>.7)return dark?'#f0d488':'#fff2bc';if(b<13&&n>.36+b*.02)return dark?'#d8a850':'#ecc468';return leaf?(dark?'#c08c30':'#d8a640'):dark?'#cc9a3c':'#e6b850'},1);
      const on=(f>>1)===i,c=[['#0b3f94','#1c86e4','#4cb4f4','#dcf9ff'],['#8c1418','#d8301c','#f8682c','#ffe29a'],['#6c78a8','#c4d0ec','#f6f8ff','#ffffff'],['#042a24','#0c5e46','#1f9a6c','#a4f4cc']][k];
      BEAST[k](S,x0+(k===2?12:13),G-31+(k===2?1:0),k===1?.74:.82,c,on?.25+(f%2)*.5:0);if(on)twinkle(S,x0+(k%2?6:20),G-50,f%2+1,FOUR[k][3])});
    for(let i=1;i<4;i++)for(const y of[-48,-14])S.part([[X-55+i*27,G+y,GD[3]],[X-54+i*27,G+y,GD[1]],[X-55+i*27,G+y+1,GD[2]],[X-54+i*27,G+y+1,GD[0]]])}];

  // ================= from the ceiling: the vermilion bird, gliding on a thread; now and then it lets a feather fall
  FR.birdmobile=8;PACE.birdmobile=4;TOY.birdmobile='sparkle';GLOW.birdmobile={c:['#ffb060','#ffc878'],y:-26,r:50};
  art.birdmobile=[110,52,(S,X,G,room,K)=>{const f=K.f,a=f/8*2*PI,fl=sin(a),dy=cos(a)*1.4,x=X+6,y=G+25+dy,F1=['#a81a14','#e8401c','#ff7e2e','#ffc65a'],H=['#e8501c','#ff9a34','#ffd86a','#fff8d0'];
    S.part([[X+6,G,GD[2]],[X+7,G,GD[1]],[X+5,G,GD[3]],[X+6,G+1,GD[1]]]);{const o=[];for(let i=2;i<22+dy;i++)o.push([x,G+i,i%5?'#e8d8b0':'#ffffff']);air(S,o,1)}
    // the tail, three long ribbons of fire with an eye at each end
    for(const[l,c,k]of[[40,8,0],[46,1,1],[36,-6,2]]){const P=curve([[x-8,y+2,2.4],[x-l*.4,y+3+c*.4+sin(a+k)*1.2,2.4],[x-l*.75,y+2+c*.8+sin(a+k-1)*2,2],[x-l-3,y+c+sin(a+k-2)*2.4,1.2]],10);body(S,P,F1,1,(i,v,t)=>md(i+f*1.25,10)<2?H[t]:null);const e=P[24];S.blob([[e[0],e[1],3.4,3,H]],1).blob([[e[0],e[1],1.5,1.5,k===1?AZ:GN]])}
    // far wing raised, body, neck, head, then the near wing spread wide below: broad feathers with bright tips
    const fan=(x0,y0,a0,a1,n,L,k,wd,r)=>{for(let i=0;i<n;i++){const q=i/(n-1);S.shard(x0-i*(8/n),y0,L*(1-q*k),wd,a0+(a1-a0)*q,r,1)}};
    fan(x+4,y-1,-62+fl*7,-140+fl*4,6,22,.3,6,[F1[0],F1[1],F1[1],F1[2]]);
    S.limb([x-8,y+2],[x+8,y],7,7,F1,1).limb([x+8,y],[x+17,y-5],5,4.4,F1,1);
    for(const[k,l]of[[-150,9],[-168,10],[-128,7]])S.shard(x+18,y-8,l,3.4,k+fl*6,H,1);
    S.blob([[x+19,y-6.6,4.8,4.2,F1]],1);S.shard(x+22,y-6.4,8,4.4,12,GD,1);dots(S,'#4a0810',[x+20,y-7],[x+19,y-7],[x+20,y-8]);dots(S,'#ffffff',[x+20,y-8]);
    fan(x+6,y+1,88-fl*8,158-fl*5,6,23,.12,7.4,F1);fan(x+6,y,92-fl*8,160-fl*5,4,13,.1,6.4,H);S.blob([[x+4,y,4,3,H]],1);
    // the feathers that fall
    [[-22,0],[14,4]].forEach(([d,o],i)=>{const t=md(f+o,8)/8,px=x+d+sin(t*2*PI)*4,py=G+34+t*13;if(t<.95)air(S,[[px,py,H[3]],[px+1,py,F1[3]],[px-1,py+1,F1[2]],[px,py+1,F1[3]],[px-2,py+1,F1[1]]].filter(q=>q[1]<G+48))})}];

  // ================= a small thing: four stones of light on a stand
  FR.guardorbs=8;PACE.guardorbs=4;TOY.guardorbs='bell';GLOW.guardorbs={c:['#8adcff','#8adcff','#ffb070','#ffb070','#ffffff','#ffffff','#90f0c0','#90f0c0'],y:16,r:22};
  art.guardorbs=[36,36,(S,X,G,room,K)=>{const{box}=K,f=K.f;
    S.part(box(X-6,G-16,13,10,LQ),1).part(box(X-7,G-17,15,2,GD),1);
    const orb=(dx,y,r,i)=>{const on=(f>>1)===i,c=FOUR[i],x=X+dx,h=on?1+f%2:0;S.part(box(x-3,y+r-1,7,2,GD),1);S.blob([[x,y-h,r,r,on?[c[1],c[2],c[3],'#ffffff']:c]],1);dots(S,'#ffffff',[x-2,y-h-2],[x-1,y-h-2],[x-2,y-h-1]);if(on)air(S,[[x-r-2,y-h],[x+r+2,y-h],[x,y-h-r-2],[x-r,y-h-r],[x+r,y-h-r]].map(([p,q])=>[p,q,c[3]]))};
    orb(0,G-22,4.8,3);S.part(box(X-14,G-7,29,4,LQ),1).part(box(X-15,G-8,31,2,GD),1);for(const s of[-1,1])S.limb([X+s*12,G-4],[X+s*14,G],2.6,2.4,GD,1);
    orb(-10,G-13,4.6,2);orb(10,G-13,4.6,0);orb(0,G-12,4.8,1)}];

  // ================= the rug: the round seal of the four guardians
  const seal=still(133,57,S=>{const cx=66,cy=28;
    fill(S,1,1,131,55,(x,y)=>{const X=(x-cx)/64,Y=(y-cy)/26.4,r=hyp(X,Y),t=atan2(Y,X);if(r>1)return null;if(r>.965)return GD[1];if(r>.93)return GD[3];if(r>.8){const k=md(t/(2*PI)*48,1);return r<.825||r>.9?LQ[0]:k<.5?GD[2]:LQ[1]}if(r>.77)return GD[2];if(r<.2)return r>.165?GD[3]:X*.6+Y<0?'#fff8e0':'#ffe2a0';
      const q=md(t/(PI/2)+.5,4),k=F(q),e=min(q-k,1-q+k)*r;if(e<.03)return GD[1];return[['#0c2f6c','#103a80'],['#74161a','#861e1e'],['#8a94bc','#98a2c8'],['#063c30','#0a4a3a']][k][smo(x/5,y/3,861)>.5?1:0]});
    BEAST[0](S,cx+34,cy-1,.94,['#1470c0','#48b4f4','#a4e6ff','#ffffff'],0);BEAST[2](S,cx-33,cy-1,.94,['#5c4a78','#b0b8d8','#f4f6ff','#ffffff'],0);
    BEAST[3](S,cx,cy-13,.62,['#0a5a44','#22a474','#6ce8b0','#e0ffe8'],0);S.map([
      '...............GG...............',
      'Y..............yYG.............Y',
      '.YY.Y.........yYkYG.........Y.YY',
      '.OYYOYY.......OYYy.......YYOYYO.',
      '..OYYOYYYY....OYY....YYYYOYYOY..',
      '..rOOYYOYYYYY.OYY.YYYYYOYYOOr...',
      '....rOOOYYOYYYOYYYYYOYYOOOr.....',
      '......rrOOOOOYOYYOOOOOOrr.......',
      '.........rrrOOOYOOOrrr..........',
      '.............OOOO...............',
      '............OYrOYO..............',
      '..........OYY.OY.YYO............',
      '........OYY...OY...YYO..........',
      '........gG....gG....gG..........'],{G:'#fff4c0',Y:'#ffb844',y:'#ffd878',O:'#ff7a28',r:'#c23a12',k:'#2a0a10',g:'#4cd0ff'},cx-15,cy+7,1)});
  M.rug.compassfour=(u,v)=>seal(R(66+u*63.4),R(28+v*26.2))||GD[1];

  // ================= the air: sparks of the four lights, and long pale rays
  const spark=(c,big)=>(big?['..b..','..a..','bawab','..a..','..b..']:['.a.','awa','.a.']).map(r=>[...r].map(k=>k==='.'?null:k==='w'?'#ffffff':k==='a'?c[2]:c[1]));
  M.airs.guard={way:'rise',n:16,t:260,a:.95,blink:1,back:'rays',ray:['#8fd0ff','#ffa070','#ffffff','#90e8b0'],pics:[spark(AZ,1),spark(VM),spark(WT,1),spark(GN),spark(AZ),spark(VM,1),spark(WT),spark(GN,1)]};
}
