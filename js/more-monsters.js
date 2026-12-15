'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('./monster-art.js'));
// Three more monsters, drawn and shaded like the first three: a cat that will not leave its heated table, a paper
// lantern with a very long tongue, and a pine tree that is sure nobody has noticed it.
const MORE_C={
  quilt:['#3a2463','#57378f','#7a54b8','#a585dc'],gold:['#a8701c','#e0a02e','#ffd25e','#fff0b0'],wood:['#4a2618','#7a4426','#a8683a','#d39a5e'],
  tabby:['#a8541c','#df8430','#f9ab52','#ffd08a'],cream:['#d9b58e','#f6ddb8','#fff3dc','#ffffff'],mikan:['#c4560f','#f08019','#ffa636','#ffd27a'],
  paper:['#b5381f','#ee7a2c','#ffb94a','#fff0a8'],cold:['#3f4c7a','#6d7dae','#a3b2d6','#d5def2'],tongue:['#a82850','#e04a74','#ff7f9c','#ffb4c4'],
  pine:['#12382f','#1f5c40','#358453','#6bb56a'],bark:['#3d2622','#65402f','#8f6040','#b98656'],
};

// ---- Kotatsu cat: a low table with a thick quilt, oranges on top, and a sleepy cat that comes out only as far as it must
const CAT_EYES={sleepy:['kkk....kkk','.gk.....gk'],open:['.kk....kk.','kgwk..kgwk','kggk..kggk','.kk....kk.'],wide:['.kkk..kkk.','kgwwk.kgwk','kgkkk.kgkk','kggk..kggk','.kk....kk.'],shut:['..........','k..k..k..k','.kk....kk.'],hurt:['k.......k.','.kk...kk..','k.......k.'],smug:['..........','.kk....kk.','k..k..k..k']};
function kotatsuCat(p){
  const{x=0,y=0,sq=0,tilt=0,head=1,hy=0,eyes='sleepy',open=0,feet=null,paw=0,fruit=3,turn=0,ear=0,hem=0}=p,C=MORE_C,S=pxSheet(),X=MON_X+x+4,top=MON_G-22+sq-y,T=pxSheet(),low=MON_G-1-y;
  // paws under the hem when it walks
  if(feet)feet.forEach((f,i)=>{const fx=X-17+i*11.5+f;S.limb([fx,low-4],[fx,MON_G-2-Math.max(0,f>0?2:0)],5,4,C.tabby,1).limb([fx-2,MON_G-1.5-(f>0?2:0)],[fx+1,MON_G-1.5-(f>0?2:0)],3.4,3.4,C.cream)});
  const q=[];for(let j=0;j<=low-top;j++){const u=j/(low-top),half=19+u*8+u*u*3+sq*.4;for(let i=-Math.ceil(half);i<=half;i++){
    const wave=Math.sin(i*.42+hem)*1.6*u;if(i<-half||top+j>low+wave-1.2&&u>.8)continue;
    const fold=Math.sin(i*.42+1.1+hem*.6)*u*.8-i/half*.5+.15-u*.12,t=fold>.62?3:fold>.02?2:fold>-.55?1:0,a=Math.round(i/(1+u*.35)),b=j;
    let c=C.quilt[t];if(u>.84)c=C.cream[Math.max(0,t-1)];else if(((a+40)%10===5&&b%8===3)||((a+40)%10===0&&b%8===7))c=C.gold[t];else if(((a+40)%10===5&&Math.abs(b%8-3)===1)||(Math.abs((a+40)%10-5)===1&&b%8===3))c=C.gold[Math.max(0,t-1)];
    q.push([X+i,top+j,c])}}
  T.part(q,0);
  // the table top, seen a little from above
  const w=[];for(let j=-5;j<=1;j++)for(let i=-24;i<=24;i++){const cut=j<-1?Math.abs(i)-(22+(j+5)*.5):0;if(cut>0)continue;w.push([X+i,top+j,j<-1?C.wood[(i*3+j*7+90)%17===0?1:j===-5||i<-12?3:2]:C.wood[j===-1?1:0]])}T.part(w,1);
  // oranges, each with its leaf
  const pile=[[-2,-8],[8,-8],[3,-13]].slice(0,fruit);for(const[a,b]of pile){T.blob([[X+a+3,top+b,5,4.4,C.mikan]],1).part([[X+a+2,top+b-4,MON_C.leaf[2]],[X+a+3,top+b-4,MON_C.leaf[1]],[X+a+3,top+b-5,MON_C.leaf[3]],[X+a+4,top+b-5,MON_C.leaf[2]]])}
  if(head>0){
    const H=pxSheet(),cx=X-17-head*7,cy=Math.round(low-9+hy),out=Math.round((1-head)*8);
    // paws tucked under the chin, or one stretched out for a swat
    H.blob([[cx+9,cy+3,9,7,C.tabby]],0);
    H.blob([[cx,cy,11.5,8.6,C.tabby,1],[cx-3,cy+3.4,6.5,4.6,C.cream,3]],0,(a,b,t,nx,ny)=>{const d=a-cx;return b<cy-3&&(Math.abs(d)<.6||Math.abs(Math.abs(d)-3)<.6&&b<cy-4.5)?C.tabby[0]:d>7.5&&(b-cy+20)%4<1.2&&b>cy-3?C.tabby[0]:null});
    const e=ear?['nn.....','nnnn...','n2pnnn.']:['..n....','.nnn...','.n2nn..','n2ppnn.','n2pp2nn'],k={n:C.tabby[0],2:C.tabby[2],p:'#ffb4b4',k:MON_C.coal[0],g:'#8fd06a',w:'#ffffff',m:'#b4455e',P:'#f08a9a'};
    H.map(e,k,cx-11,cy-12+(ear?3:0)).map(e.map(r=>[...r].reverse().join('')),k,cx+4,cy-12+(ear?3:0));
    H.map(CAT_EYES[eyes],k,cx-8,cy-3);H.part([[cx-4,cy+2,k.P],[cx-3,cy+2,k.P],[cx-2,cy+2,k.P],[cx-3,cy+3,k.P]]);
    if(open)H.map(['.kkkkk.','kmmmmmk','kmPPPmk','.kkkkk.'].slice(0,open+2),k,cx-6,cy+4);else H.map(['k..k..k','.kk.kk.'],k,cx-6,cy+4);
    for(const[a,b]of[[-13,1],[-14,4],[7,2],[8,4]])H.part([[cx+a,cy+b,C.cream[3]],[cx+a+1,cy+b,C.cream[3]],[cx+a+2,cy+b,C.cream[2]]]);
    if(paw)H.limb([cx-5,cy+7],[cx-8-paw,cy+6-paw*.5],6,5.5,C.tabby,1).blob([[cx-9-paw,cy+5-paw*.5,4.2,3.8,C.cream]],0).blob([[cx+3,cy+8,4,2.6,C.cream]],1);
    else H.blob([[cx-6,cy+8,4,2.6,C.cream],[cx+2,cy+8,4,2.6,C.cream]],1);
    const dark=[];for(let j=2;j<low-top;j++)for(let i=-22-j*.1;i<=-6;i++)dark.push([X+i,top+j,i<-20?C.cream[1]:'#1d1238']);if(head>.3)T.part(dark,0);
    S.lay(T,0);S.part(H.g.flatMap((r,b)=>r.flatMap((c,a)=>c&&a+out<X-2+head*2&&b<MON_G?[[a+out,b,c]]:[])),1);
    // the quilt lies over its neck
    const f=[];for(let j=0;j<=low-top-2;j++){const u=j/(low-top-2),l=X-13+u*u*7,r=X-5+u*5;for(let i=l;i<=r;i++){const v=(i-l)/(r-l);f.push([i,top+2+j,v<.18?C.cream[2]:v<.32?C.quilt[3]:v<.62?C.quilt[2]:C.quilt[1]])}}if(head>.5)S.part(f,1);
  }else S.lay(T,0);
  const o=pxSheet();return tilt?o.lay(S,tilt,X,MON_G-2).done():S.done();
}

