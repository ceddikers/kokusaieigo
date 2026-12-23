// node tools/room-sheet.js OUT.png key1,key2,... [scale]
// Draws things for the rooms close up: furniture and wall pieces stand in a row in a real room (moving ones with every frame);
// a wall, floor or rug fills a room of its own. PROBLEM lines must be fixed. For a whole furnished room:
//   node tools/room-sheet.js OUT.png room wall=brick,floor=lawn,rug=moon,sofa@-40@.3,lava@50@.2,clock@0@.8 [scale]
const fs=require('fs'),path=require('path'),png=require('./png.js'),J=f=>fs.readFileSync(path.join(__dirname,'../js',f),'utf8').replace(/^'use strict';/,'').replace(/^if\(typeof module.*$/gm,'').replace(/^if\(typeof require.*$/gm,'');
const files=['monster-art.js','more-monsters.js','square-art.js'],room=['patterns','furniture','decor','patterns2','rugs2','furniture2','lights2','decor2','wallart2'].map(f=>'room/'+f+'.js');
Object.assign(globalThis,require('../js/monster-art.js'));Object.assign(globalThis,require('../js/more-monsters.js'));Object.assign(globalThis,require('../js/square-art.js'));
const NEW=['patterns3','rugs3','furniture3','lights3','decor3','wallart3','hang','small','air','set-dream','set-circus','set-cyber','set-ryugu','set-moon','set-guard','set-garden','set-matsuri','set-kitchen','set-mine','set-ink'].map(f=>{const s=J('room/'+f+'.js');try{new Function(s)}catch(e){console.log('BROKEN FILE (yours?)',f,e.message);return''}return'try{'+s+'\n}catch(e){console.log("BROKEN FILE (yours?)","'+f+'",e.message)}'});
const X=new Function('SquareTools',J('room-more.js')+'\n'+room.map(J).join('\n')+'\n'+NEW.join('\n')+'\n'+J('home.js')+'\n;return{Home,HomeCore,HOME_SLOTS,HOME_MORE,HOME_ADD}')({el:()=>({}),button:()=>({}),toCanvas:rows=>({rows,width:rows[0].length,height:rows.length})});
const{Home,HomeCore:K,HOME_ADD}=X,[,,out,list0,a4,a5]=process.argv,list=list0==='all'?X.HOME_SLOTS.filter(s=>s.key!=='pet').flatMap(s=>s.items.map(i=>i[0])).join(','):list0; // "all" for everything there is
let bad=0;const say=(...a)=>{bad++;console.log('PROBLEM',...a)};
const base=(use,w,h,hz)=>Home.shell({wall:'wood',floor:'boards',rug:'round',...use},w,h,hz).rows.map(r=>r.slice());
const stamp=(g,p,x,y)=>p.rows.forEach((r,j)=>r.forEach((c,i)=>{const X=Math.round(x)-p.ax+i,Y=Math.round(y)-p.ay+j;if(c&&g[Y]&&X>=0&&X<g[0].length)g[Y][X]=c}));
const check=k=>{const s=K.slotOf(k);if(!s){say(k,'is not in the list of things (HOME_SLOTS in js/home.js)');return null}if(K.SURF.includes(s.key)){if(!(s.key==='rug'?HOME_ADD.rug:HOME_ADD.fill)[k]){say(k,'is not drawn');return null}}else if(s.key!=='pet'&&!HOME_ADD.art[k]){say(k,'is not drawn');return null}return s.key};
if(list==='room'){
  const W=250,H=190,hz=Math.round(H*.46),use={},put=[];for(const x of a4.split(',')){if(x.includes('=')){const[k,v]=x.split('=');use[k]=v}else{const[k,u,v]=x.split('@');put.push([k,+u,+v])}}
  const g=base(use,W,H,hz);for(const[k,u,v]of put.filter(p=>K.onWall(p[0])))stamp(g,Home.pic(k,0,0),W/2+u,v*hz);for(const[k,u]of put.filter(p=>K.isHung(p[0])))stamp(g,Home.pic(k,0,0),W/2+u,3);for(const[k,u,v]of put.filter(p=>!K.onWall(p[0])&&!K.isHung(p[0])).sort((a,b)=>a[2]-b[2]))stamp(g,Home.pic(k,0,0),W/2+u,hz+v*(H-hz));png(out,g,+a5||4,'#000000');console.log('drawn: '+out);
}else{
  const bands=[];for(const k of list.split(',')){const s=check(k);if(!s||s==='pet')continue;
    if(K.SURF.includes(s)){const g=base({[s]:k},250,s==='wall'?120:170,s==='wall'?100:60);if(!g.flat().every(c=>/^#[0-9a-f]{6}$/i.test(c)))say(k,'has a broken colour');bands.push(g);continue}
    const n=Home.frames(k),pics=Array.from({length:n},(_,f)=>Home.pic(k,0,f)),p=pics[0];
    for(const q of pics){if(!q.rows.flat().every(c=>c==null||/^#[0-9a-f]{6}$/i.test(c)))say(k,'has a broken colour');const h=q.rows.length,w=q.rows[0].length;
      if(s!=='hang')if(q.rows[0].some(Boolean)||q.rows[1].some(Boolean)&&q.rows[1].filter(Boolean).length>w*.5)say(k,'touches the top of its picture');if(q.rows.some(r=>r[0]||r[w-1]))say(k,'touches the side of its picture');}
    if(s==='hang'){if(!pics.every(q=>q.rows[1].some(Boolean)))say(k,'does not reach the ceiling (start at row G, which is the top line here)');if(pics.some(q=>q.rows.at(-1).some(Boolean)))say(k,'touches the bottom of its picture');if(p.width>110||p.height>52)say(k,'hangs too low or wide; keep within 110x52')}if(s==='small'&&(p.width>36||p.height>36))say(k,'is too big for a small thing; keep within 36x36');if(!/art|hang/.test(s)&&!p.rows.slice(-6).flat().some(Boolean))say(k,'does not stand on the ground (G is the ground line)');
    if(n>1&&new Set(pics.map(q=>JSON.stringify(q.rows))).size<2)say(k,'has frames that are all the same');
    if(p.width>120||p.height>110)say(k,'is very big ('+p.width+'x'+p.height+'); keep within 120x110');
    const show=n>1?pics.slice(0,4):pics,w=show.length*(p.width+4)+8,H=Math.max(p.height+16,70),g=base({},w,H,/art|hang/.test(s)?H-8:Math.round(H*.55));show.forEach((q,i)=>stamp(g,q,6+q.ax+i*(p.width+4),s==='hang'?3:s==='art'?p.height+2:H-6));bands.push(g)}
  // the bands side by side in lines up to 520 wide
  const lines=[];let cur=[],cw=0;for(const b of bands){if(cur.length&&cw+b[0].length>520){lines.push(cur);cur=[];cw=0}cur.push(b);cw+=b[0].length+4}if(cur.length)lines.push(cur);
  const g=[];for(const l of lines){const h=Math.max(...l.map(b=>b.length));for(let y=0;y<h+4;y++)g.push(l.flatMap(b=>[...(b[y]||Array(b[0].length).fill(null)),null,null,null,null]))}
  if(g.length){const w=Math.max(...g.map(r=>r.length));png(out,g.map(r=>r.concat(Array(w-r.length).fill(null))),+a4||3,'#101830');console.log('drawn: '+out+' '+w+'x'+g.length)}
}
console.log(bad?bad+' problems':'no problems');
