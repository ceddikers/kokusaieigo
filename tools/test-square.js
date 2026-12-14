// node tools/test-square.js : walking in the village square. Nobody walks through things, jumps, or is in two places.
const A=require('assert');
Object.assign(globalThis,require('../js/hero-art.js'),require('../js/square-art.js'));
const{Square:S,NICK}=require('../js/square.js'),ok=(n,f)=>{f();console.log('ok  '+n)};
const inSolid=(x,y)=>SQ_SOLID.find(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<1),inBounds=(x,y)=>x>=16&&x<=SQ.W-16&&y>=SQ.TOP&&y<=SQ.H-12;
let seed=1;const r=()=>(seed=seed*16807%2147483647)/2147483647;

ok('every walk you can ask for goes round things, without jumps',()=>{
  for(let n=0;n<20000;n++){
    const a=S.out([r()*SQ.W,r()*SQ.H]),b=[r()*SQ.W,r()*SQ.H],w=S.route(a,b);let last=null;
    for(const p of w.pts){A(p.every(Number.isFinite));A(!inSolid(...p),'through something: '+p);A(inBounds(...p));if(last)A(Math.hypot(p[0]-last[0],p[1]-last[1])<45,'jump from '+last+' to '+p);last=p}
    A(Math.hypot(w.pts[0][0]-a[0],w.pts[0][1]-a[1])<1.5,'starts where you stand');
  }});
ok('120 students strolling for an hour: no jumps, never inside anything',()=>{
  for(let i=0;i<120;i++){const p={seed:S.seedOf(1101+i)};let x,y;
    for(let t=1.8e9;t<1.8e9+3600;t+=.25){S.stroll(p,t);A(!inSolid(p.x,p.y));A(inBounds(p.x,p.y));if(x!=null)A(Math.hypot(p.x-x,p.y-y)<14,'jump '+Math.hypot(p.x-x,p.y-y));x=p.x;y=p.y}}});
ok('two screens show the same person in the same place',()=>{
  const a={seed:S.seedOf(1217)},b={seed:S.seedOf('1217')};for(let t=1.8e9;t<1.8e9+300;t+=1)S.stroll(a,t);S.stroll(a,1.8e9+500);S.stroll(b,1.8e9+500);A.deepEqual([a.x,a.y],[b.x,b.y])});
ok('nicknames: enough for everyone, all different, in both languages',()=>{
  A(NICK.adj.length*NICK.animal.length>=240);for(const l of Object.values(NICK))for(const k of[0,1]){const n=l.map(x=>x[k]);A(n.every(Boolean));A.equal(new Set(n).size,n.length)}});
ok('the ready-made grounds are what the code draws (if not: node tools/make-ground.js)',()=>{for(let n=0;n<4;n++)A(require('./make-ground.js').fresh(n),'ground '+n)});
