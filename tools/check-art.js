// node tools/check-art.js KEY [KEY...] : measures new monsters, bosses and raid bosses (the rules are in tools/NEW-MONSTERS.md).
// Prints one line per problem; ends with an error if any monster has one.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
for(const f of['hero-art','monster-art','more-monsters','boss-art','bosses','fight-art','raid-stage'])Object.assign(globalThis,require('../js/'+f+'.js'));
const where={},load=(d,k)=>{const f=path.join(R,'js',d,k+'.js');if(!fs.existsSync(f))return false;require(f);where[k]=f;return true};
const OLD=new Set(Object.keys(MONSTERS));let bad=0;const len=l=>l.reduce((a,x)=>a+x[1],0);
for(const key of process.argv.slice(2)){
  const say=[],no=x=>{say.push('PROBLEM: '+x);bad++};
  const dir=['area2','area3','area4','area5','area6','area7','area8','area9','area10','area11','area12','raid'].find(d=>load(d,key));if(!dir){console.log(key,'PROBLEM: no file js/*/'+key+'.js');bad++;continue}
  const raid=dir==='raid',M=raid?RAIDS[key]:MONSTERS[key];if(!M){console.log(key,'PROBLEM: the file does not register itself');bad++;continue}
  const src=fs.readFileSync(where[key],'utf8');if(/Math\.random|Date\.now|new Date/.test(src))no('uses random numbers or the clock; use fxRand and the tick');
  if(+dir.replace('area','')>3||raid){const top=src.split(/\r?\n/).filter(l=>/^(const|let|var|function|class) /.test(l));if(top.length)no('top-level names leak into the game: '+top.map(l=>l.slice(0,40)).join(' | '))}
  const W=raid?RAID_W:M.w||MON_W,H=raid?RAID_H:M.h||MON_H,X0=raid?0:M.x||MON_X,need=['arrive','idle','hurt','escape',...(raid?[]:['stun']),...(M.boss||raid?[]:['attack'])];
  for(const m of need)if(!M.moves[m])no('no move '+m);
  if(M.boss||raid){const h=Object.entries(M.hits||{});if(h.length<2)no('a boss needs two attacks or more in hits');for(const[m,k]of h)if(!M.moves[m])no('hits names '+m+', which is not a move');else if(!(k>5&&k<len(M.moves[m])))no(m+' lands at '+k+' but lasts '+len(M.moves[m]))}
  else if(!(M.land>5&&M.land<len(M.moves.attack||[])))no('land must be inside the attack');
  if(!(M.gone>=20))no('gone (ticks until the next monster) is missing or too short');
  if(say.length&&need.some(m=>!M.moves[m])){console.log(key+'\n  '+say.join('\n  '));continue}
  const colours=new Set(),pic=new Map(),draw=p=>{const id=JSON.stringify(p,(k,v)=>typeof v==='number'?Math.round(v*100)/100:v);if(!pic.has(id))pic.set(id,M.draw(p));return pic.get(id)};
  let ms=0,n=0,edge=new Set(),biggest=0;const cut={};const diff1=(a,b,da,db,e)=>{let d=0,s=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=a[y][x-da]||null,v=(b[y+e]&&b[y+e][x-db])||null;if(u||v)s++;if(u!==v)d++}return d/Math.max(1,s)};
  // how much of the picture changes, not counting a small move of the whole body
  const diff=(a,b,da=0,db=0)=>{let r=diff1(a,b,da,db,0);if(r>.45)for(const[i,e]of[[0,1],[0,-1],[0,2],[0,-2],[1,0],[-1,0],[2,0],[-2,0]])r=Math.min(r,diff1(a,b,da,db+i,e));return r};
  const rows={};for(const[m,l]of Object.entries(M.moves)){rows[m]=[];for(const[p,t]of l){if(!(t>0))no(m+' has a pose with no time');let g;const a=process.hrtime.bigint();try{g=draw(p)}catch(e){no(m+' throws: '+e.message);break}const b=Number(process.hrtime.bigint()-a)/1e6;if(b>.05){ms+=b;n++}
      let c=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]){c++;colours.add(g[y][x]);const sx=raid||M.boss?x:146-X0+x+(p.dx||0);if(!raid&&!M.boss&&(x<=1||y<=1||x>=W-2)&&sx>1&&sx<198&&y<H-1&&(cut[m]=(cut[m]||0)+1)>8)edge.add(m)}biggest=Math.max(biggest,m==='idle'?c:0);rows[m].push([g,Math.round(raid||M.boss?0:p.dx||0),t])}}
  if(edge.size)no('is cut off by its own drawing box in: '+[...edge].join(', ')+' (keep it inside, or give the monster a bigger w, h, x, g)');
  const idle=rows.idle||[],kinds=new Set(idle.map(r=>r[0]));if(idle.length){
    if(kinds.size<(raid?8:M.boss?16:5))no('idle has only '+kinds.size+' different pictures');
    const jump=(a,b)=>diff(a[0],b[0],a[1],b[1]),steps=idle.map((r,i)=>jump(r,idle[(i+1)%idle.length]));const worst=Math.max(...steps);if(worst>.62)no('idle jumps: '+Math.round(worst*100)+'% of it changes in one step');
    const loop=steps[steps.length-1];if(loop>.5)no('idle does not loop smoothly ('+Math.round(loop*100)+'% changes from the last picture to the first)');
    for(const m of['arrive','hurt',...(M.boss||raid?Object.keys(M.hits||{}):['attack'])]){const r=rows[m];if(!r||!r.length)continue;const j=jump(r[r.length-1],idle[0]);if(j>.7)no(m+' does not end near the idle pose ('+Math.round(j*100)+'% changes)');}
    // the wind-up has to change the outline before the blow
    const outline=(a,b)=>{let d=0,s=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=!!(a[0][y][x-a[1]]),v=!!(b[0][y][x-b[1]]);if(u||v)s++;if(u!==v)d++}return d/Math.max(1,s)};
    for(const[m,land]of Object.entries(M.boss||raid?M.hits||{}:{attack:M.land})){let t=0,best=0;for(const r of rows[m]||[]){if(t<land-1)best=Math.max(best,outline(r,idle[0]));t+=r[2]}if(best<.12)no(m+': the wind-up hardly changes the outline ('+Math.round(best*100)+'%)')}
    const seen=r=>{let c=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(r[0][y][x]){const sx=raid||M.boss?x:146-X0+x+r[1];if(sx>=0&&sx<(raid?RAID_W:200))c++}return c};const e=rows.escape,left=e&&e.length?seen(e[e.length-1]):0;if(left>40)no('is still on screen at the end of escape ('+left+' pixels)');
    const all=new Set(Object.values(rows).flat().map(r=>r[0]));if(raid&&all.size>110)no('has '+all.size+' different poses; a raid boss may have 110');
    say.unshift((raid?'raid boss':M.boss?'boss':'enemy')+', '+biggest+' pixels, '+colours.size+' colours, '+all.size+' pictures ('+kinds.size+' idle), '+(ms/Math.max(1,n)).toFixed(1)+' ms each');
    if(ms/n>(raid?90:M.boss?16:7))no('is slow to draw: '+(ms/n).toFixed(1)+' ms a picture (limit '+(raid?90:M.boss?16:7)+')');
    if(biggest<(raid?9000:M.boss?2400:420))no('is small: '+biggest+' pixels');
  }
  console.log(key+(say.length>1?'\n  ':': ok, ')+say.join('\n  '));
}
process.exit(bad?1:0);
