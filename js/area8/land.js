'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../fight-art.js'));
// ---- Area 8, the glass garden: inside a huge old glasshouse on a pale winter morning. White iron arches run away from us to a
// round window at the far end, warm jungle stands on both sides, and in the middle a stone fountain froze while it was playing.
// A few panes are broken, and the snow on the floor came in there.
{
  const R=Math.round,PI=Math.PI,VX=92,VY=66,hex=c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)),mix=(a,b,t)=>{const u=hex(a),v=hex(b);return'#'+u.map((k,i)=>R(k+(v[i]-k)*t).toString(16).padStart(2,'0')).join('')};
  // ---- outside: a winter morning, blue above and warm low down
  const sky=['#58a6c6','#68b4cd','#7dc3d3','#96d1d8','#b1dedb','#cbe8dc','#e2eed9','#f3ebd0','#fbe2c2'],air=(x,y)=>{const b=Math.max(0,Math.min(8.5,y/70*8.6+Math.abs(x-VX)*-.004)),i=Math.floor(b);return Math.min(8,i+((b-i)>.7&&(x+y)%2?1:0))};
  // ---- the glasshouse. The end wall is a half circle on two short walls; every other arch is the same shape, nearer to us.
  // z = how far away a point of the glass is (1 the end, 0 here), v = how far round the arch it is, from one wall over the top to the other
  const RR=25,CY=57,FOOT=82,wallAt=(x,y)=>{const dx=x-VX,dy=y-VY,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l;let r;const c=CY-VY,b=uy*c,q=b*b-c*c+RR*RR;r=b+Math.sqrt(Math.max(0,q));
    if(VY+uy*r>CY)r=Math.min(ux?RR/Math.abs(ux):99,uy>0?(FOOT-VY)/uy:99);const ex=ux*r,ey=uy*r+VY-CY;return[r/l,ey<=0?Math.atan2(-ex,-ey)*RR:(ex<0?1:-1)*(RR*PI/2+ey),uy*r+VY]};
  const BAY=5,iron=['#7fa39c','#aebfae','#dfe2c8','#fffbe8'],broken=new Set(['2,1','1,-3','3,-2']);
  const glass=(x,y,rand)=>{const hi=Math.max(0,-y),[z,v]=wallAt(x,y);let c=sky[air(x,y)],line=0;
    if(z<1){const k=(1-z)*BAY*1.18,bay=Math.floor(k),f=k-bay,n=v/7.86+.5,lane=Math.floor(n),h=n-lane,px=1/z, // px = how big one pixel of the end wall is here
        wv=1/(7.86*px),wk=z*z*BAY*1.18/(Math.max(6,Math.hypot(x-VX,y-VY)*z))*1.0,gone=broken.has(bay+','+lane),key=bay*31+lane*7+400;
      // each pane has its own light, a bright diagonal, and snow lying along its lower edge
      const t=rand(key,2),i=air(x,y);if(!gone){c=sky[Math.max(0,Math.min(8,i-(t<.3?1:0)+(t>.8?1:0)))];const s=((h*1.1+f*.9+t)%1);if(t>.35&&s<.13)c=sky[Math.min(8,i+2)];
        const low=v>0?h:1-h,sn=(.1+rand(Math.floor(f*7)+key,3)*.2)*(1-.62*Math.min(1,hi/90));if(lane&&low>1-sn&&bay<5)c=low>1-sn+.05?'#f4fbfb':'#c9e6ea'}
      else{const e=Math.min(h,1-h,f,1-f),j=rand(Math.floor(Math.atan2(h-.5,f-.5)*2.4)+key,5)*.26+.02;c=e<j?sky[Math.max(0,i-1)]:e<j+.05?'#ffffff':'#eaf6f2'}
      // iron: thin bars along, thick arches across
      const a=Math.min(h,1-h)/wv,b=Math.min(f,1-f)/Math.max(wk,.02);if(a<(px>2.6?1:.62))c=iron[z>.7?1:v>0?3:2];if(b<(px>2.4?1.7:px>1.5?1.2:.8))c=iron[f<.5?(z>.62?2:3):z>.62?1:1];
    if(hi){const arch=b<1.7&&px>2.4;
      // two of the small panes high up are broken too
      if(bay===4&&!arch&&hi>30){const h2=h*2%1,f3=f*3%1,id=lane*10+Math.floor(h*2)*3+Math.floor(f*3);if(id===-9||id===24){const e=Math.min(h2,1-h2,f3,1-f3),j=rand(Math.floor(Math.atan2(h2-.5,f3-.5)*2.6)+id+50,5)*.24+.04;if(e>j)c=e<j+.05?'#ffffff':'#e6f4f3'}}
      // above the scene: more and more winter haze between us and the glass, and the finer bars of the big near panes come out of it
      if(c!==iron[1]&&c!==iron[2]&&c!==iron[3]&&bay>2){const m=Math.min(Math.abs(h-.5)/wv,99),q=Math.min(Math.abs(f-.33),Math.abs(f-.67))/Math.max(wk,.02);if(m<.6||q<.7)line=Math.min(1,Math.max(0,hi-6)/60)*.5}
      // the nearest arch is over our heads: a pale edge, a dark foot, bolts, and snow that lies on it
      if(arch&&bay+f>4.5){const e=(f<.5?f:f-1)*k/k/Math.max(wk,.02),bolt=(v*.42+90)%1;c=e>1.45?iron[2]:e>1.2?iron[1]:e>-.15&&e<.05?iron[1]:e<-1.5?iron[1]:e<-1.28?iron[3]:c;if(Math.abs(e-.62)<.13&&bolt<.17)c=iron[bolt<.09?3:0];if(Math.abs(e+.75)<.13&&bolt<.17)c=iron[bolt<.09?3:0]}
      if(line)c=mix(c,iron[2],Math.round(line*8)/8)}}
    const st=Math.min(1,hi/200)*10,e=Math.min(10,Math.floor(st)+((st%1)>.5&&(x+y)%2?1:0));return e?mix(c,'#b9dde2',e*.062):c};
  const FAR=['#80b6a8','#8dc2af','#9fceb5','#bbdec0'],MID=['#5b9c84','#6aac8b','#80bd92','#a5d3a0'],DEEP=['#3a7f6b','#469078','#5ba582','#82c08f'],NEAR=['#2a725a','#3c8f68','#58ae72','#98d788'],EDGE=['#14513f','#1f7450','#38a05c','#a3e07c'];
  // ---- leaves. A leaf has a lit half, a shaded half and a rib; a frond is a bent rib with leaflets on both sides; r = [dark, mid, light, highlight]
  const leaves=p=>{const leaf=(x,y,a,l,w,r,o={})=>{const{bend=0,cut=0}=o;let X=x,Y=y,q=a*PI/180;const n=l*1.6;for(let i=0;i<=n;i++){const t=i/n,h=w*Math.sin(PI*Math.min(1,t**.75))*(1-t*.12);for(let d=-h;d<=h;d+=.6){if(cut&&Math.abs(d)>w*.36&&(t*cut)%1<.3)continue;const px=X-Math.sin(q)*d,py=Y+Math.cos(q)*d,up=Math.cos(q)>=0?d<0:d>0;p(px,py,Math.abs(d)<.5?r[3]:up?(Math.abs(d)>h-1?r[3]:r[2]):Math.abs(d)>h-1?r[0]:r[1])}X+=Math.cos(q)/1.6;Y+=Math.sin(q)/1.6;q+=bend*PI/180/n}};
  const frond=(x,y,a,l,r,o={})=>{const{bend=70,ll=8,gap=3,dir=a>90||a<-90?1:-1}=o;let X=x,Y=y,q=a*PI/180;const pts=[],n=R(l);for(let i=0;i<=n;i++){pts.push([X,Y,q,i/n]);X+=Math.cos(q);Y+=Math.sin(q);q-=dir*bend*PI/180/n}
    for(const s of[-1,1])for(let i=2;i<=n;i+=gap){const[b,c,e,t]=pts[i],m=ll*Math.sin(PI*(.12+t*.8)),z=e+s*(1.05-t*.5);for(let k=0;k<m;k+=.7){const sag=k*k*.03,x1=b+Math.cos(z)*k,y1=c+Math.sin(z)*k+sag;p(x1,y1,s*dir>0?r[k<m*.7?2:3]:r[1]);if(k<m*.72)p(x1,y1+1,s*dir>0?r[1]:r[0])}}for(const[b,c]of pts)p(b,c,r[2])};return{leaf,frond}};
  // the palm fronds that hang in from both top corners
  const overhang=frond=>{frond(204,-4,150,34,EDGE,{ll:9,bend:52,dir:1});frond(203,2,118,26,EDGE,{ll:8,bend:30,dir:1});frond(-4,-3,28,34,EDGE,{ll:9,bend:52,dir:-1});frond(-3,3,62,24,EDGE,{ll:8,bend:26,dir:-1});};
