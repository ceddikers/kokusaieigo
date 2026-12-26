'use strict';
// Draws monsters, class bosses and the class away from the page, so a slow phone never stops while a pose is drawn.
// The page asks through js/draw-help.js. {load:[urls]} the drawing files; {key,raid,src,n,todo:[[move,step],…]} a monster's poses in
// the order they are needed (a class boss's scenery first); {who,look,m,i} one pose of one student, before the monster's next pose;
// {art,look,pose} or {art,pet:[key,move,k,step]} one small picture for the village square.
// Answers are cut pictures, see packPicture. n and who come back with the answer, so the page knows what it is for.
let jobs=[],busy=false;
const veil=(B,p)=>B.mask&&p?{mask:B.mask(p).slice()}:{};
const send=(o,rows)=>{const q=packPicture(rows);postMessage({...o,...q},q?[q.px.buffer]:[])};
const next=()=>{const j=jobs.shift();if(!j){busy=false;return}
  try{const B=j.raid?RAIDS[j.key]:MONSTERS[j.key];if(j.m==='land'){const g=RaidStage.land(B);send({n:j.n,id:'land',sky:g[0][4]},g)}else{const p=B.moves[j.m][j.i][0],rows=B.draw(p);send({n:j.n,id:j.m+j.i,m:j.m,i:j.i,...veil(B,p)},rows)}}catch(e){postMessage({bad:String(e)})}
  setTimeout(next,0)};
onmessage=({data:d})=>{
  try{
    if(d.load)return importScripts(...d.load);
    if(d.art)return send({art:d.art},d.pet?petPixels(...d.pet):heroPixels(d.look,d.pose));
    if(d.look)return send({who:d.who,id:d.m+d.i},heroPixels(d.look,HERO_MOVES[d.m][d.i][0]));
    if(!(d.raid?RAIDS:MONSTERS)[d.key]&&d.src)importScripts(d.src);
    jobs=[...d.raid?[['land',0]]:[],...d.todo].map(([m,i])=>({key:d.key,raid:d.raid,n:d.n,m,i}));if(!busy){busy=true;next()}
  }catch(e){postMessage({bad:String(e)})}
};
