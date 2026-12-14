'use strict';
// The leaderboard: the top three stand on blocks, everyone else is in pages under them. Ranked by words mastered.
const Board=(()=>{
  const CLASSES=['11','12','13'],row=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)*2.9;
  let rows=null,state='',group='',page=0,at=0;
  const better=(a,b)=>b[1]-a[1]||b[2]-a[2]||b[3]-a[3]; // words, then stage, then level; the same on all three = the same place
  function ranked(list){const l=list.slice().sort((a,b)=>better(a,b)||a[0]-b[0]);let place=0;return l.map((r,i)=>{if(!i||better(l[i-1],r))place=i+1;return{num:String(r[0]),words:r[1],stage:r[2],level:r[3],quizzes:r[4],look:r[5],place}})}
  // the last board is kept on the device, so it opens at once and works offline
  async function fetchRows(redraw){
    if(!SHEET_URL){state=rows?'':'boardTest';return}
    if(Date.now()-at<30e3)return;
    if(!rows)state='wait';
    try{const r=await Store.post({act:'board'},20000);if(!r.ok||!Array.isArray(r.rows))state='boardSoon';else{rows=r.rows;state='';at=Date.now();Store.set('board',rows)}}
    catch(e){state='boardOff'}
    redraw();
  }
  function open(redraw){group='';page=0;rows=rows||Store.get('board')||null;state='';fetchRows(redraw)}

  // mine: this student's row from the device, always newer than the Sheet's
  function view({el,button,t,spot,mine,leave}){
    const me=String(mine[0]),all=(rows||[]).filter(r=>String(r[0])!==me).concat([mine]),of=g=>all.filter(r=>String(r[0]).startsWith(g));
    const count=n=>[el('b','',n),el('small','',t(n===1?'word1':'wordN'))];
    const podium=el('div','podium'),tabs=el('div','groups'),list=el('ol','ranks'),pager=el('div','turn'),you=el('div','own');
    const face=look=>{const c=el('canvas','hero head');heroPaint(c,cleanLook(look),{},'hat');c.setAttribute('aria-hidden','true');return c};
    const line=r=>[el('span','place',r.place),face(r.look),el('span','who',r.num),el('span','more',t('stage',{n:r.stage})),el('span','extra',t('level',{n:r.level})),el('span','extra',t('quizN',{n:r.quizzes})),el('span','words',count(r.words))];
    let fit=0;
    function fill(){
      const l=ranked(of(group)),rest=l.slice(3),pages=Math.max(1,Math.ceil(rest.length/Math.max(1,fit)));page=Math.max(0,Math.min(page,pages-1));
      list.replaceChildren(...rest.slice(page*fit,page*fit+fit).map(r=>el('li',r.num===me?'me':'',line(r))));
      if(!rest.length)list.append(el('li','empty',t(state||'boardEmpty')));
      const turn=(d,label,sign)=>{const b=button('plain',sign,()=>{page+=d;fill()});b.setAttribute('aria-label',t(label));b.disabled=page+d<0||page+d>=pages;return b};
      pager.replaceChildren(turn(-1,'pageBack','‹'),el('span','',(page+1)+' / '+pages),turn(1,'pageNext','›'));pager.style.visibility=pages>1?'':'hidden';
    }
    function draw(){
      const l=ranked(of(group));
      podium.replaceChildren(...[1,0,2].map(i=>{const r=l[i];if(!r)return el('div','stand p'+(i+1)+' none',el('div','block',el('i','',i+1)));
        return el('div','stand p'+(i+1)+(r.num===me?' me':''),heroCanvas(cleanLook(r.look),''),el('div','block',el('i','',r.place),el('span','who',r.num),el('span','words',count(r.words))))}));
      tabs.replaceChildren(...['',...CLASSES].map(g=>{const b=button('group'+(g===group?' on':''),[el('span','',g?t('classN',{n:g[1]}):t('everyone')),el('small','',of(g).reduce((a,r)=>a+r[1],0))],()=>{group=g;page=0;draw()});b.setAttribute('aria-pressed',g===group);return b}));
      // your own place is always in view; pressing it goes to your page
      const own=ranked(of(me.startsWith(group)?group:'')).find(r=>r.num===me),b=button('me-row',[el('span','tagged',t('you')),...line(own)],()=>{if(!me.startsWith(group))group='';const k=ranked(of(group)).findIndex(r=>r.num===me);page=k>2?Math.floor((k-3)/Math.max(1,fit)):0;draw()});
      b.querySelector('.head').dataset.hero='';you.replaceChildren(b);fill();
    }
    draw();
    // as many lines as the window has room for, so the page itself never scrolls
    new ResizeObserver(()=>{const n=Math.max(1,Math.floor(list.clientHeight/row()+.02));if(n!==fit){const first=page*fit;fit=n;page=Math.floor(first/n);fill()}}).observe(list);
    const note=state&&rows?el('p','soft old',t(state==='boardSoon'?'boardSoon':'boardKept')):el('p','soft',t('rankBy'));
    return el('div','board',spot('RANK',podium),el('section','card',el('h1','',t('ranks')),note,tabs,list,pager,you),button('exit',t('exit'),leave));
  }
  return{open,view,ranked};
})();
