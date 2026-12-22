'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The wolf star: a constellation that has got up and come down. Its bones are stars and its outline is the lines between them;
// inside there is no fur, only more night, and where its heart should be, the brightest star in the sky.
{
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
  const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>fxRand((a%97+97)*3+1,(b%89+89)*5+2);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
  // the night inside it. It does not move when the wolf does: the wolf is a hole that walks about in front of it
  const BLUE=['#0b1040','#13206a','#1d3796','#2f5cc4','#4f8ae4'],VIO=['#1e1050','#381c80','#5a30b0','#8650d4','#b482f0'],TEAL=['#0a2450','#10467c','#176fa6','#2ba0c8','#6cd4e4'],sky={};
  const night=(x,y,t)=>{const X=Math.round(x),Y=Math.round(y),id=Y*400+X,s=sky[id]||(sky[id]=(()=>{const n=vn(X*.055+3,Y*.075+9)*.65+vn(X*.13,Y*.16+30)*.35,m=vn(X*.09+50,Y*.09+70),r=fxRand(X*7+3,Y+11);return[n>.585?VIO:n<.385?TEAL:BLUE,(m-.5)*1.1,r>.99?2:r>.972?1:0]})());
    if(s[2])return s[2]>1?'#ffffff':t>1?'#a9d0ff':'#6f90e0';return s[0][cl(Math.floor(t+s[1]+(BAY[Y&3][X&3]/16-.5)*.36+.5),0,4)]};
  const LINE='#bfe6ff',DIM='#4c78dc',GLOW='#2a55b8';
  const BASE={dx:0,up:0,ox:0,sc:1,face:1,sq:0,lean:0,head:[0,0],ha:0,jaw:0,ear:0,eyes:'calm',ff:[-29,0],fn:[-15,0],hf:[38,0],hn:[26,0],ta:50,tc:20,w:0,beat:0,apart:0,sp:0,con:1,lit:1,ln:1,fill:1,lost:0,heart:1,sun:0,look:0};
  const X0=139;
  // every star he has, worked out from the way he is standing
  function bones(p){const V={},{sq,lean,head,ha,jaw,ear,ta,tc}=p,b=(n,x,y,k=1)=>V[n]=[x+lean*k,y+sq*k];
    const fr=1,bk=.75;b('m1',-9,-66);b('m1t',1,-76);b('m2',3,-63);b('m2t',14,-68,.9);b('m3',15,-57,.9);b('bk',25,-56,bk);b('rp',36,-54,bk);b('tb',42,-48,bk);b('bt',43,-37,bk*.8);b('fl',21,-31,.7);b('be',4,-26,.8);b('br',-13,-23);b('c3t',-27,-25);b('c3',-23,-32);b('c2t',-35,-36);b('c2',-28,-42);b('c1t',-37,-48);b('SH',-11,-43);b('MB',13,-42,.85);
    const P=[-19+lean+head[0],-60+sq+head[1]],q=rad(ha),c=Math.cos(q),s=Math.sin(q),h=(n,x,y)=>V[n]=[P[0]+x*c-y*s,P[1]+x*s+y*c];
    h('N',-31,2);h('Nb',-29,6);h('M',-17,-6);h('F',-10,-12);h('Ea',-8,-13);h('E1',-3+ear*7,-29+Math.abs(ear)*6);h('Eb',4,-11);h('Fa',-14,-10);h('E2',-13+ear*6,-26+Math.abs(ear)*5);h('Fb',-6,-13);h('K',9,-4);h('CK',-9,-2);h('JC',-9,8);h('CT',-1,17);h('TH',4,12);h('eye',-15,-3);
    const j=rad(-jaw),J=(n,x,y)=>h(n,-9+(x+9)*Math.cos(j)-(y-7)*Math.sin(j),7+(x+9)*Math.sin(j)+(y-7)*Math.cos(j));J('L',-26,8);J('Lb',-23,11);J('Lc',-11,12);
    const leg=(n,x,y,f,hind,k)=>{const H=[x+lean*k,y+sq*k],F=[f[0],-f[1]];if(hind){const K=[mix(H[0],F[0],.45)-10,mix(H[1],F[1],.5)],A=[F[0]+9,F[1]-13];V[n+'k']=K;V[n+'a']=A;V[n+'p']=[F[0]-7,F[1]-1];
        V[n+'0']=[[H[0]-12,H[1]-5],[H[0]+11,H[1]-8],[H[0]+12,H[1]+5],[K[0]+11,K[1]+3],[A[0]+2,A[1]-1],[A[0],A[1]+4],[F[0]+3,F[1]-3],[F[0]+3,F[1]],[F[0]-8,F[1]],[F[0]-7,F[1]-3],[F[0]-2,F[1]-5],[A[0]-4,A[1]+2],[K[0]+3,K[1]+6],[K[0]-3,K[1]]]}
      else{const K=[mix(H[0],F[0],.5)+3,mix(H[1],F[1],.5)],A=[F[0]+3.5,F[1]-10];V[n+'k']=K;V[n+'a']=A;V[n+'p']=[F[0]-7,F[1]-1];V[n+'0']=[[H[0]-9,H[1]-5],[H[0]+9,H[1]-3],[K[0]+5.5,K[1]],[A[0]+1.6,A[1]],[F[0]+4,F[1]-3],[F[0]+4,F[1]],[F[0]-8,F[1]],[F[0]-7,F[1]-3],[F[0]-2,F[1]-5],[A[0]-3.4,A[1]],[K[0]-5,K[1]+1]]}};
    leg('ff',-22,-36,p.ff,0,1);leg('fn',-13,-34,p.fn,0,1);leg('hf',35,-42,p.hf,1,bk);leg('hn',29,-40,p.hn,1,bk);
    // the tail: a plume of three tufts
    let T=V.tb.slice(),a=ta;const L=[T.slice()],R=[T.slice()];[[9,5],[10,8],[11,7.5],[12,0]].forEach(([l,wd],i)=>{const an=rad(-a+Math.sin(p.w-i*.9)*(3+i*2));T=[T[0]+Math.cos(an)*l,T[1]+Math.sin(an)*l];const nx=-Math.sin(an),ny=Math.cos(an);if(i<3){L.push([T[0]-nx*wd*.7,T[1]-ny*wd*.7]);R.push([T[0]+nx*wd,T[1]+ny*wd]);if(i){R.push([T[0]+nx*wd*.45+Math.cos(an)*2,T[1]+ny*wd*.45+Math.sin(an)*2])}}else V.t3=T;V['tc'+i]=T;a+=tc});
    V.tail=[...L,V.t3,...R.reverse()];V.t1=L[2];V.t2=R[1];return V}
  const FACE={mane:[['TH','K','m1','SH',2.1],['m1','m1t','m2','SH',3],['m2','m2t','m3','SH',2.6],['c2','c1t','TH','SH',2.7],['c3','c2t','c2','SH',2],['br','c3t','c3','SH',1.3]],trunk:[['m3','bk','MB','SH',2.1],['bk','rp','tb','MB',2.2],['tb','bt','fl','MB',1],['fl','be','SH','MB',.5],['be','br','SH',.3]],
    head:[['Ea','E1','Eb',2.8],['M','F','Ea','CK',3.2],['Ea','Eb','K','CK',2.4],['CK','K','TH','CT','JC',1.3],['N','M','CK','JC','Nb',2.3]],jaw:[['L','Lb','Lc','JC',1]],ear2:[['Fa','E2','Fb',.7]]};
  const EDGE={mane:['K','m1','m1t','m2','m2t','m3','|','br','c3t','c3','c2t','c2','c1t','TH'],trunk:['m3','bk','rp','tb','bt','fl','be','br'],head:['Ea','E1','Eb','K','|','Ea','F','M','N','Nb','JC','CT','TH'],jaw:['JC','L','Lb','Lc','JC'],ear2:['Fa','E2','Fb']};
  // name, how bright. In the order they are lit
  const STARS=[['N',2],['M',1],['E1',2],['E2',1],['K',1],['m1t',3],['m2t',2],['bk',1],['rp',2],['tb',1],['t1',1],['t3',3],['t2',1],['bt',1],['hfk',1],['hfa',1],['hfp',2],['hnk',2],['hna',1],['hnp',2],['fl',1],['be',2],['br',1],['fnk',1],['fna',1],['fnp',2],['ffa',1],['ffp',2],['c3t',1],['c2t',2],['c1t',1],['CT',1],['L',1]];
  const LINKS=['N','M','E1','K','m1t','bk','rp','tb','t1','t3','t2','tb','bt','hnk','hna','hnp','|','bt','hfk','hfa','hfp','|','bt','fl','be','br','fnk','fna','fnp','|','c3t','ffa','ffp','|','br','c3t','c2t','c1t','CT','N','|','M','E2','E1','|','K','CT'];
  const seg=(put,a,b,c,u=1)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))));for(let i=0;i<=n*u;i++)put(mix(a[0],b[0],i/n),mix(a[1],b[1],i/n),typeof c==='function'?c(i/n):c)};
  const spark=(put,x,y,s,tw=0)=>{x=Math.round(x);y=Math.round(y);const r=s>2?[3,2]:s>1?[2,1]:[1,0],l=r[tw?1:0];for(let i=1;i<=r[0];i++)for(const[a,b]of[[i,0],[-i,0],[0,i],[0,-i]])if(i<=l||s>2&&i===l+1)put(x+a,y+b,i===1&&s>1?'#e6f6ff':'#7fc0ff');if(s>2)for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])put(x+a,y+b,'#7fc0ff');put(x,y,'#ffffff');if(s>1&&!tw)for(const[a,b]of[[1,0],[0,1]])put(x+a,y+b,'#ffffff')};
  // Sirius
  const heart=(put,x,y,r,w)=>{const R=r*1.9;for(let j=-Math.ceil(R);j<=R;j++)for(let i=-Math.ceil(R);i<=R;i++){const d=Math.hypot(i,j)/r;if(d>1.9)continue;const h=BAY[Math.round(y+j)&3][Math.round(x+i)&3]/16;if(d<.62)put(x+i,y+j,'#ffffff');else if(d<.95)put(x+i,y+j,'#d6f2ff');else if(d<1.3)put(x+i,y+j,'#7cc8ff');else if(1.9-d>h*.75)put(x+i,y+j,'#3a86ee')}
    for(let q=0;q<8;q++){const a=q*Math.PI/4+Math.PI/2,l=(q%2?1.7:3.1)*r*(1+Math.sin(w*2+q)*.12),g=q%2?1:2;for(let d=r*.6;d<l;d+=.5){const u=d/l,hw=(1-u)*g*.7;for(let e=-hw;e<=hw;e+=.5)put(x+Math.cos(a)*d-Math.sin(a)*e,y+Math.sin(a)*d+Math.cos(a)*e,u<.62?'#ffffff':'#9fdcff')}}};
  const EYE={calm:['kkkkkk.','kwwwwk.','kkccwwk','..kkkk.'],fierce:['kkk....','kwwkkk.','kkwwwwk','..kkcck'],shut:['.......','kk...kk','.kkkkk.','.......'],wide:['.kkkkk.','kwwwwwk','kwwwccw','kwwwwwk','.kkkkk.'],hurt:['kk..kk.','.kwwk..','kk..kk.'],sad:['...kkkk','.kkwwwk','kwwwcck','.kkkkk.']};
  // where he lives when he is only a constellation: high up, small, looking down over his shoulder
  const HOME=[152,37],small=(p)=>{const V=bones({...BASE,head:[-6,5],ha:-20,ear:0,ta:28,tc:14,fn:[-15,0],ff:[-36,6],hn:[24,0],hf:[42,0],...p}),o={};for(const k in V)if(!Array.isArray(V[k][0]))o[k]=[HOME[0]+V[k][0]*.58,HOME[1]+(V[k][1]+42)*.58];return o};
  function place(p){const V=bones(p),{sc,face,ox,up,apart,sp,con}=p,T=(v,i)=>{let x=X0+ox+v[0]*sc*face,y=BG_-1-up+v[1]*sc;return[x,y]},o={},S=con<1?small({}):null;let n=0;
    for(const k in V){if(Array.isArray(V[k][0])){o[k]=V[k].map(v=>T(v));continue}n++;let v=T(V[k]);
      if(apart>0){const a=fxRand(n,3)*6.28+sp*(.6+fxRand(n,5)*.9),r=(8+fxRand(n,4)*30)*apart;v=[v[0]+Math.cos(a)*r*1.25,v[1]+Math.sin(a)*r*.8]}
      if(S){const i=STARS.findIndex(q=>q[0]===k),e=ss(con*1.7-(i<0?.35:i/STARS.length)*.7);v=[mix(S[k][0],v[0],e),mix(S[k][1],v[1],e)-Math.sin(e*3.14)*6]}
      o[k]=v}
    return o}
  function draw(p){p={...BASE,...p};const S=bossSheet(),V=place(p),{fill,ln,lost,face}=p,px=[],add=(x,y,c)=>S.part([[x,y,c]],0),dead=new Set(STARS.slice(0,Math.round(lost)).map(q=>q[0]));
    const solid=p.apart<=.2&&p.con>=1,top=BG_-92*p.sc-p.up,seen=(x,y)=>fill>=1||fill>0&&(BAY[Math.round(y)&3][Math.round(x)&3]/16)*.3+(BG_-y)/100*.7<fill;
    if(solid){const dull=lost/STARS.length*1.1,poly=(pts,t)=>{const y0=Math.min(...pts.map(q=>q[1])),y1=Math.max(...pts.map(q=>q[1]));pxPoly(S,pts,(x,y)=>seen(x,y)?night(x,y,t+.45-(y-y0)/(y1-y0||1)*.8-dull):null,0)};
      let lk=0;const LN=(a,b,c,w=1)=>{lk++;if(ln<1&&fxRand(lk,17)>ln)return;seg(add,a,b,c)},shape=(n,c=LINE,d=0)=>{for(const f of FACE[n])poly(f.slice(0,-1).map(q=>V[q]),f[f.length-1]-d);if(ln>0){for(const f of FACE[n]){const k=f.slice(0,-1);k.forEach((q,i)=>LN(V[q],V[k[(i+1)%k.length]],DIM))}let last=null;for(const q of EDGE[n]){if(q==='|'){last=null;continue}if(last&&!(dead.has(q)&&dead.has(last)))LN(V[last],V[q],dead.has(q)||dead.has(last)?DIM:c);last=q}}};
      const loop=(pts,t,c)=>{poly(pts,t);if(pts===V.hn0){poly([pts[0],pts[1],pts[13]],t+1);poly([pts[1],pts[2],pts[3],pts[0]],t-.5)}if(ln>0)pts.forEach((q,i)=>LN(q,pts[(i+1)%pts.length],c))};
      loop(V.hf0,.2,DIM);loop(V.ff0,.3,DIM);loop(V.tail,2,LINE);shape('ear2',DIM);shape('trunk');loop(V.hn0,1.7,LINE);if(ln>0){LN(V.hn0[0],V.hn0[3],DIM);LN(V.hn0[1],V.hn0[13],DIM)}loop(V.fn0,1.4,LINE);shape('mane');
      if(p.jaw>4&&fill>.5)pxPoly(S,[V.JC,V.Nb,V.L],(x,y)=>'#070a2c',0);shape('jaw');shape('head');
      // nose, eye
      if(fill>.6||p.eyes==='wide'){const e=EYE[p.eyes],c={w:'#ffffff',c:'#7ce4ff',k:'#070a2c'},[ex,ey]=V.eye;e.forEach((r,j)=>[...r].forEach((q,i)=>q!=='.'&&add(Math.round(ex)+(i-3)*(face<0?-1:1),Math.round(ey)-1+j,c[q])));S.part([[V.N[0]+face,V.N[1],'#070a2c'],[V.N[0]+2*face,V.N[1],'#070a2c'],[V.N[0]+face,V.N[1]+1,'#070a2c']],0)}}
    else if(ln>0&&p.apart<=.02){const N=LINKS.length;let last=null;LINKS.forEach((q,i)=>{if(q==='|'){last=null;return}if(last&&i/N<ln)seg(add,V[last],V[q],i%2?DIM:'#6f9cf0');last=q})}
    const g=S.g.map(r=>r.slice());
    // its light spills a little way over the edge
    if(solid&&fill>.5)for(let y=1;y<BG_+2;y++)for(let x=1;x<199;x++)if(!S.g[y][x]&&(S.g[y][x-1]||S.g[y][x+1]||S.g[y-1][x]||S.g[y+1]&&S.g[y+1][x]))g[y][x]=GLOW;
    const put=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>0&&x<199&&y>0&&y<BG_+3)g[y][x]=c};
    STARS.forEach(([n,s],i)=>{if(i/STARS.length>=p.lit||dead.has(n))return;const tw=(Math.floor(p.w*2.6+fxRand(i,8)*9)%7)===0;spark(put,V[n][0],V[n][1],s,tw)});
    if(p.heart>0){const b=p.heart*(3.1+p.beat*.9);heart(put,V.SH[0],V.SH[1],b*Math.sqrt(p.sc),p.w)}
    return g;
  }
  const N=STARS.length,HIT={dx:6,apart:.13,ha:26,jaw:18,ear:.9,eyes:'hurt',lean:6,sq:-1,ln:.6,ta:20,tc:8,ff:[-32,5],beat:2},DOWN={sq:13,lean:5,ha:-8,head:[-2,4],ta:66,tc:16,ff:[-37,0],fn:[-20,0],eyes:'fierce'},FLY={sq:-3,ha:4,jaw:22,ear:.7,ff:[-54,22],fn:[-46,17],hf:[56,9],hn:[48,3],ta:6,tc:7,eyes:'fierce',lean:-3};
  MONSTERS.starwolf=boss4(draw,BASE,{
    // up in the sky somebody is joining the dots. Then the drawing comes down, fills with night, opens its eyes, and shakes itself like any wet dog
    arrive:[[(k,u)=>({con:0,fill:0,heart:k<13?0:Math.min(.45,(k-12)*.12),lit:cl(k/13),ln:cl((k-6)/12),w:k*.3}),20],[(k,u)=>({con:0,fill:0,heart:.45+Math.sin(u*3.14)*.4,ln:1,w:6}),4],[(k,u)=>({con:u,fill:0,ln:0,heart:.45+.55*u,w:6+k*.3}),17],[(k,u)=>({fill:u*1.1,ln:u,eyes:'shut',heart:1,beat:2*(1-u),ha:-12,sq:4}),9],[{ha:-12,sq:4,eyes:'shut',beat:2},2],
      [{eyes:'wide',ha:10,ear:0,beat:1},4,2],[k=>({eyes:'shut',dx:wob(k,1.4),ha:wob(k,15)-2,ear:wob(k,.8),ta:46+wob(k,24),tc:21,head:[wob(k,2),1],sq:3,lean:wob(k,1.5),w:k}),10],[{w:0},6,5]],
    // a shooting star goes over. It is a very old and very dignified wolf, and it cannot help looking
    idle:[[(k,u)=>{const a=u*TAU_*2,o={w:a,sq:Math.sin(a)*1.3,beat:Math.max(0,Math.sin(u*TAU_*4))*1.2,ear:k===9||k===10||k===12?.5:0,eyes:k===20||k===21||k===72||k===73?'shut':'calm'};if(k>=27&&k<63){const q=(k-27)/14,l=k<41?ss(q*3)*(1-ss((q-.35)/.65)*1.35):k<54?-.35:-.35*(1-ss((k-54)/8));o.ha=l*46;o.head=[l*4,-Math.abs(l)*2];o.eyes=k<54?'wide':'calm';o.ear=k>=43&&k<54?-.45:0;if(k>=42&&k<56)o.ta=46+Math.sin((k-42)*1.35)*17*Math.sin((k-42)/14*3.14)}return o},84]],
    // the howl: its stars leave it one at a time, and then all of them come back at once
    howl:[[{ha:-22,sq:7,head:[5,3],eyes:'shut',ta:18,tc:10,lean:3},9,7],[{ha:52,jaw:27,ear:1,head:[4,-1],sq:-3,eyes:'shut',ta:10,tc:12,lean:-2},4,3,'back'],[(k,u)=>({ha:52+Math.sin(k*.9)*2,jaw:25+wob(k,1.5),ear:1,head:[4,-1+Math.sin(k*.45)],sq:-3+Math.sin(k*.45),eyes:'shut',ta:10+Math.sin(k*.3)*4,tc:12,lean:-2,lost:Math.min(N,k*1.18),w:k*.4,beat:1+Math.sin(k*1.1)}),30],[{ha:-6,sq:7,head:[-5,3],lean:-5,eyes:'fierce',ta:60,lost:N,beat:3,jaw:4},4,3],[k=>({ha:-10,jaw:20,sq:8,head:[-7,4],lean:-7,eyes:'fierce',ta:64,lost:N,beat:k<3?3.4:1.4}),12,1],[(k,u)=>({lost:N*(1-u),w:k*.3,sq:2,beat:1.4*(1-u)}),13,5],[{w:4},8,6]],
    // the leap: it comes apart in the air, and is behind you before it is a wolf again
    leap:[[{...DOWN},8,6],[k=>({...DOWN,sq:14,ta:66+wob(k,9),lean:6,w:k*.4}),5],[{...FLY,ox:-26,up:8},3,2,'in'],[(k,u)=>({...FLY,ox:-26-40*u,up:8+10*u,apart:u*.18,fill:1-u*.5,ln:1-u*.6}),4],[(k,u)=>({...FLY,ox:-66-34*ss(u),up:18*(1-u),apart:.2+Math.sin(u*3.14)*.95,sp:u*5.4,fill:0,ln:0,heart:.7,face:u<.5?1:-1,sc:1+.12*u,...(u<.5?{}:{ff:BASE.ff,fn:BASE.fn,hf:BASE.hf,hn:BASE.hn,ha:-6,jaw:0,ta:50,tc:20,sq:3,lean:0})}),11],
      [(k,u)=>({ox:-100,face:-1,sc:1.12,ha:-6,sq:3,fill:u*1.1,ln:u,eyes:k>6?'wide':'shut',heart:.7+.3*u}),8],[k=>({ox:-100+Math.min(0,-k*.5),face:-1,sc:1.12,ha:-10-k*.4,head:[-3,2],jaw:Math.min(18,k*2.4),sq:5+k*.5,eyes:'fierce',beat:k*.3,w:k*.4,ta:60}),9,2],
      [{...FLY,ox:-46,up:3,face:-1,sc:1.1},2,1,'in'],[{...FLY,ox:-6,up:2,face:-1,sc:1.05},3,2],[k=>({...DOWN,ox:2+Math.min(5,k*1.5),face:-1,sq:12-k,jaw:6,ta:20,eyes:'shut'}),7,2],[(k,u)=>({ox:7*(1-u),face:u<.5?-1+u*1.1:.45+(u-.5)*1.1,sq:4,ha:6}),6],[{ha:-4,sq:3,eyes:'shut',ear:.4},4,3],[{},8,7]],
    hurt:[[HIT,5,1],[{apart:.05,ha:-12,sq:6,eyes:'fierce',ear:.5,ln:.85,head:[2,3]},4,3],[{},1],[{},4,4]],
    // its lines go out, then the night runs out of it, and what is left goes home
    escape:[[HIT,5,1],[{apart:.05,ha:-14,sq:7,eyes:'wide',ln:.85,ta:0,tc:-8},4,3],[(k,u)=>({ha:-20,sq:9,head:[1,5],eyes:'sad',ta:-24,tc:-12,ear:.6,ln:.85-u*.35,beat:Math.sin(k*.8)}),11,5],[(k,u)=>({ha:-20+58*ss(u*1.3),sq:9-5*u,head:[1,5-6*u],eyes:u<.45?'sad':'shut',ta:-24+30*u,tc:-12+16*u,ln:.5*(1-u),beat:1}),12],[(k,u)=>({ha:38,sq:4,head:[1,-1],eyes:'shut',ta:6,tc:4,ln:0,fill:1-u*1.05,w:k*.3}),13],[{ha:38,sq:4,head:[1,-1],ta:6,tc:4,ln:0,fill:0,w:4,beat:1.5},4],[(k,u)=>({ha:38,sq:4,head:[1,-1],ta:6,tc:4,ln:0,fill:0,con:1-u,w:4+k*.3,heart:1-u*.62}),27],[{lit:0,heart:0,con:0,ln:0,fill:0},2]]
  },{hits:{howl:47,leap:51},shake:{arrive:42,howl:47,leap:51},gone:122});

  // ---- what his moves leave behind
  const poseAt=(l,k)=>{for(const[q,d]of l){if(k<d)return q;k-=d}return l[l.length-1][0]},at=(mv,k)=>({...BASE,...poseAt(MONSTERS.starwolf.moves[mv],Math.max(0,k))}),ICE=['#2a55b8','#5f9cf0','#bfe6ff','#ffffff'];
  const falling=(p,x,y,L,s,ax=.62,ay=-.78)=>{for(let d=L;d>=0;d-=.7){const u=d/L,w=(1-u)*s*.6;for(let e=-w;e<=w;e+=.7)p(x+ax*d-ay*e,y+ay*d+ax*e,u<.18?'#ffffff':u<.45?'#bfe6ff':u<.75?'#5f9cf0':'#2f5cc4')}spark(p,x,y,s,0)};
  const prints=(p,k,xs)=>{if(k<0||k>26)return;xs.forEach((x,i)=>{if(k>14+i*3)return;spark(p,x,GY+1+(i%2)*2,k<3?2:1,(k+i)%5===0)})};
  BOSS_FX.starwolf=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,mx=MON_AT_;
    if(mv==='arrive'){glint(p,k,94,48,6,ICE);const V=small({});if(k>=3&&k<13){const u=ss((k-3)/9),x=mix(94,V.SH[0],u),y=mix(48,V.SH[1],u)-Math.sin(u*3.14)*16;for(let i=0;i<8;i++){const q=ss(cl((k-3-i*.35)/9));p(mix(94,V.SH[0],q),mix(48,V.SH[1],q)-Math.sin(q*3.14)*16,i<3?'#ffffff':'#7fc0ff')}spark(p,x,y,2)}
      glint(p,k-13,V.SH[0],V.SH[1],7,ICE);
      if(k>=24&&k<42){const a=place(at('arrive',k-2)),b=place(at('arrive',k));for(const[n]of STARS)seg(p,a[n],b[n],u=>u<.5?'#2f5cc4':'#7fc0ff');seg(p,a.SH,b.SH,'#ffffff')}
      ring(p,k-41,mx,GY+2,16,84,ICE,.2,10);bits(p,k-41,mx,GY-4,22,ICE,{sp:4,up:2.2,seed:3,life:13});star(p,k-50,mx-18,GY-44,16,ICE);
      if(k>=56&&k<74)for(const q of[0,3,6])bits(p,k-56-q,mx-10+q*2,GY-50,16,ICE,{sp:4.4,up:2.4,g:.3,seed:q+20,life:13})}
    if(mv==='idle'){const q=k%84;if(q>=26&&q<43){const u=(q-26)/15,x=214-u*236,y=4+u*u*30;if(u<=1.05)falling(p,x,y,26,2,.96,-.2)}if(q>=41&&q<50)glint(p,q-41,2,33,4,ICE)}
    if(mv==='howl'){const V=place(at('howl',Math.min(k,42)));
      // the note itself
      if(k>=12&&k<46){const m=[(V.N[0]+V.L[0])/2,(V.N[1]+V.L[1])/2];for(let i=0;i<4;i++){const u=((k-12)/9+i/4)%1,R=6+u*62;if((k-12)/9<1-i/4&&u>(k-12)/9)continue;for(let a=-190;a<-88;a+=30/R*2){const q=rad(a),h=BAY[Math.round(m[1]+Math.sin(q)*R)&3][Math.round(m[0]+Math.cos(q)*R)&3]/16;if(h<1.15-u)p(m[0]+Math.cos(q)*R,m[1]+Math.sin(q)*R,u<.35?'#ffffff':u<.7?'#9fd4ff':'#5f8fe4')}}}
      // each star rises off him, and comes down somewhere else
      STARS.forEach(([n,s],i)=>{const t0=13+i/1.18,u=k-t0;if(u<0)return;const from=place(at('howl',t0))[n];
        if(u<9){const y=from[1]-u*u*1.5-u*2;if(y>-14){for(let d=0;d<10;d++)p(from[0],y+d,d<3?'#ffffff':d<6?'#9fd4ff':'#4c78dc');spark(p,from[0],y,Math.max(2,s))}if(u<2)glint(p,Math.floor(u)+1,from[0],from[1],3,ICE)}
        if(i<13){const x=[10,66,84,18,56,96,6,74,62,14,88,54,22][i],t1=26+i*1.55,v=k-t1;if(v<0&&v>-7)falling(p,x-v*7.4,GY+1+v*9.4,18,2);else if(v>=0){star(p,Math.floor(v),x,GY-2,8,ICE);bits(p,Math.floor(v),x,GY,7,ICE,{sp:2.4,up:1.8,seed:i,life:8});if(v<9)spark(p,x,GY+1,1,v%2)}}
        else{const j=i-13,x=HX+[-3,4,-9,10,0,-14,15,6,-6,12,-11,2,18,-17,8,-2,5,-8,14,-13][j%20],y=GY-[30,18,40,8,48,22,30,6,12,42,4,26,16,34,50,2,38,46,24,14][j%20],t1=46.4+(j%5)*.35,v=k-t1;if(v<0&&v>-8)falling(p,x-v*8.6,y+v*11,30,3)}});
      const b=k-47;star(p,b,HX,GY-26,30,ICE);star(p,b-2,HX+13,GY-40,16,ICE);star(p,b-3,HX-13,GY-14,16,ICE);ring(p,b,HX,GY+2,14,86,ICE,.24,11);ring(p,b-1,HX,GY-26,10,52,ICE,1,8);bits(p,b,HX,GY-26,46,ICE,{sp:5.4,up:2.8,seed:9,life:17});for(const s of[-1,1])puff(p,b,HX+s*20,GY,11,BC.snow,s+4);
      // and home again
      if(k>=59&&k<74){const V2=place(at('howl',60));STARS.forEach(([n],i)=>{const t=60+(N-i)/N*12,v=(k-t+9)/9;if(v<0||v>1)return;const e=v*v;for(let d=0;d<5;d++){const q=Math.max(0,e-d*.05);p(mix(HX,V2[n][0],q),mix(GY-20,V2[n][1],q)-Math.sin(q*3.14)*30,d<2?'#ffffff':'#7fc0ff')}})}}
    if(mv==='leap'){prints(p,k-13,[mx+30,mx+22,mx-14,mx-22]);puff(p,k-13,mx+28,GY,10,BC.snow,2);
      if(k>=20&&k<32){const a=place(at('leap',k-1)),b=place(at('leap',k));if(at('leap',k-1).face===at('leap',k).face)for(const[n]of STARS)seg(p,a[n],b[n],u=>u<.35?null:u<.7?'#3f6fd8':'#8fc8ff')}
      star(p,k-31,HX+8,GY-48,12,ICE);if(k>=38&&k<42)glint(p,k-38,HX+17,GY-62,6,ICE);
      if(k>=47&&k<56){const u=k-48;for(let i=0;i<15;i++){const y=GY-78+i*5.4,l=34+fxRand(i,3)*44,x=30+u*30+fxRand(i,4)*26;for(let q=0;q<l;q++)p(x-q,y,q<l*.3?'#ffffff':q<l*.6?'#9fd4ff':'#4c78dc')}}
      const b=k-51;star(p,b,HX+4,GY-28,28,ICE);bits(p,b,HX+6,GY-28,40,ICE,{sp:5.6,up:2.2,dir:1.2,seed:5,life:16});ring(p,b,HX+4,GY+2,12,64,ICE,.22,9);for(let i=0;i<3;i++)star(p,b-i,HX-6+i*12,GY-48+i*14,13,ICE);
      puff(p,k-54,mx+24,GY,12,BC.snow,3);puff(p,k-55,mx+8,GY,9,BC.snow,6);prints(p,k-52,[HX+30,HX+46,mx-26,mx-10,mx+12])}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){star(p,k,mx-20,GY-46,13,ICE);bits(p,k,mx-12,GY-46,26,ICE,{sp:4.4,up:1.4,g:.22,seed:2,life:14})}
    if(mv==='escape'){
      // the lines, going out one at a time
      const V=k<49?place(at('escape',k)):null;if(V&&k>=9&&k<34){const i=(k-9)%STARS.length,a=V[STARS[(i*5)%N][0]];bits(p,(k-9)%3,a[0],a[1],4,ICE,{sp:1.6,up:.6,g:.1,seed:k,life:6});glint(p,(k-9)%5,V[STARS[((k-9-(k-9)%5)*3)%N][0]][0],V[STARS[((k-9-(k-9)%5)*3)%N][0]][1],3,ICE)}
      if(k>=34&&k<62)for(let i=0;i<30;i++){const u=((k-34)*.07+fxRand(i,2))%1,y=GY+1-(1-u)*3;if(k>54&&fxRand(i,6)<(k-54)/8)continue;const x=mx-40+fxRand(i,1)*84+Math.sin(u*6+i)*3;p(x+(x-mx)*u*.5,y,i%4?'#4f8ae4':'#b482f0');p(x+(x-mx)*u*.5+1,y,'#2f5cc4')}
      if(k>=49&&k<76){const a=place(at('escape',k-1)),b=place(at('escape',k));for(const[n]of STARS)seg(p,a[n],b[n],u=>u<.35?null:'#5f9cf0')}
      // home. The nose is always last
      if(k>=76){const S=small({}),L=cl((k-80)/16);let last=null;LINKS.forEach((q,i)=>{if(q==='|'){last=null;return}if(last&&i/LINKS.length<L&&q!=='N'&&last!=='N'||last&&L>=1&&k>100)seg(p,S[last],S[q],'#3f62c0');last=q});
        for(const[n,s]of STARS){if(n==='N')continue;const tw=(Math.floor(k*.5+s*3+n.length)+n.charCodeAt(0))%9===0;p(S[n][0],S[n][1],'#ffffff');if(s>1&&!tw)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(S[n][0]+a,S[n][1]+b,'#7fc0ff')}
        const h=S.SH;spark(p,h[0],h[1],k%14<3?3:2);if(k>=100&&!(k>=112&&k<116))p(S.eye[0],S.eye[1]+1,'#ffffff');
        const u=cl((k-78)/20),x=mix(mx-52,S.N[0],ss(u))+Math.sin(u*14)*7*(1-u),y=mix(GY-4,S.N[1],ss(u));if(u<1)for(let d=1;d<6;d++)p(x-Math.cos(u*14)*d*.4,y+d*1.4,d<3?'#bfe6ff':'#5f9cf0');spark(p,x,y,u<1?2:1);glint(p,k-98,S.N[0],S.N[1],5,ICE);star(p,k-101,h[0],h[1],9,ICE)}}
  };
}
