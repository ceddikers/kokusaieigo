'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Great temple bell: the bell that rings the old year out. It is very tired of being hit, so it hits back.
// A bronze bell with a grumpy face on its side, a little gold dragon for a handle, and the wooden log that strikes it
// hanging from a beam on two ropes: its only arm. Drawn on a sheet the size of the fight picture, like the other bosses.
const BELL_C={bronze:['#1c3f3b','#2c6458','#4a9478','#8fd0a6'],gold:['#7a4a14','#c08a2c','#efc157','#fff3b0'],wood:['#4a2618','#7a4426','#a8683a','#d39a5e'],rope:['#7a5a2c','#b8944e','#e8d4a0','#fff4d8'],dent:'#12261f'};
const BELL_EYES={grump:['kk..........kk','.kkk......kkk.','..kkkk..kkkk..','..kwwk..kwwk..','..kkwk..kkwk..','...kk....kk...'],
  shout:['k............k','.kk........kk.','..kkkk..kkkk..','..kwwk..kwwk..','..kkwk..kkwk..','...kk....kk...'],
  shut:['..............','..............','..............','.kkkk....kkkk.','..............','..............'],
  wide:['..............','..kkk....kkk..','.kwwwk..kwwwk.','.kkwwk..kkwwk.','.kkwwk..kkwwk.','..kkk....kkk..'],
  hurt:['..............','.kk........kk.','...kk....kk...','....kk..kk....','...kk....kk...','.kk........kk.'],
  dizzy:['..kkk....kkk..','.k...k..k...k.','.k.k.k..k.k.k.','.k.kk...k.kk..','.k......k.....','..kkk....kkk..']};
const BELL_MOUTH={frown:['..kkkkkk..','.k......k.','k........k'],shout:['.kkkkkkkk.','kmmmmmmmmk','kmmrrrrmmk','.kkkkkkkk.'],open:['.kkk.','kmmmk','kmrmk','.kkk.'],
  wavy:['.k...k...k','k.k.k.k.k.','...k...k..'],hum:['..........','.kkkkkkkk.']};
