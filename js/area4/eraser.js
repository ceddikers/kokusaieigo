'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Stubby eraser: the last eraser in the pencil case, in a paper sleeve it wears like a winter coat. Every fight makes it
// shorter and it knows it, so it hides in its collar. What it rubs out really goes: the night comes off, and there is
// notebook paper underneath.
{
  const C={rub:['#8b8fb2','#c6cde2','#eef1f9','#ffffff'],grub:['#565b78','#7d829f','#a5aac2','#c6cbdc'],coat:['#0f4a3c','#1c8a58','#3fc276','#a9f2ae'],
    cream:['#a8977f','#e2d6ba','#fbf4de','#ffffff'],ink:'#1f2a4a',in:['#131a30','#2a3352'],blush:'#ff9fb0'};
  const EYES={open:['.kkk...kkk.','kwwkk.kwwkk','kwkkk.kwkkk','kkkkk.kkkkk','.kkk...kkk.'],down:['...........','kkkkk.kkkkk','kwkkk.kwkkk','kkkkk.kkkkk','.kkk...kkk.'],shut:['...........','...........','k...k.k...k','.kkk...kkk.'],
    wide:['.kkk...kkk.','kwwwk.kwwwk','kwkwk.kwkwk','kwwwk.kwwwk','.kkk...kkk.'],hurt:['kk..k.k..kk','..kk...kk..','..kk...kk..','kk..k.k..kk'],
    angry:['kk.......kk','kkkk...kkkk','kwkkk.kkkwk','kkkkk.kkkkk','.kkk...kkk.'],up:['.kkk...kkk.','wwkkk.wwkkk','wkkkk.wkkkk','kkkkk.kkkkk','.kkk...kkk.'],worry:['..kk...kk..','kk.......kk','.kkk...kkk.','kwwkk.kkwwk','kwkkk.kkkwk','.kkk...kkk.']};
  const FONT={E:['###','#..','##.','#..','###'],R:['##.','#.#','##.','#.#','#.#'],A:['.#.','#.#','###','#.#','#.#'],S:['.##','#..','.#.','..#','##.']};
  // a box seen a little from above and from its left: front, right side, top. Colours come from (across 0..1, x, y)
  const box=(T,x0,x1,y0,y1,dx,dy,front,side,top,sep,worn=0)=>{const o=[];
    for(let e=0;e<=dy;e++)for(let x=x0+(worn?Math.max(0,worn*.7-e*1.5):0);x<=x1;x++)o.push([x+e*dx/dy,y0-e,top]);
    for(let d=1;d<=dx;d++)for(let y=y0;y<=y1;y++)o.push([x1+d,y-Math.round(d*dy/dx),side(d/dx,y)]);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(worn&&x-x0<worn&&y-y0<worn&&Math.hypot(x-x0-worn,y-y0-worn)>worn+.3)continue;o.push([x,y,front((x-x0)/(x1-x0),x,y)])}
    return T.part(o,sep)};
  // len = how much of it shows above the collar, up = how far the coat is pulled up, nub = worn right down
  function draw(p){
    const{len=17,up=0,eyes='open',mouth=0,hands='hold',tilt=0,bend=0,sq=0,rot=null,size=1,sketch=0,hide=0,nub=0,shy=0,foot=3}=p;
    let T=pxSheet();const X=MON_X-3,base=MON_G-1,H=24,sb=base-foot-up,col=sb-H,top=col-len+up,k={k:C.ink,w:'#ffffff',m:'#8a2a44',t:'#ff8fa4',b:C.blush};
    if(hide)return T.g;
    // bend it like rubber and squash it: the parts are bent one by one, so the face stays whole
    const by=v=>bend*(v/40)**2,warp=T=>{if(!bend&&!sq)return T;const B=pxSheet(),sy=1-sq/40,sx=1+sq/50;for(let y=0;y<MON_H;y++)for(let x=0;x<MON_W;x++){const v=(base-y)/sy,c=T.g[Math.round(base-v)],q=c&&c[Math.round(X+(x-X-by(v))/sx)];if(q)B.g[y][x]=q}return B};
    // the inside of the collar, seen when the rubber is low
    box(T,X-13,X+12,col,col+6,8,4,()=>C.in[0],()=>C.in[0],C.in[1],0);
    // the rubber: a block with one corner worn round and grey
    if(len>-9){const hw=nub?7:11,W=7.5;
      if(nub)T.blob([[X,top+7,8.6,7,C.rub],[X+3,top+9,7,7,C.rub]],1,(x,y,t)=>x<X-2&&y<top+5&&(x*7+y*13)%5?C.grub[t]:null);else box(T,X-hw,X+hw-1,top,base,6,3,(u,x,y)=>{const d=Math.hypot(x-X+hw,y-top),n=(x*7+y*13)%11;
          if(d<W+(n%4)*.5)return C.grub[n===3?0:d<W*.45?1:n<5?2:3];if(y>base-3&&n<5)return C.grub[2];
          return C.rub[y<top+2?3:u<.12?3:u<.8?2:1]},(u,y)=>C.rub[(y*3+Math.round(u*5))%13===0?1:u<.5?1:0],C.rub[3],0,W);
      if(!nub)T.part([[X-13,top+3,C.grub[1]],[X-13,top+2,C.grub[2]],[X-9,top-1,C.grub[1]],[X-8,top-2,C.grub[2]]]); // crumbs that have not dropped yet
      T=warp(T);const low=nub?2:Math.max(1,Math.min(7,len-up-7)),vy=(base-top-low)*(1-sq/40),ex=Math.round(X-hw+(nub?1:4)+by(base-top-low-2)),ey=Math.round(base-vy);T.map(EYES[eyes],k,ex,ey-(eyes==='wide'||eyes==='worry'?1:0));
      if(!nub)T.part([[ex-1,ey+5,k.b],[ex,ey+5,k.b],[ex+11,ey+5,k.b],[ex+12,ey+5,k.b]]);
      if(mouth)T.map(mouth>1?['.kkkk.','kmmmmk','kmttmk','.kkkk.']:['kkkk','kmmk','.kk.'],k,ex+3-(mouth>1?1:0),ey+6)}
    else T=warp(T);
    const R=T;T=pxSheet();
    // the paper coat: two green bands, a cream label, a printed word, the collar turned out a little
    box(T,X-13,X+12,col,sb,8,4,(u,x,y)=>{const j=y-col,t=u<.1?3:u<.72?2:1;
        if(j===8||j===17)return C.ink;if(j>8&&j<17)return C.cream[t];
        if(j>17&&(x+j+60)%6<2)return C.cream[t];return C.coat[j===0?3:t]},
      (u,y)=>{const j=y-col,q=(j+Math.round(u*4))%1;if(j===8||j===17)return'#141c36';return j>8&&j<17?C.cream[1]:C.coat[u<.4?1:0]},null,1);
    [...'ERASE'].forEach((c,i)=>T.map(FONT[c],{'#':C.ink},X-10+i*4,col+10));
    if(!shy)pxPoly(T,[[X-14,col-2],[X-4,col+1],[X-9,col+8]],(a,b)=>C.coat[b<col?3:2],1),pxPoly(T,[[X+13,col-2],[X+1,col+1],[X+7,col+8]],(a,b)=>C.coat[b<col?3:1],1);
    // mittens: holding the collar shut, or thrown out
    const mitt=(x,y)=>T.blob([[x,y,3.6,3.1,C.rub]],1);
    if(hands==='hold'){mitt(X-6,col+2);mitt(X+3,col+2)}
    else if(hands==='out'){T.limb([X-11,col+6],[X-19,col-1],6,5,C.coat,1);mitt(X-20,col-3);T.limb([X+13,col+6],[X+21,col-2],6,5,C.coat,1);mitt(X+22,col-4)}
    else if(hands==='down'){mitt(X-14,col+13);mitt(X+14,col+12)}
    const B=R;B.part(warp(T).g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[])),1);
    // then tip it over a bottom corner, or turn it right round
    let S=pxSheet();if(rot!==null){const cy=(top+base)/2;S.lay(B,rot,X,cy);let low=0;for(let y=MON_H-1;y>0;y--)if(S.g[y].some(c=>c)){low=y;break}
        const D=pxSheet(),d=base-low;for(let y=1;y<MON_H-1;y++){const r=S.g[y-d];if(r)D.g[y]=r.slice()}S=D}
    else S.lay(B,tilt,tilt<0?X-13:X+13,base);
    if(size!==1)S=pxSheet().lay(S,0,X,base,0,size);
    const o=S.done();
    // still a drawing in the notebook: only pencil lines
    if(sketch)for(const r of o)for(let x=0;x<MON_W;x++)if(r[x]){const c=parseInt(r[x].slice(1),16),l=(c>>16)*.3+(c>>8&255)*.6+(c&255)*.1;r[x]=l<70?'#4a5f96':l<150?'#c9d6ee':'#fbfdff'}
    return o;
  }

  // ---- the paper under the world. (X,Y) is inside when f says so; blue rules, a red margin
  const paper=(x,y)=>(y+200)%7===0?'#a9cdea':((x+400)%53)===0?'#f0a0ae':'#fbfcff';
  // a hole rubbed in the night: zigzag strokes, u of the way through; back = 0..1 as the night is coloured in again, stroke by stroke
  const HOLE=[[-22,-40],[14,-47],[-26,-31],[24,-39],[-28,-22],[27,-29],[-27,-13],[26,-19],[-22,-5],[22,-9],[-12,2],[14,0]];
  const hole=(p,x,G,u,back)=>{const n=(HOLE.length-1)*u,m=(HOLE.length-1)*back;for(let i=Math.floor(m);i<n;i++){const a=HOLE[i],b=HOLE[i+1],f=Math.min(1,n-i),l=Math.hypot(b[0]-a[0],b[1]-a[1]);
      for(let d=i<m?(m-i)*l:0;d<=l*f;d+=1.5){const cx=x+a[0]+(b[0]-a[0])*d/l,cy=G+a[1]+(b[1]-a[1])*d/l,r=5.6+fxRand(Math.floor(d/3)+i*20,4)*1.6;
        for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++){if(q*q+j*j>r*r)continue;const X=Math.round(cx+q),Y=Math.round(cy+j);if(Y>G+3)continue;p(X,Y,paper(X-x,Y-G))}}
      if(f<1){const cx=x+a[0]+(b[0]-a[0])*f,cy=G+a[1]+(b[1]-a[1])*f;return[cx,cy]}}return null};
  // the rubbed streak along the ground, from x0 to x1
  const streak=(p,x0,x1,G,back,up=11)=>{const end=x1+8-(x1-x0+16)*back;for(let x=Math.round(x0);x<=x1;x++){const e=Math.sin(x*.9)*1.1+Math.sin(x*.37)*1.3,a=Math.min(1,(x-x0+2)/7,(x1-x+2)/7);
    for(let y=Math.round(G-up*a+e);y<=G+3+3*a+e*.6;y++)if(x<=end+fxRand(Math.floor(y/2),9)*9-4)p(x,y,paper(x,y-G+3))}};
  // rubber crumbs: little grey curls that fall and stay
  const CURL=[[[0,0],[1,0],[2,1]],[[0,1],[1,0],[2,0]],[[0,0],[0,1],[1,2]],[[0,0],[1,1],[1,2]]];
  const crumbs=(p,k,x,y,n,seed,G,o={})=>{const{sp=1.8,up=2.6,life=24,wide=0}=o;if(k<0||k>life)return;for(let i=0;i<n;i++){const s=fxRand(i,seed+3)*5;if(k<s)continue;const q=k-s,a=(fxRand(i,seed)-.5)*2,X=x+(fxRand(i,seed+1)-.5)*wide+a*sp*Math.min(q,9),Y=Math.min(G+1+i%4,y-up*(.4+fxRand(i,seed+2)*.8)*q+.24*q*q);
      if(k>life-6&&(i+k)%2)continue;CURL[(i+(Y<G?k>>1:0))%4].forEach(([b,c],j)=>p(X+b,Y+c,j?'#8b8fb2':'#e8ebf6'))}};

  const hop=(from,to,n,h,o={})=>Array.from({length:n},(_,i)=>{const u=(i+1)/n;return[{dx:Math.round(from+(to-from)*u),rise:Math.round(Math.sin(u*Math.PI)*h),...o},1]});
  const RUB=[[6,14,17],[-10,-12,16],[-2,12,15],[-26,-14,14],[-17,12,12],[-44,-14,11],[-35,12,9],[-64,-14,8],[-56,12,7],[-86,-14,5]]; // dx, lean, what is left of it
  const M=MONSTERS.eraser={draw,land:23,gone:58,moves:{
    // rubs a hole in the night from behind, is still a pencil drawing on the page, then hops out in colour
    arrive:[...Array.from({length:14},(_,i)=>[{hide:1,hu:(i+1)/14},1]),[{sketch:1,size:.62,eyes:'shut',hands:'down',rise:13,hu:1},3],[{sketch:1,size:.62,eyes:'open',hands:'down',rise:13,hu:1},4],[{sketch:1,size:.62,sq:7,eyes:'shut',hands:'down',rise:13,hu:1},2],
      [{size:.8,sq:-5,eyes:'wide',hands:'out',mouth:1,rise:30,hu:1},2],[{size:1,sq:-4,eyes:'wide',hands:'out',mouth:1,rise:20,hu:1},1],[{sq:10,eyes:'shut',hands:'down',len:15,hu:1,hb:.15},2],[{sq:-3,eyes:'shut',hands:'down',len:18,hu:1,hb:.3},2],[{eyes:'open',hands:'down',hu:1,hb:.5},2],[{eyes:'open',hands:'down',hu:1,hb:.65},2],[{up:7,eyes:'down',hu:1,hb:.8,sq:-1},3],[{up:4,eyes:'open',hu:1,hb:.92},3],[{},3]],
    // looks at its worn corner, sees another crumb go, and pulls the coat up to hide how short it is
    idle:[[{},8],[{sq:1},6],[{sq:1,eyes:'shut'},2],[{},5],[{eyes:'up',sq:-1},9],[{eyes:'up',sq:-1},4],[{eyes:'worry'},7],[{eyes:'worry',up:5,sq:-1,shy:1},2],[{eyes:'down',up:7,shy:1},2],...[0,1,2,3,4,5,6,7].map(i=>[{eyes:'down',up:7,shy:1,bend:i%2?1:-1},1]),[{eyes:'shut',up:6,shy:1},3],[{eyes:'open',up:3},4],[{up:1},3]],
    // flips onto its worn corner and scrubs all the way across, wearing itself down; back home it has to push itself out again
    attack:[[{sq:9,eyes:'angry',hands:'down'},3],[{rot:-70,eyes:'angry',hands:'down',rise:16,dx:6},1],[{rot:-140,eyes:'angry',hands:'down',rise:15,dx:9},1],[{rot:-196,eyes:'angry',hands:'down',dx:10},4],...[0,1,2,3].map(i=>[{rot:-180+(i%2?12:-12),dx:i%2?13:7,eyes:'shut',hands:'down'},1]),
      ...RUB.map(([dx,a,len],i)=>[{rot:180-a,dx,len,eyes:'shut',hands:'down',st:Math.min(...RUB.slice(0,i+1).map(r=>r[0]))},1]),[{rot:172,dx:-86,len:5,eyes:'shut',hands:'down',st:-90},3],
      ...[0,1,2,3,4,5].map(i=>[{rot:172+(i+1)*31,dx:Math.round(-86+(i+1)*14),rise:Math.round(Math.sin((i+1)/7*Math.PI)*26),len:5,hands:'down',eyes:'wide',st:-90,sb:i*.08},1]),[{sq:8,len:4,eyes:'wide',hands:'down',st:-90,sb:.55},2],[{len:5,eyes:'wide',hands:'down',st:-90,sb:.75},3],[{len:4,sq:6,eyes:'shut',hands:'down',st:-90,sb:.92},3],[{len:20,sq:-3,eyes:'shut',mouth:1,hands:'out',pop:1},2],[{len:17,sq:1},3]],
    // it bends right over like rubber, and twangs back
    hurt:[[{dx:5,bend:19,sq:3,eyes:'hurt',mouth:2,hands:'out'},2],[{dx:8,bend:14,eyes:'hurt',mouth:2,hands:'out'},4],[{dx:4,bend:-9,eyes:'wide',hands:'out'},2],[{dx:2,bend:5,eyes:'wide'},2],[{dx:1,bend:-2},1]],
    // in a temper it rubs itself out on the spot. The empty coat stands there. Then two eyes, and the coat hops off
    escape:[[{dx:5,bend:19,sq:3,eyes:'hurt',mouth:2,hands:'out'},3],[{dx:8,bend:-10,eyes:'hurt',hands:'out'},2],[{dx:8,eyes:'angry',hands:'down',mouth:1,sq:-2},5],
      ...Array.from({length:16},(_,i)=>[{dx:8+(i%2?4:-4),tilt:i%2?9:-9,len:17-Math.max(0,i-1)*1.8,foot:Math.max(0,3-i),eyes:'angry',hands:'down',mouth:i<9?1:0,rage:i+1},1]),
      [{dx:8,len:-10,foot:0,hands:'none',shy:1,rage:19},6],[{dx:8,len:3,foot:0,nub:1,hands:'none',shy:1,eyes:'wide',rage:19},2],[{dx:8,len:8,foot:0,nub:1,hands:'none',shy:1,eyes:'down',rage:19},5],[{dx:8,len:10,foot:0,nub:1,hands:'none',shy:1,eyes:'wide',rage:19},4],[{dx:8,len:5,foot:0,nub:1,hands:'none',shy:1,eyes:'shut',sq:6,rage:19},2],
      ...[0,1,2,3,4].flatMap(h=>[0,1,2,3,4].map(i=>[{dx:8+h*26+[4,11,17,22,26][i],rise:[7,11,9,4,0][i],len:[5,7,11,13,5][i],foot:0,nub:1,hands:'none',shy:1,eyes:i<4?'wide':'shut',sq:[-3,-1,0,-1,7][i],tilt:[7,4,0,-4,0][i]},1])),[{dx:150},4]],
  },
  // the paper goes under its feet: the hole it comes out of, the streak it leaves, the patch it stands on in a temper
  under(p,q,mx,G){const x=146;if(q.hu){const e=hole(p,x,G,q.hu,q.hb||0);if(e)for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=Math.hypot(i,j);if(d<=4.3)p(e[0]+i,e[1]+j,d>3.4?'#565b78':i+j<-1?'#ffffff':i+j<3?'#c6cde2':'#7d829f')}} // the corner that does the rubbing
    if(q.st!==undefined)streak(p,x+q.st-11,x+16,G,q.sb||0);
    if(q.rage)streak(p,x+8-Math.min(24,8+q.rage),x+8+Math.min(24,8+q.rage),G,0,5)},
  fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C}=T,RC=['#8b8fb2','#c6cde2','#eef1f9','#ffffff'];
    if(mv==='idle'){const s=k-28;if(s>=0&&s<30){const Y=Math.min(G+2,G-44+s*s*.32);CURL[s>16?0:s%4].forEach(([a,b],j)=>p(x-19+a,Y+b,j?'#8b8fb2':'#ffffff'))}}
    if(mv==='arrive'){for(let i=0;i<7;i++){const a=HOLE[Math.min(11,i*2)];crumbs(p,k-1-i*2,x+a[0],G+a[1],4,i*5,G,{life:20})}puff(p,k-26,x-12,G,7);puff(p,k-26,x+14,G,7,FX_C.snow,5)}
    if(mv==='attack'){crumbs(p,k-7,x+8,G-3,8,3,G,{sp:2,up:2});RUB.forEach(([dx],i)=>{if(i%2===0||i>6){crumbs(p,k-13-i,x+dx,G-4,6,20+i,G,{sp:2.6,up:2.4,wide:12,life:22});puff(p,k-13-i,x+dx+12,G,3.5,FX_C.snow,i)}});
      star(p,k-23,H+48,G-12,12,RC);bits(p,k-23,H+46,G-12,14,RC,{sp:3.2,seed:5});puff(p,k-32,x,G,8);glint(p,k-41,x-8,G-50,3,FX_C.ice)}
    if(mv==='hurt'||mv==='stun')crumbs(p,k,x-14,G-36,9,2,G,{sp:2.2,life:16});
    if(mv==='escape'){crumbs(p,k,x-14,G-36,9,2,G,{sp:2.2,life:16});const X=x+8,n=Math.max(0,Math.min(17,k-11));
      for(let i=0;i<17;i++)crumbs(p,k-11-i,X+(i%2?16:-16),G-3,3,40+i*3,G,{sp:1.6,up:2,life:15});
      if(n&&k<74)for(let a=-23;a<=23;a++){const h=(1-(a/23.5)**2)*n*.5+fxRand(a+40,31)*2-1.4;for(let j=0;j<h;j++){if(k>58&&fxRand(a+40+j*50,35)<(k-58)/16)continue;const q=(a*5+j*3+400)%7;p(X+a,G+2-j,j>h-1.6?'#ffffff':q===0?'#a5aac2':q===3&&j%2?'#8b8fb2':a<6?'#eef1f9':'#c6cde2')}} // the heap it leaves
      for(let i=0;i<5;i++)puff(p,k-50-i*5,X+4+i*26,G,5,FX_C.snow,i)}
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
  if(typeof module!=='undefined')module.exports={};
}
