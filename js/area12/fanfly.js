'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Fan butterfly: two dancing fans, purple with gold leaf and plum blossom, that liked the dance so much they did not stop. Open, she is the most
// beautiful thing in the scroll, and knows it. Shut, she is a stick. She forgets this about once a minute.
{
  const C={pur:['#35104f','#66238f','#9a44c6','#cf86f0'],gold:['#8f5410','#d99a2a','#ffd257','#fff4b8'],lac:['#1c0b1c','#3e1530','#7a2440','#d0586a'],face:['#c99a86','#f0cdb4','#fff1de','#ffffff'],red:['#8c1534','#d42c48','#ff6a72','#ffb4ac'],ink:'#1a0c26',plum:['#ff8fb4','#ffe4ee','#ffffff']};
  const W=140,H=116,CX=70,GR=86,PY=GR-24,R=36,R0=13,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  // what is painted on the paper: blossoms at [degrees from the inner edge, how far out, size]
  const PLUM=[[24,27,4.2],[47,21,3.2],[62,29.5,4.6],[88,23,3.6],[97,31,2.8],[38,32.5,2]];
  // one fan. el: how far it leans from straight up, sp: how wide it is open, s: -1 left wing, 1 right wing
  function fan(S,x,y,el,sp,s){const dir=90-s*el,o=[],N=9,open=cl(sp/108);
    for(let j=-R-2;j<=R+2;j++)for(let i=-R-2;i<=R+2;i++){const r=Math.hypot(i,j);if(r>R+1||r<2)continue;let d=Math.atan2(-j,i)/D-dir;d=((d+540)%360)-180;const hw=Math.max(sp/2,2.7/r/D);if(Math.abs(d)>hw)continue;
      const u=.5-s*d/(2*hw),q=u*N,f=q-Math.floor(q),odd=Math.floor(q)&1,edge=Math.min(u,1-u)*2*hw*D*r; // edge: pixels to the nearer side
      if(edge<(sp<12?1.5:1.8)){o.push([x+i,y+j,r>R-3?C.gold[2]:edge<.8?C.lac[3]:C.lac[1]]);continue}
      if(sp<12){o.push([x+i,y+j,r>R-3?C.gold[2]:r<R0?C.lac[2]:(Z(r)%3?C.gold[1]:C.gold[2])]);continue}
      if(r>R-(odd?1.2:0))continue;
      if(r<R0){if(f>.28&&f<.74)o.push([x+i,y+j,f<.46?C.gold[2]:C.gold[0]]);continue}
      const A=u*108,lit=odd?0:1;let c;
      if(r>R-3.4)c=C.gold[lit?3:2];else if(r<R0+1.5)c=C.gold[lit?2:1];
      else{const cloud=R0+6+Math.sin(A*.11+s)*2.6+Math.sin(A*.05)*2;c=r<cloud-1.4?C.gold[lit?2:1]:r<cloud?C.gold[lit?3:2]:C.pur[r>29?(lit?2:1):(lit?3:2)];if(r>=cloud&&fxRand(Z(A/3)+9,Z(r))>.95)c=C.gold[2];
        for(const[a,b,w]of PLUM){const dx=(A-a)*D*r,dy=r-b,e=Math.hypot(dx,dy);if(e<w*(.78+.22*Math.cos(Math.atan2(dy,dx)*5))){c=e<w*.3?C.gold[2]:e<w*.55?C.plum[0]:C.plum[lit?2:1];break}}}
      if(f<.1&&open>.3)c=c===C.pur[2]||c===C.pur[1]?C.pur[0]:c;o.push([x+i,y+j,c])}
    S.part(o,1)}
  const EYE={open:['.kk','kkk','kwk','kkk','.k.'],shut:['...','...','k.k','.k.','...'],happy:['...','.k.','k.k','...','...'],wide:['kkk','kwk','kww','kwk','kkk'],side:['kkk','wkk','wkk','kk.','...'],sly:['...','kkk','kwk','.k.','...'],dizzy:['k.k','.k.','k.k','...','...'],mad:['k..','kk.','kwk','.kk','...']};
  function draw(p){const{L=[56,108],Q=[56,108],tilt=0,sx=1,face='sly',mouth='smile',blush=0,front=0,ab=0,ant=0,hx=0,hy=0,tas=0,legs=0,plant=0}=p,S=pxSheet(W,H),X=CX,Y=PY,cord=(s)=>{const a=[X+s*4,Y+6],b=[X+s*(11+legs)+tas*2.4,Y+15-Math.abs(tas)],c=[X+s*13+tas*5,Y+20-Math.abs(tas)*1.4];if(plant){c[1]=Y+17;b[1]=Y+12}S.limb(a,b,1.3,1.3,[C.red[1],C.red[1],C.red[1],C.red[2]],0).limb(b,c,1.3,1.3,[C.red[1],C.red[1],C.red[1],C.red[2]],0);S.blob([[c[0],c[1],1.7,1.5,C.gold]],0);const q=[];for(let i=-1;i<=1;i++)for(let j=0;j<9-Math.abs(i);j++)q.push(plant?[c[0]+s*(2+j*.8),c[1]+i+(j>5?1:0),C.red[i<0?2:1]]:[c[0]+i*(.7+j*.07)+tas*j*.35,c[1]+2+j,C.red[i<0?2:i?0:1]]);S.part(q,0)};
    cord(1);cord(-1);fan(S,X+2.5,Y,Q[0],Q[1],1);if(!front)fan(S,X-2.5,Y,L[0],L[1],-1);
    // body: black and red lacquer with gold rings, as the box that the fans came in
    const T=[X+ab,Y+20];for(let i=0;i<=10;i++){const u=i/10;S.blob([[lerp(X,T[0],u*u),lerp(Y+4,T[1],u),4.6*(1-u*.58),2.6,i%3===2?C.gold:C.lac]],0)}
    for(const s of[-1,1])for(let i=0;i<2;i++)S.limb([X+s*3,Y+6+i*3],[X+s*(7+i),Y+11+i*4+legs],1.6,1.4,[C.ink,C.ink,C.ink,C.lac[2]],0);
    S.blob([[X,Y+3,6,5.4,C.lac],[X,Y+1,7,3.2,[C.red[0],C.red[1],C.red[1],C.red[2]],3]],1);S.blob([[X,Y+6,2,2,C.gold]],1);
    // the head: a powdered face, hair in a knot, and two feelers that are really hairpins
    const hX=X-1.5+hx,hY=Y-7+hy;for(const s of[-1,1]){let P=null;for(let i=0;i<=8;i++){const u=i/8,q=[hX+s*(2.5+u*9+Math.sin(u*3)*2),hY-7-Math.sin(u*2.2)*9-ant*u*3];if(P)S.limb(P,q,1.6,1.4,[C.ink,C.ink,C.lac[1],C.lac[2]],0);P=q}S.blob([[P[0],P[1],2.2,2.2,C.gold]],1);S.part([[P[0],P[1]+3,C.red[2]],[P[0],P[1]+4,C.red[1]],[P[0]+1,P[1]+4,C.red[2]],[P[0]-1,P[1]+4,C.red[2]]],0)}
    const hair=['#160a24','#2c1644','#57307c','#a070c8'];S.blob([[hX+2,hY-9,4.4,3.8,hair]],1);S.blob([[hX+.8,hY-1,9.2,8.6,hair]],1);S.blob([[hX-1,hY+1,7.8,7,C.face]],0);
    S.part([[-8,-3],[-7,-4],[-6,-5],[-5,-5],[-4,-5],[-3,-6],[-2,-6],[-1,-5],[0,-5],[1,-5],[2,-5],[3,-4],[4,-4],[5,-3],[-6,-4],[-5,-4],[-3,-5],[-2,-5],[4,-3],[5,-2],[-7,-3]].map(([a,b])=>[hX+a,hY+b,hair[1]]),0);S.part([[hX+5,hY-6,C.plum[2]],[hX+6,hY-6,C.plum[1]],[hX+5,hY-5,C.plum[0]],[hX+6,hY-5,C.plum[2]],[hX+7,hY-6,C.plum[2]],[hX+6,hY-7,C.plum[2]],[hX+6,hY-4,C.plum[1]]],0);
    const k={k:C.ink,w:'#ffffff'},E=EYE[face];S.map(E,k,Z(hX)-7,Z(hY)-2);S.map(face==='mad'?E.map(r=>[...r].reverse().join('')):E,k,Z(hX)+1,Z(hY)-2);S.part([[hX-8,hY-2,C.red[1]],[hX+4,hY-2,C.red[1]]],0);
    const M={smile:['r.r','.r.'],o:['rr','rr'],line:['rr.'],yell:['rrr','rmr','rrr'],grin:['r..r','.rr.']}[mouth];S.map(M,{r:C.red[1],m:C.red[0]},Z(hX)-3,Z(hY)+4);
    if(blush)S.part([[hX-8,hY+3,'#ff9a9a'],[hX-7,hY+3,'#ff9a9a'],[hX+3,hY+3,'#ff9a9a'],[hX+4,hY+3,'#ff9a9a'],[hX+5,hY+3,'#ff9a9a'],[hX-7,hY+4,'#ffb8b0'],[hX+4,hY+4,'#ffb8b0']],0);
    if(front)fan(S,X-1,Y+4,L[0],L[1],-1);
    if(plant)for(let j=GR-4;j<H;j++)S.g[j].fill(null);
    if(Math.abs(tilt)<.5&&sx>.99)return S.done();
    // turned about her middle, or whirling round (sx: how much of her width can be seen, below 0 from behind)
    const T2=pxSheet(W,H),r=-tilt*D,c=Math.cos(r),s=Math.sin(r),k2=Math.abs(sx)<.12?.12*(sx<0?-1:1):sx;for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const a=(i-X)/k2,b=j-Y,q=S.g[Z(Y+a*s+b*c)],v=q&&q[Z(X+a*c-b*s)];if(v)T2.g[j][i]=v}return T2.done()}
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const UP=22,B0={dx:0,rise:UP,L:[56,108],Q:[56,108],tilt:0,sx:1,face:'sly',mouth:'smile',blush:0,front:0,ab:3,ant:0,hx:0,hy:0,tas:0,legs:0,plant:0},SNAP='face mouth blush front plant'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='soft'?v*v*(3-2*v):how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);o.rise=Z(o.rise);last=o;out.push([o,1])}}return out};
  const SHUT=[.5,0],HALF=[34,56],WIDE=[62,122],LOW=[96,136],LAND=22,both=q=>({L:q,Q:q});
  // the flutter: wings go down and she goes up. n ticks to a beat
  const beat=(k,n,amp=1)=>{const a=k/n*TAU,w=[56-Math.sin(a)*11*amp,108-Math.sin(a)*22*amp];return{L:w,Q:w,rise:UP+Math.cos(a)*-3*amp+3*amp,tas:Math.sin(a-1)*.8,ab:3+Math.sin(a-.8)*1.5,ant:Math.sin(a-.6)}};
  const M=MONSTERS.fanfly={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:74,moves:{
    // somebody has dropped a stick. It stands in the snow... and looks at you
    arrive:track([[(k,u)=>({...both(SHUT),rise:96*(1-u*u),dx:14-u*14,tilt:540-540*u,face:'shut',mouth:'line'}),11],[{...both(SHUT),rise:-5,plant:1,face:'shut',mouth:'line',legs:-2},7],[{...both(SHUT),rise:-5,plant:1,face:'open',mouth:'line'},4],[{...both(SHUT),rise:-5,plant:1,face:'side',mouth:'line'},4],[{L:[60,112],Q:SHUT,rise:-5,plant:1,face:'side',mouth:'smile',tilt:-4},5,3],[{L:[60,112],Q:[60,112],rise:-5,plant:1,face:'happy'},5,3],[{...both(HALF),rise:-3,face:'happy',tas:.5},3,3],[{...both(WIDE),rise:UP+6,face:'happy',tas:-1},5,4],[{},5,5,'soft']]),
    // so beautiful, so beautiful, so beau- click
    idle:track([[k=>({...beat(k,16),face:k===10||k===11?'shut':'sly'}),32],[k=>({...beat(k,16),hx:-1.5,hy:-.5,face:'happy'}),8],[k=>({...both([[50,94],[43,78],[35,61],[27,44],[18,28],[9,13]][k]),rise:UP+3,face:k<4?'happy':'open'}),6],[{...both(SHUT),rise:UP+4,face:'open',mouth:'line'},4],[{...both(SHUT),rise:UP+4,face:'wide',mouth:'o',ant:2},4],[(k,u)=>({...both(SHUT),rise:UP+4-u*u*(UP+5),face:'wide',mouth:'yell',ant:3+u*2,tas:-2,legs:-3}),6],
      [k=>({...both([[8,12],[17,28],[26,44],[35,60],[43,76],[49,90],[53,100]][k]),rise:k*.5,face:'wide',mouth:'yell'}),7],[k=>({...beat(k,16,1),rise:3+k*1.5,face:'mad',mouth:'line'}),14],[{L:[34,92],Q:[56,108],face:'side',mouth:'line',blush:1,rise:UP+2},5,5,'soft'],[{L:[6,84],Q:[56,108],face:'side',mouth:'line',blush:1,front:1,rise:UP+2},5,5,'soft'],[k=>({L:[4,82],Q:[56+Math.sin(k*.5)*3,108],blush:1,front:1,face:'shut',mouth:'line',rise:UP+1+Math.sin(k*.5)}),9,2,'soft'],[{L:[26,76],Q:[56,108],face:'side',mouth:'line',blush:1,front:1},6,4,'soft'],[{face:'side',blush:1},5,5,'soft'],[{},4,2,'soft']]),
    // both fans over her head, shut, click. Quiet. And then one great sweep
    attack:track([[{...both(WIDE),rise:UP-6,face:'mad',mouth:'line'},3,2],[{...both(SHUT),rise:UP+4,dx:8,tilt:16,face:'mad',mouth:'line',ab:-3,tas:1.5},4,3],[k=>({...both(SHUT),rise:UP+4,dx:9+(k%2),tilt:19+(k%2)*2,face:'mad',mouth:'line',ab:-4}),8],[{...both([50,90]),rise:UP+2,dx:-8,tilt:2,face:'mad',mouth:'yell'},1],[{...both(LOW),rise:UP-4,dx:-26,tilt:-16,face:'mad',mouth:'yell',ab:9,tas:-2,ant:-2},1],[k=>({...both([100-k,140]),rise:UP-5,dx:-28+k*.6,tilt:-17,face:'mad',mouth:'yell',ab:10-k*.4,tas:-2.4+k*.2}),9],[{...both([70,118]),rise:UP+3,dx:-16,tilt:6,face:'happy'},3,3],[k=>({...beat(k+4,12,1.2),dx:-16+(k+1)*1.6,face:'happy'}),10],[{face:'happy'},4,4,'soft']]),
    hurt:track([[{L:SHUT,Q:[80,120],dx:7,tilt:34,rise:UP-2,face:'dizzy',mouth:'yell',ab:9,tas:2},2],[{L:SHUT,Q:HALF,dx:12,tilt:62,rise:UP-9,face:'dizzy',mouth:'yell',ab:9,tas:2},3,2],[{L:HALF,Q:[60,110],dx:9,tilt:14,rise:UP-10,face:'wide',mouth:'o'},3,2],[{...both(WIDE),dx:3,tilt:-6,rise:UP+3,face:'mad',mouth:'line'},3,2],[{face:'mad',dx:1,mouth:'line'},2,2]]),
    // one fan will not open. With one wing you can only go round. Round is also a way
    escape:track([[{L:SHUT,Q:[80,120],dx:7,tilt:34,rise:UP-2,face:'dizzy',mouth:'yell',ab:9,tas:2},3],[{...both(SHUT),dx:12,tilt:100,rise:UP-4,face:'dizzy',mouth:'yell',tas:2},3,2],[(k,u)=>({...both(SHUT),dx:12+u*2,tilt:100+u*260,rise:(UP-4)*(1-u*u)-5*u,face:'dizzy',mouth:'yell'}),6],[{...both(SHUT),dx:14,rise:-6,plant:1,face:'shut',mouth:'line'},8],[{...both(SHUT),dx:14,rise:-6,plant:1,face:'wide',mouth:'o'},4],[{L:[62,116],Q:SHUT,dx:14,rise:-5,plant:1,face:'open'},5,3],[k=>({L:[62,116],Q:[5+(k%3===1?9:0),k%3===1?13:0],dx:14+(k%3===1?1:0),rise:-5,plant:1,face:k%3===1?'mad':'side',mouth:'line'}),11],[{L:[62,116],Q:SHUT,dx:14,rise:-5,plant:1,face:'side',mouth:'line'},4],[{L:[38,64],Q:SHUT,dx:14,rise:-6,plant:1,face:'mad',mouth:'line'},3,2],
      [(k,u)=>({L:[84,124],Q:SHUT,dx:14+u*u*22,rise:-4+u*30,sx:Math.cos((k+1)*(k+1)*.09),face:'wide',mouth:'yell',tas:1.5}),9],[(k,u)=>({L:[86,124],Q:SHUT,dx:36+u*u*105,rise:26+u*34,sx:Math.cos(7.3+(k+1)*1.35),tilt:u*14,face:'dizzy',mouth:'grin',tas:2}),14],[{dx:200},3]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,ring,glint,FX_C}=T,g=C.gold,WH=['#ffffff','#e4f2ff','#8fb0d8'];
      // gold leaf: small squares that show now the bright side, now the thin side
      const leaf=(X,Y,a,c=g)=>{const q=Math.abs(Math.sin(a));if(q>.66){p(X,Y,c[2]);p(X+1,Y,c[3]);p(X,Y+1,c[1]);p(X+1,Y+1,c[2])}else if(q>.3){p(X,Y,c[3]);p(X+1,Y+1,c[1])}else p(X,Y,c[1])};
      const petal=(X,Y,a)=>{p(X,Y,C.plum[2]);p(X+(Math.sin(a)>0?1:-1),Y,C.plum[1]);p(X,Y+1,C.plum[0])};
      const click=(t,X,Y)=>{if(t<0||t>4)return;for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.55;for(let d=0;d<4;d++)p(X+Math.cos(a)*(5+t*2.4+d),Y+Math.sin(a)*(5+t*2.4+d),d<2?'#ffffff':g[2])}};
      const dust=(t,X,Y,n,s)=>{if(t<0||t>24)return;for(let i=0;i<n;i++){const l=12+fxRand(i,s)*12;if(t>l)continue;const a=fxRand(i,s+1)*TAU,v=1+fxRand(i,s+2)*2;leaf(X+Math.cos(a)*v*Math.min(t,7)*1.6+Math.sin(t*.4+i)*2,Y+Math.sin(a)*v*Math.min(t,7)+t*t*.045,t*.6+i)}};
      // wind, as it is drawn in old prints: a long line that ends in a curl. hd: where its head is, ln: how long
      const wind=(hd,Y,ln,s,w,off)=>{const o=[];for(let i=0;i<=ln;i++){const u=i/ln;if(u<off||hd+i>x-44+(G-Y)*.1)continue;o.push([hd+i,Y+Math.sin(u*3.4+s)*4*u,w*(1-u)**.6])}for(let a=0;a<TAU*1.35;a+=.12){const r=8*(1-a/(TAU*1.5));if(a/(TAU*1.35)>1-off*1.2)break;o.push([hd-Math.sin(a)*r,Y-8+Math.cos(a)*r+(1-r/8)*0,w*(1-a/12)])}for(const[X,Y1,q]of o)for(let d=-q-1;d<=q+1;d++){p(X,Y1+d,d>q?WH[2]:d<-q?WH[2]:0||WH[d>q*.3?1:0])}};
      if(mv==='arrive'){if(k<11)for(let i=0;i<4;i++)leaf(x+10-i*3+Math.sin(k+i*2)*8,G-24-96*(1-((k-i)/11)**2)-8,k+i);puff(p,k-11,x-3,G,8);puff(p,k-11,x+8,G,6,FX_C.snow,3);if(k>=12&&k<44)for(let i=-7;i<=7;i++)for(let j=0;j<=2-Math.abs(i)*.3;j++)p(x+i,G+1-j,j?'#ffffff':'#f4e3c0');click(k-27,x-20,G-50);dust(k-27,x-24,G-38,12,3);click(k-32,x+20,G-50);dust(k-32,x+24,G-38,12,8);puff(p,k-39,x-8,G,7);puff(p,k-39,x+10,G,7,FX_C.snow,5);dust(k-40,x,G-44,18,12);glint(p,k-44,x-22,G-66,4,FX_C.gold)}
      if(mv==='idle'){const n=M.moves.idle.length,t=k%n;for(let i=0;i<3;i++){const u=(t*1+i*11)%33;if(t<43&&u<26)leaf(x-26+i*24+Math.sin(u*.25+i)*4,G-46+u*1.7,u*.5+i)}click(t-46,x,G-88);if(t>=50&&t<54)for(let i=0;i<3;i++)for(let d=0;d<4;d++)p(x+(i-1)*(8+d*1.4),G-92-d*(i===1?1:.6),C.ink);if(t>=54&&t<60)for(let i=0;i<4;i++)for(let d=0;d<9;d++)p(x-9+i*6,G-84+(t-54)**2*.7-d-i%2*5,d<4?'#ffffff':'#d8c9a4');puff(p,t-60,x-10,G,6);puff(p,t-60,x+10,G,6,FX_C.snow,2);dust(t-61,x,G-34,14,5);glint(p,t-34,x-24,G-64,4,FX_C.gold)}
      if(mv==='attack'){click(k-6,x+16,G-86);if(k>=7&&k<15){for(let i=0;i<10;i++){const u=((k-7)*.13+i*.1)%1,a=i*2.4;leaf(x+16+Math.cos(a)*(1-u)*34,G-70+Math.sin(a)*(1-u)*26,k+i)}glint(p,k-9,x+17,G-82,7,FX_C.gold)}
        const t=k-15;if(t>=0&&t<22){for(let i=0;i<6;i++){const d=t-i*.7;if(d<0)continue;const hd=x-34-d*13-fxRand(i,2)*8,Y=G-10-i*10.5+Math.sin(d*.3+i)*2,off=cl((d-9)/8);if(off<1)wind(Math.max(hd,hx+4-i*4+fxRand(i,4)*18),Y,46+fxRand(i,3)*20,i,2.1,off)}
          for(let i=0;i<46;i++){const d=t-fxRand(i,5)*6;if(d<0||d>15)continue;const v=9+fxRand(i,6)*7,X=x-24-d*v,Y=G-6-fxRand(i,7)*66+Math.sin(d*.6+i)*5;if(i%3)leaf(X,Y,d*.8+i);else petal(X,Y,d+i)}
          for(let i=0;i<14;i++){const d=t-1-fxRand(i,8)*5;if(d<0||d>11)continue;const X=x-30-d*11-i*3;for(let q=0;q<6;q++)p(X+q,G+1+(i%4)-(q<2?1:0),q<3?'#ffffff':'#e6eefb')}}
        star(p,k-LAND,hx+44,G-28,15,[g[1],g[2],g[3],'#ffffff']);puff(p,k-LAND,hx+30,G,9);puff(p,k-LAND-2,hx+14,G,8,FX_C.snow,4);dust(k-LAND,hx+36,G-32,18,14);if(k>=17&&k<26)for(let i=0;i<4;i++)puff(p,k-17-i,x-30-i*18,G,6,FX_C.snow,i)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<20){dust(k,x+4,G-44,20,6);click(k-1,x-6,G-74);if(mv==='escape'){puff(p,k-12,x+8,G,8);puff(p,k-12,x+20,G,7,FX_C.snow,3)}}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;petal(x+8+Math.cos(a)*17,G-62+Math.sin(a)*4,a);petal(x+9+Math.cos(a)*17,G-61+Math.sin(a)*4,a+2)}
      if(mv==='escape'){if(k>=12&&k<47)for(let i=-7;i<=7;i++)for(let j=0;j<=2-Math.abs(i)*.3;j++)p(x+14+i,G+1-j,j?'#ffffff':'#f4e3c0');click(k-25,x-8,G-50);dust(k-25,x-8,G-38,10,3);for(const t of[31,34,37,40])if(k>=t&&k<t+2)for(let i=0;i<3;i++)for(let d=0;d<3;d++)p(x+20+i*4+d,G-54+i*5-d,C.ink);
        const t=k-47;puff(p,t,x+4,G,8);puff(p,t,x+24,G,8,FX_C.snow,3);if(t>=0&&t<22){const X=x+14+(t<9?(t/9)**2*22:22+((t-9)/14)**2*105),Y=G-20-(t<9?t*3.3:30+(t-9)*2.4);for(let r=0;r<2;r++)for(let a=0;a<TAU;a+=.09){const u=(a/TAU+t*.31+r*.5)%1;if(u>.42)continue;const w=26+r*9;p(X+Math.cos(a)*w,Y+4+r*9+Math.sin(a)*w*.22,u<.2?'#ffffff':'#cfe0f4')}}for(let i=0;i<4;i++)dust(t-i*4,x+16+i*i*9,G-26-i*13,9,20+i)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...B0,L:HALF,Q:[60,110],dx:8,tilt:14,rise:UP-10,face:'dizzy',mouth:'o'},18],...h.slice(5)];
}
if(typeof module!=='undefined')module.exports={};
