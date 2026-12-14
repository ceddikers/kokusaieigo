'use strict';
// Small pixel icons for buttons, so they need fewer words. Each is 12 by 12.
const ICONS={
  crown:['............','............','.o...oo...o.','oYo.oYYo.oyo','oYyooYyooyyo','oYyyYyyyyyyo','oYyyyyyyyyyo','oYyRyyiyyRyo','oYyyyyyyyyyo','.oooooooooo.','.oYyyyyyyyo.','.oooooooooo.'],
  star:['.....oo.....','....oYYo....','....oYyo....','oooooYyooooo','oYYYYwyyyyyo','.oYwwyyyyyo.','..oYyyyyyo..','..oYyyyyyo..','.oYyyooyyyo.','.oyyo..oyyo.','.ooo....ooo.','............'],
  sound:['............','.....ww.....','....www..w..','...wwww...w.','.wwwwww.w..w','.wwwwww..w.w','.wwwwww..w.w','.wwwwww.w..w','...wwww...w.','....www..w..','.....ww.....','............'],
  quiet:['............','.....ww.....','....www.....','...wwww.....','.wwwwwwR...R','.wwwwww.R.R.','.wwwwww..R..','.wwwwww.R.R.','...wwwwR...R','....www.....','.....ww.....','............'],
  clock:['...oooooo...','..oYYYYYYo..','.oYwwwwwwYo.','oYwwwbwwwwYo','oYwwwbwwwwYo','oYwwwbwwwwYo','oYwwwbbbwwYo','oYwwwwwwwwYo','oYwwwwwwwwYo','.oYwwwwwwYo.','..oYYYYYYo..','...oooooo...'],
  shield:['............','.iiiiiiiiii.','.iwwwwsssSi.','.iwSSSsssSi.','.iwSSSsssSi.','.iwSSSsssSi.','.iwSSSsssSi.','..iwSSssSi..','..iwSSssSi..','...iwSsSi...','....iwSi....','.....ii.....'],
  atk:['.........www','........wSSw','.......wSSsw','......wSSsw.','.....wSSsw..','.y..wSSsw...','.yy.SSsw....','..yySsw.....','...yyw......','..bbyy......','.bb..yy.....','bb..........'],
  hp:['............','..rrr..rrr..','.rppRrrRRRr.','rpwpRRRRRRRr','rppRRRRRRRRr','rRRRRRRRRRRr','.rRRRRRRRRr.','..rRRRRRRr..','...rRRRRr...','....rRRr....','.....rr.....','............'],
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
  ICONS[name].forEach((r,y)=>[...r].forEach((k,x)=>{if(k!=='.'){g.fillStyle=ICON_C[k];g.fillRect(x,y,1,1)}}));return c;
}
// shrinks what is inside a box, a little at a time, until it fits
function fitBox(box,least=.55){const e=box.firstElementChild;if(!e||!box.clientHeight)return false;e.style.zoom='';for(let z=1;z>least&&(box.scrollHeight>box.clientHeight+1||box.scrollWidth>box.clientWidth+1);z-=.05)e.style.zoom=z.toFixed(2);return true}
// The height really left on the screen, also with a phone's keyboard open. keys-up: a keyboard is covering the lower part.
// --vt: how far an iPhone has pushed the page up to show the box being typed in; the page moves along, so it stays in view.
(()=>{
  const v=window.visualViewport;if(!v)return;const root=document.documentElement,full={},tall={}; // the tallest the window has been, for each width
  const set=()=>{
    if(v.scale>1.02)return;const a=document.activeElement,typing=!!a&&a.tagName==='INPUT',w=innerWidth,h=Math.round(v.height);full[w]=Math.max(full[w]||0,h);
    const up=typing&&(h<full[w]*.8||h<w*1.45&&h<520);root.style.setProperty('--vh',h+'px');root.classList.toggle('keys-up',up);
    // --page and --lost: the screen's height without the keyboard, and what it took, so the scenery behind stays where it was
    if(!up)tall[w]=[h,innerHeight];const[p,i]=tall[w]||[full[w],innerHeight];root.style.setProperty('--page',(up?p:h)+'px');root.style.setProperty('--lost',(up?Math.max(0,i-innerHeight):0)+'px');
    for(const n of[260,440])root.classList.toggle('low'+n,up&&h<=n);
    if(up||document.querySelector('.practice'))scrollTo(0,0);root.style.setProperty('--vt',up?Math.max(0,Math.round(v.pageTop))+'px':'0px');
  };
  v.addEventListener('resize',set);v.addEventListener('scroll',set);document.addEventListener('focusin',set);document.addEventListener('focusout',()=>setTimeout(set,200));set();
})();
