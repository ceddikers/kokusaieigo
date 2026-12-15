'use strict';
// shop pieces (js/unlocks.js prices them): more hats and faces, in the format of js/wardrobe.js
// hats from the hair's corner (fit = follow the hairstyle's height, clip = hide hair above that row); faces from the eyes' corner
(()=>{
  const black={1:'#0c0d14',2:'#1c1d28',3:'#2f3142',4:'#585d78'},white={1:'#8c93ab',2:'#bcc5d8',3:'#e6ecf5',4:'#ffffff'};
  const gold={y:'#f0bd48',Y:'#ffe99a',o:'#a8701e'};
  // the party hat: a striped cone, a pompom on top and the elastic down to the chin
  const cone=()=>{const m=Array.from({length:23},()=>Array(14).fill('.')),at=(x,y,c)=>m[y][x]=c;
    for(let j=0;j<9;j++){const cx=6.5+(8-j)*.15,h=j*.62;for(let x=Math.round(cx-h);x<=Math.round(cx+h);x++){const s=Math.floor((j-(x-cx)*.6+20)/2)%2,lit=x<cx-h*.3,edge=x>=Math.round(cx+h)-(j>3?1:0);
      at(x,j+2,s?(edge?'o':lit?'Y':'y'):(edge?'d':lit?'P':'p'))}}
    [[7,0,'w'],[8,0,'w'],[7,1,'w'],[8,1,'w'],[9,1,'W'],[6,1,'w'],[7,2,'W'],[8,2,'W']].forEach(q=>at(...q));
    [[5,18],[5,19],[6,20],[6,21],[7,22]].forEach(([x,y])=>at(x,y,'e'));
    return m.map(r=>r.join(''))};
  Object.assign(WARDROBE.hats,{
    // a magician's top hat: red band, shine down the lit side
    tophat:{x:0,y:-9,clip:3,c:{...black,w:'#8a90ad',r:'#c8323f',R:'#ff6f6a',d:'#7c1f2c'},map:[
      '...3444333332....',
      '...4w44333332....',
      '...4w43333322....',
      '...4w43333322....',
      '...4443333322....',
      '...4443333222....',
      '...RRrrrrrrrd....',
      '...rrrrrrrrdd....',
      '..3444333333322..',
      '.344433333333322.',
      '.122222222222221.']},
    // a pirate's tricorn: gold-trimmed brim turned up, a gold anchor on the front
    tricorn:{x:-1,y:-6,clip:3,c:{...black,...gold},map:[
      '.......23332.......',
      '.....233333322.....',
      'YY..23333333322..YY',
      '34YY23333333322YY32',
      '.344YYYYYYYYYYY332.',
      '..3444444Y4433332..',
      '..344444yYy333332..',
      '...3444y4y3y33322..',
      '....2222yyy2221....']},
    // a tall puffy chef's toque
    chefhat:{x:0,y:-9,clip:3,c:white,map:[
      '....3443.3443....',
      '..3444443444433..',
      '.344444444444332.',
      '34444444444443332',
      '34444443444433322',
      '23344433344333221',
      '.223332223332221.',
      '..4434434433322..',
      '..4434434433322..',
      '..4434434433322..',
      '.344444444443332.',
      '12222222222222221']},
    // a samurai kabuto: lacquered bowl, gold crescent crest, a flap at the temple and the neck guard behind
    kabuto:{x:-3,y:-9,clip:3,c:{1:'#121831',2:'#222c55',3:'#35447f',4:'#5b70b8',...gold,r:'#c8323f',R:'#ff6f6a'},map:[
      '......Y..........Y.....',
      '......yY........yY.....',
      '.......yY......yY......',
      '........yyYyYYyo.......',
      '.......4343yo3332......',
      '......442333233323.....',
      '.....43323332333222....',
      '....4333233323222222...',
      '....3333233322222222...',
      '...333332332222222211..',
      '...yyyyyyyyyYyyyyyyyYY.',
      '..2r32r22y33y........o.',
      '.2r32r22ry3Yy..........',
      '2r32r22r2oyyo..........',
      '.11111111..............']},
    // reindeer antlers on a red headband, with a little gold bell
    antlers:{fit:1,x:0,y:-8,c:{1:'#4a2a1c',2:'#7a4a2c',3:'#a8703f',4:'#d9a066',r:'#c8323f',R:'#ff6f6a',...gold},map:[
      '.2..2......3...3.',
      '.32.32.....43..43',
      '..2.2......4..43.',
      '..3232......4434.',
      '...322.......43..',
      '...32........43y.',
      '..rRRRRRRRRRrryYy',
      '.rr..........roy.']},
    // a striped party cone with a pompom (the elastic goes under the hair to the chin)
    party:{x:2,y:-9,blend:1,c:{p:'#ff5c9d',P:'#ffa8cb',d:'#b8326a',y:'#ffd23f',Y:'#fff3a0',o:'#d9961c',w:'#ffffff',W:'#d9e2f2',e:'#fff0f6'},map:cone()},
    // a frog hat: big eyes on top and a wide smile
    frog:{x:0,y:-8,clip:3,c:{1:'#1f5a2e',2:'#3a8f3e',3:'#62c25a',4:'#a8ec8a',w:'#ffffff',W:'#d6e4f0',k:'#14151f',p:'#ff8fae',m:'#1f5a2e',b:'#e8f5a0',B:'#b9d66a'},map:[
      '..3443....3443...',
      '.34wwW3..34wwW3..',
      '.3wwkk3..3wwkk2..',
      '.3wwkk3..3wwkk2..',
      '..3443333344322..',
      '.34444443333333..',
      '3444444333333332.',
      '344443333333p3322',
      '3443333333mm33322',
      '33333mmmmm3333221',
      'BbbbbbbbbbbbbbbBB']},
    // the super rare one: faceted ice crystals on a silver band, with a glint
    diadem:{fit:1,x:0,y:-7,c:{A:'#ffffff',B:'#dff8ff',C:'#9ee0ff',D:'#5aaee8',E:'#2f6cb5',s:'#a9b2cb',S:'#eef2fa',t:'#6c7490',W:'#ffffff',v:'#b48cff',V:'#f0e2ff'},map:[
      '........A.....W..',
      '.......BAD...WAW.',
      '.......BAD....W..',
      '..A...BBADE..A...',
      '.BAD..BCADE.BAD..',
      'ABAD..BCADE.BAD.A',
      'BDCDE.CCDDE.CDEBD',
      'CD.DE..CDE..CDECD',
      'SSSSSSSSVSSSSSSSS',
      'tsssDsssvsssDssst',
      '........C........']},
  });
  Object.assign(WARDROBE.faces,{
    eyepatch:{x:-6,y:-4,c:{k:'#14151f',K:'#4a4e66',s:'#2b2233'},map:[
      'sss.........',
      '...sss......',
      '......sss...',
      '.........kKk',
      '.........kkk',
      '.........kkk',
      '..........k.']},
    mustache:{x:-1,y:2,c:{k:'#2a1a1c',K:'#6a4636'},map:[
      'k.......k',
      '.kkKKkkk.']},
    whiskers:{x:-4,y:1,c:{k:'#1e0f1a',p:'#ff6f9c',P:'#ffc6da'},map:[
      'kkk.......P',
      '.........Pp',
      'kkk........']},
    visor:{x:-7,y:-1,hide:1,c:{f:'#1a1030',F:'#3a2a5c',c:'#3ff0ff',C:'#c8fffb',b:'#4f8fff',p:'#ff4fd8',P:'#ffb3f0'},map:[
      '.......ffffffff',
      'FFFFFFfCCccbppf',
      '......fcccbbppf',
      '.......pppppPf.']},
  });
})();
