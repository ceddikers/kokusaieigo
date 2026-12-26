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
    const enter=steps.enter; // enter(step): set the screen up for a step (open a list...); enter({}) puts it back at the end
    steps=steps.filter(s=>!s.when||s.when());
    steps=steps.filter(s=>!s.at||s.later||shown($(s.at))); // a step whose thing is not on this screen (a teacher's view, a narrow layout) is left out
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
    on={steps,enter,i:0,done,lang:lang||(()=>0),words,box,ring,bubble,text,count,skip,back,next,swap,pick,acts,ja,asking:!!(ask&&setLang),last:''};
    const choose=L=>{setLang(L);on.asking=false;show(true);if(typeof Sound!=='undefined')Sound.play('tick')};
    ja.onclick=()=>choose(1);en.onclick=()=>choose(0);swap.onclick=()=>{setLang(1-on.lang());show(false)};
    // a step with choose:{yes:[en,ja],no:[en,ja],fn(yes)} asks a question: its two buttons answer it and end the tour
    const answer=yes=>{const c=on&&!on.asking&&on.steps[on.i].choose;stop(true);if(c)c.fn(yes)};
    skip.onclick=()=>answer(false);back.onclick=()=>go(-1);next.onclick=()=>on.steps[on.i].choose?answer(true):go(1);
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
    if(on.enter)try{on.enter(on.steps[on.i])}catch(e){}
    const{L,p}=words(),s=on.steps[on.i],lastOne=on.i===on.steps.length-1;
    const t0=$(s.at),shut=s.lock&&t0&&(t0.disabled||t0.classList.contains('locked')||!!t0.querySelector('.locked'));
    on.text.textContent=s.say[L]+(shut?' '+p('locked'):'');on.say=on.text.textContent;on.count.textContent=(on.i+1)+' / '+on.steps.length;
    on.skip.textContent=p('skip');on.back.textContent=p('back');on.next.textContent=p(lastOne?'done':'next');
    on.skip.hidden=lastOne&&!s.choose;on.back.hidden=on.i===0;if(s.choose){on.next.textContent=s.choose.yes[L];on.skip.textContent=s.choose.no[L]}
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
    const b=on.bubble,room=s.beside===2&&r?Math.floor(vw-9-r.right-pad-gap):0;b.style.maxWidth=room>=240?room+'px':'';const bw=b.offsetWidth,bh=b.offsetHeight; // beside:2, the bubble gets a little narrower to fit there
    if(!r){on.ring.className='tour-ring none';b.style.left=Math.round((vw-bw)/2)+'px';b.style.top=Math.round(Math.max(8,(vh-bh)/2))+'px';b.dataset.side='';return}
    const x=Math.max(2,r.left-pad),y=Math.max(2,r.top-pad),w=Math.min(vw-4,r.right+pad)-x,h=Math.min(vh-4,r.bottom+pad)-y;
    on.ring.className='tour-ring';Object.assign(on.ring.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
    let top,side;
    if(y+h+gap+bh<=vh-8){top=y+h+gap;side='below'}
    else if(y-gap-bh>=8){top=y-gap-bh;side='above'}
    else if(on.steps[on.i].beside&&x+w+gap+bw<=vw-8){b.style.left=Math.round(x+w+gap)+'px';b.style.top=Math.round(Math.max(8,Math.min(vh-bh-8,y+(h-bh)/2)))+'px';b.dataset.side='beside';return} // beside: nothing of it may be covered
    else{top=vh-bh-8;side='over'} // a big thing (the whole fight): the bubble sits over its bottom edge
    const left=Math.min(vw-bw-8,Math.max(8,r.left+r.width/2-bw/2));
    b.style.left=Math.round(left)+'px';b.style.top=Math.round(top)+'px';b.dataset.side=side;
    b.style.setProperty('--tip',Math.round(Math.min(bw-22,Math.max(22,r.left+r.width/2-left)))+'px');
  }
  function stop(finished){
    if(!on)return;cancelAnimationFrame(on.raf);on.box.remove();const f=on.done,enter=on.enter;on=null;
    if(enter)try{enter({})}catch(e){}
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
    {at:'[data-tour=quiz]',say:['Every day from 12/22 to 1/10 there is a quiz of 15 words. Do it first each day! 12 or more right gets 3 stars, and every right answer gives gold.','12/22から1/10まで、毎日15問のクイズがあるよ。毎日まずこれをやろう！12問以上正解で星3つ。正解するたびにゴールドがもらえるよ。']},
    {at:'.home .days',say:['Your stars for each quiz day are kept here. Tap a day to see what you got right and wrong. Do the quiz every day for a streak and bonus gold!','クイズの日ごとの星がここに残るよ。日をタップすると、正解とまちがいが見られるよ。毎日続けるとボーナスゴールド！']},
    {lock:1,at:'[data-tour=practice]',say:['Practice: answer words to attack monsters! Right answers win gold and take you to new stages and bosses.','れんしゅう：単語に答えてモンスターをたおそう！正解するとゴールドがもらえて、新しいステージやボスに進めるよ。']},
    {when:()=>!raidOpen(),at:'.home .raidgo',say:['The Class Boss Raid: your whole class against giant bosses, from Christmas Day to Monday 12/28! The winning class and the students with the most damage get a special reward. The button counts down to it.','クラスボスレイド：12月25日(金)から28日(月)まで、クラスのみんなで巨大なボスに挑むよ！優勝したクラスと、ダメージをたくさんあたえた人には特別なごほうび！ボタンに、始まるまでの時間が出ているよ。']},
    {when:()=>raidOpen()&&!raidOver(),lock:1,at:'.home .raidgo',say:['The Class Boss Raid: your whole class against giant bosses! Fight twice a day until Monday 12/28, best with your friends. The winning class and the students with the most damage get a special reward!','クラスボスレイド：クラスのみんなで巨大なボスに挑むよ！28日(月)まで1日2回、友だちといっしょにたたかうのがおすすめ。優勝したクラスと、ダメージをたくさんあたえた人には特別なごほうび！']},
    {lock:1,at:'.home .shopgo',say:['The Shop: spend gold on clothes, pets and super rare ★ items.','ショップ：ゴールドで服やペット、超レア★アイテムが買えるよ。']},
    {lock:1,at:'.home .sqgo:not(.shopgo)',say:['The Square: meet classmates, play games together and decorate your own room.','広場：クラスメートに会ったり、一緒にゲームしたり、自分の部屋をかざったりできるよ。']},
    {lock:1,at:'.home .tiles',say:['The leaderboard, your word book, and My look to change your hero any time.','ランキング、単語帳、それにいつでも見た目を変えられるマイルックだよ。']},
    {at:'.home .mailbtn',say:['Messages from your teacher arrive here.','先生からのメッセージはここに届くよ。']},
    {at:'header .tools',say:['⚙ has the sound, bigger text, the practice clock and reading words aloud. The next button switches the game’s language (English or Japanese). Tap ? any time to see this guide again. Have fun!','⚙では音、文字の大きさ、れんしゅうの時計、単語の読み上げを変えられるよ。となりのボタンでゲームの言葉（英語・日本語）を切り替えられるよ。英語で遊ぶと、もっと英語に強くなれるかも！?をタップすると、いつでもこの案内が見られるよ。楽しんでね！']},
  ],
  // once, on the home screen, when there is a finished quiz to look back at
  answers:[
    {at:'.home .days',say:['New! Tap a quiz day you have finished to see all 15 words: what you got right ✓ and wrong ✗.','NEW！終わったクイズの日をタップすると、15問の答えが全部見られるよ。正解は✓、まちがいは✗！']},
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
  // the class boss, the first time it is opened: who, how strong, what for
  raid:[
    {at:'.raidbox',beside:1,say:['This is the class boss! Your whole class fights the same one, together. This is you, under the gold arrow.','これがクラスボス！クラスのみんなで、同じボスに力を合わせてたたかうよ。金の矢印の下がきみだよ。']},
    {at:'.rnav',say:['It has 10 million health! Everyone’s damage adds up. When it falls, a new boss comes with twice as much, again and again. How many can your class beat?','体力はなんと1000万！みんなのダメージが全部たまるよ。たおすと、体力が2倍の新しいボスが来る。それがずっと続くんだ。クラスで何体たおせるかな？']},
    {at:'.rends',say:['The raid ends when Monday 12/28 does, at midnight. The class with the most damage wins! The winning class and the students with the most damage get a special reward.','レイドは28日(月)の24時に終わるよ。ダメージの合計がいちばん多いクラスが優勝！優勝したクラスと、ダメージをたくさんあたえた人には、特別なごほうびがあるよ。']},
    {at:'.rhere',say:['This shows how many classmates are fighting right now. Fight at the same time and you see each other here, with every attack, live!','いま何人のクラスメートがたたかっているかがわかるよ。同じ時間にたたかうと、おたがいの姿と攻撃がその場で全部見えるんだ！']},
    {at:'.rhere',say:['Fighting together makes everyone stronger! Each student fighting at the same time gives everyone +3% damage, up to +120%. Invite classmates who like Practice mode to join in!','いっしょにたたかうと、みんなが強くなる！同じ時間にたたかう人が1人ふえるごとに、全員のダメージが3%アップ（最大120%）。れんしゅうモードが好きなクラスメートも、さそってみよう！']},
    {at:'.rcamp .tabs',say:['The chart below shows how much damage each classmate has done to this boss. Tap “Whole raid” for everyone’s total, and how many bosses your class has beaten.','下の表は、だれがこのボスにどれだけダメージをあたえたかだよ。「レイド全体」をタップすると、全員の合計と、クラスでたおしたボスの数が見られるよ。']},
    {at:'.rprize',say:['When the boss falls, everyone who fought gets gold. More fights, more gold! And whoever did the most damage wins this special item.','ボスをたおすと、たたかった全員がゴールドをもらえるよ。回数が多いほど多い！そして、ダメージ1位の人だけがこの特別なアイテムをもらえるんだ。']},
    {at:'.rgifts',later:1,rtab:2,say:['And here are the big prizes! The 3 students with the most damage in each class get the Nine-Tailed Fox. Everyone in the winning class gets the Crane Wings. You can look at them here any time.','そして、これが特別な賞品！各クラスでダメージの合計が1〜3位の人は「九尾の狐」、優勝したクラスは全員が「千羽鶴の翼」をもらえるよ。ここでいつでも見られるんだ。']},
    {at:'.rcamp>.main',say:['You can fight twice a day, 3 minutes each time. Tap here to start. Tip: choose a time with your friends and fight together!','たたかえるのは1日2回、1回3分。ここをタップするとスタート。友だちと時間を決めて、いっしょにたたかうのがおすすめ！']},
  ],
  // rtab: which tab of the camp the step needs (TOURS.raid.enter opens it). At the end the prizes stay open
  // and the first time in its fight. The fight waits meanwhile (js/raid.js, battle). show: Mochi lets the boss show one of its attacks (0 or 1); it does no harm
  raidFight:Object.assign([
    {at:'.raidhud',say:['The fight is on! At the top you see the boss’s health and your time. The heart is your own health. The clock waits while I explain.','たたかいスタート！上にあるのがボスの体力と残り時間。ハートがきみの体力だよ。説明しているあいだ、時計は止まっているよ。']},
    {at:'.practice.raid .ask',say:['Answer the question to attack! Right answers do the most damage, and several in a row do even more. In between, you keep hitting by yourself.','問題に答えて攻撃しよう！正解が一番大きなダメージになるよ。続けて正解するともっと強い！答えるあいだも、きみは自動で攻撃しているよ。']},
    {at:'.raidbox',show:0,beside:1,say:['The boss hits back at everyone at once! A red line warns you first. A big hit takes your health. At 0 you are knocked out, and right answers get you up sooner.','ボスは全員に向かって攻撃してくるよ！その前に赤い文字で知らせるね。大ダメージで体力がへって、0になるとダウン。正解するほど早く復活できるよ。']},
    {at:'.raidbox',show:1,beside:1,say:['Some attacks freeze you: one right answer breaks the ice. Others lock your skills for a few seconds. You never lose what you have already done, so go all out!','こおらされたら、1問正解すれば動けるよ。技を少しのあいだふうじる攻撃もある。もうあたえたダメージはへらないから、思いきりいこう！']},
    {at:'.rskills',say:['Right answers fill up your skills. When one shines, tap it! Frost breaker and Blizzard hit hard, Hot cocoa heals you, and Snow fort blocks big hits.','正解すると技がたまるよ。光ったらタップ！フロスト斬りとブリザードは大ダメージ、ホットココアは回復、かまくらは大ダメージをふせぐよ。']},
    {at:'.rmeter',say:['This is the damage chart, live. Can you get to number 1?','これはリアルタイムのダメージ順位。1位になれるかな？']},
    {at:'.practice.raid .ask',say:['One more thing: below half its health, the boss gets angry and attacks faster. Ready? Go!','最後にひとつ。体力が半分より少なくなると、ボスは怒って攻撃が速くなるよ。じゅんびはいい？それじゃ、スタート！']},
  ],{enter:s=>{const P=Practice.peek();if(P&&P.demo)P.demo(s.show)}}),
  // New Winter. First on the home screen, once, for everybody who is past the boss of stage 30 (also those who were long before it came)
  winterNew:(go,quiz)=>[
    {at:'.wintergo',say:['Wow, you are past the boss of stage 30! Something new is open for you: New Winter.','すごい、ステージ30のボスをこえたね！きみのために新しいものが開いたよ：「新しい冬」！']},
    {when:()=>quiz,at:'.wintergo',say:['It is only for practice. Your daily quizzes are not part of it: quiz scores, stars and streak all stay the same.','これは「れんしゅう」だけのものだよ。毎日のクイズは関係ないから、クイズの点数、星、連続記録は変わらないよ。']},
    {at:'.wintergo',say:['You climb again from stage 1, but stronger than before. Nothing starts until you say so. Shall I show you how it works?','ステージ1から、前より強くなってもう一度のぼるよ。きみが決めるまで何も始まらないから安心してね。どんなものか見てみる？'],
      choose:{yes:['Show me!','見たい！'],no:['Later','あとで'],fn:yes=>{if(yes)go()}}},
  ],
  // then on its own screen. wtab: which tab the step needs (TOURS.winter.enter opens it)
  winter:[
    {wtab:1,at:'.winter .tabs .tab:nth-child(2)',say:['This is New Winter. When you have beaten the boss of stage 30, you can climb again from stage 1.','これが「新しい冬」。ステージ30のボスをたおしたら、ステージ1からもう一度のぼれるよ。']},
    {wtab:1,later:1,at:'.winter .wgain',say:['You get snow crystals for starting again. The higher your stage, the more you get. So you can start now, or climb higher first!','始めると雪の結晶がもらえるよ。ステージが高いほどたくさん！今始めてもいいし、もっとのぼってからでもいいよ。']},
    {wtab:1,later:1,at:'.winter .wlist.goes',say:['These start again: your stage, level, gold, upgrades, passives and helpers. Spend your gold in the Shop first!','これは最初からになるよ：ステージ、レベル、ゴールド、強化、パッシブ、お助け。ゴールドは先にショップで使っておこう！']},
    {wtab:1,later:1,at:'.winter .wlist.stays',say:['You keep all of these. Your words and stars never go away, and the leaderboard still shows your highest stage.','これは全部そのまま。単語と星は絶対になくならないよ。ランキングにも、いちばん高いステージがそのまま出るよ。']},
    {when:()=>!!document.querySelector('.winter.hasquiz'),wtab:1,later:1,at:'.winter .wlist.stays',say:['The daily quizzes are not part of New Winter. Your quiz scores, stars, streak and quiz gold don’t change, and you still do the quiz every day.','毎日のクイズは「新しい冬」には入らないよ。クイズの点数、星、連続記録、クイズでもらえるゴールドは変わらないよ。クイズは今までどおり毎日やろうね。']},
    {wtab:0,later:1,at:'.winter .perks',say:['Spend crystals here, in the Crystal shop. These powers stay for good, so you climb faster and further every time.','結晶はこの「結晶ショップ」で使おう。ここの力はずっとなくならないから、毎回もっと速く、もっと遠くまで行けるよ。']},
    {wtab:0,at:'.winter .shop-gold',say:['Your crystals are counted here. Visiting bosses give you some too.','結晶の数はここ。お客さんのボスからももらえるよ。']},
    {wtab:1,later:1,at:'.winter .shop-act .main',say:['Ready? Start here. I will ask you one more time, so you can’t do it by accident. There is no hurry!','準備ができたらここから。もう一度聞くから、まちがえて始まることはないよ。あわてなくてだいじょうぶ！']},
  ],
  // Evolve and the class castle: the first time a student opens each (the castle lies over the page, js/castle.js, with a ? of its own)
  evolve:[
    {at:'.evolve .shop-grid',say:['This is Evolve! Make the things you wear shine. First, tap a piece you have. The tabs above show your outfits, hats and more.','ここは「進化」！持っている服や道具をかがやかせよう。まず、ひとつタップしてね。上のタブで、服やぼうしなどを切りかえられるよ。']},
    {at:'.evolve .evo-steps',say:['There are 3 steps, and each one looks better than the last. Tap one to see it on you first. Looking is free! You get them in order.','進化は3段階。進むほどすごくなるよ。タップすると、買う前にためせるよ。見るだけなら無料！順番に進化させてね。']},
    {at:'.evolve .shop-act .main',say:['Like it? Pay with gold here. It is only for looks, so it does not make you stronger in fights.','気に入ったら、ここでゴールドをはらおう。変わるのは見た目だけで、バトルで強くなるわけではないよ。']},
  ],
  castle:[
    {beside:2,at:'.castle .cs-scene',say:['This is your class’s castle! Everyone in your class builds it together. It grows in 10 steps, and you can see it in the village too.','これはきみのクラスの城！クラスのみんなでいっしょに作るよ。10段階で大きくなって、村からも見えるよ。']},
    {at:'.castle .cs-bar',say:['This bar shows how close the next step is. Gold from everyone in your class fills it.','次の段階まであとどのくらいか、ここでわかるよ。クラスみんなのゴールドでたまっていくよ。']},
    {at:'.castle .cs-gives',say:['Each step makes everyone in your class stronger in Practice, even if you gave no gold. Tap here to see what all 10 steps give.','お城が大きくなるたびに、れんしゅうでクラス全員が強くなるよ。ゴールドをおくっていなくてもだいじょうぶ。ここをタップすると、10段階のボーナスが全部見られるよ。']},
    {at:'.castle .cs-who',say:['Tap here to see who in your class has given gold, and how much. The most is at the top.','ここをタップすると、クラスのだれがどのくらいゴールドをおくったか、多い順に見られるよ。']},
    {when:()=>!document.querySelector('.castle.full'),at:'.castle .cs-amounts',say:['To help, choose how much gold to give, then tap the button below. A little is fine, and you don’t have to give.','手伝うときは、おくるゴールドをえらんで、下のボタンをタップ。少しでもだいじょうぶ。おくらなくてもいいよ。']},
    {when:()=>!document.querySelector('.castle.full'),at:'.castle .cs-give',say:['Be careful: gold you give does not come back! But the castle stays, and so do its bonuses for your class.','気をつけてね。おくったゴールドはもどらないよ！でも、お城とクラスのボーナスはずっとのこるよ。']},
  ],
  // the first practice fight, then the passives list (the tour opens it, and closes it again at the end)
  practice:[
    {at:'.practice .arena',say:['This is Practice! Answer words to fight monsters. You can play as long as you like, and every word you learn makes you stronger.','ここは「れんしゅう」！単語に答えてモンスターとたたかおう。好きなだけ遊べて、覚えた単語の分だけ強くなれるよ。']},
    {at:'.practice .ask',say:['There are 4 kinds of question: the meaning, the English word, fill the blank, and typing. After the first one a clock runs, so answer quickly! A wrong answer lets the monster hit you.','問題は4種類：意味をえらぶ、英単語をえらぶ、空所をうめる、つづりを入力する。2問目から時計が動くから、すばやく答えよう！まちがえるとモンスターの攻撃を受けるよ。']},
    {at:'.practice .stars-left',say:['Each word can get 3 stars: 2 right answers for the 1st star, 4 for the 2nd and 6 for the 3rd. Stars are never lost, and a word you miss comes back soon. The leaderboard counts your 3-star words!','単語ごとに星が3つまで。2回正解で1つ目、4回で2つ目、6回で3つ目。星はへらないよ。まちがえた単語はまたすぐ出るよ。ランキングは星3つの単語の数で決まるよ！']},
    {at:'.practice .hud.me',say:['Your level, life and experience. Right answers raise your level (typed answers count double). Answers in a row make a streak: up to 3 times the damage!','きみのレベル、ライフ、経験値。正解でレベルアップ（入力問題は2倍）。連続正解でダメージが最大3倍になるよ！']},
    {at:'.practice .stage',say:['Beat 5 monsters to clear a stage. Every 10th stage is a boss that attacks by itself, so be quick! If a boss wins, you train a little and try again. Every 50 stages there is a new place.','モンスターを5ひきたおすと次のステージへ。10ステージごとにボス！ボスは自分から攻撃してくるから急いで。負けたら少し特訓して、また挑戦しよう。50ステージごとに新しい場所へ行けるよ。']},
    {at:'.practice .skills',say:['Skills: tap here to open them. Frost breaker, Hot cocoa, Golden bell, Blizzard and Snow fort open as you level up (3, 5, 8, 12 and 16), fill up with right answers, and glow when ready.','必殺技：ここをタップして開こう。フロスト斬り・ホットココア・黄金のベル・ブリザード・かまくらがレベル3・5・8・12・16で使えるようになって、正解するとたまるよ。光ったら使える！']},
    {at:'.practice .shop',say:['Upgrades: spend gold on Attack, Speed (faster free hits), more Gold from each monster, or Answer: a right answer hits for 2 times your attack, and this makes it more. Each one costs a little more than the last.','強化：ゴールドで「攻撃」「速さ（自動攻撃が速くなる）」「もらえるゴールド」「正解」を上げよう。正解の攻撃は攻撃力の2倍。「正解」を上げるともっと強くなるよ。上げるたびに少し高くなるよ。']},
    {at:'.practice .opener',say:['And this is Passives! Let’s open it and look inside.','そしてこれが「パッシブ」！開いて中を見てみよう。']},
    {later:1,shelf:1,at:'.practice .shelf .passives',say:['Passives are powers that work all by themselves: buy them once, then any hit can set one off, like icicles, healing petals, a lucky cat with gold, or lightning. Right answers set them off more often. Buy more levels to make them stronger.','パッシブは、自動で発動する力だよ。一度買えば、攻撃するたびに発動するチャンス：つらら、回復の花びら、金貨を持ってくる招き猫、雷など。正解するともっと発動しやすいよ。レベルを上げるともっと強くなるよ。']},
    {later:1,shelf:1,at:()=>{const h=[...document.querySelectorAll('.practice .passives h2')].find(e=>e.getClientRects().length&&e.offsetParent&&e!==e.parentNode.firstElementChild);return h||document.querySelector('.practice .shelf .turn')},
      say:['Turn the pages for more. Big moves are rare, huge attacks: their chance (the ★ % in the fight) goes up with every right answer. Helpers give you more time, sometimes stop the clock, or save your streak once.','ページをめくるともっとあるよ。「大技」はめったに出ないけど超強力！正解するたびに発動の確率（バトルの★%）が上がるよ。「お助け」は時間をのばしたり、時計を止めたり、連続正解を1回守ってくれるよ。']},
    {later:1,shelf:1,at:'.practice .shelf > .main',say:['The clock waits while this list is open. Tap here to go back to the words. Good luck!','このリストを開いている間は時計が止まるよ。ここをタップすると単語にもどるよ。がんばって！']},
  ],
  // the first daily quiz question
  quiz:[
    {at:'.quiz .walk',say:['This is today’s quiz: 15 questions. Your hero walks one stone closer to the star with each answer.','今日のクイズだよ：15問。答えるたびに、ヒーローが星に向かって1歩ずつ進むよ。']},
    {at:'.quiz .say',say:['Read the sentence and choose the word that fits the blank. The Japanese helps you.','文を読んで、空所に合う単語をえらぼう。日本語がヒントになるよ。']},
    {at:'.quiz .typing .meanings',say:['Read the meaning and type the English word. The first letter and the lines show how long it is.','意味を読んで、英単語を入力しよう。最初の文字と線の数がヒントだよ。']},
    {at:'.quiz .typing .main~.plain',say:['Not sure? Tap “I don’t know” instead of guessing. After the quiz you can see all the right answers.','わからないときは「わからない」をタップしよう。クイズのあとで、正しい答えを全部見られるよ。']},
    {at:'.quiz .card .main',say:['There is no clock, so take your time. You can’t go back, and the quiz is only once a day. You can’t start it again, so finish it in one go!','時間制限はないから、ゆっくり考えてね。前の問題にはもどれないよ。クイズは1日1回だけで、やり直しはできないから最後までやろう！']},
    {say:['12 or more right gets 3 stars, and every right answer gives gold. Do it every day for a streak: up to twice the gold! Good luck!','12問以上正解で星3つ。正解するたびにゴールドがもらえるよ。毎日続けると、ゴールドが最大2倍！がんばって！']},
  ],
};
// practice's passives list: open while the tour is on its steps, shut otherwise (and when the tour ends)
TOURS.practice.enter=s=>{const sh=document.querySelector('.practice .shelf');if(!sh||!!s.shelf===!sh.hidden)return;
  const b=document.querySelector(s.shelf?'.practice .opener':'.practice .shelf > .main');if(b)b.click()};

