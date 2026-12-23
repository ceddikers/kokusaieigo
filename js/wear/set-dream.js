'use strict';
// Dreamland (the fourth collection, 12/23): clothes. dreampajama, sleepysheep, dreamymask, moonpillow, dreamwand.
// A lavender and periwinkle night, cream wool, peach pink, and butter-yellow starlight in every piece. Built like outfits5.js, hats4.js and so on.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,max,min,sin,cos,abs,PI,hypot:hyp}=Math,rad=PI/180;
  const PJ=['#40429a','#6a70cc','#969eee','#ccd4ff'],LV=['#5c3f98','#946fd0','#c2a2f2','#ecdcff'],CR=['#c08e94','#eed0c4','#fff2e0','#ffffff'],PK=['#c05a80','#f088a2','#ffb8b8','#ffe2d8'],
    ST=['#d07c24','#ffbe3c','#ffe27a','#fffad0'],WO=['#9a90cc','#ccc6ee','#f4eefc','#ffffff'],INK='#3a2a62';
  // a fat little star, five wide
  const STAR=['..a..','.aba.','abbbc','.bbc.','.b.c.'],SC={a:ST[3],b:ST[2],c:ST[1]};

  // the pyjama cloth: small stars, evenly strewn
  const cloth=(x,y,s,far=0)=>{const k=((round(x)+4*round(y))%17+17)%17;return k===0?ST[3]:k===1||k===16||k===4||k===13?ST[far?0:1]:PJ[s]};
  // ================= starry pyjamas =================
  {
    const{sew,BOX,lag,beat,clamp,at,one,poly,disc,line,cape,flare,cuff,legs}=W0.sewing;
    const kind=k=>typeof k==='string'&&k.startsWith('dream-')?k.slice(6):null;
    const top=sew(BOX,(x,y,s)=>cloth(x+3,y,s));
    Object.assign(WD_C,{dreampj:PJ,dreamcream:CR,dreampink:PK});
    W0.tops.dreampj=top.rows;
    W0.outfits.dreampajama={top:'dreampj',topC:'dreampj',c:top.c,legs:'dreampj',upper:'dreampink',shoe:'dreamcream',skirt:'dreampj',sleeve:5.6,DREAMset:'dreampajama',collar:'dream-dreampajama',tail:'dream-dreampajama',wide:'dream-dreampajama'};

    // the big round collar with a scalloped edge, a ribbon, two star buttons
    const collar=W0.collar;W0.collar=(K,W)=>{if(!kind(W.collar))return collar(K,W);const ph=beat(K.P);
      at(K,['.WWWWWWWWW.','WwwwwwwwwwW','wwwwwwwwwww','pwwwpwwwpwp','.ppp.ppp.p.'],{W:'#ffffff',w:CR[2],p:PK[1]},10,18,1);
      at(K,['PP...PP','PpPrPpP','.pprpp.','.p.r.p.','p.....p'],{P:PK[2],p:PK[1],r:PK[0]},14,20,1);
      at(K,['Yy','yo'],{Y:ph%2?'#ffffff':ST[3],y:ST[2],o:ST[1]},17,25,1)};

    // wide trousers with stars on them, tied at the ankle, and rabbit slippers; then the loose hem of the jacket
    const RAB=[['....wp.wp.','....wp.wp.','.wwwwwwww.','wWWwwkwwkw','wwwwwwccww','ssssssssss'],['...wp.wp..','....wp.wp.','.wwwwwwww.','wWWwwkwwkw','wwwwwwccww','ssssssssss']];
    const skirt=W0.skirt;W0.skirt=(K,W)=>{if(W.DREAMset!=='dreampajama')return skirt(K,W);const{P}=K,ph=beat(P),l=lag(P);
      for(const[hip,foot,near]of legs(K)){const f=[foot[0],foot[1]+1],w=near?3.8:3.2;
        K.part(poly([[hip[0]-2.6,hip[1]-1],[hip[0]+2.6,hip[1]-1],[f[0]+w,f[1]],[f[0]-w,f[1]]],(x,y)=>{const u=x-(hip[0]+(f[0]-hip[0])*(y-hip[1])/(f[1]-hip[1]||1));return y>f[1]-1?PK[u<-1?3:2]:cloth(x-(near?P.near[0]:P.far[0]),y,(u<-1.4?3:u<1.2?2:1)-(near?0:1),!near)}),1);
        const X=round(near?7+P.near[0]:17+P.far[0]),Y=32+(near?P.near[1]:P.far[1]);
        K.part(put(RAB[l>2||ph===1?1:0],{W:'#ffffff',w:near?CR[2]:'#f6dfd4',p:PK[1],k:INK,c:PK[1],s:near?PK[1]:PK[0]},X,Y),1)}
      flare(K,4,(u,v,s,x,y,j,i)=>j===4?PK[clamp(s+1,1,3)]:cloth(i+2,j+2,s),.5)};

    // the blanket: a patchwork cape over the shoulders that trails along the floor, with a bear who came along for the ride
    const Q=[PK,CR,LV,['#d08a3c','#f8c868','#ffe6a0','#fff8dc'],['#5a86c8','#8cb8f0','#bcdcff','#e8f6ff']],patch=(a,b)=>Q[((a*2+b*3)%5+5)%5];
    const BEAR=['.bb...bb.','bpBbbbBpb','.BBbbbbb.','.BkbbkbbB','.bbwwwbbb','..bwnwbb.','.rrrrrrr.','bBBwwwbbb','.bbwwwbb.','wwb...bww'],BC={b:'#c88a5c',B:'#ecb884',p:'#ffb0b0',k:INK,w:'#ffeed8',n:INK,r:LV[2]};
    const tail=W0.tail;W0.tail=(K0,W)=>{if(!kind(W.tail))return tail(K0,W);const{P,bx,by}=K0,l=lag(P),ph=beat(P),low=max(P.near[1],P.far[1])<0?99:37,K={...K0,part:(px,sep)=>K0.part(px.filter(q=>q[1]<=low),sep)};
      if(by>=0){const o=[],x1=9+bx,x0=max(-16,-12+bx-max(0,l)*1.3),h=t=>3+t*9+sin(t*9)*.8;
        for(let x=round(x0);x<=x1;x++){const t=(x-x0)/(x1-x0);for(let y=round(37-h(t));y<=37;y++){const a=floor((x-bx+60)/5),b=floor((37-y)/3.4),c=patch(a,b),e=(x-bx+60)%5;o.push([x,y,y===37?PK[0]:y<37-h(t)+1?c[3]:floor(e)===0?c[1]:c[2]])}}K.part(o,1)}
      cape(K,18,17,(u,v,s,x,y,d)=>{if(v>.92)return PK[clamp(s,1,3)];if(d<.8)return CR[3];const a=(x-bx)*.94+(y-by)*.34+60,b=(y-by)*.94-(x-bx)*.34+60,i=floor(a/5),j=floor(b/5),c=patch(i,j);return a-i*5<1||b-j*5<1?c[1]:s<1?c[1]:(a-i*5<2&&b-j*5<2)?c[3]:c[2]});
      if(by>=0){const x=max(-15,-12+round(bx-max(0,l)*1.2)),up=ph===1?1:0;K.part(put(ph===3?BEAR.map((r,i)=>i===3?r.replace(/k/g,'B'):r):BEAR,BC,x,25-up),1);K.part([[x+4,31-up,ST[2]],[x+4,32-up,ST[1]]])}
      // folded over at the neck
      K.part(poly([[8,17.4],[13,18],[12,22],[5,23],[4.6,20]].map(([x,y])=>[x+bx,y+by]),(x,y)=>y-by<20?PK[3]:y-by<22?PK[2]:PK[1]),1)};

    // sleeves much too long: they hang down past the hand, with a pink edge
    const sleeve=W0.sleeve;W0.sleeve=(K,W,e,h)=>{if(!kind(W.wide))return sleeve(K,W,e,h);const s=lag(K.P)*.5,d=h[0]<e[0]?-1:1,{hx,hy}=K,sw=[0,.5,0,-.5][beat(K.P)];
      const part=(px,sep)=>K.part(px.filter(([x,y])=>x<16+hx||x>23+hx||y<11+hy||y>16+hy),sep);
      part(poly([[e[0]-2.6*d,e[1]-2],[h[0]+.4*d,h[1]-2.6],[h[0]+2.4*d-s+sw,h[1]+5.4],[h[0]-3.8*d-s+sw,h[1]+7],[e[0]-3.6*d-s*.6,e[1]+4]],(x,y)=>{const k=y-h[1]-3.4+(x-h[0])*d*.25;return k>.6?PK[1]:k>-.6?PK[3]:cloth(x-round(h[0]),y-round(h[1])+1,(x-h[0])*d<-2?2:3)}),1)};
  }

  // ================= the sleeping sheep =================
  {
    const{hat}=W0,Z=['zzz','..z','.z.','zzz'];
    W0.hats.sleepysheep=hat({clip:3},(S,n)=>{
      const b=[0,.4,.8,.4][n],F=['#4c3c74','#6e5a9c','#9480bc','#bcaadc'];
      // legs hang down over the hair
      for(const x of[0,5])S.part([[x,3,F[2]],[x+1,3,F[1]],[x,4,F[2]],[x+1,4,F[1]],[x,5,F[0]],[x+1,5,F[0]]],1);
      S.ball(-6,-2.4,1.8,1.7,WO,1); // tail
      // wool: a cloud of round tufts, so its edge is all bumps
      const tuft=[[-3.4,-.4,3,2.8],[-2.2,-4.4-b*.5,3.1,2.8],[2.6,-6-b,3.3,3],[7.8,-5.8-b,3.2,3],[.6,1.8,3,2.3],[5.4,2.2,3.1,2.2],[10,1.6,2.8,2.4],[2.6,-1.6,3,2.6],[7.6,-1.4,3,2.6],[3,-2,6.6,4]];
      const px=new Map();for(let y=-10;y<=5;y++)for(let x=-7;x<=14;x++){let best=9,h,k=0;tuft.forEach(([a,c,r,q],i)=>{const u=(x-a)/r,v=(y-c)/q,d=u*u+v*v;if(d<=1&&(i<9||!h)&&d<best){best=d;h=[u,v];k=i}});if(!h)continue;
        const g=-(x-3)/9*.3-(y+2)/5*.45,l=(k<9?-.5*h[0]-.8*h[1]:-.35)+g;px.set(x+','+y,[x,y,WO[l>.42?3:l>-.36?2:l>-.95?1:0]])}
      S.part([...px.values()],1);
      // the head lies on its front feet
      const y=-4+round(b*.6);
      S.part([[14,4,F[2]],[15,4,F[1]],[18,4,F[2]],[19,4,F[1]],[14,5,F[0]],[15,5,F[0]],[18,5,F[0]],[19,5,F[0]]],1);
      S.put(['PPp','pPPp','.ppP','..pp'],{P:PK[2],p:PK[1]},8,y+4,1).put(['.a.','abc','.c.'],SC,8,y+7,1); // a ribbon with a star bell
      S.put(['.FFFFFf..','FFffffff.','Fwfwfwfwe','ffwfffwfe','ppfffffpe','.fffkkfe.','..ffffe..','...eee...'],{F:F[3],f:F[2],e:F[1],k:F[0],w:'#fff6e0',p:PK[1]},11,y,1);
      S.put(['.FFf','Fppf','fpf.','ee..'],{F:F[3],f:F[2],p:PK[2],e:F[1]},7,y+1,1); // ear
      S.put(['..WW.Ww..','.WWwWWww.','WWwwWwwww','.ww.ww.w.'],{w:WO[2],W:WO[3]},11,y-2,1); // a curl of wool on the brow
      if(n)S.put(Z,{z:n===3?PJ[3]:'#ffffff'},[0,21,21,21][n],[0,-4,-6,-9][n]);
    },1);
  }

  // ================= the sleep mask =================
  {
    const{canvas,phase}=W0,face=(more,draw)=>{const pics=[],pic=n=>pics[n]||(pics[n]=canvas(-8,-9,16,12,S=>draw(S,n)));return{...more,...pic(0),pose:P=>pic(phase(P))}};
    W0.faces.dreamymask=face({hide:1},(S,n)=>{
      S.put([
        '...PPPPPPPPP.',
        'ssPLLLLLLLLLP',
        'SSPlylyllylyP',
        'ssPllyllllylP',
        '..PlllPPPllP.',
        '...PPP...PP..'],{s:LV[1],S:LV[2],P:LV[2],L:PJ[1],l:'#4a4aa4',y:ST[3]},-6,-2,1);
      S.part([[-2,4,PK[1]],[-1,4,PK[1]],[0,4,PK[2]],[5,4,PK[1]],[6,4,PK[2]]]);
      S.put(['.a.','abc','.c.'],SC,-5,-1,1);
      // the bubble at the nose grows and shrinks with each breath
      const r=[1.4,2.2,3,2.2][n];S.ball(6.6+r,4-r*.4,r,r,['#8ab4f4','#b8dcff','#e0f4ff','#ffffff'],1,(x,y,t,u,v)=>u*u+v*v>.62?(u+v<0?'#ffffff':'#8ab4f4'):u<-.1&&v<-.1?'#ffffff':'#c8e8ff');
    });
  }

  // ================= moon and pillow clouds =================
  {
    const{scan,lag,layer,tick,cyc,string,star}=W0.backTools;
    W0.backs.moonpillow=K=>{const{bx,by}=K,l=lag(K.P),t=tick(K),T=cyc(t,4),w=[0,.7,0,-.7][T],q=max(0,l)*.4,o=[max(-1.4,-1+bx*.9-q),11+by*.9+w*.6],M=['#d88430','#f8b848','#ffdc74','#fff4b4'];
      // a cloud: round pillows merged into one, pink underneath
      const cloud=(list,c)=>{const m=[];const x0=min(...list.map(a=>a[0]-a[2])),x1=max(...list.map(a=>a[0]+a[2])),y0=min(...list.map(a=>a[1]-a[3])),y1=max(...list.map(a=>a[1]+a[3]));
        K.part(scan(x0-1,y0-1,x1+1,y1+1,(x,y)=>{let b=9,h;for(const[a,d,r,s]of list){const u=(x-a)/r,v=(y-d)/s,e=u*u+v*v;if(e<=1&&e<b){b=e;h=[u,v]}}if(!h)return null;const L=-.42*h[0]-.7*h[1]-(y-(y0+y1)/2)/(y1-y0)*.9;return c[L>.5?3:L>-.12?2:L>-.62?1:0]}),1)};
      const C1=['#b07cc8','#dcb0e4','#f8e0f4','#ffffff'],C2=['#7c74c8','#a8a4ea','#d4d4ff','#f6f4ff'];
      // stars on threads
      const hang=(x,y,n,p,big)=>{const s=sin((T+p)*PI/2)*1.2-l*.5,e=[x+s,y+n-max(0,l)*.4];K.part(string([x,y],[x+s*.3,y+n*.5],e,LV[3]));K.part(put(big?STAR:['.a.','abc','.c.'],SC,round(e[0])-(big?2:1),round(e[1])),1)};
      // far side
      hang(27+bx,21+by,8,1,1);hang(31+bx,20+by,3,2,0);
      cloud([[25+bx,17+by+w*.5,4,3.6],[29+bx,15.4+by+w*.5,4.2,4],[32+bx,18+by+w*.5,3.2,2.8],[27+bx,19.6+by+w*.5,5.6,2.4]],C2);
      // the moon
      K.part(scan(o[0]-16,o[1]-16,o[0]+16,o[1]+16,(x,y)=>{const dx=x-o[0],dy=y-o[1],r=hyp(dx,dy),r2=hyp(dx-7.4,dy+2.6);if(r>14.6||r2<10.6)return null;
        const e=14.6-r;if(e<1.2&&dx+dy>2)return M[0];const L=-dx*.5-dy*.75;return e<1.3&&L>2?M[3]:L>6&&e<4?M[3]:L>-3?M[2]:M[1]}),1);
      const fx=round(o[0])-10,fy=round(o[1])+0,face=(p,c)=>K.part(p.map(([a,b])=>[fx+a,fy+b,c]));
      if(T===3)face([[1,-1],[2,-2],[3,-2],[4,-1]],INK);else face([[1,-2],[2,-1],[3,-1],[4,-2],[0,-1]],INK);
      face([[0,2],[1,2],[1,3],[0,3],[2,2]],PK[1]);face([[5,4],[6,5],[7,5],[8,4]],'#a8502c');
      face([[-2,-7],[-1,-7],[-2,-6],[6,9],[7,9],[7,10]],M[1]);
      // near clouds, and what hangs from them
      const y=26+by*.8+w,x=max(-5.6,-5.6+bx*.9-q);
      hang(x-7,y+2,5,0,0);hang(x-1,y+3,5,2,1);hang(x+6,y+3,6,3,0);
      cloud([[x-6,y-.4,4.6,4],[x-1,y-3,5.6,5],[x+5,y-1.4,5.4,4.8],[x+10,y+.6,4.6,3.6],[x+1,y+1.6,9.4,3]],C1);
      if(T%2)K.part(star(max(-12,o[0]-10),max(-9,o[1]-15),ST[2],T===1));else K.part(star(o[0]+5,o[1]+2,ST[2],0));
    };
  }

  // ================= the lullaby wand =================
  {
    const{plot,beat,at,star,line,inside,cyc}=W0.armTools;
    HERO_ARMS.dreamwand={sweep:(k,t,x,y)=>{const c=cyc(x+5*y,26);return c===0?'#ffffff':c===1||c===25||c===5||c===21?ST[2]:k<.24?'#fff6e0':k<.52?PK[2]:k<.8?LV[2]:PJ[1]},draw(K0){
      const len=K0.ux>.2?max(12.6,min(18,(43.4-K0.hand[0])/K0.ux)):18,r0=7.6,low=38.5-r0-K0.hand[1];let K=K0;if(len*K.uy>low){const uy=max(-1,low/len);K={...K,uy,ux:Math.sqrt(1-uy*uy)*(K.ux<0?-1:1)}}
      const n=beat(K,4);
      plot((t,d,x,y)=>{
        if(t>=-8&&t<len-5&&abs(d)<=1.1){return[0,cyc(t+d*.8,4)<2?(d<0?'#ffffff':CR[1]):(d<0?LV[2]:LV[1])]}
        if(hyp(t+8.6,d)<=2)return[0,d<-.4?PK[3]:d<.8?PK[2]:PK[1]];
      },1)(K);
      // two ribbons hang from the knot under the star and blow back
      const[kx,ky]=at(K,len-7.4,0),l=max(-2,min(6,K.P.cape));
      for(const[a,c,m]of[[-1,LV,10],[1.6,PK,8]]){const o=[];for(let j=0;j<=m;j++){const v=j/m,x=round(kx+a*(1+v*1.2)+sin(j*.75+n*PI/2+a)*1.2*v-l*v*1.1),y=ky+j-round(max(0,l)*v*.7);if(y<37)o.push([x,y,c[3]],[x+1,y,j%4<2?c[2]:c[1]])}K.part(inside(o),1)}
      // the star stays upright, so its sleeping face can be seen
      const[X,Y]=at(K,len,0),R=7.9,o=[];for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++){const r=hyp(x,y),a=abs(cyc(Math.atan2(y,x)/PI*180+90+36,72)-36)/36,e=R*(.66+.34*Math.pow(1-a,1.4))-r;if(e<0)continue;const L=-x*.5-y*.75;o.push([X+x,Y+y,e<1.1&&L<-1?ST[0]:L>3.4?ST[3]:L>-3?ST[2]:ST[1]])}
      K.part(o,1);
      const f=(l,c)=>K.part(l.map(([x,y])=>[X+x,Y+y,c]));f(n===1?[[-3,0],[-2,-1],[-1,0],[1,0],[2,-1],[3,0]]:[[-3,-1],[-2,0],[-1,-1],[1,-1],[2,0],[3,-1]],INK);f([[-4,1],[-3,1],[3,1],[4,1]],PK[1]);f([[0,2]],'#a8502c');
      // bow
      const[bx,by]=at(K,len-7.6,0);K.part(put(['PP.PP','PprpP','p...p'],{P:PK[3],p:PK[1],r:PK[0]},bx-2,by-1),1);
      const s=[[20,-9],[10,9],[25,5],[14,-10]];for(const i of[n,(n+2)%4]){const[x,y]=at(K,...s[i]);K.part(inside(i===n?star(x,y,ST[2]):[[x,y,ST[3]]]))}
    }};
    if(!HERO_WEAPONS.includes('dreamwand'))HERO_WEAPONS.push('dreamwand');
  }
})();
