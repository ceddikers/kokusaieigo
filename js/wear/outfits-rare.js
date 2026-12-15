'use strict';
// shop pieces: the super rare outfits (js/unlocks.js prices them): galaxy, aurora, icecrystal, sakura, neon, emperor.
// Everything sits in this block: the browser scripts share one scope. Like js/wear/outfits.js, the new collars, tails (here capes,
// a train and ribbon ends), sleeves and skirts wrap the wardrobe's own functions and hand every other kind back to them.
// Tops are painted pixel by pixel (sew) and stored as ordinary top maps with their own letters.
// Twinkles and shimmer move with the pose: beat(P) turns a pose into a step 0-3, so the same pose always gives the same picture.
(()=>{
  const W0=WARDROBE,put=W0.put,round=Math.round,floor=Math.floor,max=Math.max,min=Math.min,sin=Math.sin,PI=Math.PI;
  const lag=P=>max(-4,min(7,P.cape));
  const beat=P=>{const n=P.cape*2+P.body[1]+P.head[1]*3+P.body[0]*5+P.near[0]*2+P.near[1]+P.far[0]*3+P.far[1]*5+P.hand[0]+P.hand[1]*2+P.farHand[0]+({blink:1,happy:2,shout:3,hurt:1}[P.face]||0);return(round(n)%4+4)%4};
  const hash=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)%997};
  const SR=k=>typeof k==='string'&&k.startsWith('sr-')?k.slice(3):null;
  const mix=(a,b,t)=>'#'+[1,3,5].map(i=>round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
  const clamp=(s,a=0,b=3)=>max(a,min(b,s));

  // ---- a top map from a function: sil holds the shading (1-4), f(x,y,shade 0-3) gives each pixel's colour
  const POOL='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ056789!$%&*+-=?@^_~<>/|:;,#()[]{}';
  const sew=(sil,f)=>{const c={},key=new Map();let n=0;
    const rows=sil.map((r,y)=>[...r].map((s,x)=>{if(s==='.')return'.';const h=f(x,y,+s-1);if(!key.has(h)){key.set(h,POOL[n++]);c[key.get(h)]=h}return key.get(h)}).join(''));return{rows,c}};
  // cloth between two edges, sampled finely so it has no holes: edge(v) gives [left x, right x, y] at v (0 top, 1 hem)
  const sheet=(K,edge,f,keep,vmax=1)=>{const px=new Map();
    for(let v=0;v<=vmax+1e-9;v+=.02){const[l,r,y]=edge(v),w=max(1,r-l);for(let u=0;u<=1+1e-9;u+=.4/w){if(keep&&!keep(u,v))continue;
      const X=round(l+(r-l)*u),Y=round(y),c=f(u,v,X,Y,X-l);if(c)px.set(X+','+Y,[X,Y,c])}}
    K.part([...px.values()],1)};
  // a cape from the back of the neck, len rows long and spread wide at the hem, swinging back with the pose. Returns where (u,v) lands.
  const cape=(K,len,spread,f,keep,vmax)=>{const{P,bx,by}=K,l=lag(P);
    const edge=v=>{const s=l*v*(1.05+v*.25),up=max(0,l)*v*v*.9;return[11.5+bx-spread*Math.pow(v,.85)-s,15+bx-1.5*v-s*.55,19+by+len*v-up]};
    sheet(K,edge,(u,v,x,y,d)=>{const fold=sin(u*PI*3.2+v*1.2+l*.25),s=(u<.35?3:u<.7?2:1)+(fold>.75?1:fold<-.8?-1:0)-(v>.92?1:0);return f(u,v,clamp(s),x,y,d)},keep,vmax);
    return(u,v)=>{const[a,b,y]=edge(v);return[round(a+(b-a)*u),round(y)]}};
  // a skirt that opens with the feet like the wardrobe's own; f(u across, v down, shade, x, y, row, column)
  const hem=(K,n,j,wide=0)=>{const{P,bx,by}=K,sway=lag(P)*.3,e=Math.pow(j/n,.8);
    const L1=min(10+bx*.6,10+P.near[0])-max(0,sway)*.6-wide,R1=max(21.5+bx*.6,22+P.far[0]*.85)-max(0,sway)*.3+wide*.4;
    return[round(12+bx+(L1-12-bx)*e),round(20+bx+(R1-20-bx)*e),27+by+j]};
  const flare=(K,n,f,wide=0)=>{const o=[];
    for(let j=0;j<=n;j++){const v=j/n,[l,r,y]=hem(K,n,j,wide);
      for(let x=l;x<=r;x++){const u=(x-l)/(r-l||1),q=u*5,fr=q-floor(q),s=fr<.3?(q<3?3:2):fr<.72?(q<4?2:1):0,c=f(u,v,s,x,y,j,x-l);if(c)o.push([x,y,c])}}
    K.part(o,1)};
  // a twinkle: a bright centre and four short rays
  const twinkle=(K,x,y,big,c)=>K.part([[x,y,c[0]],...(big?[[x-1,y,c[1]],[x+1,y,c[1]],[x,y-1,c[1]],[x,y+1,c[1]]]:[])]);
  const at=(K,m,c,x,y)=>K.part(put(m,c,x+K.bx,y+K.by));
  // a cuff: a ring round the forearm just above the hand (drawn under the arm, so it shows round it)
  const cuff=(K,e,h,w,c,back=2)=>{const dx=h[0]-e[0],dy=h[1]-e[1],d=Math.hypot(dx,dy)||1,cx=h[0]-dx/d*back,cy=h[1]-dy/d*back;
    K.part(K.limb([cx-dx/d*.6,cy-dy/d*.6],[cx+dx/d*.6,cy+dy/d*.6],w,c),1)};
  // a wide sleeve hanging from the forearm and trailing behind it, as in the wardrobe's own; f(x,y,row from the hand,behind the elbow)
  const wideSleeve=(K,e,h,drop,f)=>{const s=lag(K.P)*.5,d=h[0]<e[0]?-1:1,p=[[e[0]-2.5*d,e[1]-1.5],[h[0]-d,h[1]-2],[h[0]-s,h[1]+drop],[h[0]-4*d-s,h[1]+drop+2],[e[0]-3*d-s,e[1]+drop]],o=[];
    const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);for(let y=floor(min(...ys))-1;y<=max(...ys)+1;y++)for(let x=floor(min(...xs))-1;x<=max(...xs)+1;x++){let n=false;
      for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,q]=p[j];if(b>y+.01!==q>y+.01&&x+.01<(c-a)*(y+.01-b)/(q-b)+a)n=!n}
      if(n){const c=f(x,y,y-h[1],x<e[0]);if(c)o.push([x,y,c])}}
    K.part(o,1)};
  // both soles (the near shoe's 7 pixels, the far shoe's 5), for glowing or tinting them
  const soles=(K,cn,cf)=>{const P=K.P;K.part([...[1,2,3,4,5,6,7].map(i=>[9+P.near[0]+i,37+P.near[1],cn(i)]),...[1,2,3,4,5].map(i=>[18+P.far[0]+i,37+P.far[1],cf(i)])])};

  // shading silhouettes, 11 columns wide (the back is on the left)
  const COAT=['..2333332..','.233443332.','.233443332.','.123343332.','.123343322.','.123333322.','.123333222.','.123343322.','.1233433221','12233432221','1222332222.'];
  const ARMOUR=['..2333332..','.234443332.','.234443332.','.123343332.','.123343322.','.123333322.','.123333222.','.123343322.','.123343322.','.1223322211'];
  const BODICE=['..2333332..','.233443332.','.233443332.','.123343332.','.123343322.','..12333322.','..12333322.'];
  const BAGGY=['..23333332.','.2334433332','.2334433332','.2334433332','.2334333322','.2233333322','.2233333222','.2333333322','.2333333322','.1222222221','..1111111..'];

  // ================= galaxy: a deep-space coat, a nebula swirl, stars, glowing cyan trim, a short starry cape
  const GX=[['#0a0b24','#141a42','#1f2a66','#33428f'],['#1f1248','#36206f','#523099','#7448c4'],['#4a1150','#7a1e78','#ad2f9e','#e055c2']];
  const GLOW=['#1aa6e0','#5ee8ff','#d4fdff'];
  const STARS={'2,2':1,'3,5':2,'1,8':1,'6,4':2,'7,9':1,'4,1':2,'8,7':1};
  const galaxyTop=sew(COAT,(x,y,s)=>{
    if(y===0)return x===2||x===8?'#8a93c8':'#d6dcf5'; // silver shoulders
    if(y===6)return x===8?'#ffe27a':x===9?GLOW[1]:'#0b0a1e'; // a dark belt, a gold buckle
    if(x===9&&y<10||x===10&&y>7)return GLOW[y%3?1:2]; // glowing piping down the front
    if(y===10)return x<2?GLOW[0]:GLOW[1]; // and round the hem
    const st=STARS[x+','+y];if(st)return st===1?'#ffffff':'#bfe8ff';
    // the nebula: a pink swirl across the coat's skirt
    const dx=x-4.6,dy=(y-8.2)*1.5,r=Math.hypot(dx,dy),sw=sin(Math.atan2(dy,dx)-r*1.15);
    if(y>6&&r<4.4&&sw>.62)return r<1.3?'#ffd6f2':s>1?'#ff8ad8':'#d955b8';
    const b=y+((x+y)%2?.6:0);return GX[b<3.3?0:b<7.3?1:2][s]});
  const galaxyCape=(u,v,s,x,y,ph)=>{
    if(v>.94)return GLOW[(x+ph)%3===0?2:1]; // a glowing hem
    if(u<.06)return GX[v<.4?0:v<.75?1:2][3];
    const h=hash(round(u*13),round(v*16));
    if(h%11===0)return h%4===ph?'#ffffff':'#bfe8ff';if(h%17===1)return'#ffd6f2';
    const sw=sin(u*5.5+v*8-1.2),band=v<.38?0:v<.74?1:2;
    if(band>0&&sw>.8)return band===1?'#8a5ae0':'#ff7fd0'; // a wisp of nebula
    return GX[band][s]};

  // ================= aurora: a gown in drifting green-teal-violet bands, a sheer layered skirt, silver details, a train
  const AU=[['#126a52','#1ea47c','#46dca2','#aef9d4'],['#145878','#2196b4','#4cd2e4','#bdf6ff'],['#3a2a8a','#6a4cc8','#a07ef0','#e0d0ff']];
  // the bands run green, teal, violet down the gown; their edges wave and drift sideways with the beat
  const sky=(i,v,s,ph)=>{const b=clamp(floor(v*2.7+.38*sin(i*.62+ph*PI/2)),0,2);return AU[b][clamp(s,1,3)]};
  const veil=c=>mix(c,'#ffffff',.25);
  const auroraTop=sew(BODICE,(x,y,s)=>{
    if(y===0)return x===2||x===8?'#a9b6d4':'#f2f6fd'; // silver neckline
    if(y===6)return x===8?'#9af0ff':x%2?'#d3daea':'#ffffff'; // silver sash with a jewel
    return AU[y<3?0:1][clamp(s,1,3)]});

  // ================= ice crystal armour
  const IC=['#1a3566','#2f64a6','#5f9ee0','#a6d8ff','#eefaff'];
  // flat facets, each its own tone of ice, lit from the upper left
  const iceTop=sew(ARMOUR,(x,y,s)=>{
    if(y===6)return x===8?'#ffffff':x===7||x===9?'#7fd8ff':'#1a3566'; // a dark belt, a crystal buckle
    if(y===0)return x===2||x===8?IC[2]:IC[4];
    const f=floor((x+y)/3),g=floor((x-y+21)/3),t=(f*2+g*5)%4;
    if((x+y)%3===0&&(x-y+21)%3===0)return'#ffffff';
    return IC[clamp(s+(t===0?1:t===3?-1:0)+(x>8||y>8?-1:0),0,4)]});
  const SNOW=['w.w.w','.wbw.','wbWbw','.wbw.','w.w.w'];

  // ================= sakura
  const SK=['#a8476f','#de7d9f','#f7b3c8','#ffe2ec'],PLUM=['#2a0c2a','#4a1846','#6e2a66','#97488c'],RIB=['#8f1838','#c41e4a','#ee4a6e','#ff9ab0'];
  // blossoms: a yellow eye and four white petals, on a loose grid
  const bloom=(x,y)=>{const i=((x+(floor(y/4)%2)*3)%6+6)%6,j=(y%4+4)%4;return i===1&&j===1?'#ffd86a':(i===1&&(j===0||j===2))||((i===0||i===2)&&j===1)?'#ffffff':null};
  const sakuraTop=sew(BODICE,(x,y,s)=>{
    if(y===0)return x===2||x===8?'#c43a5a':'#fff8fb'; // the white collar over a red one
    if(y===1&&x>=7)return x===7?'#fff8fb':'#c43a5a';
    if(y>=5)return y===5?RIB[clamp(s+1)]:PLUM[s]; // the hakama, tied high with a red band
    return bloom(x+1,y)||SK[s]});

  // ================= neon streetwear
  const NE={c:'#2ef6ff',C:'#c8fdff',p:'#ff3fb4',P:'#ffb0e2',l:'#b6ff3a',L:'#eaffb8'},BLK=['#0c0d14','#181a26','#262a3a','#3c4258'];
  const neonTop=sew(BAGGY,(x,y,s)=>{
    if(y===0)return x===2||x===9?NE.p:BLK[2];
    if(x===8&&y>0&&y<9)return y%2?'#8c93ab':'#d3daea'; // a silver zip
    if(x===9&&y>0&&y<9)return y%3?NE.c:NE.C; // cyan piping down the front
    if(y===9)return x%2?NE.p:NE.P; // a pink hem band
    if(y===10)return BLK[0];
    if(x===1&&y>0&&y<9)return y%3?NE.l:NE.L; // lime piping down the back
    const bolt={'5,4':1,'6,4':1,'5,5':1,'4,6':1,'5,6':1,'6,6':1,'5,7':1,'4,8':1};if(bolt[x+','+y])return(x+y)%3?NE.l:NE.L; // a lightning bolt
    return BLK[s]});

  // ================= golden emperor
  const GD=['#7a4a12','#b8801e','#f0bd48','#fff0a0'],CR=['#3a0614','#6e1028','#a81e3e','#e04860'],ERM=['#a9b0c8','#dfe5f2','#ffffff'];
  const ermine=(x,y,s=2)=>(x*3+y*5)%11===0?'#15151c':ERM[min(2,s)];
  const brocade=(x,y,s)=>(x%4===1&&y%4===1)?CR[2]:(x%4===3&&y%4===3)?GD[3]:GD[s];
  const emperorTop=sew(BODICE,(x,y,s)=>{
    if(x===8||x===9)return ermine(x,y,s); // ermine down the front opening
    if(y===6)return x===4?'#e0204a':x===6?'#2050e0':x===2?'#10a060':GD[x%2?2:3]; // a jewelled gold belt
    const d=x+y;if(d===5||d===6)return CR[clamp(s+(d===5?1:0))]; // a crimson sash
    return brocade(x,y,s)});

  Object.assign(WD_C,{
    srgalaxy:GX[1],srgalaxyleg:GX[0],srspaceboot:['#3a3f6e','#8a93c8','#d6dcf5','#ffffff'],
    sraurora:['#145878','#1f8a8f','#3cc0a8','#a0f0d0'],sraurorasilk:['#8c93ab','#d3daea','#f2f6fd','#ffffff'],
    srice:['#1f4f8f','#3f86d0','#7fc4f0','#d4f2ff'],sricedark:['#1a2f5a','#2f5a96','#5f9ad6','#a6d8ff'],
    srsakura:SK,srsakuraboot:['#2a1714','#4d2a20','#774430','#a56a48'],srsakuraleg:['#b9a6b8','#e6dbe6','#fff6fb','#ffffff'],
    srneon:BLK,srcargo:['#1f2230','#323748','#4a5168','#6c7590'],srkicks:['#8c93ab','#dfe4f2','#f6f8ff','#ffffff'],
    sremperor:GD,sremperorleg:CR,sremperorboot:['#5a2a10','#8f5a1c','#d8a040','#ffe08a'],
  });
  Object.assign(W0.tops,{srgalaxy:galaxyTop.rows,sraurora:auroraTop.rows,sricecrystal:iceTop.rows,srsakura:sakuraTop.rows,srneon:neonTop.rows,sremperor:emperorTop.rows});
  Object.assign(W0.outfits,{
    galaxy:{top:'srgalaxy',topC:'srgalaxy',c:galaxyTop.c,legs:'srgalaxyleg',upper:'srgalaxyleg',shoe:'srspaceboot',collar:'sr-galaxy',tail:'sr-galaxy',wide:'sr-galaxy',sleeve:4.6,stripe:GLOW[1]},
    aurora:{top:'sraurora',topC:'sraurora',c:auroraTop.c,legs:'sraurorasilk',upper:'sraurorasilk',shoe:'sraurorasilk',skirt:'sraurora',skirtLen:9,sr:'aurora',collar:'sr-aurora',tail:'sr-aurora',wide:'sr-aurora'},
    icecrystal:{top:'sricecrystal',topC:'srice',c:iceTop.c,legs:'sricedark',upper:'srice',shoe:'sricedark',collar:'sr-icecrystal',tail:'sr-icecrystal',wide:'sr-icecrystal',sleeve:4.8},
    sakura:{top:'srsakura',topC:'srsakura',c:sakuraTop.c,legs:'srsakuraleg',upper:'srsakuraboot',shoe:'srsakuraboot',skirt:'srsakura',skirtLen:7,sr:'sakura',collar:'sr-sakura',tail:'sr-sakura',wide:'sr-sakura'},
    neon:{top:'srneon',topC:'srneon',c:neonTop.c,legs:'srcargo',upper:'srkicks',shoe:'srkicks',collar:'sr-neon',wide:'sr-neon',sleeve:5.2,stripe:NE.c},
    emperor:{top:'sremperor',topC:'sremperor',c:emperorTop.c,legs:'sremperorleg',upper:'sremperorboot',shoe:'sremperorboot',skirt:'sremperor',skirtLen:9,sr:'emperor',collar:'sr-emperor',tail:'sr-emperor',wide:'sr-emperor',sleeve:4.6},
  });

  // ---- collars: everything worn over the body
  const COLLAR={
    galaxy(K){const ph=beat(K.P);
      at(K,['.sSSSSSs.','sScccccSs'],{s:'#8a93c8',S:'#e6ecff',c:GLOW[1]},11,18);
      K.part([25,26,27].map(y=>[12+K.bx,y+K.by,GLOW[y===26?2:1]])); // the glowing back seam (over the stripe's body pixels)
      at(K,['.y.','yYy','.y.'],{y:'#f0bd48',Y:ph%2?'#ffffff':'#fff3b0'},18,21); // a gold star badge
      const[x,y]=[[13,28],[17,29],[18,27],[14,29]][ph];twinkle(K,x+K.bx,y+K.by,ph%2===0,['#ffffff','#bfe8ff']);
      soles(K,i=>GLOW[(i+ph)%3],i=>GLOW[(i+ph+1)%3])},
    aurora(K){const ph=beat(K.P);
      at(K,['.s.....s.','.sW...Ws.','..sWjWs..'],{s:'#a9b6d4',W:'#ffffff',j:ph%2?'#ffffff':'#9af0ff'},11,18); // a silver necklace
      const[x,y]=[[14,31],[18,33],[13,35],[19,30]][ph];twinkle(K,x+K.bx,y+K.by,true,['#ffffff','#d8fbff'])},
    icecrystal(K){const{bx,by,P}=K,ph=beat(P),cr={a:'#2f64a6',b:'#9ae6ff',B:'#ffffff',C:'#4fb0f0'};
      at(K,['.wwwwwww.','wWWwwwWWw'],{w:'#ffffff',W:'#c3e8ff'},11,18);
      // faceted crystals on the shoulders: the far one stands clear, the near one's points rise behind the neck
      at(K,['...a.','..aBa','..aBC','.aBbC','aBbbC','aBbCa','.aCa.'],cr,18,15);
      at(K,['.a....','aBa.a.','aBbaBa','aBbCbC','.abbCa','..aCa.'],cr,8,15);
      at(K,['.w.','wWw','.w.'],{w:'#c3e8ff',W:ph%2?'#ffffff':'#7fd8ff'},18,22); // a small snowflake on the chest
      const g=[[12,28],[19,28],[13,24],[20,22]][ph];twinkle(K,g[0]+bx,g[1]+by,ph>1,['#ffffff','#bfeeff']);
      for(const[x,y]of[[11+P.near[0],34+P.near[1]],[20+P.far[0],34+P.far[1]]])K.part(put(['.w.','wCw'],{w:'#ffffff',C:'#7fd8ff'},x,y))},
    sakura(K){const{P,bx,by}=K,ph=beat(P),s=round(lag(P)*.25);
      at(K,['.wwwwwww.','.rwwwwwr.','..r.wwr..'],{w:'#fff8fb',r:'#c43a5a'},11,18); // the crossed white collar over a red one
      // the big ribbon tied at the back of the waist
      K.part(put(['RR...RR','RrRkRrR','RrrkrrR','RrRkRrR','RR...RR'],{R:RIB[1],r:RIB[2],k:RIB[0]},6+bx-s,24+by-max(0,s)),1);
      // petals drift down beside the hakama, one step each beat
      const rows=[[2,5],[4,1],[6,3],[3,6]][ph];for(const side of[0,1]){const[l,r,y]=hem(K,7,rows[side]),x=side?r+2:l-3;
        K.part([[x,y,'#ffc6da'],[x+1,y,'#ff9fbf'],[x+side,y+1,'#ffe8f0']])}
      K.part([[13+P.near[0],34+P.near[1],'#e6c08a'],[13+P.near[0],35+P.near[1],'#e6c08a'],[21+P.far[0],34+P.far[1],'#e6c08a']])}, // boot laces
    neon(K){const{P,bx,by}=K,ph=beat(P);
      at(K,['.kkkkkk..','kKppppKk.','.kk...kk.'],{k:'#181a26',K:'#3c4258',p:NE.p},9,17); // the hood, bunched behind the neck
      // baggy cargo trousers over the legs, with pockets
      const cargo=['#1f2230','#323748','#4a5168','#6c7590'];
      for(const[hip,foot]of[[[18+bx,31+by],[19.5+P.far[0],34+P.far[1]]],[[13+bx,31+by],[12.5+P.near[0],34+P.near[1]]]]){
        K.part(K.limb(hip,foot,4.4,cargo),1);const mx=round((hip[0]+foot[0])/2),my=round((hip[1]+foot[1])/2);
        K.part(put(['ab','ab'],{a:'#6c7590',b:'#262a3a'},mx-1,my-1))}
      K.part([[11+P.near[0],34+P.near[1],NE.l],[11+P.near[0],35+P.near[1],NE.L]]); // a lime strap
      K.part([25,26,27].map(y=>[12+bx,y+by,y===26?NE.L:NE.l])); // the back piping again (over the stripe's body pixels)
      K.part(put(['pPpPpPpPpP'],{p:NE.p,P:NE.P},12+bx,29+by)); // the jacket's hem back over the trousers
      soles(K,i=>(i+ph)%2?NE.L:NE.l,i=>(i+ph)%2?NE.L:NE.l); // glowing soles
      K.part([[12+P.near[0],36+P.near[1],NE.p],[13+P.near[0],35+P.near[1],NE.p],[14+P.near[0],36+P.near[1],ph%2?NE.C:NE.c],[21+P.far[0],36+P.far[1],NE.p]])},
    emperor(K){const{bx,by}=K,ph=beat(K.P);
      at(K,['..wwwwwww..','.wWwwwkwWw.','wWwkwwwwwWw','.w..w...w..'],{w:'#ffffff',W:'#dfe5f2',k:'#15151c'},10,17); // an ermine capelet
      at(K,['g.....g','.g...g.','..gRg..','..rRr..','...r...'],{g:'#f0bd48',R:ph%2?'#ffffff':'#ff9ab0',r:'#e0204a'},13,20); // a chain with a great ruby
      const gl=[[17,23],[15,28],[19,31],[13,34]][ph];twinkle(K,gl[0]+bx,gl[1]+by,ph!==1,['#ffffff','#fff3b0'])},
  };
  const collar=W0.collar;
  W0.collar=(K,W)=>{const k=SR(W.collar);if(k&&COLLAR[k])COLLAR[k](K,W);else collar(K,W)};

  // ---- capes, a train and ribbon ends, worn behind the body (a back piece replaces them, as wings replace a cape)
  const TAIL={
    galaxy(K){const ph=beat(K.P),pt=cape(K,13,8,(u,v,s,x,y)=>galaxyCape(u,v,s,x,y,ph));
      const[x,y]=pt([.35,.6,.25,.5][ph],[.55,.7,.82,.4][ph]);twinkle(K,x,y,true,['#ffffff','#bfe8ff'])},
    aurora(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      sheet(K,v=>{const s=l*v*1.3,up=max(0,l)*v*v*.8;return[11+bx-7.5*Math.pow(v,.9)-s,13.5+bx-3*v-s*.6,25+by+11*v-up]},(u,v,x,y,d)=>{
        if(d<.5)return'#ffffff';if(v>.93)return'#d3daea';const c=sky(x,v*.85+.15,u<.4?2:1,ph);return v<.25?veil(c):c},(u,v)=>v<.93||u%.25<.15)},
    icecrystal(K){const ph=beat(K.P),pt=cape(K,14,8,(u,v,s,x,y,d)=>{
      if(d<.5||(x-y*2+40)%7===0&&(x+y)%2===0)return'#ffffff'; // a white edge and frost lines
      return IC[clamp(s+(v<.25?1:v>.62?-1:0)+((x*2+y+ph)%11===0?1:0),0,4)]},
      (u,v)=>v<.8||v<1.05-Math.abs(((u*4.5)%1)-.5)*.6,1.05); // an icicle hem
      const[x,y]=pt(.42,.45);K.part(put(SNOW,{w:'#ffffff',b:'#4fb0f0',W:ph%2?'#ffffff':'#c3e8ff'},x-2,y-2))},
    sakura(K){const{P,bx,by}=K,l=lag(P);
      for(const[dx,len,w]of[[0,8,1.8],[2,6,1.6]]){const a=[8+bx+dx,27+by],b=[a[0]-l*.9-1.5,a[1]+len-max(0,l)*.6];K.part(K.limb(a,b,w,RIB),1)}},
    emperor(K){const ph=beat(K.P);cape(K,17,12,(u,v,s,x,y,d)=>{
      if(v>.92)return ermine(x,y,s>1?2:1); // an ermine hem
      if(d<.5)return(x+y-ph*2)%5===0?GD[3]:GD[2]; // a gold edge, a shimmer running along it
      if(v>.85)return(x+ph)%3===0?GD[3]:GD[1]; // a band of gold embroidery
      if(d<1.5)return CR[1];
      if((x*3+y*5)%17===0&&s>1)return GD[2]; // little gold crowns sewn on the velvet
      return['#28040e',CR[0],CR[1],CR[2]][s]})},
  };
  const tail=W0.tail;
  W0.tail=(K,W)=>{const k=SR(W.tail);if(k&&TAIL[k])TAIL[k](K,W);else tail(K,W)};

  // ---- sleeves: drawn under the arm, so cuffs and wide sleeves show round it
  const SLEEVE={
    galaxy(K,W,e,h){cuff(K,e,h,4,[GLOW[0],GLOW[1],GLOW[2],GLOW[2]])},
    aurora(K,W,e,h){cuff(K,e,h,3.8,['#8c93ab','#d3daea','#ffffff','#ffffff'])},
    icecrystal(K,W,e,h){cuff(K,e,h,4.4,['#3f78b4','#c3e8ff','#ffffff','#ffffff'])},
    sakura(K,W,e,h){wideSleeve(K,e,h,5,(x,y,j,back)=>j>4?RIB[1]:bloom(x+2,y)||SK[back?3:(x+y)%5===0?3:2])},
    neon(K,W,e,h){cuff(K,e,h,4.2,['#0c0d14',NE.p,NE.P,NE.P],1.6)},
    emperor(K,W,e,h){cuff(K,e,h,5,['#a9b0c8','#dfe5f2','#ffffff','#ffffff'],2.2);K.part([[round(h[0]-1),round(h[1]),'#15151c']])},
  };
  const sleeve=W0.sleeve;
  W0.sleeve=(K,W,e,h)=>{const k=SR(W.wide);if(k&&SLEEVE[k])SLEEVE[k](K,W,e,h);else sleeve(K,W,e,h)};

  // ---- skirts
  const SKIRT={
    aurora(K){const ph=beat(K.P);flare(K,9,(u,v,s,x,y,j,i)=>{
      if(j===0)return'#d3daea';
      if(j===9)return i%3===2?null:i%3?'#d3daea':'#ffffff'; // a scalloped silver hem
      if(j===4)return i%3===1?'#ffffff':veil(sky(x,v,s+1,ph)); // the lace edge of the sheer over-layer
      const c=sky(x,v,s,ph);return j<4?veil(c):c},1.5)},
    sakura(K){flare(K,7,(u,v,s,x,y,j,i)=>j===0?PLUM[2]:j===6?(i%3===1?'#ffc6da':PLUM[1]):j===7?(i%2?PLUM[3]:PLUM[2]):PLUM[s])},
    emperor(K){const ph=beat(K.P);flare(K,9,(u,v,s,x,y,j,i)=>{
      if(j>=8||u>.88)return ermine(x,y,s); // ermine round the hem and up the front
      if(j===7)return i%4===2?['#e0204a','#2050e0','#10a060'][(i>>2)%3]:(i+ph)%4===0?GD[3]:GD[2]; // a jewelled border
      if(j===6)return i%2?CR[2]:CR[1]; // over a crimson band
      if((i+j-ph*2)%9===0&&s>0)return GD[3]; // a shimmer runs across the gold
      return(i%4===1&&j%3===2)?GD[min(3,s+1)]:GD[s]},1)},
  };
  const skirt=W0.skirt;
  W0.skirt=(K,W)=>{if(W.sr&&SKIRT[W.sr])SKIRT[W.sr](K,W);else skirt(K,W)};
})();
