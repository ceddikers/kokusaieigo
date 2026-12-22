'use strict';
// shop pieces, second collection (js/unlocks.js prices them): racer, steampunk, vampire, cakedress, phantom, liondance
// and the super rare coral, robosuit, stormgod, dragonarmor.
// Built like js/wear/outfits-rare.js: tops are painted pixel by pixel (sew); collars, tails, sleeves and skirts wrap the wardrobe's
// own functions and hand every other kind back. Moving details read the pose: beat(P) turns a pose into a step 0-3.
(()=>{
  const W0=WARDROBE,put=W0.put,round=Math.round,floor=Math.floor,max=Math.max,min=Math.min,sin=Math.sin,cos=Math.cos,PI=Math.PI,rad=PI/180;
  const lag=P=>max(-4,min(7,P.cape));
  const beat=P=>{const n=P.cape*2+P.body[1]+P.head[1]*3+P.body[0]*5+P.near[0]*2+P.near[1]+P.far[0]*3+P.far[1]*5+P.hand[0]+P.hand[1]*2+P.farHand[0]+({blink:1,happy:2,shout:3,hurt:1}[P.face]||0);return(round(n)%4+4)%4};
  const kind=k=>typeof k==='string'&&k.startsWith('x4-')?k.slice(3):null;
  const clamp=(s,a=0,b=3)=>max(a,min(b,s));
  const all4=c=>[c,c,c,c];

  // ---- a top map from a function: sil holds the shading (1-4), f(x,y,shade 0-3) gives each pixel's colour
  const POOL='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ056789!$%&*+-=?@^_~<>/|:;,#()[]{}';
  const sew=(sil,f)=>{const c={},key=new Map();let n=0;
    const rows=sil.map((r,y)=>[...r].map((s,x)=>{if(s==='.')return'.';const h=f(x,y,+s-1);if(!key.has(h)){key.set(h,POOL[n++]);c[key.get(h)]=h}return key.get(h)}).join(''));return{rows,c}};
  const COAT=['..2333332..','.233443332.','.233443332.','.123343332.','.123343322.','.123333322.','.123333222.','.123343322.','.1233433221','12233432221','1222332222.'];
  const SUIT=['..2333332..','.234443332.','.234443332.','.123343332.','.123343322.','.123333322.','.123333222.','.123343322.','.123343322.','.1223322211'];
  const BOX=['.23333333..','2344433332.','2344433332.','2334433332.','2333433322.','1233333322.','1233333222.','.123343322.','.123343322.','.1223322211'];
  const BODICE=['..2333332..','.233443332.','.233443332.','.123343332.','.123343322.','..12333322.','..12333322.'];

  // ---- tools
  const at=(K,m,c,x,y,sep)=>K.part(put(m,c,round(x+K.bx),round(y+K.by)),sep);
  const one=l=>{const m=new Map();for(const q of l)m.set(q[0]+','+q[1],q);return[...m.values()]};
  // filled shapes: f(x,y) gives a colour or nothing
  const poly=(p,f)=>{const o=[],xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);
    for(let y=floor(min(...ys))-1;y<=max(...ys)+1;y++)for(let x=floor(min(...xs))-1;x<=max(...xs)+1;x++){let n=false;
      for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y+.01!==d>y+.01&&x+.01<(c-a)*(y+.01-b)/(d-b)+a)n=!n}
      if(n){const c=f(x,y);if(c)o.push([x,y,c])}}return o};
  const disc=(cx,cy,r,f)=>{const o=[];for(let y=floor(cy-r);y<=cy+r;y++)for(let x=floor(cx-r);x<=cx+r;x++){const d=Math.hypot(x-cx,y-cy);if(d<=r){const c=f(d,x-cx,y-cy);if(c)o.push([x,y,c])}}return o};
  const line=(a,b,c)=>{const n=max(1,round(max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])))),o=[];for(let i=0;i<=n;i++)o.push([round(a[0]+(b[0]-a[0])*i/n),round(a[1]+(b[1]-a[1])*i/n),typeof c==='function'?c(i/n):c]);return o};
  // cloth between two edges: edge(v) gives [left x, right x, y] at v (0 top, 1 hem)
  const sheet=(K,edge,f,keep,vmax=1)=>{const px=new Map();
    for(let v=0;v<=vmax+1e-9;v+=.02){const[l,r,y]=edge(v),w=max(1,r-l);for(let u=0;u<=1+1e-9;u+=.4/w){if(keep&&!keep(u,v))continue;
      const X=round(l+(r-l)*u),Y=round(y),c=f(u,v,X,Y,X-l);if(c)px.set(X+','+Y,[X,Y,c])}}
    K.part([...px.values()],1)};
  // a cape from the back of the neck, len rows long and spread wide at the hem, swinging back with the pose. Returns where (u,v) lands.
  const cape=(K,len,spread,f,keep,vmax,top=19)=>{const{P,bx,by}=K,l=lag(P);
    const edge=v=>{const s=l*v*(1.05+v*.25),up=max(0,l)*v*v*.9;return[11.5+bx-spread*Math.pow(v,.85)-s,15+bx-1.5*v-s*.55,top+by+len*v-up]};
    sheet(K,edge,(u,v,x,y,d)=>{const fold=sin(u*PI*3.2+v*1.2+l*.25),s=(u<.35?3:u<.7?2:1)+(fold>.75?1:fold<-.8?-1:0)-(v>.92?1:0);return f(u,v,clamp(s),x,y,d)},keep,vmax);
    return(u,v)=>{const[a,b,y]=edge(v);return[round(a+(b-a)*u),round(y)]}};
  // a skirt that opens with the feet; f(u across, v down, shade, x, y, row, column), step(j) widens a row
  const hem=(K,n,j,wide=0)=>{const{P,bx,by}=K,sway=lag(P)*.3,e=Math.pow(j/n,.8);
    const L1=min(10+bx*.6,10+P.near[0])-max(0,sway)*.6-wide,R1=max(21.5+bx*.6,22+P.far[0]*.85)-max(0,sway)*.3+wide*.4;
    return[round(12+bx+(L1-12-bx)*e),round(20+bx+(R1-20-bx)*e),27+by+j]};
  const flare=(K,n,f,wide=0,step=()=>0)=>{const o=[];
    for(let j=0;j<=n;j++){const v=j/n,[a,b,y]=hem(K,n,j,wide),l=a-step(j),r=b+step(j);
      for(let x=l;x<=r;x++){const u=(x-l)/(r-l||1),q=u*5,fr=q-floor(q),s=fr<.3?(q<3?3:2):fr<.72?(q<4?2:1):0,c=f(u,v,s,x,y,j,x-l);if(c)o.push([x,y,c])}}
    K.part(o,1)};
  const twinkle=(K,x,y,big,c)=>K.part([[x,y,c[0]],...(big?[[x-1,y,c[1]],[x+1,y,c[1]],[x,y-1,c[1]],[x,y+1,c[1]]]:[])]);
  // a cuff round the forearm just above the hand; a gauntlet covers the forearm from t0 (0 elbow) to the wrist
  const cuff=(K,e,h,w,c,back=2)=>{const dx=h[0]-e[0],dy=h[1]-e[1],d=Math.hypot(dx,dy)||1,cx=h[0]-dx/d*back,cy=h[1]-dy/d*back;
    K.part(K.limb([cx-dx/d*.6,cy-dy/d*.6],[cx+dx/d*.6,cy+dy/d*.6],w,c),1)};
  const guard=(K,e,h,w,c,t0=.2)=>{const p=t=>[e[0]+(h[0]-e[0])*t,e[1]+(h[1]-e[1])*t];K.part(K.limb(p(t0),p(.72),w,c),1)};
  const soles=(K,cn,cf)=>{const P=K.P;K.part([...[1,2,3,4,5,6,7].map(i=>[9+P.near[0]+i,37+P.near[1],cn(i)]),...[1,2,3,4,5].map(i=>[18+P.far[0]+i,37+P.far[1],cf(i)])])};
  // the two legs, far one first: [hip, foot, near?]
  const legs=K=>[[[18+K.bx,30+K.by],[19.5+K.P.far[0],33+K.P.far[1]],0],[[13+K.bx,30+K.by],[12.5+K.P.near[0],33+K.P.near[1]],1]];

  // ================= racer: a red racing suit, white chevrons, a chequered band and the winner's chequered flag as a cape
  const RC=['#7a1024','#c21f34','#f0424a','#ff9080'],WT=['#8c93ab','#c9d1e2','#f2f6fd','#ffffff'],BK=['#101119','#1f212e','#363a4e','#5c6282'],GD=['#80511c','#c08428','#f0bd48','#ffe99a'];
  const racerTop=sew(SUIT,(x,y,s)=>{
    if(y===0)return BK[s];
    if(y===7||y===8)return(x+y)%2?WT[clamp(s+1,1,3)]:BK[1]; // the chequered band
    if(x===8&&y<7)return y%2?'#ffd93a':'#e0a21c'; // a gold zip
    const d=x+y;if(d===10||d===11)return WT[clamp(s+1,1,3)];if(d===12)return'#2f64c8'; // a white and blue flash
    return RC[s]});

  // ================= steampunk
  const LE=['#331a14','#643722','#96592e','#cf9152'],BR=['#6a3f14','#b0741f','#e2a83a','#ffe08a'],TE=['#123f44','#1d6a6c','#2f9a92','#7fdcca'],CU=['#6a2a1c','#a84a2a','#d97845','#ffbd8a'];
  const steamTop=sew(COAT,(x,y,s)=>{
    if(y===0)return LE[s];
    if(y===6)return x===8?'#fff0a8':x===7||x===9?BR[2]:BR[clamp(s,0,1)]; // a brass belt
    if(x>=6&&x<=8&&y<6)return x===7&&y%2?BR[3]:TE[clamp(s+(x===6?0:1))]; // a teal waistcoat with brass buttons
    if(y===10)return BR[s>1?2:1];
    if(x===9)return LE[3];
    return LE[s]});
  const GEAR=[['.y.y.y.','yYYYYYy','.Yo.oY.','yY.k.Yy','.Yo.oY.','yYYYYYy','.y.y.y.'],['..y.y..','.yYYYy.','yYo.oYy','.Y.k.Y.','yYo.oYy','.yYYYy.','..y.y..']];

  // ================= vampire noble
  const VB=['#150c1e','#291836','#44295a','#7a55a0'],BL=['#4a0618','#8f1230','#d8264c','#ff7a86'];
  const vampTop=sew(COAT,(x,y,s)=>{
    if(y===0)return VB[2];
    if(x>=6&&x<=8&&y>0&&y<8)return x===7&&y%3===1?'#ffe08a':(x+y)%2?BL[clamp(s+1,1,3)]:BL[1]; // a brocade waistcoat
    if(x===9&&y<9||x===5&&y>6)return GD[2]; // gold edges
    return VB[s]});

  // ================= strawberry cake dress
  const PK=['#c2487a','#ee7fa8','#ffb0cb','#ffe0ea'],CM=['#d9b9a8','#f6e2cf','#fff8ee','#ffffff'],SP=['#c98a4a','#edb868','#ffd994','#fff0c4'];
  const cakeTop=sew(BODICE,(x,y,s)=>{
    if(y===0)return CM[clamp(s+1,1,3)];
    if(y===6)return x%2?'#e0264a':'#ff6a80'; // a ribbon of strawberry jam
    if(x===8)return y%2?'#ff4f6e':CM[3]; // little berries down the front
    return(x+y*2)%5===0?PK[3]:PK[s]});
  const BERRY=['.gG.','rRrr','rrsr','.rd.'],BERRY2=['.g.','Rrr','rrs','.r.'],BERRYC={g:'#2f8a4a',G:'#7fdc7a',r:'#f0304e',R:'#ff9aa4',s:'#ffe08a',d:'#b01838'};

  // ================= phantom thief
  const EM=['#062c2e','#0d5047','#178168','#4fd0a4'],IV=['#b8a27c','#e4d3ae','#fff4d8','#ffffff'];
  const phantomTop=sew(COAT.slice(0,8),(x,y,s)=>{
    if(y===0)return EM[3];
    if(x>=6&&x<=8)return x===7&&y%2?GD[2]:IV[clamp(s+(x===6?0:1))]; // an ivory waistcoat, gold buttons
    if(x===9)return GD[y%2?3:2];
    if(y===7)return GD[1];
    return EM[s]});

  // ================= lion dancer
  const LR=['#6e0f1c','#b81f2a','#ec3f3a','#ff9470'],KG=['#0d4632','#14704c','#1f9a62','#66d692'];
  const lionTop=sew(SUIT,(x,y,s)=>{
    if(y===6||y===7)return(x+y)%2?'#ffffff':'#e8d9f0'; // a twisted white rope
    if(x===8&&y<6)return GD[2];
    const g={'3,1':1,'2,2':1,'2,3':1,'3,4':1,'4,3':1,'6,3':1,'7,4':1,'7,5':1,'6,5':1,'3,8':1,'4,9':1,'6,8':1,'7,9':1}[x+','+y];if(g)return s>1?GD[3]:GD[2]; // gold curls
    return LR[s]});
  // the lion's head, looking back over the shoulder; the last four rows are the jaw, which claps
  const LION=['..ww.ww.ww..','.wWwwWwwWwww','.kkkrkkkRwWw','.yYkryYkRrww','rRrrrRRrrrwW','RkrrkRrrrrww','rrrrrrrrrdwW','wwwwwwwrrdww'],JAW=['wwwwwwwrddwW','rrRrrrrrdww.','.yyrrrddd.w.'];
  const LIONC={w:'#ffffff',W:'#cdd6ee',k:'#1a1420',y:'#f0bd48',Y:'#fff3b0',r:'#e2322f',R:'#ff8262',d:'#98182a'};
  // the green cloth with white curls that a lion dance is known by
  const CURL=['.www..','w...w.','w.w.w.','w..ww.','.w....','......'];

  // ================= coral sea royal
  const CO=['#a82a4a','#ee5a62','#ff9478','#ffd2b0'],SEA=['#125a86','#1f94b4','#48cfd2','#b6fbee'],PU=['#4a2f8a','#7a55c4','#b48cf0','#ead6ff'],PEARL=['#b9b4d6','#e9e4f8','#ffffff'];
  // overlapping scales: each row of arcs is shifted half a scale
  const scale=(x,y)=>{const i=((x+(floor(y/2)%2?2:0))%4+4)%4,j=(y%2+2)%2;return j===1&&i!==1?-1:j===0&&i===1?1:0};
  const coralTop=sew(BODICE,(x,y,s)=>{
    if(y===0)return PEARL[s>1?2:1];
    if(y===6)return x%2?PEARL[2]:PEARL[0]; // a belt of pearls
    return(y<3?CO:y<5?[CO[0],'#e0609a','#ff9ac0','#ffe0ee']:PU)[clamp(s+scale(x,y))]});
  const FISH=[['.o.oo.','ooWoko','.o.oo.'],['o..oo.','.oWoko','o..oo.']],FISHC={o:'#ff8a2e',W:'#ffffff',k:'#241a30'};

  // ================= robot suit
  const RW=['#7a86a4','#b4c0d8','#e6edf8','#ffffff'],OR=['#a8400e','#f0701a','#ffa23a','#ffe08a'],MT=['#1c2234','#333c56','#56627f','#8f9dbd'],CY=['#0e86c0','#2fd8f8','#aef8ff','#ffffff'];
  const roboTop=sew(BOX,(x,y,s)=>{
    if(y===0)return MT[s];
    if(y===6)return MT[clamp(s-1)];
    if(y===5&&x<9)return OR[clamp(s)];
    if(x===4&&y<5||y===8&&x%3===1)return RW[0]; // panel lines
    if(y===9)return OR[clamp(s,1,2)];
    return RW[s]});

  // ================= storm god
  const ST=['#141a52','#28368e','#4660d0','#9ab0ff'],BO=['#e08a12','#ffd22e','#fff39a','#ffffff'],TG=['#a8620e','#e89a1c','#ffc93c','#ffec94'],SA=['#5a2a9a','#8f4fd8','#c98aff','#f0d4ff'],CL=['#8f98cc','#c8d0f0','#f0f3ff','#ffffff'];
  const stormTop=sew(BODICE,(x,y,s)=>{
    if(y===0)return GD[clamp(s,1,3)];
    if(y===6)return x%3===2?'#fff0a8':GD[1];
    const b={'7,1':1,'6,2':1,'7,3':1,'8,3':1,'7,4':1,'6,5':1,'2,1':1,'3,2':1,'2,3':1,'3,4':1}[x+','+y];if(b)return BO[x>5?2:1]; // lightning down the chest
    return ST[s]});
  const DRUM=['..yyy..','.yWkky.','yWwwkwy','ykwwwky','ywkwwwy','.ykkwy.','..yyy..'];

  // ================= black dragon armour
  const DR=['#0c0912','#1f1829','#3a2f49','#7d6a92'],FI=['#b0240a','#ff5a1e','#ffb43c','#fff4b0'];
  const dragonTop=sew(BOX,(x,y,s)=>{
    if(y===0)return DR[2];
    if(y===6)return x===8?FI[3]:x===7?FI[1]:DR[0];
    const crack={'2,3':1,'3,4':1,'3,5':1,'5,2':1,'6,3':1,'6,4':1,'5,8':1,'6,7':1,'2,8':1,'3,9':1,'8,8':1,'7,9':1}[x+','+y];if(crack)return FI[(x+y)%2?1:2]; // molten cracks
    if((x+y*2)%5===0&&s>1)return DR[3]; // the shine on the scales
    return DR[s]});
  // a dragon's head on the far shoulder, looking ahead
  const DHEAD=['h..h.....','hh.hh....','.dDDDdd..','dDDfFDDd.','dDDDDDDDd','.dDdddddd','..dgGgG..','..dddd...'];

  Object.assign(WD_C,{
    x4racer:RC,x4racerleg:RC,x4white:WT,x4black:BK,
    x4leather:LE,x4brass:BR,x4trousers:['#2a2420','#453a34','#6a5a4e','#978574'],
    x4vamp:VB,x4blood:BL,x4cream:CM,x4pink:PK,x4berry:['#8f1230','#d8264c','#ff6a80','#ffc0c8'],
    x4emerald:EM,x4slim:['#12131c','#22242f','#3a3d4e','#646a84'],
    x4lion:LR,x4gold:GD,x4coral:CO,x4sea:SEA,x4pearl:['#9a90c0','#d8d0ee','#fbf6ff','#ffffff'],
    x4robo:RW,x4metal:MT,x4storm:ST,x4dragon:DR,
  });
  Object.assign(W0.tops,{x4racer:racerTop.rows,x4steam:steamTop.rows,x4vamp:vampTop.rows,x4cake:cakeTop.rows,x4phantom:phantomTop.rows,x4lion:lionTop.rows,x4coral:coralTop.rows,x4robo:roboTop.rows,x4storm:stormTop.rows,x4dragon:dragonTop.rows});
  const wear=(k,o)=>({...o,...(o.x4?{skirt:o.skirt}:{}),collar:'x4-'+k,tail:'x4-'+k,wide:'x4-'+k});
  Object.assign(W0.outfits,{
    racer:wear('racer',{top:'x4racer',topC:'x4racer',c:racerTop.c,legs:'x4racerleg',upper:'x4white',shoe:'x4black',sleeve:4.8,stripe:'#ffffff'}),
    steampunk:wear('steampunk',{top:'x4steam',topC:'x4leather',c:steamTop.c,legs:'x4trousers',upper:'x4leather',shoe:'x4leather',sleeve:4.6}),
    vampire:wear('vampire',{top:'x4vamp',topC:'x4vamp',c:vampTop.c,legs:'x4slim',upper:'x4slim',shoe:'x4black',sleeve:4.6}),
    cakedress:wear('cakedress',{top:'x4cake',topC:'x4cream',c:cakeTop.c,legs:'x4cream',upper:'x4pink',shoe:'x4berry',skirt:'x4pink',skirtLen:9,x4:'cakedress'}),
    phantom:wear('phantom',{top:'x4phantom',topC:'x4emerald',c:phantomTop.c,legs:'x4slim',upper:'x4slim',shoe:'x4black',sleeve:4.4}),
    liondance:wear('liondance',{top:'x4lion',topC:'x4lion',c:lionTop.c,legs:'x4lion',upper:'x4white',shoe:'x4gold',sleeve:4.8}),
    coral:wear('coral',{top:'x4coral',topC:'x4coral',c:coralTop.c,legs:'x4sea',upper:'x4pearl',shoe:'x4pearl',skirt:'x4coral',skirtLen:9,x4:'coral'}),
    robosuit:wear('robosuit',{top:'x4robo',topC:'x4robo',c:roboTop.c,legs:'x4metal',upper:'x4robo',shoe:'x4robo',sleeve:5.4}),
    stormgod:wear('stormgod',{top:'x4storm',topC:'x4storm',c:stormTop.c,legs:'x4storm',upper:'x4gold',shoe:'x4storm',skirt:'x4storm',skirtLen:6,x4:'stormgod',sleeve:4.6,stripe:'#ffd22e'}),
    dragonarmor:wear('dragonarmor',{top:'x4dragon',topC:'x4dragon',c:dragonTop.c,legs:'x4dragon',upper:'x4dragon',shoe:'x4dragon',sleeve:5.4,stripe:'#ff5a1e'}),
  });

  // ---- collars: everything worn over the body
  const COLLAR={
    racer(K){
      at(K,['.kkKKkkk.','.wwwkwww.'],{k:BK[1],K:BK[3],w:'#ffffff'},11,18);
      K.part([25,26,27].map(y=>[12+K.bx,y+K.by,y===27?BK[1]:RC[0]]));
      for(const[hip,foot,near]of legs(K)){const x=round((hip[0]+foot[0])/2),y=round((hip[1]+foot[1])/2);
        K.part(put(['ww','bb'],{w:'#ffffff',b:'#2f64c8'},x-1,y));} // a flash above each knee
      const ph=beat(K.P);if(ph%2)K.part([[13+K.bx,21+K.by,'#ffffff']]);
      soles(K,i=>i%2?'#f0424a':'#c21f34',i=>i%2?'#f0424a':'#c21f34')},
    steampunk(K){const{bx,by}=K,ph=beat(K.P);
      // goggles pushed down round the neck
      at(K,['.lyyylyyyl','lyTtyyTtyl','.yttylyty.'],{l:LE[1],y:BR[2],T:'#e8fff8',t:'#3cc8b4'},11,17,1);
      at(K,GEAR[ph%2],{y:BR[1],Y:BR[2],o:BR[1],k:'#ffe99a'},7,17,1); // a cog on the shoulder that turns
      at(K,['.y.','yGy','.y.'],{y:BR[2],G:ph%2?'#aef8e0':'#3cc8b4'},19,29,1); // a gauge on the belt
      const s=[[16,31],[14,33],[18,32],[15,34]][ph];twinkle(K,s[0]+bx,s[1]+by,false,['#ffe99a','#ffe99a'])},
    vampire(K){const ph=beat(K.P);
      at(K,['.wwwwwww.','.wWwwwWw.','..wWjWw..','...wWw...','....w....'],{w:'#ffffff',W:'#c9cfe4',j:ph%2?'#ffb0c0':'#ff2f55'},12,18); // a lace cravat with a ruby
    },
    cakedress(K){const ph=beat(K.P);
      at(K,['.wwWwwWww.','wWwwWwwWww','.W.wWw.W..'],{w:'#ffffff',W:'#f6dccf'},10,17,1); // whipped cream round the neck
      at(K,BERRY,BERRYC,17,19,1);
      const p=[[9,24],[22,24],[8,30],[23,31]][ph];twinkle(K,p[0]+K.bx,p[1]+K.by,true,['#ffffff','#ffd0e0'])},
    phantom(K){const ph=beat(K.P);
      at(K,['eE.....Ee.','eEwwwwwEe.','.eEwrrwe..','...wrRw...','....rr....'],{e:EM[1],E:EM[3],w:'#ffffff',r:'#8a2fc0',R:'#d98aff'},11,17); // turned-up lapels and a violet tie
      at(K,['.Yy','Y..','.Yy'],{Y:ph%2?'#ffffff':'#fff3b0',y:GD[2]},18,24); // a crescent moon
      K.part([[12+K.P.near[0],33+K.P.near[1],GD[2]],[13+K.P.near[0],33+K.P.near[1],GD[3]],[11+K.P.near[0],33+K.P.near[1],GD[2]],[19+K.P.far[0],33+K.P.far[1],GD[2]],[20+K.P.far[0],33+K.P.far[1],GD[1]]])},
    liondance(K){const{P,bx,by}=K,ph=beat(P);
      // shaggy trousers: red, with tufts of white and gold fur in rows
      for(const[hip,foot,near]of legs(K)){K.part(K.limb([hip[0],hip[1]+.5],[foot[0],foot[1]+.5],5.6,LR),1);
        for(const[t,c,d]of[[.35,'#ffd45e','#e09a2e'],[.95,'#ffffff','#cdd6ee']]){const x=round(hip[0]+(foot[0]-hip[0])*t),y=round(hip[1]+(foot[1]-hip[1])*t);
          K.part([-3,-2,-1,0,1,2,3].flatMap(i=>[[x+i,y,c],...((i+ph)%2?[[x+i,y+1,d]]:[])]))}}
      // the mane round the neck, and two bells that swing
      at(K,['..wwWwwWw..','.wWwwWwwWw.','wwWwwWwwWww','.W.wW.wW.W.'],{w:'#ffffff',W:'#cdd6ee'},10,17,1);
      const s=round(lag(P)*.3);for(const[x,y]of[[14,28],[19,28]])at(K,['.r.','yYy','yyy','.k.'],{r:'#ffffff',y:GD[2],Y:'#fff6c8',k:'#5a3210'},x-1-s,y,1)},
    coral(K){const{P,bx,by}=K,ph=beat(P),c={a:CO[0],b:CO[1],B:CO[2],C:CO[3]};
      at(K,['.pPpPpPp.','..p...p..','...pTp...'],{p:'#e9e4f8',P:'#ffffff',T:ph%2?'#ffffff':'#7ff0e6'},11,18); // pearls with a sea-blue drop
      // coral growing on the shoulders
      at(K,['....b.','.b..C.','.Cb.Bb','..bBb.','..aBa.'],c,19,15,1);
      at(K,['.b...','bC.b.','.bBb.','aBBb.','.aBa.'],c,8,17,1);
      const q=[[24,28],[7,33],[26,20],[5,27]][ph];at(K,['.w.','w.b','.b.'],{w:'#ffffff',b:'#8fe6ff'},q[0],q[1]); // a bubble
      const r=[[8,26],[25,33],[6,22],[27,25]][ph];K.part([[r[0]+bx,r[1]+by,'#d8fbff']])},
    robosuit(K){const{P,bx,by}=K,ph=beat(P);
      // armoured legs: dark joints, white shins, orange knees, heavy boots
      for(const[hip,foot,near]of legs(K)){const k=[(hip[0]+foot[0])/2+.6,(hip[1]+foot[1])/2];
        K.part(K.limb(k,[foot[0],foot[1]+1.4],5.6,RW),1);K.part(disc(round(k[0])+(near?0:0),round(k[1]),1.6,(d,x,y)=>x+y<0?OR[2]:OR[1]),1);
        const X=round(foot[0])-4,Y=33+(near?P.near[1]:P.far[1]);
        K.part(put(near?['.wwwww...','wwWWwww..','ooooooooo','ccccccccc']:['.wwwww..','wWWwwww.','oooooooo','cccccccc'],{w:RW[2],W:RW[3],o:OR[1],c:CY[ph%2?1:2]},X,Y+1),1)}
      at(K,['kKKKKKKk.','.kkkkkkk.'],{k:MT[1],K:MT[3]},11,18);
      // square shoulders with lights
      at(K,['.WWWWWo','WWwwwwo','WwwwwCo','wwwwwCo','.ooooo.'],{W:RW[3],w:RW[2],o:OR[1],C:CY[1]},19,17,1);
      at(K,['.WWWWWWW','WWwwwwwo','WwCCwwwo','WwwwwwoO','.ooooooo'],{W:RW[3],w:RW[2],o:OR[1],O:OR[0],C:CY[ph%2?2:1]},6,16,1);
      // the reactor in the chest, beating
      at(K,['.kkk.','kcCck','kCWCk','kcCck','.kkk.'],{k:MT[1],c:CY[0],C:ph%2?CY[2]:CY[1],W:'#ffffff'},17,21)},
    stormgod(K){const{P,bx,by}=K,ph=beat(P);
      at(K,['.gGgGgGg.','.gRgGgBg.','..g.g.g..'],{g:GD[2],G:GD[3],R:'#ff5a6a',B:'#5ff0ff'},11,18); // a heavy gold necklace
      // storm clouds round the feet
      for(const[x,y]of[[18+P.far[0],33+P.far[1]],[8+P.near[0],33+P.near[1]]])K.part(put(['..ww.ww..','.wWWwWWw.','wWWWWWWww','cwwCwwwCc','.ccccccc.'],{w:CL[2],W:CL[3],c:CL[1],C:CL[0]},x,y),1);
      const z=[[[8,30],[7,32],[9,32],[8,34]],[[24,28],[23,30],[25,30],[24,32]],[[6,26],[5,28],[7,28],[6,30]],[[25,31],[24,33],[26,33],[25,35]]][ph]; // a spark leaping off
      K.part([...line([z[0][0]+bx,z[0][1]+by],[z[1][0]+bx,z[1][1]+by],BO[2]),...line([z[2][0]+bx,z[2][1]+by],[z[3][0]+bx,z[3][1]+by],BO[2]),[z[1][0]+1+bx,z[1][1]+by,'#ffffff']])},
    dragonarmor(K){const{P,bx,by}=K,ph=beat(P),g=ph%2?FI[2]:FI[1];
      // plated legs, spiked knees, clawed boots with fire between the plates
      for(const[hip,foot,near]of legs(K)){const k=[(hip[0]+foot[0])/2+1,(hip[1]+foot[1])/2],kx=round(k[0]),ky=round(k[1]);
        K.part(K.limb([hip[0],hip[1]+.5],[foot[0],foot[1]+1],5.4,DR),1);
        K.part([[kx+1,ky-1,DR[3]],[kx+2,ky-2,DR[3]],[kx+3,ky-3,'#d8c8e8'],[kx+1,ky,DR[2]],[kx+2,ky-1,DR[2]],[kx,ky+1,FI[0]]]);
        const X=round(foot[0])-4,Y=33+(near?P.near[1]:P.far[1]);
        K.part(put(near?['.dDDd....','dDDDDdd..','dDDDDDDd.','dfgfdwdwd']:['.dDDd...','dDDDDd..','dDDDDDd.','dfgfwdwd'],{d:DR[1],D:DR[2],f:FI[0],g,w:'#f0e6d8'},X,Y+1),1)}
      // plates hanging from the belt
      at(K,['dDd.dDd.dDd','dDd.dDd.dDd','.f...f...f.'],{d:DR[1],D:DR[3],f:g},11,28,1);
      // the dragon's head on the far shoulder, and a great horned plate on the near one
      at(K,DHEAD,{d:DR[1],D:DR[2],h:'#d8c8e8',f:FI[3],F:g,g:'#f0e6d8',G:DR[0]},19,14,1);
      at(K,['h........','hh..h....','.hhDDDd..','..DDDDDd.','.DDdddDDd','.dfgfgfdd','..dddddd.'],{h:'#d8c8e8',D:DR[3],d:DR[2],f:FI[0],g},4,15,1);
      at(K,['.f.','fWf','.f.'],{f:g,W:'#ffffff'},18,22)}, // the burning heart
  };
  const collar=W0.collar;
  W0.collar=(K,W)=>{const k=kind(W.collar);if(k&&COLLAR[k])COLLAR[k](K,W);else collar(K,W)};

  // ---- capes, tails and machines, worn behind the body (a back piece replaces them, as wings replace a cape)
  const TAIL={
    racer(K){cape(K,15,11,(u,v,s,x,y,d)=>{const a=floor((d+.5)/3),b=floor(v*14.9/3);return(a+b)%2?BK[clamp(s,0,2)]:WT[s>1?3:2]})},
    steampunk(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      // two coat tails
      for(const[dx,len]of[[3,10],[0,11]])K.part(poly([[9+bx+dx,27+by],[14+bx+dx,27+by],[11+bx+dx-l*.7,27+len+by-max(0,l)*.4],[5+bx+dx-l,26+len+by-max(0,l)*.7]],(x,y)=>y>25+len+by-max(0,l)*.7?BR[2]:LE[x-dx-bx<8-l*.5?2:1]),1);
      // a copper boiler with two chimneys, puffing
      for(const[x,t]of[[3,9],[7,12]])at(K,['yYYy',...Array(20-t).fill('.oO.')],{y:BR[1],Y:BR[3],o:CU[1],O:CU[3]},x-1,t,1);
      at(K,['.yYYYYy.','oOOoooc.','oOoooocc','yYYyyyyb','oOyyoocc','oyTTyocc','oyTkyocc','oOyyoocc','yYYyyyyb','.oooocc.'],{y:BR[2],Y:BR[3],b:BR[0],o:CU[2],O:CU[3],c:CU[1],T:'#d8fff4',k:'#d8264c'},3,18,1);
      const step=ph/4; // three puffs from the tall chimney, each bigger and further back than the last
      for(let i=2;i>=0;i--){const a=i+step,cx=round(3+bx-a*2.6-l*a*.6),cy=round(6+by-a*3.4),r=1.5+a*.55;K.part(disc(cx,cy,r+.3,(d,dx,dy)=>dx+dy<-r*.35?'#ffffff':dx+dy>r*.75?'#b4bdd6':'#e4e9f6'),1)}
      if(ph%2)K.part(disc(6+bx-round(l*.4),9+by,1.2,()=>'#e4e9f6'))},
    vampire(K){const{P,bx,by}=K,ph=beat(P);
      cape(K,18,14,(u,v,s,x,y,d)=>{
        if(d<.6)return VB[3];
        if(u>.7-v*.12)return BL[clamp(floor(3-(u-.58)*6),0,2)]; // the crimson lining shows where it falls open
        return VB[clamp(s,0,2)]},(u,v)=>v<.82||v<.82+.2*Math.abs(sin(u*PI*3)),1.02); // a bat's-wing hem
      // the collar stands high behind the head
      const q=(p,f)=>K.part(poly(p.map(([x,y])=>[x+bx,y+by]),f),1);
      q([[-.6,3],[9,9],[14,20],[7,22],[2.5,14]],(x,y)=>x-bx<1.6+(y-by-4)*.42?VB[2]:BL[(y-by)<11?2:1]);
      q([[29,6],[23,11],[17,20],[21,21.5],[26.5,15]],(x,y)=>x-bx>27.4-(y-by-7)*.42?VB[2]:BL[y-by<13?2:1]);
      // two little bats
      for(const[i,p]of[[0,[[-8,6],[-10,9],[-7,12],[-11,4]]],[1,[[30,1],[32,4],[29,-1],[31,3]]]]){const[x,y]=p[ph];at(K,(ph+i)%2?['p...p','pp.pp','.pep.']:['..p..','.pep.','pp.pp'],{p:'#a066c0',e:'#ff5a78'},x,y)}},
    cakedress(K){const{P,bx,by}=K,s=round(lag(P)*.35);
      for(const[dx,len]of[[1,8],[4,6]]){const a=[7+bx+dx,27+by];K.part(K.limb(a,[a[0]-3-lag(P)*.8,a[1]+len-max(0,lag(P))*.6],2,['#8f1230','#d8264c','#ff5a78','#ffb0bc']),1)}
      at(K,['.RR...RR.','RWRR.RRrR','RRrRkRrRR','RrRRkRRrR','RRrRkRrRR','RRRr.rRRR','.RR...RR.'],{R:'#ff5a78',r:'#d8264c',k:'#8f1230',W:'#ffc0c8'},2-s,22,1)},
    phantom(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      // a long scarf on the wind
      for(const d of[1,0]){let a=[11+bx,20+by];for(let i=1;i<=7;i++){const k=max(0,i-3),b=[11+bx-i*(2.6+max(0,l)*.15),20+by-i*max(0,l)*.2+sin(i*.9+ph*PI/2)*1.3+(d?k*1.5:-k*.5)];K.part(K.limb(a,b,d?2.2:3-i*.12,d?['#38125e','#5e2494','#8436c4','#b46af0']:['#4a1a7a','#8436c4','#b46af0','#e4bcff']),1);a=b}}
      // a cape cut to a point, gold inside
      cape(K,16,11,(u,v,s,x,y,d)=>v>.86-.3*(1-u)&&v>.52+u*.28?GD[(x+y)%3?2:3]:u>.7?GD[clamp(s,0,2)]:EM[clamp(s+(d<.6?1:0))],(u,v)=>v<.62+u*.38);
      // and two long swallowtails, nearly to the ground
      for(const[dx,len,w]of[[4,10,4],[0,12,5]]){const a=[9+bx+dx,26+by],tip=[a[0]-5-l*1.5,a[1]+len-max(0,l)*.9];
        K.part(poly([[a[0]-1,a[1]],[a[0]+w,a[1]],[a[0]+w-2-l*.6,a[1]+len*.55-max(0,l)*.4],tip,[a[0]-2.4-l*.7,a[1]+len*.45-max(0,l)*.4]],(x,y)=>x-a[0]>1.6-(y-a[1])*.45-l*.05*(y-a[1])?GD[1]:EM[(x+y)%5?2:3]),1)}
      // calling cards on the wind
      for(const[i,p]of[[0,[[-8,28],[-10,25],[-7,30],[-9,32]]],[1,[[0,10],[-2,7],[1,5],[-1,12]]]]){const[x,y]=p[ph];at(K,(ph+i)%2?['www','wrw','wRw','www']:['.www','wrRw','www.'],{w:'#ffffff',r:'#d98aff',R:'#8a2fc0'},x-l,y,1)}},
    liondance(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      cape(K,16,12,(u,v,s,x,y,d)=>{const i=round(d),j=round(v*15);if(v>.93)return'#ffffff';if(v>.87)return LR[2];
        return CURL[j%6][(i+(floor(j/6)%2)*3)%6]==='w'?(s>1?'#ffffff':'#c8f0d4'):KG[clamp(s,0,2)]},(u,v)=>v<.93||(floor(u*12)+ph)%2,1,20);
      // the lion's head hangs behind the shoulder and claps its jaw
      const x=-3-round(l*.35),y=12-(l>3?1:0),open=ph%2?3:1;
      K.part([...Array(open)].flatMap((_,i)=>[2,3,4,5,6].map(k=>[x+k+bx,y+8+i+by,i?'#4a0a18':'#1a1420'])));
      at(K,JAW,LIONC,x+(ph%2?1:0),y+7+open,1);at(K,LION,LIONC,x,y,1)},
    coral(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      // a great fin like a fighting fish's, its rays fanned from the back of the waist
      const fin=(ox,oy,a0,a1,len,n,c,rim)=>{const o=[ox+bx,oy+by],px=[];
        for(let y=-24;y<=24;y++)for(let x=-26;x<=14;x++){const r=Math.hypot(x,y),a=((Math.atan2(y,x)/rad)+360)%360;if(a<a0||a>a1||r<1)continue;
          const q=(a-a0)/(a1-a0)*n,f=Math.abs(q-round(q)),L=len*(.8+.2*sin((a-a0)/(a1-a0)*PI))-f*f*len*.55;if(r>L)continue;
          px.push([o[0]+x,o[1]+y,L-r<1.1?rim:f*(a1-a0)/n*rad*r<.55&&r>4?c[3]:c[r<L*.42?0:r<L*.74?1:2]])}
        K.part(px,1)};
      const sw=l*5;fin(11,27,98+sw*.6,176+sw,19,4,[PU[0],PU[1],'#d884e0','#ffc8f0'],'#fff0fa');fin(11,21,128+sw*.8,205+sw,16,4,[SEA[0],SEA[1],SEA[2],SEA[3]],'#ffffff');
      // coral antlers rising behind the shoulders
      const branch=(x0,y0,b)=>{for(const[a,c,w]of b)K.part(K.limb([x0+a[0]+bx,y0+a[1]+by],[x0+c[0]+bx,y0+c[1]+by],w,CO),1)};
      branch(8,20,[[[0,0],[-4,-6],2.6],[[-4,-6],[-4,-13],2],[[-4,-7],[-9,-10],2],[[-4,-11],[-1,-15],1.6],[[-7,-9],[-8,-14],1.6]]);
      branch(22,19,[[[0,0],[3,-5],2.4],[[3,-5],[3,-11],1.8],[[3,-6],[6,-9],1.6]]);
      // a clownfish going round
      const f=[[-9,16],[-11,20],[25,1],[27,4]][ph];at(K,FISH[ph%2],FISHC,f[0],f[1],1)},
    robosuit(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      // two fins, a booster and its flames
      const wing=(p,o,t,c)=>K.part(poly(p.map(([x,y])=>[x+bx,y+by-max(0,l)*.3]),(x,y)=>{const d=Math.hypot(x-bx-o[0],y-by-o[1]);return d>t&&d<t+3.2?OR[c]:x-bx+y-by<o[2]?RW[3]:RW[1]}),1);
      wing([[8,18],[-9,4],[-8,10],[-2,19],[5,24]],[8,20,13],12,2);wing([[8,25],[-8,23],[-5,28],[4,30]],[8,26,21],8.5,1);
      const long=5+(ph%2)*2+max(0,l)*.8;for(const[x,w]of[[5,3.4],[9.5,3]]){const a=[x+bx,30+by],b=[a[0]-1-l*.9,a[1]+long-max(0,l)*.5];
        K.part(K.limb(a,[a[0]+(b[0]-a[0])*.7,a[1]+(b[1]-a[1])*.7],w,all4(CY[1])));K.part(K.limb(a,b,w*.55,all4(CY[2])));K.part(K.limb(a,[a[0]+(b[0]-a[0])*.5,a[1]+(b[1]-a[1])*.5],w*.4,all4('#ffffff')))}
      at(K,['.kKKKKk.','kKkkkkkk','kKkoook.','kkkoook.','kKkkkkk.','kKkccck.','kKkkkkk.','kkkkkkk.','.mMm.mMm','.mmm.mmm'],{k:MT[1],K:MT[3],o:OR[1],c:CY[ph%2?1:2],m:MT[0],M:MT[2]},3,20,1)},
    stormgod(K){const{P,bx,by}=K,l=lag(P),ph=beat(P),C=[12.5+bx-l*.25,15+by];
      // a sash floating in the wind
      for(const[y0,w,d]of[[21,3,0],[26,2.4,2]]){let a=[11+bx,y0+by];for(let i=1;i<=6;i++){const b=[11+bx-i*(2.2+max(0,l)*.25),y0+by+i*(1.5-max(0,l)*.32)+sin(i*1.3+ph*PI/2+d)*1.8];K.part(K.limb(a,b,w*(1-i*.07),SA),i===1);a=b}}
      // the ring of thunder drums
      const A=[150,186,222,258,294,330],R0=15.5,p=A.map(a=>[C[0]+R0*cos(a*rad),C[1]+R0*sin(a*rad)]);
      const ring=[];for(let a=140;a<=340;a+=1.5)ring.push([round(C[0]+R0*cos(a*rad)),round(C[1]+R0*sin(a*rad)),a%12<6?GD[2]:GD[1]]);K.part(one(ring),1);
      const lit=(bx<0?[3,5,3,5]:[0,2,1,5])[ph],A0=A[lit]*rad,ox=cos(A0),oy=sin(A0);let o=p[lit]; // a bolt leaps out of one drum after another
      for(let i=1;i<=4;i++){const k=i===4?0:i%2?2.6:-2.6,d=i*2.9,q=[p[lit][0]+ox*d-oy*k,p[lit][1]+oy*d+ox*k];K.part(K.limb(o,q,2.6,all4(BO[1])),1);o=q}
      o=p[lit];for(let i=1;i<=4;i++){const k=i===4?0:i%2?2.6:-2.6,d=i*2.9,q=[p[lit][0]+ox*d-oy*k,p[lit][1]+oy*d+ox*k];K.part(line(o,q,'#ffffff'));o=q}
      p.forEach(([x,y],i)=>{const hit=i===lit;K.part(put(DRUM,{y:hit?'#fff39a':i%2?'#f0bd48':'#e0a030',w:hit?'#fffbe0':'#f6e6c8',W:'#ffffff',k:hit?'#ff8a1e':'#c8283a'},round(x)-3,round(y)-3),1)})},
    dragonarmor(K){const{P,bx,by}=K,l=lag(P),ph=beat(P),g=ph%2?FI[2]:FI[1];
      // horns curving up from behind the shoulders
      for(const h of[[[8,20],[1,14],[-3,5]],[[9,18],[4,10],[3,1]],[[21,18],[26,12],[27,4]]]){const[a,m,b]=h.map(([x,y])=>[x+bx,y+by]);let o=a;
        for(let i=1;i<=6;i++){const t=i/6,q=[(1-t)*(1-t)*a[0]+2*t*(1-t)*m[0]+t*t*b[0],(1-t)*(1-t)*a[1]+2*t*(1-t)*m[1]+t*t*b[1]];K.part(K.limb(o,q,4.4*(1-t)+1,i>4?['#a89ab8','#d8c8e8','#f6ecff','#ffffff']:DR),i<6);o=q}}
      // a torn cape with a burning edge
      cape(K,18,11,(u,v,s,x,y,d)=>{const e=.8+.2*Math.abs(sin(u*17+1));if(v>e-.05)return FI[(x+y+ph)%3===0?3:(x+ph)%2?2:1];if(v>e-.12)return FI[0];
        if((x*3+y*5+ph)%23===0&&v>.4)return FI[1];return DR[clamp(s,0,2)]},(u,v)=>v<.8+.2*Math.abs(sin(u*17+1)));
      // the tail: plated, spined, glowing between the plates
      const T=[[11,29],[6.5,32],[1,33],[-4,31],[-7.5,26],[-7.5,20]].map(([x,y],i)=>[x+bx-l*i*.22-min(0,bx)*i*.18,y+by-max(0,l)*i*.45-(by>0?by*i/5:0)]);
      for(let i=0;i<5;i++){const a=T[i],b=T[i+1],w=5.6-i*.9,dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=dy/d,ny=-dx/d,s=nx*0+1,m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
        K.part(K.limb(a,b,w,DR),1);const e=[m[0]+nx*(w/2+3),m[1]+ny*(w/2+3)],r=[m[0]+nx*w/2,m[1]+ny*w/2];K.part(K.limb(r,e,1.6,[FI[1],FI[1],FI[2],FI[3]]));K.part([[round(a[0]),round(a[1]),g],[round(a[0]),round(a[1])+1,FI[0]]])}
      const tip=T[5];K.part(put(['..F..','.fWf.','fFWFf','.fFf.','..f..'],{f:FI[1],F:FI[2],W:FI[3]},round(tip[0])-2,round(tip[1])-3),1);
      // embers rising
      for(const[x,y]of[[[-6,12],[1,24],[30,14]],[[-8,9],[-1,20],[28,10]],[[-5,5],[0,16],[31,7]],[[-7,15],[2,27],[29,17]]][ph])K.part([[x+bx,y+by,FI[2]],[x+bx,y+1+by,FI[0]]])},
  };
  const tail=W0.tail;
  W0.tail=(K,W)=>{const k=kind(W.tail);if(!k||!TAIL[k])return tail(K,W);
    const low=max(K.P.near[1],K.P.far[1])<0?99:37; // while a foot is on the ground, nothing hangs below it
    TAIL[k]({...K,part:(px,sep)=>K.part(px.filter(q=>q[1]<=low),sep)},W)};

  // ---- sleeves: drawn under the arm, so cuffs and gauntlets show round it
  const SLEEVE={
    racer(K,W,e,h){cuff(K,e,h,4.2,[BK[0],BK[1],BK[2],'#ffffff'])},
    steampunk(K,W,e,h){cuff(K,e,h,4.8,BR,2.4)},
    vampire(K,W,e,h){cuff(K,e,h,4.8,['#c9cfe4','#e6ebf7','#ffffff','#ffffff'])},
    cakedress(K,W,e,h){cuff(K,e,h,4,['#d8264c','#ff5a78','#ffb0bc','#ffffff'])},
    phantom(K,W,e,h){cuff(K,e,h,4.8,['#80511c','#e4d3ae','#ffffff','#ffffff'])},
    liondance(K,W,e,h){cuff(K,e,h,5.4,['#cdd6ee','#ffffff','#ffffff','#ffffff'],2.4)},
    coral(K,W,e,h){const s=lag(K.P)*.5,d=h[0]<e[0]?-1:1; // a finned sleeve
      K.part(poly([[e[0]-2*d,e[1]-1],[h[0]-d,h[1]-2],[h[0]-s,h[1]+4],[h[0]-3*d-s,h[1]+3],[h[0]-4*d-s,h[1]+7],[e[0]-1*d-s,h[1]+4],[e[0]-4*d-s,e[1]+6]],(x,y)=>(x-y+40)%3===0?SEA[3]:SEA[y>h[1]+3?1:2]),1)},
    robosuit(K,W,e,h){guard(K,e,h,6.2,[OR[1],RW[1],RW[2],RW[3]],.25);cuff(K,e,h,4.6,[CY[0],CY[1],CY[2],CY[3]],1.8)},
    stormgod(K,W,e,h){cuff(K,e,h,5,GD,2.4)},
    dragonarmor(K,W,e,h){guard(K,e,h,6,DR,.2);const x=round(e[0]),y=round(e[1]);K.part([[x-2,y+1,'#d8c8e8'],[x-3,y+2,'#d8c8e8'],[x-4,y+3,'#f6ecff'],[x-2,y+2,DR[3]]]);cuff(K,e,h,4.4,FI,1.8)},
  };
  const sleeve=W0.sleeve;
  W0.sleeve=(K,W,e,h)=>{const k=kind(W.wide);if(k&&SLEEVE[k])SLEEVE[k](K,W,e,h);else sleeve(K,W,e,h)};

  // ---- skirts
  const SKIRT={
    // a cake: a pink iced tier with drips, then a wider tier of sponge, jam and cream, with berries along the ledge
    cakedress(K){const n=9,ph=beat(K.P),step=j=>j<4?0:2;
      flare(K,n,(u,v,s,x,y,j,i)=>{
        if(j===0)return CM[3];
        if(j<3)return PK[clamp(s,1,2)];if(j===3)return i%4<2?PK[1]:SP[2]; // strawberry icing, dripping
        if(j===4)return i%3===(ph%3)?PK[3]:CM[3]; // a ledge of cream
        if(j===5)return i%5<2?CM[3]:SP[clamp(s,1,3)];
        if(j===6)return s?'#f0405c':'#c01c3c'; // jam
        if(j===7)return SP[clamp(s,1,3)];
        if(j===8)return CM[i%3===2?1:3];
        return i%3===2?null:CM[i%3?2:3]},2,step);
      const[l,r,y]=hem(K,n,4,2);for(const x of[l-1,round((l+r)/2)-1,r-1])K.part(put(BERRY2,BERRYC,x,y-3),1)},
    // scales that turn from coral to violet to sea blue, a pearl hem
    coral(K){const ph=beat(K.P);flare(K,9,(u,v,s,x,y,j,i)=>{
      if(j===9)return i%2?PEARL[2]:PEARL[0];
      const c=(j+u*2.4)<3.4?CO:(j+u*2.4)<6.4?PU:SEA,q=clamp(s+scale(x,j));return(i*2+j*3+ph*3)%19===0?'#ffffff':c[q]},1.5)},
    // tiger skin with a ragged hem
    stormgod(K){flare(K,6,(u,v,s,x,y,j,i)=>{
      if(j===0)return GD[i%2?3:1];if(j===6&&i%3===1||j===5&&i%6===4)return null;
      const st=(i+(j>>1)+(j%2))%5;return st===0||st===1&&j%3===1?'#2a1a2c':TG[clamp(s,1,3)]},1)},
  };
  const skirt=W0.skirt;
  W0.skirt=(K,W)=>{if(W.x4&&SKIRT[W.x4])SKIRT[W.x4](K,W);else skirt(K,W)};
  W0.sewing={sew,COAT,SUIT,BOX,BODICE,lag,beat,clamp,all4,at,one,poly,disc,line,sheet,cape,hem,flare,twinkle,cuff,guard,soles,legs}; // for js/wear/outfits5.js
})();
