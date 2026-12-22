'use strict';
// The show around the class boss: light and dark, a camera that moves, a pause when a blow lands, and effects as big as the picture.
// The boss's own drawings and small effects are in js/raid/KEY.js; this file puts them together with the class (frame) and plays what goes
// on top. It runs on its own clock, 60 pictures a second, and stands still while the fight pauses for a hit.
//   const S=RaidShow.make(canvas); S.boss('orochi'); S.cue('storm',tick) once a tick; S.hit(...), S.struck(...), S.fall(); S.frame(scene,seconds)
// The world is the picture of js/raid-stage.js: 320 wide, the ground at RAID_G. Colours come in fours: [white hot, light, middle, deep].
// Whole-picture flashes are kept soft and never come faster than twice a second, which is safe for eyes that flicker upsets.
const RaidShow=(()=>{
  const W=320,BH=200,G=150,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,u)=>a+(b-a)*u,ez=u=>u*u*(3-2*u),eo=u=>1-(1-u)*(1-u)*(1-u),val=(v,t)=>typeof v==='function'?v(t):v;
  let seed=11;const rnd=()=>{seed=seed*16807%2147483647;return(seed&0xffffff)/0x1000000},rr=(a,b)=>a+(b-a)*rnd(),any=l=>l[Math.floor(rnd()*l.length)];
  const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`,sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const FIRE=['#ffffff','#ffe27a','#ff8a1e','#a82a10'],ICE=['#ffffff','#b4ecff','#3fa4f4','#1a4ab0'],GHOST=['#ffffff','#a4f0ff','#2f86ff','#2a1c96'],GOLD=['#ffffff','#fff0a8','#ffb52e','#9a4c12'],LAVA=['#ffffff','#ffd98a','#ff6424','#8e1a1a'],SNOW=['#ffffff','#e4f0ff','#a9c8f0','#6a8cc8'],
    INK=['#ffd0d8','#ff5b78','#a01c40','#170e22'],GREEN=['#ffffff','#b8ffd8','#3fe0a0','#0e6a58'],VIOLET=['#ffffff','#e2c4ff','#a45cff','#3c1a86'],PAPER=['#fffdf2','#f4e6c4','#cdb489','#7d6648'];

  // ---- pictures made once: a soft light in a colour, a round puff in four steps of falling apart, the dark edge of the picture, ice on its edge
  const lights={},puffs={};let edge=null,ice=null;
  function light(c){if(lights[c])return lights[c];const s=lights[c]=sheet(64,64),q=s.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,rgba(c,1));g.addColorStop(.25,rgba(c,.55));g.addColorStop(.55,rgba(c,.18));g.addColorStop(1,rgba(c,0));q.fillStyle=g;q.fillRect(0,0,64,64);return s}
  function puff(r,C,n){const k=r+C[1]+n;if(puffs[k])return puffs[k];const s=puffs[k]=sheet(r*2+1,r*2+1),q=s.getContext('2d');
    for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,y)/r;if(d>1)continue;const h=fxRand(x*3+y*31,r);if(n&&h<n*.24-(1-d)*.25)continue;const l=(-x-y*1.3)/r+h*.3;q.fillStyle=l>.75?C[0]:l>.05?C[1]:l>-.75?C[2]:C[3];q.fillRect(x+r,y+r,1,1)}return s}

  // ---- what each boss does. name: when its name comes on the screen. A cue is [tick of the move, what happens]. S: the tools below. The ticks are those of js/raid/KEY.js
  const mouthOf={orochi:[205,70],gasha:[129,94],mammoth:[93,34],titan:[176,98],lexicon:[214,84]};
  const BOSS={
    // ---- the eight-headed serpent: ice, and the old sword's gold
    orochi:{name:53,C:ICE,A:GOLD,night:'#030a30',heart:[229,122],
      arrive:[[0,S=>{S.dark(.74,2.7,{i:.6,o:.8});S.cam(258,150,1.34,1.7,{i:.9,o:.5});S.shake(1.2,1.5);S.glow(262,166,t=>30+t*34,ICE[2],.8,1.7,{i:.9,o:.4});S.crack(258,166,9,70,ICE,2.6)}],
        ...[[13,262],[17,238],[21,214],[24,222],[26,240],[31,286],[35,280]].map(([k,x],i)=>[k,S=>{S.column(x,152,13+i,96,ICE,.55);S.burst(x,148,22,ICE,{sp:150,up:190,life:.9});S.smoke(x,150,5,SNOW,{r:9,sp:50,up:40});S.shake(3+i*.4,.25)}]),
        [36,S=>S.quake(258,156,1.1,ICE)],[53,S=>{S.roar(200,66,ICE,1.3);S.cam(214,84,1.2,.75,{i:.12});S.rays(229,122,9,190,GOLD[1],.42,1.1);S.glow(229,122,80,GOLD[2],.8,1)}]],
      // seven heads come down, one after another; the last is as wide as the class
      wave:[[0,S=>{S.dark(.55,2.7,{i:.5,o:.6});S.glow(229,122,60,GOLD[2],.5,2.4,{fl:1})}],
        ...[[20,186],[24,152],[24,136],[28,104],[32,68]].map(([k,x],i)=>[k,S=>{S.column(x-12,168,16,110,ICE,.42);S.ring(x-12,170,6,64,ICE[1],.4);S.burst(x-12,164,20,ICE,{sp:190,up:150});S.shards(x-12,160,5,ICE,{sp:150,up:170});S.shake(3.4,.22);S.glow(x-12,164,70,ICE[2],.8,.35)}]),
        [31,S=>S.cam(74,140,1.3,.9,{i:.3,o:.5})],
        [38,S=>{S.impact(40,162,ICE);S.freeze(4);S.quake(40,166,1.6,ICE);for(let i=0;i<13;i++)S.spike(18+i*16+rr(-4,4),164+(i%3)*11,rr(44,84)*(i%2?.7:1),rr(13,20),rr(-.22,.12),ICE,1.15+rr(0,.3),i*.035)}]],
      // eight breaths, one storm: they meet over the class, and a pillar of it walks through everybody
      storm:[[0,S=>{S.dark(.86,2.9,{i:.45,o:.7});S.glow(229,122,70,GOLD[2],.75,1.3,{fl:1})}],[6,S=>S.suck(229,120,90,40,GOLD,.55)],[9,S=>{S.suck(92,50,150,90,ICE,.95);S.cam(150,84,1.12,.9,{i:.5,o:.2})}],
        [20,S=>{S.shake(2.4,1.3);S.glow(92,50,t=>26+t*46+sin(t*40)*4,'#dff6ff',.95,1.3,{i:.2,o:.15});S.glow(92,50,t=>60+t*90,ICE[2],.7,1.35,{i:.3,o:.2});S.sigil(92,50,34,ICE,1.3,1);S.rays(92,50,12,210,ICE[1],.34,1.3,{sp:1.2});['#ff6a4a','#ffae3c','#8cf0c8','#b868c8','#ff8aa4'].forEach((c,i)=>S.glow(170-i*6,46+i*18,34,c,.6,1.1,{fl:1}))}],
        [28,S=>{const foot=t=>202-t*20*12.4;S.freeze(3);S.flash('#cfeeff',.5,.3);S.shake(6.5,.95);S.beam([92,50],t=>[foot(t),182],11,27,ICE,.88,{i:.04,o:.12});S.cam(100,122,1.14,.95,{i:.1,o:.4});for(let i=0;i<11;i++){const x=200-i*20;S.later(i*1.6,()=>{S.spike(x+rr(-6,6),168+(i%3)*10,rr(46,78),rr(12,18),rr(-.25,.2),ICE,1.1);S.burst(x,172,10,ICE,{sp:170,up:200});S.glow(x,176,60,ICE[1],.7,.35)})}}],
        [45,S=>{S.flash('#dff6ff',.45,.35);S.ring(92,50,10,170,ICE[1],.55,{f:.9,w:7});S.burst(92,50,60,ICE,{sp:260,up:20,g:120,life:1.1});S.shards(92,50,16,ICE,{sp:190,up:40});S.motes(0,0,W,120,50,SNOW,{up:-34,life:1.8})}]],
    },
    // ---- the giant skeleton: the moon turns red, and its fire is blue
    gasha:{name:54,C:GHOST,A:LAVA,night:'#0b0322',heart:[243,94],
      arrive:[[0,S=>{S.dark(.7,2.9,{i:.7,o:.7});S.moon(76,68,47,3);S.motes(180,150,140,10,26,GHOST,{up:46,life:1.6})}],[14,S=>{S.quake(232,152,.9,SNOW);S.column(232,152,18,120,GHOST,.5)}],[24,S=>{S.shake(1.8,1);S.cam(236,110,1.16,1.4,{i:.6})}],[45,S=>S.quake(250,156,1.1,SNOW)],
        [54,S=>{S.freeze(2);S.flash('#a4e8ff',.4,.35);S.rays(243,94,14,230,GHOST[1],.45,1.1);S.glow(243,94,110,GHOST[2],1,1.2);S.ring(243,94,12,170,GHOST[1],.6,{f:.9,w:7});S.burst(243,94,56,GHOST,{sp:230,up:40,g:-60,life:1.1});S.roar(132,92,GHOST,1.2)}]],
      // the hand: all light goes, then it falls out of the sky, and fire comes up where the ground breaks
      crush:[[0,S=>{S.dark(.84,3.1,{i:.7,o:.6});S.moon(76,68,47,3.2);S.glow(243,94,64,GHOST[2],.8,2.9,{fl:1})}],[8,S=>S.suck(104,158,130,60,GHOST,1.2)],[14,S=>S.cam(108,112,1.24,1.7,{i:.9,o:.5})],[25,S=>{S.streaks(Math.PI/2,46,'#d8ccff',.42,{sp:720});S.shake(1.6,.45)}],
        [34,S=>{S.impact(104,164,GHOST);S.freeze(5);S.shake(11,.6);S.crack(104,166,13,118,GHOST,2.1);S.ring(104,166,14,210,'#ffffff',.6,{w:9});S.ring(104,166,8,140,GHOST[1],.75,{w:6});S.burst(104,158,70,GHOST,{sp:300,up:220,life:1.1});S.smoke(104,168,22,SNOW,{r:14,sp:170,up:50,life:1.1});S.glow(104,160,150,GHOST[2],1,.7);
          for(const[x,y,d]of[[30,168,4],[176,170,5],[62,184,7],[146,188,8],[100,158,10],[12,186,11],[198,184,12]])S.later(d,()=>{S.flame(x,y,17,rr(62,96),GHOST,.95);S.glow(x,y-20,56,GHOST[2],.9,.8);S.burst(x,y-6,10,GHOST,{sp:90,up:190,g:60});S.shake(2.4,.16)})}],
        [49,S=>S.motes(10,120,190,60,40,GHOST,{up:60,life:1.5})]],
      // the flood of small blue ones
      flood:[[0,S=>{S.dark(.8,3,{i:.5,o:.7});S.moon(76,68,47,3)}],[2,S=>{S.suck(152,80,150,110,GHOST,1.05);S.glow(152,80,t=>16+t*50,GHOST[2],.95,1.15,{i:.5,o:.1});S.cam(132,104,1.26,1.1,{i:.8,o:.12});S.shake(1.4,1.1)}],
        [24,S=>{S.freeze(3);S.flash('#a4e8ff',.45,.3);S.rays(129,94,12,230,GHOST[1],.4,.8);S.breath([127,96],[-40,176],58,GHOST,1.5);S.shake(5,1.3);S.cam(96,130,1.1,1.3,{i:.1,o:.4})}],
        ...[[30,120,150],[32,70,164],[34,150,176],[36,30,158],[39,96,184]].map(([k,x,y])=>[k,S=>{S.flame(x,y,20,rr(70,100),GHOST,.9);S.glow(x,y-24,70,GHOST[2],.9,.6);S.burst(x,y-10,16,GHOST,{sp:150,up:160,g:80});S.ring(x,y,6,60,GHOST[1],.4)}])],
    },
    // ---- the castle mammoth: gold fire on the wall, the northern lights over it
    mammoth:{name:49,C:FIRE,A:GREEN,night:'#02121e',heart:[252,91],
      arrive:[[0,S=>{S.dark(.6,2.2,{i:.5,o:.8});S.shake(1.2,1)}],[21,S=>{S.quake(250,154,1.3,SNOW);S.glow(252,91,60,FIRE[2],.8,1)}],[36,S=>{S.shake(4,.6);S.smoke(210,80,16,SNOW,{r:11,sp:120,up:40,life:1.1})}],
        [49,S=>{S.aurora(1.9);S.roar(93,34,FIRE,1.3);S.rays(252,91,11,220,FIRE[1],.36,1.2);S.glow(252,91,90,FIRE[2],.9,1.2);S.cam(130,72,1.18,.8,{i:.15})}]],
      stamp:[[0,S=>{S.dark(.62,2.8,{i:.5,o:.6});S.aurora(2.6)}],[8,S=>{S.cam(190,112,1.14,1.1,{i:.7,o:.12});S.suck(200,150,120,40,SNOW,1)}],[26,S=>S.streaks(Math.PI/2,30,'#dff2ff',.25,{sp:700,x0:120})],
        [30,S=>{S.impact(196,152,FIRE);S.freeze(5);S.shake(12,.75);S.crack(194,160,13,150,LAVA,2);S.ring(196,158,16,260,'#ffffff',.62,{w:10});S.ring(196,158,10,170,FIRE[1],.8,{w:6});S.burst(196,152,60,FIRE,{sp:310,up:230,life:1});S.smoke(196,160,20,SNOW,{r:14,sp:180,up:60,life:1.1});S.glow(196,150,150,FIRE[2],1,.6);
          for(let i=0;i<15;i++)S.later(2+i*1.05,()=>{const x=184-i*13.4;S.spike(x+rr(-5,5),162+(i*7%4)*9,rr(58,98)*(i%3===1?.65:1),rr(14,22),rr(-.4,-.08),ICE,.95);if(i%2)S.glow(x,160,62,ICE[1],.6,.3);S.burst(x,164,6,ICE,{sp:120,up:210});S.shake(3.6,.12)})}]],
      volley:[[0,S=>S.dark(.86,3.2,{i:.4,o:.8})],...[9,17,25,33].map(k=>[k,S=>{S.ring(252,91,12,120,FIRE[1],.6,{f:.95,w:6});S.glow(252,91,90,FIRE[2],.9,.5);S.shake(1.6,.2)}]),[9,S=>S.rays(252,91,12,240,FIRE[1],.38,1.6)],
        ...[[20,44,44,40,LAVA],[24,92,30,46,ICE],[27,16,80,44,VIOLET],[30,70,78,46,GOLD],[33,124,48,42,GREEN]].map(([k,x,y,R,C])=>[k,S=>{S.kiku(x,y,R,C);S.glow(x,176,120,C[2],.5,.6);S.shake(1.8,.16)}]),
        [36,S=>{S.shake(4,.5);for(let i=0;i<9;i++)S.later(i,()=>{const x=16+i*21;S.flame(x,166+(i%3)*11,13,rr(34,58),FIRE,1.1);S.glow(x,160,46,FIRE[2],.8,.9)})}],
        [41,S=>{S.freeze(3);S.flash('#ffe9a8',.42,.4);S.kiku(100,58,118,GOLD,84);S.rays(100,58,16,240,GOLD[1],.4,.9);S.glow(100,58,170,GOLD[2],.9,.9);S.glow(100,180,170,GOLD[2],.6,.9);S.shake(6,.4)}]],
    },
    // ---- the mountain: a burning heart in cold stone
    titan:{name:46,C:LAVA,A:SNOW,night:'#170628',heart:[236,93],
      arrive:[[0,S=>{S.dark(.55,2.4,{i:.6,o:.8});S.shake(2,1.6)}],[22,S=>{S.smoke(250,146,24,SNOW,{r:13,sp:130,up:50,life:1.3});S.shake(4,.9)}],[39,S=>{S.freeze(2);S.rays(236,93,15,250,LAVA[1],.5,1.2);S.glow(236,93,120,LAVA[2],1,1.3);S.ring(236,93,10,150,LAVA[1],.55,{f:.9,w:7});S.burst(236,93,46,LAVA,{sp:240,up:60,life:.9})}],[43,S=>S.quake(250,154,1.3,SNOW)],[47,S=>{S.roar(176,90,LAVA,1.2);S.smoke(250,60,18,SNOW,{r:10,sp:170,up:80,life:1})}]],
      // the fist of the whole mountain, and the mountain after it
      slide:[[0,S=>{S.dark(.68,2.9,{i:.5,o:.6});S.glow(236,93,80,LAVA[2],.9,2.6,{fl:1})}],[8,S=>{S.suck(100,42,130,80,LAVA,.75);S.glow(100,42,t=>20+t*70,LAVA[2],1,.75,{i:.4,o:.08});S.glow(100,42,t=>8+t*30,'#fff2c8',.9,.75,{i:.4,o:.08});S.cam(130,70,1.2,.75,{i:.55,o:.1});S.shake(1.6,.7)}],
        [21,S=>{S.slash(196,64,108,-2.95,-5.0,30,LAVA,.36);S.streaks(2.2,26,'#ffd9b0',.2,{sp:760})}],
        [24,S=>{S.impact(188,152,LAVA);S.freeze(5);S.shake(13,.7);S.crack(186,158,13,160,LAVA,2.3);S.ring(188,158,14,240,'#ffffff',.6,{w:10});S.ring(188,158,10,160,LAVA[1],.8,{w:7});S.burst(188,150,70,LAVA,{sp:320,up:250,life:1.1});S.glow(188,150,160,LAVA[2],1,.7);S.later(3,()=>S.shake(5,1.1));
          for(const[x,y,d]of[[206,160,2],[160,170,4],[128,160,6],[96,178,8],[58,164,10],[24,180,12]])S.later(d,()=>{S.column(x,y,15,rr(90,130),LAVA,.5);S.glow(x,y-10,64,LAVA[2],.9,.5);S.burst(x,y-6,12,LAVA,{sp:130,up:260})});
          for(let i=0;i<12;i++)S.later(2+i*1.4,()=>S.smoke(180-i*16,176,4,SNOW,{r:13,sp:70,up:70,life:.9}))}]],
      blizzard:[[0,S=>{S.dark(.5,1.2,{i:.5,o:.2});S.glow(236,93,60,LAVA[2],.8,3)}],[3,S=>{S.suck(176,98,190,120,SNOW,.9);S.cam(182,96,1.24,.9,{i:.7,o:.1});S.shake(1.5,.9)}],
        [22,S=>{S.freeze(3);S.flash('#9fc4ff',.35,.35);S.dark(.6,1.6,{c:'#0a2a6a',i:.1,o:.5});S.breath([178,98],[-60,150],96,ICE,1.2);S.streaks(Math.PI*.97,150,'#ffffff',1.15,{sp:620,len:.07});S.wash('#dcecff',.08,1.3);S.frost(2.3);S.shake(6,1.15);S.cam(110,116,1.12,1.2,{i:.08,o:.5});S.ring(178,98,10,180,'#ffffff',.5,{f:.9,w:8})}],
        [30,S=>{for(let i=0;i<8;i++)S.later(i,()=>S.spike(14+i*24,166+(i%3)*11,rr(30,56),rr(12,17),rr(-.45,-.15),ICE,1.3))}]],
    },
    // ---- the living book: gold light behind the door, red ink, loose pages
    lexicon:{name:43,C:GOLD,A:INK,night:'#0a0626',heart:[214,86],
      arrive:[[0,S=>S.dark(.66,2.4,{i:.6,o:.6})],...[[14,.45],[20,.7],[28,1.1]].map(([k,p])=>[k,S=>S.quake(214,154,p,SNOW)]),[31,S=>{S.suck(214,84,150,70,GOLD,.55);S.glow(214,84,t=>20+t*90,GOLD[2],.9,.55,{i:.3,o:.05})}],
        [42,S=>{S.freeze(3);S.flash('#fff0c0',.45,.4);S.rays(214,84,18,280,GOLD[1],.5,1.5);S.glow(214,84,150,GOLD[2],1,1.3);S.ring(214,84,16,210,GOLD[1],.6,{f:.9,w:8});S.pages(214,84,34,230);S.burst(214,84,50,GOLD,{sp:250,up:60,g:60,life:1.2});S.shake(6,.5);S.roar(214,84,GOLD,1.1)}]],
      storm:[[0,S=>{S.dark(.84,3,{i:.5,o:.7});S.glow(214,84,60,GOLD[2],.8,2.7,{fl:1})}],[4,S=>{S.suck(214,84,170,110,GOLD,.8);S.pages(214,84,16,-120);S.sigil(214,84,60,GOLD,1.3,1);S.cam(206,88,1.18,.8,{i:.6,o:.1})}],
        [20,S=>{S.freeze(3);S.flash('#fff0c0',.45,.3);S.rays(214,84,16,300,GOLD[1],.46,1.6);S.beam([210,96],[-30,160],14,40,GOLD,1.05,{i:.08,o:.4,a:.8});S.glow(150,130,120,GOLD[2],.7,1.1);S.pages(200,96,46,260,Math.PI);S.streaks(2.85,60,'#fff0a8',.9,{sp:560});S.shake(4,1);S.cam(110,128,1.12,1.2,{i:.12,o:.5})}],
        ...[[30,150,154],[31,96,170],[33,44,160],[35,120,184],[37,24,178]].map(([k,x,y],i)=>[k,S=>{S.column(x,y,17,rr(90,130),i%2?INK:GOLD,.5);S.ring(x,y,6,70,i%2?INK[1]:GOLD[1],.42);S.burst(x,y-8,18,i%2?INK:GOLD,{sp:190,up:190});S.glow(x,y-10,70,i%2?INK[1]:GOLD[2],.8,.4);S.shake(3,.16)}])],
      // it shuts itself. Everything goes black with it
      slam:[[0,S=>S.dark(.6,1.4,{i:.6,o:.05})],[8,S=>{S.cam(214,96,1.3,.95,{i:.9,o:.08});S.suck(214,100,190,80,PAPER,.95);S.shake(1.4,.95)}],[19,S=>S.dark(.95,.65,{c:'#05020e',i:.4,o:.18})],
        [28,S=>{S.impact(214,100,GOLD);S.freeze(6);S.shake(14,.8);S.cut(214,112,GOLD,.55);S.ring(214,156,20,330,'#ffffff',.7,{w:11});S.ring(214,156,14,240,GOLD[1],.9,{w:7});S.crack(214,158,15,190,GOLD,2.1);S.pages(214,100,60,330);S.burst(214,110,80,GOLD,{sp:340,up:160,life:1.1});S.smoke(200,160,26,PAPER,{r:14,sp:230,up:50,life:1.2});S.glow(214,100,190,GOLD[2],1,.7);
          for(let i=0;i<9;i++)S.later(3+i*1.3,()=>{const x=176-i*21;S.column(x,164+(i%3)*10,12,rr(60,110),i%2?INK:GOLD,.4);S.burst(x,164,8,i%2?INK:GOLD,{sp:130,up:210});S.shake(3.4,.12)})}]],
    },
  };

  function make(out,{still=false}={}){
    const c=out.getContext('2d'),floor=sheet(W,BH),mid=sheet(W,BH),air=sheet(W,BH),fq=floor.getContext('2d'),dq=mid.getContext('2d'),aq=air.getContext('2d'),mask=sheet(W,BH),mq=mask.getContext('2d'),small=sheet(80,64),sq=small.getContext('2d');
    let now=0,key='',B=null,acts=[],parts=[],waits=[],cams=[],darks=[],shakes=[],stop=0,slowed=0,flashAt=-9,punch=null,tinted=null,rage=0,rageTo=0,pulse=0,cueOf=null,cued=-1,cost=0,gap=.017,frames=0,lite=0,tick=0;
    const S={},cap=()=>lite?170:460;
    // ---- the parts everything is made of. An act draws itself for a while: lay sky (behind the boss), floor (under everybody), mid (behind the class: whoever is hit stays clear to see), air (in front), or light (added on, soft)
    const act=(lay,life,f,wait=0)=>{if(!still)acts.push({lay,at:now+wait,life,f})},part=o=>{if(!still&&parts.length<cap())parts.push({at:now,g:0,drag:0,...o})},env=(t,life,i,o)=>cl(t/i)*cl((life-t)/o);
    const px=(q,x,y,w,h,k)=>{q.fillStyle=k;q.fillRect(Math.round(x),Math.round(y),w,h)};
    const spot=(q,x,y,r,k,a)=>{if(a<=.01||r<1)return;q.globalAlpha=cl(a*.72);q.drawImage(light(k),x-r,y-r,r*2,r*2);q.globalAlpha=1};
    Object.assign(S,{act,
      later(ticks,f){if(!still)waits.push([tick+ticks,f])},
      freeze(n){if(!still)stop=Math.max(stop,n)},slow(n){if(!still)slowed=Math.max(slowed,n)},
      dark(a,life,{c:k,i=.3,o=.4}={}){darks.push({at:now,life,a,k,i,o})},
      cam(x,y,z,life,{i=.35,o=.4}={}){cams.push({at:now,life,x,y,z,i,o})},
      shake(a,life){shakes.push({at:now,life,a})},
      // softly over the whole picture, and never twice in half a second
      flash(k,a,life){if(now-flashAt<.5)return;flashAt=now;act('light',life,(q,t)=>{q.globalAlpha=Math.min(.55,a)*Math.pow(1-t/life,1.6);q.fillStyle=k;q.fillRect(-9,-400,W+18,900);q.globalAlpha=1})},
      wash(k,a,life){act('top',life,(q,t)=>{q.globalAlpha=a*env(t,life,.12,.5);q.fillStyle=k;q.fillRect(-9,-400,W+18,900);q.globalAlpha=1})},
      impact(x,y,C){if(!still)punch={at:now,x,y,C,life:.05}},
      tint(k,a,life=.16){tinted={at:now,k,a,life}},
      glow(x,y,r,k,a,life,{i=.05,o=.3,fl=0}={}){act('light',life,(q,t)=>spot(q,val(x,t),val(y,t),val(r,t),k,a*env(t,life,i,o)*(fl?.75+.25*sin(t*23)*sin(t*9+1):1)))},
      rays(x,y,n,len,k,a,life,{sp=.35}={}){const L=Array.from({length:n},(_,i)=>[i/n*TAU+rr(-.1,.1),rr(.55,1),rr(.025,.075),rnd()<.5?-1:1]);act('light',life,(q,t)=>{const e=env(t,life,.1,.45),g=q.createRadialGradient(x,y,0,x,y,len);g.addColorStop(0,rgba(k,a*e));g.addColorStop(.5,rgba(k,a*e*.35));g.addColorStop(1,rgba(k,0));q.fillStyle=g;
        q.beginPath();for(const[b,l,w,d]of L){const z=b+t*sp*d,r=len*l*eo(cl(t/.16));q.moveTo(x,y);q.lineTo(x+cos(z-w)*r,y+sin(z-w)*r);q.lineTo(x+cos(z+w)*r,y+sin(z+w)*r)}q.fill()})},
      // a wave of air or snow: flat on the ground (f small) or round (f near 1). It breaks into pieces as it goes
      ring(x,y,r0,r1,k,life,{f=.3,w=5}={}){act(f<.6?'floor':'mid',life,(q,t)=>{const u=t/life,r=mix(r0,r1,eo(u)),h=Math.max(1,w*(1-u));q.save();if(u>.3){const e=(u-.3)*r;q.setLineDash([r*.52,e*.3,r*.13,e*.7,r*.31,e*.2,r*.06,e*.9]);q.lineDashOffset=x*7}q.globalAlpha=1-u*u;q.strokeStyle=k;q.lineWidth=h;q.beginPath();q.ellipse(x,y,r,r*f,0,0,TAU);q.stroke();q.strokeStyle='#ffffff';q.lineWidth=Math.max(1,h*.4);q.beginPath();q.ellipse(x,y,r+h*.3,(r+h*.3)*f,0,0,TAU);q.stroke();q.restore()})},
      burst(x,y,n,C,{sp=180,up=60,g=330,life=.7,len=.035,a0=0,a1=TAU}={}){for(let i=0;i<n;i++){const a=rr(a0,a1),v=sp*rr(.25,1);part({k:'spark',x,y,vx:cos(a)*v,vy:sin(a)*v*.75-up*rr(.2,1),g,life:life*rr(.5,1.1),C,len:len*rr(.6,1.5),w:rnd()<.3?2:1,drag:1.2})}},
      motes(x,y,w,h,n,C,{up=40,life=1.4}={}){for(let i=0;i<n;i++)part({k:'mote',x:x+rnd()*w,y:y+rnd()*h,vx:rr(-8,8),vy:-up*rr(.4,1.3),life:life*rr(.5,1.1),C,s:rnd()*9,w:rnd()<.35?2:1})},
      smoke(x,y,n,C,{r=9,sp=60,up=30,life=.8}={}){for(let i=0;i<n;i++){const a=rnd()*TAU;part({k:'puff',x:x+cos(a)*r*.6,y:y+sin(a)*r*.2,vx:cos(a)*sp*rr(.3,1),vy:sin(a)*sp*.22-up*rr(.3,1),g:26,drag:2.4,life:life*rr(.6,1.1),C,r:Math.round(r*rr(.55,1.15))})}},
      shards(x,y,n,C,{sp=150,up=120,g=420,life=.9}={}){for(let i=0;i<n;i++){const a=rnd()*TAU;part({k:'shard',x,y,vx:cos(a)*sp*rr(.3,1),vy:sin(a)*sp*.5-up*rr(.4,1.2),g,life:life*rr(.6,1.1),C,r:rr(2.5,6),a:rnd()*TAU,va:rr(-14,14)})}},
      pages(x,y,n,sp,dir){for(let i=0;i<n;i++){const a=dir==null?rnd()*TAU:dir+rr(-.5,.5),v=Math.abs(sp)*rr(.3,1);if(sp<0){const r=rr(70,170);part({k:'page',x:x+cos(a)*r,y:y+sin(a)*r*.7,vx:-cos(a)*r*1.3,vy:-sin(a)*r*.9,life:.75,r:rr(4,7),a:rnd()*TAU,va:rr(-9,9)})}else part({k:'page',x:x+cos(a)*10,y:y+sin(a)*10,vx:cos(a)*v,vy:sin(a)*v*.7-30,g:46,drag:1.1,life:rr(1,2.1),r:rr(4,8),a:rnd()*TAU,va:rr(-9,9)})}},
      // light is drawn in from all round: the breath before the blow
      suck(x,y,r,n,C,life){const L=Array.from({length:lite?n>>1:n},()=>[rnd()*TAU,rr(.45,1),rnd(),rr(.22,.4)]);act('air',life,(q,t)=>{for(const[a,l,o,d]of L){const u=((t+o*d*2)%(d*2))/d;if(u>1||t-u*d<0)continue;const z=r*l*(1-u*u),e=z+4+16*u,b=a+z*.006,b2=a+e*.006;q.strokeStyle=C[u>.7?0:u>.35?1:2];q.lineWidth=u>.8?2:1;q.beginPath();q.moveTo(x+cos(b)*z,y+sin(b)*z*.75);q.lineTo(x+cos(b2)*e,y+sin(b2)*e*.75);q.stroke()}})},
      // light straight up out of the ground
      column(x,y,w,h,C,life){const J=Array.from({length:16},()=>rr(.7,1.25));act('mid',life,(q,t)=>{const u=t/life,H=h*(eo(cl(t/.1))+u*.25),e=w*(u<.15?1.25-u*1.6:mix(1,.5,(u-.15)/.85)),cut=u>.4?(u-.4)/.6:0,n=Math.ceil(H/3),f=Math.floor(t*30);for(const[s,k,a]of[[1.35,C[3],.55],[1,C[2],.85],[.7,C[1],1],[.4,'#ffffff',1]]){q.globalAlpha=a;for(let i=Math.floor(n*cut*(1.25-s*.25));i<n;i++){const z=i/n,b=e*s*(J[(i+f)%16]*.3+.75)*Math.pow(1-z,.55)*(1+.5*Math.pow(1-z,9))*Math.min(1,.3+(z-cut)*5);if(b>=1)px(q,x-b/2+J[(i*3+f)%16]*2-2,y-i*3-3,Math.round(b),3,k)}}q.globalAlpha=1});
        act('light',life,(q,t)=>{const e=env(t,life,.04,life*.8);for(let i=0;i<4;i++)spot(q,x,y-h*(.08+i*.25),w*(2.6-i*.35),C[2],.7*e)});act('floor',life,(q,t)=>{q.globalAlpha=1-t/life;q.fillStyle=C[1];q.beginPath();q.ellipse(x,y,w*1.5*eo(cl(t/.15)),w*.45,0,0,TAU);q.fill();q.globalAlpha=1})},
      // one tongue of fire, row by row: a dark rim, its colour, a hot heart. It burns away from below
      flame(x,y,w,h,C,life){const s=rnd()*9,lean=rr(-.12,.12);act(y>184?'air':'mid',life,(q,t)=>{const u=t/life,H=h*(u<.16?eo(u/.16):1+sin(t*17+s)*.05),cut=u>.62?(u-.62)/.38:0;for(const[o,k]of[[1.5,C[3]],[0,C[2]],[-.3,C[1]],[-.62,C[0]]])for(let j=0;j<H;j+=2){const v=j/H;if(v<cut*(1.1-.1*o))continue;const b=w*(o>0?1:1+o)*Math.pow(1-v,.72)*(v<.12?.62+v*3.1:1)*(.86+.14*sin(j*.35-t*26+s))+(o>0?2:0);if(b<1||o<-.5&&v>.62||o<0&&v>.84)continue;px(q,x-b/2+sin(j*.11-t*13+s)*v*7+lean*j,y-j,Math.round(b),2,k)}})},
      // a crystal as tall as the class: it strains up out of the ground, stands, and breaks
      spike(x,y,h,w,lean,C,life,wait=0){act(y>178?'air':'mid',life,(q,t)=>{const u=t<.05?.45+t*9:t<.1?1.12:1,H=h*u,b=w/2,tx=x+lean*H,ty=y-H,F=(k,...P)=>{q.fillStyle=k;q.beginPath();P.forEach(([a,d],i)=>i?q.lineTo(a,d):q.moveTo(a,d));q.fill()};if(t>life-.05)q.globalAlpha=.5;
          F('#12306e',[x-b-1.5,y+1],[tx-b*.36-1.5,ty+H*.16],[tx,ty-2],[tx+b*.36+1.5,ty+H*.2],[x+b+1.5,y+1]);F(C[2],[x-b,y],[tx-b*.36,ty+H*.17],[tx,ty],[tx+b*.36,ty+H*.21],[x+b,y]);F(C[1],[x-b,y],[tx-b*.36,ty+H*.17],[tx,ty],[tx-b*.02,ty+H*.24],[x-b*.1,y]);F(C[0],[x-b*.72,y-H*.05],[tx-b*.3,ty+H*.2],[tx-b*.06,ty+H*.06],[x-b*.42,y-H*.1]);if(t<.12){q.globalAlpha=.7;F('#ffffff',[x-b,y],[tx,ty],[x+b,y])}q.globalAlpha=1},wait);
        act('light',.4,(q,t)=>spot(q,x+lean*h*.6,y-h*.5,h*.62,C[2],.6*(1-t/.4)),wait);act('air',.01,()=>S.shards(x+lean*h*.5,y-h*.5,Math.min(6,2+h/16),C,{sp:80,up:60}),wait+life)},
      // the ground breaks: light in the cracks, white, then its colour, then dark
      crack(x,y,n,len,C,life){const L=Array.from({length:n},(_,i)=>{const P=[[x,y]],a=i/n*TAU+rr(-.2,.2);let X=x,Y=y,z=rnd()<.5?1:-1;const l=len*rr(.45,1);for(let d=0;d<l;){const s=rr(7,20),b=a+z*rr(.15,.75);z=-z;d+=s;X+=cos(b)*s;Y+=sin(b)*s*.3;P.push([X,Y])}return P});for(let i=0;i<n;i+=2){const P=L[i],[X,Y]=P[Math.min(2,P.length-1)],a=Math.atan2((Y-y)*3.3,X-x)+rr(.5,.9)*(i%4?1:-1),s=len*.2;L.push([[X,Y],[X+cos(a)*s,Y+sin(a)*s*.3],[X+cos(a+.5)*s*1.7,Y+sin(a+.5)*s*.5]])}
        act('floor',life,(q,t)=>{const u=t/life,go=eo(cl(t/.16)),heat=u<.25?0:u<.5?1:u<.75?2:3;for(const[w,k]of[[2.6,'#2c3a74'],[1.6,C[Math.min(3,heat+1)]],[1,C[heat]]]){q.globalAlpha=(u>.6?(1-u)/.4:1)*(w>2?.6:1);q.strokeStyle=k;q.lineWidth=w;q.beginPath();for(const P of L){const m=Math.max(2,Math.ceil(P.length*go));for(let i=0;i<m&&i<P.length;i++)i?q.lineTo(P[i][0],P[i][1]):q.moveTo(P[i][0],P[i][1])}q.stroke()}q.globalAlpha=1});
        act('light',life*.7,(q,t)=>{const e=1-t/(life*.7);for(const P of L)for(let i=1;i<P.length;i+=3)spot(q,P[i][0],P[i][1],15,C[2],.5*e)})},
      bolt(x0,y0,x1,y1,C,life,{w=2}={}){let L=null,s=-1;act('air',life,(q,t)=>{const n=Math.floor(t*18);if(n!==s){s=n;const mk=(a,b,c_,d,k)=>{const P=[[a,b]],m=Math.max(3,Math.round(Math.hypot(c_-a,d-b)/11));for(let i=1;i<m;i++){const u=i/m;P.push([mix(a,c_,u)+rr(-k,k),mix(b,d,u)+rr(-k,k)*.6])}P.push([c_,d]);return P};const M=mk(x0,y0,x1,y1,9);L=[[M,1]];for(let i=0;i<3;i++){const p=M[Math.floor(rr(1,M.length-1))];L.push([mk(p[0],p[1],p[0]+rr(-44,44),p[1]+rr(14,46),6),.5])}}
          q.globalAlpha=1-t/life*.6;for(const[e,k]of[[3,C[2]],[1,'#ffffff']])for(const[P,z]of L){q.strokeStyle=k;q.lineWidth=Math.max(1,w*z*e*.6);q.beginPath();P.forEach(([a,b],i)=>i?q.lineTo(a,b):q.moveTo(a,b));q.stroke()}q.globalAlpha=1});S.glow(x1,y1,46,C[2],.9,life);S.glow((x0+x1)/2,(y0+y1)/2,70,C[2],.4,life)},
      // a river of light from p to e (either may move). Rough edges, a white heart, streaks running along it
      beam(p,e,w0,w1,C,life,{i=.06,o=.2,a=1}={}){const geo=t=>{const P=val(p,t),E=val(e,t),g=eo(cl(t/i)),x=mix(P[0],E[0],g),y=mix(P[1],E[1],g),L=Math.hypot(x-P[0],y-P[1])||1;return{P,x,y,L,ux:(x-P[0])/L,uy:(y-P[1])/L}};
        act('mid',life,(q,t)=>{const{P,L,ux,uy}=geo(t),v=env(t,life,.02,o),n=Math.max(2,Math.ceil(L/7));for(const[s,k,al]of[[1,C[2],.62],[.74,C[1],.9],[.42,'#ffffff',1]]){q.globalAlpha=al*a;q.fillStyle=k;q.beginPath();for(const d of[1,-1])for(let j=0;j<=n;j++){const m=d>0?j:n-j,u=m/n,w=mix(w0,w1,u)*s*v*(.86+.14*sin(m*2.1-t*52*d)+.1*sin(m*.9+t*31)),X=P[0]+ux*L*u-uy*w*d,Y=P[1]+uy*L*u+ux*w*d;d>0&&!j?q.moveTo(X,Y):q.lineTo(X,Y)}q.fill()}
          q.globalAlpha=a;for(let j=0;j<16;j++){const u=(t*3.4+j*.137)%1,z=((j*37)%20/10-1)*mix(w0,w1,u)*.8*v,X=P[0]+ux*L*u-uy*z,Y=P[1]+uy*L*u+ux*z;q.strokeStyle=j%3?'#ffffff':C[1];q.lineWidth=1;q.beginPath();q.moveTo(X,Y);q.lineTo(X+ux*15,Y+uy*15);q.stroke()}q.globalAlpha=1});
        act('light',life,(q,t)=>{const{P,x,y,L}=geo(t),v=env(t,life,.03,o)*a,n=Math.max(3,Math.round(L/26));for(let j=0;j<=n;j++){const u=j/n;spot(q,mix(P[0],x,u),mix(P[1],y,u),mix(w0,w1,u)*2.7,C[2],.5*v)}spot(q,x,y,w1*3.6,C[1],.8*v)})},
      // breath: fire or snow rolling out of a mouth, wider the further it goes
      breath(p,e,w,C,life){if(C!==SNOW)C=[C[1],C[1],C[2],C[3]];const L=Array.from({length:lite?46:96},()=>[rr(-1,1),rnd(),rr(.5,1),rr(.32,.55)]);act('mid',life+.4,(q,t)=>{for(const[z,o,s,d]of L){const u=((t/d+o)%1),b=t-u*d;if(b<0||b>life)continue;const v=u*(1.5-.5*u),x=mix(p[0],e[0],v),y=mix(p[1],e[1],v)+z*w*v*.8+sin(u*9+o*20)*4,r=Math.max(2,Math.round((3+s*13*Math.sin(Math.min(1,u*1.25)*2.6))));q.drawImage(puff(r,C,u>.8?3:u>.6?2:u>.4?1:0),Math.round(x-r),Math.round(y-r))}});
        act('light',life+.2,(q,t)=>{const v=env(t,life+.2,.06,.4);for(let j=0;j<6;j++){const u=j/5;spot(q,mix(p[0],e[0],u*.9),mix(p[1],e[1],u*.9),20+w*u,C[2],.5*v)}})},
      // a cut of light, thick in the middle, sharp at both ends
      slash(x,y,r,a0,a1,w,C,life,{f=1}={}){const n=26;const path=(q,s,g,th)=>{q.beginPath();for(const d of[1,-1])for(let j=0;j<=n;j++){const m=d>0?j:n-j,u=m/n,a=mix(a0,a1,u*g),h=w*s*th*Math.pow(sin(Math.PI*cl(u*.94+.03)),.8),R=r+(d>0?h*.35:-h*.65);const X=x+cos(a)*R,Y=y+sin(a)*R*f;d>0&&!j?q.moveTo(X,Y):q.lineTo(X,Y)}q.fill()};
        act('air',life,(q,t)=>{const u=t/life,g=eo(cl(u/.28)),th=u<.3?1:Math.pow(1-(u-.3)/.7,1.7);for(const[s,k,a]of[[1.25,C[3],.5],[1,C[2],.85],[.7,C[1],1],[.36,'#ffffff',1]]){q.globalAlpha=a;q.fillStyle=k;path(q,s,g,th)}q.globalAlpha=1});
        act('light',life,(q,t)=>{const u=t/life,g=eo(cl(u/.28)),v=1-u;for(let j=1;j<9;j++){const a=mix(a0,a1,j/9*g);spot(q,x+cos(a)*r,y+sin(a)*r*f,w*2.2,C[2],.5*v*g)}})},
      // one cut right across the picture
      cut(x,y,C,life,{an=0}={}){act('air',life,(q,t)=>{const u=t/life,h=16*Math.pow(1-u,2.2),tn=Math.tan(an);for(const[s,k]of[[1,C[2]],[.6,C[1]],[.28,'#ffffff']])for(let i=-W;i<W;i+=4){const z=h*s*(1-(i/W)**2);if(z<.4||Math.abs(i)>W*eo(cl(t/.05)))continue;px(q,x+i,y+i*tn-z,4,Math.max(1,Math.round(z*2)),k)}});act('light',life,(q,t)=>{for(let i=-3;i<=3;i++)spot(q,x+i*52,y,52,C[2],.55*(1-t/life))})},
      streaks(a,n,k,life,{sp=600,len=.05,x0=0}={}){const L=Array.from({length:lite?n>>1:n},()=>[rnd(),rnd(),rr(.6,1.3),rnd()]);act('air',life,(q,t)=>{q.strokeStyle=k;q.lineWidth=1;q.globalAlpha=.75*env(t,life,.06,.12);q.beginPath();const D=440,ux=cos(a),uy=sin(a);for(const[o,b,v,z]of L){const d=((o*D+t*sp*v)%D)-60,m=(b-.5)*420,X=160+x0*.5+ux*(d-160)-uy*m,Y=100+uy*(d-160)+ux*m,l=sp*v*len;q.moveTo(X,Y);q.lineTo(X-ux*l,Y-uy*l)}q.stroke();q.globalAlpha=1})},
      // a turning seal of light. up: it hangs in the air, else it lies on the ground
      sigil(x,y,r,C,life,up){const f=up?1:.3;act(up?'air':'floor',life,(q,t)=>{const e=eo(cl(t/.25)),v=env(t,life,.1,.2),R=r*e;q.globalAlpha=v;for(const[z,w,k,s]of[[1,1.6,C[1],1.1],[.78,1,C[2],-1.6],[.5,1,C[1],2.2]]){q.strokeStyle=k;q.lineWidth=w;q.beginPath();q.ellipse(x,y,R*z,R*z*f,0,0,TAU);q.stroke();q.beginPath();const m=z===1?3:z===.78?4:6;for(const h of z===1?[0,1]:[0]){for(let i=0;i<=m;i++){const a=i/m*TAU+t*s+h*Math.PI/m,X=x+cos(a)*R*z,Y=y+sin(a)*R*z*f;i?q.lineTo(X,Y):q.moveTo(X,Y)}}q.stroke()}for(let i=0;i<12;i++){const a=i/12*TAU-t*.8;px(q,x+cos(a)*R*1.13-1,y+sin(a)*R*1.13*f-1,2,2,i%3?C[1]:'#ffffff')}q.globalAlpha=1})},
      // the first cry: air that shakes in front of the mouth
      roar(x,y,C,p=1){S.shake(5*p,.7);S.dark(.4,.8,{i:.05,o:.4});act('air',.8*p,(q,t)=>{const life=.8*p;q.save();for(let i=0;i<5;i++){const u=((t*2.2+i*.2)%1),r=8+u*110*p;if(t*2.2+i*.2<i*.2+.01)continue;q.globalAlpha=(1-u)*cl((life-t)/.25);q.strokeStyle=i%2?C[1]:'#ffffff';q.lineWidth=mix(5,1,u);for(let j=0;j<9;j++){const h=fxRand(j*7+i,5);if(h<.3)continue;const b=Math.PI*(.66+j*.085),z=r*(.94+h*.12);q.beginPath();q.arc(x,y,z,b,b+.27*h);q.stroke()}}q.restore()});S.glow(x,y,60*p,C[2],.7,.6)},
      quake(x,y,p,C){S.shake(6*p,.4);S.ring(x,y,10,150*p,'#ffffff',.55,{w:7*p});S.ring(x,y,6,95*p,C[1],.6,{w:5});S.smoke(x,y,Math.round(13*p),SNOW,{r:Math.round(11*p),sp:130*p,up:44});S.burst(x,y-6,Math.round(34*p),C,{sp:210*p,up:200,life:.9});S.glow(x,y-10,100*p,C[2],.8,.4);S.crack(x,y+4,9,80*p,C,1.2)},
      // the moon behind the hill turns red
      moon(x,y,r,life){act('sky',life,(q,t)=>{const v=env(t,life,.7,.6);q.globalCompositeOperation='multiply';q.globalAlpha=v;q.fillStyle='#ff1c34';q.beginPath();q.arc(x,y,r,0,TAU);q.fill();q.globalCompositeOperation='lighter';spot(q,x,y,r*1.15,'#ff3a2a',.75*v);spot(q,x,y,r*2.8,'#d0142c',.62*v);q.globalCompositeOperation='source-over';q.globalAlpha=1},0)},
      aurora(life){const L=Array.from({length:22},(_,i)=>[i/22*W+rr(-8,8),rr(40,86),rr(10,22),rnd()*9]);act('sky',life,(q,t)=>{const v=env(t,life,.5,.7);q.globalCompositeOperation='lighter';for(const[x,h,w,o]of L){const X=x+sin(t*1.7+o)*9,a=.2*v*(.6+.4*sin(t*4+o*2)),g=q.createLinearGradient(0,-20,0,h);g.addColorStop(0,'rgba(120,80,255,0)');g.addColorStop(.35,rgba('#6a5cff',a*.8));g.addColorStop(.85,rgba('#4affb0',a*1.6));g.addColorStop(1,'rgba(80,255,180,0)');q.fillStyle=g;q.fillRect(X-w,-40,w*2,h+40)}q.globalCompositeOperation='source-over'})},
      // a firework: every star leaves a trail and falls
      kiku(x,y,R,C,n=42){for(let i=0;i<n;i++){const a=i/n*TAU,v=R*3.1*(i%3===2?.55:1)*rr(.92,1.05);part({k:'star',x,y,vx:cos(a)*v,vy:sin(a)*v,g:58,drag:2.9,life:rr(.9,1.35),C:i%3===2?GOLD:C,T:[]})}S.glow(x,y,R*1.5,C[2],.9,.6);S.glow(x,y,R*.5,'#ffffff',.9,.25)},
      frost(life){if(!ice){ice=sheet(W,BH);const q=ice.getContext('2d');for(let i=0;i<120;i++){const e=i%4,l=rr(10,34)*(rnd()<.2?1.6:1),b=rr(3,8),o=rnd(),P=e<2?[o*W,e?BH:0]:[e>2?W:0,o*BH],a=(e===0?1.57:e===1?-1.57:e===2?0:3.14)+rr(-.5,.5);q.fillStyle=any(['#ffffff','#d6f2ff','#9fd8ff','#6db4f0']);q.globalAlpha=rr(.5,.95);q.beginPath();q.moveTo(P[0]-sin(a)*b,P[1]+cos(a)*b);q.lineTo(P[0]+cos(a)*l,P[1]+sin(a)*l);q.lineTo(P[0]+sin(a)*b,P[1]-cos(a)*b);q.fill()}}act('lens',life,(q,t)=>{q.globalAlpha=.85*env(t,life,.25,.7);q.drawImage(ice,0,0,q.canvas.width,q.canvas.height);q.globalAlpha=1})},
      // a sword of light as tall as the sky comes down on the boss
      sword(x,y,C,h=150){act('air',.95,(q,t)=>{const u=t<.13?1-eo(t/.13):0,Y=y-u*190,v=t>.6?1-(t-.6)/.35:1,w=11;q.globalAlpha=v;for(const[s,k]of[[1.5,C[2]],[1,C[1]],[.45,'#ffffff']]){q.fillStyle=k;q.beginPath();q.moveTo(x,Y+4*s);q.lineTo(x+w*s,Y-16);q.lineTo(x+w*.72*s,Y-h);q.lineTo(x-w*.72*s,Y-h);q.lineTo(x-w*s,Y-16);q.fill();q.fillRect(x-26*s,Y-h-5*s,52*s,6*s);q.fillRect(x-3*s,Y-h-34,6*s,34)}q.globalAlpha=1});act('light',.95,(q,t)=>{const v=1-t/.95;for(let i=0;i<5;i++)spot(q,x,y-i*h/5,44,C[2],.75*v)})},
    });

    // ---- what the fight tells: a hit of this student's or a classmate's, the boss's blow landing, the half way, the end
    const heart=()=>B?B.heart:[236,94];
    S.hit=(kind,col,own=true)=>{if(still||!B||!own&&acts.length>90)return;const[x,y]=heart(),X=x+rr(-22,14),Y=y+rr(-24,22),C=col?['#ffffff',col,col,'#2a2048']:own?GOLD:ICE,a=rr(-2.4,-.6);
      if(kind==='free'){S.burst(X,Y,own?7:4,C,{sp:120,up:30,life:.35});return S.glow(X,Y,own?24:16,C[2],.55,.16)}
      if(kind==='word'){const w=rnd()<.5?1:-1,b=rr(-.9,.5);S.slash(X-Math.cos(b)*w*44,Y-Math.sin(b)*44,own?58:32,b+(w>0?0:Math.PI)-w*1.1,b+(w>0?0:Math.PI)+w*1.1,own?21:10,C,own?.34:.24);if(own)S.later(2,()=>S.slash(X+Math.cos(b)*w*34,Y+Math.sin(b)*30,44,b+(w>0?Math.PI:0)-w,b+(w>0?Math.PI:0)+w,13,C,.26));S.burst(X,Y,own?24:10,C,{sp:own?230:150,up:50,life:.55});S.glow(X,Y,own?70:36,C[2],own?.85:.5,.26);if(own){S.tint('#ffffff',.3);S.freeze(1);S.shake(2.6,.16)}return}
      if(kind==='frost'){for(let i=0;i<3;i++)S.spike(x-26+i*24,y+34-i*7,rr(46,70),13,rr(-.3,.3),ICE,.6,i*.04);S.burst(x,y,own?46:20,ICE,{sp:280,up:70,life:.8});S.shards(x,y,own?14:6,ICE,{sp:210});S.ring(x,y,8,own?110:60,ICE[1],.42,{f:.9,w:6});S.glow(x,y,own?110:60,ICE[2],1,.4);if(own){S.tint('#cfeeff',.55,.22);S.freeze(2);S.shake(5,.28)}return}
      if(kind==='snowstorm'){if(own){S.dark(.5,1.9,{c:'#061a4a',i:.25,o:.5});S.streaks(2.3,80,'#ffffff',1.7,{sp:520,len:.06})}return}
      if(kind==='snowfall'){S.shards(X,Y,own?8:3,ICE,{sp:170});S.burst(X,Y,own?16:7,ICE,{sp:200,up:40,life:.5});S.glow(X,Y,own?60:30,ICE[1],.8,.22);if(own){S.tint('#cfeeff',.3);S.shake(3,.14)}return}
      if(kind==='passive'){S.burst(X,Y,own?16:7,C,{sp:190,up:40,life:.5});S.ring(X,Y,4,own?46:26,C[1],.3,{f:.9,w:4});return S.glow(X,Y,own?52:28,C[2],.8,.24)}
      // a big move: the sky goes dark, a seal opens over the boss, and a sword of light comes down through it
      if(kind==='charge'){if(own){S.dark(.82,2,{i:.25,o:.5});S.cam(x-20,y-8,1.2,1.3,{i:.8,o:.5});S.shake(1.6,1.2)}S.sigil(x,y-62,own?46:24,C,1.5,1);S.suck(x,y-20,own?150:70,own?90:30,C,1.2);return S.glow(x,y-62,t=>(own?24:12)+t*(own?44:20),C[2],.9,1.4,{i:.6,o:.1})}
      if(kind==='big'){if(!own){S.sword(x,y+30,C,110);S.burst(x,y,24,C,{sp:230,up:60});return S.glow(x,y,70,C[2],.9,.4)}
        S.impact(x,y,C);S.freeze(6);S.sword(x,y+34,C);S.shake(12,.6);S.rays(x,y,18,300,C[1],.5,1.1);S.ring(x,y,12,230,'#ffffff',.55,{f:.9,w:10});S.ring(x,152,16,240,C[1],.7,{w:8});S.burst(x,y,90,C,{sp:380,up:90,life:1.1});S.crack(x,158,13,140,C,1.7);S.glow(x,y,190,C[2],1,.7);S.tint('#ffffff',.6,.4);for(let i=0;i<5;i++)S.later(2+i,()=>S.slash(x+rr(-30,30),y+rr(-24,24),rr(40,70),rr(-3,0),rr(1,3),14,C,.28))}};
    // where: the places of everybody it lands on. kind: slam, ice or mute
    S.struck=(kind,where)=>{if(still)return;const C=kind==='ice'?ICE:kind==='mute'?VIOLET:LAVA;for(const[x,y]of where.slice(0,14)){S.burst(x,y-14,7,C,{sp:120,up:70,life:.5});S.glow(x,y-14,30,C[2],.7,.3)}if(kind==='ice')S.frost(1.6);if(kind==='mute'){for(const[x,y]of where.slice(0,14))S.sigil(x,y,17,VIOLET,.9);S.wash('#4a1a8a',.22,.8)}act('lens',.7,(q,t)=>{q.globalAlpha=.7*(1-t/.7);q.drawImage(rim(C[2]),0,0,q.canvas.width,q.canvas.height);q.globalAlpha=1})};
    // below half its health: it gets angry once, and stays so
    S.anger=now_=>{if(rageTo)return;rageTo=1;if(now_||still||!B){rage=1;return}const[x,y]=heart(),[a,b]=mouthOf[key]||[x,y];S.freeze(4);S.impact(x,y,B.C);S.dark(.85,2.1,{i:.1,o:.6});S.cam(mix(a,x,.4),mix(b,y,.4),1.3,1.5,{i:.2,o:.5});S.roar(a,b,B.C,1.6);S.rays(x,y,16,280,B.C[1],.5,1.6);S.glow(x,y,150,B.C[2],1,1.6,{fl:1});for(let i=0;i<9;i++)S.later(i*3,()=>{const X=rr(165,312);S.flame(X,154,rr(12,20),rr(60,110),B.C,.9);S.shake(4,.2)});for(let i=0;i<3;i++)S.later(4+i*8,()=>S.bolt(rr(170,310),-20,rr(180,300),rr(40,90),B.C,.28));S.crack(x,156,13,170,B.C,2.2)};
    // the last hit: time slows, it breaks open with light, and then its own ending plays
    S.fall=()=>{rageTo=0;if(still||!B)return;const[x,y]=heart();S.freeze(9);S.slow(46);S.impact(x,y,GOLD);S.dark(.8,3.2,{i:.05,o:1});S.cam(x-14,y,1.34,2.2,{i:.12,o:.9});S.glow(x,y,t=>26+t*46,'#ffe9a8',.8,2.6,{i:.1,o:.7});S.rays(x,y,24,340,GOLD[1],.4,3,{sp:.7});for(let i=0;i<11;i++)S.later(1+i*1.8,()=>{const X=x+rr(-60,60),Y=y+rr(-54,50);S.ring(X,Y,4,rr(40,80),'#ffffff',.4,{f:.9,w:5});S.burst(X,Y,16,i%2?GOLD:B.C,{sp:220,up:50,life:.7});S.glow(X,Y,rr(34,60),i%2?GOLD[2]:B.C[2],.8,.3);S.shake(5,.2)});
      S.later(22,()=>{S.flash('#fffbe6',.55,.9);S.ring(x,y,16,340,'#ffffff',.8,{f:.9,w:12});S.ring(x,154,16,330,GOLD[1],.9,{w:9});S.burst(x,y,110,GOLD,{sp:420,up:90,life:1.5});S.shake(13,.8);S.motes(0,20,W,140,90,GOLD,{up:26,life:3});S.kiku(70,50,70,ICE);S.later(5,()=>S.kiku(130,34,60,LAVA));S.later(9,()=>S.kiku(30,80,56,GREEN))})};

    const rims={},rim=k=>{if(rims[k])return rims[k];const s=rims[k]=sheet(80,56),q=s.getContext('2d'),g=q.createRadialGradient(40,28,22,40,28,50);g.addColorStop(0,rgba(k,0));g.addColorStop(1,rgba(k,.95));q.fillStyle=g;q.fillRect(0,0,80,56);return s};
    // ---- once a tick
    S.boss=k=>{key=k;B=BOSS[k]||null;rage=rageTo=0;cueOf=null};
    // the moves' cues: every tick is asked for once, also when the fight has paused in between
    S.cue=(ev,k)=>{if(still||!B||!ev)return;if(ev!==cueOf){cueOf=ev;cued=-1}const L=B[ev[1]];if(L)for(const[t,f]of L)if(t>cued&&t<=k)f(S);cued=k};
    // true: the fight waits this tick, because a blow has just landed or time is slow
    S.hold=()=>{if(still)return false;if(stop>0){stop--;return true}tick++;if(slowed>0&&slowed--%2)return tick--,true;const l=waits.filter(w=>w[0]<=tick);if(l.length){waits=waits.filter(w=>w[0]>tick);l.forEach(w=>w[1]())}return false};
    S.rage=()=>rageTo;S.state=()=>({acts:acts.length,parts:parts.length,lite,cost:Math.round(cost*10)/10});

    // the air round the boss, always: what drifts up from it, more when it is angry
    let drift=0;function breathe(dt,dim){drift+=dt*(rage?34:9)*(lite?.5:1);while(drift>1){drift--;const C=B.C,a=rnd();if(a<.55)part({k:'mote',x:rr(160,316),y:rr(90,156),vx:rr(-7,7),vy:-rr(14,rage?64:34),life:rr(.8,1.9),C,s:rnd()*9,w:rnd()<.3?2:1});else if(rage)part({k:'mote',x:rr(0,W),y:rr(150,198),vx:rr(-10,10),vy:-rr(20,60),life:rr(.8,1.6),C,s:rnd()*9,w:1})}
      if(rage&&rnd()<dt*.35)S.bolt(rr(150,312),-30,rr(170,310),rr(10,60),B.C,.22,{w:1.4})}

    // ---- one picture. scene: {H the height in art pixels, sky its top colour, back, boss, top: canvases of small effects (top: numbers and signs, over all the light), crowd: [[picture,x,y], …]}
    S.frame=(scene,dt)=>{
      const t0=performance.now(),H=scene.H,top=H-BH,held=stop>0;dt=still?0:Math.min(.05,dt);gap=mix(gap,dt,.04);if(!held)now+=slowed>0?dt*.4:dt;const step=held?0:slowed>0?dt*.4:dt;pulse+=dt;
      rage+=((rageTo?1:0)-rage)*Math.min(1,dt*3);const Z=lite>1?1:2,OW=W*Z,OH=H*Z;if(out.width!==OW||out.height!==OH){out.width=OW;out.height=OH}if(air.height!==H){air.height=mid.height=floor.height=H}
      acts=acts.filter(a=>now-a.at<a.life);const live=l=>l.filter(o=>now-o.at<o.life);cams=live(cams);darks=live(darks);shakes=live(shakes);
      // the camera: the newest move leads. It never shows anything outside the picture
      let z=1,cx=W/2,cy=BH-H/2;for(const m of cams){const v=ez(cl((now-m.at)/m.i))*ez(cl((m.life-(now-m.at))/m.o));z=mix(z,m.z,v);cx=mix(cx,m.x,v);cy=mix(cy,m.y,v)}
      let am=0;for(const s of shakes)am=Math.max(am,s.a*Math.pow(1-(now-s.at)/s.life,1.3));if(held&&am>1)am*=.6;const n=Math.floor(pulse*38),sx=am*(fxRand(n,3)*2-1),sy=am*(fxRand(n,4)*2-1)*.8;z=Math.max(z,1+am*.011);
      const vw=W/z,vh=H/z,left=cl(cx-vw/2+sx,0,W-vw),up=cl(cy-vh/2+sy,-top,BH-vh),view=()=>c.setTransform(Z*z,0,0,Z*z,Math.round(-left*Z*z),Math.round(-up*Z*z));
      let dark=0,night=B?B.night:'#050a2a';for(const d of darks){const v=d.a*env(now-d.at,d.life,d.i,d.o);if(v>dark){dark=v;if(d.k)night=d.k}}dark=Math.max(dark,rage*.3);
      c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.imageSmoothingEnabled=false;c.fillStyle=scene.sky||'#152356';c.fillRect(0,0,OW,OH);view();
      if(punch&&now-punch.at>punch.life&&!held)punch=null;
      if(punch){black(scene);return void(cost=mix(cost,performance.now()-t0,.05))}
      const b=scene.back;if(b){c.drawImage(b.c,b.x,b.y);if(top>0){c.drawImage(b.c,0,0,W,1,0,-top-2,W,top+2);c.fillStyle=scene.sky;for(let y=0;y<top;y+=4){c.globalAlpha=Math.min(1,(y+4)/Math.min(top,70));c.fillRect(0,-y-4,W,4)}c.globalAlpha=1}}
      const lay=(l,q)=>{for(const a of acts)if(a.lay===l&&now>=a.at)a.f(q,now-a.at)},veil=a=>{if(a>.01){c.globalAlpha=a;c.fillStyle=night;c.fillRect(-9,-top-9,W+18,H+18);c.globalAlpha=1}};
      veil(dark*.82);c.imageSmoothingEnabled=true;lay('sky',c);
      // a glow behind it that breathes, so it never looks cut out of paper
      if(B&&scene.boss){c.globalCompositeOperation='lighter';spot(c,B.heart[0],B.heart[1]-6,120+sin(pulse*1.6)*6,B.C[2],.1+dark*.2+rage*.24);c.globalCompositeOperation='source-over'}
      const paint=(q,l)=>{q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,W,H);q.setTransform(1,0,0,1,0,top);lay(l,q);q.globalAlpha=1};
      c.imageSmoothingEnabled=false;paint(fq,'floor');c.drawImage(floor,0,-top);
      const p=scene.boss;if(p){c.drawImage(p.c,p.x,p.y);const T=tinted&&now-tinted.at<tinted.life?tinted:null,hot=T?T.a*(1-(now-T.at)/T.life):0;
        if(dark>.05){mq.globalCompositeOperation='source-over';mq.clearRect(0,0,W,BH);mq.drawImage(p.c,p.x,p.y);mq.globalCompositeOperation='source-atop';const g=mq.createLinearGradient(0,G-6,0,G+6);g.addColorStop(0,rgba(night,0));g.addColorStop(1,night);mq.fillStyle=g;mq.fillRect(0,0,W,BH);mq.globalCompositeOperation='destination-in';mq.fillRect(0,0,W,BH);c.globalAlpha=dark*.74;c.drawImage(mask,0,0);c.globalAlpha=1}
        if(hot>.02||rage>.05){mq.globalCompositeOperation='source-over';mq.clearRect(0,0,W,BH);mq.drawImage(p.c,p.x,p.y);mq.globalCompositeOperation='source-atop';if(rage>.05){const g=mq.createLinearGradient(0,G,0,30);g.addColorStop(0,rgba(B.C[2],.55));g.addColorStop(1,rgba(B.C[2],0));mq.fillStyle=g;mq.fillRect(0,0,W,BH);c.globalAlpha=rage*(.55+.25*sin(pulse*5));c.drawImage(mask,0,0)}if(hot>.02){mq.fillStyle=T.k;mq.fillRect(0,0,W,BH);c.globalAlpha=hot;c.drawImage(mask,0,0)}c.globalAlpha=1}}
      paint(dq,'mid');c.drawImage(mid,0,-top);const people=()=>{for(const[a,x,y]of scene.crowd)c.drawImage(a.c,x+a.x,y+a.y)};veil(dark*.3);people();
      if(!still&&B&&step)breathe(step,dark);
      if(scene.fx)c.drawImage(scene.fx,0,0);
      paint(aq,'air');particles(aq,step);c.drawImage(air,0,-top);
      // everything bright in front glows a little, and a lot in the dark
      if(!lite){sq.setTransform(1,0,0,1,0,0);sq.globalCompositeOperation='source-over';sq.clearRect(0,0,80,64);sq.imageSmoothingEnabled=true;if(scene.fx){sq.globalAlpha=.35;sq.drawImage(scene.fx,0,0,W,BH,0,64*top/H,80,64*BH/H);sq.globalAlpha=.8}sq.drawImage(mid,0,0,W,H,0,0,80,64);sq.drawImage(air,0,0,W,H,0,0,80,64);sq.globalAlpha=1;c.imageSmoothingEnabled=true;c.globalCompositeOperation='lighter';c.globalAlpha=.1+dark*.3;c.drawImage(small,0,0,80,64,0,-top,W,H);c.drawImage(small,0,0,80,64,-5,-top-5,W+10,H+10);c.globalAlpha=1}
      c.imageSmoothingEnabled=true;c.globalCompositeOperation='lighter';lay('light',c);c.globalCompositeOperation='source-over';if(dark>.05){c.imageSmoothingEnabled=false;c.globalAlpha=.6;people();c.globalAlpha=1}lay('top',c);
      c.setTransform(1,0,0,1,0,0);if(!edge){edge=sheet(80,56);const q=edge.getContext('2d'),g=q.createRadialGradient(40,30,26,40,28,54);g.addColorStop(0,'rgba(2,4,24,0)');g.addColorStop(1,'rgba(2,4,24,.9)');q.fillStyle=g;q.fillRect(0,0,80,56)}
      if(!still){c.globalAlpha=.25+dark*.6;c.drawImage(edge,0,0,OW,OH);if(rage>.05&&B){c.globalAlpha=rage*(.22+.1*sin(pulse*3.2));c.drawImage(rim(B.C[2]),0,0,OW,OH)}c.globalAlpha=1}
      lay('lens',c);c.globalAlpha=1;if(scene.top){view();c.imageSmoothingEnabled=false;c.drawImage(scene.top,0,0)}
      // a slow phone gets less of it: first no glow and fewer sparks, then a coarser picture
      cost=mix(cost,performance.now()-t0,.05);if(++frames%40===0&&(cost>11||gap>.034)&&lite<2){lite++;cost=5;gap=.02}
    };
    // the moment of a great blow, held while the fight pauses: everybody a pale shape against the dark, and lines from where it hit
    function black(scene){const{x,y,C}=punch,top=scene.H-BH;c.fillStyle='#05030f';c.fillRect(-9,-top-9,W+18,scene.H+18);c.fillStyle=C[2];c.beginPath();for(let i=0;i<34;i++){const a=i/34*TAU+fxRand(i,1)*.12,w=.012+fxRand(i,2)*.045,r0=24+fxRand(i,3)*40;c.moveTo(x+cos(a)*r0,y+sin(a)*r0);c.lineTo(x+cos(a-w)*460,y+sin(a-w)*460);c.lineTo(x+cos(a+w)*460,y+sin(a+w)*460)}c.fill();
      const shape=(k,f)=>{mq.globalCompositeOperation='source-over';mq.clearRect(0,0,W,BH);f();mq.globalCompositeOperation='source-atop';mq.fillStyle=k;mq.fillRect(0,0,W,BH);c.drawImage(mask,0,0)};c.imageSmoothingEnabled=false;
      if(scene.boss){shape(C[1],()=>mq.drawImage(scene.boss.c,scene.boss.x-1,scene.boss.y-1));shape('#0b0820',()=>mq.drawImage(scene.boss.c,scene.boss.x+1,scene.boss.y+1))}
      if(scene.fx){shape(C[1],()=>{mq.drawImage(scene.fx,-1,-1);mq.drawImage(scene.fx,1,0)});shape('#0b0820',()=>mq.drawImage(scene.fx,0,0))}
      shape('#ffffff',()=>{for(const[a,X,Y]of scene.crowd)mq.drawImage(a.c,X+a.x,Y+a.y)});
      c.globalCompositeOperation='lighter';spot(c,x,y,86,C[1],1);spot(c,x,y,150,C[2],.8);c.globalCompositeOperation='source-over';c.fillStyle='#ffffff';c.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU+.2,r=i%2?16:62,b=a+TAU/16;c.lineTo(x+cos(a)*r,y+sin(a)*r*.8);c.lineTo(x+cos(b)*7,y+sin(b)*7)}c.fill()}

    function particles(q,dt){let w=0;for(const o of parts){const t=now-o.at;if(t>=o.life)continue;parts[w++]=o;const u=t/o.life;if(dt){const d=Math.exp(-o.drag*dt);o.vx*=d;o.vy=o.vy*d+o.g*dt;if(o.T){o.T.push(o.x,o.y);if(o.T.length>14)o.T.splice(0,2)}o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.va)o.a+=o.va*dt;if(o.k==='mote')o.x+=sin(t*4+o.s)*dt*9}
        const k=o.C&&o.C[u<.25?0:u<.55?1:u<.85?2:3];
        if(o.k==='spark'){const l=o.len;if(o.y>BH-2)continue;q.strokeStyle=k;q.lineWidth=u<.6?o.w:1;q.beginPath();q.moveTo(o.x,o.y);q.lineTo(o.x-o.vx*l,o.y-o.vy*l);q.stroke()}
        else if(o.k==='mote'){if(u>.7&&(t*20|0)%2)continue;px(q,o.x,o.y,o.w,o.w,k)}
        else if(o.k==='puff'){const r=Math.max(2,Math.round(o.r*(.55+.6*eo(u))));q.drawImage(puff(r,o.C,u>.8?3:u>.6?2:u>.4?1:0),Math.round(o.x-r),Math.round(o.y-r))}
        else if(o.k==='star'){const T=o.T;for(let i=0;i<T.length;i+=2){const v=i/T.length;px(q,T[i],T[i+1],1,1,o.C[v>.6?u<.5?1:2:u<.4?2:3])}if(u<.75||(t*22|0)%2)px(q,o.x-.5,o.y-.5,2,2,u<.5?'#ffffff':o.C[1])}
        else if(o.k==='shard'){const r=o.r*(1-u*.4);q.fillStyle=o.C[2];q.beginPath();for(const[a,l]of[[0,1.5],[2.2,.8],[3.6,.9]])q.lineTo(o.x+cos(o.a+a)*r*l,o.y+sin(o.a+a)*r*l);q.fill();q.fillStyle=o.C[0];q.beginPath();for(const[a,l]of[[0,1.5],[2.2,.8],[2.9,.2]])q.lineTo(o.x+cos(o.a+a)*r*l,o.y+sin(o.a+a)*r*l);q.fill()}
        else if(o.k==='page'){const f=cos(t*7+o.r*3),r=o.r,ca=cos(o.a),sa=sin(o.a),P=(a,b)=>[o.x+ca*a*r-sa*b*r*f,o.y+sa*a*r+ca*b*r*f];q.globalAlpha=u>.8?(1-u)/.2:1;q.fillStyle=f>0?'#fffaea':'#d8c8a4';q.beginPath();for(const v of[[-.7,-1],[.7,-1],[.7,1],[-.7,1]])q.lineTo(...P(...v));q.fill();if(f>.35){q.strokeStyle='#8a7fa6';q.lineWidth=1;q.beginPath();for(const b of[-.5,0,.5]){q.moveTo(...P(-.45,b));q.lineTo(...P(.4,b))}q.stroke()}q.globalAlpha=1}
      }parts.length=w}
    return S;
  }
  return{make,BOSS};
})();
