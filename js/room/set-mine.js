'use strict';
// The ember mine (12/23): the room. minewall, minefloor, lavarug, minecartbed, crystalcluster, greatforge, gemdisplay, minelamps, gemchest and the air.
// Colours as in js/wear/set-mine.js: charcoal stone with a pale edge, dark iron, brass; molten orange for the glow, cyan and violet crystals.
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,WALL=HOME_MORE.fill,{PI,sin,cos,round:R,floor:F,abs,hypot:hyp,max,min,sqrt,atan2}=Math,rad=PI/180;
  const{fill,poly,dots,air,tube,twinkle,flame}=HOME_MORE.tools,{rnd,smo,md,dith,ramp,persp}=HOME_MORE.pat;
  const ST=['#2a2238','#483d58','#6e6280','#a598b0'],EDGE='#dccfd8',IR=['#29304a','#4c5878','#8797b4','#e2ecf6'],BR=['#6e3c14','#bc761e','#f4b83e','#fff0a4'],MG=['#a81c10','#f04a14','#ff9a24','#ffe678'],HOT='#fffbe0',
    CY=['#0c5c8c','#1c9cd8','#5cdcf8','#c4f8ff'],VI=['#451a86','#7c38d0','#b478f8','#e6c8ff'],WD=['#4a2a26','#7a4a34','#ac7448','#dca86c'],RU=['#8c1038','#d82850','#ff6c84','#ffc8cc'],GN=['#0c5a40','#1ea868','#6ce8a0','#d8ffe0'],INK='#1a1426';
  const lin=(a,b,c)=>{const n=max(1,R(max(abs(b[0]-a[0]),abs(b[1]-a[1]))));return Array.from({length:n+1},(_,i)=>[R(a[0]+(b[0]-a[0])*i/n),R(a[1]+(b[1]-a[1])*i/n),c])};
  const still=(w,h,draw)=>{let g;return(x,y)=>{if(!g){const S=pxSheet(w,h);draw(S);g=S.done()}const r=g[y];return r&&r[x]||null}};
  // two nearest stones of a crazy paving: [gap to the next stone, number of this one, its middle]
  const cells=(a,b,k)=>{const I=F(a),J=F(b);let q=9,q2=9,id=0,cx=0,cy=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const m=I+i,n=J+j,u=m+.5+(rnd(m,n,k)-.5)*.8,v=n+.5+(rnd(m,n,k+1)-.5)*.8,e=hyp(a-u,b-v);if(e<q){q2=q;q=e;id=m*57+n*7;cx=u;cy=v}else if(e<q2)q2=e}return[q2-q,id,cx,cy]};
  // a crystal: six-sided, three faces to be seen, a cut point. shine: where a bar of light crosses it
  const crystal=(S,x,y,a,n,w,r,shine=-99,sep=1)=>{const c=cos(a*rad),s=sin(a*rad),k=.6*s-.8*c>=0?1:-1,m=n+w,cap=w*.95;return fill(S,x-m,y-m,x+m,y+m,(i,j)=>{const p=i-x,q=j-y,u=p*c+q*s,v=(-p*s+q*c)*k,h=u<n-cap?w/2:w/2*(n-u)/cap;if(u<0||u>n||abs(v)>h+.1)return null;
    const f=v/(w/2),z=u-shine+f*w*.35;if(z>-1&&z<1.2||w>8&&z>2.6&&z<3.6)return'#ffffff';if(abs(u-(n-cap)+(f*f)*1.6-.6)<.55&&w>6)return r[3];if(w>8&&f>.78)return'#ffffff';if(w>6&&abs(f-.4)<.09)return'#ffffff';return f>.4?r[3]:f>-.14?r[2]:f>-.62?r[1]:r[0]},sep)};
  // the tone of rough stone at (x,y) for light l (-1 to 1): flat broken faces
  const stone=(x,y,l,k=1,s=5.4)=>{const[g,id]=cells(x/s+k*3.1,y/(s*.8)+k*1.7,900+k),b=rnd(id,k,905)-.5;const t=l+b*.7;return g<.09?ST[max(0,(l>.2?1:0))]:t>.62?EDGE:t>.26?ST[3]:t>-.16?ST[2]:t>-.55?ST[1]:ST[0]};
  // a boulder
  const rock=(S,x,y,rx,ry,k=1,sep=1,base=99)=>fill(S,x-rx-1,y-ry-1,x+rx+1,min(base,y+ry+1),(i,j)=>{const u=(i-x)/rx,v=(j-y)/ry,a=atan2(v,u),q=hyp(u,v);if(q>.93+.09*sin(a*3+k)+.05*sin(a*7+k*2))return null;const l=-u*.5-v*.75;return q>.8&&l>.35?EDGE:stone(i,j,l*.9,k)},sep);
  // glowing metal and stone, step f of 6
  const breath=f=>.5+.5*sin(f/6*2*PI),hot=(b,k=0)=>[MG[1],MG[2],MG[3],HOT][max(0,min(3,R(b*2+k)))];
  // a small bat, wings open (n: 0 up, 1 flat, 2 down)
  const BAT=[['b.......b','bb.b.b.bb','bBbbbbbBb','.bBkbkBb.','..bbwbb..','...bbb...'],['..b.b....','bbbbbbbbb','BBbkbkbBB','bb.bwb.bb','...bbb...'],['...b.b...','..bbbbb..','.bbkbkbb.','bBbbwbbBb','bB.bbb.Bb','b.......b']],BC={b:'#5e4a86',B:'#8f74c0',k:'#ffe678',w:'#ffffff'};

  // ================= the wall: a cavern in the mountain. Timber props, crystals as tall as trees, and a railway over a river of fire =================
  const W=480,FOOT=70;
  const cave=still(W,78,S=>{
    // stalactites
    for(let i=0;i<34;i++){const x=i*14.4+rnd(i,1,911)*9,n=5+rnd(i,2,911)*13,w=4+rnd(i,3,911)*5;fill(S,x-w,10,x+w,12+n,(p,q)=>{const u=(p-x)/(w*(1-(q-10)/(n+2)));return abs(u)>1?null:u<-.35?'#5a4a7a':u<.4?'#43365f':'#2f2748'},1)}
    // the far railway on its trestles
    for(let x=6;x<W;x+=24){S.limb([x,49],[x-3,66],2,2,['#3a2444','#4e3050','#6a4058','#8a5460'],1).limb([x,49],[x+3,66],2,2,['#3a2444','#4e3050','#6a4058','#8a5460'],1);S.part(lin([x-3,58],[x+3,58],'#5e3850'))}
    fill(S,1,46,W-2,49,(x,y)=>y===46?'#e8a878':y===47?'#8a5460':md(x,5)<3?'#6a4058':'#3a2444',1);
    // a train of ore carts on it
    for(const x0 of[152,392])for(let k=0;k<3;k++){const x=x0+k*15;S.blob([[x+3,38,3.6,3,k%2?CY:VI],[x+7,37.4,3.4,3.4,k%2?VI:MG]],1);fill(S,x,38,x+11,44,(p,q)=>{const u=(p-x-5.5)/(5.8-(q-38)*.25);return abs(u)>1?null:q===38?IR[3]:u<-.3?IR[2]:u<.5?IR[1]:IR[0]},1);dots(S,BR[2],[x+3,45],[x+8,45]);dots(S,BR[0],[x+4,45],[x+9,45])}
    // crystals: from the floor up, and from the roof down
    const bunch=(x,y,l)=>l.forEach(([d,a,n,w,c],i)=>crystal(S,x+d,y,a,n,w,c,i%2?n*.55:-99));
    bunch(118,77,[[-8,-122,24,7,VI],[10,-52,22,7,CY],[2,-80,38,10,CY],[-4,-104,30,9,VI],[8,-66,17,6,VI]]);
    bunch(238,77,[[-12,-128,18,6,CY],[14,-50,18,6,VI],[4,-78,27,8,VI],[-4,-100,24,8,CY]]);
    bunch(356,77,[[-9,-126,24,7,CY],[10,-56,26,8,VI],[-2,-95,40,10.5,VI],[6,-74,27,8,CY]]);
    bunch(18,77,[[-6,-118,22,7,CY],[8,-60,20,7,VI],[0,-88,31,9,VI]]);bunch(462,77,[[-6,-112,18,6,VI],[6,-66,24,8,CY]]);
    bunch(214,11,[[-6,112,13,5,VI],[6,70,14,5,CY],[0,92,20,7,CY]]);bunch(272,11,[[-4,108,17,6,VI],[4,78,12,5,CY]]);bunch(84,11,[[0,100,18,6,VI],[5,66,12,5,VI]]);bunch(404,11,[[-4,110,14,5,CY],[2,84,20,7,VI]]);
    // the props: old timber, iron straps, a lamp on each
    for(const x of[60,180,300,420]){for(const s of[-1,1])S.limb([x+s*3,24],[x+s*17,12],4,4,WD,1);
      fill(S,x-5,10,x+5,76,(p,q)=>{const u=p-x;if(q===26||q===30||q===62||q===66)return IR[u<-1?2:0];if(q>26&&q<30||q>62&&q<66)return abs(u)===3&&md(q,4)===0?'#ffffff':IR[u<-2?3:u<2?2:1];return u<-3?WD[3]:md(p*3+F(q/9)*5,7)===0?WD[0]:u<1?WD[2]:WD[1]},1);
      S.part(lin([x+5,34],[x+9,34],IR[2]));fill(S,x+6,36,x+14,47,(p,q)=>{const u=p-x-10,j=q-36;if(j<2)return abs(u)<=j+1?BR[u<0?3:1]:null;if(j>9)return abs(u)<4?BR[u<0?2:0]:null;return abs(u)>3?null:abs(u)===3?BR[u<0?2:0]:hyp(u,(j-6)*.8)<1.6?'#ffffff':hyp(u,(j-6)*.8)<2.8?MG[3]:MG[2]},1)}
    fill(S,1,3,W-2,12,(x,y)=>{const j=y-3,k=md(x,60);if(abs(k-30)<1)return WD[0];if(k<4||k>56)return IR[j===0?3:j<5?2:1];return j===0?'#f0c48c':j===1?WD[3]:md(x+F(j/3)*17,23)<9&&j%3===0?WD[0]:j<7?WD[2]:WD[1]},1);
    for(const[x,y,n]of[[262,30,0],[137,26,2],[330,24,1],[36,30,0]])S.map(BAT[n],BC,x,y,1);
  });
  HOME_MORE.view.minewall=1;
  WALL.minewall=(x,y)=>{const X=x-480,i=md(X+W/2,W);
    if(y>=FOOT){const j=y-FOOT;if(j===0)return'#d8c4d4';if(j===1)return'#a490a8';if(j<4)return'#4c3f60';
      // the rock below: big quiet stones, a vein of small crystals here and there
      const a=i/20,b=y/13,wrap=W/20,I=F(a);let[g,id,cx,cy]=cells(a,b,921);if(I<1||I>wrap-2)[g,id,cx,cy]=cells(I<1?a+wrap:a,b,921);
      if(g<.07)return'#493d5c';const lit=(a-cx)*.6+(b-cy);if(g<.15&&lit<-.05)return'#83749a';const v=rnd(id,2,922);return v>.66?'#695b80':v>.33?'#625478':smo(i/6,y/4,923)>.6?'#66587c':'#5c4e72'}
    const c=y<78?cave(i,y):null;if(c)return c;
    if(y<3)return'#2a2038';
    // behind it all: violet dark above, the light of the river below
    const w=62+R(1.4*sin(i*2*PI/W*7)+.8*sin(i*2*PI/W*19));
    if(y>=w){const k=y-w,s=smo(i/7,y*1.1,931);return k===0?HOT:s>.62?MG[3]:s>.4?MG[2]:MG[1]}
    // cold light falls through holes high up, and snow with it
    for(const[p,q]of[[224,1],[96,2],[372,3]]){const t=i-p+(y-10)*.34,h=8+(y-10)*.1;if(abs(t)<h){if(rnd(i,y,932+q)>.965)return'#ffffff';return ramp(['#6c84c8','#8fa8e0','#a8c4f0'],1-abs(t)/h*.8-(y>50?.25:0),x,y,.6)}}
    const far=34+7*sin(i*2*PI/W*5+1)+4*sin(i*2*PI/W*13),n=smo(i/9,y/6,933);
    if(y>far)return ramp(['#4a2c5a','#6e3658','#a4444c','#e0703c'],(y-far)/(w-far)*.95+(n-.5)*.3,x,y,.8);
    return ramp(['#241c44','#2e2452','#3c2e62'],y/far+(n-.5)*.5,x,y,.8)};

  // ================= the floor: flat rock, and a narrow railway straight across the room =================
  WALL.minefloor=(x,y,d)=>{const p=persp(x,d),u=p.u,v=p.v,pv=p.pv,A=5.15,B=6.45;
    // iron rails
    for(const r of[A,B]){const e=(r-v)/pv;if(e>-1.6&&e<.6+(r===A?1:0))return e<-.6?'#f4f0f4':e<.5?'#a4a4bc':'#5c5c7c';if(e>=.6&&e<2.4)return'#3f3650'}
    const t=v>A-.42&&v<B+.42;
    if(t){const k=md(u*1.5+.2,1);if(k<.46){const e=min(k/.46,1);const top=v>B+.42-pv*1.2,low=v<A-.42+pv*1.4;if(low)return'#5a3a34';if(top||e<.09)return'#d4a47c';return smo(u*30,v*3,941)>.62?'#8c5c44':'#a07050'}
      const s=rnd(F(u*9),F(v*9),942);return s>.8?'#a294a8':s>.4?'#7c6e88':'#6a5c78'} // gravel
    const[g,id,cx,cy]=cells(u*.8+40,v*.72+40,943),q=rnd(id,5,944),f=pv*.7;
    if(g<.05+f*.5){return q>.93&&v>1?'#ff9a4a':'#5a4c68'} // cracks: a few still glow
    if(g<.12+f*.8&&v*.72+40>cy)return'#c4b4c0';
    const m=smo(u*3+q*9,v*3,945),k=rnd(F(u*18),F(v*14),946);if(pv<.11&&k>.9965)return'#a4f0ff';if(pv<.11&&k<.003)return'#dcb8ff';
    return q<.3?(m>.6?'#9c8ca0':'#908096'):q<.62?(m>.6?'#a898a8':'#9c8c9e'):(m>.6?'#90829a':'#84768e')};

  // ================= the rug: a pool of lava in a ring of stones. Something small sleeps in the warm =================
  HOME_MORE.rug.lavarug=(u,v,r,a)=>{const X=u*2.4,N=22,s=md(a/(2*PI)*N,1),k=F(md(a/(2*PI)*N,N)),in_=.83+.03*rnd(k,1,951);
    if(r>in_){const e=min(s,1-s);if(e<.07||r<in_+.02||r>.985)return'#1e172a';const l=-u*.5-v*.8;const o=(r-in_)/(1-in_);if(o>.74)return l>.1?'#3c3250':'#2e2640';if(s<.2&&l>-.3||o<.26)return l>-.2?'#f0e4ea':'#b8a8c0';return rnd(k,2,952)>.5?'#5e5274':'#4c4260'}
    // the salamander, curled round, yellow and white
    {const cx=.1,cy=.02,x=X-cx,y=(v-cy)*1.25,q=hyp(x,y),b=md(-atan2(y,x)-.55,2*PI),t=b/5.1,DK='#3a2038',w=t<1?(t<.62?.15:.15*(1-(t-.62)/.38))+.012:-1,m=.56-t*.1+.03*sin(b*2.4);
      const hx=cx+cos(.62)*.62,hy=cy-sin(.62)*.62/1.25,dx=X-hx,dy=(v-hy)*1.25,h=hyp(dx*.9,dy);
      for(const[p,z]of[[-.1,.05],[.12,.03]]){const e=hyp(X-hx-p,(v-hy-z)*1.25);if(e<.05)return e<.026?'#ffffff':'#ffe678'}
      if(h<.245)return dx+dy<-.12&&h>.12?'#7c4a6c':hyp(dx,dy+.13)<.06?'#ff9a24':DK;
      for(const[c,o]of[[1.0,.24],[2.5,.24],[1.2,-.22],[2.7,-.2]]){const g=-(c+.55),lx=cx+cos(g)*(.52+o),ly=cy+sin(g)*(.52+o)/1.25,e=hyp(X-lx,(v-ly)*1.25);if(e<.085)return DK}
      if(abs(q-m)<w)return hyp(md(b*.52/.3,1)*.3-.15,q-m)<.068&&t<.85?(md(F(b*.52/.3),2)?'#ff9a24':'#ffd84a'):q-m>w*.35&&v<cy?'#7c4a6c':DK}
    const f=cells(u*4.4+20,v*3.4+20,953),e=.1+(1-r)*.25;
    if(r>in_-.05)return MG[3];
    if(f[0]<e*.4&&r<.5)return HOT;if(f[0]<e*.7)return MG[3];if(f[0]<e+.1)return MG[2];
    return rnd(f[1],3,954)>.62+(1-r)*.3?(f[0]>e+.4?'#6a2430':'#a82a20'):f[0]>e+.36?'#f04a14':'#ff6e1a'};

  // ================= the bed: a mine cart, a good blanket, and a lump of coal who got there first =================
  FR.minecartbed=6;PACE.minecartbed=7;TOY.minecartbed='engine';GLOW.minecartbed={c:['#ffd07a','#ffc060'],y:66,r:50};
  art.minecartbed=[120,104,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,br=sin(w)*.8,b=breath(f);
    // rails and sleepers under it
    for(const x of[-44,-22,0,22,44])fill(S,X+x-6,G-4,X+x+6,G,(i,j)=>j===G-4?WD[3]:j<G-1?WD[2]:WD[1],1);fill(S,X-57,G-7,X+57,G-4,(i,j)=>j===G-7?'#ffffff':j===G-6?IR[2]:IR[1],1);
    // the headboard: crystals that grew where the pillow is
    const sh=(o,n)=>{const q=md(f+o,6);return q>3?-99:(q+.5)*n/4};
    crystal(S,X-44,G-46,-118,26,9,CY,sh(1,26));crystal(S,X-24,G-46,-66,24,9,CY,sh(4,24));crystal(S,X-36,G-44,-96,43,13,VI,sh(0,43));crystal(S,X-47,G-44,-136,17,7,VI,sh(3,17));crystal(S,X-28,G-44,-78,25,8,VI,sh(2,25));
    // a post with a lamp at the foot
    S.limb([X+45,G-40],[X+45,G-90],4,4,WD,1);S.limb([X+46,G-88],[X+28,G-88],3.4,3,WD,1).limb([X+44,G-76],[X+35,G-87],2.6,2.6,WD,1);
    {const s=sin(w)*1.6,x=X+29+s,y=G-82;S.part(lin([X+29,G-86],[x,y],IR[3]));fill(S,x-7,y,x+7,y+18,(i,j)=>{const u=i-x,k=j-y;if(k<4)return abs(u)<=1.5+k?BR[u<-1?3:u<2?2:1]:null;if(k>14)return abs(u)<6?BR[u<-2?3:u<2?2:0]:null;if(abs(u)>5)return null;if(abs(u)>4)return BR[u<0?2:0];const q=hyp(u,(k-10)*.8);return q<1.8+b*.6?'#ffffff':q<3.4+b*.5?HOT:q<4.6?MG[3]:MG[2]},1);S.part([[R(x)-3,y+6,'#ffffff'],[R(x)-3,y+7,'#ffffff']])}
    // the mattress, the pillow
    fill(S,X-50,G-52,X+48,G-36,(x,y)=>y<G-49?'#fff6e4':'#ecd8c8',1);
    S.blob([[X-34,G-54,14,7,['#b8a0b4','#e4d4dc','#fff8f0','#ffffff']]],1);S.part([[X-44,G-51,RU[2]],[X-43,G-50,RU[2]],[X-25,G-50,RU[2]],[X-24,G-51,RU[2]]]);
    // the lump of coal: a nightcap, two shut eyes, one glowing cheek
    {const x=X-27,y=G-60-br;S.blob([[x-3,y+1,10,9.4,['#1c1626','#30283e','#4a3f58','#8a7c96']],[x+4,y,9,9.6,['#1c1626','#30283e','#4a3f58','#8a7c96']],[x,y-4,8,7,['#1c1626','#30283e','#4a3f58','#8a7c96']]],1,(i,j,t)=>rnd((i-F(x))>>1,(j-R(y))>>1,957)>.86?['#30283e','#30283e','#5e526c','#c4b8cc'][t]:null);S.part([[-7,0],[-6,1],[-5,1],[-4,1],[-3,0],[2,0],[3,1],[4,1],[5,1],[6,0]].map(([p,q])=>[x+p,R(y)+q,HOT]));S.part([[-8,3],[-7,3],[-8,4],[-7,4],[7,3],[8,3],[7,4],[8,4]].map(([p,q])=>[x+p,R(y)+q,MG[1]]));S.part([[-1,4],[0,4],[1,4],[0,5]].map(([p,q])=>[x+p,R(y)+q,HOT]));
      tube(S,[[x-5,y-9],[x+3,y-15],[x+11,y-13],[x+15,y-6]],5,['#1c3a8c','#2f6ad8','#64a8ff','#c4e4ff']);S.limb([x-10,y-6],[x+6,y-10],4.4,4.4,['#b86a08','#f8b020','#ffe05c','#fffbd0'],1).blob([[x+16,y-4,3.2,3.2,['#b86a08','#f8b020','#ffe05c','#fffbd0']]],1);S.part([[x+2,y-12,'#ffe05c'],[x+7,y-13,'#ffe05c'],[x+12,y-10,'#ffe05c']]);
      const z=[[0,0],[2,-3],[3,-6],[5,-9],[6,-12],[0,0]][f];if(f<5)air(S,['zzzz','..z.','.z..','zzzz'].flatMap((r,j)=>[...r].flatMap((c,i)=>c==='z'?[[x+12+z[0]+i,R(y)-20+z[1]+j,'#ffffff']]:[])))}
    // the blanket: a quilt with a gem on each square, thick, hanging over the side
    const Q=[[RU[1],RU[2],RU[0]],['#e8862c','#ffb04c','#b85a18'],['#7c38d0','#a468ec','#51209a'],['#1c84b8','#48b8e0','#0e5c8c']];
    fill(S,X-18,G-66,X+48,G-22,(x,y)=>{const u=x-X,t=G-54-6.4*sin(max(0,min(1,(u+18)/62))*PI)-br*.8,low=u<37?G-25+2.4*sin(u*.34)-(u<-10?(-10-u)*1.4:0):G-46;if(y<t||y>low||u>45||u<-16-(y-t)*.05)return null;if(u<-11){return y<t+1.4||u<-15?'#ffffff':'#ffe8d8'}
      const lx=u+11+(y>G-46?0:(G-46-y)*.25),c=F(lx/13),v=y-t,q=F(v/12),C=Q[md(c+q*2+(q&1),4)],p=md(lx,13)-6.5,r=md(v,12)-6;if(y>low-1.4)return'#ffe8c8';if(v<1.2)return C[1];if(abs(p)>5.7||r<-5.2)return md(x+y,2)?'#ffe8c8':C[2];const g=abs(p)+abs(r);if(g<3.4)return g<1.2?'#ffffff':p+r<0?'#fff0c8':C[1];return p+r<-4?C[1]:p+r>6?C[2]:C[0]},1);
    // the tub of the cart: riveted iron, brass bands; the blanket hangs in front of its edge
    const tub=(x,y)=>{const u=x-X,j=y-(G-42);if(j<0||j>30)return null;const h=53-j*.34;if(abs(u)>h)return null;const l=u/h;
      if(j<5)return j===0?'#ffffff':j===4?BR[0]:BR[l<-.5?3:l<.4?2:1];if(j>25)return j===26?IR[3]:IR[l<.2?1:0];
      if(abs(abs(u)-20)<2.6)return abs(u)>21.4&&u>0||u<-21.4?(u<0?IR[3]:IR[0]):j%5===2&&abs(abs(u)-20)<1?'#ffffff':IR[2];if(abs(u)>h-3)return u<0?IR[3]:IR[0];
      if(j%8===4&&(md(u,10)===0))return IR[3];return j<7?IR[0]:l<-.45?IR[2]:l<.45?(md(x*3+y*5,17)===0?IR[2]:IR[1]):md(x+y*3,19)===0?IR[1]:'#38425e'};
    fill(S,X-54,G-42,X+54,G-10,(x,y)=>{const c=tub(x,y),u=x-X,low=G-25+2.4*sin(u*.34)-(u<-10?(-10-u)*1.4:0);return u>-17&&u<37.5&&y<=low+1?null:c},1);
    // a molten crack in the old iron, and the plate: a gem in brass
    S.part([[-46,-34],[-45,-33],[-44,-32],[-45,-31],[-44,-30],[-43,-29],[-42,-29],[-43,-28],[-44,-27]].map(([p,q],i)=>[X+p,G+q,hot(b,i%2)]));
    // wheels
    for(const s of[-1,1]){const x=X+s*29,y=G-13;fill(S,x-11,y-11,x+11,y+7,(i,j)=>{const u=i-x,v=j-y,q=hyp(u,v);if(q>9.6)return null;if(q>7.4)return u+v<-6?'#ffffff':u+v<2?IR[2]:IR[1];if(q<2.6)return u+v<0?BR[3]:BR[1];const a=md(atan2(v,u)/(PI/3)+.2,1);return a<.3?(u+v<0?IR[3]:IR[2]):INK},1)}
    twinkle(S,...[[X-38,G-91],[X-49,G-66],[X-16,G-72]][f>>1],1+f%2,CY[2]);
  }];

  // ================= the light: crystals that kept the light of a thousand years. A snail lives there; its house is one too =================
  FR.crystalcluster=6;PACE.crystalcluster=6;TOY.crystalcluster='sparkle';GLOW.crystalcluster={c:['#8aeeff','#c8a8ff'],y:46,r:52};
  art.crystalcluster=[62,96,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,sh=(o,n)=>{const q=md(f+o,6);return(q+.5)*n/5};
    const C2=['#1c84c4','#3cc4f0','#98f0ff','#e8ffff'],V2=['#6a2cc0','#9c58f0','#cc9cff','#f4e4ff'];
    crystal(S,X-9,G-10,-122,42,10,VI,sh(2,42));crystal(S,X+10,G-10,-55,40,10,CY,sh(4,40));
    crystal(S,X+6,G-10,-75,64,13,V2,sh(1,64));crystal(S,X-5,G-10,-99,80,16,C2,sh(0,80));
    crystal(S,X-15,G-8,-138,24,8,C2,sh(5,24));crystal(S,X+16,G-8,-40,23,8,V2,sh(3,23));crystal(S,X+4,G-8,-84,34,10,C2,sh(3,34));crystal(S,X-11,G-8,-112,28,8.6,V2,sh(1,28));crystal(S,X+12,G-8,-62,20,7,CY,sh(0,20));
    // lights that wander inside the big ones
    for(const[x,y,p]of[[-13,-46,0],[17,-44,2],[4,-28,4]]){const q=sin(w+p)*5;S.part([[0,0,'#ffffff'],[-1,0,HOT],[1,0,HOT],[0,-1,HOT],[0,1,HOT]].map(([a,b,c])=>[X+x+a+R(q*(x>0?.25:-.12)),G+y+b-R(q),c]))}
    // the stone they grow from, with embers in the cracks
    rock(S,X-15,G-6,12,8,2,1,G);rock(S,X+15,G-5,12,7.4,5,1,G);rock(S,X,G-6,14,8.6,4,1,G);
    const b=breath(f);S.part([[-20,-6],[-19,-5],[-18,-4],[-17,-4],[-16,-3],[-4,-8],[-3,-7],[-3,-6],[-2,-5],[-1,-5],[0,-4],[1,-3],[13,-6],[14,-5],[15,-5],[16,-4],[17,-3]].map(([p,q],i)=>[X+p,G+q,hot(b,i%3===1?1:0)]));
    // the snail
    {const x=X+15+(f<3?0:1),y=G-13;S.limb([x-6,y+3],[x+6,y+3],3.4,3,['#a86a58','#e8a888','#ffd8b8','#fff0e0'],1).limb([x+6,y+3],[x+8,y-2],3,2.6,['#a86a58','#e8a888','#ffd8b8','#fff0e0'],1).blob([[x+9,y-1,3.4,3,['#a86a58','#e8a888','#ffd8b8','#fff0e0']]],1);S.part([[x+8,y-5,'#ffd8b8'],[x+10,y-5-(f===2?1:0),'#ffd8b8'],[x+8,y-6,INK],[x+10,y-6-(f===2?1:0),INK],[x+10,y,'#a83a50'],[x+11,y,'#a83a50'],[x+8,y,'#ff9ab0']]);
      fill(S,x-8,y-8,x+5,y+3,(i,j)=>{const u=i-x+1.4,v=j-y+2.4,q=hyp(u,v);if(q>5.4)return null;const s=md(q/2.4-atan2(v,u)/(2*PI),1);return s<.3?MG[0]:u+v<-3?HOT:s<.65?MG[2]:MG[3]},1)}
    const o=[];for(let i=0;i<7;i++){const t=(f/6+i/7)%1;o.push([X+[-24,22,-16,26,6,-27,15][i]+sin(t*5+i)*2,G-[50,60,78,40,84,34,72][i]-t*9,t<.5?'#ffffff':i%2?VI[2]:CY[2]])}air(S,o,1);
    twinkle(S,...[[X-17,G-88],[X+23,G-70],[X-28,G-46]][f>>1],1+f%2,'#c4f8ff');
  }];

  // ================= the decoration: the great forge. It has a face, it breathes in and out, and a brass arm hammers all day =================
  FR.greatforge=6;PACE.greatforge=4;TOY.greatforge='boom';GLOW.greatforge={c:['#ffb45a','#ff9a40'],y:34,r:58};
  art.greatforge=[118,109,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,b=breath(f),cx=X-18;
    // the chimney, built of blocks, with a brass collar and smoke
    fill(S,cx-14,G-91,cx+14,G-58,(x,y)=>{const j=y-G+91,h=j<5?13:j<8?11:10+max(0,j-28)*.3,u=(x-cx)/h;if(abs(u)>1)return null;if(j<5)return j===0?'#ffffff':BR[u<-.4?3:u<.4?2:1];if(j===5)return BR[0];const r=F(j/7),q=md(x-cx+r*5+40,10);if(md(j,7)===0||q===0)return ST[0];return q===1||md(j,7)===1?(u<.3?EDGE:ST[3]):ST[u<-.3?3:u<.4?2:1]},1);
    for(let i=0;i<3;i++){const t=(f/6+i/3)%1,x=cx+sin(t*5)*2.4+t*12-2,y=G-93-t*8;S.blob([[x,y,(t<.75?2.4+t*3:9-t*8),(t<.75?2.2+t*2.2:7.6-t*6.4),['#6e6280','#a598b0','#dccfd8','#ffffff']]])}
    // the body: a mountain of stone blocks round a mouth of fire
    fill(S,cx-37,G-66,cx+37,G,(x,y)=>{const j=y-G+66,h=j<34?14+21*sin(min(1,j/34)*PI/2):35+(j>58?2:0),u=(x-cx)/h;if(abs(u)>1||j<0)return null;const r=F((j+2)/9),sh=r%2*7,p=x-cx+sh+70,q=md(p,14),e=md(j+2,9),l=-u*.62-(j-24)/60;if(e===0||q===0)return ST[0];const n=rnd(F(p/14),r,961)*.34-.17;if(e===1||q===1)return l>-.35?EDGE:ST[2];const t=l+n;return e===8||q===13?ST[t>.1?1:0]:md(x*5+y*3,23)===0?ST[t>.1?3:1]:ST[t>.3?3:t>-.12?2:t>-.5?1:0]},1);
    // eyes: two round windows of thick glass; it looks at its work, and blinks
    for(const s of[-1,1]){const x=cx+s*13,y=G-45;fill(S,x-8,y-8,x+8,y+8,(i,j)=>{const u=i-x,v=j-y,q=hyp(u,v);if(q>7)return null;if(q>5)return u+v<-3?BR[3]:u+v<4?BR[2]:BR[1];if(q>4.2)return BR[0];if(f===5)return abs(v)<1?MG[3]:'#a81c10';const p=hyp(u-1.2,v-1);return p<1.8?INK:hyp(u+1.6,v+1.8)<1.3?'#ffffff':q<3?HOT:MG[3]},1)}
    S.limb([cx-20,G-54],[cx-8,G-52],2.6,2.6,IR,1).limb([cx+20,G-54],[cx+8,G-52],2.6,2.6,IR,1);
    // the mouth: an arch of big stones, iron teeth, and the fire
    const arch=(x,y,k)=>{const u=(x-cx)/(22+k),v=(y-G+13)/(17+k);return v<0?hyp(u,v)<=1:abs(u)<=1};
    fill(S,cx-29,G-37,cx+29,G,(x,y)=>{if(!arch(x,y,5)||arch(x,y,0))return null;const a=atan2(y-G+13,x-cx),q=y>G-13?md(y-G,7):md(a*7.4,1)*7;return q<1?ST[0]:!arch(x,y,4)&&x<cx+16?EDGE:x<cx?ST[3]:ST[2]},1);
    fill(S,cx-22,G-31,cx+22,G,(x,y)=>{if(!arch(x,y,0))return null;const u=(x-cx)/22,v=(G-y)/30,q=hyp(u*.9,v-.1)+.1*sin(x*.7+w)-b*.1;return y>G-3?'#6a2430':q<.3?HOT:q<.52?MG[3]:q<.76?MG[2]:q<.95?MG[1]:MG[0]});
    for(const[x,h,k]of[[-14,14,0],[14,15,2],[-7,20,1],[7,19,3],[0,23,4]])flame(S,cx+x,G-4,9,h,f,6,k*1.7,['#f04a14','#ff9a24','#ffe678','#ffffff']);
    for(const[x,k]of[[-13,1],[-3,4],[8,6],[15,2]])rock(S,cx+x,G-3,5,3.6,k,1,G);S.part([[-14,-4],[-13,-3],[-4,-4],[-3,-3],[7,-4],[8,-4],[15,-3]].map(([p,q],i)=>[cx+p,G+q,hot(b,i%2)]));
    for(const x of[-15,-9,-3,3,9,15]){const y0=G-13-17*sqrt(max(0,1-(x/22)**2));S.shard(cx+x,y0-1,7,5,90,IR,1)}
    // the anvil on its block, a glowing sword on it
    const ax=X+37;fill(S,ax-11,G-13,ax+11,G,(x,y)=>{const u=(x-ax)/(10+(y-G+13)*.08);if(abs(u)>1)return null;if(y===G-13)return WD[3];if(abs(y-G+8)<1.2)return u<-.2?IR[2]:IR[1];return md(x*3+F(y/5),7)===0?WD[0]:u<-.4?WD[3]:u<.3?WD[2]:WD[1]},1);
    fill(S,ax-20,G-30,ax+16,G-13,(x,y)=>{const j=y-G+30,u=x-ax;let c=null;if(j<7){const l=j<1?-11:-19+j*1.9;if(u<l||u>13)return null;c=j===0?'#ffffff':j<3?IR[3]:u<0?IR[2]:IR[1]}else{const h=j<12?5.4:5.4+(j-11)*1.4;if(abs(u)>h)return null;c=u<-h*.4?IR[3]:u<h*.3?IR[2]:IR[1]}return c},1);
    const hit=f===2,up=[-14,-7,0,-3,-9,-14][f];
    fill(S,ax-14,G-34,ax+18,G-30,(x,y)=>{const u=x-ax,j=y-G+34;if(u>10)return j>0&&j<3?(j===1?BR[3]:BR[1]):null;if(u>7)return u<9?BR[2]:null;if(u<-11+abs(j-1.6)*1.4)return null;return hit?'#ffffff':j<1?HOT:j<3?(u<2?MG[3]:MG[2]):MG[1]},1);
    // the arm: brass, two joints, an iron fist
    {const s=[cx+31,G-58],h=[ax-3,G-46+up],m=[(s[0]+h[0])/2+9,min(s[1],h[1])-11];S.blob([[s[0],s[1],6.4,6.4,BR]],1);S.limb(s,m,5,4.4,BR,1).limb(m,[h[0],h[1]-4],4.4,4,BR,1).blob([[m[0],m[1],4.4,4.4,IR]],1);dots(S,'#ffffff',[m[0]-1,m[1]-1]);S.blob([[s[0],s[1],3,3,IR]],1);
      fill(S,h[0]-9,h[1]-5,h[0]+9,h[1]+11,(x,y)=>{const u=x-h[0],v=y-h[1];if(abs(u)>7.4||v<-4||v>10||abs(u)>6&&v<-3)return null;if(v>7)return u<0?IR[3]:IR[2];if(v===7)return IR[0];if(v===-4||u<-6)return'#ffffff';return v<0&&v>-3?BR[u<0?3:1]:IR[u<-2?3:u<3?2:1]},1)}
    // sparks from the blow
    const o=[];if(f===2||f===3||f===4){const t=(f-1.4)*4.4;for(let i=0;i<11;i++){const a=(-168+i*15.6)*rad;o.push([ax-3+cos(a)*t*(1.7+i%3*.5),G-34+sin(a)*t*(1.5+i%2*.7)+t*t*.09,i%3?MG[3]:'#ffffff'],[ax-3+cos(a)*t*(1.4+i%3*.5),G-34+sin(a)*t*(1.2+i%2*.7)+t*t*.09,MG[2]])}}
    for(let i=0;i<5;i++){const t=(f/6+i/5)%1;o.push([cx+[-12,9,-3,16,2][i]+sin(t*6+i)*3,G-18-t*16,t<.6?HOT:MG[3]])}air(S,o);
    // a barrel of cold water with finished swords in it, and a heap of coal
    {const x=X-52;for(const[p,a]of[[-2,-98],[3,-80]]){S.limb([x+p,G-14],[x+p+cos(a*rad)*15,G-14+sin(a*rad)*15],3,3,BR,1);const q=[x+p+cos(a*rad)*11,G-14+sin(a*rad)*11];S.part([-3,-2,-1,0,1,2,3].map(i=>[q[0]+i,q[1],BR[i<0?3:2]]))}
      fill(S,x-6,G-18,x+7,G,(i,j)=>{const v=(j-G+9)/9,h=5.4+1.2*(1-v*v),u=(i-x)/h;if(abs(u)>1)return null;if(j===G-18)return CY[3];if(j===G-14||j===G-4)return u<-.2?IR[3]:IR[1];return md(i-x,4)===0?WD[0]:u<-.4?WD[3]:u<.4?WD[2]:WD[1]},1)}
  }];

  // ================= on the wall: twelve stones on velvet, each cut another way; light goes over them, one after another =================
  FR.gemdisplay=8;PACE.gemdisplay=5;TOY.gemdisplay='coin';
  art.gemdisplay=[90,76,(S,X,G,room,K)=>{
    const f=K.f,L=X-40,T=G-61,W1=80,H1=57,mo=T-1+(f>4?1:0),PW=['#b8506c','#ee8a98','#ffb8b8','#ffe4dc'];
    S.blob([[X+22,mo+3,8.6,8.4,['#3c2a4a','#5e4668','#86688c','#b89cb8']]],1);fill(S,X+12,mo-12,X+32,mo-4,(i,j)=>{const u=(i-X-22)/(j===mo-4?9.6:8),v=(j-mo+4)/7.6;return u*u+v*v>1?null:j===mo-4?(u<.2?BR[3]:BR[2]):abs(i-X-22)<1?BR[3]:u<-.45?BR[3]:u<.35?BR[2]:BR[1]},1);S.part([[17,-2],[18,-2],[17,-1],[18,-1],[25,-2],[26,-2],[25,-1],[26,-1]].map(([p,q],i)=>[X+p,mo+q,i%4?INK:'#ffffff']));S.blob([[X+22,mo-7,2.6,2.6,[IR[1],HOT,HOT,'#ffffff']]],1);
    fill(S,L,T,L+W1,T+H1,(x,y)=>{const a=min(x-L,L+W1-x),b=min(y-T,T+H1-y),e=min(a,b);if(a+b<3)return null;const tl=(x-L<y-T?x-L:y-T)<=e+.5&&(x-L<=W1/2||y-T<=H1/2);if(e<1)return tl?WD[3]:WD[1];if(e<5)return md((a<b?y:x)*2+e*3,13)===0?WD[0]:tl?WD[2]:WD[1];if(e===5)return WD[0];if(e<8)return e===6?(tl?BR[3]:BR[1]):tl?BR[2]:BR[0];if(e===8)return'#2a0c30';
      return smo(x/5,y/5,971)>.62?'#5c2458':'#4e1c4e'},1);
    // brass corners with a rivet, a mole's head on top as the coat of arms
    for(const[p,q]of[[0,0],[1,0],[0,1],[1,1]]){const x=L+p*W1,y=T+q*H1,i=p?-1:1,j=q?-1:1;fill(S,x-10,y-10,x+10,y+10,(m,n)=>{const u=(m-x)*i,v=(n-y)*j;return u<0||v<0||u+v<3||u+v>11||min(u,v)>5?null:u+v<5||p===0&&u<1||q===0&&v<1?BR[3]:hyp(u-3,v-3)<1.2?'#ffffff':BR[u+v>9?1:2]},1)}
    // facets: gem(x,y,shape,ramp)
    const gem=(x,y,s,r,on)=>{const q=(i,j)=>{const u=i-x,v=j-y,a=atan2(v,u),d=hyp(u,v);let R0,k;
        if(s==='round'){R0=5.4;k=d/R0}else if(s==='step'){k=max(abs(u)/4.8,abs(v)/5.6,(abs(u)+abs(v))/8.6)}else if(s==='brill'){k=v<-2?max(abs(u)/(6.4+(v+2)*.9),-(v+2)/3.4):max((abs(u)+(v+2)*.82)/6.4,0)}else if(s==='drop'){k=v<0?abs(u)/max(.1,(4.6*(1+v/7)))+(v<-6.4?9:0)*1:d/4.8;if(v<0)k=max(k,-v/6.8)}else if(s==='hex'){k=max(abs(v)/5,(abs(u)*.87+abs(v)*.5)/5.2)}else if(s==='heart'){const X1=abs(u)-2.6;k=v<-.5?hyp(X1,v+1)/3.4:(abs(u)+(v-.0)*.95)/6}else if(s==='marq'){k=abs(u)/6.6+abs(v)/4.6*(.62+.38*abs(u)/6.6)}else if(s==='star'){const n=md(a+PI/2,PI/2.5)-PI/5;k=d/(3.1+3.4*Math.pow(abs(n)/(PI/5),1.3))}else k=d/5;
        if(k>1)return null;const l=-u*.5-v*.8;if(k<.5)return s==='brill'?(v<-3?'#ffffff':u<0?r[3]:r[2]):l>1?'#ffffff':l>-.8?r[3]:r[2];const n=F((a+PI)/(PI/4)+.5)%8;return l>2.6?r[3]:l>.4?(n%2?r[3]:r[2]):l>-2?(n%2?r[2]:r[1]):n%2?r[1]:r[0]};
      fill(S,x-8,y-8,x+8,y+8,q,1);if(on)S.part([[0,0],[-1,0],[1,0],[0,-1],[0,1],[-2,0],[2,0],[0,-2],[0,2]].map(([p,o],i)=>[x-2+p,y-2+o,i<5?'#ffffff':r[3]]))};
    const YE=['#b86a08','#f8b020','#ffe05c','#fffbd0'],WT=['#7c9cd0','#b8d4f4','#e8f6ff','#ffffff'],PK=['#a8307c','#f060b0','#ffa8d8','#ffe8f4'],OR=[MG[0],MG[1],MG[2],MG[3]],TE=['#0a5c64','#18a49c','#6cf0d0','#e0fff4'];
    const all=[['round',RU],['step',GN],['brill',WT],['hex',VI],['drop',CY],['heart',PK],['star',YE],['marq',TE]],P=[[-23,-13],[-23,1],[-23,15],[-8,16],[8,16],[23,15],[23,1],[23,-13]];
    // velvet hollows, then the small stones round the great one
    for(const[x,y]of P)fill(S,X+x-7,G-34+y-7,X+x+7,G-34+y+7,(i,j)=>{const q=hyp(i-X-x,j-G+34-y);return q>7?null:q>6?(i-X-x+j-G+34-y<0?'#34103a':'#7c3a78'):'#3e1442'});
    all.forEach(([s,r],i)=>gem(X+P[i][0],G-34+P[i][1],s,r,f===i));
    // the great one: a geode cut in half, rings of agate, a heart of fire
    {const x=X,y=G-40;fill(S,x-17,y-16,x+17,y+16,(i,j)=>{const u=(i-x)/15.6,v=(j-y)/14,a=atan2(v,u),q=hyp(u,v)/(.94+.05*sin(a*5+1)+.03*sin(a*9));if(q>1)return null;if(q>.86)return u+v<-.5?EDGE:u+v<.6?ST[2]:ST[1];if(q>.79)return'#ffffff';if(q>.71)return CY[1];if(q>.65)return CY[3];if(q>.57)return VI[1];if(q>.52)return VI[3];const n=md(a*7/PI+q*2,1);return q>.3?(n<.5?VI[2]:VI[0]):q>.16+.05*breath(f*.75)?MG[2]:HOT},1);
      for(let i=0;i<9;i++){const a=i*40+10;crystal(S,x+cos(a*rad)*8,y+sin(a*rad)*7,a+180,5,2.6,i%2?VI:CY,-99,1)}}
    // a small mole looks over the frame: it would like one
    S.blob([[X+21.5,mo+1,2.6,2,PW]],1);dots(S,'#ffffff',[X+21,mo]);S.blob([[X+11,T+2,3,2.6,PW],[X+32,T+2,3,2.6,PW]],1);dots(S,'#ffffff',[X+10,T+4],[X+12,T+4],[X+31,T+4],[X+33,T+4]);
  }];

  // ================= from the ceiling: miners' lamps on a beam, and a bat who sleeps through every shift =================
  FR.minelamps=6;PACE.minelamps=7;TOY.minelamps='bell';GLOW.minelamps={c:['#ffd890','#ffc870'],y:-26,r:34};
  art.minelamps=[108,52,(S,X,G,room,{f})=>{
    const w=f/6*2*PI,b=breath(f);
    fill(S,X-51,G,X+51,G+6,(x,y)=>{const j=y-G,u=x-X;if(abs(abs(u)-30)<3||abs(u)>48)return IR[j===0?3:j<4?2:1];return j===0?'#f0c48c':j===1?WD[3]:md(x+j*7,19)<5&&j%2?WD[0]:j<5?WD[2]:WD[1]},1);S.part([-30,30].map(x=>[X+x,G+3,'#ffffff']));
    const lamp=(x0,n,k,p,r)=>{const s=sin(w+p)*1.8,x=X+x0+s,y=G+7+n;for(let i=0;i<n+1;i++)S.part([[R(X+x0+s*i/n)+(i%4===1?0:i%4===3?0:0),G+7+i,i%2?IR[3]:IR[1]]]);
      S.part([[-3,1],[-2,0],[-1,-1],[0,-1],[1,-1],[2,0],[3,1]].map(([a,c])=>[x+a,y+c,IR[2]]),1);
      fill(S,x-8,y+1,x+8,y+5,(i,j)=>{const u=i-x,q=(j-y-1)*1.5+2;return abs(u)>q*k?null:u<-q*.3?r[3]:u<q*.4?r[2]:r[1]},1);
      const h=R(12*k),g=5*k;fill(S,x-8,y+6,x+8,y+7+h,(i,j)=>{const u=i-x,v=j-y-6;if(abs(u)>g)return null;if(abs(u)>g-1)return r[u<0?3:1];const q=hyp(u*.95,(v-h*.55)*.7);const fl=hyp(u-sin(w*2+p)*.6,(v-h*.62)*.55);return fl<1.2+b*.3?'#ffffff':fl<2.2+b*.3?HOT:q<3.6?MG[3]:MG[2]},1);
      S.part([[x-g+2,y+8,'#ffffff'],[x-g+2,y+9,'#ffffff']]);fill(S,x-8,y+8+h,x+8,y+11+h,(i,j)=>{const u=i-x,q=g+(j-y-8-h)*.8;return abs(u)>q?null:u<-q*.3?r[3]:u<q*.4?r[2]:r[0]},1)};
    lamp(-38,9,1.1,0,BR);lamp(-13,4,.9,2,[MG[0],'#d8401c','#ff7a44','#ffc8a0']);lamp(39,6,1.05,3.4,BR);
    // the bat, upside down in its own wings
    {const x=X+14+sin(w+1)*.7,y=G+7;S.part([[x-2,y,'#e8a888'],[x+2,y,'#e8a888'],[x-2,y+1,'#e8a888'],[x+2,y+1,'#e8a888']]);const B=['#3a2a5c','#5e4a86','#8f74c0','#c4aee4'];
      fill(S,x-8,y+2,x+8,y+20,(i,j)=>{const v=(j-y-2)/18,h=6.6*Math.pow(sin(PI*min(1,v*.8+.12)),.6),u=(i-x)/h;if(abs(u)>1)return null;if(v>.62)return null;return abs(u)<.1?B[0]:abs(abs(u)-.55)<.09?B[1]:u<-.5?B[3]:u<.2?B[2]:B[1]},1);
      S.limb([x-3,y+18],[x-5,y+23],2.6,1.4,B,1).limb([x+3,y+18],[x+5,y+23],2.6,1.4,B,1);S.blob([[x,y+16,5.4,4.6,B]],1);const o=f===4;S.part(o?[[x-2,y+16,'#ffffff'],[x+2,y+16,'#ffffff'],[x-2,y+15,INK],[x+2,y+15,INK]]:[[x-3,y+15,INK],[x-2,y+16,INK],[x-1,y+15,INK],[x+1,y+15,INK],[x+2,y+16,INK],[x+3,y+15,INK]]);S.part([[x-3,y+14,'#ff9ab0'],[x+3,y+14,'#ff9ab0'],[x,y+14,'#ffb8c8'],[x-1,y+12,'#ffffff'],[x+1,y+12,'#ffffff']])}
    const o=[];for(let i=0;i<5;i++){const t=(f/6+i/5)%1;o.push([X+[-44,-19,33,-30,46][i]+sin(t*6+i)*2,G+44-t*18,t<.6?MG[3]:MG[1]])}air(S,o,1);
  }];

  // ================= a small thing: a chest so full it cannot shut. Who is looking out of it? =================
  FR.gemchest=8;PACE.gemchest=5;TOY.gemchest='gold';GLOW.gemchest={c:'#ffe08a',y:16,r:18};
  art.gemchest=[36,36,(S,X,G,room,K)=>{
    const f=K.f,up=[0,1,3,3,3,3,2,1][f],y0=G-13,wd=(x,y)=>md(x*3+F(y/3)*2,8)===0?WD[0]:x<X-7?WD[3]:x<X+5?WD[2]:WD[1];
    // the lid, open behind
    fill(S,X-14,y0-13-up,X+14,y0-1,(x,y)=>{const j=y-y0+13+up,h=j<3?11+j:13.4,u=x-X;if(abs(u)>h)return null;if(j===0)return WD[3];if(j>6&&abs(u)<12)return'#2a1430';if(abs(abs(u)-9)<1.6||abs(u)>12)return j<2?BR[3]:BR[u<0?2:1];if(j===6)return BR[2];return wd(x,y)},1);
    // two eyes in the dark
    if(up>1){const l=f===4?1:f===5?-1:0;for(const s of[-4,3])S.part(f===6?[[X+s,y0-7,HOT],[X+s+1,y0-7,HOT]]:[[X+s,y0-8,HOT],[X+s+1,y0-8,HOT],[X+s,y0-7,HOT],[X+s+1,y0-7,HOT],[X+s+(l>0?1:0),y0-7,INK]])}
    // the treasure
    const g=(x,y,r,k)=>S.map(k?['.ab.','awbc','abcc','.bc.']:['.aa.','awab','.bc.'],{a:r[2],w:'#ffffff',b:r[1],c:r[0]},X+x,y0+y,1);
    S.blob([[X-6,y0+1,6,3.4,BR],[X+5,y0+1,7,3.6,BR]],1,(x,y)=>md(x*5+y*3,7)===0?'#ffffff':md(x+y*2,5)===0?BR[1]:null);
    crystal(S,X-8,y0+2,-108,10,4.4,CY,f===1?5:-99);crystal(S,X+9,y0+2,-66,9,4.2,VI,f===3?4:-99);g(-4,-4,RU,1);g(2,-4,GN,1);g(-10,-3,VI,0);g(-1,-2,['#b86a08','#f8b020','#ffe05c','#ffffff'],0);g(6,-3,CY,0);
    // the box, brass at every edge, a lock like a mole's nose
    fill(S,X-14,y0+1,X+14,G,(x,y)=>{const j=y-y0-1,u=x-X;if(abs(u)>13.4-(j>10?0:0))return null;if(j===0)return BR[3];if(j===1)return BR[u<0?2:1];if(j>10)return BR[u<-4?2:u<5?1:0];if(abs(abs(u)-9)<1.6||abs(u)>12)return abs(u)>12?BR[u<0?3:0]:j%4===2&&abs(abs(u)-9)<.6?'#ffffff':BR[u<0?2:1];return wd(x,y)},1);
    S.map(['.yYy.','yYYyo','yYkyo','oykoo','.ooo.'],{y:BR[2],Y:BR[3],o:BR[1],k:INK},X-2,y0+2,1);
    // some fell out
    S.map(['.a.','awb','.b.'],{a:RU[2],w:'#ffffff',b:RU[1]},X-16,G-3,1);S.map(['.a.','awb','.b.'],{a:CY[2],w:'#ffffff',b:CY[1]},X+13,G-3,1);
    twinkle(S,...[[X-12,y0-7],[X-9,y0+1],[X+12,y0-6],[X+10,y0]][f>>1],1+f%2);
  }];

  // ================= the air: embers that rise from below, and dust of crystals =================
  const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k])),DOT=['.a.','awa','.a.'];
  HOME_MORE.airs.mine={way:'rise',n:20,t:210,a:.95,blink:1,back:'rays',ray:['#ffb45a','#8adcff'],pics:[pic(DOT,{a:'#ff9a24',w:'#fffbe0'}),pic(['a'],{a:'#ffe678'}),pic(['a.','ab'],{a:'#ff9a24',b:'#f04a14'}),pic(['.a.','awb','.b.'],{a:'#c4f8ff',w:'#ffffff',b:'#1c9cd8'}),pic(['aa','aa'],{a:'#ffb84a'}),pic(['a'],{a:'#ff7a2e'}),pic(['.a.','awb','.b.'],{a:'#e6c8ff',w:'#ffffff',b:'#7c38d0'})]};
}
