'use strict';
// node tools/myth/show.js OUT.png|OUT.mp4 LOOK [options] : mythic pieces as the big picture draws them (js/wear/legends.js, LegendArt.picture).
// evo=3 (last): all that is worn evolved to step 3, or evo=w3b1.
// LOOK: outfit=voidarmor,back=blackhole,weapon=horizonblade,pet=voidcat,hat=…  or one key, worn alone, or set:KEY for all that shares the light of the piece KEY.
// idle=N pictures at rest, sp=N of the special, z=scale, cols=N, from=S to=S of the special; an .mp4 is rest and special as a film (needs ffmpeg).
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process'),A=require('../../js/hero-art.js');Object.assign(globalThis,A,require('../../js/pets.js'));
globalThis.PET_FOOT=54;globalThis.PET_PAD=14;
{const src=fs.readFileSync(path.join(__dirname,'../../js/draw-help.js'),'utf8').split('\n').find(l=>l.includes('const colourNumber='));globalThis.colourNumber=new Function(src+';return colourNumber')()}
for(const f of[...'abcdefgh',...fs.readdirSync(path.join(__dirname,'../../js/pets')).filter(f=>/^(set|myth)-/.test(f)).map(f=>f.slice(0,-3))])require('../../js/pets/'+f+'.js');
const{UNLOCKS}=require('../../js/unlocks.js'),W=LegendArt.W,H=LegendArt.H;
const BASE={style:'short',hair:'black',skin:0,eyes:'brown',shape:'round',outfit:'uniform',tint:'base',hat:'none',face:'none',weapon:'sword',back:'none',pet:'none'};
const partOf=k=>LEGENDS[k]?LEGENDS[k].part||'back':WARDROBE.hats[k]?'hat':WARDROBE.faces[k]?'face':WARDROBE.outfits[k]?'outfit':WARDROBE.backs[k]?'back':'weapon';
function lookOf(s){const l={...BASE};for(const q of s.split(',')){if(q.startsWith('set:')){const m=UNLOCKS.find(u=>u.key===q.slice(4)).myth;for(const u of UNLOCKS.filter(u=>u.myth===m))l[u.part]=u.key;continue}const[k,v]=q.split('=');if(k==='evo'){l.evo=/^\d$/.test(v)?['outfit','hat','back','weapon','face','pet'].filter(p=>MythAwake.of(l[p])).map(p=>EVOLVE.CODE[p]+v).join(''):v;continue}if(v)l[k]=/^\d+$/.test(v)?+v:v;else l[partOf(k)]=k}return l}
const poseAt=(move,t)=>{const M=A.HERO_MOVES[move],all=M.reduce((a,m)=>a+m[1],0);let k=t*20;if(move==='idle')k%=all;for(const[p,d]of M){if(k<d)return p;k-=d}return M[M.length-1][0]};
// pictures: at each time of the list [t, T (or -1), move, time in the move] ; the piece goes on living between them
function pictures(look,list,bg='#2a4580'){const L=LegendArt.player(),out=[],px=new Uint32Array(W*H),B=[1,3,5].map(i=>parseInt(bg.slice(i,i+2),16));let was=null;
  for(const[t,T,move='idle',mt=t]of list){if(was!==null)for(let q=was+1/30;q<t-.01;q+=1/30)L.draw(null,look,poseAt(move,max0(mt-(t-q))),q,T<0?-1:max0(T-(t-q)),petOf(look,move,q));was=t;L.draw(px,look,poseAt(move,mt),t,T,petOf(look,move,mt));
    const b=Buffer.alloc(W*H*3);for(let k=0;k<W*H;k++){const v=px[k],a=(v>>>24)/255;for(let i=0;i<3;i++)b[k*3+i]=Math.round((v>>>i*8&255)*a+B[i]*(1-a))}out.push(b)}return out}
const max0=v=>Math.max(0,v),petOf=(l,m,t)=>l.pet!=='none'?m==='victory'?{move:'cheer',k:Math.floor(t*20)%20}:{move:'idle',k:Math.floor(t*20)}:null;
const zlib=require('zlib');
function png(file,w,h,buf){const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0}),crc=b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^c>>>8;return~c>>>0},chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),l=Buffer.alloc(4),e=Buffer.alloc(4);l.writeUInt32BE(d.length);e.writeUInt32BE(crc(b));return Buffer.concat([l,b,e])};
  const rows=[];for(let y=0;y<h;y++)rows.push(Buffer.from([0]),buf.subarray(y*w*3,(y+1)*w*3));const i=Buffer.alloc(13);i.writeUInt32BE(w,0);i.writeUInt32BE(h,4);i[8]=8;i[9]=2;fs.writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',i),chunk('IDAT',zlib.deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))]))}
// a sheet of pictures, cropped to box [x,y,w,h] and z times bigger
function sheet(file,pics,cols,z,box=[8,0,134,100]){const[x0,y0,w,h]=box,g=2,n=Math.ceil(pics.length/cols),CW=(w+g)*z,CH=(h+g)*z,OW=CW*cols,OH=CH*n,o=Buffer.alloc(OW*OH*3,24);pics.forEach((p,i)=>{const X=(i%cols)*CW,Y=Math.floor(i/cols)*CH;for(let y=0;y<h*z;y++)for(let x=0;x<w*z;x++){const s=((Math.floor(y/z)+y0)*W+Math.floor(x/z)+x0)*3,d=((Y+y)*OW+X+x)*3;o[d]=p[s];o[d+1]=p[s+1];o[d+2]=p[s+2]}});png(file,OW,OH,o)}
module.exports={lookOf,pictures,sheet,png,poseAt,W,H,BASE};
if(require.main===module){const[,,OUT,LOOK,...rest]=process.argv,opt=Object.fromEntries(rest.map(r=>r.split('='))),look=lookOf(LOOK),live=LegendArt.worn(look),secs=Math.max(1,...live.map(p=>LEGENDS[look[p]].secs));fs.mkdirSync(path.dirname(path.resolve(OUT)),{recursive:true});
  if(OUT.endsWith('.mp4')){const list=[],Z=+opt.z||5;for(let i=0;i<90;i++)list.push([10+i/30,-1]);for(let i=0;i<secs*30+45;i++){const T=i/30;list.push([13+i/30,T<secs?T:-1,T<2.1?'victory':'idle',T<2.1?T:13+i/30])}
    const raw=Buffer.concat(pictures(look,list,opt.bg||'#1c2f63')),r=spawnSync('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',W+'x'+H,'-r','30','-i','-','-vf',`scale=iw*${Z}:ih*${Z}:flags=neighbor`,'-c:v','libx264','-pix_fmt','yuv420p','-crf','16',OUT],{input:raw});if(r.status)console.log(String(r.stderr))}
  else{const n=+(opt.idle??3),m=+(opt.sp??6),a=+(opt.from??0),b=+(opt.to??secs),list=[];for(let i=0;i<n;i++)list.push([10+i*.7,-1]);if(opt.moves)for(const[mv,mt]of[['attack',.2],['attack',.3],['hurt',.2],['victory',.25],['victory',.7]])list.push([12.5+list.length*.4,-1,mv,mt]);for(let i=0;i<m;i++){const T=a+(b-a)*(i+.5)/m;list.push([20+T,T,T<2.1&&!opt.rest?'victory':'idle',T])}
    const from=Date.now(),pics=pictures(look,list,opt.bg);sheet(OUT,pics,+(opt.cols||3),+(opt.z||3));console.log('drawn',OUT,live.join(' ')||'(nothing live)',Date.now()-from+' ms')}}
