'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The snow woman: tall, pale and calm. She has stood on this summit alone for so long that she has forgotten she can
// feel anything, and she does everything slowly, even attacking. Her hair moves on its own and her hem is falling snow.
{
  const C={skin:['#b9bfe4','#dfe3f7','#f8f8ff','#ffffff'],hair:['#0a0920','#17163e','#2b2c68','#5a68b8'],sheen:'#9db2f2',
    white:['#8296d0','#bccbf0','#e8effd','#ffffff'],ice:['#3f78c4','#74b0ea','#b2defa','#e9f9ff'],blue:['#1f2b74','#304ea6','#5684d8','#94c0f6'],
    obi:['#10103c','#1e2364','#33429a','#6278cc'],red:['#6a1434','#ae2a4c','#e4566e','#ffa6b0'],silver:['#5a6ca8','#9fb2de','#dce8fa','#ffffff'],pink:['#d8648e','#f59ab8','#ffc9d8','#fff2f6']};
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
  const FLAKE=[['....w....','.w..w..w.','..w.w.w..','...wcw...','wwwcwcwww','...wcw...','..w.w.w..','.w..w..w.','....w....'],['...w...','.w.w.w.','..wcw..','wwcwcww','..wcw..','.w.w.w.','...w...'],['w.w.w','.wcw.','wcwcw','.wcw.','w.w.w'],['.w.','wcw','.w.']],FK={w:'#ffffff',c:'#9fdcff'};
  const flake=(T,x,y,n,sep)=>{const m=FLAKE[n],h=(m.length-1)/2;T.map(m,FK,Math.round(x)-h,Math.round(y)-h,sep)};
  // the head, eyes and mouth: typed by hand, three-quarters to the left
  const HEAD=['.......bbbbbbb......','.....bbccccccbbb....','....bccdddcccccbbb..','...bccddccbbcccccbb.','..bccddccbssbcccccb.','..bccdccbssssbccccbb','.bcccccbssssssbcccba','.bccccbhsssssssbccba','.bccbbhssssssssbbcba','.bccbhssssssssssbcba','.bcb.hssssssssssSbba','.bcb.hssssssssssSbba','.bb..hssssssssssSbba','.bb..hssssssssssSbba','.bb..hsssssssssSSbba','.bb...ssssssssSSSbba','..b...sssssssSSS.bba','..b....sssssSSS..bba','........sssSS....bba','.................bb.'];
  const EYES={calm:['...........','.kkk..kkkkk','..vk..vvkk.','...........'],open:['..kk...kkk.','.kkk..kkkkk','.iwk..iiwk.','..v....vv..'],shut:['...........','...........','.k.k..k...k','..k....kkk.'],smile:['...........','..k....kkk.','.k.k..k...k','...........'],
    glare:['kk......kkk','.kkk.kkkkkk','..ii..iiik.','...w..ww...'],wide:['.kkk..kkkk.','kwwk.kwwwwk','.kiw..kiiwk','..ww...www.'],hurt:['.kk.....kkk','...k..kk...','.kk.....kkk','...........']};
  const MOUTH={calm:['.rr.','.pp.'],blow:['.rr.','.rr.'],open:['.rr.','.kk.','.pp.'],smile:['r..r','.rr.'],sad:['....','.rr.','r..r']};
  // long black hair: every strand leaves the head and finds its own way. a: where it streams to (90 = down), f: how far it fans
  function hair(T,hx,hy,a,f,len,w,wv){
    const N=19;for(let q=0;q<N;q++){const i=(q*7)%N,s=i/(N-1),o=[];let x=hx+mix(-1,8,ss(s)),y=hy+mix(-8,7,s);const a0=mix(-8,88,s),a1=a+(s-.5)*f,L=(58+fxRand(i,3)*18-Math.abs(s-.6)*22)*len,k0=fxRand(i,5);
      for(let d=0;d<L;d+=.8){const t=d/L,an=rad(mix(a0,a1,ss(t*1.9))+Math.sin(t*6.6-w+s*2.2)*wv*Math.min(1,t*1.7)+Math.sin(t*15-w*2+i)*wv*.22*t),r=2.5*(1-t*t)*(.8+.35*k0)+.3,nx=-Math.sin(an),ny=Math.cos(an);x+=Math.cos(an)*.8;y+=Math.sin(an)*.8;if(y>BG_-5)break;
        const lit=i%2===0&&t>.12+s*.1&&t<.2+s*.1+k0*.05||t>.5&&t<.56+k0*.05&&i%3===0;for(let b=-r;b<=r;b+=.6)o.push([x+nx*b,y+ny*b,lit&&b<r*.2?C.sheen:b<-r*.35?C.hair[i%3?2:3]:b<r*.4?C.hair[1]:C.hair[0]])}
      T.part(o,q%4===0?1:0)}
  }
  // one long hanging sleeve, from the shoulder to the wrist, L pixels deep, its opening trimmed with every layer she wears
  function sleeve(T,sh,h,L,sway,hand,turn=1){
    const o=[],dx=h[0]-sh[0],dy=h[1]-sh[1],l=Math.hypot(dx,dy)||1;const lean=Math.max(0,dy/l),gy=1,G0=turn<0?1.15:-.4,G1=turn<0?.12:-.4;
    const na=Math.ceil(l*2.2)+8,nb=Math.ceil(L*2);
    for(let i=0;i<=na;i++){const a=i/na,gx=mix(G0,G1,a)*lean+sway*.02,sag=Math.sin(a*3.14)*1.6,hl=mix(9,L,ss((a-.02)/(turn<0?.42:.5)))*(a>.86?1-Math.pow((a-.86)/.14,2)*.13:1);
      for(let j=0;j<=nb;j++){const b=j/nb,D=b*hl,x=sh[0]+dx*a+gx*D+sway*b*b*.5+Math.sin(b*4+sway*.2)*b*1.2,y=sh[1]+dy*a+sag+gy*D,fold=Math.sin(a*11+b*2.4+.6),v=.62-b*.42-a*.12+fold*.24,t=b<.035?3:v>.56?3:v>.24?2:v>-.02?1:0,m=(Math.round(x)+Math.round(y))%2?.05:-.05;
        const R=b+m>.84?C.blue:b+m>.56?C.ice:C.white;let c=R[t];const e=(1-a)*l;
        if(e<1.3)c=C.white[2];else if(e<2.4)c=C.blue[1];else if(e<3.5)c=C.ice[2];if(D>hl-1.5)c=b>.5?C.white[3]:c;o.push([x,y,c])}}
    T.part(o,1);
    if(L>18){const at=(a,b)=>[sh[0]+dx*a+(mix(G0,G1,a)*lean+sway*.02)*b*L+sway*b*b*.5,sh[1]+dy*a+gy*b*L];const[p1,p2]=[at(.55,.72),at(.78,.42)];flake(T,p1[0],p1[1],2);flake(T,p2[0],p2[1],3)}
    if(hand){const[mx,my]=h;T.map(HAND[hand],{s:C.skin[2],S:C.skin[1],h:C.skin[3]},Math.round(mx)+HAND_AT[hand][0],Math.round(my)+HAND_AT[hand][1],1)}
  }
  const HAND={palm:['h.....h.','hss..hs.','.sssssss','..SSSSS.'],rest:['.hss','hsss','hsSS','s.S.'],up:['h.h.h','hshsh','sssss','.sssS','..SS.'],face:['.hs.','hsss','hsss','.sSS'],point:['....hh','hhssss','..ssSS','...SS.']};
  const HAND_AT={palm:[-7,-2],rest:[-3,-1],up:[-3,-5],face:[-2,-3],point:[-6,-2]};
  // the paper umbrella she comes down with
  function umbrella(T,x,y,spin,open,tilt){
    const U=bossSheet(),rx=6+27*open,ry=20-6*open,o=[];for(let y=46;y<90;y++)U.part([[100,y,C.obi[3]],[101,y,C.obi[1]]],0);U.part([[99,88,C.red[2]],[100,88,C.red[2]],[101,88,C.red[1]],[99,86,C.red[3]],[100,86,C.red[2]],[101,86,C.red[1]]],0);
    for(let j=-ry;j<=3;j++)for(let i=-rx;i<=rx;i++){const e=i/rx,f=j>0?0:j/ry,scal=2.6*Math.abs(Math.sin((e*1.5+spin)*5.2))*(1-Math.abs(e)*.6);if(e*e+f*f>1||j>scal)continue;
      const r=Math.sqrt(e*e*.8+Math.pow(1+j/ry,2)*.5),seg=(Math.asin(cl(e,-1,1))*3.4+spin*5.2),st=Math.abs(seg-Math.round(seg)),l=.5-e*.6-f*.25,t=l>.75?3:l>.35?2:l>0?1:0;o.push([100+i,46+j,st<.07?C.blue[0]:r>.5&&r<.72?C.white[Math.max(1,t)]:C.blue[t]])}
    U.part(o,1);U.blob([[100,46-ry,4,2.6,C.silver]],1);for(const[a,b,r]of[[-9,-.92,6],[4,-.96,7],[14,-.84,5]])if(open>.6)U.blob([[100+a,46+ry*b+1,r,2.4,C.white]],0);
    const c=Math.cos(rad(-tilt)),s=Math.sin(rad(-tilt)),q=[];for(let b=-30;b<=44;b++)for(let a=-38;a<=38;a++){const X=Math.round(100+a*c-b*s),Y=Math.round(46+a*s+b*c),k=U.g[Y]&&U.g[Y][X];if(k)q.push([x+a,y+b,k])}T.part(q,1);
  }
  function draw(p){
    const{tilt=0,head=[0,0],nod=0,eyes='calm',mouth='calm',far=[-25,-54],near=[13,-35],fs=0,ns=0,fh='palm',nh='rest',ha=58,hf=50,hl=1,w=0,wv=20,orb=0,orbR=1,palm=1,form=1,melt=0,umb=0,ux=0,uy=0,us=0,uo=1,ut=0,tear=0,hem=0,sq=0,nearFront=1}=p,S=bossSheet(),X=BX-2,G=BG_-3,B=bossSheet();
    const hx=X-7+head[0],hy=G-71+head[1]+sq,cy=G-57+sq;
    // crystals that go round her, half behind and half in front
    const orbit=(P,front)=>{if(orbR<=0)return;for(let i=0;i<5;i++){const a=orb+i*TAU_/5,z=Math.sin(a);if((z>0)!==front)continue;flake(P,X-2+Math.cos(a)*(40+i%2*5)*orbR,G-46+z*9+Math.sin(a*2+i)*4-(i-2)*7,z>0?(i%2?1:0):2)}};
    if(form>.2)hair(B,hx+1,hy,ha,hf,hl,w,wv);
    if(!nearFront)sleeve(B,[X+9,cy+2],[X+near[0],G+near[1]],29,ns,nh,-1);
    sleeve(B,[X-8,cy+2],[X+far[0],G+far[1]],33,fs,fh,1);
    // the skirt: it widens, trails to the right, and its hem is already snow
    const y0=G-36+sq,y1=G,o=[],mid=v=>X-1+hem*v*v,lf=v=>mid(v)-9.5-4*v-9*v*v*v,rt=v=>mid(v)+10+6*v+20*v*v*v;
    for(let y=Math.floor(y0);y<=y1+2;y++){const v=(y-y0)/(y1-y0),a=lf(v),b=rt(v);for(let x=Math.floor(a);x<=b;x++){const u=(x-a)/(b-a),fold=Math.sin(u*17-v*2+hem*.1)*(.25+v*.5),l=.78-u*.95+fold*.3-(u>.32&&u<.38+v*.05?.4:0),t=l>.52?3:l>.16?2:l>-.18?1:0,m=(x+y)%2?.045:-.045,front=u<.34-v*.06;
      
      const R=v+m>.9?C.white:v+m>.68?C.blue:v+m>.4?C.ice:C.white;let c=R[v>.9?Math.max(1,t):t];
      if(front&&u>.24-v*.05&&v<.9)c=[C.blue[2],C.white[3],C.ice[1]][Math.floor((u-(.24-v*.05))/.036)]||c;o.push([x,y,c])}}
    B.part(o,1);for(const[a,b,n]of[[12,-13,1],[-7,-9,2],[25,-7,2],[5,-21,2],[17,-23,3],[-9,-20,3]])flake(B,mid(1+b/36)+a,G+b,n);
    // body: a slim bodice under many collars, and a deep sash with one red cord, the only warm thing about her
    pxPoly(B,[[X-12,cy+3],[X-6,cy-2],[X+6,cy-2],[X+12,cy+3],[X+10,cy+13],[X-10,cy+13]],(x,y)=>{const u=(x-X+12)/24;return C.white[u<.3?3:u<.62?2:1]},1);
    pxPoly(B,[[hx-2,hy+6],[hx+5,hy+5],[hx+5,cy+2],[hx-1,cy+3]],(x,y)=>y<cy-4||x>hx+2?C.skin[0]:C.skin[1],1);
    {const nx=X-5+head[0]*.4,q=[],LAY=[C.white[3],C.blue[1],C.ice[2],C.white[3],C.blue[2],C.white[2]];for(let y=cy-5;y<=cy+12;y++){const v=(y-cy+5)/17;for(let x=X-13;x<=X+13;x++){const L=Math.round(nx-4.5+(y-cy+5)*.62),R=Math.round(nx+4.5-(y-cy+5)*.3),d=x<=L?L-x:x>=R?x-R:-1,lay=Math.floor(d/1.5);if(d<0||lay>5||y<cy-4+Math.abs(x-nx-2)*.42)continue;q.push([x,y,LAY[lay]])}}B.part(q,0)}
    pxPoly(B,[[X-10.5,cy+11],[X+10.5,cy+11],[X+11,cy+22],[X-11,cy+22]],(x,y)=>{const u=(x-X+11)/22;return C.obi[y<cy+12?3:u<.25?2:u<.7?((x+y*2|0)%7===0?2:1):0]},1);
    flake(B,X-5,cy+17,1);flake(B,X+6,cy+16,3);
    B.limb([X-10.5,cy+17],[X+10.5,cy+17],2.2,2.2,C.red,0);B.blob([[X-1,cy+17,3,2.6,C.red]],1);B.limb([X-1,cy+19],[X-2+hem*.15,cy+28],1.8,2.6,C.red,1);B.limb([X+1,cy+19],[X+2+hem*.2,cy+25],1.6,2.4,C.red,0);
    if(nearFront)sleeve(B,[X+9,cy+2],[X+near[0],G+near[1]],29,ns,nh,-1);
    // the head
    const H=bossSheet(),x0=Math.round(hx)-9,h0=Math.round(hy)-10,K={a:C.hair[0],b:C.hair[1],c:C.hair[2],d:C.sheen,s:C.skin[2],S:C.skin[1],h:C.skin[3],k:'#15123a',i:'#3f9be8',w:'#ffffff',v:'#8fb4ea',r:C.red[1],p:'#f3a9bc'};
    H.map(HEAD,K,x0,h0,1);H.map(EYES[eyes],K,x0+5,h0+9);if(eyes!=='glare')H.map(['pp....ppp'],{p:'#f7cfe0'},x0+6,h0+14);H.map(MOUTH[mouth],K,x0+8,h0+(mouth==='smile'?14:15));H.part([[x0+8,h0+13,C.skin[0]]]);
    if(tear)H.part([[x0+12,h0+11+tear,'#fff3d6'],[x0+12,h0+12+tear,'#ffd08a'],[x0+13,h0+12+tear,'#ffb06a'],[x0+12,h0+13+tear,'#ffb06a']]);
    // a snow crystal of silver in her hair, with three drops of ice that swing
    for(const[d,l]of[[18,4],[20,6],[22,4]])H.shard(x0+d-Math.sin(w+d)*.8,h0+7,l+2,2.8,92+Math.sin(w+d)*9,C.ice,0);H.blob([[x0+18,h0+5,4.4,4.2,C.obi]],0);flake(H,x0+18,h0+5,1);
    B.lay(H,nod,hx+1,hy+8,1);
    if(nh==='face')B.map(HAND.face,{s:C.skin[2],S:C.skin[1],h:C.skin[3]},Math.round(X+near[0])-3,Math.round(G+near[1])-4,1);
    S.lay(B,tilt,X,G-20);
    const g=clipGround(S,BG_+2).done(),pen=(x,y,c,over)=>{x=Math.round(x);y=Math.round(y);if(x>0&&x<199&&y>0&&y<BG_+2&&(over||!g[y][x]))g[y][x]=c},P={map(m,k,x,y){m.forEach((r,j)=>[...r].forEach((c,i)=>c!=='.'&&pen(x+i,y+j,k[c],P.over)))}};
    // the hem comes apart into snow, and the snow blows along
    const y9=G-9;for(let y=y9;y<BG_+2;y++)for(let x=X-30;x<X+46;x++){if(!g[y][x])continue;const u=(y-y9)/10,n=fxRand(Math.round(x-w*2.2)*3,y);if(n<u*u*1.25)g[y][x]=null;else if(n<u*1.5)g[y][x]=n<.5?'#ffffff':'#d3ecfd'}
    for(let i=0;i<44;i++){const u=((w/TAU_*(1+i%2)+fxRand(i,1))%1+1)%1,x=X-27+fxRand(i,2)*62+u*(9+i%4*3)+hem*.8,y=G-5+u*9+fxRand(i,4)*2-(i%5===0?u*9:0);if(fxRand(i,6)<.2+u*.4)continue;pen(x,y,i%3?'#ffffff':'#bfe0fb',1);if(i%4===0){pen(x+1,y,'#dceefd',1);pen(x,y+1,'#a9cdf2',1)}}
    // coming: she is snow from the top down. going: she is petals from the hem up
    if(form<1||melt>0){const cut=form<1?mix(G-90,G+4,form):mix(G+6,G-96,melt);for(let y=1;y<BG_+2;y++)for(let x=1;x<199;x++){if(!g[y][x])continue;const d=y-cut+(melt>0?Math.sin(x*.13+w)*7+Math.sin(x*.37-w*1.7)*4-Math.max(0,x-X-14)*.35:Math.sin(x*.2)*3),n=fxRand(x*7+Math.round(w*3),y);if(d>0||d>-13&&n<(d+13)/13)g[y][x]=null;else if(melt>0&&d>-15&&n>.45)g[y][x]=C.pink[n>.8?3:n>.62?2:1];else if(form<1&&d>-9&&n>.5)g[y][x]='#ffffff'}}
    if(umb>.99){const U=bossSheet();umbrella(U,X-6+ux,G-86+uy,us,uo,ut);U.done().forEach((r,y)=>r.forEach((c,x)=>{if(c)g[y][x]=c}))}
    orbit(P,false);P.over=1;orbit(P,true);if(palm>0&&form>=1){const[a,b]=[X+far[0]-3,G+far[1]-8-Math.sin(w)*1.2];flake(P,a,b,palm>.6?0:palm>.3?1:2)}
    return g;
  }
  const BASE={dx:0,y:0,tilt:0,head:[0,0],nod:0,far:[-25,-54],near:[13,-35],fs:0,ns:0,ha:58,hf:50,hl:1,w:0,wv:20,orb:0,orbR:1,palm:1,form:1,melt:0,umb:0,ux:0,uy:0,us:0,uo:1,ut:0,tear:0,hem:0,sq:0,eyes:'calm',mouth:'calm',fh:'palm',nh:'rest',nearFront:1};
  const HIT={dx:7,tilt:10,head:[4,-1],nod:14,eyes:'hurt',mouth:'open',far:[-22,-66],near:[23,-50],fs:-22,ns:-18,fh:'up',nh:'up',ha:128,hf:70,wv:30,palm:0,hem:-12,w:1};
  const BREATH={far:[-19,-62],near:[21,-34],eyes:'shut',palm:.5,head:[1,-1],nod:6,tilt:5,ha:78,hf:40,fs:4,ns:6,hem:3};
  const RAISE={far:[-27,-76],near:[25,-77],fh:'up',nh:'up',ha:-22,hf:165,hl:1.02,wv:24,palm:0,orbR:1.25,y:5,head:[0,-1],nod:3};
  MONSTERS.yukionna=boss4(draw,BASE,{
    // an old paper umbrella comes down out of the sky, turning. Snow falls from its rim, and the snow is her
    arrive:[[(k,u)=>({form:0,orbR:0,palm:0,umb:1,ux:-9+Math.sin(u*7)*18*(1-u),uy:-16+30*ss(u),ut:Math.cos(u*7)*15*(1-u),us:k*.07}),20],
      [(k,u)=>({form:u,orbR:0,palm:0,umb:1,ux:-9,uy:14,us:1.4+k*.05,eyes:'shut',far:[-15,-54],fh:'rest',near:[14,-36],nod:-4,ha:80,hf:26,w:k*.15}),19],
      [{orbR:0,palm:0,umb:1,ux:-9,uy:14,us:2.4,eyes:'shut',far:[-15,-54],fh:'rest',nod:-4,ha:80,hf:26,w:2.9},4],
      [(k,u)=>({orbR:0,palm:0,umb:1,uy:14-40*u*u,ux:-9-22*u,ut:-20*u,us:2.4+k*.25,eyes:'open',far:[-15-13*u,-54-14*u],fh:'up',ha:66,hf:46,w:3+k*.2}),8],
      [(k,u)=>({orbR:u,orb:-1.5+u*1.5,palm:u>.6?1:0,eyes:'calm',ha:48+10*u,hf:58,w:4.4+u*1.9}),9,5],[{w:TAU_},3,3]],
    // she watches the crystal over her palm. For a moment she nearly smiles
    idle:[[(k,u)=>{const q=ss((k-24)/8)*(1-ss((k-60)/9));return{w:u*TAU_,orb:u*TAU_,y:Math.sin(u*TAU_)*1.6,hem:Math.sin(u*TAU_+.6)*3,fs:Math.sin(u*TAU_-1)*2,ns:Math.sin(u*TAU_-1.4)*2,head:[-2*q,1.4*q],nod:-7*q,far:[-25+q*2,-54-q*2],eyes:[9,10,72].includes(k)?'shut':q>.8&&k<52?'open':k>=52&&k<60?'smile':'calm',mouth:q>.9?'smile':'calm',ha:58+Math.sin(u*TAU_+1)*5}},82]],
    // one slow breath over the open palm, and frost runs across the snow and flowers under the student
    breath:[[{...BREATH},8,7],[k=>({...BREATH,tilt:6,sq:-1,w:k*.1,palm:k%4<2?.7:.5}),5,2],[k=>({far:[-21,-61],near:[24,-37],eyes:'calm',mouth:'blow',palm:k<2?.3:0,head:[-4,1],nod:-6,tilt:-7,ha:28+Math.sin(k*.5)*4,hf:64,hl:1.06,wv:26,fs:-9,ns:10,hem:7,w:.5+k*.34}),21,3,'in'],[{far:[-24,-57],mouth:'smile',eyes:'shut',tilt:-2,ha:46,palm:0,w:7.6,near:[16,-36]},12,6],[{w:TAU_*2-3,palm:.4},6,5],[{w:TAU_},3]],
    // both sleeves and all her hair go up; the picture goes white; when it clears there is a ring of icicles round the student
    white:[[{...RAISE,eyes:'shut'},8,6,'back'],[k=>({...RAISE,eyes:'shut',y:5+k*.35,w:k*.24,orb:k*.16,fs:wob(k,1.5),ns:wob(k,1.5)}),9],[{far:[-34,-58],near:[33,-58],fh:'up',nh:'up',eyes:'glare',mouth:'blow',ha:10,hf:120,hl:1.1,wv:30,palm:0,orbR:1.4,orb:1.6,w:2.6,y:5,tilt:-4,fs:10,ns:-10},3,2,'in'],
      [k=>({far:[-32,-52],near:[30,-50],fh:'up',nh:'up',eyes:'glare',ha:14+Math.sin(k*.3)*5,hf:104,hl:1.05,wv:26,palm:0,orbR:1.4,orb:1.6+k*.05,w:2.6+k*.24,y:5-k*.1}),21,3],[{far:[-20,-50],near:[13,-45],fh:'point',eyes:'glare',ha:80,hf:40,palm:0,tilt:-5,orbR:1,orb:3,w:8.2,fs:-10},11,2,'in'],[{palm:0,orb:TAU_,w:TAU_+3,eyes:'shut'},7,6],[{orb:TAU_,w:TAU_*2},4,3]],
    hurt:[[HIT,5,1],[{tilt:4,eyes:'open',near:[0,-62],nh:'face',ns:6,far:[-20,-48],fh:'rest',palm:0,ha:38,hf:60,dx:3,w:2,nod:-4},4,3],[{},1],[{},3,3]],
    // a warm tear. She had forgotten those. She smiles, and spring comes up through her from the hem
    escape:[[HIT,5,1],[{head:[0,2],nod:-9,eyes:'shut',far:[-20,-45],fh:'rest',palm:0,orbR:0,ha:86,hf:26,w:2},6,4],[(k,u)=>({head:[0,2],nod:-7,eyes:'shut',tear:1+Math.min(4,k*.5),near:[1,-62],nh:'face',far:[-20,-45],fh:'rest',palm:0,orbR:0,ha:88,hf:24,w:2+k*.1}),9,4],
      [(k,u)=>({head:[-3,2],nod:-8,eyes:'open',far:[-23,-56],near:[13,-36],palm:0,orbR:0,ha:80,hf:28,w:3+k*.1}),9,4],[(k,u)=>({head:[0,-1],nod:6,eyes:'smile',mouth:'smile',far:[-23,-56],palm:0,orbR:0,ha:64,hf:40,w:4+k*.12}),9,5],
      [(k,u)=>({melt:Math.pow(u,.9),head:[0,-1],nod:7,eyes:'smile',mouth:'smile',far:[-24-u*3,-56-u*12],near:[14+u*8,-37-u*20],fs:-6*u,ns:6*u,palm:0,orbR:0,ha:64-60*u,hf:40+50*u,wv:26,w:5+k*.2,y:u*4}),32,2],[{melt:1.3,palm:0,orbR:0,far:[-27,-68],y:4},2]]
  },{hits:{breath:32,white:44},shake:{white:44},gone:84});

  // ---- what her moves leave in the air and on the snow
  const kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})()),put=(p,g,x,y,hide=0,seed=0)=>g.forEach((r,j)=>r.forEach((c,i)=>{if(c&&y+j<BG_+5&&!(hide&&fxRand(i*3+j*61,seed)<hide))p(x+i,y+j,c)}));
  // a flower of ice, its back petals behind the student and its front petals before their feet. o: how far open
  const leaf=(T,x,y,l,w,a,r,sep)=>{const A=rad(a),ux=Math.cos(A),uy=Math.sin(A),o=[],n=Math.ceil(l+w);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const t=(i*ux+j*uy)/l,d=-i*uy+j*ux;if(t<0||t>1)continue;const h=w/2*(t<.55?Math.sqrt(1-Math.pow((.55-t)/.62,2)):Math.pow(1-(t-.55)/.45,.75));if(Math.abs(d)>h)continue;const e=h-Math.abs(d);o.push([x+i,y+j,e<1.1||t>.9?r[3]:Math.abs(d)<.6&&t<.75?r[1]:d<0?r[2]:t<.4?r[0]:r[1]])}T.part(o,sep)};
  const SMALL=['.......w.......','......wiw......','..w...wiw...w..','.wiw.wiibw.wib.','.wiiwwiibwwibw.','..wiiwiibwibw..','.wwwiiwiwibwww.','wiiiiwwywwibbbw','.wwibiwwwibbww.','...wwwwwwwww...'],BUD=['...w...','..wib..','.wiibb.','.wiibb.','..wbb..'],SK={w:'#ffffff',i:C.ice[2],b:C.ice[1],y:'#fff3c0'};
  function flower(p,x,z,o,front,hide){if(o<=0)return;if(z<.9){if(!front)return;const m=o<.5?BUD:SMALL,w=m[0].length;put(p,m.map(r=>[...r].map(c=>SK[c]||null)),Math.round(x-w/2),GY+4-m.length,hide,5);return}
    const q=Math.round(o*8)/8,W=84,H=56,g=stamp('f'+q+front,W,H,T=>{
      const pet=front?[[-176,28,12],[-4,28,12],[-153,27,14],[-27,27,14],[-124,21,14],[-56,21,14],[-90,17,15]]:[[-152,36,15],[-28,36,15],[-128,40,16],[-52,40,16],[-106,43,16],[-74,43,16],[-90,44,16]];
      for(const[a,l,w]of pet){const A=-90+(a+90)*Math.min(1.06,q),L=l*(.55+.45*Math.min(1.1,q));leaf(T,W/2+Math.cos(rad(A))*2,H-7,L,Math.max(5,w*Math.min(1,.4+q*.6)),A,front?C.ice:['#3b62b4','#5b92da','#8cc6f2','#d9f1ff'],1)}});put(p,g,Math.round(x-W/2),BG_+2-H+5,hide,front+3)}
  const FL=[[72,.42,26],[90,.4,23],[107,.4,20],[HX,1,32],[7,.4,38]],openAt=u=>u<0?0:u<1?.25:u<2?.62:u<3?1.12:1;
  const icicle=(p,x,y,a,l,seed,hide)=>{const A=Math.round(a/6)*6,ca=Math.cos(rad(A)),sa=Math.sin(rad(A)),g=stamp('i'+A+l,48,48,T=>{const o=[];for(let j=-24;j<24;j++)for(let i=-24;i<24;i++){const t=(i*ca+j*sa)/l+.5,d=-i*sa+j*ca,h=t<0?0:t<.14?2+t*12:3.8*(1-(t-.14)/.86)+(Math.sin(t*22)*.35);if(t<0||t>1||Math.abs(d)>h)continue;o.push([24+i,24+j,d<-h*.3?C.ice[3]:d<h*.35?C.ice[2]:C.ice[1]])}T.part(o)});put(p,g,Math.round(x-24),Math.round(y-24),hide,seed)};
  const PET=[['.32.','3221','.21.'],['.33','322','21.'],['3221'],['23.','122','.12']],petal=(p,x,y,ph,c=C.pink,big=1)=>{const m=PET[Math.floor(((ph/1.57)%4+4)%4)];if(!big){p(x,y,c[2]);p(x+1,y,c[1]);return}m.forEach((r,b)=>[...r].forEach((q,a)=>q!=='.'&&p(x+a,y+b,c[q])))};
  const poseAt=(l,k)=>{for(const[q,d]of l){if(k<d)return q;k-=d}return l[l.length-1][0]};
  const DARK=new Set([...C.hair,C.sheen,'#15123a',C.red[0],C.red[1],C.red[2],'#3f9be8',C.obi[0],C.obi[1],C.obi[2]]),dim=c=>DARK.has(c);
  BOSS_BACK.yukionna=function(p,mv,k){
    if(mv==='breath')for(const[x,z,t]of FL)flower(p,x,z,openAt(k-t),0,k>52?(k-52)/7:0);
    // while she raises the storm the sky fills with driven snow
    if(mv==='white'&&k>5&&k<44)for(let i=0;i<Math.min(90,(k-5)*8);i++){const v=6+fxRand(i,3)*7,x=((fxRand(i,1)*230-k*v)%230+230)%230-15,y=fxRand(i,2)*94;for(let q=0;q<3+i%4;q++)p(x+q,y-q*.2,i%3?'#8fa9d6':'#dfeafc')}
  };
  BOSS_FX.yukionna=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,x=MON_AT_;
    if(mv==='arrive'){
      if(k<22){const u=k/22;for(let i=0;i<16;i++){const q=((k*.09+i*.0625)%1);if(q*22>k)continue;p(x-15+Math.sin(u*7)*18*(1-u)+(fxRand(i,1)-.5)*58,BG_-104+30*ss(u)+26+q*56,i%3?'#ffffff':'#9fdcff')}}
      if(k>=15&&k<43)for(let i=0;i<70;i++){const q=((k*.075+fxRand(i,2))%1),X=x-4+(fxRand(i,1)-.5)*(50-q*6)+Math.sin(q*8+i)*2,Y=20+q*76;if(k<22&&q>(k-15)/8||k>38&&q<(k-38)/5)continue;p(X,Y,i%4?'#ffffff':'#bfe0fb');if(i%5===0)p(X+1,Y,'#dceefd')}
      ring(p,k-24,x-4,GY+2,8,44,BC.snow,.2,10);bits(p,k-51,x-36,8,30,['#5a68b8','#9fdcff','#dff2ff','#ffffff'],{sp:4,up:.4,g:.16,seed:4,life:16});glint(p,k-45,x-8,24,4,C.ice);star(p,k-57,x-30,GY-64,7,C.ice)}
    if(mv==='breath'){
      // the breath: a thread of bright snow, down to the ground and along it
      const path=q=>{const g=Math.min(1,q/.45);return[mix(x-19,HX-4,q),mix(27,GY-4,1-Math.pow(1-g,1.7))-Math.sin(g*3.14)*5]};
      if(k>=13&&k<37){const front=(k-13)/16,tail=Math.max(0,(k-29)/8);for(let pass=0;pass<3;pass++)for(let i=0;i<64;i++){const q=((i+.5)/64+k*.021)%1;if(q>front||q<tail)continue;const[X,Y]=path(q),R=(1+q*5.4+fxRand(i,4)*1.5*q)*[1,.78,.48][pass],yy=Y+Math.sin(i*2.4+k*.5)*q*4-pass*R*.3;for(let b=-R;b<=R;b++)for(let a=-R*1.4;a<=R*1.4;a++){const d=a*a/1.96+b*b;if(d>R*R||yy+b>GY+3)continue;if(q>.35&&fxRand(Math.round(X+a)*7+k,Math.round(yy+b))<(q-.35)*.9)continue;p(X+a,yy+b,['#8fbdec','#d3ecfd','#ffffff'][pass])}}
        for(let i=0;i<40;i++){const q=front-fxRand(i,1)*.6;if(q<tail||q>1.02)continue;const[X,Y]=path(Math.min(1,q)),wd=4+q*18,yy=Y+(fxRand(i,3)-.6)*wd,m=FLAKE[i%5?3:2];if(yy>GY+2)continue;if(i%3)p(X-3,yy,'#ffffff');else m.forEach((r,b)=>[...r].forEach((c,a)=>c!=='.'&&p(X+a,yy+b,FK[c])))}}
      // the frost it leaves: ferns of ice that grow out of the line, one after another
      const reach=116-(k-20)*8.4;if(k>=20&&k<60)for(let X=116;X>Math.max(6,reach);X--){const age=k-20-(116-X)/8.4,y=GY+3+Math.round(Math.sin(X*.23)*1.2);if(k>50&&fxRand(X,5)<(k-50)/9)continue;p(X,y,age<2?'#ffffff':'#8fd2f7');p(X,y+1,'#6fb2ea');p(X,y-1,'#ffffff');
        if(X%8===0){const h=Math.min(5+fxRand(X,2)*5,age*2.4);for(let d=0;d<h;d++){p(X-d*.7,y-d,'#ffffff');p(X-d*.7+1,y-d,'#8fd2f7');p(X-d*.9,y+1+d*.6,'#ffffff');if(d%3===2){p(X-d*.7+2,y-d,'#dff2ff');p(X-d*.7-1,y-d+1,'#dff2ff')}}}}
      for(const[X,z,t]of FL){flower(p,X,z,openAt(k-t),1,k>52?(k-52)/7:0);bits(p,k-t-1,X,GY-8*z,Math.round(16*z)+4,C.ice,{sp:2+2*z,up:2*z+1,seed:t,life:13});bits(p,k-52,X,GY-14*z,Math.round(26*z),C.ice,{sp:2.4,up:1.4*z+.5,seed:t+1,life:14})}
      star(p,k-32,HX,GY-26,17,C.ice);ring(p,k-32,HX,GY+2,10,58,C.ice,.2,9);for(let i=0;i<5;i++)glint(p,k-37-i*3,HX-24+i*12,GY-14-i%2*12,3,C.ice)}
    if(mv==='white'){
      // everything that is not black goes white: only her hair, her eyes and her lips are left
      const on=k<17?0:k<21?(k-16)/4:k<30?1:k<39?1-(k-29)/9:0;if(on>0){for(let y=0;y<112;y++)for(let X=0;X<200;X++){const n=fxRand(Math.floor((X+k*9-y*.4)/7)*31+Math.floor(y/2),2)*.6+fxRand(X*7+k,y)*.4,far=k>=30?Math.hypot(X-HX,(y-62)*1.2)/170:1-X/420;if(n*.8+far*(k>=30?.0:.12)<on*(k>=30?1-far*-.35:1))p(X,y,n<.16?'#d9e8fb':'#f4f9ff')}
        if(k>=19){const q=poseAt(MONSTERS.yukionna.moves.white,k),g=draw(q);g.forEach((r,y)=>r.forEach((c,X)=>{if(c&&dim(c))p(X+(q.dx||0),y-(q.y||0),c)}))}}
      const cx=HX,cy=GY-27;if(k>=27&&k<56){const t=k-27,close=k<41?0:k<44?Math.pow((k-40)/3.4,2):1;for(let i=0;i<10;i++){if(t<i*.7)continue;const pop=Math.min(1,(t-i*.7+1)/2.5),a=137+i*29.5+(k<41?t*.9:12.6),R=mix(50-pop*6+(k>=38&&k<41?(k-37)*2.4:0),20+i%2*4,close);icicle(p,cx+Math.cos(rad(a))*R,cy+Math.sin(rad(a))*R*.95,a+180,26,i,k>50?(k-50)/6:0)}}
      star(p,k-44,cx,cy+4,22,C.ice);ring(p,k-44,cx,cy,8,46,C.ice,.9,8);ring(p,k-44,cx,GY+2,10,60,BC.snow,.2,9);bits(p,k-44,cx,cy,34,C.ice,{sp:4.6,up:1.8,seed:7,life:14});bits(p,k-51,cx,cy,26,C.ice,{sp:2.6,up:.8,seed:9,life:13})}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14)for(let i=0;i<9;i++){const u=k-i*.4;if(u<0||u>15)continue;const a=fxRand(i,1)*6.28,X=x-8+Math.cos(a)*u*(1.4+fxRand(i,2)*1.6),Y=GY-56+Math.sin(a)*u*1.5+u*u*.09,m=FLAKE[i%3===0?1:u<8?2:3];m.forEach((r,b)=>[...r].forEach((c,d)=>c!=='.'&&p(X+d,Y+b,FK[c])))}
    if(mv==='escape'){
      // the tear: the one warm light on the mountain. It falls into her palm, and spring starts there
      const WARM=['#f58a3c','#ffc56e','#ffe9b8','#ffffff'];glint(p,k-13,x-1,GY-66,4,WARM);if(k>=22&&k<44){const X=x-26,Y=GY-61-(k<25?(25-k)*3:0);p(X,Y,'#ffffff');p(X+1,Y,'#ffe9b8');p(X,Y+1,'#ffc56e');p(X+1,Y+1,'#ffb06a');if(k%4<2)for(const[a,b]of[[-3,0],[4,0],[0,-3],[1,4]])p(X+a,Y+b,'#ffd99a')}glint(p,k-26,x-26,GY-61,5,WARM);glint(p,k-35,x-26,GY-61,6,WARM);
      // petals rise from where the hem was, then come down with the snow, and the last ones settle
      for(let i=0;i<110;i++){const t0=36+fxRand(i,1)*34,u=k-t0;if(u<0||u>44)continue;const y0=GY-4-(t0-37)/33*84,x0=x-2+(fxRand(i,2)-.5)*(56-(t0-36)*.4),up=Math.min(u,10),X=x0+Math.sin(u*.2+i)*6-u*(.5+fxRand(i,3)*1.3),Y=Math.min(GY+2+i%5,y0-up*1.5+Math.max(0,u-8)*(.9+fxRand(i,4)*.8));if(u>38&&(i+k)%3===0)continue;if(i%4)petal(p,X,Y,u*.3+i,C.pink,i%3);else{p(X,Y,'#ffffff');p(X+1,Y,'#d3ecfd')}}
      if(k>=66&&k<96){const u=k-66;if(u<26||u%2)petal(p,x-10+Math.sin(u*.3)*9*(1-u/30),Math.min(GY-1,18+u*3.4),u<22?u*.5:1.5,C.pink)}}
  };
}
