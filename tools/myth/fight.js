'use strict';
// node tools/myth/fight.js OUT.png|OUT.mp4 LOOK [options] : the attacks of evolved mythic pieces in the fight picture (js/wear/myth-blows.js).
// LOOK as in show.js, for example horizonblade,evo=3 or set:voidarmor,evo=3. move=attack|word|both, k=5,7,9 the moments of a sheet, cols, z, mon=snowball, area=1
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process'),T=require('./show.js');
Object.assign(globalThis,require('../../js/monster-art.js'));require('../../js/fight-art.js');
const{Stage,ST_W,ST_H}=require('../../js/fight-art.js');
const num={},rgb=c=>num[c]||(num[c]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
function pic(look,ev,t,o){const g=Stage.frame({events:ev,area:+(o.area||1)},t,look,o.mon||'snowball'),b=Buffer.alloc(ST_W*ST_H*3);for(let y=0;y<ST_H;y++)for(let x=0;x<ST_W;x++){const q=rgb(g[y][x]||'#000000'),k=(y*ST_W+x)*3;b[k]=q[0];b[k+1]=q[1];b[k+2]=q[2]}return b}
module.exports={pic};
if(require.main===module){const[,,OUT,LOOK,...rest]=process.argv,o=Object.fromEntries(rest.map(r=>r.split('='))),look=T.lookOf(LOOK),Z=+o.z||4,both=!o.move||o.move==='both';
  if(OUT.endsWith('.mp4')){const ev=[],hit=(t,m)=>{ev.push([t,'hero',m],[t+{attack:5,word:10}[m],'mon','hurt'])};let end;if(both){hit(110,'attack');hit(134,'attack');hit(160,'word');end=212}else{hit(110,o.move);end=150}
    const raw=[];for(let t=100;t<end;t++)raw.push(pic(look,ev.filter(e=>e[0]<=t),t,o));const r=spawnSync('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',ST_W+'x'+ST_H,'-r','20','-i','-','-vf',`scale=iw*${Z}:ih*${Z}:flags=neighbor`,'-c:v','libx264','-pix_fmt','yuv420p','-crf','16',OUT],{input:Buffer.concat(raw)});if(r.status)console.log(String(r.stderr))}
  else{const m=o.move||'word',ks=(o.k||'3,8,10,11,13,16,19,23').split(',').map(Number),land={attack:5,word:10}[m],pics=ks.map(k=>pic(look,[[100,'hero',m],[100+land,'mon','hurt']].filter(e=>e[0]<=100+k),100+k,o));
    const cols=+(o.cols||4),z=+(o.z||2),n=Math.ceil(ks.length/cols),CW=(ST_W+2)*z,CH=(ST_H+2)*z,B=Buffer.alloc(CW*cols*CH*n*3,24);pics.forEach((p,i)=>{const X=i%cols*CW,Y=Math.floor(i/cols)*CH;for(let y=0;y<ST_H*z;y++)for(let x=0;x<ST_W*z;x++){const s=(Math.floor(y/z)*ST_W+Math.floor(x/z))*3,d=((Y+y)*CW*cols+X+x)*3;B[d]=p[s];B[d+1]=p[s+1];B[d+2]=p[s+2]}});T.png(OUT,CW*cols,CH*n,B)}}
