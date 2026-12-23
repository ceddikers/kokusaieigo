// node tools/serve.js [port] : opens the page at http://localhost:5190 for testing.
// With ?sheet=test in the address, results go to a pretend Sheet in this window's memory, with 90 made-up students in it.
const http=require('http'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json'};
let pretend=null;
function sheet(body){
  if(!pretend){
    pretend=require('./fake-sheet.js')();pretend.G.setup();const r=require('../js/quiz-core.js').rng('class'),any=a=>a[Math.floor(r()*a.length)];
    // 90 made-up students: 60 first-years and 30 second-years, so both years' leaderboards have people on them. Each one
    // practises on some of the last 7 days (the pretend Sheet's clock is set to this computer's time for it, then put back),
    // so the Practice tab and the teachers' Students pages have days to show. Some words are mastered, some often missed.
    const kept=pretend.clock.t,now=Date.now(),seen=new Set();delete pretend.tabs.Practice;pretend.clock.t=now-6*864e5;pretend.G.practiceTab(); // the tab starts 7 days ago
    for(let i=0;i<90;i++){const words={},n=Math.floor(r()*r()*90);for(let k=0;k<n;k++)words[401+k]=[3,1,Math.floor(r()*2),6];
      for(let k=0;k<4+Math.floor(r()*8);k++)words[401+n+k]=[Math.floor(r()*3),1,1+Math.floor(r()*7),Math.floor(r()*4)];
      const num=String(any(i<60?[1100,1200,1300]:[2100,2200,2300])+1+Math.floor(r()*39));if(seen.has(num))continue;seen.add(num);
      const look={style:any(['short','spiky','bob','long','ponytail','curly']),hair:any(['brown','black','gold','red','silver','pink','blue','green']),skin:any([0,1,2,3]),eyes:'brown',outfit:any(['adventurer','wizard','uniform','parka','sailor','gakuran','hoodie','shiba','kimono']),hat:any(['none','none','beanie','catears','holly','bunny','crown']),weapon:any(['sword','candy','ice']),back:any(['none','wings','night','cattail'])},stage=1+Math.floor(n/2.5),level=1+Math.floor(n/4);let asked=n*9,right=n*7,rev=0,pdays=0;
      const days=[6,5,4,3,2,1,0].filter(k=>r()<.55);if(!days.length)days.push(0);
      for(const k of days){pretend.clock.t=now-k*864e5-Math.floor(r()*6)*36e5;const more=15+Math.floor(r()*r()*260),ok=Math.round(more*(.62+r()*.36));asked+=more;right+=ok;if(ok>=15)pdays++;
        const day=new Date(pretend.clock.t+9*36e5).toISOString().slice(0,10),quest={day,list:[['answer',Math.min(40,more),more>=40?1:0],['right',Math.min(25,ok),ok>=25?1:0],['monsters',15,r()<.5?1:0]],chest:0};
        rev=pretend.G.doPost({postData:{contents:JSON.stringify({act:'sync',num,rev,look,save:JSON.stringify({asked,right,stage,level,words,pdays,quest})})}}).rev}}
    pretend.clock.t=kept;
    // and three days of quiz results, so the teachers' pages have something to show: some words are harder than others
    const W=new Function(fs.readFileSync(path.join(root,'js/words.js'),'utf8')+';return WORDS')(),Q=require('../js/quiz-core.js');
    for(const[d,date]of['2026-12-25','2026-12-26','2026-12-27'].entries())for(let i=0;i<70;i++){const[a,b]=Q.RANGES[d],num=String(any([1100,1200,1300])+1+Math.floor(r()*39)),pool=W.filter(w=>w.n>=a&&w.n<=b);
      const items=Array.from({length:15},()=>{const w=any(pool),hard=(w.n*37%100)/100,ok=r()>hard*.8;return{w:w.w,ok,a:ok?w.w:r()<.5?any(pool.filter(x=>x!==w)).w:w.w.slice(0,-1)+(w.w.endsWith('e')?'a':'e')}});
      pretend.G.doPost({postData:{contents:JSON.stringify({act:'finish',num,date,hour:9,id:'pretend-'+date+'-'+i,started:new Date().toISOString(),at:new Date().toISOString(),items})}})}
  }
  return pretend.G.doPost({postData:{contents:body}});
}
setInterval(()=>{if(pretend)for(const k of['board','roster','raidnow','castlenow'])pretend.cache.delete(k)},2e3); // the real Sheet forgets these after a minute; the pretend cache never does by itself
http.createServer((q,r)=>{
  if(q.method==='POST'&&q.url==='/sheet'){let b='';q.on('data',d=>b+=d).on('end',()=>setTimeout(()=>{r.writeHead(200,{'Content-Type':'application/json'});r.end(JSON.stringify(sheet(b)))},300));return}
  let u;try{u=decodeURIComponent(q.url.split('?')[0])}catch(e){u='/'}
  const f=path.join(root,u==='/'?'index.html':u);
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':(T[path.extname(f)]||'text/plain')+';charset=utf-8','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);
}).listen(+process.argv[2]||5190,'127.0.0.1');
