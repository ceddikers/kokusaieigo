'use strict';
// free pieces for character creation (names in js/unlocks.js)
// Hats and faces in the format of js/wardrobe.js (hats from the hair's corner, faces from the eyes' corner),
// backs drawn like js/wear/backs2.js, weapons through HERO_ARMS like js/wear/weapons.js.
(()=>{
  Object.assign(WARDROBE.hats,{
    // a blue baseball cap, peak forward, a yellow star on the front panel
    cap:{x:0,y:-2,clip:3,c:{1:'#14245a',2:'#213d94',3:'#3361cc',4:'#6f9cf0',y:'#ffd23f',Y:'#fff3a0',k:'#0b1433'},map:[
      '.....233332.........',
      '...2344444y3........',
      '..234444yyYyy.......',
      '.23444443yyy32......',
      '.23443333y3y332.....',
      '.23333333333333344444',
      '..111111111111kkkkk1.']},
    // a soft white bucket hat: a low crown with a black band, the brim sloping down all round
    bucket:{x:-2,y:-4,clip:3,c:{1:'#7d8399',2:'#b4bacb',3:'#e4e8f0',4:'#ffffff',b:'#1c1d28',B:'#3b3d49'},map:[
      '........2333332.....',
      '.......234444332....',
      '.......234443332....',
      '.......BBBBBBBbb....',
      '.....23444444333332.',
      '..234444443333333332',
      '.2333333333333333322',
      '.112............211.']},
    // a padded Alice band (kachūsha) over the crown of the head, down behind the ear
    headband:{fit:1,x:2,y:-2,c:{1:'#7a1838',2:'#c02c58',3:'#ef5a82',4:'#ffa6c0',w:'#ffffff'},map:[
      '......3..3',
      '.....343343',
      '.....24ww43',
      '....2434432',
      '....243.22.',
      '...243.....',
      '...232.....',
      '..232......',
      '..232......',
      '..22.......']},
    // two little star hairpins clipped on the fringe: a gold one and a pink one
    starclips:{fit:1,x:7,y:-1,c:{y:'#ffc21f',Y:'#fff3a0',o:'#c07a12',p:'#ff5fa2',P:'#ffd0e4',d:'#b8326a'},map:[
      '..y......',
      'yyYyy....',
      '.yyy..p..',
      '.o.oppPpp',
      '.....ppp.',
      '.....d.d.']},
    // a red bandana with a white print, knotted at the back with the ends hanging down
    bandana:{x:-3,y:0,clip:4,c:{1:'#6a1222',2:'#a82234',3:'#d93a48',4:'#ff7a72',w:'#ffffff',W:'#ffc2bd',k:'#7a1626',K:'#c0303e'},map:[
      '......234w4433.......',
      '....2344W4444W332....',
      '...234w4443w333332...',
      '..2W44433W33333W332..',
      '.k22w22w22w22w22w222.',
      'kKKk.................',
      'k3.k3................',
      'k3..k3...............',
      '.1...1...............']},
  });
  Object.assign(WARDROBE.faces,{
    // a sprinkle of freckles over the cheek and the nose
    freckles:{x:-3,y:2,c:{f:'#8e4227'},map:[
      '.f....f.f',
      'f.f......',
      '.f.......']},
    // round wire glasses in thin gold, a glint on each lens
    round:{x:-5,y:-1,c:{k:'#a8701e',l:'#ffffff'},map:[
      '.....kkk.kk.',
      'kkkkkl..k.lk',
      '....k...k..k',
      '....k...k..k',
      '.....kkk.kk.']},
    // a white pleated face mask over the nose and mouth, its loop round the ear
    mask:{x:-4,y:2,c:{g:'#bcc5d8',w:'#ffffff',m:'#e6ecf5',s:'#aab3c8'},map:[
      '.gg......ww.',
      'g..gwwwwwwww',
      '...mssssssm.',
      '....mmmmmm..']},
    // a shiny pink star sticker on the cheek
    sticker:{x:-4,y:0,c:{p:'#ff4f98',P:'#ffd0e4',d:'#d0307a'},map:[
      '..p..',
      'pPPpd',
      '.ppd.',
      '.p.d.']},
  });

  // ---- backs, drawn behind the body from the pose like js/wear/backs2.js
  const rad=Math.PI/180,round=Math.round,put=WARDROBE.put;
  const scan=(x0,y0,x1,y1,f)=>{const o=[];for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return o};
  const lag=P=>Math.max(-4,Math.min(7,P.cape));
  const layer=l=>{const m=new Map();for(const q of l.flat())m.set(q[0]+','+q[1],q);return[...m.values()]};
  const along=(o,a,len,w,f)=>scan(o[0]-len-w-1,o[1]-len-w-1,o[0]+len+w+1,o[1]+len+w+1,(x,y)=>{const dx=x-o[0],dy=y-o[1],c=Math.cos(a*rad),s=Math.sin(a*rad);return f(dx*c+dy*s,-dx*s+dy*c)});
  const tick=K=>round(K.P.cape*3+K.by*2+K.bx+K.P.near[0]+K.P.far[1]*2+K.P.hand[1]+(K.P.face==='blink'?1:0));
  const cyc=(n,m)=>(n%m+m)%m;

  Object.assign(WARDROBE.backs,{
    // the randoseru: a stiff red leather school bag, its flap over the top and down the back to a gold clasp,
    // and a little star charm on the side that swings
    randoseru(K){const{bx,by}=K,l=lag(K.P),c={1:'#5a0c1a',2:'#9a1a2c',3:'#d0303e',4:'#ff6f68',s:'#e86a6a',y:'#f0bd48',Y:'#fff0a0',k:'#2b2233'};
      K.part(put([
        '..344443..',
        '.34433332.',
        '344322222k',
        '3432s2222k',
        '3432222221',
        '3432s22221',
        '3432222221',
        '3432s22221',
        '3y32222221',
        'yYy2s22221',
        '3y32222221',
        '.32211111.'],c,1+bx,19+by),1);
      const sw=Math.max(-2,Math.min(2,round(-l*.4))),r=[8+bx,22+by],q=[r[0]+sw,r[1]+3];
      K.part([[r[0],r[1]+1,'#c6d3e6'],[r[0]+round(sw/2),r[1]+2,'#c6d3e6'],...put(['.y.','yYy','y.y'],{y:'#ffd23f',Y:'#fff6c0'},q[0]-1,q[1])],1)},

    // a long knitted scarf: wound round the neck, its two striped ends trail behind and flutter
    scarf(K){const{bx,by}=K,l=lag(K.P),t=tick(K),m=['#7a4a0c','#b87a18','#e8a82c','#ffd66a'],w=['#a89a80','#e0d4bc','#fff6e2','#ffffff'];
      const ends=[[12.5,-4.6],[10,-2]].map(([n,o],i)=>{const p=[[11+bx,19+by]];for(let j=1;j<=4;j++){const k=j/4,f=Math.sin(j*1.3+t*.9+i*2)*(.3+Math.max(0,l)*.15)*k;
        p.push([11+bx+o*k*k-l*n*k*k*.17+f,19+by+n*k*(1-Math.max(0,l)*.1)+f*2-Math.max(0,-by)*k*.25])}return p});
      ends.forEach((p,i)=>{const segs=[];let u=0;for(let j=0;j<4;j++){const a=p[j],b=p[j+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);
          for(let s=0;s<L;s+=1.6){const k0=s/L,k1=Math.min(1,(s+1.6)/L),A=[a[0]+(b[0]-a[0])*k0,a[1]+(b[1]-a[1])*k0],B=[a[0]+(b[0]-a[0])*k1,a[1]+(b[1]-a[1])*k1];
            segs.push(K.limb(A,B,3.4-i*.3,cyc(Math.floor((u+s)/2.2),4)===3?w:m))}u+=L}
        // the fringe at the end
        const e=p[4],d=p[3],ux=(e[0]-d[0]),uy=(e[1]-d[1]),n=Math.hypot(ux,uy)||1;
        for(const k of[-1,0,1])segs.push([[round(e[0]+ux/n*1.6-uy/n*k),round(e[1]+uy/n*1.6+ux/n*k),m[1]],[round(e[0]+ux/n*2.6-uy/n*k),round(e[1]+uy/n*2.6+ux/n*k),m[2]]]);
        K.part(layer(segs),1)});
      K.part(put(['..2333332..','.234443332.','23443333332','.2222222221'].map(r=>r),{1:m[0],2:m[1],3:m[2],4:m[3]},11+bx,17+by),1)},

    // a canvas tote bag with a red apple print, hanging from the shoulder and swinging back
    tote(K){const{bx,by}=K,l=lag(K.P),dx=round(-l*.5),dy=round(-Math.max(0,l)*.3+Math.max(0,-by)*.3),x=3+bx+dx,y=24+by+dy,c={1:'#8a6a4c',2:'#bf9c74',3:'#e8d2ac',4:'#fff6e2',r:'#d9304f',R:'#ff8a8a',g:'#3f9a4a'};
      K.part(K.limb([x+6,y],[12+bx,19+by],1.5,['#8a6a4c','#8a6a4c','#bf9c74','#d9bf96']));
      K.part(put([
        '34444443',
        '3444g332',
        '343rg332',
        '34rRr332',
        '34rrr332',
        '343r3332',
        '33333322',
        '22222221'],c,x,y),1);
      K.part(K.limb([x+1,y],[12+bx,19+by],1.5,['#a88560','#a88560','#d9bf96','#f4e0bd']))},

    // a skateboard on the back: a sunset deck with kicked-up ends, silver trucks and mint wheels
    skateboard(K){const{bx,by}=K,l=lag(K.P),a=-117+l*1.5,o=[10+bx,34+by],L=23,band=['#4a2f9c','#8a3fb0','#d04a8c','#ff7a59','#ffc35a'],wh=['#1f8f78','#5ff0c8','#c8fff0'];
      const deck=along(o,a,L,4,(u,v)=>{if(u<0||u>L)return null;const e=Math.min(u,L-u),h=e<3?3*Math.sqrt(Math.max(0,1-((3-e)/3)**2))+.2:3;if(Math.abs(v)>h)return null;
        if(h-Math.abs(v)<.9)return v<0?'#2b2233':'#14151f';
        const k=Math.min(4,Math.max(0,Math.floor(u/L*5)));if(Math.abs(u-L*.55+v*1.2)<.7)return'#ffffff';return v<-.8?band[Math.min(4,k+1)]:band[k]});
      const wheels=[5.5,L-5.5].flatMap(u=>along(o,a,L,6,(U,V)=>{if(Math.abs(U-u)<1.2&&V<-2.6&&V>-4)return'#c6d3e6';const r=Math.hypot(U-u,V+5);return r<1.8?wh[r<.7?2:U-u<0?1:0]:null}));
      K.part(wheels,1);K.part(deck,1);
      K.part(K.limb([8+bx,19+by],[12+bx,21+by],1.6,['#14151f','#2b2d3c','#4a4d63','#4a4d63']))},
  });

  // ---- weapons through HERO_ARMS, plotted along the arm like js/wear/weapons.js:
  // t runs from the hand towards the tip, d across it (d<0 is the lit, upper side when held up)
  const abs=Math.abs,hyp=Math.hypot;
  const plot=(f,n=2)=>({part,hand,ux,uy})=>{
    const L=Array.from({length:n},()=>[]),hx=round(hand[0]),hy=round(hand[1]);
    for(let y=-27;y<=27;y++)for(let x=-27;x<=27;x++){const q=f(x*ux+y*uy,-x*uy+y*ux);if(q)L[q[0]].push([hx+x,hy+y,q[1]])}
    for(const l of L)if(l.length)part(l,1);
  };
  const arms={
    // a giant pencil: pink eraser, a ribbed silver ferrule, a yellow hexagonal body, a sharpened wooden tip and graphite point
    pencil:{sweep:['#ffffff','#fff3a0','#ffc21f'],draw:plot((t,d)=>{
      const w=1.9;
      if(t>=-6.2&&t<-3.6&&abs(d)<=w){if(t<-5.4&&abs(d)>1.3)return null;return[0,d<-.6?'#ffc2d4':d<.8?'#ff8fae':'#d9607f']} // eraser
      if(t>=-3.6&&t<-1.2&&abs(d)<=w+.2)return[0,round(t*1.6)%2?(d<0?'#e6ecf5':'#979fb5'):(d<0?'#c6d3e6':'#6f778e')]; // ferrule
      if(t>=-1.2&&t<13.5&&abs(d)<=w){const e=t>12.2&&abs(d)>.7&&round(t*2)%2;if(e)return[1,'#e8c48c'];return[1,d<-.7?'#ffe066':d<.7?'#ffc21f':'#d98a12']} // body: three faces
      if(t>=13.5&&t<=20){const h=w*(20-t)/6.5;if(abs(d)>h+.2)return null;if(t>18)return[1,t>19.3?'#5c6179':'#373a4c'];return[1,d<-.3?'#ffe8c0':'#e8c48c']}
    })},
    // a clear vinyl umbrella from the convenience store, rolled up: a white J handle, a misty see-through canopy with a strap, a steel tip
    umbrella:{sweep:['#ffffff','#e6f6ff','#9fd0f0'],draw:plot((t,d)=>{
      // a white plastic J handle: straight under the hand, then a hook curling round
      if(t<-.5){if(t>=-4.6&&abs(d)<=.95)return[0,d<-.2?'#ffffff':'#c6d0de'];const r=hyp(t+4.6,d-2.3);if(t<-4.6&&r>=1.35&&r<=3.25)return[0,r<2.3?'#ffffff':'#b4bfcf']}
      if(t>=-.5&&t<3&&abs(d)<=.6)return[0,'#c6d3e6']; // shaft
      // the rolled canopy: misty clear vinyl wound in a spiral, held by a white strap
      if(t>=3&&t<=19.2){const h=t<6?1+(t-3)*.55:2.65-(t-6)*.16;if(abs(d)>h)return null;
        if(t>=9&&t<10.4)return[1,abs(d)<.6&&d<0?'#c6d3e6':'#ffffff'];
        if(abs(d)>h-.75)return[1,d<0?'#bfe0f5':'#6f9cc4'];
        if(((t*.9+d*1.7)%3.4+3.4)%3.4<.8)return[1,'#94bcdc'];
        return[1,d<-.4?'#f4fbff':'#d4eaf7']}
      if(t>19.2&&t<=21.6&&abs(d)<=.6)return[1,t>20.8?'#5a6784':'#8fa0bd']; // the steel tip
    })},
  };
  Object.assign(HERO_ARMS,arms);
  for(const k of Object.keys(arms))if(!HERO_WEAPONS.includes(k))HERO_WEAPONS.push(k);
})();