LANDS[8]=function({g,p,rand,W,H,G}){const{leaf,frond}=leaves(p);
  const box=(x0,y0,x1,y1,f)=>{for(let y=R(y0);y<=y1;y++)for(let x=R(x0);x<=x1;x++)p(x,y,typeof f==='function'?f(x,y):f)};
  for(let y=0;y<G;y++)for(let x=0;x<W;x++)g[y][x]=glass(x,y,rand);
  // ---- the end wall: a low sun, firs in the snow, and a window like half a wheel
  for(let y=CY-RR;y<=FOOT;y++)for(let x=VX-RR;x<=VX+RR;x++){const dx=x-VX,dy=y-CY,d=Math.hypot(dx,dy);if(dy<0&&d>RR)continue;let c=['#bfe3dc','#d9ecd9','#efeed4','#fbe8c8','#fddfb8'][Math.max(0,Math.min(4,Math.floor((dy+RR)/7.5+((x+y)%2?.25:0))))];
    const s=Math.hypot(x-104,y-60);if(s<5)c='#fffdf0';else if(s<7)c='#fff3cc';const hill=69+Math.sin(x*.16)*2;for(let i=0;i<9;i++){const fx=VX-24+i*6.2,h=9+rand(i,21)*9,j=y-(hill+2-h);if(j>=0&&y<hill+2&&Math.abs(x-fx)<=j*.27+(j%4)*.3)c=x<fx&&j%4<2?'#d7ecec':'#9cc3bd'}if(y>=hill)c=y<hill+1.4?'#ffffff':'#dcebec';
    const an=Math.atan2(-dy,dx)*180/PI,bar=dy<0?(d>8&&Math.abs(((an+15)%30)-15)*d*PI/180<.6)||Math.abs(d-8)<.6||Math.abs(d-17)<.5:Math.abs(dx%12)<.6||dy===12;if(bar)c='#c5cdb6';if(d>RR-1.6&&dy<0||Math.abs(dx)>RR-1.6||dy===0||dy===1)c=dx<8&&dy!==1?'#f2f0da':'#a9baa8';g[y][x]=c}
  // the floor: a path of pale stones to the far door, moss at both sides, a little snow blown over it
  for(let y=FOOT;y<G;y++)for(let x=0;x<W;x++){const s=(y-VY)/(FOOT-VY),u=(x-VX)/s,d=1/s,row=Math.floor(d*17);if(Math.abs(u)>RR+1)continue;const st=Math.abs(u)<13;g[y][x]=st?((Math.floor((u+40+row%2*3)/6)*3+row)%4===0?'#b9cbbd':(row+Math.floor((u+40)/6))%2?'#cbd9c8':'#dbe5d2'):(x*5+y*3)%7<2?'#7fb193':'#8fbf9f';if(st&&rand((x>>2)+y*60,9)>.72)g[y][x]='#edf4ee'}
  const palm=(x,y,s,r,n=7,ll=.34)=>{for(let i=0;i<4;i++){}for(let j=0;j<G-y;j++){const k=Math.sin(j*.06)*2;p(x+k,y+j,r[1]);p(x+k+1,y+j,r[j%4<1?0:1]);if(s>16)p(x+k-1,y+j,r[2])}for(let i=0;i<n;i++){const a=-168+i*(156/(n-1));frond(x,y,a,s*(.8+rand(i,x|0)*.3),r,{bend:50+Math.abs(a+90)*.3,ll:s*ll,dir:a<-90?1:-1})}};
  const bush=(x,w,h,r,s)=>{for(let i=0;i<w*h/16;i++){const u=rand(i,s)*2-1,v=rand(i,s+1),y=G-v*h*Math.sqrt(1-u*u*.8);leaf(x+u*w,y,-90+u*70+(rand(i,s+2)-.5)*50,4+rand(i,s+3)*4,1.6+rand(i,s+4)*1.4,r,{bend:u*50})}};
  const mass=(f,r,s)=>{for(let x=0;x<W;x++){const t=f(x)+rand(x>>2,s)*3+Math.sin(x*.7+s)*1.2;for(let y=Math.max(0,R(t));y<G;y++)p(x,y,(x*3+y*5+(y>>2)*7)%13<2?r[1]:r[0])}},side=(a,b)=>x=>{const d=Math.abs(x-VX)-(x<VX?0:2);return d<a?999:b(d-a)};
  // far off and pale with warm mist, so that whoever stands in front of it is easy to see
  mass(side(27,d=>66-Math.min(20,d*.5)),FAR,31);palm(52,44,15,FAR,7);palm(133,47,13,FAR,7);palm(160,38,18,FAR,8);palm(24,36,18,FAR,8);
  for(let i=0;i<34;i++){const s=i%2?1:-1,d=30+rand(i,41)*78,x=VX+s*d,y=58-Math.min(14,d*.24)+rand(i,42)*24;leaf(x,y,-90+(rand(i,43)-.5)*120,7+rand(i,44)*5,2.4,FAR,{bend:s*40})}
  mass(side(33,d=>85-Math.min(20,d*.36)),MID,32);
  for(let i=0;i<30;i++){const s=i%2?1:-1,d=36+rand(i,51)*74,x=VX+s*d,y=84-Math.min(18,d*.25)+rand(i,52)*10;if(i%3)leaf(x,y,-90+(rand(i,53)-.5)*130,8+rand(i,54)*5,2.8,MID,{bend:s*40,cut:i%4?0:5});else frond(x,y+4,-90+(rand(i,53)-.5)*90,13,MID,{ll:4,bend:60})}
  // deeper in the shade at both sides, like the wings of a stage
  mass(side(66,d=>84-d*.9),DEEP,33);for(let i=0;i<22;i++){const s=i%2?1:-1,d=68+rand(i,61)*40,x=VX+s*d,y=92-(d-62)*.8+rand(i,62)*18;leaf(x,y,-90-s*20+(rand(i,63)-.5)*110,9+rand(i,64)*6,3,DEEP,{bend:s*45,cut:i%3?0:5})}
  return finish();
  function finish(){
  // ---- the fountain: two bowls of old stone, and the water exactly as it was when it froze
  const ST=['#4d6478','#71899a','#9fb3b8','#dce6dc'],IC=['#2f86b4','#5dbbd8','#a9e6f2','#ffffff'],bowl=(y,w,h,rim)=>{for(let j=0;j<=h;j++){const e=w*Math.sqrt(1-(j/(h+.6))**2);for(let i=-e;i<=e;i++){const u=i/w;p(VX+i,y+j,ST[u<-.5?3:u<0?2:u<.55?1:0])}}for(let j=-rim;j<=rim;j++)for(let i=-w-1;i<=w+1;i++){const q=(i/(w+1))**2+(j/(rim+.4))**2;if(q>1)continue;p(VX+i,y+j,q>.62?(j<0?ST[2]:i<w*.3?ST[3]:ST[1]):(i*3+j*5+90)%11<2?IC[3]:i<0?IC[2]:IC[1])}};
  for(let i=-20;i<=20;i++)for(let j=0;j<3;j++)p(VX+i,G-2+j,j?ST[i<0?2:1]:ST[3]);
  const mark=g.map(r=>r.slice());bowl(83,17,8,2.4);for(let i=-13;i<=13;i+=5)for(let j=5;j<8;j++)p(VX+i,82+j,ST[i<0?1:0]);
  for(let j=0;j<14;j++){const w=2.2+Math.abs(j-6)*.28;for(let i=-w;i<=w;i++)p(VX+i,69+j,ST[i<-w*.4?3:i<w*.3?2:0])}bowl(67,9,4,1.6);
  // ice: a stem, an umbrella of falling water that never lands, and icicles
  for(let j=0;j<22;j++){const w=.9+Math.sin(j*.9)*.35+j*.045;for(let i=-w;i<=w;i++)p(VX+i,46+j,IC[i<-.3?3:i<.7?2:1])}
  for(let q=0;q<9;q++){const s=(q-4)/4,top=46-(1-Math.abs(s))*1;for(let t=0;t<=1;t+=.03){const X=VX+s*10.5*Math.sin(t*1.45),Y=top-3.4*Math.sin(t*3.1)+t*t*(20-Math.abs(s)*1.5);if(t>.93&&q%2)continue;p(X,Y,IC[s<-.2?(t<.5?3:2):s<.4?2:1]);if(q%2===0)p(X+1,Y,IC[s<0?2:1])}}
  for(let i=-9;i<=9;i+=2){const l=2+rand(i+20,71)*5;for(let j=0;j<l;j++)p(VX+i,69+j-Math.abs(i)*.12,IC[j<l*.4?2:i<0?3:1])}for(let i=-17;i<=17;i+=3){const l=1+rand(i+30,72)*4;for(let j=0;j<l;j++)p(VX+i,85+j-Math.abs(i)*.06,IC[i<0?3:2])}
  {const own=new Set();for(let y=30;y<G-2;y++)for(let x=66;x<118;x++)if(g[y][x]!==mark[y][x])own.add(y*W+x);for(const k of own)for(const d of[-1,1,W,-W])if(!own.has(k+d)&&Math.floor((k+d)/W)<G-1)g[Math.floor((k+d)/W)][(k+d)%W]=Math.floor(k/W)<66?'#5e9fb6':'#4a6272'}
  p(VX-1,41,IC[3]);p(VX,40,IC[3]);p(VX,41,IC[2]);
  // ---- the near leaves, only at the edges
  frond(-3,66,-62,26,NEAR,{ll:8,bend:95,dir:-1});frond(202,60,-118,26,NEAR,{ll:8,bend:95,dir:1});
  leaf(-4,86,-58,24,6,EDGE,{bend:70,cut:6});leaf(-3,94,-28,20,5,EDGE,{bend:50,cut:5});leaf(-6,72,-74,22,5,EDGE,{bend:60});
  leaf(203,88,-120,22,6,EDGE,{bend:-70,cut:6});leaf(202,95,-150,17,4.6,EDGE,{bend:-46,cut:5});
  overhang(frond);
  // ---- pink: flowers in the leaves, and two baskets on long chains
  const PK=['#b4487a','#e8739c','#ffa9c2','#ffe3ea'],flower=(x,y,b=1)=>{for(const[i,j,c]of b?[[0,-2,3],[-1,-1,3],[1,-1,2],[-2,0,2],[2,0,1],[-1,1,2],[1,1,1],[0,2,1],[-1,0,2],[1,0,2],[0,-1,2],[0,1,1]]:[[-1,0,2],[1,0,1],[0,-1,3],[0,1,1]])p(x+i,y+j,PK[c]);p(x,y,'#ffd86a')};
  for(const[x,y,b]of[[6,79,1],[13,87,0],[3,91,1],[195,81,1],[189,89,0],[197,92,1],[10,70,0]])flower(x,y,b);
  for(const[x,y]of[[62,84],[70,88],[121,86],[43,62],[166,58],[127,70],[178,72],[30,76]]){p(x,y,'#e6a3b8');p(x+1,y,'#d18fae');p(x,y-1,'#f3c6d0')}
  const basket=(x,y)=>{for(let j=0;j<y;j++)p(x,j,j%3?'#8aa79e':'#dfe2c8');for(const s of[-1,1])for(let j=0;j<6;j++)p(x+s*j*.9,y+j,'#8aa79e');for(let j=0;j<5;j++)for(let i=-6+j;i<=6-j;i++)p(x+i,y+8+j,(i+j)%2?'#8a6450':i<0?'#c99a72':'#a87a5a');for(let i=0;i<13;i++){const a=x-8+rand(i,x)*16;leaf(a,y+7,a<x?120+rand(i,2)*50:20+rand(i,2)*50,5+rand(i,3)*4,1.4,NEAR,{bend:a<x?-30:30})}for(let i=0;i<5;i++)flower(x-7+i*3.4,y+5+(i%2)*3,0)};
  basket(56,13);basket(134,8);
  // ---- light through the broken panes, in long steps, and snow that comes in with it
  for(const[x0,w,s]of[[118,11,.28],[30,9,.2]])for(let y=22;y<G-1;y++)for(let i=0;i<w+y*.06;i++){const x=R(x0+(y-20)*s+i);const c=g[y]&&g[y][x],e=i<2||i>w+y*.06-3;if(!c||e&&(x+y)%2)continue;g[y][x]='#'+[1,3,5].map((k,m)=>R(parseInt(c.slice(k,k+2),16)*.84+[255,250,226][m]*.16).toString(16).padStart(2,'0')).join('')}
  // ---- the snow on the floor, with a heap under each hole, and small green things that will not wait for spring
  const heap=x=>5*Math.exp(-(((x-136)/17)**2))*.7+3.2*Math.exp(-(((x-38)/15)**2))*.7;
  for(let y=G-7;y<H;y++)for(let x=0;x<W;x++){const e=G-1-R(heap(x)*.6+Math.sin(x/17)*.8);if(y>=e)g[y][x]=y===e?'#ffffff':y<G+8?'#e8f4f0':(x+y)%2&&y<G+10?'#e8f4f0':'#c5dfdc'}
  for(let i=0;i<30;i++)p(rand(i,3)*W,G+3+rand(i,4)*13,i%2?'#ffffff':'#a9cdca');
  for(const[x,y]of[[70,104],[17,107],[112,108],[183,103]]){p(x,y,'#3f9a58');p(x,y-1,'#58b968');p(x-1,y-2,'#8fdc78');p(x+1,y-2,'#58b968');p(x-2,y-3,'#a9e88a');p(x+2,y-3,'#79cf70');p(x-1,y+1,'#a9cdca');p(x,y+1,'#a9cdca');p(x+1,y+1,'#a9cdca')}
  for(const[x,y,a]of[[88,106,0],[126,103,1],[47,109,1],[160,109,0],[9,101,1]]){p(x,y,PK[2]);p(x+1,y,PK[1]);p(x+a,y-1,PK[3]);p(x+1,y+1,'#a9cdca')}
  }
};
// ---- what a tall screen sees above that: the same vault coming over our heads, with the fronds and the chains up to where they hang
LANDS_UP[8]=({p,rand,W,H})=>{const{leaf,frond}=leaves(p);
  for(let y=-1;y>=-H;y--)for(let x=0;x<W;x++)p(x,y,glass(x,y,rand));
  const haze=(r,t)=>r.map(c=>mix(c,'#9fd0d6',t));
  // each chain goes up to the first great arch and hangs on a ring there
  for(const x of[56,134]){let y=-18;while(y>-90&&!(Math.floor((1-wallAt(x,y-1)[0])*BAY*1.18)>Math.floor((1-wallAt(x,y)[0])*BAY*1.18)))y--;for(let j=-1;j>y;j--)p(x,j,j%3?'#8aa79e':'#dfe2c8');for(const[i,j,c]of[[-1,1,3],[1,1,1],[-2,2,3],[2,2,1],[-2,3,3],[2,3,1],[-1,4,2],[1,4,1],[0,0,2],[0,5,1]])p(x+i,y+j,iron[c])}
  // higher fronds, paler and paler. All of it ends above the scene
  for(const[x,y,a,l,t]of[[-4,-46,24,30,.18],[-4,-40,58,22,.18],[204,-62,152,34,.24],[204,-56,120,24,.24],[-4,-122,30,28,.42],[204,-146,150,28,.5]]){const e=x<0?-1:1;frond(x,y,a,l,haze(EDGE,t),{ll:8,bend:46,dir:e})}
  overhang(frond);
};
}
if(typeof module!=='undefined')module.exports={};
