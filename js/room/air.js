'use strict';
// rooms, the ten worlds: the air of a room that has enough things from one world in it (HOME_MORE.air), and new colours for things (HOME_MORE.dye).
{
  const rnd=(a,b)=>SquareArt.rand(a,b,77),sin=Math.sin,R=Math.round,PI=Math.PI;
  const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k])),each=(rows,...cs)=>cs.map(c=>pic(rows,c));
  const HEART=['.a.a.','abbba','bbbbb','.bbb.','..b..'],STAR=['..a..','..a..','aaaaa','.aaa.','.a.a.'],NOTE=['..aaa','..a.a','..a.a','aaa.a','aaaaa'],TWINKLE=['..b..','..a..','bawab','..a..','..b..'],DOT=['.a.','awa','.a.'],
    FLAKE=['a.a.a','.awa.','awwwa','.awa.','a.a.a'],PETAL=['.aa.','abba','bbb.','.b..'],LEAF=['..aab','.aabb','aabb.','bbb..','b....'],BLOCK=['aaab','awab','aaab','bbbb'],
    WISP=['..aaa..','.awwwa.','.wkwkw.','.wwwww.','.wwwww.','.w.w.w.'],CLOUD=['.....aaa......','...aawwwaa....','.aawwwwwwwaaa.','awwwwwwwwwwwwa','bbwwwwwwwwwwbb','..bbbbbbbbbb..'],SWEET=['a.bbb.a','aabwbaa','aabbbaa','a.bbb.a'];
  // n bits in the air, how they move, how many ticks (1/20 s) one takes from end to end, how clear they are; back: light behind them (ray: the colours of its rays, gold when left out)
  const AIR={
    cafe:{way:'rise',n:9,t:260,a:.9,pics:[...each(HEART,{a:'#ffd3df',b:'#ff8fb0'},{a:'#fff3d0',b:'#ffc86a'}),...each(SWEET,{a:'#8fe0c4',b:'#ff8fa6',w:'#ffffff'},{a:'#ffcf5a',b:'#c98ae8',w:'#ffffff'}),pic(DOT,{a:'#fff1d8',w:'#ffffff'})]},
    haunt:{way:'float',n:8,t:300,a:.6,pics:[...each(WISP,{a:'#cfc4ff',w:'#f4f0ff',k:'#3c2a66'}),...each(DOT,{a:'#9af05a',w:'#eaffd0'},{a:'#ff9a3a',w:'#fff0c0'}),pic(WISP,{a:'#a8f0d8',w:'#eafff8',k:'#1f4a4a'})]},
    dino:{way:'fall',n:11,t:230,a:.95,pics:[...each(LEAF,{a:'#8fd45a',b:'#3f8a48'},{a:'#c8e87a',b:'#6aa83c'},{a:'#5cc0a0',b:'#2a7a68'}),pic(DOT,{a:'#ff9a3a',w:'#ffe27a'})]},
    game:{way:'rise',n:14,t:170,a:.95,pics:[...each(BLOCK,{a:'#3fe6ff',b:'#1a8ac0',w:'#ffffff'},{a:'#ff4fa0',b:'#a82a78',w:'#ffd0e6'},{a:'#ffd93a',b:'#c88a1a',w:'#fffbd0'},{a:'#9af05a',b:'#3f9a3c',w:'#eaffd0'})]},
    shrine:{way:'fall',n:15,t:250,a:.95,pics:[...each(PETAL,{a:'#ffd9e6',b:'#ff9fc0'},{a:'#ffffff',b:'#ffc0d6'},{a:'#ffd3df',b:'#f27a9e'}),pic(DOT,{a:'#ffd25e',w:'#fff6c8'})]},
    ice:{way:'fall',n:20,t:270,a:.95,pics:[pic(FLAKE,{a:'#bfe6ff',w:'#ffffff'}),pic(DOT,{a:'#dff4ff',w:'#ffffff'}),pic(['a'],{a:'#ffffff'}),pic(['aa','aa'],{a:'#f0faff'})]},
    stage:{way:'rise',n:8,t:200,a:.95,back:'beams',pics:[...each(NOTE,{a:'#ff7ad8'},{a:'#6ae0ff'},{a:'#ffe05a'},{a:'#b58aff'}),pic(STAR,{a:'#fff0a0'})]},
    fairy:{way:'float',n:16,t:240,a:.95,blink:1,pics:[...each(DOT,{a:'#d8ff7a',w:'#ffffe8'},{a:'#ffb8e8',w:'#ffffff'},{a:'#b8f0ff',w:'#ffffff'}),pic(TWINKLE,{a:'#eaff9a',b:'#9ad04a',w:'#ffffff'})]},
    sky:{way:'drift',n:5,t:620,a:.8,pics:[pic(CLOUD,{a:'#e6f0ff',w:'#ffffff',b:'#c4d6f2'}),pic(CLOUD.slice(1),{a:'#f4f8ff',w:'#ffffff',b:'#d4e0f6'})]},
    sun:{way:'fall',n:14,t:240,a:1,blink:1,back:'rays',pics:[pic(TWINKLE,{a:'#fff0a0',b:'#ffc83a',w:'#ffffff'}),pic(DOT,{a:'#ffd25e',w:'#ffffff'}),pic(['.a.','aba','.a.'],{a:'#ffe9a0',b:'#f0b030'})]},
  };
  const airOf=w=>AIR[w]||HOME_MORE.airs[w]; // the fourth collection's are in its own files
  const made=new Map(),canvas=(w,i)=>{const k=w+i;if(!made.has(k))made.set(k,SquareTools.toCanvas(airOf(w).pics[i]));return made.get(k)};
  const wedge=(g,pts,c,a)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
  // drawn over the room: g is W by H, hz the row where the floor starts
  HOME_MORE.air=(g,world,tick,W,H,hz)=>{const A=airOf(world);if(!A)return;
    if(A.back==='beams')for(const[i,c]of[[0,'#ff4fd0'],[1,'#4fc8ff'],[2,'#ffe05a'],[3,'#9a6aff']]){const x=W*(.14+i*.24),a=sin(tick*.035+i*1.7)*.5,x2=x+a*H;wedge(g,[[x-2,0],[x+2,0],[x2+20,H*.92],[x2-20,H*.92]],c,.1+.03*sin(tick*.09+i))}
    if(A.back==='rays')for(let i=0;i<5;i++){const x=W*(-.1+i*.26)+sin(tick*.012+i)*6;wedge(g,[[x,0],[x+10+i%2*8,0],[x+H*.6+26,H],[x+H*.6-6,H]],A.ray?A.ray[i%A.ray.length]:'#ffe27a',.075+.03*sin(tick*.03+i*1.9))}
    for(let i=0;i<A.n;i++){const c=canvas(world,i%A.pics.length),T=A.t*(.8+rnd(i,1)*.5),n=tick/T+rnd(i,2),k=n%1,lap=Math.floor(n),X=rnd(i*31+lap,3),s=tick*.05+i*2.1;let x,y,a=A.a;
      if(A.way==='drift'){x=-c.width+k*(W+c.width*2);y=hz*(.12+rnd(i,4)*.75)+sin(s*.3)*2}
      else if(A.way==='float'){x=W*rnd(i,5)+sin(s*.4)*18+sin(s*.17)*12;y=H*(.12+rnd(i,6)*.76)+sin(s*.31+1)*10;a*=.35+.65*Math.abs(sin(s*.35))}
      else{x=W*X+sin(s*.6)*7;y=A.way==='fall'?-6+k*(H+8):H+4-k*(H+12);a*=Math.min(1,k*7,(1-k)*7)}
      if(A.blink&&A.way!=='float')a*=.45+.55*Math.abs(sin(s*1.3));
      g.globalAlpha=Math.max(0,a);g.drawImage(c,R(x),R(y))}
    g.globalAlpha=1};

  // ---- new colours. The main colour of a thing turns into the new one and the others come a little of the way, so it still has its lights and darks.
  const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
  const hsl=c=>{const[r,g,b]=rgb(c),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2,s=d?d/(1-Math.abs(2*l-1)):0;return[d?60*(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4):0,s,l]};
  const hex=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return'#'+[f(0),f(8),f(4)].map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('')};
  const turn=(a,b)=>((a-b+540)%360)-180; // the short way from b to a
  // c: the spot of colour on the button
  const DYES=[{c:'conic-gradient(#ff6a7a 0 25%,#ffd43f 0 50%,#6fdc8a 0 75%,#6ab8ff 0)'},{h:345,c:'#ff8fb0'},{h:40,c:'#ffc23f'},{h:142,k:.78,c:'#5fcf7f'},{h:205,c:'#5fb8f5'},{h:268,k:.85,c:'#a87cf0'},{snow:1,c:'#ffffff'},{night:1,c:'#3a3f66'}];
  HOME_MORE.dyes=DYES;
  HOME_MORE.dye=(rows,n)=>{const D=DYES[n];if(!n||!D)return rows;
    const W=Array(36).fill(0),seen=new Map();for(const r of rows)for(const c of r)if(c)seen.set(c,(seen.get(c)||0)+1);
    for(const[c,k]of seen){const[h,s,l]=hsl(c);if(s>.18&&l>.12&&l<.93)W[Math.floor(h/10)%36]+=k*s}
    let best=0,at=0;for(let i=0;i<36;i++){const v=W[i]+(W[(i+1)%36]+W[(i+35)%36])*.6;if(v>best){best=v;at=i}}const base=at*10+5;
    const map=new Map();for(const c of seen.keys()){let[h,s,l]=hsl(c);
      if(D.snow){s*=.24;l=l<.14?l:Math.min(1,.2+l*.86);h=215+turn(h,base)*.12}
      else if(D.night){s=s*.45+.06;l=l*.62+.02;h=235+turn(h,base)*.15}
      else if(s<.14)s*=1;else{const d=turn(h,base);h=D.h+d*.3;s*=D.k||1;if(D.h===40)l=Math.min(.95,l*1.04)}
      map.set(c,hex((h+720)%360,Math.min(1,s),l))}
    return rows.map(r=>r.map(c=>c?map.get(c):c))};
}