// ---- Paper lantern: it floats, it glows, and it keeps its tongue in only when it has to
const LAMP_EYES={open:['..kkkk....kkkk..','.kwwwwk..kwwwwk.','kwwwwwwkkwwwwwwk','kwkkwwwkkwkkwwwk','kwkswwwkkwkswwwk','kwkkwwwkkwkkwwwk','.kwwwwk..kwwwwk.','..kkkk....kkkk..'],sly:['................','................','kkkkkkkkkkkkkkkk','kwkkwwwkkwkkwwwk','kwkswwwkkwkswwwk','kwkkwwwkkwkkwwwk','.kwwwwk..kwwwwk.','..kkkk....kkkk..'],shut:['................','................','................','k......kk......k','.kk..kk..kk..kk.','...kk......kk...'],wide:['..kkkk....kkkk..','.kwwwwk..kwwwwk.','kwwwwwwkkwwwwwwk','kwwwwwwkkwwwwwwk','kwwkwwwkkwwkwwwk','kwwwwwwkkwwwwwwk','.kwwwwk..kwwwwk.','..kkkk....kkkk..'],hurt:['................','kk............kk','..kkk......kkk..','.....kk..kk.....','..kkk......kkk..','kk............kk']};
function paperLantern(p){
  const{x=0,y=7,sq=0,tilt=0,eyes='open',tongue=7,curl=0,lit=1,sway=0,fold=0}=p,C=MORE_C,S=pxSheet(),X=MON_X+x,L=pxSheet(),ry=(17-sq)*(1-fold),rx=15+sq*.5+fold*3,cy=MON_G-7-y-ry,R=lit?C.paper:C.cold,K=MON_C.coal;
  // the tassel hangs and swings behind
  L.limb([X,cy+ry+2],[X+sway,cy+ry+6],1.6,1.6,C.gold).limb([X+sway,cy+ry+6],[X+sway*1.8,cy+ry+11],3.4,4.4,MON_C.red,1);
  const b=[];for(let j=-Math.ceil(ry);j<=ry;j++)for(let i=-Math.ceil(rx);i<=rx;i++){
    const v=j/(ry+.5),half=rx*Math.sqrt(Math.max(0,1-Math.abs(v)**2.6*.62)),step=fold?2:5,rib=(j+Math.ceil(ry)+50)%step===0,bump=rib?-.9:0;if(Math.abs(i)>half+bump)continue;
    const d=Math.hypot(i/rx+.12,v*.85-.08),t=lit?(d<.42?3:d<.74?2:d<.97?1:0):(i/rx*.5+v*.6<-.35?3:i/rx*.5+v*.6<.1?2:i/rx*.5+v*.6<.5?1:0);
    b.push([X+i,cy+j,rib?R[Math.max(0,t-1)]:R[t]])}
  L.part(b,0);
  for(const[yy,s]of[[cy-ry-1,-1],[cy+ry+1,1]]){const r=[];for(let j=-1;j<=1;j++)for(let i=-9;i<=9;i++)if(Math.abs(i)<9-(j*s>0?1:0))r.push([X+i,yy+j,j===-1?K[3]:i<-4?K[2]:K[1]]);L.part(r,1)}
  // snow on the cap, and the ring it hangs by
  const ty=cy-ry-3;L.limb([X-3,ty],[X-2,ty-5],1.6,1.6,K).limb([X-2,ty-5],[X+2,ty-5],1.6,1.6,K).limb([X+2,ty-5],[X+3,ty],1.6,1.6,K).blob([[X-4,ty+.5,5,2.4,MON_C.snow],[X+3,ty+.6,5.5,2,MON_C.snow]],1);
  const k={k:K[0],w:'#ffffff',m:'#5e1428',r:C.tongue[1]},ex=X-11,ey=Math.round(cy-9);k.s='#ffffff';
  if(!fold||fold<.4)L.map(LAMP_EYES[eyes],k,ex,ey);
  // the mouth is a tear along one rib
  const my=Math.round(cy+ry*.28);if(fold<.4)L.map(['cc..............cc','cc..............cc'],{c:lit?'#ff8f6a':C.cold[1]},X-12,my-1).map(tongue>0?['kkkkkkkkkkkkkkk','.kmmmmmmmmmmmk.','..kmmmmmmmmmk..','...kkkkkkkkk...']:['k.............k','.kkkkkkkkkkkkk.'],k,X-10,my);
  S.lay(L,tilt,X,cy);
  // the tongue: a ribbon from the mouth that hangs, or shoots out to the left
  if(tongue>0&&fold<.4){const a=tilt*Math.PI/180,ox=X-4,oy=my+2,sx=X+(ox-X)*Math.cos(a)-(oy-cy)*Math.sin(a),sy=cy+(ox-X)*Math.sin(a)+(oy-cy)*Math.cos(a),r=[];
    for(let i=0;i<=tongue;i++){const u=i/tongue,g=curl,px=sx-g*i,py=sy+(1-g)*i+(g>.3?Math.sin(u*3.1)*-4+u*4:0),wd=3.2+Math.sin(Math.min(1,u*1.15)*3.1)*.9-(u>.85?(u-.85)*9:0);
      for(let d=-wd;d<=wd;d++){const c=d<-wd*.3?3:d<wd*.35?2:1;r.push(g>.3?[px,py+d,Math.abs(d)<.6?C.tongue[1]:C.tongue[c]]:[px+d,py,Math.abs(d)<.6?C.tongue[1]:C.tongue[c]])}}
    S.part(r,1)}
  return S.done();
}

