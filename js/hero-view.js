'use strict';
// Shows a student's character on the page, and lists what the creator offers.
// To add a kind of choice later (hats, glasses...), add a line here and teach heroPixels to draw it.
const LOOK_PARTS=[
  {key:'style',list:Object.keys(HERO_HAIR),thumb:'head'},
  {key:'hair',list:Object.keys(HERO_COLOURS.hair),swatch:k=>HERO_COLOURS.hair[k][2]},
  {key:'skin',list:HERO_COLOURS.skin.map((_,i)=>i).sort((a,b)=>HERO_COLOURS.skin[b][3].localeCompare(HERO_COLOURS.skin[a][3])),swatch:k=>HERO_COLOURS.skin[k][2]},
  {key:'eyes',list:Object.keys(HERO_COLOURS.eyes),swatch:k=>HERO_COLOURS.eyes[k]},
  {key:'shape',list:Object.keys(HERO_EYE_SHAPES),thumb:'eyes'},
  {key:'outfit',list:[...Object.keys(HERO_OUTFITS),...Object.keys(WARDROBE.outfits),...Object.keys(HERO_EARNED)],thumb:'body'},
  // the clothes colour: repaints the free outfits (base = the outfit's own colours); shop and earned clothes keep theirs
  {key:'tint',list:['base',...Object.keys(WARDROBE.tints)],swatch:k=>k==='base'?'conic-gradient(#d9484a 0 25%,#f0c63c 0 50%,#4fb85c 0 75%,#4b8fd6 0)':`linear-gradient(135deg,${WARDROBE.tints[k][3]},${WARDROBE.tints[k][2]} 45%,${WARDROBE.tints[k][1]})`},
  {key:'hat',list:['none',...Object.keys(WARDROBE.hats),...Object.keys(HERO_HATS)],thumb:'hat'},
  {key:'face',list:['none',...Object.keys(WARDROBE.faces)],thumb:'head'},
  {key:'weapon',list:HERO_WEAPONS,thumb:'gear'},
  {key:'back',list:['none',...Object.keys(WARDROBE.backs),...Object.keys(HERO_BACKS)],thumb:'gear'},
  {key:'pet',list:['none',...Object.keys(typeof PETS!=='undefined'?PETS:{})],thumb:'pet'},
];
const LOOK_START={style:'short',hair:'black',skin:0,eyes:'brown',shape:'round',outfit:'adventurer',tint:'base',hat:'none',face:'none',weapon:'sword',back:'none',pet:'none'};
// anything missing or no longer offered falls back to the start look, so old saves never break
// evo: how far the pieces have been evolved (js/wear/evolve.js); a look without any has no such word
const cleanLook=l=>({...Object.fromEntries(LOOK_PARTS.map(p=>[p.key,l&&p.list.includes(l[p.key])?l[p.key]:LOOK_START[p.key]])),...(l&&/^([ohbwfp][1-3]){1,6}$/.test(l.evo)?{evo:l.evo}:{})});
// a look with one piece changed: the new one does not take over how far the old one was evolved
const swapPiece=(l,part,key)=>({...l,[part]:key,...(l.evo&&EVOLVE.CODE[part]?{evo:l.evo.replace(new RegExp(EVOLVE.CODE[part]+'\\d'),'')}:{})});
// allowed(part,choice) keeps it to what the student has earned
const randomLook=(allowed=()=>true)=>Object.fromEntries(LOOK_PARTS.map(p=>{const l=p.list.filter(k=>allowed(p.key,k));return[p.key,p.key==='tint'&&Math.random()<.5?'base':l[Math.floor(Math.random()*l.length)]]})); // half the time the outfit's own colours
// Big wings, tails and horns reach further left than most clothes: such a look gets a wider picture (heroWide), so nothing is cut off.
const HERO_CROP={full:[13,0,54,58],head:[22,14,24,25],body:[17,14,32,44],hat:[17,6,32,32],gear:[13,0,54,58],eyes:[31,23,13,10]};

