'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Mask-seller's post: a pole on one tall sandal, in a festival coat, with four masks that nobody bought. The one at the top is the head, and
// the rest of it has to walk as that one feels: the cat strolls, the imp stamps, the cloud drags itself, the hero leaps. All four want the top.
{
  const C={coat:['#0e4a54','#1c8c78','#4cc894','#b8ffd0'],red:['#7a1430','#c82c40','#ff6458','#ffb0a0'],wood:['#6a3c2c','#a8683c','#dca060','#ffdc9c'],white:['#8c8cc0','#cfd4f0','#ffffff','#ffffff'],cat:['#b08a98','#e8d4cc','#fff8ec','#ffffff'],orange:['#a8501c','#e8883a','#ffb45c','#ffe0a0'],imp:['#8a1428','#d42c34','#ff5a48','#ffa088'],gold:['#94561a','#e0a030','#ffdc58','#fff8c0'],cloud:['#5c78c0','#94b8ec','#ccE4ff','#ffffff'],hero:['#3c2484','#6a48cc','#9a80ff','#dcd0ff'],ink:'#241038'};
  C.cloud[2]='#cce4ff';
  const W=196,H=118,CX=98,GR=102,Z=Math.round,RAD=Math.PI/180,PI=Math.PI,CAT=0,IMP=1,CLOUD=2,HERO=3;
  const K={k:C.ink,w:'#ffffff',r:'#c83048',p:'#ff9aa0',c:'#58b0ff',b:'#d8f0ff',y:'#ffe860',o:'#f0a020',s:'#cfd8f4',d:'#8890c0',g:'#58ff9c'};
  // every face is looking to the left, at you
  const FACE=[
    {n:['............','.kkk...kkk..','k...k.k...k.','............','....rr......','..k..k..k...','...kk.kk....'],t:['............','.kkk...kkk..','k...k.k...k.','....rr......','...krrk.....','...krrk.....','....kk......'],w:['.www...www..','wwwww.wwwww.','wkkww.wkkww.','wwwww.wwwww.','.www...www..','....rr......','....kk......'],s:['............','kkkkk.kkkkk.','wkkww.wkkww.','.www...www..','....rr......','..k..k..k...','...kk.kk....'],h:['k...k.k...k.','.k.k...k.k..','..k.....k...','.k.k...k.k..','k...k.k...k.','....rr......','...k.k.k....']},
    {n:['kk........kk','.kkk....kkk.','wwkkk..kkkww','wkkww..wkkww','.www....www.','............','.kkkkkkkkk..','.wk.....kw..'],t:['kk........kk','.kkk....kkk.','wwkkk..kkkww','wkkww..wkkww','.kkkkkkkkkk.','.wwkrrrkwwk.','.krrrrrrrrk.','.kwwkkkkwwk.','..kkkkkkkk..'],w:['kkkk....kkkk','.wwww..wwww.','wwwwwwwwwwww','wkkwwwwkkwww','wwwwwwwwwwww','.wwww..wwww.','............','....kkk.....','....krk.....','....kkk.....'],s:['............','kkkkk..kkkkk','wwkkw..wwkkw','.www....www.','............','.k.......k..','..kkkkkkk...','..w.....w...'],h:['k...k..k...k','.k.k....k.k.','..k......k..','.k.k....k.k.','k...k..k...k','............','.kk.kkk.kk..','.w.k...k.w..']},
    {n:['...kk..kk...','.kk......kk.','............','wwww...wwww.','wkkw...wkkw.','bccb...bccb.','.cc..k..cc..','.cc.kkk.cc..','.c.k...k.c..'],t:['...kk..kk...','.kk......kk.','............','k..k...k..k.','.kk.....kk..','cc..kkk..cc.','cc.krrrk.cc.','cc.krrrk.cc.','.c..kkk..c..'],w:['.kkk...kkk..','kwwwk.kwwwk.','wwwwk.wwwwk.','kkwwk.kkwwk.','wwwwk.wwwwk.','.kkk...kkk..','............','....kk......','....kk......'],s:['............','............','k...k.k...k.','.kkk...kkk..','............','...k...k....','....kkk.....'],h:['k...k.k...k.','.k.k...k.k..','..k.....k...','.k.k...k.k..','k...k.k...k.','cc..kkk..cc.','cc.k...k.cc.']},
    {n:['kkkkkkkkkkkk','kyykkkkkkyyk','kyyyykkyyyyk','kkywykkywykk','.kkkkkkkkkk.','.ssssssssss.','.sdsdsdsdss.','..ssssssss..'],t:['kkkkkkkkkkkk','kyykkkkkkyyk','kyyyykkyyyyk','kkywykkywykk','.kkkkkkkkkk.','.ssssssssss.','.kkkkkkkkkk.','.sdsdsdsdss.','..ssssssss..'],s:['kkkkkkkkkkkk','kwwkkkkkkwwk','kwwwwkkwwwwk','kkwwwkkwwwkk','.kkkkkkkkkk.','.ssssssssss.','.sdsdsdsdss.','..ssssssss..'],h:['kkkkkkkkkkkk','kykykkkkyykk','kkykkkkyyyyk','kykykkkywykk','.kkkkkkkkkk.','.sssskssss..','.sdskdsdsss.','..ssskssss..']}];
  FACE[3].w=FACE[3].s;
  const RAW=new Map(),raw=(i,e)=>{const id=i+e;let r=RAW.get(id);if(r)return r;const S=pxSheet(44,44),x=22,y=23;
    if(i===CAT){for(const[a,s]of[[-7,-108],[7,-70]]){S.shard(x+a,y-4,11,9,s,a>0?C.orange:C.cat,1);S.shard(x+a+(a<0?-.6:.3),y-5,7,4.6,s,C.red,0)}S.blob([[x,y,11.6,9.2,C.cat],[x-1,y+2.6,10,6.6,C.cat,.5]],1,(X,Y,k)=>(X-x-7)**2/40+(Y-y+6)**2/34<1?C.orange[Math.min(3,k+0)]:(X-x+1)**2/7+(Y-y+9)**2/9<1?C.ink:null);for(const[a,b]of[[-11,2],[-11,4],[9,2],[9,4]])S.part([0,1,2,3].map(q=>[x+a+q*(a<0?-1:1)+(a<0?1:0),y+b+(q>2?(b>2?1:-1):0),'#6a5470']),0);S.part([[x-8,y+3,K.p],[x-9,y+3,K.p],[x+6,y+3,K.p],[x+7,y+3,K.p],[x-8,y+4,K.p],[x+6,y+4,K.p]],0)}
    if(i===IMP){for(const[a,s,l]of[[-6,-112,10],[6,-66,11]])S.shard(x+a,y-6,l,6,s,C.gold,1);S.blob([[x,y,10.6,9.6,C.imp],[x-.5,y+4,9,6.4,C.imp,.5]],1);S.blob([[x-3,y-9,3.6,3,C.gold],[x+1,y-10,3.6,3,C.gold,.3],[x+4.6,y-8.6,3,2.6,C.gold,.1]],1);S.blob([[x-1.5,y+2,1.9,1.6,C.imp,1]],0)}
    if(i===CLOUD)S.blob([[x+8,y+2,6.5,6,C.cloud],[x-8.4,y+2.6,6,5.6,C.cloud],[x-3,y-4.6,8,6.8,C.cloud,.4],[x+5,y-4,6.4,5.6,C.cloud,.3],[x,y+2.6,10.4,7,C.cloud,.8]],1);
    if(i===HERO){S.shard(x,y-6,15,5,-128,C.gold,1).shard(x,y-6,15,5,-52,C.gold,1);S.blob([[x,y,10.4,10.2,C.hero]],1,(X,Y,k)=>Math.abs(X-x+1)<1.6&&Y<y-3?C.white[k]:null);S.blob([[x-1,y-7,2.4,2.2,C.red,1]],1);S.blob([[x+10,y+1,2.4,4,C.gold]],1)}
    const f=FACE[i][e]||FACE[i].n;S.map(f,K,x-7+(i===HERO?1:0),y-(i===HERO?3:i===IMP?4:i===CLOUD?5:3)-(f.length>8?1:0),0);RAW.set(id,r=S.g.map(q=>q.slice()));return r};
  const stamp=(S,i,e,X,Y,ang,k,sep=1)=>{if(k<.2)return;if(k>.8&&k<1.1)k=1;if(Math.abs(ang)<4.5)ang=0;const g=raw(i,e),c=Math.cos(ang*RAD),s=Math.sin(ang*RAD),o=[],R=Math.ceil(21*k);for(let b=-R;b<=R;b++)for(let a=-R;a<=R;a++){const u=Z(22+(a*c+b*s)/k),v=Z(22+(-a*s+b*c)/k),q=g[v]&&g[v][u];if(q)o.push([Z(X)+a,Z(Y)+b,q])}S.part(o,sep)};
  const SLOT={top:[-1,-56,0,1],l:[-29,-34,-5,1],r:[28,-34,5,1],low:[-1,-25,0,1]};
  const AT=(top,l,r,low,o={})=>{const m=[];m[top]=[...SLOT.top];m[l]=[...SLOT.l];m[r]=[...SLOT.r];m[low]=[...SLOT.low];for(const k in o)m[k]=m[k].map((v,i)=>o[k][i]===undefined?v:v+o[k][i]);return m};
  function draw(p){
    const{x=0,y=0,tilt=0,bd=0,m=AT(0,1,2,3),e='nnnn',free=0,t=0,sl=0,sr=0,sq=0,hem=0,ft=0,fan=0,coat=1}=p,S=pxSheet(W,H),X=CX+x,Y=GR-y,c=Math.cos(tilt*RAD),s=Math.sin(tilt*RAD),A=(u,v)=>{const w=v*(1-sq*.02),b=bd*(w/60)**2;return[X+(u+b)*c-w*s,Y+(u+b)*s+w*c+Math.abs(bd)*(w/60)**2*.12]};
    const lm=(a,b,w0,w1,R,o)=>S.limb(A(...a),A(...b),w0,w1,R,o);
    // the round fan stuck in the back of its collar
    const F=A(15,-58);lm([7,-42],[13,-51],2.4,2.2,C.wood,1);S.blob([[F[0]+fan*.3,F[1],9.6,9,C.white]],1,(a,b,k)=>{const u=a-F[0]-fan*.3,v=b-F[1],r=Math.hypot(u,v),g=Math.atan2(v,u);return r>7.6?C.red[k>1?2:1]:Math.sin(g+r*.9)>.62&&r<6.6?C.red[2]:null});
    // one tall sandal, the pole
    const f=A(0,0),q=ft*RAD,P=(u,v)=>[f[0]+u*Math.cos(q)-v*Math.sin(q),f[1]+u*Math.sin(q)+v*Math.cos(q)];S.limb(P(-6,-4),P(-6,-.6),4.6,4.6,C.wood,1).limb(P(5,-4),P(5,-.6),4.6,4.6,C.wood,1);S.limb(P(-11,-6),P(10,-6),4.4,4.4,C.wood,1);S.limb(P(-7,-8),P(-1,-10.4),2.4,2.8,C.red,1).limb(P(5,-8),P(1,-10.4),2.4,2.8,C.red,0);
    lm([0,-9],[0,-30],5,5,C.wood,1);lm([0,-28],[0,-52],4.6,4.2,C.wood,0);lm([-30,-43],[29,-43],3.6,3.6,C.wood,1);
    if(coat){const o=[],put=(u,v,col)=>{const a=A(u,v);o.push([Z(a[0]),Z(a[1]),col])},R=C.coat;
      // sleeves: straight along the bar, and they hang
      for(const d of[-1,1]){const sw=d<0?sl:sr;for(let u=5;u<=27;u+=.5){const L=8+u*.32,k=(u-5)/22;for(let v=0;v<=L;v+=.5){const f1=Math.sin(u*.55+v*.12+t*.12),h=v/L;let col=R[v<1.6?3:f1>.55?2:f1<-.72?0:h>.72?1:d<0?2:1];if(u>23)col=v<1.6?C.white[3]:C.white[f1>-.2?2:1];else if(h>.8&&u<23)col=Math.abs((u*.5%3)-1.5)<.8?C.white[2]:R[1];put(d*(u+sw*h*k*.4),-45+v+sw*h*k*-.35*(sw>0?1:.4),col)}}}
      // the body of it
      for(let v=-46;v<=-13;v+=.5){const h=(v+46)/33,w=9+h*4.6,dx=hem*h*h;for(let u=-w;u<=w;u+=.5){if(v>-14&&Math.sin(u*.9+t*.2)>.4)continue;const f1=Math.sin(u*.72+h*1.4+Math.sin(t*.11));let col=R[f1>.7?3:u<-3?2:f1<-.6?0:u<6?(f1>.1?2:1):1];if(h>.8){const r=Math.hypot(((u+30)%6)-3,(v+13)*1.1);col=r<3.2&&r>1.9?C.white[2]:r<1?C.white[2]:R[1]}const a=Math.abs(u+1);if(a<4.4&&h<.97){col=a<1.1?C.wood[u<-1?2:1]:C.red[a>3.6?1:2];if(a>1.6&&a<3.4&&(Z(v)+60)%7<3)col=C.white[2]}put(u+dx,v,col)}}
      S.part(o,1)}
    // the masks on their red strings, lowest first
    const I=[0,1,2,3].filter(i=>m[i][3]>=.2).sort((a,b)=>m[b][1]-m[a][1]),pos=i=>free>>i&1?[X+m[i][0],GR+m[i][1]]:A(m[i][0],m[i][1]);
    for(const i of I){const a=pos(i);stamp(S,i,e[i],a[0],a[1],m[i][2]+(free>>i&1?0:tilt),m[i][3]);
      // bow at the side of whoever is the head
      if(m[i][1]<-50&&!(free>>i&1)&&Math.abs(m[i][0])<6&&m[i][3]>.9){const b=A(m[i][0]+11,m[i][1]+4);S.limb(b,[b[0]+4-hem*.2,b[1]+6],1.9,1.6,C.red,1).limb(b,[b[0]+6-hem*.3,b[1]+3],1.9,1.6,C.red,0);S.blob([[b[0],b[1],2.2,2.1,C.red,1]],1)}}
    for(let b=GR+2;b<H;b++)S.g[b].fill(null);return S.done()}
  const mix=(a,b,u)=>typeof b==='number'?a+(b-a)*u:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,flip:0,y:0,tilt:0,bd:0,m:AT(CAT,IMP,CLOUD,HERO),e:'nnnn',free:0,t:0,sl:0,sr:0,sq:0,hem:0,ft:0,fan:0,coat:1},SNAP='flip e free coat'.split(' ');
  let clock=0;const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q),t:clock++},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||j==='t'||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const A1=AT(CAT,IMP,CLOUD,HERO),A2=AT(IMP,CAT,CLOUD,HERO);
  // two masks change places: one goes over, the other goes under
  const OVER=(up,down,from,to,q={})=>{const m=from.map(v=>[...v]),a=from[up],b=from[down],s=Math.sign(a[0])||-1;m[up]=[a[0]*.9+s*3,-62,s*40,1.05];m[down]=[b[0]-s*13,-50,-s*50,.95];return{m,...q}};
  const TALK=(k,a,b)=>[0,1,2,3].map(i=>i===a?(k%4<2?'t':'n'):i===b?(k%4<2?'n':'t'):'n').join('');
  const CATWALK=(k,q={})=>({tilt:Math.sin(k*PI/8)*3.4,ft:Math.sin(k*PI/8)*-3,hem:Math.sin(k*PI/8-1)*-3,sl:Math.sin(k*PI/8-.8)*3,sr:Math.sin(k*PI/8-.8)*-3,fan:Math.sin(k*PI/8-1.4)*4,m:A1.map((v,i)=>[v[0],v[1]+(i?Math.sin(k*PI/8-i)*.7:0),v[2]+Math.sin(k*PI/8-1.2)*(i?-6:3),v[3]]),...q});
  const STAMP=(k,q={})=>{const u=k%5/5,h=Math.sin(u*PI)*7;return{y:u===0?0:h,sq:u===0?5:0,tilt:(Math.floor(k/5)%2?4:-4)*(u===0?1:.4),sl:u===0?-3:6,sr:u===0?-3:6,hem:u===0?0:2,m:A2.map((v,i)=>[v[0],v[1]+(i===IMP?0:u===0?2:-1),v[2],v[3]]),...q}};
  // the same for when it stands and waits: only up and down, and the three below are late
  const HOPS=(k,q={})=>({y:[0,2,4,4,2][k%5],m:A2.map((v,i)=>[v[0],v[1]+(i===IMP?0:[2,1,0,-1,0][k%5]),v[2],v[3]]),...q});
  const HIT={dx:9,tilt:15,bd:9,y:3,ft:-10,sl:12,sr:-6,hem:-7,fan:7,e:'hhhh',m:[[4,-62,24,1],[-35,-44,-38,.95],[31,-50,44,.95],[-13,-23,-30,.95]]};
  const LEAVE=(i,k)=>{const d=[[36,2.9],[33,4.6],[31,3.3],[29,6]][i],t=k-d[0];return t<0?0:t*d[1]};
  const GOING=(k,dx)=>{const x=[-20,-46,27,4].map((v,i)=>v+LEAVE(i,k)),g=i=>LEAVE(i,k),o=11-dx;return[[x[0]+o,-9-Math.abs(Math.sin(k*.5))*(g(0)?2:0),Math.sin(k*.5)*6,.95],[x[1]+o,-9-(g(1)?Math.abs(Math.sin(k*.9))*9:0),Math.sin(k*.9)*12,.95],[x[2]+o,-8-Math.min(20,g(2)*.5),Math.sin(k*.4)*8,.95],[x[3]+o,-9-Math.min(34,g(3)*.6),g(3)?-24:0,.95]]};
  const M=MONSTERS.maskrack={draw,w:W,h:H,x:CX,g:GR,land:20,gone:70,moves:{
    // it comes round the corner with four different ideas of how to do it
    arrive:track([[k=>({dx:84-k*3,tilt:-11+Math.sin(k*.8)*2,bd:-9,ft:8,hem:6,sl:-3,sr:-3,y:0,e:k%6<3?'nntn':'nnnn',m:AT(CLOUD,IMP,CAT,HERO,{2:[0,2+k%2,-9]})}),14],
      [OVER(IMP,CLOUD,AT(CLOUD,IMP,CAT,HERO),0,{dx:41,e:'wtwn',tilt:4,sq:3}),3,2],[k=>STAMP(k+1,{dx:39-k*1.8,e:'ntnn',m:AT(IMP,CLOUD,CAT,HERO)}),9,2,'back'],
      [{dx:21,sq:6,tilt:3,e:'nwns',m:AT(HERO,CLOUD,CAT,IMP,{3:[0,-3]})},3,2],[(k,u)=>({dx:21-19*u,y:Math.sin(u*PI)*20,tilt:-12+u*8,ft:-14,sl:14,sr:14,hem:9,fan:6,e:'wwws',m:AT(HERO,CLOUD,CAT,IMP)}),8,1],[{dx:1,sq:6,tilt:-3,sl:-4,sr:-4,e:'nwhs',m:AT(HERO,CLOUD,CAT,IMP)},2],[k=>({dx:1,tilt:8,bd:3,sl:13,sr:-3,e:k<5?'snns':'sntn',m:AT(HERO,CLOUD,CAT,IMP)}),8,3],
      [{m:[[2,-74,0,1],[-24,-28,-30,.92],[-24,-38,10,.92],[-8,-46,-70,1]],e:'nwnw',sq:2},3,2],[{sq:5,m:AT(CAT,IMP,CLOUD,HERO,{0:[0,3]}),e:'nwnh'},2,2,'in'],[{e:'nnnn'},4,3]]),
    // the cat is comfortable. The imp says something, and gets the job; it makes a great deal of noise. The cat comes back and sits on it
    idle:track([[k=>CATWALK(k),12],[k=>CATWALK(k+12,{e:TALK(k,IMP,-1)}),8],[k=>CATWALK(k+20,{e:k<3?'stnn':TALK(k+1,IMP,CLOUD)}),6],[{...OVER(IMP,CAT,A1,0,{e:'wtnn'})},4,4],[{m:A2,e:'ntwn'},4,4],[k=>HOPS(k,{e:k%5<2?'ntwn':'nnwn'}),12,1],[{m:A2,e:'nsnn'},1,1],[{m:[[-6,-74,0,1],[-9,-50,-14,1],[...A1[2]],[...A1[3]]],e:'nwnn'},5,5],[{m:AT(CAT,IMP,CLOUD,HERO,{0:[0,3]}),e:'nwnn'},3,3],[{e:'nsnn'},2,2],[k=>CATWALK(k,{e:'nnnt'}),3,3],[k=>CATWALK(k+3,{e:TALK(k,HERO,-1)}),7],[k=>CATWALK(k+10),6]]),
    // the imp takes over. Back goes the pole, and further back; and the imp has not let go of the string in time, or perhaps it has
    attack:track([[OVER(IMP,CAT,A1,0,{e:'wtnn',sq:3}),3,2],[{m:A2,e:'ntnn',sq:4,tilt:-6},3,2],[{m:A2,e:'nnwn',tilt:17,bd:20,sq:2,ft:-10,dx:4,sl:9,sr:-6,hem:-6,fan:6},6,4],[k=>({m:A2,e:'wswn',tilt:20+(k%2),bd:27,sq:3,ft:-12,dx:5,sl:11,sr:-7,hem:-8,fan:8}),4,1],[{m:AT(IMP,CAT,CLOUD,HERO,{1:[0,0,0,-1]}),e:'wnwn',tilt:-15,bd:-24,dx:-6,ft:6,sl:-7,sr:14,hem:10,fan:-8},2,1],
      [k=>({m:AT(IMP,CAT,CLOUD,HERO,{1:[0,0,0,-1]}),e:'wnws',tilt:-7+Math.sin(k*1.6)*(7-k),bd:-9+Math.cos(k*1.6)*(14-k*2),dx:-6,sl:4,sr:4}),6],[k=>({m:AT(IMP,CAT,CLOUD,HERO,{1:[0,0,0,-1],0:[0,0,k<5?-14:8],3:[0,0,k<5?-10:10]}),e:k<5?'nnnt':'wnwn',tilt:k<5?-8:7,dx:-4,sl:k%4<2?12:2,sr:k%4<2?2:12,hem:k<5?3:-3}),9,2],
      [{m:AT(IMP,CAT,CLOUD,HERO,{1:[0,3,180]}),e:'whwn',sq:7,sl:-4,sr:-4,dx:-3},2,1],[k=>({m:AT(IMP,CAT,CLOUD,HERO,{1:[0,1,180+Math.sin(k)*8]}),e:k<5?'nhnn':'nsnt',dx:-2}),8,2],[{m:[[-5,-75,0,1],[-6,-48,90,.95],[...A1[2]],[...A1[3]]],e:'nwnn',dx:-1},4,3],[{sq:6,m:AT(CAT,IMP,CLOUD,HERO,{0:[0,4]}),e:'nwnn'},2,2,'in'],[{e:'nsnn'},4,3]]),
    hurt:[[{...B0,...HIT,t:2},2],[{...B0,...HIT,dx:12,y:0,tilt:9,bd:-6,m:[[-3,-58,-14,1],[-20,-32,22,.92],[20,-30,-22,.92],[3,-31,18,.92]],hem:5,fan:-6,t:6},4],[{...B0,dx:6,tilt:-4,bd:3,sq:3,e:'wwww',m:AT(0,1,2,3,{0:[1,0,8],1:[-2,0,-12],2:[2,0,12]}),t:9},3],[{...B0,dx:2,e:'snnn',t:11},2]],
    // four masks on the snow, and each says it was the other three. They go home separately. The pole has nobody to tell it to
    escape:track([[HIT,3],[(k,u)=>({dx:11,tilt:4,free:15,e:'wwww',sl:8,sr:8,m:[[-3-u*17,-58-Math.sin(u*PI*.8)*16+u*46,u*-30,1],[-24-u*22,-40-Math.sin(u*PI)*10+u*30,u*-90,.95],[23+u*4,-40-Math.sin(u*PI)*14+u*30,u*60,.95],[0+u*4,-30-Math.sin(u*PI)*18+u*20,u*170,.95]]}),9],[{dx:11,free:15,e:'hhhh',m:[[-20,-9,0,.95],[-46,-9,-8,.95],[27,-8,6,.95],[4,-9,0,.95]]},4,2],
      [k=>({dx:11,free:15,e:['ntnn','nntn','tnnn','ntnt','tntn','nttt'][k>>1]||'tttt',m:[[-20,-9-(k%4===0?2:0),6,.95],[-46,-9-(k%3===0?3:0),6,.95],[27,-8-(k%4===2?2:0),-6,.95],[4,-9-(k%5===0?2:0),k%2?4:-4,.95]]}),13,2],
      [k0=>{const k=k0+29;return{dx:11,free:15,tilt:k<38?0:k<44?-7:k<50?8:4,bd:k<38?0:k<44?-4:5,sl:k>50?10:2,sr:k>50?10:2,e:k<44?'nsns':'nsts',m:GOING(k,11)}},22,1],
      [(k,u)=>{const h=k%5/5;return{dx:11+118*u,free:15,y:Math.sin(h*PI)*9,sq:h===0?5:0,tilt:9,ft:4,sl:h===0?-2:13,sr:h===0?-2:13,hem:-6,e:'nsns',m:GOING(k+51,Z(11+118*u))}},19],[{dx:150,m:[0,1,2,3].map(()=>[0,-9,0,.1])},3]])},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,TR=['#58b0ff','#a8dcff','#e8f8ff','#ffffff'];
      const pic=(i,e,X,Y,a,s=1)=>{const S=pxSheet(48,48);stamp(S,i,e,24,24,a,s,1);S.done().forEach((r,b)=>r.forEach((c,q)=>{if(c)p(X-24+q,Y-24+b,c)}))};
      const tear=(X,Y,big)=>{p(X,Y-1,TR[2]);p(X,Y,TR[1]);p(X,Y+1,TR[0]);if(big){p(X+1,Y,TR[1]);p(X+1,Y+1,TR[0]);p(X-1,Y+1,TR[1])}};
      const say=(t,X,Y,d,c='#ffffff')=>{if(t<0||t>5)return;for(const[a,l]of[[-34,5],[0,6],[34,5]])for(let i=2+t*.6;i<l+t*.6;i++){const g=a*RAD;p(X+Math.cos(g)*i*d,Y+Math.sin(g)*i,c);p(X+Math.cos(g)*i*d,Y+Math.sin(g)*i+1,c)}};
      const steam=(t,X,Y,d)=>{if(t<0||t>7)return;puff(p,t,X+d*t*1.6,Y-t*.8,4,FX_C.snow,t)};
      if(mv==='arrive'){if(k<16){for(let i=0;i<7;i++){const u=(k*1.3+i*2.1)%9,b=x+84-k*3;tear(b-12-u*1.6,G-50+u*u*.62-u,i%2);tear(b+8+u*1.2,G-50+u*u*.62-u)}for(let X=Z(x+72-k*3);X<x+96;X++){p(X,G+2,X%5?'#a8dcff':'#ffffff');if(X%3)p(X,G+3,'#6cb8f4')}}
        for(const[t,X]of[[21,36],[26,27]]){puff(p,k-t,x+X-12,G,6,FX_C.snow,t);puff(p,k-t,x+X+12,G,6,FX_C.snow,t+3);steam(k-t,x+X-10,G-66,-1);steam(k-t,x+X+10,G-66,1)}
        puff(p,k-29,x+22,G,7);puff(p,k-37,x-12,G,9);puff(p,k-37,x+14,G,9,FX_C.snow,4);ring(p,k-37,x+1,G+1,10,34,FX_C.gold,.22,7);star(p,k-40,x-12,G-60,9,FX_C.gold);for(let i=0;i<4;i++)glint(p,k-39-i,x-22+i*14,G-70+i%2*12,3,FX_C.gold);star(p,k-51,x-1,G-66,8,FX_C.snow);bits(p,k-51,x,G-62,8,FX_C.gold,{sp:2,up:1.2,seed:3})}
      if(mv==='idle'){const t=k%73;for(const s of[12,16,20,24])say(t-s,x-43,G-34,-1,'#ff9a88');say(t-22,x+44,G-34,1,'#a8dcff');for(const s of[34,39,44]){puff(p,t-s,x-12,G,5,FX_C.snow,s);puff(p,t-s,x+12,G,5,FX_C.snow,s+1);steam(t-s,x-11,G-66,-1);steam(t-s,x+11,G-66,1)}for(let i=0;i<4;i++)if(t>33&&t<49){const u=(t*1.2+i*2.4)%9;tear(x+30+u*1.1,G-36+u*u*.5-u,i%2)}
        star(p,t-54,x-1,G-66,7,FX_C.snow);glint(p,t-62,x+5,G-32,4,FX_C.gold)}
      if(mv==='attack'){const E=[hx+53,G-31];say(k,x-20,G-64,-1,'#ff9a88');if(k>=6&&k<16)for(let i=0;i<3;i++)glint(p,(k-6+i*4)%10,x+38-i*9,G-58+i*9,2,FX_C.warm);
        // out it goes, horns first
        if(k>=16&&k<20){const u=(k-15)/4,X=x-20+(E[0]+8-x+20)*u,Y=G-60+29*u-Math.sin(u*PI)*8;for(let i=10;i<46;i++)for(let j=-7;j<=7;j++){if(Math.abs(j)>7-i*.13||(i+j*3+k*5)%(i<24?4:3)===0)continue;p(X+i,Y+j-i*.32*(1-u*.6),Math.abs(j)<2?'#fff0b0':Math.abs(j)<5?'#ff9a48':'#e8443c')}pic(IMP,'t',X,Y,-28,1.08)}
        star(p,k-20,E[0]-6,E[1],18,FX_C.warm);bits(p,k-20,E[0]-6,E[1],22,FX_C.gold,{sp:3.8,up:2,seed:3});ring(p,k-20,E[0]-6,E[1],5,24,FX_C.warm,.95,7);puff(p,k-20,hx+30,G,7);puff(p,k-20,hx+52,G,7,FX_C.snow,3);
        // it had not thought about the way back
        if(k>=20&&k<33){const u=(k-20)/13,X=E[0]+3+(x-5-E[0])*u,Y=E[1]+(G-58-E[1])*u-Math.sin(u*PI)*30;pic(IMP,k<23?'h':'w',X,Y,-28+u*568,1.05);if(k%2)for(let i=0;i<3;i++)p(X-13-i*4,Y+4+i,'#ffd0a0')}
        for(const[s,a]of[[27,-24],[31,24]])say(k-s,x-4+a,G-46,Math.sign(a));star(p,k-33,x-4,G-64,10,FX_C.gold);puff(p,k-33,x-15,G,6);puff(p,k-33,x+11,G,6,FX_C.snow,2);if(k>=34&&k<43)for(let i=0;i<3;i++){const a=k*.5+i*2.1;p(x-3+Math.cos(a)*15,G-70+Math.sin(a)*3.6,'#ffe07a');p(x-2+Math.cos(a)*15,G-70+Math.sin(a)*3.6,'#ffffff');p(x-3+Math.cos(a)*15,G-69+Math.sin(a)*3.6,'#ffb43c')}star(p,k-50,x-2,G-66,7,FX_C.snow)}
      if(mv==='hurt'||mv==='stun'){star(p,k,x+6,G-44,12,FX_C.gold);bits(p,k,x+4,G-44,16,[C.coat[2],'#ff6458','#ffffff','#ffdc58'],{sp:3,up:1.6,seed:2})}
      if(mv==='escape'){star(p,k,x+6,G-44,12,FX_C.gold);bits(p,k,x+4,G-44,18,[C.coat[2],'#ff6458','#ffffff','#ffdc58'],{sp:3,up:1.6,seed:2});for(const a of[-9,-35,38,15])puff(p,k-12,x+a,G,6,FX_C.snow,a+30);
        for(const[s,X,d,c]of[[16,-48,-1,'#ff9a88'],[19,-48,-1,'#ffffff'],[22,-48,-1,'#ff9a88'],[26,-48,-1,'#a8dcff']])say(k-s,x+X,G-14,d,c);
        if(k>28&&k<42){for(let i=0;i<3;i++)puff(p,k-30-i,x+12-i*8,G-2-i,4,FX_C.snow,i)}if(k>=37&&k<52)for(let i=0;i<4;i++)puff(p,k-34-i*3,x-35+i*14,G,3.6,FX_C.snow,i);if(k>=32&&k<44)for(let i=0;i<4;i++){const u=(k+i*2)%7;tear(x+34+(k-32)*3.3+i*3,G-14+u*1.8)}
        for(const s of[39,45])for(let i=0;i<3;i++)p(x+(s<40?-8:26)+i*(s<40?-3:3),G-58+Math.abs(i-1),k>=s&&k<s+5?'#ffffff':undefined);
        for(let i=0;i<4;i++){puff(p,k-56-i*5,x+34+i*31,G,6,FX_C.snow,i)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],e:'hhhh',dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
