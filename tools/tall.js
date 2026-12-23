// node tools/tall.js OUT.png AREA [KEY] : the scenery as tall screens see it (a sideways tablet, a computer, a very tall window), with a monster in front.
// Above the scene comes LANDS_UP[AREA], or without one the plain colour the game carries up. Nothing may look cut where the two meet.
const fs=require('fs'),path=require('path'),png=require('./png.js'),R=path.join(__dirname,'..'),[,,out,area,key]=process.argv;
for(const f of['hero-art','monster-art','more-monsters','boss-art','bosses','fight-art'])Object.assign(globalThis,require('../js/'+f+'.js'));require('../js/passives.js');
for(const f of fs.readdirSync(path.join(R,'js','area'+area)))if(f.endsWith('.js'))try{require('../js/area'+area+'/'+f)}catch(e){if(f==='land.js')throw e}
const{Stage,ST_W,ST_H,ST_G}=require('../js/fight-art.js'),k=key||Object.keys(MONSTERS).pop(),g=Stage.frame({area:+area,wait:1,events:[]},30,{style:'ponytail',hair:'black'},k);
const land=Array.from({length:ST_H},()=>Array(ST_W).fill('#000000')),pen=(rows,add)=>(x,y,c)=>{x=Math.round(x);y=Math.round(y)+add;if(c&&rows[y]&&x>=0&&x<ST_W)rows[y][x]=c};LANDS[area]({g:land,p:pen(land,0),rand:fxRand,W:ST_W,H:ST_H,G:ST_G});
const n={};let c=land[0][0];for(const v of land[0])if((n[v]=(n[v]||0)+1)>(n[c]||0))c=v;
const pic=H=>{const top=H-ST_H,rows=Array.from({length:top},()=>LANDS_UP[area]?land[0].slice():Array(ST_W).fill(c));if(LANDS_UP[area])LANDS_UP[area]({p:pen(rows,top),rand:fxRand,W:ST_W,H:top,G:ST_G,land});return rows.concat(g)};
const P=[150,196,280,336].map(pic),big=336,all=[];for(let y=0;y<big;y++)all.push(P.flatMap(q=>[...(q[y-(big-q.length)]||Array(ST_W).fill('#202020')),...Array(6).fill('#202020')]));
png(out,all,2,'#202020');console.log(LANDS_UP[area]?'with LANDS_UP':'no LANDS_UP yet: a flat colour above',out);
