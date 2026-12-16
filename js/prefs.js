'use strict';
// Settings kept on this device (the ⚙ in the header): text size, the practice clock, and reading words aloud.
// size: 0 normal, 1 large, 2 extra large; clock: 'on', 'slow' (twice the time) or 'off'; auto: read the word after each answer
const Prefs=(()=>{
  const FRESH={size:0,clock:'on',auto:false};
  const get=()=>{const p=Store.get('prefs');return{...FRESH,...(p&&typeof p==='object'?p:{})}};
  // text size: a class on <html> that the reading text (questions, meanings, lists) grows with, in css/style.css
  const apply=()=>{const{size}=get(),h=document.documentElement;h.classList.toggle('ts1',size===1);h.classList.toggle('ts2',size===2)};
  const set=o=>{Store.set('prefs',{...get(),...o});apply()};
  apply();
  return{get,set,apply};
})();

// Reading English words aloud with the device's own voice: nothing to download, so it works on slow networks too.
// Never during the daily quiz, where hearing a word would give the answer away.
const Say=(()=>{
  const ok=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';
  let voice=null;
  // a clear English voice: one on the device first (it starts faster and works offline), American or British
  const choose=()=>{if(!ok)return;const v=speechSynthesis.getVoices().filter(x=>/^en[-_]/i.test(x.lang));
    voice=v.find(x=>x.localService&&/en[-_]US/i.test(x.lang))||v.find(x=>x.localService&&/en[-_]GB/i.test(x.lang))||v.find(x=>x.localService)||v.find(x=>/en[-_]US/i.test(x.lang))||v[0]||null};
  if(ok){choose();if(speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',choose);else speechSynthesis.onvoiceschanged=choose}
  function word(text){
    if(!ok||!text)return;
    try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(text).replace(/[~～]/g,' '));u.lang=voice?voice.lang:'en-US';if(voice)u.voice=voice;u.rate=.85;speechSynthesis.speak(u)}catch(e){}
  }
  // a small 🔊 button that reads one word; label: what a screen reader says for it
  function button(text,label){
    const b=document.createElement('button');b.type='button';b.className='hear';b.append(icon('sound'));
    b.setAttribute('aria-label',label);b.title=label;
    b.onclick=e=>{e.stopPropagation();word(text);b.classList.remove('saying');void b.offsetWidth;b.classList.add('saying')};
    if(!ok)b.hidden=true;return b;
  }
  return{ok,word,button};
})();
