'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Recorder snake: the plastic recorder at the bottom of every school bag, risen out of its cloth case like a cobra out of a basket.
// Its hood is a sheet of music. It practises every night, it gets as far as the third note, and then it squeaks.
{
  const C={cream:['#a88870','#e6cfa4','#fcf0cc','#ffffff'],brown:['#34141c','#6a3024','#a25a38','#dc9c68'],bag:['#43246e','#7443b4','#a578e6','#e0c8ff'],cord:['#8c1c4c','#e6417a','#ff86a8','#ffd0dc'],page:['#a9b0d0','#dfe2ee','#fbf8ec','#ffffff'],
    in:['#1c0e30','#2c1748'],ink:'#1c1230',eye:'#ffe066',tongue:['#a01838','#f03c5a']};
  const W=126,H=100,X=75,G=92,R0=Math.round,rd=d=>d*Math.PI/180;
  const EYES={open:['kkkkk.kkkkk','ykkyw.ykkyw','ykkyy.ykkyy','ykkyy.ykkyy','.yyy...yyy.'],sly:['...........','kkkkk.kkkkk','kkkkk.kkkkk','ykkyy.ykkyy','.yyy...yyy.'],shut:['...........','...........','...........','kkkkk.kkkkk','.kkk...kkk.'],happy:['...........','.kkk...kkk.','kk.kk.kk.kk','k...k.k...k','...........'],
    wide:['.yyy...yyy.','yyyyy.yyyyy','yykyy.yykyy','yykyy.yykyy','yyyyy.yyyyy','.yyy...yyy.'],mad:['kk.......kk','kkkk...kkkk','ykkkk.kkkky','ykkyy.ykkyy','ykkyy.ykkyy','.yyy...yyy.'],hurt:['k...k.k...k','.k.k...k.k.','..k.....k..','.k.k...k.k.','k...k.k...k'],right:['kkkkk.kkkkk','yykky.yykky','yykky.yykky','yykky.yykky','.yyy...yyy.'],
    tired:['...........','bbbbb.bbbbb','bbbbb.bbbbb','kkkkk.kkkkk','.ykk...ykk.']};
  function put(S,T,ox,oy,x,y,a,sep){const r=rd(-a),c=Math.cos(r),s=Math.sin(r),o=[],n=Math.ceil(Math.hypot(T.W,T.H)*.66);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const u=R0(ox+i*c-j*s),v=R0(oy+i*s+j*c),k=T.g[v]&&T.g[v][u];if(k)o.push([x+i,y+j,k])}S.part(o,sep)}
  // one length of plastic tube, from A along a (0 is up, + leans right); brown at its top joint, two finger holes, and room for a lump of air
  function tube(S,A,a,len,w,o={}){const{holes=2,lump=0,lit=-1,ring=1,first=0}=o,ux=Math.sin(rd(a)),uy=-Math.cos(rd(a)),out=[],m=w+4+lump;const B=[A[0]+ux*len,A[1]+uy*len];
    for(let y=Math.floor(Math.min(A[1],B[1])-m);y<=Math.max(A[1],B[1])+m;y++)for(let x=Math.floor(Math.min(A[0],B[0])-m);x<=Math.max(A[0],B[0])+m;x++){const dx=x-A[0],dy=y-A[1],s=dx*ux+dy*uy,d=-dx*uy+dy*ux;if(s<-1.4||s>len+.4)continue;
      const jr=ring&&s>len-2.6,h=w/2+(jr?.8:0)+lump*Math.max(0,Math.sin(Math.max(0,Math.min(1,s/len))*Math.PI));if(Math.abs(d)>h)continue;const q=d/(h+.4),nx=-uy*q,ny=ux*q,l=-.62*nx-.5*ny+.6*Math.sqrt(1-q*q),t=l>.86?3:l>.36?2:l>-.06?1:0;
      let c=(jr?C.brown:C.cream)[t];if(holes&&!jr){const hs=holes===1?[len*.42]:[len*.17,len*.55];hs.forEach((v,i)=>{const e=((s-v)/1.35)**2+((d+w*.1)/1.35)**2;if(e<1)c=lit===i?'#ffd23c':C.brown[0]})}
      out.push([x,y,c])}
    S.part(out,1);return B}
  // the head joint: a beak to blow into, a window for the sound, and a jaw that no recorder should have
  const heads={};
  function head(eyes,jaw,tongue,red){const id=[eyes,R0(jaw),tongue.toFixed(1),red].join();if(heads[id])return heads[id];const S=pxSheet(66,60),X0=20,Y0=12,jr=rd(-jaw),hx=X0+17,hy=Y0+12,TOP=[9,8,8,7,7,7,7,6,6,6,6,5,5,5,4,4,3,3,3,3,3,3,3,3,3,3,3,2,2,2,3],BOT=[12,13,13,13,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,16,16,16,15],line=X=>10.6+X*.1;
    const low=[],up=[];for(let X=0;X<=30;X++)for(let y=TOP[X];y<=BOT[X];y++){const v=(y-TOP[X])/(BOT[X]-TOP[X]),t=v<.08?2:v<.34?3:v<.6?2:v<.86?1:0,ring=X>26,jw=X<17&&y>line(X);let c=(ring?C.brown:C.cream)[jw?(y>BOT[X]-1?0:y>line(X)+1.6?1:2):t];
      if(X>7&&X<11&&y>TOP[X]&&y<10)c=y===TOP[X]+1&&X>8?C.brown[1]:C.in[0];if(X>10&&X<15&&y>TOP[X]&&y<=TOP[X]+(15-X)*.8)c=C.brown[X>12?3:2];if(X===27)c=C.brown[Math.max(0,t-1)];
      (jw?low:up).push([X0+X,Y0+y,c])}
    if(jaw>3)for(let X=1;X<17;X++){const y0=line(X),y1=y0+Math.tan(rd(jaw))*(17-X)*.95;for(let y=Math.floor(y0);y<=y1;y++)S.part([[X0+X,Y0+y,X>12?C.in[0]:X>9?'#54103a':'#8c2048']])}
    const jl=[];for(const[x,y,c]of low)for(const e of[0,.5]){const i=x+e-hx,j=y-hy;jl.push([hx+i*Math.cos(jr)-j*Math.sin(jr),hy+i*Math.sin(jr)+j*Math.cos(jr),c])}
    if(tongue>0){const L=3+tongue*9,ty=Y0+line(2)+Math.tan(rd(jaw))*7;for(let i=0;i<L;i++){const y=ty+Math.sin(i*.55+tongue*3)*1.2,f=i>L-4?i-L+4:0;S.part(f?[[X0+4-i,y-f*.8,C.tongue[1]],[X0+4-i,y+f*.8+.6,C.tongue[1]]]:[[X0+4-i,y,C.tongue[1]],[X0+4-i,y+1,C.tongue[0]]])}}
    S.part(jl,1);S.part(up,1);const mark=(l,c)=>S.part(l.map(([u,v])=>[X0+u,Y0+v,c]));
    if(jaw>10)mark([[2,12],[2,13],[3,12],[7,12],[7,13]],'#ffffff');else mark([...Array.from({length:17},(_,i)=>[i,R0(line(i))]),[17,11],[18,10]],C.brown[0]);
    const E=EYES[eyes]||EYES.open;S.blob([[X0+17,Y0+4,3.2,3.6,C.cream],[X0+23,Y0+4,3.2,3.6,C.cream]],0);S.map(E,{k:C.ink,y:C.eye,w:'#ffffff',b:C.cream[1]},X0+15,Y0+(E.length>5?0:1));
    if(red)mark([[19,9],[20,9],[21,9],[20,10],[24,9],[25,9],[23,9],[24,10]],'#ff8a8a');
    return heads[id]=S}
  const CLEF=['...oo..','..o..o.','..o..o.','..o.o..','..oo...','.oo....','o.oooo.','o.o.o.o','o..oo.o','.ooooo.','...o...','.o.o...','..o....'],NOTE=['...oo','...o.','...o.','...o.','.ooo.','oooo.','.oo..'];
  const BASE={dx:0,rise:0,n:[-16,16,24,-30],h:0,sink:0,hood:.8,eyes:'open',jaw:0,tongue:0,red:0,lump:-1,lit:-1,crush:0,op:1,bw:0,bh:0,tl:9,ta:26,tx:12,snake:1,tip:0,poke:0};
  const PROF=[[0,.12],[.12,.34],[.3,.72],[.5,.96],[.68,1],[.84,.9],[.95,.66],[1,.4]],prof=s=>{for(let i=1;i<PROF.length;i++)if(s<=PROF[i][0]){const[a,b]=PROF[i-1],[c,d]=PROF[i];return b+(d-b)*(s-a)/(c-a)}return .3};
  function draw(q){
    const p={...BASE,...q},S=pxSheet(W,H),bg=G-1,hh=21+p.bh,wd=1+p.bw/20;
    // the case. Its half width, row by row: slumped at the bottom, tied at the neck, frilled at the top
    const half=j=>{const v=j/hh,open=v<.74?(17.6+Math.sin(Math.min(1,v*2.4)*1.57)*2.6-v*v*7.5):v<.82?13.4:13.6+(v-.82)*26,shut=v<.62?(17+Math.sin(Math.min(1,v*2.4)*1.57)*2.6-v*v*26+(v>.4?-(v-.4)*22:0)):v<.76?3.6:4+(v-.76)*24;return(shut+(open-shut)*p.op)*wd};
    const rim=half(hh-.01),ry=3.4*p.op+.8;
    {const o=[];for(let j=-4;j<=4;j++)for(let i=-Math.floor(rim);i<=rim;i++){const e=(i/rim)**2+(j/ry)**2;if(e>1)continue;o.push([X+i,bg-hh+j,e>.72&&j<0?C.bag[2]:C.in[j<0?0:1]])}if(p.op>.1)S.part(o,1)}
    // the tail: the foot joint, which rattles
    if(p.tl>2){const a=p.ta,A=[X+p.tx,bg-hh+7],n=p.tl+5;const B=tube(S,A,a,n,7,{holes:p.tl>16?2:1,ring:0,first:1});const T=tube(S,B,a,3,8.6,{holes:0,first:1});S.blob([[T[0],T[1],3,3,C.brown]],0)}
    const Z=S;let P=[X-1,bg-13+p.sink];
    if(p.snake>.5){const S=pxSheet(W,H);
      const seg=[10.5,10.5,10,7],J=[P];p.n.forEach((a,i)=>{const l=seg[i],b=J[i];J.push([b[0]+Math.sin(rd(a))*l,b[1]-Math.cos(rd(a))*l])});
      // the hood: one page of music, spread out behind the neck
      if(p.hood>.04){const A=J[1],B=[J[4][0]+1,J[4][1]-2],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L,o=[],hw=22*p.hood,n=Math.ceil(L/2+hw+2),mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
        for(let y=-n;y<=n;y++)for(let x=-n;x<=n;x++){const ex=mx+x-A[0],ey=my+y-A[1],s=(ex*ux+ey*uy)/L,r=-ex*uy+ey*ux;if(s<0||s>1)continue;const cr=p.crush*Math.sin(s*19+(r>0?2:0))*4,w=prof(s)*hw+cr;if(Math.abs(r)>w)continue;const u=r/w,e=Math.abs(u);let t=e<.3?0:e<.46?1:u<0?(e>.9?2:3):(e>.86?1:2);if(p.crush>.3&&Math.sin(s*19+r*.4)>.6)t=Math.max(0,t-1);let c=C.page[t];
          const row=(s*L-L*.36)/2.7;if(p.hood>.25&&row>-.2&&row<4.3&&Math.abs(row-R0(row))<.19&&e<.93)c=t<2?'#5a6490':'#7c86ae';if(w-Math.abs(r)<1)c=t<2?C.page[0]:C.page[1];o.push([R0(mx+x),R0(my+y),c])}
        S.part(o,1);
        if(p.hood>.6&&p.crush<.4){const at=(s,r)=>[A[0]+ux*s*L-uy*r,A[1]+uy*s*L+ux*r];const a=at(.6,-hw*.62),b=at(.58,hw*.5),c=at(.72,hw*.74);S.map(CLEF,{o:C.ink},R0(a[0]-3),R0(a[1]-6));S.map(NOTE,{o:C.ink},R0(b[0]-2),R0(b[1]-3));S.map(NOTE,{o:C.ink},R0(c[0]-2),R0(c[1]-4))}}
      const wds=[9.4,9,8.6,8.4];p.n.forEach((a,i)=>{tube(S,J[i],a,seg[i],wds[i],{lump:Math.max(0,3.4-Math.abs(p.lump-i)*3),lit:p.lit>>1===i?p.lit%2:-1,holes:i>2?0:2})});
      const E=J[4];S.blob([[E[0],E[1]-1,5,4.6,C.brown]],1);put(S,head(p.eyes,p.jaw,p.tongue,p.red),20+24,12+13,E[0],E[1]-1,p.h,1);
      const o=[];for(let y=0;y<bg-5;y++)for(let x=8;x<X+34;x++)if(S.g[y][x]&&(y<bg-hh+1||Math.abs(x-X)<rim-1))o.push([x,y,S.g[y][x]]);Z.part(o,1);
    }
    // the front of the case
    {const o=[];for(let j=0;j<hh;j++){const w=half(j),v=j/hh,nk=p.op>.5?.78:.69,tie=Math.abs(v-nk)<.07,sag=v>nk&&p.op>.1?ry*Math.sqrt(1)*(v-nk)/(1-nk):0;for(let i=-Math.floor(w);i<=w;i++){const u=i/w,y=bg-j+sag*Math.sqrt(Math.max(0,1-u*u));
          const f=Math.sin(u*(v>nk?11:7)+(v>nk?0:1.2)+(1-v)*1.5)*(v>nk?.5:.6*Math.max(0,v*1.5-.25)),pk=p.poke?Math.max(0,1-Math.hypot((i-p.poke*9)/7,(j-9)/6))*.8:0,l=-.62*u-.1+v*.62+f+pk,t=l>.66?3:l>.02?2:l>-.5?1:0;let c=C.bag[j<1?0:t];
          if(tie)c=C.cord[u<-.45?2:u<.35?1:0];else if(v<nk&&((i+200)%8===3&&j%8===3||(i+200)%8===7&&j%8===7))c=C.bag[Math.min(3,t+1)];o.push([X+i+p.poke*2*Math.max(0,1-Math.abs(j-9)/9)-p.tip*Math.max(0,j-hh*.52)*1.1,y+p.tip*Math.max(0,v-.7)*(i<0?9:3),c])}}
      S.part(o,1);
      // the bow of the drawstring, and the class it belongs to
      const y=bg-hh*(p.op>.5?.78:.69),k=p.op>.5?-half(hh*.78)*.62:-2;const k0=k-p.tip*hh*.19,bow=[[X+k0-4,y+2.5,3.2,2.1,C.cord],[X+k0+4,y+2.8,3.2,2.1,C.cord]];S.limb([X+k0-1,y+2],[X+k0-3,y+9],1.8,1.6,C.cord,1).limb([X+k0+1,y+2],[X+k0+3,y+8],1.8,1.6,C.cord,0).blob(bow,1).blob([[X+k0,y+2,1.7,1.7,C.cord]],1);
      S.map(['pppppppppppp','pkkk....kkkp','p..k......kp','pkkk.kk.kkkp','pk........kp','pkkk....kkkp','pppppppppppp'].map(r=>r.replace(/\./g,'q')),{p:'#c8b8e8',q:'#fffaf0',k:'#3a2a5a'},X+2,bg-11)}
    return S.done();
  }
  const REST=[-16,16,24,-30],sway=(a,b=1)=>[-16+11*b*Math.sin(a),16+13*b*Math.sin(a-.6),24+11*b*Math.sin(a-1.2),-30-9*b*Math.sin(a-1.6)];
  const LOOSE=[-52,46,-44,30],HURT={dx:7,n:LOOSE,h:26,crush:1,hood:.9,eyes:'hurt',jaw:26,tongue:.6,tl:14,ta:50},hit=n=>tween(BASE,[[HURT,2,1],[k=>({dx:n>9?5:9,n:LOOSE.map((a,i)=>-a*.7+wob(k+i,3)),h:-14+wob(k,3),crush:1,hood:.7,eyes:n>9&&k>5?'wide':'hurt',jaw:8,tl:9,ta:10+wob(k,10)}),n,2],[{dx:4,n:[-8,4,10,-10],h:8,hood:1,crush:.3,eyes:'wide',red:1},3,2],[{dx:1,eyes:'open',red:1},3,2]]);
  const UP={n:[4,14,14,-24],h:16,hood:1.15},STRIKE={n:[-20,-40,-52,-66],h:-2,hood:1.15,jaw:36,eyes:'mad',tongue:.5};
  const doremi=(k,at,side,hole)=>k<at+7?{n:sway(side*1.5+Math.sin(k*.5)*.15,1.1),jaw:7,eyes:'happy',lit:hole,h:side*4}:{n:sway(side*1.5-side*(k-at-7)*.5,1),eyes:'open'};
  const LEN=86,PUFFS=[10,34,66,104,150],tug=t=>{const i=Math.min(3,Math.floor(t/6)),u=Math.max(0,Math.min(1,(t-i*6-2)/3));return PUFFS[i]+(PUFFS[i+1]-PUFFS[i])*(1-(1-u)**2)};
  const M=MONSTERS.recorder={draw,w:W,h:H,x:X,g:G,land:20,gone:68,moves:{
    // the case comes skidding in, as if somebody had thrown it. Something is inside it. It comes up... tail first. It tries again
    arrive:tween(BASE,[[(k,u)=>({snake:0,op:0,tl:0,dx:104*(1-u)**2,bw:2-u*2,bh:-1}),13],[{snake:0,op:0,tl:0,dx:-2,bw:-3,bh:4},2,1],[{snake:0,op:0,tl:0,bw:1,bh:-1},4,2],[k=>({snake:0,op:0,tl:0,poke:k%4<2?1:-1,bw:wob(k>>1,1),bh:wob(k>>1,1.4)}),6],
      [{snake:0,op:1,tl:3,tx:0,ta:0,bh:2},2,1],[(k,u)=>({snake:0,op:1,tl:3+25*Math.min(1,u*1.8),tx:-1,ta:Math.sin(k*.7)*16}),8],[{snake:0,op:1,tl:28,tx:-1,ta:-26},5,2],[{snake:0,op:1,tl:0,tx:-1,ta:0,bh:-3,bw:2},3,3,'in'],[k=>({snake:0,op:1,tl:0,poke:wob(k>>1),bw:wob(k>>1,2),bh:wob(k,1.6)}),5],
      [k=>({sink:[34,14,-3][k],n:[0,2,4,-10],h:[70,30,10][k],hood:k*.3,eyes:'wide',jaw:20,bw:-1,bh:2}),3],[{n:[-6,8,10,-26],h:4,hood:1.2,eyes:'mad',jaw:26,tongue:.8,bh:1},6,2,'back'],[{eyes:'sly',tongue:.3},5,4]]),
    // do... re... mi... and then the squeak. It looks to see who heard that
    idle:tween(BASE,[[(k,u)=>({n:sway(-u*.4),h:u*5,eyes:'shut',hood:.8+u*.1}),5],[k=>doremi(k,0,-1,0),9,3],[k=>doremi(k,0,1,2),9,3],[k=>k<8?{n:[-10,8,12,-22],h:12,hood:1.05,jaw:8,eyes:'shut',lit:4,bh:1}:{n:[-10,8,12,-22],h:12,hood:1.05,eyes:'happy'},10,4],
      [k=>({n:[-7+wob(k,2),5+wob(k+1,2),9+wob(k,2),-18],h:16+wob(k,1.5),hood:1.08,crush:.25,eyes:'wide',jaw:28,tl:12,ta:14+wob(k,4),bh:1}),6,2],[{n:[-9,8,14,-22],h:8,eyes:'wide',hood:.85,red:1},5,4],[{n:[-12,22,30,-8],h:6,eyes:'right',hood:.3,sink:5,red:1},9,5],[{n:[-26,2,20,-36],h:-4,eyes:'open',hood:.3,sink:5,red:1},9,5],
      [k=>({eyes:'sly',hood:.5+k*.03,tongue:k%5<3?.9:.4,n:sway(k*.12)}),12,5],[(k,u)=>({eyes:k<3?'shut':'open',n:sway(1.44*(1-u))}),12,2]]),
    // a lump of air goes all the way up from the bottom; and out comes the note that everybody was afraid of
    attack:tween(BASE,[[{n:[-52,58,-46,10],sink:3,hood:.3,eyes:'mad',bw:2,bh:-2},4,3],[(k,u)=>({...UP,lump:-1+u*6,eyes:u<.6?'shut':'mad',bw:-2*Math.sin(u*3),bh:2*Math.sin(u*3)}),8,3],[k=>({...STRIKE,dx:-3,n:STRIKE.n.map((a,i)=>a+wob(k+i,1.6)),h:-2+wob(k,1.4),tl:13,ta:20+wob(k,8)}),13,1],[{n:[-14,10,10,-20],hood:.9,eyes:'wide',h:6,red:1},5,4],[{eyes:'happy',red:1,h:5},6,3],[{eyes:'sly'},6,4]]),
    hurt:hit(4),stun:hit(18),
    // one last try. It is perfect. It is so beautiful that it puts the snake to sleep, and the case snores all the way home
    escape:[...tween(BASE,[[HURT,3,1],[k=>({dx:8,n:LOOSE.map((a,i)=>-a*.7+wob(k+i,3)),h:-14+wob(k,3),crush:1,hood:.7,eyes:'hurt',jaw:8,ta:10+wob(k,10)}),4,2],[{dx:8,n:[-4,4,6,-8],h:8,eyes:'shut',red:1,crush:.4},4,2],[{dx:8,n:[-8,8,12,-20],h:14,eyes:'shut',jaw:7,lit:2},4,3],[{dx:8,n:[-4,4,8,-14],h:8,eyes:'wide',hood:1,jaw:4},5,2],
        [(k,u)=>({dx:8,n:sway(k*.42,1.2*(1-u*.5)),h:Math.sin(k*.42-2)*7,eyes:u<.6?'happy':'tired',jaw:5,hood:1-u*.55,lit:(k>>2)%6,sink:u*u*8,red:0}),18,3],[{dx:8,n:[2,12,16,-14],h:34,eyes:'shut',jaw:36,hood:.25,sink:6,bh:1},6,3],[{dx:8,n:[0,6,4,0],h:62,eyes:'shut',hood:.02,sink:30,tl:6},4,4,'in'],[{dx:8,snake:0,sink:30,hood:0,tl:0,op:0,bh:-2,bw:1,tip:.5},3,2]]),
      ...Array.from({length:23},(_,t)=>{const q=t%6;return[{...BASE,dx:R0(tug(t)),snake:0,op:0,tl:0,tip:q<2?.6:1.1,bw:q<2?3+q*2:q<4?-2:0,bh:q<2?2+q*2:q<4?-3:-1},1]}),[{...BASE,dx:240,snake:0},3]]},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,S=FX_C.snow,GOLD=['#c4761c','#ffc93a','#fff0a0','#ffffff'],HOT=['#7c1038','#f0305a','#ff8a9c','#ffffff'];
      const pic=(r,K,X,Y)=>r.forEach((q,j)=>[...q].forEach((c,i)=>c!=='.'&&p(X-(q.length>>1)+i,Y-(r.length>>1)+j,K[c])));
      const N1=['...kkk..','...kyyk.','...kykyk','...kykyk','...kykk.','.kkkyk..','kyyyyk..','kywyyk..','.kyyyk..','..kkk...'],N2=['..kkkkkk','..kyyyyk','..kykkyk','..kyk.yk','.kkykkyk','kyyykyyk','kywykyyk','.kkk.kk.'],
        SPIKE=['......kkk..','......krrk.','......krkrk','.k..k.krkkk','krkkrkkrk..','krrrrrkrk..','.krwrrrrk..','krrwrrrrk..','.krrrrrk...','krrkrkrk...','krkkk.kk...','.k.........'],SHARP=['...k..k.','..krkkrk','.kkrkrrk','krrrrrrk','.krkkrk.','.krkkrkk','krrrrrrk','krkrkkk.','.krk.k..','..k.....'];
      const note=(X,Y,i,K=GOLD)=>pic(i%2?N2:N1,{k:'#6a3a10',y:K[1],w:K[3]},X,Y),tri=v=>Math.abs(((v%4)+4)%4-2)-1;
      const bolt=(l,c)=>{for(let i=1;i<l.length;i++){const[a,b]=l[i-1],[e,g]=l[i],n=Math.ceil(Math.max(Math.abs(e-a),Math.abs(g-b)));for(let j=0;j<=n;j++)p(a+(e-a)*j/n,b+(g-b)*j/n,c)}};
      const zed=(X,Y,n)=>{const Z=[['###','.#.','###'],['####','..#.','.#..','####'],['#####','...#.','..#..','.#...','#####']][n];Z.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#'){p(X+i+1,Y+j+1,'#1b2a50');p(X+i,Y+j,'#ffffff')}}))};
      if(mv==='arrive'){for(let i=0;i<9;i++){const t=i*1.4,u=Math.min(1,(t+1)/13);puff(p,k-t,x+104*(1-u)**2-22,G,6-i*.4,S,i)}if(k<30)for(let i=0;i<Math.min(k,13)*6;i++){const X=x+104-i*1.5;if(X>x+14&&X<200&&(X+i)%5)p(X,G+1,'#a9bfe0')}
        star(p,k-25,x-4,G-20,7,HOT);bits(p,k-25,x,G-20,10,HOT,{sp:2.4,up:2,seed:3});const e=k-36;if(e>=0&&e<7)pic(['.kkk.','kwwwk','.kkwk','.kwwk','.kwk.','.kkk.','.kwk.','.kkk.'],{k:'#4a2a10',w:'#ffe27a'},x+12,G-46);
        star(p,k-49,x-1,G-28,12,GOLD);bits(p,k-48,x,G-24,20,['#7443b4','#ff86a8','#fcf0cc','#ffffff'],{sp:3.4,up:2.6,seed:8})}
      if(mv==='idle'){const t=k%LEN;[[6,-22,0],[15,-10,1],[24,-20,2]].forEach(([at,X,i])=>{const u=t-at;if(u>=0&&u<20&&(u<16||u%2))note(x+X-u*.9,G-54-i*3-u*1.3+Math.sin(u*.5)*2,i)});
        const u=t-33;if(u>=0&&u<6)for(let i=0;i<5;i++){const a=2.35+i*.46,r=5+u*3,L=u<3?13:20-u*2.6,l=[0,.34,.5,.84,1].map((v,j)=>{const d=r+v*L,z=[0,2.6,-2.6,1.6,0][j];return[x-29+Math.cos(a)*d-Math.sin(a)*z,G-52+Math.sin(a)*d+Math.cos(a)*z]});bolt(l.map(([a,b])=>[a+1,b+1]),HOT[0]);bolt(l,i%2?HOT[3]:HOT[1])}
        if(u>=1&&u<26&&(u<21||u%2)){const v=u-1,Y=Math.min(G-3,G-60-2.6*v+.36*v*v),X=x-30-Math.min(v,17)*.9;pic(v<17?['...kk...','...kykk.','..kk.yyk','...k.kk.','.kkyk...','kyyyk...','kkwk....','.yk.....']:['........','........','kk......','yyk.kkk.','kkykyyyk','.kkyykk.','kyyywyk.','.kkkkk..'],{k:'#4a2040',y:'#e07a9a',w:'#ffd0dc'},X,Y)}}
      if(mv==='attack'){puff(p,k-12,x-18,G,8);puff(p,k-12,x+16,G,6,S,3);
        if(k>=5&&k<12)for(let i=0;i<8;i++){const u=(k*.16+i*.125)%1,a=i*.8,r=34*(1-u);p(x-10+Math.cos(a)*r,G-62+Math.sin(a)*r*.6,u>.5?'#ffffff':'#a9c4ee')} // a very deep breath
        const s=k-12;if(s>=0&&s<19){const X0=x-50,Y0=G-37,X1=hx+42,u=Math.min(1,(s+1)/8),end=X0+(X1-X0)*u,w=s-9; // a stave with five lines, as jagged as it sounds
          const mid=X=>{const v=(X0-X)/(X0-X1);return Y0+(G-30-Y0)*v+tri((X+s*5)/5.5)*Math.min(5.5,.6+v*14)},gap=X=>Math.min(3,1+(X0-X)*.12);
          for(const pass of[1,0])for(let X=X0;X>=end;X--)for(let i=-2;i<=2;i++){if(w>0&&fxRand(X>>2,i+9)<w/8)continue;const y=mid(X)+i*gap(X)+(w>0?w*w*.14*(1+fxRand(X>>2,i+3)):0);p(X,y+pass,pass?'#3a1440':i%2?'#ffffff':'#ffb0c0')}
          if(s<11)for(let n=0;n<5;n++){const v=(s+1.4)/8-n*.23;if(v<.05||v>1)continue;const X=X0+(X1-X0)*v;pic(n%2?SHARP:SPIKE,n%2?{k:'#5a3208',r:'#ffd23c'}:{k:'#4a0824',r:'#ff3a62',w:'#ffffff'},X,mid(X)+(n%2?5:-5))}
          if(s<13)for(let i=0;i<2;i++){const r=5+((s*2.4+i*7)%14);for(let a=-8;a<=8;a++){const q=Math.PI+a*.1;p(X0+5+Math.cos(q)*r,Y0+Math.sin(q)*r*1.2,'#ffe27a')}}}
        const e=k-20;star(p,e,hx+42,G-30,14,HOT);star(p,e-4,hx+36,G-22,10,HOT);bits(p,e,hx+42,G-28,24,HOT,{sp:3.8,up:2.4,seed:6});if(e>=0&&e<18&&(e<13||e%2))for(const[i,vx,vy]of[[0,2.6,3.4],[1,1.3,4.2],[2,3.6,2.6]]){const t=Math.min(e,[12,14,10][i]);pic(i%2?SHARP:SPIKE,i%2?{k:'#5a3208',r:'#ffd23c'}:{k:'#4a0824',r:'#ff3a62',w:'#ffffff'},hx+46+vx*t,Math.min(G-3,G-32-vy*t+.36*t*t))}}
      if(mv==='hurt'||mv==='stun'){star(p,k-1,x-22,G-40,8,GOLD);bits(p,k,x-12,G-40,12,['#6a3024','#dc9c68','#fcf0cc','#ffffff'],{sp:2.8,seed:2});if(k<10)note(x+16+k*1.6,G-62-k+k*k*.3,0,['#7c1038','#ff86a8','#ff86a8','#ffffff'])}
      if(mv==='escape'){star(p,k-1,x-20,G-40,8,GOLD);bits(p,k,x-12,G-40,12,['#6a3024','#dc9c68','#fcf0cc','#ffffff'],{sp:2.8,seed:2});glint(p,k-13,x-20,G-62,6,GOLD);
        for(let i=0;i<7;i++){const u=k-12-i*4;if(u<0||u>26||u>21&&u%2)continue;const a=u*.16+i*.4;note(x-24+Math.sin(a)*13-u*.5+(i%2)*6,G-60-u*1.25,i)}
        const at=k-51;for(let i=0;i<4;i++){const u=at-2-i*6,X=x+PUFFS[i]-17;if(u>=0&&u<5)for(let a=-3;a<=3;a++)if((a+u)%2)bolt([[X-u*3-2,G-15+a*(1+u*.5)],[X-u*4-6,G-15+a*(1.6+u*.8)]],a%3?'#ffffff':'#a9c4ee');puff(p,u-1,X-9,G-15,5,['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],i);puff(p,u,x+PUFFS[i]-14,G,5,S,i+4);if(u>=0&&u<15&&(u<12||u%2))zed(X-6-u*.7,G-26-u*1.6,Math.min(2,u>>2))}}
    }};
  if(typeof module!=='undefined')module.exports={};
}
