'use strict';
// Small pixel icons for buttons, so they need fewer words. Each is 12 by 12.
const ICONS={
  raid:['oo........oo','oYo......oYo','oYYo.oo.oYYo','.oYoRRRRoYo.','..oRRRRRRo..','.oRpRRRRRRo.','.oRwoRRowRo.','.oRooRRooRo.','.oRRRRRRRRo.','.orwrwwrwro.','..orrrrrro..','...oooooo...'],
  eye:['............','............','....oooo....','..oowwwwoo..','.owwwNNwwwo.','owwwNiiNwwwo','owwwNiwNwwwo','.owwwNNwwwo.','..oowwwwoo..','....oooo....','............','............'],
  scroll:['.oooooooo...','oYwwwwwwYo..','oYwwwwwwYo..','.owNNNNwo...','.owwwwwwo...','.owNNNNwo...','.owwwwwwo...','.owNNNwwo...','.owwwwwwooo.','.owwwwwwYYYo','oYYYYYYYYYYo','.oooooooooo.'],
  trophy:['.oooooooooo.','ooYYYYYYyyoo','oYoYwYYyyoyo','oYoYwYYyyoyo','oYoYwYYyyoyo','.ooYwYYyyoo.','...oYYyyo...','....oYyo....','.....oo.....','....oYyo....','..oYYYYyyo..','..oooooooo..'],
  shirt:['...oo..oo...','.ooRRooRRoo.','oRRRRRRRRRRo','oRRpRRRRRRRo','oRRpRRRRRRRo','.oopRRRRRoo.','..opRRRRRo..','..opRYYRRo..','..opRYYRRo..','..oRRRRRRo..','..oRRRRRRo..','..oooooooo..'],
  bag:['....oooo....','...o....o...','...o....o...','.oooooooooo.','.oRRRRRRRpo.','.oRRRRRRRpo.','.oRRYYYRRpo.','.oRRYyYRRpo.','.oRRYYYRRpo.','.oRRRRRRRpo.','.oRRRRRRRRo.','.oooooooooo.'],
  lock:['....oooo....','...osssso...','..oso..oso..','..oso..oso..','..oso..oso..','.oooooooooo.','.oYYYYYYYyo.','.oYYYooYYyo.','.oYYYooYYyo.','.oYYYooYYyo.','.oyyyyyyyyo.','.oooooooooo.'],
  crown:['............','............','.o...oo...o.','oYo.oYYo.oyo','oYyooYyooyyo','oYyyYyyyyyyo','oYyyyyyyyyyo','oYyRyyiyyRyo','oYyyyyyyyyyo','.oooooooooo.','.oYyyyyyyyo.','.oooooooooo.'],
  play:['............','..oo........','..oYoo......','..oYwYoo....','..oYwwwYoo..','..oYwwwwwYo.','..oYwwwwyyo.','..oYwwwyoo..','..oYwyoo....','..oyoo......','..oo........','............'],
  star:['.....oo.....','....oYYo....','....oYyo....','oooooYyooooo','oYYYYwyyyyyo','.oYwwyyyyyo.','..oYyyyyyo..','..oYyyyyyo..','.oYyyooyyyo.','.oyyo..oyyo.','.ooo....ooo.','............'],
  sound:['............','.....ww.....','....www..w..','...wwww...w.','.wwwwww.w..w','.wwwwww..w.w','.wwwwww..w.w','.wwwwww.w..w','...wwww...w.','....www..w..','.....ww.....','............'],
  gear:['.....ww.....','..w.wwww.w..','.wwwwwwwwww.','..wwwSSwww..','.wwwS..Swww.','wwwS....Swww','wwwS....Swww','.wwwS..Swww.','..wwwSSwww..','.wwwwwwwwww.','..w.wwww.w..','.....ww.....'],
  quiet:['............','.....ww.....','....www.....','...wwww.....','.wwwwwwR...R','.wwwwww.R.R.','.wwwwww..R..','.wwwwww.R.R.','...wwwwR...R','....www.....','.....ww.....','............'],
  clock:['...oooooo...','..oYYYYYYo..','.oYwwwwwwYo.','oYwwwbwwwwYo','oYwwwbwwwwYo','oYwwwbwwwwYo','oYwwwbbbwwYo','oYwwwwwwwwYo','oYwwwwwwwwYo','.oYwwwwwwYo.','..oYYYYYYo..','...oooooo...'],
  shield:['............','.iiiiiiiiii.','.iwwwwsssSi.','.iwSSSsssSi.','.iwSSSsssSi.','.iwSSSsssSi.','.iwSSSsssSi.','..iwSSssSi..','..iwSSssSi..','...iwSsSi...','....iwSi....','.....ii.....'],
  atk:['.........www','........wSSw','.......wSSsw','......wSSsw.','.....wSSsw..','.y..wSSsw...','.yy.SSsw....','..yySsw.....','...yyw......','..bbyy......','.bb..yy.....','bb..........'],
  hp:['............','..rrr..rrr..','.rppRrrRRRr.','rpwpRRRRRRRr','rppRRRRRRRRr','rRRRRRRRRRRr','.rRRRRRRRRr.','..rRRRRRRr..','...rRRRRr...','....rRRr....','.....rr.....','............'],
  blizzard:['..sSwwwwSs..','.s.....SwwS.','..SwwwSs..s.','.....sSwwS..','..sww....S..','...sSwwwS...','.......ss...','..i..sws....','.iwi..s.....','.iwwi.......','..iwi.......','...i........'],
  fort:['............','......www...','...wwwwwwww.','..wwwwwwwwwN','.NSSSsSSSSsN','.NSSSsSSSSsN','NssssssssssN','NSSsSSSSsSsN','NSSsSSSSsSsN','NssssssssssN','.NNNNNNNNNN.','............'],
  spd:['.......oooo.','......oYYyo.','.....oYYyo..','ww..oYYyo...','...oYYyooooo','.woYYYYYYyo.','..ooooYYyo..','ww...oYyo...','....oYyo....','...oYyo.....','..oyo.......','..oo........'],
  word:['.NNNNNNNNNN.','NSSSSNNSSSSN','NSSSNSSNSSSN','NSSSNSSNSSSN','NSSSNNNNSSSN','NSSSNSSNSSSN','NSwSNSSNSSSN','NSSSSSSSSSsN','.NNNNsSNNNN.','....NsN.....','....NN......','............'],
  gold:['....oooo....','..ooYYYYoo..','.oYYwwYYYYo.','.oYwyyyyYyo.','oYYwyooyyyyo','oYYyyooyyyyo','oYYyyooyyyyo','oYYyyooyyyyo','.oYyyyyyyyo.','.oyyyyyyyyo.','..ooyyyyoo..','....oooo....'],
  frost:['.....ii.....','..i.iwwi.i..','..ii.ww.ii..','...iiwwii...','.i..iwwi..i.','iwwwwwwwwwwi','iwwwwwwwwwwi','.i..iwwi..i.','...iiwwii...','..ii.ww.ii..','..i.iwwi.i..','.....ii.....'],
  cocoa:['...w..w.....','..w..w......','...w..w.....','............','.cwcwwcwc...','.rccccccrrr.','.rRRRRRRr.r.','.rRRwwRRr.r.','.rRRwwRRrrr.','.rRRRRRRr...','..rRRRRr....','...rrrr.....'],
  go:['............','............','.RRRRRRRR...','.RwwwwwwR...','.RRRRRRRR.o.','..o....o..o.','..o....o.oo.','oooooooooo..','oyyyyyyyo...','.ooooooo....','............','............'],
  home:['.....oo.....','....oRRo....','...oRRRRo...','..oRRRRRRo..','.oRRRRRRRRo.','oooooooooooo','.oYYYYYYYYo.','.oYwwYYooYo.','.oYwwYYooYo.','.oYYYYYooYo.','.oooooooooo.','............'],
  hand:['....oo.oo...','...oYyoYyo..','.o.oYyoYyoo.','oYooYyoYyoYo','oYyoYyoYyoYo','oYyooYyYyYyo','.oYyYYYYYYyo','.oYYYYYYYYyo','..oYYYYYYyo.','..oYYYYYYyo.','...oYYYYyo..','....ooooo...'],
  note:['....oooooooo','....oYYYYYYo','....oYYYYYYo','....oyooooyo','....oyo..oyo','....oyo..oyo','....oyo..oyo','.oooyyo.ooyo','oYYyyyooYyyo','oYyyyyooYyyo','.oyyyo.oyyo.','..ooo...oo..'],
  snowball:['............','...iiiiii...','..iwwwwwSi..','.iwwwwwwSSi.','.iwwwwwwSSi.','iwwwwwwwSSsi','iwwwwwwSSSsi','.iwwwwSSSsi.','.iSSSSSSssi.','..iSSSssSi..','...iiiiii...','............'],
  bell:['.....oo.....','....oYYo....','...oYwyyo...','..oYwyyyyo..','..oYwyyyyo..','..oYwyyyyo..','.oYYwyyyyyo.','.oYwyyyyyyo.','oYYYYyyyyyyo','oooooooooooo','....oyyo....','.....oo.....'],
  fish:['............','.....oooo...','o...oYYYYo..','oo.oYYYYYYo.','oyooYYYYwboo','oyyyyYYYwbYo','oyyyyyYYYYYo','oyooyyyyyyo.','oo.oyyyyyyo.','o...oyyyyo..','.....oooo...','............'],
  rope:['............','............','............','.....RR.....','oooooRRooooo','YbYYbRRYbYYb','bYYbYRRbYYbY','oooooRRooooo','.....RR.....','.....RR.....','.....rr.....','............'],
  disc:['..iiiii.....','.iwwwwwi....','iwwwwwwwi...','iwwwwwwwi...','iwwwwssss...','iwwwwsNNNNs.','iwwwsNNNNNNs','.iwwsNNNNNNs','..iisNNNNNNs','....sNNNNNNs','.....sNNNNs.','......ssss..'],
};
const ICON_C={N:'#1b2550',w:'#ffffff',S:'#d6ecff',s:'#86b4e6',y:'#ffb52e',Y:'#ffe27a',b:'#c0763a',o:'#8a4f12',r:'#8e1e3c',R:'#f0476a',p:'#ff9fb0',i:'#7fdcff',c:'#b9825a'};
function icon(name){
  const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=12;c.className='icon';c.setAttribute('aria-hidden','true');
  (ICONS[name]||ICONS.star).forEach((r,y)=>[...r].forEach((k,x)=>{if(k!=='.'){g.fillStyle=ICON_C[k];g.fillRect(x,y,1,1)}}));return c;
}
// an English word on an answer button. --n: how wide its longest part is, in letter heights, from the real width of each letter
// (m and w are wide), so the button's style can make it just small enough. An iPad from before 2022 does not know the units
// that style uses (cqw), so there the word is measured instead.
const LETTER_W={a:56,b:61,c:48,d:61,e:55,f:38,g:62,h:60,i:27,j:27,k:56,l:33,m:89,n:60,o:59,p:61,q:61,r:41,s:49,t:40,u:59,v:53,w:86,x:56,y:53,z:48},CQ=typeof CSS==='undefined'||CSS.supports('width','1cqw');
const textWide=x=>[...x].reduce((a,c)=>a+(LETTER_W[c]||(c===' '?27:c>'\u2fff'?100:72)),0)/100*1.02,wordWide=w=>Math.max(...w.split(/[ -]/).map(textWide));
const wordLabel=w=>{const l=document.createElement('span');l.className='lab word';l.textContent=w;l.style.setProperty('--n',wordWide(w).toFixed(2));if(w.length>9)l.className+=' long';
  if(!CQ||wordLabel.old)new ResizeObserver(()=>{l.style.fontSize='';const f=parseFloat(getComputedStyle(l).fontSize),z=l.clientWidth/(wordWide(w)*f);if(z<1)l.style.fontSize=f*z+'px'}).observe(l);
  return l};