function bellDraw(p){
  const{sq=0,tilt=0,swing=0,eyes='grump',mouth='frown',dent=0}=p,C=BELL_C,S=bossSheet(),T=bossSheet(),X=BX,G=BG_;
  const H=56*(1-sq*.028),wk=1+sq*.022,top=G-H,half=v=>v<.14?20.85*wk*Math.sqrt(Math.max(0,1-((.14-v)/.17)**2)):(20.5+v*2.5+(v>.82?Math.pow(v-.82,1.5)*28:0))*wk;
  // the body: a cylinder lit from the upper left, with gold bands, grooves and a patina speckle
  const o=[];for(let j=0;j<=H;j++){const v=j/H,hw=half(v),y=Math.round(top+j);for(let i=-Math.ceil(hw);i<=hw;i++){const u=i/hw;
    let l=-u*.75+.22+(v<.14?.3:0),t=l>.62?3:l>.2?2:l>-.35?1:0;if(Math.abs(u+.5)<.08&&v>.16&&v<.9)t=3;
    let c=C.bronze[t];if(v>=.31&&v<.35||v>.9)c=C.gold[t];else if(v>=.6&&v<.62||v>=.645&&v<.665||Math.abs(u)<.05&&v>.14&&v<.31)c=C.bronze[Math.max(0,t-1)];else if((i*7+j*13+400)%23===0&&t>0)c=C.bronze[t-1];
    o.push([X+i,y,c])}}
  T.part(o,1);
  // three rows of studs across the shoulder
  for(const v of[.18,.225,.27])for(const u of[-.82,-.62,-.42,-.2,.2,.42,.62,.82]){const hw=half(v),sx=Math.round(X+u*hw),sy=Math.round(top+v*H),t=u<-.3?3:u<.3?2:1;T.part([[sx,sy,C.gold[t]],[sx+1,sy,C.gold[Math.max(0,t-1)]],[sx,sy+1,C.gold[Math.max(0,t-1)]],[sx+1,sy+1,C.gold[Math.max(0,t-2)]]])}
  // the lotus seat where the log strikes, and a dent in it after a hard knock
  {const v=.72,sy=Math.round(top+v*H),sx=Math.round(X-half(v)*.8),r=[];for(let j=-5;j<=5;j++)for(let i=-3;i<=3;i++){const d=(i/3)**2+(j/5)**2;if(d<=1)r.push([sx+i,sy+j,d>.55?C.gold[i+j<0?3:1]:C.gold[2]])}T.part(r,1);
    if(dent)T.part([[sx-1,sy-2,C.dent],[sx,sy-1,C.dent],[sx-1,sy,C.dent],[sx,sy+1,C.dent],[sx-1,sy+2,C.dent],[sx+1,sy,C.bronze[0]],[sx-2,sy-3,C.gold[3]]])}
  // the face, a little to the front
  const k={k:'#10201c',w:'#ffffff',m:'#5e1428',r:'#e04a74'},fy=Math.round(top+.38*H);T.map(BELL_EYES[eyes],k,X-16,fy);const mo=BELL_MOUTH[mouth];T.map(mo,k,X-9-Math.round(mo[0].length/2)+1,fy+9);
  if(eyes==='hurt'||eyes==='dizzy')T.part([[X-17,fy+7,'#e88a9a'],[X-16,fy+7,'#e88a9a'],[X-3,fy+7,'#e88a9a'],[X-2,fy+7,'#e88a9a']]);
  // the beam it carries the log on, lashed through the dragon handle
  T.limb([X+6,top-5],[X-44,top-2],4.2,4,C.wood,1);for(const bx of[X-1,X+3])T.limb([bx,top-8],[bx,top-1],1.6,1.6,C.rope);
  // the dragon handle: a gold arch with a head at the front
  T.limb([X+9,top+1],[X+8,top-8],4,4,C.gold,1).limb([X+8,top-8],[X-2,top-11],4,4,C.gold,1).limb([X-2,top-11],[X-9,top-7],4,4,C.gold,1).limb([X-9,top-7],[X-9,top+1],3.6,4,C.gold,1);
  T.blob([[X-12,top-9,4.2,3.4,C.gold]],1).part([[X-14,top-10,'#10201c'],[X-17,top-9,C.gold[2]],[X-16,top-9,C.gold[2]],[X-17,top-8,C.gold[1]],[X-10,top-13,C.gold[3]],[X-9,top-14,C.gold[3]],[X-8,top-15,C.gold[2]]]);
  // the log on two ropes. Both ropes stay parallel, so the log stays level however far it swings
  const a=rad(swing),L=41*(1-sq*.028),ox=-L*Math.sin(a),oy=L*Math.cos(a),p1=[X-41,top-1],p2=[X-30,top-1],cx=(p1[0]+p2[0])/2+ox,cy=p1[1]+oy;
  for(const q of[p1,p2])T.limb(q,[q[0]+ox,q[1]+oy],1.7,1.7,C.rope);
  T.limb([cx-14,cy],[cx+13,cy],7.5,7.5,C.wood,1);for(const q of[p1,p2])T.part([[q[0]+ox-1,cy-3,C.rope[2]],[q[0]+ox,cy-3,C.rope[1]],[q[0]+ox-1,cy-2,C.rope[1]],[q[0]+ox,cy-2,C.rope[0]]]);
  {const ex=Math.round(cx+14),ey=Math.round(cy),r=[];for(let j=-4;j<=4;j++)for(let i=-2;i<=2;i++){const d=(i/2.4)**2+(j/4)**2;if(d<=1)r.push([ex+i,ey+j,d>.6?C.wood[2]:d>.25?C.wood[3]:C.wood[1]])}T.part(r,1)}
  S.lay(T,tilt,X,G-26);return clipGround(S).done();
}

