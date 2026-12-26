// node tools/check-labels.js [sizes] : turns every page of every tab in My look, the shop, its worlds and Evolve, and looks at the ranking with big numbers:
// no name, price or number may be cut off or stick out of its button. LANGS=0,1 picks the languages (default both), ONLY=look,shop,mythic,worlds,world-,evolve,board the screens (default all). OUT=dir saves a picture of each problem.
// Needs `node tools/serve.js` running (PORT picks another port).
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');
const SIZES={small:[320,568],phone:[375,667],tall:[390,844],side:[667,375],tablet:[768,1024],tabside:[1024,768],wide:[1440,900]},OUT=process.env.OUT;if(OUT)fs.mkdirSync(OUT,{recursive:true});
const DAY='2026-12-26',BASE='http://localhost:'+(process.env.PORT||5190)+'/?audit&boss=1&sheet=test&date='+DAY+'&hour=9';
const want=n=>!process.env.ONLY||process.env.ONLY.split(',').some(k=>n.startsWith(k));
function look(){const out=[],say=(e,why)=>out.push(why+' | '+(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,50));
  for(const p of document.querySelectorAll('.creator .pick,.creator .tab,.creator .main,.evo-step,.me-row,.ranks li')){const r=p.getBoundingClientRect();if(r.width<2)continue;const pad=2;
    const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!n.textContent.trim()||n.parentElement.closest('.newtag,.rare-tag'))continue;const g=document.createRange();g.selectNodeContents(n);const t=g.getBoundingClientRect();if(!t.width)continue;
      const c=n.parentElement;if(c.scrollHeight>c.clientHeight+3&&getComputedStyle(c).overflow!=='visible'){say(p,'cut off');break}
      const o=Math.max(r.left+pad-t.left,t.right-r.right+pad,r.top-t.top,t.bottom-r.bottom+1);if(o>1){say(p,'sticks out '+Math.round(o)+'px');break}}}
  return out}
(async()=>{const b=await chromium.launch(),found=new Map();let seen=0;
 await Promise.all((process.argv[2]||Object.keys(SIZES).join()).split(',').flatMap(z=>(process.env.LANGS||'0,1').split(',').map(async lang=>{const[w,h]=SIZES[z],p=await(await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'})).newPage(),num=lang==='1'?'1105':'1104';
  p.on('pageerror',e=>found.set('ERROR '+e.message,[z]));await p.goto(BASE);await p.waitForFunction(()=>typeof WORDS!=='undefined'&&typeof QuizCore!=='undefined');
  await p.evaluate(async({num,DAY,lang})=>{await fetch('/sheet',{method:'POST',body:JSON.stringify({act:'register',num,pin:'1234'})});localStorage.clear();const s=(k,v)=>localStorage.setItem('eigo.'+k,JSON.stringify(v)),qs=QuizCore.makeQuiz(num,DAY,WORDS,SENTENCES);
   s('num',num);s('pin.'+num,'1234');s('lang',+lang);const T={};for(const k of['home','practice','quiz','make','shop','square','raid','raidFight','winter','older','home2','practice2','evolve','castle'])T[k]=1;s('tour.'+num,T);s('sawdays.'+num,1);s('look.'+num,{style:'ponytail',hair:'pink',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings'});
   s('quiz.'+num+'.'+DAY,{id:num+'-x',hour:9,qs,ans:qs.map(x=>x.k==='type'?'x':x.n),done:true,score:10,started:new Date().toISOString()});const words={};for(let i=401;i<1401;i++)words[i]=[3,Date.now()-i*1e6,2,40];
   s('prac.'+num,{asked:99999,right:88888,stage:123,top:234,level:104,gold:1234567890,words,seen:[],winter:{n:4,ice:99,made:140,perk:{}}})},{num,DAY,lang});
  await p.reload();await p.waitForFunction(()=>typeof auditShow==='function');await p.waitForTimeout(700);
  const see=async name=>{await p.waitForTimeout(70);seen++;for(const x of await p.evaluate(look)){const k=name.replace(/ p\d+$/,'')+' | '+x.replace(/\d+px/,'')+(lang==='1'?' (ja)':'');if(!found.has(k)&&OUT)await p.screenshot({path:path.join(OUT,z+'-'+lang+'-'+name.replace(/\W+/g,'_')+'.png')});found.set(k,[...new Set([...(found.get(k)||[]),z])])}};
  const pages=async name=>{let first=null;for(let i=0;i<30;i++){const at=await p.evaluate(()=>{const b=[...document.querySelectorAll('.creator .pick.more')].map(x=>x.querySelector('b:not(.newtag)')).find(Boolean);return b?b.innerText:''});if(at&&at===first)break;first=first||at;await see(name+' p'+(i+1));if(!at)break;await p.evaluate(()=>[...document.querySelectorAll('.creator .pick.more')].find(b=>b.querySelector('b:not(.newtag)')).click())}};
  const open=async(...a)=>{await p.evaluate(a=>auditShow(...a),a);await p.waitForTimeout(250)};
  for(const t of['style','hair','skin','eyes','shape','outfit','tint','hat','face','weapon','back','pet'])if(want('look-'+t)){await open('creator',{style:'ponytail',hair:'pink',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings'},t);await pages('look-'+t)}
  for(const t of['pet','outfit','hat','face','back','weapon'])if(want('shop-'+t)){await open('shop',t);await pages('shop-'+t)}
  for(const t of['pet','outfit','hat','face','back','weapon'])if(want('mythic-'+t)){await open('shop',t,null,null,true);await pages('mythic-'+t)}
  if(want('worlds')){await open('shop','pet',null,'');await pages('worlds')}const keys=await p.evaluate(()=>WORLDS.map(w=>w.key));for(const k of keys)if(want('world-'+k)){await open('shop','pet',null,k);await pages('world-'+k)}
  for(const t of['outfit','hat','back','weapon','face','pet'])if(want('evolve-'+t)){await open('evolve',t);await pages('evolve-'+t)}
  if(want('board')){await open('board');await p.waitForTimeout(1800);await see('board')}
 })));
 await b.close();for(const[k,z]of found)console.log(k+'  ['+z.join()+']');console.log(seen+' pages looked at, '+found.size+' problems');process.exit(found.size?1:0)})().catch(e=>{console.error(e);process.exit(1)});
