// node tools/check-still.js [sizes] [screens] : menus must keep still. Opens every screen that has options, taps each option, and lists every
// button, tab, picture frame, bar or heading that moved or changed its size. In the fight it watches the bars and buttons all the time while
// monsters, bosses, questions and right and wrong answers go by. Needs `node tools/serve.js` running (PORT picks another port).
// sizes: names from SIZES, default phone. screens: part of a name. LANG2=1 checks the Japanese. SHOPTABS=pet,hat checks only those tabs of the shop. OUT=dir also saves a picture before and after.
const{chromium}=require('playwright'),path=require('path'),fs=require('fs');
const SIZES={small:[320,568],phone:[375,667],tall:[390,844],side:[667,375],tablet:[768,1024],tabside:[1024,768],wide:[1440,900]};
const sizes=(process.argv[2]||'phone').split(','),only=new RegExp(process.argv[3]||'.'),PORT=process.env.PORT||5190,LANG=+process.env.LANG2||0,DAY='2026-12-26',OUT=process.env.OUT;
const span=(a,b,w)=>Object.fromEntries(Array.from({length:b-a+1},(_,i)=>[a+i,w])),ago=Date.now()-9*864e5;
const FAR={asked:4000,right:3300,stage:64,top:64,gold:1234567,level:31,winter:{n:2,ice:123,made:140,perk:{atk:2,gold:1,skills:1}},words:{...span(401,626,[3,ago,0,6,1,1]),...span(401,430,[3,ago,0,9,3,1]),...span(627,670,[2,ago,1,4])}};
// a snapshot of everything that should stay put, by its place in the page
const SNAP=()=>{const out={},STATE=/^(on|can|full|locked|tight|good|bad|new|low|run|ice|up|in|off|have|sel|lit|charged|owned|picked|enter|fresh|earn|rare|costume)$/,root=document.querySelector('.prefs')||document.getElementById('app');
  const cls=e=>e.tagName.toLowerCase()+(typeof e.className==='string'?e.className.trim().split(/\s+/).filter(c=>c&&!STATE.test(c)).map(c=>'.'+c).join(''):'');
  const walk=(e,p)=>{const n={};for(const c of e.children){if(c.matches('canvas.icon')||c.closest('.fx,.tour-layer,.tour,.leaving,.toast,.proc,.sweep,.pop'))continue;const k=cls(c),i=n[k]=(n[k]||0)+1,key=p+' > '+k+(i>1?'#'+i:''),st=getComputedStyle(c);if(st.display==='none')continue;
    const r=c.getBoundingClientRect(),box=/^(BUTTON|INPUT|TEXTAREA|SECTION|CANVAS|UL|OL|DIV)$/.test(c.tagName),head=/^H[12]$/.test(c.tagName);
    if(st.visibility!=='hidden'&&r.width>1&&r.height>1&&(box||head||/bar|stage/.test(c.className)))out[key]=[r.left,r.top,head?0:r.width,head?0:r.height].map(v=>Math.round(v*2)/2);walk(c,key)}};walk(root,'');return out};
const diff=(a,b)=>{const moved=[];for(const k in a)if(b[k]){const d=b[k].map((v,i)=>v-a[k][i]);if(d.some(v=>Math.abs(v)>1))moved.push([k,d])}
  // only the outermost thing that moved: what is inside it moves along
  return moved.filter(([k,d])=>!moved.some(([o,e])=>o!==k&&k.startsWith(o+' > ')&&Math.abs(e[0]-d[0])<=1&&Math.abs(e[1]-d[1])<=1))};