// ---- moves: [pose, ticks, ticks to get there, how], as in bosses.js. y lifts it (the stage does that), dx moves it
const BELL0={dx:0,y:0,sq:0,tilt:0,swing:0,eyes:'grump',mouth:'frown',dent:0};
const BELL_HIT={dx:6,tilt:8,eyes:'hurt',mouth:'wavy',dent:1,sq:2,swing:-30};
const bellRing=(k,u,n=10)=>({swing:-7+Math.sin(u*9)*n*(1-u),dx:wob(k,1.5*(1-u)),eyes:'shut',mouth:'hum'});
MONSTERS.bell=boss4(bellDraw,BELL0,{
  arrive:[[(k,u)=>({y:170*(1-u*u),sq:-4,eyes:'wide',mouth:'open',swing:-20}),10],[{sq:10,eyes:'shut',mouth:'shout',swing:25},2,1],[{sq:-3,eyes:'wide',mouth:'open',swing:-10},5,3],[{},4,3],
    [{swing:60,eyes:'shout',tilt:-4},8,6],[{swing:-7,tilt:4,eyes:'shut',mouth:'shout',sq:2},3,3,'in'],[(k,u)=>bellRing(k,u),16],[{},5,4]],
  idle:[[(k,u)=>({tilt:Math.sin(u*TAU_)*2.5,swing:Math.sin(u*TAU_+.8)*9,sq:Math.sin(u*TAU_*2)*.6,eyes:k>58&&k<80||k>30&&k<33?'shut':'grump',mouth:k>58&&k<80?'hum':'frown'}),90]],
  // it pulls its log right back, holds it there shaking, and gives itself the biggest BONG of the year
  gong:[[{swing:30,eyes:'shout',mouth:'shout',tilt:-3},8,6],[k=>({swing:74+wob(k,2),eyes:'shout',mouth:'shout',tilt:-5,sq:-1}),8],[{swing:-7,tilt:5,eyes:'shut',mouth:'shout',sq:2},3,3,'in'],[(k,u)=>({...bellRing(k,u),tilt:2*(1-u)}),20],[{},6,5]],
  // up out of the picture, a shadow slides over the student, and down it comes
  drop:[[{sq:7,eyes:'shout',mouth:'shout',swing:20},6,4],[(k,u)=>({y:170*u*u,sq:-4,swing:-25,eyes:'wide',mouth:'open'}),6],[{y:170,dx:-78},8,1],
    [(k,u)=>({y:170*(1-u*u),dx:-78,sq:-5,swing:40,eyes:'shout',mouth:'shout'}),5],[{dx:-78,sq:9,eyes:'wide',mouth:'shout',swing:-30},2,1],
    [(k,u)=>({dx:-78,sq:9*(1-u)-1,swing:Math.sin(u*8)*25*(1-u)}),10],[(k,u)=>({dx:-78+78*u,y:Math.sin(u*Math.PI)*20,sq:-2,swing:30*Math.sin(u*Math.PI)}),14],[{sq:6},3,2],[{},5,4]],
  hurt:[[BELL_HIT,6,1],[{tilt:-4,eyes:'wide',mouth:'open',dent:1,swing:20},4,2],[{dent:1},4,3]],
  // it rings itself 108 times, very fast, falls over, and rolls away clanging
  escape:[[BELL_HIT,5,1],[(k,u)=>({dx:wob(k,2),tilt:wob(k,4),eyes:'dizzy',mouth:'wavy',dent:1,swing:Math.sin(k*2.1)*45,sq:wob(k,1)}),26],
    [{tilt:-88,eyes:'dizzy',mouth:'wavy',dent:1,swing:60},8,6,'in'],[{tilt:-82,eyes:'dizzy',mouth:'wavy',dent:1,y:3,swing:30},3,2],
    [(k,u)=>({tilt:-88+wob(k,5),dx:u*u*150,y:Math.abs(Math.sin(k*.8))*3,eyes:'dizzy',mouth:'wavy',dent:1,swing:Math.sin(k)*40}),28]]
},{hits:{gong:24,drop:24},shake:{arrive:9,gong:18,drop:24},gone:70});

// ---- what the moves throw about
const BELL_FONT={0:['###','#.#','#.#','#.#','###'],1:['.#.','##.','.#.','.#.','###'],2:['###','..#','###','#..','###'],3:['###','..#','.##','..#','###'],4:['#.#','#.#','###','..#','..#'],5:['###','#..','###','..#','###'],6:['###','#..','###','#.#','###'],7:['###','..#','.#.','.#.','.#.'],8:['###','#.#','###','#.#','###'],9:['###','#.#','###','..#','###'],
  B:['###.','#..#','###.','#..#','###.'],O:['.##.','#..#','#..#','#..#','.##.'],N:['#..#','##.#','#.##','#..#','#..#'],G:['.###','#...','#.##','#..#','.###'],'!':['#','#','#','.','#']};
function bellText(p,s,x,y,c,z=2){const ch=[...s].map(q=>BELL_FONT[q]),W=ch.reduce((a,f)=>a+(f[0].length+1)*z,-z),d=[];let X=Math.round(x-W/2);const Y=Math.round(y-5*z/2);
  for(const f of ch){f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')for(let a=0;a<z;a++)for(let b=0;b<z;b++)d.push([X+i*z+a,Y+j*z+b,j])}));X+=(f[0].length+1)*z}
  for(const[a,b]of d)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1]])p(a+i,b+j,'#2a1830');for(const[a,b,j]of d)p(a,b,j<2?'#ffffff':c)}
