'use strict';
// room pieces, the ten worlds (see js/room-more.js): corners
// (cakecounter, coffinbed, dinoslide, gamedesk, treasureship, sleigh, djbooth, mushroomhouse, steamtrain, goldcarriage)
// The drawing tools (fill, air, steam...) come from js/room/furniture2.js, which loads before this file.
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.round,F=Math.floor,abs=Math.abs,hyp=Math.hypot;
  const{fill,poly,dots,air,tube,twinkle,flame,steam,leafy,rnd}=HOME_MORE.tools;
  // colours of their own, dark to light
  const PINK=['#c4587c','#ee90a8','#ffc2ce','#ffe6ea'],CREAM=['#c8a57e','#ecd3ae','#fff1d8','#ffffff'],CARA=['#7a4420','#b06a30','#dc9a52','#f8cf92'],MINT=['#2f8a7c','#62bfa8','#a2e6cc','#dcfaec'],BERRY=['#8a1a34','#cc2a44','#f0505c','#ff9c98'],
    CHOC=['#3c1e1a','#6a3626','#965438','#c88a62'],PURP=['#1e1436','#352456','#543a80','#8a6abc'],CRIM=['#5e0e2a','#9a1a38','#ce3350','#f4707e'],GHOST=['#a9b4dc','#d6def4','#f4f7ff','#ffffff'],
    DINO=['#1f6a50','#34966a','#5cc07c','#a8e694'],BELLY=['#c8a860','#eed68c','#fdf0ba','#fffbe2'],TEAL=['#135a64','#1f8a8e','#48bcb4','#a2ecdc'],LAVA=['#b0401a','#ea7420','#ffa83c','#ffe08a'],
    NIGHT=['#0c0f22','#171c3a','#262e58','#4a568e'],HOT=['#9a1660','#e8308c','#ff6cb4','#ffc0e0'],CYAN=['#0f7ea0','#1fc0e0','#6cecff','#d4fcff'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],INK=['#14121c','#221e2c','#3a3548','#5d566e'],
    SHU=['#8a1f1c','#cf3a26','#f0603a','#ffa27a'],BRASS=['#7e4a14','#c08024','#efb840','#ffeaa0'],SEA=['#1d3f8c','#2c68c0','#58a0e6','#c2e6ff'],STRAW=['#a87830','#d8ac58','#f2d488','#fff0be'],
    LEAF=['#1f5a3c','#35824a','#5cb05a','#a6dc78'],ROCK=['#4b4c66','#72758f','#9da2b8','#cdd3e2'];
  const md=(a,b)=>((a%b)+b)%b;
  // a cat's or bear's small head, for the ones who live in these things: ears, two eyes that can shut, a nose
  const face=(S,x,y,shut,c='#2a1a2c')=>dots(S,c,...(shut?[[x-4,y+1],[x-3,y+1],[x+3,y+1],[x+4,y+1]]:[[x-3,y],[x-3,y+1],[x+3,y],[x+3,y+1]]));

  // ---- a cake shop: a glass case full of cakes under a striped awning, fresh buns, and a cat who bakes
  FR.cakecounter=6;TOY.cakecounter='coin';GLOW.cakecounter={c:'#fff0c8',y:22,r:40};
  const CK={w:'#ffffff',W:'#ffe9dc',r:'#e23a4e',R:'#ff9a98',p:'#f58ab0',P:'#ffd0e0',b:'#7a402c',B:'#4e2620',y:'#f8d488',Y:'#fff0be',o:'#d08a42',O:'#f0b468',g:'#7fd4b0',G:'#c8f4de',k:'#a8622c',l:'#ffe45a',v:'#8a5ac8'};
  const CAKES={
    short:['...rR....','..wrrww..','.wwwwwww.','.yyyyyyy.','.wrwrwrw.','.yyyyyyy.','.OOOOOOO.'],
    choco:['....r....','...www...','.bbbbbbb.','.BoooooB.','.bbbbbbb.','.BoooooB.','.BBBBBBB.'],
    cup:['....r....','...pPp...','..pPppp..','.pPpppPp.','.oOoOoOo.','..oOoOo..','..oOoOo..'],
    mint:['....l....','...gGg...','..gGggg..','.gGgggGg.','.bobobob.','..bobob..','..bobob..'],
    donut:['.........','..pPPpp..','.pPlpgpp.','.ppBBBpp.','.pgppplk.','.kOpppOk.','..kkkkk..'],
    flan:['....r....','...www...','..bBBBb..','..oyYyo..','.oyYYyyo.','.oyYYyyo.','wwwwwwwww'],
    roll:['..OOOOO..','.OywwwyO.','.ywOOOwy.','.ywOrwwy.','.ywwwwyy.','.OyyyyyO.','..OOOOO..'],
    tart:['..r.l.v..','.rRrlGvv.','.wwwwwww.','.OoOoOoO.','.kOoOoOk.','..kkkkk..','.........'],
    mac:['...gGg...','...www...','...ggg...','..pPp.vP.','..www.ww.','..ppp.vv.','.........'],
  };
  art.cakecounter=[118,100,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,f=K.f,FUR=['#c46a24','#ef9a42','#ffbc6a','#ffdca0'];
    // the shop behind the counter: pink boards, a shelf of bread and jars
    fill(S,X-45,G-80,X+45,G-34,(x,y)=>(x-X+90)%9===0?PINK[1]:y<G-68?PINK[1]:PINK[2],1);
    S.part(box(X-43,G-58,34,3,CARA),1).part(box(X+11,G-58,32,3,CARA),1);
    for(const[a,w]of[[-36,6],[-25,6.5],[-14,5]])S.blob([[X+a,G-61,w,4.6,CARA]],1).part([[-2,-1],[-1,-2],[1,-1],[2,-2]].map(([i,j])=>[X+a+i,G-62+j,CARA[3]]));
    for(const[a,r]of[[15,BERRY],[24,MINT],[33,['#c88a10','#f0bd28','#ffe05a','#fff7b4']]]){S.part(box(X+a,G-67,7,9,r),1).part(box(X+a-1,G-69,9,3,CREAM),1);dots(S,'#ffffff',[X+a+2,G-64],[X+a+2,G-63])}
    // the baker: an orange cat in a tall white hat, one paw up to say hello
    const bx=X-1,by=G-45,up=[0,1,2,2,1,0][f];
    S.blob([[bx,G-34,12,8,WHITE]],1);dots(S,PINK[1],[bx,G-37],[bx,G-35]);
    for(const s of[-1,1]){poly(S,[[bx+s*12+.5,by-13],[bx+s*11+.5,by-1],[bx+s*3+.5,by-7]],FUR[2],1);S.part([[bx+s*9,by-8],[bx+s*10,by-9],[bx+s*9,by-7],[bx+s*10,by-8],[bx+s*10,by-7]].map(([x,y])=>[x,y,'#ff9aa8']))}
    S.blob([[bx,by,11,8.5,FUR]],1).blob([[bx,by+4,5,3.4,WHITE]]);for(const s of[-1,1])dots(S,FUR[0],[bx+s*9,by+1],[bx+s*8,by+1],[bx+s*9,by+3],[bx+s*8,by+3]);dots(S,'#ff9a9a',[bx-6,by+3],[bx-5,by+3],[bx+5,by+3],[bx+6,by+3]);
    face(S,bx,by,f===4);dots(S,'#e04a74',[bx,by+2]);dots(S,'#5a3038',[bx-1,by+4],[bx+1,by+4]);
    S.blob([[bx-4,by-16,4.4,4.4,WHITE],[bx+4,by-16,4.4,4.4,WHITE],[bx,by-18,5,5,WHITE]],1).part(box(bx-5,by-13,11,6,WHITE),1);
    S.limb([bx+14,G-34],[bx+16,by-1-up],5.6,5.6,FUR,1);dots(S,'#ff8a9c',[bx+16,by-1-up],[bx+15,by-3-up],[bx+17,by-3-up],[bx+17,by-1-up]);
    // posts of the awning
    for(const s of[-1,1])S.part(box(X+s*46-2,G-78,5,46,CREAM),1);
    // on the counter: a strawberry cake under glass, and the till
    const cx=X-31;S.part(box(cx-12,G-39,25,2,WHITE),1);S.part(box(cx-9,G-48,19,9,CREAM),1);for(let i=0;i<19;i++)S.part([[cx-9+i,G-44,BERRY[2]]]);S.blob([[cx-6,G-50,2.6,2.4,WHITE],[cx,G-50,2.6,2.4,WHITE],[cx+6,G-50,2.6,2.4,WHITE]],1).blob([[cx-3,G-51,2.4,2.8,BERRY],[cx+4,G-51,2.4,2.8,BERRY]],1);
    const dome=[];for(let i=0;i<=26;i++){const a=PI-i/26*PI;dome.push([cx+cos(a)*13,G-40-sin(a)*18,i<11?'#ffffff':'#cfeef4'])}S.part(dome).blob([[cx,G-60,2,1.8,BRASS]],1);dots(S,'#ffffff',[cx-8,G-51],[cx-8,G-50],[cx-7,G-53]);
    poly(S,[[X+22,G-49],[X+39,G-49],[X+42,G-37],[X+19,G-37]],(x,y)=>y<G-46?MINT[3]:x<X+24?MINT[2]:MINT[1],1);S.part(box(X+24,G-56,14,7,INK),1).part([[27,1],[28,1],[29,1],[29,2],[28,3],[27,4],[31,1],[31,2],[31,3],[31,4],[33,1],[34,1],[35,1],[33,2],[35,2],[33,3],[35,3],[33,4],[34,4],[35,4]].map(([a,b])=>[X+a-1,G-56+b,'#8effb0']));
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)dots(S,j?'#ffffff':PINK[2],[X+25+i*4,G-46+j*3],[X+26+i*4,G-46+j*3]);S.part(box(X+18,G-38,25,2,MINT));
    // the glass case: lit shelves, nine kinds of cake
    S.part(box(X-51,G-37,103,4,CARA),1);S.part(box(X-49,G-33,99,28,CREAM),1);
    fill(S,X-46,G-31,X+46,G-8,(x,y)=>{const j=y-G+31;return j===11?'#ffffff':j===12?'#d9b98c':j<4?'#fff6d8':j>12&&j<16?'#fff0cc':'#ffe4bc'});
    [['short','choco','cup','flan','roll','mint','tart','short','choco'],['donut','mac','tart','mint','short','donut','cup','flan','roll']].forEach((l,r)=>l.forEach((k,i)=>S.map(CAKES[k],CK,X-46+F(i/3)*31+i%3*10+(i<3?0:1),G-27+r*12,1)));
    // light running over the glass
    fill(S,X-46,G-31,X+46,G-8,(x,y)=>{const d=x-X+(y-G)+(y&1?0:0);return md(d+40,58)<2||md(d+34,58)===0?'#ffffff':null});
    for(const a of[-16,15])S.part(box(X+a,G-32,2,26,CREAM));
    S.part(box(X-50,G-6,101,6,PINK),1);for(let i=0;i<16;i++)S.part(box(X-48+i*6+(i>7?1:0),G-4,3,3,CREAM));
    // the awning: stripes with a scalloped edge, and a round sign with a cake on it
    fill(S,X-56,G-96,X+56,G-70,(x,y)=>{const j=y-(G-94);if(j<0)return null;const w=44+j*.66,u=(x-X)/w;if(abs(u)>1)return null;const q=(u+1)*5.5,st=F(q)%2,low=16+sin((q%1)*PI)*5;if(j>low)return null;const r=st?WHITE:PINK;return r[j<2?3:j>low-1.4?(st?1:0):j>14?1:2]},1);
    fill(S,X-52,G-79,X+52,G-79,(x)=>(x&1)&&S.g[G-79][x]?PINK[0]:null);
    S.blob([[X,G-85,11,10.5,BRASS]],1).blob([[X,G-85,8.6,8.2,WHITE]]);S.map(CAKES.cup,CK,X-4,G-89);
    // steam off the buns
    steam(S,X-36,G-67,11,f,6);steam(S,X-21,G-67,10,f,6,3);
  }];

  // ---- a coffin made up as a bed: crimson quilting, a bat on the lid, and a small ghost who likes a lie-in
  FR.coffinbed=6;TOY.coffinbed='pop';GLOW.coffinbed={c:'#9affa0',y:52,r:34};
  art.coffinbed=[118,96,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,f=K.f,GF=['#1f8a4a','#4fd06a','#a6f484','#f4ffd8'],W=['#1c1230','#34224e','#523874','#8260a8'];
    // the lid stands open behind, with a gold bat on it
    const L=[[X-52,G-52],[X-36,G-76],[X+48,G-68],[X+53,G-42],[X+48,G-28],[X-52,G-28]];
    poly(S,L,(x,y)=>(y-G+90)%9===0?W[0]:rnd(x>>3,y,3)>.85?W[1]:W[2],1);
    const rim=(P,c,w=2.4)=>{for(let i=0;i+1<P.length;i++)S.limb(P[i],P[i+1],w,w,c,1)};rim(L.slice(0,4),BRASS);
    S.map(['..x...............x..','.xx....x.....x....xx.','xxx....xx...xx....xxx','xxxx...xxxxxxx...xxxx','xxxxx..xxkxkxx..xxxxx','xxxxxxxxxxxxxxxxxxxxx','xxxxxxxxxxxxxxxxxxxxx','x.xxxxxxxxxxxxxxxxx.x','...x..xxxxxxxxx..x...','.......xxxxxxx.......','........x.x.x........'],{x:BRASS[2],k:'#5e0e2a'},X-8,G-65,1);
    // two candle stands with green flames
    for(const[x,h]of[[X-53,34],[X+53,30]]){S.limb([x,G-3],[x,G-h],2.4,2,INK,1).part(box(x-4,G-3,9,3,INK),1).part(box(x-3,G-h-2,7,3,BRASS),1).part(box(x-1,G-h-10,4,8,GHOST),1);dots(S,'#ffffff',[x-2,G-h-7],[x+3,G-h-5]);flame(S,x+.5,G-h-11,6,10,f,6,x<X?0:2.4,GF)}
    // the box: the opening, quilted inside
    const O=[[X-50,G-34],[X-34,G-46],[X+46,G-41],[X+50,G-31],[X+46,G-22],[X-34,G-19]];
    poly(S,O,(x,y)=>{const a=md(x-X+(y-G)*2+200,14),b=md(x-X-(y-G)*2+200,14);return a<1.5&&b<1.5?BRASS[2]:a<1||b<1?CRIM[0]:a<4&&b>7?CRIM[3]:y>G-26?CRIM[1]:CRIM[2]},1);
    // pillow with lace, the sleeper, the blanket
    const PIL=['#7450a8','#a084d6','#c9b4f2','#efe6ff'];S.blob([[X-31,G-33,12,8.5,PIL]],1);for(const[a,b]of[[-42,-31],[-34,-25],[-33,-42]])S.blob([[X+a,G+b,1.8,1.8,BRASS]],1);
    const up=[-7,-2,1,2,1,-2][f],gx=X-22,gy=G-36-up;
    S.blob([[gx,gy,9,9,GHOST],[gx,gy+7,9.5,8,GHOST]],1);face(S,gx+1,gy,f===2||f===3?0:1,'#3a2a5c');dots(S,'#ffa3bd',[gx-4,gy+3],[gx-3,gy+3],[gx+5,gy+3],[gx+6,gy+3]);dots(S,'#6a4a8c',[gx+1,gy+3],...(f===2||f===3?[[gx,gy+4],[gx+1,gy+4]]:[]));
    S.map(['ww........','wwkkk.....','.kKkkkk...','.kkKkkkkk.','.kkkKkkkkk','.ggggggggg','..ggggggg.'],{k:'#4fb85c',K:'#a6f484',w:'#ffffff',g:'#fff3dc'},gx-5,gy-13,1); // a nightcap
    poly(S,[[X-16,G-39+min0(up)],[X+8,G-43],[X+47,G-41],[X+51,G-31],[X+47,G-21],[X-14,G-18]],(x,y)=>{const e=x-(X-16)-(y-G+39)*.05;if(e<5)return e<1.2?'#ffffff':PURP[3];const q=md(x-X+F((y-G+60)/7)*9,18),j=md(y-G+60,7),bat=j===2?[3,8].includes(q)||q>4&&q<7:j===3?q>1&&q<10:j===4?q===2||q===9||q===5||q===6:0;return bat?PURP[3]:y<G-39+(x-X)*.01?PURP[3]:y>G-25?PURP[1]:PURP[2]},1);
    // its sides, carved, with gold edges and claw feet
    const A=[[X-54,G-34],[X-36,G-20],[X+50,G-22],[X+50,G-6],[X-36,G-3],[X-54,G-16]];
    for(const[x,y]of[[X-34,G-3],[X+45,G-5]])S.blob([[x,y,4.5,3.4,BRASS]],1);
    poly(S,A,(x,y)=>x<X-36?((y-G+90)%6===0?W[0]:W[3]):(y-G+90)%8===7?W[0]:rnd(x>>2,y,5)>.82?W[1]:y>G-8?W[1]:W[2],1);
    rim([[X-54,G-34],[X-36,G-20],[X+50,G-22]],BRASS,2.8);rim([[X-54,G-16],[X-36,G-4],[X+50,G-7]],BRASS,1.8);S.limb([X-36,G-20],[X-36,G-4],1.8,1.8,BRASS,1);
    for(const x of[X-19,X+7,X+33]){for(const s of[-1,1])S.blob([[x+s*7,G-15,2,2,BRASS]],1);tube(S,[[x-7,G-14],[x-6,G-11],[x+6,G-11],[x+7,G-14]],2.2,BRASS)}for(const x of[X-6,X+20])S.map(['x.x','xxx','.x.'],{x:'#a6f484'},x-1,G-15)
    // z z, or a spark of green
    if(f===0||f===5)for(const[a,b,n]of[[9,-9,3],[14,-16,4]])air(S,[...Array(n)].flatMap((_,i)=>[[gx+a+i,gy+b-n+1,'#ffffff'],[gx+a+i,gy+b,'#ffffff'],[gx+a+n-1-i,gy+b-n+1+i,'#ffffff']]));
  }];
  function min0(v){return Math.min(0,v)}

  // ---- a long-necked dinosaur to climb and slide down
  FR.dinoslide=6;TOY.dinoslide='roar';
  art.dinoslide=[120,108,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,sway=[0,0,1,1,1,0][f],CH=['#c4601a','#f49a2c','#ffc850','#fff0a4'];
    // ferns and a palm behind
    S.limb([X+22,G-4],[X+30,G-70],4,3,C.bark,1);for(let i=0;i<6;i++)dots(S,C.bark[0],[X+23+i*1.2,G-14-i*10],[X+24+i*1.2,G-14-i*10],[X+25+i*1.2,G-14-i*10]);for(const[a,l]of[[-170,20],[-150,19],[-120,15],[-80,14],[-45,17],[-15,20],[15,17],[165,16]])S.shard(X+30,G-71,l,7,a+sway,LEAF,1);S.blob([[X+27,G-67,3,3,CARA],[X+33,G-67,3,3,CARA]],1);
    // far legs
    const D2=['#17503e','#26785a','#3f9a68','#6cc084'];S.limb([X-22,G-26],[X-24,G-4],10,9,D2,1);S.limb([X+14,G-26],[X+15,G-4],10,9,D2,1);
    // tail: a long slide from the platform to the floor
    const T=[[X+4,G-50],[X+16,G-44],[X+28,G-31],[X+38,G-16],[X+45,G-8],[X+53,G-7]];
    tube(S,T.map(([x,y])=>[x,y+4]),9,DINO);
    // body
    S.blob([[X-10,G-34,28,17,DINO],[X-26,G-40,13,13,DINO],[X+10,G-36,16,14,DINO]],1,(x,y,t)=>y>G-27&&x>X-34&&x<X+20?BELLY[Math.max(0,t)]:null);
    // the neck, curved like a question mark, and the head, chewing a leaf
    const hx=X-40+sway,hy=G-88;
    tube(S,[[X-26,G-42],[X-34,G-54],[X-37,G-66],[X-36,G-76],[X-34+sway,G-84]],12,DINO);
    fill(S,X-46,G-76,X-24,G-46,(x,y)=>{const t=(G-46-y)/30,ex=X-31.5-t*9;return S.g[y][x]&&x<ex-1.6&&S.g[y][x]!==null&&x>ex-5?(((y-G+90)%4)?BELLY[2]:BELLY[1]):null});
    S.blob([[X-25,G-41,9.5,9,DINO]],0,()=>DINO[2]);S.blob([[X-34,G-41,4,8,DINO]],0,()=>DINO[3]);
    for(let i=0;i<6;i++){const[x,y]=[[X-20,G-55],[X-25,G-62],[X-28,G-70],[X-28,G-79],[X-28+sway,G-87],[X-31+sway,G-95]][i];poly(S,[[x-1,y+4],[x+6,y-1],[x+1,y-4]],LAVA[2],1)}
    S.blob([[hx+3,hy-1,9,8,DINO],[hx-7,hy+2,9,6,DINO]],1);S.blob([[hx-8,hy+5,7,2.6,BELLY]]);dots(S,DINO[0],[hx-13,hy+1],[hx-10,hy]);
    for(let i=0;i<11;i++)dots(S,DINO[0],[hx-14+i,hy+4+(i>8?-(i-8):0)]);
    if(f===4)S.part([0,1,2,3].map(i=>[hx-1+i,hy-3,'#173a34']));else{S.part(box(hx-1,hy-6,4,5,['#ffffff','#ffffff','#ffffff','#ffffff']),1);dots(S,'#17203a',[hx-1,hy-5],[hx,hy-5],[hx-1,hy-4],[hx,hy-4],[hx-1,hy-3],[hx,hy-3]);dots(S,'#ffffff',[hx-1,hy-5])}
    dots(S,'#ff9a8c',[hx,hy+1],[hx+1,hy+1],[hx+1,hy+2],[hx,hy+2]);
    S.shard(hx-13,hy+5,11,5,150+sway*8,LEAF,1);S.shard(hx-13,hy+5,9,4,110+sway*8,LEAF,1);
    // spots
    for(const[a,b,r]of[[-22,-44,3],[-12,-39,3.4],[-27,-36,2.4],[14,-40,2.6],[-2,-44,2.4]])S.blob([[X+a,G+b,r,r*.8,TEAL]]);
    // the chute on top of the tail, with raised sides
    const N=60,at=t=>{const q=t*(T.length-1),i=Math.min(T.length-2,F(q)),k=q-i;return[T[i][0]+(T[i+1][0]-T[i][0])*k,T[i][1]+(T[i+1][1]-T[i][1])*k]};
    tube(S,T,7,CH);const o=[];for(let i=0;i<=N*2;i++){const[x,y]=at(i/N/2);o.push([x,y-1,CH[3]],[x-1,y,CH[2]])}S.part(o);
    // the platform on its back, a railing with a flag, and the ladder up
    S.part(box(X-17,G-55,24,4,CARA),1);for(const a of[-16,-6])S.limb([X+a,G-55],[X+a,G-67],2,2,CARA,1);S.limb([X-17,G-67],[X-5,G-67],2.4,2.4,CARA,1).limb([X-16,G-61],[X-6,G-61],1.6,1.6,CARA,1);
    S.limb([X+5,G-55],[X+5,G-76],1.6,1.6,CARA,1);poly(S,[[X+6,G-77],[X+17,G-73+sway],[X+6,G-68]],(x,y)=>y<G-73?LAVA[2]:LAVA[1],1);
    for(const a of[-17,-7])S.limb([X+a,G-52],[X+a-1,G-2],2.4,2.4,CARA,1);for(let i=0;i<6;i++)S.part(box(X-17,G-46+i*8,10,2,CARA),1);
    // near legs with toenails
    for(const[a,b]of[[-30,-31],[9,8]]){S.limb([X+a,G-26],[X+b,G-5],12,11,DINO,1).blob([[X+b,G-4,7,4,DINO]],1);dots(S,BELLY[3],[X+b-5,G-2],[X+b-4,G-2],[X+b-1,G-1],[X+b,G-1],[X+b+3,G-2],[X+b+4,G-2])}
    // grass round the feet, and an egg
    for(const[a,b]of[[-46,0],[-40,1],[22,0],[28,1],[36,0]])for(const q of[-130,-100,-75,-45])S.shard(X+a,G-1,b?7:9,3.4,q,LEAF,1);
    S.blob([[X-50,G-6,5,6.4,CREAM]],1);S.blob([[X-52,G-8,1.4,1.4,TEAL],[X-48,G-5,1.6,1.6,TEAL],[X-50,G-2,1.2,1,TEAL]]);
  }];

  // ---- a desk for serious games: two screens, a chair like a racing seat, everything glowing
  FR.gamedesk=6;TOY.gamedesk='zap';GLOW.gamedesk={c:['#ff6cb4','#6cecff','#d8ff6a'],y:52,r:44};
  art.gamedesk=[120,94,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,RGB=['#ff4f9e','#ffb03a','#e8ff5a','#5affa0','#4fd8ff','#b07aff'],led=i=>RGB[md(i+f,6)],LIME='#d8ff6a';
    // light on the wall behind the desk, and cables
    for(const[x,a]of[[X-28,3],[X-20,5],[X+10,4]])S.part(Array.from({length:30},(_,j)=>[x+R(sin(j*.2)*a*.5),G-34+j,'#0c0f22']));
    // the machine: glass side, three fans that light up in turn
    S.part(box(X-52,G-34,22,32,NIGHT),1);fill(S,X-49,G-31,X-33,G-5,(x,y)=>'#141a3c');
    for(let i=0;i<3;i++){const y=G-26+i*8.4,c=led(i*2);fill(S,X-47,y-4,X-38,y+4,(x,q)=>{const d=hyp(x-X+42,q-y);return d>4.2?null:d>3?c:sin(Math.atan2(q-y,x-X+42)*3+f)>.2?c:'#262e58'})}
    S.part([0,1,2,3,4,5].map(i=>[X-34,G-29+i*4,led(i)]));dots(S,'#ffffff',[X-34,G-31]);
    // the desk: a black top with a line of light, steel legs
    S.limb([X+24,G-34],[X+28,G-2],4,4,NIGHT,1).limb([X-54,G-34],[X-55,G-2],3,3,NIGHT,1).part(box(X+20,G-3,15,3,NIGHT),1);
    S.part(box(X-57,G-39,92,5,NIGHT),1);S.part(Array.from({length:88},(_,i)=>[X-55+i,G-35,RGB[md(F(i/7)+f,6)]]));
    // screens
    const scr=(x,y,w,h)=>{S.part(box(x+(w>>1)-3,y+h,7,5,NIGHT),1).part(box(x+(w>>1)-7,G-41,15,2,NIGHT),1).part(box(x-2,y-2,w+4,h+4,NIGHT),1)};
    // the big one: a hero running over blocks towards a star
    const x0=X-49,y0=G-76,W=48,H=29;scr(x0,y0,W,H);const jump=[0,4,7,7,4,0][f];
    fill(S,x0,y0,x0+W-1,y0+H-1,(x,y)=>{const i=x-x0,j=y-y0,g=i+f*2;if(j>23)return(g>>2)%6===5&&j>23?'#1c2a78':j===24?'#8cf06a':((g>>2)+(j>>1))%2?'#3aa85c':'#2c8a50';
      if(hyp(i-40,j-7)<4.4)return hyp(i-39,j-6)<2.5?'#ffffff':'#fff0a0';const hill=13+abs(md(i+f,24)-12)*.6;if(j>hill)return(i+j)%4?'#3a3a9c':'#4646b4';return j<7?'#3a2a98':j<12?'#7a3ab8':j<17?'#d04ab0':'#ff8a9c'});
    for(const[a,b,w]of[[12,15,8],[34,17,8]])S.part(box(x0+md(a-f*2,40)+2,y0+b,w,4,['#a8481a','#e8882a','#ffb84a','#ffe08a']));
    S.map(['.rrr..','rrrrr.','.ssk..','.sss..','bbbb..','.bbb..','.k.k..'],{r:'#ff4f7e',s:'#ffd8b0',k:'#17203a',b:'#4fd8ff'},x0+19,y0+17-jump,0);
    S.part([[0,0],[2,0],[-1,1],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[1,3]].flatMap(([a,b])=>[0,6,12].map(q=>[x0+15+a+q,y0+2+b,q<12||f%2?'#ff5a8a':'#5a2a6a'])));
    // the small one: friends in little windows and a chart
    const x1=X+7,y1=G-70,w1=25,h1=22;scr(x1,y1,w1,h1);fill(S,x1,y1,x1+w1-1,y1+h1-1,()=>'#141a3c');
    [['#ff8ab8','#ffd8b0'],['#6cecff','#c98a5a'],[LIME,'#ffe0c0']].forEach(([a,b],i)=>{S.part(box(x1+1+i*8,y1+1,7,8,[a,a,a,a]));S.part([[2,3],[3,3],[4,3],[2,4],[3,4],[4,4],[2,5],[3,5],[4,5],[1,7],[2,7],[3,7],[4,7],[5,7],[2,6],[3,6],[4,6]].map(([p,q])=>[x1+1+i*8+p,y1+1+q,q<6?b:'#ffffff']))});
    for(let i=0;i<11;i++){const h=2+F(rnd(i,f,4)*7);S.part(Array.from({length:h},(_,j)=>[x1+2+i*2,y1+h1-2-j,led(i>>1)]))}
    // a tiny penguin figure on top of the screen, headphones on its corner
    S.blob([[X+19,G-76,3.4,4,NIGHT]],1).blob([[X+19.4,G-75,2,2.8,['#dfe6f4','#ffffff','#ffffff','#ffffff']]]);dots(S,'#ffa02e',[X+22,G-77],[X+22,G-76]);dots(S,'#ffffff',[X+20,G-78]);
    const hp=[];for(let i=0;i<=20;i++){const a=PI+i/20*PI;hp.push([X-44+cos(a)*6,G-77+sin(a)*6,HOT[2]],[X-44+cos(a)*5,G-77+sin(a)*5,HOT[1]])}S.part(hp,1);S.blob([[X-50,G-75,2.6,3.6,HOT],[X-38,G-75,2.6,3.6,HOT]],1);
    // keyboard, mouse, a can, a bag of crisps
    poly(S,[[X-40,G-43],[X-9,G-43],[X-7,G-38],[X-42,G-38]],(x,y)=>y===G-43?NIGHT[3]:(x&1)&&(y&1)?RGB[md(F((x-X+60)/5)+f,6)]:NIGHT[1],1);S.blob([[X-1,G-40,2.6,2,HOT]],1);
    S.part(box(X+4,G-47,5,8,['#1c8a4a','#3fcf6a','#8cf48a','#e8ffd8']),1);dots(S,'#ffffff',[X+5,G-45],[X+6,G-44],[X+5,G-43]);
    poly(S,[[X-54,G-50],[X-45,G-49],[X-46,G-39],[X-55,G-39]],(x,y)=>y>G-46&&y<G-42?'#fff3a0':y===G-50||y===G-49?BERRY[3]:BERRY[x<X-52?2:1],1);
    // the chair: tall wings, a pink stripe, a cushion with a cat face
    S.limb([X+44,G-18],[X+44,G-7],4,4,STEEL,1);for(const[a,b]of[[-13,-2],[13,-2],[0,-1]])S.limb([X+44,G-7],[X+44+a,G+b-2],3,2.4,NIGHT,1).blob([[X+44+a,G-2,2,2,INK]],1);
    poly(S,[[X+42,G-24],[X+47,G-63],[X+57,G-65],[X+58,G-52],[X+56,G-20],[X+46,G-18]],(x,y)=>{const u=x-(X+42+(G-24-y)*.13);return u<3?NIGHT[3]:u<6.5?HOT[2]:u<8.5?HOT[1]:y<G-56?NIGHT[2]:NIGHT[1]},1);
    S.blob([[X+46,G-55,4,4.6,HOT]],1);dots(S,'#ffffff',[X+45,G-57],[X+45,G-56]);dots(S,NIGHT[0],[X+44,G-54],[X+47,G-54]);
    S.part(box(X+30,G-24,26,6,NIGHT),1).part(box(X+31,G-23,17,2,HOT));S.limb([X+36,G-34],[X+49,G-34],3.4,3.4,NIGHT,1).limb([X+47,G-34],[X+48,G-23],3,3,NIGHT,1);
  }];

  // ---- the New Year treasure ship: rice, gold, coral and a sea bream, under a sail that says "treasure"
  FR.treasureship=4;TOY.treasureship='coin';GLOW.treasureship={c:'#ffe28a',y:40,r:38};
  const TAKARA=['.......xx.......','.......xx.......','.xxxxxxxxxxxxxx.','.xx..........xx.','.xx..........xx.','................','...xxxxxxxxxx...','.......xx.......','.......xx.......','....xxxxxxxx....','.......xx.......','.......xx.xx....','.......xx..xx...','..xxxxxxxxxxxx..','..xxxxxxxxxxxx..'];
  art.treasureship=[120,110,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,f=K.f,pf=f/4*2*PI,GOLD=BRASS,PINE=C.pine;
    // the mast and the sail: white with red and gold stripes, blown out by the wind
    S.limb([X-2,G-34],[X-2,G-103],4,3.4,C.wood,1).blob([[X-2,G-105,2.6,2.6,GOLD]],1);
    S.limb([X-33,G-97],[X+31,G-97],3.4,3.4,GOLD,1);
    fill(S,X-38,G-95,X+40,G-46,(x,y)=>{const v=(y-G+95)/47,b=sin(v*PI)*(5+sin(pf)*.8),l=X-32-b*.4,r=X+29+b,low=G-49-sin((x-X)/62*PI+PI/2)*3+3;if(x<l||x>r||y>low)return null;const u=(x-l)/(r-l);
      const s=v<.09||v>.9?SHU:WHITE;if(v>.09&&v<.12||v>.87&&v<.9)return GOLD[2];if(abs(u*4-R(u*4))<.02&&(v<.09||v>.9))return SHU[0];return s[u<.08?3:u>.93?1:u>.8&&s===SHU?1:2]},1);
    fill(S,X-16,G-89,X+15,G-57,(x,y)=>hyp(x-X+.5,y-G+73)<15.6?(hyp(x-X+.5,y-G+73)>14.2?GOLD[2]:hyp(x-X+5,y-G+79)<9?SHU[2]:SHU[1]):null);
    S.map(TAKARA,{x:'#fff6dc'},X-8,G-80);
    // streamers
    for(const s of[-1,1]){const o=[];for(let i=0;i<15;i++){const w=R(sin(i*.6-pf+s)*1.6);for(let j=0;j<3;j++)o.push([X-2+s*(2+i),G-103+j+w+(i>>2),s<0?[SHU[3],SHU[2],SHU[1]][j]:[C.blue[3],C.blue[2],C.blue[1]][j]])}S.part(o,1)}
    // the cargo: pine and bamboo at the back, coral, bales of rice, coins, the bream
    for(const[x,h]of[[X-44,17],[X-39,22],[X-34,15]]){S.part(box(x-2,G-44-h,5,h,['#3c7a3e','#5a9a4c','#9ccb62','#d8f0a0']),1);poly(S,[[x-2,G-44-h],[x+3,G-44-h],[x+3,G-48-h]],'#f2f6c8',1)}leafy(S,[[X-46,G-49,6,4,PINE],[X-33,G-48,6,4,PINE]]);
    for(const[a,b,w]of[[26,-56,2.4],[31,-60,2.4],[37,-55,2.2],[22,-51,2],[40,-50,2]])S.limb([X+31,G-38],[X+a,G+b],3.4,w,['#a81f3a','#e0405a','#ff7a86','#ffc0c0'],1);dots(S,'#ffe0e0',[X+26,G-57],[X+31,G-61],[X+37,G-56]);
    const bale=(x,y)=>{S.blob([[x,y,9.4,6.4,STRAW]],1);for(const a of[-5,0,5])S.part(Array.from({length:11},(_,j)=>[x+a,y-5+j,STRAW[0]]));S.blob([[x-8.6,y,2.6,5,STRAW]],1);dots(S,STRAW[0],[x-9,y],[x-8,y-2],[x-8,y+2]);S.part([[x-1,y-6,SHU[1]],[x,y-6,SHU[2]],[x+1,y-6,SHU[1]],[x-1,y-7,SHU[2]],[x+1,y-7,SHU[2]]])};
    bale(X-16,G-41);bale(X+5,G-41);bale(X-5,G-51);
    S.blob([[X+22,G-41,9,4.5,GOLD]],1,(x,y,t)=>rnd(x,y,2)>.7?GOLD[3]:rnd(x,y,2)<.2?GOLD[1]:null);for(const[a,b]of[[17,-46],[24,-46],[29,-42]])S.blob([[X+a,G+b,3,3.4,GOLD]],1).part([[X+a,G+b,GOLD[0]],[X+a,G+b-1,GOLD[0]],[X+a,G+b+1,GOLD[0]]]);
    // the hull: vermilion, gold rail, a tall curled prow and stern, a band of wave pattern
    const top=x=>{const u=(x-X)/55;return u>.45?G-34-((u-.45)/.55)**1.7*24:u<-.55?G-34-((-u-.55)/.45)**1.7*20:G-34},low=x=>{const u=abs(x-X)/55;return G-5-(u>.5?((u-.5)/.5)**2*22:0)};
    fill(S,X-55,G-60,X+55,G-4,(x,y)=>{const a=top(x),b=low(x),j=y-a;if(j<0||y>b)return null;if(j<3.4)return GOLD[j<1.2?3:j<2.4?2:1];if(j<4.4)return SHU[0];
      if(j>8&&j<18&&abs(x-X)<44){if(j<9||j>17)return GOLD[2];const r=F((j-9)/4),c=md(x-X+80+r*5,10)-5,d=hyp(c,(9+r*4+4)-j);return d>4.6?'#1f2c66':d>3.4?'#ffffff':d>2?'#3b5ab0':d>1?'#ffffff':'#3b5ab0'}
      return SHU[y>b-3?0:y>G-13?1:j<7||x-X<-50&&y<G-24?3:2]},1);
    for(const[x,y,s]of[[X+53,G-60,1],[X-53,G-55,-1]])tube(S,[[x,y+3],[x,y-3],[x-s*4,y-6],[x-s*7,y-3],[x-s*5,y]],3,GOLD);
    // the sea bream looks over the side, very pleased
    const fy=G-39+(f===1?-1:0);poly(S,[[X+35,fy+1],[X+34,fy-9],[X+41,fy-4]],SHU[2],1);S.blob([[X+46,fy-2,7.5,5,['#c02f3e','#ee5a5a','#ff8f86','#ffd0c0']]],1);S.blob([[X+47,fy+1,5,1.8,WHITE]]);S.part(box(X+48,fy-5,3,3,['#ffffff','#ffffff','#ffffff','#ffffff']));dots(S,'#17203a',[X+50,fy-4],[X+49,fy-4],[X+49,fy-3],[X+50,fy-3]);dots(S,SHU[0],[X+52,fy],[X+51,fy+1]);
    // waves with curled tops
    for(const[y0,h,r,s,p]of[[G-14,14,1,1,0],[G-8,8,2,-1,8]])fill(S,X-58,y0-2,X+58,G-1,(x,y)=>{const m=md(x-X+240+s*f*4+p,16),e=Math.max(0,abs(x-X)-46)/12,t=y0+3-sin(m/16*PI)*4.6+e*e*(r>1?6:13),j=y-t;return j<0?null:j<1.4?'#ffffff':j<2.6?SEA[3]:j<h*.6?SEA[r]:SEA[r-1]},1);
    const T=[[X-25,G-88],[X+21,G-47],[X+33,G-64]];twinkle(S,...T[f%3],2,'#ffe89a');
  }];

  // ---- a royal sleigh: white and silver, blue velvet, a fur rug, and a snow bunny who got in first
  FR.sleigh=6;TOY.sleigh='bell';GLOW.sleigh={c:'#d4ecff',y:34,r:42};
  const FROST=['#7f98d0','#b4c8ee','#e2edfc','#ffffff'],SILV=['#6a76a4','#a2aed2','#d6def2','#ffffff'],VELV=['#1c2a78','#3048b0','#5678dc','#9cb8ff'],LIL=['#7a6ac0','#a898e4','#cec2f8','#efeaff'];
  // a rolled end: from the outside (at angle a, in half turns) in to the middle
  const curl=(S,x,y,r,a,turns,w,c)=>tube(S,[...Array(22)].map((_,i)=>{const t=i/21,q=a*PI+t*turns*PI,d=r*(1-t*.78);return[x+cos(q)*d,y+sin(q)*d]}),w,c);
  art.sleigh=[120,92,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,f=K.f;
    // a bank of snow, and the runners: long, silver, curled right round at the front
    S.blob([[X-6,G-2,50,5,C.snow],[X-34,G-3,16,5,C.snow],[X+28,G-3,18,5,C.snow]],1);
    const run=(dy,r,w)=>{tube(S,[[X-50,G-14+dy],[X-46,G-7+dy],[X-36,G-5+dy],[X+34,G-5+dy],[X+45,G-8+dy],[X+51,G-14+dy],[X+53,G-22+dy]],w,r);curl(S,X+46,G-24+dy,7.4,.1,-2.7,w-.4,r)};
    run(-5,[SILV[0],SILV[0],SILV[1],SILV[2]],2.6);
    // the far side and the velvet seat: a tall buttoned back
    poly(S,[[X-44,G-66],[X-30,G-72],[X-18,G-66],[X-12,G-40],[X-6,G-34],[X+24,G-34],[X+24,G-28],[X-40,G-28]],(x,y)=>{const a=md(x-X+(y-G)*1.2+200,11),b=md(x-X-(y-G)*1.2+200,11);if(y>G-37&&x>X-14)return VELV[y<G-35?3:1];return a<1.5&&b<1.5?'#fff0b0':a<1||b<1?VELV[0]:a<4&&b>6?VELV[3]:VELV[x>X-22?1:2]},1);
    tube(S,[[X-47,G-60],[X-42,G-69],[X-30,G-74],[X-18,G-68],[X-11,G-42]],3.6,SILV);
    // the bunny: round, white, ears up, one eye open
    const bx=X-4,by=G-47,ear=f===3?2:0;S.limb([bx-1,by-6],[bx-4-ear,by-18],4,3.6,WHITE,1).limb([bx+4,by-6],[bx+5+ear,by-19],4,3.6,WHITE,1);S.limb([bx-2,by-9],[bx-4-ear,by-16],1.4,1.4,['#ffb0c4','#ffb0c4','#ffc8d6','#ffc8d6']).limb([bx+4,by-9],[bx+5+ear,by-16],1.4,1.4,['#ffb0c4','#ffb0c4','#ffc8d6','#ffc8d6']);
    S.blob([[bx,by+5,11,8,WHITE],[bx+2,by-2,8.5,7.5,WHITE]],1);dots(S,'#2a2a4c',...(f===5?[[bx-1,by-1],[bx,by-1],[bx+6,by-1],[bx+7,by-1]]:[[bx-1,by-2],[bx-1,by-1],[bx+6,by-2],[bx+6,by-1]]));dots(S,'#ff8aa8',[bx+3,by],[bx+2,by]);dots(S,'#ffc0d0',[bx-3,by+1],[bx-4,by+1],[bx+8,by+1],[bx+9,by+1]);dots(S,'#8a94c0',[bx+2,by+2],[bx+4,by+2]);
    S.part(box(bx-6,by+5,17,4,C.red),1).part(box(bx+5,by+7,4,8,C.red),1);
    // the body: a swan's curve from the high back to the rolled front
    const T=x=>{const u=(x-X+48)/92;return u<.3?G-58+sin(u/.3*PI/2)*24:u<.72?G-34+sin((u-.3)/.42*PI)*2.5:G-34-((u-.72)/.28)**1.6*15},B=x=>{const u=(x-X+48)/92;return G-13-(u<.12?((.12-u)/.12)**2*22:0)-(u>.8?((u-.8)/.2)**2*20:0)};
    fill(S,X-48,G-62,X+44,G-12,(x,y)=>{const t=T(x),b=B(x),j=y-t;if(j<0||y>b)return null;if(j<3)return SILV[j<1?3:j<2?2:1];if(j<4)return'#8ea6d8';if(b-y<2.4)return SILV[b-y<1?0:1];const e=abs(j-7);return e<.6&&x>X-42&&x<X+38?'#a9c2ee':y>G-19?FROST[1]:x<X-40?FROST[3]:FROST[y<G-26||j<12?3:2]},1);
    curl(S,X-49,G-64,7.6,.45,2.7,2.6,SILV);curl(S,X+46,G-54,7,.62,-2.7,2.6,SILV);
    // a big snowflake on the side, blue gems and silver scrolls
    const sx=X+21,sy=G-21;for(let i=0;i<6;i++){const a=i*PI/3+PI/6;S.limb([sx,sy],[sx+cos(a)*8.4,sy+sin(a)*8.4],1.4,1.2,[VELV[1],VELV[1],VELV[2],VELV[2]]);for(const q of[-.7,.7])S.limb([sx+cos(a)*5,sy+sin(a)*5],[sx+cos(a)*5+cos(a+q)*3,sy+sin(a)*5+sin(a+q)*3],1,1,[VELV[2],VELV[2],VELV[2],VELV[2]])}S.blob([[sx,sy,2,2,CYAN]],1);
    for(const[a,b]of[[-38,-27],[35,-30]])S.blob([[X+a,G+b,3,3.6,LIL]],1).part([[X+a-1,G+b-2,'#ffffff']]);
    // the fur rug over the side, soft edged, with lilac stars
    fill(S,X-31,G-39,X+7,G-13,(x,y)=>{const i=x-X+12,j=y-G+39,w=16+sin(y*1.3)*1+j*.06,low=23+sin(x*.9)*1.4+sin(x*2.1)*.9;if(abs(i)>w||j>low||j<sin(x*.9))return null;if(j>low-3||i<-w+2.4||i>w-2.4)return rnd(x,y)>.45?'#ffffff':'#d8e2f8';const q=md(i+9,9)-4,p=md(j+F((i+9)/9)*4,10)-4;return abs(q)+abs(p)<2?'#ffffff':i<-6?LIL[2]:i<7?LIL[1]:LIL[0]},1);
    // struts down to the near runner, bells on a string
    for(const a of[-30,2,30])S.limb([X+a,G-14],[X+a+2,G-6],2.6,2.6,SILV,1);run(0,SILV,3.4);
    const o=[];for(let i=0;i<=30;i++)o.push([X+9+i,T(X+9+i)+3+sin(i*.62)*.7,'#2b3a86']);S.part(o);for(let i=0;i<5;i++){const s=[0,1,0,-1,0,1][md(f+i,6)]*.7,x=X+11+i*6.6;S.blob([[x+s,T(x)+5.4,2.2,2.2,BRASS]],1);dots(S,BRASS[0],[x+s,T(x)+6.4])}
    // a lantern on the front, snow on the high places, and twinkles
    S.limb([X+31,G-38],[X+31,G-66],1.8,1.8,SILV,1).limb([X+31,G-66],[X+24,G-68],1.6,1.6,SILV,1);S.part(box(X+20,G-66,7,2,SILV),1).part(box(X+21,G-64,5,8,f%3?['#e8a040','#ffc062','#ffe9a8','#ffffff']:['#ffb858','#ffd98a','#fff6cc','#ffffff']),1).part(box(X+20,G-56,7,2,SILV),1).blob([[X+23.5,G-68,1.6,1.4,BRASS]],1);
    S.blob([[X-30,G-75,7,2.6,C.snow],[X-50,G-72,4.4,1.8,C.snow],[X+46,G-61,4.4,1.8,C.snow],[X+46,G-32,4.4,1.8,C.snow]],1);
    twinkle(S,...[[X-40,G-46],[X+28,G-41],[X-12,G-66],[X+54,G-34],[X-46,G-30],[X+8,G-58]][f],2,'#c2ecff');
    const p=[];for(let i=0;i<8;i++){const t=(f/6+rnd(i,2))%1;p.push([X-52+i*15+sin(t*6+i)*2,G-86+md(t+i*.37,1)*74,'#ffffff'])}air(S,p,1);
  }];

  // ---- a DJ booth: two records going round, lights that jump with the beat, a front of neon
  FR.djbooth=6;TOY.djbooth='music';GLOW.djbooth={c:['#ff5ac8','#8a6cff','#4fc8ff'],y:30,r:48};
  const MAG=['#7a1070','#d028b0','#ff62d4','#ffc4f2'],ELEC=['#1a3ac0','#3a7cff','#6cc4ff','#d2f2ff'],VIO=['#3a1a86','#6a3ad0','#9a6cff','#d4c0ff'];
  art.djbooth=[118,88,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,BLK=['#0b0a16','#17152a','#28243e','#4c4668'];
    // loudspeakers on poles at both ends
    for(const s of[-1,1]){const x=X+s*47,k=f%3===0?.8:0;S.limb([x,G-38],[x,G-54],2.4,2.4,STEEL,1);S.part(box(x-8,G-80,17,27,BLK),1);S.blob([[x,G-63,6+k,6+k,STEEL]],1).blob([[x,G-63,4.4+k,4.4+k,INK]]).blob([[x,G-63,1.8,1.8,MAG]]);S.blob([[x,G-74,3.4,3.4,STEEL]],1).blob([[x,G-74,1.8,1.8,INK]]);dots(S,f%2?'#8effb0':'#ff6a8a',[x+6,G-55])}
    // the laptop on its stand, waves on the screen
    S.part(box(X-3,G-52,7,6,STEEL),1);poly(S,[[X-14,G-72],[X+15,G-72],[X+13,G-52],[X-12,G-52]],(x,y)=>y===G-72?STEEL[3]:STEEL[1],1);
    fill(S,X-11,G-70,X+12,G-54,(x,y)=>{const i=x-X+11,h=2+abs(sin(i*.7+f*1.05)+sin(i*.37-f*1.05))*3.2;return abs(y-G+62)<h?(i<12+f?MAG[2]:ELEC[2]):y===G-56?(i<4*f?'#ffffff':'#4a4a80'):'#171640'});
    // the desk top, tilted to us, edged with light
    poly(S,[[X-48,G-49],[X+48,G-49],[X+56,G-33],[X-56,G-33]],(x,y)=>y<G-47?BLK[3]:(x+y)%7===0&&y%3===0?BLK[2]:BLK[1],1);
    // records: grooves that catch the light, a coloured label, an arm
    for(const s of[-1,1]){const x=X+s*31,y=G-41,r=s<0?MAG:ELEC;S.blob([[x,y,16.5,7.4,STEEL]],1);fill(S,x-15,y-7,x+15,y+7,(a,b)=>{const u=(a-x)/15,v=(b-y)/6.5,d=hyp(u,v);if(d>1)return null;const t=Math.atan2(v,u);if(d<.12)return'#ffffff';if(d<.4)return sin(t-s*f*PI/3)>.35?r[3]:r[1];const g=abs(sin(t+.7));return g>.94?(d*14%2<1?'#a8a4d0':'#7a76a8'):d*13%2<1?'#26233c':'#100f1c'});
      S.blob([[x+s*15,y-6,2.2,2,STEEL]],1).limb([x+s*15,y-6],[x+s*11,y+3],1.6,1.6,STEEL,1).limb([x+s*11,y+3],[x+s*8,y+3],2,2,C.gold,1)}
    // the mixer between them: sliders, knobs, a level light
    poly(S,[[X-11,G-47],[X+12,G-47],[X+13,G-34],[X-12,G-34]],(x,y)=>y===G-47?'#6a6490':'#332e50',1);for(let i=0;i<4;i++){const y=G-40+[0,2,-1,3,1,-2][md(f+i*2,6)]*.8;S.part(Array.from({length:7},(_,j)=>[X-9+i*6,G-42+j,'#0b0a16']));S.part([[X-10+i*6,y],[X-9+i*6,y],[X-8+i*6,y]].map(([a,b])=>[a,b,'#ffffff']))}for(let i=0;i<4;i++)S.part([[X-9+i*6,G-45,[MAG[2],'#ffe27a',ELEC[2],'#8effb0'][i]],[X-8+i*6,G-45,[MAG[2],'#ffe27a',ELEC[2],'#8effb0'][i]]]);
    // a drink with a slice of lemon, a mic on a bent neck
    S.limb([X+15,G-47],[X+20,G-60],1.4,1.4,STEEL,1).limb([X+20,G-60],[X+17,G-64],1.4,1.4,STEEL,1).blob([[X+15,G-66,3,3,STEEL]],1);
    // the front: black glass in a neon frame, a wall of level lights
    poly(S,[[X-56,G-33],[X+56,G-33],[X+50,G-2],[X-50,G-2]],(x,y)=>y===G-33?BLK[3]:BLK[(x+y*2)%31<2?2:1],1);
    const N=(a,b,c)=>S.limb(a,b,2,2,[c[1],c[2],c[3],'#ffffff']);const nc=f%6<3?MAG:VIO;N([X-52,G-30],[X+52,G-30],nc);N([X+52,G-30],[X+47,G-5],nc);N([X+47,G-5],[X-47,G-5],nc);N([X-47,G-5],[X-52,G-30],nc);
    for(let i=0;i<15;i++){const h=2+F((sin(i*1.3+f*PI/3)+sin(i*.6-f*PI/3)+2)*1.15);for(let j=0;j<6;j++)S.part([0,1,2].flatMap(a=>[0,1].map(b=>[X-41+i*5.6+a|0,G-10-j*3+b,j<h?(j>4?MAG[2]:j>2?VIO[2]:ELEC[2]):'#1e1b34'])))}
    // the sign: headphones with a star, in the middle
    S.blob([[X,G-18,12,11,BLK]],1);const o=[];for(let i=0;i<=24;i++){const a=PI+i/24*PI;for(const r of[8,7])o.push([X+cos(a)*r,G-18+sin(a)*r,C.gold[r===8?3:2]])}S.part(o,1);for(const s of[-1,1])S.blob([[X+s*8,G-15,2.8,4,C.gold]],1);S.map(['...x...','...x...','xxxxxxx','.xxxxx.','.xx.xx.','.x...x.'],{x:f%2?'#ffffff':MAG[3]},X-3,G-20,1);
    // headphones left on the corner of the desk
    const h=[];for(let i=0;i<=16;i++){const a=PI+i/16*PI;h.push([X-50+cos(a)*5,G-38+sin(a)*6,'#ffffff'],[X-50+cos(a)*4,G-38+sin(a)*5,'#c8cce8'])}S.part(h,1);S.blob([[X-55,G-36,2.2,3,MAG],[X-45,G-36,2.2,3,MAG]],1);
    // notes in the air
    const T=[[-20,0,ELEC[2]],[24,.5,MAG[2]]];for(const[a,k,c]of T){const t=(f/6+k)%1,x=X+a+sin(t*6)*3,y=G-66-t*14;air(S,[[1,-3],[2,-3],[3,-2],[1,-2],[1,-1],[1,0],[0,0],[0,1],[1,1],[-1,1],[-1,0]].map(([i,j])=>[x+i,y+j,t<.85?c:VIO[1]]),1)}
  }];

  // ---- a mushroom house: a round door, warm windows, a smoking chimney, a snail on his way over
  FR.mushroomhouse=6;TOY.mushroomhouse='sparkle';GLOW.mushroomhouse={c:'#ecffa0',y:28,r:44};
  const CAP=['#8a2a70','#c4509c','#f08cc0','#ffcbe6'],CAP2=['#5a3a9c','#8a64cc','#b896f0','#e4d4ff'],STEM=['#b8977a','#e2c8a4','#fbeed2','#ffffff'],MOSS=['#2c5a2e','#4c8a3c','#84bc50','#c8ec84'],GLO='#e8ff8a';
  art.mushroomhouse=[118,110,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,f=K.f,win=f%3===1?['#e88a3c','#ffc062','#ffe09a','#fff6d8']:['#d9742c','#ffb04a','#ffd67a','#fff0b8'];
    // the ground it grows on
    S.blob([[X,G-3,52,5,MOSS],[X-30,G-5,20,5,MOSS],[X+34,G-4,18,5,MOSS]],1,(x,y,t)=>rnd(x,y)>.85?MOSS[Math.min(3,t+1)]:null);
    const cap=(x,y,rx,ry,r,spots)=>{ // a cap with gills under it
      fill(S,x-rx+3,y-3,x+rx-3,y+8,(a,b)=>{const u=(a-x)/(rx-3),v=(b-y+1)/8;return v>Math.sqrt(Math.max(0,1-u*u))*1.05?null:md(a-x-R(u*4),4)===0?'#c49a88':v<.55?'#dcb8a8':'#fbe6d6'},1);
      const T=pxSheet(S.W,S.H),o=[];T.blob([[x,y-ry*.42,rx,ry*.72,r],[x,y-ry*.62,rx*.72,ry*.6,r]],0,(a,b,t)=>{const u=(a-x)/rx,e=y+2-u*u*4-b;return e<3?r[0]:e<6&&t>1?r[1]:t===2&&rnd(a>>1,b>>1,8)>.93?r[3]:t===3&&rnd(a>>1,b>>1,9)>.9?r[2]:null});for(const[a,b,w,h]of spots)T.blob([[x+a,y+b,w,h,WHITE]],1);
      T.g.forEach((q,b)=>q.forEach((c,a)=>c&&b<=y+2-((a-x)/rx)**2*4&&o.push([a,b,c])));S.part(o,1)};
    // the small tower at the back, its chimney
    fill(S,X+18,G-60,X+46,G-6,(x,y)=>{const t=(y-G+60)/54,w=8+t*4,u=(x-X-33)/w;return abs(u)>1?null:STEM[u<-.6?3:u<.2?2:u<.7?1:0]},1);
    S.part(box(X+42,G-86,7,17,ROCK),1).part(box(X+40,G-88,11,4,ROCK),1);
    cap(X+33,G-60,21,24,CAP2,[[-10,-9,3.4,2.8],[1,-16,4,3],[11,-8,3,2.6],[-2,-6,2,1.6]]);
    S.blob([[X+33,G-43,5.4,5.4,C.wood]],1).blob([[X+33,G-43,3.8,3.8,win]]);S.part([-3,-2,-1,0,1,2,3].flatMap(i=>[[X+33+i,G-43,C.wood[1]],[X+33,G-43+i,C.wood[1]]]));
    // the main house
    fill(S,X-36,G-54,X+20,G-4,(x,y)=>{const t=(y-G+54)/50,w=23+t*t*5,u=(x-X+9)/w;if(abs(u)>1)return null;return rnd(x>>1,y>>3,6)>.9?STEM[1]:STEM[u<-.66?3:u<.35?2:u<.75?1:0]},1);
    cap(X-9,G-53,42,44,CAP,[[-24,-10,6.6,5],[-10,-28,6,4],[8,-16,7.4,5.6],[25,-9,5,4.4],[-5,-6,3,2.2],[16,-30,4,2.6],[-33,-3,3,2.4],[-21,-21,2.6,2]]);
    // ivy on the wall, a lantern by the door
    for(let i=0;i<11;i++)S.shard(X+10+sin(i*1.4)*2.4,G-44+i*3.6,4.6,3.4,i%2?150:20,MOSS,1);S.part(box(X-18,G-43,5,2,INK),1).part(box(X-17,G-41,3,5,f%2?['#c4ec5a','#e8ff8a','#fbffd0','#ffffff']:['#a8d848','#d8f872','#f0ffb0','#ffffff']),1);
    // round door with iron hinges, a heart window, a step
    const dx=X-3,dy=G-19;S.blob([[dx,dy,13.4,15.4,ROCK]],1,(x,y)=>y>G-5?null:md(F(Math.atan2(y-dy,x-dx)*4.5),2)?ROCK[2]:ROCK[3]);S.blob([[dx,dy+.5,10.4,12.8,['#1f6a5c','#2f9a80','#5cc8a4','#b0f0d4']]],1,(x,y,t)=>md(x-dx,5)===0?'#1f6a5c':['#1f6a5c','#2f9a80','#5cc8a4','#7adcb8'][t]);
    for(const b of[-6,6])S.part(Array.from({length:7},(_,i)=>[dx-9+i,dy+b,INK[1]]));S.map(['x.x','xxx','.x.'],{x:win[3]},dx-1,dy-6,1);S.blob([[dx+6.5,dy+1,1.6,1.6,BRASS]],1);
    S.blob([[dx,G-3,12,3.4,ROCK]],1);
    // the window with a box of flowers, a mouse at home
    const wx=X-24,wy=G-30;S.blob([[wx,wy,7.4,7.4,C.wood]],1).blob([[wx,wy,5.6,5.6,win]]);
    if(f>1){S.blob([[wx+1,wy+3,3.6,3.2,['#8a7a70','#b8a698','#dccdbc','#fff6e6']],[wx-2,wy,1.8,1.8,['#8a7a70','#b8a698','#dccdbc','#fff6e6']],[wx+4,wy,1.8,1.8,['#8a7a70','#b8a698','#dccdbc','#fff6e6']]],1);dots(S,'#2a1a2c',...(f===4?[[wx-1,wy+3],[wx+2,wy+3]]:[[wx,wy+2],[wx+3,wy+2]]));dots(S,'#ff8aa8',[wx+1,wy+4],[wx+2,wy+4])}
    else S.part([-5,-4,-3,-2,-1,0,1,2,3,4,5].flatMap(i=>[[wx+i,wy,C.wood[1]],[wx,wy+i,C.wood[1]]]));
    S.part(box(wx-7,wy+7,15,4,C.wood),1);for(let i=0;i<4;i++)S.blob([[wx-5+i*3.6,wy+5,2,1.8,[CAP,BRASS,CAP2,CAP][i]]],1);
    // the garden: a crooked fence, bluebells, glowing little mushrooms, a letter box
    for(let i=0;i<4;i++)S.part(box(X-55+i*6,G-14-(i&1),3,12,STEM),1);S.part(box(X-56,G-10,23,2,STEM),1);
    for(const[a,h,r]of[[20,11,CAP2],[27,14,CAP],[35,10,BRASS],[42,13,CAP2]]){S.limb([X+a,G-3],[X+a+1,G-3-h],1.4,1.2,MOSS,1);S.blob([[X+a+1,G-4-h,3,2.6,r]],1);dots(S,'#fff6c0',[X+a+1,G-4-h]);S.shard(X+a,G-3,7,3,-40,MOSS,1)}
    for(const[a,b,r]of[[49,-5,3.6],[54,-3,2.6]])S.limb([X+a,G-1],[X+a,G+b-1],2,2,STEM,1).blob([[X+a,G+b-2,r,r*.7,f%3?['#8ac23c','#c4ec5a','#ecff9a','#ffffff']:['#a4d848','#dcff72','#f8ffc0','#ffffff']]],1);
    // a snail on its way to the doorstep
    const sx=X+8+f*.5;S.blob([[sx+2,G-2,6,2,CAP2]],1);S.blob([[sx,G-6,4.4,4.4,LAVA]],1);dots(S,LAVA[0],[sx,G-6],[sx+1,G-6],[sx+1,G-7],[sx,G-8],[sx-1,G-8],[sx-2,G-7],[sx-2,G-5]);S.limb([sx+7,G-3],[sx+8,G-7],1.8,1.4,CAP2,1);dots(S,'#2a1a2c',[sx+8,G-8]);
    // smoke from the chimney, fireflies
    const o=[];for(let i=0;i<3;i++){const t=(f/6+i/3)%1,x=X+45+sin(t*5+i)*2.4+t*3,y=G-90-t*14,r=1.4+t*2;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a*a+b*b<=r*r)o.push([x+a,y+b,t<.4?'#ffffff':t<.75?'#e4e8f6':'#c2cce6'])}
    for(let i=0;i<5;i++){const p=f/6*2*PI+i*1.3;if((f+i)%3)o.push([X-50+i*24+sin(p)*3,G-26-i*13%30+cos(p)*2,GLO],[X-49+i*24+sin(p)*3,G-26-i*13%30+cos(p)*2,'#fbffd8'])}air(S,o);
  }];

  // ---- a steam engine, polished and proud, with a penguin at the regulator
  FR.steamtrain=6;TOY.steamtrain='engine';GLOW.steamtrain={c:'#fff0b0',y:36,r:24};
  const NAVY=['#121a40','#20306c','#38509c','#7c98dc'],RD=['#7c1a28','#c22e38','#ec5450','#ffa08c'];
  art.steamtrain=[120,110,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,f=K.f,th=f/6*2*PI;
    // gravel, sleepers, a shining rail
    S.blob([[X,G-1,56,3,ROCK]],1,(x,y,t)=>rnd(x,y)>.7?ROCK[3]:rnd(x,y)<.2?ROCK[0]:null);for(let i=0;i<9;i++)S.part(box(X-55+i*13,G-4,7,3,C.wood),1);S.part(box(X-57,G-6,115,2,STEEL),1);
    // cab: roof, window with the driver, gold lines
    S.part(box(X+18,G-62,34,46,NAVY),1);S.part([...Array(28)].flatMap((_,i)=>[[X+21+i,G-34,BRASS[2]],[X+21+i,G-20,BRASS[2]]]).concat([...Array(15)].flatMap((_,j)=>[[X+21,G-34+j,BRASS[2]],[X+48,G-34+j,BRASS[2]]])));
    S.part(box(X+23,G-57,24,19,BRASS),1);fill(S,X+25,G-55,X+44,G-40,(x,y)=>y<G-50?'#8fd0f4':y<G-46?'#b4e2f8':'#d8f2fc');
    const py=G-44+(f%3===0?-1:0);const P=pxSheet(S.W,S.H),po=[];P.blob([[X+34,py+3,7,7,NAVY],[X+34,py-3,6,5.6,NAVY]]).blob([[X+32,py-2,4,3.6,WHITE],[X+32,py+5,4.6,5,WHITE]]);P.g.forEach((r,y)=>y<G-39&&r.forEach((c,x)=>c&&po.push([x,y,c])));S.part(po,1);dots(S,'#17203a',...(f===5?[[X+30,py-2],[X+31,py-2],[X+34,py-2],[X+35,py-2]]:[[X+30,py-3],[X+30,py-2],[X+34,py-3],[X+34,py-2]]));dots(S,'#ffa02e',[X+31,py],[X+32,py],[X+33,py],[X+31,py+1],[X+32,py+1]);S.part(box(X+28,py-9,13,3,RD),1).part(box(X+26,py-6,6,1,INK));
    S.part(box(X+25,G-40,20,3,BRASS),1);
    fill(S,X+13,G-70,X+57,G-60,(x,y)=>{const u=(x-X-35)/22,t=G-68+u*u*4;return abs(u)>1||y<t||y>t+5?null:RD[y<t+1?3:y>t+4?0:x<X+30?2:1]},1);
    // boiler: a long barrel with brass bands
    fill(S,X-40,G-52,X+18,G-24,(x,y)=>{const v=(y-G+38)/14;if(abs(v)>1)return null;const b=[-26,-8,10].some(a=>abs(x-X-a)<1.6);const r=b?BRASS:NAVY;return r[v<-.62?3:v<-.25?2:v<.5?(b?2:1):v<.8?(b?1:1):0]},1);S.part(Array.from({length:54},(_,i)=>[X-38+i,G-47,'#b4c8f4']).filter((_,i)=>i%19>3&&i%19<15));
    S.limb([X-36,G-54],[X+17,G-54],1.4,1.4,BRASS,1);for(const a of[-34,-16,2])S.limb([X+a,G-54],[X+a,G-51],1.2,1.2,BRASS);
    // funnel, brass dome, whistle
    poly(S,[[X-33,G-52],[X-31,G-68],[X-36,G-78],[X-18,G-78],[X-23,G-68],[X-21,G-52]],(x,y)=>NAVY[x<X-30?3:x<X-26?2:x<X-22?1:0],1);S.part(box(X-37,G-80,20,4,BRASS),1).part(box(X-33,G-68,11,2,BRASS));
    const dm=pxSheet(S.W,S.H),dp=[];dm.blob([[X-3,G-55,8.4,9,BRASS]]);dm.g.forEach((r,y)=>y<G-52&&r.forEach((c,x)=>c&&dp.push([x,y,c])));S.part(dp,1).part(box(X-13,G-53,21,3,BRASS),1).blob([[X-3,G-65,2,2,BRASS]],1);S.limb([X+12,G-53],[X+12,G-61],2.4,2.4,BRASS,1).blob([[X+12,G-62,2.4,1.8,BRASS]],1);
    // the round front, seen a little from the side, with its lamp
    S.blob([[X-41,G-38,8.6,15,NAVY]],1,(x,y,t)=>hyp((x-X+41)/8.6,(y-G+38)/15)>.8?BRASS[t]:null);S.blob([[X-42,G-38,3,5,BRASS]],1);for(const[a,b]of[[-42,-49],[-47,-42],[-47,-34],[-42,-27],[-37,-28],[-37,-48]])dots(S,BRASS[3],[X+a,G+b]);
    S.limb([X-41,G-52],[X-41,G-56],2.4,2.4,BRASS,1).blob([[X-42,G-60,5,5,BRASS]],1).blob([[X-43,G-60,3.4,3.6,f%2?['#ffd25e','#fff0b0','#ffffff','#ffffff']:['#ffc04a','#ffe89a','#fffbe0','#ffffff']]]);
    // running board, buffer, cow-catcher
    S.part(box(X-46,G-24,99,4,RD),1);S.part(box(X-52,G-26,7,10,RD),1).blob([[X-54,G-21,2.4,4.4,STEEL]],1);for(let i=0;i<5;i++)S.limb([X-46+i*2.4,G-17],[X-57+i*3.6,G-7],1.8,1.8,BRASS,1);
    // wheels: a small one, three big red ones, rods that go round with them
    const wheel=(x,r)=>{const y=G-6-r;S.blob([[x,y,r+.6,r+.6,STEEL]],1);S.blob([[x,y,r-1.2,r-1.2,RD]]);fill(S,x-r,y-r,x+r,y+r,(a,b)=>{const d=hyp(a-x,b-y);if(d>r-1.8||d<2.4)return null;const q=md(Math.atan2(b-y,a-x)-th,PI/3);return q>.3&&q<PI/3-.3&&d>3?'#3a1420':null});S.blob([[x,y,2.4,2.4,BRASS]],1)};
    wheel(X-33,6.4);for(const a of[-13,9,31])wheel(X+a,9.6);
    const cx=cos(th)*5,cy=sin(th)*5,wy=G-15.6;S.part(box(X-31,G-23,15,8,NAVY),1);S.limb([X-17,wy-1],[X+9+cx,wy+cy],2.4,2.4,STEEL,1).limb([X-13+cx,wy+cy],[X+31+cx,wy+cy],3,3,STEEL,1);for(const a of[-13,9,31])S.blob([[X+a+cx,wy+cy,2,2,BRASS]],1);
    // smoke: round puffs that grow and drift back
    const pf=[];for(let i=0;i<4;i++){const t=(f/6+i)/4;pf.push([X-27+t*t*44+t*8,G-83-Math.sqrt(t)*13,3+t*5.4,2.6+t*4])}
    const T=pxSheet(S.W,S.H);for(const[x,y,a,b]of pf.reverse())T.blob([[x,y,a,b,['#aab6d8','#d2daee','#f0f4fc','#ffffff']]],1);const g=T.done(),q=[];g.forEach((r,y)=>r.forEach((c,x)=>c&&q.push([x,y,c])));air(S,q,1);
    if(f%3===0)air(S,[[X+12,G-65,'#ffffff'],[X+11,G-67,'#ffffff'],[X+13,G-67,'#ffffff'],[X+12,G-69,'#e6eefb'],[X+14,G-70,'#e6eefb']],1);
  }];

  // ---- the golden carriage: a round lantern of gold and glass with crimson seats, a crown on top, jewels everywhere
  FR.goldcarriage=6;TOY.goldcarriage='bell';GLOW.goldcarriage={c:'#ffe08a',y:52,r:54};
  const TURQ=['#0f6a78','#1fa8a8','#5ce0d4','#d4fff6'],GD=['#8a5210','#d0901e','#f8c840','#fff2b0'];
  art.goldcarriage=[120,110,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,f=K.f,cx=X+3,cy=G-55;
    // springs and the long curved frame under the body
    tube(S,[[X-54,G-50],[X-56,G-41],[X-50,G-31],[X-36,G-26],[X-6,G-24],[X+26,G-26],[X+44,G-32],[X+53,G-44],[X+51,G-53],[X+45,G-52],[X+46,G-47]],4,GD);tube(S,[[X-54,G-50],[X-50,G-55],[X-45,G-52],[X-48,G-48]],3,GD);
    // the coachman's seat in front: crimson, buttoned, with a lantern
    poly(S,[[X-51,G-51],[X-36,G-51],[X-33,G-40],[X-49,G-40]],(x,y)=>y<G-49?CRIM[3]:md(x-X+60,5)===0?CRIM[1]:CRIM[2],1);S.part(box(X-51,G-41,20,3,GD),1);
    // far side of the wheels' axle
    S.limb([X-34,G-15],[X+32,G-19],3,3,GD,1);
    // the body: a round lantern of gold ribs with windows between them
    const rx=29,ry=27;S.blob([[cx,cy,rx,ry,GD]],1);
    fill(S,cx-rx,cy-ry,cx+rx,cy+ry,(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;if(d>1)return null;const w=Math.sqrt(Math.max(.02,1-v*v)),q=u/w; // q -1..1 along this row
      const a=Math.asin(Math.max(-1,Math.min(1,q)))/(PI/2)*3.02,k=a-R(a); // ribs every sixth of the way round
      const mid=abs(q)<.42,win=v>-.55&&v<.3;
      if(abs(k)>.5-.09)return GD[u<-.1?3:u<.5?2:1];
      if(win&&(mid?abs(q)<.34:abs(k)<.34)){if(v<-.47||v>.24)return GD[1];return null}
      if(v>.3&&v<.4||v>-.64&&v<-.55)return GD[u<.3?3:2];
      const s=-.45*u-.68*v+.58*Math.sqrt(1-d);
      if(v>.4){const e=md(k*9+4.5,3)<1&&md(y-cy,5)<1;return e?GD[3]:abs(k)<.3&&v<.78?(abs(k)>.22||v<.46||v>.72?GD[1]:CRIM[s>.3?2:1]):GD[s>.4?2:1]}
      return GD[s>.86?3:s>.3?2:1]});
    // through the windows: rich dark, crimson curtains drawn back, a turquoise cushion
    fill(S,cx-rx,cy-15,cx+rx,cy+8,(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,w=Math.sqrt(Math.max(.02,1-v*v)),q=u/w,a=Math.asin(Math.max(-1,Math.min(1,q)))/(PI/2)*3.02,k=a-R(a);if(abs(q)>1||v<-.47||v>.24||(abs(q)<.42?abs(q)>=.34:abs(k)>=.34))return null;
      const e=abs(q)<.42?abs(q)/.34:abs(k)/.34,cur=.42+Math.max(0,-v-.1)*1.3;if(v<-.38)return md(x-cx,4)<2?CRIM[3]:CRIM[2];if(e>1-cur*.55)return abs(v-.02)<.03?GD[3]:md(x-cx+R(v*4),3)===0?CRIM[3]:CRIM[2];if(v>.06)return v<.1?TURQ[3]:TURQ[2];return hyp(q*3,v+.2)<.35?'#ffd68a':hyp(q*3,v+.2)<.7?'#c8762c':'#5a1c34'});
    // a sun on the door, a handle
    const sy=cy+15;for(let i=0;i<8;i++){const a=i*PI/4+(f%2)*PI/8;S.limb([cx,sy],[cx+cos(a)*6.4,sy+sin(a)*5.6],1.4,1,[GD[2],GD[3],GD[3],'#ffffff'])}S.blob([[cx,sy,3.6,3.6,GD]],1);dots(S,'#8a5210',[cx-1,sy-1],[cx+1,sy-1],[cx-1,sy+1],[cx,sy+1],[cx+1,sy+1]);
    // the belt of jewels
    for(let i=-3;i<=3;i++){const a=i/3.4*PI/2,x=cx+sin(a)*rx*.95,r=[CRIM,TURQ][i&1];S.blob([[x,cy+10,abs(i)>2?1.4:2.2,2.2,r]],1);dots(S,'#ffffff',[x-(abs(i)>2?0:1),cy+9])}
    // leaves of gold round the roof, and the crown
    for(const[a,l]of[[-172,15],[-150,15],[-128,12],[-52,12],[-30,15],[-8,15]])S.shard(cx+cos(a*PI/180)*4,cy-ry+3,l,5.4,a+(abs(a)>90?-16:16),GD,1);
    const ky=cy-ry-2;S.part(box(cx-9,ky-3,19,5,GD),1);for(let i=0;i<5;i++)dots(S,i&1?TURQ[2]:CRIM[3],[cx-7+i*3.5,ky-1],[cx-6+i*3.5,ky-1]);
    S.blob([[cx,ky-9,8,5,CRIM]],1);poly(S,[[cx-10,ky-3],[cx-12,ky-13],[cx-6,ky-7],[cx,ky-15],[cx+7,ky-7],[cx+13,ky-13],[cx+11,ky-3]],(x,y)=>{const u=x-cx;return y>ky-6?GD[u<-3?3:u<5?2:1]:u<-8||u>-1&&u<1?GD[3]:u>8?GD[1]:GD[2]},1);
    for(const[a,b,r]of[[-12,-14,WHITE],[0,-17,TURQ],[12.5,-14,WHITE]])S.blob([[cx+a,ky+b,2,2,r]],1);
    // lanterns at the front corners, lit
    for(const x of[X-37,X+42]){S.limb([x,G-50],[x,G-56],1.6,1.6,GD,1).part(box(x-3,G-66,7,9,f%3?['#e88a3c','#ffc062','#ffe9a8','#ffffff']:['#ffb04a','#ffd67a','#fff6d0','#ffffff']),1).part(box(x-4,G-57,9,2,GD),1);poly(S,[[x-4,G-66],[x+5,G-66],[x+1,G-71]],GD[2],1)}
    // wheels: a small one in front, a great one behind, with a jewel in the hub
    const wheel=(x,r,n)=>{const y=G-1-r;fill(S,x-r-1,y-r-1,x+r+1,y+r+1,(a,b)=>{const d=hyp(a-x,b-y),l=-(a-x)*.6-(b-y)*.8;if(d>r+.4||d<r-2.6)return null;return d>r-.8?(l>r*.3?GD[3]:l>-r*.4?GD[2]:GD[1]):(l<-r*.3?GD[2]:l<r*.4?GD[1]:GD[0])},1);
      for(let i=0;i<n;i++){const a=i/n*2*PI+.2;S.limb([x+cos(a)*3,y+sin(a)*3],[x+cos(a)*(r-2),y+sin(a)*(r-2)],2,1.4,GD,1)}S.blob([[x,y,4,4,GD]],1).blob([[x,y,2.2,2.2,TURQ]],1);dots(S,'#ffffff',[x-1,y-1])};
    wheel(X-35,13.4,8);wheel(X+34,18,10);
    // jewels and gold catching the light in turn
    const T=[[cx-19,cy-13],[X+45,G-34],[cx+2,ky-10],[X-44,G-22],[cx+21,cy-8],[X-49,G-54]];twinkle(S,...T[f],2,'#fff0b0');twinkle(S,...T[(f+3)%6],1,'#fff0b0');
  }];
}
