'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('./monster-art.js'),require('./more-monsters.js'));
// The village square: a snowy place at night, warm wherever there is a light. Everything is drawn once and kept.
// Things stand on (x,y), the spot where they touch the ground; whoever stands lower on the screen is in front.
const SQ={W:560,H:420,TOP:136, // the size of the place, and how far up people can walk
  tree:[280,236],castle:[262,112],pond:[436,322,84,36],fire:[118,336],stall:[84,212],table:[262,356],cat:[486,222],lamps:[[200,262],[360,262],[208,400],[20,290]],pines:[[14,418],[64,424],[552,424],[498,428]],ball:[338,392],board:[378,188],sled:[438,166],hole:[424,301],sign:[454,285],fort:[424,394],rope:[150,394],
  houses:[[30,134,0],[170,128,1],[352,126,2],[520,136,0]]};
// what people walk around: middle, half width, half height
const SQ_SOLID=[[280,232,30,11],[118,334,18,9],[84,208,42,12],[262,354,22,9],[486,219,34,9],[378,187,15,6],[438,165,27,8],[424,301,12,4],[454,284,9,4],[424,392,27,8],[150,393,27,5],[338,391,18,7]];
const onPond=(x,y,k=1)=>((x-SQ.pond[0])/SQ.pond[2])**2+((y-SQ.pond[1])/SQ.pond[3])**2<k;

