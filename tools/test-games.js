// node tools/test-games.js : the rules of the snowball fight, the tug of war and the rooms.
const A=require('assert');Object.assign(globalThis,require('../js/hero-art.js'),require('../js/monster-art.js'));Object.assign(globalThis,require('../js/more-monsters.js'));Object.assign(globalThis,require('../js/square-art.js'));Object.assign(globalThis,require('../js/square.js'));Object.assign(globalThis,require('../js/lobby.js'));
const{SnowCore:S}=require('../js/snowfight.js'),{TugCore:T}=require('../js/tug.js'),{HomeCore:H,HOME_SLOTS}=require('../js/home.js'),ok=(n,f)=>{f();console.log('ok  '+n)};
const go=i=>1.8e12+i*12345;

ok('snowballs: monsters throw only at the other team, inside the minute, the same on every screen',()=>{for(let i=0;i<500;i++)for(let s=0;s<6;s++){const l=S.bot(go(i),s);A.deepEqual(l,S.bot(go(i),s));A.deepEqual(S.clean(l,s),l);A(l.length>4&&l.length<16)}});
ok('snowballs: a student who knows the words helps the team win, without winning alone',()=>{
  const win=(right,every)=>{let w=0;for(let i=0;i<2000;i++){const r=Lobby.rng(i+1),m=S.fresh(),l=[];for(let t=every;t<S.TIME;){const good=r()<right;S.answer(m,good);if(m.ammo.length)l.push([t,1,m.ammo.shift()]);t+=every*(.7+r()*.6)+(good?.3:1.5)}const lists=[l,...[1,2,3,4,5].map(s=>S.bot(go(i),s))],[a,b]=S.score(lists);if(a>b)w++}return Math.round(w/20)};
  const good=win(.9,3.5),usual=win(.75,4.5),poor=win(.3,4);console.log('    wins: knows the words '+good+'%, usual '+usual+'%, guessing '+poor+'%');A(good>usual&&usual>poor);A(usual>45&&usual<90);A(poor<20)});
ok('snowballs: strange lists are refused',()=>{A.deepEqual(S.clean('x',0),[]);A.deepEqual(S.clean([[1,0,1],[2,2,1],[99,1,1],[5,'1',1],null,[3,1,50]],0),[[3,1,1]]);A.equal(S.clean(Array(500).fill([1,1,1]),0).length,60)});

ok('tug of war: both screens agree, whatever the answers',()=>{
  for(let i=0;i<5000;i++){const r=Lobby.rng(i+1),mk=()=>Array.from({length:Math.floor(r()*13)},()=>{const v=Math.round(300+r()*7000);return r()<.1?0:r()<.6?v:-v}),a=mk(),b=mk(),x=T.resolve(a,b,1000),y=T.resolve(b,a,1000);A.equal(x.pull,-y.pull||0);A.equal(x.start,y.start);A.equal(x.r,y.r);A.equal(x.over,y.over);if(a.length===12&&b.length===12)A(x.over);A(Math.abs(x.pull)<=T.WIN)}});
ok('tug of war: first right answer pulls, wrong answers do not',()=>{const w=(a,b)=>T.resolve([a],[b]).wins[0];A.equal(w(900,1200),1);A.equal(w(1500,1200),-1);A.equal(w(-300,5000),-1);A.equal(w(-300,-200),0);A.equal(w(0,-200),0);A.equal(w(7000,0),1)});
ok('tug of war: an average student beats a monster more often than not',()=>{
  const win=(p,ms)=>{let w=0;for(let i=0;i<3000;i++){const r=Lobby.rng(i+1),a=Array.from({length:12},()=>{const v=Math.round(ms*(.6+r()*.8));return r()<p?v:-v});if(T.resolve(a,T.bot(go(i))).pull>0)w++}return Math.round(w/30)};const usual=win(.8,3600),poor=win(.35,3500);console.log('    wins: usual '+usual+'%, guessing '+poor+'%');A(usual>50&&usual<92);A(poor>3&&poor<45)});

ok('rooms: always whole, whatever arrives',()=>{for(const u of[null,'x',{},{wall:'nope',pet:'fox'},{wall:5}]){const r=H.tidy(u);for(const q of H.SURF)A(HOME_SLOTS.find(s=>s.key===q).items.some(i=>i[0]===r[q]));A(Array.isArray(r.put)&&r.put.every(p=>H.placeable(p[0])))}A(H.tidy({pet:'fox'}).put.some(p=>p[0]==='fox'))});
ok('rooms: things go anywhere, each once, up to a limit; old rooms keep their things where they stood',()=>{
  const old=H.tidy({wall:'sky',bed:'kotatsu',pet:'fox',art:'clock',light:'fairy'});A.equal(old.wall,'sky');A.deepEqual(old.put.map(p=>p[0]).sort(),['clock','fairy','fox','kotatsu','plant']);
  A.deepEqual(old.put.find(p=>p[0]==='kotatsu'),['kotatsu',...H.SPOT.bed,1]);
  const r=H.tidy({put:[['sofa',300,5,-1],['sofa',0,.5,1],['clock',0,.1,1],['wood',0,.5],['none',0,.5],['tiles',0,.5],[7],'x']});
  A.deepEqual(r.put,[['sofa',96,.97,-1],['clock',0,.3,1]],'clamped, once each, only things that stand or hang');
  const many=HOME_SLOTS.flatMap(s=>s.items.map(i=>[i[0],0,.5,1]));A.equal(H.tidy({put:many}).put.length,H.MAX_PUT);
  A.deepEqual(H.tidy(H.tidy(old)),H.tidy(old),'tidy twice is the same');A(JSON.stringify(H.tidy({put:many})).length<1500,'fits the square easily')});
