'use strict';
// Paper and ink (12/23): the room. inkwall, inkfloor, ensorug, origamiboat, andon, inkwaterfall, calligraphy, origamimobile, inkstone and the air.
// Colours as in js/wear/set-ink.js: warm paper, ink in four fixed washes, one vermilion, pale gold leaf for the glow.
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,WALL=HOME_MORE.fill,{PI,sin,cos,round:R,floor:F,ceil,abs,hypot:hyp,max,min,sqrt,pow,atan2}=Math,rad=PI/180;
  const{fill,poly,dots,air,tube,twinkle}=HOME_MORE.tools,{rnd,smo,md,dith,persp}=HOME_MORE.pat;
  const PA=['#b89c78','#e0caa0','#f8ecd0','#fffdf6'],IK=['#15131f','#3a3542','#78707c','#b8acac'],VR=['#8c1a1c','#d2301c','#f65a38','#ffac8a'],GD=['#8a6020','#d09a30','#f8d470','#fff6c6'],WA=['#8f8890','#c4bab8','#ece2d4','#ffffff'],LQ=['#100e18','#231f2e','#443d50','#8c8294'];
  const lin=(a,b,c)=>{const n=max(1,R(max(abs(b[0]-a[0]),abs(b[1]-a[1]))));return Array.from({length:n+1},(_,i)=>[R(a[0]+(b[0]-a[0])*i/n),R(a[1]+(b[1]-a[1])*i/n),c])};
  const box=(S,x,y,w,h,r,sep=1)=>{const o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)o.push([x+i,y+j,r[j===0||i===0?3:j===h-1||i===w-1?0:i>w*.65?1:2]]);S.part(o,sep)};
  const curve=(p,n)=>{const N=p.length-1,o=[];for(let i=0;i<=n;i++){const t=i/n*N,a=min(N-1,F(t)),k=t-a;o.push(p[0].map((_,j)=>{const A=p[max(0,a-1)][j],B=p[a][j],D=p[a+1][j],E=p[min(N,a+2)][j];return .5*(2*B+(D-A)*k+(2*A-5*B+4*D-E)*k*k+(3*B-A-3*D+E)*k*k*k)}))}return o};
  // one stroke of the brush through points [x,y,radius]: wet where it starts, its bristles part where it ends. dry: 0 none, 1 much
  const brush=(pts,seed=0,dry=.6,c=IK,f)=>{const p=curve(pts,pts.length*22),m=new Map();let s=0;p.forEach(([x,y,r],i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=hyp(dx,dy)||1,t=i/(p.length-1);if(i)s+=hyp(x-a[0],y-a[1]);
      for(let Y=F(y-r);Y<=y+r+1;Y++)for(let X=F(x-r);X<=x+r+1;X++){const u=X-x,v=Y-y,q=hyp(u,v);if(q>max(.55,r))continue;const k=X+','+Y,o=m.get(k);if(o&&o[3]<=q)continue;const w=(-u*dy+v*dx)/d/max(.55,r),lane=F((w+1)*max(1.5,r)),z=rnd(lane,seed,91);
        m.set(k,[X,Y,t>1-dry*.34*z?null:f?f(t,w,s):t>1-dry*(.3+z*.6)&&z>.45?c[2]:w<-.5&&r>1.6?c[1]:c[0],q])}});return[...m.values()].filter(q=>q[2]).map(q=>q.slice(0,3))};
  const still=(w,h,draw)=>{let g;return(x,y)=>{if(!g){const S=pxSheet(w,h);draw(S);g=S.g}const r=g[y];return r&&r[x]||null}};
  // a paper crane seen from the side, its body at (x,y), k: its size, w: the wings 1 up to -1 down, d: 1 looks right, -1 left; c: four tones; h: the colour of its head
  const crane=(S,x,y,k,w,d,c,h=VR)=>{const P=(l,q)=>poly(S,l.map(([a,b])=>[x+a*k*d,y+b*k]),q,0),u=w*11,s=(1-abs(w))*3;
    poly(S,[[-1,-1],[5,-1],[6+s,-1-u*.85]].map(([a,b])=>[x+a*k*d,y+b*k]),c[0],1);
    P([[-1,3],[-5,-2],[-12,-9]],c[1]);P([[-3,1],[-5,-3],[-12,-10]],c[3]);P([[1,3],[4.6,-2],[9,-9],[10.4,-7.6]],c[2]);poly(S,[[8,-9.4],[10,-9.4],[13.6,-4.6]].map(([a,b])=>[x+a*k*d,y+b*k]),h[1],0);
    poly(S,[[-6,-1.4],[0,-4],[6,-1.4],[0,6]].map(([a,b])=>[x+a*k*d,y+b*k]),c[2],1);P([[0,-2],[6,-1.4],[0,6]],c[1]);
    poly(S,[[-7,-1],[5,-1],[-3-s,-2-u*1.2]].map(([a,b])=>[x+a*k*d,y+b*k]),w<0?c[1]:c[3],1);P([[1,-1],[5.6,-1],[-3-s,-2-u*1.2]],w<0?c[0]:c[2])};
  const PW=['#c0aa94','#e4d4bc','#fbf2de','#ffffff'],PR=['#8c1a1c','#b8261c','#e04026','#ff7a54'],PG=['#a8742a','#d09a30','#f0c050','#fde48c'],PK=['#15131f','#2c2836','#55505f','#a098a4'];

  // ================= the wall: sliding doors, and one great ink landscape painted across all of them =================
  const W=480,DOOR=120;
  // each peak: middle, half width, height, foot, layer (0 far .. 2 near)
  const PEAKS=[[24,30,34,60,0],[70,22,26,58,0],[196,26,38,60,0],[236,20,28,58,0],[404,28,36,60,0],[452,24,28,58,0],[330,26,24,58,0],
    [48,17,40,64,1],[84,13,28,64,1],[172,15,46,65,1],[212,17,34,65,1],[428,17,42,65,1],[466,13,30,64,1],[384,12,26,64,1],[150,11,24,64,1],
    [8,20,30,71,2],[112,19,19,71,2],[246,24,16,71,2],[476,17,22,71,2],[388,18,15,71,2]];
  const TONE=[['#b8b0b0','#d4cac2','#e6dcce'],['#5a5462','#8f8790','#c4bab4'],['#15131f','#2c2836','#6c6470']];
  const CLOUD=[[-20,64,20],[8,96,26],[120,176,14],[132,214,20],[234,290,41],[250,336,35],[356,426,12],[340,408,18],[436,500,46],[96,150,48],[180,236,50],[372,440,52]];
  const front=still(W,84,S=>{
    const pine=(x,y,k,d,sd)=>{S.part(brush([[x,y,2.6*k],[x+4*d*k,y-10*k,2*k],[x-1*d*k,y-20*k,1.6*k],[x+7*d*k,y-31*k,1]],sd,.2));
      for(const[a,b,w]of[[12,-31,11],[-4,-25,9],[13,-21,11],[-8,-15,9],[10,-11,8]])for(let i=-w;i<=w;i++){const h=3.4*sqrt(1-(i/w)**2)*(.7+.5*rnd(i,sd,92));for(let j=0;j<=h;j++)S.part([[x+a*d*k+i*k,y+b*k-j,j>h-1?IK[2]:(i+j)%3===0?IK[1]:IK[0]]]);if(i%3===0)S.part([[x+a*d*k+i*k,y+b*k+1,IK[2]]])}};
    pine(18,70,1,1,3);pine(470,66,.8,-1,5);pine(248,66,.62,1,7);
    // a hermit's hut with a red lamp in the window
    poly(S,[[98,48],[112,40],[126,48]],IK[0]);S.part(lin([96,49],[128,49],IK[1]));for(let y=50;y<57;y++)for(let x=101;x<123;x++)S.part([[x,y,x===101||x===122||x===112?IK[0]:x>114&&x<120&&y>50&&y<55?VR[2]:PA[3]]]);S.part([[116,52,GD[3]],[117,52,GD[3]],[116,53,GD[2]],[117,53,GD[2]]]);
    // steps down to the water, reeds
    for(const x of[266,271,276,366,371,406,132,138])S.part(brush([[x,71,.7],[x+1,64,.6],[x+4,58+x%4,.5]],x,0));
    // a small boat, a man with a straw hat, his line in the water
    S.part(brush([[318,64,.8],[326,67,1.6],[338,67,1.6],[348,63,.7]],2,0));poly(S,[[327,56],[332,52],[337,56]],IK[0]);for(let y=56;y<66;y++)S.part([[330,y,IK[1]],[331,y,IK[0]],[332,y,IK[0]],[333,y,IK[1]]]);S.part(lin([333,60],[348,50],IK[1]));S.part(lin([348,51],[348,68],IK[3]));
    // cranes across the sun
    for(const[x,y,n]of[[232,22,0],[246,12,1],[276,27,0],[206,11,1]]){S.map(n?['k.......k','.kw...wk.','..wwwww..','....wwwwr','.........']:['....k....','...wk....','..www....','..wwwwwwr','.kk......'],{k:IK[0],w:'#ffffff',r:VR[1]},x,y)}
  });
  HOME_MORE.view.inkwall=1;
  WALL.inkwall=(x,y)=>{const X=x-480,i=md(X+W/2,W),b=md(X+DOOR/2,DOOR)-DOOR/2,a=abs(abs(b)-DOOR/2);
    // black lacquer round every door, a gold line inside it, round gold pulls
    if(y<4)return y===3?GD[1]:LQ[y===0?2:1];if(a<2)return a<1?LQ[0]:LQ[2];if(a<3)return GD[1];
    const pu=hyp(a-9,y-73);if(pu<4.5)return pu<1.5?LQ[0]:pu<2.6?LQ[2]:pu<3.5?GD[2]:y<73?GD[3]:GD[1];
    const s=y<80?front(i,y):null;if(s)return s;
    const cloud=()=>{let r=9,v=0;for(const[p,q,h]of CLOUD){const u=max(0,p+4-i,i-q+4),e=hyp(u,y-h);if(e<r){r=e;v=y-h}}return r>4.3?null:r>3.4?(v>0?'#cf9f48':'#fff2c0'):md(i*3+y*7,23)===0?'#fff2c0':v>1.5?'#ecc873':'#f4d88c'};
    // mountains, the near ones first
    for(let l=2;l>=0;l--){let best=null,bt=99;for(const[c,w,h,f,L]of PEAKS){if(L!==l)continue;for(const o of[-W,0,W]){const u=(i-c-o)/w;if(abs(u)>1)continue;const top=f-h*pow(1-pow(abs(u),1.7),.8)+(smo(i/2.4,c,93)-.5)*(l?5:3);if(y<top||y>f)continue;const t=(y-top)/h;if(y-top<bt){bt=y-top;best=[t,u,y-top,c]}}}
      if(best){const[t,u,q]=best,T=TONE[l],k=t+(dith(i,y)*.16);if(l<2){if(q<1.4)return T[0];if(k<.34)return md(i+F(y*.5)+F(u*6),5)===0?T[0]:T[1];if(k<.6)return u<-.1&&md(i-y,6)===0?T[1]:T[2];if(k<.7&&l)return'#dcd0c4'}
        else{if(q<1.2)return T[1];return q<7&&md(i*2+y,9)<2&&smo(i/4,y/3,97)>.5?T[2]:md(i-y*2,9)===0?T[1]:T[0]}}
      if(l===1){const c=cloud();if(c)return c}}
    // the red sun, the paper, and the lake: a few level strokes
    const q=hyp(i-262,y-24);if(q<13.4)return q>12.4?VR[1]:i-262+y-24<-8?'#f4623e':'#e4452a';
    if(y>58){if(y<72&&md(y,4)===0&&smo(i/11,y,94)>.52)return'#d8cbb8';if(y>70&&y<73&&smo(i/6,y,95)>.3)return'#c8bba8'}
    return smo(i/5,y/2,96)>.72?'#f3e5c6':'#f8ecd0'};

  // ================= the floor: sheets of thick handmade paper, laid like mats. Fibres, flakes of gold =================
  WALL.inkfloor=(x,y,d)=>{const p=persp(x,d),a0=p.u*.4+40,b=p.v*.62+40,J=F(b),a=a0+(md(J,2)?.5:0),I=F(a),u=a-I,v=b-J,ex=min(u,1-u)/(p.pu*.4),ey=min(v,1-v)/(p.pv*.62),k=rnd(I,J,81);
    if(ex<.8||ey<.6)return'#a88c6a';if(u<.5&&ex<2||v<.5&&ey<1.8)return'#fff6dc';if(u>.5&&ex<1.8||v>.5&&ey<1.5)return'#d8c49a';
    const T=k<.33?['#ecdcb8','#e4d2aa']:k<.66?['#f2e4c4','#eadab4']:['#eee0be','#e6d5ae'],px=max(.03,p.pv*.62*9);
    // long fibres in the paper, and leaves pressed into it: red maple, thin grey bamboo
    for(const[n,s]of[[5,31]]){const A=a*n,B=b*n*.9,I2=F(A),J2=F(B),z=rnd(I2,J2,s),t=z*PI*2,x1=A-I2-.5,y1=B-J2-.5,l=x1*cos(t)+y1*sin(t),e=-x1*sin(t)+y1*cos(t)+l*l*.5*(z-.5);if(abs(l)<.42&&abs(e)<px*.2&&z>.62&&px<.5)return z>.8?'#fbf0d4':'#dccaa0'}
    {const A=a*3.4,B=b*3.2,I2=F(A),J2=F(B),z=rnd(I2,J2,83);if(z>.86){const x1=A-I2-.5,y1=B-J2-.5,t=z*90,l=x1*cos(t)+y1*sin(t),e=-x1*sin(t)+y1*cos(t);if(z>.94){const g=hyp(l,e),h=atan2(e,l);if(g<.1+.11*abs(cos(h*2.5)))return g<.07?'#c8684a':'#dc8a68'}else if(abs(l)<.3&&abs(e)<.055*(1-abs(l)/.3)+.015)return'#b4a892'}}
    if(rnd(F(a*34),F(b*30),84)>.994)return'#f4d060';return smo(a*5,b*5,85)>.62?T[1]:T[0]};

  // ================= the rug: a circle drawn with one breath, and a red carp that lives in it =================
  HOME_MORE.rug.ensorug=(u,v,r,a)=>{
    if(r>.965)return u+v<0?GD[2]:GD[1];if(r>.93)return IK[0];if(r>.905)return GD[2];
    const paper=smo(u*20,v*9,86)>.66?'#f6ead0':'#fdf5e2';
    // the stroke: it starts at the lower left, wet and heavy, and comes back to it dry
    const t=md(a-2.35,2*PI)/(2*PI),R0=.665+.035*sin(a*2+1)-.05*t,w=(.155-.075*t)*(t<.03?.7+t*10:1)*(1+.1*sin(a*5)),q=(r-R0)/w;
    if(t<.955&&abs(q)<1){const lane=F((q+1)*5),z=rnd(lane,3,87),n=smo(t*26,lane*3,88);if(t>.9-.2*z&&n>.4)return paper;if(t>.42&&n<(t-.36)*.95)return t>.7&&z>.4?paper:IK[3];return q<-.62?IK[1]:q>.7&&t>.2?IK[2]:n>.8?IK[1]:IK[0]}
    for(const[p,s,e]of[[-.8,.22,.03],[-.73,.34,.018],[.1,.83,.022],[.72,.44,.02],[-.36,.79,.016]])if(hyp(u-p,(v-s)*.8)<e)return IK[0];
    // the seal of the painter
    if(abs(u-.27)<.034&&abs(v-.36)<.085)return abs(v-.36)<.02||abs(u-.27)<.008?'#fff6e4':VR[1];
    // the carp, turning
    const X=u*2.3,g=hyp(X,v),s=(X+.86)/1.62;if(s>0&&s<1.02){const mid=-.02+.1*sin(X*2.6+.6),h=s<.72?.21*sin(pow(s/.72,.62)*PI*.88+.26):.05+(s-.72)*.85,e=(v-mid)/max(.01,h);
      if(abs(e)<1){if(s>.76)return abs(e)<(s-.84)*4?paper:s>.93?'#ffb898':e<0?VR[2]:VR[1];if(s>.07&&s<.125&&e<-.1&&e>-.62)return IK[0];if(e>.72)return s<.24||md(s*2.5+.1,1)>.6?PA[1]:VR[0];return s<.2?'#ffffff':md(s*2.5+.1+e*.08,1)<.62?(e<-.2?VR[2]:VR[1]):'#ffffff'}
      if(s>.24&&s<.38&&abs(e)<1.9-(s-.24)*4)return e>0?'#f0907a':'#ffb090'}
    // rings on the water
    const o=md(g*6.4,1);if(g>.72&&g<1.1&&r<.48&&o<.13)return'#ded2be';return paper};

  // ================= the bed: a boat folded from one sheet of paper, on waves of paper. A panda painted in ink is asleep in it =================
  FR.origamiboat=6;PACE.origamiboat=7;TOY.origamiboat='splash';GLOW.origamiboat={c:'#ffe9a8',y:52,r:42};
  art.origamiboat=[118,106,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,dy=[0,1,1,0,-1,-1][f],Y=G+dy,br=sin(w)*.8;
    // waves cut out of paper, one ring inside the other; at both ends they get small and go under
    const wave=(y,h,r,p)=>{for(let n=-3;n<=3;n++){const c=n*19+p,q=min(1,(60-abs(c))/17);if(q<.45)continue;const e=h*q;fill(S,X+c-e-1,y-e-1,X+c+e+1,y+3,(x,v)=>{const g=hyp(x-X-c,max(0,y-v))/q;if(v>y&&abs(x-X-c)>e||g>h)return null;return g>h-1.7?'#ffffff':g>h-3.2?r[0]:g>h-6?'#fff8ea':g>h-7.3?r[1]:g>3?r[2]:r[1]},1)}};
    wave(G-8,13,['#8c8490','#b0a4a8','#e8dccc'],f*19/6-9.5);
    // the sail: the tall middle fold of the boat, a red sun printed on it
    poly(S,[[X-31,Y-30],[X-1,Y-86],[X+29,Y-30]],(x,y)=>{const q=hyp(x-X+1,y-Y+56);if(q<11.4)return x<X-1?VR[2]:VR[1];return x<X-1?(x-X+1>-2?PA[2]:'#ffffff'):x<X+1?PA[1]:PA[2]},1);
    S.part(lin([X-1,Y-84],[X-29,Y-32],'#ffffff'));S.part(lin([X-24,Y-46],[X+22,Y-46],PA[1]).filter(p=>hyp(p[0]-X+1,p[1]-Y+56)>12));
    // a flag at the top
    {const o=[];for(let i=0;i<14;i++){const d=R(sin(i*.5-w)*1.2*min(1,i/4)),h=7-i*.45;for(let j=0;j<h;j++)o.push([X+1+i,Y-90+j+d+R(i*.22),j<h*.4?VR[2]:VR[1]])}S.part(o,1);S.part(lin([X-1,Y-92],[X-1,Y-82],GD[2]))}
    // the far side of the boat, seen from the inside: the red back of the sheet
    poly(S,[[X-56,Y-52],[X-24,Y-34],[X+24,Y-34],[X+56,Y-52],[X+34,Y-22],[X-34,Y-22]],(x,y)=>md(x+y,8)===0&&md(x-y,8)===0?GD[2]:x<X?VR[0]:VR[1],1);
    // the mattress and a round pillow
    fill(S,X-38,Y-36,X+38,Y-20,(x,y)=>{const q=((x-X)/38)**2+((y-Y+27)/7.6)**2;return q>1?null:y<Y-30?'#ffffff':PA[2]},1);
    S.blob([[X-24,Y-34,12.6,5.4,[PA[0],PA[1],'#fff4dc','#ffffff']]],1);S.part([[-33,-34],[-15,-34]].map(([a,b])=>[X+a,Y+b,VR[1]]));
    // the panda
    const hx=X-22,hy=Y-42-br*.4,B=[IK[0],'#262230','#3c3746','#686070'],Wh=['#b8a89c','#e4d8c8','#fffaf0','#ffffff'];
    S.blob([[X+3,Y-36-br*.5,17,9+br*.4,Wh]],1);
    S.blob([[hx-8,hy-7.6,3.8,3.6,B]],1);S.blob([[hx+8,hy-7.6,3.8,3.6,B]],1);S.blob([[hx,hy,11.4,9.4,Wh]],1);
    S.blob([[hx-4.8,hy+.6,2.8,3,B]]);S.blob([[hx+4.6,hy+.6,2.8,3,B]]);S.part([[-6,1],[-5,2],[-4,2],[-3,1],[3,1],[4,2],[5,2],[6,1]].map(([a,b])=>[hx+a,hy+b,'#fffaf0']));
    S.part([[-1,3,IK[0]],[0,3,IK[0]],[1,3,IK[0]],[0,4,IK[0]],[-1,5,IK[1]],[1,5,IK[1]],[-8,4,'#ffb8a0'],[-7,4,'#ffb8a0'],[8,4,'#ffb8a0'],[7,4,'#ffb8a0']].map(([a,b,c])=>[hx+a,hy+b,c]));
    // the quilt: indigo-black with white waves, a vermilion edge
    fill(S,X-12,Y-48,X+42,Y-20,(x,y)=>{const u=x-X,t=Y-37-8.6*sin(max(0,min(1,(u+12)/52))*PI)-br*.7;if(u<-10+(y-Y+36)*.12||u>38||y<t||y>Y-21)return null;const e=u+10-(y-Y+36)*.12;if(e<4)return e<1?'#ffffff':e<3?VR[2]:VR[1];
      const r=F((y-t)/4),c=md(u+(md(r,2)?5:0)+40,10)-5,q=hyp(c,((y-t)-r*4-4)*1.2);return y<t+1.4?LQ[3]:q>3.6&&q<4.9?'#f4ead8':q<1.6?GD[2]:u>26?LQ[0]:LQ[1]},1);
    S.blob([[X-9,Y-36,4.4,3,B]],1); // a paw over the edge
    // the near side of the boat: white paper, its folds sharp
    poly(S,[[X-57,Y-53],[X-20,Y-28],[X+20,Y-28],[X+57,Y-53],[X+35,Y-4],[X-35,Y-4]],(x,y)=>{const u=x-X;if(u<-20+(y-Y+28)*-.6)return'#ffffff';if(u>20+(y-Y+28)*.6)return PA[1];return u<0?PA[2]:'#f2e2c0'},1);
    S.part(lin([X-20,Y-28],[X-35,Y-5],PA[1]));S.part(lin([X+20,Y-28],[X+35,Y-5],PA[0]));S.part(lin([X-56,Y-52],[X-20,Y-28],GD[2]));S.part(lin([X-20,Y-28],[X+20,Y-28],GD[2]));S.part(lin([X+20,Y-28],[X+56,Y-52],GD[1]));
    // an ink branch of plum on its side
    S.part(brush([[X-28,Y-9,1.8],[X-14,Y-15,1.5],[X,Y-14,1.2],[X+15,Y-21,.8]],4,.3));S.part(brush([[X-12,Y-15,1],[X-6,Y-21,.7],[X-2,Y-23,.5]],5,0));S.part(brush([[X+4,Y-15,.9],[X+10,Y-12,.6],[X+18,Y-12,.5]],6,0));
    for(const[a,b]of[[-20,-16],[-5,-22],[3,-18],[13,-21],[12,-11]])S.map(['.R.','RyR','.R.'],{R:VR[2],y:GD[3]},X+a-1,Y+b-1);
    // a lamp on the bow
    S.part(lin([X+55,Y-52],[X+49,Y-55],LQ[2]));{const s=R(sin(w+1)),x=X+47+s;S.part(lin([X+48,Y-55],[x,Y-50],LQ[2]));box(S,x-4,Y-49,9,12,[GD[1],GD[2],'#fff0b0','#ffffff']);S.part([-4,-3,-2,-1,0,1,2,3,4].flatMap(i=>[[x+i,Y-50,LQ[1]],[x+i,Y-49,LQ[2]],[x+i,Y-37,LQ[1]],[x+i,Y-43,'#d09a50']]));S.part([-6,-5,-4,-3,-2,-1].map(i=>[x,Y-42+i,'#d09a50']));S.part([[x,Y-36,VR[1]],[x,Y-35,VR[2]],[x,Y-34,VR[1]]])}
    // the waves in front
    wave(G-3,12,['#4a4454','#8c8490','#f0e4d2'],9.5-f*19/6);
    for(const[a,b]of[[[-50,-18],[42,-14]],[[-46,-20],[46,-17]],[[-40,-17],[51,-16]]][f>>1])S.part([[X+a,G+b,'#ffffff'],[X+a+1,G+b,WA[1]]]);
    // sleep
    const z=[[0,0],[1,-3],[2,-6],[2,-9],[3,-12],[0,0]][f];if(f<5)air(S,['zzz','..z','.z.','zzz'].flatMap((r,j)=>[...r].flatMap((c,i)=>c==='z'?[[X-42+z[0]+i,Y-52+z[1]+j,'#ffffff']]:[])));
    twinkle(S,...[[X-40,G-82],[X+36,G-78],[X-22,G-90]][f>>1],1+f%2,GD[2]);
  }];

  // ================= the light: a paper lamp whose shadows run round and round: a rabbit, a crane, a wave, the grass =================
  FR.andon=6;PACE.andon=4;TOY.andon='bell';GLOW.andon={c:['#ffe2a0','#ffd890'],y:48,r:50};
  art.andon=[62,96,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,T=G-76,B=G-14,GL=['#e8a848','#f8cc70','#ffe8a4','#fffbe0'],hw=y=>17+(y-T)/62*4;
    // the handle
    tube(S,[[X-13,T],[X-12,T-10],[X-6,T-14],[X+6,T-14],[X+12,T-10],[X+13,T]],2.6,LQ);S.part([-2,-1,0,1,2].map(i=>[X+i,T-15,GD[i<1?3:2]]));
    // two faces of paper, the light in the middle of it
    fill(S,X-22,T,X+22,B,(x,y)=>{const h=hw(y),u=(x-X)/h;if(abs(u)>1)return null;const q=hyp((x-X+2)/17,(y-G+40)/27)+dith(x,y)*.1+(u>.42?.24:0);return GL[q<.45?3:q<.82?2:q<1.12?1:0]},1);
    // the shadows walk behind the paper: three animals in 66 steps, a third of the way in six pictures
    // what walks behind the paper: a rabbit that hops, a crane above it
    const o=[],el=(cx,cy,l,n)=>{for(let y=-20;y<=14;y++)for(let x=-16;x<=16;x++)if(l.some(([a,b,p,q,t=0])=>{const c=cos(t),s=sin(t),u=x-a,v=y-b;return((u*c+v*s)/p)**2+((-u*s+v*c)/q)**2<=1}))o.push([R(cx+x),R(cy+y)])},hop=[4,1,0,0,2,4][f];
    for(let n=-1;n<=1;n++){const cx=X-22+f*44/6+n*44+8;el(cx,G-31+hop,[[-1,0,6.4,4.6,-.15],[6,-5,3.4,2.9],[3,-10.6,1.3,4.6,-.35],[6.6,-11,1.2,4.4,-.05],[-7.4,-1,1.9,1.9],[-4,5,4.4,1.5,hop<2?.5:0],[5,4.4,1.3,3,hop<2?-.7:0]]);
      const k=X-44+f*44/6+n*44+8,y=G-60+R(sin(w)*1.4),v=[1,.4,-.5,-1,-.4,.4][f];el(k,y,[[0,0,5.6,2.2],[7,-1.4,4.4,.9,-.2],[-7.4,.8,4,.8,.1],[-1,-3.4*v,2.3,5.4,-.3*v]])}
    for(let x=X-21;x<=X+21;x++){const h=5+3*abs(sin((x-X-f*44/6)*PI/22))+(md(x-R(f*44/6),4)===0?3:0);for(let j=0;j<h;j++)o.push([x,B-3-j])}
    S.part(o.filter(([x,y])=>abs(x-X)<hw(y)-2&&y>T+4&&y<B-2).map(([x,y])=>[x,y,y<G-24?'#7a3c28':'#5a2c28']));
    // the frame of black lacquer, with gold on its corners
    for(let y=T;y<=B;y++){const h=R(hw(y));S.part([[X-h,y,LQ[3]],[X-h+1,y,LQ[1]],[X-h+2,y,LQ[0]],[X+h-2,y,LQ[2]],[X+h-1,y,LQ[0]],[X+h,y,LQ[0]]]);const e=X+R(h*.42);S.part([[e,y,LQ[1]],[e+1,y,'#c07a34']])}
    for(const[y,t]of[[T,3],[G-50,1],[B-2,3]]){const h=R(hw(y));for(let j=0;j<t;j++)for(let x=X-h;x<=X+h;x++)S.part([[x,y+j,t>1&&j===0?LQ[3]:t===1?'#a8683a':LQ[1]]])}
    box(S,X-21,T-3,43,4,LQ);for(const s of[-1,1]){S.part([[X+s*20,T-3,GD[3]],[X+s*19,T-3,GD[2]],[X+s*20,T-2,GD[2]],[X+s*18,T-3,GD[1]]])}
    // the foot, a little drawer with a ring
    box(S,X-24,B,49,9,LQ);box(S,X-9,B+2,19,5,LQ,0);S.part([[X,B+4,GD[3]],[X-1,B+5,GD[2]],[X+1,B+5,GD[1]],[X,B+6,GD[1]]]);S.part([-23,-22,22,23].flatMap(a=>[[X+a,B,GD[2]],[X+a,B+7,GD[1]]]));
    for(const s of[-1,1])box(S,X+s*20-3,B+9,7,5,LQ);
    // red cords with tassels
    for(const s of[-1,1]){const d=R(sin(w+s)*1),x=X+s*24;S.part([...lin([x-s*3,T-1],[x,T+3],VR[1]),...lin([x,T+3],[x+d,T+13],VR[2])]);S.blob([[x+d,T+15,2,2,GD]],1);for(let j=0;j<8;j++)S.part([[x+d-1,T+17+j,VR[2]],[x+d,T+17+j,VR[1]],[x+d+1,T+17+j,j%3?VR[1]:VR[0]]])}
    const m=[];for(let i=0;i<4;i++){const t=(f/6+i/4)%1;m.push([X+[-9,8,-3,13][i]+sin(t*6+i)*2,T-14-t*4*(i+1)*.9,t<.6?'#ffffff':GD[2]])}air(S,m.filter(p=>p[1]>2),1);
  }];

  // ================= the decoration: a folding screen. The waterfall painted on it runs, and runs out onto the floor =================
  FR.inkwaterfall=6;PACE.inkwaterfall=3;TOY.inkwaterfall='splash';GLOW.inkwaterfall={c:'#fff0c0',y:56,r:44};
  art.inkwaterfall=[118,109,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,PWD=26,x0=X-52,TOP=G-101,H=88;
    // the picture, 104 wide and 88 high, before it is folded
    const pic=(i,j)=>{const u=i-54;
      const lc=-13+4*sin(j*.09)+(smo(j/7,1,71)-.5)*7-(j>60?(j-60)*.32:0),rc=12+3*sin(j*.11+2)+(smo(j/7,2,72)-.5)*7+(j>60?(j-60)*.32:0);
      if(j>76){const q=md(i*.5+sin(j*1.3)*3+f*2,12);return j<79?'#ffffff':q<2?'#ffffff':q<4?WA[1]:md(j,3)===0?WA[0]:WA[2]}
      if(j>16&&u>lc&&u<rc){const n=smo(u/1.7+3,(j-f*8/6*2)/8*1,73),k=md(j*1-f*16/6+rnd(F(u/2),1,74)*16,16);if(j<19)return'#ffffff';return rnd(F(u/2),2,75)>.62?(k<8?WA[1]:'#ffffff'):k<2?WA[2]:rnd(F(u/2),3,76)>.7&&k>11?WA[0]:'#ffffff'}
      // the cliffs: black rock with dry strokes of light, darker towards the water
      const top=16+(u<0?-1:3)+10*pow(abs(u)/54,1.4)*(u<0?-.6:1)+(smo(i/3,5,77)-.5)*8;if(j>top){const d=min(abs(u-lc),abs(u-rc)),s=smo(i/3.4+j*.22,j/11-i*.05,78),h=smo(i/9,j/9,80);if(j<top+1.4)return IK[2];return d<3?IK[0]:s>.72&&h>.4?(d<16?IK[2]:IK[3]):s>.6?IK[1]:h>.66?IK[1]:IK[0]}
      const sun=hyp(i-80,j-13);if(sun<8)return i+j<89?VR[2]:VR[1];
      const c=hyp(max(0,abs(i-26)-18),j-12)<3.2||hyp(max(0,abs(i-38)-14),j-7)<3.2||hyp(max(0,abs(i-88)-13),j-20)<2.6;if(c)return md(i*3+j*5,17)===0?GD[3]:'#ecc463';
      const m=16-9*pow(max(0,1-abs(i-56)/15),.8)+(smo(i/2,8,79)-.5)*3;if(j>m)return j<m+1.2?IK[2]:j<m+5?IK[3]:'#dcd0c4';return md(i*7+j*3,31)===0?GD[2]:'#fbf0d6'};
    // four leaves, folded: each leans the other way
    for(let n=0;n<4;n++){const s=n%2?-1:1;fill(S,x0+n*PWD,TOP-6,x0+n*PWD+PWD-1,G-4,(x,y)=>{const i=x-x0-n*PWD,j=y-TOP-R(s*(i/PWD-.5)*7),e=min(i,PWD-1-i),q=min(j,H-1-j);if(q<0)return j>=H&&j<H+4&&(i<3||i>PWD-4)?LQ[1]:null;if(e<1||q<1)return s>0?LQ[2]:LQ[1];if(e<2||q<2)return LQ[0];if(e<3||q<3)return s>0?GD[2]:GD[1];if(e<6&&q<6&&e+q<9)return GD[e+q<7?3:2];
      const c=pic(n*PWD+i,j);return c},1);
      // the leaves turned away from the light are a tone deeper along the fold
      if(n)S.part(Array.from({length:H},(_,j)=>[x0+n*PWD,TOP+R((n%2?1:-1)*.5*7)*0+j+(n%2?3:-3),LQ[0]]))}
    // a pine that has grown over the frame, and red maple on the other side
    S.part(brush([[X-50,G-52,3],[X-40,G-58,2.6],[X-32,G-55,2],[X-22,G-61,1.2]],12,.2),1);S.part(brush([[X-40,G-57,1.6],[X-37,G-66,1.2],[X-30,G-70,.8]],13,0),1);
    for(const[a,b,r]of[[-51,-58,8],[-39,-72,9],[-24,-66,8.4],[-29,-57,6]])fill(S,X+a-r,G+b-5,X+a+r,G+b+2,(x,y)=>{const u=(x-X-a)/r,v=(y-G-b)/4.6;if(u*u+v*v*(v>0?6:1)>1)return null;const k=md(x+F(y/2)*2,4);return v<-.5?(k?'#7a8a58':'#a8b478'):k===0?IK[2]:v<0?'#3a4a3c':IK[0]},1);
    S.part(brush([[X+51,G-46,2.4],[X+42,G-53,1.8],[X+32,G-51,1]],14,.2),1);
    for(const[a,b,c]of[[34,-54,2],[40,-57,1],[46,-54,2],[29,-50,1],[36,-48,2],[43,-49,1],[49,-50,1],[50,-58,2]])S.map(['A.A.A','.AAA.','AABAA','..B..','..B..'],{A:VR[c],B:VR[c-1]},X+a-2,G+b-2,1);
    // the water leaves the picture: a sheet over the lower frame, then a pool that spreads over the floor
    fill(S,X-24,G-20,X+28,G-6,(x,y)=>{const t=(y-G+20)/14,h=15+t*7;if(abs(x-X-2)>h)return null;const k=md(y-f*16/6+rnd(F(x/2),1,74)*16,16);return y<G-18?'#ffffff':k<4?WA[1]:k<6?WA[2]:'#ffffff'},1);
    fill(S,X-52,G-13,X+54,G,(x,y)=>{const u=(x-X-1)/(51+2*sin(x*.3)),v=(y-G+6.4)/6.2,q=u*u+v*v;if(q>1)return null;if(q>.86)return v<0?WA[1]:'#ffffff';const m=md(sqrt(q)*7-f/6,1);return m<.3?'#ffffff':m<.44?WA[1]:'#f0e6d8'},1);
    for(const[a,p]of[[-19,0],[-11,2],[-3,4],[6,1],[14,3],[22,5]]){const r=2.2+1.3*sin(w+p);fill(S,X+a-r-3,G-12-r,X+a+r+3,G-6,(x,y)=>{const q=hyp((x-X-a)/(r+2.4),(y-G+7)/(r+2));return q>1||y>G-7?null:q>.72&&x>X+a?WA[1]:'#ffffff'})}
    // the carp jumps up the fall
    {const P=[[-31,-12,-70],[-29,-24,-60],[-25,-31,-30],[-19,-31,20],[-15,-22,60],null][f];if(P){const[a,b,g]=P,c=cos(g*rad),s=sin(g*rad),x=X+a,y=G+b;fill(S,x-15,y-15,x+15,y+15,(i,j)=>{const p=(i-x)*c+(j-y)*s,q=-(i-x)*s+(j-y)*c;if(f===0&&j>G-7)return null;if(hyp((p-1)/8.4,q/4.2)<=1){if(hyp(p-6,q+1.2)<.9)return IK[0];return q>1.6?'#ffffff':p>4||p<-1&&p>-3?'#fff2e4':q<-1.6?VR[2]:VR[1]}if(p<-5&&p>-13&&abs(q)<(-p-5)*.7+1&&abs(q)>(-p-9)*.8)return md(abs(q)+p,2)<1?VR[2]:'#ffd8c0';if(p>-2&&p<4&&q<-3.4&&q>-6.6+abs(p-1)*.7)return VR[2];if(p>1&&p<4&&q>3.4&&q<6)return'#ffd8c0';return null},1);if(f>0)S.part([[x-9,y+10,'#ffffff'],[x-5,y+13,WA[2]],[x+4,y+11,'#ffffff'],[x-12,y+6,WA[2]]])}
      if(f===5||f===0)S.part([[-20,-17],[-24,-14],[-12,-14],[-16,-20],[-10,-18]].map(([a,b],i)=>[X+a-(f?0:12),G+b-(i%2),'#ffffff']))}
    twinkle(S,...[[X-14,G-94],[X+44,G-84],[X-46,G-88]][f>>1],1+f%2,GD[2]);
  }];

  // ================= on the wall: one great word, "dream", still wet. The cat who wrote it with her tail is proud of it =================
  FR.calligraphy=8;PACE.calligraphy=6;TOY.calligraphy='music';
  art.calligraphy=[94,77,(S,X,G,room,K)=>{
    const f=K.f,L=X-42,T=G-69,W1=84,H1=65;
    fill(S,L,T,L+W1,T+H1,(x,y)=>{const a=min(x-L,L+W1-x),b=min(y-T,T+H1-y),e=min(a,b),tl=(x-L<y-T?x-L:y-T)<=e;if(e<1)return tl?LQ[3]:LQ[0];if(e<3)return LQ[tl?2:1];if(e<4)return LQ[0];if(e<5)return GD[tl?1:2];
      if(e<10){const p=md(x-L,8)-4,q=md(y-T+(md(F((x-L)/8),2)?4:0),8)-4;return e>8.9?GD[1]:abs(p)+abs(q)<2?GD[2]:abs(p)+abs(q)<3?VR[0]:'#b42a1e'}
      return rnd(x>>1,y>>1,61)>.985?GD[2]:smo(x/6,y/3,62)>.68?'#f7ebcf':'#fdf6e4'},1);
    for(const[a,b]of[[L,T],[L+W1-5,T],[L,T+H1-5],[L+W1-5,T+H1-5]])S.part([[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[0,2],[0,3],[0,4],[1,1],[2,1],[1,2],[4,4],[4,3],[3,4]].map(([p,q])=>[a+(a===L?p:5-p),b+(b===T?q:5-q),GD[2]]));
    // the word
    const wx=X-23,wy=T+10.4,k=.93,N=(l,s,d=.35)=>S.part(brush(l.map(([a,b,r])=>[wx+a*k*1.08,wy+b*k,r]),s,d));
    N([[3,7.4,1.8],[14,6.8,1.5],[39,5,2]],1,.3);N([[13,1.6,1.9],[14.6,6,1.5],[14.6,11,1.2]],2,0);N([[29,.8,1.9],[28,6,1.5],[26,11,1]],3,0);
    N([[7,14.6,1.7],[8,19,1.5],[9.6,23.6,1.4]],4,0);N([[7,14.6,1.5],[22,13.6,1.3],[35,13.6,1.8],[34.4,18,1.6],[33,23.6,1.4]],5,0);N([[16.4,14.6,1.1],[17,22,1]],6,0);N([[26,14.4,1.1],[25.6,22,1]],7,0);N([[9.6,23.4,1.2],[22,22.8,1.1],[33,22.8,1.3]],8,0);
    N([[4,27.4,1.9],[3,31,1.7],[1.4,34.6,.9]],9,0);N([[4,28.4,1.4],[20,27.2,1.5],[38.6,26.8,2],[38,30,1.6],[34.4,33.6,.8]],10,0);
    N([[19,30.6,1.7],[15,36,1.5],[8,41,.8]],11,.2);N([[17,34.4,1.2],[24,33.4,1.3],[30.4,33,1.9],[27,40,1.8],[19,46,1.6],[7,50.6,.9]],12,.45);N([[17,38.4,1.2],[21,41.6,1.6]],13,0);
    // splashes, the seal
    dots(S,IK[0],[wx+42,wy+3],[wx+44,wy+5],[wx+1,wy+45],[wx-3,wy+12],[wx-4,wy+40]);dots(S,IK[1],[wx+43,wy+3],[wx+3,wy+47]);
    S.map(['RRRRRRR','RwRwRwR','RwRRRwR','RwwwwwR','RRRwRRR','RwwwwwR','RRRRRRR'],{R:VR[1],w:'#fff2e0'},L+11,T+H1-20);
    // a shine that runs over the wet ink
    {const t=f/8,q=[];for(let y=T+10;y<T+H1-10;y++)for(let x=wx-4;x<wx+44;x++)if([IK[0],IK[1]].includes((S.g[y]||[])[x])&&abs(x-wx+(y-T)*.6-(-8+t*96))<1.2)q.push([x,y,IK[3]]);S.part(q)}
    // the cat: she sits on the frame; the end of her tail is a brush, and drips
    {const x=X+27,y=T+H1-3,C=[IK[0],IK[0],'#2a2634','#5a5264'],n=[0,1,2,1,0,-1,-2,-1][f],bl=f===5;
      tube(S,[[x+7,y-3],[x+12,y-5],[x+13+n*.4,y-12],[x+10+n,y-18]],2.2,C);S.blob([[x+10+n*1.2,y-21,2,3.4,[IK[0],IK[0],PA[1],'#ffffff']]],1,(p,q)=>q<y-22?IK[0]:null);
      S.blob([[x+1,y-5,6.4,6.4,C]],1);S.blob([[x-3,y-13,5.6,4.8,C]],1);poly(S,[[x-8.4,y-14],[x-8,y-21],[x-3.4,y-17]],IK[0]);poly(S,[[x-1.6,y-17],[x+2.4,y-21],[x+2.6,y-14]],IK[0]);dots(S,VR[2],[x-7,y-17],[x+1,y-17]);
      S.part(bl?[[-6,-13],[-5,-13],[-1,-13],[0,-13]].map(([a,b])=>[x+a,y+b,GD[2]]):[[-6,-14],[-6,-13],[-5,-13],[-1,-14],[-1,-13],[0,-13]].map(([a,b],i)=>[x+a,y+b,i%3===0?GD[3]:GD[2]]));S.part([[x-3,y-11,VR[3]],[x-4,y-10,LQ[3]],[x-2,y-10,LQ[3]]]);
      S.part([-6,-5,-4,-3,-2,-1,0,1].map(i=>[x+i,y-8,VR[i%3?1:2]]));S.part([[x-3,y-7,GD[2]],[x-3,y-6,GD[1]]]);S.blob([[x-4,y-.6,2.4,1.6,C],[x+1,y-.6,2.4,1.6,C]],1);
      if(f>2&&f<7)S.part([[x+11+R(n*1.2),y-28+(f-3)*0,IK[0]]])}
  }];

  // ================= from the ceiling: folded paper on threads, turning in the warm air =================
  FR.origamimobile=6;PACE.origamimobile=7;TOY.origamimobile='bell';
  art.origamimobile=[110,52,(S,X,G,room,{f})=>{
    const w=f/6*2*PI,s=p=>sin(w+p),th=(x,y0,y1,d=0)=>S.part(lin([x,y0],[x+d,y1],'#fff2cc')),rod=(x,y,h,t)=>{S.part([...lin([x-h,y+t],[x+h,y-t],LQ[2]),...lin([x-h,y+t+1],[x+h,y-t+1],LQ[0])],1);for(const q of[-1,1])S.part([[x+q*h,y-q*t,GD[2]],[x+q*h,y-q*t+1,GD[1]]]);S.part([[x,y-1,GD[3]],[x,y,GD[2]]])};
    const a=R(s(0)*.8),b=R(s(1.4)*.8),c=R(s(2.8)*.8);
    S.part([-3,-2,-1,0,1,2,3].flatMap(i=>[[X+i,G,VR[i<0?2:1]],[X+i,G+1,VR[0]]]));th(X,G+2,G+7);
    rod(X,G+7,31,a);th(X-31,G+8+a,G+15);th(X+31,G+8-a,G+13);rod(X-31,G+15,16,b);rod(X+31,G+13,17,c);
    // beads of glass and paper on the threads
    const bead=(x,y,r)=>S.blob([[x,y,1.8,1.8,r]],1);
    // in the middle a big white crane with a red sun on its wing
    th(X,G+9,G+22);bead(X,G+13,VR);crane(S,X+1,G+33+R(s(.5)),1.1,.75+.2*s(1),1,PW);S.blob([[X-1.4,G+27+R(s(.5)),1.6,1.6,[VR[1],VR[1],VR[2],VR[2]]]]);
    th(X-47,G+16+b,G+27);crane(S,X-44,G+34+R(s(2)),.8,.7+.3*s(2),1,PR,GD);
    th(X-15,G+16-b,G+25);bead(X-15,G+20,GD);bead(X-15,G+25,VR);S.part([0,1,2,3,4,5,6].flatMap(j=>[[X-16,G+28+j,VR[2]],[X-15,G+28+j,VR[1]],[X-14,G+28+j,VR[j%3?1:0]]]),1);
    th(X-31,G+17,G+30);
    // a goldfish
    {const x=X-29,y=G+41+R(s(4)*.8);th(X-31,G+30,y-4);poly(S,[[x-7,y],[x-1,y-5],[x+6,y],[x-1,y+5]],(i,j)=>j<y?VR[2]:VR[1],1);poly(S,[[x-1,y-5],[x+6,y],[x-1,y]],VR[3]);poly(S,[[x-6,y],[x-12,y-5],[x-10,y],[x-12,y+5]],(i,j)=>j<y?'#ffffff':PA[1],1);dots(S,IK[0],[x+3,y-1])}
    // on the other side: an ink crane, a star, a butterfly
    th(X+14,G+14+c,G+24);bead(X+14,G+19,IK);{const x=X+15,y=G+42+R(s(1)*.8);th(X+14,G+22,y-6);for(let i=0;i<5;i++){const q=-PI/2+i*2*PI/5+s(0)*.12,p=(e,r)=>[x+cos(q+e)*r,y+sin(q+e)*r];poly(S,[p(0,7.4),p(PI/5,3),[x,y]],GD[2]);poly(S,[p(0,7.4),p(-PI/5,3),[x,y]],i<2||i>3?GD[3]:GD[1])}}
    th(X+31,G+15,G+27);crane(S,X+30,G+34+R(s(5)),.84,.7+.3*s(4),1,PK);
    th(X+48,G+14-c,G+27);{const x=X+48,y=G+31+R(s(2.6)),e=.62+.38*abs(s(.6));for(const q of[-1,1]){poly(S,[[x,y-1],[x+q*7*e,y-7],[x+q*7*e,y+1]],q<0?'#ffffff':PA[2],1);poly(S,[[x,y],[x+q*5.4*e,y+1.6],[x+q*3.6*e,y+7]],q<0?VR[2]:VR[1],1)}S.part([-2,-1,0,1,2,3].map(j=>[x,y+j,IK[0]]))}
  }];

  // ================= a small thing: an ink stone. Something lives in the ink =================
  FR.inkstone=8;PACE.inkstone=5;TOY.inkstone='pop';
  art.inkstone=[36,34,(S,X,G,room,K)=>{
    const f=(K.f+3)%8,ST=['#1c1a28','#34303f','#565060','#9a909c'],up=[0,2,5,7,7,7,4,1][f];
    // the stone, seen a little from above, a gold rim
    fill(S,X-15,G-13,X+13,G-1,(x,y)=>{const j=y-G+13,s=(11-min(j,8))*.35,l=X-15+s,r=X+13-s;if(x<l||x>r)return null;if(j>8)return x<l+2?ST[2]:ST[j>10?0:1];if(j===8)return GD[x<X?2:1];const e=min(x-l,r-x,j,7.4-j);return e<1?ST[3]:e<2?ST[2]:x<X-6?ST[1]:hyp((x-X-2.4)/9.4,(j-4)/3)<1?(j<3&&x<X+2?'#4c4660':'#0c0a14'):ST[1]},1);
    // it looks out: a drop of ink with two eyes and a small leaf of gold on its head
    if(up>0){const x=X+1,y=G-9,h=up+2;S.blob([[x,y-h*.5+1,6+(f===2?-.6:0),h*.62+1.8,['#0c0a14','#1c1828','#322c42','#8c82a0']]],1);if(up>3){S.blob([[x+[0,0,0,1,0,-1,0,0][f],y-h-1,1.4,2,['#0c0a14','#1c1828','#322c42','#8c82a0']]]);const e=[0,0,0,1,0,-1,0,0][f],yy=y-h*.5-1;if(f===4)S.part([[-3,1],[-2,1],[2,1],[3,1]].map(([a,b])=>[x+a,yy+b,'#ffffff']));else for(const a of[-4,2])for(let j=-1;j<2;j++)S.part([[x+a,yy+j,e<0&&j>-1?IK[0]:'#ffffff'],[x+a+1,yy+j,e<0||j<0?'#ffffff':e>0||a<0?IK[0]:'#ffffff'],...(e===0&&a>0&&j>-1?[[x+a,yy+j,IK[0]]]:[])]);dots(S,VR[2],[x-5,yy+3],[x+4,yy+3]);if(f===4||f===5)dots(S,VR[3],[x-1,yy+3],[x,yy+3])}
      fill(S,x-6,y-1,x+6,y+1,(i,j)=>hyp((i-x)/6,(j-y)/1.6)<1?(j<y?'#4c4660':'#0c0a14'):null)}
    // a stick of red ink with gold on it, lying on the near end
    poly(S,[[X-16,G-15],[X-7,G-19],[X-4,G-14],[X-13,G-10]],(x,y)=>x+y*2<X+G*2-42?VR[2]:VR[1],1);S.part([...lin([X-12,G-15],[X-8,G-17],GD[2])]);
    // the brush on its gold rest
    S.blob([[X+13,G-3,2.6,2.6,GD]],1);S.part(lin([X+16,G-32],[X+13,G-15],VR[1]).flatMap(([x,y])=>[[x-1,y,VR[2]],[x,y,VR[1]],[x+1,y,VR[0]]]),1);S.part([-1,0,1].flatMap(i=>[[X+16+i,G-32,GD[2]],[X+13+i,G-16,GD[3]],[X+13+i,G-15,GD[1]]]));
    fill(S,X+9,G-14,X+16,G-4,(x,y)=>{const t=(y-G+14)/10,h=t<.4?2.2+t*1.6:2.9*pow(max(0,1-(t-.4)/.6),.7),u=x-X-12.8+t*.6;return abs(u)>h?null:t>.5?(u<-.8?IK[2]:IK[0]):t>.4?IK[3]:u<0?'#ffffff':PA[1]},1);
    const d=(f+4)%8;if(d<3)S.part([[X+3,G-22-d*2,'#ffffff'],[X-9,G-22-d*2,GD[2]]].slice(1));
  }];

  // ================= the air: small paper cranes on their way through the room, flakes of gold leaf, a red petal =================
  const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k])),UP=['....a.....','...aab....','a..aabb..r','.a.aabb.a.','..aaabbaa.','...abbb...','....b.....'],DN=['..........','a........r','.a......a.','..aaaaaaa.','...aabbb..','...aab....','....a.....'];
  HOME_MORE.airs.ink={way:'drift',n:13,t:430,a:.95,back:'rays',ray:['#fff0b8','#fffaf0'],pics:[pic(UP,{a:'#ffffff',b:'#d8c8b4',r:'#e03a24'}),pic(['aa','ab'],{a:'#ffe88c',b:'#e0a83c'}),pic(DN,{a:'#ffffff',b:'#d8c8b4',r:'#e03a24'}),pic(['.a.','aab','.b.'],{a:'#ffe88c',b:'#d09a30'}),pic(UP,{a:'#f65a38',b:'#b8261c',r:'#f8d470'}),pic(['.aa.','abba','bbb.','.b..'],{a:'#ff8a68',b:'#d2301c'}),pic(['a'],{a:'#fff2b0'})]};
}
