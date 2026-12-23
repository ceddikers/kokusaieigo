'use strict';
// Cyber Tokyo (the fourth collection, 12/23): cyberwall, cyberfloor, circuitrug, capsulebed, holosign, ramenbot, datascreen, skytraffic, minidrone, and the air.
// Dark indigo things with one light in them all, electric cyan; magenta is the second light, small yellow marks warn, and warm light shows where somebody lives.
{
  const M=HOME_MORE,{art,frames:FR,pace:PACE,glow:GLOW,toy:TOY}=M,{fill,poly,dots,air,tube,twinkle,steam,rnd}=M.tools,{persp,dith}=M.pat;
  const{PI,sin,cos,round:R,floor:F,abs,hypot:hyp,max,min,sqrt}=Math,md=(a,b)=>((a%b)+b)%b;
  const AR=['#141030','#262052','#413a88','#8480dc'],SH=['#3a3278','#6a64c0','#a8a4f4','#e8e8ff'],CY=['#0a6cb8','#12b4f0','#5cf0ff','#d8ffff'],MG=['#8a1080','#f02ca8','#ff7cd4','#ffd8f4'],WH=['#7a78b8','#b8b8e8','#e8ecff','#ffffff'],
    WARM=['#e07a4c','#ffb070','#ffd8a0','#fff4d8'],YE='#e8ff3a',W='#ffffff';
  const box=(S,x,y,w,h,r,sep=1)=>fill(S,x,y,x+w-1,y+h-1,(a,b)=>r[b===y||a===x?3:b===y+h-1||a===x+w-1?0:a-x>w*.66?1:2],sep);
  const inR=(x,y,x0,y0,x1,y1,r)=>{const a=max(x0+r-x,x-(x1-r),0),b=max(y0+r-y,y-(y1-r),0);return x>=x0&&x<=x1&&y>=y0&&y<=y1&&hyp(a,b)<=r+.2}; // inside a box with round corners
  // small pictures used as signs: no letters, only shapes
  const ICON={
    bowl:['..x..x..x.','..x..x..x.','..........','xxxxxxxxxx','x........x','.x......x.','..xxxxxx..','...xxxx...'],
    fish:['...xxx....','..x...xx.x','.x.x....xx','x.......xx','.x......xx','..x...xx.x','...xxx....'],
    cat:['x......x','xx....xx','x.xxxx.x','x......x','x.x..x.x','x......x','.x.xx.x.','..xxxx..'],
    heart:['.xx..xx.','x..xx..x','x......x','.x....x.','..x..x..','...xx...'],
    star:['...x...','...x...','xxx.xxx','.x...x.','.x.x.x.','.xx.xx.'],
    drop:['...x...','..x.x..','.x...x.','x.....x','x.....x','.x...x.','..xxx..'],
    note:['..xxxx','..x..x','..x..x','xxx.xx','xxx.xx'],
    bolt:['...xx','..xx.','.xxxx','...x.','..x..','.x...'],
  };

  // ================= the wall: one long window over the city on a night of rain; under it, plain dark panels
  const CW=480,CH=70;let sheet;
  const city=()=>{if(sheet)return sheet;const g=Array.from({length:CH},()=>Array(CW).fill(null)),P=(x,y,c)=>{x=md(R(x),CW);y=R(y);if(c&&y>=0&&y<CH)g[y][x]=c},rect=(x,y,w,h,f)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,typeof f==='string'?f:f(i,j))},r=(a,b)=>rnd(a,b,91);
    // the sky, lit from below by the streets
    const SKY=['#0e0b2c','#15103c','#20144e','#331a62','#501f78','#78288a','#a8389a'];
    for(let y=0;y<CH;y++)for(let x=0;x<CW;x++)g[y][x]=SKY[max(0,min(6,F(Math.pow(y/62,1.35)*6.4+dith(x,y)*.95)))];
    // a great low moon behind it all, in bands
    for(let y=-19;y<=19;y++)for(let x=-19;x<=19;x++)if(hyp(x,y)<=18.5){const Y=y+34;if(y>2&&md(y,5)<(y>10?2:1))continue;P(203+x,Y,y<-9?'#ffe6c0':y<-1?'#ffb8b0':y<8?'#ff84b8':'#e858b0')}
    // far towers
    for(let x=0,i=0;x<CW;i++){const w=9+F(r(i,1)*11),h=16+F(r(i,2)*26),t=CH-6-h;rect(x,t,w,CH-t,(a,b)=>a===0?'#4c2c86':a>1&&a<w-1&&b>2&&b%3===0&&a%2===0&&r(x+a,b)>.62?'#9a5cc0':'#35206c');if(r(i,3)>.6)rect(x+(w>>1),t-5,1,5,'#35206c');x+=w+F(r(i,4)*5)}
    // the red and white tower
    const tw=274;for(let y=4;y<57;y++){const q=(y-4)/60,h=.6+q*q*11+q*2;for(let a=-F(h);a<=h;a++){const e=abs(a)>h-1.6||md(a+y,5)===0||md(a-y,5)===0||y===34||y===35||y===50;if(e)P(tw+a,y,y===34||y===35||y===50?'#fff0c0':md(F(y/7),2)?(a<0?'#ffd8c8':'#d8a0b8'):a<0?'#ff7a58':'#d83c5c')}}P(tw,3,W);P(tw,2,'#ff5a6a');
    // middle towers, with rows of lit windows
    const LIT=['#5cf0ff','#ffd8a0','#ff9ad8','#8480ff'];
    for(let x=-6,i=40;x<CW-6;i++){const w=15+F(r(i,1)*14),h=20+F(r(i,2)*22),t=CH-h,k=r(i,5);if(!(x>tw-26&&x<tw+4))rect(x,t,w,h,(a,b)=>{if(b===0)return'#6a4cc0';if(a===0)return'#4a3898';if(a===w-1)return'#140f3c';const on=r(F((x+a)/3)+i*7,F(b/3));return a>1&&a<w-2&&b>2&&b%3!==0&&(a-2)%3!==2?(on>.8?LIT[F(k*4)]:on>.66?'#6a58b8':'#2a2068'):'#1f1850'});x+=w+2+F(r(i,4)*12)}
    // a road in the air with the lights of cars on it
    rect(0,57,CW,4,(a,b)=>b===0?'#6a5cc8':b===3?'#0e0b2c':'#2c2468');for(let x=0;x<CW;x+=48)rect(x+10,61,5,9,(a)=>a===0?'#4a3898':'#1a1444');for(let x=0;x<CW;x++){const q=r(x>>2,7);if(q>.82)P(x,56,x&2?'#fff4d8':'#ffd8a0');else if(q<.12)P(x,58,'#ff4a78')}
    // near buildings, almost black, that carry the signs
    const near=[[8,26,14],[58,22,24],[104,30,10],[158,20,30],[222,18,22],[316,24,16],[352,22,30],[392,30,8],[446,24,20]];
    for(const[x,w,t]of near){rect(x,t,w,CH-t,(a,b)=>b===0?'#5a4cb8':a===0?'#3a3080':a===w-1?'#07061a':b%6===5?'#0c0a26':a>2&&a<w-3&&b%6>1&&b%6<4&&r(x+(a>>2),F(b/6))>.8?'#ffc890':'#120f34');rect(x+3,t-3,6,3,'#120f34');rect(x+w-6,t-7,1,7,'#3a3080');P(x+w-6,t-8,'#ff4a78')}
    // a sign: a frame of light with a shape in it, and its glow on the wet air
    const sign=(k,x,y,c,d,fr=1)=>{const m=ICON[k],w=m[0].length,h=m.length;for(let j=-5;j<h+5;j++)for(let i=-5;i<w+5;i++){const o=max(-3-i,i-w-2,-3-j,j-h-2,0);if(o>0&&o<3&&(i+j)%2===0)P(x+i,y+j,d)}
      rect(x-3,y-3,w+6,h+6,(i,j)=>{const e=i===0||j===0||i===w+5||j===h+5,co=(i===0||i===w+5)&&(j===0||j===h+5);return co?null:e&&fr?c[1]:'#0c0a26'});m.forEach((q,j)=>[...q].forEach((z,i)=>z==='x'&&P(x+i,y+j,j<2?c[3]:c[2])))};
    const bars=(x,y,h,c)=>{rect(x,y,6,h,(i,j)=>i===0||i===5||j===0||j===h-1?c[1]:md(j,5)<3?(i===2||i===3?c[3]:c[2]):'#0c0a26')};
    const GR=['#0c7a4a','#1fd890','#8affc0','#e8fff0'],OR=['#a04010','#ff7a2c','#ffb868','#fff0d0'];
    sign('cat',15,22,MG,'#5a1c7c');bars(37,18,22,CY);sign('note',64,32,GR,'#1c4a6a',0);sign('bowl',113,20,OR,'#5c2450');bars(136,14,28,MG);sign('heart',164,38,MG,'#5a1c7c',0);sign('drop',227,30,CY,'#1c3c84');bars(215,34,20,MG);
    sign('fish',322,26,MG,'#5a1c7c');bars(342,20,26,CY);sign('star',359,38,OR,'#5c2450',0);sign('bolt',398,16,CY,'#1c3c84');sign('bowl',404,34,MG,'#5a1c7c');sign('cat',453,28,CY,'#1c3c84');bars(476,24,20,OR);
    // rain: thin slanted lines that lighten what is behind them
    const mix=(c,k)=>'#'+[1,3,5].map((i,j)=>R(parseInt(c.slice(i,i+2),16)*(1-k)+[176,196,255][j]*k).toString(16).padStart(2,'0')).join('');
    for(let i=0;i<210;i++){const x=r(i,11)*CW,y=r(i,12)*(CH+10)-10,n=4+F(r(i,13)*6),k=.2+r(i,14)*.22;for(let j=0;j<n;j++){const X=md(R(x-j*.34),CW),Y=R(y+j);if(Y>=0&&Y<CH)g[Y][X]=mix(g[Y][X],k)}}
    // drops that have run down the glass
    for(let i=0;i<26;i++){const x=F(r(i,21)*CW),y=6+F(r(i,22)*50);P(x,y,'#c8e8ff');P(x,y+1,W);if(i%3===0)for(let j=1;j<6;j++)P(x,y-j,mix(g[max(0,y-j)][x],.22))}
    return sheet=g};
  M.view.cyberwall=1;M.fill.cyberwall=(x,y)=>{const X=md(x-240,CW);
    if(y<5)return y<3?'#1a1540':y===3?CY[2]:'#0c4c96'; // a line of light along the top
    const m=md(X+60,120);if(y<71){if(m<4)return m===0?'#8480dc':m===3?'#0e0b26':'#2a2460';return city()[y-3]&&city()[min(CH-1,y-3)][X]}
    if(y<78)return['#a8a4f4','#6a64c0','#413a88','#1a1540','#5cf0ff','#12b4f0','#15113a'][y-71]; // the sill, with a light under it
    const p=md(X+30,60),j=y-78;if(p===0)return'#15113a';if(p===1)return'#3a3278';if(j<4&&(x+y)%2===0)return'#233a7c';if(md(j,46)===30)return'#1c1746';if(p>50&&p<56&&j>8&&j<14&&j%2)return'#1c1746';return'#272158'};

  // ================= the floor: dark polished tiles, thin lines of light between them, the colours of the window lying in them
  M.fill.cyberfloor=(x,y,d)=>{const{u,v,pu,pv}=persp(x,d),V=v*.62,a=md(u+.5,1),b=md(V,1),i=F(u+.5),j=F(V),la=a<pu*1.05,lb=b<pv*.62*1.05;
    if(la&&lb)return'#a8f8ff';if(la||lb){const e=la?min(b,1-b):min(a,1-a);return e<.16?'#2ca4e0':'#23589c'}
    if(a<pu*2.1||b<pv*.62*2.1)return'#120f34';
    const k=rnd(i+40,j+9,5),sm=rnd(F((x+(d>>3)%2)/6),3,8),f=1-d/40;if(f>0&&sm>.5&&f*1.5>.5+dith(x,y)*.7)return sm>.84?'#4c2078':sm>.7?'#1f3a7c':sm>.6?'#33206a':'#262a70'; // reflections, long and soft
    const g=a+b*.6;return g>.62&&g<.74?'#2b2562':k>.86?'#2a2260':k>.5?'#1f1a4c':'#1b1644'};

  // ================= the rug: a round circuit board. Lines run out from a chip that is pleased with itself
  {
    const seg=(x,y,p)=>{let m=9;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],dx=c-a,dy=d-b,t=max(0,min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));m=min(m,hyp(x-a-dx*t,y-b-dy*t))}return m};
    // in one quarter; the other three are the same, turned over
    const L=[[[.12,.3],[.12,.8]],[[.36,.3],[.36,.46],[.6,.7],[.6,.76]],[[.6,.3],[.92,.6],[1.2,.6]],[[.74,.2],[1.02,.2],[1.24,.4],[1.6,.4]],[[.74,.06],[1.5,.06],[1.64,.18],[1.96,.18]]];
    M.rug.circuitrug=(u,v,r)=>{const X=u*2.4,x=abs(X),y=abs(v);
      if(r>.955)return v+u<-.3?CY[3]:CY[2];if(r>.9)return'#141030';if(r>.865)return u+v<0?MG[1]:'#b01c90';
      if(x<.76&&y<.32){if(x>.7||y>.27)return X+v<-.2?'#8480dc':'#413a88';const ex=abs(x-.3);if(v<.02&&v>-.17&&ex<.06)return CY[3];if(v>.08&&v<.14&&x<.12||v>.03&&v<.1&&x>.1&&x<.17)return CY[2];if(v>.03&&v<.1&&abs(x-.46)<.06)return MG[1];return'#141030'}
      if((abs(md(x,.24)-.12)<.045&&x<.7&&y<.4)||(abs(md(y,.14)-.06)<.03&&y<.25&&x<.84))return'#ffe8a0'; // the chip's feet
      for(let i=0;i<L.length;i++){const p=L[i],e=p[p.length-1],q=hyp(x-e[0],y-e[1]);if(q<.1)return q<.04?'#2a1458':i%2?MG[2]:CY[3];if(seg(x,y,p)<.032)return i%2?'#f060c0':CY[1]}
      if(hyp(x-1.42,y-.62)<.05||hyp(x-.9,y-.82)<.05)return YE;
      return md(F((X+9)*7)+F((v+3)*8),2)?'#33206c':'#2e1c64'};
  }

  // ================= the big corner piece: two capsules to sleep in, one above the other. The lower one is a white cat's; upstairs somebody is still up
  FR.capsulebed=6;PACE.capsulebed=6;TOY.capsulebed='sparkle';GLOW.capsulebed={c:'#ffd8a0',y:34,r:46};
  art.capsulebed=[116,104,(S,X,G,room,{f})=>{
    const x0=X-53,x1=X+53,y0=G-98,y1=G-3,br=[0,0,1,1,1,0][f],ax=X-47,bx=X+26;
    // the housing: pale, round-shouldered, on a dark foot with a warning stripe and a light under it
    fill(S,X-47,G-5,X+47,G,(x,y)=>y===G-2?(md(x-X-f*16,96)<12?W:CY[2]):AR[0],1);
    fill(S,x0,y0,x1,y1,(x,y)=>{if(!inR(x,y,x0,y0,x1,y1,13))return null;const i=x-X,j=y-G;if(j>-13)return j===-12?CY[1]:i>24&&i<46&&j>-10&&j<-5?(md(x+y,6)<3?YE:AR[0]):j>-5?AR[0]:AR[1];
      return y<y0+2||i<-51?W:y<y0+5||i<-49?SH[3]:i>50?SH[0]:i>28?SH[1]:SH[2]},1);
    fill(S,X-50,G-53,X+28,G-52,(x,y)=>y===G-53?SH[0]:SH[3]);
    // a bunk: a round-cornered opening with a ring of light that runs, and lamp light inside
    const bunk=(ay,by,tone,run)=>{fill(S,ax,ay,bx,by,(x,y)=>{if(!inR(x,y,ax,ay,bx,by,11))return null;if(!inR(x,y,ax+2,ay+2,bx-2,by-2,9)){const a=Math.atan2((y-(ay+by)/2)*2.2,x-(ax+bx)/2)/(2*PI)*6;return md(a-f*run,6)<1.1?W:CY[2]}
        const d=hyp((x-ax-14)*.62,(y-ay-6)*1.1)+dith(x,y)*3;return tone[d<10?0:d<20?1:d<31?2:d<41?3:4]},1);
      const cut=l=>S.part(l.filter(([x,y])=>inR(x,y,ax+2,ay+2,bx-2,by-2,9)),1);
      cut(Array.from({length:72*7},(_,k)=>[ax+1+k%72,by-7+F(k/72),k<72?W:k<144?WH[2]:WH[1]]));S.blob([[X-35,by-10,8.5,4.6,WH]],1);
      return(c,top0,rise,star)=>{const o=[];for(let x=X-22;x<=bx-1;x++){const t=(x-X+22)/(bx-X+21),top=by-top0-rise*(t<.7?1:0)-sin(min(1,t*1.5)*PI*.62)*4+(t>.8?(t-.8)*9:0);for(let y=F(top);y<=by-2;y++){const j=y-F(top),i=x-X+60,q=md(i+j,14),s=md(i-j,14);o.push([x,y,j<1?c[3]:t<.08?W:star?(md(i,12)===6&&md(j,8)===4?W:(abs(md(i,12)-6)+abs(md(j,8)-4))===1?'#ffe8a0':t>.85||j>8?c[0]:c[1]):q===0||s===0?'#a81890':q===7&&s===7?YE:j<3?c[2]:t>.85||j>8?'#c0249c':c[1]])}}cut(o)}};
    // ---- upstairs: a string of small lights, a round robot with a game in its hands
    {const ay=G-91,by=G-57,quilt=bunk(ay,by,['#e8e0ff','#c8b8ff','#a48cf0','#7c60cc','#5a409c'],-1),hx=X-31,hy=by-14;
      for(let i=0;i<13;i++){const x=X-40+i*5,y=ay+4+(i%4===2?2:i%2);S.part([[x,y,(i+f)%3?[MG[1],'#ffb84a',CY[1]][i%3]:W],[x,y+1,(i+f)%3?[MG[0],'#e07a2c',CY[0]][i%3]:'#ffe8a0']])}
      fill(S,hx-9,hy-6,hx+9,hy+6,(x,y)=>inR(x,y,hx-9,hy-6,hx+9,hy+6,5)?(y<hy-4||x<hx-7?W:x>hx+6||y>hy+4?SH[1]:SH[3]):null,1);fill(S,hx-6,hy-3,hx+7,hy+3,(x,y)=>inR(x,y,hx-6,hy-3,hx+7,hy+3,2)?AR[0]:null,1);
      S.part([[hx,hy-7,AR[3]],[hx,hy-8,AR[3]],[hx,hy-9,f%3?MG[1]:MG[3]]],1);for(const a of[-2,4])if(f===5)S.part([[hx+a-1,hy,CY[2]],[hx+a,hy,CY[2]]]);else S.part([[hx+a,hy-1,CY[3]],[hx+a,hy,CY[2]],[hx+a,hy+1,CY[2]]]);S.part([[hx+1,hy+2,MG[2]]]);
      quilt(['#1c4cb0','#2c74e0','#6cb0ff','#d0ecff'],8,0,1);
      S.limb([hx+10,by-8],[hx+17,by-13],3.6,3.4,SH,1);fill(S,hx+16,by-20,hx+27,by-12,(x,y)=>{const i=x-hx-16,j=y-by+20;return(i===0||i===11)&&(j===0||j===8)?null:i<2||i>9||j===0||j===8?MG[j<1?2:1]:(i*3+j*2+f*2)%5===0?CY[3]:j>5?'#3cc878':AR[1]},1);S.limb([hx+21,by-7],[hx+25,by-12],3.6,3.4,SH,1);
      fill(S,X+2,by-27,X+23,by-26,(x,y)=>y===by-27?SH[3]:SH[0],1);for(const[a,h,c]of[[4,7,MG],[8,6,CY],[12,8,WARM]])box(S,X+a,by-27-h+4,3,h-4,c);S.blob([[X+19,by-29.5,2.4,2.4,['#1f7a5a','#35b478','#7aeaa0','#d0ffd8']]],1)}
    // ---- downstairs: the cat, asleep under a glowing mask; its quilt rises and falls
    {const ay=G-49,by=G-15,quilt=bunk(ay,by,['#fff4d8','#ffe0b0','#ffc48c','#f09c80','#c8708c'],1),hx=X-30,hy=by-14;
      fill(S,X-7,by-28,X+10,by-18,(x,y)=>{const i=x-X+7,j=y-by+28;if(i===0||j===0||i===17||j===10)return AR[2];const w=[5,5,5,4,2,8,3,5,5,6,5,5,3,7,5,5,5,5][md(i+f*3,18)];return j===w?CY[3]:j===w+1?CY[1]:AR[0]},1);
      fill(S,X+12,by-18,X+23,by-17,(x,y)=>y===by-18?SH[3]:SH[1],1);S.blob([[X+15,by-23,2.8,3,['#1f7a5a','#35b478','#7aeaa0','#d0ffd8']]],1);box(S,X+14,by-21,4,3,MG);box(S,X+20,by-22,3,4,WH);
      poly(S,[[hx-7,hy-3],[hx-6.6,hy-10.5],[hx-1,hy-6]],WH[2],1);poly(S,[[hx+7,hy-3],[hx+6.6,hy-10.5],[hx+1,hy-6]],WH[1],1);dots(S,MG[2],[hx-5,hy-7],[hx-5,hy-6],[hx+5,hy-7],[hx+5,hy-6]);
      S.blob([[hx,hy,8.6,6.6,WH]],1);fill(S,hx-8,hy-3,hx+8,hy+1,(x,y)=>{const i=x-hx,j=y-hy;if(abs(i)>8-(abs(j+1)>1?1:0))return null;if(abs(j+1)<1&&(abs(i-3)<1.6||abs(i+3)<1.6))return CY[2];return j===-3?AR[3]:AR[1]},1);dots(S,'#ff8ab0',[hx,hy+2]);dots(S,'#6a5488',[hx-1,hy+3],[hx+1,hy+3]);dots(S,'#ffb0cc',[hx-6,hy+3],[hx+6,hy+3]);
      quilt(MG,13,br,0);S.limb([hx+8,by-9],[hx+13,by-11-br],4.4,4,WH,1);
      const Z=['xxx','..x','.x.','x..','xxx'];for(let k=0;k<2;k++){const t=(f/6+k*.5)%1;if(t<.95)Z.forEach((r,j)=>[...r].forEach((c,i)=>c==='x'&&(t<.7||(i+j)%2)&&S.part([[X-19+t*7+i,by-20-t*11+j,AR[2]]])))}}
    // a lit sign, and the ladder
    for(const[y,m]of[[G-90,ICON.star]]){fill(S,X+31,y,X+47,y+11,(a,b)=>inR(a,b,X+31,y,X+47,y+11,3)?(b===y?AR[3]:AR[0]):null,1);S.map(m,{x:'#ffe8a0'},X+34,y+3);for(let j=0;j<3;j++)S.part([[X+43,y+3+j*2,(j+f)%3?CY[1]:W],[X+44,y+3+j*2,(j+f)%3?CY[1]:W]])}
    for(let j=0;j<8;j++){const y=G-73+j*9;fill(S,X+34,y,X+44,y+1,(a,b)=>b===y?CY[2]:CY[0],1)}
    for(const a of[32,45])fill(S,X+a,G-76,X+a+1,G,(x)=>x===X+a?SH[3]:AR[2],1);
  }];

  // ================= the light: a projector on the floor, and a goldfish of light that swims round and round over it
  FR.holosign=10;PACE.holosign=4;TOY.holosign='zap';GLOW.holosign={c:['#5cf0ff','#ff9ae0'],y:44,r:42};
  art.holosign=[72,90,(S,X,G,room,{f})=>{
    const th=f/10*2*PI,c=cos(th),s=sin(th),cy=G-52+sin(th)*1.4,o=[],P=(x,y,k)=>o.push([x,y,k]);
    // the base: three feet, a drum with a ring of light, a lens
    for(const a of[-18,0,18])poly(S,[[X+a*.7-3,G-9],[X+a*.7+3,G-9],[X+a*1.05+4,G],[X+a*1.05-4,G]],(x,y)=>y>G-2?AR[0]:x<X+a?AR[3]:AR[2],1);
    fill(S,X-19,G-16,X+19,G-5,(x,y)=>{const u=(x-X)/19,e=sqrt(max(0,1-u*u))*3,t=y-(G-13),b=t-e;if(b>5||t<-e-.4)return null;if(t<e)return hyp(u,(y-G+13)/3)<.62?(hyp(u,(y-G+13)/3)<.34?W:CY[2]):AR[1];return b<1.4?SH[u<-.4?3:u<.4?2:1]:b<2.8?(md(R(x-X)-f*3.8,19)<4?W:CY[2]):md(F(x+y),6)<3&&abs(u)<.4?YE:AR[u<-.4?2:1]},1);
    // the cone of light
    for(let y=G-19;y>G-44;y--){const h=7+(G-20-y)*.66;for(let x=-F(h);x<=h;x++){const e=abs(x)>h-1.1,q=md(y+f,5)===0;if(e?y&1:q&&(x&1))P(X+x,y,e?CY[1]:abs(x)<h*.5?CY[2]:CY[1])}}
    // the fish, in the round: every part has a place in space, and is turned by th
    const px=new Map(),put=(x,y,z,k)=>{const q=R(x)+','+R(y),w=px.get(q);if(!w||w[2]<z)px.set(q,[R(x),R(y),z,k])};
    const wave=t=>sin(th*2-t*2.6)*t*3.4;
    for(let a=0;a<=1.001;a+=.03)for(let b=-1;b<=1.001;b+=.05){ // the tail: two long veils
      const L=7+a*15*(1-.35*(1-abs(b))),wx=-L,wy=b*(2+a*13)*(b<0?1:.9)-a*1.5,wz=wave(a);put(X+wx*c+wz*s,cy+wy,-wx*s+wz*c,a>.86?W:abs(b)<.09&&a>.4?null:md(R(b*12),3)===0?MG[1]:a<.35?MG[1]:a<.62?MG[2]:CY[2])}
    for(let i=0;i<=44;i++)for(let j=0;j<=72;j++){const A=i/44*PI,B=j/72*2*PI,nx=cos(A),ny=sin(A)*cos(B),nz=sin(A)*sin(B),fat=nx>0?1:1+nx*.3,wx=1+nx*11,wy=ny*8.6*fat,wz=nz*6*fat,z=-wx*s+wz*c;
      const l=-ny*.8-(nx*c+nz*s)*.4,sc=md(R(wx*.8)+(R(wy*.7)&1),3)===0;put(X+wx*c+wz*s,cy+wy,z,l>.62?MG[3]:ny>.62?CY[3]:sc&&nx<.5&&nx>-.8?MG[1]:l>.1?MG[2]:MG[1])}
    for(let a=0;a<=1;a+=.05)for(let b=0;b<=1;b+=.08){const wx=5-a*11-b*3,wy=-7.6-b*6*sin(PI*min(1,a*.9+.15));put(X+wx*c,cy+wy,-wx*s,b>.8?W:b>.4?CY[2]:MG[1])} // the fin on its back
    for(const q of[-1,1]){for(let a=0;a<=1;a+=.08)for(let b=0;b<=1;b+=.12){const wx=3-a*6,wy=4+a*6+b*3-a*b*3,wz=q*(5+a*4+sin(th*2)*a*2);put(X+wx*c+wz*s,cy+wy,-wx*s+wz*c,a>.8?W:CY[2])}
      for(const[a,b,k]of[[0,0,'#141030'],[1,0,'#141030'],[0,1,'#141030'],[1,1,'#141030'],[0,0,null]]){const wx=8.6-a*.9,wy=-2.4+b,wz=q*4.6;if(k)put(X+wx*c+wz*s+a*(c<0?-1:1)*.4,cy+wy,-wx*s+wz*c+2.6,k)}{const wx=9.2,wz=q*5;put(X+wx*c+wz*s,cy-3.4,-wx*s+wz*c+2.4,W)}}
    // scan lines: every third row dimmer, and one row that slips sideways
    const DIM={[MG[3]]:MG[2],[MG[2]]:MG[1],[MG[1]]:'#b81c98',[CY[3]]:CY[2],[CY[2]]:CY[1],[W]:CY[3]},slip=G-66+f*4;
    for(const[x,y,,k]of px.values())if(k)P(x+(y===slip?2:0),y,md(y,3)===0?DIM[k]||k:k);
    // a ring that turns the other way, and bubbles
    for(let i=0;i<60;i++){const a=i/60*2*PI,z=sin(a),k=md(i+f*3,15);if(k<9)P(X+cos(a)*27,G-29+z*4.4,z<0?CY[0]:k<2?W:CY[1])}
    for(let i=0;i<4;i++){const t=(f/10+i/4)%1,x=X+[20,-22,25,-14][i]+sin(t*6+i)*1.6,y=G-40-t*38;for(const[a,b]of t<.75?[[0,-1],[1,0],[0,1],[-1,0]]:[[0,0]])P(x+a,y+b,i%2?MG[2]:CY[2])}
    air(S,o.filter(q=>q[0]>X-35&&q[0]<X+35));
  }];

  // ================= the decoration: a ramen stall with one cook, who has four arms and is proud of the noodles
  FR.ramenbot=6;PACE.ramenbot=4;TOY.ramenbot='coin';GLOW.ramenbot={c:'#ffb8e4',y:52,r:46};
  art.ramenbot=[120,110,(S,X,G,room,{f})=>{
    const up=[0,1,3,4,3,1][f],OR=['#a84018','#f0702c','#ffa85c','#ffe0a8'],NO=['#c88a2c','#f0c050','#ffe48c','#fff8d0'],k=[0,1,1,0,-1,-1][f];
    // the back: dark boards, a shelf of bowls under a lamp of warm light
    fill(S,X-45,G-88,X+45,G-34,(x,y)=>{const d=hyp((x-X)*.8,y-G+66)+dith(x,y)*4;return d<20?'#a84c70':d<30?'#7a3470':d<40?'#54286a':'#382058'},1);
    for(const s of[-1,1])box(S,X+s*47-2,G-90,5,58,AR);
    fill(S,X+27,G-62,X+44,G-61,(x,y)=>y===G-62?SH[3]:SH[0],1);for(let i=0;i<2;i++)for(let j=0;j<3-i;j++)fill(S,X+27+i*9,G-65-j*3,X+34+i*9,G-63-j*3,(x,y)=>{const u=x-X-27-i*9,v=y-G+65+j*3;return v===2&&(u===0||u===7)?null:v===0?W:v===1?[CY[1],OR[1]][i]:[CY[0],OR[0]][i]},1);
    // the cook: a pale round body, a head like a pot with a screen, a twisted headband
    const bx=X-2,hy=G-62+(f>2?1:0);
    // two arms behind: one with a ladle up, one with an egg
    tube(S,[[bx+9,G-47],[bx+19,G-49],[bx+23,G-56-up*.5]],4.2,SH);S.blob([[bx+19,G-49,3,3,AR]],1);
    tube(S,[[bx-9,G-48],[bx-19,G-58],[bx-15,G-70]],4,SH);S.blob([[bx-19,G-58,3,3,AR]],1).blob([[bx-15,G-71,3,2.6,AR]],1);S.limb([bx-15,G-73],[bx-21,G-80-k],1.8,1.8,WH,1);S.blob([[bx-23,G-81-k,4,2.8,WH]],1);
    fill(S,bx-13,G-52,bx+13,G-30,(x,y)=>{const u=(x-bx)/13,v=(y-G+52)/22;return abs(u)>1-(v<.16?(.16-v)*2:0)?null:u<-.7?SH[3]:u<.2?SH[2]:u<.7?SH[1]:SH[0]},1);
    // an apron with a fish cake on it
    fill(S,bx-9,G-47,bx+9,G-30,(x,y)=>y===G-47?MG[2]:x<bx-6?MG[2]:x>bx+6?MG[0]:MG[1],1);S.map(['..www..','.wwwww.','wwpppww','wwpwpww','wwwwpww','.wwppw.','..www..'],{w:W,p:MG[1]},bx-3,G-45,1);
    S.part([[bx-2,G-53],[bx-1,G-53],[bx,G-53],[bx+1,G-53],[bx+2,G-53]].flatMap(([a,b])=>[[a,b,AR[2]],[a,b-1,AR[3]]]),1);
    fill(S,bx-15,hy-11,bx+15,hy+7,(x,y)=>inR(x,y,bx-15,hy-11,bx+15,hy+7,6)?(y<hy-9||x<bx-13?W:x>bx+11?SH[1]:y>hy+5?SH[1]:SH[3]):null,1);
    fill(S,bx-11,hy-5,bx+11,hy+4,(x,y)=>inR(x,y,bx-11,hy-5,bx+11,hy+4,3)?(y%3===0?'#1c1a4c':'#100e2c'):null,1);
    const E=f===5?['....','xxxx','....']:['.xx.','x..x','x..x'];S.map(E,{x:CY[2]},bx-8,hy-3).map(E,{x:CY[2]},bx+5,hy-3);dots(S,CY[2],[bx-2,hy+1],[bx-1,hy+2],[bx,hy+2],[bx+1,hy+2],[bx+2,hy+1]);dots(S,MG[1],[bx-9,hy+1],[bx-8,hy+1],[bx+8,hy+1],[bx+9,hy+1]);
    fill(S,bx-16,hy-11,bx+16,hy-7,(x,y)=>md(x+y,6)<3?W:md(x+y,6)<4?'#c8c8f0':MG[1],1);poly(S,[[bx+13,hy-9],[bx+21,hy-15],[bx+20,hy-9]],W,1);poly(S,[[bx+13,hy-8],[bx+22,hy-6],[bx+18,hy-3]],MG[2],1);
    for(const s of[-1,1])S.blob([[bx+s*16,hy,2,3.4,AR]],1);
    // the pot, and the noodles it lifts and shakes
    const px=X-32;fill(S,px-11,G-46,px+11,G-33,(x,y)=>{const u=(x-px)/11;return y<G-44?(u<0?WH[3]:WH[1]):u<-.6?WH[3]:u<0?WH[2]:u<.6?WH[1]:WH[0]},1);S.blob([[px,G-46,9,2,OR]],1);
    const ny=G-62-up*1.6;for(let i=-4;i<=4;i++){const o=[];for(let y=ny;y<G-45;y++)o.push([px+i+R(sin(y*.4+f*PI/3)*.9),y,NO[md(i,3)===0?1:md(i,3)===1?3:2]]);S.part(o,i===-4?1:0)}
    S.blob([[px,ny,6,2.6,AR]],1);fill(S,px-6,ny-1,px+6,ny+1,(x,y)=>(x+y)&1&&hyp((x-px)/6,(y-ny)/2)<1?WH[2]:null);
    tube(S,[[bx-11,G-44],[bx-17,G-50-up*.4],[px+6,ny-1]],4.4,SH);S.blob([[bx-17,G-50-up*.4,3.2,3.2,AR]],1).blob([[px+7,ny-1,2.8,2.8,MG]],1);
    // an egg cut in half, being put down
    S.blob([[bx+23,G-57-up*.5,3,2.8,MG]],1);S.blob([[bx+26,G-60-up*.5,4,3.2,WH]],1).blob([[bx+26,G-60-up*.5,2,1.6,OR]]);
    // the counter: a pale top with a lit edge, dark front with a neon bowl, a warning stripe at the foot
    fill(S,X-53,G-35,X+53,G-29,(x,y)=>y<G-33?SH[3]:y<G-31?SH[2]:y===G-31?W:md(x-X-f*18,108)<12?W:CY[2],1);
    fill(S,X-49,G-28,X+49,G,(x,y)=>{const i=x-X,j=y-G+28;if(j<2)return AR[0];if(j>23)return j>26?AR[0]:md(x+y,8)<4?YE:AR[0];if(abs(i)===24)return AR[0];if(abs(i)===23)return AR[3];return i<-46?AR[3]:i>46?AR[0]:j<4?AR[2]:AR[1]},1);
    const N=ICON.bowl,big=(m,x,y,c,d)=>m.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='x')return;const h=j<3?(j+f>>1)%2:0;fill(S,x+i*2+h,y+j*2,x+i*2+1+h,y+j*2+1,(a,b)=>(a+b)&1&&0?d:b===y+j*2?c[3]:c[2])}));big(N,X-10,G-24,MG);
    for(const s of[-1,1]){S.map(ICON.fish.map(r=>s>0?r:[...r].reverse().join('')),{x:CY[2]},X+s*36-5,G-17);}
    // bowls ready to go: soup, noodles, egg, fish cake, greens, chopsticks
    const bowl=(x,c,st)=>{if(st)S.limb([x+2,G-45],[x+7,G-54],1.2,1.2,OR,1).limb([x+4,G-45],[x+10,G-53],1.2,1.2,OR,1);S.blob([[x,G-44,8.4,2.6,NO]],1);S.blob([[x-3,G-46,2.8,2.2,WH]],1);dots(S,OR[1],[x-3,G-46],[x-2,G-46],[x-3,G-45]);S.blob([[x+2,G-46,2.6,2,WH]],1);dots(S,MG[1],[x+2,G-46],[x+3,G-47]);dots(S,'#3cc878',[x-1,G-44],[x,G-44],[x+5,G-45],[x-6,G-44]);
      fill(S,x-9,G-43,x+9,G-35,(p,q)=>{const j=q-G+43,w=j>7?4:9-max(0,j-1)**2*.12;return abs(p-x)>w?null:j===0?W:j===2?(md(p-x+20,4)<2?c[3]:c[0]):p<x-4?c[2]:p<x+3?c[1]:c[0]},1)};
    bowl(X+38,CY,1);bowl(X+17,MG,0);
    // the roof: dark, a line of light, and four short curtains with shapes on them
    fill(S,X-56,G-101,X+56,G-90,(x,y)=>{const j=y-G+101,w=48+j*.75;return abs(x-X)>w?null:j<2?AR[3]:j>9?(j===10?CY[2]:CY[1]):md(x-X+60+(x<X?j:-j)*.4,12)<1?AR[0]:j<5?AR[2]:AR[1]},1);
    ['fish','drop','heart','star'].forEach((q,i)=>{const x=X-44+i*22,sw=sin(f/6*2*PI+i)>.3?1:0,c=i%2?[CY[0],'#0e8cd0',CY[1],CY[3]]:MG;fill(S,x,G-89,x+20,G-77,(a,b)=>{const j=b-G+89,u=a-x-(j>7?sw:0);return u<0||u>19||j>11?null:j===0?c[0]:u===0?c[3]:u===19||j===11?c[0]:u%7===6?c[1]:i%2?c[1]:c[1]},1);const m=ICON[q];S.map(m,{x:W},x+10-(m[0].length>>1),G-86)});
    // a round lamp at each end
    for(const s of[-1,1]){const x=X+s*52;S.part([[x,G-89,AR[3]],[x,G-88,AR[3]]]);S.blob([[x,G-81,5.4,6.4,OR]],1,(a,b,t)=>md(b-G,3)===0?OR[max(0,t-1)]:null);dots(S,W,[x-1,G-82],[x,G-82],[x-1,G-81],[x,G-81]);S.part([[x-1,G-74,YE],[x,G-74,YE],[x,G-73,YE]])}
    steam(S,px-2,G-64,16,f,6,0);steam(S,X+17,G-49,14,f+2,6,2);steam(S,X+38,G-49,15,f+4,6,4);
  }];

  // ================= on the wall: nine screens of all sizes, each with something going on
  FR.datascreen=8;PACE.datascreen=4;TOY.datascreen='zap';GLOW.datascreen={c:['#5cf0ff','#a88cff'],y:36,r:46};
  art.datascreen=[116,78,(S,X,G,room,{f})=>{
    const B='#0c0a26',T=f/8*2*PI;
    // the frame they are fixed to, and its cables
    tube(S,[[X-30,G-6],[X-30,G-3],[X-12,G-2],[X-2,G-4]],2,MG);tube(S,[[X+22,G-7],[X+24,G-2],[X+38,G-3],[X+42,G-7]],2,CY);
    for(const y of[G-60,G-20])fill(S,X-50,y,X+50,y+3,(a,b)=>b===y?AR[3]:AR[1],1);for(const x of[X-34,X+30])fill(S,x,G-70,x+3,G-6,(a)=>a===x?AR[3]:AR[1],1);
    const scr=(x,y,w,h,p,c=SH)=>fill(S,X+x-2,G+y-2,X+x+w+1,G+y+h+1,(a,b)=>{const i=a-X-x,j=b-G-y,e=(i===-2||i===w+1)&&(j===-2||j===h+1);if(e)return null;if(i<0||j<0||i>=w||j>=h)return i===-2||j===-2?c[2]:i===w+1||j===h+1?c[0]:c[1];const q=p(i,j)||B;return i+j<4&&q===B?'#3a3890':q},1);
    // the big one: the robot cat runs over the roofs under a round moon
    const CAT=[['x......xx.x.','.x.....xxxx.','..xxxxxxcxc.','..xxxxxxxxx.','.xxxxxxxx...','x..x...x.x..'],['.......xx.x.','xx.....xxxx.','..xxxxxxcxc.','..xxxxxxxxx.','..xxxxxxx...','...xx.xx....'],['.......xx.x.','.x.....xxxx.','x.xxxxxxcxc.','..xxxxxxxxx.','..xxxxxxx...','..x..xx..x..'],['x......xx.x.','.x.....xxxx.','.xxxxxxxcxc.','..xxxxxxxxx.','.xxxxxxxxx..','x.........x.']][f%4],cy=[0,-1,-2,-1][f%4]+14;
    scr(-24,-56,48,30,(i,j)=>{const q=CAT[j-cy],k=q&&q[i-17];if(k==='x')return j===cy?W:SH[3];if(k==='c')return CY[2];const m=hyp(i-36,j-9);if(m<6.5)return j>9&&j%3===0?'#8a2c98':j<7?'#ffe6c0':'#ffa0b8';
      const p=md(i+f*4,32),top=20+[0,2,1,3][F(p/8)]*1;if(j>=top)return j===top?CY[2]:p%8===7?B:(p%3===1&&(j-top)%3===2)?'#ffd8a0':'#241a60';const b=md(i+f*2,16);if(j>15-(b<6?5:b<11?2:0))return'#3a2478';return j<8?'#1a1244':j<14?'#2c1858':'#45206c'},SH);
    // left: a radar, a heart that beats, a wave
    scr(-52,-68,22,20,(i,j)=>{const x=i-10.5,y=j-9.5,r=hyp(x,y);if(r>9.4)return null;const a=md(T-Math.atan2(y,x),2*PI);if(hyp(x-4,y+3)<1.3)return a<2.4?YE:'#5a6a2c';if(hyp(x+4,y-3)<1.1)return a<2.4?MG[2]:MG[0];if(r>8.4||abs(r-4.6)<.5)return'#1a8a78';if(a<.22)return'#d8ffe8';return a<.8?'#1fb890':a<1.5?'#14705c':abs(x)<.6||abs(y)<.6?'#14584c':'#0c2c34'},AR);
    scr(-52,-43,22,14,(i,j)=>{const z=f%4<2?1:0,q=['.xx.xx.','xxxxxxx','xxxxxxx','.xxxxx.','..xxx..','...x...'][z?j-4:j-4],on=q&&q[i-7]==='x';if(z&&hyp((i-10)*.8,j-6.4)<6&&!on&&hyp((i-10)*.8,j-6.4)>4.8)return MG[0];return on?(j<6&&i<10?MG[3]:z?MG[1]:MG[2]):(i+j)%6===0?'#241040':null},AR);
    scr(-52,-24,22,15,(i,j)=>{const y=7+sin((i/22)*4*PI-T)*4.4,y2=7+sin((i/22)*2*PI+T)*5;return abs(j-y)<.8?CY[3]:abs(j-y2)<.7?MG[1]:j===7||i%7===3?'#1a1850':null},AR);
    // under the big one: bars that jump, and a long strip of light
    scr(-24,-20,28,12,(i,j)=>{const k=F(i/3),h=2+md(k*5+f*3+(k*f)%4,9);return i%3===2||j<11-h?null:j===11-h?W:j<4?MG[1]:j<7?MG[2]:CY[2]},AR);
    scr(10,-20,14,12,(i,j)=>{const a=ICON.bolt[j-3],on=a&&a[i-4]==='x';return on?(f%4===3?'#8a9420':YE):j===11?(i<f*2?CY[2]:'#1a1850'):null},AR);
    // right: a fish going by, falling light, rain and an umbrella
    scr(31,-68,22,16,(i,j)=>{const x=md(f*4+2,32)-8,q=['...ooo...','x.owwoo..','xxooooko.','xxoooooo.','x.ooooo..','...oo....'][j-5+R(sin(T))],k=q&&q[i-x];if(k&&k!=='.')return{o:'#ff7a3c',w:'#ffd0a0',x:'#ff5a5a',k:B}[k];return j>13?'#ffe0a0':(i===4||i===17)&&j>6+((i+j+f)%3===0?1:0)?'#1fb878':hyp(i-14,md(j+f*2,16)-2)<1.2?W:j<2?'#6ae0ff':j<7?'#1c84d0':'#1a5cb0'},AR);
    scr(31,-47,22,20,(i,j)=>{const k=F(i/2),h=md(j-f*(k%3===0?5:2.5)*(1)+k*7,20);return i%2||k%4===3&&h>12?null:h>18?W:h>14?'#8affc0':h>8?'#1fb878':h>4?'#0f5a48':null},AR);
    scr(31,-22,22,13,(i,j)=>{const x=i-10.5,y=j-7;if(y<=0&&hyp(x/7,y/5.4)<=1)return y===0?(abs(md(x,4.6)-2.3)<.9?null:MG[1]):x<-2?MG[2]:abs(x)<.8?W:MG[1];if(abs(x)<.8&&y<5||y===4&&x>-3&&x<0)return SH[3];if(md(i*5+j-f*2,8)===0&&i%3===0&&!(abs(x)<6&&y>0))return CY[2];return null},AR);
  }];

  // ================= from the ceiling: two gates of light, and small cars that fly from one to the other in three lanes
  FR.skytraffic=16;PACE.skytraffic=3;TOY.skytraffic='engine';GLOW.skytraffic={c:'#8ce8ff',y:-24,r:40};
  {
    const CAR={
      taxi:[['.....yy......','...yyyyyy....','..yggwggyy...','yyyyyyyyyyyy.','rYkYkYkYkYYyl','.oooooooooo..','..cc....cc...'],{y:'#ffe04a',Y:'#ffb01c',g:'#2c4c8c',w:'#d8f4ff',k:'#2a2036',o:'#c87810',l:W,r:'#ff4a5c',c:CY[2]}],
      sport:[['.............','....aaaa.....','..aagwwgaa...','bbaaaaaaaaaa.','rbbbbbbbbbbbl','.dddddddddd..','..mm....mm...'],{a:'#8affff',b:'#1cc0f0',d:'#0a6cb8',g:'#1c2458',w:'#d8f4ff',l:W,r:'#ff4a5c',m:MG[1]}],
      van:[['.pppppppp....','.pwwwwwpppp..','.pwrwrwpggp..','.pwwwwwpgwpp.','rmmmmmmmmmmml','.nnnnnnnnnn..','..cc....cc...'],{p:'#ff9ae0',m:MG[1],n:MG[0],w:W,r:'#ff7a2c',g:'#2c2458',l:'#fff4c0',c:CY[2]}],
      bus:[['.wwwwwwwwww..','wggwggwggwgg.','wggwggwggwgg.','wwwwwwwwwwww.','rvvvvvvvvvvvl','.uuuuuuuuuu..','..cc....cc...'],{w:'#e8ecff',g:'#4c6cd0',v:'#8480dc',u:'#413a88',l:'#fff4c0',r:'#ff4a5c',c:CY[2]}],
    };
    art.skytraffic=[110,50,(S,X,G,room,{f})=>{
      const x0=X-46,x1=X+46,lane=[[13,1,['taxi','bus']],[26,-1,['sport','van']],[39,1,['van','sport']]],o=[];
      // a rail along the ceiling, wires, and the lanes: dashes of light
      fill(S,X-50,G,X+50,G+3,(x,y)=>y===G?AR[3]:y===G+3?(md(x-X,10)<5?CY[1]:AR[1]):AR[2],1);
      for(const[y,d]of lane)for(let x=x0+3;x<x1-2;x++)if(md(x*1-d*f*2,8)<4)o.push([x,G+y+5,d>0?'#2c9ce0':'#d03cb0']);
      // the cars; what is past a gate is not here yet
      for(const[y,d,l]of lane)l.forEach((k,i)=>{const[m,c]=CAR[k],t=md(i*52+y*3+f*6.5,104)-6,bob=md(f+i*3+y,8)<4?0:1,cx=d>0?x0-6+t:x1+6-t;S.part(m.flatMap((r,j)=>[...r].flatMap((q,a)=>{const x=R(cx+(d>0?a-6:6-a));return q==='.'||x<=x0+1||x>=x1-1?[]:[[x,G+y-3+j+bob,c[q]]]})),1);
        for(let a=1;a<5;a++){const x=R(cx-d*(7+a*1.4));if(x>x0+2&&x<x1-2)o.push([x,G+y+1+bob,a<2?W:a<4?CY[2]:CY[0]])}});
      // a ring of light at each end of every lane, hung on rods
      for(const x of[x0,x1]){fill(S,x-1,G+4,x+1,G+40,(a)=>a<x?AR[3]:a===x?AR[2]:AR[1],1);
        for(const[y]of lane)fill(S,x-4,G+y-6,x+4,G+y+6,(a,b)=>{const d=hyp((a-x)/3.9,(b-G-y)/5.6);if(d>1.02)return null;return d<.6?'#2c1c6c':md(Math.atan2(b-G-y,a-x)/(2*PI)*8-f,8)<1.4?W:a<x?CY[3]:a===x?CY[2]:CY[1]},1);
        S.part([[x,G+4,YE],[x,G+5,YE]])}
      air(S,o,1);
    }];
  }

  // ================= the small one: a drone no bigger than a cup, bringing noodles
  FR.minidrone=6;PACE.minidrone=3;TOY.minidrone='zap';GLOW.minidrone={c:'#8cf4ff',y:12,r:18};
  art.minidrone=[36,36,(S,X,G,room,{f})=>{
    const h=R(sin(f/6*2*PI)*1.2),y=G-20-h,o=[];
    // its light on the floor
    fill(S,X-9,G-1,X+9,G,(a,b)=>abs(a-X)>(b===G?8:9)?null:abs(a-X)<4?CY[3]:abs(a-X)<7?CY[2]:CY[1]);
    // arms and rotors; the blades are a blur that changes
    for(const s of[-1,1]){S.limb([X+s*5,y-1],[X+s*11,y-4],2.6,2.2,SH,1);S.part([[X+s*11,y-5,AR[3]],[X+s*11,y-6,AR[2]],[X+s*11,y-2,s*(f%2?1:-1)>0?YE:MG[1]]],1);
      const w=[5,3,1,4,5,2][(f+(s>0?2:0))%6];for(let i=-5;i<=5;i++)o.push([X+s*11+i,y-7,abs(i)<=w?W:'#8cb8f0'])}
    // the cup of noodles it carries in two claws
    for(const s of[-1,1])S.limb([X+s*5,y+3],[X+s*8,y+7],1.8,1.8,SH,1).limb([X+s*8,y+7],[X+s*6,y+11],1.8,1.8,SH,1);
    fill(S,X-5,y+8,X+5,y+16,(a,b)=>{const j=b-y-8,w=5-j*.2;return abs(a-X)>w||b>G-2?null:j===0?W:j===1?'#ffe48c':j===4?W:a<X-2?MG[2]:a>X+2?MG[0]:MG[1]},1);
    // the body: a flat pebble with a face that looks about and blinks
    S.blob([[X,y,8.6,5.8,SH]],1);fill(S,X-6,y-2,X+6,y+3,(a,b)=>inR(a,b,X-6,y-2,X+6,y+3,2)?AR[0]:null,1);
    const e=f<2?-1:f<4?1:0;for(const s of[-1,1])if(f===4)S.part([[X+s*3-1,y+1,CY[2]],[X+s*3,y+1,CY[2]],[X+s*3+1,y+1,CY[2]]]);else S.part([[X+s*3+e,y-1,CY[3]],[X+s*3+e,y,CY[2]],[X+s*3+e,y+1,CY[2]]]);S.part([[X+e,y+2,MG[2]]]);
    S.part([[X,y-6,AR[3]],[X,y-7,AR[3]],[X,y-8,f%3?MG[1]:MG[3]]],1);
    air(S,o);
  }];

  // ================= the air: thin lines of light going up, a few square bits among them
  {
    const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k])),line=c=>pic(['a','a','b','b','c','c','d'],{a:c[3],b:c[2],c:c[1],d:c[0]}),bit=c=>pic(['ab','bc'],{a:c[3],b:c[2],c:c[1]});
    M.airs.cyber={way:'rise',n:20,t:150,a:.9,pics:[line(CY),line(MG),bit(CY),line(CY).slice(2),bit(MG),line(CY),pic(['.a.','a.a','.a.'],{a:CY[2]}),line(MG).slice(1),pic(['a'],{a:YE})]};
  }
}