const say=([k,d])=>k.split(' > ').slice(-2).join(' > ')+' ['+['x','y','w','h'].map((n,i)=>Math.abs(d[i])>1?n+(d[i]>0?'+':'')+d[i]:'').filter(Boolean).join(' ')+']';
module.exports={SIZES,SNAP,diff,say,FAR,DAY};
if(require.main===module)(async()=>{
  const b=await chromium.launch(),total=new Map();const note=(w,l,size)=>{const k=w+' | '+l;total.set(k,(total.get(k)||new Set()).add(size))};
  await Promise.all(sizes.map(async size=>{const[w,h]=SIZES[size],ctx=await b.newContext({viewport:{width:w,height:h}}),page=await ctx.newPage();page.on('pageerror',e=>note('ERROR',e.message,size));
    const as=async(num,save={},more={})=>{await page.evaluate(async({num,save,more,DAY,LANG})=>{const post=m=>fetch('/sheet',{method:'POST',body:JSON.stringify(m)}).then(r=>r.json());await post({act:'register',num,pin:'1234'});
        localStorage.clear();const s=(k,v)=>localStorage.setItem('eigo.'+k,JSON.stringify(v));s('num',num);s('pin.'+num,'1234');s('lang',LANG);s('look.'+num,{style:'ponytail',hair:'pink',skin:1,eyes:'blue',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings',pet:'cat'});
        const T={};for(const k of['home','practice','quiz','make','shop','square','raid','raidFight','winter','older','home2','practice2'])T[k]=1;s('tour.'+num,T);s('sawdays.'+num,1);s('prac.'+num,{...save,seen:Object.keys(save.words||{}).map(Number).slice(-30)});
        if(num[0]==='1'){const qs=QuizCore.makeQuiz(num,DAY,WORDS,SENTENCES),ans=qs.map((x,i)=>i%3?(x.k==='type'?WORDS.find(w=>w.n===x.n).w:x.n):(x.k==='type'?'wrng':x.c.find(n=>n!==x.n)));s('quiz.'+num+'.'+DAY,{id:num+'-x',hour:9,qs,ans,started:new Date().toISOString(),done:true,score:10})}
        for(const k in more)s(k.replace('#',num),more[k])},{num,save,more,DAY,LANG});await page.reload();await page.waitForFunction(()=>typeof auditShow==='function');await page.waitForTimeout(500)};
    const open=async(...a)=>{await page.evaluate(a=>auditShow(...a),a);await page.waitForTimeout(700)};
    const last=async sel=>{const n=await page.locator(sel).count();return n?{click:()=>page.locator(sel).nth(n-1).click(),on:()=>page.evaluate(([s,i])=>{const e=document.querySelectorAll(s)[i];return!!e&&!e.disabled},[sel,n-1])}:null};
    const settle=()=>page.waitForTimeout(110);
    // tap every option in turn and compare with how the screen looked before the first tap
    const taps=async(name,sel,{max=60,again=null}={})=>{let base=await page.evaluate(SNAP);const n=Math.min(max,await page.locator(sel).count());if(!n)return note(name,'nothing to tap: '+sel,size);
      for(let i=0;i<n;i++){const o=page.locator(sel).nth(i),label=await page.evaluate(([s,i])=>{const e=document.querySelectorAll(s)[i];return e&&e.offsetWidth&&!e.disabled?(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,18)||'#'+(i+1):null},[sel,i]);if(label===null)continue;
        await o.click({timeout:1500}).catch(()=>{});await settle();const now=await page.evaluate(SNAP),m=diff(base,now);for(const x of m)note(name+' "'+label+'"',say(x),size);
        if(m.length&&OUT){fs.mkdirSync(OUT,{recursive:true});await page.screenshot({path:path.join(OUT,size+'-'+name.replace(/\W+/g,'_')+'-'+i+'.png')})}
        if(again){await again();base=await page.evaluate(SNAP)}}};
    const S={
      creator:async()=>{await open('creator',{style:'ponytail',hair:'pink',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings'},'style');await taps('creator tabs','.creator .tabs .tab');for(const tab of['style','outfit','hat','pet']){await open('creator',{style:'ponytail',hair:'pink',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings'},tab);await taps('creator '+tab,'.creator .grid .pick',{max:16})}},
      shop:async()=>{await open('shop','outfit');await taps('shop tabs','.wear-shop .tabs .tab');for(const tab of(process.env.SHOPTABS||'pet,outfit,hat,face,back,weapon').split(',')){await open('shop',tab);await taps('shop '+tab,'.wear-shop .grid .pick',{max:12});const more='.wear-shop .grid .more';if(await page.locator(more).count()){const base=await page.evaluate(SNAP);for(let i=0;i<8;i++){await page.locator(more).click();await settle();for(const x of diff(base,await page.evaluate(SNAP)))note('shop '+tab+' more',say(x),size)}}}
        await open('shop','outfit');if(await page.locator('.worldgo').count()){const base=await page.evaluate(SNAP);await page.locator('.worldgo').click();await settle();for(const x of diff(base,await page.evaluate(SNAP)))note('shop worlds on',say(x),size);await taps('shop worlds','.wear-shop .grid .pick',{max:12})}},
      winter:async()=>{await open('winter','shop');await taps('winter tabs','.winter .tabs .tab');await open('winter','shop');await taps('winter perks','.winter .perk');await open('winter','shop');const base=await page.evaluate(SNAP);
        await page.locator('.winter .tab').nth(1).click();await settle();await page.locator('.winter .shop-act .main').click();await settle();for(const x of diff(base,await page.evaluate(SNAP)))note('winter sure',say(x),size);
        await page.locator('.winter .shop-act .plain').click();await settle();for(const x of diff(base,await page.evaluate(SNAP)))note('winter not yet',say(x),size);
        await page.locator('.winter .tab').first().click();await settle();for(let i=0;i<3;i++){await page.locator('.winter .shop-act .main').click();await settle();for(const x of diff(base,await page.evaluate(SNAP)))note('winter buy',say(x),size)}},
      book:async()=>{await open('book','recent');await taps('words tabs','.groups .group');await open('book','mastered');const next=await last('.board .pager button,.turn button');if(next){const base=await page.evaluate(SNAP);for(let i=0;i<40&&await next.on();i++){await next.click();await settle();for(const x of diff(base,await page.evaluate(SNAP)))note('words next page',say(x),size)}}},
      board:async()=>{await open('board');await page.waitForTimeout(1500);for(let k=0;k<4;k++)await taps('ranking tabs','.ranking .group,.board .group')},
      result:async()=>{await open('result',DAY);await taps('result words','.ans')},
      settings:async()=>{await open('home');await page.locator('header .gear').click();await page.waitForTimeout(500);await taps('settings','.prefs .group');await taps('settings again','.prefs .group')},
      home:async()=>{await open('home');const q=page.locator('.home .questgo,.home .quests,.home [data-tour=quests]').first();if(await q.count()){await q.click();await page.waitForTimeout(500)}await open('home');await page.waitForTimeout(1500);const base=await page.evaluate(SNAP);for(let i=0;i<8;i++){await page.waitForTimeout(500);for(const x of diff(base,await page.evaluate(SNAP)))note('home by itself',say(x),size)}},
      passives:async()=>{await open('home');await page.waitForTimeout(800);await page.locator('[data-tour=practice]').click();await page.waitForTimeout(1800);await page.locator('.opener').click();await page.waitForTimeout(400);await taps('passives','.shelf .passive .buy',{max:6});const next=await last('.shelf .turn button');if(next){const base=await page.evaluate(SNAP);for(let i=0;i<6&&await next.on();i++){await next.click();await settle();for(const x of diff(base,await page.evaluate(SNAP)))note('passives next',say(x),size)}}},
      teacher:async()=>{await as('0001');await open('compose',{to:'all',one:'',text:'Hello'});await taps('write to','.compose .to .group');for(const k of['classes','hardWords','rollList']){await open(k);await page.waitForTimeout(1200);await taps(k,'.groups .group')}},
    };
    await page.goto(`http://localhost:${PORT}/?audit${process.env.NOBOSS?'':'&boss=1'}&sheet=test&date=${DAY}&hour=9`);await page.waitForFunction(()=>typeof WORDS!=='undefined'&&typeof QuizCore!=='undefined');let made=false;
    for(const[k,f]of Object.entries(S))if(only.test(k)){if(!made){await as('11'+(10+sizes.indexOf(size)),FAR);made=true}await f().catch(e=>note(k,'could not finish: '+e.message.split('\n')[0],size))}
    await ctx.close()}));
  await b.close();const byLine=new Map();for(const[k,s]of total){const[where,what]=k.split(' | '),key=where.replace(/ ".*/,'')+' | '+what.replace(/#\d+/g,'');const e=byLine.get(key)||{n:0,s:new Set()};e.n++;s.forEach(x=>e.s.add(x));byLine.set(key,e)}
  for(const[k,e]of byLine)console.log(k+'  x'+e.n+' ['+[...e.s]+']');console.log(byLine.size?byLine.size+' things move':'nothing moves');
})().catch(e=>{console.error(e);process.exit(1)});
