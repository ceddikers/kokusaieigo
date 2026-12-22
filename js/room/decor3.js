'use strict';
// room pieces, the ten worlds (see js/room-more.js): decorations
// (chocofountain, ghostorgan, trexbones, pinball, mochiset, iceswan, speakers, wishingwell, suitcases, treasurepile)
{
  const A=HOME_MORE.art,FR=HOME_MORE.frames,GL=HOME_MORE.glow,TOY=HOME_MORE.toy,PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.round,F=Math.floor,abs=Math.abs,sqrt=Math.sqrt;
  const{fill,scan,poly,twinkle,star,heart}=HOME_MORE.deco,{air,tube,flame,steam,leafy,rnd}=HOME_MORE.tools;
  const RED=['#7a1f34','#c02f3e','#ee5a52','#ffa48c'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],BRASS=['#8a5516','#c98a22','#f2bf45','#ffeaa0'],GOLD=['#9a5a12','#d6951f','#ffcb42','#fff2a8'],
    PINK=['#a8486a','#e07c9c','#f8b0c4','#ffdfe8'],MINT=['#2f8a74','#5cbc9c','#98e2c2','#dcfaea'],CREAM=['#c8a57e','#ecd3ae','#fff1d8','#ffffff'],BONE=['#7d6248','#bd9c70','#ead4a4','#fffbe4'],
    CHOC=['#2e1410','#54261a','#874526','#c07a48'],PURP=['#22123a','#3c2262','#5e3a92','#9068c8'],WAX=['#b9ac8c','#e6dcbc','#fbf5de','#ffffff'],GHOST=['#8fa8cc','#c4d8f0','#eef7ff','#ffffff'],
    INK='#1d1730',DARK=['#0f0c1a','#1c1830','#2e2848','#514a74'],SKY=['#2a62a8','#4a90d8','#86c2f6','#d4ecff'],LEAF=['#1d5240','#2f7f50','#55b066','#a2e394'],YOLK=['#c47a10','#f2ac1e','#ffd23f','#fff0a0'];
  const mod=(a,b)=>((a%b)+b)%b;
  const line=(a,b,c)=>{const n=Math.ceil(Math.max(abs(b[0]-a[0]),abs(b[1]-a[1])))||1;return Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,c])};
  HOME_MORE.deco.line=line;HOME_MORE.deco.mod=mod;
  // figures three wide and five high (the pinball, js/room/wallart3.js and small.js)
  HOME_MORE.deco.digits={0:['XXX','X.X','X.X','X.X','XXX'],1:['.X.','XX.','.X.','.X.','XXX'],2:['XXX','..X','XXX','X..','XXX'],3:['XXX','..X','.XX','..X','XXX'],4:['X.X','X.X','XXX','..X','..X'],5:['XXX','X..','XXX','..X','XXX'],6:['XXX','X..','XXX','X.X','XXX'],7:['XXX','..X','.X.','.X.','.X.'],8:['XXX','X.X','XXX','X.X','XXX'],9:['XXX','X.X','XXX','..X','XXX']};

  // ---- sweets café: three tiers of running chocolate on a cloth with a scalloped edge, and things to dip in it
  FR.chocofountain=6;TOY.chocofountain='splash';
  A.chocofountain=[82,104,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,T=G-37;
    // the table: a pink cloth in folds, a cream top cloth with scallops and a row of dots
    S.part(scan(X-32,T,X+32,G,(x,y)=>{const t=(y-T)/(G-T),w=26+t*5+sin(y*.3)*.2,u=(x-X)/w;if(abs(u)>1)return null;const e=G-1.2+sin(u*13)*1.2;if(y>e)return null;const p=sin(u*15+u*u*2);return PINK[u<-.86?3:p>.45?3:p>-.35?2:p>-.85?1:0]}),1);
    S.part(scan(X-31,T-1,X+31,T+16,(x,y)=>{const u=(x-X)/28.5;if(abs(u)>1)return null;const e=8+abs(sin((x-X)*PI/9.5))*5,j=y-T;if(j>e)return null;if(j>e-1.3)return'#e9b7a2';if(abs(mod(x-X,9.5)-4.75)<1&&j>e-5.2&&j<e-3)return PINK[1];return CREAM[u<-.7?3:u<.5?2:1]}),1);
    S.part(scan(X-30,T-7,X+30,T+4,(x,y)=>{const d=((x-X)/29)**2+((y-T+1)/5)**2;return d>1?null:d>.86?'#ffffff':(x+y)%2&&x>X+6?'#f3dfc6':'#fff6e6'}),1);
    // the base: a mint foot and a wide steel basin
    S.part(scan(X-13,T-8,X+13,T,(x,y)=>{const w=8+(y-T+8)*.55,u=(x-X)/w;return abs(u)>1?null:MINT[u<-.6?3:u<.2?2:u<.7?1:0]}),1);
    S.part(scan(X-23,T-15,X+23,T-5,(x,y)=>{const u=(x-X)/23,j=y-T+15;if(abs(u)>1||j<0)return null;const e=sqrt(1-u*u);return j>2+e*7.5?null:j<3+e*2.6?STEEL[u<.2?3:2]:STEEL[u<-.5?3:u<.15?2:u<.65?1:0]}),1);
    // chocolate: a pool, and a sheet falling from the rim of each dish
    const pool=(y,rx,ry)=>S.part(scan(X-rx,y-ry,X+rx,y+ry,(a,b)=>{const u=(a-X)/rx,v=(b-y)/ry,d=u*u+v*v;if(d>1)return null;const w=sin((sqrt(d)*2.6-f/6)*2*PI);return d>.8&&v>0?CHOC[3]:w>.72?CHOC[3]:w>-.2?CHOC[2]:CHOC[1]}),1);
    const sheet=(y0,y1,rx,ry)=>S.part(scan(X-rx,y0,X+rx,y1+ry,(x,y)=>{const u=(x-X)/rx;if(abs(u)>1)return null;const e=ry*sqrt(1-u*u),top=y0+e,low=y1+e*.6+sin(x*1.3)*1.1;if(y<top-1||y>low)return null;
      const k=rnd(x,3,5),m=mod(y-f*2-F(k*12),12);if(k>.5&&m<6)return m<3?'#f3bd8a':CHOC[3];if(k<.2)return CHOC[0];return CHOC[u<-.62?2:u<-.3?3:u<.2?2:u<.72?1:0]}),1);
    const rim=(y,rx,ry)=>S.part(scan(X-rx,y-ry,X+rx,y+ry+2,(a,b)=>{const u=(a-X)/rx;if(abs(u)>1)return null;const e=ry*sqrt(1-u*u);return b<y-e||b>y+e+1.6?null:b>y+e-.2?CREAM[u<.3?2:1]:'#ffffff'}),1);
    pool(T-13,21,4);sheet(T-28,T-13,13.6,3);rim(T-28,15.6,3.8);pool(T-28,14.6,3.2);sheet(T-43,T-28,8.2,2);rim(T-43,10,2.8);pool(T-43,9,2.3);sheet(T-54,T-43,3.8,1.4);
    // the crown at the top, where it wells up
    S.blob([[X,T-54.5,5,2.8,CHOC]],1).blob([[X,T-57-[0,1,1,0,-1,-1][f]*.5,2.8,2.6,CHOC]]).part([[X-2,T-57,'#f3bd8a'],[X-1,T-58,'#f3bd8a'],[X-4,T-55,CHOC[3]]]);
    // drops jumping in the basin
    for(const s of[-1,1]){const q=(f+(s>0?3:0))%6;if(q<3)S.part([[X+s*16,T-15-[1,3,1][q],CHOC[2]],[X+s*12,T-15-[2,1,0][q],CHOC[3]]])}
    // a strawberry on a stick, half dipped
    S.limb([X-29,T-30],[X-16,T-18],1.6,1.6,['#a8794a','#d3a86c','#f0d09a','#fff0c8'],1);
    const berry=(x,y,a=0)=>{S.part(scan(x-4,y-4,x+4,y+5,(p,q)=>{const v=(q-y+4)/8.6,w=3.9*sqrt(Math.max(0,1-(v*1.05-.25)**2*1.5))*(v>.55?1-(v-.55)*1.15:1);return abs(p-x)>w||v<0?null:(p*2+q*3+a)%7===0?'#ffe2a0':RED[p<x-1.4&&v<.6?3:p<x+1.6?2:1]}),1).part([[x-2,y-4,LEAF[2]],[x-1,y-5,LEAF[3]],[x,y-4,LEAF[2]],[x+1,y-5,LEAF[2]],[x+2,y-4,LEAF[1]]],1)};
    S.blob([[X-18,T-21,4.2,4,RED]],1).part([[X-21,T-23,'#ffe2a0'],[X-19,T-24,'#ffe2a0'],[X-20,T-21,'#ffe2a0']]);S.blob([[X-15.5,T-18.5,3.6,3.2,CHOC]],1).part([[X-17,T-20,CHOC[3]]]);
    // a glass bowl of strawberries on the left, a jar of skewers on the right
    berry(X-24,T-6,1);berry(X-17,T-5,3);berry(X-21,T-10,2);S.part(scan(X-30,T-6,X-11,T+3,(x,y)=>{const u=(x-X+20.5)/9.5,j=y-T+6;return abs(u)>1||j>8*sqrt(1-u*u)+1?null:j<1?'#ffffff':j>7*sqrt(1-u*u)?'#9ccbe0':u<-.6?'#f2fdff':u>.7?'#b4dcec':null})).part([[X-26,T-3,'#ffffff'],[X-26,T-2,'#ffffff'],[X-25,T-1,'#ffffff']]);
    const jx=X+22;for(const[a,h,c]of[[-6,21,'m'],[0,27,'b'],[6,20,'g']]){const x=jx+a,y=T-h;S.limb([jx+a*.3,T-3],[x,y],1.4,1.4,['#a8794a','#d3a86c','#f0d09a','#fff0c8']);
      if(c==='b'){berry(x,y,2);S.part(box(x-3,y+6,7,5,CREAM),1)}else{const r=c==='m'?CREAM:MINT;S.part(box(x-3,y-3,7,5,r),1).part(box(x-3,y+3,7,4,c==='m'?PINK:CREAM),1);if(c==='g')S.part(fill(x-2,y,5,1,PINK[2]))}}
    S.part(scan(jx-6,T-9,jx+6,T+3,(x,y)=>{const u=(x-jx)/(5.6-(y-T+9)*.06);return abs(u)>1?null:y===T-9?'#ffffff':u<-.6?'#f2fdff':u>.6?'#9ccbe0':y>T+1?'#b4dcec':y>T-5?((x+y)%3?'#ffe9ef':'#ffd2dd'):null}),1).part(fill(jx-5,T-4,11,2,PINK[1])).part([[jx,T-5,PINK[1]],[jx-1,T-6,PINK[2]],[jx+1,T-6,PINK[2]],[jx-1,T-1,PINK[1]],[jx+1,T-1,PINK[1]]]);
  }];

  // ---- spooky mansion: a pipe organ that plays by itself
  FR.ghostorgan=6;TOY.ghostorgan='music';GL.ghostorgan={c:['#9affb0','#a8ffc8'],y:46,r:46};
  A.ghostorgan=[104,109,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,P=PURP,TIN=['#4a4a72','#7e82b4','#b8bfe4','#f2f5ff'],GREEN=['#1f8a4a','#4fd86a','#b4ff9a','#f8ffe0'],BR=['#7a4a16','#b87e24','#e6b445','#ffe796'];
    // the back of the case: two towers and a dip between, with a carved edge
    const top=x=>{const a=abs(x-X);return a>26?G-82-sqrt(Math.max(0,121-(a-37)**2))*.6:G-72-(1-(a/26)**2)*20};
    S.part(scan(X-47,G-104,X+47,G-40,(x,y)=>{if(abs(x-X)>46)return null;const t=top(x),e=y-t;return e<0?null:e<1.4?BR[x<X?3:2]:e<3?P[3]:e<4.4?BR[1]:x<X-44?P[3]:x>X+44?P[0]:e<9?P[2]:'#160b28'}),1);
    // pipes: each a tube with a lit side, a mouth and a pointed foot
    const pipe=(x,w,y0,y1)=>S.part(scan(x-w,y0-2,x+w,y1,(a,b)=>{const u=(a-x)/w;if(abs(u)>1)return null;const e=1.6*sqrt(1-u*u);if(b<y0-e)return null;if(b<y0+e*.8)return b<y0+e*.8-1?'#0e0820':TIN[3];const k=b-(y1-11);if(k>0&&abs(u)>1-(k-3)*.09)return null;if(k>-4&&k<0&&abs(u)<.72)return k>-2?'#160b28':TIN[0];if(k===0)return TIN[3];return TIN[u<-.5?3:u<.05?2:u<.6?1:0]}),1);
    for(const s of[-1,1])for(const[a,h]of[[44,70],[30.5,71],[37,80]])pipe(X+s*a,3.4,G-h,G-42);
    for(const[a,h]of[[-23,63],[23,63],[-16.5,70],[16.5,70],[-9.6,77],[9.6,77]])pipe(X+a,3,G-h,G-42);
    // a ghost has got into the biggest pipe and looks out
    {const up=[0,1,2,2,1,0][f],y=G-91-up,sw=[0,0,1,1,0,-1][f];S.part(scan(X-8,y-10,X+8,G-78,(a,b)=>{const k=b-y,w=k<0?7*sqrt(Math.max(0,1-(k/8)**2)):7-k*.28,u=(a-X-sw*(k<2?1:0))/w;return k<-8||abs(u)>1?null:GHOST[u<-.35&&k<3?3:u<.4?2:1]}),1);
      const e=X+1+sw;S.part([...fill(e-4,y-3,2,3,INK),...fill(e+2,y-3,2,3,INK),[e-4,y-3,'#ffffff'],[e+2,y-3,'#ffffff'],[e-5,y+1,'#f7a8c0'],[e-6,y+1,'#f7a8c0'],[e+4,y+1,'#f7a8c0'],[e+5,y+1,'#f7a8c0'],...fill(e-1,y,2,2+(f%3===0?1:0),'#5a3a6a')]);
      S.limb([X-7,y+4],[X-11,y+1-up%2],3,2.6,GHOST,1).limb([X+7,y+4],[X+11,y+1-(f>2?1:0)],3,2.6,GHOST,1)}
    pipe(X,4,G-82,G-42);
    // a bat with folded wings watches from each tower, and a moon in the middle rail
    for(const s of[-1,1]){const x=X+s*37,y=G-91;S.part([[-5,-1],[-4,-2],[-3,-3],[-2,-2],[-4,-1],[-3,-2],[-3,-1],[-3,0],[-4,0],[3,-3],[4,-2],[5,-1],[2,-2],[3,-2],[4,-1],[3,-1],[3,0],[4,0]].map(([a,b])=>[x+a,y+b,P[3]]),1).blob([[x,y-1,2.8,3.2,P]],1).part([[x-2,y-5,P[2]],[x+2,y-5,P[2]],[x-1,y-2,f===s+2?P[1]:'#ffd23f'],[x+1,y-2,f===s+2?P[1]:'#ffd23f']])}
    S.part(box(X-47,G-46,94,6,P),1).part(fill(X-46,G-45,92,1,BR[2]));S.blob([[X,G-43,4.6,4.6,BR]],1).part(scan(X-3,G-46,X+3,G-40,(x,y)=>Math.hypot(x-X,y-G+43)<3.1&&Math.hypot(x-X-1.6,y-G+44)>2.5?'#fff6c8':Math.hypot(x-X,y-G+43)<3.1?'#3c2262':null));
    // the console: panels, a music stand with a glowing page, two rows of keys with some going down alone
    S.part(box(X-42,G-40,84,37,P),1);for(const s of[-1,1]){S.part(box(X+s*32-8,G-35,16,28,P),1).part(box(X+s*32-6,G-33,12,24,['#3c2262','#2c184a','#2c184a','#160b28']));S.part(poly([[X+s*32,G-32],[X+s*32+5,G-21],[X+s*32,G-10],[X+s*32-5,G-21]],x=>x<X+s*32?BR[2]:BR[1])).part(poly([[X+s*32,G-28],[X+s*32+3,G-21],[X+s*32,G-14],[X+s*32-3,G-21]],()=>'#6fe07a')).part([[X+s*32-1,G-23,'#f0ffd8']])}
    S.part(fill(X-22,G-39,44,33,'#1a0d30')).part(box(X-13,G-40,26,8,['#c9b98c','#efe4bc','#fffbe0','#ffffff']),1);for(let r=0;r<2;r++){S.part(fill(X-11,G-38+r*3,22,1,'#b9a87c'));for(let i=0;i<5;i++)S.part([[X-10+i*5+r,G-39+r*3+(i%2),(i+f)%5===0?'#2fae5a':'#4a2a62']])}
    for(let r=0;r<2;r++){const y=G-30+r*8,w=19+r*2;S.part(box(X-w-1,y-1,w*2+2,8,BR),1);for(let i=0;i<w;i++){const x=X-w+i*2,on=(i*5+f*(r?7:4)+r*3)%19<1;S.part([...fill(x,y+(on?1:0),1,on?4:5,on?'#b4ff9a':'#fff8e4'),[x,y+(on?5:5),on?'#6a5a3a':'#cdbf9c'],...fill(x+1,y,1,6,i%7===2||i%7===6?'#e6dcc0':'#241636'),[x+1,y+4,'#fff8e4'],[x+1,y+5,'#cdbf9c']])}}
    for(let i=0;i<7;i++)S.part(fill(X-15+i*5-(0),G-11+(i===(f*3)%7?1:0),3,6,i%2?P[3]:BR[2]),1);
    S.part(box(X-45,G-5,90,5,P),1).part(fill(X-44,G-4,88,1,BR[1]));
    // candles with green flames on curled arms
    for(const s of[-1,1])for(const[a,b]of[[24,-44],[46,-36]]){const x=X+s*a-(a>40?s*3:0);S.part(fill(x-3,G+b+3,7,2,BR[2]),1).part(box(x-1,G+b-5,4,8,WAX),1).part([[x-1,G+b-1,WAX[3]],[x+2,G+b-2,WAX[0]]]);flame(S,x+.5,G+b-6,4.6,7,f,6,a+s,GREEN)}
    // notes in the air
    const o=[];for(let i=0;i<3;i++){const t=mod(f/6+i/3,1),x=X-24+i*24+sin(t*6+i*2)*3,y=G-62-t*32,c=t<.7?'#d8ffb8':'#7fd88a';if(i===1)continue;o.push([x,y,c],[x+1,y,c],[x,y+1,c],[x+1,y+1,c],[x+2,y,c],[x+2,y-1,c],[x+2,y-2,c],[x+2,y-3,c],[x+3,y-3,c],[x+4,y-2,c])}air(S,o);
  }];

  // ---- dinosaur jungle: the bones of a T. rex, still in a good temper
  FR.trexbones=6;TOY.trexbones='roar';
  A.trexbones=[110,104,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,B=BONE,b=G-15,nod=[0,0,1,1,0,0][f],open=[0,1,3,5,3,1][f],tl=[0,1,1,0,-1,-1][f];
    // the plinth: dark stone, a brass plate with a footprint, leaves at the corners
    S.part(scan(X-44,G-15,X+44,G,(x,y)=>{const w=y<G-11?42:39+(y>G-4?3:0);return abs(x-X)>w?null:y===G-15||y===G-4?'#9ad4b0':y===G-11?'#173a34':x<X-20?'#3f7f68':x<X+18?'#2f6a58':'#23524a'}),1);
    S.part(box(X-13,G-10,26,8,BRASS),1).part(scan(X-4,G-9,X+4,G-3,(x,y)=>{const u=x-X;return y>G-6&&abs(u)<2.6?'#6a3f12':(abs(u)<1||abs(abs(u)-3)<.8)&&y<=G-6?'#6a3f12':null})).part([[X-10,G-6,'#6a3f12'],[X-9,G-6,'#6a3f12'],[X-8,G-6,'#6a3f12'],[X+7,G-6,'#6a3f12'],[X+8,G-6,'#6a3f12'],[X+9,G-6,'#6a3f12']]);
    // a thin iron stand holds it up
    S.limb([X+3,b-1],[X+3,b-36],1.8,1.8,DARK,1);
    const bone=(a,c,w0,w1,q=B)=>{S.limb(a,c,w0,w1,q,1).blob([[a[0],a[1],w0*.72,w0*.66,q],[c[0],c[1],w1*.78,w1*.68,q]])};
    const FAR=['#5e4a3a','#8f7350','#bd9c70','#dcc290'];
    // far leg and far arm, in shadow
    bone([X+10,b-37],[X-2,b-24],4.4,3.6,FAR);bone([X-2,b-24],[X+4,b-10],3.4,3,FAR);bone([X+4,b-10],[X-2,b-2],2.8,2.4,FAR);for(const d of[-8,-4,0])S.limb([X-2,b-2],[X-2+d,b],2,1.4,FAR);
    // the tail: vertebrae getting smaller, with spines, swinging a little
    const tail=[];for(let i=0;i<13;i++){const t=i/12;tail.push([X+15+t*31,b-39-sin(t*2.6)*9-t*t*10-tl*t*2.4])}
    for(let i=12;i>=0;i--){const[x,y]=tail[i],r=3.4-i*.2;S.limb([x,y],[x-1,y-r-3+i*.18],1.6,1,B,1);if(i<8)S.limb([x,y],[x+1,y+r+2.4-i*.2],1.4,1,B);S.blob([[x,y,r,r*.9,B]],1)}
    // spine from hip to neck
    const sp=[];for(let i=0;i<=11;i++){const t=i/11;sp.push([X+13-t*32,b-41-sin(t*PI)*3.4-t*t*17+nod*t*t*.8])}
    // ribs hang from it, far ones dark, near ones light, joined at the breastbone
    for(const near of[0,1])for(let i=2;i<9;i++){const[x,y]=sp[i],q=near?B:FAR,l=[0,0,9,14,18,20,20,17,12][i],dx=near?0:2;tube(S,[[x+dx,y+1],[x+3.4+dx,y+l*.35],[x+2+dx,y+l*.72],[x-2.4+dx,y+l]],near?1.9:1.6,q)}
    S.limb([sp[3][0]-1,sp[3][1]+15],[sp[8][0]-2,sp[8][1]+15],1.8,2,B,1);
    for(let i=0;i<=11;i++){const[x,y]=sp[i];S.limb([x,y],[x+1.4,y-6+(i>8?1.4:0)],2,1.2,B,1);S.blob([[x,y,3.2,2.8,B]],1)}
    // hip, near leg with big claws
    S.blob([[X+13,b-39,7,5.4,B]],1).part(scan(X+10,b-41,X+15,b-37,(x,y)=>Math.hypot(x-X-12.5,y-b+38.6)<2?'#5e4a3a':null));
    bone([X+13,b-36],[X+3,b-21],6,5);bone([X+3,b-21],[X+14,b-10],4.8,3.6);bone([X+14,b-10],[X+9,b-3],3.4,3.2);for(const d of[-9,-4,1])S.limb([X+9,b-2],[X+9+d,b-1],2.8,1.8,B,1).part([[X+8+d,b-1,'#fffbe4']]);S.limb([X+10,b-2],[X+14,b-1],2,1.4,B);
    // the tiny arm, waving
    {const s=sp[9],w=[0,-1,-2,-2,-1,0][f];bone([s[0]+3,s[1]+11],[s[0]-3,s[1]+15],2.4,2);bone([s[0]-3,s[1]+15],[s[0]-7,s[1]+12+w],1.8,1.6);S.part([[s[0]-9,s[1]+11+w,B[3]],[s[0]-9,s[1]+13+w,B[2]],[s[0]-10,s[1]+10+w,B[3]]])}
    // the skull: a long snout, holes for eye and nose, teeth like bananas; the lower jaw drops
    const hx=sp[11][0]-3,hy=sp[11][1]-3+nod;
    {const j=open,P=[[hx+3,hy+7],[hx+4,hy+3],[hx-6,hy+7+j*.5],[hx-24,hy+7+j],[hx-25,hy+10+j],[hx-12,hy+12+j],[hx-2,hy+11+j*.6]];S.part(poly(P,(x,y)=>y>hy+10+j*.7?B[1]:B[2]),1);for(let i=0;i<6;i++){const x=R(hx-23+i*3.2),y=R(hy+6+j*(1-i*.09));S.part([[x,y,B[3]],[x,y-1,B[3]],[x+1,y,B[2]]])}}
    S.part(poly([[hx+5,hy-6],[hx+1,hy-11],[hx-7,hy-11.5],[hx-12,hy-8],[hx-22,hy-7],[hx-27,hy-3],[hx-27.4,hy+2],[hx-16,hy+3.6],[hx-6,hy+3.4],[hx,hy+6],[hx+6,hy+3]],(x,y)=>{const u=x-hx,v=y-hy;if((u+3.6)**2/6+(v+5.4)**2/7<1)return INK;if((u+10.5)**2/7+(v+3)**2/6<1)return'#4a3626';if((u+22)**2/3+(v+3.4)**2/2<1)return'#4a3626';if((u-2)**2/4+(v+2)**2/8<1)return'#4a3626';return v<-7.4+(u<-12?3:0)?B[3]:v>1?B[1]:u<-14&&v<-3?B[3]:B[2]}),1);
    S.part([[hx-5,hy-6,'#ffb347'],[hx-4,hy-6,'#ffb347'],[hx-4,hy-5,'#ff7a2e']]);
    for(let i=0;i<8;i++){const x=R(hx-26+i*3),l=[4,3,5,3,4,3,4,2][i];S.part([...fill(x,R(hy+3-(i<2?1:0)),2,1,B[3]),...fill(x,R(hy+4-(i<2?1:0)),2,l-2,'#fffef4'),[x,R(hy+1+l-(i<2?0:-0)),B[2]]],1)}
    // the rope in front
    for(const x of[X-41,X+41])S.part(box(x-3,G-3,7,3,BRASS),1).limb([x,G-3],[x,G-22],2.2,2.2,BRASS,1).blob([[x,G-23,2.8,2.8,BRASS]],1);
    tube(S,[[X-40,G-20],[X-28,G-15],[X-14,G-12.6],[X,G-12],[X+14,G-12.6],[X+28,G-15],[X+40,G-20]],2.6,RED);
    leafy(S,[[X-38,G-2,6,3,LEAF],[X-44,G-4,3,3,LEAF]]);S.shard(X-39,G-2,12,4,-60,LEAF,1).shard(X-41,G-2,11,4,-115,LEAF,1);S.shard(X+36,G-1,9,4,-70,LEAF,1).shard(X+38,G-1,9,4,-30,LEAF,1);
  }];

  // ---- retro game world: a pinball table; the ball never stops
  FR.pinball=6;TOY.pinball='coin';GL.pinball={c:['#ff9ad8','#8fe8ff','#fff09a'],y:66,r:44};
  A.pinball=[74,106,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,N=['#0c0c20','#191a3a','#2a2c5c','#4a4e94'],HP=['#8a1458','#d8288a','#ff5cb4','#ffb4de'],CY=['#0f6a8a','#1cb4d8','#5cecff','#d0fcff'],LI=['#4a8a1a','#86d02e','#c0ff5a','#efffc0'];
    // legs, then the cabinet front with a flash of colour, the coin door and the plunger
    for(const s of[-1,1])S.limb([X+s*25,G-24],[X+s*27,G-2],3.6,3,STEEL,1).part(box(X+s*27-3,G-3,6,3,DARK),1);
    // the table: a deep tray seen from the front, wider towards you
    const y0=G-62,y1=G-28,W=y=>19+(y-y0)/(y1-y0)*9;
    S.part(scan(X-33,y0-2,X+33,y1+2,(x,y)=>{const w=W(y)+3.4,u=x-X;return abs(u)>w?null:u<-w+1.4?STEEL[3]:u>w-1.4?STEEL[1]:STEEL[2]}),1);
    S.part(scan(X-30,y0,X+30,y1,(x,y)=>{const w=W(y),u=(x-X)/w,v=(y-y0)/(y1-y0);if(abs(u)>1)return null;if(abs(u)>.95)return'#0a0a1c';
      const d=Math.hypot(x-X,(y-G+44)*1.5),ray=mod((Math.atan2((y-G+46)*1.5,x-X)/PI+1)*7,2)<1;if(v>.9)return'#17183c';if(d<6)return HP[1];if(d<8)return'#ffffff';return ray?(d<17?'#3b2f9a':'#2a2478'):(d<17?'#5a3cc0':'#3a2f94')}));
    // targets at the top, bumpers that flash when hit, slanted rubbers, two flippers
    for(let i=0;i<5;i++)S.part(fill(X-13+i*6,y0+2,3,3,(i+f)%5===0?'#ffffff':[LI[2],YOLK[2]][i%2]),1);
    const hit=[0,3,1,3,2,3][f];[[X-9,G-51,HP],[X+9,G-50,CY],[X,G-43,YOLK]].forEach(([x,y,c],i)=>{const on=hit===i;S.part(scan(x-6,y-4,x+6,y+5,(p,q)=>{const a=((p-x)/5.4)**2,e=(q-y)/3.4;return a+e*e<=1?(a*3.2+e*e*3.2<1?(on?'#ffffff':c[3]):on?c[3]:c[2]):q>y&&a+((q-y-1.6)/3.4)**2<=1?c[0]:null}),1);if(on)S.part([[x-8,y-1],[x-7,y-4],[x+8,y-1],[x+7,y-4],[x,y-6]].map(p=>[...p,'#fff6b0']))});
    for(const s of[-1,1]){S.part(poly([[X+s*23,G-40],[X+s*22,G-34],[X+s*13,G-31.5],[X+s*22.4,G-31]],()=>LI[2]),1);const up=s<0?f===4:f===1;S.limb([X+s*11,G-32],[X+s*4,G-(up?35:30)],3,2,['#c8c8dc','#ffffff','#ffffff','#ffffff'],1).part([[X+s*11,G-32,HP[2]]])}
    // the ball on its way round
    {const[bx,by]=[[-6,-47],[-2,-34],[7,-46],[17,-55],[2,-39],[-7,-35]][f];S.blob([[X+bx,G+by,2.4,2.2,['#7d84a8','#c8cee4','#ffffff','#ffffff']]],1)}
    for(let k=0;k<9;k++)S.part([[X-20+k,G-40-k*1.4,'#7a78d8']]);
    // the front of the cabinet
    S.part(scan(X-32,G-29,X+32,G-13,(x,y)=>{const u=x-X,j=y-G+29;if(abs(u)>31)return null;if(j<3)return j===0?'#ffffff':STEEL[2-(j>1)];if(u<-29.5)return N[3];if(j>14.5)return N[0];const z=abs(mod(u+j*1.6,30)-15);return abs(u)>12&&z<4.4?(z<2?YOLK[2]:HP[2]):N[1]}),1);
    S.part(box(X-9,G-24,18,10,STEEL),1).part(fill(X-7,G-22,14,6,N[0]));for(const s of[-1,1])S.part(fill(X+s*4-1,G-21,3,4,f%2===(s>0?1:0)?'#ffd23f':HP[2])).part([[X+s*4,G-20,INK]]);
    S.blob([[X+26,G-20,2.6,2.6,HP]],1);for(const s of[-1,1])S.part(box(X+s*31-1,G-27,3,4,HP),1);
    // the back board, bright as a shop window: a rocket, a planet, points going up
    S.part(box(X-8,G-66,16,6,N),1);S.part(scan(X-31,G-101,X+31,G-63,(x,y)=>{const a=abs(x-X),t=G-94-(a<22?sqrt(484-a*a)*.27:0);if(y<t||a>30)return null;const e=Math.min(y-t,30.5-a,G-63.5-y);return e<1.4?(x<X||y<G-90?STEEL[3]:STEEL[1]):e<4.2?((F((y<G-90?x+60:y+80)/3)+f)%3===0?'#fff6b0':HP[1]):e<5?N[0]:null||(rnd(x,y,4)>.965?'#ffffff':y<G-80?'#1c1c5a':y<G-74?'#34248a':'#6a34b8')}),1);
    S.blob([[X+15,G-86,6,6,CY]],0).part(scan(X+5,G-90,X+25,G-82,(x,y)=>{const u=(x-X-15)/10,v=(y-G+86+u*2.4)/2,d=u*u+v*v;return d<=1&&d>.45&&!(v<0&&Math.hypot(x-X-15,y-G+86)<6)?YOLK[2]:null}));
    {const rx=X-11,ry=G-83;S.part(poly([[rx-4,ry+5],[rx-8,ry+9],[rx-3,ry+8]],()=>HP[1])).part(poly([[rx+4,ry+5],[rx+8,ry+9],[rx+3,ry+8]],()=>HP[1]));S.part(scan(rx-4,ry-10,rx+4,ry+8,(x,y)=>{const v=(y-ry+10)/18,w=4.2*Math.pow(sin(PI*Math.min(1,v*.75+.06)),.7);return abs(x-rx)>w?null:v<.28?HP[x<rx?3:2]:x<rx-1?'#ffffff':x>rx+2?'#aab4dc':'#e4e8fa'}),1).blob([[rx,ry-1,2,2,CY]],1);S.part(scan(rx-2,ry+8,rx+2,ry+11+f%2*2,(x,y)=>abs(x-rx)<=2.4-(y-ry-8)*.5?(abs(x-rx)<1?'#fff6b0':'#ffb52e'):null))}
    S.part(fill(X-20,G-74,40,8,'#0c0c20'),1);{const D=HOME_MORE.deco.digits;
      const n=['824100','824500','824600','825100','825300','825900'][f];[...n].forEach((c,i)=>S.map(D[c],{X:i<3?'#ffd23f':'#ff9a3c'},X-17+i*6,G-72))}
    for(let k=0;k<6;k++)S.part([[X-25+k,G-85-k,'#b8b4ff'],[X-24+k,G-85-k,'#b8b4ff']]);
  }];

  // ---- New Year shrine: a rabbit pounds rice into mochi
  FR.mochiset=6;TOY.mochiset='drum';
  A.mochiset=[110,88,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,FUR=['#a8a2c0','#dcd6e6','#fbf7fa','#ffffff'],VER=['#8c2418','#d23c20','#f0623a','#ffa678'],IND=['#1c2456','#2c3a86','#4a5cb8','#8c9ce4'],MO=['#c8c4dc','#ecebf6','#ffffff','#ffffff'],WD=['#6a4326','#9c6a3c','#cf9a5c','#f4cf94'];
    const cx=X+18,ang=[-128,-138,-80,-8,-34,-66][f],hit=f===3,pull=[0,0,0,0,9,4][f],body=[0,0,1,3,2,1][f];
    // the mortar: a big block of keyaki wood with rings and a sacred rope round it
    S.part(scan(cx-20,G-27,cx+20,G,(x,y)=>{const j=(y-G+27)/27,w=18-sin(j*PI)*4+(j>.86?1.5:0),u=(x-cx)/w;if(abs(u)>1)return null;const g=sin(x*.9+sin(y*.3)*1.2);return WD[u<-.62?3:u<.15?(g>.8?1:2):u<.65?(g>.7?0:1):0]}),1);
    S.part(scan(cx-20,G-32,cx+20,G-22,(x,y)=>{const d=((x-cx)/19)**2+((y-G+27)/5)**2;return d>1?null:d>.72?WD[y<G-27?2:3]:WD[0]}),1);
    // the mochi in it, dented by the mallet, or drawn up after it
    S.part(scan(cx-15,G-36,cx+15,G-23,(x,y)=>{const u=(x-cx)/14.4,h=hit?(abs(u)<.5?-1.5:2.6-abs(abs(u)-.75)*6):4.4*sqrt(Math.max(0,1-u*u)),lo=3.6*sqrt(Math.max(0,1-u*u));return abs(u)>1||y<G-27-h||y>G-27+lo?null:MO[u<-.3?2:u<.4&&y<G-26?2:y>G-25.5||u>.6?0:1]}),1);
    // the rope with paper zigzags
    for(let i=0;i<30;i++){const x=cx-15+i,y=G-14+sqrt(Math.max(0,225-(i-15)**2))*.16;S.part([[x,y,i%4<2?'#f8ecc0':'#cfae6a'],[x,y+1,i%4<2?'#e4c886':'#a88448'],[x,y-1,i%4===1?'#fffbe4':'#e4c886']])}for(const a of[-9,0,9]){const x=cx+a,y=G-11+(a?0:1);S.part([[x,y],[x+1,y],[x,y+1],[x+1,y+1],[x+1,y+2],[x+2,y+2],[x+1,y+3],[x+2,y+3],[x,y+4],[x+1,y+4],[x,y+5],[x+1,y+5]].map(p=>[...p,'#ffffff']),1)}
    // the rabbit: feet, body in a red happi coat, ears tied back with a twisted band
    const bx=X-22,by=G-20+body*.6,hx=bx+4+body,hy=by-19+body*.8;
    S.blob([[bx-10,by+5,5,5,FUR]],1);S.blob([[bx-5,G-3,7.5,3.6,FUR]],1).blob([[bx+7,G-3,7.5,3.6,FUR]],1);
    S.part(scan(bx-14,by-13,bx+14,G-4,(x,y)=>{const v=(y-by+13)/(G-4-by+13),w=8+v*4.6,u=(x-bx-(1-v)*body*.8)/w;if(abs(u)>1)return null;if(v>.86)return u>.05?FUR[2]:FUR[1];if(v>.78)return'#ffffff';if(u>.22&&u<.42)return'#ffffff';if(u>=.42)return u>.78?FUR[1]:FUR[2];if(v>.42&&v<.56)return IND[u<-.4?2:1];return VER[u<-.62?3:u<-.05?2:1]}),1);
    S.part([[bx-7,by-3,'#ffffff'],[bx-6,by-4,'#ffffff'],[bx-5,by-3,'#ffffff'],[bx-6,by-2,'#ffffff'],[bx-6,by-3,VER[1]]]);
    // the mallet, swung about the paws; held high it is behind the head
    const mallet=()=>{const a=ang*PI/180,px=f<2?hx+3:f===2?hx+11:bx+(f===5?15:10)+body*1.4,py=f<2?hy-10+f:f===2?hy-8:by-9,L=27,ux=cos(a),uy=sin(a),tx=px+ux*L,ty=py+uy*L;
      if(pull)S.part(scan(cx-12,G-31-pull,cx+12,G-26,(x,y)=>{const k=(G-27-y)/(pull+4),w=11*Math.pow(1-k*.72,1.7)+2,c=cx+(tx-cx)*k;return k>1||abs(x-c)>w?null:MO[x<c-w*.3?2:x>c+w*.5?0:1]}),1);
      S.limb([px-ux*7,py-uy*7],[tx,ty],2.8,2.8,WD,1);S.limb([tx+uy*8,ty-ux*8],[tx-uy*9,ty+ux*9],8,8,WD,1);S.limb([tx-uy*8,ty+ux*8],[tx-uy*9.6,ty+ux*9.6],8,8,pull||hit?MO:['#4e3018','#6a4326','#9c6a3c','#cf9a5c'],1);
      S.limb([bx+(f<3?5:2),by-9],[px-2,py+1],5.4,4.6,VER,1).blob([[px,py,3.6,3.4,FUR],[px+ux*6,py+uy*6,3.4,3.2,FUR]],1)};
    if(f<3)mallet();
    // ears behind the head, bouncing with the blow
    {const e=[0,1,-1,-5,-2,0][f];for(const[a,q]of[[-3,.9],[3,1]]){S.limb([hx+a-1,hy-7],[hx+a-3-(a<0?3:0)-e*.5,hy-20+abs(e)*.7],5,4.4,FUR,1);S.limb([hx+a-1,hy-9],[hx+a-3-(a<0?3:0)-e*.5,hy-18+abs(e)*.7],2,1.8,['#e88aa0','#f6a8b8','#ffc4ce','#ffd8de'])}}
    S.blob([[hx,hy,11,9.5,FUR]],1).blob([[hx+7,hy+3,5.4,4.4,FUR]]);
    S.part(scan(hx-12,hy-9,hx+12,hy-2,(x,y)=>{const u=(x-hx)/11,e=hy-4.6-(1-u*u)*2;return abs(u)>.98||y<e-1.6||y>e+1.6?null:mod(x+y*2,5)<2?VER[1]:'#ffffff'}),1);S.part([[hx-12,hy-5,'#ffffff'],[hx-13,hy-7,VER[1]],[hx-14,hy-8,'#ffffff'],[hx-13,hy-4,'#ffffff'],[hx-14,hy-3,VER[1]]],1);
    S.part(hit||f===2?[[hx+3,hy,INK],[hx+4,hy+1,INK],[hx+3,hy+2,INK],[hx+9,hy,INK],[hx+8,hy+1,INK],[hx+9,hy+2,INK]]:[...fill(hx+3,hy-1,2,4,INK),...fill(hx+8,hy-1,2,4,INK),[hx+3,hy-1,'#ffffff'],[hx+8,hy-1,'#ffffff']]).part([[hx+7,hy+4,'#e8607c'],[hx+6,hy+4,'#e8607c'],[hx+6,hy+6,'#8a5a6a'],[hx+7,hy+5,'#8a5a6a'],[hx+8,hy+6,'#8a5a6a'],...fill(hx+0,hy+4,2,2,'#ffb4c0'),...fill(hx+10,hy+4,2,1,'#ffb4c0')]);
    if(f>2)mallet();
    if(hit)for(const[a,b]of[[-19,-33],[-14,-39],[14,-39],[19,-33],[0,-41]])S.part([[cx+a,G+b,'#ffffff'],[cx+a+Math.sign(a),G+b-1,'#fff0b0'],[cx+a+Math.sign(a)*2,G+b-2,'#ffd23f']]);
    // finished mochi on a tray, with a mikan on top
    const tx=X+45;S.part(box(tx-8,G-7,17,3,VER),1).part(box(tx-5,G-4,11,4,VER),1).blob([[tx,G-9.5,7,3.6,MO]],1).blob([[tx,G-14,5,3,MO]],1).blob([[tx,G-18,2.8,2.5,['#b8560c','#f08a1c','#ffb03a','#ffdc8a']]],1).part([[tx+1,G-21,LEAF[2]],[tx+2,G-21,LEAF[3]],[tx,G-20,LEAF[1]]]);
  }];

  // ---- ice palace: a swan carved from one clear block, lit from below
  FR.iceswan=6;TOY.iceswan='bell';GL.iceswan={c:'#c4ecff',y:40,r:44};
  A.iceswan=[104,98,(S,X,G,room,K)=>{
    const f=K.f,I=['#5a86cc','#94c0ee','#cbe8fc','#ffffff'],D=['#3c62ac','#6a9adc','#9ccaf4','#d8f0ff'],SI=['#6a7090','#a0a8c8','#d6dcf0','#ffffff'],LC=['#8a7ad0','#b4a8ec','#dcd4fc','#ffffff'],b=G-20;
    // the block: a silver tray, then ice with cracks, bubbles and a lilac light inside
    S.part(scan(X-38,G-4,X+38,G,(x,y)=>abs(x-X)>37-(y-G+4>2?2:0)?null:SI[y===G-4?3:y===G?0:x<X?2:1]),1);for(const s of[-1,1])S.blob([[X+s*37,G-3,2.4,2.4,SI]],1);
    S.part(scan(X-34,b-1,X+34,G-5,(x,y)=>{const u=x-X,j=y-b;if(abs(u)>33+(j>8?1:0))return null;if(j<2)return j<1?'#ffffff':'#e4f6ff';const fac=mod(u*1.0+j*1.4+rnd(F((u+j)/11),2)*5,17);if(u<-31)return'#ffffff';if(u>31)return D[0];if(fac<1.2)return'#f2fbff';const g=1-Math.hypot(u/30,(j-9)/9);return g>.55?LC[2]:g>.25?(((x+y)&1)?LC[2]:I[2]):fac<8?I[2]:I[1]}),1);
    for(const[a,c]of[[-22,8],[-9,11],[4,6],[15,10],[25,7],[-15,5]])S.part([[X+a,b+c,'#ffffff'],[X+a+1,b+c+1,D[1]]]);
    // frosty waves the swan sits in
    for(const s of[-1,1])S.part(scan(X-34,b-7,X+34,b+1,(x,y)=>{const e=b-3+sin((x-X)*.42+(s>0?1.6:0))*2-(s>0?-2:1);return abs(x-X)>32||y<e?null:y<e+1.2?'#ffffff':s>0?I[2]:I[1]}),1);
    // the far wing, then the body
    const feather=(x,y,l,w,ang,r)=>{const a=ang*PI/180,ux=cos(a),uy=sin(a);S.part(scan(x-l-3,y-l-3,x+l+3,y+l+3,(p,q)=>{const t=((p-x)*ux+(q-y)*uy)/l,d=-(p-x)*uy+(q-y)*ux;if(t<0||t>1)return null;const h=w/2*(t<.72?.45+t*.76:sqrt(Math.max(0,1-((t-.72)/.28)**2)));return abs(d)>h?null:abs(d)<.55&&t<.8?r[1]:t>.86?r[3]:r[d<-h*.2?3:d<h*.5?2:1]}),1)};
    const wing=(ox,oy,k,r)=>{for(let i=0;i<7;i++){const t=i/6;feather(ox-3*t,oy-t*5,(25+sin(.35+t*2.25)*15)*k,8.6,-4-t*66,r)}for(let i=0;i<4;i++){const t=i/3;feather(ox-3-t*2,oy-1-t*4,(18+sin(t*PI)*4)*k,8,-4-t*62,r===I?['#a6d0f4','#d4ecfe','#ffffff','#ffffff']:r)}for(let i=0;i<3;i++)feather(ox-6-i*.6,oy-i*3,12,7,2-i*30,r===I?['#a6d0f4','#d4ecfe','#ffffff','#ffffff']:r)};
    wing(X+11,b-15,.95,D);
    feather(X+14,b-7,24,10,-26,I);feather(X+15,b-5,23,9,-8,I);
    S.part(scan(X-28,b-24,X+28,b+0,(x,y)=>{const u=(x-X-1)/25,v=(y-b+10)/(y<b-10?10.5:9.5),d=u*u+v*v;if(d>1)return null;const c=mod((x-X)*1.1-(y-b)*1.5+40,19);if(d>.88&&v>0)return D[1];if(c<1.2)return'#ffffff';const l=-u*.6-v*.8;return l>.55?'#ffffff':l>.1?I[2]:c<9&&l>-.4?I[2]:l>-.5?I[1]:D[1]}),1);
    // the neck: a long S, the head bowed, an amber beak
    {const Q=[[-17,-9],[-23,-14],[-25.5,-22],[-22,-30],[-15.5,-37],[-10.5,-44],[-10,-52],[-14.5,-57.5],[-20,-57]],P=[];for(let i=0;i<Q.length-1;i++)for(let k=0;k<8;k++){const t=k/8,g=j=>{const A=Q[Math.max(0,i-1)][j],B=Q[i][j],C=Q[i+1][j],E=Q[Math.min(Q.length-1,i+2)][j];return .5*(2*B+(C-A)*t+(2*A-5*B+4*C-E)*t*t+(3*B-A-3*C+E)*t*t*t)};P.push([X+g(0),b+g(1)])}
      const n=P.length-1,o=new Map();P.forEach(([x,y],i)=>{const w=5.4-Math.min(1,i/n*1.5)*2.4;for(const[p,q]of scan(x-w,y-w,x+w,y+w,(p,q)=>Math.hypot(p-x,q-y)<=w?1:null)){const l=(-(p-x)*.75-(q-y)*.4)/w;o.set(p+','+q,[p,q,l>.3?'#ffffff':l>-.2?I[2]:l>-.65?I[1]:D[1]])}});S.part([...o.values()],1);
      const h=[X-21,b-56];S.blob([[h[0],h[1],5.8,4.2,['#94c0ee','#cbe8fc','#f2fbff','#ffffff']]],1).shard(h[0]-3.5,h[1]+1,10,4.4,152,['#c87818','#f0a830','#ffcf6a','#fff0b8'],1).part([[h[0]-4,h[1]-1,'#4a4a98'],[h[0]-5,h[1],'#4a4a98'],[h[0]-3,h[1],'#4a4a98'],[h[0]-1,h[1]-1,'#1f3a80'],[h[0]-1,h[1],'#1f3a80']]);
      // a tiny crown
      S.part([[-2,-6],[0,-7],[2,-6],[-2,-5],[-1,-5],[0,-5],[1,-5],[2,-5],[0,-6]].map(([a,c])=>[h[0]+1+a,h[1]+c+1,c<-5?'#fff2a8':'#ffcb42']),1)}
    wing(X+3,b-10,1.02,I);
    // light sliding over the ice
    const T=[[X-12,b-47,2],[X+9,b-44,3],[X-13,b-15,2],[X+27,b-32,2],[X+22,b+6,2],[X-25,b+5,2]];T.forEach(([x,y,r],i)=>{const q=mod(f+i*2,6);if(q<3)twinkle(S,R(x),R(y),'#d8f4ff',[1,r,1][q])});
    // cold mist running down
    const o=[];for(let i=0;i<8;i++){const t=mod(f/6+i*.37,1),x=X-36+i*10.3+sin(t*5+i)*2,y=G-6+t*4;if(t<.8)o.push([x,y,'#ffffff'],[x+1,y,'#e8f6ff'],[x+2,y+1,'#d4eaff'],[x-1,y+1,'#d4eaff'])}air(S,o);
  }];

  // ---- music stage: a wall of speakers you can feel in your feet
  FR.speakers=6;TOY.speakers='drum';GL.speakers={c:['#ff5ad0','#7a7aff','#5ac8ff'],y:50,r:46};
  A.speakers=[92,108,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,CAB=['#0c0a16','#1c1a2e','#2e2b48','#565178'],MA=['#8a1a78','#e02cb4','#ff6ae0','#ffc4f6'],BL=['#1c3ab0','#3a78f0','#6ac0ff','#d0f0ff'],beat=[3,1.4,.4,2,.8,0][f];
    // a cone: gold rim, rubber, paper, dust cap; it swells on the beat
    const cone=(x,y,r,c,k)=>S.part(scan(x-r-2,y-r-2,x+r+2,y+r+2,(p,q)=>{const dx=p-x,dy=q-y,d=Math.hypot(dx,dy),l=(-dx*.6-dy*.8)/(d||1);if(d>r+1.4)return null;if(d>r-.4)return BRASS[l>.4?3:l>-.4?2:1];if(d>r-1.6)return CAB[0];if(d>r-3.4)return CAB[l>.2?3:2];
      const cap=r*(.27+k*.035);if(d<cap)return dx+dy<-cap*.5?'#ffffff':dx+dy<cap*.4?c[2]:c[1];if(d<cap+1.1)return CAB[0];const ring=Math.abs(d-(r*.62+k*.6))<.7;return ring?c[1]:l>.45?CAB[2]:l>-.3?CAB[1]:'#120f20'}),1);
    const cab=(x,y,w,h,e)=>{S.part(box(x,y,w,h,CAB),1);S.part([...fill(x+1,y+1,w-2,1,e[1]),...fill(x+1,y+h-2,w-2,1,e[0]),...fill(x+1,y+1,1,h-2,e[1]),...fill(x+w-2,y+1,1,h-2,e[0])]);for(const[a,b]of[[0,0],[w-4,0],[0,h-4],[w-4,h-4]])S.part(box(x+a,y+b,4,4,STEEL),1).part([[x+a+1,y+b+1,'#ffffff']])};
    // the two big ones below, on rubber feet
    for(const s of[-1,1])S.part(fill(X+s*21-14,G-1,6,2,CAB[0])).part(fill(X+s*21+8,G-1,6,2,CAB[0]));
    cab(X-42,G-46,42,45,MA);cab(X+1,G-46,41,45,BL);cone(X-21,G-21,16,MA,beat);cone(X+21.5,G-21,16,BL,beat);
    for(const[x,c]of[[X-21,MA],[X+21,BL]]){for(let i=0;i<9;i++){const on=i<=[8,5,3,7,4,2][f];S.part(fill(x-13+i*3,G-43,2,3,on?(i>6?'#ff5a5a':i>4?'#ffd23f':'#7dff8a'):'#2a2648'))}}
    // the middle one: two cones and a panel of lights that jump with the tune
    cab(X-34,G-80,68,34,MA);cone(X-20,G-63,12,BL,[1,3,1,.4,2.6,.6][f]);cone(X+20,G-63,12,MA,[1,3,1,.4,2.6,.6][f]);
    S.part(fill(X-6,G-76,13,26,'#0a0814'),1);for(let i=0;i<4;i++){const h=[[7,4,2,6,8,3],[3,8,5,2,6,7],[8,3,6,7,2,5],[5,6,8,3,4,2]][i][f];for(let j=0;j<8;j++)S.part(fill(X-5+i*3,G-53-j*3,2,2,j<h?(j>6?'#ff5a5a':j>4?'#ffd23f':MA[2-(i%2)]||MA[1]):'#231f3c'))}
    // on top: a horn on each side and a star in lights
    for(const s of[-1,1]){const x=X+s*21;S.part(box(x-10,G-98,20,18,CAB),1).part(fill(x-9,G-97,18,1,BL[1]));S.part(scan(x-8,G-95,x+8,G-83,(p,q)=>{const u=(p-x)/8,v=(q-G+89)/6;if(abs(u)>1||abs(v)>1)return null;const m=Math.max(abs(u),abs(v));return m>.84?BRASS[u+v<0?3:1]:m>.3?(v<-abs(u)?CAB[1]:v>abs(u)?CAB[3]:u<0?CAB[1]:CAB[2]):'#05040c'}),1)}
    S.part(star(X,G-90,10,(x,y)=>x+y<X+G-93?'#fff6c4':x+y<X+G-86?YOLK[2]:YOLK[1]),1);if(f===0||f===3)twinkle(S,X-3,G-95,'#fff0a0',2);
    // a sticker somebody has put on
    S.map(heart,{X:MA[2]},X-39,G-9,1);S.part([[X-38,G-8,'#ffffff']]);
  }];

  // ---- fairy forest: a mossy well that keeps the wishes people drop in it
  FR.wishingwell=6;TOY.wishingwell='sparkle';GL.wishingwell={c:['#d8ff9a','#f0ffb0'],y:34,r:44};
  A.wishingwell=[92,108,(S,X,G,room,K)=>{
    const f=K.f,ST=['#4a5470','#7480a0','#a4aec8','#dce4f2'],MOSS=['#2c5a30','#4a8a3c','#7cbc4a','#c4ea7a'],WD=['#4a2c24','#74483a','#a56e4c','#dba874'],LIL=['#6a4aa8','#9a7ad8','#c8aef4','#ece0ff'],PK=['#b84a80','#ec84ac','#ffb8d0','#ffe4ee'],GW=['#7aa82a','#c0e84a','#ecff9a','#ffffff'],bob=[0,1,2,2,1,0][f];
    // the back rim and the glow coming up out of it
    const cy=G-34;S.part(scan(X-28,cy-8,X+28,cy+8,(x,y)=>{const d=((x-X)/27)**2+((y-cy)/7)**2,e=((x-X)/20)**2+((y-cy-.5)/4.4)**2;return d>1?null:e<1?(e<.3?'#ffffff':e<.6?GW[2]:GW[1]):ST[y<cy?2:3]}),1);
    // posts, winch and rope, the bucket going up and down
    for(const s of[-1,1])S.limb([X+s*24,cy+4],[X+s*24,G-78],5,5,WD,1).part([[X+s*24-1,G-60,WD[0]],[X+s*24,G-61,WD[0]],[X+s*24,G-50,WD[0]],[X+s*24+1,G-51,WD[0]]]);
    S.limb([X-25,G-68],[X+30,G-68],4,4,WD,1);for(let i=0;i<7;i++)S.limb([X-7+i*2.4,G-70.5],[X-8+i*2.4,G-65.5],1.4,1.4,['#8a6a46','#c49a68','#e2c08a','#f4dcae']);
    S.limb([X+30,G-68],[X+35,G-62-bob],2,2,STEEL,1).limb([X+35,G-62-bob],[X+38,G-62-bob],2.4,2.4,WD,1);
    S.limb([X,G-66],[X,G-55+bob],1.2,1.2,['#8a6a46','#c49a68','#e2c08a','#f4dcae']);
    {const y=G-49+bob;tube(S,[[X-6,y-3],[X-4,y-7],[X,y-8],[X+4,y-7],[X+6,y-3]],1.2,STEEL);S.part(scan(X-8,y-4,X+8,y+7,(a,b)=>{const j=b-y+4,w=7.4-j*.22,u=(a-X)/w;return abs(u)>1?null:j===2||j===8?STEEL[u<-.3?3:2]:mod(a-X,4)===0?WD[0]:WD[u<-.4?3:u<.4?2:1]}),1).part(scan(X-7,y-5,X+7,y-2,(a,b)=>((a-X)/6.6)**2+((b-y+3.6)/1.5)**2<=1?(a<X?'#d4f6ff':'#8fd8f4'):null))}
    // the stone ring, laid in rows
    S.part(scan(X-30,cy-1,X+30,G,(x,y)=>{const j=y-cy,a=(x-X)/(27+(j>28?2:0)+(j<6?1.4:0));if(abs(a)>1)return null;const e=6.6*sqrt(1-a*a);const k=j-e;if(k<0||y>G-4+e*.6)return null;if(k<1.2)return'#f2f6ff';if(k<4.6)return ST[a<-.3?3:a<.5?2:1];if(k<5.6)return ST[0];const row=F((k-5.6)/7.4),r=mod(k-5.6,7.4),th=Math.asin(a)/PI*9+row*.5,c=mod(th,1),q=rnd(F(th)+9,row,3);if(r>6.4||c<.11)return'#39425e';const l=(a<-.55?3:a<.15?2:a<.7?1:0)-(r>4.8?1:0)+(q>.75?1:0)-(q<.2?1:0);return ST[Math.max(0,Math.min(3,l))]}),1);
    // moss over the rim and up from the ground, with little flowers
    for(const[a,b,r,h]of[[-22,-29,6,3.4],[-15,-26,5,3],[-19,-23,3,4],[6,-24,5,2.6],[21,-27,5,3.4],[24,-22,2.8,4.6],[-25,-4,6,4],[-17,-2,5,2.6],[14,-2,6,3],[25,-4,6,4.6]])leafy(S,[[X+a,G+b,r,h,MOSS]]);
    const bloom=(x,y,c)=>S.part([[x,y-1,c[2]],[x-1,y,c[2]],[x+1,y,c[2]],[x,y+1,c[1]],[x,y,'#fff2a0'],[x-1,y-1,c[3]]],1);
    bloom(X-24,G-30,PK);bloom(X-14,G-27,LIL);bloom(X+20,G-28,PK);bloom(X-27,G-6,LIL);bloom(X+27,G-7,PK);bloom(X+6,G-25,LIL);bloom(X+15,G-4,LIL);
    // two glowing mushrooms
    for(const[a,b,k]of[[33,-1,1],[38,0,.7]]){S.limb([X+a,G+b],[X+a,G+b-8*k],3*k,2.4*k,['#b8b48a','#ece4c0','#fffbe4','#ffffff'],1);S.part(scan(X+a-7*k,G+b-15*k,X+a+7*k,G+b-7*k,(x,y)=>{const u=(x-X-a)/(6.4*k),v=(y-G-b+7.6*k)/(6.8*k);return v>0||u*u+v*v>1?null:(u+.35)**2*4+(v+.55)**2*5<.35||(u-.4)**2*5+(v+.35)**2*7<.3?'#ffffff':LIL[u<-.3&&v<-.3?3:u<.3?2:1]}),1)}
    // the roof: mossy shingles, a curl at each end, a small lantern under the ridge
    S.part(scan(X-40,G-101,X+40,G-72,(x,y)=>{const j=y-G+101,a=abs(x-X),w=4+j*1.18+(j>22?(j-22)*.7:0);if(a>w||j>27+sin((x-X)*.75)*1.2)return null;const row=F(j/5.4),r=mod(j,5.4),c=mod(x-X+row*4+60,8),q=rnd(F((x-X+row*4+60)/8),row,7);const M=q>.62?MOSS:LIL;if(j<1.4)return MOSS[3];if(c<1||r>4.6)return M[0];return M[r<1.4?3:x<X-w*.3?2:x<X+w*.5?(r<3?2:1):1]}),1);
    S.blob([[X,G-100,3,2.6,BRASS]],1).part([[X-1,G-101,'#ffffff']]);leafy(S,[[X-14,G-91,7,3,MOSS],[X-20,G-87,5,3,MOSS]]);leafy(S,[[X+18,G-86,6,3,MOSS]]);bloom(X-15,G-93,PK);bloom(X+19,G-88,PK);
    // coins on the rim, wishes rising
    for(const[a,b]of[[-6,-27],[-2,-26],[12,-28]])S.part(scan(X+a-2,G+b-1,X+a+2,G+b+1,(x,y)=>((x-X-a)/2.3)**2+((y-G-b)/1.3)**2<=1?(x<X+a?GOLD[3]:GOLD[2]):null),1);
    const o=[];for(let i=0;i<8;i++){const t=mod(f/6+i*.29,1),x=X-17+i*5+sin(t*6+i*2)*3,y=cy-2-t*(22+i%3*7),c=t<.5?'#fbffd0':'#c8f06a';o.push([x,y,c]);if(i%2&&t<.75)o.push([x+1,y,'#d8f88a'],[x-1,y,'#d8f88a'],[x,y+1,'#d8f88a'],[x,y-1,'#d8f88a'])}air(S,o);
  }];

  // ---- sky railway: everybody's luggage, and a cat who is not going anywhere
  FR.suitcases=6;TOY.suitcases='pop';
  A.suitcases=[78,108,(S,X,G,room,K)=>{
    const f=K.f,NAVY=['#141c40','#26346e','#3c509c','#7088cc'],LE=['#5a2c1a','#8e4c2a','#c07840','#eab87a'],SB=['#2a6ea0','#4ea4d4','#8cd0f0','#d6f4ff'],RE=['#7a1c2c','#b83440','#e45c54','#ff9c84'],CR=['#b08a5c','#dcbc8c','#f6e4bc','#fffbe6'],CAT=['#a85a24','#dc8c3c','#f8b868','#ffe0a8'];
    // a case: rounded body, straps, brass corners and locks, a handle
    const kase=(x,y,w,h,c,o={})=>{const x0=x-w/2,y0=y-h;
      if(o.grip)tube(S,[[x-6,y0+1],[x-5,y0-3],[x+5,y0-3],[x+6,y0+1]],2,LE);
      S.part(scan(x0,y0,x0+w-1,y-1,(p,q)=>{const a=Math.min(p-x0,x0+w-1-p),b=Math.min(q-y0,y-1-q);if(a+b<1.6)return null;const j=q-y0;if(j===F(h*.42))return c[0];if(j===F(h*.42)+1)return c[3];if(a===0||b===0)return p-x0<1||j<1?c[3]:c[0];const g=rnd(p,q,4);return j<3?c[3]:p-x0<w*.12?c[3]:p-x0>w*.86?c[1]:g>.93?c[1]:c[2]}),1);
      if(o.strap)for(const u of o.strap){const p=R(x0+w*u);S.part([...fill(p,y0,1,h,LE[3]),...fill(p+1,y0,2,h,LE[2]),...fill(p+3,y0,1,h,LE[1])],1).part(K.box(p-1,y0+F(h*.5),6,5,BRASS),1).part(fill(p+1,y0+F(h*.5)+2,2,1,LE[1]))}
      for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){const p=a?x0+w-4:x0,q=b?y-4:y0;S.part([[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[0,2],[1,2],[0,3]].map(([i,j])=>[a?p+3-i:p+i,b?q+3-j:q+j,i+j<2?BRASS[3]:BRASS[b?1:2]]).filter(([i,j])=>Math.min(i-x0,x0+w-1-i)+Math.min(j-y0,y-1-j)>=1.6))}
      if(o.lock)for(const u of o.lock)S.part(fill(R(x0+w*u)-1,y0+F(h*.42)-1,4,4,BRASS[2]),1).part([[R(x0+w*u),y0+F(h*.42)+1,'#5a3a12'],[R(x0+w*u)-1,y0+F(h*.42)-1,'#ffffff']])};
    // from the floor up
    kase(X,G,66,25,LE,{strap:[.16,.76],lock:[.45]});
    kase(X-3,G-25,56,19,NAVY,{lock:[.25,.7]});
    kase(X+4,G-44,48,16,CR,{strap:[.2,.72]});
    kase(X-2,G-60,38,14,RE,{lock:[.2,.76],grip:1});
    // stickers: a mountain, a star, a striped balloon, a ticket, a fish, a sun
    const st=(x,y,w,h,c,m,k)=>{S.part(fill(x,y,w,h,c),1);S.map(m,k,x,y)};
    st(X-12,G-19,13,9,'#8cd8f8',['.............','.......w.....','......www....','..w..wwwww...','.www.bbbbbb..','bbbbbbbbbbbb.','bbbbbbbbbbbbb','ggggggggggggg','ggggggggggggg'],{w:'#ffffff',b:'#4a78c0',g:'#5cb86a'});
    S.part(scan(X+5,G-17,X+15,G-7,(x,y)=>{const d=Math.hypot(x-X-10,y-G+12);return d>4.8?null:d>3.8?'#ffffff':'#e8465a'}),1).part(star(X+10,G-12,3.6,()=>'#ffd95e'));
    S.part(scan(X-20,G-43,X-8,G-29,(x,y)=>{const d=Math.hypot(x-X+14,y-G+37);return d<4.4?['#ff7a6a','#ffffff','#5cc4ec'][mod(F((x-X+20)/2),3)]:y<G-29.5&&y>G-33&&abs(x-X+14)<1.6?'#c08040':null}),1);
    st(X+6,G-39,13,7,'#fff4cc',['.............','.rrr.r.r.r.r.','.r...rr..r.r.','.rrr.r.r..r..','...r.r.r..r..','.rrr.r.r..r..','.............'],{r:'#d8465a',y:'#f0b83c'});
    st(X+2,G-55,12,8,'#bff0e0',['............','...ooo...o..','..oooooo.oo.','.owooooooo..','.ooooooo.oo.','..oooo....o.','............','............'],{o:'#ff8a4a',w:'#1d1730'});
    S.part(scan(X-9,G-70,X+1,G-62,(x,y)=>{const d=Math.hypot(x-X+4,y-G+66),a=Math.atan2(y-G+66,x-X+4);return d<2.4?'#ffd23f':d<4&&abs(sin(a*4))>.55?'#ffb03a':null}));
    // a hat with a red band hung on the corner of the second case
    {const x=X+29,y=G-37;S.part(scan(x-10,y-8,x+9,y+9,(p,q)=>{const a=(p-x)*.94+(q-y)*.34,b=-(p-x)*.34+(q-y)*.94,d=(a/8.6)**2+(b/3)**2;if(d<=1&&b>-1)return CR[b<.4?3:b<1.6?2:1];if(b<=.4&&b>-7&&abs(a)<5.6+b*.16){return b>-2.4?RE[a<-1?2:1]:CR[b<-6?3:a<-2?3:a<2.4?2:1]}return d<=1?CR[2]:null}),1)}
    // the cat, curled up in a loaf: it breathes, an ear twitches, the tail tip taps
    {const y=G-73,p=[0,.5,1,1,.5,0][f],bx=X-3;S.part(scan(bx-16,y-17,bx+17,y,(a,b)=>{const u=(a-bx-1)/15,v=(b-y)/(12.4+p);if(v>0||u*u+v*v>1)return null;const sr=abs(mod(u*15+sin(v*3)*2+90,8)-4)<1.3&&v<-.5&&u>-.35;const l=-u*.5-v*.8;return sr?CAT[0]:v>-.16?CAT[1]:CAT[l>.75?3:l>.1?2:1]}),1);
      const t=[0,1,2,1,0,0][f];tube(S,[[bx+15,y-3],[bx+10,y-1],[bx+2,y-1],[bx-4,y-1-t]],3.6,CAT);S.blob([[bx-4,y-1.4-t,2.2,2,['#d8b890','#fff0d4','#ffffff','#ffffff']]]);
      const hx=bx-9,hy=y-7;S.part(poly([[hx-7,hy-4],[hx-6-(f===4?1:0),hy-11+(f===4?1:0)],[hx-1,hy-6]],()=>CAT[2]),1).part(poly([[hx+1,hy-6],[hx+6,hy-10],[hx+7,hy-3]],()=>CAT[1]),1).part([[hx-5,hy-7,'#ff9fb0'],[hx-5,hy-8,'#ff9fb0'],[hx+5,hy-7,'#ff9fb0'],[hx-4,hy-6,'#ff9fb0']]);
      S.blob([[hx,hy,8,6.6,CAT]],1).blob([[hx-1,hy+2.6,4.4,3,['#d8b890','#fff0d4','#ffffff','#ffffff']]]);S.part([[hx-5,hy,INK],[hx-4,hy+1,INK],[hx-3,hy,INK],[hx+2,hy,INK],[hx+3,hy+1,INK],[hx+4,hy,INK],[hx-1,hy+1,'#e8607c'],[hx,hy+1,'#e8607c'],[hx-1,hy+2,'#8a4a4a'],[hx-2,hy+3,'#8a4a4a'],[hx,hy+3,'#8a4a4a'],[hx-2,hy-6,CAT[0]],[hx-2,hy-5,CAT[0]],[hx,hy-6,CAT[0]],[hx,hy-5,CAT[0]],[hx+2,hy-6,CAT[0]],[hx+2,hy-5,CAT[0]]])}
    // z z z
    const o=[],z=(x,y,n)=>{for(let i=0;i<n;i++)o.push([x+i,y,'#ffffff'],[x+n-1-i,y+i,'#ffffff'],[x+i,y+n-1,'#ffffff'])};const q=F(f/2);z(X-21-q,G-92-q*2,3);if(f>1)z(X-26,G-99-q,4);air(S,o);
  }];

  // ---- sun palace: a mountain of treasure, and the small dragon it belongs to
  FR.treasurepile=6;TOY.treasurepile='coin';GL.treasurepile={c:['#ffe28a','#fff0a8'],y:36,r:54};
  A.treasurepile=[110,104,(S,X,G,room,K)=>{
    const f=K.f,TQ=['#0f5a62','#1c9496','#4cd0c4','#c0fff0'],TB=['#c08a3a','#ecc05c','#ffe796','#fffbe0'],CRI=['#6e0f2c','#b01e40','#e8445c','#ff9c98'],WD=['#3e1c18','#6e3424','#a45a32','#d8944e'],GEM=[CRI,TQ,['#4a2a9a','#7a4ad8','#b48cff','#ece0ff'],['#1f6a3a','#34a85a','#7ae890','#dcffe0']],br=[0,.6,1.2,1.4,.8,.2][f];
    // the heap: its outline, filled with coins laid like scales, brighter towards the upper left
    const H=x=>{const u=(x-X)/53;return abs(u)>1?0:(46*Math.pow(1-u*u,1.15)+sin(x*.33)*1.3+sin(x*.13+2)*2)*(1)},heap=(k,dx,h0)=>S.part(scan(X-54,G-60,X+54,G,(x,y)=>{const t=G-H(x-dx)*k-h0;if(y<t||abs(x-X)>52-(y>G-2?1:0))return null;const row=F((y-G+80)/4),c=mod(x+(row%2)*4,8)-3.5,r=mod(y-G+80,4)-1.5,q=rnd(F((x+(row%2)*4)/8),row,6),d=(c/3.7)**2+(r/2.2)**2;
      const L=.55-(x-X)*.007-(y-G+30)*.004+q*.35;if(d>1)return GOLD[0];if(d>.62)return GOLD[L>.62?2:1];if(d<.2&&q>.5)return GOLD[L>.5?1:0];return GOLD[L>.72?3:L>.34?2:1]}),1);
    // the chest at the back, lid thrown open, full
    {const x=X-25,y=G-34;S.part(poly([[x-17,y-14],[x-20,y-29],[x-13,y-35],[x+10,y-35],[x+14,y-28],[x+15,y-14]],(p,q)=>{const e=q-(y-35);return e<2?WD[3]:abs(mod(p-x+1,14)-7)<1.6?BRASS[2]:e<6?WD[2]:'#3e1230'}),1).part(scan(x-15,y-28,x+12,y-15,(p,q)=>abs(mod(p-x+1,14)-7)<1.6?CRI[1]:q<y-24?CRI[0]:'#5a1030'));
      S.blob([[x-10,y-14,6,4,GOLD],[x,y-16,7,5,GOLD],[x+9,y-14,6,4,GOLD]],1,(p,q,t)=>rnd(p,q,3)>.72?GOLD[Math.min(3,t+1)]:rnd(p,q,3)<.2?GOLD[Math.max(0,t-1)]:null);
      S.part(scan(x-19,y-13,x+17,y+16,(p,q)=>{const j=q-y+13;if(j<3)return BRASS[p<x?3:2];if(abs(mod(p-x+2,16)-8)<1.8)return BRASS[p<x?3:2];if(j%7===0)return WD[0];return WD[p<x-10?3:p<x+6?2:1]}),1);S.part(K.box(x-4,y-12,8,9,BRASS),1).part([[x,y-9,'#3e1c18'],[x,y-8,'#3e1c18'],[x-1,y-9,'#3e1c18'],[x-1,y-8,'#3e1c18'],[x,y-7,'#3e1c18']]);
      // a string of pearls hangs over the edge
      for(let i=0;i<11;i++){const a=i/10;S.blob([[x-15+a*10,y-13+sin(a*PI)*12,1.5,1.5,['#b8b0cc','#e8e2f2','#ffffff','#ffffff']]],1)}}
    heap(1,0,-3);
    // things stuck in it: a sceptre, a goblet, a crown, a round shield with a sun
    S.limb([X+35,G-22],[X+45,G-52],2.6,2.6,GOLD,1);S.blob([[X+46,G-55,4.6,4.6,GOLD]],1).blob([[X+46,G-55,2.8,2.8,TQ]],1);
    {const x=X-43,y=G-14;S.part(scan(x-6,y-13,x+6,y+4,(p,q)=>{const j=q-y+13,w=j<8?5.4*sqrt(Math.max(0,1-(j/9.5)**2*.6)):j<12?1.4:3.8,u=(p-x)/w;return abs(u)>1?null:j===0?GOLD[3]:j===3?CRI[2]:GOLD[u<-.4?3:u<.4?2:1]}),1)}
    S.part(scan(X+21,G-23,X+41,G-1,(x,y)=>{const dx=x-X-31,dy=(y-G+11)*.98,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);return d>9.8?null:d>8.2?GOLD[dx+dy<0?3:1]:d<3.2?GOLD[dx+dy<0?3:2]:d<7&&abs(sin(a*4))>.62?GOLD[2]:CRI[dx+dy<-3?2:1]}),1);
    // gems lying about
    const gem=(x,y,w,c)=>S.part(scan(x-w,y-w,x+w,y+w,(p,q)=>{const u=(p-x)/w,v=(q-y)/w,e=v<-.2?abs(u)-.6-(v+1)*.5:abs(u)-(1-v)*.85;return e>0?null:v<-.2?(u<-.1?'#ffffff':c[3]):u<-.25?c[3]:u<.3?c[2]:c[1]}),1);
    gem(X-29,G-8,5,GEM[0]);gem(X-12,G-6,4.4,GEM[1]);gem(X+12,G-9,5,GEM[2]);gem(X+2,G-20,4,GEM[3]);gem(X-20,G-17,3.6,GEM[2]);gem(X+45,G-6,4,GEM[1]);gem(X+17,G-22,3.4,GEM[0]);
    // the dragon, curled round itself asleep on the top
    {const x=X+9,y=G-43,W=11+br;
      // tail behind, coming round to the front
      tube(S,[[x+14,y-4],[x+22,y+1],[x+21,y+7],[x+11,y+9],[x-3,y+8],[x-11,y+6]],5,TQ);S.shard(x-9,y+6,10,8,188,CRI,1);
      S.blob([[x+3,y-W*.55,18,W,TQ]],1,(p,q,t)=>q>y+1?TB[2]:mod(p+q*2,7)===0&&t<3?TQ[Math.max(0,t-1)]:null);
      // golden plates down the back, a folded wing
      for(let i=0;i<6;i++){const a=-150+i*26,q=a*PI/180;S.shard(x+3+cos(q)*16.5,y-W*.55+sin(q)*(W-1.4),6.4,5,a+14,GOLD,1)}
      S.part(poly([[x+1,y-12-br],[x+7,y-19-br*1.4],[x+20,y-15-br],[x+25,y-6],[x+17,y-7],[x+13,y-2],[x+7,y-5],[x+3,y-2]],(p,q)=>mod((p-x)*1.1-(q-y)*.8,7)<1.2?CRI[0]:q<y-13?CRI[3]:p<x+12?CRI[2]:CRI[1]),1);S.limb([x+1,y-12-br],[x+7,y-19-br*1.4],2.6,2,TQ,1).limb([x+7,y-19-br*1.4],[x+20,y-15-br],2,1.6,TQ,1);
      // the head laid on its paws: horns, a smile, shut eyes
      const hx=x-13,hy=y-3-br*.4;S.blob([[hx-5,y+4,5,3,TQ],[hx+5,y+5,5,3,TQ]],1);for(const a of[-8,-5,-2])S.part([[hx+a,y+5,'#fffbe0'],[hx+a,y+6,'#fffbe0']]);
      S.limb([hx+4,hy-6],[hx+10,hy-14],3.4,1.6,GOLD,1).limb([hx,hy-7],[hx+3,hy-15],3.4,1.6,GOLD,1);S.shard(hx+7,hy-2,9,6,-10,CRI,1);
      S.blob([[hx,hy-1,9.5,7.6,TQ],[hx-8,hy+2,6.4,4.6,TQ]],1,(p,q)=>q>hy+3.4?TB[2]:null);
      S.part([[hx-4,hy-1,INK],[hx-3,hy,INK],[hx-2,hy,INK],[hx-1,hy,INK],[hx,hy-1,INK],[hx-13,hy+1,TQ[0]],[hx-11,hy,TQ[0]],...line([hx-13,hy+4],[hx-5,hy+4],TQ[0]),[hx-4,hy+3,TQ[0]],[hx+1,hy+2,'#ff9cb0'],[hx+2,hy+2,'#ff9cb0'],[hx+2,hy+3,'#ff9cb0'],[hx-9,hy+5,'#ffffff']]);
      // a warm breath, and a crown that has slipped over one horn
      const o=[],t=f/6;for(let k=0;k<2;k++){const q=mod(t+k*.5,1);if(q<.8)o.push([hx-16-q*9,hy+1-q*6,'#ffffff'],[hx-17-q*9,hy+1-q*6,'#ffe9c0'],[hx-16-q*9,hy-q*6,'#ffe9c0'])}air(S,o);
      S.part(scan(hx-3,hy-13,hx+7,hy-6,(p,q)=>{const a=p-hx-2,b=q-hy+6-a*.28;return abs(a)>4.6||b>0||b<-2.6-(mod(a+4.5,3)<1?2.4:mod(a+4.5,3)<2?1:0)?null:b>-1.4?GOLD[1]:b<-3?GOLD[3]:GOLD[2]}),1).part([[hx+2,hy-7,CRI[2]]])}
    // coins that have rolled away
    for(const[a,b]of[[-50,-2],[-37,-2],[-3,-2],[23,-2],[50,-2]])S.part(scan(X+a-3,G+b-1,X+a+3,G+b+1,(x,y)=>((x-X-a)/3.4)**2+((y-G-b)/1.7)**2<=1?(y<G+b?GOLD[3]:GOLD[2]):null),1);
    // gleams here and there
    [[X-35,G-20,3],[X+4,G-33,2],[X+44,G-57,3],[X-24,G-51,2],[X+30,G-17,2],[X-14,G-24,2],[X+40,G-27,2],[X-43,G-26,2]].forEach(([x,y,r],i)=>{const q=mod(f+i*2+(i>2?1:0),6);if(q<3)twinkle(S,x,y,'#fff6c4',[1,r,1][q])});
  }];
}
