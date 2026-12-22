// node tools/raid-live.js [OUTDIR] : the class boss with real students in windows of their own, on the pretend Sheet. Two fight, one only
// watches from the camp. Checks who is seen where, that everybody's damage adds up to the same total, and that a student who leaves is gone.
// Needs `node tools/serve.js` running (PORT picks another port). With OUTDIR it saves pictures. A fight here lasts 22 seconds.
const{chromium}=require('playwright'),path=require('path'),fs=require('fs'),PORT=process.env.PORT||5190,OUT=process.argv[2],DAY='2026-12-26';if(OUT)fs.mkdirSync(OUT,{recursive:true});
let bad=0;const ok=(v,what)=>{console.log((v?'ok  ':'BAD ')+what);if(!v)bad++},wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:390,height:844}}),errs=[];
  const student=async(num,look)=>{const p=await ctx.newPage();if(p.cdp)await p.cdp('Emulation.setFocusEmulationEnabled',{enabled:true}).catch(()=>{}); // a window behind another one would run slowly
    p.on('pageerror',e=>errs.push(num+': '+e.message));await p.goto(`http://localhost:${PORT}/?audit&boss=1&sheet=test&date=${DAY}&hour=9`);await p.waitForFunction(()=>typeof WORDS!=='undefined');
    await p.evaluate(async({num,look,DAY})=>{const r=await fetch('/sheet',{method:'POST',body:JSON.stringify({act:'register',num,pin:'1234'})}).then(r=>r.json());const s=(k,v)=>localStorage.setItem('eigo.'+k,JSON.stringify(v));s('num',num);s('pin.'+num,'1234');s('lang',0);s('look.'+num,look);
      const T={};for(const k of['home','practice','quiz','make','shop','square','raid','raidFight','winter','older','home2','practice2'])T[k]=1;s('tour.'+num,T);s('sawdays.'+num,1);
      const words={};for(let i=401;i<460;i++)words[i]=[i%4,Date.now()-i*1e6,0,(i%4)*2];s('prac.'+num,{right:700,asked:900+ +num,stage:23,level:14,gold:1234,words,seen:Object.keys(words).map(Number).slice(-30)});
      const qs=QuizCore.makeQuiz(num,DAY,WORDS,SENTENCES);s('quiz.'+num+'.'+DAY,{id:num+'-x',hour:9,qs,ans:qs.map(x=>x.k==='type'?WORDS.find(w=>w.n===x.n).w:x.n),started:new Date().toISOString(),done:true,score:15})},{num,look,DAY});
    await p.reload();await p.waitForFunction(()=>typeof auditShow==='function'&&document.querySelector('[data-tour=raid]:not(.soon)'));await p.evaluate(()=>{PracticeCore.RAID.secs=22});await p.locator('[data-tour=raid]').click();await p.waitForFunction(()=>document.querySelector('.rfight'));return p};
  const base={style:'ponytail',hair:'pink',skin:1,eyes:'blue',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings',pet:'none'};
  const A=await student('2101',base),B=await student('2102',{...base,hair:'blue',hat:'none',outfit:'knight',weapon:'sword'}),C=await student('2103',{...base,hair:'green'});
  const here=p=>p.evaluate(()=>document.querySelector('.rhere').textContent),state=p=>p.evaluate(()=>auditRaid()),shot=async(p,n)=>{if(OUT)await p.screenshot({path:path.join(OUT,n+'.png')})};
  const answer=p=>p.evaluate(()=>{const q=Practice.peek().q;if(!q)return;const i=document.querySelector('.practice .answer');if(i){i.value=WORDS.find(w=>w.n===q.n).w;i.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('.typed .main').click()}else document.querySelectorAll('.practice .choice')[q.c.indexOf(q.n)].click()});
  ok((await state(C)).mates.length===0,'before anybody fights, nobody else stands there: '+await here(C));
  await A.locator('.rfight').click();await wait(1500);
  ok((await state(C)).mates.join()==='2101','a student who only watches sees the one who fights: '+await here(C));ok((await state(B)).mates.join()==='2101','so does the next one in the camp');ok((await state(A)).mates.length===0,'and the one who fights is alone');
  await B.locator('.rfight').click();await wait(1500);
  ok((await state(A)).mates.join()==='2102','the second student joins the first one\'s picture');ok((await state(C)).mates.sort().join()==='2101,2102','the watcher sees both');
  ok((await state(A)).chip==='2 fighting: +6% damage'&&(await state(B)).chip==='2 fighting: +6% damage','both do 6% more damage together: '+(await state(A)).chip);ok(/\+9%/.test(await here(C)),'and the watcher reads what joining would give: '+await here(C));
  let moves=0;for(let i=0;i<5;i++){await Promise.all([answer(A),answer(B)]);for(let j=0;j<4;j++){await wait(320);const s=await state(C);moves+=s.moving}if(i===2)await Promise.all([shot(A,'fight-a'),shot(B,'fight-b'),shot(C,'watch')])}
  const chart=await C.evaluate(()=>[...document.querySelectorAll('.rcamp .dmgrow .who')].map(e=>e.textContent).sort().join());ok(chart==='2101,2102','the watcher\'s chart follows while they fight: '+chart);
  ok(moves>6,'their attacks play on the watcher\'s screen ('+moves+' of 40 looks)');
  await B.locator('.exit').click();await wait(1600);ok((await state(A)).mates.length===0&&(await state(C)).mates.join()==='2101','a student who leaves is gone from every picture');ok((await state(A)).chip==='1 fighting: +3% damage','and the one who stays is back to 3%: '+(await state(A)).chip);
  await A.waitForFunction(()=>!auditRaid().on,0,{timeout:22000}).catch(async()=>ok(false,'the fight ends: '+JSON.stringify(await state(A))+' hidden '+await A.evaluate(()=>document.hidden)));await wait(4000);
  const a=await state(A),c=await state(C);ok(c.mates.length===0,'when the fight is over nobody is left: '+await here(C));
  const logs=await A.evaluate(()=>['2101','2102'].reduce((a,n)=>{const s=JSON.parse(localStorage.getItem('eigo.prac.'+n));return a+Object.values(s.boss.log).reduce((x,f)=>x+f[0],0)},0)); // (the Sheet repeats its last answer for a minute)
  ok(a.shown===c.shown,'both screens show the same damage: '+a.shown+' and '+c.shown);ok(logs===c.shown,'and it is exactly what the two students did, nothing twice: '+logs);await shot(C,'after');
  ok(!errs.length,'no page errors '+[...new Set(errs)].join(' | '));await b.close();process.exit(bad?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
