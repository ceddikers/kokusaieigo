// The scenes tools/endgame-shot.js can take. all(a,b): words a to b mastered. A step is 'shot', a wait in ms, a selector to click, or a function(page).
module.exports=all=>{
  const gold=(a,b,n,day=0)=>Object.fromEntries(Array.from({length:b-a+1},(_,i)=>[a+i,[3,Date.now()-9*864e5,0,9,n,day]]));
  const mastered={words:all(627,670),asked:2400,right:2000,stage:42,level:22},far={...mastered,words:{...all(401,670),...gold(401,430,3),...gold(431,450,1)},stage:64,top:64,gold:98765,level:31};
  // the class boss: 39 classmates with their fights of the last days in the pretend Sheet, total damage altogether
  const class40=(total=5.4e6)=>async p=>p.evaluate(async total=>{const fights=i=>i%5?i%4+1:0,base=i=>60000+(i*7919%23)*21000;let all=0;for(let i=2;i<=40;i++)for(let f=0;f<fights(i);f++)all+=base(i)*(.8+f*.1);const hit=i=>base(i)*total/all,post=m=>fetch('/sheet',{method:'POST',body:JSON.stringify(m)}).then(r=>r.json()),own=localStorage.getItem('eigo.num').replace(/"/g,'');
    await Promise.all(Array.from({length:39},(_,k)=>k+2).map(async i=>{const num=own.slice(0,2)+String(i).padStart(2,'0');if(num===own)return;const look=randomLook((p,k)=>!(UNLOCKS.find(u=>u.part===p&&u.key===k)||{by:[]}).by.includes('raid'));look.pet='none';const log={};for(let f=0;f<fights(i);f++)log['2026-12-2'+(4+(f>>1))+'ab'[f%2]]=[Math.round(hit(i)*(.8+f*.1)),20+i,0];
      const m={act:'sync',num,rev:0,look,save:JSON.stringify({asked:300+i*9,right:200+i*7,stage:5+i,level:6,words:{},boss:{log,got:{}}})},r=await post(m);if(r.stale)await post({...m,rev:r.rev})}))},total);
  const again=p=>p.evaluate(()=>{for(const k of['board','raidnow'])localStorage.removeItem('eigo.'+k)}),raid=[class40(),again,2600,p=>p.reload(),2600],only=k=>p=>p.evaluate(k=>{PracticeCore.RAID.bosses.fill(k)},k);
  // answers the question right, whatever kind it is
  const right=p=>p.evaluate(()=>{const q=Practice.peek().q,i=document.querySelector('.practice .answer');if(i){i.value=WORDS.find(w=>w.n===q.n).w;i.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('.typed .main').click()}else document.querySelectorAll('.practice .choice')[q.c.indexOf(q.n)].click()});
  const scene={
    old:{save:mastered,open:'practice',steps:['shot','.tour-next',500,'shot','.tour-next',500,'shot','.tour-next',500,'shot','.tour-next',500,'shot','.tour-next',900]},
    oldon:{save:{...far,old:1},seen:['older'],open:'practice'},
    goldcheck:{save:{...far,old:1,words:{...all(627,670,3,Date.now()),...gold(401,626,1,1)}},seen:['older'],open:'practice',steps:[p=>p.evaluate(()=>{for(let i=0;i<40&&!document.querySelector('.line h1.gold');i++){const P=Practice.peek();P.phase='x';auditShow('home');document.querySelector('[data-tour=practice]').click()}}),1500]},
    words:{save:far,open:['book','mastered']},
    homesoon:{save:far,seen:['winter','raid'],steps:[600]},homesoon2:{save:{...mastered,stage:12},seen:['winter','raid'],steps:[600]},homesoon1:{save:far,noQuiz:1},homeraid:{save:far,seen:['raid','winter'],steps:[...raid]},homefirst:{save:{stage:12},steps:[...raid]},
    winter:{save:{...far,winter:{n:1,ice:23,made:40,perk:{atk:2,gold:1,skills:1}}},seen:['winter'],open:'winter',steps:['shot','.winter .tabs .tab:nth-child(2)',400,'shot','.winter .shop-act .main',400,'shot','.winter .shop-act .main',3500]},
    winterlock:{save:{stage:12,winter:{n:0,ice:4,made:4,perk:{}}},seen:['winter'],open:['winter','climb']},
  };
  // the camp, a fight (a question answered right, then the boss's attack), and each thing its attacks do
  const act=k=>p=>p.evaluate(k=>{PracticeCore.RAID.order.fill(k);PracticeCore.RAID.every=70},k),fight='.rcamp>.main';
  for(const k of['mammoth','gasha','titan','orochi','lexicon'])scene['raid-'+k]={save:far,seen:['raid'],steps:[...raid,only(k),'[data-tour=raid]',5200,'shot',act('slam'),fight,1500,right,900,'shot',right,1700,'shot']};
  for(const k of['ice','mute','slam'])scene['raidhit-'+k]={save:{...far,charge:{frost:9,cocoa:20,blizzard:30,fort:30}},seen:['raid'],steps:[...raid,act(k),'[data-tour=raid]',4500,fight,2300,'shot',2600,'shot']};
  for(const k of['mammoth','gasha','titan','orochi','lexicon'])scene['raidmeet-'+k]={save:far,seen:['raid'],steps:[...raid,only(k),'[data-tour=raid]',2700,'shot',450,'shot',450,'shot',450]}; // it arrives, and its name comes on
  // the whole raid's chart, and the raid after its end (over: the address has ?ends=-600, ten minutes ago)
  scene.raidwhole={save:far,seen:['raid'],steps:[...raid,'shot','[data-tour=raid]',4600,'shot','.rcamp .tab:last-child',700]};
  scene.raidover={over:1,save:far,seen:['raid'],steps:[...raid,'shot','[data-tour=raid]',4600,'shot','.rcamp .tab:first-child',700]};
  scene.raiddown={save:far,seen:['raid'],steps:[...raid,act('slam'),p=>p.evaluate(()=>{PracticeCore.RAID.slam=2}),'[data-tour=raid]',4500,fight,5200,'shot',right,1500]};
  scene.raidend={save:far,seen:['raid'],steps:[...raid,p=>p.evaluate(()=>{PracticeCore.RAID.secs=6}),'[data-tour=raid]',4500,fight,1500,right,1000,right,5200,'shot',6000]};
  scene.raidempty={save:far,seen:['raid'],steps:[again,p=>p.reload(),2600,'shot','[data-tour=raid]',4500,'shot',fight,1500,right,1500,right,1500,'shot','.exit',2500]};
  // a word to type, with KEYS=1 the game's own keyboard
  scene.raidkeys={save:far,seen:['raid'],steps:[again,p=>p.reload(),2600,'[data-tour=raid]',4500,fight,1200,async p=>{for(let i=0;i<25&&await p.evaluate(()=>Practice.peek().q.k)!=='type';i++){await right(p);await new Promise(r=>setTimeout(r,800))}},600]};
  scene.raidtour={save:far,steps:[...raid,'[data-tour=raid]',2500,...Array(7).fill(['shot','.tour-next',500]).flat()]};
  scene.raidtour2={save:{...far,charge:{frost:9,cocoa:20,blizzard:30,fort:30}},seen:['raid','fightTour'],steps:[...raid,'[data-tour=raid]',4500,fight,900,...Array(6).fill(['shot','.tour-next',1700]).flat()]};
  scene.hometour={save:far,seen:['winter','raid'],steps:[600,'.tour-help',500,...Array(4).fill(['.tour-next',300]).flat()]};
  scene.raidlook={save:far,seen:['raid'],steps:[class40(23e6),again,2600,p=>p.reload(),2600,'[data-tour=raid]',4500,'.rnav .plain:first-child',500]};
  // a boss that falls in this student's fight, and then the chest: they had done the most damage, so the prize is theirs
  scene.raidfall={save:{...far,boss:{log:{'2026-12-25a':[3000000,50,0]},got:{}}},seen:['raid'],steps:[class40(6.985e6),again,2600,p=>p.reload(),2600,'[data-tour=raid]',4500,'shot',fight,1200,right,1000,right,2500,'shot',4000,'shot',2600,'shot',900,'shot',900,'shot',900,'shot',2600]};
  scene.raidchest={save:{...far,boss:{log:{'2026-12-24a':[4100000,50,0],'2026-12-25a':[3900000,50,0]},got:{}}},seen:['raid'],steps:[class40(4e6),again,2600,p=>p.reload(),2600,'shot','[data-tour=raid]',4500,'shot','.rgold',900,'shot','.rgold',900]};
  scene.raidteach={num:'0001',noQuiz:1,save:far,seen:['raid'],steps:[...raid,only('orochi'),'[data-tour=raid]',4500,'shot','.rclass',3000,'shot',fight,2500]};
  // the new areas on the road, and a visiting boss (15 right answers today): it comes, is beaten, and leaves a crystal
  for(const[k,st]of[['area4',55],['area5',105],['area6',155],['area7',205]])scene[k]={save:{...far,stage:st,top:st},seen:['older'],open:'practice',steps:[4000,'shot',right,1500]};
  scene.visit={save:{...far,stage:14},seen:['older'],open:'practice',steps:[p=>p.evaluate(()=>{const s=Practice.peek().s;s.pday={...s.pday,d:s.quest.day,n:15}}),right,1200,right,3500,'shot',p=>p.evaluate(()=>{const P=Practice.peek();if(P.mon)P.mon.hp=1}),2500,'shot',6000,'shot',p=>p.evaluate(()=>{const P=Practice.peek();if(P.mon)P.mon.hp=1}),2500,'shot',2500,'shot']};
  return scene;
};
