// data/sentences/*.txt -> js/sentences.js, refusing anything that breaks the rules.
// --check FILE checks one file only and writes nothing.
// --blind FILE [FROM TO] also writes the questions without answers, for the second-pass check.
const fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,'..',f);
const W=require('../js/words.js'),Q=require('../js/quiz-core.js');
const by=new Map(W.map(w=>[w.w.toLowerCase(),w])),num=new Map(W.map(w=>[w.n,w]));
const group=w=>new Set(w.s.map(([p])=>'自他動助'.includes(p)?'V':p==='熟'?'前':p));
const vowel=w=>/^[aeiou]/i.test(w)&&!/^(uni[tfq]|use|usa)/i.test(w)||/^(honor|heir|hour)/i.test(w);
const out=[],err=[],seen=new Set(),ci=process.argv.indexOf('--check'),only=ci>0&&process.argv[ci+1];
for(const f of only?[only]:fs.readdirSync(R('data/sentences')).filter(f=>f.endsWith('.txt')).sort().map(f=>R('data/sentences/'+f)))
 for(const line of fs.readFileSync(f,'utf8').split(/\r?\n/)){
  if(!line.trim()||line[0]==='#')continue;
  const c=line.split('|').map(s=>s.trim()),m=c[0].match(/^(\d+) (.+)$/),e=t=>err.push(line.slice(0,40)+' … '+t);
  if(c.length!==4||!m){e('needs 4 parts');continue}
  const w=num.get(+m[1]),[,en,ja]=c;
  if(!w||w.w!==m[2]){e('number and word do not match');continue}
  if(seen.has(w.n))e('second sentence for this word');seen.add(w.n);
  if(en.split('____').length!==2)e('needs exactly one blank');
  if(!/[ぁ-んァ-ン一-龥]/.test(ja))e('no Japanese');
  if(new RegExp('\\b'+w.w+'\\b','i').test(en))e('sentence shows the answer');
  const wrong=c[3].split(',').map(s=>by.get(s.trim().toLowerCase()));
  if(wrong.length!==3||wrong.some(x=>!x)){e('wrong choices must be 3 words from the list: '+c[3]);continue}
  if(/[,.?!]/.test(ja))e('Japanese should use 、。？！');
  const all=[w,...wrong];
  if(new Set(all).size!==4)e('choices repeat');
  if(![...group(w)].some(p=>all.every(x=>group(x).has(p))))e('not the same part of speech: '+all.map(x=>x.w+'/'+[...group(x)]).join(' '));
  const art=en.match(/\b(an?) ____/i);
  if(art&&all.some(x=>vowel(x.w)!==(art[1].toLowerCase()==='an')))e('"'+art[1]+'" gives the answer away');
  out.push({n:w.n,en,ja,x:wrong.map(x=>x.n)});
 }
if(err.length){console.log(err.join('\n'));console.log(err.length+' problems, nothing written');process.exit(1)}
if(only){const m=only.match(/(\d{4})-(\d{4})\.txt$/),miss=[];if(m)for(let i=+m[1];i<=+m[2];i++)if(!seen.has(i))miss.push(i);
  const use={};for(const o of out)for(const x of o.x)use[x]=(use[x]||0)+1;const many=Object.entries(use).filter(e=>e[1]>6).map(e=>num.get(+e[0]).w+' x'+e[1]);
  console.log(out.length+' sentences pass. Missing: '+(miss.join(' ')||'none')+'. Used as a wrong choice more than 6 times: '+(many.join(', ')||'none'));process.exit(0)}
fs.writeFileSync(R('js/sentences.js'),'// Made by tools/build-sentences.js. Do not edit by hand.\nconst SENTENCES=[\n'+out.map(x=>JSON.stringify(x)).join(',\n')+'\n];\nif(typeof module!=="undefined")module.exports=SENTENCES;\n');
console.log(out.length+' sentences written');
const b=process.argv.indexOf('--blind');
if(b>0)fs.writeFileSync(process.argv[b+1],out.filter(s=>!process.argv[b+3]||s.n>=+process.argv[b+2]&&s.n<=+process.argv[b+3]).map((s,i)=>`Q${s.n}. ${s.en}\n   ${s.ja}\n   ${Q.shuffle([s.n,...s.x],Q.rng('blind'+s.n)).map((n,k)=>'ABCD'[k]+') '+num.get(n).w).join('  ')}`).join('\n\n')+'\n');