const HERO_LEFT=12,HERO_WIDE={body:[3,8,48,50]},wideLooks=new Map();
function heroWide(look){const k=JSON.stringify([look.outfit,look.hat,look.back,look.style,look.evo]);if(!wideLooks.has(k)){if(wideLooks.size>400)wideLooks.clear();wideLooks.set(k,heroPixels({...look,weapon:'sword'},{}).some(r=>r.slice(0,13).some(Boolean)))}return wideLooks.get(k)}
// a dragon that looks out in front of the student needs HERO_RIGHT more on the other side
const HERO_RIGHT=5,farLooks=new Map();
function heroFar(look){if(look.back==='none')return false;const k=look.back+(look.evo||'');if(!farLooks.has(k))farLooks.set(k,heroPixels({outfit:'uniform',back:look.back,weapon:'none',evo:(/b\d/.exec(look.evo)||[])[0]},{}).some(r=>r.slice(67).some(Boolean)));return farLooks.get(k)}
// A pet stands to the character's left, feet on the same row: the picture grows PET_PAD pixels to the left for it.
// It is drawn last, in front of the character, so wings, capes and other back pieces never hide it.
const PET_PAD=14,PET_FOOT=54;
const hasPet=look=>!!(look&&look.pet&&typeof PETS!=='undefined'&&PETS[look.pet]);
// pet: {move,k} for the pet's moment (see js/pets.js)
function heroPaint(canvas,look,pose,crop='full',pet){
  const g=canvas.getContext('2d'),dot=(x,y,c)=>{if(c){g.fillStyle=c;g.fillRect(x,y,1,1)}};
  if(crop==='pet'){const q=hasPet(look)?petPixels(look.pet,'idle',0,petStep(look)):null;if(canvas.width!==PET_W){canvas.width=PET_W;canvas.height=PET_H}g.clearRect(0,0,PET_W,PET_H);
    if(q)q.forEach((r,y)=>r.forEach((c,x)=>dot(x,y,c)));else for(const[x,y]of[[9,8],[10,7],[11,7],[12,7],[13,7],[14,8],[14,9],[13,10],[12,11],[12,12],[12,15]])dot(x,y,'#8a96c4');return} // none: a question mark
  const wide=heroWide(look),[x0,y0,w0,h]=wide&&crop==='body'&&HERO_WIDE.body||HERO_CROP[crop],side=crop==='full'&&hasPet(look),pad=side?PET_PAD:wide&&(crop==='full'||crop==='gear')?HERO_LEFT:0,far=(crop==='full'||crop==='gear')&&heroFar(look)?HERO_RIGHT:0,w=w0+pad+far,p=heroPixels(look,pose);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;if(crop==='full')canvas.style.aspectRatio=w+'/'+h}
  g.clearRect(0,0,w,h);
  for(let y=0;y<h;y++)for(let x=-pad;x<w0+far;x++)dot(pad+x,y,p[y0+y][x0+x]);
  if(side){const q=petPixels(look.pet,pet?pet.move:'idle',pet?pet.k:0,petStep(look)),top=PET_FOOT-(PET_H-1)-y0;q.forEach((r,y)=>r.forEach((c,x)=>dot(x,top+y,c)))}
}
// the picture in a list: the head and its hat. Someone in mythic pieces gets a wider one that also shows the wings, the weapon and a mythic pet (class mythic, --wide)
const mythGlow=look=>typeof MythAwake!=='undefined'?MythAwake.glowOf(look):'';
function heroBust(look,pose={}){const c=document.createElement('canvas');c.className='hero head';c.setAttribute('aria-hidden','true');if(!mythGlow(look)){heroPaint(c,look,pose,'hat');return c}
  const pet=hasPet(look)&&MythAwake.of(look.pet),x0=pet?-6:7,y0=5,w=68-x0,h=34,g=c.getContext('2d'),dot=(x,y,q)=>{if(q&&x>=x0&&y>=y0&&x<68&&y<y0+h){g.fillStyle=q;g.fillRect(x-x0,y-y0,1,1)}};c.width=w;c.height=h;c.classList.add('mythic');c.style.setProperty('--wide',w+'/'+h);
  heroPixels(look,pose).forEach((r,y)=>r.forEach((q,x)=>dot(x,y,q)));if(pet)petPixels(look.pet,'idle',0,petStep(look)).forEach((r,y)=>r.forEach((q,x)=>dot(x-5,y0+h-PET_H+y,q)));return c}
