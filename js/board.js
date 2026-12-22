'use strict';
// The leaderboard: the top three stand on blocks, everyone else is in one list under them that scrolls. Ranked by words mastered.
// Each year has its own board: first-years (1xxx) see first-years, second-years (2xxx) see second-years. Teachers switch between them.
// The Sheet only sends a student their own year's rows (it is asked with their number and PIN), so the other year never reaches them.
const Board=(()=>{
  let rows=null,raid=null,tried=0,state='',group='',at=0,by='words',grade='1',asker='';
  // two boards: words with 3 stars (then stage, then level), or right answers in practice (then words). Equal = the same place
  const better=(a,b)=>by==='right'?(b[6]||0)-(a[6]||0)||b[1]-a[1]:b[1]-a[1]||b[2]-a[2]||b[3]-a[3];
  function ranked(list){const l=list.slice().sort((a,b)=>better(a,b)||a[0]-b[0]);let place=0;return l.map((r,i)=>{if(!i||better(l[i-1],r))place=i+1;return{num:String(r[0]),words:r[1],stage:r[2],level:r[3],quizzes:r[4],look:r[5],right:r[6]||0,place}})}
  // the Sheet sends right answers from version 13 on; with an older one there is only the words board
  const hasRight=()=>!!rows&&rows.some(r=>r.length>6);
  // the last board is kept on the device, so it opens at once and works offline
  async function fetchRows(redraw){
    if(!SHEET_URL){state=rows?'':'boardTest';return}
    if(Date.now()-at<30e3)return;
    if(!rows)state='wait';
    try{const r=await Store.post({act:'board',num:asker},20000);if(!r.ok||!Array.isArray(r.rows))state='boardSoon';else{rows=r.rows;raid=r.raid||null;state='';at=Date.now();Store.set('board',{num:asker,rows,raid})}}
    catch(e){state='boardOff'}
    redraw();
  }
  // for the home screen: the last board on this device, and a quiet look for a newer one. raid: set when the Sheet's script is new enough
  // for New Winter (version 22 or later; 23 sends true). The class boss's numbers come from the act raid (js/raid.js)
  function kept(num){if(num===asker&&rows)return{rows,raid};const k=Store.get('board');return k&&k.num===num&&Array.isArray(k.rows)?{rows:k.rows,raid:k.raid||null}:null}
  async function get(num,age=5*60e3){
    if(num!==asker){const k=kept(num);asker=num;rows=k&&k.rows;raid=k&&k.raid;at=tried=0}
    if(!SHEET_URL||Date.now()-at<age||Date.now()-tried<25e3)return false;tried=Date.now();
    try{const r=await Store.post({act:'board',num},20000);if(num!==asker||!r.ok||!Array.isArray(r.rows))return false;rows=r.rows;raid=r.raid||null;at=Date.now();Store.set('board',{num,rows,raid});return true}catch(e){return false}
  }
  // num: who is asking. The board kept on the device is only reused for the same number, so a shared device never shows another year's
  function open(redraw,num){if(num!==asker){const k=kept(num);asker=num;rows=k&&k.rows;raid=k&&k.raid;at=0}group='';by='words';state='';fetchRows(redraw)}

  // mine: this student's row from the device, always newer than the Sheet's. year: '1' or '2' for the board of one year
  // (a student, or a teacher seeing the game as a student), or null for a teacher, who switches between the two
  function view({el,button,t,spot,mine,leave,year}){
    const me=String(mine[0]),teacher=!year;if(year)grade=year;
    const classes=()=>[1,2,3].map(c=>grade+c),all=(rows||[]).filter(r=>String(r[0])!==me).concat([mine]);
    // a class, or with no class everyone in this year (and you, so a teacher's own line still shows)
    const of=g=>all.filter(r=>{const n=String(r[0]);return g?n.startsWith(g):n.startsWith(grade)||n===me});
    const count=(n,k=by)=>k==='right'?[el('b','',n.toLocaleString()),el('small','',t(n===1?'right1':'rightN'))]:[el('b','',n),el('small','',t(n===1?'word1':'wordN'))],score=r=>count(by==='right'?r.right:r.words);
    const podium=el('div','podium'),tabs=el('div','groups'),list=el('ol','ranks'),you=el('div','own');
    const face=look=>{const c=el('canvas','hero head');heroPaint(c,cleanLook(look),{},'hat');c.setAttribute('aria-hidden','true');return c};
    const line=r=>[el('span','place',r.place),face(r.look),el('span','who',r.num),el('span','more',t('stage',{n:r.stage})),el('span','extra',t('level',{n:r.level})),grade==='1'&&el('span','extra',t('quizN',{n:r.quizzes})),el('span','words',score(r))];
    // everyone after the top three, in one list that scrolls; it starts at the top whenever the board changes
    function fill(){
      const rest=ranked(of(group)).slice(3);list.scrollTop=0;
      list.replaceChildren(...rest.map(r=>el('li',r.num===me?'me':'',line(r))));
      if(!rest.length)list.append(el('li','empty',t(state||'boardEmpty')));
    }
    function draw(){
      const l=ranked(of(group));
      podium.replaceChildren(...[1,0,2].map(i=>{const r=l[i];if(!r)return el('div','stand p'+(i+1)+' none',el('div','block',el('i','',i+1)));
        return el('div','stand p'+(i+1)+(r.num===me?' me':''),heroCanvas(cleanLook(r.look),''),el('div','block',el('i','',r.place),el('span','who',r.num),el('span','words',score(r))))}));
      years.replaceChildren(...teacher?['1','2'].map(y=>{const b=button('group'+(y===grade?' on':''),t('yearN',{n:y}),()=>{if(grade===y)return;grade=y;group='';draw()});b.setAttribute('aria-pressed',y===grade);return b}):[]);years.hidden=!teacher;
      tabs.replaceChildren(...['',...classes()].map(g=>{const b=button('group'+(g===group?' on':''),[el('span','',g?t('classN',{n:g[1]}):t('everyone')),el('small','',of(g).reduce((a,r)=>a+(by==='right'?r[6]||0:r[1]),0).toLocaleString())],()=>{group=g;draw()});b.setAttribute('aria-pressed',g===group);return b}));
      // your own place is always in view; pressing it scrolls the list to your line
      const own=ranked(of(me.startsWith(group)?group:'')).find(r=>r.num===me),b=button('me-row',[el('span','tagged',t('you')),...line(own)],()=>{if(!me.startsWith(group)){group='';draw()}const li=list.querySelector('li.me');if(li)list.scrollTop=li.offsetTop-(list.clientHeight-li.offsetHeight)/2});
      b.querySelector('.head').dataset.hero='';you.replaceChildren(b);fill();
    }
    const note=el('p','soft'),kinds=el('div','groups kinds'),years=el('div','groups years');
    function head(){
      if(state&&rows){note.className='soft old';note.textContent=t(state==='boardSoon'?'boardSoon':'boardKept')}else{note.className='soft';note.textContent=t(by==='right'?'rankRight':'rankBy')}
      kinds.hidden=!hasRight();if(kinds.hidden)by='words';
      kinds.replaceChildren(...[['words','star','byWords'],['right','atk','byRight']].map(([k,ic,l])=>{const b=button('group'+(k===by?' on':''),[icon(ic),el('span','',t(l))],()=>{if(by===k)return;by=k;head();draw()});b.setAttribute('aria-pressed',k===by);return b}));
    }
    head();draw();
    return el('div','board ranking',spot('RANK',podium),el('section','card',el('h1','',t('ranks')),years,kinds,note,tabs,list,you),button('exit',t('exit'),leave));
  }
  return{open,view,ranked,kept,get};
})();
