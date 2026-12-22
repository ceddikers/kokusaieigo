// node tools/check-still-fight.js [sizes] [fight|raid] : the fight's bars, names and buttons must keep still. It plays practice by itself (right and
// wrong answers, bosses, level-ups, skills, upgrades), looks at the screen every 60 ms, and lists everything whose place or size changed.
// Needs `node tools/serve.js` running (PORT picks another port). LANG2=1 checks the Japanese. About 40 seconds.
const{chromium}=require('playwright'),{SIZES,FAR,DAY}=require('./check-still.js');
const sizes=(process.argv[2]||'phone').split(','),kinds=(process.argv[3]||'fight,raid').split(','),PORT=process.env.PORT||5190,LANG=+process.env.LANG2||0,SECS=+process.env.SECS||32;
(async()=>{
  const b=await chromium.launch(),out=[];
  await Promise.all(sizes.flatMap((size,z)=>kinds.map(async(kind,y)=>{const[w,h]=SIZES[size],ctx=await b.newContext({viewport:{width:w,height:h}}),page=await ctx.newPage(),num='12'+(10+z*2+y);page.on('pageerror',e=>out.push(size+' '+kind+' ERROR '+e.message));
    await page.goto(`http://localhost:${PORT}/?audit${process.env.NOBOSS?'':'&boss=1'}&sheet=test&date=${DAY}&hour=9`);await page.waitForFunction(()=>typeof WORDS!=='undefined'&&typeof QuizCore!=='undefined');
    await page.evaluate(async({num,save,DAY,LANG})=>{await fetch('/sheet',{method:'POST',body:JSON.stringify({act:'register',num,pin:'1234'})});localStorage.clear();const s=(k,v)=>localStorage.setItem('eigo.'+k,JSON.stringify(v));s('num',num);s('pin.'+num,'1234');s('lang',LANG);
      s('look.'+num,{style:'ponytail',hair:'pink',skin:1,eyes:'blue',outfit:'wizard',hat:'crown',weapon:'ice',back:'wings',pet:'cat'});const T={};for(const k of['home','practice','quiz','make','shop','square','raid','raidFight','winter','older','home2','practice2'])T[k]=1;s('tour.'+num,T);s('sawdays.'+num,1);
      s('prac.'+num,{...save,stage:29,level:9,up:{atk:12,spd:4,gold:2}});const qs=QuizCore.makeQuiz(num,DAY,WORDS,SENTENCES);s('quiz.'+num+'.'+DAY,{id:num+'-x',hour:9,qs,ans:qs.map(x=>x.k==='type'?'x':x.n),started:new Date().toISOString(),done:true,score:10})},{num,save:FAR,DAY,LANG});
    await page.reload();await page.waitForFunction(()=>typeof auditShow==='function');await page.waitForTimeout(3500);await page.locator(kind==='raid'?'[data-tour=raid]':'[data-tour=practice]').click();await page.waitForTimeout(kind==='raid'?5000:2000);if(kind==='raid'){await page.locator('.rcamp>.main').click();await page.waitForTimeout(1500)}
    const r=await page.evaluate(({SECS,kind})=>new Promise(done=>{
      const WATCH={'my health':'.hud.me .bar.life','my EXP':'.hud.me .bar.xp','enemy health':'.hud.them .bar.foe','boss anger':'.hud.them .bar.rage','level':'.hud.me b','stage':'.arena .stage','older words':'.focus.old','luck':'.hud.me .luck','raid bar':'.raidhud .bar','raid name':'.rname','my raid health':'.rlife .bar','raid clock':'.rtime','live chart':'.rmeter','raid skills':'.rskills','gold':'.purse','question box':'.ask','clock':'.bar.clock','kind of question':'.line h1','stars':'.stars-left','answers':'.reply','skills':'.skills','shop':'.shop','picture':'.arena','passives':'.opener'};
      ['skill','buy'].forEach(c=>document.querySelectorAll('.practice .'+c+'s .'+c+',.practice .shop .'+c).forEach((e,i)=>WATCH[c+' '+(i+1)]=e));
      const seen={},gone={},t0=performance.now();let n=0,bosses=0,kindsSeen=new Set();
      // text ends where its letters end; its fixed side is what counts
      const eye=setInterval(()=>{for(const[k,s]of Object.entries(WATCH)){const e=typeof s==='string'?document.querySelector(s):s;if(!e||!e.isConnected)continue;const c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden'){if(seen[k])(gone[k]=(gone[k]||0)+1);continue}const r=e.getBoundingClientRect();if(r.width<1)continue;
          const v=k==='stage'?[Math.round(r.left+r.width/2),Math.round(r.top)]:k==='gold'||k==='stars'||k==='chest'?[Math.round(r.right),Math.round(r.top)]:/level|name|kind|older|luck/.test(k)?[Math.round(r.left),Math.round(r.top)]:[r.left,r.top,r.width,r.height].map(Math.round);
          const m=seen[k]=seen[k]||new Map(),key=v.join(',');if(!m.has(key))m.set(key,[Math.round(performance.now()-t0),0]);m.get(key)[1]++}
        if(document.querySelector('.arena.boss'))bosses++},60);
      const play=setInterval(()=>{n++;const P=Practice.peek();if(P&&P.q)kindsSeen.add(P.q.kind||P.q.k);
        const i=document.querySelector('.practice .answer'),good=n%4!==0,next=document.querySelector('.told .main');if(next&&!next.disabled)return next.click();
        if(i&&!i.disabled&&P.q){i.value=good?WORDS.find(w=>w.n===P.q.n).w:'zzz';i.dispatchEvent(new Event('input',{bubbles:true}));const m=document.querySelector('.typed .main');m&&m.click()}
        else if(P&&P.q){const c=[...document.querySelectorAll('.practice .choice:enabled')];if(c.length){const w=WORDS.find(w=>w.n===P.q.n),hit=c.find(x=>x.textContent.includes(w.w))||c[0];(good?hit:c.find(x=>x!==hit)||hit).click()}}
        if(n%7===0){const u=document.querySelectorAll('.practice .shop .buy:enabled')[n%3];u&&u.click()}
        if(n%9===0){const m=document.querySelector('.skill.menu');m&&m.click()}
        if(P&&P.mon&&(P.mon.boss?n%9===0:n%2===0))P.mon.hp=Math.min(P.mon.hp,1);
        const a=document.querySelector('.again:not([hidden])');if(a&&n%6===0)a.click()},650);
      setTimeout(()=>{clearInterval(eye);clearInterval(play);const res=[];for(const[k,m]of Object.entries(seen)){const all=[...m].sort((a,b)=>b[1][1]-a[1][1]);const main=all[0][0].split(',').map(Number);const off=all.filter(([v])=>v.split(',').some((x,i)=>Math.abs(x-main[i])>1));if(off.length)res.push(k+': usually '+all[0][0]+'; also '+off.slice(0,4).map(([v,[t,c]])=>v+' (at '+(t/1000).toFixed(1)+'s, '+c+'x)').join(' | '))}
        for(const k in gone)res.push(k+' disappeared '+gone[k]+' times');done({res,bosses,n,kinds:[...kindsSeen],stage:Practice.peek()&&Practice.peek().s.stage,watched:Object.keys(seen).length})},SECS*1000)}),{SECS,kind});
    out.push(`${size} ${kind}: watched ${r.watched} things over ${r.n} turns, boss on screen ${r.bosses}x, questions ${r.kinds}, stage ${r.stage}`,...r.res.map(x=>'   MOVES '+x));if(!r.res.length)out.push('   nothing moves');await ctx.close()})));
  await b.close();console.log(out.join('\n'));
})().catch(e=>{console.error(e);process.exit(1)});
