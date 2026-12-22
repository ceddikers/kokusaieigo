'use strict';
// New Winter: starting practice again from stage 1 for snow crystals, and the crystal shop that makes every next climb go further.
// The rules (what starts again, what stays, the prices) are in practice-core.js: RESET, iceFor, PERKS.
const Winter=(()=>{
  const R=PracticeCore,PIC={atk:'atk',gold:'gold',boss:'crown',xp:'word',luck:'star',quick:'spd',skills:'bell'};
  // shown on the home screen once there is something to do here: past the stage 30 boss, or any crystals (class boss, visiting bosses)
  const open=s=>s.winter.n>0||s.winter.made>0||Math.max(s.top,s.stage)>R.WINTER_FROM;
  const canBuy=s=>Object.keys(R.PERKS).some(k=>s.winter.ice>=R.perkCost(s,k));
  // load/put: read and change the practice save. started(ice): a New Winter has begun
  function view({quiz,el,button,t,lang,spot,hero,load,put,leave,started,to,tab}){
    const tabs=el('div','tabs two'),body=el('div','wbody'),act=el('div','shop-act'),note=el('p','shop-note'),count=el('b',''),purse=el('span','coins shop-gold ice',icon('frost'),count);let pick=null;
    const pc=x=>Math.round(x*100)+'%',gives=(k,l)=>k==='quick'?t('perk_quick_n',{n:l}):k==='skills'?t('perk_skills_n'):'+'+pc(R.PERKS[k].gain*l);
    function shop(){
      const s=load();if(!pick)pick=Object.keys(R.PERKS).find(k=>s.winter.ice>=R.perkCost(s,k))||'atk';
      body.className='wbody perks';body.replaceChildren(...Object.keys(R.PERKS).map(k=>{const l=R.perkLv(s,k),full=R.perkFull(s,k),c=R.perkCost(s,k),b=button('perk'+(k===pick?' on':'')+(full?' full':c<=s.winter.ice?' can':''),[icon(PIC[k]),el('span','pn',t('perk_'+k)),el('small','pl',l?t('level',{n:l}):t('perkNew')),el('span','pc',...full?[t('most')]:[icon('frost'),String(c)])],()=>{pick=k;Sound.play('tick');fill()});b.setAttribute('aria-pressed',k===pick);return b}));
      const l=R.perkLv(s,pick),full=R.perkFull(s,pick),c=R.perkCost(s,pick);note.className='shop-note';
      note.textContent=t('perkDoes_'+pick)+' '+(full?gives(pick,l):l?gives(pick,l)+' → '+gives(pick,l+1):gives(pick,1));
      const b=button('main ice-btn',full?t('most'):[icon('frost'),el('span','',t('perkBuy',{n:c}))],()=>{if(!put(v=>R.buyPerk(v,pick)))return Sound.play('wrong');Sound.play('buy');hero.play('victory');fill()});b.disabled=full||s.winter.ice<c;act.replaceChildren(note,b);
    }
    function climb(){
      const s=load(),ice=R.iceFor(s.stage),next=R.nextIce(s.stage),list=(cls,head,x)=>el('div','wlist '+cls,el('h2','',head),el('p','',x));
      body.className='wbody climb';body.replaceChildren(el('p','wsay',t('winterWhat')),
        el('div','wgain',icon('frost'),el('b','',ice),el('span','',t(ice?'winterGet':'winterLocked',{n:s.stage,m:R.WINTER_FROM})),el('small','',t('winterMore',{n:next,m:R.iceFor(next)}))),
        el('div','wtwo',list('goes',t('winterGoes'),t('winterGoesList')),list('stays',t('winterStays'),t(quiz?'winterStaysQuiz':'winterStaysList'))));
      note.className='shop-note';note.textContent=s.winter.n?t('winterNth',{n:s.winter.n}):'';
      const b=button('main ice-btn',[icon('frost'),el('span','',t('winterStart'))],sure);b.disabled=!ice;act.replaceChildren(note,b);
    }
    // one more look before it happens: the gold that would be lost is named
    function sure(){
      const s=load(),ice=R.iceFor(s.stage);if(!ice)return;Sound.play('tick');body.className='wbody sure';
      body.replaceChildren(el('h2','',t('winterSure')),el('p','wgold',icon('gold'),el('span','',t('winterGold',{g:s.gold.toLocaleString()}))),el('p','',t(quiz?'winterSureQuiz':'winterSureWhat',{n:s.stage,i:ice})));
      note.className='shop-note';note.textContent='';act.replaceChildren(note,el('div','pair',button('plain',t('winterNo'),fill),button('main ice-btn',[icon('frost'),el('span','',t('winterYes'))],()=>{const got=put(v=>R.newWinter(v,Date.now()));if(got)started(got)})));
    }
    function fill(){count.textContent=load().winter.ice.toLocaleString();to(tab);tabs.replaceChildren(...['shop','climb'].map(k=>{const b=button('tab'+(k===tab?' on':''),t(k==='shop'?'crystalShop':'newWinter'),()=>{tab=k;Sound.play('tick');fill()});b.setAttribute('aria-pressed',k===tab);return b}));tab==='shop'?shop():climb()}
    if(!tab)tab=canBuy(load())?'shop':'climb';fill();
    return el('div','creator card wear-shop winter'+(quiz?' hasquiz':''),spot('NEW WINTER',hero,purse,button('plain small-btn',t('shopBack'),leave)),el('div','',tabs,body,act));
  }
  return{open,canBuy,view};
})();
