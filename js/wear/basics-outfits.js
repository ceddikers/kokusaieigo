'use strict';
// free pieces for character creation (names in js/unlocks.js): six everyday outfits
// T-shirt and jeans, school cardigan, school blazer, denim overalls, cable-knit sweater, one-piece dress.
// Everything sits in this block: the browser scripts share one scope. New kinds of collar and skirt wrap
// the wardrobe's own functions and hand every other kind back to them, so the older clothes are drawn exactly as before.
// tint: the layers the student's clothes colour (look.tint) repaints; the bib of the overalls follows the legs, so it repaints too.
(()=>{
  const W0=WARDROBE,put=W0.put,R=W0.R,round=Math.round;
  const lag=P=>Math.max(-4,Math.min(7,P.cape));

  Object.assign(WD_C,{
    basictee:['#8a3a24','#c95a34','#f08454','#ffbb8a'],basicjeans:['#24365f','#37538a','#5377b3','#86a5d6'],
    basiccardi:['#6f5a3c','#a3875c','#cdb184','#efdcb4'],basicslacks:['#232633','#363a4c','#4f5469','#737a93'],
    basicblazer:['#3a1220','#5c1d30','#832c45','#b0506a'],basiccheck:['#262b45','#3b4366','#56608a','#7f8ab3'],
    basicstripe:['#8790a8','#c3cadb','#e9eef6','#f8faff'],basicdenim:['#1f3a6b','#2f5a9a','#4b80c8','#86b2ea'],
    basicknit:['#1f4a36','#2f6b4c','#46905f','#7cbf86'],basicchino:['#33241d','#4f382b','#6e4f3c','#94715a'],
    basicdress:['#6e2a44','#a64462','#d26c86','#f4a5b6'],basictights:['#1a1c2c','#2a2d44','#3d4262','#5a6088'],basicshoe:['#4a1420','#7c2232','#b03848','#e06a74'],
  });

  Object.assign(W0.tops,{
    // a plain tee with a little star on the chest, untucked over the jeans
    basictee:['..2333332.','.233444332','.2334w4332','.123www332','.1233w3322','.123333322','.123333222','.122222221','.jjjjjjJjj','.jJjjjjjJj'],
    // a knitted cardigan, open at the neck over a white shirt and tie, buttoned below, a ribbed hem
    basiccardi:['..2333ww2.','.2334wrw32','.2334wrw32','.12334rw32','.12334b432','.123334b22','.123334b22','.212121212','.tttttTttt','.tTttttttt'],
    // a school blazer: dark lapels over the shirt and striped tie, a gold emblem on the chest pocket
    basicblazer:['..2333ww2.','.2334LrL32','.2334LRL32','.12yyLrL32','.12yYLL432','.12334b322','.12334b322'],
    // a striped long tee; the overalls' bib and straps are drawn over it (the collar)
    basicstripe:['..2333332.','.ssssssss2','.233443332','.ssssssss2','.123343322','.sssssss22','.123333322','.sssssss22','.123333222','.122222221'],
    // a cable-knit sweater: two twisted cables down the front, ribbing at the hem
    basicknit:['..2333332.','.234343432','.233424342','.124343432','.123424342','.124343432','.123424342','.124343432','.212121212','.1212121212'],
    // a one-piece dress: a fitted bodice and a sash at the waist; the skirt is drawn by the wardrobe
    basicdress:['..2333332.','.233444332','.233444332','.123344332','.123343322','.123343322','.bbbbbbbbB'],
  });

  Object.assign(W0.outfits,{
    tee:{top:'basictee',topC:'basictee',legs:'basicjeans',upper:'basicjeans',shoe:'sneaker',collar:'crew',tint:['topC'],
      c:{w:'#ffffff',j:'#37538a',J:'#5377b3'}},
    cardigan:{top:'basiccardi',topC:'basiccardi',legs:'basicslacks',upper:'basicslacks',shoe:'loafer',collar:'shirt',sleeve:4.4,tint:['topC'],
      c:{w:'#f4f7fc',r:'#c8304a',b:'#5a4632',t:'#363a4c',T:'#4f5469'}},
    blazer:{top:'basicblazer',topC:'basicblazer',legs:'black',upper:'black',shoe:'loafer',skirt:'basiccheck',skirtLen:5,plaid:1,collar:'shirt',sleeve:4.4,tint:['topC'],
      c:{w:'#f4f7fc',r:'#2b3763',R:'#f0bd48',L:'#2a0c17',y:'#f0bd48',Y:'#fff3b0',b:'#c08428'}},
    overalls:{top:'basicstripe',topC:'basicstripe',legs:'basicdenim',upper:'basicdenim',shoe:'sneaker',collar:'overalls',tint:['legs','upper'],
      c:{s:'#d9404a'}},
    sweater:{top:'basicknit',topC:'basicknit',legs:'basicchino',upper:'basicchino',shoe:'loafer',collar:'crew',sleeve:4.8,tint:['topC']},
    dress:{top:'basicdress',topC:'basicdress',legs:'basictights',upper:'basictights',shoe:'basicshoe',skirt:'basicdress',skirtLen:6,collar:'round',tint:['topC','skirt'],
      c:{b:'#fff6e2',B:'#f0bd48'}},
  });

  // ---- collars: a ribbed crew neck, a white shirt collar, overall bib and straps, a round dress collar
  const collar=W0.collar;
  W0.collar=(K,W)=>{
    const{part,bx,by}=K,at=(m,c,x,y)=>part(put(m,c,x+bx,y+by));
    if(W.collar==='crew'){const t=R(W.topC);at(['.2121212.','..34343..'],{1:t[0],2:t[1],3:t[2],4:t[3]},11,18)}
    else if(W.collar==='shirt'){at(['.wwwwwww.','...wWWw..'],{w:'#f4f7fc',W:'#c9d3e6'},11,19)}
    else if(W.collar==='round'){at(['.wwwwwww.','.wWw.wWw.'],{w:'#ffffff',W:'#d9e1f2'},11,19)}
    else if(W.collar==='overalls'){const d=R(W.legs),t=R(W.topC);at(['.2121212.','..34343..'],{1:t[0],2:t[1],3:t[2],4:t[3]},11,18); // the tee's neck
      at(['..2.....3.','..2.....3.','..12....3.','...234443y','...2333332','...23kk332','...2333322','.222333222','.123333321','.12333332.'],
        {1:d[0],2:d[1],3:d[2],4:d[3],y:'#f0bd48',k:d[1]},11,20)}
    else collar(K,W);
  };

  // ---- a pleated skirt in a check: darker lines down the pleats and across, one thin bright line
  const skirt=W0.skirt;
  W0.skirt=(K,W)=>{
    if(!W.plaid)return skirt(K,W);
    const{P,bx,by}=K,c=R(W.skirt),n=W.skirtLen||5,y0=27+by,L0=12+bx,R0=20+bx,sway=lag(P)*.3,o=[];
    const L1=Math.min(10+bx*.6,10+P.near[0])-Math.max(0,sway)*.6,R1=Math.max(21.5+bx*.6,22+P.far[0]*.85)-Math.max(0,sway)*.3;
    for(let j=0;j<=n;j++){const u=j/n,l=round(L0+(L1-L0)*u),r=round(R0+(R1-R0)*u);
      for(let x=l;x<=r;x++){const q=(x-l)/(r-l||1)*5,f=q-Math.floor(q);let s=j===0?1:f<.3?(q<3?3:2):f<.72?(q<4?2:1):0;
        if(j>0&&(j===2||(x-l)%3===1))s=Math.max(0,s-1);
        o.push([x,y0+j,j===3&&(x-l)%3!==1?'#c8304a':c[s]])}}
    K.part(o,1);
  };
})();
