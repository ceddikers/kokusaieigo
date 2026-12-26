'use strict';
// The student's character, facing right. Head, hair, tunic, cape and boots are hand-typed pixel layers;
// arms, legs and the sword are plotted from the pose, so one set of art does every move.
// Digits 1-4 are a layer's own colours, dark to light.
const HERO_W=72,HERO_H=58,HERO_X=18,HERO_Y=16; // the maps below are placed from (HERO_X,HERO_Y)
const HERO_COLOURS={
  skin:[['#b9704f','#e0a077','#f6c9a0','#ffe0c0'],['#8f5236','#c07f55','#dfa677','#f0c297'],['#6b3a26','#94593a','#b87a52','#d09a70'],['#462619','#673c28','#87543a','#a3704f'],['#c0766c','#e6a796','#fad2c4','#fff0e8'],['#2a160e','#40251a','#5a3725','#764c35']],
  hair:{brown:['#4a2a22','#7a4530','#a8663d','#d1935a'],black:['#15151c','#262730','#3b3d49','#666a7b'],gold:['#8a5a1c','#c48a2a','#eebb4a','#ffe48f'],red:['#6e1f22','#a8352e','#d95b3d','#f79364'],
    silver:['#5c6480','#949db8','#c9d1e2','#f2f6fc'],pink:['#8a3560','#c75a8c','#f08fb5','#ffc6da'],blue:['#1f3f7a','#2f66b5','#4f96e0','#95cdf8'],green:['#1f5145','#2f7f5f','#56b07c','#a0dfa5'],
    orange:['#7a3414','#b8591f','#e8862f','#ffbc6e'],purple:['#3d2160','#663a96','#9764cc','#caa3f0'],teal:['#11464d','#1d7778','#35a9a4','#80e0d4'],ash:['#4f4844','#7d7369','#a8998a','#d3c7b8']},
  eyes:{brown:'#8a5230',blue:'#3f86d8',green:'#3c9a5c',violet:'#8a5cc8',amber:'#c4841c',grey:'#6d7889',pink:'#d6558e'},
  purple:['#3c2a66','#5b4096','#8060c2','#b194e6'],navy:['#1c2442','#2b3763','#405188','#6f83ba'],grey:['#4c5266','#6f778e','#979fb5','#c3cad9'],
  blue:['#22406e','#2f64a6','#4b8fd6','#8cc4f2'],white:['#8c93ab','#bcc5d8','#e6ecf5','#ffffff'],
  brown:['#432a26','#6d4433','#96633f','#bf8a55'],steel:['#5a6784','#8fa0bd','#c6d3e6','#ffffff'],
  gold:['#80511c','#c08428','#f0bd48','#ffe99a'],red:['#7c2430','#b93a3f','#e4604f','#ff9a78'],ink:['#2b2233','#2b2233','#ffffff','#e98f86'],
};
const HERO_MAPS={
  cape:['.......22..','.....2232..','....22332..','...223332..','..2233322..','..2333322..','.22333221..','.23332221..','.2332221...','22322211...','.2212211...','..1..11....'],
  tunic:['..2333332.','.233444332','.233444332','.123344332','.123343322','..1233322.','..........','.123343321','1233433221','1223322121'],
  robe:['..2333332.','.233444332','.233444332','.123344332','.123343322','..1233322.','..........','.123343322','1233433322','1233433322','12334333221','12334333221','12233332221'],
  blazer:['..2333332.','.233443332','.233443332','.123343332','.123343322','.123333322','.123333222','.123343322','.123343322','.122332221'],
  belt:['122342221'],
  scarf:['.22333332.','2233443332','.122222221'],
  head:['....333333....','..3333333333..','.333333333333.','.333333333333.','.3333333333333','.3333333333333','.2233333333333','.2323333333333','.2233333333333','..223333333333','...2233333333.','.....2233332..'],
  nearBoot:['.12332..','.12332..','.12332..','.122334.','.1111111'],
  farBoot:['1221..','1221..','.1221.','.12221','.11111'],
};
// Hairstyles: front is drawn over the head, back hangs behind the body. Numbers are offsets from the hair's corner.
const HERO_HAIR={
  short:{front:['......33..33.....','....33443344333..','...3344444444433.','..33444444334443.','.2334433344433433','.2333333333333332','.23332332233223.2','22332223..22..2..','.2332.22.........','.2332............','..2322...........','..1221...........','...11............']},
  spiky:{y:-3,front:['.......3....3....','..3...33...33....','..33..343.343..3.','...33344334433.33','.3.334444444443..','..33444444444433.','33344443444434333','.3334433344334433','..333333333333332','22333323332233232','.2332223..22..2.2','..2322...........','..2332...........','..1221...........','...11............']},
  bob:{y:-1,front:['.....33333333....','...334444443333..','..33444444444333.','.2334444443334433','.2334443333334433','.2333433333333333','23333333333333332','23333333333332332','2333332232223222.','233332...........','233332...........','233332...........','233332...........','223332...........','.22322...........','..111............']},
  long:{y:-1,front:['.....33333333....','...334444443333..','..33444444444333.','.2334444444334433','.2334443343333433','.2333433333333333','.2333333323333332','23333333222333322','2333332....223332','233332........22.','23332............','23332............','23332............','23332............','.2332............','.2332............','..22.............'],
    back:{x:-1,y:10,map:['.23333..','.233333.','2333333.','2333333.','2333332.','2333332.','2343332.','2333332.','.233322.','.233322.','..23322.','..2322..','...22...']}},
  ponytail:{y:-1,front:['.....33333333....','...333444443333..','..33344444444333.','.2333444443334433','.2333344333333433','.2233333333333333','..223333323333332','..22333222.232.22','..2232...........','...22............','...12............'],
    back:{x:-6,y:2,map:['...222...','..23332..','.2334332.','.2343332.','2334332..','233332...','233332...','23332....','.2332....','.2332....','..232....','...22....']},tie:[0,4]},
  curly:{x:-1,y:-2,front:['.....222..222.....','...2233322333222..','..233443334433332.','.2334433443344332.','223333443333443322','233443333443333432','234433344333443332','233334433333333322','.2333333223322332.','223332232..2..22..','2344332...........','233332............','.23332............','.22322............','..222.............']},
  twintails:{y:-1,front:['.....33333333....','...334444443333..','..33444444444333.','.2334444443334433','.2334443333334433','.2233433333333333','..233333333333332','..23333322332232.','..2232..2..2..2..','...22............','...12............'],
    back:{x:-10,y:-2,map:['..........233..','.......2233562.','.....22344362..','....2344332....','...234432.56...','..23432.236....','..2342.234332..','.2342..23432...','.2342.234432...','.2332.234332...','23432.23432....','23332.23432....','2332..23332....','2332..23432....','.232..23332....','.22...2332.....','.2....2332.....','......2322.....','.......22......','.......2.......']}}, // two tails tied high, the far one peeking out behind
  bun:{y:-6,front:['....22332........','...2344332.......','..234443332......','..233433322......','...1222221.......','.....33333333....','...333444443333..','..33344444444333.','.2333444443334433','.2333344333333433','.2233333333333333','..223333323333332','..22333222.232.22','..2232...........','...22............','...12............']}, // pulled back into a bun on top
  braid:{y:-1,front:['.....33333333....','...333444443333..','..33344444444333.','.2333444443334433','.2333344333333433','.2233333333333333','..233333323333332','..23333222.232.22','..2333...........','..2332...........','...2332..........','...2332..........'],
    back:{x:3,y:11,map:['.2332...','.23332..','.234432.','..23332.','.234432.','..23332.','..234432','...23332','..234432','...23332','...2342.','...565..','...2342.','..23432.','..2.2.2.']}}, // one braid falls over the near shoulder; 5 and 6 in a back map are the hair tie
  hime:{y:-1,front:['.....33333333....','...334444443333..','..33444444444333.','.2334444444334433','.2334443343333433','.2333433333333333','.2333333333333333','23333343333333333','2333332222222222.','2333.2332........','2333.2342........','233..2342........','233..2332........','233..2332........','233..1221........','233..............','.23..............','.12..............'],
    back:{x:-1,y:10,map:['.2333..','23333..','233332.','234332.','234332.','234332.','233332.','233332.','233332.','233332.','122221.']}}, // blunt fringe, cheek-length side lock, straight long back
  buzz:{y:1,front:['.......23332.....','.....233343332...','....23343334332..','...2333433343332.','...233333433332..','...2334333322....','...23333322......','...2332.2........','...232...........','....2............']}, // close to the head
  wavy:{y:-1,front:['.....33333333....','...334444443333..','..33444444444333.','.2334444443334433','.2334443333344433','.2333433334333333','23333333333333332','2333334333332332.','233332332.2..2...','.23332...........','233342...........','2334332..........','.233432..........','.2334332.........','2334332..........','23432............','.232.............'],
    back:{x:-2,y:9,map:['..2333..','.23343..','233432..','.23343..','..23432.','.23432..','23432...','.232....']}}, // shoulder length, in waves
};
// Outfits: which layers are worn, and their colours.
const HERO_OUTFITS={
  adventurer:{cape:'red',top:'tunic',topC:'blue',belt:'gold',scarf:'red',legs:'white',boots:'brown',tint:['topC']},
  wizard:{top:'robe',topC:'purple',belt:'gold',scarf:'gold',legs:'purple',boots:'brown',tint:['topC','legs']},
  uniform:{top:'blazer',topC:'navy',collar:1,legs:'grey',boots:'brown',tint:['topC']},
};
const HERO_FACES={
  calm:{eyes:['.2..2','.1..1','.2..2','4...4'],mouth:['11']},
  shout:{eyes:['.2..2','.1..1','.2..2','4...4'],mouth:['11','11']},
  blink:{eyes:['.....','.....','22.22','4...4'],mouth:['11']},
  hurt:{eyes:['2...2','.2.2.','2...2','.....'],mouth:['.1']},
  happy:{eyes:['.2..2','.1..1','.2..2','4...4'],mouth:['1.1','.1.']},
};
// Eye shapes, chosen in the creator. open is used for calm, shout and happy faces; blink for the blink (hurt stays the same for all).
// 1 is the eye colour, 2 dark ink, 3 white, 4 blush; the map starts at the face's corner, x and y move it.
const HERO_EYE_SHAPES={
  round:{open:HERO_FACES.calm.eyes,blink:HERO_FACES.blink.eyes},
  big:{open:['.22.22','.31.31','.11.11','4....4'],blink:['......','......','22.22.','4....4']}, // a shine in each eye
  bold:{open:['..2..2','.21.21','.21.21','4....4'],blink:['......','......','.22.22','4....4']},
  sharp:{open:['.22.22','..1..1','4....4'],blink:['......','.22.22','4....4']},
  dot:{open:['.....','.2..2','.2..2','4...4'],blink:HERO_FACES.blink.eyes},
  smiley:{x:-1,open:['.......','.2...2.','2.2.2.2','.4...4.'],blink:['.......','.......','22..22.','.4...4.']}, // ^ ^
};
const eyesFor=(face,shape)=>{const E=HERO_EYE_SHAPES[shape];return!E||face==='hurt'?[HERO_FACES[face].eyes,0]:[face==='blink'?E.blink:E.open,E.x||0]};
// Earned gear (js/unlocks.js says how). Hats sit on the hair's corner; clip hides the hair above that row.
const HERO_HATS={
  beanie:{x:1,y:-7,clip:3,map:['......www.......','.....wwwww......','.....WwwwW......','....33344433....','..333334444333..','.22333334444332.','.22233333333322.','2222333333333222','wwwWwwwWwwwWwwwW','WwwwWwwwWwwwWwww'],c:{2:'#22406e',3:'#2f64a6',4:'#4b8fd6',w:'#ffffff',W:'#bcc5d8'}},
  holly:{x:-5,y:-6,clip:3,map:['..........33333.......','.......333344433......','.....33333344443332...','....3333222334443332..','...33322..223333333322','..3332.....22333333322','.ww32......22233333322','wwww.....wwwwwwwwwwwww','wWww.....WwwwwwwwwwwwW','.WW.......WWWWWWWWWWW.'],c:{2:'#7c2430',3:'#b93a3f',4:'#e4604f',w:'#ffffff',W:'#bcc5d8'}},
  earmuffs:{x:0,y:-1,map:['.....22222222....','...2233333333222.','..22.........222.','.22...........22.','.2.............2.','.2.............2.','.2...............','pPPp.............','PPPPp............','PPPPPp...........','pPPPPp...........','.pPPp............','..pp.............'],c:{2:'#2b3763',3:'#6f83ba',p:'#c75a8c',P:'#ffc6da'}},
  foxears:{x:0,y:-6,map:['...n........n....','..nnn......nnn...','..n2n......n2n...','.nn22n....n22nn..','.n2p2n....n2p2n..','.n2pp2n..n2pp2n..','n22pp2n..n2pp22n.','n2222nn..nn2222n.','.nn..........nn..'],c:{n:'#24305f',2:'#5f8fd6',p:'#ffc6da'}},
  crown:{x:2,y:-5,clip:2,map:['.4.....4.....4.','.3.....3.....3.','33....333....33','343..33433..343','334333343333433','333332r3r233333','322222222222223','.1111111111111.'],c:{1:'#80511c',2:'#c08428',3:'#f0bd48',4:'#ffe99a',r:'#e4604f'}},
};
const HERO_WEAPONS=['sword','candy','ice','star'];
// shop weapons (js/wear/weapons.js) add themselves here: key -> {draw({part,hand,ux,uy,C,P}), sweep:[3 colours] or (depth 0-1, along 0-1, x, y)=>colour}
const HERO_ARMS={};
// wings and capes earned later; an outfit's own cape shows when nothing is chosen
const HERO_BACKS={wings:{map:['c...............','cwc.............','cwwcc...........','.cwwwc...c......','.cwwwwc.cwc.....','..cwwwwccwwc....','..cbwwwwwwwwc...','...cbwwwwwwwwc..','.cccbbwwwwwwwwc.','.cwwwwwwwwwwwwwc','..cbbwwwwwwwwwwc','...ccbbwwwwwwwc.','....cwwwwwwwwc..','.....cbbwwwcc...','......cccccc....'],c:{w:'#ffffff',b:'#a6e8ff',c:'#57c1f0'}},night:{cape:'purple'},frost:{cape:'blue'}};
// outfits that have to be earned
const HERO_EARNED={parka:{top:'blazer',topC:'white',scarf:'blue',belt:'brown',legs:'navy',boots:'brown'},starrobe:{cape:'gold',top:'robe',topC:'navy',belt:'gold',scarf:'gold',legs:'navy',boots:'grey'}};
// The resting pose. All positions are art pixels from the body's normal place; angles are degrees, 0 = right, -90 = up.
const HERO_REST={body:[0,0],head:[0,0],cape:0,near:[0,0],far:[0,0],hand:[20,25],farHand:[21,25],blade:-45,behind:false,face:'calm',slash:null};