const SquareArt=(()=>{
  const C={wood:MORE_C.wood,bark:MORE_C.bark,pine:['#0f2f38','#1a5046','#2c7653','#5cab6c'],snow:MON_C.snow,red:MON_C.red,gold:MORE_C.gold,stone:['#4a5a8c','#7085b8','#93a8d4','#b9cbea'],wall:['#4b2f3f','#6d4650','#8d6058','#b28570'],blue:['#26386f','#3b5596','#5a7cc0','#8fb0e6'],plum:['#43254a','#68386a','#8f5288','#b97bab']};
  const rand=(x,y,s=0)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s+3,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  const smooth=(x,y,s)=>{const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,u=f*f*(3-2*f),v=g*g*(3-2*g);return(rand(a,b,s)*(1-u)+rand(a+1,b,s)*u)*(1-v)+(rand(a,b+1,s)*(1-u)+rand(a+1,b+1,s)*u)*v};
  const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47),dith=(x,y)=>BAYER[(y&3)*4+(x&3)];
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*k).toString(16).padStart(2,'0')).join('')};
  const PATHS=[[280,250,262,420],[200,240,92,226],[220,268,124,322],[350,262,430,300],[330,222,378,196],[230,214,174,140],[326,212,356,138],[370,246,484,232]];
  const near=(x,y,[a,b,c,d])=>{const dx=c-a,dy=(d-b)*1.7,px=x-a,py=(y-b)*1.7,t=Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy)));return Math.hypot(px-dx*t,py-dy*t)};

  // every room has its own sky: snow clouds, northern lights, a full moon, sunrise
  const SKIES=[['#0a0f2c','#0e183f','#142555','#1d386f','#2c568f'],['#070b24','#0b1436','#10204a','#173160','#1f4a78'],['#10123c','#1b1d56','#2a2f74','#3f4b98','#6274be'],['#2b2f6b','#5b4a94','#b0659a','#f0906f','#ffd08a']];
  const HILLS=[['#9fb9dd','#d8e6fa','#1c3367','#24407a','#8aa6d2','#c3d5f0','#10214a','#162a57'],['#8fb4d8','#cfe9f5','#152b5c','#1c386e','#7aa0c8','#b5d3ea','#0c1c42','#11244f'],['#aeb6ec','#e9ecff','#2a2f72','#353c86','#969fd8','#d0d6f8','#191c50','#20255e'],['#e6a3ae','#ffe3cf','#54407e','#6a4c8a','#c68ab0','#f4bfb4','#33295e','#3f316a']];
  function sky(room,W,top,g=Array.from({length:top},()=>Array(W))){
    const SKY=SKIES[room],M=HILLS[room],tall=top/104;
    const peak=(x,s,h,w)=>{let v=0;for(let i=-1;i<W/w+2;i++){const cx=(i+rand(i,s)*.7)*w,t=1-Math.abs(x-cx)/(w*(.7+rand(i,s+1)*.5));v=Math.max(v,t*(.6+rand(i,s+2)*.4))}return v*h*tall};
    const bx=Math.round(W*(room===3?.5:.62)),by=Math.round(top*(room===3?.56:.3)),br=Math.round((room===3?19:15)*Math.sqrt(tall));
    for(let x=0;x<W;x++){const pa=peak(x,5,66,62),pb=peak(x,9,34,38),a=top-pa-8,b=top-pb-6,ua=peak(x+1,5,66,62)>pa,ub=peak(x+1,9,34,38)>pb;
      for(let y=0;y<top;y++){const k=Math.max(0,Math.min(4,Math.floor(y/top*5+dith(x,y)*.8)));let c=SKY[k];const r=rand(x,y,1);if(room<3&&r>(room===1?.985:.9965)&&y<top*.77)c=r>.999||room===1&&r>.996?'#ffffff':'#8fa9dd';
        if(room===1)for(const[q,s,A]of[[.2,3,['#1c5a6a','#2f8f86','#62cfa0']],[.4,8,['#2f3a78','#5a4a9c','#9a6fcc']]]){const m=top*q+Math.sin(x/37+s)*top*.09+Math.sin(x/15+s)*2,u=(y-m+dith(x,y)*5)/(top*.2)*(.8+smooth(x/5,0,s)*.8);if(u>-.12&&u<1)c=A[u<.22?2:u<.55?1:0]}
        if(room>1){const d=Math.hypot(x-bx,y-by),e=d+dith(x,y)*5;if(e<br*1.5&&d>=br)c=mix(c,room===3?'#ffe7a0':'#b9c6ff',.4);else if(e<br*2.2&&d>=br)c=mix(c,room===3?'#ffd080':'#8f9cf0',.2);if(d<br)c=room===3?(y<by?'#fff6cf':'#ffe08a'):Math.hypot(x-bx+br*.35,y-by+br*.2)<br*.28||Math.hypot(x-bx-br*.4,y-by-br*.3)<br*.2||Math.hypot(x-bx-br*.2,y-by+br*.55)<br*.13?'#d9d3b4':d>br-2?'#e8e2c4':'#fff9e0'}
        if(y>=a){const up=ua;c=y-a<(9+(x%5<2?3:x%3))*tall?(up?M[0]:M[1]):up?M[2]:M[3]}
        if(y>=b){const up=ub;c=y-b<(4+x%3)*tall?(up?M[4]:M[5]):up?M[6]:M[7]}g[y][x]=c}}
    return g;
  }
  function ground(room=0){
    const W=SQ.W,H=SQ.H,top=104,g=Array.from({length:H},()=>Array(W));sky(room,W,top,g);const dawn=new Map(),TINT=[null,['#5ad0c8',.13],['#5a62c8',.2],['#ffbfa0',.17]][room],warm=c=>{let v=dawn.get(c);if(!v)dawn.set(c,v=mix(c,...TINT));return v}; // the light of each room lies on its snow
    // far pines
    for(let x=4;x<W;x+=7+Math.floor(rand(x,2)*9)){const n=14+Math.floor(rand(x,4)*9);for(let j=0;j<n;j++){const wd=Math.round(1+j%5*.8+j*.2);for(let i=-wd;i<=wd;i++){const X=x+i,Y=top+3-n+j;if(X>=0&&X<W&&Y<top)g[Y][X]=j%5===0&&i<1?'#b7cbea':i>0?'#0c2940':'#123a52'}}}
    const LIGHT=[[SQ.fire[0],SQ.fire[1],62,1],[SQ.stall[0],SQ.stall[1]+16,66,.8],[SQ.tree[0],SQ.tree[1]+8,80,.62],[SQ.table[0]+30,SQ.table[1]+2,40,.6],[30,142,36,.6],[170,136,36,.6],[352,134,36,.6],[520,144,36,.6],[SQ.cat[0]-4,SQ.cat[1]+4,48,.4]];
    for(let y=top;y<H;y++)for(let x=0;x<W;x++){
      const n=smooth(x/90,y/20,1)*.8+smooth(x/34,y/9,2)*.2+dith(x,y)*.1;let c=n>.66?'#cfdff7':n>.4?'#c0d2f0':n>.24?'#b2c6ea':'#a6bce4';
      if(rand(x,y,5)>.995)c='#ffffff';
      // trodden stones: the round plaza and the paths, with snow lying in the gaps
      const wob=(smooth(x/9,y/5,7)-.5)*11,pl=Math.sqrt(((x-280)/112)**2+((y-236)/50)**2)*50+wob*.5-50,d=Math.min(pl,...PATHS.map(p=>near(x,y,p)-11+wob));
      if(d<0){const row=Math.floor(y/7),off=row%2*7+Math.floor(rand(row,1)*4),col=Math.floor((x+off)/14),jx=(x+off)%14,jy=y%7,v=rand(col,row,8);
        c=jy===6||jx===13?'#6478ac':jy===0||jx===0?'#b4c6e8':v>.7?'#9fb3dc':v>.3?'#8ea3cf':'#8095c4';if(v>.86&&smooth(x/4,y/3,11)>.4)c='#c6d7f1';if(d>-4&&rand(x,y,9)<(d+4)/4)c='#bdd0ee'}
      else if(d<2)c='#93aad7';
      // the pond
      const q=Math.sqrt(((x-SQ.pond[0])/SQ.pond[2])**2+((y-SQ.pond[1])/SQ.pond[3])**2)+(smooth(x/13,y/8,4)-.5)*.05;
      if(q<1.09&&q>=1.0)c=y<SQ.pond[1]?'#8ea6d4':'#f1f7ff';
      if(q<1){const s=(x+y*2.2)%74,k=(x*.6-y*1.9+400)%97;c=q>.95?'#4d8fc6':y<SQ.pond[1]-SQ.pond[3]*.62?'#5f9fd2':'#7fc0e8';if(s<9&&q<.86)c='#a5dcf6';if(s>13&&s<16&&q<.86)c='#a5dcf6';if(k<1.2&&q<.8&&smooth(x/12,y/8,3)>.45)c='#d9f4ff';if(smooth(x/24,y/11,6)>.68&&q<.9)c='#6cb0de';const o=((x-SQ.hole[0])/11)**2+((y-SQ.hole[1])/4.2)**2;if(o<1.6)c=o<1?(y<SQ.hole[1]-2?'#0a1c40':'#143a70'):'#eaf6ff'}
      if(TINT)c=warm(c);
      // light from the fire and the windows
      let l=0;for(const[a,b,r,p]of LIGHT){const e=1-Math.hypot(x-a,(y-b)*1.9)/r;if(e>0)l=Math.max(l,e*p)}
      const st=Math.floor(Math.min(.99,l+dith(x,y)*.16)*5);if(st>0)c=mix(c,['','#e6cfd8','#f6cfae','#ffd694','#ffe6a6'][st],[0,.5,.6,.68,.78][st]);
      g[y][x]=c;
    }
    return g;
  }

  const ramp=(r,l)=>r[l>.62?3:l>.1?2:l>-.45?1:0];
  // a timber house with a thick roof of snow
  function house(kind){
    const S=pxSheet(92,92),X=46,G=88,w=30,hw=[C.wall,C.blue,C.plum][kind],o=[];
    for(let y=G-34;y<=G;y++)for(let x=X-w;x<=X+w;x++){const b=(x-X+w)%20<2||y===G-34||y>G-2,k=(y-G)%6===0;o.push([x,y,b?C.wood[1]:hw[k?0:x<X-w+6?2:1]])}S.part(o);
    const win=(x,y,a,b)=>{const p=[];for(let j=0;j<b;j++)for(let i=0;i<a;i++){const f=i===0||j===0||i===a-1||j===b-1,m=i===a>>1||j===b>>1;p.push([x+i,y+j,f?C.wood[0]:m?C.wood[2]:i+j<(a+b)/2.6?'#fff0b0':'#ffc857'])}S.part(p);S.part(Array.from({length:a+2},(_,i)=>[x-1+i,y+b,C.snow[3]]).concat(Array.from({length:a},(_,i)=>[x+i,y+b+1,C.snow[1]])))};
    win(X-25,G-25,13,12);win(X+12,G-25,13,12);
    const dr=[];for(let j=0;j<22;j++)for(let i=-6;i<=6;i++)if(j>2||Math.abs(i)<5)dr.push([X+i,G-21+j,Math.abs(i)===6?C.wood[0]:i%4===0?C.wood[1]:C.wood[2]]);S.part(dr,1);S.part([[X+3,G-10,'#ffe27a'],[X+3,G-9,'#b5651d']]);
    for(let a=0;a<14;a++){const t=a/14*6.283,q=Math.round(X+Math.cos(t)*3),e=Math.round(G-14+Math.sin(t)*3);S.part([[q,e,a%4===0?'#e4604f':C.pine[2]],[q,e+1,C.pine[1]]])} // a wreath
    const ch=[];for(let j=0;j<20;j++)for(let i=0;i<9;i++)ch.push([X+14+i,G-74+j,(j%4===3||(i+(j>>2)%2*4)%6===5)?'#4b2f3f':i<4?'#a8685c':'#8d5550']);for(let i=-1;i<10;i++)for(let j=0;j<3;j++)ch.push([X+14+i,G-76+j,C.snow[j?2:3]]);S.part(ch);
    const rf=[];for(let j=0;j<32;j++){const half=12+j*.86;for(let i=-Math.round(half);i<=half;i++){const u=i/half,drip=j>=27&&Math.sin(i*.7+kind)*2.4+29<j;if(drip)continue;const l=-u*.5+(1-j/32)*.6+(smooth(i/7+9,j/5,kind+20)-.5)*.6;rf.push([X+i,G-64+j,j>25?C.snow[l>.1?2:1]:ramp(C.snow,l+.18)])}}S.part(rf,1);
    for(let i=-34;i<=34;i+=1){const n=Math.floor(rand(i>>1,kind,3)*8)-4;if(n>0)S.part(Array.from({length:n},(_,j)=>[X+i,G-34+j,j<n-1?'#d3ecff':'#ffffff']))}
    return S.done();
  }
  // the great tree in the middle. Its lights are put on afterwards, so they can twinkle
  const TIERS=[[22,15],[40,23],[61,32],[84,41],[108,49]],BULBS=[];
  TIERS.forEach(([b,w],t)=>{const n=3+t;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1;BULBS.push([Math.round(u*w*.82),b-4-Math.round((1-u*u)*-4)-2,(t*2+i)%4])}});
  function tree(){
    const S=pxSheet(124,134),X=62;S.part(Array.from({length:20},(_,j)=>Array.from({length:21},(_,i)=>Math.abs(i-10)>8+Math.max(0,j-12)*.4?null:[X-10+i,110+j,C.bark[i<6?3:i<11?2:i<16?1:0]]).filter(Boolean)).flat());
    for(let t=TIERS.length-1;t>=0;t--){const[b,w]=TIERS[t],y0=t?TIERS[t-1][0]-11:2,o=[],sn=[];
      for(let y=y0;y<=b+8;y++){const u=(y-y0)/(b-y0),half=u<1?1+w*Math.pow(u,.85):w;
        for(let x=-Math.ceil(half)-1;x<=half+1;x++){const v=x/w,edge=b+(1-v*v)*6-3+((x+60)%7<3?0:2.6)-(Math.abs(v)>.85?2:0);if(Math.abs(x)>half+rand(y>>1,t,x<0?1:2)*1.8-.6||y>edge)continue;
          const tx=((x*3+y*5+t*7)%11+11)%11,l=-x/w*.75+.2-(u>.75?.35:0)+(tx<3?.45:tx>8?-.4:0);o.push([X+x,y,ramp(C.pine,l)]);
          const s=smooth(x/7+30,y/4,t+40);if(x<half*.72&&(y-y0<(t?14:9)+s*5-3&&u<.55&&s>.36||y>edge-2.6&&s>.56))sn.push([X+x,y,C.snow[x>w*.2?1:y>edge-1?1:x>-w*.3?2:3]])}}
      S.part(o,1);S.part(sn)}
    // red ribbon, wound round
    for(let t=1;t<5;t++){const[b,w]=TIERS[t],o=[];for(let x=-w*.86;x<=w*.8;x++){const y=b-13+Math.sin((x/w+1)*1.35)*7;for(let j=0;j<3;j++)o.push([X+x,y+j,C.red[j?j>1?0:1:2]])}S.part(o)}
    return S.done();
  }
  // a food stall with a striped roof. Somebody stands behind the counter (drawn between back and front)
  function stall(){
    const B=pxSheet(104,84),F=pxSheet(104,84),X=52,G=80,box=(S,x,y,w,h,r,sep)=>S.part(Array.from({length:h},(_,j)=>Array.from({length:w},(_,i)=>[x+i,y+j,r[i<1||j<1?3:i>w-2||j>h-2?0:(j%5===4)?1:2]])).flat(),sep);
    box(B,X-38,G-52,76,40,['#241530','#34203f','#452b4c','#5a3a58']);B.part([0,1,2,3,4].flatMap(i=>Array.from({length:10},(_,k)=>[X-31+i*14+k%5,G-46+(k>4?1:0),k%5?'#ffd98f':'#ffb52e'])));
    box(F,X-41,G-60,4,60,C.wood);box(F,X+37,G-60,4,60,C.wood);box(F,X-43,G-24,86,5,C.wood,1);box(F,X-40,G-19,80,18,['#7a4426','#8a4f2c','#a8683a','#c78a50']);
    // little cakes shaped like fish, and steaming cups
    for(let i=0;i<4;i++)F.blob([[X-30+i*11,G-26,4.2,2.6,C.gold],[X-25+i*11,G-26.5,1.8,2.6,C.gold]],1).part([[X-32+i*11,G-27,'#4a2618']]);
    for(let i=0;i<3;i++)F.part([0,1,2,3,4].flatMap(a=>[0,1,2,3,4].map(b=>[X+18+i*8+a,G-29+b,b===0?'#6d3f2a':a<2?'#ff9a78':'#e4604f'])),1);
    const roof=[];for(let j=0;j<19;j++){const half=39+j*.55;for(let i=-Math.round(half);i<=half;i++){const st=Math.floor((i/half*44+176)/11),sc=j>13&&Math.abs(((i/half*44+176)%11)-5.5)>(19-j)*1.25;if(sc)continue;roof.push([X+i,G-72+j,(st%2?C.red:C.snow)[j>13?1:j<4?3:2]])}}F.part(roof,1);
    const sn=[];for(let i=-37;i<=37;i++){const n=3+smooth(i/8+20,1,60)*5;for(let j=0;j<n;j++)sn.push([X+i,G-75+j,C.snow[j>n-2?1:3]])}F.part(sn);
    for(const x of[X-44,X+44])F.blob([[x,G-45,5,6.5,C.red]],1,(a,b,t)=>(b-G)%3===0?C.red[0]:['#b93a3f','#e4604f','#ff9a5c','#ffd98f'][t]).part([[x-1,G-52,'#171a2c'],[x,G-52,'#171a2c'],[x+1,G-52,'#171a2c'],[x,G-38,'#171a2c']]);
    return[B.done(),F.done()];
  }
  function logs(){ // round the fire: two logs to sit on and a ring of stones
    const S=pxSheet(100,40),X=50,G=24;for(const[a,b,c,d]of[[10,22,22,31],[90,22,78,31]])S.limb([a,b],[c,d],9,9,C.bark,1).blob([[c,d,4,4,C.gold]],1,(x,y,t)=>Math.hypot(x-c,y-d)<1.5?C.bark[2]:Math.hypot(x-c,y-d)<2.8?'#e0b47a':'#b98656').limb([a-1,b-4],[c-2,d-4.5],3,3,C.snow);
    for(let i=0;i<11;i++){const t=i/11*6.283+.2;S.blob([[X+Math.cos(t)*15,G+Math.sin(t)*6,3.6,3,C.stone]],1)}
    S.limb([X-9,G+1],[X+8,G-5],4.5,4.5,C.bark,1).limb([X+9,G+1],[X-8,G-5],4.5,4.5,C.bark,1);return S.done();
  }
  function table(){ // a board game, waiting for two players
    const S=pxSheet(80,50),X=40,G=44;for(const s of[-1,1])S.blob([[X+s*27,G-5,8,7,C.red]],1).blob([[X+s*27,G-10,8,3.6,C.red]],1);
    S.limb([X-12,G-12],[X-12,G-1],4,4,C.wood,1).limb([X+12,G-12],[X+12,G-1],4,4,C.wood,1);
    S.part(Array.from({length:22},(_,j)=>Array.from({length:43},(_,i)=>{const sl=(21-j)*.18;return i<sl||i>42-sl?null:[X-21+i,G-31+j,j>17?C.wood[j>19?0:1]:C.wood[i<3?3:2]]}).filter(Boolean)).flat(),1);
    for(let r=0;r<6;r++)for(let c=0;c<8;c++)for(let j=0;j<2;j++)for(let i=0;i<4;i++)S.part([[X-16+c*4+i,G-28+r*2+j,(r+c)%2?'#2d7a55':'#54ab78']]);
    for(const[c,r,k]of[[3,2,0],[4,2,1],[3,3,1],[4,3,0],[5,3,0],[2,1,1]])S.part([[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]].map(([a,b])=>[X-16+c*4+a,G-28+r*2+b-(b?0:0),k?(b?'#c4d8f3':'#ffffff'):(b?'#0c1030':'#39406b')]));
    return S.done();
  }
  function board(){const S=pxSheet(50,52),X=25,G=48;S.limb([X-14,G-30],[X-14,G],4,4,C.wood,1).limb([X+14,G-30],[X+14,G],4,4,C.wood,1);
    S.part(Array.from({length:22},(_,j)=>Array.from({length:37},(_,i)=>[X-18+i,G-34+j,i<2||j<2||i>34||j>19?C.wood[2]:C.wood[j%6===0?0:1]])).flat(),1);
    for(const[x,y,w,h,c]of[[-14,-30,10,12,'#fff6dc'],[-2,-29,9,8,'#ffd0da'],[9,-30,7,11,'#d3ecff'],[-1,-19,8,4,'#fff0a8']])S.part(Array.from({length:h},(_,j)=>Array.from({length:w},(_,i)=>[X+x+i,G+y+j,j>1&&j%3===0&&i>0&&i<w-2?'#7d86ad':c])).flat(),1).part([[X+x+(w>>1),G+y,'#e4604f']]);
    S.part(Array.from({length:41},(_,i)=>{const n=3+smooth(i/6,2,70)*4;return Array.from({length:Math.round(n)},(_,j)=>[X-20+i,G-38+j,C.snow[j>n-2?1:3]])}).flat(),1);return S.done()}
  function lamp(){const S=pxSheet(26,72),X=13,G=68;S.limb([X,G-46],[X,G],3,3.4,MON_C.coal,1).blob([[X,G-1,5,2.6,C.snow]],1);
    S.part(Array.from({length:13},(_,j)=>Array.from({length:11},(_,i)=>[X-5+i,G-58+j,i%5===0||j===12?MON_C.coal[1]:j<5?'#fff0b0':'#ffc857'])).flat(),1).blob([[X,G-59,8,4,C.snow]],1);return S.done()}
  function pine(n){const S=pxSheet(70,100),X=35,G=94;S.limb([X,G-12],[X,G],7,7,C.bark);for(let t=3;t>=0;t--){const b=G-76+t*21+3,w=11+t*6,y0=b-26,o=[],s=[];for(let y=y0;y<=b+3;y++)for(let x=-w;x<=w;x++){const u=(y-y0)/26,h=1+w*Math.min(1,u),e=b+((x+60+n)%6<3?0:2.5);if(Math.abs(x)>h||y>e)continue;const k=((x*3+y*5+n)%11+11)%11;o.push([X+x,y,ramp(C.pine,-x/w*.7+(k<3?.3:k>8?-.5:-.1))]);if(smooth(x/6+n*9,y/4,t+80)>.5&&u<.75&&x<w*.5)s.push([X+x,y,C.snow[x>0?1:x<-w*.4?3:2]])}S.part(o,1).part(s)}return S.done()}
  // a sled from the side, its front to the right. The rider sits on the boards
  function sled(c){const S=pxSheet(50,22),r=MON_C.coal;S.limb([9,18],[38,18],2.4,2.4,r).limb([38,18],[44,13],2.4,2.4,r).limb([44,13],[42,8],2.4,2.4,r);for(const x of[14,32])S.limb([x,12],[x,17],2.4,2.4,r);S.limb([8,11],[39,11],4.4,4.4,c,1);return S.done()}
  // where races start: a heap of snow, two sleds and a chequered flag
  function sledStand(){
    const S=pxSheet(86,70),X=43,G=64;S.blob([[X-6,G-6,32,12,C.snow],[X+10,G-12,22,15,C.snow],[X+22,G-4,16,8,C.snow]],0);
    S.limb([X+16,G-56],[X+16,G-16],3,3,C.wood,1);const f=[];for(let j=0;j<16;j++)for(let i=0;i<24;i++)f.push([X+18+i,G-56+j+Math.round(Math.sin(i*.35)*1.5),((i>>2)+(j>>2))%2?'#1b2550':'#ffffff']);S.part(f,1).blob([[X+16,G-58,2.6,2.6,C.gold]],1);
    const put=(g,ax,ay)=>S.part(g.flatMap((r,y)=>r.flatMap((c,x)=>c?[[ax+x,ay+y,c]]:[])));put(sled(MON_C.red),X-32,G-38);put(sled(['#1f4a8a','#2f6fc4','#57a5ee','#a9d8ff']),X-40,G-22);return S.done();
  }
  // the fishing place: a board with a fish on it, and a bucket
  function sign(){
    const S=pxSheet(44,48),X=20,G=44,box=(x,y,w,h,r)=>Array.from({length:w*h},(_,i)=>{const a=i%w,b=Math.floor(i/w);return[x+a,y+b,b===0||a===0?r[3]:b===h-1||a===w-1?r[0]:b%5===4?r[1]:r[2]]});S.limb([X,G-26],[X,G],3.4,3.4,C.wood,1).part(box(X-15,G-41,31,18,C.wood),1);const r=['#1f5a8a','#2f8fc4','#63c4ee','#c2f0ff'];
    S.blob([[X-9,G-35,3.4,3.4,r],[X-9,G-29,3.4,3.4,r]],1).blob([[X+1,G-32,9,5.4,r]],1).part([[X+6,G-34,'#0c1335'],[X+6,G-33,'#0c1335']]);
    S.part(Array.from({length:33},(_,i)=>[[X-16+i,G-43+(i%7>4?1:0),'#ffffff'],[X-16+i,G-42,'#e3eefc'],[X-16+i,G-41,'#b9cdec']]).flat());
    S.part(box(X+6,G-9,12,9,C.blue),1).part(box(X+5,G-11,14,3,C.blue),1);return S.done();
  }
  // a low wall of snow blocks, a heap to fall into, and the two places in the square where those games begin
  const blocks=(x0,G,w,rows)=>{const o=[];for(let j=0;j<rows*7;j++){const r=Math.floor(j/7),a=Math.abs(r)*2;for(let i=a;i<w-a;i++){const k=(i+r*5)%12;o.push([x0+i,G-1-j,j%7===0||k===0?C.snow[0]:j%7===6||k===1?C.snow[3]:r%2?C.snow[2]:'#cfe0f7'])}}return o};
  function fort(){const S=pxSheet(34,24);S.part(blocks(2,22,30,2),1).blob([[12,22-14,7,3,C.snow],[21,22-14,6,3,C.snow]]);return S.done()}
  function heap(){const S=pxSheet(40,18);S.blob([[12,12,10,7,C.snow],[27,12,10,8,C.snow],[20,14,15,7,C.snow]],1);return S.done()}
  function fortPlace(){
    const S=pxSheet(72,56),X=36,G=52;S.limb([X-22,G-42],[X-22,G-10],2.6,2.6,C.wood,1);const f=[];for(let j=0;j<11;j++)for(let i=0;i<17-Math.abs(j-5);i++)f.push([X-20+i,G-42+j+Math.round(Math.sin(i*.4)),j<3?C.red[3]:j>8?C.red[1]:C.red[2]]);S.part(f,1);
    S.part(blocks(X-27,G,54,3),1).blob([[X-12,G-21,10,3.4,C.snow],[X+10,G-21,12,3.4,C.snow]]);for(const[a,b]of[[10,0],[19,0],[28,0],[14.5,-7],[23.5,-7],[19,-14]])S.blob([[X+a-3,G-4+b,5,5,C.snow]],1);return S.done();
  }
  function ropePlace(){
    const S=pxSheet(72,36),X=36,G=32;for(const a of[-26,26])S.limb([X+a,G-20],[X+a,G],4,4,C.wood,1).blob([[X+a,G-21,4,2.4,C.snow]]);
    const r=[];for(let i=-26;i<=26;i++){const y=G-15+Math.round((1-(i/26)**2)*7);for(let j=0;j<4;j++)r.push([X+i,y+j,j===3?C.wood[0]:(i+j+60)%5<2?C.wood[3]:C.wood[2]])}S.part(r,1).part(Array.from({length:40},(_,i)=>[X-2+i%5,G-10+Math.floor(i/5),i<5?C.red[3]:C.red[2]]),1);return S.done();
  }
  // flames: a pure function of the tick
  function flame(put,x,y,k){for(let j=0;j<24;j++)for(let i=-9;i<=9;i++){const u=j/24,sway=Math.sin(k*.5+j*.32)*u*3.4,w=(7.6-Math.abs(u-.16)*9.2)+Math.sin(k*.9+j*.8)*1.1,d=Math.abs(i-sway)/w;if(w<=0||d>1)continue;put(x+i,y-j,d<.35&&u<.4?'#ffffff':d<.6&&u<.6?'#ffe27a':d<.84?'#ffb52e':'#f0642c')}
    for(let i=0;i<5;i++){const u=((k+i*11)%46)/46;put(x+Math.round(Math.sin(k*.12+i*2)*7*u+(i-2)*3),y-20-Math.round(u*40),u<.5?'#ffe27a':'#f58a3c')}}
  return{C,fort,heap,fortPlace,ropePlace,sled,sledStand,sign,sky,ground,house,tree,stall,logs,table,board,lamp,pine,flame,BULBS,rand,smooth};
})();
if(typeof module!=='undefined')module.exports={SquareArt,SQ,SQ_SOLID,onPond};
