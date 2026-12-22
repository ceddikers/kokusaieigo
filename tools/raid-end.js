// node tools/raid-end.js [OUTDIR] : the end of the class boss, on the pretend Sheet. A student begins a fight just before the raid ends: they may
// finish it and it counts, and then no other can begin, the class's result shows, and the home button says so. Needs `node tools/serve.js` running
// (PORT picks another port). The raid ends 26 seconds after the page has opened (?ends=26).
const{chromium}=require('playwright'),path=require('path'),fs=require('fs'),PORT=process.env.PORT||5190,OUT=process.argv[2],DAY='2026-12-26';if(OUT)fs.mkdirSync(OUT,{recursive:true});
let bad=0;const ok=(v,what)=>{console.log((v?'ok  ':'BAD ')+what);if(!v)bad++},wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:375,height:667}}),errs=[],url=`http://localhost:${PORT}/?audit&boss=1&sheet=test&date=${DAY}&hour=9`,num='1301';p.on('pageerror',e=>errs.push(e.message));
  await p.goto(url);await p.waitForFunction(()=>typeof WORDS!=='undefined');
  await p.evaluate(async({num,DAY})=>{await fetch('/sheet',{method:'POST',body:JSON.stringify({act:'register',num,pin:'1234'})});const s=(k,v)=>localStorage.setItem('eigo.'+k,JSON.stringify(v));s('num',num);s('pin.'+num,'1234');s('lang',0);s('look.'+num,{style:'bob',hair:'pink',skin:1,eyes:'blue',outfit:'wizard',hat:'none',weapon:'ice',back:'none',pet:'none'});
    const T={};for(const k of['home','practice','quiz','make','shop','square','raid','raidFight','winter','older'])T[k]=1;s('tour.'+num,T);s('sawdays.'+num,1);
    const words={};for(let i=401;i<460;i++)words[i]=[i%4,Date.now()-i*1e6,0,(i%4)*2];s('prac.'+num,{right:700,asked:900,stage:23,level:14,gold:1234,words,seen:[]});
    const qs=QuizCore.makeQuiz(num,DAY,WORDS,SENTENCES);s('quiz.'+num+'.'+DAY,{id:num+'-x',hour:9,qs,ans:qs.map(x=>x.k==='type'?WORDS.find(w=>w.n===x.n).w:x.n),started:new Date().toISOString(),done:true,score:15})},{num,DAY});
  const open=async()=>{await p.waitForFunction(()=>typeof auditShow==='function'&&document.querySelector('[data-tour=raid]:not(.soon)'));await p.evaluate(()=>{PracticeCore.RAID.secs=18})},text=q=>p.evaluate(q=>{const e=document.querySelector(q);return e&&e.offsetParent?e.textContent:null},q),shot=async n=>{if(OUT)await p.screenshot({path:path.join(OUT,n+'.png')})};
  await p.goto(url+'&ends=26');await open();await p.locator('[data-tour=raid]').click();await p.waitForFunction(()=>document.querySelector('.rfight'));
  ok(/^Ends in 0?m? ?\d/.test(await text('.rends')),'the camp says how long is left: '+await text('.rends'));await p.waitForFunction(()=>RAID_ENDS-Date.now()<9000);await p.locator('.rfight').click();await wait(1500);
  ok(await text('.rends')===null,'not in the fight, which has its own clock');ok(!await p.evaluate(()=>raidOver()),'the fight began before the end');
  await p.waitForFunction(()=>raidOver(),0,{timeout:26000});await wait(400);ok(await p.evaluate(()=>auditRaid().on),'the end comes, and the fight goes on');
  await p.waitForFunction(()=>!auditRaid().on,0,{timeout:26000});await wait(3500);await shot('over');
  const done=await p.evaluate(n=>Object.values(JSON.parse(localStorage.getItem('eigo.prac.'+n)).boss.log),num),sum=done.reduce((a,f)=>a+f[0],0);ok(done.length===1&&sum>0&&done[0][2]===0,'the fight is finished: '+sum+' damage');
  ok((await text('.rnav small')).replace(/\D/g,'')===String(sum),'the whole raid shows, with that damage in it: '+await text('.rnav h2')+', '+await text('.rnav small'));
  const main=await p.evaluate(()=>{const m=document.querySelector('.rcamp>.main');return[m.disabled,m.textContent]});ok(main[0]&&main[1]==='The raid is over','no other fight can begin: '+main[1]);ok(await text('.rends')==='The raid is over'&&await text('.rhere')===null,'and the picture says it is over');
  await p.locator('.rcamp .tab').first().click();await wait(300);await shot('over-boss');ok(/standing/.test(await text('.rprize')),'its boss was still standing');
  await p.locator('.exit').click();await wait(1500);await shot('over-home');ok(/Over! Bosses beaten: 0/.test(await text('.raidgo')),'the home button: '+await text('.raidgo'));
  let sheet={};for(let i=0;i<5&&!(sheet.raid&&sheet.raid['13'].sum===sum);i++){await wait(i?2500:0);sheet=await p.evaluate(n=>fetch('/sheet',{method:'POST',body:JSON.stringify({act:'raid',num:n,pin:'1234'})}).then(r=>r.json()),num)} // after going home, because a student who comes from another device and opens the raid at once can only save there
  ok(sheet.raid&&sheet.raid['13'].sum===sum,'the Sheet has it too: '+(sheet.raid&&sheet.raid['13'].sum));
  ok(!errs.length,'no page errors '+[...new Set(errs)].join(' | '));await b.close();process.exit(bad?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
