'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Little flying saucer: a chrome saucer with a glass dome, and in it a very small scientist with three eyes, a scarf and a
// notebook, who has come a long way to study snow. The student is standing on some of it.
{
  const C={skin:['#2c6e6c','#54bf98','#9cecbc','#e6ffe9'],scarf:['#7c2430','#c8323c','#f06a5a','#ffb09a'],coat:['#8a4420','#dc7a28','#fbb04c','#ffe09a'],boot:['#1f1d40','#37366a','#5a5c98','#8a90c8'],
    paper:['#b98a3a','#ffd45e','#fff1b0','#fffdf0'],iron:['#33335f','#5f659c','#a4b0de','#eef2ff'],ink:'#171230',lamp:[['#7a2446','#ff5f86','#ffd0dc'],['#7a5a1c','#ffc93a','#fff6c0'],['#1c6a58','#4fe0a0','#dcffe8'],['#24508e','#5cc4ff','#e0f6ff']]};
  const W=168,H=108,CX=76,GR=102;
  const EYE={left:['.ww.','kkww','kkww','.ww.'],down:['.ww.','wwww','wkkw','.kk.'],dl:['.ww.','wwww','kkww','kkw.'],up:['.kk.','wkkw','wwww','.ww.'],right:['.ww.','wwkk','wwkk','.ww.'],wide:['.ww.','wwww','wkww','.ww.'],shut:['....','....','kkkk','....'],hurt:['k..k','.kk.','.kk.','k..k'],happy:['....','.kk.','k..k','....'],half:['....','kkkk','kkww','.ww.']};
  const MOUTH={flat:['kk'],smile:['k..k','.kk.'],o:['kk','kk'],grit:['kkkkkk','kwkwkk'],oh:['.kk.','kmmk','.kk.']};
  // its head: two eyes, and the third one on top, which has its own opinions and never quite stops watching the student
  function head(S,x,y,e='left',e3=e,mouth='flat',wag=0){
    x=Math.round(x);y=Math.round(y);S.limb([x+4,y-5],[x+7+wag,y-9],1.6,1.4,C.skin,1).blob([[x+7+wag,y-10,1.8,1.8,C.coat]],1);
    S.blob([[x,y,8.6,6.6,C.skin,1],[x-1,y+2.4,9,4.6,C.skin,1],[x-1,y-5,4.4,4,C.skin,1]],1);const k={w:'#ffffff',k:C.ink,m:'#a83a58'};
    for(const[a,b,q]of[[-7,-2,e],[1,-2,e],[-3,-8,e3]])S.map(EYE[q],k,x+a,y+b,/shut|hurt|happy/.test(q)?0:1);
    const m=MOUTH[mouth];S.map(m,k,x-1-Math.floor(m[0].length/2),y+3).part([[x-8,y+3,'#ff9fae'],[x-7,y+3,'#ff9fae'],[x+5,y+3,'#ff9fae'],[x+6,y+3,'#ff9fae']]);
  }
  const book=(S,x,y,pen,sep=1)=>{S.part(Array.from({length:42},(_,i)=>{const a=i%7,b=Math.floor(i/7);return[x+a,y+b,a===0||b===0?C.paper[1]:b%2&&a<6&&a>1?C.paper[0]:C.paper[3]]}),sep);if(pen!=null)S.limb([x+4+pen,y+1],[x+8+pen,y-3],1.9,1.9,C.coat,1).part([[x+3+pen,y+2,C.ink]])};
  // the whole small person, for when it has to walk: an umbrella, a scarf, a coat, two boots
  function person(S,x,g,o){
    const{e='left',e3=e,mouth='flat',brolly=1,step=0,air=0,wag=0,lean=0,bk=1}=o,b=g-air;
    for(const[i,s]of[[0,-1],[1,1]]){const f=air?s*1:step*s*3,l=air?0:Math.max(0,step*s)*1.6;S.limb([x+s*2,b-6],[x+s*2+f,b-2-l],3,2.8,C.boot,1).blob([[x+s*2+f-1,b-1-l,2.4,1.5,C.boot]],0)}
    if(brolly){const ux=x+9+lean*.3,uy=b-31;S.limb([ux,uy-6],[ux-1,b-9],1.6,1.6,C.iron,1);const u=[];for(let j=-9;j<=1;j++)for(let i=-14;i<=14;i++){const d=(i/14)**2+(j/9.4)**2;if(d>1)continue;const scal=Math.abs(((i+14)/28*5)%1-.5)*3.2;if(j>1-scal*.9)continue;const seg=Math.floor(((i/Math.max(3,14*Math.sqrt(Math.max(.05,1-(j/9.4)**2))))+1)*2.5),R=seg%2?C.scarf:C.paper;u.push([ux+i,uy+j,R[i<-5&&j<-2?3:j<-1&&i<7?2:1]])}S.part(u,1).limb([ux,uy-11],[ux,uy-9],1.6,1.6,C.iron)}
    S.blob([[x,b-8,5.4,5,C.coat]],1);if(brolly)S.limb([x+4,b-10],[x+8,b-13],3,2.6,C.coat,1).blob([[x+8.5,b-14,1.8,1.8,C.skin]],1);
    if(bk)book(S,x-9,b-12,null);S.limb([x-4,b-9],[x-6,b-7],3,2.6,C.coat,1);
    S.blob([[x,b-12,6,2.4,C.scarf]],1).limb([x+4,b-12],[x+8,b-9+(air?-3:0)],3,2.6,C.scarf,1);head(S,x-1,b-18,e,e3,mouth,wag);
  }
  function draw(p){
    const{x=0,y=16,tilt=0,size=1,sq=0,lamp=0,on=1,beam=0,probe=0,jar=0,e='left',e3=e,mouth='flat',note=0,pen=0,hatch=0,out=null,ant=0,sit=0,wag=0,who=null,hd=0,dent=0}=p;
    const S=pxSheet(W,H),X=CX+x,cy=GR-12-y,gy=cy-7;
    // a cable with a scoop, for taking samples
    if(probe>0){const e=cy+8+probe;S.limb([X-6,cy+6],[X-6,e],1.8,1.8,C.iron,1);S.blob([[X-6,e+1,3.6,2.6,C.iron]],1);for(const s of[-1,1])S.limb([X-6+s*2,e+2],[X-6+s*(jar?3:5),e+6],2,1.6,C.iron,1);if(jar)S.blob([[X-6,e+5,3.4,3.2,MON_C.white]],1)}
    // the antenna at the back
    S.limb([X+20,cy-5],[X+23+ant*.4,cy-13],2,1.6,C.iron,1).limb([X+23+ant*.4,cy-13],[X+25+ant,cy-20+Math.abs(ant)*.4],1.7,1.4,C.iron).blob([[X+25+ant,cy-21+Math.abs(ant)*.4,2.2,2.2,C.scarf]],1);
    // the glass, and who is behind it
    const glass=[];for(let j=-21;j<=2;j++)for(let i=-17;i<=17;i++){const d=(i/16.8)**2+(j/21)**2;if(d>1)continue;const edge=d>.86;glass.push([i,j,edge?(i<4?'#d8f0ff':'#8fb8ec'):j<-12?'#2a356e':j<-5?'#36478a':'#4a62a8'])}
    if(!hatch){S.part(glass.map(([i,j,c])=>[X+i,gy+j,c]),1);
      const P=pxSheet(W,H);if(!out){P.blob([[X+1,gy-1+sit,7,6,C.coat]],1);head(P,X+hd,gy-9+sit,e,e3,mouth,wag);P.blob([[X+1+hd*.6,gy-3+sit,7,2.4,C.scarf]],1).limb([X+6,gy-3+sit],[X+9,gy+sit],3,2.6,C.scarf,1);
        if(note)book(P,X-12,gy-6+sit-(note>1?2:0),note>1?null:pen);P.blob([[X-6,gy+1+sit,2,1.8,C.skin]],1)}
      else P.limb([X-3,gy+1],[X-6,gy-6],2,2,C.iron,1).blob([[X-6,gy-7,2,2,C.scarf]],1);
      const inside=new Set(glass.map(([i,j])=>(Math.round(X)+i)+','+(gy+j)));for(let b=0;b<H;b++)for(let a=0;a<W;a++)if(P.g[b][a]&&inside.has(a+','+b))S.g[b][a]=P.g[b][a];
      S.part([[-13,-9],[-13,-8],[-12,-10],[-12,-11],[-11,-12],[-11,-13],[-10,-14],[-13,-6],[-13,-5],[10,-13],[11,-11]].map(([a,b],i)=>[X+a,gy+b,i<9?'#ffffff':'#bfe0ff']),0)}
    else{ // the lid thrown back on its hinge
      const an=hatch*78*Math.PI/180,c=Math.cos(an),s=Math.sin(an),o=[];for(let b=-34;b<=22;b++)for(let a=-22;a<=40;a++){const u=a*c+b*s+16,v=-a*s+b*c,q=(u/16.8)**2+(v/21)**2;if(q<=1&&v<=1)o.push([X+16+a,gy+b,q>.84?'#d8f0ff':v<-12?'#3a4a90':v<-5?'#5470b8':'#7c9cdc'])}S.part(o,1);
      S.blob([[X+4,gy,6,5,C.boot]],1).limb([X-4,gy+2],[X-7,gy-6],2,2,C.iron,1).blob([[X-7,gy-7,2,2,C.scarf]],1);
      if(!out){head(S,X+hd,gy-9+sit,e,e3,mouth,wag);S.blob([[X+1,gy-3+sit,7,2.4,C.scarf]],1)}}
    // chrome: sky, a dark horizon, then the snow below, all bent round the hull
    const top=['#7f8cc8','#d3ddfb','#9fb0e2','#5a609e','#36366c','#6a74b4','#b8c6f0','#ffffff'],bot=['#2b2a58','#403f78','#626aa8','#98a5dc','#dfe8ff'],o=[];
    for(let i=-32;i<=32;i++){const u=i/32.5,k=Math.sqrt(1-u*u),up=(9.5+sq*.3)*k,dn=(8.5-sq*.4)*k;
      for(let j=0;j<=up;j++){const h=j/Math.max(1,up),t=Math.min(7,Math.max(0,Math.floor(h*7.6+(u<-.62?.6:u>.55?-.9:0))));o.push([X+i,cy-j,Math.abs(u+.46)<.05&&h>.15?'#ffffff':Math.abs(u+.36)<.025&&h>.3?'#eef3ff':top[t]])}
      for(let j=1;j<=dn;j++){const h=j/Math.max(1,dn),t=Math.min(4,Math.floor(h*4.4+(u<-.3?.8:u>.5?-.7:0)));o.push([X+i,cy+j,bot[Math.max(0,t)]])}}
    S.part(o,1);
    {const r=[];for(let i=-34;i<=34;i++)for(let j=-1;j<=2;j++){const lim=34-(j===-1||j===2?1.6:0);if(Math.abs(i)<=lim)r.push([X+i,cy+j,j===-1?(i<8?'#ffffff':'#cfdafa'):j===0?(i<-10?'#dfe7ff':'#a6b3e4'):j===1?'#6c74b4':'#3c3c72'])}S.part(r,0);
      for(let n=0;n<7;n++){const a=(n-3)/3.4,lx=X+Math.sin(a*1.25)*32,q=C.lamp[n%4],lit=on&&(n+lamp)%3===0;S.part([[0,0,lit?q[2]:q[on?1:0]],[1,0,lit?q[2]:q[on?1:0]],[0,1,lit?q[1]:q[0]],[1,1,lit?q[1]:q[0]]].map(([a,b,c])=>[lx-.5+a,cy+b,c]),1)}}
    S.blob([[X,cy+9-sq*.4,11,3.6,C.iron]],1);S.part(Array.from({length:15},(_,i)=>[X-7+i,cy+11-sq*.4-(Math.abs(i-7)>5?1:0),beam?(Math.abs(i-7)<4?'#ffffff':'#a6ffd8'):i%3?'#2f8a86':'#54bf98']),0);
    if(dent)S.part([[-14,-6],[-13,-5],[-12,-5],[-13,-4],[-11,-6],[-10,-5]].map(([a,b])=>[X+a,cy+b,'#2b2a58']),0);
    let R=S;if(tilt||size!==1){R=pxSheet(W,H);const an=-tilt*Math.PI/180,c=Math.cos(an)/size,s=Math.sin(an)/size,Y0=GR-(GR-cy)*size;for(let b=1;b<H-1;b++)for(let a=1;a<W-1;a++){const u=a-X,v=b-Y0,Y=Math.round(cy+u*s+v*c);if(Y<0||Y>=H)continue;const q=S.g[Y][Math.round(X+u*c-v*s)];if(q)R.g[b][a]=q}}
    if(out)person(R,X+out[0],GR-1,{air:out[1],...who});
    return R.done();
  }
  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i,n>1?i/(n-1):0)),ease=u=>u*u*(3-2*u),R0=Math.round,TAU=Math.PI*2;
  const HURT={dx:6,tilt:17,sq:2,on:0,dent:1,e:'hurt',mouth:'oh',ant:9,wag:3,hd:3},HURT2={dx:9,tilt:10,on:0,dent:1,e:'hurt',mouth:'grit',ant:-6,wag:-2,hd:2};
  const idle=t=>{const y=16+R0(Math.sin(t/80*TAU*2)*1.4),q={y,lamp:Math.floor(t/4),tilt:0},deep=12+y-16;
    if(t<12)return{...q,e:t<3?'left':'down',e3:'left'};
    if(t<38){const u=t<24?(t-12)/10:t<28?1:1-(t-28)/9;return{...q,probe:Math.max(1,R0(Math.min(1,u)*deep)),jar:t>=25?1:0,e:t<36?'down':'dl',e3:t>25&&t<30?'down':'left',mouth:t>25?'o':'flat'}}
    if(t<44)return{...q,e:'wide',e3:'wide',mouth:'o',wag:t%4<2?2:-1};if(t<66)return{...q,note:1,pen:[0,1,2,1][Math.floor(t/2)%4],e:t>54&&t<59?'up':'down',e3:'left',mouth:'flat'};
    if(t<75)return{...q,note:2,e:'happy',e3:'left',mouth:'smile',wag:t%4<2?1:0};return{...q,e:'left',mouth:'flat'}};
  // where the scientist and the saucer are after it bails out, in ticks from the jump
  const away=t=>{const px=t<17?R0(9-ease(t/17)*35+Math.sin(t*.6)*2*(t>4?1:0)):t<25?-26:R0(-26+(t-25)*4.2),air=t<3?34+t*5:t<17?R0(49*(1-((t-3)/14))):0,go=t-41,s=go<0?9:9+go*4.8,hop=go<0?0:Math.abs(Math.sin(go*.55)),y=t<17?R0(12-t*.65):go<0?(t>35?[2,4,2][(t>>1)%3]:1):R0(1+hop*9);
    const who=t<3?{e:'wide',mouth:'oh',brolly:0,bk:0}:t<17?{e:'down',e3:t%8<4?'right':'up',mouth:'o',wag:t%6<3?1:-1}:t<21?{e:'right',mouth:'flat'}:t<25?{e:'shut',e3:'right',mouth:'flat'}:{e:'right',e3:'left',mouth:'flat',step:t%4<2?1:-1};
    return{dx:R0(s),y,hatch:1,on:t>35?1:0,lamp:t>>1,dent:1,tilt:t<17?R0(Math.sin(t*.9)*7*(1-t/22)):t<=35?-5:go<0?(t%4<2?3:-4):R0(Math.cos(go*.55)*9),ant:t<=35?7:R0(Math.sin(t*1.5)*6),out:[px-R0(s),air],who}};
  const M=MONSTERS.ufo={draw,w:W,h:H,x:CX,g:GR,land:26,gone:66,moves:{
    // a light among the stars that jumps from place to place, bigger each time, until it stops with a jolt and the pilot sees stars too
    arrive:[[{dx:-50,rise:62,size:.18},3],[{dx:-50,rise:62,size:.18,lamp:1},2],[{dx:36,rise:58,size:.26,lamp:2},4],[{dx:-30,rise:44,size:.4,lamp:3},4],[{dx:40,rise:32,size:.58,lamp:4,tilt:0},4],[{dx:-14,rise:14,size:.8,lamp:5},3],[{dx:4,rise:-4,sq:4,tilt:7,e:'wide',mouth:'oh',ant:8,hd:-2},2],[{rise:2,sq:-2,tilt:-8,e:'hurt',mouth:'oh',ant:-8,hd:2},2],[{tilt:6,e:'hurt',mouth:'grit',ant:5},2],[{tilt:-3,e:'shut',e3:'hurt',ant:-3,wag:1},3],[{e:'shut',e3:'up'},3],[{e:'left',e3:'left',mouth:'o'},4],[{e:'left',mouth:'smile',wag:2},4],[{note:1,e:'down',e3:'left',lamp:1},5],[{lamp:2},3]],
    // lowers a scoop, takes a sample of snow, is astonished, writes it all down. One eye stays on the student
    idle:N(40,i=>[idle(i*2),2]),
    // the beam comes on and the snow gets up and builds itself into a snowman; it is carried over the student, and let go. Results are noted
    attack:[[{e:'left',e3:'up',mouth:'smile'},2],[{sq:3,y:13,tilt:-6,e:'dl',mouth:'smile',lamp:1},3],...N(5,(i,u)=>[{rise:R0(ease(u)*30),dx:R0(u*5),sq:-1,beam:1,e:'down',e3:'left',lamp:2+i},1]),...N(4,i=>[{rise:30+i%2,dx:5,beam:1,e:'down',e3:i>1?'left':'down',mouth:'o',lamp:7+i},1]),
      ...N(8,(i,u)=>[{rise:R0(30+ease(u)*9),dx:R0(5-ease(u)*109),tilt:-R0(Math.sin(u*3.14)*13),ant:R0(Math.sin(u*3.14)*8),beam:1,e:'left',e3:'dl',mouth:'smile',lamp:11+i},1]),[{rise:39,dx:-104,tilt:4,beam:1,e:'down',mouth:'smile',lamp:19},2],[{rise:42,dx:-104,sq:-2,e:'down',mouth:'grit',lamp:20},2],[{rise:40,dx:-104,e:'wide',mouth:'o',lamp:21},2],[{rise:39,dx:-104,note:1,pen:0,e:'down',e3:'dl',lamp:22},2],[{rise:39,dx:-104,note:1,pen:2,e:'down',e3:'dl',lamp:23},2],[{rise:39,dx:-104,note:2,e:'happy',e3:'happy',mouth:'smile',lamp:24},3],
      ...N(7,(i,u)=>[{rise:R0(39*(1-ease(u))),dx:R0(-104+ease(u)*104),tilt:R0(Math.sin(u*3.14)*12),ant:-R0(Math.sin(u*3.14)*8),e:'left',e3:'left',mouth:'flat',lamp:25+i},1]),[{sq:1},2]],
    hurt:[[HURT,2],[HURT2,4],[{dx:5,tilt:-6,on:0,dent:1,e:'wide',mouth:'grit',ant:4},3],[{dx:1,tilt:2,e:'shut',e3:'left'},2]],
    // it wobbles and smokes. The scientist bails out under an umbrella and goes home on foot; the saucer hops along behind, like a dog
    escape:[[HURT,3],[HURT2,3],[{dx:9,y:15,tilt:-11,on:0,dent:1,e:'wide',mouth:'oh',ant:-6,hd:-2},2],[{dx:9,y:13,tilt:10,on:0,dent:1,e:'down',e3:'up',mouth:'grit',ant:7,hd:2},2],[{dx:9,y:12,tilt:3,on:0,dent:1,hatch:.5,e:'up',mouth:'grit'},1],[{dx:9,y:12,on:0,dent:1,hatch:1,sit:-3,e:'up',mouth:'grit'},2],...N(30,i=>[away(i*2),2]),[{dx:190},3]],
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,B=['#1c6a58','#4fe0a0','#a6ffd8','#ffffff'],SP=['#a8402e','#ff9a48','#ffe08a','#ffffff'],SM=['#2a2440','#4a4266','#6e6690','#9a94ba'];
      const at=(m,t)=>{for(const[q,n]of M.moves[m]){if(t<n)return q;t-=n}return null};
      const MAN=['....bbbbb....','....bBbbb....','...bbbbbbb...','....wwwws....','...wwwwwss...','...kwwkwss...','.ooowwwwss...','...wwwwsss...','...rrrrrRR...','..wwwwwwsRR..','.wwwkwwwsss..','t.wwwwwwsss.t','.twwkwwwssst.','..wwwwwssss..','.wwwwwwwwsss.','wwwwwwwwwssss','wwwwkwwwwssss','wwwwwwwwwssss','.wwwwwwwssss.','..wwwwwssss..'],MK={b:'#3f63b4',B:'#9cc0f4',w:'#ffffff',s:'#b9cbee',k:'#1a1430',o:'#f58a2c',r:'#d8394a',R:'#8e2236',t:'#7a5136'};
      const man=(X,Y,from=0)=>{X=R0(X)-6;Y=R0(Y)-19;const on=(i,j)=>j>=from&&MAN[j]&&MAN[j][i]&&MAN[j][i]!=='.';for(let j=-1;j<=20;j++)for(let i=-1;i<=13;i++){if(on(i,j))p(X+i,Y+j,MK[MAN[j][i]]);else if(on(i+1,j)||on(i-1,j)||on(i,j+1)||on(i,j-1))p(X+i,Y+j,'#4a5590')}};
      if(mv==='arrive'){ // each jump leaves its line behind for a moment
        const J=[[5,0],[9,1],[13,2],[17,3],[20,4]],P=[[-50,62,.18],[36,58,.26],[-30,44,.4],[40,32,.58],[-14,14,.8],[4,0,1]].map(([a,b,c])=>[x+a,G-18*c-b]);
        for(const[t,i]of J){const u=k-t;if(u<0||u>5)continue;const[a,b]=P[i],[c,d]=P[i+1],n=Math.hypot(c-a,d-b);for(let q=0;q<n;q++){const v=q/n;if(v<u/5-.1||fxRand(q,i+4)<u/7)continue;const w=(1+i*.5)*(1-u/6)*v;for(let e=-w;e<=w;e++)p(a+(c-a)*v,b+(d-b)*v+e,Math.abs(e)<.6?'#ffffff':'#a6ffd8')}if(u<4)star(p,u,c,d,7+i*3,B)}
        if(k<5)glint(p,k,x-50,G-66,4,B);const s=k-20;ring(p,s,x,G+1,10,48,FX_C.snow,.25,9);for(const d of[-22,0,22])puff(p,s,x+d,G,6,FX_C.snow,d+30);for(let i=0;i<3;i++){const u=k-24;if(u>=0&&u<9){const a=u*.8+i*2.1;glint(p,3,x+Math.cos(a)*15,G-60+Math.sin(a)*4,1,SP)}}}
      if(mv==='idle'){const t=k%80;if(t>=22&&t<31){puff(p,t-23,x-6,G,4,FX_C.snow,4);bits(p,t-24,x-6,G-2,7,FX_C.snow,{sp:1.4,up:1.4,seed:4,life:8})}const e=t-38;if(e>=0&&e<8)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2],[0,4],[1,4]])p(x-22+a,G-64+b-(e<2?0:1),e<6?'#ffd45e':'#b98a3a')}
      if(mv==='attack'){const q=at('attack',k)||{},X=x+(q.dx||0),E=95-(q.y==null?16:q.y)-(q.rise||0);
        if(k>=5&&k<24){const on=Math.min(1,(k-4)/3),end=k<14?G+1:E+27,h=(end-E)*on;for(let j=0;j<h;j++){const w=6+j/(end-E)*13,band=(j+k*3)%12;for(let i=-w;i<=w;i++){const edge=Math.abs(i)>w-1.2;if(edge||(R0(X+i)+R0(E+j))%2===0&&(band<4||(R0(X+i)>>1)%2===0))p(X+i,E+j,edge?'#4fe0a0':band<4?'#e2fff0':'#7cf0bc')}}
          if(k<15)for(let i=0;i<18;i++){const b=5+(i%6),u=(k-b)/5;if(u<0||u>1)continue;const X0=X+(fxRand(i,2)-.5)*34*(1-u*.8),Y=G-u*u*(G-E-16),r=i%3?1:2;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)if(a*a+c*c<=r*r+.5)p(X0+a,Y+c,a+c<0?'#ffffff':'#b9cbee')} // clods of snow float up
          if(k<14)for(let i=-15;i<=15;i++){const h=2.6*(1-(i/15.5)**2)*Math.min(1,(k-4)/4);for(let j=0;j<h;j++)p(X+i,G+3+j,'#9e9dcd')} // and leave a hollow
          if(k>=8)man(X+(k>14&&k<22?3:Math.sin(k*1.1)*1.2),E+20+(k<13?(13-k)*3:0),k<9?14:k<11?8:k<12?3:0);if(k===12)star(p,1,X,E+8,7,B)}
        if(k>=24&&k<26)man(x-104,60+(k-24)*11+4);if(k===24||k===25)for(let i=0;i<6;i++)for(let j=0;j<8;j++)p(x-112+i*3,34+(k-24)*10+j+fxRand(i,k)*6,'#e4f4ff');
        const s=k-26;star(p,s,hx+42,G-32,16,FX_C.ice);bits(p,s,hx+40,G-30,46,FX_C.snow,{sp:4.6,up:3,seed:5,life:16});puff(p,s,hx+40,G-28,14,FX_C.snow,2);puff(p,s,hx+26,G-8,10,FX_C.snow,3);puff(p,s,hx+56,G-8,10,FX_C.snow,6);ring(p,s,hx+40,G+1,8,38,FX_C.snow,.25,9);
        if(s>=0&&s<24){for(let i=-19;i<=19;i++){const h=5.4*(1-(i/19.5)**2)+fxRand(i+30,4)*1.6;for(let j=0;j<h&&!(s>18&&fxRand(i*5+j,s)<.5);j++)p(hx+40+i,G+3-j,j>h-1.5?'#ffffff':'#cfd4f0')} // the heap, and the bucket rolls away
          const u=Math.min(1,s/12),bx=hx+44+u*30,by=G-3-Math.abs(Math.sin(u*7))*22*(1-u);if(s<18||s%2)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const a=s<12?s*.9:1.57,U=i*Math.cos(a)+j*Math.sin(a),V=-i*Math.sin(a)+j*Math.cos(a);if(Math.abs(U)<2.4+V*.3&&Math.abs(V)<3)p(bx+i,by+j,U<-.6?'#9cc0f4':U<1?'#3f63b4':'#263f80')}}}
      const smoke=(X,Y,n,rate=1)=>{for(let i=0;i<n;i++){const u=((k*rate+i*9)%27)/27;if(u*27>k)continue;const r=1.6+u*3.4,sx=X+u*9+Math.sin(u*8+i)*2,sy=Y-u*30;for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++)if(j*j+q*q<=r*r&&fxRand(R0(sx+q)*7+R0(sy+j)*3,i)>(u-.35)*1.5)p(sx+q,sy+j,SM[q+j<-r*.5?3:q+j<r*.4?2:1])}};
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-10,G-32,18,SP,{sp:3.4,seed:2});star(p,k-1,x-14,G-32,8,SP);for(let i=0;i<4;i++){const u=k-1;if(u>=0&&u<13){const X=x-8+(fxRand(i,4)-.4)*u*6,Y=Math.min(G+1,G-34-u*(3+i*.5)+u*u*.42);p(X,Y,'#eef2ff');p(X+1,Y,'#a4b0de');p(X,Y+1,'#5f659c');p(X+1,Y+1,'#a4b0de')}}}
      if(mv==='escape'){bits(p,k,x-10,G-32,18,SP,{sp:3.4,seed:2});const q=at('escape',k);if(q&&q.dx<150)smoke(x+q.dx+13,G-20-(q.y==null?16:q.y),k<15?4:3);for(const t of[6,9,12])bits(p,k-t,x+4+t*2,G-30,7,SP,{sp:2.2,seed:t,life:8});
        puff(p,k-13,x+9,G-50,8,FX_C.snow,3);puff(p,k-30,x-26,G,5);for(const d of[-20,6,24])puff(p,k-30,x+9+d,G,7,FX_C.snow,d+22);for(let i=0;i<5;i++)puff(p,k-55-i*5.7,x+14+i*27,G,6,FX_C.snow,i);for(let i=0;i<9;i++)puff(p,k-39-i*4,x-24+i*16,G,2.4,FX_C.snow,i+3)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
