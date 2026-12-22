'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Lord Salamander: he got into this bath three hundred years ago and has not seen a reason to get out. There is moss on his back,
// and somebody has put a garden on the moss. He does everything very slowly, except for the things he does very fast.
{
  const C={skin:['#3b2a40','#6f5760','#a58c74','#d9c394'],spot:['#281a30','#45313f','#665055','#8d766c'],belly:['#92647c','#d3a199','#f3d3b6','#fff4de'],moss:['#1f4a40','#3b7a48','#72ad50','#c2e07c'],rock:['#2d2a50','#56568a','#8b90be','#c6ceea'],snow:['#a9afdc','#d4d9f4','#f3f5ff','#ffffff'],
    water:['#3a74ac','#5cacca','#9adfe2','#effdf6'],stone:['#424164','#71739a','#a7accb','#dfe3f2'],gold:['#8a5218','#d2902a','#ffcb4a','#fff3b0'],wood:['#5c3328','#9a5e3a','#cf9456','#f6cd8c'],pink:['#94284e','#e0587a','#ff98a0','#ffdacc'],towel:['#a9b0d8','#dbe1f4','#f8faff','#ffffff'],blue:['#23407e','#3f74c4','#7fb4ec','#cfe8ff'],
    maw:['#1c0818','#4a1230','#8a2444','#c24a60'],tongue:['#a83058','#e85f80','#ff94a0','#ffc8c0'],ink:'#140c1e'};
  const X0=140,K=[C.ink,C.ink,C.ink,C.ink],lerp=(a,b,u)=>a+(b-a)*u,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=u=>u*u*(3-2*u);
  const WATER=78; // the top of the bath
  const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),warm={},blush=(R,h)=>{const n=Math.round(clamp(h)*8);if(!n)return R;const key=R[0]+R[3]+n;return warm[key]||(warm[key]=R.map((c,i)=>{const a=hex(c),b=hex(C.pink[i]);return'#'+a.map((v,j)=>Math.round(v+(b[j]-v)*n/8).toString(16).padStart(2,'0')).join('')}))};
  const tone=(nx,ny)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-nx*nx-ny*ny));return l>.8?3:l>.3?2:l>-.12?1:0};
  const SPOTS=Array.from({length:30},(_,i)=>[fxRand(i,41)*2-1,fxRand(i,42),.05+fxRand(i,43)*.1,.05+fxRand(i,44)*.1]);
  const SPOTTED=new Uint8Array(96*64);for(let j=0;j<64;j++)for(let i=0;i<96;i++)for(const[a,b,r,q]of SPOTS){const x=(i/47.5-1-a)/r,y=(j/63-b)/q;if(x*x+y*y<1+.35*Math.sin(x*5+y*3))SPOTTED[j*96+i]=1}
  const isSpot=(u,v)=>SPOTTED[Math.max(0,Math.min(63,Math.round(v*63)))*96+Math.max(0,Math.min(95,Math.round((u+1)*47.5)))];
  // big areas are painted straight on, with one dark line round them
  const MARK=new Uint8Array(200*112),plot=(S,o)=>{const g=S.g,on=[];for(const[x,y,c]of o){const X=Math.round(x),Y=Math.round(y);if(X>0&&Y>0&&X<199&&Y<111&&c){g[Y][X]=c;const k=Y*200+X;if(!MARK[k]){MARK[k]=1;on.push(k)}}}for(const k of on)for(const e of[1,-1,200,-200]){const m=k+e;if(MARK[m])continue;const y=m/200|0,x=m%200;if(g[y][x])g[y][x]='#231829'}for(const k of on)MARK[k]=0;return S};
  const stamp=(put,U,x,y,a,mx,my)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a)),R=Math.ceil(Math.hypot(U.W,U.H)/2);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const q=U.g[Math.round(my+j*c-i*s)]?.[Math.round(mx+i*c+j*s)];if(q)put(x+i,y+j,q)}};
  const EYES={on:['llll','lkkl','.kwk','.kk.'],half:['llll','llll','.kkw','....'],shut:['....','l..l','.ll.','....'],wide:['.ww.','wwww','wkkw','wkkw','.ww.'],happy:['....','.ll.','l..l','....'],hurt:['l..l','.ll.','.ll.','l..l'],up:['.kw.','wkkw','wwww','.ww.'],look:['llll','wwll','kwww','.ww.'],swirl:['.lll.','l...l','l.l.l','l..l.','.l...'],angry:['ll..','klll','kwkk','.kk.']};
  // the garden on his back
  const lantern=(T,x,y,glow)=>{const box=(a,b,c,d,R,sep)=>pxPoly(T,[[x+a,y+b],[x+c,y+b],[x+c,y+d],[x+a,y+d]],u=>R[u<x+a+(c-a)*.35?3:u<x+a+(c-a)*.7?2:1],sep);box(-6,-3,6,0,C.stone,1);box(-2,-9,2,-3,C.stone,1);box(-5,-11,5,-9,C.stone,1);box(-4,-17,4,-11,C.stone,1);box(-2,-16,2,-12,glow?[C.gold[1],C.gold[2],C.gold[3],C.gold[3]]:C.rock,0);pxPoly(T,[[x-8,y-17],[x-4,y-21],[x+4,y-21],[x+8,y-17]],u=>C.stone[u<x-2?3:u<x+3?2:1],1);T.blob([[x,y-21.5,6,2.4,C.snow]],1).blob([[x,y-24,2,2,C.stone]],1)};
  const pine=(T,x,y,w)=>{T.limb([x,y+1],[x-2,y-6],3,2.4,C.wood,1).limb([x-2,y-6],[x+3,y-11],2.4,2,C.wood,1);T.blob([[x-6+w*.4,y-8,6,3.4,C.moss]],1).blob([[x+5+w*.7,y-12,6.4,3.8,C.moss]],1).blob([[x-1+w,y-17,5,3.4,C.moss]],1);T.blob([[x-2+w,y-19.6,3.2,1.4,C.snow]],0).blob([[x+4+w*.7,y-15,3.4,1.2,C.snow]],0)};
  const TOWEL=(()=>{const U=pxSheet(26,16),b=(l,t,r,o)=>pxPoly(U,[[l,t],[r,t],[r,o],[l,o]],(u,v)=>C.towel[v<t+1.4?3:u<r-4?2:1],1);b(2,7,23,12);b(3,3,22,7);for(let v=3;v<12;v++)U.part([[18,v,C.blue[2]],[19,v,C.blue[1]],[6,v,C.blue[2]]]);const g=U.done();return{g,W:26,H:16}})();
  const towelAt=(T,x,y,a)=>{const o=[];stamp((X,Y,c)=>o.push([X,Y,c]),TOWEL,x,y-4,a,12.5,8);plot(T,o)};
  // a thick tail like an oar, with a ruffled edge
  const NEAR=new Float32Array(200*112).fill(9);
  const tailPts=p=>{const[L,a,c,w]=p.tail,n=14,o=[];let x=X0+lerp(48,42,clamp((p.tail[0]-40)/60))+p.hx*.4,y=90+p.sink*.3;for(let j=0;j<=n;j++){const q=j/n;o.push([x,y,(6+Math.sin(Math.pow(q,1.5)*2.75)*8.5)*w*(j===n?.5:1),q]);const g=rad(a+c*q+Math.sin(p.ph*.157+q*3)*5*q);x+=Math.cos(g)*L/n;y+=Math.sin(g)*L/n}return o};
  const drawTail=(S,p)=>{const P=tailPts(p),n=P.length,g=S.g,on=[],R=blush(C.skin,p.hot),D=blush(C.spot,p.hot*.8),B=blush(C.belly,p.hot);
    for(let j=0;j<n-1;j++){const[ax,ay,ar,aq]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,ll=Math.sqrt(l2),w=Math.max(ar,br)+2;for(let y=Math.max(1,Math.floor(Math.min(ay,by)-w)),y1=Math.min(95,Math.max(ay,by)+w);y<=y1;y++)for(let x=Math.max(1,Math.floor(Math.min(ax,bx)-w)),x1=Math.min(198,Math.max(ax,bx)+w);x<=x1;x++){
      const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,q=aq+t/(n-1),r=ar+(br-ar)*t+Math.sin(q*34+p.ph*.3)*1.1,d=(ex*ex+ey*ey)/(r*r);if(d>1)continue;const k=y*200+x;if(NEAR[k]<=d)continue;if(NEAR[k]===9)on.push(k);NEAR[k]=d;const v=(ex*-dy+ey*dx)/ll/r,T=tone(ex/r*.9,ey/r*.9),fin=Math.abs(v)>.72&&q>.3;g[y][x]=fin?B[Math.max(0,T-(Math.floor(q*34)%2))]:(isSpot(v,q*1.2%1)?D:R)[T]}}
    for(const k of on)for(const e of[1,-1,200,-200]){const m=k+e;if(NEAR[m]!==9)continue;const y=m/200|0,x=m%200;if(g[y]&&g[y][x])g[y][x]='#231829'}for(const k of on)NEAR[k]=9};
  // ---- the bath: a ring of rocks with snow on them, and water the colour of milk and sky
  const ROCKS=[[-52,7,8],[-39,9,6],[-22,9,5],[-5,10,5.4],[13,10,5],[31,10,5.6],[48,10,7],[62,9,8]],BACK=[[-47,8,8],[56,9,10],[45,7,7],[-40,6,6]];
  const rock=(S,x,y,rx,ry,s,i)=>{if(s<=0)return;S.blob([[x,y+(1-s)*10,rx,ry*s,C.rock],[x-rx*.3,y-ry*.2+(1-s)*10,rx*.6,ry*.7*s,C.rock,1]],1);S.blob([[x-1,y-ry*.72*s+(1-s)*10,rx*.78,2.6*s,C.snow],[x+rx*.3,y-ry*.55*s+(1-s)*10,rx*.42,2.2*s,C.snow]],0)};
  const pop=(P,i)=>{const u=clamp(P*1.9-i*.1);return u<1?u*(1+.35*Math.sin(u*3.14)):1};
  const inPool=(x,y,P)=>{const u=(x-X0-6)/(59*Math.min(1,P*1.15)),v=(y-84)/(12.5*Math.min(1,P*1.1));return u*u+v*v<1};
  const waterCol=(x,y,ph,wl)=>{const w=Math.sin(x*.21+y*.9+ph*.157)+Math.sin(x*.07-y*1.7-ph*.0785*2);return C.water[w>1.45?3:w>.2?2:y>86?1:w<-1.2?1:2]};
  function salamander(p){
    const{hx,hy,sink,sc,gape,tilt,eyes,brow,tw,towel,tongue,cheek,tfront,hl,hr,wl,pool,hot,over,body,gone,ph}=p,S=bossSheet();if(gone)return S.done();
    const skin=blush(C.skin,hot),spot=blush(C.spot,hot*.8),bel=blush(C.belly,hot),g=S.g,lv=WATER+wl*11;
    BACK.forEach(([x,rx,ry],i)=>rock(S,X0+6+x,78,rx,ry,pop(pool,i+3),i));
    for(let y=72;y<95;y++)for(let x=80;x<199;x++)if(inPool(x,y,pool))if(y>=lv-6)g[y][x]=waterCol(x,y,ph,wl);else if(y>77)g[y][x]=C.rock[(x*3+y*5)%11<2?1:0];
    if(body&&!over){
      const cx=X0+hx,cy=61+hy+sink,W=(40+cheek*5)*sc;
      // back and garden
      {const bx=X0+27+hx*.5,by=63+hy*.45+sink,rx=36,ry=34,o=[];for(let y=by-ry;y<=by+ry;y++)for(let x=bx-rx;x<=bx+rx;x++){const u=(x-bx)/rx,v=(y-by)/ry,d=u*u+v*v;if(d>1)continue;const T=tone(u,v),m=v+.16*Math.sin(x*.5)+.1*Math.sin(x*1.3+2)+u*.16<-.32;o.push([x,y,(m?C.moss:isSpot(u*.9,(v+1)*.55)?spot:skin)[T]]);if(m&&(Math.round(x-bx)*7+Math.round(y-by)*3)%11===0)o.push([x,y,C.moss[Math.min(3,T+1)]])}plot(S,o);
        const w=Math.sin(ph*.157)*.7;S.blob([[bx-3,by-ry+3,15,3.4,C.snow],[bx+13,by-ry+6,8,3.2,C.snow]],1);pine(S,bx-7,by-ry+2,w);lantern(S,bx+13,by-ry+4,1)}
      if(!tfront&&p.tail[0]>2)drawTail(S,p);
      S.blob([[X0+2+hx*.6,88+hy*.3+sink,45*Math.min(1,sc),17,skin]],1);
      // the head. u runs from cheek to cheek
      const H=u=>Math.pow(Math.max(0,1-Math.pow(Math.abs(u),2.7)),.58),mid=u=>cy+7-4.5*u*u+tilt*u*6,lipU=u=>mid(u)-gape*17*sc*H(u),topY=u=>lipU(u)-(23+cheek*2)*sc*H(u)*(1-gape*.2),lipL=u=>mid(u)+1+gape*19*sc*H(u),botY=u=>lipL(u)+(13+cheek*5)*sc*H(u);
      const frill=s=>{const L=[];for(let i=0;i<5;i++)L.push([cx+s*(W-1+Math.sin(ph*.157+i*1.4)*1.4+(i===2?2:0)),mid(s*.96)-9+i*5.5,7.5,4,i%2?spot:skin,-i]);for(const b of L)S.blob([b],1)};frill(-1);frill(1);
      const o=[];for(let x=-Math.ceil(W);x<=W;x++){const u=x/W;if(Math.abs(u)>=1)continue;const t0=topY(u),u0=lipU(u),l0=lipL(u),b0=botY(u),X=cx+x;
        for(let y=Math.round(t0);y<=u0;y++){const v=(y-t0)/Math.max(1,u0-t0),T=tone(u*.86,v*1.5-.95);o.push([X,y,u0-y<2.2?bel[Math.max(1,T)]:(isSpot(u,v*.9)?spot:skin)[T]])}
        for(let y=Math.round(l0);y<=b0;y++){const v=(y-l0)/Math.max(1,b0-l0),T=tone(u*.86,v*1.4-.5);o.push([X,y,(v>.2&&isSpot(-u,v*.8+.1)?spot:bel)[Math.max(0,T)]])}
        if(gape>.05){const m=(u0+l0)/2,hh=(l0-u0)/2+.1;for(let y=Math.round(u0)+1;y<l0;y++){const r=Math.hypot(u*1.02,(y-m)/hh),wob_=r+Math.sin(ph*1.1-r*9)*.03;let c=C.maw[wob_>.86?3:wob_>.66?2:wob_>.42?1:0];const tv=(l0-y)/(hh*.72),tu=Math.abs(u+.02);if(tv<1-Math.pow(tu/.62,2.4)*1&&tu<.62)c=C.tongue[tu<.03?0:tv>.7?3:u<-.2?2:u<.3?1:0];o.push([X,y,c])}}
        else o.push([X,Math.round(mid(u))+.4,C.ink])}
      plot(S,o);
      // little lights along his lip: every salamander is a bit warty
      for(let i=-6;i<=6;i++){const u=i/7.2;S.part([[cx+u*W,lipU(u)-4-((i+9)%3)*2,skin[3]],[cx+u*W+1,lipU(u)-3-((i+9)%3)*2,skin[0]]])}
      for(const u of[-.24,-.07])S.part([[cx+u*W,topY(u)+13*sc,C.ink],[cx+u*W+1,topY(u)+13*sc,C.ink],[cx+u*W,topY(u)+12*sc,skin[3]]]);
      // tiny eyes, a long way apart, under very old eyebrows
      const eyeAt=u=>[cx+u*W,topY(u)+7.5*sc];
      for(const[u,s]of[[-.63,-1],[.47,1]]){const[x,y]=eyeAt(u);S.blob([[x,y,6,5,skin,1]],0);const E=EYES[eyes];S.map(E,{l:C.ink,k:C.ink,w:'#ffffff'},Math.round(x-E[0].length/2),Math.round(y-E.length/2));
        const by=y-5-brow*1.2;S.limb([x-s*4,by+brow*2.6-(brow<0?-brow*2:0)],[x+s*5,by-brow*.6+(brow<0?-brow*1.5:0)],3.4,3.4,C.towel,1).limb([x+s*5,by-brow*.6+(brow<0?-brow*1.5:0)],[x+s*(10+Math.sin(ph*.157)*.8),by+7],3.2,1.4,C.towel,0)}
      S.part([[cx-.42*W,lipU(-.42)-6,'#ef9a94'],[cx-.4*W,lipU(-.42)-6,'#ef9a94'],[cx-.38*W,lipU(-.42)-6,'#ef9a94'],[cx+.36*W,lipU(.36)-6,'#ef9a94'],[cx+.38*W,lipU(.36)-6,'#ef9a94'],[cx+.4*W,lipU(.36)-6,'#ef9a94']]);
      if(tongue>0){const a=[cx-.12*W,mid(-.12)],b=[cx-.12*W+tw[0]*.4,topY(0)-1],c=[cx-.5*W,cy-20];S.limb(a,[lerp(a[0],c[0],tongue),lerp(a[1],c[1],tongue)],7,6,C.tongue,1).limb([lerp(a[0],c[0],tongue),lerp(a[1],c[1],tongue)],[lerp(a[0],b[0],tongue),lerp(a[1],b[1],tongue)],6,7,C.tongue,1)}
      if(towel)towelAt(S,cx-4+tw[0],topY(-.1)+1+tw[1],tilt*4+tw[2]);
      if(tfront)drawTail(S,p);
    }
    if(body&&over){ // too hot. Feet up
      const cx=X0+11+hx,cy=79+sink+hy;S.blob([[cx+48,cy+2,10,6,skin]],1);for(const[d,s]of[[26,1],[-14,-1]]){S.limb([cx+d,cy-10],[cx+d+s*5,cy-23],9,7,skin,1);for(const i of[-1,0,1])S.limb([cx+d+s*5+i*3,cy-24],[cx+d+s*5+i*4.6+Math.sin(ph*.5)*1.2,cy-29],3,2.6,bel,1)}
      S.blob([[cx+8,cy,42,18,bel]],1,(x,y,t)=>Math.abs(x-cx-8+(y-cy)*.2)<.8&&y<cy-4?bel[Math.max(0,t-1)]:null);for(const d of[-22,-12,0,16,26])S.part([0,1,2,3,4].map(i=>[cx+d+14+i,cy-9+Math.abs(d)*.12,bel[1]]));
      S.blob([[cx-34,cy-2,24,18,bel],[cx-34,cy+3,26,12,skin,1]],1);const m=[];for(let i=-17;i<=17;i++){const y=cy-13+i*i*.022;m.push([cx-34+i,y,C.ink]);if(i>4&&i<11)for(let q=1;q<(i===5||i===10?4:6);q++)m.push([cx-34+i,y+q,q===5||i===5||i===10||q===3&&(i===5||i===10)?C.tongue[0]:i<8?C.tongue[2]:C.tongue[1]])}S.part(m);
      const E=EYES[eyes];for(const d of[-48,-19])S.blob([[cx+d,cy-5,5.6,4.6,skin,1]],0).map(E,{l:C.ink,k:C.ink,w:'#ffffff'},Math.round(cx+d-E[0].length/2),Math.round(cy-5-E.length/2));for(const d of[-36,-32])S.part([[cx+d,cy-5,C.ink],[cx+d+1,cy-5,C.ink]]);for(const d of[-45,-22])S.part([0,2,4].map(i=>[cx+d+i-2,cy-10,'#e0587a']))}
    // nothing of him shows through the gaps between the stones
    for(let y=tfront?89:Math.ceil(lv);y<112;y++)for(let x=1;x<199;x++)if(g[y][x]&&(y>88||x<X0-30)&&!inPool(x,y,pool))g[y][x]=g[0][0];
    // the front of the bath covers whatever is under the water
    const line=x=>lv+Math.sin(x*.16+ph*.157)*.8;for(let x=80;x<199;x++)for(let y=Math.ceil(line(x));y<95;y++)if(inPool(x,y,pool))g[y][x]=y<line(x)+1.2?C.water[(x+Math.floor(ph/4))%7<5?3:2]:waterCol(x,y,ph,wl);
    // his hands, on the edge, where everybody can see them
    const hands=up=>{if(body&&!over&&sink<12)for(const[x,l,s]of[[-30,hl,-1],[29,hr,1]]){if((l>.3)!==up)continue;const X=X0+x+hx*.5+s*l*4,Y=86-l*17+sink*.8;if(up){S.limb([X-s*2,Y+20],[X,Y+1],9,8,skin,1);for(const i of[-1.5,-.5,.5,1.5])S.limb([X+i*3.2,Y+1],[X+i*4.6-1,Y-7],3.6,3.2,skin,1).part([[X+i*4.6-2,Y-8,bel[3]]]);S.blob([[X,Y,7,4.4,skin]],0)}
      else{for(const i of[-1.5,1.5,-.5,.5]){const tx=X+i*6.2-1,ty=Y+4.5-Math.abs(i)*1.2;S.limb([X+i*3,Y-1],[tx,ty],3.4,3,skin,1).blob([[tx,ty,2.9,2.4,skin]],1);S.part([[tx-1,ty-1,bel[3]],[tx,ty-1,bel[2]]])}S.blob([[X+s*2,Y-3,8,4.6,skin],[X,Y-1,7.4,3.4,skin]],0);for(const[a,b]of[[-3,-3],[2,-2],[5,-4]])S.part([[X+a,Y+b,spot[2]],[X+a+1,Y+b,spot[1]],[X+a,Y+b+1,spot[1]]])}}};hands(true);
    ROCKS.forEach(([x,rx,ry],i)=>rock(S,X0+6+x,92-Math.abs(x-6)*.03,rx,ry,pop(pool,i),i));
    hands(false);
    return clipGround(S).done();
  }
  const B0={hx:0,hy:0,sink:0,sc:1,gape:0,tilt:0,eyes:'on',brow:0,tw:[0,0,0],towel:1,tongue:0,cheek:0,tail:[32,-66,34,.8],tfront:0,hl:0,hr:0,wl:0,pool:1,hot:0,over:0,body:1,gone:0,ph:0,dx:0,y:0,size:.01};
  const pw=(k,n=1)=>({ph:k,hy:Math.sin(k*.157)*1.2*n}),HIT={hx:9,hy:7,tilt:1,eyes:'hurt',brow:-1,gape:.3,towel:0,wl:.25,hl:1,hr:1,tail:[60,-60,30,1]},TW0=[-21,9,-32];
  const OPEN=11,BONK=30,SNAP=38,SLAP=29,HITW=40,LAND=56;
  MONSTERS.salamander=boss4(salamander,B0,{
    // rocks push up through the snow, the bath fills itself, and a pretty little island rises in the middle. Then the island opens its eyes
    arrive:[[k=>({body:0,pool:Math.max(0,(k-3)/16),wl:1-Math.max(0,(k-8)/11),ph:k}),19],[(k,u)=>({sink:78-34*(1-(1-u)**2),towel:0,eyes:'shut',ph:19+k}),12],[k=>({sink:44+Math.sin(k*.6)*.8,towel:0,eyes:'shut',ph:31+k}),9],[(k,u)=>({sink:44*(1-ease(u)),towel:0,eyes:'shut',brow:-.4,ph:40+k,hl:u>.8?1:0,hr:u>.8?1:0}),14],
      [k=>({towel:0,eyes:k<1?'shut':'half',ph:54+k}),LAND-54],[{hy:3,eyes:'half',ph:57,tw:[0,0,-4]},3,1],[{eyes:'on',ph:60},6,4]],
    // the towel slides, very slowly. He lets it. Then, in no time at all, it is back where it was, and nothing happened
    idle:[[k=>{const s=k<26?0:k<55?Math.pow((k-26)/29,1.7):0,q=k===55?1:k===56?.45:0;return{...pw(k),hx:Math.sin(k*.0785)*1,eyes:k>=8&&k<12||k>=21&&k<24?'half':k>=12&&k<21?'shut':k>=36&&k<46?'up':k>=46&&k<55?'look':k===55||k===56?'wide':k>=60&&k<72?'happy':'on',brow:k>=38&&k<55?-.5:k===55||k===56?.8:k>=60&&k<72?-.3:0,
      tw:[TW0[0]*(s+q),TW0[1]*(s+q)-(k===56?6:0),TW0[2]*(s+q)+(k===56?14:0)],tongue:k===55?1:k===56?.8:0,cheek:k>=57&&k<60?.35:0,tail:[32+Math.sin(k*.157+1)*3,-66,34+Math.sin(k*.157)*16,.8]}},80,2]],
    // he takes a breath. That is all he does. Everything in the street that is not tied down goes with it
    gulp:[[{hy:7,eyes:'half',brow:.4,ph:4,sc:.97},9,8,'in'],[{gape:.12,hy:8,eyes:'shut',brow:1,ph:10,sc:.96},OPEN-9,1],[k=>({gape:1+(k<2?.08:wob(k,.03)),sc:1.2+(k<2?.04:0)+wob(k>>1,.008),hy:1,hx:-2,eyes:'wide',brow:1,ph:12+k*3,tail:[44,-70,20+wob(k,8),.9],wl:Math.min(.35,k*.02)}),SNAP-OPEN,2],
      [{cheek:1,sc:1.07,hy:7,eyes:'shut',brow:-1,hl:1,hr:1,ph:40,wl:.35},3,1],[k=>({cheek:1.1+wob(k>>1,.16),sc:1.03,eyes:'wide',brow:-1,hy:2+wob(k>>1,1),ph:43+k,wl:.3}),8,1],[{cheek:.1,hy:-4,eyes:'shut',brow:-1,ph:52,sc:.98},4,1],[{cheek:.6,hy:2,eyes:'look',ph:56},4,2],[{gape:.32,hy:-1,eyes:'half',ph:60},5,1],[{ph:66},7,5]],
    // one slap of that tail, and the whole bath goes for a walk
    wave:[[k=>({hy:2,eyes:k<9?'half':'up',brow:.3,ph:k,tail:[lerp(32,84,ease(Math.min(1,k/17))),lerp(-66,-86,k/19),lerp(34,-30,k/19),lerp(.8,1.02,k/19)]}),19],[k=>({hy:4+k*.3,eyes:'shut',brow:1,ph:19+k,tail:[86,-80+k*.9+wob(k,.7),-20+k*3,1.05]}),SLAP-20,2],[{hy:5,eyes:'shut',brow:1,ph:28,tail:[108,-124,-26,1.2],tfront:1},1],
      [{hy:10,sc:1.06,hx:2,eyes:'shut',brow:-1,towel:0,wl:.45,ph:30,tail:[116,-150,-36,1.3],tfront:1,hl:1,hr:1},1],[k=>({hy:7-k,eyes:'shut',brow:-1,towel:0,wl:.6+k*.1,ph:31+k,tail:[114,-152+k*.5,-34,1.3],tfront:1}),5],[k=>({towel:0,wl:1,eyes:k<5?'wide':'look',brow:-1,hy:4,ph:36+k,tail:[32,-66,34,.8],hx:k>8?wob(k>>1,.6):0}),16,5],
      [(k,u)=>({towel:k>4?1:0,tw:[0,k===5?1:0,0],wl:1-u,eyes:k<5?'up':k<8?'shut':'half',hy:k===5||k===6?6:4*(1-u),ph:52+k}),13],[{ph:66},6,5]],
    hurt:[[HIT,5,1],[{hx:-4,hy:-2,eyes:'half',brow:-.6,towel:0,tw:[0,-14,0],ph:6},4,3],[{ph:12},4,3]],
    // three hundred years is a long time to stay in a hot bath
    escape:[[HIT,5,1],[k=>({hot:Math.min(1,k/13),eyes:k<6?'half':'swirl',brow:-1,tilt:Math.sin(k*.5)*Math.min(1,k/8)*.9,hy:Math.sin(k*.5)*2,hx:Math.sin(k*.25)*3,cheek:Math.min(.5,k*.03),gape:k%8<3&&k>7?.12:0,ph:5+k*2}),19,2],[{hot:1,eyes:'swirl',brow:-1,cheek:1.2,sc:1.06,hy:-6,ph:46,hl:1,hr:1},4,3],[{hot:1,eyes:'shut',brow:-1,sink:46,cheek:.4,ph:50,towel:0},5,4,'in'],[{body:0,ph:56},3],
      [(k,u)=>({over:1,hot:1,eyes:'swirl',sink:22*Math.exp(-k*.5)*Math.cos(k*.75)+1,ph:60+k*2}),16],[(k,u)=>({over:1,hot:1,eyes:'shut',sink:38*u*u,ph:92+k*2}),10],[k=>({body:0,ph:32+k}),9],[(k,u)=>({body:0,pool:1-u,wl:u*.8,ph:41+k}),8],[{gone:1},3]]
  },{hits:{gulp:BONK,wave:HITW},shake:{arrive:5,wave:SLAP,gulp:SNAP},gone:92});
  MONSTERS.salamander.base=B0;

  // ---- steam, always; and wind, a bucket, a very large wave, and a towel that goes everywhere he does
  const L=MONSTERS.salamander.moves,at=(mv,k)=>L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))][0];
  const wisp=(p,k,x,seed,n)=>{const u=((k/40+seed*.382)%1+1)%1,len=(12+u*20)*n,y0=80-u*46;for(let i=0;i<len;i++){const q=i/len,w=Math.sin(q*3.14)*(1.1+2.2*(1-u))*Math.min(1,u*5)*n*(1-Math.max(0,u-.6)*2),X=x+Math.sin(q*4.4+u*5+seed)*(3+u*4)+u*5;for(let d=-w;d<=w;d+=.5)p(X+d,y0-i,Math.abs(d)<w*.5&&w>1?'#ffffff':'#d3d9f3')}};
  const steamBack=(p,k,n=1)=>{for(let i=0;i<9;i++)wisp(p,k,X0-50+i*13,i,n*(i%3?1:1.35))},steam=(p,k,n=1)=>{wisp(p,k,X0-55,20,n*.9);wisp(p,k,X0+56,27,n)};
  const drop=(p,k,x,y,n,v,seed,wide=1,life=18)=>{if(k<0||k>life)return;for(let i=0;i<n;i++){const a=-1.57+(fxRand(i,seed)-.5)*2.4*wide,s=v*(.5+fxRand(i,seed+1)*.8),X=x+(fxRand(i,seed+2)-.5)*20*wide+Math.cos(a)*s*k,Y=y+Math.sin(a)*s*k+k*k*.22;if(Y>GY+2)continue;const c=C.water[1+i%3];p(X,Y,c);p(X,Y-1,'#ffffff');if(i%3===0){p(X+1,Y,c);p(X,Y+1,C.water[1])}}};
  let LEVEL=80;
  const splash=(p,k,x,w,h,seed)=>{if(k<0||k>9)return;const u=k/9,H=h*Math.sin(Math.min(1,u*1.2+.14)*3)*(1-u*.25);for(let i=-w;i<=w;i+=.5){const e=Math.abs(i)/w,z=i/5+50,a=Math.floor(z),f=ease(z-a),nz=lerp(fxRand(a,seed),fxRand(a+1,seed),f),t=H*Math.sqrt(1-e*.85)*(.28+.95*nz*nz);const t2=t+(LEVEL-80)*(1-u);if(t2>2)for(let q=0;q<t2;q++)p(x+i+Math.sign(i)*e*q*(.25+u*.55),LEVEL-q,C.water[q>t2-1.6?3:q>t2*.55?2:1])}
    for(let i=0;i<w/3;i++){const e=(fxRand(i,seed+5)-.5)*2,y=80-H*Math.sqrt(1-Math.abs(e)*.8)*(.75+fxRand(i,seed+6)*.5),r=1+fxRand(i,seed+7)*2.2*(1-u*.6);if(H>8)for(let v=-r;v<=r;v++)for(let q=-r;q<=r;q++)if(q*q+v*v<=r*r)p(x+e*w*(1.05+u*.2)+q,y+v,v>r*.3?C.water[2]:'#ffffff')}};
  const spout=(p,k,x,h)=>{if(k<0||k>13)return;const u=k/13,H=h*Math.sin(Math.min(1,u*1.5+.1)*1.57)*(u>.55?1-Math.pow((u-.55)/.45,2):1),lob=(X,Y,r)=>{for(let v=-r;v<=r;v++)for(let q=-r;q<=r;q++)if(q*q+v*v<=r*r){const t=(q*.45+v*.8)/r;p(X+q,Y+v,C.water[t<-.35?3:t<.25?2:1])}};
    for(let y=0;y<H;y++){const v=y/H,w=5+4*Math.pow(1-v,3)*2+Math.sin(y*.5-k*1.6)*1.3;for(let q=-w;q<=w;q++){const s=Math.sin(q*1.1+y*.12-k*1.3);p(x+q,80-y,C.water[q<-w+1.5?3:s>.55?3:s>-.2?2:q>w*.5?0:1])}}
    for(const[a,d,R]of[[-15,7,5],[15,8,5],[-10,1,6.5],[10,2,6.5],[-4,-4,7],[5,-4,6.5],[0,1,6]]){const g=Math.min(1,.4+u*1.3);lob(x+a*g,80-H+d*g+Math.abs(a)*u*.7,R*(1-u*.35))}
    for(let i=0;i<16;i++){const s=i%2?1:-1,z=(u*1.4+fxRand(i,71)*.6)%1,X=x+s*(8+z*(10+fxRand(i,72)*16)),Y=80-H-4+z*z*H*.9-Math.sin(z*3)*7;if(Y<82){p(X,Y,'#ffffff');p(X,Y+1,C.water[2]);p(X+1,Y+1,C.water[1])}}};
  const BUCKET=(()=>{const U=pxSheet(24,22);pxPoly(U,[[3,5],[20,5],[18,18],[5,18]],(x,y)=>Math.round(y)===8||Math.round(y)===15?C.gold[x<9?3:x<15?2:1]:Math.round(x)%4===0?C.wood[0]:C.wood[x<8?3:x<15?2:1],1);U.blob([[11.5,5,8.6,2.4,C.wood]],1,()=>C.wood[1]).blob([[11.5,5.4,6.6,1.4,K]],0);return{g:U.done(),W:24,H:22}})();
  const LEAF=[['..ro.','.rROo','rRRr.','drr..'],['.rr..','oRRr.','.rROd','..rr.'],['.....','rrOrr','drrrd','.....'],['d.rr.','.rROr','.oRr.','..r..']],LC={r:'#b82c4c',R:'#e8586a',o:'#ffa8a6',O:'#ffcb52',d:'#6e1838'};
  const leafAt=(p,x,y,f)=>LEAF[f&3].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(x+i-2,y+j-2,LC[c])}));
  const towelFx=(p,x,y,a)=>stamp((X,Y,c)=>{if(Y<GY+8)p(X,Y,c)},TOWEL,x,y,a,12.5,8);
  // the wave. f is where its lip hangs, H how high it stands
  const wave=(p,f,H,k,end)=>{if(H<3)return;const face=h=>{const q=h/H;return f+5+13*Math.sin(Math.PI*Math.min(1,q)*.92)-(q>.66?Math.pow((q-.66)/.34,1.4)*21:0)},topAt=d=>H*(d<16?1-Math.pow(1-d/16,2)*.12:Math.max(0,1-Math.pow((d-16)/end,1.25)));
    for(let x=Math.max(0,Math.floor(f-14));x<Math.min(200,f+18+end);x++)for(let h=0;h<=H;h++){const y=GY+1-h,l=face(h);if(x<l||h>topAt(x-f+8))continue;const d=x-l,top=topAt(x-f+8)-h,s=(d*.55+Math.pow(h/H,1.6)*9-k*.9),b=((Math.floor(s/2.6)%4)+4)%4;p(x,y,top<2||d<1.5?'#ffffff':top<4?C.water[2]:h/H>.66&&d<9?C.water[1]:b===0?C.water[3]:b===1?C.water[2]:b===2?C.water[1]:'#2f64a0')}
    // foam: claws on the lip, lace along the top
    for(let i=0;i<9;i++){const q=1-i*.045,l=face(H*q),r=4.6-i*.3+fxRand(i,k>>1)*1.6;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++)if(u*u+v*v<=r*r)p(l+u+(i%2?1:-2),GY+1-H*q+v+i*1.1,u+v*1.3<r*.35?'#ffffff':C.water[2]);for(let w=0;w<4;w++)p(l-r-1-w*.7,GY+2-H*q+i*1.4+w*1.6,'#ffffff')}
    for(let x=0;x<end*.8;x+=4){const h=topAt(x+8),r=2.4+fxRand(x,k>>1)*2;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++)if(u*u+v*v<=r*r)p(f+x+u,GY-h+v,v>r*.3?C.water[2]:'#ffffff')}
    for(let i=0;i<16;i++)p(f-16+fxRand(i,k)*34,GY-H-10+fxRand(i,k+3)*22,'#ffffff');for(let x=f-6;x<f+18+end;x+=1)if((Math.round(x)+k)%5<3)p(x,GY+2,'#ffffff')};
  const airs=(mv,k)=>mv!=='idle'&&(k<0||k>=L[mv].length)?0:mv==='arrive'?clamp((k-15)/9):mv==='escape'?(k>72?0:k<44?1+Math.min(.5,k*.03):Math.max(.45,1-(k-44)*.05)):mv==='wave'&&k>31&&k<54?.55:1;
  BOSS_BACK.salamander=function(p,mv,k){const n=airs(mv,k);if(n)steamBack(p,mv==='idle'?k%80:k,n);if(mv==='wave'&&k>=HITW-2&&k<72){const e=k<58?0:(k-58)/14;for(let x=0;x<96;x++)for(let y=GY+1;y<GY+12;y++)if(fxRand(x>>2,y)>e*1.1+.12&&((x+y*3+(k>>1))%9)<6)p(x,y,(x+y*2+(k>>1))%13<3?'#eafaff':'#a9cdf0')}};
  BOSS_FX.salamander=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=at(mv,k);LEVEL=80+Math.round(P.wl*8);
    if(mv==='idle'){const q=k%80;steam(p,q);if(q>=40&&q<55)for(let i=0;i<2;i++){const u=(q-40+i*7)%14;p(X0-36+i*4,GY-46+u*1.2+u*u*.1,'#a9e4ff')}if(q>=55&&q<58)for(let i=0;i<7;i++){const a=2.6+i*.38;for(let d=0;d<5;d++)p(X0-14+Math.cos(a)*(20+(q-55)*5+d),GY-54+Math.sin(a)*(16+(q-55)*4+d)*.8,'#ffffff')}star(p,q-57,X0+8,GY-62,7,BC.gold);if(q>=62&&q<72)for(const s of[-1,1])for(let d=0;d<(q-61)*1.4&&d<9;d++)if((d+q)%2)p(X0-9+s*(5+d),GY-37+d*.5-(q-62)*.4,'#ffffff')}
    else if(airs(mv,k))steam(p,k,airs(mv,k));
    if(mv==='arrive'){for(let i=0;i<26;i++){const u=(k*1.4+i*2.3)%6;if(k<18)p(X0-50+i*4.4,GY-1-u*(6-u)*.45*(k>2?1:.4),'#ffffff')}
      for(let i=0;i<7;i++){puff(p,k-4-i,X0-46+i*17,GY,7,BC.snow,i);bits(p,k-4-i,X0-46+i*17,GY-2,6,BC.snow,{sp:2.4,up:2.4,seed:i,life:12})}
      spout(p,k-11,X0+4,60);splash(p,k-12,X0+4,24,12,3);drop(p,k-13,X0+4,40,26,2.6,5);
      if(k>=20&&k<31)for(const s of[-1,1])for(let i=0;i<4;i++)p(X0+38+s*(12+i*3+(k-20)),79+i%2,'#ffffff');if(k>=32&&k<40)glint(p,(k-32)%4,X0+44,52,3);
      splash(p,k-42,X0-20,34,12,6);splash(p,k-44,X0+12,40,10,8);if(k>=42&&k<60)for(let i=0;i<14;i++){const u=(k*1.8+i*5)%14,x=X0-34+i*5;p(x,GY-46+P.sink+u*1.6+Math.abs(i-7),C.water[3]);p(x,GY-45+P.sink+u*1.6+Math.abs(i-7),C.water[2])}
      if(k>=LAND-9&&k<LAND){const u=(k-LAND+9)/9;towelFx(p,X0-1-30*(1-u),-10+46*u*u,-200*(1-u))}star(p,k-LAND,X0+12,34,7,BC.gold)}
    if(mv==='gulp'){if(k<9)for(const s of[-1,1])for(let i=0;i<k*1.6;i++)if((i+k)%3)p(X0-9+s*(3+i*1.3),GY-34+i*.35+P.hy,'#ffffff');
      const mx=X0-4,my=GY-30,g=k-OPEN;if(g>=1&&k<SNAP){const n=Math.min(1,g/6);
        // the wind has a shape: long bent lines that all end in the same place
        for(let i=0;i<26;i++){const a=(fxRand(i,1)-.5)*2,sp=.045+fxRand(i,2)*.03,u=(g*sp+fxRand(i,3))%1;if(fxRand(i,4)>n)continue;for(let q=0;q<40;q++){const v=Math.min(1,u+q*.0055),x=lerp(-46,mx-26,Math.pow(v,.9)),y=lerp(my+a*66,my+a*12,Math.pow(v,1.6))+Math.sin(v*7+i)*4*(1-v);if(y<GY+6){p(x,y,q>18?'#ffffff':'#c3cdf2');if(q>12&&q<36&&i%2)p(x,y+1,'#e4eafc')}}}
        for(let i=0;i<34;i++){const u=(g*(.05+fxRand(i,7)*.03)+fxRand(i,8))%1,x=lerp(4+fxRand(i,9)*60,mx-16,u*u),y=lerp(GY+fxRand(i,11)*5,my+(fxRand(i,12)-.5)*22,Math.pow(u,2.2));if(fxRand(i,13)<n)for(const d of[0,1])p(x+d,y,'#ffffff'),d||p(x,y+1,'#c9d2f4')}
        for(let i=0;i<7;i++){const u=g/22*1.5-i*.13;if(u>0&&u<1)leafAt(p,lerp(-8,mx-8,Math.pow(u,1.5)),lerp(20+i*11,my+(i-3)*3,u*u)+Math.sin(u*9+i)*5,k+i>>1)}
        for(let x=0;x<92;x++)if((x-g*4%11+22)%11<5)p(x,GY+3+(x>>3)%4*2,'#ffffff')}
      // somebody's bath bucket, on its way past
      if(k>=BONK-9&&k<SNAP){const u=(k-BONK+9)/9;let x,y;if(u<1){x=lerp(-14,HX-12,u);y=GY-9-Math.abs(Math.sin(u*Math.PI*1.5))*13*(1-u*.2)-(u>.8?(u-.8)*70:0)}else{const v=(k-BONK)/(SNAP-BONK);x=lerp(HX-12,mx-6,Math.pow(v,1.5));y=lerp(GY-24,my,v*v)-Math.sin(v*3.14)*22}stamp(p,BUCKET,x,y,k*26,11.5,11)}
      star(p,k-BONK,HX-9,GY-26,14,BC.gold);bits(p,k-BONK,HX-6,GY-26,16,BC.gold,{sp:3.4,seed:4});puff(p,k-BONK,HX-10,GY,9,BC.snow,2);puff(p,k-BONK-1,HX+12,GY,8,BC.snow,5);
      const s=k-SNAP;if(s>=0&&s<4)for(const d of[-1,1])for(let i=0;i<4;i++)for(let q=0;q<5;q++)p(mx+d*(50+s*5+q),my-14+i*9+(i-1.5)*(s+q)*.5,'#ffffff');splash(p,s,X0,46,10,9);drop(p,s,X0-10,74,18,2,3,2);puff(p,s-1,X0-56,GY,8,BC.snow,2);
      const b=k-SNAP-20;if(b>=0&&b<13){const x=X0-14-b*2.2,y=GY-36-b*2.4,R=3+b*.5;if(b<10){for(let a=0;a<360;a+=9)p(x+Math.cos(rad(a))*R,y+Math.sin(rad(a))*R,a>160&&a<300?'#ffffff':'#9adfe2');p(x-R*.4,y-R*.4,'#ffffff')}else star(p,b-10,x,y,6,BC.snow);leafAt(p,x,y+Math.max(0,b-9)*3,k>>2)}}
    if(mv==='wave'){const T=tailPts(P),e=T[T.length-1];if(k<SLAP-1)for(let i=0;i<8;i++){const j=3+i,u=(k+i*3)%9,q=T[Math.min(T.length-1,j)];if(q[1]<74&&q[1]+u*u*.5<80){p(q[0]+(i%2?5:-4),q[1]+u*u*.5+4,'#ffffff');p(q[0]+(i%2?5:-4),q[1]+u*u*.5+5,C.water[2])}}
      if(k<20)for(let i=0;i<6;i++)p(184+Math.sin(k*.4+i)*10,79+i%3,'#ffffff');if(k>=SLAP-2&&k<SLAP+1)for(let i=0;i<9;i++){const a=-1.5-(i+(k-SLAP+2)*3)*.13;for(let q=0;q<7;q++)p(182+Math.cos(a)*(88+q*3),88+Math.sin(a)*(88+q*3),'#ffffff')}
      splash(p,k-SLAP,X0-44,26,66,2);splash(p,k-SLAP,X0+6,54,34,4);drop(p,k-SLAP,X0-30,66,40,4,7,2);drop(p,k-SLAP-1,X0+30,66,24,3,9,2);star(p,k-SLAP,X0-42,72,20,BC.snow);
      const w=k-SLAP;if(w>=1&&w<21){const f=94-w*7.2,H=w<6?18+w*8:Math.max(0,62-Math.max(0,w-9)*4.6);wave(p,f,H,k,26+w*2.6)}
      star(p,k-HITW,HX+8,GY-24,18,BC.snow);drop(p,k-HITW,HX,GY-10,30,3.4,21,1.6);
      // the towel goes up with it, and is in no hurry to come down
      const t=k-SLAP;if(t>=0&&!P.towel){const u=Math.min(1,t/27);towelFx(p,X0-5-Math.sin(u*3.14)*26,33-Math.sin(u*3.14)*46+u*2,t*25)}star(p,k-57,X0+10,32,7,BC.gold);
      if(k>=40&&k<51&&P.wl>.9)for(const s of[-1,1])for(let d=0;d<4;d++)p(X0+(s<0?-52:42)+s*((k>>1)%2),GY-52+d,d<2?'#ffffff':'#7fd0ff')}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<12){star(p,k,X0-30,GY-36,13,BC.gold);bits(p,k,X0-24,GY-36,16,BC.gold,{sp:3.4,seed:2});splash(p,k,X0+2,50,16,4);drop(p,k,X0,74,22,2.8,6,2.4);if(!P.towel){const u=mv==='stun'?(k<8?k/16:k<20?.5:Math.min(1,.5+(k-19)/8)):Math.min(1,k/(mv==='hurt'?9:7));towelFx(p,X0+2+u*4,28-Math.sin(u*3.14)*22,mv==='stun'&&k>=8&&k<20?Math.sin(k*.5)*12:k*30)}
      if(mv==='stun'&&k>4&&k<22)for(let i=0;i<3;i++){const a=k*.35+i*2.09;glint(p,2,X0-4+Math.cos(a)*34,GY-60+Math.sin(a)*4,2)}}
    if(mv==='escape'){if(k>=10&&k<28)for(const s of[-1,1]){const u=(k%8)/8;if(k%8<6)for(let i=0;i<14*u+4;i++)for(let d=-i*.16;d<=i*.16;d++)if(fxRand(i+k,Math.round(d)+9)>.35)p(X0-9+s*(8+i*1.6),GY-38-i*.5+d,'#ffffff')}
      splash(p,k-29,X0,44,26,5);drop(p,k-29,X0,72,26,3,8,2);splash(p,k-36,X0+4,46,30,7);drop(p,k-36,X0,72,26,3.2,12,2);
      // the towel is left to look after things
      const off=L.escape.findIndex((f,i)=>i>12&&!f[0].towel),z=k-off;if(z>=0){const u=Math.min(1,z/8),fl=X0+24-(k<54?0:Math.min(26,(k-54)*1.5)),x=lerp(X0-6,fl,u),y=u<1?lerp(38,77,u*u)-Math.sin(u*3.14)*24:k<71?77+Math.sin(k*.35)*1.2:Math.min(GY-1,77+(k-71)*2.6);towelFx(p,x,y,u<1?u*360:k<71?Math.sin(k*.22)*7:0);if(u>=1&&k<71)for(let i=0;i<20;i++)if((i+k)%4)p(fl-10+i,83+(i%5===0?1:0),'#ffffff')}
      const b=k-57;if(b>=0&&b<14){const R=Math.min(7.5,2+b*1.1),x=X0-20+Math.sin(b*.9)*1.6,y=79-b*3;if(b<11){for(let v=-R;v<=R;v++)for(let q=-R;q<=R;q++){const d=Math.hypot(q,v);if(d>R)continue;if(d>R-1.7)p(x+q,y+v,q+v<0?'#ffffff':'#7fd0ec');else if((Math.round(x+q)+Math.round(y+v))%2===0)p(x+q,y+v,'#bfe9f6')}for(const[q,v]of[[0,0],[1,0],[0,1]])p(x-R*.45+q,y-R*.45+v,'#ffffff');for(let q=-R-3;q<=R+3;q++)if(b<3)p(x+q,82,'#ffffff')}else{star(p,b-11,x,y,11,BC.snow);bits(p,b-11,x,y,8,BC.snow,{sp:2,seed:3})}}
      for(let i=0;i<7;i++)puff(p,k-70-(6-i)*.7,X0-46+i*17,GY,6,BC.snow,i);if(k>78)glint(p,(k-78)%12,X0-2,GY-9,3)}
  };
}
