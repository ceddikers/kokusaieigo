// node tools/test-sled.js : the sled race. Fair, the right length, and the same monsters on every screen.
const A=require('assert');Object.assign(globalThis,require('../js/monster-art.js'));
const{SledCore:C}=require('../js/sled.js'),ok=(n,f)=>{f();console.log('ok  '+n)};
// a student who answers every `every` seconds and gets `right` of them right
function ride(every,right,seed){const r=C.rng(seed),m=C.fresh();let next=every;for(let i=0;i<4000&&m.fin==null;i++){C.step(m,.05);if(m.t>=next&&m.fin==null){const good=r()<right;C.answer(m,good);next=m.t+every*(.7+r()*.6)+(good?.26:1.5)}}return m.fin}
const mean=(e,p)=>{let s=0;for(let i=0;i<400;i++)s+=ride(e,p,i+1);return s/400};

ok('a race takes between half a minute and a minute and a half',()=>{
  const quick=mean(2,.95),usual=mean(4,.8),slow=mean(6,.5),none=ride(1e9,1,1);console.log('    quick '+quick.toFixed(0)+' s, usual '+usual.toFixed(0)+' s, slow '+slow.toFixed(0)+' s, no answers at all '+none.toFixed(0)+' s');
  A(quick>22&&quick<usual&&usual<slow&&slow<none&&none<90)});
ok('knowing the words beats guessing fast',()=>A(mean(4,.9)<mean(1.2,.25)-8));
ok('an average student wins a fair share against three monsters',()=>{
  let wins=0,last=0;for(let i=0;i<2000;i++){const me=ride(4,.8,i+1),b=C.bots(1.8e12+i*7919,3).map(x=>x.time);if(b.every(x=>me<x))wins++;if(b.every(x=>me>x))last++}console.log('    first '+Math.round(wins/20)+'%, last '+Math.round(last/20)+'%');A(wins>400&&wins<1500&&last<600)});
ok('monsters: the same on every screen, never backwards, all different',()=>{
  for(let i=0;i<300;i++){const go=1.8e12+i*12345,a=C.bots(go,3),b=C.bots(go,3);A.deepEqual(a,b);A.equal(new Set(a.map(x=>x.kind)).size,3);
    for(const x of a){let d=0;for(let t=0;t<70;t+=.1){const n=C.botAt(x,t).d;A(n>=d-1e-9,'backwards');d=n}A.equal(d,C.LEN)}}});
ok('places: finishers by time, then the rest by distance',()=>{const l=[{i:1,d:50,fin:null},{i:2,d:C.LEN,fin:50},{i:3,d:90,fin:null},{i:4,d:C.LEN,fin:44}];A.deepEqual(C.order(l).map(x=>x.i),[4,2,3,1])});
