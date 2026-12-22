'use strict';
// node tools/legends/overview.js OUTDIR : one picture of every idea, worn (left) and in its special animation (right), with its number and names.
const L=require('./stage.js'),path=require('path'),fs=require('fs'),{execFileSync}=require('child_process'),OUT=process.argv[2];
const base={style:'ponytail',hair:'black',skin:0,eyes:'brown',shape:'round',outfit:'adventurer',tint:'base',hat:'none',face:'none',weapon:'sword',back:'none',pet:'none'};
const SET=[['fox',1.2,4.75],['koi',.6,5.6],['moon',.4,3.4],['gate',1,2.75],['cranes',.5,4.05],['rift',.4,2.8],['brush',.4,5]],Z=4,V=[4,0,142,102];
(async()=>{const rows=SET.map(([k,a,b])=>{const I=require('./'+k+'.js'),look={...base,...I.look};return L.row([L.paint(L.frame(I,look,{t:a}),Z,{crop:V}),L.paint(L.frame(I,look,{t:b,u:b/I.secs,...(I.move?I.move(b):{})}),Z,{crop:V})],8)}),p=L.col(rows,8);
  const raw=path.join(OUT,'overview-raw.png');await L.png(raw,p.w,p.h,p.buf);const font=n=>`C\\:/Windows/Fonts/${n}`;
  const text=SET.flatMap(([k],i)=>{const[en,ja]=require('./'+k+'.js').name,y=i*(V[3]*Z+8)+14;fs.writeFileSync(path.join(OUT,`n${i}.txt`),`${i+1}  ${en}  ${ja}`);return[`drawtext=fontfile='${font('meiryob.ttc')}':textfile='n${i}.txt':x=18:y=${y}:fontsize=22:fontcolor=white:box=1:boxcolor=0x0b1030@0.75:boxborderw=8`]}).join(',');
  execFileSync('ffmpeg',['-y','-loglevel','error','-i','overview-raw.png','-vf',text,'overview.png'],{cwd:OUT,stdio:'inherit'});console.log(p.w+'x'+p.h)})();
