'use strict';
// The monsters of areas 4 to 7 and the class bosses. They are many drawings, so they load after the page has opened, one after
// another: the first screen is not slower for them. Until they are here the game does without them (see have in js/practice.js).
const LATER=[
  ...['land','eraser','chalk','satchel','slipper','broom','globe','recorder','milk','alarm','stapler','piano','reader','model','onisensei','board'].map(f=>'area4/'+f),
  ...['land','duck','umbrella','geta','manju','kappa','tanuki','vending','towel','egg','pingpong','boiler','salamander','tanukiboss','train','okami'].map(f=>'area5/'+f),
  ...['land','ginger','jack','present','robot','snowglobe','flamingo','shortcake','stocking','rocker','biplane','claw','teddy','candyhouse','santabot','musicbox'].map(f=>'area6/'+f),
  ...['land','fallstar','icebat','cloudsheep','ufo','hamster','scopebird','windkid','golem','moth','yukinko','moonfisher','yukionna','hourglass','starwolf','winter'].map(f=>'area7/'+f),
  ...(CLASS_BOSS?['mammoth','gasha','titan','orochi','lexicon']:[]).map(f=>'raid/'+f), // only once the class boss is open (js/config.js)
];
{
  // a file that fails (the connection dropped) is tried again twice, a little later each time
  const add=(f,left)=>{const s=document.createElement('script');s.src='js/'+f+'.js';s.async=false;s.onerror=()=>{s.remove();if(left)setTimeout(()=>add(f,left-1),(3-left)*20e3)};document.head.append(s)};
  const go=()=>setTimeout(()=>LATER.forEach(f=>add(f,2)),900);if(document.readyState==='complete')go();else addEventListener('load',go);
}
