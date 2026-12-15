'use strict';
// room pieces (see js/room-more.js): corners (beanbag, sofa, hammock, castle) and lights (chochin, mushroom, lava, neon)
{
  const art=HOME_MORE.art;
  // colours of their own, dark to light like the others
  const TEAL=['#1d4f5e','#2c7f8c','#47b2b4','#95e3d8'],MOSS=['#1f4a3e','#2f6e58','#469676','#7cc79f'],PINK=['#8a2a5c','#c94a86','#f07cb0','#ffc0dc'],
    LILAC=['#4a2f7a','#7350b0','#9c7ad8','#d0bcf4'],CREAM=['#c8a57e','#ecd3ae','#fff1d8','#ffffff'],LANT=['#8a1f1c','#d23a2a','#ff6a3e','#ffb27a'],
    INK=['#14121c','#221e2c','#352f42','#4c4560'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],
    NPINK=['#a8207a','#ff3fae','#ff9ad6','#fff0fa'],NCYAN=['#1a6f9a','#2fd4ff','#a6f4ff','#ffffff'],HAZE=['#3b1f5c','#4d2470','#5a2a7c','#663088'];
  // a half dome standing on y=G0, lit from the upper left; spot(x,y) may give a colour instead
  const dome=(S,cx,G0,rx,ry,r,spot)=>{const o=[];for(let y=G0-ry;y<=G0;y++){const v=(y-G0)/ry,w=rx*Math.sqrt(Math.max(0,1-v*v));for(let x=Math.ceil(cx-w);x<=cx+w;x++){const u=(x-cx)/rx,l=-.5*u-.7*v+.2;o.push([x,y,spot&&spot(x,y)||r[l>.75?3:l>.3?2:l>-.15?1:0]])}}return S.part(o,1)};
  // a little flag on a pole whose top is (x,y)
  const flag=(S,x,y,r,K)=>S.limb([x,y],[x,y+7],1,1,K.C.gold).part([0,1,2,3].flatMap(j=>Array.from({length:6-Math.abs(j-1.5)*2|0},(_,i)=>[x+1+i,y+j,j<2?r[2]:r[1]])),1);

  art.beanbag=[80,44,(S,X,G,room,K)=>{
    S.blob([[X-4,G-11,31.5,10.5,TEAL],[X+9,G-22,18.5,14.5,TEAL,3],[X-22,G-14,11.5,8.5,TEAL,1]],1);
    // the hollow where you sit, and a soft cushion leaning in it
    S.blob([[X+1,G-15,15,4,TEAL]],0,(x,y,t)=>TEAL[Math.max(0,t-2)]); // where you sit
    S.blob([[X-8,G-21,10.5,6.5,PINK,6]],1).part([[X-11,G-24,PINK[3]],[X-10,G-25,PINK[3]],[X-9,G-25,PINK[3]]]);
  }];

  art.sofa=[86,50,(S,X,G,room,K)=>{
    const{box,C}=K;
    S.part(box(X-37,G-4,4,4,C.wood),1).part(box(X+33,G-4,4,4,C.wood),1);
    S.part(box(X-33,G-38,66,24,MOSS),1); // the back
    S.part(box(X-35,G-16,70,12,MOSS),1); // the seat
    S.part(box(X-31,G-20,31,8,MOSS),1).part(box(X,G-20,31,8,MOSS),1); // two seat cushions
    for(const s of[-1,1])S.part(box(s<0?X-41:X+31,G-28,10,24,MOSS),1).blob([[s<0?X-36:X+36,G-28,5,4,MOSS]],1);
    // buttons on the back, two plump pillows and a little blanket
    for(let i=0;i<4;i++)S.part([[X-21+i*14,G-31,MOSS[0]],[X-21+i*14,G-31+1,MOSS[3]]]);
    S.blob([[X-17,G-26,8.5,6.5,C.gold,2]],1).blob([[X+18,G-26,8.5,6.5,PINK,2]],1);
  }];

  art.hammock=[90,52,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K;
    for(const s of[-1,1]){const x=X+s*39;S.part(box(x-6,G-4,12,4,C.wood),1).limb([x,G-3],[x,G-44],4,3.5,C.wood,1).blob([[x,G-45,2.6,2.4,C.gold]],1)}
    // ropes from the posts, then the cloth with its stripes sagging in the middle
    for(const s of[-1,1])for(const d of[0,3])S.limb([X+s*38,G-40],[X+s*29,G-27+d],1,1,['#8a6a46','#c49a68','#e2c08a','#f4dcae']);
    const o=[],ST=[C.red,WHITE,C.blue,WHITE,C.gold,WHITE];
    for(let i=-30;i<=30;i++){const u=i/30,top=G-29+Math.round((1-u*u)*13),deep=Math.round(4+(1-u*u)*5);for(let j=0;j<deep;j++){const r=ST[((i+33)/6|0)%6];o.push([X+i,top+j,r[j===0?3:j>=deep-2?1:2]])}}
    S.part(o,1);
    // fringe and a pillow
    for(let i=-28;i<=28;i+=3){const u=i/30,y=G-29+Math.round((1-u*u)*13)+Math.round(4+(1-u*u)*5);S.part([[X+i,y,'#e2c08a'],[X+i,y+1,'#c49a68']])}
    S.blob([[X-20,G-25,6.5,4.5,WHITE,3]],1);
  }];

  art.castle=[92,60,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,ST=C.stone;
    // the big turret is the headboard
    const tower=(x,w,top,base,roof)=>{
      S.part(box(x,top,w,base-top,ST),1);
      for(let y=top+4;y<base;y+=5)S.part(Array.from({length:w-2},(_,i)=>[x+1+i,y,ST[1]]));
      for(let y=top+4;y<base;y+=5)for(let i=((y/5|0)%2)*3;i<w-1;i+=6)S.part([[x+1+i,y+1,ST[1]],[x+1+i,y+2,ST[1]],[x+1+i,y+3,ST[1]]]);
      for(let i=0;i<w;i+=4)S.part(box(x+i,top-3,3,4,ST),1); // battlements
      const c=x+(w-1)/2,o=[];for(let j=0;j<roof;j++){const h=(w/2+1)*(j+1)/roof;for(let i=-Math.floor(h);i<=h;i++)o.push([c+i,top-3-roof+j,i<-h*.3?PINK[3]:i<h*.35?PINK[2]:PINK[1]])}S.part(o,1);
      return c};
    const a=tower(X-44,16,G-34,G,11),b=tower(X+31,12,G-26,G-2,9);
    flag(S,Math.round(a),G-53,C.red,K);flag(S,Math.round(b),G-41,MON_C.ice,K);
    // a lit window with a little arch
    S.part(box(X-39,G-26,6,9,C.gold),1).part([[X-38,G-27,C.gold[2]],[X-37,G-28,C.gold[3]],[X-36,G-28,C.gold[3]],[X-35,G-27,C.gold[2]]],1);
    S.part(Array.from({length:8},(_,j)=>[X-36,G-25+j,ST[0]]));
    // the canopy: a gold rod from the turret, a scalloped pink top and curtains tied back
    S.limb([X-28,G-42],[X+16,G-42],2,2,C.gold,1).blob([[X+17,G-42,2.4,2.4,C.gold]],1);
    const v=[];for(let i=-28;i<=14;i++){const d=3+Math.round(Math.abs(Math.sin((i+28)*Math.PI/7))*3);for(let j=0;j<d;j++)v.push([X+i,G-41+j,j===d-1?LILAC[1]:j<2?LILAC[3]:LILAC[2]])}S.part(v,1);
    const cur=[];for(let j=0;j<22;j++){const w=Math.round(j<10?6-j*.25:3.5+(j-10)*.45);for(let i=0;i<w;i++)cur.push([X+17-i,G-38+j,i===0?LILAC[1]:i===w-1?LILAC[3]:(i+j)%5===0?LILAC[1]:LILAC[2]])}S.part(cur,1);
    S.part(box(X+13,G-29,6,2,C.gold),1);
    // the bed: frame, mattress, a pink quilt with a gold edge, a crown on the pillow
    S.part(box(X-28,G-10,60,7,C.wood),1).part(box(X-27,G-4,4,4,C.wood),1).part(box(X+27,G-4,4,4,C.wood),1);
    S.part(box(X-28,G-16,60,7,WHITE),1);
    S.part(box(X-10,G-21,42,13,PINK),1).part(box(X-10,G-21,42,3,C.gold));
    for(let i=0;i<5;i++)S.part([[X-4+i*8,G-14,PINK[3]],[X-3+i*8,G-15,PINK[3]],[X-2+i*8,G-14,PINK[3]],[X-3+i*8,G-13,PINK[3]]]);
    S.blob([[X-20,G-20,8,5.5,WHITE]],1);
    S.part([[X-22,G-27],[X-20,G-27],[X-18,G-27],[X-22,G-26],[X-21,G-26],[X-20,G-26],[X-19,G-26],[X-18,G-26],[X-22,G-25],[X-21,G-25],[X-20,G-25],[X-19,G-25],[X-18,G-25]].map(([x,y])=>[x,y,C.gold[2]]),1).part([[X-20,G-25,C.red[2]]]);
    // sparkles
    for(const[x,y]of[[X-6,G-48],[X+27,G-44],[X+4,G-31]])S.part([[x,y,'#ffffff'],[x-1,y,C.gold[3]],[x+1,y,C.gold[3]],[x,y-1,C.gold[3]],[x,y+1,C.gold[3]]]);
  }];

  art.chochin=[36,58,(S,X,G,room,K)=>{
    const{box,C}=K;
    // a wooden stand: foot, post and arm, the lantern hanging from the arm
    S.part(box(X-14,G-4,16,4,C.wood),1).limb([X-6,G-3],[X-6,G-52],3.4,3,C.wood,1).limb([X-7,G-51],[X+7,G-51],3,3,C.wood,1).limb([X+4,G-50],[X+4,G-47],1,1,INK);
    const cy=G-29,top=G-46,bot=G-12;
    S.part(box(X-1,top,11,3,INK),1);
    S.blob([[X+4,cy,11,14,LANT]],1,(x,y,t)=>(y-top)%4===1?LANT[Math.max(0,t-1)]:null);
    S.part(box(X-1,bot,11,3,INK),1).part([[X+4,bot+3,C.gold[2]],[X+4,bot+4,C.gold[1]],[X+3,bot+5,C.gold[1]],[X+5,bot+5,C.gold[1]]]);
    // a white circle with a black mark, like a shop's crest
    S.blob([[X+4,cy,5,5,K.WHITE]]);S.part([[X+3,cy-2],[X+4,cy-2],[X+5,cy-2],[X+4,cy-1],[X+2,cy],[X+3,cy],[X+4,cy],[X+5,cy],[X+6,cy],[X+4,cy+1],[X+3,cy+2],[X+5,cy+2]].map(([x,y])=>[x,y,INK[1]]));
  }];

  art.mushroom=[38,54,(S,X,G,room,K)=>{
    // grass tuft, the stem with a sleepy smile, then the big glowing cap with white spots
    S.blob([[X,G-2,13,3,MON_C.leaf]],1);
    S.limb([X,G-3],[X,G-19],12,10,CREAM,1);
    S.part([[X-3,G-11,INK[1]],[X-4,G-12,INK[1]],[X+3,G-11,INK[1]],[X+4,G-12,INK[1]],[X-1,G-9,INK[1]],[X,G-8,INK[1]],[X+1,G-9,INK[1]],[X-5,G-10,PINK[2]],[X+5,G-10,PINK[2]]]);
    S.part(Array.from({length:23},(_,i)=>[X-11+i,G-20,'#d9b58e']).concat(Array.from({length:19},(_,i)=>[X-9+i,G-19,'#f6ddb8'])),1);
    const spots=[[-8,-27,3.2],[2,-33,3.5],[9,-25,2.4],[-1,-25,2],[-12,-23,1.6],[11,-31,1.8]];
    dome(S,X,G-21,17,19,['#a8202e','#e0383c','#ff6a5a','#ffb0a0'],(x,y)=>spots.some(([a,b,r])=>(x-X-a)**2+(y-G-b)**2<=r*r)?((x-X)+(y-G)<-40?'#ffffff':'#fff0e8'):null);
    S.part([[X-9,G-35,'#ffd0c4'],[X-10,G-34,'#ffd0c4'],[X-11,G-33,'#ffd0c4']]);
  }];

  art.lava=[32,58,(S,X,G,room,K)=>{
    const o=[];
    // the metal foot narrows up to the glass; the glass swells in the middle; a small cap on top
    for(let j=0;j<13;j++){const w=Math.round(10-j*.42);for(let i=-w;i<=w;i++)o.push([X+i,G-1-j,STEEL[i<-w+2?3:i<0?2:i<w-1?1:0]])}
    S.part(o,1);
    const g=[];for(let j=0;j<32;j++){const u=j/31,w=Math.round(5+Math.sin(u*Math.PI*.9+.25)*2.6-u*1.4);for(let i=-w;i<=w;i++)g.push([X+i,G-14-j,i===-w+1?'#c070d8':i>w-2?'#4a1f6a':'#7a2c9c'])}
    S.part(g,1);
    for(const[x,y,rx,ry,r]of[[X,G-17,5,3,['#c4401a','#ff7a2a','#ffb040','#ffe08a']],[X+1,G-26,3.4,4.2,['#c42a6a','#ff4f9a','#ff8fc0','#ffd0e6']],[X-1,G-35,2.6,2.8,['#d0a010','#ffd23a','#ffee80','#ffffff']],[X+2,G-41,1.6,1.8,['#c42a6a','#ff4f9a','#ff8fc0','#ffd0e6']],[X-2,G-21,1.6,1.6,['#d0a010','#ffd23a','#ffee80','#ffffff']]])S.blob([[x,y,rx,ry,r]]);
    for(let j=0;j<20;j++)if(j%7<4)S.part([[X-3,G-18-j,'#e8b0f4']]);
    const c=[];for(let j=0;j<6;j++){const w=Math.round(4-j*.5);for(let i=-w;i<=w;i++)c.push([X+i,G-46-j,STEEL[i<0?2:1]])}S.part(c,1);
  }];

  art.neon=[44,60,(S,X,G,room,K)=>{
    const{box}=K,cy=G-33;
    // a little stand with a pole, then the dark board the tubes are fixed to
    S.part(box(X-8,G-4,17,4,STEEL),1).limb([X,G-3],[X,G-14],3,3,STEEL,1);
    S.part(box(X-19,cy-20,39,38,INK),1);
    const ring=[[X-16,cy-17],[X+16,cy-17],[X+16,cy+14],[X-16,cy+14]];
    const star=Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?6.2:14.5;return[X+Math.cos(a)*r,cy+1+Math.sin(a)*r]});
    // first the soft glow on the board, then the bright tubes with white cores
    for(let i=0;i<4;i++)S.limb(ring[i],ring[(i+1)%4],4,4,['#123a52','#164a66','#185474','#185474']);
    for(let i=0;i<10;i++)S.limb(star[i],star[(i+1)%10],5,5,HAZE);
    for(let i=0;i<4;i++)S.limb(ring[i],ring[(i+1)%4],2,2,NCYAN);
    for(let i=0;i<10;i++)S.limb(star[i],star[(i+1)%10],2.4,2.4,NPINK);
    S.part(star.filter((_,i)=>i%2===0).map(([x,y])=>[x,y,'#ffffff']));
    for(const[x,y]of[[X-11,cy-11],[X+11,cy+9],[X+12,cy-10],[X-11,cy+9]])S.part([[x,y,'#ffffff'],[x-1,y,NCYAN[2]],[x+1,y,NCYAN[2]],[x,y-1,NCYAN[2]],[x,y+1,NCYAN[2]]]);
  }];
}
