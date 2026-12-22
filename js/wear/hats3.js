'use strict';
// shop pieces, second collection (js/unlocks.js prices them): hats. Rows and columns count from the hair's corner, as in js/wardrobe.js:
// the hair fills columns 1 to 17, the eyes are at columns 11 and 14, rows 9 to 11, so nothing hangs lower than row 8 in front of them.
// These are plotted with a few tools instead of typed. A moving one also has pose(P): its picture for a pose, one of four.
(()=>{
  const round=Math.round,sin=Math.sin,PI=Math.PI;
  const dark=c=>'#'+[1,3,5].map((i,k)=>round(parseInt(c.slice(i,i+2),16)*[.36,.3,.42][k]+[14,8,20][k]).toString(16).padStart(2,'0')).join('');
  const KEYS='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~';
  // a little canvas from (x0,y0) to (x1,y1); what is drawn on it becomes {map,c} for the wardrobe
  const canvas=(x0,y0,x1,y1,draw)=>{
    const g=new Map(),at=(x,y)=>g.get(x+','+y),S={at,cut(l){for(const k of l)g.delete(k);return S}, // holes
      // one part; sep darkens the edge of what it covers, so parts read apart
      part(px,sep){const own=new Map();for(const[x,y,c]of px){const X=round(x),Y=round(y);if(c&&X>=x0&&X<=x1&&Y>=y0&&Y<=y1)own.set(X+','+Y,c)}
        if(sep){const e=new Set();for(const k of own.keys()){const[x,y]=k.split(',').map(Number);for(const q of[[x-1,y],[x+1,y],[x,y-1],[x,y+1]]){const n=q.join();if(!own.has(n)&&g.has(n))e.add(n)}}for(const n of e)g.set(n,dark(g.get(n)))}
        for(const[k,c]of own)g.set(k,c);return S},
      // a typed picture
      put(rows,c,x,y,sep){return S.part(rows.flatMap((r,j)=>[...r].flatMap((k,i)=>k==='.'?[]:[[x+i,y+j,c[k]]])),sep)},
      // a ball lit from the upper left, in as many tones as the ramp has; f(x,y,tone,nx,ny) may change a pixel (null leaves it out)
      ball(cx,cy,rx,ry,r,sep,f){const o=[],n=r.length;for(let y=Math.floor(cy-ry);y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx);x<=cx+rx+1;x++){const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;if(d>1)continue;
          const l=-.45*u-.68*v+.58*Math.sqrt(1-d),t=n===5?l>.9?4:l>.6?3:l>.2?2:l>-.2?1:0:n===3?l>.8?2:l>.1?1:0:l>.88?3:l>.4?2:l>-.08?1:0;const c=f?f(x,y,t,u,v):r[t];if(c)o.push([x,y,typeof c==='number'?r[c]:c])}return S.part(o,sep)},
      // a tapering curve through points [x,y,radius] (horns, tails, tentacles)
      horn(p,r,sep,f){const m=new Map(),N=p.length-1;for(let i=0;i<=70;i++){const t=i/70*N,a=Math.min(N-1,Math.floor(t)),k=t-a,q=[0,1,2].map(j=>{const A=p[Math.max(0,a-1)][j],B=p[a][j],C=p[a+1][j],D=p[Math.min(N,a+2)][j];return .5*(2*B+(C-A)*k+(2*A-5*B+4*C-D)*k*k+(3*B-A-3*C+D)*k*k*k)}),w=Math.max(.5,q[2]);
          for(let y=Math.floor(q[1]-w);y<=q[1]+w+1;y++)for(let x=Math.floor(q[0]-w);x<=q[0]+w+1;x++){const u=(x-q[0])/w,v=(y-q[1])/w;if(u*u+v*v>1)continue;const l=-.5*u-.75*v,z=l>.45?3:l>-.2?2:l>-.65?1:0;m.set(x+','+y,[x,y,f&&f(i/70,z,x,y)||r[Math.min(r.length-1,z)]])}}return S.part([...m.values()],sep)},
    };
    draw(S);
    const c={},key={};let n=0;const map=[];
    for(let y=y0;y<=y1;y++){let r='';for(let x=x0;x<=x1;x++){const v=at(x,y);if(!v){r+='.';continue}if(!key[v]){key[v]=KEYS[n++];c[key[v]]=v}r+=key[v]}map.push(r)}
    return{x:x0,y:y0,map,c};
  };
  // which of four pictures a pose shows: the four of standing still in turn, and a flutter in the other moves
  const phase=P=>{const h=P.head[1],b=P.body;if(!b[0]&&P.hand[0]===20&&P.hand[1]===25){if(P.face==='blink')return 3;if(h===1)return 1;if(b[1]===1)return 2;if(!b[1])return 0}
    return((round(P.cape*3+b[1]*2+b[0]+P.near[0]+P.far[1]*2+P.hand[1])%4)+4)%4};
  const hat=(more,draw,moving)=>{const pics=[],pic=n=>pics[n]||(pics[n]=canvas(-8,-10,24,16,S=>draw(S,n)));return{...more,...pic(0),...(moving?{pose:P=>pic(phase(P))}:{})}};
  WARDROBE.canvas=canvas;WARDROBE.phase=phase;WARDROBE.hat=hat; // js/wear/faces2.js and hats4.js use them too

  const GOLD=['#80511c','#c08428','#f0bd48','#ffe99a'],SNOWY=['#a9b2cb','#dfe6f2','#ffffff'];
  // the lower edge of a hat that is pulled down over the head: rows y0 to y1, round at the sides
  const band=(S,y0,y1,f,sep)=>S.part(Array.from({length:(y1-y0+1)*19},(_,i)=>{const x=i%19,y=y0+Math.floor(i/19);return[x,y,x>=(y===y1?2:1)&&x<=(y===y1?16:17)?f(x,y):null]}),sep);

  Object.assign(WARDROBE.hats,{
    // a beanie sewn from four bright panels, with a little brim and a propeller on top
    propeller:hat({clip:3},(S,n)=>{
      const P=[['#8f1f2c','#d1343c','#f4625a','#ffa596'],['#b0701a','#eba92c','#ffd34a','#fff0a0'],['#1f4a8f','#2f77d0','#58a8f2','#b5dcff'],['#1f6b3a','#37a350','#6fd06a','#c0f5a4']];
      S.ball(9,3,8.6,7.8,[0,1,2,3],0,(x,y,t,u,v)=>{if(y>3)return null;const m=u/Math.sqrt(Math.max(.02,1-v*v)),k=m<-.5?0:m<.08?1:m<.66?2:3,seam=[-.5,.08,.66].some(e=>m>=e&&m<e+.11);
        return P[k][Math.max(0,t-(seam?1:0)-(y===3?1:0))]});
      S.put(['.4333322.','144333322','.11111111'],{1:'#1b3a70',2:'#2f77d0',3:'#58a8f2',4:'#b5dcff'},13,2,1); // brim
      S.put(['Yy','yo'],{Y:GOLD[3],y:GOLD[2],o:GOLD[1]},8,-6).put(['Ww'],{W:'#eef2fa',w:'#a9b2cb'},8,-7);
      const w=[4.6,3,1.4,3][n],back=n===3,A=['#a3243a','#e8434f','#ff8a80','#ffd0c4'],B=['#a86a10','#f0a828','#ffd95a','#fff6c0'];
      S.ball(8.5-w,-8.4+(back?.8:0),w,1.7,back?B:A,1).ball(9.5+w,-7.8-(back?.8:0),w,1.7,back?A:B,1).put(['Yy','yo'],{Y:GOLD[3],y:GOLD[2],o:GOLD[1]},8,-9,1);
    },1),

    // a broad woodland mushroom: pale warts, gills under the rim, and a baby mushroom growing on it
    mushroom:hat({clip:3},S=>{
      const R=['#7a1b30','#b52d35','#df5038','#f98a54','#ffc48c'],C=['#c2a083','#e8d2b0','#fff4dc','#ffffff'];
      S.part(Array.from({length:17*4},(_,i)=>{const x=1+i%17,y=1+Math.floor(i/17),e=y===4?3:y===3?1:0;return x<1+e||x>17-e?null:[x,y,y===1?'#8f6a5a':(x+(x>9?1:0))%2?C[1]:x<9?C[2]:C[0]]}).filter(Boolean)); // gills
      S.ball(9,1.5,11.6,11.4,R,1,(x,y,t,u)=>y>1+(Math.abs(u)<.8?.6:0)+(Math.abs(x-9)%5<2?0:.5)?null:t);
      for(const[x,y,a,b]of[[3.4,-4.2,2.4,1.7],[9.6,-6.6,2,1.2],[10.4,-1.8,2.1,1.6],[17.4,-2.4,1.5,1.5],[0,0,1.2,1.1],[5.6,.4,1.1,.8]])S.ball(x,y,a,b,C,0);
      S.put(['.443..','4w4w32','333221','..Cc..','..Cc..'],{1:R[0],2:R[1],3:R[2],4:R[3],w:'#fff4dc',C:C[2],c:C[1]},14,-10,1);
    }),

    // two layers of sponge with cream and strawberries between, and one big strawberry on top
    shortcake:hat({clip:3},S=>{
      S.put([
        '..................',
        '..................',
        '..................',
        '...CC.........CC..',
        '..CWWc.......CWWc.',
        '.CWWWCcCCCCCcCWWCc',
        'CWWWWWWWWWWWWWWCCc',
        'WWWWWWWWWWWWCCCCCc',
        'WCWWCWWCCWWWCCWCcc',
        'bWbbWbbbCbbWbbCbBB',
        'hhbbhbbbbbbbbbbbBB',
        'CCrRCCrRrCCrRCCrdc',
        'WrRprWrRprWrRpWrdc',
        'hhhbbbbbbbbbbbbBBB',
        '.bbbbbbbbbbbbbBBB.'],{C:'#efe6ee',W:'#ffffff',c:'#c6b9d0',b:'#f0c878',h:'#ffe6ae',B:'#c48a45',r:'#d92f42',R:'#ff6a6a',p:'#ffc0b8',d:'#96203a'},0,-11);
      S.put([
        '...gGg..',
        '.rRRRrd.',
        'rRwRRrrd',
        'rRRyRryd',
        'rRyRrrdd',
        '.rRryrd.',
        '..rrdd..'],{r:'#e0303f',R:'#ff6257',w:'#ffe0d4',y:'#ffd98a',d:'#9a1c38',g:'#2f8f4a',G:'#8fdc70'},5,-10,1);
      S.part([[2,-3,'#ffb2c4'],[8,-3,'#ff9fb4'],[12,-4,'#8fdcff'],[15,-3,'#ffd95a'],[4,-4,'#ffd95a']]); // sugar sprinkles
    }),

    // an iron cap with a gold rim and rivets, and two great curling horns
    viking:hat({clip:3},S=>{
      const I=['#2f3850','#4c5878','#7585a6','#a3b3ce','#e6eefa'],H=['#7a5a3e','#c09a6c','#ecd3a2','#fff6d8'],h=(t,z)=>t>.86?['#2e2230','#4a3640','#6e5450','#8f7462'][z]:Math.floor(t*11)%3===2&&z<3?H[Math.max(0,z-1)]:H[z];
      S.horn([[16,1,2.8],[20,.5,2.6],[22.4,-3,2],[22,-7,1.3],[20,-9.4,.5]],H,0,h);
      S.ball(9,3,8.8,9.4,I,1,(x,y,t)=>y>1?null:t);
      S.part(Array.from({length:9},(_,j)=>[[10+(j<2?0:j<6?.4:1),-6+j,GOLD[3]],[11+(j<2?0:j<6?.4:1),-6+j,GOLD[1]]]).flat(),1); // the ridge
      S.horn([[2,1,2.8],[-2.5,.8,2.7],[-5.5,-2.5,2.1],[-5.8,-6.6,1.4],[-4,-9.4,.5]],H,1,h);
      band(S,1,3,(x,y)=>y===1?GOLD[x<11?3:2]:y===2?((x-2)%4===0?'#fffbe0':(x-2)%4===1?GOLD[0]:GOLD[x<12?2:1]):GOLD[x<8?1:0],1);
      S.part([[1,-1,0],[1,0,0],[2,2,0],[0,1,0],[0,2,0]].map(([a,b])=>[a,b,GOLD[2]]),1).ball(1.6,1.4,2,2.4,GOLD,1).ball(16.8,1.4,1.7,2.4,GOLD,1);
    }),

    // a calico cat asleep on the student's head: paws over the fringe, tail hanging down behind
    napcat:hat({fit:1},(S,n)=>{
      const W=['#b8a4a8','#e3d5d0','#fff8f0','#ffffff'],O=['#a8541f','#dd8430','#f7a94e','#ffd08a'],K=['#241c2c','#3a3040','#54485a','#786a7c'],up=[0,.3,.6,.3][n];
      S.horn([[1.5,-1,1.7],[-1.8,0,1.7],[-2.6,3.4,1.6],[-1.4+(n===2?-.6:0),6.4,1.5],[.6+(n===2?-.8:0),7.4,1.2]],O,1,(t,z)=>t>.8?K[z]:Math.floor(t*10)%3===1?O[Math.max(0,z-1)]:O[z]);
      S.ball(6,-1.6-up/2,7.6,4.6+up/2,W,1,(x,y,t,u,v)=>y>2?null:(x-3)**2/9+(y+4)**2/6<1?O[t]:(x-8.4)**2/4.4+(y+4.8)**2/4<1?K[t]:x<0&&y>-3?O[t]:t);
      S.horn([[1.6,1.4,1.5],[5,1.7,1.3]],W,1); // a hind paw tucked under
      S.put(['.k....o.','kKk..oOo','kpKkkopO'],{k:K[1],K:K[2],o:O[1],O:O[2],p:'#ff9fb8'},9,-7,1); // ears
      S.ball(13,-1.6,5,3.9,W,1,(x,y,t)=>y<-2&&x>13?O[t]:y<-2.4&&x<12?K[t]:t);
      S.put(['k..k.k..k','.kk...kk.','...ppp...','....p....'],{k:'#2b2233',p:'#f07f98'},9,-2).part([[9,0,'#ffc6d0'],[17,0,'#ffc6d0'],[12,1,'#b8a4a8'],[14,1,'#b8a4a8']]);
      S.put(['WW','Ww','wp'],{W:W[3],w:W[1],p:'#f0a0b0'},10,2,1).put(['WW','Ww','wp'],{W:W[3],w:W[1],p:'#f0a0b0'},15,2,1); // front paws
      const z=[[19,-6],[20,-7],[21,-7],[20,-6]][n];S.put(['zzzz','..z.','.z..','zzzz'],{z:'#d4ecff'},z[0],z[1]-1);
    },1),

    // a round glass bowl with a goldfish, a water plant and coloured pebbles
    fishbowl:hat({clip:3},(S,n)=>{
      const Q=['#1c5f9f','#2f86c8','#56b2e6','#8fd6f7','#c8f0ff'];
      S.ball(9,-3.2,9,7.4,Q,0,(x,y,t,u,v)=>{if(y>3||y<-9)return null;const d=u*u+v*v;if(y<-6)return d>.8?'#ffffff':x<8?'#e4f7ff':'#c9e8f8';if(y===-6)return'#f2fcff';return d>.86?(u+v<0?'#dff6ff':'#8cc8ea'):y>1?null:t});
      S.part(Array.from({length:30},(_,i)=>{const x=2+i%15,y=2+Math.floor(i/15);return[x+(y===3?0:0),y,Math.abs(x-9)>(y===3?6:7)?null:['#ff9fb8','#ffe27a','#ffffff','#9ad8a0','#c9a4f0'][(x*3+y*4)%5]]}));
      S.part([[3,1],[4,0],[3,-1],[3,-2],[4,-3],[4,-4]].flatMap(([x,y],i)=>[[x+(i>2&&n%2?1:0),y,'#2f9a52'],[x+1+(i>2&&n%2?1:0),y,'#7fd36e']])).part([[15,1,'#2f9a52'],[15,0,'#7fd36e'],[14,-1,'#2f9a52']]);
      S.part(Array.from({length:11},(_,i)=>[4+i,-10,i<1||i>9?'#9cc4dc':i<7?'#ffffff':'#d4ecf8']),1); // the rim
      const F={r:'#d8401e',o:'#ff7a28',O:'#ffb04a',y:'#ffe08a',w:'#fff4dc',k:'#1c1426',W:'#ffffff'};
      S.put([n%2?'.r..oooo..':'rr..oooo..','.rr'+'oOOOOo.','..roOOOWko','.rr'+'oOyyoow',n%2?'.r..owww..':'rr..owww..'],F,4+[0,1,2,1][n],-4,1);
      S.part([[14,-4-[0,1,2,1][n],'#ffffff'],[13,-6+(n%2),'#ffffff'],[3,-5,'#ffffff'],[2,-4,'#ffffff'],[2,-3,'#ffffff'],[16,-1,'#eafaff']]);
    },1),

    // a small volcano, always a little bit busy
    volcano:hat({clip:3},(S,n)=>{
      const R=['#2c1f30','#49343f','#6d4f50','#977062','#c49a7c'],L=['#c8281e','#ff6a24','#ffb52e','#fff0a0'],rnd=(x,y)=>{const v=sin(x*12.99+y*78.23)*43758.5;return v-Math.floor(v)};
      S.ball(15.6+(n%2)*.4,-8.4,2.4,1.7,['#5b5878','#8380a4','#b0aeca','#dcdcf0']).ball(18.6+(n%2)*.4,-9,1.7,1.2,['#5b5878','#8380a4','#b0aeca','#dcdcf0'],1);
      const hw=y=>3.6+Math.pow((y+6)/9,1.35)*6;
      const o=[];for(let y=-6;y<=3;y++)for(let x=-1;x<=19;x++){const u=(x-9)/hw(y);if(Math.abs(u)>1)continue;const l=-u*.9+.15+(rnd(x,y)-.5)*.7+(Math.floor(x*.7+y*.4)%2?.15:-.1);o.push([x,y,R[l>.75?4:l>.35?3:l>-.15?2:l>-.6?1:0]])}S.part(o,1);
      S.part([[6,-6],[7,-6],[8,-6],[9,-6],[10,-6],[11,-6],[12,-6]].map(([x,y],i)=>[x,y,L[i<2||i>4?1:3]])).part([[7,-7],[8,-7],[9,-7],[10,-7],[11,-7]].map(([x,y],i)=>[x,y,L[i%4?2:1]]));
      // lava running down: the bright part moves
      for(const p of[[[7,-5],[7,-4],[6,-3],[6,-2],[5,-1],[5,0]],[[10,-5],[10,-4],[11,-3],[11,-2],[11,-1],[12,0],[12,1],[12,2]]])
        p.forEach(([x,y],i)=>S.part([[x,y,(i+4-n)%4<1?L[3]:i<2?L[2]:L[1]],[x+1,y,i<4?L[1]:L[0]]]));
      // the fountain
      S.part([[8,-8],[9,-8],[10,-8],[9,-9]].map(([x,y])=>[x,y,L[3]])).part([[[7,-9],[11,-10],[13,-8],[5,-8]],[[6,-10],[12,-9],[14,-7],[4,-7]],[[9,-10],[7,-9],[12,-10],[5,-7]],[[8,-10],[11,-9],[6,-9],[13,-7]]][n].flatMap(([x,y])=>[[x,y,L[2]],[x,y+1,L[1]]]));
      // jungle round the foot, and one palm
      S.part(Array.from({length:19},(_,i)=>[[i,3,i%3===1?'#1f5a3a':'#2f8f4a'],[i,2,i%4===0||i%7===2?'#6cc46f':null]]).flat(),0);
      S.part([[16,2,'#a8703f'],[16,1,'#c98f55'],[16,0,'#a8703f'],[17,-1,'#c98f55']],1).put(['.gG.Gg.','gGGGGGg','g.gGg.g'],{g:'#2f8f4a',G:'#8fdc70'},14,-4,1);
    },1),

    // a jellyfish that glows: a see-through bell, four bright rings, and long ribbons drifting down behind
    jellyhat:hat({clip:3},(S,n)=>{
      const V=['#4a2fa0','#6d48cc','#9a68ea','#c990fa','#ecc4ff'],sway=(y,k)=>round(sin(y*.55+k+n*PI/2)*1.15);
      const ribbon=(x,y0,y1,k,a,b)=>{const o=[];for(let y=y0;y<=y1;y++)o.push([x+sway(y,k),y,(y+k*2|0)%4===0?'#ffffff':y>y1-3?b:a]);S.part(o)};
      ribbon(-2,2,12,0,'#7df0ff','#3fb4e8');ribbon(20,2,9,1,'#7df0ff','#3fb4e8');
      S.horn([[1,2,1.2],[.4+sway(5,2)*.6,6,1.4],[1+sway(9,2)*.7,10,1.1],[-.4+sway(12,2)*.7,14,.6]],['#c04aa8','#f07ad0','#ffb0e6','#ffe0f6'],1); // a frilly arm
      ribbon(4,3,8,3,'#a8f8ff','#5fd0f4');ribbon(18,2,7,4,'#ffb0e6','#d86ac8');
      S.ball(9,2,10.4,11.6,V,1,(x,y,t,u,v)=>{if(y>1)return null;const d=u*u+v*v;return d>.9?(u<.3?'#a8f8ff':'#6fc8f4'):t});
      for(const[x,y]of[[4,-4],[9,-5],[14,-4]])S.put(['.ppp.','pP.Pp','p...p'],{p:'#ff9fe0',P:'#ffe6f8'},x-2,y);
      S.part([[3,-6,'#ffffff'],[4,-7,'#ffffff'],[5,-8,'#ffffff'],[2,-4,'#f4e4ff'],[12,-8,'#a8f8ff'],[16,-3,'#a8f8ff'],[7,-1,'#a8f8ff'],[12,0,'#a8f8ff'],[1,-1,'#a8f8ff']]);
      S.part(Array.from({length:21},(_,i)=>[[i-1,1,i%4<2?'#e4feff':'#a8f8ff'],[i-1,2,i<1||i>19?null:i%4===3?null:'#5fd0f4'],[i-1,3,i>1&&i<19&&i%4===1?'#3fb4e8':null]]).flat()); // the frill
    },1),

    // a black dragon's head worn as a helm: the student looks out from under its jaw
    dragonhelm:hat({clip:3},(S,n)=>{
      const D=['#14101f','#262038','#3f3659','#665a88','#9a8cc0'],B=['#6a4a30','#b8895a','#ecca90','#fff4d0'],E=['#a81e24','#ff5a24','#ffb52e','#fff2a0'];
      S.horn([[9,-4,1.7],[4,-8,1.7],[-1,-9.2,1.2],[-6,-8.6,.5]],B,0,(t,z)=>t>.8?B[Math.max(0,z-1)]:Math.floor(t*12)%3===2?B[Math.max(0,z-1)]:B[z]);
      // the neck guard: rows of scales behind the cheek
      for(let p=0;p<3;p++)S.part(Array.from({length:3},(_,j)=>Array.from({length:9},(_,i)=>{const x=i-2+(p>1?1:0),y=2+p*3+j,e=6-p*1.2-(j===2?.5:0);return x>e||j===2&&x<-1?null:[x,y,j===2?GOLD[x<2?2:1]:j===0?D[x<3?4:3]:(x+p)%3===0?D[1]:D[2]]})).flat().filter(Boolean),1);
      S.part([[-3,3,B[2]],[-4,2,B[3]],[-3,6,B[2]],[-4,5,B[3]],[-2,9,B[2]],[-3,8,B[3]]],1);
      // skull and snout
      S.ball(8,1,9.2,7.6,D,1,(x,y,t)=>y>4?null:t);
      const o=[];for(let x=13;x<=23;x++){const top=round(-3+(x-13)*.28+(x>20?(x-20)*.55:0)),low=x>21?2:3;for(let y=top;y<=low;y++)o.push([x,y,D[y===top?4:y===top+1?3:y===low?1:2]])}S.part(o,1);
      S.part([[21,0,E[1]],[21,-1,D[4]],[22,0,D[0]]]); // nostril
      S.part([[14,4],[15,4],[14,5],[17,4],[18,4],[17,5],[20,4],[21,4],[20,5],[11,4],[12,4],[11,5]].map(([x,y])=>[x,y,y===5?'#e8dcc8':'#ffffff'])); // teeth
      S.part([[10,3],[11,3],[12,3],[13,3],[14,3],[15,3],[16,3],[17,3],[18,3],[19,3],[20,3],[21,3]].map(([x,y])=>[x,y,GOLD[x<14?2:1]])).part([[1,3],[2,4],[3,4],[4,5],[5,5],[6,5],[7,4],[8,4],[9,3]].map(([x,y])=>[x,y,GOLD[2]]));
      // the burning eye under a gold brow
      S.put(['yYYyo..','.kkkkyo','.kEWEk.','..kkk..'],{y:GOLD[2],Y:GOLD[3],o:GOLD[1],k:'#0c0814',E:n%2?E[2]:E[1],W:E[3]},11,-3);
      S.horn([[7,-3,2],[2,-5.6,1.9],[-3.4,-5.4,1.3],[-7.4,-3.4,.5]],B,1,(t,z)=>Math.floor(t*12)%3===2?B[Math.max(0,z-1)]:B[z]);
      S.part([[9,-7],[10,-7],[9,-8],[12,-6],[13,-6],[12,-7],[6,-6]].map(([x,y])=>[x,y,E[y<-6?2:1]])).part([[4,0,D[4]],[6,1,D[4]],[3,2,D[4]],[8,0,D[4]],[5,3,D[3]],[9,2,D[3]]]); // spines and scales
      if(n!==0)S.part([[24,-1-n%3,E[1]],[23,-3-n%2,E[2]]]); // sparks from the nose
    },1),

    // a slim gold circlet, and over it the sun with four planets going round
    planets:hat({fit:1},(S,n)=>{
      const a0=[0,9,16,9][n],cx=9,cy=-3.6,rx=11.6,ry=2.7,at=a=>[cx+rx*Math.cos(a*PI/180),cy+ry*sin(a*PI/180)-Math.cos(a*PI/180)*1.6];
      const ring=front=>{const o=[];for(let a=front?0:180;a<=(front?180:360);a+=2){const[x,y]=at(a);o.push([x,y,front?'#c4d4ff':'#4f62b8'])}S.part(o)};
      const W=[
        [116,(x,y)=>S.ball(x,y,1.6,1.6,['#7a2320','#c2452e','#f07a4a','#ffc49a'],1)],
        [343,(x,y)=>S.ball(x,y,2.6,2.6,['#1c4a9a','#2f82d8','#6fc0f8','#dff6ff'],1,(X,Y,t)=>[[-1,-1],[-1,0],[0,0],[1,1],[1,-1]].some(([i,j])=>X===round(x)+i&&Y===round(y)+j)?['#1f6b3a','#3fae58','#8fe07a','#c8f5a8'][t]:t)],
        [172,(x,y)=>S.ball(x,y,3.1,3.1,['#8a5a2c','#cf9648','#f4cc80','#fff2c8'],1,(X,Y,t)=>Y===round(y)-1?Math.max(0,t-1):t).part([[-5,0],[-4,0],[4,0],[5,0],[-4,1],[-3,1],[-2,1],[-1,1],[0,1],[1,1],[2,1],[3,1],[4,1]].map(([i,j])=>[round(x)+i,round(y)+j,i<0?'#f0e4ff':'#c4aef0']))],
        [64,(x,y)=>S.ball(x,y,1.5,1.5,['#5a3a9a','#9068d8','#c8a4ff','#f6e8ff'],1)]];
      const draw=front=>W.forEach(([a,f])=>{const q=(a+a0)%360;if((q<180)===front)f(...at(q))});
      ring(false);draw(false);
      S.ball(9,-5,3.6,3.6,['#e8641e','#ff9c2e','#ffd24a','#fff6b8'],1);
      ring(true);draw(true);
      S.part([[14,-9],[2,-9]].flatMap(([x,y],i)=>(i+n)%2?[[x,y,'#ffffff']]:[[x,y,'#ffffff'],[x-1,y,'#8fb4ff'],[x+1,y,'#8fb4ff'],[x,y-1,'#8fb4ff'],[x,y+1,'#8fb4ff']]));
      S.put(['Y...Y...Y..W..Y.Y','YYYYyyyyyyWWWyyyo','.oooooooooooooooo'],{y:GOLD[2],Y:GOLD[3],o:GOLD[1],W:'#8fe8ff'},1,1,1);
    },1),
  });
})();
