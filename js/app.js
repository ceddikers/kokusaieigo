'use strict';
(()=>{
  const root=document.getElementById('app'),C=QuizCore;
  const word=new Map(WORDS.map(w=>[w.n,w])),sent=new Map(SENTENCES.map(s=>[s.n,s]));
  let lang=Store.get('lang')||0,num=Store.get('num')||'',view=null,starting=false,again=false,makeup=null,notice='',online=0,who=[],touched=Date.now();
  // staff: signed in with a teacher's number. A teacher can see the game as a first- or second-year student sees it
  // (Teacher tools → Student view, kept on the device as 'as.<number>'): then teacher() is false and the game acts as that year's
  // student would, with the teacher's own save. year(): 1 or 2, the year whose game this is (a teacher's own view is the first-years')
  const staff=()=>!!C.TEACHERS[num],asYear=()=>staff()?Store.get('as.'+num)|0:0,teacher=()=>staff()&&!asYear();
  const year=()=>C.isSecond(num)?2:asYear()||1,second=()=>year()===2;
  const nameOf=n=>C.TEACHERS[n]?t('teacherName',{n:C.TEACHERS[n]}):t('hello',{n});
  // ?date=2026-12-26&hour=9 pretends it is another time, on this computer only
  const local=/^(localhost|127\.0\.0\.1|)$/.test(location.hostname),par=new URLSearchParams(location.search);
  const now=()=>{const d=new Date();return{date:local&&par.get('date')||C.dateOf(d),hour:local&&par.has('hour')?+par.get('hour'):d.getHours()}};
  // a teacher's quiz from the teacher page: today's, or the nearest quiz day when there is no quiz today
  const nearDay=d=>d<C.FIRST?C.FIRST:d>C.LAST?C.LAST:d;
  const t=(k,v={})=>TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]);
  const el=(tag,cls,...kids)=>{const e=document.createElement(tag);if(cls)e.className=cls;e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e};
  const button=(cls,label,fn)=>{const b=el('button',cls,...[].concat(label));b.type='button';b.onclick=fn;return b};
  // an item's name in a small cell: each word just small enough to fit the cell's width, and lines break only between
  // words, never inside one (Japanese too). --n is the widest word, in letters' widths (css .pick .name).
  // A long katakana word gets one invisible break point (U+200B) near its middle, where a line never starts with ー or a
  // small kana: ピコピコ|ハンマー, キャンディ|ケイン. It only breaks there if it does not fit.
  const KANA_SPLIT={キャンディケイン:5,ネオンバイザー:3,ギャラクシースーツ:6,ネオンストリート:3,シロフクロウ:2,カチューシャ:0,カーディガン:0,チョコスティック:3}; // where the middle guess is wrong (0: never split)
  const kanaBreak=text=>text.replace(/[ァ-ヺー]{6,}/g,run=>{if(run in KANA_SPLIT){const i=KANA_SPLIT[run];return i?run.slice(0,i)+'\u200b'+run.slice(i):run}const a=[...run],mid=Math.ceil(a.length/2),ok=i=>i>1&&i<a.length-1&&!/[ーァィゥェォッャュョヮヵヶ]/.test(a[i]);
    let at=0;for(let d=0;d<a.length&&!at;d++)at=ok(mid-d)?mid-d:ok(mid+d)?mid+d:0;return at?a.slice(0,at).join('')+'\u200b'+a.slice(at).join(''):run});
  // A Japanese name also gets break points after の and where kana meet kanji or katakana: アザラシの|赤ちゃん, ちび|雪だるま, うさぎ|パジャマ
  const jaBreak=text=>text.replace(/(.)の(?=..)/g,'$1の\u200b').replace(/([ぁ-ゖ]{2})(?=[一-龯ァ-ヺ])/g,'$1\u200b').replace(/([一-龯])(?=[ァ-ヺ][ァ-ヺー]{2})/g,'$1\u200b');
  const nameSpan=raw=>{const text=kanaBreak(jaBreak(raw)),e=el('span','name',text),w=c=>c.charCodeAt(0)>0x2000?1:/[mwMW]/.test(c)?.85:/[A-Z0-9]/.test(c)?.66:.55;
    e.style.setProperty('--n',Math.max(3,...text.split(/[\s・、\u200b]+/).map(p=>[...p].reduce((a,c)=>a+w(c),0))).toFixed(2));return e};

  // big tilted words: every letter gets its own height (screen readers get the plain words)
  const pop=(tag,cls,text)=>{const h=el(tag,'pop '+cls,text.split(' ').flatMap((w,i)=>[i?' ':null,el('i',lang?'':'w',[...w].map(c=>el('i','l',c)))]));h.setAttribute('aria-label',text);return h};
  let last=null;
  function show(fn,...a){
    if(fn===home&&!num)fn=signIn;
    const same=fn===last,first=!last;last=fn;view=()=>fn(...a);
    const go=same?null:Flow.leave(root,{back:fn===home||fn===signIn,slash:fn===question||fn===result});
    draw(same?'step':first?'enter fresh':'enter');scrollTo(0,0);
    same?Flow.walk(root):go(myLook());
    if(fn===home)setTimeout(sync,700); // after practice has saved itself
    setTimeout(()=>{if(last===fn&&fn!==mailbox)popMail()},1200); // a message that came during a quiz or in the Square shows now
    if(!same){Tour.stop(false);clearTimeout(tourWait);tourWait=setTimeout(()=>{if(last===fn)tour(false)},900)} // once the screen has walked in
  }
  // ---- the guided tours (js/tour.js): each screen's tour shows once per student on this device; the ? shows it again
  let tourWait=0;
  // second-years have no quiz, so their home and practice tours are their own (home2, practice2)
  const tourFor=()=>!num||teacher()?null:last===home?(second()?'home2':'home'):last===winter?'winter':last===evolve?'evolve':last===practice?(Practice.peek()&&Practice.peek().raid?Practice.peek().fighting?'raidFight':raidOver()?null:'raid':second()?'practice2':'practice'):last===question?'quiz':last===creator&&!Store.get('look.'+num)?'make':null;
  // what tours this student has seen ('tour.<number>'); a teacher's student view of each year has its own, so each shows like a new student's
  const tk=n=>'tour.'+n+(n===num&&asYear()?'.as'+asYear():'');
  function tour(again){
    const k=tourFor();if(!k||Tour.active()||k==='evolve'&&!root.querySelector('.evolve'))return;
    const seen=Store.get(tk(num))||{};
    if(!again){
      if(seen[k])return/^home/.test(k)?answersTour(k)||winterTour():/^practice/.test(k)&&olderTour();
      // students who were already playing before the tours came know their way: don't stop them now.
      // Not a student who has just registered (fresh), and not a teacher's student view
      const p=Store.get('prac.'+num);if(!['make','raid','raidFight','winter','evolve'].includes(k)&&!seen.fresh&&!staff()&&(progress().quizzes>0||p&&p.asked>0)&&!seen.make){Store.set(tk(num),{...seen,home:1,practice:1,quiz:1,home2:1,practice2:1});return/^practice/.test(k)?olderTour():answersTour(k)||winterTour()}
    }
    Tour.run(TOURS[k],{...tourLang(num),done:()=>Store.set(tk(num),{...(Store.get(tk(num))||{}),[k]:1})});
    if(!again)Store.set(tk(num),{...seen,[k]:1}); // shown once, even if skipped or the page is closed halfway
  }
  // one more thing Mochi says on the home screen, once, when there is a finished quiz to look back at
  const openDays=()=>C.days.filter(d=>(r=>r&&r.done&&r.qs&&r.qs.length)(Store.quiz(num,d))),newDays=()=>!second()&&!Store.get('sawdays.'+num)&&!quizFirst(now().date,Store.quiz(num,now().date))&&openDays().length>0;
  function answersTour(k){const seen=Store.get(tk(num))||{};if(k!=='home'||seen.answers||!newDays())return;Store.set(tk(num),{...seen,answers:1});Tour.run(TOURS.answers,{...tourLang(num),ask:false});return true}
  // New Winter: once, on the home screen, for a student past the boss of stage 30. It can take them there, where its own tour goes on
  function winterTour(){const seen=Store.get(tk(num))||{};if(seen.winterNew||seen.winter||last!==home||Tour.active()||!root.querySelector('.home .wintergo')||!PracticeCore.iceFor(myPrac().stage))return;
    Store.set(tk(num),{...seen,winterNew:1});Tour.run(TOURS.winterNew(()=>show(winter),!second()),tourLang(num))}
  // older words: the first time every word of now is mastered, Mochi explains them, says they are not on the daily quizzes, and asks.
  // Returns true when the tour has started; after that the button in the fight turns them on and off
  function olderTour(){
    const P=Practice.peek(),seen=Store.get(tk(num))||{};if(!P||P.raid||P.num!==num||last!==practice||teacher()||Tour.active())return false;
    if(Practice.locked()&&!seen.golden)return goldenTour();
    if(seen.older||!Practice.canOld())return false;
    Store.set(tk(num),{...seen,older:1});Tour.run(TOURS.older(second()?'second':P.whole?'after':'now',yes=>{const v=Practice.peek();if(!v||v.num!==num)return;v.s.old=yes?1:0;Store.set('prac.'+num,v.s);if(yes)v.news.push([v.whole?'goldOn':'oldOn',{}])}),{...tourLang(num),ask:false});return true}
  // golden words while they are still locked: what they are, and that every word of now has to be mastered first. Once, and when their button is tapped
  function goldenTour(){if(teacher()||Tour.active())return false;Store.set(tk(num),{...(Store.get(tk(num))||{}),golden:1});Tour.run(TOURS.golden(second()||Practice.peek().whole),{...tourLang(num),ask:false});return true}
  // the square's tour: once, the first time a student walks into a room (the square has no header, so no ? there)
  function squareTour(n){
    const seen=Store.get(tk(n))||{};if(seen.square||teacher())return;
    setTimeout(()=>{if(!sqOpen||!document.querySelector('.sq-play'))return;Store.set(tk(n),{...(Store.get(tk(n))||{}),square:1});Tour.run(TOURS.square,tourLang(n))},1200);
  }
  // the castle's tour: the same, the first time it is opened, from the home screen or the village; its own ? shows it again
  function castleTour(n,again){
    const seen=Store.get(tk(n))||{};if(teacher()||Tour.active()||!document.querySelector('.castle')||!again&&seen.castle)return;
    Store.set(tk(n),{...seen,castle:1});Tour.run(TOURS.castle,tourLang(n))}
  // the guide speaks the language the student chose for it the first time (asked before the first tour), whatever the game's
  const tourLang=n=>{const L=()=>{const v=(Store.get(tk(n))||{}).lang;return v===0||v===1?v:lang};
    return{lang:L,ask:L()!==(Store.get(tk(n))||{}).lang,setLang:v=>Store.set(tk(n),{...(Store.get(tk(n))||{}),lang:v})}};
  const helpBtn=(fn=()=>tour(true))=>{const b=button('lang tour-help','?',fn);b.setAttribute('aria-label',t('tourHelp'));b.title=t('tourHelp');return b};
  function draw(how){
    document.documentElement.lang=lang?'ja':'en';document.title=t('title');
    const body=view(),title=view===titleView,bar=el('header','',title?el('span',''):Scene.logo('small-logo',['EIGO TANGO']),el('div','tools',tourFor()&&helpBtn(),prefsBtn(),Object.assign(button('lang',t('lang'),switchLang),{lang:lang?'en':'ja'})));
    root.replaceChildren(bar,el('main',typeof how==='string'?how:'',body));
    const f=root.querySelector('[data-focus]');if(f)f.focus({preventScroll:true});
  }
  // ---- settings (js/prefs.js): sound, text size, the practice clock, reading words aloud. A panel over the page.
  const prefsBtn=()=>{const b=button('lang gear',icon('gear'),openPrefs);b.setAttribute('aria-label',t('prefs'));b.title=t('prefs');return b};
  function openPrefs(){
    if(document.querySelector('.prefs'))return;Tour.stop(false);
    const back=document.activeElement,box=el('div','prefs'),card=el('section','card prefs-card');card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');card.setAttribute('aria-label',t('prefs'));
    const row=(title,opts,now,pick,note)=>{const g=el('div','groups');g.setAttribute('role','group');g.setAttribute('aria-label',title);
      const put=v=>g.replaceChildren(...opts.map(([k,label,cls])=>{const b=button('group'+(k===v?' on':'')+(cls?' '+cls:''),el('span','',label),()=>{pick(k);put(k);Sound.play('tick')});b.setAttribute('aria-pressed',k===v);return b}));
      put(now);return el('div','pref',el('h2','',title),g,note&&el('p','soft small',note))};
    const P=Prefs.get(),done=()=>{box.remove();removeEventListener('keydown',key,true);dispatchEvent(new Event('resize'));if(back&&back.isConnected)back.focus({preventScroll:true})}; // resize: lists and questions fit themselves again
    const key=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done()}else if(e.key==='Tab'){const b=[...card.querySelectorAll('button')].filter(x=>x.offsetParent),i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}};
    card.append(el('h1','',icon('gear'),t('prefs')),
      row(t('prefSound'),[[true,t('prefOn')],[false,t('prefOff')]],Sound.isOn(),v=>{if(Sound.isOn()!==v)Sound.toggle()}),
      row(t('prefSize'),[0,1,2].map(k=>[k,t('size'+k),'size'+k]),P.size,v=>Prefs.set({size:v})),
      row(t('prefClock'),[['on',t('clockOn')],['slow',t('clockSlow')],['off',t('clockOff')]],P.clock,v=>Prefs.set({clock:v}),t('clockNote')),
      Say.ok?row(t('prefAuto'),[[true,t('prefOn')],[false,t('prefOff')]],P.auto,v=>Prefs.set({auto:v})):el('p','soft small',t('prefNoVoice')),
      button('main',t('prefDone'),done));
    if(Say.ok)card.querySelectorAll('.pref')[3].append(button('plain try',[icon('sound'),el('span','',t('prefTry'))],()=>Say.word('Happy New Year')));
    box.addEventListener('pointerdown',e=>{if(e.target===box)done()});
    box.append(card);document.body.append(box);addEventListener('keydown',key,true);card.querySelector('.group.on').focus({preventScroll:true});
  }
  // changing language halfway through a question keeps what was typed or picked
  function switchLang(){
    const typed=root.querySelector('input'),on=root.querySelector('.choice.on');
    lang=1-lang;Store.set('lang',lang);draw();
    const inp=root.querySelector('input');
    if(typed&&inp){inp.value=typed.value;if(inp.oninput)inp.oninput()}
    if(on)for(const b of root.querySelectorAll('.choice'))if(b.textContent===on.textContent)b.click();
  }

  // the character against a leaning band of ice, with a huge dim word behind
  const spot=(word,...kids)=>{const w=el('div','word',word);w.setAttribute('aria-hidden','true');const at=kids.findIndex(k=>k.tagName==='CANVAS'&&k.classList.contains('big-hero'));for(const k of kids)if(k.tagName==='CANVAS')k.dataset.hero='';if(at>=0)kids.splice(at+1,0,Scene.dais());return el('section','spot',el('div','band',el('i','flakes'),w),...kids)};
  let titleView=null;
  // the first screen: a new student gets a PIN from the Sheet, the rest continue with theirs
  function signIn(){
    titleView=view;
    if(!SHEET_URL)return numberCard('old');
    const way=(cls,k,mode)=>button(cls+' way',[el('b','',t(k)),el('small','',t(k+'Help'))],()=>show(numberCard,mode));
    return titled(el('div','card',el('p','big',t('welcome')),way('main','isNew','new'),way('plain','isOld','old')));
  }
  function keyCard(label,help,error,typed,done,back){
    const inp=el('input','number');Object.assign(inp,{inputMode:'numeric',maxLength:8,autocomplete:'off',value:typed||'',id:'num'});inp.dataset.focus='';
    const go=Object.assign(el('button','main',t('next')),{type:'submit'}),touch=matchMedia('(pointer:coarse)').matches,pad=touch||innerWidth<800;
    const form=el('form','card'+(pad?' padded':''),el('label','big',label),el('p',error?'error':'soft',error?t(error):help),inp,pad?numberPad(inp,go,error):go);
    if(back)form.append(button('mini back','‹ '+t('back2'),back));
    if(touch)inp.readOnly=true; // the game's own number keys are used, so the phone's keyboard never covers the screen
    form.querySelector('label').htmlFor='num';
    form.onsubmit=e=>{e.preventDefault();done(inp.value.normalize('NFKC').trim())};
    return titled(form);
  }
  function numberCard(mode,error,typed=''){
    titleView=view;
    return keyCard(t('signin'),t('signinHelp'),error,typed,
      n=>!C.validNumber(n)?show(numberCard,mode,'badNumber',n):mode==='old'&&SHEET_URL?show(pinCard,n):show(confirmNumber,n),SHEET_URL&&(()=>show(signIn)));
  }
  function pinCard(n,error){
    titleView=view;
    return keyCard(t('pinAsk',{n}),t('pinHelp'),error,'',p=>/^\d{4}$/.test(p)?login(n,p):show(pinCard,n,'pinHelp'),()=>show(numberCard,'old','',n));
  }
  const signWait=()=>{titleView=view;return titled(el('div','card',el('p','big',t('wait'))))};
  // a new student chooses their PIN and types it twice. Ones a classmate could guess are refused
  const easy=p=>/^(\d)\1{3}$/.test(p)||'0123456789012'.includes(p)||'9876543210987'.includes(p)||/^(\d\d)\1$/.test(p);
  function choosePin(n,error){
    titleView=view;
    return keyCard(t('pinChoose'),t('pinChooseHelp'),error,'',p=>!/^\d{4}$/.test(p)?show(choosePin,n,'pinChooseHelp'):easy(p)?show(choosePin,n,'pinEasy'):show(pinAgain,n,p),()=>show(numberCard,'new','',n));
  }
  function pinAgain(n,pin){
    titleView=view;
    return keyCard(t('pinAgain'),t('pinAgainHelp'),'','',p=>p===pin?register(n,pin):show(choosePin,n,'pinDiffer'),()=>show(choosePin,n));
  }
  async function register(n,pin){
    show(signWait);
    let r=null;try{r=await Store.post({act:'register',num:n,pin},15000)}catch(e){}
    if(r&&r.ok&&r.pin===pin){
      // a new account: whatever this device kept for the number is dropped. Anything the Sheet has comes back in enter()
      for(const k of['look.','prac.','sync.'])Store.set(k+n,null);for(const d of C.days)Store.saveQuiz(n,d,null);
      Store.set('tour.'+n,{fresh:1}); // a new student always gets Mochi's tours, even on a device where this number was used before
      Store.set('outbox',(Store.get('outbox')||[]).filter(b=>String(b.num)!==n));
      Store.set('pin.'+n,pin);return enter(n)}
    show(numberCard,'new',r&&r.error==='taken'?'taken':'offline',n);
  }
  async function login(n,pin){
    show(signWait);
    let r=null;try{r=await Store.post({act:'login',num:n,pin},15000)}catch(e){}
    if(r&&r.ok){Store.set('pin.'+n,pin);return enter(n)}
    show(pinCard,n,r&&{wrong:'wrongPin',locked:'lockedPin',new:'noPin'}[r.error]||'offline');
  }
  // number keys on the screen. After a wrong number the first key starts a new one; a keyboard joined to a tablet still works
  function numberPad(inp,go,fresh){
    const put=d=>{inp.value=d===''?inp.value.slice(0,-1):((fresh?'':inp.value)+d).slice(0,4);fresh=false};
    const key=(d,label)=>{const b=button('digit',label||d,()=>put(d));if(label)b.setAttribute('aria-label',t('rub'));return b};
    inp.onkeydown=e=>{if(!inp.readOnly||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[0-9]$/.test(e.key))put(e.key);else if(e.key==='Backspace'){e.preventDefault();put('')}};
    return el('div','pad',[...'123456789'].map(d=>key(d)),key('','←'),key('0'),go);
  }
  // the title screen's logo and friends stay put while the panel under them changes
  function titled(card){
    const party=PARTY.map(l=>heroCanvas(l,''));party[1].dataset.hero='';
    return el('div','title',Scene.logo('big-logo',['EIGO','TANGO']),el('p','subtitle',t('tagline')),el('div','party',party),card);
  }
  function confirmNumber(n){
    titleView=view;
    return titled(el('div','card',el('p','big',t('confirm',{n})),button('main',t('yes'),()=>SHEET_URL?show(choosePin,n):enter(n)),button('plain',t('no'),()=>show(signIn))));
  }

  // a student who has played on another device gets their character and practice back here
  async function enter(n){
    num=n;Store.set('num',n);
    if(!Store.get('look.'+n)&&SHEET_URL){show(waiting);await Sync.run(n,playing,8000);if(num!==n)return}
    Store.get('look.'+n)?show(home):show(creator,cleanLook(),'style');
  }
  const playing=()=>!!root.querySelector('.practice');
  // sends progress quietly; if another device had something newer, the home screen shows it
  // a screen that only shows things is drawn again when something new came from another device
  const redraw=()=>{if(root.querySelector('.home,.book:not(.compose):not(.roll):not(.pupil),.online,.teach'))draw()};
  const sync=(keep,force)=>num&&Store.get('look.'+num)&&Sync.run(num,playing,20000,keep,force).then(news=>{if(news)redraw()});
  // every 20 seconds while the game is on screen: who is playing, and whether another device saved something
  async function peek(){
    if(!SHEET_URL||!num||!Store.get('pin.'+num)||document.hidden||root.querySelector('.quiz'))return;
    let r=null;try{r=await Store.post({act:'peek',num,idle:Math.round((Date.now()-touched)/1000)},8000)}catch(e){return}
    if(!r||!r.ok||typeof r.count!=='number')return;
    if(r.mail&&r.mail!==Store.get('mailrev.'+num))fetchMail();else popMail();
    const was=online+JSON.stringify(who);online=r.count;who=Array.isArray(r.who)?r.who.filter(x=>Array.isArray(x)&&C.validNumber(String(x[0]))):[];
    const undone=r.reset&&r.reset!==Store.get('resetrev.'+num); // a teacher has just reset one of this student's quizzes
    if((undone||typeof r.rev==='number'&&r.rev!==Sync.rev(num))&&Store.get('look.'+num)&&!playing()&&!root.querySelector('.creator')){if(undone)Store.set('resetrev.'+num,r.reset);return sync(false,true)}
    if(was!==online+JSON.stringify(who)){const c=root.querySelector('.home .online');if(c){const n=onlineChip();c.replaceWith(n)}else if(root.querySelector('.online.board'))draw()}
  }
  setInterval(peek,20000);setTimeout(peek,2500);

  // what the student has done so far, for earning gear
  const progress=()=>{const p=PracticeCore.load(Store.get('prac.'+num));return{quizzes:second()?p.pdays||0:C.days.filter(d=>{const q=Store.quiz(num,d);return q&&(q.done||q.fin)}).length,words:PracticeCore.mastered(p),stage:Math.max(p.top,p.stage),beat:p.beat,told:p.told,own:p.own}};
  /* how a piece is earned; second-years earn the quiz pieces with practice days */
  const howTo=u=>UNLOCK_TEXT[u.by[0]==='quizzes'&&second()?'pdays':u.by[0]][lang].replace('{n}',u.by[1]);
  // the evolved pieces in a look (look.evo) always follow the save, so a piece that is only tried on shows what it really has
  const fit=l=>{const c={...l};delete c.evo;const e=PracticeCore.evoCode(PracticeCore.load(Store.get('prac.'+num)),c);return e?{...c,evo:e}:c},myLook=()=>fit(cleanLook(Store.get('look.'+num))),keepLook=l=>Store.set('look.'+num,fit(l));
  // the dress-up screen: the character stays in view, one tab for each kind of choice
  function creator(look,tab){
    const me=heroCanvas(look,'big-hero'),tabs=el('div','tabs'),grid=el('div','grid');
    const got=progress(),locked=(p,k)=>teacher()?null:lockOn(p,k,got),dayNote=el('p','soft daynote',t('pdayNote')),petNote=el('p','soft daynote petnote');
    let page=null,cap=8; // as many choices as fit, the last place turning the page, so the screen never scrolls; opens on the page with the one being worn
    const cells=()=>{const g=getComputedStyle(grid),rh=parseFloat(g.gridAutoRows),gap=parseFloat(g.rowGap)||0,h=grid.clientHeight;return h&&rh?Math.max(2,Math.floor((h+gap+1)/(rh+gap)))*4:cap};
    function fill(){
      const part=LOOK_PARTS.find(p=>p.key===tab);
      tabs.replaceChildren(...LOOK_PARTS.map(p=>{const b=button('tab'+(p===part?' on':''),t('part_'+p.key),()=>{tab=p.key;page=null;view=()=>creator(look,tab);fill()});b.setAttribute('aria-pressed',p===part);return b}));
      grid.className='grid '+(part.thumb||'swatches');
      // what the student has first, then what studying earns (shown locked); shop pieces only once bought, class-boss prizes only while it is open
      const all=part.list.filter(k=>{const l=locked(part.key,k);return!l||k===look[part.key]||l.by[0]!=='gold'&&(!/^raid/.test(l.by[0])||raidOpen()&&!raidOver())}).sort((a,b)=>!!locked(part.key,a)-!!locked(part.key,b)),many=all.length>cap,per=cap-1,pages=many?Math.ceil(all.length/per):1;
      if(page===null)page=many?Math.floor(Math.max(0,all.indexOf(look[part.key]))/per):0;page%=pages;
      grid.replaceChildren(...(many?all.slice(page*per,page*per+per):all).map(k=>{
        const name=LOOK_NAMES[part.key][k][lang],on=look[part.key]===k,lock=locked(part.key,k),b=button('pick'+(on?' on':''),'',()=>{look={...look,[part.key]:k};view=()=>creator(look,tab);me.wear(fit(look));fill()});
        const label=nameSpan(lock?howTo(lock):name);
        if(part.thumb){const c=el('canvas','hero');heroPaint(c,fit({...look,[part.key]:k}),{},part.thumb);c.setAttribute('aria-hidden','true');b.append(c,label)}
        else{const s=el('i','swatch');s.style.background=part.swatch(k);b.append(s,label)}
        if(lock){b.disabled=true;b.classList.add('locked')}
        b.setAttribute('aria-pressed',on);return b;
      }),...(many?[Object.assign(button('pick more',[el('b','',(page+1)+' / '+pages),el('span','',t('more'))],()=>{page++;fill()}),{style:'grid-area:'+cap/4+'/4'})]:[]));
      petNote.hidden=part.key!=='pet';petNote.textContent=petDoes(look.pet,lang)||t('petOne');
      dayNote.hidden=!(second()&&(many?all.slice(page*per,page*per+per):all).some(k=>{const l=locked(part.key,k);return l&&l.by[0]==='quizzes'}));
    }
    fill();new ResizeObserver(()=>{const c=cells();if(c!==cap){cap=c;page=null;fill()}}).observe(grid);
    return el('div','creator card',spot('STYLE',me,button('plain small-btn',t('surprise'),()=>{look=randomLook((p,k)=>!locked(p,k));view=()=>creator(look,tab);me.wear(fit(look));fill()})),
      el('div','',pop('h1','',t('make')),tabs,grid,dayNote,petNote,button('main',t('looksGood'),()=>{keepLook(look);show(home,true)})));
  }

  // the shop: pieces bought with practice gold. They show in My look only once bought; free and study pieces are in My look.
  // A tap tries it on; only the big button spends gold. Like the creator, the choices are paged so the screen never scrolls.
  const NEWEST='open3',NEWSHOP='myth1'; // change these when new things come (NEWEST: for the rooms, NEWSHOP: in the shop): the tags on the home screen show again
  const SHOP_PARTS=['pet','outfit','hat','face','back','weapon'];
  const myth=(b,glow)=>{if(!glow)return b;b.classList.add('myth');b.style.setProperty('--glow',glow);b.style.setProperty('--haze',glow+'66');b.append(Object.assign(icon('crown'),{className:'icon myth-tag'}));return b}; // a mythic piece: a dark frame in the colour of its light
  // The ten worlds (WORLDS in js/unlocks.js) are shown as whole costumes: world is '' for the list of them, or the one that is open.
  // The mythic pieces (MYTHIC there) have a button of their own too: the same six parts, with nothing else in them.
  function shop(tab='pet',trying=null,world=null,mythic=false){
    {const{date}=now();if(quizFirst(date,Store.quiz(num,date)))return home()}
    const load=()=>PracticeCore.load(Store.get('prac.'+num)),put=f=>{const v=load(),r=f(v);v.at=Date.now();Store.set('prac.'+num,v);Practice.reset();return r};
    let look=myLook(),page=null,cap=8;const me=heroCanvas(look,'big-hero'),tabs=el('div','tabs'),grid=el('div','grid'),act=el('div','shop-act'),purse=el('b','');
    const coins=el('span','coins shop-gold',icon('gold'),purse),note=el('p','shop-note');
    const got=()=>progress(),items=(part,m=mythic)=>UNLOCKS.filter(u=>u.part===part&&u.by[0]==='gold'&&!!u.myth===m).sort((a,b)=>a.by[1]-b.by[1]); // pieces earned by studying are in My look
    const has=u=>teacher()||!lockOn(u.part,u.key,got()),winters=()=>load().winter.n,need=k=>teacher()?0:needWinter(k,winters()),price=u=>PracticeCore.shopPrice(u.by[1]),fmt=n=>n.toLocaleString(),brief=n=>n<2e6?fmt(n):PracticeCore.short(n); // brief: what fits on a small picture
    const cells=()=>{const g=getComputedStyle(grid),rh=parseFloat(g.gridAutoRows),gap=parseFloat(g.rowGap)||0,h=grid.clientHeight;return h&&rh?Math.max(2,Math.floor((h+gap+1)/(rh+gap)))*4:cap};
    const wearing=u=>look[u.part]===u.key;
    const worldOf=k=>UNLOCKS.filter(u=>u.world===k),costume=(k,l=look)=>({...l,...Object.fromEntries(worldOf(k).map(u=>[u.part,u.key]))}),dress=()=>me.wear(fit(trying?{...look,[trying.part]:trying.key}:world?costume(world):look));
    const worlds=button('sqgo worldgo',[icon('star'),el('span','',t('shopWorlds'))],()=>{world=world===null?'':null;mythic=false;page=null;trying=null;dress();fill()});
    const myths=button('sqgo mythgo',[icon('crown'),el('span','',t('shopMyth'))],()=>{mythic=!mythic;world=null;page=null;trying=null;me.wear(fit(look));fill()});
    const id=u=>u.part+':'+u.key,before=new Set(Store.get('sawshop.'+num)||[]),seen=new Set([...before,NEWSHOP]),isNew=u=>!!u.fresh&&!has(u)&&!seen.has(id(u)); // not on screen yet: a dot on the tab
    // the NEW! tag itself stays until the piece has been tried on or bought (a costume: until it has been opened); it flashes the first time only
    const untried=u=>!!u.fresh&&!has(u)&&!seen.has('tried '+id(u)),unopened=k=>worldOf(k).some(u=>!has(u))&&!seen.has('world '+k),looked=x=>{seen.add(x);Store.set('sawshop.'+num,[...seen])},newTag=still=>el('b','newtag'+(still?' still':''),t('newTag'));
    function fill(){
      view=()=>shop(tab,trying,world,mythic);if(trying||world)dress();{const g=load().gold;purse.textContent=g<1e9?fmt(g):PracticeCore.short(g)}
      const part=world===null?LOOK_PARTS.find(p=>p.key===tab):{thumb:'gear'},all=world===null?items(tab).filter(u=>part.list.includes(u.key)):world?worldOf(world):WORLDS,many=all.length>cap-(world?1:0),per=cap-1,pages=many?Math.ceil(all.length/per):1;
      if(page===null)page=many?Math.floor(Math.max(0,all.indexOf(trying))/per):0;page%=pages;
      grid.className='grid shop-grid '+part.thumb;grid.classList.toggle('mythic',mythic);
      const shown=many?all.slice(page*per,page*per+per):all,anyNew=WORLDS.some(w=>unopened(w.key));for(const u of shown)if(u.fresh)seen.add(id(u));if(world==='')seen.add('worlds');if(mythic)seen.add('mythic');Store.set('sawshop.'+num,[...seen]);
      tabs.replaceChildren(...SHOP_PARTS.map(k=>{const b=button('tab'+(k===tab?' on':''),t('part_'+k),()=>{tab=k;page=null;trying=null;world=null;me.wear(fit(look));fill()});b.classList.toggle('on',k===tab&&world===null);b.setAttribute('aria-pressed',k===tab&&world===null);if(items(k).some(isNew))b.append(el('i','newdot'));return b}));
      worlds.classList.toggle('on',world!==null);worlds.setAttribute('aria-pressed',world!==null);worlds.querySelector('.newtag')?.remove();if(anyNew&&world===null)worlds.append(newTag(before.has('worlds')));
      myths.classList.toggle('on',mythic);myths.setAttribute('aria-pressed',mythic);myths.querySelector('.newtag')?.remove();if(!mythic&&UNLOCKS.some(u=>u.myth&&untried(u)))myths.append(newTag(before.has('mythic')));
      const back=world?[Object.assign(button('pick more',[el('span','','‹ '+t('shopWorlds'))],()=>{page=Math.floor(WORLDS.findIndex(w=>w.key===world)/(WORLDS.length>cap?cap-1:99));world='';trying=null;me.wear(fit(look));fill()}),many?{}:{style:'grid-area:'+cap/4+'/4'})]:[]; // in the corner where More is, so the pieces keep their places
      grid.replaceChildren(...back,...shown.map(u=>{
        if(world===''){ // one of the ten worlds: the whole costume
          const l=worldOf(u.key),n=l.filter(has).length,b=button('pick costume'+(n===6?' owned':''),'',()=>{looked('world '+u.key);world=u.key;page=null;dress();fill();me.play('victory')}),c=el('canvas','hero');heroPaint(c,fit({...costume(u.key),pet:'none'}),{},'gear');heroTrim(c);c.setAttribute('aria-hidden','true');
          b.append(c,nameSpan(u.name[lang]),n<6&&need(u.key)?el('small','how',icon('lock'),t('shopWinter',{n:need(u.key)})):el('small',n===6?'have':'how',t('shopOf',{n})));if(unopened(u.key))b.append(newTag(before.has('worlds')));return b}
        const part=LOOK_PARTS.find(p=>p.key===u.part);
        const mine=has(u),on=trying===u,b=button('pick'+(on?' on':'')+(mine?' owned':'')+(u.by[0]==='gold'?'':' earn')+(u.rare&&!u.myth?' rare':''),'',()=>{looked('tried '+id(u));trying=on?null:u;dress();fill()});
        const c=el('canvas','hero');heroPaint(c,fit({...look,[u.part]:u.key}),{},part.thumb);c.setAttribute('aria-hidden','true');
        const tag=mine?el('small','have',t(wearing(u)?'shopWearing':'shopHave')):need(u.world)?el('small','how',icon('lock'),t('shopWinter',{n:need(u.world)})):u.by[0]==='gold'?el('small','cost',icon('gold'),brief(price(u))):el('small','how',howTo(u));
        b.append(c,nameSpan(u.name[lang]),tag);myth(b,u.myth);if(u.rare&&!u.myth)b.append(el('i','rare-tag','★'),el('i','rare-shine'));if(u.rare)b.setAttribute('aria-label',t(u.myth?'shopMyth':'shopRare')+': '+u.name[lang]);if(untried(u))b.append(newTag(before.has(id(u))));b.setAttribute('aria-pressed',on);return b}),
        ...(many?[Object.assign(button('pick more',[el('b','',(page+1)+' / '+pages),el('span','',t('more')),all.some(u=>!shown.includes(u)&&(world===''?unopened(u.key):untried(u)))&&newTag(world===''||!all.some(isNew))].filter(Boolean),()=>{page++;fill()}),{style:'grid-area:'+cap/4+'/4'})]:[]));
      // the big button: buy what is tried on, wear it, or go home
      const u=trying,gold=load().gold;let main;note.textContent='';note.className='shop-note';
      if(!u&&world){const l=worldOf(world);note.textContent=t('shopPieceHint');if(l.every(has)&&!l.every(wearing)){note.textContent='';main=button('main',t('shopWearAll'),()=>{look=costume(world);keepLook(look);sync(true,true);Sound.play('gear');me.wear(fit(look));me.play('victory');fill()})}else main=button('main',t('shopDone'),()=>show(home));if(!l.every(has)&&need(world))note.textContent=t(need(world)>1?'shopOpens':'shopOpens1',{n:need(world)})}
      else if(!u){if(world==='')note.textContent=t('shopWorldHint');else if(mythic)note.textContent=t(tab==='hat'||tab==='face'?'shopPieceHint':'shopMythHint');main=button('main',t('shopDone'),()=>show(home))}
      else if(has(u))main=wearing(u)?button('main',t('shopDone'),()=>show(home)):button('main',t('shopWear',{x:u.name[lang]}),()=>{look={...look,[u.part]:u.key};keepLook(look);sync(true,true);me.wear(fit(look));me.play('victory');fill()});
      else if(u.by[0]!=='gold'){main=button('main',t('shopEarn'),()=>{});main.disabled=true;note.textContent=t('shopHow',{x:howTo(u)})}
      else if(need(u.world)){const n=need(u.world);main=button('main buy-btn lock-btn',[icon('lock'),el('span','',t(n>1?'shopOpens':'shopOpens1',{n}))],()=>{});main.disabled=true;note.textContent=winters()?t('winterNth',{n:winters()}):t('shopWinterHow',{n:PracticeCore.WINTER_FROM})}
      else{const c=price(u);main=button('main buy-btn',[icon('gold'),el('span','',t('shopBuy',{n:fmt(c)}))],()=>{
          if(!put(v=>PracticeCore.buyWear(v,u.part+':'+u.key,u.by[1],teacher()?0:needWinter(u.world,0)))){Sound.play('wrong');return fill()}
          look={...look,[u.part]:u.key};keepLook(look);sync(true,true);Sound.play('buy');me.wear(fit(look));me.play('victory');fill();note.textContent=t('shopGot',{x:u.name[lang]});note.className='shop-note good'});
        if(gold<c){main.disabled=true;note.textContent=t('shopPoor',{n:fmt(c-gold)})}}
      // a pet: what it does in a fight. The note keeps room for two lines wherever a pet can be tried on, so nothing moves
      note.classList.toggle('two',!!world||world===null&&tab==='pet');if(u&&u.part==='pet'){const rest=note.textContent;note.replaceChildren(el('b','petdo',petDoes(u.key,lang)),...(rest?[el('br',''),rest]:[]))}else if(!u&&world===null&&tab==='pet'&&!mythic)note.textContent=t('petOne');
      act.replaceChildren(note,main);
    }
    fill();new ResizeObserver(()=>{const c=cells();if(c!==cap){cap=c;page=null;fill()}}).observe(grid);
    return el('div','creator card wear-shop',spot('SHOP',me,coins,worlds,myths,button('plain small-btn',t('shopBack'),()=>show(home))),el('div','',pop('h1','',t('shop')),tabs,grid,act));
  }

  // evolving (js/wear/evolve.js): a piece the student already has gets a gold trim, then a glow, then a living aura. Everything is tried on first;
  // only the big button spends gold. The great prizes that are drawn live stay as they are, and so do ordinary faces and pets. Mythic pieces have
  // steps of their own (js/wear/myth-awake.js): awakened colours, then a final form with companions and a new attack (js/wear/myth-blows.js).
  function evolve(tab='outfit',pick=null,step=null){const leave=()=>show(home);
    {const{date}=now();if(quizFirst(date,Store.quiz(num,date)))return home()}
    const P=PracticeCore,load=()=>P.load(Store.get('prac.'+num)),put=f=>{const v=load(),r=f(v);v.at=Date.now();Store.set('prac.'+num,v);Practice.reset();return r};
    let look=myLook(),page=null,cap=8;const me=heroCanvas(look,'big-hero'),tabs=el('div','tabs'),grid=el('div','grid'),act=el('div','shop-act'),steps=el('div','evo-steps'),purse=el('b',''),note=el('p','shop-note'),fmt=n=>n.toLocaleString(),brief=n=>n<2e6?fmt(n):P.short(n),great=k=>typeof MythAwake!=='undefined'?MythAwake.of(k):null;
    const sizeOf=(p,k)=>{const u=UNLOCKS.find(u=>u.part===p&&u.key===k);return u&&u.by[0]==='gold'?u.by[1]:0},can=(p,k)=>k!=='none'&&(!!great(k)||!LEGENDS[k]&&p!=='pet'&&p!=='face');
    const own=p=>{const got=progress();return LOOK_PARTS.find(x=>x.key===p).list.filter(k=>can(p,k)&&(teacher()||!lockOn(p,k,got))).sort((a,b)=>sizeOf(p,b)-sizeOf(p,a))}; // the dearest first
    const code=(l,p,n)=>{const e=(l.evo||'').replace(new RegExp(p[0]+'\\d'),'')+(n?p[0]+n:'');const o={...l};delete o.evo;return e?{...o,evo:e}:o}; // the look l with its piece p at step n
    const cells=()=>{const g=getComputedStyle(grid),rh=parseFloat(g.gridAutoRows),gap=parseFloat(g.rowGap)||0,h=grid.clientHeight;return h&&rh?Math.max(1,Math.floor((h+gap+1)/(rh+gap)))*4:cap};
    // a short fight over the picture shows what the final form does: a quick attack, then the great one of a right answer. A tap ends it
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches,see=button('plain small-btn evo-see',t('evoSee'),()=>show_?stopFight():fight());let tried=look,show_=null;
    function stopFight(){if(show_){clearTimeout(show_.timer);show_.box.remove();show_=null;me.classList.remove('away')}}
    function fight(){stopFight();const box=el('canvas','evo-fight'),g=box.getContext('2d'),ev=[[8,'hero','attack'],[13,'mon','hurt'],[32,'hero','word'],[42,'mon','hurt']],look=tried,ink={};box.width=ST_W;box.height=ST_H;box.setAttribute('aria-hidden','true');box.addEventListener('click',stopFight);
      const img=g.createImageData(ST_W,ST_H),px=new Uint32Array(img.data.buffer),num=c=>ink[c]||(ink[c]=(0xff000000|parseInt(c.slice(5,7)+c.slice(3,5)+c.slice(1,3),16))>>>0),me_=show_={box,timer:0};let k=0;me.classList.add('away');me.parentNode.append(box);
      const tick=()=>{if(show_!==me_)return;if(!box.isConnected||k>84)return stopFight();const at=performance.now(),q=Stage.frame({area:1,wait:1,events:ev.filter(e=>e[0]<=k)},k,look,'snowball');for(let y=0,i=0;y<ST_H;y++)for(let x=0;x<ST_W;x++)px[i++]=num(q[y][x]||'#000000');g.putImageData(img,0,0);if(k===13||k===42)Sound.play('hit');k++;me_.timer=setTimeout(tick,Math.max(4,50-(performance.now()-at)))};tick()}
    function fill(){
      const s=load(),all=own(tab);if(!pick||!all.includes(pick))pick=all.includes(look[tab])?look[tab]:all[0]||null;
      const id=tab+':'+pick,lv=pick?P.evoLevel(s,id):0;if(step===null)step=Math.min(P.EVO.max,lv+1);view=()=>evolve(tab,pick,step);purse.textContent=s.gold<1e9?fmt(s.gold):P.short(s.gold);stopFight();
      tabs.replaceChildren(...P.EVO.parts.map(k=>{const b=button('tab'+(k===tab?' on':''),t('part_'+k),()=>{tab=k;page=pick=step=null;fill()});b.setAttribute('aria-pressed',k===tab);return b}));
      const many=all.length>cap,per=cap-1,pages=many?Math.ceil(all.length/per):1;if(page===null)page=many?Math.floor(Math.max(0,all.indexOf(pick))/per):0;page%=pages;
      const part=LOOK_PARTS.find(p=>p.key===tab);grid.className='grid shop-grid '+part.thumb;
      grid.replaceChildren(...(many?all.slice(page*per,page*per+per):all).map(k=>{const n=P.evoLevel(s,tab+':'+k),b=button('pick'+(k===pick?' on':'')+(n===P.EVO.max?' rare':''),'',()=>{pick=k;step=null;Sound.play('tick');fill()}),c=el('canvas','hero');heroPaint(c,fit({...look,[tab]:k}),{},part.thumb);c.setAttribute('aria-hidden','true');
          b.append(c,nameSpan(LOOK_NAMES[tab][k][lang]),el('small','pips',[1,2,3].map(i=>el('i',i<=n?'got':''))));b.setAttribute('aria-label',LOOK_NAMES[tab][k][lang]+', '+t('evoLevel',{n}));b.setAttribute('aria-pressed',k===pick);if(great(k)){const u=UNLOCKS.find(u=>u.part===tab&&u.key===k);myth(b,n>1?great(k).light[1]:u&&u.myth)}return b}),
        ...(many?[Object.assign(button('pick more',[el('b','',(page+1)+' / '+pages),el('span','',t('more'))],()=>{page++;fill()}),{style:'grid-area:'+cap/4+'/4'})]:[]));
      if(!pick){see.hidden=true;steps.replaceChildren();note.textContent=t('evoNone_'+tab);act.replaceChildren(steps,note,button('main',t('shopDone'),leave));return}
      const size=sizeOf(tab,pick),worn=look[tab]===pick,shows=P.evoShown(s,id),G=great(pick),name=n=>t((G&&n>1?'evoM_':'evo_')+n);tried=code({...fit({...look,[tab]:pick})},tab,step);me.wear(tried);
      see.hidden=!G||step<3||still||!MythBlows.of(tried);steps.classList.toggle('myth',!!G);if(G){steps.style.setProperty('--glow',G.light[1]);steps.style.setProperty('--haze',G.light[1]+'66')}
      steps.replaceChildren(...[0,1,2,3].map(n=>{const b=button('evo-step s'+n+(n===step?' on':'')+(n<=lv?' got':''),[el('b','',name(n)),n<=lv?el('small','have',t(n===shows&&worn?'shopWearing':n?'shopHave':'evoFree')):el('small','cost',icon('gold'),brief(P.evoPrice(size,n)))],()=>{step=n;Sound.play('tick');fill()});b.setAttribute('aria-pressed',n===step);return b}));
      let main;note.className='shop-note';note.textContent=t(G&&step?'evoMDoes_'+step+(step>2?tab==='weapon'?'w':tab==='pet'?'p':'':''):'evoDoes_'+step);
      if(step<=lv)main=worn&&shows===step?button('main',t('shopDone'),leave):button('main',t('evoShow'),()=>{put(v=>P.showEvo(v,id,step));look=fit({...look,[tab]:pick});keepLook(look);sync(true,true);Sound.play('gear');me.play('victory');fill()});
      else{const c=P.evoPrice(size,step);main=button('main buy-btn',[icon('gold'),el('span','',t('evoBuy',{n:c<1e9?fmt(c):P.short(c)}))],()=>{
          if(!put(v=>P.buyEvo(v,id,size,!!G))){Sound.play('wrong');return fill()}
          look=fit({...look,[tab]:pick});keepLook(look);sync(true,true);Sound.play('level');me.play('victory');const got=step;step=got;fill();note.textContent=t('evoGot',{x:LOOK_NAMES[tab][pick][lang]});note.className='shop-note good';
          if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const f=el('i','evo-flash');me.parentNode.append(f);setTimeout(()=>f.remove(),900);if(G&&got>2&&tab==='weapon')setTimeout(()=>{if(me.isConnected&&!see.hidden)fight()},1000)}});
        if(step>lv+1){main.disabled=true;note.textContent=t('evoFirst',{x:name(lv+1)})}else if(s.gold<c){main.disabled=true;note.textContent=t('shopPoor',{n:c-s.gold<1e9?fmt(c-s.gold):P.short(c-s.gold)})}}
      act.replaceChildren(steps,note,main);
    }
    fill();new ResizeObserver(()=>{const c=cells();if(c!==cap){cap=c;page=null;fill()}}).observe(grid);
    return el('div','creator card wear-shop evolve',spot('EVOLVE',me,el('span','coins shop-gold',icon('gold'),purse),see,button('plain small-btn',t('shopBack'),leave)),el('div','',pop('h1','',t('evolve')),tabs,grid,act));
  }
  // the class castle (js/castle.js) opens over the home screen or the village
  const castleOpen=(done,cls)=>{const n=num,mine=cls||raidClass();setTimeout(()=>castleTour(n),900);return Castle.open({help:teacher()?null:helpBtn(()=>castleTour(n,true)),el,button,t,lang,num,cls:mine,year:cls||!teacher()?mine[0]:'',load:()=>PracticeCore.load(Store.get('prac.'+num)),put:f=>{const v=PracticeCore.load(Store.get('prac.'+num)),r=f(v);v.at=Date.now();Store.set('prac.'+num,v);Practice.reset();return r},sync,done})};

  const chevrons=()=>{const c=el('span','go',el('i'),el('i'),el('i'));c.setAttribute('aria-hidden','true');return c};
  // the student's own card: face, number, level and gold
  function badge(){
    const s=PracticeCore.load(Store.get('prac.'+num)),face=el('canvas','hero head');heroPaint(face,myLook(),{},'hat');face.setAttribute('aria-hidden','true');
    const xp=el('i');xp.style.width=Math.round(100*Math.min(1,s.xp/PracticeCore.need(s.level)))+'%';
    return el('div','badge',el('div','face',face),el('div','who',el('b','plate'+(staff()?' sensei':''),asYear()?t('asPlate',{n:asYear()}):nameOf(num)),el('div','level',el('span','',t('level',{n:s.level})),el('div','bar xp',xp)),el('span','coins',icon('gold'),PracticeCore.short(s.gold))),
      asYear()?button('mini',t('asBack'),()=>viewAs(0)):button('mini',t('change'),()=>{Store.set('pin.'+num,null);num='';Store.set('num','');show(signIn)}));
  }
  const big=(name,label,small,fn)=>button('main',[icon(name),el('span','words',label,el('small','',small)),chevrons()],fn),tile=(name,label,fn,small)=>button('row',[icon(name),el('span','',label),small&&el('small','',small)],fn);
  function home(cheer){
    // a teacher's test quiz from before the first day was saved under that day (12/25 at first, now 12/22): a day still to come cannot be done, so forget it
    if(staff())for(const d of C.days)if(d>now().date&&Store.quiz(num,d))Store.saveQuiz(num,d,null);
    const{date}=now(),q=Store.quiz(num,date),pr=rangeText(rangeOf(num,date)),two=second();let msg,go=null,seen=null;
    if(two)msg='freePlay'; // second-years have no quiz: practice is the big button, and there are no quiz days to show
    else if(date<C.FIRST)msg='before';
    else if(date>C.LAST)msg='after';
    else if(q&&q.elsewhere)msg=q.fin?'doneElse':'elsewhere';
    else if(q&&q.done){msg='doneToday';seen=tile('answers',t('tileAnswers'),()=>show(result,date));seen.setAttribute('aria-label',t('review'))}
    else{msg='about';go=big('scroll',t(q?'cont':'start'),t('short'),()=>q?show(question,date):show(ready))}
    // on a phone only the week around today shows; "All days" opens the rest (a computer shows all 20 in one row)
    const at=Math.max(0,C.days.indexOf(date)>=0?C.days.indexOf(date):date>C.LAST?C.days.length-1:0),from=Math.max(0,Math.min(at-3,C.days.length-7));
    // a finished day opens its answers (once today's quiz is done, like everything else); a message takes the place of the line above the days
    const tapped=d=>{const r=Store.quiz(num,d),[,m,dd]=d.split('-');if(r&&r.qs&&r.qs.length&&r.done&&!quizFirst(date,q)){Store.set('sawdays.'+num,1);return show(result,d)}
      const s=root.querySelector('.ribbon'),l=s.querySelector('.dayhead small');l.textContent=t(quizFirst(date,q)?'dayLocked':'dayElse',{d:+m+'/'+ +dd});s.classList.add('says');Sound.play('tick');clearTimeout(tapped.t);tapped.t=setTimeout(()=>{s.classList.remove('says');l.textContent=dayLine()},4000)};
    const doneOn=d=>(r=>r&&(r.done||r.fin))(Store.quiz(num,d)),dayLine=()=>newDays()?t('dayTap'):t('daysDone',{n:C.days.filter(doneOn).length,m:C.days.length});
    const strip=!two&&el('div','days',C.days.map((d,i)=>{
      const r=Store.quiz(num,d),[,m,dd]=d.split('-');
      const kids=[el('span','',el('i','',+m+'/'),+dd),el('b','',r&&(r.done||r.fin)?[Scene.star(true,''),el('span','',r.done?r.score:'')]:r?'…':'')];
      const cls='day'+(i<from||i>=from+7?' far':'')+(d===date?' now':'')+(r&&(r.done||r.fin)?' done':'')+(d===C.FIRST||+dd===1?' month':'');
      if(!doneOn(d))return el('div',cls,...kids);const b=button(cls,kids,()=>tapped(d));b.setAttribute('aria-label',t('quizOf',{d:+m+'/'+ +dd}));return b;
    }));
    const me=heroCanvas(myLook(),'big-hero',cheer===true&&'victory');if(cheer===true)view=()=>home();
    const ps=myPrac(),was=JSON.stringify(ps.quest),Q=questFor(ps,date),boss=Raid.state(num,ps,raidClass()),winters=Raid.counts(num);if(q&&(q.done||q.fin))PracticeCore.questAdd(ps,'quiz'); // a quiz finished on another device counts too
    if(JSON.stringify(ps.quest)!==was)Store.set('prac.'+num,ps);
    const n0=num,seen0=raidSays(boss),fresher=news=>{if(news&&num===n0&&last===home&&!Tour.active()&&root.querySelector('.home')&&(seen0!==raidSays(Raid.state(num,myPrac(),raidClass()))||winters!==Raid.counts(num))){draw();setTimeout(()=>{if(last===home&&num===n0)tour(false)},900)}};Board.get(num).then(fresher);Raid.get(num).then(fresher); // New Winter's button needs the leaderboard, the class boss's the class's damage
    const qn=Q.list.filter(x=>x[2]).length,questChip=button('mini questbtn'+(qn===3?' all':''),[icon(qn===3?'star':'scroll'),el('span','',t('questsN',{n:qn}))],()=>show(questList));questChip.dataset.tour='quests';
    // a missed quiz day (or one started and never finished) can be taken later; the Sheet marks it as a make-up
    const md=d=>{const[,m,dd]=d.split('-');return +m+'/'+ +dd},missed=two||teacher()?[]:C.days.filter(d=>d<date&&(r=>!r||!r.done&&!r.elsewhere&&!r.fin)(Store.quiz(num,d)));
    const late=missed.length>0&&!quizFirst(date,q)&&button('plain makeup',[icon('calendar'),el('span','',t(Store.quiz(num,missed[0])?'makeupCont':'makeup',{d:md(missed[0])})),missed.length>1&&el('small','',t('makeupN',{n:missed.length}))],()=>startMakeup(missed[0]));
    if(late)late.dataset.tour='makeup';const note=notice&&pop('p','bad',t(notice));notice='';
    // on a quiz day everything else waits until today's quiz is done (not for teachers)
    const locked=quizFirst(date,q),shut=b=>{if(locked){b.disabled=true;b.classList.add('locked');const i=b.querySelector('.icon');if(i)i.replaceWith(icon('lock'));const sm=b.querySelector(':scope>small');if(sm)sm.remove()}return b};
    // the big button is what to do now: the quiz first, then practice
    let soon=null;if(go){go.dataset.tour='quiz';soon=shut(tile('atk',t('practice'),practise,pr));soon.dataset.tour='practice'}else{const p=big('atk',t('practice'),t(two?'practiceRange':'practiceWords',{r:pr.replace('–','\u2060–\u2060')}),practise),more=[(winters||ps.winter.n)&&Winter.open(ps)&&winterButton(ps)].filter(Boolean);p.dataset.tour='practice';go=more.length?el('div','gorow g'+more.length,p,...more):p}
    const mark=(b,k)=>{b.dataset.tour=k;return b},fresh=k=>!locked&&!(Store.get(k+num)||[]).includes(k==='sawshop.'?NEWSHOP:NEWEST)&&el('b','newtag',t('newTag')); // until the shop (or the square, for the rooms) has been opened once since the newest things came
    // Evolve and the class castle sit with My look in the tiles, in the same place on every device
    const toEvolve=()=>show(evolve),toCastle=()=>castleOpen(()=>{if(last===home&&root.querySelector('.home'))draw()}),hasCastle=()=>!!Castle.state(num,myPrac(),raidClass()),castle0=hasCastle();
    if(!castle0)Castle.get(num).then(()=>{if(num===n0&&last===home&&!Tour.active()&&root.querySelector('.home')&&hasCastle())draw()});
    const more2=(ic,text,fn)=>{const b=shut(tile(ic,text,fn));b.classList.add('hometile');return b};
    return el('div','home',spot('WINTER',me,el('div','chips',el('div','chiptop',onlineChip(),mailChip()),questChip),el('div','goes',shut(button('sqgo shopgo',[icon('bag'),el('span','',t('shop')),fresh('sawshop.')].filter(Boolean),()=>show(shop))),shut(button('sqgo',[icon('home'),el('span','',t('squareGo')),fresh('sawroom.')].filter(Boolean),square)))),badge(),
      el('div','menu',note,teacher()?button('mini teach',t('teachTools'),()=>show(teach)):locked&&msg==='about'?el('p','tag lock',t('quizFirst')):msg!=='about'&&el('p','tag',t(msg,{s:q&&q.score,r:pr})),go,el('div','raidrow'+(late?' two':''),!raidOpen()||!boss?raidWaits():shut(raidButton(boss)),late),
        el('div','tiles',soon||seen,
          mark(shut(tile('trophy',t('tileRanks'),()=>{Board.open(()=>{if(root.querySelector('.board'))draw()},num);show(board)})),'ranks'),
          mark(shut(tile('book',t('tileWords'),()=>show(book))),'words'),
          mark(shut(tile('shirt',t('tileDress'),()=>show(creator,myLook(),'style'))),'dress'),more2('evolve',t('evolve'),toEvolve),castle0&&more2('castle',t('castleTile'),toCastle))),
      strip&&(()=>{const sec=el('section','ribbon card'),
        more=button('mini more',t('allDays'),()=>{const all=sec.classList.toggle('all');more.textContent=t(all?'lessDays':'allDays')});
        sec.append(el('div','dayhead',el('h2','',t('days')),el('small','',dayLine()),more),strip);
        if(newDays()){sec.classList.add('fresh');sec.append(el('b','newtag',t('newTag')))}return sec})()); // flashes until a day has been opened
  }

  // under the big button: the class boss (its name and health, a mark when a chest waits). Beside practice: New Winter
  const isPupil=()=>/^[12][1-3]\d\d$/.test(num)&&!C.isTest(num),raidClass=()=>isPupil()?num.slice(0,2):second()?'21':'11'; // a teacher starts at the first class and can look at every class
  const raidLeft=b=>Math.max(.1,Math.round(1000*b.left/b.hp)/10),raidSays=b=>b?[b.n,raidLeft(b),b.open,raidOver()].join():'';
  function raidButton(b){const hp=el('i','');hp.style.width=Math.round(100*b.left/b.hp)+'%';const k=button('main raidgo',[icon('raid'),el('span','words',t('raid'),raidOver()?el('small','',t('raidEnded',{n:b.n})):el('small','',t('raidShort',{n:b.n+1,p:raidLeft(b)}),el('span','rhp',hp)))],()=>practise(null,true));k.dataset.tour='raid';if(b.open&&isPupil())k.append(el('b','newtag',t('raidReady')));return k}
  // before it opens: the same button, locked, with the time left. A tap says when that is, and a hint pops up over it for a moment (.raidhint: it lies over the screen and moves nothing). When the time comes it asks the Sheet for the class's
  // damage and becomes the open button. Everybody's countdown ends at once, so each one waits a moment of its own first: the Sheet is not asked by all together
  const timeLeft=ms=>{const s=Math.ceil(ms/1e3),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60,p=v=>String(v).padStart(2,'0');return d?t('leftDays',{d,h,m:p(m),s:p(s%60)}):h?t('leftHours',{h,m:p(m),s:p(s%60)}):t('leftMinutes',{m,s:p(s%60)})};
  let raidTold=0; // until when the hint stays: kept here, so it is still there when the Sheet answers and the home screen is drawn again
  function raidWaits(){let next=0,pop=null,was=raidOpen();const n0=num,time=el('small',''),k=button('main raidgo soon',[icon('lock'),el('span','words',t('raid'),time)],()=>{if(raidOpen())return;raidTold=Date.now()+6000;Sound.play('tick');put()});k.setAttribute('aria-disabled','true');
    const put=()=>{const hint=!raidOpen()&&Date.now()<raidTold,v=raidOpen()?t('raidWait'):hint?t('raidWhen'):t('raidIn',{t:timeLeft(RAID_OPENS-Date.now())});if(time.textContent!==v)time.textContent=v;
      if(hint&&!pop&&k.parentNode){pop=el('p','raidhint',t('raidHint'));pop.setAttribute('role','status');k.parentNode.append(pop)}else if(pop&&!hint){pop.remove();pop=null}};put();setTimeout(put);
    const timer=setInterval(()=>{if(!k.isConnected)return clearInterval(timer);put();if(!raidOpen()||Date.now()<next)return;if(!was){was=true;next=Date.now()+Math.random()*1e4;return}
      next=Date.now()+1e4;Raid.get(n0).then(()=>{if(k.isConnected&&num===n0&&!Tour.active()&&Raid.state(n0,myPrac(),raidClass())){clearInterval(timer);draw()}})},250);return k}
  function winterButton(s){const k=button('main wintergo',[icon('frost'),el('span','words',t('newWinter'),el('small','',t('crystalN',{n:s.winter.ice})))],()=>show(winter));k.dataset.tour='winter';if(Winter.canBuy(s))k.append(el('b','newtag','!'));return k}
  function winter(tab){
    const early=()=>{const{date}=now();return quizFirst(date,Store.quiz(num,date))};if(early())return home();
    const load=()=>PracticeCore.load(Store.get('prac.'+num)),put=f=>{if(early()){show(home);return 0} /* the day changed while this was open: today's quiz comes first */
      const v=load(),r=f(v);v.at=Date.now();Store.set('prac.'+num,v);Practice.reset();return r};
    return Winter.view({quiz:!second(),el,button,t,lang,spot,hero:heroCanvas(myLook(),'big-hero'),load,put,tab,to:k=>{view=()=>winter(k)},leave:()=>show(home),
      started:ice=>{sync(true,true);Sound.play('win');practise();const P=Practice.peek();if(P)P.news.push(['winterBegan',{n:ice}],...(w=>w.length?[['worldsOpen',{x:[0,1].map(i=>w.map(x=>x.name[i]).join(i?'、':', '))}]]:[])(WORLDS.filter(w=>w.winter===P.s.winter.n)),['newArea',{x:TEXT['area_'+PracticeCore.areaOf(1,k=>!!MONSTERS[k],P.s.winter.n)]}])}});
  }

  // practice keeps to the next quiz's words (see QuizCore.practiceRange)
  // (second-years, who have no quiz, practise QuizCore.SECOND_WORDS)
  const rangeOf=(n,date)=>(n===num?second():C.isSecond(n))?C.SECOND_WORDS:C.practiceRange(date,Store.quiz(n,date));
  const rangeText=r=>r[0]+'–'+r[1],quizFirst=(date,q)=>!teacher()&&!second()&&date>=C.FIRST&&date<=C.LAST&&!(q&&(q.done||q.fin));
  // daily quests (PracticeCore.questDay): on a quiz day a first-year's first quest is the quiz. Kept in the practice save
  const questFor=(s,date)=>{const Q=PracticeCore.questDay(s,date,num,!teacher()&&!second()&&date>=C.FIRST&&date<=C.LAST),[a,b]=rangeOf(num,date);PracticeCore.questFix(s,WORDS.filter(w=>w.n>=a&&w.n<=b||!second()&&s.old&&w.n<a&&w.n>=C.RANGES[0][0]));return Q},myPrac=()=>{const P=Practice.peek();return P&&P.num===num?P.s:PracticeCore.load(Store.get('prac.'+num))};
  // only: a list of word numbers to practise instead of the next quiz's words (the words a student got wrong)
  // raid: the class boss instead of monsters
  const practise=(only,raid)=>{const{date}=now();if(quizFirst(date,Store.quiz(num,date)))return show(home);const[a,b]=rangeOf(num,date),mine=Array.isArray(only)&&only.length?new Set(only):null;
    Practice.open(num,myLook(),second()?null:progress().quizzes,mine?WORDS.filter(w=>mine.has(w.n)):WORDS.filter(w=>w.n>=a&&w.n<=b),mine?mine.size:0,{older:second()?[]:WORDS.filter(w=>w.n>=C.RANGES[0][0]&&w.n<a),whole:second()||a===C.RANGES[0][0]&&b===C.RANGES[C.RANGES.length-1][1],always:!second()&&a===C.RANGES[0][0]&&b===C.RANGES[C.RANGES.length-1][1],raid:raid===true&&raidOpen(),cls:raidClass()});questFor(Practice.peek().s,date);
    // the class castle's bonus: on in practice, never in the raid. A new step is announced once
    const me=num,castled=()=>{const v=Practice.peek();if(!v||v.num!==me||num!==me)return;const q=!v.raid&&isPupil()&&Castle.state(me,v.s,me.slice(0,2)),n=q?q.n:0,told=Store.get('castleTold.'+me)||0;PracticeCore.wearCastle(v.s,n);
      if(n>told){Store.set('castleTold.'+me,n);const l=told?PracticeCore.castleNew(n):Object.entries(PracticeCore.castleGives(n));v.news.push(l.length>3?['castleHelpsAll',{n:l.length}]:['castleHelps',{x:[0,1].map(L=>Castle.says(l,L))}])}};castled();
    Castle.get(me,6e5).then(r=>r&&castled());show(practice)};
  // ---- the village square: meeting others live through Firebase (js/live.js). Its files load the first time it is opened.
  // Only the nickname, look, mastered words and stage go out, never the student number. Gold is practice gold; nickname and room
  // are kept in the practice save (sq), so they follow the student to other devices.
  const SQ_JS=['live','square-art','sled','square','lobby','snowfight','tug','room-more','room/patterns','room/furniture','room/decor','room/patterns2','room/rugs2','room/furniture2','room/lights2','room/decor2','room/wallart2','room/patterns3','room/rugs3','room/furniture3','room/lights3','room/decor3','room/wallart3','room/hang','room/small','room/air','room/set-dream','room/set-circus','room/set-cyber','room/set-ryugu','room/set-moon','room/set-guard','room/set-garden','room/set-matsuri','room/set-kitchen','room/set-mine','room/set-ink','home','reversi','fishing'];let sqReady=null,sqOpen=false,sqYear=1;
  function squareFiles(){
    const add=(tag,o)=>new Promise((ok,no)=>{const e=Object.assign(document.createElement(tag),o);e.onload=ok;e.onerror=no;document.head.append(e)});
    return sqReady||(sqReady=(async()=>{if(typeof Live!=='undefined')SQ_JS.splice(0,SQ_JS.length,...SQ_JS.filter(f=>f!=='live')); /* the raid has loaded it already (index.html) */ for(const f of SQ_JS)document.head.append(Object.assign(document.createElement('link'),{rel:'preload',as:'script',href:'js/'+f+'.js'})); // all on their way at once; they still run in order
      await add('link',{rel:'stylesheet',href:'css/square.css'});for(const f of SQ_JS)await add('script',{src:'js/'+f+'.js'})})().catch(e=>{sqReady=null;throw e}));
  }
  async function square(){
    {const{date}=now();if(quizFirst(date,Store.quiz(num,date)))return show(home)}
    if(sqOpen)return;sqOpen=true;const n=num,b=root.querySelector('.sqgo');if(b){b.disabled=true;b.classList.add('wait')}
    let ok=false;try{await squareFiles();ok=await Live.online()}catch(e){ok=false}
    if(b){b.disabled=false;b.classList.remove('wait')}
    if(last!==home||document.querySelector('.castle-host')){sqOpen=false;return} // they went somewhere else while the village was loading: leave them there
    if(!ok||num!==n){sqOpen=false;if(num===n&&root.querySelector('.home'))root.querySelector('.menu').prepend(pop('p','bad',t('squareOff')));return}
    Store.set('sawroom.'+n,[...new Set([...Store.get('sawroom.'+n)||[],NEWEST])]);
    const box=el('div','sq-host'),load=()=>PracticeCore.load(Store.get('prac.'+n)),put=f=>{const v=load();f(v);v.at=Date.now();Store.set('prac.'+n,v);Practice.reset()};
    const keep=o=>put(v=>{v.sq={...v.sq,...o,at:Date.now()}}),first=load().sq;
    const room={data:{own:Array.isArray(first.own)?first.own.slice():[],use:HomeCore.tidy(first.use)},save(){keep({own:room.data.own.slice(),use:{...room.data.use}})},saw:()=>Store.get('sawroom.'+n)||[],see:l=>Store.set('sawroom.'+n,[...new Set([...l,NEWEST])]),
      winters:()=>teacher()?Infinity:load().winter.n, // some worlds open after a number of New Winters
      pets:()=>UNLOCKS.filter(u=>u.part==='pet'&&(teacher()||!lockOn('pet',u.key,progress()))).map(u=>u.key), // the pets from the shop can live in the room
     
      purse:{gold:()=>load().gold,spend:x=>put(v=>{const c=Math.min(v.gold,x);v.gold-=c;v.spent+=c}),earn:x=>put(v=>{v.gold+=x})}};
    // the words of the student's next quiz, the same as practice
    const[lo,hi]=rangeOf(n,now().date),pool=WORDS.filter(w=>w.n>=lo&&w.n<=hi);
    const me=()=>{const v=load();return{id:'me',look:myLook(),nick:v.sq.nick,words:PracticeCore.mastered(v),stage:Math.max(v.top,v.stage)}};
    const out=()=>{if(!sqOpen)return;sqOpen=false;box.remove();root.hidden=false;sync(true,true);show(home)};
    // the key that makes a nickname this student's on every device (see Live.claim); made once and saved with practice
    if(!load().sq.key){keep({key:[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('')});sync(true,true)}
    const nickKey=k=>Array.isArray(k)?k.join('-'):'';
    const pick=()=>Square.choose(box,{look:myLook(),lang,nick:load().sq.nick||null,leave:out,check:k=>Live.claim(nickKey(k),load().sq.key,nickKey(load().sq.nick)),done:k=>{keep({nick:k});rooms()}});
    // each year has its own four rooms (square-snow… for first-years, square2-snow… for second-years), so the years never meet;
    // a teacher chooses which year's rooms to go into
    const at=()=>(teacher()?sqYear:year())===2?'square2-':'square-';
    // the class's castle on the hill; a teacher sees the first class of the year whose rooms they are in
    let castleSeen=null;const hill=()=>teacher()?(sqYear===2?'21':'11'):raidClass(),seeCastle=()=>{const c=hill(),q=Castle.state(n,load(),c);castleSeen=q&&{n:q.n,cls:+c[1]}};
    const rooms=()=>Square.rooms(box,{lang,watch:key=>Live.cloud(at()+key,{quiet:true}),leave:pick,years:teacher()?{now:sqYear,pick:y=>{sqYear=y;rooms()}}:null,
      done:r=>{Square.open(box,{me:me(),people:[],lang,room:r,home:room,live:Live.cloud(at()+ROOMS[r].key),words:pool,castle:{now:()=>castleSeen,open:done=>castleOpen(()=>{seeCastle();done()},hill())},leave:rooms});seeCastle();Castle.get(n).then(seeCastle);squareTour(n)}});
    document.body.append(box);root.hidden=true;pick();
  }
  const practice=()=>Practice.view({el,button,t,lang,meanings,pop,leave:()=>show(home),all:()=>practise(),older:olderTour,golden:goldenTour,guide:()=>tour(false),timeLeft,today:()=>now().date,raidAgain:()=>practise(null,true),sync:keep=>sync(keep),wear:(part,key)=>keepLook({...myLook(),[part]:key}),teacher:!isPupil()});
  // the words met in practice: the last 50, the most missed and the mastered ones, in pages that fit the screen
  function book(tab='recent'){
    const s=PracticeCore.load(Store.get('prac.'+num)),all=new Map();
    for(const[n,w]of Object.entries(s.words))if(word.has(+n)&&Array.isArray(w))all.set(+n,{n:+n,gold:PracticeCore.checks(s,+n),stars:w[0]||0,at:w[1]||0,miss:w[2]||0});
    const lists={recent:s.seen.slice().reverse().map(n=>all.get(n)).filter(Boolean),missed:[...all.values()].filter(x=>x.miss).sort((a,b)=>b.miss-a.miss||b.at-a.at),mastered:[...all.values()].filter(x=>x.stars>=3).sort((a,b)=>b.gold-a.gold||b.at-a.at)};
    const list=el('ol','ranks words-list'),turn=el('div',''),pages=pageFit(list,turn),tabs=el('div','groups');
    function draw(){
      view=()=>book(tab);
      tabs.replaceChildren(...Object.keys(lists).map(k=>{const b=button('group'+(k===tab?' on':''),[el('span','',t('bk_'+k)),el('small','',lists[k].length)],()=>{tab=k;draw()});b.setAttribute('aria-pressed',k===tab);return b}));
      const l=lists[tab];
      list.replaceChildren(...(l.length?l.map(x=>{const w=word.get(x.n),en=el('b','w',w.w);en.lang='en';const ja=el('span','m',PracticeCore.brief(w));ja.lang='ja';
        return el('li','',Say.button(w.w,t('hear',{x:w.w})),el('div','wm',en,ja),el('span','st'+(x.gold>=3?' golden':''),tab!=='missed'&&x.gold?el('small','gchk',x.gold>=3?t('goldWord'):t('goldOf',{n:x.gold})):'',tab==='missed'?t('missedN',{n:x.miss}):'★'.repeat(x.stars)+'☆'.repeat(3-x.stars)))}):[el('li','empty',t('bookEmpty'))]));
      redo.hidden=tab!=='missed'||!l.length;say.hidden=!redo.hidden;redo.lastChild.textContent=t('practiseMine',{n:l.length});
      pages.split();
    }
    const say=el('p','soft',t('bookNote')),redo=button('plain redo',[icon('atk'),el('span','')],()=>practise(lists.missed.map(x=>x.n)));
    draw();
    return el('div','board book',spot('WORDS',heroCanvas(myLook(),'big-hero')),el('section','card',el('h1','',t('book')),tabs,el('div','bookrow',say,redo),list,turn),button('exit',t('exit'),()=>show(home)));
  }
  // who has the game open: a small button on the home picture, and a list in pages
  // today's quests: what each asks, how far along, and what it pays; all 3 done opens a chest
  function questList(){
    const{date}=now(),s=myPrac(),Q=questFor(s,date),K=PracticeCore.QUESTS,short=PracticeCore.short;
    const pic={quiz:'scroll',answer:'clock',right:'word',streak:'spd',monsters:'atk',stars:'star',skill:'bell',buy:'gold'},n=Q.list.filter(x=>x[2]).length;
    const row=(cls,ic,text,got,goal,paid,gold,hint)=>{const bar=el('i');bar.style.width=Math.round(100*Math.min(1,got/goal))+'%';
      return el('li',cls+(paid?' done':''),el('span','qi',icon(ic)),el('div','qt',el('b','',text),hint&&el('p','qh',hint),el('div','bar',bar),el('small','',paid?t('questPaid'):got+' / '+goal)),el('span','qg',icon('gold'),short(gold)))};
    return el('div','board book quests',spot('QUESTS',heroCanvas(myLook(),'big-hero')),el('section','card',el('h1','',t('quests')),el('p','soft',t('questsNote')),
      el('ol','questlist',...Q.list.map(([k,got,paid])=>row('',pic[k],t('q_'+k,{n:K[k].goal}),got,K[k].goal,paid,PracticeCore.questPay(s,k),TEXT['qh_'+k]&&t('qh_'+k))),row('chest','bag',t('questChest'),n,3,Q.chest,PracticeCore.questPay(s,'chest'))),
      el('p','soft small',t('questNew'))),button('exit',t('exit'),()=>show(home)));
  }
  function onlineChip(){
    const y=String(year()),n=asYear()?who.filter(x=>x[0][0]===y||x[0]===num).length:online;
    const kids=[el('i','dot'),el('span','',String(n),el('span','w2',t('onlineN',{n}).slice(String(n).length)))],b=teacher()?button('mini online',kids,()=>show(onlineList)):el('div','mini online',...kids); // only teachers see who
    if(!SHEET_URL||!n)b.hidden=true;return b;
  }
  function onlineList(){
    const list=el('ol','ranks words-list'),turn=el('div',''),pages=pageFit(list,turn);
    // active: touched the game in the last minute. Otherwise it is only open, and how long it has sat untouched
    const order=[...who].sort((a,b)=>(!C.TEACHERS[a[0]])-(!C.TEACHERS[b[0]])||a[2]-b[2]||a[0].localeCompare(b[0]));
    const state=([n,,idle])=>n===num?t('onlineYou'):idle<60?t('onlineActive'):t('onlineIdle',{m:Math.max(1,Math.round(idle/60))});
    list.replaceChildren(...(order.length?order.map(x=>el('li',(x[0]===num?'me':'')+(x[2]<60?' active':''),el('b','w'+(C.TEACHERS[x[0]]?' sensei':''),C.TEACHERS[x[0]]?nameOf(x[0]):x[0]),el('span','m',''),el('span','st',state(x)))):[el('li','empty',t('onlineEmpty'))]));
    requestAnimationFrame(()=>pages.split());
    return el('div','board book online',spot('ONLINE',heroCanvas(myLook(),'big-hero')),el('section','card',el('h1','',t('onlineTitle')),el('p','soft',t('onlineNote')),list,turn),button('exit',t('exit'),()=>show(home)));
  }
  // ---- messages: teachers write, students only read
  const mails=()=>{const all=Store.get('mail.'+num)||[],y=asYear();
    return y?all.filter(x=>x.to===num||(y===2?x.to==='g2':x.to==='all'||/^c\d$/.test(x.to))):all}; // student view: what that year's students get
  const unread=()=>{const r=Store.get('read.'+num)||0;return mails().filter(x=>x.id>r&&x.from!==num).length};
  async function fetchMail(){
    let r=null;try{r=await Store.post({act:'mail',num},15000)}catch(e){return}
    if(!r||!r.ok||!Array.isArray(r.mail))return;
    Store.set('mail.'+num,r.mail.filter(x=>x&&x.id&&typeof x.text==='string'));Store.set('mailrev.'+num,r.rev);
    const c=root.querySelector('.home .mailbtn');if(c)c.replaceWith(mailChip());else if(root.querySelector('.mailbox'))draw();
    if(!root.querySelector('.mailbox'))popMail();
  }
  // the bell on the home picture: rings while something is unread
  function mailChip(){
    const n=unread(),b=button('mini mailbtn'+(n?' new':''),[icon('bell'),n?el('b','count',String(n)):null],()=>{show(mailbox);fetchMail()});
    b.setAttribute('aria-label',t('mailTitle')+(n?' ('+n+')':''));
    if(!SHEET_URL||!mails().length&&!teacher())b.hidden=true;return b;
  }
  const toText=to=>to==='all'?t('toAllL'):to==='g2'?t('toYear2L'):/^c\d$/.test(to)?t('toClassL',{n:to[1]}):to===num?t('toYou'):t('toNum',{n:to});
  const shortWhen=s=>{const m=String(s).match(/^\d{4}-(\d\d)-(\d\d) (\d\d:\d\d)/);return m?+m[1]+'/'+ +m[2]+' '+m[3]:''};
  function mailbox(note){
    const read=Store.get('read.'+num)||0,all=mails().slice().reverse();
    Store.set('read.'+num,Math.max(read,0,...all.map(x=>x.id)));
    const list=el('ol','mails'),turn=el('div',''),pages=pageFit(list,turn);
    list.replaceChildren(...(all.length?all.map(x=>{
      const li=el('li',x.id>read&&x.from!==num?'new':'',el('div','mhead',el('b','from',nameOf(x.from)),el('span','to',toText(x.to)),el('span','when',shortWhen(x.at))),el('p','text',x.text));
      if(teacher()){const del=button('mini del',t('mailRemove'),async()=>{
        if(!del.classList.contains('sure')){del.classList.add('sure');del.textContent=t('mailSure');return} // a second tap removes it
        del.disabled=true;try{await Store.post({act:'unsend',num,id:x.id},15000)}catch(e){}
        Store.set('mail.'+num,mails().filter(y=>y.id!==x.id));fetchMail();show(mailbox)});li.firstChild.append(del)}
      return li}):[el('li','empty',t('mailEmpty'))]));
    requestAnimationFrame(()=>pages.split());
    return el('div','board book mailbox',spot('MAIL',heroCanvas(myLook(),'big-hero')),
      el('section','card',el('h1','',t('mailTitle')),el('p','soft',t(teacher()?'mailNoteT':'mailNote')),note&&el('p','tag sent',t(note)),
        teacher()&&button('main write',t('mailWrite'),()=>show(compose,{to:'all',one:'',text:''})),list,turn),
      button('exit',t('exit'),()=>show(home)));
  }
  // a new message shows at the top of the screen for a few seconds, then goes by itself. Nothing stops: it covers nothing you tap.
  // It stays unread under the bell, to read again. Each message is shown once on this device; never in a quiz (it waits until after)
  function popMail(){
    if(!num||teacher()||root.querySelector('.quiz')||document.querySelector('.mailtoast'))return;
    const said=Math.max(Store.get('said.'+num)||0,Store.get('read.'+num)||0),fresh=mails().filter(x=>x.id>said&&x.from!==num).sort((a,b)=>b.id-a.id);if(!fresh.length)return;
    const x=fresh[0];Store.set('said.'+num,x.id);
    const box=el('div','mailtoast',icon('bell'),el('div','',el('b','',nameOf(x.from)),el('p','',x.text),fresh.length>1&&el('small','',t('mailMore',{n:fresh.length-1}))));
    box.setAttribute('role','status');document.body.append(box);Sound.play('bell');
    setTimeout(()=>{box.classList.add('gone');setTimeout(()=>box.remove(),450)},Math.min(10e3,4500+x.text.length*55));
  }
  // a teacher writes: to everyone, a class or one student
  // ---- teachers: how each class is doing with one quiz day (Summary in the Sheet), 40 numbers to a class
  const check={day:'',cls:1,data:null,error:false,busy:false};
  async function seeDay(day){
    check.day=day;check.data=null;check.error=false;check.busy=true;show(classes);let r=null;
    try{r=await Store.post({act:'today',num,date:day},15000)}catch(e){}
    if(check.day!==day)return;check.busy=false;if(r&&r.ok)check.data=r;else check.error=true;if(root.querySelector('.classes'))draw();
  }
  // how many students a class has now: 40, less any who moved away (QuizCore.GONE)
  const size=c=>40-C.GONE.filter(n=>n[1]===String(c)).length;
  function classes(){
    const{day,data}=check,[,m,d]=day.split('-'),i=C.days.indexOf(day),last=C.days.indexOf(nearDay(now().date)),of=c=>data&&data.classes[c-1];
    const step=(k,s,label)=>{const b=button('mini step',s,()=>seeDay(C.days[i+k]));b.disabled=check.busy||i+k<0||i+k>last;b.setAttribute('aria-label',label);return b};
    const tab=c=>{const x=of(c),b=button('group'+(check.cls===c?' on':''),[el('span','',t('toClass',{n:c})),el('small','',x?x.done.length+' / '+size(c):'–')],()=>{check.cls=c;show(classes)});b.setAttribute('aria-pressed',check.cls===c);return b};
    const x=of(check.cls),kind=n=>C.GONE.includes(String(1000+check.cls*100+n))?'gone':!x?'':x.done.includes(n)?'done':x.started.includes(n)?'started':x.joined.includes(n)?'joined':'none';
    const cells=Array.from({length:40},(_,k)=>{const n=k+1,s=kind(n),c=el('span','cell '+s,String(n).padStart(2,'0'));c.setAttribute('aria-label',(check.cls*100+1000+n)+': '+(s?t('class_'+s):''));return c});
    const count=s=>x?Array.from({length:40},(_,k)=>kind(k+1)).filter(v=>v===s).length:0,key=s=>el('span','key-'+s,el('i','cell '+s),t('class_'+s)+' '+count(s));
    const body=check.error?el('p','soft mid',t('classFail')):!data?el('p','soft mid',t('classLoading')):el('div','cgrid',cells);
    return el('div','board book classes',el('section','card',
      el('div','chead',el('h1','',t('classTitle')),el('div','cday',step(-1,'‹',t('classPrev')),el('b','',+m+'/'+ +d),step(1,'›',t('classNext')),button('mini step',t('classAgain'),()=>{seeDay(day)}))),
      el('div','groups',tab(1),tab(2),tab(3)),body,el('p','legend',data?[key('done'),key('started'),key('joined'),key('none')]:null)),
      button('exit',t('teachTitle'),()=>show(teach)));
  }
  // ---- teachers: the words missed most (Daily in the Sheet), for one quiz day or all of them, everyone or one class
  const hard={day:'all',cls:0,data:null,error:false,busy:false,page:0},byWord=new Map(WORDS.map(w=>[w.w,w]));
  async function seeHard(day){
    hard.day=day;hard.data=null;hard.error=false;hard.busy=true;hard.page=0;show(hardWords);let r=null;
    try{r=await Store.post({act:'hard',num,date:day},20000)}catch(e){}
    if(hard.day!==day)return;hard.busy=false;if(r&&r.ok)hard.data=r;else hard.error=true;if(root.querySelector('.hard'))draw();
  }
  function hardWords(){
    const{day,data}=hard,all=day==='all',i=all?-1:C.days.indexOf(day),last=C.days.indexOf(nearDay(now().date)),PER=5;
    const go=k=>{const j=i+k;seeHard(j<0?'all':C.days[Math.min(j,last)])};
    const step=(k,s,label)=>{const b=button('mini step',s,()=>go(k));b.disabled=hard.busy||(k<0?all:i+k>last);b.setAttribute('aria-label',label);return b};
    const label=all?t('hardAll'):(([,m,d])=>+m+'/'+ +d)(day.split('-'));
    const tab=c=>{const b=button('group'+(hard.cls===c?' on':''),[el('span','',c?t('toClass',{n:c}):t('hardEveryone')),el('small','',data?t('hardTakers',{n:data.takers[c]}):'–')],()=>{hard.cls=c;hard.page=0;show(hardWords)});b.setAttribute('aria-pressed',hard.cls===c);return b};
    const list=data?data.lists[hard.cls]:[],pages=Math.max(1,Math.ceil(list.length/PER)),page=Math.min(hard.page,pages-1);
    const row=([w,asked,wrong,said])=>{const x=byWord.get(w),pc=Math.round(wrong/asked*100),bar=el('i','fill');bar.style.width=pc+'%';
      return el('div','hrow',el('div','hword',el('b','',w),x&&el('span','soft',PracticeCore.brief(x))),el('div','hnum',el('b','',pc+'%'),el('span','soft',t('hardWrong',{x:wrong,n:asked}))),
        el('p','hsaid soft',said.length?t('hardSaid',{a:said.join(', ')}):''),el('div','hbar',bar))};
    const body=hard.error?el('p','soft mid',t('classFail')):!data?el('p','soft mid',t('classLoading')):!list.length?el('p','soft mid',t('hardNone')):el('div','hlist',list.slice(page*PER,page*PER+PER).map(row));
    const more=data&&pages>1&&button('plain pager',[el('span','',t('hardMore')),el('small','',(page+1)+' / '+pages)],()=>{hard.page=(page+1)%pages;show(hardWords)});
    return el('div','board book classes hard',el('section','card',
      el('div','chead',el('h1','',t('hardTitle')),el('div','cday',step(-1,'‹',t('classPrev')),el('b','',label),step(1,'›',t('classNext')),button('mini step',t('classAgain'),()=>{seeHard(day)}))),
      el('div','groups',tab(0),tab(1),tab(2),tab(3)),body,more),
      button('exit',t('teachTitle'),()=>show(teach)));
  }
  // ---- teachers: every student who has signed up, the most recently active first, and one student's page. Only reads what
  // the games already send the Sheet, so the students see nothing of it. Playing now comes from peek (who), the rest from the Sheet.
  const roll={rows:null,at:0,busy:false,error:false,year:'1',cls:'',by:'recent'},pupil={num:'',data:null,error:false,day:'',note:'',busy:false};
  async function seeRoll(force){
    if(roll.busy||!force&&roll.rows&&Date.now()-roll.at<60e3)return;
    roll.busy=true;roll.error=false;let r=null;try{r=await Store.post({act:'students',num},20000)}catch(e){}
    roll.busy=false;if(r&&r.ok&&Array.isArray(r.rows)){roll.rows=r.rows;roll.at=Date.now()}else roll.error=!roll.rows;
    if(root.querySelector('.roll'))draw();
  }
  const ago=ms=>{if(!(ms>0))return t('rollNever');const m=Math.max(1,Math.round((Date.now()-ms)/60e3));return m<60?t('rollMin',{n:m}):m<1440?t('rollHour',{n:Math.round(m/60)}):m<2880?t('rollDay1'):t('rollDay',{n:Math.floor(m/1440)})};
  const liveOf=n=>who.find(x=>x[0]===String(n));
  const stateOf=(n,last)=>{const w=liveOf(n);return w?w[2]<60?['now',t('onlineActive')]:['open',t('rollOpen')]:['',ago(last)]};
  const headOf=look=>heroBust(cleanLook(look));
  function rollList(){
    if(!roll.error)seeRoll(); /* after a failure, only the teacher screen's button asks again */
    const{year,cls,by}=roll,mine=(roll.rows||[]).filter(r=>String(r[0])[0]===year&&(!cls||String(r[0])[1]===cls));
    const when=r=>{const w=liveOf(r[0]);return w?(w[2]<60?4e13:3e13):r[6]||0};
    const order=by==='week'?(a,b)=>b[9]-a[9]||when(b)-when(a):by==='words'?(a,b)=>b[1]-a[1]||b[3]-a[3]:(a,b)=>when(b)-when(a)||a[0]-b[0];
    const tab=(on,label,go)=>{const b=button('group'+(on?' on':''),label,()=>{go();show(rollList)});b.setAttribute('aria-pressed',on);return b};
    const sorts=['recent','week','words'],sort=button('group sort',t('rollSort',{x:t({recent:'rollRecent',week:'rollWeek',words:'rollWords'}[by])}),()=>{roll.by=sorts[(sorts.indexOf(by)+1)%3];show(rollList)});
    const top=el('div','groups roll-top',['1','2'].map(y=>tab(year===y,t('yearN',{n:y}),()=>{roll.year=y;roll.cls=''})),sort);
    const classes=el('div','groups',['','1','2','3'].map(c=>tab(cls===c,[el('span','',c?t('classN',{n:c}):t('everyone')),el('small','',String((roll.rows||[]).filter(r=>String(r[0])[0]===year&&(!c||String(r[0])[1]===c)).length))],()=>{roll.cls=c})));
    const line=r=>{const[k,said]=stateOf(r[0],r[6]),right=by==='week'?[el('b','',r[9].toLocaleString()),el('small','',t('rollQs'))]:[el('b','',r[1]),el('small','',t('rollStars'))];
      return el('li','',button('rrow'+(k?' '+k:''),[headOf(r[7]),el('b','who',String(r[0])),el('span','st',said),el('span','more',t('level',{n:r[3]})),el('span','words',right)],()=>openPupil(r[0])))};
    const list=el('ol','ranks roll-list',roll.error?el('li','empty',t('classFail')):!roll.rows?el('li','empty',t('classLoading')):mine.length?[...mine].sort(order).map(line):el('li','empty',t('onlineEmpty')));
    return el('div','board book classes roll',el('section','card',el('h1','',t('rollTitle')),el('p','soft',t('rollNote')),top,classes,list),button('exit',t('teachTitle'),()=>show(teach)));
  }
  async function openPupil(n){
    n=String(n);Object.assign(pupil,{num:n,data:null,error:false,day:'',note:'',busy:false});show(pupilPage);let r=null;
    try{r=await Store.post({act:'profile',num,who:n},20000)}catch(e){}
    if(pupil.num!==n)return;if(r&&r.ok)pupil.data=r;else pupil.error=true;if(root.querySelector('.pupil'))draw();
  }
  // takes one quiz away so the student can take it again. The Sheet keeps the old answers in Daily, marked 'reset'
  async function resetQuiz(n,date,again){
    const d=pupil.data;pupil.busy=true;again();let r=null;
    try{r=await Store.post({act:'reset',num,who:n,date},20000)}catch(e){}
    const ok=r&&r.ok;if(ok){d.quiz[C.days.indexOf(date)]='reset';roll.at=0}
    if(pupil.data!==d)return;
    pupil.busy=false;if(ok)pupil.day='';
    pupil.note=ok?t('pResetDone',{d:md(date),n}):t(!r||r.retry?'classFail':r.error==='none'?'pResetNone':'pResetOld');again();
  }
  const md=d=>{const[,m,dd]=d.split('-');return +m+'/'+ +dd};
  function pupilPage(){
    const d=pupil.data,n=pupil.num,row=(roll.rows||[]).find(r=>String(r[0])===n),look=d&&d.look||row&&row[7];
    let s=null;try{s=d&&d.save?PracticeCore.load(JSON.parse(d.save)):null}catch(e){}
    const[k,said]=stateOf(n,d?d.last:row&&row[6]),stat=(label,v)=>el('div','pstat',el('small','',label),el('b','',String(v)));
    const head=el('div','phead',el('h1','',n),el('span','st'+(k?' '+k:''),said));
    if(!d)return el('div','board book pupil',spot('STUDENT',heroCanvas(cleanLook(look),'big-hero')),el('section','card',head,el('p','soft mid',t(pupil.error?'classFail':'classLoading'))),button('exit',t('rollTitle'),()=>show(rollList)));
    const today=now().date,q=s&&s.quest&&s.quest.day===today&&Array.isArray(s.quest.list)?s.quest.list.filter(x=>x[2]).length:0;
    const words=s?Object.values(s.words):[],stats=el('div','pstats',stat(t('pLevel'),s?s.level:'–'),stat(t('pStage'),s?s.stage:'–'),stat(t('pMastered'),words.filter(w=>w[0]>=3).length),
      stat(t('pSeen'),words.length),stat(t('pAsked'),s?s.asked.toLocaleString():0),stat(t('pAcc'),s&&s.asked?Math.round(s.right/s.asked*100)+'%':'–'),stat(t('pDays'),s&&s.pdays||0),stat(t('pQuests'),q+' / 3'));
    // the days in the Practice tab, the last 14 at most: one bar each
    const upto=d.practice.filter(x=>x[0]<=today),days=upto.slice(-14),most=Math.max(1,...days.map(x=>x[1])),week=upto.slice(-7).reduce((a,x)=>a+x[1],0);
    const bars=el('div','pbars',days.map(([dd,c])=>{const[,m,dy]=dd.split('-'),bar=el('i','');bar.style.height=Math.max(c?6:0,Math.round(c/most*100))+'%';
      const b=el('div','pbar'+(dd===today?' today':''),el('span','',c||''),el('div','pcol',bar),el('small','',+m+'/'+ +dy));b.title=dd+': '+c;return b}));
    const practice=el('section','pbox',el('h2','',t('pWeek')),days.length?[bars,el('p','soft',t('pWeekN',{n:week}))]:el('p','soft',t('pWeekNone')));
    // quiz scores, first-years only: each quiz day so far
    // a day with a quiz is a button: it asks, and a second tap resets it. Only this part is drawn again, so the page stays where it is
    const quiz=n[0]==='1'&&el('section','pbox');
    function fillQuiz(){
      const sofar=C.days.map((x,i)=>[x,d.quiz[i]]).filter(([x])=>x<=today),got=sofar.map(x=>x[1]).filter(v=>typeof v==='number'),taken=v=>typeof v==='number'||v==='started';
      const chip=([x,v])=>{const cls='pq '+(typeof v==='number'?(v>=12?'pass':'fail'):v==='started'?'started':'missed'),kids=[el('b','',typeof v==='number'?String(v):v==='started'?'…':'–'),el('small','',md(x))];
        if(!taken(v))return el('span',cls,kids);
        const b=button(cls+(pupil.day===x?' on':''),kids,()=>{if(pupil.busy)return;pupil.day=pupil.day===x?'':x;pupil.note='';fillQuiz()});b.setAttribute('aria-pressed',pupil.day===x);return b};
      const no=button('mini',t('cancel'),()=>{pupil.day='';pupil.note='';fillQuiz()}),yes=button('mini sure',t(pupil.busy?'pResetting':'pReset'),()=>resetQuiz(n,pupil.day,fillQuiz));no.disabled=yes.disabled=pupil.busy;
      const said=pupil.note&&el('p','pnote',pupil.note);if(said)said.setAttribute('role','status');
      quiz.replaceChildren(...[el('h2','',t('pQuiz'),got.length?el('small','',t('pQuizAvg',{n:Math.round(got.reduce((a,b)=>a+b,0)/got.length*10)/10})):null),
        sofar.length?el('div','pquiz',sofar.map(chip)):el('p','soft',t('pQuizNone')),
        pupil.day?el('div','preset',el('p','',t('pResetAsk',{d:md(pupil.day),n})),el('div','',no,yes)):null,said||null,
        !pupil.day&&!said&&sofar.some(x=>taken(x[1]))?el('p','soft',t('pResetHelp')):null].filter(Boolean));
    }
    if(quiz)fillQuiz();
    // the words they miss most in practice
    const byN=new Map(WORDS.map(w=>[String(w.n),w])),weak=s?Object.entries(s.words).filter(([w,v])=>v[2]>0&&byN.has(w)).sort((a,b)=>b[1][2]-a[1][2]||a[1][0]-b[1][0]).slice(0,6):[];
    const missed=el('section','pbox',el('h2','',t('pWeak')),weak.length?el('div','pweak',weak.map(([w,v])=>{const x=byN.get(w);return el('div','pw',el('b','',x.w),el('span','soft',PracticeCore.brief(x)),el('span','pn',t('pWeakN',{n:v[2]})),el('span','pst','★'.repeat(v[0])+'☆'.repeat(3-v[0])))})):el('p','soft',t(s?'pWeakNone':'pNoSave')));
    return el('div','board book pupil',spot('STUDENT',heroCanvas(cleanLook(look),'big-hero')),el('section','card',head,el('div','pscroll',stats,practice,quiz||null,missed)),button('exit',t('rollTitle'),()=>show(rollList)));
  }
  function compose(st,error){
    const pick=(k,label)=>{const b=button('group'+(st.to===k?' on':''),label,()=>{st.to=k;show(compose,st)});b.setAttribute('aria-pressed',st.to===k);return b};
    const to=el('div','groups to',pick('all',t('toAll')),pick('c1',t('toClass',{n:1})),pick('c2',t('toClass',{n:2})),pick('c3',t('toClass',{n:3})),pick('g2',t('toYear2')),pick('one',t('toOne')));
    const one=el('input','number one');Object.assign(one,{inputMode:'numeric',maxLength:4,autocomplete:'off',value:st.one,placeholder:'1101'});one.oninput=()=>{st.one=one.value};
    const box=el('textarea','msgtext');Object.assign(box,{maxLength:300,value:st.text,placeholder:t('mailText')});box.setAttribute('aria-label',t('mailText'));
    const count=el('small','count',st.text.length+' / 300');box.oninput=()=>{st.text=box.value;count.textContent=box.value.length+' / 300'};
    const go=button('main',t('mailSend'),async()=>{
      const words=st.text.trim(),dest=st.to==='one'?st.one.normalize('NFKC').trim():st.to;
      if(!words)return show(compose,st,'mailNeedText');
      if(st.to==='one'&&(!C.validNumber(dest)||C.isTest(dest)))return show(compose,st,'mailNeedNum');
      go.disabled=true;go.textContent=t('mailSending');
      let r=null;try{r=await Store.post({act:'send',num,to:dest,text:words},15000)}catch(e){}
      if(!r||!r.ok)return show(compose,st,'mailFail');
      await fetchMail();show(mailbox,'mailSent');
    });
    return el('div','board book compose',spot('MAIL',heroCanvas(myLook(),'big-hero')),
      el('section','card',el('h1','',t('mailNew')),to,st.to==='one'?one:null,box,el('div','foot',error?el('p','error',t(error)):el('p','soft',t('mailNoteT')),count),
        el('div','send',button('plain',t('cancel'),()=>show(mailbox)),go)),
      button('exit',t('exit'),()=>show(home)));
  }
  // the teachers' own page
  function teach(note){
    const day=nearDay(now().date),[a,b]=C.RANGES[C.days.indexOf(day)],[,m,d]=day.split('-');
    const redo=button('main',[el('span','',t('teachQuiz')),el('small','',t('teachQuizOf',{d:+m+'/'+ +d,r:a+'–'+b}))],()=>{again=true;Store.saveQuiz(num,day,null);show(ready)});
    const gold=button('main',t('teachGold'),()=>{const s=PracticeCore.load(Store.get('prac.'+num));s.gold+=5000;s.at=Date.now();Store.set('prac.'+num,s);Practice.reset();sync();show(teach,true)});
    return el('div','board book teach',spot('TEACHER',heroCanvas(myLook(),'big-hero',note&&'victory')),
      el('section','card',el('h1','',t('teachTitle')+' · '+nameOf(num)),el('p','soft',t('teachNote')),redo,gold,
        el('p','tag'+(note?'':' quiet'),note?t('teachGot'):''),el('div','pair',button('plain',t('classTitle'),()=>{seeDay(nearDay(now().date))}),button('plain',t('hardTitle'),()=>{seeHard('all')})),el('div','pair three',button('plain',t('rollTitle'),()=>{seeRoll(true);show(rollList)}),button('plain',t('onlineTitle'),()=>show(onlineList)),button('plain',t('mailTitle'),()=>{show(mailbox);fetchMail()})),el('div','pair as-pair',button('plain',[icon('eye'),el('span','',t('asYear',{n:1}))],()=>viewAs(1)),button('plain',[icon('eye'),el('span','',t('asYear',{n:2}))],()=>viewAs(2)))),button('exit',t('exit'),()=>show(home)));
  }
  // a make-up: a quiz started before and never finished goes on where it stopped; a missed one starts from the ready page
  function startMakeup(d){const r=Store.quiz(num,d);if(r&&!r.done){r.late=true;Store.saveQuiz(num,d,r);return show(question,d)}makeup=d;show(ready)}
  // a teacher sees the game as a first-year (1) or second-year (2) student, or goes back to their own view (0)
  function viewAs(y){if(!staff())return;Tour.stop(false);Store.set('as.'+num,y);show(home)}
  const board=()=>{const p=progress(),s=PracticeCore.load(Store.get('prac.'+num));return Board.view({el,button,t,spot,mine:[C.isTest(num)?num:+num,p.words,p.stage,s.level,p.quizzes,myLook(),s.right||0],year:teacher()?null:String(year()),leave:()=>show(home)})};
  function ready(){
    const[,m,d]=(makeup||'').split('-');
    return el('div','ready',spot('READY',heroCanvas(myLook(),'big-hero')),el('div','card',pop('h1','',makeup?t('makeupTitle',{d:+m+'/'+ +d}):t('warnTitle')),el('p','',t(makeup?'makeupWarn':'warn')),button('main',t('go'),begin),button('plain',t('back'),()=>{makeup=null;show(home)})));
  }
  function waiting(){
    return el('div','ready',spot('READY',heroCanvas(myLook(),'big-hero')),el('div','card',el('p','big',t('wait'))));
  }
  async function begin(){
    if(starting)return;starting=true;
    try{
      const{hour}=now(),fresh=again,late=makeup,date=late||(fresh?nearDay(now().date):now().date);again=false;makeup=null;
      if(second()||Store.quiz(num,date)&&!fresh||date<C.FIRST||date>C.LAST||late&&late>=now().date)return show(home);
      const id=num+'-'+date+'-'+Math.random().toString(36).slice(2,10);
      const q={id,hour,qs:C.makeQuiz(num,date,WORDS,SENTENCES),ans:[],started:new Date().toISOString(),...late?{late:true}:{}};
      const msg={act:'start',id,num,date,hour,at:q.started,...late?{makeup:true}:{}};
      Store.saveQuiz(num,date,q); // locked from this moment, even if the page is closed
      if(SHEET_URL){
        show(waiting);
        const me=num;
        try{const r=await Store.post(msg,20000);if(r.taken){Store.saveQuiz(num,date,{elsewhere:true});return show(home)}
          if(r.error==='early'){Store.saveQuiz(num,date,null);notice='earlyDate';return show(home)} // the phone's date is ahead of Japan's
          if(r.error==='pin'){Store.saveQuiz(me,date,null);return num?show(home):undefined} // signed out (Store.onPin): the quiz starts fresh after signing in again
          if(!r.ok)Store.queue({...msg,late:true})} // the Sheet was busy: carry on, and tell it again later
        catch(e){Store.queue({...msg,late:true})} // no signal: carry on, and tell the Sheet later
      }
      show(question,date);
    }finally{starting=false}
  }

  function meanings(w){
    return el('ol','meanings',w.s.map(([p,m])=>el('li','',el('span','pos',POS[p][lang]),Object.assign(el('span','m',m),{lang:'ja'}))));
  }
  function question(date){
    const q=Store.quiz(num,date);if(!q||!q.ans)return home(); // a teacher reset it while it was open
    const i=q.ans.length;
    if(i>=q.qs.length)return result(date);
    const cur=q.qs[i],last=i===q.qs.length-1,w=word.get(cur.n),was=(q.undo||[])[i];
    // back: the last answer is taken off (and shown again on its question), as nothing is sent to the Sheet until the end
    const back=i>0&&button('mini qback',t('prevQ'),()=>{const Q=Store.quiz(num,date);if(!Q||!Q.ans)return show(home);if(Q.done||Q.ans.length!==i)return show(question,date);(Q.undo=Q.undo||[])[i-1]=Q.ans.pop();Store.saveQuiz(num,date,Q);show(question,date)});
    const answer=a=>{
      const Q=Store.quiz(num,date);if(!Q||!Q.ans)return show(home); // a teacher reset it
      if(Q.ans.length!==i)return show(question,date); // already answered in another tab
      q.ans.push(a);Sound.play('step',i);if(q.ans.length===q.qs.length)finish(date,q);
      Store.saveQuiz(num,date,q);show(q.done?result:question,date);
    };
    // the character walks from stone to stone towards the star
    const head=heroCanvas(myLook(),'walker');head.dataset.hero='';const at=(e,k)=>{e.style.left=k*100/q.qs.length+'%';return e}; // spread over the path, however many questions there are
    const top=el('div','walk',el('div','path',q.qs.map((_,k)=>at(el('i',k<i?'past'+(k===i-1?' just':''):''),k)),Scene.star(true,'goal'),at(head,i))),count10=()=>el('span','q',t('q',{i:i+1,n:q.qs.length}));
    top.setAttribute('aria-hidden','true');
    if(cur.k==='type'){
      const inp=el('input','answer');
      Object.assign(inp,{type:'text',autocomplete:'off',spellcheck:false,maxLength:40,enterKeyHint:'next'});
      for(const[k,v]of[['autocorrect','off'],['autocapitalize','none'],['lang','en'],['aria-label',t('typeIt')]])inp.setAttribute(k,v);
      inp.dataset.focus='';inp.placeholder=t('typeIt');
      const go=Object.assign(el('button','main',t(last?'finish':'next')),{type:'submit',disabled:true});
      inp.oninput=()=>{go.disabled=!inp.value.trim()};if(was){inp.value=was;go.disabled=false}
      const slots=C.slots(w),count=t('letters',{n:C.letters(w)});
      const hint=el('p','slots',slots.map(c=>el('span',c==='_'?'gap':'',c===' '?' ':c==='_'?'':c)));
      hint.setAttribute('aria-label',slots.join('').replace(/_.*/,'')+'…, '+count);
      const form=el('form','card typing',count10(),back,el('div','split',el('div','',el('h1','',t('typeIt')),meanings(w)),
        el('div','',hint,el('p','soft mid count',count),inp,go,Keys.make(inp,lang),button('plain',t('skip'),()=>answer('')))));
      form.onsubmit=e=>{e.preventDefault();if(inp.value.trim())answer(inp.value.trim())};
      return el('div','quiz',form,top);
    }
    const s=sent.get(cur.n),[a,b]=s.en.split('____');let pick=null;
    const go=button('main',t(last?'finish':'next'),()=>pick&&answer(pick));go.disabled=true;
    const gap=el('span','blank',' ');
    const opts=cur.c.map((n,k)=>button('choice k'+k,[el('span','key',k+1),wordLabel(word.get(n).w)],e=>{
      pick=n;go.disabled=false;gap.textContent=word.get(n).w;
      opts.forEach(o=>{const on=o===e.currentTarget;o.classList.toggle('on',on);o.setAttribute('aria-pressed',on)});
    }));
    const en=el('p','en',a,gap,b);en.lang='en';const ja=el('p','ja',s.ja);ja.lang='ja';
    if(was!=null){const k=cur.c.indexOf(was);if(k>=0)setTimeout(()=>opts[k].click())} // the answer given before going back
    return el('div','quiz',el('div','card',count10(),back,el('div','split',el('div','say',el('h1','',t('pick')),en,ja),el('div','',el('div','choices',opts),go))),top);
  }
  // sends what is waiting, and updates the line on the results page once it has gone
  const send=()=>Store.flush().then(()=>{const p=root.querySelector('.sent');if(p&&p.dataset.id&&!Store.waiting(p.dataset.id))p.textContent=t('saved')});
  const right=(c,a)=>c.k==='type'?C.typedRight(word.get(c.n),a):a===c.n;
  function finish(date,q){
    q.done=true;q.score=q.qs.filter((c,i)=>right(c,q.ans[i])).length;cheerFor=q.id; // its result page celebrates once (see celebrate)
    // the quiz pays into practice: gold, more for a high score and for days in a row (PracticeCore.quizReward)
    const streak=q.late?1:C.streak(date,d=>{if(d===date)return true;const r=Store.quiz(num,d);return!!(r&&(r.done||r.fin))}),P=Practice.peek(),mine=P&&P.num===num;
    const s=mine?P.s:PracticeCore.load(Store.get('prac.'+num)),pay=PracticeCore.quizReward(s,date,q.score,q.qs.length,streak);if(pay)q.pay=pay;
    if(!q.late&&date===now().date){questFor(s,date);PracticeCore.questAdd(s,'quiz')}Store.set('prac.'+num,s); // today's quiz is a quest too
    Store.queue({act:'finish',id:q.id,num,date,hour:q.hour,at:new Date().toISOString(),started:q.started,...q.late?{makeup:true}:{},
      items:q.qs.map((c,i)=>({w:word.get(c.n).w,ok:right(c,q.ans[i]),a:c.k==='type'?q.ans[i]:word.get(q.ans[i]).w}))});
    send();
  }
  // what the quiz paid into practice, and what tomorrow's quiz would add
  function paid(r,date,late){const more=!late&&C.days.indexOf(date)>=0&&date<C.LAST&&r.times<PracticeCore.QUIZ_PAY.most;
    return el('div','reward',el('p','gold-line',icon('gold'),el('b','',tally('quizGold','g',r.gold))),r.each!=null&&el('p','soft',t('quizRight',{n:r.right,g:r.each.toLocaleString()})+(r.extra?' · '+t('quizBonus',{g:r.extra.toLocaleString()}):'')),
      r.streak>1&&el('p','',icon('star'),t('quizStreak',{n:r.streak,x:r.times})),r.double>0&&el('p','',icon('bell'),t(r.perfect?'quizPerfect':'quizHigh',{d:r.double})),
      more&&el('p','soft',t('quizTomorrow',{x:Math.min(PracticeCore.QUIZ_PAY.most,r.times+PracticeCore.QUIZ_PAY.step)})))}
  // the first time a result shows: the stars land one by one, then the score and the gold count up. Every button works meanwhile,
  // and leaving simply ends it. A result looked at again just shows.
  let cheerFor='';
  function celebrate(q,page,stars){
    const at=(ms,f)=>setTimeout(()=>{if(page.isConnected&&!page.closest('.leaving'))f()},ms),fanfare=()=>Sound.play(q.score>=9?'win':'done');
    if(Cheer.still)return void at(350,fanfare);
    const lit=[...page.querySelectorAll('.stars canvas.lit')],nums=page.querySelectorAll('.tally');page.classList.add('first');
    lit.forEach((s,k)=>at(620+k*380,()=>{Sound.play('star',k);Cheer.sparks(s,{n:14})}));
    const end=620+stars*380;at(end,()=>{fanfare();if(q.score>=9)Cheer.confetti(q.score===q.qs.length?150:q.score>=12?90:50)});
    at(250,()=>{if(nums[0])Cheer.count(nums[0],q.score,end-250)});
    if(nums[1])at(250,()=>{const g=nums[1],n=q.pay.gold;g.style.minWidth=g.getBoundingClientRect().width+'px';g.textContent='0';at(end-250+500,()=>Cheer.count(g,n,900,{steps:9,each:k=>Sound.play('coin',k),done:()=>Cheer.sparks(g,{n:10,power:.7})}))});
  }
  // a text with one number in it that can count up: the number gets its own box
  const tally=(k,v,n)=>{const[a,b]=t(k,{[v]:'\u0001'}).split('\u0001');return[a,el('span','tally',n.toLocaleString()),b]};
  // all the quiz's words, the missed ones first, each with ✓ or ✗. A tap opens one: what was answered, its meanings and its sentence.
  // On a computer the list and the open word are side by side; on phones the word takes the list's place, and 'All words' goes back
  function answers(q){
    const all=q.qs.map((c,i)=>({c,a:q.ans[i],ok:right(c,q.ans[i])})),bad=all.filter(x=>!x.ok),list=[...bad,...all.filter(x=>x.ok)];
    const sec=el('section','card review'),pane=el('div','misses'),count=el('small','');let at=0;
    const chips=list.map((x,k)=>{const w=word.get(x.c.n).w,b=button('ans '+(x.ok?'ok':'no'),[el('i','',x.ok?'✓':'✗'),Object.assign(el('span','',w),{lang:'en'})],()=>{open(k);sec.classList.add('word')});
      b.style.setProperty('--n',Math.max(w.includes(' ')?11:8,...w.split(' ').map(y=>y.length)));b.setAttribute('aria-label',w+': '+t(x.ok?'ansRight':'ansWrong'));return b});
    function open(k){
      at=k;const{c,a,ok}=list[k],w=word.get(c.n),s=c.k==='blank'&&sent.get(c.n);chips.forEach((b,i)=>b.classList.toggle('on',i===k));count.textContent=(k+1)+' / '+list.length;
      pane.replaceChildren(el('div','miss',Object.assign(el('h3','',w.w),{lang:'en'}),Say.button(w.w,t('hear',{x:w.w})),el('p','yours'+(ok?' ok':''),ok?t('ansRight'):t('yours',{a:c.k==='type'?a||t('none'):word.get(a).w})),meanings(w),
        s&&el('p','en small',s.en.replace('____',w.w)),s&&el('p','ja small',s.ja)));pane.scrollTop=0;fit();
    }
    // a word with many meanings gets smaller letters, so the panel never has to change its size
    function fit(){const m=pane.firstChild;if(!m||!pane.clientHeight)return;for(let z=100;z>=80;z-=4){m.style.zoom=z/100;if(pane.scrollHeight<=pane.clientHeight+1)break}}
    new ResizeObserver(fit).observe(pane);
    open(0);sec.append(el('div','anshead',el('h2','slab-title',t('ansTitle')),bad.length>0&&el('b','no','✗ '+bad.length),el('b','ok','✓ '+(list.length-bad.length))),el('div','anslist',chips),pane,
      el('div','review-acts',button('plain back',t('allWords'),()=>sec.classList.remove('word')),button('plain pager',[el('span','',t('nextWord')),count],()=>open((at+1)%list.length)),
        bad.length>0&&button('plain redo',[icon('atk'),el('span','',t('ansPractise'))],()=>practise(bad.map(x=>x.c.n)))));
    return sec;
  }
  function result(date){
    const q=Store.quiz(num,date);if(!q||!q.qs)return home(); // a teacher reset it while it was on the screen
    const past=date!==now().date&&cheerFor!==q.id,[,mo,da]=date.split('-'); // an earlier day's quiz, opened from the home screen
    const sentLine=el('p','soft sent',t(!SHEET_URL?'noSheet':Store.waiting(q.id)?'saving':'saved'));if(SHEET_URL)sentLine.dataset.id=q.id;
    const stars=q.score>=12?3:q.score>=9?2:q.score>0?1:0;
    const page=el('div','result'+(q.score===q.qs.length?' perfect':''),spot(q.score===q.qs.length?'PERFECT':q.score>=9?'CLEAR':'FIGHT',heroCanvas(myLook(),'big-hero',q.score>=9&&'victory')),el('section','card center',el('div','stars',[0,1,2].map(k=>Scene.star(k<stars,''))),pop('h1','',past?t('quizOf',{d:+mo+'/'+ +da}):t(q.score===q.qs.length?'perfect':q.score>=12?'great':q.score>=9?'good':'keep')),
        el('p','score',tally('score','s',q.score)),!past&&q.pay&&paid(q.pay,date,q.late),(!past||SHEET_URL&&Store.waiting(q.id))&&sentLine),
      answers(q),button('main',t('practice'),practise),button('plain',t('home'),()=>show(home)));
    if(cheerFor===q.id){cheerFor='';celebrate(q,page,stars)}return page;
  }

  Scene.page();
  // computers: 1-4 picks a choice, Enter goes on
  document.addEventListener('keydown',e=>{
    // up and down move through the home menu
    const menu=[...root.querySelectorAll('.menu button:enabled')];
    if(menu.length&&/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();const i=menu.indexOf(document.activeElement),d=e.key==='ArrowDown'?1:-1;menu[i<0?0:(i+d+menu.length)%menu.length].focus();return}
    const opts=root.querySelectorAll('.choice');if(!opts.length||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
    if(/^[1-4]$/.test(e.key))opts[e.key-1].click();
    else if(e.key==='Enter'&&!document.activeElement.matches('.lang,.main')&&root.querySelector('.choice.on')){e.preventDefault();root.querySelector('.main').click()}
  });

  // the Sheet said this device's PIN is not right any more (the teacher cleared it): sign in again
  for(const e of['pointerdown','keydown'])addEventListener(e,()=>{touched=Date.now()},{passive:true});
  addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(peek,300)});
  Store.onPin=n=>{if(n!==num)return;Store.set('pin.'+n,null);num='';Store.set('num','');if(!playing()&&!root.querySelector('.quiz'))show(signIn)};
  if(num&&SHEET_URL&&!Store.get('pin.'+num)){num='';Store.set('num','')} // signed in before PINs existed
  num?Store.get('look.'+num)?show(home):show(creator,cleanLook(),'style'):show(signIn);
  send();addEventListener('online',send);setInterval(()=>{if((Store.get('outbox')||[]).length)send()},30000);
  // a page left open overnight shows the new day when it is looked at again
  document.addEventListener('visibilitychange',()=>{if(document.hidden)sync(true);else{send();sync();if(root.querySelector('.days'))draw()}});
  setInterval(()=>{if(!document.hidden&&playing())sync()},4*60e3);
  // a new version on the site: GitHub gives every file the time of its last update, so a time newer than this page's means the game
  // changed. The page then reloads itself, but only on the home screen (or sign-in) after 15 seconds untouched: never in a quiz, practice or game
  let builtAt=Date.parse(document.lastModified),stale=false;if(!(builtAt>0))builtAt=null;
  const newer=async()=>{if(stale||document.hidden)return;let r;try{r=await fetch('index.html?v='+Date.now(),{method:'HEAD',cache:'no-store'})}catch(e){return}
    const at=Date.parse(r.headers.get('Last-Modified')||'');if(!r.ok||!(at>0))return;if(builtAt==null)builtAt=at;else if(at>builtAt+60e3)stale=true};
  setInterval(newer,5*60e3);setTimeout(newer,20e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)newer()});
  setInterval(()=>{if(stale&&!document.hidden&&(last===home||last===signIn)&&!Tour.active()&&Date.now()-touched>15e3)location.reload()},5000);
  if(local&&par.has('audit'))window.updateCheck={newer,state:()=>({builtAt,stale}),pretend:at=>{builtAt=at}};
  // tools/audit.js opens any screen by name to check its layout. Only on this computer, and only with ?audit in the address.
  if(local&&par.has('audit'))window.auditShow=(k,...a)=>{const f={signIn,numberCard,pinCard,choosePin,confirmNumber,creator,shop,evolve,home,book,onlineList,mailbox,compose,teach,classes,hardWords,rollList,pupilPage,ready,question,result,board,winter}[k];if(!f)throw Error('no screen '+k);show(f,...a)};
})();
