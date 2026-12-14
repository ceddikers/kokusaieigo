// node tools/hero-anim.js OUTDIR : art/hero-moves.gif (all four moves playing), and OUTDIR/strip.png (every pose, for checking).
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const{heroPixels,HERO_W:W,HERO_H:H,HERO_MOVES:M}=require('../js/hero-art.js'),png=require('./png.js');
const out=process.argv[2],BG='#dcebf7',GROUND='#b9d3b0',names=Object.keys(M);
const blank=(w,h)=>Array.from({length:h},()=>Array(w).fill(null));
function panel(g,p,X,Y){
  for(let y=H-3;y<H;y++)for(let x=0;x<W;x++)g[Y+y][X+x]=GROUND;
  p.forEach((r,y)=>r.forEach((c,x)=>{if(c)g[Y+y][X+x]=c}));
}
const cols=Math.max(...names.map(n=>M[n].length)),strip=blank(cols*W,names.length*H);
names.forEach((n,j)=>M[n].forEach(([p],i)=>panel(strip,heroPixels({},p),i*W,j*H)));
png(path.join(out,'strip.png'),strip,3,BG);
// each panel: its move, then a rest in the idle loop, over 50 ticks
const T=44,idle=M.idle.flatMap(([p,d])=>Array(d).fill(p));
const line=n=>{const a=M[n].flatMap(([p,d])=>Array(d).fill(p));while(a.length<T)a.push(idle[a.length%idle.length]);return a.slice(0,T)};
const lines=names.map(line),dir=path.join(out,'frames');fs.mkdirSync(dir,{recursive:true});
const looks=[{},{skin:1,hair:'black'},{hair:'gold'},{skin:2,hair:'red'}];
for(let t=0;t<T;t++){
  const g=blank(W*2,H*2);names.forEach((n,j)=>panel(g,heroPixels(looks[j],lines[j][t]),(j%2)*W,(j>>1)*H));
  png(path.join(dir,String(t).padStart(3,'0')+'.png'),g,6,BG);
}
execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','20','-i',path.join(dir,'%03d.png'),'-vf','split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none','-loop','0',path.join(__dirname,'../art/hero-moves.gif')]);
