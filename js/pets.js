'use strict';
// Pets: a small friend that follows the student's character (home, My look, the shop, practice and the village square).
// Each pet is drawn by its own file in js/pets/ and bought in the shop (js/unlocks.js prices them).
// A pet picture is PET_W (28) by PET_H (24), facing right like the character, feet on the bottom row. Moves, in ticks of 1/20 s:
//   idle  loops (any length), hop  12 ticks (also looped while walking), cheer  20 ticks (a happy jump, for wins)
const PET_W=28,PET_H=24,PET_MOVES={hop:12,cheer:20};
const PETS={}; // key: {draw(move,k) -> rows of '#rrggbb' or null}
// small tools for the pet files: an empty picture, a typed map, and the soft outline the character has
const PET_KIT={
  blank:()=>Array.from({length:PET_H},()=>Array(PET_W).fill(null)),
  put(g,map,c,x,y){map.forEach((r,j)=>[...r].forEach((k,i)=>{const X=x+i,Y=y+j;if(k!=='.'&&c[k]&&Y>=0&&Y<PET_H&&X>=0&&X<PET_W)g[Y][X]=c[k]}));return g},
  dot(g,x,y,c){x=Math.round(x);y=Math.round(y);if(c&&y>=0&&y<PET_H&&x>=0&&x<PET_W)g[y][x]=c;return g},
  dark:c=>'#'+[1,3,5].map((i,k)=>Math.round(parseInt(c.slice(i,i+2),16)*[.36,.3,.42][k]+[14,8,20][k]).toString(16).padStart(2,'0')).join(''),
  outline(g){const o=g.map(r=>r.slice());for(let y=0;y<PET_H;y++)for(let x=0;x<PET_W;x++)if(!g[y][x]){const n=(g[y+1]||[])[x]||g[y][x-1]||g[y][x+1]||(g[y-1]||[])[x];if(n)o[y][x]=PET_KIT.dark(n)}return o},
};
// the picture of a pet at tick k of a move; null if there is no such pet
// step: how far a mythic pet is evolved (js/wear/myth-awake.js), see petStep
function petPixels(key,move='idle',k=0,step=0){const P=PETS[key];if(!P)return null;const n=PET_MOVES[move],g=P.draw(n?move:'idle',n?((k%n)+n)%n:Math.max(0,k));return step&&typeof MythAwake!=='undefined'?MythAwake.petSmall(g,key,step,k):g}
const petStep=look=>{const m=/p([1-3])/.exec(look&&look.evo||'');return m?+m[1]:0};
if(typeof module!=='undefined')module.exports={PET_W,PET_H,PET_MOVES,PETS,PET_KIT,petPixels,petStep};
