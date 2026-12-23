// node tools/make-frames.js : draws the pixel frames of every window and button into css/frames.css. Run it after changing one here.
const fs=require('fs'),path=require('path');
// a list of colours runs from the top of the window to the bottom (it stretches with it); c: a stud in each corner
// o outline, h shine, a upper half, b lower half, s lip, . nothing. The middle rows and columns stretch
const BUTTON=['..oooooo..','.ohhhhhho.','ohaaaaaaho','oaaaaaaaao','oaaaaaaaao','obbbbbbbbo','obbbbbbbbo','osbbbbbbso','osssssssso','.osssssso.','..oooooo..'];
const WINDOW=['...oooooooo...','..ollllllllo..','.olkkkkkkkklo.','olkcffffffcklo','olkffffffffklo','olkffffffffklo','olkffffffffkmo','olkffffffffkmo','omkffffffffkmo','omkffffffffkmo','omkcffffffckmo','.omkkkkkkkkmo.','..ommmmmmmmo..','...oooooooo...'];
const SLOT=['.oooooooo.','okkkkkkkko','okffffffko','offffffffo','offffffffo','offffffffo','offffffffo','offffffffo','olllllllo'.padEnd(10,'o'),'.oooooooo.'];
const O='#070b22',F={
  red:[BUTTON,{o:O,h:'#ffb3c0',a:'#f2486f',b:'#df2b54',s:'#8a1135'}],
  blue:[BUTTON,{o:O,h:'#9fc0ff',a:'#3f63c8',b:'#3352ad',s:'#1b2c69'}],
  navy:[BUTTON,{o:O,h:'#6f88d2',a:'#26377f',b:'#1f2e6d',s:'#111a45'}],
  cyan:[BUTTON,{o:O,h:'#ffffff',a:'#8ce4ff',b:'#62d3ff',s:'#1f86bd'}],
  gold:[BUTTON,{o:O,h:'#fff3b8',a:'#ffd43f',b:'#f7b52a',s:'#a9640f'}],
  green:[BUTTON,{o:O,h:'#d6ffdf',a:'#63dd92',b:'#43c679',s:'#1d7a48'}],
  grey:[BUTTON,{o:O,h:'#5b678f',a:'#3a4570',b:'#343e66',s:'#232b4c'}],
  window:[WINDOW,{o:O,l:'#d9f4ff',m:'#62a8e0',k:'#0b1136',f:['#20307c','#18256a','#121b50','#0f1746'],c:'#4c78cf'}],
  slot:[SLOT,{o:'#3d5199',k:'#050922',f:'#0b1238',l:'#7f9be6'}],
  lit:[SLOT,{o:'#62d3ff',k:'#071536',f:'#0d1c50',l:'#d9f4ff'}],
};
const svg=([rows,c])=>{const w=rows[0].length;let d='';const by={};rows.forEach((r,y)=>{if(r.length!==w)throw Error('a row is not '+w+' wide: '+r);for(let x=0;x<w;){let n=1;while(r[x+n]===r[x])n++;if(r[x]!=='.')(by[r[x]]=by[r[x]]||[]).push(`M${x} ${y}h${n}v1h-${n}z`);x+=n}});
  for(const k in by)if(Array.isArray(c[k]))d+=`<linearGradient id='g' gradientUnits='userSpaceOnUse' x1='0' y1='3' x2='0' y2='${rows.length-3}'>${c[k].map((v,i)=>`<stop offset='${+(i/(c[k].length-1)).toFixed(2)}' stop-color='${v}'/>`).join('')}</linearGradient>`;
  for(const k in by)d+=`<path fill='${Array.isArray(c[k])?'url(#g)':c[k]}' d='${by[k].join('')}'/>`;return `<svg xmlns='http://www.w3.org/2000/svg' width='${w*8}' height='${rows.length*8}' viewBox='0 0 ${w} ${rows.length}' shape-rendering='crispEdges'>${d}</svg>`.replace(/#/g,'%23')};
fs.writeFileSync(path.join(__dirname,'../css/frames.css'),'/* made by tools/make-frames.js: the pixel frames of windows and buttons */\n:root{\n'+Object.entries(F).map(([k,f])=>`  --f-${k}:url("data:image/svg+xml,${svg(f)}");`).join('\n')+'\n}\n');
