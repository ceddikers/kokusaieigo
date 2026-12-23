'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Hot-headed chilli: he stands on the curl of his own tail, like a hook that wants to be a question. He is trying so hard to be a calm person.
// Nobody makes him angry; he does it by himself. And when he is really hot he is the one who burns his mouth.
{
  const C={red:['#8a1238','#d61f34','#f8553c','#ffbb96'],hot:['#4a0b30','#8f1034','#c81f34','#ff7a4c'],milk:['#c9708e','#f3a2ac','#ffcfcb','#fff4ee'],leaf:['#14503a','#23823f','#58b944','#b4ea6c'],stem:['#1f5c38','#4a963c','#92cc50','#e0f59a'],ink:'#2c0a22',w:'#ffffff',fire:['#d63a1c','#ff8a1e','#ffd23e','#fffbd0'],glass:['#6fa8c8','#a9dcec','#dff6fa','#ffffff'],cream:['#c8bcd0','#ece4ea','#fffdf8','#ffffff']};
  const W=150,H=138,CX=76,GR=116;
  const Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,_h={},hex=(a,b,u)=>{const k=a+b+Z(u*32);return _h[k]||(_h[k]='#'+[1,3,5].map(i=>Z(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),Z(u*32)/32)).toString(16).padStart(2,'0')).join(''))},ramp=(a,b,u)=>a.map((c,i)=>hex(c,b[i],u));
  // a soft tube along a line of [x,y,r], lit from the upper left; paint(q,v,tone,x,y) may colour it: q runs along it, v across it (0 = leave a hole)
  function tube(S,P,r,sep,paint){const n=P.length,near=new Map();for(let j=0;j<n-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br),ll=Math.sqrt(l2);
      for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,R=ar+(br-ar)*t,d=(ex*ex+ey*ey)/(R*R);if(d>1)continue;const k=y*W+x,o=near.get(k);if(o&&o[0]<=d)continue;near.set(k,[d,-.45*ex/R-.68*ey/R+.58*Math.sqrt(1-d),(j+t)/(n-1),(ex*-dy+ey*dx)/ll/R,x,y])}}
    const o=[];for(const[,l,q,v,x,y]of near.values()){const t=l>.8?3:l>.32?2:l>-.12?1:0,c=paint&&paint(q,v,t,x,y,l);if(c!==0)o.push([x,y,c||r[t]])}return S.part(o,sep)}
  // one sheet on another, turned about a spot
  const put=(T,o,a,ox,oy,x=ox,y=oy,sep=1,k=1)=>{const c=Math.cos(a*D)/k,d=Math.sin(a*D)/k,out=[];for(let j=1;j<T.H-1;j++)for(let i=1;i<T.W-1;i++){const u=i-x,v=j-y,q=o.g[Z(oy-u*d+v*c)]?.[Z(ox+u*c+v*d)];if(q)out.push([i,j,q])}return T.part(out,sep)};
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  // [pose or (tick,part)=>pose, ticks, ticks to get there, how]
  const tracks=(B0,SNAP)=>keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const two=(r,s)=>r.map((q,i)=>q+'..'+(s||r)[i]);
  const EYES={calm:two(['......','......','kkkkkk','.k..k.']),open:two(['.wwww.','wwwwww','wkkwww','wkkwww','wkkwww','.wwww.']),wide:two(['.wwww.','wwwwww','wwkkww','wwkkww','wwwwww','.wwww.']),up:two(['.wkkw.','wwkkww','wwkkww','wwwwww','wwwwww','.wwww.']),rage:two(['kk....','wwkk..','wkkwkk','wkkwww','wwwwww','.wwww.'],['....kk','..kkww','kkwkkw','wwwkkw','wwwwww','.wwww.']),
    tight:two(['kk....','..kk..','....kk','..kk..','kk....'],['....kk','..kk..','kk....','..kk..','....kk']),hurt:two(['k....k','.k..k.','..kk..','.k..k.','k....k']),shut:two(['......','......','......','kkkkkk']),bliss:two(['......','..kk..','.k..k.','k....k']),cry:two(['......','k....k','.kkkk.','.b..b.','.b..b.'])};
  const MOUTH={smile:['k....k','.kkkk.'],flat:['kkkkkk'],wave:['.kk..kk','k..kk..'],grit:['.kkkkkkk.','kwwkwwkwk','kkkkkkkkk','kwwkwwkwk','.kkkkkkk.'],puff:['.kk.','k..k','.kk.'],whistle:['.kk.','kmmk','.kk.'],o:['.kkkk.','kmmmmk','kmmmmk','kmrrmk','.kkkk.'],
    pant:['.kkkkkkk.','kmmmmmmmk','kmmmmmmmk','.kmttttk.','..tTttt..','..tTttt..','..tTttt..','...ttt...'],roar:['..kkkkkkk.','.kwmmwmmwk','kmmmmmmmmk','kmmmmmmmmk','kmmrrrrmmk','kmrrrrrrmk','.kwrrwrrwk','..kkkkkkk.'],lick:['k.....k','.kkkkk.','..tTt..','..ttt..','...t...']};
  // his middle line, from the tip of the tail to the crown: [x,y,r,angle]
  const N=24;
  function spine(p){const{x=0,y=0,len=66,lean=0,bend=0,coil=0,fat=1,cheek=0,foot=0}=p,P=[];let X=CX+x-18+foot,Y=GR-y-2.2-coil*.2,a=8;const st=len/N;
    for(let i=0;i<=N;i++){const q=i/N,r=q<.1?.9+q*14:q<.8?2.3+Math.sin((q-.1)/.7*1.57)*8.6:10.9-Math.pow((q-.8)/.2,2)*2.4;P.push([X,Y,Math.max(.8,(r+cheek*Math.exp(-(((q-.68)/.09)**2)))*(q>.3?fat:1)),a]);
      const to=q<.15?-14-coil*8:q<.45?-74+lean*.4+coil*12:-107+lean+bend*(q-.42)*1.7-coil*6;a+=(to-a)*(q<.15?.4:.26);X+=Math.cos(a*D)*st;Y+=Math.sin(a*D)*st}
    return P}
  const crown=p=>{const P=spine(p),t=P[N],a=t[3]*D;return[t[0]+Math.cos(a)*7,t[1]+Math.sin(a)*7,t[3]]};
  // the end of the stalk, where the smoke comes out
  const stalk=p=>{const[x,y,a0]=crown(p),P=[];let X=x,Y=y,a=a0;for(let i=0;i<=7;i++){P.push([X,Y,i<2?3.4:i>5?2.7:2.3]);a+=(p.st??9);X+=Math.cos(a*D)*2;Y+=Math.sin(a*D)*2}return P};
  // a leaf on a stem: a hand, and in need a fan
  function leaf(S,x,y,a,l,w,sep=1){const o=new Map(),n=l*2;for(let i=0;i<=n;i++){const t=i/n,h=w*Math.sin(Math.PI*Math.min(1,t**.7))*(1-t*.15),X=x+Math.cos(a*D)*t*l,Y=y+Math.sin(a*D)*t*l;for(let d=-h;d<=h;d+=.5){const u=Z(X-Math.sin(a*D)*d),v=Z(Y+Math.cos(a*D)*d),up=Math.cos(a*D)>=0?d<0:d>0;o.set(v*W+u,[u,v,Math.abs(d)<.45&&t<.9?C.leaf[3]:(t*5+Math.abs(d)*.5)%1<.22&&h>2.5?C.leaf[up?1:0]:C.leaf[up?2:1]])}}return S.part([...o.values()],sep)}
  function flame(S,x,y,s,k,sep=0){if(s<=0)return;const o=[];for(const[c,z]of[[0,1],[1,.78],[2,.55],[3,.3]])for(let j=0;j<=s*z;j++){const t=j/(s*z),w=s*z*.32*Math.pow(1-t,.75)*(t<.28?.6+t*1.43:1)*(1+.12*Math.sin(k*2+j*.7))+.2,sw=Math.sin(k*1.4-j*.35)*t*t*s*.2;for(let i=-w;i<=w;i++)o.push([x+sw+i,y-j-(c===3?1:0),C.fire[c]])}
    for(const[a,b]of[[-.36,.62],[.34,.5]]){const h=s*b;for(let j=0;j<h;j++){const w=(1-j/h)*s*.13,sw=Math.sin(k*1.8+a*9-j*.4)*1.2;for(let i=-w;i<=w;i++)o.push([x+a*s*.7*(1-j/h*.4)+sw+i,y-j-s*.1,C.fire[j>h*.5?0:1]])}}S.part(o,sep)}
  function draw(p){
    const{heat=0,cool=0,eyes='calm',mouth='smile',brow=0,aL=[-19,-26],aR=[20,-24],hL=200,hR=-20,fire=0,ph=0,turn=0,sweat=0,milk=0,cheek=0,face=[0,0],hy=0}=p,S=pxSheet(W,H),B=pxSheet(W,H),P=spine(p),bx=CX+(p.x||0),by=GR-(p.y||0);
    const at=q=>{const i=clamp(q*N,0,N-1),a=Math.floor(i);return P[a].map((v,j)=>lerp(v,P[a+1][j],i-a))};
    const f=at(.69),fa=clamp(f[3]+90,-24,24)*D,pt=(a,b)=>[f[0]+face[0]+a*Math.cos(fa)-b*Math.sin(fa),f[1]+face[1]+a*Math.sin(fa)+b*Math.cos(fa)];
    const arm=(s,h,a,T)=>{const q=at(.5),X=q[0]+s*(q[2]-2),Y=q[1],E=s<0&&p.sip?[lerp(bx+h[0],pt(-14,7)[0],p.sip),lerp(by+h[1],pt(-14,7)[1],p.sip)]:[bx+h[0]+s*2+1,by+h[1]],d=Math.hypot(E[0]-X,E[1]-Y),k=[(X+E[0])/2+s*Math.max(0,16-d)*.5,(Y+E[1])/2+Math.max(1.5,18-d)*.35];tube(T,[[X,Y,2],[lerp(X,k[0],.6),lerp(Y,k[1],.75),1.8],[...k,1.7],[...E,1.6]],C.stem,1);leaf(T,E[0]-Math.cos(a*D)*1.5,E[1]-Math.sin(a*D)*1.5,a,12,4.2)};
    if(!p.front)arm(1,aR,hR,B);
    // the body: glossy, a dent along it, and the heat climbs in him like in a thermometer
    tube(B,P,C.red,1,(q,v,t,x,y,l)=>{const n=Math.sin(v*4+ph*.6)*.018,lev=.12+heat*1.06,h=q+n<lev-.05?1:q+n<lev&&(Z(x)+Z(y))%2?1:0,m=cool&&q+n>1.04-cool*1.06;const R=m?C.milk:h?C.hot:C.red;
      if(q>.22&&q<.93&&v<-.42&&v>-.68)return q>.76||q<.7?(t>0?R[3]:R[2]):R[2];if(v<-.25&&v>-.42&&q>.8&&q<.9)return R[3];if(v>.5&&v<.62&&q>.3&&q<.9)return R[Math.max(0,t-1)];if(v>.86&&t<1)return hex(R[1],'#ff9a5a',.35);if(q<.05)return R[1];return R[t]});
    // the green cap, five points and a stalk
    const c=crown(p),ca=c[2]+90,X=c[0],Y=c[1];
    for(const[a,l,w]of[[158,15,3.4],[22,15,3.4]])leaf(B,X+Math.cos((a+ca)*D)*3,Y+Math.sin((a+ca)*D)*2+1,a+ca+(a>90?-6:6)*Math.sin(ph*.5),l,w);
    B.blob([[X,Y+1.5,9.6,4.6,C.leaf]],1);for(const[a,l,w]of[[128,11,3],[52,11,3],[92,9,2.8]])leaf(B,X+Math.cos((a+ca)*D)*4,Y+Math.sin((a+ca)*D)*2+1,a+ca,l,w);
    const K=stalk(p),e=K[7];tube(B,K,C.stem,1);B.blob([[e[0],e[1],2.8,2,['#b9d47a','#e4f0a8','#f6fbd0','#ffffff']]],0);if(fire>.4){B.part([[e[0],e[1],C.fire[1]],[e[0]-1,e[1],C.fire[2]],[e[0]+1,e[1],C.fire[1]]]);flame(B,e[0],e[1],fire,ph)}
    // the face
    const k={k:C.ink,w:C.w,m:'#5e0c30',r:'#e8506a',t:'#ff8fa0',T:'#ffc2c8',b:'#7fd4ff'},M=(r,a,b)=>{const[u,v]=pt(a,b);B.map(r,k,Z(u-r[0].length/2+.5),Z(v-r.length/2+.5))};
    if(cheek>1){const R=cool>.5?C.milk:heat>.6?C.hot:C.red;for(const s of[-1,1]){const[u,v]=pt(-2.5+s*(7.6+cheek*.5),4.6),r=1.6+cheek*.5;B.part([-3,-2,-1,0,1,2,3].map(i=>[u-s*Math.cos(i*.42)*r,v+Math.sin(i*.42)*r*1.1,R[0]]),0);B.part([[u-1,v-r*.6,R[3]],[u,v-r*.6,R[3]],[u-1,v-r*.6+1,R[3]],[u,v-r*.6+1,'#ffb08a']],0)}}
    const E=EYES[eyes];M(E,-2.6,E.length>5?-3:-1.6);if(brow!==null&&cool<.5)for(const s of[-1,1]){const o=[];for(let i=-4;i<=4;i++){const[u,v]=pt(-2.6+s*4.4+i,-8-Math.max(0,-brow)*1.2+s*-i*brow*.42+(i===-4*s?1:0));o.push([u,v,C.ink],[u,v+1,C.ink]);if(Math.abs(i)<4)o.push([u,v-1,'#5a1638'])}B.part(o,0)}
    const m=MOUTH[mouth];M(m,-3.4,4+m.length/2);if(cheek<=1)for(const s of[-1,1]){const[u,v]=pt(-2.6+s*8.6,4.6);B.part([[u-1,v,'#ff9a86'],[u,v,'#ff9a86'],[u+1,v,'#ff9a86'],[u,v+1,'#ff9a86']])}
    if(sweat){const[u,v]=pt(8.6,-9+(ph%6)*.8);B.part([[u,v-2,'#cdf2ff'],[u-1,v-1,'#8fdcff'],[u,v-1,'#ffffff'],[u-1,v,'#8fdcff'],[u,v,'#8fdcff'],[u+1,v,'#4aa6dc'],[u,v+1,'#4aa6dc']])}
    if(p.front)arm(1,aR,hR,B);
    if(milk){// a glass of milk, as tall as his face. milk = how full; hy tips it
      const g=pxSheet(W,H),u0=pt(-14,7),sp=p.sip||0,x=lerp(bx+aL[0],u0[0],sp)+3,y=lerp(by+aL[1],u0[1],sp)-3;for(let j=-9;j<=9;j++){const w=6.6-(j+9)*.09;for(let i=-Math.floor(w);i<=w;i++){const u=i/w,top=9-milk*17-Math.sin(ph)*.0;g.part([[x+i,y+j,j>7?C.glass[u<-.3?3:1]:j>=top?(j<top+1?'#ffffff':C.cream[u<-.5?3:u<.35?2:u<.75?1:0]):u<-.72||u>.8?C.glass[2]:u>-.45&&u<-.2?C.glass[3]:C.glass[1]]])}}put(B,g,hy,x,y)}
    arm(-1,aL,hL,B);
    if(turn)put(S,B,turn,CX+2,GR-34-(p.y||0));else S.part(B.g.flatMap((r,b)=>r.flatMap((c,a)=>c?[[a,b,c]]:[])),0);return S.done()}
  const B0={dx:0,rise:0,flip:0,x:0,y:0,len:66,lean:0,bend:0,coil:0,fat:1,cheek:0,foot:0,st:9,heat:0,cool:0,eyes:'calm',mouth:'smile',brow:0,aL:[-19,-25],aR:[20,-24],hL:155,hR:25,fire:0,ph:0,turn:0,sweat:0,milk:0,face:[0,0],hy:0,sip:0,front:0},track=tracks(B0,'flip eyes mouth sweat ph front'.split(' '));
  const RAGE={eyes:'rage',mouth:'grit',brow:2,heat:1,aL:[-20,-34],aR:[21,-33],hL:215,hR:-35};
  // his leaves go to and fro in front of his mouth
  const FAN=k=>({aL:[-19,-37+(k%2?3:-3)],hL:k%2?160:250,aR:[14,-37+(k%2?-3:3)],hR:k%2?-65:15,front:1});
  const HIT={eyes:'hurt',mouth:'o',brow:-1.4,lean:20,bend:36,len:70,aL:[-24,-48],aR:[31,-38],hL:235,hR:-20,st:-16,foot:-3};
  const HOP=(k,n=5)=>{const u=(k%n)/n;return u<.2?{coil:3,len:58,y:0}:{y:Math.sin((u-.2)/.8*Math.PI)*13,len:71,coil:-1}};
  const LAND=23;
  const M=MONSTERS.chilli={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:62,moves:{
    // he is the shape of a boomerang, so that is how he travels: past us, round, and back; the tip sticks in the flour, and all of him rings
    arrive:track([[(k,u)=>({turn:-k*52,dx:88-150*Math.sin(u*1.57),y:33-u*7,eyes:'wide',mouth:'o',brow:-1,aL:[-16,-24],aR:[17,-24]}),11],[(k,u)=>({turn:-572-k*47,dx:-62+62*u,y:26+Math.sin(u*3.14)*12-u*14,eyes:'wide',mouth:'o',brow:-1,aL:[-16,-24],aR:[17,-24]}),8],
      [{len:56,coil:3,fat:1.12,eyes:'tight',mouth:'wave',brow:1,aL:[-23,-18],aR:[24,-18],hL:150,hR:30,st:20},2],[k=>({lean:[-22,17,-13,9,-5,3][k>>1]*(k%2?.6:1),bend:[-40,34,-26,18,-10,5][k>>1],st:k%4<2?-6:22,eyes:'tight',mouth:'wave',brow:.6,aL:[-22,-28],aR:[23,-28],hL:190,hR:-10}),12],[{eyes:'open',mouth:'flat',brow:1.2,lean:-3,heat:.3,aL:[-15,-20],aR:[16,-20],hL:35,hR:145},8,2],[{},5,4]]),
    // breathe in. Breathe out. He is a calm person. He is a calm person. WHO SAID HE IS NOT? ... Nobody. Nobody said anything
    idle:track([[(k,u)=>({len:66+Math.sin(u*TAU)*1.6,ph:k,aL:[-19,-25-Math.sin(u*TAU)*2],aR:[20,-24-Math.sin(u*TAU)*2]}),16],[{eyes:'open',mouth:'flat',brow:.4,lean:-2},7,2],[k=>({eyes:'open',mouth:'wave',brow:.8+k*.1,lean:-3,heat:k/12*.55,ph:k,aL:[-19,-27],aR:[20,-26]}),11,2],[k=>({...RAGE,heat:.55+k*.06,mouth:'grit',len:66,x:k%2?1:0,cheek:0,st:9+(k%2)*8,ph:k,fire:Math.max(0,k-3)*2}),8,5],
      [k=>({...RAGE,len:67,lean:-2,mouth:'roar',fire:11+(k%3),ph:k,aL:[-22,-50],aR:[24,-48],hL:235,hR:-55}),7,5],[{heat:.9,eyes:'up',mouth:'o',brow:-1,fire:9,ph:3,aL:[-21,-40],aR:[22,-38],lean:0},6,5],[k=>({heat:.8-k*.06,eyes:'up',mouth:'puff',cheek:3.4,brow:-.6,len:67,fire:Math.max(0,8-k*3),ph:k,aL:[-19,-40],aR:[20,-38],hL:215,hR:-35,st:0}),6,3],[(k,u)=>({heat:.4-u*.4,eyes:k<6?'shut':'open',mouth:'whistle',brow:-.6,lean:1,face:[0,0],aL:[-17,-20],aR:[18,-20],hL:120,hR:60}),11,6],[{},4,4]]),
    // his mouth is on fire. He fans it, which is a mistake, as everybody knows who has lit a barbecue
    attack:track([[{...RAGE,heat:.5,mouth:'wave',eyes:'wide',brow:-1.4,lean:3},3,1],[k=>({heat:.6+k*.05,eyes:'cry',mouth:'pant',brow:-2,lean:3+(k%2)*2,len:64+(k%2)*2,sweat:1,ph:k,fire:k>3?4+k%3:0,...FAN(k)}),9,1],[(k,u)=>({...RAGE,lean:11+k*.7,bend:18,len:71,fat:1.05,cheek:2.6+u*3,mouth:'puff',eyes:'wide',brow:-.6,heat:1,fire:8+k,ph:k,aL:[-14,-19],aR:[24,-22],hL:140,hR:20,x:k%2}),8,2],
      [k=>({...RAGE,lean:-17+(k%2)*2,bend:-16,len:74,mouth:'roar',eyes:'rage',heat:1-k*.05,fire:13-k*.5,ph:k,aL:[-12,-18],aR:[26,-40],hL:100,hR:-50,foot:2}),12,1],[{heat:.2,eyes:'wide',mouth:'puff',brow:-.8,lean:-9,len:62,aL:[-18,-20],aR:[19,-20]},5,2],[{eyes:'shut',mouth:'lick',lean:-2,brow:-.4},5,3],[{},4,3]]),
    hurt:[[{...B0,...HIT,dx:6},2],[{...B0,...HIT,dx:10,lean:20,bend:36,st:20,ph:3},4],[{...B0,dx:6,eyes:'tight',mouth:'wave',brow:1.4,lean:-13,bend:-28,len:60,fat:1.06,aL:[-23,-20],aR:[23,-20],hL:150,hR:30,st:24,heat:.2},3],[{...B0,dx:1,eyes:'open',mouth:'flat',brow:1.4,heat:.4},2]],
    // it is too much, even for him. There is only one thing that helps
    escape:track([[{...HIT,dx:6},3],[{...HIT,dx:10,lean:18,bend:34,heat:.6,fire:6},3,1],[k=>({...HOP(k,4),dx:10+[0,9,12,6,-6,-12,-8,2,10,13,8,2][k],heat:1,eyes:'cry',mouth:'pant',brow:-2,sweat:1,ph:k,fire:12+k%3,lean:k<3||k>7?9:-9,...FAN(k)}),12,1],[{dx:12,heat:1,eyes:'wide',mouth:'o',brow:-2,lean:-4,fire:10,ph:2,milk:1,aL:[-25,-34],hL:-25,aR:[21,-30],hR:-30},5,1],
      [k=>({dx:12,heat:0,cool:Math.min(1,k/11),eyes:k<8?'tight':'bliss',mouth:'puff',brow:null,lean:11,bend:14,len:68+(k%3?0:1.4),fire:Math.max(0,8-k*2),ph:k,milk:Math.max(.04,1-k/11),sip:1,hy:50+k*2.4,aL:[-21,-49],hL:-20,aR:[17,-25],hR:50}),14,2],[{dx:12,cool:1,eyes:'bliss',mouth:'lick',brow:null,milk:.04,aL:[-24,-15],hL:-25,aR:[19,-22],hR:50,lean:-3},7,2],
      [k=>({...HOP(k,7),dx:12+Math.floor(k/7)*32+Math.max(0,(k%7)-1)/6*32,flip:1,cool:1,eyes:'bliss',mouth:'smile',brow:null,lean:Math.sin(k*.45)*8,aL:[-20,-26-(k%7>1?14:0)],aR:[21,-26-(k%7>1?14:0)],hL:k%7>1?215:160,hR:k%7>1?-35:20}),25,1],[{dx:200,cool:1},3]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,FI=C.fire,SM=['#8a7684','#b8a8b0','#e0d4d6','#ffffff'],pose=(m,t)=>{const l=M.moves[m];let q=l[0][0];for(const[a,n]of l){q=a;if(t<n)break;t-=n}return q};
      const tip=q=>{const s=stalk(q)[7];let X=s[0],Y=s[1];return[x+(q.flip?-1:1)*(X-CX)+q.dx,G+2-GR+Y]};
      // steam in two hard jets, as from a kettle
      const jets=(X,Y,t,n=1)=>{for(const s of[-1,1])for(let i=0;i<7;i++){const u=((t*.19+i/7)%1),r=1+u*3*n,a=X+s*(3+u*15*n),b=Y-u*13*n+Math.sin(i*2+t)*1;for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++)if(q*q+j*j<=r*r&&fxRand(Z(a+q)*7+Z(b+j),i)>u*u*.9)p(a+q,b+j,q+j<0?'#ffffff':u<.6?'#f0e4e4':'#d6c4c8')}};
      const smoke=(X,Y,t)=>{for(let i=0;i<5;i++){const u=((t*.09+i/5)%1),r=.8+u*2.6,a=X+Math.sin(u*7+i)*3*u+u*3,b=Y-3-u*22;for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++)if(q*q+j*j<=r*r&&fxRand(Z(a+q)*5+Z(b+j),3)>u*1.05-.15)p(a+q,b+j,SM[q+j<-r*.4?3:q+j<r*.5?2:1])}};
      if(mv==='arrive'){if(k<19)for(let i=1;i<5;i++){const a=k<11?88-150*Math.sin((k-i*.7+1)/11*1.57):-62+62*(k-i*.7-10)/8,a0=k*1.0+i*2;for(let q=0;q<8;q++)p(x+a+Math.cos(a0+q*.16)*(26-i*2),G-(k<11?58:54)+Math.sin(a0+q*.16)*(24-i*2),i<3?'#ffffff':'#ffd9c0')}
        puff(p,k-19,x-8,G,9);puff(p,k-19,x+8,G,8,FX_C.snow,3);bits(p,k-19,x-4,G-3,22,FX_C.snow,{sp:3,up:2.2,seed:4});if(k>=20&&k<32)for(const s of[-1,1])for(let i=0;i<3;i++){const u=(k-20+i*3)%6;for(let j=-5;j<=5;j++)p(x+s*(18+u*2.4)-s*j*j*.12,G-42+j*1.3+i*2,'#ffffff')}
        if(k>30&&k<40){const[a,b]=tip(pose(mv,k));puff(p,k-31,a,b-3,5,SM,3)}}
      if(mv==='idle'){const t=k%M.moves.idle.length,q=pose(mv,t),[a,b]=tip(q);if(t>=20&&t<34)smoke(a,b,t);if(t>=33&&t<49)jets(a,b+3,t,t>41?1.3:.8);star(p,t-42,a,b-9,9,FX_C.warm);if(t>=42&&t<49)bits(p,t-42,a,b-6,14,FI,{sp:2,up:1.8,seed:5,life:8});puff(p,t-57,a,b-3,6,SM,4);if(t>=57&&t<72)smoke(a,b,t);
        if(t>=62&&t<74){const u=t-62,X=x-19-u*1.6,Y=G-49-u*1.7+Math.sin(u*.9)*2;for(const[i,j]of[[0,0],[1,0],[0,1],[1,1],[2,0],[2,-1],[2,-2],[2,-3],[2,-4],[3,-4],[4,-3]])p(X+i,Y+j,'#7a2a4a')}} // a small tune: nothing happened here
      if(mv==='attack'){const q=pose(mv,k),[a,b]=tip(q);if(k>2&&k<20)jets(a,b+3,k,1);if(k>=3&&k<12)for(let i=0;i<6;i++){const u=(k*.3+i*.17)%1;p(x-15-u*14,G-42-u*6+i*2,i%2?'#ff8a1e':'#ffd23e')}
        if(k>=12&&k<20)for(let i=0;i<14;i++){const u=(k*.14+i*.0714)%1,r=46*(1-u)+6,A=2.1+i*.17;for(let e=0;e<3;e++)p(x-4+Math.cos(A)*(r+e),G-44+Math.sin(A)*(r+e)*.8,i%2?'#ffd23e':'#ffffff')}
        // the fire: round tongues that roll over each other, bright in the middle, and break up into sparks
        const g=k-20;if(g>=0&&g<17){const mx=x-1,my=G-27,reach=Math.min(1,(g+1)/4),L=mx-hx-16;for(const c of[0,1,2,3])for(let i=0;i<30;i++){const s=(i*.0333+g*.09)%1;if(s>reach||g>9&&s<(g-9)/6)continue;const R=(2.6+s*10.5)*[1,.78,.54,.28][c]*(.75+.4*fxRand(i,4))*(g>11?1-(g-11)*.09:1),X=mx-s*L,Y=my+s*s*2+(fxRand(i,6)-.5)*s*17+Math.sin(g*.9+i)*1.4-(1-c*.2)*s*2;
            for(let j=-R*1.1;j<=R*.9;j++)for(let e=-R*1.25;e<=R;e++){const d=(e/(e<0?R*1.25:R))**2+(j/R)**2;if(d>1||Y+j>G+2)continue;if(fxRand((Z(X+e)>>1)*3+(Z(Y+j)>>1)*17,g>>1)<(s-.55)*(c<2?1.1:.8)+(g>10?(g-10)*.12:0))continue;p(X+e,Y+j,FI[c])}}
          for(let i=0;i<20;i++){const s=(fxRand(i,8)+g*.13)%1;if(s<reach)p(mx-s*(L+12),my-6-s*22*fxRand(i,9),FI[i%3+1])}}
        star(p,k-LAND,hx+42,G-26,14,FX_C.warm);bits(p,k-LAND,hx+42,G-22,26,FI,{sp:3.4,up:2,seed:5});for(let i=0;i<4;i++)puff(p,k-26-i*2,hx+30+i*12,G,6,SM,i);if(k>31&&k<46)smoke(a,b,k);puff(p,k-33,x-22,G-38,5,SM,2)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){// seeds, flat and pale, everywhere
        for(let i=0;i<16;i++){const a=fxRand(i,2)*TAU,v=1.3+fxRand(i,3)*3,X=x+Math.cos(a)*v*k,Y=G-38+Math.sin(a)*v*k*.7-k*1.3+k*k*.2;if(k<14&&Y<G+2){p(X,Y,'#fff0b0');p(X+1,Y,'#fff0b0');p(X,Y+1,'#e0b45a');p(X+1,Y+1,'#e0b45a');if(i%2)p(X-1,Y,'#ffffff')}}star(p,k,x-4,G-40,8,FX_C.warm)}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x+16+Math.cos(a)*15,G-66+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){const q=pose(mv,k),[a,b]=tip(q);if(k>=4&&k<23)jets(a,b+3,k,1.2);for(const t of[7,11,15])puff(p,k-t,x+pose(mv,t).dx,G,6,FX_C.snow,t);puff(p,k-18,x-10,G-34,5);glint(p,k-19,x-16,G-46,4,FX_C.ice);
        for(let i=0;i<4;i++)puff(p,k-24-i*2,a,b-3-i*2,5,FX_C.snow,i);if(k>=24&&k<37&&k%3===0)for(let i=0;i<4;i++)p(x-6+i*2,G-46+(k%5),'#ffffff');
        if(k>=36)for(let i=0;i<3;i++){const u=k-37-i*8;if(u>=0&&u<14){const X=x+q.dx-6+i*6,Y=b-4-u*1.4+Math.sin(u*.6)*1;T.HEART;for(const[e,r]of[[0,0],[1,-1],[2,0],[-1,-1],[-2,0],[-1,1],[1,1],[0,1],[0,2],[1,0],[-1,0]])if(u<10||(e+r)%2)p(X+e+Math.sin(u*.5+i)*2,Y+r,r<0?'#ffd2dc':'#ff8fa8')}}
        for(const t of[45,52,59])puff(p,k-t,x+pose(mv,t).dx,G,5,FX_C.snow,t)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
