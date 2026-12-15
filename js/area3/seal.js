'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Seal pup: a round, fluffy white harp-seal pup with huge black eyes. It knows it is cute, and it uses it.
const SEAL_C={fur:['#6f84b0','#b3c4e2','#e9f0fa','#ffffff'],shade:['#5a6c96','#8fa2c8','#c6d4ec','#e4ecf8'],flip:['#4a5678','#6f7fa6','#97a8cc','#c0cde6']};
const SEAL_EYES={
  open:['..kkk.....kkk..','.kkkkk...kkkkk.','kkwwkkk.kkwwkkk','kkwwkkk.kkwwkkk','kkkkkwk.kkkkkwk','.kkkkk...kkkkk.','..kkk.....kkk..'],
  half:['...............','...............','kkkkkkk.kkkkkkk','kkkwkkk.kkkwkkk','kkkkkkk.kkkkkkk','.kkkkk...kkkkk.','..kkk.....kkk..'],
  shut:['...............','...............','...............','k.....k.k.....k','.k...k...k...k.','..kkk.....kkk..','...............'],
  smug:['...............','...............','...............','kkkkkkk.kkkkkkk','.kkkkk...kkkkk.','..kkk.....kkk..','...............'],
  wide:['..kkk.....kkk..','.kwwwk...kwwwk.','kwwwwwk.kwwwwwk','kwwkwwk.kwwkwwk','kwwwwwk.kwwwwwk','.kwwwk...kwwwk.','..kkk.....kkk..'],
  hurt:['...............','k.....k.k.....k','.kk.kk...kk.kk.','...k.......k...','.kk.kk...kk.kk.','k.....k.k.....k','...............'],
  tear:['...............','...............','kkkkkkk.kkkkkkk','.kkkkk...kkkkk.','..kkk.....kkk..','.tt.........tt.','.tt.........tt.'],
};
const SEAL_MOUTH={smile:['m..m..m','.mm.mm.'],o:['.mm.','m..m','.mm.'],flat:['.mmm.'],grin:['m..m..m','.mm.mm.'],wail:['.mmm.','mrrrm','mrrrm','.mmm.']};
function sealDraw(p){
  const{x=0,y=0,sq=0,lean=0,tilt=0,eyes='open',mouth='smile',fl=20,tail=0,flat=0,blush=1}=p;
  const S=pxSheet(),B=pxSheet(),X=MON_X+x+4,G=MON_G-y,C=SEAL_C;
  // the back flippers, behind the body
  const tx=X+27,ty=G-5;B.limb([tx-6,ty],[tx+6,ty-4-tail],6,3.5,C.flip,1).limb([tx-6,ty+1],[tx+8,ty+1+tail*.4],6,3.5,C.flip,1);
  // a plump pear of a body, and a big round head held up in front (lower when it slides)
  const bw=22+sq*1.5+flat*2,bh=Math.max(7,14-sq*1.2-flat*3),up=(1-flat)*8+lean,hx=X-14-flat*4,hy=G-14-up+sq*.8,hr=13.5-sq*.3;
  B.blob([[X+6,G-bh,bw,bh,C.fur],[X-6,G-bh-2-up*.4,15,bh+2,C.fur,1],[hx,hy,hr+1,hr-sq*.5,C.fur,3]],1,(px,py,t)=>{
    const n=(Math.round(px)*7+Math.round(py)*11)%19;return t===2&&n===4?C.fur[1]:t===3&&n===9?C.fur[2]:py>G-3?C.shade[Math.min(3,t)]:null});
  for(const[a,b]of[[4,0],[14,2],[23,4]])B.shard(X+a,G-bh*2+b+2,4,4,-95-a,C.fur,0);
  // the face
  const k={k:'#151a2e',w:'#ffffff',m:'#151a2e',r:'#e8546e',t:'#3aa8f0',n:'#151a2e'},ex=Math.round(hx-11),ey=Math.round(hy-5);
  B.map(SEAL_EYES[eyes]||SEAL_EYES.open,k,ex,ey);
  B.map(['nnn','.n.'],k,ex+6,ey+8);
  const mm=SEAL_MOUTH[mouth]||SEAL_MOUTH.smile;B.map(mm,k,ex+7-Math.floor(mm[0].length/2),ey+10);
  if(blush)B.part([[ex,ey+9,'#ff8fa3'],[ex+1,ey+9,'#ff8fa3'],[ex+2,ey+9,'#ff8fa3'],[ex+12,ey+9,'#ff8fa3'],[ex+13,ey+9,'#ff8fa3'],[ex+14,ey+9,'#ff8fa3']]);
  for(const d of[0,2])for(let i=0;i<4;i++)B.part([[ex-1-i,ey+9+d+(i>1?(d?1:-1):0),'#7d8fb5']]);
  // the front flipper: tucked along the side, waving, or slapping
  const fa=fl*Math.PI/180,fx=X-1,fy=G-5-up*.25;B.limb([fx,fy],[fx-Math.cos(fa)*11,fy-Math.sin(fa)*11],6,3.6,C.flip,1);
  S.lay(B,tilt,X,G-2);return S.done();
}
// moves: [pose, ticks] at 20 a second
const SEAL_SLIDE=(from,to,n,o={})=>Array.from({length:n},(_,i)=>[{dx:Math.round(from+(to-from)*i/(n-1)),flat:1,lean:-2,fl:175,tail:i%2?2:-1,eyes:'smug',mouth:'grin',...o},1]);
MONSTERS.seal={draw:sealDraw,land:15,gone:38,moves:{
  // slides in on its belly, stops, sits up and looks pleased with itself
  arrive:[...SEAL_SLIDE(96,6,14),[{dx:2,flat:1,lean:-1,fl:170,eyes:'wide',mouth:'o'},2],[{flat:.4,sq:2,fl:-20,eyes:'wide',mouth:'o'},2],[{sq:-1,lean:2,fl:30,eyes:'open'},3],[{fl:50,eyes:'open',mouth:'grin'},3],[{fl:20,eyes:'smug',mouth:'grin'},6],[{},4]],
  idle:[[{},10],[{tilt:-2,sq:.4},6],[{tilt:-3,sq:.6,eyes:'half'},4],[{tilt:-3,sq:.6,eyes:'shut'},5],[{tilt:-2,eyes:'half'},3],[{},8],[{fl:25},3],[{fl:55,eyes:'smug',mouth:'grin'},4],[{fl:25,eyes:'smug',mouth:'grin'},4],[{fl:55,eyes:'smug',mouth:'grin'},4],[{tilt:2,tail:2},6],[{tilt:3,tail:-1},6],[{},6]],
  // wriggles back, then a belly-slide bonk with the head
  attack:[[{sq:1,tail:2,eyes:'smug'},2],[{dx:4,tilt:4,tail:-1,lean:2},2],[{dx:7,tilt:-3,tail:2,lean:-1},2],[{dx:10,tilt:5,sq:2,tail:-1,lean:2,eyes:'shut'},3],[{dx:-12,flat:1,lean:-3,fl:175,eyes:'wide',mouth:'o'},1],[{dx:-38,flat:1,lean:-3,fl:175,eyes:'shut',mouth:'grin'},2],[{dx:-58,flat:.6,sq:3,lean:-4,fl:170,eyes:'shut',mouth:'grin'},3],[{dx:-52,sq:-1,lean:3,fl:40,eyes:'smug',mouth:'grin'},4],[{dx:-34,flat:1,lean:-1,fl:170,eyes:'smug'},2],[{dx:-16,flat:1,lean:-1,fl:170,eyes:'smug'},2],[{dx:-4,flat:.3,eyes:'smug'},3],[{},3]],
  hurt:[[{dx:5,sq:4,eyes:'hurt',mouth:'wail',fl:60,tilt:6},2],[{dx:8,sq:3,eyes:'hurt',mouth:'wail',fl:70,tilt:4},4],[{dx:5,sq:1,eyes:'tear',mouth:'wail',fl:30},4],[{dx:1,eyes:'tear',mouth:'flat'},3]],
  // flops onto its belly and toboggans away, very fast
  escape:[[{dx:5,sq:4,eyes:'hurt',mouth:'wail',fl:60,tilt:6},3],[{dx:8,eyes:'tear',mouth:'wail',fl:30},6],[{dx:8,sq:-1,lean:3,eyes:'wide',mouth:'o',fl:60},3],[{dx:8,flat:1,lean:-2,fl:-70,eyes:'shut',mouth:'grin',},3],...SEAL_SLIDE(10,130,12,{eyes:'shut',mouth:'grin',flip:1}).map(([q],i)=>[{...q,tail:i%2?3:-2},1]),[{dx:150},6]],
},fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,spray=(X,n,seed)=>bits(p,k%7,X,G-2,n,FX_C.snow,{sp:2.4,up:1.6,seed:seed+(k/7|0),life:7});
  if(mv==='arrive'){if(k<15){spray(x+92-k*6.4+14,8,1);for(let i=2;i<14;i+=3)if(k>i)p(x+96-i*6.4+24,G+1,'#a8cbea')}puff(p,k-14,x-4,G,8,FX_C.snow,2);if(k>22)glint(p,k-24,x-22,G-30,3)}
  if(mv==='idle'){const c=k%96;if(c>60&&c<72)glint(p,c-61,x-16,G-30,3)}
  if(mv==='attack'){if(k>=9&&k<15){spray(x-12-(k-9)*9,10,3);for(let i=0;i<6;i++)p(x+14-(k-9)*9+i*4,G-12+i%2*3,'#ffffff')}
    star(p,k-15,H+42,G-20,11,FX_C.ice);bits(p,k-15,H+42,G-20,18,FX_C.snow,{sp:3,seed:5});puff(p,k-15,H+44,G,8)}
  if(mv==='hurt'||mv==='stun'){bits(p,k,x-14,G-24,12,FX_C.snow,{sp:2.4,seed:2});if(k>4&&k<20)for(const s of[-1,1])p(x-16+s*6,G-12+((k-4)%6),'#62c8ff')}
  if(mv==='escape'){bits(p,k,x-14,G-24,12,FX_C.snow,{sp:2.4,seed:2});if(k>15&&k<30)for(let i=0;i<3;i++)bits(p,(k+i*2)%6,x+10+(k-15)*10,G-2,10,FX_C.snow,{sp:3.2,up:2.2,seed:i+k,life:6});puff(p,k-15,x+4,G,9)}}};
{const m=MONSTERS.seal,h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
if(typeof module!=='undefined')module.exports={sealDraw,SEAL_C};
