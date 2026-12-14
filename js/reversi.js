'use strict';
// Reversi at the table in the square, on a small 6 by 6 board so a game takes a few minutes. Choose a place, then get a
// word right to put the piece down. With nobody to play, or if the other player leaves, the scarf thief takes the seat.
// A game is only its list of moves, so both screens always work out the same board.
const ReversiCore=(()=>{
  const N=6,DARK=1,LIGHT=2,WAYS=[-1,0,1].flatMap(a=>[-1,0,1].map(b=>[a,b])).filter(([a,b])=>a||b);
  const first=()=>{const b=Array(N*N).fill(0);b[14]=b[21]=LIGHT;b[15]=b[20]=DARK;return b};
  function flips(b,i,c){
    if(b[i])return[];const out=[],y=Math.floor(i/N),x=i%N;
    for(const[dy,dx]of WAYS){const line=[];let v=y+dy,u=x+dx;while(v>=0&&u>=0&&v<N&&u<N&&b[v*N+u]===3-c){line.push(v*N+u);v+=dy;u+=dx}if(line.length&&v>=0&&u>=0&&v<N&&u<N&&b[v*N+u]===c)out.push(...line)}
    return out;
  }
  const legal=(b,c)=>b.map((_,i)=>i).filter(i=>flips(b,i,c).length);
  const count=(b,c)=>b.filter(x=>x===c).length;
  // plays a list of moves from the start. null if any of them is not allowed. turn 0 = the game is over
  function replay(moves){
    let b=first(),turn=DARK,turned=[],passed=false;const by=[];
    if(!Array.isArray(moves)||moves.length>N*N)return null;
    for(const i of moves){
      if(!turn||!Number.isInteger(i)||i<0||i>=N*N)return null;turned=flips(b,i,turn);if(!turned.length)return null;
      b=b.slice();b[i]=turn;for(const k of turned)b[k]=turn;by.push(turn);passed=false;
      const next=3-turn;if(legal(b,next).length)turn=next;else if(legal(b,turn).length)passed=true;else turn=0;
    }
    return{board:b,turn,turned,passed,by,last:moves.length?moves[moves.length-1]:-1};
  }
  // the scarf thief: likes corners, dislikes giving them away, and is not always careful
  const worth=i=>{const y=Math.floor(i/N),x=i%N,e=v=>v===0||v===N-1,n=v=>v===1||v===N-2;return e(x)&&e(y)?14:n(x)&&n(y)?-7:(e(x)&&n(y)||n(x)&&e(y))?-4:e(x)||e(y)?3:0};
  function think(b,c,r){
    if(r()<.45){const l=legal(b,c);return l[Math.floor(r()*l.length)]} // not paying attention
    let best=-1e9,at=-1;
    for(const i of legal(b,c)){const f=flips(b,i,c),d=b.slice();d[i]=c;for(const k of f)d[k]=c;const reply=Math.max(0,...legal(d,3-c).map(k=>worth(k)+flips(d,k,3-c).length*.6)),v=worth(i)+f.length*.6-reply*.7+r()*7;if(v>best){best=v;at=i}}
    return at;
  }
  return{N,DARK,LIGHT,first,flips,legal,count,replay,think};
})();

const REVERSI_TEXT={title:['Reversi','オセロ'],wait:['Waiting for someone to join…','相手を待っています…'],solo:['Play the scarf thief','マフラーどろぼうと対戦'],leave:['Leave','やめる'],
  yours:['Your turn! Choose a place.','あなたの番です。場所を選ぼう。'],theirs:['{n} is thinking…','{n}が考えています…'],word:['Get it right to place your piece!','正解すると石を置けます！'],pass:['{n} can’t move. Go again!','{n}は置けません。もう一度！'],skip:['You can’t move this time.','今回は置ける場所がありません。'],
  left:['{n} left. The scarf thief takes over!','{n}が退出しました。マフラーどろぼうが交代！'],slow:['Let the scarf thief play instead','マフラーどろぼうに交代'],win:['You win!','あなたの勝ち！'],lose:['{n} wins!','{n}の勝ち！'],draw:['It’s a draw!','引き分け！'],again:['Play again','もう一度'],back:['Back to the square','広場へ戻る'],how:['Trap the other colour between yours to turn it over.','相手の石をはさむと、自分の色に変わります。']};

