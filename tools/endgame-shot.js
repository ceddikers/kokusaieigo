// node tools/endgame-shot.js OUTDIR SIZE[,SIZE] SCENE[,SCENE] : pictures of the endgame screens (golden words, New Winter, class boss) for a
// made-up student, on the pretend Sheet. Needs `node tools/serve.js 5192` running (PORT picks another). Prints page errors.
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),[,,OUT,sizes='phone',scenes='home,practice']=process.argv;fs.mkdirSync(OUT,{recursive:true});
const SIZES={small:[320,568],phone:[375,667],tall:[390,844],side:[667,375],tablet:[768,1024],wide:[1440,900]},PORT=process.env.PORT||5192,LANG=+process.env.LANG2||0,DAY='2026-12-26';
// each scene: the practice save on top of an ordinary one, and what to do on the page
const all=(a,b,st=3,at=Date.now()-3*864e5)=>Object.fromEntries(Array.from({length:b-a+1},(_,i)=>[a+i,[st,at,0,6]]));
const SCENES=JSON.parse(process.env.SCENES||'{}');
const BASE={home:{save:{}},practice:{save:{},open:'practice'}};
(async()=>{
  const b=await chromium.launch();
  for(const size of sizes.split(','))for(const name of scenes.split(',')){
    const S={...BASE,...require('./endgame-scenes.js')(all),...SCENES}[name],[w,h]=SIZES[size],ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:+process.env.DSF||1}),page=await ctx.newPage(),errs=[];
    page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/Failed to load|ERR_|firebase/i.test(m.text()))errs.push(m.text())});
    const list=Object.keys({...BASE,...require('./endgame-scenes.js')(all)}).sort(),num=S.num||(/raid/.test(name)?'11':'12')+String(list.indexOf(name)+1).padStart(2,'0'); // each scene its own student, so saves on the pretend Sheet do not mix
    await page.goto(`http://localhost:${PORT}/?audit${process.env.NOBOSS?'':'&boss=1'}${S.over?'&ends=-600':''}${process.env.KEYS?'&keys=1':''}&sheet=test&date=${S.date||DAY}&hour=9`);await page.waitForFunction(()=>typeof WORDS!=='undefined');
    await page.evaluate(async({num,DAY,save,lang,noQuiz,seen})=>{
      const post=m=>fetch('/sheet',{method:'POST',body:JSON.stringify(m)}).then(r=>r.json());await post({act:'register',num,pin:'1234'});
      localStorage.clear();const s=(k,v)=>localStorage.setItem('eigo.'+k,JSON.stringify(v));s('num',num);s('pin.'+num,'1234');s('lang',lang);
      s('look.'+num,{style:'ponytail',hair:'pink',skin:1,eyes:'blue',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings',pet:'cat'});
      const t={lang,answers:1};for(const k of['home','practice','quiz','make','shop','square','home2','practice2',...seen||[]])t[k]=1;if(t.raid&&!(seen||[]).includes('fightTour'))t.raidFight=1;s('tour.'+num,t);s('sawdays.'+num,1);
      const words={};for(let i=401;i<460;i++)words[i]=[i%4,Date.now()-i*1e6,i%5===0?2:0,(i%4)*2];
      s('prac.'+num,{right:700,stage:23,level:14,gold:123456,words,seen:Object.keys(words).map(Number).slice(-30),...save,asked:Math.round(Date.now()/1e3)});
      if(!noQuiz&&num[0]==='1'){const qs=QuizCore.makeQuiz(num,DAY,WORDS,SENTENCES);s('quiz.'+num+'.'+DAY,{id:num+'-x',hour:9,qs,ans:qs.map(x=>x.k==='type'?WORDS.find(w=>w.n===x.n).w:x.n),started:new Date().toISOString(),done:true,score:15})}
    },{num,DAY:S.date||DAY,save:S.save,lang:LANG,noQuiz:S.noQuiz,seen:S.seen});
    await page.reload();await page.waitForFunction(()=>typeof auditShow==='function');await page.waitForTimeout(1500);
    if(S.open==='practice'){await page.locator('[data-tour=practice]').click();await page.waitForTimeout(1800)}else if(S.open)await page.evaluate(k=>auditShow(...[].concat(k)),S.open),await page.waitForTimeout(1500);
    let i=0;const shot=async()=>page.screenshot({path:path.join(OUT,`${size}-${name}${i++?'-'+i:''}.png`)});
    for(const step of S.steps||[]){if(step==='shot')await shot();else if(typeof step==='number')await page.waitForTimeout(step);else if(typeof step==='function')await step(page);else await page.locator(step).first().click({timeout:4000}).catch(e=>errs.push('click '+step+': '+e.message.split('\n')[0]))}
    await shot();if(errs.length)console.log(size,name,'ERRORS',[...new Set(errs)].join(' | '));await ctx.close();
  }
  await b.close();console.log('done');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
