'use strict';
// shop pieces: more outfits (js/unlocks.js prices them)
// samurai, magician, bunny and reindeer pyjamas, scientist, festival happi.
// Everything sits in this block: the browser scripts share one scope. New kinds of collar, hood, tail, sleeve and skirt wrap
// the wardrobe's own functions and hand every other kind back to them, so the older clothes are drawn exactly as before.
(()=>{
  const W0=WARDROBE,put=W0.put,R=W0.R,round=Math.round,rad=Math.PI/180;
  const lag=P=>Math.max(-4,Math.min(7,P.cape));
  const poly=(p,f)=>{const o=[],xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);
    for(let y=Math.floor(Math.min(...ys))-1;y<=Math.max(...ys)+1;y++)for(let x=Math.floor(Math.min(...xs))-1;x<=Math.max(...xs)+1;x++){
      let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y+.01!==d>y+.01&&x+.01<(c-a)*(y+.01-b)/(d-b)+a)n=!n}
      if(n){const c=f(x,y);if(c)o.push([x,y,c])}}return o};
  const one=l=>{const m=new Map();for(const q of l)m.set(q[0]+','+q[1],q);return[...m.values()]};

  Object.assign(WD_C,{
    samuraired:['#4a0f1c','#7d1a2a','#b02a3a','#e0545c'],samuraihakama:['#232838','#3a4258','#5a6582','#8a96b4'],samuraiblack:['#120e18','#231b2c','#3a3048','#5e5170'],waraji:['#6b4a23','#9c7438','#c9a25a','#ecd28f'],
    magicblack:['#0e0f18','#1b1d2a','#2c2f42','#4a4f6a'],magicslacks:['#1f2130','#33364a','#4d5270','#737a9c'],magicshoe:['#07080e','#14151f','#2c2f42','#8f97b8'],
    bunnypink:['#b8577e','#e58aae','#ffbad3','#ffe3ee'],bunnyfoot:['#c9a3b6','#f2dbe6','#fff5f9','#ffffff'],
    reindeer:['#4a2716','#79432a','#a8683f','#d39a63'],hoof:['#2a1a14','#4a3024','#6e4a36','#957058'],
    labwhite:['#8f9ab3','#c6cfe0','#eef2f9','#ffffff'],labslacks:['#2c3040','#454b60','#646c86','#8f98b4'],labshoe:['#1e1410','#3a261c','#5e3f2c','#8a6044'],
    happi:['#121a45','#1f2d72','#2f46a3','#5674cf'],momohiki:['#8f8370','#c4b79c','#e6dcc4','#fbf4e2'],jikatabi:['#0f1222','#1d2238','#323a5a','#566089'],
  });

  // ---- tops. Digits are the top's own colours, letters come from the outfit's c
  // samurai: a black lacquered chest plate, then rows of red plates laced with gold cord
  const SAMURAI=['..kKKKKk..','.bkKKKKkkb','.cacacacab','.abddeddbk','.cacacacab','sSSssssSss','.abddedbak'];
  Object.assign(W0.tops,{
    samurai:SAMURAI,
    // tailcoat over a white shirt front; the coat is cut away in front to show the trousers, the tails hang behind
    magician:['..2333ww2.','.2334LwwL2','.2334LwwL2','.1233Lwkl2','.12334LwL2','.123334Ll2','.1233yLL22','.1233tttt.','.1233ttttt','..122.....'],
    bunny:['..2333332.','.2333bbb32','.2333bbbb2','.2333bbbbb','.2333bbbbb','.2333bbbbb','.2333bbbbb','.2333bbbb2','.2233bbb32','.22333332.','..222222..'],
    reindeer:['..2333332.','.2333bbb32','.2333bbbb2','.2333bbbbb','.2333bbbbb','.2333bbbbb','.2333bbbbb','.2333bbbb2','.2233bbb32','.22333332.','..222222..'],
    // lab coat: lapels open over a blue shirt and red tie, a name badge, a breast pocket of pens and a test tube
    labcoat:['..234Lst2.','.2334LsNn2','.2334LtL32','.1234LtLpg','.1234L3PPP','.1233L3PP2','.12334L322'],
    // happi: indigo, a white collar band down the front with marks on it, the sash ties round the waist
    happi:['..23e3332.','.2334eEee2','.2334eEe32','.12334eE32','.12334eE32','.12333eE22','rrRrrRrrRr','.12334eE22','wwwwwwwwww','wkwwkwwkww'],
  });

  Object.assign(W0.outfits,{
    samurai:{top:'samurai',topC:'samuraired',legs:'samuraihakama',skirt:'samuraihakama',skirtLen:7,armour:1,upper:'white',shoe:'waraji',collar:'samurai',sleeve:4.2,wide:'sode',
      c:{a:'#4a0f1c',b:'#7d1a2a',d:'#b02a3a',e:'#e0545c',k:'#1a1420',K:'#3a3048',c:'#f0bd48',C:'#c08428',s:'#e9e3d6',S:'#ffffff'}},
    magician:{top:'magician',topC:'magicblack',legs:'magicslacks',upper:'magicslacks',shoe:'magicshoe',collar:'magician',sleeve:4.4,wide:'magic',tail:'magician',
      c:{w:'#ffffff',k:'#2b2233',L:'#5c6179',l:'#8f97b8',y:'#f0bd48',t:'#33364a'}},
    bunny:{top:'bunny',topC:'bunnypink',c:{b:'#fff8fb'},legs:'bunnypink',upper:'bunnypink',shoe:'bunnyfoot',hood:'bunny',sleeve:4.8,tail:'bunny'},
    reindeer:{top:'reindeer',topC:'reindeer',c:{b:'#fff0d6'},legs:'reindeer',upper:'reindeer',shoe:'hoof',hood:'reindeer',sleeve:4.8,tail:'reindeer'},
    labcoat:{top:'labcoat',topC:'labwhite',legs:'labslacks',skirt:'labwhite',skirtLen:6,coat:1,upper:'labslacks',shoe:'labshoe',collar:'labcoat',sleeve:4.4,
      c:{s:'#a9cdf2',t:'#c8304a',L:'#aab4cc',n:'#4f8fe8',N:'#ffffff',p:'#3f7fe0',P:'#c6cfe0',g:'#5fe08a'}},
    happi:{top:'happi',topC:'happi',legs:'momohiki',upper:'jikatabi',shoe:'jikatabi',collar:'happi',sleeve:4.4,wide:'happi',
      c:{e:'#ffffff',E:'#d9e1f2',r:'#d9304f',R:'#ffffff',w:'#ffffff',k:'#1f2d72'}},
  });

  // ---- collars and everything else that sits on the body over the top
  const collar=W0.collar;
  W0.collar=(K,W)=>{
    const{part,bx,by,P}=K,at=(m,c,x,y)=>part(put(m,c,x+bx,y+by));
    if(W.collar==='samurai'){
      // the throat guard, the far shoulder's laced plate, the sash knot
      at(['.kkkkkkk.','kKKKKKKKk','.ccccccc.'],{k:'#1a1420',K:'#3a3048',c:'#f0bd48'},10,17);
      at(['2233','cCcC','2343','cCcC','1232'],{1:'#4a0f1c',2:'#7d1a2a',3:'#b02a3a',4:'#e0545c',c:'#f0bd48',C:'#c08428'},18,20);
      at(['SS','ss','.s'],{s:'#e9e3d6',S:'#ffffff'},19,25);
    }
    else if(W.collar==='magician'){
      at(['..wwwww..','.wwwwwww.'],{w:'#ffffff'},11,18);
      at(['r.r','rRr','r.r'],{r:'#c41e3a',R:'#ff6f7a'},16,19);
      for(const[x,y]of[[13,23],[21,29]])at(['.y.','yYy','.y.'],{y:'#fff3b0',Y:'#ffffff'},x-1,y-1);
    }
    else if(W.collar==='labcoat'){at(['.LLLsssL.','LwwLsssLw'],{L:'#c6cfe0',w:'#ffffff',s:'#a9cdf2'},10,18)}
    else if(W.collar==='happi'){
      at(['.eeee.e.'],{e:'#ffffff'},12,19);
      // the sash's knot and two ends, streaming behind
      const l=lag(P),s=round(l*.35);
      at(['rr','rR'],{r:'#d9304f',R:'#ff8a94'},10,26);
      part(put(['rR','rr','.rR','.rr','..w'],{r:'#d9304f',R:'#ff8a94',w:'#ffffff'},9+bx-s,27+by-Math.max(0,s)),1);
    }
    else collar(K,W);
  };

  // ---- skirts: the samurai's laced plates over his hakama, the scientist's long coat tails
  const skirt=W0.skirt;
  W0.skirt=(K,W)=>{
    if(!W.armour&&!W.coat)return skirt(K,W);
    const{P,bx,by}=K,sway=lag(P)*.3;
    if(W.armour){skirt(K,W);const y0=27+by,o=[],c=R('samuraired');
      for(let j=0;j<4;j++){const l=round(11+bx-j*.5-Math.max(0,sway)*j*.3),r=round(21+bx+j*.4);
        for(let x=l;x<=r;x++){const q=(x-l)%4,lace=j%2===1;o.push([x,y0+j,q===3?c[0]:lace?(x%2?'#f0bd48':c[0]):c[q===0?3:q===1?2:1]])}}
      K.part(o,1);return}
    // a lab coat: open at the front, so the hem is a smooth fall with a dark front edge
    const c=R(W.skirt),n=W.skirtLen||6,y0=27+by,L0=11+bx,R0=20+bx,o=[];
    const L1=Math.min(10+bx*.6,10.5+P.near[0]*.8)-Math.max(0,sway)*.8,R1=Math.max(20.5+bx*.6,21+P.far[0]*.7)-Math.max(0,sway)*.3;
    for(let j=0;j<=n;j++){const u=j/n,l=round(L0+(L1-L0)*u),r=round(R0+(R1-R0)*u);
      for(let x=l;x<=r;x++){const f=(x-l)/(r-l||1);o.push([x,y0+j,j===n?c[0]:x===r?c[0]:x===r-1?c[1]:f<.15?c[1]:f<.55?c[3]:c[2]])}}
    // a hip pocket
    for(let x=0;x<3;x++)o.push([12+x+bx,y0+2,c[1]]);
    K.part(o,1);
  };

  // ---- hoods: bunny (long floppy ears) and reindeer (antlers, a red nose)
  const hood=W0.hood;
  const shell=(K,c,rim)=>{const{hx,hy}=K,cx=14.8+hx,cy=10+hy,o=[];
    for(let y=hy;y<=hy+20;y++)for(let x=4+hx;x<=26+hx;x++){if(W0.OPEN(K,x,y))continue;const a=(x-cx)/10,b=(y-cy)/9.3;if(a*a+b*b>1)continue;
      if(((x-(19.2+hx))/6.1)**2+((y-(12+hy))/6)**2<1){o.push([x,y,rim]);continue}const q=a*.6+b;o.push([x,y,c[q<-.72?3:q<.35?2:q<.78?1:0]])}
    K.part(o,1)};
  W0.hood=(K,W)=>{
    const{hx,hy,part,P}=K,c=R(W.topC),rim=W.c.b,l=lag(P);
    const swing=(p,i)=>[p[0]+hx-l*i*.45,p[1]+hy-Math.max(0,l)*i*.2+Math.min(0,l)*i*-.3];
    if(W.hood==='bunny'){
      // two long ears, the far one up and over, the near one flopping down the back; both lag behind a move
      const inner=['#e0759c','#f29bbb','#ffc6da','#ffc6da'];
      const ear=(pts,w,col,pink)=>{const p=pts.map(swing),o=[];for(let i=0;i<p.length-1;i++)o.push(...K.limb(p[i],p[i+1],w-i*.4,col));
        if(pink)for(let i=0;i<p.length-1;i++)o.push(...K.limb(p[i],p[i+1],Math.max(1,w-2.6-i*.4),inner));part(one(o),1)};
      ear([[16,2],[15.5,-2],[13,-3.8],[9,-3.2]],3.8,[c[0],c[1],c[2],c[2]],1);
      ear([[12,3],[8,-1.5],[4,-1.5],[1,2]],3.8,c,1);
      shell(K,c,rim);
      part([[15,4,'#2b2233'],[15,5,'#2b2233'],[20,4,'#2b2233'],[20,5,'#2b2233'],[17,5,'#ff7fa8'],[13,6,'#ff9fb8'],[22,6,'#ff9fb8'],[9,9,c[1]],[10,13,c[1]],[8,12,c[3]]].map(([x,y,q])=>[x+hx,y+hy,q]));
      return;
    }
    if(W.hood==='reindeer'){
      const ant=['#7a5a34','#b08a58','#dcc08a','#f4e2b6'];
      const horn=(pts,tines)=>{const p=pts.map(swing),o=[];for(let i=0;i<p.length-1;i++)o.push(...K.limb(p[i],p[i+1],2,ant));
        for(const[a,b]of tines)o.push(...K.limb(swing(a,1),swing(b,1),1.6,ant));part(one(o),1)};
      horn([[18,1],[19,-2.5],[17,-4.6]],[[[19,-1.5],[22,-3.4]]]);
      horn([[12,2],[10,-1.5],[7,-3.6]],[[[10,-.5],[12,-3.4]]]);
      // little ears out to the back
      part(poly([[7,5],[2,3],[4,7]].map(([x,y])=>[x+hx,y+hy]),(x,y)=>x-hx<4?c[1]:c[2]),1);
      shell(K,c,rim);
      part([[15,4,'#2b2233'],[15,5,'#2b2233'],[21,4,'#2b2233'],[21,5,'#2b2233'],[17,4,'#e8364d'],[18,4,'#c41e3a'],[16,5,'#c41e3a'],[17,5,'#ff8a8a'],[18,5,'#e8364d'],[19,5,'#a01830'],[17,6,'#a01830'],[18,6,'#a01830'],[9,9,c[1]],[10,13,c[1]],[8,12,c[3]]].map(([x,y,q])=>[x+hx,y+hy,q]));
      return;
    }
    hood(K,W);
  };

  // ---- tails: the bunny's puff, the reindeer's flick, the magician's short cape
  const tail=W0.tail;
  W0.tail=(K,W)=>{
    const l=lag(K.P),{bx,by,P}=K;
    if(W.tail==='bunny'){const o=[8.5+bx-l*.4,28.5+by-Math.max(0,l)*.4],w=['#d9b8c9','#f2dde8','#fffafc','#ffffff'];
      K.part(poly([...Array(12)].map((_,i)=>{const a=i*30*rad,r=3.6+(i%2)*.7;return[o[0]+Math.cos(a)*r,o[1]+Math.sin(a)*r]}),(x,y)=>{const d=(x-o[0])*.7+(y-o[1]);return w[d<-1.5?3:d<1?2:d<2.5?1:0]}),1);return}
    if(W.tail==='reindeer'){const c=R(W.topC),t=[7+bx-l*.6,26.5+by-Math.max(0,l)*.5];
      K.part(poly([[11.5+bx,26+by],[11.5+bx,30+by],[t[0]+1,t[1]+3],t],(x,y)=>y>t[1]+1.6+(x-t[0])*.3?'#fff0d6':c[2]),1);return}
    if(W.tail==='magician'){
      // a short cape, black outside and red inside; it flares back and shows its lining as the hero moves
      const s=l*.55,o=[],red=['#7a0f22','#b0182f','#e0354a','#ff6f7a'],blk=R('magicblack');
      const shape=[[12,17.5],[10,16],[9.5,19],[8,24],[6.5-s*.6,29.5],[9-s*.4,30.5],[12,29]].map(([x,y])=>[x+bx,y+by-(y>22?Math.max(0,s)*.5:0)]);
      o.push(...poly(shape,(x,y)=>{const e=x-bx-(9.5-(y-by-19)*.33-s*.5*(y-by-19)/11);return y-by<18.5?red[x-bx<10.5?1:2]:e<1.1?red[e<.3?1:2]:blk[(x+y)%7===0?2:e<2.5?2:1]}));
      K.part(one(o),1);return}
    tail(K,W);
  };

  // ---- sleeves: samurai shoulder plates, the magician's shirt cuffs, the happi's wide short sleeves
  const sleeve=W0.sleeve;
  W0.sleeve=(K,W,e,h)=>{
    if(W.wide==='sode'){const s=[14+K.bx,22+K.by],dx=e[0]-s[0],dy=e[1]-s[1],d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,nx=-uy,ny=ux,c=R('samuraired');
      const P=(t,n)=>[s[0]-ux*1.5+ux*t+nx*n,s[1]-uy*1.5+uy*t+ny*n],L=Math.min(d+2.5,8.5);
      K.part(poly([P(0,-4.4),P(L,-5),P(L,5),P(0,4.4)],(x,y)=>{const t=(x-s[0]+ux*1.5)*ux+(y-s[1]+uy*1.5)*uy,row=Math.floor(t/1.6);return row%2?(round(x)%2?'#f0bd48':c[0]):c[row===0?3:2]}),1)}
    else if(W.wide==='magic'){const dx=h[0]-e[0],dy=h[1]-e[1],d=Math.hypot(dx,dy)||1,cx=h[0]-dx/d*1.6,cy=h[1]-dy/d*1.6;
      K.part(K.limb([cx-dx/d*.5,cy-dy/d*.5],[cx+dx/d*.5,cy+dy/d*.5],5.2,['#bcc5d8','#e6ecf5','#ffffff','#ffffff']),1)}
    else if(W.wide==='happi'){const sw=lag(K.P)*.5,c=R(W.topC),d=h[0]<e[0]?-1:1;
      K.part(poly([[e[0]-2.5*d,e[1]-1.5],[h[0]-1.5*d,h[1]-2],[h[0]-1.5*d-sw,h[1]+4],[h[0]-4.5*d-sw,h[1]+5],[e[0]-3*d-sw,e[1]+4]],(x,y)=>y>h[1]+3-(x<h[0]-3?0:1)?((x+y)%3?'#ffffff':c[1]):c[x<e[0]?3:2]),1)}
    else sleeve(K,W,e,h);
  };
})();
