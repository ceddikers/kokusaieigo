'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Pickaxe woodpecker: a green woodpecker with a pickaxe for a head. It is a good head, but it is far too heavy, and most of the day goes into
// holding it up. It brings its own mine prop to work, with the time clock on it: a card in the slot when it begins, and again, gladly, when it stops.
{
  const C={green:['#0f4a4c','#1f8068','#4cba74','#b4ec94'],far:['#0c3540','#175a58','#2f8468','#6fb888'],cream:['#b09a88','#e2cfae','#fbf0d2','#ffffff'],bar:'#3d4a5c',steel:['#39406c','#7280b0','#bccaec','#ffffff'],red:['#861a34','#d63a3c','#ff7352','#ffc09a'],wood:['#3c2234','#74483f','#a8745a','#d8ab86'],end:['#8a5a48','#c8966c','#ecc89c','#fff0d0'],towel:['#8ea6d8','#d3e2f8','#ffffff','#ffffff'],foot:['#8a4a1c','#dc8c2c','#ffc654','#fff0ae'],iron:['#23284a','#46527e','#7d8cbc','#c8d6f4'],wing:['#141c38','#26365c','#456090','#86a8d4'],ink:'#1a1026',tongue:'#e8506a'};
  const W=206,H=150,CX=128,GR=132,LP=33,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const two=a=>a.map(r=>r+'.'+r),EYES={tired:two(['.....','kkkkk','wwwww','wkkww','wkkww','.www.']),open:two(['.www.','wwwww','wkkww','wkkww','wwwww','.www.']),shut:two(['.....','.....','.....','k...k','kkkkk','.kkk.']),wide:two(['wwwww','wwwww','wwkww','wwwww','wwwww','.www.']),tight:['kk.......kk','.kkk...kkk.','...kk.kk...','.kkk...kkk.','kk.......kk','...........'],mean:['kk.......kk','kkkk...kkkk','wwkkk.kkkww','wkkww.wkkww','wkkww.wkkww','.www...www.'],happy:two(['.....','.kkk.','kk.kk','k...k','.....','.....']),down:two(['.....','.....','kkkkk','wwwww','wkkww','.kkw.']),dizzy:two(['.www.','wkkkw','kwwwk','kwkwk','wkkww','.www.'])};
  const CLOCK=['......rRrrr......','.....rRRrrrs.....','.....rRrrrrs.....','.iiiiiiiiiiiiiii.','iIIIIIIIIIIIIIIIi','iIcccccccccccccIi','iIcCCCCCCCCCCCcIi','iIcCCCCCkCCCCCcIi','iIcCCCCCkCCCCCcIi','iIcCCCCCkkkCCCcIi','iIcCCCCCCCCCCCcIi','iIcCCCCCCCCCCCcIi','iIcccccccccccccIi','iIIIIIIIIIIIIIIIi','iIIdddddddddddIIi','.iiiiiiiiiiiiiii.'];
  const CK={r:C.red[1],R:C.red[3],s:C.red[0],i:C.iron[1],I:C.iron[2],c:C.cream[1],C:C.cream[2],k:C.ink,d:C.ink};
  function shape(S,x,y,a,R,fn,sep){const o=[],c=Math.cos(a*D),s=Math.sin(a*D),[u0,u1,v0,v1]=R,q=[[u0,v0],[u1,v0],[u0,v1],[u1,v1]].map(([u,v])=>[u*c-v*s,u*s+v*c]),mn=i=>Math.floor(Math.min(...q.map(t=>t[i]))),mx=i=>Math.ceil(Math.max(...q.map(t=>t[i]))),i0=mn(0),i1=mx(0),j0=mn(1),j1=mx(1);
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const e=fn(i*c+j*s,-i*s+j*c);if(e)o.push([x+i,y+j,e])}return S.part(o,sep)}
  // light for a point on a round thing that has been turned by a
  const tone=(n,m,a)=>{const d=n*n+m*m;if(d>1)return-1;const c=Math.cos(a*D),s=Math.sin(a*D),l=-.45*(n*c-m*s)-.68*(n*s+m*c)+.58*Math.sqrt(1-d);return l>.8?3:l>.32?2:l>-.12?1:0};
  // where everything is. All poses hang together from the foot of the prop up
  function bones(p){const{th=0,ln=0,sw=0,hr=0,nl=9,sq=0}=p,e=th<0?-7:7,c=Math.cos(th*D),s=Math.sin(th*D),B=[CX+e-e*c,GR-1-e*s],A=th+ln,ca=Math.cos(A*D),sa=Math.sin(A*D),at=(u,v)=>[B[0]+u*c-v*s,B[1]+u*s+v*c],T=at(0,-LP),bd=(u,v)=>[T[0]+u*ca-v*sa,T[1]+u*sa+v*ca],N=bd(-1,-30+sq),n=A+sw,Q=[N[0]+Math.sin(n*D)*nl,N[1]-Math.cos(n*D)*nl],ha=n+hr,hd=(u,v)=>[Q[0]+u*Math.cos(ha*D)-v*Math.sin(ha*D),Q[1]+u*Math.sin(ha*D)+v*Math.cos(ha*D)];return{B,A,at,T,bd,N,n,Q,ha,hd}}
  function wing(S,sh,to,spread,far){const r=far?C.far:C.green,a=Math.atan2(to[1]-sh[1],to[0]-sh[0]),l=Math.hypot(to[1]-sh[1],to[0]-sh[0]),q=(t,b)=>[sh[0]+Math.cos(a+b)*l*t,sh[1]+Math.sin(a+b)*l*t];
    for(const i of[4,3,2,1,0]){const b=(i-1.6)*spread,k=1-i*.09,e=q(k,b),m=q(.22,b*.4);S.limb(m,e,6,4,C.wing,1);for(const t of[.62,.84])S.part([[...q(k*t,b),'#ffffff'],[...q(k*t+.05,b),'#cfdcf6']])}
    for(const i of[2,1,0])S.limb(sh,q(.5-i*.06,(i-.8)*spread*1.15),6.5,5,r,1);S.limb(sh,q(.26,0),10,8,r,0)}
  function draw(p){
    const{eyes='tired',beak=0,wa=[9,24],wb=[12,21],spread=.17,card=0,hold=null,bell=0,fly=0,sq=0,cap=1}=p,S=pxSheet(W,H),K=bones(p),{B,A,at,T,bd,N,n,Q,ha,hd}=K,th=p.th||0;
    // far wing and tail
    wing(S,bd(5,-25+sq),bd(5+wb[0],-25+sq+wb[1]),spread*1.1,1);
    for(const[a,b,w]of[[18,9,6],[14,12,6.4],[10,13,6]])S.limb(bd(6,-8),bd(a,b),7,w-2.4,C.wing,1);
    // the prop: a squared timber with an iron shoe, and old marks from the beak
    shape(S,B[0],B[1],th,[-9,9,-LP,0],(u,v)=>{if(Math.abs(u)>7.5)return null;if(v>-5)return C.iron[v<-4?3:u<-4?2:u<3?1:0];if(v<-LP+3)return C.end[v<-LP+1?3:u<0?2:1];
      if([[-4,-28],[4,-25],[-5,-11],[5,-9],[2,-29]].some(([a,b])=>Math.hypot(u-a,(v-b)*1.2)<1.5))return C.wood[0];const g=(Z(v)*3+Z(u)*17+400)%29;return g<2?C.wood[u<-3?2:0]:C.wood[u<-4.5?3:u<1.5?2:u<5?1:0]},1);
    // time clock, with a bell on the top
    {const j=bell?(bell%2?1:-1):0;shape(S,...at(j*.6,0),th+j*3,[-9,9,-23,-6],(u,v)=>{const r=CLOCK[Math.floor(v+22.5)],e=r&&r[Math.floor(u+8.5)];return e&&CK[e]||null},1);if(card>=2){const h=card>2?9:5;shape(S,B[0],B[1],th,[-5,5,-9-h,-7],(u,v)=>v<-8&&u>-5&&u<4?(v<-6.5-h?C.red[1]:'#ffffff'):null,1)}}
    // legs, body
    for(const s of[4,-4])S.limb(bd(s*.8,-5),at(s,-LP-1),5,3.6,C.foot,1);
    {const c0=bd(0,-17+sq*.5),rx=14+sq*.5,ry=18-sq*.5;shape(S,c0[0],c0[1],A,[-17,17,-20,20],(u,v)=>{const w=rx*(v<0?1-.16*(v/ry)**2:1),t=tone(u/w,v/ry,A);if(t<0)return null;if(u<-1+Math.sin((v+4)*.2)*3.4+(v>8?3:0)){if(v>-2&&((Z(v)+40)%4)===0&&Math.abs(((u+30)%5)-2.5)<1.6)return C.bar;return C.cream[Math.max(1,t)]}return((Z(u)*5+Z(v)*3+90)%17)===0&&t<3?C.green[Math.min(3,t+1)]:C.green[t]},1)}
    for(const s of[4,-4]){const f=at(s,-LP);S.part([-3,-2,-1,0,1,2].flatMap(i=>{const g=at(s+i,-LP-1),b=at(s+i,-LP);return[[...g,C.foot[i<0?3:2]],[...b,i%2?C.foot[1]:C.foot[2]]]}).concat([[...at(s-3,-LP+1),C.foot[1]],[...at(s-1,-LP+1),C.foot[1]],[...at(s+1,-LP+1),C.foot[1]]]),1)}
    // neck and towel
    S.limb(N,Q,14,12,C.green,1);
    {const a=bd(-12,-27+sq),b=bd(6,-26+sq),m=bd(-1,-23.5+sq);S.limb(a,m,6,7,C.towel,1).limb(m,b,7,6,C.towel,0);for(const t of[.08,.34,.6]){const u=a[0]+(b[0]-a[0])*t,v=a[1]+(b[1]-a[1])*t+(1-Math.abs(t-.5)*2)*2.6;S.part([[u,v,'#3f6fd0'],[u+1,v,'#3f6fd0'],[u,v+1,'#3f6fd0'],[u+1,v+1,'#3f6fd0']])}for(const[q,w]of[[-14,-17],[-8.5,-16]])S.limb(bd(-10.5,-24+sq),bd(q,w+sq),3.4,4.6,C.towel,1)}
    const to=hold==='head'?hd(-4,9):bd(3+wa[0],-25+sq+wa[1]),back=(p.sw||0)>60,near=()=>wing(S,bd(3,-25+sq),to,spread,0);if(back)near();
    // the head: one piece of steel from the point of the beak to the blade at the back
    const jaw=hd(-8,5.6),jt=hd(-25,6.4+beak*9);if(beak)S.limb(hd(-8,5),hd(-19,6.5+beak*3),3,3,[C.tongue,C.tongue,C.tongue,C.tongue],0);S.limb(jaw,jt,6,1.8,C.steel,1);
    shape(S,Q[0],Q[1],ha,[-43,31,-13,15],(u,v)=>{const cv=u*u*.0062-1.5,f=u<0?-u/42:u/30;if(f>1)return null;const h=u<0?8.8*Math.pow(1-f,.82)+.55:7.4-3.8*Math.sin(f*Math.PI*.8)+(f>.72?(f-.72)*7:0),d=(v-cv)/h;if(Math.abs(d)>1)return null;const c=Math.cos(ha*D),k=c>-.3?d:-d;
      if(u<-33||u>25)return k<.2?C.steel[3]:C.steel[2];if(((u*7+Z(v)*13+900)%41)<1.2&&u>-30)return C.steel[0];return C.steel[k<-.45?3:k<.05?2:k<.62?1:0]},1);
    // the end of the handle comes out at the top, as it should; then the round eye of the pick, in red paint
    shape(S,Q[0],Q[1],ha,[-5,6,-15,-7],(u,v)=>u<-3.5||u>4?null:v<-12.6?C.end[u<0?3:2]:C.wood[u<-1?3:u<3?2:1],1);
    shape(S,Q[0],Q[1],ha,[-12,12,-11,11],(u,v)=>{const t=tone(u/11.4,v/10,ha);if(t<0)return null;if(cap&&v<-2.6+Math.sin(u*.9)*1.3+(u>4?3:0))return((Z(u)*7+Z(v)*5+80)%23)===0?C.steel[2]:C.red[t];return C.steel[t]},1);
    // eyes: turned only by quarter turns, so that they stay clean
    {const q=((Math.round(ha/90)%4)+4)%4,m=EYES[eyes],w=m[0].length,g=m.length,pt=(i,j)=>{const u=i-w/2+.5-1.5,v=j-g/2+.5+1;return q===0?[u,v]:q===1?[-v,u]:q===2?[-u,-v]:[v,-u]},o=[],cx=Z(Q[0]),cy=Z(Q[1]),plain=/shut|tight|happy/.test(eyes);
      if(!plain)for(let j=-1;j<=g;j++)for(let i=-1;i<=w;i++){let n=0;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(m[j+b]&&m[j+b][i+a]&&m[j+b][i+a]!=='.')n=1;if(n){const[x,y]=pt(i,j);o.push([cx+x,cy+y,C.ink])}}
      m.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.'){const[x,y]=pt(i,j);o.push([cx+x,cy+y,c==='w'?'#ffffff':C.ink])}}));S.part(o,0)}
    // near wing; it can also hold the head or the card
    if(!back)near();
    if(card===1)S.part(Array.from({length:77},(_,i)=>[to[0]-4+i%7,to[1]-2+(i/7|0),(i/7|0)<2?C.red[1]:((i/7|0)%3===1&&i%7>0&&i%7<5)?'#9aaed8':'#ffffff']),1);
    const out=S.done();for(let y=GR+2;y<H;y++)out[y].fill(null);return out; // what is under the snow, one does not see
  }
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&typeof b[0]==='number'?b.map((v,i)=>mix(a[i]??v,v,u)):b;
  const B0={dx:0,rise:0,th:0,ln:0,sw:-8,hr:4,nl:9,sq:0,eyes:'tired',beak:0,wa:[9,24],wb:[12,21],spread:.17,card:0,hold:null,bell:0},SNAP='eyes card hold bell'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // one beat of the wings in six ticks: down is quick
  const beat=k=>{const f=k%6;return f<2?{wa:[21,-24],wb:[25,-19],spread:.3}:f<3?{wa:[31,-5],wb:[31,-2],spread:.28}:f<5?{wa:[20,18],wb:[25,12],spread:.2}:{wa:[29,3],wb:[30,2],spread:.24}},OUT={wa:[29,-11],wb:[-32,-9],spread:.26},UP={wa:[18,-26],wb:[-20,-25],spread:.26};
  const HIT={dx:6,th:13,ln:8,sw:34,hr:10,eyes:'tight',beak:1,wa:[20,-12],wb:[-20,-6],spread:.3};
  const M=MONSTERS.pickpecker={draw,w:W,h:H,x:CX,g:GR,land:26,gone:56,moves:{
    // late for work, with everything in its feet. It drops the prop, the prop shakes, the head goes down. Then the card: good morning
    arrive:track([[(k,u)=>{const b=beat(k);return{...b,dx:76*(1-u),rise:9+22*(1-u)+(k%6<3?0:3)-u*2,th:12*(1-u)+Math.sin(k*.5)*5,ln:-6,sw:-38-(k%6<3?0:6),hr:-16,nl:11,eyes:'tight',beak:k%6<3?1:.4}},21],[{rise:0,th:0,...UP,ln:0,sw:20,eyes:'wide',nl:12},2,2,'in'],[{sq:5,ln:-6,sw:-62,hr:-26,eyes:'tight',nl:8,wa:[12,14]},3,1],[k=>({th:k%2?2:-2,sq:1,ln:-6,sw:-56,hr:-22,eyes:'shut'}),5],[{hold:'head',sw:2,hr:0,eyes:'tight',ln:3},4,3],[{eyes:'open',ln:0},2,1],[{card:1,wa:[-17,10],eyes:'down',sw:-14},4,2],[{card:1,wa:[-12,34],eyes:'down',sw:-24,hr:-6,ln:-5},2,2],[k=>({card:3-(k>1?1:0),bell:k+1,wa:[-12,k<2?37:34],eyes:k<3?'tight':'happy',sw:-20,ln:-4}),6,1],[{},4,3]]),
    // the head has a plan of its own, and the plan is down
    idle:track([[k=>({sq:Math.max(0,Math.sin(k*.42))*1.2,sw:-8-Math.max(0,Math.sin(k*.42))*2}),15],[(k,u)=>({eyes:u<.45?'tired':'shut',ln:-6*u*u,sw:-8-38*u*u,hr:4-20*u}),18],[{eyes:'shut',ln:-6,sw:-48,hr:-18},4,3],[{eyes:'wide',beak:.7,ln:-6,sw:-46,hr:-14,...OUT},3,3],[k=>({eyes:'wide',beak:.7,ln:-5+k*.4,sw:-43+k*2,hr:-12,...(k%6<3?UP:OUT)}),9,3],[{hold:'head',eyes:'tight',sw:-16,hr:-4},7,7],[{hold:'head',eyes:'tight',ln:1,sw:0,hr:2},5,5],[{hold:'head',eyes:'down',ln:1,sw:-1,hr:0},7,3],[{},6,6]]),
    // up with it, and over, and further than it wanted; and there it stands, and thinks. Then the whole thing comes down, prop and all
    attack:track([[{eyes:'mean',ln:-7,sw:-22,hr:-6,sq:3,wa:[13,12]},3,2],[(k,u)=>({eyes:'tight',ln:-7+u*13,sw:-22+72*u*u,hr:-6+6*u,wa:[18,4-u*8],wb:[-15,6],spread:.24,th:u*2}),7],[{eyes:'wide',beak:.6,ln:15,sw:112,hr:8,th:6,nl:12,...OUT},3,2,'back'],[k=>({eyes:'wide',beak:.6,ln:15+(k%4<2?1.5:-1.5),sw:112+(k%4<2?3:-2),hr:8,th:6+Math.sin(k*1.1)*2.4,nl:12,...(k%4<2?UP:OUT)}),7],[{eyes:'mean',ln:9,sw:96,hr:4,th:-5,nl:12,...UP},2,1],[(k,u)=>({eyes:'mean',beak:1,dx:-14*u*u,ln:9-u*21,sw:96-106*u*u,hr:4-u*8,th:-5-75*u**1.7,nl:12,wa:[22,-6],wb:[22,-14],spread:.26}),4],
      [k=>({dx:-14,eyes:k<4?'tight':'dizzy',ln:-12+(k%2?1.4:-1.4)*(k<6?1:0),sw:-10,hr:-4,th:-80,nl:12,wa:k<3?[22,-6]:[16,10],wb:[20,-6],spread:.2}),8],[k=>({dx:-14,eyes:'tight',ln:-6,sw:-8,hr:-6,th:-78+(k%4<2?2:-1),nl:14+(k%4<2?2:0),...(k%4<2?UP:{wa:[20,8],wb:[22,4],spread:.24})}),5,1],[(k,u)=>({dx:-14+14*u,eyes:'wide',beak:.6,ln:-6+u*10,sw:-8+u*40,hr:0,th:-78+90*u**.8,nl:12,...OUT}),4],[{eyes:'wide',th:11,ln:6,sw:28,...UP},2,1],[{eyes:'tight',th:-7,ln:-6,sw:-34,hr:-10,...OUT},3,2],[{eyes:'tight',th:4,hold:'head',sw:0},3,2],[{},4,3]]),
    hurt:track([[HIT,2],[k=>({dx:9,th:9+(k%2?-3:3),ln:4,sw:22,hr:k%2?9:-9,eyes:'tight',beak:.7,wa:[18,-4],wb:[-18,-2],spread:.26}),4,1],[{dx:5,th:-6,ln:-6,sw:-32,hr:-12,eyes:'dizzy',wa:[12,12]},4,3],[{dx:1,th:2,eyes:'dizzy',sw:-4},2,1]]),
    // it swings right round and strikes its own clock. The bell! That bell! It is never this light on its feet at any other time of the day
    escape:track([[HIT,3],[{dx:10,th:12,ln:14,sw:92,hr:8,eyes:'dizzy',beak:.6,...OUT},4,3],[{dx:8,th:0,ln:-20,sw:-112,hr:14,nl:13,eyes:'tight',...UP},2,2,'in'],[k=>({dx:8+(k%2),th:k%2?1.5:-1.5,ln:-20,sw:-110,hr:14+(k%2)*3,nl:13,eyes:k<5?'dizzy':'wide',bell:k+1,wa:[16,6],wb:[-12,10]}),11],[{dx:8,eyes:'wide',ln:0,sw:0,hr:4,bell:1,...OUT},3,2],[{dx:8,eyes:'happy',card:1,wa:[-17,9],bell:2,sw:4},4,2],[k=>({dx:8,card:k<2?3:2,eyes:'happy',wa:[-12,36],sw:-14,ln:-4,bell:k<4?k+1:0}),5,1],[{dx:8,eyes:'happy',sq:5,ln:-4,sw:-16,wa:[17,12],wb:[20,12],spread:.24},3,2],[(k,u)=>({...beat(k),dx:8+100*u**1.7,rise:86*u**1.25+(k%6<3?0:3),th:14*u+Math.sin(k*.6)*7,ln:4,sw:6,hr:6,eyes:'happy',beak:k%8<4?.8:0}),22],[{dx:220,rise:120},1]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,RK=['#6b4c7c','#8a6690','#f2f6ff','#c9d4f6'],pose=(m,t)=>{const l=M.moves[m];return(l[clamp(t,0,l.length-1)]||l[0])[0]};
      const scr=(q,P)=>[x+q.dx+P[0]-CX,G-GR+P[1]+2-q.rise],ding=(X,Y,t)=>{if(t<0||t>7)return;for(let i=0;i<8;i++){const a=i*TAU/8+.2,r=6+t*2;for(let d=0;d<3-t*.3;d++)p(X+Math.cos(a)*(r+d),Y+Math.sin(a)*(r+d)*.9,t<4?'#fff2b0':'#ffc654')}};
      const chips=(X,Y,t,n,s,cols)=>{if(t<0||t>14)return;for(let i=0;i<n;i++){const v=1.6+fxRand(i,s)*3.4,a=-Math.PI*(.1+fxRand(i,s+1)*.8),X1=X+Math.cos(a)*v*t,Y1=Math.min(G+3,Y+Math.sin(a)*v*t+t*t*.22),c=cols[i%cols.length];p(X1,Y1,c);if(t<9)p(X1+1,Y1,c);if(t<5){p(X1,Y1+1,c);p(X1+1,Y1+1,c)}}};
      const feather=(X,Y,t,i)=>{if(t<0||t>26)return;const a=X+Math.sin(t*.35+i)*5,b=Math.min(G+1,Y+t*1.3);for(let j=-2;j<=2;j++)p(a+j,b+Math.sin(t*.35+i)*j*.4,j<0?C.green[3]:C.green[2])};
      const bellAt=q=>scr(q,bones(q).at(0,-22));
      // the way the pick has gone, from one tick to the next
      const sweep=(m,t,n,u0)=>{for(let j=0;j<n;j++)for(let i=0;i<16;i++){const a=pose(m,t-j-1),b=pose(m,t-j),q={};for(const e of['th','ln','sw','hr','nl','sq','dx','rise'])q[e]=mix(a[e],b[e],i/16);const K=bones(q);for(let e=u0;e>-41;e-=3){if(fxRand(i+j*16,Z(e)+60)<.2+j*.3)continue;const P=scr(q,K.hd(e,e*e*.0062-1.5));if(P[1]<G+2){p(P[0],P[1],e<-32?'#ffffff':j?'#8f9cd6':'#cfdcff');p(P[0]+1,P[1],j?'#7078b8':'#aebdf0')}}}};
      if(mv==='arrive'){const q=pose('arrive',k);if(k<21)for(let i=0;i<2;i++)feather(x+60-i*36,G-66+i*8,k-4-i*7,i);puff(p,k-23,x-10,G+1,9);puff(p,k-23,x+14,G+1,9,FX_C.snow,3);ring(p,k-23,x,G+1,10,30,FX_C.snow,.24,8);chips(x,G,k-23,12,4,RK);ding(...bellAt(q),k-44);ding(...bellAt(q),k-47)}
      if(mv==='idle'){const t=k%M.moves.idle.length;if(t>19&&t<38)for(let i=0;i<2;i++){const v=(t-19-i*8);if(v>=0&&v<14){const X=x-4+v*.7+Math.sin(v*.5)*2,Y=G-88-v*1.1,s=i?4:3;for(let j=0;j<s;j++){p(X+j,Y,'#ffffff');p(X+s-1-j,Y+j,'#ffffff');p(X+j,Y+s-1,'#ffffff')}}}
        if(t>=39&&t<49)for(let i=0;i<4;i++){const v=(t-39+i*2)%6;p(x-22+i*12-v*(i<2?1:-1)*1.4,G-68-v*1.5+v*v*.3,'#9fdcff');p(x-22+i*12-v*(i<2?1:-1)*1.4,G-67-v*1.5+v*v*.3,'#e8f8ff')}for(let i=0;i<2;i++)feather(x+16-i*30,G-60,t-41-i*3,i)}
      if(mv==='attack'){if(k>=12&&k<20)for(let i=0;i<5;i++){const v=(k-12+i*2)%7;p(x+12+(i-2)*9,G-78-v*1.6+v*v*.25,'#9fdcff');p(x+12+(i-2)*9,G-77-v*1.6+v*v*.25,'#e8f8ff')}
        if(k===11||k===12)sweep('attack',k,1,-16);if(k>=22&&k<28)sweep('attack',Math.min(k,26),Math.max(1,Math.min(3,29-k)),k>26?-28:-14);
        // the blow: the ground opens in a star
        const X=hx+46;star(p,k-26,X,G-6,20,FX_C.warm);ring(p,k-26,X,G+2,14,46,FX_C.snow,.26,9);puff(p,k-26,X-14,G+1,9);puff(p,k-26,X+18,G+1,10,FX_C.snow,3);puff(p,k-29,X+44,G+1,8,FX_C.snow,5);chips(X,G,k-26,24,7,RK);bits(p,k-26,X,G-4,16,['#ffffff','#ffd24c','#bccaec'],{sp:4,up:3.4,seed:6});
        if(k>=26&&k<56){const v=clamp((56-k)/12);for(let r=0;r<7;r++){const a=[-.05,.5,1.1,2.1,2.7,3.2,4.5][r],l=[26,17,8,9,18,24,5][r]*Math.min(1,(k-25)/2);for(let d=1;d<l;d++){const Y=G+3+Math.sin(a)*d*.42,c=X+Math.cos(a)*d+Math.sin(d*.9+r)*1.2;if(fxRand(d+r*30,3)<v){p(c,Y,'#5a4a80');if(d<l*.5)p(c,Y+1,'#7d70ac')}}}}
        if(k>=34&&k<48)chips(X,G,k-39,10,12,RK);puff(p,k-39,X,G+1,7);puff(p,k-43,x-8,G+1,7);puff(p,k-43,x+10,G+1,7,FX_C.snow,2);for(let i=0;i<3;i++)feather(X+10+i*12,G-44+i*4,k-27-i*2,i)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<12){const q=pose('hurt',k),P=scr(q,bones(q).Q);if(k<9)for(let n=0;n<2;n++){const r=14+((k*3+n*6)%14);for(let i=-6;i<=6;i++)for(const s of[0,Math.PI]){const a=s+i*.1;p(P[0]+Math.cos(a)*r*1.4,P[1]+Math.sin(a)*r,r<20?'#ffffff':'#bccaec')}}for(let i=0;i<4;i++)feather(x-10+i*9,G-58+i*5,k-1-i,i);if(mv!=='escape')puff(p,k-3,x+10,G+1,6)}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x+14+Math.cos(a)*15,G-82+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){const q=pose('escape',k),b=bellAt(q);star(p,k-9,b[0]-8,b[1]+6,12,FX_C.warm);chips(b[0]-8,b[1]+6,k-9,10,9,['#ffd24c','#ffffff','#7d8cbc']);if(k<44)for(const t of[9,12,15,18,21,24,31,34])ding(...b,k-t);puff(p,k-36,x-4,G+1,8);puff(p,k-36,x+20,G+1,8,FX_C.snow,3);for(const t of[41,47,53]){const Q=pose('escape',t);if(k>=t)puff(p,k-t,x+Q.dx,G-Q.rise+3,5,FX_C.snow,t)}
        for(let i=0;i<3;i++)feather(x+4+i*14,G-40-i*8,k-37-i*3,i);
        // a small tune
        if(k>=38&&k<58)for(let i=0;i<3;i++){const v=k-38-i*4;if(v<0||v>11)continue;const Q=pose('escape',38+i*4),X=x+Q.dx-26-v*.8,Y=G-70-Q.rise-v*1.2+Math.sin(v*.7)*2;p(X,Y,'#fff2b0');p(X+1,Y,'#fff2b0');p(X,Y+1,'#fff2b0');p(X+1,Y+1,'#fff2b0');for(let j=0;j<6;j++)p(X+2,Y+1-j,'#fff2b0');p(X+3,Y-4,'#fff2b0');p(X+4,Y-3,'#fff2b0')}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[5][0],dx:8},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