const Reversi=(()=>{
  const C=ReversiCore,{el,button}=SquareTools;
  // a wooden board with felt, and round stones with an edge, all in pixels
  let looks=null;
  function paint(root){
    if(!looks){const r=SquareArt.rand,url=(w,h,f)=>'url('+SquareTools.toCanvas(Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>f(x,y)))).toDataURL()+')';
      const stone=c=>url(24,24,(x,y)=>{const d=Math.hypot(x-11.5,y-10),e=Math.hypot(x-11.5,y-13);if(d>=10.2)return e<10.2?(e>9.3?c[0]:c[1]):null;if(d>9.3)return c[0];const u=Math.hypot(x-8,y-6);return d>7&&d<8?c[2]:u<2.2?c[4]:x+y<17?c[3]:c[2]});
      looks={dark:stone(['#060a22','#0b1130','#1b2550','#28366c','#7f95e0']),light:stone(['#5a6ea8','#8fa6d6','#d5e3f8','#f4f9ff','#ffffff']),felt:url(24,24,(x,y)=>x===0||y===0?'#3c9468':x===23||y===23?'#1c5a3e':r(x,y,3)>.86?'#31805b':r(x,y,4)>.84?'#27694a':'#2c7653'),wood:url(48,24,(x,y)=>{const n=SquareArt.smooth(x/16,y/2.2,5);return y%12===11?'#4a2c1c':n>.62?'#9a6a40':n>.38?'#875a35':'#74492b'})}}
    for(const k in looks)root.style.setProperty('--'+k,looks[k]);
  }
  function open(box,{me,lang=0,live,words,nickOf,tidy,host=null,room=0,leave}){
    const t=(k,v={})=>REVERSI_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]),play=(n,x)=>typeof Sound!=='undefined'&&Sound.play(n,x),thief=TEXT.mon_penguin[lang];
    const board=el('div','rv-board'),top=el('div','rv-top'),low=el('div','sled-ask rv-low'),root=el('div','sled rv',el('div','sled-stage rv-stage',top,el('div','rv-mid',board)),low);box.append(root);paint(root);const stage=root.firstChild,yard=el('canvas','rv-yard');stage.prepend(yard);
    const fit=()=>{const S=3,w=Math.ceil(stage.clientWidth/S),h=Math.ceil(stage.clientHeight/S);if(w<9||h<9)return;yard.width=w;yard.height=h;yard.getContext('2d').drawImage(Lobby.field(room,w,h,Math.round(h*.45)),0,0)},size=new ResizeObserver(fit);size.observe(stage);fit();
    let running=true,phase='',id='',colour=C.DARK,rival=null,moves=[],state=C.replay([]),asking=null,chosen=-1,since=0,note='',rnd=Math.random,thinking=0;
    const cells=Array.from({length:36},(_,i)=>{const b=button('rv-cell','',()=>choose(i));board.append(b);return b});
    const recOf=i=>live&&live.all().get(i),said=x=>{if(live)live.set('rev',x)};
    const face=p=>{const c=el('canvas','hero');if(p.look)heroPaint(c,p.look,{bare:true},'hat');else{const m=SquareTools.toCanvas(MONSTERS.penguin.draw({}));c.width=44;c.height=44;c.getContext('2d').drawImage(m,-34,-24)}return c};

    // sit down: join somebody who is waiting, or wait for a partner
    function wait(to){
      phase='wait';moves=[];state=C.replay([]);rival=null;chosen=-1;asking=null;note='';since=Date.now();
      const r=to&&recOf(to);
      if(r&&r.rev&&r.rev.open){id=r.rev.id;colour=C.LIGHT;rival={id:to};said({id,to})}
      else{id=Math.random().toString(36).slice(2,9);colour=C.DARK;said({id,open:true})}
      draw();
    }
    function begin(p,c){rival=p;colour=c;phase='play';since=Date.now();play('go');draw()}
    const person=i=>{const r=recOf(i);if(!r||!r.who)return null;const w=tidy(r.who);return{id:i,name:nickOf(w.nick),look:w.look}};
    const solo=()=>{said(null);begin({name:thief,bot:true},C.DARK)};
    function takeOver(){note=t('left',{n:rival.name});said(null);rival={name:thief,bot:true};since=Date.now();thinking=0;draw()}
    // looked at a few times a second: has somebody joined, moved or left?
    function look(){
      if(!running)return;if(!root.isConnected)return quit();
      if(phase==='wait'&&live){
        if(rival){ // asked to join: wait for their yes
          const r=recOf(rival.id);if(r&&r.rev&&r.rev.id===id&&r.rev.vs===live.id){const p=person(rival.id);if(p)return begin(p,C.LIGHT)}
          if(!r||!r.rev||r.rev.id!==id||r.rev.vs&&r.rev.vs!==live.id||Date.now()-since>5000)return wait(null);
        }else{
          for(const[i,r]of live.all())if(r.rev&&r.rev.to===live.id&&r.rev.id===id){const p=person(i);if(p){said({id,vs:i,moves:[]});return begin(p,C.DARK)}}
          // two people waiting at once: the later one by name joins the other
          const other=[...live.all()].find(([i,r])=>r.rev&&r.rev.open&&i<live.id);if(other&&Date.now()-since>400)return wait(other[0]);
        }
      }
      if(phase==='play'){
        if(rival.bot){if(state.turn===3-colour){if(!thinking)thinking=Date.now()+1100+Math.random()*900;else if(Date.now()>thinking){thinking=0;put(C.think(state.board,state.turn,rnd))}}}
        else{
          const r=recOf(rival.id);if(!r||!r.rev||r.rev.id!==id)return takeOver();const m=r.rev.moves;
          if(Array.isArray(m)&&m.length>moves.length&&moves.every((x,i)=>m[i]===x)){const s=C.replay(m);if(s&&s.by.slice(moves.length).every(c=>c===3-colour)){moves=m.slice();state=s;share();moved()}}
          if(state.turn===3-colour&&Date.now()-since>40e3&&!low.querySelector('.rv-slow'))draw();
        }
      }
    }
    const share=()=>{if(rival&&!rival.bot)said(colour===C.DARK?{id,vs:rival.id,moves}:{id,to:rival.id,moves})};
    function put(i){const m=moves.concat([i]),s=C.replay(m);if(!s)return;moves=m;state=s;share();moved()}
    function moved(){
      since=Date.now();chosen=-1;asking=null;note=state.passed?(state.turn===colour?t('pass',{n:rival.name}):t('skip')):'';play('thud');
      if(!state.turn){phase='end';const d=C.count(state.board,colour)-C.count(state.board,3-colour);setTimeout(()=>{if(!running)return;play(d>0?'win':d<0?'lost':'done');SquareTools.ending(stage,d>0,lang)},500)}draw(true);
    }
    function choose(i){
      if(phase!=='play'||state.turn!==colour||asking&&asking.lock||!C.flips(state.board,i,colour).length)return;
      chosen=i;note='';if(!asking)nextWord();draw();
    }
    function nextWord(){asking={card:SquareTools.ask(words,lang,ok=>{
      play(ok?'right':'wrong',3);asking.lock=true;const a=asking;setTimeout(()=>{if(!running||asking!==a)return;if(ok&&phase==='play')put(chosen);else{nextWord();draw()}},ok?300:1600)})}}

    function draw(turning){
      const names=[{name:nickOf(me.nick),look:me.look,c:colour,mine:true},{...(rival||{}),name:rival&&rival.name||'?',c:3-colour}];
      top.replaceChildren(...names.map(p=>el('div','rv-who'+(phase==='play'&&state.turn===p.c?' on':'')+(p.mine?' mine':''),p.name==='?'?el('span','rv-none','?'):face(p),el('span','rv-name',p.name),el('i','rv-disc '+(p.c===C.DARK?'dark':'light')),el('b','',C.count(state.board,p.c)))));
      const can=phase==='play'&&state.turn===colour;
      cells.forEach((b,i)=>{
        const v=state.board[i],ok=can&&C.flips(state.board,i,colour).length>0,was=b.dataset.v;b.className='rv-cell'+(ok?' can':'')+(i===chosen?' chosen':'')+(i===state.last?' last':'');b.disabled=!ok;
        if(was!==String(v)||turning&&state.turned.includes(i)){b.replaceChildren(...v?[el('i','rv-disc '+(v===C.DARK?'dark':'light')+(turning?(i===state.last?' new':' turn'):''))]:[]);b.dataset.v=v}
        b.setAttribute('aria-label',(i%6+1)+', '+(Math.floor(i/6)+1)+(v?v===C.DARK?' ●':' ○':''));
      });
      const line=x=>el('p','rv-note',x),two=(...b)=>el('div','sled-two',...b);let l;
      if(phase==='wait')l=[el('p','rv-note',t('wait')),el('p','soft',t('how')),two(button('main',t('solo'),solo),button('plain',t('leave'),quit))];
      else if(phase==='end'){const a=C.count(state.board,colour),b=C.count(state.board,3-colour);l=[el('p','rv-end',(a>b?t('win'):a<b?t('lose',{n:rival.name}):t('draw'))),el('p','rv-score',a+' – '+b),two(button('main',t('again'),()=>wait(null)),button('plain',t('back'),quit))]}
      else if(asking)l=[asking.card];
      else if(state.turn===colour)l=[line(note||t('yours')),el('p','soft',note?t('yours'):t('how')),button('plain rv-leave',t('leave'),quit)];
      else l=[line(t('theirs',{n:rival.name})),note&&el('p','soft',note),!rival.bot&&Date.now()-since>40e3&&button('plain rv-slow',t('slow'),takeOver),button('plain rv-leave',t('leave'),quit)];
      low.replaceChildren(...l.filter(Boolean));
    }
    function quit(){if(!running)return;running=false;size.disconnect();clearInterval(timer);off();root.remove();said(null);leave()}
    const off=live?live.on((i,k)=>{if(k===null||k==='rev')look()}):()=>{},timer=setInterval(look,250);wait(host);
    return{peek:()=>({phase,id,colour,rival,moves,state,asking:asking&&asking.card.q,chosen}),choose,answer:ok=>asking&&asking.card.pick(ok),solo,quit};
  }
  return{open};
})();
if(typeof module!=='undefined')module.exports={ReversiCore};
