'use strict';
// Small pixel icons for buttons, so they need fewer words. Each is 16 by 16 (a few small old ones 12 by 12), lit from the upper left.
const ICONS={
  raid:['oo............oo','oYo..........oYo','oYYo........oYYo','.oYYommmmmmoYYo.','..omRRRRRRRRmo..','..mRppRRRRRRRm..','.mRpRRRRRRRRRrm.','.mRkkRRRRRRkkRm.','.mRkYkRRRRkYkrm.','.mRkkYkRRkYkkrm.','.mRRRkkRRkkRRrm.','.mRRRRRRRRRRRrm.','.mRkwkkwwkkwkrm.','..mRkwkkkkwkrm..','...mRRRRRRrrm...','....mmmmmmmm....'],
  eye:['................','................','.....kkkkkk.....','...kkwwwwwwkk...','..kwwwuuuuwwwk..','.kwwwuBBBBuwwwk.','kwwwuBBkkBBuwwlk','kwwwuBkkkwBuwwlk','kwwwuBkkkkBuwwlk','kwwwuBBkkBBuwwlk','.kwwwuBBBBuwwlk.','..kwwwuuuuwllk..','...kkllllllkk...','.....kkkkkk.....','................','................'],
  scroll:['.oooooooooooooo.','oPPPPPPPPPPPPPeo','oeeeeeeeeeeeeeeo','.ooPPPPPPPPPeoo.','..oPPPGPtttPeo..','..oPGGPPPPPPeo..','..oPPPPPPPPPeo..','..oPPPGPtttPeo..','..oPGGPPPPPPeo..','..oPPPPPPPPPeo..','..oPRRPttttPeo..','..oPRRPPPPPPeo..','.ooPPPPPPPPPeoo.','oPPPPPPPPPPPPPeo','oeeeeeeeeeeeeeeo','.oooooooooooooo.'],
  trophy:['..oooooooooooo..','..oYwYYRRyyyqo..','.ooYwYRRRRyyqoo.','oYoYwYYRRyyyqoqo','oYoYwYYRRyyyqoqo','oYooYwYRRyyqooqo','.oYooYwYyyqooqo.','..ooooYyyqoooo..','......oYqo......','......oYqo......','.....ooYqoo.....','....okkkkkko....','....okuBBuko....','...okkkkkkkko...','...okuuBBuuko...','...oooooooooo...'],
  shirt:['....mm....mm....','..mmRpmmmmRRmm..','.mRRRppppRRRRrm.','mRRpRRRRRRRRRrrm','mRpRRRRRRRRRRRrm','mRpRRRRYYRRRRrrm','.mmRRRYYYYRRrmm.','..mpRRRYYRRRrm..','..mpRRYRRYRRrm..','..mpRRRRRRRRrm..','..mpRRRRRRRRrm..','..mpRRRRRRRRrm..','..mpRRRRRRRrrm..','..mRRRRRRRRrrm..','..mrrrrrrrrrrm..','...mmmmmmmmmm...'],
  bag:['.....oooooo.....','....oY....yo....','....oY....yo....','.mmmmmmmmmmmmmm.','mpRRRRRRRRRRRRrm','mpRRRRRRRRRRRRrm','mpRRRRYYYYRRRRrm','mpRRRYwYYyyRRRrm','mpRRRYYooyyRRRrm','mpRRRYYooyyRRRrm','mpRRRYYyyyqRRRrm','mpRRRRyyyqRRRRrm','mpRRRRRRRRRRRRrm','mRRRRRRRRRRRRrrm','mrrrrrrrrrrrrrrm','.mmmmmmmmmmmmmm.'],
  lock:['.....kkkkkk.....','....klllsssk....','...klskkkkssk...','...klk....ksk...','...klk....ksk...','...klk....ksk...','..oooooooooooo..','.oYYYYYYYYyyyqo.','.oYwYYYYYYyyyqo.','.oYwYYkkkkyyyqo.','.oYwYYkkkkyyyqo.','.oYYYYYkkyyyyqo.','.oYYYYYkkyyyyqo.','.oYYYYYYYYyyyqo.','.oqqqqqqqqqqqqo.','..oooooooooooo..'],
  crown:['................','.......oo.......','......oYyo......','.oo...oYyo...oo.','oYyo.oYYyyo.oYyo','.oYo.oYYyyo.oyo.','.oYYoYYYyyyoyyo.','.oYYYYYYyyyyyqo.','.oYwYYYYyyyyyqo.','.oYwYYYYyyyyyqo.','.oYwYRRYyiiyyqo.','.oYYYRrYyiuyyqo.','.oqqqqqqqqqqqqo.','.oYYYYYYyyyyyqo.','..oooooooooooo..','................'],
  play:['............','..oo........','..oYoo......','..oYwYoo....','..oYwwwYoo..','..oYwwwwwYo.','..oYwwwwyyo.','..oYwwwyoo..','..oYwyoo....','..oyoo......','..oo........','............'],
  star:['.......oo.......','......oYYo......','......oYYo......','.....oYwYyo.....','.....oYwYyo.....','ooooooYwYyoooooo','oYYwwwwYYYyyyyyo','.oYYwYYYYYyyyqo.','..oYYYYYYyyyqo..','...oYYYYYyyqo...','...oYYYYyyyqo...','..oYYYYyyyyyqo..','..oYYyooooyyqo..','.oYyyo....oyqqo.','.oyoo......ooqo.','.oo..........oo.'],
  sound:['................','.......ww.......','......www...w...','.....wwww....w..','....wwwww.w...w.','.wwwwwwww..w..w.','.wwwwwwww..w..ww','.wwwwwwww...w.ww','.wwwwwwww...w.ww','.wwwwwwww..w..ww','.wwwwwwww..w..w.','....wwwww.w...w.','.....wwww....w..','......www...w...','.......ww.......','................'],
  gear:['......kkkk......','..kk.kwwwwk.kk..','.kwwkkwwwwkkwwk.','.kwwwwwwwwwwwwk.','..kwwwwwwwwwwk..','.kkwwwkkkkwwwkk.','kwwwwk....kwwwwk','kwwwwk....kwwwwk','kwwwlk....kwwllk','kwwwlk....kwwllk','.kkwwwkkkkwwlkk.','..kwwwwwwwwllk..','.kwwwwwwwwwlllk.','.kwlkkwwllkkllk.','..kk.kwlllk.kk..','......kkkk......'],
  quiet:['............','.....ww.....','....www.....','...wwww.....','.wwwwwwR...R','.wwwwww.R.R.','.wwwwww..R..','.wwwwww.R.R.','...wwwwR...R','....www.....','.....ww.....','............'],
  clock:['.....oooooo.....','...ooYYYYyyoo...','..oYYwwwwwwyyo..','.oYwwwwuuwwwwyo.','.oYwwwwwwwwwwyo.','oYwwwwwRwwwwwwyo','oYwwwwwRwwwwwwyo','oYwuwwwRwwwwuwyo','oYwuwwwRRRRwuwyo','oYwwwwwwwwwwwwyo','oYwwwwwwwwwwwlyo','.oYwwwwwwwwwlyo.','.oYwwwwuuwwllyo.','..oyyllllllyqo..','...ooyyyyqqoo...','.....oooooo.....'],
  shield:['............','.iiiiiiiiii.','.iwwwwsssSi.','.iwSSSsssSi.','.iwSSSsssSi.','.iwSSSsssSi.','.iwSSSsssSi.','..iwSSssSi..','..iwSSssSi..','...iwSsSi...','....iwSi....','.....ii.....'],
  atk:['............kkkk','...........kwwlk','..........kwwlsk','.........kwwlsk.','........kwwlsk..','.......kwwlsk...','......kwwlsk....','.oo..kwwlsk.....','.oYokwwlsk......','..oYowlsk.......','..oYYosk........','...oYYok........','..otoyYoo.......','.otbo.oyYo......','ooto...ooo......','oYo.............'],
  hp:['................','..mmmm....mmmm..','.mppRRm..mRRRrm.','mpwwRRRmmRRRRRrm','mpwRRRRRRRRRRRrm','mpRRRRRRRRRRRRrm','mRRRRRRRRRRRRRrm','mRRRRRRRRRRRRRrm','.mRRRRRRRRRRRrm.','..mRRRRRRRRRrm..','...mRRRRRRRrm...','....mRRRRRrm....','.....mRRRrm.....','......mRrm......','.......mm.......','................'],
  blizzard:['..ssllwwwwllss..','.slwwwwwwwwwwls.','..ssllllllllss..','................','....sllwwwwwls..','...slwwwwwwls...','....sssllsss....','................','...slwwwwls.....','....sllwls......','.....ssss....i..','.i..........iwi.','iwi..slwwls..i..','.i...sllls......','......sss.......','.......s........'],
  fort:['................','.....wwwwww.....','...wwwwwwwwww...','..wwwllllllwww..','.kwlkssllsskllk.','.kllksssssskllk.','kkkkkkkkkkkkkkkk','kwwwwlkwwwwlkwlk','kwlllskwlllskwsk','kkkkkkkkkkkkkkkk','kwlkwwwwlkwwwwlk','kwskwlllskwlllsk','kkkkkkkkkkkkkkkk','kwwwwlkwwwwlkwlk','klllsskllllskssk','.kkkkkkkkkkkkkk.'],
  spd:['........ooooooo.','.......oYwYYyo..','......oYwYYyo...','.....oYwYYyo....','....oYwYYyo.....','...oYwYYyooooo..','..oYwYYYYYYyo...','..oooooYYYyo....','.....oYYYyo.....','....oYYYyo......','....oYYyo.......','...oYYyo........','...oYyo.........','..oYyo..........','..oyo...........','..oo............'],
  word:['.kkkkkkkkkkkkkk.','kwwwwwwwwwwwwwlk','kwwwwwwuuwwwwwlk','kwwwwwuuuuwwwwlk','kwwwwwuwwuwwwwlk','kwwwwuuwwuuwwwlk','kwwwwuuuuuuwwwlk','kwwwuuuuuuuuwwlk','kwwwuuwwwwuuwwlk','kwwwuuwwwwuuwwlk','kwwwwwwwwwwwwwlk','klllllllllllllsk','.kkkkwwlkkkkkkk.','....kwlk........','....klk.........','....kk..........'],
  gold:['.....oooooo.....','...ooYYYYYYoo...','..oYwwYYYYYyyo..','.oYwyyyyyyyyyqo.','.oYwyooooooyyqo.','oYYyyooqqqqyyyqo','oYYyyooyyyyyyyqo','oYYyyooooqyyyyqo','oYYyyooqqqyyyyqo','oYYyyooyyyyyyyqo','oYYyyooooooqyyqo','.oYyyqqqqqqqyqo.','.oYyyyyyyyyyyqo.','..oyyyyyyyyqqo..','...ooqqqqqqoo...','.....oooooo.....'],
  frost:['.......ii.......','.....i.ww.i.....','..i...iwwi...i..','..wi...ww...iw..','.iwwi..ww..iwwi.','...iwi.ww.iwi...','.i..iwwwwwwi..i.','iwwwwwwsswwwwwwi','iwwwwwwsswwwwwwi','.i..iwwwwwwi..i.','...iwi.ww.iwi...','.iwwi..ww..iwwi.','..wi...ww...iw..','..i...iwwi...i..','.....i.ww.i.....','.......ii.......'],
  cocoa:['....w...w.......','.....w...w......','....w...w.......','................','..kwwcwwwcwwk...','.mccwwccwwcccm..','.mRRRRRRRRRRRmm.','.mpRRRRRRRRRrmrm','.mpRRRwwRRRRrm.m','.mpRRwwwwRRRrm.m','.mpRRwwwwRRRrmrm','.mpRRRwwRRRRrmm.','.mpRRRRRRRRRrm..','..mRRRRRRRRrm...','...mrrrrrrrm....','....mmmmmmm.....'],
  go:['............','............','.RRRRRRRR...','.RwwwwwwR...','.RRRRRRRR.o.','..o....o..o.','..o....o.oo.','oooooooooo..','oyyyyyyyo...','.ooooooo....','............','............'],
  home:['.......ww.......','......wwww..mm..','.....wwRRww.mm..','....wwRRRRwwmm..','...wwRRRRRRwwm..','..wwRRRRRRRRww..','.wwRRRRRRRRRRww.','wwrrrrrrrrrrrrww','.oPPPPPPPPPPPeo.','.oPuuuPPPtttPeo.','.oPuiuPPPtbtPeo.','.oPuuuPPPtbtPeo.','.oPPPPPPPtYtPeo.','.oPPPPPPPtbtPeo.','.oeeeeeeetbteeo.','.oooooooooooooo.'],
  hand:['....oo.oo...','...oYyoYyo..','.o.oYyoYyoo.','oYooYyoYyoYo','oYyoYyoYyoYo','oYyooYyYyYyo','.oYyYYYYYYyo','.oYYYYYYYYyo','..oYYYYYYyo.','..oYYYYYYyo.','...oYYYYyo..','....ooooo...'],
  note:['....oooooooo','....oYYYYYYo','....oYYYYYYo','....oyooooyo','....oyo..oyo','....oyo..oyo','....oyo..oyo','.oooyyo.ooyo','oYYyyyooYyyo','oYyyyyooYyyo','.oyyyo.oyyo.','..ooo...oo..'],
  snowball:['............','...iiiiii...','..iwwwwwSi..','.iwwwwwwSSi.','.iwwwwwwSSi.','iwwwwwwwSSsi','iwwwwwwSSSsi','.iwwwwSSSsi.','.iSSSSSSssi.','..iSSSssSi..','...iiiiii...','............'],
  bell:['.......oo.......','......oYyo......','....ooYYyyoo....','...oYwYYYyyyo...','...oYwYYYyyqo...','..oYwYYYYyyyqo..','..oYwYYYYyyyqo..','..oYwYYYYyyyqo..','..oYwYYYYyyyqo..','..oYwYYYYyyyqo..','.oYYwYYYYyyyyqo.','oYYYYYYYYyyyyyqo','oqqqqqqqqqqqqqqo','.oooooooooooooo.','......oYqo......','.......oo.......'],
  fish:['............','.....oooo...','o...oYYYYo..','oo.oYYYYYYo.','oyooYYYYwboo','oyyyyYYYwbYo','oyyyyyYYYYYo','oyooyyyyyyo.','oo.oyyyyyyo.','o...oyyyyo..','.....oooo...','............'],
  rope:['............','............','............','.....RR.....','oooooRRooooo','YbYYbRRYbYYb','bYYbYRRbYYbY','oooooRRooooo','.....RR.....','.....RR.....','.....rr.....','............'],
  disc:['..iiiii.....','.iwwwwwi....','iwwwwwwwi...','iwwwwwwwi...','iwwwwssss...','iwwwwsNNNNs.','iwwwsNNNNNNs','.iwwsNNNNNNs','..iisNNNNNNs','....sNNNNNNs','.....sNNNNs.','......ssss..'],
  answers:['.kkkkkkkkkkkk...','kwwwwwwwwwwwlk..','kwwRRwwwwwwwlk..','kwRwwRwuuuuwlk..','kwRwwRwwwwwwlk..','kwwRRwwuuuwwlk..','kwwwwwwwwwwwlk..','kwwRRwwwwwwwlk..','kwRwwRwuuuwwlkk.','kwRwwRwwwwwkkYyk','kwwRRwwuuwkYyYqk','kwwwwwwwwkYyYqk.','kwwRRwwwkYyYqk..','kwRwwRwkeYyqk...','kwwRRwwkkeqkk...','.kkkkkkkkkkk....'],
  book:['................','..kkkkk..kkkkk..','.kwwwwwkkwwwwwk.','kBwwwwwlkwwwwwBk','kBwuuuwlkwuuuwBk','kBwwwwwlkwwwwwBk','kBwuuuwlkwuuwwBk','kBwwwwwlkwwwwwBk','kBwuuwwlkwuuuwBk','kBwwwwwlkwwRRwBk','kBwwwwwlkwwRRwBk','kBllllwlkwlRRlBk','kBBBBBllklBRRBBk','kuuuuuukkuuRRuuk','.kkkkkk..kkRrkk.','...........kk...'],
  evolve:['.......kk.......','......kwlk...Y..','..Y...kwlk..YwY.','.YwY..kwlk...Y..','..Y...kwlk......','......kwlk..i...','..i...kwlk.iwi..','.iwi..kwlk..i...','..i...kwlk......','......kwlk...Y..','..oooookkooooo..','..oYYYYYYyyyqo..','..oooootboooooo.','......otbo......','......otbo......','......oYqo......'],
  castle:['.......kRR......','.......kRRR.....','......kBuk......','.kRR.kBBuuk.kRR.','.k..kBBBuuuk.k..','kBuk.kwwllk.kBuk','BBuukkwYYlkkBBuu','kwlk.kwYYlk.kwlk','kwlkwkwwllkwkwlk','kYlkwwwwllllkYlk','kwlkwwwwllllkwlk','kwlkwwwttlllkwlk','kwlkwwttttllkwlk','kwlkwwttttllkwlk','kwlkwwttttllkwlk','kkkkkkkkkkkkkkkk'],
  calendar:['...kk......kk...','.kkwwkkkkkkwwkk.','kRRwwRRRRRRwwRRk','kRRkkRRRRRRkkRrk','krrrrrrrrrrrrrrk','kwwwwwwwwwwwwwlk','kwllwllwllwllwlk','kwllwllwllwllwlk','kwwwwwwwwwwwwwlk','kwllwRRwllwllwlk','kwllwRRwllwllwlk','kwwwwwwwwwwwwwlk','kwllwllwllwwwwlk','kwllwllwllwwwwlk','kllllllllllllllk','.kkkkkkkkkkkkkk.'],
};
const ICON_C={k:'#141a45',m:'#66123a',q:'#e0861a',l:'#bcd2f2',B:'#5b8cf5',u:'#2f4fb5',P:'#fff0c8',e:'#e6bd7c',t:'#7a4a2c',G:'#2f9e5c',N:'#1b2550',w:'#ffffff',S:'#d6ecff',s:'#86b4e6',y:'#ffb52e',Y:'#ffe27a',b:'#c0763a',o:'#8a4f12',r:'#8e1e3c',R:'#f0476a',p:'#ff9fb0',i:'#7fdcff',c:'#b9825a'};
function icon(name){
  const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=(ICONS[name]||ICONS.star).length;c.className='icon';c.setAttribute('aria-hidden','true');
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
