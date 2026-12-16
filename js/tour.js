'use strict';
// The guided tours: Mochi points at one thing at a time and says what it is for.
// Each screen that has a tour (see TOURS) shows it once per student on this device; the "?" in the header shows it again.
// The overlay lives outside #app, so the game can redraw underneath (a language switch, a sync) without breaking it:
// every frame it finds its target again by selector and moves the spotlight and the speech bubble to it.
const Tour=(()=>{
  let on=null; // {steps,i,done,lang,box,ring,bubble,text,count,back,next,raf,last}
  const $=s=>typeof s==='function'?s():s?document.querySelector(s):null;
  const shown=el=>{if(!el||!el.isConnected)return null;const r=el.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(el).visibility!=='hidden'?r:null};

  // steps: [{at:selector or function or null, say:[en,ja], when:()=>bool (optional)}]. lang: ()=>0|1. words: {skip,back,next,done}
  // setLang(L): the tour's own language (a student may want the guide in Japanese and the game in English); with ask:true the
  // tour first asks which one, before its first step. Without setLang there is no choice and no switch in the bubble.
  function run(steps,{lang,words,done,setLang,ask}={}){
    stop(false);
    steps=steps.filter(s=>!s.when||s.when());
    steps=steps.filter(s=>!s.at||shown($(s.at))); // a step whose thing is not on this screen (a teacher's view, a narrow layout) is left out
    if(!steps.length)return;
    const make=(tag,cls,...kids)=>{const e=document.createElement(tag);if(cls)e.className=cls;e.append(...kids);return e};
    const box=make('div','tour'),ring=make('div','tour-ring'),guide=document.createElement('canvas'),text=make('p','tour-say'),count=make('small','tour-count');
    const skip=make('button','plain tour-skip'),back=make('button','plain tour-back'),next=make('button','main tour-next');
    for(const b of[skip,back,next])b.type='button';
    guide.className='tour-guide';guide.setAttribute('aria-hidden','true');
    try{heroPaint(guide,{...LOOK_START,pet:'mochi'},{},'pet')}catch(e){guide.remove()}
    const swap=make('button','plain tour-swap'),ja=make('button','main tour-ja','日本語'),en=make('button','plain tour-en','English');
    for(const b of[swap,ja,en])b.type='button';ja.lang='ja';en.lang='en';
    const pick=make('div','tour-pick',ja,en),acts=make('div','tour-acts',skip,count,back,next);
    const bubble=make('div','card tour-bubble',setLang?swap:'',make('div','tour-top',guide,text),pick,acts);
    bubble.setAttribute('role','dialog');bubble.setAttribute('aria-modal','true');bubble.setAttribute('aria-live','polite');
    box.append(ring,bubble);document.body.append(box);
    on={steps,i:0,done,lang:lang||(()=>0),words,box,ring,bubble,text,count,skip,back,next,swap,pick,acts,ja,asking:!!(ask&&setLang),last:''};
    const choose=L=>{setLang(L);on.asking=false;show(true);if(typeof Sound!=='undefined')Sound.play('tick')};
    ja.onclick=()=>choose(1);en.onclick=()=>choose(0);swap.onclick=()=>{setLang(1-on.lang());show(false)};
    skip.onclick=()=>stop(true);back.onclick=()=>go(-1);next.onclick=()=>go(1);
    box.addEventListener('keydown',key);
    // taps outside the bubble do nothing, so a stray tap can't skip ahead or press a game button underneath
    box.addEventListener('pointerdown',e=>{if(!bubble.contains(e.target))e.preventDefault()});
    show(true);
    const tick=()=>{if(!on)return;place();on.raf=requestAnimationFrame(tick)};on.raf=requestAnimationFrame(tick);
  }
  function key(e){
    if(e.key==='Escape'){e.preventDefault();stop(true)}
    else if(on.asking&&e.key!=='Tab')return;
    else if(e.key==='ArrowRight'){e.preventDefault();go(1)}
    else if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}
    else if(e.key==='Tab'){ // keep the keyboard inside the bubble
      const b=[...on.bubble.querySelectorAll('button')].filter(x=>x.offsetParent),i=b.indexOf(document.activeElement);
      e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}
  }
  function go(d){
    if(!on)return;const i=on.i+d;
    if(i>=on.steps.length)return stop(true);
    if(i<0)return;on.i=i;show(true);
    if(typeof Sound!=='undefined')Sound.play('tick');
  }
  function words(){const L=on.lang(),w=on.words||{};const p=k=>(w[k]||{skip:['Skip','スキップ'],back:['Back','もどる'],next:['Next','つぎへ'],done:['Got it!','わかった！'],locked:['(It opens after today’s quiz.)','（今日のクイズのあとで使えるよ。）']}[k])[L];return{L,p}}
  function show(focus){
    on.pick.hidden=!on.asking;on.acts.hidden=on.swap.hidden=on.asking;
    if(on.asking){ // the first question, in both languages: which language should Mochi speak?
      on.text.textContent='Which language do you want for the guide?\n案内は何語がいい？';on.say=on.text.textContent;
      on.bubble.setAttribute('aria-label',on.say);on.lang0=on.lang();on.last='';on.ring.className='tour-ring none';
      place();if(focus)on.ja.focus({preventScroll:true});return}
    const{L,p}=words(),s=on.steps[on.i],lastOne=on.i===on.steps.length-1;
    const t0=$(s.at),shut=s.lock&&t0&&(t0.disabled||t0.classList.contains('locked')||!!t0.querySelector('.locked'));
    on.text.textContent=s.say[L]+(shut?' '+p('locked'):'');on.say=on.text.textContent;on.count.textContent=(on.i+1)+' / '+on.steps.length;
    on.skip.textContent=p('skip');on.back.textContent=p('back');on.next.textContent=p(lastOne?'done':'next');
    on.skip.hidden=lastOne;on.back.hidden=on.i===0;
    on.swap.textContent=L?'English':'日本語';on.swap.lang=L?'en':'ja';on.swap.setAttribute('aria-label',L?'Guide in English':'案内を日本語で');
    on.bubble.setAttribute('aria-label',s.say[L]);on.last='';
    on.lang0=L;const t=t0;if(t&&t.scrollIntoView)try{t.scrollIntoView({block:'nearest',inline:'nearest'})}catch(e){}
    on.bubble.classList.remove('tour-in');void on.bubble.offsetWidth;on.bubble.classList.add('tour-in');
    place();if(focus)on.next.focus({preventScroll:true});
  }
  // put the spotlight on the step's thing and the bubble beside it: below if it fits, else above, else over the bottom
  function place(){
    const s=on.steps[on.i],L=on.lang();if(on.lang0!==L){on.lang0=L;show(false)} // the language changed underneath
    const r=s.at&&!on.asking?shown($(s.at)):null,vw=innerWidth,vh=innerHeight,pad=6,gap=12;
    const key=r?[r.left,r.top,r.width,r.height].map(Math.round).join()+vw+'x'+vh:'none'+vw+'x'+vh;if(key===on.last)return;on.last=key;
    const b=on.bubble,bw=b.offsetWidth,bh=b.offsetHeight;
    if(!r){on.ring.className='tour-ring none';b.style.left=Math.round((vw-bw)/2)+'px';b.style.top=Math.round(Math.max(8,(vh-bh)/2))+'px';b.dataset.side='';return}
    const x=Math.max(2,r.left-pad),y=Math.max(2,r.top-pad),w=Math.min(vw-4,r.right+pad)-x,h=Math.min(vh-4,r.bottom+pad)-y;
    on.ring.className='tour-ring';Object.assign(on.ring.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
    let top,side;
    if(y+h+gap+bh<=vh-8){top=y+h+gap;side='below'}
    else if(y-gap-bh>=8){top=y-gap-bh;side='above'}
    else{top=vh-bh-8;side='over'} // a big thing (the whole fight): the bubble sits over its bottom edge
    const left=Math.min(vw-bw-8,Math.max(8,r.left+r.width/2-bw/2));
    b.style.left=Math.round(left)+'px';b.style.top=Math.round(top)+'px';b.dataset.side=side;
    b.style.setProperty('--tip',Math.round(Math.min(bw-22,Math.max(22,r.left+r.width/2-left)))+'px');
  }
  function stop(finished){
    if(!on)return;cancelAnimationFrame(on.raf);on.box.remove();const f=on.done;on=null;
    if(finished&&f)f();
  }
  return{run,stop,active:()=>!!on};
})();

