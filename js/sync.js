'use strict';
// Sends each student's practice and character to the Sheet, and brings them back on another device.
// Nothing waits for this: if it fails, the device still has everything and it is tried again later.
const Sync=(()=>{
  const AGAIN=5*60e3; // with nothing new to send, still ask now and then whether another device has been busy
  let off=false,busy=null,sent='',at=0;
  const meta=num=>Store.get('sync.'+num)||{rev:0,look:''};
  const stable=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(x=>[x,v[x]])):v);
  // quizzes finished on other devices count for gear and show a star; the score itself stays with the teacher
  function daysFrom(num,days){let n=0;for(const d of days||[]){const q=Store.quiz(num,d);if(!q||q.elsewhere&&!q.fin){Store.saveQuiz(num,d,{elsewhere:true,fin:true});n++}}return n}
  // quizzes a teacher has reset ([date, the ids of the attempts taken away]): this device forgets them, so the day is open again.
  // An attempt with another id is a new one, begun since the reset, and stays
  function resetFrom(num,list){let n=0;for(const[d,ids]of list||[]){const q=Store.quiz(num,d);if(q&&(q.elsewhere||ids.includes(q.id))){Store.saveQuiz(num,d,null);n++}}return n}
  // playing() says a fight is on: then results go out, but nothing that came back is put in place until it is over
  async function go(num,playing,ms,keep,force){
    let news=false;
    for(let turn=0;turn<3;turn++){
      const look=Store.get('look.'+num),m=meta(num),body={act:'sync',num,rev:m.rev};
      if(look){body.look=look;body.save=JSON.stringify(Store.get('prac.'+num)||{})}
      const now=num+JSON.stringify(body.look)+body.save;if(now===sent&&Date.now()-at<AGAIN&&!force)return news;force=false;
      const r=await Store.post(body,ms,keep);
      if(!r.ok){if(!r.retry&&r.error!=='pin')off=true;return news} // an older script in the Sheet: stop asking until the page is opened again
      if(resetFrom(num,r.resets))news=true;if(daysFrom(num,r.days))news=true;
      if(!r.stale){Store.set('sync.'+num,{rev:r.rev,look:JSON.stringify(look)});sent=now;at=Date.now();return news}
      if(playing())return news;
      let theirs=null;try{theirs=JSON.parse(r.save)}catch(e){}
      const mine=Store.get('look.'+num),kept=r.look&&(!mine||JSON.stringify(mine)===m.look)?r.look:mine; // a look changed here since last time wins
      if(kept)Store.set('look.'+num,kept);
      const merged=theirs&&PracticeCore.merge(Store.get('prac.'+num),theirs);
      if(theirs){Store.set('prac.'+num,merged);Practice.reset()}
      Store.set('sync.'+num,{rev:r.rev,look:JSON.stringify(r.look)});
      if(r.look||theirs)news=true;
      // nothing here that the Sheet lacks: don't send it back, or two open devices would keep answering each other
      if(theirs&&r.look&&stable(merged)===stable(PracticeCore.load(theirs))&&stable(kept)===stable(r.look)){sent=num+JSON.stringify(kept)+JSON.stringify(merged);at=Date.now();return news}
      if(!kept)return news; // a new student: nothing to send yet
    }
    return news;
  }
  // resolves to true when something new arrived from the Sheet
  function run(num,playing,ms=20000,keep=false,force=false){
    if(!SHEET_URL||off||!num)return Promise.resolve(false);
    return busy||(busy=go(num,playing,ms,keep,force).catch(()=>false).then(x=>{busy=null;return x}));
  }
  // the Sheet's version of this student's save, as the last sync left it
  return{run,rev:num=>meta(num).rev};
})();