// second-years: no daily quiz, practice only, on their own words (QuizCore.SECOND_WORDS) and with only second-years around them
{
  const r=typeof QuizCore!=='undefined'?QuizCore.SECOND_WORDS.join('–'):'627–1000';
  TOURS.home2=[
    {at:'.home .spot',say:['Welcome to Eigo Tango! This is your home. Let me show you around.','英語単語へようこそ！ここがきみのホーム。案内するね。']},
    {at:'[data-tour=practice]',say:[`Practice is your game! Answer words ${r} from your book to fight monsters. There is no daily quiz for you, so play any time, as much as you like.`,`「れんしゅう」がきみのメインのゲーム！単語帳の${r}番の単語に答えて、モンスターをたおそう。きみには毎日のクイズはないから、好きなときに好きなだけ遊べるよ。`]},
    {at:'[data-tour=words]',say:['Your word book keeps every word you meet. The words you miss are kept too, so you can practise just those.','単語帳には、出てきた単語が全部残るよ。まちがえた単語も残るから、それだけをれんしゅうすることもできるよ。']},
    {at:'[data-tour=ranks]',say:['The leaderboard is for second-years only. Get words to 3 stars to climb it!','ランキングは2年生だけのものだよ。単語を星3つにして、上をめざそう！']},
    {when:()=>!raidOpen(),at:'.home .raidgo',say:['The Class Boss Raid: your whole class against giant bosses, from Christmas Day to Monday 12/28! The winning class and the students with the most damage get a special reward. The button counts down to it.','クラスボスレイド：12月25日(金)から28日(月)まで、クラスのみんなで巨大なボスに挑むよ！優勝したクラスと、ダメージをたくさんあたえた人には特別なごほうび！ボタンに、始まるまでの時間が出ているよ。']},
    {when:()=>raidOpen()&&!raidOver(),at:'.home .raidgo',say:['The Class Boss Raid: your whole class against giant bosses! Fight twice a day until Monday 12/28, best with your friends. The winning class and the students with the most damage get a special reward!','クラスボスレイド：クラスのみんなで巨大なボスに挑むよ！28日(月)まで1日2回、友だちといっしょにたたかうのがおすすめ。優勝したクラスと、ダメージをたくさんあたえた人には特別なごほうび！']},
    {at:'.home .shopgo',say:['The Shop: spend the gold you win in practice on clothes, pets and super rare ★ items.','ショップ：れんしゅうでもらったゴールドで、服やペット、超レア★アイテムが買えるよ。']},
    {at:'.home .sqgo:not(.shopgo)',say:['The Square: meet other second-years, play word games together and decorate your own room.','広場：ほかの2年生に会ったり、一緒に単語ゲームをしたり、自分の部屋をかざったりできるよ。']},
    {at:'[data-tour=dress]',say:['My look: change your hero any time.','マイルック：いつでもヒーローの見た目を変えられるよ。']},
    {at:'.home .mailbtn',say:['Messages from your teacher arrive here.','先生からのメッセージはここに届くよ。']},
    {at:'header .tools',say:['⚙ has the sound, bigger text, the practice clock and reading words aloud. The next button switches the game’s language (English or Japanese). Tap ? any time to see this guide again. Have fun!','⚙では音、文字の大きさ、れんしゅうの時計、単語の読み上げを変えられるよ。となりのボタンでゲームの言葉（英語・日本語）を切り替えられるよ。英語で遊ぶと、もっと英語に強くなれるかも！?をタップすると、いつでもこの案内が見られるよ。楽しんでね！']},
  ];
  // the practice tour, but its first step talks about their words
  TOURS.practice2=[
    {at:'.practice .arena',say:[`This is Practice! Answer words ${r} to fight monsters. It’s a great way to bring back the words from your book, and every word you learn makes you stronger.`,`ここは「れんしゅう」！${r}番の単語に答えてモンスターをたおそう。単語帳の単語を思い出すのにぴったり。覚えた単語の分だけ強くなれるよ。`]},
    ...TOURS.practice.slice(1)];
  TOURS.practice2.enter=TOURS.practice.enter;
}
// golden words while they are still locked. all: practice asks every word (second-years), so there is no next quiz to speak of
TOURS.golden=all=>[
  {at:'.practice .arena',say:['Have you heard about golden words? Each golden word gives attack +1%, for good.','「金の単語」って知ってる？金の単語1つにつき、攻撃がずっと+1%になるよ。']},
  {at:'.practice .focus.old',later:1,say:all?['First, master all of your words. This shows how many you have mastered so far. Get them all, and golden words open!','まずは、きみの単語を全部覚えよう。ここに、今までに覚えた数が出るよ。全部覚えたら、金の単語が始まる！']:['First, master every word for the next quiz. This shows how many you have mastered so far. Get them all, and golden words open!','まずは、次のクイズの単語を全部覚えよう。ここに、今までに覚えた数が出るよ。全部覚えたら、金の単語が始まる！']}];
