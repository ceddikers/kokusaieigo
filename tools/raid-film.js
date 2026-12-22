// node tools/raid-film.js OUTDIR KEY [STUDENTS] [gif] : a raid boss with a class of students in front. One strip per move
// (OUTDIR/KEY-MOVE.png), a still (OUTDIR/KEY-still.png), and with "gif" the whole clip as OUTDIR/KEY.gif.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),png=require('./png.js');
for(const f of['hero-art','monster-art','more-monsters','boss-art','bosses','fight-art'])Object.assign(globalThis,require('../js/'+f+'.js'));
const{RaidStage,RAIDS,RAID_W:W,RAID_H:H}=require('../js/raid-stage.js');
const[,,out,key,n='40',gif]=process.argv;require('../js/raid/'+key+'.js');const B=RAIDS[key];if(!B)throw new Error('no raid boss '+key);fs.mkdirSync(out,{recursive:true});
const hair=Object.keys(HERO_COLOURS.hair),style=Object.keys(HERO_HAIR),wear=Object.keys(HERO_OUTFITS),class_=RaidStage.places(+n).map(([x,y],i)=>({x,y,look:{hair:hair[i*7%hair.length],style:style[i*5%style.length],skin:i*3%5,outfit:wear[i*11%wear.length]}}));
const pics=class_.map(c=>[HERO_MOVES.idle[0][0],...[1,2,3].map(j=>(HERO_MOVES.attack[Math.min(j,HERO_MOVES.attack.length-1)]||HERO_MOVES.idle[0])[0]),HERO_MOVES.hurt[1][0]].map(p=>heroPixels(c.look,p)));
const order=['arrive','idle',...Object.keys(B.hits),'hurt','escape'];let a0=Date.now(),drawn=0;
const film=[],strip={};for(const m of order){const L=m==='escape'?Math.max(B.gone||0,RaidStage.len(B.moves.escape))+10:RaidStage.len(B.moves[m]),land=B.hits[m],l=[];
  for(let k=0;k<L;k+=2){const crowd=class_.map((c,i)=>{const hit=land!=null&&k>=land&&k<land+10,sw=(k+i*13)%54;return{...c,pix:pics[i][hit?4:sw<4?1:sw<7?2:sw<11?3:0]}});l.push(RaidStage.frame(key,[0,m],k,crowd));drawn++}
  strip[m]=l;film.push(...l)}
console.log(key,'moves:',order.map(m=>m+' '+RaidStage.len(B.moves[m])+' ticks').join(', '),'| filmed in',((Date.now()-a0)/1000).toFixed(1),'s');
png(path.join(out,key+'-still.png'),strip.idle[0],4,'#000000');
for(const m of order){const l=strip[m],step=Math.max(1,Math.ceil(l.length/20)),q=l.filter((_,i)=>i%step===0),cols=4,s=Array.from({length:Math.ceil(q.length/cols)*H},()=>Array(cols*W).fill(null));q.forEach((g,i)=>g.forEach((r,y)=>r.forEach((c,x)=>s[Math.floor(i/cols)*H+y][i%cols*W+x]=c)));png(path.join(out,key+'-'+m+'.png'),s,m==='idle'?1:1,'#000000')}
if(gif){const d=path.join(out,key+'-frames');fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d);film.forEach((g,i)=>png(path.join(d,String(i).padStart(4,'0')+'.png'),g,2,'#000000'));
  execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','10','-i',path.join(d,'%04d.png'),'-vf','split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none','-loop','0',path.join(out,key+'.gif')]);fs.rmSync(d,{recursive:true,force:true})}
