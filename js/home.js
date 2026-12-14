'use strict';
// Everybody has a small room of their own, behind the door in the square. Things for it cost gold from practice, a little more
// each time. Others can come in and look. A room is only one choice for each place: {wall:'wood',floor:'boards',...}.
const HOME_SLOTS=[
  {key:'wall',name:['Wall','かべ'],items:[['wood',['Wooden wall','木のかべ']],['sky',['Blue stripes','青いしま']],['night',['Starry night','星空']],['rose',['Red check','赤いチェック']]]},
  {key:'floor',name:['Floor','ゆか'],items:[['boards',['Boards','板']],['tatami',['Tatami','たたみ']],['tiles',['Ice tiles','氷のタイル']],['plum',['Soft carpet','ふかふかじゅうたん']]]},
  {key:'rug',name:['Rug','ラグ'],items:[['round',['Round rug','丸いラグ']],['flake',['Snowflake rug','雪のラグ']],['star',['Star rug','星のラグ']],['fish',['Fish rug','魚のラグ']]]},
  {key:'bed',name:['Corner','くつろぎ'],items:[['futon',['Futon','ふとん']],['bed',['Warm bed','あたたかいベッド']],['kotatsu',['Kotatsu','こたつ']],['tent',['Little tent','小さなテント']]]},
  {key:'light',name:['Light','あかり'],items:[['candle',['Candle','ろうそく']],['paper',['Paper lamp','和紙のランプ']],['globe',['Snow globe','スノードーム']],['fairy',['Fairy lights','イルミネーション']]]},
  {key:'decor',name:['Decoration','かざり'],items:[['plant',['Plant','植物']],['shelf',['Bookshelf','本だな']],['snowman',['Snowman','雪だるま']],['trophy',['Golden cup','金のトロフィー']]]},
  {key:'art',name:['On the wall','かべかざり'],items:[['picture',['Picture','絵']],['clock',['Clock','時計']],['window',['Window','まど']],['flag',['Star flag','星の旗']]]},
  {key:'pet',name:['Friend','ともだち'],items:[['none',['Nobody yet','まだいない']],['snowball',['Grumpy snowball','ふきげん雪玉']],['fox',['Ice fox','アイスフォックス']],['penguin',['Scarf thief','マフラーどろぼう']]]},
];
const HomeCore=(()=>{
  const first=()=>Object.fromEntries(HOME_SLOTS.map(s=>[s.key,s.items[0][0]]));
  const free=k=>HOME_SLOTS.some(s=>s.items[0][0]===k);
  // whatever arrives, the result is a whole room
  const tidy=u=>Object.fromEntries(HOME_SLOTS.map(s=>{const k=u&&typeof u==='object'?u[s.key]:'';return[s.key,s.items.some(i=>i[0]===k)?k:s.items[0][0]]}));
  const price=own=>Math.round(40*Math.pow(1.28,own.length)/5)*5;
  const has=(h,k)=>free(k)||h.own.includes(k);
  // purse: {gold(), spend(n), earn(n)}. h: {own:[...],use:{...}}
  function buy(h,k,purse){const c=price(h.own);if(has(h,k)||!HOME_SLOTS.some(s=>s.items.some(i=>i[0]===k))||purse.gold()<c)return false;purse.spend(c);h.own.push(k);return true}
  return{first,free,tidy,price,has,buy,fresh:()=>({own:[],use:first()})};
})();

const HOME_TEXT={mine:['My room','マイルーム'],of:['{n}’s room','{n}の部屋'],buy:['Get it: {n} gold','{n}ゴールドで買う'],poor:['Earn more gold in practice!','れんしゅうでゴールドを集めよう！'],use:['In use','使用中'],like:['Nice room!','すてき！'],liked:['{n} likes your room!','{n}が「すてき！」と言っています'],sent:['You said: nice room!','「すてき！」を送りました'],came:['{n} came to visit!','{n}が遊びに来ました！'],wave:['Wave','手をふる'],cheer:['Cheer','よろこぶ'],exit:['Square','広場'],got:['It’s yours!','手に入れた！']};

