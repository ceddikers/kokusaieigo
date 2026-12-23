// node tools/room-shot.js OUT.png "wall:brick,floor:lawn,decor:piano" [pet] [width height]
// Opens the square try-out (tools/square.html, needs node tools/serve.js running), goes into the student's own room with those
// things put in it, and takes a picture. Also: node tools/room-shot.js OUT.png "" seal  for the square with a pet.
const{chromium}=require('playwright');
(async()=>{const[out,use='',pet='',w=390,h=760]=process.argv.slice(2),b=await chromium.launch(),p=await b.newPage({viewport:{width:+w,height:+h}});
  p.on('pageerror',e=>console.log('page error:',e.message));
  await p.goto('http://localhost:'+(process.env.PORT||5190)+`/tools/square.html?local=1&gold=99999999&use=${use}&pet=${pet}`);await p.waitForTimeout(500);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Next/.test(x.textContent));b.click()});await p.waitForTimeout(500);
  await p.evaluate(()=>document.querySelector('.sq-room,.room,button.main')&&[...document.querySelectorAll('button')].find(x=>/1|Room|Snow/.test(x.textContent)&&!/Home/.test(x.textContent)).click());await p.waitForTimeout(1200);
  if(use)await p.evaluate(()=>sq.goHome());await p.waitForTimeout(1500);
  await p.screenshot({path:out});await b.close()})();
