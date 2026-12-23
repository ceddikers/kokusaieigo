'use strict';
// Dreamland (the fourth collection, 12/23): the room. dreamwall, dreamfloor, blanketrug, moonbed, nightlight, dreamcarousel, dreamwindow, babymobile, musicboxsmall.
// A lavender and periwinkle night, cream wool, peach pink, and butter-yellow starlight in everything.
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,WALL=HOME_MORE.fill,{PI,sin,cos,round:R,floor:F,abs,hypot:hyp,max,min,sqrt}=Math;
  const{fill,poly,dots,air,tube,twinkle,rnd}=HOME_MORE.tools,{smo,md,dith,row,persp}=HOME_MORE.pat;
  const PJ=['#40429a','#6a70cc','#969eee','#ccd4ff'],LV=['#5c3f98','#946fd0','#c2a2f2','#ecdcff'],CR=['#c08e94','#eed0c4','#fff2e0','#ffffff'],PK=['#c05a80','#f088a2','#ffb8b8','#ffe2d8'],ST=['#d07c24','#ffbe3c','#ffe27a','#fffad0'],
    MOON=['#e09438','#fcc452','#ffe07c','#fff4b8'],WO=['#a094d4','#cfc8f0','#f4eefc','#ffffff'],CL=['#b48cd4','#dcbcec','#f8e4f6','#ffffff'],C2=['#7c78cc','#a8a6ec','#d4d6ff','#f6f6ff'],DK=['#4c3c74','#6e5a9c','#9480bc','#bcaadc'],BEAR=['#8a5038','#c0804e','#e8b07c','#ffdcae'],BUT=['#c8843c','#f4be60','#ffe09a','#fff6d0'],SKY=['#4a78c0','#7cacec','#b4d6ff','#e6f4ff'],INK='#3a2a62',WOODY=['#8a5a6a','#c08a86','#ecc0a8','#ffe6d0'];
  // a fat five-pointed star standing upright, r to its points; a: turned by a
  const star=(S,x,y,r,sep=1,c=ST,a=0,sq=1)=>fill(S,x-r-1,y-r-1,x+r+1,y+r+1,(i,j)=>{const u=(i-x)/sq,v=j-y,q=hyp(u,v),t=abs(md(Math.atan2(v,u)+PI/2+PI/5-a,2*PI/5)-PI/5)/(PI/5),e=r*(.6+.42*Math.pow(1-t,1.35))-q;if(e<0)return null;const l=-u*.5-v*.8;return e<1.1&&l<-r*.12&&r>4?c[0]:l>r*.36?c[3]:l>-r*.32?c[2]:c[1]},sep);
  // a sleeping face: two closed eyes w apart, cheeks, a small mouth
  const doze=(S,x,y,w=3,happy=0)=>{const o=[];for(const s of[-1,1])for(const[a,b]of happy?[[-1,1],[0,0],[1,1]]:[[-1,0],[0,1],[1,0]])o.push([x+s*w+a,y+b,INK]);o.push([x-w-1,y+3,PK[1]],[x-w,y+3,PK[1]],[x+w,y+3,PK[1]],[x+w+1,y+3,PK[1]],[x,y+3,'#a8502c']);return S.part(o)};
  // a string without an outline of its own
  const thread=(S,x0,y0,x1,y1,c=LV[3])=>{const n=max(1,Math.ceil(max(abs(x1-x0),abs(y1-y0)))),o=[];for(let i=0;i<=n;i++)o.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c]);return air(S,o,1)};
  const Q=[PK,CR,LV,BUT,SKY],patch=(a,b)=>Q[md(a*2+b*3,5)];
  // a small sheep, its middle at (x,y), facing right (s=1) or left; asleep unless up
  const lamb=(S,x,y,s=1,c=WO,f=DK,up=0,k=1)=>{const L=k<.8?[0,1]:[0,1,2];for(const a of[-4,-1,2,5])S.part(L.map(j=>[x+s*a*k,y+4*k+j,f[j>1?0:1]]).concat(L.map(j=>[x+s*a*k+1,y+4*k+j,f[j>1?0:2]])),a===-4?1:0);
    S.blob([[x-4*k*s,y+.6,4.2*k,3.8*k,c],[x-2*k*s,y-2.4*k,3.8*k,3.4*k,c],[x+2*k*s,y-2.4*k,3.8*k,3.4*k,c],[x+3*k*s,y+1,4*k,3.6*k,c],[x,y+1.6*k,4.6*k,3.6*k,c]],1);S.blob([[x-8*k*s,y-.6,1.7*k,1.6*k,c]],1);
    const hx=x+s*7.4*k,hy=y-2.4*k;S.blob([[hx,hy,3.4*k,3.6*k,f],[hx+s*1.6,hy+1.6,2.6*k,2.4*k,f]],1);S.blob([[hx-s*.6,hy-3*k,2.8*k,1.8*k,c]],1);S.limb([hx-s*2.4*k,hy-1],[hx-s*5*k,hy+1],2*k+.2,1.8*k+.2,f,1);
    S.part(up?[[hx+s,hy-1,'#ffffff'],[hx+s,hy,'#ffffff']]:[[hx,hy,'#fff6e0'],[hx+s,hy+1,'#fff6e0'],[hx+2*s,hy,'#fff6e0']]);S.part([[hx,hy+2,PK[1]]]);return S};
  const still=(w,h,draw)=>{let g;return(x,y)=>{if(!g){const S=pxSheet(w,h);draw(S);g=S.done()}const r=g[y];return r&&r[x]||null}};

  // ================= the wall: evening in dreamland. Sheep jump the fence, one after the other, and nobody ever counts them all
  const flock=still(150,64,S=>{
    const G=58;for(const x of[66,73,80,87])S.limb([x,G-14],[x,G],3.4,3.4,CR,1).part([[x-1,G-16,CR[3]],[x,G-16,CR[3]],[x,G-17,CR[3]]],1);
    for(const y of[G-11,G-6])S.limb([62,y],[91,y],2.4,2.4,CR,1);
    lamb(S,17,G-8,1);lamb(S,46,G-22,1,WO,DK,1);lamb(S,80,G-36,1,PK,['#7a4470','#a0628c','#c88cac','#ecbcd0'],1);lamb(S,113,G-24,1,WO,DK,1);lamb(S,139,G-8,1);
  });
  const castle=still(80,66,S=>{
    const G=60,roof=[LV,PK,PJ];
    const tower=(x,w,h,c,t)=>{S.part(Array.from({length:h*w},(_,i)=>{const a=i%w,b=F(i/w),u=a/(w-1);return[x-(w>>1)+a,G-h+b,WO[u<.25?3:u<.65?2:u<.9?1:0]]}),1);poly(S,[[x+.5,G-h-t],[x+w/2+2.5,G-h+1],[x-w/2-1.5,G-h+1]],(p,q)=>c[p-x<-(q-G+h+t)*.14?3:p-x<(q-G+h+t)*.12?2:1],1);star(S,x,G-h-t,2.6,1);
      dots(S,ST[2],[x,G-h+5],[x,G-h+6],[x-1,G-h+6],[x-1,G-h+5]);dots(S,ST[1],[x,G-h+7],[x-1,G-h+7])};
    tower(24,9,26,roof[1],13);tower(56,9,24,roof[2],13);tower(40,13,34,roof[0],16);tower(13,7,14,roof[2],10);tower(67,7,13,roof[1],10);
    S.part(Array.from({length:46*13},(_,i)=>{const a=i%46,b=F(i/46);return b<2&&a%6<2?null:[17+a,G-13+b,b<3?WO[3]:a<14?WO[3]:a<32?WO[2]:WO[1]]}).filter(Boolean),1);
    fill(S,35,G-10,45,G,(x,y)=>hyp(x-40,max(0,G-5-y))<4.6?(hyp(x-40,max(0,G-5-y))<3.4?ST[y<G-6?3:2]:LV[1]):null);
  });
  // a bank of cloud: bumps of different sizes along a level; gives how deep (x,y) is in it, or -1
  const bank=(x,y,lev,w,h,seed)=>{let e=-1;for(let i=F(x/w)-1;i<=F(x/w)+1;i++){const r=w*(.62+rnd(i,seed)*.3),cx=(i+.5)*w+(rnd(i,seed+1)-.5)*w*.3,q=1-((x-cx)/r)**2;if(q>0){const t=lev-sqrt(q)*h*(.55+rnd(i,seed+2)*.6);e=max(e,y-t)}}return max(e,y>=lev?y-lev+3:-1)};
  const SKYSTAR=['....a....','...aab...','aaaaabbbb','.aabbbbc.','..abbbc..','..abbbc..','.abb.bcc.','.b.....c.'];
  HOME_MORE.view.dreamwall=1;WALL.dreamwall=(x,y)=>{const X=x-480,i=md(X+150,300);
    // the banks, near to far
    const n=bank(X+3000,y,76,30,13,11);if(n>=0){if(n<1.2)return'#f2eaff';if(n<3.4)return'#dccff8';if(y<84)return n<7?'#cabbf2':'#bfb0ee';const p=bank(X+3012+(md(F(y/26),2)?15:0),md(y,26)+60,84,34,9,31);return p>=0&&p<1.1?'#c6b8f0':'#b9aaea'}
    const s=flock(i-74,y-6);if(s)return s;
    const m=bank(X+2990,y,66,24,12,5);if(m>=0)return m<1.2?'#ffffff':m<3.2?'#fdeaf4':m<7?'#f4d0e8':'#e4b8e2';
    const c=castle(md(i+40,300),y-1);if(c)return c;
    const f=bank(X+3007,y,58,34,14,3);if(f>=0)return f<1.2?'#ffe4e4':f<4?'#f6c4dc':'#dca8dc';
    // stars: five-pointed ones, crosses and specks
    const a=md(X,42),b=md(y+md(F(X/42),3)*11,34),k=rnd(F(X/42),F((y+md(F(X/42),3)*11)/34),9);if(y<54){const u=abs(a-14),v=b-12;if(k<.4){const c=(SKYSTAR[b-8]||'')[a-10];if(c&&c!=='.')return c==='a'?ST[3]:c==='b'?ST[2]:ST[1]}else if(k<.75&&(u<1&&abs(v)<3||v===0&&u<3))return u+abs(v)<1?'#ffffff':'#ffe9a8';if(rnd(x,y,4)>.9945)return'#fff6d8'}
    // the sky in soft bands
    const t=y+sin(X*.021)*3+sin(X*.047+2)*1.6,B=['#4a4aa6','#5856b4','#6a63c2','#8073ce','#9984d8','#b496de','#d0a8e0','#eabcdc'],q=t/8.2,j=max(0,min(7,F(q+dith(x,y)*.34)));return B[j]};

  // ================= the floor: cotton wool, in soft tufts
  WALL.dreamfloor=(x,y,d)=>{const[r,t,h]=row(d,9,.035),v=t*h,w=h*2.3,e=bank(x-480+4000+rnd(r,3)*90,v,h*.72,w,h*.74,40+r*3);
    if(e<0)return v<h*.3?'#e9e0f8':'#dfd4f4';if(e<1)return'#ffffff';
    if(rnd(F(x/9),r,8)>.972){const a=md(x,9)-4,b=v-h*.8;if(abs(a)+abs(b)<2.2)return abs(a)+abs(b)<1?'#fff6c0':'#ffdf8c'}
    return e<h*.34?'#f8f2fe':e<h*.66?'#f0e8fb':'#e9e0f8'};

  // ================= the rug: a patchwork blanket with a scalloped edge
  HOME_MORE.rug.blanketrug=(u,v,r,a)=>{
    const n=22,q=md(a*n/(2*PI),1)-.5,edge=.93+.07*sqrt(max(0,1-4*q*q));if(r>edge)return null;if(r>.9)return u+v<-.4?'#ffe2d8':r>edge-.03?'#d8708e':'#ffb8b8';if(r>.86)return'#c05a80';if(r>.835)return md(a*n*1.5/PI,1)<.55?'#ffffff':'#f088a2';
    const A=u*3.6+v*.5+20.5,B=v*2.1-u*.18+20.5,i=F(A),j=F(B),x=A-i-.5,y=B-j-.5,c=patch(i,j),k=md(i*3+j*2,5);
    if(abs(x)>.465||abs(y)>.45)return md(A*7+B*7,1)<.5?'#ffffff':c[1];
    if(k===0){const t=abs(md(Math.atan2(y,x)+PI/2+PI/5,2*PI/5)-PI/5)/(PI/5);if(hyp(x,y)<.16+.2*Math.pow(1-t,1.3))return c===BUT?'#ffffff':'#ffd45e'}
    else if(k===1){if(hyp(x,y)<.33&&hyp(x-.14,y+.08)>.27)return c===CR?LV[2]:'#fff4c0'}
    else if(k===2){const X=abs(x);if(y>-.24&&(hyp(X-.15,y+.1)<.16&&X>.03||y>-.06&&X+y*.95<.31))return c===PK?'#ffffff':PK[1]}
    else if(k===3){if(md(y*5,1)<.36)return c[1]}
    else if(hyp(md(x*3.2,1)-.5,md(y*3.2,1)-.5)<.24)return c===CR?PK[2]:c[3];
    return x+y<-.62?c[3]:c[2]};

  // ================= the bed: a crescent moon to sleep in, on a bank of cloud
  FR.moonbed=6;PACE.moonbed=6;TOY.moonbed='sparkle';GLOW.moonbed={c:'#ffe6a0',y:50,r:52};
  art.moonbed=[118,109,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,ox=X-3,oy=G-50,br=sin(w)*.6;
    const cloud=(l,sep=1)=>S.blob(l,sep);
    // clouds behind
    cloud([[X+34,G-15,13,10,C2],[X+45,G-10,9,8,C2],[X+24,G-10,11,9,C2]]);cloud([[X-41,G-12,11,9,C2],[X-30,G-9,10,8,C2]]);
    // the moon
    const inM=(x,y)=>hyp(x-ox,y-oy)<=46&&hyp(x-ox-12,y-oy+17)>=33;
    fill(S,ox-47,oy-47,ox+47,oy+47,(x,y)=>{if(!inM(x,y))return null;const dx=x-ox,dy=y-oy,e=46-hyp(dx,dy),i=hyp(dx-12,dy+17)-33,l=-dx*.55-dy*.75;if(e<2&&l>8)return'#fffce0';if(i<1.6)return dy<0?MOON[1]:MOON[3];return l>26&&e<9?MOON[3]:l>-6+smo(x/7,y/7,3)*4?MOON[2]:l>-27?MOON[1]:MOON[0]},1);
    for(const[a,b,r]of[[-4,38,3],[8,39,1.8],[24,31,2.2]])fill(S,ox+a-r,oy+b-r,ox+a+r,oy+b+r,(x,y)=>{const q=hyp(x-ox-a,y-oy-b);return q>r?null:(x-ox-a+y-oy-b)<-r*.5?MOON[0]:'#fccf66'});
    // its face, asleep: a wink of an eye, a cheek, a smile
    const fx=ox-28,fy=oy+8;S.part([[-4,-1],[-3,0],[-2,1],[-1,1],[0,1],[1,1],[2,0],[3,-1],[-5,0],[-2,2],[1,2],[9,3],[10,4],[11,5],[12,5],[13,5],[14,4],[15,3],[16,4],[12,7]].map(([a,b])=>[fx+a,fy+b,INK]));S.blob([[fx-3,fy+7,3.4,2.2,['#f08a7a','#ffa08c','#ffb49c','#ffc8ae']]]);S.blob([[fx+17,fy+12,3,2,['#f08a7a','#ffa08c','#ffb49c','#ffc8ae']]]);S.part([[7,11],[8,12],[9,13],[10,13],[11,13],[12,12]].map(([a,b])=>[fx+a,fy+b,'#a8502c']));
    // the mattress and pillow in the hollow
    const hol=(x,y)=>hyp(x-ox-12,y-oy+17)<33;
    fill(S,X-20,G-50,X+52,G-26,(x,y)=>{if(!hol(x,y))return null;const t=G-42+(x-X)*.02;return y<t?null:y<t+2?'#ffffff':y<t+6?CR[2]:CR[1]},1);
    S.limb([X-11,G-50],[X-5,G-45],15,15,LV,1);S.part([[-14,-55],[-8,-52],[-3,-48],[-12,-47]].map(([a,b])=>[X+a,G+b,ST[2]]));
    // the bear who got here first, tucked in
    const bx=X+5,by=G-51-br;for(const s of[-1,1])S.blob([[bx+s*6-1,by-6,3,3,BEAR]],1).blob([[bx+s*6-1,by-6,1.4,1.4,PK]]);S.blob([[bx,by,8,7,BEAR]],1).blob([[bx+1,by+3,3.6,2.6,CR]]);S.part([[-5,0],[-4,1],[-3,0],[4,0],[5,1],[6,0],[1,2],[0,2],[2,2]].map(([a,b])=>[bx+a,by+b,INK]));dots(S,PK[1],[bx-6,by+3],[bx-5,by+3],[bx+6,by+3]);
    // the quilt, falling over the edge of the moon
    fill(S,X+1,G-52,X+48,G-17,(x,y)=>{const u=x-X,t=G-46-6*sin(max(0,min(1,(u-5)/33))*PI)*.9-br*.5,low=G-19-abs(u-20)*.12+sin(u*.7)*.7-(u<10?(10-u)*1.6:0)-(u>30?(u-30)**2*.13:0);if(y<t||y>low||u<4||u>36)return null;if(y<t+4)return y<t+1?'#ffffff':y<t+3?'#fff6ea':CR[1];if(y>low-2.4)return PK[u%4<2?1:2];
      const a=F((u-4)/8),b=F((y-G+48+sin(u*.12)*2)/7),c=patch(a,b),p=md(u-4,8),q=md(y-G+48+sin(u*.12)*2,7);if(p<1||q<1)return(x+y)%2?'#ffffff':c[1];if((a+b)%2===0&&abs(p-4)+abs(q-3.5)<1.8)return c===BUT||c===CR?PK[1]:ST[2];return u>32?c[1]:p<2.5&&q<2.5?c[3]:c[2]},1);
    S.limb([bx+5,G-45-br],[bx+10,G-44-br],4,4.4,BEAR,1);
    // a nightcap on the upper horn
    const sw=sin(w)*1.6,tx=ox-13,ty=oy-40;
    tube(S,[[tx+6,ty-4],[tx-6,ty-6],[tx-16,ty+1],[tx-20+sw*.4,ty+10],[tx-21+sw,ty+17]],5,PJ);
    poly(S,[[tx-9,ty-5],[tx+4,ty-9],[tx+13,ty-5],[tx+12,ty+4],[tx-4,ty+7]],(x,y)=>PJ[x-tx+(y-ty)*1.2<-4?3:x-tx+(y-ty)<8?2:1],1);S.part([[-4,-2],[3,-5],[7,0],[-1,2],[-12,-3],[-18,5]].map(([a,b])=>[tx+a,ty+b,ST[2]]));
    S.limb([tx-7,ty+8],[tx+13,ty+4],6,6,CR,1);star(S,tx-21+sw,ty+21,5.4);
    // stars on strings from the far horn and the cap, over the sleeper
    const hang=(x,y,n,p,r)=>{const s=sin(w+p)*1.8;thread(S,x,y,x+s,y+n-r+1);star(S,x+s,y+n,r)};
    hang(tx+14,ty+7,15,0,3.6);hang(tx+10,ty+7,24,1.4,3);
    
    hang(ox+45.6,oy-9,19,2.2,4.4);
    // clouds in front, and a lamb asleep on them
    cloud([[X-26,G-8.6,13,9,CL],[X-41,G-5.6,9,6,CL],[X-10,G-7.6,12,8,CL],[X+6,G-8.6,13,9,CL],[X+22,G-6.6,12,7,CL],[X+38,G-6.6,12,7,CL],[X+48,G-5,6,5,CL]]);
    lamb(S,X+30,G-15-(f>1&&f<5?1:0),1);S.blob([[X+22,G-6,9,4.4,CL],[X+38,G-6,10,4.6,CL]]);
    // z
    const z=[[0,0],[1,-3],[2,-6],[2,-9],[3,-12],[0,0]][f];if(f<5)air(S,['zzz','..z','.z.','zzz'].flatMap((r,j)=>[...r].flatMap((c,i)=>c==='z'?[[bx+11+z[0]+i,by-8+z[1]+j,f>3?PJ[3]:'#ffffff']]:[])));
    twinkle(S,...[[X-44,G-88],[X+46,G-84],[X+30,G-94]][f%3],f<3?2:1,ST[2]);
  }];

  // ================= the light: a jar of stars that went to bed early, with a knitted cap for a lid
  FR.nightlight=6;PACE.nightlight=5;TOY.nightlight='star';GLOW.nightlight={c:['#ffe9a0','#ffdf90'],y:36,r:48};
  art.nightlight=[58,88,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,top=G-54;
    // a cushion with tassels
    S.blob([[X,G-7,22,7,LV]],1,(x,y,t)=>abs(y-G+6-((x-X)/22)**2*2)<.7?PK[2]:null);for(const s of[-1,1])S.limb([X+s*21.6,G-6],[X+s*22.6,G-1.6],2.4,4,ST,1).blob([[X+s*21.4,G-7,2,2,PK]],1);
    for(const a of[-13,-5,4,12])dots(S,ST[2],[X+a,G-3],[X+a+1,G-3],[X+a,G-4]);
    // the jar, full of light
    const hw=y=>{const j=y-top;return j<4?10+j*.2:j<10?11+(j-4)*1.05:j>40?17.4-(j-40)*.9:17.4};
    fill(S,X-18,top,X+18,G-10,(x,y)=>{const u=(x-X)/hw(y);if(abs(u)>1)return null;const j=y-top,q=hyp((x-X)/16,(y-G+28)/20);if(abs(u)>.9)return u<0?'#ffffff':'#b8a8ec';return q<.55?'#fff0b0':q<.85?'#ffdf98':j<8?'#b0a4ea':'#eec0b8'},1);
    // stars in a heap, and three that will not settle
    for(const[a,b,r,t]of[[-10,-16,6,-.2],[11,-16,6,.25],[1,-15,6.4,0],[-5,-24,5.6,.2],[7,-25,5.6,-.2]])star(S,X+a,G+b,r,1,a===11||a===-5?['#d86a70','#ff9a9a','#ffc4b4','#ffece0']:a===7?['#6a6ccc','#9aa4f4','#c8d0ff','#f2f4ff']:ST,t);
    doze(S,X+1,G-16,2);S.part([[X-12,G-17,INK],[X-11,G-16,INK],[X-10,G-17,INK],[X-8,G-16,INK],[X+10,G-17,INK],[X+11,G-16,INK],[X+12,G-17,INK]]);
    const y1=G-37+sin(w)*1.6;star(S,X-6+cos(w),y1,4.6,1,ST,sin(w)*.2);star(S,X+7,G-40+sin(w+2)*1.6,3.6,1,ST,cos(w)*.2);
    // shine on the glass
    fill(S,X-18,top+8,X-8,G-14,(x,y)=>{const a=x-X+15-(y<top+13?(top+13-y)*.6:0);return a>=0&&a<2&&(y<G-24||y>G-20)?'#ffffff':null});S.part([[X+14,G-20,'#ffffff'],[X+14,G-21,'#ffffff'],[X+14,G-22,'#ffffff'],[X+13,G-17,'#ffffff']]);
    // ribbon and tag
    S.limb([X-11,top+3],[X+11,top+3],3.4,3.4,PK,1);S.map(['PPp.pPP','PppPppP','.pPrPp.','.Pp.pP.','Pp...pP'],{P:PK[2],p:PK[1],r:PK[0]},X+3,top+2,1);
    // the cap: wide knitted brim, stripes, a point that nods, a star
    const n=sin(w)*1.4;tube(S,[[X-1,top-12],[X+6,top-19],[X+14,top-18],[X+18+n*.5,top-10],[X+18+n,top-4]],5.4,PJ);
    fill(S,X-13,top-18,X+13,top-3,(x,y)=>{const u=(x-X+1)/(12.4-(top-3-y)*.42),v=top-3-y;return abs(u)>1||v>14?null:md(v+(u*u)*2,6)<2?LV[u<-.4?3:u<.4?2:1]:PJ[u<-.5?3:u<.3?2:1]},1);
    fill(S,X-14,top-5,X+14,top+1,(x,y)=>{const u=(x-X)/13.4;if(abs(u)>1||(y===top-5||y===top+1)&&abs(u)>.88)return null;return md(x-X,3)===0?CR[1]:u<-.3?CR[3]:u<.6?CR[2]:CR[1]},1);
    star(S,X+18+n,top-1,4.6);
    const o=[];for(let i=0;i<5;i++){const t=(f/6+i/5)%1,a=i*2.5;o.push([X+cos(a)*(20+t*3),G-24-t*32,t<.5?'#ffffff':ST[2]])}air(S,o,1);twinkle(S,...[[X-23,G-52],[X+24,G-36],[X-22,G-26]][f>>1],1+f%2,ST[2]);
  }];

  // ================= the decoration: a carousel no taller than a chair. Lambs and star ponies go round
  FR.dreamcarousel=8;PACE.dreamcarousel=5;TOY.dreamcarousel='music';GLOW.dreamcarousel={c:'#ffe6b0',y:56,r:46};
  const PONY=['...........m..y.','..........mmPy..','.........mmPPPP.','.........mPPePPp','.m......mmPPPppp','mm...ssmmPPP....','mmPPPssPPPPp....','m.PPPPPPPPPp....','m.PPPPPPPPpp....','..pPPPpppppp....','..PPp...pPPPp...','.PPp......pPp...','.hh.......hh....'];
  art.dreamcarousel=[104,109,(S,X,G,room,K)=>{
    const f=K.f,turn=f/8*2*PI/3,RX=34,RY=8,cy=G-19,CT=G-66;
    const ride=(i,front)=>{const a=turn+i*PI/3,x=X-cos(a)*RX,z=sin(a);if(z>=0!==front)return;const y=cy+z*RY-7-sin(a*3+i%2*PI)*2.4*0-(i%2?1:-1)*sin(f/8*2*PI)*2,s=front?1:-1;
      S.limb([x,CT+z*4],[x,y+(front?8:6)],1.8,1.8,ST,1);
      if(i%2)lamb(S,R(x),R(y),s,front?WO:C2,DK,0);
      else{const c=front?{P:'#ffffff',p:WO[1],m:PK[1],s:PJ[1],h:LV[1],y:ST[1],e:INK}:{P:C2[2],p:C2[1],m:PK[0],s:PJ[0],h:LV[0],y:ST[0],e:INK};S.map(s>0?PONY:PONY.map(r=>[...r.padEnd(16,'.')].reverse().join('')),c,R(x)-(s>0?7:8),R(y)-7,1)}};
    // the base: two round steps with lights
    const drum=(y,rx,ry,h,c,paint)=>fill(S,X-rx,y-ry,X+rx,y+ry+h,(x,q)=>{const u=(x-X)/rx;if(abs(u)>1)return null;const e=ry*sqrt(1-u*u);if(q<y-e||q>y+e+h)return null;if(q<=y+e)return c[4]||c[3];const j=q-y-e;return paint&&paint(u,j,x)||c[u<-.55?3:u<.2?2:u<.75?1:0]},1);
    drum(G-14,48,9,5,[...LV.slice(0,3),LV[3],'#dcd0fa'],(u,j,x)=>j<1.2?'#ffffff':null);
    drum(cy+2,44,9,3.4,[...PK,'#fff4ee'],(u,j)=>j<1.2?'#ffffff':null);
    for(let i=0;i<13;i++){const a=PI*(i+.5)/13,x=X-cos(a)*47,y=G-14+sin(a)*9+3.4,on=(i+f)%2===0;S.part([[x,y,on?'#ffffff':ST[1]],[x+1,y,on?ST[3]:ST[0]],[x,y+1,on?ST[2]:ST[0]],[x+1,y+1,on?ST[1]:ST[0]]])}
    for(let i=0;i<6;i++)ride(i,false);
    // the middle: a column with mirrors and stars that turn with it
    fill(S,X-11,CT,X+11,cy+3,(x,y)=>{const u=(x-X)/10.4;if(abs(u)>1)return null;const e=sqrt(1-u*u)*2.6;if(y>cy+e)return null;const p=md(Math.asin(u)/PI*4-f/8*4/3+8,1),v=md(y-CT,22);if(p<.14||v<2)return ST[u<0?2:1];if(p>.3&&p<.8&&v>5&&v<18)return hyp((p-.55)*7,(v-11)*.4)<2?(u+v*.05<.2?'#f4faff':SKY[2]):CR[2];return CR[u<-.5?3:u<.4?2:1]},1);
    for(let i=0;i<6;i++)ride(i,true);
    // the roof: a striped tent with a scalloped edge, a star for its top
    fill(S,X-48,CT-24,X+48,CT+12,(x,y)=>{const j=y-CT+24;if(j<0)return null;const u0=x-X,t=min(1,j/22),hw=4+43*Math.pow(t,1.25),u=u0/hw;if(abs(u)>1)return null;const e=CT-2+6*sqrt(1-u*u);if(y>e)return null;
      const k=F(Math.asin(u)/PI*9-f/8*3+90),c=md(k,3);const L=u<-.4?3:u<.35?2:1;return(c===0?PK:c===1?CR:LV)[y>e-1?max(0,L-1):L]},1);
    fill(S,X-48,CT-4,X+48,CT+14,(x,y)=>{const u=(x-X)/47;if(abs(u)>1)return null;const e=CT-2+6*sqrt(1-u*u),q=Math.asin(u)/PI*15-f/8*5+90,c=md(F(q),3),p=md(q,1)-.5,low=e+3+4.6*sqrt(max(0,1-4*p*p));if(y<e||y>low)return null;if(y<e+1.6)return ST[u<.2?3:2];const r=c===0?LV:c===1?PK:CR,L=u<-.4?3:u<.35?2:1;return y>low-1.2?'#ffffff':abs(p)<.13&&y<e+5&&y>e+2.6?ST[2]:r[L]},1);
    S.blob([[X,CT-25,4,3,PK]],1);star(S,X,CT-32.5,7);S.part([[X-3,CT-33,INK],[X-2,CT-32,INK],[X+2,CT-32,INK],[X+3,CT-33,INK],[X,CT-30,'#a8502c']]);
    twinkle(S,...[[X-42,G-92],[X+40,G-90],[X-26,G-99],[X+24,G-100]][f>>1],1+f%2,ST[2]);
  }];

  // ================= on the wall: a window onto dreamland. The clouds come in over the sill
  FR.dreamwindow=6;PACE.dreamwindow=6;TOY.dreamwindow='bell';GLOW.dreamwindow={c:'#ffd9e8',y:36,r:36};
  art.dreamwindow=[84,82,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,W=27,cy=G-43,e=(x,y)=>y<cy?hyp(x-X,y-cy):abs(x-X);
    fill(S,X-W-5,cy-W-5,X+W+5,G-8,(x,y)=>e(x,y)<=W+4.4?(e(x,y)>W+3?WO[x-X+y-cy<0?3:1]:e(x,y)>W+1?CR[x-X+(y-cy)*.5<-6?3:2]:LV[1]):null,1);
    fill(S,X-W,cy-W,X+W,G-11,(x,y)=>{if(e(x,y)>W)return null;const t=(y-cy+W)/60,B=['#40429a','#5450ae','#6e62c0','#8f78d0','#b490dc','#dca8dc','#fac4d0','#ffe0cc'];
      // a rainbow, hills like cushions, a river of milk
      const r=hyp(x-X-8,(y-G+16)*1.05);if(r>23&&r<33&&y<G-17)return['#d8b8f8','#b8c8ff','#b8f0d8','#fff0a8','#ffc8b0'][F((r-23)/2)];
      return B[max(0,min(7,F(t*9+dith(x,y)*.5)))]});
    for(const[a,b,k]of[[-15,-10,0],[-6,-20,1],[8,-21,2],[19,-9,1],[-21,2,2],[13,-13,0]])S.part((f+k*2)%6<3?[[X+a,cy+b,'#ffffff'],[X+a-1,cy+b,ST[2]],[X+a+1,cy+b,ST[2]],[X+a,cy+b-1,ST[2]],[X+a,cy+b+1,ST[2]]]:[[X+a,cy+b,ST[3]]]);
    const clip=(T,keep)=>{const o=[];T.done().forEach((r,y)=>r.forEach((c,x)=>c&&e(x,y)<=W&&y<G-11&&o.push([x,y,c])));S.part(o)};
    {const T=pxSheet(S.W,S.H);fill(T,X-30,G-32,X+30,G-9,(x,y)=>y>G-22-9*sqrt(max(0,1-((x-X+17)/19)**2))&&abs(x-X+17)<19?((x-X+17)*.6+(y-G+26)<-7?'#d8f4e0':md(x+y*2,9)===0?'#fff6c0':'#a8dcc8'):null);fill(T,X-30,G-34,X+30,G-9,(x,y)=>y>G-19-9*sqrt(max(0,1-((x-X-14)/21)**2))&&abs(x-X-14)<21?((x-X-14)*.6+(y-G+22)<-7?'#ffe0ec':md(x*2-y,11)===0?'#ffffff':'#f8b8d4'):null,1);
      // a cottage in the shape of a teapot, its window lit
      T.limb([X+10,G-33],[X+8,G-29],2,2,SKY,1).limb([X+8,G-29],[X+11,G-27],2,2,SKY).blob([[X+16,G-30,7,6,SKY]],1).limb([X+22,G-30],[X+25,G-35],3,2.4,SKY,1).blob([[X+16,G-36,5,2,PK]],1).blob([[X+16,G-39,1.8,1.8,ST]],1);T.part([[X+14,G-30,ST[2]],[X+15,G-30,ST[2]],[X+14,G-29,ST[1]],[X+15,G-29,ST[1]],[X+18,G-28,LV[0]],[X+19,G-28,LV[0]],[X+18,G-27,LV[0]],[X+19,G-27,LV[0]],[X+18,G-26,LV[0]],[X+19,G-26,LV[0]]]);
      lamb(T,X-15,G-30,1,WO,DK,0,.78);clip(T)}
    // a small whale swims by on the night air
    {const T=pxSheet(S.W,S.H),x=X-4,y=cy-10+sin(w)*1.6;T.limb([x-9,y],[x-15,y-3+sin(w+1)*1.4],4,2,PJ).limb([x-15,y-3+sin(w+1)*1.4],[x-18,y-6+sin(w+1)*2],2.6,1.6,PJ).limb([x-15,y-3+sin(w+1)*1.4],[x-19,y-1+sin(w+1)*2],2.6,1.6,PJ);T.blob([[x,y,11,7,PJ]],1,(a,b,t,u,v)=>v>.36&&u>-.5?(md(b,2)?CR[2]:CR[1]):null);T.limb([x+1,y+4],[x-4,y+8+sin(w)],3,2.2,PJ,1);T.part([[x+5,y,INK],[x+6,y+1,INK],[x+7,y,INK],[x+4,y+2,PK[1]],[x-4,y-3,ST[2]],[x-1,y-4,ST[2]],[x-6,y-1,ST[2]]]);
      const k=f%3;T.part([[x+2,y-9-k,'#ffffff'],[x+1,y-10-k,SKY[2]],[x+3,y-10-k,SKY[2]],[x+2,y-11-k,ST[2]]]);clip(T)}
    // curtains tied back with stars
    for(const s of[-1,1]){fill(S,X-W-8,cy-W-6,X+W+8,G-10,(x,y)=>{const i=s*(x-X),j=y-cy+W+4;if(j<0)return null;const o=W+7-(j<8?(8-j)*.8:0),n=j<34?3.5+13*Math.pow(1-j/34,1.5):3.5+min(5,(j-34)*.4);if(i>o||i<o-n)return null;const q=sin((o-i)/n*7+j*.05);return y>G-13?PK[2]:LV[q>.5?3:q>-.3?2:q>-.85?1:0]},1);star(S,X+s*(W+5.4),cy+12,3.4)}
    tube(S,[[X-W-7,cy-W-4],[X+W+7,cy-W-4]],3,CR);for(const s of[-1,1])S.blob([[X+s*(W+8),cy-W-4,3,3,ST]],1);
    // cloud coming over the sill, with a star that fell asleep on it
    const b=sin(w)*.7;S.blob([[X-24,G-9,10,6,CL],[X-10,G-11-b*.4,11,7,CL],[X+6,G-9,11,6.4,CL],[X+21,G-10+b*.4,10,6.4,CL],[X+30,G-7,6,4.4,CL],[X-32,G-6,6,4,CL]],1);
    star(S,X-9,G-18-b*.5,5.6,1,ST,.12);S.part([[X-12,G-18,INK],[X-11,G-17,INK],[X-10,G-18,INK],[X-8,G-18,INK],[X-7,G-17,INK],[X-6,G-18,INK]]);
    S.blob([[X-9,G-8,8,3.4,CL]]);
  }];

  // ================= from the ceiling: four lambs on a ring, and a moon in the middle
  FR.babymobile=6;PACE.babymobile=7;TOY.babymobile='music';GLOW.babymobile={c:'#ffe6a0',y:-26,r:24};
  art.babymobile=[104,52,(S,X,G,room,{f})=>{
    const w=f/6*2*PI,ty=G+10,t=sin(w)*1.1;S.part([[X,G,ST[2]],[X+1,G,ST[1]],[X,G+1,ST[1]],[X,G+2,LV[2]],[X,G+3,LV[2]]]);
    for(const a of[-26,-10,10,26])thread(S,X,G+4,X+a,ty+(abs(a)>20?0:3)*(1),LV[3]);
    // the ring, wrapped in ribbon
    fill(S,X-40,ty-5,X+40,ty+9,(x,y)=>{const y0=ty+2+(x-X)*t*.02,q=hyp((x-X)/38,(y-y0)/5.4);return q<=1&&hyp((x-X)/35.4,(y-y0)/3.4)>1?md(x+(y>y0?y:-y),8)<4?PK[y>y0?1:2]:CR[y>y0?2:1]:null},1);
    S.blob([[X,G+4,2.6,2.2,PK]],1);
    // little stars between, then the lambs
    for(const[a,n,p]of[[-19,14,1],[19,15,3]]){const s=sin(w+p)*1.6;thread(S,X+a,ty+6,X+a+s,ty+n);star(S,X+a+s,ty+n+3,4)}
    const hang=(a,n,p,s,c,fc)=>{const d=sin(w+p)*1.8;thread(S,X+a,ty+(abs(a)>30?3:6),X+a+d,ty+n-5);lamb(S,R(X+a+d),R(ty+n),s,c,fc);S.part([[X+a+d-1,ty+n-6,PK[1]],[X+a+d+1,ty+n-6,PK[1]],[X+a+d,ty+n-5,PK[0]]].map(([x,y,c])=>[R(x),R(y),c]))};
    hang(-36,17,0,1,WO,DK);hang(36,18,2,1,WO,DK);
    // the moon
    const m=sin(w+1)*1,y=ty+22;thread(S,X,ty+7,X+m,y-9);fill(S,X-13,y-12,X+13,y+12,(x,j)=>{const a=x-X-m,b=j-y;if(hyp(a,b)>11||hyp(a-4.6,b+4.6)<7.6)return null;return a+b<-8?MOON[3]:a+b<3?MOON[2]:MOON[1]},1);S.part([[-8,1],[-7,2],[-6,2],[-5,1]].map(([a,b])=>[X+m+a,y+b,INK]));S.part([[-7,4],[-6,4]].map(([a,b])=>[X+m+a,y+b,PK[1]]));
    lamb(S,R(X+m)+3,y-1,1,PK,['#7a4470','#a0628c','#c88cac','#ecbcd0'],0,.62);
    if(f%2)air(S,[[X-24,G+36,'#ffffff'],[X+26,G+38,'#ffffff'],[X+13,G+12,ST[2]]]);
  }];

  // ================= a small thing: a music box. The rabbit turns on one toe
  FR.musicboxsmall=8;PACE.musicboxsmall=4;TOY.musicboxsmall='music';GLOW.musicboxsmall={c:'#ffe6b0',y:18,r:16};
  art.musicboxsmall=[36,36,(S,X,G,room,K)=>{
    const f=K.f,a=f/8*2*PI,c=cos(a),s=sin(a),x=X,y=G-16+(f%4===2?-1:0);
    // the lid, open, with a mirror full of stars
    fill(S,X-14,G-31,X+14,G-9,(p,q)=>{const u=abs(p-X),j=q-G+31,h=j<5?14-(5-j)*.9-(j<2?2:0):14;if(u>h)return null;if(u>h-2||j<2)return p<X||j<2?LV[2]:LV[1];if(u>h-3||j<3)return ST[1];return p-X+j<4?'#e8ecff':rnd(p,q,5)>.95?'#ffffff':j<13?'#a8a8f0':'#c8b8f4'},1);
    // the rabbit: ears, round head, a skirt like a flower; it narrows and widens as it turns
    S.limb([x,G-9],[x,y+4],1.4,1.4,PK);
    for(const e of[-1,1])S.limb([x+e*(1+abs(c)*1.2),y-8],[x+e*(1.6+abs(c)*2)-s*.9,y-11.4],2.6,2.4,WO,1);
    S.limb([x,y-2],[x,y+2],4,4.6,PK,1);for(const e of[-1,1])S.limb([x+e*2,y-1],[x+e*(3.4+abs(c)*2.6),y-3.4],1.8,1.6,WO,1);
    fill(S,x-9,y,x+9,y+6,(p,q)=>{const r=8+.9*sin((p-x)*1.4+a*2),v=(q-y-3)/2.7,u=(p-x)/r;return u*u+v*v>1&&!(q<y+3&&abs(p-x)<2.5+(q-y)*1.6)?null:v>.3?(md(p+f,3)?PK[1]:'#ffffff'):u<-.2?PK[3]:PK[2]},1);
    S.blob([[x,y-6,4.4,3.7,WO]],1);if(c>-.3){const o=R(s*2.4);S.part([[x-2+o,y-6,INK],[x+2+o,y-6,INK],[x+o,y-5,PK[1]],[x-3+o,y-4,PK[2]],[x+3+o,y-4,PK[2]]].filter(q=>abs(q[0]-x)<4))}else S.part([[x,y-4,WO[1]]]);
    // the box: lavender with gold corners, a star for a lock, and its key
    fill(S,X-15,G-9,X+15,G,(p,q)=>{const u=p-X,j=q-G+9;if(abs(u)>14)return null;if(j<2)return u<4?'#ffffff':CR[2];if(j>7)return ST[u<0?1:0];if(abs(u)>12)return ST[u<0?2:1];return LV[j<4?2:u<-5?2:1]},1);
    S.part([[X-9,G-4,PK[2]],[X-8,G-5,PK[2]],[X-8,G-3,PK[2]],[X-7,G-4,PK[2]],[X-8,G-4,ST[3]],[X+9,G-4,PK[2]],[X+8,G-5,PK[2]],[X+8,G-3,PK[2]],[X+7,G-4,PK[2]],[X+8,G-4,ST[3]]]);star(S,X,G-4.4,3.4);
    S.limb([X+14,G-6],[X+16,G-6],1.6,1.6,ST,1);S.part((f%2?[[16,-9],[16,-8],[16,-4],[16,-3]]:[[16,-8],[16,-4],[16,-7],[16,-5]]).map(([p,q])=>[X+p,G+q,ST[2]]),1);
    const t=f/8,N=['.nn','.n.','nn.','nn.'];air(S,N.flatMap((r,j)=>[...r].flatMap((k,i)=>k==='n'?[[X+9+i+sin(t*6),G-16-t*12+j,ST[2]]]:[])));air(S,N.flatMap((r,j)=>[...r].flatMap((k,i)=>k==='n'?[[X-13+i-sin(t*6),G-14-md(t+.5,1)*12+j,PK[2]]]:[])));
  }];

  // ================= the air: slow feathers from somebody's pillow, and stars
  const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k])),FEATHER=['....aa','..aawa','.awwb.','awwb..','.bb...','b.....'],STARLET=['..a..','.awa.','aawaa','.aaa.','.a.a.'];
  HOME_MORE.airs.dream={way:'fall',n:14,t:460,a:.95,blink:1,pics:[pic(FEATHER,{a:'#ffffff',w:'#f4eefc',b:'#c8bcf0'}),pic(STARLET,{a:'#ffd45e',w:'#fff6c0'}),pic(FEATHER.map(r=>[...r].reverse().join('')),{a:'#fff2e8',w:'#ffe2d8',b:'#f8b0b8'}),pic(['.a.','awa','.a.'],{a:'#ffe08a',w:'#ffffff'}),pic(STARLET,{a:'#d8c8ff',w:'#ffffff'})]};
}
