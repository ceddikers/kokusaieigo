// node tools/audit.js [outdir] [sizes] : opens every screen at phone, tablet and computer sizes and lists layout problems:
// the page scrolling, things off the screen, text spilling out of its box or cut off, buttons covered or overlapping,
// text too small to read, and page errors. Screenshots go to outdir. Needs `node tools/serve.js` running.
// sizes: a comma list of names from SIZES below, e.g. "phone,wide". Default: all.
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');
const OUT=process.argv[2]||path.join(require('os').tmpdir(),'eigo-audit');fs.mkdirSync(OUT,{recursive:true});
const SIZES={small:[320,568],phone:[375,667],tall:[390,844],big:[430,932],side:[667,375],sidetall:[844,390],tablet:[768,1024],tabside:[1024,768],wide:[1440,900]};
const pick=(process.argv[3]||Object.keys(SIZES).join(',')).split(',');
const BASE='http://localhost:'+(process.env.PORT||5190)+'/?audit'+(process.env.NOBOSS?'':'&boss=1')+'&sheet=test&date=2026-12-26&hour=9';
const DAY='2026-12-26';
// PART=0/2 and PART=1/2 share the screens between two runs at the same time. ONLY=winter|raid opens only the screens whose names match
const[PART,PARTS]=(process.env.PART||'0/1').split('/').map(Number),ONLY=new RegExp(process.env.ONLY||'.');

// what the page checks, run inside the browser
function check(){
  const W=innerWidth,H=innerHeight,out=[],R=x=>Math.round(x);
  const se=document.scrollingElement;
  if(se.scrollHeight>H+1)out.push(['page scrolls down',se.scrollHeight-H+'px']);
  if(se.scrollWidth>W+1)out.push(['page scrolls sideways',se.scrollWidth-W+'px']);
  const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||+c.opacity===0)return false}const r=e.getBoundingClientRect();return r.width>1&&r.height>1};
  const skip=e=>e.closest('.fx,[aria-hidden=true],.tour-layer,.tour,.leaving,.toast,.pop'); // .pop: big tilted headings, whose letters lean out on purpose
  const name=e=>{const c=typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).join('.'):e.tagName.toLowerCase();const s=(e.innerText||e.value||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,28);return c+(s?' "'+s+'"':'')};
  // with a window open on top (settings), only what is in it can be tapped, so only that is checked
  const modal=document.querySelector('.prefs');
  const app=document.getElementById('app'),all=modal?[...modal.querySelectorAll('*')]:[...app.querySelectorAll('*'),...document.querySelectorAll('header *')];
  // off the screen
  for(const e of all){if(skip(e)||!/^(BUTTON|INPUT|TEXTAREA|H1|H2|P|LI|LABEL|SMALL|B)$/.test(e.tagName)||!shown(e))continue;const r=e.getBoundingClientRect();
    if(r.left<-1||r.top<-1||r.right>W+1||r.bottom>H+1)out.push(['off the screen',name(e),[r.left,r.top,r.right,r.bottom].map(R).join(',')])}
  // text: spilling out of its own box, or cut off by it
  for(const e of all){if(skip(e)||!shown(e))continue;const own=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());if(!own.length)continue;
    const box=e.getBoundingClientRect(),c=getComputedStyle(e);
    for(const n of own){const rg=document.createRange();rg.selectNodeContents(n);const t=rg.getBoundingClientRect();if(!t.width)continue;
      const over=Math.max(box.left-t.left,t.right-box.right,box.top-t.top-2,t.bottom-box.bottom-2);
      if(over>1.5){out.push([c.overflow==='visible'&&c.textOverflow!=='ellipsis'?'text spills out':'text cut off',name(e),R(over)+'px']);break}}
    if(c.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1)out.push(['text cut off (…)',name(e)])}
  // buttons: covered by something else, or overlapping another button
  const btns=all.filter(e=>/^(BUTTON|INPUT|TEXTAREA)$/.test(e.tagName)&&!skip(e)&&shown(e)&&!e.closest('[inert]'));
  for(const b of btns){const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>W||y>H)continue;const top=document.elementFromPoint(x,y);
    if(top&&!b.contains(top)&&!top.contains(b)&&!skip(top))out.push(['button covered',name(b),'by '+name(top.closest('button')||top)])}
  for(let i=0;i<btns.length;i++)for(let j=i+1;j<btns.length;j++){const a=btns[i].getBoundingClientRect(),b=btns[j].getBoundingClientRect();
    const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
    if(w>3&&h>3&&!btns[i].contains(btns[j])&&!btns[j].contains(btns[i]))out.push(['buttons overlap',name(btns[i]),name(btns[j])])}
  // text too small to read on a phone
  const small=new Set();for(const e of all){if(skip(e)||!shown(e))continue;if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;const f=parseFloat(getComputedStyle(e).fontSize);if(f>0&&f<10)small.add(name(e)+' '+f.toFixed(1)+'px')}
  for(const s of small)out.push(['text too small',s]);
  return out;
}

