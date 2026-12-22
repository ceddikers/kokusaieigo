'use strict';
// shop pieces, the ten worlds (js/unlocks.js prices them): clothes. cafeuniform, pumpkinking, explorer, progamer, shrinerobe, snowroyal,
// rockstar, forestspirit, conductor, sunroyal. Sewn with the tools of js/wear/outfits4.js: a top is painted pixel by pixel, and
// everything else (what is worn over it, behind it, on the arm and as a skirt) is a function named after the outfit in the tables below.
(()=>{
  const W0=WARDROBE,put=W0.put,round=Math.round,floor=Math.floor,max=Math.max,min=Math.min,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs,rad=PI/180;
  const{sew,COAT,BOX,BODICE,lag,beat,clamp,all4,at,one,poly,disc,line,cape,hem,flare,twinkle,cuff,guard,soles,legs}=W0.sewing;
  const kind=k=>typeof k==='string'&&k.startsWith('x5-')?k.slice(3):null;
  // soft noise, 0 to 1
  const rnd=(x,y)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  // a bent rod through points [x,y] of the body, w wide at the start and w1 at the end
  const rod=(K,p,w,w1,r,sep=1)=>{const q=[];p.forEach((a,i)=>{if(!i)return;const b=p[i-1],n=p.length-1,k=w+(w1-w)*i/n;q.push(...K.limb([b[0]+K.bx,b[1]+K.by],[a[0]+K.bx,a[1]+K.by],k,r))});K.part(one(q),sep)};
  const bez=(p,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i])};
  // a ribbon on the wind from (x,y): n joints, each dx back and dy down, waving
  const ribbon=(K,x,y,n,dx,dy,w,r,ph,sep=1)=>{const l=lag(K.P),p=[[x,y]];for(let i=1;i<=n;i++)p.push([x-i*(dx+max(0,l)*.22),y+i*(dy-max(0,l)*.3)+sin(i*1.2+ph)*1.3]);rod(K,p,w,w*.7,r,sep);return p};
  const flake=(K,x,y,big,c)=>K.part([[0,0],[-1,0],[1,0],[0,-1],[0,1],...(big?[[-2,-2],[2,-2],[-2,2],[2,2],[-2,0],[2,0],[0,-2],[0,2]]:[])].map(([a,b],i)=>[x+a+K.bx,y+b+K.by,i?c:'#ffffff']));

  // ================= sweets café
  const CA=['#4c2616','#7c4528','#ac6c40','#e8b27c'],AP=['#c9527f','#f088ac','#ffb7cd','#ffe2ea'],CM=['#d9b9a8','#f6e2cf','#fff8ee','#ffffff'],BN=['#3a1c12','#5e3220','#8a5232','#c08a5c'];
  const cafeTop=sew(BODICE,(x,y,s)=>{
    if(y===0)return CM[clamp(s+1,1,3)];if(y===6)return AP[0];
    if(x===4)return y%2?'#ffffff':AP[3]; // the frill of the apron's strap
    if(x>4)return x===8&&y%2?BN[1]:AP[clamp(s+1,1,3)]; // the bib, with coffee-bean buttons
    return CA[s]});

  // ================= spooky mansion
  const VI=['#22103a','#3c1f64','#613a96','#a077d6'],PM=['#9c3a0c','#dc6414','#ff962c','#ffcc6a'],LF=['#1c5a30','#328a3c','#66be4c','#b4ec7c'],GL=['#ffb21e','#ffe04a','#fff8b8'];
  const pumpkinTop=sew(BODICE,(x,y,s)=>{
    if(y===0)return LF[2];if(y===6)return GL[0];
    if(x>=6&&x<=8)return x===7&&y%2?GL[1]:VI[clamp(s-1)]; // gold lacing
    if(x===5||x===9)return PM[2];
    return VI[s]});

  // ================= dinosaur jungle
  const KH=['#6a5530','#9c8248','#ccb172','#f2dda6'],LE=['#3a2018','#6a3c22','#9c6234','#d49a5c'],GN=['#14543a','#218a54','#4cc47a','#a8f0b0'],DG=['#2c7a3a','#4cae4c','#86d868','#ccf6a0'];
  const explorerTop=sew(COAT,(x,y,s)=>{
    if(y===0)return KH[3];if(y===6)return x===8?'#ffe99a':x===7?'#c08428':LE[clamp(s,1,2)];
    if(y===3&&x>1&&x<5||y===8&&x>1&&x<6)return KH[3];if((y===4||y===5)&&x>1&&x<5||(y===9)&&x>1&&x<6)return x===3?'#c08428':KH[1]; // pockets
    if(x===8&&y%2)return LE[1];return KH[s]});

  // ================= retro game
  const JK=['#0c0d18','#191b2c','#2c3048','#555d84'],CY=['#0a84b0','#24d8f4','#a4fbff','#ffffff'],MG=['#a01468','#f03c9c','#ff8ccc','#ffe0f2'];
  const gamerTop=sew(BOX,(x,y,s)=>{
    if(y===0)return CY[1];const d=x+y;
    if(d===6||d===8)return CY[1];if(d===7)return CY[2];if(d===12)return MG[1];if(d===13)return MG[2]; // glowing lines
    if(y===9)return x%2?MG[1]:MG[2];return JK[s]});

  // ================= New Year shrine
  const SH=['#a9b0cc','#d6dcee','#f6f8ff','#ffffff'],VR=['#8e1a14','#cc3220','#f4583a','#ff9a78'],GD=['#80511c','#c08428','#f0bd48','#ffe99a'],JD=['#0a3a44','#12606a','#1f9490','#6cdcc4'];
  const shrineTop=sew(BODICE,(x,y,s)=>{
    if(y===0)return'#f4583a';if(y===6)return VR[clamp(s,1,2)];
    if(x===7-(y>>1)+1||x===8&&y<3)return VR[2]; // the crossed red under-collar
    return SH[clamp(s+1,1,3)]});

  // ================= ice palace
  const IB=['#3c68b4','#689cdc','#9ccaf6','#dcf2ff'],SV=['#7c88aa','#b6c2dc','#e6eefa','#ffffff'],DP=['#1c2c6c','#2f4fa6','#5484da','#9cc8fa'],FU=['#a8b8da','#dce8fa','#f8fcff','#ffffff'];
  const snowTop=sew(COAT,(x,y,s)=>{
    if(y===0)return FU[3];if(y===6)return x===8?'#ffffff':SV[clamp(s,1,2)];
    if(x===9)return FU[3];if(x===8&&y<6)return y%2?SV[3]:DP[2];
    const e={'3,2':1,'4,3':1,'3,4':1,'2,3':1,'3,3':1,'5,1':1,'6,4':1,'5,5':1,'3,8':1,'4,9':1,'3,10':1,'2,9':1,'6,8':1}[x+','+y];if(e)return SV[3]; // silver embroidery
    return IB[s]});

  // ================= music stage
  const LK=['#0e0c16','#1d1a2a','#353048','#6e6690'],FL=['#3a1a78','#6a34c4','#9c62f4','#d4b4ff'],HP=['#b01050','#f0307a','#ff78ac','#ffc4dc'],YE=['#e08a12','#ffd22e','#fff39a','#ffffff'];
  const rockTop=sew(BOX.slice(0,8),(x,y,s)=>{
    if(y===0)return LK[3];if(y===7)return x>6?GD[3]:(x%2?SV[2]:LK[1]); // a studded belt
    if(x>5)return y===2||y===4&&x>6?'#f0307a':(x+y)%4===0?'#ffd22e':'#ffffff'; // a bright shirt inside the open jacket
    if(x===5)return SV[y%2?3:1]; // the zip
    return LK[s]});

  // ================= fairy forest
  const MO=['#1a4a34','#2c7a44','#58ac50','#a8e078'],PT=['#b8488c','#ec82b8','#ffb8d8','#fff0f8'],VN=['#4a3420','#7a5a30','#a88a48','#d8c47c'],GW=['#ffd84a','#fff4a0','#ffffff'];
  const forestTop=sew(BODICE,(x,y,s)=>{
    if(y===0)return PT[2];if(y===6)return x%3===1?GW[1]:VN[2];
    const k=(x+(floor(y/2)%2?1:0)+y%2*2)%4;return k===0?MO[clamp(s+1)]:k===2?MO[clamp(s-1)]:MO[s]}); // small overlapping leaves

  // ================= sky railway
  const NV=['#0f1738','#1c2a5e','#30468e','#6480cc'],RD=['#8a1426','#d42c3c','#ff6a5e','#ffb09a'],BS=['#80511c','#cc9230','#ffd05a','#fff2b4'],ST=['#3f7ad8','#7cc4ff','#c8f0ff','#ffffff'];
  const conductorTop=sew(COAT,(x,y,s)=>{
    if(y===0)return RD[1];if(y===6)return x===8?BS[3]:LE[clamp(s,1,2)];
    if((x===5||x===8)&&y%2&&y<6)return BS[3];if(x===6&&y<6)return RD[1]; // two rows of brass buttons, red piping
    if(y===10)return BS[2];return NV[s]});

  // ================= sun palace
  const WH=['#b8a898','#e6dccc','#fffaf0','#ffffff'],SG=['#8a4c10','#d8922a','#ffc942','#fff0a0'],CR=['#6a0c24','#b01c34','#e8404a','#ff8c78'],LT=['#ff9a1e','#ffd84a','#fff8c8','#ffffff'];
  const sunTop=sew(BOX,(x,y,s)=>{
    if(y===0)return SG[3];if(y===6)return x%3===1?LT[2]:SG[1];
    if(x===4||x===9)return SG[clamp(s+1,1,3)];if(y===9)return SG[2];
    if(y>6)return(x+y)%4===0?SG[2]:WH[s];return(x*2+y)%7===0?SG[3]:WH[s]});

  Object.assign(WD_C,{x5caramel:CA,x5cream:CM,x5bean:BN,x5violet:VI,x5pumpkin:PM,x5khaki:KH,x5leather:LE,x5canvas:['#4c3e28','#75613c','#a08a58','#cebb88'],x5jacket:JK,x5neon:CY,
    x5shrine:SH,x5red:VR,x5gold:GD,x5ice:IB,x5silver:SV,x5deep:DP,x5fur:FU,x5rock:LK,x5flare:FL,x5moss:MO,x5vine:VN,x5petal:PT,x5navy:NV,x5slate:['#1a2038','#2c3556','#465280','#7e8cc0'],x5black:['#101119','#1f212e','#363a4e','#5c6282'],x5white:WH,x5sun:SG,x5crimson:CR});
  Object.assign(W0.tops,{x5cafe:cafeTop.rows,x5pumpkin:pumpkinTop.rows,x5explorer:explorerTop.rows,x5gamer:gamerTop.rows,x5shrine:shrineTop.rows,x5snow:snowTop.rows,x5rock:rockTop.rows,x5forest:forestTop.rows,x5conductor:conductorTop.rows,x5sun:sunTop.rows});
  const wear=(k,o)=>({...o,x5:k,collar:'x5-'+k,tail:'x5-'+k,wide:'x5-'+k});
  Object.assign(W0.outfits,{
    cafeuniform:wear('cafeuniform',{top:'x5cafe',topC:'x5caramel',c:cafeTop.c,legs:'x5cream',upper:'x5cream',shoe:'x5bean',skirt:'x5caramel',sleeve:5}),
    pumpkinking:wear('pumpkinking',{top:'x5pumpkin',topC:'x5violet',c:pumpkinTop.c,legs:'x5violet',upper:'x5violet',shoe:'x5black',skirt:'x5pumpkin',sleeve:5.2,stripe:'#ff962c'}),
    explorer:wear('explorer',{top:'x5explorer',topC:'x5khaki',c:explorerTop.c,legs:'x5canvas',upper:'x5leather',shoe:'x5leather',sleeve:4.6}),
    progamer:wear('progamer',{top:'x5gamer',topC:'x5jacket',c:gamerTop.c,legs:'x5jacket',upper:'x5jacket',shoe:'x5fur',sleeve:5.2,stripe:'#24d8f4'}),
    shrinerobe:wear('shrinerobe',{top:'x5shrine',topC:'x5shrine',c:shrineTop.c,legs:'x5red',upper:'x5shrine',shoe:'x5red',skirt:'x5red',sleeve:5}),
    snowroyal:wear('snowroyal',{top:'x5snow',topC:'x5ice',c:snowTop.c,legs:'x5deep',upper:'x5deep',shoe:'x5silver',skirt:'x5ice',sleeve:5}),
    rockstar:wear('rockstar',{top:'x5rock',topC:'x5rock',c:rockTop.c,legs:'x5flare',upper:'x5flare',shoe:'x5silver',sleeve:4.8}),
    forestspirit:wear('forestspirit',{top:'x5forest',topC:'x5moss',c:forestTop.c,legs:'x5vine',upper:'x5vine',shoe:'x5moss',skirt:'x5moss',sleeve:4.8}),
    conductor:wear('conductor',{top:'x5conductor',topC:'x5navy',c:conductorTop.c,legs:'x5slate',upper:'x5slate',shoe:'x5black',skirt:'x5navy',sleeve:4.8}),
    sunroyal:wear('sunroyal',{top:'x5sun',topC:'x5white',c:sunTop.c,legs:'x5white',upper:'x5sun',shoe:'x5sun',skirt:'x5white',sleeve:5.2,stripe:'#ffc942'}),
  });

  // ---- worn over the body, under the head and the near arm
  const COLLAR={
    cafeuniform(K){
      at(K,['.wwwwwww.','wWwwwwwWw','.wW...Ww.'],{w:'#ffffff',W:CM[1]},11,18,1);
      at(K,['bB.Bb','bBkBb','b...b'],{b:BN[1],B:BN[2],k:'#ffe08a'},15,20); // a coffee-coloured bow tie
      at(K,['.wPw.','wPwPw','PwPwP','wPwPw','.PwP.'],{w:'#ffffff',P:AP[3]},9,19,1)}, // the frill on the shoulder
    pumpkinking(K){const ph=beat(K.P);
      at(K,['....G...G..','.g.gGg.gGg.','gGggGGgGGgg','.gGgGgGGgGg','..g..gG..g.','.....g.....'],{g:LF[1],G:LF[2]},9,17,1);
      at(K,['.gg..','g..g.','g.gg.','.g..g','...gg'],{g:LF[2]},7,14); // a vine that curls off the shoulder
      if(ph%2)K.part([[9+K.bx,17+K.by,LF[3]],[15+K.bx,18+K.by,LF[3]]])},
    explorer(K){const{P,bx,by}=K,ph=beat(P),s=round(lag(P)*.35);
      at(K,['.gGGGGGg.','gGgGgGGgg','..ggGGg..','...gGg...','....g....'],{g:GN[1],G:GN[2]},11,18,1);
      // a coil of rope in front, a lantern swinging at the hip
      at(K,['.rRr.','rR.Rr','Rr.rR','rR.Rr','.rRr.'],{r:'#a87840',R:'#f0cf90'},18,27,1);
      const lit=ph%2?'#ffffff':'#fff0a0';at(K,['..k..','.k.k.','kKKKk','.yly.','.lWl.','.yly.','kKKKk'],{k:LE[0],K:'#c08428',y:'#ffb52e',l:'#ffe27a',W:lit},9-s,27,1);
      for(const[hip,foot]of legs(K)){const x=round((hip[0]+foot[0])/2),y=round((hip[1]+foot[1])/2);K.part([[x,y,LE[3]],[x+1,y,LE[3]],[x-1,y,LE[2]],[x,y+1,LE[1]]])}}, // knee patches
    progamer(K){const{P,bx,by}=K,ph=beat(P),a=ph%2?CY[2]:CY[1],b=ph%2?MG[1]:MG[2];
      for(const[hip,foot]of legs(K)){const X=x=>round(x);K.part([.1,.3,.5,.7,.9].map(t=>[X(hip[0]+(foot[0]-hip[0])*t)-1,X(hip[1]+(foot[1]-hip[1])*t),b]));}
      soles(K,i=>i%3===ph%3?'#ffffff':CY[1],i=>i%3===ph%3?'#ffffff':MG[1]);
      // headphones round the neck
      at(K,['.wwwwwwww.','wWWWWWWWWw'],{w:SV[1],W:'#ffffff'},11,17,1);
      at(K,['..wwww.','.wWWWWw','wWaaaWw','wWaWaWw','wWaaaWw','.wwwww.'],{w:SV[1],W:'#ffffff',a},6,16,1);at(K,['.kk','kbW','kbb','.kk'],{k:JK[1],b,W:'#ffffff'},20,18,1);
      // a game pad on a cord at the belt
      const s=round(lag(P)*.35);K.part([[10+bx,27+by,CY[1]],[9+bx-(s>1?1:0),28+by,CY[1]]]);at(K,['.www.www.','wwkwwwrww','wkkkwbwyw','wwkwwwgww','ww.....ww'],{w:SV[2],k:JK[1],r:'#ff4f6e',b:'#3f8cff',y:'#ffc93e',g:'#4fd87a'},4-s,29,1)},
    shrinerobe(K){const{P,bx,by}=K,ph=beat(P),s=round(lag(P)*.35);
      at(K,['.RwRRRRw.','.wRwRRw..','..wRww...'],{R:VR[2],w:'#ffffff'},12,18);
      // gold cords tied in a bow at the waist, with bells
      at(K,['yYy.yYy.','Yy.Y.yY.','.yYyYy..','..y.y...','..Y.y...','..y.Y...'],{y:GD[2],Y:GD[3]},14,26,1);
      for(const[x,y]of[[15,32],[18,31]])at(K,['.y.','yYy','yky'],{y:GD[2],Y:'#fff6c8',k:'#5a3210'},x-s,y+(ph%2&&x>15?1:0),1)},
    snowroyal(K){const{P,bx,by}=K,ph=beat(P);
      // a deep white fur collar
      K.part([[10,19,3],[12,18.6,3],[15,19.4,3],[18,19.6,3],[20.5,19,2.6],[9,21,2.4]].flatMap(([x,y,r])=>disc(x+bx,y+by,r,(d,a,b)=>a+b<-r*.3?'#ffffff':a+b>r*.7?FU[1]:FU[2])),1);
      K.part([[9,19],[13,20],[17,20],[20,21],[11,21],[15,21]].map(([x,y])=>[x+bx,y+by,FU[0]]));
      at(K,['.s.','sBs','BWB','.B.'],{s:SV[2],B:ph%2?'#8ff0ff':'#4fc4f4',W:'#ffffff'},17,21,1); // an ice jewel
      // ice crystals on the shoulders
      for(const[x,y,h,c]of[[6,18,7,IB],[9,17,9,IB],[23,18,7,IB]])K.part(poly([[x-1.6+bx,y+by],[x+(x<15?-2.4:2.4)+bx,y-h+by],[x+1.8+bx,y+by]],(a)=>a<x+bx-.4?'#ffffff':c[ph%2?2:1]),1)},
    rockstar(K){const{P,bx,by}=K,ph=beat(P);
      // flared trousers with stars all over, a rip at the knee
      for(const[hip,foot,near]of legs(K)){const f=[foot[0],foot[1]+2.4],k=[(hip[0]+f[0])/2+.4,(hip[1]+f[1])/2-.4],w=near?4.6:3.8;
        K.part(poly([[hip[0]-2,hip[1]-.5],[hip[0]+2,hip[1]-.5],[k[0]+1.7,k[1]],[f[0]+w,f[1]],[f[0]-w,f[1]],[k[0]-1.7,k[1]]],(x,y)=>{const u=x-(hip[0]+(f[0]-hip[0])*(y-hip[1])/(f[1]-hip[1]||1));return(x*2+y*3+ph*2+90)%9===0?'#ffffff':(x+y*2+90)%7===0?YE[1]:FL[u<-1.4?3:u<1.4?2:1]}),1);
        K.part([[round(k[0]),round(k[1]),HP[2]],[round(k[0])+1,round(k[1]),'#ffffff']])}
      at(K,['.kKKkkkK.','kKkkkkkKk'],{k:LK[1],K:LK[3]},11,17,1);at(K,['Y.....Y','.Y...Y.','..YyY..','...Y...'],{Y:GD[3],y:'#ffffff'},13,19); // a popped collar, a gold chain
      // studs and spikes on both shoulders
      at(K,['s..s..s..','S..S..S.s','.kSkkSkkS','kKkkskksk','kkskkkkk.','.kkk.....'],{k:LK[1],K:LK[3],s:SV[1],S:'#ffffff'},5,15,1);at(K,['s..s.','S..Ss','kSkS.','kkkk.'],{k:LK[1],s:SV[1],S:'#ffffff'},19,16,1)},
    forestspirit(K){const{P,bx,by}=K,ph=beat(P);
      // big leaves laid over the shoulders, and flowers that open and close
      const leaf=(x,y,a,len,w,c)=>{const o=[x+bx,y+by],C=cos(a*rad),D=sin(a*rad),p=[];for(let j=-len;j<=len;j++)for(let i=-len;i<=len;i++){const t=i*C+j*D,d=-i*D+j*C,h=w*Math.pow(max(0,sin(PI*max(0,min(1,t/len*.92+.06)))),.8);if(t<0||t>len||abs(d)>h)continue;p.push([o[0]+i,o[1]+j,abs(d)<.5?c[3]:d<0?c[2]:c[1]])}K.part(p,1)};
      leaf(12,19,150,12,3.2,MO);leaf(12,20,185,11,3,['#2c6a2c','#5a9c34','#9cd04c','#e0f890']);leaf(20,19,12,8,2.6,MO);leaf(13,19,212,9,2.6,['#2c6a2c','#5a9c34','#9cd04c','#e0f890']);
      const fl=(x,y,open,c)=>at(K,open?['.pPp.','pPyPp','PyWyP','pPyPp','.pPp.']:['.....','.pPp.','.PyP.','.pPp.','.....'],{p:c[1],P:c[2],y:GW[0],W:GW[2]},x,y,1);
      fl(8,16,ph%2,PT);fl(18,17,!(ph%2),['#5a5ad8','#8f9cff','#ccd8ff','#ffffff']);
      at(K,['..g..','v.vg.','.vGv.'],{g:MO[3],v:VN[2],G:GW[1]},14,27)},
    conductor(K){const{P,bx,by}=K,ph=beat(P),s=lag(P);
      // a short travelling cape over the shoulders, edged with gold
      K.part(poly([[12,18],[20,18],[24,23],[21,25],[10,26],[4,25],[6,21]].map(([x,y])=>[x+bx,y+by]),(x,y)=>{const v=y-by,u=x-bx,e=25.4-abs(u-13)*.06;return v>e-1?BS[2]:v>e-2?RD[1]:NV[u<8?3:u<14?2:1]}),1);
      at(K,['.rRrrrrr.','rRr.y.rr.','.r.yYy...'],{r:RD[1],R:RD[2],y:BS[2],Y:BS[3]},11,17,1);
      // epaulettes with a fringe
      at(K,['.yYYYy.','yYyyyyY','YyYyYyy','y.y.y.y'],{y:BS[1],Y:BS[3]},5,18+(ph%2?0:0),1);at(K,['yYYy.','YyyYy','y.y.y'],{y:BS[1],Y:BS[3]},20,18,1);
      // the ticket bag in front, the pocket watch swinging behind
      at(K,['.ww...','twWt..','LlllL.','lLylL.','LlllL.'],{w:'#ffffff',W:'#ff9a78',t:'#ffd0a0',l:LE[2],L:LE[1],y:BS[3]},18,28,1);
      const w=[round(8-s*.5+[0,1,0,-1][ph]),32-round(max(0,s)*.4)];K.part(line([13+bx,27+by],[w[0]+2+bx,w[1]-1+by],t=>round(t*8)%2?BS[1]:BS[3]));at(K,['..y..','.yYy.','yWkWy','yWkky','yWWWy','.yyy.'],{y:BS[1],Y:BS[3],W:'#ffffff',k:'#2b2233'},w[0],w[1]-2,1)},
    sunroyal(K){const{P,bx,by}=K,ph=beat(P);
      for(const[hip,foot,near]of legs(K)){const k=[round((hip[0]+foot[0])/2),round((hip[1]+foot[1])/2)];K.part(K.limb([hip[0],hip[1]+1],[foot[0],foot[1]+1],5,WH),1);K.part(disc(k[0]+1,k[1]+1,1.6,(d,a,b)=>a+b<0?SG[3]:SG[1]),1)} // knee guards
      at(K,['.gGgGgGgG.','gGcGGcGGcG','.g.gGg.g..'],{g:SG[1],G:SG[3],c:CR[2]},11,17,1);
      // golden shoulders in three layers, wide as wings
      at(K,['..Y..Y..Y...','.yYyyYyyYy..','YyyYYYYyyYy.','.gyyyyyyyyYy','YggyyRRyyyyg','.gyygRWRgyyg','YggyyRRyyyg.','.gggyyyyygg.','...ggggggg..'],{Y:SG[3],y:SG[2],g:SG[1],R:CR[2],W:ph%2?'#ffffff':'#ffc0a8'},2,14,1);
      at(K,['..Y..Y.','.yYyyYy','yYYYyyY','yyyyyyg','gyyyygY','.ggggg.'],{Y:SG[3],y:SG[2],g:SG[1]},19,15,1);
      // the sun on the chest
      const r=[ph%2?'#ffffff':LT[2],LT[1],LT[0]];at(K,ph%2?['Y..Y..Y','.yoooy.','.oOOOo.','YoOWOoY','.oOOOo.','.yoooy.','Y..Y..Y']:['...Y...','.Yo.oY.','.oOOOo.','YoOWOoY','.oOOOo.','.YoooY.','...Y...'],{Y:SG[3],y:SG[2],o:r[2],O:r[1],W:'#ffffff'},15,20,1)},
  };
  const collar=W0.collar;W0.collar=(K,W)=>{const k=kind(W.collar);if(k&&COLLAR[k])COLLAR[k](K,W);else collar(K,W)};

  // ---- worn behind the body (a back piece takes their place)
  const SUNW=[];
  const TAIL={
    cafeuniform(K){const{P}=K,l=lag(P),ph=beat(P),b=ph%2,x=-4-round(l*.4),y=20-b;
      for(const[dx,len,o]of[[2,10,0],[6,11,1]]){const p=[[7+dx,27]];for(let i=1;i<=4;i++)p.push([7+dx-i*(1.1+max(0,l)*.5)-o*0,27+i*(len/4)-max(0,l)*i*.35+sin(i*2+ph)*.4]);rod(K,p,3,3.4,AP)}
      at(K,['.PPPP......PPPP.','PWWPPPp..pPPPPPP','WWPPPPPppPPPWWPP','WPPPPPdKKdPPPPWP','PPPPddKPPKddPPPP','pPPPPPdPPdPPPPPp','pPPPPppddppPPPPp','.pPPpp....ppPPp.','..ppp......ppp..'],{P:AP[2],W:'#ffffff',p:AP[1],d:AP[0],K:AP[1]},x-2,y-1,1)},
    pumpkinking(K){const{P,bx,by}=K,ph=beat(P);
      const e=u=>.78+.24*abs(sin(u*11+.6)),pt=cape(K,18,15,(u,v,s,x,y,d)=>d<.6?VI[3]:v>e(u)-.05?'#170a28':VI[clamp(s-(rnd(floor(x/2),floor(y/2))>.86?1:0),0,2)],(u,v)=>v<e(u));
      // eyes and grins looking out of the cloth
      const f=(u,v,shut)=>{const[x,y]=pt(u,v);K.part(put(shut?['.....','yy.yy']:['y...y','Wy.yW'],{y:GL[1],W:GL[2]},x,y));K.part(put(shut?['y...y','.yyy.']:['y.y.y','yyyyy','.y.y.'],{y:GL[0]},x,y+3))};f(.14,.44,ph===1);if(ph!==2){const[x,y]=pt(.12,.2);K.part(put(['y.y'],{y:'#ff8cf0'},x,y))}
      // the collar stands up in two points
      K.part(poly([[-1,6],[8,10],[13,19],[7,22],[2.5,15]].map(([x,y])=>[x+bx,y+by]),(x,y)=>x-bx<1.4+(y-by-6)*.4?VI[2]:PM[y-by<13?2:1]),1);K.part(poly([[28,8],[22,12],[18,20],[22,21],[26,15]].map(([x,y])=>[x+bx,y+by]),(x,y)=>x-bx>26-(y-by-8)*.4?VI[2]:PM[y-by<14?2:1]),1)},
    explorer(K){const{P,bx,by}=K,l=lag(P),ph=beat(P),up=ph%2?1:0,j=round(l*.2);
      // a small dinosaur looks out of the bag, back the way you came
      const shut=ph===2;at(K,['....gGGGg.o..','..gGGHHGGgoo.','.gGGGGGGGGg.o','GGGGGkWGGGGo.',shut?'GkGGGGGGGGgoo':'GkGGGkkGGGg.o','GGGGGGGGPPGo.','cwcwcGGGPPgoo','.ccccccGGGg.o','....cccGGGGo.','.....ccGGGgoo'].map((r,i)=>shut&&i===3?r.replace('kW','GG'):shut&&i===4?r.slice(0,5)+'kk'+r.slice(7):r),{g:DG[1],G:DG[2],H:DG[3],k:'#1c2430',W:'#ffffff',o:'#ff9a3e',c:DG[3],w:'#ffffff',P:'#ffb09a'},-10-j,8-up,1);
      // the bag, and a treasure map in its tube under it
      at(K,['.kKKKKKKk..','kKccccccKk.','kCcccccccck','kCclLlcccck','kCcLylcccck','kCclllcccck','kCcccccccck','kCcCCCCCcck','kCcCyyCCcck','kCccccccckk','.kkkkkkkkk.'],{k:LE[1],K:LE[3],C:KH[3],c:'#8f9a52',l:LE[2],L:LE[3],y:'#ffd45e'},-1-j,18,1);
      at(K,['.WWWkRRRRRRRk','WwcwKrrrrrrrK','wcxckrrrrrrrk','.wwwkbbbbbbbk'],{k:'#c08428',K:'#ffe99a',R:'#c46a4a',r:'#9c4632',b:'#6e2c24',w:'#e8d0a0',W:'#fff6dc',c:'#b98d54',x:'#d8303a'},-5-j,29,1);
      at(K,['gG.gG','w.ww.'],{g:DG[1],G:DG[2],w:'#ffffff'},-1-j,17,1);at(K,['.b.','bBb','bBb','bbb'],{b:'#3f79b8',B:'#a6dcff'},-3-j,23,1)}, // a water bottle
    progamer(K){const{P,bx,by}=K,l=lag(P),ph=beat(P),x=-11-round(l*.4),y=5+(ph%2);
      // the hood of the jacket
      K.part(poly([[8,17],[13,18],[12,23],[6,24],[4,20]].map(([a,b])=>[a+bx,b+by]),(a,b)=>b-by<20?JK[3]:JK[2]),1);
      // a screen of light in the air: number one, and three hearts
      const n=ph%4;K.part(put(['CCc.........cCC','C.....YYY.....C','c....YYYY.....c','....YWYYY......','...YYWYYY......','.....WYYY......','.....WYYY......','.....WYYY......','...YYYYYYYY....','c..YYYYYYYY...c','C.............C','CCc.........cCC'].map((r,i)=>i===0||i===11?r:r),{C:CY[2],c:CY[1],Y:n%2?CY[1]:CY[2],W:'#ffffff',p:MG[1]},x+bx,y+by));
      for(let i=0;i<3;i++)K.part(put(['r.r','rrr','.r.'],{r:i===2&&n===1?JK[3]:MG[1]},x+2+i*4+bx,y+13+by));
      // blocks of light fall away from it
      for(const[i,a,b]of[[0,3,19],[1,-2,23],[2,1,27]]){const q=(i+n)%3;K.part([[x+a+q+7+bx,y+b-1+by,i%2?MG[2]:CY[1]],[x+a+q+8+bx,y+b-1+by,i%2?MG[1]:CY[0]],[x+a+q+7+bx,y+b+by,i%2?MG[1]:CY[0]],[x+a+q+8+bx,y+b+by,i%2?MG[1]:CY[0]]])}},
    shrinerobe(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      // a formal over-robe of sea-green brocade with cranes in gold
      cape(K,17.5,16,(u,v,s,x,y,d)=>v>.94?VR[2]:v>.87?GD[(x+y)%4?2:3]:d<.6?JD[3]:rnd(x,y)>.96?GD[2]:JD[clamp(s)]);
      // a thick twisted straw rope round the waist, tied in one great loop behind like a New Year wreath: a mikan with its leaf, a red fan, zigzag paper streamers
      const o=[-1-l*.5,19.5-max(0,l)*.5+(ph%2?.5:0)],px=[];
      for(let y=11;y<=30;y++)for(let x=-10;x<=8;x++){const r=Math.hypot((x-o[0])/5.6,(y-o[1])/6.6);if(r>1||r<.42)continue;const a=Math.atan2(y-o[1],x-o[0]),t=((a*3.2+r*1.6)%1+1)%1;px.push([x+bx,y+by,t<.2?'#a87830':r>.86&&x-o[0]+y-o[1]<0?'#fff4c8':r<.58&&x-o[0]+y-o[1]<0||r>.82?'#c89c48':'#f0d080'])}K.part(px,1);
      const R=[[13,26.5],[7,27],[1,25]].map(([x,y],i)=>[x-l*i*.24,y-max(0,l)*i*.3]);rod(K,R,4,3.6,['#9a7430','#d2aa56','#f4d88c','#fff4c8']);
      for(let i=0;i<2;i++)for(const t of[.1,.5,.9]){const x=round(R[i][0]+(R[i+1][0]-R[i][0])*t+bx),y=round(R[i][1]+(R[i+1][1]-R[i][1])*t+by);K.part([[x+1,y-1,'#a87830'],[x,y,'#a87830'],[x-1,y+1,'#a87830']])}
      const z=['..WWW','.WWW.','WWW..','.www.','..www','.WWW.','WWW..'];
      for(const i of[1,2]){const a=R[i],k=round(-l*.25);K.part(z.flatMap((r,j)=>[...r].flatMap((c,x)=>c==='.'?[]:[[round(a[0]+bx)-2+x+(j>3?k:0)+(j>4&&ph===i?-1:0),round(a[1]+by)+2+j,c==='W'?'#ffffff':'#aebce0']])),1)}
      at(K,['..R.W.R..','.RRWRWRR.','RWRRWRRWR','.RRWRWRR.','..gRWRg..'],{R:VR[2],W:'#ffffff',g:GD[2]},o[0]-4,o[1]-1,1);at(K,['.gG..','.OOo.','OYOOo','OOOOo','.OOo.'],{g:'#2c7a44',G:'#7cc860',O:'#ff962c',o:'#d8641a',Y:'#ffd9a0'},o[0]-2,o[1]+2,1)},
    snowroyal(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      // a train that lies along the snow behind (only while standing), then the great cape, deep blue at the top and ice at the hem
      if(by>=0){const o=[],x1=9+bx,x0=max(-15,-13+bx-max(0,l)*1.5);for(let x=round(x0);x<=x1;x++){const t=(x-x0)/(x1-x0),h=2.4+t*9+(x%5===0?.6:0);for(let y=round(37-h);y<=37;y++)o.push([x,y,y>36?FU[0]:y<37-h+1?FU[3]:(x*2+y*3+ph*3+99)%13===0?'#ffffff':['#3c6cc4','#6098e0','#8cc0f4'][t<.35?2:t<.7?1:0]])}K.part(o,1)}
      const pt=cape(K,18,17,(u,v,s,x,y,d)=>{if(v>.93)return FU[clamp(s+1,1,3)];if(d<.7)return FU[3];const c=v<.56?DP:v<.76?['#28489c','#3c6cc4','#6098e0','#a4d0fa']:['#4478cc','#74acec','#a4d4fa','#e0f4ff'];
        return(x*3+y*5+ph*4+99)%37===0?'#ffffff':c[clamp(s-1)]});
      const st=(u,v,big,on)=>{const[x,y]=pt(u,v);K.part([[0,0],[-1,0],[1,0],[0,-1],[0,1],...(big?[[-2,0],[2,0],[0,-2],[0,2],[-2,-1],[-2,1],[2,-1],[2,1],[-1,-2],[1,-2],[-1,2],[1,2]]:[])].map(([a,b],i)=>[x+a,y+b,on||i%5===0?'#ffffff':'#c4e8ff']))};
      st(.34,.36,1,ph%2);st(.3,.72,1,!(ph%2));st(.66,.56,0,ph===1);st(.12,.54,0,ph===3);
      // tall spires of ice behind the shoulders
      for(const[x,y,a,n,w]of[[6,21,-150,17,3.6],[8,20,-128,20,4],[11,18,-106,17,3.4],[21,19,-58,14,3.2],[22,20,-34,10,2.6]]){const C=cos(a*rad),D=sin(a*rad),q=(t,d)=>[x+bx+C*t-D*d,y+by+D*t+C*d];
        K.part(poly([q(0,-w/2),q(n*.7,-w/2),q(n,0),q(n*.7,w/2),q(0,w/2)],(X,Y)=>{const d=-(X-x-bx)*D+(Y-y-by)*C,t=(X-x-bx)*C+(Y-y-by)*D;return d*(C<0?1:-1)>w*.12?'#f4fcff':round(t)%7===ph?'#ffffff':t>n*.6?'#a8e4ff':t>n*.3?'#78bcf0':'#4c8ed8'}),1)}
      for(const[x,y,b]of[[[-9,9,1],[27,27,0],[-3,2,0]],[[-11,14,0],[28,31,0],[-6,4,1]],[[-8,19,1],[27,23,0],[-11,7,0]],[[-13,25,0],[29,26,0],[-4,5,0]]][ph])flake(K,x,y,b,'#a8e0ff')},
    rockstar(K){const{P,bx,by}=K,l=lag(P),ph=beat(P),hot=ph%2;
      // a great flash of lightning behind it all, and a burst of light where it strikes
      const m=[[-3,-4],[5,-4],[0,5],[6.5,5],[-10,24],[-4,10.6],[-10,10.6]].map(([x,y])=>[x+max(-2,bx)-max(0,l)*.2-1,y+by*.7]),g=[[-2,-1.6],[3.4,-1.6],[2,-1.4],[4,-1.4],[-2.4,4],[-2,1.6],[-3,1.6]];
      K.part(poly(m.map(([x,y],i)=>[x+g[i][0],y+g[i][1]]),(x,y)=>hot?HP[2]:HP[1]),1);
      K.part(poly(m,(x,y)=>{const v=(y-m[0][1])/28,e=v<.32?m[0][0]-v*20:m[0][0]-7+(v-.5)*4-(v>.5?(v-.5)*8:-(.5-v)*14),k=x-e;return k<(hot?3.4:1.8)?'#ffffff':k<(hot?6:5.4)?YE[hot?2:1]:YE[hot?1:0]}));
      // a long spotted scarf on the wind
      for(const[y0,n,d,w,c]of[[22,5,1.7,3.4,['#7a0c3c','#b01050','#d82868','#ff78ac']],[20,6,.75,4.4,HP]]){const p=ribbon(K,11,y0,n,2.6,d,w,c,ph*PI/2+y0,1);
        p.slice(1,-1).forEach(([x,y],i)=>K.part([[round(x+bx),round(y+by)-(i%2),'#2a0a1c'],[round(x+bx)+1,round(y+by)+1-(i%2),'#2a0a1c'],[round(x+bx)+1,round(y+by)-(i%2),'#2a0a1c']]));const q=p[n];for(const a of[-1,0,1])K.part(line([q[0]+bx,q[1]+by],[q[0]-3+bx,q[1]+a*1.8+by],a?GD[3]:c[3]))}
      // notes in the air
      const n=[[27,20],[29,15],[28,9],[26,26]][ph];at(K,['.nn','.n.','nn.','nn.'],{n:hot?YE[2]:HP[3]},n[0],n[1]);const q=[[-13,20],[-14,14],[-12,8],[-13,26]][ph];at(K,['.nnn','.n.n','.n.n','nnnn','nn.n'],{n:hot?HP[3]:YE[2]},q[0],q[1])},
    forestspirit(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      // two branches in blossom rise behind the shoulders
      const branch=(p,w)=>rod(K,p,w,1.2,VN);branch([[9,22],[3,16],[-1,9],[-1,2]],3.4);branch([[2,14],[-5,11],[-9,5]],2.4);branch([[-1,8],[4,3]],2);branch([[21,20],[26,14],[27,6]],3);branch([[26,12],[30,8]],2);
      const tuft=(x,y,c)=>K.part([[0,0],[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[2,0],[1,-1],[-2,0],[0,-2]].map(([a,b],i)=>[x+a+bx,y+b+by,i===0?GW[1]:a+b<-1?c[3]:a+b>0?c[1]:c[2]]),1);
      for(const[x,y,c]of[[-1,1,PT],[-9,4,PT],[-5,9,MO],[4,2,MO],[2,10,PT],[27,5,PT],[30,8,MO],[24,12,MO],[-2,15,MO]])tuft(x,y,c);
      // the cape: moss with ferns hanging from the hem
      const e=u=>.86+.14*abs(sin(u*13)),pt=cape(K,18,17,(u,v,s,x,y,d)=>{const n=rnd(floor(x/2)+floor(v*9),floor(y/2)),c=v>e(u)-.16?['#2c6a2c','#5a9c34','#9cd04c','#e0f890']:MO;return c[clamp(s+(n>.72?1:n<.26?-1:0))]},(u,v)=>v<e(u));
      const fl=(u,v,open,c)=>{const[x,y]=pt(u,v);K.part(put(open?['.pPp.','pPyPp','PyWyP','pPyPp','.pPp.']:['.....','.pPp.','.PyP.','.pPp.','.....'],{p:c[1],P:c[2],y:GW[0],W:GW[2]},x-2,y-2),1)};
      fl(.22,.76,ph%2,PT);fl(.44,.5,!(ph%2),['#5a5ad8','#8f9cff','#ccd8ff','#ffffff']);fl(.66,.8,ph%2,['#c47a10','#ffb83a','#ffe08a','#ffffff']);{const[x,y]=pt(.12,.5);K.part(put(['.rRr.','rwRrw','.www.','.wW..'],{r:'#c8303a',R:'#ff6a5a',w:'#fff0dc',W:'#ffffff'},x-1,y-2),1)}
      // fireflies
      for(const[x,y,b]of[[[-12,14,1],[29,24,0],[-6,-2,0]],[[-13,10,0],[28,20,1],[-8,0,1]],[[-11,18,1],[30,28,0],[-13,2,0]],[[-14,22,0],[29,30,1],[-4,-3,1]]][ph])K.part([[x+bx,y+by,GW[2]],...(b?[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].map(([a,q])=>[a+bx,q+by,'#d8f060']):[[x,y+1+by,'#a8c840']].map(([a,q,c])=>[a+bx,q,c]))])},
    conductor(K){const{P,bx,by}=K,l=lag(P),ph=beat(P);
      // a railway of starlight runs up into the sky from his coat, and a small train is on it
      const p=[[10,37],[-20,37],[-17,2],[9,2]].map(([x,y])=>[x+(bx<0?bx*.3:bx)-min(1.5,max(0,l*.2)),y+by*.6]),N=[],at2=t=>{const a=bez(p,t),b=bez(p,t+.01),d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[a,[(b[0]-a[0])/d,(b[1]-a[1])/d]]};
      for(let i=0;i<=16;i++){const[a,u]=at2(i/16);N.push(...line([a[0]-u[1]*2.6,a[1]+u[0]*2.6],[a[0]+u[1]*2.6,a[1]-u[0]*2.6],(i+ph)%4===0?BS[3]:BS[1]))}K.part(one(N),1);
      for(const s of[-1.5,1.5]){const o=[];for(let i=0;i<=70;i++){const[a,u]=at2(i/70);o.push([round(a[0]-u[1]*s),round(a[1]+u[0]*s),(i+ph*5)%20<4?'#ffffff':i<35?ST[1]:ST[2]])}K.part(one(o))}
      const t=[.62,.72,.82,.92][ph],car=(t,m,c)=>{const[a]=at2(t);K.part(put(m,c,round(a[0])-3,round(a[1])-3),1);return a};
      car(t-.24,['RRRRRRR','ryyryyr','ryyryyr','rrrrrrr','.kk.kk.'],{r:RD[1],R:RD[3],y:'#fff0a0',k:'#1a1c30'});const a=car(t,['NNNN.kkk','nyyn..g.','nyynNNNN','nnnnnnnW','rrrrrrrr','.kk.kk.k'],{k:'#1a1c30',g:BS[2],n:NV[2],N:NV[3],r:RD[1],y:'#fff0a0',W:'#ffffff'});
      for(let i=0;i<3;i++)K.part(disc(round(a[0])+2-i*3.2,round(a[1])-5-i*1.5,1.2+i*.5,(d,x,y)=>x+y<0?'#ffffff':'#d8e4f8'),1);
      for(const[x,y]of[[[-13,7],[28,8]],[[-12,31],[27,3]],[[-6,2],[29,12]],[[-14,18],[26,6]]][ph])K.part([[x,y,'#ffffff'],[x-1,y,ST[2]],[x+1,y,ST[2]],[x,y-1,ST[2]],[x,y+1,ST[2]]].map(([a,b,c])=>[a+bx,b+by,c]))},
    sunroyal(K){const{P,bx,by}=K,l=lag(P),ph=beat(P),C=[0,0],ox=round(10+bx-l*.3),oy=round(17+by),lay=SUNW[ph]||(SUNW[ph]=[]),fresh=!lay.length;
      // a wheel of golden rays behind the shoulders; the light runs round it
      const ray=(a,n,w,hot)=>{const c=cos(a*rad),d=sin(a*rad),q=(t,e)=>[C[0]+c*t-d*e,C[1]+d*t+c*e];lay.push(poly([q(3,-w*.45),q(n*.45,-w/2),q(n,0),q(n*.45,w/2),q(3,w*.45)],(x,y)=>{const e=(-(x-C[0])*d+(y-C[1])*c)*(c<0?1:-1),t=(x-C[0])*c+(y-C[1])*d;return e>w*.08?(t>n*.62||hot?'#ffffff':SG[3]):hot?LT[1]:t>n*.6?SG[2]:SG[1]}))};
      if(fresh){for(let i=0;i<13;i++){const a=138+i*17.5;if(i%2)ray(a,18,3.4,i===1+ph*2||i===9+(ph%2)*2)}for(let i=0;i<13;i++){const a=138+i*17.5;if(!(i%2))ray(a,22,4.4,(i>>1)%4===ph)}
      const ring=[];for(let a=130;a<=356;a+=2){for(const[r,c]of[[12.4,SG[0]],[11.4,(a+ph*18)%72<18?'#ffffff':SG[3]],[10.4,SG[1]]])ring.push([round(r*cos(a*rad)),round(r*sin(a*rad)),c])}lay.push(one(ring))}
      for(const p of lay)K.part(p.map(([x,y,c])=>[x+ox,y+oy,c]),1);
      // the long cape: white and gold rays spreading to a hem of flames, crimson where it falls open
      const e=u=>.88+.12*abs(sin(u*12.5+ph*PI/4));
      const pt=cape(K,18,18,(u,v,s,x,y,d)=>{if(d<1.2)return SG[y%2?3:2];if(v>e(u)-.05)return(x+ph)%2?LT[2]:LT[1];if(v>e(u)-.13)return LT[0];if(u>.76-v*.1)return CR[clamp(s,0,2)];
        const k=(u*7+v*.6+ph*.25)%1;return v>.66-.3*k?(k<.45?SG[clamp(s+1,1,3)]:CR[clamp(s,1,2)]):k<.36?SG[clamp(s+1,1,3)]:WH[clamp(s+1,1,3)]},(u,v)=>v<e(u));
      {const[x,y]=pt(.4,.42);K.part(put(['..y..','y.y.y','.yRy.','yRWRy','.yRy.','y.y.y','..y..'],{y:SG[1],R:CR[2],W:'#ffffff'},x-2,y-3))}
      for(const[x,y,b]of[[[-13,20,1],[29,26,0],[-5,-6,0]],[[-14,14,0],[28,21,1],[22,-7,0]],[[-12,8,1],[30,16,0],[2,-8,0]],[[-15,28,0],[29,30,1],[-9,-2,1]]][ph])twinkle(K,x+bx,y+by,b,['#ffffff',LT[1]])},
  };
  const tail=W0.tail;
  W0.tail=(K,W)=>{const k=kind(W.tail);if(!k)return tail(K,W);if(!TAIL[k])return;
    const low=max(K.P.near[1],K.P.far[1])<0?99:37; // while a foot is on the ground, nothing hangs below it
    TAIL[k]({...K,part:(px,sep)=>K.part(px.filter(q=>q[1]<=low),sep)},W)};

  // ---- on the forearm, drawn under the arm
  const SLEEVE={
    cafeuniform(K,W,e,h){const m=[(e[0]*.45+h[0]*.55),(e[1]*.45+h[1]*.55)],s=lag(K.P)*.4; // a waiter's cloth over the arm
      K.part(poly([[m[0]-2.6,m[1]-1],[m[0]+2,m[1]-1],[m[0]+1.8-s,m[1]+6],[m[0]-2.8-s,m[1]+6.6]],(x,y)=>round(y-m[1])%3===2?AP[1]:x<m[0]-.8-s*.3?'#ffffff':'#f0e4ea'),1);cuff(K,e,h,4.6,CM,1.8)},
    pumpkinking(K,W,e,h){cuff(K,e,h,5.2,[LF[1],LF[1],LF[2],LF[3]],2.4)},
    explorer(K,W,e,h){cuff(K,e,h,5,[KH[1],KH[2],KH[3],'#ffffff'],3)},
    progamer(K,W,e,h){cuff(K,e,h,4.8,[MG[0],MG[1],MG[2],'#ffffff'],2.2)},
    shrinerobe(K,W,e,h){const s=lag(K.P)*.5,d=h[0]<e[0]?-1:1; // great hanging sleeves, a red cord laced along the edge
      K.part(poly([[e[0]-3*d,e[1]-2],[h[0]-d,h[1]-2.4],[h[0]+.6*d-s,h[1]+5.4],[h[0]-5.6*d-s,h[1]+7],[e[0]-5*d-s,e[1]+6]],(x,y)=>{const k=y-h[1]-4.6+(x-h[0])*d*.3;return k>0?(x+90)%3===0?'#ffffff':VR[2]:k>-1?'#ffffff':(x+y*2+90)%9===0?GD[2]:SH[(x-h[0])*d<-5?1:y>h[1]+2?2:3]}),1)},
    snowroyal(K,W,e,h){const dx=h[0]-e[0],dy=h[1]-e[1],d=Math.hypot(dx,dy)||1,c=[h[0]-dx/d*2.6,h[1]-dy/d*2.6];K.part(disc(c[0],c[1],3.3,(q,a,b)=>a+b<-1?'#ffffff':a+b>2?FU[1]:FU[2]),1)},
    rockstar(K,W,e,h){const s=lag(K.P)*.45,ph=beat(K.P),o=[]; // a fringe of leather along the arm
      for(let i=0;i<=5;i++){const t=i/5*.8,x=e[0]+(h[0]-e[0])*t,y=e[1]+(h[1]-e[1])*t+1.4;o.push(...line([x,y],[x-s-(i+ph)%2*.6,y+4.6+(i%2)],i%2?LK[3]:HP[1]))}K.part(o,1);cuff(K,e,h,4.8,SV,1.8)},
    forestspirit(K,W,e,h){const s=lag(K.P)*.5,d=h[0]<e[0]?-1:1; // sleeves of long leaves
      for(const[a,b,n,c]of[[-3,2,7,MO],[-5.5,1,5.6,['#2c6a2c','#5a9c34','#9cd04c','#e0f890']],[-1,2,5.4,['#2c6a2c','#5a9c34','#9cd04c','#e0f890']]]){const x=h[0]+a*d,y=h[1]+b-2.6;K.part(poly([[x-2,y],[x+2,y],[x+1.6-s*.6,y+n*.6],[x-.6-s,y+n+1],[x-2-s*.6,y+n*.6]],(X,Y)=>abs(X-x+s*(Y-y)/n)<.6?c[3]:X<x?c[2]:c[1]),1)}cuff(K,e,h,4.4,VN,2)},
    conductor(K,W,e,h){cuff(K,e,h,5.2,BS,3);cuff(K,e,h,4.8,['#c9d1e2','#eef2fa','#ffffff','#ffffff'],1.6)},
    sunroyal(K,W,e,h){const s=lag(K.P)*.5,d=h[0]<e[0]?-1:1;
      K.part(poly([[e[0]-2*d,e[1]-1],[h[0]-2*d,h[1]-2],[h[0]-1.6*d-s,h[1]+5],[h[0]-5*d-s,h[1]+7],[e[0]-4*d-s,e[1]+5]],(x,y)=>y>h[1]+4.4-(x-h[0])*d*.2?SG[3]:CR[(x+y)%4?2:1]),1);guard(K,e,h,6.2,SG,.25);cuff(K,e,h,4.8,['#d8922a','#fff0a0','#ffffff','#ffffff'],1.8)},
  };
  const sleeve=W0.sleeve;W0.sleeve=(K,W,e,h)=>{const k=kind(W.wide);if(!k)return sleeve(K,W,e,h);if(!SLEEVE[k])return;
    const{hx,hy}=K; // a raised sleeve passes behind the face, never over it
    SLEEVE[k]({...K,part:(px,sep)=>K.part(px.filter(([x,y])=>x<16+hx||x>23+hx||y<11+hy||y>16+hy),sep)},W,e,h)};

  // ---- below the belt
  const SKIRT={
    cafeuniform(K){flare(K,8,(u,v,s,x,y,j,i)=>{
      if(j===0)return AP[0];
      if(u<.32)return j===8?(i%2?CM[3]:CM[1]):j===7?CA[0]:CA[s];
      if(u<.4||j===7)return(j+i)%2?'#ffffff':AP[3];if(j===8)return i%3===1?null:'#ffffff';
      if(u>.55&&u<.86&&j>1&&j<6)return j===2?'#ffffff':(j===3||j===4)&&u>.62&&u<.8?(j===3?BN[2]:BN[1]):CM[2]; // a pocket with a coffee bean
      return AP[clamp(s,1,3)]},2)},
    pumpkinking(K){const{P,bx,by}=K,ph=beat(P),[l,r]=hem(K,8,8,1.5),cx=(l+r)/2+.5,rx=max(8.4,(r-l)/2),cy=30.6+by*.8,ry=5.7,px=[];
      for(const[,foot,near]of legs(K))for(const[y,c]of[[33,PM[2]],[35,PM[1]]])K.part([-1,0,1,2].map(i=>[round(foot[0])+i-1,y+(near?P.near[1]:P.far[1]),c])); // striped stockings
      for(let y=floor(cy-ry);y<=cy+ry;y++)for(let x=floor(cx-rx);x<=cx+rx;x++){const v=(y-cy)/ry,w=Math.sqrt(max(0,1-Math.pow(abs(v),2.4)))*rx,u=(x-cx)/w;if(abs(u)>1||w<3)continue;const a=(Math.asin(u)/PI+.5)*5,f=a-floor(a),l=-u*.6-v*.7;px.push([x,y,f<.12||f>.9?PM[0]:PM[l+(.5-abs(f-.5))*1.1>.62?3:l+(.5-abs(f-.5))>.02?2:1]])}
      K.part(px,1);
      const g=ph%2?GL[2]:GL[1],X=round(cx)-3,Y=round(cy)-3;K.part(put(['.g....g.','ggg..ggg','........','g.gggg.g','gggggggg','.gg..gg.'],{g},X,Y));K.part(put(['........','.o....o.','........','........','..o..o..'],{o:'#ffffff'},X,Y))},
    shrinerobe(K){flare(K,9,(u,v,s,x,y,j,i)=>j===0?GD[2]:j===9?(i%4===3?null:VR[1]):(j===8?VR[clamp(s-1)]:VR[s]),1.5)},
    snowroyal(K){const ph=beat(K.P);flare(K,9,(u,v,s,x,y,j,i)=>{ // the coat, open in front, edged with fur
      if(u>.8-v*.12)return null;if(u>.66-v*.12)return FU[j%2?3:2];if(j>7)return FU[i%3?3:1];
      return j===6?(i%2?SV[3]:SV[1]):(j===4||j===5)&&i%4===(j===5?1:2)||(i*3+j*5+ph)%23===0?'#ffffff':['#4478c4','#6ca4e0','#a0d0f8','#d8f2ff'][clamp(s)]},3)},
    forestspirit(K){const ph=beat(K.P),A=[MO,['#2c6a2c','#5a9c34','#9cd04c','#e0f890'],PT];flare(K,9,(u,v,s,x,y,j,i)=>{ // three rows of leaves, the last of petals
      const q=min(2,floor(j/3)),r=j-q*3,k=((i+(q%2)*2)%5+5)%5,c=A[q];if(r===2&&(k===0||k===4))return q===2?null:A[q+1][1];if(r===3)return k===2?c[2]:null;
      return k===2?c[3]:k===0&&r===1?c[0]:c[clamp(s,1,2)]},3)},
    conductor(K){flare(K,8,(u,v,s,x,y,j,i)=>{ // long coat tails with a red lining
      if(u>.78-v*.2)return null;if(u>.6-v*.14)return j===8?RD[0]:RD[clamp(s+1,1,2)];if(u>.52-v*.12)return BS[2];if(j===8)return BS[2];if(j===7)return RD[1];return i===3&&j>1&&j%2===0&&j<7?BS[3]:NV[s]},2)},
    sunroyal(K){const ph=beat(K.P);flare(K,9,(u,v,s,x,y,j,i)=>{ // golden plates over a white robe, crimson in the slits
      if(j===0)return LT[2];if(j<4){const k=i%4;return k===3?CR[1]:j===3&&k!==1?WH[1]:SG[k===0?3:k===1?2:1]}
      if(j===9)return(i+ph)%2?SG[3]:SG[2];if(j===8)return SG[1];const f=(u*4)%1;return f<.2?CR[2]:f<.34?SG[3]:(i*2+j*3)%11===0?SG[2]:WH[clamp(s+1,1,3)]},3)},
  };
  const skirt=W0.skirt;W0.skirt=(K,W)=>{if(!W.x5)return skirt(K,W);if(SKIRT[W.x5])SKIRT[W.x5](K,W)};
})();
