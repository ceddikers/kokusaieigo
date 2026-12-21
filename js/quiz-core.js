'use strict';
// The daily quiz's rules, with no page code, so tools/test.js can check them.
const QuizCore=(()=>{
  const FIRST='2026-12-22',LAST='2027-01-10';
  // the words of each quiz day, in order from 12/22: all 1000 words, 401-1400, in the book's twenty parts (one a day)
  const RANGES=[[401,443],[444,490],[491,537],[538,583],[584,626],[627,670],[671,710],[711,755],[756,799],[800,842],
    [843,881],[882,923],[924,966],[967,1000],[1001,1061],[1062,1130],[1131,1197],[1198,1257],[1258,1330],[1331,1400]];
  const QUIZ=15,TYPED=8; // questions in a quiz, and how many of them are typed (the rest fill a blank)
  const days=[];for(let t=Date.UTC(2026,11,22);t<=Date.UTC(2027,0,10);t+=864e5)days.push(new Date(t).toISOString().slice(0,10));
  // quiz days done in a row, counting back from date (date itself counts if done)
  const streak=(date,done)=>{let n=0;for(let i=days.indexOf(date);i>=0&&done(days[i]);i--)n++;return n};
  // repeatable random numbers from a text seed
  function rng(seed){
    let h=1779033703^seed.length;
    for(let i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19}
    let a=h>>>0;
    return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  }
  function shuffle(list,r){const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  const pad=n=>String(n).padStart(2,'0');
  const dateOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  // the teachers' numbers: the quiz is open on any day, they see both years, and they never show on the leaderboard.
  // A number with no name yet ('') is kept for a teacher still to come and can't be signed in: write the name to open it
  // (and the same in sheet/Code.gs, TEACHER_NAMES).
  const TEACHERS={'0001':'Bill','0002':'Ando','0003':'Ikemoto','0004':'Fong','0005':'Iwasaki','0006':'Jonathan','0007':'Fukui','0008':''};
  // isTest: the teachers' numbers (named ones only). isTry: 1141, 1241, 1341, test students for checking the game; they play like students
  // GONE: students who moved to another school (12/15), so their numbers can't be used
  const GONE=['1225','1331','1337'];
  // isSecond: second-year students (2101-2140, 2201-2240, 2301-2340). They have no daily quiz: practice only, on SECOND_WORDS,
  // with their own leaderboard and their own Progress tab in the Sheet. Their words: the same book, 627-1000
  const SECOND_WORDS=[627,1000];
  const isTest=s=>/^000\d$/.test(s)&&!!TEACHERS[s],isTry=s=>/^1[123]41$/.test(s),isSecond=s=>/^2[123](0[1-9]|[123]\d|40)$/.test(s);
  const validNumber=s=>/^1[123](0[1-9]|[123]\d|40)$/.test(s)&&!GONE.includes(s)||isTest(s)||isTry(s)||isSecond(s);
  // 15 words from the day's words, a different pick for each student; the same student gets the same pick all day
  function makeQuiz(num,date,words,sentences){
    const[a,b]=RANGES[Math.max(0,days.indexOf(date))],r=rng('eigo-tango|'+num+'|'+date),sent=new Map(sentences.map(s=>[s.n,s]));
    const pick=shuffle(words.filter(w=>w.n>=a&&w.n<=b&&sent.has(w.n)),r).slice(0,QUIZ);
    return pick.slice(0,TYPED).map(w=>({k:'type',n:w.n})).concat(pick.slice(TYPED).map(w=>({k:'blank',n:w.n,c:shuffle([w.n,...sent.get(w.n).x],r)})));
  }
  // practice is on the next quiz's words: before 12/22 the first day's, and once today's quiz is done the next day's
  function practiceRange(date,quiz){
    let i=date<FIRST?0:days.indexOf(date);if(i<0)return[401,1400];
    if(quiz&&(quiz.done||quiz.fin))i++;return RANGES[i]||[401,1400];
  }
  // Capitals, extra spaces, hyphens and full-width letters are forgiven. Spelling is not.
  const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\s\-‐-―−ー_]+/g,'');
  // The first letter is already on the screen, so some students type only the rest: "evice" for d_____ (device) is right too.
  // Where more letters are shown (rec____), leaving out all the shown ones is also right.
  const typedRight=(w,s)=>{const g=norm(s);return!!g&&[w.w,...(w.a||[])].some(a=>{const x=norm(a);return g===x||g===x.slice(1)||g===x.slice(w.h||1)})};
  // the letters shown as a hint: "d _ _ _ _ _"
  function slots(w){const h=w.h||1;let k=0;return[...w.w].map(c=>/[a-z]/i.test(c)?(k++<h?c:'_'):c)}
  const letters=w=>w.w.replace(/[^a-z]/gi,'').length;
  return{streak,TEACHERS,FIRST,LAST,RANGES,QUIZ,practiceRange,days,rng,shuffle,dateOf,GONE,isTest,isTry,isSecond,SECOND_WORDS,validNumber,makeQuiz,norm,typedRight,slots,letters};
})();
if(typeof module!=='undefined')module.exports=QuizCore;
