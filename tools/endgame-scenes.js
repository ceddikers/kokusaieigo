// The scenes tools/endgame-shot.js can take. all(a,b): words a to b mastered. A step is 'shot', a wait in ms, a selector to click, or a function(page).
module.exports=all=>{
  const gold=(a,b,n,day=0)=>Object.fromEntries(Array.from({length:b-a+1},(_,i)=>[a+i,[3,Date.now()-9*864e5,0,9,n,day]]));
  const mastered={words:all(627,670),asked:2400,right:2000,stage:42,level:22},far={...mastered,words:{...all(401,670),...gold(401,430,3),...gold(431,450,1)},stage:64,top:64,gold:98765,level:31};
  const class40=async p=>p.evaluate(async()=>{const post=m=>fetch('/sheet',{method:'POST',body:JSON.stringify(m)}).then(r=>r.json()),any=(l,i)=>l[(i*7+3)%l.length];
    for(let i=2;i<=40;i++){const look=randomLook();look.pet='none';await post({act:'sync',num:'11'+String(i).padStart(2,'0'),rev:0,look,save:JSON.stringify({asked:300+i*9,right:200+i*7,stage:5+i,level:6,words:{}})})}});
  const boss=k=>p=>p.evaluate(k=>{const l=PracticeCore.RAID.bosses;l.splice(l.indexOf(k),1);l.unshift(k)},k),raid=[class40,p=>p.evaluate(()=>localStorage.removeItem('eigo.board')),p=>p.reload(),2600];
  // answers the question right, whatever kind it is
  const right=p=>p.evaluate(()=>{const q=Practice.peek().q,i=document.querySelector('.practice .answer');if(i){i.value=WORDS.find(w=>w.n===q.n).w;i.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('.typed .main').click()}else document.querySelectorAll('.practice .choice')[q.c.indexOf(q.n)].click()});
  const scene={
    old:{save:mastered,open:'practice',steps:['shot','.tour-next',500,'shot','.tour-next',500,'shot','.tour-next',500,'shot','.tour-next',500,'shot','.tour-next',900]},
    oldon:{save:{...far,old:1},seen:['older'],open:'practice'},
    goldcheck:{save:{...far,old:1,words:{...all(627,670,3,Date.now()),...gold(401,626,1,1)}},seen:['older'],open:'practice',steps:[p=>p.evaluate(()=>{for(let i=0;i<40&&!document.querySelector('.line h1.gold');i++){const P=Practice.peek();P.phase='x';auditShow('home');document.querySelector('[data-tour=practice]').click()}}),1500]},
    words:{save:far,open:['book','mastered']},
    homeraid:{save:far,steps:[...raid]},homefirst:{save:{stage:12},steps:[...raid]},
    winter:{save:{...far,winter:{n:1,ice:23,made:40,perk:{atk:2,gold:1,skills:1}}},seen:['winter'],open:'winter',steps:['shot','.winter .tabs .tab:nth-child(2)',400,'shot','.winter .shop-act .main',400,'shot','.winter .shop-act .main',3500]},
    winterlock:{save:{stage:12,winter:{n:0,ice:4,made:4,perk:{}}},seen:['winter'],open:['winter','climb']},
  };
  for(const k of['mammoth','gasha','titan','orochi','lexicon'])scene['raid-'+k]={save:far,seen:['raid'],steps:[...raid,p=>p.evaluate(k=>{PracticeCore.RAID.bosses.fill(k)},k),'[data-tour=raid]',5200,'shot',right,700,'shot',500,right,1800]};
  scene.raidtour={save:far,steps:[...raid,'[data-tour=raid]',2500,'shot','.tour-next',500,'shot','.tour-next',500]};
  // a boss with one hit left: it falls, the next one comes, and the chest opens
  scene.raidfall={save:{...far,raid:{got:0,from:1000}},seen:['raid'],steps:[...raid,p=>p.evaluate(()=>{const n=localStorage.getItem('eigo.num').replace(/"/g,''),h=Raid.hits(n,PracticeCore.load(JSON.parse(localStorage.getItem('eigo.prac.'+n))));PracticeCore.RAID.bosses=['lexicon','orochi'];PracticeCore.RAID.hp=()=>h+1}),'[data-tour=raid]',4500,right,1900,'shot',4500,'shot','.ropen',900]};
  scene.raidteach={num:'0001',noQuiz:1,save:far,seen:['raid'],steps:[...raid,p=>p.evaluate(()=>{PracticeCore.RAID.bosses.fill('orochi')}),'.tpair .teach:nth-child(2)',4500,'shot','.rclass',3000]};
  // the new areas on the road, and a visiting boss (15 right answers today): it comes, is beaten, and leaves a crystal
  for(const[k,st]of[['area4',55],['area5',105],['area6',155],['area7',205]])scene[k]={save:{...far,stage:st,top:st},seen:['older'],open:'practice',steps:[4000,'shot',right,1500]};
  scene.visit={save:{...far,stage:14},seen:['older'],open:'practice',steps:[p=>p.evaluate(()=>{const s=Practice.peek().s;s.pday={...s.pday,d:s.quest.day,n:15}}),right,1200,right,3500,'shot',p=>p.evaluate(()=>{const P=Practice.peek();if(P.mon)P.mon.hp=1}),2500,'shot',6000,'shot',p=>p.evaluate(()=>{const P=Practice.peek();if(P.mon)P.mon.hp=1}),2500,'shot',2500,'shot']};
  return scene;
};
