'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../fight-art.js'));
// ---- Area 10, the giant's kitchen: we stand on the kitchen counter and are as tall as a thumb. Pans hang over us like moons, the tap is a
// street lamp, the cookbook is a hill. Behind the frosty window lies a village, just as small as we are. The snow on the ground is flour.
LANDS[10]=function({g,p,rand,W,H,G}){
  const R=Math.round,PI=Math.PI,hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),
    mix=(a,b,u)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>R(v+(B[i]-v)*u).toString(16).padStart(2,'0')).join('')},
    at=(x,y)=>g[R(y)]&&g[R(y)][R(x)],wash=(x,y,c,u)=>{const q=at(x,y);if(q)p(x,y,mix(q,c,u))},
    pick=(r,v,x,y)=>{v=clamp(v,0,r.length-1.001);const i=Math.floor(v);return r[Math.min(r.length-1,i+((v-i)>.8&&(x+y)%2?1:0))]},
    box=(x0,y0,x1,y1,f)=>{for(let y=R(y0);y<=y1;y++)for(let x=R(x0);x<=x1;x++){const c=typeof f==='function'?f(x,y):f;if(c)p(x,y,c)}};
  const COP=['#6a2a22','#9c4229','#cf6b36','#f09a55','#ffd094','#fff2d4'],WOOD=['#6b3a2a','#94552f','#bf7c42','#dda362','#f3cb90'],TEAL=['#1f5f68','#2f8286','#55aaa4','#94d3c4','#d6f2e2'],BRASS=['#5f4a3a','#93703f','#c9a052','#ecd083','#fff6cc'];
  const FLOOR=84,WX0=66,WX1=124,WY0=7,WY1=59,CX=95; // the back edge of the counter, and the window

  // ---- the wall: big hand-made tiles, honey-coloured, brightest round the window
  const WALL=['#a87a62','#bb8f6f','#cda581','#dcba94','#e8cda8','#f1ddbd','#f8ead0'],TW=22,TH=17;
  for(let y=0;y<FLOOR+4;y++)for(let x=0;x<W;x++){const j=Math.floor((y+3)/TH),off=j%2?11:0,i=Math.floor((x+off+4)/TW),u=(x+off+4)%TW,v=(y+3)%TH,k=i*13+j*71,
      far=hyp((x-CX)*.85,(y-40)*.95),l=6.3-far/21+rand(k,2)*.55-(v>TH-3?.35:0)+(u<3||v<3?.3:0)+(u+v>9&&u+v<13&&v<10&&rand(k,3)>.45?.45:0);
    g[y][x]=u===0||v===0?pick(WALL,l-1.35,x,y):u===1||v===1?pick(WALL,l+.5,x,y):pick(WALL,l,x,y)}
  // one row of small painted tiles, low on the wall: a teal leaf, a fish, a snow star, already pale with age
  const MOT=[['...x...','..xxx..','x..x..x','xxxxxxx','x..x..x','..xxx..','...x...'],['.......','..xxx.x','.x.xxxx','xxxxxx.','.xxxxxx','..xxx.x','.......'],['...x...','.x.x.x.','..xxx..','xxx.xxx','..xxx..','.x.x.x.','...x...'],['....xx.','..xxxx.','.xxx.x.','.xx.xx.','.x.xx..','.xx....','x......']];
  for(let x=0;x<W;x++)for(let y=66;y<78;y++){const i=Math.floor((x+3)/12),u=(x+3)%12,v=y-66,far=Math.abs(x-CX)/21,l=5.9-far+rand(i,9)*.4;const m=MOT[i%4][v-3]&&MOT[i%4][v-3][u-3]==='x';p(x,y,u===0||v===0||v===11?pick(WALL,l-1.3,x,y):m?mix(pick(WALL,l,x,y),'#4b9c9a',.42):pick(WALL,l+.3,x,y))}
  for(let x=0;x<W;x++){wash(x,65,'#55aaa4',.5);wash(x,78,'#55aaa4',.4);wash(x,79,'#8a5f4c',.35)}

  // ---- the window. Outside: a winter morning, hills, a village no bigger than we are
  const SKY=['#6fb0d6','#86c1de','#a0d1e4','#bcdfe6','#d8eae2','#f1ecd4','#fde2bb','#ffd3a2'];
  box(WX0,WY0,WX1,WY1,(x,y)=>pick(SKY,(y-WY0)/36*7.4+(x-CX)*.012,x,y));
  for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=hyp(i,j);if(d<4.2)p(107+i,31+j,'#fffdf0');else if(d<5.6)p(107+i,31+j,'#fff0c4');else if(d<6.6&&(i+j)%2)p(107+i,31+j,'#ffe9b8')}
  const hill=(f,a,b,c)=>{for(let x=WX0;x<=WX1;x++){const t=R(f(x));for(let y=t;y<=WY1;y++)p(x,y,y===t?a:y<t+3+((x*3)%4>1?1:0)?b:c)}};
  hill(x=>37-5*Math.sin((x-60)*.09)-2*Math.sin(x*.31),'#f6f0ea','#c9d6e4','#a9c2da');
  hill(x=>43+3*Math.sin((x-40)*.075),'#ffffff','#dde8f0','#c4d7e8');
  const fir=(x,y,h)=>{for(let j=0;j<h;j++){const w=(j%3)*.5+j*.24;for(let i=-w;i<=w;i++)p(x+i,y-h+j,j%3===0?'#ffffff':i<0?'#5d958f':'#437a80')}};
  for(const[x,y,h]of[[70,46,7],[74,47,9],[78,46,6],[113,47,7],[117,48,10],[121,48,8],[90,43,5],[86,43,4]])fir(x,y,h);
  const house=(x,y,w,h,wall,lit)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y-j,i<w*.6?wall[0]:wall[1]);const m=(w-1)/2;for(let j=0;j<=m+1;j++)for(let i=-(m+1)+j;i<=m+1-j;i++)p(x+m+i,y-h-j,j===0?'#c2d4e6':i<0?'#ffffff':'#dfeaf4');for(const[a,b]of lit)p(x+a,y-b,'#ffc04a')};
  const RW=['#c9665a','#a14a4e'],CW=['#f0d6a8','#cfa983'],BW=['#7f9cc0','#5f7da8'],smoke=(x,y,n)=>{for(let i=0;i<n;i++){const X=x+Math.sin(i*.55)*1.3+i*.18;p(X,y-i,i<n*.6?'#ffffff':'#eef2ee');if(i>2)p(X+1,y-i,'#e6ecec')}};
  smoke(84,39,11);smoke(105,40,9);
  house(79,49,5,4,CW,[[1,1],[3,1]]);house(85,48,6,5,RW,[[1,2],[3,2],[4,0]]);house(92,49,5,3,BW,[[1,1],[3,1]]);house(98,48,4,6,CW,[[1,2],[1,4]]);house(103,49,6,4,RW,[[1,1],[4,1]]);house(110,50,4,3,CW,[[2,1]]);
  hill(x=>50.5+Math.sin(x*.13)*1.1,'#ffffff','#f3f7fa','#dce8f2');fir(82,54,6);fir(101,55,7);
  // frost: ferns that grow in from the corners of every pane
  const paneX=[[WX0,CX-1],[CX+1,WX1]],paneY=[[WY0,30],[32,WY1]];
  paneX.forEach(([x0,x1],a)=>paneY.forEach(([y0,y1],b)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const e=Math.min(a?x1-x:x-x0,b?y1-y:99),c=hyp(a?x1-x:x-x0,b?y1-y:y-y0),n=rand((x>>1)*7+a,y>>1)*3+Math.sin((x+y*2)*.8)*1.4;const f=b?10-c*.66+(2.2-e)*.9+n:8-c+n*.7;if(f>5.5)p(x,y,'#ffffff');else if(f>2.6)wash(x,y,'#ffffff',.72);else if(f>.8&&(x+y)%2)wash(x,y,'#ffffff',.55)}}));
  for(const[x,y,d,b]of[[67,58,1,11],[123,58,-1,11],[67,29,1,8],[123,29,-1,8]])for(let q=0;q<3;q++){const a=-.35-q*.5;for(let i=0;i<b-q*2;i++){const X=x+d*Math.cos(a)*i,Y=y+Math.sin(a)*i;p(X,Y,'#ffffff');if(i%3===1)for(let k=1;k<4-i*.15;k++){p(X+d*k,Y,'#ffffff');p(X,Y-k,'#f0f8fc')}}}
  // two slanting gleams on the glass
  for(let y=WY0;y<=WY1;y++)for(let i=0;i<9;i++){if(i>5&&i<8)continue;for(const s of[84,115]){const x=R(s-(y-WY0)*.55+i);if(x>=WX0&&x<=WX1)wash(x,y,'#ffffff',.17)}}
  // the frame: painted wood, thick as a tree, with snow outside on the lower bars
  const FR=['#8d5a48','#b98564','#e0bb8e','#f6e2bd','#fffaea'],bar=(x0,y0,x1,y1,h)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const u=h?(y-y0)/(y1-y0):(x-x0)/(x1-x0);p(x,y,FR[u<.2?4:u<.62?3:u<.86?2:1])}};
  for(let i=WX0;i<=WX1;i++){p(i,29,'#ffffff');if(i%5)p(i,28,'#f4f8fb');p(i,WY1,'#ffffff')}
  bar(CX-1,WY0,CX+1,WY1);bar(WX0,30,WX1,32,1);bar(WX0-5,WY0-6,WX0-1,WY1+2);bar(WX1+1,WY0-6,WX1+5,WY1+2);bar(WX0-5,-3,WX1+5,WY0-1,1);
  for(let y=WY0;y<=WY1;y++){p(WX0,y,mix(at(WX0,y),'#7a6a7a',.4))}for(let x=WX0;x<=WX1;x++)p(x,WY0,mix(at(x,WY0),'#7a6a7a',.4));
  box(WX0-9,WY1+1,WX1+9,WY1+5,(x,y)=>y===WY1+1?FR[4]:y<WY1+3?FR[3]:y<WY1+5?FR[2]:FR[0]);for(let x=WX0-8;x<=WX1+9;x++)wash(x,WY1+6,'#7a4a40',.4);
  // a short curtain in teal checks, pushed to both sides
  for(const s of[-1,1])for(let y=-1;y<30;y++){const ed=s<0?WX0-4:WX1+4,w=15-y*.1-Math.pow(Math.max(0,y-8)/22,1.4)*7+Math.sin(y*.5)*.6+(y>27?1:0);for(let i=0;i<w;i++){const x=ed-s*i,f=Math.sin(i*1.05+y*.06),ch=(Math.floor((i+y*.12)/2.4)%2)+(Math.floor(y/3)%2),b=ch===2?1:ch===1?2.2:3.6;p(x,y,y>28?(i%2?'#fffaea':TEAL[2]):pick(TEAL,b+f*.75,x,y))}wash(ed-s*w,y,'#3a5a66',.4)}
  for(const s of[-1,1])for(let i=0;i<14;i++)for(let j=0;j<3;j++){const x=(s<0?WX0-4:WX1+4)-s*i;if(i<12.5)p(x,20+j+(i>8?1:0),j===2?'#a8434a':j?'#d9665e':'#f59a86')}
  // light through the glass, falling long and slanting over the wall
  for(let y=WY1+6;y<FLOOR+2;y++)for(let x=0;x<W;x++){const s=x-(y-WY1)*.62;if((s>WX0+3&&s<CX-2||s>CX+3&&s<WX1-2)&&!((s<WX0+5||s>WX1-4)&&(x+y)%2))wash(x,y,'#fff6d8',.34)}

  // ---- the back of the counter: a thick wooden board, dusted with flour
  for(let y=FLOOR;y<G;y++)for(let x=0;x<W;x++){const v=y-FLOOR,gr=Math.sin(x*.09+v*1.7+Math.sin(x*.031+v)*2.2),l=v===0?3.8:2.4+gr*.5-Math.abs(x-CX)/150;p(x,y,mix(pick(WOOD,l,x,y),'#f1dcc0',.34))}
  for(let x=0;x<W;x++){wash(x,FLOOR-1,'#7a4a40',.42);wash(x,FLOOR-2,'#7a4a40',.2)}
  // somebody else lives here too: a very small door in the wall, a lamp behind its window, and a mat
  {const X=88,Y=FLOOR;for(let j=0;j<11;j++)for(let i=-4;i<=4;i++){if(j>7&&Math.abs(i)>(11-j)*1.25)continue;const e=Math.abs(i)===4||j===10||j>7&&Math.abs(i)>(10-j)*1.25;p(X+i,Y-j,e?'#8a5a44':i%2?'#5e9f98':'#77b5a8')}for(const[a,b]of[[-1,7],[0,7],[1,7],[-1,6],[0,6],[1,6]])p(X+a,Y-b,b>6?'#fff0a8':'#ffcf5e');p(X+2,Y-3,'#ffe08a');for(let i=-5;i<=5;i++)p(X+i,Y+1,'#c9705a');for(let i=-4;i<=4;i++)p(X+i,Y+2,'#e09a78');
    p(X+7,Y-1,'#a5633f');p(X+7,Y,'#a5633f');p(X+8,Y,'#8a4f34');p(X+8,Y-1,'#a5633f');p(X+7,Y-2,'#6fae62');p(X+8,Y-3,'#6fae62')}

  // ---- the cookbook, open on its stand. The nearest thing we have to a hill
  {const X=152,B=91,T=48,HW=36;const top=u=>T+3-Math.sin(Math.abs(u)*PI*.62+.18)*4.6+Math.abs(u)*1.4,PG=['#a67c66','#c9a283','#dfc19c','#ebd3b0','#f3e2c6'];
    for(let i=-HW-3;i<=HW+3;i++){const u=i/HW;for(let y=R(top(clamp(u,-1,1)))+2;y<=B+1;y++)p(X+i,y,i<-HW?'#5a9a98':i>HW?'#336f78':'#417f84');for(let y=R(top(clamp(u,-1,1)))+4;y<B;y++)wash(X+i+4,y+2,'#8a5f4c',0)}
    for(let i=-HW-2;i<=HW+2;i++){const t=R(top(clamp(i/HW,-1,1)));for(let y=t-3;y<t+3;y++)p(X+i,y,'#8a5f4c')}
    for(let k=2;k>=0;k--)for(let i=-HW;i<=HW;i++){const u=i/HW,a=Math.abs(u);for(let y=R(top(u))+k-1;y<=B-2+k*.5-(1-a)*1.2;y++){if(k&&a<.9&&y>top(u)+k+1)continue;const l=k?(k+(y&1))%2+1:3.5-Math.exp(-a*9)*2.1+(u<0?.25:-.25)-(a>.94?1:0)-(y-T)/90;p(X+i+(k?Math.sign(i)*(a>.9?k:0):0),y,pick(PG,l,X+i,y))}}
    const ink='#b89478',ln=(x0,y0,w,c=ink)=>{for(let i=0;i<w;i++)if(rand(x0+(i>>1)*3,y0)>.16)p(x0+i,R(y0+(Math.abs(x0+i-X)/HW-.5)*-1.4),c)};
    // left page: a cake, drawn with love. Right page: how to make it, with a spot of jam
    ln(X-29,56,21,'#c07868');ln(X-27,58,14,'#d3967e');
    for(let j=0;j<9;j++)for(let i=-10;i<=10;i++)if(!(j>7&&Math.abs(i)>8))p(X-18+i,71+j,j<3?'#f0b8a4':j===4||j===7?'#e08e7c':i<4?'#ecc890':'#dcae78');for(let i=-10;i<=10;i++)for(let j=0;j<2+rand(i+20,8)*3;j++)p(X-18+i,70+j,j?'#fff4e6':'#ffffff');for(const i of[-7,-1,5]){p(X-18+i,68,'#d9665e');p(X-17+i,68,'#d9665e');p(X-18+i,69,'#c24c50');p(X-17+i,69,'#c24c50');p(X-17+i,67,'#7fae6a')}for(let i=-13;i<=13;i++)p(X-18+i,80,'#8fb8b0');
    for(let i=0;i<9;i++)ln(X+7,56+i*3.2,[20,24,23,17,0,22,24,20,12][i],i?ink:'#c07868');for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<6)p(X+25+i,82+j,i+j<-1?'#eaa09a':'#d9807c');
    for(let y=T-1;y<B+4;y++)for(let i=0;i<2;i++)p(X+1+i+(y>84?Math.sin(y)*.6:0),y,i?'#b8484e':'#e07066')}

  // ---- left: a jar of sweets as tall as a house, a tin, and the tap that leans over us like a street lamp
  const jar=(X,Y0,w,Y1,fill)=>{for(let y=Y0;y<=Y1;y++){const k=y-Y0,hw=k<5?w-3+Math.sqrt(k)*1.3:y>Y1-3?w-(y-Y1+3)*.8:w;for(let i=-hw;i<=hw;i++){const u=i/hw;let c=fill(X+i,y,u);if(u<-.88||u>.92)c=mix(c||at(X+i,y)||'#ffffff','#eafaf6',.55);else if(u<-.62&&u>-.76||u>.72&&u<.78&&k>12)c=mix(c||at(X+i,y),'#ffffff',.72);p(X+i,y,c)}}};
  const SW=[['#a83a48','#dc5a5e','#ff9b8e','#ffe0d2'],['#2f8286','#55b4aa','#a0e0cc','#f0fff4'],['#c98a34','#f0bd55','#ffe28c','#fffbe0'],['#b8788e','#eba6b4','#ffd2d4','#ffffff'],['#a08c78','#e4d6bc','#fbf4e2','#ffffff']];
  {const balls=[];for(let j=0;j<8;j++)for(let i=-1;i<5;i++)balls.push([i*6.6+(j%2?3.3:0)-3+rand(i+j*9,3)*1.2,90-j*5.6+rand(i+j*9,4),Math.floor(rand(i+j*9+60,5)*5)]);
    jar(5,33,17,92,(x,y,u)=>{let best=null;for(const b of balls){const d=hyp(x-b[0],y-b[1]);if(d<3.9&&(!best||b[1]<best[1]+0))best=b}if(!best)return y>50?'#9a7a6c':mix(at(x,y)||'#ffffff','#d2f0ea',.4);const nx=(x-best[0])/3.9,ny=(y-best[1])/3.9,l=-.5*nx-.7*ny;return SW[best[2]][l>.5?3:l>.05?2:l>-.45?1:0]});
    for(let y=22;y<34;y++){const hw=y<25?15+(y-22):18;for(let i=-hw;i<=hw;i++){const u=i/hw,k=(i+60)%4<1&&y>25;p(5+i,y,TEAL[clamp((u<-.55?3:u<-.1?4:u<.3?3:u<.7?2:1)-(k?1:0)-(y>31?1:0),0,4)])}}for(let i=-4;i<=4;i++)for(let j=0;j<4;j++)p(5+i,18+j,TEAL[i<-1?4:i<2?3:1])}
  // the sugar tin: enamel, with a chip in it
  {const X=35,w=11;for(let y=58;y<91;y++)for(let i=-w;i<=w;i++){const u=i/w,l=y<61?3.6-Math.abs(u+.3)*1.4:3.5-Math.abs(u+.38)*2.1;let c=pick(['#a98a78','#cfb498','#ead7b8','#f8ecd4','#fffaf0'],l+.3,X+i,y);if(y===61)c='#a98a78';if(y>62&&y<65||y>85&&y<88)c=pick(TEAL,l-.4,X+i,y);if(y>89&&Math.abs(i)>9)continue;p(X+i,y,c)}for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)p(X+i,55+j,TEAL[i<-1?3:i<2?2:1]);
    ['.xx.x.x..xx..x..xx.','x...x.x.x...x.x.x.x','.x..x.x.x.x.xxx.xx.','..x.x.x.x.x.x.x.x.x','xx...x...xx.x.x.x.x'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='x')p(X-9+i,73+j,'#4b8f90')}))}
  {const tube=(x,y,r,a)=>{for(let j=-r;j<=r;j+=.5)for(let i=-r;i<=r;i+=.5)if(i*i+j*j<=r*r){const n=(i*Math.cos(a)+j*Math.sin(a))/r;const X=R(x+i),Y=R(y+j);p(X,Y,BRASS[n<-.72?1:n<-.3?4:n<.12?3:n<.6?2:1])}},X=56,r=8.5;
    const line=[];for(let y=90;y>27;y--)line.push([X,y,2.6,0]);for(let a=0;a<=180;a+=4){const q=a*PI/180;line.push([X-r+Math.cos(q)*r,27-Math.sin(q)*r,2.6,-q])}for(let y=27;y<33;y++)line.push([X-r*2,y,2.6,PI]);
    const own=new Set(),old=g.map(q=>q.slice());for(const[x,y,k,a]of line)tube(x,y,k,a===PI?0:a);
    const slab=(x0,x1,y0,y1)=>box(x0,y0,x1,y1,(x,y)=>{const u=(x-x0)/(x1-x0);return BRASS[u<.12?1:u<.34?4:u<.58?3:u<.84?2:1]});slab(X-4,X+4,44,47);slab(X-6,X+6,84,91);slab(X-r*2-4,X-r*2+3,32,35);
    // the cross handle, with a blue dot: cold
    slab(X-1,X+1,38,44);box(X-6,38,X+6,40,(x,y)=>BRASS[y===38?4:y===39?3:1]);for(const s of[-7,7])for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<6)p(X+s+i,39+j,BRASS[i+j<-1?4:i+j<2?3:1]);p(X,39,'#3a9ad0');p(X-1,39,'#7ad0f0');
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]!==old[y][x])own.add(y*W+x);for(const k of own)for(const d of[-1,1,W,-W])if(!own.has(k+d))g[Math.floor((k+d)/W)][(k+d)%W]=mix(g[Math.floor((k+d)/W)][(k+d)%W],'#4a3034',.72);
    // the drop that never falls: it froze
    const x=X-r*2;for(const[i,j,c]of[[0,36,'#d6f4ff'],[-1,37,'#ffffff'],[0,37,'#a6e2f6'],[-1,38,'#ffffff'],[0,38,'#a6e2f6'],[1,38,'#6cc0e4'],[0,39,'#8fd6f2'],[0,40,'#d6f4ff']])p(x+i,j,c)}

  // ---- the copper pans, on hooks that are too high to see. A shadow first, on the tiles
  const pan=(X,Y,r,o={})=>{const{ang=0,lip=0}=o;for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++)if(hyp(i,j)<=r+.5)wash(X+i+5,Y+j+5,'#7a4438',.3);
    for(let y=Y-r+1;y>-1;y--){const w=y>Y-r-5?3.4:2.2,x=X+(Y-r-y)*ang;for(let i=-w-1;i<=w+1;i++)p(x+i,y,Math.abs(i)>w?'#43303c':['#6a5a68','#a89aa0','#d8cfca','#8a7a84'][clamp(Math.floor((i+w)/(w*2)*4),0,3)])}
    for(const i of[-2,2])p(X+i,Y-r-1,'#ffe0b0');
    for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=hyp(i,j);if(d>r+.6)continue;const n=(-i*.55-j*.75)/Math.max(1,d),a=Math.atan2(j,i);let l;
      if(d>r-.4){p(X+i,Y+j,'#4e2028');continue}if(d>r-2.6)l=2.6+n*2.3;else if(d>r-4)l=1.4-n*1.1;else{const e=d/(r-4);l=2.35+n*e*1.15+Math.max(0,Math.cos((a+2.25)*2))**5*1.5*e+Math.sin(d*2.1)*.16-(d<2?0:0);const w=hyp(i+r*.3,j+r*.34);if(w<r*.17)l+=1.6}
      p(X+i,Y+j,pick(COP,l,X+i,Y+j))}
    if(lip){for(let k=0;k<6;k++)p(X-r+k*.6,Y-2-k*.1,'#4e2028')}};
  pan(30,13,11);pan(183,27,20);pan(142,13,12);
  // a ladle between them
  {const X=158;for(let y=0;y<17;y++)for(let i=0;i<=2;i++)p(X+i,y,i<1?'#e9e2da':i<2?'#b4a8aa':'#5a4650');for(let j=-4;j<=5;j++)for(let i=-5;i<=5;i++){const d=(i/5.4)**2+(j/5)**2;if(d<=1&&j>-3)p(X+1+i,20+j,d>.72?'#5a4650':i+j<-3?'#fffaf2':i+j<1?'#d8cfca':i+j<4?'#a89aa0':'#7c6c78')}}

  // ---- right edge: a teal pot with wooden spoons, big as trees, half outside the picture
  {const spoon=(x,y,a,l,rx,ry)=>{const q=a*PI/180;for(let k=0;k<l;k+=.5)for(let i=-2;i<=2;i+=.5)p(x+Math.cos(q)*k-Math.sin(q)*i,y+Math.sin(q)*k+Math.cos(q)*i,Math.abs(i)>1.6?'#7a4632':WOOD[i<0?3:2]);const X=x+Math.cos(q)*l,Y=y+Math.sin(q)*l;for(let j=-ry-1;j<=ry+1;j++)for(let i=-rx-1;i<=rx+1;i++){const d=(i/rx)**2+(j/ry)**2,b=(i/(rx+1))**2+(j/(ry+1))**2;if(b>1)continue;const e=((i-.5)/(rx-2))**2+((j-.5)/(ry-2.4))**2;p(X+i,Y+j,d>1?'#7a4632':e<1?WOOD[clamp(R(2.2+(i+j)*.09),1,3)]:WOOD[i+j<0?4:2])}};
    spoon(196,68,-82,20,6,8);spoon(191,70,-104,15,5,7);
    for(let y=64;y<92;y++){const w=y<68?15:14-(y>86?(y-86)*.7:0);for(let i=-w;i<=w;i++){const u=i/w,l=3.7-Math.abs(u+.45)*2.6;p(199+i,y,Math.abs(i)>w-.9||y===68?'#25525c':y>74&&y<80&&(Math.abs(((i+60)%8)-4)+Math.abs(y-77)<3.4)?'#f6ead0':pick(TEAL,y<67?l+.6:l,199+i,y))}}}

  // ---- the flour: soft, warm white, heaped against the things that stand in it. Peppercorns, rice, a few stars of sugar
  const heap=x=>4.5*Math.exp(-(((x-6)/16)**2))+2.6*Math.exp(-(((x-196)/14)**2))+1.6*Math.exp(-(((x-116)/9)**2));
  for(let y=G-7;y<H;y++)for(let x=0;x<W;x++){const e=G-1-R(heap(x)*.8+Math.sin(x/17)*.8);if(y>=e)g[y][x]=y===e?'#ffffff':y<G+8?'#fbf3e6':(x+y)%2&&y<G+10?'#fbf3e6':'#ead8c4'}
  for(let i=0;i<60;i++){const x=rand(i,13)*W,y=FLOOR+2+rand(i,14)*8;if(at(x,y)&&!(x>116&&x<190))wash(x,y,'#ffffff',.6),wash(x+1,y,'#ffffff',.4)}
  for(let i=0;i<34;i++)p(rand(i,3)*W,G+3+rand(i,4)*13,i%2?'#ffffff':'#d9c2ac');
  for(const[x,y]of[[18,104],[96,107],[131,103],[178,108],[62,101]]){p(x,y,'#6a4a44');p(x+1,y,'#4a3034');p(x,y-1,'#a07a6c');p(x+1,y-1,'#6a4a44');p(x,y+1,'#d9c2ac');p(x+1,y+1,'#d9c2ac');p(x+2,y+1,'#e6d2bc')}
  for(const[x,y,s]of[[40,107,1],[112,102,-1],[156,107,1],[84,103,1],[191,101,-1]]){for(let i=0;i<4;i++){p(x+i,y+R(i*.4)*s,'#ffffff');p(x+i,y+1+R(i*.4)*s,i<3?'#e8d9cc':'#cdb6a4')}p(x+1,y+2+(s>0?0:-1),'#d9c2ac')}
  for(const[x,y,c]of[[72,108,'#e07066'],[145,102,'#55aaa4'],[8,108,'#f0bd55'],[119,109,'#eba6b4'],[168,102,'#f0bd55']]){p(x,y,c);p(x+1,y,c);p(x,y-1,mix(c,'#ffffff',.5));p(x+1,y+1,'#d9c2ac')}
};
// ---- the kitchen above the picture, for tall screens: the hooks the pans hang on, a shelf with the good plates, and far up the beams and a lamp
// like a moon. It gets darker as it goes up, so that the fight below stays the bright place. y=-1 is the row above the scene
LANDS_UP[10]=function({p:pen,rand,W,H}){
  const R=Math.round,PI=Math.PI,hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),
    mix=(a,b,u)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>R(v+(B[i]-v)*u).toString(16).padStart(2,'0')).join('')},
    pick=(r,v,x,y)=>{v=clamp(v,0,r.length-1.001);const i=Math.floor(v);return r[Math.min(r.length-1,i+((v-i)>.8&&(x+y)%2?1:0))]},CX=95,WX0=66,WX1=124,TOP=-224;
  const g=new Map(),p=(x,y,c)=>{x=R(x);y=R(y);if(c&&x>=0&&x<W&&y<0)g.set(y*1000+x,c)},at=(x,y)=>g.get(R(y)*1000+R(x)),wash=(x,y,c,u)=>{const q=at(x,y);if(q)p(x,y,mix(q,c,u))},
    box=(x0,y0,x1,y1,f)=>{for(let y=R(y0);y<=y1;y++)for(let x=R(x0);x<=x1;x++)p(x,y,typeof f==='function'?f(x,y):f)};
  const COP=['#6a2a22','#9c4229','#cf6b36','#f09a55','#ffd094','#fff2d4'],WOOD=['#5c3328','#814a30','#a86c40','#c98f5a','#e2b47c'],TEAL=['#1f5f68','#2f8286','#55aaa4','#94d3c4','#d6f2e2'],BRASS=['#5f4a3a','#93703f','#c9a052','#ecd083','#fff6cc'],CREAM=['#9c7c70','#c8ab93','#e6d1b4','#f7ebd4','#fffaf0'],IRON=['#43303c','#6a5a68','#a89aa0','#d8cfca'],
    WALL=['#a87a62','#bb8f6f','#cda581','#dcba94','#e8cda8','#f1ddbd','#f8ead0'],DUSK='#5a3848',TW=22,TH=17,BEAM=-134;
  // the same tiles, up to the beam; the last row under it is painted
  for(let y=-1;y>BEAM;y--)for(let x=0;x<W;x++){const j=Math.floor((y+3)/TH),off=j%2?11:0,i=Math.floor((x+off+4)/TW),u=(x+off+4)%TW,v=(((y+3)%TH)+TH)%TH,k=i*13+j*71,
      far=hyp((x-CX)*.85,(y-40)*.95),l=6.3-far/21+rand(k,2)*.55-(v>TH-3?.35:0)+(u<3||v<3?.3:0)+(u+v>9&&u+v<13&&v<10&&rand(k,3)>.45?.45:0),d=u===0||v===0?-1.35:u===1||v===1?.5:0,q=Math.max(l,1.75+rand(k,2)*.4)+d;
    p(x,y,mix(pick(WALL,q,x,y),DUSK,clamp((-y-44)/200,0,.5)))}
  const shade=(x,y,u=.26)=>wash(x,y,'#6a3a3c',u);
  // ---- the rail for the pans, in two parts, on brackets; every handle has a loop, every loop a hook
  const RY=-27,rail=(x0,x1)=>{for(let x=x0;x<=x1;x++){for(let j=0;j<3;j++)shade(x+3,RY+6+j);for(let j=0;j<4;j++)p(x,RY+j,IRON[[2,3,1,0][j]])}};
  const hang=(X,wide,end)=>{for(let y=-1;y>=end;y--){const w=y>=wide?3.4:2.2;for(let i=-w-1;i<=w+1;i++){shade(X+i+5,y+4,.2)}}for(let y=-1;y>=end;y--){const w=y>=wide?3.4:2.2;for(let i=-w-1;i<=w+1;i++)p(X+i,y,Math.abs(i)>w?'#43303c':['#6a5a68','#a89aa0','#d8cfca','#8a7a84'][clamp(Math.floor((i+w)/(w*2)*4),0,3)])}
    for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=hyp(i,j);if(d<=4.2&&d>1.6)p(X+i,end-3+j,d>3.6||d<2?'#43303c':i+j<0?'#d8cfca':'#8a7a84')}
    for(let y=RY+3;y<=end-4;y++)p(X,y,IRON[2]),p(X+1,y,IRON[0]);for(const[i,j]of[[0,0],[-1,1],[-2,1],[-3,0],[-3,-1]])p(X+i,end-3+j,IRON[3]),p(X+i,end-2+j,IRON[0])};
  rail(12,49);rail(129,W);for(const x of[15,46,132,171])for(let j=0;j<7;j++)for(let i=-1;i<=1;i++)p(x+i,RY-3+j,j<1?IRON[3]:IRON[i<0?2:i?0:1]);
  hang(30,-3,-15);hang(142,-4,-15);hang(183,2,-15);
  for(let y=-1;y>=-18;y--){shade(163,y+3);p(158,y,'#e9e2da');p(159,y,'#b4a8aa');p(160,y,'#5a4650')}for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const d=hyp(i,j);if(d<=3.2&&d>1.2)p(159+i,-21+j,d>2.6?'#5a4650':'#d8cfca')}for(let y=RY+3;y<-23;y++)p(159,y,IRON[1]);
  // ---- the top of the window, and the curtain on its wooden pole
  const FR=['#8d5a48','#b98564','#e0bb8e','#f6e2bd','#fffaea'];for(let y=-1;y>=-3;y--)for(let x=WX0-5;x<=WX1+5;x++){const u=(y+3)/9;p(x,y,FR[u<.2?4:3])}for(let x=WX0-7;x<=WX1+7;x++){p(x,-4,FR[2]);p(x,-5,FR[4]);p(x,-6,FR[1])}
  for(const s of[-1,1])for(let y=-1;y>=-13;y--){const ed=s<0?WX0-4:WX1+4,w=15-y*.1+Math.sin(y*.5)*.6;for(let i=0;i<w;i++){const x=ed-s*i,f=Math.sin(i*1.05+y*.06),ch=(((Math.floor((i+y*.12)/2.4)%2)+2)%2)+(((Math.floor(y/3)%2)+2)%2),b=ch===2?1:ch===1?2.2:3.6;p(x,y,pick(TEAL,b+f*.75-(y<-11?.8:0),x,y))}wash(ed-s*w,y,'#3a5a66',.4)}
  for(let x=WX0-8;x<=WX1+8;x++){for(let j=0;j<2;j++)if(at(x+2,-11+j))shade(x+2,-11+j,.3);for(let j=0;j<4;j++)p(x,-17+j,WOOD[[4,3,2,0][j]])}
  for(const s of[-1,1]){const X=s<0?WX0-10:WX1+10;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=hyp(i,j);if(d<=4.3)p(X+i,-15+j,d>3.7?WOOD[0]:i+j<-3?WOOD[4]:i+j<1?WOOD[3]:WOOD[2])}for(let i=0;i<4;i++){const x=(s<0?WX0-3:WX1+3)-s*i*4.4;for(let j=0;j<6;j++)p(x,-18+j,BRASS[j<2?4:2]),p(x+1,-18+j,BRASS[1])}}
  // ---- the shelf: a plank as long as a street. Cups hang under it, the good plates stand on it
  const SY=-62,cup=(X,Y,r,s)=>{for(let j=0;j<12;j++){const w=7-(j>8?(j-8)*1.2:0);for(let i=-w;i<=w;i++){const u=i/w,l=3.3-Math.abs(u+.4)*2;shade(X+i+3,Y+j+3,.14);p(X+i,Y+j,Math.abs(i)>w-.8?r[0]:j<1?r[4]:j>3&&j<6?s[u<-.3?3:2]:pick(r,l,X+i,Y+j))}}for(let a=-1.4;a<=1.4;a+=.1)p(X+7+Math.cos(a)*4,Y+5+Math.sin(a)*4,r[1]),p(X+7+Math.cos(a)*3,Y+5+Math.sin(a)*3,r[3])};
  for(const[x,r,s]of[[22,TEAL,CREAM],[44,CREAM,COP],[66,CREAM,TEAL],[124,COP,CREAM],[146,TEAL,CREAM],[168,CREAM,TEAL]]){for(let j=0;j<5;j++)p(x,SY+5+j,BRASS[j<3?3:1]);cup(x,SY+9,r,s)}
  for(let x=0;x<W;x++){for(let j=5;j<10;j++)shade(x,SY+j,.3-(j-5)*.05);for(let j=0;j<6;j++){const gr=Math.sin(x*.11+j*1.3+Math.sin(x*.03)*2);p(x,SY+j,j===0?WOOD[4]:j===5?WOOD[0]:pick(WOOD,(j<3?3:2)+gr*.45,x,j))}}
  for(const X of[8,96,190])for(let j=0;j<15;j++)for(let i=0;i<=3;i++)p(X+i-1,SY+6+j,j===14?WOOD[0]:WOOD[i<1?3:i<3?2:0]);
  const plate=(X,r,ra)=>{const Y=SY-r;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=hyp(i,j);if(d<=r+.3)shade(X+i+4,Y+j+2,.16)}for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=hyp(i,j);if(d>r+.3)continue;const n=(-i*.6-j*.8)/Math.max(1,d),a=Math.atan2(j,i);let c=pick(CREAM,3+n*.8,X+i,Y+j);if(d>r-.8)c=CREAM[0];else if(d>r-3.4&&d<r-1.6)c=Math.sin(a*r*.8)>-.1?ra[n>0?2:1]:c;else if(d<r-5&&d>r-6)c=pick(CREAM,2.4-n,X+i,Y+j);p(X+i,Y+j,c)}for(const[i,j]of[[0,-3],[-1,-2],[1,-2],[0,-2],[-3,0],[-2,0],[2,0],[3,0],[0,2],[0,3],[-1,1],[1,1]])p(X+i,Y+j,ra[2]);p(X,Y,ra[3])};
  const pot=(X,w,h,lid,fill,lab)=>{for(let j=0;j<h;j++){const k=h-j,hw=j<3?w-2+j*.7:w;for(let i=-hw;i<=hw;i++){const u=i/hw,l=3.2-Math.abs(u+.45)*2.2;shade(X+i+3,SY-h+j+1,.12);p(X+i,SY-h+j,Math.abs(i)>hw-.8?fill[0]:u<-.55&&u>-.72?CREAM[4]:lab&&k>4&&k<h-6&&Math.abs(u)<.62?(k%3===0&&Math.abs(u)<.4?CREAM[0]:CREAM[3]):pick(fill,l,X+i,j))}}for(let j=0;j<5;j++)for(let i=-w;i<=w;i++)p(X+i,SY-h-4+j,Math.abs(i)>w-1?lid[0]:lid[j<1?4:i<-w*.3?3:i<w*.4?2:1])};
  const JAM=['#5e1c34','#963046','#c4505a','#ea8a80','#ffc8b4'],HONEY=['#7e4a24','#b87a30','#dca44c','#f4cc80','#fff0c4'],GREEN=['#3a5a3c','#5a8050','#84a868','#b4d094','#e0f0c4'];
  pot(12,10,24,TEAL,HONEY,1);pot(32,7,17,CREAM,JAM,1);plate(56,15,TEAL);plate(80,12,COP);pot(148,9,26,COP,GREEN,1);pot(168,8,18,TEAL,JAM,1);plate(189,15,COP);
  // a round teapot in the middle, with a chip in its spout
  {const X=115,Y=SY-10;for(let t=0;t<=1;t+=.03)for(let a=0;a<3;a++)p(X-11-t*9+a*.6,Y+2-t*t*10+a,TEAL[a?a>1?1:2:3]);for(let a=-1.5;a<=1.5;a+=.06)for(let d=0;d<3;d++)p(X+10+Math.cos(a)*(8-d),Y-1+Math.sin(a)*(7-d),TEAL[d===1?3:1]);for(let j=-11;j<=9;j++)for(let i=-14;i<=14;i++){const d=(i/13.5)**2+(j/10.5)**2;if(d>1)continue;const n=-i/13.5*.6-j/10.5*.75;p(X+i,Y+j,d>.88?TEAL[0]:j>-3&&j<1&&(((i+60)%6)-3)**2+(j+1)**2<4?CREAM[3]:TEAL[n>.55?4:n>.1?3:n>-.4?2:1])}for(let i=-6;i<=6;i++)p(X+i,Y-10,TEAL[0]);for(let j=0;j<4;j++)for(let i=-2;i<=2;i++)p(X+i,Y-14+j,TEAL[i<0?4:2])}
  // ---- the great beam, and what dries on it: garlic, herbs, red peppers. (Relations of somebody you may have met)
  const string=(X,l)=>{for(let j=0;j<l;j++)p(X,BEAM+10+j,'#8a6a4a')};
  {let X=26;string(X,8);for(let j=0;j<6;j++){const s=j%2?1:-1,x=X+s*4,y=BEAM+20+j*5;for(let b=-5;b<=4;b++){const w=b<-3?.6:b<-2?1.6:Math.sqrt(Math.max(0,1-((b-.5)/4.2)**2))*5;for(let a=-R(w);a<=R(w);a++)shade(x+a+3,y+b+2,.2),p(x+a,y+b,Math.abs(a)>=R(w)&&b>-4||b===4?CREAM[0]:a===1||a===-2&&b>-1?CREAM[1]:a<0&&b<1?CREAM[4]:CREAM[3])}}
    X=172;string(X,7);for(let i=0;i<13;i++){const a=(60+i*5)*PI/180,l=17+rand(i,71)*8;for(let k=0;k<l;k++){const x=X+Math.cos(a)*k*.62,y=BEAM+16+Math.sin(a)*k;p(x,y,GREEN[i%3]);if(k>5&&k%3===i%3){p(x-1,y,GREEN[2]);p(x+1,y+1,GREEN[1])}}}for(let i=-3;i<=3;i++)p(X+i,BEAM+18,'#c4505a');
    X=146;string(X,30);for(let i=0;i<9;i++){const s=i%2?1:-1,y=BEAM+14+i*3;for(let k=0;k<7;k++)for(let a=0;a<2-(k>4?1:0);a++)p(X+s*(1+k*.7)+a,y+k,k<1?'#4e8a4a':['#c43a40','#96283a'][a])}}
  for(let y=BEAM;y<BEAM+12;y++)for(let x=0;x<W;x++){const v=y-BEAM,gr=Math.sin(x*.06+v*1.1+Math.sin(x*.021+v*.7)*2.4);p(x,y,mix(v===11?'#4a2a2a':pick(WOOD,(v<2?3.3:v<8?1.9:1)+gr*.5,x,y),DUSK,.34))}for(let x=0;x<W;x++)for(let j=0;j<4;j++)shade(x,BEAM+12+j,.36-j*.08);
  // ---- the ceiling: boards that run away from us, and two more beams far off in the dark
  for(let y=BEAM-1;y>=TOP;y--)for(let x=0;x<W;x++){const d=(BEAM-y)/90,s=1/(1+d*.9),u=(x-CX)*s,b=Math.floor((u+400)/11),e=((u+400)%11)/s,gr=Math.sin(y*.21+b*2.1+Math.sin(y*.05+b)*2);p(x,y,mix(e<1.1?'#3a2228':pick(WOOD,2.1-d*.7+(b%3)*.22+gr*.3,x,y),DUSK,.42+d*.18))}
  for(const[y0,h]of[[-176,9],[-212,12]])for(let y=0;y<h;y++)for(let x=0;x<W;x++)p(x,y0+y,mix(y===h-1?'#33202a':pick(WOOD,(y<2?2.8:1.4)+Math.sin(x*.07+y)*.4,x,y),DUSK,.5));
  // ---- the lamp: enamel, cream inside, with a light that is warm and does not reach the floor
  {const X=95,Y=-108;for(let y=Y-60;y<-66;y++)for(let x=0;x<W;x++){const d=hyp((x-X)/1.25,(y-Y-7));if(d<58){const u=(1-d/58)*.42,q=Math.floor(u*10+((x+y)%2?.5:0))/10;if(q>0)wash(x,y,'#ffd890',q)}}
    for(let y=TOP;y<Y-13;y++){p(X,y,'#33202a');p(X+1,y,'#6a4a4a')}for(let j=0;j<6;j++)for(let i=-3;i<=3;i++)p(X+i,Y-17+j,BRASS[i<-1?3:i<2?2:1]);
    for(let j=0;j<14;j++){const w=5+Math.pow(j/13,1.5)*21;for(let i=-w;i<=w;i++){const u=i/w;p(X+i,Y-11+j,Math.abs(i)>w-1?TEAL[0]:TEAL[u<-.6?2:u<-.25?4:u<.2?3:u<.7?2:1])}}for(let j=-3;j<=3;j++)for(let i=-26;i<=26;i++){const d=(i/26)**2+(j/3.4)**2;if(d<=1)p(X+i,Y+3+j,d>.8?(j>0?CREAM[3]:TEAL[0]):Math.abs(i)<9?'#fffbe0':'#ffe6a4')}for(let j=0;j<6;j++)for(let i=-5;i<=5;i++)if((i/5)**2+(j/6)**2<=1)p(X+i,Y+4+j,j>3?'#ffe08a':'#fffdf0')}
  for(const[k,c]of g){const x=((k%1000)+1000)%1000,y=(k-x)/1000;if(y>=-H)pen(x,y,c)}
};
if(typeof module!=='undefined')module.exports={};
