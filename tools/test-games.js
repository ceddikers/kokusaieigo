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

ok('rooms: always whole, whatever arrives',()=>{for(const u of[null,'x',{},{wall:'nope',pet:'fox'},{wall:5}]){const r=H.tidy(u);for(const s of HOME_SLOTS)A(s.items.some(i=>i[0]===r[s.key]))}A.equal(H.tidy({pet:'fox'}).pet,'fox')});
ok('rooms: things cost gold once, never more than you have',()=>{
  let gold=100;const p={gold:()=>gold,spend:n=>{gold-=n}},h=H.fresh(),all=HOME_SLOTS.flatMap(s=>s.items.map(i=>i[0]));A.equal(new Set(all).size,all.length,'every thing has its own name');
  A(H.buy(h,'fox',p));A(!H.buy(h,'fox',p));A(!H.buy(h,'futon',p));A(!H.buy(h,'gun',p));H.buy(h,'bed',p);A(!H.buy(h,'tent',p));A(gold>=0);gold=1e9;for(const k of all)H.buy(h,k,p);A.equal(h.own.length,24);console.log('    everything together costs '+(1e9-gold)+' gold, the last thing '+H.price(h.own.slice(1)))});
