'use strict';
// The wardrobe (approved 2026-12-14; checks and pictures are in tools/wardrobe): clothes and accessories for the student's character.
// Every piece hangs from a joint of the pose (head, body, hands, feet), so it follows every move without frames of its own.
// Loose things (wings, tails, skirts, sleeves) also read pose.cape, the channel that already makes the cape lag behind.
const WD_C={
  cream:['#b08a68','#d9b98f','#f4e0bd','#fff6e2'],black:['#14151f','#232532','#373a4c','#5c6179'],pink:['#a8476f','#d9739b','#f6a5c1','#ffd5e2'],
  lilac:['#6d5a9c','#9a85cc','#c5b3ee','#e6dcff'],dino:['#2b6b46','#43975a','#6cc46f','#aeeb98'],shiba:['#8f4a22','#c4722f','#eb9d4b','#ffc980'],
  jersey:['#7a1f35','#b02c45','#d94a5c','#f58390'],denim:['#24365f','#37538a','#5377b3','#86a5d6'],loafer:['#2a1714','#4d2a20','#774430','#a56a48'],
  sneaker:['#8c93ab','#d3daea','#f2f6fd','#ffffff'],kimono:['#7c1f3c','#b5314f','#dd5468','#ff97a0'],hakama:['#1f2350','#313a78','#4c59a5','#7d8bd0'],
};
const WARDROBE=(()=>{
  const R=n=>Array.isArray(n)?n:WD_C[n]||HERO_COLOURS[n];
  const rad=Math.PI/180,round=Math.round;
  // pixels of a shape, tested at each pixel's centre
  const scan=(x0,y0,x1,y1,f)=>{const o=[];for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return o};
  const inside=(p,x,y)=>{let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)n=!n}return n};
  const poly=(p,f)=>scan(Math.min(...p.map(q=>q[0]))-1,Math.min(...p.map(q=>q[1]))-1,Math.max(...p.map(q=>q[0]))+1,Math.max(...p.map(q=>q[1]))+1,(x,y)=>inside(p,x+.01,y+.01)?f(x,y):null);
  const put=(m,c,x,y)=>m.flatMap((r,j)=>[...r].flatMap((k,i)=>k==='.'?[]:[[x+i,y+j,c[k]]]));
  const turn=(p,o,a)=>{const c=Math.cos(a*rad),s=Math.sin(a*rad);return p.map(([x,y])=>[o[0]+x*c-y*s,o[1]+x*s+y*c])};
  // how far loose things swing: back when dashing, up when dropping
  const lag=P=>Math.max(-4,Math.min(7,P.cape));
  const hairC=h=>({1:h[0],2:h[1],3:h[2],4:h[3],p:'#ff9fb8',P:'#ffc6da'});
  // rows from the hair's corner to its solid top, so ears and bows sit on every hairstyle
  const TOP={short:1,spiky:1,bob:-1,long:-1,ponytail:-1,curly:-1,twintails:-1,bun:-1,braid:-1,hime:-1,buzz:1,wavy:-1};

  // ---- hats: {x,y,map,c} from the hair's corner. fit = follow the hairstyle's height, clip = hide hair above that row
  const hats={
    catears:{fit:1,blend:1,x:0,y:-5,c:hairC,map:['....3.......3....','...343.....343...','...3433....3433..','..3433p3..3433p3.','..343pp3..343pp3.','.3433pp33.343pp33','.3333pp33.333pp3.','..3333332.333332.']},
    bunny:{fit:1,x:0,y:-8,c:{2:'#d9cbe0',3:'#fff8fb',p:'#ff9fb8'},map:['...33............','..3333.....333...','..33p3....33333..','..3pp3...33pp333.','..3pp32..3pp32333','..3pp32..3pp32.33','..3pp32..3pp32.3.','..33p32..33p32...','..33332..33332...','...222....222....']},
    bow:{fit:1,x:-2,y:-3,c:{1:'#7c2430',2:'#b93a3f',3:'#e4604f',4:'#ff9a78'},map:['33.......33','3443...3443','34433133443','33332423333','33332323332','2332.1.2332','22..323..22','...32.23...','...2...2...']},
    catphones:{x:0,y:-5,clip:1,trim:8,c:{1:'#2b2140',2:'#4a3a78',3:'#7d63c9',4:'#b79cff',g:'#5ff0e4',G:'#d4fffb'},map:['....3.......3....','...343.....343...','..34g43...34g43..','..34gg43..34gg3..','..3333332233333..','...2333333333322.','..22.........222.','.22...........22.','.2.............2.','.2.............2.','.22..............','1333.............','3444g............','34gGg4...........','34ggg4...........','3444g3...........','.3333............']},
    beret:{x:-3,y:-4,clip:3,c:{1:'#5c2136',2:'#8f3350',3:'#c04f6c',4:'#e58797'},map:['..........22........','.......3333333......','....33344444333333..','..333444444433333332','.33344444433333333322','.2333333333333333322.','.22233333333333322211','..1222222222222221...','....111111111111.....']},
    halo:{x:2,y:-8,float:1,c:{1:'#e0a02e',2:'#ffd45e',3:'#fff3b0',w:'#ffffff'},map:['...2233332...','.223......22.','23.........22','22.........12','.122.....221.','...1222221...']},
    flowers:{fit:1,x:0,y:0,c:{g:'#2f7f5f',G:'#56b07c',r:'#f08fb5',R:'#ffd5e2',y:'#ffe27a',w:'#ffffff',b:'#8cc4f2',B:'#d9efff'},map:['....G.ww..r......','..r..wyyw.rRr.b..','.rRrgwyywrRyRrbBb','.RyRGgwwgGrRrbByB','grRrg.Gg.GgrGgbBb','.Grg..........Gb.','gG...............']},
    horns:{fit:1,x:0,y:-4,c:{1:'#5a1330',2:'#a3223f',3:'#e0455a',4:'#ff9aa0'},map:['..3...........3..','.34...........43.','.343.........343.','..343.......3432.','..2333.....3332..','...222.....222...']},
    foxmask:{x:1,y:2,c:{1:'#b9b4c9',2:'#e3dfec',3:'#ffffff',r:'#d9304f',R:'#8f1f38',y:'#f0bd48',k:'#2b2233'},map:['3.....3..','3r3.3r3..','3rr3rr3..','333r333..','3r3r3r3..','3kk3kk3y.','r33333r..','.rr3rr...','..3k3....','..232....','...y.....','..yRy....']},
  };
  // ---- faces: drawn under the fringe, from the eyes' corner (the pupils are columns 1 and 4, rows 0 to 2)
  const faces={
    glasses:{x:-5,y:-1,c:{k:'#8a3048',l:'#ffffff'},map:['..kkkkkkkkk','....kl.kl.k','....k..k..k','....k..k..k','.....kk..k.']},
    shades:{x:-5,y:0,hide:1,c:{k:'#16182a',l:'#5c79c9',L:'#b9d2ff'},map:['kkkkkkkkkkk','....kLlkLlk','.....kk.kk.']},
    hearts:{x:-5,y:0,hide:1,c:{k:'#a8315c',r:'#ff3f72',w:'#ffd5e2'},map:['kkkkw.rkw.r','....rrr.rrr','.....r...r.']}, // hide: the pupils are behind the lenses
    stars:{x:-3,y:1,c:{y:'#ffc21f',h:'#fff3b0'},map:['.y.','yhy','.y.']},
  };

  // ---- things worn on the back: each gets the drawing tools and plots itself behind the body
  // one feather: its own soft lower edge keeps it apart from the next, so white wings stay clean
  const feather=(o,a,len,w,c)=>scan(o[0]-len-2,o[1]-len-2,o[0]+len+2,o[1]+len+2,(x,y)=>{
    const dx=x-o[0],dy=y-o[1],t=dx*Math.cos(a*rad)+dy*Math.sin(a*rad),d=-dx*Math.sin(a*rad)+dy*Math.cos(a*rad);if(t<0||t>len)return null;
    const u=t/len,h=w/2*(u<.7?.55+u*.64:Math.sqrt(Math.max(0,1-((u-.7)/.3)**2)));return Math.abs(d)<=h?c[d<-h+1&&u>.3?2:u>.8?0:1]:null});
  const backs={
    angel(K){const s=lag(K.P)*3,o=[10+K.bx,22+K.by],c=['#ffdbe8','#ffffff','#b4c3e6'],layer=l=>{const m=new Map();for(const q of l.flat())m.set(q[0]+','+q[1],q);return[...m.values()]};
      K.part(layer([...[[142,8],[164,11.5],[-174,13.5],[-153,16],[-132,18]].map(([a,l])=>feather(o,a-s*(l/14),l,5.6,c)),...[[160,6],[-168,8],[-140,9.5]].map(([a,l])=>feather(o,a-s*.5,l,5,['#ffffff','#ffffff','#cfdaf2']))]),1)},
    devil(K){const s=-lag(K.P)*3.2,o=[10+K.bx,22+K.by];
      const wing=(o,s,c)=>{const ring=[[0,-1],[-4,-8],[-6,-15],[-10,-12.5],[-13,-11],[-10.4,-6],[-12.4,-.5],[-8.6,-1.2],[-7,4.5],[-3.6,1.2],[-.5,3]],w=turn(ring,o,s),b=turn([[-13,-11],[-12.4,-.5],[-7,4.5]],o,s),[k,top]=turn([[-5,-11],[-6,-17]],o,s);
        K.part(poly(w,(x,y)=>c[(x-o[0])*.6+(y-o[1])<-11?3:2]),1);
        for(const e of b)K.part(K.limb(k,e,1,[c[1],c[1],c[1],c[1]]));K.part(K.limb(o,k,2,[c[0],c[1],c[4],c[4]]));K.part(K.limb(k,top,1.4,[c[4],c[4],c[4],c[4]]))};
      wing(o,s,['#33163f','#5a1f52','#a83a78','#d9609a','#7d3a86'])},
    butterfly(K){const s=-lag(K.P)*3,o=[10+K.bx,22+K.by];
      const lobe=(a,len,w,c,dots)=>{a+=s;K.part(scan(o[0]-20,o[1]-20,o[0]+6,o[1]+18,(x,y)=>{const dx=x-o[0],dy=y-o[1],t=(dx*Math.cos(a*rad)+dy*Math.sin(a*rad))/len,d=(-dx*Math.sin(a*rad)+dy*Math.cos(a*rad));if(t<0||t>1)return null;
        const h=w/2*Math.pow(Math.sin(Math.PI*Math.pow(t,.62*1.35)),.7),q=Math.abs(d)/h;if(q>1)return null;const e=Math.min(h-Math.abs(d),(1-t)*len);
        if(e<1.3&&t>.25)return c[0];for(const[T,D]of dots)if(Math.hypot((t-T)*len,d-D)<1.05)return'#ffffff';return c[t<.35?3:t<.68?2:1]}),1)};
      lobe(134,13,9,['#4a2a86','#e07ac0','#f7a8d4','#ffe0f0'],[[.7,0]]);
      lobe(-134,19,13,['#3a2a86','#4f8fe8','#6fcaf5','#d4f7ff'],[[.72,-2.4],[.76,2]])},
    cattail(K){const c=K.hair,l=lag(K.P),p=[[11,30],[7,32],[3,31],[1,27],[2,23],[0,20]].map(([x,y],i)=>[x+K.bx-l*i*.28,y+K.by-Math.max(0,l)*i*.16]);
      const all=[];for(let i=0;i<5;i++)all.push(...K.limb(p[i],p[i+1],3.1,c));K.part(all,1)},
    foxtail(K){const l=lag(K.P),c=['#24305f','#3f69b0','#5f8fd6','#a6cdf5'],w=['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],o=[12+K.bx,30+K.by],p=[[0,0],[-4,2],[-8,1],[-11,-3],[-12,-8],[-10,-13]],r=[2,4,6.5,8,6.5,2];
      const px=new Map();for(let i=0;i<5;i++)for(let t=0;t<1;t+=.1){const u=i+t,X=o[0]+p[i][0]+(p[i+1][0]-p[i][0])*t-l*u*.22,Y=o[1]+p[i][1]+(p[i+1][1]-p[i][1])*t-Math.max(0,l)*u*.14,h=(r[i]+(r[i+1]-r[i])*t)/2;
        for(const[x,y,q]of scan(X-h-1,Y-h-1,X+h+1,Y+h+1,(x,y)=>Math.hypot(x-X,y-Y)<=h?(u>3.1+((x+y)%3?0:.5)?w:c)[x-X+(y-Y)*.6<-h*.35?3:x-X+(y-Y)*.6>h*.6?1:2]:null))px.set(x+','+y,[x,y,q])}
      K.part([...px.values()],1)},
    backpack(K){const c={1:'#1d5a5e',2:'#2f8a88',3:'#55bdb2',4:'#a5ecdd',w:'#fff6e2',b:'#bf8a55',B:'#8a5a36',k:'#2b2233',y:'#ffe27a'},j=K.P.cape>2?-1:0;
      K.part(put(['...333333','..3444333','.34433332','.34333332','.33222222','.3333y332','.34333322','.34333322','.33333322','..2222221'],c,2+K.bx,20+K.by),1);
      K.part(put(['b.b','bbb','kwk','bBb','b.b'],c,1+K.bx+j,27+K.by-Math.max(0,round(K.P.cape/3))),1)},
  };

  // ---- clothes. Digits use the top's own colours, letters come from c
  const tops={
    sailor:['..2333332.','.233444332','.233444332','.123344332','.123343322','..1233322.','..1223322.','..1233322.'],
    baggy:['..2333332.','.233443332','.233443332','.233443332','.233433322','.223333322','.223333222','.233333322','.122222221','..1111111.'],
    suit:['..2333332.','.233443332','.233443332','.123343332','.123343322','.123333322','.123333222','.123343322','.123343322','.122332221'],
    onesie:['..2333332.','.2333bbb32','.2333bbbb2','.2333bbbbb','.2333bbbbb','.2333bbbbb','.2333bbbbb','.2333bbbb2','.2233bbb32','.22333332.','..222222..'],
  };
  const shoes={ // rows 0-2 in the sock or trouser colours, 3-4 in the shoe's
    near:['..2332..','..2332..','..2332..','.s23344.','.s11111s'],far:['.221.','.221.','.221.','.23344','.11111'],
  };
  const outfits={
    sailor:{top:'sailor',topC:'white',legs:'black',skirt:'navy',upper:'black',shoe:'loafer',collar:'sailor',tint:['skirt']},
    gakuran:{top:'suit',topC:'black',legs:'black',upper:'black',shoe:'sneaker',collar:'stand',tint:['topC','legs','upper']},
    hoodie:{top:'baggy',topC:'lilac',legs:'denim',upper:'denim',shoe:'sneaker',collar:'hood',sleeve:5},
    jersey:{top:'suit',topC:'jersey',legs:'jersey',upper:'jersey',shoe:'sneaker',collar:'zip',stripe:'#ffffff',tint:['topC','legs','upper']},
    kimono:{top:'suit',topC:'kimono',legs:'hakama',skirt:'hakama',skirtLen:7,upper:'white',shoe:'loafer',collar:'cross',wide:1},
    dino:{top:'onesie',topC:'dino',c:{b:'#fff0b8'},legs:'dino',upper:'dino',shoe:'dino',hood:'dino',sleeve:4.8,tail:'dino'},
    shiba:{top:'onesie',topC:'shiba',c:{b:'#fff6e2'},legs:'shiba',upper:'shiba',shoe:'cream',hood:'shiba',sleeve:4.8,tail:'shiba'},
  };
  // a skirt opens with the feet, so the legs never poke through it
  function skirt(K,W){
    const{P,bx,by}=K,c=R(W.skirt),n=W.skirtLen||5,y0=27+by,L0=12+bx,R0=20+bx,sway=lag(P)*.3;
    const L1=Math.min(10+bx*.6,10+P.near[0])-Math.max(0,sway)*.6,R1=Math.max(21.5+bx*.6,22+P.far[0]*.85)-Math.max(0,sway)*.3,o=[];
    for(let j=0;j<=n;j++){const u=j/n,l=round(L0+(L1-L0)*u),r=round(R0+(R1-R0)*u);
      for(let x=l;x<=r;x++){const q=(x-l)/(r-l||1)*5,f=q-Math.floor(q);o.push([x,y0+j,j===0?c[1]:c[f<.3?(q<3?3:2):f<.72?(q<4?2:1):0]])}}
    K.part(o,1);
  }
  function collar(K,W){
    const{part,bx,by}=K,at=(m,c,x,y)=>part(put(m,c,x+bx,y+by));
    if(W.collar==='sailor'){at(['.nnnnnnn.','nNNNnnnnn','nwwwwnwwn','.nnnnrnn.','.....rr..','....rRrr.','....r..r.'],{n:R(W.skirt)[1],N:R(W.skirt)[2],w:'#ffffff',r:'#d9304f',R:'#ff7d8c'},11,18)}
    if(W.collar==='stand'){at(['.4333332.','.3333ww2.'],{2:R(W.topC)[1],3:R(W.topC)[2],4:R(W.topC)[3],w:'#ffffff'},11,18);part([[18,21],[18,23],[18,25],[18,27]].map(([x,y])=>[x+bx,y+by,'#f0bd48']))}
    if(W.collar==='hood'){at(['.3333332..','34433333..','3443322332','.2222w22w.','.....w..w.','.....w....'],{2:'#9a85cc',3:'#c5b3ee',4:'#e6dcff',w:'#ffffff'},9,18)}
    if(W.collar==='zip'){at(['.www3www.','.4333332.'],{2:R(W.topC)[1],3:R(W.topC)[2],4:R(W.topC)[3],w:'#ffffff'},11,18);part([20,21,22,23,24,25,26,27].map(y=>[18+bx,y+by,y%2?'#ffffff':'#c3cad9']))}
    if(W.collar==='cross'){at(['.wwwwwww.','.ww.ww.w.','...w.ww..','.....w...'],{w:'#ffffff'},11,18);part(put(['yyyyyyyyy','YYYYYYYYY'],{y:'#f0bd48',Y:'#c08428'},12+bx,25+by));for(const[x,y]of[[12,22],[19,23]])part(put(['.w.','wyw','.w.'],{w:'#ffd5e2',y:'#ffe27a'},x-1+bx,y+by))}
  }
  // the hood of a onesie: hair shows only through its opening
  const OPEN=(K,x,y)=>((x-(19.2+K.hx))/5)**2+((y-(12+K.hy))/4.9)**2<1;
  function hood(K,W){
    const c=R(W.topC),{hx,hy,part}=K,rim=W.c.b,cx=14.8+hx,cy=10+hy,dino=W.hood==='dino';
    if(dino)for(const[x,y]of[[12,-1],[6,2],[3,8],[4,14]])part(poly([[x+hx-2.6,y+hy+1.6],[x+hx+(x>8?-1:-3),y+hy-3+(x<5?2:0)],[x+hx+3.5,y+hy+1],[x+hx+2,y+hy+4]],(X,Y)=>X+Y<x+y+hx+hy-1?'#ffd27a':'#f59a4a'),1);
    else{part(poly([[16,3],[19,-4],[23,4]].map(([x,y])=>[x+hx,y+hy]),()=>c[1]),1);part(poly([[6,5],[8.5,-4.5],[15,2.5]].map(([x,y])=>[x+hx,y+hy]),(x,y)=>x-hx>8.6&&x-hx<11.5&&y-hy>-1?'#fff6e2':c[2]),1)}
    part(scan(4+hx,0+hy,26+hx,20+hy,(x,y)=>{if(OPEN(K,x,y))return null;const a=(x-cx)/10,b=(y-cy)/9.3;if(a*a+b*b>1)return null;
      if(((x-(19.2+hx))/6.1)**2+((y-(12+hy))/6)**2<1)return rim;const q=a*.6+b;return c[q<-.72?3:q<.35?2:q<.78?1:0]}),1);
    if(dino)part([[15,2,'#ffffff'],[16,2,'#2b2233'],[15,3,'#ffffff'],[16,3,'#2b2233'],[20,3,'#ffffff'],[21,3,'#2b2233'],[9,9,c[1]],[10,13,c[1]],[8,12,c[3]]].map(([x,y,q])=>[x+hx,y+hy,q]));
    else part([[14,4,'#2b2233'],[14,5,'#2b2233'],[20,4,'#2b2233'],[20,5,'#2b2233'],[17,5,'#2b2233'],[18,5,'#2b2233'],[14,2,rim],[20,2,rim]].map(([x,y,q])=>[x+hx,y+hy,q]));
  }
  function tail(K,W){
    const c=R(W.topC),l=lag(K.P),{bx,by}=K;
    if(W.tail==='dino'){const p=[[12,30],[7,33],[3,34],[0,33]].map(([x,y],i)=>[x+bx-l*i*.3,y+by-Math.max(0,l)*i*.4-(by>0?by*i/3:0)]);
      for(const i of[0,1,2])K.part(poly([[-1,-6],[-2.6,-1],[2.4,-1]].map(([x,y])=>[p[i][0]-2+x,p[i][1]+y+i]),()=>'#f59a4a'));
      K.part([0,1,2].flatMap(i=>K.limb(p[i],p[i+1],6-i*1.6,c)),1)}
    else{const o=[8+bx-l*.4,27+by-Math.max(0,l)*.4];K.part(scan(o[0]-6,o[1]-6,o[0]+5,o[1]+5,(x,y)=>{const d=Math.hypot(x-o[0],y-o[1]);return d>4.6?null:d<1.7?'#fff6e2':d<2.8&&x+y>o[0]+o[1]-1?c[1]:c[x+y<o[0]+o[1]-2?3:2]}),1)}
  }
  // wide sleeves hang from the forearm and trail behind it
  const sleeve=(K,W,elbow,hand)=>{const s=lag(K.P)*.5,c=R(W.topC),e=elbow,h=hand,d=h[0]<e[0]?-1:1; // d: the arm is swung back
    K.part(poly([[e[0]-2.5*d,e[1]-1.5],[h[0]-d,h[1]-2],[h[0]-s,h[1]+5],[h[0]-4*d-s,h[1]+7],[e[0]-3*d-s,e[1]+5]],(x,y)=>y>h[1]+4-(x<h[0]-3?0:1)?'#ffd5e2':c[x<e[0]?3:(x+y)%5===0?3:2]),1)};
  // clothes colours the student can choose (look.tint, js/hero-view.js): they repaint the layers a free outfit lists in tint
  const tints={
    red:['#6e1a26','#a82a36','#d9484a','#f7867a'],orange:['#7a3412','#b95a1c','#e8842e','#ffb86a'],yellow:['#8a6414','#c9961e','#f0c63c','#fff08a'],
    green:['#1d5a34','#2e8a46','#4fb85c','#94e08a'],teal:['#0f4f55','#177f82','#2bb0a8','#7ce3d4'],blue:['#22406e','#2f64a6','#4b8fd6','#8cc4f2'],
    navy:['#1c2442','#2b3763','#405188','#6f83ba'],purple:['#3c2a66','#5b4096','#8060c2','#b194e6'],pink:['#a8476f','#d9739b','#f6a5c1','#ffd5e2'],
    black:['#14151f','#232532','#373a4c','#5c6179'],white:['#8c93ab','#bcc5d8','#e6ecf5','#ffffff'],
  };
  return{R,TOP,hats,faces,backs,tops,shoes,outfits,tints,skirt,collar,hood,OPEN,tail,sleeve,put};
})();
if(typeof module!=='undefined')module.exports={WARDROBE,WD_C};