// What each tour says. The app decides which screen gets which tour and when (js/app.js, tourFor).
const TOURS={
  // a new student making their hero for the first time
  make:[
    {at:'.creator .spot',say:['Hi, I’m Mochi! First, make your hero. This is you!','こんにちは、モチだよ！まずはきみのヒーローを作ろう。これがきみ！']},
    {at:'.creator .tabs',say:['Choose your hair, colours, clothes, hats and more here. There are lots of choices, so make it your own!','ここで髪型、色、服、帽子などを選べるよ。たくさんあるから、自分らしくしよう！']},
    {at:'.creator .grid',say:['Tap something to try it on. Locked ones open as you study, and the Shop has even more.','タップすると着てみられるよ。カギつきは勉強すると使えるようになるよ。ショップにはもっとあるよ。']},
    {at:'.creator .spot .small-btn',say:['Can’t decide? Tap here for a surprise look.','迷ったら、ここをタップしておまかせ！']},
    {at:'.creator .main',say:['Happy with it? Tap here. You can change your look any time later.','これでいい？ここをタップ。あとでいつでも変えられるよ。']},
  ],
  // the home screen: what each button is for
  home:[
    {at:'.home .spot',say:['Welcome to Eigo Tango! This is your home. Let me show you around.','英語単語へようこそ！ここがきみのホーム。案内するね。']},
    {at:'[data-tour=quiz]',say:['Every day from 12/25 to 1/7 there is a quiz of 15 words. Do it first each day! 12 or more right gets 3 stars, and every right answer gives gold.','12/25から1/7まで、毎日15問のクイズがあるよ。毎日まずこれをやろう！12問以上正解で星3つ。正解するたびにゴールドがもらえるよ。']},
    {at:'.home .days',say:['Your stars for each quiz day are kept here. Do the quiz every day for a streak and bonus gold!','クイズの日ごとの星がここに残るよ。毎日続けるとボーナスゴールド！']},
    {lock:1,at:'[data-tour=practice]',say:['Practice: answer words to attack monsters! Right answers win gold and take you to new stages and bosses.','れんしゅう：単語に答えてモンスターをたおそう！正解するとゴールドがもらえて、新しいステージやボスに進めるよ。']},
    {lock:1,at:'.home .shopgo',say:['The Shop: spend gold on clothes, pets and super rare ★ items.','ショップ：ゴールドで服やペット、超レア★アイテムが買えるよ。']},
    {lock:1,at:'.home .sqgo:not(.shopgo)',say:['The Square: meet classmates, play games together and decorate your own room.','広場：クラスメートに会ったり、一緒にゲームしたり、自分の部屋をかざったりできるよ。']},
    {lock:1,at:'.home .tiles',say:['The leaderboard, your word book, and My look to change your hero any time.','ランキング、単語帳、それにいつでも見た目を変えられるマイルックだよ。']},
    {at:'.home .mailbtn',say:['Messages from your teacher arrive here.','先生からのメッセージはここに届くよ。']},
    {at:'header .tools',say:['Switch the sound and the game’s language (English or Japanese) here. Tap ? any time to see this guide again. Have fun!','ここで音と、ゲームの言葉（英語・日本語）を切り替えられるよ。英語で遊ぶと、もっと英語に強くなれるかも！?をタップすると、いつでもこの案内が見られるよ。楽しんでね！']},
  ],
  // the village square, the first time in a room
  square:[
    {at:'.sq-stage',say:['This is the Square! Classmates in this room are here live. Tap the snow to walk, and tap someone to say hello.','ここが広場！この部屋のクラスメートがリアルタイムでいるよ。雪をタップして歩こう。だれかをタップするとあいさつできるよ。']},
    {at:'.sq-play',say:['Play games with classmates: sled race, snowball fight, tug of war, reversi and ice fishing.','クラスメートとゲームしよう：そりレース、雪合戦、綱引き、リバーシ、氷の釣り。']},
    // the house's name tag when it is in view; on a wide screen it can be off to the side, and Play has My room too
    {at:()=>{const h=document.querySelector('.sq-spot[data-k=in]'),r=h&&h.getBoundingClientRect();return r&&r.width>2&&r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight?h:document.querySelector('.sq-play')},
      say:['You have your own room! Find the house with the heart, or choose My room under Play. Decorate it with gold, and friends can visit!','きみの部屋があるよ！ハートの家か、「あそぶ」の「マイルーム」から行けるよ。ゴールドでかざって、友だちに遊びに来てもらおう！']},
    {at:'.sq-acts',say:['Wave, cheer or throw a snowball!','手をふったり、よろこんだり、雪玉を投げたりできるよ！']},
    {at:'.sq-exit',say:['Change rooms here. Have fun!','ここで部屋を変えられるよ。楽しんでね！']},
  ],
  // the first practice fight
  practice:[
    {at:'.practice .arena',say:['This is a practice fight! Each right answer is an attack on the monster.','れんしゅうバトルだよ！正解するたびにモンスターに攻撃！']},
    {at:'.practice .ask',say:['Choose or type the answer here. A wrong answer lets the monster hit you, so take care!','ここで答えを選ぶか入力しよう。まちがえるとモンスターの攻撃を受けるから気をつけて！']},
    {at:'.practice .hud.me',say:['Your level and life. Right answers in a row make a streak and hit harder.','きみのレベルとライフ。連続で正解すると、もっと強い攻撃になるよ。']},
    {at:'.practice .stage',say:['Beat enough monsters to reach the next stage. A boss waits at the end of each area!','モンスターをたおして次のステージへ。エリアの最後にはボスが待っているよ！']},
    {at:'.practice .skills',say:['Special moves fill up as you answer. Tap one when it is ready.','答えるたびに必殺技がたまるよ。たまったらタップ！']},
    {at:'.practice .shop',say:['Spend gold here to get stronger: attack, life and more gold.','ゴールドで強くなろう：攻撃、ライフ、ゴールドアップ。']},
    {at:'.practice .opener',say:['More powers and helpers are in here. Good luck!','ここにもっとたくさんのパワーや助っ人があるよ。がんばって！']},
  ],
};
if(typeof module!=='undefined')module.exports={TOURS};
