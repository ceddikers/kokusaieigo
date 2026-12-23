// node tools/check-words.js [sizes] : puts the longest words into every place a word can stand (quiz: typing, choosing, the gap;
// practice: all four kinds of question, before and after the answer) and says where one spills out of its place.
// PART=quiz or practice, TS=0,1,2 (text sizes) and a list of sizes share the work between runs at the same time.
// Every iPad size, standing and on its side, and each text size. WORDS=a,b picks the words. OUT=dir saves a picture of each problem.
// NOCQ=1: as on an old iPad (before iPadOS 16), which does not know the size units of the answer buttons. Needs tools/serve.js (PORT).
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');
const SIZES={mini:[744,1026],ipad:[768,954],ipad10:[810,1010],air:[820,1106],pro:[1024,1292],miniside:[1133,670],ipadside:[1024,698],ipad10side:[1080,740],airside:[1180,746],proside:[1366,950],split:[507,740],slim:[375,740],phone:[375,667],small:[320,568],phoneside:[667,375]};
const pick=(process.argv[2]||Object.keys(SIZES).join(',')).split(','),OUT=process.env.OUT,DAY='2026-12-26',ONLY=(process.env.WORDS||'').split(',').filter(Boolean);
if(OUT)fs.mkdirSync(OUT,{recursive:true});
function look(w){ // where the word's own letters go past the box they stand in, or past the card or button
  const out=[],vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
  for(const e of document.querySelectorAll('.choice .lab,.slots,.word-big,.blank,.answer,.en,.told *')){
    if(!vis(e))continue;const box=(e.closest('.choice')||e.closest('.card')||e.parentElement).getBoundingClientRect(),own=e.getBoundingClientRect(),rg=document.createRange();rg.selectNodeContents(e);
    const rs=[...rg.getClientRects()];if(!rs.length)continue;const l=Math.min(...rs.map(r=>r.left)),r=Math.max(...rs.map(r=>r.right));
    const pad=e.matches('.choice .lab')?own:box,over=Math.max(pad.left-l,r-pad.right);if(over>1)out.push([e.className||e.tagName,Math.round(over*10)/10]);
    if(e.matches('input')&&e.scrollWidth>e.clientWidth+1)out.push(['typed word',e.scrollWidth-e.clientWidth]);
    if(e.matches('.lab.word')&&!/[ -]/.test(e.textContent)){const n=new Set(rs.map(r=>Math.round(r.top/8))).size;if(n>1)out.push(['word breaks',n])}
  }
  // letters closer together than they are wide: the row of a typed word pressed too tight
  for(const s of document.querySelectorAll('.slots')){if(!vis(s))continue;const g=[...s.children].filter(x=>x.className==='gap').map(x=>x.getBoundingClientRect().width);if(g.length&&Math.min(...g)<7)out.push(['slots thin',Math.round(Math.min(...g))])}
  return out}