// ---- Sneaky pine: stands very still when looked at. The star on top is its idea of a disguise
const PINE_EYES={shifty:['kkkk..kkkk','kwwk..kwwk','kkwk..kkwk','.kk....kk.'],look:['kkkk..kkkk','kwwk..kwwk','kwkk..kwkk','.kk....kk.'],peek:['kkkk......','kwwk..kkkk','kkwk......','.kk.......'],wide:['.kk....kk.','kwwk..kwwk','kwkk..kwkk','kwwk..kwwk','.kk....kk.'],shut:['..........','kkkk..kkkk'],hurt:['k..k..k..k','.kk....kk.','k..k..k..k'],angry:['kk......kk','kwkk..kkwk','kkwk..kkwk','.kk....kk.']};
function pineStar(T,x,y,a=0,r=5.4){const o=[];for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j),g=Math.atan2(j,i)+Math.PI/2-a*Math.PI/180,m=((g/(Math.PI*2/5))%1+1)%1,s=Math.abs(m-.5)*2,lim=r*(.46+.54*s**1.5);if(d<=lim)o.push([x+i,y+j,MORE_C.gold[i+j<-2?3:i+j<2?2:1]])}return T.part(o,1)}
function sneakyPine(p){
  const{x=0,y=0,bend=0,sq=0,tilt=0,eyes='shifty',face=1,feet=null,arms=0,snow=1,star=1,starTilt=12,open=0}=p,C=MORE_C,S=pxSheet(),X=MON_X+x,T=pxSheet(),base=MON_G-8-y,h=1-sq*.035,w=1+sq*.03;
  if(feet)[-5,5].forEach((d,i)=>{const f=feet[i],fy=MON_G-1-Math.max(0,f>0?f:0)-y,fx=X+d+(f<0?f:0);S.limb([X+d*.7,base+2],[fx,fy-1],4,3.4,C.bark,1).limb([fx-3,fy],[fx+1,fy],2.8,2.8,C.bark,1)});
  {const o=[],end=feet?base+4:MON_G-1-y;for(let j=base-5;j<=end;j++){const l=feet?0:Math.max(0,j-end+3)*1.1,m=4.4+l;for(let i=-Math.round(m);i<=m;i++)o.push([X+i,j,C.bark[i<-m*.35?3:i<m*.3?2:1]])}T.part(o,0)}
  // twig hands, only when it forgets to be a tree
  if(arms)for(const s of[-1,1]){const a=[X+s*11+bend*.3,base-12],e=[X+s*18+bend*.4,base-12-arms*.5],hd=[X+s*21+bend*.5,base-13-arms];T.limb(a,e,2.6,2.2,C.bark,1).limb(e,hd,2.2,1.8,C.bark);for(const q of[-3,2])T.limb(hd,[hd[0]+q,hd[1]-3.5],1.4,1.2,C.bark)}
  // three skirts of needles, the lowest first, each with a ragged edge and a bank of snow
  const tiers=[[0,20,18,.12],[12,16.5,17,.5],[24,12,16,1]];
  for(const[up,half,hi,k]of tiers){const by=base-up*h+2,H=hi*h,W2=half*w,o=[],ox=X+bend*k;
    for(let i=-Math.ceil(W2);i<=W2;i++){const u=Math.abs(i)/W2,teeth=Math.abs(((i+60)%6)-3)*1.15,sag=-u*u*3.5,yb=by+sag+teeth-1.5,yt=by-H*(1-u)**.86-.3;
      for(let j=Math.round(yt);j<=yb;j++){const v=(yb-j)/H,n=((i*7+j*11+200)%13),l=-i/W2*.62+v*.55-.12+(n<3?-.28:n>10?.25:0),t=yb-j<1.6?0:l>.5?3:l>.1?2:l>-.38?1:0;
        const bank=snow&&j-yt<(1.6+Math.sin(i*1.1+up)*1.1+(i<2?2.2:.6))*snow&&u<.93;o.push([ox+i*1+bend*.02*(by-j),j,bank?MON_C.snow[i>W2*.35?1:j-yt<1.8?3:2]:C.pine[t]])}}
    T.part(o,1)}
  // ornaments, to complete the disguise
  for(const[a,b,r,k]of[[-12,-3,MON_C.red,.15],[11,-5,C.gold,.2],[9,-19,MON_C.red,.6]])T.blob([[X+a+bend*k,base+b,2.5,2.5,r]],1);
  if(face){const k={k:MON_C.coal[0],w:'#ffffff',m:'#b4455e',n:C.pine[0]},fx=Math.round(X-8+bend*.45),fy=Math.round(base-15*h);
    T.map(['.nnnnnnnnnnnn.','nnnnnnnnnnnnnn','nnnnnnnnnnnnnn','nnnnnnnnnnnnnn','nnnnnnnnnnnnnn','nnnnnnnnnnnnnn','.nnnnnnnnnnnn.','..nnnnnnnnnn..'],k,fx-1,fy-1);
    T.map(PINE_EYES[eyes],k,fx+1,fy-(eyes==='wide'?1:0));
    if(open)T.map(['.ww.','wmmw','.ww.'],k,fx+3,fy+5);else T.map(['w....w','.wwww.'].map((r,i)=>eyes==='hurt'||eyes==='wide'?['.wwww.','w....w'][i]:r),k,fx+2,fy+5)}
  if(star)pineStar(T,Math.round(X+bend*1.45),Math.round(base-42*h),starTilt);
  S.lay(T,tilt,X,MON_G-2-y,feet?1:0);return S.done();
}

