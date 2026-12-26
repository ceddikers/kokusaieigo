'use strict';
// The page's side of js/draw-worker.js.
const colourNumber=(()=>{const seen={};return h=>seen[h]||(seen[h]=(255<<24|parseInt(h.slice(5),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16))>>>0)})();
// rows of colours cut to what is drawn, as numbers a canvas takes: {x,y,w,h,px}, or null for an empty picture
function packPicture(rows){let x0=1e4,x1=-1,y0=1e4,y1=-1;rows.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}});if(x1<0)return null;
  const w=x1-x0+1,h=y1-y0+1,px=new Uint32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=rows[y0+y][x0+x];if(q)px[y*w+x]=colourNumber(q)}return{x:x0,y:y0,w,h,px}}
const DrawHelp=(()=>{
  const names=new Map(),name=n=>{let s=names.get(n);if(!s)names.set(n,s='#'+[n&255,n>>8&255,n>>16&255].map(v=>v.toString(16).padStart(2,'0')).join(''));return s};
  // the picture as rows of colours again, which is what the fight picture is put together from
  function rows(q,W,H){const g=Array.from({length:H},()=>[]);if(q&&q.px)for(let y=0;y<q.h;y++){const r=g[q.y+y]||[];for(let x=0;x<q.w;x++){const n=q.px[y*q.w+x];if(n)r[q.x+x]=name(n)}}return g}
  const files=()=>[...document.scripts].map(x=>x.src),need=/\/js\/(hero-art|wardrobe|wear\/[\w-]+|monster-art|more-monsters|boss-art|bosses|fight-art|draw-help|raid-stage)\.js/;
  // a new worker, or null where that does not work; then, and after lost(), the page draws for itself
  // (also when it says nothing for 10 seconds after it is asked for a monster)
  function open(answer,lost,files_=need){try{const w=new Worker('js/draw-worker.js'),post=w.postMessage.bind(w);let gone=false,wait=0;const stop=()=>{if(gone)return;gone=true;clearTimeout(wait);w.terminate();lost()};
    w.postMessage=m=>{post(m);if(m.todo&&!gone){clearTimeout(wait);wait=setTimeout(stop,1e4)}};w.onmessage=({data:d})=>{clearTimeout(wait);if(d.bad)stop();else if(!gone)answer(d)};w.onerror=stop;w.postMessage({load:files().filter(x=>files_.test(x))});return w}catch(e){return null}}
  // the monsters of ordinary practice: one worker, made at the first fight. want(key,M,got): got(pose,rows) for every pose of the monster,
  // the first ones first. It returns the set of poses still to come (the page draws any other pose itself), or null without a worker.
  let hand,n=0,now=null;
  function want(key,M,got){
    if(hand===undefined)hand=typeof Worker==='undefined'?null:open(d=>{if(!now||d.n!==now.n)return;const p=now.poses.get(d.id);if(p){now.waits.delete(p);now.got(p,rows(d,now.W,now.H))}},()=>{hand=null;if(now)now.waits.clear();now=null});
    if(!hand)return null;if(now)now.waits.clear();const src=files().find(s=>s.endsWith('/'+key+'.js')&&/\/js\/area\d+\//.test(s))||null,moves=['arrive','idle',...Object.keys(M.moves).filter(m=>!/^(arrive|idle|escape)$/.test(m)),'escape'].filter(m=>M.moves[m]),todo=[],poses=new Map();
    for(const m of moves)M.moves[m].forEach(([p],i)=>{if(p&&typeof p==='object'){poses.set(m+i,p);todo.push([m,i])}});
    now={n:++n,poses,waits:new Set(poses.values()),got,W:M.w||MON_W,H:M.h||MON_H};hand.postMessage({key,src,n,todo});return now.waits}
  // the small pictures of students and pets in mythic pieces take many times longer than others: a worker of its own draws them, so a full village
  // square never waits. small({look,pose} or {pet:[key,move,k,step]},got) gives true when they are on their way: got(picture) gets a cut picture, or null
  // when there will be none. false: the page has to draw for itself. rest() lets the worker go (nobody in the square)
  let artist,jobs=0,warm=false;const asked=new Map(),WEAR=/\/js\/(hero-art|wardrobe|wear\/[\w-]+|pets(\/[\w-]+)?|draw-help)\.js/,none=()=>{const l=[...asked.values()];asked.clear();for(const f of l)f(null)};
  function small(job,got){
    if(artist===undefined)artist=typeof Worker==='undefined'?null:open(d=>{warm=true;const f=asked.get(d.art);asked.delete(d.art);if(f)f(d)},()=>{artist=null;none()},WEAR);
    if(!artist)return false;asked.set(++jobs,got);artist.postMessage({...job,art:jobs});return true}
  const rest=()=>{if(artist){artist.terminate();artist=undefined}warm=false;none()},ready=()=>warm; // ready: it has sent its first picture
  return{open,want,files,small,rest,ready};
})();
