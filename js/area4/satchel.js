'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Hungry school bag: a red leather satchel left behind in the classroom over the winter holiday, with nothing in it but
// textbooks, and it has started on those. It swings along on its shoulder straps like a gorilla. There is also a test paper in
// there that it was told to take home, and it would rather nobody saw the mark.
{
  const C={red:['#6a1428','#b0263a','#dd4450','#ff9288'],side:['#470d22','#74182e','#9c2440','#c43c50'],yel:['#b5741a','#efb02a','#ffd84c','#fff4b0'],met:['#4e5674','#98a2be','#d8deec','#ffffff'],
    stitch:'#ffd0bc',in:['#1f0a1c','#3c1230','#5c1c3c'],gold:['#8a5410','#d9982a','#ffd25e','#fff6c8'],rule:['#8a6a24','#d8b048','#f6de80','#fff8cc'],page:['#c9b894','#f2e8cc','#fffaf0'],
    books:[['#1c4a96','#3f86e0','#8cc4ff'],['#a8501a','#f08a34','#ffc27a'],['#1f6a4a','#3fae6c','#9ae6a4'],['#5a2f96','#8f5fd6','#c9a8f6'],['#176a80','#35a8bc','#93e4e6']]};
  // two eyes of seven, two apart; y is the lid
  const EYES={open:['..www.....www..','.wwwww...wwwww.','wkkkwww.wkkkwww','wkwkwww.wkwkwww','wkkkwww.wkkkwww','.wwwww...wwwww.','..www.....www..'],hungry:['..yyy.....yyy..','.yyyyy...yyyyy.','kkkkkkk.kkkkkkk','wkwkwww.wkwkwww','wkkkwww.wkkkwww','.wwwww...wwwww.','..www.....www..'],
    wide:['..www.....www..','.wwwww...wwwww.','wwwwwww.wwwwwww','wwkwwww.wwkwwww','wwkkwww.wwkkwww','.wwwww...wwwww.','..www.....www..'],shut:['...............','...............','...............','k.....k.k.....k','.kk.kk...kk.kk.','...k.......k...'],
    down:['..yyy.....yyy..','.yyyyy...yyyyy.','yyyyyyy.yyyyyyy','kkkkkkk.kkkkkkk','wwkkkww.wwkkkww','.wkwkw...wkwkw.','..www.....www..'],right:['..www.....www..','.wwwww...wwwww.','wwwkkkw.wwwkkkw','wwwkwkw.wwwkwkw','wwwkkkw.wwwkkkw','.wwwww...wwwww.','..www.....www..'],
    hurt:['...............','kk...........kk','..kk.......kk..','....kk...kk....','..kk.......kk..','kk...........kk'],happy:['...............','...............','..kkk.....kkk..','.k...k...k...k.','k.....k.k.....k'],angry:['kk...........kk','kkkk.......kkkk','wwkkkk...kkkkww','wkwkkkw.wkkkwkw','wkkkwww.wkkkwww','.wwwww...wwwww.','..www.....www..'],
    dizzy:['..www.....www..','.wkkkw...wkkkw.','wkwwwkw.wkwwwkw','wkwkwkw.wkwkwkw','wkwwkkw.wkwwkkw','.wkwww...wkwww.','..www.....www..']};
  const SW=144,SH=96,SX=72,SG=88;
  // a rounded slab: r = the four corners [top left, top right, bottom right, bottom left]
  const slab=(T,x0,y0,x1,y1,r,f,sep,skew=0)=>{const o=[];for(let x=Math.round(x0);x<=x1;x++)for(let y=Math.round(y0);y<=y1;y++){const a=x-x0,b=x1-x,c=y-y0,d=y1-y;let ok=1;for(const[p,q,R]of[[a,c,r[0]],[b,c,r[1]],[b,d,r[2]],[a,d,r[3]]])if(p<R&&q<R&&Math.hypot(R-p,R-q)>R+.3)ok=0;
    if(ok)o.push([x,y-Math.round(skew*(x-x0)/(x1-x0)),f((x-x0)/(x1-x0),(y-y0)/(y1-y0),x,y)])}return T.part(o,sep)};
  function draw(p){
    let{y=0}=p;const{open=5,tilt=0,sq=0,fat=0,eyes='hungry',tongue=0,hl=[-33,0],hr=[31,0],el=0,er=0,bell=0,gap=0,teeth=1,jump=0,flat=0,rule=1,shake=0,cover=1}=p;
    const T=pxSheet(SW,SH),X=SX+shake,G=SG-1,hinge=[X+19,G-24];
    // the bamboo ruler sticking out at the back
    if(rule){const r=[];for(let d=0;d<=28;d+=.5)for(let w=-4;w<=4;w+=.5){const k=Math.round(d),n=Math.round(w);if(d>27&&Math.abs(w)>3)continue;r.push([X+6+d*.447+w*.894,G-37-d*.894+w*.447,Math.hypot(d-24,w)<1.3?'#3a1420':n>3-(k%9===1?4:k%3===1?2:-1)&&k<23?'#5a3414':C.rule[n<-3?3:n<1?2:n<4?1:0]])}T.part(r,1)}
    // inside: the throat, as far up as the lid is open
    const a=open*Math.PI/180,turn=(x,y)=>{const i=X+x-hinge[0],j=G+y-hinge[1];return[hinge[0]+i*Math.cos(a)-j*Math.sin(a),hinge[1]+i*Math.sin(a)+j*Math.cos(a)]},[lx,ly]=turn(-19,-20),[mx,my]=turn(0,-20);
    if(open>1)pxPoly(T,[[X-19,G-15],[X+13,G-15],[X+20,G-22],[mx,my],[lx,ly]],(q,w)=>C.in[Math.hypot(q-X-8,w-G+24)<8?0:Math.hypot(q-X-4,w-G+24)<17?1:2],0);
    // the teeth: five textbooks with their page edges up
    if(teeth){let x=X-19;[[6,9],[6,12],[7,8],[6,11],[6,9]].forEach(([w,h],i)=>{const up=(i===gap-1?-20:0)+(jump?Math.abs(Math.sin(jump*1.3+i*1.9))*7:0),b=C.books[i],top=G-17-h-up,q=[];if(i!==gap-1)for(let j=0;j<h+5;j++)for(let k=0;k<w;k++)q.push([x+k,top+j,j<2?C.page[j?1:2]:j===4||j===5?C.page[1]:b[k===0?2:k===w-1?0:1]]);T.part(q,1);x+=w})}
    // the bottom half: front, side, pocket, stitching and the lock
    slab(T,X+11,G-19,X+20,G-1,[0,2,2,0],(u,v)=>C.side[u<.3?2:u<.75?1:0],1,4);
    slab(T,X-21,G-18,X+11,G,[2,0,3,7],(u,v,x,y)=>{const i=y-G+18;if(i<2)return C.red[3];if(i===3&&x%3||x===X-18&&y%3&&i>3)return C.stitch;if(i>5&&i<15&&u>.2&&u<.84&&(i===6||i===14||Math.abs(u-.21)<.02||Math.abs(u-.82)<.02))return C.red[0];return C.red[u<.12&&v<.8?3:u<.62&&v<.86?2:v>.9?0:1]},1);
    if(tongue>0){const n=tongue*17,o=[];for(let j=0;j<n;j++){const c=Math.sin(j*.35)*1.2-(j>n-4?(j-n+4)*.9:0);for(let i=0;i<12;i++){const zero=Math.abs(Math.hypot((i-6)/2.6,(j-n+9)/3.6)-1)<.32,rule=(Math.round(n)-j)%4===0;o.push([X-17+i+c,G-19+j,zero?'#e0304a':i===0?'#ffffff':i===11||j>n-2?'#b9c4dc':rule?'#c4d6ee':'#fbfcff'])}}T.part(o,1)}
    // the lid: a sheet of its own, turned about the hinge at the back
    const L=pxSheet(SW,SH);
    slab(L,X+11,G-43,X+20,G-21,[0,6,1,0],(u,v)=>C.side[v<.16?3:u<.3?2:u<.75?1:0],1,4);
    slab(L,X-22,G-45,X+11,G-19,[12,5,0,3],(u,v,x,y)=>{const i=G-19-y;if(i===3&&x%3)return C.stitch;return C.red[i<2?0:v<.1?3:u<.1?3:u<.62?2:1]},1);
    if(cover)slab(L,X-19,G-42,X+8,G-24,[10,3,2,2],(u,v,x,y)=>C.yel[v<.12||u<.08?3:u+v*.5<.95?2:v>.92?0:1],1);
    const E=EYES[eyes]||EYES.open,k={w:'#ffffff',k:'#22122a',y:C.yel[2]};L.map(E.map(r=>r.replace(/y/g,'.')),k,X-16,G-40,/hurt|shut|happy/.test(eyes)?0:1);
    if(/hungry|down/.test(eyes))L.map(E.slice(0,3).map(r=>r.replace(/k/g,'.')),{y:C.yel[1]},X-16,G-40);
    for(const x of[-9,-3])L.blob([[X+x,G-26.5,1.8,1.6,C.met]],1); // two rivets for a nose
    L.map(['mMMm','MllM','MkkM','MkkM','mMMm','.mm.'],{m:C.met[0],M:C.met[1],l:C.met[3],k:'#22122a'},X-7,G-21,1);
    T.lay(L,open,hinge[0],hinge[1],1);
    // the bell on its ring at the side
    const b=bell*Math.PI/180,bx=X+17,by=G-16,ex=bx+Math.sin(b)*7,ey=by+Math.cos(b)*7;T.part([[bx-1,by-1,C.met[2]],[bx,by-2,C.met[3]],[bx+1,by-1,C.met[1]],[bx,by,C.met[1]]],1).limb([bx,by],[ex,ey-2],1.7,1.7,['#8a2444','#8a2444','#e8567c','#ffb0c0'],1).blob([[ex,ey+1,3.7,3.5,C.gold]],1).part([[ex-1,ey+2,'#3a2030'],[ex,ey+2,'#3a2030'],[ex+1,ey+2,'#3a2030'],[ex,ey+3,'#3a2030']]);
    // squash or swell it, lean it, lift it; the arms join on afterwards
    const sy=(1-sq/44)*(1-flat*.45)*(1+fat*.06),sx=(1+sq/60)*(1+flat*.12)*(1+fat*.2),B=sy===1&&sx===1?T:pxSheet(SW,SH);
    if(B!==T)for(let j=1;j<SH-1;j++)for(let i=1;i<SW-1;i++){const v=(G-j)/sy,r=T.g[Math.round(G-v)],bulge=1+(sx-1)*(fat?Math.sin(Math.min(1,Math.max(0,v/46))*Math.PI)*.9+.25:1),c=r&&r[Math.round(X+(i-X)/bulge)];if(c)B.g[j][i]=c}
    const S=pxSheet(SW,SH),t=tilt*Math.PI/180;y+=Math.abs(Math.sin(t))*17*sx;const join=(x,h)=>{const i=x*sx,j=h*sy;return[X+i*Math.cos(t)-j*Math.sin(t),G+i*Math.sin(t)+j*Math.cos(t)-y]};
    const arm=([sx0,sy0],[hx,hy],bend)=>{const s=join(sx0,sy0),h=[X+hx,G-3-hy],mx=(s[0]+h[0])/2,my=(s[1]+h[1])/2,dx=h[0]-s[0],dy=h[1]-s[1],l=Math.hypot(dx,dy)||1,e=[mx+dy/l*bend,my-dx/l*bend];
      S.limb(s,e,6.6,6,C.red,1).limb(e,h,6,5,C.red,0);for(const[A,B2]of[[s,e],[e,h]])for(let u=.15;u<1;u+=.22)S.part([[A[0]+(B2[0]-A[0])*u,A[1]+(B2[1]-A[1])*u,C.stitch]]);
      S.map(['.lMMm.','lM..Mm','lMMMMm','.rRRr.','rRRRr.'],{l:C.met[3],M:C.met[2],m:C.met[0],r:C.red[1],R:C.red[2]},Math.round(h[0])-3,Math.round(h[1])-1,1)};
    arm([-18,-27],hl,-9-el);
    const U=pxSheet(SW,SH);U.lay(B,tilt,X,G);S.part(U.g.flatMap((r,j)=>r.flatMap((c,i)=>c?[[i,j-Math.round(y),c]]:[])),1);
    arm([15,-28],hr,9+er);
    return S.done();
  }
  const BASE={dx:0,y:0,open:5,tilt:0,sq:0,fat:0,eyes:'hungry',tongue:0,hl:[-33,0],hr:[31,0],el:0,er:0,bell:0,gap:0,teeth:1,jump:0,flat:0,rule:1,shake:0,rise:0};

  // one swing on its straps, moving left: both hands stay planted while the body goes through between them
  const swing=(from,to,n,o={},s=1)=>Array.from({length:n},(_,i)=>{const u=(i+1)/n,dx=from+(to-from)*u,hx=(from+to)/2-dx;return[{...BASE,dx:Math.round(s*dx),y:Math.sin(u*Math.PI)*12+1,tilt:-15+30*u,hl:[hx-7,0],hr:[hx+9,0],bell:Math.cos(u*6)*38,eyes:'open',...(typeof o==='function'?o(u,i):o)},1]});
  const land=(dx,n=2,o={},s=1)=>[{...BASE,dx:Math.round(s*dx),sq:7,hl:[-22,3],hr:[-6,3],eyes:'open',open:9,bell:20,...o},n];
  // ---- the things in the bag, each on a small sheet, ready to be turned
  const THINGS={},thing=(kind,i=0)=>{const id=kind+i;if(THINGS[id])return THINGS[id];const S=pxSheet(32,32),b=C.books[i%5];
    if(kind==='book'){slab(S,10,9,20,22,[0,2,2,0],(u,v,x)=>x<12?b[0]:v>.2&&v<.38?C.page[1]:v<.1?b[2]:b[1],0);S.part([[21,11,C.page[2]],[21,12,C.page[1]],[21,14,C.page[2]],[21,16,C.page[1]],[21,18,C.page[2]],[21,20,C.page[1]]])}
    if(kind==='case'){slab(S,7,12,24,19,[3,3,3,3],(u,v,x,y)=>y===14?(x%2?'#fff6cf':'#8a94b4'):v<.2?'#9ae6a4':v<.7?'#3fae6c':'#1f6a4a',0);S.part([[24,14,'#ff8a9e'],[25,15,'#ff8a9e'],[25,16,'#e0304a']])}
    if(kind==='ruler')pxPoly(S,[[6,22],[25,22],[6,8]],(x,y)=>x>9&&y>15&&x+ (22-y)*0<9+(y-14)*1.4&&y<20?null:y===21&&x%2?'#1f5c86':(x+y)%9===0?'#ffffff':'#9fe0f4',0);
    if(kind==='rule')slab(S,4,13,28,20,[0,0,0,0],(u,v,x,y)=>x===6&&y===16?'#3a1420':x>8&&y>(x%8===1?15:x%3===0?17:99)?'#5a3414':C.rule[v<.2?3:v<.6?2:1],0);
    if(kind==='pencil')S.limb([6,16],[22,16],2.6,2.6,['#a8501a','#f08a34','#ffd84c','#fff4b0'],0).part([[23,16,'#f6e4c0'],[24,16,'#3a2030'],[23,15,'#f6e4c0'],[5,16,'#ff8a9e'],[5,15,'#ff8a9e']]);
    return THINGS[id]=S};
  const toss=(p,S,X,Y,a)=>{const T=pxSheet(32,32).lay(S,a,16,16).done();T.forEach((r,y)=>r.forEach((c,x)=>p(X-16+x,Y-16+y,c)))};
  // a loose sheet of paper, curling as it goes
  const sheet=(p,X,Y,w,mark)=>{for(let i=-5;i<=5;i++){const d=Math.sin(i*.45+w)*2.2,sk=Math.cos(w*.7)*2;for(let j=-4;j<=4;j++){const x=X+i+j*sk*.3,y=Y+j*(.75+.25*Math.sin(w))+d,e=Math.abs(i)===5||Math.abs(j)===4;p(x,y,e?'#8fa4c8':mark&&Math.abs(i+1)<=1&&Math.abs(j)<=2&&(Math.abs(i+1)+Math.abs(j)>1)?'#e0304a':j%2===0&&i>1?'#b9cce6':d>1?'#dfe8f6':'#ffffff')}}};
  // a textbook that has just found out it can fly: f = wings up (1) or down (-1)
  const flyer=(p,X,Y,f,lean=0)=>{const S=pxSheet(44,40),b=C.books[2];for(const s of[1,-1]){const q=(k,o)=>[[22,14+o],[22+s*k,14+o-f*8+Math.abs(f)*1.5],[22+s*k,26+o-f*8-Math.abs(f)*1.5],[22,26+o]];pxPoly(S,q(14,1),b[s>0?0:1],0);pxPoly(S,q(12.5,-.5),(x,y)=>{const d=Math.abs(x-22);return d<2?C.page[0]:Math.round(y+f*d*.6)%3===0&&d<11&&d>3?'#b8a888':s<0?C.page[2]:C.page[1]},0)}
    S.part([[22,13,b[2]],[22,27,b[2]]]);const T=pxSheet(44,40).lay(S,lean,22,20).done();T.forEach((r,y)=>r.forEach((c,x)=>p(X-22+x,Y-20+y,c)))};
  const HIT={eyes:'hurt',open:42,bell:60};
  const hit=n=>tween(BASE,[[k=>({...HIT,dx:5,tilt:15,jump:1+k,sq:-3,hl:[-38,20],hr:[36,26]}),2,1],[k=>({...HIT,dx:n>9?4:8,open:30,tilt:11,jump:n>9?2.2:3+k*.8,hl:[-34,8],hr:[35,12],bell:34}),n,2],[{dx:4,open:14,tilt:-5,eyes:'dizzy',bell:-30,sq:3},3,2],[{dx:1,eyes:'open',bell:10},2,2]]);
  const M=MONSTERS.satchel={draw,w:SW,h:SH,x:SX,g:SG,land:22,gone:54,moves:{
    // swings in on its shoulder straps, bell jingling, and sits down with a bump
    arrive:[...swing(94,62,7),land(62),...swing(62,30,7),land(30),...swing(30,0,7),...tween(BASE,[[{sq:9,eyes:'shut',open:1,bell:30,hl:[-34,0],hr:[32,0]},2],[{sq:-4,open:22,eyes:'open',bell:-20},4,2],[{open:3,sq:2,eyes:'hungry',bell:8},3,2],[{},3,3]])],
    // its tummy rumbles; the test paper slips out like a tongue; it notices, swallows it, and looks the other way
    idle:tween(BASE,[[{},7,4],[k=>({eyes:'down',open:2,sq:2,shake:k%2?1:0}),8,2],[{eyes:'open',open:9},5,3],[(k,u)=>({tongue:.15+u*.55,eyes:'open',open:9}),7],[{tongue:1,eyes:'right',open:10},6,3],[{tongue:1,eyes:'down',open:10,sq:1},6,2],[{tongue:1,eyes:'wide',open:12,sq:-2},5,3],[(k,u)=>({tongue:1-u,eyes:'shut',open:13-u*12,sq:2}),4],[{eyes:'shut',open:1,fat:.35,sq:2},5,3],[{eyes:'right',open:1,bell:8},9,2],[{},7,4]]),
    // breathes in snow and all, holds it, and coughs up a textbook, which flaps across at the student
    attack:tween(BASE,[[{eyes:'open',open:14,sq:4},3,2],[(k,u)=>({open:56+wob(k,1.4),eyes:'wide',tilt:-9,fat:u*.8,hl:[-40,2],hr:[34,0],bell:-34+wob(k,6)}),10,3],[k=>({open:1,eyes:'shut',fat:1.3,sq:5,tilt:5,shake:k%2?1:0}),4,1],[{open:48,eyes:'angry',tilt:-17,sq:-4,gap:3,dx:-6,hl:[-27,0],hr:[40,0],bell:50},2,1,'in'],[{open:40,eyes:'angry',tilt:-13,gap:3,dx:-6,hl:[-27,0],hr:[40,0],bell:-20},6,2],
      [{open:9,eyes:'right',gap:3},4,3],[{open:20,eyes:'down',gap:3,sq:2},5,2],[{open:26,eyes:'happy',sq:-3,bell:20},3,1],[{},5,4]]),
    hurt:hit(4),stun:hit(18),
    // it swells, bursts, and sits there empty. Then the wind takes its papers, and off it swings after them, snapping
    escape:[...tween(BASE,[[k=>({...HIT,dx:6,tilt:15,jump:1+k,sq:-3,hl:[-38,20],hr:[36,26]}),3,1],[(k,u)=>({dx:6,fat:.5+u*1.3,shake:wob(k,1),eyes:'wide',open:4+u*9,sq:-3,jump:k,bell:wob(k,20)}),8,2],[{dx:6,open:104,teeth:0,eyes:'wide',sq:-8,hl:[-42,40],hr:[42,36],rule:0,bell:70},3,1],
        [{dx:6,open:16,teeth:0,flat:1,eyes:'dizzy',hl:[-37,0],hr:[35,0],rule:0},11,4],[{dx:6,open:12,teeth:0,flat:.8,eyes:'open',rule:0},4,2],[k=>({dx:6,open:44,teeth:0,sq:-5,eyes:'wide',hl:[-34,40+(k%2)*5],hr:[32,42-(k%2)*5],rule:0,bell:30}),4,2]]),
      ...[0,1,2,3].flatMap(i=>[...swing(-6-i*34,-40-i*34,5,u=>({flip:1,teeth:0,rule:0,open:u>.5?48:10,eyes:'wide'}),-1),land(-40-i*34,1,{flip:1,teeth:0,rule:0,open:4},-1)]),[{dx:170},4]]},
    fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C}=T,note=(s,X,Y,c)=>{if(s<0||s>13)return;const a=X+s*1.1,b=Y-s*1.2+Math.sin(s*.8)*1.5;for(const[i,j]of[[0,0],[1,0],[0,1],[1,1],[2,0],[2,-1],[2,-2],[2,-3],[2,-4],[3,-3],[4,-2]])p(a+i,b+j,c)};
      if(mv==='arrive'){for(const[t,X]of[[7,62],[16,30],[25,0]]){puff(p,k-t,x+X-16,G,6,FX_C.snow,t);puff(p,k-t,x+X+16,G,6,FX_C.snow,t+3)}for(let i=0;i<3;i++)puff(p,k-i*9,x+78-i*31,G,4,FX_C.snow,i);note(k-9,x+80,G-22,'#ffe27a');note(k-18,x+48,G-22,'#ffe27a');ring(p,k-25,x,G+1,8,30,FX_C.snow,.26,8);note(k-27,x+22,G-22,'#ffe27a')}
      if(mv==='idle'){if(k>=7&&k<17)for(let i=0;i<3;i++){const u=((k-7)*.13+i*.33)%1;for(let d=0;d<9;d++)p(x-37-u*9+[0,1,2,1,0,1,2,1,0][d],G-8-d,u<.7?'#ffd0bc':d%2?'#dd4450':null)} // the rumble
        note(k-58,x-34,G-30,'#a6e8ff');note(k-63,x-28,G-34,'#ffe27a')}
      if(mv==='attack'){const mx=x-20,my=G-27; // everything goes in
        if(k>=3&&k<14)for(let i=0;i<30;i++){const u=((k-3)*.13+fxRand(i,2))%1,a=2.55+fxRand(i,3)*1.35,r=62*(1-u)+3,X=mx+Math.cos(a)*r,Y=Math.min(G+1,my+Math.sin(a)*r*.75);for(let q=0;q<2+u*4;q++)p(X-Math.cos(a)*q,Y-Math.sin(a)*q*.75,FX_C.snow[u>.55?3:2]);if(i%6===0){p(X,Y+1,'#ffffff');p(X+1,Y+1,'#c4d8f3')}}
        puff(p,k-17,x-28,G-28,8,FX_C.snow,2);puff(p,k-17,x+14,G,6);
        const x0=x-34,x1=H+47;if(k>=17&&k<22){const u=(k-16.4)/5.6,X=x0+(x1-x0)*u,Y=G-30-Math.sin(u*3.14)*13;flyer(p,X,Y,[1,-.2,-1,.3,1][k-17],-10+u*16);for(let i=1;i<4;i++)if(k-i>=17){const v=(k-i-16.4)/5.6;p(x0+(x1-x0)*v+8,G-26-Math.sin(v*3.14)*13+i*2,C.page[2]);p(x0+(x1-x0)*v+9,G-26-Math.sin(v*3.14)*13+i*2,C.page[1])}}
        star(p,k-22,x1-3,G-30,13,FX_C.gold);bits(p,k-22,x1,G-30,10,C.page.concat('#ffffff'),{sp:2.6,seed:5});
        if(k>=22&&k<44){const s=k-22,Y=Math.min(G-2,G-32-s*2.6+s*s*.42);if(k<40||k%2)toss(p,thing('book',2),x1+4+Math.min(s,13)*1.6,Y,s<13?s*38:90)}for(let i=0;i<3;i++){const s=k-23-i;if(s>=0&&s<17)sheet(p,x1-4+i*11+Math.sin(s*.4+i)*4,Math.min(G,G-42+i*4+s*1.9),s*.5+i,0)}
        glint(p,k-35,x-4,G-34,4)}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-20,G-26,10,C.page.concat('#ffffff'),{sp:2.4,seed:2});for(let i=0;i<2;i++){const s=k-i*2;if(s>=0&&s<14)sheet(p,x-27+i*54+s*(i?1.2:-1),Math.min(G,G-42-s*2+s*s*.24),s*.6+i,i)}}
      if(mv==='escape'){const X=x+6,s=k-11;star(p,s,X-4,G-34,20,FX_C.gold);bits(p,s,X-4,G-34,34,[C.red[0],C.red[1],C.red[2],'#ffffff'],{sp:4.6,up:2.6,seed:7,life:14});puff(p,s-1,X-20,G,9);puff(p,s-1,X+20,G,9,FX_C.snow,5);
        [['book',0,-2.7,7.4,0],['book',1,-1.2,8.8,90],['case',0,-3.4,6.2,180],['ruler',0,2,8.6,0],['rule',0,2.9,7,180],['book',3,1.1,6.4,90],['pencil',0,-.4,9.6,20],['book',4,2.3,5.6,90]].forEach(([w,i,vx,vy,end],n)=>{if(s<0)return;const g=.92,fl=(vy+Math.sqrt(vy*vy+2*g*32))/g,t=Math.min(s,fl),low=G+1-(w==='book'?end?4:6:3)+n%3*2;
          if(s>fl+9+n&&(s>fl+14+n||(s+n)%2))return;if(s>=fl&&s<fl+1)puff(p,1,X+vx*t,G,4);toss(p,thing(w,i),X+vx*t,s<fl?Math.min(low,G-34-vy*t+g*t*t/2):low,s<fl?s*(vx<0?-41:41):end)});
        // the papers hang in the air, then the wind has them
        for(let i=0;i<7;i++){if(s<0)break;const up=Math.min(1,s/7),w=Math.max(0,s-12-i*.7),X1=X-34+i*12+Math.sin(s*.25+i)*4+w*w*.32,Y=G-36-up*(27+i%3*10)+Math.min(s,16)*.9+Math.sin(s*.33+i*2)*3-w*.5;if(X1<212)sheet(p,X1,Y,s*.45+i,i%3===0);if(w>2&&X1<200)for(let q=0;q<6;q++)p(X1-9-q,Y+2,q%3?'#c4d8f3':null)}
        for(let i=0;i<5;i++)puff(p,k-39-i*6,x+34+i*32,G,6,FX_C.snow,i)}
    }};
  if(typeof module!=='undefined')module.exports={};
}
