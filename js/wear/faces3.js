'use strict';
// shop pieces, the ten worlds (js/unlocks.js prices them): faces, from the eyes' corner as in js/wear/faces2.js: the pupils are columns 1 and 4,
// rows 0 to 2, the mouth is at columns 2 and 3, row 3, the face ends at column 6, and the fringe is drawn over anything above row -1.
(()=>{
  const{canvas,phase}=WARDROBE,{sin,cos,PI,round,abs}=Math;
  const face=(more,draw,moving)=>{const pics=[],pic=n=>pics[n]||(pics[n]=canvas(-8,-9,16,12,S=>draw(S,n)));return{...more,...pic(0),...(moving?{pose:P=>pic(phase(P))}:{})}};
  const star=(S,x,y,big,a='#ffffff',b='#ffffff')=>S.part([[x,y,a],...(big?[[x-1,y,b],[x+1,y,b],[x,y-1,b],[x,y+1,b]]:[])]);
  Object.assign(WARDROBE.faces,{
    // a curly moustache of whipped cream with sugar sprinkles, a dot of cream on the nose and a bit of strawberry on the cheek
    creamface:face({},S=>{
      S.put([
        '.WW........WW.',
        'WwW........WwW',
        'WWw.WWWWWW.wWW',
        '.WWWWWwwWWWWW.',
        '..wwww..wwww..'],{W:'#ffffff',w:'#aebde6'},-4,0,1);
      S.part([[-1,3,'#ff6aa8'],[1,3,'#38b4f0'],[4,3,'#ffb820'],[7,3,'#ff6aa8'],[2,5,'#c8344c'],[3,5,'#c8344c'],[2,4,'#8a1c34'],[3,4,'#8a1c34'],[6,0,'#ffffff']]);
      S.put(['gG.','rRr','rrY','.r.'],{g:'#3f9a3c',G:'#8fdc6a',r:'#e02040',R:'#ff8a98',Y:'#ffe9a0'},-3,-2)}),
    // a sugar skull: white paint, flower petals round big dark eyes, a row of stitches for a smile, a marigold at the brow
    skullpaint:face({hide:1},S=>{
      S.put([
        'wwwwppwwppw',
        'wwwpkkwwkkp',
        'twwpkkwwkkp',
        'wtwpkkkkkkp',
        'swwwppwwpps',
        '.swkwkwkwk.',
        '..sswwwwss.'],{w:'#fffdf8',s:'#cfc6de',p:'#ff4f98',k:'#231a35',t:'#22b8b0'},-4,-1);
      S.part([[0,2],[5,2]].map(([x,y])=>[x,y,'#ff9a2a'])).part([[2,2,'#fffdf8'],[3,2,'#fffdf8'],[2,1,'#fffdf8'],[3,1,'#fffdf8'],[2,3,'#6a5a80'],[3,3,'#6a5a80'],[1,0,'#ffffff'],[5,0,'#ffffff'],[0,-1,'#ff9a2a'],[5,-1,'#ff9a2a'],[-3,3,'#ff9a2a']]);
      S.put(['.oOo.','oOYOo','OYrYO','oOYOo','.oOog','..gGg'],{o:'#e06a10',O:'#ff9a2a',Y:'#ffd05a',r:'#d8303c',g:'#2f8a3a',G:'#7ed060'},6,-6,1)}),
    // a toothy little dinosaur's snout, held on with a strap; it snaps
    dinosnout:face({},(S,n)=>{const j=[0,1,2,1][n],c={g:'#2f9a4a',G:'#5fd06a',L:'#b6f59a',d:'#1c6838',w:'#ffffff',r:'#d8384e',R:'#ff8a90',k:'#123322',y:'#f4e6a0',Y:'#d8c070',b:'#7a4a24'};
      S.put(['bbbb'],c,-5,3);
      S.put(['.dyyyyyyyyy..','..dYYYYYYYY..'],c,-1,6+j,1); // lower jaw
      if(j)S.put(['drrRRRRRr'],c,0,5+j-(j>1?0:0));if(j>1)S.put(['drrrrrrr'],c,0,6);
      S.part([1,3,5,7,9].map(x=>[x,5+j,'#ffffff']));
      S.put([
        '........gLLg..',
        '...gGGGGGkLGg.',
        'dgGGLLGGGGGGGg',
        'dgGdGGGdGGGGGg',
        '.dgggggggggggd'],c,-1,1,1);
      S.part([0,2,4,6,8,10].map(x=>[x,6,'#ffffff']))},1),
    // a big white headset; a line of light runs along the glass
    vrgoggles:face({hide:1},(S,n)=>{const g=['#0c1430','#16244e','#24386e'],b=[0,2,4,6][n];
      S.put([
        '...wWWWWWWWWWw..',
        'ss.WWWWWWWWWWWw.',
        'SSsWWkkkkkkkkkkw',
        'kksWwkkkkkkkkkkw',
        'SSsWwkkkkkkkkkkw',
        'ss.wwkkkkkkkkkww',
        '....wwwwwwwwww..',
        '....vvvvvvvvv...'],{W:'#ffffff',w:'#c0cae0',v:'#8a96b4',s:'#8a96b4',S:'#dfe6f4',k:g[1]},-6,-3,1);
      S.part(Array.from({length:10},(_,i)=>[i-1,1,abs(i-b-1)<2?'#e8ffff':'#18c8f0'])).part(Array.from({length:10},(_,i)=>[i-1,0,abs(i-b-1)<2?'#4fe0ff':g[0]])).part(Array.from({length:9},(_,i)=>[i-1,2,abs(i-b-1)<2?'#4fe0ff':g[0]]));
      S.part([[-1,-1,'#5a78c0'],[0,-1,'#5a78c0'],[1,-1,g[2]],[-2,-2,n%2?'#ff5ac8':'#ffa8e4'],[-5,0,n%2?'#4fe0ff':'#b8f6ff']])},1),
    // the festival mask with a puckered mouth, and a spotted cloth knotted under the chin
    hyottoko:face({hide:1},S=>{const c={P:'#ffcda4',C:'#ffe8d0',s:'#cc8c64',k:'#1c1626',w:'#ffffff',r:'#f0504c',R:'#ff8a78',b:'#2456b4',B:'#4f8cf0'};
      S.put([
        'bCPkkkPPPkkP.',
        'BCPPwwwPwwwP.',
        'bPPPwkwPwkwPs',
        'wPRRwkwPwkwPs',
        'BPrrPwPPPwPrs',
        'bBPPPPPPPPss.',
        '.wBPPPPPss...'],c,-5,-1,1);
      S.horn([[6.4,3.4,1.5],[8.6,3.2,1.2],[10,2.6,1.5]],['#c07c5c','#e8b090','#ffdcc0','#fff2e4'],1);
      S.put(['.rR.','rkkR','rkkr','.rr.'],{r:'#d8303c',R:'#ff8a80',k:'#4a1220'},10,1,1);
      S.put(['bBwBbBwBb','..BbwbBb.','...BwBbb.','....bBwb.','.....bb..'],c,-3,5,1)}),
    // ice grows off the brow, silver lashes, and a snowflake on the cheek
    frostsparkle:face({},(S,n)=>{const i='#8cdcff',I='#ffffff',c=['#2a6fc4','#4aa8f0','#a0e4ff','#ffffff'];
      S.part([[0,-1,I],[1,-1,I],[2,-1,i],[3,-1,i],[4,-1,I],[5,-1,I],[-1,0,I],[6,0,I],[0,0,i],[5,0,i]]);
      S.put(['i.I.i','.IiI.','IiWiI','.IiI.','i.I.i'],{i:'#4aa8f0',I:'#ffffff',W:n%2?'#ffffff':'#c8f4ff'},-5,1).part([[5,3,i],[4,4,i],[6,2,i]]);
      const sp=(a,l,w)=>{const C=cos(a*PI/180),D=sin(a*PI/180),x=7,y=1.4;S.horn([[x,y,w],[x+C*l*.62,y+D*l*.62,w],[x+C*l,y+D*l,.3]],c,1,(t,z)=>(round(t*8)+n)%4===0&&z>1?'#ffffff':c[z])};
      sp(-84,8.6,1.6);sp(0,7.6,1.7);sp(-44,10.6,2);
      const s=[[13,-1],[10,-9],[14,3],[15,-6]][n];star(S,s[0],s[1],1,I,i)},1),
    // a black mask with a smile of lights that jumps to the music
    ledmask:face({},(S,n)=>{const H=[[1,2,1,2,3,1,2,1],[2,1,3,2,1,3,1,2],[1,3,2,1,2,2,3,1],[2,1,2,3,1,2,2,1]][n],C=['#28f0a0','#28f0a0','#3fd8ff','#3fd8ff','#a070ff','#ff5ad0','#ff5ad0','#ffb040'],T=['#b0ffd8','#b0ffd8','#b8f4ff','#b8f4ff','#dcc4ff','#ffb8ec','#ffb8ec','#ffe0a0'];
      S.put([
        'mM..........',
        '.mMMMMMMMMMm',
        '..mkkkkkkkkm',
        '..mkkkkkkkkm',
        '..mkkkkkkkkm',
        '..mkkkkkkkkm',
        '..mmkkkkkkmm',
        '...mmmmmmmm.'],{m:'#39405e',M:'#6a74a4',k:'#0c0d18'},-4,1,1);
      H.forEach((h,i)=>{for(let j=0;j<h;j++)S.part([[i-1,6-j-([2,1,0,0,0,0,1,2][i]),j===h-1&&h>1?T[i]:C[i]]])});
      S.part([[-3,2,n%2?'#ff5ad0':'#3fd8ff']])},1),
    // a blue butterfly has come to sit on the nose; it opens and shuts its wings
    nosebutterfly:face({},(S,n)=>{const c={k:'#1a2a88',b:'#2458d8',B:'#2f8cf8',c:'#7fe4ff',w:'#ffffff',d:'#141432'};
      const W=[[
        '.kk..d.d..kk.',
        'kBBk..d..kBBk',
        'kBccBk.kBccBk',
        'kwBccBdBccBwk',
        '.kBcwBdBwcBk.',
        '..kBBbdbBBk..',
        '..kBcBdBcBk..',
        '..kwBk.kBwk..',
        '...kk...kk...'],[
        '.k.d.d.k.',
        'kBk.d.kBk',
        'kcBk.kBck',
        'kwcBdBcwk',
        '.kcBdBck.',
        '.kBbdbBk.',
        '.kcBdBck.',
        '.kwk.kwk.',
        '..k...k..'],[
        '...kkkk',
        'd.kBBBk',
        '.dkBcBwk',
        '.kBccBk',
        '.kBcwBk',
        '.dbBBk.',
        '.dbcBk.',
        '..kwBk.',
        '...kk..']][[0,1,2,1][n]].map(r=>r.slice(0,13));
      S.put(W,c,[3,5,6][[0,1,2,1][n]],-7,1);S.part([[7,2,'#141432'],[-2,3,'#ff9aa8'],[-1,3,'#ff9aa8'],[5,3,'#ff9aa8']]);
      const s=[[15,3],[13,-9],[14,-1],[14,-8]][n];star(S,s[0],s[1],n%2===0,'#ffffff','#7fe4ff')},1),
    // round brass goggles, tinted glass, a leather strap
    aviator:face({hide:1},S=>{
      S.put(['LlLlL.','lllll.','dldld.'],{L:'#b87444',l:'#8a4e28',d:'#5c3018'},-8,0,1).part([[-6,1,'#ffe08a']]);
      const lens=(x,y,r)=>S.ball(x,y,r,r,['#6e4312','#b5782a','#e8b04a','#ffe9a4'],1).ball(x,y,r-1.1,r-1.1,['#123c5c','#1c7a94','#38c0c0','#a8f8e4'],0);
      lens(5.6,.9,3);lens(-.4,.9,3.4);
      S.part([[-2,-.0,'#ffffff'],[-1,-1,'#ffffff'],[4,0,'#ffffff'],[5,-1,'#ffffff'],[1,2,'#a8f8e4'],[6,2,'#a8f8e4'],[3,1,'#6e4312'],[3,0,'#ffe9a4']]);
      S.part([[-4,1,'#ffffff'],[-1,4,'#6e4312'],[8,1,'#6e4312']])}),
    // half a mask of the sun: gold, rays past the cheek, a ruby at the brow, and light that wanders over it
    goldmask:face({},(S,n)=>{const G=['#8a4c10','#d08a1e','#ffc93c','#fff2a8'],H=['#c07818','#ffc93c','#fff2a8','#ffffff'];
      const ray=(a,l,w,i)=>{const C=cos(a*PI/180),D=sin(a*PI/180),x=6.6,y=-.4;S.horn([[x,y,w*1.1],[x+C*l*.55,y+D*l*.55,w],[x+C*l,y+D*l,.3]],i===n?H:G,0)};
      ray(-86,8,1.5,2);ray(-58,6.6,1.2,1);ray(-30,10,1.7,0);ray(-4,6.6,1.2,3);ray(24,9.4,1.6,2);ray(54,6,1.2,1);
      S.put([
        'gGGGGGGGGGGg',
        'gYGGGGGGGGGg',
        'dGYwkwGwkwGg',
        'dGGwkwGwkwGd',
        '.dgGGGGGGGg.',
        '.dgYgggggYd.',
        '..dgd...dg..',
        '...d.....d..'],{d:G[0],g:G[1],G:G[2],Y:G[3],w:'#ffffff',k:'#2a1210'},-4,-2,1);
      S.part([[0,-1],[1,-1],[2,-1],[3,-1],[4,-1],[5,-1],[1,2],[4,2]].map(([x,y])=>[x,y,G[0]]));
      S.ball(6.9,-.6,2.3,2.3,G,1).ball(6.9,-.6,1.3,1.3,['#8a1030','#c81e44','#f04864','#ffb0ba'],0);
      const s=[[-3,0],[-2,2],[3,2],[0,-1]][n];star(S,s[0],s[1],0);const q=[[15,2],[12,-9],[15,-7],[13,6]][n];star(S,q[0],q[1],1,'#ffffff','#ffe27a')},1),
  });
})();
