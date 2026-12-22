'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The tanuki boss: he owns half the shops in town, and has written down exactly who owes him what. His belly is the best drum
// in the prefecture. He can turn into anything at all, as long as nobody looks at the tail.
{
  const C={fur:['#4a2a3a','#80493f','#b5734c','#e2ad72'],dark:['#24162c','#3a2438','#573a48','#7d5a62'],cream:['#b78f82','#e6c69f','#fbecca','#fffdf4'],straw:['#8a5a30','#c9923f','#f0c766','#fff2b8'],navy:['#141b48','#233173','#3a4fa6','#7088d8'],
    gourd:['#8a4320','#cf7726','#f7ab40','#ffdf94'],leaf:['#1f5a3a','#3a8a48','#6cc05a','#b8ea88'],red:['#7c1f35','#c2353f','#ee5f50','#ffa88a'],white:['#a9b0d0','#d8def0','#f6f8ff','#ffffff'],iron:['#1b1a38','#33355e','#565d8e','#97a6d0'],
    steel:['#4a4f7c','#8790ba','#c9d2ea','#ffffff'],gold:['#8a5218','#d2902a','#ffcb4a','#fff3b0'],smoke:['#a49ac8','#cfc8e8','#efeafa','#ffffff'],ale:['#e0a03a','#ffd86a','#fff0b0','#ffffff'],ink:'#140c1e',mouth:'#5a1430',tongue:'#f0708a'};
  const X0=150,K=[C.ink,C.ink,C.ink,C.ink];
  const EYES={on:[['llllll','wkkwww','wkkwww','.wwww.'],0],wide:[['.wwww.','wwwwww','wkkwww','wkkwww','wwwwww','.wwww.'],0],look:[['llllll','wwwwww','wkkwww','.kkww.'],0],up:[['.wkkw.','wwkkww','wwwwww','.wwww.'],0],shut:[['c....c','.cccc.'],0],happy:[['..cc..','.c..c.','c....c'],0],
    hurt:[['c...c.','.c.c..','..c...','.c.c..','c...c.'],0],angry:[['ll....','wlll..','wkkwll','.wwww.'],1],coin:[['g...g.','.g.g..','ggggg.','..g...','ggggg.','..g...'],0]};
  const MOUTH={smirk:['k.........','.k......kk','..kkkkkkw.','.......w..'],grin:['kkkkkkkkkk','kwwkwwkwwk','kwwkwwkwwk','.kkkkkkkk.'],laugh:['.kkkkkkkk.','kwwwwwwwwk','kmmmmmmmmk','kmmttttmmk','.kmttttmk.','..kkkkkk..'],o:['..kkk.','.kmmmk','.kmmmk','..kkk.'],wavy:['.kk..kk..','k..kk..kk'],flat:['kkkkkkk']};
  const KEYS={k:C.ink,w:'#ffffff',l:C.dark[0],c:C.cream[2],g:C.gold[2],m:C.mouth,t:C.tongue};
  // two eyes in their dark patches: this is how you know it is him, whatever he has turned into
  const face=(T,x,y,eyes,z=1,gap=15)=>{T.blob([[x-gap/2-1,y+1,6.6*z,6.2*z,C.dark],[x-gap/2-4*z,y+4*z,5*z,4.6*z,C.dark]],1).blob([[x+gap/2+1,y+1,6.8*z,6.2*z,C.dark],[x+gap/2+5*z,y+4*z,5*z,4.6*z,C.dark]],1);const[m,flip]=EYES[eyes],h=Math.round(m.length/2);T.map(m,KEYS,Math.round(x-gap/2)-4,Math.round(y+1)-h).map(flip?['....ll','..lllw','llwkkw','.wwww.']:m,KEYS,Math.round(x+gap/2)-2,Math.round(y+1)-h)};
  const tail=(T,x,y,s,a,wag)=>{const L=[];let X=x,Y=y,q=a;for(let i=0;i<11;i++){const t=i/10,r=(3.4+Math.sin(Math.min(1,t*1.15)*2.75)*6.2)*s;L.push([X,Y,r,r,Math.floor(i/2)%2&&i<9||i>8?C.dark:C.fur,i*.8]);X+=Math.cos(rad(q))*4.1*s;Y+=Math.sin(rad(q))*4.1*s;q+=-9+wag*(1+t*2)}T.blob(L,1)};
  const ear=(T,x,y,s=1)=>T.blob([[x,y,5.6*s,5.6*s,C.fur]],1).blob([[x,y+1,3.2*s,3.4*s,C.dark]],0);
  const leafOn=(T,x,y,a=0)=>{T.shard(x-7*Math.cos(rad(a)),y-7*Math.sin(rad(a)),15,9,a,C.leaf,1);const o=[];for(let i=-5;i<7;i++)o.push([x+i*Math.cos(rad(a)),y+i*Math.sin(rad(a)),C.leaf[0]]);T.part(o,0);T.limb([x-6*Math.cos(rad(a)),y-6*Math.sin(rad(a))],[x-10*Math.cos(rad(a)),y-10*Math.sin(rad(a))-1],1.6,1.4,C.leaf,1)};
  const hatDisc=(T,x,y,rx,ry)=>T.blob([[x,y,rx,ry,C.straw]],1,(a,b,t)=>{const u=(a-x)/rx,v=(b-y)/ry,d=Math.hypot(u,v),q=Math.atan2(v,u)*180/Math.PI;return d>.9?C.straw[t>1?2:1]:Math.abs((d*5.2)%1)<.2?C.straw[Math.max(0,t-1)]:((q+360)%20)<4&&d>.3?C.straw[Math.max(0,t-1)]:null});
  const FONT={H:['#.#','#.#','###','#.#','#.#'],O:['###','#.#','#.#','#.#','###'],T:['###','.#.','.#.','.#.','.#.']};
  // ---- what he turns into, none of it quite right
  function vending(T,X,G,p){
    const{eyes,wag,sq}=p,w=23+sq*.5,h=66-sq,t=G-h,box=(a,b,c,d,f,sep)=>pxPoly(T,[[X+a,t+b],[X+c,t+b],[X+c,t+d],[X+a,t+d]],f,sep);
    tail(T,X+w-4,G-14,1.05,-18,wag);ear(T,X-13,t-2,1.15);ear(T,X+12,t-2,1.15);T.blob([[X-12,G-1,8,3.6,C.dark],[X+10,G-1,8,3.6,C.dark]],1);
    box(-w,0,w+4,h-2,(a,b)=>a>X+w?C.red[0]:b<t+2?C.red[3]:a<X-w+3?C.red[3]:a>X+w-3?C.red[1]:C.red[2],1);
    box(-w+4,3,w-3,9,(a,b)=>C.white[b<t+5?3:2],1);['H','O','T'].forEach((c,i)=>T.map(FONT[c],{'#':C.red[1]},Math.round(X-7+i*5),Math.round(t+3)));
    box(-w+4,12,w-3,41,(a,b)=>a+b<X+t-4?'#7fa8e0':'#26305e',1);
    const cans=[C.red,C.navy,C.gold,C.leaf,C.gourd,C.white];for(let r=0;r<2;r++)for(let i=0;i<6;i++){const cx=Math.round(X-w+8+i*6.2),cy=Math.round(t+(r?33:26)+(r?0:0)),R=cans[(i+r*2)%6];if(r===0)continue;T.map(['abbc','abbc','wbbw','abbc','abbc'],{a:R[3],b:R[2],c:R[1],w:'#ffffff'},cx-2,cy)}
    for(let i=0;i<6;i++)T.part([[X-w+7+i*6.2,t+39,i%2?'#7fe0ff':C.red[2]],[X-w+8+i*6.2,t+39,i%2?'#7fe0ff':C.red[2]]]);
    face(T,X-3,t+20,eyes,1.05,17);T.blob([[X-5,t+26,3,2.2,K]],0).part([[X-6,t+25,'#ffffff']]);
    box(w-9,43,w-4,50,(a,b)=>C.steel[b<t+45?3:2],1);T.part([0,1,2,3].map(i=>[X+w-7,t+45+i,C.ink]));
    box(-w+5,51,w-6,62,(a,b)=>b<t+53?C.iron[3]:C.iron[(b-t)%4<1?0:1],1);T.map(['k........k','.kkkkkkkk.'],KEYS,Math.round(X-8),Math.round(t+45));
    return T}
  function kettle(T,X,G,p){const{eyes,wag,sq}=p,cy=G-20+sq*.5;tail(T,X+18,G-14,.85,-24,wag);for(const d of[-13,-4,7,15])T.limb([X+d,G-10],[X+d-1,G-2],6,6,C.dark,1);
    T.limb([X-18,cy+2],[X-30,cy-9],8,5,C.iron,1);T.blob([[X-31,cy-10,3.2,3,C.iron]],1);T.blob([[X,cy,22+sq,15-sq*.5,C.iron]],1,(a,b,t)=>(Math.round(a)%4===0&&Math.round(b)%4===0&&b<cy+3&&t>0)?C.iron[Math.min(3,t+1)]:null);T.blob([[X,cy-13,10,4,C.iron]],1).blob([[X,cy-18,3,3,C.gold]],1);ear(T,X-11,cy-14,.95);ear(T,X+12,cy-14,.95);
    const o=[];for(let a=200;a<=340;a+=1.5)for(const d of[0,1,2])o.push([X+Math.cos(rad(a))*(20-d),cy-8+Math.sin(rad(a))*(26-d),C.iron[d?2:3]]);T.part(o,1);face(T,X-4,cy-1,eyes,.95,16);T.blob([[X-6,cy+6,2.6,2,C.gold]],0);T.map(MOUTH.wavy,KEYS,X-10,cy+9);return T}
  function post(T,X,G,p){const{eyes,wag,sq}=p,h=54-sq,t=G-h;tail(T,X+13,G-12,.95,-20,wag);for(const d of[-7,6])T.blob([[X+d,G-2,6,3.4,C.dark]],1);ear(T,X-11,t+4,1);ear(T,X+11,t+4,1);
    const o=[];for(let y=t+7;y<G-4;y++)for(let x=-15-sq*.4;x<=15+sq*.4;x++){const u=x/(15+sq*.4);o.push([X+x,y,C.red[u<-.75?2:u<-.35?3:u<.35?2:u<.78?1:0]])}T.part(o,1);T.blob([[X,t+8,17,7,C.red]],1);pxPoly(T,[[X-17,t+9],[X+17,t+9],[X+17,t+12],[X-17,t+12]],a=>C.red[a<X-6?3:a<X+6?2:0],1);
    face(T,X-3,t+20,eyes,.95,14);T.blob([[X-5,t+26,2.6,2,K]],0);pxPoly(T,[[X-11,t+30],[X+8,t+30],[X+8,t+33],[X-11,t+33]],C.ink,0);T.map(['wwwwwwwww','.........','wwwwwwwww','....w....','....w....','....w....'],{w:'#ffffff'},Math.round(X-6),Math.round(t+37));return T}
  function tiny(T,X,G,p){const{ph,hatY,eyes,wag}=p,l=Math.sin(ph),hy=G-14; // and what is left when it all goes wrong
    tail(T,X-9,G-7,.5,196,-wag*.6-8);for(const[d,s]of[[-3,1],[4,-1]])T.limb([X+d,G-6],[X+d+l*s*3.5,G-2-Math.max(0,l*s)*2],4,4,C.dark,1);T.blob([[X,G-8,8,6,C.fur]],1);T.blob([[X+1,G-6,5,4,C.cream]],0);ear(T,X-5,hy-6,.6);ear(T,X+7,hy-6,.6);T.blob([[X+1,hy,9,7,C.fur]],1);
    T.blob([[X-3,hy,3.4,3.2,C.dark],[X+6,hy,3.4,3.2,C.dark]],0);const m=eyes==='wide'?['ww','kw','ww']:eyes==='shut'?['cc']:['wk','wk'];T.map(m,KEYS,X-4,hy-1).map(m,KEYS,X+5,hy-1);T.blob([[X+2,hy+3,3.4,2.4,C.cream]],0).part([[X+2,hy+2,C.ink],[X+3,hy+2,C.ink]]);
    if(hatY<90){const y=hy-8-hatY;pxPoly(T,[[X-24,y+4],[X-13,y-5],[X+1,y-13],[X+15,y-5],[X+26,y+4],[X+14,y+6],[X-12,y+6]],(a,b)=>{const u=(a-X-1)/28,v=(b-y+13)/20;return Math.abs(((u/(v+.12))*4)%1)<.16?C.straw[1]:((v*6)%1)<.22?C.straw[1]:C.straw[u<-.1?3:u<.45?2:1]},1)}return T}
  function tanuki(p){
    const{form,ox,rise,sq,rot,lean,fat,rip,rx,hx,hy,ha,eyes,mouth,al,ar,book,gourd,wag,leaf,hat,ho,feet,page,gone}=p,S=bossSheet();if(gone)return S.done();const X=X0+ox,G=BG_-rise;
    if(form!=='self'){const T=bossSheet();({vending,kettle,post,tiny})[form](T,X,G,p);if(rot)S.lay(T,rot,X,G-(form==='vending'?33:24),0);else S.g=T.g;const D=rot?S:T;return clipGround(D).done()}
    const B=bossSheet(),bx=X-5,by=G-35+sq*.6,bw=31+fat+sq*.7,bh=25+fat*.7-sq*.7;
    tail(S,X+27,G-13,1.3,-26,wag);
    for(const[d,l]of[[17,feet[1]],[-17,feet[0]]]){S.limb([X+d,G-14],[X+d-1,G-5-l],15,13,C.dark,1);S.blob([[X+d-4,G-3-l,11,4.6,C.dark]],1);S.part(Array.from({length:19},(_,i)=>[X+d-14+i,G+1-l,i%3?C.straw[2]:C.straw[1]]));S.limb([X+d-6,G-6-l],[X+d-3,G-1-l],2,2,C.straw,0)}
    const HX_=X-6+hx,HY_=G-64+hy+sq*.8,H=bossSheet();
    if(hat)hatDisc(B,HX_+7+ho[0],HY_-5+ho[1],27,21);
    // a body as wide as a shop front
    B.blob([[X+2,G-29+sq*.5,36+fat*.8+sq*.6,28-sq*.5,C.fur],[X-1,G-50+sq*.8,27,14,C.fur,1]],1);
    for(const[a,b,g]of[[36,-34,20],[35,-24,40],[33,-44,-5],[-31,-46,170]])B.shard(X+a-3,G+b,8,6,g,C.fur,0);
    // the belly: the drum itself. rip is how far the ripple has run from the paw
    B.blob([[bx,by,bw,bh,C.cream,3]],1,(a,b,t)=>{if(rip>0){const d=Math.hypot(a-bx-rx,(b-by)*1.15),e=d-rip*30;if(Math.abs(e)<1.6&&rip<1.2)return C.cream[Math.max(0,t-1)];if(e>-4.6&&e<-1.6)return C.cream[3];if(rip>.45&&Math.abs(e+14)<1.2)return C.cream[Math.max(0,t-1)]}return null});
    B.part([[bx-3,by+9,C.cream[0]],[bx-2,by+9,C.cream[0]],[bx-2,by+10,C.cream[1]]]);
    // his shop apron, tied under it with a red and white cord
    {const o=[];for(let x=-29;x<=25;x++){const u=(x+2)/28,y0=G-20+sq*.4+Math.sqrt(Math.max(0,1-u*u))*7+fat*.5,y1=G-4+Math.sin(x*.4+wag*.3)*.8;for(let y=y0;y<=y1;y++){const f=Math.sin(x*.42)+u*-.9;let c=C.navy[f>.7?3:f>-.5?2:f>-1.3?1:0];if(y>y1-2)c=x%2?C.navy[2]:null;if(c)o.push([X-3+x,y,c])}for(let y=0;y<3;y++)o.push([X-3+x,y0-2+y,Math.floor((x+60+y)/3)%2?C.red[y<1?3:2]:C.white[y<1?3:1]])}B.part(o,1);
      const ey=G-8;B.blob([[X-5,ey,8,6.4,C.white]],0);B.shard(X-11,ey+2,12,7,-20,C.navy,0)}
    if(!book){pxPoly(B,[[X-31,G-24],[X-19,G-22],[X-20,G-7],[X-32,G-9]],(a,b)=>a>X-22?C.white[1]:b<G-21?C.gold[3]:C.gold[2],1);B.map(['k...k','.k.k.','kkkkk','..k..','kkkkk','..k..'],{k:C.ink},X-29,G-19)}
    const flask=(T,x,y,a)=>{const O=bossSheet();O.blob([[100,62,8,8.4,C.gourd],[100,51,5.4,5.6,C.gourd]],1);O.limb([100,46],[100,43],3.4,3,C.gourd,1);O.blob([[100,42,2.4,2,C.leaf]],1);O.part(Array.from({length:9},(_,i)=>[96+i,55,i%3?C.red[2]:C.red[1]]));O.map(['.www.','wwwgw','wwggw','wggww','.www.'],{w:'#ffffff',g:C.leaf[1]},98,60);const c=Math.cos(rad(-a)),s=Math.sin(rad(-a)),o=[];for(let j=-28;j<=28;j++)for(let i=-28;i<=28;i++){const q=O.g[Math.round(46+i*s+j*c)]?.[Math.round(100+i*c-j*s)];if(q)o.push([x+i,y+j,q])}T.part(o,1)};
    if(!gourd)flask(B,X+27,G-30,8+wag*2);
    // the head: cheeks like a pair of brushes, and an honest face, for a shopkeeper
    ear(H,HX_-13,HY_-13,1.15);ear(H,HX_+14,HY_-13,1.15);
    for(const[a,b,g]of[[17,4,14],[17,9,34],[15,-1,-8],[-17,4,166],[-17,9,146]])H.shard(HX_+a-Math.sign(a)*3,HY_+b,10,7,g,C.fur,1);
    H.blob([[HX_,HY_,20,16,C.fur],[HX_,HY_+7,17,10,C.fur,1]],1);
    H.blob([[HX_-3,HY_-9,3.6,8,C.cream,-1],[HX_-12,HY_-8,4,2,C.cream],[HX_+8,HY_-9,4.6,2,C.cream]],0);
    face(H,HX_-2,HY_-1,eyes,1.12,16);
    H.blob([[HX_-5,HY_+9,11,6.4,C.cream,2]],0);H.blob([[HX_-7,HY_+4,4,2.8,K]],0).part([[HX_-9,HY_+3,'#ffffff'],[HX_-8,HY_+3,'#ffffff']]);
    {const m=MOUTH[mouth],w=m[0].length;H.map(m,KEYS,Math.round(HX_-5-w/2),Math.round(HY_)+(mouth==='laugh'?8:9))}
    H.part([[HX_-19,HY_+5,'#f09a80'],[HX_-18,HY_+5,'#f09a80'],[HX_+15,HY_+6,'#f09a80'],[HX_+16,HY_+6,'#f09a80']]);
    if(leaf)leafOn(H,HX_-2,HY_-17,-8);
    B.lay(H,ha,HX_,HY_+12,1);
    // arms: dark to the elbow, with soft paws made for drumming
    const arm=(s,h)=>{const sh=[X+s*25-1,G-51+sq*.8],hd=[X+h[0],G+h[1]],dx=hd[0]-sh[0],dy=hd[1]-sh[1],d=Math.hypot(dx,dy)||1,bend=Math.max(4,16-d*.32),el=[(sh[0]+hd[0])/2+Math.abs(dy/d)*bend*s,(sh[1]+hd[1])/2+Math.abs(dx/d)*bend+2];
      B.limb(sh,el,14,12,C.fur,1).limb(el,hd,12,10,C.dark,1).blob([[hd[0],hd[1],6.4,6,C.dark]],1);for(const i of[-3,0,3])B.part([[hd[0]+i,hd[1]+4,C.dark[3]],[hd[0]+i,hd[1]+3,C.dark[2]]]);return hd};
    const hr=[X+ar[0],G+ar[1]];const swig=ar[2]>40;if(gourd&&!swig)flask(B,hr[0],hr[1]+5,ar[2]);arm(1,ar);
    if(book){const x=X+al[0]-3,y=G+al[1]-4;pxPoly(B,[[x-14,y-10],[x-1,y-7],[x+11,y-11],[x+11,y+6],[x-1,y+10],[x-14,y+7]],(a)=>C.gold[a<x-1?1:2],1);pxPoly(B,[[x-12,y-12],[x-1,y-9],[x+9,y-13],[x+9,y+3],[x-1,y+7],[x-12,y+4]],(a,b)=>Math.abs(a-x+1)<1?C.white[0]:(a>x-10&&a<x-3||a>x+1&&a<x+8)&&(Math.round(a)-Math.round(x)+20)%3===0&&(b-y)%5>-4&&b>y-8&&b<y+3?'#4a4a78':C.white[a<x-1?2:3],1);
      if(page>0){const q=Math.cos(page*Math.PI)*11;pxPoly(B,[[x-1,y-9],[x-1+q,y-13-Math.sin(page*Math.PI)*5],[x-1+q,y+2-Math.sin(page*Math.PI)*5],[x-1,y+7]],C.white[2],1)}}
    arm(-1,al);if(gourd&&swig){flask(B,hr[0]-6,hr[1]-6,ar[2]);B.blob([[hr[0],hr[1]-3,6.4,6,C.dark]],1);for(const i of[-4,-1,2])B.part([[hr[0]+i,hr[1]-6,C.dark[3]]])}
    S.lay(B,lean,X,G);return clipGround(S).done();
  }
  const B0={form:'self',ox:0,rise:0,sq:0,rot:0,lean:0,fat:0,rip:0,rx:0,hx:0,hy:0,ha:0,eyes:'on',mouth:'smirk',al:[-43,-47],ar:[38,-34,6],book:1,gourd:1,wag:0,leaf:0,hat:1,ho:[0,0],feet:[0,0],page:0,ph:0,hatY:0,gone:0,dx:0,y:0,size:1};
  const FREE={book:0,gourd:0},PAWS={al:[-24,-37],ar:[8,-39,0]},HIT={...FREE,eyes:'hurt',mouth:'wavy',lean:9,sq:3,fat:-3,rip:.5,rx:-14,ha:10,hx:3,hy:-3,ho:[6,-15],al:[-46,-62],ar:[44,-66,0],wag:7,feet:[4,0]};
  const boing=(k,n)=>{const w=Math.exp(-k*.22)*n;return{fat:Math.cos(k*1.5)*w,sq:Math.cos(k*1.5+1.4)*w*.7}};
  const B3=31,LAND=33,POOF2=47;
  MONSTERS.tanukiboss=boss4(tanuki,B0,{
    // a leaf comes down, lands on the snow, and twitches. Then there he is, and, a little later, his hat
    arrive:[[{gone:1,size:.01},26],[{...FREE,hat:0,sq:12,eyes:'shut',mouth:'grin',al:[-38,-20],ar:[34,-20,0]},2],[{...FREE,hat:0,sq:-7,fat:-3,eyes:'wide',mouth:'laugh',al:[-44,-84],ar:[42,-84,0],feet:[3,3],rise:5},4,2],[k=>({...FREE,hat:0,...boing(k,7),eyes:'happy',mouth:'laugh',al:[-36,-50],ar:[34,-50,0]}),7,2],
      [{...FREE,sq:6,ho:[0,0],hy:3,eyes:'shut',mouth:'o',al:[-34,-46],ar:[32,-46,0]},2],[{...FREE,sq:-2,eyes:'look',mouth:'smirk',al:[-40,-44],ar:[24,-76,0]},5,3],[{},6,5]],
    // he does his accounts, finds somebody who owes him money, and has a drink on it
    idle:[[k=>{const br=Math.sin(k*.314),dr=k>=38&&k<54,u=dr?Math.min(1,(k-37)/4,(54-k)/4):0,hic=k===61||k===62;return{fat:br*1.1+(dr?u*1.4:0),sq:-br*.8-(hic?4:0),wag:Math.sin(k*.157)*3.4+(k>=22&&k<33?Math.sin(k*1.6)*3:0),
      page:k>=12&&k<18?(k-11)/7:0,eyes:k<11||k>=18&&k<21?(k===4?'shut':'look'):k<18?'look':k<33?'coin':k<36?'shut':dr?'happy':hic?'wide':k<60?'happy':k===70?'shut':'on',mouth:k>=21&&k<33?'grin':dr?'o':hic?'o':'smirk',
      ha:u*13+(k<33?-3:0)+(hic?-5:0),hy:k<33?1:0,ar:[38-51*u,-34-14*u+(dr?Math.sin(k*1.7)*1.2:0),6+112*u],al:[-43+u*5,-47+u*17-(k>=22&&k<33?2:0)],feet:[0,k>=20&&k<33&&k%4<2?2:0],rise:hic?2:0}},80,2]],
    // pon, pon, DON
    drum:[[{...FREE,al:[-42,-70],ar:[24,-40,0],eyes:'on',mouth:'smirk',lean:3,ha:4,sq:-1},8,5],[k=>({...FREE,al:[-24,-37],ar:[36,-72,0],rip:k*.32+.12,rx:-14,sq:4-k,fat:3-k*1.4,lean:-1,ha:-4,hy:2,eyes:'shut',mouth:'smirk',feet:[0,3]}),4,1],[{...FREE,al:[-30,-52],ar:[42,-76,0],lean:-3,ha:-5,eyes:'on',mouth:'smirk'},4,2],
      [k=>({...FREE,al:[-42,-74],ar:[8,-39,0],rip:k*.32+.12,rx:14,sq:4-k,fat:3-k*1.4,lean:1,ha:4,hy:2,eyes:'shut',mouth:'smirk',feet:[3,0]}),4,1],[k=>({...FREE,al:[-42,-81+wob(k,1)],ar:[38,-83+wob(k,1),0],fat:3+k*.45,sq:-2-k*.3,lean:3+k*.35,ha:5,hy:-1,eyes:k<3?'on':'angry',mouth:'grin',wag:-4}),11,5],
      [k=>({...FREE,...PAWS,rip:k*.22+.08,sq:9-k*2,fat:9-k*3,lean:-6+k,ha:-5,hy:5-k,eyes:'shut',mouth:'laugh',ho:[0,-4+k*2],feet:[5-k*2,5-k*2]}),4],[k=>({...FREE,...boing(k,6),rip:k<4?.95+k*.1:0,al:[-40,-48+k],ar:[32,-50+k,0],eyes:'happy',mouth:'laugh',ha:Math.sin(k*1.3)*3,wag:Math.sin(k)*4}),13,2],[{},8,6]],
    // a leaf on his head, his hands together, a hop, and a puff of smoke. He is a drinks machine. Nobody will notice the tail
    leaf:[[{...FREE,leaf:1,al:[-34,-40],ar:[10,-82,0],eyes:'up',mouth:'smirk',ha:-2},7,4],[k=>({...FREE,leaf:1,al:[-11,-46],ar:[-2,-47,0],eyes:'shut',mouth:'wavy',sq:k*.8,fat:-k*.4,hx:wob(k,.8),hy:k*.4,wag:wob(k,4)}),8,3],[{...FREE,leaf:1,sq:12,al:[-40,-20],ar:[36,-20,0],eyes:'angry',mouth:'grin',lean:-4},3,1],
      [(k,u)=>({...FREE,leaf:1,sq:-6,al:[-38,-66],ar:[36,-64,0],eyes:'happy',mouth:'laugh',ox:-62*u,rise:12+80*Math.sin(u*1.5),lean:-10,feet:[5,8],size:.01}),5],[{gone:1,ox:-108,size:.01},LAND-26],
      [(k,u)=>({form:'vending',ox:-110,rise:102*(1-(k+1)/3.4),rot:-10+k*4,sq:-5,eyes:'wide',wag:-9,size:.01}),3],[k=>({form:'vending',ox:-110,...boing(k,11),rot:k<8?Math.sin(k*1.2)*5*Math.exp(-k*.3):0,eyes:k<3?'shut':k<8?'wide':k<11?'look':'up',wag:Math.sin(k*.9)*7,size:.01}),POOF2-LAND],
      [{gone:1,ox:-110,size:.01},3],[{...FREE,hat:0,sq:9,eyes:'shut',mouth:'grin',al:[-38,-20],ar:[34,-20,0]},2],[k=>({...FREE,hat:k>4?1:0,...boing(k,6),hy:k===5?3:0,eyes:'happy',mouth:'laugh',al:[-34,-48],ar:[30,-48,0]}),8,2],[{},7,5]],
    hurt:[[HIT,5,1],[k=>({...FREE,...boing(k,7),eyes:'wide',mouth:'wavy',ho:[1,-3],al:[-36,-44],ar:[34,-44,0],lean:-2}),4,2],[{},4,3]],
    // one more disguise, quickly! A kettle. No. A postbox. No! He has run out of leaves, and there is not much of him left
    escape:[[HIT,5,1],[k=>({...FREE,leaf:1,al:[-11,-46],ar:[-2,-47,0],eyes:'shut',mouth:'wavy',hx:wob(k,1.2),sq:3+k*.5,wag:wob(k,6)}),7,2],[{gone:1},2],[k=>({form:'kettle',eyes:k<4?'wide':'look',wag:Math.sin(k*1.2)*8,...boing(k,5)}),11],[{gone:1},2],[k=>({form:'post',eyes:k<4?'wide':'shut',wag:Math.sin(k*1.2)*8,...boing(k,7)}),11],[{gone:1},2],
      [k=>({form:'vending',rot:180,rise:0,eyes:k<3?'wide':'hurt',wag:Math.sin(k*1.4)*9,ox:-4,...boing(k,4)}),9],[{gone:1},3],[k=>({form:'tiny',hatY:Math.max(0,46-k*k*2.2),eyes:k===6?'shut':'wide',wag:wob(k,4)}),9],[k=>({form:'tiny',eyes:k%5===4?'shut':'wide',hatY:k===0?3:0}),6],
      [(k,u)=>({form:'tiny',dx:74*Math.pow(u,1.5),ph:k*1.35,rise:Math.abs(Math.sin(k*1.35))*2.5,hatY:Math.max(0,Math.sin(k*1.35+.8)*3),eyes:'wide',wag:Math.sin(k*1.3)*8,size:.3}),17],[{gone:1,dx:74,size:.01},2]]
  },{hits:{drum:B3+3,leaf:LAND+1},shake:{arrive:26,drum:B3,leaf:LAND},gone:86});
  MONSTERS.tanukiboss.base=B0;

  // ---- smoke with leaves in it, the sound of a good belly, hot cans, and a hat that is always a moment late
  const L=MONSTERS.tanukiboss.moves,at=(mv,k)=>L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))][0];
  const cloud=(p,x,y,r,u,R,seed)=>{if(u>=1||r<.6)return;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d>r||fxRand(Math.round(x+i)*31+Math.round(y+j)*7,seed)<(u-.45)*1.9)continue;const Y=y+j;if(Y<GY+4)p(x+i,Y,R[i+j*1.4<-r*.7?3:i+j<r*.3?2:i+j<r*1.1?1:0])}};
  const LEAF=[['..gg.','.gGGg','gGGg.','dgg..'],['.gg..','gGGg.','.gGGd','..gg.'],['.....','ggGgg','dgggd','.....'],['d.gg.','.gGGg','.gGg.','..g..']];
  const leafAt=(p,x,y,f)=>LEAF[f&3].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(x+i-2,y+j-2,{g:C.leaf[1],G:C.leaf[2],d:C.leaf[0]}[c])}));
  const ball=(p,x,y,r,R)=>{if(r<.8)return;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=i*i+j*j;if(d>r*r)continue;const l=-(i*.52+j*.85)/r+Math.sqrt(Math.max(0,1-d/r/r))*.25,Y=y+j;if(Y<GY+4)p(x+i,Y,R[l>.7?3:l>.12?2:l>-.4?1:0])}};
  // poof: a heap of smoke that swallows him whole, then comes apart from the middle
  const poof=(p,k,x,y,r,seed,life=13)=>{if(k<0||k>life)return;const e=Math.min(1,(k+2.4)/5),q=[];for(let i=0;i<19;i++){const f=Math.sqrt((i+.4)/19),a=i*2.4+seed,s=Math.max(0,1-Math.pow(Math.max(0,k-2)/(life-1.5-(1-f)*life*.5),1.3)),d=r*f*(.62+.5*e)+Math.max(0,k-3)*1.1*f;q.push([x+Math.cos(a)*d,y+Math.sin(a)*d*.84-Math.max(0,k-3)*.8,r*(.5-f*.16)*(.7+.3*e)*(.85+fxRand(i,seed)*.3)*s])}
    q.sort((a,b)=>a[1]-b[1]).forEach(b=>ball(p,b[0],b[1],b[2],C.smoke));
    for(let i=0;i<7;i++){const a=fxRand(i,seed+3)*6.28,d=r*.6+k*(2+fxRand(i,seed+4)*1.6);if(k<life-1||k%2)leafAt(p,x+Math.cos(a)*d,y+Math.sin(a)*d*.7+k*k*.09-6,k+i>>1)}};
  // the leaf that starts it all, big enough to follow down
  const bigLeaf=(p,x,y,a,w)=>{const T=pxSheet(30,30);T.shard(15-8*Math.cos(rad(a)),15-8*Math.sin(rad(a)),17,w,a,C.leaf,1);const o=[];for(let i=-10;i<8;i++)o.push([15+i*Math.cos(rad(a)),15+i*Math.sin(rad(a)),C.leaf[i<-7?1:0]]);T.part(o,0);T.done().forEach((r,j)=>r.forEach((c,i)=>{if(c)p(x+i-15,y+j-15,c)}))};
  const PON=['...#...##','.#####.##','...#.....','.#.#.#...','#..#..#..','#..#..#..','..##.....'],N=['##.....#','..#....#','.......#','......#.','.....#..','..###...','##......'],DO=['.#..#.#','.#..#.#','.#.....','.###...','.#..#..','.#.....','.#.....'];
  const kana=(p,rows,x,y,z,col,hi)=>{const W=rows[0].length*z,H=rows.length*z,X=Math.round(x-W/2),Y=Math.round(y-H/2),d=[];rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')for(let a=0;a<z;a++)for(let b=0;b<z;b++)d.push([X+i*z+a,Y+j*z+b,j*z+b])}));for(const[a,b]of d)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)p(a+i,b+j,C.ink);for(const[a,b]of d)p(a+1,b+2,C.ink);for(const[a,b,j]of d)p(a,b,j<H*.4?hi:col)};
  const sfx=(p,k,first,x,y,z,col,hi,life=11)=>{if(k<0||k>life||k>life-3&&k%2)return;const w=k<2?-2:0,q=k<3?wob(k,1.4):0;kana(p,first,x-4.6*z+q,y+w-k*.4,z,col,hi);kana(p,N,x+4.8*z+q,y+1+w-k*.4,z,col,hi)};
  // one beat travels: an arc in the air, and the snow standing up underneath it
  const beat=(p,k,x,y,big)=>{const life=big?13:9;if(k<0||k>life)return;const r=10+k*(big?17:11),u=k/life;for(const[dr,w,c]of big?[[0,3.4,0],[-13,2.4,1],[-25,1.6,2]]:[[0,1.8,0],[-9,1.2,1]]){const R=r+dr;if(R<8)continue;for(let a=118;a<248;a+=50/R){if(u>.5&&fxRand(Math.floor(a/5),k>>1)<(u-.5)*1.6)continue;const t=1-Math.abs(a-183)/66;for(let q=0;q<w*(.4+t);q++){const X=x+Math.cos(rad(a))*(R+q),Y=y+Math.sin(rad(a))*(R+q)*.82;if(Y<GY)p(X,Y,['#ffffff','#ffe08a','#ffb04a'][Math.min(2,c+(q>w*.5?1:0))])}}}
    for(let i=0;i<(big?20:9);i++){const X=x-r+fxRand(i,k)*(big?26:12),h=(big?17:6)*(1-u)*Math.sin(fxRand(i,2)*3.1);for(let q=0;q<h;q++)p(X+(q>h*.6?-1:0),GY-q,C.white[q>h*.6?3:q>h*.3?2:1])}};
  const can=(p,x,y,R,roll)=>{const F=[['.sss.','aabbc','wwbww','aabbc','.sss.'],['.aab.','sabcs','swwws','sabcs','.bbc.']][roll&1];F.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(x+i-2,y+j-4,{a:R[3],b:R[2],c:R[1],w:'#ffffff',s:C.steel[2]}[c])}));for(let i=-2;i<3;i++)p(x+i,y+1,'#8f93c8')};
  const hissy=(p,k,x,y)=>{for(let i=0;i<k*4+4;i++){const w=1+i*.25;for(let d=-w;d<=w;d++)if(fxRand(Math.floor((i-k*4)/3)*7+Math.round(d),4)>.3)p(x-i,y-i*.7+d,C.smoke[Math.abs(d)<w*.5?3:2])}};
  const lateHat=(p,x,y,a)=>{const T=pxSheet(80,70);hatDisc(T,40,35,27,21*Math.abs(Math.cos(a))+4);T.done().forEach((r,j)=>r.forEach((c,i)=>{if(c)p(x+i-40,y+j-35,c)}))};
  const shade=(p,x,rx)=>{for(let j=-3;j<=3;j++)for(let i=-rx;i<=rx;i++)if((i/rx)**2+(j/3.4)**2<1)p(x+i,GY+3+j,'#9da3d6')};
  BOSS_BACK.tanukiboss=function(p,mv,k){if(mv==='arrive'&&k>=27&&k<39){const u=(k-26)/13;lateHat(p,X0+1,-30+u*u*53+0,k*.8)}if(mv==='leaf'&&k>=POOF2+4&&k<POOF2+10){const u=(k-POOF2-3)/6;lateHat(p,X0+1,-20+u*u*45,k*.9)}
    if(mv==='leaf'){if(k>=18&&k<LAND+1)shade(p,k<23?X0+at(mv,k).ox:40,k<23?34-(k-18)*3:Math.min(28,10+(k-23)*2.2));else if(k>=LAND&&k<POOF2)shade(p,42,28)}};
  BOSS_FX.tanukiboss=function(p,mv,k,F){const{puff,star,bits,ring,crack,glint}=F,P=at(mv,k);
    if(mv==='arrive'){if(k<17){const u=k/17;bigLeaf(p,X0-4+Math.sin(u*9)*24*(1-u*.7),4+u*(GY-8),Math.cos(u*9)*34*(1-u*.6),4+Math.abs(Math.sin(u*9))*6);}else if(k<27){const j=k<20?0:wob(k,1.6);bigLeaf(p,X0-1+j,GY-3-(k>20&&k%3===0?4:0),j*7,6);if(k>=20)for(const i of[-1,0,1])for(let q=0;q<3;q++)p(X0-1+i*(9+q),GY-13-q-(i?0:3)-(k%2),'#ffffff')}
      poof(p,k-25,X0-2,GY-40,46,1);ring(p,k-27,X0-4,GY+2,24,66,BC.snow,.2,9);puff(p,k-28,X0-40,GY,9,BC.snow,2);puff(p,k-28,X0+36,GY,9,BC.snow,3);star(p,k-39,X0+20,16,7,BC.gold)}
    if(mv==='idle'){const q=k%80;
      if(q>=21&&q<33)for(let i=0;i<3;i++){const u=((q-21)/12+i*.33)%1;const X=X0-46-Math.sin(u*4+i)*5,Y=GY-46-u*26;for(const[a,b,c]of[[0,0,3],[1,0,2],[-1,0,3],[0,1,2],[0,-1,3],[1,1,1],[-1,1,2],[1,-1,2],[-1,-1,3],[0,2,1],[0,-2,3],[2,0,1],[-2,0,2]])if(q%4<3)p(X+a*(q%4===1?.4:1),Y+b,C.gold[c])}
      if(q>=41&&q<54&&q%3===0)for(let i=0;i<3;i++)p(X0-14-i*2,GY-48+i*3+q%5,C.ale[i]);
      if(q>=61&&q<78){const u=q-61,X=X0-15-u*1.6+Math.sin(u*.8)*2,Y=GY-58-u*1.5,R=Math.min(5,1.5+u*.4);if(u<14){for(let a=0;a<360;a+=14)p(X+Math.cos(rad(a))*R,Y+Math.sin(rad(a))*R,a>150&&a<290?'#ffffff':'#ffd86a');p(X-R*.4,Y-R*.4,'#ffffff')}else for(let a=0;a<360;a+=60)p(X+Math.cos(rad(a))*(R+u-13),Y+Math.sin(rad(a))*(R+u-13),'#fff0b0')}}
    if(mv==='drum'){const y=GY-37;for(const[t,x]of[[8,X0-20],[16,X0+6]]){beat(p,k-t,X0-18,y,0);star(p,k-t,x,y,9,BC.gold);puff(p,k-t-1,x-12,GY,5,BC.snow,t)}
      if(k>=8&&k<20)sfx(p,k-8,PON,98,36,2,C.gold[2],C.gold[3]);if(k>=16&&k<28)sfx(p,k-16,PON,62,24,2,C.gourd[2],C.gourd[3]);
      if(k>=22&&k<B3)for(let i=0;i<10;i++){const u=((k-22)/9+fxRand(i,1))%1,a=2+i*.38,d=70*(1-u);for(let q=0;q<5;q++)p(X0-6+Math.cos(a)*(d+q),y+Math.sin(a)*(d+q)*.8,C.gold[3])}
      beat(p,k-B3,X0-18,y,1);star(p,k-B3,X0-8,y,22,BC.gold);ring(p,k-B3,X0-6,GY+3,30,120,BC.snow,.14,11);sfx(p,k-B3,DO,74,24,4,C.red[2],C.gold[3],15);
      for(let i=0;i<5;i++){puff(p,k-B3-1-i*.6,X0-46-i*20,GY,8+i%2*3,BC.snow,i)}star(p,k-B3-3,HX+10,GY-22,18,BC.snow);bits(p,k-B3-3,HX+8,GY-10,34,BC.snow,{sp:4.6,up:3,seed:4,life:14});puff(p,k-B3-3,HX-14,GY,13,BC.snow,8);puff(p,k-B3-3,HX+20,GY,12,BC.snow,9);
      // snow shaken off the roofs by the big one
      for(let i=0;i<30;i++){const u=k-B3-2-fxRand(i,1)*7;if(u>0&&u<16)p(fxRand(i,2)*200,6+fxRand(i,3)*30+u*u*.42,'#ffffff')}}
    if(mv==='leaf'){if(k>=8&&k<15)for(let i=0;i<7;i++){const u=((k-8)*.16+i/7)%1,X=X0-34+i*9;for(let q=0;q<4;q++)p(X,GY-6-u*50-q,C.leaf[q>1?3:2])}
      puff(p,k-18,X0-20,GY,10,BC.snow,1);puff(p,k-18,X0+20,GY,10,BC.snow,2);poof(p,k-21,X0-58,20,27,3);
      const b=k-LAND;ring(p,b,42,GY+3,20,78,BC.snow,.2,10);star(p,b,HX+18,GY-20,22,BC.gold);for(const s of[-1,1])for(let i=0;i<2;i++)puff(p,b-i,42+s*(28+i*14),GY,14-i*4,BC.snow,i+s+3);crack(p,b,42,GY+3,30);
      // hot drinks, everywhere
      const R=[C.red,C.navy,C.gold,C.leaf,C.gourd,C.white];for(let i=0;i<7;i++){const u=b-2-i*1.1;if(u<0)continue;const v=2.4+fxRand(i,3)*3.2,x=64+Math.min(26,u)*v*(1-Math.min(26,u)/75),h=Math.max(0,Math.sin(Math.min(1,u/9)*3.14)*(11-i),Math.sin(Math.min(1,Math.max(0,u-9)/6)*3.14)*3);if(b<26||b%2)if(b<30)can(p,x,GY+i%3*3-h,R[i%6],Math.floor(x/4))}
      if(b>5&&b<13)for(let i=0;i<2;i++)glint(p,b-6,44+i*10,GY-74,3);
      poof(p,k-POOF2+1,42,GY-34,38,5);poof(p,k-POOF2-2,X0-2,GY-40,45,6);star(p,k-POOF2-9,X0+20,16,6,BC.gold)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<12){star(p,k,X0-32,GY-42,11,BC.gold);bits(p,k,X0-26,GY-44,16,BC.gold,{sp:3.4,seed:2});bits(p,k,X0+30,GY-30,12,C.ale,{sp:3,up:3,seed:5,life:12});for(let i=0;i<4;i++){const u=k-i;if(u>=0&&u<12)leafAt(p,X0-2+fxRand(i,8)*40+u*(1+fxRand(i,6)*2),GY-74-u*(2+fxRand(i,7)*3)+u*u*.4,u+i>>1)}
      if(mv==='stun'&&k>4&&k<22)for(let i=0;i<3;i++){const a=k*.35+i*2.09;leafAt(p,X0-6+Math.cos(a)*24,GY-88+Math.sin(a)*5,k+i>>1)}}
    if(mv==='escape'){for(const[t,r]of[[11,44],[24,30],[37,34],[48,38]])poof(p,k-t,X0-2,GY-(r>40?38:28),r,t,r>40?10:9);
      if(k>=19&&k<25)hissy(p,k-19,X0-32,GY-31);for(const t of[19,31])if(k>=t&&k<t+6)for(let i=0;i<2;i++){const X=X0-32+i*60,Y=GY-54+(k-t)*2;p(X,Y,'#a9d8ff');p(X,Y+1,'#57c1f0');p(X,Y+2,'#57c1f0')}
      star(p,k-55,X0,GY-28,7,BC.gold);for(let t=68;t<83;t+=2)puff(p,k-t,X0+at(mv,t).dx-10,GY,4.5,BC.snow,t);
      // the accounts, coming down page by page
      for(let i=0;i<7;i++){const u=k-49-i*1.7;if(u<0||u>30)continue;const Y=Math.min(GY+3+i%3*3,6+fxRand(i,31)*26+u*(2.6+fxRand(i,32))),X=X0-50+(i*5%7)*14+Math.sin(u*.45+i)*7*(Y<GY?1:0),w=Y>=GY?4:1+Math.abs(Math.sin(u*.5+i))*3.4;if(u>25&&u%2)continue;for(let b=0;b<(Y>=GY?2:5);b++)for(let a=-w;a<=w;a++)p(X+a,Y+b,b===2&&Math.abs(a)<w-1?'#7a7ab0':'#ffffff')}}
  };
}
