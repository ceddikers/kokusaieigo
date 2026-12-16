// node tools/wardrobe/check.js : wears every piece through every picture of every move, and measures what could go wrong
const A=require('../../js/hero-art.js'),old=require('./before.js'),{Stage}=require('../../js/fight-art.js'),assert=require('assert'),W=globalThis.WARDROBE;
const poses=[...Object.entries(A.HERO_MOVES).flatMap(([n,m])=>m.map(([p],i)=>[n+i,p])),...Object.entries(Stage.SKILLS).flatMap(([n,m])=>m.hero.map(([p],i)=>[n+i,p]))];
const at=(g,x,y)=>(g[y+A.HERO_Y]||[])[x+A.HERO_X],styles=Object.keys(A.HERO_HAIR);let bad=0,n=0;const say=(...a)=>{bad++;console.log('  PROBLEM',...a)};
// 1. everything that exists today is drawn exactly as before
for(const outfit of[...Object.keys(A.HERO_OUTFITS),...Object.keys(A.HERO_EARNED)])for(const hat of['none',...Object.keys(A.HERO_HATS)])for(const style of Object.keys(old.HERO_HAIR))for(const back of['none',...Object.keys(A.HERO_BACKS)])for(const[,p]of poses){const l={outfit,hat,style,back};assert.deepStrictEqual(A.heroPixels(l,p),old.heroPixels(l,p));n++}
console.log(n+' pictures of the old looks are unchanged');n=0;
const parts=[['outfit',W.outfits],['hat',W.hats],['back',W.backs],['face',W.faces]].flatMap(([k,o])=>Object.keys(o).map(v=>({[k]:v})));
for(const l of parts)for(const style of styles)for(const[name,p]of poses){n++;
  const look={outfit:'uniform',style,...l},P={...A.HERO_REST,...p},g=A.heroPixels(look,p),id=JSON.stringify(l)+' '+style+' '+name;
  assert(g.flat().every(c=>c===null||/^#[0-9a-f]{6}$/.test(c)),id+' has a broken colour');
  // 2. nothing new is cut off at the edge of the picture
  const plain=A.heroPixels({outfit:'uniform',style},p);
  for(let i=0;i<A.HERO_W;i++)for(const y of[0,1])if(g[y][i]&&!plain[y][i]){say(id,'touches the top');i=99;break}
  for(let y=0;y<A.HERO_H;y++)if(g[y][0]&&!plain[y][0]||g[y][1]&&!plain[y][1]){say(id,'touches the left edge');break}
  // 3. the face stays visible: same pixels round the eyes and mouth as without the piece
  if(!l.face){const hx=P.body[0]+P.head[0],hy=P.body[1]+P.head[1];let lost=0;for(let y=12;y<=15;y++)for(let x=17;x<=22;x++)if(at(g,x+hx,y+hy)!==at(plain,x+hx,y+hy))lost++;if(lost>(W.outfits[l.outfit]||{}).hood?3:0)say(id,lost+' face pixels covered')}
  // 5. hats and glasses sit on the same spot of the head in every picture (the arm is moved out of the way first)
  const item=W.hats[l.hat]||W.faces[l.face];if(item){const H=q=>A.heroPixels(look,{...q,hand:[16,38],farHand:[18,38],slash:null,blade:90,face:'calm',cape:0}),a=H({}),b=H(p),dx=P.body[0]+P.head[0],dy=P.body[1]+P.head[1],X=l.hat?7:17,Y=l.hat?3+(item.fit?W.TOP[style]:0):12;let off=0;
    item.map.forEach((row,j)=>[...row].forEach((c,i)=>{if(c!=='.'&&at(a,X+item.x+i,Y+item.y+j)!==at(b,X+item.x+i+dx,Y+item.y+j+dy))off++}));if(off)say(id,off+' pixels slid on the head')}
  // 6. nothing floats loose: everything but the halo touches the character
  if(l.hat!=='halo'){const q=A.heroPixels(look,{...p,slash:null}),seen=new Set(),todo=[];let all=0;q.forEach((r,y)=>r.forEach((c,x)=>{if(c){all++;if(!todo.length)todo.push([x,y])}}));while(todo.length){const[x,y]=todo.pop(),k=x+','+y;if(seen.has(k)||!(q[y]||[])[x])continue;seen.add(k);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])todo.push([x+i,y+j])}if(seen.size<all)say(id,all-seen.size+' pixels floating loose')}
  // 4. at rest it fits the window used on the home page
  if(name.startsWith('idle'))for(let y=0;y<A.HERO_H;y++)for(let x=0;x<13;x++)if(g[y][x]){say(id,'sticks out of the home page window by '+(13-x));y=99;break}
}
console.log(n+' pictures of the new pieces checked, '+bad+' problems');process.exitCode=bad?1:0;
