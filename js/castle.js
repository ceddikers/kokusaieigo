'use strict';
// The class castle: a class puts gold together and its castle grows on the hill above the village (js/castle-art.js draws it, PracticeCore.GIFT has
// the steps, the Sheet adds the gifts up: giftLog in sheet/Code.gs). Each step gives the whole class a small bonus in practice
// (PracticeCore.CASTLE_DO), and it is something to be proud of together.
// Until the Sheet's script knows it (version 25) there is no castle anywhere in the game.
const Castle=(()=>{
  const R=PracticeCore,still=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  // what the Sheet knows: castle {'11':[gold, how many gave]}, mine: this student's gifts it has counted. The last answer is kept on the device
  let data=null,whose='',at=0,off=false;
  const kept=num=>{if(whose===num&&data)return data;const k=Store.get('castle');return k&&k.num===num?k:null};
  async function get(num,age=60e3){
    if(num!==whose){data=kept(num);whose=num;at=0}if(off||!SHEET_URL||!num||Date.now()-at<age)return false;at=Date.now();
    try{const r=await Store.post({act:'castle',num},20000);if(num!==whose)return false;if(!r.ok||!r.castle){if(!r.retry&&r.error!=='pin')off=true;return false}
      const all=d=>JSON.stringify(d&&[d.castle,d.who]),was=all(data);data={num,castle:r.castle,who:r.who||null,mine:r.mine||0};Store.set('castle',data);return all(data)!==was}catch(e){return false}}
  const pupil=n=>/^[12][1-3]\d\d$/.test(String(n));
  // first- and second-years never see each other's castles. The Sheet sends a student only their own year; here it is made sure of once more
  const maySee=(num,cls)=>!pupil(num)||String(num)[0]===cls[0];
  // a class's gold, with this student's newest gifts in it already
  const sumOf=(num,s,cls)=>{const d=kept(num),c=d&&maySee(num,cls)&&d.castle[cls];return c?c[0]+(pupil(num)&&String(num).slice(0,2)===cls?Math.max(0,(s.gift||0)-d.mine):0):null};
  // who gave how much in a class, the most first, with this student's newest gifts in it: [[number, gold]...]. null: the Sheet does not say
  // (a script before version 26, or, for a student, another class)
  const givers=(num,s,cls)=>{const d=kept(num),w=d&&d.who&&maySee(num,cls)&&d.who[cls];if(!w)return null;const me=String(num),l=w.filter(x=>String(x[0])!==me),had=w.find(x=>String(x[0])===me),n=pupil(me)&&me.slice(0,2)===cls?Math.max(had?had[1]:0,s.gift||0):0;
    return(n?[...l,[me,n]]:l).sort((a,b)=>b[1]-a[1]||a[0]-b[0])};
  // year: '1' or '2' for that year's classes only (a teacher in one year's village, or in the student view); without it a teacher sees all six
  const classes=(num,year)=>{const d=kept(num);return d&&!off?Object.keys(d.castle).filter(c=>maySee(num,c)&&(!year||c[0]===String(year))).sort():[]},named=c=>c[0]+'-'+c[1];
  const state=(num,s,cls)=>{const sum=sumOf(num,s,cls);return sum===null||off?null:{sum,...R.giftAt(sum)}};

  // bonuses in words: 'Attack +6%, Gold from monsters +10%'. l: [[which, how much]...], L: the language
  const says=(l,L)=>l.map(([k,v])=>TEXT['cgs_'+k][L].replace('{n}',Math.round(v*100))).join(L?'、':', ');

  const pics=new Map(),painted=rows=>{const v=document.createElement('canvas'),g=v.getContext('2d');v.width=rows[0].length;v.height=rows.length;const im=g.createImageData(v.width,v.height),px=new Uint32Array(im.data.buffer);
    rows.forEach((r,y)=>r.forEach((h,x)=>{if(h)px[y*v.width+x]=h.pop?colourNumber(h[0])&0xffffff|Math.round(h[1]*255)<<24:colourNumber(h)}));g.putImageData(im,0,0);return v};
  // lift: how high the flying castle of step 10 is (lower in the village, where the picture ends above it)
  const pic=(n,c,f,lift=14)=>{f=n>=7?f:n>1?f%8:0;const k=[n,c,f,n>9?lift:''].join();if(!pics.has(k)){if(pics.size>80)pics.clear();pics.set(k,painted(CastleArt.castle(n,c,f,lift)))}return pics.get(k)};
  // from step 5 on the castle's own screen has a finer one (js/castle-grand.js): the pictures of its layers for one step and class
  const grand=new Map();let grandOf='';
  const layerOf=(kind,n,c,f=0)=>{if(grandOf!==n+'.'+c){grand.clear();grandOf=n+'.'+c}const k=kind+f;if(!grand.has(k)){const v=document.createElement('canvas');v.width=CastleGrand.W;v.height=CastleGrand.H;v.getContext('2d').putImageData(new ImageData(kind==='far'||kind==='body'?CastleGrand[kind](n,c):CastleGrand[kind](n,c,f),v.width,v.height),0,0);grand.set(k,v)}return grand.get(k)};
  // the northern lights of step 9 (w by h dots) and the sea of clouds under step 10, kept while the size stays the same. k: 15 a second
  const skies=new Map();let skySize='';
  const kept2=(size,k,make)=>{if(size!==skySize){skies.clear();skySize=size}if(!skies.has(k))skies.set(k,painted(make()));return skies.get(k)};
  const lights=(w,h,k)=>{const f=Math.floor(k/3)%72;return kept2(w+'x'+h,f,()=>CastleArt.aurora(w,h,f/3))};
  const sea=(w,h,k)=>{const f=Math.floor(k/4)%24;return kept2(w+'x'+h,'s'+f,()=>{const o=Array.from({length:40},()=>Array(w).fill(null));CastleArt.clouds((x,y,c)=>{const X=x+(w>>1);if(X>=0&&X<w&&y>=0&&y<40)o[y][X]=c},-w/2-22,w/2+22,f,12,40);return o})};
  // the night behind the castle: [the sky, the mountains with the forest and the snow the hill rises from] (js/winter-land.js), kept while the size
  // stays the same. Turned round, so the light comes from the left as it does on the castle, and dim, so the castle stands out
  let landNow=null,landSize='';
  const landOf=(w,h,base,foot)=>{const id=[w,h,base,foot].join();if(id===landSize)return landNow;landSize=id;const L=WinterLand,a=Array.from({length:h},()=>Array(w).fill(null)),b=Array.from({length:h},()=>Array(w).fill(null)),G=base+foot-1,big=Math.min(1.25,w/150),p=(x,y,c)=>{x=w-1-Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h)b[y][x]=c};
    const sky=['#080d2b','#0b1338','#0f1a48','#14245a','#1b326e','#254384','#33599c','#4672b0'],snow=['#e4eefc','#d5e3f8','#bfd2f0','#a6bfe6'];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[y][x]=L.ramp(sky,y/(base+2),x,y);
    L.range(p,{W:w,G,base:G-8*big,high:62*big,step:58*big,seed:21,mist:24,c:{rim:'#8fb0df',lit:'#5f82ba',mid:'#4a6ba3',shade:'#325089',deep:'#294277',rock:'#41629b',mist:'#36588f'}});
    L.range(p,{W:w,G,base:G,high:36*big,step:36*big,seed:27,mist:14,c:{rim:'#6684bb',lit:'#3f5c96',mid:'#324c83',shade:'#23396d',deep:'#1c2f5d',rock:'#2b4478',mist:'#233e73'}});
    L.forest(p,{W:w,G,high:20*big,seed:8,c:{dark:'#0b1c34',lit:'#13324c',snow:'#6484b8'}});
    for(let x=0;x<w;x++){const e=G+Math.round(Math.sin(x/17)*1.4);for(let y=e;y<h;y++)b[y][x]=y===e?'#ffffff':L.ramp(snow,(y-e)/Math.max(8,h-e)*.9+(L.wave(x/13,5)-.5)*.3,x,y)}
    return landNow=[painted(a),painted(b)]};
  const rnd=(i,s)=>{let h=Math.imul(i+1,374761393)^Math.imul(s+7,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};

  // the screen. ui: {el,button,t,lang,num,cls,year: see classes,load,put,sync,done,help: the ? button, if there is one}. It lies over the shop or the village square
  function open(ui){
    const{el,button,t,num,load,put,sync,done}=ui,my=ui.cls,can=pupil(num)&&String(num).slice(0,2)===my;let cls=my,amount=0,timer=0,fresh=0,tick=0,flash=-99,coins=[],bits=[],w=0,h=0,S=2;
    const canvas=el('canvas','cs-view'),g=canvas.getContext('2d'),tabs=el('div','cs-tabs'),name=el('b','cs-name'),gold=el('span','cs-sum'),fill=el('i',''),line=el('p','cs-line'),amounts=el('div','cs-amounts'),note=el('p','cs-note'),go=button('main cs-give','',give),purse=el('b',''),whoGo=button('plain cs-who',[icon('trophy'),el('span','',t('castleWho'))],()=>over(t('castleWhoIn',{c:named(cls)}),'',whoGo,rows)),bonus=button('cs-gives','',()=>over(t('castleGives'),t('castleGivesNote'),bonus,steps));canvas.setAttribute('aria-hidden','true');
    const close=()=>{clearInterval(timer);clearInterval(fresh);removeEventListener('keydown',esc);host.remove();done()},esc=e=>{if(e.key==='Escape'&&!e.defaultPrevented)sheet?shut():close()};
    let sheet=null,refill=null,from=null;const shut=()=>{sheet.remove();sheet=refill=null;from.focus({preventScroll:true})};
    const host=el('div','castle-host',el('div','castle',el('div','cs-head',el('h1','',t('castle')),el('span','coins',icon('gold'),purse),ui.help||'',button('plain small-btn',t('shopBack'),close)),el('div','cs-scene',canvas,tabs,whoGo),
      el('div','cs-panel',el('div','cs-row',name,gold),el('div','bar cs-bar',fill),line,bonus,amounts,note,go)));host.setAttribute('role','dialog');host.setAttribute('aria-label',t('castle'));
    const fmt=n=>n.toLocaleString(),brief=n=>n<1e8?fmt(n):R.short(n); // brief: from 100 million on, the whole number needs a second line, which would push the panel about
    // a list over the castle. by: the button that opened it, put: what fills it
    function over(title,words,by,put){if(sheet)return;from=by;refill=put;const ok=button('main',t('castleClose'),shut);
      sheet=el('div','cs-over',el('section','card cs-list',el('h2','',title),words?el('p','soft',words):'',el('ol','ranks'),ok));sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-label',title);
      sheet.addEventListener('click',e=>{if(e.target===sheet)shut()});host.append(sheet);put();ok.focus({preventScroll:true})}
    // what each of the ten steps gives
    function steps(){const n=(state(num,load(),cls)||{n:0}).n;sheet.querySelector('.ranks').replaceChildren(...R.CASTLE_DO.slice(1).map((l,i)=>el('li','cs-step'+(i<n?' got':i===n?' next':''),el('span','place',i+1),el('div','cs-stepw',el('b','',t('castle_'+(i+1))),el('span','',says(l,ui.lang))),i<n?icon('star'):i===n?el('small','',t('castleNextUp')):'')))}
    // who gave how much. The same amount is the same place
    function rows(){const l=givers(num,load(),cls)||[],ol=sheet.querySelector('.ranks'),at=ol.scrollTop;let p=0;
      ol.replaceChildren(...(l.length?l.map((x,i)=>{if(!i||l[i-1][1]!==x[1])p=i+1;return el('li',String(x[0])===String(num)?'me':'',el('span','place p'+p,p),el('b','who',x[0]),el('span','words',icon('gold'),fmt(x[1])))}):[el('li','empty',t('castleNobody'))]));ol.scrollTop=at}
    function show(){
      const s=load(),A=state(num,s,cls)||{sum:0,...R.giftAt(0)};purse.textContent=s.gold<1e9?fmt(s.gold):R.short(s.gold);
      tabs.replaceChildren(...classes(num,ui.year).map(c=>{const q=state(num,s,c),b=button('cs-tab c'+c[1]+(c===cls?' on':''),[el('b','',named(c)),el('small','',t('castleLv',{n:q.n}))],()=>{cls=c;Sound.play('tick');show()});b.setAttribute('aria-pressed',c===cls);if(c===my)b.classList.add('ours');return b}));
      name.textContent=t('castle_'+A.n);gold.replaceChildren(icon('gold'),brief(A.sum));fill.style.width=Math.round(100*A.part)+'%';
      line.textContent=A.to?t('castleNext',{x:t('castle_'+(A.n+1)),n:brief(A.left)}):t('castleFull');
      // five fixed places, so nothing moves from class to class; an arrow shows what the next step changes
      const now=R.castleGives(A.n),soon=Object.fromEntries(R.castleNew(A.n+1)),pc=v=>Math.round(v*100)+'%';bonus.replaceChildren(el('span','cs-bonus',el('b','',t('castleGives')),el('i','',t('castleGivesAll'))),...['atk','gold','xp','boss','luck'].map(k=>el('span','cs-cell'+(now[k]?' has':'')+(soon[k]?' soon':''),el('small','',t('cg_'+k)),el('b','',now[k]?'+'+pc(now[k]):'–'),el('i','',soon[k]?'→ '+pc(soon[k]):''))));bonus.setAttribute('aria-label',t('castleGives')+': '+(says(Object.entries(now),ui.lang)||'–'));
      amounts.replaceChildren(...R.giftAmounts(s.gold).map(n=>{const b=button('cs-amount'+(n===amount?' on':''),n<1e6?fmt(n):R.short(n),()=>{amount=n;Sound.play('tick');show()});b.disabled=!can||cls!==my||!A.to||s.gold<n;b.setAttribute('aria-pressed',n===amount);return b}));
      host.firstChild.classList.toggle('full',!A.to);if(!A.to)amount=0;const ok=can&&cls===my&&amount&&s.gold>=amount;go.disabled=!ok;go.replaceChildren(icon('gold'),el('span','',amount&&can&&cls===my?t('castleGive',{n:fmt(amount)}):t(A.to?'castlePick':'castleDone')));
      const d=kept(num),people=d?d.castle[cls][1]:0;note.textContent=!can?t('castleStaff'):cls!==my?t('castleOther',{c:named(my)}):s.gift?t('castleMine',{n:brief(s.gift)}):people?t('castlePeople',{n:people}):t('castleFirst');
      whoGo.style.visibility=givers(num,s,cls)?'':'hidden';if(refill)refill();paint()}
    function give(){
      const s=load(),before=state(num,s,my);if(!put(v=>R.give(v,amount)))return Sound.play('wrong');const after=state(num,load(),my);Sound.play('buy');
      if(!still)for(let i=0;i<8+Math.log10(amount)*7;i++)coins.push({x:rnd(tick+i,1),d:i*.6,at:tick});
      if(after&&before&&after.n>before.n){const at=still?0:900;setTimeout(()=>{if(!host.isConnected)return;Sound.play('win');flash=tick;const b=el('div','cs-grew',el('b','',t('castleGrew')),el('span','',t('castle_'+after.n)),el('small','',t('castleGrewGives',{x:says(R.castleNew(after.n),ui.lang)})));host.querySelector('.cs-scene').append(b);setTimeout(()=>b.remove(),3200);if(!still)for(let i=0;i<90;i++)bits.push({x:rnd(i,tick),v:.5+rnd(i,2),c:['#ffd43f','#f0476a','#63d8ff','#ffffff','#9adf95'][i%5],at:tick})},at);shown=before.n;setTimeout(()=>{shown=null},at)}
      if(load().gold<amount)amount=0;show();sync(true,true)}
    let shown=null; // while the coins are still flying the castle stays as it was
    function paint(){
      const box=canvas.parentNode.getBoundingClientRect();if(!box.width)return;const s=load(),A=state(num,s,cls)||{n:0},n=shown!==null&&cls===my?shown:A.n;const big=n>=CastleGrand.FROM,fine=devicePixelRatio>2.5?3:2;S=Math.max(1,Math.floor(Math.min(box.width/(big?206:132),box.height/(big?CastleGrand.ROOM[n]+22:116))*fine)/fine);const W=Math.ceil(box.width/S),H=Math.ceil(box.height/S);if(W!==w||H!==h){w=canvas.width=W;h=canvas.height=H}
      const k=still?0:tick,base=H-(big?22:14),land=landOf(W,H,base,big?11:3);g.drawImage(land[0],0,0);
      for(let i=0;i<W*H/260;i++){const x=Math.floor(rnd(i,3)*W),y=Math.floor(rnd(i,4)*H*.8);g.fillStyle=(k+i*7)%60<6?'#ffffff':'#6f8fd0';g.fillRect(x,y,1,1)}
      if(n>=9){const h=Math.round(Math.min(H*.72,96));g.drawImage(lights(W,h,k),0,Math.max(0,base-74-h+8))}
      // far mountains, then the snow the hill rises from
      g.drawImage(land[1],0,0);
      const x0=Math.round(W/2-CastleArt.X),y0=base-CastleArt.G+2,clouds=n>9?sea(W,Math.round(Math.min(H*.72,96)),k):null;if(clouds)g.drawImage(clouds,0,base-16);
      if(n>=6){const c=n>6?['rgba(140,234,255,.10)','rgba(255,240,170,.10)']:['rgba(255,240,170,.08)'];for(let i=0;i<5;i++){g.fillStyle=c[i%c.length];const a=(i-2)*.3+Math.sin(k*.02+i)*.05;g.beginPath();g.moveTo(W/2,base-20);g.lineTo(W/2+Math.sin(a-.07)*H*1.4,base-20-Math.cos(a-.07)*H*1.4);g.lineTo(W/2+Math.sin(a+.07)*H*1.4,base-20-Math.cos(a+.07)*H*1.4);g.fill()}}
      if(!big)g.drawImage(pic(n,+cls[1],Math.floor(k/2)%CastleArt.FRAMES),x0,y0);
      else{ // the flying castle rises and sinks a little; its beam goes on to the top of the screen
        const f=Math.floor(k/2)%CastleGrand.FRAMES,c=+cls[1],X=Math.round(W/2-CastleGrand.X),up=n>9?Math.max(12,Math.min(46,H-22-170))+Math.round(Math.sin(k*.05)*1.6):0,Y=base-CastleGrand.G-up;
        if(n>9)g.drawImage(layerOf('far',n,c),X,Y);const b=layerOf('back',n,c,f);if(n>8&&Y>0)g.drawImage(b,CastleGrand.X-9,0,19,1,X+CastleGrand.X-9,0,19,Y);g.drawImage(b,X,Y);g.drawImage(layerOf('body',n,c),X,Y);g.drawImage(layerOf('front',n,c,f),X,Y);
        if(clouds)g.drawImage(clouds,-9,base+2,W+18,clouds.height)}
      coins=coins.filter(c=>tick-c.at-c.d<14);for(const c of coins){const u=(tick-c.at-c.d)/14;if(u<0)continue;const X=W*(.2+c.x*.6)+(W/2-W*(.2+c.x*.6))*u,Y=H-(H-base+30)*u-Math.sin(u*Math.PI)*26;g.fillStyle='#8a5210';g.fillRect(X-1,Y-2,4,5);g.fillStyle=tick%3?'#ffd23f':'#fff2b0';g.fillRect(X-1,Y-2,3,4)}
      for(let i=0;i<(still?0:W/5);i++){const z=rnd(i,5);g.fillStyle='#ffffff';g.globalAlpha=.4+z*.6;g.fillRect(Math.floor((rnd(i,6)*W+Math.sin(k*.05+i)*5+W)%W),Math.floor((rnd(i,8)*H+k*(.25+z*.5))%H),z>.85?2:1,z>.85?2:1)}g.globalAlpha=1;
      bits=bits.filter(b=>tick-b.at<50);for(const b of bits){const u=(tick-b.at)/50;g.fillStyle=b.c;g.fillRect(b.x*W+Math.sin(u*9+b.v*9)*5,H*(1.1*u*(.4+b.v)-.05),2,(tick+b.v*9|0)%4>1?2:1)}
      const fl=tick-flash;if(!still&&fl>=0&&fl<8){g.globalAlpha=(1-fl/8)*.85;g.fillStyle='#fffbe0';g.fillRect(0,0,W,H);g.globalAlpha=1}}
    document.body.append(host);addEventListener('keydown',esc);show();new ResizeObserver(paint).observe(canvas.parentNode);
    if(!still)timer=setInterval(()=>{if(!host.isConnected)return clearInterval(timer);if(document.hidden)return;tick++;paint()},66);
    // classmates' gifts: asked for when it opens, then once a minute while it is open and on the screen
    const ask=()=>get(num,5e3).then(n=>{if(n&&host.isConnected)show()});ask();fresh=setInterval(()=>{if(!host.isConnected)return clearInterval(fresh);if(!document.hidden)ask()},60e3);return host}
  return{get,state,classes,open,pic,lights,named,says};
})();
