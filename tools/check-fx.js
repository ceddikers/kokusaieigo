// node tools/check-fx.js [2|3|4|5|6|7|raid ...] : runs every move's effects of an area's monsters (or the class bosses) twice, in two
// processes: once after drawing each pose and once without drawing any. The game draws poses in a worker (js/draw-worker.js), so effects
// must not use anything draw() leaves behind. Also finds effects that crash. Groups run side by side.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{execFile}=require('child_process'),J=path.join(__dirname,'../js/');
if(process.argv[2]!=='one'){
  const groups=process.argv.slice(2).length?process.argv.slice(2):['2','3','4','5','6','7','raid'],run=(g,m)=>new Promise(r=>execFile(process.execPath,[__filename,'one',g,m],{maxBuffer:1e8},(e,out,err)=>r(e?'crashed: '+err.split('\n').slice(0,6).join(' '):out)));
  Promise.all(groups.map(async g=>[g,...await Promise.all([run(g,'drawn'),run(g,'not')])])).then(l=>{let bad=0;for(const[g,a,b]of l){const A=a.split('\n'),B=b.split('\n'),diff=A.filter((x,i)=>x!==B[i]);
    if(/^crashed/.test(a)||/^crashed/.test(b)){bad++;console.log(g+': '+a.slice(0,300))}else if(diff.length){bad++;console.log(g+': effects need draw(): '+diff.map(x=>x.split(' ')[0]).join(', '))}else console.log(g+': ok, '+A.filter(Boolean).length+' checked')}process.exit(bad?1:0)});
}else{
  const[,,,grp,mode]=process.argv;for(const f of['hero-art','monster-art','more-monsters','boss-art','bosses','fight-art','raid-stage'])Object.assign(globalThis,require(J+f+'.js'));
  const S=require(J+'fight-art.js').Stage,len=l=>l.reduce((a,x)=>a+x[1],0),look={style:'bob',hair:'black',outfit:'uniform',weapon:'sword'},hash=()=>crypto.createHash('md5');
  if(grp==='raid')for(const f of fs.readdirSync(J+'raid')){require(J+'raid/'+f);const k=f.replace('.js',''),B=RAIDS[k],h=hash();
    for(const m in B.moves){const L=m==='escape'?Math.max(B.gone||0,len(B.moves[m]))+10:len(B.moves[m]);for(let t=0;t<L;t++){if(mode==='drawn'){const q=RaidStage.pose(B,[0,m],t);if(q)B.draw(B.moves[q[0]][q[1]][0])}const px=[];RaidStage.effects((x,y,c)=>{if(c)px.push(Math.round(x),Math.round(y),c)},B,m,t);h.update(px.join())}}console.log(k,h.digest('hex'))}
  else for(const f of fs.readdirSync(J+'area'+grp)){require(J+'area'+grp+'/'+f);const k=f.replace('.js',''),M=MONSTERS[k];if(!M||!M.moves)continue;const draw=M.draw,h=hash();M.draw=p=>{if(mode==='drawn')draw(p);return[]};
    for(const m in M.moves)for(let t=0;t<Math.min(110,len(M.moves[m])+12);t+=2)h.update(S.frame({area:1,wait:1,hide:true,events:m==='idle'?[]:[[0,'mon',m]]},t,look,k).map(r=>r.join()).join());console.log(k,h.digest('hex'))}
}