(async()=>{
  const b=await chromium.launch(),report={};let turn=0;
  for(const size of pick){
    const[w,h]=SIZES[size];const page=await b.newPage({viewport:{width:w,height:h}});const errors=[];
    page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_|firebase/i.test(m.text()))errors.push(m.text())});
    await page.goto(BASE);await page.waitForFunction(()=>typeof QuizCore!=='undefined'&&typeof WORDS!=='undefined');
    // a pretend student with some of everything: practice, gold, words with stars and misses, and a message from a teacher
    const as=async(num,opts={})=>page.evaluate(async({num,DAY,opts})=>{
      const post=m=>fetch('/sheet',{method:'POST',body:JSON.stringify(m)}).then(r=>r.json());
      await post({act:'register',num,pin:'1234'});await post({act:'register',num:'0001',pin:'1234'});
      if(!window.mailed){window.mailed=1;await post({act:'send',num:'0001',pin:'1234',to:'all',text:'Remember to take the quiz every day! Good luck with practice.'})}
      localStorage.clear();const s=(k,v)=>localStorage.setItem('eigo.'+k,JSON.stringify(v));
      s('num',num);s('pin.'+num,'1234');s('lang',opts.lang||0);s('look.'+num,{style:'ponytail',hair:'pink',skin:1,eyes:'blue',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings',pet:'cat'});
      const tours={};for(const k of['home','practice','quiz','make','shop','square','raid','raidFight','winter','older','evolve','castle'])tours[k]=1;s('tour.'+num,tours);s('sawdays.'+num,1);
      const words={};for(let i=401;i<460;i++)words[i]=[i%4,Date.now()-i*1e6,i%5===0?2:0];
      s('prac.'+num,{asked:900,right:700,stage:23,level:14,gold:123456,words,seen:Object.keys(words).map(Number).slice(-30),...opts.save});
      if(opts.quiz)s('quiz.'+num+'.'+DAY,opts.quiz);
    },{num,DAY,opts});
    let next=null; // the student to be, made ready only when one of their screens is opened
    const shot=async(name,fn,wait=1300)=>{
      if(!ONLY.test(name)||turn++%PARTS!==PART)return;
      try{if(next){const n=next;next=null;await as(...n);await page.reload();await page.waitForFunction(()=>typeof auditShow==='function');await page.waitForTimeout(600)}
        await fn();await page.waitForTimeout(wait);await page.evaluate(()=>{const s=document.createElement('style');s.id='audit-still';s.textContent='*,*:before,*:after{animation-play-state:paused!important}';document.head.append(s)});
        const found=await page.evaluate(check);await page.screenshot({path:path.join(OUT,size+'-'+name+'.png')});await page.evaluate(()=>{const s=document.getElementById('audit-still');if(s)s.remove()});
        if(found.length)(report[name]=report[name]||{})[size]=found}
      catch(e){(report[name]=report[name]||{})[size]=[['could not open',e.message.split('\n')[0]]]}
    };
    const open=(k,...a)=>page.evaluate(([k,a])=>auditShow(k,...a),[k,a]);
    const fresh=async(num,opts)=>{next=[num,opts]};
    // a quiz, and answers to it with every third one wrong
    const[quiz,answers]=await page.evaluate(DAY=>{const q=QuizCore.makeQuiz('1101',DAY,WORDS,SENTENCES);
      return[q,q.map((x,i)=>i%3?(x.k==='type'?WORDS.find(w=>w.n===x.n).w:x.n):(x.k==='type'?'wrng':x.c.find(n=>n!==x.n)))]},DAY);

    // signing in
    await fresh('1101');
    await shot('signin',async()=>{await page.evaluate(()=>localStorage.removeItem('eigo.num'));await page.reload();await page.waitForFunction(()=>typeof auditShow==='function');await open('signIn')});await shot('number',()=>open('numberCard','old'));await shot('pin',()=>open('pinCard','1101'));
    await shot('choose-pin',()=>open('choosePin','1101'));await shot('confirm',()=>open('confirmNumber','1101'));
    // a first-year on a quiz day: before, during and after the quiz
    await fresh('1101');await shot('home-quiz-day',()=>open('home'));await shot('ready',()=>open('ready'));
    await fresh('1101',{quiz:{id:'1101-x',hour:9,qs:quiz,ans:[],started:new Date().toISOString()}});await shot('quiz-typed',()=>open('question',DAY));
    await shot('quiz-typed-filled',async()=>{await open('question',DAY);await page.locator('input.answer').fill('develop')},300);
    await fresh('1101',{quiz:{id:'1101-x',hour:9,qs:quiz,ans:answers.slice(0,8),started:new Date().toISOString()}});await shot('quiz-blank',()=>open('question',DAY));
    await shot('quiz-blank-picked',async()=>{await open('question',DAY);await page.locator('.choice').first().click()},300);
    const done={id:'1101-x',hour:9,qs:quiz,ans:answers,started:new Date().toISOString(),done:true,score:10,pay:{gold:12450,each:830,right:10,extra:0,streak:3,times:1.5,double:0,high:false,perfect:false}};
    await fresh('1101',{quiz:done});await shot('result',()=>open('result',DAY));await shot('result-word',async()=>{await open('result',DAY);await page.evaluate(()=>document.querySelector('.ans').click())});await shot('home',()=>open('home'));
    await shot('settings',async()=>{await open('home');await page.waitForTimeout(900);await page.locator('header .gear').click()});
    await fresh('1101',{quiz:done});
    for(const tab of['style','hair','skin','eyes','shape','outfit','tint','hat','face','weapon','back','pet'])await shot('look-'+tab,()=>open('creator',{style:'ponytail',hair:'pink',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings'},tab),900);
    for(const tab of['pet','outfit','hat','face','back','weapon'])await shot('shop-'+tab,()=>open('shop',tab),900);
    await shot('board',()=>open('board'),2500);
    for(const tab of['recent','missed','mastered'])await shot('words-'+tab,()=>open('book',tab),900);
    await shot('messages',()=>open('mailbox'),1500);
    await shot('practice',async()=>{await open('home');await page.waitForTimeout(900);await page.locator('[data-tour=practice]').click()},2500);
    await shot('practice-wrong',async()=>{{await open('home');await page.waitForTimeout(900);await page.locator('[data-tour=practice]').click();await page.waitForTimeout(2500)}const i=page.locator('.practice input.answer');if(await i.count()){await i.fill('zzz');await i.press('Enter')}else await page.locator('.practice .choice').first().click()},900);
    // Japanese
    await fresh('1101',{quiz:done,lang:1});await shot('ja-home',()=>open('home'));await shot('ja-result',()=>open('result',DAY));await shot('ja-shop',()=>open('shop','weapon'),900);
    await shot('ja-practice',async()=>{await open('home');await page.waitForTimeout(900);await page.locator('[data-tour=practice]').click()},2500);
    // everything mastered: older and golden words, New Winter, the class boss
    const span=(a,b,w)=>Object.fromEntries(Array.from({length:b-a+1},(_,i)=>[a+i,w])),ago=Date.now()-9*864e5,far={asked:4000,right:3300,stage:64,top:64,gold:1234567,level:31,winter:{n:2,ice:123,made:140,perk:{atk:2,gold:1,skills:1}},words:{...span(401,626,[3,ago,0,6,1,1]),...span(401,430,[3,ago,0,9,3,1]),...span(627,670,[3,ago,0,6])}};
    const go=async(sel,wait=3500)=>{await open('home');await page.waitForTimeout(1500);await page.locator(sel).click();await page.waitForTimeout(wait)};
    for(const lang of[0,1]){const l=lang?'ja-':'';await fresh('1104',{quiz:done,lang,save:far});
      await shot(l+'home-far',async()=>{await open('home');await page.waitForTimeout(1500)});for(const tab of['outfit','weapon'])await shot(l+'evolve-'+tab,()=>open('evolve',tab));await shot(l+'evolve-poor',async()=>{await open('evolve','back');await page.waitForTimeout(400);await page.locator('.evo-step').nth(3).click()});
      await shot(l+'castle',async()=>{await open('home');await page.waitForTimeout(1500);await page.locator('.home .hometile:nth-of-type(n+2):last-child').click();await page.waitForTimeout(400);await page.locator('.cs-amount').nth(1).click()});await page.evaluate(()=>document.querySelector('.castle .small-btn')?.click());
      await shot(l+'winter-shop',()=>open('winter','shop'));await shot(l+'winter-climb',()=>open('winter','climb'));
      await shot(l+'winter-sure',async()=>{await open('winter','climb');await page.waitForTimeout(500);await page.locator('.winter .shop-act .main').click()},500);
      await shot(l+'raid',()=>go('[data-tour=raid]'));await shot(l+'words-golden',()=>open('book','mastered'),900);
      await fresh('1105',{quiz:done,lang,save:{...far,old:1}});await shot(l+'practice-older',()=>go('[data-tour=practice]',2000))}
    // a second-year, and a teacher
    await fresh('2101');await shot('year2-home',()=>open('home'));
    await fresh('0001');await shot('teacher-home',()=>open('home'));await shot('teacher-tools',()=>open('teach'));
    await shot('teacher-write',()=>open('compose',{to:'all',one:'',text:'A message to everyone in Year 1'}));
    await shot('teacher-quiz-check',async()=>{await open('teach');await page.waitForTimeout(800);await page.locator('.teach button').first().click()},2500);
    await shot('teacher-hard-words',async()=>{await open('teach');await page.waitForTimeout(800);await page.locator('.teach button').nth(1).click()},2500);
    if(errors.length)(report.errors=report.errors||{})[size]=[...new Set(errors)];
    await page.close();console.error('done '+size);
  }
  await b.close();
  fs.writeFileSync(path.join(OUT,'report.json'),JSON.stringify(report,null,1));
  // the same problem at several sizes is one line
  const lines=new Map();for(const[screen,bySize]of Object.entries(report))for(const[size,list]of Object.entries(bySize))for(const f of list){const k=screen+' | '+(Array.isArray(f)?f.slice(0,2).join(' | '):f);lines.set(k,(lines.get(k)||[]).concat(size))}
  for(const[k,s]of lines)console.log(k+'  ['+s.join(',')+']');
  console.log(lines.size?lines.size+' problems':'no problems');
})().catch(e=>{console.error(e);process.exit(1)});
