// node tools/serve.js : opens the page at http://localhost:5190 for testing.
const http=require('http'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json'};
http.createServer((q,r)=>{
  let u;try{u=decodeURIComponent(q.url.split('?')[0])}catch(e){u='/'}
  const f=path.join(root,u==='/'?'index.html':u);
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':(T[path.extname(f)]||'text/plain')+';charset=utf-8','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);
}).listen(5190,'127.0.0.1');
