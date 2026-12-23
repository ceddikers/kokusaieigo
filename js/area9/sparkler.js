'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Little sparkler: a sparkler from the last packet of the summer. A small, polite child in a kimono of twisted paper, whose head is the burning drop.
// It moves very carefully, because of the drop. So everybody near it moves very carefully too.
{
  const C={hot:['#b3200f','#ff5a1a','#ffb02e','#fff6b0'],dim:['#5e1420','#a02a24','#d8542c','#ffa050'],pink:['#a8306c','#f0609c','#ff94c0','#ffc8de'],cream:['#b48a8c','#f4dcc0','#fff6e0','#ffffff'],green:['#2c7a50','#4cc07c','#86e6a4','#c8f8c8'],violet:['#5a379c','#9468e4','#b894ff','#dccaff'],yellow:['#b87420','#ffc640','#ffdf6c','#fff2ae'],obi:['#1c1a56','#343a9c','#5a6ce0','#a8baff'],wood:['#4a2418','#8c4c28','#c88048','#f0bc84'],skin:['#c8502c','#ff9a54','#ffcc88','#fff0c8'],ink:'#4a0c18'};
  const W=150,H=124,CX=75,GR=114,Z=Math.round,TAU=Math.PI*2,RAD=Math.PI/180,FIRE=['#ffffff','#fff0a0','#ffc23c','#ff7a24','#c83a20'];
  const mixC=(a,b,u)=>'#'+[1,3,5].map(i=>Z(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u).toString(16).padStart(2,'0')).join(''),HEAT=[0,.25,.5,.75,1].map(u=>C.dim.map((c,i)=>mixC(c,C.hot[i],u))),PAPER=[C.pink,C.yellow,C.green,C.violet];
  // one needle of a sparkler: a straight line that breaks into three at its end, like a pine twig. u = 0 to 1, its whole life
  const needle=(put,x,y,a,len,u,seed)=>{if(u<=0||u>=1)return;const g=Math.min(1,u*2.6),f=Math.max(0,u*1.7-.7),L=len*g,dx=Math.cos(a),dy=Math.sin(a);for(let i=Math.floor(L*f);i<=L;i++){const q=i/len;put(x+dx*i,y+dy*i,FIRE[q<.55?1:q<.85?2:3])}
    if(u>.22)for(let b=0;b<3+(len>14?2:0);b++){const a2=a+[-.95,.8,.1,-1.7,1.6][b]+fxRand(seed,b)*.4,s=len*(b<3?.78:.5),m=len*(b<3?.42:.3)*Math.min(1,(u-.22)*2.4),X=x+dx*s,Y=y+dy*s;for(let i=Math.floor(m*Math.max(0,u*2-1));i<=m;i++)put(X+Math.cos(a2)*i,Y+Math.sin(a2)*i+(i*i)*.012*u,FIRE[i>m-1.2?0:i<m*.5?2:3])}};
  const EYE={calm:['.....','k...k','.kkk.'],open:['.kk.','kwkk','kkkk','kkkk','.kk.'],wide:['.kkk.','kkwkk','kwkkk','kkkkk','kkkkk','.kkk.'],joy:['.kkk.','k...k','.....'],hurt:['k...','.kk.','...k','.kk.','k...'],down:['.....','kkkkk','.kkk.'],strong:['kk...','.kkk.','kwkk.','kkkk.','.kk..']},STR2=['...kk','.kkk.','.kwkk','.kkkk','..kk.'],HU2=['...k','.kk.','k...','.kk.','...k'];
  const MOUTH={dot:['kk'],smile:['k..k','.kk.'],o:['.kk.','kmmk','.kk.'],wave:['.kk.k','k..k.'],big:['.kkkk.','kmmmmk','kmmmmk','.kkkk.']};
  function draw(p){
    const{un=1,hgt=1.16,hx=0,hy=0,hr=10.6,heat=1,sp=.75,n=15,t=0,eyes='calm',mouth='dot',al=[-3,-5],ar=[4,-5],lean=0,sw=0,tl=0,bow=0,lf=0,rf=0,by=0,cheek=1,sq=0,head=1}=p,S=pxSheet(W,H),X=CX,G=GR,mx=(a,b,u)=>a+(b-a)*u;
    const TOP=-27*hgt+by,at=(i,j)=>{const u=Math.max(0,j/-27);return[X+i+lean*u*u*.6+sw*(1-u)*(1-u)*(j>-14?1:.3),G+j*hgt+by*Math.min(1,u*1.6)+bow*u*u]};
    // the end of the twist: a long thin paper string that nobody has cut off
    if(un>.4){const o=[],b=at(5,-15);for(let i=0;i<34*un;i++){const u=i/34,y=b[1]-6*Math.sin(u*2.6)+Math.sin(tl+u*6)*4.5*u,x=b[0]+i*.92,c=PAPER[Math.floor(i/3)%4];o.push([x,y,c[2]],[x,y+1,c[1]]);if(i>30)o.push([x,y-1,c[2]],[x,y+2,c[1]])}S.part(o,1)}
    // two small feet in wooden sandals
    if(un>.6&&hgt>.8)for(const[s,f]of[[1,rf],[-1,lf]]){const x=X+s*4.6+(s<0?-1:0),y=G+f;S.part([[-3,-2,C.cream[2]],[-2,-2,C.cream[3]],[-1,-2,C.cream[2]],[0,-2,C.cream[2]],[1,-2,C.cream[1]],[2,-2,C.cream[0]],[-2,-3,C.cream[3]],[-1,-3,C.cream[2]],[0,-3,C.cream[2]],[1,-3,C.cream[1]],[-1,-2,C.pink[1]],...[-4,-3,-2,-1,0,1,2,3].map(i=>[i,-1,C.wood[i<0?2:1]]),[-3,0,C.wood[1]],[-2,0,C.wood[1]],[1,0,C.wood[0]],[2,0,C.wood[0]]].map(([a,b,c])=>[x+a,y+b,c]),1)}
    // the kimono: four colours of thin paper, twisted round and round
    const cloth=(i,j,w,q=0)=>{const d=(i*.75+j*.95+q+200)/5.6,b=Math.floor(d)%4,f=d%1,l=-i/(w+1)*.8+.1-(f>.8?.5:0),r=f<.13?C.cream:PAPER[b];return r[l>.8?3:l>.2?2:l>-.45?1:0]};
    {const o=[],J=Z(26*hgt/.7);for(let q=0;q<=J;q++){const j=-1.5-q*.7/hgt,u=(q/J),w=mx(1.1,j<-20?5.8+(j+20)*-.12-(j<-25?1.6:0):6.2+Math.pow(1-(-j-1)/20,1.5)*6.6,un);const[cx,cy]=at(0,j);for(let i=-Math.ceil(w);i<=w;i++){if(Math.abs(i)>w)continue;let c=cloth(i*(un<.5?2:1),j,w,(1-un)*30);
        if(un>.7){const e=(j+16);if(e>=-3.2&&e<=2.6){const l=-i/w;c=C.obi[l>.5?3:l>-.1?2:l>-.6?1:0];if(Math.abs(e+.4)<.6)c=C.yellow[l>0?2:1]}else if(j<-19){const v=Math.abs(i+1.5)-(-19-j)*.62;if(v<0)c=C.cream[1];if(Math.abs(v)<.8)c=C.pink[0]}else if(j>-12.8&&Math.abs(i+2.5+(j+13)*-.16)<.55)c=C.violet[0];if(j>-2.6)c=C.cream[i<-w*.3?3:i<w*.4?2:1]}
        o.push([cx+i,cy,c])}}S.part(o,1)}
    if(un>.7){const[a,b]=at(6.5,-16);S.blob([[a+1.5,b-2,3.4,2.6,C.obi],[a+1.5,b+2.4,3,2.8,C.obi],[a-.5,b,1.8,1.8,C.yellow]],1)}
    // the long sleeves, and the hands
    const arm=(s,h)=>{const a=at(s*5,-23),e=[X+h[0]+lean*.5,G-12+h[1]+by+bow*.6],m=[(a[0]+e[0])/2+s*1.8,(a[1]+e[1])/2+1],o=[];for(let k=0;k<=14;k++){const u=k/14,x=(1-u)**2*a[0]+2*u*(1-u)*m[0]+u*u*e[0],y=(1-u)**2*a[1]+2*u*(1-u)*m[1]+u*u*e[1],len=3+u*u*8.5;for(let j=-2;j<len;j++)for(let i=-1;i<=1;i++){const l=j<0?1:0;o.push([x+i+(j>3?sw*.12*(j-3):0),y+j,j>len-1.4?C.cream[2]:C.pink[(j+k*2)%7===3&&i===0?3:Math.max(0,(i<0?3:i?1:2)-(s>0?1:0)-(k<4?1:0)+(j<0?1:0)>3?3:(i<0?3:i?1:2)-(s>0?1:0)-(k<4?1:0)+(j<0?1:0))]])}}S.part(o,1);S.blob([[e[0]+s*.8,e[1]-.6,2.5,2.4,C.skin]],1)};
    if(un>.75){arm(1,ar);arm(-1,al)}
    if(!head)return S.done();
    // the drop
    const nk=at(0,-27),qx=nk[0]+hx,qy=(un<.75?nk[1]:nk[1]-hr*.86)+hy,R=HEAT[Z(Math.max(0,Math.min(1,heat))*4)];
    const st=(x,y,c)=>o2.push([x,y,c]),o2=[];
    if(sp>0)for(let i=0;i<n;i++){const v=(t+600)/12+i*.383,cy=Math.floor(v)%6,u=v%1,a=-Math.PI/2+(i/(n-1)-.5)*4.5+(fxRand(i*7+cy,3)-.5)*.5;needle(st,qx+Math.cos(a)*(hr-.5),qy+Math.sin(a)*(hr-.5),a,(6+fxRand(i+cy*3,8)*6)*(.35+sp*1.3),u,i*5+cy)}
    S.part(o2,0);
    if(un>.75){const o=[];for(let j=0;j<5;j++)for(let i=-1.5;i<=1.5;i++)o.push([nk[0]+i+hx*(1-j/5)*.6,nk[1]-3+j+hy*(1-j/5)*.6,C.skin[i<0?2:1]]);S.part(o,1)}
    {const o=[],rx=hr*(1+sq*.14),ry=hr*(1-sq*.12);for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){const pull=j>0?1+hx*hx*.0006:1,d=Math.hypot((i-hx*j*.02)/rx/pull,j/ry);if(d>1.0)continue;const l=1.02-Math.hypot((i+hr*.28)/hr,(j+hr*.26)/hr)*.86,v=Math.sin(i*.7+t*.21+Math.sin(j*.6-t*.13)*1.6)*.07;let k=l+v>.62?3:l+v>.3?2:l+v>.0?1:0;if(d>.93)k=Math.min(k,1);o.push([qx+i,qy+j,R[k]])}S.part(o,1)}
    if(hr>6){const f=(m,x,y,fl)=>S.part(m.flatMap((r,j)=>[...r].flatMap((h,i)=>h==='.'?[]:[[Z(qx+x)+(fl?m[0].length-1-i:i),Z(qy+y)+j,h==='k'?C.ink:h==='w'?'#ffffff':'#ff3c50']])),0),w=EYE[eyes][0].length,hh=EYE[eyes].length;
      f(EYE[eyes],-3.6-w/2-1,-hh/2+.4);f(eyes==='strong'?STR2:eyes==='hurt'?HU2:EYE[eyes],3.0-w/2-.4,-hh/2+.4);const m=MOUTH[mouth];f(m,-1.2-m[0].length/2,3.6);
      if(cheek)S.part([[-7,2.6],[-6,2.6],[-6,3.6],[-7,3.6],[4.6,2.6],[5.6,2.6],[4.6,3.6],[5.6,3.6]].map(([a,b])=>[qx+a,qy+b,'#ff4a4a']),0)}
    return S.done()}
  const B0={un:1,hgt:1.16,hx:0,hy:0,hr:10.6,heat:1,sp:.75,n:15,t:0,eyes:'calm',mouth:'dot',al:[-3,-5],ar:[4,-5],lean:0,sw:0,tl:0,bow:0,lf:0,rf:0,by:0,cheek:1,sq:0,head:1,dx:0};
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)?b.map((v,i)=>mix(a[i],v,u)):b,SNAP='eyes mouth t tl n cheek head'.split(' ');
  // the sparks and the paper string never stop, whatever the child does. In the idle they come round again after 72 ticks
  const track=(keys,t0=0)=>{const out=[];let last=B0,T=t0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,t:T,tl:-T*TAU/24,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;T++;out.push([o,1])}}return out};
  const LAND=24,br=k=>({by:Math.sin(k*TAU/24)*.8,sw:Math.sin(k*TAU/36)*1.5});
  const HIT={dx:6,lean:12,hx:4,hy:-1,sw:-5,eyes:'hurt',mouth:'wave',al:[-16,-9],ar:[17,-14],sp:1.5,sq:.8};
  const M=MONSTERS.sparkler={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:74,moves:{
    // a stick of twisted paper stands in the snow. A light comes down on it, very slowly. Then the paper untwists
    arrive:track([[{un:0,hr:1.2,sp:0,heat:0},12],[(k,u)=>({un:0,hr:1.6+2.6*u,sp:.1+.4*u,heat:1}),9],[(k,u)=>({un:.12*u,hr:4.2+1.5*u,sp:.6,sw:Math.sin(k*2)}),6],[(k,u)=>({un:u*u*(3-2*u),hr:5.7+4.9*u,sp:.7,hgt:1.16+.1*Math.sin(u*3.1),eyes:'calm'}),9],[k=>({eyes:'open',mouth:'dot',sp:.9,by:k<2?1:0}),7,2],[k=>({eyes:'joy',mouth:'smile',by:3,bow:3,hy:1}),8,4],[k=>br(k),6,4]],-57),
    // it stands and sparkles. Oh no. The drop is getting heavy. It is going to... it did not. Everybody can breathe again
    idle:track([[k=>br(k),17],[k=>({...br(17+k),eyes:'open',hx:-.5*k*.3,hr:10.6+k*.06}),6],[(k,u)=>({eyes:'wide',mouth:'dot',hx:-1-4.5*u,hy:3*u,hr:11+.8*u,sq:-.6*u,sp:.45,al:[-4-3*u,-5-6*u],ar:[4,-5-4*u],lean:3*u,n:7}),10],[k=>({eyes:'wide',mouth:'o',hx:-6+(k%2)*.8,hy:4,hr:11.9,sq:-.7,sp:.3,al:[-14,-14],ar:[1,-15],lean:5,n:7}),8,3],[k=>({eyes:'hurt',mouth:'dot',hx:-2,hy:1,hr:11.2,al:[-11,-17],ar:[8,-17],by:1.5,sp:.4,n:7}),6,3],[k=>({eyes:'calm',mouth:'o',hy:.6,by:1.6,al:[-4,-7],ar:[4,-7],sp:.7}),7,4],[k=>({...br(k+54),eyes:'joy',mouth:'smile'}),11,5],[k=>br(k+65),7,4]]),
    // it holds its breath. The light goes out. Everybody holds their breath. And then all the summer comes at once
    attack:track([[{eyes:'open',mouth:'o',by:-1.5,al:[-7,-9],ar:[7,-9],sp:.4},3,3],[(k,u)=>({eyes:'calm',mouth:'dot',by:4,bow:4,hy:2,hr:10.6-3*u,heat:1-u,sp:.25*(1-u),al:[-2,-9],ar:[3,-9],sw:-1}),7,3],[k=>({eyes:'calm',mouth:'dot',by:4.5,bow:4,hy:2+(k%2)*.5,hr:7.5,heat:0,sp:0,al:[-2,-9],ar:[3,-9]}),6],[(k,u)=>({eyes:'strong',mouth:'dot',by:1,hr:8+3*u,heat:u,sp:u,al:[-6,-12],ar:[7,-12]}),5,2],[k=>({eyes:'strong',mouth:'big',by:-3,hgt:1.22,hr:12.6,sq:.4,sp:2.1,n:13,al:[-20,-17],ar:[20,-17],lean:-4,sw:4*Math.sin(k),dx:-3}),3,2,'back'],[k=>({eyes:'strong',mouth:'big',by:-2+(k%2),hgt:1.2,hr:12.2,sp:2.1,n:13,al:[-20,-16-(k%2)],ar:[20,-17+(k%2)],lean:-3,sw:3*Math.sin(k),dx:-3}),10],[{eyes:'wide',mouth:'dot',sp:.6,al:[-3,-15],ar:[4,-15]},6,3],[k=>({eyes:'joy',mouth:'smile',bow:3,by:2,hy:1}),5,3],[k=>br(k),5,4]],-50),
    hurt:[[{...B0,...HIT},2],[{...B0,...HIT,dx:12,lean:17,hx:6,hy:2,sw:-8,t:5,sp:1},4],[{...B0,dx:3,lean:4,hx:-3,hy:2,eyes:'wide',mouth:'o',al:[-12,-16],ar:[7,-16],sp:.4,t:9},3],[{...B0,t:12,tl:-3},2]],
    // the last part of a sparkler is the most beautiful: the petals fall one by one. It bows. Then there is only a drop, and then there is not
    escape:track([[HIT,3,1],[{...HIT,dx:11,lean:16,hx:6,hy:2,sw:-8,sp:1},4,2],[k=>({dx:4,eyes:'open',mouth:'dot',sp:.5,n:7,by:1}),7,4],[(k,u)=>({dx:4,eyes:'calm',mouth:'smile',sp:.4,n:5,hr:10.6-.8*u}),7,3],[k=>({dx:4,eyes:'joy',mouth:'smile',by:6,bow:5,hy:3,al:[-3,-12],ar:[4,-12],sp:.3,n:4,hr:9.8,heat:.85}),10,5],[(k,u)=>({dx:4,eyes:'calm',mouth:'smile',sp:.2,n:3,hr:9.8-3*u,heat:.8,un:1-.3*u}),7,3],
      [(k,u)=>({dx:4,un:.7*(1-u)*(1-u),sp:0,hr:6.8-3.6*u,heat:.8,hgt:1.16}),8],[(k,u)=>({dx:4,un:0,sp:0,hr:3.2-.4*u,heat:.9,hgt:1.16-1.1*u*u}),14],[(k,u)=>({dx:4,un:0,sp:0,hr:2.6-1.2*u,heat:.9-.9*u,hgt:.05}),6]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T;
      // the light it throws on the snow, and a few sparks that come all the way down
      const glow=(X,r,m=1)=>{for(let i=-r;i<=r;i++)for(let j=0;j<6;j++){const d=Math.abs(i)/r+j*.15;if(j<2&&Math.abs(i)<14)continue;if(d<m&&(d<m*.45||(i+j)%2===0))p(X+i,G+1+j,d<m*.35?'#ffe9b0':'#ffd08c')}};
      const drop=(X,Y,s)=>{p(X,Y,FIRE[s%2?1:2]);p(X,Y-1,FIRE[3])};
      // one pine-needle bloom, big enough to hit somebody
      const bloom=(X,Y,t,r,n,sd)=>{if(t<0||t>15)return;for(let i=0;i<n;i++){const a=i*TAU/n+fxRand(i,sd)*.35;needle(p,X+Math.cos(a)*3,Y+Math.sin(a)*3,a,r*(.7+fxRand(i,sd+1)*.45),(t+1)/16-(i%3)*.03,i+sd)}if(t<7)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<10-t)p(X+i,Y+j,i*i+j*j<4?'#ffffff':FIRE[1])};
      if(mv==='arrive'){if(k<13){const Y=G-104+k*k*.17+k*3.6,X=x+Math.sin(k*.5)*4*(1-k/13);p(X,Y,FIRE[0]);for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])p(X+a,Y+b,FIRE[2]);for(let i=1;i<5;i++)p(x+Math.sin((k-i)*.5)*4*(1-(k-i)/13),Y-i*4,FIRE[3])}else glow(x,Z(Math.min(26,(k-12)*1.3)));star(p,k-12,x,G-33,6,FX_C.gold);puff(p,k-28,x-7,G,4);puff(p,k-28,x+7,G,4,FX_C.snow,3);ring(p,k-29,x,G-20,6,26,['#fff0a0','#ffc23c','#ff7a24','#ffffff'],1,7)}
      if(mv==='idle'){const t=k%72,h=t>22&&t<47;glow(x,h?17:25);for(let i=0;i<4;i++){const u=(t+i*18)%36;if(!h&&u<20){drop(x+(fxRand(i,7)-.5)*44,G-48+u*u*.12+u*.2,u)}}
        if(t>=30&&t<41)for(let i=0;i<2;i++){const X=x+17+i*3,Y=G-54+i*4+(t-30)*.5;p(X,Y,'#bfe6ff');p(X,Y+1,'#ffffff');p(X,Y+2,'#7cc4f4')}if(t>=47&&t<56)puff(p,t-47,x-16,G-36,4,FX_C.snow,2)}
      if(mv==='attack'){if(k<9)glow(x,24-k*2);if(k>=6&&k<17)for(let i=0;i<8;i++){const u=1-((k-6)*.09+i*.125)%1,a=i*2.4;p(x+Math.cos(a)*u*30,G-38+Math.sin(a)*u*24,FIRE[2+i%2])}
        if(k>=21)glow(x,38,k<34?1:Math.max(0,1-(k-34)*.1));
        bloom(x-34,G-50,k-19,17,9,3);bloom(x-62,G-30,k-21,22,10,17);bloom(hx+48,G-32,k-23,32,13,31);bloom(x+8,G-74,k-25,20,9,50);bloom(hx+22,G-62,k-27,20,9,71);
        star(p,k-LAND,hx+48,G-32,15,['#ff7a24','#ffc23c','#fff0a0','#ffffff']);ring(p,k-LAND,hx+48,G-32,8,38,['#fff0a0','#ffc23c','#ff7a24','#ffffff'],1,7);for(let i=0;i<14;i++){const u=k-LAND-3-i*.5;if(u>0&&u<20)drop(hx+12+i*6.4+Math.sin(i*4+u*.2)*2,G-52+(i*13)%26+u*u*.13,Z(u)+i)}}
      if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,x-8,G-34,10,FX_C.gold);bits(p,k,x+4,G-42,26,FIRE,{sp:3.6,up:1.6,seed:4,life:15})}
      if(mv==='escape'){const X=x+4;if(k>7&&k<60)glow(X,k<40?22:Z(22-(k-40)*.9));
        // falling chrysanthemum: single petals of light, each with its own small curve
        for(let i=0;i<16;i++){const u=k-9-i*2.1;if(u<=0||u>=13)continue;const d=i%2?1:-1,w=7+fxRand(i,2)*13;for(let q=0;q<5;q++){const v=Math.max(0,u-q*.8);const XX=X+d*(9+w*(1-Math.exp(-v*.22))),YY=G-48+(i*5)%9+v*v*.15,c=FIRE[Math.min(3,(q>>1)+(u>9?1:0))];p(XX,YY,c);p(XX+1,YY,c);if(!q)p(XX,YY+1,FIRE[0])}}
        if(k>=60){star(p,k-60,X,G-2,5,FX_C.gold);puff(p,k-62,X,G-5,5,FX_C.snow,3);puff(p,k-65,X+1,G-14,4,FX_C.snow,6);}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
