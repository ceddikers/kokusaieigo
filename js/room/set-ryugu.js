'use strict';
// Dragon palace (the fourth collection, 12/23): the palace under the sea, and all that shines there
{
  const A=HOME_MORE.art,FL=HOME_MORE.fill,RUG=HOME_MORE.rug,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy;
  const{fill,poly,dots,air,tube,twinkle,rnd}=HOME_MORE.tools,{persp,smo,ramp}=HOME_MORE.pat;
  const PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.round,F=Math.floor,abs=Math.abs,hyp=Math.hypot,max=Math.max,min=Math.min,sqrt=Math.sqrt,atan2=Math.atan2,md=(a,b)=>(a%b+b)%b;
  // turquoise, water, coral, mother-of-pearl, gold; the pale aqua light of a pearl is in every piece
  const TE=['#0e4a6c','#167f98','#2cb4bc','#86ecdc'],SEA=['#0e3a6c','#14659a','#1f9fbe','#66dcd8'],CO=['#9a1e44','#dc3c54','#ff7468','#ffc0ae'],PE=['#b49fcc','#e0d2ec','#fcf2f8','#ffffff'],GD=['#80511c','#c08428','#f0bd48','#ffe99a'],GLO='#b8fff2',PK='#ffc4d8',MI='#bff6e4',
    LAV=['#6c62b4','#9c98dc','#cfd0f8','#ffffff'],SAND=['#c8ac98','#e8d2bc','#fbeedc','#ffffff'];
  // a small fish, d: which way it looks
  const FISH=['.oo..y','oWwoyy','okoOy.','.OO..y'],fish=(S,x,y,d,c,sep)=>S.map(FISH.map(r=>d<0?r:[...r].reverse().join('')),c,R(x)-(d<0?0:5),R(y),sep);
  const OR={o:'#ff9a3a',O:'#e8662a',W:'#ffffff',w:'#ffd9a0',k:'#3a1a24',y:'#ffd86a'},BL={o:'#4aa8f4',O:'#2a74d0',W:'#ffffff',w:'#b8e4ff',k:'#101c40',y:'#ffe27a'},PI2={o:'#ff8fb4',O:'#e05a90',W:'#ffffff',w:'#ffd9e6',k:'#4a1a3c',y:'#ffe0ee'};
  const pearl=(S,x,y,r,sep=1)=>S.blob([[x,y,r,r,['#9fc8d8','#c8f4ee','#f0fffc','#ffffff']]],sep,(a,b,t,nx,ny)=>nx*.6+ny*.8>.62?'#ffb8d0':null);
  const still=(w,h,draw)=>{let g;return(x,y)=>{if(!g){const S=pxSheet(w,h);draw(S);g=S.done()}const r=g[y];return r&&r[x]||null}};

  // ================= wall: the palace far off in the blue, light from above, fish going home =================
  {
    const RF=['#0c5470','#14849a','#2cb6ba','#8cf0de'],WA=['#8fa8cc','#c4d8ea','#eaf6fa','#ffffff'],RD=['#8c2450','#d0405c','#f46a68','#ffa894'],GO=['#a87430','#e0a840','#ffd868','#fff4b8'];
    const roof=(S,cx,y,w,h)=>{const px=[];for(let x=-w-2;x<=w+2;x++){const a=abs(x)/w;if(a>1.04)continue;const lift=Math.pow(a,4)*4.4,b=R(y-lift),t=R(y-h*Math.pow(max(0,1-a),1.5)-lift-1.6);for(let v=t;v<=b;v++)px.push([cx+x,v,v===b?GO[x<0?2:1]:v===t?RF[3]:md(x,4)===0?RF[0]:RF[x<-w*.3?2:x<w*.35?(md(x,4)===1?2:1):md(x,4)===1?1:0]])}
      S.part(px,1);for(const s of[-1,1])S.part([[cx+s*w,y-6,GO[2]],[cx+s*(w+1),y-7,GO[3]]])};
    const hall=(S,cx,y0,y1,w,n)=>{const px=[];for(let y=y0;y<=y1;y++)for(let x=-w;x<=w;x++){const q=md(x+w,(2*w)/n),e=q<1.2||x===w;px.push([cx+x,y,y===y0?RD[0]:e?RD[q<1&&x<w*.5?2:1]:y===y1?GO[1]:y===y0+1?'#7c98c0':q>(2*w)/n*.28&&q<(2*w)/n*.84&&y>y0+2&&y<y1-(y1-y0>9?1:0)?(y<y0+4?'#ffffff':'#fff0a4'):WA[x<-w*.4?2:1]])}S.part(px,1)};
    const top=(S,x,y)=>S.limb([x,y],[x,y-3],1.6,1.4,GO,1).blob([[x,y-5,2.4,2.4,['#8fd8e0','#c8fff4','#ffffff','#ffffff']]],1);
    const palace=still(330,84,S=>{const C=165;
      // the reef it stands on
      const px=[];for(let x=0;x<330;x++){const a=abs(x-C),h=74-Math.max(0,1-(a/165)**2)*3+smo(x/9,3,5)*5+max(0,a-120)*.12;for(let y=R(h);y<84;y++)px.push([x,y,y<h+1?'#2f8cb4':y<h+3?'#1c6c9c':'#12548a'])}S.part(px);
      // far towers, then the galleries, then the two near towers
      for(const s of[-1,1]){const x=C+s*132;hall(S,x,64,75,8,3);roof(S,x,63,13,6);hall(S,x,53,57,5,2);roof(S,x,52,9,8);top(S,x,43)}
      for(const s of[-1,1]){hall(S,C+s*106,68,76,20,6);roof(S,C+s*106,67,24,4)}
      for(const s of[-1,1]){const x=C+s*84;hall(S,x,62,76,14,4);roof(S,x,61,21,8);hall(S,x,46,53,9,3);roof(S,x,45,15,7);hall(S,x,34,38,5,2);roof(S,x,33,10,9);top(S,x,23)}
      for(const s of[-1,1]){hall(S,C+s*58,68,76,14,4);roof(S,C+s*58,67,17,4)}
      // the great hall
      hall(S,C,58,76,44,9);roof(S,C,57,55,11);hall(S,C,40,47,30,7);roof(S,C,39,40,10);hall(S,C,24,30,17,4);roof(S,C,23,26,12);top(S,C,10);
      // the door, open and full of light, with steps going down
      S.part((()=>{const o=[];for(let y=60;y<=77;y++)for(let x=-9;x<=9;x++){const a=abs(x),in_=y>65?a<7:hyp(x,y-66)<7;o.push([C+x,y,in_?(a<4&&y>63?'#ffffff':'#fff2a8'):a>8?RD[0]:RD[x<0?2:1]])}return o})(),1);
      for(let j=0;j<5;j++)S.part(Array.from({length:23+j*5},(_,i)=>[C-11-j*2.5+i,77+j,j%2?'#a8c8e0':'#eef8fc']));
      S.blob([[C,53,4.6,3.4,GO]],1);S.part([[C-1,53,RD[1]],[C,53,RD[1]],[C+1,53,RD[1]],[C,52,RD[2]],[C,54,RD[1]]]);
      // coral trees by the walls
      for(const[x,h,s,r]of[[112,11,1,RD],[218,12,-1,RD],[44,14,1,['#6a4aa8','#9a78d8','#c8a8f4','#ecdcff']],[288,13,-1,['#6a4aa8','#9a78d8','#c8a8f4','#ecdcff']],[12,16,1,RD],[318,16,-1,RD]]){S.limb([x,80],[x,80-h*.6],3,2.4,r,1).limb([x,80-h*.5],[x-4,80-h*.9],2.2,1.6,r,1).limb([x,80-h*.6],[x+3*s,80-h*1.1],2.2,1.6,r,1).limb([x-2,80-h*.6],[x-6,80-h*.62],1.8,1.4,r).limb([x+2,80-h*.7],[x+6,80-h*.8],1.8,1.4,r)}
    });
    // fish in shoals: [middle x, y, width, height, how many, colours, which way]
    const SH=[[-92,17,52,14,17,['#ffffff','#a8ecf4','#4ab4d8'],1],[84,12,46,13,15,['#fff0b0','#ffbe5a','#e07a3a'],-1],[-196,30,50,18,15,['#ffd9e6','#ff8fb4','#c85a90'],1],[188,26,54,16,16,['#ffffff','#a8ecf4','#4ab4d8'],-1]],dot=new Map();
    for(const[cx,cy,w,h,n,c,d]of SH)for(let i=0;i<n;i++){const t=i/(n-1)-.5,x=R(cx+t*w+(rnd(i,3,1)-.5)*6),y=R(cy+sin(t*PI*1.6)*h*.5*d+(rnd(i,7,2)-.5)*h*.55);for(const[a,b,k]of[[0,0,1],[1,0,0],[2,0,1],[3,0,1],[1,1,2],[2,1,1],[-1,0,2],[-2,-1,2],[-2,1,2]])dot.set((x+a*d)+','+(y+b),c[k])}
    // a sea turtle on its way
    const TU=['.......ggg......','......gGgGgg....','.....gGGgGGgg.ll','.ll.gGgGGgGggllk','..lllggGgGggglll','...lll.bbbbb.ll.','.....ll..lll....','......ll...ll...'],TC={g:'#1f7f86',G:'#58c4a8',l:'#a8e8c0',b:'#e8f0c0',k:'#103048'};TU.forEach((r,j)=>[...r].forEach((k,i)=>k!=='.'&&dot.set((-34-20+i)+','+(11+j),TC[k])));
    const W=['#0c3e74','#0f5088','#13679c','#1a83b2','#2ba4c6','#58c8d8','#a0ecea'];
    HOME_MORE.view.ryuguwall=1;FL.ryuguwall=(x,y)=>{const X=x-480,p=y<84?palace(X+165,y):null;if(p)return p;const f=dot.get(X+','+y);if(f)return f;
      // the top of the water, a net of light
      if(y<7){const q=abs(sin(X*.11+y*.5+sin(X*.047)*2))*abs(sin(X*.073-y*.7+2));if(q<.16-y*.018)return'#f0fffc';if(q<.34-y*.03)return'#c4f8f0'}
      if(y>=78){// calm below: soft weed and sand hills, dark on dark
        const h=92+sin(X*.031)*5+sin(X*.013+1)*7;if(y>h)return y<h+1?'#1a6c9e':md(X*3+y*7,29)===0?'#1a6a9a':'#11528a';
        const k=md(X,46)-23,b=F(X/46),t=rnd(b,5,3)*12;if(y>82+t&&abs(k-sin(y*.22+b)*2.4)<1.7)return'#165e94';return y>86?W[1]:W[2]}
      // shafts of light that lean, and a glow round the palace
      const s=X-y*.55,m=sin(s*.052)+sin(s*.021+1.3)*.8,l=m>.75?.13:m>.35?.06:0,g=max(0,1-hyp(X/150,(y-40)/62))*.3;
      return ramp(W,max(0,.86-y/92)+l*(1-y/100)+g-.05,x,y,.55)};
  }

  // ================= floor: sand of ground pearls, with the light of the waves running over it =================
  FL.ryugufloor=(x,y,d)=>{const X=x-480;
    if(d<4)return d<1?'#ffe99a':d<2?'#f0bd48':d<3?(md(X,8)<4?'#2cb4bc':'#167f98'):'#8a7ab0';
    const p=persp(x,d),far=p.pv>.16,wu=p.u*1.15,wv=p.v*1.15,u=wu+sin(wv*2.6+wu*.7)*.22,v=wv+sin(wu*2.3+1)*.2,w=smo(p.u*.5+3,p.v*.5+7,4);
    // pearls, shells and small stars left on the sand
    const gu=F(p.u*.62+40),gv=F(p.v*.62+40),q=rnd(gu,gv,9);if(q>.88&&d>10){const du=(p.u*.62+40-gu-.5)/p.pu/.62,dv=(p.v*.62+40-gv-.5)/p.pv/.62,s=min(4,1.8+d/30),z=hyp(du,dv);
      if(q>.965){if(z<s)return du+dv<-s*.5?'#ffffff':du+dv>s*.6?'#ffb8d0':'#d4fff6';if(z<s+1.1)return dv>0?'#c0a4ac':'#e8d2d0'}
      else if(q>.93){const n=atan2(dv,du),k=s*(.62+.5*abs(cos(n*2.5+.4)))*1.2;if(z<k)return z<k*.4?'#ffc0ae':'#ff8a7a';if(z<k+1&&dv>0)return'#d0b4a8'}
      else if(dv<s*.7&&dv>-s&&abs(du)<s*(1-(dv+s)/(s*4))&&hyp(du,dv-s*.5)<s*1.4)return md(F(du+20),2)?'#ffd8e2':'#f4a8c0'}
    // the net of light: thin lines that bend, brighter where they meet
    let a=9,b=9,c=9;const cu=F(u),cv=F(v);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const r=hyp(cu+i+rnd(cu+i+90,cv+j+90,1)-u,cv+j+rnd(cu+i+90,cv+j+90,2)-v);if(r<a){c=b;b=a;a=r}else if(r<b){c=b;b=r}else if(r<c)c=r}
    const e=b-a,th=.035+max(p.pv*.5,p.pu*.35),lit=c-a<.3;if(!far&&e<(lit?th*1.5:th))return lit?'#fffdf4':'#fbeee4';if(e<th*(far?1.2:2.2))return'#eedcd6';
    // ripples in the sand between them
    const rip=md(p.v*3.1+sin(p.u*1.7)*.35+w*2,1)<.2&&p.pv<.09;
    if(!far&&rnd(x,y,4)>.985)return rnd(x,y,5)>.5?'#ffffff':'#b8ece4';
    return rip?(w>.5?'#d2bac2':'#c4b0c4'):w>.5?'#e2ccca':w>.3?'#dbc4c8':'#d0bccb'};

  // ================= rug: one great scallop shell, rose at the hinge and pearl at the edge =================
  RUG.shellrug=(u,v,r,a)=>{
    // the hinge is at the back, the fan opens toward you
    const hx=0,hy=-.8,dx=u-hx,dy=v-hy,z=hyp(dx*.86,dy),n=atan2(dx*.86,dy),lim=1.36,N=11,k=(n/lim+1)/2*N,i=F(k),q=k-i-.5;
    if(abs(u)<.3&&v<-.68&&v>-.92)return v>-.72?'#c06a8c':v<-.88?'#fff0f4':abs(u)>.26?'#d88aa4':u<0?'#ffd0dc':'#f4a8c0'; // the two ears
    if(abs(n)>lim)return null;const top=1.6+.09*cos(q*PI)-.1*abs(n)-.17*n*n*.9,t=z/top;if(t>1)return null;
    if(t>.965)return'#b8809c';if(t>.93)return'#ffffff';
    if(abs(q)>.42)return t>.4?(t>.7?'#a48ac0':'#c06a90'):'#b85a80';
    const b=[.2,.34,.47,.6,.72,.83,.93].findIndex(e=>t<e),C=[['#ff8a9c','#e8607e','#c84a70'],['#ffb0bc','#ff8ca4','#dc6a8c'],['#ffd2d8','#ffaebf','#e48ca8'],['#fff0ee','#ffd0d6','#ecaac0'],['#ffffff','#f6e6f4','#d4bce0'],['#e8fff8','#c4f4ea','#98d0d8'],['#ffffff','#fff4fa','#dccaea']][b<0?6:b];
    return q<-.14?C[0]:q<.2?C[1]:C[2]};

  // ================= bed: a giant clam that has opened its shell for you =================
  FR.clambed=8;PACE.clambed=5;TOY.clambed='sparkle';GLOW.clambed={c:['#b8fff2','#ffd9ea','#b8fff2'],y:44,r:66};
  A.clambed=[120,98,(S,X,G,room,K)=>{const f=K.f,q=f/8*2*PI,OUT=['#54509c','#8a86d0','#beb8f0','#ecdcff'];
    // the upper shell stands open behind: seven flutes, mother-of-pearl inside
    const hx=X,hy=G-22,N=7,LIM=1.42;
    const fan=(w,h,paint,sep)=>fill(S,X-57,G-96,X+57,hy+6,(x,y)=>{const u=(x-hx)/w,v=(hy-y)/h,r=hyp(u,v),n=atan2(u,v);if(abs(n)>LIM)return null;const k=(n/LIM+1)/2*N,p=k-F(k)-.5,e=.9+.1*sqrt(max(0,1-(p/.5)**2));return r>e?null:paint(r/e,p,n,x,y)},sep);
    fan(54,72,(r,p,n)=>r>.96?OUT[3]:abs(p)>.4?OUT[0]:p<0?OUT[2]:OUT[1],1);
    fan(50.5,67,(r,p,n,x,y)=>{if(r>.965)return'#ffffff';if(abs(p)>.44)return r>.5?'#b49cd4':'#d07aa0';
      const g=md(r*8-f/8+abs(n)*.6,8),glint=abs(md(r*3+n*.8-f/8*1,1)-.5)<.035&&r>.4;if(glint)return'#ffffff';
      const C=r<.34?['#ff9ab0','#f07898','#d05c88']:r<.5?['#ffc0cc','#ffa0b8','#e080a4']:r<.64?['#ffe0e6','#ffc8d6','#e4a4c4']:r<.77?['#fffaf8','#f8e6f0','#d4bce0']:r<.88?['#e4fff6','#c0f2e8','#9ccfdc']:['#ffffff','#e8e0fc','#bcb0e4'];
      const z=p*1.1+n*.25;return C[z<-.16?0:z<.24?1:2]},1);
    // pearls along the edge of the shell, one on each flute
    for(let i=0;i<N;i++){const n=((i+.5)/N*2-1)*LIM;pearl(S,hx+sin(n)*51,hy-cos(n)*68.5,i===3?3.4:2.3)}
    // the bed: a thick quilt of coral silk, a sheet of turquoise with a wave of foam, two pillows
    S.blob([[X,G-25,46,10,['#b8567e','#e884a0','#ffb4c4','#ffe0e6']]],1);
    S.blob([[X,G-30,43,9,CO]],1,(x,y,t)=>{const a=md(x-X+(y-G)*1.6,12),b=md(x-X-(y-G)*1.6,12);return a<1&&b<1?'#ffe99a':a<1||b<1?CO[max(0,t-1)]:null});
    fill(S,X-44,G-39,X+16,G-20,(x,y)=>{const u=(x-X)/42,v=(y-G+29.4)/9.2;if(u*u+v*v>1)return null;const e=X-4+sin((y-G)*.8)*2.4+(y-G+30)*.5;if(x>e)return null;if(x>e-2)return'#ffffff';if(x>e-4)return GLO;const w=md(x+sin(y*.9)*2,11);return w<1?TE[3]:TE[v<-.5?3:v<.15?2:v<.65?1:0]},1);
    S.blob([[X+22,G-38,12,6.6,PE]],1).blob([[X+31,G-34,11,6,['#8fc4cc','#bcecec','#e6fffa','#ffffff']]],1);for(const[x,y]of[[X+42,G-34],[X+11,G-40]])S.blob([[x,y,1.8,1.8,GD]],1);
    S.part([[X+19,G-39],[X+20,G-40],[X+21,G-39],[X+22,G-40],[X+23,G-39],[X+24,G-40],[X+25,G-39]].map(([a,b])=>[a,b,CO[2]]));
    // the pearl it kept for a hundred years
    const px=X-20,py=G-45+R(sin(q)*.6);S.blob([[px,py,8,8,['#86bcd8','#b8f4ee','#ecfffb','#ffffff']]],1,(x,y,t,nx,ny)=>{const l=nx*.6+ny*.8;return hyp(nx+.4,ny+.45)<.26?'#ffffff':l>.78?'#c89ad8':l>.55?'#ffbcd4':null});
    // the lower shell in front, its lip in waves
    const lip=x=>{const u=(x-X)/56;return G-22-8*u*u-3.4*abs(cos((x-X)/56*PI*3.5))+1.6};
    fill(S,X-56,G-38,X+56,G-1,(x,y)=>{const u=(x-X)/56,l=lip(x),v=(y-l)/(G-1-l);if(y<l||abs(u)>1)return null;const w=sqrt(max(0,1-Math.pow(v,2.2)*.72));if(abs(u)>w)return null;if(y<l+1.4)return'#ffffff';if(y<l+3)return'#ffd2e0';
      const k=u/w*3.5+3.5,p=k-F(k)-.5;if(abs(p)>.42)return OUT[0];const ring=abs(md(v*4.2,1)-.5)<.09,z=p*1.2+u*.5+v*.35;return OUT[max(0,(z<-.3?3:z<.28?2:1)-(ring?1:0))]},1);
    // gold feet, coral and a starfish at its side
    for(const s of[-1,1]){S.blob([[X+s*26,G-3,6,3,GD]],1)}
    S.limb([X-50,G-1],[X-51,G-10],4,3,CO,1).limb([X-51,G-8],[X-56,G-16],2.6,2,CO,1).limb([X-51,G-9],[X-48,G-19],2.6,2,CO,1).limb([X-49,G-14],[X-44,G-17],2,1.6,CO,1).limb([X-54,G-13],[X-57,G-12],1.8,1.4,CO,1);
    S.map(['...a...','...b...','.abbba.','..bcb..','.bb.bb.','.b...b.'],{a:'#ffe99a',b:'#f0a848',c:'#fff4c8'},X+38,G-11,1);
    // bubbles
    const o=[];for(const[x,t0,h,b]of[[-34,0,34,1],[8,.35,30,0],[44,.6,42,1],[-6,.8,36,0]]){const t=(f/8+t0)%1,bx=X+x+sin(t*7+x)*1.6,by=G-44-t*h;if(b&&t<.8)o.push([bx,by-1.4,'#ffffff'],[bx-1.4,by,GLO],[bx+1.4,by,'#86dce4'],[bx,by+1.4,'#86dce4']);else o.push([bx,by,'#ffffff'])}air(S,o);
    twinkle(S,...[[px-3,py-4],[X+30,G-66],[X-36,G-62],[X,G-88]][f>>1],1+f%2,'#d8fff8');
  }];

  // ================= light: an anglerfish who is shy, with a lamp that is not =================
  FR.anglerlamp=8;PACE.anglerlamp=5;TOY.anglerlamp='pop';GLOW.anglerlamp={c:['#c8fff0','#fff6c0'],y:52,r:58};
  A.anglerlamp=[72,82,(S,X,G,room,K)=>{const f=K.f,q=f/8*2*PI,b=R(sin(q)*1.2),AN=['#2c2a6c','#4a50a8','#7084dc','#b4ccff'],cy=G-28+b,FI=['#a83a68','#e8649c','#ff9cc2','#ffdcea'];
    // it floats over a golden shell on a foot of coral rock
    S.blob([[X,G-4,17,4.4,['#3c3a78','#6460a8','#9490d4','#ccc8f8']]],1);S.blob([[X,G-9,11,3.4,GD]],1,(x,y,t)=>md(x-X,4)===0?GD[0]:null);
    S.limb([X-13,G-5],[X-15,G-14],3,2.2,CO,1).limb([X-14,G-10],[X-19,G-14],2.2,1.6,CO,1).limb([X+13,G-5],[X+15,G-11],2.6,2,CO,1);
    air(S,[[X-4,G-12-b,GLO],[X+3,G-13-b,GLO],[X,G-12-b,'#ffffff']],1);
    // the tail fin and the back fin, each with light veins
    const w=sin(q)*2;poly(S,[[X-18,cy],[X-32,cy-13+w],[X-28,cy-1+w*.5],[X-33,cy+11+w],[X-17,cy+5]],(x,y)=>md(R((y-cy-w)*1.1+(x-X)*.12),4)===0?FI[3]:x<X-27?FI[2]:FI[1],1);
    poly(S,[[X-13,cy-12],[X-16,cy-23+w*.4],[X-7,cy-20],[X-3,cy-25+w*.3],[X+1,cy-14]],(x,y)=>md(R(x-X-(y-cy)*.25),4)===0?FI[3]:y<cy-19?FI[2]:FI[1],1);
    // the round body, spots that shine
    S.blob([[X,cy,20,16.5,AN]],1,(x,y,t,nx,ny)=>ny>.42&&nx>-.5?['#7c8ad0','#a8b8f0','#d4e0ff','#ffffff'][min(3,t+1)]:null);
    [[-11,-5],[-7,-9],[-13,1],[-3,-12],[-8,-2]].forEach(([x,y],i)=>{const on=md(f+i*2,8)<4;S.part([[X+x,cy+y,on?'#ffffff':GLO],[X+x+1,cy+y,on?GLO:'#7fd8e0']])});
    // a great smile with two small teeth, big eyes, rosy cheeks
    const M=[];for(let i=-1;i<=15;i++){const y=cy+6-Math.pow((i-7)/8,2)*3.4;M.push([X+i,y+.4,'#1c1a4c'],[X+i,y+1.4,i>1&&i<13?'#b84a78':'#1c1a4c'])}S.part(M);dots(S,'#ffffff',[X+3,cy+6],[X+3,cy+7],[X+11,cy+6],[X+11,cy+7]);
    const shut=f===5;for(const[x,r]of[[3,4.6],[14,4]]){if(shut){S.part([-2,-1,0,1,2].map(i=>[X+x+i,cy-3+(abs(i)<2?1:0),'#1c1a4c']))}else{S.blob([[X+x,cy-3,r,r+.6,['#c4d4f4','#e8f0ff','#ffffff','#ffffff']]],1);S.blob([[X+x+1,cy-3.6,2.7,3.2,['#141240','#1c1a58','#2c3a90','#2c3a90']]]);dots(S,'#ffffff',[X+x,cy-5],[X+x+1,cy-5],[X+x,cy-4]);dots(S,'#6adcf0',[X+x+2,cy-2])}}
    dots(S,'#ff9cc2',[X-4,cy+2],[X-3,cy+2],[X-2,cy+2],[X-3,cy+3],[X+18,cy+2],[X+17,cy+3]);
    poly(S,[[X-6,cy+4],[X-15,cy+7-w],[X-13,cy+13-w],[X-4,cy+9]],(x,y)=>md(R(y-cy+w+(x-X)*.3),3)===0?FI[3]:FI[2],1);
    // the rod with its lamp: a pearl of light in a small golden crown
    const lx=X+17+R(sin(q+1)),ly=G-61+R(cos(q)*.8);tube(S,[[X-1,cy-15],[X+1,cy-27],[X+7,cy-35],[X+14,cy-36],[lx,ly-7]],2.2,AN);S.blob([[lx,ly-5.6,3.6,2,GD]],1);
    S.blob([[lx,ly,6,6,['#8fe8dc','#ccfff0','#fffbd8','#ffffff']]],1);S.part([[lx-2,ly-2,'#ffffff'],[lx-1,ly-3,'#ffffff']]);
    const o=[];for(let i=0;i<8;i++){const a=i*PI/4+(f%2)*PI/8,r=9+(f%2);o.push([lx+cos(a)*r,ly+sin(a)*r,i%2?'#fff6c0':GLO])}air(S,o,1);
    const t=f/8;air(S,[[X+27+sin(t*6),cy+2-t*16,'#ffffff'],[X+28+sin(t*6+2),cy-8-t*10,GLO]],1);
  }];

  // ================= decor: the gate of the palace, and the water behind it is another sea =================
  FR.ryugugate=10;PACE.ryugugate=5;TOY.ryugugate='splash';GLOW.ryugugate={c:['#a8fff0','#c8f4ff'],y:28,r:56};
  A.ryugugate=[118,106,(S,X,G,room,K)=>{const f=K.f,q=f/10*2*PI,RF=['#0b4a62','#12808e','#2cb8b8','#8af0dc'],ST=['#6c7cb0','#a4b8dc','#d8e8f6','#ffffff'];
    // three fish on their way round: out through the gate, up past the roof and in again from behind
    const at=t=>{const a=t*2*PI;return[X+sin(a)*46*(cos(a)>0?1:.96)-0,G-26-(cos(a)<0?-cos(a)*8:cos(a)*-3),cos(a)>0?1:-1,cos(a)>0]},FS=[[0,OR],[.36,PI2],[.7,BL]].map(([o,c])=>[...at((f/10+o)%1),c]);
    for(const[x,y,d,front,c]of FS)if(!front)fish(S,x,y,d,c,1);
    const roof=(y,w,h)=>{const px=[];for(let x=-w-3;x<=w+3;x++){const a=abs(x)/w;if(a>1.05)continue;const lift=Math.pow(a,4)*9,b=R(y-lift),t=R(y-h*Math.pow(max(0,1-a),1.35)-lift-3);for(let v=t;v<=b;v++){const k=md(x+300,6),e=b-v;px.push([X+x,v,e<1?'#a86a20':e<2?(k<3?'#ffe99a':'#f0bd48'):v===t?'#d4fff2':v===t+1?RF[3]:k===0?RF[0]:RF[k===1?(x<w*.4?3:2):k<4?(x<w*.5?2:1):x<-w*.4?2:1]])}}
      S.part(px,1);for(const s of[-1,1]){S.limb([X+s*w,y-10],[X+s*(w+4),y-16],3,1.6,GD,1);S.blob([[X+s*(w+4),y-17,1.7,1.7,GD]],1)}};
    // the stone foot with its arch
    const arch=(x,y,r)=>y>G-22?abs(x-X)<r:hyp(x-X,(y-G+22)*.95)<r;
    fill(S,X-40,G-40,X+40,G-1,(x,y)=>{const w=36+max(0,(y-G+40))*.07;if(abs(x-X)>w)return null;const j=y-G+40,row=F(j/6),c=md(x-X+row*7+70,14);if(j<2)return'#ffffff';if(md(j,6)===0||c===0)return ST[0];return ST[(x<X-w*.5?3:x<X+w*.35?2:1)-(rnd(F((x-X+row*7+70)/14),row,8)>.7?1:0)]},1);
    fill(S,X-22,G-46,X+22,G-1,(x,y)=>arch(x,y,20.5)?(arch(x,y,18.6)?GD[1]:x+y<X+G-34?GD[3]:GD[2]):null,1);
    // the water in it: rings of light that open outward
    fill(S,X-18,G-42,X+18,G-1,(x,y)=>{if(!arch(x,y,17))return null;const d=hyp(x-X,(y-G+18)*.85),w=md(d-f*.8+sin(atan2(y-G+18,x-X)*3+q)*.8,8);if(d<5)return'#ffffff';if(w<1)return'#eafffb';if(d<9)return'#c4fff4';return d<13?(w<4?'#8af0e4':'#5cdcdc'):w<4?'#36b8cc':'#1f94b8'},1);
    // steps, spilling light
    for(let j=0;j<3;j++)S.part(Array.from({length:40+j*7},(_,i)=>[X-20-j*3.5+i,G-3+j,j===0?'#eafffb':ST[2-j]]));
    // the hall over it: coral pillars, lattice windows with lamps behind them
    const hall=(y0,y1,w,n)=>{fill(S,X-w,y0,X+w,y1,(x,y)=>{const u=x-X+w,p=2*w/n,k=md(u,p),j=y-y0;if(j===0)return CO[0];if(j===1)return GD[2];if(j===y1-y0)return GD[1];if(k<3.2||u>2*w-3)return CO[k<1?3:k<2?2:1];if(j===2)return'#8c5a9c';return md(R(k),3)===0||md(j,3)===0?CO[0]:k<p*.62?'#fffbd0':'#ffe07c'},1)};
    hall(G-80,G-58,21,3);hall(G-54,G-41,33,5);S.part(Array.from({length:75},(_,i)=>[X-37+i,G-41,i%4<2?GD[3]:GD[2]]),1);S.part(Array.from({length:75},(_,i)=>[X-37+i,G-40,CO[i<30?2:1]]));
    roof(G-53,50,13);roof(G-79,36,13);
    // name plate: a pearl on blue between golden waves
    S.part((()=>{const o=[];for(let y=0;y<13;y++)for(let x=0;x<21;x++)o.push([X-10+x,G-62+y,y===0||x===0?GD[3]:y===12||x===20?GD[1]:y===1||x===1||y===11||x===19?GD[2]:'#14407c']);return o})(),1);pearl(S,X,G-56,3.2,0);for(const s of[-1,1])S.part([[5,1],[6,0],[7,0],[8,1],[7,2],[5,2],[6,3],[4,3]].map(([a,b])=>[X+s*a,G-57+b,GD[3]]));
    // top of the roof: a great pearl held by two golden fish tails
    S.limb([X,G-94],[X,G-97],4,3,GD,1);{const M=['....h...hh','....hh.hh.','.....hhhm.','......hm..','......hmm.','..h..hhmd.','.hhhhhmmd.','hkhhhmmdd.','hhhhhmmd..','.hhmmmd...'],k={h:GD[3],m:GD[2],d:GD[1],k:'#5a2c14'};S.map(M.map(r=>[...r].reverse().join('')),k,X-21,G-101,1).map(M,k,X+12,G-101,1)}pearl(S,X,G-100,3.6);
    // lanterns at the eaves, swaying
    for(const s of[-1,1]){const w=R(sin(q+s)*1),x=X+s*41;S.part([[x,G-57,GD[1]],[x,G-56,GD[1]],[x+w*.5,G-55,GD[1]]],1);S.blob([[x+w,G-49,4.4,5,['#e0605c','#ff8a6c','#ffd08c','#fff6c8']]],1,(a,b)=>md(b-G+90,3)===0?'#ff9a74':null);S.part([[x+w-1,G-44,GD[2]],[x+w,G-44,GD[2]],[x+w+1,G-44,GD[2]],[x+w,G-43,CO[2]],[x+w,G-42,CO[2]],[x+w,G-41,CO[1]]],1)}
    // coral and weed at the foot
    const co=(x,h,s,r)=>S.limb([x,G-1],[x,G-h*.6],4,3,r,1).limb([x,G-h*.5],[x-s*6,G-h*.9],2.8,1.8,r,1).limb([x,G-h*.6],[x+s*4,G-h*1.2],2.8,1.8,r,1).limb([x-s*3,G-h*.72],[x-s*2,G-h*1.1],2,1.4,r,1);
    co(X-45,15,1,CO);co(X+46,13,-1,['#6a3aa0','#9a68d0','#c8a0f4','#f0dcff']);S.blob([[X+38,G-3,5,3.4,LAV],[X-37,G-3,4.4,3,LAV]],1);
    for(const[x,y,d,front,c]of FS)if(front)fish(S,x,y,d,c,1);
    const o=[];for(const[x,t0]of[[-8,0],[9,.5],[-48,.3],[50,.75]]){const t=(f/10+t0)%1;o.push([X+x+sin(t*6+x)*1.5,G-12-t*40,'#ffffff'],[X+x+1+sin(t*6+x)*1.5,G-11-t*40,GLO])}air(S,o);
  }];

  // ================= on the wall: a round window with a golden frame. Wait, and the whale goes by =================
  FR.porthole=12;PACE.porthole=7;TOY.porthole='splash';GLOW.porthole={c:'#8ce8f4',y:34,r:40};
  A.porthole=[76,76,(S,X,G,room,K)=>{const f=K.f,cx=X,cy=G-37,r=26,q=f/12*2*PI;
    fill(S,cx-34,cy-34,cx+34,cy+34,(x,y)=>{const d=hyp(x-cx,y-cy),l=(x-cx+y-cy)/d;if(d>33.4)return null;if(d>31.6)return l<0?GD[3]:GD[1];if(d>28.4)return l<-.8?'#fff6cc':l<.2?GD[2]:GD[1];return d>26.6?(l<0?GD[0]:GD[3]):null},1);
    // the sea: light above, deep below
    const inn=(x,y)=>hyp(x-cx,y-cy)<=r+.6,W=['#0b2c66','#0f4486','#1566a6','#1f8cc0','#3cb8d6','#84e4e8'];
    fill(S,cx-r-1,cy-r-1,cx+r+1,cy+r+1,(x,y)=>{if(!inn(x,y))return null;const s=(x-cx)+(y-cy)*.7+sin(q)*2,ray=abs(md(s,19)-9)<2.6?.14:abs(md(s+6,27)-9)<1.6?.09:0;return ramp(W,.94-(y-cy+r)/(2*r)+ray*(1-(y-cy+r)/(2.6*r)),x,y,.5)});
    // the whale: she comes from the right, fills the window with her eye and her smile, and is gone
    const p=(f-1)/9;if(p>=0&&p<=1.05){const wx=cx+62-p*124,wy=cy+3-sin(p*PI)*3,T=pxSheet(S.W+140,S.H+20),ox=70,oy=10,B=['#1c3a7c','#2c5cac','#4a8cd8','#90ccfa'],BE=['#8cb0dc','#c4dcf4','#f0f8ff','#ffffff'],tl=sin(q*2)*3;
      const bx=wx+ox,by=wy+oy;T.limb([bx+14,by-1],[bx+29,by-3+tl*.4],16,6,B).limb([bx+28,by-3+tl*.4],[bx+36,by-6+tl],5,3,B);poly(T,[[bx+34,by-5+tl],[bx+45,by-14+tl],[bx+42,by-5+tl],[bx+47,by+2+tl]],(x,y)=>y<by-5+tl?B[3]:B[1],1);
      T.blob([[bx,by,24,13.5,B]],0,(x,y,t,nx,ny)=>ny>.3-nx*.12&&nx<.62?(md(x+R(y*.4)+400,4)===0?BE[0]:BE[ny>.8?1:2]):null);
      T.part([[bx-22,by+3],[bx-19,by+4],[bx-16,by+4.6],[bx-13,by+4.4],[bx-10,by+3]].flatMap(([a,b])=>[[a,b,B[0]],[a+1,b,B[0]],[a+2,b,B[0]]]));T.part([[-13,-1],[-12,-1],[-13,0],[-12,0],[-13,1],[-12,1]].map(([a,b])=>[bx+a,by+b,'#0c1838']));T.part([[bx-13,by-1,'#ffffff'],[bx-10,by+2,'#ff9cbc'],[bx-9,by+2,'#ff9cbc']]);
      poly(T,[[bx-4,by+6],[bx+9,by+6],[bx+12,by+17+tl*.6],[bx+4,by+13+tl*.6]],(x,y)=>x<bx+3?B[2]:B[1],1);T.part([[-6,-9],[-2,-10],[4,-9],[9,-6],[1,-7]].map(([a,b])=>[bx+a,by+b,'#d8f2ff']));
      const o=[];T.g.forEach((row,y)=>row.forEach((c,x)=>c&&inn(x-ox,y-oy)&&o.push([x-ox,y-oy,c])));S.part(o,1)}
    // small fish when she is not there
    for(const[x0,y0,o,k]of[[-10,-9,.1,1],[-3,-5,.1,1],[-14,-3,.1,0],[8,13,.55,0],[15,9,.55,1]]){const x=R(cx+x0+(md(f/12+o,1)-.5)*34),y=R(cy+y0+sin(q+x0)*1);if(p>=0&&p<.9)continue;const c=k?['#ffe99a','#f0a848']:['#ffc4d8','#f07aa4'];S.part([[x,y,'#ffffff'],[x-1,y,c[0]],[x-2,y,c[0]],[x-1,y-1,c[0]],[x-1,y+1,c[1]],[x-2,y+1,c[1]],[x-3,y,c[1]],[x-4,y-1,c[0]],[x-4,y+1,c[1]]].filter(([a,b])=>inn(a,b)),1)}
    // sea bed at the foot of the window
    fill(S,cx-r,cy+14,cx+r,cy+r+1,(x,y)=>inn(x,y)&&y>cy+19+sin(x*.25)*1.6?(y<cy+20.5+sin(x*.25)*1.6?'#2c78b0':'#123f7c'):null);
    S.part([[-14,20],[-14,19],[-14,18],[-13,17],[-15,17],[-15,16],[-12,16],[-14,16]].map(([a,b])=>[cx+a,cy+b,CO[2]]));
    // light on the glass, bolts of pearl, a shell over the top
    S.part([[-19,-9],[-18,-11],[-17,-13],[-16,-14],[-15,-15],[-20,-7],[-15,-9],[-14,-10],[-13,-11]].map(([a,b])=>[cx+a,cy+b,'#e4ffff']));
    for(let i=0;i<8;i++){const a=i*PI/4+PI/8;pearl(S,cx+cos(a)*30,cy+sin(a)*30,2)}
    S.blob([[cx,cy-30,8,4.4,['#c0587c','#ff8ca4','#ffc4d0','#fff4f4']]],1,(x,y,t)=>md(x-cx+30,4)===2?'#d8708c':null);pearl(S,cx,cy-27,2);
    for(const s of[-1,1])S.limb([cx+s*9,cy+32],[cx+s*3,cy+34],3,2.4,CO,1).limb([cx+s*8,cy+32],[cx+s*14,cy+31],2.6,1.8,CO,1);
  }];

  // ================= from the ceiling: jellyfish that carry the light =================
  FR.jellychandelier=8;PACE.jellychandelier=5;TOY.jellychandelier='bell';GLOW.jellychandelier={c:['#b8fff2','#ffd4ec','#c4d8ff'],y:-24,r:64};
  A.jellychandelier=[110,52,(S,X,G,room,K)=>{const f=K.f,q=f/8*2*PI;
    S.blob([[X,G+1,9,2.6,GD]],1);S.limb([X,G+1],[X,G+7],2,2,GD,1);
    // golden arms like waves, with pearls strung between them
    for(const s of[-1,1]){tube(S,[[X+s*2,G+7],[X+s*12,G+10],[X+s*22,G+7],[X+s*32,G+3],[X+s*42,G+5]],2.4,GD);tube(S,[[X+s*12,G+10],[X+s*18,G+13],[X+s*23,G+11]],2,GD);
      for(let i=1;i<9;i++){const t=i/9,x=X+s*(4+t*37),y=G+8+t*-3+sin(t*PI)*6;S.part([[x,y,i%2?'#ffffff':'#ffd2e4'],[x,y+1,i%2?GLO:'#e8a0c0']],1)}}
    const J=[[X-42,G+15,7.4,['#8a5cc8','#c49cf0','#ecd8ff','#ffffff'],0,13],[X+42,G+15,7.4,['#8a5cc8','#c49cf0','#ecd8ff','#ffffff'],3,13],[X-23,G+19,8.4,['#d05c94','#ff9cc4','#ffd8e8','#ffffff'],5,14],[X+23,G+19,8.4,['#d05c94','#ff9cc4','#ffd8e8','#ffffff'],1,14],[X,G+18,12.6,['#2c94b8','#6cdcdc','#c0fff2','#ffffff'],2,20]];
    for(const[x,y0,r,C,o,n]of J){const pu=sin(q-o*PI/4),y=y0+pu*.8,rx=r+pu*.9,ry=r*.82-pu*.6,rim=y+2;
      const A2=[];for(const k of[-.78,-.42,0,.42,.78])for(let j=0;j<n-(abs(k)>.6?3:0)-(k?0:2);j++){const a=x+k*rx*(1-j*.012)+sin(q-j*.55+k*4+o)*(.3+j*.09),w=k===0||abs(k)<.5&&r>10?1:0;for(let u=-w;u<=w;u++)if(rim+j<G+50)A2.push([a+u,rim+j,j%4===3?'#ffffff':u<0?C[2]:u>0?C[1]:j>n*.6?C[1]:C[2]])}S.part(A2,1);
      fill(S,x-rx-1,y-ry-1,x+rx+1,y+5,(a,b)=>{const u=(a-x)/rx,v=(b-y)/ry,hem=y+2.2+abs(sin(u*PI*2.5))*1.4;if(abs(u)>1||b>hem||b<y&&u*u+v*v>1)return null;if(b>hem-1.2)return'#ffffff';const h=hyp(u/.55,(b-y+ry*.2)/(ry*.55));if(h<.55)return'#ffffff';if(h<1)return'#fffbe0';const l=u*.55+v*.6;return l<-.55?C[3]:l<.2?C[2]:l<.6?C[1]:C[0]},1);
      // four rings, like petals
      const t=y-ry*.52;for(const k of r>10?[-.42,-.14,.14,.42]:[-.3,.3])S.part([[x+k*rx*1.1-1,t+abs(k)*4],[x+k*rx*1.1,t-1+abs(k)*4],[x+k*rx*1.1+1,t+abs(k)*4]].map(([a,b])=>[a,b,C[1]]))}
    for(const[a,b]of[[42,8],[23,10],[0,7]])for(const s of a?[-1,1]:[1])S.part([[X+s*a,G+b-1,GD[2]],[X+s*a,G+b,GD[3]]]);
    twinkle(S,...[[X-10,G+28],[X+30,G+34],[X-32,G+32],[X+11,G+14]][f>>1],1+f%2,'#dcfff8');
  }];

  // ================= small: the box you must not open. It opens a little all the same =================
  FR.tamatebako=10;PACE.tamatebako=5;TOY.tamatebako='sparkle';GLOW.tamatebako={c:['#d8ccff','#b8fff2'],y:14,r:22};
  A.tamatebako=[36,36,(S,X,G,room,K)=>{const f=K.f,BK=['#14102c','#241c48','#3c3070','#7868b8'],up=[0,0,0,1,2,3,3,2,1,0][f],by=G-3;
    // a stand, the lacquer box with golden waves and a coral cord
    S.part((()=>{const o=[];for(let x=-13;x<=13;x++)o.push([X+x,G-3,CO[3]],[X+x,G-2,x<4?CO[2]:CO[1]]);for(const x of[-12,-11,-10,10,11,12])o.push([X+x,G-1,CO[1]]);return o})(),1);
    fill(S,X-11,by-9,X+11,by-1,(x,y)=>{const u=x-X,j=y-by+9;if(u===-11)return BK[3];if(u>9)return BK[0];const a=md(u+(F(j/3)%2)*3+30,6)-2.5,b=md(j,3),w=hyp(a,b-3);if(j>2)return abs(w-2.6)<.55?(u<2?GD[3]:GD[2]):w<1.1?GD[1]:BK[1];return j===0?GLO:BK[u<-3?2:1]},1);
    if(up)S.part(Array.from({length:21},(_,i)=>[X-10+i,by-10,i%5===2?'#ffffff':GLO]));if(up>1)S.part(Array.from({length:19},(_,i)=>[X-9+i,by-11,'#eafffb']));
    // the lid, it lifts more on the right
    fill(S,X-13,by-22,X+13,by-6,(x,y)=>{const u=x-X,j=y-(by-15)+R(up*(u+13)/20);if(abs(u)>12||j<0||j>5||j===0&&abs(u)>10)return null;if(j===5)return u<3?GD[3]:GD[1];if(j===0)return BK[3];if(abs(u)===12)return u<0?BK[3]:BK[0];if(j===1)return u<4?BK[3]:BK[2];const k=md(u+30,8);return j===3&&(k===3||k===5)||j===2&&k===4||j===4&&k===4?PK:j===3&&k===4?GD[3]:BK[u<-2?2:1]},1);
    const l=y=>y-R(up*13/20);S.part([[X-1,l(by-9),CO[3]],[X,l(by-9),CO[2]],[X+1,l(by-9),CO[1]]].concat([0,1,2,3,4,5].flatMap(j=>[[X-1,l(by-15+j),CO[3]],[X,l(by-15+j),CO[2]]])));if(up<2)S.part([[X-1,by-8],[X-1,by-7],[X,by-6],[X,by-5]].map(([a,b])=>[a,b,CO[2]]));
    S.map(['.aa.bb.','a..b..c','.ab.bc.','..bbc..'],{a:CO[3],b:CO[2],c:CO[1]},X-4,l(by-18),1);
    // the smoke: it comes out at the side, climbs and curls over; then it is gone before anyone grows old
    if(f>2){const n=f-3,o=[],L=['#9c90d8','#cfc8f6','#f4f2ff','#ffffff'];for(let k=max(0,n-4);k<=n;k++){o.push([X+11+[0,1.6,-1.4,1.2,-3,-6.4,-8][k]+sin(f+k)*.4,by-11-[0,2.6,6,10,13.6,15.4,13][k],[1.8,2.6,3.4,3.8,3.6,2.8,1.8][k],[1.6,2.2,2.8,3.2,2.8,2.2,1.6][k],L])}S.blob(o,1,(x,y,t)=>t===1&&md(x+y,2)===0?GLO:null)}
    twinkle(S,...[[X-9,by-19],[X+12,by-17],[X-13,by-7]][F(f/3.4)],f%3,'#e8dcff');
  }];

  // ================= the air: bubbles on their way up, light from above =================
  {
    const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k])),B={a:'#8ce4ee',b:'#5cb8dc',w:'#ffffff',l:'#d8fff8'};
    HOME_MORE.airs.ryugu={way:'rise',n:16,t:230,a:.9,back:'rays',ray:['#b8fff2'],pics:[pic(['.aaa.','awl.b','al..b','a...b','.bbb.'],B),pic(['.a.','awb','.b.'],B),pic(['w'],B),pic(['.aa.','aw.b','a..b','.bb.'],B),pic(['.a.','awb','.b.'],{...B,a:'#ffd2e4',b:'#e8a0c8'}),
      pic(['..aaa..','.a...b.','aww...b','aw....b','a.....b','.b...b.','..bbb..'],B),pic(['.oo..y','oWooyy','okoOy.','.OO..y'],{o:'#ff9a3a',O:'#e8662a',W:'#ffffff',k:'#5a2418',y:'#ffd86a'})]};
  }
}
