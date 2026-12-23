'use strict';
// The glass garden (12/23): clothes. rosearmor, terrarium, petalcheeks, butterflyhouse, gardenshears.
// One plan of colours for all of it: leaf greens, aqua glass in cream iron, rose pink, and warm pollen yellow for the glow.
// Built with the tools of js/wear/outfits4.js, hats3.js, backs3.js and weapons2.js.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,ceil,max,min,sin,cos,abs,hypot:hyp,PI,sqrt,pow,atan2}=Math,rad=PI/180,md=(a,b)=>(a%b+b)%b;
  const LF=['#145040','#2a8848','#62c056','#c8f286'],DK=['#0e3634','#1a5c46','#2f8a58','#86d894'],AQ=['#2a7c96','#5cc0cc','#aeeeea','#f0fffc'],CR=['#a2836c','#dec6a0','#fcf0d4','#ffffff'],
    RO=['#8e1c50','#d63e78','#ff86aa','#ffd2dc'],PO=['#cc7e1a','#ffc438','#ffe884','#fffcd6'],BL=['#2450b4','#3f92f4','#86d2ff','#e4faff'],GLOW=['#ffffff',PO[2]];
  // a leaf from (x,y) in the direction a, with a light and a dark half, a rib, and a rim if there is one
  const leaf=(x,y,a,len,w,r,rim,bend=0)=>{const c=cos(a*rad),s=sin(a*rad),n=ceil(len+w),o=[],lit=c*-.55-s*-.0>0?1:-1;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const X=round(x)+i,Y=round(y)+j,p=X-x,q=Y-y,t=(p*c+q*s)/len;if(t<-.02||t>1)continue;
      const d=-p*s+q*c-bend*sin(t*PI),h=w*pow(sin(PI*pow(min(1,t*.94+.06),.8)),.8);if(abs(d)>h+.2)continue;const up=(-p*s+q*c)*c<=0;o.push([X,Y,rim&&abs(d)>h-.9&&t>.15?rim[up?1:0]:abs(d)<.5?r[t>.7?2:3]:up?r[2]:r[1]])}return o};
  // roses, from the smallest up
  const ROSE=['....ddcc....','..ddccbccc..','.dccbddcbcb.','.dcbdccbcbcb','dccbcbabcbcb','dcbdcbabccbb','cccbccbbcbcb','cbccbbccbbcb','.cbbccccbcb.','.bccbbbbccb.','..bbcccccb..','....bbbb....'],
    RS=['.dccb.','dcbbcb','cbacbb','cbccbc','bcbbcb','.bccb.'],RB=['.dc.','dbac','cbbb','.cb.'],RC={a:RO[0],b:RO[1],c:RO[2],d:RO[3]};

  // ================= the rose knight: the student is the flower. Sepals stand behind the head, petals fall as a cape =================
  {
    const{sew,BOX,lag,beat,clamp,at,one,poly,line,cape,flare,twinkle,cuff,guard,legs,soles}=W0.sewing;
    const kind=k=>typeof k==='string'&&k.startsWith('garden-')?k.slice(7):null;
    // a breastplate of two leaves that meet in a cream rib
    const top=sew(BOX,(x,y,s)=>{
      if(y===0)return CR[clamp(s,1,3)];if(y===6)return PO[clamp(s,0,2)];
      if(x===7)return CR[y<3?3:2];const d=x<7?7-x:x-7;
      if(md(y+d,3)===0)return LF[clamp(s-1,0,2)];return LF[clamp(s,1,3)]});
    Object.assign(WD_C,{gardenleaf:LF,gardendeep:DK,gardenrose:RO,gardencream:CR,gardenarm:[LF[0],'#1f6e46',LF[1],LF[2]]});
    W0.tops.gardenplate=top.rows;
    W0.outfits.rosearmor={gardenset:'rosearmor',collar:'garden-r',tail:'garden-r',wide:'garden-r',top:'gardenplate',topC:'gardenarm',c:top.c,legs:'gardendeep',upper:'gardenrose',shoe:'gardenrose',skirt:'gardenrose',sleeve:4.8};

    const collar=W0.collar;W0.collar=(K,W)=>{if(!kind(W.collar))return collar(K,W);const{P,bx,by}=K,ph=beat(P);
      // tall boots of rose petal, plain, with a sole of leaf
      for(const[hip,foot,near]of legs(K)){const m=[hip[0]*.3+foot[0]*.7,hip[1]*.3+foot[1]*.7+1];K.part(K.limb(m,[foot[0],foot[1]+1],4.6,near?RO:[RO[0],RO[0],RO[1],RO[2]]),1)}
      soles(K,i=>i>5?LF[2]:LF[1],i=>i>4?LF[1]:LF[0]);
      // the far shoulder: plates of leaf, each with a cream rim and a thorn at its end
      for(const[a,l,y]of[[62,7,21],[34,8,20.4],[6,8,20]])K.part(leaf(19.6+bx,y+by,a,l,2.6,LF,[CR[1],CR[2]]),1);
      // petals round the neck
      at(K,['.dDddDddd.','dDdccdcddc','cddcbccbcb','.cb.bcb.b.'],{D:'#ffffff',d:RO[3],c:RO[2],b:RO[1]},10,18,1);
      // a drop of light where the leaves meet
      at(K,['.y.','yWy','yWy','.y.'],{y:PO[1],W:ph%2?'#ffffff':PO[3]},16,22,1)};

    const tail=W0.tail;W0.tail=(K0,W)=>{if(!kind(W.tail))return tail(K0,W);
      const low=max(K0.P.near[1],K0.P.far[1])<0?99:37,K={...K0,part:(px,sep)=>K0.part(px.filter(q=>q[1]<=low),sep)},{P,bx,by}=K,l=lag(P),ph=beat(P),w=[0,1,0,-1][ph];
      // sepals behind the head, like a high collar
      for(const[x,y,a,n,k,b]of[[19,20,-22,15,3.4,-2],[18,18,-48,17,3.6,-2],[11,20,-166,16,3.6,2],[11,18,-140,18.6,4.2,2]])K.part(leaf(x+bx,y+by,a-(a<-90||a>90?l*1.6:0)+w*1.4,n,k,LF,[CR[1],CR[3]],b),1);
      // the cape: rows of rose petals, dark at the shoulders and pale at the hem
      const N=3,A=1.9;
      cape(K,18.6,19,(u,v,s,x,y,d)=>{for(let j=0;j<N;j++){const q=u*A+j*.5+.25,i=floor(q),a=(q-i-.5)*2,e=(j+1)/N-.15*a*a-v+sin(ph*PI/2+i+j)*.012;if(e<0)continue;
          const g=[['#6c1244',RO[0],RO[1],RO[2]],[RO[0],RO[1],'#ee6292','#ffb4c8'],[RO[1],'#ee6292',RO[2],'#fff0f2']][j];return e<.06?g[3]:abs(a)>.86?g[0]:e<.13&&a<.4?g[2]:g[a<-.1?2:a<.6?1:0]}return null});
      // its outer edge is a vine with thorns
      {const l0=[],E=v=>{const s=l*v*(1.05+v*.25);return[round(11.5+bx-19*pow(v,.85)-s),round(19+by+18.6*v-max(0,l)*v*v*.9)]};for(let i=3;i<=40;i++){const[x,y]=E(i/42);l0.push([x,y,LF[i%4<2?2:1]])}K.part(l0,1);for(const v of[.2,.42,.64,.86]){const[x,y]=E(v);K.part([[x-1,y,CR[2]],[x-1,y-1,CR[3]]])}}
      // two petals have come loose
      for(const[i,x,y]of[[0,-9,9],[1,29,24]]){const f=[[0,0],[-1,2],[0,5],[1,7]][(ph+i*2)%4];at(K,(ph+i)%2?['.dc','dcb']:['dd.','.cb'],{d:RO[3],c:RO[2],b:RO[1]},max(-14,x+f[0]-l*.5),y+f[1],1)}
      for(const[x,y,g]of[[[-12,28,1],[27,8,0]],[[-14,18,0],[30,30,1]],[[-6,2,1],[29,17,0]],[[-13,33,0],[28,12,1]]][ph])twinkle(K,x+bx,y+by,g,GLOW)};

    // on the arm: a gauntlet of leaf. On the shoulder: leaves, and one very big rose
    const sleeve=W0.sleeve;W0.sleeve=(K,W,e,h)=>{if(!kind(W.wide))return sleeve(K,W,e,h);const{bx,by,hx,hy}=K,ph=beat(K.P),face=px=>px.filter(([x,y])=>x<15+hx||x>24+hx||y<11+hy||y>16+hy);
      guard(K,e,h,5.8,LF,.1);cuff(K,e,h,6,CR,3);cuff(K,e,h,4.6,RO,1.7);
      for(const[a,l,k]of[[122,12.6,3.4],[164,13.4,3.4]])K.part(face(leaf(10+bx,20.6+by,a+(ph===1?2:0),l,k,LF,[CR[1],CR[3]])),1);
      K.part(face(put(ROSE,RC,3+bx,14+by)),1);
      if(ph%2)K.part([[7,16,'#ffffff'],[8,16,'#ffffff']].map(([x,y,c])=>[x+bx,y+by,c]))};

    // the skirt: three broad, plain leaf plates over petals
    const skirt=W0.skirt;W0.skirt=(K,W)=>{if(W.gardenset!=='rosearmor')return skirt(K,W);const ph=beat(K.P);
      flare(K,8,(u,v,s,x,y,j,i)=>{const q=u*2.5+.25,k=floor(q),a=(q-k-.5)*2;if(v>1.02-.12*a*a*a*a&&abs(a)>.7&&j===8)return null;return j===8?RO[3]:abs(a)>.86?RO[0]:RO[clamp(s,1,2)]},2.4);
      const[l,r]=W0.sewing.hem(K,8,6,1.6);for(const[x,q]of[[20,1],[12.6,0],[16.2,.48]]){const X=l+(r-l)*q,dx=X-x-K.bx,dy=7.6;K.part(leaf(x+K.bx,26.4+K.by,atan2(dy,dx)/rad,hyp(dx,dy)+1.2,3.7,q===.48?[LF[0],LF[1],LF[2],LF[3]]:[LF[0],q?LF[0]:LF[1],q?LF[1]:LF[2],q?LF[1]:LF[2]]),1)}
      K.part([12,13,14,15,16,17,18,19,20].map(x=>[x+K.bx,27+K.by,PO[x<14?3:x<18?2:1]]))};
  }

  // butterflies: wings open, half shut, shut (seen a little from the side)
  const FLY=[['bb...bb','bAAbbAAb','.bAwAwAb','..bAkAb.','..bakab.','...b.b..'].map(r=>r.padEnd(8,'.')),['.bb.bb..','.bAbAwb.','..bAkAb.','..bakb..','...b....'],['..bb....','..bAb...','..bAkb..','...akb..','...bb...']],FC={b:'#2f6fe0',A:'#8fdcff',a:'#4fa6fa',w:'#ffffff',k:'#1c2350'};

  // ================= the terrarium: a whole small garden under a glass dome. It rains in there =================
  W0.hats.terrarium=W0.hat({clip:3},(S,n)=>{
    const cx=9.5,base=2,ry=11.4,rx=11.2,IN=(x,y)=>y<=base&&((x-cx)/rx)**2+((y-base)/ry)**2<=1,edge=(x,y)=>!IN(x-1,y)||!IN(x+1,y)||!IN(x,y-1),o=[];
    // the air inside: morning light below, a little mist above
    for(let y=-10;y<=base;y++)for(let x=-2;x<=21;x++)if(IN(x,y))o.push([x,y,edge(x,y)?(x<cx?'#f4fffc':AQ[1]):y>-2?'#fdf6cc':y>-4?'#dcf6e0':'#b4e8ea']);S.part(o,1);
    const clip=(px,sep)=>S.part(px.filter(q=>IN(q[0],q[1])&&!edge(q[0],q[1])),sep);
    // the hill, the pond with its rings, stones on the shore
    const g=[];for(let x=-1;x<=20;x++){const h=x<11?-.2-2.2*sin(max(0,(x+1)/12)*PI):.9;for(let y=ceil(h);y<=base;y++)g.push([x,y,y<=h+1?LF[3]:y<h+2.2?LF[2]:LF[1]])}clip(g);
    clip([[11,1,CR[1]],[12,1,AQ[1]],[13,1,AQ[2]],[14,1,n%2?'#ffffff':AQ[2]],[15,1,AQ[2]],[16,1,n%2?AQ[2]:'#ffffff'],[17,1,AQ[1]],[18,1,CR[2]],[12,2,CR[2]],[13,2,AQ[1]],[14,2,AQ[0]],[15,2,AQ[1]],[16,2,AQ[1]],[17,2,CR[1]]]);
    // a tree in blossom, a bench under it, three flowers
    clip([[5,-1,'#6a4030'],[5,-2,'#8a5a3c'],[5,-3,'#8a5a3c'],[6,-1,'#6a4030'],[6,-2,'#6a4030'],[4,-3,'#8a5a3c'],[7,-3,'#6a4030']]);
    for(const[a,b,p,q]of[[2.6,-3.6,2.6,2],[8,-3.8,2.6,2],[5.2,-5.8,3.6,2.8]])S.ball(a,b,p,q,[RO[1],RO[2],'#ffb0c6','#fff0f2'],a===5.2,(x,y,t)=>IN(x,y)&&!edge(x,y)?t:null);
    clip([[1,0,RO[2]],[1,1,LF[0]],[9,-1,PO[1]],[9,0,LF[0]],[3,0,'#ffffff'],[7,1,PO[2]]]);
    // the cloud and its rain
    const d=[0,0,1,1][n];for(const[a,k]of[[12,0],[14,2],[16,1]]){const y=-3+md(n+k,4);clip([[a+d,y,BL[1]],[a+d,y-1,BL[1]]])}
    clip(['.WW....','WWWWWW.','wwWWwWw','.cccccc'].flatMap((r,j)=>[...r].flatMap((c,i)=>c==='.'?[]:[[11+d+i,-7+j,{W:'#ffffff',w:'#e2ecfa',c:'#8fa8d8'}[c]]])));
    // a small yellow duck, who likes rain
    const q=[14,13,13,14][n];clip([[q,-1,PO[2]],[q+1,-1,'#f07a28'],[q,0,PO[1]],[q-1,0,PO[2]],[q-2,0,PO[1]],[q-2,-1,PO[2]]]);
    // light on the glass
    S.part([[1,-4],[1,-3],[2,-6],[2,-5],[3,-7],[0,-1],[0,0]].map(([x,y])=>[x,y,'#ffffff'])).part([[19,-2,'#dffaf6'],[18,-4,'#dffaf6'],[19,-1,'#dffaf6']]);
    // the knob; the ring of cream iron with a vine on it, and a rose at the side
    S.put(['.y.','yYy'],{y:PO[1],Y:PO[3]},9,-10,1);
    const B=(x,y)=>x<-2||x>21||(y===5&&(x<0||x>19))?null:y===3?CR[x<12?3:2]:y===4?md(x,4)===1?PO[2]:CR[x<5?2:x<15?2:1]:CR[x<9?1:0];
    S.part(Array.from({length:72},(_,i)=>[i%24-2,3+floor(i/24),B(i%24-2,3+floor(i/24))]),1);
    S.part([[0,5],[1,6],[2,6],[3,5],[4,4],[5,5],[6,6],[7,6],[14,5],[15,6],[16,6],[17,5],[18,4]].map(([x,y],i)=>[x,y,LF[i%3?1:2]]));S.part([[2,7,LF[2]],[1,7,LF[1]],[6,7,LF[1]],[5,3,LF[2]],[15,7,LF[1]],[17,4,LF[2]]]);
    S.put(RB,RC,3,3,1);
  },1);

  // ================= flower freckles =================
  {
    const{canvas,phase}=W0,pics=[],c={W:'#ffffff',w:'#ffe4ea',p:RO[2],r:RO[1],y:PO[1],Y:PO[3],a:'#62b8ff',A:'#c8ecff',g:LF[1],G:LF[2]};
    // the one on the near cheek: a bud, half open, open, half open
    const BIG=[['.....','..r..','.rpr.','.rpr.','..g..'],['.....','..p..','.pYp.','.gpg.','.....'],['.p.p.','pWpWp','.pYp.','pWpWp','.p.p.'],['.....','.p.p.','.WYW.','.p.p.','..g..']];
    const make=n=>canvas(-8,-9,16,12,S=>{
      S.put(BIG[n],c,-5,0);
      S.put(['.a','aY','.a'],{a:'#5aaefc',Y:c.Y},5,1); // on the far cheek
      S.part([[2,2,'#ff9cb8'],[3,1,'#ff9cb8'],[2,1,PO[2]]]); // freckles
      
    });
    W0.faces.petalcheeks={...(pics[0]=make(0)),pose:P=>{const n=phase(P);return pics[n]||(pics[n]=make(n))}};
  }

  // ================= the butterfly house =================
  {
    const{scan,lag,tick,cyc,string,star}=W0.backTools;
    W0.backs.butterflyhouse=K=>{const{bx,by}=K,l=lag(K.P),T=cyc(tick(K),4),cx=round(max(-3.4,-2.6+bx*.7-l*.3)),Y=round(by*.95),top=-9+Y,eave=9+Y,bot=31+Y,W=11;
      // half as wide as the glass at each row: straight walls, and a roof that swings up to a point like an onion
      const hw=y=>y>=eave?W:y<top+3?-1:W*pow(sin(min(1,(y-top-2)/(eave-top-2))*PI/2),.8),X0=cx-W-1,X1=cx+W+1;
      K.part(scan(X0,top,X1,bot,(x,y)=>{const h=hw(y),u=(x-cx)/max(.1,h);if(abs(x-cx)>h+.3)return null;const roof=y<eave;
        // iron: ribs that follow the curve, the eaves, a rail
        if(abs(x-cx)>h-.8)return x<cx?CR[3]:CR[1];if(y===eave)return CR[3];if(y===eave+1)return CR[1];if(!roof&&y===eave+11)return CR[2];
        const rib=roof?[-.42,.42].some(k=>abs(x-cx-k*h)<.55):abs(abs(x-cx)-5)<.5;if(rib)return x<cx?CR[2]:CR[1];if(roof&&y===top+10)return CR[2];
        // glass: light lies across it in slanting bands
        const g=md(x+y,13),in_=y>bot-13-3*sin(x*.9)-2*sin(x*.43+1);if(!roof&&in_)return md(x*3+y*5,11)===0?RO[2]:md(x*5+y*3,13)===2?PO[2]:md(x-y,4)===0?LF[1]:md(x+y*2,5)===0?LF[3]:LF[2];
        return g<3?'#f4fffc':g<4?'#d6f8f2':roof?(u<0?'#a6e6e8':'#7fd0da'):hyp(x-cx,y-eave-6)<6?'#fff2b4':'#c2f0ea'}),1);
      // a lamp of pollen light under the roof
      K.part([[cx,eave+2,CR[1]],[cx,eave+3,PO[1]],[cx-1,eave+4,PO[1]],[cx,eave+4,'#ffffff'],[cx+1,eave+4,PO[1]],[cx,eave+5,PO[2]]]);
      // those who live there
      const F=(x,y,n)=>K.part(put(FLY[n],FC,round(x),round(y)),1);
      F(cx-9,eave+6+[0,-1,0,1][T],[0,1,0,2][T]);F(cx+1,eave+8-[0,1,1,0][T],[1,0,2,0][T]);F(cx-6,eave-7,[2,0,1,0][T]);
      // the knob on the roof, the box it stands in with roses growing over the edge
      K.part([[cx,top,PO[3]],[cx-1,top+1,PO[2]],[cx,top+1,PO[3]],[cx+1,top+1,PO[1]],[cx,top+2,CR[1]]],1);
      K.part(scan(cx-W-2,bot-3,cx+W+2,bot+3,(x,y)=>{const j=y-bot+3,u=abs(x-cx);if(u>W+(j===0?2:1))return null;return j===0?CR[3]:j===6?CR[0]:md(x-cx,6)===3?CR[0]:x<cx?CR[2]:CR[1]}),1);
      K.part(put(RS,RC,cx-W,bot-5),1);K.part(put(RB,RC,cx-2,bot-4),1);K.part([[cx-5,bot-3,LF[2]],[cx-4,bot-2,LF[1]],[cx-5,bot-1,LF[2]],[cx+3,bot-3,LF[2]],[cx+2,bot-2,LF[1]],[cx-10,bot+1,LF[2]],[cx-10,bot+2,LF[1]],[cx-8,bot+1,LF[1]]]);
      // and two that got out
      const a=[[-1,0],[0,-2],[1,-1],[0,1]][T],b=[[0,1],[1,0],[0,-1],[-1,0]][T];
      F(26+bx*.5+a[0]-max(0,l)*.4,max(-13,2+by*.8+a[1]),[0,2,0,1][T]);F(max(-15,cx-12+b[0]),max(-13,top+3+b[1]),[1,0,2,0][T]);
      const s=[[29,14],[-15,4],[27,-3],[-14,-3]][T];K.part(star(s[0]+bx*.4,max(-12,s[1]+by*.6),PO[2],0));
    };
  }

  // ================= the giant shears: blades of aqua glass with a spine of cream iron, a vine round the handles =================
  {
    const{plot,beat,at,star,inside,cyc}=W0.armTools;
    HERO_ARMS.gardenshears={sweep:(k,t,x,y)=>{const c=cyc(x*3+y*7,37);return c===0||c===3?RO[2]:c===18?LF[2]:k<.2?'#ffffff':k<.44?'#dffcf4':k<.7?AQ[2]:k<.88?LF[2]:LF[1]},draw(K0){
      const n=beat(K0,4),P=K0.P,open=P.slash?3:P.blade<-100?24:[15,19,3,9][n],L=26,r=2+sin(open*rad)*17;
      // near the ground it is held flatter, and it never leaves the picture
      let K=K0;{const low=38-r-K.hand[1];if(L*K.uy>low){const uy=max(-1,low/L);K={...K,uy,ux:sqrt(1-uy*uy)*(K.ux<0?-1:1)}}}
      const ox=max(0,K.hand[0]+K.ux*L-51)/max(.3,K.ux),oy=max(0,-13-(K.hand[1]+K.uy*L))/max(.3,-K.uy),bk=max(ox,oy);K={...K,hand:[K.hand[0]-K.ux*bk,K.hand[1]-K.uy*bk]};
      const c=cos(open*rad),s=sin(open*rad),PV=7.4;
      const bar=k=>(t,d)=>{const p=t-PV,u=p*c+d*k*s,v=(-p*s*k+d*c)*k; // along this half; v>0 is its outer side
        if(u>=0&&u<=L-PV){const q=u/(L-PV),out=4.1*pow(sin(PI*min(1,.24+q*.76)),.7)+.2;if(v<-.7||v>out)return null;return[v<.35?'#ffffff':v>out-1.05?(k<0?CR[3]:CR[1]):cyc(u-v*1.5,9)<2.4?AQ[3]:k<0?AQ[2]:v<1.5?AQ[2]:AQ[1],1]}
        if(u<0&&u>=-17.4){if(u<-8.6)return abs(v)<=(u<-16.6?1.3:1.9)?[cyc(u,4)<1?RO[1]:v<-.4?RO[3]:v<.9?RO[2]:RO[1],0]:null;if(abs(v)>1.3)return null;return[cyc(u+v*1.4,4.4)<1.5?LF[v<0?3:1]:v<0?CR[3]:CR[1],0]}return null};
      const A=bar(1),B=bar(-1);for(const f of[A,B])plot((t,d)=>{const a=f(t,d);if(a)return[0,a[0]]},1)(K);
      // the vine winds up both handles; leaves, and a rose for the bolt
            for(const[t,d,a]of[[PV+1,-3,-100],[PV+1,3,50],[PV-3,-3.4,-150]]){const[x,y]=at(K,t,d*.6),g=atan2(K.uy,K.ux)/rad;K.part(inside(leaf(x,y,g+a*(K.ux<0?-1:1),5.6,1.7,LF)),1)}
      {const[x,y]=at(K,PV,0);K.part(put(RS,RC,x-3,y-3),1)}
      // they have just shut: snap!
      if(open<5){for(const[t,d]of[[L+1,-3],[L+2,0],[L+1,3]]){const[x,y]=at(K,t,d);K.part(inside([[x,y,PO[2]]]))}}
      const g=[[21,-8],[24,6],[15,-8],[26,0]][n],[x,y]=at(K,...g);if(open>5)K.part(inside(star(x,y,PO[2],n%2)))}};
    if(!HERO_WEAPONS.includes('gardenshears'))HERO_WEAPONS.push('gardenshears');
  }
})();
