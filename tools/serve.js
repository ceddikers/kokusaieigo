// node tools/serve.js [port] : opens the page at http://localhost:5190 for testing.
// With ?sheet=test in the address, results go to a pretend Sheet in this window's memory, with 90 made-up students in it.
const http=require('http'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json'};
let pretend=null;
function sheet(body){
  if(!pretend){
    pretend=require('./fake-sheet.js')();pretend.G.setup();const r=require('../js/quiz-core.js').rng('class'),any=a=>a[Math.floor(r()*a.length)];
    // 90 made-up students: 60 first-years and 30 second-years, so both years' leaderboards have people on them
    for(let i=0;i<90;i++){const words={},n=Math.floor(r()*r()*90);for(let k=0;k<n;k++)words[401+k]=[3,1];
      pretend.G.doPost({postData:{contents:JSON.stringify({act:'sync',num:String(any(i<60?[1100,1200,1300]:[2100,2200,2300])+1+Math.floor(r()*39)),rev:0,look:{style:any(['short','spiky','bob','long','ponytail','curly']),hair:any(['brown','black','gold','red','silver','pink','blue','green']),skin:any([0,1,2,3]),eyes:'brown',outfit:any(['adventurer','wizard','uniform','parka','sailor','gakuran','hoodie','shiba','kimono']),hat:any(['none','none','beanie','catears','holly','bunny','crown']),weapon:any(['sword','candy','ice']),back:any(['none','wings','night','cattail'])},save:JSON.stringify({asked:n*9,right:n*7,stage:1+Math.floor(n/2.5),level:1+Math.floor(n/4),words})})}})}
    // and three days of quiz results, so the teachers' pages have something to show: some words are harder than others
    const W=new Function(fs.readFileSync(path.join(root,'js/words.js'),'utf8')+';return WORDS')(),Q=require('../js/quiz-core.js');
    for(const[d,date]of['2026-12-25','2026-12-26','2026-12-27'].entries())for(let i=0;i<70;i++){const[a,b]=Q.RANGES[d],num=String(any([1100,1200,1300])+1+Math.floor(r()*39)),pool=W.filter(w=>w.n>=a&&w.n<=b);
      const items=Array.from({length:15},()=>{const w=any(pool),hard=(w.n*37%100)/100,ok=r()>hard*.8;return{w:w.w,ok,a:ok?w.w:r()<.5?any(pool.filter(x=>x!==w)).w:w.w.slice(0,-1)+(w.w.endsWith('e')?'a':'e')}});
      pretend.G.doPost({postData:{contents:JSON.stringify({act:'finish',num,date,hour:9,id:'pretend-'+date+'-'+i,started:new Date().toISOString(),at:new Date().toISOString(),items})}})}
  }
  return pretend.G.doPost({postData:{contents:body}});
}
http.createServer((q,r)=>{
  if(q.method==='POST'&&q.url==='/sheet'){let b='';q.on('data',d=>b+=d).on('end',()=>setTimeout(()=>{r.writeHead(200,{'Content-Type':'application/json'});r.end(JSON.stringify(sheet(b)))},300));return}
  let u;try{u=decodeURIComponent(q.url.split('?')[0])}catch(e){u='/'}
  const f=path.join(root,u==='/'?'index.html':u);
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':(T[path.extname(f)]||'text/plain')+';charset=utf-8','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);
}).listen(+process.argv[2]||5190,'127.0.0.1');
