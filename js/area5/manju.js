'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Steamed bun: a very fat bun who lives in the top one of three bamboo steamers and wears the lid as a hat. It loves the heat, always
// stays in a little too long, goes red, and has to let the steam out. The baskets do the walking.
{
  const W0=124,H0=118,X0=62,G0=109,sheet=()=>pxSheet(W0,H0),R=Math.round,PI=Math.PI,TH=10,HW=23;
  const C={
    bam:['#7c4c26','#bd8440','#e6bd74','#fbe6b2'],lid:['#6e4322','#a8713a','#d9a75f','#f3d598'],bean:['#4a1030','#7c1f48','#a83a62','#e08aa4'],snow:['#8f9fcf','#c6d3f0','#eef4ff','#ffffff'],
    cool:['#a68fb4','#e2d2de','#fbf3ec','#ffffff'],hot:['#a83a52','#ec7f80','#ffb3a2','#ffe2cc'],ink:'#3a1626',
  };
  const mixC=(a,b,u)=>'#'+[1,3,5].map(i=>R(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u).toString(16).padStart(2,'0')).join(''),HEAT=[0,.25,.5,.75,1].map(u=>C.cool.map((c,i)=>mixC(c,C.hot[i],u)));
  const EYES={
    calm:['oooo.....oooo','.kk.......kk.'],open:['.kk.......kk.','kwkk.....kwkk','kkkk.....kkkk','kkkk.....kkkk','.kk.......kk.'],look:['.kk.......kk.','kkkk.....kkkk','wkkk.....wkkk','kkkk.....kkkk','.kk.......kk.'],
    bliss:['.............','.kk.......kk.','k..k.....k..k'],strain:['kk.........kk','..kk.....kk..','....k...k....','..kk.....kk..','kk.........kk'],sly:['kkkkk...kkkkk','.wkk.....wkk.','.kkk.....kkk.'],
    wide:['.kkk.....kkk.','kwwwk...kwwwk','kwkwk...kwkwk','kwwwk...kwwwk','.kkk.....kkk.'],hurt:['k..k.....k..k','.kk.......kk.','.kk.......kk.','k..k.....k..k'],dizzy:['.kkk.....kkk.','k...k...k...k','k.kkk...k.kkk','k.........k..','.kkk.....kkk.'],
  };
  const MOUTH={smile:['k.....k','.kk.kk.','...k...'],flat:['.kkkk.'],o:['.kk.','kmmk','.kk.'],blow:['.kkkk.','kmmmmk','kmmmmk','kmmmmk','.kkkk.'],wobble:['.kk..kk.','k..kk..k'],grin:['kkkkkkk','kwwwwwk','.kmmmk.','..kkk..'],wail:['..kkkk..','.kmmmmk.','kmmttmmk','kkkkkkkk']};
  const STAMP=['.r..r..r','r..r..r.','.r..r..r','........','r......r','rr....rr','.rrrrrr.','..rrrr..'];
  const FONT={S:['.xx','x..','.x.','..x','xx.'],O:['xxx','x.x','x.x','x.x','xxx'],L:['x..','x..','x..','x..','xxx'],D:['xx.','x.x','x.x','x.x','xx.'],U:['x.x','x.x','x.x','x.x','xxx'],T:['xxx','.x.','.x.','.x.','.x.']};
  const arc=(i,w,h=3.4)=>Math.sqrt(Math.max(0,1-(i/w)**2))*h;

  // one steamer: two hoops of bent bamboo, laced on, with a darker wall between. y is the row of its top rim at the sides
  function basket(T,x,y,part=0,glow=0,k=0){
    const back=[],o=[];if(part<=0){for(let i=-HW;i<=HW;i++)for(let j=-R(arc(i,HW));j<=arc(i,HW);j++)back.push([x+i,y+j,j<-arc(i,HW)+1.4?C.bam[i<-6?3:2]:glow?'#c2483c':'#4a2a1e']);T.part(back,1);if(part<0)return}
    for(let i=-HW;i<=HW;i++){const u=i/HW,t=u<-.72?2:u<-.2?3:u<.35?2:u<.8?1:0,c=arc(i,HW);for(let j=0;j<TH+1;j++){const hoop=j<3||j>TH-3,s=i+45+k*5,lace=hoop&&(s%15===0||s%15===2),wall=!hoop;
      o.push([x+i,y+c+j,wall?(glow&&s%7<2&&j>4&&j<7?'#ffb45a':C.bam[Math.max(0,t-((s+(j>4?2:0))%4<2?1:2))]):lace?C.bam[Math.max(0,t-2)]:j===0||j===TH-2?C.bam[Math.min(3,t+1)]:j===TH?C.bam[Math.max(0,t-1)]:C.bam[t]])}}
    T.part(o,1);
  }
  // the lid: a woven dome with a handle. x,y = the middle of its rim
  function lid(T,x,y,a=0,snow=1){
    const L=sheet(),o=[],w=21;for(let i=-w;i<=w;i++){const top=-9*Math.pow(Math.max(0,1-(i/w)**2),.55),c=arc(i,w,2.6);for(let j=Math.floor(top);j<=c+2;j++){const u=i/w+(j+4)*.05,t=u<-.55?2:u<-.05?3:u<.5?2:1,rim=j>c-2;
      o.push([x+i,y+j,rim?C.bam[j>c+1?Math.max(0,t-1):Math.min(3,t+((i+40)%8===0?-1:0))]:(i+j*2+80)%6===0||(i-j*2+80)%6===0?C.lid[Math.max(0,t-1)]:C.lid[t]])}}
    L.part(o,0).limb([x-4,y-8],[x-3,y-12],2.4,2.4,C.lid,1).limb([x+4,y-8],[x+3,y-12],2.4,2.4,C.lid,1).limb([x-3,y-12],[x+3,y-12],2.6,2.6,C.bam,1);
    if(snow)L.blob([[x+12,y-6,5,2.2,C.snow],[x+8,y-7.4,4,2,C.snow]],1);T.lay(L,a,x,y,1)}
  const shutTop=(X,off,hop,base)=>[X+off[2],base-TH*3-hop[2]-1];

  function draw(p){
    const{x=0,off=[0,0,0],hop=[0,0,0],n=3,shut=0,puff=0,sq=0,heat=0,eyes='calm',mouth='smile',lx=0,ly=0,lr=-8,hat=1,tip=0,paste=0,sign=0,glow=0,sink=0}=p,S=sheet(),X=X0+x,base=G0-3-1;
    const B=sheet(),tx=X+off[2],ty=base-TH*3-hop[2];
    for(let k=0;k<Math.min(2,n);k++)basket(S,X+off[k],base-TH*(k+1)-hop[k],0,glow,k);
    if(n>2){
      basket(B,tx,ty,shut?0:-1,glow,2);
      if(!shut){
        // the bun, fatter with the heat; the pleats run up to a knot that keeps its hat on
        const h=HEAT[Math.max(0,Math.min(4,R(heat*4)))],rx=(18.5+puff*9)*(1+sq*.45),ry=(15.5+puff*8)*(1-sq*.62),cy=ty+3-ry*.62+sink,K={k:C.ink,w:'#ffffff',m:'#8a1f3c',t:'#ff9fa8',o:h[1],r:'#d8374c',c:heat>.6?'#f0485c':'#ff9ea0'};
        if(paste){const q=[[-rx+1,2,5.4,4.4],[-rx+7,5,6,4],[rx-5,4,5.6,4]].slice(0,paste>1?3:2);B.blob(q.map(([a,b,c,d])=>[tx+a,cy+b,c,d,C.bean]),1);for(const[a,b]of[[-rx-1,1],[-rx+4,4],[-rx+8,3],[rx-6,3]])B.part([[tx+a,cy+b,C.bean[3]],[tx+a+1,cy+b,C.bean[2]],[tx+a,cy+b+1,C.bean[2]],[tx+a+1,cy+b+1,C.bean[0]]])}
        B.blob([[tx,cy,rx,ry,h],[tx-rx*.42,cy+ry*.3,rx*.56,ry*.6,h,-4],[tx+rx*.42,cy+ry*.3,rx*.56,ry*.6,h,-4],[tx,cy-ry*.92,4.4,3,h,-2]],1,(a,b,t)=>{const u=a-tx,v=b-(cy-ry*1.02),d=Math.hypot(u*.8,v),an=Math.atan2(u,Math.max(.1,v)),f=((an*5.2+d*.05+50)%1);return d<ry*.86&&d>2&&f<.17&&Math.abs(an)<1.45?h[Math.max(0,t-1)]:null});
        const ex=R(tx-12),ey=R(cy-1-(sq>.4?0:0));if(sq<.75){B.map(EYES[eyes],K,ex,ey-(EYES[eyes].length>3?2:0));B.map(['cccc','cccc'],K,ex-4,ey+4).map(['cccc','cccc'],K,ex+13,ey+4);const m=MOUTH[mouth],w=m[0].length;B.map(m,K,ex+7-(w>>1)-1,ey+(m.length>4?2:3))}
        else{B.map(EYES.hurt.slice(0,3),K,ex,R(cy-3))}
        if(sq<.3&&puff>-.2)B.map(STAMP,K,R(tx+rx*.46),R(cy-ry*.62),0);
        if(heat>.7)for(const[a,b]of[[-rx*.7,-ry*.45],[rx*.86,-ry*.1]])B.part([[tx+a,cy+b,'#ffffff'],[tx+a,cy+b+1,'#a6e0ff'],[tx+a-1,cy+b+2,'#a6e0ff'],[tx+a,cy+b+2,'#7cc4f0'],[tx+a,cy+b+3,'#7cc4f0']]); // sweat
        basket(B,tx,ty,1,glow,2);if(paste>1)B.blob([[tx-15,ty+5,3.4,4.6,C.bean],[tx-11,ty+4,4,3,C.bean]],1).part([[tx-16,ty+3,C.bean[3]]]);
        if(hat)lid(B,tx+1+lx,cy-ry+1-ly,lr);
      }else if(hat)lid(B,tx+lx,ty+1-ly,lr);
      S.lay(B,tip,X-12,base-TH*2,1);
    }
    if(sign){const o=[],sx=X+off[1]-17,sy=base-TH*2-hop[1]+1;for(let j=0;j<11;j++)for(let i=0;i<35;i++)o.push([sx+i,sy+j+arc(i-17,HW),i===0||j===0||i===34||j===10?'#d8c4a2':'#fff8e6']);S.part(o,1);[...'SOLD'].forEach((c,n2)=>FONT[c].forEach((r,j)=>[...r].forEach((q,i)=>q==='x'&&S.part([[sx+2+n2*4+i,sy+3+j+R(arc(sx+2+n2*4-X-off[1]+1,HW)),'#c8283c']]))));[...'OUT'].forEach((c,n2)=>FONT[c].forEach((r,j)=>[...r].forEach((q,i)=>q==='x'&&S.part([[sx+21+n2*4+i,sy+3+j+R(arc(sx+21+n2*4-X-off[1]+1,HW)),'#c8283c']]))))}
    return S.done();
  }
  // a basket (or the lid) coming down from above is drawn by the stage, behind the stack: drop=[what,x,y]
  const kept={},under=(p,mp)=>{if(!mp.drop)return;const[w,x,y]=mp.drop,s=kept[w]||(kept[w]=(()=>{const T=sheet();w==='lid'?lid(T,X0,40):basket(T,X0,40);return T.done()})());s.forEach((r,j)=>r.forEach((c,i)=>c&&p(x+i-X0,y+j-40,c)))};
  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/(n-1))),X=146;
  const top=k=>97-4-TH*k-1; // the row of the rim when k baskets are standing
  const M=MONSTERS.manju={draw,w:W0,h:H0,x:X0,g:G0,land:20,gone:62,under,moves:{
    // one basket comes sliding in. Two more drop on top of it, clack, clack; then the lid. Something in there is getting warm
    arrive:[...N(9,(i,u)=>[{dx:R(96*(1-u)**1.7),n:1},1]),...[-20,4,30].map(y=>[{n:1,drop:['b',X+5,y]},1]),[{n:1,drop:['b',X+4,52]},1],[{n:2,off:[0,4,0],hop:[0,-1,0]},1],[{n:2,off:[0,3,0]},2],
      ...[-14,8,30].map(y=>[{n:2,off:[0,3,0],drop:['b',X-6,y]},1]),[{n:3,shut:1,hat:0,off:[0,3,-6],hop:[0,-1,-2]},1],[{n:3,shut:1,hat:0,off:[1,2,-5]},2],...[-10,8,26].map(y=>[{n:3,shut:1,hat:0,off:[1,2,-4],drop:['lid',X+1,y]},1]),
      [{shut:1,off:[1,1,-3],lr:6,hop:[0,-1,-2]},1],[{shut:1,off:[0,1,-2],lr:-3},2],[{shut:1,lr:0},4],...N(8,i=>[{shut:1,lr:i%2?4:-4,ly:i%2?2:0,off:[0,i%2?1:-1,i%2?-1:1],glow:i>3?1:0},1]),
      [{puff:.3,heat:1,sq:-.12,eyes:'strain',mouth:'o',ly:13,lr:14},2],[{puff:.18,heat:.8,sq:.12,eyes:'open',mouth:'o',ly:3,lr:-14},2],[{puff:.04,heat:.4,eyes:'bliss',mouth:'smile',lr:-6},4],[{eyes:'calm'},3]],
    // it sits in the steam a little too long. Redder, fatter, redder; off comes the hat, out it all goes, and it starts again
    idle:[[{},6],[{puff:.03,heat:.1,sq:.02},5],[{puff:.06,heat:.25,eyes:'calm'},5],[{puff:.1,heat:.3,eyes:'bliss',sq:.03,ly:1},6],[{puff:.14,heat:.5,eyes:'open',mouth:'flat',ly:1,lr:-5},5],[{puff:.18,heat:.55,eyes:'look',mouth:'flat',ly:1,lr:-4},4],[{puff:.22,heat:.75,eyes:'look',mouth:'wobble',ly:2,lr:-7,off:[0,1,0]},4],[{puff:.26,heat:.8,eyes:'strain',mouth:'wobble',ly:2,lr:-2,off:[0,-1,1]},3],[{puff:.29,heat:1,eyes:'strain',mouth:'wobble',ly:3,lr:-8,off:[0,1,-1]},3],[{puff:.32,heat:1,eyes:'strain',mouth:'wobble',ly:3,lr:-2,off:[0,-1,0]},3],
      [{puff:.26,heat:.8,eyes:'bliss',mouth:'o',ly:12,lr:12,lx:3},3],[{puff:.2,heat:.55,eyes:'bliss',mouth:'o',ly:15,lr:16,lx:4},5],[{puff:.12,heat:.3,eyes:'bliss',mouth:'o',ly:13,lr:12,lx:4},4],[{puff:.05,heat:.1,eyes:'bliss',mouth:'smile',ly:7,lr:4,lx:2},2],[{puff:.01,eyes:'bliss',ly:1,sq:.04},3],[{},5]],
    // shuts itself in, and the whole stack shakes. Then the lid goes up like a cork and all of the steam comes out at once
    attack:[[{puff:.08,heat:.25,eyes:'sly',mouth:'grin',ly:5,lr:8},3],[{puff:-.1,sq:.4,heat:.25,eyes:'sly',mouth:'grin',sink:5,lr:0},1],[{shut:1,lr:0},2],...N(8,i=>[{shut:1,glow:i>2?1:0,lr:(i%2?1:-1)*(2+i*.5),ly:i%2?1+i*.3:0,off:[0,i%2?1+(i>4):-1,i%2?-1-(i>4):1],hop:[0,i>3?1:0,i>3?2+i%2:0]},1]),[{shut:1,glow:1,sq:.1,hop:[0,-1,-2],off:[0,0,2]},3],
      [{puff:.5,heat:1,sq:-.1,eyes:'strain',mouth:'blow',ly:13,lr:30,lx:14,tip:-8,glow:1},1],[{puff:.42,heat:1,eyes:'strain',mouth:'blow',ly:13,lr:65,lx:24,tip:-13,off:[1,0,-2],glow:1},3],[{puff:.32,heat:.8,eyes:'strain',mouth:'blow',ly:15,lr:105,lx:25,tip:-12,off:[1,0,-2]},3],[{puff:.18,heat:.55,eyes:'strain',mouth:'blow',ly:16,lr:145,lx:20,tip:-10,off:[1,0,-1]},3],
      [{puff:.02,heat:.25,eyes:'open',mouth:'o',ly:14,lr:172,lx:10,tip:-5},2],[{puff:-.16,sq:.1,eyes:'dizzy',mouth:'wobble',ly:9,lr:182,lx:4},1],[{puff:-.2,sq:.3,eyes:'hurt',mouth:'flat',ly:-1,lr:180,lx:0},2],[{puff:-.18,sq:.1,eyes:'dizzy',mouth:'flat',lr:176},4],[{puff:-.1,eyes:'open',mouth:'flat',ly:7,lr:90},2],[{puff:-.03,eyes:'bliss',ly:2,lr:6},2],[{},3]],
    // the lid is knocked down over its eyes and the paste comes out at the side
    hurt:[[{dx:4,off:[-3,3,8],sq:.55,puff:.1,heat:.5,paste:1,eyes:'hurt',mouth:'wail',ly:-3,lr:14,lx:4},2],[{dx:8,off:[2,-3,2],sq:.28,heat:.25,paste:1,eyes:'dizzy',mouth:'wobble',ly:-2,lr:-16,lx:-3},4],[{dx:5,off:[0,2,-2],sq:-.08,puff:.05,eyes:'wide',mouth:'o',ly:3,lr:8},3],[{dx:1,off:[0,-1,0],sq:.06,eyes:'open',mouth:'flat'},2]],
    // squashed flat, with its middle showing. It looks at that, pulls the lid shut on top of itself, hangs up a sign, and the baskets shuffle off
    escape:[[{dx:4,off:[-3,3,8],sq:.55,puff:.1,heat:.5,paste:1,eyes:'hurt',mouth:'wail',ly:-3,lr:14,lx:4},2],[{dx:8,off:[3,-3,2],sq:.95,puff:.3,heat:.25,paste:2,eyes:'hurt',ly:-1,lr:-5},6],[{dx:8,off:[1,-1,1],sq:.66,puff:.24,paste:2,eyes:'wide',mouth:'o',ly:2,lr:4},3],[{dx:8,sq:.6,puff:.22,heat:.5,paste:2,eyes:'look',mouth:'wobble',ly:1,lr:-6},6],[{dx:8,sq:.6,puff:.22,heat:1,paste:2,eyes:'bliss',mouth:'wobble',ly:7,lr:-4},4],
      [{dx:8,shut:1,lr:0,ly:-1},2],[{dx:8,shut:1,lr:0},5],[{dx:8,shut:1,lr:0,sign:1,off:[0,1,0]},2],[{dx:8,shut:1,lr:0,sign:1},9],
      ...N(8,i=>{const D=8+i*i*1.7+i*5;return[[{dx:R(D),shut:1,sign:1,lr:3,off:[6,0,-1],hop:[0,0,0]},1],[{dx:R(D+3),shut:1,sign:1,lr:0,off:[4,5,0],hop:[0,1,0]},1],[{dx:R(D+6),shut:1,sign:1,lr:-3,off:[1,3,5],hop:[0,0,1]},1]]}).flat(),[{dx:160,shut:1,sign:1},10]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint}=T,Q=C.snow,ST=['#b9a6cc','#dccfe6','#f6eef6','#ffffff'],bead=C.bean.slice(0,3).concat('#c88894');
    // a billow of steam: round, lit from the upper left, breaking into holes as it gets old
    const billow=L=>{for(const[t,dx,dy,k2]of[[0,1,1.4,1],[1,0,0,1],[2,-.1,-.12,.86],[3,-.24,-.28,.6]])for(const[X,Y,r,old]of L){const c=r*k2,cx=X+(t>1?dx*r:dx),cy=Y+(t>1?dy*r:dy);for(let j=-Math.ceil(c);j<=c;j++)for(let i=-Math.ceil(c);i<=c;i++){if(i*i+j*j>c*c)continue;const a=R(cx+i),b=R(cy+j);if(b>G+2||old>.3&&fxRand(a*13+b*7,9)<(old-.3)*1.7)continue;p(a,b,ST[t])}}},cloud=(X,Y,r,old)=>billow([[X,Y,r,old]]);
    const wisps=(X,Y,n,s,life=26)=>{for(let i=0;i<n;i++){const u=((s*.8+i*life/n)%life)/life,r=u<.15?1:u<.6?2:1.4;cloud(X+(i-(n-1)/2)*11+Math.sin(u*6+i*2)*2.4,Y-u*24,r,u*1.05)}};
    const hiss=(s,X,Y,d,n=5)=>{if(s<0||s>n)return;for(let i=0;i<4;i++)cloud(X+d*(3+s*2.4+i*2),Y-i*.8-s*.4,1.2+i*.35,s/n*.9)}; // a jet from between two baskets
    const clack=(s,X,Y)=>{if(s<0||s>4)return;for(const e of[-1,1])for(let d=3+s*1.4;d<7+s;d++)p(X+e*(22+d),Y-d*.3,s<2?'#ffffff':'#ffe2a0')};
    if(mv==='arrive'){for(let i=0;i<5;i++)puff(p,k-i*2,x+78-i*17,G,5,Q,i);puff(p,k-9,x-22,G,7,Q,7);clack(k-13,x+4,G-22);clack(k-19,x-4,G-32);clack(k-25,x,G-40);puff(p,k-13,x+24,G-18,4,Q,2);puff(p,k-19,x-26,G-28,4,Q,3);
      for(let i=0;i<4;i++)hiss(k-33-i*2,x+(i%2?22:-22),G-16-i%3*10,i%2?1:-1);const s=k-40;if(s>=0&&s<14)billow(N(9,i=>[x-20+i*5+Math.sin(i*2)*3,G-46-s*2.2-(i*7%5)*2,Math.min(6,2.4+s*.7),s/14]));if(k>47)wisps(x,G-52,3,k)}
    if(mv==='idle'){const s=k%66;wisps(x+1,G-58-(s>20&&s<44?4:0),s>22&&s<44?4:2,k);if(s>=26&&s<44)for(let i=0;i<2;i++)hiss((s-26-i*3)%8,x+(i?22:-22),G-16-i*10,i?1:-1,6);
      const q=s-44;if(q>=0&&q<15)billow(N(8,i=>[x-6+Math.sin(i*2.3)*9+q*.3,G-54-q*(1.5+i%3*.35)-i%4*2,Math.min(5.4,2+q*.6),q/15]))}
    if(mv==='attack'){for(let i=0;i<10;i++)hiss(k-4-i,x+(i%2?23:-23),G-14-i%3*10,i%2?1:-1,5);
      const s=k-17;if(s>=0&&s<20){ // the blast: a rolling front that swells as it goes, and washes over the student
        const L=[];for(let i=0;i<34;i++){const t0=i*.24,u=(s-t0)/5.2;if(u<0)continue;const far=Math.min(1,u),after=Math.max(0,u-1),X=x-24-far*(66+fxRand(i,2)*40)-after*5,Y=G-44+far*22+(fxRand(i,3)-.5)*(8+far*34)-after*7,r=2.4+far*(5+fxRand(i,4)*4.4);if(after<1.6)L.push([X,Y,Math.min(10,r),after/1.6])}billow(L);
        if(s<9)for(let i=0;i<16;i++){const u=((s*.23+i/16)%1),X=x-24-u*96,Y=G-44+u*20+Math.sin(i*2.4)*(3+u*18),l=5+i%4*2;for(let q=0;q<l;q++)p(X+q,Y-q*.2,q<l*.5?'#ffffff':'#f0c8c4')}}
      star(p,k-17,x,G-66,10,ST,.3);puff(p,k-17,x+24,G,8,Q,3);puff(p,k-17,x-22,G,7,Q,4);const d=k-23;if(d>=0&&d<16)for(let i=0;i<4;i++)p(H+26+i*5,G-34+d*1.6+i%2*4,'#a6e0ff');clack(k-32,x,G-54)}
    if(mv==='hurt'||mv==='stun'){bits(p,k,x-20,G-40,10,bead,{sp:2.2,seed:2});for(let i=0;i<4;i++)hiss(k-i,x+(i%2?22:-22),G-14-i*9,i%2?1:-1,6);clack(k,x+4,G-44)}
    if(mv==='escape'){bits(p,k,x-20,G-40,14,bead,{sp:2.6,seed:2,life:14});clack(k,x+4,G-44);puff(p,k-2,x-14,G,6,Q,3);if(k>4&&k<20)wisps(x+8,G-44,2,k);clack(k-21,x+8,G-38);if(k>=21)for(let i=0;i<2;i++)hiss(k-21-i,x+8+(i?22:-22),G-34,i?1:-1,5);
      for(let i=0;i<8;i++){const t=37+i*3;puff(p,k-t,x+(8+i*i*1.7+i*5)-18,G+1,5,Q,i);clack(k-t-2,x+(8+i*i*1.7+i*5),G-20)}}
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
