'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Ink cat: six strokes of a wet brush, and the painter was so pleased that he put his seal on it. It never quite dried. Cats are half water
// anyway, so it goes about as a puddle when that is less work, and if a thing can be got into, it gets into it.
{
  const C={ink:['#0d0f22','#1b1f3e','#36406c','#7282ae','#eef3ff'],paper:'#fff3d8',gold:['#c98a1e','#ffce4a','#fff0a0'],red:['#9c2420','#dc3c28','#ff8a5c'],cap:['#8e1f34','#d63b46','#ff7a6a','#ffc4b0'],glass:['#5d6b94','#aebbd8','#e6eefb','#ffffff']};
  const W=160,H=124,CX=80,GR=108,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  // one stroke. P: the points it goes through, w: half its width at each point, dry: where the bristles begin to run out (over 1 = never), upto: how much is painted
  function stroke(S,P,w,o={}){const{dry=.7,seed=1,upto=1}=o,n=P.length-1,cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),pt=(i,t)=>{const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)];return[cr(a[0],b[0],c[0],d[0],t),cr(a[1],b[1],c[1],d[1],t)]};
    const own=new Map(),N=[];let L=0,last=null;for(let i=0;i<n;i++)for(let j=0;j<16;j++)N.push([...pt(i,j/16),lerp(w[i],w[i+1],j/16)]);N.push([...P[n],w[n]]);
    for(let i=0;i<N.length;i++){const q=N[i],a=N[Math.max(0,i-1)],b=N[Math.min(N.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,t=i/(N.length-1);if(t>upto)break;if(last)L+=Math.hypot(q[0]-last[0],q[1]-last[1]);last=q;
      const step=i<N.length-1?Math.hypot(N[i+1][0]-q[0],N[i+1][1]-q[1]):1;for(let s=0;s<Math.max(.1,step);s+=.6)for(let d=-q[2];d<=q[2];d+=.5){const k=Z(q[1]+uy*s+ux*d)*W+Z(q[0]+ux*s-uy*d),v=d/q[2],z=own.get(k);if(z&&Math.abs(z[1])<=Math.abs(v))continue;own.set(k,[t,v,L+s,d,ux,uy])}
      if(i===0||dry>1&&i===N.length-1)for(let y=-q[2];y<=q[2];y++)for(let x=-q[2];x<=q[2];x++){const k=Z(q[1]+y)*W+Z(q[0]+x);if(x*x+y*y<=q[2]*q[2]&&!own.has(k))own.set(k,[t,Math.hypot(x,y)/q[2],L,0,ux,uy])}}
    const out=[];for(const[k,[t,v,l,d,ux,uy]]of own){const hair=Z(d*1.1)+60,run=(t-dry)/(1-dry||1);if(dry<1&&run>0&&fxRand(hair*13+Math.floor(l/4+fxRand(hair,seed)*4),seed+1)<run*(.75+Math.abs(v)*.5))continue;
      // where the light falls on the wet stroke: nx,ny is the way out from its middle line
      const lit=uy*v*.55-ux*v*.8,str=fxRand(hair*7+Math.floor(l/9),seed+2);let c=C.ink[0];if(lit>.72)c=str>.2?C.ink[2]:C.ink[1];else if(lit>.4)c=str>.5?C.ink[2]:C.ink[1];else if(lit>.05&&str>.6)c=C.ink[1];else if(lit<-.55&&str>.72)c=C.ink[1];if(dry<1&&run>-.25&&str>.55)c=C.ink[run>.3?3:2];out.push([k%W,Math.floor(k/W),c])}
    S.part(out,0)}
  const line=(S,a,b,c)=>{const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])))||1,o=[];for(let i=0;i<=n;i++)o.push([lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n),c]);S.part(o,0)};
  // the eyes are where nobody painted: bare paper, with gold in it
  const EYES={open:['.ggggg.','ggkkggg','gwkkggg','ggkkggg','.gkggg.'],slit:['.......','kkkkkkk','ggkkggg','.gkkgg.','.......'],shut:['.......','.......','ggggggg','.g...g.','.......'],happy:['.......','..ggg..','.g...g.','g.....g','.......'],wide:['.ggggg.','ggggggg','gkkkggg','gkkkggg','.gkggg.'],mad:['g......','gggg...','gkkggg.','.gkkggg','..ggg..'],side:['.ggggg.','ggggkkg','ggggwkg','ggggkkg','.ggggg.'],doze:['.......','.......','kkkkkkk','ggkkggg','.ggggg.'],hurt:['g.....g','.gg.gg.','...g...','.gg.gg.','g.....g']};
  const eyes=(S,x,y,kind,gap=10)=>{const r=EYES[kind],k={k:C.ink[0],g:C.gold[1],w:'#ffffff'};S.map(r,k,Z(x)-3,Z(y)-2);S.map(kind==='mad'?r.map(q=>[...q].reverse().join('')):r,k,Z(x)+gap-3,Z(y)-2)};
  function puddle(S,x,y,w,h,seed,ph=0){if(w<2)return;const o=[];for(let j=-h;j<=h*.8;j++)for(let i=-w*1.15;i<=w*1.15;i++){const a=Math.atan2(j/h,i/w),r=Math.hypot(i/w,j/h)*(1-.1*Math.sin(a*5+seed+ph)-.06*Math.sin(a*9-ph));if(r>1)continue;const t=j<-h*.35&&Math.abs(i+w*.3)<w*.34&&r<.8?(j<-h*.55?3:2):r>.86&&j>0?1:j<0&&fxRand(Z(i/4)+40,seed)>.72?1:0;o.push([x+i,y+j,C.ink[t]])}S.part(o,0);
    for(let i=0;i<4;i++){const s=i%2?1:-1,r=.6+fxRand(i,seed+1)*1.2;S.blob([[x+s*w*(1.16+fxRand(i,seed)*.3),y+(fxRand(i,seed+2)-.3)*h,r*1.6,r,[C.ink[0],C.ink[0],C.ink[1],C.ink[2]]]],0)}}
  const SIT={head:[-15,-38],back:[[-9,-33],[3,-31],[14,-19],[15,-7],[6,-3]],bw:[6,7.5,9,8,4],legN:[[-11,-30],[-13,-16],[-13,-4],[-19,-1.6]],legF:[[-5,-27],[-5,-14],[-4,-4],[-9,-1.6]],hind:[[13,-15],[4,-13],[3,-4],[-3,-1.6]],tail:[[15,-5],[29,-5],[35,-17],[28,-29],[34,-42]]};
  const LOW={head:[-25,-15],back:[[-18,-12],[-6,-11],[7,-18],[19,-25],[22,-12]],bw:[6,7,7.5,8.5,5],legN:[[-16,-11],[-23,-7],[-30,-3],[-37,-1.6]],legF:[[-10,-10],[-16,-6],[-21,-3],[-28,-1.6]],hind:[[20,-20],[12,-12],[21,-5],[13,-1.6]],tail:[[24,-25],[31,-34],[27,-46],[33,-56],[42,-60]]};
  const LEAP={head:[-32,-40],back:[[-24,-34],[-10,-32],[4,-26],[17,-20],[24,-14]],bw:[6,7.5,7.5,7,4],legN:[[-22,-32],[-32,-28],[-40,-25],[-47,-27]],legF:[[-18,-30],[-26,-22],[-34,-18],[-41,-19]],hind:[[20,-18],[28,-11],[36,-6],[43,-8]],tail:[[24,-18],[34,-24],[42,-20],[50,-26],[58,-22]]};
  const TALL={...SIT,head:[-15,-44],back:[[-9,-38],[2,-37],[13,-24],[15,-9],[6,-3]],legN:[[-11,-35],[-13,-19],[-13,-4],[-19,-1.6]],legF:[[-5,-32],[-5,-16],[-4,-4],[-9,-1.6]],tail:[[15,-5],[27,-9],[30,-24],[26,-38],[28,-54]]};
  // where every stroke goes when somebody knocks them apart: [x, y, turn]
  const FLY=[[-2,-16,-14],[13,-7,8],[-14,4,-20],[0,8,16],[8,6,10],[22,-14,24]];
  const RANK=[5,2,0,1,3,4]; // in what order they are painted: legs, back, haunch, tail, and the head last
  function cat(p){const{y=0,pose=SIT,melt:m=0,face='open',mouth='w',burst=0,paint=6,upto=1,ear=0,tilt=0,sway=0,seal=1,drip=0,wag=0,puff=0}=p,S=pxSheet(W,H),G=GR-y,sx=1+m*.42,sy=1-m*.84,fw=1+m*.15;
    const at=(q,s)=>{const f=FLY[s],a=f[2]*burst*D,x=q[0]*sx,yy=q[1]*sy+20,sg=m>0?Math.sin(q[0]*.4+s)*m*2:0;return[CX+x*Math.cos(a)-yy*Math.sin(a)+f[0]*burst,Math.min(G-1.6,G-20+x*Math.sin(a)+yy*Math.cos(a)+f[1]*burst+sg)]},up=s=>paint>RANK[s]?1:paint===RANK[s]?upto:0,go=(s,l,w,o)=>{if(up(s)>0)stroke(S,l.map(q=>at(q,s)),w.map(a=>a*fw*(1+puff)*(1-m*.25)),{...o,upto:up(s)})};
    const tl=pose.tail.map((q,i)=>[q[0]+Math.sin(sway-i*.9)*i*1.1+wag*i*.6,q[1]+Math.cos(sway-i*.8)*i*.5]);
    if(m>.05)puddle(S,CX+2,GR-1,8+m*26,1.6+m*2.4,3);
    go(5,tl,[4,4,3.8,3.4,1.8],{dry:.52,seed:31});go(3,pose.legF,[4.2,3.2,2.8,2.2],{dry:.8,seed:23});go(1,pose.back,pose.bw,{dry:.86,seed:11});go(4,pose.hind,[7,5.6,3.6,2.4],{dry:.82,seed:27});
    if(seal&&paint>4&&m<.55){const q=at([lerp(pose.back[2][0],pose.back[3][0],.5),lerp(pose.back[2][1],pose.back[3][1],.45)],1);S.map(['.rrrrr.','rrprprr','rpppppr','rrprprr','rpprppr','rrppprr','.rrrrr.'].slice(0,Math.max(3,Z(7*sy))),{r:C.red[1],p:C.paper},Z(q[0])-3,Z(q[1])-3)}
    go(2,pose.legN,[5,3.8,3,2.4],{dry:.8,seed:19});
    // the head: one fat turn of the brush, and two flicks for the ears
    if(up(0)>0){const h=at(pose.head,0),r=11.4*fw*(1+puff*.7),ry=9.2*(1-m*.42),c=Math.cos(tilt*D),s=Math.sin(tilt*D),R=(a,b)=>[h[0]+a*c-b*s,h[1]+a*s+b*c];
      for(const[a,b,e,f,u]of[[-7,-5,-11-ear*4,-17+ear*7,-1.5],[5,-6,9+ear*4,-17+ear*7,1.5]]){const T=f*(1-m*.3);pxPoly(S,[R(a-5,b+2),R(e,T),R(a+5,b)],C.ink[0],0);line(S,R(a-3.6,b),R(e,T+1),C.ink[2]);if(m<.4){line(S,R(a+u*.3,b),R(lerp(a,e,.62),lerp(b,f,.62)),C.red[2]);line(S,R(a+u*.3+1,b),R(lerp(a,e,.5)+1,lerp(b,f,.5)),C.red[1])}}
      const o=[];for(let j=-ry-1;j<=ry+1;j+=.7)for(let i=-r-1;i<=r+1;i+=.7){const d=Math.hypot(i/r,j/ry);if(d>1)continue;const q=R(i,j),l=-i/r*.55-j/ry*.8,st=fxRand(Z(d*9)*5+Z(Math.atan2(j,i)*2.4+9),7);o.push([q[0],q[1],l>.5&&d>.55&&d<.9?(st>.4?C.ink[2]:C.ink[1]):l>.3&&st>.72?C.ink[1]:l<-.7&&d>.8&&st>.5?C.ink[1]:C.ink[0]])}S.part(o,0);
      line(S,R(-5,-ry+1.6),R(-1,-ry+.8),C.ink[3]);S.part([[...R(-7,-ry+3),C.ink[4]],[...R(-6,-ry+2.4),C.ink[3]]]);
      const e=R(-6.4,-.4),n=R(-2,4.2),N=(r,k,a,b)=>S.map(r,k,Z(n[0])+a,Z(n[1])+b);eyes(S,e[0],e[1],face,10);N(['ppp','.p.'],{p:'#ff9a8c'},-1,0);
      if(mouth==='w')N(['p.p.p','.p.p.'],{p:C.ink[3]},-2,2);else if(mouth==='o')N(['.rr.','rmmr','.rr.'],{r:'#ff9a8c',m:C.red[0]},-1,2);else if(mouth==='hiss')N(['wmmmmmw','.wmmmw.','..mrm..'],{w:'#ffffff',m:C.red[0],r:C.red[2]},-3,2);
      if(burst<.5)for(const[a,b,x1,y1]of[[-9,3,-19,1],[-9,5,-18,7],[8,3,18,0],[8,5,18,6]]){const u=R(a,b),v=R(x1,y1*(1-m*.4));line(S,u,v,C.ink[1]);line(S,R(a*.8,b),u,C.ink[3])}
      if(drip>0)S.blob([[h[0]-2,h[1]+9+drip,1.4,2+Math.min(2,drip*.3),[C.ink[0],C.ink[0],C.ink[1],C.ink[2]]]],0)}
    return S.g}
  // a puddle, with or without somebody at home. up: how far the head is out of it
  function pool(p){const{w=24,h=3.6,face=null,ph=0,up=0}=p,S=pxSheet(W,H),X=CX;puddle(S,X,GR-1,w,h,3,ph);
    if(up>0){const o=[],hh=up*17;for(let j=-hh;j<=1;j++){const b=-j/hh,r=b>.45?11*Math.sqrt(Math.max(0,1-((b-.45)/.55)**2)):11+(1-b/.45)**2*9;for(let i=-r;i<=r;i++){const l=-i/r*.6+b*.7;o.push([X+i,GR-2+j,l>.75&&fxRand(Z(i)+40,Z(j)+40)>.3?C.ink[2]:l>.55&&fxRand(Z(i)+40,Z(j)+90)>.6?C.ink[1]:C.ink[0]])}}S.part(o,0);if(up>.5)for(const s of[-1,1])pxPoly(S,[[X+s*2,GR-hh+2],[X+s*9,GR-hh-7*up],[X+s*11,GR-hh+6]],C.ink[0],0)}
    if(face)eyes(S,X-6,GR-3-(up>0?up*8.5:h*.5),face,11);return S.g}
  // the whole cat in one paw
  function paw(p){const{P,a=200,claw=1,w=9,ph=0}=p,S=pxSheet(W,H),Q=P.map(q=>[CX+q[0],GR-2+q[1]]),r=[C.ink[0],C.ink[0],C.ink[1],C.ink[2]];puddle(S,Q[0][0],GR-1,23,4,3,ph);stroke(S,Q,[w+4,w,w-1,w-.5],{dry:1.2,seed:41});const e=Q[3],c=Math.cos(a*D),s=Math.sin(a*D),R=(i,j)=>[e[0]+i*c-j*s,e[1]+i*s+j*c],TO=[[11,-9],[14,-3.4],[14,2.6],[11,8.4]];
    if(claw)for(const[i,j]of TO){const f=R(i+1,j*1.05),t=R(i+11,j*1.15+2);pxPoly(S,[[f[0]+s*2.4,f[1]-c*2.4],t,[f[0]-s*2.4,f[1]+c*2.4]],'#ffffff',1);line(S,f,[lerp(f[0],t[0],.6),lerp(f[1],t[1],.6)],'#c9cfe6')}
    S.blob([[...R(4,0),12,11.6,r,1],...TO.map(([i,j])=>[...R(i,j*1.05),4.6,4.6,r,3])],0);for(const j of[-6.4,-.4,5.6])line(S,R(9,j),R(15,j*1.03),C.ink[2]);
    const pk=['#c9564e','#ff8f86','#ff9f94','#ffc4b8'];S.blob([[...R(2,0),4.4,3.8,pk]],0);for(const j of[-7.4,-2.6,2.6,7.4])S.blob([[...R(8.6+(Math.abs(j)<5?2.6:0),j),1.8,1.8,pk]],0);for(let q=GR+2;q<H;q++)S.g[q].fill(null);puddle(S,Q[0][0],GR+1,19,2.6,5,ph);return S.g}
  // calligraphy ink, as in every school bag. fill: how much cat is in it
  function bottle(p){const{x=0,y=0,tilt=0,fill=0,cap=null,face=null,sq=0,ears=0}=p,B=pxSheet(W,H),X=CX+x,G=GR-y,h=38-sq*2,wd=14+sq,o=[];
    if(ears)for(const s of[-1,1])pxPoly(B,[[X+s*3,G-h+2],[X+s*14,G-h-10],[X+s*11,G-h+8]],C.ink[0],0);
    for(let j=0;j<=h;j++){const v=j/h,hw=v<.72?wd:v<.86?wd-(v-.72)/.14*7:wd-7;for(let i=-Math.floor(hw);i<=hw;i++){const u=i/hw,wet=Math.abs(i)<hw-1.6&&j>1&&v<fill*.8;o.push([X+i,G-j,wet?(u<-.55?C.ink[2]:u<-.4?C.ink[3]:v>fill*.8-.05?C.ink[2]:C.ink[0]):C.glass[u<-.72?3:u<.6?2:u<.84?1:0]])}}B.part(o,ears?1:0);
    // the label, with the one word on it
    const lb=[];for(let j=5;j<=17;j++)for(let i=-10;i<=11;i++)lb.push([X+i,G-j,j===5||j===17||i===-10?C.red[1]:i>8?'#e4d3b0':C.paper]);B.part(lb,0);
    B.map(['.kkkkkkk.','.k.k.k.k.','.kkkkkkk.','....k....','.kkkkkkk.','kkkkkkkkk','k..k.k..k','.kkkkkkk.','....k....','kkkkkkkkk'],{k:C.ink[0]},X-4,G-16);
    if(cap!==null){const q=[];for(let j=0;j<=8;j++)for(let i=-8;i<=8;i++)if(j<8||Math.abs(i)<7)q.push([X+i,G-h-j-cap+1,j===0?C.cap[0]:(i+20)%3===0&&j<7?C.cap[1]:C.cap[i<-4?3:i<3?2:1]]);B.part(q,1)}
    if(face)eyes(B,X-6,G-23,face,11);if(!tilt)return B.done();const E=pxSheet(W,H);E.lay(B,tilt,X,G-2,0);return E.done()}
  const draw=p=>p.mode==='pool'?pool(p):p.mode==='paw'?paw(p):p.mode==='bottle'?bottle(p):cat(p);
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b&&a&&typeof b==='object'&&typeof a==='object'&&!Array.isArray(b)?Object.fromEntries(Object.keys(b).map(k=>[k,mix(a[k],b[k],u)])):b;
  const B0={mode:'cat',dx:0,rise:0,y:0,pose:SIT,melt:0,face:'open',mouth:'w',burst:0,paint:6,upto:1,ear:0,tilt:0,sway:0,seal:1,drip:0,wag:0,puff:0},SNAP='mode face mouth paint seal claw cap ears'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const s=f?q(k,(k+1)/n):q,to=s.mode&&s.mode!=='cat'?{dx:0,rise:0,...s}:{...B0,...s},v=Math.min(1,(k+1)/e),u=v>=1||from.mode!==to.mode?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)||!(j in from)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const LAND=21,BO={mode:'bottle',x:18,dx:7,fill:1.2};
  const M=MONSTERS.inkcat={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:70,moves:{
    // one drop; a puddle with somebody in it; and then the six strokes, each from the wrist
    arrive:track([[{mode:'pool',w:0,h:0,dx:36},8],[{mode:'pool',w:30,h:4.4,dx:36},1],[{mode:'pool',w:22,h:3.4,dx:36},4,2],[{mode:'pool',w:20,h:3.6,dx:36,face:'side'},3],[k=>({mode:'pool',w:25-(k%3),h:3.2,dx:36-(k+1)*4.5,ph:k,face:'open'}),8],[{mode:'pool',w:20,h:4,dx:0,face:'shut'},2],
      ...[0,1,2,3,4,5].flatMap(i=>[[{paint:i,upto:.6,face:'shut',seal:0},1],[{paint:i,upto:1,face:'shut',seal:0},i===5?2:1]]),[{face:'shut',seal:0,pose:TALL},1],[{face:'shut',puff:.04},3,2],[{face:'open',ear:-.1,sway:.6},4,2],[{},4,3]]),
    // so warm, so quiet... it gets lower... and lower... What? No. It was awake the whole time
    idle:track([[k=>({sway:k*.4,face:k===11||k===12?'shut':'open'}),16],[k=>({sway:6.4+k*.2,face:'doze',tilt:-k*.6,drip:k>4?(k-4)*3.4:0}),9],[(k,u)=>({face:'shut',sway:8.2+k*.08,tilt:-5-u*3,melt:u*.36,ear:u*.3}),11],[(k,u)=>({face:'shut',sway:9.1+k*.05,tilt:-8+u*3,melt:.36+u*.34,ear:.3+u*.4}),10],[{face:'shut',melt:.72,sway:9.6,ear:.8,tilt:-4},5,2],[{face:'wide',melt:.7,sway:9.6},3],[{melt:.58,face:'wide',sway:9.7},1],[{melt:.43,face:'wide',sway:9.9},1],[{melt:.27,face:'wide',sway:10.1},1],[{melt:.12,face:'wide',sway:10.4},1],[{pose:TALL,face:'wide',sway:11,puff:.04},4,3],[{face:'side',sway:11.6},7,3],[{face:'slit',sway:12.2},4,1],[{face:'open',sway:12.566},3]]),
    // the wiggle. Everybody who has a cat knows what comes after the wiggle
    attack:track([[{pose:LOW,face:'wide'},3,3],[k=>({pose:{...LOW,back:LOW.back.map(([a,b],i)=>[a+(i>2?(k%4<2?2:-2):0),b]),hind:LOW.hind.map(([a,b],i)=>[a+(i<2?(k%4<2?2:-2):0),b])},face:'wide',wag:k%4<2?1.6:-1.6}),6],[{pose:LEAP,face:'mad',mouth:'hiss',dx:-10,y:4},1],[{pose:LEAP,face:'mad',mouth:'hiss',dx:-22,melt:.7},1],
      [k=>({mode:'pool',w:27-k*2,h:3.4,dx:-34-k*13,face:'mad',ph:k*2}),4],[{mode:'paw',P:[[14,0],[16,-10],[8,-20],[-2,-20]],a:210,dx:-68},1],[{mode:'paw',P:[[16,0],[26,-28],[26,-52],[6,-62]],a:226,dx:-66},4,2],[{mode:'paw',P:[[16,0],[14,-28],[-8,-42],[-24,-30]],a:170,dx:-72},1],[{mode:'paw',P:[[16,0],[2,-22],[-16,-24],[-30,-12]],a:148,dx:-74},7,1],
      [{mode:'paw',P:[[14,0],[8,-7],[0,-9],[-12,-5]],a:172,w:7,claw:0,dx:-70},1],[k=>({mode:'pool',w:22+(k%3)*2,h:3.4,dx:-66+k*9,face:k<2?'side':'happy',ph:-k}),7],[{mode:'pool',w:22,h:4,dx:0,face:'open',up:.5},1],[{mode:'pool',w:20,h:4,dx:0,face:'open',up:1},2,2],[{melt:.3,face:'happy'},2],[{pose:TALL,face:'happy'},2,2],[{face:'slit'},4,3]]),
    hurt:track([[{dx:4,burst:1,face:'hurt',mouth:'o',ear:.6},2],[{dx:6,burst:1.18,face:'hurt',mouth:'o',ear:.6},3,2],[{dx:6,burst:.5,face:'wide',mouth:'o',puff:.05},2,2],[{dx:4,burst:0,face:'mad',mouth:'hiss',puff:.14,pose:TALL},3,1],[{dx:1,face:'slit'},2,2]]),
    // that was too much. Is that... a bottle? It is a small bottle. It is much too small. It is perfect
    escape:track([[{dx:4,burst:1,face:'hurt',mouth:'o',ear:.6},3],[{dx:7,burst:1.2,face:'hurt',mouth:'o',ear:.6},3,2],[{dx:7,melt:.8,face:'hurt',mouth:'o',ear:.9},2],[{mode:'pool',w:30,h:4.6,dx:7,face:'hurt'},3],[{mode:'pool',w:25,h:4,dx:7,face:'side'},10,2],[{mode:'pool',w:21,h:4,dx:0,face:'wide',up:1},9,3],[{mode:'pool',w:21,h:4,dx:0,face:'side',up:1},5],[{mode:'pool',w:19,h:4,dx:0,face:'happy',up:.5},2,1],
      [k=>({...BO,fill:.3+k*.12,sq:k%2?1:-.5}),8],[{...BO,sq:1.5,ears:1,face:'wide'},4],[{...BO,ears:1,face:'happy',cap:14},2],[{...BO,sq:1.6,ears:1,face:'shut',cap:1},2],[{...BO,ears:1,face:'happy',cap:1},7],[{...BO,ears:1,face:'side',cap:1},4],
      ...[0,1,2].flatMap(i=>[[{...BO,dx:7+i*24,sq:2,ears:1,face:'shut',cap:1},1],[k=>({...BO,dx:7+i*24+(k+1)*5,y:Math.sin((k+1)/5*Math.PI)*17,tilt:-10+k*5,sq:-1,ears:1,face:'happy',cap:1}),4]]),[{mode:'bottle',dx:190,fill:1,cap:1},2]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,ring,glint,FX_C}=T,I=C.ink;
      const blob=(X,Y,a,b)=>{for(let j=-b;j<=b;j++)for(let i=-a;i<=a;i++)if((i/a)**2+(j/b)**2<=1.05)p(X+i,Y+j,i+j*1.4<-a*.7?I[3]:i+j<-a*.2?I[1]:I[0])};
      // ink flies in drops with tails; where it lands it stays for a while as a flat blot, and dries up into holes
      const splat=(t,X,Y,n,s,o={})=>{const{v=3,up=2.4,dir=0,stay=16}=o;if(t<0)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,q=v*(.3+fxRand(i,s+1)),vx=Math.cos(a)*q+dir,vy=Math.sin(a)*q*.7-up*(.4+fxRand(i,s+2)*.8),r=.6+fxRand(i,s+3)**2*2.4,g=.36,y0=Y-G-2-fxRand(i,s+4)*5,hit=(-vy+Math.sqrt(Math.max(0,vy*vy-2*g*y0)))/g;
            if(t<hit){const X1=X+vx*t,Y1=Y+vy*t+g*t*t/2,l=Math.hypot(vx,vy+g*t)||1;blob(X1,Y1,r,r);for(let j=1;j<r*2+2;j+=.7)p(X1-vx/l*(j+r*.5),Y1-(vy+g*t)/l*(j+r*.5),I[j>r?1:0])}else{const u=(t-hit)/stay;if(u>1)continue;const X1=X+vx*hit,Y1=G+2+fxRand(i,s+4)*5,w=r*1.9+1;for(let e=-w;e<=w;e++)for(let d=-r*.6;d<=r*.6;d++)if((e/w)**2+(d/(r*.6+.3))**2<=1&&fxRand(Z(e)+i*20,Z(d)+s)>u*1.2-.25)p(X1+e,Y1+d,u>.6?I[1]:I[0])}}};
      const trail=(t,x0,x1,n,s)=>{for(let i=0;i<n;i++){const u=t-i*(8/n);if(u<0||u>14)continue;const X=lerp(x0,x1,i/n),w=4+fxRand(i,s)*5;for(let e=-w;e<=w;e++)if(fxRand(Z(e)+i*30,s)>u/14)p(X+e,G+2+(i%3),I[u>8?2:u>4?1:0])}};
      const word=(m,X,Y)=>m.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='k')p(X+i,Y+j,I[0])}));
      if(mv==='arrive'){if(k<8){const Y=-16+k*k*1.9;blob(x+36,Y,4.4,5.4);for(let j=0;j<9;j++)for(let i=-1;i<=1;i++)if(Math.abs(i)<1.6-j*.18)p(x+36+i,Y-5-j,I[j>6?1:0]);p(x+34,Y-2,I[4]);p(x+34,Y-1,I[3])}splat(k-8,x+36,G-1,20,3,{v:3,up:3});ring(p,k-8,x+36,G+1,5,30,I.slice(0,4),.24,7);trail(k-16,x+36,x,7,5);
        for(let i=0;i<6;i++)splat(k-26-i*2,x+[-13,-5,5,4,28,-14][i],G-[8,8,26,8,20,40][i],5,20+i,{v:1.8,up:1.6,stay:8});puff(p,k-39,x-10,G,5);puff(p,k-39,x+16,G,5,FX_C.snow,3);glint(p,k-44,x-22,G-41,3)}
      if(mv==='idle'){const t=k%76;if(t>=25&&t<40){const u=t-25;for(let i=-u*.4;i<=u*.4;i++)p(x-18+i,G+2,I[u>10?2:0])}if(t>=30&&t<53)for(let i=0;i<2;i++){const u=((t-30+i*8)%16)/16,X=x-26-u*8+Math.sin(u*6)*2,Y=G-34-u*20;word(u>.45?['kkkk','..k.','.k..','kkkk']:['kkk','.k.','kkk'],X,Y)}splat(t-54,x+2,G-6,9,8,{v:2.6,up:2,stay:9});if(t>=54&&t<59)for(const s of[-1,1])for(let i=0;i<3;i++)for(let d=0;d<4;d++)p(x-15+s*(17+d),G-54+i*7-d*(1-i)*.6,I[0])}
      if(mv==='attack'){if(k>2&&k<9&&k%2)puff(p,2,x+20,G,4,FX_C.snow,k);puff(p,k-9,x+16,G,7);splat(k-10,x-26,G-10,16,4,{v:2.8,dir:-1.4,stay:8});trail(k-11,x-34,x-74,8,6);splat(k-15,x-60,G-4,12,9,{v:2.4,up:3.4,stay:9});
        // three claws: each one stroke, wet where it starts, dry where it ends
        const c=k-20;if(c>=0&&c<15)for(let q=0;q<3;q++){const x0=hx+66-q*2,y0=G-62+q*13,x1=hx+18-q*3,y1=G-26+q*13,a=c===0?.6:1,b=c<5?0:(c-5)/10;for(let u=0;u<a;u+=.006){const X=lerp(x0,x1,u)+Math.sin(u*Math.PI)*7,Y=lerp(y0,y1,u)-Math.sin(u*Math.PI)*8,w=Math.sin(Math.PI*Math.min(1,u*1.06)**.6)*4.4;for(let d=-w;d<=w;d+=.6){const h=Z(d*1.2)+q*20+40;if(fxRand(h*9+Math.floor(u*16),5)<(u-.5)*1.1||fxRand(h*9+Math.floor(u*22),8)<b*1.15)continue;p(X+d*.5,Y+d*.86,d<-w*.72&&c<4?'#ffffff':d<-w*.35?I[2]:I[0])}}}
        star(p,k-LAND,hx+40,G-26,15,[I[0],I[2],'#cfd8f0','#ffffff']);splat(k-LAND,hx+40,G-26,26,12,{v:4,up:2.4,dir:-.5,stay:15});splat(k-LAND-1,hx+34,G-34,12,15,{v:2.4,up:1.4,stay:12});puff(p,k-LAND,hx+40,G,8);trail(k-30,x-68,x-8,8,7);splat(k-37,x,G-4,9,18,{v:1.8,up:2.4,stay:7})}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<26){splat(k,x+4,G-26,22,6,{v:3.8,up:1.8,dir:.8,stay:14});puff(p,k-8,x+4,G,5)}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x-14+Math.cos(a)*18,G-62+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){splat(k-8,x+7,G-4,12,14,{v:2.6,up:2,stay:12});
        // down comes the bottle, bounces, stands
        const q=k-12,X=x+25;if(q>=0&&k<37){const Y=q<6?84*(1-(q/6)**2):q<12?Math.sin((q-6)/6*Math.PI)*12:0,t=q<6?-150+q*22:q<12?-18+(q-6)*3:0,g=kept||(kept=bottle({x:0})),c=Math.cos(t*D),s=Math.sin(t*D);for(let j=-46;j<=46;j++)for(let i=-46;i<=46;i++){const v=(g[Z(GR-19-i*s+j*c)]||[])[Z(CX+i*c+j*s)];if(v)p(X+i,G-17-Y+j,v)}}
        puff(p,k-18,X,G,7);puff(p,k-24,X-6,G,5,FX_C.snow,4);if(k>=22&&k<29)for(let i=0;i<3;i++)for(let d=0;d<4;d++)p(x+(i-1)*(12+d*2),G-31-d-(i===1?3:0),I[0]);
        // in it goes: a rope of ink, up and over the rim
        const u=k-36;if(u>=0&&u<9){const n=cl(1-(u-4)/5);for(let t=1-n;t<=1;t+=.01){const X1=lerp(x-4,X,t),Y1=G-2-Math.sin(t*Math.PI*.56)*50+(t>.8?(t-.8)*40:0),w=(1-t)*5*n+2.6+Math.sin(t*14-u*2)*.8;for(let d=-w;d<=w;d++)p(X1+(t<.35?0:d*.4),Y1+d,d<-w*.45?I[2]:I[0])}if(u<6){const X1=lerp(x+2,X-6,u/6),Y1=G-10-Math.sin(u/6*2.1)*42;EYES.happy.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='g'){p(X1+i-3,Y1+j-2,C.gold[1]);p(X1+i+8,Y1+j-2,C.gold[1])}}))}}
        splat(k-45,X,G-40,8,17,{v:1.8,up:2,stay:8});star(p,k-51,X,G-42,7,[C.cap[0],C.cap[1],C.cap[3],'#ffffff']);glint(p,k-55,X-10,G-34,4);for(let i=0;i<3;i++){puff(p,k-64-i*5,X+i*24,G,6,FX_C.snow,i);puff(p,k-68-i*5,X+20+i*24,G,5,FX_C.snow,i+4)}}
    }};
  let kept=null;const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[4][0],dx:h[4][0].dx-3},18],...h.slice(5)];
}
if(typeof module!=='undefined')module.exports={};
