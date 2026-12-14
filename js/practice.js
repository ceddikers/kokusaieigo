'use strict';
// The practice screen: the fight on top, the question under it. The rules are in practice-core.js, the drawing in fight-art.js.
const Practice=(()=>{
  const R=PracticeCore,still=matchMedia('(prefers-reduced-motion: reduce)').matches,KINDS=Object.keys(MONSTERS).filter(k=>!MONSTERS[k].boss),HIT={snowball:15,fox:11,penguin:12},LEFT={snowball:37,fox:37,penguin:36};
  const word=new Map(WORDS.map(w=>[w.n,w])),sent=new Map(SENTENCES.map(s=>[s.n,s]));
  const moveTime=Object.fromEntries(KINDS.map(k=>[k,Object.fromEntries(Object.entries(MONSTERS[k].moves).map(([m,l])=>[m,l.reduce((a,x)=>a+x[1],0)]))]));
  let P=null; // the fight goes on in here while the student changes language or looks at another screen

  function open(num,look,quizzes){
    if(!P||P.num!==num)P={num,s:R.load(Store.get('prac.'+num)),streak:0,recent:[],q:null,phase:'ask',timed:false,t:0,ev:[],due:[],queue:[],nums:[],mon:null,spawnAt:4,free:0,auto:0,life:0,news:[]};
    P.look=look;P.quizzes=quizzes;if(!P.life)P.life=R.maxHp(P.s);
    if(P.phase==='ask'&&P.timed&&P.q)P.streak=0; // walking away from a running clock ends the streak
    P.timed=false;P.deadline=0;
  }
  const save=()=>Store.set('prac.'+P.num,P.s);
  const progress=()=>({quizzes:P.quizzes,words:R.mastered(P.s),stage:P.s.stage,beat:P.s.beat});
  // runs a change and announces any gear it earned
  function earning(fn){const had=UNLOCKS.filter(u=>isUnlocked(u,progress()));const r=fn();for(const u of UNLOCKS)if(isUnlocked(u,progress())&&!had.includes(u)&&!P.s.told.includes(u.key)){P.s.told.push(u.key);P.news.push(['newGear',{x:u.name}])}return r}

  // ---- the fight, 20 steps a second
  const say=(what,move)=>P.ev.push([P.t,what,move]),later=(d,fn)=>P.due.push([P.t+d,fn]);
  function spawn(){
    const kind=KINDS[(P.s.stage*3+P.s.kills*2+Math.floor(P.t/7))%KINDS.length];P.ev=P.ev.filter(e=>e[1]!=='mon');
    P.kind=kind;P.mon={kind,hp:R.monsterHp(P.s.stage),max:R.monsterHp(P.s.stage),from:P.t+(still?0:moveTime[kind].arrive)};say('mon','arrive');
  }
  function strike(move,dmg){
    const land={attack:5,word:10,frost:20}[move];say('hero',move);P.free=P.t+(move==='attack'?20:Stage.SKILLS[move].len);P.auto=P.free+8;
    later(land,()=>{const m=P.mon;if(!m)return;m.hp-=dmg;P.nums.push([P.t,dmg,MON_AT-4,move==='attack'?0:1]);
      if(m.hp>0)return say('mon',move==='frost'?'stun':'hurt');
      const n=Math.min(12,4+Math.floor(P.s.stage/5)),kind=m.kind,got=earning(()=>R.won(P.s,kind));P.mon=null;say('mon','escape');P.ev.push([P.t+1,'gold',n]);P.spawnAt=P.t+LEFT[kind];
      P.nums.push([P.t+26,'+'+got.gold,HERO_AT+33,2]);if(got.up)P.news.push(['stageUp',{n:P.s.stage}]);save()});
  }
  function monsterStrikes(){
    const m=P.mon;P.owed=false;say('mon','attack');P.free=P.t+HIT[m.kind]+1;
    later(HIT[m.kind],()=>{const d=R.monsterHit(P.s.stage);P.life-=d;say('hero','hurt');P.free=P.t+14;P.auto=P.free+6;P.nums.push([P.t,d,HERO_AT+33,3]);
      if(P.life<=0){R.knocked(P.s);P.life=R.maxHp(P.s);P.news.push(['rest',{n:P.s.stage}]);if(P.mon)P.mon.hp=P.mon.max=R.monsterHp(P.s.stage);save()}});
  }
  function step(){
    P.t++;const now=P.due.filter(d=>d[0]<=P.t);P.due=P.due.filter(d=>d[0]>P.t);now.forEach(d=>d[1]());
    if(!P.mon&&P.t>=P.spawnAt)spawn();
    if(P.t>=P.free){const next=P.queue[0],there=P.mon&&P.t>=P.mon.from;
      if(there&&P.owed)monsterStrikes(); // a miss while it was still arriving is not forgotten
      else if(next&&(next[0]==='cocoa'||next[0]==='bell')){P.queue.shift();say('hero',next[0]);P.free=P.t+Stage.SKILLS[next[0]].len;
        if(next[0]==='cocoa')later(28,()=>{const h=Math.round(R.maxHp(P.s)*.5);P.life=Math.min(R.maxHp(P.s),P.life+h);P.nums.push([P.t,'+'+h,HERO_AT+33,4])});
        else{P.s.double+=5;save()}}
      else if(next&&there){P.queue.shift();strike(next[0],next[1])}
      else if(there&&P.t>=P.auto)strike('attack',R.plainHit(P.s))}
    P.ev=P.ev.filter(e=>P.t-e[0]<130||e[1]==='mon'&&e===P.ev.filter(x=>x[1]==='mon').pop());P.nums=P.nums.filter(n=>P.t-n[0]<18);
  }
  // numbers in the picture's own pixels
  const FONT={'0':['.##.','#..#','#..#','#..#','#..#','.##.'],'1':['.#.','##.','.#.','.#.','.#.','###'],'2':['###.','...#','..#.','.#..','#...','####'],'3':['###.','...#','.##.','...#','...#','###.'],'4':['..#.','.##.','#.#.','####','..#.','..#.'],'5':['####','#...','###.','...#','...#','###.'],'6':['.##.','#...','###.','#..#','#..#','.##.'],'7':['####','...#','..#.','..#.','.#..','.#..'],'8':['.##.','#..#','.##.','#..#','#..#','.##.'],'9':['.##.','#..#','.###','...#','...#','.##.'],'+':['...','.#.','###','.#.','...','...'],k:['#...','#...','#.#.','##..','#.#.','#..#'],m:['.....','.....','####.','#.#.#','#.#.#','#.#.#'],'.':['.','.','.','.','.','#']};
  const short=n=>n>=1e6?(n/1e6).toFixed(1)+'m':n>=1e4?(n/1e3).toFixed(n<1e5?1:0)+'k':String(Math.round(n));
  const NUM_C=['#ffffff','#ffe27a','#ffd766','#ff9aa8','#9df0b0'];
  function numbers(g){
    for(const[at,v,x,c]of P.nums){const k=P.t-at;if(k<0)continue;const str=(typeof v==='string'&&v[0]==='+'?'+':'')+short(+String(v).replace('+','')),z=c===1?2:1,wide=[...str].reduce((a,ch)=>a+(FONT[ch]||['']).at(0).length+1,0)*z;
      let X=Math.round(Math.max(2,Math.min(ST_W-wide-2,x-wide/2)));const Y=ST_G-(c===1?58:54)-Math.round(8*(1-Math.pow(1-Math.min(1,k/8),2))),dots=[];
      for(const ch of str){const f=FONT[ch];if(!f)continue;f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')for(let a=0;a<z;a++)for(let b=0;b<z;b++)dots.push([X+i*z+a,Y+j*z+b])}));X+=(f[0].length+1)*z}
      const put=(a,b,q)=>{if(g[b]&&a>=0&&a<ST_W)g[b][a]=q};for(const[a,b]of dots)for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1],[1,1]])put(a+i,b+j,'#0c1335');for(const[a,b]of dots)put(a,b,NUM_C[c])}
  }

  // ---- the screen
  function view(ui){
    const{el,button,t,lang,meanings,pop,leave}=ui,s=P.s;
    const canvas=el('canvas','');canvas.width=ST_W;canvas.height=ST_H;canvas.setAttribute('aria-hidden','true');
    const pen=canvas.getContext('2d'),img=pen.createImageData(ST_W,ST_H),px=new Uint32Array(img.data.buffer),seen={};
    const num=h=>seen[h]||(seen[h]=(255<<24|parseInt(h.slice(5),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16))>>>0);
    const mark=el('div','marker');mark.dataset.hero=''; // where Flow lands the travelling character
    const bar=cls=>{const i=el('i','');return Object.assign(el('div','bar '+cls,i),{fill:i})};
    const life=bar('life'),foe=bar('foe'),xp=bar('xp'),clock=bar('clock'),level=el('b',''),foeName=el('b',''),stage=el('b','stage'),streak=el('div','streak'),purse=el('b','purse',icon('gold'),el('span','')),toast=el('div','toast');toast.setAttribute('role','status');
    const arena=el('section','arena',canvas,mark,el('div','hud me',level,life,xp),el('div','hud them',foeName,foe),stage,streak,purse,toast);
    const ask=el('section','card ask'),skills=el('div','skills'),shop=el('div','shop');

    const power=Object.keys(R.SKILLS).map(k=>{const f=el('i','fill'),small=el('small',''),b=button('skill '+k,[f,icon(k),el('span','lab',el('span','',t('short_'+k)),small)],()=>{
      if(!R.ready(s,k)||k==='cocoa'&&P.life>=R.maxHp(s))return;s.charge[k]=0;P.queue.push([k,k==='frost'?R.frostHit(s,P.streak):0]);save();side()});return{k,b,f,small}});
    skills.append(...power.map(p=>p.b));
    const goods=['atk','hp','gold'].map(k=>{const a=el('span',''),c=el('small',''),b=button('buy',[icon(k),el('span','lab',a,c)],()=>{const was=R.maxHp(s);if(R.buy(s,k)){if(k==='hp')P.life+=R.maxHp(s)-was;save();side()}});return{k,b,a,c}});
    shop.append(...goods.map(g=>g.b));
    const put=(e,v)=>{if(e.textContent!==v)e.textContent=v},size=(b,v)=>{const w=Math.round(Math.max(0,Math.min(1,v))*1000)/10+'%';if(b.style.width!==w)b.style.width=w};
    function side(){
      for(const{k,b,f,small}of power){const S=R.SKILLS[k],open=s.level>=S.level,go=R.ready(s,k)&&!(k==='cocoa'&&P.life>=R.maxHp(s));b.disabled=!go;b.classList.toggle('full',go);size(f,open?s.charge[k]/S.need:0);
        put(small,!open?t('atLevel',{n:S.level}):go?t('use_'+k):R.ready(s,k)?t('healthFull'):s.charge[k]+' / '+S.need)}
      for(const{k,b,a,c}of goods){const n=R.cost(s,k);b.disabled=s.gold<n;put(a,t('up_'+k)+' '+(s.up[k]+1));put(c,short(n));b.setAttribute('aria-label',t('up_'+k)+' '+(s.up[k]+1)+', '+t('price',{n:short(n)}))}
      put(purse.lastChild,short(s.gold)+(s.double>0?' ×2':''));put(level,t('level',{n:s.level}));size(xp.fill,s.xp/R.need(s.level));
      put(stage,t('stage',{n:s.stage})+'\n'+s.kills+'/'+R.PER_STAGE);
      put(streak,P.streak>1?t('streak',{n:P.streak})+' ×'+R.mult(P.streak).toFixed(1):'');streak.classList.toggle('on',P.streak>1);
    }

    // ---- questions
    let fitted=false;const refit=()=>{if(ask.isConnected)fitted=false;else removeEventListener('resize',refit)};addEventListener('resize',refit);
    const clear=()=>{clearTimeout(P.wait)};
    function next(){
      clear();const n=R.pick(s,WORDS,P.recent,Math.random);P.recent=P.recent.concat(n).slice(-8);P.q=R.question(s,n,WORDS,SENTENCES,Math.random);P.phase='ask';
      P.deadline=P.timed?Date.now()+P.q.time*1000:0;draw();
    }
    function done(given){
      if(P.phase!=='ask')return;const q=P.q,ok=q.k==='type'?QuizCore.typedRight(word.get(q.n),given||''):given===q.n,late=given===null;
      P.phase=ok?'right':'wrong';P.given=given;P.streak=ok?P.streak+1:0;P.deadline=0;P.timed=!late;
      const out=earning(()=>R.answer(s,q,ok,P.streak,Date.now()));save();
      if(out.levels){P.life=R.maxHp(s);P.news.push(['levelUp',{n:s.level}])}for(const k of out.skills)P.news.push(['newSkill',{x:TEXT['skill_'+k]}]);
      if(ok){const hit=R.wordHit(s,P.streak),w=P.queue.find(x=>x[0]==='word');P.life=Math.min(R.maxHp(s),P.life+R.maxHp(s)*.04);w?w[1]+=hit:P.queue.push(['word',hit]);P.wait=setTimeout(()=>{if(ask.isConnected)next()},650)}
      else P.owed=true;
      draw();side();
    }
    function draw(){
      const q=P.q,w=word.get(q.n),over=P.phase!=='ask',S=q.k==='blank'&&sent.get(q.n),kids=[];
      const star=el('span','stars-left','★'.repeat(R.stars(s,q.n))+'☆'.repeat(3-R.stars(s,q.n)));star.setAttribute('aria-label',t('wordStars',{n:R.stars(s,q.n)}));
      kids.push(el('div','ask-top',clock,el('div','line',el('h1','',t('ask_'+q.k)),star)));
      const body=el('div',''),reply=el('div','reply');
      if(q.k==='ej')body.append(Object.assign(el('p','word-big',w.w),{lang:'en'}));
      else if(S){const[a,b]=S.en.split('____'),e=el('p','en',a,el('span','blank',over?w.w:' '),b),j=el('p','ja',S.ja);e.lang='en';j.lang='ja';body.append(e,j)}
      else body.append(meanings(w));
      kids.push(el('div','prompt',body),reply);
      if(q.k==='type'){
        const inp=el('input','answer');Object.assign(inp,{type:'text',autocomplete:'off',spellcheck:false,maxLength:40,enterKeyHint:'go',disabled:over,value:over?(P.given||''):''});
        for(const[k,v]of[['autocorrect','off'],['autocapitalize','none'],['lang','en'],['aria-label',t('typeIt')]])inp.setAttribute(k,v);
        const go=Object.assign(el('button','main',t('answerIt')),{type:'submit',disabled:true});inp.oninput=()=>{go.disabled=!inp.value.trim()};
        body.append(el('p','slots',QuizCore.slots(w).map(c=>el('span',c==='_'?'gap':'',c===' '?' ':c==='_'?'':c))));const f=el('form','typed',inp,go,button('plain',t('skip'),()=>done('')));
        f.onsubmit=e=>{e.preventDefault();if(inp.value.trim())done(inp.value.trim())};inp.classList.toggle('good',P.phase==='right');reply.append(f);if(!over)setTimeout(()=>inp.isConnected&&inp.focus({preventScroll:true}));
      }else{
        const opts=q.c.map((n,i)=>{const b=button('choice'+((q.k==='ej'?R.brief(word.get(n)).length>7:word.get(n).w.length>11)?' tight':''),[el('span','key',i+1),el('span','lab',q.k==='ej'?R.brief(word.get(n)):word.get(n).w)],()=>done(n));b.lang=q.k==='ej'?'ja':'en';b.disabled=over;if(over&&n===q.n)b.classList.add('good');else if(over&&n===P.given)b.classList.add('bad');return b});
        reply.append(el('div','choices',opts));
      }
      if(P.phase==='wrong'){
        // the answer takes the place of the choices, so the card never changes size
        const b=button('main',t('next'),next),mine=P.given===null?t('timeUp'):P.given===''?'':q.k==='type'?P.given:q.k==='ej'?R.brief(word.get(P.given)):word.get(P.given).w;b.dataset.focus='';
        reply.replaceChildren(el('div','told',el('p','',mine&&el('span',P.given===null?'late':'mine',mine),el('b','answer-word',q.k==='ej'?R.brief(w):w.w)),b));
      }
      ask.classList.toggle('ok',P.phase==='right');ask.classList.toggle('no',P.phase==='wrong');ask.replaceChildren(...kids);const f=ask.querySelector('[data-focus]');if(f&&ask.isConnected)f.focus({preventScroll:true});
      fitted=fitBox(ask.querySelector('.prompt'))
    }

    let shown=0;
    function paint(){
      if(!fitted)fitted=fitBox(ask.querySelector('.prompt'));
      const g=Stage.frame({wait:1,events:still?[]:P.ev,hide:mark.style.visibility==='hidden',empty:still&&!P.mon},still?0:P.t,P.look,P.kind||'snowball');numbers(g);
      for(let y=0,i=0;y<ST_H;y++)for(let x=0;x<ST_W;x++)px[i++]=num(g[y][x]);pen.putImageData(img,0,0);
      const m=P.mon;size(life.fill,P.life/R.maxHp(s));size(foe.fill,m?m.hp/m.max:0);put(foeName,m?t('mon_'+m.kind):'');foe.style.visibility=m?'':'hidden';
      const left=P.deadline?(P.deadline-Date.now())/(P.q.time*1000):1;size(clock.fill,left);clock.classList.toggle('run',!!P.deadline);clock.classList.toggle('low',!!P.deadline&&left<.3);
      if(P.deadline&&left<=0)done(null);
      if(P.news.length&&P.t>shown){const[k,v]=P.news.shift();toast.textContent=t(k,Object.fromEntries(Object.entries(v).map(([a,b])=>[a,Array.isArray(b)?b[lang]:b])));toast.classList.remove('in');void toast.offsetWidth;toast.classList.add('in');shown=P.t+44}
      side();
    }
    const timer=setInterval(()=>{if(!canvas.isConnected||canvas.closest('.leaving')){clearInterval(timer);clear();save();return}if(document.hidden)return;step();paint()},50);
    if(!P.q||P.phase!=='ask')next();else draw();
    paint();
    return el('div','practice',arena,ask,skills,shop,button('exit',t('exit'),leave));
  }
  return{open,view,reset(){P=null},peek:()=>P};
})();
