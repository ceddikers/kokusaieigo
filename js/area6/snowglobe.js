'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Snow globe hermit: a very shy little hermit crab who has moved into a snow globe much too big for it, and is very
// proud of the house inside. When it is frightened it goes in, the light in the tiny window goes on, and two eyes look out.
{
  const W0=172,H0=112,X0=80,G0=107,R=23,sheet=()=>pxSheet(W0,H0);
  const PINCH=['#6e1650','#c03c86','#f27cb0','#ffcade'],CR=['#3a1c60','#7440b0','#ac74e0','#e2c0ff'],WOOD=['#5c2032','#98423e','#cc704e','#f6ac78'],GOLD=['#8a4c12','#d8942a','#ffd258','#fff4be'],SKY=['#17205a','#1c2f78','#264a9c','#3a6cbc','#5c92d4'];
  const lay=(S,D,a,px,py,sep,k=1,tx=px,ty=py)=>{let x0=999,x1=0,y0=999,y1=0;D.g.forEach((r,y)=>r.forEach((c,x)=>{if(c){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}));if(x1<x0)return;const o=[];
    const q=a*Math.PI/180,c=Math.cos(q),s=Math.sin(q),X=[],Y=[];for(const[u,v]of[[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){X.push(tx+((u-px)*c-(v-py)*s)*k);Y.push(ty+((u-px)*s+(v-py)*c)*k)}
    for(let y=Math.max(0,Math.floor(Math.min(...Y)));y<=Math.min(S.H-1,Math.max(...Y)+1);y++)for(let x=Math.max(0,Math.floor(Math.min(...X)));x<=Math.min(S.W-1,Math.max(...X)+1);x++){const u=Math.round(px+((x-tx)*c+(y-ty)*s)/k),v=Math.round(py+(-(x-tx)*s+(y-ty)*c)/k),q=D.g[v]&&D.g[v][u];if(q)o.push([x,y,q])}S.part(o,sep)};
  const disc=(T,x,y,r,f,sep=1)=>{const l=[];for(let b=-Math.ceil(r);b<=r;b++)for(let a=-Math.ceil(r);a<=r;a++){const d=Math.hypot(a,b)/(r+.3);if(d<=1){const c=f(a,b,d);if(c)l.push([Math.round(x)+a,Math.round(y)+b,c])}}T.part(l,sep)};
  const HOUSE=['........ss.......','..bb...ssss......','..bB..sssrss.....','..bB.ssrrrrss....','..bBssrrrrrrss...','..bssrrrrrrrrss..','.ssrrrrrrrrrrrss.','.RRRRRRRRRRRRRRR.','..wyyyyyyywwwww..','..wyyyyyyywdddw..','..wyyyyyyywdgdw..','..wyyyyyyywdddw..','..wwwwwwwwwddDw..'];
  const TREE=['....s....','...sls...','...lgg...','..slggg..','..llggg..','.sslgggg.','..llgggg.','.slgggggg','llggggggG','....t....','....t....'];
  // the world inside, drawn once for each thing that can be going on in the window
  const inside={},world=win=>inside[win]||(inside[win]=(()=>{const S=pxSheet(52,52),lit=win!=='dark'&&win!=='loose';const g=[];for(let y=0;y<52;y++)for(let x=0;x<52;x++){const v=y-26,u=x-26,h=9+Math.sin(u*.16+1)*1.6;if(v>=h)g.push([x,y,v<h+1?'#ffffff':v<h+4?'#dfeaff':(x+y)%2&&v<h+6?'#dfeaff':'#b4c8f0'])}S.part(g);
    for(const[a,b]of[[-9,-14],[2,-17],[10,-10],[-15,-4],[14,-3],[5,-9]])S.part([[26+a,26+b,'#a8c8f4']]);
    if(win==='loose'){S.map(HOUSE,{s:'#f4f8ff',b:'#b8584a',B:'#7c3038',r:'#d0485a',R:'#8c2440',w:'#f0d8b4',d:'#7a4636',D:'#5a2e2c',g:'#ffd258',y:'#2a2450'},14,7,1);S.map(TREE,{s:'#f4f8ff',l:'#5cc08c',g:'#2c8464',G:'#1c5c50',t:'#7a4636'},33,14,1)} // everything has come unstuck
    else{S.map(HOUSE,{s:'#f4f8ff',b:'#b8584a',B:'#7c3038',r:'#d0485a',R:'#8c2440',w:'#f0d8b4',d:'#7a4636',D:'#5a2e2c',g:'#ffd258',y:lit?'#ffd968':'#2a2450'},11,22,1);S.map(TREE,{s:'#f4f8ff',l:'#5cc08c',g:'#2c8464',G:'#1c5c50',t:'#7a4636'},30,24,1);
      const W=[14,30];if(lit)S.part([[W[0],W[1],'#fff6c8'],[W[0]+1,W[1],'#fff6c8']]);if(win==='left'||win==='right'||win==='wide'||win==='shut'){const l=[];for(let j=0;j<4;j++)for(let i=0;i<7;i++)l.push([W[0]+i,W[1]+j,'#2a1c50']);for(const e of[0,4])for(let j=0;j<(win==='wide'?4:3);j++)for(let i=0;i<3;i++){const y=W[1]+j+(win==='wide'?0:1);if(win==='shut'){if(j===1)l.push([W[0]+e+i,y,'#ac74e0'])}else l.push([W[0]+e+i,y,'#ffffff'])}if(win!=='shut')for(const e of[0,4])l.push([W[0]+e+(win==='left'?0:win==='right'?2:1),W[1]+2,'#20103c'],[W[0]+e+(win==='left'?0:win==='right'?2:1),W[1]+(win==='wide'?1:3),win==='wide'?'#ffffff':'#20103c']);S.part(l)}
      if(lit&&win==='lit'){for(let i=0;i<9;i++)S.part([[13+i,36+(i%2),i%2?'#fff0b8':'#ffe89a']])}}
    return S.g})());
  // the glass ball. s: how far on the snow is, w: 0 falling quietly, 1 a whirlwind, fog: how white it has got
  function ball(T,cx,cy,o){const{s=0,w=0,n=30,fog=0,win='dark',roll=0,who=null}=o,l=[],A=world(win),q=roll*Math.PI/180,c=Math.cos(q),z=Math.sin(q);
    for(let b=-R;b<=R;b++)for(let a=-R;a<=R;a++){const d=Math.hypot(a,b)/(R+.3);if(d>1)continue;let k;if(d>.945)k=a+b<-6?'#e8f6ff':a+b>10?'#5a86cc':'#9cc6f0';else{const u=a*c+b*z,v=-a*z+b*c,e=A[Math.round(v)+26]&&A[Math.round(v)+26][Math.round(u)+26],t=(v+R)/(R*1.5)*4;k=e||SKY[Math.max(0,Math.min(4,Math.floor(t+((a+b)&1?.25:-.25))))];
        if(!e&&win!=='dark'&&win!=='loose'&&Math.hypot(u+8,v-6)<11&&(a+b)%2===0)k='#7a86b8';if(d>.86&&!e)k=SKY[Math.min(4,Math.floor(t)+1)];
        if(fog&&fxRand((a+30)*61+b+30,3+Math.floor(s))<fog)k=(a+b)%3?'#ffffff':'#d4e2fa'}l.push([cx+a,cy+b,k])}T.part(l,1);
    if(who)crab(T,cx+(who.x||0),cy+R-3-(who.y||0),{k:.8,claws:'down',...who});
    const f=[];for(let i=0;i<n;i++){const r0=fxRand(i,11),r1=fxRand(i,12),r2=fxRand(i,13),th=r0*6.283+s*(.22+r2*.2),rr=R*.88*Math.sqrt(.12+r1*.88),x1=Math.cos(th)*rr,y1=Math.sin(th)*rr*.82,x0=(r0*2-1)*R*.86+Math.sin(s*.25+i)*1.6,y0=((r1*36+s*(.3+r2*.4))%36)-19,X=x0+(x1-x0)*w,Y=y0+(y1-y0)*w;if(Math.hypot(X,Y)>R*.88)continue;const k=r2>.4?'#ffffff':'#cfe0fa';f.push([cx+X,cy+Y,k]);if(w>.5&&i%2){f.push([cx+X+Math.sin(th)*1.3,cy+Y-Math.cos(th),k])}else if(r2>.75)f.push([cx+X+1,cy+Y,k])}T.part(f);
    const g=[];for(let a=188;a<=262;a+=2.4){const p=a*Math.PI/180,m=1-Math.abs(a-225)/40;for(let e=0;e<=2.6*m+.4;e+=.8)g.push([cx+Math.cos(p)*(R*.83-e),cy+Math.sin(p)*(R*.83-e),'#ffffff'])}for(let a=276;a<=288;a+=3){const p=a*Math.PI/180;g.push([cx+Math.cos(p)*R*.8,cy+Math.sin(p)*R*.8,'#e8f6ff'])}for(let a=24;a<=66;a+=3){const p=a*Math.PI/180;if(a%2===0)g.push([cx+Math.cos(p)*R*.84,cy+Math.sin(p)*R*.84,'#a8d0f8'])}T.part(g)}
  const knob=(T,x,y)=>{T.blob([[x,y+3,4.4,2.2,GOLD]],1);T.blob([[x,y,3,3,GOLD,2]],1);T.part([[x-1,y-1,'#ffffff']])};
  // the wooden foot it stands on, with a little brass plate
  const foot=(T,cx,by)=>{const l=[];for(let j=0;j<10;j++){const hw=[14,14,14,15,15,16,16,18,18,18][j];for(let i=-hw;i<=hw;i++){const u=(i+hw)/(2*hw),t=u<.12?3:u<.5?2:u<.82?1:0,g=j<2||j>6;l.push([cx+i,by-9+j,g?GOLD[j===1||j===9?Math.max(0,t-1):t]:WOOD[j===3?Math.min(3,t+1):t]])}}T.part(l,1);T.part([[cx-3,by-5],[cx-2,by-5],[cx-1,by-5],[cx,by-5],[cx+1,by-5],[cx+2,by-5],[cx+3,by-5],[cx-3,by-4],[cx-2,by-4],[cx-1,by-4],[cx,by-4],[cx+1,by-4],[cx+2,by-4],[cx+3,by-4]].map(([a,b],i)=>[a,b,i<7?'#fff4be':i%2?'#8a4c12':'#ffd258']))};
  // ---- the crab. back: legs and body, front: eyes on stalks and claws
  function legs(T,x,gy,k,walk,s,far){for(let i=0;i<3;i++){const ph=walk+i*2.1+(s>0?1:0),fx=x+s*(6+i*3.6)*k+Math.sin(ph)*2.4,lift=Math.max(0,Math.cos(ph))*2.6,kx=x+s*(6.5+i*2.6)*k,ky=gy-(8.5-i*.8)*k-lift*.6;T.limb([x+s*4*k,gy-5.5*k],[kx,ky],2.6*k,2.2*k,CR,1);T.limb([kx,ky],[fx+s*1.5,gy-lift],2.2*k,1,CR,1)}}
  function eye(T,x,y,r,look,kind,s){disc(T,x,y,r,(a,b,d)=>{if(kind==='shut')return b===0?CR[0]:b<0?CR[2]:CR[1];if(kind==='hurt')return Math.abs(Math.abs(a)-Math.abs(b))<.9&&d<.95?'#241040':'#ffffff';if((kind==='shy'||kind==='sad')&&b<-r*.25+(kind==='sad'?s*a*.4:0))return CR[b<-r*.6?3:2];if(kind==='mad'&&b<-r*.3-s*a*.5)return CR[2];
      const pr=kind==='wide'?1:r*.45,px=Math.round(look*r*.42),py=kind==='shy'?1:0,q=Math.hypot(a-px,b-py);if(q<=pr)return a-px<0&&b-py<0?'#8a78d8':'#241040';return d>.82&&a+b>0?'#cfc4ea':'#ffffff'})}
  function claw(T,x,y,k,open,dir){const q=dir<0?180:0,m=dir<0?1:-1;T.shard(x+dir*1.5*k,y+1*k,5.4*k,2.8*k,q-m*(8+open*24),PINCH,1);T.shard(x+dir*1.5*k,y-1.4*k,6.4*k,3.6*k,q+m*(22+open*26),PINCH,1);T.blob([[x,y,3.4*k,3*k,PINCH]],1)}
  function crab(T,x,gy,o){const{k=1,look=-1,eyes='open',walk=0,claws='shy',part='all',peek=1,wob=0,cup=0,tail=0}=o;
    if(part!=='front'){
      if(tail){T.blob([[x+9*k,gy-8*k,4*k,3.4*k,['#a8486a','#e07a94','#ffb0ba','#ffdcd8']],[x+13*k,gy-10*k,3*k,2.6*k,['#a8486a','#e07a94','#ffb0ba','#ffdcd8'],1],[x+14.5*k,gy-13*k,1.8*k,1.8*k,['#a8486a','#e07a94','#ffb0ba','#ffdcd8'],2]],1)}
      legs(T,x+2*k,gy,k,walk+1.5,1);legs(T,x,gy,k,walk,-1);T.blob([[x+1*k,gy-7*k,8*k,5.2*k,CR]],1);T.part([-3,-2,-1,0,1,2,3].flatMap(i=>[[x+i*k,gy-3.6*k+Math.abs(i)*-.3,'#ddc2ff'],[x+i*k,gy-2.8*k+Math.abs(i)*-.4,'#ac74e0']]));
      if(cup)T.map(['..wwwwwwwww....','.wwwwwwwwwwwkk.','.wbbwbbwbbww.k.','.wwwwwwwwwwwkk.','.wwwwwwwwwww...','..wwwwwwwww....','...ddddddd.....'].reverse(),{w:'#ffffff',b:'#5c92e0',d:'#c4cfe8',k:'#dfe6f6'},Math.round(x-2*k),Math.round(gy-16*k),1)}
    if(part!=='back'){const L=peek,e1=[x-(5+L*1.4)*k,gy-(9+L*7)*k+wob],e2=[x+(2.4-L*.6)*k,gy-(10+L*8)*k-wob];
      T.limb([x-3*k,gy-8*k],e1,2.4*k,2*k,CR,1);T.limb([x+1*k,gy-8*k],e2,2.4*k,2*k,CR,1);
      eye(T,e2[0],e2[1],3*k,look,eyes,1);eye(T,e1[0],e1[1],3.2*k,look,eyes,-1);
      T.part([[x-6.4*k,gy-6.6*k,'#ff9ac0'],[x-5.4*k,gy-6.6*k,'#ff9ac0'],[x+1.6*k,gy-6.6*k,'#ff9ac0'],[x+2.6*k,gy-6.6*k,'#ff9ac0']]);T.part(eyes==='wide'||eyes==='hurt'?[[x-3*k,gy-7*k,'#241040'],[x-2*k,gy-7*k,'#241040'],[x-3*k,gy-6*k,'#8c2a5c'],[x-2*k,gy-6*k,'#8c2a5c']]:[[x-4*k,gy-7*k,'#241040'],[x-3*k,gy-6.2*k,'#241040'],[x-2*k,gy-6.2*k,'#241040'],[x-1*k,gy-7*k,'#241040']]);
      const C={shy:[[-8.4,-2,0,1],[4.6,-2,0,-1]],tap:[[-7,-2.4,0,1],[3.2,-2.4,0,-1]],down:[[-9,-2.4,.4,-1],[7,-2,.4,1]],up:[[-13,-13,1,-1],[10,-13,1,1]],brace:[[-12,-4,.8,-1],[8,-3,.6,1]],wave:[[-13,-11,1,-1],[4.6,-2,0,-1]],hide:null}[claws];if(C)for(const[a,b,op,d]of C)claw(T,x+a*k,gy+b*k,k*.86,op,d)}}
  function draw(p){const S=sheet(),{x=0,y=0,up=10,tilt=0,peek=1,look=-1,eyes='open',claws='shy',walk=0,hide=0,cr=null,ball:B={},knob:K=1,base=1,only=0,wob=0,lx=0}=p;if(hide)return S.g;const X=X0+x,gy=G0-y,k=1.18;
    if(cr&&cr.behind)crab(S,X0+cr.x,G0-(cr.y||0),cr);
    const cx=X+2,by=gy-up;
    if(up>1&&base&&!cr)crab(S,X-13+(1-peek)*12,gy,{k,walk,look,part:'back'});
    const D=tilt?sheet():S,cy=base?by-9-R+3:by-R;
    if(base){ball(D,cx,cy,B);if(K)knob(D,cx,cy-R-2);foot(D,cx,by)}else ball(D,cx,cy,B);
    if(tilt)lay(S,D,tilt,cx,by,1);
    if(up>1&&base&&!cr&&peek>.05)crab(S,X-14+(1-peek)*12+lx,gy-Math.max(0,up-10)*.6,{k,walk,look,eyes,claws,part:'front',peek,wob});
    if(cr&&!cr.behind)crab(S,X0+cr.x,G0-(cr.y||0),cr);
    for(let r=G0+1;r<H0;r++)S.g[r].fill(null);return S.done()}
  const B=(sn,w=0,win='dark',o)=>({s:sn,w,win,...o}),WHO=(x,walk,o)=>({x,walk,look:1,eyes:'wide',...o});
  // ---- losing: the ball jumps off its foot with the crab inside. The foot is drawn on its own: bs=[place, height, turn, standing on edge]
  const ESC=(()=>{const l=[],turn=d=>(d-14)/R*57.3;let t=0;const put=(p,n)=>{for(let i=0;i<n;){const u=t+i;let bs=null;if(p.base===0||p.hide){const q=u-9;bs=q<2?[146-q*9,q*3,-q*5]:q<5?[146-q*9.5,Math.max(0,8-(q-2)*4),0]:u<48?[107,0,0]:u<50?[108,3,-38]:u<52?[110,3,-70]:[110+(u-52)**1.35*3.6,0,(u-52)*32,1];if(bs[0]>222)bs=null}const m=bs&&(u<14||u>=47)?1:n-i,c=bs&&u<47?Math.min(m,Math.max(1,47-u)):m;l.push([bs?{...p,bs}:p,c]);i+=c}t+=n};
    put({dx:13,tilt:14,up:9,eyes:'hurt',claws:'up',ball:B(3,1,'dark',{n:44})},2);put({dx:6,up:0,ball:B(8,1,'wide',{n:44})},3);[8,5,8,6].forEach((d,i)=>put({dx:d,up:0,ball:B(12+i*2,1,'wide',{n:48})},1));
    const I=(sn,w,d,who,o)=>({base:0,up:0,dx:d,ball:B(sn,w,'loose',{n:36,roll:turn(d),who}),...o});
    put(I(20,1,8,WHO(0,0,{look:0,claws:'up'}),{y:20}),2);put(I(23,1,11,WHO(0,1,{look:0,claws:'up',y:3}),{y:13}),1);put(I(26,1,13,WHO(0,2,{eyes:'hurt'})),3);put(I(29,.9,14,WHO(0,2,{eyes:'hurt',y:2}),{y:5}),1);put(I(32,.8,14,WHO(0,2,{eyes:'hurt'})),3);
    put(I(35,.6,14,WHO(0,0,{look:-1})),3);put(I(38,.5,14,WHO(0,0,{look:1})),3);[0,1,2].forEach(i=>put(I(41+i*2,.4,14,WHO(-1,0,{look:-1,eyes:'open',claws:i%2?'shy':'wave'})),2));
    [11,7,3].forEach((d,i)=>put(I(48+i*3,.6,d,WHO(-3,1+i*1.6,{look:-1,eyes:'open'})),2));put(I(57,.8,1,WHO(-2,6,{look:-1,eyes:'hurt'})),3);
    [4,8,14,21,29,38,48].forEach((d,i)=>put(I(60+i*4,.9+(i>2?.1:0),d,WHO(i<2?3:-2+i%2*3,7+i*2.1,{claws:i>2?'up':'down',look:i<3?0:-1})),2));[59,71].forEach((d,i)=>put(I(90+i*4,1,d,WHO(-2+i*3,22+i*2,{claws:'up',look:-1})),1));put({hide:1,dx:110},11);return l})();
  const M=MONSTERS.snowglobe={draw,w:W0,h:H0,x:X0,g:G0,land:20,gone:68,moves:{
    // an empty globe comes down with a thump. A little crab in a teacup sees it, throws the cup away and moves in
    arrive:[[{up:0,rise:66,ball:B(0,.4)},1],[{up:0,rise:28,ball:B(1,.4)},1],[{up:0,ball:B(2,1,'dark',{n:44})},2],[{up:0,y:3,ball:B(5,1,'dark',{n:44})},1],[{up:0,ball:B(8,.9,'dark',{n:40})},3],...[64,54,45,37].map((x,i)=>[{up:0,ball:B(11+i*3,.7-i*.12),cr:{x,cup:1,walk:i*1.7,claws:'down'}},2]),
      [{up:0,ball:B(24,.2),cr:{x:36,cup:1,eyes:'wide'}},3],[{up:0,ball:B(27,.1),cr:{x:36,cup:1,look:1}},3],[{up:0,ball:B(30),cr:{x:36,cup:1,claws:'up'}},2],[{up:0,ball:B(31),cr:{x:36,y:5,tail:1,claws:'up',eyes:'shut'}},2],[{up:0,ball:B(33),cr:{x:33,tail:1,walk:2,claws:'down'}},2],[{up:0,ball:B(35),cr:{x:28,tail:1,walk:4,claws:'down'}},2],
      [{up:2,tilt:-14,ball:B(37,.3),cr:{x:18,tail:1,behind:1,walk:5,claws:'down'}},2],[{up:1,tilt:-9,ball:B(39,.4),cr:{x:7,tail:1,behind:1,claws:'hide',walk:6}},1],[{up:0,ball:B(41,.5)},2],[{up:0,tilt:6,ball:B(44,.7)},2],[{up:0,tilt:-6,ball:B(47,.8)},2],[{up:0,tilt:4,ball:B(50,.7)},1],[{up:0,ball:B(52,.6)},2],[{up:0,ball:B(54,.4,'lit')},3],[{up:0,ball:B(57,.3,'left')},4],
      [{up:3,peek:0,ball:B(60,.2)},1],[{up:7,peek:.3,eyes:'shy',ball:B(61,.2)},1],[{up:9,peek:.7,eyes:'shy',ball:B(63,.1)},3],[{up:12,ball:B(65)},2],[{ball:B(67)},2]],
    // it waves, is horrified at its own courage, and goes indoors for a while
    idle:[[{ball:B(0)},4],[{wob:.7,claws:'tap',ball:B(3)},4],[{up:11,wob:-.7,ball:B(6)},4],[{claws:'tap',ball:B(9)},3],[{eyes:'shut',ball:B(11)},2],[{ball:B(13)},3],[{up:11,claws:'wave',ball:B(16)},3],[{up:11,claws:'wave',wob:1,eyes:'shy',ball:B(18)},2],[{up:11,claws:'wave',wob:-.6,ball:B(20)},3],[{up:11,eyes:'wide',look:0,claws:'shy',ball:B(23)},4],
      [{up:9,peek:.8,eyes:'shy',ball:B(24,.1)},1],[{up:7,peek:.5,eyes:'shy',ball:B(25,.25)},1],[{up:5,peek:.2,eyes:'shy',ball:B(26,.4)},1],[{up:3,peek:0,ball:B(27,.5)},1],[{up:1,ball:B(28,.7)},1],[{up:0,ball:B(29,.8)},2],[{up:0,ball:B(32,.7,'lit')},2],[{up:0,ball:B(35,.5,'left')},4],[{up:0,ball:B(39,.35,'right')},3],[{up:0,ball:B(42,.2,'left')},3],[{up:2,peek:0,ball:B(43,.1)},1],[{up:4,peek:.1,eyes:'shy',ball:B(44,.1)},1],[{up:6,peek:.35,eyes:'shy',ball:B(45,.1)},1],[{up:8,peek:.7,eyes:'shy',ball:B(46)},1],[{up:10,peek:1,ball:B(47)},1]],
    attack:[[{up:11,eyes:'mad',claws:'up',ball:B(2,.2)},2],[{up:8,eyes:'mad',claws:'brace',ball:B(4,.4)},2],...[0,1,2,3,4,5,6,7,8,9].map(i=>[{x:i%2?2:-2,up:9+i%2,tilt:i%2?9:-9,eyes:'mad',claws:'brace',wob:i%2?1:-1,ball:B(7+i*3,1,'dark',{n:30+i*6,fog:i*.055})},1]),[{x:3,up:8,tilt:15,eyes:'mad',claws:'brace',ball:B(40,1,'dark',{n:90,fog:.62})},3],
      [{dx:-6,up:12,tilt:-46,eyes:'mad',claws:'brace',knob:0,ball:B(44,1,'dark',{n:90,fog:.6})},2],...[0,1,2,3,4,5].map(i=>[{dx:-6+i*.8,up:12,tilt:i%2?-41:-45,eyes:i>3?'shut':'mad',claws:'brace',knob:0,wob:i%2?1:-1,ball:B(47+i*3,1,'dark',{n:84-i*15,fog:.5-i*.1})},2]),
      [{dx:-1,up:10,tilt:-16,eyes:'open',claws:'down',knob:0,ball:B(66,.6,'dark',{n:4})},2],[{up:10,eyes:'wide',look:0,claws:'down',knob:0,ball:B(68,0,'dark',{n:3})},3],[{up:7,eyes:'shut',ball:B(70,0,'dark',{n:8})},2],[{up:11,eyes:'shy',claws:'tap',ball:B(73,0,'dark',{n:16})},3],[{ball:B(76,0,'dark',{n:24})},2]],
    hurt:[[{dx:13,tilt:14,up:9,eyes:'hurt',claws:'up',ball:B(3,1,'dark',{n:44})},2],[{dx:9,up:0,ball:B(8,1,'wide',{n:44})},5],[{dx:5,up:0,ball:B(13,.8,'shut',{n:40})},2],[{dx:3,up:5,peek:.3,eyes:'shy',ball:B(16,.6,'dark',{n:36})},1],[{dx:1,up:10,eyes:'mad',ball:B(18,.3)},2]],
    escape:ESC
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
  const cache={},keep=(id,f)=>cache[id]||(cache[id]=f()),stamp=(p,g,X,Y)=>g.forEach((r,j)=>r.forEach((c,i)=>{if(c)p(Math.round(X)+i,Math.round(Y)+j,c)}));
  M.under=(p,q,mx,G)=>{if(!q.bs)return;const[X,y,a,edge]=q.bs;
    if(!edge)stamp(p,keep('f'+a,()=>{const D=pxSheet(48,48),S=pxSheet(48,48);foot(D,24,30);D.part([...Array(27)].map((_,i)=>[11+i,20,'#3a1626']));lay(S,D,a,24,30,0);return S.done()}),X-24,G-30-y);
    else stamp(p,keep('r'+Math.round(a)%360,()=>{const S=pxSheet(48,48),t=a*Math.PI/180;disc(S,24,24,16,(i,j,d)=>{const u=i*Math.cos(t)+j*Math.sin(t),v=-i*Math.sin(t)+j*Math.cos(t);if(d<.5)return null;if(d<.6||d>.86)return GOLD[i+j<-8?3:i+j<6?2:i+j<16?1:0];if(Math.abs(v)<1.4&&u>0)return'#fff4be';return WOOD[i+j<-8?3:i+j<5?2:1]});return S.done()}),X-24,G-41)};
  const CUP=[['..wwwwwwwww....','.wwwwwwwwwwwkk.','.wbbwbbwbbww.k.','.wwwwwwwwwwwkk.','.wwwwwwwwwww...','..wwwwwwwww....','...ddddddd.....'],['.....www..','...wwwwww.','..wwbwwwww','.wwwwbwwwd','.wwwwwbwwd','..wwwwwwd.','...kkwwd..','..k..kk...','...kkk....']],CK={w:'#ffffff',b:'#5c92e0',d:'#c4cfe8',k:'#dfe6f6'};
  M.fx=(p,mv,k,T)=>{const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T;
    const flake=(X,Y,r,c='#ffffff',e='#a6e8ff')=>{X=Math.round(X);Y=Math.round(Y);p(X,Y,c);for(let i=1;i<=r;i++)for(const[a,b]of[[i,0],[-i,0],[0,i],[0,-i]])p(X+a,Y+b,i===r?e:c);if(r>1)for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])p(X+a,Y+b,e)};
    const thump=(t,X,r=8)=>{puff(p,t,X-20,G,r);puff(p,t,X+22,G,r,FX_C.snow,4);ring(p,t,X,G+1,16,42,FX_C.snow,.22,8)};
    const pic=(rows,X,Y,K)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(K[c])p(Math.round(X)+i,Math.round(Y)+j,K[c])}));
    const lid=(X,Y)=>stamp(p,keep('knob',()=>{const S=pxSheet(14,14);knob(S,7,6);return S.done()}),X-7,Y-6);
    if(mv==='arrive'){thump(k-2,x+2,10);bits(p,k-2,x,G-4,14,FX_C.snow,{sp:3.4,up:2,seed:5});[8,10,12,14].forEach((t,i)=>puff(p,k-t,x+76-i*8,G,3,FX_C.snow,i));
      glint(p,k-18,x-9,G-44,3,FX_C.ice);glint(p,k-21,x+12,G-50,2,FX_C.ice);const t=k-24;if(t>=0&&t<16){const X=x+40+t*3.6,Y=G-22-t*4+t*t*.42;if(Y<G-4)pic(CUP[(t>>1)%2],X-6,Y,CK)}puff(p,k-34,x+20,G,5);puff(p,k-37,x-12,G,4);puff(p,k-39,x+16,G,4,FX_C.snow,3);puff(p,k-49,x-14,G,4)}
    if(mv==='idle'){const c=k%56;puff(p,c-37,x-16,G,5);puff(p,c-37,x+20,G,5,FX_C.snow,4);glint(p,c-41,x-13,G-46,2,FX_C.ice);if(c>=20&&c<28)for(const[a,b]of[[-37,-28],[-40,-22],[-33,-32]])if((c>>1)%2){p(x+a,G+b,'#ffffff');p(x+a-1,G+b-1,'#ffd9ea')}}
    if(mv==='attack'){[4,6,8,10,12].forEach((t,i)=>{puff(p,k-t,x+(i%2?18:-18),G,4,FX_C.snow,i)});
      const s=k-17,NX=x-41,NY=G-52;star(p,s,NX,NY,12,FX_C.ice);
      // the blizzard: whole streaks of snow, opening out, with real flakes in it
      if(s>=0&&s<20){const far=Math.min(1,(s+.6)/3.4),from=s>14?(s-14)/5:0;for(let X=0;X<=74;X++){const u=X/74;if(u>far||u<from)continue;const w=2.4+u*13,mid=u*25+Math.sin(u*7-s*1.3)*u*2.4;for(let j=-Math.ceil(w);j<=w;j++){const e=Math.abs(j)/w,a=Math.floor((X+s*-9+400)/4)+0,b=Math.floor((j+Math.floor(X/9)+60)/2),q=fxRand(a*37+b*131,5);if(q<.12+e*e*.5+u*.2+(s>13?(s-13)*.1:0))continue;const Y=NY+mid+j;if(Y>G+1)continue;p(NX-X,Y,q>.82?'#a6e8ff':e>.6&&j>0?'#c4d8f3':q>.62?'#dff4ff':'#ffffff')}}
        for(let i=0;i<150;i++){const e=i*.082,t=s-e;if(t<0||t>5.4)continue;const u=t/3.6,q=fxRand(i,21)*2-1,X=NX-u*64-(fxRand(i,22)*8),w=3+u*19,Y=NY+u*24+q*w+Math.sin(u*4+i)*1.5;if(X<4||Y>G+1)continue;const n=2+Math.floor(fxRand(i,23)*4)+(u<.5?2:0);if(i%9===0){flake(X,Y,2);continue}for(let j=0;j<n;j++){const c=i%4===0?'#a6e8ff':i%4===1?'#dff4ff':'#ffffff';p(X+j,Y-Math.round(j*.36),c);if(i%3===0&&j<n-1)p(X+j,Y+1-Math.round(j*.36),'#c4d8f3')}}
        }
      const n=k-20;for(let i=0;i<4;i++)puff(p,n-i*2.5,H+44+[4,-6,8,-2][i],G-26+[0,8,12,-6][i],9,FX_C.snow,i);bits(p,n,H+44,G-30,16,FX_C.ice,{sp:3.2,seed:8});for(let i=0;i<3;i++){const t=n-i*3;if(t>=0&&t<7)flake(H+36+i*9,G-44+i*9+t,t<2?3:2)}
      // a little drift is left at the student's feet, and shrinks again
      if(n>3&&n<24){const hh=Math.min(5,(n-3)*.8,(24-n)*.7);for(let i=-17;i<=17;i++){const q=hh*Math.sqrt(Math.max(0,1-(i/17.5)**2))+(i%5===0?.6:0);for(let j=0;j<q;j++)p(H+46+i,G+1-j,j>q-1.4?'#ffffff':(i+j)%3?'#dfeaff':'#b9cdf0')}}
      // the brass stopper goes up, and comes down again just where it belongs
      const o=k-17;if(o>=0&&k<34){const u=o/17,X=NX+(x+2-NX)*u+(o<1?-3:0),Y=NY+(G-64-NY)*u-Math.sin(u*Math.PI)*34;lid(X,Y)}glint(p,k-34,x+2,G-60,3,FX_C.gold)}
    if(mv==='hurt'||mv==='stun'){bits(p,k,x-14,G-30,14,FX_C.ice,{sp:3,seed:2});glint(p,k-1,x-8,G-42,3,FX_C.ice);puff(p,k-2,x-10,G,6);puff(p,k-2,x+28,G,6,FX_C.snow,4)}
    if(mv==='escape'){bits(p,k,x-14,G-30,14,FX_C.ice,{sp:3,seed:2});puff(p,k-2,x-10,G,6);puff(p,k-2,x+26,G,6,FX_C.snow,4);const X=146;star(p,k-9,X+8,G-12,12,FX_C.ice);bits(p,k-9,X+8,G-10,14,FX_C.snow,{sp:3.4,seed:7});
      thump(k-12,X+15,7);thump(k-16,X+16,5);puff(p,k-14,107,G,5);[27,31].forEach((t,i)=>{const u=k-t;if(u>=0&&u<3)for(const[a,b]of[[-6,-3],[-7,0],[-6,3]])p(X+4+a-u,G-14+b,'#ffffff')});
      star(p,k-39,X-19,G-10,9,FX_C.gold);puff(p,k-39,X-20,G,6);const run=[4,8,14,21,29,38,48,59,71];run.forEach((d,i)=>{const t=k-42-(i<7?i*2:14+(i-7));puff(p,t,X-4+d,G,3+i*.55,FX_C.snow,i);bits(p,t,X-2+d,G-1,3+i,FX_C.snow,{sp:1.6+i*.2,up:1.6,life:8,seed:i+3})});
      const w=k-52;for(let i=0;i<5;i++){const t=w-i*2;puff(p,t,110+(i*2)**1.35*3.6-8,G,4,FX_C.snow,i)}puff(p,k-49,96,G,5)}
  };
}
