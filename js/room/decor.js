'use strict';
// room pieces (see js/room-more.js): decorations that stand on the floor and things that hang on the wall
{
  const A=HOME_MORE.art;
  // a flat patch of one colour, and a little four-point sparkle
  const fill=(x,y,w,h,c)=>Array.from({length:w*h},(_,i)=>[x+i%w,y+Math.floor(i/w),c]);
  const twinkle=(S,x,y,c,r=2)=>{const o=[[x,y,'#ffffff']];for(let k=1;k<=r;k++)o.push([x-k,y,c],[x+k,y,c],[x,y-k,c],[x,y+k,c]);return S.part(o)};

  // ---- Decoration: stands on the floor
  A.xtree=[52,68,(S,X,G,room,K)=>{
    const{box,C}=K,P=C.pine,LIT=['#ff5a6e','#ffe27a','#7fdcff','#9adf95','#ff9af0'];
    S.part(box(X-2,G-16,5,8,C.bark),1).part(box(X-8,G-10,17,10,C.red),1).part(box(X-8,G-10,17,2,C.gold));
    // three tiers, the bottom one first so each tier above sits on it
    for(const[top,ht,hw,t]of[[G-38,24,22,0],[G-49,19,17,1],[G-59,16,11,2]]){
      const o=[];for(let j=0;j<=ht;j++){const w=Math.round(1.5+(hw-1.5)*j/ht),bot=j===ht;for(let i=-w;i<=w;i++){if(bot&&(i+w)%4===3)continue;const s=i/w-j/ht*.3;o.push([X+i,top+j,(i*2+j*3+t*5+60)%11===0?P[0]:s<-.45?P[3]:s<.15?P[2]:s<.6?P[1]:P[0]])}}
      S.part(o,1);
      // a string of lights hanging across the tier
      for(let i=-hw+3;i<=hw-3;i+=1){const y=top+Math.round(ht*.62+i*.28);if(Math.abs(i)<Math.round(1.5+(hw-1.5)*(y-top)/ht)-1){if((i+hw)%4===0)S.part([[X+i,y,LIT[((i+hw)/4+t)%5]],[X+i,y-1,'#ffffff']]);else S.part([[X+i,y,'#e8c26a']])}}
    }
    // baubles
    for(const[x,y,c]of[[-12,-20,C.red],[9,-16,C.blue],[-3,-13,C.gold],[14,-24,C.plum],[-8,-34,C.gold],[7,-36,C.red],[0,-44,C.blue],[-4,-50,C.red]])S.blob([[X+x,G+y,2.2,2.2,c]],1);
    // presents and the star
    S.part(box(X-23,G-8,11,8,C.blue),1).part(fill(X-18,G-8,2,8,C.gold)).part(fill(X-23,G-5,11,2,C.gold)).part([[X-19,G-10,C.gold[2]],[X-16,G-10,C.gold[2]],[X-18,G-9,C.gold[3]],[X-17,G-9,C.gold[3]]]);
    S.part(box(X+12,G-7,10,7,C.plum),1).part(fill(X+16,G-7,2,7,'#ffffff')).part(fill(X+12,G-5,10,2,'#ffffff'));
    pineStar(S,X,G-60,0,6);twinkle(S,X-10,G-60,'#ffe27a');twinkle(S,X+11,G-56,'#bfefff',1);
  }];

  A.aquarium=[56,64,(S,X,G,room,K)=>{
    const{box,C}=K,W=MON_C.ice,x0=X-22,x1=X+21,y0=G-50,y1=G-22;
    S.part(box(X-24,G-20,48,18,C.wood),1).part(box(X-21,G-17,20,12,C.wood)).part(box(X+1,G-17,20,12,C.wood)).part([[X-4,G-11,C.gold[2]],[X+4,G-11,C.gold[2]]]).part(box(X-24,G-3,5,3,C.wood),1).part(box(X+19,G-3,5,3,C.wood),1);
    S.part(box(X-25,G-54,50,34,MON_C.navy),1);
    // the water, light at the top and deep at the bottom, with ripples of light
    const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const d=(y-y0)/(y1-y0),r=(x*2+y*3+Math.round(Math.sin(x*.5)*2))%13===0&&d<.7;o.push([x,y,y===y0?'#dff7ff':r?W[2]:d<.3?'#7fd6f2':d<.65?'#4fb3e6':'#3a90cf'])}S.part(o);
    // sand, pebbles, a little rock
    for(let x=x0;x<=x1;x++){const h=3+Math.round(Math.sin(x*.4)+1);for(let k=0;k<h;k++)S.part([[x,y1-k,k===h-1?'#fff0c0':(x+k)%5===0?'#c9a060':'#e8c98a']])}
    S.blob([[X+12,y1-4,5,3.5,MORE_C.cold]],1).part([[X-6,y1-1,C.red[2]],[X-14,y1-2,MON_C.white[3]],[X+3,y1-1,C.plum[2]]]);
    // waving weed
    for(const[bx,n,c]of[[X-15,6,MON_C.leaf],[X-11,4,C.pine],[X+16,5,MON_C.leaf]])for(let k=0;k<n;k++){const a=[bx+(k%2?1:-1)*1.5,y1-2-k*4],b=[bx+((k+1)%2?1:-1)*1.5,y1-6-k*4];S.limb(a,b,2.4,1.6,c)}
    // two fish: an orange one swimming right, a yellow-and-blue one swimming left
    const fish=(x,y,f,body,fin)=>{S.blob([[x,y,4.5,3,body]],1);S.part([[x-5*f,y,fin[2]],[x-6*f,y-1,fin[2]],[x-6*f,y+1,fin[2]],[x-7*f,y-2,fin[1]],[x-7*f,y+2,fin[1]],[x-7*f,y-1,fin[2]],[x-7*f,y+1,fin[2]],[x-7*f,y,fin[2]],[x,y-3,fin[2]],[x-1*f,y-3,fin[2]]],1).part([[x+2*f,y-1,'#171a2c'],[x+3*f,y-2,'#ffffff']])};
    fish(X-5,G-41,1,MORE_C.mikan,MORE_C.paper);fish(X+1,G-33,-1,C.gold,C.blue);
    // bubbles going up from the rock
    for(const[x,y,r]of[[X+12,G-31,1],[X+14,G-38,1.5],[X+11,G-45,1]]){if(r>1)S.part([[x,y-1,'#ffffff'],[x-1,y,'#dff7ff'],[x+1,y,'#dff7ff'],[x,y+1,'#dff7ff']]);else S.part([[x,y,'#ffffff']])}
    S.part([[X+13,G-34,'#dff7ff'],[X+15,G-42,'#ffffff']]);
    // the glass shines, and a lid with a lamp
    for(let k=0;k<7;k++)S.part([[x0+2+k,y0+10-k,'#ffffff'],[x0+3+k,y0+10-k,'#dff7ff']]);
    S.part(box(X-26,G-57,52,4,MON_C.coal),1).part(fill(X-8,G-56,16,1,'#ffe27a'));
  }];

  A.piano=[58,68,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,L=['#120c18','#22172c','#3a2a48','#6a5584'];
    // the tall back, the lower front and the feet
    S.part(box(X-26,G-56,52,28,L),1).part(box(X-28,G-58,56,4,L),1).part(fill(X-26,G-55,52,1,L[3]));
    S.part(box(X-25,G-22,50,17,L),1).part(box(X-27,G-6,7,6,L),1).part(box(X+20,G-6,7,6,L),1);
    // gold lines and pedals
    S.part(box(X-21,G-19,42,10,C.gold)).part(box(X-20,G-18,40,8,L)).part(box(X-22,G-52,44,1,C.gold));
    S.part(fill(X-6,G-3,3,2,C.gold[2])).part(fill(X-1,G-3,3,2,C.gold[2])).part(fill(X+4,G-3,3,2,C.gold[2])).part([[X-6,G-3,C.gold[3]],[X-1,G-3,C.gold[3]],[X+4,G-3,C.gold[3]]]);
    // the music on its stand
    S.part(box(X-12,G-49,24,15,['#9aa6c6','#cfd9ea','#fff8e8','#ffffff']),1);
    for(const r of[G-46,G-40])S.part(fill(X-10,r,20,1,'#b9c2dc'));
    for(const[x,y]of[[-8,-47],[-4,-45],[0,-46],[4,-41],[8,-39],[-6,-41]])S.part([[X+x,G+y,'#171a2c'],[X+x+1,G+y,'#171a2c'],[X+x,G+y+1,'#171a2c'],[X+x+1,G+y+1,'#171a2c'],[X+x+1,G+y-1,'#171a2c'],[X+x+1,G+y-2,'#171a2c'],[X+x+1,G+y-3,'#171a2c'],[X+x+2,G+y-3,'#171a2c']]);
    S.part(fill(X-14,G-34,28,2,C.wood[1]));
    // the keys: a ledge, the white keys and the black ones in twos and threes
    S.part(box(X-28,G-30,56,3,L),1);
    const o=[];for(let i=0;i<52;i++){const x=X-26+i,n=Math.floor(i/4),blk=[1,2,4,5,6].includes(n%7)&&i%4<2;for(let j=0;j<6;j++)o.push([x,G-27+j,i%4===3?'#9aa6c6':j<4&&blk?(j===0?'#3a2a48':'#120c18'):j===5?'#cfd9ea':'#ffffff'])}S.part(o,1);
    // a metronome on top, and a gold flower on the front
    S.part([...fill(X+10,G-61,7,3,C.wood[2]),...fill(X+11,G-63,5,2,C.wood[2]),...fill(X+12,G-64,3,1,C.wood[2])],1).limb([X+13,G-59],[X+15,G-64],1,1,C.gold);
    S.part([[X,G-15,C.gold[3]],[X-1,G-14,C.gold[2]],[X+1,G-14,C.gold[2]],[X,G-13,C.gold[2]],[X,G-14,C.red[2]]]);
  }];

  A.arcade=[50,74,(S,X,G,room,K)=>{
    const{box,C}=K,B=['#160f2e','#2c1d5a','#4a32a0','#7c5ce0'],PINK='#ff5ad0',CYAN='#4ff0ff';
    // the cabinet: marquee on top, screen, a sloping control panel and the coin door
    S.part(box(X-18,G-58,36,58,B),1).part(box(X-20,G-71,40,12,B),1);
    for(const x of[X-18,X+17])S.part(fill(x,G-58,1,58,x<X?PINK:CYAN));S.part(fill(X-16,G-58,1,58,'#ffe27a')).part(fill(X+15,G-58,1,58,'#ffe27a'));
    // the lit marquee with GAME in it
    const m=[];for(let j=0;j<8;j++)for(let i=0;i<34;i++){const r=(i-17)/17;m.push([X-17+i,G-69+j,j===0||j===7?'#ffffff':Math.abs(r)>.8?PINK:Math.abs(r)>.6?'#ff9af0':'#ffe27a'])}S.part(m,1);
    S.map(['.XXX..XX..X...X.XXXX','X....X..X.XX.XX.X...','X.XX.XXXX.X.X.X.XXX.','X..X.X..X.X...X.X...','.XX..X..X.X...X.XXXX'],{X:'#b11d6a'},X-10,G-68);
    S.part(box(X-20,G-72,40,2,C.gold),1);
    // screen
    S.part(box(X-16,G-56,32,24,MON_C.coal),1);
    const sc=[];for(let j=0;j<20;j++)for(let i=0;i<28;i++)sc.push([X-14+i,G-54+j,j%2?'#101a48':'#14205a']);S.part(sc);
    const inv=['..X...X..','...XXX...','..XXXXX..','.XX.X.XX.','XXXXXXXXX','X.X...X.X'];
    S.map(inv,{X:'#7dff8a'},X-12,G-51).map(inv,{X:PINK},X-1,G-52).map(inv,{X:CYAN},X+6,G-48);
    S.map(['...X...','..XXX..','.XXXXX.','XX.X.XX'],{X:'#ffe27a'},X-3,G-39).part([[X,G-44,'#ffffff'],[X,G-45,'#ffffff'],[X-8,G-42,'#ff5a6e'],[X+9,G-46,'#ffffff']]);
    S.part(fill(X-13,G-54,6,1,'#ffffff')).part(fill(X+8,G-54,5,1,'#ffe27a'));
    S.part([[X-14,G-34,'#8fb0e6'],[X-13,G-35,'#8fb0e6']]);
    // control panel: a red ball joystick and three bright buttons
    S.part(box(X-21,G-31,42,7,['#0d0820','#2c1d5a','#5a40b8','#9d86f0']),1).part(fill(X-21,G-31,42,1,C.gold[2]));
    S.limb([X-10,G-29],[X-10,G-33],2,2,MON_C.coal).blob([[X-10,G-35,2.6,2.6,C.red]],1);
    for(const[x,c]of[[X+2,C.red],[X+8,C.gold],[X+14,MON_C.ice]])S.blob([[x,G-28,2.3,1.7,c]],1);
    // coin door
    S.part(box(X-8,G-20,16,12,C.stone),1).part(fill(X-5,G-17,2,4,'#ffa636')).part(fill(X+3,G-17,2,4,'#ffa636')).part([[X-5,G-17,'#ffe27a'],[X+3,G-17,'#ffe27a']]);
    S.part(box(X-18,G-4,36,4,MON_C.coal),1);
    // it sparkles
    twinkle(S,X-21,G-50,'#ffe27a');twinkle(S,X+22,G-42,CYAN);twinkle(S,X+21,G-66,'#ff9af0',1);
  }];

  // ---- On the wall: hangs from (X,G), about as high as the picture
  A.scroll=[40,52,(S,X,G,room,K)=>{
    const{box,C}=K,BRO=['#2a4a3a','#3a6a50','#4f8a66','#7fb88a'],INK='#191420';
    S.part(fill(X,G-49,1,1,C.gold[2])).limb([X,G-49],[X-9,G-44],1,1,C.bark).limb([X,G-49],[X+9,G-44],1,1,C.bark);
    S.part(box(X-14,G-44,28,41,BRO),1);
    S.part(box(X-11,G-40,22,32,['#d8c8a0','#efe2c0','#fbf3dc','#fffaf0']),1);
    // 夢, big and bold
    S.map(['....XX....XX....','XXXXXXXXXXXXXXXX','....XX....XX....','................','.XXXXXXXXXXXXXX.','.X...X....X...X.','.XXXXXXXXXXXXXX.','................','XXXXXXXXXXXXXXXX','XX............XX','XX...XX.......XX','....XXXXXXXXX...','...XX.....XX....','..XX.XX..XX.....','.XX...XXXX......','.......XXX......','.....XXX........','..XXXX..........'],{X:INK},X-8,G-38);
    S.part(fill(X+5,G-15,4,4,'#c9302c')).part([[X+6,G-14,'#ff9a78'],[X+7,G-13,'#ff9a78']]);
    // rods at top and bottom
    S.part(box(X-16,G-46,32,3,C.wood),1).part(box(X-16,G-5,32,4,C.wood),1).blob([[X-17,G-3,2.2,2.2,MON_C.coal],[X+16,G-3,2.2,2.2,MON_C.coal]],1);
  }];

  A.poster=[46,50,(S,X,G,room,K)=>{
    const{box,C,WHITE}=K,N=MON_C.navy;
    S.part(box(X-19,G-46,38,44,['#7aa0d8','#b8d4f4','#e6f2ff','#ffffff']),1);
    // stars and a starry band across the top
    S.part(fill(X-17,G-44,34,8,'#3b5596'));for(const[x,y]of[[-14,-40],[14,-40]])twinkle(S,X+x,G+y,'#ffe27a',1);
    S.map(['XXXX.XXX..XXX..X','X....X..X.X..X.X','X.XX.XXX..XXX..X','X..X.X.X..X.X...','XXXX.X..X.X..X.X'],{X:'#ffffff'},X-8,G-43);
    // the grumpy snowball: body, angry brows, carrot nose, stick arms on its hips, holly on top
    S.limb([X-12,G-18],[X-17,G-23],2,1.5,MON_C.twig).limb([X+12,G-18],[X+17,G-23],2,1.5,MON_C.twig);
    S.blob([[X,G-18,12,11,MON_C.snow]],1);
    S.part([[X-6,G-23,N[0]],[X-5,G-22,N[0]],[X-4,G-21,N[0]],[X-3,G-21,N[0]],[X+6,G-23,N[0]],[X+5,G-22,N[0]],[X+4,G-21,N[0]],[X+3,G-21,N[0]]]);
    S.part([[X-5,G-20,N[0]],[X-4,G-20,N[0]],[X-5,G-19,N[0]],[X-4,G-19,N[0]],[X+4,G-20,N[0]],[X+5,G-20,N[0]],[X+4,G-19,N[0]],[X+5,G-19,N[0]],[X-4,G-20,'#ffffff'],[X+4,G-20,'#ffffff']]);
    S.part([[X-1,G-17,MON_C.carrot[2]],[X,G-17,MON_C.carrot[2]],[X+1,G-17,MON_C.carrot[1]],[X+2,G-17,MON_C.carrot[1]],[X+3,G-16,MON_C.carrot[0]],[X-1,G-16,MON_C.carrot[1]],[X,G-16,MON_C.carrot[1]]],1);
    S.part([[X-3,G-13,N[0]],[X-2,G-14,N[0]],[X-1,G-14,N[0]],[X,G-14,N[0]],[X+1,G-14,N[0]],[X+2,G-14,N[0]],[X+3,G-13,N[0]]]);
    S.blob([[X-5,G-29,3,1.8,MON_C.leaf],[X+1,G-30,3,1.8,MON_C.leaf]],1).blob([[X-2,G-29,1.6,1.6,MON_C.red]],1);
    // tape on the corners
    for(const[x,y]of[[-20,-48],[16,-48],[-20,-5],[16,-5]])S.part(fill(X+x,G+y,5,3,'#fff0b0')).part(fill(X+x,G+y,5,1,'#ffffff'));
  }];

  A.mirror=[42,50,(S,X,G,room,K)=>{
    const{C}=K,cy=G-22;
    S.blob([[X,cy,15,19,C.gold]],1);
    for(let k=0;k<12;k++){const a=k/12*Math.PI*2;S.part([[X+Math.round(Math.cos(a)*14),cy+Math.round(Math.sin(a)*18),'#fff0b0']])}
    S.blob([[X,cy,11.5,15.5,['#7d9bd0','#b3cbef','#d6e6f8','#eef6ff']]],1);
    // the room, softly, in the glass
    const o=[];for(let y=cy-15;y<=cy+15;y++)for(let x=X-11;x<=X+11;x++){const u=(x-X)/11.5,v=(y-cy)/15.5;if(u*u+v*v>.95)continue;o.push([x,y,y>cy+6?'#b49fb4':v<-.4&&u<0?'#e6f2ff':'#c8dcf4'])}S.part(o);
    // shine
    for(let k=0;k<9;k++)S.part([[X-6+k,cy-4-k,'#ffffff'],[X-5+k,cy-4-k,'#ffffff']]);
    for(let k=0;k<4;k++)S.part([[X-3+k,cy+3-k,'#ffffff']]);
    // a jewel on top and a little bow below
    S.blob([[X,G-41,3.5,3,C.gold]],1).blob([[X,G-41,1.8,1.6,C.red]]).part([[X-1,G-42,'#ffffff']]);
    S.blob([[X,G-3,2.5,2,C.gold]],1);
    twinkle(S,X+9,cy-12,'#fff0b0',2);
  }];

  A.worldmap=[60,46,(S,X,G,room,K)=>{
    const{box,C}=K,SEA=['#2d6aa8','#3f84c4','#5d9fd8','#8cc4ee'],LAND='#6bb56a',DRY='#d9b56a';
    S.part(box(X-27,G-42,54,38,C.wood),1);
    const o=[];for(let y=G-39;y<G-7;y++)for(let x=X-24;x<X+24;x++)o.push([x,y,(x-X+24)%12===0||(y-G+39)%8===0?SEA[3]:(x+y)%7===0?SEA[1]:SEA[2]]);S.part(o);
    // the continents, as a few round shapes each
    const land=(list,c)=>{const p=[];for(const[cx,cy,rx,ry]of list)for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if((x/rx)**2+(y/ry)**2<=1)p.push([X+cx+x,G+cy+y,c]);S.part(p,1)};
    land([[-17,-32,5,3],[-15,-28,4,3],[-12,-25,2,2]],LAND); // North America
    land([[-9,-18,2,3],[-10,-15,2,3],[-11,-12,1,2]],LAND); // South America
    land([[-2,-32,2,2],[0,-30,2,1]],LAND); // Europe
    land([[1,-22,3,4],[0,-18,2,3],[1,-15,1,1]],DRY); // Africa
    land([[9,-32,6,3],[10,-28,5,3],[13,-25,2,2]],LAND); // Asia
    land([[15,-13,3,2]],DRY); // Australia
    S.part([[-22,-36],[-21,-36],[-20,-37]].map(([x,y])=>[X+x,G+y,'#ffffff']));
    // Japan, and a red pin in it
    S.part([[X+18,G-30,LAND],[X+18,G-29,LAND],[X+17,G-28,LAND],[X+17,G-27,LAND],[X+16,G-26,LAND]],1);
    S.limb([X+17,G-28],[X+19,G-34],1,1,MON_C.coal).blob([[X+19,G-36,2.4,2.4,MON_C.red]],1).part([[X+18,G-37,'#ffffff']]);
    // compass in the corner
    S.part([[X-20,G-12,'#ffffff'],[X-20,G-14,'#ffffff'],[X-20,G-10,'#ffd25e'],[X-22,G-12,'#ffd25e'],[X-18,G-12,'#ffd25e'],[X-20,G-15,'#ff5a6e']]);
  }];
}
