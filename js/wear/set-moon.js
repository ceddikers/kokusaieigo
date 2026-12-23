'use strict';
// Moon palace (the fourth collection, 12/23), the Tale of Princess Kaguya: kaguya, mooncrown, moonmark, fullmoon, crescentstaff.
// One plan of colours for all of it: midnight indigo, silver white, pale gold, a touch of plum and of young bamboo, and moonlight for the glow.
// Built with the tools of js/wear/outfits4.js, hats3.js, backs3.js and weapons2.js.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,max,min,sin,cos,abs,hypot:hyp,PI,sqrt,pow}=Math,rad=PI/180,md=(a,b)=>(a%b+b)%b;
  const IN=['#14173f','#242a68','#3f4a9e','#8090dc'],SI=['#8c94c4','#bcc6e8','#e8eefc','#ffffff'],GO=['#8a662c','#c9a24e','#f2d888','#fff8d4'],PL=['#6c2456','#a83e7c','#e480b4','#ffcae2'],BA=['#1f5c48','#3c9668','#84d494','#dcfac0'],
    MOON=['#a9aede','#ccd3f2','#eeecee','#fff9e2','#ffffff'],LIGHT=['#ffffff','#fff4c0','#c8dcff'];
  // a smooth curve through points: n places along it, each with every value blended
  const curve=(p,n)=>{const N=p.length-1,o=[];for(let i=0;i<=n;i++){const t=i/n*N,a=min(N-1,floor(t)),k=t-a;o.push(p[0].map((_,j)=>{const A=p[max(0,a-1)][j],B=p[a][j],D=p[a+1][j],E=p[min(N,a+2)][j];return .5*(2*B+(D-A)*k+(2*A-5*B+4*D-E)*k*k+(3*B-A-3*D+E)*k*k*k)}))}return o};

  // ================= the robes: silver at the shoulder, night at the hem, five more silks under them =================
  {
    const{sew,BODICE,cape,lag,beat,clamp,at,one,poly,line,hem,twinkle}=W0.sewing;
    const kind=k=>typeof k==='string'&&k.startsWith('moon-')?k.slice(5):null;
    // from moonlight down to midnight
    const NG=[SI,['#8c98d6','#b4c0ee','#dae2fc','#f8faff'],['#5564b8','#7384da','#9db0f4','#ccd8ff'],['#303a8c','#4350ae','#5e6ed0','#94a6f0'],['#181c50','#262c70','#38429a','#6474cc']];
    const night=(v,s,x,y)=>NG[clamp(floor(v*5+((x+y)%2?.18:-.18)),0,4)][clamp(s)];
    const UNDER=[PL[1],PL[2],GO[2],BA[2],'#ffffff'],SHADE=[PL[0],PL[1],GO[1],BA[1],SI[1]]; // the silks under the robe, from the outside in
    const top=sew(BODICE,(x,y,s)=>{
      if(y===6)return x%4===1?GO[3]:x%4===3?GO[1]:PL[1];
      const e={'3,2':1,'4,3':1,'3,4':1}[x+','+y];if(e)return GO[2]; // a gold crescent on the shoulder
      return SI[clamp(s,1,3)]});
    Object.assign(WD_C,{moonsilver:SI,moonnight:IN,moonplum:PL});
    W0.tops.moonrobe=top.rows;
    W0.outfits.kaguya={top:'moonrobe',topC:'moonsilver',c:top.c,legs:'moonplum',upper:'moonplum',shoe:'moonnight',skirt:'moonnight',sleeve:5.2,moonset:'kaguya',collar:'moon-kaguya',tail:'moon-kaguya',wide:'moon-kaguya'};

    const COLLAR={kaguya(K){const ph=beat(K.P);
      at(K,['.bgypPwwP.','bgypPwwwPp','.bgypPwPp.','..bgypPp..','...bgyp...','....bgy...'],{b:PL[1],g:GO[2],y:BA[2],p:PL[2],P:PL[3],w:'#ffffff'},11,18,1);
      // a moon stone on the sash, two long cords with tassels
      const s=round(lag(K.P)*.3);
      K.part([...line([16,27],[15-s,34],GO[2]),].map(([x,y,c],i,a)=>[x+K.bx,y+K.by,i===a.length-1?'#ffffff':c]));
      at(K,['.yY.','yWWY','yWwY','.yy.'],{y:GO[1],Y:GO[3],W:'#ffffff',w:ph%2?'#fff4c0':'#c8dcff'},15,25,1)}};
    const collar=W0.collar;W0.collar=(K,W)=>{const k=kind(W.collar);if(k&&COLLAR[k])COLLAR[k](K,W);else collar(K,W)};

    // a thin band of silk along a curve: it turns over as it flows, so its bright and its coloured side show in turn
    const SILK=[['#a4c0f4','#d4e6ff','#ffffff'],['#b0b8f0','#dee2ff','#ffffff'],['#ccaee8','#efdcfa','#ffffff'],['#eab4d4','#ffe0ee','#ffffff'],['#eed8a4','#fff6d8','#ffffff']];
    const mantle=(K,p,n,w,ph,from=0,side=1)=>{const q=curve(p,n),m=new Map();
      q.forEach(([x,y],i)=>{const a=q[max(0,i-1)],b=q[min(n,i+1)],d=hyp(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/d*side,ny=-(b[0]-a[0])/d*side,t=i/n,tw=sin(t*13+.6+ph*PI/6),W=max(1.1,w*(.2+.8*pow(abs(tw),.7))),c=SILK[md(floor(t*6+from),5)];
        for(let v=-W/2;v<=W/2;v+=.4){const k=v/W,X=round(x+nx*v),Y=round(y+ny*v);m.set(X+','+Y,[X,Y,tw>0?(k>-.05?c[2]:c[1]):k>.2?c[1]:c[0]])}});
      K.part([...m.values()],1);return q};
    const plume=(K,x,y,a,len,w,c)=>{const C=cos(a*rad),D=sin(a*rad),o=[];for(let j=-len;j<=len;j++)for(let i=-len;i<=len;i++){const t=i*C+j*D,d=-i*D+j*C;if(t<0||t>len)continue;const h=w*pow(sin(PI*min(1,t/len*.9+.1)),.7);if(abs(d)<=h&&!(t>len*.45&&abs(d)>h*.4&&round(t)%3===0))o.push([round(x)+i,round(y)+j,abs(d)<.5?c[2]:d*(C<0?1:-1)>0?c[1]:c[0]])}K.part(o,1)};
    const TAIL={kaguya(K){const{P,bx,by}=K,l=lag(P),ph=beat(P),w=i=>sin(ph*PI/2+i*1.3)*1.1,B=.6*by,X=.7*bx,q=max(0,l);
      // the mantle of feathers rises round the head like a ring round the moon and flies off in front, light as breath
      const Z=(x,y,k)=>[max(-12.6,x+X-l*k),max(-12.4,y)];
      const b=mantle(K,[[14+bx,25+by],[4+bx-l*.3,26.5+by+w(1)*.6],Z(-7,22+B+w(2),.5),Z(-13,12+B+w(3),.3),Z(-10,0+B*.9+w(4)*.7,.2),Z(0,-7.4+B*.7+w(5)*.6,.1),Z(11,-8+B*.6+w(6)*.5,.1),Z(21,-3.4+B*.6+w(7)*.6,.1),Z(28,-3+B*.5+w(8)*.6,.1),Z(32,-9+B*.3+w(9)*.5,.1)],170,4.6,ph,0,-1);
      for(const[d,n]of[[-34,7],[30,6.6],[-2,9]])plume(K,b[168][0],max(-6,b[168][1]),-60+d+w(3)*6,n,1.8,SILK[0]);
      // the great robe over it all: moonlight on the shoulders, midnight below, a young moon, and the edges of five silks along the hem
      const e=u=>.93+.07*abs(sin(u*9)),pt=cape(K,18.4,18.5,(u,v,s,x,y,d)=>{const k=(e(u)-v)*17;if(d<.7&&v<.8)return GO[2];
        if(k<4.2){const f=s<2;return k<1?(f?SI[1]:'#ffffff'):k<2?(f?BA[1]:BA[2]):k<3?(f?PL[2]:PL[3]):f?PL[0]:PL[1]}
        return v>.34&&(x*7+y*5+ph*4+99)%41===0?'#ffffff':night(v*2.1-.1,s,x,y)},(u,v)=>v<e(u));
      {const[x,y]=pt(.33,.56);K.part(put(['.YY.','YY..','Yy..','Yyy.','.yYY'],{y:GO[2],Y:GO[3]},x-1,y-3))}
      // feathers that have come loose
      for(const[i,x,y]of[[0,-5,7],[1,28,20]]){const f=[[0,0],[1,1],[1,3],[0,2]][(ph+i*2)%4];at(K,(ph+i)%2?['..wW','.wWc','wWc.','c...']:['wW..','cWWw','.ccW'],{w:'#ffffff',W:'#eaf0ff',c:'#a4b4ee'},max(-13,x+f[0]-l*.3)-bx*.3,y+f[1],1)}
      for(const[x,y,g]of[[[-14,12,1],[24,0,0],[2,-2,0]],[[-15,20,0],[26,30,1],[-6,2,0]],[[-5,10,1],[28,24,0],[8,-4,0]],[[-14,3,0],[25,22,1],[-3,16,0]]][ph])twinkle(K,x+round(X),y+round(B),g,LIGHT)}};
    const tail=W0.tail;W0.tail=(K,W)=>{const k=kind(W.tail);if(!k)return tail(K,W);const low=max(K.P.near[1],K.P.far[1])<0?99:37;TAIL[k]({...K,part:(px,sep)=>K.part(px.filter(q=>q[1]<=low),sep)},W)};

    const SLEEVE={kaguya(K,W,e,h){const s=lag(K.P)*.5,d=h[0]<e[0]?-1:1; // a great sleeve of moonlight; the edges of the other silks show at its end
      K.part(poly([[e[0]-3.4*d,e[1]-2],[h[0]-d,h[1]-2.6],[h[0]+.8*d-s*.7,h[1]+6],[h[0]-5.4*d-s,h[1]+9.4],[e[0]-6*d-s*.8,e[1]+6]],(x,y)=>{
        const u=(x-h[0])*d,k=y-h[1]-3.4+u*.4;if(k>4)return null;
        if(k>0)return u<-6?SHADE[[0,1,2,4][min(3,floor(k))]]:UNDER[[0,1,2,4][min(3,floor(k))]];
        const m=round(u)+4,j=round(y-h[1])-1;if((m===0&&(j===-2||j===1))||(m===-1&&(j===-1||j===0)))return GO[1];
        return SI[k>-1.2?1:u<-5?1:u<-2||(x+y)%2&&u<0?2:3]}),1)}};
    const sleeve=W0.sleeve;W0.sleeve=(K,W,e,h)=>{const k=kind(W.wide);if(!k)return sleeve(K,W,e,h);const{hx,hy}=K,low=max(K.P.near[1],K.P.far[1])<0?99:36;
      SLEEVE[k]({...K,part:(px,sep)=>K.part(px.filter(([x,y])=>y<=low&&(x<16+hx||x>23+hx||y<11+hy||y>16+hy)),sep)},W,e,h)}; // never over the face

    const SKIRT={kaguya(K){const{P,bx,by}=K,l=lag(P),ph=beat(P),up=max(P.near[1],P.far[1])<0,n=up?10:max(6,9-by),o=[];
      // the night robe, open in front: there and at the hem the edges of the other silks show, one inside the other
      for(let j=0;j<=n;j++){const v=j/n,[a,b]=hem(K,n,j,1.5),x0=round(a-pow(v,1.4)*(5.5+max(0,l)*.8)*(up?.6:1)),x1=round(b+4.4*v);
        for(let x=x0;x<=x1;x++){const e=min(n-j,(x1-x)/(.5+v*.7)),f=md((x-x0)/(x1-x0||1)*2.2+v*.5,1),s=f<.3?2:f<.8?1:0,fold=md(x*2+j,9)<3;
          o.push([x,27+by+j,e<1?(fold?SI[1]:'#ffffff'):e<2?(fold?BA[1]:BA[2]):e<3?(fold?PL[2]:PL[3]):e<4?(fold?PL[0]:PL[1]):e<4.7&&j<n-3?GO[2]:v>.3&&(x*5+j*8+ph*3+99)%23===0?'#ffffff':night(.3+v*1.3,s,x,j)])}}
      K.part(o,1)}};
    const skirt=W0.skirt;W0.skirt=(K,W)=>W.moonset?SKIRT[W.moonset](K,W):skirt(K,W);
  }

  // ================= the crown =================
  W0.hats.mooncrown=W0.hat({},(S,n)=>{
    const sw=[0,.8,0,-.8][n],bob=[0,-1,-1,0][n],lit=n===1||n===2;
    // thin pins stand out behind, each with a star of gold and a pearl drop
    for(const[x0,y0,x1,y1]of[[3,2,-1.6,-2.6],[16,2,21,-3.4]]){S.horn([[x0,y0,.5],[(x0+x1)/2-.4,(y0+y1)/2-.6,.5],[x1,y1,.5]],[GO[1],GO[1],GO[2],GO[3]],1);S.put(['.y.','yWy','.y.'],{y:GO[2],W:'#ffffff'},round(x1)-1,round(y1)-1,1)}
    // two chains of beads: over the hair at the near temple, and past the far cheek
    for(const[x,len,k]of[[4,9,1],[19,8,.8]]){const p=[];for(let j=0;j<=len;j++)p.push([x+sw*k*j/len*1.6,5+j,j%3===2?PL[2]:j%3?GO[2]:'#ffffff']);S.part(p,1);S.put(['.y.','yWy','.p.'],{y:GO[2],W:'#ffffff',p:PL[2]},round(x+sw*k*1.7)-1,5+len,1)}
    // the slim band with its low points of gold lace
    const by=x=>3+1.6*sqrt(max(0,1-((x-9.5)/9.2)**2));
    S.part(Array.from({length:18},(_,x)=>x+1).flatMap(x=>[...(md(x,4)===3?[[x,by(x)-1,GO[3]]]:[]),[x,by(x),x<12?GO[3]:GO[2]],[x,by(x)+1,md(x,4)===3?PL[2]:GO[1]]]),1);
    // the crescent, tipped like the young moon, with a pearl of light floating in its arm
    const cx=10.4,cy=-3.2,o=[];for(let y=-10;y<=4;y++)for(let x=2;x<=20;x++){const r=hyp(x-cx,y-cy),q=hyp(x-cx-2.3,y-cy+2.7);if(r>6.6||q<5.4)continue;const e=6.6-r;o.push([x,y,e<.9?(x+y<cx+cy+2?'#e0b850':'#a87830'):q<6.2?'#fff8d4':x+y<cx+cy-2?'#ffeaa0':x+y<cx+cy+5?'#f6d070':'#d8a848'])}S.part(o,1);
    S.ball(cx+2,-5+bob*.8,2,2,['#9fb4f0','#d8e6ff','#ffffff'],1);
    S.put(['.y.','yPy','.y.'],{y:GO[3],P:lit?'#ffffff':PL[2]},9,2,1);
    const s=[[22,-3],[1,-9],[23,-8],[-3,-1]][n];S.part([[s[0],s[1],'#ffffff'],[s[0]-1,s[1],LIGHT[1]],[s[0]+1,s[1],LIGHT[1]],[s[0],s[1]-1,LIGHT[1]],[s[0],s[1]+1,LIGHT[1]]]);
  },1);

  // ================= the mark on the brow =================
  {
    const{canvas,phase}=W0,pics=[],draw=(S,n)=>{const g=['#fff0a8','#ffffff','#ffffff','#fff0a8'][n],b=['#6a86f4','#86a4ff','#a8c4ff','#86a4ff'][n];
      S.part([[2,-1,g],[3,-1,g],[2,0,'#ffe9a0'],[3,0,'#ffe9a0']]); // a drop of moonlight on the brow
      const m=['#dfe9ff','#ffffff','#ffffff','#ffffff'][n];S.part([[-1,1,m],[-2,2,m],[-2,3,m],[-1,4,m],[-1,2,'#c48cc0'],[-1,3,'#c48cc0'],[6,0,'#ffffff'],[6,1,b]]); // a silver crescent on the cheek, light at the eye
      // light runs out from the corner of the eye
      const u=[0,.6,1,.4][n];S.horn([[7.4,.8,.8],[9.6,.2-u*.4,.8],[11.4,-2-u,.6],[11.2+u*.6,-4.4-u,.4]],['#6f8cf0','#9fc0ff','#e4eeff','#ffffff'],1);
      const s=[[13,-6],[14,0],[11,5],[14,-3]][n];S.part([[s[0],s[1],'#ffffff'],[s[0]-1,s[1],LIGHT[1]],[s[0]+1,s[1],LIGHT[1]],[s[0],s[1]-1,LIGHT[1]],[s[0],s[1]+1,LIGHT[1]]])},pic=n=>pics[n]||(pics[n]=canvas(-8,-9,16,12,S=>draw(S,n)));
    W0.faces.moonmark={...pic(0),pose:P=>pic(phase(P))};
  }

  // ================= the full moon =================
  {
    const{scan,lag,tick,cyc,string,star,soft}=W0.backTools;
    // the hare that lives there, at its mortar
    const HARE=['.......hh..hh..','.......hhh.hh..','........hh.hh..','........hhhhh..','.......hhhhhhh.','......hhhhhhhh.','.hhhh..hhhhhh..','.hhhh...hhhh...','..hh...hhhhhh..','..hhhhhhhhhhhh.','..hh..hhhhhhhhh','......hhhhhhhhh','hhhhhh.hhhhhhhh','hhhhhh.hhhhhhhh','.hhhh..hhhhhhhh','.hhhh.hhhhhhhh.','hhhhhh.hhhhhh..'];
    const CL=['#4c5ab0','#8a9ae0','#c4d0fa','#f4f7ff'];
    // clouds as on an old picture scroll: long flat bands with round ends, one over the other, each with a line of gold. l: [from, to, down] of each
    const cloud=(K,x,y,l)=>K.part(scan(x-4,y-7,x+26,y+7,(X,Y)=>{let r=9,v=0;for(const[a,b,j]of l){const u=max(0,x+a+2-X,X-x-b+2),q=hyp(u,Y-y-j);if(q<r){r=q;v=Y-y-j}}if(r>2.5)return null;
      let e=0;for(const[i,j]of[[0,-1],[0,1],[-1,0],[1,0]])if(!l.some(([a,b,k])=>hyp(max(0,x+a+2-X-i,X+i-x-b+2),Y+j-y-k)<=2.5))e=j===1?2:1;return e===2?GO[1]:e?GO[2]:v<0?CL[3]:v<1?CL[2]:CL[1]}),1);
    W0.backs.fullmoon=K=>{const{bx,by}=K,l=lag(K.P),t=tick(K),T=cyc(t,4),cx=max(3.2,3.5+bx*.5-l*.3),cy=8+by*.55,R=17.6,X=round(cx),Y=round(cy);
      // pampas grass behind, bending with the wind
      const reed=(x,y,h,bend,k)=>{const at=q=>[x+bend*q*q,y-h*(1-(1-q)*(1-q)*.35-.65*(1-q))],m=new Map(),set=(X,Y,c)=>m.set(round(X)+','+round(Y),[round(X),round(Y),c]);
        for(let q=0;q<=.7;q+=.02){const[a,b]=at(q);set(a,b,q<.35?BA[1]:GO[1])}K.part([...m.values()],1);m.clear(); // the stem, then the plume: soft hairs that hang to one side
        const s=bend<0?-1:1;for(let i=0;i<=14;i++){const q=.6+i*.034,[a,b]=at(min(1.04,q)),n=3.4*sin(PI*(i+2)/18);for(let j=0;j<=n;j++)set(a+s*j*.8,b+j*.9,j<1?'#ffffff':j<n-1.2?'#fff0c8':'#e4c88c')}K.part([...m.values()],1)},
        blade=(x,y,h,bend,c)=>{const o=[];for(let q=0;q<=1;q+=.04){const X=x+bend*q*q,Y=y-h*q*(1.3-.3*q)+h*.25*q*q*q;o.push([round(X),round(Y),c[q>.6?3:2]]);if(q<.55)o.push([round(X)+1,round(Y),c[1]])}K.part(o,1)};
      // the disc
      K.part(scan(cx-R-1,cy-R-1,cx+R+1,cy+R+1,(x,y)=>{const dx=x-cx,dy=y-cy,r=hyp(dx,dy);if(r>R)return null;const lt=-dx*.5-dy*.62,h=HARE[y-Y+11];
        const e=R-r;let s=e<1.1?(lt>2?4:2):e<2.6&&lt<-2?1:lt>7?4:lt>-8?3:2;
        if(h&&h[x-X+15]==='h')return lt>5?'#a9ace0':'#9ea3da';
        const m=soft(x/4.2+7,y/4.2+3);if(m>.7&&e>2)return lt>0?'#e8e4f0':'#d4d6ee';
        for(const[a,b,q]of[[9,-10,2.6],[12,5,3],[3,13,2.4],[-3,-13,1.8]]){const z=hyp(dx-a,dy-b);if(z<q)return dx-a+dy-b<-.4?'#b9bde4':'#dcdcf0'}
        return MOON[s]}),1);
      // a ring of light, broken, that turns
      const ring=[];for(let a=0;a<360;a+=2.4){if(md(a+T*15,60)>34)continue;const x=round(cx+cos(a*rad)*(R+2.6)),y=round(cy+sin(a*rad)*(R+2.6));ring.push([x,y,md(a+T*15,60)<10?'#ffffff':'#fff0b8'])}K.part(ring.filter(q=>q[0]>-17&&q[1]>-15));
      const g=36+min(0,by),sw=[0,1,0,-1][T];
      // clouds drift across it
      const d=[0,1,2,1][T];
      const q=max(-12.4,-14+bx*.5-l*.4);
      cloud(K,round(q)+d,round(22+by*.6),[[2,13,-3],[0,20,0],[5,16,3]]);
      cloud(K,round(17+bx*.5-l*.3)-d,round(12+by*.6),[[3,11,-3],[-1,14,0]]);
      cloud(K,round(20+bx*.5-l*.3)+d,max(-8,round(-5+by*.55)),[[3,10,-3],[0,13,0]]);
      const G=x=>x+max(-1,bx*.6);
      blade(G(-5),g,13,-7-l*.3+sw,BA);reed(G(-4),g,30,-7-l*.3+sw,0);reed(G(-2),g,20,-8-l*.4-sw,1);blade(G(-3),g,12,6-l*.2,BA);blade(G(-4),g,9,-7,BA);
      blade(G(28),g,11,5-l*.2-sw,BA);reed(G(27),g,28,6-l*.4+sw,1);blade(G(27),g,12,-5,BA);
      const s=[[-14,-6],[26,2],[-15,14],[27,-9]][T];K.part(star(s[0]+bx*.4,max(-12,s[1]+by*.5),LIGHT[1],1));
    };
  }

  // ================= the staff =================
  {
    const{plot,beat,at,star,inside,cyc}=W0.armTools;
    const aim=(K,len,r)=>{const low=38.5-r-K.hand[1];if(len*K.uy<=low)return K;const uy=max(-1,low/len);return{...K,uy,ux:sqrt(1-uy*uy)*(K.ux<0?-1:1)}};
    HERO_ARMS.crescentstaff={sweep:(k,t,x,y)=>cyc(x*7+y*13,19)===0?'#ffffff':k<.2?'#ffffff':k<.42?'#fff4c0':k<.66?'#cfe0ff':k<.86?'#8aa4f4':'#4a58b8',draw(K0){const A0=aim(K0,17,8.4),over=max(0,A0.hand[0]+A0.ux*17+8.4-51.5)/max(.3,A0.ux),K={...A0,hand:[A0.hand[0]-A0.ux*over,A0.hand[1]-A0.uy*over]},n=beat(K,4);
      plot((t,d)=>{const a=abs(d),r=hyp(t-16.4,d),q=hyp(t-19.4,d+1.3);
        if(r<=8.4&&q>=6.5){const e=8.4-r;return[1,e<1?(d<0?'#ffffff':'#9fb2ee'):q<7.4?'#ffffff':cyc(floor(Math.atan2(d,t-16.4)*3)+n,7)===0?'#ffffff':d<-1?'#f0f4ff':d<3?'#d0dafa':'#aebcf0']}
        const o=hyp(t-19.6,d+.9);if(o<=2.5)return[2,o<1?'#ffffff':(t-19.6)*K.uy+(d+.9)*K.ux<.4?'#fff8d4':'#ffd98a'];
        // the gold cup under the blade, the lacquered rod with its bands
        if(t>=5.4&&t<8.6&&a<=1.2+(t-5.4)*.62)return[2,d<-.6?GO[3]:d<.8?GO[2]:GO[1]];
        if(t>=4&&t<5.4&&a<=2)return[2,d<0?PL[2]:PL[1]];
        if(t>=-11&&t<5&&a<=(t<-9?1.7:1.1)){if(t<-9||t>-4.8&&t<-3.6||t>2.6)return[0,d<0?GO[3]:GO[1]];return[0,d<-.4?'#ffffff':d<.5?SI[1]:SI[0]]}
      },4)(K);
      // a ribbon and a string of beads hang straight down from the cup
      const[x,y]=at(K,5,1.6),w=[0,1,0,-1][n],o=[];for(let j=1;j<=7;j++)o.push([x+round(w*j/7),y+j,j%3===1?'#ffffff':j===7?PL[1]:j===6?PL[2]:GO[2]]);K.part(inside(o),1);
      const s=[[27,-5],[22,9],[12,-9],[25,5]];for(const i of[n,(n+2)%4]){const[a,b]=at(K,...s[i]);K.part(inside(i===n?star(a,b,LIGHT[1],1):[[a,b,LIGHT[2]]]))}
    }};
    if(!HERO_WEAPONS.includes('crescentstaff'))HERO_WEAPONS.push('crescentstaff');
  }
})();