const Home=(()=>{
  const{el,button,toCanvas}=SquareTools,A=SquareArt,C=A.C;
  const box=(x,y,w,h,r)=>Array.from({length:w*h},(_,i)=>{const a=i%w,b=Math.floor(i/w);return[x+a,y+b,b===0||a===0?r[3]:b===h-1||a===w-1?r[0]:r[2]]});
  const WHITE=['#9aa6c6','#cfd9ea','#f3f7fd','#ffffff'],PAPER=['#d9a050','#ffd98a','#fff0c0','#ffffff'],BOOKS=[C.red,C.blue,C.gold,C.pine,C.plum,WHITE];
  // framed picture of somewhere outside
  const framed=(S,X,Y,w,h,room,r=C.wood)=>{const s=A.sky(room,w,h);S.part(box(X-w/2-3,Y,w+6,h+6,r),1).part(s.flatMap((q,y)=>q.map((c,x)=>[X-w/2+x,Y+3+y,c])));return S};
  // each draws on S, standing on (X,G)
  const ART={
    futon:[78,34,(S,X,G)=>S.part(box(X-35,G-9,70,9,WHITE),1).part(box(X-12,G-14,48,14,C.red),1).part(box(X-12,G-14,48,4,WHITE)).blob([[X-24,G-12,9,5,WHITE]],1)],
    bed:[86,52,(S,X,G)=>{S.part(box(X-40,G-40,7,40,C.wood),1).part(box(X+33,G-24,7,24,C.wood),1).part(box(X-34,G-12,68,8,C.wood),1).part(box(X-33,G-19,66,8,WHITE),1).part(box(X-10,G-24,44,16,C.blue),1).part(box(X-10,G-24,44,4,WHITE)).blob([[X-23,G-22,9,6,WHITE]],1);for(let i=0;i<5;i++)S.part([[X-3+i*8,G-14,'#ffd25e'],[X-2+i*8,G-14,'#ffd25e'],[X-3+i*8,G-13,'#ffd25e']])}],
    kotatsu:[84,46,(S,X,G)=>{const q=MORE_C.quilt,o=[];for(let j=0;j<20;j++){const w=26+Math.round(j*.65);for(let i=-w;i<=w;i++)o.push([X+i,G-20+j,(i+j*2+80)%16<2||(i-j*2+80)%16<2?q[3]:i<-w+3?q[1]:j>16?q[0]:q[i>w-5?1:2]])}S.part(o,1).part(box(X-29,G-25,59,6,C.wood),1).blob([[X-5,G-28,4.5,4,MORE_C.mikan],[X+4,G-28,4.5,4,MORE_C.mikan]],1).blob([[X-.5,G-33,4.5,4,MORE_C.mikan]],1)}],
    tent:[76,58,(S,X,G)=>{const o=[];for(let j=0;j<46;j++){const w=Math.round(3+j*.68);for(let i=-w;i<=w;i++){const s=Math.floor((i/w+1)*3.5)%2,d=j>14&&Math.abs(i)<(j-14)*.42;o.push([X+i,G-46+j,d?(i<-(j-14)*.3?'#4b2740':'#2a1d3c'):s?(i<0?'#fff3dc':'#e6d3c8'):i<0?'#e4604f':'#b93a3f'])}}S.part(o,1).limb([X,G-55],[X,G-45],2,2,C.wood,1).part(box(X+1,G-56,9,5,C.gold),1).blob([[X,G-3,9,4,WHITE]],1)}],
    candle:[30,44,(S,X,G)=>{S.part(box(X-10,G-16,21,4,C.wood),1).limb([X-7,G-12],[X-8,G-1],3,3,C.wood).limb([X+7,G-12],[X+8,G-1],3,3,C.wood).part(box(X-3,G-27,6,11,WHITE),1).blob([[X,G-31,2.6,4.2,['#e0641e','#ffa636','#ffe27a','#ffffff']]],1)}],
    paper:[34,56,(S,X,G)=>{S.part(box(X-11,G-46,22,40,PAPER),1);for(let j=0;j<5;j++)S.part(box(X-11,G-46+j*9,22,2,C.wood));S.part(box(X-1,G-46,2,40,C.wood)).part(box(X-13,G-6,26,5,C.wood),1)}],
    globe:[38,52,(S,X,G)=>{S.part(box(X-12,G-14,25,4,C.wood),1).limb([X-9,G-10],[X-9,G-1],3,3,C.wood).limb([X+9,G-10],[X+9,G-1],3,3,C.wood).blob([[X,G-28,13,13,['#3f79b8','#5f9fd2','#8fd0f0','#e6f8ff']]],1).blob([[X,G-20,10,4,WHITE]]).part(Array.from({length:11},(_,j)=>Array.from({length:1+j%4+(j>>1)},(_,i)=>[X-((j%4+(j>>1))>>1)+i,G-34+j,j%4===0?'#ffffff':i?'#2c7653':'#5cab6c'])).flat()).part([[X-7,G-33,'#ffffff'],[X+6,G-31,'#ffffff'],[X-5,G-27,'#ffffff'],[X+8,G-26,'#ffffff'],[X+3,G-38,'#ffffff']]).part(box(X-9,G-18,19,5,C.red),1)}],
    fairy:[44,26,(S,X,G)=>{for(let i=-19;i<=19;i++){const y=G-20+Math.round((1-(i/19)**2)*10);S.part([[X+i,y,'#26386f']]);if((i+19)%6===2)S.blob([[X+i,y+3,2,2.6,[C.red,C.gold,MON_C.ice,MON_C.leaf][((i+19)/6|0)%4]]],1)}}],
    plant:[36,54,(S,X,G)=>{for(const[a,b]of[[-10,-34],[10,-36],[-5,-44],[6,-46],[0,-38]])S.limb([X,G-14],[X+a,G+b],2,2,C.pine).blob([[X+a,G+b,5,6,MON_C.leaf]],1);S.part(box(X-9,G-15,19,14,MORE_C.paper),1).part(box(X-11,G-18,23,5,MORE_C.paper),1)}],
    shelf:[48,68,(S,X,G)=>{S.part(box(X-20,G-60,41,60,C.wood),1);for(let r=0;r<3;r++){const y=G-56+r*18;S.part(box(X-17,y,35,14,['#2a1a1a','#2a1a1a','#3a2320','#3a2320']));let x=X-16;for(let i=0;x<X+(r===1?6:15);i++){const w=3+Math.floor(A.rand(i,r)*2),h=9+Math.floor(A.rand(i,r,4)*4);S.part(box(x,y+14-h,w,h,BOOKS[(i+r*2)%6]));x+=w}if(r===1)S.blob([[X+12,y+9,4,4.5,MORE_C.mikan]],1)}}],
    snowman:[40,58,(S,X,G)=>S.blob([[X,G-13,15,13,WHITE]],1).blob([[X,G-34,11,10.5,WHITE]],1).part(box(X-10,G-27,20,4,C.red),1).part(box(X+4,G-25,4,9,C.red),1).part([[-4,-37],[-4,-36],[4,-37],[4,-36],[0,-17],[0,-11]].flatMap(([a,b])=>[[X+a,G+b,'#171a2c'],[X+a+1,G+b,'#171a2c']])).part([0,1,2,3,4].map(i=>[X+1+i,G-33,'#f79a3c'])).part(box(X-8,G-47,17,4,C.blue),1).part(box(X-5,G-55,11,9,C.blue),1)],
    trophy:[40,56,(S,X,G)=>{S.part(box(X-13,G-16,27,16,C.plum),1).part(box(X-6,G-19,13,4,C.gold),1).limb([X,G-28],[X,G-19],4,4,C.gold).limb([X-11,G-44],[X-5,G-33],2.4,2.4,C.gold).limb([X+11,G-44],[X+5,G-33],2.4,2.4,C.gold).blob([[X,G-39,9,10,C.gold]],1).part(box(X-10,G-50,21,5,C.gold),1);pineStar(S,X,G-38,0,4)}],
    picture:[50,40,(S,X,G)=>framed(S,X,G-34,34,24,3,C.gold)],
    clock:[34,40,(S,X,G)=>S.blob([[X,G-18,14,14,C.wood]],1).blob([[X,G-18,10.5,10.5,WHITE]]).limb([X,G-18],[X,G-25],2,2,MON_C.coal).limb([X,G-18],[X+5,G-16],2,2,MON_C.coal).part([[X,G-18,'#d8234a'],[X+1,G-18,'#d8234a']])],
    window:[60,48,(S,X,G,room)=>{framed(S,X,G-42,44,32,room,C.wood).part(box(X-1,G-39,2,32,C.wood)).part(box(X-22,G-24,44,2,C.wood)).part(box(X-25,G-5,50,4,C.snow),1)}],
    flag:[48,44,(S,X,G)=>{const o=[];for(let j=0;j<26;j++)for(let i=0;i<38;i++)if(i<38-Math.max(0,8-Math.abs(j-12.5)*.7))o.push([X-19+i,G-36+j,j%26<3||j>22?'#ffd25e':i<3?'#26386f':'#3b5596']);S.part(o,1);pineStar(S,X-2,G-23,0,8)}],
  };
  const arts=new Map(),artOf=(k,room=0)=>{const key=k==='window'?k+room:k;if(!arts.has(key)){const[w,h,f]=ART[k],S=pxSheet(w,h);f(S,w>>1,h-3,room);arts.set(key,Object.assign(toCanvas(S.done()),{ax:w>>1,ay:h-3}))}return arts.get(key)};
  const FILL={
    wood:(x,y)=>y%12===0?'#6d4650':(x+(y/12|0)*17)%46===0?'#7a4f50':A.rand(x>>3,y,2)>.86?'#a9785f':'#9c6c58',
    sky:(x,y)=>x%16<8?(x%16===0?'#8fb0e6':'#5a7cc0'):x%16===8?'#486bb2':'#4a6db3',
    night:(x,y)=>{const a=x%26-13,b=y%22-11,o=(x/26|0)+(y/22|0);return o%2===0&&Math.abs(a)+Math.abs(b)<3?'#ffd25e':A.rand(x,y,4)>.993?'#8fa9dd':'#24305f'},
    rose:(x,y)=>(x%18<3)+(y%18<3)===2?'#ffd0c4':x%18<3||y%18<3?'#d97a74':'#b94e57',
    boards:(x,y,d)=>{const r=Math.floor(Math.sqrt(d)*2.6),n=(x+r*37)%52;return Math.floor(Math.sqrt(Math.max(0,d-1))*2.6)!==r?'#6b3d28':n===0?'#74442c':A.rand(x>>4,r,1)>.6?'#b0764a':'#a56c42'},
    tatami:(x,y,d)=>{const r=Math.floor(d/22),n=(x+r*38+400)%76;return d%22<2||n<2?'#3c5a3c':x%2?'#b9b56e':'#c6c27c'},
    tiles:(x,y,d)=>{const r=Math.floor(d/11),n=(Math.floor((x+400)/20)+r)%2;return d%11===0||(x+400)%20===0?'#6d94c8':n?'#bfe3f7':'#93c4e8'},
    plum:(x,y)=>A.rand(x,y,6)>.82?'#9c5e94':(x+y)%2?'#8a5084':'#814a7c'};
  const RUG={round:['#b93a3f','#fff3dc'],flake:['#3b5596','#ffffff'],star:['#57378f','#ffd25e'],fish:['#1f5a8a','#c2f0ff']};
  function rugAt(k,u,v){ // inside the circle, -1..1
    const r=Math.hypot(u,v),a=Math.atan2(v,u),[c,m]=RUG[k];if(r>1)return null;if(r>.9)return m;
    if(k==='round')return r>.62&&r<.72||r<.28?m:c;if(k==='flake')return r<.78&&Math.abs(Math.sin(a*3))*r<.09||r<.5&&r>.4&&Math.abs(Math.sin(a*3))<.5?m:c;
    if(k==='star'){const q=Math.PI/5,e=Math.abs(((a+Math.PI/2+20*q)%(2*q)+2*q)%(2*q)-q)/q;return r<.3+.5*Math.pow(e,1.5)?m:c}const e=(u+.08)**2/.3+v*v/.14;return e<1&&!(Math.abs(u+.36)<.06&&Math.abs(v+.08)<.09)||u>.4&&u<.72&&Math.abs(v)<(u-.36)*.95?m:c;
  }
  let drawn=null;
  function shell(use,w,h,hz){ // wall, floor and rug as one picture
    const key=[use.wall,use.floor,use.rug,w,h,hz].join();if(drawn&&drawn.key===key)return drawn.c;const X=w>>1,ry=hz+(h-hz)*.66,rh=(h-hz)*.25,rw=Math.min(64,w*.36),rows=[];
    for(let y=0;y<h;y++)rows.push(Array.from({length:w},(_,i)=>{const x=i-X+480;if(y<hz-5){const c=FILL[use.wall](x,y);return y<3?C.wood[1]:c}if(y<hz)return y===hz-5?C.wood[3]:y===hz-1?C.wood[0]:C.wood[2];if(y===hz)return'#3a2320';return rugAt(use.rug,(i-X)/rw,(y-ry)/rh)||FILL[use.floor](x,y,y-hz)}));
    drawn={key,c:toCanvas(rows)};return drawn.c;
  }
  const thumb=(s,k)=>{if(s==='wall'||s==='floor')return toCanvas(Array.from({length:34},(_,y)=>Array.from({length:44},(_,x)=>FILL[k](x+480,y+3,y+3))));if(s==='rug')return toCanvas(Array.from({length:34},(_,y)=>Array.from({length:44},(_,x)=>rugAt(k,(x-21.5)/21,(y-16.5)/16))));
    if(s==='pet'){const c=el('canvas','');c.width=58;c.height=52;if(k!=='none')c.getContext('2d').drawImage(toCanvas(MONSTERS[k].draw({})),-28,-16);return c}const a=artOf(k),c=el('canvas','');c.width=a.width;c.height=a.height;c.getContext('2d').drawImage(a,0,0);return c};

  // owner: {id,nick,home} when visiting, or null for your own room. home: {data:{own,use},save(),purse}
  function open(outer,{me,lang=0,live,owner=null,home,room=0,nickOf,tidy,leave}){
    const t=(k,v={})=>HOME_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]),play=n=>typeof Sound!=='undefined'&&Sound.play(n),cast=Square.cast,K=HomeCore,mine=!owner,host=mine?(live?live.id:'me'):String(owner.id);
    const view=el('canvas','sled-view'),g=view.getContext('2d'),tags=el('div','sq-tags'),toast=el('div','toast sq-toast'),gold=el('b',''),purse=mine?el('div','sq-count hm-gold',icon('gold'),gold):null,stage=el('div','sled-stage',view,tags,el('div','hm-name',mine?t('mine'):t('of',{n:nickOf(owner.nick)})),purse,button('exit sq-exit',t('exit'),quit),toast),low=el('div','hm-low'),root=el('div','sled hm',stage,low);outer.append(root);
    let running=true,S=2,vw=1,vh=1,hz=60,tick=0,last=performance.now(),slot=0,use=K.tidy(mine?home.data.use:owner.home),trying=null,marks=[],said=0;
    const say=x=>{toast.textContent=x;toast.classList.remove('in');void toast.offsetWidth;toast.classList.add('in')};
    const people=new Map(),add=(id,w,isMe)=>{const p={id,nick:w.nick,look:w.look,pics:new Map(),seed:String(id).charCodeAt(0)*7,x:0,y:0,u:isMe?0:20,v:.8,tu:0,tv:.8,face:1,go:null,rest:'',act:null,mine:isMe,tag:el('span','sq-tag'+(isMe?' mine':''),nickOf(w.nick))};p.top=52-heroPixels(p.look,{bare:true}).findIndex(r=>r.some(Boolean));tags.append(p.tag);people.set(id,p);return p};
    const self=add('me',me,true);self.u=self.tu=mine?-12:26;const num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,+v)):a;
    // who else is in this room
    function look(id,k,v){
      if(!running||!live)return;const r=live.all().get(id),p=people.get(id),inside=r&&r.who&&r.in===host;
      if(!inside){if(p){p.tag.remove();people.delete(id)}}
      else if(!p){const q=add(id,tidy(r.who)),s=r.spot||[0,.8];q.u=q.tu=num(s[0],-84,84);q.v=q.tv=num(s[1],.5,.97);if(mine)say(t('came',{n:nickOf(q.nick)}))}
      else if(k==='spot'&&v){p.tu=num(v[0],-84,84);p.tv=num(v[1],.5,.97);p.act=null}
      else if(k==='act'&&v&&['wave','cheer'].includes(v.k)){p.act={k:v.k,at:tick};marks.push([p,v.k==='wave'?'heart':'note',tick])}
      if(k==='act'&&v&&v.k==='like'&&v.to===live.id&&mine){say(t('liked',{n:nickOf(tidy(r.who).nick)}));play('sparkle');if(people.get(id))marks.push([people.get(id),'heart',tick])}
      if(k==='home'&&id===host){use=K.tidy(v)}
    }
    const off=live?live.on(look):()=>{};
    function go(u,v){self.tu=Math.max(-84,Math.min(84,u));self.tv=Math.max(.5,Math.min(.97,v));self.act=null;if(live)live.set('spot',[Math.round(self.tu),Math.round(self.tv*100)/100])}
    function act(k){self.tu=self.u;self.tv=self.v;self.act={k,at:tick};marks.push([self,k==='wave'?'heart':'note',tick]);if(live)live.set('act',{k,to:null,n:'h'+ ++said+Date.now()%1e5})}
    function like(){self.act={k:'cheer',at:tick};marks.push([self,'heart',tick]);say(t('sent'));play('sparkle');if(live)live.set('act',{k:'like',to:host,n:'h'+ ++said+Date.now()%1e5})}
    view.onpointerdown=e=>{const b=view.getBoundingClientRect();go(((e.clientX-b.left)/S-vw/2)/wide(),((e.clientY-b.top)/S-hz)/(vh-hz))};

    function panel(){
      const acts=[['wave','hand'],['cheer','note']].map(([k,i])=>button('skill sq-act',[icon(i),el('span','',t(k))],()=>act(k)));
      if(!mine)return low.replaceChildren(button('main hm-like',t('like'),like),el('div','sq-acts hm-acts',acts));
      const s=HOME_SLOTS[slot],step=d=>()=>{trying=null;slot=(slot+d+HOME_SLOTS.length)%HOME_SLOTS.length;panel()},h=home.data,c=K.price(h.own);gold.textContent=home.purse.gold();
      const arrow=(d,x,l)=>{const b=button('plain sq-step',x,step(d));b.setAttribute('aria-label',l[lang]);return b};
      const tiles=s.items.map(([k,name])=>{const has=K.has(h,k),on=(trying||use[s.key])===k,b=button('hm-item'+(on?' on':'')+(has?'':' sale'),[thumb(s.key,k),el('span','',has?name[lang]:[icon('gold'),c])],()=>pick(k));b.setAttribute('aria-label',name[lang]);return b});
      low.replaceChildren(el('div','hm-row',arrow(-1,'‹',['Previous','前へ']),el('b','sq-word',s.name[lang]+' '+(slot+1)+'/'+HOME_SLOTS.length),arrow(1,'›',['Next','次へ'])),el('div','hm-items',tiles),trying?el('div','hm-acts',button('main hm-buy'+(home.purse.gold()<c?' poor':''),t('buy',{n:c}),buy)):el('div','sq-acts hm-acts',acts));
    }
    // a tap puts it in the room to look at; only the red button spends gold
    function pick(k){const s=HOME_SLOTS[slot];if(K.has(home.data,k)){trying=null;use[s.key]=k;save();play('tick')}else{trying=trying===k?null:k;play('tick')}panel()}
    function buy(){if(!trying)return;if(!K.buy(home.data,trying,home.purse)){say(t('poor'));return play('wrong')}use[HOME_SLOTS[slot].key]=trying;trying=null;save();play('buy');say(t('got'));self.act={k:'cheer',at:tick};panel()}
    function save(){home.data.use={...use};home.save();if(live)live.set('home',home.data.use)}

    function fit(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;S=Math.max(1,Math.round(Math.min(w/190,h/165)));vw=Math.ceil(w/S);vh=Math.ceil(h/S);view.width=vw;view.height=vh;view.style.width=vw*S+'px';view.style.height=vh*S+'px';hz=Math.round(vh*.46)}
    const watch=new ResizeObserver(fit);watch.observe(stage);fit();
    const wide=()=>Math.min(1,vw/194); // on a narrow phone everything stands a little closer together
    const px=Math.round,MARK={heart:['.XX.XX.','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'],note:['..XXXX','..X..X','..X..X','XXX.XX','XXX.XX']};
    function draw(dt){
      const X=vw>>1,F=vh-hz,W=wide(),now={...use};if(trying)now[HOME_SLOTS[slot].key]=trying;g.imageSmoothingEnabled=false;g.drawImage(shell(now,vw,vh,hz),0,0);const at=(k,x,y)=>{const a=artOf(k,room);g.drawImage(a,px(x)-a.ax,px(y)-a.ay)},shade=(x,y,w)=>{g.fillStyle='rgba(30,16,40,.28)';g.fillRect(px(x-w/2),px(y)-1,w,3)};
      at(now.art,X+2,hz-10);
      if(now.light==='fairy')for(let x=-11;x<vw+10;x+=7){const u=(x/60%1+1)%1,y=8+Math.sin(u*Math.PI)*9,c=['#ff7f9c','#ffe27a','#7fdcff','#9adf95'][((x+11)/7)%4],on=(tick>>3)%4!==((x+11)/7)%4;g.fillStyle='#26386f';g.fillRect(x,px(y),7,1);g.fillStyle=on?c:'#5a6690';g.fillRect(x+2,px(y)+1,3,4);if(on){g.globalAlpha=.25;g.fillStyle=c;g.fillRect(x,px(y)-1,7,8);g.globalAlpha=1}}
      const L=[[F*.28,()=>{shade(X-46*W,hz+F*.28,64);at(now.bed,X-46*W,hz+F*.28)}],[F*.1,()=>{shade(X+72*W,hz+F*.1,30);at(now.decor,X+72*W,hz+F*.1)}]];
      if(now.light!=='fairy')L.push([F*.14,()=>{const x=X+34*W,y=hz+F*.14;shade(x,y,22);at(now.light,x,y);for(const[r,q]of[[34,.07],[24,.08],[14,.1]]){g.globalAlpha=q+(tick%9<2?.01:0);g.fillStyle='#ffe6a6';g.beginPath();g.arc(x,y-30,r,0,7);g.fill()}g.globalAlpha=1}]);
      if(now.pet!=='none')L.push([F*.46,()=>{const x=X+56*W,y=hz+F*.46;shade(x,y,34);g.drawImage(cast.mon(now.pet,'idle',tick),px(x)-MON_X,px(y)-MON_G)}]);
      for(const p of people.values()){
        const dx=p.tu-p.u,dy=(p.tv-p.v)*F,d=Math.hypot(dx,dy),s=62*dt;if(d>1){const k=Math.min(1,s/d);p.u+=dx*k;p.v+=dy*k/F;p.go=(p.go||0)+s;if(Math.abs(dx)>1)p.face=dx<0?-1:1}else p.go=null;p.x=X+p.u*W;p.y=hz+p.v*F;
        L.push([p.v*F,()=>{const[c]=cast.frame({...p,x:0,y:0},tick);shade(p.x,p.y,24);g.save();g.translate(px(p.x),px(p.y));g.scale(p.face,1);g.drawImage(c,p.face<0?-34:-33,-52);g.restore();Lobby.tagAt(p,px(p.x)*S,px(p.y-p.top-3)*S,vw*S)}]);
      }
      L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();
      marks=marks.filter(([p,k,a])=>{const n=tick-a;if(n>26)return false;MARK[k].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='X'){g.fillStyle='#0c1335';g.fillRect(px(p.x)-5+i,px(p.y-p.top-14-Math.min(8,n*.6))+j,3,2)}}));MARK[k].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='X'){g.fillStyle=k==='heart'?'#ff7f9c':'#ffd43f';g.fillRect(px(p.x)-4+i,px(p.y-p.top-14-Math.min(8,n*.6))+j,1,1)}}));return true});
    }
    function loop(at){if(!running)return;if(!root.isConnected)return quit();requestAnimationFrame(loop);const dt=Math.min(.1,(at-last)/1000);if(dt<.015)return;last=at;tick=Math.floor(at/50);draw(dt)}
    function quit(){if(!running)return;running=false;watch.disconnect();off();root.remove();if(live){live.set('in',null);live.set('spot',null)}leave()}
    if(live){live.set('spot',[self.u,self.v]);live.set('in',host);for(const id of live.all().keys())look(id)}
    panel();requestAnimationFrame(loop);
    return{peek:()=>({slot,use:{...use},trying,own:mine?home.data.own.slice():null,here:[...people.values()].map(p=>nickOf(p.nick))}),go,act,like,step:d=>{slot=(slot+d+HOME_SLOTS.length)%HOME_SLOTS.length;trying=null;panel()},pick,buy,quit};
  }
  return{open,thumb};
})();
if(typeof module!=='undefined')module.exports={HomeCore,HOME_SLOTS};
