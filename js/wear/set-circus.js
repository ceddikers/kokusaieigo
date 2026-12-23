'use strict';
// Midnight circus (the fourth collection, 12/23): ringmaster, bigtop, clownface, ferriswheel, firehoop.
// Deep crimson and midnight violet, cream stripes, gold braid. Every piece has warm light bulbs in it, and the light runs from one to the next.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,max,min,sin,cos,PI,abs,hypot:hyp,sqrt,pow}=Math,rad=PI/180,cyc=(n,m)=>(n%m+m)%m;
  const CR=['#5a0c2a','#a01638','#dc3048','#ff8478'],VI=['#1a1036','#33205e','#58409a','#9a7ce0'],CM=['#c89c90','#f2dcc4','#fff6e2','#ffffff'],GD=['#7c4418','#cc8624','#ffc63c','#fff0a4'],BT=['#150e26','#2a1e44','#46356c','#8a74b8'];
  const LIT=['#ffffff','#fff3a8','#ffb43c'],DIM=['#d88a30','#a85a24','#7c3c1c']; // a bulb that is on, and one that is waiting its turn
  const FIRE=['#c8281c','#f4601c','#ffa42c','#ffdc5a','#fff8cc'];

  // ================= the outfit: a tailcoat =================
  {
    const{sew,COAT,lag,beat,clamp,at,one,poly,disc,hem,flare,twinkle,cuff,legs}=W0.sewing;
    const kind=k=>typeof k==='string'&&k.startsWith('circus-')?k.slice(7):null;
    const top=sew(COAT,(x,y,s)=>{
      if(y===0)return CM[2];
      if(x>=6&&x<=8&&y<9)return x===7?(y%3===1?GD[3]:VI[clamp(s,1,2)]):y>7?VI[1]:CM[clamp(s+(x===6?1:0),1,3)]; // the striped waistcoat
      if(x===5||x===9)return GD[x===5?3:2];
      if(y===10)return GD[2];
      if(x<5&&x>1&&(y===2||y===4||y===6))return GD[s>1?3:2]; // braid across the chest
      return CR[s]});
    Object.assign(WD_C,{circusred:CR,circuscream:CM,circusviolet:VI,circusboot:BT,circusgold:GD});
    W0.tops.circusring=top.rows;
    W0.outfits.ringmaster={top:'circusring',topC:'circusred',c:top.c,legs:'circuscream',upper:'circusboot',shoe:'circusboot',skirt:'circusred',sleeve:5,circusset:'ringmaster',collar:'circus-ringmaster',tail:'circus-ringmaster',wide:'circus-ringmaster'};
    const bulb=(K,x,y,on)=>K.part([[round(x),round(y),on?LIT[1]:DIM[0]],...(on?[[round(x)-1,round(y),LIT[2]],[round(x),round(y)-1,LIT[0]]]:[])]);
    // one tail of the coat: a long blade of cloth that hangs from the waist to a point. a: root, b: how far the point is from it
    const blade=(K,a,b,w,bend,ph,far)=>{
      const p=t=>[a[0]+b[0]*t+sin(t*PI)*bend,a[1]+b[1]*t+sin(t*PI)*(far?.6:-.6)],L=[],R=[],wd=t=>w*(t<.72?.62+t*.53:1-(t-.72)/.28);
      for(let i=0;i<=14;i++){const t=i/14,q=p(t),h=p(min(1,t+.04)),g=p(max(0,t-.04)),dx=h[0]-g[0],dy=h[1]-g[1],d=hyp(dx,dy)||1;L.push([q[0]-dy/d*wd(t)*.5,q[1]+dx/d*wd(t)*.5]);R.push([q[0]+dy/d*wd(t)*.5,q[1]-dx/d*wd(t)*.5])}
      const P=[...L,...R.reverse()],edge=(x,y)=>{let e=9;for(let i=0;i<P.length;i++){const[A,B]=P[i],[C,D]=P[(i+1)%P.length],l=(C-A)**2+(D-B)**2||1,t=max(0,min(1,((x-A)*(C-A)+(y-B)*(D-B))/l));e=min(e,hyp(x-A-(C-A)*t,y-B-(D-B)*t))}return e};
      K.part(poly(P,(x,y)=>{const e=edge(x,y),t=(y-a[1])/b[1],c=p(max(0,min(1,t)))[0];if(e<.95&&t>.06)return x<c?GD[3]:GD[2];if(far)return(x-round(y*.5)+60)%4<2?VI[2]:VI[1];return CR[x<c-1.2?3:x<c+1?2:1]}),1);
      return p};
    const COLLAR=K=>{const{P,bx,by}=K,ph=beat(P);
      // boots to the knee, with gold tops
      for(const[,f,near]of legs(K)){const x=round(f[0]),y=round(f[1]);K.part((near?[-2,-1,0,1,2]:[-1,0,1,2]).map(i=>[x+i,y-1,i<0?GD[3]:i<2?GD[2]:GD[1]]),1);K.part([[x,y+1,BT[3]],[x,y+2,BT[2]]])}
      at(K,['r.....rr','RrWwWwrr','.RWWWwr.'],{r:CR[1],R:CR[3],w:CM[1],W:'#ffffff'},12,17,1); // a high collar, a white cravat
      at(K,['vV.vv','VVGvv','v..vv'],{v:VI[2],V:VI[3],G:GD[3]},15,20,1); // and a violet bow
      // epaulettes: gold plates with a fringe
      at(K,['..YYYY..','.YyYYyYy','YyRyyRyy','YYyyyyyo','y.y.y.yo','o.o.o.o.'],{y:GD[2],Y:GD[3],o:GD[1],R:CR[1]},5,17,1);
      at(K,['.YYY.','YyRyy','yyyyo','y.y.o'],{y:GD[2],Y:GD[3],o:GD[1],R:CR[1]},20,18,1);
      for(let i=0;i<3;i++)bulb(K,6+i*2+bx,23+by,(i+ph)%3===0)};
    const TAIL=K=>{const{P,bx,by}=K,l=lag(P),ph=beat(P),up=max(0,l);
      // a fan of tent stripes stands up behind the shoulders, with bulbs along its edge
      const cx=13+bx-l*.25,cy=21.5+by,R=18,f=[];
      for(let y=floor(cy-R-1);y<=cy+1;y++)for(let x=floor(cx-R-1);x<=cx+R+1;x++){const dx=x-cx,dy=y-cy,a=cyc(Math.atan2(dy,dx)/rad,360),r=hyp(dx,dy);if(a<184||a>352)continue;
        const q=(a-184)/14,i=floor(q),u=abs(q-i-.5)*2,e=R-2.6*u*u;if(r>e||r<4)continue;
        f.push([x,y,r>e-1.1?GD[a<275?3:2]:i%2?CR[r>e-4?3:r>11?2:1]:CM[r>e-4?3:r>11?2:1]])}
      K.part(f,1);
      for(let i=0;i<12;i++){const a=(191+i*14)*rad;bulb(K,cx+cos(a)*(R-.6),cy+sin(a)*(R-.6),(i+ph)%4===0)}
      // the two long tails, the far one showing its starry lining
      const s=[0,.8,0,-.8][ph],p1=blade(K,[11+bx,25.5+by],[-23-up*.7-s,2.6-up*.8],6,1.4,ph,1);
      const p2=blade(K,[11+bx,27+by],[-20-up*1-s*1.2,9.2-up*1.1],6.6,1.6,ph,0);
      for(const[p,k]of[[p1,0],[p2,2]]){const q=p(.98);bulb(K,q[0]+.5,min(36,q[1]-.3),(ph+k)%4<2)}
      const q=p2(.62);K.part(put(['.y.','yYy','.y.'],{y:GD[2],Y:GD[3]},round(q[0])-1,round(q[1])-1));
      for(const[x,y,b]of[[[-9,14,1],[29,22,0]],[[-12,20,0],[30,14,0]],[[-7,8,0],[28,28,1]],[[-13,12,0],[29,18,0]]][ph])twinkle(K,x+bx,y+by,b,['#ffffff',GD[2]])};
    const SLEEVE=(K,W,e,h)=>{cuff(K,e,h,5.6,GD,3.2);cuff(K,e,h,4.8,CM,1.7)};
    // the short front of the coat, cut away, and the root of the tails on the hip (it shows with a back piece, too)
    const SKIRT=K=>{const{P,bx,by}=K,l=lag(P),s=l*.6;
      K.part(poly([[11,27],[17.5,27],[16,31],[12,33.6],[6.4-s,36-max(0,l)*.5],[8.4-s*.4,31]].map(([x,y])=>[x+bx,y+by]),(x,y)=>{const u=x-bx,v=y-by;return v>28&&u+v*.9>43.4?GD[2]:u<11-(v-27)*.5-s*.4?CR[3]:u<13?CR[2]:CR[1]}),1);
      const x=round(6.9-s+bx),y=round(35.4-max(0,l)*.5+by);K.part([[x,y,GD[3]],[x+1,y,GD[2]],[x,y-1,GD[2]]])};
    const wrap=(name,key,f)=>{const old=W0[name];W0[name]=(K,W,...r)=>kind(W[key])?f(K,W,...r):old(K,W,...r)};
    wrap('collar','collar',COLLAR);
    wrap('tail','tail',(K,W)=>{const low=max(K.P.near[1],K.P.far[1])<0?99:37;TAIL({...K,part:(px,sep)=>K.part(px.filter(q=>q[1]<=low),sep)},W)});
    wrap('sleeve','wide',(K,W,e,h)=>{const{hx,hy}=K;SLEEVE({...K,part:(px,sep)=>K.part(px.filter(([x,y])=>x<16+hx||x>23+hx||y<11+hy||y>16+hy),sep)},W,e,h)});
    const skirt=W0.skirt;W0.skirt=(K,W)=>W.circusset?SKIRT(K):skirt(K,W);
  }

  // ================= the hat: the big top itself, lit from inside =================
  const fill=(S,x0,y0,x1,y1,f,sep)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return S.part(o,sep)};
  W0.hats.bigtop=W0.hat({clip:3},(S,n)=>{
    const cx=9,stripe=(u,lit)=>{const a=(Math.asin(max(-1,min(1,u)))/PI+.5)*9,k=floor(a),r=k%2?CM:CR,t=u<-.62?3:u<.1?2:u<.68?1:0;return r[max(0,min(3,t+(lit||0)))]};
    // the wall
    fill(S,-1,0,19,6,(x,y)=>{const u=(x-cx)/10.4;return abs(u)>1?null:y===6?GD[x<9?2:1]:stripe(u,y<3?-1:0)},1);
    // the doorway: light, and somebody in it
    S.put(['..yyy..','.vyYyv.','vyYWYyv','vyWWWyv','vyWWWyv'],{v:VI[1],y:'#ffb43c',Y:'#ffe27a',W:'#fffbe0'},8,2,1);
    S.part([[7,3,CR[3]],[7,4,CR[2]],[7,5,CR[2]],[6,5,CR[3]],[6,6,CR[2]],[7,6,CR[1]],[15,3,CR[2]],[15,4,CR[1]],[15,5,CR[1]],[16,5,CR[1]],[16,6,CR[0]],[15,6,CR[0]]]);
    if(n!==3)S.part([[10+(n===1?1:0),5,'#3a1a48'],[12+(n===1?1:0),5,'#3a1a48']]);S.part([[11,4,'#ffffff'],[10,6,'#ffb43c'],[11,6,'#ffb43c'],[12,6,'#ffb43c']]);
    // the roof, hanging in a curve from its pole, with a scalloped edge
    fill(S,-5,-7,23,3,(x,y)=>{const t=(y+7)/7.4,h=t<=1?.9+11.8*pow(t,1.45):12.7,u=(x-cx)/h;if(abs(u)>1)return null;
      if(y>=1){const m=cyc(x-cx+12.5+.5,5)-2.5+.5,low=1+(abs(m)<1.6?1.6:abs(m)<2?.6:0);if(y>low)return null;return y===1?GD[x<8?3:2]:VI[u<-.4?3:u<.4?2:1]}
      return stripe(u)},1);
    // bulbs along the edge, one lit after another
    for(let i=0;i<6;i++){const x=-3+i*5,on=(i+n)%3===0||(i+n)%3===1&&n%2;S.part([[x,1,on?LIT[0]:DIM[0]],[x,2,on?LIT[1]:DIM[1]]]);if(on&&i%5===0)S.part([[x+(i?1:-1),1,LIT[2]]])}
    // the pole, a gold ball, and the flag
    S.part([[9,-8,GD[3]],[9,-9,GD[2]],[9,-10,GD[3]],[9,-7,GD[2]]]);
    S.put([['..vvV','VvvVV','..vvV'],['V..vV','.vvVV','..vvV'],['...vV','.vvVV','VvvvV'],['..vvV','.vvVV','V..vV']][n],{v:VI[2],V:VI[3]},4,-10,1);
  },1);

  // ================= the face: a clown, but an elegant one =================
  {
    const face=(more,draw)=>{const pics=[],pic=n=>pics[n]||(pics[n]=W0.canvas(-8,-9,16,12,S=>draw(S,n)));return{...more,...pic(0),pose:P=>pic(W0.phase(P))}};
    W0.faces.clownface=face({hide:1},(S,n)=>{
      const c={W:'#fffaf4',w:'#dccbe0',P:'#a274ff',p:'#7c4ae0',r:'#ff8c88',R:'#f0283e',m:'#7a1444',k:'#241838',b:'#a4dcff',B:'#3f94f0'};
      // white paint, a violet star over one eye, a blue tear under the other, a red nose
      S.put([
        '.wWWPWWWWW',
        'wWPPkPPkWW',
        'wWWPkPWkbW',
        'wWPPWrRWBW',
        'wWWmWRRWmW',
        '.wWWmmmmw.'],c,-3,-1);
      if(n===3)S.part([[1,0,c.P],[4,0,c.W],[1,1,c.k],[0,1,c.k],[4,1,c.k],[5,1,c.k]]);
      // a ruff with gold bells
      const f=[];for(let x=-6;x<=8;x++){const k=cyc(x+6,3),d=1-abs(x-1)/9;for(let y=5;y<=6+round(d*2)+(k===1?1:0);y++)f.push([x,y,y===5?'#a884b0':k===2?'#c8a4c8':k===0?'#ffffff':'#fff2e4'])}S.part(f);
      for(let i=0;i<5;i++){const x=-5+i*3,y=[7,9,9,9,7][i];S.part([[x,y,(i+n)%4===0?LIT[0]:GD[2]],[x,y+1,(i+n)%4===0?LIT[2]:GD[1]]])}
    });
  }

  // ================= the back: a Ferris wheel =================
  {
    const{scan,lag,layer,tick,star}=W0.backTools;
    const PK=['#a02a68','#ec5c98','#ff9cc4','#ffe0ee'],AQ=['#155a78','#249ab8','#5cd8e4','#ccfaff'],GN=['#1f6a48','#36a868','#84e090','#dcffd0'],YE=['#a85a10','#f09a24','#ffd050','#fff2b0'],LV=['#4a2c94','#7c54d8','#b494ff','#e8dcff'];
    const CAB=[PK,YE,AQ,LV,PK,GN,AQ,YE]; // from the top, clockwise
    W0.backs.ferriswheel=K0=>{const low=max(K0.P.near[1],K0.P.far[1])<0?99:37,K={...K0,part:(px,sep)=>K0.part(px.filter(q=>q[1]<=low),sep)};
      const{bx,by}=K,l=lag(K.P),t=tick(K),T=cyc(t,4),o=[max(4.4,6.4+bx-max(0,l)*.4),14.6+by],R=17.4,rot=T*11.25+l*1.4;
      const P=i=>{const a=(i*45+rot-90)*rad;return[o[0]+cos(a)*R,o[1]+sin(a)*R]};
      // the legs it stands on
      const ft=min(37,o[1]+22.4),leg=s=>K.part([...K.limb([o[0],o[1]],[o[0]+s*10.5,ft],2.4,VI)],1);leg(-1);leg(1);
      K.part(scan(o[0]-13,ft-1,o[0]+13,ft,(x,y)=>y<ft-.5?GD[x<o[0]?3:2]:GD[1]),1);
      // spokes and two rims
      const w=[];for(let i=0;i<8;i++){const[x,y]=P(i);w.push(K.limb(o,[x,y],1.1,[GD[1],GD[1],GD[2],GD[2]]))}
      K.part(layer(w),1);
      K.part(scan(o[0]-R-2,o[1]-R-2,o[0]+R+2,o[1]+R+2,(x,y)=>{const dx=x-o[0],dy=y-o[1],r=hyp(dx,dy),lit=-dx*.6-dy*.8>0;if(abs(r-R)<1.05)return r>R?(lit?CR[3]:CR[2]):CR[1];if(abs(r-R*.62)<.6)return lit?GD[3]:GD[2];return null}),1);
      // bulbs: three between every two cabins, the light runs round
      const b=[],glow=[];for(let i=0;i<32;i++){if(i%4===0)continue;const a=(i*11.25+rot-90)*rad,on=cyc(i-T*2,8)<3,x=round(o[0]+cos(a)*R),y=round(o[1]+sin(a)*R);b.push([x,y,on?LIT[0]:DIM[0]]);if(on)glow.push([round(o[0]+cos(a)*(R+1.4)),round(o[1]+sin(a)*(R+1.4)),LIT[2]],[round(o[0]+cos(a)*(R-1.4)),round(o[1]+sin(a)*(R-1.4)),LIT[1]])}
      K.part([...glow,...b]);
      // the hub: a gold star
      K.part(scan(o[0]-4,o[1]-4,o[0]+4,o[1]+4,(x,y)=>{const r=hyp(x-o[0],y-o[1]);return r>3.8?null:r>2.8?GD[1]:r<1.3?LIT[0]:GD[x+y<o[0]+o[1]?3:2]}),1);
      // the cabins hang straight down, whatever the wheel does
      for(let i=0;i<8;i++){const[x,y]=P(i),c=CAB[i],X=round(x)-3,Y=round(y)-1;
        K.part(put(['...G...','..Hhd..','.HHhhd.','.kyyyk.','.kWyok.','.Hhhhd.','.Hhhdd.'],{G:GD[3],H:c[3],h:c[2],d:c[1],y:i%3===T%3?'#fff3a8':'#ffd66a',W:'#ffffff',o:i%3===T%3?'#ffc84a':'#e08a34',k:c[0]},X,Y),1);
        if(i%3===1)K.part([[X+2,Y+4,'#3a2044'],[X+3,Y+4,'#3a2044']])}
      for(const[x,y]of[[[-13,-4]],[[26,-6]],[[-14,24]],[[24,-9]]][T])K.part(star(max(-14,x+bx),max(-12,y+by),GD[2]))};
  }

  // ================= the weapon: a hoop of fire on a ringmaster's baton =================
  {
    const{plot,beat,at,star,inside}=W0.armTools;
    const aim=(K,len,r)=>{const low=38.5-r-K.hand[1];if(len*K.uy<=low)return K;const uy=max(-1,low/len);return{...K,uy,ux:sqrt(1-uy*uy)*(K.ux<0?-1:1)}};
    HERO_ARMS.firehoop={sweep:(k,t,x,y)=>{const z=k+.13*sin(t*34)+.06*sin(t*61);return z<.16?'#ffffff':z<.36?FIRE[4]:z<.56?FIRE[3]:z<.74?FIRE[2]:z<.9?FIRE[1]:FIRE[0]},draw(K0){
      const n=beat(K0,4),R=6.2,[hx,hy]=K0.hand,hi=-1.6-hy,K1=aim(K0,17,9),uy=max(K1.uy,hi/17),K={...K1,uy,ux:sqrt(1-uy*uy)*(K1.ux<0?-1:1)},M=K.ux>0?max(11.6,min(17.6,(42.4-hx)/max(.1,K.ux))):17;
      plot((t,d,x,y)=>{const X=x-M*K.ux,Y=y-M*K.uy,r=hyp(X,Y),e=r-R,a=Math.atan2(Y,X),b=a-cos(a)*max(0,e)*.13; // flames bend upwards as they leave the hoop
        const tri=(v)=>1-abs(cyc(v,1)-.5)*2,up=max(0,-Y/max(1,r)),L=.7+tri(b*10/(2*PI)+n*.25)*2.1+up*tri(X/4.2+n*.25+.1)*3.6;
        if(e>.8&&e<=.8+L){const q=(e-.8)/L;return[0,q<.2&&L>2?FIRE[4]:q<.46?FIRE[3]:q<.76?FIRE[2]:FIRE[1]]}
        if(abs(e)<=1.2)return[0,cyc(a*5/PI+.25,2)<1?(e<-.2?CR[1]:CR[2]):e<-.2?GD[1]:GD[3]];
        if(e<-1.2&&e>-1.4-1.1*max(0,sin(a*4+n*PI/2)))return[0,FIRE[1]];
        const A=abs(d);if(t>=M-R-3.4&&t<=M-R-.6&&A<=2.2-(M-R-.6-t)*.3)return[2,d<0?GD[3]:GD[1]];
        if(t>=-9.6&&t<M-R-2&&A<=1.15){if(t<-7.4)return[2,d<0?GD[3]:GD[2]];if(t>-2.6&&t<2.6)return[2,d<-.3?VI[3]:VI[2]];return[2,cyc(t+d*.7,3.4)<1.7?(d<0?CR[3]:CR[2]):d<0?'#ffffff':CM[1]]}
      },3)(K);
      const S=[[26,-6],[29,3],[24,9],[27,-1],[13,10]];for(const i of[n,(n+2)%5]){const[x,y]=at(K,...S[i]);K.part(inside(i===n?star(x,y-1,FIRE[3]):[[x,y,FIRE[3]],[x,y+1,FIRE[1]]]))}
    }};
    if(!HERO_WEAPONS.includes('firehoop'))HERO_WEAPONS.push('firehoop');
  }
})();