// every word practice asks now is mastered: older words can be turned on, and mastered words can turn golden. kind: 'now' (a first-year
// during the quiz days), 'after' (the quizzes are over: practice asks every word already) or 'second'. fn(yes): what the student chose
TOURS.older=(kind,fn)=>{
  const gold={at:'.practice .focus.old',later:1,say:['Mastered words can turn golden! They come back 1, 2 and 4 days later, and you type them with no hint. Get all 3 checks right and the word is golden: attack +1%, for good.','覚えた単語は「金の単語」にできるよ！1日後、2日後、4日後にもう一度出るから、ヒントなしでつづりを入力しよう。3回とも正解で金の単語になって、攻撃がずっと+1%！']};
  const yes={yes:['Turn on','ONにする'],no:['Not now','今はしない'],fn};
  if(kind!=='now')return[
    {at:'.practice .arena',say:kind==='after'?['The daily quizzes are over, and practice now has every word. There is something new for you!','毎日のクイズは終わって、れんしゅうには全部の単語が出るよ。そこで、新しいお楽しみ！']:['Amazing! You have mastered every one of your words.','すごい！きみの単語を全部覚えたね。']},
    gold,{at:'.practice .focus.old',later:1,choose:yes,say:['Shall I turn golden words on? You can change it here any time.','金の単語をONにする？ここでいつでも変えられるよ。']}];
  return[
    {at:'.practice .arena',say:['Amazing! You have mastered every word for the next quiz.','すごい！次のクイズの単語を全部覚えたね。']},
    {at:'.practice .focus.old',later:1,say:['So here is something extra: you can turn on older words. Words from the quizzes before will come back in practice too.','そこで、おまけのお楽しみ：「前の単語」をONにできるよ。前のクイズの単語も、れんしゅうに出るようになるよ。']},
    {at:'.practice .ask',say:['Careful: older words will NOT be on the daily quizzes. They are only for you, to remember them for a long time.','注意：前の単語は、毎日のクイズには出ないよ！ずっと忘れないための、自分だけのれんしゅうだよ。']},
    gold,
    {at:'.practice .focus.old',later:1,choose:yes,say:['Shall I turn older words on? You can change it here any time. When new quiz words come, older words wait until you master those too.','前の単語をONにする？ここでいつでも変えられるよ。新しいクイズの単語が来たら、それを全部覚えるまで前の単語はお休みするよ。']}];
};
if(typeof module!=='undefined')module.exports={TOURS};
// New Winter's guide opens the tab each step is about
TOURS.raid.enter=s=>{const b=document.querySelectorAll('.rcamp .tabs .tab')[s.say?s.rtab||0:2];if(b&&!b.classList.contains('on'))b.click()};
TOURS.winter.enter=s=>{if(s.wtab===undefined)return;const b=document.querySelectorAll('.winter .tabs .tab')[s.wtab];if(b&&!b.classList.contains('on'))b.click()};