function heroPixels(look={},pose={}){
  const P={...HERO_REST,...pose},posed=h=>h&&h.pose?{...h,...h.pose(P)}:h, // a moving hat or face has its own picture for each pose
    C=HERO_COLOURS,skin=C.skin[look.skin||0],ramp=WARDROBE.R,hair=(WARDROBE.hats[look.hat]||{}).hair||C.hair[look.hair||'brown'],style=HERO_HAIR[look.style||'short'],W={...(HERO_OUTFITS[look.outfit||'adventurer']||HERO_EARNED[look.outfit]||WARDROBE.outfits[look.outfit])},hat=posed(HERO_HATS[look.hat]||WARDROBE.hats[look.hat]),back=HERO_BACKS[look.back],worn=WARDROBE.backs[look.back],faceItem=posed(WARDROBE.faces[look.face]),arm=P.item||look.weapon||'sword';
  const tint=W.tint&&WARDROBE.tints[look.tint];if(Array.isArray(tint))for(const k of W.tint)W[k]=tint; // the student's clothes colour repaints a free outfit's main layers
  if(back&&back.cape)W.cape=back.cape;if(back&&back.map||worn)W.cape=null;if(hat)W.hood=null;const hood=W.hood;
  const dark=c=>'#'+[1,3,5].map((i,k)=>Math.round(parseInt(c.slice(i,i+2),16)*[.36,.3,.42][k]+[14,8,20][k]).toString(16).padStart(2,'0')).join('');
  const g=Array.from({length:HERO_H},()=>Array(HERO_W).fill(null));
  // evolved pieces (js/wear/evolve.js): own_ remembers whose each pixel is. by: 1 outfit, 2 hat, 3 back, 4 weapon, 0 the student
  // a mythic piece has its own way (js/wear/myth-awake.js): dye gives its awakened colours. tell: the big picture draws the trim itself and asks whose pixel is whose
  const evo=look.evo?EVOLVE.levels(look.evo):null,own_=evo||P.tell?new Uint8Array(HERO_W*HERO_H):null,myth=evo&&typeof MythAwake!=='undefined'?MythAwake.levels(look):null,NAMES=['','outfit','hat','back','weapon','face'],dye=myth?NAMES.map(p=>myth[p]&&myth[p][0]>1?MythAwake.turn(look[p]):null):null;if(dye)dye[9]=dye[1];let by_=0;
  // puts one part down; sep first darkens the edge of whatever it covers, so parts read apart
  function part(px,sep){
    const own=new Map();for(const[x,y,c]of px){const X=x+HERO_X,Y=y+HERO_Y;if(X>0&&Y>0&&X<HERO_W-1&&Y<HERO_H-1)own.set(Y*HERO_W+X,c)}
    if(sep){const edge=new Set();for(const k of own.keys())for(const d of[-1,1,HERO_W,-HERO_W])if(!own.has(k+d))edge.add(k+d);
      for(const k of edge){const y=Math.floor(k/HERO_W),x=k%HERO_W;if(g[y][x])g[y][x]=dark(g[y][x])}}
    const to=dye&&dye[by_];for(const[k,c]of own){g[Math.floor(k/HERO_W)][k%HERO_W]=to?to(c):c;if(own_)own_[k]=by_}
  }
  const map=(m,r,x,y,shear=()=>0)=>m.flatMap((row,j)=>[...row].flatMap((c,i)=>c==='.'?[]:[[x+i+shear(j),y+j,r[c-1]]]));
  // a limb from a to b, w pixels thick, lit from the upper left
  function limb(a,b,w,r){
    const out=[],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy||1;
    for(let y=Math.floor(Math.min(a[1],b[1])-w);y<=Math.max(a[1],b[1])+w;y++)for(let x=Math.floor(Math.min(a[0],b[0])-w);x<=Math.max(a[0],b[0])+w;x++){
      const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l2)),ex=x-a[0]-dx*t,ey=y-a[1]-dy*t;
      if(ex*ex+ey*ey<=w*w/4)out.push([x,y,r[ex+ey<-.6?3:ex+ey>.7?1:2]]);
    }
    return out;
  }
  const[bx,by]=P.body,hx=bx+P.head[0],hy=by+P.head[1],K={part,limb,P,hair,bx,by,hx,hy};
  const shoulder=[14+bx,22+by],hand=[P.hand[0]+bx,P.hand[1]+by];
  const elbow=[(shoulder[0]+hand[0])/2-1,(shoulder[1]+hand[1])/2+1.5]; // elbows bend back and down
  const a=P.blade*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a);
  // cut: a mythic weapon is drawn live, by js/wear/legends.js. It gets the picture as it is at this moment, and later the finished one
  function sword(){if(P.cut){P.cut.under=g.map(r=>r.slice());P.cut.all=g;return}by_=4;arms();by_=0}
  function arms(){
    if(P.bare&&!(P.carry&&typeof LEGENDS!=='undefined'&&LEGENDS[arm]&&LEGENDS[arm].wide))return; // nobody carries a weapon in the village square, but a mythic one is there to be seen (carry)
    if(arm==='mug'){part(P.mug||[['cCcccc...'],['wwwwwww..'],['wwwwwWooo'],['wRwRwW..o'],['wRRRwW..o'],['wwRwwWoo.'],['wwwwWW...'],['.oWWW....']].flatMap(([m],j)=>[...m].flatMap((c,i)=>c==='.'?[]:[[Math.round(hand[0])+i-1,Math.round(hand[1])+j-5,{c:'#6d4433',C:'#bf8a55',o:'#bcc5d8',R:C.red[2],w:'#ffffff',W:'#bcc5d8'}[c]]])),1);return}
    if(HERO_ARMS[arm]){HERO_ARMS[arm].draw({part,hand,ux,uy,C,P});return}
    if(arm!=='sword'){
      const b=[],h=[];
      for(let y=-25;y<=25;y++)for(let x=-25;x<=25;x++){
        let t=x*ux+y*uy,d=-x*uy+y*ux;const X=Math.round(hand[0])+x,Y=Math.round(hand[1])+y;
        if(arm==='candy'){d=-d;const hook=Math.hypot(t-15,d+4),on=t>=-3&&t<=15&&Math.abs(d)<=1.5||t>15&&hook>=2.4&&hook<=5.5||t>11&&t<=15&&d<-6.4&&d>-9.5;
          if(on){const k=t>15?15+Math.atan2(t-15,d+4)*4.5:t<=15&&d<-6?32-t:t;b.push([X,Y,(Math.floor((k+d*.6+40)/2.6)%2?C.red:C.white)[d<0?2:1]])}}
        else if(arm==='ice'){if(t>=3&&t<=20&&Math.abs(d)<=Math.min(2.5+(Math.floor(t/3)%2?.8:0),(20.6-t)*.7))b.push([X,Y,d<-.8?'#ffffff':d<.8?'#a6e8ff':d<1.9?'#57c1f0':'#2a7fc4']);
          else if(t>=1.6&&t<3.1&&Math.abs(d)<=3.6)h.push([X,Y,C.grey[d<0?3:2]]);else if(t>=-3&&t<1.6&&Math.abs(d)<=.8)h.push([X,Y,C.navy[2]])}
        else{const u=t-16.5,r=Math.hypot(u,d),q=Math.abs(((Math.atan2(d,u)*180/Math.PI+396)%72)-36)/36; // a five-pointed star on a rod
          if(r<=2.8+3.6*q*q)b.push([X,Y,r<1.8?'#ffffff':d<0?C.gold[3]:C.gold[2]]);else if(t>=-4&&t<14&&Math.abs(d)<=.9)h.push([X,Y,d<0?C.purple[3]:C.purple[1]])}
      }
      part(h,1);part(b,1);return;
    }
    const blade=[],guard=[];
    for(let y=-20;y<=20;y++)for(let x=-20;x<=20;x++){
      const t=x*ux+y*uy,d=-x*uy+y*ux,X=Math.round(hand[0])+x,Y=Math.round(hand[1])+y;
      if(t>=3&&t<=16&&Math.abs(d)<=Math.min(1.45,(16.6-t)*.9))blade.push([X,Y,C.steel[d<-.5?2:d>.6?1:3]]);
      else if(t>=1.6&&t<3.1&&Math.abs(d)<=3)guard.push([X,Y,C.gold[d<0?2:1]]);
      else if(t>=-3&&t<1.6&&Math.abs(d)<=.8)guard.push([X,Y,C.brown[1]]);
    }
    part(blade,1);part(guard,1);
  }
  by_=3;if(back&&back.map)part(back.map.flatMap((row,j)=>[...row].flatMap((c,i)=>c==='.'?[]:[[-3+i+bx-Math.round(P.cape*.5*(1-i/15)),13+j+by,back.c[c]]])),1);
  if(worn)worn(K);else{by_=1;if(W.tail&&!back)WARDROBE.tail(K,W)}by_=back&&back.cape?3:1;
  if(W.cape)part(map(HERO_MAPS.cape,C[W.cape],4+bx,19+by,j=>-Math.round(P.cape*j/11)));
  if(hat&&hat.rear){by_=2;const r=hat.rear;part(r.map.flatMap((row,j)=>[...row].flatMap((c,i)=>c==='.'?[]:[[7+hx+r.x+i,3+hy+r.y+j,r.c[c]]])),1)} // the part of a hat that stands behind the head
  by_=0;if(P.behind)sword();
  const fs=[19+bx,23+by],fh=[P.farHand[0]+bx,P.farHand[1]+by];part(limb(fs,fh,2.6,skin));by_=1;if(!W.cape)part(limb(fs,[fs[0]+(fh[0]-fs[0])*.6,fs[1]+(fh[1]-fs[1])*.6],3,ramp(W.topC)));
  const leg=(hip,foot,boot,x,y)=>{part(limb(hip,[foot[0],foot[1]],3.4,ramp(W.legs)),1);
    if(W.shoe){const u=ramp(W.upper),s=ramp(W.shoe);part((boot===HERO_MAPS.nearBoot?WARDROBE.shoes.near:WARDROBE.shoes.far).flatMap((row,j)=>[...row].flatMap((c,i)=>c==='.'?[]:[[x+i,y+j,(j<3?u:s)[c==='s'?1:c-1]]])),1)}
    else part(map(boot,C[W.boots],x,y),1)};
  leg([18+bx,30+by],[19.5+P.far[0],33+P.far[1]],HERO_MAPS.farBoot,18+P.far[0],33+P.far[1]);
  leg([13+bx,30+by],[12.5+P.near[0],33+P.near[1]],HERO_MAPS.nearBoot,9+P.near[0],33+P.near[1]);
  if(W.skirt)WARDROBE.skirt(K,W);
  if(WARDROBE.tops[W.top]){const t=ramp(W.topC);part(WARDROBE.put(WARDROBE.tops[W.top].slice(0,W.skirt?7:99),{1:t[0],2:t[1],3:t[2],4:t[3],...W.c},11+bx,20+by),1);if(W.stripe)part([[12,25],[12,26],[12,27]].map(([x,y])=>[x+bx,y+by,W.stripe]))}
  else part(map(HERO_MAPS[W.top],ramp(W.topC),11+bx,20+by),W.top==='robe');
  if(W.belt)part(map(HERO_MAPS.belt,C[W.belt],12+bx,26+by));
  if(typeof W.collar==='string')WARDROBE.collar(K,W);else if(W.collar){part([[17,21],[18,22],[18,23],[18,24]].map(([x,y])=>[x+bx,y+by,C.red[1]]));part([[14,19],[15,19],[16,19],[17,19],[18,19],[19,19],[15,20],[16,20],[17,20],[18,20],[16,21],[18,21]].map(([x,y])=>[x+bx,y+by,C.white[3]]))}
  if(W.scarf)part(map(HERO_MAPS.scarf,C[W.scarf],11+bx,18+by));
  by_=0;const qx=7+hx+(style.x||0),qy=3+hy+(style.y||0);
  if(style.back&&!hood){const B=style.back,n=B.map.length;part(map(B.map,[...hair,C.red[1],C.red[2]],7+hx+B.x,3+hy+B.y,j=>-Math.round(P.cape*j/n*.7)),1)}
  const F=HERO_FACES[P.face];
  part(map(HERO_MAPS.head,skin,10+hx,5+hy),1);if(!faceItem||!faceItem.hide){const[E,ex]=eyesFor(P.face,look.shape);part(map(E,[C.eyes[look.eyes||'brown'],...C.ink.slice(1)],17+hx+ex,12+hy))}
  part(map(F.mouth,skin,19+hx,15+hy));
  if(faceItem){by_=myth&&myth.face?5:0;part(WARDROBE.put(faceItem.map,faceItem.c,17+hx+faceItem.x,12+hy+faceItem.y));by_=0}
  part(map(style.front,hair,qx,qy).filter(q=>hood?WARDROBE.OPEN(K,q[0],q[1]):(!hat||hat.clip==null||q[1]>=3+hy+hat.clip)&&(!hat||!hat.trim||q[1]>=3+hy+hat.trim||q[0]>7+hx&&q[0]<23+hx)));
  if(hood){by_=1;WARDROBE.hood(K,W);by_=0}
  if(style.tie&&!hood)part([[0,0],[0,1],[1,0],[1,1]].map(([x,y])=>[7+hx+style.tie[0]+x,3+hy+style.tie[1]+y,C.red[1+y]]));
  if(hat){by_=2;const hc=typeof hat.c==='function'?hat.c(hair):hat.c,up=hat.fit?WARDROBE.TOP[look.style||'short']:0;part(hat.map.flatMap((row,j)=>[...row].flatMap((c,i)=>c==='.'?[]:[[7+hx+hat.x+i,3+hy+hat.y+up+j-(hat.float?Math.sign(P.cape):0),hc[c]]])),!hat.blend)}
  by_=0;if(!P.behind)sword();
  by_=9;if(W.wide)WARDROBE.sleeve(K,W,elbow,hand);
  part([...limb(elbow,hand,2.6,W.sleeve?ramp(W.topC):skin),...limb(shoulder,elbow,W.sleeve||4.2,ramp(W.topC))],1);
  if(W.stripe)part(limb([shoulder[0],shoulder[1]],elbow,1,[W.stripe,W.stripe,W.stripe,W.stripe]));
  by_=6;part(limb(hand,hand,3,skin),1);

  // soft coloured outline
  const o=g.map(r=>r.slice());
  for(let y=1;y<HERO_H-1;y++)for(let x=1;x<HERO_W-1;x++)if(!g[y][x]){const n=g[y+1][x]||g[y][x-1]||g[y][x+1]||g[y-1][x];if(n)o[y][x]=dark(n)}
  if(P.tell){P.tell.own=own_;P.tell.g=g}
  if(evo){const l=P.tell&&myth?evo.map((n,t)=>myth[NAMES[t]]?0:n):evo;if(l.some(Boolean))EVOLVE.paint(o,g,own_,l,t=>t===1?(look.outfit||'adventurer')+(look.tint||''):t===4?arm:t===2?look.hat:t===5?look.face:look.back,P.fx!=null?P.fx:WARDROBE.phase(P),t=>myth&&myth[NAMES[t]]?myth[NAMES[t]][1].light:null)}
  if(myth&&!P.tell)MythAwake.gatherSmall(o,myth,P); // the companions of the final form
  // a candy cane, an ice blade and a star sweep in their own colours
  const sweep=(HERO_ARMS[arm]||{}).sweep||{candy:['#ffffff','#ffc6cf','#e4604f'],ice:['#ffffff','#a6e8ff','#57c1f0'],star:['#ffffff','#d9c4ff','#b194e6']}[arm]||['#ffffff','#fff0a8','#ffc861'];
  // the sword's sweep: a crescent of flat colours, never over the character
  if(P.slash){const{from,to,r,w}=P.slash,cx=shoulder[0]+HERO_X+2,cy=shoulder[1]+HERO_Y;
    for(let y=0;y<HERO_H;y++)for(let x=0;x<HERO_W;x++){if(o[y][x])continue;
      const d=Math.hypot(x-cx,y-cy),t=(Math.atan2(y-cy,x-cx)*180/Math.PI-from)/(to-from);if(t<0||t>1)continue;
      const k=r-d,th=w*Math.sin(Math.PI*Math.pow(t,1.6));if(th>1.4&&k>=0&&k<th)o[y][x]=typeof sweep==='function'?sweep(k/th,t,x,y):sweep[k<th*.3?0:k<th*.65?1:2]}}
  return o;
}

