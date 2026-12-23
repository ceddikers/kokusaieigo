'use strict';
// The glass garden (12/23): the room. glasswall, mossfloor, lilypadrug, flowerbed, pitcherlamp, gardenfountain, pressedflowers, hangingorchids, sproutpot and the air.
// Colours as in js/wear/set-garden.js: leaf greens, aqua glass in cream iron, rose pink, and warm pollen yellow for the glow.
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,WALL=HOME_MORE.fill,{PI,sin,cos,round:R,floor:F,ceil,abs,hypot:hyp,max,min,sqrt,pow,atan2}=Math,rad=PI/180;
  const{fill,poly,dots,air,tube,twinkle}=HOME_MORE.tools,{rnd,smo,md,dith,row,persp}=HOME_MORE.pat;
  const LF=['#145040','#2a8848','#62c056','#c8f286'],DK=['#0e3634','#1a5c46','#2f8a58','#86d894'],AQ=['#2a7c96','#5cc0cc','#aeeeea','#f0fffc'],CR=['#a2836c','#dec6a0','#fcf0d4','#ffffff'],RO=['#8e1c50','#d63e78','#ff86aa','#ffd2dc'],
    PO=['#cc7e1a','#ffc438','#ffe884','#fffcd6'],BL=['#2f6fe0','#4fa6fa','#8fdcff','#ffffff'],ST=['#82808e','#b8b4b4','#e4dccc','#fffaec'],MO=['#24603e','#3f8a48','#74b850','#b8e070'],WD=['#5a3a30','#8a5c40','#ba8a5a','#e6c08a'],INK='#2c2140';
  const lin=(a,b,c)=>{const n=max(1,R(max(abs(b[0]-a[0]),abs(b[1]-a[1]))));return Array.from({length:n+1},(_,i)=>[R(a[0]+(b[0]-a[0])*i/n),R(a[1]+(b[1]-a[1])*i/n),c])};
  // a leaf from (x,y) in the direction a: a light half, a dark half, a rib and side veins. bend bows it
  const leaf=(S,x,y,a,len,w,r=LF,sep=1,bend=0,vein=5)=>{const c=cos(a*rad),s=sin(a*rad),n=len+w+abs(bend)+1;return fill(S,x-n,y-n,x+n,y+n,(i,j)=>{const p=i-x,q=j-y,t=(p*c+q*s)/len;if(t<0||t>1)return null;const d=-p*s+q*c-bend*sin(t*PI),h=w*pow(sin(PI*pow(min(1,t*.95+.05),.8)),.75);if(abs(d)>h)return null;
    const up=d*(c<-.02?-1:1)<0;if(abs(d)<.6)return r[up?3:2];if(vein&&len>14&&md(t*len-abs(d)*.9,vein)<1)return up?r[1]:r[0];if(abs(d)>h-1&&up)return r[3];return up?r[2]:r[1]},sep)};
  // one petal, round at its end, deep at the foot and pale at the rim
  const petal=(S,x,y,a,len,w,r=RO,sep=1,shade=0,bend=0)=>{const c=cos(a*rad),s=sin(a*rad),n=len+w+abs(bend)+1;return fill(S,x-n,y-n,x+n,y+n,(i,j)=>{const p=i-x,q=j-y,t=(p*c+q*s)/len;if(t<0||t>1)return null;const d=-p*s+q*c-bend*t*t,h=w*(t<.62?.3+.7*sin(t/.62*PI/2):sqrt(max(0,1-((t-.62)/.38)**2)));if(abs(d)>h)return null;
    const e=min(h-abs(d),(1-t)*len),L=-d*(c<-.02?-1:1)/h*.5+t*1.5-.55+shade;if(e<1.5&&t>.35)return r[shade<-.3?2:3];if(abs(d)<.7&&t<.7||t<.6&&abs(abs(d)-h*.5)<.6)return r[L>.7?1:0];return r[L>.72?3:L>.12?2:L>-.35?1:0]},sep)};
  // a rose seen from the front: petals wound round and round
  const rose=(S,x,y,r,c=RO,sep=1)=>fill(S,x-r-1,y-r-1,x+r+1,y+r+1,(i,j)=>{const u=i-x,v=j-y,q=hyp(u,v),a=atan2(v,u);if(q>r*(.94+.06*sin(a*5)))return null;if(q<r*.16)return c[0];const s=md(q/(r*.3)-a/(2*PI)+.1,1),l=-u*.5-v*.7;if(s<.24)return c[l>r*.2?1:0];return c[s>.72?(l>-r*.3?3:2):l>-r*.15?2:1]},sep);
  const FLY=[['bb...bb.','bAAbbAAb','.bAwAwAb','..bAkAb.','..bakab.','...b.b..'],['.bb.bb..','.bAbAwb.','..bAkAb.','..bakb..','...b....'],['..bb....','..bAb...','..bAkb..','...akb..','...bb...']],FC={b:BL[0],A:BL[2],a:BL[1],w:BL[3],k:'#1c2350'};
  const fly=(S,x,y,n)=>S.map(FLY[n],FC,R(x)-4,R(y)-3,1);
  const still=(w,h,draw)=>{let g;return(x,y)=>{if(!g){const S=pxSheet(w,h);draw(S);g=S.done()}const r=g[y];return r&&r[x]||null}};

  // ================= the wall: a great glasshouse on a winter morning. Snow outside, jungle inside =================
  const W=480,EAVE=20,SILL=68,BAY=60;
  const jungle=still(W,76,S=>{const SH=[DK[0],DK[1],DK[2],DK[3]];
    // palms: a bent trunk and long fronds that hang over
    const palm=(x,y,h,b,k)=>{for(let i=0;i<=h;i++){const t=i/h,X=x+b*t*t;S.part([[X-1,y-i,i%4===0?WD[1]:WD[2]],[X,y-i,i%4===0?WD[0]:WD[2]],[X+1,y-i,WD[i%4===0?0:1]]])}const tx=x+b,ty=y-h;
      for(const[a,l]of[[-160,27],[-20,27],[-128,22],[-52,22],[168,22],[12,22],[-92,17]])fill(S,tx-32,ty-24,tx+32,ty+30,(i,j)=>{const s=cos(a*rad)<0?-1:1,p=(i-tx)*s,L=l*k,t=p/L;if(t<0||t>1)return null;const y0=ty+sin(a*rad)*L*t*1.5+t*t*L*(.62+max(0,-sin(a*rad))*.8),d=j-y0,q=5*k*pow(sin(PI*min(1,t*.86+.14)),.7);if(d<-1.2||d>q)return null;if(abs(d)<.7)return LF[3];return md(p*1+d*.6,3)<1&&d>0?null:d<0?LF[3]:d<q*.5?LF[2]:LF[1]},1)};
    for(const[x,y,a,l,w,r]of[[34,76,-112,34,7,SH],[52,76,-70,30,7,SH],[116,76,-60,26,6,SH],[208,76,-116,27,6,SH],[272,76,-62,27,6,SH],[366,76,-118,28,7,SH],[424,76,-72,32,7,SH],[446,76,-118,29,7,SH]])leaf(S,x,y,a,l,w,r,1,3);
    palm(90,76,40,8,1);palm(394,76,42,-9,1);palm(14,76,30,-6,.8);palm(330,76,24,5,.7);palm(158,76,22,-4,.7);
    // big leaves low down, and the flowers between them
    for(const[x,a,l,w]of[[60,-140,24,8],[72,-100,20,7],[104,-50,22,8],[112,-20,20,6],[180,-140,17,6],[196,-80,15,6],[286,-100,15,6],[298,-46,17,6],[352,-150,20,7],[372,-120,22,8],[412,-46,24,8],[428,-22,20,6],[470,-120,20,7],[6,-60,20,7],[24,-34,18,6],[142,-130,15,5],[340,-36,15,5]])leaf(S,x,75,a,l,w,LF,1,cos(a*rad)<0?-2:2,4);
    for(const[x,y,r]of[[66,62,4],[108,65,3.4],[380,64,4],[418,66,3.4],[190,68,3],[292,68,3],[18,67,3.4],[466,66,3.4]])rose(S,x,y,r);
    // vines let themselves down from the beam
    for(const[x,n,s]of[[30,26,1],[150,19,2],[210,13,3],[270,14,4],[330,21,5],[450,25,6],[96,10,7],[388,11,8]])for(let i=0;i<n;i++){const X=x+sin(i*.5+s)*1.3;S.part([[X,EAVE+4+i,LF[1]]]);if(i%3===1)S.part(i%2?[[X+1,EAVE+4+i,LF[2]],[X+2,EAVE+3+i,LF[3]],[X+2,EAVE+4+i,LF[2]]]:[[X-1,EAVE+4+i,LF[2]],[X-2,EAVE+3+i,LF[3]],[X-2,EAVE+4+i,LF[1]]]);if(i===n-1||i%8===6)S.part([[X-1,EAVE+4+i,RO[2]],[X,EAVE+4+i,RO[3]],[X+1,EAVE+4+i,RO[2]],[X,EAVE+5+i,RO[1]],[X,EAVE+3+i,RO[3]]])}
    // blue butterflies, and a robin who has found the warm
    for(const[x,y,n]of[[232,40,0],[256,51,1],[128,36,0],[350,38,1]])fly(S,x,y,n);
    S.map(['..bbb...','.bbkbo..','bbrrr...','bbrrrb..','.bbrrb..','bb.w....','...k.k..'],{b:'#8a6450',k:INK,o:PO[1],r:'#f0623e',w:'#fff0dc'},170,EAVE-6,1);
  });
  HOME_MORE.view.glasswall=1;
  WALL.glasswall=(x,y)=>{const X=x-480,i=md(X+W/2,W);
    if(y>SILL){ // below the glass: a low wall under ivy, quiet, where the furniture stands
      if(y<SILL+2)return CR[3];if(y===SILL+2)return CR[1];if(y===SILL+3)return'#5c7c66';
      const h=5+4*smo(i/9,2,61)+3*sin(i*.21),k=y-SILL-4;if(k<h){const u=md(i+md(F(k/4),2)*3,6)-3,v=md(k,4)-1.5;return k>h-1.4?'#2f6a4c':u<0&&abs(u+1)+abs(v)<2?'#5aa45c':abs(u)+abs(v)<3?'#458c54':'#35744c'}
      const r=F((y-SILL)/11),q=md(i+r*13,26),e=md(y-SILL,11);if(e===0||q===0)return'#6a917a';if(e===1||q===1)return'#8fb498';return smo(i/7,y/5,62)>.66?'#7fa68a':'#86ac90'}
    const s=y<76?jungle(i,y):null;if(s)return s;
    // cream iron: the eaves, the posts, the arches with their fans
    if(y>=EAVE&&y<EAVE+4)return y===EAVE?CR[3]:y===EAVE+3?CR[0]:y===EAVE+2?CR[1]:md(i,6)<2?PO[2]:CR[2];
    const b=md(X+BAY/2,BAY)-BAY/2,cy=EAVE+30,iron=(d,w)=>d<-w*.3?CR[3]:d<w*.4?CR[2]:CR[1];
    if(y>=EAVE+4){if(abs(b)>BAY/2-2.6)return b>0?CR[3]:CR[abs(b)>BAY/2-1?2:1];
      const q=hyp(b,(y-cy)*1.02);if(y<cy){if(abs(q-26)<1.3)return iron((b+y-cy)*.1+(q-26),1.3);if(q<26){if(abs(q-10)<.7)return CR[2];if(q>10){const a=atan2(cy-y,b)/PI*6;if(abs(a-R(a))*q*PI/6<.55)return b<0?CR[2]:CR[1]}}else if(abs(abs(b)-22)<1.1&&y<EAVE+10&&hyp(abs(b)-22,y-EAVE-8)<2.6)return CR[1]}
      else{if(abs(abs(b)-26)<1.1)return b<0?CR[3]:CR[1];if(y<cy+1.4)return CR[2];if(abs(b)<.7||abs(abs(b)-13)<.6&&y>cy+1)return CR[2]}}
    else{ // the roof bends over us: its ribs run together towards the top
      const t=(EAVE-y)/EAVE,z=X/(1-t*.45),m=md(z+15,30)-15;if(abs(m)<(abs(md(z+45,90)-45)<16?1.5:.8))return m<0?CR[3]:CR[1];if(abs(y-9-pow(md(X+W/2,W)/W-.5,2)*-8)<.7)return CR[2]}
    // panes: a pale morning, hills and pines white with snow; light lies across them in slanting bands
    const g=md(X*1+y*1.4,74);let c;
    if(y>58+2*sin(i*.05))c='#eef9f4';
    else{const pine=(p,w,h,o)=>{const k=F((i+o)/p),a=md(i+o,p)-p/2+(rnd(k,o,63)-.5)*p*.5,H=h*(.6+rnd(k,o,64)*.5),j=y-(60-H);return j>0&&abs(a)<w*(j/H)*(.7+.3*md(j,5)/5)?(a<-j*.05&&md(j,5)<2?2:1):0};
      const p1=pine(17,5,22,3),hill=y>47+5*sin(i*2*PI/W*3+1)+2.4*sin(i*2*PI/W*8);
      c=p1?(p1>1?'#eefaf6':'#a4d0cc'):hill?'#d8eef0':['#a4dce4','#b4e4e8','#c6ece8','#d8f2e6','#eaf6de','#f8f4d2'][max(0,min(5,F(y/9.4+dith(x,y)*.6)))]}
    if(g<9||g>12&&g<15)return{'#a4dce4':'#c4ecee','#b4e4e8':'#d0f2f0','#c6ece8':'#dcf6f0','#d8f2e6':'#e8faf0','#eaf6de':'#f6fcec','#f8f4d2':'#fffbe6','#d8eef0':'#eaf8f8','#a4d0cc':'#bce0da'}[c]||'#ffffff';
    return c};

  // ================= the floor: old flat stones, and moss that has come up between them =================
  WALL.mossfloor=(x,y,d)=>{const p=persp(x,d),a=p.u*.86+40,b=p.v*.8+40,I=F(a),J=F(b);let q=9,q2=9,id=0,cx=0,cy=0;
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const m=I+i,n=J+j,u=m+.5+(rnd(m,n,71)-.5)*.7,v=n+.5+(rnd(m,n,72)-.5)*.6,e=hyp(a-u,(b-v)*1.05);if(e<q){q2=q;q=e;id=m*57+n;cx=u;cy=v}else if(e<q2)q2=e}
    const k=rnd(id,3,73),gap=q2-q,fine=p.pv*.8,moss=k>.8;
    if(gap<.13+smo(a*4,b*4,74)*.12+(moss?9:0)){ // moss, with here and there a very small flower
      const s=smo(a*7,b*7,75)+dith(x,y)*.3,f=rnd(F(a*6),F(b*6),76),h=hyp(md(a*6,1)-.5,(md(b*6,1)-.5));
      if(f>.955&&h<.34+fine)return f>.985?'#ffd9e4':f>.97?'#ffe884':'#fffaf0';
      return s>.7?'#84bc60':s>.4?'#6aaa58':'#569852'}
    if(gap<.2+fine*.6&&b>cy)return'#8c9c8c'; // the edge away from the light
    const t=smo(a*3+k*9,b*3,77);if(b<cy-.2&&gap<.3)return'#e4e4cc';
    return k<.27?(t>.6?'#c8ccb4':'#bcc2ac'):k<.54?(t>.6?'#d4d4bc':'#c8cab2'):(t>.6?'#bcc6b4':'#b0bca8')};

  // ================= the rug: a lily pad on a ring of still water, with its flower =================
  HOME_MORE.rug.lilypadrug=(u,v,r,a)=>{const X=u*2.4,edge=.86+.022*sin(a*7+1),n=.5,da=abs(md(a-n+PI,2*PI)-PI);
    // the flower: two rings of petals round a heart of gold
    {const x=X+.95,y=(v+.1)*1.15,q=hyp(x,y),b=atan2(y,x);if(q<.56){const P=(R0,N,o,c)=>{const m=md(b+o,2*PI/N)-PI/N,e=R0*(.56+.44*pow(max(0,cos(m*N/2)),.6))-q;return e<0?null:e<.05?c[3]:abs(m)*N<.22?c[1]:q<R0*.5?c[1]:c[2]};
      if(q<.1)return PO[3];if(q<.17)return md(b*5,1)<.5?PO[1]:PO[2];const c=P(.35,7,0,[RO[0],RO[2],'#ffb6ca','#fff4f4'])||P(.55,9,.4,[RO[0],RO[1],RO[2],RO[3]]);if(c)return c;if(q<.5)return LF[0]}}
    const wet=r>edge||da<.17*(1-pow(1-min(1,r),3))+.02&&r>.1;
    if(wet){if(r>.965)return u+v<0?'#f0fffc':'#aeeeea';const w=md(r*24-sin(a*3)*.4,3);if(r<edge+.03&&r>edge)return'#2a7c96';return w<.7?'#8fe0e0':'#5cc0cc'}
    if(r>edge-.055)return u*.5+v<0?'#c8f286':'#9cdc6a'; // the rim turns up
    if(r>edge-.08)return'#2a8848';
    // dew
    for(const[p,q,s]of[[.36,-.42,.085],[.1,.52,.07],[-.34,.55,.05],[.62,-.1,.05],[.2,-.06,.045]]){const x=X-p*2.4,y=(v-q)*1.1,h=hyp(x,y)/(s*1.9);if(h<1)return x+y<-s*.7?'#ffffff':h>.72?'#5cc0cc':'#c4f4ee'}
    const N=16,m=abs(md(a-n+PI/N,2*PI/N)-PI/N)*r;if(m<.013+.012*(1-r))return'#a4e06a';
    const f=abs(md(a-n,2*PI/N)-PI/N);if(r>.5&&abs(f-(r-.5)*.36)*r<.014)return'#8cd062';
    return smo(u*7+9,v*7+9,78)>.55?'#5cba56':u+v<-.5?'#58b454':'#48a850'};

  // ================= the bed: one giant flower. You sleep in the middle of it, under a leaf =================
  FR.flowerbed=6;PACE.flowerbed=7;TOY.flowerbed='sparkle';GLOW.flowerbed={c:'#ffe9a0',y:58,r:52};
  art.flowerbed=[118,109,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,cy=G-35,br=sin(w)*.7,R2=['#6c1244',RO[0],RO[1],RO[2]];
    // leaves on the ground
    for(const[x,a,l,k,b]of[[-20,-158,36,8,4],[20,-22,36,8,-4]])leaf(S,X+x,G-9,a,l,k,LF,1,b,5);
    // the tall petals behind, the far ones deeper in colour
    for(const[a,l,k,r]of[[-20,51,14,R2],[-160,51,14,R2],[-68,66,14,R2],[-112,66,14,R2],[-44,60,15.5,RO],[-136,60,15.5,RO],[-90,66,16.5,RO]])petal(S,X,G-31,a+sin(w+a)*.5,l,k,r,1,r===R2?-.1:0);
    // stamens arch over the sleeper; each carries a small lamp of pollen
    [[-34,-66,0],[-19,-80,1],[2,-86,2],[21,-79,3],[36,-64,4]].forEach(([a,b,i])=>{const s=sin(w+i)*1.4,x=X+a+s,y=G+b,on=(f+i*2)%6<3;tube(S,[[X+a*.22,cy-3],[X+a*.5,G+b*.66],[X+a*.86+s*.6,G+b+3],[x,y+3]],1.8,['#a8c050','#d8e070','#f4f4a0','#ffffff']);
      S.blob([[x,y,4.4,3.2,on?[PO[1],PO[2],PO[3],'#ffffff']:PO]],1);S.part([[x-1,y-1,'#ffffff'],[x,y-1,'#ffffff']])});
    // the mattress is pollen, soft as fur
    fill(S,X-44,cy-10,X+44,cy+14,(x,y)=>{const u=(x-X)/43,v=(y-cy)/9.4,q=u*u+v*v;if(q>1+.05*sin(x*1.3))return null;return md(x*3+y*5,11)===0?'#ffffff':v<-.35?PO[3]:md(x+y*3,7)===0?PO[1]:PO[2]},1);
    // a daisy for a pillow, and a ladybird who sleeps on it
    const px=X-25,py=cy-5;for(let i=0;i<9;i++){const a=i/9*2*PI-.3;S.blob([[px+cos(a)*12,py+sin(a)*5.4,5.4,3.6,CR]],1)}S.blob([[px,py,8,4.4,PO]],1);
    const lx=X-15,ly=cy-11-br;S.blob([[lx+9,ly+2,13,10,['#8a1c34','#d8344a','#f8605e','#ffa08c']]],1,(x,y,t)=>[[3,-3,2.2],[13,-4,2.4],[8,5,2.2],[18,2,2]].some(([a,b,r])=>hyp(x-lx-a,y-ly-b)<r)?INK:abs(x-lx-9-(y-ly)*.3)<.7?'#8a1c34':null);
    S.blob([[lx-5,ly,8.4,7.6,['#34284e','#4c3c6c','#64528a','#8c7cb0']]],1);S.limb([lx-8,ly-6],[lx-11,ly-10],1.4,1.4,['#2c2140','#43345c','#5c4a7a','#5c4a7a']).limb([lx-3,ly-6],[lx-2,ly-11],1.4,1.4,['#2c2140','#43345c','#5c4a7a','#5c4a7a']);dots(S,PO[2],[lx-11,ly-11],[lx-12,ly-11],[lx-2,ly-12],[lx-1,ly-12]);
    S.part([[-11,0],[-10,1],[-9,1],[-8,0],[-4,0],[-3,1],[-2,1],[-1,0]].map(([a,b])=>[lx+a,ly+b,'#fff6e0']));S.part([[-12,3],[-11,3],[-1,3],[0,3]].map(([a,b])=>[lx+a,ly+b,RO[2]]));dots(S,'#ffb0c0',[lx-7,ly+3],[lx-6,ly+4],[lx-5,ly+3]);
    // the blanket: one leaf, its edge turned back
    fill(S,X-9,cy-14,X+46,cy+12,(x,y)=>{const u=x-X,t=cy-6-7.4*sin(max(0,min(1,(u+6)/48))*PI)-br*.6+max(0,u-20)*.18,low=cy+9.4*sqrt(max(0,1-(u/44)**2))+1;if(u<-5+(y-cy)*.25||u>42||y<t||y>low)return null;const e=u+5-(y-cy)*.25;if(e<4)return e<1.2?'#ffffff':e<3?LF[3]:LF[1];
      const m=y-cy-1+u*.05,k=md(u+abs(m)*1.1,8);if(abs(m)<.8)return LF[3];if(k<1)return m<0?LF[3]:LF[2];return m<0?(y<t+2?LF[3]:LF[2]):m>6?LF[0]:LF[1]},1);
    // the petals in front make the side of the bed: each turns its pale lip outward
    for(const[a,rx,top,r]of[[-43,12,-39,RO],[43,12,-39,R2],[-24,15,-32,RO],[25,15,-32,RO],[0,17,-29,RO]])fill(S,X+a-rx-2,G+top-1,X+a+rx+2,G-5,(x,y)=>{const u=(x-X-a*(1-max(0,(y-G-top)/70)))/rx,j=y-G-top,H=-6-top,q=u*u+(j<9?((9-j)/9)**2:0);if(q>1||abs(u)>1-max(0,(j-H+12)/12)*.42)return null;
      const l=j-(1-sqrt(1-u*u))*9;if(l<1.4)return'#ffffff';if(l<4.4)return r===R2?RO[2]:RO[3];if(l<5.6)return r[1];if(abs(u)<.05&&j>9||abs(abs(u)-.42)<.045&&j>12)return r[1];return j>H-6?r[0]:u<-.35?r[3]===RO[3]&&j<16?'#ffa2bc':r[2]:u<.45?r[2]:r[1]},1);
    // sepals hold it all
    for(const[x,a,l,k]of[[-14,-166,27,5.4],[14,-14,27,5.4],[-10,-128,17,5],[10,-52,17,5],[0,-90,15,5.4]])leaf(S,X+x,G-3,a,l,k,LF,1,0,0);
    // dew, a loose petal, and sleep
    for(const[a,b]of[[-31,-22],[8,-19],[33,-24]])S.part([[X+a,G+b,'#ffffff'],[X+a+1,G+b,AQ[2]],[X+a,G+b+1,AQ[2]],[X+a+1,G+b+1,AQ[1]]],1);
    const z=[[0,0],[1,-3],[2,-6],[2,-9],[3,-12],[0,0]][f];if(f<5)air(S,['zzz','..z','.z.','zzz'].flatMap((r,j)=>[...r].flatMap((c,i)=>c==='z'?[[lx-18+z[0]+i,ly-10+z[1]+j,'#ffffff']]:[])));
    const o=[];for(let i=0;i<6;i++){const t=(f/6+i/6)%1,a=i*2.4;o.push([X+cos(a)*(14+i*5),G-50-t*34,t<.5?'#ffffff':PO[2]])}air(S,o,1);twinkle(S,...[[X-46,G-86],[X+44,G-90],[X+52,G-62]][f>>1],1+f%2,PO[2]);
  }];

  // ================= the light: pitcher plants that filled themselves with light =================
  FR.pitcherlamp=6;PACE.pitcherlamp=6;TOY.pitcherlamp='pop';GLOW.pitcherlamp={c:['#ffe9a0','#f4f09a'],y:48,r:48};
  art.pitcherlamp=[60,90,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI;
    // the vine: up, over, and into a curl
    tube(S,[[X-2,G-16],[X-7,G-30],[X-3,G-46],[X+3,G-60],[X+1,G-74],[X-8,G-82],[X-17,G-79],[X-19,G-71],[X-14,G-67],[X-11,G-71]],3.6,LF);
    for(const[x,y,a,l,k,b]of[[-6,-28,-168,17,5,-2],[-4,-24,-10,18,5,2],[2,-57,-28,18,5,-2],[-1,-49,-160,15,4.4,-2],[1,-75,-40,17,4.6,-2]])leaf(S,X+x,G+y,a+sin(w+x)*1.5,l,k,LF,1,b,4);
    // a pitcher: its mouth at (x,y), h long
    const pitcher=(x,y,h,k,p,frog)=>{const g=.5+.5*sin(w+p),m=y+3;
      // the lid stands up behind
      fill(S,x-10,y-15,x+12,y+1,(i,j)=>{const u=(i-x-2)/(7*k),v=(j-y+(frog?9:6))/4.4+u*.35;if(u*u+v*v>1)return hyp(i-x-5,j-y+1)<4&&i>x+3&&j<y?LF[1]:null;return abs(v)<.16?RO[1]:u*u+v*v>.7?(v<0?RO[3]:RO[1]):md(i*2+j*3,7)===0?RO[1]:v<0?RO[2]:'#ee6292'},1);
      const hw=j=>{const t=(j-y)/h;return k*(t<.28?5.6-t*5:t<.7?4.2+(1-cos((t-.28)/.42*PI))*1.9:8*sqrt(max(0,1-((t-.7)/.3)**2)))};
      fill(S,x-10,y,x+10,y+h,(i,j)=>{const b=hw(j),u=(i-x-.0)/max(.6,b);if(abs(u)>1)return null;const q=hyp(u*.95,(j-y-h*.62)/(h*.46));if(u<-.5&&u>-.78&&j>y+5&&j<y+h*.7)return'#ffffff';
        if(abs(u)>.8)return u<0?LF[2]:LF[1];if(abs(abs(u)-.42)<.09&&j<y+h*.86)return q<.7?PO[1]:'#8cc04c';if(md(i*5+j*3,11)===0&&q>.5)return RO[1];return q<.3+g*.14?'#fffef0':q<.6+g*.12?PO[2]:q<.86?'#f0dc60':j<y+h*.4?'#a8d458':'#c4dc58'},1);
      // the mouth: a rolled rim of rose, and the glow inside it
      fill(S,x-9,y-3,x+9,y+5,(i,j)=>{const q=hyp((i-x)/(7.6*k),(j-y)/3.4);if(q>1)return null;if(q<.56)return j<y?PO[1]:PO[3];return md(i,3)===0?RO[0]:i-x+(j-y)*2<-3?RO[3]:i-x+(j-y)<3?RO[2]:RO[1]},1);
      if(frog){const d=f===2?1:0;const FG=['#2a7c96','#4cc0a0','#8ceaa8','#e0ffc8'];S.blob([[x-1,y-3+d,5.6,4,FG]],1);for(const s of[-3,3]){S.blob([[x-1+s,y-6+d,2.4,2.4,FG]],1);S.part(f===4?[[x-2+s,y-6+d,LF[0]],[x-1+s,y-6+d,LF[0]]]:[[x-1+s,y-7+d,'#ffffff'],[x-1+s,y-6+d,INK],[x+s,y-6+d,INK]])}S.part([[-3,-2],[-2,-1],[-1,-1],[0,-1],[1,-2]].map(([a,b])=>[x+a,y+b+d,LF[0]]));dots(S,RO[2],[x-5,y-2+d],[x+3,y-2+d]);
        fill(S,x-9,y,x+9,y+5,(i,j)=>{const q=hyp((i-x)/(7.6*k),(j-y)/3.4);return q>1||q<.56?null:md(i,3)===0?RO[0]:i-x+(j-y)*2<-3?RO[3]:i-x+(j-y)<3?RO[2]:RO[1]})}};
    // each hangs on a tendril from the tip of a leaf
    const ty=a=>sin(w+a)*.8;
    tube(S,[[X+15,G-86],[X+22,G-84],[X+24,G-74],[X+18,G-62]],1.4,LF);tube(S,[[X-18,G-52],[X-26,G-50],[X-27,G-38],[X-20,G-28]],1.4,LF);tube(S,[[X+12,G-26],[X+24,G-28],[X+27,G-20],[X+20,G-14]],1.4,LF);
    pitcher(X+17+ty(0),G-67,23,1,0);pitcher(X-18+ty(2),G-46,24,1.04,2,1);pitcher(X+19+ty(4),G-28,18,.84,4);
    // the pot: cream iron round aqua glass, moss on top
    fill(S,X-15,G-17,X+13,G,(x,y)=>{const j=y-G+17,h=j<4?13.4:12-(j-4)*.24,u=(x-X+1)/h;if(abs(u)>1)return null;if(j<4)return j===0?'#ffffff':CR[u<-.4?3:u<.5?2:1];if(j===4)return CR[0];if(j>14)return CR[u<.2?2:1];if(abs(md(j-u*u*2,20)-9)<1)return CR[u<0?3:2];return u<-.55&&u>-.75?'#ffffff':u<-.2?AQ[2]:u<.55?AQ[1]:AQ[0]},1);
    S.blob([[X-9,G-17,5,3,MO],[X-1,G-18,6,3.6,MO],[X+7,G-17,5,3,MO]],1);S.part([[X-10,G-19,RO[2]],[X-9,G-19,RO[3]],[X+7,G-19,'#ffffff'],[X+8,G-19,PO[1]]]);
    const o=[];for(let i=0;i<5;i++){const t=(f/6+i/5)%1;o.push([X+[-17,18,-12,22,14][i]+sin(t*5+i)*3,G-[50,68,48,36,66][i]-t*16,t<.5?'#ffffff':PO[2]])}air(S,o,1);
  }];

  // ================= the decoration: a fountain. A goldfish jumps, a small blue bird takes a bath =================
  FR.gardenfountain=6;PACE.gardenfountain=5;TOY.gardenfountain='splash';GLOW.gardenfountain={c:'#d8fff4',y:46,r:46};
  art.gardenfountain=[110,109,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,WC=['#2f8fb0',AQ[1],AQ[2],'#ffffff'];
    const drum=(y,rx,ry,h,paint)=>fill(S,X-rx,y-ry,X+rx,y+ry+h,(x,q)=>{const u=(x-X)/rx;if(abs(u)>1)return null;const e=ry*sqrt(1-u*u);if(q<y-e||q>y+e+h)return null;if(q<=y+e)return ST[3];const j=q-y-e;return paint&&paint(u,j,x)||ST[u<-.55?3:u<.1?2:u<.7?1:0]},1);
    const water=(y,rx,ry,k)=>fill(S,X-rx,y-ry,X+rx,y+ry,(x,q)=>{const r=hyp((x-X)/rx,(q-y)/ry);if(r>1)return null;if(q<y-ry*sqrt(max(0,1-((x-X)/rx)**2))+1.4)return WC[0];const m=md(r*k-f/6*2,2);return m<.32?'#dffaf6':m<.7?AQ[2]:AQ[1]});
    // a step, and the great basin with a carved garland
    drum(G-12,51,8,3);
    drum(G-26,45,9,12,(u,j,x)=>{if(j<1.2)return'#ffffff';if(j<3)return ST[u<0?2:1];if(j<4)return ST[0];const a=Math.asin(u)*9,p=md(a,2)-1;if(abs(j-7-(1-p*p)*2.4)<.8)return u<.3?ST[3]:ST[2];if(abs(j-8.2-(1-p*p)*2.4)<.6)return ST[0];if(abs(p)>.86&&j>5&&j<8)return u<.3?RO[3]:'#e0a0b0';return null});
    water(G-26,41,6.6,5);
    // two lily pads and a pink lily
    for(const[a,b,r]of[[-27,-25,7],[27,-28,5.4]])fill(S,X+a-r,G+b-3,X+a+r,G+b+3,(x,y)=>{const u=(x-X-a)/r,v=(y-G-b)/(r*.36),q=hyp(u,v);return q>1||v>0&&abs(u-.3)<v*.3?null:q>.75&&v<.2?LF[3]:u<.1?LF[2]:LF[1]},1);
    for(const[a,c]of[[-150,RO[1]],[-30,RO[1]],[-120,RO[2]],[-60,RO[2]],[-90,RO[3]]])S.limb([X-28,G-26],[X-28+cos(a*rad)*4.4,G-26+sin(a*rad)*4.4],2.4,1.4,[RO[0],c,c,RO[3]]);S.part([[X-28,G-28,PO[1]],[X-28,G-27,PO[2]]]);
    // the foot of the bowl
    fill(S,X-10,G-52,X+10,G-22,(x,y)=>{const t=(y-G+52)/30,h=t<.12?9-t*20:t<.5?4+sin((t-.12)/.38*PI)*2.6:t<.62?4:4+(t-.62)*12,u=(x-X)/h;if(abs(u)>1||y>G-24+2*sqrt(1-u*u))return null;return abs(t-.56)<.04?PO[u<0?2:1]:ST[u<-.4?3:u<.25?2:u<.7?1:0]},1);
    // the bowl in the middle: a shell
    const bowl=(y,rx,ry,h)=>{fill(S,X-rx,y,X+rx,y+h,(x,q)=>{const v=(q-y)/h,b=rx*sqrt(max(0,1-v*v)),u=(x-X)/max(1,b);if(abs(u)>1)return null;const p=md(Math.asin(max(-1,min(1,u)))*4.6,1);return p<.2?ST[0]:ST[u<-.5?3:u<.2?2:1]},1);fill(S,X-rx-1,y-ry,X+rx+1,y+ry,(x,q)=>hyp((x-X)/(rx+1),(q-y)/ry)>1?null:x<X+rx*.4?'#ffffff':ST[2],1);water(y,rx-2,ry-1.4,3)};
    bowl(G-53,24,5,12);
    fill(S,X-5,G-70,X+5,G-51,(x,y)=>{const t=(y-G+70)/19,h=2.4+sin(t*PI)*1.6,u=(x-X)/h;return abs(u)>1?null:ST[u<-.3?3:u<.3?2:1]},1);
    bowl(G-71,11,3,7);
    // on top a rose of stone, pink from the morning
    rose(S,X,G-79,6.4,['#b87890','#e0a0b0','#f8ccd0','#fff4f0']);leaf(S,X-3,G-74,-165,7,2.4,ST);leaf(S,X+3,G-74,-15,7,2.4,ST);
    // water: arcs from the rose, then sheets from rim to rim
    const flow=(pts,k)=>S.part(pts.map(([x,y],i)=>[x,y,['#ffffff','#ffffff',AQ[2],AQ[1],AQ[2],'#e4fcfa'][md(i+k-f*2,6)]]));
    for(const s of[-1,1])for(const[dx,h,end]of[[19,7,-55],[8,6,-72]]){const o=[];for(let i=0;i<=30;i++){const t=i/30,x=X+s*(1+dx*t),y0=G-86,y=y0-h*4*t*(1-t)+(G+end-y0)*t*t;o.push([R(x),R(y)])}const seen=new Set(),q=o.filter(([x,y])=>!seen.has(x+','+y)&&seen.add(x+','+y));flow(q.concat(q.map(([x,y])=>[x+s,y])),dx)}
    const sheet=(y0,rx,ry,y1,us)=>{for(const[u,n]of us)for(let i=0;i<n;i++){const x=R(X+u*rx)+i,v=(x-X)/rx;if(abs(v)>1)continue;const a=ceil(y0+ry*sqrt(1-v*v)),b=R(y1+4*sqrt(1-v*v)),o=[];for(let y=a;y<=b;y++)o.push([x,y]);flow(o,i*2+R(u*7))}};
    sheet(G-71,11.4,2.4,G-57,[[-1,2],[-.35,2],[.3,2],[.86,2]]);sheet(G-53,24.6,4.4,G-27,[[-1,2],[-.74,3],[-.4,2],[.24,2],[.56,3],[.92,2]]);
    for(const[a,b]of[[-24,-26],[-16,-23],[-8,-22],[7,-22],[15,-23],[24,-26]]){const k=(f+abs(a))%2;S.part([[X+a-1-k,G+b,'#ffffff'],[X+a+2+k,G+b,'#ffffff'],[X+a,G+b,'#ffffff'],[X+a+1,G+b-1,'#e4fcfa'],[X+a+(k?3:-2),G+b-2,'#ffffff']])}
    // the goldfish
    {const P=[[31,-24,-60],[33,-33,-40],[36,-37,0],[39,-33,45],[41,-26,75],null][f];if(P){const[a,b,g]=P,c=cos(g*rad),s=sin(g*rad),x=X+a-6+2,y=G+b,O=['#c84818','#f87c28','#ffb04a','#ffe0a0'];fill(S,x-13,y-13,x+13,y+13,(i,j)=>{const p=(i-x)*c+(j-y)*s,q=-(i-x)*s+(j-y)*c;if(hyp((p-2)/6,q/4)<=1){if(hyp(p-5,q+1)<.8)return INK;if(p>1&&p<2.2)return O[0];return q<-1.6?O[2]:q<1.4?O[1]:O[3]}if(p<-3&&p>-10&&abs(q)<(-p-3)*.75+.8&&abs(q)>(-p-7)*.9)return md(p*1.3+abs(q),3)<1?O[1]:O[2];if(p>-1&&p<4&&q<-3&&q>-6+abs(p-1)*.6)return O[2];return null},1);if(f>0&&f<4)S.part([[x-9,y+7,'#ffffff'],[x-5,y+9,AQ[2]],[x+3,y+8,'#ffffff']])}
      if(f===5||f===0||f===4)S.part([[37,-24],[33,-23],[41,-23],[35,-27],[40,-27]].map(([a,b],i)=>[X+a-(f===0?5:0),G+b-(f===5?i%2*2:0),'#ffffff']))}
    // the bird, on the rim of the middle bowl
    {const x=X-22,y=G-60+(f===1||f===4?1:0),B=['#2f6fe0','#4fa6fa','#8fdcff','#e4faff'],u=f===2||f===3;S.limb([x-3,y+2],[x-9,y+(u?-2:4)],2.8,1.6,B,1);S.blob([[x,y+1,5,4,B],[x+3,y-3,3.6,3.4,B]],1,(p,q,t)=>q>y+1&&p>x-1?'#fff0dc':null);S.part([[x+4,y-4,INK],[x+7,y-3,PO[1]],[x+8,y-3,PO[0]],[x+3,y-2,RO[2]]]);S.limb([x-1,y],[x-(u?5:3),y+(u?-6:2)],3.4,1.8,[B[0],B[0],B[1],B[2]],1);S.part([[x,y+5,PO[0]],[x+2,y+5,PO[0]]]);if(u)S.part([[x-7,y-9,'#ffffff'],[x-2,y-10,AQ[2]],[x+6,y-9,'#ffffff']])}
    // ivy on the stone, roses at its foot
    for(const[pts,n]of[[[[-40,-18],[-36,-11],[-28,-8],[-20,-9],[-12,-5]],0],[[[42,-18],[38,-10],[30,-7]],1]]){tube(S,pts.map(([a,b])=>[X+a,G+b]),1.4,LF);pts.forEach(([a,b],i)=>{for(const s of[-1,1])leaf(S,X+a+s,G+b,s<0?-150-i*9:-20+i*8,6.4,2.8,LF,1,0,0)})}
    for(const[a,b,r]of[[-45,-6,5.4],[-36,-4,4],[45,-5,5],[36,-4,3.6]]){leaf(S,X+a,G+b,a<0?-170:-10,7.4,2.8,LF,1,0,0);rose(S,X+a,G+b,r)}
    twinkle(S,...[[X-14,G-96],[X+16,G-94],[X+30,G-62]][f>>1],1+f%2,'#e8fff8');
  }];

  // ================= on the wall: flowers pressed under glass. A real butterfly comes to look =================
  FR.pressedflowers=8;PACE.pressedflowers=7;TOY.pressedflowers='bell';
  art.pressedflowers=[86,74,(S,X,G,room,K)=>{
    const f=K.f,L=X-36,T=G-64,W1=72,H1=58,C1=L+36,C2=T+29;
    // a frame of cream iron with rounded corners, a mount of old paper with a rose line
    fill(S,L,T,L+W1,T+H1,(x,y)=>{const a=min(x-L,L+W1-x),b=min(y-T,T+H1-y),e=min(a,b);if(a<3&&b<3&&hyp(3-a,3-b)>3.4)return null;const tl=(x-L<y-T?x-L:y-T)<=e;if(e<1)return tl?'#ffffff':CR[1];if(e<4)return CR[tl?2:1];if(e<5)return CR[0];if(e<6)return PO[tl?1:2];if(e<7)return'#c8b48c';if(e<9)return'#fff6dc';if(e<10&&md(x+y,3)<2)return'#e89ab0';return smo(x/9,y/9,81)>.6?'#fff8e4':'#fdf0d2'},1);
    const F1=(x,y,a,l,k,r)=>leaf(S,x,y,a,l,k,r,0,0,0),line2=(a,b,c)=>S.part(lin(a,b,c)),DRY=['#3a6a4a','#5c9458','#8cba6a','#c4dc98'],flower=(x,y,r,n,c,h,o=0)=>{for(let i=0;i<n;i++)petal(S,x,y,o+i*360/n,r,r*2.3/n+.4,c,0,.25);S.blob([[x,y,r*.27,r*.27,h]])};
    // a fern, laid slantwise
    line2([C1-22,C2+19],[C1-16,C2-19],DRY[0]);for(let i=0;i<11;i++){const t=i/11,x=C1-22+6*t,y=C2+15-35*t,l=6.6*(1-t*.75)+1;F1(x,y,-14-t*20,l,1.4,DRY);F1(x,y,-140-t*-0,l,1.4,DRY)}
    // a big pink cosmos, a blue star, a yellow one, each with its stalk and leaves
    line2([C1-3,C2-6],[C1+1,C2+20],DRY[1]);F1(C1,C2+12,-155,10,2.2,DRY);F1(C1,C2+7,-28,10,2.2,DRY);flower(C1-3,C2-8,12,8,['#a83a6a','#dc6890','#f498b4','#d86890'],PO,-90);
    line2([C1+20,C2-9],[C1+14,C2+20],DRY[1]);F1(C1+17,C2+8,-150,8,2,DRY);F1(C1+17,C2+4,-20,9,2,DRY);flower(C1+20,C2-10,8.6,6,['#34589c','#5888d0','#8cb8ec','#4c78c4'],['#c89a3a','#f0cc5a','#fff0a8','#ffffff'],-90);
    line2([C1+23,C2+11],[C1+18,C2+20],DRY[1]);flower(C1+23,C2+10,5.8,5,['#b87424','#e8a838','#f8cc64','#cc8a2c'],['#8a4a2a','#b8683a','#d88a4a','#f0b070'],-90);
    line2([C1-12,C2+11],[C1-10,C2+20],DRY[1]);flower(C1-11,C2+10,5.6,5,['#7a52a0','#a87ccc','#cca8e8','#9468bc'],PO,-70);
    // a ribbon round the stalks, and slips of paper tape
    S.map(['pP.pP','PPpPP','.pPp.','pP.Pp','P...P'],{P:RO[2],p:RO[1]},C1-1,C2+17,1);S.part([0,1,2,3,4,5].flatMap(i=>[[C1+13+i,C2+15,'#ffffff'],[C1+13+i,C2+16,'#e0d0b0']]));
    // light on the glass
    S.part([].concat(...[[0,12],[3,5]].map(([d,n])=>Array.from({length:n},(_,i)=>[L+12+d+i,T+22-i,'#ffffff']))).filter(p=>p[1]>T+10));
    // a sprig of leaves and a rose over the top of the frame, the cord it hangs by
    for(const[a,x]of[[-172,-6],[-158,-4],[-8,6],[-22,4]])leaf(S,C1+x,T+2,a,13,3.2,LF,1,0,0);rose(S,C1,T,6);rose(S,C1-9,T+3,3.4,['#a06a28',PO[1],PO[2],PO[3]]);rose(S,C1+9,T+3,3.4,[BL[0],BL[1],BL[2],BL[3]]);
    // the butterfly: down, a rest on the frame with slow wings, up again
    const B=[[33,-6,0],[35,2,1],[33,9,0],[33,9,1],[33,9,2],[33,9,1],[33,9,0],[36,1,1]][f];fly(S,C1+B[0],T+B[1],B[2]);
  }];

  // ================= from the ceiling: orchids growing out of balls of moss =================
  FR.hangingorchids=6;PACE.hangingorchids=8;TOY.hangingorchids='music';GLOW.hangingorchids={c:'#ffe9b0',y:-24,r:22};
  const ORCH=['...W...','WW.W.WW','WWwWwWW','.WwrwW.','..rYr..','.W.R.W.','WW...WW'];
  art.hangingorchids=[106,51,(S,X,G,room,{f})=>{
    const w=f/6*2*PI,bloom=(x,y,c)=>S.map(ORCH,{W:c[3],w:c[2],r:c[1],R:c[0],Y:PO[1]},R(x)-3,R(y)-3,1);
    const PKO=[RO[0],RO[1],RO[2],'#ffc0d0'],WH=[RO[0],RO[1],'#ffe4ea','#ffffff'],YL=['#b83a2a','#e8702a','#ffd45c','#fff2a8'];
    const ball=(x0,y,r,p,c,sprays)=>{const s=sin(w+p)*1.2,x=X+x0+s,sh=sin(w+p+.7)*.8;
      for(const d of[-1,1])air(S,lin([X+x0,G],[x+d*r*.6,y-r*.6],WD[3]),1);S.part([[X+x0-1,G,CR[2]],[X+x0,G,CR[3]],[X+x0+1,G,CR[1]],[X+x0,G+1,CR[1]]]);
      // roots that look for the floor
      for(const[a,l]of[[-3,6],[1,8],[4,5]])S.part(lin([x+a,y+r-1],[x+a+sh*1.5,y+r+l],'#c8dcb0'));
      for(const[a,l]of[[-158,15],[-22,15],[-140,11],[-42,11]])leaf(S,x,y-r*.4,a+sh*2,l,3,LF,1,a<-90?-3:3,0);
      S.blob([[x,y,r,r*.92,MO]],1,(i,j,t)=>md(i*3+j*5,11)===0?MO[3]:md(i*2+j*7,13)===0?MO[0]:null);S.part(lin([x-r+1,y+1],[x+r-1,y+2],WD[2]));
      for(const[pts,n]of sprays){const q=pts.map(([a,b],i)=>[x+a+sh*i*.6,y+b]);tube(S,q,1.5,LF);const m=[];for(let i=0;i<n;i++){const t=(i+1)/n*(q.length-1),k=min(q.length-2,F(t)),e=t-k;m.push([q[k][0]+(q[k+1][0]-q[k][0])*e,q[k][1]+(q[k+1][1]-q[k][1])*e+1])}m.forEach(([a,b],i)=>i===n-1?S.blob([[a,b,1.8,2,[c[1],c[1],c[2],c[3]]]],1):bloom(a,b,c))}};
    ball(1,G+13,6,2,WH,[[[[2,-4],[8,-6],[13,1],[14,10],[13,18]],4],[[[-2,-4],[-8,-6],[-12,1],[-13,9]],3]]);
    ball(-33,G+22,7,0,PKO,[[[[-2,-5],[-10,-8],[-15,0],[-15,10],[-13,17]],4],[[[2,-5],[9,-7],[14,0],[15,9]],3]]);
    ball(34,G+23,6.4,4,YL,[[[[2,-4],[8,-7],[12,1],[12,12]],3],[[[-2,-5],[-7,-7],[-11,0],[-12,10],[-11,17]],4]]);
    // grains of pollen float down
    const o=[];for(let i=0;i<4;i++){const t=(f/6+i/4)%1;o.push([X+[-46,-17,24,47][i]+sin(t*6)*2,G+26+t*20,t<.6?PO[2]:PO[1]])}air(S,o,1);
  }];

  // ================= a small thing: a sprout that dances whenever nobody watches, and when somebody does =================
  FR.sproutpot=8;PACE.sproutpot=4;TOY.sproutpot='pop';GLOW.sproutpot={c:'#f0f4a8',y:18,r:14};
  art.sproutpot=[36,36,(S,X,G,room,K)=>{
    const f=K.f,a=f/8*2*PI,s=sin(a),b=abs(cos(a)),up=R((1-b)*0+abs(sin(a))*1.4),y0=G-up,tx=X+s*4,ty=y0-25+abs(s)*1.4;
    // the stalk leans to and fro, the leaves wave
    tube(S,[[X,y0-14],[X-s*1.6,y0-19],[tx,ty]],2.4,LF);
    leaf(S,tx,ty,-148+s*24,11.4,3.7,LF,1,-1.4,0);leaf(S,tx,ty,-32+s*24,11.4,3.7,LF,1,1.4,0);
    S.blob([[tx,ty-2.4,2.6,3,[RO[0],RO[1],RO[2],RO[3]]]],1);S.part([[tx,ty-5,RO[3]]]);
    // the pot: aqua glaze, a cream rim, a glad face
    fill(S,X-11,y0-15,X+11,y0,(x,y)=>{const j=y-y0+15,h=j<4?10:9-(j-4)*.24,u=(x-X-(j<4?s*.6:0))/h;if(abs(u)>1||j>14)return null;if(j<4)return j===0?'#ffffff':CR[u<-.3?3:u<.5?2:1];if(j===4)return AQ[0];return u<-.55?AQ[3]:u<.3?AQ[2]:u<.75?AQ[1]:AQ[0]},1);
    S.blob([[X-4,y0-15,3.4,1.8,MO],[X+3,y0-15,4,1.8,MO]]);
    const e=R(s*.8),happy=f%4===1||f%4===2;S.part((happy?[[-4,-7],[-3,-8],[-2,-7],[2,-7],[3,-8],[4,-7]]:[[-3,-8],[-3,-7],[3,-8],[3,-7]]).map(([p,q])=>[X+p+e,y0+q,INK]));S.part([[-5,-5],[5,-5],[-6,-5],[6,-5]].map(([p,q])=>[X+p+e,y0+q,RO[2]]));S.part(happy?[[X-1+e,y0-5,'#a83a50'],[X+e,y0-5,'#a83a50'],[X+1+e,y0-5,'#a83a50'],[X+e,y0-4,'#ff8aa0']]:[[X-1+e,y0-5,'#a83a50'],[X+e,y0-4,'#a83a50'],[X+1+e,y0-5,'#a83a50']]);
    const t=f/8,N=['.nn','.n.','nn.','nn.'],note=(x,y,c)=>air(S,N.flatMap((r,j)=>[...r].flatMap((k,i)=>k==='n'?[[R(x)+i,R(y)+j,c]]:[])));note(X+11+sin(t*6),G-14-t*9,PO[2]);note(X-14-sin(t*6),G-12-md(t+.5,1)*9,RO[2]);
  }];

  // ================= the air: grains of pollen in the light, petals, and small blue butterflies =================
  const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k])),DOT=['.a.','awa','.a.'],PET=['.aa.','abba','bbb.','.b..'];
  HOME_MORE.airs.garden={way:'float',n:17,t:300,a:.95,back:'rays',ray:['#fff2a8','#e8ffd0'],pics:[pic(DOT,{a:'#ffe27a',w:'#ffffff'}),pic(['bb.bb','bAbAb','.bkb.','.b.b.'],{b:'#4f9cf4',A:'#c8f0ff',k:'#24306a'}),pic(['aa','aa'],{a:'#fff2b0'}),pic(PET,{a:'#ffe0e8',b:'#ff8fb0'}),pic(DOT,{a:'#d8f79a',w:'#ffffff'}),pic(['a'],{a:'#fff6c8'}),pic(PET.map(r=>[...r].reverse().join('')),{a:'#ffffff',b:'#ffb6ca'})]};
}