ok('rooms: ceiling things hang, small things stand on furniture, colours are kept, all the worlds are whole',()=>{
  const{HOME_WORLDS:W}=require('../js/home.js');A(H.isHung('chandelier')&&!H.onWall('chandelier')&&H.placeable('parfait'));
  const r=H.tidy({put:[['chandelier',10,.7,-1],['parfait',0,-.3,1],['teaset',0,-5,1],['sofa',0,-.3,1,3],['clock',0,.5,1,99],['fox',0,.5,1,2],['p-cat',0,.5,1]]});
  A.deepEqual(r.put,[['chandelier',10,0,1],['parfait',0,-.3,1],['teaset',0,-.6,1],['sofa',0,.04,1,3],['clock',0,.5,1],['fox',0,.5,1]],'a colour only for things, and no shop pets where there are none');A.deepEqual(H.tidy(r),r);
  globalThis.PETS={cat:{}};A.deepEqual(H.tidy({put:[['p-cat',0,.5,-1],['p-dog',0,.5,1],['p-constructor',0,.5,1]]}).put,[['p-cat',0,.5,-1]]);A(H.has({own:[],pets:()=>['cat']},'p-cat')&&!H.has({own:[]},'p-cat'));A(!H.buy({own:[]},'p-cat',{gold:()=>1e9,spend(){}}),'pets are only sold in the shop');delete globalThis.PETS;
  {globalThis.needWinter=require('../js/unlocks.js').needWinter;const k=W.cyber.wall[0],rich={gold:()=>1e9,spend(){}},h={own:[],winters:()=>4};A.equal(H.need(h,k),5);A(!H.buy(h,k,rich),'not before 5 New Winters');h.winters=()=>5;A.equal(H.need(h,k),0);A(H.buy(h,k,rich));h.winters=()=>0;A.equal(H.need(h,k),0,'what is owned stays');A.equal(H.need({own:[],winters:()=>0},W.cafe.wall[0]),0);delete globalThis.needWinter}
  A(!H.tidy({wall:'sky',bed:'kotatsu'}).put.some(p=>H.isHung(p[0])||H.slotOf(p[0]).key==='small'),'old rooms get nothing they did not have');
  const kinds=HOME_SLOTS.map(s=>s.key).filter(k=>k!=='pet').sort();A.equal(Object.keys(W).length,21);for(const w in W){A.deepEqual(Object.keys(W[w]).sort(),kinds,w);for(const q in W[w])A.equal(H.slotOf(W[w][q][0]).key,q)}
  const five={wall:W.ice.wall[0],floor:W.ice.floor[0],rug:'round',put:['light','decor'].map(q=>[W.ice[q][0],0,.5,1])};A.equal(H.airOf(five),null);five.put.push([W.ice.small[0],0,.5,1]);A.equal(H.airOf(five),'ice');
  const{WORLDS,UNLOCKS}=require('../js/unlocks.js');A.deepEqual(WORLDS.map(w=>w.key).sort(),Object.keys(W).sort());for(const w of WORLDS)A.deepEqual(UNLOCKS.filter(u=>u.world===w.key).map(u=>u.part).sort(),['back','face','hat','outfit','pet','weapon'])});
ok('rooms: things cost gold once, never more than you have, at a locked price',()=>{
  globalThis.PracticeCore=require('../js/practice-core.js');
  let gold=300;const p={gold:()=>gold,spend:n=>{gold-=n}},h=H.fresh(),all=HOME_SLOTS.flatMap(s=>s.items.map(i=>i[0]));A.equal(new Set(all).size,all.length,'every thing has its own name');
  A.equal(H.price('fox'),PracticeCore.shopPrice(20));A.equal(H.price('futon'),0);
  A(H.buy(h,'fox',p));A(!H.buy(h,'fox',p));A(!H.buy(h,'futon',p));A(!H.buy(h,'gun',p));H.buy(h,'bed',p);A(!H.buy(h,'castle',p));A(gold>=0);
  gold=1e12;for(const k of all)H.buy(h,k,p);A.equal(h.own.length,HOME_SLOTS.reduce((n,s)=>n+s.items.length-1,0));console.log('    everything together costs '+(1e12-gold).toLocaleString()+' gold')});
