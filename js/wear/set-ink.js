'use strict';
// Paper and ink (12/23): inkrobe, origamihelmet, inkstroke, inkwings, giantbrush.
// Warm paper white, ink in four fixed washes, one vermilion, and pale gold leaf for the glow. Nothing is blurred: ink is laid in strokes,
// each with its own bristles, wet and black where the brush came down, dry and broken where it left the paper.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,max,min,sin,cos,PI,abs,hypot:hyp,sqrt,pow}=Math,rad=PI/180,cyc=(n,m)=>(n%m+m)%m;
  const PA=['#a68a78','#dcc8ac','#faf0da','#ffffff'],IK=['#15131f','#36323f','#716a78','#b5aaae'],VR=['#8c1a1c','#d2301c','#f65a38','#ffac8a'],GD=['#8a6020','#d09a30','#f8d470','#fff6c6'];
  const rnd=(a,b=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^0x5bd1e995;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  // a smooth curve through points [x,y,...]: n+1 places along it
  const curve=(p,n)=>{const N=p.length-1,o=[];for(let i=0;i<=n;i++){const t=i/n*N,a=min(N-1,floor(t)),k=t-a;o.push(p[0].map((_,j)=>{const A=p[max(0,a-1)][j],B=p[a][j],D=p[a+1][j],E=p[min(N,a+2)][j];return .5*(2*B+(D-A)*k+(2*A-5*B+4*D-E)*k*k+(3*B-A-3*D+E)*k*k*k)}))}return o};
  // the pixels near a curve [x,y,r]: f(length so far, across from -1 to 1, 0-1 along) gives the colour
  const strand=(p,f)=>{const m=new Map();let s=0;p.forEach(([x,y,r],i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=hyp(dx,dy)||1;if(i)s+=hyp(x-a[0],y-a[1]);
      for(let Y=floor(y-r);Y<=y+r+1;Y++)for(let X=floor(x-r);X<=x+r+1;X++){const u=X-x,v=Y-y,q=hyp(u,v);if(q>max(.55,r))continue;const k=X+','+Y,o=m.get(k);if(o&&o[3]<=q)continue;m.set(k,[X,Y,f(s+(u*dx+v*dy)/d,(-u*dy+v*dx)/d/max(.55,r),i/(p.length-1)),q])}});return[...m.values()].filter(q=>q[2]).map(q=>q.slice(0,3))};

  // ================= the outfit: white paper robes. Sleeves dipped in ink, mountains along the hem, and mist that moves between them =================
  {
    const{sew,BODICE,cape,lag,beat,clamp,at,one,poly,line,hem,twinkle}=W0.sewing;
    const kind=k=>typeof k==='string'&&k.startsWith('ink-')?k.slice(4):null;
    // the painting: k rows above the hem, i across, ph moves the mist. far mountains pale, near ones black, mist between
    const RIDGE=[1,1,2,3,2,1,1,1,1,2,2,1,1,1],FAR=[3,3,4,5,6,6,5,4,3,3,4,5,4,3,3];
    const scene=(i,k,ph,s,g=1)=>{const a=RIDGE[cyc(floor(i/g),14)]*g,b=FAR[cyc(floor(i/g)+4,15)]*g*.94;
      if(k<a){if(k>=a-1)return IK[1];return cyc(i*5+k*3,11)===0?IK[1]:IK[0]}
      const m=a+1*g+(cyc(i+ph*2,9)<4?.8:0);if(k<m)return s>1?'#ffffff':PA[2]; // mist
      if(k<b)return k>=b-1?IK[2]:cyc(i+k,3)===0?IK[2]:IK[3];
      return PA[clamp(s,1,3)]};
    const top=sew(BODICE,(x,y,s)=>{
      if(y===6)return x===8?GD[3]:x%3===0?VR[2]:VR[1]; // the sash
      const d=x-y;if(d===5&&y<5||x+y===10&&y<3)return IK[y<2?1:0]; // the collar of black silk, crossed
      if(d===6&&y<4)return VR[1];
      return PA[clamp(s,1,3)]});
    Object.assign(WD_C,{inkpaper:PA,inkblack:IK,inkred:VR});
    W0.tops.inkrobetop=top.rows;
    W0.outfits.inkrobe={top:'inkrobetop',topC:'inkpaper',c:top.c,legs:'inkblack',upper:'inkblack',shoe:'inkpaper',skirt:'inkpaper',sleeve:4.8,inkset:'inkrobe',collar:'ink-robe',tail:'ink-robe',wide:'ink-robe'};

    const COLLAR=K=>{const ph=beat(K.P),s=round(lag(K.P)*.4);
      at(K,['.kkkWkkk.','kWWkrkWWk'],{k:IK[1],W:'#ffffff',r:VR[1]},11,18,1);
      // the seal of the painter hangs from the sash on a gold cord
      K.part([...line([13,27],[13-s*.5,29],GD[2])].map(([x,y,c])=>[x+K.bx,y+K.by,c]));
      at(K,['rRr','RWr','rRr','.g.','g.g'],{r:VR[1],R:VR[2],W:'#ffffff',g:GD[2]},12-s,30,1);
      at(K,['yYy'],{y:GD[1],Y:ph%2?'#ffffff':GD[3]},17,26)};
    const SKIRT=K=>{const{P,bx,by}=K,l=lag(P),ph=beat(P),up=max(P.near[1],P.far[1])<0,n=up?9:max(6,8-by),o=[];
      for(let j=0;j<=n;j++){const v=j/n,[a,b]=hem(K,n,j,1.4),x0=round(a-pow(v,1.4)*(3+max(0,l)*.7)*(up?.6:1)),x1=round(b+2*v);
        for(let x=x0;x<=x1;x++){const f=(x-x0)/(x1-x0||1),s=f<.35?3:f<.8?2:1;
          if(j===0){o.push([x,27+by+j,x%3===0?VR[2]:VR[1]]);continue}
          if(x1-x<1.2&&j>1){o.push([x,27+by+j,VR[j%2?1:2]]);continue} // the lining shows where it opens
          o.push([x,27+by+j,scene(x-bx+20,n-j,ph,s)])}}
      K.part(o,1)};
    // behind: the back of the robe with a red sun on it, and its long sash, a picture scroll that rolls itself out: mountains in the mist, far ones and near ones
    const TAIL=K=>{const{P,bx,by}=K,l=lag(P),up=max(0,l),ph=beat(P),w=[0,.7,0,-.7][ph],X=(v,k)=>v+bx*.3-l*k,Y=(v,k)=>v+by*.6-up*k;
      const p=curve([[13+bx,29.6+by*.7,3],[7+bx*.8,31.6+by*.4,4],[X(0,.2),32+by*.3,4.3],[X(-6.4,.3),29+by*.5-up*.3,4.5],[X(-9.4,.3),22.6+by*.6-up*.3,4.5],[X(-8.6,.3)+w*.4,15+by*.6-up*.3,4.4],[X(-5,.3)+w*.7,8.6+by*.6-up*.3,4.2],[X(-4.6,.3)+w,2.4+by*.6-up*.3,4]],120).map(q=>[max(-14.4+q[2],q[0]),q[1],q[2]]);
      K.part(strand(p,(s,v,t)=>{const k=(v+1)*4.6,i=s*1.05; // k: how high above the ground line of the picture
        if(k<.9)return t>.5?GD[2]:GD[1];if(k>8.5)return GD[3];
        const q=k-.9,a=1.4+2.3*pow(abs(sin(i*.27+.5)),1.6)+.5*sin(i*1.1),b=4+2.1*sin(i*.36+2.2);
        const e=hyp(i-31,(k-6.2)*1.05);if(e<2.1&&q>a)return VR[k>6.4?2:1];
        if(q<a)return q>a-1&&v>-.6?IK[1]:IK[0];if(q<a+.9+(cyc(i-ph*2.2,9)<4.5?1:0))return'#ffffff';if(q<b)return q>b-1.1?IK[2]:IK[3];
        return k>7.4?PA[2]:'#ffffff'}),1);
      // the roller at its end, with red knobs
      {const[x,y]=p[120],[c,d]=p[112],n=hyp(x-c,y-d)||1,a=(x-c)/n,b=(y-d)/n,f=(u,v)=>[x+a*v-b*u,y+b*v+a*u];K.part(K.limb(f(-5.6,1),f(5.6,1),2.6,VR),1);K.part(K.limb(f(-3.8,1),f(3.8,1),3.2,[IK[0],IK[0],IK[1],GD[2]]),1)}
      // the back of the robe
      const e=u=>.95+.05*sin(u*11),pt=cape(K,16,9,()=>null),[sx,sy]=pt(.42,.42);
      cape(K,16,9,(u,v,s,x,y,d)=>{const k=(e(u)-v)*16;if(d<.8)return IK[1];if(k<2.4+(x%2?.8:0))return IK[0];if(k<3.6+(x%2?.8:0))return IK[2];
        const r=hyp(x-sx,y-sy);return r<2.7?VR[x+y<sx+sy-.6?2:1]:PA[clamp(s,1,3)]},(u,v)=>v<e(u));
      for(const[x,y,g]of[[[-14,13,1],[3,3,0]],[[1,12,1],[-14,5,0]],[[4,8,0],[-15,30,1]],[[3,1,1],[-15,24,0]]][ph])twinkle(K,max(-14,x+round(bx*.4)),y+round(by*.6),g,[GD[3],GD[2]])};
    // the sleeve: wide paper dipped in ink; the ink has climbed in three washes
    const SLEEVE=(K,W,e,h)=>{const s=lag(K.P)*.5,d=h[0]<e[0]?-1:1;
      K.part(poly([[e[0]-3.2*d,e[1]-2],[h[0]-d,h[1]-2.4],[h[0]+.6*d-s*.6,h[1]+5],[h[0]-4.8*d-s,h[1]+7.6],[e[0]-5*d-s*.8,e[1]+5]],(x,y)=>{
        const u=(x-h[0])*d,k=y-h[1]-4.6+u*.4+(cyc(x,3)===0?.8:0)-(cyc(x,4)===1?.6:0);
        if(k>0)return IK[0];if(k>-1)return IK[1];if(k>-2)return IK[3];
        return u>-.6?VR[1]:u<-5.4?PA[1]:u<-3?PA[2]:'#ffffff'}),1)};
    const wrap=(name,key,f)=>{const old=W0[name];W0[name]=(K,W,...r)=>kind(W[key])?f(K,W,...r):old(K,W,...r)};
    wrap('collar','collar',COLLAR);
    wrap('tail','tail',(K,W)=>{const low=max(K.P.near[1],K.P.far[1])<0?99:37;TAIL({...K,part:(px,sep)=>K.part(px.filter(q=>q[1]<=low),sep)},W)});
    wrap('sleeve','wide',(K,W,e,h)=>{const{hx,hy}=K,low=max(K.P.near[1],K.P.far[1])<0?99:36;SLEEVE({...K,part:(px,sep)=>K.part(px.filter(([x,y])=>y<=low&&(x<16+hx||x>23+hx||y<11+hy||y>16+hy)),sep)},W,e,h)});
    const skirt=W0.skirt;W0.skirt=(K,W)=>W.inkset?SKIRT(K):skirt(K,W);
  }

  // ================= the hat: a helmet folded from one sheet of red and gold paper =================
  {
    const{poly}=W0.sewing;
    // one face of the folded paper, flat, with a lit edge along its first side
    const face=(S,p,c,edge,sep=1)=>S.part(poly(p,(x,y)=>{if(edge){const[a,b]=[p[0],p[1]],dx=b[0]-a[0],dy=b[1]-a[1],n=hyp(dx,dy);if(abs((x-a[0])*dy-(y-a[1])*dx)/n<edge[1])return edge[0]}return typeof c==='function'?c(x,y):c}),sep);
    W0.hats.origamihelmet=W0.hat({clip:3},(S,n)=>{
      // small gold diamonds printed on the red side
      const red=c=>(x,y)=>cyc(x+y,6)===0&&cyc(x-y,6)===0?GD[2]:c;
      // the neck guard, two folds behind the ear
      face(S,[[1,2],[-4.6,9],[1,10.6],[4,7]],VR[0],[VR[1],.9]);face(S,[[2,1],[-2.4,6.6],[2,8.6],[5,5]],VR[1],[VR[2],.9]);
      // the bowl: a tall point, a lit half and a dark half that meet in one sharp crease
      face(S,[[10,-9.8],[-1,6],[10.4,6]],red(VR[2]),[VR[3],.8]);face(S,[[10,-9.8],[10.4,6],[21,6]],red(VR[1]));
      // the horns: long triangles of gold foil, each folded along its middle, a bright half and a shaded one
      face(S,[[10,3],[-7,-9.6],[-.6,2.6]],GD[1]);face(S,[[-7,-9.6],[10,3],[5,-4.4]],GD[2],null,0);S.part(poly([[-7,-9.6],[5,-4.4],[3.4,-3]],()=>GD[3]));
      face(S,[[10,3],[25,-9.6],[20,2.6]],GD[1]);face(S,[[25,-9.6],[10,3],[15,-4.4]],GD[2],null,0);S.part(poly([[25,-9.6],[15,-4.4],[16,-3.4]],()=>GD[3]));
      // the front, folded up to a point: the white side of the sheet, a smaller red fold on it
      face(S,[[10,-1.4],[-1.6,7.6],[10.4,7.6]],'#ffffff');face(S,[[10,-1.4],[10.4,7.6],[21.6,7.6]],PA[2],null,0);
      S.part([[10,0,PA[1]],[10,1,PA[1]]]);
      face(S,[[10,2.4],[4,7.6],[10.4,7.6]],VR[2]);face(S,[[10,2.4],[10.4,7.6],[16.4,7.6]],VR[1],null,0);
      for(let x=-1;x<=21;x++)S.part([[x,7,x<6?GD[3]:x<15?GD[2]:GD[1]]]);
      // the crest: a small sun of gold
      S.ball(10,-.6,2,2,[GD[0],GD[1],GD[2],GD[3]],1);S.part([[9,-1,'#ffffff']]);
      // light runs along the folds
      const L=[[[-4,-7],[-3,-7],[-2,-6]],[[1,-5],[2,-4],[3,-4]],[[17,-5],[18,-6],[19,-6]],[[21,-7],[22,-8],[23,-8]]][n];S.part(L.map(([x,y])=>[x,y,'#ffffff']));
      const[a,b]=[[-6,-8],[10,-9],[23,-8],[10,-5]][n];S.part([[a,b,'#ffffff'],[a-1,b,GD[3]],[a+1,b,GD[3]],[a,b+1,GD[3]],[a,b-1,GD[3]]]);
    },1);
  }

  // ================= the face: one stroke, laid on fast, and the red mark of the painter =================
  W0.faces.inkstroke=W0.canvas(-8,-9,18,12,S=>{
    // it comes down thick on the near cheek, dries out under the eye, jumps over the mouth and leaves by the far cheek: eyes and mouth stay free
    S.put([
      '...........m',
      '..kKKK.....K',
      'KKKKKK....KK',
      '.k.m........'],{K:IK[0],k:IK[1],m:IK[2]},-6,1);
    S.part([[2,-2,VR[2]],[3,-2,VR[2]],[2,-1,VR[1]],[3,-1,VR[1]]]);
  });

  // ================= the back: wings painted on the air. Every feather is one stroke of a big brush =================
  {
    const{lag,tick}=W0.backTools;
    // one feather: root, bend, tip and its widest radius. tone 0 for the near wing, 1 for the far one, which has more water in it
    const stroke=(K,pts,seed,far)=>{const p=curve(pts,46);
      K.part(strand(p,(s,v,t)=>{const lane=floor((v+1)*2.6),q=rnd(lane,seed),dry=max(0,(t-.5)/.5);
        if(t>.74+.26*q)return null; // the bristles leave the paper one by one
        const pale=lane===1+seed%3?t>.42&&t<.86:q>.55&&t>.76;
        if(far)return v<-.5||pale?IK[3]:v>.45?IK[1]:IK[2];
        if(pale)return dry>.3?IK[3]:IK[2];
        return v<-.66&&t>.2&&t<.6?IK[1]:IK[0]}),1)};
    W0.backs.inkwings=K0=>{const{P,bx,by}=K0,low=max(P.near[1],P.far[1])<0?99:37,K={...K0,part:(px,sep)=>K0.part(px.filter(q=>q[1]<=low&&q[0]>-16&&q[1]>-14),sep)},l=lag(P),T=cyc(tick(K0),4),f=[0,.6,1,.4][T];
      const turn=(o,a)=>([x,y,r])=>{const c=cos(a*rad),s=sin(a*rad),u=x-o[0],v=y-o[1];return[max(-14.5+r*.4,o[0]+u*c-v*s+bx),max(-12.5,o[1]+u*s+v*c+by*.9),r]};
      const wing=(o,a,far,list)=>{const m=turn(o,a);list.forEach((q,i)=>stroke(K,q.map(m),i*13+(far?200:7),far))};
      // the far wing, thin with water
      wing([19,21],l*2.4+f*4,1,[
        [[19,21,1],[26,20,2],[32,22,1]],
        [[19,20,1],[27,15,2.2],[34,14,1]],
        [[19,19,1.4],[25,9,2.4],[33,5,1.1]]]);
      // the near wing: small strokes first, the long ones over them, the shoulder last
      const L=[
        [[11,24,1.2],[5,29,2.2],[0,33,.9]],
        [[10,23,1.2],[3,26.6,2.5],[-5,31,1]],
        [[8,21,1.3],[0,22.6,2.8],[-10,26,1]],
        [[6,18,1.4],[-3,17.6,3],[-14,20,1]],
        [[4,14,1.4],[-4,12,3],[-14.6,12.6,1]],
        [[2,10,1.4],[-5,6,2.8],[-14.6,4.6,1]],
        [[0,6,1.4],[-5,0,2.4],[-14,-3.6,.9]]];
      wing([10,22],-l*2.6-f*4,0,L);
      const m=turn([10,22],-l*2.6-f*4);
      K.part(strand(curve([[12,24,1.4],[8,18.6,2.5],[5,11.6,2.7],[1.6,4.4,2.5],[-3.4,-2.6,2],[-10.6,-8.4,.9]].map(m),60),(s,v,t)=>v>.5&&t>.1&&t<.86&&rnd(floor(s/2),5)<.82?GD[t<.3?1:t<.6?2:3]:v>-.2&&v<.15&&t>.5&&t<.94?IK[3]:v<-.6?IK[2]:v>.1&&t<.5?IK[1]:IK[0]),1);
      // one small drop at a time, and two still flecks of gold leaf (big moving effects round a student distract)
      const D=[[-11,24,0]];for(const[x,y,o]of D){const k=(T+o)%4;if(k===3)continue;const X=round(max(-14,x+bx-l*.6)),Y=round(y+by*.8+k*2.4);K.part(k?[[X,Y-1,IK[1]],[X,Y,IK[0]]]:[[X,Y,IK[0]]])}
      for(const[x,y]of[[-9,-3],[30,1]])K.part([[max(-14,x+bx),max(-12,y+by),GD[T%2+1]]])};
  }

  // ================= the weapon: a brush as long as its owner =================
  {
    const{plot,beat,at,star,inside}=W0.armTools;
    const aim=(K,len,r)=>{const low=38-r-K.hand[1];if(len*K.uy<=low)return K;const uy=max(-1,low/len);return{...K,uy,ux:sqrt(1-uy*uy)*(K.ux<0?-1:1)}};
    // the slash: one thick stroke of ink, wet first, then dry; a thread of gold on its rim
    HERO_ARMS.giantbrush={sweep:(k,t,x,y)=>{const lane=floor(k*8),q=rnd(lane,11);if(k<.09)return GD[2];if(k<.16)return'#ffffff';if(t<.3*q)return null;if(q<.3&&t<.8)return IK[3];return rnd(lane,floor(t*16))<.5-t*.55?PA[1]:q>.72?IK[1]:k>.9?IK[2]:IK[0]},draw(K0){
      const A0=aim(K0,22,3.4),over=max(0,A0.hand[0]+A0.ux*23-51)/max(.3,A0.ux),K={...A0,hand:[A0.hand[0]-A0.ux*over*.5,A0.hand[1]-A0.uy*over*.5]},n=beat(K,4);
      const wd=t=>{const u=(t-9)/14;return u<.12?2.6+u*9:u<.45?3.7+sin((u-.12)/.33*PI)*.7:3.7*pow(max(0,1-(u-.45)/.55),.72)};
      plot((t,d)=>{const a=abs(d);
        if(t>=9&&t<23){const w=wd(t);if(a>max(.4,w))return null;const u=(t-9)/14,e=u+sin(d*1.9)*.07+rnd(round(d)+9,3)*.1;
          if(e>.5)return[1,d<-w*.45?IK[2]:d<-w*.1&&cyc(round(d*2),3)?IK[1]:IK[0]];if(e>.4)return[1,IK[2]];if(e>.33)return[1,IK[3]];return[1,cyc(round(d*1.2),3)===0?PA[1]:d<0?'#ffffff':d>w*.6?PA[0]:PA[2]]}
        if(t>=5.4&&t<9&&a<=2.7-(t<6.4?.6:0)){return[2,t<6.4||t>8?(d<-.6?GD[3]:d<1?GD[2]:GD[1]):d<-.6?IK[2]:IK[0]]}
        if(t>=-11&&t<5.4&&a<=1.2){if(t<-9.6)return[0,d<0?GD[3]:GD[1]];if(cyc(t+2,6)<1)return[0,d<0?GD[3]:GD[2]];return[0,d<-.4?VR[3]:d<.5?VR[2]:VR[1]]}
      },3)(K);
      // the loop of cord it hangs by, and the drop at the point
      const[x,y]=at(K,-11,0),w=[0,1,0,-1][n];K.part(inside([[x,y+1,VR[1]],[x+round(w*.5),y+2,VR[2]],[x+w,y+3,GD[2]],[x+w,y+4,GD[2]]]),1);
      if(!K.P.slash){const[a,b]=at(K,23,0),j=n*2;K.part(inside(n===3?[[a,b+1,IK[0]]]:[[a,b+2+j,IK[1]],[a,b+3+j,IK[0]],[a+1,b+3+j,IK[0]]]))}
      const[p,q]=at(K,...[[19,-7],[25,4],[12,7],[20,7]][n]);K.part(inside(star(p,q,GD[2])))}};
    if(!HERO_WEAPONS.includes('giantbrush'))HERO_WEAPONS.push('giantbrush');
  }
})();
