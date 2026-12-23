'use strict';
// Dragon palace (the fourth collection, 12/23): clothes, hat, face, back and weapon. The undersea palace of the Urashima Taro tale:
// deep teal to turquoise, coral red, mother-of-pearl, gold fittings, and the pale aqua light of a pearl in every piece.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,max,min,sin,cos,PI,abs,hypot:hyp,atan2}=Math,rad=PI/180;
  const TE=['#0e3458','#14648a','#1f9cac','#6ee0d2'],AQ=['#2489ac','#54c6d2','#a2f0e6','#eafffb'],CO=['#8a1a42','#d23650','#ff6c66','#ffb6a2'],PE=['#b49fcc','#e0d2ec','#fcf2f8','#ffffff'],GD=['#80511c','#c08428','#f0bd48','#ffe99a'],
    PK='#ffc4d8',MI='#bff6e4',GLOW='#b8fff2';
  const md=(a,b)=>(a%b+b)%b;
  // a smooth curve through points [x,y,...]: n places along it, each with every value blended
  const curve=(p,n)=>{const N=p.length-1,o=[];for(let i=0;i<=n;i++){const t=i/n*N,a=min(N-1,floor(t)),k=t-a;o.push(p[0].map((_,j)=>{const A=p[max(0,a-1)][j],B=p[a][j],D=p[a+1][j],E=p[min(N,a+2)][j];return .5*(2*B+(D-A)*k+(2*A-5*B+4*D-E)*k*k+(3*B-A-3*D+E)*k*k*k)}))}return o};

  // ================= clothes: court robes in three layers, every hem a wave, and a celestial ribbon that drifts as if under water
  {
    const{sew,BODICE,lag,beat,clamp,at,one,poly,disc,cape,flare,twinkle,cuff}=W0.sewing;
    const kind=k=>typeof k==='string'&&k.startsWith('ryugu-')?k.slice(6):null;
    const top=sew(BODICE,(x,y,s)=>{
      if(y===6)return x%2?'#ffffff':GD[2]; // the pearl belt
      if(y===5)return GD[clamp(s,1,2)];
      const e=8-(y>>1);if(y===0)return PE[3];
      if(x===e)return GD[3];if(x===e+1)return PE[3];if(x>e+1)return CO[clamp(s+1,1,2)]; // crossed collars: gold, pearl, coral
      return(x+y*2)%6===0?TE[3]:TE[clamp(s)]});
    Object.assign(WD_C,{ryugusea:TE,ryugupearl:PE,ryugucoral:CO,ryugugold:GD});
    W0.tops.ryugurobe=top.rows;
    W0.outfits.seaprincess={top:'ryugurobe',topC:'ryugusea',c:top.c,legs:'ryugupearl',upper:'ryugucoral',shoe:'ryugugold',skirt:'ryugusea',sleeve:5,ryuguset:'seaprincess',collar:'ryugu-seaprincess',tail:'ryugu-seaprincess',wide:'ryugu-seaprincess'};
    // a ribbon through points [x,y,half width]: it turns over as it goes, pearl on one side, coral on the other
    const FRONT=['#5cc4d4','#b4f2ec','#f2fffd','#ffffff'],BACK=['#c03a5c','#f47a88','#ffb0ac','#ffd8cc'];
    const ribbon=(K,p,turns,ph)=>{const N=150,q=curve(p,N),m=new Map();
      for(let i=0;i<=N;i++){const[x,y,h]=q[i],[a,b]=q[min(N,i+1)],[c,d]=q[max(0,i-1)],l=hyp(a-c,b-d)||1,nx=-(b-d)/l,ny=(a-c)/l,z=cos(i/N*turns*PI+ph),w=max(.6,h*(.25+.75*Math.pow(abs(z),.6))),C=z>0?FRONT:BACK;
        for(let Y=floor(y-w-1);Y<=y+w+1;Y++)for(let X=floor(x-w-1);X<=x+w+1;X++){const D=hyp(X-x,Y-y),k=X+','+Y,o=m.get(k);if(D>w||o&&o[3]<=D)continue; // each dot belongs to the nearest place on the ribbon
          const u=((X-x)*nx+(Y-y)*ny)/w*(ny>.05||abs(ny)<=.05&&nx<0?1:-1);m.set(k,[X,max(-13,Y),C[abs(z)<.42?1:u<-.45?3:u>.5?0:2],D])}}
      K.part([...m.values()],1)};
    const collar=W0.collar;W0.collar=(K,W)=>{if(kind(W.collar)!=='seaprincess')return collar(K,W);
      const ph=beat(K.P),s=round(lag(K.P)*.35);
      // a broad sash in front, with a pearl on each end
      at(K,['cC','cC','cC','gG','cC','cC','gG','.w'],{c:CO[1],C:CO[2],g:GD[1],G:GD[3],w:'#ffffff'},18-(s>1?1:0),27,1);
      at(K,['.wWwWwWw.','..W.w.W..'],{w:'#ffffff',W:PK},11,18);
      // the great pearl on the breast, held in gold; it glows
      at(K,['.ggg.','gWWag','gWaAg','gaAbg','.ggg.'],{g:GD[2],W:'#ffffff',a:ph%2?'#ffffff':GLOW,A:ph%2?GLOW:AQ[2],b:AQ[1]},15,20,1);
      // each shoulder is a breaking wave, edged with gold
      at(K,['...WWW......','.WWaaaWW....','WW.bbbaaW...','W...cbbbaW..','....ccbbbaW.','.WWcccbWbbaW','WacccbWaWbba','.gGgGgGgGgG.','..w..w..w...'],{W:'#ffffff',a:AQ[2],b:AQ[1],c:TE[2],g:GD[1],G:GD[3],w:'#ffffff'},2,14,1);
      at(K,['..WWW.','.WaaWW','Waab.W','aabc..','gGgGg.'],{W:'#ffffff',a:AQ[2],b:AQ[1],c:TE[2],g:GD[1],G:GD[3]},20,16,1)};
    const tail=W0.tail;W0.tail=(K0,W)=>{if(kind(W.tail)!=='seaprincess')return tail(K0,W);
      const low=max(K0.P.near[1],K0.P.far[1])<0?99:37,K={...K0,part:(px,sep)=>K0.part(px.filter(q=>q[1]<=low),sep)},{P,bx,by}=K,l=lag(P),ph=beat(P),w=i=>sin((ph+i)*PI/2);
      // the ribbon: from the near arm, up behind the back, high over the head and down to the far hand; both ends drift
      const b=max(0,l);
      ribbon(K,[[13+bx,30+by*.8,1.4],[3+bx-l*.3,33+by*.6,2],[-7+bx*.6-l*.5,30+by*.5-b*.5+w(0),2.2],[-13+bx*.3-l*.2,23-b*.6+by*.4+w(1),1.8],[-14.6+bx*.2,16-b*.5+by*.4+w(2),.6]],2.2,.3+w(0)*.25);
      ribbon(K,[[22+bx,29+by*.8,1.4],[29+bx,32+by*.6,2],[34+bx*.7,28+by*.5+w(2),2],[36+bx*.5,21+by*.5+w(3),1.6],[40+bx*.4,17+by*.4+w(0),.6]],2,.4+w(1)*.2);
      const hi=by<-2?.35:.8; // it stays inside the picture when you jump
      ribbon(K,[[8+bx,28+by,1.5],[-1+bx-l*.5,24+by*.9+w(1)*.5,2.3],[-7+bx-l*.6,14+by*.8,2.7],[-6.4+bx-l*.6,3+by*.7+w(2)*.6,2.9],[1+bx-l*.5,-7.4+by*hi+w(0)*.7,3],[12+bx-l*.4,-10.4+by*hi+w(1)*.6,3],[22+bx-l*.2,-7+by*hi+w(2)*.8,2.9],[29+bx,0+by*hi,2.7],[30+bx+w(1)*.5,8+by*.8,2.5],[34+bx+w(2)*.5,15+by*.9,2.3],[32+bx,22+by*.9,2],[24+bx,26+by,1.2]],4,PI*.85+w(0)*.2);
      // the train of the robe: turquoise deepening upward, rows of waves, coral where it falls open, foam at the hem
      const e=u=>.86+.12*abs(sin(u*9+1.2));
      cape(K,18,15,(u,v,s,x,y,d)=>{const h=e(u);if(v>h-.055)return'#ffffff';if(v>h-.12)return AQ[2];if(d<1)return GD[3];if(u>.78-v*.12)return CO[clamp(s,1,2)];
        const n=md(floor(y/3),2)*4,k=md(x+n,8),j=md(y,3),arc=j===0?k===3||k===4:j===1?k===1||k===2||k===5||k===6:k===0||k===7; // waves, as on old cloth
        const c=v>.58?AQ:TE,t=clamp(v>.58?s-1:s,0,2);return arc&&v>.18?c[min(3,t+1)]:c[t]},(u,v)=>v<e(u));
      for(const[x,y,g]of[[[-11,8,1],[34,-6,0],[-2,-11,0]],[[-12,3,0],[36,9,1],[4,-13,0]],[[-10,-3,1],[35,3,0],[37,14,0]],[[-13,12,0],[33,-3,1],[-6,-9,0]]][ph])twinkle(K,x+bx*.6,max(-12,y+by*.6),g,['#ffffff',GLOW])};
    const sleeve=W0.sleeve;W0.sleeve=(K0,W,e,h)=>{if(kind(W.wide)!=='seaprincess')return sleeve(K0,W,e,h);
      const{hx,hy}=K0,K={...K0,part:(px,sep)=>K0.part(px.filter(([x,y])=>x<16+hx||x>23+hx||y<11+hy||y>16+hy),sep)},s=lag(K.P)*.5,d=h[0]<e[0]?-1:1;
      // a great sleeve hanging from the arm; its hem is a wave, coral shows under it
      K.part(poly([[e[0]-3*d,e[1]-2],[h[0]-d,h[1]-2.4],[h[0]+.8*d-s,h[1]+6.4],[h[0]-6*d-s,h[1]+8.4],[e[0]-5.6*d-s,e[1]+6.6]],(x,y)=>{const k=y-h[1]-5+(x-h[0])*d*.34;return k>.9?CO[2]:k>-.6?AQ[1]:PE[(x-h[0])*d<-5?1:y<h[1]+1?1:2]}),1);
      cuff(K,e,h,5,[GD[1],GD[2],GD[3],'#ffffff'],2)};
    const skirt=W0.skirt;W0.skirt=(K,W)=>{if(W.ryuguset!=='seaprincess')return skirt(K,W);
      // three layers, each with a hem of foam: deep teal, turquoise, coral; pearl silk in the opening
      const ph=beat(K.P);flare(K,9,(u,v,s,x,y,j,i)=>{
        if(j===0)return GD[2];const o=md(x+(ph>1?1:0),6)<3?0:1,A=[[3,TE],[6,AQ],[9,CO]];
        if(u>.74-v*.1){if(j===9)return GD[3];return u<.8-v*.1?GD[2]:PE[j%3===2?1:clamp(s+1,2,3)]}
        for(const[y1,c]of A){const b=y1-o;if(j<b)return c[c===AQ?clamp(s,0,2):c===CO?clamp(s,1,3):clamp(s)];if(j===b)return'#ffffff'}
        return o?null:'#ffffff'},3)};
  }

  // ================= hat: a crown of branching red coral on a golden wave, a great pearl that glows in it; two small fish swim round it
  {
    const{canvas,phase}=W0,B='#ffe8dc',RC=['#b4244a','#ee4a5c','#ff7c70','#ffc6b2'];
    const hat=(more,draw)=>{const pics=[],pic=n=>pics[n]||(pics[n]=canvas(-9,-14,25,16,S=>draw(S,n)));return{...more,...pic(0),pose:P=>pic(phase(P))}}; // taller than most
    const FISH={r:['..oo..k','.ooOOkO','oOWWOOO','.ooOOO.','..o....'],l:['k..oo..','OkOOoo.','OOOWWOo','.OOOoo.','....o..']},FC=[{o:'#e8782a',O:'#ffb43c',W:'#ffffff',k:'#1c1a38'},{o:'#2f7fd8',O:'#7cd4ff',W:'#fff4b0',k:'#1c1a38'},{o:'#d8487c',O:'#ff9cc0',W:'#ffffff',k:'#1c1a38'}];
    W0.hats.coralcrown=hat({clip:3},(S,n)=>{
      // the fish go round: behind the coral while they swim left, in front while they swim right
      const fish=front=>{for(let i=0;i<2;i++){const a=(n/4+i/2)*2*PI+.5,z=sin(a);if((z>0)!==front)continue;const x=round(8+cos(a)*13),y=round(-2.6+z*2+(i?1:0));S.put(FISH[front?'r':'l'].slice(0,5),FC[i],x-3,y-2,1)}};
      const br=(p,w0,w1,sep=0)=>S.horn(p.map(([x,y],i)=>[x,y,w0+(w1-w0)*i/(p.length-1)]),RC,sep),tip=(...l)=>S.part(l.map(([x,y])=>[x,y,B]));
      fish(false);
      // a low bush of it in the middle, then two great branches at the sides, spread like antlers
      br([[9,1],[9,-4],[8.2,-8.4]],1.5,1);br([[9,-4.4],[11.6,-6.4],[11.8,-9]],1,.8);br([[8.8,-3],[5.8,-5],[5.4,-7]],1,.8);tip([8,-10],[12,-10],[5,-8]);
      br([[2.4,2],[-.8,-2.4],[-2.8,-6.4],[-1.8,-9.6]],1.7,1.1,1);br([[-1,-2.6],[-5,-4],[-6.6,-7.4]],1.2,.9);br([[-2.4,-6.6],[1,-7.6],[1.8,-9]],1.1,.8);tip([-2,-11],[-7,-8],[2,-10]);
      br([[15.6,2],[18.8,-2.4],[20.8,-6.4],[19.8,-9.6]],1.7,1.1,1);br([[19,-2.6],[22.8,-4],[24,-7]],1.2,.8);br([[20.4,-6.6],[17,-7.6],[16.2,-9]],1.1,.8);tip([20,-11],[24,-8],[16,-10]);
      // the golden band: a row of waves standing up, a line of pearls under them
      S.put([
        '..Y....Y.....Y....Y..',
        '.YyY..YyY...YyY..YyY.',
        'Yy.yYYy.yYYYy.yYYy.yY',
        'YyyyyyyyyyyyyyyyyyyyO',
        '.OwOaOwOaOwOaOwOaOwO.',
        '.oyyyyyyyyyyyyyyyyyO.'],{Y:GD[3],y:GD[2],o:GD[1],O:GD[1],w:'#ffffff',a:'#8ff0e4'},-1,0,1);
      // the great pearl in an open shell
      S.put(['..c.c.c..','.cCcCcCc.','cCcCcCcCc','CcCcCcCcC','.CcCcCcC.','..CcCcC..','...ggg...'],{c:PE[3],C:PK,g:GD[2]},5,-3,1);
      const g=n===1||n===2;S.ball(9,.6,3,3,g?['#6fd8d8','#b8fff2','#effffb','#ffffff']:['#5ab4cc','#9ceee6','#dcfff8','#ffffff'],1,(x,y,t,u,v)=>u*.5+v>.3&&t>0&&u<.4?'#ffd0e2':t);
      S.part([[8,-1,'#ffffff'],[8,0,'#ffffff'],[7,0,'#ffffff']]);
      
      fish(true);
      // bubbles rising between the branches
      for(const[x,p]of[[-7,0],[24,2],[5,3]]){const t=md(n+p,4),y=-1-t*2.4;S.part([[x,round(y),t>2?'#ffffff':GLOW]])}
    },1);
  }

  // ================= face: scales of turquoise, mint and rose on cheek and brow, a fin that opens at the temple; a light runs over them
  {
    const{canvas,phase}=W0;
    const face=(more,draw)=>{const pics=[],pic=n=>pics[n]||(pics[n]=canvas(-8,-11,19,12,S=>draw(S,n)));return{...more,...pic(0),pose:P=>pic(phase(P))}};
    W0.faces.scalecheeks=face({},(S,n)=>{
      // the fin: golden rays with a turquoise skin between them and a coral edge; its points stir
      const F=['.....p......','.....Rp.....','.p..yRp.....','.Rp.yaR....p','.yRRyaRppRRp','.yaayaaRRyp.','.ybaybayyRp.','.ybybyyaRp..','.BybyybaaRp.','..BbbyyyyyRp','...BBbbaRRp.','.....RRpp...'];
      F.forEach((r,j)=>S.put([r],{p:'#ffd2c4',R:CO[2],y:GD[2],a:AQ[2],b:AQ[1],B:TE[2]},6+(n===1&&j<3?-1:n===3&&j<3?1:0),-9+j+(n===2&&j<2?1:0)));
      // the scales: a close patch on the cheek that runs up beside the eye, and a few on the far side
      const sc=['.dl.....','dcLd.d..','LdcLd...','dLdcL...','.dLd....','..d.....'];
      S.part(sc.flatMap((r,j)=>[...r].flatMap((k,i)=>{if(k==='.')return[];const x=i-5,y=j;return[[x,y,md(x+y*2-n*3,11)<1?'#ffffff':{d:TE[2],c:'#f48cae',l:AQ[2],L:AQ[2]}[k]]]})));
      S.part([[6,1,AQ[1]],[6,2,TE[2]],[5,3,AQ[2]],[6,3,'#f48cae'],[2,-1,AQ[1]],[-1,-1,AQ[2]]]);
      // a pearl at the root of the fin
      S.put(['.g.','gWg','gaA','.g.'],{g:GD[2],W:'#ffffff',a:GLOW,A:'#ffc4d8'},6,-1,1);
      const s=[[16,4],[17,-8],[13,-10],[18,1]][n];S.part([[s[0],s[1],'#ffffff'],...(n%2?[[s[0]-1,s[1],GLOW],[s[0]+1,s[1],GLOW],[s[0],s[1]-1,GLOW],[s[0],s[1]+1,GLOW]]:[])]);
    });
  }

  // ================= back: a dragon of the sea that keeps watch behind you. Its body is water with light in it, its fins are leaves, its mane a wave
  {
    const{scan,lag,layer,along,tick,cyc,star}=W0.backTools;
    W0.backs.seadragon=K=>{const bx=Math.max(K.bx,-3),by=Math.max(K.by,0), /* it stays in the picture in the highest jumps */ l=lag(K.P),t=tick(K),T=cyc(t,4),W=(i,a)=>sin((i*1.3+T)*PI/2)*a,b=max(0,l);
      const x=(v,k=1)=>max(-7.4,v+max(bx,-1.5)*k-max(l,-1.5)*.45*(1.2-k*.5)),y=(v,k=1)=>v+by*k,SEA=['#0e3a6c','#14659a','#1f9fbe','#66dcd8','#d4fff6'];
      // from the curled tail, under your feet, out to the left and up to the head
      const N=170,p=curve([[x(33,.6),y(22,.6)+W(0,.5),.8],[x(35.4,.6),y(20,.6)+W(0,.5),1.2],[x(33.6,.6),y(16.4,.6)+W(0,.6),1.6],[x(29,.6),y(16.4,.6)+W(1,.6),2],[x(27,.7),y(21.5,.7)+W(1,.5),2.5],[x(26.6,.8),y(27.5,.7),3],[x(21,.9),y(32.4,.7),3.4],[x(11),y(34,.7),3.7],[x(1),y(33.6,.6),4.1],[x(-5.6,.7),y(30.6,.6)+W(2,.5),4.4],[x(-7.6,.6),y(24,.7)+W(3,.7),4.6],[x(-4,.7),y(17.8,.8)+W(3,.5),4.5],[x(2,.9),y(12.6,.8),4.3],[x(4.4,.9),y(6.6,.8),4],[x(2,.8),y(.6,.9),3.6],[x(-3,.8),y(-4.4,.9),3.2]],N);
      const dir=i=>{const[a,c]=p[min(N,i+2)],[d,e]=p[max(0,i-2)];return atan2(c-e,a-d)};
      // a fin like a leaf of weed: lobed, a pale rib, coral at the tip
      const leaf=(X,Y,a,n,w,c=0)=>K.part(along([X,Y],a,n,w,(u,v)=>{const q=u/n;if(q<0||q>1)return null;const e=w/2*Math.pow(sin(PI*Math.pow(q*.94+.05,.8)),.75)*(.62+.38*abs(sin(q*PI*2.6+.5)));if(abs(v)>e)return null;
        if(abs(v)<.55&&q<.86)return q<.3?AQ[3]:'#ffffff';if(q>.74||abs(v)>e-1&&q>.45)return c?CO[v<0?3:2]:v<0?'#ffd2de':'#ff9cb4';return v<0?(q<.35?SEA[2]:SEA[3]):q<.35?SEA[1]:SEA[2]}),1);
      const at=(i,a,n,w,c,side=1)=>{const q=p[i],h=dir(i)+side*PI/2;leaf(q[0]+cos(h)*(q[2]-1),q[1]+sin(h)*(q[2]-1),h/rad+a,n,w,c)};
      // the mane: water that streams back over your head and breaks into foam at its ends
      const lock=(P,w,ph)=>{const n=70,q=curve(P,n),m=new Map();for(let i=0;i<=n;i++){const[X,Y]=q[i],k=i/n,r=w*(.55+.6*sin(PI*Math.pow(k,.7)))*(k>.8?1-(k-.8)*3:1),[c,d]=q[min(n,i+1)],[e,f]=q[max(0,i-1)],g=hyp(c-e,d-f)||1,nx=-(d-f)/g,ny=(c-e)/g;
          for(const z of scan(X-r-1,Y-r-1,X+r+1,Y+r+1,(A,B)=>{const D=hyp(A-X,B-Y);if(D>r)return null;const v=((A-X)*nx+(B-Y)*ny)/r;return v<-.4||k>.86?'#ffffff':v<0?SEA[4]:md(i-T*6+ph*9,24)<4?SEA[4]:v<.25?SEA[3]:v<.6?SEA[2]:SEA[1]})){if(z[1]>-15)m.set(z[0]+','+z[1],z)}}
        K.part([...m.values()],1)};
      const hx=round(max(-14,-13+bx*.8-l*.4)),hy=round(max(-9,y(-8,.9))),up=by<-2?3:0;
      lock([[hx+12,hy+7],[hx+18,hy+12],[hx+24+W(1,1),hy+18],[hx+27,hy+26+W(2,1)]],2,1);
      lock([[hx+11,hy+4],[hx+22,hy+1+up+W(0,.8)],[hx+33-b*.4,hy+6+up+W(1,1)],[hx+43-b*.6,hy+13+W(2,1.2)],[hx+49-b*.8,hy+12+W(3,1.2)],[hx+48-b*.8,hy+8+W(3,1)]],2.1,2);
      lock([[hx+9,hy+3],[hx+18,hy-3+up+W(1,.6)],[hx+29-b*.4,hy-2+up+W(2,.9)],[hx+39-b*.6,hy+4+up+W(3,1.2)],[hx+45-b*.8,hy+3+up+W(0,1.2)],[hx+44-b*.8,hy-1+up+W(0,1)]],2.5,0);
      const seg=(a,c)=>{const m=new Map();for(let i=a;i<=c;i++){const[X,Y,r]=p[i],h=dir(i),C=cos(h),S=sin(h);
          for(const q of scan(X-r-1,Y-r-1,X+r+1,Y+r+1,(A,B)=>{const dx=A-X,dy=B-Y;if(hyp(dx,dy)>r)return null;const v=(-dx*S+dy*C)/r; // v<0: the belly, v>0: the back
              if(v<-.5)return cyc(i,7)<1.5?'#8cc4d0':v<-.84?'#b4e4e2':'#f2fffa';if(v>.72)return SEA[3];
              const z=cyc(i*1.1+v*5+sin(i*.35)*3-T*4,16);return z<1.6?SEA[4]:z<3.6?SEA[3]:v<-.1?SEA[2]:v<.36?(cyc(i+(v>.1?3:0),6)<1?SEA[3]:SEA[1]):SEA[z>11?0:1]}))m.set(q[0]+','+q[1],q)}return[...m.values()]};
      // tail fins, then the tail, the body and its fins, the neck last
      at(20,-10+W(0,8),7,6,1);at(38,14+W(1,8),8,6);at(8,20+W(0,9),6,5,1);at(54,10+W(2,6),8,6,1);
      K.part(seg(0,90),1);
      at(104,-12+W(0,7),7,6,1,-1);at(116,10+W(1,7),7,6,0,-1);
      K.part(seg(76,132),1);
      const f=p[126];leaf(f[0]-2,f[1]-1,-172+W(2,8)-l*2,8.4,7,1);leaf(f[0]-1,f[1]-3,-138+W(2,9)-l*2,11.4,8);leaf(f[0]+1,f[1]-4,-104+W(2,7)-l,9,6,1);
      K.part(seg(122,N),1);
      // the head: a long calm snout, golden antlers of coral, a fin for an ear
      const w=(q,a)=>K.part(q.map(([c,d,e])=>[hx+c,hy+d,e]),a);
      const horn=(P,d)=>K.part(layer(P.map(([a,c,e,f])=>K.limb([hx+a+d,hy+c],[hx+e+d,hy+f],2,d?['#7a1840','#a82a4c','#c83c56','#e86a6c']:CO))),1);
      horn([[8,2,10,-1],[10,-1,11,-4]],4);horn([[7,2,10,-1],[10,-1,16,-2],[16,-2,20,-4],[10,-1,9,-4],[14.6,-2,15.6,-5]],0);w([[9,-5,GD[3]],[20,-5,GD[3]],[16,-6,GD[3]],[15,-4,GD[3]]]);
      K.part(put([
        '......3333......',
        '....33344332....',
        '..33344433222...',
        '.33344kkk32221..',
        '.3344kWWk332221.',
        'n444433k3322221.',
        '44433332223w2221',
        'mm3322222mww2211',
        '.wmmmmmmmhww221.',
        '..wwwwwwwhhw2...',
        '....wwwhhh......'],{1:SEA[0],2:SEA[1],3:SEA[2],4:SEA[3],n:SEA[0],m:SEA[0],k:'#0c1c40',W:T===3?SEA[1]:'#fff2a0',w:'#ffffff',h:'#a4dcdc'},hx,hy),1);
      if(T!==3)w([[7,4,'#ff8a3a']]);
      leaf(hx+13,hy+5,-30+W(1,10),9,6,1);leaf(hx+13,hy+7,16+W(1,10),7,5);
      // whiskers of light and a pearl on its brow
      w([[2,10,'#ffffff'],[1,11,GLOW],[1,12,GLOW],[2,13+(T%2),GLOW]]);w([[5,0,'#ffffff'],[6,0,GLOW],[5,1,GLOW],[6,1,'#ffc4d8']],1);
      [[-14,12],[37,8],[-12,36],[24,-12]].forEach(([a,c],i)=>{const on=cyc(i+t,4);if(on<2)K.part(star(max(-14,a+bx*.5),max(-12,min(37,c+by*.6)),GLOW,0))})};
  }

  // ================= weapon: a trident with the tide winding up its shaft. Its slash is a wave that breaks
  {
    const{plot,beat,at,star,inside,cyc}=W0.armTools;
    const aim=(K,len,r)=>{const low=38.5-r-K.hand[1];if(len*K.uy<=low)return K;const uy=max(-1,low/len);return{...K,uy,ux:Math.sqrt(1-uy*uy)*(K.ux<0?-1:1)}}; // a wide end points a little higher near the ground
    HERO_ARMS.tidespear={sweep:(k,t,x,y)=>{const f=.2+.16*abs(sin(t*15)),g=f+.1; // a scalloped edge of foam, then the wave: light, turquoise, deep, with streaks that follow it
        if(k<f)return cyc(x*3+y*5,11)===0?'#a2f0e6':'#ffffff';if(k<g)return'#b8fff2';if(k>.92&&cyc(x+y,3)===0)return'#ffffff';
        const z=k+.05*sin(t*22);return z<.48?'#54d6dc':z<.54?'#d4fff6':z<.76?'#1f9fbe':z<.81?'#7ce8e0':'#14609a'},
      draw(K0){const K=aim(K0,17,6.4),n=beat(K,4);
      plot((t,d)=>{const a=abs(d);
        // the water: one strand that goes round and round, before the shaft and behind it; foam where it turns
        const p=t*.7-n*PI/2,sw=t>8.4||t<-8?0:3*min(1,(t+8)/3),e=d-sin(p)*sw,front=cos(p)>0;
        if(sw&&abs(e)<=1.2&&(front||a>1.3))return[front?3:0,abs(cos(p))<.3?'#ffffff':e<-.4?'#a8f6ec':front?'#3cbfd4':'#1f86b0'];
        // a long blade in the middle, blue as deep water, a line of light down it
        if(t>=12.6&&t<=22.6){const w=t<15.4?1+(t-12.6)*.5:(22.8-t)*.33;if(a<=w)return[2,abs(d)<.5&&t<20?'#ffffff':d<0?'#8ff0e4':t>19?'#3cbfd4':'#1a86ae']}
        // two golden prongs that curl like waves, their tips turquoise
        if(t>=9.6&&t<=21.4){const c=t<14?1.4+Math.pow((t-9.6)/4.4,.7)*4.4:5.8-Math.pow((t-14)/7.4,2)*1.3,w=t<14?1.25:(21.4-t)*.15+.45,z=a-c;if(abs(z)<=w)return[2,t>18?(d<0?'#ffffff':'#8ff0e4'):(d<0?z>-.2:z<.2)?GD[3]:d<0?GD[2]:GD[1]];
          if(t<12.4&&t>=10&&a<c)return[1,d<0?GD[2]:GD[1]]}
        // the pearl
        const r=hyp(t-10.8,d);if(r<=2.6)return[4,r<1.2&&d<.2?'#ffffff':d<-.6?'#eafffb':d<1.1?GLOW:'#ffb4cc'];
        // the shaft
        if(t>=-10.5&&t<10&&a<=(t<-8.6?1.7-abs(t+9.6)*.5:1.1)){if(t<-8.6)return[1,d<0?CO[3]:CO[1]];if(abs(t-5)<.8||abs(t+4.4)<.8)return[1,d<0?GD[3]:GD[2]];return[1,d<-.3?TE[2]:d<.6?TE[1]:TE[0]]}
      },5)(K);
      // coral tassels under the head, and drops of spray
      const[c,e]=at(K,8,1.6);K.part(inside([[c,e,CO[2]],[c,e+1,CO[2]],[c+(n%2),e+2,CO[2]],[c+(n%2),e+3,CO[1]],[c,e+4,'#ffffff']]),1);
      const s=[[22,-3.4],[19,8.6],[12,-8.4],[5,6]];for(const i of[n,(n+2)%4]){const[x,y]=at(K,...s[i]);K.part(inside(i===n?star(x,y,GLOW):[[x,y,'#ffffff'],[x,y+1,AQ[1]]]))}
    }};
    if(!HERO_WEAPONS.includes('tidespear'))HERO_WEAPONS.push('tidespear');
  }
})();
