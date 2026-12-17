'use strict';
// Each screen plays into the next one. Three things carry over:
//   the button you pressed grows into the next screen's panel (or into its red button)
//   your character travels to where they stand next, shrinking onto the quiz path and growing back for the results
//   the old screen flies off while the new one arrives
// Nothing here ever blocks a tap, and it all switches off for people who turn off motion.
const Flow=(()=>{
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ?slow=8 plays everything 8 times slower, on this computer only, to check it
  const slow=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&+new URLSearchParams(location.search).get('slow')||1;
  const OUT='cubic-bezier(.5,0,.85,.4)',IN='cubic-bezier(.16,1,.3,1)'; // leave quickly, land softly
  const box=e=>e.getBoundingClientRect();
  let pressed=null,layers=[];
  document.addEventListener('click',e=>{pressed=e.target.closest?e.target.closest('button'):null},true);

  function play(e,frames,ms,o={}){
    try{const a=e.animate(frames,{duration:ms*slow,fill:'backwards',easing:IN,...o,delay:(o.delay||0)*slow});return a.finished.catch(()=>{})}
    catch(_){return Promise.resolve()} // an old browser: the screen simply changes
  }
  function layer(cls){const d=document.createElement('div');d.className='fx '+cls;d.setAttribute('aria-hidden','true');d.inert=true;document.body.append(d);layers.push(d);return d}
  const drop=d=>{d.remove();layers=layers.filter(x=>x!==d)};
  // a layer goes when its motion ends; the timer is for browsers that never say so
  const until=(d,ps,done)=>{let over=false;const end=()=>{if(over)return;over=true;drop(d);if(done)done()};d.end=end;Promise.all(ps).then(end);setTimeout(end,1100*slow)};

  // where the whole character is, even when only the head shows
  function hero(scope){
    const e=scope&&scope.querySelector('[data-hero]');if(!e)return null;
    const r=box(e),s=r.width/24;
    return{e,r:e.classList.contains('head')?{left:r.left-9*s,top:r.top-14*s,width:54*s,height:58*s}:r};
  }
  // the slab behind a button or a panel starts out as the button that was pressed
  function grow(e,pseudo,from,base,o){
    const to=box(e),x=from.left+from.width/2-to.left-to.width/2,y=from.top+from.height/2-to.top-to.height/2;
    return play(e,[{transform:`translate(${x}px,${y}px) scale(${from.width/to.width},${from.height/to.height}) ${base}`},{transform:base||'none'}],460,{...o,pseudoElement:pseudo});
  }

  // words follow their panel in, one after another, so they never sit on top of the old screen's words
  const follow=(e,i)=>play(e,[{opacity:0,translate:'26px 0'},{opacity:1,translate:'0 0'}],260,{delay:130+i*35});

  // call before the new screen is drawn; run what it returns straight after
  function leave(root,o){
    layers.slice().forEach(d=>d.end?d.end():drop(d));
    const main=root.querySelector('main'),btn=pressed;pressed=null;
    if(!main||still)return()=>{};
    const r=box(main),who=hero(main),band=main.querySelector('.band'),bandAt=band&&box(band),from=btn&&main.contains(btn)?box(btn):null;
    const old=layer('leaving');
    Object.assign(main.style,{position:'absolute',left:r.left+'px',top:r.top+'px',width:r.width+'px',margin:0});main.className='';old.append(main);
    return(look)=>{
      const now=root.querySelector('main'),away=(o.back?1:-1)*(r.left+r.width+80),gone=[];
      // the title screen keeps its logo and friends while the panel changes
      const same=main.querySelector('.title')&&now.querySelector('.title');
      if(same)main.querySelectorAll('.big-logo,.subtitle,.party').forEach(e=>e.style.visibility='hidden');
      if(btn)btn.style.visibility='hidden';
      [...main.querySelectorAll(same?'.card':'.card,.badge,.walk,.menu>*,.arena,.skills,.shop,.exit,.big-logo,.subtitle,.party,.result>.main')].forEach((e,i)=>gone.push(play(e,[{transform:'none'},{transform:`translateX(${away}px)`}],210,{delay:i*18,easing:OUT,fill:'both'})));
      // the band of ice slides from its old place to its new one, or sweeps off if there is no next one
      const next=now.querySelector('.spot .band');now.querySelectorAll('.id,.spot .small-btn').forEach(e=>follow(e,0));
      const lean=e=>getComputedStyle(e).transform;
      main.querySelectorAll('.spot>:not([data-hero])').forEach(e=>{if(next)return e.style.visibility='hidden';const b=lean(e);gone.push(play(e,[{transform:b},{transform:'translateX(110vw) '+(b==='none'?'':b)}],260,{easing:OUT,fill:'both'}))});
      until(old,gone);
      if(next){const n=box(next),b=lean(next),x=bandAt?bandAt.left+bandAt.width/2-n.left-n.width/2:innerWidth*.7;if(Math.abs(x)>2)play(next,[{transform:`translateX(${x}px) ${b}`},{transform:b}],460)}

      const main2=now.querySelector('.menu .main,.menu .row'),card=now.querySelector('.card:not(.ribbon)');
      if(card){
        if(from){grow(card,'::before',from,'');[...card.children].forEach(follow)}
        else play(card,[{transform:`translateX(${-away}px)`},{transform:'none'}],460);
        now.querySelectorAll('.review').forEach(e=>play(e,[{transform:'translateY(70vh)'},{transform:'none'}],520,{delay:120}));
      }else if(main2){
        main2.style.animation='none';if(from){grow(main2,'::before',from,'');[...main2.children].forEach(follow)}
      }

      const to=hero(now);
      if(to&&!same&&!now.querySelector('.title')){
        if(!who)play(to.e,[{transform:'translateX(60vw)'},{transform:'none'}],520);
        else{
          who.e.style.visibility='hidden';to.e.style.visibility='hidden';
          const top=layer('flying'),c=document.createElement('canvas');c.className='hero';heroPaint(c,look,{});top.append(c);
          Object.assign(c.style,{position:'absolute',left:to.r.left+'px',top:to.r.top+'px',width:to.r.width+'px',height:to.r.height+'px',transformOrigin:'0 0'});
          const x=who.r.left-to.r.left,y=who.r.top-to.r.top,s=who.r.width/to.r.width,far=Math.hypot(x,y)>40||Math.abs(s-1)>.2;
          // a jump when there is somewhere to go
          until(top,[play(c,[{transform:`translate(${x}px,${y}px) scale(${s})`},...far?[{transform:`translate(${x*.4}px,${y*.4-46}px) scale(${s+(1-s)*.6})`,offset:.55}]:[],{transform:'none'}],far?460:240,{easing:far?'ease-in-out':IN})],()=>{to.e.style.visibility=''});
        }
      }
      if(o.slash){const c=layer('cut');for(let i=0;i<3;i++)c.append(document.createElement('i'));until(c,[...c.children].map((e,i)=>play(e,[{transform:'translateX(-140%) skewX(-22deg)'},{transform:'translateX(380%) skewX(-22deg)'}],[420,480,560][i],{easing:'cubic-bezier(.5,0,.6,1)',fill:'both'})))}
    };
  }
  // from one question to the next: the character hops to the next stone
  function walk(root){
    if(still)return;
    const h=root.querySelector('.walker'),p=h&&h.parentNode;if(!p)return;
    const d=p.clientWidth/p.querySelectorAll('i').length; // one stone's width apart
    if(parseFloat(h.style.left)>0)play(h,[{transform:`translateX(${-d}px)`},{transform:`translate(${-d/2}px,-26px)`},{transform:'none'}],300,{easing:'ease-in-out'});
  }
  return{leave,walk};
})();
