'use strict';
// The daily quiz's rules, with no page code, so tools/test.js can check them.
const QuizCore=(()=>{
  const FIRST='2026-12-25',LAST='2027-01-07',OPTIONAL=['2027-01-01'];
  const days=[];for(let t=Date.UTC(2026,11,25);t<=Date.UTC(2027,0,7);t+=864e5)days.push(new Date(t).toISOString().slice(0,10));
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
  // 0001-0003 are for teachers trying the game: the quiz is open on any day, and they never show on the leaderboard
  const TEACHERS={'0001':'Bill','0002':'Ando','0003':'Ikemoto'};
  const isTest=s=>/^000[123]$/.test(s),validNumber=s=>/^1[123](0[1-9]|[123]\d|40)$/.test(s)||isTest(s);
  // The same date and hour always give the same 10 questions, whoever asks.
  // Each student has their own order of all the words, made from their number, and takes the next 10 each quiz day:
  // classmates get different quizzes, nobody meets a word twice, and opening it again the same day gives the same quiz.
  function makeQuiz(num,date,words,sentences){
    const all=days,d=Math.max(0,all.indexOf(date)),who=rng('eigo-tango|'+num),n=all.length;
    const blanksAll=shuffle(sentences,who).slice(0,5*n),used=new Set(blanksAll.map(s=>s.n));
    const typedAll=shuffle(words.filter(w=>!used.has(w.n)),who);
    const r=rng('eigo-tango|'+num+'|'+date),blanks=blanksAll.slice(5*d,5*d+5),typed=typedAll.slice(5*d,5*d+5);
    return typed.map(w=>({k:'type',n:w.n})).concat(blanks.map(s=>({k:'blank',n:s.n,c:shuffle([s.n,...s.x],r)})));
  }
  // Capitals, extra spaces, hyphens and full-width letters are forgiven. Spelling is not.
  const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\s\-‐-―−ー_]+/g,'');
  const typedRight=(w,s)=>[w.w,...(w.a||[])].some(a=>norm(a)===norm(s));
  // the letters shown as a hint: "d _ _ _ _ _"
  function slots(w){const h=w.h||1;let k=0;return[...w.w].map(c=>/[a-z]/i.test(c)?(k++<h?c:'_'):c)}
  const letters=w=>w.w.replace(/[^a-z]/gi,'').length;
  return{TEACHERS,FIRST,LAST,OPTIONAL,days,rng,shuffle,dateOf,isTest,validNumber,makeQuiz,norm,typedRight,slots,letters};
})();
if(typeof module!=='undefined')module.exports=QuizCore;
