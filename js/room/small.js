'use strict';
// room pieces (see js/room-more.js): small things that stand on top of other furniture
// (mikanbowl, cactus, bookpile, teaset, plushpenguin, laptop, parfait, crystalball, dinoegg, handheld, osechi, hotcocoa, boombox, fairybottle, oldcamera, crowncushion)
{
  const A=HOME_MORE.art,FR=HOME_MORE.frames,GL=HOME_MORE.glow,TOY=HOME_MORE.toy,PACE=HOME_MORE.pace,PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.round,F=Math.floor,abs=Math.abs,sqrt=Math.sqrt,hyp=Math.hypot;
  const{fill,scan,poly,twinkle,star,heart,line,mod}=HOME_MORE.deco,{air,tube,rnd}=HOME_MORE.tools;
  const RED=['#7a1f34','#c02f3e','#ee5a52','#ffa48c'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],BRASS=['#8a5516','#c98a22','#f2bf45','#ffeaa0'],GOLD=['#9a5a12','#d6951f','#ffcb42','#fff2a8'],PINK=['#a8486a','#e07c9c','#f8b0c4','#ffdfe8'],
    INK='#1d1730',LEAF=['#1d5240','#2f7f50','#55b066','#a2e394'],DARK=['#0f0c1a','#1c1830','#2e2848','#514a74'],WOOD=['#6a4028','#96603a','#c48a54','#ecc088'],OR=['#b8500e','#ec7c18','#ffa62e','#ffd884'],SNOW=['#a8bce8','#d4e2fa','#ffffff','#ffffff'],PORC=['#8898c0','#c4d0ea','#f0f6ff','#ffffff'];
  // a round shape turned on a wheel: half width at each row, lit from the left
  const turn=(S,x,y,rows,ramp,paint)=>S.part(rows.flatMap((w,j)=>{const o=[];for(let i=R(-w);i<=R(w-.01);i++){const u=(i+.5)/(w+.5),t=u<-.55?3:u<.1?2:u<.65?1:0;o.push([x+i,y+j,paint&&paint(i,j,u,t)||ramp[t]])}return o}),1);

  // ---- a bowl of mandarins, the winter snack
  TOY.mikanbowl='pop';
  A.mikanbowl=[36,34,(S,X,G)=>{
    const ORG=(x,y,r)=>{S.blob([[x,y,r,r*.92,OR]],1,(p,q)=>rnd(p,q,3)>.9&&hyp(p-x,q-y)<r-1.4?OR[1]:null);S.part([[x-r*.4,y-r*.45,'#fff0c4'],[x-r*.4+1,y-r*.45,'#fff0c4']]);S.part([[x+.4,y-r*.62,LEAF[1]],[x+1.4,y-r*.62,LEAF[1]],[x+.4,y-r*.62-1,LEAF[2]]])};
    ORG(X-7,G-14,5.4);ORG(X+7,G-14,5.4);ORG(X,G-15,5.8);ORG(X,G-21,5.4);
    S.shard(X+1,G-25,7,4.4,-18,LEAF,1).shard(X-1,G-25,5,3.6,200,LEAF,1);
    turn(S,X,G-11,[15,15,14.4,14,13,12,10.6,9,7,6,6.6],PORC,(i,j,u,t)=>j===0?'#ffffff':j===1?'#3a5aa8':j===10?PORC[t?1:0]:j>2&&j<8&&(hyp(mod(i+34,10)-4.5,(j-5)*1.2)<1.5?'#5c84d4':abs(hyp(mod(i+34,10)-4.5,(j-5)*1.2)-2.7)<.5)?'#3a5aa8':null);
  }];

  // ---- a cactus in a pot with a face; it waves
  FR.cactus=4;TOY.cactus='pop';
  A.cactus=[30,36,(S,X,G,room,K)=>{
    const f=K.f,GR=['#1c5e48','#2f9460','#5cc878','#b4f4a0'],TC=['#8c3c28','#c4603c','#ec8c5c','#ffc49a'],s=[0,.6,0,-.6][f],w=[0,1,2,1][f];
    S.limb([X+5,G-15],[X+9.4,G-16],4,4,GR,1).limb([X+9.4,G-16],[X+10+s,G-21-w],4,3.8,GR,1);S.limb([X-5,G-17],[X-9,G-18],3.8,3.8,GR,1).limb([X-9,G-18],[X-9.6+s,G-22+w*.6],3.8,3.6,GR,1);
    S.blob([[X+s*.5,G-18,6.4,10,GR]],1,(p,q,t)=>mod(p-X+40,4)===0&&q>G-26?GR[Math.max(0,t-1)]:null);
    S.part([[-3,-22],[1,-24],[4,-20],[-4,-16],[0,-18],[4,-14],[-1,-13],[-10,-20],[10,-19]].map(([a,b])=>[X+a+R(s*.5),G+b,'#f4ffe0']));
    // its flower
    for(let i=0;i<5;i++){const a=i/5*2*PI-PI/2;S.blob([[X+s+cos(a)*2.6,G-28.6+sin(a)*2.2,1.8,1.7,PINK]],i===0?1:0)}S.part([[X+s,G-29,'#fff0a0'],[X+s-1,G-29,'#ffd23f'],[X+s,G-28,'#ffd23f']]);
    turn(S,X,G-11,[8.4,8.4,8.4,7,7,6.8,6.6,6.4,6,5.8,5.6,5.4],TC,(i,j,u,t)=>j===0?TC[3]:j===3?TC[0]:null);
    S.part([[X-3,G-6,INK],[X-3,G-5,INK],[X+2,G-6,INK],[X+2,G-5,INK],[X-1,G-4,INK],[X,G-4,INK],[X-5,G-4,'#ff7a6a'],[X-4,G-4,'#ff7a6a'],[X+3,G-4,'#ff7a6a'],[X+4,G-4,'#ff7a6a']]);
  }];

  // ---- a pile of books, and the bookworm who has read them
  FR.bookpile=6;TOY.bookpile='tap';PACE.bookpile=6;
  A.bookpile=[36,36,(S,X,G,room,K)=>{
    const f=K.f,C=[[-14,28,7,['#1f3a78','#3462b4','#5c94e4','#a8d0ff'],0],[-12,25,6,['#7a1f34','#c02f3e','#ee5a52','#ffa48c'],1]];let y=G+1;
    for(const[a,w,h,c,right]of C){y-=h;const x=X+a;S.part(scan(x,y,x+w-1,y+h-1,(p,q)=>{const i=right?w-1-(p-x):p-x,j=q-y;if(i<4){return j===0&&i===0||j===h-1&&i===0?null:j===0?c[3]:i===0?c[right?1:3]:j===h-1?c[0]:c[2]}if(j===0)return c[3];if(j===h-1)return c[1];if(i>w-2)return null;return j===1?'#c8b48c':(j&1)?'#fff8e4':'#e8dab8'}),1);S.part(right?[...fill(x+w-3,y+2,2,1,GOLD[2]),...fill(x+w-3,y+h-3,2,1,GOLD[2])]:[...fill(x+1,y+2,2,1,GOLD[2]),...fill(x+1,y+h-3,2,1,GOLD[2])])}
    // a ribbon marks somebody's place
    S.part([...fill(X+7,G-5,2,6,RED[2]),[X+7,G,RED[1]]],1);
    // an open book on top, and the worm reading it through round glasses
    const t=y-1;S.part(scan(X-13,t-5,X+13,t,(p,q)=>{const u=abs(p-X+.5),e=t-3+sin(u/13*PI*.9)*-1.6+(u<1.6?1.4:0);return u>12.6||q<e||q>t?null:q===t?'#8a4ac0':u<1?'#c8b48c':q<e+1.3?'#ffffff':'#f0e4c8'}),1);
    const up=[0,0,1,2,2,1][f],GRN=['#4a8a2c','#7cc044','#b4e868','#ecffb0'],wx=X+3;
    tube(S,[[wx+8,t-3],[wx+6,t-6-up*.5],[wx+3,t-4],[wx,t-6-up*.6],[wx-2,t-9-up*.6]],4,GRN);S.blob([[wx-3,t-11-up*.6,4.4,4,GRN]],1);
    {const x=wx-3,q=R(t-11-up*.6);S.part([[x-3,q-1,INK],[x-2,q-2,INK],[x-1,q-1,INK],[x-2,q,INK],[x-3,q,INK],[x-1,q,INK],[x-3,q-2,INK],[x-1,q-2,INK],[x-2,q-1,'#ffffff'],[x,q-1,INK],[x+1,q-2,INK],[x+2,q-2,INK],[x+3,q-2,INK],[x+1,q-1,INK],[x+2,q-1,'#ffffff'],[x+3,q-1,INK],[x+1,q,INK],[x+2,q,INK],[x+3,q,INK],[x-1,q+2,'#c0486a'],[x,q+2,'#c0486a']]);S.part([[x-2,q-5,GRN[1]],[x-2,q-6,RED[2]],[x+2,q-5,GRN[1]],[x+2,q-6,RED[2]]],1)}
  }];

  // ---- tea for one, with a biscuit
  FR.teaset=6;TOY.teaset='bell';
  A.teaset=[36,30,(S,X,G,room,K)=>{
    const f=K.f,BL='#4a78cc',RO='#f07a98';
    // the tray
    S.part(scan(X-16,G-3,X+16,G,(x,y)=>abs(x-X)>15.6-(y===G?1:0)?null:y===G-3?WOOD[3]:y===G?WOOD[0]:WOOD[x<X-6?2:1]),1);
    // the pot: spout, handle, lid, roses painted round it
    const px=X-5;S.limb([px+7,G-10],[px+12.6,G-17],3.6,2.2,PORC,1);tube(S,[[px-7,G-15],[px-10.4,G-16],[px-10.6,G-10],[px-7,G-7.6]],2,PORC);
    S.blob([[px,G-10.6,8.6,7.4,PORC]],1);S.part(fill(px-4,G-4,8,1,PORC[1]),1);S.blob([[px,G-17,5.4,2.4,PORC]],1).blob([[px,G-20,1.8,1.7,GOLD]],1);
    for(let i=-4;i<4;i++)S.part([[px+i,G-16,i&1?BL:'#8cb0ec']]);
    for(const[a,b]of[[-3,-10],[3,-9]])S.part([[px+a,G+b-1,RO],[px+a-1,G+b,RO],[px+a+1,G+b,RO],[px+a,G+b+1,RO],[px+a,G+b,'#ffd0dc'],[px+a-2,G+b+1,LEAF[2]],[px+a+2,G+b+1,LEAF[2]]]);S.part([[px,G-6,LEAF[2]],[px-1,G-7,LEAF[2]],[px+1,G-7,LEAF[2]]]);
    // the cup on its saucer
    const cx=X+9;S.part(scan(cx-6,G-5,cx+6,G-3,(x,y)=>abs(x-cx)>6-(y-G+4>0?1.6:0)?null:y===G-5?'#ffffff':PORC[1]),1);tube(S,[[cx+4,G-10],[cx+6.6,G-10],[cx+6,G-7],[cx+3.6,G-6.6]],1.3,PORC);
    turn(S,cx,G-11,[4.6,4.6,4.4,4,3.4,2.6],PORC,(i,j)=>j===0?'#c87838':j===2?(i&1?BL:'#8cb0ec'):null);
    // a heart biscuit against the pot, and steam from cup and spout
    S.map(['.XX.XX.','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'],{X:'#e0a45c'},px-3,G-5,1).part([[px-2,G-4,'#ffd8a0'],[px-1,G-4,'#ffd8a0'],[px-2,G-3,'#ffd8a0'],[px+1,G-3,'#a86a30'],[px,G-2,'#a86a30']]);
    const o=[];for(const[x,y,k]of[[cx,G-13,0],[cx-2,G-13,3]])for(let i=0;i<7;i++){const t=i/7;if(mod(i+f+k,6)<4)o.push([x+sin(i*.9-f/6*2*PI+k)*1.4,y-i,t<.5?'#ffffff':'#dce8fa'])}air(S,o);
  }];

  // ---- a plush penguin with a button eye look and a warm scarf
  TOY.plushpenguin='pop';
  A.plushpenguin=[32,34,(S,X,G)=>{
    const NV=['#1e2a5a','#34488c','#5470c0','#94b0ec'],WH=['#b8c0dc','#e4eaf8','#ffffff','#ffffff'];
    // flippers held out for a hug, feet stuck out in front
    S.blob([[X-10.6,G-12,3.4,5.4,NV]],1).blob([[X+10.6,G-12,3.4,5.4,NV]],1);
    S.blob([[X,G-9.6,10,9.6,NV]],1);S.blob([[X,G-7.6,7.2,7.2,WH]]);S.part([[X,G-6,WH[0]],[X,G-4,WH[0]],[X,G-8,WH[0]],[X-1,G-5,WH[1]]]);
    S.blob([[X-5.4,G-1.8,4,2.6,OR]],1).blob([[X+5.4,G-1.8,4,2.6,OR]],1);S.part([[X-6,G-2,OR[1]],[X-4,G-2,OR[1]],[X+5,G-2,OR[1]],[X+7,G-2,OR[1]]]);
    // the head: a white face with a peak, tuft of wool
    S.blob([[X,G-20.6,9.6,8.4,NV]],1);S.blob([[X-3.6,G-19.4,4.4,5,WH],[X+3.6,G-19.4,4.4,5,WH],[X,G-17,6,3.6,WH]]);
    S.part([...fill(X-5,G-21,2,3,INK),...fill(X+3,G-21,2,3,INK),[X-5,G-21,'#ffffff'],[X+3,G-21,'#ffffff'],...fill(X-7,G-17,2,2,'#ffaab4'),...fill(X+5,G-17,2,2,'#ffaab4')]);S.part([...fill(X-2,G-18,4,1,OR[2]),...fill(X-1,G-17,2,1,OR[1]),[X-2,G-18,OR[3]]],1);
    S.part([[X-1,G-29,NV[2]],[X,G-30,NV[2]],[X+1,G-29,NV[1]],[X+2,G-30,NV[1]]],1);
    // stitches and the scarf
    S.part([[X-7,G-25,NV[3]],[X-5,G-27,NV[3]],[X+8,G-23,NV[2]],[X-9,G-8,NV[3]],[X-9,G-6,NV[3]]]);
    S.part(scan(X-9,G-15,X+9,G-11,(x,y)=>{const e=G-13.4+(1-((x-X)/9)**2)*1.4;return abs(x-X)>8.4||abs(y-e)>1.7?null:mod(x-X+30,4)<2?RED[x<X?2:1]:'#fff0dc'}),1);S.part(scan(X+3,G-11,X+6,G-5,(x,y)=>y===G-5?((x&1)?'#fff0dc':null):mod(y,4)<2?'#fff0dc':RED[2]),1);
  }];

  // ---- a laptop with a tiny game half finished on it
  FR.laptop=6;TOY.laptop='tap';GL.laptop={c:'#8fd8ff',y:16,r:20};
  A.laptop=[36,32,(S,X,G,room,K)=>{
    const f=K.f,AL=['#6c7494','#a4acc8','#d8def0','#ffffff'],W=27,x0=X-13,y0=G-25;
    S.part(scan(x0,y0,x0+W-1,y0+19,(x,y)=>{const a=Math.min(x-x0,x0+W-1-x),b=y-y0;return a===0&&b===0?null:a===0?AL[x===x0?3:0]:b===0?AL[3]:b===19?AL[0]:a===1||b===1||b===18?'#1c1a2e':'#1f3f86'}),1);
    // the screen: sky, ground, a hopping hero and a star to catch
    const L=x0+2,T=y0+2;S.part(scan(L,T,L+22,T+15,(x,y)=>{const j=y-T,i=x-L;if(j>12)return j===13?'#8cf08a':(mod(i+f*2,6)<3?'#b87848':'#96603a');if(hyp(i-4,j-3)<1.8)return'#fff4b0';if(j>9&&abs(mod(i+f,12)-6)<13-j-0&&j>10)return'#3f9a7a';return j<5?'#3f7ae0':j<9?'#5ca4f4':'#8cd0ff'}));
    const h=[0,3,5,5,3,0][f],hx=L+8,hy=T+12-h;S.part([...fill(hx,hy-3,4,3,'#ff6a8a'),[hx+2,hy-2,'#ffffff'],[hx+3,hy-2,INK],[hx,hy,'#b83460'],[hx+3,hy,'#b83460'],[hx,hy-4,'#ff6a8a'],[hx+3,hy-4,'#ff6a8a']]);
    if(f!==3)S.part([[L+16,T+3,'#ffe14a'],[L+15,T+4,'#ffe14a'],[L+16,T+4,'#ffffff'],[L+17,T+4,'#ffe14a'],[L+16,T+5,'#ffb52a']]);for(let i=0;i<3;i++)S.part([[L+16+i*2,T+1,'#ff8aa4']]);S.part([[L,T,'#cfe8ff'],[L+1,T,'#cfe8ff'],[L,T+1,'#cfe8ff']]);
    // the keyboard, coming towards you, and the feet
    S.part(scan(X-16,G-5,X+16,G,(x,y)=>{const j=y-G+5,w=13+j*.62;return abs(x-X)>w?null:j===0?AL[1]:j===5?AL[0]:j===4?AL[3]:mod(x-X+40+j,3)===0||j===0?AL[2]:abs(x-X)>w-1.6?AL[2]:j===3&&abs(x-X)<4?AL[1]:'#4a5070'}),1);
    S.part([[X-9+f*3,G-3,'#8fe0ff'],[X-8+f*3,G-3,'#8fe0ff']]);
    // a cat sticker on the corner of the frame
    S.part([[x0+W-4,y0+18,'#ffd23f'],[x0+W-3,y0+18,'#ffd23f']]);
  }];

  // ---- sweets café: a parfait as tall as it can be
  FR.parfait=6;TOY.parfait='bell';PACE.parfait=6;
  A.parfait=[30,36,(S,X,G,room,K)=>{
    const f=K.f,CR=['#e0b8a4','#f8e0cc','#fffaf0','#ffffff'],GLS='#e8faff';
    // sticks at the back: a wafer and a chocolate straw
    S.limb([X+4,G-22],[X+8,G-31],3,3,['#8a5028','#c48a4c','#e8b878','#ffe0ac'],1).part([[X+5,G-26,'#8a5028'],[X+6,G-28,'#8a5028'],[X+7,G-30,'#8a5028']]);S.limb([X+1,G-22],[X+3,G-31],1.8,1.8,['#3a1c14','#6a3420','#9a5a34','#d09060'],1);
    // cream swirls, half a strawberry, a mint leaf, a cherry
    S.blob([[X-4,G-20,5,3.6,CR],[X+4,G-20,5,3.6,CR],[X,G-23,5,3.6,CR],[X-.4,G-26,3.2,2.8,CR]],1);S.part([...line([X-6,G-19],[X-2,G-21],'#f4b8c4'),...line([X+1,G-19],[X+5,G-21],'#f4b8c4'),...line([X-3,G-23],[X+2,G-24],'#f4b8c4')]);
    S.blob([[X-6.6,G-22.6,3.2,3.8,RED]],1).part([[X-7,G-24,'#ffe8b0'],[X-6,G-22,'#ffe8b0'],[X-8,G-22,'#ffe8b0'],[X-7,G-20,'#ffe8b0'],[X-8,G-26,LEAF[2]],[X-7,G-26,LEAF[1]],[X-6,G-26,LEAF[2]],[X-7,G-27,LEAF[2]]]);
    S.blob([[X-.6,G-28.4,2.6,2.5,['#8a1030','#d42448','#ff5a70','#ffb0b0']]],1).part([[X-2,G-29,'#ffffff']]).part(line([X,G-31],[X+2,G-33],'#5a8a3c'));
    // the glass, with its layers
    const w=j=>8.4-j*.28,LAY=j=>j<3?['#ffd9e2','#ffc0d0']:j<6?['#ff8aa4','#e8587c']:j<8?['#fffaf0','#ecdcc8']:j<11?['#e8b870','#c88c44']:j<13?['#fffaf0','#ecdcc8']:['#a8f0d0','#6cc8a4'];
    S.part(scan(X-9,G-18,X+9,G-3,(x,y)=>{const j=y-G+18,q=w(j),u=x-X+.5;if(abs(u)>q)return null;if(j===0)return'#ffffff';if(abs(u)>q-1)return u<0?'#ffffff':'#a8c8e0';if(u<-q+3&&u>-q+1.6)return GLS;const L=LAY(j+(sin(x*1.1)>.5?1:0));return j===4&&mod(x,4)===1?'#ffe8b0':L[u<q*.3?0:1]}),1);
    S.part(fill(X-1,G-2,3,1,'#cfe8f6')).part(scan(X-6,G-1,X+6,G,(x,y)=>abs(x-X)>(y===G?6:4.6)?null:y===G?(x<X?'#e8faff':'#a8c8e0'):'#ffffff'),1);
    const t=[[X-7,G-12,0],[X+3,G-24,2],[X+5,G-8,4]];t.forEach(([x,y,k])=>{const q=mod(f+k,6);if(q<2)twinkle(S,x,y,'#ffffff',1+(q===1?1:0))});
  }];

  // ---- spooky mansion: a crystal ball with weather in it
  FR.crystalball=6;TOY.crystalball='sparkle';GL.crystalball={c:['#c88aff','#8affd8'],y:18,r:24};
  A.crystalball=[32,34,(S,X,G,room,K)=>{
    const f=K.f,P=['#2a1454','#5a2ca0','#9a62e4','#dcb8ff'],cy=G-18.6,r=10.6,a=f/6*2*PI,see=f>2&&f<5;
    S.part(scan(X-12,cy-12,X+12,cy+12,(x,y)=>{const dx=x-X+.5,dy=y-cy,d=hyp(dx,dy);if(d>r)return null;if(d>r-1)return dx+dy<0?'#d8c4ff':'#4a2a8a';const an=Math.atan2(dy,dx),s=cos(an*2-d*.62+a),l=-(dx+dy)/r;if(!see&&s>.72&&d>1.6)return s>.93?'#c8fff0':P[3];if(!see&&s>.3)return P[2];return l>.75?P[2]:l>-.35?P[1]:P[0]}),1);
    // something looks back out of it now and then
    if(see){const o=f===4?0:1;for(const q of[-1,1])S.part([[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],...(o?[[1,-1],[2,-1],[0,-1],[1,2]]:[])].map(([u,v])=>[X+(q<0?-6+u:4-u)+(q<0?0:1),cy-1+v,'#b4ffe8'])).part(o?[[X+(q<0?-5:4),cy,P[0]],[X+(q<0?-5:4),cy-1,P[0]]]:[]);S.part([[X-3,cy+4],[X-2,cy+5],[X-1,cy+4],[X,cy+5],[X+1,cy+4],[X+2,cy+5],[X+3,cy+4]].map(p=>[...p,'#b4ffe8']))}
    S.part([[X-6,cy-5,'#ffffff'],[X-5,cy-6,'#ffffff'],[X-6,cy-6,'#ffffff'],[X-7,cy-4,'#ffffff'],[X-4,cy-7,'#ffffff'],[X+6,cy+5,'#e8d4ff'],[X+5,cy+6,'#e8d4ff']]);
    // the stand: golden claws on a carved foot with a bat's face
    for(const s of[-1,1])tube(S,[[X+s*4,G-6],[X+s*9,G-8],[X+s*10.4,G-13]],2.4,GOLD);turn(S,X,G-8,[7,6,5,4.4,6,8,9.4,10.4,10.4],GOLD,(i,j,u,t)=>j===3?GOLD[0]:j===8?GOLD[t?1:0]:j===5?GOLD[3]:null);
    S.blob([[X,G-3,2,2,['#1c7a5a','#34c08a','#8affd0','#ffffff']]],1);
    [[X-11,G-27,0],[X+11,G-25,3]].forEach(([x,y,k])=>{const q=mod(f+k,6);if(q<3)twinkle(S,x,y,'#e8d0ff',[1,2,1][q])});
  }];

  // ---- dinosaur jungle: an egg that is nearly ready
  FR.dinoegg=6;TOY.dinoegg='pop';PACE.dinoegg=5;
  A.dinoegg=[34,34,(S,X,G,room,K)=>{
    const f=K.f,EG=['#b08c68','#e0c49a','#fbeccc','#ffffff'],TE=['#1c6a68','#34a094','#74d8c0','#c4fff0'],ST=['#7a5228','#b8843c','#e4b860','#ffe8a4'],tilt=[0,-.12,.12,-.08,0,0][f],cy=G-15,open=f>2;
    // the nest behind
    S.part(scan(X-15,G-8,X+15,G,(x,y)=>((x-X)/14.4)**2+((y-G+3)/4.6)**2>1?null:ST[1]),1);
    const ex=(x,y)=>{const a=x-X+.5,b=y-G+4,c=cos(tilt),s=sin(tilt);return[a*c+b*s,-a*s+b*c-4+0]};
    S.part(scan(X-13,G-31,X+13,G-1,(x,y)=>{const[u,v]=ex(x,y),t=v+13,k=t<0?14.6:12,w=10.4,d=(u/w)**2+(t/k)**2;if(d>1)return null;const l=-u/w*.6-t/k*.6,b=[[-4,-19,3],[5,-14,3.4],[-6,-8,3],[1,-24,2],[4,-5,2.4],[8,-20,1.8]].some(([a,q,r])=>hyp(u-a,(v-q))<r);
      const z=v+16.4+[0,1.4,0,-1.4][mod(R(u),4)];const crack=abs(z)<.8&&abs(u)<(open?8.6:[5,6,7][f]);if(crack)return'#3a2430';
      const c=b?TE:EG;return c[l>.5?3:l>-.05?2:l>-.5?1:0]}),1);
    // a piece has come away, and somebody is looking out
    if(open){S.part(poly([[X-5,G-18],[X-3,G-21],[X,G-20],[X+3,G-22],[X+6,G-19],[X+5,G-14],[X+1,G-12],[X-3,G-13]],()=>'#24182c'),1);if(f===4)S.part([...line([X-2,G-17],[X+3,G-17],'#7ae08a')]);else S.part(scan(X-3,G-20,X+4,G-13,(x,y)=>{const d=hyp(x-X-.5,y-G+16.6);return d>3?null:d>2.2?'#4ab86a':abs(x-X-.5)<.8?INK:x<X&&y<G-17?'#ffffff':'#ffd84a'}));S.part([[X-4,G-14,'#7ae08a'],[X+4,G-14,'#4ab86a']]);
      S.shard(X+13,G-3,5,4,-160,EG,1)}
    // straw and leaves in front
    for(let i=0;i<11;i++){const x=X-14+i*2.8;S.limb([x-3,G-1-(i%3)],[x+3,G-4+(i*2%3)],1.8,1.4,ST,1)}S.part(fill(X-12,G,25,1,ST[0]));S.shard(X-14,G-2,8,4.4,-24,LEAF,1).shard(X+14,G-1,8,4.4,206,LEAF,1);
    if(f===1||f===2)air(S,[-1,1].flatMap(s=>[[X+s*13,G-22,'#ffffff'],[X+s*14,G-20,'#ffffff'],[X+s*13,G-18,'#ffffff']]));
  }];

  // ---- retro game world: a pocket game, switched on
  FR.handheld=6;TOY.handheld='coin';GL.handheld={c:'#b4ff9a',y:22,r:18};
  A.handheld=[28,36,(S,X,G,room,K)=>{
    const f=K.f,B=['#8a1c6a','#d63a9c','#ff72c0','#ffc4e6'],L=X-10,T=G-30,w=20,h=31;
    S.part(scan(L,T,L+w-1,T+h-1,(x,y)=>{const a=Math.min(x-L,L+w-1-x),b=y-T,c=T+h-1-y;if(a+b<2||a+c<2)return null;return b===0?B[3]:x===L?B[3]:c===0||x===L+w-1?B[0]:x===L+w-2||c===1?B[1]:B[2]}),1);
    S.part(scan(L+2,T+3,L+w-3,T+16,(x,y)=>x===L+2&&y===T+3||x===L+w-3&&y===T+3?null:'#2a2450'),1);S.part([[L+3,T+9,f<5?'#ff5a5a':'#6a2a3a'],[L+3,T+10,'#6a2a3a']]);
    // the picture: green, with a ship and three things to dodge
    const sx=L+5,sy=T+5;S.part(scan(sx,sy,sx+10,sy+9,(x,y)=>x===sx||y===sy?'#8cc83a':'#c4f06a'));S.part([[2,0],[5,1],[8,0]].flatMap(([a,o])=>{const y=mod(f*1.5+o*4,9);return[[sx+a,sy+y,'#2a6a3a'],[sx+a+1,sy+y,'#2a6a3a'],[sx+a,sy+y+1,'#2a6a3a'],[sx+a+1,sy+y+1,'#2a6a3a']]}).filter(([,y])=>y<sy+9.5));
    const px=sx+1+[1,2,4,6,5,3][f];S.part([[px+1,sy+7,'#1a4a2c'],[px,sy+8,'#1a4a2c'],[px+1,sy+8,'#1a4a2c'],[px+2,sy+8,'#1a4a2c'],[px,sy+9,'#1a4a2c'],[px+2,sy+9,'#1a4a2c']]);S.part([[L+w-5,T+4,'#7a74b4'],[L+w-6,T+4,'#7a74b4']]);
    // the cross, two buttons, two pills and the little holes
    S.part([...fill(L+4,T+19,2,6,DARK[2]),...fill(L+2,T+21,6,2,DARK[2]),[L+4,T+19,DARK[3]],[L+2,T+21,DARK[3]],[L+3,T+21,DARK[3]]],1);
    S.blob([[L+16,T+20,2,2,['#1c6a9a','#2cb4e0','#7ceaff','#ffffff']]],1).blob([[L+12.4,T+23,2,2,['#9a7a10','#e4b81c','#ffe85a','#ffffff']]],1);S.part([...fill(L+6,T+27,3,1,B[0]),...fill(L+10,T+27,3,1,B[0])]);S.part([[L+15,T+28,B[0]],[L+14,T+26,B[0]],[L+16,T+26,B[0]]]);
    // a star charm on a cord
    tube(S,[[L+1,T+3],[L-1,T+5],[L-1,T+9+(f%3===1?1:0)]],1,['#5a5a9a','#8a8ac8','#b8b8ea','#ffffff']);S.part(star(L-1,T+12+(f%3===1?1:0),3,()=>'#ffd23f'),1);
  }];

  // ---- New Year shrine: boxes of New Year food, one of them open
  TOY.osechi='thud';
  A.osechi=[36,34,(S,X,G)=>{
    const LQ=['#1a0a14','#34121e','#5c2030','#a05058'],VE=['#8c1c1c','#d0342c','#f4604c','#ffac94'];
    const bx=(y,w,h,c,m)=>S.part(scan(X-w,y,X+w-1,y+h-1,(p,q)=>{const i=p-X+w,j=q-y;return j===0?c[3]:i===0?c[3]:j===h-1||i===2*w-1?c[0]:j===1||j===h-2?GOLD[i<w?2:1]:i<w*.7?c[2]:c[1]}),1).part(m);
    // two closed boxes, black over red, with gold waves and a plum blossom
    const fl=(x,y,c)=>[[x,y-1,c],[x-1,y,c],[x+1,y,c],[x-1,y+1,c],[x+1,y+1,c],[x,y,'#fff2a8']];
    bx(G-6,15,7,LQ,[...fl(X-9,G-3,'#ff9cb4'),...fl(X+9,G-3,'#ff9cb4'),...[-4,0,4].flatMap(a=>[[X+a-1,G-2,GOLD[2]],[X+a,G-3,GOLD[2]],[X+a+1,G-2,GOLD[2]]])]);bx(G-13,15,7,VE,[...[-10,-6,-2,2,6,10].flatMap(a=>[[X+a-1,G-9,GOLD[3]],[X+a,G-10,GOLD[3]],[X+a+1,G-9,GOLD[2]]])]);
    // the top one open and full, seen a little from above
    S.part(scan(X-15,G-25,X+14,G-14,(x,y)=>x===X-15||y===G-25?LQ[3]:x===X+14||y===G-14?LQ[0]:x===X-14||x===X+13||y===G-24||y===G-15?GOLD[x+y<X+G-20?2:1]:'#6a1420'),1);
    // nine little rooms: egg roll, fish cake, black beans, chestnut, greens
    S.part([...scan(X-13,G-23,X-7,G-20,(x,y)=>hyp(x-X+11.5,y-G+21.5)<1.9||hyp(x-X+7.9,y-G+21.5)<1.9?(abs(hyp(x-X+11.5,y-G+21.5)-1)<.4||abs(hyp(x-X+7.9,y-G+21.5)-1)<.4?'#e09a2c':'#ffe07a'):null),...scan(X-13,G-19,X-7,G-16,(x,y)=>rnd(x,y,2)>.2?(mod(x+y,3)===0?'#8a8ac0':'#241a34'):'#4a3a5e'),
      ...[0,3].flatMap(a=>[...fill(X+6+a,G-23,3,1,'#ff8ca4'),...fill(X+6+a,G-22,3,2,'#ffffff'),[X+8+a,G-22,'#e0dcec'],[X+8+a,G-21,'#e0dcec']]),...scan(X+6,G-19,X+12,G-16,(x,y)=>mod(x-X,3)===0?'#c88420':y===G-19?'#ffe88a':'#ffc83e'),...fill(X-6,G-23,12,8,'#2f7f50'),...fill(X-6,G-23,12,1,'#55b066')]);
    S.part([...fill(X-6,G-23,1,8,'#3a0c16'),...fill(X+5,G-23,1,8,'#3a0c16'),...fill(X-13,G-20,7,1,'#3a0c16'),...fill(X+6,G-20,7,1,'#3a0c16')]);
    // a fine red prawn across the middle, feelers over the edge
    S.part([...line([X+3,G-22],[X+5,G-29],'#ff8a6a'),...line([X+4,G-22],[X+11,G-28],'#ff8a6a')]);tube(S,[[X+3,G-21],[X,G-22.4],[X-3,G-20.6],[X-3.4,G-18],[X-1,G-16.6]],3.4,['#a82c1c','#ec5a34','#ff8a5c','#ffd4b4']);S.part([[X,G-23,'#fff0dc'],[X-2,G-21,'#fff0dc'],[X-3,G-19,'#fff0dc'],[X+4,G-22,INK]]);S.shard(X-1,G-16.6,4.6,4,20,['#a82c1c','#ec5a34','#ff8a5c','#ffd4b4'],1);
  }];

  // ---- ice palace: cocoa with marshmallows, too hot to drink yet
  FR.hotcocoa=6;TOY.hotcocoa='heal';GL.hotcocoa={c:'#ffd0a0',y:14,r:16};
  A.hotcocoa=[34,36,(S,X,G,room,K)=>{
    const f=K.f,M=['#4a62b0','#7c9ae0','#b4d0fa','#eef6ff'],CO=['#3a1a14','#6a3422','#a05c38','#d49a68'],x0=X-2,bob=[0,0,1,1,1,0][f];
    tube(S,[[x0+8,G-14],[x0+14,G-14.6],[x0+14.4,G-7],[x0+8,G-4.6]],3,M);
    S.part(scan(x0-10,G-20,x0+10,G-14,(x,y)=>{const d=((x-x0+.5)/9.8)**2+((y-G+17)/2.8)**2;return d>1?null:d>.74?(y<G-17?M[2]:'#ffffff'):(x<x0-3&&y<G-17?CO[2]:CO[1])}),1);
    // marshmallows, one with a face
    const mm=(x,y,w)=>S.part(scan(x-w,y-5,x+w,y+1,(p,q)=>{const a=abs(p-x),b=q-y;return a>w-.4&&(b===-5||b===1)?null:b===-5?'#ffffff':p<x-w*.3?'#ffffff':p<x+w*.5?'#fff0ec':'#f0d0d4'}),1);
    mm(x0+5,G-17+bob*.6,3);mm(x0-6,G-17-bob*.6+.6,2.6);mm(x0-.6,G-18-bob,3.4);S.part([[x0-2,G-20-bob,INK],[x0+1,G-20-bob,INK],[x0-1,G-19-bob,'#e0607c'],[x0,G-19-bob,'#e0607c'],[x0-3,G-19-bob,'#ffb0b8'],[x0+2,G-19-bob,'#ffb0b8']]);
    // the mug: a snowflake knitted round it
    turn(S,x0,G-16,[10,10,10,10,10,10,10,10,10,10,9.8,9.6,9.2,8.6,8,7.4,7.4].slice(0,17),M,(i,j,u,t)=>{const e=2.4*sqrt(Math.max(0,1-u*u));if(j<e-.4)return CO[1];if(j<e+.7)return'#ffffff';return j===5||j===13?(mod(i,2)?'#ffffff':null):j===15?M[Math.max(0,t-1)]:null});
    S.part([[0,-3],[0,-2],[0,-1],[0,0],[0,1],[0,2],[0,3],[-3,0],[-2,0],[-1,0],[1,0],[2,0],[3,0],[-2,-2],[2,-2],[-2,2],[2,2],[-1,-1],[1,1],[-1,1],[1,-1],[-1,-3],[1,-3],[-1,3],[1,3]].map(([a,b])=>[x0-1+a,G-7+b,'#ffffff']));
    // steam in two slow curls
    const o=[];for(const[x,k]of[[x0-3,0],[x0+4,2]])for(let i=0;i<9;i++)if(mod(i+f+k,6)<4){const a=x+sin(i*.8-f/6*2*PI+k)*1.7;o.push([a,G-24-i,i<5?'#ffffff':'#dce8fa']);if(i<6)o.push([a+1,G-24-i,'#e8f0fc'])}air(S,o);
  }];

  // ---- music stage: a boombox with the volume up
  FR.boombox=6;TOY.boombox='music';GL.boombox={c:['#ff7ad8','#7ac8ff'],y:12,r:20};
  A.boombox=[36,36,(S,X,G,room,K)=>{
    const f=K.f,B=['#3a1a7a','#6a34c8','#9c6af4','#d8b8ff'],b=[1.2,.6,0,1,.3,0][f],L=X-15,T=G-18,w=31,h=19;
    tube(S,[[X-11,T+1],[X-11,T-5],[X+11,T-5],[X+11,T+1]],2,STEEL);S.limb([X+13,T],[X+14,T-9],1,1,STEEL,1).blob([[X+14,T-9.6,1.3,1.3,GOLD]],1);
    S.part(scan(L,T,L+w-1,T+h-1,(x,y)=>{const i=Math.min(x-L,L+w-1-x),j=Math.min(y-T,T+h-1-y);if(i+j<1)return null;return y===T?B[3]:x===L?B[3]:y===T+h-1||x===L+w-1?B[0]:y===T+h-2?B[1]:y<T+5?B[2]:B[1]}),1);
    // buttons, the dial and lights along the top
    for(let i=0;i<5;i++)S.part(fill(L+3+i*3,T-1,2,1,['#ff5a7a','#ffd23f','#7dff8a','#5ad0ff','#ffffff'][i]),1);
    S.part(fill(L+3,T+2,25,2,'#160c30'));for(let i=0;i<12;i++)S.part(fill(L+4+i*2,T+2,1,2,i<[11,8,5,10,6,3][f]?(i>9?'#ff5a5a':i>6?'#ffd23f':'#7dff8a'):'#34246a'));
    // two speakers that push at the air, a tape turning between them
    for(const[s,c]of[[-1,['#a81c84','#ff5ac8','#ffc4ee']],[1,['#1c5ab0','#4ab0ff','#c8ecff']]]){const x=X+s*9.4,y=T+11.5;S.part(scan(x-6,y-6,x+6,y+6,(p,q)=>{const dx=p-x,dy=q-y,d=hyp(dx,dy);return d>5.8?null:d>4.8?STEEL[dx+dy<-1?3:dx+dy<3?2:1]:d<1.5+b*.6?(dx+dy<-.6?'#ffffff':c[1]):abs(d-3-b*.6)<.6?c[0]:'#160c30'}),1)}
    S.part(scan(X-3,T+7,X+3,T+15,(x,y)=>x===X-3||y===T+7?'#160c30':y>T+13?'#ffd23f':'#2a1a54'));for(const y of[T+9,T+12])S.part([[X,y,'#ffffff'],[X+[1,0,-1,1,0,-1][f],y+[0,1,0,0,1,0][f],'#c8b8f0'],[X-[1,0,-1,1,0,-1][f],y-[0,1,0,0,1,0][f],'#c8b8f0']]);
    S.part([...fill(L+2,G,4,1,DARK[1]),...fill(L+w-6,G,4,1,DARK[1])]);
    // a note goes up
    const q=f,nx=X-4+sin(q)*1.2,ny=T-8-q*.4;if(f<5)air(S,[[nx,ny,'#ffffff'],[nx-1,ny,'#ff9ae0'],[nx,ny+1,'#ff9ae0'],[nx-1,ny+1,'#ff9ae0'],[nx+1,ny-3,'#ffffff'],[nx+1,ny-2,'#ffffff'],[nx+1,ny-1,'#ffffff'],[nx+1,ny,'#ffffff'],[nx+2,ny-3,'#ffffff'],[nx+3,ny-2,'#ffffff']],1);
  }];

  // ---- fairy forest: a fairy resting in a bottle (the cork has a hole in it; she can leave when she likes)
  FR.fairybottle=6;TOY.fairybottle='sparkle';GL.fairybottle={c:['#e4ff8a','#fff4b0'],y:14,r:26};
  A.fairybottle=[34,36,(S,X,G,room,K)=>{
    const f=K.f,by=G-11+[0,-.6,-1,-1,-.6,0][f],wg=[1,.45,1,.45,1,.45][f],r=12.6,cy=G-11.4,Y=R(by);
    const inside=(x,y)=>{const u=x-X+.5;return y>G?0:y>=cy-9.4?hyp(u,y-cy)<r:y>=G-26?abs(u)<4:0};
    // the glass, dusk-green inside, light spreading from her
    S.part(scan(X-13,G-26,X+13,G,(x,y)=>{if(!inside(x,y))return null;const d=hyp(x-X+.5,(y-by+1)*.95),e=!inside(x-1,y)||!inside(x+1,y)||!inside(x,y+1);if(e)return x<X-3?'#f4fff8':x<X+4?'#a8e0c8':'#5a9a90';return d<7.4?'#d4f07a':d<8.6?(((x+y)&1)?'#d4f07a':'#6cb468'):d<10.4?'#3f8a68':'#235a58'}),1);
    S.part(scan(X-10,G-4,X+10,G-1,(x,y)=>inside(x-1,y)&&inside(x+1,y)&&y>G-3.6+abs(sin(x*1.1))*1.4?(rnd(x,y,3)>.6?LEAF[3]:LEAF[2]):null));
    // herself: four wings, red hair in a bun, a petal dress, bare feet
    for(const q of[-1,1])S.part(scan(X-11,Y-8,X+11,Y+6,(x,y)=>{const u=(x-X+.5)*q,v=y-Y;if(u<2)return null;const a=((u-5.4)/(3.6*wg+.8))**2+((v+3)/3.6)**2,b=((u-4.4)/(2.6*wg+.8))**2+((v-2.4)/2.2)**2;return a<1?(a>.62?'#ffffff':'#bfe6ff'):b<1?(b>.6?'#ffffff':'#e0ccff'):null}));
    S.map(['...hh...','..hhhh..','.hHHhhh.','.hssshh.','.hesesh.','.pssssp.','..sPPs..','..PPPp..','.PPPPpp.','.PqPqpq.','...s.s..','...s.s..'],{h:'#d8582c',H:'#ff9a54',s:'#ffe0c4',e:'#4a2a3a',p:'#e8609a',P:'#ff94c2',q:'#ffd0e4'},X-4,Y-8,1);S.part([[X-3,Y-3,'#ff9aa8'],[X+2,Y-3,'#ff9aa8']]);
    // light on the glass, the lip, the cork with its air hole, a ribbon round the neck
    S.part([[-9,-5],[-10,-4],[-10,-3],[-10,-2],[-10,-1],[-8,-6],[-9,-4]].map(([a,b])=>[X+a,R(cy)+b,'#ffffff'])).part([[X+8,R(cy)+6,'#c8f4e0'],[X+9,R(cy)+5,'#c8f4e0'],[X+7,R(cy)+7,'#c8f4e0']]);
    turn(S,X,G-31,[3,3.6,3.6,3.4],['#8a5a34','#bc8850','#e4b87c','#ffe0b0'],(i,j)=>j===0&&i===0?'#4a2a1a':null);S.part(scan(X-6,G-27,X+5,G-25,(x,y)=>x<X-3?'#ffffff':x<X+2?'#d4f0e8':'#8cc0b4'),1);
    S.part([...fill(X-5,G-23,10,2,PINK[1]),...fill(X-5,G-23,10,1,PINK[2]),[X+4,G-24,PINK[3]],[X+5,G-24,PINK[2]],[X+6,G-25,PINK[2]],[X+7,G-24,PINK[1]],[X+6,G-23,PINK[1]],[X+5,G-21,PINK[1]],[X+6,G-20,PINK[1]]],1);
    const o=[];for(let i=0;i<4;i++){const t=mod(f/6+i*.27,1);o.push([X-13+i*8.6+sin(t*6+i)*1.2,G-19-t*11+(i%2)*3,t<.6?'#fbffb0':'#c8f06a'])}air(S,o,1);
  }];

  // ---- sky railway: an old camera that takes your picture
  FR.oldcamera=6;TOY.oldcamera='tap';PACE.oldcamera=6;GL.oldcamera={c:'#fff4d0',y:22,r:16};
  A.oldcamera=[36,34,(S,X,G,room,K)=>{
    const f=K.f,LE=['#3a1c18','#6a3426','#9a5236','#d08a5c'],GLA=['#142044','#2a4a8a','#5c9ae0','#c8ecff'],fl=f===3,L=X-13,T=G-17,w=27,h=18;
    // the flash: a silver dish on a stem
    S.limb([X+9,T],[X+9,T-4],2,2,BRASS,1);S.part(scan(X+3,T-13,X+15,T-1,(x,y)=>{const dx=x-X-9,dy=y-T+7,d=hyp(dx,dy);return d>5.8?null:d>4.8?STEEL[dx+dy<0?3:1]:fl?(d<3?'#ffffff':'#fff4b8'):d<1.8?(dx+dy<0?'#ffffff':'#d8ecff'):mod(Math.atan2(dy,dx)/PI*6,1)<.4?STEEL[3]:STEEL[2]}),1);
    // the body: leather below, brass above, a viewfinder, a winding wheel
    S.part(scan(L,T,L+w-1,T+h-1,(x,y)=>{const i=Math.min(x-L,L+w-1-x),j=y-T,c=T+h-1-y;if(i+j<2||i+c<1)return null;return j<5?BRASS[j===0?3:j===4?0:x<X-3?3:x<X+8?2:1]:c===0?BRASS[0]:c===1?BRASS[1]:x===L?LE[3]:x===L+w-1?LE[0]:rnd(x,y,6)>.8?LE[x<X-5?3:2]:LE[x<X-5?2:1]}),1);
    S.part(K.box(X-6,T-4,9,5,BRASS),1).part([...fill(X-4,T-3,5,3,GLA[1]),[X-4,T-3,GLA[3]],[X-3,T-3,GLA[2]]]);S.part(fill(L+2,T-1,4,1,'#ff6a5a'),1).part([[L+3,T-2,'#ffb0a0']]);
    // the lens: rings of brass, blue glass with a tiny you in it
    S.part(scan(X-9,G-16,X+8,G+0,(x,y)=>{const dx=x-X+.5,dy=y-G+7.6,d=hyp(dx,dy),l=-(dx+dy);if(d>7.6)return null;if(d>6.4)return BRASS[l>3?3:l>-3?2:1];if(d>5.4)return DARK[1];if(d>4.6)return BRASS[l>0?0:3];if(fl)return'#fff8d8';return hyp(dx+1.6,dy+1.8)<1.2?'#ffffff':d<1.4?GLA[0]:dy>1.4&&d>2.6?GLA[2]:d>3.6?GLA[1]:l>1?GLA[2]:GLA[1]}),1);
    // a strap, a sticker of a cloud
    tube(S,[[L,T+3],[L-2.4,T+7],[L-1.6,T+13],[L-.4,G-1]],1.6,LE);S.part([[X+9,G-4],[X+10,G-5],[X+11,G-4],[X+10,G-4],[X+8,G-4],[X+9,G-5]].map(([a,b])=>[a,b,'#e8f8ff']));
    if(fl){const o=[];for(let i=0;i<8;i++){const a=i/8*2*PI+.2;for(let k=7;k<(i%2?9:11);k++)o.push([X+9+cos(a)*k,T-7+sin(a)*k,k<9?'#ffffff':'#fff0a0'])}air(S,o.filter(([x,y])=>x>1&&x<34&&y>1),1)}
  }];

  // ---- sun palace: a crown, waiting for a head
  FR.crowncushion=6;TOY.crowncushion='gold';GL.crowncushion={c:'#ffe28a',y:18,r:20};
  A.crowncushion=[36,34,(S,X,G,room,K)=>{
    const f=K.f,CR=['#5e0c28','#9c1a3a','#d83c56','#ff9a9c'],TQ=['#0f5a62','#1c9496','#4cd0c4','#c0fff0'];
    // the cushion: fat and buttoned, gold cord round it, tassels at the corners
    S.part(scan(X-15,G-11,X+15,G,(x,y)=>{const u=(x-X)/14.6,v=(y-G+5.4)/(5.8-abs(u)*.8-(1-abs(u))*0);if(abs(u)>1||abs(v)>1)return null;const n=abs(u)**5+abs(v)**2.4;if(n>1.02)return null;if(y===G-4)return GOLD[x<X?2:1];if(y===G-5)return GOLD[x<X?3:2];const l=-u*.5-v*.8+sin((x-X)*.5)*.12;return CR[l>.62?3:l>.1?2:l>-.5?1:0]}),1);S.part(fill(X-11,G,23,1,CR[0]));
    for(const s of[-1,1]){S.blob([[X+s*14,G-4.4,2,2,GOLD]],1);S.part([[0,0],[-1,1],[0,1],[1,1],[-1,2],[0,2],[1,2]].map(([a,b])=>[X+s*14+a,G-2+b,GOLD[a<0?3:a?1:2]]),1)}
    // the crown: a band with white fur, five points with pearls, a big red stone
    const b=G-12;S.part(scan(X-10,b-6,X+10,b-1,(x,y)=>{const e=1.6*(1-((x-X)/9.6)**2);return abs(x-X)>9.4||y<b-6||y>b-3+e?null:'#6e1030'}));
    const top=u=>{const k=mod(u+2.25,4.5)-2.25;return 5+(1-abs(k)/2.25)*[5,7,8.6,7,5][Math.max(0,Math.min(4,R(u/4.5)+2))]};
    S.part(scan(X-10,b-15,X+10,b-1,(x,y)=>{const u=x-X;if(abs(u)>9.5||y<b-top(u))return null;const k=mod(u+2.25,4.5)-2.25;return y<b-top(u)+1&&k<1?GOLD[3]:k<-.6?GOLD[3]:k<1?GOLD[2]:GOLD[1]}),1);
    S.part(scan(X-10,b-5,X+10,b+2,(x,y)=>{const u=(x-X)/10,e=1.8*sqrt(Math.max(0,1-u*u)),j=y-b+5-e;return abs(u)>.98||j<0||j>5?null:j<1?GOLD[3]:j<3.4?GOLD[u<-.5?3:u<.2?2:1]:(rnd(x,y,2)>.82?'#4a3a5e':u<.3?'#ffffff':'#dcd8ec')}),1);
    for(let i=0;i<5;i++)S.blob([[X-9+i*4.5,b-[10,12,13.8,12,10][i]-.6,1.5,1.5,i===2?TQ:PORC]],1);
    S.blob([[X,b-1,2.2,2,CR]],1).part([[X-1,b-2,'#ffffff']]);S.part([[X-6,b-2,TQ[2]],[X-5,b-2,TQ[1]],[X+5,b-2,TQ[2]],[X+6,b-2,TQ[1]]]);
    [[X-6,b-9,0],[X+7,b-6,2],[X-1,b-16+3,4]].forEach(([x,y,k])=>{const q=mod(f+k,6);if(q<3)twinkle(S,x,y,'#ffffff',[1,2,1][q])});
  }];
}