// shrinks what is inside a box, a little at a time, until it fits
// splits a list into pages that fit its box, turned with ‹ 1 / 3 › in bar, so nothing ever scrolls. A heading never ends a page.
function pageFit(list,bar){
  let page=0,starts=[0],h=0;
  const b=(txt,d)=>{const x=document.createElement('button');x.type='button';x.className='plain';x.textContent=txt;x.onclick=()=>show(page+d);return x},prev=b('‹',-1),next=b('›',1),count=document.createElement('small');
  bar.classList.add('turn');bar.replaceChildren(prev,count,next);
  function show(p){const k=[...list.children];page=Math.max(0,Math.min(p,starts.length-1));const a=starts[page],z=page+1<starts.length?starts[page+1]:k.length;k.forEach((e,i)=>e.hidden=i<a||i>=z);count.textContent=(page+1)+' / '+starts.length;prev.disabled=page===0;next.disabled=page>=starts.length-1;bar.style.visibility=starts.length<2?'hidden':''}
  function split(first){
    const k=[...list.children];h=list.clientHeight;if(!h)return;if(first==null)first=starts[page]||0;k.forEach(e=>e.hidden=false);starts=[0];let top=k.length?k[0].offsetTop:0;
    for(let i=1;i<k.length;i++)if(k[i].offsetTop+k[i].offsetHeight-top>h){let j=i;while(j-1>starts[starts.length-1]&&k[j-1].matches('h2,.every'))j--;starts.push(j);top=k[j].offsetTop;i=j}
    let p=0;starts.forEach((s,i)=>{if(s<=first)p=i});show(p);
  }
  new ResizeObserver(()=>{if(list.clientHeight&&list.clientHeight!==h)split()}).observe(list);
  return{split:()=>split(0),again:()=>split()};
}
function fitBox(box,least=.55){const e=box.firstElementChild;if(!e||!box.clientHeight)return false;e.style.zoom='';for(let z=1;z>least&&(box.scrollHeight>box.clientHeight+1||box.scrollWidth>box.clientWidth+1);z-=.05)e.style.zoom=z.toFixed(2);return true}
// The screen works like a game's: everything is measured in one unit (rem) that grows and shrinks with the window, so it always fits.
// html.land: wider than tall, the side-by-side layout. --vh: the height really left, also with a phone's keyboard open.
// keys-up: a keyboard covers the lower part; nothing changes size for it. --lost: what it took, so the scenery behind stays put.
// --vt: how far an iPhone has pushed the page up to show the box being typed in; the page moves along, so it stays in view.
(()=>{
  const v=window.visualViewport,root=document.documentElement,full={},tall={};
  const set=()=>{
    if(v&&v.scale>1.02)return;const a=document.activeElement,typing=!!a&&a.tagName==='INPUT'&&!a.readOnly,w=innerWidth,h=Math.round(v?v.height:innerHeight);full[w]=Math.max(full[w]||0,h);
    const up=typing&&h<full[w]*.8;if(!up)tall[w]=[h,innerHeight];const[page,inner]=tall[w]||[full[w],innerHeight],land=w>page;
    const unit=land?Math.max(12.5,Math.min(w/56,page/33,24)):Math.max(12.5,Math.min(w/24.4,page/41.5,22)),put=(k,x)=>root.style.setProperty(k,x);
    root.style.fontSize=unit.toFixed(2)+'px';root.classList.toggle('land',land);root.classList.toggle('squat',land&&page/unit<32);root.classList.toggle('keys-up',up);for(const n of[260,440])root.classList.toggle('low'+n,up&&h<=n);
    put('--vh',h+'px');put('--page',page+'px');put('--lost',(up?Math.max(0,inner-innerHeight):0)+'px');
    scrollTo(0,0);put('--vt',up&&v?Math.max(0,Math.round(v.pageTop))+'px':'0px');
  };
  if(v){v.addEventListener('resize',set);v.addEventListener('scroll',set)}addEventListener('resize',set);document.addEventListener('focusin',set);document.addEventListener('focusout',()=>setTimeout(set,200));set();
})();
