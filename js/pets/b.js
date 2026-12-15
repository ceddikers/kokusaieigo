'use strict';
// pets (see js/pets.js): cat, daruma, clione, phoenix, dragon
{
const K=PET_KIT,B=PET_H-1;
// shared helpers: move a picture, squash/stretch it at a row, little effects drawn after the outline
const mv=(g,dx,dy)=>{const o=K.blank();for(let y=0;y<PET_H;y++)for(let x=0;x<PET_W;x++){const c=g[y][x],X=x+dx,Y=y+dy;if(c&&X>=0&&X<PET_W&&Y>=0&&Y<PET_H)o[Y][X]=c}return o};
const squash=(g,r)=>{const o=g.map(a=>a.slice());for(let y=r;y>0;y--)o[y]=g[y-1].slice();o[0]=Array(PET_W).fill(null);return o};
const stretch=(g,r)=>{const o=g.map(a=>a.slice());for(let y=0;y<r;y++)o[y]=g[y+1].slice();return o};
const ramp=(k,n,h)=>-Math.round(h*Math.sin(Math.PI*k/n));
const spark=(g,x,y,c,big)=>{K.dot(g,x,y,'#ffffff');[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>K.dot(g,x+a,y+b,c));if(big)[[2,0],[-2,0],[0,2],[0,-2]].forEach(([a,b])=>K.dot(g,x+a,y+b,c))};
const heart=(g,x,y)=>{K.put(g,['pp.pp','ppppp','.ppp.','..p..'],{p:'#ff5f8f'},x,y);K.dot(g,x,y,'#ffc2d6');K.dot(g,x+1,y+1,'#ff9ab8')};
const shadow=(g,x0,x1,c)=>{for(let x=x0;x<=x1;x++)if(!g[B][x])g[B][x]=c};
// cheer timing: 0-1 crouch, 2-15 in the air (up to h px), 16-17 land, 18-19 settle
const cheerY=(k,h)=>k>=2&&k<=15?-Math.round(h*Math.sin(Math.PI*(k-1)/15)):0;
const cheerSq=k=>k<2||k===16||k===17;
const flap=k=>[0,1,2,1][k&3];

// ---------- cat: round orange tabby kitten (a kotatsu cat) ----------
{
const C={L:'#ffc77a',M:'#f59a45',D:'#d0702e',S:'#b8571f',W:'#fff1dc',X:'#ecd2b4',E:'#3a2218',H:'#ffffff',P:'#ff7f92',B:'#ffa79c',I:'#ffb2b2'};
const HEAD=[
'.L........M...',
'LLL......MMD..',
'LIIL....MIID..',
'LLLLLSLSMMMMD.',
'LLLLLLMSMMMMMD',
'LLLLHEMMMMHEMD',
'LLLMEEMMMMEEMD',
'LLMMEEMMMMEEMD',
'LMBBMMMPMMMBBD',
'.MMMMWWWWWMMD.',
'..DMMMWWWMMDD.',
'...DDDDDDDD...'];
const BODY=[
'....LLSLS.......',
'..LLSLLLSLM.....',
'.LLSLLLLSLMM....',
'LLMSMMMMSMMMWWM.',
'LMMSMMMMSMMWWWMD',
'LMMMMMMMMMMWWWMD',
'.DDDDDDDDDWWDWWD'];
const TAIL=[
['.MS..','SM...','MS...','SM...','LM...','.LS..','..LMM','...LM'],
['..MS.','.SM..','.MS..','SM...','LM...','.LS..','..LMM','...LM'],
['MS...','S....','M....','SM...','LM...','.LS..','..LMM','...LM']];
PETS.cat={draw(m,k){
  let g=K.blank(),dy=0,blink=false,happy=false,tail=0,twitch=false,paw=false,sq=false,st=false;
  if(m==='idle'){k%=36;tail=[0,0,0,1,1,1,1,0,0,0,2,2,2,2,0,0,0,0][k>>1];blink=k===30||k===31;twitch=k>=16&&k<=19}
  else if(m==='hop'){dy=ramp(k,12,2);tail=k<6?1:2;sq=k===0}
  else{dy=cheerY(k,4);sq=cheerSq(k);happy=k>=3&&k<=17;st=k>=4&&k<=13;paw=k>=3&&k<=15;tail=k&2?1:2}
  K.put(g,TAIL[tail],C,2,13);
  K.put(g,BODY,C,5,17);
  const h=HEAD.slice();
  if(twitch){h[0]='.L.........M..';h[1]='LLL......MMMD.'}
  K.put(g,h,C,10,9);
  if(blink)K.put(g,['MM....MM','MM....MM','EE....EE'],C,14,14);
  if(happy)K.put(g,['MM....MM','EE....EE','ME....ME'],C,14,14);
  if(paw)K.put(g,['..WW','.WWW','MM..'],C,22,15);
  if(st)g=stretch(g,20);
  if(sq)g=squash(g,20);
  g=K.outline(mv(g,0,dy));
  if(m==='cheer'&&k>=5&&k<=16){heart(g,22,1+(k>>2&1));spark(g,6,5,'#ffe066',k>8&&k<12)}
  return g}};
}

// ---------- daruma: mini red daruma that rocks as it walks ----------
{
const C={L:'#ff8a78',M:'#e8383c',D:'#b52230',F:'#fff7ea',G:'#ecd6bc',k:'#2b1d1d',w:'#ffffff',Y:'#ffd54a',y:'#d99a1e',B:'#ffa0a4'};
const BODY=[
'.....LLLMMMM.....',
'...LLLLMMMMMMD...',
'..LLLMMMMMMMMMD..',
'.LLLFFFFFFFFFMMD.',
'.LLFkkFFFFFkkFMD.',
'LLFFFFFFFFFFFFFMD',
'LMFFkkFFFFFkkFFMD',
'LMFkwwkFFFkwwkFMD',
'LMFkwwkFFFkwwkFMD',
'LMFFkkFFFFFkkFGMD',
'LMFBBFkFFFkFBBGMD',
'LMMFFFFkkkFFFGMMD',
'.MMMFFFFFFFGGMMD.',
'.MMYYMMMMMMMYYMD.',
'..MMMYYYYYYYMMD..',
'...DDDDDDDDDDD...'];
const tilt=(g,t)=>{const o=K.blank();for(let y=0;y<PET_H;y++){const s=Math.round(t*(B-y)/15);for(let x=0;x<PET_W;x++){const X=x+s;if(g[y][x]&&X>=0&&X<PET_W)o[y][X]=g[y][x]}}return o};
PETS.daruma={draw(m,k){
  let g=K.blank(),t=0,dy=0,sq=false,paint=false,glint=-1;
  if(m==='idle'){k%=40;t=k<20?0:[0,1,2,1,0,0,-1,-2,-1,0][(k-20)>>1];glint=k<6?k>>1:-1}
  else if(m==='hop'){t=Math.round(2.4*Math.sin(2*Math.PI*k/12));dy=-(Math.abs(t)>1?0:1)}
  else{dy=cheerY(k,5);sq=cheerSq(k);paint=k>=2;t=k>=4&&k<=14?Math.round(1.5*Math.sin(2*Math.PI*(k-4)/10)):0}
  K.put(g,BODY,C,5,8);
  if(paint)K.put(g,['wk','kk'],C,16,15); // one eye painted in: a wish come true
  if(sq)g=squash(g,17);
  g=tilt(g,t);
  g=K.outline(mv(g,0,dy));
  if(glint>=0)K.dot(g,9+glint,9,'#ffffff');
  if(m==='cheer'&&k>=4&&k<=16){spark(g,3,5,'#ffd54a',k>7&&k<12);spark(g,24,3,'#ffd54a');if(k>9)spark(g,25,11,'#ffe98a')}
  return g}};
}

// ---------- clione: sea angel that floats ----------
{
const C={W:'#ffffff',L:'#eefaff',M:'#c9ecfb',D:'#9fd2ee',O:'#ffa070',E:'#2a3550',B:'#ffb8c4',g:'#ffd2bc',R:'#ff5a3c',r:'#d93a2c'};
const HOT={...C,g:'#ffbfa0',R:'#ff7a52',r:'#ff4a30'};
const BODY=[
'..O....O..',
'..OLLLMO..',
'.LWLLLLMD.',
'LWLLLLLMMD',
'LLLELLEMMD',
'LLLELLEMMD',
'LLBLLLLBMD',
'.LLgggggD.',
'.LRRgRrgD.',
'.LRRRRrgD.',
'.LgRRrrgD.',
'..LgRrgD..',
'..LLgrMD..',
'...LMMD...',
'...LMD....',
'....D.....'];
const WING=[['...LM','..LMD','.LMD.','LMD..'],['.....','LLMMD','.LMD.','.....'],['.....','.....','LLMD.','.LMMD']];
const mir=w=>w.map(r=>[...r].reverse().join(''));
PETS.clione={draw(m,k){
  let g=K.blank(),y=0,f=1,blink=false,glow=false,happy=false;
  if(m==='idle'){k%=32;y=[0,0,-1,-1,-1,-1,0,0][k>>2];f=flap(k>>1);blink=k===26||k===27;glow=k%16<8}
  else if(m==='hop'){y=ramp(k,12,2);f=flap(k>>1)}
  else{y=k<16?-Math.round(3*Math.sin(Math.PI*k/16)):0;f=flap(k);glow=true;happy=k>=3&&k<=17}
  const x0=9,y0=4;
  K.put(g,mir(WING[f]),C,x0-4,y0+4);
  K.put(g,WING[f],C,x0+9,y0+4);
  K.put(g,BODY,C,x0,y0);
  if(blink)K.put(g,['L..L','E..E'],C,x0+3,y0+4);
  if(happy)K.put(g,['E..E','L..L'],C,x0+3,y0+4);
  if(glow)K.put(g,BODY.slice(7,13),HOT,x0,y0+7);
  g=K.outline(mv(g,0,y));
  shadow(g,y<0?12:11,y<0?15:16,'#b9c9d6');
  if(m==='cheer'&&k>=4&&k<=17){heart(g,21,2+(k>10?-1:0));spark(g,4,4,'#9fe6ff',k>8&&k<13);if(k>=8)spark(g,24,12,'#c9f2ff')}
  return g}};
}

// ---------- phoenix: premium baby phoenix chick ----------
{
const C={L:'#ffe27a',M:'#ffab3a',D:'#f0662a',K:'#b8361f',Y:'#fff4b8',E:'#3a1a14',W:'#ffffff',B:'#ff8f7a',k:'#ffc23a',q:'#d9781a'};
const WC={L:'#ffcf5a',M:'#ff8a3a',D:'#e0502a'};
const F={a:'#fff7c8',b:'#ffd24a',c:'#ff8a2a',d:'#e8402a'};
const BODY=[
'.....LLLMM....',
'...LLLLLLMMM..',
'..LLLLLLMMMMD.',
'.LLLLLMMWEMMD.',
'LLLLLMMMEEMMD.',
'LLLLMMMMEEMMkk',
'LLLMMMMMBBMMqk',
'LLMMMMYYYYYMD.',
'LMMMMYYYYYYMD.',
'.MMMMYYYYYYDD.',
'.DMMMMYYYYDD..',
'..DDDMMMMDD...'];
const CREST=[['.a...','.ba.a','abcab','bccdb','.cdc.'],['a....','ba..a','bcabc','.cdcb','.cdc.'],['..a..','.ab.a','.bcbc','bccdc','.cdc.']];
const PLUME=[['a......','.ba....','.bcb..a','..cdcbb','.bccdd.','..bcdd.'],['.a.....','ab.....','bccb...','.bcdcba','..ccdd.','...cdd.'],['.......','a.a....','bbcb..a','.bcdcb.','abccdd.','..bcdd.']];
const WINGS=[['..LL.','.LMMD','LMMD.','.....'],['.....','LLMMD','.LMMD','..DD.'],['.....','.LMD.','LMMMD','.MDD.']];
PETS.phoenix={draw(m,k){
  let g=K.blank(),dy=0,fl=(k>>2)%3,w=1,blink=false,sq=false,happy=false;
  if(m==='idle'){k%=36;fl=(k>>2)%3;w=k>=24&&k<32?flap(k>>1):1;blink=k===14||k===15}
  else if(m==='hop'){dy=ramp(k,12,3);w=flap(k>>1);sq=k===0}
  else{dy=cheerY(k,4);sq=cheerSq(k);w=k>=2&&k<=15?flap(k):1;happy=k>=3&&k<=17}
  const x0=8,y0=11;
  K.put(g,PLUME[fl],F,x0-6,y0+4);
  K.put(g,CREST[fl],F,x0+4,y0-4);
  K.put(g,BODY,C,x0,y0);
  K.put(g,WINGS[w],WC,x0+2,y0+6);
  if(blink)K.put(g,['MM','MM','EE'],C,x0+8,y0+3);
  if(happy)K.put(g,['MM','EE','MM'],C,x0+8,y0+3);
  K.put(g,['q..q'],C,x0+5,y0+12);
  if(sq)g=squash(g,y0+7);
  g=K.outline(mv(g,0,dy));
  // embers drifting up around it: it glows
  const t=m==='idle'?k:k*2;
  [[3,8,0],[23,10,7],[5,15,14],[22,5,21]].forEach(([x,y,o])=>{const p=(t+o)%28;if(p<12)K.dot(g,x+((p>>2)&1),y-(p>>2)+dy,p<4?'#fff4b8':p<8?'#ffc23a':'#ff8a2a')});
  if(m==='cheer'&&k>=5&&k<=16){spark(g,23,3,'#ffd24a',k>8&&k<12);heart(g,1,2)}
  return g}};
}

// ---------- dragon: premium baby dragon ----------
{
const C={L:'#8ef0c8',M:'#3cc6a0',D:'#21917e',K:'#156a5e',Y:'#fff3c8',y:'#ecd29a',H:'#fff0b0',h:'#d8b060',E:'#1d2a2a',W:'#ffffff',B:'#ff9ab0',N:'#156a5e',S:'#ffd86a'};
const WC={L:'#b4f4ff',M:'#62c8e6',D:'#3486b0'};
const HEAD=[
'.H......H....',
'.Hh.....Hh...',
'..LLLLLLLMM..',
'.LLLLLLLMMMM.',
'LLLLLLWEMMMM.',
'LLLLLMEEMMMNM',
'LLLLMMEEMMMMD',
'LMMBBMMMYYYYD',
'.MMMMMYYYYYD.',
'..DDDDDDDDD..'];
const BODY=[
'...LLLMMM....',
'..LLLMYYYM...',
'.LLLMYYYYMD..',
'LLLMYYyYYMMD.',
'LLMMYYYyYMMD.',
'LMMMMYYYYMMDD',
'LMMMMMMMMMMMD',
'.DMMD..DMMD..'];
const WINGS=[['LD....','LMD...','.LMD..','..LMMD','...LMD'],['......','......','LLMMD.','.LMMMD','...MDD'],['......','......','......','LLMMD.','.LMMMD']];
const TAIL=[['.S....','SMM...','.MM...','LMM...','.LMMM.','..LMMM','....MM'],['......','S.....','SMM...','LMMM..','.LMMM.','..LMMM','....MM']];
PETS.dragon={draw(m,k){
  let g=K.blank(),dy=0,w=1,blink=false,sq=false,tl=0,smoke=-1,happy=false;
  if(m==='idle'){k%=40;w=k>=20&&k<28?flap(k>>1):1;blink=k===34||k===35;tl=(k>>3)&1}
  else if(m==='hop'){dy=ramp(k,12,2);w=flap(k>>1);sq=k===0;tl=k>=6?1:0}
  else{dy=cheerY(k,4);sq=cheerSq(k);w=k>=2&&k<=15?flap(k):1;smoke=k>=6&&k<=17?k-6:-1;tl=(k>>2)&1;happy=k>=3&&k<=17}
  const x0=6,y0=8;
  K.put(g,TAIL[tl],C,x0-4,y0+9);
  K.put(g,BODY,C,x0+1,y0+8);
  K.put(g,WINGS[w],WC,x0,y0+4);
  K.put(g,HEAD,C,x0+6,y0);
  if(blink)K.put(g,['MM','MM','EE'],C,x0+12,y0+4);
  if(happy)K.put(g,['MM','EE','MM'],C,x0+12,y0+4);
  if(sq)g=squash(g,y0+9);
  g=K.outline(mv(g,0,dy));
  if(smoke>=0){const sx=x0+18+(smoke>>3),sy=y0+5+dy-(smoke>>2);
    if(smoke<5){K.dot(g,sx,sy,'#ffd24a');K.dot(g,sx+1,sy,'#ff8a2a');K.dot(g,sx,sy-1,'#fff4b8');K.dot(g,sx+1,sy+1,'#ffd24a')}
    else K.put(g,['.ss.','swws','.ss.'],{s:'#c8d4d8',w:'#f4f8f8'},sx-2,sy-1)}
  if(m==='cheer'&&k>=5&&k<=16){spark(g,15,2,'#ffe066',k>8&&k<12);heart(g,2,3)}
  return g}};
}
}
