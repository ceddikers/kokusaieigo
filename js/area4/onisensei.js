'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The oni teacher: a demon who found his true calling. Tweed waistcoat, a tiger-striped tie and belt (he could not quite let
// go of the tiger skin), tiny round glasses, the class register under his arm, and a red pen as big as other demons' iron clubs.
// He marks everything he sees. He has never once made a mistake. Until tonight.
{
  const C={red:['#6a1424','#a8282e','#db4a3c','#ff8662'],pale:['#4a5f88','#7c9aba','#aecbe0','#dcf0fa'],hair:['#0d1326','#1a2740','#2e4460','#5b7c98'],horn:['#a08a5c','#d9c48c','#f6e8b8','#fffbe6'],
    tweed:['#3a2d22','#64503a','#8e7550','#bfa678'],shirt:['#8f9ac0','#c6d0e8','#eff3fc','#ffffff'],slacks:['#252a40','#3a4260','#566084','#8290b4'],tiger:['#a86a10','#e8a820','#ffd348','#fff2a8'],
    pen:['#8f9ac0','#d2daee','#f8fafe','#ffffff'],cap:['#7a0f28','#cc1f3c','#f24a5c','#ff9a98'],steel:['#4a5c8e','#8ea3cf','#d3e0f6','#ffffff'],book:['#0f1330','#1d2450','#33407c','#6474b8'],wood:['#4a2a1c','#7c4c2c','#b47c48','#e4b47c'],
    gold:['#7d4410','#d08a24','#ffc94a','#fff2b0'],ink:'#140c1e'};
  const INK=['#7a0f28','#d81e3c','#ff5466','#ffc0bc'];
  const EK={k:C.ink,w:'#ffffff',g:'#dfeaf8',s:'#a9bcdc',f:'#ffffff',y:'#ffe27a',b:'#8ea3cf'};
  // what is behind each lens, 9 by 9; the wire goes round it
  const EYES={stern:['.bbbbbbb.','bkkkkkkkb','bkkkkkkkb','bggggggwb','bgkkkggwb','bgkkkggsb','bggkgggsb','bgggggssb','.bbbbbbb.'],over:['.bbbbbbb.','bggggggwb','bgkkkggwb','bgkkkggwb','bggkgggsb','bggggggsb','bgggggssb','bgggggssb','.bbbbbbb.'],down:['.bbbbbbb.','bkkkkkkkb','bkkkkkkkb','bkkkkkkkb','bgggggggb','bgkkkggsb','bgkkkggsb','bgggggssb','.bbbbbbb.'],
    flash:['.bbbbbbb.','bffffffyb','bfffffyyb','bffffyyfb','bfffyyffb','bffyyfffb','bfyyffffb','byyfffffb','.bbbbbbb.'],shut:['.bbbbbbb.','bggggggwb','bggggggwb','bggggggwb','bkgggggkb','bgkkkkksb','bggggggsb','bgggggssb','.bbbbbbb.'],
    wide:['.bbbbbbb.','bwwwwwwwb','bwwwwwwwb','bwwwkwwwb','bwwkkwwwb','bwwwwwwwb','bwwwwwwsb','bwwwwwssb','.bbbbbbb.'],empty:['.bbbbbbb.','b.....wwb','b....ww.b','b.......b','b.......b','b.......b','b.......b','b.......b','.bbbbbbb.'],
    bare:['.........','..kkkk...','......k..','...kkkk..','......k..','......k..','..kkkk...','.........','.........'],teary:['.bbbbbbb.','bggggggwb','bggggggwb','bkkgggkkb','bkwkkkwkb','bgkkkkksb','bggcccgsb','bgccgccsb','.bbbbbbb.']};
  const MOUTH={frown:['....kkkkkkkkkkk....','..kk...........kk..','.kww...........wwk.','.kww...........wwk.','..kk...........kk..'],
    roar:['.kkkkkkkkkkkkkkkkk.','kwwmwwmmmmmmwwmwwwk','kwwmmmmmmmmmmmmmwwk','kmmmmmrrrrrrrmmmmmk','kwwmmrrrrrrrrrmmwwk','kwwkmmrrrrrrrmmkwwk','.kk.kkmmmmmmmkk.kk.','......kkkkkkk......'],
    grin:['kk...............kk','kwkkkkkkkkkkkkkkkwk','kwwwkwwwkwwwkwwwwwk','.kwwkwwwkwwwkwwwwk.','..kkkkkkkkkkkkkkk..'],
    gasp:['.....kkkkkkkkk.....','....kmmmmmmmmmk....','...kwmmmmmmmmmwk...','...kwmmmmmmmmmwk...','...kmmmmrrrmmmmk...','...kmmmrrrrrmmmk...','....kmmrrrrrmmk....','.....kkkkkkkkk.....'],
    wavy:['..kk....kkk....kk..','.k..k..k...k..k..k.','kww..kk.....kk..wwk','kww.............wwk','.kk.............kk.'],
    small:['...................','.......kkkkk.......','.kww..k.....k..wwk.','.kww...........wwk.','..kk...........kk..']};
  const HX_=143,HY=36; // the middle of his head at rest

  // one page of homework, for the fight and the towers: white, ruled in blue, marked in red
  const pageAt=(p,X,Y,a,w,h,seed,edge='#5a6490')=>{const c=Math.cos(a),s=Math.sin(a),R=Math.ceil(Math.hypot(w,h)/2)+1,mark=seed%3;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const u=i*c+j*s,v=-i*s+j*c,U=Math.abs(u)-w/2,V=Math.abs(v)-h/2;if(U>.8||V>.8)continue;
      if(U>0||V>0){p(X+i,Y+j,edge);continue}const m=mark===0?Math.abs(Math.hypot(u*1.5,v)-3.3)<.85:mark===1?Math.abs(Math.hypot(u,v)-2.6)<.6:Math.abs(u+v*.7-.6)<.6&&Math.abs(v)<3.2;p(X+i,Y+j,m?INK[1]:Math.round(v+20)%3===0&&Math.abs(u)<w/2-1?'#a9bcdc':v<-h/2+1.5?'#ffffff':'#eef2fb')}};
  // a giant red pen: from the nib (n) back along the direction a (degrees), L long
  function pen(T,n,a,L=58){const c=Math.cos(rad(a)),s=Math.sin(rad(a)),at=(d,e)=>[n[0]+c*d-s*e,n[1]+s*d+c*e],o=[];
    for(let d=0;d<=L;d+=.5)for(let e=-5;e<=5;e+=.5){const w=d<3?.8:d<12?.8+(d-3)*.42:d>L-2?3.6:4.6;if(Math.abs(e)>w)continue;const l=(-s*e*-.4+c*e)*(c>0?1:-1),up=Math.abs(c)>.4?e*(c>0?1:-1):-e*(s>0?-1:1),t=up<-w*.45?3:up<w*.25?2:up<w*.7?1:0;const R=d<3?INK:d<12?C.steel:d<14?C.gold:d<40?(d>19&&d<31&&Math.abs(e)<2.4&&Math.floor(d)%3?C.cap:C.pen):d<42?C.gold:C.cap;o.push([...at(d,e),R[t]])}
    T.part(o,1);const k=at(L-10,5.4),q=at(L-24,5.4);T.limb(k,q,2.2,1.8,C.steel,1);return T}
  function register(T,x,y,a,open){const cx=40,cy=30,O=keep('r'+(open?1:0),()=>{const O=pxSheet(80,60);if(open){pxPoly(O,[[cx-17,cy-9],[cx,cy-6],[cx+17,cy-9],[cx+17,cy+10],[cx,cy+13],[cx-17,cy+10]],C.book[1],1);pxPoly(O,[[cx-15,cy-11],[cx,cy-7],[cx+15,cy-11],[cx+15,cy+7],[cx,cy+11],[cx-15,cy+7]],(q,w)=>Math.abs(q-cx)<1?C.shirt[0]:Math.round(w+(Math.abs(q-cx)*.25))%4===0?C.shirt[1]:Math.round(q)%5===0?C.shirt[1]:C.shirt[3],1)}
    else{pxPoly(O,[[cx-15,cy-11],[cx+14,cy-11],[cx+14,cy+11],[cx-15,cy+11]],(q,w)=>w>cy+8?(Math.round(w)%2?C.shirt[2]:C.shirt[1]):q<cx-11?C.cap[q<cx-13?2:1]:w<cy-9?C.book[3]:C.book[q>cx+10?1:2],1);pxPoly(O,[[cx-7,cy-7],[cx+9,cy-7],[cx+9,cy],[cx-7,cy]],(q,w)=>Math.round(w)===cy-5||Math.round(w)===cy-3?C.shirt[0]:C.horn[2],1)}return O});
    const c=Math.cos(rad(a)),s=Math.sin(rad(a)),o=[];for(let j=-24;j<=24;j++)for(let i=-24;i<=24;i++){const u=Math.round(cx+i*c+j*s),v=Math.round(cy-i*s+j*c),g=O.g[v]&&O.g[v][u];if(g)o.push([x+i,y+j,g])}return T.part(o,1)}

  const KEEP=new Map(),keep=(id,f)=>{if(!KEEP.has(id)){if(KEEP.size>90)KEEP.clear();KEEP.set(id,f())}return KEEP.get(id)};
  const headOf=p=>{const f=Math.round((p.flap||0)*1.3)%8/1.3;return keep('h'+[p.eyes,p.mouth,p.gl,Math.round(p.ga||0),f,p.sweat],()=>drawHead({...p,flap:f,ga:Math.round(p.ga||0)}))};
  function drawHead(p){const{eyes='stern',mouth='frown',gl=[0,0],ga=0,flap=0,sweat=0}=p,H=pxSheet(90,80),x=45,y=44;
    // the hair: a wild perm, in curls
    H.blob([[x+2,y-9,19,14,C.hair],[x+15,y-2,8,11,C.hair,1],[x-13,y-8,8,9,C.hair,1]],1);
    // a pointed ear with a pencil behind it
    H.shard(x+13,y+3,15,9,-24,C.red,1);H.limb([x+25,y-9],[x+9,y+1],2.6,2.6,C.tiger,1).part([[x+26,y-10,'#ff9ab0'],[x+27,y-10,'#ff9ab0'],[x+26,y-11,'#ff9ab0']],0);
    // horns with rings on them, and somebody's homework stuck on one
    for(const[a,b,l,g]of[[-9,-16,17,-108],[10,-17,16,-66]]){const o=pxSheet(90,80);o.shard(x+a,y+b+3,l,8.5,g,C.horn,0);H.part(o.g.flatMap((r,j)=>r.flatMap((c,i)=>{if(!c)return[];const d=(i-x-a)*Math.cos(rad(g))+(j-y-b-3)*Math.sin(rad(g));return[[i,j,Math.round(d)%4===0&&d<l*.75?C.horn[0]:c]]})),1)}
    pageAt((a,b,c)=>H.part([[a,b,c]],0),x+19+Math.sin(flap)*1.2,y-22,.35+Math.sin(flap)*.12,9,11,0);
    // the face
    H.blob([[x-1,y,16.5,13,C.red],[x-3,y+11,17,9.5,C.red,2]],1);
    for(const[a,b,r]of[[-15,-10,5],[-8,-14,5.6],[0,-15,5.8],[8,-13,5.6],[14,-8,5],[17,0,4.4],[-3,-10,3.6],[5,-10,4],[-10,-9,3.4]])H.blob([[x+a,y+b,r,r*.9,C.hair]],1).part([[x+a-1,y+b-1,C.hair[3]],[x+a,y+b-2,C.hair[3]]],0);
    // a beard along the jaw
    for(const[a,b,l,g]of[[-12,17,6,110],[-6,19,7,100],[0,20,8,92],[6,19,7,80],[11,16,6,66]])H.shard(x+a,y+b,l,6,g,C.hair,0);
    const E=EYES[eyes],e1=[x-15,y-5],e2=[x-2,y-5],k={...EK,c:'#8fd0ff'};
    // the mouth, with its tusks, then a big nose over it
    const M=MOUTH[mouth];H.map(M,{k:C.ink,w:C.horn[3],m:'#4a0c1e',r:'#ff7f8c'},x-13,y+(M.length>6?9:11),0);
    if(mouth!=='grin')for(const s of[-12,3])H.shard(x+s+1,y+15,7,4,s<0?-100:-80,C.horn,1);
    if(eyes==='bare'){H.map(E,k,e1[0],e1[1],0).map(E,k,e2[0],e2[1],0)}
    const G=pxSheet(90,80),lens=eyes==='bare'?EYES.empty:E;G.map(lens,k,e1[0],e1[1],0).map(lens,k,e2[0],e2[1],0);G.part([[x-6,y-1,C.steel[2]],[x-5,y-2,C.steel[2]],[x-4,y-2,C.steel[2]],[x-3,y-1,C.steel[2]],...Array.from({length:7},(_,i)=>[x+7+i,y-2,C.steel[1]])],0);
    H.blob([[x-7,y+6,6,4.6,C.red,4]],1).part([[x-11,y+8,C.red[0]],[x-10,y+8,C.red[0]],[x-5,y+8,C.red[0]]],0);
    {const c=Math.cos(rad(ga)),s=Math.sin(rad(ga)),o=[];for(let j=-20;j<=20;j++)for(let i=-24;i<=24;i++){const u=Math.round(x-4+i*c+j*s),v=Math.round(y-1-i*s+j*c),g=G.g[v]&&G.g[v][u];if(g)o.push([x-4+i+gl[0],y-1+j+gl[1],g])}H.part(o,0)}
    // brows like two brooms
    const up={stern:[2,0],flash:[3,-1],down:[1,1],over:[-3,-2],shut:[0,0],wide:[-4,-3],bare:[-3,-1],teary:[-1,-4]}[eyes]||[0,0];for(const[ex,s]of[[e1[0],1],[e2[0],-1]]){const a=s>0?up[1]:up[0],b=s>0?up[0]:up[1];H.limb([ex-1,y-7+a],[ex+9,y-7+b],4,4.6,C.hair,1)}
    if(sweat)for(const[a,b]of[[-19,-2],[-17,8],[14,6]])H.part([[x+a,y+b,'#d6f0ff'],[x+a,y+b+1,'#8fd0ff'],[x+a-1,y+b+2,'#8fd0ff'],[x+a,y+b+2,'#5aa8f0'],[x+a+1,y+b+2,'#5aa8f0']],0);
    return H}

  // the sliding door of a classroom, standing in the snow all by itself
  function door(S,p){const{dy=0,open=0,bulge=0,peek=0,t=0}=p,b=BG_+2-dy,x0=111-bulge,x1=189+bulge,y0=b-82;
    pxPoly(S,[[x0,y0],[x1,y0],[x1,b],[x0,b]],(x,y)=>y<y0+1?C.wood[3]:C.wood[(Math.round(y*.5+x)%9===0)?1:2],1);
    pxPoly(S,[[x0+5,y0+13],[x1-5,y0+13],[x1-5,b],[x0+5,b]],(x,y)=>(x+y)%2&&y<y0+17?'#1c1030':'#0c0818',1);
    if(peek){const D=pxSheet(200,112),k='#2a0e22',e=Math.sin(t*.4)>.96;D.blob([[148,b-44,19,15,[k,k,k,'#4a1428']],[152,b-8,33,30,[k,k,k,'#3c1226']]],0);D.shard(139,b-56,14,8,-108,[k,k,'#4a1428','#6a2030'],0).shard(160,b-57,13,8,-66,[k,k,'#4a1428','#6a2030'],0);S.part(D.g.flatMap((r,j)=>r.flatMap((c,i)=>c&&i>x0+6&&i<x1-6&&j>y0+14&&j<b?[[i,j,c]]:[])),0);
      if(!e)for(const a of[139,152])for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=Math.hypot(i,j);if(d<4.4)S.part([[a+i,b-46+j,d>3.2?C.steel[2]:i+j<-1?'#ffffff':'#ffe9a0']],0)}
      if(peek>1){for(let i=0;i<4;i++){S.blob([[x0+3,b-50+i*6,5.4,3.2,C.red]],1);S.shard(x0-1,b-50+i*6,5,4,180,C.horn,1)}}}
    // two doors that slide over each other
    const panel=(a,sep)=>{const L=x0+5+a,R=L+(x1-x0-10)/2;pxPoly(S,[[L,y0+13],[R,y0+13],[R,b],[L,b]],(x,y)=>C.wood[x<L+1?3:x>R-2?1:2],sep);pxPoly(S,[[L+5,y0+18],[R-5,y0+18],[R-5,y0+44],[L+5,y0+44]],(x,y)=>{const q=Math.round(x-L+(y-y0))%17;return q<3?'#d6ecff':(x+y)%2&&q<8?'#8fb8dc':'#6a94c0'},1);pxPoly(S,[[L+5,y0+50],[R-5,y0+50],[R-5,b-5],[L+5,b-5]],C.wood[1],1)};
    const w=(x1-x0-10)/2;if(open<1)panel(0,1);panel(w*(1-0)-0*open,1);if(open<1&&open>0)panel(w*open,1);if(open>=1)panel(w,1);
    if(open<1)S.blob([[x0+5+w*open+4,y0+50,1.6,3,C.gold]],1);
    pxPoly(S,[[x0-3,y0],[x1+3,y0],[x1+3,y0+13],[x0-3,y0+13]],(x,y)=>y<y0+2?'#ffffff':y<y0+4?C.wood[3]:y>y0+11?C.wood[0]:C.wood[1],1);
    pxPoly(S,[[136,y0+3],[164,y0+3],[164,y0+12],[136,y0+12]],C.shirt[3],1);S.map(['.##.....###.','#..#....#..#','..#.###.###.','.#......#..#','####....###.'],{'#':'#22306a'},144,y0+5,0)}

  const PEN_IN=(h,pa,g=44)=>[h[0]-Math.cos(rad(pa))*-0,h[1]];
  function oniDraw(p){
    const{lean=0,sq=0,head=[0,0],nod=0,near=[-38,-46],far=[27,-29],pa=93,grip=40,ph=0,penOn=1,reg=0,ra=0,feet=[0,0],tie=0,belly=0,pale=0,doorOn=0,off=0,paper=0,point=0,flap=0}=p,S=bossSheet(),G=BG_,X=BX;
    if(off)return S.done();if(doorOn){door(S,p);return clipGround(S,BG_+3).done()}
    const B=bossSheet(),by=G-37+sq,sh=by-14; // the middle of his chest, and his shoulders
    const N=[X+near[0],G+near[1]],F=[X+far[0],G+far[1]];
    const slip=(d,l)=>{const x=X+d,y=G-3-l;B.limb([x+2,G-21+sq*.5],[x+1,y-5],16,13,C.slacks,1);B.limb([x+2,G-19+sq*.5],[x+2,y-6],1.6,1.6,[C.slacks[0],C.slacks[0],C.slacks[0],C.slacks[0]],0);B.blob([[x-4,y,11,4.4,C.shirt]],1).blob([[x-10,y+.4,5.4,3.8,C.cap]],0).part([[x-5,y-3,C.shirt[0]],[x-4,y-3,C.shirt[0]],[x-3,y-2,C.shirt[0]]],0)};
    slip(15,feet[1]);slip(-13,feet[0]);
    const arm=(T,a,h,back)=>{const dx=h[0]-a[0],dy=h[1]-a[1],L=Math.hypot(dx,dy)||1,q=Math.max(1,Math.sqrt(Math.max(0,19*19-L*L/4)))*.85,E=[1,-1].map(g=>[(a[0]+h[0])/2-dy/L*q*g,(a[1]+h[1])/2+dx/L*q*g]),v=e=>(back?e[0]:-e[0])+e[1]*.7,e=v(E[0])>v(E[1])?E[0]:E[1];
      T.limb(a,e,19,16,C.shirt,1).limb(e,[e[0]+(h[0]-e[0])*.22,e[1]+(h[1]-e[1])*.22],16.5,16,C.shirt,0);const r=[e[0]+(h[0]-e[0])*.3,e[1]+(h[1]-e[1])*.3];T.limb(r,h,15,12,C.red,1);for(const u of[.25,.5,.72]){const x=r[0]+(h[0]-r[0])*u,y=r[1]+(h[1]-r[1])*u;T.part([[x-2,y+2,C.red[1]],[x-1,y+3,C.red[1]],[x+2,y,C.red[1]],[x+3,y+1,C.red[1]]],0)}
      return Math.atan2(h[1]-e[1],h[0]-e[0])};
    const fist=(T,h,a,pointing)=>{T.blob([[h[0],h[1],7.4,6.8,C.red]],1);if(pointing){const c=Math.cos(a),s=Math.sin(a);T.limb([h[0]+c*4,h[1]+s*4],[h[0]+c*14,h[1]+s*14],5.4,4.6,C.red,1).shard(h[0]+c*14,h[1]+s*14,5,4,a*180/Math.PI,C.horn,1)}for(const i of[-1,0,1]){const x=h[0]-4.4+(pointing?3:0),y=h[1]+i*4.2;T.blob([[x,y,3.4,2.4,C.red,5]],1).part([[x-3,y,C.horn[2]],[x-4,y,C.horn[1]]],0)}};
    const holdPen=(T,h)=>{const n=[h[0]+Math.cos(rad(pa))*grip,h[1]+Math.sin(rad(pa))*grip];pen(T,n,pa+180)};
    // the arm behind
    const farUp=far[1]<-60;if(farUp){if(ph&&penOn)holdPen(B,F);const a=arm(B,[X+24,sh+2],F,1);fist(B,F,a,0)}
    // the great waistcoat over the shirt
    B.blob([[X+3,sh+3,31,14,C.shirt],[X+2,by+4,31+belly,21,C.shirt,1]],1);
    B.blob([[X+3,sh+4,26,13,C.tweed,2],[X+2,by+5,30+belly,20,C.tweed,3]],0,(x,y,t)=>{const u=x-X+4,v=y-sh+10;if(v<34&&Math.abs(u)<(34-v)*.42)return C.shirt[Math.max(1,t)];const h=(Math.round(x)+(Math.floor(y/3)%2?1:-1)*(Math.round(y)%3)+60)%6;return h===0?C.tweed[Math.max(0,t-1)]:h===3&&t>1?C.tweed[t]:C.tweed[Math.min(t,2)]});
    for(let j=0;j<18;j++){const y=by+7+j,x=X-4+Math.abs(j-9)*.05;B.part([[x,y,C.tweed[0]],[x+1,y,j<2?C.tweed[0]:C.tweed[1]]],0)}
    for(const i of[0,1,2])B.blob([[X-1,by+9+i*5.4,1.9,1.9,C.gold]],1);
    B.limb([X-1,by+14],[X+14,by+18],1.4,1.4,C.gold).limb([X+14,by+18],[X+20,by+13],1.4,1.4,C.gold); // a watch chain
    pxPoly(B,[[X+14,by+1],[X+25,by],[X+25,by+3],[X+14,by+4]],C.tweed[0],0);for(const[i,c]of[[0,'#ffffff'],[3,'#ff9ab8'],[6,'#ffe27a']])B.limb([X+17+i,by+1],[X+17+i,by-3],2,2,[c,c,c,c],1); // chalk in his pocket
    // the belt of tiger skin
    pxPoly(B,[[X-25,by+20],[X+28,by+20],[X+27,by+26],[X-23,by+26]],(x,y)=>{const q=(Math.round(x)+60)%8;return q<2||q===2&&y<by+22?C.ink:C.tiger[y<by+21?3:x>X+16?1:2]},1);B.map(['gggggg','g....g','g....g','gggggg'],{g:C.steel[3]},X-5,by+21,1);
    // the tie, striped like the belt
    {const tx=X-5,ty=sh+1,o=[];for(let j=0;j<24;j++){const u=j/24,w=j<4?3.2-j*.4:j<18?1.8+j*.16:4.6-(j-18)*.8,cx=tx+tie*u*u*20+Math.sin(u*3)*.8,cy=ty+j-Math.abs(tie)*u*u*12;for(let a=-w;a<=w;a++){const q=(j+Math.round(a*.8)+40)%6;o.push([cx+a,cy,q<2?C.ink:C.tiger[a<-w*.4?3:a<w*.4?2:1]])}}B.part(o,1)}
    if(!farUp){if(ph&&penOn)holdPen(B,F);if(!reg){register(B,X+30,by+4,-78+ra,0);const a=arm(B,[X+27,sh+3],F,1);fist(B,F,a,0)}else if(reg===2){const a=arm(B,[X+27,sh+3],F,1);register(B,F[0]-6,F[1]-9,ra,0);fist(B,F,a,0)}}
    const front=near[0]>-31;if(!front){if(paper)pageAt((x,y,q)=>B.part([[x,y,q]],0),N[0]-3,N[1]-13,-.08,18,22,3);if(!ph&&penOn)holdPen(B,N);const a=arm(B,[X-22,sh+3],N,0);fist(B,N,a,point)}
    // the head sits low, in front of his shoulders
    const hx=HX_+head[0],hy=HY+head[1]+sq,H=headOf(p),c=Math.cos(rad(nod)),s=Math.sin(rad(nod)),o=[];for(let j=-50;j<=42;j++)for(let i=-42;i<=44;i++){const u=Math.round(45+i*c+j*s),v=Math.round(58-i*s+j*c),g=H.g[v]&&H.g[v][u];if(g)o.push([Math.round(hx)+i,Math.round(hy)+14+j,g])}B.part(o,1);
    if(reg===1){register(B,F[0]-17,F[1]-1,ra-3,1);const a=arm(B,[X+27,sh+3],F,1);fist(B,F,a,0)}
    if(front){if(!ph&&penOn)holdPen(B,N);const a=arm(B,[X-22,sh+3],N,0);fist(B,N,a,point)}
    if(pale>0){const y1=2+pale*98,m={};C.red.forEach((q,i)=>m[q]=C.pale[i]);for(let y=0;y<112;y++)for(let x=0;x<200;x++){const q=m[B.g[y][x]];if(q&&y<y1-((x+y)%2?3:0))B.g[y][x]=q}}
    S.lay(B,lean,X,G);return clipGround(S).done();
  }

  // ---- moves
  const O0={dx:0,y:0,lean:0,sq:0,head:[0,0],nod:0,near:[-38,-46],far:[27,-29],pa:93,grip:40,ph:0,penOn:1,reg:0,ra:0,feet:[0,0],tie:0,belly:0,pale:0,doorOn:0,off:0,paper:0,point:0,flap:0,eyes:'stern',mouth:'frown',gl:[0,0],ga:0,sweat:0,dy:0,open:0,bulge:0,peek:0,t:0};
  const HIT={dx:6,lean:9,nod:13,head:[5,-3],eyes:'bare',mouth:'roar',gl:[-7,-17],ga:-24,near:[-44,-62],pa:128,far:[34,-40],tie:-.8,ra:20};
  const ESC=[5,8,12,14,6,16,11,18],D={doorOn:1};
  MONSTERS.onisensei=boss4(oniDraw,O0,{
    // a classroom door drops into the snow. It slides open: two round lenses in the dark. He does not fit through it. He comes through it
    arrive:[[(k,u)=>({...D,dy:112*(1-u*u)}),6],[{...D},7],[(k)=>({...D,open:Math.min(1,(k+1)/2),peek:1,t:0}),10],[k=>({...D,open:1,peek:2,t:0}),5],[k=>({...D,open:1,peek:2,bulge:k%2?3:1,t:0}),7],[{eyes:'flash',mouth:'roar',near:[-48,-66],pa:-62,grip:24,far:[34,-44],lean:-4,sq:-2,belly:2,tie:.5,nod:-4},4,2,'back'],[k=>({eyes:'flash',mouth:'roar',near:[-48,-66+wob(k,.6)],pa:-62,grip:24,far:[34,-44],lean:-4,sq:-1,belly:2,tie:.4}),8],
      [{eyes:'shut',mouth:'frown',near:[-30,-50],pa:96,grip:40,nod:4},7,4],[{eyes:'flash',mouth:'frown',near:[-30,-54],pa:96,grip:40,nod:-3},5,2],[{},4,4]],
    // tap, tap, tap goes the pen. He looks the student up in the register, looks over his glasses, and shakes his head
    idle:[[(k,u)=>{const b=Math.sin(u*TAU_*3),tap=k<21&&k%7<3?3-k%7:0,r=k>=26&&k<58,over=k>=38&&k<54;return{near:[-38,-46-tap*2.2],sq:b*.7+.7,belly:b*.8,flap:k*.35,reg:r?1:0,far:r?[10,-24]:[27,-29],ra:r?wob(k>>3,1):0,eyes:over?'over':r?'down':k===10||k===11||k===66||k===67?'shut':'stern',nod:r&&!over?7:k>=42&&k<52?[0,-5,0,5][(k>>1)%4]:0,head:over?[-2,1]:r?[0,2]:[0,b*.6],mouth:over&&k>42?'small':'frown',gl:over?[-1,3]:[0,0],tie:Math.sin(u*TAU_*2)*.06}},74,1]],
    // two strokes in the air: wrong! Then he hits the cross with the register and it flies
    cross:[[{near:[-33,-59],pa:-72,grip:27,lean:6,nod:4,eyes:'flash',mouth:'grin',far:[33,-34],sq:-1},8,5],[k=>({near:[-33,-60+wob(k,.7)],pa:-73,grip:27,lean:7,nod:4,eyes:'flash',mouth:'grin',far:[33,-34]}),4],[{near:[-62,-38],pa:122,grip:26,lean:-9,nod:-5,eyes:'stern',mouth:'roar',sq:3,tie:.4},2,2,'in'],[{near:[-61,-37],pa:124,grip:26,lean:-8,nod:-4,eyes:'stern',mouth:'roar',sq:3},4],
      [{near:[-58,-60],pa:-104,grip:26,lean:-2,eyes:'flash',mouth:'grin'},5,4],[{near:[-43,-42],pa:74,grip:26,lean:-5,nod:-3,eyes:'stern',mouth:'roar',sq:4,tie:-.4},2,2,'in'],[{near:[-42,-41],pa:72,grip:26,lean:-4,nod:-3,eyes:'stern',mouth:'grin',sq:3},5],
      [{reg:2,ra:-30,far:[40,-62],near:[-34,-40],pa:100,lean:12,nod:4,eyes:'flash',mouth:'grin',head:[2,0]},5,4],[{reg:2,ra:20,far:[-46,-50],near:[-34,-36],pa:100,lean:-13,nod:-5,eyes:'stern',mouth:'roar',tie:.8,feet:[0,6]},2,1],[{reg:2,ra:24,far:[-44,-48],near:[-34,-36],pa:100,lean:-11,nod:-4,eyes:'stern',mouth:'grin'},8,3],[{},7,6]],
    // the homework of forty classes comes down from the sky in piles. One finger is enough
    papers:[[{near:[-14,-40],far:[2,-42],ph:0,pa:86,eyes:'flash',mouth:'grin',sq:2},4,3],[k=>({ph:1,near:[-34,-58],point:0,far:[34,-52],pa:-68,grip:22,reg:0,eyes:'over',mouth:'grin',nod:[0,3,1,-1][k%4],sq:k%4<1?3:0,lean:4}),16,2],[k=>({ph:1,near:[-30,-50],point:1,far:[34,-52],pa:-68,grip:22,lean:7+Math.sin(k*.6)*1.5,eyes:'flash',mouth:'grin',belly:1.5}),8,3],
      [{ph:1,near:[-51,-48],point:1,far:[36,-50],pa:-66,grip:22,lean:-7,eyes:'stern',mouth:'grin',nod:-4},2,2,'in'],[k=>({ph:1,near:[-50,-48],point:1,far:[36,-50],pa:-66,grip:22,lean:-6,eyes:k<9?'wide':'shut',mouth:k<9?'small':'roar',nod:-2,sq:k>9?k%2:0}),18],[{near:[-14,-40],far:[2,-42],ph:0,pa:86,eyes:'shut',mouth:'frown'},4,3],[{},5,4]],
    hurt:[[HIT,6,1],[{lean:-3,nod:-6,eyes:'bare',mouth:'wavy',gl:[-2,8],ga:12,near:[-36,-42],sq:3},5,3],[{},4,3]],
    // he holds up the test. He looks again. He goes white from the horns down. Then he puts it right, bows and backs out
    escape:[[HIT,ESC[0],1],[k=>({eyes:'bare',mouth:'wavy',gl:[0,9],ga:10,nod:wob(k>>2,4),sq:2,near:[-30,-44],penOn:1}),ESC[1],3],[k=>({ph:1,far:[36,-50],pa:-66,grip:22,near:[-46,-43],paper:1,eyes:k<8?'down':'over',mouth:k<8?'frown':'small',nod:k<8?6:3}),ESC[2],3],
      [(k,u)=>({ph:1,far:[36,-50],pa:-66,grip:22,near:[-46+wob(k,k>3?.6:0),-43],paper:1,eyes:'wide',mouth:'gasp',nod:-3,pale:Math.min(1,k/10),sweat:k>5?1:0,sq:-2,belly:-1}),ESC[3],1],[k=>({near:[-34,-30],far:[-6,-30],pa:92,ph:0,eyes:'teary',mouth:'wavy',pale:1,sweat:1,sq:3,nod:wob(k,2)}),ESC[4],3],
      [(k,u)=>({near:[-54+Math.cos(k*.95)*9,-60+Math.sin(k*.95)*8],pa:-140,grip:30,eyes:'shut',mouth:'small',pale:1,sweat:1,lean:-3}),ESC[5],2],[k=>({near:[-40,-22],pa:-50,grip:20,lean:-15,nod:-28,head:[-9,15],eyes:'shut',mouth:'small',pale:1,sweat:1,sq:7,tie:-.3}),ESC[6],4],
      [(k,u)=>({near:[-36,-30],pa:-50,grip:20,lean:-10,nod:k%6<3?-26:-10,head:[-7,k%6<3?14:7],eyes:'shut',mouth:'small',pale:1,sweat:1,sq:5,dx:120*u**1.3,y:Math.abs(Math.sin(k*1.05))*4,feet:k%6<3?[5,0]:[0,5]}),ESC[7]],[{off:1,dx:130},2]]
  },{hits:{cross:38,papers:38},shake:{arrive:34,cross:38,papers:37},gone:98});

  // ---- what the moves throw about: red ink, homework, bits of door, a flower for good work
  const PAPER=['#7f8cb4','#c9d4ec','#f4f7fd','#ffffff'],WOOD=C.wood;
  const stroke=(p,a,b,w,u0,u1,seed,wet=1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;for(const pass of[0,1])for(let i=Math.floor(L*u0);i<=L*u1;i+=.5){const u=i/L,W=w*(u<.12?.6+u*3.3:u>.8?1-(u-.8)*2.6:1)+Math.sin(i*.9+seed)*.5;for(let d=-W-1;d<=W+1;d+=.5){const X=a[0]+(b[0]-a[0])*u+nx*d,Y=a[1]+(b[1]-a[1])*u+ny*d;if(Math.abs(d)>W){if(!pass)p(X,Y,'#4a0818')}else if(pass&&!(u>.72&&fxRand(Math.floor(d*1.5)+9,seed)<(u-.72)*2.6))p(X,Y,INK[d<-W*.45?2:d<W*.4?1:d<W*.75?1:0])}}
    if(wet)for(let i=0;i<4;i++){const u=.25+i*.19;if(u<u1&&u>u0){const l=wet*(1+fxRand(i,seed)*2);for(let q=0;q<l;q++){p(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+w+q,INK[1])}}}};
  const cross=(p,x,y,r,w,o={})=>{const{a=1,b=1,wet=0,flat=1}=o;stroke(p,[x+r*flat,y-r],[x-r*flat,y+r],w,0,a,1,wet);if(b>0)stroke(p,[x-r*flat,y-r],[x+r*flat,y+r],w,0,b,5,wet)};
  // a pile of homework: n sheets, each a little out of line, bending as it leans
  const pile=(p,x,y,h,bend,seed)=>{for(let j=0;j<h;j++){const u=(y-BG_)/-1,H=u+j,X=x+Math.round(fxRand(Math.floor(H/2),seed)*3-1.5)+bend(H),Y=BG_-H,w=12+Math.round(fxRand(Math.floor(H/2),seed+1)*3),mark=fxRand(Math.floor(H/2),seed+2);for(let i=-w-1;i<=w+1;i++)p(X+i,Y-Math.round(i*(bend(H+1)-bend(H))*.8),Math.abs(i)>w?'#4a5684':H%2?(i>w-4?PAPER[1]:PAPER[3]):mark>.86&&i>-8&&i<-2?INK[1]:PAPER[1])}};
  BOSS_FX.onisensei=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=BX;
    const flash=(t,X,Y)=>{glint(p,t,X,Y,5,BC.snow);glint(p,t-1,X+13,Y+1,4,BC.snow)};
    if(mv==='arrive'){for(const X of[114,150,186])puff(p,k-6,X,GY,10,BC.snow,X);ring(p,k-6,x,GY+2,24,70,BC.snow,.22,9);const s=k-14;if(s>=0&&s<6)for(let i=0;i<5;i++)for(let q=0;q<8-s;q++)p(108-s*2-q-i%2*4,24+i*13,'#ffffff');
      const b=k-35;if(b>=0&&b<26){star(p,b,x-6,44,26,BC.gold);for(let i=0;i<16;i++){const a=fxRand(i,2)*TAU_,v=2.4+fxRand(i,3)*4.2,X=x+(fxRand(i,4)-.5)*66+Math.cos(a)*v*b,Y=50+(fxRand(i,5)-.5)*60+Math.sin(a)*v*b*.7-b*2.2+b*b*.26;if(Y>GY+4||X<2||X>198)continue;const r=b*.5+i,l=5+fxRand(i,6)*9,c=Math.cos(r),q=Math.sin(r);for(let d=-l;d<=l;d+=.6)for(let e=-1.6;e<=1.6;e+=.6)p(X+c*d-q*e,Y+q*d+c*e,i%5===0?'#a9cdf0':WOOD[e<-.6?3:e<.7?2:0])}}
      for(const X of[118,182])puff(p,b,X,GY,13,BC.snow,X);ring(p,b,x,GY+2,20,84,BC.snow,.22,10);flash(k-53,133,34)}
    if(mv==='idle'){const q=k%74;for(const t of[3,10,17]){if(q>=t&&q<t+5){const s=q-t;for(let i=0;i<4;i++){const a=-2.8+i*.8;p(110+Math.cos(a)*(3+s*2),GY-1+Math.sin(a)*(2+s*1.4),i%2?INK[2]:INK[1])}}}if(q<26||q>58)for(let i=-3;i<=3;i++)for(let j=0;j<2;j++)if(Math.abs(i)+j<4)p(110+i,GY+1+j,INK[1]);puff(p,q-58,150,60,5,PAPER,3);if(q>=40&&q<46)glint(p,q-40,130,34,3,BC.snow)}
    if(mv==='cross'){flash(k-7,139,32);glint(p,k-9,137,8,5,BC.snow);const cx=86,cy=48,r=26;
      if(k>=12&&k<14)for(let i=0;i<4;i++)for(let q=0;q<26;q++)p(118-q-i*3,18+q+i*6,q<9?'#ffffff':'#ffb0b0');
      if(k>=12&&k<35){const j=k===13||k===24?1:0;cross(p,cx+j,cy+j,r,4.6,{a:Math.min(1,(k-11)/2),b:k<23?0:Math.min(1,(k-22)/2),wet:Math.min(6,(k-13)*.4)})}
      bits(p,k-13,cx-r,cy+r,14,INK,{sp:3,up:1,seed:3});bits(p,k-24,cx+r,cy+r,14,INK,{sp:3,up:1,seed:4});star(p,k-24,cx,cy,12,INK);
      star(p,k-35,cx+18,cy,17,BC.gold);if(k>=35&&k<38){const u=(k-34)/4,X=cx-u*(cx-HX-4),Y=cy+u*14;for(let i=0;i<7;i++)for(let q=0;q<20;q++)p(X+24+q+i%3*4,Y-24+i*8,q<7?'#ffffff':'#ff9aa0');cross(p,X,Y,r*(1-.12*u),4.6,{flat:1-.45*Math.sin(u*3.14),wet:4})}
      const s=k-38;star(p,s,HX+4,GY-26,20,['#7a0f28','#ff5466','#ffc0bc','#ffffff']);bits(p,s,HX+4,GY-26,34,INK,{sp:4.6,up:2,seed:6,life:15});ring(p,s,HX+4,GY+2,10,56,INK,.24,9);if(s>=0&&s<17){const sq=s<3?1.18:1,f=s>9?(s-9)/8:0;const q=(a,b,c)=>{if(fxRand(Math.round(a)*7+Math.round(b)*13,4)>f*1.2)p(a,b,c)};cross(q,HX+4,GY-27+Math.max(0,s-4)*.35,21*sq,4,{wet:s*.7})}}
    if(mv==='papers'){const T0=[8,12,16,20],px=93,push=30,s=k-push;
      const bend=H=>s<0?Math.sin(k*.42)*(k>20?1:.3)*(H/84)**2*5:-78*Math.min(1,s/7)**2*(H/84)**1.35;
      if(k<37)for(let i=0;i<4;i++){const u=(k-T0[i]+4)/4;if(u<=0)continue;const base=i*21,y=u<1?base+(1-u)*(120-base):base;if(s<0||u>=1){const sag=s>=0?Math.min(1,s/7)**2:0;for(let j=0;j<21;j++){const H=y+j,X=px+Math.round(fxRand((base+j)>>1,3)*3-1.5)+bend(H),Y=BG_-H*(1-sag*(.25+H*.006)),w=13+Math.round(fxRand((base+j)>>1,4)*2),mark=fxRand((base+j)>>1,5),tilt=s>=0?-sag*(H/84)*.9:0;for(let q=-w-1;q<=w+1;q++)p(X+q,Y-Math.round(q*tilt),Math.abs(q)>w||j===0&&i===0?'#4a5684':(base+j)%2?(q>w-4?PAPER[1]:PAPER[3]):mark>.82&&q>-9&&q<-3?INK[1]:PAPER[1])}}
        puff(p,k-T0[i],px-14,GY-base,6,PAPER,i);puff(p,k-T0[i],px+14,GY-base,6,PAPER,i+4)}
      star(p,s,106,46,8,BC.gold);
      const a=k-36;if(a>=0){ // the avalanche rolls over the student and piles up
        const sink=a>16?(a-16)/9:0;for(let i=0;i<44;i++){const go=fxRand(i,1)*5,u=Math.min(1,(a-go)/5);if(a<go)continue;const X0=92-fxRand(i,2)*60,X1=HX+34-fxRand(i,3)*76,Y0=10+fxRand(i,4)*60,top=Math.max(0,30-Math.abs(X1-HX-2)*.7),Y1=GY+1-fxRand(i,5)*top;const X=X0+(X1-X0)*u,Y=Y0+(Y1-Y0)*u*u;if(sink&&fxRand(i,6)<sink*1.1){const v=(sink-fxRand(i,6)/1.1)*9;if(v<9&&i%2)pageAt(p,X-v*v*.9,Y-v*2.4+Math.sin(v+i)*3,i+v*.5,9,7,i);continue}pageAt(p,X,Y,u<1?i+a*.6:(fxRand(i,7)-.5)*.9,10,8,i)}
        puff(p,a,HX+22,GY,14,PAPER,3);puff(p,a-1,HX-10,GY,13,PAPER,5);puff(p,a-2,HX+40,GY-4,10,PAPER,7);star(p,a-2,HX+4,GY-28,16,BC.snow);
        for(let i=0;i<12;i++){const u=(a-1-fxRand(i,8)*5)/26;if(u<0||u>1)continue;pageAt(p,20+fxRand(i,9)*90+Math.sin(u*9+i)*8,8+fxRand(i,10)*18+u*76,Math.sin(u*9+i)*.8,8,Math.abs(Math.cos(u*8+i))*6+2,i)}}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){bits(p,k,x-26,GY-54,14,INK,{sp:3,seed:2});for(let i=0;i<4;i++){const u=k-i;if(u>=0&&u<18)pageAt(p,x+8+i*9+Math.sin(u*.5+i)*5,30-Math.sin(Math.min(1,u/9)*1.57)*16+Math.max(0,u-6)*2.2,Math.sin(u*.5+i),8,6,i)}}
    if(mv==='escape'){const at=i=>ESC.slice(0,i).reduce((a,b)=>a+b,0),e=k-at(3);if(e>=0&&e<11)for(const X of[106,113])for(let j=-1;j<=11;j++)for(let i=-1;i<=3;i++){const o=(a,b)=>a>=0&&a<=2&&(b>=0&&b<=6||b>=8&&b<=10),Y=5+j-(e<2?2-e:0);if(o(i,j))p(X+i-(j>4?0:0),Y,i?'#ffd348':'#fff6c8');else if(o(i-1,j)||o(i+1,j)||o(i,j-1)||o(i,j+1))p(X+i,Y,C.ink)}
      const w=k-at(5);if(w>=0){ // a red flower with a curl in the middle: very well done
        const X=HX+3,Y=24,n=Math.min(1,(w-1)/14),fade=w>30?(w-30)/8:0,o=[];for(let i=0;i<150;i++){const u=i/150,a=u*TAU_*2.25-1.57,r=1+u*9.5;o.push([X+Math.cos(a)*r,Y+Math.sin(a)*r*.95])}for(let i=0;i<=190;i++){const a=i/190*TAU_+0,r=12.5+Math.abs(Math.sin(a*4))*5.4;o.push([X+Math.cos(a)*r,Y+Math.sin(a)*r*.95])}
        const m=Math.floor(o.length*Math.max(0,n));if(fade<1){for(let i=0;i<m;i++)if(fxRand(i>>2,3)>=fade)for(let a=-1;a<=2;a++)for(let b=-1;b<=2;b++)p(o[i][0]+a,o[i][1]+b,'#5a0a1e');for(let i=0;i<m;i++)if(fxRand(i>>2,3)>=fade){p(o[i][0],o[i][1],INK[2]);p(o[i][0]+1,o[i][1],INK[1]);p(o[i][0],o[i][1]+1,INK[1]);p(o[i][0]+1,o[i][1]+1,INK[1])}
          if(n<1&&m)glint(p,2,o[m-1][0],o[m-1][1],2,BC.gold)}
        for(let i=0;i<4;i++)glint(p,w-15-i*3,X+[-20,19,-14,16][i],Y+[-12,-8,14,12][i],4)}
      const g=k-at(7);for(let i=0;i<6;i++)puff(p,g-i*3,x-14+i*i*3,GY,6,BC.snow,i)}
  };
}
if(typeof module!=='undefined')module.exports={};
