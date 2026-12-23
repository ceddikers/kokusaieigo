'use strict';
// Four guardians (the fourth collection, 12/23): guardianarmor, vermilionhelm, tigermarks, azuredragon, guardianblade.
// Black lacquer and old gold, and four lights: azure for the east, vermilion for the south, white for the west, green for the north.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,max,min,sin,cos,PI,abs,hypot:hyp}=Math,rad=PI/180;
  const LQ=['#0e0b18','#1f1b30','#39334f','#7b7399'],OG=['#6e4414','#b07a20','#e2b248','#ffeeb0'],AZ=['#0b3f94','#1c86e4','#62ccff','#dcf9ff'],VM=['#8c1418','#e2371c','#ff8038','#ffd890'],WT=['#8390bc','#c4d0ec','#f2f6ff','#ffffff'],GN=['#063a30','#0f7a58','#38cc8c','#c0ffd8'];
  const FOUR=[AZ,VM,WT,GN]; // east, south, west, north

  // ================= the armour
  {
    const{sew,BOX,lag,beat,clamp,at,one,poly,disc,line,cape,flare,twinkle,cuff,guard,legs,soles}=W0.sewing;
    const kind=k=>typeof k==='string'&&k.startsWith('guard-')?k.slice(6):null;
    // rows of small lacquer plates laced with gold; the light runs down between them
    const top=sew(BOX,(x,y,s)=>{
      if(y===0)return OG[3];if(y===6)return OG[clamp(s,1,2)];
      if(x===8&&y<6)return['#ffffff',AZ[2],VM[2],WT[3],GN[2],'#ffffff'][y]; // a seam of the four lights
      if(x===7&&y<6)return OG[1];
      if(y%2===0)return OG[clamp(s,0,2)];return x%2?LQ[clamp(s,1,3)]:LQ[clamp(s-1,0,2)]});
    Object.assign(WD_C,{guardlacquer:LQ,guardgold:OG,guarddark:['#14101f','#292440','#443d60','#7b7399']});
    W0.tops.guardarmor=top.rows;
    W0.outfits.guardianarmor={guardset:'guardianarmor',collar:'guard-a',tail:'guard-a',wide:'guard-a',top:'guardarmor',topC:'guardlacquer',c:top.c,legs:'guarddark',upper:'guardlacquer',shoe:'guardlacquer',skirt:'guardlacquer',sleeve:5};

    const collar=W0.collar;W0.collar=(K,W)=>{if(!kind(W.collar))return collar(K,W);const{P,bx,by}=K,ph=beat(P),s=round(lag(P)*.35);
      // greaves with a gold edge and a stone at the knee
      for(const[hip,foot,near]of legs(K)){const m=[(hip[0]+foot[0])/2,(hip[1]+foot[1])/2+1];K.part(K.limb(m,[foot[0],foot[1]+1],4.6,near?LQ:[LQ[0],LQ[0],LQ[1],LQ[2]]),1);K.part([[round(m[0])-1,round(m[1]),OG[2]],[round(m[0]),round(m[1])-1,OG[3]],[round(m[0])+1,round(m[1]),OG[1]],[round(m[0]),round(m[1]),near?AZ[2]:VM[2]],[round(foot[0])+1,round(foot[1])+1,OG[2]],[round(foot[0])+1,round(foot[1]),OG[2]]])}
      soles(K,i=>i>5?OG[3]:OG[1],i=>i>4?OG[2]:OG[0]);
      // cords in the four colours, swinging from the belt, and the tiger that holds it shut
      [[9,AZ,8],[11,GN,6],[21,WT,6],[23,VM,8]].forEach(([x,c,n],i)=>{const o=[];for(let j=0;j<n;j++){const X=x-round(s*j/n+sin(j*.7+ph*1.6+i)*.4);o.push([X+bx,27+j+by,c[j>n-3?3:2]]);if(j>n-3)o.push([X-1+bx,27+j+by,c[1]])}if(max(P.near[1],P.far[1])<0||28+n+by<38)K.part(o,1)});
      at(K,['yW...Wy','WWkWkWW','kWWkWWk','WAaWaAW','kWWkWWk','.WwWwW.','..yYy..'],{w:LQ[1],W:WT[2],k:LQ[0],a:ph%2?'#ffffff':AZ[3],A:AZ[1],y:OG[2],Y:OG[3]},13,26,1);
      // the collar, high and gold, and the shoulders: three plates on each, a flame of gold on top, light running along the edges
      at(K,['yYYYYYYYy.','YkKYkKYkKy','.yyyyyyyy.'],{y:OG[1],Y:OG[3],k:LQ[1],K:LQ[2]},11,17,1);
      const run=(m,x,y)=>K.part(m.flatMap((r,j)=>[...r].flatMap((c,i)=>c==='.'?[]:[[x+i+bx,y+j+by,c==='G'?((i+j*2+ph*3)%12<2?'#ffffff':OG[i<4?3:2]):{y:OG[3],o:OG[1],d:OG[0],k:LQ[0],K:LQ[1],H:LQ[2],W:LQ[3],a:AZ[2],b:AZ[3],v:VM[2],r:VM[1]}[c]]])),1);
      run(['y..y.........','oy.oy.........','.oyyo.HHWHK..','..oyHWHHHKKk.','...HWHHKKKKkk','..GGGGGGooooo','..HWHHKKKKkkk','.HWHHKaKKkkk.','.GGGGGGoooood','.HWHKKKKKkkk.','HWHHKaKKkkk..','GGGGGGooood..','.r.v.r.v.r...'],1,11);
      run(['.....y..y','....oy.oy','.HHKoyyo.','HWHKKko..','GGGGooood','HWHKKkkk.','GGGooood.','.v.r.v...'],18,13)};

    // behind: four war flags, one for each guardian, fanned out like wings, and the long coat split in two
    const flag=(K,x,y,a,n,side,cx,cy,c,ph,k)=>{const{P,bx,by}=K,l=lag(P),A=(a-l*1.6)*rad,o=[x+bx,y+by],q=t=>[o[0]+cos(A)*t,o[1]+sin(A)*t],A0=q(n*.3),B0=q(n*.97),wv=sin(ph*PI/2+k)*1.3,C0=[max(-15,(A0[0]+B0[0])/2+cx-max(0,l)*.5),(A0[1]+B0[1])/2+cy+wv],m=new Map();
      // the cloth: a long triangle with a gold border of small flames, a white seal in its middle, and folds that travel
      for(let i=0;i<=44;i++){const v=i/44,p=[A0[0]+(B0[0]-A0[0])*v,A0[1]+(B0[1]-A0[1])*v];for(let j=0;j<=36;j++){const u=j/36,w=sin(u*6-ph*PI/2+k)*1.3*u*(1-u*.4),X=round(p[0]+(C0[0]-p[0])*u),Y=round(p[1]+(C0[1]-p[1])*u+w),e=min(v,1-v)*(1-u)*n*.67,f=sin(u*6-ph*PI/2+k-.8);
        m.set(X+','+Y,[X,Y,e<1.1||u>.9?OG[f>0?3:2]:hyp((u-.3)*13,(v-.5)*(1-u)*n*.67)<1.7?'#ffffff':c[f>.45?3:f>-.4?2:1]])}}
      K.part([...m.values()],1);K.part(line(o,q(n),t=>round(t*n)%6===0?OG[3]:OG[1]),1);const e=q(n+1.6);K.part([[0,-1,OG[3]],[-1,0,OG[2]],[0,0,'#ffffff'],[1,0,OG[1]],[0,1,OG[1]]].map(([i,j,h])=>[round(e[0])+i,round(e[1])+j,h]),1)};
    const tail=W0.tail;W0.tail=(K0,W)=>{if(!kind(W.tail))return tail(K0,W);
      const low=max(K0.P.near[1],K0.P.far[1])<0?99:37,K={...K0,part:(px,sep)=>K0.part(px.filter(q=>q[1]<=low),sep)},{P,bx,by}=K,l=lag(P),ph=beat(P);
      flag(K,19,23,-26,20,1,8,9,GN,ph,3);flag(K,18,22,-56,26,1,14,4,VM,ph,1);flag(K,10,23,-157,20,-1,-9,9,WT,ph,2);flag(K,11,22,-124,27,-1,-14,4,AZ,ph,0);
      const e=u=>.95+.05*sin(u*20);
      cape(K,18.5,17,(u,v,s,x,y,d)=>{const right=u>.56,q=right?(u-.56)/.44:u/.56,g=right?VM:AZ,z=(v*3+ph*.25)%1; // the lining glows where the coat falls open
        if(v>.93)return OG[(x+ph)%5===0?3:2];if(v>.86)return LQ[0];if(d<.7)return OG[3];
        if(!right&&q>.84-v*.16||right&&q>.8-v*.5)return z<.22?'#ffffff':g[clamp(s+1,2,3)];if(!right&&q>.76-v*.16||right&&q>.7-v*.5)return OG[2];
        return(x*3+y*5+ph*4+99)%31===0&&v>.3?OG[3]:LQ[clamp(s-(v<.3?0:0),0,2)]},(u,v)=>v<e(u)&&!(v>.4&&abs(u-.57)<(v-.4)*.11));
      for(const[x,y,i]of[[[-14,26,0],[29,29,1],[-9,-4,2]],[[-13,18,3],[30,22,0],[-4,-7,1]],[[-15,32,2],[28,9,3],[-12,6,0]],[[-13,10,1],[30,15,2],[-7,-6,3]]][ph])twinkle(K,x+bx,y+by,1,['#ffffff',FOUR[i][2]])};

    const sleeve=W0.sleeve;W0.sleeve=(K,W,e,h)=>{if(!kind(W.wide))return sleeve(K,W,e,h);const ph=beat(K.P);guard(K,e,h,6.4,LQ,.15);cuff(K,e,h,6,[OG[0],OG[1],OG[2],OG[3]],3.4);cuff(K,e,h,5,FOUR[ph],1.8)};
    const skirt=W0.skirt;W0.skirt=(K,W)=>{if(W.guardset!=='guardianarmor')return skirt(K,W);const ph=beat(K.P);
      flare(K,8,(u,v,s,x,y,j,i)=>{const q=u*4,k=floor(q),f=q-k; // four hanging plates
        if(j===0)return OG[2];if(f<.16&&k>0)return LQ[0];if(j===8)return(i+ph*3)%12<2?'#ffffff':OG[f<.5?3:2];if(j===4)return OG[clamp(s,0,1)];return LQ[clamp(s,0,3)]},2.5)};
  }

  // ================= the helm: the vermilion bird itself, wings laid back, its tail a stream of fire
  {
    const pics=[],make=n=>W0.canvas(-15,-10,26,20,S=>{
      const w=[0,1,0,-1][n],F=['#a81a14','#e8401c','#ff7e2e','#ffc65a'],H=['#e8501c','#ff9a34','#ffd86a','#fff8d0'],t=n*PI/2;
      // three plumes of fire from the back of the helm
      const plume=(p,r)=>S.horn(p.map(([x,y,k],i)=>[x+sin(t+i*1.3)*i*.35,y+cos(t+i*1.3)*i*.3,k]),r,1,(q,z)=>(floor(q*9)-n+40)%4===0&&q>.3?H[min(3,z+1)]:q>.75?H[z]:null);
      plume([[2,3,2.4],[-4,5,2.4],[-8,10,1.9],[-9,15,1.2],[-12,18,.4]],F);plume([[2,2,2.2],[-5,1,2.4],[-10,4,1.8],[-13,8,.5]],[F[1],F[2],F[3],H[3]]);
      // the far wing, then the bowl of black lacquer with its neck guard
      const feather=(x,y,a,len,wd,r,bend=0)=>{const c=cos(a*rad),d=sin(a*rad),o=[];for(let j=-len-3;j<=len+3;j++)for(let i=-len-3;i<=len+3;i++){const q=i*c+j*d,k=q/len;if(k<0||k>1)continue;const v=-i*d+j*c-bend*k*k,h=wd/2*(k<.65?.6+k*.62:Math.sqrt(max(0,1-((k-.65)/.35)**2)));if(abs(v)>h)continue;o.push([x+i,y+j,k>.82?r[3]:v*(c<0?1:-1)>h*.25?r[3]:v*(c<0?1:-1)>-h*.45?r[2]:r[1]])}S.part(o,1)};
      S.ball(9,4,9.4,8.8,LQ,1,(x,y,q)=>y>4||y===4&&(x<2)?null:y===4?OG[x<7?3:x<13?2:1]:y===3?OG[1]:q);
      S.put(['yYYYy','kKKKk','.yYYy','.kKKk','..yYy','..kKk','...yy'],{y:OG[1],Y:OG[3],k:LQ[1],K:LQ[2]},-1,4,1);
      // the near wing, laid back: long feathers of fire, short ones of gold over them
      for(const[a,l,b]of[[-176,15,-2],[-163,17,-2],[-150,17,-2],[-137,15,-1],[-124,12,-1]])feather(9,1,a+w*2.5,l,4.6,F,b);
      for(const[a,l]of[[-170,8],[-152,9],[-134,8]])feather(9.5,1,a+w*2,l,3.8,H);
      S.ball(9.6,1,2.2,2.2,OG,1).part([[9,0,'#ffffff'],[10,1,AZ[2]],[9,1,AZ[3]],[10,0,AZ[2]]]);
      // the head at the brow: a crest of three, a fierce eye, a hooked beak
      for(const[a,l]of[[-168,10],[-150,9.6],[-131,8]])feather(17,-3,a+w*4,l,2.7,[F[0],F[1],F[2],H[3]]);
      S.put([
        '..FFFFF....',
        '.FffffffF..',
        'FffkkffffyY',
        'fffkWAkfyYYy',
        'ffffkkffyYYY',
        '.rfffffyyyyY',
        '..rrrr..ooyY',
        '.........ooy'],{F:F[3],f:F[2],r:F[1],k:'#4a0810',W:'#ffffff',A:'#ffe84a',y:OG[2],Y:OG[3],o:OG[1]},11,-5,1);
    });
    W0.hats.vermilionhelm={clip:3,...(pics[0]=make(0)),pose:P=>{const n=W0.phase(P);return pics[n]||(pics[n]=make(n))}};
  }

  // ================= the marks of the white tiger: paint, three stripes, and light that streams from the eyes
  {
    const pics=[],make=n=>W0.canvas(-10,-9,18,12,S=>{
      S.put([
        'k.wwwkkwwk',
        '.kwwwwwwww',
        'kkkwwwwwww',
        '.wwwwwwwww',
        'kkkkw...wk',
        '..www..ww.'],{w:'#ffffff',k:'#1a1626'},-4,-1);
      S.part([[1,0,'#0c3a8a'],[4,0,'#0c3a8a'],[1,1,'#38c8ff'],[4,1,'#38c8ff'],[1,2,'#d8fbff'],[4,2,'#d8fbff'],[0,0,'#1a1626'],[5,0,'#1a1626'],[-1,1,'#1a1626']]);
      const f=[[[6,0],[7,-1],[8,-1],[9,-2],[10,-2],[11,-3]],[[6,0],[7,0],[8,-1],[9,-1],[10,-2],[12,-2]],[[6,0],[7,-1],[8,-2],[9,-2],[10,-3],[11,-4]],[[6,0],[7,-1],[8,-1],[9,-2],[11,-3]]][n];
      S.part(f.map(([x,y],i)=>[x,y,i<2?'#ffffff':i<4?'#a4f0ff':'#48b8ff']));S.part(f.slice(0,3).map(([x,y])=>[x,y+1,'#48b8ff']));
    });
    W0.faces.tigermarks={...(pics[0]=make(0)),pose:P=>{const n=W0.phase(P);return pics[n]||(pics[n]=make(n))}};
  }

  // ================= the azure dragon: light in the shape of a dragon. It rises out of mist, arches over the student and looks where they look
  {
    const{scan,lag,layer,along,tick,cyc,string,star}=W0.backTools;
    const curve=(p,n)=>{const N=p.length-1,o=[];for(let i=0;i<=n;i++){const t=i/n*N,a=min(N-1,floor(t)),k=t-a;o.push(p[0].map((_,j)=>{const A=p[max(0,a-1)][j],B=p[a][j],D=p[a+1][j],E=p[min(N,a+2)][j];return .5*(2*B+(D-A)*k+(2*A-5*B+4*D-E)*k*k+(3*B-A-3*D+E)*k*k*k)}))}return o};
    const L=['#0a2f86','#1258c8','#1f8cf0','#5cc8ff','#b0f2ff','#ffffff'];
    W0.backs.azuredragon=K0=>{const K={...K0,part:(px,sep)=>K0.part(px.filter(q=>q[0]>-16&&q[1]>-14),sep)},{bx,by}=K,l=lag(K.P),t=tick(K),T=cyc(t,4),W=(i,a)=>sin((i*1.6+T)*PI/2)*a;
      const x=(v,k=1)=>v+bx*k-l*.5*(1-k*.4),y=(v,k=1)=>v+by*k,lx=(v,k)=>max(-11,x(v,k));
      const p=curve([[x(17,.7),y(35.5,.3),1],[x(6,.7),y(35.6,.3),2.6],[lx(-5,.6),y(33,.3)+W(3,.6),3.8],[lx(-11.6,.5),y(26,.4)+W(2,.6),4.2],[lx(-11.6,.5),y(16,.5),4.4],[lx(-10.2,.5)+W(1,.5),y(6,.5),4.5],[lx(-6,.5),y(-1.6,.35)+W(1,.4),4.2],[x(3,.5),y(-5.8,.15)+W(2,.4),3.9],[x(14,.5),y(-7.4,.15)+W(3,.3),3.6],[x(24,.5),y(-7,.2),3.6],[x(32,.5),y(-3.6,.2),3.8]],160);
      const dir=i=>{const[nx,ny]=p[min(160,i+2)],[ox,oy]=p[max(0,i-2)];return Math.atan2(ny-oy,nx-ox)};
      // the mane: tongues of white-blue light along the back
      for(let i=34;i<=150;i+=7){const[X,Y,r]=p[i],h=dir(i)/rad-90,n=(i>90?4.4:5.4)+cyc(i+T*2,3);K.part(along([X+cos(h*rad)*(r-1),Y+sin(h*rad)*(r-1)],h-46+W(i,10),n,5,(u,v)=>u<0||u>n||abs(v)>2.4*(1-u/n)+.2?null:u>n*.6?L[3]:v<0?L[5]:L[4]),1)}
      // the body: dark water inside, lit scales, a bright edge; towards the mist it comes apart into dots
      const m=new Map();for(let i=0;i<=160;i++){const[X,Y,r]=p[i],h=dir(i),c=cos(h),s=sin(h),fade=i/160<.34?.34-i/160:0;
        for(const q of scan(X-r-1,Y-r-1,X+r+1,Y+r+1,(A,B)=>{const dx=A-X,dy=B-Y,d=hyp(dx,dy)/r;if(d>1)return null;const v=(-dx*s+dy*c)/r;if(fade&&cyc(A*5+B*3+(A*B&1),8)<fade*30-1.5)return'x';
          if(v>.5)return cyc(i,5)<1.5?L[3]:v>.82?L[4]:'#e4fcff';if(v<-.72)return L[4];const g=cyc(i-T*10-v*3,40);if(g<3)return L[5];const e=cyc(i-abs(v+.1)*4.5,9);return e<1.6?L[0]:g<8?L[3]:v<-.15?(e<3.4?L[3]:L[2]):L[1]}))m.set(q[0]+','+q[1],q)}
      K.part([...m.values()].filter(q=>q[2]!=='x'),1);
      // two claws that hold on to the air
      for(const[i,dx,dy]of[[92,6,3],[62,6.4,2]]){const[X,Y]=p[i],e=[X+dx,Y+dy];K.part(K.limb([X+2,Y],e,2.8,[L[1],L[2],L[3],L[4]]),1);K.part([[1,-1],[2,0],[1,1],[2,-2],[0,2]].map(([a,b],j)=>[round(e[0])+a,round(e[1])+b,j>2?L[4]:L[5]]),1)}
      // the mist it comes out of
      for(const[a,b,r,k]of[[14,36,2.4,1],[8,34.6,3,0],[1,36,3,1],[-7,35.4,3,0],[-13,33.6,2.4,1]])K.part(scan(a-r-3,b-r-1,a+r+3,38,(A,B)=>{const X=x(a,.6)+W(a,.8),Y=y(b,.2),d=hyp((A-X)/1.5,B-Y);return d>r?null:d>r-1?(A+B&1?L[3]:null):(A-X)*.4+(B-Y)<-r*.25?'#ffffff':k?'#bfeeff':'#8cd8ff'}));
      // the head
      const hx=round(min(28,x(26,.5))),hy=round(max(-14,y(-12,.25))),lit=T===2?'#ffffff':'#fff6b0';
      const G={h:'#ffe9a0',H:'#ffffff',g:'#d8a83c',5:L[5],4:L[4],3:L[3],2:L[2],1:L[1],e:'#06205c',E:lit,w:'#ffffff',r:'#0a2f86',R:'#ffffff',m:L[4],M:L[3]};
      for(const[a,n,dx,dy]of[[205,9,4,5],[178,10,4,8],[152,9,5,11],[232,8,6,4]])K.part(along([hx+dx,hy+dy],a+W(a,7),n,6,(u,v)=>u<0||u>n||abs(v)>2.8*(1-u/n)+.3?null:u>n*.66?L[3]:v<0?L[5]:L[4]),1);
      K.part(put([
        'hh......................',
        '.ghh....hh..............',
        '..ghhh...ghh............',
        '...gghhh..ghh...........',
        '.....gghh44444..........',
        '..4....4455554.......5..',
        '.443..44433334444..5545.',
        '..4433444eee33444444445n',
        '...44433eEEEe33344444444',
        '.4433333eeee333333333334',
        '..44333333333322222333w.',
        '.4433333rwrrwrrwrrwrw...',
        '..44.333rrRRrrrrrr......',
        '.443.3333rrrrrrwrrw.....',
        '..4..443332333333333....',
        '......44332222233333....',
        '.......44433333..55.....',
        '........5..4.5..........'],{...G,n:L[0]},hx,hy),1);
      K.part(string([hx+21,hy+6],[hx+26,hy+3+W(1,1)],[hx+22-l*.6,hy-3+W(2,1.6)],'#ffffff'));K.part(string([hx+18,hy+10],[hx+23,hy+15],[hx+17-l*.5,hy+18+W(1,1.4)],L[4]));
      // lightning, now and then
      if(T===2)for(const z of[[[-15,-7],[-12,-10],[-13,-12],[-9,-14]],[[-3,14],[-1,17],[-4,19],[-1,23]],[[42,6],[45,9],[43,12],[46,16]]]){const o=[];z.forEach(([a,b],i)=>{if(i){const q=z[i-1];for(let j=0;j<=6;j++)o.push([round(x(q[0]+(a-q[0])*j/6,.5)),round(y(q[1]+(b-q[1])*j/6,.4)),j%3?'#ffffff':'#fff29a'])}});K.part(o,1)}
      [[-15,2],[34,14],[-4,-14],[20,-14]].forEach(([a,b],i)=>{const on=cyc(i+t,4);if(on<2)K.part(star(max(-14,x(a,.5)),max(-12,y(b,.4)),L[3],on===0))})};
  }

  // ================= the blade of the four winds: a slab of black steel with a white edge. Its four stones wake one after another
  {
    const{plot,beat,at,star,line,inside,cyc}=W0.armTools;
    HERO_ARMS.guardianblade={sweep:(k,t,x,y)=>{const q=min(3,max(0,floor((t*1.05-k*.12+(cyc(x+y,2)?.02:-.02))*4))),c=[AZ,WT,VM,GN][q];return k<.16?'#ffffff':k<.34?c[3]:k<.72?c[2]:cyc(x*3+y*5,7)===0?c[3]:c[1]},draw(K0){
      // held low, the long blade stays just clear of the ground
      const low=35.5-K0.hand[1],uy=25*K0.uy>low?max(-1,low/25):K0.uy,K=uy===K0.uy?K0:{...K0,uy,ux:Math.sqrt(1-uy*uy)*(K0.ux<0?-1:1)};
      const n=beat(K,4),C=[AZ,WT,VM,GN],lit=C[n],T=[7.6,11,14.4,17.8];
      plot((t,d)=>{const a=abs(d);
        // the stones; the one that is awake burns white and colours the edges
        for(let i=0;i<4;i++){const r=max(abs(t-T[i]),a)+min(abs(t-T[i]),a)*.6,c=C[i];if(r<=1.7)return[2,i===n?(r<1.2?'#ffffff':c[3]):r<.7?c[3]:d<0&&i!==1?c[2]:c[1]]}
        const w=t<6?3.4+(6-t)*.5:t<17.5?3.4+(t-6)*.08:4.4*max(0,(25-t)/7.5);
        if(t>=4&&t<=25&&a<=w){const e=w-a;if(e<1)return[1,d<0?'#ffffff':'#c4d0ec'];if(e<2)return[1,t>T[n]-3&&t<T[n]+3?lit[3]:n===1?lit[1]:lit[2]];return[1,d<0?LQ[2]:LQ[1]]}
        // the guard: two gold wings that sweep towards the blade
        if(t>=1.2&&t<=7&&a<=7.4){const u=t-1.2-Math.pow(a,1.5)*.2;if(u>=0&&u<2.9-a*.18)return[3,u<.9?OG[1]:d<0?OG[3]:OG[2]]}
        if(t>=-6.4&&t<1.6&&a<=1.3)return[0,cyc(t+d*.8,2.4)<1.1?OG[2]:LQ[d<0?2:1]];
        if(hyp(t+7.4,d)<=2)return[0,hyp(t+7.4,d)<1?lit[3]:d<0?OG[3]:OG[1]];
      },4)(K);
      // the tassel, and the wind round the edge
      const[x,y]=at(K,-8.4,.6);K.part([[x,y+1,VM[2]],[x,y+2,VM[1]],[x-1,y+3,VM[2]],[x,y+3,VM[1]],[x-1,y+4,VM[1]]]);
      const s=[[22.6,-5.6],[15,-7],[20,7],[10,6.8]];for(const i of[n,(n+2)%4]){const[a,b]=at(K,...s[i]);K.part(inside(i===n?star(a,b,lit[2]):[[a,b,C[i][3]]]))}
    }};
    if(!HERO_WEAPONS.includes('guardianblade'))HERO_WEAPONS.push('guardianblade');
  }
})();
