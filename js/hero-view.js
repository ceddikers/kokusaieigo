'use strict';
// Shows a student's character on the page, and lists what the creator offers.
// To add a kind of choice later (hats, glasses...), add a line here and teach heroPixels to draw it.
const LOOK_PARTS=[
  {key:'style',list:Object.keys(HERO_HAIR),thumb:'head'},
  {key:'hair',list:Object.keys(HERO_COLOURS.hair),swatch:k=>HERO_COLOURS.hair[k][2]},
  {key:'skin',list:[0,1,2,3],swatch:k=>HERO_COLOURS.skin[k][2]},
  {key:'eyes',list:Object.keys(HERO_COLOURS.eyes),swatch:k=>HERO_COLOURS.eyes[k]},
  {key:'outfit',list:[...Object.keys(HERO_OUTFITS),...Object.keys(WARDROBE.outfits),...Object.keys(HERO_EARNED)],thumb:'body'},
  {key:'hat',list:['none',...Object.keys(WARDROBE.hats),...Object.keys(HERO_HATS)],thumb:'hat'},
  {key:'face',list:['none',...Object.keys(WARDROBE.faces)],thumb:'head'},
  {key:'weapon',list:HERO_WEAPONS,thumb:'gear'},
  {key:'back',list:['none',...Object.keys(WARDROBE.backs),...Object.keys(HERO_BACKS)],thumb:'gear'},
];
const LOOK_START={style:'short',hair:'black',skin:0,eyes:'brown',outfit:'adventurer',hat:'none',face:'none',weapon:'sword',back:'none'};
// anything missing or no longer offered falls back to the start look, so old saves never break
const cleanLook=l=>Object.fromEntries(LOOK_PARTS.map(p=>[p.key,l&&p.list.includes(l[p.key])?l[p.key]:LOOK_START[p.key]]));
// allowed(part,choice) keeps it to what the student has earned
const randomLook=(allowed=()=>true)=>Object.fromEntries(LOOK_PARTS.map(p=>{const l=p.list.filter(k=>allowed(p.key,k));return[p.key,l[Math.floor(Math.random()*l.length)]]}));
const HERO_CROP={full:[13,0,54,58],head:[22,14,24,25],body:[17,14,32,44],hat:[17,6,32,32],gear:[13,0,54,58]};

function heroPaint(canvas,look,pose,crop='full'){
  const[x0,y0,w,h]=HERO_CROP[crop],g=canvas.getContext('2d'),p=heroPixels(look,pose);
  if(canvas.width!==w){canvas.width=w;canvas.height=h}
  g.clearRect(0,0,w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=p[y0+y][x0+x];if(c){g.fillStyle=c;g.fillRect(x,y,1,1)}}
}
// A living character: breathes until told to play a move, then goes back to breathing.
function heroCanvas(look,cls,first){
  const canvas=document.createElement('canvas');canvas.className='hero '+cls;canvas.setAttribute('aria-hidden','true');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let move,i,timer;
  const step=()=>{
    clearTimeout(timer);
    if(i>=HERO_MOVES[move].length){move='idle';i=0}
    const[pose,ticks]=HERO_MOVES[move][i++];heroPaint(canvas,look,still?{}:pose);
    if(!still)timer=setTimeout(()=>{if(canvas.isConnected)step()},ticks*50); // stops by itself once off the page
  };
  canvas.play=m=>{move=m;i=0;step()};
  canvas.wear=l=>{look=l;if(still)heroPaint(canvas,look,{});else{i=Math.max(0,i-1);step()}};
  canvas.play(first||'idle');
  return canvas;
}
// the three friends on the title screen
const PARTY=[{style:'ponytail',hair:'black',skin:0,eyes:'brown',outfit:'uniform'},{style:'short',hair:'brown',skin:0,eyes:'brown',outfit:'adventurer'},{style:'curly',hair:'black',skin:2,eyes:'brown',outfit:'wizard'}];
