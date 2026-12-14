// node tools/monster-strip.js OUTDIR [SCALE] : still.png (each monster beside a student) and one picture per monster with every pose of every move, for checking
const path=require('path'),png=require('./png.js'),{MONSTERS,MON_W:W,MON_H:H,MON_G}=require('../js/monster-art.js'),{heroPixels,HERO_W}=require('../js/hero-art.js');
const out=process.argv[2],scale=+process.argv[3]||2,BG='#1d3470',SNOW='#c9daf2',blank=(w,h)=>Array.from({length:h},()=>Array(w).fill(null));
const put=(g,p,X,Y,flip)=>p.forEach((r,y)=>r.forEach((c,x)=>{const a=X+(flip?r.length-1-x:x);if(c&&g[Y+y]&&a>=0&&a<g[0].length)g[Y+y][a]=c}));
const ground=(g,Y,h)=>{for(let y=Y;y<Y+h;y++)g[y].fill(SNOW)};
const names=Object.keys(MONSTERS),s=blank(60+names.length*92,H+4);ground(s,MON_G-4,H+8-MON_G);put(s,heroPixels({style:'ponytail',hair:'black'}),-6,MON_G-53);
names.forEach((n,i)=>put(s,MONSTERS[n].draw({}),44+i*88,0));png(path.join(out,'still.png'),s,scale*2,BG);
for(const n of names){const M=MONSTERS[n].moves,cols=Math.max(...Object.values(M).map(m=>m.length)),g=blank(cols*W,6*H);
  Object.values(M).forEach((m,j)=>{ground(g,j*H+MON_G-3,H-MON_G+3);m.forEach(([p],i)=>put(g,MONSTERS[n].draw(p),i*W,j*H,p.flip))});png(path.join(out,n+'.png'),g,scale,BG)}
