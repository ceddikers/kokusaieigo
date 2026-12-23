'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Apple landlord: a worm in glasses and a bowler hat who owns one apple, with a door, two windows and a chimney. He has eaten most of the
// inside, so he can be at any window he likes. Everybody who comes into the garden is a tenant, and every tenant is late with the rent.
{
  const X0=146,W0=234,H0=122,G0=110,R=Math.round,PI=Math.PI,CX=0,CY=-26,CUT=-41;
  const C={apple:['#7a1034','#c21c3a','#ee4a3c','#ffa07a'],flesh:['#c89a5a','#f2d894','#fff2c4','#fffff0'],wood:['#5a3028','#9c5a38','#d08c50','#f4c488'],door:['#17566a','#2a8c98','#5cc4bc','#c0f4e0'],leaf:['#1e6a3a','#46a640','#96da50','#e2f88c'],worm:['#5c8028','#a2cc40','#d6ee70','#fbffc6'],hat:['#1e1836','#3e3264','#68589a','#a898d4'],book:['#2a2470','#4a48b8','#7a80ec','#c4ccff'],gold:['#a8641c','#eca32c','#ffd964','#fff6b8'],stone:['#5e6a88','#98a6c0','#d2dcea','#ffffff'],ink:'#221230'};
  const OPS={L:[-13,-33,8.4],R:[14,-31,7.6]},DOOR=[1,-10];
  const LENS={calm:['wwwww.wwwww','wkkww.wkkww','wkkww.wkkww'],right:['wwwww.wwwww','wwkkw.wwkkw','wwkkw.wwkkw'],glare:['vvvvv.vvvvv','vkkvv.vvkkv','wkkww.wkkww'],wide:['wwwww.wwwww','wwkww.wwkww','wwwww.wwwww'],down:['wwwww.wwwww','wwwww.wwwww','wkkww.wkkww'],glint:['wwwwc.wwwwc','wwwcw.wwwcw','wwcww.wwcww'],shut:['vvvvv.vvvvv','kkkkk.kkkkk','vvvvv.vvvvv'],hurt:['kwwwk.kwwwk','wkkkw.wkkkw','kwwwk.kwwwk'],happy:['vkkkv.vkkkv','kvvvk.kvvvk','vvvvv.vvvvv']};
  const MOUTH={line:['kkkk'],smug:['....k','kkkk.'],o:['.kk.','kmmk','.kk.'],yell:['kkkkkk','kwwwwk','kmmmmk','.krrk.','..kk..'],wavy:['.kk..k','k..kk.']};
  const lit=(nx,ny)=>{const n=nx*nx+ny*ny,l=-.5*nx-.66*ny+.52*Math.sqrt(Math.max(0,1-n));return l>.8?3:l>.32?2:l>-.12?1:0};
  const bez=(a,b,c,d,n)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j]))}return o};
  const B0={dx:0,rise:0,y:0,sq:0,a:0,roll:0,op:'L',hx:-26,hy:-38,in:0,c1:[-6,2],c2:[7,4],coil:0,w:7.4,eyes:'calm',mouth:'line',hat:0,ht:0,bk:[-7,10],ba:0,bs:1,lid:0,door:0,on:1,leaf:0,crack:0,flip:0};
  // the apple's outline: how wide it is at each height, with a dip at the top and two feet at the bottom
  const wide=y=>{const t=(y+24)/50;if(t<0||t>1)return 0;const c=.4;return t<c?29*Math.pow(1-((c-t)/c)**2.5,.42):29*Math.pow(1-((t-c)/(1.06-c))**2.4,.62)};
  const APPLE=(()=>{const o=[];for(let y=-25;y<=26;y+=.68)for(let x=-29.5;x<=29.5;x+=.68){const w=wide(y);if(Math.abs(x)>w||y<-24+6.5*Math.exp(-((x/9)**2))||y>26-4*Math.exp(-((x/5)**2)))continue;const u=x/29,v=(y-1)/27,m=u/Math.sqrt(Math.max(.12,1-v*v*.85));let t=lit(u*.98,v*.94);
      const s=Math.sin(m*17+Math.sin(m*5)*2);if(t<3&&t>0&&s>.72&&y<-3+Math.sin(m*23)*7)t++;else if(t>0&&s<-.86&&y>-6+Math.sin(m*31)*6)t--;if(y<-15+6.5*Math.exp(-((x/11)**2))&&Math.abs(x)<9)t=Math.max(0,t-1);
      let c=C.apple[t];if(((x+20)/2.6)**2+((y+6)/6)**2<1)c='#ffd8bc';if(((x+20.4)/1.4)**2+((y+8)/3)**2<1)c='#ffffff';if(x>w-2.4&&y>2&&y<21)c='#b0406a';o.push([x,y,c])}return o})();
  function draw(p){
    const q={...B0,...p},S=pxSheet(W0,H0),gy=G0-1-q.y,sx=1+q.sq*.014,sy=1-q.sq*.02,ra=(q.a+q.roll)*PI/180,cs=Math.cos(ra),sn=Math.sin(ra),pv=q.roll?CY:0;
    // everything on the house goes through here: squash, then lean on the ground (or roll about the middle)
    const at=(x,y)=>{const X=x*sx,Y=y*sy-pv;return[X0+X*cs-Y*sn,gy+pv+X*sn+Y*cs]},lay=(l,sep,f=at)=>S.part(l.map(([x,y,c])=>[...f(x,y),c]),sep);
    const la=q.lid*PI/180,lc=Math.cos(la),ls=Math.sin(la),HX=24,top=(x,y)=>{const u=x-HX,v=y-CUT;return at(HX+u*lc-v*ls,CUT+u*ls+v*lc)},open=q.lid>1;
    const rim=x=>CUT+Math.sqrt(Math.max(0,1-(x/26)**2))*3.4;
    const roof=()=>{
      // the leaf is an awning, the stalk is a chimney
      const lf=[];for(let i=0;i<=26;i+=.5){const t=i/26,h=6*Math.sin(PI*t**.75)+.3,y=-52-Math.sin(t*2.6)*6+t*t*9+q.leaf*t*t*5;for(let j=-h;j<=h;j+=.5)lf.push([3+i,y+j,Math.abs(j)<.5?C.leaf[3]:Math.abs((j+(j<0?i:-i)*.6+60)%5)<.6?C.leaf[1]:j<-h*.3?C.leaf[2]:j<h*.5?C.leaf[1]:C.leaf[0]])}lay(lf,1,top);
      const st=[];for(let i=0;i<=15;i+=.5){const t=i/15,w=2.7+t*1.3,x=-1-t*t*3;for(let j=-w;j<=w;j+=.5)st.push([x+j,-43-i,i>12.5?C.stone[j<-w*.3?3:j<w*.4?2:1]:C.wood[j<-w*.5?3:j<w*.1?2:j<w*.6?1:0]])}lay(st,1,top);lay([-2.6,-1.6,-.6,.4,1.4].flatMap(x=>[[x-4,-58,C.ink],[x-4,-58.5,C.ink]]),0,top)};
    const tk=(hx,hy)=>{const[a,b]=q.op==='T'?at(0,CUT+3):q.op==='D'?at(DOOR[0],DOOR[1]+4):at(OPS[q.op][0],OPS[q.op][1]+(q.in>.5?22:2));const e=[X0+hx,gy+hy];return[[a,b],[a+q.c1[0],b+q.c1[1]],[e[0]+q.c2[0],e[1]+q.c2[1]],[e[0]+1.5,e[1]+3]]};
    const worm=(D)=>{const P=tk(q.hx,q.hy),len=Math.hypot(P[3][0]-P[0][0],P[3][1]-P[0][1]),n=Math.ceil(Math.max(14,len*1.7)),l=bez(...P,n);
      // when he is in a hurry he is a spring
      if(q.coil){const m=l.map((z,i)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(n,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=i/n,k=Math.sin(t*Math.max(3,len/13)*PI)*q.coil*Math.min(1,t*5,(1-t)*5);return[z[0]-(b[1]-a[1])/d*k,z[1]+(b[0]-a[0])/d*k]});for(let i=0;i<=n;i++)l[i]=m[i]}
      const o=[];let run=0;for(let i=0;i<=n;i++){const a=l[Math.max(0,i-1)],b=l[Math.min(n,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d;run+=i?Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]):0;const f=run%5.4/5.4,w=q.w/2*(.86+.2*Math.sin(f*PI));for(let v=-w;v<=w;v+=.42){const t=lit(nx*v/w,ny*v/w);o.push([l[i][0]+nx*v,l[i][1]+ny*v,f<.13?C.worm[Math.max(0,t-1)]:C.worm[t]])}}D.part(o,1);
      const hx=X0+q.hx,hy=gy+q.hy;
      // the book, held out at arm's length
      if(q.bs>.1){const b=q.ba*PI/180,c=Math.cos(b),s=Math.sin(b),z=q.bs,k=[hx+q.bk[0],hy+q.bk[1]],bw=5.6*z,bh=7*z,bo=[];const YEN=['g...g','.g.g.','ggggg','..g..','ggggg','..g..'];for(let y=-bh;y<=bh;y+=.45)for(let x=-bw;x<=bw+1.6*z;x+=.45){let col;if(x>bw)col=Math.abs(y)>bh-1.2?null:C.flesh[R(y)%2?2:1];else if(x<-bw+1.8*z)col=C.book[0];else{const u=Math.floor((x-1*z)/z/.95+2.5),v=Math.floor(y/z/1.05+3);col=YEN[v]&&YEN[v][u]==='g'?C.gold[2]:Math.max(Math.abs(x-.8*z)/bw,Math.abs(y)/bh)>.86?C.book[1]:C.book[x+y<-bh*.5?3:x+y<bh*.5?2:1]}if(col)bo.push([k[0]+x*c-y*s,k[1]+x*s+y*c,col])}
        D.limb([hx+3,hy+7],[k[0]+c*bw*.4,k[1]+s*bw*.4+1],3.4,3,C.worm,1);D.part(bo,1);D.blob([[k[0]+c*bw*.7-s*bh*.5,k[1]+s*bw*.7+c*bh*.5,2.4,2.2,C.worm,1]],1)}
      D.blob([[hx,hy,7.6,7,C.worm,1],[hx-2,hy+2.6,5.8,4.4,C.worm,1]],1,(x,y,t,nx)=>t&&x>hx+2&&x<hx+5.4&&y>hy+2&&y<hy+4.2?'#ff9a80':null);
      const E=LENS[q.eyes],K={w:'#ffffff',k:C.ink,v:C.worm[1],c:'#a8dcff'},g=[];for(let i=0;i<13;i++)for(let j=0;j<5;j++){const e=(j===0||j===4)?(i%6!==0&&i!==12):(i%6===0);if(e)g.push([R(hx)-8+i,R(hy)-4+j,C.gold[j===0?2:1]])}D.part(g,1);D.map(E,K,R(hx)-7,R(hy)-3);D.part([[R(hx)+5,R(hy)-2,C.gold[1]],[R(hx)+6,R(hy)-2,C.gold[1]],[R(hx)+7,R(hy)-1,C.gold[0]]]);
      const mo=MOUTH[q.mouth];D.map(mo,{k:C.ink,w:'#ffffff',m:'#8a1838',r:'#ff8088'},R(hx)-3-(mo[0].length>>1),R(hy)+3);
      D.blob([[hx+1,hy+8.4,2.4,2,C.book],[hx-3,hy+8.4,2.4,2,C.book]],1).part([[hx-1,hy+8.4,C.gold[2]]]);
      {const b=[hx+1+q.ht*.12,hy-5.4-q.hat],r=q.ht*PI/180,c=Math.cos(r),s=Math.sin(r),w=[];for(let y=-8;y<=1.4;y+=.45)for(let x=-8.6;x<=8.6;x+=.45){const m=y>-.8,k=Math.abs(x)<=(m?8.6-Math.max(0,y)*1.2:5.9*Math.sqrt(Math.max(0,1-(Math.max(0,-3.4-y)/4.8)**2)));if(!k)continue;w.push([b[0]+x*c-y*s,b[1]+x*s+y*c,y>-2.8&&!m?C.apple[x<0?2:1]:C.hat[m?(x<-3?3:x<3?2:1):lit(x/6,(y+3)/6)]])}D.part(w,1)}
    };
    if(open){roof();
      const cap=APPLE.filter(([x,y])=>y+CY<rim(x)).map(([x,y,c])=>[x,y+CY,c]);lay(cap,1,top);
      const un=[];for(let x=-26;x<=26;x+=.5)for(let j=-3.4;j<=3.4;j+=.5){const e=(x/26)**2+(j/3.6)**2;if(e<1)un.push([x,CUT+j,C.flesh[e>.8?1:x<0?3:2]])}lay(un,1,top);
      const cup=[];for(let x=-26.5;x<=26.5;x+=.5)for(let j=-3.6;j<=3.6;j+=.5){const e=(x/26.5)**2+(j/3.6)**2;if(e<1)cup.push([x,CUT+j,e>.82?C.flesh[2]:e>.62?C.flesh[1]:q.on?'#7a3428':'#2a1838'])}lay(cup,1);
      if(q.op==='T')worm(S);
      lay(APPLE.filter(([x,y])=>y+CY>=rim(x)-.3).map(([x,y,c])=>[x,y+CY,y+CY<rim(x)+1.6?C.flesh[x<8?3:2]:c]),1);
    }else{lay(APPLE.map(([x,y,c])=>[x,y+CY,c]),1);roof()}
    // the windows. If he is only looking out, he is cut off by the frame
    for(const k of['L','R']){const[x,y,r]=OPS[k],here=q.op===k&&!(q.in>.5&&q.hy>y+r+16),f=[],g=[],lt=q.on;for(let j=-r-2;j<=r+2;j+=.5)for(let i=-r-2;i<=r+2;i+=.5){const d=Math.hypot(i,j);if(d>r+1.8)continue;if(d>r-.2)f.push([x+i,y+j,C.wood[lit(i/(r+2),j/(r+2))]]);else g.push([x+i,y+j,here?(lt?(j<-1?'#f0a848':'#c87038'):'#342048'):lt?(j-i*.3<-r*.3?'#fff0a8':j<r*.4?'#ffd264':'#f4a444'):(i+j<-r*.5?'#5a4a78':'#3a2a54')])}
      lay(g,0);
      if(!here){lay(Array.from({length:R(r*4)},(_,i)=>i*.5-r).flatMap(i=>Math.abs(i)<r?[[x+i,y,C.wood[1]],[x,y+i,C.wood[1]]]:[]));if(lt)lay([...Array(30)].flatMap((_,i)=>{const a=-r+i*r/15,h=Math.sqrt(Math.max(0,r*r-a*a)),n=Math.max(0,3.4-Math.abs(Math.abs(a)-r)*.5+(i%4<2?.8:0));return Math.abs(a)>r*.35?Array.from({length:R(n*2)},(_,m)=>[x+a,y-h+m*.5+.5,m>n?'#ffffff':'#ffd8e4']):[]}))}
      else if(q.in>.5){const B=pxSheet(W0,H0);worm(B);const[ox,oy]=at(x,y),o=[];for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){if(Math.hypot(i,j)>r-.2)continue;const yy=R(oy)+j,xx=R(ox)+i,c=B.g[yy]&&B.g[yy][xx];if(c)o.push([xx,yy,c])}S.part(o)}
      lay(f,1);
      // a box of snowdrops under the one on the right, and a sill under the other
      const s=[];for(let i=-r-1;i<=r+1;i+=.5)for(let j=0;j<(k==='R'?4:2);j+=.5)s.push([x+i,y+r+1+j,C.wood[j<1?3:i<0?2:1]]);lay(s,1);
      if(k==='R')for(const[i,c]of[[-6,'#ffffff'],[-2,'#ffb4cc'],[2,'#ffffff'],[6,'#ffb4cc']])lay([[x+i,y+r,C.leaf[2]],[x+i+1,y+r,C.leaf[1]],[x+i,y+r-1,c],[x+i+1,y+r-1,c],[x+i,y+r-2,c],[x+i+1,y+r-2,'#ffffff']],1)}
    // the door, its step, its lamp and its plate
    {const[x,y]=DOOR,f=[],g=[],h=9,arch=(i,j,w,t)=>Math.abs(i)<=w&&(j>-3?j<=h:Math.hypot(i,(j+3)*1.05)<=w+t);for(let j=-13;j<=h;j+=.5)for(let i=-9;i<=9;i+=.5){if(arch(i,j,6.4,0))g.push([x+i,y+j,q.on?(j<-2?'#f0a848':'#c87038'):'#342048']);else if(arch(i,j,8.4,0))f.push([x+i,y+j,C.stone[(R(i+20)+R(j+20)*2)%5===0?1:i<-6?3:j<-8?2:i>6?1:2]])}lay(g,0);
      if(q.op==='D'){const B=pxSheet(W0,H0);worm(B);const o=[];for(let j=-12;j<=h;j++)for(let i=-20;i<=6;i++){if(!(i<-6?q.door>.5&&j<8:arch(i,j,6.4,0)))continue;const[xx,yy]=at(x+i,y+j).map(R),c=B.g[yy]&&B.g[yy][xx];if(c)o.push([xx,yy,c])}lay(f,1);S.part(o,1)}else lay(f,1);
      const w=1-q.door*.72,d=[];for(let j=-11;j<=h;j+=.5)for(let i=-6.2;i<=6.2;i+=.45){if(!arch(i,j,6.2,0))continue;const u=6.2-(6.2-i)*w,pl=Math.abs(i%4)<.3;d.push([x+u,y+j,Math.hypot(i,j+4)<2.4?(q.on?'#ffe48a':'#4a3a68'):Math.hypot(i,j+4)<3.3?C.door[0]:pl?C.door[0]:C.door[i<-3.6?3:i<1.6?2:1]])}lay(d,1);if(q.door<.5)lay([[x-4,y+2,C.gold[3]],[x-3.2,y+2,C.gold[2]],[x-4,y+3,C.gold[1]],[x-3.2,y+3,C.gold[1]]],1);
      const s=[];for(let i=-10;i<=10;i+=.5)for(let j=0;j<3;j+=.5)s.push([x+i,y+h+j-.6,C.stone[j<1?3:i<2?2:1]]);if(!q.roll)lay(s,1);
      const n=[];for(let i=-6.5;i<=6.5;i+=.5)for(let j=0;j<4.4;j+=.5)n.push([x-15+i,y+j,j<.6||j>3.8||Math.abs(i)>6?C.gold[1]:C.flesh[3]]);for(const i of[-4,-3,-1,0,2,3,4])n.push([x-15+i,y+2,C.wood[0]]);lay(n,1)}
    // two planks over a hole that he does not talk about
    for(const[ax,ay,bx,by]of[[14,-14,26,-18],[15,-18,25,-10]]){const o=[],n=26;for(let i=0;i<=n;i++)for(let j=-1.6;j<=1.6;j+=.45)o.push([ax+(bx-ax)*i/n,ay+(by-ay)*i/n+j,i===3||i===n-3?(Math.abs(j)<.5?C.stone[3]:C.wood[1]):C.wood[j<-.7?3:j<.6?2:1]]);lay(o,1)}
    if(q.crack){const z=[[-27,-20],[-22,-22],[-24,-17],[-18,-17],[-20,-12],[-14,-12]],o=[];for(let i=1;i<z.length;i++)for(let t=0;t<=1;t+=.1)o.push([z[i-1][0]+(z[i][0]-z[i-1][0])*t,z[i-1][1]+(z[i][1]-z[i-1][1])*t,C.ink],[z[i-1][0]+(z[i][0]-z[i-1][0])*t,z[i-1][1]+(z[i][1]-z[i-1][1])*t+1,C.flesh[2]]);lay(o)}
    if((q.op==='L'||q.op==='R')&&q.in<=.5)worm(S);
    return S.done();
  }
  const HL={op:'L',in:1,hx:-13,hy:-7,c1:[0,0],c2:[0,3],bs:0},HR={op:'R',in:1,hx:15,hy:-5,c1:[0,0],c2:[0,3],bs:0},HD={op:'D',in:1,hx:4,hy:8,c1:[0,0],c2:[0,3],bs:0},HT={op:'T',in:0,hx:0,hy:-33,c1:[0,-3],c2:[0,3],bs:0},OUT={op:'L',in:0,hx:-26,hy:-38,c1:[-6,2],c2:[7,4],bs:1};
  const M=MONSTERS.appleworm={draw,w:W0,h:H0,x:X0,g:G0,land:20,gone:66,moves:{
    // an apple falls. A light goes on, and then another. Somebody is at home
    arrive:tween(B0,[[(k,u)=>({...HL,on:0,rise:R(132*(1-u*u)),a:-14+u*14,sq:-5,leaf:-3}),8],[{...HL,on:0,sq:11,leaf:3},2],[{...HL,on:0,sq:-4,y:9,a:4,leaf:-2},3,2],[{...HL,on:0,sq:7,a:2,leaf:2},2,1],[{...HL,on:0,sq:-1,a:-2},3,2],[{...HL,on:0},5,2],[{...HL,on:1},5],[{...HL,hy:-32,hx:-12,eyes:'glint'},6,4],[{...HL,hy:-32,hx:-12,eyes:'calm'},4],[{...OUT,eyes:'glare',mouth:'yell',hx:-30,hy:-42,ba:-34,hat:2,sq:-1},6,3],[{},4,3]]),
    // he is at this window. Now he is at that one. Now he is at the door, and now he is under the roof. It is only the one worm
    idle:tween(B0,[[{hy:-37},5,3],[{eyes:'down',mouth:'line',ba:0,bk:[-6,9]},6,2],[{eyes:'glare',ba:0,bk:[-8,10],hx:-27},6,2],[{...HL,hy:-33},3,3],[{...HL},3,2],[{...HR,a:0,sq:1},1],[{...HR,hy:-30,eyes:'glint'},4,3],[{...HR,hy:-30,eyes:'right'},7],[{...HR,eyes:'right'},3,2],[{...HD,door:0},1],[{...HD,door:1,hy:8},3,3],[{...HD,door:1,hx:-3,hy:-8,eyes:'calm',mouth:'smug',c1:[2,-2]},4,3],[{...HD,door:1,hx:-3,hy:-8,eyes:'glint',mouth:'smug',c1:[2,-2]},5],[{...HD,door:1,hx:5,hy:8},3,2],[{...HD,door:0,hy:8},2,2],
      [{...HT,lid:0},1],[{...HT,lid:12,hy:-46,eyes:'wide',mouth:'o',leaf:2},4,3],[{...HT,lid:13,hy:-47,eyes:'calm',mouth:'line'},6],[{...HT,lid:0,hy:-34},3,2],[{...HL},1],[{...HL,hy:-32},3,3],[{...OUT,mouth:'smug'},4,3]]),
    // three months late! He goes in, the whole house shakes, and the roof comes open
    attack:tween(B0,[[{eyes:'glare',mouth:'yell',hx:-29,hy:-41,ba:-30,hat:2},3,2],[{...HL,sq:2},2,2],[k=>({...HT,on:k%2,sq:5+k,a:k%2?3:-3,leaf:k%2?3:-3}),5],[{op:'T',lid:74,hx:12,hy:-70,c1:[-9,-16],c2:[-6,14],coil:4.5,w:7.6,sq:-4,eyes:'glare',mouth:'yell',bs:1.75,bk:[13,-9],ba:38,hat:2,leaf:-3},4,2],[{op:'T',lid:80,hx:15,hy:-67,c1:[-9,-14],c2:[-6,16],coil:5.4,w:7.8,sq:1,eyes:'glare',mouth:'yell',bs:1.75,bk:[14,-10],ba:48,hat:1,leaf:2},4,3],
      [{op:'T',lid:72,hx:-46,hy:-70,c1:[-8,-32],c2:[26,-8],coil:3,w:7,sq:4,a:-2,eyes:'glare',mouth:'yell',bs:1.75,bk:[-12,-7],ba:-28,hat:5,ht:14,leaf:3},1],[{op:'T',lid:70,hx:-88,hy:-58,c1:[-10,-48],c2:[40,-34],coil:2,w:6.6,sq:5,a:-3,eyes:'glare',mouth:'yell',bs:1.75,bk:[-16,-2],ba:-80,hat:6,ht:20},1],
      [k=>({op:'T',lid:70+(k%2?3:0),hx:-88,hy:-46+(k===1?-2:0),c1:[-12,-52],c2:[42,-42],coil:k%2?3.4:2.2,w:6.6,sq:3,a:-2,eyes:'glare',mouth:'yell',bs:1.75,bk:[-18,3],ba:-90,hat:k<1?4:1,ht:8}),6],[{op:'T',lid:60,hx:-34,hy:-66,c1:[-8,-30],c2:[18,-2],coil:5.5,w:7.4,eyes:'glint',mouth:'smug',bs:1.3,bk:[-9,6],ba:-30,hat:3},3,2],[{op:'T',lid:44,hx:0,hy:-60,c1:[2,-6],c2:[-2,6],coil:3,w:7.8,sq:4,eyes:'glint',mouth:'smug',bs:.9,bk:[-8,8],ba:-14},2,1],[{...HT,hy:-34,lid:0,sq:3},3,2],[{...HL,sq:-1},1],[{...HL,hy:-32,eyes:'glint'},3,3],[{...OUT,mouth:'smug'},3,2],[{},2]]),
    hurt:[[{...B0,dx:5,y:2,a:13,sq:-3,hx:-41,hy:-50,c1:[-10,-6],c2:[10,8],coil:3,eyes:'hurt',mouth:'yell',hat:11,ht:-28,bk:[-8,-12],ba:-70,leaf:-4,crack:1},2],[{...B0,dx:8,a:7,sq:3,hx:-33,hy:-30,c1:[-10,-6],c2:[8,-6],coil:2,eyes:'hurt',mouth:'wavy',hat:4,ht:-16,bk:[-4,12],ba:30,leaf:3,crack:1},4],[{...B0,dx:4,a:-4,sq:1,hx:-28,hy:-35,eyes:'shut',mouth:'wavy',hat:0,ht:-8,crack:1,leaf:-1},3],[{...B0,dx:1,a:1,eyes:'glare',crack:1},2]],
    // there is a crack in the house. He looks at it. He looks at the sword. Nobody is at home
    escape:tween(B0,[[{dx:5,y:2,a:13,sq:-3,hx:-41,hy:-50,c1:[-10,-6],c2:[10,8],coil:3,eyes:'hurt',mouth:'yell',hat:11,ht:-28,bk:[-8,-12],ba:-70,leaf:-4,crack:1},2],[{dx:7,a:7,sq:3,hx:-33,hy:-30,c1:[-10,-6],c2:[8,-6],coil:2,eyes:'hurt',mouth:'wavy',hat:4,ht:-16,bk:[-4,12],ba:30,leaf:3,crack:1},4,2],[{dx:4,a:0,crack:1,hx:-30,hy:-30,c1:[-8,0],c2:[8,-3],eyes:'down',mouth:'o',bs:0},5,3],[{dx:4,crack:1,hx:-27,hy:-40,eyes:'wide',mouth:'wavy',bs:0,hat:3},5,2],[{...HL,dx:4,crack:1,hy:-32,eyes:'wide',mouth:'wavy'},2,2],[{...HL,dx:4,crack:1},2,2],[{...HL,dx:4,crack:1,on:0,sq:2},7],
      [{...HL,dx:0,crack:1,on:0,a:-9,sq:1,leaf:2},4,3],[(k,u)=>({...(k<4?HL:{...OUT,bs:0,hx:0,hy:0,eyes:'hurt',mouth:'yell',coil:2,hat:0}),dx:R(2+124*u**1.6),roll:4+270*u**1.6,on:0,crack:1,y:k%5===2?3:k%5===1||k%5===3?2:0,leaf:-3}),20],[{dx:240,...HL},8]]).map(([q,n])=>{if(!q.roll||q.op!=='L'||q.in)return[q,n];const a=(q.roll)*PI/180,X=-30,Y=-14;return[{...q,hx:X*Math.cos(a)-Y*Math.sin(a),hy:CY+X*Math.sin(a)+Y*Math.cos(a),c1:[-6*Math.cos(a),-6*Math.sin(a)],c2:[5*Math.cos(a),5*Math.sin(a)]},n]}),
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,AP=['#7a1034','#ee4a3c','#fff2c4','#ffffff'],PG=['#c89a5a','#fff2c4','#ffffff','#ffffff'];
    const smoke=(t,X,Y)=>{for(let i=0;i<4;i++){const s=(t+i*7)%28,r=1.4+s*.13,a=X+Math.sin(s*.3+i)*2+s*.35,b=Y-s*.8;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++)if(u*u+v*v<=r*r&&(s<17||fxRand(R(a+u)*3+R(b+v),i)>(s-17)/11))p(a+u,b+v,u+v<-r*.3?'#ffffff':u+v>r*.6?'#b4c8dc':'#e2ecf4')}};
    const page=(s,X,Y,i)=>{if(s<0||s>20)return;const a=X+(fxRand(i,1)-.5)*7*s+Math.sin(s*.5+i)*3,b=Y-(3.2+fxRand(i,2)*2)*s*.7+s*s*.17;if(b>G)return;const f=(s+i)%6,w=f<2?4:f<4?2:3;for(let u=-w;u<=w;u++)for(let v=-3;v<=3;v++)p(a+u,b+v+(f===1?u*.4:f===4?-u*.4:0),Math.abs(u)===w||Math.abs(v)===3?'#b8a884':v%2===0&&Math.abs(u)<w-1?'#8c90c8':'#fffdf0')};
    const seed=(s,X,Y,n)=>{for(let i=0;i<n;i++){const a=X+(fxRand(i,7)-.5)*5*s,b=Y-(2+fxRand(i,8)*2)*s+s*s*.3;if(s<0||s>14||b>G)continue;p(a,b,'#4a2418');p(a,b+1,'#7a4428');p(a+1,b+1,'#4a2418');p(a,b+2,'#4a2418')}};
    if(mv==='arrive'){const s=k-8;if(k<8){for(let i=0;i<5;i++)for(let j=0;j<16;j++)p(x-24+i*12,G-60-132*(1-((k+1)/8)**2)-j-i%2*8,j<8?'#ffffff':'#d8f0f4')}for(const e of[-1,1]){puff(p,s,x+e*22,G,11,FX_C.snow,e+2);puff(p,s-1,x+e*38,G,8,FX_C.snow,e+4)}ring(p,s,x,G+1,14,50,FX_C.snow,.2,8);bits(p,s,x,G-2,22,FX_C.snow,{sp:3.6,up:3.2,seed:3});for(const e of[-1,1])puff(p,k-13,x+e*20,G,6,FX_C.snow,e+7);for(let i=0;i<4;i++){const u=k-9-i*2;if(u>=0&&u<22){const a=x-26+i*17+Math.sin(u*.4+i)*4,b=G-66+u*2.6;if(b<G){p(a,b,C.leaf[2]);p(a+1,b,C.leaf[1]);p(a+2,b-1,C.leaf[2]);p(a+1,b+1,C.leaf[0])}}}glint(p,k-23,x+14,G-34,5);glint(p,k-23,x-13,G-36,5);if(k>30)smoke(k-31,x-4,G-60)}
    if(mv==='idle'){const t=k%M.len;let q=B0,n=t;for(const[a,b]of M.moves.idle){if(n<b){q=a;break}n-=b}smoke(k%28+28,x-4+q.lid*.35,G-60-q.lid*.3);glint(p,t-26,x+12,G-34,4);glint(p,t-49,x-6,G-13,4)}
    if(mv==='attack'){if(k<5)smoke(k,x-4,G-60);if(k>=5&&k<10)for(const e of[-1,1]){puff(p,k-5,x+e*28,G,6,FX_C.snow,k+e);for(let i=0;i<3;i++)for(let j=0;j<3;j++)p(x+e*(33+i*3+j),G-48+i*13+j*(i-1),'#ffffff')}
      star(p,k-10,x-4,G-46,12,FX_C.gold);bits(p,k-10,x,G-46,12,AP,{sp:2.6,up:3,seed:5});glint(p,k-14,x+34,G-80,5);
      if(k>=18&&k<28){const m=M.moves.attack[k]&&M.moves.attack[k][0];let q=B0,n=k;for(const[a,b]of M.moves.attack){if(n<b){q=a;break}n-=b}const s=kept.get(q)||kept.set(q,draw(q)).get(q);for(let b=0;b<H0;b++)for(let a=0;a<X0-40;a++){const c=s[b][a];if(c)p(x-X0+a+R(q.dx),G-G0+b+2,c)}}
      if(k>=18&&k<21)for(let i=0;i<16;i++){const a=-1.9-i*.085-(k-18)*.2,r=50+fxRand(i,k)*4;for(let j=0;j<5-(k-18);j++)p(x-52+Math.cos(a)*(r+j*2)*1.05,G-34+Math.sin(a)*(r+j*2),j<2?'#ffffff':'#c4ccff')}
      star(p,k-20,x-104,G-33,19,FX_C.gold);star(p,k-22,x-104,G-33,11,FX_C.gold,.4);ring(p,k-20,x-104,G+1,8,34,FX_C.snow,.24,8);for(const e of[-1,1])puff(p,k-20,x-104+e*18,G,8,FX_C.snow,e+3);for(let i=0;i<7;i++)page(k-20-i%3,x-104,G-42,i)}
    if(mv==='hurt'||mv==='stun'){star(p,k,x-18,G-24,11,FX_C.gold);bits(p,k,x-20,G-22,14,AP,{sp:3,up:2.8,seed:2});seed(k,x-16,G-26,6);page(k,x-40,G-50,2);page(k-1,x-34,G-46,4)}
    if(mv==='escape'){star(p,k,x-18,G-24,11,FX_C.gold);bits(p,k,x-20,G-22,14,AP,{sp:3,up:2.8,seed:2});seed(k,x-16,G-26,6);for(let i=0;i<5;i++)page(k-i%2,x-38,G-48,i);if(k>=12&&k<17){p(x-13,G-46+(k-12)*2,'#a8e4ff');p(x-13,G-45+(k-12)*2,'#58b4f2')}
      puff(p,k-20,x+2,G-60,6);for(let s=31;s<46;s++){const u=(s-31)/19,X=x+2+124*u**1.6;puff(p,k-s,X-12,G,5+u*4,FX_C.snow,s)}if(k>33)seed(k-34,x+20,G-30,5)}
  }},kept=new Map();
  M.len=M.moves.idle.reduce((a,q)=>a+q[1],0);
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
