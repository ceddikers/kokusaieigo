// node tools/wardrobe/check.js [PART/PARTS] : (1/6 to 6/6, run side by side, is the whole check in a sixth of the time. ONLY=santa|cyber checks just those pieces) wears every piece through every picture of every move, and measures what could go wrong
const A=require('../../js/hero-art.js'),old=require('./before.js'),{Stage}=require('../../js/fight-art.js'),assert=require('assert'),W=globalThis.WARDROBE;
const poses=[...Object.entries(A.HERO_MOVES).flatMap(([n,m])=>m.map(([p],i)=>[n+i,p])),...Object.entries(Stage.SKILLS).flatMap(([n,m])=>m.hero.map(([p],i)=>[n+i,p]))];
const at=(g,x,y)=>(g[y+A.HERO_Y]||[])[x+A.HERO_X],styles=Object.keys(A.HERO_HAIR);let bad=0,n=0;const[PART,PARTS]=(process.argv[2]||"1/1").split("/").map(Number);const say=(...a)=>{bad++;console.log('  PROBLEM',...a)};
// 1. everything that exists today is drawn exactly as before
if(!process.env.ONLY)for(const outfit of[...Object.keys(A.HERO_OUTFITS),...Object.keys(A.HERO_EARNED)].filter((_,i)=>i%PARTS===PART-1))for(const hat of['none',...Object.keys(A.HERO_HATS)])for(const style of Object.keys(old.HERO_HAIR))for(const back of['none',...Object.keys(A.HERO_BACKS)])for(const[,p]of poses){const l={outfit,hat,style,back};assert.deepStrictEqual(A.heroPixels(l,p),old.heroPixels(l,p));n++}
console.log(n+' pictures of the old looks are unchanged');n=0;
const TIP=11,LOOSE=new Set(['halo','inkrobe','inkwings','magmaarmor','magmawings','grandchef','bentobox','matsurihero','fireworkhat','nebutafloat','rosearmor','terrarium','petalcheeks','butterflyhouse','vampire','phantom','dragonarmor','coral','steampunk','planets','napcat','nebula','foxfire','taiko','seraph','windupkey','candlehat','levelup','blossomtree','suncrown','ghosttrio','speakerpack','skydragon','progamer','snowroyal','rockstar','forestspirit','conductor','sunroyal',
  'dreampajama','sleepysheep','dreamymask','moonpillow','ringmaster','bigtop','ferriswheel','cyberninja','holohalo','glitchvisor','dronewings','seaprincess','coralcrown','scalecheeks','seadragon','kaguya','mooncrown','moonmark','fullmoon','guardianarmor','vermilionhelm','tigermarks','azuredragon',
  ...require('../../js/unlocks.js').UNLOCKS.filter(u=>u.myth).map(u=>u.key),'foxfireskull']);
const parts=[['outfit',W.outfits],['hat',W.hats],['back',W.backs],['face',W.faces]].flatMap(([k,o])=>Object.keys(o).map(v=>({[k]:v}))).filter((_,i)=>i%PARTS===PART-1).filter(l=>!process.env.ONLY||new RegExp(process.env.ONLY).test(Object.values(l)[0]));
for(const l of parts)for(const style of styles)for(const[name,p]of poses){n++;
  const look={outfit:'uniform',style,...l},P={...A.HERO_REST,...p},g=A.heroPixels(look,p),id=JSON.stringify(l)+' '+style+' '+name;
  assert(g.flat().every(c=>c===null||/^#[0-9a-f]{6}$/.test(c)),id+' has a broken colour');
  // 2. nothing new is cut off at the edge of the picture (at the highest jump or widest swing a tip may just reach it)
  const plain=A.heroPixels({outfit:'uniform',style},p);
  if([0,1].some(y=>g[y].filter((c,i)=>c&&!plain[y][i]).length>TIP))say(id,'is cut off at the top');
  if([0,1].some(i=>g.filter((r,y)=>r[i]&&!plain[y][i]).length>TIP))say(id,'is cut off at the left');
  if([1,2].some(i=>g.filter((r,y)=>r[r.length-i]&&!plain[y][r.length-i]).length>TIP))say(id,'is cut off at the right');
  // 3. the face stays visible: same pixels round the eyes and mouth as without the piece
  if(!l.face){const hx=P.body[0]+P.head[0],hy=P.body[1]+P.head[1];let lost=0;for(let y=12;y<=15;y++)for(let x=17;x<=22;x++)if(at(g,x+hx,y+hy)!==at(plain,x+hx,y+hy))lost++;if(lost>(W.outfits[l.outfit]||{}).hood?3:0)say(id,lost+' face pixels covered')}
  // 5. hats and glasses that don't move by themselves sit on the same spot of the head in every picture (the arm is moved out of the way first)
  const item=W.hats[l.hat]||W.faces[l.face];if(item&&!item.pose){const H=q=>A.heroPixels(look,{...q,hand:[16,38],farHand:[18,38],slash:null,blade:90,face:'calm',cape:0}),a=H({}),b=H(p),dx=P.body[0]+P.head[0],dy=P.body[1]+P.head[1],X=l.hat?7:17,Y=l.hat?3+(item.fit?W.TOP[style]:0):12;let off=0;
    item.map.forEach((row,j)=>[...row].forEach((c,i)=>{if(c!=='.'&&at(a,X+item.x+i,Y+item.y+j)!==at(b,X+item.x+i+dx,Y+item.y+j+dy))off++}));if(off)say(id,off+' pixels slid on the head')}
  // 6. nothing floats loose, but for pieces with sparks, bats, planets and the like
  if(!LOOSE.has(Object.values(l)[0])){const q=A.heroPixels(look,{...p,slash:null}),seen=new Set(),todo=[];let all=0;q.forEach((r,y)=>r.forEach((c,x)=>{if(c){all++;if(!todo.length)todo.push([x,y])}}));while(todo.length){const[x,y]=todo.pop(),k=x+','+y;if(seen.has(k)||!(q[y]||[])[x])continue;seen.add(k);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])todo.push([x+i,y+j])}if(seen.size<all)say(id,all-seen.size+' pixels floating loose')}
  // 4. at rest it fits the window used on the home page (heroWide in js/hero-view.js makes it wider for big pieces)
  if(name.startsWith('idle'))for(let y=0;y<A.HERO_H;y++)for(let x=0;x<1;x++)if(g[y][x]){say(id,'sticks out of the home page window');y=99;break}
}
console.log(n+' pictures of the new pieces checked, '+bad+' problems');process.exitCode=bad?1:0;
