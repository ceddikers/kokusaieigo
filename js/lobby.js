'use strict';
// Shared by the group games in the square: a short wait so that others can join, then everybody starts at the same moment.
// key: the part of the live record that says "I am in the game that starts at go". Nobody is in charge of the group.
const LOBBY_TEXT={starts:['Starts in {n}','スタートまで{n}'],of:['{n} of {m} students','{m}人中{n}人'],fill:['Monsters take the empty places.','空いた場所にはモンスターが入ります。'],leave:['Leave','やめる'],again:['Play again','もう一度'],back:['Back to the square','広場へ戻る'],go:['Go!','スタート！'],left:['left','退出']};
const Lobby=(()=>{
  const rng=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
  const KINDS=['snowball','penguin','fox','pine','lantern'];
  // the same monsters on every screen
  const bots=(go,n)=>{const r=rng(Math.floor(go/10)),k=KINDS.slice();return Array.from({length:n},()=>k.splice(Math.floor(r()*k.length),1)[0])};
  const words=lang=>(k,v={})=>LOBBY_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]);

  function group({live,key,seats,lang,me,nickOf,tidy,title,how,ask,big,start,quit}){
    const{el,button}=SquareTools,t=words(lang),play=n=>typeof Sound!=='undefined'&&Sound.play(n);let shown='',beeped=9;
    const others=()=>live?[...live.all()].filter(([,v])=>v.who):[],inIt=go=>others().filter(([,v])=>v[key]&&v[key].go===go&&!v[key].done);
    const G={go:0,now:()=>live?live.now():Date.now(),
      // join one that is about to start, or begin a new one: a little longer when somebody else is around to join
      open(){const now=G.now(),soon=others().map(([,v])=>v[key]&&!v[key].done&&v[key].go).filter(x=>x>now+1500&&x<now+20e3).sort((a,b)=>a-b).find(x=>inIt(x).length<seats);G.go=soon||Math.round(now+(others().length?12e3:5e3));shown='';beeped=9;if(live)live.set(key,{go:G.go})},
      people(){
        const l=inIt(G.go).map(([id,v])=>{const w=tidy(v.who);return{id,name:nickOf(w.nick),look:w.look}}),mine={id:live?live.id:'me',name:nickOf(me.nick),look:me.look,mine:true};
        l.push(mine);l.sort((a,b)=>a.id<b.id?-1:1);const r=l.slice(0,seats);if(!r.includes(mine))r[seats-1]=mine;return r},
      wait(){ // once a frame until it starts
        const s=Math.max(0,Math.ceil((G.go-G.now())/1000)),n=Math.min(seats,inIt(G.go).length+1),k=s+'|'+n;
        if(k!==shown){shown=k;big.textContent=s&&s<=3?String(s):'';if(s&&s<=3&&s<beeped){beeped=s;play('tick')}
          ask.replaceChildren(el('h2','',title),el('p','how',how),el('p','small',t('of',{n,m:seats})+(lang?'。':'. ')+t('fill')),el('p','starts',t('starts',{n:s})),button('plain',t('leave'),quit))}
        if(G.now()>=G.go){big.textContent=t('go');play('bell');setTimeout(()=>{if(big.textContent===t('go'))big.textContent=''},900);start()}},
      here:id=>!!(live&&live.all().get(id)&&live.all().get(id)[key]&&live.all().get(id)[key].go===G.go),
      finish(){if(live)live.set(key,{go:G.go,done:true})},stop(){if(live)live.set(key,null)}};
    return G;
  }
  // sky and snow to play on, under the sky of your room. hz: where the snow begins
  let last=null;
  function field(room,w,h,hz){
    const key=[room,w,h,hz].join();if(last&&last.key===key)return last.c;const A=SquareArt,rows=A.sky(room,w,hz);
    for(let y=hz;y<h;y++)rows.push(Array.from({length:w},(_,x)=>{const n=A.smooth(x/46,y/11,1)*.8+A.smooth(x/17,y/5,2)*.2;return y<hz+2?'#f4f9ff':A.rand(x,y,5)>.995?'#ffffff':n>.62?'#cfdff7':n>.4?'#c0d2f0':'#b2c6ea'}));
    last={key,c:SquareTools.toCanvas(rows)};return last.c;
  }
  // a name over somebody's head, kept inside the picture
  function tagAt(p,x,y,width){const w=p.tagW||(p.tagW=p.tag.offsetWidth);p.tag.style.transform=`translate(${Math.round(Math.max(w/2+3,Math.min(width-w/2-3,x)))}px,${Math.round(y)}px) translate(-50%,-100%)`}
  return{tagAt,rng,bots,group,field,words};
})();
if(typeof module!=='undefined')module.exports={Lobby};
