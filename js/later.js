'use strict';
// The monsters of areas 4 to 12 and the class bosses. They are many drawings, so they load after the page has opened, one after
// another: the first screen is not slower for them. Until they are here the game does without them (see have in js/practice.js).
const LATER=[
  ...['land','eraser','chalk','satchel','slipper','broom','globe','recorder','milk','alarm','stapler','piano','reader','model','onisensei','board'].map(f=>'area4/'+f),
  ...['land','duck','umbrella','geta','manju','kappa','tanuki','vending','towel','egg','pingpong','boiler','salamander','tanukiboss','train','okami'].map(f=>'area5/'+f),
  ...['land','ginger','jack','present','robot','snowglobe','flamingo','shortcake','stocking','rocker','biplane','claw','teddy','candyhouse','santabot','musicbox'].map(f=>'area6/'+f),
  ...['land','fallstar','icebat','cloudsheep','ufo','hamster','scopebird','windkid','golem','moth','yukinko','moonfisher','yukionna','hourglass','starwolf','winter'].map(f=>'area7/'+f),
  ...['mammoth','gasha','titan','orochi','lexicon'].map(f=>'raid/'+f), // before it opens too, so they are there when the countdown ends
  ...['land','flytrap','wateringcan','cactusboxer','gnome','appleworm','ladybird','daikon','molegardener','beeswarm','dandelion','scarecrow','melonsumo','mantis','sunflower','bonsai'].map(f=>'area8/'+f),
  ...['land','takoboat','goldfishbag','candyapple','wataame','maskrack','kakigori','yoyo','pinwheel','sparkler','popcorn','drumcentipede','fireworktoad','goldfishking','karakuri','nebuta'].map(f=>'area9/'+f),
  ...['land','chilli','onigirininja','toaster','kettlegoose','tempura','whiskjelly','gyoza','natto','peppermill','mittens','ricecooker','lobsterchef','ramen','fridge','oventortoise'].map(f=>'area10/'+f),
  ...['land','minecart','geodillo','lampflame','drillbeetle','pickpecker','crystalspider','lavasnail','foolsgold','stoneshark','shroomhat','rockworm','rubyscorpion','onelegsmith','crystalstag','mountainheart'].map(f=>'area11/'+f),
  ...['land','origamifrog','inkcat','stampsenior','fanfly','karutaguard','paperplanes','brushsquirrel','scrolldog','cupphones','popupbook','kamishibai','koinobori','screentiger','grandbrush','inkdragon'].map(f=>'area12/'+f),
];
{
  // a file that fails (the connection dropped) is tried again twice, a little later each time
  const add=(f,left)=>{const s=document.createElement('script');s.src='js/'+f+'.js';s.async=false;s.onerror=()=>{s.remove();if(left)setTimeout(()=>add(f,left-1),(3-left)*20e3)};document.head.append(s)};
  // the area this student is in comes first, so a slow connection does not start the fight somewhere else
  const mine=()=>{try{const get=k=>JSON.parse(localStorage.getItem('eigo.'+k)),s=get('prac.'+get('num'));return'area'+PracticeCore.areaOf(s.stage,undefined,s.winter&&s.winter.n||0)+'/'}catch(e){return'-'}};
  const go=()=>setTimeout(()=>{const m=mine();[...LATER.filter(f=>f.startsWith(m)),...LATER.filter(f=>!f.startsWith(m))].forEach(f=>add(f,2))},900);if(document.readyState==='complete')go();else addEventListener('load',go);
}
