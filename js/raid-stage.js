'use strict';
// The raid stage: a bigger picture (320x200) with one giant boss on the right and the whole class in front of it.
// A raid boss is RAIDS[key]={draw,moves,hits,gone,weak,land,fx}: draw(pose) gives the boss as rows of colours the size of
// the whole picture; moves are [pose, ticks of 1/20 s] like any monster's. Each different pose is drawn once and kept, so a
// raid boss may be expensive to draw, but it must have few different poses. Optional: shake {move: tick} when something heavy lands, and
// mask(pose[,bits]), what of a pose hides the effects behind it (made in the worker with the picture, put in on the page). See tools/NEW-MONSTERS.md.
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('./hero-art.js'),require('./monster-art.js'),require('./fight-art.js'));
const RAID_W=320,RAID_H=200,RAID_G=150; // the picture, and the row the boss stands on; the class stands on rows RAID_G to RAID_H-6
const RAIDS={};
const raidSheet=()=>pxSheet(RAID_W,RAID_H);
const RaidStage=(()=>{
  const at=(l,k)=>{for(let i=0;i<l.length;i++){if(k<l[i][1])return i;k-=l[i][1]}return-1},len=l=>l.reduce((a,x)=>a+x[1],0);
  // which picture of the boss shows now. ev: [tick, move] or null; after a move ends it idles
  function pose(B,ev,t){if(ev){const l=B.moves[ev[1]],i=at(l,t-ev[0]);if(i>=0)return[ev[1],i,t-ev[0]];if(ev[1]==='escape')return null}
    const l=B.moves.idle,s=ev?t-ev[0]-len(B.moves[ev[1]]):t,k=((s%len(l))+len(l))%len(l);return['idle',at(l,k),k]}
  // where each of n students stands: rows of up to ten, the back rows first, so nearer ones are drawn over them. [x, ground row]
  function places(n){const rows=Math.max(1,Math.min(4,Math.ceil(n/10))),per=Math.ceil(n/rows),out=[];
    for(let r=0;r<rows;r++){const m=Math.min(per,n-r*per),gap=Math.min(26,168/Math.max(1,per-1));for(let i=0;i<m;i++)out.push([Math.round((r%2?gap/2:0)+i*gap),RAID_G+4+Math.round(r*(rows>1?38/(rows-1):0))])}
    return out}
  // where this student stands, and the seats of the classmates who are fighting, the first taken first: near this student with room between
  // them, and only a big crowd fills the gaps. [x, ground row]
  const SEAT=[92,187];
  function seats(){const grid=[];for(let r=0;r<5;r++)for(let i=0;i<9;i++)grid.push([4+i*21+(r%2?10:0),RAID_G+5+Math.round(r*9.5)]);const out=[],taken=[SEAT],D=(a,b)=>Math.hypot(a[0]-b[0],(a[1]-b[1])*1.7);let left=grid.filter(p=>D(p,SEAT)>19);
    while(left.length&&out.length<39){let best=null,top=-1e9;for(const p of left){const v=Math.min(38,...taken.map(q=>D(p,q)))-D(p,SEAT)*.16;if(v>top){top=v;best=p}}out.push(best);taken.push(best);left=left.filter(p=>p!==best)}return out}
  const tools={...Stage.tools,fxRand,FX_C};
  // the effects of a move, drawn with a pen in the raid picture's own coordinates
  function effects(p,B,mv,k){if(B.fx)B.fx(p,mv,k,{...tools,W:RAID_W,H:RAID_H,G:RAID_G,crack:(q,...a)=>tools.crack((x,y,c)=>q(x,y+RAID_G-ST_G,c),...a)})}
  function land(B){const g=Array.from({length:RAID_H},()=>Array(RAID_W).fill('#152356')),p=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<RAID_W&&y<RAID_H)g[y][x]=c};if(B.land)B.land({g,p,rand:fxRand,W:RAID_W,H:RAID_H,G:RAID_G});return g}
  // one whole picture as rows of colours, for the tools (the game draws the same layers on canvases: js/raid.js)
  const kept=new Map();
  function frame(key,ev,t,crowd=[]){const B=RAIDS[key];if(!kept.has(key))kept.set(key,{land:land(B),pic:new Map()});const K=kept.get(key),g=K.land.map(r=>r.slice()),p=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&y>=0&&x<RAID_W&&y<RAID_H)g[y][x]=c};
    const q=pose(B,ev,t);if(q){const id=q[0]+q[1];if(!K.pic.has(id))K.pic.set(id,B.draw(B.moves[q[0]][q[1]][0]));K.pic.get(id).forEach((r,y)=>r.forEach((c,x)=>{if(c)g[y][x]=c}))}
    for(const{x,y,pix}of crowd)pix.forEach((r,b)=>r.forEach((c,a)=>{if(c)p(x-14+a,y-52+b,c)}));
    if(q)effects(p,B,q[0],q[2]);else if(ev)effects(p,B,ev[1],t-ev[0]);return g}
  return{pose,places,seats,SEAT,effects,land,frame,len,at};
})();
if(typeof module!=='undefined')Object.assign(globalThis,{RAIDS,raidSheet,RAID_W,RAID_H,RAID_G}),module.exports={RaidStage,RAIDS,raidSheet,RAID_W,RAID_H,RAID_G};
