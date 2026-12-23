'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The festival drum centipede: every drum this festival has ever had, walking in one row behind the oldest one.
// The oldest one has a lion's face and a moustache of two drumsticks. It cannot walk without playing, and it has never seen why it should.
{
  const C={red:['#6e1022','#c42436','#f0584c','#ffb08c'],blue:['#1c2a78','#2f56c8','#5c94f4','#b8dcff'],jade:['#0e5148','#1c9474','#4cd49c','#c4ffd8'],gold:['#8a5218','#dc9a28','#ffd350','#fff6b8'],skin:['#b88a5c','#ecd0a0','#fff0cc','#ffffff'],wood:['#7a4826','#c08448','#efc07c','#fff0c4'],leg:['#1a1c54','#30388c','#5460c8','#94a6f4'],straw:['#8a6428','#d0a248','#f4d47c','#fff4c0'],mane:['#8e9ccc','#d6e0f8','#ffffff','#ffffff'],fire:['#8e1c2c','#ec4030','#ff8a40','#ffd880'],ink:'#1c0c1e',hole:'#4a0c20'};
  const X0=146,N=9,Z=Math.round,lerp=(a,b,u)=>a+(b-a)*u,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=u=>{u=clamp(u);return u*u*(3-2*u)};
  const R=[17.5,12.4,11.8,12,12,11.6,11,10.2,8.6],COL=[C.red,C.blue,C.red,C.jade,C.red,C.blue,C.red,C.jade,C.red],CREST=[0,'#c42436','#2648b0','#c42436','#147a62','#c42436','#2648b0','#c42436','#2648b0'];
  // where the drums are when it stands: [across, height], the head first
  const REST=[-32,-61,-21,-40,-9,-25,5,-20,19,-20,31,-26,36,-41,29,-54,18,-61];
  // what is painted on a drum: three commas that chase each other
  const comma=(x,y,r,a)=>{for(let n=0;n<3;n++){const g=a+n*TAU_/3,hx=Math.cos(g)*r*.34,hy=Math.sin(g)*r*.34;if((x-hx)**2+(y-hy)**2<(r*.215)**2)return true;const d=Math.hypot(x,y)/r,t=((Math.atan2(y,x)-g)%TAU_+TAU_)%TAU_;if(t<2&&Math.abs(d-(.47+t*.05))<.115*(1-t/2.1))return true}return false};
  // one drum, seen a little from the side: the painted skin in front, the lacquer body behind it. hit = how hard it has just been struck
  const drum=(T,x,y,r,col,crest,a,hit,face)=>{const o=[],b=r*.42,K=Math.ceil(b);for(let k=K;k>0;k--)for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j),w=r+Math.sin(k/K*3.1)*1.4;if(d>w||(k>1&&d<w-2.6))continue;const l=-i/r*.5-j/r*.75;o.push([x+i+k,y+j-k*.42,k===K||k===K-3?C.gold[l>.3?3:l>-.3?2:1]:col[l>.55?3:l>0?2:l>-.6?1:0]])}T.part(o,1);
    const s=[],e=1+hit*.1;for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++){const d=Math.hypot(i,j)/e;if(d>r)continue;const l=(-i*.55-j*.8)/r;let c;if(d>r-2.3){const q=Math.floor((Math.atan2(j,i)+a+9)/(TAU_/(r>14?22:14)))%2;c=d>r-1?col[l>.2?2:l>-.5?1:0]:q?C.gold[l>0?3:2]:C.ink}else{c=C.skin[hit>.45&&d<r*.8?3:l>.62?3:l>-.28?2:l>-.75?1:0];if(d>r-3.4)c=C.skin[l>.2?1:0];if(crest&&comma(i,j,r,a))c=crest}s.push([x+i,y+j,c])}T.part(s,1)};
  // sheet on sheet, turned about a point
  const onto=(S,B,rot,px,py,m,bx,by)=>{const a=rad(rot),c=Math.cos(a),s=Math.sin(a),out=[];for(let y=-m;y<=m;y++)for(let x=-m;x<=m;x++){const X=Z(bx+x*c+y*s),Y=Z(by-x*s+y*c),v=B.g[Y]&&B.g[Y][X];if(v){const q=Z(py+y);if(q>=0&&q<112)out.push([Z(px)+x,q,v])}}S.part(out,1)};
  const EYES={fierce:['kkkk....','kkkkkk..','.kywwkk.','..kywkwk','...kkkk.'],shut:['........','k......k','.kk..kk.','..kkkk..'],wide:['..kkkk..','.kwwwwk.','kwwkkwwk','kwwkkwwk','.kwwwwk.','..kkkk..'],joy:['..kkkk..','.kk..kk.','k......k','........'],hurt:['kk....k.','..kk....','....kk..','..kk....','kk....k.'],back:['kkkk....','kkkkkk..','.kwwwkk.','.kwwwkkk','..kkkk..'],dizzy:['..kkkk..','.kwwwwk.','kwkkkwwk','kwkwkwwk','.kwwkwk.','..kkkk..']},flip=m=>m.map(r=>[...r].reverse().join(''));
  function lion(S,x,y,p){const{hr,jaw,eyes,mus,ph,hit0,hs,out}=p,B=bossSheet(),cx=100,cy=56,r=R[0]*hs;
    // the mane: white hair with fire at the ends
    for(let q=0;q<17;q++){const a=q*21.2-172,far=q%2,w=Math.sin(ph*TAU_/36+q*1.9)*7,L=(far?13.5:11)+Math.sin(q*2.3)*2;const g=rad(a);B.shard(cx+3+Math.cos(g)*(r-1),cy-1+Math.sin(g)*(r-1),L,8.4,a+w+(Math.cos(g)>0?6:-6),far?C.fire:C.mane,q%3?0:1)}
    drum(B,cx,cy,r,C.red,null,0,hit0,1);
    // two little gold horns, and the crest between them
    B.shard(cx-7,cy-r+3,11,5.4,-118,C.gold,1);B.shard(cx+9,cy-r+3,11,5.4,-58,C.gold,1);B.blob([[cx+1,cy-r+2.4,3.6,3.2,C.jade]],1).part([[cx,cy-r+1,C.jade[3]]],0);
    const P=(m,a,b,k)=>B.map(m,{k:C.ink,w:'#ffffff',y:C.gold[2],r:C.red[1],o:C.red[2],g:C.gold[2],h:C.hole,j:C.jade[1],J:C.jade[2],t:'#ff7a86'},Z(cx+a),Z(cy+b));
    // painted lines, as on the face of an actor
    P(['rr.....','.rrr...','...rrr.','.....rr'],-15,2);P(['.....rr','...rrr.','.rrr...','rr.....'],7,2);
    // brows of green cloud, eyes, nose
    P(['.JJJ.....','JjjJJJ...','jj.jJJJJ.','.....jjJJ'],-13,-12);P(['.....JJJ.','...JJJjjJ','.JJJJj.jj','JJjj.....'],4,-12);
    const E=EYES[eyes];P(E,-11,-7+(E.length<5?1:0));P(eyes==='back'||eyes==='dizzy'?E:flip(E),3,-7+(E.length<5?1:0));
    B.blob([[cx-3,cy+2.6,2.8,2.4,C.red],[cx+3,cy+2.6,2.8,2.4,C.red],[cx,cy+1,3.6,3,C.red,1]],1).part([[cx-3,cy+3,C.ink],[cx+3,cy+3,C.ink]],0);
    // the mouth: gold teeth, and behind them the dark inside of a drum
    {const o=[],h=2.4+jaw*8,w=9.4-jaw*1.4;for(let j=0;j<=h;j+=.8)for(let i=-w;i<=w;i+=.8){const v=j/h,e=Math.abs(i/w)**3+(v>.5?((v-.5)*2)**3:0);if(e>1)continue;const X=cx+i,Y=cy+7+j-(Math.abs(i)/w)**2*2;const ed=e>.72||j<.8;o.push([X,Y,ed?C.ink:j<3?(Math.floor((i+20)/2.4)%3===0?C.gold[0]:C.gold[Math.abs(i)<4?3:2]):h>6&&j>h-2.6?C.gold[Math.floor((i+20)/2.4)%3===0?0:2]:h>6&&j>h-5&&Math.abs(i)<5?'#ff6a78':C.hole])}B.part(o,0)}
    // the moustache: two good sticks
    for(const s of[-1,1]){const a=rad(s>0?14+mus:166-mus),q=[cx+s*(3+out),cy+4.6-out*.5],e=[q[0]+Math.cos(a)*19,q[1]+Math.sin(a)*19];B.limb(q,e,3,2.6,C.wood,1);B.blob([[e[0]+Math.cos(a)*1.4,e[1]+Math.sin(a)*1.4,2.9,2.9,C.wood]],1);B.part([[q[0]+Math.cos(a)*4,q[1]+Math.sin(a)*4,C.red[1]],[q[0]+Math.cos(a)*4,q[1]+Math.sin(a)*4+1,C.red[1]],[q[0]+Math.cos(a)*5,q[1]+Math.sin(a)*5,C.red[2]],[q[0]+Math.cos(a)*5,q[1]+Math.sin(a)*5+1,C.red[1]]],0)}
    onto(S,B,hr,x,y,42,cx,cy)}
  function draw(p){const{ox,oy,pts,beat,amp,sp,wk,step,legs,rad8,ph,arms,wcx,wcy,gone}=p,S=bossSheet();if(gone)return S.done();const G=BG_,at=i=>[X0+ox+pts[i*2],G+oy+pts[i*2+1]],pulse=i=>amp*Math.exp(-((i-beat)**2)*1.6);
    // paper streamers on the last drum
    if(rad8<.5&&legs>.3){const[x,y]=at(8);for(let n=0;n<4;n++){const o=[];for(let i=0;i<17;i++){const u=i/17,a=-1.9+n*.42+Math.sin(ph*TAU_/36+n-u*3)*.3,X=x+Math.cos(a)*i*1.1-u*u*9,Y=y-5+Math.sin(a)*i*1.05+u*u*9;const c=[C.red,C.mane,C.gold,C.blue][n];o.push([X,Y,c[2]],[X+1,Y,c[2]],[X,Y+1,c[1]],[X+1,Y+1,c[1]])}S.part(o,1)}}
    const foot=(i,s,far)=>{const[x,y]=at(i),r=R[i];let hx,hy,fx,fy,a=90;
      if(rad8>.5){const g=Math.atan2(y-(G+oy+wcy),x-(X0+ox+wcx))+s*.2;hx=x+Math.cos(g)*(r-3);hy=y+Math.sin(g)*(r-3);fx=x+Math.cos(g)*(r+4);fy=y+Math.sin(g)*(r+4);a=g*180/Math.PI}
      else{if(y+r<G-17||legs<.05)return;const w=wk+i*1.25+s*2.6;hx=x+s*5;hy=y+r-3;fx=x+s*6.5+Math.cos(w)*4.5*step;fy=Math.min(G-1,G-1-Math.max(0,Math.sin(w))*5*step+Math.min(0,oy)*1);if(legs<1)fy=lerp(hy,fy,legs)}
      S.limb([hx,hy],[fx,fy-(rad8>.5?0:1)],4,3.4,far?C.leg.map((c,q)=>C.leg[Math.max(0,q-1)]):C.leg,1);const c=Math.cos(rad(a-90)),d=Math.sin(rad(a-90)),o=[];for(let v=-1;v<=1;v++)for(let u=-5;u<=3;u++){if(v===-1&&(u<-3||u>2))continue;o.push([Z(fx+u*c-v*d),Z(fy+u*d+v*c),v===-1?(u===-2||u===0?C.red[1]:C.mane[u<0?2:1]):C.straw[v>0?(u%2?0:1):u<-1?3:2]])}S.part(o,1)};
    for(let i=8;i>0;i--){const[x,y]=at(i),q=pulse(i),r=R[i];for(const q of[1.15,.25])foot(i,q,1);drum(S,x,y,r,COL[i],CREST[i],rad(sp[i]),q);for(const q of[-.1,-1.1])if(rad8<.5||q<-1)foot(i,q+(rad8>.5?1.1:0),0);
      // a drum that is up in the air has hands instead of feet, and plays the next one
      if(arms>.3&&rad8<.5&&y+r<G-17&&i<8){const s=i>4?1:-1,h=[x+s*(r+1.5),y+5-q*3],g=rad(s<0?lerp(-128,150,q*.8+.05):lerp(-52,40,q*.8+.05));S.limb([x+s*(r-3),y+3],h,3.8,3.4,C.leg,1);const e=[h[0]+Math.cos(g)*10,h[1]+Math.sin(g)*10];S.limb([h[0]-Math.cos(g)*3,h[1]-Math.sin(g)*3],e,2.4,2.4,C.wood,1);S.blob([[e[0],e[1],2.2,2.2,C.wood]],1);S.blob([[h[0],h[1],2.6,2.5,C.skin]],1)}}
    const[x,y]=at(0);lion(S,x,y,{...p,hit0:pulse(0)});
    return clipGround(S).done()}
  const SP0=[0,20,75,130,185,240,295,350,45];
  const B0={ox:0,oy:0,pts:REST,beat:-9,amp:1,sp:SP0,wk:0,step:0,legs:1,rad8:0,ph:0,arms:1,wcx:2,wcy:-37,gone:0,hr:0,hs:1,jaw:0,eyes:'fierce',mus:0,out:0,dx:0,y:0,size:1};
  // ---- the shapes the row of drums can take
  const each=fn=>{const o=[];for(let i=0;i<N;i++){const[x,y]=fn(i,REST[i*2],REST[i*2+1]);o.push(x,y)}return o},mixP=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
  // everybody walks where the head has walked: along the snow, then up
  const TRAIL=[[5,-20],[-9,-25],[-21,-40],[-32,-61]],GAP=[0,24,43,58,73,88,103,118,132];
  const trail=q=>{if(q<=0)return[5-q,-20];let a=TRAIL[0];for(let i=1;i<4;i++){const b=TRAIL[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(q<=l)return[lerp(a[0],b[0],q/l),lerp(a[1],b[1],q/l)];q-=l;a=b}return a};
  const march=q=>each(i=>{const[x,y]=trail(q-GAP[i]);return[x,i?y:Math.min(y,-26-Math.max(0,Math.min(1,(q+40)/58))*12)]});
  // a wheel: eight drums round the old one. Its feet are its tread
  const wheel=t=>each(i=>i?[2+Math.cos(rad(90-(i-3)*45+t))*25.5,-42+Math.sin(rad(90-(i-3)*45+t))*25.5]:[2,-42]);
  const sway=(k,T,n=1)=>each((i,x,y)=>[x+Math.sin(k/T*TAU_*2-i*.55)*1.5*n,y+(i>2&&i<5?.6:1.3)*Math.cos(k/T*TAU_*2-i*.55)*n]);
  const spin=t=>SP0.map(v=>v+t),kick=(k,t0,w=3)=>k<t0?0:Math.exp(-(k-t0)/w);
  // the festival tune: don ... don ... don-don-don. And then somebody at the back, who was not listening
  const TI=72,TUNE=[2,18,34,41,48],IDLE=k=>{const t0=TUNE.filter(t=>t<=k).pop()||-26,late=k>=60,b=late?8:(k-t0)*1.15,h=late?0:kick(k,t0),look=k>=61&&k<69;
    return{pts:sway(k,TI).map((v,i)=>i===1?v+h*3:i===0?v-h*1.5:late&&i===17?v+kick(k,60)*3:v),beat:b,amp:late?kick(k,60,5)*1.2:1,mus:-14+h*36,jaw:look?.1:.25+h*.45,eyes:look?'wide':'fierce',hr:h*-5+(look?7:0),ph:k,wk:k/TI*TAU_*5,step:.35,sp:SP0}};
  const HIT={pts:each((i,x,y)=>[x+[17,12,5,2,2,3,5,7,9][i],y+[-4,-5,-3,0,0,-2,1,5,8][i]]),hr:24,jaw:1,eyes:'hurt',mus:-52,arms:1,ph:4};
  const UPP=each((i,x,y)=>[x+[11,7,2,1,0,1,-1,-2,-1][i],y+[-1,-4,-3,1,1,1,-2,-4,-6][i]]),DOWN=each((i,x,y)=>[x+[-9,-6,-3,-1,0,0,1,2,3][i],y+[11,5,2,1,0,0,2,3,4][i]]);
  // three strokes. Each one runs down the row, from drum to drum, into the ground
  const ST=[20,28,36],WAVE=21,BLOW=41,CURL=10,ROLL=23,BUMP=36;
  const stroke=k=>{const t=k%8,h=Math.exp(-t/2.4),q=t*1.05;return{pts:mixP(UPP,DOWN,t<1?.8:t<5?1-(t-1)*.12:Math.max(0,.52-(t-4)*.17)).map((v,i)=>i%2?v-6*Math.exp(-(((i-1)/2-q)**2)*.8):v),beat:q,amp:1.5,mus:t<4?26-t*6:-58,out:t<4?0:8,jaw:t<5?1-t*.1:.2,eyes:'fierce',hr:t<4?-13+t*2:4,ph:20+k,wk:k*.8,step:t<3?.9:.2}};
  // the end: the row falls down, and every drum goes home by itself
  const LINE=i=>[-38+i*12.4,-(i?R[i]:22)],goAt=i=>i?39+(8-i)*2:62;
  const leave=k=>{const p=[],sp=[];for(let i=0;i<N;i++){const[x,y]=LINE(i),t=Math.max(0,k-goAt(i)),d=t*t*.42+t*1.2;p.push(x+Math.min(190,d),y-Math.abs(Math.sin(t*.42))*(i%2?5:2.5)*Math.min(1,t/3));sp.push(SP0[i]+d/R[i]*57)}return{pts:p,sp}};
  MONSTERS.drumcentipede=boss4(draw,B0,{
    // you hear it before you see it. It is a very long time before all of it is there
    arrive:[[(k,u)=>({pts:march(lerp(-112,58,1-(1-u)**1.25)),wk:-k*.95,step:1,beat:(k%7)*1.4,amp:1,mus:-14+kick(k%7,0)*36,jaw:.2+kick(k%7,0)*.4,ph:k,hr:Math.sin(k*.9)*4,arms:0}),36],[{pts:UPP,mus:-46,eyes:'shut',jaw:0,hr:7,ph:36},7,6],[k=>({pts:DOWN,mus:24,jaw:1,eyes:'wide',hr:-12,beat:k*1.2,amp:1.5,ph:43+k}),8,1],[k=>IDLE(TI-7+k),7,5]],
    idle:[[k=>IDLE(k),TI,3]],
    // the sticks go up. Nobody breathes. DON. DON. DON
    beat:[[{pts:UPP,mus:-58,out:9,eyes:'shut',jaw:0,hr:8,beat:-9,ph:5},9,8],[k=>({pts:UPP.map((v,i)=>v+(i%2?0:wob(k+(i>>1),.5))-(i<4?u8(k):0)),mus:-60-k,out:10,eyes:'fierce',jaw:0,hr:9+k*.2,beat:-9,ph:9+k}),ST[0]-9,2],[k=>stroke(k),24],[k=>({pts:sway(0,TI),ph:44+k,mus:10-k*2,jaw:.5,eyes:'joy',beat:-9}),12,7],[k=>IDLE(TI-8+k),8,5]],
    // it bites its own tail, more or less, and comes to you the fast way
    roll:[[k=>({pts:mixP(REST,wheel(0),ease((k+1)/CURL)),rad8:k>6?1:0,legs:k>6?1:1-k/7,arms:0,eyes:'fierce',mus:-30,ph:k}),CURL],[k=>{const t=-(k*k)*1.35;return{ox:k*.6+wob(k,.6),pts:wheel(t),sp:spin(t),rad8:1,arms:0,eyes:'fierce',jaw:.1,mus:-30-k,hr:wob(k,2),ph:10+k}},ROLL-CURL],[(k,u)=>{const t=-228-k*36;return{ox:lerp(8,-76,u**1.35),oy:-Math.abs(Math.sin(u*6.28))*5,pts:wheel(t),sp:spin(t),rad8:1,arms:0,eyes:'fierce',jaw:1,mus:-50,hr:wob(k,3),ph:23+k}},BUMP-ROLL],
      [(k,u)=>{const t=-696+(1-(1-u)**2)*336;return{ox:lerp(-76,0,1-(1-u)**1.7),oy:-Math.abs(Math.sin(u*TAU_))*(u<.5?9:5),pts:wheel(t),sp:spin(t),rad8:1,arms:0,eyes:'dizzy',jaw:.7,mus:-20+wob(k,16),hr:Math.sin(k*.8)*12,ph:36+k}},19],[k=>({pts:mixP(wheel(0),REST,ease((k+1)/9)),rad8:k<3?1:0,legs:k<3?1:Math.min(1,(k-2)/5),arms:0,eyes:'dizzy',jaw:.4,mus:-10,ph:55+k}),9],[k=>({pts:sway(k*2,TI,2.4),eyes:'dizzy',jaw:.4,mus:8+Math.sin(k)*8,hr:Math.sin(k*.6)*10,ph:64+k}),9,3],[k=>IDLE(TI-5+k),5,4]],
    hurt:[[HIT,5,1],[{...HIT,pts:mixP(REST,HIT.pts,.4),hr:-7,eyes:'dizzy',jaw:.5,mus:10,ph:9},4,2],[k=>IDLE(TI-4+k),4,3]],
    // it plays on, slower. Slower. Then the row falls over, and the drums roll home, the small ones first. The old one plays one last, very small, don
    escape:[[HIT,5,1],[k=>({pts:sway(k*2,TI,2.6),eyes:'dizzy',jaw:.5,mus:Math.sin(k*.8)*14,hr:Math.sin(k*.6)*11,ph:9+k}),8,4],[k=>({pts:each((i,x,y)=>[x,y+k*.35*(i<3||i>4?1:.2)]),beat:(k%8)*.9,amp:.8-k*.04,mus:-10+kick(k%8,0)*(26-k),eyes:'shut',jaw:.2,hr:-3-k*.5,ph:17+k}),16,4],[k=>({...leave(29+k),legs:Math.max(0,1-k/3),arms:0,eyes:'hurt',jaw:.6,mus:-30,hr:-8,ph:33+k}),9,5,'in'],[k=>({...leave(38+k),legs:0,arms:0,eyes:k<9?'shut':'wide',jaw:.1,mus:6,hr:0,ph:42+k}),15],
      [k=>({...leave(53+k),legs:0,arms:0,eyes:'joy',jaw:.3,mus:k<4?-24:-24+kick(k,4,2)*46,beat:0,amp:k<4?0:kick(k,4,3),ph:57+k}),9],[k=>{const l=leave(62+k);return{...l,legs:0,arms:0,eyes:'joy',jaw:.3,mus:-6,hr:(l.pts[0]-LINE(0)[0])/18*57,ph:66+k}},20],[{gone:1,size:.01},2]]
  },{hits:{beat:BLOW,roll:BUMP},shake:{beat:ST[0],roll:BUMP},gone:84});
  MONSTERS.drumcentipede.base=B0;
  function u8(k){return Math.min(2,k*.2)}

  const L=MONSTERS.drumcentipede.moves,poseAt=(mv,k)=>L[mv][clamp(Math.floor(k),0,L[mv].length-1)][0],NOTE=[['...k','...kk','...k.k','...k','.kkk','kkkk','.kk'],['..kkkk','..k..k','..k..k','..k..k','.kk.kk','kkkkkk','.k..k']],
    DO=['..ww...w.w','..ww...w.w','..ww......','..wwww....','..ww.www..','..ww...w..','..ww......','..ww......','..ww......'],NN=['ww.......','.www....w','...w....w','.......ww','......ww.','.....ww..','...www...','wwww.....','ww.......'];
  const note=(p,x,y,n,c)=>NOTE[n&1].forEach((r,j)=>[...r].forEach((h,i)=>{if(h==='k'){p(x+i+1,y+j+1,C.ink);p(x+i,y+j,c)}}));
  // DON, in letters as big as the sound
  const don=(p,k,x,y,m)=>{if(k<0||k>7)return;const o=k<2?wob(k,1):0;for(const[g,d]of[[DO,0],[NN,12]])g.forEach((r,j)=>[...r].forEach((h,i)=>{if(h!=='w')return;for(let b=0;b<m;b++)for(let a=0;a<m;a++){const X=x+(i+d)*m+a+o,Y=y+j*m+b-k*.5;if(k>5&&(X+Y)%2)continue;p(X+1,Y+1,C.ink);p(X+2,Y+1,C.ink)}}));for(const[g,d]of[[DO,0],[NN,12]])g.forEach((r,j)=>[...r].forEach((h,i)=>{if(h!=='w')return;for(let b=0;b<m;b++)for(let a=0;a<m;a++){const X=x+(i+d)*m+a+o,Y=y+j*m+b-k*.5;if(k>5&&(X+Y)%2)continue;p(X,Y,k<1?'#ffffff':j<4?C.gold[3]:C.gold[2])}}))};
  // half a ring of sound, thick in the middle
  const boom=(p,x,y,r,c,w)=>{for(let a=110;a<=250;a+=1.4){const g=rad(a),t=w*(1-Math.abs(a-180)/76);for(let q=0;q<t;q++)p(x+Math.cos(g)*(r+q),y+Math.sin(g)*(r+q)*.86,q<1?c[1]:q<2?c[2]:c[3])}};
  BOSS_FX.drumcentipede=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,P=poseAt(mv,k),at=i=>[X0+P.ox+P.pts[i*2],GY+P.oy+P.pts[i*2+1]];
    const tune=(t,x,y,n)=>{if(t<0||t>16)return;note(p,x+Math.sin(t*.5+n)*3-t*.7,y-t*1.7,n,t<12?[C.gold[2],'#ffffff',C.red[2],C.blue[2]][n&3]:C.gold[1])};
    if(mv==='arrive'){for(let n=0;n<5;n++){const t=k-n*7;if(t>=0&&t<7&&k<36){const[x,y]=poseAt(mv,n*7).pts;tune(t*1.6,Math.min(190,X0+x-6),GY+y-22,n)}}if(k<36)for(let i=2;i<9;i++){const[x]=at(i);if(x<204&&(k+i*2)%7===0)for(let q=0;q<4;q++)p(x+q*2-3,GY-1-q%2,'#ffffff')}
      for(let i=0;i<8;i++)puff(p,k-4-i*4,196-i*8,GY,5,BC.snow,i);star(p,k-43,X0-42,GY-52,15,C.gold);don(p,k-43,18,16,2);for(const d of[0,3])if(k>=43+d&&k<53+d)boom(p,X0-40,GY-50,14+(k-43-d)*7,C.gold,3);ring(p,k-44,X0,GY+3,20,80,BC.snow,.18,10);puff(p,k-43,X0-20,GY,9);puff(p,k-43,X0+36,GY,9,BC.snow,4)}
    if(mv==='idle'){const q=k%TI;TUNE.forEach((t,n)=>tune(q-t,X0-44+n*5,GY-78,n));tune(q-60,X0+16,GY-74,2);if(q>=60&&q<65){const[x,y]=at(8);for(let a=0;a<6;a++)p(x+Math.cos(a)*(11+q-60),y+Math.sin(a)*(11+q-60),'#ffffff')}
      for(const t of TUNE){const u=q-t;if(u>=0&&u<5){const[x,y]=at(0);for(const s of[-1,1])for(let a=0;a<3;a++)p(x+s*(24+u*2),y+4+(a-1)*(3+u),'#ffffff')}}}
    if(mv==='beat'){if(k>8&&k<ST[0])for(let i=0;i<9;i++){const u=((k-9)*.12+i*.37)%1,a=rad(118+i*5%9*18),r=56*(1-u*u)+25,L=5+u*8;for(let q=0;q<L;q++){const X=X0-21+Math.cos(a)*(r+q),Y=GY-62+Math.sin(a)*(r+q)*.8,c=q<L*.35?'#ffffff':q<L*.7?C.gold[3]:C.gold[2];p(X,Y,c);if(q<L*.5)p(X,Y+1,c)}}
      ST.forEach((t,n)=>{const u=k-t;star(p,u,X0-42,GY-46,n===2?20:15,C.gold);don(p,u,[16,30,8][n],[14,8,4][n],n===2?3:2);for(const d of[0,3])if(u>=d&&u<d+13)boom(p,X0-42,GY-46,14+(u-d)*8,n%2?C.red:C.gold,n===2?4:3);
        // the beat, going down the row
        if(u>=0&&u<8){const i=clamp(Z(u*1.05),0,8),[x,y]=at(i);ring(p,1,x,y,R[i],R[i]+7,C.gold,1,5);if(i===3)puff(p,0,x,GY,8)}
        // and the ground, which passes it on
        const v=u-3;if(v>=0&&v<22){const X=X0-6-v*6.1;for(let c=0;c<4;c++){const x=X+c*7,h=(24-c*5)*Math.min(1,v/4)*(x<HX-14?0:1)*(n===2?1.25:1);for(let i=-5;i<=5;i++){const w=h*(1-(i/5.4)**2)*(.85+.15*Math.sin(i*2+k));for(let j=0;j<w;j++)if(w-j>2||(i+j+k)%2)p(x+i,GY+2-j,j>w-3?'#ffffff':i<-1?'#f2f8ff':i<2?'#cfe0fa':'#a4bdea')}}if(X>HX-14)for(let q=0;q<3;q++)p(X-4+q*5,GY-26-((k*3+q*5)%9),q%2?C.gold[2]:'#ffffff')}
        star(p,k-BLOW-n*8,HX+10,GY-24,18,C.gold);bits(p,k-BLOW-n*8,HX+8,GY-10,26,BC.snow,{sp:4.4,up:4,seed:n+3,life:15});ring(p,k-BLOW-n*8,HX+8,GY+2,8,42,BC.snow,.22,8)});
      for(let n=0;n<6;n++)tune(k-46-n*2,X0-50+n*12,GY-70,n)}
    if(mv==='roll'){const cx=X0+P.ox+2;puff(p,k-CURL+2,cx-14,GY,8);puff(p,k-CURL+2,cx+14,GY,8,BC.snow,4);
      if(k>=CURL&&k<BUMP){const n=k<ROLL?(k-CURL)*1.6:16;for(let i=0;i<n;i++){const u=(k*.21+i*.37)%1,X=cx+14+u*(k<ROLL?34:52),Y=GY-Math.sin(u*2.6)*(9+i%5*5);p(X,Y,'#ffffff');p(X+1,Y,'#d6e6fb');p(X,Y+1,'#d6e6fb')}
        // speed: arcs that lie round the wheel
        const v=clamp((k-CURL)/10);for(let q=0;q<5;q++){const a0=-k*(k<ROLL?24:36)+q*72;for(let a=0;a<46*v;a+=2){const g=rad(a0+a),r=43+q%2*2,Y=GY+P.oy-42+Math.sin(g)*r;if(Y<GY)p(cx+Math.cos(g)*r,Y,a<30?C.gold[2]:'#ffffff')}}}
      if(k>=ROLL&&k<BUMP+2)for(let i=0;i<7;i++){const X=cx+46+(i*13)%22,Y=GY-10-i*10;for(let q=0;q<16;q++)p(X+q,Y,q<8?'#ffffff':'#bcd2f6')}
      for(let i=0;i<4;i++)puff(p,k-ROLL-i*3,X0+26-i*22,GY,8,BC.snow,i);star(p,k-BUMP,HX+16,GY-28,24,C.gold);don(p,k-BUMP,4,12,2);ring(p,k-BUMP,HX+18,GY+3,14,74,BC.snow,.2,10);bits(p,k-BUMP,HX+14,GY-20,40,BC.snow,{sp:5,up:3.4,seed:9,life:16});for(let i=0;i<5;i++)puff(p,k-BUMP,HX-10+i*13,GY,10-i,BC.snow,i);
      puff(p,k-BUMP-10,X0-40,GY,9);puff(p,k-BUMP-19,X0,GY,9);for(let n=0;n<4;n++)tune(k-BUMP-2-n*3,60+n*18,GY-54,n);
      if(k>=BUMP+4&&k<BUMP+37){const[x,y]=at(0);for(let i=0;i<3;i++){const a=k*.4+i*2.1;star(p,1,x+Math.cos(a)*24,y-22+Math.sin(a)*5,3,C.gold)}}}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){star(p,k,X0-34,GY-54,13,C.gold);bits(p,k,X0-28,GY-54,20,[...C.gold.slice(1),C.red[2]],{sp:3.8,seed:2});for(let n=0;n<4;n++){const u=k-n;if(u>=0&&u<13)note(p,X0-40+(n-1.5)*u*2.2,GY-66-u*2.4+u*u*.24,n,[C.gold[2],'#ffffff',C.red[2],C.blue[2]][n])}}
    if(mv==='escape'){for(const[t,n]of[[13,0],[21,1]])tune(k-t,X0-40,GY-76,n);for(let i=0;i<9;i++){puff(p,k-36-(i%3),X0+LINE(i)[0],GY,6,BC.snow,i);const u=k-goAt(i);if(u>2&&u<20&&u%4===0)puff(p,0,X0+LINE(i)[0]+u*u*.42,GY,4,BC.snow,i)}
      ring(p,k-36,X0+8,GY+3,20,76,BC.snow,.16,9);don(p,k-57,X0-60,GY-62,1);tune(k-57,X0-52,GY-40,0);for(let i=0;i<4;i++)puff(p,k-64-i*3,X0-36+i*i*5+i*6,GY,6,BC.snow,i)}
  };
}
if(typeof module!=='undefined')module.exports={};
