// node tools/boss-strip.js OUT.png [SCALE] [MOVE] : the boss beside a student, or every pose of one move, for checking
const png=require('./png.js');require('../js/boss-art.js');const{MONSTERS}=require('../js/monster-art.js'),{heroPixels}=require('../js/hero-art.js');
const[,,out,scale='4',move]=process.argv,M=MONSTERS.king,blank=(w,h)=>Array.from({length:h},()=>Array(w).fill(null));
const put=(g,p,X,Y)=>p.forEach((r,y)=>r.forEach((c,x)=>{if(c&&g[Y+y]&&X+x>=0&&X+x<g[0].length)g[Y+y][X+x]=c}));
const list=move?M.moves[move].map(a=>a[0]):[{near:'chin'}],cols=Math.min(6,list.length),g=blank(cols*M.w+(move?0:60),Math.ceil(list.length/cols)*M.h);
for(let r=0;r<g.length/M.h;r++)for(let y=M.g-3;y<M.h;y++)g[r*M.h+y].fill('#c9daf2');
if(!move)put(g,heroPixels({style:'ponytail',hair:'black'}),-4,M.g-53);list.forEach((p,i)=>put(g,M.draw(p),i%cols*M.w+(move?0:56),Math.floor(i/cols)*M.h));png(out,g,+scale,'#1d3470');
