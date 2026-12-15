'use strict';
// shop pieces: outfits (js/unlocks.js prices them)
// Everything sits in this block: the browser scripts share one scope. New kinds of collar, hood, tail, sleeve and skirt wrap
// the wardrobe's own functions and hand every other kind back to them, so the older clothes are drawn exactly as before.
(()=>{
  const W0=WARDROBE,put=W0.put,R=W0.R,round=Math.round;
  const lag=P=>Math.max(-4,Math.min(7,P.cape));
  const poly=(p,f)=>{const o=[],xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);
    for(let y=Math.floor(Math.min(...ys))-1;y<=Math.max(...ys)+1;y++)for(let x=Math.floor(Math.min(...xs))-1;x<=Math.max(...xs)+1;x++){
      let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y+.01!==d>y+.01&&x+.01<(c-a)*(y+.01-b)/(d-b)+a)n=!n}
      if(n){const c=f(x,y);if(c)o.push([x,y,c])}}return o};

  Object.assign(WD_C,{
    santa:['#5e1020','#a01c32','#d8323f','#ff6f6a'],
    ninja:['#0d1124','#1a2142','#2a3566','#46558f'],ninjawrap:['#4f5872','#8b94ad','#c3c9da','#eef1f8'],tabi:['#101220','#1c1f30','#30344a','#4f5570'],
    idol:['#c2558a','#ee8ab6','#ffbfd8','#fff0f6'],idoltights:['#c9a3bd','#f2dceb','#fff3fa','#ffffff'],idolboot:['#9c7d9e','#dcd0e6','#f7f2fb','#ffffff'],
    plate:['#3d4762','#7a8aa8','#b9c6dc','#f4f8ff'],platedark:['#262c40','#4d5873','#7d8aa6','#b8c3da'],
    penguin:['#131726','#232a40','#38425f','#5d6a8f'],penguinfeet:['#a3451a','#e0751f','#ffa53a','#ffd27a'],
    hanten:['#17204f','#27387e','#3b56ad','#6788d6'],sweats:['#3f4558','#62697f','#878fa6','#b5bccf'],slipper:['#5a2420','#8f3a2c','#c4593c','#ef8a5e'],
  });

  // the hanten: boxy and padded, open over a sweater, a black band down the front edge, a small white dot pattern
  const HANTEN=[[2,8],[1,9],[1,9],[1,9],[1,9],[1,9],[1,9],[0,9],[0,10],[1,9]].map(([a,b],y)=>[...Array(11)].map((_,x)=>
    x<a||x>b?'.':y===0&&x>4||x===7||x>9?'k':x===6?(y>8?'1':'K'):x>7?(y>8?'k':(x+y)%3?'s':'S'):y%2&&(x+y)%4===0&&x>0?'w':y===9?'1':'1223443'[x]).join(''));
  Object.assign(W0.tops,{
    // red coat: fur down the front and round the hem, black belt with a gold buckle
    santa:['..233333w.','.2334433wW','.2334433wW','.1233433wW','.1233433wW','.1233333wW','.12334yYyW','kkkkkkyKyk','kkkkkkyyyk','wWwwwwwwwWw','.VWWVWWWVV.'],
    // wrapped jacket: the fold crosses from the far shoulder down to the sash
    ninja:['..2333332.','.233444w32','.23344w432','.1233w4332','.123w43322','.12w333322','kkkKkkkkkk','kkkKkkkkkk','.123343322','.122332221'],
    // bodice with a white frilled yoke
    idol:['..wwwwww..','.wWwwWwwW.','.2344w4432','.1234w4432','.1233w4322','.12334332.','.wwWwwWww.'],
    // plate armour, a blue tabard with a gold cross, a gold-buckled belt
    knight:['..23343yy.','.23344bbyb','.2344bbyyy','.234bbbbyb','.124bbbbyb','.123bbbbBb','.123bbbbBb','kkkkkkKYKk','.12bbbbbBb','.12bBbbbBb','..ybbbbby.','...bBbBb..'],
    // penguin onesie: white belly
    penguin:['..2333332.','.2333bbb32','.2333bbbb2','.2333bbbbb','.2333bbbbb','.2333bbbbb','.2333bbbbb','.2333bbbb2','.2233bbb32','.22333332.','..222222..'],
    // padded jacket open over a sweater, a dark collar band down the front
    hanten:HANTEN,
  });

  Object.assign(W0.outfits,{
    santa:{top:'santa',topC:'santa',legs:'santa',upper:'black',shoe:'black',collar:'santa',sleeve:4.6,wide:'cuff',
      c:{w:'#ffffff',W:'#d9e1f2',V:'#a9b6d4',k:'#1c1d2a',K:'#3a3c50',y:'#f0bd48',Y:'#ffe99a'}},
    ninja:{top:'ninja',topC:'ninja',legs:'ninja',upper:'ninjawrap',shoe:'tabi',collar:'ninja',sleeve:4.4,
      c:{w:'#56669e',k:'#b7203a',K:'#e9465a'}},
    idol:{top:'idol',topC:'idol',legs:'idoltights',upper:'idolboot',shoe:'idolboot',skirt:'idol',skirtLen:5,frills:1,collar:'idol',
      c:{w:'#ffffff',W:'#ffe0ee'}},
    knight:{top:'knight',topC:'plate',legs:'plate',upper:'plate',shoe:'platedark',collar:'knight',sleeve:4.6,cape:'red',
      c:{b:'#2f5fb5',B:'#1f3f85',y:'#f0bd48',k:'#5a3524',K:'#c08428',Y:'#ffe99a'}},
    penguin:{top:'penguin',topC:'penguin',c:{b:'#ffffff'},legs:'penguin',upper:'penguin',shoe:'penguinfeet',hood:'penguin',sleeve:4.8,tail:'penguin'},
    hanten:{top:'hanten',topC:'hanten',legs:'sweats',upper:'sweats',shoe:'slipper',collar:'hanten',sleeve:5,wide:'hanten',
      c:{w:'#f2f5ff',k:'#1a1520',K:'#3a3346',s:'#c9873a',S:'#e8b05a'}},
  });

  // ---- collars (and everything else that sits on the body over the top)
  const collar=W0.collar;
  W0.collar=(K,W)=>{
    const{part,bx,by,P}=K,at=(m,c,x,y)=>part(put(m,c,x+bx,y+by));
    if(W.collar==='santa'){at(['..wwwwwww.','.wwWwwwwww','wWwWWwWwW.','.V.VV.V...'],{w:'#ffffff',W:'#d9e1f2',V:'#a9b6d4'},10,17)}
    else if(W.collar==='ninja'){
      const l=lag(P),c=['#0d1124','#2a3566','#46558f','#6f80bd'];
      // a scarf round the neck; its two ends stream out behind
      for(const[len,dy,w]of[[1,0,2.8],[.7,1.5,2.4]]){const m=[9-l*.5*len,20+dy-Math.max(0,l)*.25],e=[12-(7+l*1.1)*len,20+dy+4*len-Math.max(0,l)*.6*len];
        part([...K.limb([12+bx,19+dy+by],[m[0]+bx,m[1]+by],w,c),...K.limb([m[0]+bx,m[1]+by],[e[0]+bx,e[1]+by],w-.6,c)],1)}
      at(['.33333333.','3444444443','2333333332','.2222222..'],{2:c[1],3:c[2],4:c[3]},10,17);
      // the sash's knot and ends at the back
      const s=round(l*.3);at(['kk.','KkK','kk.'],{k:'#b7203a',K:'#e9465a'},10,26);
      part(put(['kK','kk','.kK','.kk','..k'],{k:'#8f1830',K:'#e9465a'},9+bx-s,27+by-Math.max(0,s)),1);
      // shins wrapped in bands
      const band=(x,y,w)=>part([0,1,2].flatMap(j=>Array.from({length:w},(_,i)=>[x+i,y+j,(i+j)%2?'#6d7690':null]).filter(q=>q[2])));
      band(11+P.near[0],33+P.near[1],4);band(19+P.far[0],33+P.far[1],2);
      part([[14+P.near[0],37+P.near[1],'#05060c'],[21+P.far[0],37+P.far[1],'#05060c']]);
    }
    else if(W.collar==='idol'){
      at(['.wWwWwWw.','wWwWwWwWw','.w.w.w.w.'],{w:'#ffffff',W:'#ffe0ee'},11,18);
      // the big bow on the chest, a little sparkle beside it
      at(['mm.mm','mMjMm','mm.mm','.m.m.','m...m'],{m:'#d23c7c',M:'#ff7fb0',j:'#9c1d55'},16,19);
      for(const[x,y]of[[12,29],[20,30]])at(['.y.','yYy','.y.'],{y:'#fff3b0',Y:'#ffffff'},x-1,y-1);
    }
    else if(W.collar==='knight'){
      at(['.yyyyyyy.','y4444444y','y3333333y','.2222222.'],{2:'#7a8aa8',3:'#b9c6dc',4:'#f4f8ff',y:'#c08428'},11,17);
      at(['.r.'],{r:'#e4604f'},14,18);
    }
    else if(W.collar==='hanten'){at(['...SsSs..','..KkkkkKk','.kk.ssskk'],{k:'#1a1520',K:'#3a3346',s:'#c9873a',S:'#e8b05a'},11,17)}
    else collar(K,W);
  };

  // ---- a layered skirt that opens with the legs like the plain one, pink over white frills
  const skirt=W0.skirt;
  W0.skirt=(K,W)=>{
    if(!W.frills)return skirt(K,W);
    const{P,bx,by}=K,c=R(W.skirt),n=W.skirtLen||5,y0=27+by,L0=12+bx,R0=20+bx,sway=lag(P)*.3,o=[];
    const L1=Math.min(10+bx*.6,10+P.near[0])-Math.max(0,sway)*.6,R1=Math.max(21.5+bx*.6,22+P.far[0]*.85)-Math.max(0,sway)*.3;
    for(let j=0;j<=n;j++){const u=Math.pow(j/n,.7),l=round(L0+(L1-L0)*u),r=round(R0+(R1-R0)*u);
      for(let x=l;x<=r;x++){const q=(x-l)/(r-l||1)*4,f=q-Math.floor(q),shade=f<.3?(q<2.5?3:2):f<.75?(q<3?2:1):0;
        if(j===n&&(x-l)%3===2)continue; // a scalloped hem
        const lower=j>=n-1;let col=lower?['#c7b6d6','#e9e0f2','#ffffff','#ffffff'][shade]:c[shade];
        if(j===n-2&&(x-l)%3===2)col=['#c7b6d6','#e9e0f2','#ffffff','#ffffff'][shade]; // the top layer's own scallops
        if(j===0)col=c[1];o.push([x,y0+j,col])}}
    K.part(o,1);
  };

  // ---- a penguin hood: round, black, white round the face, eyes and an orange beak
  const hood=W0.hood;
  W0.hood=(K,W)=>{
    if(W.hood!=='penguin')return hood(K,W);
    const c=R(W.topC),{hx,hy,part}=K,rim=W.c.b,cx=14.8+hx,cy=10+hy;
    part(K.limb([22.5+hx,5.5+hy],[26+hx,6.5+hy],2.4,['#a3451a','#e0751f','#ffa53a','#ffd27a']),1);
    part(Array.from({length:23},(_,i)=>i).flatMap(i=>Array.from({length:21},(_,j)=>[4+hx+i,hy+j])).flatMap(([x,y])=>{
      if(W0.OPEN(K,x,y))return[];const a=(x-cx)/10,b=(y-cy)/9.3;if(a*a+b*b>1)return[];
      if(((x-(19.2+hx))/6.1)**2+((y-(12+hy))/6)**2<1)return[[x,y,rim]];const q=a*.6+b;return[[x,y,c[q<-.72?3:q<.35?2:q<.78?1:0]]]}),1);
    part(K.limb([22.5+hx,5.5+hy],[26+hx,6.5+hy],2.4,['#a3451a','#e0751f','#ffa53a','#ffd27a']),1);
    part([[16,3,'#ffffff'],[17,3,'#ffffff'],[16,4,'#ffffff'],[17,4,'#14151f'],[21,3,'#ffffff'],[21,4,'#14151f'],[9,9,c[1]],[10,13,c[1]],[8,12,c[3]]].map(([x,y,q])=>[x+hx,y+hy,q]));
  };

  // ---- a penguin's stubby tail
  const tail=W0.tail;
  W0.tail=(K,W)=>{
    if(W.tail!=='penguin')return tail(K,W);
    const c=R(W.topC),l=lag(K.P),{bx,by}=K,t=[7+bx-l*.5,32+by-Math.max(0,l)*.5];
    K.part(poly([[12+bx,27+by],[12.5+bx,31+by],t],(x,y)=>c[y<29+by?2:1]),1);
  };

  // ---- sleeves: santa's fur cuffs, the hanten's wide padded sleeves
  const sleeve=W0.sleeve;
  W0.sleeve=(K,W,e,h)=>{
    if(W.wide==='cuff'){const dx=h[0]-e[0],dy=h[1]-e[1],d=Math.hypot(dx,dy)||1,cx=h[0]-dx/d*2,cy=h[1]-dy/d*2;
      K.part(K.limb([cx-dx/d*.6,cy-dy/d*.6],[cx+dx/d*.6,cy+dy/d*.6],4.6,['#a9b6d4','#d9e1f2','#ffffff','#ffffff']),1)}
    else if(W.wide==='hanten'){const s=lag(K.P)*.4,c=R(W.topC),d=h[0]<e[0]?-1:1;
      K.part(poly([[e[0]-2.5*d,e[1]-1.5],[h[0]-1.5*d,h[1]-2],[h[0]-1.5*d-s,h[1]+4],[h[0]-4*d-s,h[1]+5.5],[e[0]-3*d-s,e[1]+4.5]],(x,y)=>y>h[1]+4-(x<h[0]-3?0:1)?'#1a1520':y%2&&(x+y)%4===0?'#f2f5ff':c[x<e[0]?3:2]),1)}
    else sleeve(K,W,e,h);
  };
})();