// a line of a list in the light of the mythic pieces its student wears
const glowRow=(row,look)=>{const c=mythGlow(look);if(c){row.classList.add('mythic');row.style.setProperty('--glow',c);row.style.setProperty('--glow2',c+'52')}return row};
// cuts the empty edges off a picture, so a whole costume shows as big as it can
function heroTrim(c){
  const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h).data;let a=w,b=0,t=h,e=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]){a=Math.min(a,x);b=Math.max(b,x);t=Math.min(t,y);e=Math.max(e,y)}
  if(b<=a)return;const q=g.getImageData(a,t,b-a+1,e-t+1);c.width=b-a+1;c.height=e-t+1;c.style.aspectRatio='auto';g.putImageData(q,0,0);
}
// A living character: breathes until told to play a move, then goes back to breathing. A pet keeps its own time (and cheers at a win).
// A great prize on the back of a big picture ('big-hero') is drawn live (js/wear/legends.js): its special animation plays when it is put on,
// at a win, and when special() is called.
function heroCanvas(look,cls,first){
  const canvas=document.createElement('canvas');canvas.className='hero '+cls;canvas.setAttribute('aria-hidden','true');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let move,i,timer,pose={},pk=0,pm='idle',petTimer=null,live=null,liveTimer=null,cost=5;const great=/big-hero|live-hero/.test(cls),calm=/live-hero/.test(cls),prize=()=>great&&LegendArt.worn(look).length?'live':null;
  const seen=new Map(),shown=()=>{if(still||!look.evo)return still?{}:pose;const f=pk>>2&(live?3:15);let l=seen.get(pose);if(!l)seen.set(pose,l=[]);return l[f]||(l[f]={...pose,fx:f})}; // an evolved piece shimmers by the pet's clock. Always the same object for the same picture: the live version keeps the bodies it has drawn
  const draw=()=>{const k=prize();canvas.classList.toggle('wide',!!k&&LegendArt.wide(look));if(live&&live.key!==k){live.free(canvas);live=null}if(!k)return heroPaint(canvas,look,shown(),'full',{move:pm,k:pk});if(!live)live=LegendArt.live();live.draw(canvas,look,shown(),hasPet(look)?{move:pm,k:pk}:null)};
  // while a great prize is worn the picture is drawn by its own clock: 30 times a second, 20 or 12 on a slow phone. It stops by itself once off the page
  const run=()=>{clearTimeout(liveTimer);liveTimer=null;const from=performance.now();draw();if(!live||still)return;cost+=(performance.now()-from-cost)*.1;liveTimer=setTimeout(()=>{liveTimer=null;if(canvas.isConnected)run()},calm?Math.max(40,cost*(cost>25?12:6)):Math.max(4,(cost>26?80:cost>13?50:33)-cost))}; // calm: several at once (the ranking), so each one leaves room for the others
  const paint=()=>{if(!live||!liveTimer||live.key!==prize())run()};
  const petTick=()=>{clearTimeout(petTimer);if(still||!hasPet(look)&&!look.evo||!canvas.isConnected&&pk>0)return;const slow=!hasPet(look);pk+=slow?4:2;if(pm==='cheer'&&pk>=PET_MOVES.cheer){pm='idle';pk=0}paint();petTimer=setTimeout(petTick,slow?200:100)};
  const step=()=>{
    clearTimeout(timer);
    if(i>=HERO_MOVES[move].length){move='idle';i=0}
    let ticks;[pose,ticks]=HERO_MOVES[move][i++];paint();
    if(!still)timer=setTimeout(()=>{if(canvas.isConnected)step()},ticks*50); // stops by itself once off the page
  };
  canvas.special=parts=>{if(!live||still||!parts&&live.busy())return false;live.special(parts);return true}; // parts: only these, or all that is worn
  canvas.play=m=>{move=m;i=0;if(m==='victory'){pm='cheer';pk=0}step();if(m==='victory')canvas.special()};
  canvas.wear=l=>{const was=look;look=l;if(still)run();else{i=Math.max(0,i-1);step();petTick()}const fresh=['back','outfit','weapon','pet'].filter(p=>look[p]!==was[p]);if(fresh.length)canvas.special(fresh)};
  canvas.play(first||'idle');petTick();
  return canvas;
}
// the three friends on the title screen
const PARTY=[{style:'ponytail',hair:'black',skin:0,eyes:'brown',outfit:'uniform'},{style:'short',hair:'brown',skin:0,eyes:'brown',outfit:'adventurer'},{style:'curly',hair:'black',skin:2,eyes:'brown',outfit:'wizard'}];
