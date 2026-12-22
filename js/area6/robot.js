'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Wind-up robot: a tin toy from long ago, all rivets and rust, who has been the top prize in the claw machine for years.
// He moves in ticks, never smoothly. When the needle on his chest reaches nought he has to reach round and wind himself up.
{
  const W0=162,H0=108,X0=97,G0=103,sheet=()=>pxSheet(W0,H0);
  const TIN=['#46487a','#7c84b6','#b4c0e2','#f0f6ff'],RED=['#76142e','#c0283c','#ee5c4c','#ffa884'],YEL=['#96560f','#dc9a2a','#ffd45e','#fff4c0'],TEAL=['#124e58','#249a94','#6cdcc4','#d2fff0'],DARK=['#1c1838','#2e2a54','#4a4a78','#7078a8'],RUST='#a8603c';
  const lay=(S,D,a,px,py,sep,k=1,tx=px,ty=py)=>{let x0=999,x1=0,y0=999,y1=0;D.g.forEach((r,y)=>r.forEach((c,x)=>{if(c){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}));if(x1<x0)return;const o=[];
    const q=a*Math.PI/180,c=Math.cos(q),s=Math.sin(q),X=[],Y=[];for(const[u,v]of[[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){X.push(tx+((u-px)*c-(v-py)*s)*k);Y.push(ty+((u-px)*s+(v-py)*c)*k)}
    for(let y=Math.max(0,Math.floor(Math.min(...Y)));y<=Math.min(S.H-1,Math.max(...Y)+1);y++)for(let x=Math.max(0,Math.floor(Math.min(...X)));x<=Math.min(S.W-1,Math.max(...X)+1);x++){const u=Math.round(px+((x-tx)*c+(y-ty)*s)/k),v=Math.round(py+(-(x-tx)*s+(y-ty)*c)/k),q=D.g[v]&&D.g[v][u];if(q)o.push([x,y,q])}S.part(o,sep)};
  // a pressed sheet of tin: lit on the left, dark on the right, a bright top edge. slim: how much narrower it is at the foot
  const plate=(T,x0,y0,x1,y1,ramp,o={})=>{const{r=2,slim=0,sep=1,paint}=o,l=[],h=y1-y0;for(let y=y0;y<=y1;y++){const s=Math.round(slim*(y-y0)/Math.max(1,h)),e=Math.min(y-y0,y1-y),c=e<r?[r,r>2?r-2:0,0][Math.min(2,e)]:0,a=x0+s+c,b=x1-s-c;for(let x=a;x<=b;x++){const u=(x-x0-s)/(x1-x0-2*s);let t=u<.13?3:u<.55?2:u<.84?1:0;if(y===y0&&t<3)t++;if(y===y1&&t>0)t--;let q=ramp[t];if(paint)q=paint(x-x0,y-y0,t)||q;l.push([x,y,q])}}T.part(l,sep)};
  const disc=(T,x,y,r,f,sep=1)=>{const l=[];for(let b=-Math.ceil(r);b<=r;b++)for(let a=-Math.ceil(r);a<=r;a++){const d=Math.hypot(a,b)/(r+.3);if(d<=1){const c=f(a,b,d);if(c)l.push([Math.round(x)+a,Math.round(y)+b,c])}}T.part(l,sep)};
  // a ribbed metal hose
  const hose=(T,P,w,ramp,sep=1)=>{const[a,b,c]=P,l=[],n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1]))*1.6);for(let i=0;i<=n;i++){const u=i/n,x=(1-u)*(1-u)*a[0]+2*u*(1-u)*b[0]+u*u*c[0],y=(1-u)*(1-u)*a[1]+2*u*(1-u)*b[1]+u*u*c[1],dx=2*(1-u)*(b[0]-a[0])+2*u*(c[0]-b[0]),dy=2*(1-u)*(b[1]-a[1])+2*u*(c[1]-b[1]),L=Math.hypot(dx,dy)||1,ny=dx/L,nx=-dy/L,rib=Math.floor(i/1.6)%3===2;
      for(let d=-w/2;d<=w/2;d+=.6){const lit=(nx*d*-1+ny*d*-1)/(w/2);let t=lit>.45?3:lit>-.2?2:lit>-.7?1:0;if(rib)t=Math.max(0,t-2);l.push([x+nx*d,y+ny*d,ramp[t]])}}T.part(l,sep)};
  // hands, each drawn once: a red tin fist, and a clamp. Both are held at the wrist
  const memo={},hand=(kind,ang)=>{const id=kind+ang;if(memo[id])return memo[id];const D=pxSheet(48,48),S=pxSheet(48,48);
    if(kind==='fist'){plate(D,24,20,28,28,YEL,{r:1});plate(D,12,17,24,30,RED,{r:3});const l=[];for(const y of[20,23,26])for(let x=12;x<18;x++)l.push([x,y,x<14?RED[1]:RED[0]]);for(let y=18;y<30;y++)l.push([18,y,RED[0]]);l.push([14,18,'#fff0dc'],[15,18,'#fff0dc'],[14,19,RED[3]],[21,19,RED[3]]);D.part(l);D.blob([[20,28,4.4,2.8,RED,1]],1)}
    else{const op=kind==='open'?1:0;plate(D,22,20,27,28,YEL,{r:1});for(const s of[1,-1]){const l=[],q=(op?24:4)*s*Math.PI/180,C=Math.cos(q),Q=Math.sin(q);for(let i=0;i<=30;i++){const u=i/30,a=(12+u*140)*Math.PI/180,w=2.5-u*.9;for(let d=-w;d<=w;d+=.5){const X=13.4+Math.cos(a)*(8+d)-21,Y=s*Math.sin(a)*(7+d);l.push([21+X*C-Y*Q,24+X*Q+Y*C,TIN[d>w*.45?(s<0?3:1):d>-w*.4?2:s<0?1:0]])}}D.part(l,1)}D.blob([[22,24,3.4,3.4,RED]],1);D.part([[21,23,RED[3]]])}
    lay(S,D,ang,28,24,0,1,24,24);const o=[];S.g.forEach((r,y)=>r.forEach((c,x)=>{if(c)o.push([x-24,y-24,c])}));return memo[id]=o};
  const put=(T,kind,ang,x,y)=>T.part(hand(kind,ang).map(([a,b,c])=>[Math.round(x)+a,Math.round(y)+b,c]),1);
  // arms: [wrist from the shoulder], [bend], angle of the hand
  const ARM_L={mid:[[-9,8],[-9,-1],28],low:[[-5,15],[-8,6],-62],down:[[-3,17],[-5,8],-88],back:[[2,3],[-10,12],6],load:[[4,-1],[-9,12],12],shot:[[-10,0],[-3,1],0],up:[[-8,-13],[-13,-1],62],high:[[-4,-17],[-9,-8],80],flop:[[-9,12],[-11,1],-40],salute:[[-5,-12],[-15,3],118]};
  const ARM_R={mid:[[8,-8],[10,1],98],snap:[[8,-10],[9,0],84],low:[[7,13],[10,3],-104],down:[[3,17],[6,8],-92],key:[[6,10],[13,0],-128],key2:[[8,6],[15,-3],-152],up:[[8,-13],[14,-1],112],high:[[4,-17],[9,-8],98],flop:[[10,10],[13,-1],-130]};
  // the key in his back. ph turns it; spin: so fast that it is only a blur
  function key(T,x,y,ph,spin){plate(T,x-9,y-1,x-1,y+1,YEL,{r:0});const c=Math.abs(Math.cos(ph)),front=Math.cos(ph)>0;
    if(spin){const l=[],R=17;for(let b=-R;b<=R;b++)for(let a=-3;a<=3;a++){const w=3.2*Math.sqrt(1-(b/(R+1))**2);if(Math.abs(a)>w)continue;const k=(b*3+a*5+spin*7+90)%9;if(Math.abs(b)>5&&k<3)continue;l.push([x+a,y+b,Math.abs(a)>w-1?YEL[1]:k<5?YEL[3]:YEL[2]])}T.part(l,1);T.blob([[x,y,2.6,2.6,YEL]],1);return}
    if(c<.3){T.blob([[x+.5,y,3.2,3.4,YEL]],1);return}
    for(const s of[1,-1]){const l=[],cy=y+s*7*c,ry=5.6*c,rx=5.4;for(let b=-7;b<=7;b++)for(let a=-6;a<=6;a++){const d=Math.hypot(a/rx,b/ry),h=Math.hypot(a/(rx-3),b/Math.max(.1,ry-2.8*c));if(d<=1&&h>1){const lit=-(a/rx)*.7-(b/ry)*.7;l.push([x+a,Math.round(cy)+b,YEL[Math.max(0,(lit>.55?3:lit>-.1?2:lit>-.65?1:0)-(front?0:1))]])}}T.part(l,1)}
    T.blob([[x,y,2.4,2.6,YEL,1]],1)}
  function bot(T,x,gy,o){const{tx=0,ty=0,hx=0,hy=0,pop=0,fl=[0,0],fr=[0,0],armL='mid',armR='mid',fist=1,claw='open',needle=1,ph=0,spin=0,eyes='on',mouth='grin',ant=0,talk=0,nod=0}=o;
    const bx=x+tx,by=gy+ty,cx=bx+hx,cy=by-47+hy-pop;
    key(T,bx+29,by-28,ph,spin);
    // legs, then the boots
    for(const[s,f]of[[1,fr],[-1,fl]]){const X=x+s*7+f[0],Y=gy-f[1],hipX=x+Math.round(tx*.6)+s*6;hose(T,[[hipX,by-20],[(hipX+X)/2+1,(by-20+Y-6)/2],[X+1,Y-6]],6.4,TIN);
      plate(T,X-8,Y-6,X+5,Y,RED,{r:2,paint:(a,b,t)=>b===6?RED[0]:b===5?YEL[Math.max(1,t)]:a>1&&a<4&&b===1?RED[3]:null});plate(T,X-4,Y-9,X+5,Y-6,RED,{r:1,sep:1})}
    // hips and waist
    plate(T,x+Math.round(tx*.6)-10,by-23,x+Math.round(tx*.6)+10,by-18,RED,{r:1,paint:(a,b,t)=>b===3&&a%5===2?YEL[2]:null});
    plate(T,bx-8,by-26,bx+8,by-23,DARK,{r:0,paint:(a,b)=>b===1?DARK[a<6?3:2]:null});
    const arm=(s,tab)=>{const[w,b,a]=tab,sx=bx+s*15,sy=by-42;hose(T,[[sx,sy],[sx+b[0],sy+b[1]],[sx+w[0],sy+w[1]]],5,TIN);if(s<0){if(fist)put(T,'fist',a,sx+w[0],sy+w[1]);else{disc(T,sx+w[0]-1,sy+w[1],3.6,(i,j,d)=>d>.62?YEL[j<0?3:1]:'#1c1030')}}else put(T,claw,a,sx+w[0],sy+w[1]);
      T.blob([[sx-s,sy-.5,5.2,5.4,RED]],1);T.part([[sx-s-2,sy-3,'#fff0dc'],[sx-s+1,sy+2,RED[0]],[sx-s,sy+2,RED[0]]])};
    arm(1,ARM_R[armR]);
    // the body: rivets round the edge, a red panel with a dial on it, three lamps
    plate(T,bx-15,by-47,bx+15,by-26,TIN,{r:3,slim:2,paint:(a,b,t)=>(b===2||b===19)&&a%5===0&&a>2&&a<28?TIN[t>1?1:0]:(b===3||b===20)&&a%5===0&&a>2&&a<28&&t<3?TIN[t+1]:(a===26&&b>8&&b<14)||(a===27&&b===12)||(a===4&&b===17)||(a===5&&b===18)?RUST:null});
    plate(T,bx-11,by-43,bx+8,by-29,RED,{r:2,sep:1});
    const da=(-210+240*needle)*Math.PI/180,DX=bx-3,DY=by-36;disc(T,DX,DY,6.2,(a,b,d)=>{if(d>.86)return YEL[a+b<0?2:1];const an=(Math.atan2(b,a)*180/Math.PI+360+90)%360;if(d>.62)return an>240&&an<285?'#e0443c':an>60&&an<=240?'#fff8e0':an>=285||an<20?'#5cc89a':'#e8dcc0';return'#fff8e0'});
    {const l=[];for(let i=0;i<=5;i++)l.push([DX+Math.cos(da)*i,DY+Math.sin(da)*i,'#3a1030']);l.push([DX,DY,'#c0283c']);T.part(l)}
    [0,1,2].forEach(i=>T.part([[bx+6,by-41+i*4,talk&&(talk+i)%3===0?'#ffffff':['#6cdcc4','#ffd45e','#a8c8ff'][i]],[bx+6,by-40+i*4,['#249a94','#dc9a2a','#5c84d8'][i]],[bx+5,by-41+i*4,['#249a94','#dc9a2a','#5c84d8'][i]]]));
    arm(-1,ARM_L[armL]);
    // neck: a spring when the head jumps off
    if(pop>1){const l=[],y0=by-47,n=pop+3;for(let i=0;i<n;i++){const u=i/n,X=bx+(cx-bx)*u,q=i%4;for(let a=-4;a<=4;a++)if(q===0||q===2&&0||q===1&&a>2||q===3&&a<-2)l.push([X+a,y0-i,q===0?TIN[a<0?3:2]:TIN[1]])}T.part(l,1)}
    else plate(T,Math.round((bx+cx)/2)-4,by-49,Math.round((bx+cx)/2)+4,by-46,DARK,{r:0});
    // the head
    const D=nod?pxSheet(T.W,T.H):T,X=cx,Y=cy;
    {const l=[];let ax=X+1,ay=Y-17;for(let i=0;i<7;i++){const q=[0,1,1,0,-1,-1,0][i];l.push([ax+q+ant*i/6*(i/6),ay-i,i%2?YEL[1]:YEL[3]])}D.part(l,1);D.blob([[ax+ant,ay-8+Math.abs(ant)*.2,2.8,2.8,eyes==='off'?DARK:RED]],1);if(eyes!=='off')D.part([[ax+ant-1,ay-9+Math.abs(ant)*.2,'#fff0dc']])}
    disc(D,X+11,Y-8,3.6,(a,b,d)=>d>.6?RED[a+b<0?2:0]:YEL[b<0?3:1]);disc(D,X-11,Y-8,2.4,(a,b)=>RED[a+b<0?3:1]);
    D.blob([[X,Y-14,7,3.6,TEAL]],1);
    plate(D,X-11,Y-15,X+10,Y-1,TIN,{r:3,paint:(a,b,t)=>b===1&&(a===3||a===18)||b===13&&(a===3||a===18)?TIN[1]:a>17&&a<20&&b>8&&b<11?RUST:null});
    // face: two lamps with tin shutters, and a mouth like a radio
    const f=X-2;plate(D,f-8,Y-13,f+7,Y-6,DARK,{r:2,sep:0});
    for(const s of[-1,1]){const ex=f+s*4-(s>0?1:0),ey=Y-9,on={on:['#ffd45e','#fff8d0'],dim:['#a8702c','#d09a4a'],off:['#3a3a62','#5a5f90'],angry:['#ff7a3c','#ffd08a'],wide:['#fff2b0','#ffffff'],x:['#5a3a5a','#7a4a6a'],shut:['#7c84b6','#b4c0e2']}[eyes],r=eyes==='wide'?3.6:3.1;
      disc(D,ex,ey,r,(a,b,d)=>{if(d>.98)return on[0];
        if(eyes==='x')return Math.abs(Math.abs(a)-Math.abs(b))<1?'#ffe9a0':on[0];if(eyes==='shut')return b===0?DARK[0]:on[b<0?1:0];
        if(eyes==='dim'&&b<0)return b===-1?TIN[1]:TIN[2];if(eyes==='angry'&&b<-1+(-s*a)*.55-.4)return b<-1?TIN[2]:TIN[1];
        if(eyes!=='off'&&(eyes==='wide'?a===-1&&b===0||a===-1&&b===1:a<=-1&&a>=-2&&b>=0&&b<=1))return'#2a1030';return eyes==='off'?(a+b===-2?'#8890c0':on[0]):a+b<-1?on[1]:a+b<2?on[eyes==='on'?1:0]:on[0]},0)}
    {const l=[],w=mouth==='o'?3:6,h=mouth==='o'?4:3;for(let b=0;b<h;b++)for(let a=-w;a<=w;a++){const bar=a%3===0;let c=mouth==='o'?'#2a1030':bar?DARK[1]:eyes==='off'?'#5a5f90':(talk?(a+b+talk)%4<2:0)?'#ffffff':mouth==='flat'?(b===1?'#c8b070':'#5a4a5a'):b===0?'#fff8d0':'#ffd45e';if(mouth==='wavy')c=b===(Math.floor((a+6)/2)%2?0:2)||b===1?'#ffd45e':DARK[1];l.push([f+a,Y-4+b-(mouth==='o'?1:0),c])}D.part(l,1)}
    if(nod)lay(T,D,nod,X,Y,1);
  }
  function draw(p){const S=sheet(),{x=0,y=0,tilt=0,pv=-14,hide=0}=p;if(hide)return S.g;const D=tilt?sheet():S,X=X0+x,gy=G0-y;
    if(tilt){const E=pxSheet(W0,H0);bot(E,X0,G0-4,p);lay(S,E,tilt,X0+pv,G0-4,0,1,X+pv,gy)}else bot(S,X,gy,p);
    for(let r=G0+1;r<H0;r++)S.g[r].fill(null);return S.done()}
  const LIMP={eyes:'off',armL:'down',armR:'down',claw:'shut',needle:0,mouth:'flat'},step=(i,n,ph,o)=>({tx:[0,-1,0,1][i],hx:[0,-1,0,1][i],hy:i%2?0:-1,fl:[0,i===1?3:0],fr:[0,i===3?3:0],ant:[1,-1,-1,1][i],claw:i>1?'shut':'open',needle:n,ph,...o});
  const FIRE={fist:0,armL:'shot',eyes:'angry',mouth:'o'},RIG={tilt:-90,pv:-19,...LIMP};
  const M=MONSTERS.robot={draw,w:W0,h:H0,x:X0,g:G0,land:19,gone:66,moves:{
    // the claw of a claw machine lets him down, loses its grip as they always do, and drops him with a clank
    arrive:[[{...LIMP,rise:92,claws:1},2],[{...LIMP,rise:76,dx:1,claws:1},2],[{...LIMP,rise:60,dx:-1,claws:1},2],[{...LIMP,rise:44,dx:1,claws:1},2],[{...LIMP,rise:30,dx:-1,claws:1},2],[{...LIMP,rise:16,claws:1},5],[{...LIMP,rise:14,dx:-1,hx:-1,claws:2},2],[{...LIMP,rise:13,dx:1,hx:1,claws:2},3],[{...LIMP,rise:7,armL:'flop',armR:'flop',claws:3},1],
      [{...LIMP,armL:'flop',armR:'flop',hy:4,ty:2,fl:[-3,0],fr:[3,0],claws:4},2],[{...LIMP,pop:7,ant:3,armL:'low',armR:'low',claws:5},2],[{...LIMP,hy:3,ant:-2,claws:6},5],[{...LIMP,hy:3,claws:7},5],
      [{...LIMP,hy:3,ph:.5,needle:.2},2],[{...LIMP,hy:2,ph:1,needle:.4},2],[{...LIMP,hy:2,ph:1.5,needle:.6,eyes:'dim'},1],[{...LIMP,hy:2,ph:1.5,needle:.6},2],[{...LIMP,hy:1,ph:2,needle:.8,eyes:'dim'},2],[{armL:'low',armR:'mid',hy:-2,ph:2.5,eyes:'wide',ant:3},2],[{armL:'mid',armR:'snap',ant:-2,talk:1},2],[{armL:'salute',armR:'snap',talk:2,ant:1,claw:'shut'},5],[{armL:'salute',talk:3},2],[{hy:-1},3]],
    // the needle runs down, he droops, and has to wind himself up again
    idle:[...[0,1,2,3,0,1,2,3].map((i,n)=>[step(i,1-n*.08,n*.4,{talk:n%4===3?1:0}),3]),[step(1,.34,3.2,{hy:0,claw:'open'}),4],[step(0,.22,3.4,{hy:1,eyes:'dim',claw:'shut'}),4],[{hy:2,needle:.15,ph:3.45,eyes:'dim',armL:'low',armR:'mid',claw:'shut',ant:1},1],[{hy:3,ty:1,needle:.08,ph:3.5,eyes:'dim',mouth:'flat',armL:'down',armR:'low',claw:'shut',ant:2},6],
      [{hy:-1,needle:.05,ph:3.5,eyes:'wide',mouth:'o',armL:'down',armR:'low',ant:-2,claw:'shut'},3],...[0,1,2,3,4,5].map(n=>[{armR:n%2?'key2':'key',claw:'shut',armL:'low',needle:.05+Math.ceil(n/2)*.3,ph:3.7+n*.75,hy:n%2?-1:1,hx:1,tx:1,mouth:'flat',ant:n%2?1:-1},2]),[{armR:'up',armL:'mid',eyes:'wide',hy:-2,ant:3,needle:1,ph:8,talk:1},3],[{armR:'snap',ant:-2,ph:8.6,talk:2,hy:0},3]],
    attack:[[{eyes:'angry',mouth:'flat',needle:.9},2],[{armL:'back',tx:2,hx:2,eyes:'angry',mouth:'flat',needle:.8,ph:.5},3],[{armL:'load',tx:3,hx:3,tilt:5,eyes:'angry',mouth:'flat',needle:.7,ph:1,fl:[-2,0]},3],...[0,1,2].map(i=>[{armL:'load',tx:3,hx:i%2?2:4,tilt:6,eyes:'angry',mouth:'flat',needle:.6,ph:1.5+i*.5,ant:i%2?-3:3,fl:[-2,0],claw:i%2?'open':'shut'},2]),
      [{...FIRE,dx:-4,tx:-3,hx:-3,tilt:-4,needle:.4},2],[{...FIRE,dx:3,tilt:7,needle:.3,ant:3},3],[{...FIRE,dx:-1,tx:-2,hx:-2,tilt:-3,eyes:'on',needle:.3,ant:-3},3],[{...FIRE,eyes:'on',mouth:'grin',needle:.3,armR:'mid'},3],...[0,1,2,3,4].map(i=>[{fist:0,armL:'shot',armR:i%2?'key2':'key',claw:'shut',ph:-i*.75,tx:1,hx:1,hy:i%2,mouth:'flat',needle:.3+i*.15},2]),
      [{dx:7,tilt:9,armL:'high',eyes:'wide',mouth:'o',ant:4,needle:1},2],[{dx:3,tilt:3,armL:'up',eyes:'wide',ant:-3},2],[{talk:1,armR:'snap'},3],[{talk:2,claw:'shut'},2]],
    hurt:[[{dx:13,tilt:12,pop:12,nod:16,ant:4,eyes:'x',mouth:'wavy',armL:'up',armR:'up',needle:.2,ph:.6},2],[{dx:9,tilt:7,pop:8,nod:-14,ant:-4,eyes:'x',mouth:'wavy',armL:'flop',armR:'flop',needle:.8,ph:1},2],[{dx:8,tilt:6,pop:5,nod:10,ant:3,eyes:'x',mouth:'wavy',armL:'flop',armR:'flop',needle:.3,ph:1},3],[{dx:4,tilt:2,hy:3,eyes:'dim',armL:'low',armR:'mid',mouth:'flat',needle:.6},3],[{dx:1,hy:-1,ant:-1},2]],
    // he runs down in the middle of a step, falls flat on his face, and the key, now on top, turns him into a helicopter
    escape:[[{dx:13,tilt:12,pop:12,nod:16,ant:4,eyes:'x',mouth:'wavy',armL:'up',armR:'up',needle:.2,ph:.6},2],[{dx:7,hy:2,eyes:'dim',mouth:'flat',needle:.3,ph:1},3],[step(1,.28,1.3,{dx:6}),2],[step(2,.24,1.6,{dx:5}),2],[step(3,.2,1.9,{dx:4}),3],[step(0,.16,2.1,{dx:3,hy:1,armL:'low'}),4],[step(1,.1,2.3,{dx:2,hy:2,eyes:'dim',mouth:'flat',armL:'low',armR:'low',claw:'shut'}),5],[{...LIMP,dx:2,hy:3,fl:[-1,2],ph:2.4,eyes:'dim',needle:.04},3],[{...LIMP,dx:2,hy:3,fl:[-1,2],ph:2.4},1],[{...LIMP,dx:2,hy:3,fl:[-1,2],ph:2.4,eyes:'dim'},1],[{...LIMP,dx:2,hy:4,ty:1,fl:[-1,1],ph:2.4},6],
      [{...LIMP,dx:2,hy:4,tilt:-7},2],[{...LIMP,dx:2,hy:4,tilt:-4},2],[{...LIMP,dx:2,hy:4,tilt:-10},3],[{...LIMP,dx:2,hy:4,tilt:-27},1],[{...LIMP,dx:2,hy:4,tilt:-56,pv:-16},1],[{...RIG,dx:2},2],[{...RIG,dx:2,tilt:-84,armR:'flop'},2],[{...RIG,dx:2},6],[{...RIG,dx:2,ph:.6},2],[{...RIG,dx:2,ph:1.1},2],
      ...[1,2,3].map(i=>[{...RIG,dx:2,spin:i,eyes:i>1?'dim':'off'},1]),...[[2,2,2],[4,6,2],[8,13,1],[13,21,1],[19,31,1],[26,43,1],[34,57,1],[43,74,1],[54,92,1]].map(([dx,rise,t],i)=>[{...RIG,armL:'mid',fl:[-4,0],fr:[-6,0],eyes:'wide',mouth:'o',dx,rise,spin:i+4},t]),[{hide:1},3]]
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
  // where the flying fist is, tick by tick after it leaves: [wrist x, height, turn]
  const FLY=[[110,42,0],[98,40,0],[84,38,0],[71,36,0],[61,34,0],[56,33,0],[56,33,0],[57,33,0],[62,35,20],[67,30,70],[70,20,130],[71,8,175],[71,6,180],[75,6,180],[82,9,150],[88,6,180],[94,6,180],[99,12,130],[105,7,170],[110,18,90],[116,32,30]];
  const GEAR=['.k.k.','kyyyk','.y.y.','kyyyk','.k.k.'],NUT=['.ss.','s..s','s..d','.dd.'],SPR=['sss','..d','sss','d..','sss'],BOLT=['sss','.d.','.d.','.s.'];
  // the claw: 0..1 how far it is open
  function grab(p,X,Y,open){for(let y=0;y<Y;y++){p(X-1,y,TIN[y%4<2?2:1]);p(X,y,TIN[y%4<2?1:0])}
    const put=(l)=>{const S=pxSheet(64,40);l(S);S.done().forEach((r,j)=>r.forEach((c,i)=>{if(c)p(X-32+i,Y-6+j,c)}))};
    put(S=>{const w=15+open*7;for(const s of[1,-1]){const P=[];for(let i=0;i<=30;i++){const u=i/30,x=32+s*(Math.sin(Math.min(1,u*1.15)*2.2)*w*.98+u*(open*5)),y=8+u*21-open*u*4;for(let d=-1.6;d<=1.6;d+=.6)P.push([x+d,y+(u<.4?d*s*-.6:0),TIN[s<0?(d<0?3:2):d<0?2:1]])}S.part(P,1);const u=1,x=32+s*(Math.sin(2.2)*w*.98+open*5),y=29-open*4;S.part([[x,y,'#ee5c4c'],[x-s,y+1,'#ee5c4c'],[x-s,y,'#ffa884'],[x-s*2,y+1,'#c0283c']],1)}
      S.blob([[32,8,8,5,RED],[32,3,3.4,3.4,YEL,1]],1);S.part([[28,5,'#fff0dc'],[29,5,'#fff0dc'],[28,6,'#fff0dc']])})}
  const sprite=(p,rows,X,Y,K)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(K[c])p(Math.round(X)+i,Math.round(Y)+j,K[c])}));
  // lying down he is as long as he is tall, so his shadow is too
  M.under=(p,q,mx,G)=>{if(!(q.tilt<-50))return;const w=42-Math.min(26,(q.rise||0)*.6);for(let i=-w;i<=w;i++)for(let j=0;j<3;j++)if((i/w)**2+((j-1)/1.6)**2<1)p(Math.round(mx-50+i),G+j,'#9db4dc')};
  M.fx=(p,mv,k,T)=>{const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T;
    // his insides: cogs, nuts, springs. They bounce once and lie in the snow
    const parts=(t,X,Y,n,seed,sp=3,life=40)=>{if(t<0||t>life)return;for(let i=0;i<n;i++){const a=-Math.PI*(.08+fxRand(i,seed)*.84),v=sp*(.6+fxRand(i,seed+1)*.7),vx=Math.cos(a)*v,vy=Math.sin(a)*v*1.3,g=.62,land=G-2+Math.floor(fxRand(i,seed+2)*6),h=land-Y,t1=(-vy+Math.sqrt(vy*vy+2*g*h))/g;let X1,Y1;if(t<t1){X1=X+vx*t;Y1=Y+vy*t+g*t*t/2}else{const u=Math.min(t-t1,6);X1=X+vx*t1+vx*.3*u;Y1=land-Math.max(0,u*(6-u)*.45)}if(t>life-10&&t%2)continue;
      sprite(p,[GEAR,NUT,SPR,BOLT][i%4],X1,Y1-3,{k:YEL[1],y:YEL[i%8<4?2:3],s:TIN[3],d:TIN[1]})}};
    const steam=(t,X,Y,dir,n=5)=>{if(t<0||t>9)return;for(let i=0;i<n;i++){const u=t-i*.8;if(u<0)continue;const x0=X+dir*(2+u*2.1),y0=Y-u*.9-i*.4,r=1+u*.42;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(a*a+b*b<=r*r+.4&&!(u>4&&fxRand(Math.round(a*3+b*7+20),i)<(u-4)*.2))p(x0+a,y0+b,a+b<0?'#ffffff':'#d6e0f6')}};
    // little marks for each click of the key
    const click=(t,X,Y)=>{if(t<0||t>3)return;for(const[a,b]of[[1,-.8],[1.2,0],[1,.8]])for(let i=0;i<3-(t>2?1:0);i++)p(X+a*(8+t+i),Y+b*(8+t+i),t<2?'#fff4c0':'#ffd45e')};
    const chain=(x0,y0,x1,y1,sag,wave=0)=>{const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/3.2));for(let i=0;i<=n;i++){const u=i/n,X=Math.round(x0+(x1-x0)*u),Y=Math.round(Math.min(G+1,y0+(y1-y0)*u+Math.sin(u*Math.PI)*sag+Math.sin(u*9+k*2)*wave));if(i%2){for(let a=-1;a<=1;a++)p(X+a,Y,TIN[3]);p(X-1,Y+1,TIN[1]);p(X,Y+1,TIN[1]);p(X+1,Y+1,TIN[1])}else{p(X,Y-1,TIN[3]);p(X-1,Y,TIN[2]);p(X+1,Y,TIN[1]);p(X,Y+2,TIN[0]);p(X-1,Y+1,TIN[1]);p(X+1,Y+1,TIN[0])}}};
    if(mv==='arrive'){let t=0,q=null;for(const[P,n]of M.moves.arrive){if(k<t+n){q=P;break}t+=n}const up=k-24;
      if(q&&q.claws){const n=q.claws,Y=n<4?G-Math.max(13,q.rise)-76:G-89-Math.max(0,(up-8)*4.5),o=n===1?0:n===2?(k%2?.35:.5):n<7?(up<9||Math.floor(up/3)%2?1:0):.4;if(Y>-30)grab(p,x+(q.dx||0)*.5,Math.round(Y),o)}
      puff(p,up,x-14,G,9);puff(p,up,x+16,G,9,FX_C.snow,4);ring(p,up,x,G+1,14,42,FX_C.snow,.22,8);parts(up,x,G-30,4,5,2.6,36);bits(p,up,x,G-4,12,FX_C.snow,{sp:3.2,up:2,seed:6});
      [38,40,42,45].forEach(t=>click(k-t,x+27,G-28));steam(k-47,x+14,G-56,1);steam(k-47,x-14,G-56,-1);glint(p,k-52,x-20,G-68,2,FX_C.gold)}
    if(mv==='idle'){const c=k%60;[44,48,52].forEach(t=>click(c-t,x+28,G-28));steam(c-54,x+13,G-56,1);steam(c-54,x-15,G-56,-1);steam(c+6,x+13,G-56,1);steam(c+6,x-15,G-56,-1);glint(p,c-57,x+1,G-75,2,FX_C.gold)}
    if(mv==='attack'){steam(k-7,x+18,G-56,1);const s=k-14;star(p,s,x-30,G-43,11,FX_C.warm);
      if(s>=0&&s<FLY.length){const[X,hh,a]=FLY[s],Y=G-hh,w=M.moves.attack;let t=0,q=w[0][0];for(const[P,n]of w){if(k<t+n){q=P;break}t+=n}const sx=x-27+(q.dx||0)+(q.tx||0)-(q.tilt||0)*-.7,sy=G-42;
        chain(sx,sy,X+3*Math.cos(a*Math.PI/180),Y+3*Math.sin(a*Math.PI/180),s<8?0:Math.min(20,(s-7)*7),s<5?1.6:0);for(const[i,j,c]of hand('fist',a))p(X+i,Y+j,c);
        if(s<6)for(let i=1;i<7;i++){const j=s-i;if(j<0)continue;const X2=FLY[j][0]+8,Y2=G-FLY[j][1],r=1.5+i*.55;for(let b=-r;b<=r;b++)for(let c=-r;c<=r;c++)if(b*b+c*c<=r*r&&!(i>3&&fxRand(Math.round(b*5+c*9+40),i)<(i-3)*.28))p(X2+c+i,Y2+b-i*.4+(j%2?-3:3),i<2?'#fff3d6':i<3?'#ffc56e':b+c<0?'#f0ecff':'#b8b4dc')}}
      const n=k-19;star(p,n,H+42,G-33,14,FX_C.gold);bits(p,n,H+42,G-36,14,FX_C.warm,{sp:3.2,seed:8});if(n>=0&&n<7)for(let i=0;i<8;i++){const a=i*Math.PI/4+.3;for(let r=9+n*2;r<13+n*2-(n>4?2:0);r++)p(H+42+Math.cos(a)*r,G-33+Math.sin(a)*r,n<3?'#ffffff':'#ffd45e')}
      puff(p,k-25,70,G,5);[25,27,29,31,33].forEach(t=>click(k-t,x+28,G-28));puff(p,k-29,86,G,4,FX_C.snow,3);puff(p,k-33,104,G,4,FX_C.snow,5);star(p,k-35,x-14,G-58,8,FX_C.gold)}
    if(mv==='hurt'||mv==='stun'){bits(p,k,x-10,G-34,12,FX_C.gold,{sp:3,seed:2});parts(k,x+4,G-44,7,3,3.2,30)}
    if(mv==='escape'){bits(p,k,x-10,G-34,12,FX_C.gold,{sp:3,seed:2});parts(k,x+4,G-44,9,3,3.4,44);
      [5,7,10,14].forEach(t=>click(k-t,x+32,G-28));const t=k-41;for(const[i,X]of[-86,-64,-40,-16,8].entries())puff(p,t-(i%2),x+X,G+1,i===0?10:8,FX_C.snow,i);ring(p,t,x-40,G+1,30,74,FX_C.snow,.16,9);bits(p,t,x-60,G-4,22,FX_C.snow,{sp:4.4,up:3,seed:7});parts(t,x-50,G-16,5,9,2.8,30);
      click(k-51,x-30,G-46);click(k-53,x-30,G-46);const w=k-55;if(w>=0&&w<16)for(let i=0;i<22;i++){const u=(w*1.3+fxRand(i,4)*9)%9,s=i%2?1:-1,X=x-28+s*(14+u*6.5),Y=G+2-Math.sin(u/9*3)*5*fxRand(i,6)-fxRand(i,5)*3;for(let j=0;j<3;j++)if(w<12||(i+j)%2)p(X+s*j,Y,j?'#ffffff':'#c4d8f3')}}
  };
}
