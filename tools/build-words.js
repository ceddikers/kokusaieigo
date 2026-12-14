// data/words-raw.json -> js/words.js : meanings split into senses, answers hidden, typing rules added.
const fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,'..',f);
const raw=JSON.parse(fs.readFileSync(R('data/words-raw.json'),'utf8'));
const NUM='①②③④⑤⑥⑦⑧⑨';
// how the answer is typed when it is not simply the listed word
const ANSWER={1399:['afterward','afterwards'],1400:['on behalf of']};
// pairs that share a first letter, a length and a meaning: show enough letters to tell them apart
const HINT={455:3,1079:3,671:2,874:2,721:2,1348:2,760:2,1300:2};
const ALSO={1178:['trail'],1227:['trace']};   // trace / trail: either is right
function clean(t,word){
  t=t.normalize('NFC')
    .replace(/[（(]＝[^）)]*[）)]/g,'').replace(/[（(]www＝[^）)]*[）)]/g,'')
    .replace(/[（(][①-⑨]+(ともに|いずれも)[^）)]*[）)]/g,'')
    .replace(/[（(](通例)?〈[^〉]*〉[^）)]*[）)]/g,'')
    .replace(/（[①-⑨]+は[^）]*）/g,'')
    .replace(/〈[^〉]*〉/g,'').replace(/，/g,'、').replace(/\(/g,'（').replace(/\)/g,'）').replace(/\s+/g,' ').trim();
  const esc=word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  return t.replace(new RegExp(esc,'gi'),'＿＿');
}
// mistakes in the source list
const POS_FIX={945:'形'}; // fond is an adjective, listed as a verb
const out=raw.map(({n,w,m})=>{
  const a=(ANSWER[n]||[w]).concat(ALSO[n]||[]),s=[];
  const parts=m.split(/\[([名自他形前副動助熟])\]/);
  for(let i=1;i<parts.length;i+=2){
    const seg=parts[i+1].split(new RegExp(`(?<![${NUM}（(])[${NUM}](?!ともに|いずれも)`));
    const pre=seg.length>1?seg.shift().trim():'';
    for(const x of seg){const t=clean(pre+x.trim(),a[0]);if(t)s.push([POS_FIX[n]||parts[i],t]);}
  }
  const o={n,w:ANSWER[n]?a[0]:w,s};
  if(a.length>1)o.a=a.slice(1);if(HINT[n])o.h=HINT[n];return o;
});
fs.writeFileSync(R('js/words.js'),'// Made by tools/build-words.js. Do not edit by hand.\nconst WORDS=[\n'+out.map(x=>JSON.stringify(x)).join(',\n')+'\n];\nif(typeof module!=="undefined")module.exports=WORDS;\n');
let bad=0;const say=(x,y)=>{bad++;console.log('CHECK',x.n,x.w,y,JSON.stringify(x.s))};
for(const x of out){
  if(!x.s.length)say(x,'no meaning');
  for(const[,t]of x.s){
    if((t.match(/（/g)||[]).length!==(t.match(/）/g)||[]).length)say(x,'brackets');
    if(/[①-⑨\[\]<>]/.test(t))say(x,'leftover mark');
    if(t.toLowerCase().includes(x.w.toLowerCase()))say(x,'shows the answer');
  }
}
console.log(out.length+' words written, '+bad+' to look at');
