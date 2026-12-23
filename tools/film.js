// node tools/film.js OUTDIR KEY [AREA] [gif] : any monster or boss on the stage. Strips of every move in OUTDIR (OUTDIR/KEY-MOVE.png),
// one still with the student (OUTDIR/KEY-still.png), and with "gif" the whole clip as art/KEY.gif. AREA picks the background (default 2; 3 is the coast; 4 to 12 the later areas).
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),png=require('./png.js'),R=path.join(__dirname,'..');
for(const f of['hero-art','monster-art','more-monsters','boss-art','bosses','fight-art'])Object.assign(globalThis,require('../js/'+f+'.js'));require('../js/passives.js');
for(const d of['area2','area3','area4','area5','area6','area7','area8','area9','area10','area11','area12'])if(fs.existsSync(path.join(R,'js',d)))for(const f of fs.readdirSync(path.join(R,'js',d)).sort())if(f.endsWith('.js'))try{require('../js/'+d+'/'+f)}catch(e){if(!f.startsWith(process.argv[3]))console.error('skipped',d+'/'+f,e.message);else throw e}
const{Stage,ST_W,ST_H}=require('../js/fight-art.js');
const[,,out,key,area='2',gif]=process.argv,M=MONSTERS[key],me={style:'ponytail',hair:'black'},len=l=>l.reduce((a,x)=>a+x[1],0);
if(!M)throw new Error('no monster '+key);fs.mkdirSync(out,{recursive:true});
const ev=[[2,'mon','arrive']],mark=[[2,'arrive']];let t=2+len(M.moves.arrive);mark.push([t,'idle']);t+=Math.max(len(M.moves.idle),40);
if(M.boss){Object.keys(M.hits).forEach((m,i)=>{ev.push([t,'mon',m]);mark.push([t,m]);ev.push([t+M.hits[m],'hero','hurt']);t+=len(M.moves[m])+2;
  if(!i){ev.push([t,'hero','word'],[t+10,'mon','hurt']);mark.push([t+10,'hurt']);t+=10+len(M.moves.hurt)+12}else{ev.push([t,'hero','frost'],[t+20,'mon','stun']);mark.push([t+20,'stun']);t+=20+len(M.moves.stun)+10}});
  ev.push([t,'hero','word'],[t+10,'mon','escape'],[t+11,'gold',18]);mark.push([t+10,'escape']);t+=10+(M.gone||60)+20}
else{const land=M.land||12;ev.push([t,'mon','attack'],[t+land,'hero','hurt']);mark.push([t,'attack']);t+=len(M.moves.attack)+14;ev.push([t,'hero','attack'],[t+5,'mon','hurt']);mark.push([t+5,'hurt']);t+=5+len(M.moves.hurt)+16;
  ev.push([t,'hero','frost'],[t+20,'mon','stun']);mark.push([t+20,'stun']);t+=20+len(M.moves.stun)+8;ev.push([t,'hero','word'],[t+10,'mon','escape'],[t+11,'gold',8]);mark.push([t+10,'escape']);t+=10+(M.gone||40)+20}
ev.sort((a,b)=>a[0]-b[0]);const show={wait:1,events:ev,area:+area},all=[];let worst=0,sum=0;
for(let k=0;k<t;k++){const a=process.hrtime.bigint();all.push(Stage.frame(show,k,me,key));const ms=Number(process.hrtime.bigint()-a)/1e6;worst=Math.max(worst,k>5?ms:0);sum+=ms}
console.log(key,t,'ticks; a picture takes',(sum/t).toFixed(1),'ms, worst',worst.toFixed(1),'|',mark.map(m=>m.join(':')).join(' '));
png(path.join(out,key+'-still.png'),all[mark[1][0]+4],4,'#000000');
mark.forEach(([at,m],i)=>{const end=i+1<mark.length?mark[i+1][0]:t,step=m==='idle'?6:2,l=[];for(let k=at;k<end;k+=step)l.push(all[k]);const cols=6,s=Array.from({length:Math.ceil(l.length/cols)*ST_H},()=>Array(cols*ST_W).fill(null));l.forEach((g,n)=>g.forEach((q,y)=>q.forEach((c,x)=>s[Math.floor(n/cols)*ST_H+y][n%cols*ST_W+x]=c)));png(path.join(out,key+'-'+m+'.png'),s,2,'#000000')});
if(gif){const d=path.join(out,key+'-frames');fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d);all.forEach((g,i)=>png(path.join(d,String(i).padStart(4,'0')+'.png'),g,3,'#000000'));
  execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','20','-i',path.join(d,'%04d.png'),'-vf','split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none','-loop','0',path.join(R,'art',key+'.gif')]);fs.rmSync(d,{recursive:true,force:true});console.log('art/'+key+'.gif')}