// Moves: [pose, how long in 1/20 s], as in monster-art.js. rise lifts the whole monster off the ground, as high as it likes.
// land = when its attack reaches the student, gone = when it is off the stage. fx(p,move,k,T) draws what it throws about.
const steps=(from,to,n,t,o)=>Array.from({length:n},(_,i)=>[{dx:Math.round(from+(to-from)*i/(n-1)),...o(i)},t]);
Object.assign(MONSTERS,{
  kotatsu:{draw:kotatsuCat,land:20,gone:35,moves:{
    arrive:[...steps(86,6,11,2,i=>({head:0,y:i%2?4:2,hem:i*1.3,tilt:i%2?2:-2,feet:i%2?[3,-2,3,-2]:[-2,3,-2,3]})),[{head:0,sq:3,hem:1},2],[{head:0,sq:-1},2],[{head:0},5],[{head:.5,eyes:'wide',ear:1},2],[{head:1,eyes:'wide',hy:-1},4],[{head:1,eyes:'shut',open:2,hy:-2},7],[{eyes:'shut'},3],[{},3]],
    idle:[[{},9],[{hy:1,sq:.4,ear:0},9],[{eyes:'shut',hy:1,sq:.4},12],[{eyes:'shut',hy:0},10],[{eyes:'shut',hy:1,sq:.4,ear:1},2],[{eyes:'shut',hy:1,sq:.4},9],[{eyes:'open'},10],[{eyes:'open',ear:1},2],[{eyes:'open'},5]],
    attack:[[{eyes:'open',hy:-1},3],[{head:.5,eyes:'wide',sq:1},2],[{head:0,sq:4,hem:1},7],[{dx:-9,head:1,hy:-4,eyes:'wide',open:2,paw:15,sq:-2,fruit:2,tilt:-3},2],[{dx:-9,head:1,hy:-2,eyes:'wide',open:1,paw:11,fruit:2},5],[{dx:-5,eyes:'smug',fruit:2},4],[{dx:-1,eyes:'smug',fruit:2},4],[{eyes:'shut',fruit:3},3]],
    hurt:[[{dx:6,sq:3,eyes:'hurt',open:2,hy:-2,ear:1,tilt:5},2],[{dx:9,sq:1,eyes:'hurt',open:1,ear:1,tilt:3},4],[{dx:4,head:.8,eyes:'wide',ear:1},3],[{dx:1,eyes:'open'},2]],
    // it goes back in, and the whole table runs for it
    escape:[[{dx:7,sq:3,eyes:'hurt',open:2,hy:-2,ear:1,tilt:5},3],[{dx:9,eyes:'wide',ear:1,open:1},5],[{dx:9,head:.5,eyes:'wide',ear:1},2],[{dx:9,head:0,sq:4},5],[{dx:9,head:0,sq:-3,y:7,tilt:6,feet:[0,0,0,0],fruit:0},3],[{dx:10,head:0,sq:2,y:2,fruit:0,feet:[-2,2,-2,2]},2],...steps(16,118,13,1,i=>({head:0,fruit:0,y:i%2?5:3,tilt:i%2?9:5,hem:i*1.7,feet:i%2?[4,-3,4,-3]:[-3,4,-3,4]})),[{dx:140,head:0},6]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,FX_C,fxRand}=T,orange=(X,Y,r=4)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d<=r+.8)p(X+i,Y+j,d>r-.1?'#7a2f10':i+j<-r*.5?'#ffd27a':i+j<r*.5?'#ffa636':'#f08019')}p(X,Y-r,'#54ab68')};
    if(mv==='arrive'){for(let i=0;i<11;i++)puff(p,k-i*2,x+80-i*8,G,4,FX_C.snow,i);puff(p,k-22,x-18,G,7);puff(p,k-22,x+26,G,7,FX_C.snow,4)}
    if(mv==='idle'){const c=k%68;if(c>20&&c<56)for(let i=0;i<2;i++){const u=((c-20)+i*12)%24;if(u<20)for(const[a,b]of[[0,0],[1,0],[2,0],[2,1],[1,2],[0,3],[1,3],[2,3]].map(q=>u<7?[q[0]*.7,q[1]*.7]:q))p(x-34-u*.5+a+Math.sin(u*.4)*2,G-24-u*.9+b,'#ffffff')}}
    if(mv==='attack'){if(k>=12&&k<20){const u=(k-12)/8;orange(x-36-u*66,G-17-Math.sin(u*3.14)*12+u*-4);for(let i=1;i<8;i+=2)p(x-30-u*66+i*2,G-17-Math.sin(Math.max(0,u-i*.03)*3.14)*12,'#ffd27a')}
      star(p,k-20,H+42,G-22,10,FX_C.warm);bits(p,k-20,H+42,G-22,20,['#c4560f','#f08019','#ffa636','#ffd27a'],{sp:3.2,seed:4});puff(p,k-12,x-28,G,6)}
    if(mv==='hurt')bits(p,k,x-20,G-16,12,FX_C.snow,{sp:2.5,seed:2});
    if(mv==='escape'){bits(p,k,x-20,G-16,12,FX_C.snow,{sp:2.5,seed:2});puff(p,k-15,x+8,G,10);for(let i=0;i<6;i++)puff(p,k-20-i*2,x+20+i*15,G,6,FX_C.snow,i);
      for(let i=0;i<3;i++){const u=k-15-i;if(u<0||k>48)continue;const land=8+i,X=x+6+i*5-(i*9+6)*Math.min(1,u/16),Y=u<land?G-30-Math.sin(u/land*1.9+.2)*9+(u/land)**2*36:G-3-Math.max(0,Math.sin((u-land)/6*3.14))*(u<land+6?6:0);orange(X,Math.min(G-3,Y))}}}},

  lantern:{draw:paperLantern,land:12,gone:29,
    under(p,q,x,G){if(q.lit===0)return;const w=24-(q.y||7)*.4;for(let j=-1;j<=6;j++)for(let i=-w;i<=w;i++){const d=(i/w)**2+((j-2)/4.5)**2;if(d<1&&(d<.55||(Math.round(i)+j)%2===0))p(x+i,G+j,d<.3?'#fff0c8':'#ffdca0')}},
    moves:{
    // let down from the sky, dark; then it lights, and the tongue falls out
    arrive:[...[104,84,66,50,36,24,14,7,2].map((r,i)=>[{rise:r,tilt:Math.round(Math.sin(i*.8)*14),lit:0,eyes:'shut',tongue:0,sway:Math.sin(i*.8)*-4},1]),[{rise:-3,sq:2,lit:0,eyes:'shut',tongue:0},2],[{lit:0,eyes:'shut',tongue:0,tilt:-8,sway:3},4],[{lit:0,eyes:'shut',tongue:0,tilt:6,sway:-3},4],[{lit:0,eyes:'shut',tongue:0,tilt:-2},3],[{sq:-2,eyes:'wide',tongue:0},5],[{eyes:'wide',tongue:13,sq:1},3],[{eyes:'sly',tongue:8},4]],
    idle:[[{y:7},5],[{y:8,sway:1,tongue:8},5],[{y:9,sway:1,tongue:9},5],[{y:10,tongue:9},6],[{y:10,eyes:'shut',tongue:9},2],[{y:9,sway:-1,tongue:8},5],[{y:8,sway:-1,tongue:8},5],[{y:7,eyes:'sly',tongue:5},9],[{y:7,eyes:'sly',tongue:10},4],[{y:7},4]],
    attack:[[{y:6,sq:2,eyes:'sly',tongue:3},3],[{dx:7,y:9,sq:-3,tilt:14,eyes:'sly',tongue:0,sway:4},7],[{dx:-26,y:9,tilt:-10,eyes:'wide',tongue:26,curl:1,sway:5},1],[{dx:-44,y:9,tilt:-12,eyes:'wide',tongue:47,curl:1,sway:6},4],[{dx:-40,y:9,tilt:-4,eyes:'sly',tongue:30,curl:.8,sway:2},2],[{dx:-28,y:8,tilt:6,eyes:'shut',tongue:13},3],[{dx:-12,y:8,tilt:3,eyes:'shut',tongue:9},3],[{dx:-2,eyes:'sly',tongue:8},3]],
    hurt:[[{dx:6,sq:3,tilt:18,eyes:'hurt',tongue:14,curl:.5,sway:-5},2],[{dx:9,sq:-1,tilt:12,eyes:'hurt',tongue:11,sway:-4},4],[{dx:5,tilt:-8,eyes:'wide',tongue:8,sway:3},3],[{dx:1,tilt:3},2]],
    // the light goes out. It folds flat like the lamp it is, and springs away over the trees
    escape:[[{dx:7,sq:3,tilt:18,eyes:'hurt',tongue:14,curl:.5,sway:-5},3],[{dx:9,lit:0,tilt:4,eyes:'hurt',tongue:9},3],[{dx:9,lit:0,eyes:'wide',tongue:0,tilt:-3},8],[{dx:9,lit:0,y:3,eyes:'shut',tongue:0,fold:.35},1],[{dx:9,lit:0,y:0,tongue:0,fold:.82},5],[{dx:10,lit:0,y:8,sq:-5,tongue:0,eyes:'wide',rise:6},1],...[20,38,58,80,104].map((r,i)=>[{dx:13+i*5,rise:r,lit:0,sq:i%2?3:-4,tilt:8+i*5,tongue:0,eyes:'wide',sway:-4},1]),[{dx:60,rise:130,lit:0,tongue:0},6]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T;
    if(mv==='arrive'){if(k<24){const top=k<9?[104,84,66,50,36,24,14,7,2][Math.max(0,Math.floor(k))]:0,q=Math.sin(Math.min(k,9)*.8)*4;if(k>=0&&k<23)for(let y=0;y<G-54-top;y++)p(x+(k<9?q*(1-y/60):0),y,y%3?'#c9b48a':'#8f7a55')}star(p,k-22,x,G-30,15,FX_C.warm,0);ring(p,k-22,x,G+2,16,52,FX_C.gold,.2,9);for(let i=0;i<5;i++)glint(p,k-24-i,x-26+i*13,G-46+fxRand(i,3)*28,2)}
    if(mv==='attack'){puff(p,k-10,x+8,G,6);star(p,k-12,H+42,G-28,10,['#a82850','#ff7f9c','#ffd0da','#ffffff']);for(let i=0;i<9;i++){const u=k-12-i*.3;if(u<0||u>13)continue;const X=H+34+i*2.6,Y=G-36+i%3*4+u*u*.22;p(X,Y,'#d4f3ff');p(X,Y+1,'#57c1f0');p(X+1,Y+1,'#a6e8ff')}}
    if(mv==='hurt')bits(p,k,x-6,G-28,12,FX_C.warm,{sp:2.5,seed:2});
    if(mv==='escape'){bits(p,k,x-6,G-28,14,FX_C.warm,{sp:2.8,seed:2});for(let i=0;i<4;i++){const u=k-4-i*2;if(u>=0&&u<14)for(let a=0;a<4;a++)for(let b=0;b<3;b++)if(fxRand(a*3+b,i)>u/15)p(x+8+Math.sin(u*.5+i)*4+a,G-50-u*1.6+b,u<6?'#a3b2d6':'#6d7dae')}puff(p,k-20,x+9,G,9);ring(p,k-20,x+9,G+2,8,30,FX_C.snow,.22,7)}}},

  pine:{draw:sneakyPine,land:14,gone:40,moves:{
    // tiptoe, tiptoe... freeze
    arrive:[...steps(84,66,4,2,i=>({feet:i%2?[4,0]:[0,4],y:i%2?1:0,bend:i%2?2:-2,arms:5,eyes:'look'})),[{dx:62,face:0,sq:1},1],[{dx:62,face:0},8],...steps(56,36,4,2,i=>({feet:i%2?[4,0]:[0,4],y:i%2?1:0,bend:i%2?2:-2,arms:5,eyes:'look'})),[{dx:32,face:0,sq:1},1],[{dx:32,face:0},6],...steps(26,4,4,1,i=>({feet:i%2?[5,0]:[0,5],y:i%2?3:1,bend:3,arms:7,eyes:'shut'})),[{face:0,sq:2},2],[{face:0},4],[{eyes:'peek'},5],[{},4]],
    idle:[[{},7],[{bend:1},4],[{bend:1,eyes:'look'},8],[{bend:0,eyes:'shut'},2],[{},6],[{bend:-1},4],[{face:0},12],[{eyes:'peek'},6],[{eyes:'look'},6]],
    attack:[[{bend:-2,arms:5,eyes:'angry'},2],[{dx:5,bend:10,arms:9,sq:1.5,eyes:'angry',feet:[0,0]},7],[{dx:-9,bend:-12,arms:2,star:0,open:1,eyes:'wide',feet:[-4,0]},2],[{dx:-9,bend:-9,arms:3,star:0,eyes:'angry',feet:[-4,0]},4],[{dx:-4,bend:-2,arms:6,star:0,eyes:'look',feet:[0,0]},4],[{dx:-1,bend:2,arms:10,star:0,eyes:'wide',feet:[0,0]},3],[{sq:2.5,arms:3,eyes:'shut'},3],[{},3]],
    hurt:[[{dx:6,bend:9,eyes:'hurt',arms:9,starTilt:50,feet:[-3,0]},2],[{dx:9,bend:5,eyes:'hurt',arms:6,starTilt:40,feet:[-2,0],snow:.6},4],[{dx:5,bend:-3,eyes:'wide',starTilt:20,snow:.6},3],[{dx:1,bend:1},2]],
    // all the snow falls off. It pretends to be a tree, has a look, and goes
    escape:[[{dx:7,bend:9,eyes:'hurt',arms:9,starTilt:50,feet:[-3,0]},3],[{dx:9,bend:-5,eyes:'hurt',arms:7,starTilt:60,snow:0,feet:[0,-2]},3],[{dx:9,eyes:'wide',arms:5,starTilt:60,snow:0,feet:[0,0]},5],[{dx:9,face:0,starTilt:60,snow:0,sq:1},1],[{dx:9,face:0,starTilt:60,snow:0},8],[{dx:9,eyes:'peek',starTilt:60,snow:0},7],...steps(16,120,13,1,i=>({flip:1,feet:i%2?[6,-4]:[-4,6],y:i%2?4:2,bend:-5,arms:9,eyes:'wide',starTilt:60+i*14,snow:0})),[{dx:140,snow:0},6]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,glint,FX_C,fxRand}=T;
    const spin=(X,Y,a)=>{const s=pxSheet(20,20);pineStar(s,10,10,a,6);s.done().forEach((r,j)=>r.forEach((c,i)=>p(X-10+i,Y-10+j,c)))};
    if(mv==='arrive'){for(let i=0;i<4;i++){puff(p,k-i*2,x+86-i*6,G,3,FX_C.snow,i);puff(p,k-17-i*2,x+58-i*6,G,3,FX_C.snow,i+5)}for(let i=0;i<4;i++)puff(p,k-32-i,x+28-i*7,G,5,FX_C.snow,i);puff(p,k-36,x,G,8)}
    if(mv==='attack'){puff(p,k-9,x-6,G,7);bits(p,k-9,x-8,G-34,16,FX_C.snow,{sp:2.6,seed:3});
      if(k>=9&&k<22){const out=k<14,u=out?(k-9)/5:(k-14)/8,X0=x-28,X1=H+42,X=out?X0+(X1-X0)*u:X1+(x-X1)*u,Y=out?G-40+u*18:G-22-Math.sin(u*3.14)*42-u*27;spin(X,Y,k*64);if(out)for(let i=1;i<5;i++)p(X+i*5,Y-i*1.6,FX_C.gold[4-i])}
      star(p,k-14,H+42,G-22,11,FX_C.gold);bits(p,k-14,H+42,G-22,14,FX_C.gold,{sp:3,seed:7});glint(p,k-22,x,G-50,5)}
    if(mv==='hurt')bits(p,k,x-6,G-28,16,FX_C.snow,{sp:2.6,seed:2});
    if(mv==='escape'){bits(p,k,x-6,G-28,16,FX_C.snow,{sp:2.6,seed:2});bits(p,k-3,x+8,G-30,40,FX_C.snow,{sp:3.4,up:1.5,seed:5,life:14});puff(p,k-9,x-4,G,9);puff(p,k-9,x+22,G,9,FX_C.snow,3);for(let i=0;i<6;i++)puff(p,k-27-i*2,x+20+i*16,G,5,FX_C.snow,i)}}},
});
for(const k of['kotatsu','lantern','pine']){const m=MONSTERS[k],h=m.moves.hurt;m.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)]}
if(typeof module!=='undefined')module.exports={kotatsuCat,paperLantern,sneakyPine,pineStar,MORE_C,steps};
