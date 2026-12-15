'use strict';
// shop pieces: more outfits (js/unlocks.js prices them): pirate captain, chef, astronaut, firefighter, detective, snowboarder
// Everything sits in this block: the browser scripts share one scope. New kinds of collar, skirt, tail and sleeve wrap
// the wardrobe's functions and hand every other kind back to them, so the older clothes are drawn exactly as before.
(()=>{
  const W0=WARDROBE,put=W0.put,R=W0.R,round=Math.round;
  const lag=P=>Math.max(-4,Math.min(7,P.cape));
  const poly=(p,f)=>{const o=[],xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);
    for(let y=Math.floor(Math.min(...ys))-1;y<=Math.max(...ys)+1;y++)for(let x=Math.floor(Math.min(...xs))-1;x<=Math.max(...xs)+1;x++){
      let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y+.01!==d>y+.01&&x+.01<(c-a)*(y+.01-b)/(d-b)+a)n=!n}
      if(n){const c=f(x,y);if(c)o.push([x,y,c])}}return o};

  Object.assign(WD_C,{
    piratecoat:['#3d0c1a','#6b1729','#9a2638','#c8475a'],piratepants:['#2a1f24','#433239','#5e4851','#806a73'],pirateboot:['#140f12','#271c20','#3e2d31','#634a4e'],
    chefwhite:['#8790aa','#c3cbdc','#eaeff7','#ffffff'],chefcheck:['#2a2c3a','#55596c','#8c91a6','#c0c4d3'],
    astro:['#7d86a3','#bcc4d8','#e6ebf4','#ffffff'],astroboot:['#3a4058','#626a85','#9aa2bc','#d0d6e6'],
    turnout:['#4f3c20','#7f6436','#ad8d53','#d8bd83'],fireboot:['#121219','#22232e','#363847','#575a6e'],
    trench:['#5e4321','#94703e','#c29c61','#e7c88e'],slacks:['#1b1d27','#2c2f3d','#434757','#646a7e'],brogue:['#2a1714','#4d2a20','#774430','#a56a48'],
    snowjacket:['#0c4a5e','#14809a','#22b5c8','#7ee6ec'],snowpants:['#7a2a10','#c04a18','#f07828','#ffb060'],snowboot:['#16161f','#2a2b38','#44465a','#6c7088'],
  });
  const GOLD=['#80511c','#c08428','#f0bd48','#ffe99a'];

  Object.assign(W0.tops,{
    // long coat, open over a frilled shirt, gold edging and buttons; the belt and the coat's skirt are drawn separately
    pirate:['..2334yww.','.23344ywWy','.2334Yywwy','.12334yWwy','.1233Yywwy','.12333yWwy','.kkkkkkkkk'],
    // double-breasted: two rows of buttons, the flap's edge down the front
    chef:['..2333344.','.233444kwk','.2334444w4','.123344kwk','.1233444w3','.123334kwk','.1233444w3','.123333432','.122222221'],
    // a puffy suit: quilted bands, a control panel on the chest
    astronaut:['..2333332..','.2344444fF.','.23344443ff','.1233444332','.1233443332','.1222222221','.1233443332','.1kkkkkkk2.','.1kRgBgYGk.','..1kkkkk1..'],
    // a turnout coat: reflective bands round the chest and the hem, clasps down the front
    firefighter:['..2333r32.','.23344r433','.yyyyyyyyy','.sssssssss','.yyyyyyyyy','.12334k432','.yyyyyyyyy','.sssssssss','.yyyyykyyy','.1222k2221'],
    // a trench coat: wide lapels, two rows of buttons; its belt and skirt come separately
    detective:['..234LLL..','.2334LL4L3','.23344LbLb','.12334443b','.12334b4b2','.1233443b2','.ddddddddd'],
    // a baggy colour-blocked jacket: teal on top, a pink block, a dark hem; a zip down the front
    snowboard:['..2333z32..','.23344z433.','.23344zpp2.','.2334mzpP2.','.233mmzppm.','.13mmmzMmm.','.mmmmmzMmm.','.wwwwwzwww.','.mmmmmzmmM.','..nnnnnnn..'],
  });

  Object.assign(W0.outfits,{
    pirate:{top:'pirate',topC:'piratecoat',legs:'piratepants',upper:'pirateboot',shoe:'pirateboot',skirt:'piratecoat',greatcoat:'pirate',skirtLen:5,collar:'pirate',sleeve:4.6,wide:'pirate',
      c:{y:GOLD[2],Y:GOLD[3],w:'#ffffff',W:'#d9e1f2',k:'#1c1418'}},
    chef:{top:'chef',topC:'chefwhite',legs:'chefcheck',upper:'chefcheck',shoe:'black',collar:'chef',sleeve:4.4,wide:'chef',
      c:{k:'#5c6179',w:'#c3cbdc'}},
    astronaut:{top:'astronaut',topC:'astro',legs:'astro',upper:'astro',shoe:'astroboot',collar:'astronaut',sleeve:5,wide:'astronaut',tail:'astronaut',
      c:{k:'#4c5470',g:'#8a93ad',R:'#ff4d5e',B:'#4fb3ff',Y:'#ffd84a',G:'#58e07a',f:'#2f5fb5',F:'#e0384a'}},
    firefighter:{top:'firefighter',topC:'turnout',legs:'turnout',upper:'fireboot',shoe:'fireboot',collar:'firefighter',sleeve:4.8,wide:'firefighter',
      c:{y:'#f2d02e',s:'#eef3fa',k:'#262019',r:'#d6303d'}},
    detective:{top:'detective',topC:'trench',legs:'slacks',upper:'slacks',shoe:'brogue',skirt:'trench',greatcoat:'detective',skirtLen:5,collar:'detective',sleeve:4.6,wide:'detective',
      c:{L:'#f3dba6',b:'#4a3018',d:'#7a5a30'}},
    snowboard:{top:'snowboard',topC:'snowjacket',legs:'snowpants',upper:'snowpants',shoe:'snowboot',collar:'snowboard',sleeve:5,wide:'snowboard',
      c:{m:'#e83a86',M:'#ff7db4',n:'#262a5c',w:'#f4f6ff',z:'#262a5c',p:'#ffffff',P:'#3a6fe0'}},
  });

  // trousers drawn again over the legs from the hem down, far leg first: checks, puffy suits, baggy snow trousers
  const legs=(K,W,w,hem,down,col)=>{
    const{P,bx,by,limb}=K,c=R(W.legs),key=(x,y)=>x+','+y;
    const shoe=new Set(W0.shoes.near.flatMap((r,j)=>[...r].flatMap((q,i)=>q==='.'?[]:[key(9+P.near[0]+i,33+P.near[1]+j)])));
    const one=(hip,foot)=>limb(hip,foot,w,c).filter(([x,y])=>y>hem+by&&y<=foot[1]+down).map(([x,y,q])=>[x,y,c.indexOf(q)]);
    const far=one([18+bx,30+by],[19.5+P.far[0],33+P.far[1]]).filter(([x,y])=>!shoe.has(key(x,y))),near=one([13+bx,30+by],[12.5+P.near[0],33+P.near[1]]),on=new Set(near.map(([x,y])=>key(x,y)));
    const paint=(l,k)=>l.map(([x,y,s])=>[x,y,y===hem+by+1||k&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>on.has(key(x+i,y+j)))?col(x,y,0,c):col(x,y,s,c)]);
    K.part(paint(far,1));K.part(paint(near,0));
  };

  // ---- collars (and everything else that sits on the body over the top)
  const collar=W0.collar;
  W0.collar=(K,W)=>{
    const{part,bx,by,P}=K,at=(m,c,x,y)=>part(put(m,c,x+bx,y+by));
    if(W.collar==='pirate'){
      // the coat's collar stands up at the back; a white jabot spills out at the throat
      at(['..1223....','.12333....','.1233.....'],{1:'#3d0c1a',2:'#6b1729',3:'#9a2638'},10,17);
      at(['..wW..','.wWwW.','wWwWw.','.wWw..','..w...'],{w:'#ffffff',W:'#c9d3ea'},16,17);
      // a wide belt with a big gold buckle
      at(['kkkkkkkkkk','kkkkkkkkkk'],{k:'#1c1418'},11,26);at(['yYYYy','Y...Y','y...y','yyyyy'],{y:GOLD[1],Y:GOLD[3]},14,25);at(['kk','kk'],{k:'#1c1418'},15,26);
    }
    else if(W.collar==='chef'){
      // a stand collar and a red neckerchief knotted at the front
      at(['.wwwwwwW.','.wWwwrrrW','.....rRr.','......r..'],{w:'#ffffff',W:'#c3cbdc',r:'#c8283a',R:'#ff6a6a'},11,18);
      legs(K,W,3.4,28,2,(x,y,s,c)=>s===0?c[0]:(x+y)%2?['#2a2c3a','#3a3d4e','#4a4e62','#5c6179'][s]:['#9aa0b4','#c8ccd8','#eceef4','#ffffff'][s]);
    }
    else if(W.collar==='astronaut'){
      // puffy legs, a flag patch on the thigh
      legs(K,W,4.6,29,1,(x,y,s,c)=>c[s]);
      const f=[13+bx+(12.5+P.near[0]-13-bx)*.3,30+by+(33+P.near[1]-30-by)*.3];part(put(['bbr','bww'],{b:'#2f5fb5',r:'#e0384a',w:'#ffffff'},round(f[0])-1,round(f[1])));
      // the ring the helmet locks onto
      at(['.1233332.','134444431','.1222221.'],{1:'#3a4058',2:'#626a85',3:'#9aa2bc',4:'#d0d6e6'},11,17);
    }
    else if(W.collar==='firefighter'){
      // a tall coat collar, turned up
      at(['.2333332.','123444332','.12222221'],{1:'#4f3c20',2:'#7f6436',3:'#ad8d53',4:'#d8bd83'},11,17);
      // reflective bands round the trousers
      for(const[x,y]of[[11+P.near[0],31+P.near[1]],[18+P.far[0],31+P.far[1]]])part(put(['yyyy','ssss'],{y:'#f2d02e',s:'#eef3fa'},x,y));
    }
    else if(W.collar==='detective'){
      // the belt, buckled, its end hanging
      at(['dddddddddd','.....DbD..'],{d:'#7a5a30',D:'#94703e',b:'#2e2010'},11,26);at(['bbb','b.b','bbb'],{b:'#4a3018'},16,25);
      // a scarf: wound round the neck, one end down the front, one blowing behind
      const l=lag(P),c=['#4a1220','#7a1f30','#a8323f','#d0545c'];
      part(K.limb([12+bx,19+by],[8+bx-l*.6,22+by-Math.max(0,l)*.4],2.4,c),1);
      at(['.33333333.','3444444443','2333333332','.2222222..'],{2:c[1],3:c[2],4:c[3]},10,17);
      at(['32','43','32','43','2.'],{2:c[1],3:c[2],4:c[3]},17,21);
    }
    else if(W.collar==='snowboard'){
      // a puffy high collar with the zip's pull and the lift pass hanging off it
      legs(K,W,4.4,29,2,(x,y,s,c)=>c[s]);
      at(['.2333333.','234444432','.1222222k'],{1:'#0c4a5e',2:'#14809a',3:'#22b5c8',4:'#7ee6ec',k:'#262a5c'},11,17);
      at(['k.','ww','wb','ww'],{k:'#262a5c',w:'#ffffff',b:'#3a6fe0'},19,19);
    }
    else collar(K,W);
  };

  // ---- a long coat's skirt: it opens with the legs and parts down the middle, the back flap swings behind
  const skirt=W0.skirt;
  W0.skirt=(K,W)=>{
    if(!W.greatcoat)return skirt(K,W);
    const{P,bx,by}=K,c=R(W.skirt),n=W.skirtLen||5,y0=27+by,L0=12+bx,R0=20+bx,l=lag(P),sway=l*.3,o=[];
    const L1=Math.min(10+bx*.6,10+P.near[0])-Math.max(0,sway)*.6-Math.max(0,l)*.2,R1=Math.max(21.5+bx*.6,22+P.far[0]*.85)-Math.max(0,sway)*.3;
    const trim=W.greatcoat==='pirate'?GOLD:null,spread=Math.max(0,(R1-L1)-12);
    for(let j=0;j<=n;j++){const u=j/n,lx=round(L0+(L1-L0)*u),r=round(R0+(R1-R0)*u),mid=(lx+r)/2+1,gap=spread*.45*u;
      for(let x=lx;x<=r;x++){
        if(j>0&&Math.abs(x-mid)<gap/2)continue; // the coat parts between the legs
        const q=(x-lx)/(r-lx||1),edge=x===r||j>0&&x>=mid-gap/2-1&&x<mid&&gap>1;
        let col=c[q<.15?0:q<.4?1:q<.7?2:1];
        if(x>mid&&x<mid+gap/2+2&&gap>1)col=c[2];
        if(trim&&(j===n||x===r))col=trim[j===n?(x%2?1:2):2];
        else if(!trim&&j===n)col=c[0];
        else if(!trim&&x===r)col=c[1];
        if(j===0)col=c[1];
        if(edge&&!trim&&j<n)col=c[0];
        o.push([x,y0+j,col])}}
    K.part(o,1);
  };

  // ---- the astronaut's life-support pack, worn on the back
  const tail=W0.tail;
  W0.tail=(K,W)=>{
    if(W.tail!=='astronaut')return tail(K,W);
    const{bx,by}=K;
    K.part(put(['.33334','344444','343334','34rgb4','343334','342224','343334','.2222.'],{2:'#9aa2bc',3:'#d0d6e6',4:'#ffffff',r:'#ff4d5e',g:'#58e07a',b:'#4fb3ff'},7+bx,20+by),1);
  };

  // ---- sleeves: a cuff or glove round each wrist
  const ring=(K,e,h,back,w,c)=>{const dx=h[0]-e[0],dy=h[1]-e[1],d=Math.hypot(dx,dy)||1,cx=h[0]-dx/d*back,cy=h[1]-dy/d*back;
    K.part(K.limb([cx-dx/d*.6,cy-dy/d*.6],[cx+dx/d*.6,cy+dy/d*.6],w,c),1)};
  const CUFF={pirate:[2,4.8,GOLD],chef:[2.2,3.8,['#8790aa','#c3cbdc','#eaeff7','#ffffff']],astronaut:[1.8,5,['#2f5fb5','#4f8fe8','#8cc4f2','#d9efff']],
    firefighter:[2.4,4.2,['#c9a420','#f2d02e','#eef3fa','#ffffff']],detective:[2,3.8,['#5e4321','#94703e','#c29c61','#e7c88e']],snowboard:[2,4.6,['#a8235e','#ff4f9a','#ff8fc0','#ffd0e4']]};
  const sleeve=W0.sleeve;
  W0.sleeve=(K,W,e,h)=>{
    const f=CUFF[W.wide];if(!f)return sleeve(K,W,e,h);
    ring(K,e,h,f[0],f[1],f[2]);
  };
})();