// Moves: [pose, how long in 1/20 s]. The blow lands on the first slash picture.
const HERO_MOVES={
  idle:[[{},7],[{head:[0,1],cape:1},3],[{body:[0,1],cape:1},7],[{body:[0,1],cape:0,face:'blink'},2],[{cape:0},3]],
  attack:[
    [{body:[-1,1],hand:[9,23],blade:-160,behind:true,near:[-1,0]},1],
    [{body:[-3,2],hand:[9,20],blade:-150,behind:true,near:[-3,0],far:[1,0],farHand:[22,24],cape:-1,face:'shout'},4],
    [{body:[5,1],hand:[24,20],blade:-20,near:[-2,0],far:[8,0],farHand:[13,25],cape:4,face:'shout',slash:{from:-100,to:20,r:25,w:8}},1],
    [{body:[7,2],hand:[24,25],blade:24,near:[-2,0],far:[9,0],farHand:[12,25],cape:5,face:'shout',slash:{from:-70,to:38,r:26,w:6}},2],
    [{body:[7,2],hand:[24,26],blade:28,near:[-2,0],far:[9,0],farHand:[12,25],cape:3,slash:{from:-10,to:42,r:26,w:4}},1],
    [{body:[7,2],hand:[24,26],blade:28,near:[-2,0],far:[9,0],farHand:[12,25],cape:1},4],
    [{body:[4,1],hand:[21,27],blade:10,near:[-1,0],far:[5,0],farHand:[19,25]},2],
    [{body:[1,0],hand:[20,25],blade:-35,far:[1,0]},2]],
  hurt:[
    [{body:[-5,1],head:[-1,0],hand:[19,26],blade:18,near:[-5,0],far:[-1,-1],farHand:[22,20],cape:-3,face:'hurt'},3],
    [{body:[-6,2],head:[0,1],hand:[19,26],blade:24,near:[-6,0],far:[-2,0],farHand:[21,24],cape:0,face:'hurt'},6],
    [{body:[-3,1],hand:[19,27],blade:0,near:[-3,0],far:[-1,0],cape:1},3],
    [{body:[-1,0],blade:-30,near:[-1,0]},2]],
  victory:[
    [{body:[0,3],hand:[19,27],blade:-10,face:'blink',cape:-1},3],
    [{body:[0,-5],hand:[26,17],blade:-72,near:[0,-5],far:[0,-6],farHand:[23,20],cape:-2,face:'happy'},2],
    [{body:[0,-7],hand:[26,16],blade:-72,near:[0,-7],far:[0,-8],farHand:[23,20],cape:1,face:'happy'},3],
    [{body:[0,-4],hand:[26,16],blade:-72,near:[0,-4],far:[0,-4],farHand:[23,20],cape:3,face:'happy'},2],
    [{body:[0,2],hand:[26,17],blade:-72,farHand:[22,24],cape:2,face:'happy'},2],
    [{hand:[26,16],blade:-72,farHand:[21,26],cape:1,face:'happy'},14],
    [{hand:[24,22],blade:-55,cape:0},2]],
};
if(typeof module!=='undefined')Object.assign(globalThis,{HERO_COLOURS,HERO_WEAPONS,HERO_ARMS},require('./wardrobe.js'));
if(typeof module!=='undefined')for(const f of['hats','backs','outfits','outfits2','outfits3','outfits-rare','hats2','backs2','weapons','basics','basics-outfits','outfits4','hats3','faces2','backs3','weapons2','outfits5','hats4','faces3','backs4','weapons3','raid-prizes','evolve','legends','legend-fox','legend-cranes','set-dream','set-circus','set-cyber','set-ryugu','set-moon','set-guard','set-garden','set-matsuri','set-kitchen','set-mine','set-ink','myth',...require('fs').readdirSync(__dirname+'/wear').filter(f=>/^myth-/.test(f)).map(f=>f.slice(0,-3))])try{require('./wear/'+f+'.js')}catch(e){if(!/^set-/.test(f))throw e;console.log('BROKEN FILE (yours?)','wear/'+f,e.message)} // the shop's pieces add themselves to WARDROBE
if(typeof module!=='undefined')module.exports={HERO_REST,HERO_FACES,HERO_HATS,HERO_WEAPONS,HERO_ARMS,HERO_BACKS,HERO_EARNED,heroPixels,HERO_W,HERO_H,HERO_X,HERO_Y,HERO_MOVES,HERO_COLOURS,HERO_HAIR,HERO_OUTFITS};