// sound: arcs that open to the left from where the log strikes
function bellArc(p,cx,cy,r,w,c,a0=118,a1=242){for(let a=a0;a<=a1;a+=180/(r*3.2+4)){const q=a*Math.PI/180;for(let d=0;d<w;d+=.8){const X=cx+Math.cos(q)*(r-d),Y=cy+Math.sin(q)*(r-d)*.92;if(Y<GY+3)p(X,Y,c[d<1?3:d<w*.6?2:1])}}}
function bellWaves(p,k,cx,cy,n,gap,speed,c){for(let i=0;i<n;i++){const u=k-i*gap;if(u<0||u>9)continue;bellArc(p,cx,cy,8+u*speed,3.6*(1-u/12),c)}}
BOSS_FX.bell=function(p,mv,k,F){const{puff,star,bits,ring,crack,glint}=F,X=BX,G=BG_,hit=X-24,hy=G-24,GC=BELL_C.gold,WC=['#c08a2c','#ffd27a','#fff3c4','#ffffff'];
  const ripple=(t,x=hit,n=2)=>{for(let i=0;i<n;i++){const u=t-i*5;if(u>=0&&u<10&&u%1===0||u>=0&&u<10)bellArc(p,x-4,hy,6+u*2.2,1.4,GC,140,220)}};
  if(mv==='arrive'){if(k<10)for(let i=0;i<7;i++){const x=X-22+i*7,l=10+fxRand(i,k)*14;for(let d=0;d<l;d++)p(x,G-60-(170*(1-((k+1)/10)**2))-d-fxRand(i,2)*20,d<4?'#ffffff':'#ffd7e6')}
    for(const s of[-1,1])puff(p,k-9,X+s*26,G,11,BC.snow,s+3);ring(p,k-9,X,G+2,22,70,BC.snow,.22,9);bits(p,k-9,X,G-6,26,BC.snow,{sp:4,up:2.4,seed:4});
    if(k>=31){bellWaves(p,k-31,hit,hy,3,3,9,WC);if(k<46)bellText(p,'BONG',X+4,G-78-Math.min(6,(k-31)*1.5),'#ffd27a',2)}}
  if(mv==='idle'){const c=k%90;if(c>58&&c<80)ripple(c-58);if(c%30<12)glint(p,c%30-4,X-14,G-48,3)}
  if(mv==='gong'){if(k<18&&k>8)for(let i=0;i<4;i++)p(X-70-fxRand(i,k)*8,G-48+fxRand(i,k+1)*12,'#ffffff');
    if(k>=18){bellWaves(p,k-18,hit,hy,5,2,13,WC);star(p,k-18,hit-2,hy,10,GC);if(k<38)bellText(p,'BONG',X+2,G-78-Math.min(8,(k-18)*2),'#ffd27a',3);
      star(p,k-24,HX+10,G-34,17,GC);bits(p,k-24,HX+10,G-32,24,GC,{sp:4.2,seed:6});ring(p,k-24,HX+10,G-32,6,30,WC,.9,7);ring(p,k-20,X,G+2,24,80,BC.snow,.22,9)}}
  if(mv==='drop'){const lx=X-78;puff(p,k-5,X-14,G,10,BC.snow,1);puff(p,k-5,X+14,G,10,BC.snow,2);ring(p,k-5,X,G+2,18,50,BC.snow,.22,8);
    if(k>=12&&k<24)for(let i=0;i<5;i++){const x=lx-18+i*9,y0=(k-12)*8-10+fxRand(i,1)*14;for(let d=0;d<10;d++)p(x,y0+d,d<3?'#ffffff':'#ffd7e6')}
    if(k>=24){crack(p,k-24,lx,62,BELL_C.bronze.slice().reverse().map((c,i)=>i===0?'#ffffff':c));for(const s of[-1,1])puff(p,k-24,lx+s*28,G,13,BC.snow,s+5);ring(p,k-24,lx,G+2,20,80,BC.snow,.22,10);
      bits(p,k-24,lx,G-6,34,BC.snow,{sp:4.6,up:3,seed:9,life:14});star(p,k-24,HX+6,G-20,16,BC.snow);bellWaves(p,k-24,lx-4,G-24,2,3,10,WC);if(k<40)bellText(p,'BONG',lx+4,G-74-Math.min(6,(k-24)*1.5),'#ffd27a',2)}
    if(k>=49)puff(p,k-49,X,G,12,BC.snow,7)}
  if(mv==='hurt'||mv==='stun'){ripple(k,hit,2);bits(p,k,X-20,G-40,12,GC,{sp:3,seed:2})}
  if(mv==='escape'){if(k>=5&&k<40){const n=Math.min(108,Math.max(1,Math.ceil((k-5)*4.4)));bellText(p,String(n),X,G-76,n>=108?'#ff9ab8':'#ffd27a',2);if(k<31)for(let i=0;i<3;i++)bellArc(p,X-24,hy,8+((k*3+i*5)%14),1.4,WC,130,230)}
    if(k>=39){puff(p,k-39,X+20,G,12,BC.snow,3);ring(p,k-39,X+10,G+2,20,60,BC.snow,.22,8)}
    if(k>=42){const dx=Math.pow((k-42)/28,2)*150;for(let i=0;i<5;i++)puff(p,k-42-i*4,X-10+Math.pow(i*4/28,2)*150,G,7,BC.snow,i);if(k%5===0||k%5===1)bellText(p,'!',X+dx-30+(k%2)*4,G-62,'#ffd27a',2);glint(p,(k-42)%6,X+dx-20,G-40,4)}}
};
if(typeof module!=='undefined')module.exports={bellDraw,BELL_C,BELL0};
