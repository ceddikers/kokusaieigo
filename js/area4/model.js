'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The anatomy model from the science room: a cheerful half-and-half gentleman of painted plastic. One side is skin, one
// side is muscle, his chest is an open window with organs that lift out, and he gets about by hopping on his own stand, which
// has a spring in it. He thinks being taken apart is the best game in the world.
{
  const C={skin:['#a9603f','#dc9870','#f7c79c','#ffe8cc'],mus:['#7e2536','#bf4348','#e8735f','#ffb090'],ten:'#ffdcb8',cream:['#a5866c','#d8bf98','#f3e3c0','#fffaea'],brain:['#a94e76','#dc82a2','#f7b0c4','#ffe0ea'],
    hair:['#14152e','#252848','#444c7e','#8a94c8'],shorts:['#161d4a','#28387e','#4460b8','#8aa6ee'],steel:['#4a5c8e','#8ea3cf','#d3e0f6','#ffffff'],wood:['#3a1e2c','#6c3a38','#a0603f','#d99a62'],
    lung:['#3c4a90','#6276c0','#8ca4e4','#c4d8ff'],gut:['#c07050','#eda27c','#fcc8a0','#ffe6c8'],gold:['#7d4410','#d08a24','#ffc94a','#fff2b0'],ink:'#17122c'};
  const OK={b:'#3a6ad0',B:'#6a9cf0',r:'#a01e3c',R:'#e0385a',w:'#ffb0bc',m:'#6a2430',M:'#a8443c',L:'#dc7c60',o:'#c06a1c',O:'#f2a83c',Y:'#ffe08a',k:'#17122c'};
  const ORG={heart:['....bB.rR..','...bBb.rRr.','..rrRRrRRr.','.rRwRRRRRRr','.rRwRkRRkRr','.rRRRkRRkRr','.rRRRRRRRRr','..rRRRRRRr.','...rRRRRr..','....rRRr...','.....rr....'],
    liver:['...mmmmmmmmm....','.mmLLLLMMMMMmm..','mLLMMMMMMMMMMMm.','mLMMkMMMkMMMMMMm','mMMMkMMMkMMMMMMm','mMMMMMMMMMMMMmm.','.mMMMMMMMMmmm...','..mMMMMmmm......','...mmmm.........'],
    stomach:['...oOo......','...oOo.ooo..','...oOOoOOOo.','...oOYYOOOOo','...oOYkOOkOo','....oOkOOkOo','.....oOOOOOo','......oOOOOo','.oooo.oOOOo.','oOYOOoOOOOo.','oOOOOOOOOo..','.oooooooo...']};
  const KINDS=['heart','stomach','liver'];
  // a typed picture turned a degrees, painted through any pen
  const stamp=(p,m,keys,x,y,a=0,k=1)=>{const w=m[0].length,h=m.length,c=Math.cos(rad(a))/k,s=Math.sin(rad(a))/k,R=Math.ceil(Math.hypot(w,h)/2*k)+1,at=(i,j)=>{const u=Math.floor(i*c+j*s+w/2),v=Math.floor(-i*s+j*c+h/2);return m[v]&&m[v][u]&&m[v][u]!=='.'?m[v][u]:null};
    for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const q=at(i,j);if(q)p(x+i,y+j,keys[q]);else if(at(i+1,j)||at(i-1,j)||at(i,j+1)||at(i,j-1))p(x+i,y+j,'#2a1430')}};
  const pen=T=>(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>0&&y>0&&x<T.W-1&&y<T.H-1)T.g[y][x]=c};

  // ---- the pieces, each on a sheet of its own with a point to hold it by. They are kept, so a piece is only drawn once
  const kept={},piece=(id,W,H,px,py,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(W,H);f(T);return{T,px,py}})());
  const place=(S,q,X,Y,a=0,kx=1,ky=1,sep=1)=>{const{T,px,py}=q,c=Math.cos(rad(a)),s=Math.sin(rad(a)),R=Math.ceil(Math.hypot(Math.max(px,T.W-px)*kx,Math.max(py,T.H-py)*ky)),o=[],y0=Math.max(1,Math.floor(Y-R)),y1=Math.min(S.H-2,Math.ceil(Y+R)),x0=Math.max(1,Math.floor(X-R)),x1=Math.min(S.W-2,Math.ceil(X+R));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=x-Math.round(X),j=y-Math.round(Y),u=Math.round(px+(i*c+j*s)/kx),v=Math.round(py+(-i*s+j*c)/ky),g=T.g[v]&&T.g[v][u];if(g)o.push([x,y,g])}return S.part(o,sep)};
  // muscle is painted in bundles with pale tendons between them
  const fibre=(x,y,t,k=0)=>{const q=Math.round(x*.9+y*.35+k);return q%6===0?C.mus[Math.max(0,t-1)]:q%6===1&&t>1?C.mus[3]:C.mus[t]};
  const EYE={grin:['.kkk.','kkwkk','kkwkk','kkkkk','kkkkk','.kkk.'],shut:['.....','.....','.kkk.','k...k','.....','.....'],wide:['.www.','wwwww','wkkww','wkkww','wwwww','.www.'],angry:['k....','kkk..','kkkkk','kkwkk','.kkk.','.....'],hurt:['k...k','.k.k.','..k..','..k..','.k.k.','k...k'],up:['.kwk.','kkwkk','kkkkk','.kkk.','.....','.....']};
  const BROW={grin:[[0,1],[1,0],[2,0],[3,0],[4,0],[5,1]],shut:[[0,1],[1,0],[2,0],[3,0],[4,0],[5,1]],wide:[[0,-1],[1,-2],[2,-2],[3,-2],[4,-1],[5,-1]],angry:[[0,0],[1,0],[2,1],[3,1],[4,2],[5,2]],hurt:[[0,2],[1,1],[2,1],[3,0],[4,0],[5,-1]],up:[[0,-1],[1,-2],[2,-2],[3,-2],[4,-1],[5,-1]]};
  const MOUTH={grin:['k.................k','kk...............kk','.kwwwwwwwtTtTtTtTk.','.kwwwwwwwtTtTtTtTk.','..kkwwwwwtTtTtTkk..','....kkkkkkkkkkk....'],
    open:['kkkkkkkkkkkkkkkkkkk','kwwwwwwwwtTtTtTtTtk','kmmmmmmmmmmmmmmmmmk','.kmmmmrrrrrrmmmmmk.','..kmmrrrrrrrrmmtk..','...kkmrrrrrrmtkk...','.....kkkkkkkkk.....'],
    o:['.......kkkk........','......kmmmmk.......','......kmmmmk.......','......kmmmmk.......','.......kkkk........'],
    wave:['...................','..kk...kk...kk...k.','.k..k.k..k.k..k.k..','k....k....k....k...']};
  function head(eyes,mouth,gx,gy,brain=1){return piece('h'+[eyes,mouth,gx,gy,brain],64,60,32,46,T=>{
    const cx=32,cy=29,sp=x=>x<cx-1; // left of the seam is skin
    T.limb([cx,43],[cx,45],11,11,C.skin,0);T.part(Array.from({length:6*5},(_,i)=>[cx+i%6,45+(i/6|0),fibre(cx+i%6,45+(i/6|0),i%6>3?0:1)]),0);
    T.blob([[cx-15,cy+3,3.6,4.8,C.skin]],1).part([[cx-16,cy+2,C.skin[0]],[cx-15,cy+3,C.skin[0]],[cx-15,cy+4,C.skin[0]]],0); // one ear
    T.blob([[cx,cy-3,15.5,14,C.skin],[cx-.5,cy+6,13.5,10.5,C.skin,1]],1,(x,y,t)=>sp(x)?null:fibre(x,y,t));
    if(brain){const pts=[];for(let y=cy-18;y<cy-6;y++)for(let x=cx-1;x<=cx+16;x++){const d=((x-cx)/15.8)**2+((y-cy+3)/14.6)**2;if(d>1||y>cy-7-(x-cx)*.05)continue;const g=Math.sin(x*1.05+Math.sin(y*1.2)*1.5)+Math.sin(y*1.25+x*.35),l=1-d+(-(x-cx)*.02)-(y-cy+10)*.05;pts.push([x,y,g>.95?C.brain[0]:C.brain[l>.62?3:l>.25?2:1]])}
      T.part(pts,1);for(let x=cx-1;x<=cx+14;x++)T.part([[x,cy-7+(x>cx+12?-1:0),C.cream[2]],[x,cy-6+(x>cx+12?-1:0),C.cream[1]]],0)} // the lid of the skull is off on that side
    else T.part(Array.from({length:14},(_,i)=>[cx+i,cy-8,C.cream[1]]),0);
    // painted hair with a neat parting
    const hr=[];for(let y=cy-19;y<=cy+1;y++)for(let x=cx-17;x<cx-1;x++){const d=((x-cx)/16.6)**2+((y-cy+3)/15.4)**2;if(d>1)continue;const line=cy-8+(cx-x)*.12+(x<cx-12?9:0)+(x%4===0?1:0);if(y>line)continue;const w=(x*2+y*3)%13;hr.push([x,y,C.hair[y<cy-14&&x>cx-11&&w<4?3:w<3?2:1]])}T.part(hr,1);T.shard(cx-10,cy-13,9,5,-158,C.hair,1);
    // the seam down the middle
    for(let y=cy-6;y<=cy+16;y++)T.part([[cx-1,y,y%5===0?C.cream[3]:C.skin[0]]],0);
    // muscle rings round the eye and a cheekbone in cream
    T.blob([[cx+7,cy+1,7,6.6,[C.mus[0],C.mus[0],C.mus[1],C.mus[1]]]],0);T.blob([[cx+7,cy+1,5.7,5.7,[C.steel[1],C.steel[2],'#ffffff','#ffffff']]],0);
    const ix=cx+6+gx,iy=cy+1+gy;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){const d=Math.hypot(a,b);if(d<3.1&&Math.hypot(ix+a-cx-7,iy+b-cy-1)<5.2)T.part([[ix+a,iy+b,d<1.5?C.ink:d<2.4?'#3f9be0':'#1f5aa8']],0)}T.part([[ix-1,iy-1,'#ffffff'],[cx+4,cy-3,'#ffffff'],[cx+5,cy-3,'#ffffff']],0);
    // the painted eye, brow, nose and rosy cheek
    T.map(EYE[eyes],{k:C.ink,w:'#ffffff'},cx-11,cy-2,0);T.part(BROW[eyes].map(([a,b])=>[cx-12+a,cy-6+b,C.hair[1]]),0);T.part([[cx-3,cy+3,C.skin[0]],[cx-4,cy+4,C.skin[0]],[cx-3,cy+5,C.skin[0]],[cx-2,cy+5,C.skin[0]],[cx-4,cy+3,C.skin[3]]],0);
    T.part([[-13,6],[-12,6],[-11,6],[-13,7],[-12,7],[-11,7],[-10,7]].map(([a,b])=>[cx+a,cy+b,'#ff9c86']),0);
    T.map(MOUTH[mouth],{k:C.ink,w:'#ffffff',t:C.cream[3],T:C.cream[1],m:'#5a1430',r:'#ff7f92'},cx-10,cy+8,0);
    T.part([[cx+15,cy+5,C.mus[0]],[cx+14,cy+6,C.ten],[cx+13,cy+8,C.ten],[cx+12,cy+10,C.ten]],0)})}
  const beat=['heart',0];
  function torso(has,pump){return piece('t'+has+pump,64,56,32,43,T=>{const cx=32,t0=14; // held by the waist
    pxPoly(T,[[cx-17,t0+3],[cx-13,t0],[cx+13,t0],[cx+17,t0+3],[cx+17,t0+9],[cx+14,t0+18],[cx+13,t0+29],[cx-13,t0+29],[cx-14,t0+18],[cx-17,t0+9]],(x,y)=>{const u=(x-cx+17)/34,v=(y-t0)/29,t=v<.06?3:u<.16||u<.3&&v<.35?3:u<.72?2:u<.9?1:0;return x<cx-1?C.skin[Math.max(1,t)]:fibre(x,y,t,2)},1);
    T.part([[cx-15,t0+11,C.skin[1]],[cx-14,t0+12,C.skin[1]],[cx-13,t0+12,C.skin[1]],[cx-12,t0+12,C.skin[1]]],0);
    // the window in his chest
    const wx=cx+.5,wy=t0+15,IN=['#8a6250','#b48c6c','#cfab84','#cfab84'];pxPoly(T,[[wx-9,wy-12],[wx+10,wy-12],[wx+12,wy-9],[wx+11,wy+10],[wx+8,wy+12],[wx-7,wy+12],[wx-10,wy+9],[wx-11,wy-9]],(x,y)=>x<wx-8||y<wy-10?C.cream[1]:x>wx+9||y>wy+9?C.cream[3]:IN[y<wy-4?0:1],1);
    for(const[a,m]of[[-10,['...aab.','..aabb.','.aabbbb','.aabbbb','aabbbcb','aabbbbb','abbccbb','abbbbbb','abbbbcc','abbcccc','cccc...']],[2,['.aab...','.aabb..','bbabbb.','bbbbbb.','bcbbbbc','bbbbbbc','.bbccbc','..bbbbc','..bbbbc','ccccbbc','...cccc']]])T.map(m,{a:C.lung[3],b:C.lung[2],c:C.lung[1]},wx+a,wy-9,1);T.limb([wx-.5,wy-12],[wx-.5,wy-6],2.4,2.4,C.cream,1).limb([wx-.5,wy-6],[wx-4,wy-3],1.8,1.6,C.cream).limb([wx-.5,wy-6],[wx+4,wy-3],1.8,1.6,C.cream);
    // coils of plastic sausage
    for(const[j,w]of[[5,8],[8.6,7]])T.limb([wx-w,wy+j],[wx+w,wy+j],3.6,3.6,C.gut,1);for(const[a,b]of[[-7,7],[7,7]])T.blob([[wx+a,wy+b,2.4,3.2,C.gut]],1);
    const p=pen(T);if(has[2]==='1')stamp(p,ORG.liver,OK,wx-3,wy+1.5,0,.95);else T.part(Array.from({length:26},(_,i)=>[wx-9+i%13,wy+1+(i/13|0)*2,'#8a6250']),0);if(has[1]==='1')stamp(p,ORG.stomach,OK,wx+6,wy+2,0,.8);if(has[0]==='1')stamp(p,ORG.heart,OK,wx+1,wy-6,0,pump?1.12:.92);else T.blob([[wx+1,wy-5,3,3.6,['#5a3a3c','#5a3a3c','#6e4844','#6e4844']]],0);
    for(const[a,b]of[[-13,3],[13,3],[-11,26],[11,26]])T.part([[cx+a,t0+b,C.steel[3]],[cx+a+1,t0+b+1,C.steel[0]]],0)})} // four little screws
  const hips=()=>piece('hips',48,32,24,12,T=>{pxPoly(T,[[10,10],[38,10],[39,21],[27,23],[24,18],[21,23],[9,21]],(x,y)=>y<12?C.shorts[3]:x<13?'#ffffff':x>35?C.steel[1]:x<22?C.shorts[2]:C.shorts[1],1);T.part(Array.from({length:26},(_,i)=>[11+i,10,'#ffffff']),0)});
  const leg=kind=>piece('leg'+kind,40,44,22,8,T=>{const R=kind?C.mus:C.skin;T.limb([22,8],[21,15],10,8.6,R,1).limb([21,14],[21,23],8.6,6.4,R,0);if(kind)T.part(T.g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x,y,c===C.mus[2]?fibre(x,y,2,1):c]]:[])),0);
    T.part([[18,15,kind?C.cream[2]:R[3]],[19,15,kind?C.cream[3]:R[3]],[20,15,kind?C.cream[2]:R[1]],[19,16,kind?C.cream[1]:R[1]]],0);T.blob([[17.5,25,7,3.4,kind?C.mus:C.skin],[21,23,3.6,3.6,kind?C.mus:C.skin,1]],1);for(const i of[0,2,4])T.part([[11+i,26,kind?C.ten:C.skin[0]]],0);if(kind)T.part([[22,19,C.ten],[22,20,C.ten],[22,21,C.ten]],0)});
  // an arm: shoulder, elbow, hand. fist: the hand is closed
  function arm(T,a,h,kind,bend=1,fist=0,sep=1){const R=kind?C.mus:C.skin,dx=h[0]-a[0],dy=h[1]-a[1],L=Math.hypot(dx,dy)||1,q=Math.max(0,Math.sqrt(Math.max(0,13.5*13.5-L*L/4)))*bend,e=[(a[0]+h[0])/2-dy/L*q,(a[1]+h[1])/2+dx/L*q];
    T.limb(a,e,8.4,7,R,sep).limb(e,h,7.2,5.4,R,0);if(kind){for(const[p,q]of[[a,e],[e,h]])for(const u of[.3,.55,.8]){const x=p[0]+(q[0]-p[0])*u,y=p[1]+(q[1]-p[1])*u;T.part([[x,y,C.mus[1]],[x+1,y+1,C.mus[1]],[x-1,y,C.mus[3]]],0)}T.blob([[e[0],e[1],2.4,2.4,C.cream]],0)}
    T.blob([[a[0],a[1],4.8,4.8,R]],0).blob([[h[0],h[1],4.3,4.2,R]],1);const n=[dx/L,dy/L];if(!fist)for(const s of[-1,0,1])T.limb([h[0]+n[0]*2-n[1]*s*2.4,h[1]+n[1]*2+n[0]*s*2.4],[h[0]+n[0]*7-n[1]*s*3.6,h[1]+n[1]*7+n[0]*s*3.6],2.6,2.2,R,0);if(kind)T.part([[h[0]-n[0]*4,h[1]-n[1]*4,C.ten],[h[0]-n[0]*4-n[1],h[1]-n[1]*4+n[0],C.ten]],0);return T}
  const armPiece=(kind,bent)=>piece('arm'+kind+bent,56,56,28,28,T=>bent?arm(T,[17,37],[40,34],kind,-1.05):arm(T,[28,28],[28,53-8],kind,.25));
  function stand(S,X,G,top,sway=0){ // a round base on a spring, and the steel pole up his back
    const b=G-1;S.limb([X,b-7],[X+sway,top],4,4,C.steel,1);const o=[],h=b-7-(top+14);const n=4,y0=b-7,y1=Math.min(b-10,b-7-Math.max(4,Math.min(15,(y0-top)*.42)));for(let i=0;i<=n*16;i++){const u=i/(n*16),q=u*n*TAU_;o.push([X+sway*u*.4+Math.cos(q)*6,y0+(y1-y0)*u,C.steel[Math.sin(q)>.2?3:Math.sin(q)>-.5?2:0]],[X+sway*u*.4+Math.cos(q)*6,y0+(y1-y0)*u+1,C.steel[Math.sin(q)>.2?2:1]])}S.part(o,1);
    pxPoly(S,[[X-21,b-3],[X-18,b-7],[X+18,b-7],[X+21,b-3],[X+21,b+1],[X-21,b+1]],(x,y)=>y<b-5?C.wood[3]:y<b-3?C.wood[2]:x<X-8?C.wood[2]:C.wood[y>b-1?0:1],1);S.map(['ggggggggg','gd.dd.dgg'.replace(/\./g,'g'),'ggggggggg'],{g:C.gold[2],d:C.gold[0]},X-15,b-3,0)}

  // ---- the ways he can be put together. Each piece: where it is held, and how far it is turned
  const PARTS=['base','legB','legA','hips','torso','armB','armA','head','liver','stomach','heart'],AT={
    whole:{base:[150,94,0],legB:[159,66,0],legA:[141,66,0],hips:[150,63,0],torso:[150,65,0],armB:[166,43,-30],armA:[134,43,30],head:[149,39,0],liver:[148,52,0],stomach:[156,53,0],heart:[151,45,0]},
    diagram:{base:[150,96,0],legB:[172,70,-14],legA:[127,70,14],hips:[149,75,0],torso:[150,67,0],armB:[182,34,-24],armA:[117,33,24],head:[150,36,0],liver:[112,79,0],stomach:[188,78,0],heart:[182,20,0]},
    heap:{base:[156,94,0],legB:[176,90,80],legA:[130,91,-82],hips:[146,84,12],torso:[164,90,64],armB:[186,88,60],armA:[118,90,-70],head:[136,92,-16],liver:[112,90,0],stomach:[188,80,20],heart:[157,70,-14]},
    wrong:{base:[150,94,0],legB:[170,48,-138],legA:[130,49,138],hips:[150,27,180],torso:[150,28,180],armB:[169,70,-24],armA:[130,70,24],head:[150,88,0],liver:[152,42,180],stomach:[134,18,-30],heart:[150,11,0]}};
  const DIGIT=['.#.##..#..#.###','##...#.#.#..###','##...#.#...###.','#.##.####..#..#','####..##...###.','.###..##.#.#.#.','###..#.#.#..#..','.#.#.#.#.#.#.#.','.#.#.#.###..#..'];
  function label(S,n,x,y,tx,ty){const L=Math.max(Math.abs(tx-x),Math.abs(ty-y))|0,o=[];for(let i=0;i<=L;i++)o.push([x+(tx-x)*i/L,y+(ty-y)*i/L,'#ffffff']);S.part(o,1);S.part(Array.from({length:81},(_,i)=>[tx-4+i%9,ty-4+(i/9|0),(i%9===0||i%9===8)&&(i<9||i>71)?null:'#ffffff']),1);S.part([...DIGIT[n]].flatMap((c,i)=>c==='#'?[[tx-1+i%3,ty-2+(i/3|0),'#2a3f8f']]:[]),0)}
  const LAB=[['head',-8,-16,117,10],['armA',-3,12,97,55],['heart',0,0,190,8],['torso',10,-24,193,52],['liver',-4,0,95,70],['legA',-4,14,106,90],['stomach',2,2,194,92]];

  function modelDraw(p){
    const{x=0,hop=0,sp=0,lean=0,hd=[0,0],ha=0,eyes='grin',mouth='grin',gx=0,gy=0,nh=[-10,18],fh=[10,19],nb=1,fb=-1,la=0,lb=0,has='111',pump=0,armOff=0,held=0,ha2=0,from='',to='',u=0,lab=0,bump=0,off=0,kick=0}=p,S=bossSheet(),X=BX+x,G=BG_-hop;if(off)return S.done();
    if(to){ // in pieces
      const q=n=>{const a=AT[from][n],b=AT[to][n],i=PARTS.indexOf(n),v=Math.max(0,Math.min(1,u*1.7-(to==='wrong'?i*.07:(i*5%7)*.05))),e=to==='heap'?v*v:to==='wrong'?1-(1-v)**2:1-(1-v)**3,arc=to==='wrong'?Math.sin(v*3.14)*24:to==='heap'&&u>=1?0:0;return[a[0]+(b[0]-a[0])*e+x,a[1]+(b[1]-a[1])*e-hop-arc-(n==='base'?0:bump*(1+i%3)*2),a[2]+(b[2]-a[2])*e]};
      const O=to==='heap'&&u>.6||from==='heap'&&u<.4?['base','torso','hips','legB','armB','legA','head','armA','liver','stomach','heart']:to==='wrong'?['base','legB','legA','hips','torso','armB','armA','head','liver','stomach','heart']:PARTS;
      for(const n of O){const[a,b,r]=q(n);if(n==='base'){stand(S,a,b,b-(to==='wrong'&&u>.3?11:to==='heap'?16*(1-u)+12:to==='diagram'?16:24))}
        else if(n==='legA'||n==='legB')place(S,leg(n==='legB'?1:0),a,b,r+(n==='legA'?kick:-kick));else if(n==='hips')place(S,hips(),a,b,r);else if(n==='torso')place(S,torso('000',0),a,b,r);else if(n==='armA'||n==='armB')place(S,armPiece(n==='armB'?1:0,0),a,b,r+(n==='armA'?-kick:kick)*.5);
        else if(n==='head')place(S,head(eyes,mouth,gx,gy),a,b,r+ha);else{const T=bossSheet();stamp(pen(T),ORG[n],OK,a,b,r);S.part(T.g.flatMap((w,j)=>w.flatMap((c,i)=>c?[[i,j,c]]:[])),0)}}
      for(let i=0;i<lab;i++){const[n,dx,dy,tx,ty]=LAB[i],[a,b]=q(n);label(S,i,a+dx,b+dy,tx,ty)}
      return clipGround(S).done()}
    const B=bossSheet(),w=63+sp,H=G-BG_; // the waist
    // everything above the spring leans together
    place(B,leg(1),X+9,w+3,lb);place(B,leg(0),X-9,w+3,la);
    const far=[X+16,w-20],near=[X-16,w-20];if(armOff!==1)arm(B,far,[far[0]+fh[0],far[1]+fh[1]],1,fb,held===2);else B.blob([[far[0]-1,far[1],3,3.4,C.cream]],1).part([[far[0],far[1],C.steel[0]]],0);
    place(B,hips(),X,w,0);place(B,torso(has,pump),X,w+2,0);
    place(B,head(eyes,mouth,gx,gy),X-1+hd[0],w-24+hd[1],ha);
    if(hd[1]<-3){const o=[];for(let i=0;i<40;i++){const v=i/40;o.push([X-1+hd[0]*v+Math.cos(v*22)*4,w-25+(hd[1]+1)*v,C.steel[Math.sin(v*22)>0?3:1]])}B.part(o,1)} // the neck is a peg with a spring in it
    const h=[near[0]+nh[0],near[1]+nh[1]];if(armOff===1&&held===1)place(B,armPiece(1,1),h[0]-1,h[1]-3,ha2);arm(B,near,h,0,nb,held===1);
    const sway=lean*.36;stand(S,X,G,G-32+sp,sway*1.2);
    place(S,{T:B,px:X,py:88},X,88-hop,lean);
    return clipGround(S).done();
  }

  // ---- moves
  const P0={dx:0,y:0,x:0,hop:0,sp:0,lean:0,hd:[0,0],ha:0,eyes:'grin',mouth:'grin',gx:-1,gy:0,nh:[-11,17],fh:[11,18],nb:1,fb:-1,la:0,lb:0,has:'111',pump:0,armOff:0,held:0,ha2:0,from:'',to:'',u:0,lab:0,bump:0,off:0,kick:0};
  const TADA={nh:[-15,-15],fh:[15,-15],nb:-1,fb:1,mouth:'open',la:14,lb:-14,hd:[0,-1]};
  const hopIn=(k,n,h)=>{const u=k/n,y=Math.sin(u*3.14);return{y:y*h,sp:k<1?7:k<2?3:-y*3,la:18*Math.sin(u*6.28)+y*10,lb:-14*Math.sin(u*6.28)+y*12,nh:[-12,17-y*20],fh:[12,18-y*20],nb:y>.5?-1:1,fb:y>.5?1:-1}};
  const HIT={dx:6,hd:[5,-13],ha:20,eyes:'hurt',mouth:'wave',lean:13,nh:[-19,-8],fh:[17,-10],nb:-1,fb:1,la:34,lb:24,gx:2,gy:-2};
  const ESC=[5,7,4,14,6,8,9,8,18];
  MONSTERS.model=boss4(modelDraw,P0,{
    // three great hops on his spring. At the last one his insides fly out, and he catches every one of them
    arrive:[[(k,u)=>({...hopIn(k,9,7),dx:98-36*u,mouth:'open',lean:-6}),9],[(k,u)=>({...hopIn(k,9,8),dx:62-34*u,mouth:'open',lean:-6}),9],[(k,u)=>({...hopIn(k,10,10),dx:28-28*u,mouth:'open',lean:-6}),10],[{sp:13,eyes:'shut',mouth:'wave',has:'000',nh:[-14,10],fh:[14,10],la:-26,lb:26},3,1],
      [{sp:-5,eyes:'up',mouth:'o',has:'000',gy:-2,nh:[-12,-16],fh:[13,-16],nb:-1,fb:1,hd:[0,-2]},7,3],[k=>({has:'100',sp:k<2?5:0,eyes:'up',mouth:'open',gy:-2,nh:[-12,-16],fh:[13,-16],nb:-1,fb:1}),5],[k=>({has:'110',sp:k<2?5:0,eyes:'up',mouth:'open',gy:-2,nh:[-12,-16],fh:[13,-16],nb:-1,fb:1}),5],[{sp:7,has:'111',eyes:'shut',mouth:'grin',nh:[-6,8],fh:[-3,10]},3,1],[{...TADA,sp:-3},8,2,'back'],[{},4,4]],
    // his glass eye wanders off by itself. He gives his head a knock, and it rolls round and stops
    idle:[[(k,u)=>{const b=Math.sin(u*TAU_*3),e=k<22?0:k<48?1:k<58?2:0,a=(k-22)*.16;return{sp:b*1.6,la:Math.sin(u*TAU_*3+.8)*9,lb:-Math.sin(u*TAU_*3+.4)*7,nh:[-11,17+b*.7],pump:k%12<3?1:0,gx:e===1?Math.round(Math.min(1,(k-22)/6)*2.4*Math.sin(a+.6)):e===2?Math.round(Math.cos(k*1.5)*2.4):-1,gy:e===1?Math.round(-Math.min(1,(k-22)/6)*2.2*Math.cos(a*.7)):e===2?Math.round(Math.sin(k*1.5)*2.4):0,
      eyes:k===8||k===9||k===48||k===49?'shut':k>=36&&k<48?'up':'grin',mouth:k>=36&&k<48?'o':k>=59&&k<68?'open':'grin',fh:k>=38&&k<54?(k<44?[13-(k-38)*.2,18-(k-38)*7]:k<47?[13,-25]:k<49?[-1,-27]:[13,-18+(k-49)*7]):[11,18+b*.7],fb:k>=38&&k<54?1:-1,ha:k>=47&&k<50?-6:k>=50&&k<53?3:0,lean:k>=47&&k<50?-1.5:0}},72]],
    // out come the organs, round and round they go, and off to the student one after another
    juggle:[[{nh:[6,9],fh:[-20,9],nb:1,fb:-1,eyes:'grin',mouth:'o',sp:3,ha:-4},5,3],[(k,u)=>{const s=Math.sin(k*1.05);return{has:'000',lean:7,eyes:'up',gy:-2,mouth:'open',nh:[-20,1+s*4],fh:[-34,-1-s*4],nb:1,fb:1,sp:Math.abs(s)*3,la:10*s,lb:-10*s,hd:[1,0],ha:3}},17,2],
      ...[0,1,2].map(i=>[k=>({has:'000',lean:k<2?9:-9,eyes:'angry',mouth:'open',nh:k<2?[-6,-19]:[-22,2],nb:k<2?-1:1,fh:[10,-4+k],fb:1,sp:k<2?4:-1,la:k<2?-10:20,lb:k<2?-16:12,ha:k<2?6:-6}),5,1]),
      [{has:'000',eyes:'wide',mouth:'open',nh:[-14,-6],fh:[14,-6],nb:-1,fb:1},3,2],[k=>({has:'100',lean:Math.max(0,6-k*2),eyes:k<2?'shut':'up',mouth:'open',nh:[-14,-6],fh:[14,-6],nb:-1,fb:1,sp:k<2?5:0}),5,1],[k=>({has:'110',lean:Math.max(0,6-k*2),eyes:k<2?'shut':'up',gy:-2,mouth:'open',nh:[-14,-6],fh:[14,-6],nb:-1,fb:1,sp:k<2?5:0}),5,1],
      [{has:'110',eyes:'hurt',mouth:'o',ha:-8,sp:6,hd:[0,2]},4,1],[{has:'111',eyes:'shut',mouth:'grin',nh:[8,8],sp:4},5,1],[{...TADA,sp:-2},7,3],[{},4,4]],
    // he unplugs his own arm, winds up and sends it round behind the student
    arm:[[{nh:[14,-3],fh:[4,12],nb:1,fb:1,eyes:'grin',mouth:'grin',held:0,lean:3,sp:2},6,4],[k=>({nh:[15+wob(k,1),-3],fh:[4+wob(k,1),11],nb:1,fb:1,eyes:'shut',mouth:'wave',lean:3+wob(k,1),sp:4}),5],[{armOff:1,held:1,ha2:-20,nh:[-15,-16],nb:-1,lean:4,eyes:'wide',mouth:'open',sp:-3,la:14,lb:-14},3,1,'back'],
      [k=>({armOff:1,held:1,ha2:-20-k*47,nh:[-13+Math.cos(k*.9)*3,-18+Math.sin(k*.9)*2],nb:-1,lean:12,eyes:'angry',mouth:'grin',sp:4,la:-12,lb:-18}),7,3],[{armOff:1,nh:[-24,-2],nb:1,lean:-15,eyes:'angry',mouth:'open',sp:-3,la:28,lb:20},2,1],[{armOff:1,nh:[-24,4],nb:1,lean:-13,eyes:'grin',mouth:'grin',la:18,lb:14},8,3],
      [{armOff:1,nh:[-20,-12],nb:-1,lean:-2,eyes:'up',mouth:'grin'},7,4],[{armOff:1,held:1,ha2:40,nh:[-13,-12],nb:-1,lean:10,eyes:'shut',mouth:'open',sp:4},4,1],[{armOff:1,held:1,ha2:-10,nh:[12,-6],nb:1,lean:2,eyes:'grin',mouth:'grin'},5,3],[{nh:[12,-2],fh:[10,-18],fb:1,sp:4,eyes:'shut'},3,1],[k=>({fh:[12,-16+(k%4<2?3:0)],fb:1,eyes:'grin',mouth:'open',nh:[-10,12]}),7,1],[{},4,4]],
    hurt:[[HIT,6,1],[{hd:[-2,3],ha:-10,sp:7,eyes:'wide',mouth:'o',lean:-4,la:-12,lb:-16,gx:-2,gy:1},4,2],[{},4,3]],
    // screw by screw he comes undone... a diagram from the textbook... a heap... and then he builds himself again, nearly right
    escape:[[HIT,ESC[0],1],[k=>({lean:wob(k,2.2),sp:wob(k,1)+1,eyes:'wide',mouth:'wave',hd:[wob(k+1,1),-1],la:wob(k,9),lb:wob(k+1,9),nh:[-12+wob(k,1),14],fh:[12+wob(k+1,1),14]}),ESC[1]],[(k,u)=>({from:'whole',to:'diagram',u,eyes:'wide',mouth:'o'}),ESC[2]],
      [k=>({from:'whole',to:'diagram',u:1,eyes:k<9?'wide':k%4<2?'shut':'wide',mouth:'o',gx:k%8<4?-2:2,lab:Math.min(7,1+(k>>1)),bump:Math.sin(k*.5)*.4}),ESC[3]],[(k,u)=>({from:'diagram',to:'heap',u,eyes:'wide',mouth:'open'}),ESC[4]],[k=>({from:'diagram',to:'heap',u:1,bump:k<3?[1.6,2,.8][k]:0,eyes:k<3?'hurt':k<6?'shut':'grin',mouth:k<3?'wave':k<6?'grin':'open',gx:k%4-2}),ESC[5]],
      [(k,u)=>({from:'heap',to:'wrong',u,eyes:'shut',mouth:'grin'}),ESC[6]],[k=>({from:'heap',to:'wrong',u:1,eyes:'grin',mouth:'open',kick:Math.sin(k*.9)*14,gx:-1}),ESC[7]],[(k,u)=>{const q=(k%6)/6;return{from:'heap',to:'wrong',u:1,eyes:k%6<1?'shut':'grin',mouth:'open',kick:Math.sin(k*1.05)*24,y:Math.sin(q*3.14)*13,dx:(k/18)**1.2*122}},ESC[8]],[{off:1,dx:130},2]]
  },{hits:{juggle:30,arm:32},shake:{arrive:28},gone:88});

  // ---- what the moves throw about: the organs, the arm, plastic bits and screws
  const PL=['#bf4348','#f7c79c','#fffaea','#ffffff'],SC=['#4a5c8e','#8ea3cf','#d3e0f6','#ffffff'];
  function flyingArm(p,x,y,a){const q=armPiece(1,1),c=Math.cos(rad(a)),s=Math.sin(rad(a)),at=(i,j)=>{const u=Math.round(28+i*c+j*s),v=Math.round(28-i*s+j*c);return q.T.g[v]&&q.T.g[v][u]};for(let j=-24;j<=24;j++)for(let i=-24;i<=24;i++){const g=at(i,j);if(g)p(x+i,y+j,g);else if(at(i+1,j)||at(i-1,j)||at(i,j+1)||at(i,j-1))p(x+i,y+j,'#2a1430')}}
  const swish=(p,x,y,a,r,n=3)=>{for(let i=0;i<n;i++)for(let d=0;d<44;d+=2){const q=rad(a-i*120-d);if((d>>1)%2||d<20)p(x+Math.cos(q)*r,y+Math.sin(q)*r,d<14?'#ffffff':'#ffb090')}};
  BOSS_FX.model=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=BX,org=(i,X,Y,a)=>stamp(p,ORG[KINDS[i]],OK,X,Y,a);
    if(mv==='arrive'){for(const[t,X]of[[9,x+74],[18,x+32]]){puff(p,k-t,X-14,GY,8,BC.snow,t);puff(p,k-t,X+14,GY,8,BC.snow,t+1)}
      const s=k-28;for(const d of[-1,1])puff(p,s,x+d*22,GY,11,BC.snow,d+4);ring(p,s,x,GY+2,16,62,BC.snow,.22,9);
      for(let i=0;i<3;i++){const e=[10,15,20][i],u=s/e;if(s>=0&&s<e)org(i,x+[1,7,-3][i]+Math.sin(u*3.14)*[-30,30,2][i],48-Math.sin(u*3.14)*[30,33,42][i],k*[17,-14,11][i]);star(p,s-e,x+[1,6,-3][i],50,9,BC.gold)}
      for(const X of[x-32,x+34])glint(p,k-54,X,20,4)}
    if(mv==='idle'){const q=k%72;if(q>=47&&q<52){const s=q-47;for(const a of[-2.3,-1.6,-.9])for(let d=0;d<3;d++)p(x+18+Math.cos(a)*(4+s+d)+3,12+Math.sin(a)*(4+s+d),'#ffe27a')}if(q>=59)glint(p,q-60,x+6,28,3,BC.snow)}
    if(mv==='juggle'){ // a ring of three between his two hands, high over them
      if(k>=5&&k<22)for(let i=0;i<3;i++){const u=((k-5)/9+i/3)%1,up=u<.62,v=up?u/.62:(u-.62)/.38;org(i,up?112+v*22:134-v*22,up?46-Math.sin(v*3.14)*37:46+Math.sin(v*3.14)*3,k*20+i*90)}
      for(let i=0;i<3;i++){const go=24+i*5,hit=go+6,ty=GY-[34,24,40][i];if(k<22||k<go&&k>=22+i*0&&k<go){if(k>=22)org(i,i?(i===1?134:126)-(k-22)*.3:128,i?44+Math.sin(k*.9+i*2)*2:36,k*8);continue}
        const u=(k-go)/6;if(u<1){const X=112-u*(112-HX-14),Y=38+(ty-38)*u-Math.sin(u*3.14)*10;for(let d=2;d<15;d+=2)p(X+d*1.4,Y-d*.1,i===1?'#ffe08a':'#ffb0bc');org(i,X,Y,k*34)}
        else{const back=[11,11,10][i],v=(k-hit)/back,X0=HX+14;star(p,k-hit,HX+10,ty,10,BC.gold);bits(p,k-hit,HX+10,ty,9,PL,{sp:3,up:1.6,seed:i});ring(p,k-hit,HX+10,ty,3,16,BC.snow,.9,5);
          if(v<1){const tx=x+(i===2?-2:[1,6][i]),Y1=i===2?14:[46,54][i];org(i,X0+(tx-X0)*v,ty+(Y1-ty)*v-Math.sin(v*3.14)*[30,28,22][i],-k*24)}else if(i<2)star(p,k-hit-back,x+[1,6][i],50,9,BC.gold);
          else{const w=k-hit-back;star(p,w,x-2,16,9,BC.gold);if(w<5)org(2,x-4-w*3,12-Math.sin(w/5*3.14)*9+w*8,w*20);star(p,w-5,x-3,54,9,BC.gold)}}}}
    if(mv==='arm'){star(p,k-11,x+18,43,11,BC.gold);bits(p,k-11,x+18,43,10,SC,{sp:3,up:2,seed:3});if(k>=14&&k<21){const a=-k*47;for(let d=0;d<90;d+=5)p(x-20+Math.cos(rad(a+d))*19,20+Math.sin(rad(a+d))*15,d>50?'#ffffff':'#ffb090')}
      const s=k-22;if(s>=0&&s<18){const u=s/17,q=u*TAU_,X=64+Math.cos(q)*48,Y=48-Math.sin(q)*30+(u>.4&&u<.75?6:0);swish(p,X,Y,-k*52,17);flyingArm(p,X,Y,-k*52)}
      star(p,k-32,HX-4,GY-28,17,BC.gold);bits(p,k-32,HX+2,GY-26,20,PL,{sp:4,seed:5,dir:.8});ring(p,k-32,HX+2,GY+2,8,44,BC.snow,.22,8);puff(p,k-40,x,GY,8);star(p,k-49,x+18,43,10,BC.gold)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<12){bits(p,k,x-10,GY-46,14,PL,{sp:3.2,seed:2});for(let i=0;i<4;i++){const u=k-i*.5;if(u>=0&&u<13){const X=x-6+(i-1.5)*u*2.6,Y=GY-56-u*3.4+u*u*.42;p(X,Y,SC[3]);p(X+1,Y,SC[2]);p(X-1,Y,SC[2]);p(X,Y+1,SC[1]);p(X,Y+2,SC[1])}}}
    if(mv==='escape'){const at=i=>ESC.slice(0,i).reduce((a,b)=>a+b,0),pop=k-at(2);star(p,pop,x,46,16,BC.gold);bits(p,pop,x,48,22,SC,{sp:4.4,up:2,seed:8});
      if(k>at(3)&&k<at(4)&&(k-at(3))%2===1&&k-at(3)<14){const[,,,X,Y]=LAB[Math.min(6,(k-at(3)-1)>>1)];glint(p,2,X,Y,3,BC.snow)}
      const h=k-at(5)+1;for(const X of[118,140,164,186])puff(p,h-(X%3),X,GY,8,BC.snow,X);bits(p,h,x,GY-6,20,PL,{sp:3.6,up:2.4,seed:9});
      const w=k-at(6);for(let i=0;i<5;i++)star(p,w-2-i*1.6,x+[0,-18,18,-8,6][i],[80,44,42,64,14][i],8,BC.gold);for(const X of[x-34,x+34])glint(p,k-at(7)-1,X,18,5);
      const g=k-at(8);for(const[t,X]of[[0,0],[6,32],[12,74]]){puff(p,g-t,x+X-14,GY,8,BC.snow,t);puff(p,g-t,x+X+14,GY,8,BC.snow,t+2)}}
  };
}
if(typeof module!=='undefined')module.exports={};
