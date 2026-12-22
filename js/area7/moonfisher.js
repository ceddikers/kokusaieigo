'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The moon fisherman: a crescent moon with an old man's profile. He hangs over the sea of clouds with his rod out and his
// beard trailing in it, half asleep, and he has been catching the same stars and letting them go again since before anybody counted.
{
  const C={moon:['#5c57a4','#a592c4','#eecb98','#ffecb4','#fffdee'],gold:['#b5761f','#ffb83e','#ffe680','#ffffff'],beard:['#6f7dc4','#b2c0ea','#e6edfd','#ffffff'],sleeve:['#11123e','#23286e','#3a469e','#6478cc'],trim:['#8c97d0','#c9d2f2','#f2f5ff','#ffffff'],
    rod:['#4a2c30','#8a5636','#c98f4e','#ffd88e'],weave:['#4c2d34','#8a5838','#c4905a','#f0cd8c'],cloud:['#6a66ac','#9a9bd4','#cdd2f4','#ffffff'],skin:['#c08aa0','#f0c49a','#ffe6b4','#fffbe6'],k:'#2a2050'};
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const R=35,CX=BX+6,CY=43,turn=(x,y,a)=>{const q=rad(a),c=Math.cos(q),s=Math.sin(q);return[x*c-y*s,x*s+y*c]};
  // his profile, as far as it stands out from the inside of the crescent at each height: brow, nose, lips, chin
  const PRO=[[-20,0],[-15,2],[-11,4.5],[-8,4],[-6,1.5],[-4,3],[-1,7.5],[2,11.5],[4,12.4],[6,10.5],[7.5,5.5],[9,5],[10,6.6],[11.5,6],[12.6,3.4],[14,5.6],[15.6,5.4],[17,3.4],[19,6],[22,7],[25,4],[28,0]];
  const pro_=(y,open)=>{if(y>12)y=Math.max(12,y-open);for(let i=1;i<PRO.length;i++)if(y<=PRO[i][0]){const[a,b]=[PRO[i-1],PRO[i]];return y<a[0]?0:mix(a[1],b[1],(y-a[0])/(b[0]-a[0]))}return 0};
  const prs={},pro=(y,open)=>{const id=y*100+open;return id in prs?prs[id]:(prs[id]=pro_(y,open))};
  const EYE={half:['.kkkkkkk.','k.wwkkw.k','..wkkkw..','...kkk...'],shut:['.........','.k.....k.','..kkkkk..','.........'],smile:['..kkkkk..','.k.....k.','k.......k','.........'],open:['.kkkkkk..','kwwkkwwk.','kwwkkwwwk','.kwkkwwk.','..kkkkk..'],wide:['..kkkkk..','.kwwwwwk.','kwwkkwwwk','kwwkkwwwk','.kwwwwwk.','..kkkkk..'],hurt:['kk.....','..kk...','....kkk','..kk...','kk.....']};
  const HOLE=[[21,-11,5],[27,3,3.6],[17,20,4.2],[4,-28,2.6],[25,14,2],[12,-19,2.4],[7,30,2.2]],SPOT=[[-19,-16,5],[20,-20,4],[25,6,5],[-26,7,3.4],[17,23,3.4],[-14,26,3],[3,-29,2.6]];
  // the moon himself on a sheet of his own. full: how far the light has filled him; wane: how far it has left
  function moon(T,x0,y0,{full,wane,eye,open,brow,puff,blush}){
    const o=[],d=mix(23,29,ss(full*2))+full*full*52,r=mix(27,29,full),Rr=R+puff,face=full>.55?0:1-ss(full*2.4);const w=ss(wane),r2=mix(r,33.6,w),d2=mix(d,2.4,w);
    for(let y=-38;y<=38;y++)for(let x=-38;x<=38;x++){const a=Math.hypot(x,y);if(a>Rr)continue;const s=r2*r2-y*y,edge=s>0?-d2+Math.sqrt(s):-99,p=face*(1-w)*pro(y,open);if(x<edge-p)continue;
      const deep=x-(edge-p),l=.62-(x*.42+y*.36)/R+(deep<3&&s>0?.12:0)-(a>Rr-3?.16:0)+full*.16;let t=l>1.02?4:l>.42?3:l>.1?2:l>-.12?1:0;
      for(const[hx,hy,hr]of(full>.5?SPOT:HOLE)){const q=Math.hypot(x-hx,y-hy);if(q<hr&&w<.3)t=q>hr-1.2&&(x-hx)+(y-hy)>0?Math.min(4,t+1):Math.max(0,t-1)}
      o.push([x0+x,y0+y,C.moon[t]])}
    T.part(o,1);const K={k:C.k,w:'#ffffff'};
    if(full<.36&&w<.5){const ex=x0+9,ey=y0-7;
      T.map(EYE[eye],K,ex-5,ey+(eye==='wide'?-2:eye==='open'?-1:0),0);
      if(eye!=='hurt'){T.part([[ex+6,ey+3,C.moon[1]],[ex+7,ey+4,C.moon[1]],[ex+7,ey,C.moon[1]],[ex+8,ey-1,C.moon[1]],[ex-2,ey+6,C.moon[2]],[ex-1,ey+7,C.moon[2]],[ex,ey+7,C.moon[2]],[ex+1,ey+6,C.moon[2]]],0)}
      if(blush)T.blob([[x0+12,y0+5,4.5,2.6,['#f3b08e','#f8bd96','#fcc9a0','#ffd6ac']]],0);
      T.part([[x0-2,y0+7,C.moon[1]],[x0-1,y0+6,C.moon[1]],[x0,y0+5,C.moon[2]],[x0-3,y0+7,C.moon[1]]],0);
      if(open>1)T.blob([[x0+1,y0+13+open*.5,3.6,open*.62,['#4a1f4a','#4a1f4a','#7c3358','#7c3358']]],0);
      // brow and moustache: tufts of the same white as his beard
      const by=y0-12-brow;for(const[a,b,l,w2,g]of[[13,0,16,6,172],[12,-1,13,5,190],[9,1,11,4.5,158]])T.shard(x0+a,by+b,l,w2,g+brow*2,C.beard,a===13)}
    if(full>=.36){ // the front of him comes round from the left edge, as a head does when it turns
      const fx=-24*(1-ss((full-.36)/.6)),Q=bossSheet(),x1=x0+fx,sh=eye==='shut'||eye==='smile'||eye==='half',ck=['#f3b08e','#f8bd96','#fcc9a0','#ffd6ac'],nz=[C.moon[1],C.moon[2],C.moon[3],C.moon[4]];
      const LID=['.........','kk.....kk','.kkkkkkk.','...kkk...'],E=['..kkkkkkk..','.kkkkkkkkk.','kkwkbbbkwkk','k.wbbBbbw.k','..wwbbbww..','....www....'],K2={k:C.k,w:'#ffffff',b:'#3f5fd0',B:'#bfeaff'};
      if(sh){Q.map(LID,K,x1-17,y0-6,0);Q.map(LID,K,x1+8,y0-6,0)}else{Q.map(E,K2,x1-19,y0-8,0);Q.map(E,K2,x1+9,y0-8,0)}
      Q.blob([[x1-20,y0+5,4,2.4,ck]],0);Q.blob([[x1+20,y0+5,4,2.4,ck]],0);Q.blob([[x1,y0+3,4.6,5,nz],[x1-4,y0+6,2.6,2,nz],[x1+4,y0+6,2.6,2,nz]],1);Q.blob([[x1,y0+15,5,1.6+open*.6,['#4a1f4a','#4a1f4a','#7c3358','#7c3358']]],0);
      T.part(Q.g.flatMap((l,b)=>l.flatMap((c,a)=>c&&T.g[b]&&T.g[b][a]?[[a,b,c]]:[])),0);
      for(const s2 of[-1,1])if(T.g[y0-14][Math.round(x1+s2*13)])for(const[a,l,w2,g]of[[6,19,6,12],[5,13,5,-6]])T.shard(x1+s2*a,y0-16-brow+(g<0?-1:0),l,w2,s2>0?g:180-g,C.beard,g>0)}
  }
  // long strands from his chin, all the way down into the clouds, with a star caught in it here and there
  function beard(T,a,b,w,len,fling,n=13,sweep=0,conv=-20){const G=[];
    for(let q=0;q<n;q++){const i=(q*5)%n,s=i/(n-1),o=[];let x=mix(a[0],b[0],s),y=mix(a[1],b[1],s);const L=len*(.72+.28*Math.sin(s*3.14)+fxRand(i,3)*.16),low=BG_-5+fxRand(i,9)*5,f0=fxRand(i,5);
      for(let d=0;d<L;d+=.8){const t=d/L,bnd=sweep*cl((y-(low-14))/14);let an=96+fling*(.4+t*.6)+Math.sin(t*5.6-w+s*2.4)*(7+20*t)+Math.sin(t*11-w*1.5+i)*8*t+(s-.5)*conv*(1-t*.6);an=mix(an,176+Math.sin(t*9-w+i)*22,bnd);const e0=rad(an),R=(2.7+f0*.9-1.2*t)*(1-Math.pow(t,4))+.2,nx=-Math.sin(e0),ny=Math.cos(e0);x+=Math.cos(e0)*.8;y=Math.min(low,y+Math.sin(e0)*.8);
        for(let e=-R;e<=R;e+=.6){const v=e/R+Math.sin(t*9-w+i)*.35;o.push([x+nx*e,y+ny*e,C.beard[v<-.5?1:v<.05?3:v<.55?2:v<.9?1:0]])}if(Math.abs(t-.25-fxRand(i,7)*.55)<.8/L&&i%3===1)G.push([x,y])}
      T.part(o,q%5===0?1:0)}
    for(const[x,y]of G)T.part([[x,y,C.gold[3]],[x+1,y,C.gold[2]],[x-1,y,C.gold[2]],[x,y+1,C.gold[2]],[x,y-1,C.gold[2]]],0)}
  function tash(T,x,y,w,a=0){for(const[dx,dy,g,L]of[[-1,0,158,17],[0,1,140,14],[2,1,118,11]]){const o=[];let X=x+dx,Y=y+dy;for(let d=0;d<L;d+=.7){const t=d/L,an=rad(g-a+t*30*Math.sin(w)*.3-Math.pow(t,2)*70+16),r=2.1*(1-t*t)+.2;X+=Math.cos(an)*.7;Y+=Math.sin(an)*.7;for(let e=-r;e<=r;e+=.6)o.push([X-Math.sin(an)*e,Y+Math.cos(an)*e,C.beard[e<-r*.1?3:e<r*.6?2:1]])}T.part(o,1)}}
  // the rod: from the hand, bending as something pulls on it. Gives back the points along it
  const rodAt=(h,a,b,L=54)=>{const o=[];let x=h[0],y=h[1];for(let d=0;d<=L;d+=1){const t=d/L,q=rad(a-b*t*t);o.push([x,y]);x+=Math.cos(q);y+=Math.sin(q)}return o};
  function drawRod(T,h,a,b){const q=rad(a),butt=[h[0]-Math.cos(q)*15,h[1]-Math.sin(q)*15],l=rodAt(h,a,b);T.limb(butt,[h[0],h[1]],3.4,3.2,C.rod,1);T.blob([[butt[0],butt[1],2.4,2.4,C.rod]],1);
    const o=[];l.forEach(([x,y],i)=>{const w=i<20?1:i<40?.8:.4,j=i%11===6;for(let e=-w;e<=w;e+=.5)o.push([x+e*.4,y+e,j?C.rod[0]:e<0?C.rod[3]:e<w?C.rod[2]:C.rod[1]])});T.part(o,1);return l[l.length-1]}
  const line=(T,a,b,sag,c='#dfe8ff')=>{const n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]))),o=[];for(let i=0;i<=n;i++){const t=i/n;o.push([mix(a[0],b[0],t),mix(a[1],b[1],t)+Math.sin(t*3.14)*sag,i%6===5?'#a9b6ea':c])}T.part(o,0)};
  const star=(T,x,y,s=3,c=C.gold)=>T.map(s>3?['...w...','..www..','wwwwwwg','.wwwwg.','.wwwwg.','.wg.gg.']:s>2?['..w..','wwwwg','.wwg.','.g.g.']:['.w.','wwg','.g.'],{w:c[2],g:c[1]},Math.round(x)-(s>3?3:s>2?2:1),Math.round(y)-(s>3?3:s>2?2:1),1);
  // his creel, woven, with the night's catch looking out of it
  function creel(T,x,y,n,w){T.blob([[x,y-8,7,3,C.gold]],0);for(let i=0;i<n;i++){const a=[-5,4,-1][i];star(T,x+a,y-10-(i===2?3:0)+Math.sin(w*2+i*2)*.7,i===2?4:3)}T.map(['.oo....','oOOo.oo','.oOOoOo','..oOOOo','...oOo.'],{o:'#e0663a',O:'#ffc07a'},x+4,y-14,1);
    pxPoly(T,[[x-9,y-7],[x+9,y-7],[x+8,y+4],[x+5,y+7],[x-5,y+7],[x-8,y+4]],(a,b)=>{const u=(a-x+9)/18,k=(Math.floor((a-x+30)/3)+Math.floor((b-y+30)/2))%2;return b<y-5?C.weave[u<.4?3:2]:C.weave[cl((k?2:1)+(u<.25?1:0)-(u>.75?1:0),0,3)]},1);T.limb([x-9,y-6],[x+9,y-6],2,2,C.weave,0)}
  // the clouds he hangs over
  const BANK=[[-54,5,9,5],[-42,2,11,7],[-27,4,12,7],[-13,1,12,8],[2,3,13,8],[17,0,12,9],[31,2,13,10],[45,-2,11,11]],BEHIND=[[-34,-1,10,7],[-6,-3,13,9],[14,-5,12,9],[40,-9,11,10]];
  const far=['#4f4c92','#6e6db4','#9a9cd6','#c3c8ee'];
  function bank(T,w,sink,push,l0,ramp,sep=1){T.blob(l0.map(([x,y,a,b],i)=>[BX+x+Math.sin(w+i*1.7)*1.6+push*(x<0?-1:1)*(8+Math.abs(x)*.3),BG_-2+y+sink+Math.sin(w*2+i*2.1)*.9,a,b,ramp,i%2*2]),sep,(x,y,t)=>y>BG_-1?ramp[Math.min(t,1)]:null)}

  const put=(p,g,x,y)=>{x=Math.round(x);y=Math.round(y);g.forEach((r,j)=>r.forEach((c,i)=>{if(c)p(x+i,y+j,c)}))};
  const BASE={dx:0,up:0,cx:0,tilt:0,full:0,wane:0,eye:'half',open:0,brow:0,puff:0,hand:[-33,31],ra:233,rb:30,rod:1,w:0,fling:0,blen:1,hat:[0,0,0],hatOn:1,ln:[-54,95],sag:0,lineOn:1,cs:0,catch:-1,stars:3,sink:0,push:0,bankOn:1,creelOn:1,wrap:0,arm:1,blush:1,out:0};
  const place=p=>{const x=CX+p.cx,y=CY-p.up,h=[x+p.hand[0],y+p.hand[1]],l=rodAt(h,p.ra,p.rb);return{x,y,h,tip:l[l.length-1]}};
  function moonWithHat(p){
    const M=bossSheet(),X=100,Y=56;
    if(p.hatOn&&p.full<.75){const[a,b,c]=p.hat,H=bossSheet(),bk=ss(p.full*2.4),hx=X-20+a+bk*13,hy=Y-29+b-bk*3;pxPoly(H,[[84,60],[96,52],[100,50],[104,52],[116,60],[113,62.6],[87,62.6]],(i,j)=>{const v=j-50,u=(i-100)/(v*1.6+1);return j>60.6?C.weave[0]:j>59.4?C.weave[3]:Math.round(v)%3===2?C.weave[1]:Math.abs(u*3-Math.round(u*3))<.12?C.weave[1]:C.weave[u<-.25?3:u<.4?2:1]},1);H.part([[100,49,C.weave[1]],[91,63,'#e4566e'],[91,64,'#e4566e'],[92,65,'#e4566e'],[92,66,'#ae2a4c'],[92,67,'#e4566e'],[91,68,'#ae2a4c']],0);
      const r=rad(-26+c),o=[];for(let j=-20;j<=20;j++)for(let i=-20;i<=20;i++){const k=H.g[Math.round(57+i*-Math.sin(r)+j*Math.cos(r))],q=k&&k[Math.round(100+i*Math.cos(r)+j*Math.sin(r))];if(q)o.push([hx+i,hy+j,q])}
      if(p.full>.02)M.part(o,1);moon(M,X,Y,p);if(p.full<=.02)M.part(o,1)}
    else moon(M,X,Y,p);
    return M}
  const seenMoon={},moonSheet=p=>{const h=x=>Math.round(x*2)/2,q={...p,open:h(p.open),brow:h(p.brow),puff:h(p.puff),full:Math.round(p.full*40)/40,wane:Math.round(p.wane*40)/40,hat:p.hat.map(Math.round)},id=[q.open,q.brow,q.puff,q.full,q.wane,p.eye,p.hatOn>.5,q.hat].join();return seenMoon[id]||(seenMoon[id]=moonWithHat(q))};
  function draw(p){p={...BASE,...p};const S=bossSheet();let{x,y,h,tip}=place(p);const{tilt,w}=p;if(p.bankOn)bank(S,w*.5+2,p.sink*1.3,p.push,BEHIND,far);
    if(p.creelOn&&p.bankOn)creel(S,BX+36,BG_-17+p.sink+p.cs,Math.round(p.stars),w);
    if(p.out>.5)return clipGround(S,BG_+2).done();
    // everything that turns with him
    const M=moonSheet(p),X=100,Y=56,big=p.wane<.6;
    const o=[],q=rad(-tilt),c=Math.cos(q),s=Math.sin(q);for(let j=-54;j<=54;j++)for(let i=-54;i<=54;i++){const a=Math.round(X+i*c-j*s),b=Math.round(Y+i*s+j*c),k=M.g[b]&&M.g[b][a];if(k)o.push([x+i,y+j,k])}S.part(o,1);
    // line wound round and round him
    if(p.wrap>0)for(let i=0;i<p.wrap;i++){const b=-20+i*7.3%44;for(let a=-36;a<=36;a++){const v=b+Math.sin(a*.09)*3,m=turn(a,v,tilt),g=S.g[Math.round(y+m[1])];if(g&&g[Math.round(x+m[0])])S.part([[x+m[0],y+m[1],'#ffffff'],[x+m[0],y+m[1]+1,'#8f8cc8']],0)}}
    // his sleeve behind the beard; the beard; then line, rod, and the old hand on it
    if(p.arm>.5){const sh=turn(17,24,tilt*.4),a=[x+sh[0],y+sh[1]],m=[mix(a[0],h[0],.5)+2,mix(a[1],h[1],.5)+4];
      pxPoly(S,[[a[0]+2,a[1]-7],[a[0]+7,a[1]+1],[m[0]+6,m[1]+11],[h[0]+9,h[1]+13],[h[0]+2,h[1]+8],[h[0]+2,h[1]-4],[m[0]-2,m[1]-6]],(i,j)=>{const u=(i-h[0])/(a[0]-h[0]||1),f=Math.sin(u*9+j*.32-1);return u<.13?C.trim[f>.3?3:f>-.4?2:1]:u<.17?C.sleeve[0]:C.sleeve[f>.5?3:f>-.2?2:f>-.75?1:0]},1)}
    if(p.bankOn)bank(S,w*.5,p.sink,p.push,BANK,C.cloud);
    if(big&&p.blen>.05){
      if(p.full>=.36){const fx=-24*(1-ss((p.full-.36)/.6));x+=fx;beard(S,[x-15,y+22],[x+15,y+22],w,42*p.blen,p.fling,17,0,46);const Q=bossSheet();tash(Q,99,56,w);const l=Q.g.flatMap((r2,j)=>r2.flatMap((k,i)=>k?[[x+i-100,y+11+j-56,k]]:[]));S.part(l.map(([i,j,k])=>[2*x-i+1,j,k]),1);S.part(l,1);x-=fx}
      else{const a=turn(1,18,tilt),b=turn(-15,27,tilt);beard(S,[x+a[0],y+a[1]],[x+b[0],y+b[1]],w,66*p.blen,p.fling,13,p.up<20?1-p.wane:0);const m=turn(-3,8,tilt);if(p.full<.36)tash(S,x+m[0],y+m[1],w,-tilt+p.fling*.4)}}
    if(p.lineOn>.5&&p.rod>.5)line(S,tip,[x+p.ln[0],Math.min(BG_+1,p.ln[1])],p.sag);
    if(p.catch>=0){const u=p.catch,X1=x+p.ln[0],X2=BX+36,Y1=BG_-4,Y2=BG_-28;star(S,mix(X1,X2,u),mix(Y1,Y2,u)-Math.sin(u*3.14)*66,4)}
    if(p.rod>.5)drawRod(S,h,p.ra,p.rb);
    if(p.arm>.5)S.map(['.hhs..','hhsss.','ssSsss','sSsSss','.S.Sss'],{h:C.skin[3],s:C.skin[2],S:C.skin[1]},Math.round(h[0])-3,Math.round(h[1])-3,1);
    const g=clipGround(S,BG_+1).done();for(let i=0;i<200;i++)for(let j=BG_+3;j>=BG_;j--)if(g[j][i]){g[j][i]=null;break}return g;
  }
  const HIT={cx:7,tilt:17,eye:'hurt',brow:3,open:3,fling:34,hat:[-4,-9,-30],rb:-20,ra:232,cs:-4,push:.3},UP={tilt:9,ra:316,rb:-34,hand:[-4,26],lineOn:0,eye:'open',brow:2,cx:3,fling:-8},OUT={tilt:-9,ra:196,rb:-8,hand:[-37,24],lineOn:0,cx:-3,eye:'half',fling:12};
  MONSTERS.moonfisher=boss4(draw,BASE,{
    // first the hook. It catches in the clouds, and he winds himself down to it, pull after pull; his hat comes last
    arrive:[[(k,u)=>({up:150,sink:26*(1-ss(u*1.2)),ln:[-54,-12+ss(u*1.1)*104],hatOn:0,ra:252,rb:40}),12],[k=>({up:150+wob(k,1),ln:[-54,95],hatOn:0,ra:252,rb:40,cs:k%3}),5],
      ...[[118,1],[82,-1],[46,1],[16,-1]].map(([v,s])=>[(k,u)=>({up:v-6+6*Math.min(1,k/4),tilt:s*(9-k*1.3),rb:52-k*3,ra:236+(k<3?0:6),hand:[-33,31-(k<3?6:0)],eye:'open',brow:k<3?3:1,open:k<3?3:0,hatOn:0,fling:s*14,w:k*.3}),7,3]),
      [{up:-5,push:.55,tilt:0,eye:'shut',brow:-1,hatOn:0,fling:-10,blen:.92,cs:3},4,2,'in'],[(k,u)=>({up:-5+6*Math.sin(u*1.57),push:.55*(1-u),eye:'open',brow:2,hat:[0,-70*(1-u*u),40*(1-u)]}),6],[{eye:'shut',hat:[0,2,-6],up:-1,brow:-1},3,1],[(k,u)=>({eye:'shut',open:Math.sin(u*3.14)*8,brow:Math.sin(u*3.14)*3,tilt:Math.sin(u*3.14)*5}),13,2],[{},5,5]],
    // he dozes. Something pulls; he opens one eye, flicks a star over his shoulder into the basket, and dozes again. Meanwhile the last one climbs out
    idle:[[(k,u)=>{const a=u*TAU_*2,tug=k>=34&&k<37||k>=40&&k<43,flick=k>=48&&k<62;return{w:u*TAU_*2,up:Math.sin(a)*1.6,cs:k>=60&&k<63?3:Math.sin(a+2)*.6,eye:k<6||k>74?'half':k<41?'shut':k<62?'open':'smile',brow:k>=41&&k<62?2:0,rb:tug?54:flick?mix(-14,30,cl((k-52)/9)):30,ra:flick?mix(250,233,cl((k-54)/8)):233,hand:[-33,31-(flick?Math.max(0,4-(k-48)*.4):0)],lineOn:k>=48&&k<58?0:1,catch:k>=49&&k<60?(k-49)/11:-1,stars:k<16||k>=60?3:2,tilt:tug?-1.5:flick?2:0}},84]],
    // he casts right across the sky, waits, and what he hooks nearly has him over the side
    cast:[[{...UP},9,7],[{...UP,tilt:11,rb:-42},4],[{...OUT,rb:22},2,1,'in'],[k=>({...OUT,w:k*.12,rb:k===6||k===7||k===9||k===10?20:-8,eye:k<6?'half':'open',brow:k<6?0:2}),12],
      [k=>({...OUT,cx:-12+Math.sin(k*1.9)*1.5,tilt:-17,rb:64+wob(k,3),eye:'wide',brow:4,open:4,fling:30,push:.25}),6,1],[k=>({...OUT,cx:2,tilt:2,ra:226,rb:82+wob(k,3),eye:'hurt',brow:-2,hand:[-22,24],fling:-6}),5,3],[k=>({...OUT,cx:-10,tilt:-15,rb:66+wob(k,3),eye:'wide',brow:4,open:5,fling:30,push:.25}),4,2],
      [{tilt:21,cx:9,ra:300,rb:52,hand:[-6,20],lineOn:0,eye:'hurt',brow:-1,open:6,fling:-22,hat:[-2,-7,-16],push:.4},4,2,'back'],[{tilt:14,cx:6,ra:290,rb:8,hand:[-8,24],lineOn:0,eye:'wide',brow:4,open:3,fling:-10},6,3],[k=>({tilt:6+Math.sin(k*1.1)*3,ra:276,rb:12,hand:[-12,28],lineOn:0,eye:'smile',brow:2,open:k%4<2?4:1.5,up:Math.abs(Math.sin(k*.8))*3,w:k*.25}),16,3],[{},10,8]],
    // he breathes in, turns to look at you, and is full. The sea has always come when he does that
    full:[[{tilt:7,eye:'shut',brow:2,up:3,open:3,fling:-10},8,6],[(k,u)=>({full:ss(u)*1,up:3+5*ss(u),eye:'shut',rod:u<.35?1:0,arm:u<.35?1:0,puff:u*1.5,lineOn:u<.35?1:0,w:k*.1,fling:-20*Math.sin(u*3.14)}),16],[{full:1,up:8,eye:'shut',rod:0,arm:0,lineOn:0,puff:1.5,w:1.6},8],[k=>({full:1,up:9-Math.min(3,k*.3),eye:'open',brow:3,rod:0,arm:0,lineOn:0,puff:3-Math.min(1.5,k*.2),w:1.6+k*.1,fling:k>12?18:0,push:k>6?.5:0}),28,1],[(k,u)=>({full:1-ss(u),up:7*(1-u),eye:u<.4?'smile':'shut',rod:u>.65?1:0,arm:u>.65?1:0,lineOn:u>.65?1:0,puff:1.5*(1-u),w:4.4+k*.1}),13],[{},7,6]],
    hurt:[[HIT,5,1],[{tilt:-6,eye:'wide',brow:3,hat:[1,-3,8],fling:-12,rb:44},4,3],[{},1],[{},4,4]],
    // one last cast, much too hard: it comes back round and catches him by his own horn
    escape:[[HIT,5,1],[{...UP,eye:'hurt',brow:-3},5,3],[{...OUT,tilt:-16,eye:'hurt',brow:-3},2,1,'in'],[{...OUT,tilt:-12,eye:'open',brow:1},7],[k=>({tilt:-6+wob(k,3),ra:236,rb:52,lineOn:0,eye:'wide',brow:5,open:4,hat:[0,-6,0]}),6,1],
      [(k,u)=>({tilt:-1080*Math.pow(u,1.5),up:7*Math.sin(u*3.14),eye:'hurt',rod:0,arm:0,lineOn:0,hatOn:0,wrap:1+u*5,blen:1-u*.45,fling:55*Math.sin(u*3.14),open:3,cs:wob(k,.7)}),24],[k=>({tilt:Math.sin(k*1.3)*(10-k),eye:'hurt',open:2,rod:0,arm:0,lineOn:0,hatOn:0,wrap:6,blen:.5}),7],[(k,u)=>({eye:'shut',brow:1,rod:0,arm:0,lineOn:0,hatOn:0,blen:.5*(1-u*2.2),wane:u,up:u*4,wrap:u<.3?6:0,stars:u<.2?3:u<.45?2:u<.7?1:0}),14],[(k,u)=>({eye:'shut',rod:0,arm:0,lineOn:0,hatOn:0,blen:0,wane:1,up:4,stars:0,sink:u*7}),9],[(k,u)=>({out:1,stars:0,sink:7+u*u*36,bankOn:u<.95?1:0}),14]]
  },{hits:{cast:52,full:50},shake:{arrive:45,cast:52,full:50},gone:108});

  // ---- what his moves leave behind
  const poseAt=(l,k)=>{for(const[q,d]of l){if(k<d)return q;k-=d}return l[l.length-1][0]},BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],seen=p=>{const q=place({...BASE,...p});return{...q,x:q.x+(p.dx||0)}};
  const fline=(p,a,b,sag)=>{const n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));for(let i=0;i<=n;i++){const t=i/n;p(mix(a[0],b[0],t),mix(a[1],b[1],t)+Math.sin(t*3.14)*sag,i%7===6?'#a9b6ea':'#eef3ff')}};
  const hook=(p,x,y)=>['..s','..s','..s','s.s','.s.'].forEach((r,j)=>[...r].forEach((c,i)=>c!=='.'&&p(x-2+i,y+j,j<2?'#ffffff':'#9fb2e6')));
  const tiny=(p,x,y,s,c=C.gold)=>{const m=s>2?['...w...','..www..','wwwwwwg','.wwwwg.','.wwwwg.','.wg.gg.']:s>1?['..w..','wwwwg','.wwg.','.g.g.']:s?['.w.','www','.w.']:['w'];m.forEach((r,j)=>[...r].forEach((q,i)=>q!=='.'&&p(x-(r.length>>1)+i,y-(m.length>>1)+j,q==='w'?c[2]:c[1])))};
  // the thing he hooks: a koi as big as a boat, made of comet
  const kois={},K1={w:['#7f9fe4','#c3dcff','#f4faff','#ffffff'],o:['#b8432e','#ef7638','#ffa550','#ffd890'],f:['#5f8fe0','#9fd0fa','#dcf2ff','#ffffff']};
  function koi(ang,flap){const a=Math.round(ang/12)*12,fl=((Math.round(flap)%4)+4)%4,id=a+'/'+fl;if(kois[id])return kois[id];const T=pxSheet(116,96),q=rad(a),bend=[0,.5,0,-.5][fl],sp=[];let x=0,y=0,th=0;for(let i=0;i<=46;i++){sp.push([x,y,th]);th=Math.PI+bend*Math.pow(i/46,1.4)*1.5;x+=Math.cos(th);y+=Math.sin(th)}
    const c=Math.cos(q),s=Math.sin(q),W=(u,v)=>[58+(u+18)*c-v*s,48+(u+18)*s+v*c],rr=t=>t<.12?6.5+t*32:t<.4?10.4+Math.sin((t-.12)*5)*1.4:Math.max(2.6,11.6-(t-.4)*15.5);
    const fin=(i,dv,L,sp2,g)=>{const[bx,by,bt]=sp[i],o=[];for(let k=-6;k<=6;k++){const an=bt+g+k/6*sp2,l=L*(1-Math.abs(k)*.045+(k%2?.0:-.08));for(let d=0;d<l;d+=.5){const X=bx+Math.sin(bt)*-dv+Math.cos(an)*d,Y=by+Math.cos(bt)*dv+Math.sin(an)*d+Math.sin(d*.22+fl*1.5)*d*.05;const[A,B]=W(X,Y);o.push([A,B,K1.f[k%2?(d>l*.75?3:2):(d>l*.6?1:0)]])}}T.part(o,1)};
    fin(45,0,30,.62,0);fin(45,0,20,.26,.2);fin(16,6,14,.42,-.5);
    { const[bx,by]=sp[12],o=[];for(let i=10;i<28;i++){const[X,Y,tt]=sp[i],h=(9+Math.sin((i-10)/18*3.14)*8)*(1),base=rr(i/46)-1;for(let d=0;d<h-base*0+2;d+=.5){const V=[X+Math.sin(tt)*(base+d)*1-d*.5,Y-Math.abs(Math.cos(tt))*(base+d)];const[A,B]=W(...V);o.push([A,B,K1.f[i%3===0?1:d>h-2?3:2]])}}T.part(o,1)}
    const o=[];for(let i=0;i<=46;i+=.5){const j=Math.floor(i),[X,Y,tt]=sp[j],t=i/46,R=rr(t);for(let v=-R;v<=R;v+=.5){const n=v/R,V=[X-Math.sin(tt)*v*-1,Y-Math.cos(tt)*v];const[A,B]=W(...V),up=-(n*(Math.cos(tt)<0?1:-1)),pat=Math.sin(t*13+1.2)+Math.sin(t*7+n*2.6)*.8-n*.25*(Math.cos(tt)<0?1:-1);const l=-.55*(Math.cos(tt)<0?-n:n)*-1+.35-(t-.3)*.1;const lit=(-n*Math.cos(tt))*-1;let k=lit<-.45?3:lit<.25?2:lit<.7?1:0;const ramp=pat>.75&&t>.08&&lit<.55?K1.o:K1.w;const sc=t>.2&&t<.9&&(Math.round(i)+Math.round(v)%2*2)%4===0&&Math.abs(n)<.75;o.push([A,B,ramp[Math.max(0,k-(sc?1:0))]])}}T.part(o,1);
    // face: a big round eye, a gill, and whiskers
    const hd=(u,v,k)=>{const[A,B]=W(u,v);T.part([[A,B,k]],0)};for(let u=-1;u<=1;u+=.5)for(let v=-1;v<=1;v+=.5){hd(-5+u*2.2,-2.5+v*2.2,Math.hypot(u,v)<1.05?'#ffffff':null);if(Math.hypot(u,v)<.8)hd(-4.4+u*1.4,-2.3+v*1.4,'#16204e')}hd(-4.9,-3.2,'#ffffff');for(let v=-5;v<=5;v++)hd(-12-Math.cos(v*.3)*2,v,K1.w[0]);for(let i=0;i<9;i++){hd(5-i*.2+Math.sin(i*.5+fl)*1.2,3+i,'#ffe27a');hd(1-i*.3+Math.sin(i*.5+fl)*1.2,5+i,'#ffe27a')}for(let u=0;u<4;u++)hd(6-u,2.4,'#8a3a4a');
    return kois[id]=T.done()}
  const KOI=k=>{if(k<52){const u=(k-44)/8;return[mix(-40,HX+6,u),mix(64,GY-17,u)-Math.sin(u*3.14)*52,-62+u*74,k]}if(k<60){const u=(k-52)/8;return[HX+6+u*2,GY-15-Math.abs(Math.sin(u*6.28))*7*(1-u*.4),(k%4<2?-8:10),k*2]}const u=(k-60)/13;return[HX+8+u*62-u*u*14,GY-16-u*30-u*u*96,mix(-16,-66,ss(u*1.6)),k*1.5]};
  const SKY=['#07050f','#0b0818','#110c23','#181130','#21173f','#2d1f51','#3d2a65','#533a7b','#6d5199','#8d72b8','#b39cd6','#d9c8ee','#f6ecff'];
  const skyAt=(x,y,up)=>SKY[cl(Math.floor(Math.min(y,64)/66*7.2+up+(BAY[y&3][x&3]/16-.5)*.55),0,12)];
  const halo=(p,x,y,r0,r1,n)=>{for(let j=Math.max(0,Math.floor(y-r1));j<Math.min(66,y+r1);j++)for(let i=Math.max(0,Math.floor(x-r1));i<=Math.min(199,x+r1);i++){const d=Math.hypot(i-x,j-y);if(d>r1)continue;const v=n*Math.min(1.9,1-(d-r0)/(r1-r0));if(v>.35)p(i,j,skyAt(i,j,v))}};
  const glow=(p,x0,y0,rx,ry,a)=>{const G=['#33488f','#5f8fdc','#a9d8fb','#e6f7ff','#ffffff'];for(let y=0;y<ST_H;y++)for(let x=0;x<=Math.min(199,x0+rx);x++){const v=(1-Math.hypot((x-x0)/rx,(y-y0)/ry))*a+(BAY[y&3][x&3]/16-.5)*.5;if(v>.4)p(x,y,G[Math.min(4,Math.floor(v))])}};
  // the tide: a sea of cloud heaped up by the moon's looking at it, lit from his side
  const TONE=['#5a58a2','#8583c6','#b6b7e6','#e2e4fa','#fffbe8'];
  function tide(p,k,back){const a=k-34;if(a<0||k>68)return;const u=cl(a/16),fall=cl((k-50)/5),ebb=cl((k-54)/13),xc=k<50?mix(196,44,Math.pow(u,1.25)):44-(k-50)*5,A=(k<50?mix(6,66,ss(u*1.05)):mix(66,14,ss(fall)))*(1-ebb),W2=k<50?mix(46,30,u):30+fall*46,base=mix(0,15,ss(u))*(1-ebb)+3*(1-ebb)-6*ebb,by=GY+(back?1:9);
    const top=x=>by+7-base-A*(back?.82:1)*Math.exp(-Math.pow((x-xc-(back?16:0))/(x<xc?W2*.62:W2*1.25),2));
    const puffs=(l,dark)=>{for(const[cx,cy,r]of l)for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=Math.hypot(i,j)/r;if(d>1||cy+j>ST_H)continue;const l2=(i*.5-j*.8)/r+Math.sqrt(1-d*d)*.42;p(cx+i,cy+j,TONE[cl((l2>1?4:l2>.62?3:l2>.12?2:l2>-.45?1:0)-dark,0,4)])}};
    for(let x=0;x<ST_W;x++)for(let y=Math.max(0,Math.floor(top(x)+5));y<ST_H;y++)p(x,y,TONE[back?0:1]);
    for(const[d,g,dk,s]of back?[[0,12,1,5],[13,14,1,6]]:[[0,10,0,2],[11,13,0,3],[25,15,1,4],[41,17,1,7],[58,18,1,8]]){const l=[];for(let x=-18;x<218;x+=g){const i=Math.round((x+18)/g),R=g*(.62+fxRand(i,s)*.62)+(d?0:A*.03);const X=x+fxRand(i,s+20)*g*.6+Math.sin(k*.17+i*1.3)*2,Y=top(X)+d+R*.6+fxRand(i,s+30)*4;if(d&&Y>ST_H+R)continue;l.push([X,Y,R])}
      if(!d&&!back&&A>22&&k<53)for(let i=0;i<9;i++){const q=i/8,an=rad(-80-q*185),R=A*.3;l.push([xc-A*.22+Math.cos(an)*R*1.2,by-A*.76+Math.sin(an)*R,(1-q*.6)*A*.15+2+fxRand(i,41)*2])}
      l.sort((m,n)=>m[1]-n[1]);puffs(l,dk)}}
  BOSS_BACK.moonfisher=function(p,mv,k,t){const q0=poseAt(MONSTERS.moonfisher.moves[mv]||MONSTERS.moonfisher.moves.idle,mv==='idle'?(t??k)%84:k),q={...BASE,...q0},s=seen(q);if(q.out>.5)return;
    const lit=q.full,w=q.wane;halo(p,s.x+(1-lit)*6,s.y,30,(56+lit*7)*(1-w*.15)+Math.sin((mv==='idle'?t??k:k)*TAU_/42)*1.5,(3.4+lit*2)*(1-w*.8));
    if(mv==='cast'&&k>=27&&k<47){const g=(k-26)/19;glow(p,-8,50+Math.sin(k*1.7)*3,14+g*66,24+g*52,5.6)}
    // a full moon washes the stars out of the sky
    if(mv==='full'){const o=k<30?0:k<56?cl((k-30)/5):cl(1-(k-56)/9);if(o>0)for(let y=0;y<GY;y++)for(let x=0;x<ST_W;x++){if(BAY[y&3][x&3]/16>=o)continue;const a=Math.atan2(y-s.y,x-s.x),ray=Math.sin(a*9+k*.03)+Math.sin(a*5-k*.05)*.6>.35?1:0,d=Math.hypot(x-s.x,y-s.y);if(y<66)p(x,y,skyAt(x,y,3.2+ray*1.1+Math.max(0,1-d/110)*2.6));else if(BAY[y&3][x&3]<(ray?5:3))p(x,y,ray?'#efe4f6':'#cfc6ee')}tide(p,k,true)}
  };
  BOSS_FX.moonfisher=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,mx=MON_AT_+4,q=mv==='idle'?null:poseAt(MONSTERS.moonfisher.moves[mv]||[[BASE,1]],k),s=q&&seen(q);
    if(mv==='arrive'){if(k<12)hook(p,98-4+4,-12+ss((k+1)/12*1.1)*104);puff(p,k-11,98,GY-4,8,BC.snow);bits(p,k-11,98,GY-6,8,BC.gold,{sp:2.4,up:2,seed:3,life:10});for(let i=0;i<4;i++)puff(p,k-18-i*7,98,GY-3,5,BC.snow,i);puff(p,k-45,mx-22,GY-4,13,BC.snow,2);puff(p,k-45,mx+24,GY-4,13,BC.snow,5);ring(p,k-45,mx,GY+1,18,80,BC.snow,.2,10);bits(p,k-45,mx,GY-14,26,BC.gold,{sp:4,up:2.6,seed:8,life:14});star(p,k-55,mx-20,16,7,BC.gold)}
    if(mv==='idle'){const t=k%84;if(t>=16&&t<44){const u=(t-16)/28;tiny(p,mx+40-6+Math.sin(u*9)*4,GY-26-u*62,u<.5?3:u<.75?2:u<.95?1:0);if(t%3===0)p(mx+34+Math.sin(u*9-1)*4,GY-18-u*62,'#ffe680')}if(t>=34&&t<44)puff(p,(t-34)%6,98,GY-2,4,BC.snow,t>39?2:1);bits(p,t-49,98,GY-5,9,BC.snow,{sp:2.2,up:2.2,seed:4,life:9});star(p,t-60,mx+36,GY-28,6,BC.gold)}
    if(mv==='cast'){
      if(k<13){const c=[s.tip[0]+8+Math.sin(k*.7)*3,s.tip[1]+20-k*.4];fline(p,s.tip,c,3);hook(p,c[0],c[1])}
      else if(k<17){const u=(k-12)/5,e=[mix(118,-10,u),mix(20,34,u)-Math.sin(u*3.14)*22];fline(p,s.tip,e,-18*(1-u));hook(p,e[0],e[1])}
      else if(k<46){const pull=k>=27;fline(p,s.tip,[-6,pull?42+Math.sin(k*2.1)*3:36],pull?0:9-Math.min(7,k-17));if(!pull&&(k===19||k===22))glint(p,k%3,s.tip[0],s.tip[1],3)}
      // whatever it is, it is very bright, and it is getting nearer
      if(k>=27&&k<46){bits(p,(k-27)%9,0,48,9,C.moon,{sp:4,up:1.5,seed:k>>3,life:9})}
      star(p,k-42,s.tip[0],s.tip[1],9,BC.gold);
      if(k>=44&&k<74){const[X,Y,a,f]=KOI(k);
        for(let i=26;i>0;i--){const t=k-i*.42;if(t<43.5||t<60&&t>=52)continue;const[x,y]=KOI(Math.max(44,t)),w=9*(1-i/27);for(let j=0;j<5;j++){const c=(fxRand(i+Math.floor(k)*3,j)-.5)*2;p(x-6+c*w,y+c*w*.8,['#ffffff','#bfe6ff','#7fb6f6','#ffe27a'][j%4]);if(i<18)p(x-5+c*w,y+c*w*.8,'#dff4ff')}}
        const g=koi(a,f/2);put(p,g,X-58,Y-48)}
      const b=k-52;star(p,b,HX+4,GY-10,26,C.moon.slice(1));ring(p,b,HX+4,GY+3,14,78,BC.snow,.22,11);for(const v of[-1,1]){puff(p,b,HX+4+v*24,GY,13,BC.snow,v+3);puff(p,b-1,HX+4+v*38,GY,9,BC.snow,v+8)}bits(p,b,HX+4,GY-14,40,BC.gold,{sp:5.2,up:3,seed:7,life:17});bits(p,b,HX+4,GY-14,24,['#5f8fe0','#9fd0fa','#dcf2ff','#ffffff'],{sp:4.2,up:3.4,seed:11,life:16});
      star(p,k-56,HX+6,GY-6,14,BC.gold);puff(p,k-56,HX+22,GY,9,BC.snow,2);bits(p,k-60,HX+8,GY-10,18,BC.gold,{sp:3.6,up:2.4,seed:15,life:13})}
    if(mv==='full'){glint(p,k-31,mx-17,GY-61,7,BC.gold);glint(p,k-31,mx+16,GY-61,7,BC.gold);tide(p,k,false);const b=k-50;ring(p,b,HX,GY-8,16,70,BC.snow,.5,9);bits(p,b,HX,GY-34,34,BC.snow,{sp:5,up:3,seed:5,life:15});for(const[a,c]of[[-26,-20],[22,-26],[0,-44],[34,-8]])puff(p,b-(a>0?1:0),HX+a,GY+c,13,BC.snow,a+30);bits(p,b,HX,GY-34,14,BC.gold,{sp:4,up:3,seed:9,life:15})}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){star(p,k,mx-12,GY-48,12,BC.gold);bits(p,k,mx-6,GY-46,24,BC.gold,{sp:4,up:1.4,g:.24,seed:2,life:14})}
    if(mv==='escape'){const horn=[mx-19,24];
      if(k>=5&&k<10){const c=[s.tip[0]+6,s.tip[1]+18];fline(p,s.tip,c,3);hook(p,c[0],c[1])}
      if(k>=10&&k<20){const u=(k-10)/9,a=rad(200+u*285),R=[70-u*36,46-u*14],e=u>=1?horn:[mix(mx-10,horn[0],u)+Math.cos(a)*R[0]*(1-u*u),mix(46,horn[1],u)+Math.sin(a)*R[1]*(1-u*u)];fline(p,s.tip,e,-10*(1-u));hook(p,e[0],e[1])}
      if(k>=19&&k<25){fline(p,s.tip,horn,0);glint(p,k-19,horn[0],horn[1],6)}
      // the rod and the hat go their own way
      if(k>=25&&k<44){const u=(k-25)/19,X=mx-40-u*34,Y=50-Math.sin(u*2.6)*34+u*44,a=k*.8;if(Y<GY)for(let i=-20;i<20;i++){const x=X+Math.cos(a)*i,y=Y+Math.sin(a)*i;p(x,y,i%9===0?C.rod[0]:C.rod[3]);p(x,y+1,C.rod[1])}}puff(p,k-42,mx-72,GY,7,BC.snow,4);
      if(k>=25&&k<49)for(let i=0;i<10;i++){const a=k*1.1+i*.63,r=42+i%3*4;if(k%2)p(s.x+Math.cos(a)*r,s.y+Math.sin(a)*r*.96,'#ffecb4');p(s.x+Math.cos(a-.08)*r,s.y+Math.sin(a-.08)*r*.96,'#a592c4')}
      if(k>=49&&k<56)for(let i=0;i<3;i++)tiny(p,s.x+Math.cos(k*.6+i*2.1)*26,s.y-34+Math.sin(k*.6+i*2.1)*6,2);
      // the basket is open and nobody is watching it
      for(let i=0;i<9;i++){const t0=56+i*2.4,u=(k-t0)/26;if(u<0)continue;const ex=100+i*11+fxRand(i,3)*8,ey=6+fxRand(i,4)*30,e=ss(Math.min(1,u)),X=mix(mx+34,ex,e)+Math.sin(u*8+i)*5*(1-e),Y=mix(GY-26,ey,e);if(u<1)tiny(p,X,Y,u<.5?3:u<.85?2:1);else{const tw=(k+i*7)%16;p(X,Y,'#ffffff');if(tw<9)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(X+a,Y+b,'#ffe680')}}
      // out, like a lamp
      const o=k-79;if(o>=0){glint(p,o,mx+30,GY-52,11,BC.gold);ring(p,o,mx+22,GY-52,6,34,BC.gold,1,7);if(o>3&&o<34)for(let i=0;i<14;i++){const u=(o-3)/31,v=i/14,X=mx+30+Math.sin(v*5+u*6)*(2+v*5),Y=GY-52-v*26*Math.min(1,u*2.4)-u*12;if(fxRand(i,2)>u*1.05){p(X,Y,'#b9b2de');p(X+1,Y,'#7f78b4')}}}}
  };
}
