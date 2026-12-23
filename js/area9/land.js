'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../fight-art.js'));
// Area 9: the winter night festival. A street of stalls runs away from us to the drum tower, strings of paper lanterns come down from its
// roof to the houses on both sides, and far behind the black hills the fireworks have just opened. All the light is down here with the people.
LANDS[9]=function({g,p,rand,W,H,G}){
  const R=Math.round,hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,u)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>R(v+(y[i]-v)*u).toString(16).padStart(2,'0')).join('')};
  const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],bay=(x,y)=>(BAY[y&3][x&3]+.5)/16;
  const box=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,typeof c==='function'?c(i,j):c)};
  const sky=['#050719','#080b24','#0b1030','#10173e','#16204e','#1e2a60','#2b3470','#433c78'],SNOW=['#4c5490','#7f8bc4','#b9c4ea','#eef2ff'];
  const L=['#7c1a22','#cf3a28','#f5782e','#ffb648','#ffe99a'],INK='#140b1e',TX=92;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=y/84*7.6+bay(x,y)*.34-.17;g[y][x]=sky[Math.max(0,Math.min(7,Math.floor(b)))]}
  // light in the air round a lamp: it goes out in three steps, broken up into dots
  const glow=(cx,cy,r,c,a=.5,sq=1)=>{for(let y=Math.max(0,R(cy-r*sq));y<=Math.min(H-1,cy+r*sq);y++)for(let x=Math.max(0,R(cx-r));x<=Math.min(W-1,cx+r);x++){const d=Math.hypot(x-cx,(y-cy)/sq)/r;if(d>=1)continue;const s=Math.floor((1-d)*3.4+bay(x,y)*.9-.3);if(s>0)g[y][x]=mix(g[y][x],c,a*Math.min(3,s)/3)}};
  for(let i=0;i<44;i++){const y=rand(i,71)*46;p(rand(i,70)*W,y,i%6===0?'#e6eaff':i%2?'#3c4888':'#6473b4')}

  // ---- fireworks: each spark has flown out along its own line, fallen a little, and left a trail that is already going out
  const burst=(cx,cy,r,n,c,core)=>{for(let q=0;q<3;q++){const rr=r*[1,.68,.38][q],m=R(n*[1,.75,.5][q]);for(let i=0;i<m;i++){const a=(i+q*.5)/m*Math.PI*2,l=rr*(.93+rand(i,q+cx)*.1);
      for(let d=rr*(q<2?.5:.3);d<=l;d+=.8){const u=(d-rr*.4)/(l-rr*.4),X=cx+Math.cos(a)*d,Y=cy+Math.sin(a)*d*.96+u*u*r*.09;if(u<.6&&(R(X)+R(Y))%2)continue;p(X,Y,c[u>.93?3:u>.7?2:u>.4?1:0])}}}
    if(core)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(Math.abs(i)+Math.abs(j)<2)p(cx+i,cy+j,c[3])};
  glow(134,21,30,'#5a3a78',.55);glow(56,16,17,'#264a88',.6);
  burst(134,21,20,22,['#5a2a4e','#a8483e','#ee9a44','#fff2b8'],1);
  burst(56,16,11,14,['#1f3f80','#3a76bc','#74bfe6','#e2faff'],0);
  // one more, still on its way up
  for(let j=0;j<20;j++)if(j<3||(j*7)%5<3)p(166+Math.sin(j*.35)*.7,20+j,j<1?'#fff2b8':j<4?'#f0a050':j<10?'#8a4450':'#43305c');

  // ---- the black hills with snow in their folds, and the pilgrims' lights going up in a zigzag
  const hill=(cx,top,s,r,c,sn)=>{for(let x=0;x<W;x++){const y0=top+Math.abs(x-cx)**1.08*s+Math.sin(x*.21+cx)*1.6+Math.sin(x*.73)*.7;for(let y=Math.ceil(y0);y<G;y++){const d=y-y0;p(x,y,d<1?sn[1]:d<8+Math.sin(x*.9+cx)*3&&Math.sin(x*.62+d*.55+cx)>.35?sn[0]:c)}}};
  hill(40,37,.26,0,'#0b1030',['#222c60','#46559a']);hill(158,42,.3,0,'#0b1030',['#222c60','#46559a']);
  {let x=39,y=40,s=1;for(let k=0;k<19;k++){p(x,y,k%3?'#d8803a':'#ffc86a');x+=s*3.2;y+=.9;if(k%5===4){s=-s;y+=1.4}}}
  for(let k=0;k<30;k++){const x=k*7+rand(k,43)*4,h=5+rand(k,44)*7,b=80-Math.abs(x-TX)*.05;for(let j=0;j<h;j++){const w=j*.34+(j%4)*.3;for(let i=-w;i<=w;i++)p(x+i,b-h+j,j%4===0&&i<0?'#26305e':'#090d26')}for(let j=0;j<14;j++)for(let i=-4;i<=4;i++)p(x+i,b+j,'#090d26')}
  glow(TX,86,58,'#a04a3c',.62,.42);

  // ---- a paper lantern: ribs, a bright middle, a black ring at the top and the bottom, snow on it when it is near
  const lantern=(x,y,rx,ry,word)=>{glow(x,y,rx*3.1,'#d8602c',.42);for(let j=-R(ry);j<=ry;j++){const hw=rx*Math.sqrt(1-Math.min(1,Math.abs(j/(ry+.7))**2.5)*.75);for(let i=-R(hw);i<=hw;i++){const d=Math.hypot(i/rx+.12,j/ry*.8+.1),rib=ry>4&&(j+20)%3===0?1:0;p(x+i,y+j,L[Math.max(0,(d<.34?4:d<.66?3:d<.95?2:1)-rib)])}}
    const c=Math.max(1,R(rx*.55));for(let i=-c;i<=c;i++){p(x+i,y-R(ry)-1,INK);p(x+i,y+R(ry)+1,INK);if(rx>2.6)p(x+i,y-R(ry)-2,i<c*.4?SNOW[3]:SNOW[2])}if(rx>3)p(x,y+R(ry)+2,L[1]);
    if(word)word.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')p(x-R(r.length/2)+i+1,y-R(word.length/2)+j+1,'#4c0f1c')}))};
  // a string of them from (x0,y0) to (x1,y1), bigger and bigger as they come nearer
  const string=(x0,y0,x1,y1,sag,n,r0,r1)=>{const at=u=>[x0+(x1-x0)*u,y0+(y1-y0)*u+Math.sin(u*Math.PI)*sag];for(let i=0;i<=160;i++){const[a,b]=at(i/160);p(a,b,'#45386a')}
    for(let k=0;k<n;k++){const u=((k+.7)/n)**1.45,[a,b]=at(u),r=r0+(r1-r0)*u;p(a,b+1,'#1a1430');lantern(R(a),R(b+r*1.25+2),r,r*1.22)}};

  // ---- a stall. near = 0 far down the street, 1 beside us. The cloth is striped; what is sold is on the counter, in the lamp light
  const stall=(x,w,top,near,A,B,sell,seed)=>{
    const D=near?['#0d0a1f','#1c1433','#33204a','#58345c']:['#0b0d26','#151737','#252450','#3c3468'],vh=near?9:6,base=G,ct=base-(near?17:11);
    box(x+1,top+4,w-2,base-top-4,(i,j)=>{const u=Math.hypot((i-w*.5)/(w*.52),(j-(near?12:7))/(near?16:10));const s=Math.floor((1-u)*3+bay(i,j)*.9);return s>1?(near?'#8a4638':'#5e3a50'):s>0?(near?'#5a2c3c':'#3c2848'):D[1]}); // lamp light inside
    // shelves with goods
    if(sell)sell(x,top+vh+3,w,ct);else{const n=Math.floor((w-6)/4);for(let k=0;k<n;k++){const c=['#6a4a6c','#7a4a58','#4f4a7c','#7a5a5c'][(k+seed)%4],X=x+4+k*4;box(X,ct-3,2,3,(i,j)=>j?c:mix(c,'#ffc890',.45));if(k%2)p(X,ct-4,'#3c2c50')}p(x+w/2,top+vh+1,'#ffe0a0');p(x+w/2-1,top+vh+1,'#e0a060')}
    for(const a of[0,w-2])box(x+a,top+3,2,base-top-3,i=>i?D[1]:D[3]);
    // the counter and its cloth
    box(x-1,ct,w+2,base-ct,(i,j)=>j===0?(near?'#c98a5a':'#6c5078'):j===1?D[0]:j>base-ct-2?D[0]:(i>>2)%2?mix(A[1],'#0c0a24',near?.42:.55):mix(B[1],'#0c0a24',near?.5:.6));
    // the roof: a steep quilt of snow, and the striped valance with its scalloped edge
    const rh=near?9:6;for(let j=0;j<rh;j++){const o=(rh-1-j)*(near?.75:.6);for(let i=R(o)-3;i<w+3-R(o);i++){const v=(i/w-.5)*2+j/rh*.7+Math.sin(i*.6+seed)*.12;p(x+i,top-rh+j+(j<1&&rand(i>>1,seed)>.6?1:0),(near?SNOW:['#2c3468','#4a5694','#7885c0','#a3b0de'])[v<-.35?3:v<.45?2:v<1.1?1:0])}}
    const st=near?5:3;for(let i=-3;i<w+3;i++){const q=Math.floor((i+30)/st),c=q%2?A:B,e=vh-(Math.abs(((i+30)%st)-(st-1)/2)>st*.3?1:0);for(let j=0;j<e;j++)p(x+i,top+j,j===0?D[0]:j<2?c[0]:j>e-2?c[0]:(i+30)%st===0?c[0]:c[1])}
    for(let i=-3;i<w+3;i++)if(rand(i+50,seed)>.78)for(let j=0;j<1+rand(i,seed)*2;j++)p(x+i,top+j,j?SNOW[near?2:1]:SNOW[near?3:2]);
  };
  const RED=['#7e1f30','#b8373a'],WHI=['#a08aa8','#d9c9d6'],BLU=['#1e2c68','#34509c'],YEL=['#94602c','#cf9a44'],dim=(c,u=.45)=>c.map(q=>mix(q,'#141a44',u));
  const people=(x,h,c,sc,s)=>{const t=G-h;box(x-2,t-1,5,5,(i,j)=>(j===0||j===4)&&(i===0||i===4)?null:j>1&&(s>0?i>1:i<3)?(j===2&&i===(s>0?3:1)?'#2c1f3c':'#e8ac84'):'#553a5c');box(x-3,t+5,6,h-7,(i,j)=>j<1&&(i===0||i===5)?null:(s>0?i>4:i<1)?mix(c,'#ffb070',.5):i===(s>0?0:5)?mix(c,'#0a0a20',.4):c);box(x-2,t+4,4,1,sc);box(x-2,G-2,2,2,'#120f28');box(x+1,G-2,1,2,'#120f28')};
  // far ones first, small, one behind the other towards the tower
  stall(64,14,72,0,dim(YEL,.6),dim(WHI,.6),null,4);stall(107,14,72,0,dim(BLU,.5),dim(WHI,.6),null,6);
  stall(38,24,64,0,dim(BLU),dim(WHI,.55),null,5);stall(124,26,64,0,dim(RED),dim(WHI,.55),null,7);
  // goods: masks on the left, goldfish and candy apples on the right
  const MASK=['.www.','wwwww','kwwkw','wwwww','.wrw.'];
  stall(-8,41,48,1,RED,WHI,(x,y,w)=>{for(let k=0;k<4;k++)for(let r=0;r<2;r++){const X=x+11+k*7,Y=y+1+r*7,c=[['#e8dccf','#c94a3c'],['#cf4a3a','#ffd27a'],['#e6b04a','#8a3a2a'],['#7fa6d8','#ffffff']][(k+r*3)%4];MASK.forEach((q,j)=>[...q].forEach((a,i)=>a!=='.'&&p(X+i,Y+j,a==='k'?'#2a1226':a==='r'?c[1]:j>3?mix(c[0],'#6a3040',.35):c[0])))}},3);
  stall(163,44,48,1,BLU,WHI,(x,y,w,ct)=>{box(x+4,ct-6,32,6,(i,j)=>j<1?'#a9d6ee':i%31===0?'#27407a':'#2f6aa8');for(let k=0;k<6;k++){const X=x+7+k*5,Y=ct-4+(k%2)*2;p(X,Y,'#f0603c');p(X+1,Y,'#f0603c');p(X+2,Y-1,'#c03a34')}
    for(let k=0;k<6;k++){const X=x+6+k*5;box(X,y+3,1,5,'#d9b68a');for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<6)p(X+i,y+2+j,i+j<-2?'#ffb09a':i+j<1?'#d23a3c':'#8e1f34')}},9);

  // ---- the drum tower. Four legs with braces, the red and white curtain, the great drum on its stand, the roof with snow, a gold ball on top
  {const X=TX,wd=['#1c1024','#3c2030','#6a3a3a','#a5623e'],lm=['#7c1a22','#c23530','#ee6a44','#ffb070'];
    glow(X,56,30,'#c05a34',.4);
    for(const s of[-1,1])for(let j=0;j<27;j++){const a=X+s*(10+j*.14);box(R(a)-1,67+j,3,1,i=>wd[s<0?[3,2,1][i]:[2,1,0][i]])}
    for(let i=-11;i<=11;i++){p(X+i,75,wd[2]);p(X+i,76,wd[0]);p(X+i,85,wd[2]);p(X+i,86,wd[0]);const u=(i+11)/22*9;p(X+i,76+u,wd[1]);p(X+i,85-u,wd[1])}
    // the ladder
    for(let j=70;j<G;j++){p(X-3,j,wd[2]);p(X+3,j,wd[1]);if(j%3===0)box(X-2,j,5,1,wd[2])}
    // curtain
    for(let i=-14;i<=14;i++)for(let j=0;j<9;j++){const q=Math.floor((i+30)/4)%2,e=(i+30)%4;if(j===8&&e===3)continue;p(X+i,61+j,j===0?wd[3]:j===1?wd[0]:q?(e===3?lm[0]:j>6?lm[0]:lm[1]):e===3?'#a88ea0':j>6?'#a88ea0':'#efe2e2')}
    // open floor with the drum, the light behind it
    box(X-11,47,23,14,(i,j)=>{const d=Math.hypot(i-11,(j-7)*1.3);return d<8?'#e08a40':d<11?'#a8503a':'#5c2a3a'});
    for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i,j);if(d<=6.3)p(X+i,54+j,d>5.2?'#5c1c28':d>4.4?'#f5c060':i+j<-3?'#fff6e0':i+j<4?'#f3dcc0':'#cfa694')}
    {const c='#3c1626';for(const[a,b]of[[0,-1],[1,-1],[2,0],[2,1],[-1,0],[-2,1],[-1,2],[0,1],[0,2]])p(X+a,54+b,c)} // the comma mark
    box(X-7,60,15,1,wd[0]);
    for(const s of[-1,1])box(X+s*11-(s>0?1:0),46,2,15,i=>s<0?(i?wd[2]:wd[3]):(i?wd[1]:wd[2]));
    // roof
    for(let j=0;j<12;j++){const h=2.5+j*1.15+(j>8?(j-8)*1.6:0);for(let i=-R(h);i<=h;i++){const v=i/h+j*.03;p(X+i,34+j-(j>9&&Math.abs(i)>h-3?1:0),j>10?wd[0]:j>9?wd[2]:v<-.3?SNOW[3]:v<.3?SNOW[2]:v<.75?SNOW[1]:SNOW[0])}}
    box(X-1,29,3,5,i=>['#ffe99a','#f5b03e','#a8602a'][i]);p(X,28,'#ffe99a');
    // its own row of little lanterns under the eave and under the curtain
    for(let k=-2;k<=2;k++){const a=X+k*6;box(a-1,46,3,4,(i,j)=>j===0||j===3?L[1]:i?L[3]:L[4]);p(a,45,INK)}
    for(let k=-2;k<=2;k++){const a=X+k*6;box(a-1,71,3,4,(i,j)=>j===0||j===3?L[1]:i?L[3]:L[4]);p(a,70,INK)}}

  // people a long way down the street, only shapes
  for(const[x,h,c,sc,s]of[[67,16,'#3c4688','#d8553f',1],[74,13,'#8a3f5e','#e9dce6',1],[111,15,'#35568c','#e0b04e',-1]])people(x,h,c,sc,s);

  // ---- the strings: from the roof of the tower out over our heads, two on each side
  string(TX-9,42,-12,24,5,6,1.4,4.4);string(TX+10,42,212,24,5,6,1.4,4.4);
  string(TX-5,37,-14,-12,9,6,1.5,5.6);string(TX+6,37,214,-12,9,6,1.5,5.6);

  // ---- the ground: trodden snow, blue in the dark and warm where the lamps reach it
  for(let y=G-2;y<H;y++)for(let x=0;x<W;x++){const e=G-1+R(Math.sin(x/17)*.8);if(y<e)continue;const base=y===e?'#ffffff':y<e+9?'#dbe1f7':(x+y)%2&&y<e+11?'#dbe1f7':'#aab4de';
    const w=Math.max(1-Math.hypot((x-TX)/44,(y-G)/15),.85-Math.hypot((x-10)/40,(y-G)/12),.85-Math.hypot((x-186)/38,(y-G)/12)),s=Math.floor(w*2.6+bay(x,y)*.7-.1);g[y][x]=s>0&&y>e?mix(base,'#ffd9a8',.3*Math.min(2,s)):base}
  for(let i=0;i<26;i++)p(rand(i,3)*W,G+3+rand(i,4)*13,i%2?'#ffffff':'#97a2d2');
  // footprints, and paper from a cracker
  for(let i=0;i<9;i++){const x=62+i*8.5,y=G+8+(i%2)*3+Math.sin(i)*1.5;box(x,y,3,1,'#a9b0d8');p(x+1,y+1,'#f4f6ff')}
  for(const[x,y,c]of[[14,107,'#e0604a'],[71,101,'#e8a83e'],[117,108,'#5a86d0'],[188,104,'#e0604a'],[158,109,'#e8a83e']]){p(x,y,c);p(x+1,y,c)}
};
