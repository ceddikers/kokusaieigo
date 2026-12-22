'use strict';
// room pieces, the ten worlds (see js/room-more.js): lights
// (teapotlamp, jackolantern, lavastone, cubelamp, lanterntower, icelantern, spotlights, bellflower, railsignal, phoenixlamp)
// The drawing tools (fill, air, flame...) come from js/room/furniture2.js, which loads before this file.
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.round,F=Math.floor,abs=Math.abs,hyp=Math.hypot;
  const{fill,poly,dots,air,tube,twinkle,flame,steam,leafy,rnd}=HOME_MORE.tools,md=(a,b)=>((a%b)+b)%b;
  const PINK=['#c4587c','#ee90a8','#ffc2ce','#ffe6ea'],CREAM=['#c8a57e','#ecd3ae','#fff1d8','#ffffff'],MINT=['#2f8a7c','#62bfa8','#a2e6cc','#dcfaec'],BRASS=['#7e4a14','#c08024','#efb840','#ffeaa0'],CRIM=['#5e0e2a','#9a1a38','#ce3350','#f4707e'],
    PURP=['#1e1436','#352456','#543a80','#8a6abc'],PUMP=['#a8400e','#e06c14','#ff9a34','#ffcf7a'],LEAF=['#1f5a3c','#35824a','#5cb05a','#a6dc78'],MOSS=['#2c5a2e','#4c8a3c','#84bc50','#c8ec84'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],INK=['#14121c','#221e2c','#3a3548','#5d566e'],
    SHU=['#8a1f1c','#cf3a26','#f0603a','#ffa27a'],NAVY=['#121a40','#20306c','#38509c','#7c98dc'],ROCK=['#2c2836','#46404e','#6a6070','#968a92'],GD=['#8a5210','#d0901e','#f8c840','#fff2b0'],TURQ=['#0f6a78','#1fa8a8','#5ce0d4','#d4fff6'];
  // a finished little drawing laid on another, cut by keep(x,y)
  const paste=(S,T,sep,keep)=>{const o=[];T.g.forEach((r,y)=>r.forEach((c,x)=>c&&(!keep||keep(x,y))&&o.push([x,y,c])));return S.part(o,sep)};

  // ---- a teapot that pours light into a cup, all afternoon
  FR.teapotlamp=6;TOY.teapotlamp='sparkle';GLOW.teapotlamp={c:'#fff0b4',y:22,r:40};
  art.teapotlamp=[80,84,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,L=['#f0a83c','#ffd66a','#fff2b0','#ffffff'];
    // two books and a lace mat to stand on, a brass arm curling up
    S.part(box(X-28,G-6,60,6,PINK),1);S.part(Array.from({length:55},(_,i)=>[X-24+i,G-3,i%9?'#fff6e6':'#ecd3ae']));S.part(box(X-25,G-12,54,6,MINT),1);S.part(Array.from({length:49},(_,i)=>[X-21+i,G-9,i%7?'#fff6e6':'#ecd3ae']));
    tube(S,[[X-18,G-13],[X-28,G-22],[X-34,G-38],[X-34,G-54],[X-28,G-67],[X-17,G-76],[X-4,G-79],[X+4,G-76]],3,BRASS);S.blob([[X-18,G-14,7,2.6,BRASS]],1);
    // the pot, tipped: a round cream belly with roses between two mint lines
    const px=X-3,py=G-55,c=cos(PI/6),s=sin(PI/6),at=(a,b)=>[px+a*c-b*s,py+a*s+b*c],loc=(x,y)=>[(x-px)*c+(y-py)*s,-(x-px)*s+(y-py)*c];
    tube(S,[at(-11,-7),at(-18,-9),at(-22,-4),at(-20,3),at(-12,7)],3.4,BRASS);
    S.limb(at(9,4),at(17,1.6),8,5.4,CREAM,1).limb(at(17,1.6),at(23,-1.6),5,4,CREAM,1).limb(at(23,-1.6),at(25,-2),5,5,BRASS,1);
    S.blob([[px,py,15,13.6,CREAM]],1,(x,y,t)=>{const[a,b]=loc(x,y);return abs(abs(b)-6.4)<.6?MINT[t>1?1:0]:null});
    for(const a of[-9,0,9]){const[x,y]=at(a,0).map(R);S.map(['.pp.','pqPp','pPrp','.pp.'],{p:PINK[1],P:PINK[2],q:PINK[3],r:PINK[0]},x-2,y-2,1);dots(S,LEAF[2],[x-3,y+2],[x-4,y+1],[x+3,y-2],[x+4,y-1])}
    fill(S,px-18,py-24,px+22,py+4,(x,y)=>{const[a,b]=loc(x,y);return hyp(a/9.4,(b+12)/3.6)>1?null:b>-10.4?CREAM[1]:CREAM[a<-2?3:a<6?2:1]},1);S.blob([[...at(0,-17),2.6,2.6,BRASS]],1);
    S.limb(at(0,-19),[X+5,G-76],1.4,1.4,BRASS,1);
    // the cup and its saucer, full to the brim
    const cx=X+17,sx=at(27,-1)[0]-1;S.blob([[cx,G-14,16,3.2,CREAM]],1).part(Array.from({length:25},(_,i)=>[cx-12+i,G-12-(abs(i-12)>9?1:0),PINK[1]]));
    tube(S,[[cx+9,G-26],[cx+15,G-26],[cx+15,G-20],[cx+8,G-18]],2.4,CREAM);
    fill(S,cx-12,G-29,cx+12,G-14,(x,y)=>{const j=y-G+29,w=11.6-Math.max(0,j-3)**2*.07,u=(x-cx)/w;if(abs(u)>1)return null;return j===6?MINT[1]:CREAM[u<-.55?3:u<.3?2:1]},1);
    S.blob([[cx,G-29,11.6,3.2,CREAM]],1).blob([[cx,G-29,9.6,2.2,L]]);S.map(['pp.pp','pPPPp','.pPp.','..p..'],{p:PINK[1],P:PINK[2]},cx-6,G-22);
    // the light: a smooth stream from the spout into the cup, with bright runs in it
    const st=[],y0=R(at(27,-1)[1])+1;for(let y=y0;y<=G-29;y++){const t=(y-y0)/(G-29-y0),x=sx+1-t*t*2+(cx+1-sx)*t*.5,w=1.6+t*.8;for(let i=-3;i<=3;i++)if(abs(i)<=w)st.push([x+i,y,abs(i)<.6||md(y-f*2,6)<2?'#ffffff':i<0?L[2]:L[1]])}S.part(st);S.part([-4,-3,-2,-1,0,1,2,3,4].map(i=>[cx+3+i,G-29+(f%2&&abs(i)<3?1:0),'#ffffff']));
    const o=[];for(let i=0;i<7;i++){const t=(f/6+i/7)%1,a=i*2.4;o.push([cx+cos(a)*(5+t*10),G-32-sin(t*PI)*9-i%2*2,t<.5?'#ffffff':'#ffe27a'])}air(S,o);twinkle(S,...[[cx-6,G-37],[X-14,G-60],[cx+14,G-36]][f>>1],1+f%2,'#fff0a0');
  }];

  // ---- three pumpkin lanterns, each with its own idea of scary
  FR.jackolantern=6;TOY.jackolantern='pop';GLOW.jackolantern={c:['#ffb04a','#ffa040'],y:20,r:44};
  art.jackolantern=[86,70,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,lit=q=>(f*5+q*3)%7<2?['#ff9a1e','#ffc93e','#fff09a']:['#ffb52e','#ffe06a','#fffbd0'];
    const pump=(x,y,rx,ry,rows,q,stem)=>{
      S.blob([[x-rx*.62,y,rx*.46,ry*.9,PUMP],[x+rx*.62,y,rx*.46,ry*.9,PUMP],[x-rx*.32,y,rx*.42,ry*.97,PUMP],[x+rx*.32,y,rx*.42,ry*.97,PUMP],[x,y,rx*.4,ry,PUMP]],1);
      for(const a of[-.72,-.4,.4,.72])S.part(Array.from({length:F(ry*1.5)},(_,j)=>{const v=(j/(ry*1.5)-.5)*1.6;return[x+rx*a*Math.sqrt(1-v*v*.8),y+v*ry,PUMP[abs(a)>.5?0:1]]}));
      if(stem){S.limb([x,y-ry+1],[x+2,y-ry-4],4,3,MOSS,1);S.shard(x+2,y-ry,8,5,-20,MOSS,1)}
      const w=rows[0].length,l=lit(q),x0=R(x-w/2+.5),y0=R(y-rows.length/2+1);
      S.map(rows,{o:'#7a2408',a:l[0],b:l[1],c:l[2]},x0,y0)};
    // vines and leaves behind
    S.blob([[X,G-2,38,4,MOSS]],1,(x,y,t)=>rnd(x,y)>.8?PUMP[1]:null);tube(S,[[X-36,G-6],[X-40,G-14],[X-35,G-19],[X-31,G-14]],1.8,MOSS);
    // the big one at the back in a wizard's hat
    pump(X+2,G-22,21,17,['.oooo.......oooo.','ooaaoo.....ooaaoo','oaabbo.....obbaao','oabccbo...obccbao','oabcbbo...obbcbao','ooooooo.o.ooooooo','.......oao.......','.oo...oobo...ooo.','oabooooooooooobao','oabbaobbbbboabbao','.oabbbbccccbbbao.','..oabbccccccbao..','...oaobbbbboao...','....oooooooo.....'],0);
    poly(S,[[X-14,G-37],[X-4,G-52],[X+4,G-62],[X+15,G-64],[X+11,G-54],[X+18,G-37]],(x,y)=>PURP[x<X-3-(G-37-y)*-.1?3:x<X+7?2:1],1);S.blob([[X+2,G-36,23,3.6,PURP]],1);poly(S,[[X-13,G-39],[X-11,G-43],[X+16,G-43],[X+18,G-39]],'#5fcf5a',1);S.part(box(X-1,G-44,6,5,BRASS),1);dots(S,PURP[1],[X+1,G-42],[X+2,G-42],[X+1,G-41],[X+2,G-41]);S.blob([[X+16,G-64,2.2,2.2,BRASS]],1);
    // a cheerful one and a shocked one in front
    pump(X-24,G-12,15,12,['.oo.....oo.','oabo...obao','obco...ocbo','.oo..o..oo.','o....o....o','ooo.....ooo','oabooooobao','.oabcccbao.','..oobbboo..','....ooo....'],1,1);
    pump(X+27,G-10,12,10,['.ooo..ooo.','oabo..obao','oaco..ocao','.ooo..ooo.','...oooo...','..oabbao..','..obccbo..','..oabbao..','...oooo...'],2,1);
    // a mouse who has moved in, sweets on the ground
    const my=G-3;S.blob([[X+4,my-1,4.4,3.4,['#6a6480','#948eac','#bcb6d0','#e6e2f2']]],1).blob([[X+8,my-3,2,2,['#6a6480','#948eac','#bcb6d0','#e6e2f2']]],1);dots(S,'#1a1424',[X+7,my-1]);dots(S,'#ff9ab0',[X+9,my],[X+8,my-3]);
    for(const[a,b,c]of[[-6,-2,'#ff6cb4'],[-1,-1,'#a6f484'],[14,-1,'#b896f0']])S.map(['a.bb.a','aabbaa','a.bb.a'],{a:c,b:'#ffffff'},X+a-3,G+b-2,1);
    const o=[];for(let i=0;i<4;i++){const t=(f/6+i/4)%1;o.push([X-26+i*18+sin(t*6+i)*2,G-34-t*16,t<.5?'#ffd86a':'#ff9a34'])}air(S,o,1);
  }];

  // ---- a heap of warm lava rocks, with a salamander who finds it just right
  FR.lavastone=6;TOY.lavastone='pop';GLOW.lavastone={c:['#ff8a3c','#ff7a2c'],y:18,r:44};
  art.lavastone=[84,66,(S,X,G,room,K)=>{
    const f=K.f,LV=['#c42a12','#f2641c','#ffa82e','#fff09a'],p=f/6*2*PI,RK=['#231f2e','#3b3546','#5a5264','#857b8c'];
    // cracks: one thin line, brighter as the heat goes through it, with a scorched edge below
    const crack=(...P)=>{const o=[],e=[];for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],n=Math.ceil(hyp(c-a,d-b));for(let k=0;k<=n;k++){const x=R(X+a+(c-a)*k/n),y=R(G+b+(d-b)*k/n),q=sin(x*.16+y*.22-p);o.push([x,y,LV[q>.45?3:q>-.35?2:1]]);e.push([x,y+1,'#7a2a1c'],[x+1,y,'#7a2a1c'])}}S.part(e).part(o)};
    // a lava puddle, then the rocks: big plain faces, light on the upper left
    S.blob([[X,G-3,39,3.8,LV]],1,(x,y)=>LV[sin(x*.3-p)+rnd(x>>2,y)*.8>.7?3:2]);
    const rock=(a,b,rx,ry)=>S.blob([[X+a,G+b,rx,ry,RK],[X+a-rx*.3,G+b+ry*.3,rx*.7,ry*.66,RK],[X+a+rx*.34,G+b+ry*.26,rx*.66,ry*.7,RK]],1,(x,y,t)=>y-G-b>ry*.62&&t<2?'#5a2430':rnd(x>>1,y>>1,4)>.93?RK[Math.min(3,t+1)]:null);
    rock(-1,-25,17,14);rock(-24,-13,14,11);rock(24,-12,14,10.5);
    crack([-12,-33],[-9,-27],[-13,-21],[-9,-15]);crack([-9,-27],[-5,-23]);crack([8,-34],[7,-28],[11,-22],[9,-16]);
    crack([-34,-17],[-28,-14],[-27,-8],[-31,-5]);crack([-28,-14],[-21,-17],[-17,-14]);crack([-20,-23],[-21,-17]);
    crack([33,-17],[28,-12],[30,-6]);crack([28,-12],[21,-14],[17,-19]);
    rock(-15,-7,11,7);rock(14,-7,12,7.4);rock(-35,-5,6,5);rock(36,-4,5.4,4.4);
    crack([-22,-9],[-16,-7],[-13,-2]);crack([-16,-7],[-11,-11]);crack([7,-10],[13,-7],[20,-9]);crack([13,-7],[12,-2]);crack([-38,-6],[-34,-4]);crack([34,-5],[38,-3]);
    // the pool on top brims over and runs down the front, slow as honey
    S.blob([[X-1,G-38,11,3.8,RK]],1).blob([[X-1,G-38,9,2.6,LV]],0,(x,y)=>LV[sin(x*.5-p)>.3?3:2]);
    fill(S,X-10,G-38,X+8,G-2,(x,y)=>{const j=y-G+38,c=X-1+sin(j*.2)*2.4,w=3.1-j*.02+(j>30?(j-30)*1.1:0),d=(x-c)/w;return abs(d)>1||j<0?null:md(j-f*2,12)<5&&abs(d)<.5?LV[3]:LV[d<-.55?3:d<.45?2:1]},1);
    // the salamander, warm as toast, tail over the edge
    const SAL=['#14606c','#24989c','#5cd6c6','#c4fae4'],x=X+22,y=G-27;tube(S,[[x+5,y+3],[x+12,y+5],[x+16,y+10],[x+13,y+14]],3,SAL);S.blob([[x+2,y+1,7.4,4.8,SAL]],1).blob([[x-6,y-3,6.4,5.4,SAL]],1);S.limb([x-1,y+4],[x-4,y+7],2.4,2.4,SAL,1).limb([x+6,y+4],[x+6,y+8],2.4,2.4,SAL,1);
    dots(S,'#ffd23f',[x+2,y-2],[x+5,y-1],[x+8,y+2],[x-5,y-7],[x+4,y+1]);if(f===3)dots(S,'#10242c',[x-10,y-3],[x-9,y-3],[x-4,y-3],[x-3,y-3]);else{for(const a of[-9,-4])dots(S,'#10242c',[x+a,y-4],[x+a,y-3],[x+a+1,y-4],[x+a+1,y-3]);dots(S,'#ffffff',[x-9,y-4],[x-4,y-4])}dots(S,'#10545c',[x-7,y],[x-6,y+1],[x-5,y]);dots(S,'#ff9d9a',[x-11,y-1],[x-2,y-1]);
    // bubbles, sparks
    const o=[];for(let i=0;i<7;i++){const t=(f/6+i/7)%1;o.push([X-10+i*3.4+sin(t*7+i)*3,G-41-t*19,t<.35?'#fff4bc':t<.7?'#ffb52e':'#e0541e'])}air(S,o,1);if(f<3)S.blob([[X+4,G-39-f*.6,1.8+f*.5,1.8+f*.5,LV]],1);
  }];

  // ---- cubes of light, stacked by somebody very good at a certain kind of game
  FR.cubelamp=6;TOY.cubelamp='zap';GLOW.cubelamp={c:['#ff6cb4','#6cecff','#d8ff6a','#b896ff'],y:36,r:46};
  art.cubelamp=[72,92,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,H=[['#a01868','#f03c96','#ff86c4','#ffe0f2'],['#0f7aa8','#1fc4e4','#7cf0ff','#e2feff'],['#6a9a10','#a8e02c','#dcff78','#fbffdc'],['#b86a08','#ffb01e','#ffe066','#fffbd8'],['#5a2cb0','#9458f0','#c49cff','#f0e4ff'],['#12805a','#22c888','#86f8c0','#e4fff2']];
    // a cube seen from a corner: bright top, middling left, darker right, an inner square of light on each side
    const cube=(cx,cy,s,q,face)=>{const r=H[md(q+F(f/2),6)],n=H[md(q+F(f/2)+1,6)],mix=f%2;
      fill(S,cx-s,cy-s,cx+s,cy+s,(x,y)=>{const i=x-cx,a=abs(i);if(a>s)return null;const top=cy-s*.5+a*.5-s*.5,mid=cy+s*.5-a*.5-s*.5,bot=cy+s-a*.5;if(y<top||y>bot)return null;
        if(y<mid)return y<top+1.2||y>mid-1.4?'#ffffff':r[3];const left=i<0,h=(y-mid)/(bot-mid),e=a/s;
        if(a<1)return r[3];if(h<.1||e>.93)return r[left?2:1];const inn=h>.24&&h<.82&&e>.17&&e<.8;if(inn)return h>.36&&h<.7&&e>.3&&e<.68?(left?'#ffffff':r[3]):mix&&md(x+y,2)?n[left?3:2]:r[left?3:2];return h>.92?r[0]:r[left?1:0]},1);
      if(face){const c='#17203a';dots(S,c,[cx-10,cy+1],[cx-10,cy+2],[cx-5,cy+3],[cx-5,cy+4],[cx-9,cy+6],[cx-8,cy+7],[cx-7,cy+7])}};
    // the plate it stands on, with a row of tiny lights
    S.blob([[X,G-5,30,5,['#0c0f22','#171c3a','#262e58','#4a568e']]],1);S.blob([[X,G-7,28,4,['#171c3a','#262e58','#38427a','#5a68a8']]]);for(let i=0;i<9;i++)S.part([[X-24+i*6,G-3+(abs(i-4)<3?1:0)-(abs(i-4)>3?1:0),H[md(i+f,6)][2]]]);
    cube(X-14,G-17,14,0,1);cube(X+14,G-17,14,2);cube(X,G-12,13,4);
    cube(X-3,G-39,14,1);cube(X+3,G-61,12,3);
    // the last one floats, turning on its point
    const y=G-80+[0,-1,-1,0,1,1][f],r=H[md(5+F(f/2),6)],w=[6,5,3,2,3,5][f];poly(S,[[X+2,y-8],[X+2+w,y],[X+2,y+8],[X+2-w,y]],(a)=>a<X+2?r[3]:r[1],1);S.part([[X+2,y-3,'#ffffff'],[X+2,y-2,'#ffffff'],[X+1,y-1,'#ffffff']]);
    const o=[];for(let i=0;i<8;i++){const t=(f/6+rnd(i,3))%1,c=H[md(i+f,6)][2],a=X-30+i*8.6,b=G-16-t*58;o.push([a,b,c],[a+1,b,c],[a,b+1,c],[a+1,b+1,'#ffffff'])}air(S,o,1);
  }];

  // ---- the festival pole: paper lanterns by the row, swaying, a daruma to keep it steady
  FR.lanterntower=6;TOY.lanterntower='drum';GLOW.lanterntower={c:'#ffc48a',y:56,r:52};
  art.lanterntower=[104,108,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,P=['#6a4a20','#a87c34','#dcb45c','#f8e4a0'],sway=(r)=>sin(f/6*2*PI+r*.7)*1.1;
    // the pole and its cross bars
    S.limb([X,G-10],[X,G-103],3.4,2.6,P,1);for(const y of[-24,-40,-56,-72,-88])S.part([-1,0,1].map(i=>[X+i,G+y,P[0]]));
    const ROWS=[[-93,1.5],[-75,2],[-57,2.5],[-39,2.5]];
    for(const[y,n]of ROWS){const w=n*17+5;S.limb([X-w,G+y],[X+w,G+y],2.2,2.2,P,1);for(const s of[-1,1])S.blob([[X+s*w,G+y,1.6,1.6,GD]],1)}
    for(const s of[-1,1])S.limb([X+s*3,G-101],[X+s*46,G-57],1,1,P);
    // lanterns: paper lit from inside, black rims, a red band with a white flower or a swirl
    const lan=(x,y,q)=>{const on=(f+q*2)%6>0,r=on?['#e8883a','#ffc070','#fff0c4','#ffffff']:['#d0702c','#f4a858','#ffe0a4','#fff6dc'];
      S.limb([x,y],[x,y+2],1,1,INK);S.blob([[x,y+9,6.4,6.6,r]],1);for(const j of[5,9,13])S.part([-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i=>[x+i,y+j,on?'#f8d090':'#e8b070']));
      fill(S,x-7,y+6,x+7,y+12,(a,b)=>hyp((a-x)/6.4,(b-y-9)/6.6)>.98?null:b===y+6||b===y+12?null:SHU[a<x-3?2:a<x+3?1:0]);S.map(q%2?['.w.','www','.w.']:['ww.','w.w','.ww'],{w:'#ffffff'},x-1,y+8);
      S.part(box(x-3,y+2,7,2,INK),1).part(box(x-3,y+15,7,2,INK),1)};
    ROWS.forEach(([y,n],r)=>{const c=n*2;for(let i=0;i<c;i++){const x=X+(i-(c-1)/2)*17;lan(R(x+sway(r)*(i%2?1:.7)),G+y+1,r+i)}});
    // paper streamers and a fan of gold at the very top
    for(const s of[-1,1])S.part([[0,0],[1,0],[2,1],[2,2],[1,3],[2,4],[3,4],[3,5],[2,6],[3,7],[4,7]].flatMap(([i,j])=>[[X+s*(2+i),G-101+j,'#ffffff'],[X+s*(3+i),G-101+j,'#dfe6f4']]),1);S.blob([[X,G-103,2.4,2.4,GD]],1);
    // the stand: a tub with a wave pattern, a bale of rice, and a daruma
    S.limb([X-1,G-16],[X-18,G-3],3,3,P,1).limb([X+1,G-16],[X+18,G-3],3,3,P,1);
    fill(S,X-17,G-17,X+17,G-1,(x,y)=>{const j=y-G+17,w=16-j*.18,u=(x-X)/w;if(abs(u)>1)return null;if(j<2||j===13||j===12)return GD[u<-.4?3:u<.4?2:1];const c=md(x-X+80+(j>7?5:0),10)-5,d=hyp(c,(j>7?12.5:7.5)-j);return d>4.6?'#1f2c66':d>3.4?'#ffffff':d>2?'#3b5ab0':d>1?'#ffffff':'#3b5ab0'},1);
    const dx=X+26,dy=G-9;S.blob([[dx,dy,9.4,9,SHU]],1).blob([[dx,dy,6.4,5,CREAM]]);dots(S,INK[0],[dx-3,dy],[dx-3,dy-1],[dx+3,dy],...(f===2?[]:[[dx+3,dy-1]]),[dx-5,dy-3],[dx-4,dy-4],[dx-3,dy-4],[dx+5,dy-3],[dx+4,dy-4],[dx+3,dy-4],[dx-1,dy+3],[dx,dy+3],[dx+1,dy+3]);dots(S,GD[2],[dx-2,dy+7],[dx,dy+7],[dx+2,dy+7],[dx-7,dy+4],[dx+7,dy+4]);
    const SW=['#a87830','#d8ac58','#f2d488','#fff0be'];for(const[a,b]of[[-30,-7]]){fill(S,X+a-12,G+b-6,X+a+12,G+b+6,(x,y)=>{const u=abs(x-X-a)/12,v=y-G-b,w=6.4-u*u*1.4;if(abs(v)>w)return null;const i=md(x-X-a+14,7);return i<2?SHU[v<-2?2:1]:x%2&&rnd(x,y>>1)>.5?SW[1]:SW[v<-3?3:v<2?2:1]},1);S.blob([[X+a-11,G+b,3,5.4,SW]],1);dots(S,SW[0],[X+a-11,G+b],[X+a-12,G+b-2],[X+a-10,G+b-2],[X+a-12,G+b+2],[X+a-10,G+b+2])}
  }];

  // ---- three lanterns of ice in the snow, candles inside, a snow rabbit warming its ears
  FR.icelantern=6;TOY.icelantern='sparkle';GLOW.icelantern={c:['#ffe2a8','#ffd890'],y:18,r:44};
  art.icelantern=[84,66,(S,X,G,room,K)=>{
    const{C,WHITE}=K,f=K.f,EDGE=['#5f8fd6','#8fbcf0','#c4e4ff','#ffffff'];
    S.blob([[X,G-3,38,5,C.snow],[X-20,G-6,18,6,C.snow],[X+22,G-5,17,6,C.snow],[X+2,G-9,20,7,C.snow]],1);
    // the light in the ice: white hot in the middle, honey, then blue at the edges
    const warm=(d,x,y)=>{const q=d+((f*3+x)%5===0?.05:0)+(rnd(x>>1,y>>1,2)-.5)*.16;return q<.22?'#ffffff':q<.4?'#fff2b8':q<.58?'#ffd67c':q<.74?'#ffb87a':q<.86?'#d8b4e0':'#a4c8f8'};
    // tall one: a block with cut corners and a star on top
    const bx=X+2,by=G-11;fill(S,bx-13,by-36,bx+13,by,(x,y)=>{const i=x-bx,j=y-by+36,a=12.5-Math.max(0,4-j)*1.2-Math.max(0,j-33);if(abs(i)>a)return null;if(i<-a+1.4)return'#ffffff';if(i>a-1.4)return EDGE[0];if(j<2)return'#ffffff';if(abs(abs(i)-6)<.6&&j>2)return j%5===4?'#ffffff':'#c8dcf8';const d=hyp(i/13,(j-24)/22);return(i*2+j)%23===0&&j>4&&j<16?'#ffffff':warm(d,x,y)},1);
    flame(S,bx+.5,by-5,7,13,f,6,0,['#ff9a2e','#ffc93e','#fff09a','#ffffff']);S.part(Array.from({length:5},(_,j)=>[-1,0,1,2].map(i=>[bx+i,by-4+j,'#fff8e6'])).flat());
    for(let i=0;i<5;i++){const a=-PI/2+i*PI*2/5;S.limb([bx,by-42],[bx+cos(a)*7,by-42+sin(a)*7],3.4,1,EDGE,1)}S.blob([[bx,by-42,2.4,2.4,WHITE]]);
    // a round one like a snow globe, a small bucket shape
    const cx=X-23,cy=G-17;S.blob([[cx,cy,13,12.4,EDGE]],1,(x,y,t)=>{const d=hyp((x-cx)/13,(y-cy-2)/12.4);if(d>.92&&t<2)return EDGE[0];if(t===3&&d>.45)return'#ffffff';return warm(d*.95,x,y)});flame(S,cx+.5,cy+7,6,10,f,6,2,['#ff9a2e','#ffc93e','#fff09a','#ffffff']);
    for(const[a,b]of[[-6,-7],[-7,-6],[-8,-4]])dots(S,'#ffffff',[cx+a,cy+b],[cx+a+1,cy+b]);
    const ux=X+27,uy=G-5;fill(S,ux-11,uy-18,ux+11,uy,(x,y)=>{const i=x-ux,j=y-uy+18,a=8+j*.14;if(abs(i)>a)return null;if(i<-a+1.4||j<1)return'#ffffff';if(i>a-1.4)return EDGE[0];if(j<4&&abs(i)<a-3)return'#fff2b8';return md(x-ux+1,5)===0&&j>4?'#dcecff':warm(hyp(i/9.5,(j-11)/11),x,y)},1);flame(S,ux+.5,uy-15,5,9,f,6,4,['#ff9a2e','#ffc93e','#fff09a','#ffffff']);
    // snow caught on the tops, the snow rabbit with leaf ears
    S.blob([[bx-8,by-35,5,2,C.snow],[bx+8,by-35,4,1.8,C.snow],[cx+3,cy-12,5,1.8,C.snow]],1);
    const rx=X-6,ry=G-5+(f===4?-1:0);S.blob([[rx,ry,7,5,WHITE]],1);S.shard(rx-1,ry-4,8,3.4,-150,LEAF,1).shard(rx+2,ry-4,8,3.4,-120,LEAF,1);dots(S,'#d8234a',[rx-4,ry-1],[rx-4,ry],[rx+1,ry-1],[rx+1,ry]);dots(S,'#ffb0c4',[rx-2,ry+1]);
    twinkle(S,...[[bx-9,by-28],[cx+9,cy-9],[ux+7,uy-14],[bx+8,by-20],[cx-10,cy+3],[ux-7,uy-6]][f],1+f%2,'#d4ecff');
  }];

  // ---- two stage lamps on a stand, sweeping beams of colour across the room
  FR.spotlights=6;TOY.spotlights='zap';GLOW.spotlights={c:['#ff62d4','#8a6cff','#4fc8ff'],y:74,r:46};
  art.spotlights=[118,108,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,BLK=['#0d0b1c','#211d38','#3d3760','#756c9e'],p=f/6*2*PI;
    const lamps=[[X-23,G-52,-101+sin(p)*17,['#d028b0','#ff62d4','#ffc4f2']],[X+23,G-52,-79+sin(p+2)*17,['#2a6cf0','#5cb8ff','#d2f2ff']]];
    // the stand: three legs, a steel post, a cross bar, cables
    for(const a of[-19,19,3])S.limb([X,G-20],[X+a,G-(a===3?1:3)],3,2.4,BLK,1).blob([[X+a,G-(a===3?1:3),2.2,1.8,STEEL]],1);S.limb([X-10,G-12],[X+10,G-12],1.6,1.6,STEEL,1);
    S.limb([X,G-11],[X,G-42],4,3.4,STEEL,1);S.part(box(X-3,G-24,7,5,BLK),1).blob([[X+5,G-22,2,2,GD]],1);
    tube(S,[[X-22,G-37],[X-16,G-27],[X-7,G-26],[X-4,G-14]],1.6,INK);tube(S,[[X+22,G-37],[X+17,G-28],[X+8,G-27],[X+5,G-14]],1.6,INK);
    S.part(box(X-31,G-41,63,4,STEEL),1);for(const a of[-32,30])S.part(box(X+a,G-42,3,6,BLK),1);S.blob([[X,G-39,3.4,3.4,GD]],1);
    // the beams, made of dots that thin out so the wall shows through
    const o=[],B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(const[x,y,a,c]of lamps){const r=a*PI/180,ux=cos(r),uy=sin(r);for(let b=-54;b<=4;b++)for(let e=-44;e<=44;e++){const t=e*ux+b*uy,d=abs(-e*uy+b*ux),w=6+t*.26,X1=R(x+e),Y1=R(y+b);if(t<9||d>w)continue;const q=d/w,z=(t-9+q*q*5)/42;if(z<1&&(B[md(Y1,4)*4+md(X1,4)]+.5)/16<(1-q*.62)*(1.08-z*.95))o.push([X1,Y1,q<.45&&z<.5?c[2]:q<.78?c[1]:c[0]])}}air(S,o,1);
    // each lamp: a fork, a round can with cooling fins, a steel rim, a lens too bright to look at, two flaps
    for(const[x,y,a,c]of lamps){const r=a*PI/180,ux=cos(r),uy=sin(r),at=(u,v)=>[x+u*ux-v*uy,y+u*uy+v*ux],can=(u0,u1,w0,w1,col)=>fill(S,x-16,y-16,x+16,y+16,(i,j)=>{const u=(i-x)*ux+(j-y)*uy,v=-(i-x)*uy+(j-y)*ux;if(u<u0||u>u1)return null;const w=w0+(w1-w0)*(u-u0)/(u1-u0);return abs(v)>w?null:col(v/w,u)},1);
      S.limb([x,G-41],[x,y+7],3,3,STEEL,1);
      for(const s of[-1,1])S.limb(at(6,s*8),at(13,s*12),2.6,2,s<0?[BLK[1],BLK[2],BLK[3],BLK[3]]:BLK,1);
      can(-11,-7,4,6,v=>BLK[v<-.3?2:v<.4?1:0]);can(-7,4,7,8,(v,u)=>md(u+20,3.4)<1?BLK[0]:BLK[v<-.35?3:v<.35?2:1]);can(4,7,9,9,v=>STEEL[v<-.3?3:v<.4?2:1]);
      fill(S,x-18,y-18,x+18,y+18,(i,j)=>{const u=(i-x)*ux+(j-y)*uy-7,v=(-(i-x)*uy+(j-y)*ux)/7.6,d=hyp(u/3.2,v);return d>1?null:d<.62?'#ffffff':c[d<.84?2:1]},1);S.blob([[x,y,2.6,2.6,GD]],1)}
    // a box of tricks at the foot, with a cat asleep on it
    const DISC=['#ff62d4','#ffe27a','#8effb0','#5cb8ff','#b08cff'];S.part(box(X+24,G-13,30,13,BLK),1);for(let i=0;i<5;i++)S.part(box(X+27+i*3,G-4-[1,3,2,4,2][md(i+f,5)],2,[1,3,2,4,2][md(i+f,5)]+1,[DISC[i],DISC[i],DISC[i],DISC[i]]));S.blob([[X+47,G-6,3.4,3.4,STEEL]],1);
    const ct=['#4a4560','#6e6888','#9a94b4','#d0cce2'],cy=G-17-(f>2?.6:0),X2=X+4;S.blob([[X2+36,cy,9,5,ct],[X2+27,cy-1,5.4,4.8,ct]],1);poly(S,[[X2+22,cy-4],[X2+23,cy-8],[X2+26,cy-5]],ct[2],1);poly(S,[[X2+28,cy-5],[X2+31,cy-8],[X2+32,cy-4]],ct[2],1);dots(S,'#1a1424',[X2+24,cy],[X2+25,cy],[X2+28,cy],[X2+29,cy]);dots(S,'#ff9ab0',[X2+26,cy+1],[X2+27,cy+1]);tube(S,[[X2+44,cy+1],[X2+46,cy+5],[X2+42,cy+6],[X2+36,cy+5]],2.4,ct);
  }];

  // ---- bellflowers taller than a chair that light up from inside
  FR.bellflower=6;TOY.bellflower='bell';GLOW.bellflower={c:'#ecffa0',y:44,r:50};
  art.bellflower=[84,100,(S,X,G,room,K)=>{
    const f=K.f,p=f/6*2*PI,GLO=['#8ac23c','#c8ee5a','#f0ff9c','#ffffff'],LIL=['#6a48b0','#9c78dc','#cdb0f8','#f2e6ff'],PNK=['#b04a90','#e480bc','#ffb4dc','#ffe6f4'];
    // moss, stones and little ferns
    S.blob([[X,G-4,30,6,MOSS],[X-16,G-7,13,6,MOSS],[X+15,G-6,14,6,MOSS]],1,(x,y,t)=>rnd(x,y,3)>.84?MOSS[Math.min(3,t+1)]:null);for(const[a,b,w]of[[-26,-3,5],[24,-2,6]])S.blob([[X+a,G+b,w,3.4,['#4b4c66','#72758f','#9da2b8','#cdd3e2']]],1);
    // broad leaves
    for(const[a,l,w]of[[-128,34,11],[-108,40,10],[-62,38,11],[-46,28,9],[-150,24,8]])S.shard(X+(a<-90?-4:4),G-7,l,w,a,LEAF,1);
    // a stem: up, over, and down again, with bells along the bend
    const stem=(P,bells)=>{tube(S,P,2.4,MOSS);for(const[x,y,s,r,q]of bells){const sw=sin(p+q)*1.4,X1=x+sw;S.limb([x,y],[X1,y+4],1.4,1.4,MOSS,1);const on=(f+q*2|0)%6<4;
      fill(S,X1-s*1.4,y+3,X1+s*1.4,y+5+s*1.9,(a,b)=>{const j=(b-y-4)/(s*1.8),u=(a-X1);if(j<0)return null;const w=j<.45?s*(.45+sin(j/.45*PI/2)*.5):j<.78?s*.95:s*(.95+(j-.78)*2);const low=1-((md(u+s*1.4,s*.95)/(s*.95)-.5)**2)*.55+.02;if(abs(u)>w||j>low)return null;const e=u/w;if(j>.8)return on?'#ffffff':r[3];if(j>.5&&abs(e)<.6)return on?GLO[abs(e)<.3?3:2]:r[3];return r[e<-.5?3:e<.25?2:e<.7?1:0]},1);
      S.part([[X1,y+6+s*1.9,GLO[3]],[X1,y+7+s*1.9,on?GLO[2]:GLO[1]]],1)}};
    stem([[X-3,G-8],[X-7,G-34],[X-10,G-54],[X-17,G-66],[X-28,G-66],[X-33,G-58]],[[X-15,G-64,5,LIL,0],[X-25,G-67,5.4,LIL,1.6],[X-33,G-58,5,LIL,3]]);
    stem([[X+4,G-8],[X+8,G-28],[X+12,G-42],[X+20,G-50],[X+29,G-48],[X+33,G-41]],[[X+17,G-48,4.6,PNK,2.2],[X+26,G-50,4.6,PNK,4],[X+33,G-41,4.4,PNK,5]]);
    stem([[X,G-8],[X+1,G-40],[X+1,G-70],[X+6,G-86],[X+16,G-90],[X+24,G-84]],[[X+4,G-81,5,LIL,1],[X+14,G-90,5.6,LIL,3.4],[X+24,G-84,5.2,LIL,4.6]]);
    // a ladybird on a leaf, glowing dust under the bells
    const bx=X-15+f*.4,by=G-23-f*.5;S.blob([[bx,by,2.8,2.4,['#8a1a24','#d42c34','#ff5e54','#ffb0a0']]],1);dots(S,INK[0],[bx-1,by],[bx+1,by-1],[bx+2,by+1],[bx-3,by]);
    const o=[];for(let i=0;i<9;i++){const t=(f/6+rnd(i,5))%1,x=[X-32,X-24,X-15,X+5,X+15,X+25,X+17,X+27,X+33][i]+sin(t*6+i)*3,y=G-(i<3?48:i<6?68:32)+t*22;o.push([x,y,t<.6?'#f8ffc0':'#b8e048'])}
    for(let i=0;i<4;i++){const a=p+i*1.6,x=X+[-36,34,-20,36][i]+cos(a)*2,y=G+[-26,-66,-86,-22][i]+sin(a)*3;if((f+i)%4)o.push([x,y,'#ffffe0'],[x+1,y,'#e8ff70'],[x,y+1,'#e8ff70'],[x-1,y,'#a8d048'],[x,y-1,'#a8d048'])}air(S,o,1);
  }];

  // ---- a railway signal with a stationmaster sparrow on duty
  FR.railsignal=6;TOY.railsignal='bell';HOME_MORE.pace.railsignal=14;GLOW.railsignal={c:['#ff8a7a','#ffe08a','#8affb8'],y:70,r:36};
  art.railsignal=[70,110,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,on=[2,2,1,0,0,1][f],WT=['#8c93ab','#c9d1e2','#f2f6fd','#ffffff']; // 2 green, 1 yellow, 0 red
    // gravel and a concrete foot, the striped post, a ladder up the back
    S.blob([[X,G-2,25,4,['#4b4c66','#72758f','#9da2b8','#cdd3e2']]],1,(x,y,t)=>rnd(x,y)>.72?'#cdd3e2':rnd(x,y)<.2?'#4b4c66':null);S.part(box(X-8,G-9,17,7,STEEL),1);
    for(const a of[7,14])S.limb([X+a,G-4],[X+a,G-66],1.6,1.6,STEEL,1);for(let i=0;i<10;i++)S.part(box(X+7,G-9-i*6,8,1,STEEL));
    fill(S,X-3,G-64,X+3,G-9,(x,y)=>{const u=x-X;return(F((y-G+90)/9)%2?NAVY:WT)[u<-1?3:u<2?2:1]},1);
    // a relay box, a brass number plate, a bell with a hammer
    S.part(box(X-16,G-27,13,16,NAVY),1).part(box(X-14,G-25,9,2,STEEL)).part(box(X-14,G-22,9,2,STEEL));S.blob([[X-7,G-16,1.4,1.4,BRASS]],1);
    S.blob([[X,G-35,7.4,6.6,BRASS]],1).blob([[X,G-35,5.4,4.6,NAVY]]);S.map(['.x.','xx.','.x.','.x.','xxx'],{x:'#ffeaa0'},X-3,G-37);S.map(['xx.','..x','.x.','x..','xxx'],{x:'#ffeaa0'},X+1,G-37);
    const hit=f===2||f===5;S.limb([X-3,G-49],[X-15,G-49],2.2,2.2,STEEL,1);fill(S,X-23,G-57,X-7,G-45,(x,y)=>{const j=y-G+56,w=j<0?1.6:j<2?3.4+j:j<8?5+j*.2:7.4;return abs(x-X+15)>w?null:j===7?BRASS[1]:BRASS[x<X-17?3:x<X-12?2:1]},1);S.blob([[X-15+(hit?2:0),G-44,2,2,BRASS]],1);if(hit)for(const[a,b,c]of[[-26,-55,2],[-27,-50,3],[-26,-45,2]])air(S,Array.from({length:c},(_,i)=>[X+a-i,G+b,'#ffe27a']));
    // the head: a black plate with a white edge, three hooded lamps
    fill(S,X-12,G-100,X+12,G-60,(x,y)=>{const d=n=>{const v=Math.max(0,G-88-y,y-G+71);return hyp(x-X,v)<=n};return d(11.4)?d(10)?INK[x<X-6?2:1]:WT[x+y<X+G-84?3:1]:null},1);
    const L=[['#7a1c24','#c42e34','#ff5a4e','#ffd0c0'],['#7a5410','#c8921c','#ffd23f','#fff8c8'],['#0f5c3c','#1f9a62','#4cf09a','#dcffec']];
    for(let i=0;i<3;i++){const y=G-88+i*9,l=on===i;S.blob([[X,y,4.4,4.2,l?[L[i][1],L[i][2],L[i][3],'#ffffff']:[INK[0],L[i][0],L[i][0],L[i][1]]]],1);S.part([-5,-4,-3,-2,-1,0,1,2,3,4,5].flatMap(a=>[[X+a,y-5+(abs(a)>3?1:0)+(abs(a)>4?1:0),INK[3]],[X+a,y-4+(abs(a)>3?1:0)+(abs(a)>4?1:0),INK[0]]]));
      if(l)air(S,Array.from({length:18},(_,q)=>{const a=q/18*2*PI;return[X+cos(a)*(q%2?14:17),y+sin(a)*(q%2?14:17),L[i][2]]}),1)}
    // the arm: up for go, level for stop
    const T=pxSheet(S.W,S.H);T.part(box(X-1,G-59,28,7,SHU),1).part(box(X+20,G-59,3,7,WT));S.lay(T,[-38,-38,-20,0,0,-20][f],X+2,G-55.5,1);S.blob([[X+2,G-55,2.8,2.8,BRASS]],1);
    // the sparrow in its cap, looking up the line
    const bx=X,by=G-101,q=f<3?1:-1,SP=['#6a4428','#a0703f','#d0a066','#f4dcb0'];S.limb([bx-q*4,by],[bx-q*10,by-2],2.4,1.6,SP,1);S.blob([[bx-q,by,5.4,3.6,SP]],1).blob([[bx+q*3,by-2,3.6,3.2,SP]],1);S.part([[bx+q*7,by-2,'#ffa02e'],[bx+q*8,by-2,'#ffa02e'],[bx+q*7,by-1,'#d87814'],[bx+q*4,by-2,'#17203a'],[bx+q*4,by-3,'#17203a']]);
    S.part([-2,-1,0,1,2].flatMap(i=>[[bx+i+q*3,by-5,NAVY[2]],[bx+i+q*3,by-4,BRASS[2]]]).concat([[bx+q*6,by-4,NAVY[1]],[bx+q*7,by-4,NAVY[1]]]),1);
  }];

  // ---- a golden phoenix with a flame between its wings; the feathers catch the light one after another
  FR.phoenixlamp=6;TOY.phoenixlamp='zap';GLOW.phoenixlamp={c:['#ffd67a','#ffcf6a'],y:74,r:58};
  art.phoenixlamp=[120,110,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,MAR=['#a8a0b8','#d8d0de','#f6f0f2','#ffffff'],OR=['#a83a14','#e8701c','#ffae38','#ffe69a'],HI=['#ffd25e','#fff0a8','#ffffff','#ffffff'];
    // one feather from (x0,y0): narrow at the root, a soft point at the tip, bent outwards (side s)
    const feather=(x0,y0,L,w,a,s,bend,r)=>{const q=a*PI/180,c=cos(q)*s,d=sin(q);fill(S,x0-L,y0-L-2,x0+L,Math.min(G-1,y0+L+2),(x,y)=>{const u=(x-x0)*c+(y-y0)*d;if(u<0||u>L)return null;const t=u/L,v=(-(x-x0)*d+(y-y0)*c)*s-bend*t*t,k=w*(t<.6?.62+t*.63:Math.sqrt(Math.max(0,1-((t-.6)/.4)**2)));if(abs(v)>k)return null;const e=v*s/k;return abs(v)<.5&&t<.86?r[1]:e<-.2?r[3]:e<.5?r[2]:r[1]},1)};
    // a smooth line through points
    const curve=P=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<6;k++){const t=k/6,h=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([h(0),h(1)])}}o.push(P[P.length-1]);return o};
    // the tail: long broad plumes falling to the floor behind the pedestal, an eye near each tip
    for(const s of[-1,1]){[[20,46,9],[36,40,5],[51,34,2],[67,27,0]].forEach(([a,l,b],i)=>{const x0=X+s*3,y0=G-32,q=a*PI/180,c=cos(q)*s,d=sin(q),h=md(f+i,6)===(s<0?0:3);feather(x0,y0,l,5,a,s,b,h?HI:i%2?OR:GD);const v=b*.62*s,ex=x0+l*.79*c-v*d,ey=y0+l*.79*d+v*c;S.blob([[ex,ey,3.6,3.4,CRIM]],1).blob([[ex,ey,2.2,2,TURQ]])});
      [[12,17],[32,17],[52,16],[72,13]].forEach(([a,l])=>feather(X+s*3,G-33,l,3.8,a,s,-1,CRIM))}
    // the pedestal: marble with gold bands and a turquoise stone
    S.part(box(X-17,G-4,35,4,MAR),1).part(box(X-14,G-7,29,3,GD),1);fill(S,X-11,G-20,X+11,G-7,(x,y)=>{const j=(y-G+20)/13,w=8+abs(j-.5)*5,u=(x-X)/w;return abs(u)>1?null:sin(x*.6+y*.5)>.92?MAR[1]:MAR[u<-.5?3:u<.3?2:u<.75?1:0]},1);S.part(box(X-14,G-23,29,3,GD),1);S.blob([[X,G-14,3.2,3.6,TURQ]],1);dots(S,'#ffffff',[X-1,G-16]);
    // wings, raised like two hands round the flame: gold feathers, orange over them, crimson over those, along a curved gold arm
    for(const s of[-1,1]){const arm=curve([[7,-45],[15,-43],[24,-46],[31,-54],[34,-62]]),on=t=>{const p=arm[R(t*(arm.length-1))];return[X+s*p[0],G+p[1]]};
      [[1,-38,25,3],[.88,-49,34,4],[.75,-58,41,5],[.62,-66,45,5],[.5,-73,44,5],[.38,-79,39,4],[.27,-84,32,3],[.17,-89,25,2]].forEach(([t,a,l,b],i)=>feather(...on(t),l,4.4,a,s,b,md(f-i,6)===0?HI:GD));
      [[.96,-40,16,2],[.82,-52,22,2],[.68,-62,26,3],[.55,-69,28,3],[.42,-76,26,3],[.3,-82,22,2],[.19,-88,17,1]].forEach(([t,a,l,b],i)=>feather(...on(t),l,4,a,s,b,md(f-i-3,6)===0?[OR[1],OR[2],OR[3],'#ffffff']:OR));
      [[.92,-44,9,1],[.76,-56,12,1],[.61,-66,14,1],[.47,-74,14,1],[.34,-80,12,1],[.21,-86,10,0]].forEach(([t,a,l,b])=>feather(...on(t),l,3.8,a,s,b,CRIM));
      tube(S,arm.map(([a,b])=>[X+s*a,G+b]),4.4,GD);S.blob([[...on(1),3,3,GD]],1).blob([[...on(1),1.4,1.4,TURQ]]);for(const t of[.25,.45,.65,.83])S.part([[on(t)[0],on(t)[1],TURQ[2]],[on(t)[0]+1,on(t)[1],TURQ[1]]])}
    // body: a proud breast with small scales, feet on the marble
    for(const s of[-1,1])S.limb([X+s*3.6,G-30],[X+s*3.6,G-23],2.4,2.4,OR,1);
    S.blob([[X,G-41,11,10,GD],[X,G-34,8,8.6,GD]],1,(x,y,t)=>{const j=y-G+60,r=F(j/3),q=md(x-X+40+(r%2)*2,4);return y>G-44&&y<G-28&&t>0&&(j%3===2?q===0:0)?GD[t-1]:null});
    tube(S,curve([[X,G-44],[X+3,G-51],[X+1,G-58],[X-1,G-62]]),6.6,GD);S.blob([[X+.5,G-45,5.4,2.8,CRIM]],1).blob([[X+.5,G-43,2.4,2.8,TURQ]],1);dots(S,'#ffffff',[X,G-44]);
    // the head turned to the side: a swept crest with bead tips, a hooked beak, a kind eye
    const hx=X-2,hy=G-63;for(const[a,b,n]of[[11,-1,0],[11,-6,1],[8,-10,2]]){S.limb([hx+2,hy-2],[hx+a,hy+b],2.4,1.4,OR,1);S.blob([[hx+a,hy+b,1.8,1.8,(f>>1)===n?HI:CRIM]],1)}S.blob([[hx,hy,5.6,5,GD]],1);
    poly(S,[[hx-4,hy-2],[hx-8,hy-1],[hx-10,hy+2],[hx-10,hy+5],[hx-7,hy+3],[hx-3,hy+3]],(x,y)=>OR[y<hy+1?2:1],1);if(f===5)dots(S,CRIM[0],[hx-2,hy-1],[hx-1,hy-1],[hx,hy-1]);else{dots(S,'#3a0a22',[hx-2,hy-2],[hx-1,hy-2],[hx-2,hy-1],[hx-1,hy-1],[hx-2,hy],[hx-1,hy]);dots(S,'#ffffff',[hx-2,hy-2])}
    // the bowl of fire above it, held by nothing at all
    const by=G-79+[0,0,-1,-1,-1,0][f];fill(S,X-10,by-2,X+10,by+5,(x,y)=>{const j=y-by+2,w=9.6-Math.max(0,j-1)**1.7*.42;return abs(x-X)>w?null:j<2?GD[3]:GD[x<X-3?3:x<X+3?2:1]},1);S.blob([[X,by+5,2,2,CRIM]],1);
    flame(S,X-5,by-3,8,12,f,6,2);flame(S,X+5,by-3,8,11,f,6,4);flame(S,X,by-2,13,21,f,6,0);
    const o=[];for(let i=0;i<8;i++){const t=(f/6+i/8)%1,a=i*2.4;o.push([X+cos(a)*(6+t*20),by-10-t*18+sin(a)*4,t<.4?'#ffffff':t<.7?'#ffe27a':'#ffae38'])}air(S,o,1);twinkle(S,...[[X-36,G-88],[X+40,G-82],[X-47,G-33],[X+22,G-96],[X+41,G-9],[X-50,G-68]][f],2,'#fff2b0');
  }];
}
