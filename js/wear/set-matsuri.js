'use strict';
// Festival night (12/23): matsurihero, fireworkhat, goldfishpaint, nebutafloat, matoi.
// Indigo and vermilion, white rope, gold. The light of paper lanterns, a warm orange, is somewhere in every piece.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,max,min,sin,cos,PI,abs,hypot:hyp,sqrt,pow}=Math,rad=PI/180,cyc=(n,m)=>(n%m+m)%m;
  const IN=['#131a4a','#24358c','#3f5cc8','#86a6f6'],VR=['#8a1220','#d62a1c','#ff5c36','#ffb48a'],WH=['#a497b8','#dcd2e2','#fbf5f0','#ffffff'],GD=['#80481a','#cc8826','#ffc640','#fff0a8'],SEA=['#123078','#1f62c4','#46a4f2','#b4e8ff'];
  const LAN=['#d8481c','#ff8a26','#ffc04a','#fff2b4']; // paper with a candle behind it
  // a smooth curve through points [x,y,...]: n+1 places along it
  const curve=(p,n)=>{const N=p.length-1,o=[];for(let i=0;i<=n;i++){const t=i/n*N,a=min(N-1,floor(t)),k=t-a;o.push(p[0].map((_,j)=>{const A=p[max(0,a-1)][j],B=p[a][j],D=p[a+1][j],E=p[min(N,a+2)][j];return .5*(2*B+(D-A)*k+(2*A-5*B+4*D-E)*k*k+(3*B-A-3*D+E)*k*k*k)}))}return o};
  // the pixels near a curve [x,y,r]: f(length so far, across from -1 to 1, 0-1 along) gives the colour
  const strand=(p,f)=>{const m=new Map();let s=0;p.forEach(([x,y,r],i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=hyp(dx,dy)||1;if(i)s+=hyp(x-a[0],y-a[1]);
      for(let Y=floor(y-r);Y<=y+r+1;Y++)for(let X=floor(x-r);X<=x+r+1;X++){const u=X-x,v=Y-y,q=hyp(u,v);if(q>max(.55,r))continue;const k=X+','+Y,o=m.get(k);if(o&&o[3]<=q)continue;const c=f(s+(u*dx+v*dy)/d,(-u*dy+v*dx)/d/max(.55,r),i/(p.length-1));if(c)m.set(k,[X,Y,c,q])}});return[...m.values()].map(q=>q.slice(0,3))};
  // festival cord: white, vermilion and gold twisted together
  const cord=(p,w=1.6)=>strand(p.map(q=>[q[0],q[1],w]),(s,v)=>{const k=cyc((s+v*w*1.2)/3.6,1);return k<.26?(v>.2?GD[1]:GD[2]):v>.45?WH[0]:v>.1?WH[1]:'#ffffff'});
  // a little round lantern, its top at (x,y)
  const LANTERN=['.kGk.','oaWao','aWLWa','rrRrr','aWLWa','oaWao','.kGk.'],lanternC=on=>({k:'#3a1a2c',G:GD[2],o:on?LAN[1]:LAN[0],a:on?LAN[2]:LAN[1],W:on?LAN[3]:LAN[2],L:'#ffffff',r:VR[1],R:VR[2]});

  // ================= the outfit: the hero of the festival =================
  {
    const{sew,COAT,lag,beat,clamp,at,one,poly,disc,hem,flare,twinkle,cuff,legs,soles}=W0.sewing;
    const kind=k=>typeof k==='string'&&k.startsWith('matsuri-')?k.slice(8):null;
    const top=sew(COAT,(x,y,s)=>{
      if(y===6)return x%3===0?GD[2]:x%3===1?'#ffffff':WH[1];
      if(x===5)return VR[2];if(x===9)return VR[1]; // the collar band
      if(x>5&&x<9&&y<9)return y%2?WH[clamp(s+1,1,3)]:WH[1]; // white cloth, wound round and round
      if(y===0)return VR[2];if(y===10)return WH[3];
      return IN[clamp(s,0,3)]});
    Object.assign(WD_C,{matsuriindigo:IN,matsuriwhite:WH,matsurired:VR});
    W0.tops.matsurihappi=top.rows;
    W0.outfits.matsurihero={top:'matsurihappi',topC:'matsuriindigo',c:top.c,legs:'matsuriwhite',upper:'matsuriwhite',shoe:'matsuriwhite',skirt:'matsuriindigo',matsuriset:'matsurihero',collar:'matsuri-hero',tail:'matsuri-hero',wide:'matsuri-hero'};
    // one row of white waves on indigo, above a vermilion hem; j rows from the hem
    const waves=(x,j,s)=>j<1?VR[s>1?2:1]:j<2?IN[clamp(s-1)]:j<4?(cyc(x,5)<1===j<3||cyc(x,5)>=1&&j>=3&&cyc(x,5)<4?'#ffffff':IN[clamp(s,0,3)]):IN[clamp(s,1,3)];
    const COLLAR=K=>{const{P,bx,by}=K,ph=beat(P),l=lag(P),s=round(l*.4);
      // straw cords round the tabi, a split toe, a gold sole
      for(const[h,f,near]of legs(K)){const x=round(f[0]),y=round(f[1]);K.part([...(near?[-2,-1,0,1,2]:[-1,0,1]).map(i=>[x+i,y+(i%2?0:1),VR[i<0?2:1]]),...(near?[[x+2,y+3,WH[0]],[x+2,y+2,VR[1]],[x+1,y+2,VR[2]]]:[[x+2,y+3,WH[0]]])]);
        const k=[(h[0]+f[0])/2,(h[1]+f[1])/2-.4];K.part([[-1,0,IN[2]],[0,0,IN[1]],[1,0,IN[1]]].map(([a,b,c])=>[round(k[0])+a,round(k[1])+b,c]))}
      soles(K,i=>i%2?GD[2]:GD[1],i=>i%2?GD[2]:GD[1]);
      // the thick cord across the chest, shoulder to hip
      K.part(cord(curve([[11+bx,19.4+by],[15+bx,22.4+by],[19.6+bx,26.4+by]],30),1.3),1);
      // the towel round the neck, knotted in front
      at(K,['.WWWWWWWW.','wwWWwwwwWw'],{w:WH[1],W:'#ffffff'},10,18,1);at(K,['Ww.','wWW','.rR'],{w:WH[1],W:'#ffffff',r:VR[1],R:VR[2]},18,19,1);
      // a lantern on the belt
      const x=6-s;K.part([[8+bx,26+by,GD[1]],[x+2+bx,27+by,GD[2]]]);at(K,LANTERN,lanternC(ph!==1),x,28,1)};
    const SKIRT=K=>flare(K,7,(u,v,s,x,y,j,i)=>{if(u>.82)return null;if(j===0)return i%3===0?GD[2]:i%3===1?'#ffffff':WH[1];if(u>.7)return VR[u>.77?1:2];return waves(i,7-j,s)},1.5);
    // behind: the bow of the cord like two wings, the back of the coat, and the sea printed on it, which has come alive
    const TAIL=K=>{const{P,bx,by}=K,l=lag(P),up=max(0,l),ph=beat(P),w=[0,.8,0,-.8][ph],X=(v,k=1)=>v+bx*.25-l*k,Y=(v,k=0)=>v+by-up*k;
      const lim=p=>p.map(q=>[max(-15.5,q[0]),...q.slice(1)]);
      // the far loop, then the near ones, and two long ends with gold bells
      const loop=q=>K.part(cord(lim(curve(q.map(([x,y])=>[x+bx,y+by]),80)),2),1);
      loop([[14,22],[23,22.6],[29.6,19+w],[30.6,13.6+w],[26,12.6],[15,20.6]]);
      loop([[11,22],[6.4,23],[2.4-l*.3,19.4-w],[1.6-l*.4,13.6-w],[5-l*.2,12],[10,19.6]]);
      // the wave
      const p=lim(curve([[12+bx,31+by*.6,5],[4+bx,34.4+by*.3,4.4],[X(-3,.3),34.2+by*.3,4.4],[X(-7.4,.3),28.6+by*.5-up*.3,4.6],[X(-9.4,.3)+w*.4,21.6+by*.6-up*.3,3.7],[X(-7.8,.3)+w*.6,15.4+by*.6-up*.3,2.8],[X(-3.6,.3)+w*.8,13.4+by*.6-up*.3,2],[X(-.4,.3)+w,16+by*.6-up*.3,1.1]],110).map(q=>[max(-14.4+q[2],q[0]),q[1],q[2]]));
      const flow=ph*1.6;K.part(strand(p,(s,v,t)=>{const k=cyc(s-flow+abs(v)*2.4,6.4);if(v<-.72)return'#ffffff';if(v<-.42)return SEA[3];return cyc(v*3.1+s*.06,1.5)<.42?SEA[3]:k<1.2?SEA[2]:v<.15?SEA[2]:v<.62?SEA[1]:SEA[0]}),1);
      // foam: round along the back, claws where it breaks
      const foam=[];for(let i=34;i<=110;i+=7){const[a,b,r]=p[i],[c,d]=p[max(0,i-3)],dx=a-c,dy=b-d,n=hyp(dx,dy)||1,q=1.4+.5*sin(i*2.1+ph*PI/2),x=a+dy/n*r*.9,y=b-dx/n*r*.9;foam.push(...disc(x,y,q,(e,g,h)=>g+h>q*.5?SEA[3]:'#ffffff'))}
      K.part(one(foam).filter(q=>q[0]>-15),1);
      for(const[i,a]of[[84,0],[94,1],[102,0],[109,1]]){const[x,y]=p[i];K.part([[0,1],[0,2],[a?-1:1,3]].map(([c,d],j)=>[round(x)+c,round(y)+d,j<1?'#ffffff':SEA[3]]))}
      // drops thrown off the top
      for(const[x,y]of[[[-13,9],[-4,20]],[[-10,8],[-1,18]],[[-7,8],[-2,21]],[[-11,7],[0,20]]][ph])K.part([[max(-15,round(X(x,.5))),round(Y(y)),'#ffffff'],[max(-15,round(X(x,.5))),round(Y(y))+1,SEA[3]]]);
      // the back of the coat: indigo, a white hem, its lining like lantern light
      const Q=[[9,20],[14,20],[14,34],[9.4,35],[.4-l*.5,34.6-up*.6],[4-l*.2,27-up*.2]].map(([x,y])=>[x+bx,y+by]);
      K.part(poly(Q,(x,y)=>{const v=y-by,e=v-34+(x-bx)*0+up*.4;return waves(round(x-bx),-e+.6,x-bx<3.4?3:x-bx<7?2:1)}),1);
      // the knot
      K.part(disc(10+bx,21+by,2.6,(d,a,b)=>a+b<-1.4?'#ffffff':cyc(a-b,3)<1?VR[2]:a+b>1.6?GD[1]:GD[2]),1);
      for(const[x,y,b]of[[[27,24,1],[-14,3,0]],[[-13,2,1],[30,20,0]],[[30,4,0],[28,27,1]],[[-14,5,1],[33,9,0]]][ph])twinkle(K,max(-14,x+bx),y+by,b,[LAN[3],LAN[1]])};
    // the sleeve: wide and short, a wave along its edge, and a white band round the wrist
    const SLEEVE=(K,W,e,h)=>{const s=lag(K.P)*.4,d=h[0]<e[0]?-1:1;
      K.part(poly([[e[0]-3.4*d,e[1]-3],[e[0]+2.6*d,e[1]-1.6],[e[0]+3.4*d-s*.5,e[1]+5],[e[0]-3.4*d-s,e[1]+6.6]],(x,y)=>{const v=y-e[1]-5+(x-e[0])*.2*d;return v>-.4?VR[2]:v>-1.5?'#ffffff':v>-2.6?((x+30)%3?IN[2]:'#ffffff'):IN[x<e[0]-1?3:x<e[0]+1?2:1]}),1);cuff(K,e,h,4.2,WH,1.8)};
    const wrap=(name,key,f)=>{const old=W0[name];W0[name]=(K,W,...r)=>kind(W[key])?f(K,W,...r):old(K,W,...r)};
    wrap('collar','collar',COLLAR);
    wrap('tail','tail',(K,W)=>{const low=max(K.P.near[1],K.P.far[1])<0?99:37;TAIL({...K,part:(px,sep)=>K.part(px.filter(q=>q[1]<=low),sep)},W)});
    wrap('sleeve','wide',(K,W,e,h)=>{const{hx,hy}=K;SLEEVE({...K,part:(px,sep)=>K.part(px.filter(([x,y])=>x<16+hx||x>23+hx||y<11+hy||y>16+hy),sep)},W,e,h)});
    const skirt=W0.skirt;W0.skirt=(K,W)=>W.matsuriset?SKIRT(K):skirt(K,W);
  }

  // ================= the hat: a mortar on a twisted headband. Up it goes, it opens like a flower, it falls as golden rain; and again =================
  {
    const pics={},FW=['#ffffff','#fff2b4','#ffc640','#ff8a26','#ff4a30'],make=(n,h)=>W0.canvas(-12,-20,30,12,S=>{
      const cx=9,cy=min(-4,max(-8.5,-8.5-h)),R=min(9,cy+17+h),dot=(a,r,c,dy=0)=>[cx+cos(a)*r,cy+sin(a)*r+dy,c];
      if(n===0){ // a spark climbs, with a tail of light
        const y=max(cy-4,-17-h);const o=[];for(let j=0;y+j<-2;j++){const x=cx+round(sin(j*.75)*(1.1-j*.03)),c=FW[j<3?1:j<6?2:j<9?3:4];o.push([x,y+j,c],[x+1,y+j,FW[j<2?1:j<5?2:3]])}S.part(o).ball(cx+1,y-1,2,2,['#ff8a26','#ffc640','#fff2b4','#ffffff']);
        S.ball(cx-4,-4,1.6,1.5,WH,1).ball(cx+5,-4.4,1.8,1.6,WH,1).ball(cx+3,-3.6,1.5,1.3,WH,1).ball(cx-2.4,-3.4,1.4,1.2,WH,1)} // and smoke rolls over the rim
      if(n===1){const o=[];for(let i=0;i<8;i++){const a=i*PI/4+.2;for(let r=1.6;r<=R*.62;r+=.8)o.push(dot(a,r,FW[r<2.6?1:r<4.4?2:3]))}S.part(o).ball(cx,cy,2.2,2.2,['#ffc640','#fff2b4','#ffffff','#ffffff'])}
      if(n===2){ // the flower: a ring of blue, long petals of gold with vermilion ends
        const o=[];for(let i=0;i<16;i++){const a=i*PI/8+.1,long=i%2===0;for(let r=long?2.6:R*.62;r<=(long?R:R*.86);r+=.6)o.push(dot(a,r,long?FW[r<4?1:r<R*.74?2:r<R*.9?3:4]:r>R*.78?'#ffffff':'#62ccff'))}
        S.part(o).ball(cx,cy,2.3,2.3,['#ff8a26','#ffc640','#ffffff','#ffffff']);
        for(let i=0;i<16;i+=2){const a=i*PI/8+.1;S.part([dot(a,R,'#fff2b4')])}}
      if(n===3){ // golden rain
        const o=[];for(const[v,u,e]of[[-1.3,.5,1],[-1,.9,.9],[-.72,1.2,.72],[-.42,1.3,.9],[0,1.5,.8],[.42,1.3,.9],[.72,1.2,.72],[1,.9,.9],[1.3,.5,1]])for(let t=.2;t<=e;t+=.045)o.push([cx+v*R*(1-(1-t)**1.6),cy-1-u*R*.62*sin(min(1,t*1.5)*PI*.62)+t*t*t*12,FW[t>e-.1?0:t<.4?3:cyc(round(t*22),3)===0?1:2]]);S.part(o.filter(q=>q[1]<-4||abs(q[0]-cx)>5));S.part([[cx-4,cy-3,'#ffffff'],[cx+5,cy-1,'#ffffff'],[cx-1,cy+1,'#fff2b4']])}
      // the mortar: a red tube with gold rings and a white rope, glowing inside
      const T=(x,r)=>r[x<cx-3?3:x<cx+1?2:x<cx+3?1:0],o=[];
      for(let y=-3;y<=4;y++)for(let x=cx-4;x<=cx+4;x++){const e=y===-3&&abs(x-cx)>3;if(e)continue;o.push([x,y,y===-3?(abs(x-cx)>2?GD[2]:n===0?'#ffffff':n===1?LAN[2]:LAN[1]):y===-2?T(x,GD):y===1?T(x,GD):y===2?(cyc(x,3)===1?GD[1]:WH[x<cx+1?3:1]):T(x,VR)])}
      S.part(o,1);S.part([[cx-2,0,GD[3]],[cx-1,-1,GD[3]],[cx+1,0,GD[2]],[cx+2,-1,GD[2]]]);
      // the headband: white and indigo, twisted, its ends flying at the back
      const w=[0,1,0,-1][n],tail=(q,c)=>S.part(q.flatMap(([x,y],i)=>[[x,y,i%4===3?IN[2]:'#ffffff'],[x,y+1,i%4===3?IN[1]:WH[1]]]),1);
      tail([[1,6],[0,6],[-1,5+w*.5],[-2,5+w],[-3,4+w],[-4,4+w],[-5,4+w]]);tail([[1,7],[0,7],[-1,8],[-2,8-w*.5],[-3,9-w],[-4,10-w],[-5,10-w]]);
      const b=[];for(let x=1;x<=17;x++){const y=round(5.4-((x-9)/8.4)**2*-.2-.8*(1-((x-9)/8.4)**2));for(let j=0;j<3;j++)b.push([x,y+j-1,cyc(x+j,4)<1?IN[j?1:2]:j===2?WH[1]:'#ffffff'])}S.part(b,1);
      S.put(['.Ww','wWb','bww','.w.'],{W:'#ffffff',w:WH[1],b:IN[2]},0,4,1);
    });
    const of=P=>{const n=W0.phase(P),h=max(-14,min(3,P.body[1]+P.head[1])),k=n+','+h;return pics[k]||(pics[k]=make(n,h))};
    W0.hats.fireworkhat={...of({body:[0,0],head:[0,0],cape:0,near:[0,0],far:[0,0],hand:[20,25],face:'calm'}),pose:of};
  }

  // ================= the face: a patch of painted water on one cheek with a goldfish in it; rings of water on the other =================
  {
    const pics=[],make=n=>W0.canvas(-10,-9,18,12,S=>{
      const c={r:'#e4201c',R:'#ff5a34',o:'#ffb27a',w:'#ffffff',k:'#2a0a18',b:'#2f94ec',B:'#7fdcff'};
      S.put([
        ['RBrrB.','RRrrkR','.RBww.','.bBb..'],
        ['.BrrB.','RRrrkR','RRBww.','.bBb..'],
        ['RBrrB.','.RrrkR','RRBww.','.bBb..'],
        ['RRrrB.','.RrrkR','.RBww.','.bBb..']][n],c,-6,2);
      S.part([[[5,3,'#ffffff']],[[5,3,'#ffffff'],[5,2,c.B],[6,3,c.B],[5,4,c.B]],[[5,3,c.B],[6,1,c.B],[6,2,c.b],[5,4,c.b],[4,4,c.B]],[[6,1,c.B],[4,4,c.B]]][n]);
    });
    W0.faces.goldfishpaint={...(pics[0]=make(0)),pose:P=>{const n=W0.phase(P);return pics[n]||(pics[n]=make(n))}};
  }
  // ================= the back: a small float of the summer nights in the north, rolling along behind. A warrior of oiled paper with hair like fire, lit from the inside =================
  {
    const{scan,lag,tick,star}=W0.backTools,{poly}=W0.sewing;
    const INK='#34101c',PAPER=['#b45a28','#d8843a','#f4b058','#ffdc94'],HAIR=['#6c1020','#a8241e','#d84a2a'];
    const FACE=[
      '...kkkkkkk...',
      '.kkssssssskk.',
      'kskkssssskksk',
      'ksrkkkskkkrsk',
      'ksrWkksWkkrsk',
      'ksrWWksWWkrsk',
      'kssrrsksrrssk',
      '.krrsskssrrk.',
      '.kskkkkkkksk.',
      '.kskWWWWWksk.',
      '..kskrrrksk..',
      '..kkssssskk..',
      '....kkkkk....'];
    W0.backs.nebutafloat=K0=>{const{P,bx,by,hx,hy}=K0,low=max(P.near[1],P.far[1])<0?99:37;
      // the student comes first: the float never enters the place round the head, the body and the legs
      const free=(x,y)=>x>-15&&y<=low&&hyp((x-15.5-hx)/12.4,(y-10-hy)/11)>1&&(y<17+by||x<4+min(bx,P.near[0]*.6)*.55);
      const K={...K0,part:(px,sep)=>K0.part(px.filter(q=>free(q[0],q[1])),sep)},l=lag(P),t=tick(K0),T=cyc(t,4),fl=[0,.12,.2,.08][T];
      const X=v=>v+round(min(0,bx*.2)-max(0,l)*.2),Y=v=>v+round(by*.8),nod=T===1||T===2?1:0;
      const cx=X(-6),fy=Y(9)+nod;
      // the robe: amber paper with a wide sleeve, brush lines, a vermilion collar, a flower on the shoulder
      K.part(poly([[-10,20],[-2,20],[3,24],[4,29],[2,35],[-14,35],[-14.6,25]].map(([x,y])=>[X(x),Y(y)]),(x,y)=>{const u=x-cx,v=y-Y(20),d=hyp(u,v-5)/11.5-fl,c=abs(abs(u)-(5-v*.75));
        const f=hyp(u-5,v-7.4);if(f<3.5)return f<1.2?'#ffffff':f<2.6?VR[2]:INK;if(v<6.8&&c<1.1)return VR[v<3?2:1];if(abs(u+v*.35+2)<.5&&v>6||abs(u+v*.3+7)<.5&&v>3||abs(u-v*.1+.4)<.5&&v>10)return INK;return PAPER[d<.3?2:d<.85?1:0]}),1);
      // hair of painted flames, blown back and up
      const lock=(p,o)=>K.part(strand(curve(p.map(([x,y,r],i)=>[X(x)+sin(T*PI/2+o+i)*i*.35-max(0,l)*i*.25,max(-12,fy+y),r]),26),(q,v,t)=>v>.62?HAIR[0]:abs(v+.1)<.34&&t>.15?(t<.6?'#ec8440':HAIR[2]):HAIR[1]),1);
      lock([[-11,4,2.4],[-14,8,2],[-13.4,12,.8]],0);lock([[0,4,2.2],[2.4,8,1.8],[1.4,12,.7]],2);
      lock([[-10,3,2.6],[-13,-1,2.2],[-12.4,-6,.7]],1);lock([[-2,3,2.5],[1.4,0,2],[1.6,-5,.7]],3);lock([[-8,2,2.6],[-9.6,-4,2.2],[-7.6,-10,.7]],2.4);lock([[-4,2,2.6],[-3.2,-3,2.1],[-4.4,-8,.7]],.6);
      // his face
      K.part(FACE.flatMap((row,j)=>[...row].flatMap((c,i)=>{if(c==='.')return[];const d=hyp(i-6,j-6)/7.4-fl;return[[X(-12)+i,fy+j,c==='s'?PAPER[d<.5?3:d<.95?2:1]:{k:INK,W:'#fff2cc',r:VR[1]}[c]]]})),1);
      // one small wave at his feet, and the cart with its lamps
      for(const[a,r]of[[-10.6,3.6]])K.part(scan(X(a-r),Y(35-r*1.5),X(a+r),Y(35),(x,y)=>{const u=x-X(a),v=y-Y(33),d=hyp(u,v);if(v>0)return abs(u)>r?null:SEA[2];return d>r?null:d>r-1.1?'#ffffff':hyp(u+r*.4,v)<r*.36?SEA[0]:SEA[2]}),1);
      K.part(scan(X(-14),Y(35),X(2),Y(37),(x,y)=>{const i=cyc(x-X(-14),4),n=floor((x-X(-14))/4),v=y-Y(35);return v===0?GD[2]:v===2?VR[0]:i===1||i===2?(cyc(n+T,3)?LAN[2]:'#ffffff'):VR[1]}),1);
      // the student pulls it along by a white rope
      const r0=[X(3),Y(34)],r1=[11+bx,26+by],q=[];for(let i=0;i<=16;i++){const k=i/16;q.push([round(r0[0]+(r1[0]-r0[0])*k),round(r0[1]+(r1[1]-r0[1])*k+sin(k*PI)*1.6),i%3?'#ffffff':GD[1]])}K0.part(q.filter(p=>p[1]<=low&&p[0]>-15),1);
      const[x,y]=[[-13,-1],[-1,-3],[-14,1],[-3,-5]][T];K.part(star(max(-13,X(x)),max(-12,Y(y)),LAN[1]))};
  }

  // ================= the weapon: the standard of the old fire brigades. A round lantern on a white box, and paper streamers that dance when it is turned =================
  {
    const{plot,beat,at,star,inside}=W0.armTools;
    const aim=(K,len,r)=>{const low=38-r-K.hand[1];if(len*K.uy<=low)return K;const uy=max(-1,low/len);return{...K,uy,ux:sqrt(1-uy*uy)*(K.ux<0?-1:1)}};
    // the slash: a sheaf of streamers, white, with vermilion between them and gold at the ends
    HERO_ARMS.matoi={sweep:(k,t,x,y)=>{const q=k*7+sin(t*9)*.5,z=cyc(q,2);return k<.12?'#ffffff':t>.9-k*.2?GD[2]:z<1.25?(z<.9?'#ffffff':WH[1]):k>.6?VR[1]:VR[2]},draw(K0){
      const K1=aim(K0,19,5.6),hi=-2.4-K0.hand[1],uy=max(K1.uy,hi/22),K={...K1,uy,ux:sqrt(1-uy*uy)*(K1.ux<0?-1:1)},n=beat(K,4),{ux}=K;
      // streamers behind the pole, then the pole, then the ones in front
      const swing=!!K.P.slash,up=uy<-.3,A=max(8,min(13.4,(50.4-K.hand[0])/max(.1,ux)-11.6)),strip=(d,far)=>{const[x,y]=[K.hand[0]+A*ux-d*uy,K.hand[1]+A*uy+d*ux],w=sin(d*1.7+n*PI/2)*1.1,L=(far?9.4:11)-abs(d)*.22;
        const g=swing?[-ux*.5+d*.05,-.86]:up?[(d<0?.02:d*.13)+.02*w,1]:[-ux*.86,.26+d*.085],q=hyp(...g),dx=g[0]/q,dy=g[1]/q,m=[x+dx*L*.5-dy*w+(up&&!swing&&d>0?d*.16:0),y+dy*L*.5+dx*w],e=[x+dx*L+dy*w*.8,min(36,y+dy*L-dx*w*.8)];
        const o=curve([[x,y],m,e],22),px=new Map();o.forEach(([a,b],i)=>{for(const j of[0,1]){const X=round(a+(abs(dy)>.6?j:0)-.4),Y=round(b+(abs(dy)>.6?0:j)-.4);if(!px.has(X+','+Y))px.set(X+','+Y,[X,Y,i>18?(j?GD[1]:GD[2]):i>15?(j?VR[1]:VR[2]):far?(j?WH[0]:WH[1]):j?WH[1]:'#ffffff'])}});K.part([...px.values()].filter(p=>p[1]<37),1)};
      for(const d of[-4,-1.4,1.4,4])strip(d,1);
      const lit=[LAN[2],LAN[3],LAN[2],LAN[1]][n];
      plot((t,d)=>{const a=abs(d);
        if(t>=-9.6&&t<A&&a<=1.15){if(t<-8)return[0,d<0?GD[3]:GD[1]];if(t>-3&&t<3)return[0,cyc(t+d*.8,2.2)<1.1?'#ffffff':VR[d<0?2:1]];return[0,cyc(t,5.4)<1?(d<0?GD[3]:GD[2]):d<-.2?IN[3]:d<.6?IN[2]:IN[1]]}
        const T=t-A;if(hyp(T-8.4,d*.94)<=3.5){const u=T-8.4;if(u>2.5)return[2,GD[d<0?3:1]];return[2,hyp(u+.4,d+.5)<1.5?'#ffffff':hyp(u,d)<2.7?(d<1?LAN[3]:LAN[2]):d<0?lit:LAN[1]]} // the lantern
        if(T>=.9&&T<5.4&&a<=4.4){if(a>3.5||T>4.5)return[3,d<-3.5?IN[3]:IN[d<0?2:1]];return[3,hyp(T-2.6,d)<1.3?VR[d<0?2:1]:d<1.4?'#ffffff':WH[1]]} // the box, white, with a red sun on it
        if(T>=-.7&&T<1&&a<=4.8)return[1,LQ(d,T<.2?0:1)];
      },4)(K);
      for(const d of[-4.4,-2.2,.2,2.4,4.6])strip(d,0);
      const S=[[A+12,-4],[A+6,-7.2],[A+9.6,6],[A+3,7.4]];for(const i of[n,(n+2)%4]){const[x,y]=at(K,...S[i]);K.part(inside(i===n?star(x,y,LAN[1]):[[x,y,LAN[2]]]))}
    }};
    const LQ=(d,k)=>k?GD[d<-1?3:d<2?2:1]:VR[d<-1?2:d<2?1:0];
    if(!HERO_WEAPONS.includes('matoi'))HERO_WEAPONS.push('matoi');
  }
})();
