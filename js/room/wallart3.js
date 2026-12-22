'use strict';
// room pieces, the ten worlds (see js/room-more.js): things on the wall
// (menuboard, spookyportrait, fossil, scoreboard, giantema, snowwindow, goldrecord, fairydoor, departures, sunclock)
{
  const A=HOME_MORE.art,FR=HOME_MORE.frames,GL=HOME_MORE.glow,TOY=HOME_MORE.toy,PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.round,F=Math.floor,abs=Math.abs,sqrt=Math.sqrt,hyp=Math.hypot;
  const{fill,scan,poly,twinkle,star,heart,line,mod,digits}=HOME_MORE.deco,{air,tube,flame,leafy,rnd}=HOME_MORE.tools;
  const RED=['#7a1f34','#c02f3e','#ee5a52','#ffa48c'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],BRASS=['#8a5516','#c98a22','#f2bf45','#ffeaa0'],GOLD=['#9a5a12','#d6951f','#ffcb42','#fff2a8'],
    INK='#1d1730',LEAF=['#1d5240','#2f7f50','#55b066','#a2e394'],DARK=['#0f0c1a','#1c1830','#2e2848','#514a74'],WOOD=['#6a4028','#96603a','#c48a54','#ecc088'],PALE=['#a07844','#d0a468','#eeca8e','#ffeec4'];
  // small letters, three wide and five high
  const ABC={A:['.X.','X.X','XXX','X.X','X.X'],B:['XX.','X.X','XX.','X.X','XX.'],C:['.XX','X..','X..','X..','.XX'],D:['XX.','X.X','X.X','X.X','XX.'],E:['XXX','X..','XX.','X..','XXX'],F:['XXX','X..','XX.','X..','X..'],G:['.XX','X..','X.X','X.X','.XX'],H:['X.X','X.X','XXX','X.X','X.X'],I:['XXX','.X.','.X.','.X.','XXX'],K:['X.X','X.X','XX.','X.X','X.X'],L:['X..','X..','X..','X..','XXX'],M:['X.X','XXX','XXX','X.X','X.X'],N:['XX.','X.X','X.X','X.X','X.X'],O:['XXX','X.X','X.X','X.X','XXX'],P:['XX.','X.X','XX.','X..','X..'],R:['XX.','X.X','XX.','X.X','X.X'],S:['.XX','X..','.X.','..X','XX.'],T:['XXX','.X.','.X.','.X.','.X.'],U:['X.X','X.X','X.X','X.X','XXX'],X:['X.X','X.X','.X.','X.X','X.X'],Y:['X.X','X.X','.X.','.X.','.X.'],':':['...','.X.','...','.X.','...'],' ':['...','...','...','...','...'],...digits};
  const text=(S,t,x,y,c,step=4)=>{[...t].forEach((q,i)=>S.map(ABC[q],{X:c},x+i*step,y));return S};
  HOME_MORE.deco.text=text;

  // ---- sweets café: today's menu in coloured chalk
  TOY.menuboard='bell';
  A.menuboard=[70,68,(S,X,G,room,K)=>{
    const{box}=K,W='#f4f6ee',PK='#ffb0c4',MI='#a4ecc8',YE='#ffe48a',CH='#d9a27c',B=['#22332e','#2c423a','#365046','#456256'];
    S.part(line([X-14,G-58],[X,G-65],'#c49a68')).part(line([X+14,G-58],[X,G-65],'#c49a68'));S.blob([[X,G-64,2.2,2.2,BRASS]],1);
    S.part(box(X-31,G-59,62,55,PALE),1).part(fill(X-30,G-58,60,1,'#ffffff')).part(box(X-28,G-56,56,49,['#96603a','#6a4028','#6a4028','#6a4028']));
    S.part(scan(X-27,G-55,X+26,G-9,(x,y)=>{const n=K.A.smooth(x/9+3,y/7+5,4);return n>.62?B[2]:n<.3?B[0]:rnd(x,y,3)>.96?B[3]:B[1]}));
    // the heading between two flowers
    text(S,'CAFE',X-7,G-53,W);S.map(heart.map(r=>r.replace(/X/g,'h')),{h:PK},X-20,G-53).map(heart.map(r=>r.replace(/X/g,'h')),{h:PK},X+13,G-53);
    for(let i=0;i<26;i++)S.part([[X-25+i*2,G-45+(i%2),YE]]);
    // a cup of coffee, with a curl of steam
    S.part([...line([X-23,G-34],[X-11,G-34],W),...line([X-23,G-34],[X-21,G-27],W),...line([X-11,G-34],[X-13,G-27],W),...line([X-21,G-26],[X-13,G-26],W),...line([X-25,G-24],[X-9,G-24],W),[X-10,G-33,W],[X-9,G-32,W],[X-9,G-31,W],[X-10,G-30,W],[X-11,G-29,W],...fill(X-21,G-33,9,1,CH),...fill(X-21,G-32,9,1,CH),[X-19,G-37,W],[X-18,G-38,W],[X-19,G-39,W],[X-15,G-37,W],[X-14,G-38,W],[X-15,G-39,W],[X-14,G-40,W],[X-19,G-41,W]]);
    text(S,'300',X+0,G-34,YE);for(let i=0;i<4;i++)S.part([[X-5+i*0,G-34+i*2,'#7d9a8a']]);text(S,'LATTE',X+0,G-41,MI);
    // a slice of cake with a strawberry
    S.part([...line([X-24,G-15],[X-10,G-18],PK),...line([X-24,G-15],[X-24,G-10],PK),...line([X-24,G-10],[X-10,G-10],PK),...line([X-10,G-18],[X-10,G-10],PK),...line([X-23,G-12],[X-11,G-13],W),...fill(X-22,G-14,4,1,CH),...fill(X-18,G-15,6,1,CH),...fill(X-21,G-11,10,1,CH)]);S.part([[X-16,G-20,'#ff7a86'],[X-15,G-20,'#ff7a86'],[X-14,G-20,'#ff7a86'],[X-16,G-19,'#ff7a86'],[X-15,G-19,'#ff7a86'],[X-14,G-19,'#ff7a86'],[X-15,G-18,'#ff7a86'],[X-15,G-21,MI],[X-14,G-22,MI],[X-16,G-21,MI]]);
    text(S,'CAKE',X+0,G-21,PK);text(S,'450',X+0,G-14,YE);
    S.part(line([X+15,G-11],[X+22,G-11],'#7d9a8a'));
    // a smiling bear in the corner, the chalk rail, two chalks and a cloth
    S.part([[18,-19],[19,-20],[24,-20],[25,-19],[18,-18],[18,-17],[18,-16],[18,-15],[18,-14],[25,-18],[25,-17],[25,-16],[25,-15],[25,-14],[20,-19],[21,-19],[22,-19],[23,-19],[19,-13],[20,-13],[21,-13],[22,-13],[23,-13],[24,-13],[20,-17],[23,-17],[21,-15,CH],[22,-15,CH]].map(([a,b,c])=>[X+a-1,G+b-14,c||W]));
    S.part(box(X-31,G-6,62,4,PALE),1).part([...fill(X-22,G-8,6,2,'#ffffff'),...fill(X-14,G-8,5,2,PK)],1);S.part(box(X+12,G-9,11,4,['#4a8a7a','#74bca4','#a8e4cc','#dcfaee']),1);
    // strawberries painted on two corners of the frame
    for(const[a,b]of[[-28,-56],[27,-56]])S.blob([[X+a,G+b,3.4,3.4,RED]],1).part([[X+a-1,G+b-1,'#ffe2a0'],[X+a+1,G+b,'#ffe2a0'],[X+a,G+b+2,'#ffe2a0'],[X+a-1,G+b-4,LEAF[2]],[X+a,G+b-3,LEAF[2]],[X+a+1,G+b-4,LEAF[3]],[X+a+2,G+b-3,LEAF[1]],[X+a-2,G+b-3,LEAF[1]]],1);
  }];

  // ---- spooky mansion: a noble cat whose eyes follow you about, and who now and then smiles
  FR.spookyportrait=6;TOY.spookyportrait='bell';HOME_MORE.pace.spookyportrait=12;GL.spookyportrait={c:'#c8a0ff',y:34,r:30};
  A.spookyportrait=[62,70,(S,X,G,room,K)=>{
    const f=K.f,cy=G-33,look=[-1,-1,0,1,1,0][f],blink=f===2,grin=f>3,FU=['#6a6488','#a8a2c4','#dcd8ec','#ffffff'],P=['#1a0f30','#2c1a4c','#452a70','#6c4a9c'],V=['#5a1030','#941c44','#cc3c62','#ff86a0'];
    const e=(x,y,a,b)=>((x-X)/a)**2+((y-cy)/b)**2;
    // the frame: two rings of old gold with leaves, a bat above
    S.part(scan(X-26,cy-31,X+26,cy+30,(x,y)=>{const d=e(x,y,25,29.5);if(d>1)return null;const a=Math.atan2((y-cy)/29.5,(x-X)/25),l=-(x-X)*.5-(y-cy)*.6,b=abs(sin(a*9));if(d>.7)return d>.94?BRASS[l>0?2:0]:d>.77?BRASS[b>.86?3:b<.3?(l>0?1:0):l>6?3:l>-8?2:1]:BRASS[l>0?1:3];const g=e(x,y+2,16,20);return g<.55?P[3]:g<1.05?(((x+y)&1)?P[3]:P[2]):P[2]}),1);
    for(const[a,b]of[[-24,0],[24,0],[0,29]])S.blob([[X+a,cy+b,3.6,3.6,BRASS]],1).blob([[X+a,cy+b,1.8,1.8,['#3c1a6a','#7a3ac8','#b480ff','#f0e0ff']]]);
    S.part([[-9,-1],[-8,-2],[-7,-3],[-6,-4],[-5,-3],[-4,-2],[-3,-2],[-8,-1],[-7,-1],[-7,-2],[-6,-2],[-6,-3],[-5,-2],[-6,-1],[-5,-1],[-4,-1],[-4,0],[-5,0],[-3,-1],[-3,0],[-3,1],[-6,0]].flatMap(([a,b])=>[[X+a,cy-30+b,BRASS[2]],[X-a,cy-30+b,BRASS[1]]]),1).blob([[X,cy-29,3,3.4,BRASS]],1).part([[X-2,cy-33,BRASS[3]],[X+2,cy-33,BRASS[2]],[X-1,cy-30,INK],[X+1,cy-30,INK]]);
    // the sitter: a cape with a high collar, a lace ruff, a ruby
    S.part(scan(X-19,cy+4,X+19,cy+24,(x,y)=>{if(e(x,y,20.6,24.4)>1)return null;const w=9+(y-cy-4)*.95,u=(x-X)/w;return abs(u)>1?null:abs(u)<.34?(abs(u)<.06?'#0f0c1a':DARK[2]):u<-.7?V[1]:sin(u*14+y*.1)>.4?DARK[2]:DARK[1]}),1);
    S.part(poly([[X-9,cy+10],[X-16,cy-4],[X-7,cy+5]],()=>V[2]),1).part(poly([[X+9,cy+10],[X+16,cy-4],[X+7,cy+5]],()=>V[1]),1);
    for(let i=-3;i<=3;i++)S.blob([[X+i*2.5,cy+10+(3-abs(i))*.8,2.2,2.6,FU]],1);S.blob([[X,cy+16,2.6,2.6,V]],1).part([[X-1,cy+15,'#ffffff']]);
    // the head: tall ears, long cheeks, a black fringe, pale fur
    for(const s of[-1,1])S.part(poly([[X+s*10,cy-4],[X+s*11,cy-19],[X+s*2,cy-10]],x=>s<0?FU[2]:FU[1]),1).part(poly([[X+s*8.6,cy-7],[X+s*9.6,cy-15],[X+s*4,cy-9]],()=>'#c86a94'));
    S.blob([[X,cy-1,11,10,FU]],1).blob([[X,cy+4,8,5,FU]]);S.part(poly([[X-10,cy-5],[X-6,cy-11],[X+5,cy-11.5],[X+10,cy-5],[X+4,cy-7],[X,cy-3.4],[X-4,cy-7]],(x,y)=>x+y<X+cy-11?DARK[3]:DARK[1]),1);
    // the eyes: long and yellow, pupils that slide from side to side
    for(const s of[-1,1]){const x=X+s*4.5-.5;if(blink)S.part(fill(R(x-2),cy,5,1,INK));else S.part([...fill(R(x-2),cy-1,5,3,'#ffe14a'),[R(x-2),cy-2,INK],...fill(R(x-1),cy-2,3,1,INK),[R(x+2),cy-2,INK],[R(x-2),cy+1,'#e09a1c'],[R(x+2),cy+1,'#e09a1c'],...fill(R(x)+look,cy-1,1,3,INK),[R(x-3),cy-1,INK],[R(x+3),cy-1,INK]])}
    S.part([[X-1,cy+3,'#e05a80'],[X,cy+3,'#e05a80'],[X+1,cy+3,'#e05a80'],[X,cy+4,'#b03a60'],...(grin?[[X-5,cy+4],[X-4,cy+5],[X-3,cy+6],[X-2,cy+6],[X-1,cy+5],[X,cy+5],[X+1,cy+5],[X+2,cy+6],[X+3,cy+6],[X+4,cy+5],[X+5,cy+4]]:[[X-2,cy+6],[X-1,cy+5],[X,cy+5],[X+1,cy+5],[X+2,cy+6]]).map(p=>[...p,'#5a3a5e']),...(grin?[[X-3,cy+7,'#ffffff'],[X+3,cy+7,'#ffffff']]:[]),...[-1,1].flatMap(s=>[[X+s*9,cy+3,'#ffffff'],[X+s*11,cy+2,'#ffffff'],[X+s*13,cy+2,'#ffffff'],[X+s*9,cy+5,'#ffffff'],[X+s*11,cy+6,'#ffffff'],[X+s*13,cy+6,'#ffffff']])]);
    // cobweb in the corner of the frame, with its owner on a thread
    S.part([...line([X-21,cy-18],[X-12,cy-26],'#e6e0f4'),...line([X-20,cy-16],[X-10,cy-25],'#b8b0d0')]);const d=[0,1,2,3,2,1][f];S.part(line([X+16,cy-21],[X+16,cy-15+d],'#e6e0f4')).blob([[X+16,cy-13+d,1.8,1.8,DARK]],1).part([[X+14,cy-14+d,INK],[X+18,cy-14+d,INK],[X+14,cy-12+d,INK],[X+18,cy-12+d,INK],[X+16,cy-13+d,'#ff5a6a']]);
  }];

  // ---- dinosaur jungle: a slab of old seabed, with an ammonite and a very small dinosaur
  TOY.fossil='thud';
  A.fossil=[78,60,(S,X,G,room,K)=>{
    const ST=['#5e5648','#877c66','#ada088','#d6cbb0'],B=['#7a5c3c','#c09c68','#f0dca8','#fffbe6'],cy=G-29;
    // the slab: split edges, layers of colour, chisel marks
    const edge=[[-36,-10],[-33,-22],[-24,-26],[-12,-24],[2,-27],[17,-25],[29,-26],[35,-17],[34,-3],[36,10],[31,22],[20,24],[7,26],[-8,24],[-22,26],[-33,21],[-34,6]].map(([a,b])=>[X+a,cy+b]);
    S.part(poly(edge.map(([a,b])=>[a+1,b+2]),()=>ST[0]),1).part(poly(edge,(x,y)=>{const l=sin((y-cy)*.33+sin((x-X)*.07)*1.4),n=rnd(x>>1,y,5),t=-(x-X)*.006-(y-cy)*.012+l*.22+n*.24;return t>.34?ST[3]:t>-.12?ST[2]:ST[1]}));
    for(const[a,b,l]of[[-30,-14,5],[24,-20,6],[29,12,4],[-27,17,6],[2,21,5]])S.part(line([X+a,cy+b],[X+a+l,cy+b+2],ST[0]));
    // the ammonite: a ribbed shell winding in
    {const ax=X-19,ay=cy-3;S.part(scan(ax-15,ay-15,ax+15,ay+15,(x,y)=>{const dx=x-ax,dy=y-ay,r=hyp(dx,dy),a=Math.atan2(dy,dx),t=mod(a/(2*PI)+.08,1);if(r>13.6*(1-t*.22))return null;const k=Math.log(Math.max(.6,r)/13.6)/Math.log(.52)+t*.38,q=mod(k,1);if(r<1.6)return B[3];if(q<.13)return'#6a4c30';const rib=sin(a*13+k*3);const l=-(dx*.5+dy*.7)/r*.5+(.5-q)*.8+rib*.28;return l>.42?B[3]:l>0?B[2]:l>-.34?B[1]:B[0]}),1)}
    // the little dinosaur, lying as it fell: head back, tail curled
    const bone=(a,b,w0,w1)=>S.limb(a,b,w0,w1,B,1),V=(l,r0,r1)=>l.forEach(([a,b],i)=>S.blob([[X+a,cy+b,r0+(r1-r0)*i/l.length,r0+(r1-r0)*i/l.length,B]],1));
    for(const[a,b,c,d]of[[7,1,4,8],[10,2,8,10],[13,3,12,11],[16,3,16,11],[19,3,20,9]])bone([X+a,cy+b],[X+c,cy+d],1.4,1.2);
    V([[22,1],[25,3],[28,6],[29.5,9.5],[29,13],[26.5,16],[23,18],[19,19],[15,19]],2,1);
    V([[20,-.5],[17,-1],[14,-1.4],[11,-1.4],[8,-1],[5,-1.6],[3,-4],[3,-7.4],[5,-10.4]],2,1.6);
    bone([X+21,cy+2],[X+17,cy+13],2.6,2.2);bone([X+17,cy+13],[X+9,cy+15],2.2,1.8);bone([X+9,cy+15],[X+4,cy+17],1.6,1.2);bone([X+7,cy+2],[X+1,cy+6],1.8,1.6);bone([X+1,cy+6],[X-1,cy+11],1.6,1.2);S.part([[X-2,cy+12,B[3]],[X,cy+13,B[2]],[X+2,cy+17,B[3]],[X+3,cy+19,B[2]]]);
    // its skull
    S.part(poly([[X+4,cy-10],[X+6,cy-17],[X+12,cy-19],[X+22,cy-14.5],[X+22,cy-12],[X+13,cy-11.4],[X+8,cy-8]],(x,y)=>hyp(x-X-10,y-cy+14.6)<2?'#5e4630':hyp(x-X-16,y-cy+14.6)<1?'#5e4630':y<cy-15?B[3]:B[2]),1);S.part(poly([[X+8,cy-8.6],[X+20,cy-9.6],[X+20,cy-8],[X+10,cy-6]],()=>B[1]),1);for(let i=0;i<4;i++)S.part([[X+14+i*2,cy-11,'#ffffff']]);
    // a leaf print, a small brass label, moss
    S.part([...line([X-8,cy+20],[X-2,cy+12],'#6a7a4a'),...[0,1,2].flatMap(i=>[[X-7+i*2,cy+16-i*2,'#6a7a4a'],[X-8+i*2,cy+15-i*2,'#6a7a4a'],[X-4+i*2,cy+18-i*2,'#6a7a4a'],[X-3+i*2,cy+18-i*2,'#6a7a4a']])]);
    S.part(K.box(X-26,cy+15,14,6,BRASS),1).part([...line([X-24,cy+17],[X-15,cy+17],'#6a3f12'),...line([X-24,cy+19],[X-18,cy+19],'#6a3f12')]);
    leafy(S,[[X+30,cy-22,5,3.4,LEAF],[X+34,cy-17,3,4,LEAF]]);leafy(S,[[X-32,cy+20,5,3.4,LEAF]]);S.shard(X+31,cy-23,9,4,190,LEAF,1).shard(X-32,cy+19,8,4,-70,LEAF,1);
  }];

  // ---- retro game world: the best three players of all time
  FR.scoreboard=6;TOY.scoreboard='coin';GL.scoreboard={c:['#ff9ad8','#8fe8ff'],y:32,r:40};
  A.scoreboard=[80,66,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,N=['#07071a','#101030','#1c1c50','#3a3a90'],PK=['#8a1458','#ff4fb0','#ffb4de'],CY='#5cecff',YE='#ffe14a',LI='#b4ff5a';
    S.part(box(X-37,G-59,74,54,['#2a1050','#4a1e84','#6a34b4','#a878ec']),1);
    // lamps running round the edge
    for(let i=0;i<18;i++){S.part(fill(X-35+i*4,G-58,2,2,(i+f)%3===0?'#ffffff':(i+f)%3===1?PK[1]:'#5a1a5a'));S.part(fill(X-35+i*4,G-8,2,2,(i-f+60)%3===0?'#ffffff':(i-f+60)%3===1?'#2cc4ec':'#123a6a'))}
    for(let i=1;i<12;i++){S.part(fill(X-36,G-58+i*4,2,2,(f-i+60)%3===0?'#ffffff':(f-i+60)%3===1?PK[1]:'#5a1a5a'));S.part(fill(X+34,G-58+i*4,2,2,(i+f)%3===0?'#ffffff':(i+f)%3===1?'#2cc4ec':'#123a6a'))}
    S.part(box(X-33,G-55,66,46,N),1).part(scan(X-32,G-54,X+31,G-11,(x,y)=>(y&1)?'#0b0b26':'#12123a'));
    text(S,'HIGH',X-23,G-52,PK[1]);text(S,'SCORES',X-4,G-52,PK[2]);S.part(fill(X-30,G-45,60,1,'#3a3a90'));
    // a small crown, medals, names and points; the lines light in turn
    const rows=[['FOX',9900,YE],['BEE',8250,'#d8e4ff'],['CAT',7400,'#ffa85a']];
    rows.forEach(([n,p,c],i)=>{const y=G-42+i*9,on=F(f/2)===i;if(on)S.part(fill(X-31,y-2,62,9,['#4a1e84','#1e3a84','#1e6a5a'][i]));S.part(scan(X-29,y-1,X-23,y+5,(a,b)=>hyp(a-X+26,b-y-2)<3.2?(a+b<X-26+y?'#ffffff':c):null));S.part([[X-26,y+1,N[1]],[X-26,y+2,N[1]],[X-26,y+3,N[1]]]);text(S,n,X-19,y,on?'#ffffff':c);text(S,String(p),X+8,y,on?'#ffffff':CY);for(let k=0;k<3;k++)S.part([[X-5+k*4,y+4,'#5a5ab0']])});
    if(f%3<2)text(S,'YOU',X-19,G-15,LI);S.part(fill(X-6,G-15,2,5,f%2?LI:'#12123a'));for(let k=0;k<4;k++)S.part([[X+9+k*4,G-11,'#5a7a4a']]);
    // corner stars and a gleam on the glass
    for(const s of[-1,1])S.part(star(X+s*35,G-58,5.4,(x,y)=>x+y<X+s*35+G-60?'#fff6c4':'#ffcb42'),1);for(let k=0;k<7;k++)S.part([[X+22+k,G-47-k,'#4a4ab0'],[X+23+k,G-47-k,'#4a4ab0']]);
  }];

  // ---- New Year shrine: a big wooden prayer board for the year of the sheep
  FR.giantema=4;TOY.giantema='bell';HOME_MORE.pace.giantema=6;
  A.giantema=[78,70,(S,X,G,room,K)=>{
    const f=K.f,VER=['#8c2418','#d23c20','#f0623a','#ffa678'],W=['#b07a44','#dcae6e','#f6d8a0','#fff2d0'],WL=['#b8b4cc','#e6e4f0','#ffffff','#ffffff'],top=x=>G-47+abs(x-X)*.36;
    // the red cord it hangs by, tied in a flower knot
    tube(S,[[X-9,G-44],[X-6,G-55],[X,G-62],[X+6,G-55],[X+9,G-44]],2.6,VER);
    // the board: five sides, a roof moulding of red and black, the grain of the wood
    S.part(scan(X-35,G-48,X+35,G-3,(x,y)=>{const t=top(x),e=y-t;if(e<0||abs(x-X)>34)return null;if(x===X-34||y===G-3)return x===X-34?W[3]:W[0];if(x===X+34)return W[0];const g=sin((y+sin((x-X)*.06)*4)*1.05);return g>.86?W[1]:rnd(x>>3,y,4)>.9?W[1]:W[2]}),1);
    S.part(scan(X-38,G-53,X+38,G-31,(x,y)=>{const e=y-top(x)+4;return e<0||e>4.6||abs(x-X)>37?null:e<1?'#ffd9b8':e<3.4?VER[x<X?2:1]:DARK[1]}),1);for(const s of[-1,1])S.part(K.box(X+s*35-2,G-39,5,5,GOLD),1);S.blob([[X,G-49,3,3,GOLD]],1);
    // the first sun and gold clouds behind the sheep
    S.part(scan(X-14,G-42,X+14,G-14,(x,y)=>{const d=hyp(x-X,y-G+27);return d<14&&y>top(x)+2?(d>12.8?'#ff9a6a':'#ee4a34'):null}));
    for(const[a,b,w]of[[-24,-20,8],[-19,-17,8],[25,-19,8],[20,-16,7],[-26,-30,5],[26,-30,5]])S.part(scan(X+a-w,G+b-3,X+a+w,G+b+2,(x,y)=>{const u=(x-X-a)/w,v=(y-G-b)/2.6;return u*u+v*v>1?null:v<-.2?'#ffe796':'#ecb43c'}));
    // the sheep: a cloud of curls, small dark legs, curly horns, very pleased
    const by=G-16;for(const a of[-6,-1,7,11])S.part([...fill(X+a,by+5,3,6,'#6a5a70'),...fill(X+a,by+10,3,2,'#2a2234')],1);
    S.blob([[X-4,by-7,6.4,5.6,WL],[X+3,by-9,6.6,5.4,WL],[X+10,by-6,6.2,5.8,WL],[X+13,by+1,5.4,5.6,WL,1],[X+7,by+4,6.4,4.6,WL,2],[X-2,by+4,7,4.6,WL,2],[X+4,by-2,8,7,WL,2]],1);
    for(const[a,b]of[[9,-4],[11,2],[3,4],[5,-9]])S.part([[X+a,by+b,WL[1]],[X+a+1,by+b-1,WL[1]],[X+a+2,by+b,WL[1]],[X+a+2,by+b+1,WL[0]],[X+a+1,by+b+1,WL[0]]]);
    {const nod=f===2?1:0,hx=X-13,hy=by-6+nod;S.blob([[hx,hy+1,8.4,8,['#d8a888','#f8d4b4','#ffecd8','#fff8ee']]],1);
      for(const q of[-1,1])S.blob([[hx+q*9,hy+4.6,3.4,2,['#d8a888','#f8d4b4','#ffecd8','#fff8ee']]],1);
      S.blob([[hx-5,hy-6,4,3.4,WL],[hx+5,hy-6,4,3.4,WL],[hx,hy-7.4,5,4,WL]],1);
      for(const q of[-1,1]){const x=hx+q*10,y=hy-2;S.part(scan(x-6,y-6,x+6,y+6,(p,o)=>{const dx=(p-x)*q,dy=o-y,r=hyp(dx,dy),k=mod(Math.atan2(dy,dx)/(2*PI)+.5,1);return r>5.4?null:abs(r-1.6-k*3)<.55?GOLD[0]:GOLD[dx*q+dy<-1.6?3:dx*q+dy<3?2:1]}),1)}
      const shut=f===3;S.part([...(shut?[[-5,1],[-4,2],[-3,2],[-2,1],[2,1],[3,2],[4,2],[5,1]]:[[-4,0],[-3,0],[-4,1],[-3,1],[-4,2],[-3,2],[3,0],[4,0],[3,1],[4,1],[3,2],[4,2]]).map(([a,b])=>[hx+a,hy+b,INK]),...(shut?[]:[[hx-4,hy,'#ffffff'],[hx+3,hy,'#ffffff']]),...fill(hx-1,hy+3,3,1,'#e8607c'),[hx,hy+4,'#c04864'],[hx-1,hy+5,'#8a4a4a'],[hx-2,hy+5,'#8a4a4a'],[hx+1,hy+5,'#8a4a4a'],[hx+2,hy+5,'#8a4a4a'],...fill(hx-7,hy+3,2,2,'#ffa4a4'),...fill(hx+6,hy+3,2,2,'#ffa4a4')]);
      S.part([[-5,9],[-4,9],[-3,10],[-2,10],[2,10],[3,10],[4,9],[5,9]].map(([a,b])=>[hx+a,hy+b,VER[2]]),1).blob([[hx,hy+10,2.2,2,GOLD]],1).part([[hx,hy+11,INK]])}
    // the year in ink, a red seal, plum blossoms
    for(const[t,y]of[['20',-24],['27',-17]])text(S,t,X+22,G+y,'#3a2430');S.part(fill(X+23,G-10,5,5,VER[1])).part([[X+24,G-9,'#ffe4cc'],[X+26,G-9,'#ffe4cc'],[X+25,G-8,'#ffe4cc'],[X+24,G-7,'#ffe4cc'],[X+26,G-7,'#ffe4cc']]);
    for(const[a,b]of[[-29,-9],[-23,-7],[-27,-15],[30,-26]])S.part([[X+a,G+b-1,'#ff8fb0'],[X+a-1,G+b,'#ff8fb0'],[X+a+1,G+b,'#ff8fb0'],[X+a,G+b+1,'#e8607c'],[X+a,G+b,'#fff0a0'],[X+a-1,G+b-1,'#ffc4d4'],[X+a+1,G+b+1,'#e8607c']]);
    // tassels swinging at the ends of the roof
    const w=[0,1,0,-1][f];for(const q of[-1,1]){const x=X+q*35;S.limb([x,G-34],[x+w*.4,G-29],1.6,1.6,VER,1).blob([[x+w*.5,G-28,2,2,GOLD]],1);for(let i=-1;i<=1;i++)S.part(line([x+w*.5+i,G-26],[x+w+i*1.6,G-19],VER[1+((i+3)%3)]),1)}
  }];

  // ---- ice palace: a window with an evening of snow behind it
  FR.snowwindow=6;TOY.snowwindow='frost';GL.snowwindow={c:'#bcd8ff',y:36,r:40};
  A.snowwindow=[78,70,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,IC=['#7a92c4','#b8ccec','#e6f0ff','#ffffff'],LI=['#7a62b4','#a48ade','#cdbaf8','#eee4ff'],PN=['#1c3a5a','#2c5a78','#4a8a9c','#d8f0fa'],SN=['#a8bce8','#d4e2fa','#ffffff','#ffffff'],L=X-26,T=G-55,w=52,h=43;
    // outside: a lilac dusk, a moon, hills, a cottage with its lamp lit
    S.part(scan(L,T,L+w-1,T+h-1,(x,y)=>{const j=(y-T)/h,k=j*4.4+((x+y)&1)*.35;const d=hyp(x-L-41,y-T-9);if(d<5)return hyp(x-L-39,y-T-8)<4.6&&0?null:'#fffbe0';if(d<7.4)return'#8f86d0';return['#3a3a86','#4c4c9e','#6a64b6','#8f82cc','#bca4e0'][Math.min(4,F(k))]}));
    S.part(scan(L,T,L+w-1,T+h-1,(x,y)=>{const u=x-L,e=T+26+sin(u*.12+1)*3;return y<e?null:y<e+1.4?'#e8f0ff':'#b4c0ea'}));
    for(const[a,b,k]of[[5,30,1.1],[12,31,.8],[46,31,1.1],[38,29,.7]])for(let i=0;i<4;i++){const y=T+b-i*4*k,r=(6.4-i*1.4)*k;S.part(poly([[L+a-r,y],[L+a,y-6*k],[L+a+r,y]],(x,q)=>x<L||x>=L+w?null:q<y-3.4*k&&x<L+a+1?PN[3]:x<L+a?PN[2]:PN[1]).filter(p=>p[2]))}
    S.part(fill(L+27,T+23,9,7,'#7a4a5a')).part(poly([[L+25,T+24],[L+31,T+17],[L+38,T+24]],()=>'#ffffff')).part(fill(L+30,T+25,3,3,'#ffd870')).part(fill(L+34,T+17,2,4,'#7a4a5a'));
    S.part(scan(L,T,L+w-1,T+h-1,(x,y)=>{const u=x-L,e=T+33+sin(u*.09+3)*2;return y<e?null:y<e+1.4?'#ffffff':rnd(x,y,4)>.94?'#ffffff':'#dbe6fb'}));
    // the snowman, who wears a red scarf and waves a stick
    {const x=L+18,y=T+42,wv=f<3?0:2;S.limb([x+5,y-11],[x+12,y-16-wv],1.4,1.2,['#4a2e28','#6e4636','#946450','#b88468']).limb([x-5,y-11],[x-11,y-8],1.4,1.2,['#4a2e28','#6e4636','#946450','#b88468']);
      S.blob([[x,y-5,8,6.6,SN]],1).blob([[x,y-13.4,5.8,5,SN]],1);S.blob([[x,y-20.4,5,4.6,SN]],1);S.part([...fill(x-5,y-17,10,2,'#e2445a'),...fill(x+2,y-16,2,5,'#c03048'),[x-2,y-21,INK],[x+2,y-21,INK],[x,y-20,'#ff9a3c'],[x-1,y-20,'#ff9a3c'],[x-2,y-20,'#ff9a3c'],[x-3,y-20,'#ff9a3c'],[x-1,y-18,INK],[x+1,y-18,INK],[x,y-12,INK],[x,y-9,INK],[x,y-5,INK]]);S.part([...fill(x-5,y-25,11,1,'#3a3466'),...fill(x-3,y-30,7,5,'#4a4486'),...fill(x-3,y-27,7,1,'#e2445a'),...fill(x-3,y-30,1,3,'#7a74c0')],1)}
    // snow, near and far
    for(let i=0;i<22;i++){const near=i%3===0,y=mod(rnd(i,1,9)*h+f/6*h*(near?1:.5)*(near?1:2)*.5*2,h),x=mod(rnd(i,2,9)*w+sin(f/6*2*PI+i)*1.4,w-1);const px=F(L+x),py=F(T+y);S.part(near&&y<h-1?[[px,py,'#ffffff'],[px+1,py,'#ffffff'],[px,py+1,'#ffffff'],[px+1,py+1,'#e4eeff']]:[[px,py,'#ffffff']])}
    // the frame and its bars, frost in the corners of the panes
    S.part([...fill(L-5,T-5,w+10,5,IC[2]),...fill(L-5,T-5,w+10,1,IC[3]),...fill(L-5,T-1,w+10,1,IC[0]),...fill(L-5,T,5,h,IC[2]),...fill(L-5,T,1,h,IC[3]),...fill(L-1,T,1,h,IC[1]),...fill(L+w,T,5,h,IC[1]),...fill(L+w+4,T,1,h,IC[0])],1);
    S.part([...fill(X-1,T,3,h,IC[2]),...fill(X-1,T,1,h,IC[3]),...fill(X+1,T,1,h,IC[1])],1);
    const fr=[];for(const[a,b,sx,sy]of[[L,T,1,1],[L+w-1,T,-1,1],[L,T+h-1,1,-1],[L+w-1,T+h-1,-1,-1]])for(let i=0;i<8;i++)for(let j=0;j<8-i;j++)if(i+j<4||(i+j<7&&(i*j)%3===0&&rnd(i,j,a)>.3))fr.push([a+i*sx,b+j*sy,i+j<3?'#ffffff':'#d4e8ff']);S.part(fr);
    // lilac curtains tied back with silver
    for(const q of[-1,1])S.part(scan(X+q*32-9,T-6,X+q*32+9,T+h+3,(x,y)=>{const j=(y-T+6)/(h+9),u=(x-X)*q,e=j<.62?21+sin(j/.62*PI/2)*8.6:29.6-sin((j-.62)/.38*PI/2)*3.4,o=j<.62?35-j*1.6:34+(j-.62)*4;if(u<e||u>o)return null;const t=(u-e)/(o-e),k=sin(t*13+j*2);return LI[(q<0?1:0)+(k>.4?2:k>-.4?1:0)]}),1).blob([[X+q*32,T+24,4,2,['#6a7090','#a0a8c8','#d6dcf0','#ffffff']]],1);
    // the rail, the sill under snow, icicles
    S.part(box(X-34,T-9,69,4,['#6a7090','#a0a8c8','#d6dcf0','#ffffff']),1);for(const q of[-1,1])S.blob([[X+q*34,T-7,3,3,['#6a7090','#a0a8c8','#d6dcf0','#ffffff']]],1);
    S.part(scan(L-8,T+h-3,L+w+7,T+h+5,(x,y)=>{const e=T+h-1+sin(x*.35)*1.2;return y<e?null:y<e+2.6?'#ffffff':y<T+h+3?SN[1]:SN[0]}),1);
    for(const[a,l]of[[-30,5],[-24,8],[-19,4],[-9,6],[1,4],[8,7],[17,5],[23,8],[29,5]])if(T+h+5+l<=G+1)S.shard(X+a,T+h+4,l,3.4,90,['#6a9ade','#a4d0f6','#d4eefe','#ffffff'],1);
  }];

  // ---- music stage: three gold discs, for a million of something
  FR.goldrecord=6;TOY.goldrecord='music';GL.goldrecord={c:'#ffe08a',y:28,r:38};
  A.goldrecord=[80,58,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,disc=(x,y,w,h,r,c,ph,lab)=>{const L=x-w/2,T=y-h/2;
      // a black frame with a violet edge, a deep velvet mount, a spotlight over it
      S.part(box(L,T,w,h,['#0c0a16','#1c1a2e','#2e2b48','#6a6494']),1).part(scan(L+2,T+2,L+w-3,T+h-3,(p,q)=>p===L+2||q===T+2?'#0c0818':p===L+w-3||q===T+h-3?c[2]:hyp(p-x,(q-T)*.8)<r*1.1&&((p+q)&1)?c[1]:c[0]));
      const cy=T+r+5;S.part(scan(x-r-1,cy-r-1,x+r+1,cy+r+1,(p,q)=>{const dx=p-x+.5,dy=q-cy+.5,d=hyp(dx,dy);if(d>r)return null;if(d<1)return'#1c1a2e';if(d<r*.36)return dx+dy<0?lab[1]:lab[0];if(d<r*.36+1)return GOLD[0];const a=Math.atan2(dy,dx)-ph,g=Math.pow(abs(cos(a)),14),ring=R(d)%2,l=g*1.7+(ring?.2:0)+(-(dx+dy)/r)*.42+.25;return l>1.35?'#ffffff':l>.75?GOLD[3]:l>.2?GOLD[2]:l>-.25?GOLD[1]:GOLD[0]}),1);
      S.part(box(x-6,T+h-8,12,4,BRASS),1).part(line([x-4,T+h-6],[x+3,T+h-6],'#6a3f12'))};
    const VI=['#34185e','#4c2488','#8c5ae0'],MG=['#5a1050','#7c1a70','#ff6ae0'],BL=['#14246a','#1e389a','#5aa0ff'],p=-PI*.75+f/6*PI;
    disc(X-25,G-23,24,33,9,BL,p+.5,['#e02c8c','#ff7ac4']);disc(X+25,G-23,24,33,9,MG,p+1.2,['#1c7ad0','#6ac8ff']);disc(X,G-27,32,46,13,VI,p,['#7a2cd0','#b87aff']);
    // a star over the best one
    S.part(star(X,G-49,5.4,(x,y)=>x+y<X+G-51?'#fff6c4':'#ffcb42'),1);
    [[-29,-33],[4,-39],[21,-30],[-8,-20]].forEach(([a,b],i)=>{const q=mod(f+i*2+(i>2?1:0),6);if(q<3)twinkle(S,X+a,G+b,'#ffffff',[1,3,1][q])});
  }];

  // ---- fairy forest: somebody lives here, and is wondering whether it is safe to come out
  FR.fairydoor=6;TOY.fairydoor='sparkle';HOME_MORE.pace.fairydoor=8;GL.fairydoor={c:['#e8ff9a','#ffe08a'],y:30,r:34};
  A.fairydoor=[70,70,(S,X,G,room,K)=>{
    const f=K.f,BK=['#3e2a2c','#64453c','#8e6850','#c09a74'],MOSS=['#2c5a30','#4a8a3c','#7cbc4a','#c4ea7a'],DR=['#5a2c74','#8a4cac','#b87cdc','#e4bcff'],open=[0,0,.16,.42,.5,.2][f],cx=X-1,cy=G-27,r=16;
    // a slice of the trunk: bark in long folds, roots, a broken branch
    S.part(scan(X-32,G-67,X+32,G,(x,y)=>{const j=(y-G)/66+1,w=(j<.12?20+j*40:24.6-sin((j-.12)*PI*.9)*3)+(j>.78?Math.pow((j-.78)/.22,2)*8:0),u=(x-X)/w,top=G-64+abs(sin((x-X)*.55))*4+abs(x-X)*.12;if(abs(u)>1||y<top)return null;
      const k=sin(u*9+sin(y*.09+u*3)*1.3),ring=hyp((x-X+15)/1.3,y-G+56);if(ring<4.6)return ring<1.4?BK[0]:R(ring)%2?BK[1]:BK[3];const l=-u*.75+k*.55+(rnd(x,y>>2,3)-.5)*.35;return BK[k<-.86?0:l>.62?3:l>.02?2:l>-.62?1:0]}),1);
    // round frame of stones, warm light behind the door
    for(let i=0;i<16;i++){const a=i/16*2*PI+.2;S.blob([[cx+cos(a)*(r+2),cy+sin(a)*(r+2),3.8,3.4,['#5a6484','#8890b0','#b8c0dc','#eef2ff']]],1)}
    S.part(scan(cx-r,cy-r,cx+r,cy+r,(x,y)=>{const d=hyp(x-cx,y-cy);return d>r?null:x>cx+r*(1-open*2)-3?(d<r-2?'#fffbd0':'#ffe07a'):'#ffcf5a'}),1);
    // somebody small in the gap: two eyes and the tip of a wing
    if(f===3||f===4){const x=cx+r*(1-open)+2-(f===4?1:0);S.blob([[x+1,cy+2,4,4.4,['#e8a878','#ffd0a4','#ffe8d0','#ffffff']],[x+1,cy-1.4,4.4,3,['#5a9a2c','#8ccc4a','#c0f07a','#eaffc0']]]);S.part([[x-1,cy+2,INK],[x-1,cy+3,INK],[x+2,cy+2,INK],[x+2,cy+3,INK],[x-2,cy+4,'#ff9aa8'],[x+3,cy+4,'#ff9aa8'],[x+1,cy+5,'#c05a5a']].filter(([a,b])=>hyp(a-cx,b-cy)<r-1))}
    // the door: planks bent to the circle, hinged on the left, iron straps, a round window
    const W=r*2*(1-open);S.part(scan(cx-r,cy-r,cx+r,cy+r,(x,y)=>{const t=(x-cx+r)/W;if(t>1)return null;const u=t*2-1,v=(y-cy)/(r-.6);if(u*u+v*v>1)return null;if(u*u+v*v>.86)return DR[u+v<-.3?3:u+v<.6?1:0];const p=mod(t*5,1);if(p<.12)return DR[0];return DR[(abs(v)-.5)**2<.004?0:u<-.3&&v<.2?3-(p>.5):u<.4?2:1]}),1);
    for(const v of[-.5,.5])S.part(scan(cx-r+1,cy+v*r-1,cx-r+W*.62,cy+v*r+1,(x,y)=>{const u=(x-cx+r)/W*2-1;return u*u+((y-cy)/r)**2>.92?null:['#6a7090','#d6dcf0','#4b4f6e'][R(y-cy-v*r)+1]||'#6a7090'}),1);
    S.part(scan(cx-r,cy-8,cx+r,cy+4,(x,y)=>{const u=((x-cx+r)/W-.5)*W,v=y-cy+2,q=5*(1-open),d=(u/q)**2+(v/5)**2;return d>1?null:d>.6?BRASS[u+v<0?3:1]:abs(u)<.6||abs(v)<.6?BRASS[1]:u+v<-1?'#ffffff':'#ffe88a'}),1);S.blob([[cx-r+W*.84,cy+3,1.8,1.8,BRASS]],1);
    // step, a letterbox leaf, moss, toadstools
    S.part(scan(cx-15,cy+r-1,cx+15,cy+r+5,(x,y)=>{const u=(x-cx)/15;return abs(u)>1-(y>cy+r+3?.08:0)?null:y<cy+r+1?'#eef2ff':mod(x+(y>cy+r+2?4:0),9)===0?'#5a6484':y<cy+r+3?'#b8c0dc':'#8890b0'}),1);
    leafy(S,[[X-25,G-4,7,4.4,MOSS],[X+25,G-3,7,4,MOSS],[X-18,G-1.6,5,2.4,MOSS],[X+17,G-1.6,5,2.4,MOSS]]);leafy(S,[[X+16,G-59,7,4,MOSS],[X+21,G-54,4,5,MOSS],[X+9,G-62,5,3,MOSS]]);
    const shroom=(x,y,k)=>{S.limb([x,y],[x,y-6*k],2.8*k,2.2*k,['#c8b890','#f0e4c4','#fffbe8','#ffffff'],1);S.part(scan(x-6*k,y-12*k,x+6*k,y-5*k,(p,q)=>{const u=(p-x)/(5.6*k),v=(q-y+5.4*k)/(5.8*k);return v>0||u*u+v*v>1?null:(u+.3)**2*4+(v+.5)**2*6<.3||(u-.55)**2*7+(v+.3)**2*7<.3?'#ffffff':RED[u<-.3&&v<-.3?3:u<.35?2:1]}),1)};shroom(X+25,G-5,1);shroom(X+30,G-2,.7);
    for(const[a,b,c]of[[-27,-9,'#ffb8d0'],[-22,-7,'#e4bcff'],[13,-61,'#ffb8d0'],[20,-57,'#e4bcff']])S.part([[X+a,G+b-1,c],[X+a-1,G+b,c],[X+a+1,G+b,c],[X+a,G+b+1,c],[X+a,G+b,'#fff2a0']],1);
    // the lantern on its hook
    const sw=[0,1,1,0,-1,-1][f];tube(S,[[X+14,G-50],[X+20,G-54],[X+25,G-51],[X+25,G-47]],1.4,['#2e2848','#514a74','#7d84a8','#b4bcd8']);
    {const x=X+25+sw,y=G-41;S.part(scan(x-4,y-6,x+4,y+6,(p,q)=>{const j=q-y,u=p-x;if(j<-3)return abs(u)>j+7.2?null:DARK[u<0?3:2];if(j>4)return abs(u)>4?null:DARK[u<0?3:1];return abs(u)>3.6?null:abs(u)>2.6?DARK[2]:hyp(u,j-1)<1.8?'#ffffff':'#ffe066'}),1)}
    // sparks that slip out
    if(open>.1){const o=[];for(let i=0;i<5;i++){const q=mod(i*.37+f*.21,1);o.push([cx+r-2+q*10,cy+8-i*5-q*5,i%2?'#ffffff':'#f0ff9a'])}air(S,o,1)}
  }];

  // ---- sky railway: the next three trains, on a board of little flaps
  FR.departures=6;TOY.departures='tap';
  A.departures=[80,70,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,NV=['#0c1230','#182250','#263878','#4a62ac'],CR='#fff4d4',L=X-35,T=G-55;
    // hung from two brass rods, with a winged clock between
    for(const q of[-1,1])S.limb([X+q*27,T+2],[X+q*27,G-64],2,2,BRASS,1);
    S.part(box(L-2,T,74,55,NV),1).part([...fill(L-2,T,74,2,BRASS[2]),...fill(L-2,T,74,1,BRASS[3]),...fill(L-2,T+52,74,2,BRASS[1]),...fill(L-2,T+52,74,1,BRASS[2])]);for(const[a,b]of[[-2,0],[70,0],[-2,51],[70,51]])S.part(box(L+a-1,T+b-1,4,4,BRASS),1);
    text(S,'NEXT',L+14,T+5,'#8cd0f0');text(S,'TRAINS',L+32,T+5,'#8cd0f0');
    // a cell: two flaps, the top one catching the light; when it turns it is seen edge on
    const W4={T:['XXXX','.XX.','.XX.','.XX.','.XX.'],O:['.XX.','X..X','X..X','X..X','.XX.'],K:['X..X','X.X.','XX..','X.X.','X..X'],Y:['X..X','X..X','.XX.','.XX.','.XX.'],S:['.XXX','X...','.XX.','...X','XXX.'],A:['.XX.','X..X','XXXX','X..X','X..X'],R:['XXX.','X..X','XXX.','X.X.','X..X'],M:['X...X','XX.XX','X.X.X','X...X','X...X'],N:['X..X','XX.X','X.XX','X..X','X..X'],E:['XXXX','X...','XXX.','X...','XXXX'],L:['X...','X...','X...','X...','XXXX'],H:['X..X','X..X','XXXX','X..X','X..X']};
    const cell=(x,y,ch,col,turn,w=5,font=ABC)=>{S.part(scan(x,y,x+w-1,y+8,(p,q)=>{const j=q-y;return j===4?'#05070f':j<4?(j===0?'#4a4e66':'#2c3046'):'#1f2234'}));if(ch!==' ')S.map(font[ch],{X:col},x+(font[ch][0].length>4?0:1),y+2);
      if(turn===1)S.part([...fill(x,y+3,w,1,'#c8d0ec'),...fill(x,y+4,w,1,'#8890b4'),...fill(x,y+5,w,3,'#2c3046')]);else if(turn===2)S.part([...fill(x,y+5,w,1,'#8890b4'),...fill(x,y+6,w,1,'#4a4e66')])};
    const rows=[['810','TOKYO','1','#8cff9a'],['845','STAR ','2','#ffd95e'],['920','MOON ','3','#ff8a7a']],MIX='EHKLANRTOS';
    rows.forEach(([t,n,p,c],i)=>{const y=T+13+i*11,turning=i===1&&f>2||i===2&&f===5;S.part(fill(L,y-1,70,11,'#0a0f28'));
      cell(L+2,y,t[0],'#ffd95e',0);S.part([[L+8,y+3,'#ffd95e'],[L+8,y+5,'#ffd95e']]);cell(L+10,y,t[1],'#ffd95e',0);cell(L+16,y,t[2],'#ffd95e',0);
      [...n].forEach((q,k)=>{const st=turning?(f+k)%3:0,rolled=turning&&(f-3)<2-(k<2?1:0);cell(L+22+k*7,y,rolled?MIX[(f*3+k*5+i)%10]:q,CR,st,6,W4)});
      cell(L+58,y,p,'#8cd0f0',i===2&&f===4?1:0);const lit=i===0?f%2===0:i===1;S.part(scan(L+64,y+2,L+68,y+6,(a,b)=>hyp(a-L-66,b-y-4)<2.5?(lit?(a+b<L+69+y?'#ffffff':c):'#3a4060'):null))});
    // a small engine in brass running along the bottom, a wing on each side of the top
    {const x=L+38-f*7,y=T+52;S.part([...fill(x,y-3,7,3,BRASS[2]),...fill(x+7,y-4,4,4,BRASS[1]),...fill(x+7,y-5,4,1,BRASS[3]),[x+1,y-4,BRASS[2]],[x+1,y-5,BRASS[3]],...fill(x+12,y-3,6,3,RED[2]),...fill(x+19,y-3,6,3,'#4ea4d4'),[x+13,y-2,CR],[x+15,y-2,CR],[x+20,y-2,CR],[x+22,y-2,CR],[x+11,y-1,BRASS[1]],[x+18,y-1,BRASS[1]]])}
    for(const q of[-1,1])for(let i=0;i<3;i++)S.shard(X+q*5,T-3,14-i*3,4,q<0?186+i*17:-6-i*17,['#b08a5c','#dcbc8c','#fff1d0','#ffffff'],1);
    S.part(scan(X-6,T-9,X+6,T+3,(x,y)=>{const v=y-T+3,d=hyp(x-X,v);return d>5.6?null:d>4.2?BRASS[x-X+v<0?3:1]:x===X&&v<=0&&v>-4?INK:v===0&&x>=X&&x<X+3?RED[1]:'#fffbe8'}),1);
  }];

  // ---- sun palace: a sun that tells the time, its rays going slowly round
  FR.sunclock=6;TOY.sunclock='gold';GL.sunclock={c:'#ffe28a',y:34,r:44};
  A.sunclock=[74,74,(S,X,G,room,K)=>{
    const f=K.f,cy=G-34,TQ=['#0f5a62','#1c9496','#4cd0c4','#c0fff0'],CRI=['#6e0f2c','#a41a3c','#d83a56','#ff9c98'],a0=f/6*PI/6;
    // two rings of rays: long gold ones that turn, wavy red ones that stay
    for(let i=0;i<12;i++){const a=i/12*2*PI+PI/12,l=-(cos(a)+sin(a));S.part(scan(X-34,cy-34,X+34,cy+34,(x,y)=>{const dx=x-X,dy=y-cy,t=dx*cos(a)+dy*sin(a),d=-dx*sin(a)+dy*cos(a)-sin(t*.42)*1.5;return t<16||t>30||abs(d)>(30-t)*.24+.3?null:CRI[d*(l>0?1:-1)>0?1:2]}),1)}
    for(let i=0;i<12;i++){const a=i/12*2*PI+a0;S.part(scan(X-36,cy-36,X+36,cy+36,(x,y)=>{const dx=x-X,dy=y-cy,t=dx*cos(a)+dy*sin(a),d=-dx*sin(a)+dy*cos(a),L=i%2?29:33.6;if(t<16||t>L||abs(d)>(L-t)*.28+.2)return null;const n=d<0?[sin(a),-cos(a)]:[-sin(a),cos(a)],l=-n[0]*.7-n[1]*.8;return abs(d)<.5?GOLD[3]:l>.3?GOLD[3]:l>-.3?GOLD[2]:GOLD[1]}),1)}
    // the ring: gold, set with turquoise at the quarters, crimson enamel with twelve marks
    S.part(scan(X-23,cy-23,X+23,cy+23,(x,y)=>{const dx=x-X,dy=y-cy,d=hyp(dx,dy),l=-(dx*.6+dy*.8)/(d||1);if(d>21.4)return null;if(d>18.6)return GOLD[d>20.6?(l>0?2:0):l>.4?3:l>-.35?2:1];if(d>17.8)return GOLD[0];if(d>12.6){const a=mod(Math.atan2(dy,dx)/(2*PI)*12+.5,1)-.5;return abs(a)<.11&&d>13.6&&d<17?'#fff2a8':CRI[l>.3?2:1]}if(d>11.6)return GOLD[l>0?1:3];return null}),1);
    for(let i=0;i<4;i++){const a=i*PI/2;S.blob([[X+cos(a)*20,cy+sin(a)*20,2.8,2.8,TQ]],1)}
    // the face in the middle, half asleep and pleased about it
    S.part(scan(X-12,cy-12,X+12,cy+12,(x,y)=>{const dx=x-X,dy=y-cy,d=hyp(dx,dy);if(d>11.5)return null;const l=-(dx*.55+dy*.75)/11.5+(d<9?.12:0);return l>.5?'#fff8cc':l>.05?'#ffe27a':l>-.45?'#ffc83e':'#eda42a'}));
    const bl=f===5;S.part([...[-1,1].flatMap(q=>bl?[[q*5-1,-4],[q*5,-4],[q*5+1,-4]]:[[q*5-1,-4],[q*5,-5],[q*5+1,-4],[q*5-2,-3],[q*5+2,-3]]).map(([a,b])=>[X+a,cy+b,'#6a2c1c']),...fill(X-8,cy-1,3,2,'#ff9a6a'),...fill(X+6,cy+3,3,2,'#ff9a6a'),...[[-5,4],[-4,5],[-3,6],[-2,7],[-1,7],[0,7],[1,7],[2,7],[3,6],[4,5],[5,4]].map(([a,b])=>[X+a,cy+b,'#a8401c'])]);
    // three o'clock, which is when the snacks come
    S.part([...fill(X-1,cy-14,2,14,'#ffffff'),...fill(X,cy-14,1,14,'#dfe4f4'),[X-1,cy-16,'#ffffff'],[X-1,cy-15,'#ffffff'],[X,cy-15,'#dfe4f4'],[X-2,cy-13,'#ffffff'],[X+1,cy-13,'#dfe4f4'],[X-2,cy-12,'#ffffff'],[X+1,cy-12,'#dfe4f4']],1).part([...fill(X,cy-1,12,2,'#ffffff'),...fill(X,cy,12,1,'#dfe4f4'),[X+12,cy-1,'#ffffff'],[X+12,cy,'#dfe4f4'],[X+13,cy-1,'#ffffff'],[X+10,cy-2,'#ffffff'],[X+10,cy+1,'#dfe4f4'],[X+11,cy-2,'#ffffff'],[X+11,cy+1,'#dfe4f4']],1);S.blob([[X-.5,cy-.5,2.6,2.6,TQ]],1);
    [[-14,-15,0],[12,-17,3],[16,12,1],[-17,9,4]].forEach(([a,b,k])=>{const q=mod(f+k,6);if(q<3)twinkle(S,X+a,cy+b,'#ffffff',[1,2,1][q])});
  }];
}
