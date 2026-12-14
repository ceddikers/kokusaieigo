// node tools/serve.js [port] : opens the page at http://localhost:5190 for testing.
// With ?sheet=test in the address, results go to a pretend Sheet in this window's memory, with 90 made-up students in it.
const http=require('http'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json'};
let pretend=null;
function sheet(body){
  if(!pretend){
    pretend=require('./fake-sheet.js')();pretend.G.setup();const r=require('../js/quiz-core.js').rng('class'),any=a=>a[Math.floor(r()*a.length)];
    for(let i=0;i<90;i++){const words={},n=Math.floor(r()*r()*90);for(let k=0;k<n;k++)words[401+k]=[3,1];
      pretend.G.doPost({postData:{contents:JSON.stringify({act:'sync',num:String(any([1100,1200,1300])+1+Math.floor(r()*39)),rev:0,look:{style:any(['short','spiky','bob','long','ponytail','curly']),hair:any(['brown','black','gold','red','silver','pink','blue','green']),skin:any([0,1,2,3]),eyes:'brown',outfit:any(['adventurer','wizard','uniform','parka','sailor','gakuran','hoodie','shiba','kimono']),hat:any(['none','none','beanie','catears','holly','bunny','crown']),weapon:any(['sword','candy','ice']),back:any(['none','wings','night','cattail'])},save:JSON.stringify({asked:n*9,right:n*7,stage:1+Math.floor(n/2.5),level:1+Math.floor(n/4),words})})}})}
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