(async()=>{const b=await chromium.launch(),bad=new Map();
  for(const size of pick){const NUM=String(1101+Object.keys(SIZES).indexOf(size)); // a student for each size, so runs at the same time never share a save
    const[W,H]=SIZES[size],page=await b.newPage({viewport:{width:W,height:H}});page.on('pageerror',e=>bad.set('page error '+e.message,[size]));
    await page.goto('http://localhost:'+(process.env.PORT||5190)+'/?audit&sheet=test&date='+DAY+'&hour=9');await page.waitForFunction(()=>typeof auditShow==='function'&&typeof WORDS!=='undefined');await page.evaluate(n=>{window.NUM=n},NUM);
    const list=await page.evaluate(ONLY=>ONLY.length?ONLY:WORDS.map(w=>w.w).filter(w=>Math.max(...w.split(/[ -]/).map(x=>x.length))>=11),ONLY);
    await page.evaluate(async()=>{await fetch('/sheet',{method:'POST',body:JSON.stringify({act:'register',num:NUM,pin:'1234'})})});
    for(const ts of(process.env.TS||'0,1,2').split(',').map(Number)){
      await page.evaluate(()=>{localStorage.clear();const s=(k,v)=>localStorage.setItem('eigo.'+k,JSON.stringify(v));s('num',NUM);s('pin.'+NUM+'','1234');s('lang',0);s('look.'+NUM+'',{style:'ponytail',hair:'pink'});s('tour.'+NUM+'',Object.fromEntries(['home','practice','quiz','make','shop'].map(k=>[k,1])));s('sawdays.'+NUM+'',1);s('prac.'+NUM+'',{asked:900,right:700,stage:12,level:9,gold:100})});
      await page.reload();await page.waitForFunction(()=>typeof auditShow==='function');await page.waitForTimeout(500);await page.evaluate(n=>{window.NUM=n;window.fetch=()=>Promise.reject(Error('no Sheet in this check'))},NUM); // so nothing from the Sheet changes the screen meanwhileawait page.evaluate(ts=>{Prefs.set({size:ts,clock:'off'});document.head.append(Object.assign(document.createElement('style'),{textContent:'*,*:before,*:after{animation-duration:1ms!important;animation-delay:0s!important;transition:none!important}'}))},ts);
      if(process.env.NOCQ)await page.evaluate(()=>{wordLabel.old=1;for(const s of document.styleSheets)for(let i=s.cssRules.length;i--;){const r=s.cssRules[i];if(r.style&&/cqw/.test(r.style.fontSize))r.style.removeProperty('font-size')}});
      for(const part of(process.env.PART||'quiz,practice').split(','))for(const w of list){const run=async(where,fn,arg)=>{let f;try{await page.evaluate(fn,arg)}catch(e){bad.set('could not open '+where+' '+e.message.slice(0,90),[size]);return}
          await page.waitForTimeout(90);f=await page.evaluate(look,w);if(f.length){await page.waitForTimeout(600);f=await page.evaluate(look,w)} // still coming in: looked at again
          for(const[what,n]of f){const k=where+' | '+what+' | '+w;bad.set(k,(bad.get(k)||[]).concat(size+' '+['','big ','biggest '][ts]+n+'px'))}
          if(f.length&&OUT)await page.screenshot({path:path.join(OUT,[size,ts,where,w].join('-').replace(/ /g,'_')+'.png')})};
        if(part==='quiz'){const quiz=(k,after)=>[{k,w,DAY,after}];
        for(const[k,after]of[['type',0],['type',1],['blank',0],['blank',1]])await run('quiz '+k+(after?' answered':''),({k,w,DAY,after})=>{const x=WORDS.find(q=>q.w===w),others=WORDS.filter(q=>q.n!==x.n).sort((a,b)=>b.w.length-a.w.length).slice(0,3).map(q=>q.n);
            const base=QuizCore.makeQuiz(NUM,DAY,WORDS,SENTENCES),q=k==='type'?{...base.find(q=>q.k==='type'),n:x.n}:{...base.find(q=>q.k==='blank'),n:x.n,c:[others[0],x.n,others[1],others[2]]};
            localStorage.setItem('eigo.quiz.'+NUM+'.'+DAY,JSON.stringify({id:'a',hour:9,qs:[q,...base.slice(1)],ans:[],started:new Date().toISOString()}));auditShow('question',DAY);
            if(after){if(k==='type'){const i=document.querySelector('.answer');i.value=w;i.dispatchEvent(new Event('input'))}else document.querySelectorAll('.choice')[1].click()}},quiz(k,after)[0])}
        else for(const k of['ej','je','blank','type'])for(const after of[0,1])await run('practice '+k+(after?' missed':''),async({k,w,after})=>{
            const nap=t=>new Promise(r=>setTimeout(r,t)),x=WORDS.find(q=>q.w===w),others=WORDS.filter(q=>q.n!==x.n).sort((a,b)=>b.w.length-a.w.length).slice(0,3).map(q=>q.n);
            window.__pq={n:x.n,k,time:99,c:[others[0],x.n,others[1],others[2]]};if(!window.__own){window.__own=1;PracticeCore.question=()=>window.__pq}
            if(!document.querySelector('.practice')){let Q=JSON.parse(localStorage.getItem('eigo.quiz.'+NUM+'.2026-12-26'));if(!Q||!Q.qs)Q={id:'a',hour:9,qs:QuizCore.makeQuiz(NUM,'2026-12-26',WORDS,SENTENCES)};if(!Q.done||!Q.ans){Q.ans=Q.qs.map(()=>'');Q.done=true;Q.score=0;localStorage.setItem('eigo.quiz.'+NUM+'.2026-12-26',JSON.stringify(Q))}const until=async f=>{for(let i=0;i<60&&!f();i++)await nap(100);await nap(500)};auditShow('home');await until(()=>document.querySelector('[data-tour=practice]'));document.querySelector('[data-tour=practice]').click();await until(()=>document.querySelector('.practice .choice,.practice .typed'))}
            const miss=()=>{const c=document.querySelector('.practice .choice');c?c.click():document.querySelector('.practice .typed .plain').click()},next=()=>document.querySelector('.practice .told .main').click();
            if(after)miss();else{if(!document.querySelector('.practice .told'))miss();next()}},{k,w,after});
      }}
    await page.close();console.error('done '+size)}
  await b.close();for(const[k,s]of[...bad].sort())console.log(k+'  ['+s.join(', ')+']');console.log(bad.size?bad.size+' problems':'every word fits')})().catch(e=>{console.error(e);process.exit(1)});
