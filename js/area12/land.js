'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../fight-art.js'));
// ---- Area 12, the world of paper and ink: we are inside an old picture scroll, and it is still being painted. Blue-black ink on warm paper:
// a needle of a mountain with a waterfall, a lake with one fisherman, a pine, a vermilion sun. The washes are flat, and each has the dark rim
// where the water dried. At the left stands the roller of the scroll, at the right its torn edge and the silk behind. The snow is bare paper.
LANDS[12]=function({g,p,rand,W,H,G}){
  const R=Math.round,PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),TA=y=>y<0?0:y;
  const PAPER=['#dcb67e','#e2c08a','#e8ca97','#edd4a5','#f1dcb3','#f4e3c0'],INK=['#14162a','#2b3048','#4b5468','#717c86','#949a98','#b2b0a0','#cbbf9f'],RED=['#9c2420','#d23a26','#ec5a34','#ff8a58'],GOLD=['#b57a22','#dea032','#f6c75a','#ffeaa0'];
  // noise along a line, for torn and wet edges
  const nz=(x,s,w)=>{const i=Math.floor(x/w),u=x/w-i,v=u*u*(3-2*u);return rand(i+500,s)*(1-v)+rand(i+501,s)*v-.5};
  // ---- the paper: darker with age at the top, long fibres in it
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=cl(y/62*5.4+nz(x,3,30)*.5,0,5.4),i=Math.floor(b);g[y][x]=PAPER[Math.min(5,i+((b-i)>.76&&(x+y)%2?1:0))]}
  for(let i=0;i<46;i++){let x=rand(i,5)*W,y=rand(i,6)*60,a=(rand(i,7)-.5)*1.2;const n=4+rand(i,8)*9,c=i%3?'#f8ecd0':'#cfa870';for(let j=0;j<n;j++){p(x,y,c);x+=Math.cos(a);y+=Math.sin(a);a+=(rand(i*9+j,9)-.5)*.5}}
  // ---- tools: a brush stroke that dries out, and a wash that has an edge
  // pts: the way of the brush; w(t): half its width; dry: how early the bristles run out; c: [wet, a little lighter]
  const brush=(pts,w,c,dry=.5,seed=1)=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const n=L[L.length-1];
    for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c1,d1]=pts[i],l=L[i]-L[i-1],ux=(c1-a)/l,uy=(d1-b)/l;for(let s=0;s<=l;s+=.5){const t=(L[i-1]+s)/n,h=w(t);for(let d=-h;d<=h;d+=.5){const hair=R(d*1.3)+40,run=(t-(1-dry)-rand(hair,seed)*dry*.5)/(dry||1);if(run>0&&rand(Math.floor((L[i-1]+s)/3)+hair*17,seed+1)<run*1.5)continue;p(a+ux*s-uy*d,b+uy*s+ux*d,Math.abs(d)>h-.8&&h>1.4&&rand(hair+R(s),seed+2)>.5?c[1]:c[0])}}}};
  // f(x): the top of the wash, to(x): where it has run out; tones from the top down, with the borders between them
  const wash=(x0,x1,f,tones,steps,seed,rim)=>{for(let x=x0;x<=x1;x++){const t=f(x);if(t>=G)continue;for(let y=Math.max(0,R(t));y<G;y++){const d=y-t;let k=0;while(k<steps.length&&d>steps[k]+nz(x,seed+k,11)*steps[k]*.34+nz(x,seed+k+9,4)*2)k++;const c=tones[k];if(c)p(x,y,d<1&&rim?rim:c)}}};
  // ---- gold leaf, laid on in long clouds
  const leaf=(x,y,w,n,s)=>{const rows=[];for(let q=0;q<n;q++){const l=w*(.24+rand(q,s+1)*.24),cx=x+(rand(q,s)-.5)*w*.8;for(let j=0;j<5;j++){const e=l-[2.6,.8,0,.8,2.6][j]*1.3;rows.push([y+q*4+j,cx-e,cx+e,j])}}for(const[Y,a,b,j]of rows)for(let X=R(a);X<=b;X++)p(X,Y,j===0?GOLD[3]:j===4?GOLD[1]:rand((X>>2)+(Y>>2)*50,s+3)>.86?GOLD[1]:rand(X+Y*60,s+4)>.965?GOLD[3]:GOLD[2])};
  leaf(142,8,64,3,21);leaf(58,41,40,1,27);
  for(let i=0;i<26;i++){const x=104+rand(i,30)*76,y=4+rand(i,31)*26;p(x,y,GOLD[i%3?2:1]);if(i%4===0)p(x+1,y,GOLD[3])}
  // ---- the sun: one round of vermilion, wet at the lower edge
  const sx=60,sy=25;for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const d=Math.hypot(i,j);if(d<=11.6+nz(Math.atan2(j,i)*9+40,4,3)*.8)p(sx+i,sy+j,d>10.4?RED[0+(i+j<0?1:0)]:i+j<-9?RED[3]:i+j>7?RED[1]:RED[2])}
  // ---- mountains. A peak is a round-shouldered needle: [middle, top row, half width, foot row, how steep]
  const peak=(list,s,rough=1)=>x=>{let t=G;for(const[c,top,w,foot,e]of list){const u=Math.abs(x-c)/w;if(u<1)t=Math.min(t,top+(foot-top)*Math.pow(u,e))}return t+nz(x,s,5)*3*rough+nz(x,s+1,2.3)*1.6*rough};
  // hanging strokes of the brush, down the shaded side of every shoulder
  const folds=(f,x0,x1,n,c,s,len=1)=>{for(let i=0;i<n;i++){const x=x0+rand(i,s)*(x1-x0),t=f(x);if(t>86)continue;const sl=cl(f(x+3)-f(x-3),-9,9)/9,l=(5+rand(i,s+1)*11)*len,y0=t+1+rand(i,s+2)*5;for(let j=0;j<l;j++){if(j>l*.55&&rand(i*20+(j>>1),s+3)>.55)continue;const X=x+sl*j*.32+Math.sin(j*.5+i)*.5;p(X,y0+j,c);if(j<l*.45&&sl>.1)p(X+1,y0+j,c)}}};
  const far=peak([[118,42,17,84,1.7],[142,33,14,84,1.9],[160,45,17,84,1.6],[182,37,15,84,1.8],[38,48,18,84,1.6],[14,42,17,84,1.7]],41);
  wash(0,W-1,far,[INK[5],'#beb397','#c8bb9a'],[9,26],42,INK[4]);folds(far,104,196,34,INK[4],44,.8);folds(far,6,54,16,INK[4],46,.8);
  const mid=peak([[104,56,13,88,1.5],[128,58,20,90,1.5],[151,60,15,90,1.6],[173,54,17,90,1.7],[194,58,16,90,1.5],[54,62,15,90,1.6],[28,60,20,90,1.5]],51);
  wash(0,W-1,mid,[INK[4],INK[5],'#b9b299'],[8,21],52,INK[3]);folds(mid,92,198,40,INK[3],54,.8);folds(mid,8,68,20,INK[3],56,.8);
  // ---- the great needle, darkest of all, with trees on its head and a waterfall down its front
  const big=peak([[88,14,9,92,2.6],[80,27,10,92,2.2],[97,33,10,92,2.1],[73,49,12,92,2],[106,56,11,92,1.9]],61,.8);
  wash(58,120,big,[INK[2],INK[3],INK[4],INK[5]],[9,26,44],62,INK[0]);
  for(let y=16;y<80;y++)for(let x=70;x<112;x++){const t=big(x);if(y<t+2)continue;const u=nz(x*1.0+y*.18,63,4)+nz(y,64,7)*.5;if(u>.24&&x>84&&y<70-rand(x>>1,65)*14)p(x,y,INK[1]);else if(u<-.42&&x<90)p(x,y,INK[4])}
  folds(big,64,116,70,INK[1],66,1.2);folds(big,64,88,18,INK[4],68,.7);
  for(const[x,y,a]of[[86,14,0],[90,15,.3],[82,25,-.3],[78,28,-.4],[96,33,.4],[100,37,.5],[73,48,-.3],[107,56,.5]]){for(let j=0;j<4;j++)p(x+a*j,y-j,INK[0]);for(let j=0;j<3;j++)for(let i=-3+j;i<=3-j;i++)if((i+j)%2||j)p(x+a*3+i,y-3-j*1.3,INK[j?0:1])}
  {let x=89;for(let y=37;y<79;y++){x+=nz(y,71,6)*.7;const w=1+(y-37)*.035;for(let i=-w-1;i<=w+1;i++)p(x+i,y,Math.abs(i)>w?INK[1]:(R(x+i)*3+(y>>2))%5===0?'#d9d6c6':'#fbf3e0')}}
  // ---- mist: bare paper that nobody has painted, lying in tongues across the feet of the mountains
  const mist=(x,y,w,h,s,c,e)=>{for(let q=0;q<h;q++){const l=w*(1-Math.abs(q-h*.45)/h*1.1)*(.75+rand(q,s)*.4),o=(rand(q,s+1)-.5)*w*.5;for(let i=-l;i<=l;i++){if(Math.abs(i)>l*.82&&rand((R(i)>>2)+q*40,s+2)>.6)continue;p(x+o+i,y+q,q<1?e:c)}}};
  for(const[x,y,w,h,s]of[[34,69,24,4,81],[88,71,30,5,83],[128,68,22,3,85],[168,70,28,4,87],[60,75,26,3,89],[146,75,34,3,80],[108,76,20,2,82],[186,76,16,2,84]])mist(x,y,w,h,s,'#cdc3a6','#dfd3b4');
  // ---- the lake, in one wash, drawn over with a drying brush
  const LAKE=78;for(let y=LAKE;y<G;y++)for(let x=0;x<W;x++){const b=(y-LAKE)/(G-LAKE)*2.6+nz(x+y*7,91,26)*.7,k=cl(Math.floor(b),0,2);g[y][x]=['#b4b19f','#a5a79c','#949c98'][k]}
  for(let i=0;i<30;i++){const y=LAKE+1+rand(i,92)*14,x=rand(i,93)*W,l=(5+rand(i,94)*20)*(.5+(y-LAKE)/14);for(let j=0;j<l;j++)if(rand((j>>1)+i*40,95)>j/l*.8)p(x+j,y,i%3?'#c9c3ab':INK[3])}
  for(let y=LAKE;y<G-4;y++)for(let i=-2;i<=2;i++)if((y+i)%3)p(90+i+nz(y,96,2)*3,y,'#dcd6c2'); // the waterfall on the water
  // the fisherman, who has been here since the Edo period and has caught nothing
  {const x=121,y=84;for(let i=-9;i<=9;i++){const u=i/9,t=y-Math.pow(Math.abs(u),2.4)*3.2;for(let j=0;j<3-Math.abs(u)*2;j++)p(x+i,t+j,j?INK[0]:INK[1])}for(let i=-7;i<=6;i++)if(i%3)p(x+i,y+4,INK[2]);
    for(const[a,b,c]of[[-1,-2,1],[0,-2,1],[1,-2,1],[-1,-3,2],[0,-3,1],[1,-3,1],[0,-4,1],[-3,-5,0],[-2,-5,0],[-1,-5,0],[0,-5,0],[1,-5,0],[2,-5,0],[-1,-6,0],[0,-6,0],[-2,-3,1]])p(x+a,y+b,INK[c]);for(let i=0;i<11;i++)p(x-3-i*.9,y-4-i*.55,INK[1]);for(let j=0;j<9;j++)if(j%2)p(x-13,y-10+j*1.2,INK[2])}
  brush([[196,90],[176,87],[150,89],[128,88]],t=>2.6-t*1.4,[INK[3],INK[4]],.75,99);
  // ---- birds, three quick touches
  for(const[x,y,s]of[[106,30,2],[113,26,3],[122,31,2]])for(let i=-s;i<=s;i++)p(x+i,y-Math.abs(i)*.6+(i===0?1:0),INK[1]);
  // ---- the pine at the left: a crooked trunk in one stroke, and needles in fans
  brush([[13,95],[17,84],[12,72],[14,60],[21,50],[20,40],[27,30],[38,24]],t=>4-t*2.6,[INK[0],INK[1]],.12,101);
  brush([[20,46],[31,43],[42,44],[53,40]],t=>1.6-t*.9,[INK[0],INK[1]],.3,103);brush([[24,34],[14,27],[9,20]],t=>1.6-t*.8,[INK[0],INK[1]],.3,105);
  for(let j=0;j<44;j++){const y=48+j,x=y<60?14+(60-y)*.6:y<72?14-(y-60)*.16:12+(y-72)*.36;if(rand(j,108)>.45)p(x-1.5,y,INK[3]);if(rand(j,109)>.7)p(x-.5,y,INK[4])}
  const fan=(x,y,w,s)=>{for(let i=-w-1;i<=w+1;i++){const h=(1-(i/(w+1.5))**2)*w*.5;for(let j=-h;j<2.4;j++)if(rand((R(i)>>1)+R(j)*30+300,s+4)>.12)p(x+i,y+j,j<-h*.3?INK[2]:INK[1])}
    const n=R(w*.62);for(let row=0;row<2;row++)for(let q=0;q<=n-row;q++){const u=((q+row*.5)/n)*2-1,X=x+u*w,Y=y+1-(1-u*u)*w*(row?.05:.4);for(let a=-3;a<=3;a++){const r=(-90+a*25+u*20)*PI/180,l=5.4-Math.abs(a)*.5+rand(q*7+a+9,s)*1.4;for(let d=0;d<l;d+=.7)p(X+Math.cos(r)*d,Y+Math.sin(r)*d*.85,INK[0])}for(const e of[-18,14]){const r=(-90+e+u*20)*PI/180;for(let d=2;d<4.6;d+=.7)p(X+Math.cos(r)*d,Y+Math.sin(r)*d*.85,INK[3])}}};
  fan(41,24,11,111);fan(25,16,9,113);fan(11,22,8,115);fan(53,40,8,117);fan(37,46,7,119);
  // ---- on the right the painter wrote a line, and stamped it
  const TXT=['.k.k.','kkkkk','..k..','.kkk.','k.k.k','.....','kkkkk','..k..','.kk.k','k..k.','.....','.kkk.','.k.k.','kkkkk','.k.k.','k...k','.....','..k..','kkkkk','.k.k.','k...k'];TXT.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='k')p(176+i,7+j,INK[1])}));
  for(let j=0;j<9;j++)for(let i=0;i<9;i++){const e=(i===0||i===8)&&(j===0||j===8)||rand(i+j*9,131)>.93;if(!e)p(174+i,31+j,[1,1,1,1,1].length&&['.........','.rr.r.rr.','.r..r..r.','.rrrrrrr.','....r....','.rrrrrrr.','.r..r..r.','.rr.r.rr.','.........'][j][i]==='r'?'#ffe9cf':RED[1])}
  // ---- the torn edge of the paper, and the silk the picture is mounted on: night blue, with a gold hemp-leaf pattern
  for(let y=0;y<G;y++){const e=191+nz(y,141,9)*7+nz(y,142,2.4)*3+Math.abs(y-50)*-.03;for(let x=R(e);x<W;x++){const d=x-e,a=(x+y)%8===0||(x-y+96)%8===0;p(x,y,d<1.2?'#fff6e2':d<2.4?'#cba676':d<3.6?'#1a1a34':a?((x+y)%16===0?GOLD[1]:'#8a6a3a'):'#2a2f5c')}}
  // ---- the roller at the left, black lacquer and gold, with the rest of the story still wound on it
  for(let y=0;y<G+7;y++)for(let x=0;x<8;x++){const c=x<1?'#fff4da':x<3?'#f1dcb3':x<5?'#dcb67e':x<7?'#b48a58':'#6e4a3a';p(x,y,(x===2||x===5)&&rand(y>>3,x+151)>.4?'#c79c66':c)}
  for(let y=0;y<G+7;y++){if(y<G-1)p(8,y,'#8f8a7c')}
  for(let y=G+4;y<H;y++)for(let x=0;x<8;x++){const t=x<2?2:x<4?1:0;p(x+(y>G+14?-1:0),y,y<G+7?GOLD[t+1]:y<G+15?['#1a1226','#4a2432','#a04a48'][t]:GOLD[t])}
  // ---- bare paper for snow, thick at the lip, with fibres, flecks of gold leaf, and some drops from the painter's brush
  const heap=x=>R(Math.sin(x/17)*.8+nz(x,161,13)*1.2);
  for(let y=G-3;y<H;y++)for(let x=8;x<W;x++){const e=G-1+heap(x);if(y>=e)g[y][x]=y===e?'#ffffff':y<e+9?'#fbf2de':(x+y)%2&&y<e+11?'#fbf2de':'#ead9b8'}
  for(let i=0;i<20;i++){let x=10+rand(i,171)*186,y=G+3+rand(i,172)*13;const n=2+rand(i,173)*5;for(let j=0;j<n;j++)p(x+j,y+Math.sin(j*.6+i)*.8,i%2?'#ffffff':'#d8c194')}
  for(let i=0;i<9;i++){const x=20+rand(i,175)*170,y=G+4+rand(i,176)*12;p(x,y,GOLD[2]);p(x+1,y,GOLD[1])}
  for(const[x,y,r]of[[74,103,1.6],[80,106,.6],[71,108,.4],[172,106,1.3],[118,109,.6]])for(let j=-r;j<=r;j++)for(let i=-r*1.7;i<=r*1.7;i++)if((i/1.7)**2+j*j<=r*r+.2)p(x+i,y+j,i+j<-r*.8?INK[2]:INK[0]);
  // reeds in front, a few strokes and no more
  for(const[x,h,a]of[[180,20,-.12],[182,26,.05],[184,16,.3],[186,22,.2],[178,12,-.4],[67,9,-.2],[69,14,.08],[71,8,.35]])for(let j=0;j<h;j++){const X=x+a*j+a*j*j*.05,Y=G-j+Math.max(0,j-h*.6)**2*Math.abs(a)*.12;p(X,Y,j>h*.75?INK[2]:INK[0]);if(j>h*.15&&j<h*.45)p(X+1,Y,INK[1])}
};
// ---- on a tall screen the scroll goes on upwards: older paper, and on it almost nothing. Two peaks above the mist, gold clouds, three cranes
LANDS_UP[12]=function({p,rand,W,H}){
  const R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),mod=(a,b)=>((a%b)+b)%b,INK=['#14162a','#2b3048','#4b5468'],GOLD=['#b57a22','#dea032','#f6c75a','#ffeaa0'],AGE=['#dcb67e','#d8b078','#d3a970','#cda169','#c79962'];
  const nz=(x,s,w)=>{const i=Math.floor(x/w),u=x/w-i,v=u*u*(3-2*u);return rand(i+500,s)*(1-v)+rand(i+501,s)*v-.5};
  for(let y=-1;y>=-H;y--)for(let x=0;x<W;x++){const b=cl((-y-26)/44+nz(x,3,30)*.6,0,4.4),i=Math.floor(b);p(x,y,AGE[Math.min(4,i+((b-i)>.76&&mod(x+y,2)?1:0))])}
  // the fibres that begin below and go on up here, and then others
  for(let i=0;i<46;i++){let x=rand(i,5)*W,y=rand(i,6)*60,a=(rand(i,7)-.5)*1.2;const n=4+rand(i,8)*9,c=i%3?'#f8ecd0':'#cfa870';for(let j=0;j<n;j++){if(R(y)<0)p(x,y,c);x+=Math.cos(a);y+=Math.sin(a);a+=(rand(i*9+j,9)-.5)*.5}}
  for(let i=0;i<120;i++){let x=rand(i,205)*W,y=-4-rand(i,206)*224,a=(rand(i,207)-.5)*1.2;const n=4+rand(i,208)*9,c=i%3?'#ecd2a2':'#b98f58';for(let j=0;j<n;j++){if(R(y)<0)p(x,y,c);x+=Math.cos(a);y+=Math.sin(a);a+=(rand(i*9+j,209)-.5)*.5}}
  // peaks so far away that they are only one wash of thin ink. Their feet are not there: the mist has them
  const peak=(c,top,foot,w,e,s,T)=>{for(let x=c-w;x<=c+w;x++){const u=Math.abs(x-c)/w,t=top+(foot-top)*Math.pow(u,e)+nz(x,s,5)*3+nz(x,s+1,2.3)*1.6;for(let y=R(t);y<foot;y++){const q=(y-(foot-34))/34;if(q>0&&nz(x+Math.floor(y/3)*31,s+2,15)+.5<q*1.15)continue;const d=y-t;p(x,y,d<1?T[0]:d<9+nz(x,s+3,9)*7?T[1]:x>c+nz(y,s+4,8)*7?T[2]:T[3])}}
    for(let i=0;i<w*.8;i++){const x=c-w*.6+rand(i,s+5)*w*1.3,u=Math.abs(x-c)/w,y=top+(foot-top)*Math.pow(u,e)+3+rand(i,s+6)*8,l=5+rand(i,s+7)*12;for(let j=0;j<l;j++)if(y+j<foot-30&&(j<l*.6||j%3))p(x+(x>c?1:-1)*j*.24,y+j,T[0])}};
  peak(150,-104,-14,26,1.9,221,['#a99a7c','#b8a581','#c2ab82','#cbb185']);peak(122,-70,-12,19,1.8,231,['#b3a27f','#c0aa82','#c8b085','#d0b688']);
  peak(48,-190,-104,24,2,241,['#a58d68','#b19669','#b99b69','#c0a06b']);peak(74,-158,-100,17,1.8,251,['#ac926a','#b6996a','#bd9e6b','#c4a36c']);
  // three trees on the high peak, from here no more than three touches
  for(const[x,y]of[[147,-101],[152,-102],[141,-92]]){for(let j=0;j<3;j++)p(x,y-j,INK[2]);for(let i=-2;i<=2;i++){p(x+i,y-3,INK[2]);if(Math.abs(i)<2)p(x+i,y-4,INK[1])}}
  const leaf=(x,y,w,n,s)=>{const rows=[];for(let q=0;q<n;q++){const l=w*(.24+rand(q,s+1)*.24),cx=x+(rand(q,s)-.5)*w*.8;for(let j=0;j<5;j++){const e=l-[2.6,.8,0,.8,2.6][j]*1.3;rows.push([y+q*4+j,cx-e,cx+e,j])}}for(const[Y,a,b,j]of rows)for(let X=R(a);X<=b;X++)p(X,Y,j===0?GOLD[3]:j===4?GOLD[1]:rand((X>>2)+(Y>>2)*50,s+3)>.86?GOLD[1]:rand(X+Y*60,s+4)>.965?GOLD[3]:GOLD[2])};
  leaf(40,-40,58,3,261);leaf(158,-58,50,2,267);leaf(96,-118,66,3,271);leaf(150,-196,60,3,277);leaf(30,-216,44,2,281);
  for(let i=0;i<70;i++){const x=12+rand(i,285)*174,y=-3-rand(i,286)*220;p(x,y,GOLD[i%3?2:1]);if(i%4===0)p(x+1,y,GOLD[3])}
  // cranes: white paper, black wing tips, one red touch on the head
  const CR=['k..............k','kk............kk','.kww........wwk.','..wwww....wwww..','...wwwwwwwwww...','r.....wwwww.....','kwwwwwwwwwwwkk..','.......www...kkk'],C2=['................','................','...ww......ww...','.wwwwwwwwwwwwww.','kkwwwwwwwwwwwwkk','rk....wwwww...kk','kwwwwwwwwwwwkk..','.......www...kkk'];
  const bird=(m,x,y)=>m.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;for(const[a,b]of[[0,1],[1,0]]){const q=m[j+b]&&m[j+b][i+a];if(c==='w'&&(!q||q==='.'))p(x+i+a,y+j+b,'#8d7a62')}})),bird2=(m,x,y)=>{bird(m,x,y);m.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(x+i,y+j,c==='w'?'#fffaf0':c==='r'?'#d23a26':INK[0])}))};
  bird2(CR,84,-34);bird2(C2,104,-48);bird2(CR,78,-60);bird2(C2,62,-136);
  // the torn edge and the silk, and the roller: exactly as below
  for(let y=-1;y>=-H;y--){const e=191+nz(y,141,9)*7+nz(y,142,2.4)*3+Math.abs(y-50)*-.03;for(let x=R(e);x<W;x++){const d=x-e,a=mod(x+y,8)===0||mod(x-y,8)===0;p(x,y,d<1.2?'#fff6e2':d<2.4?'#cba676':d<3.6?'#1a1a34':a?(mod(x+y,16)===0?GOLD[1]:'#8a6a3a'):'#2a2f5c')}
    for(let x=0;x<8;x++){const c=x<1?'#fff4da':x<3?'#f1dcb3':x<5?'#dcb67e':x<7?'#b48a58':'#6e4a3a';p(x,y,(x===2||x===5)&&rand(y>>3,x+151)>.4?'#c79c66':c)}p(8,y,'#8f8a7c')}
};
if(typeof module!=='undefined')module.exports={};
