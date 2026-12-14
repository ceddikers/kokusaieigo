// node tools/fight-film.js OUTDIR : art/monsters.gif and art/abilities.gif (20 pictures a second, real speed), and strips in OUTDIR for checking
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),png=require('./png.js'),{Stage,ST_W,ST_H}=require('../js/fight-art.js');Object.assign(globalThis,require('../js/boss-art.js'));require('../js/more-monsters.js');
const out=process.argv[2],only=process.argv[3],art=path.join(__dirname,'../art'),me={style:'ponytail',hair:'black'};
const fight={wait:1,events:[[4,'mon','arrive'],[50,'mon','attack'],[60,'hero','hurt'],[84,'hero','attack'],[89,'mon','hurt'],[112,'hero','word'],[122,'mon','escape'],[123,'gold',8]],len:186};
const hurtAt={snowball:65,fox:61,penguin:62,...Object.fromEntries(['kotatsu','lantern','pine'].map(k=>[k,90+MONSTERS[k].land]))};
const ability=(n,hit)=>({events:[[8,'hero',n],...(hit?[[8+hit,'mon',n==='frost'?'stun':'hurt']]:[])],len:Stage.SKILLS[n].len+22});
const king={wait:1,events:[[4,'mon','arrive'],[96,'mon','idle'],[180,'mon','stomp'],[214,'hero','hurt'],[236,'hero','word'],[246,'mon','hurt'],[276,'mon','bellow'],[300,'hero','hurt'],[311,'hero','hurt'],[332,'hero','frost'],[352,'mon','escape'],[366,'gold',14]],len:436};
const clips={king:[[king,'king']],monsters:['snowball','fox','penguin'].map(m=>[{...fight,events:fight.events.map(e=>e[2]==='hurt'&&e[1]==='hero'?[hurtAt[m],...e.slice(1)]:e)},m]),
  more:['kotatsu','lantern','pine'].map(m=>[{wait:1,events:[[4,'mon','arrive'],[90,'mon','attack'],[hurtAt[m],'hero','hurt'],[126,'hero','attack'],[131,'mon','hurt'],[152,'hero','word'],[162,'mon','escape'],[163,'gold',8]],len:222},m]),
  abilities:[[ability('word',10),'fox'],[ability('frost',20),'snowball'],[ability('cocoa'),'penguin'],[ability('bell'),'fox']]};
for(const[name,list]of Object.entries(clips)){if(only&&only!==name)continue;
  const dir=path.join(out,name);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});let n=0;
  list.forEach(([show,mon],c)=>{const all=[];for(let t=0;t<show.len;t++){const g=Stage.frame(show,t,me,mon);png(path.join(dir,String(n++).padStart(4,'0')+'.png'),g,4,'#000000');all.push(g)}
    const pick=all.filter((_,i)=>i%(name==='king'?6:name==='monsters'?5:2)===0).slice(0,name==='king'?80:40),cols=8,s=Array.from({length:Math.ceil(pick.length/cols)*ST_H},()=>Array(cols*ST_W).fill(null));pick.forEach((g,i)=>g.forEach((r,y)=>r.forEach((q,x)=>s[Math.floor(i/cols)*ST_H+y][i%cols*ST_W+x]=q)));png(path.join(out,name+'-'+c+'.png'),s,1,'#000000')});
  execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','20','-i',path.join(dir,'%04d.png'),'-vf','split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none','-loop','0',path.join(art,name+'.gif')]);console.log(name,n,'pictures')}
