'use strict';
// The game's own keyboard for typed answers. On touch screens the phone's keyboard stays closed (inputmode none), so it never
// covers the question or pushes the page about. Computers keep their real keyboard (?keys=1 shows this one anyway, to try it).
// Spaces and hyphens do not count when an answer is marked (QuizCore.norm), so letters, a space and delete are all it needs.
const Keys=(()=>{
  const ROWS=['qwertyuiop','asdfghjkl','_zxcvbnm<'];
  const wanted=()=>/[?&]keys=1/.test(location.search)||matchMedia('(pointer:coarse)').matches;
  // inp: the answer box. Returns the keyboard to put under it, or null where the real keyboard is used
  function make(inp,lang=0){
    if(!wanted())return null;
    inp.setAttribute('inputmode','none');
    const put=v=>{if(inp.disabled)return;inp.value=v.slice(0,inp.maxLength>0?inp.maxLength:40);inp.dispatchEvent(new Event('input',{bubbles:true}))};
    const press=c=>{const v=inp.value;if(c==='<')put(v.slice(0,-1));else if(c==='_'){if(v&&!v.endsWith(' '))put(v+' ')}else put(v+c);if(typeof Sound!=='undefined'&&Sound.play)Sound.play('tap')};
    const pad=document.createElement('div');pad.className='keys';pad.setAttribute('role','group');pad.setAttribute('aria-label',lang?'キーボード':'Keyboard');pad.lang='en';
    for(const row of ROWS){
      const r=document.createElement('div');r.className='keyrow';
      for(const c of row){
        const b=document.createElement('button');b.type='button';b.className='key'+(c==='<'?' del':c==='_'?' space':'');
        b.textContent=c==='<'?'⌫':c==='_'?(lang?'空白':'space'):c;b.setAttribute('aria-label',c==='<'?(lang?'1文字消す':'Delete'):c==='_'?(lang?'空白':'Space'):c);
        // pressed straight away, and the answer box keeps its place and focus
        b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('down');press(c)});
        for(const k of['pointerup','pointerleave','pointercancel'])b.addEventListener(k,()=>b.classList.remove('down'));
        b.addEventListener('click',e=>{if(e.detail===0)press(c)}); // Enter or Space on the key itself
        r.append(b);
      }
      pad.append(r);
    }
    // holding delete keeps deleting
    const del=pad.querySelector('.del');let hold=0;
    del.addEventListener('pointerdown',()=>{clearInterval(hold);hold=setTimeout(()=>{hold=setInterval(()=>press('<'),90)},420)});
    for(const k of['pointerup','pointerleave','pointercancel'])del.addEventListener(k,()=>{clearTimeout(hold);clearInterval(hold)});
    return pad;
  }
  return{make,wanted};
})();
