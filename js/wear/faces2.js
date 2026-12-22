'use strict';
// shop pieces, second collection (js/unlocks.js prices them): faces, from the eyes' corner as in js/wardrobe.js: the pupils are columns 1 and 4,
// rows 0 to 2, the mouth is at columns 2 and 3, row 3, the face ends at column 6, and the fringe is drawn over anything above row -1.
// A moving one also has pose(P), as in js/wear/hats3.js.
(()=>{
  const{canvas,phase}=WARDROBE,sin=Math.sin,PI=Math.PI;
  const face=(more,draw,moving)=>{const pics=[],pic=n=>pics[n]||(pics[n]=canvas(-8,-9,16,12,S=>draw(S,n)));return{...more,...pic(0),...(moving?{pose:P=>pic(phase(P))}:{})}};
  Object.assign(WARDROBE.faces,{
    // a big shiny red nose, round as a ball, that lights the face up
    rednose:face({},S=>S.part([[4,3,'#ff9c8c'],[5,4,'#ff9c8c'],[5,0,'#ffc0a8']]).ball(6.9,1.9,2.1,2.1,['#8f1228','#d81f34','#ff4a4a','#ff9a8a'],1).part([[6,1,'#ffffff'],[6,0,'#ffd0c8']])),
    // cardboard cinema glasses, one lens red and one blue
    cinema3d:face({hide:1},S=>S.put([
      'WWWWWWWWWWWWWw',
      'wwwwwWrRrWcCcw',
      '....wWRrdWCcbw',
      '....wWrddWcbbw',
      '.....wwwwwwww.'],{W:'#ffffff',w:'#c3cce0',r:'#e8283c',R:'#ff8a8a',d:'#a01430',c:'#22b4f0',C:'#a4f0ff',b:'#1470c0'},-6,-1)),
    // two big gold stars
    starshades:face({hide:1},S=>S.put([
      '....d..Y..d..Y..',
      '....ddYYyddYYyd.',
      'aaadYWYYydYWYYyd',
      '....dYYyodYYyod.',
      '....dyddodyddod.'],{d:'#6b2f12',a:'#a8551c',y:'#ffb81f',Y:'#ffe25a',W:'#ffffff',o:'#e08a1a'},-7,-1)),
    // blowing a bubble
    bubblegum:face({},(S,n)=>{const r=[3.7,2.4,3,3.4][n];S.part([[0,3,'#ff9fb8'],[-1,3,'#ff9fb8']]).ball(3.6+r,3.4+r*.3,r,r,['#c93a86','#f0609f','#ff93c4','#ffc4e0'],0).part([[3.6+r*.6,3.2-r*.3,'#ffffff'],[4.4+r*.6,3.2-r*.3,'#ffffff'],[3.6+r*.6,4.2-r*.3,'#ffffff'],[3.6+r*1.5,3.6+r*.8,'#ffe0f0']])},1),
    // sunglasses from an old video game, all steps
    pixelshades:face({hide:1},S=>S.put([
      'kkkkkkkkkkkkkkk',
      'KK..kbWBkkbWBkk',
      '.....kbWBkkbWk.',
      '.....kkbk..kbk.',
      '......kk....k..'],{k:'#10111c',K:'#2c2f44',b:'#3a4a8c',W:'#ffffff',B:'#8fb4ff'},-6,-1)),
    // white powder and bold red lines, like a kabuki hero
    kumadori:face({},S=>{const w='#fff6f0',s='#e6d2d4',r='#d8202e',R='#ff5a50';
      S.put([
        'wwwwwwwwwww',
        'wwwww.ww.ww',
        'swwww.ww.ww',
        '.swww.ww.ws',
        '..sww..wws.',
        '...swwwws..'],{w,s},-4,-1);
      S.part([[-4,-2],[-3,-1],[-2,-1],[-1,0],[0,0],[6,-1],[5,-1],[5,0],[-3,2],[-2,3],[-1,3],[6,1],[5,3]].map(([x,y])=>[x,y,r])).part([[-2,-2,R],[-1,-1,R],[0,-1,R],[-3,1,R],[5,2,R],[6,2,R],[2,3,'#b01428'],[3,3,'#b01428']])}),
    // a velvet mask edged with gold, with a plume at the side
    masquerade:face({},S=>{
      S.horn([[7,0,1],[9,-3,1.7],[9.6,-6.4,1.5],[8,-8.6,.6]],['#0f7a78','#1fb0a0','#5fe0c4','#c8fff0']).part([[8,-1,'#ffe99a'],[9,-3,'#ffe99a'],[9,-4,'#ffe99a'],[9,-5,'#ffe99a']]);
      S.put([
        'gGGGGGGGGGGGg',
        'gVVvWWvvWWvVg',
        '.gVvWWvvWWvvg',
        '..gvWWvvWWvg.',
        '...gggyyggg..'],{g:'#c08428',G:'#ffe99a',y:'#f0bd48',V:'#9a4fd0',v:'#6b2fa0',W:'#fff8ff'},-4,-1);
      const o=['1,0','1,1','1,2','4,0','4,1','4,2'];S.cut(o);
      S.part([[7,-1,'#ff5a7a'],[7,0,'#c8284a'],[8,-1,'#ffc0cc']])}),
    // one eye is a machine: a steel ring, a glowing lens and light running down the cheek
    cybereye:face({},(S,n)=>{const g=['#ff3a4a','#ff6a5a','#ff9a7a','#ff6a5a'][n],c=['#3ff0ff','#a8fbff'];
      S.put([
        'SSs.sSSSs.',
        'sSkSSkkkSs',
        'dsSsSkgWks',
        '.dssskggks',
        '..d.dskksd',
        '.....dsd..'],{S:'#e6edf8',s:'#9aa8c4',d:'#56617e',k:'#1a1428',g,W:'#ffffff'},-6,-2);
      S.part([[-5,0,c[1]],[-4,0,c[0]]]).part([[-1,4],[-2,4],[-3,3]].map(([x,y],i)=>[x,y,c[(i+n)%3?0:1]]))},1),
    // eyes that burn
    flameeye:face({hide:1},(S,n)=>{const F={r:'#d8301c',o:'#ff7a1e',y:'#ffc830',w:'#fff6b0',W:'#ffffff',k:'#2b1420'},j=n%2;
      S.put(j?['..r....','r.o.r..','.o.yo..','..oyy..']:['.r.....','..o.r..','r.yo...','.oyyo..'],F,-6,-2); // off the near eye
      S.put(j?['...r..','.r....','..or..','.oo..r','.yo.o.','yyyoo.','wyyor.','wyor..']:['.r....','...r..','..o...','.oo.r.','.yoo..','yyyor.','wyyo..','wyor..'],F,6,-7); // off the far eye, past the face
      S.put(['kk.','Wy.','Wy.','yo.'],F,0,-1).put(['kk','yW','yW','oy'],F,4,-1).part([[2,0,'#ffb08a'],[3,0,'#ffb08a'],[0,3,'#ff9a6a'],[5,3,'#ff9a6a']])},1),
    // tears full of stars: one runs down the cheek, the other drifts off into the air as a ribbon of galaxy
    galaxytears:face({},(S,n)=>{const G=['#4a34b8','#7a4ff0','#b86cff','#ff8ae0','#9ff0ff'],w=[0,.7,1.2,.7][n];
      S.horn([[5.2,2.6,.8],[7.6,4.2+w*.4,1.2],[10.4,3-w*.5,1.5],[11.6,-.6-w,1.5],[10.4,-4-w*.5,1.1],[12,-7,.5]],G,0,(t,z,x,y)=>(x*5+y*3+60)%11===0?'#ffffff':z>=3?G[4]:t<.22?G[z>1?4:3]:t<.5?G[z>1?3:2]:t<.8?G[z>1?2:1]:G[z>1?1:0]);
      S.put(['pc','cp','pv','.v'],{c:G[4],p:G[3],v:G[2]},0,3).part([[4,3,G[4]],[5,2,'#ffffff'],[n%2,3+n%2,'#ffffff'],[-3,2,G[3]],[-2,1,'#ffffff'],[-3,0,G[4]]]);
      const s=[[13,1],[8,-3],[14,-3],[8,0]][n];S.part([[s[0],s[1],'#ffffff'],[s[0]-1,s[1],G[4]],[s[0]+1,s[1],G[4]],[s[0],s[1]-1,G[3]],[s[0],s[1]+1,G[3]]])},1),
  });
})();
