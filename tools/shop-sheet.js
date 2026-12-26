// node tools/shop-sheet.js OUT.png PART key1,key2,... [scale]   PART: outfit hat face back weapon pet
// Draws shop pieces close up: one row for each, worn through the main poses (hats and faces: on every hairstyle too), or a pet's moves.
// It also checks them: broken colours, touching the edge of the picture, covering the face, floating pets. PROBLEM lines must be fixed.
const png=require('./png.js'),A=require('../js/hero-art.js');Object.assign(globalThis,require('../js/pets.js'));for(const f of['a','b','c','d','e','f','g','h','set-dream','set-circus','set-cyber','set-ryugu','set-moon','set-guard','set-garden','set-matsuri','set-kitchen','set-mine','set-ink',...['void','eon','reaper','mecha','dusk','prism','lily','blade','cute'].map(k=>'myth-'+k)])try{require('../js/pets/'+f+'.js')}catch(e){console.log('BROKEN FILE (yours?)',f,e.message)}
const[,,out,part,list,sc]=process.argv,keys=list.split(','),BG='#2a4580';let bad=0;const say=(...a)=>{bad++;console.log('PROBLEM',...a)};
const hexOk=c=>c===null||/^#[0-9a-f]{6}$/.test(c),rows=[];
const glue=cells=>{const h=Math.max(...cells.map(c=>c.length)),o=Array.from({length:h+2},()=>[]);for(const c of cells){const w=c[0].length;for(let y=0;y<h+2;y++)o[y].push(...(c[y]||Array(w).fill(null)),null,null)}return o};
if(part==='pet'){
  for(const k of keys){if(!PETS[k]){say(k,'is not drawn');continue}
    for(const m of['idle','hop','cheer'])for(let i=0;i<240;i++){const g=petPixels(k,m,i);if(g.length!==PET_H||g.some(r=>r.length!==PET_W)||!g.flat().every(hexOk)){say(k,m,i,'broken picture');break}}
    for(const m of['idle','hop','cheer'])if(!petPixels(k,m,0).slice(-2).flat().some(Boolean))say(k,m,'does not start on the ground (a floating pet needs a small shadow on the bottom rows)');
    const same=new Set(Array.from({length:120},(_,i)=>JSON.stringify(petPixels(k,'idle',i)))).size;if(same<4)say(k,'idle has only',same,'different pictures: give it some life');
    rows.push(glue([...[0,8,16,24,36,48].map(i=>petPixels(k,'idle',i)),...[2,5,8].map(i=>petPixels(k,'hop',i)),...[2,6,10,14].map(i=>petPixels(k,'cheer',i))]))}
}else{
  const M=A.HERO_MOVES,P=[M.idle[0],M.idle[Math.min(2,M.idle.length-1)],M.attack[1],M.attack[3],M.attack[6]||M.attack[4],M.hurt[1]||M.hurt[0],M.victory[0],M.victory[2],M.victory[4]].map(x=>x[0]);
  const all=Object.entries(A.HERO_MOVES).flatMap(([n,m])=>m.map(([p],i)=>[n+i,p])),styles=Object.keys(A.HERO_HAIR),hairs=['brown','black','gold','pink','silver','blue'];
  const W=globalThis.WARDROBE,has=k=>({outfit:W.outfits,hat:W.hats,face:W.faces,back:W.backs,weapon:globalThis.HERO_ARMS})[part][k];
  const at=(g,x,y)=>(g[y+A.HERO_Y]||[])[x+A.HERO_X];
  keys.forEach((k,j)=>{if(!has(k)){say(k,'is not drawn');return}
    const base={outfit:'uniform',style:styles[j%styles.length],hair:hairs[j%6],weapon:part==='weapon'?k:'sword',[part]:k};
    for(const[n,p]of all){const g=A.heroPixels(base,p),plain=A.heroPixels({...base,[part]:part==='outfit'?'uniform':part==='weapon'?'sword':'none'},p),Q={...A.HERO_REST,...p};
      if(!g.flat().every(hexOk)){say(k,n,'has a broken colour');break}
      if(part!=='weapon'){if(g[1].filter((c,x)=>c&&!plain[1][x]).length>11)say(k,n,'is cut off at the top');if(g.filter((r,y)=>r[1]&&!plain[y][1]).length>11)say(k,n,'is cut off at the left')}
      if(part!=='face'){const hx=Q.body[0]+Q.head[0],hy=Q.body[1]+Q.head[1];let lost=0;for(let y=12;y<=15;y++)for(let x=17;x<=22;x++)if(at(g,x+hx,y+hy)!==at(plain,x+hx,y+hy))lost++;if(lost>3&&part!=='weapon')say(k,n,lost+' pixels of the face are covered')}}
    rows.push(glue(P.map(p=>A.heroPixels(base,p))));
    if(part==='hat'||part==='face')rows.push(glue([...styles,...styles].slice(0,9).map((style,i)=>A.heroPixels({...base,style,hair:hairs[i%6],skin:i%3},{})))) });
}
if(rows.length){const w=Math.max(...rows.map(r=>r[0].length)),g=rows.flat().map(r=>r.concat(Array(w-r.length).fill(null)));png(out,g,+sc||(part==='pet'?5:3),BG);console.log('drawn: '+out+' ('+w+'x'+g.length+'), rows: '+keys.join(', '))}
console.log(bad?bad+' problems':'no problems');
