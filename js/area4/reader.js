'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The reading statue: every old school has one, a bronze student with firewood on his back and his nose in a book. At night
// he goes for a walk. He never looks where he is going, he never looks at who he walks through, and he never, ever looks up.
// The only one who has noticed anything odd is the sparrow that lives on his firewood.
{
  const V=['#17403a','#337a5e','#62b48a','#bcf0cc'],D=['#12302f','#235446','#3f8468','#7cc4a0'],HAIR=['#0c2228','#173c3c','#28594f','#4e9080'],B=['#5a3222','#9a6430','#d49c4c','#ffe09a'],LOG=['#38222c','#6c4436','#a47448','#deb078'],END=['#8a5a3a','#d8a868','#f8dca4'],
    PAGE=['#93a69c','#cfe0cc','#f0f8e4','#ffffff'],STONE=['#39405e','#626b8e','#949fbe','#d0daee'],ROPE=['#6e5230','#b8924e','#ecd08a','#fff2c4'],ink='#0d2026';
  const PX=150,TOP=12; // where his plinth stands, and how high it is
  const EYE={down:['......','k....k','kk..kk','.kkkk.','.k..k.'],wide:['.kkkk.','kwwwwk','kwwwwk','kwkwwk','kwwwwk','.kkkk.'],shut:['......','......','k....k','.kkkk.'],up:['.kkkk.','kwwwwk','kwkkwk','kwkkwk','kwwwwk','.kkkk.']};
  const MOUTH={line:['.kkkk.','......'],o:['.kkk.','kmmmk','kmmmk','.kkk.'],aah:['.kkkkk.','kmmmmmk','kmrrrmk','kmrrrmk','.kkkkk.'],hum:['k...k','.kkk.'],small:['.kk.','....']};
  const BIRD={sit:['...bbbb.....','..bbbbbb....','..bkbbbbb...','yyybwbbbbb..','..wwwbbdddd.','..wwwbdddddd','...wwwbdd.dd','....www.....','.....l.l....'],look:['....bbbb....','...bbbbbb...','...bbbbkb...','..bbbbbbyyy.','.dddbbwww...','ddddbbwww...','dd.dbbww....','....www.....','.....l.l....'],
    peck:['............','............','........ddd.','....bbbdddd.','...bbbbddd..','..bbbbbbdd..','.bbkbwwbb...','yybbwwww....','.y...l.l....'],up:['...bbbb..dd.','..bbbbbbddd.','..bkbbbddd..','yyybwbbddb..','..wwwbbbbbd.','..wwwbbbbddd','...wwwwb..dd','............','............'],
    down:['...bbbb.....','..bbbbbb....','..bkbbbbb...','yyybwbbbbbd.','..wwwddbbddd','..wwdddb..dd','...wddd.....','...ddd......','...d........'],shock:['...bbbb...d.','..bwwbbb.dd.','..bwkbbbddd.','y.bwwbbddd..','yy.wwbbbb...','y.wwwbbbbddd','...wwwbb..dd','...l...l....','............']};
  const BKEY={b:'#a8683c',d:'#6a3a2c',k:ink,w:'#f8e6cc',y:'#ffc040',l:'#e08a48'};

  // one stick of firewood as a list of pixels, l long and standing at a degrees, with rings on its cut ends
  const stick=(x,y,l,a,w,seed,edge)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a)),R=Math.ceil(l/2+w+2),o=[];for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=i*c+j*s,e=-i*s+j*c,m=Math.abs(e),k=Math.abs(d)-l/2+(m/w)*(m/w)*1.2;if(m>w+(edge?1:0)||k>(edge?1:0))continue;if(m>w||k>0){o.push([x+i,y+j,'#22141f']);continue}
      const up=e*(Math.abs(c)>.7?(c>0?1:-1):(s<0?1:-1));if(k>-2.4){o.push([x+i,y+j,END[m<w*.35?1:m<w*.7?2:0]]);continue}const bark=fxRand(Math.floor(d/3.4)*7+Math.round(e)*3+90,seed);o.push([x+i,y+j,LOG[bark>.86?0:up<-w*.45?3:up<w*.3?2:1]])}return o};
  const NEXT=[4,1,7,2,5,0,8,3,6]; // the order they leave in

  const KEEP=new Map();
  function skull(snow){if(KEEP.has(snow))return KEEP.get(snow);const T=pxSheet(64,60),x=32,y=32,comb=(a,b,t)=>t>0&&(Math.round(a*.7-b)+80)%5===0?HAIR[t-1]:null;
    // his hair, tied up in a knot
    T.limb([x+6,y-11],[x+9,y-16],5,4,HAIR,1).blob([[x+11,y-17,5.6,3.8,HAIR]],1).limb([x+5,y-14],[x+10,y-13],2.4,2.4,B,1);
    T.blob([[x+3,y-4,14,10.6,HAIR],[x+10,y+3,7,10,HAIR]],1,comb);
    T.blob([[x-2,y+3,12.8,11.4,V],[x-4,y+7,10.6,7,V,2]],1);
    T.blob([[x+3,y-7,11,4,HAIR],[x-6,y-7.4,6,3,HAIR]],0,comb).shard(x+6,y-4,13,5.4,96,HAIR,0);
    T.blob([[x+10,y+4,3.6,4.8,V]],1).part([[x+9,y+3,V[0]],[x+10,y+4,V[0]],[x+9,y+5,V[0]]],0);
    if(snow)T.blob([[x+11,y-20,5,2.2,BC.snow],[x+2,y-14,5,2,BC.snow]],1);
    KEEP.set(snow,T);return T}
  // the face is typed, and set on the turned head without being turned itself, so it stays sharp
  function face(T,px,py,nod,eyes,mouth){const c=Math.cos(rad(nod)),s=Math.sin(rad(nod)),at=(a,b)=>[Math.round(px+a*c-(b-12)*s),Math.round(py+a*s+(b-12)*c)],k={k:ink,w:'#f4fff4',v:V[1]},open=eyes==='wide'||eyes==='up',E=EYE[eyes];
    const n=at(-1.5,4),f=at(-11.5,4),d=open?-3:-2;
    if(!open)for(let j=0;j<8;j++)T.part([[n[0]+1,n[1]+3+j,j%4<3?V[3]:V[2]]],0); // rain has run down his cheek for a hundred years
    T.map(E,k,n[0]-3,n[1]+d,0).map(E,k,f[0]-2,f[1]+d,0);
    const br=open?-6:-5,q=open?-1:1;T.limb([n[0]-3,n[1]+br+q],[n[0]+3,n[1]+br],2.4,2,HAIR).limb([f[0]-2,f[1]+br],[f[0]+2,f[1]+br+q],2,2.4,HAIR);
    const z=at(-9.8,7.4);T.blob([[z[0],z[1],3.4,3,B]],1).part([[z[0]-1,z[1]-1,'#fffbe0']],0); // everybody rubs his nose for luck
    const m=at(-5,12),M=MOUTH[mouth];T.map(M,{k:ink,m:'#12302f',r:'#d4685c'},m[0]-(M[0].length>>1),m[1]-(M.length>>1),0)}

  function book(T,x,y,open,pg,tilt){const lim=(a,l,w,c,off)=>{const u=Math.cos(rad(a)),v=Math.sin(rad(a));return T.limb([x-v*off,y+u*off],[x+u*l-v*off,y+v*l+u*off],w,w,c,1)},g=6+50*open,L=-90-g+tilt,R=-90+g+tilt;
    lim(L,13,3,B,-1.6);lim(R,13,3,B,1.6);lim(L,12,3.4,PAGE,.8);lim(R,12,3.4,PAGE,-.8);
    if(pg>0&&pg<1){const a=R+(L-R)*pg,u=Math.cos(rad(a)),v=Math.sin(rad(a)),b=Math.sin(pg*3.14)*3;for(let i=0;i<=26;i++){const d=i/2,e=Math.sin(i/26*3.14)*b;T.part([[x+u*d+v*e,y+v*d-u*e,PAGE[3]],[x+u*d+v*e,y+v*d-u*e+1,PAGE[1]]],0)}}
    return T}

  // the student himself, on a sheet of his own with his feet at (58,96)
  function statue(p){const{nod=-14,head=[0,0],eyes='down',mouth='line',A=[-7,0],F=[8,0],hand=[-12,-31],bk=1,open=1,pg=0,n=9,swell=0,snow=1,sw=0,arm=0}=p,T=pxSheet(124,104),X=58,G=96;
    const st=R=>(a,b,t)=>{const u=Math.round(a-X)+60,v=b-G;return fxRand(u,11)>.8&&v>-46+fxRand(u,12)*30?R[Math.min(3,t+1)]:fxRand(u*31+Math.round(v)*7+900,5)>.97?R[Math.max(0,t-1)]:null};
    const leg=(q,hx,R)=>{const f=[X+q[0],G-4-q[1]],h=[X+hx,G-19],kn=[(f[0]+h[0])/2-3-Math.abs(q[0])*.1,(f[1]+h[1])/2-1];T.limb(h,kn,9,7.6,R,1).limb(kn,f,7.4,6,R,0).blob([[kn[0]-1,kn[1],3,3,B]],0);for(const j of[.35,.7])T.part([-2,-1,0,1,2].map(i=>[kn[0]+(f[0]-kn[0])*j+i,kn[1]+(f[1]-kn[1])*j+i*.3,R[1]]),0);
      T.blob([[f[0]-2,f[1]+1.4,6.4,2.9,R]],1);T.limb([f[0]-7,f[1]+4],[f[0]+4,f[1]+4],1.8,1.8,ROPE,0).part([[f[0]-4,f[1]-1,ROPE[2]],[f[0]-3,f[1],ROPE[2]],[f[0]-2,f[1]+1,ROPE[1]],[f[0]+1,f[1]-2,ROPE[2]],[f[0],f[1]-1,ROPE[2]]],0)};
    leg(F,5,D);
    // the firewood, stacked on a carrying frame
    const ax=12,bx=[X+20,G-12],up=d=>[bx[0]+Math.sin(rad(ax))*d,bx[1]-Math.cos(rad(ax))*d],gone=new Set(NEXT.slice(0,9-n));
    T.limb([X+7,G-14],[X+39,G-8],3.4,3,LOG,1).limb(up(0),up(56),3.4,3,LOG,1);
    for(let i=0;i<9;i++){if(gone.has(i))continue;const back=i<4,e=(back?[-10,-3.4,3.4,10][i]:[-13,-6.6,0,6.6,13][i-4])*(1+swell*.16),l=(back?[52,58,55,50][i]:[44,49,46,50,43][i-4]),c=up(l/2+(back?6:1)+swell*(i%3)*1.6);T.part(stick(c[0]+Math.cos(rad(ax))*e,c[1]+Math.sin(rad(ax))*e,l,-90+ax+e*.16*(1+swell),back?3.6:3.8,i+3),1)}
    if(n>3)for(const d of[14,36]){const c=up(d),w=(15.5+swell*2.4)*(n<6?.7:1),s=[c[0]-Math.cos(rad(ax))*w,c[1]-Math.sin(rad(ax))*w],e=[c[0]+Math.cos(rad(ax))*w,c[1]+Math.sin(rad(ax))*w];T.limb(s,e,3.4,3.4,ROPE,1);for(let i=1;i<8;i++)T.part([[s[0]+(e[0]-s[0])*i/8,s[1]+(e[1]-s[1])*i/8+1,ROPE[1]],[s[0]+(e[0]-s[0])*i/8+1,s[1]+(e[1]-s[1])*i/8,ROPE[1]]],0)}
    if(snow&&n>5){const c=up(58);T.blob([[c[0]+4,c[1]+5,9,2.8,BC.snow],[c[0]-9,c[1]+7,5,2.4,BC.snow]],1)}
    leg(A,-3,V);
    // his kimono, tucked up for walking
    pxPoly(T,[[X-11,G-29],[X+13,G-29],[X+16+sw,G-12],[X+8+sw,G-14],[X+1+sw,G-11],[X-7+sw,G-14],[X-14+sw,G-12]],(a,b)=>{const u=Math.round(a-X-(b-G+29)/17*sw)+40,f=u%7;return st(V)(a,b,2)||V[f===0?0:f===1?3:u>47?1:2]},1);
    T.blob([[X+1,G-36,12.6,11,V],[X-3,G-40,9.5,7,V]],1,st(V));
    pxPoly(T,[[X-12,G-30],[X+13,G-31],[X+14,G-26],[X-12,G-25]],(a,b)=>D[b<G-29?2:(Math.round(a)%4===0)?0:1],1);
    T.limb([X-9,G-45],[X-2,G-31],2.6,2.6,[D[0],D[1],V[3],V[3]],1).limb([X+1,G-46],[X-4,G-36],2.6,2.6,[D[0],D[1],V[3],V[3]],1);
    T.limb([X+8,G-45],[X+11,G-30],3.6,3.6,ROPE,1).limb([X-8,G-44],[X-11,G-34],2.8,2.8,ROPE,1);
    if(snow)T.blob([[X+8,G-46,6.4,2.4,BC.snow]],1);
    // the head, bent over the page
    {const H=skull(snow),hx=X-2+head[0],hy=G-45+head[1],c=Math.cos(rad(nod)),s=Math.sin(rad(nod)),o=[];for(let j=-54;j<=20;j++)for(let i=-34;i<=34;i++){const u=Math.round(32+i*c+j*s),v=Math.round(44-i*s+j*c),g=H.g[v]&&H.g[v][u];if(g)o.push([Math.round(hx)+i,Math.round(hy)+j,g])}T.part(o,1);face(T,Math.round(hx),Math.round(hy),nod,eyes,mouth)}
    // the book and the hands that never let go of it
    const h=[X+hand[0],G+hand[1]];if(bk)book(T,h[0]-3,h[1]-1,open,pg,-6);
    if(bk)T.blob([[h[0]-7,h[1]+1,2.8,2.4,V]],1);
    const e=arm?[X+7+arm,G-29]:[X+5,G-27];T.limb([X+7,G-42],e,10.5,10,V,1);pxPoly(T,[[e[0]+4,e[1]-3],[h[0]+4,h[1]-3],[h[0]+5,h[1]+9],[e[0]+2,e[1]+10]],(a,b)=>V[Math.round(a-X+60)%6===0?0:b>e[1]+6?1:2],1);T.limb(e,[h[0]+4,h[1]],9,7.6,V,0).limb([h[0]+5,h[1]-4],[h[0]+6,h[1]+8],2,2,[D[0],D[1],V[3],V[3]],0);
    T.blob([[h[0]+.5,h[1],4,3.8,V]],1).part([[h[0]-2,h[1]-1,V[0]],[h[0]-2,h[1]+1,V[0]],[h[0]-1,h[1]+1,V[0]]],0);
    return T}

  function plinth(S,x,d){const g=BG_+d,t=g-TOP;pxPoly(S,[[x-23,t+4],[x+23,t+4],[x+25,g+1],[x-25,g+1]],(a,b)=>STONE[a<x-20?3:a>x+15?0:fxRand(Math.round(a)*3+Math.round(b)*17,8)>.9?0:a>x+6?1:2],1);pxPoly(S,[[x-27,t],[x+27,t],[x+26,t+5],[x-26,t+5]],(a,b)=>b<t+1?STONE[3]:a>x+14?STONE[1]:STONE[2],1);
    pxPoly(S,[[x-13,t+6],[x+9,t+6],[x+9,t+11],[x-13,t+11]],(a,b)=>b<t+7?B[3]:Math.round(b-t)===8&&Math.round(a-x)%4!==0&&a>x-11&&a<x+7?B[0]:B[2],1);
    S.blob([[x-21,t,7,2.4,BC.snow],[x+20,t,8,2.8,BC.snow],[x+27,t+3,3,2,BC.snow]],1).part([[x-24,t+3,BC.snow[2]],[x-24,t+4,BC.snow[1]]],0);return S}

  function readerDraw(p){const{gx=PX,h=TOP,turn=1,lean=0,px=0,rise=0,bird=[178,13],bf='sit',birdOn=1,off=0,him=1,reach=0}=p,S=bossSheet();if(off)return S.done();
    if(rise<TOP+3)plinth(S,PX+px,rise);if(him&&!rise&&h>=TOP-1&&Math.abs(gx-PX)>17);
    if(rise<3&&Math.abs(gx-PX)>24)S.blob([[PX+px-7,BG_-TOP+rise+1.5,5,1.3,STONE]],0).part([-10,-9,-8,-7,-6,-5,-4,4,5,6,7,8,9,10].map(i=>[PX+px+i,BG_-TOP+rise+1,STONE[0]]),0);
    if(reach){const q=[PX+px+30,BG_-6];S.limb([204,BG_-22],[q[0]+8,q[1]-6],10,9,V,1).limb([q[0]+8,q[1]-6],q,8.6,7,V,0);S.blob([[q[0]-2,q[1],5,4.6,V]],1);for(const i of[-1,0,1])S.blob([[q[0]-6,q[1]+i*3,2.8,1.8,V]],1)}
    if(him&&gx>-45&&gx<246){const T=statue(p),a=rad(lean),c=Math.cos(a),s=Math.sin(a),gy=BG_-h,o=[];let x0=Math.max(1,Math.round(gx)-60),x1=Math.min(198,Math.round(gx)+60);for(let y=1;y<111;y++)for(let x=x0;x<=x1;x++){const i=x-Math.round(gx),j=y-Math.round(gy),u=Math.round(58+(i*c+j*s)*turn),v=Math.round(96-i*s+j*c),g=T.g[v]&&T.g[v][u];if(g)o.push([x,y,g])}S.part(o,1)}
    if(birdOn){const M=BIRD[bf];S.map(M,BKEY,Math.round(bird[0])-6,Math.round(bird[1])-9,1)}
    return clipGround(S).done()}

  // ---- moves
  const HOME=[178,14];
  const R0={gx:PX,h:TOP,turn:1,lean:0,nod:-14,head:[0,0],eyes:'down',mouth:'line',A:[-7,0],F:[8,0],hand:[-15,-30],bk:1,open:1,pg:0,n:9,swell:0,snow:1,sw:0,arm:0,px:0,rise:0,bird:HOME,bf:'sit',birdOn:1,off:0,him:1,reach:0};
  // his walk: long stone steps, t in ticks
  const walk=(t,per=8,r=12)=>{const a=t/per*TAU_,q=b=>[Math.cos(b)*r-1,Math.max(0,-Math.sin(b))*7];return{A:q(a),F:q(a+3.1416),sw:Math.sin(a)*2,bob:Math.abs(Math.sin(a))*2}};
  const go=(t,x,o={})=>{const w=walk(t,o.per,o.r);return{gx:x,h:(o.h||0)+w.bob,A:w.A,F:w.F,sw:w.sw,lean:o.lean===undefined?-5:o.lean,snow:0,...o.p}};
  const flap=k=>k%4<2?'up':'down';
  const arc=(a,b,u,hh)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-Math.sin(u*3.1416)*hh];
  const HEAD=[146,12],BOOK=[124,44];
  const STR=[6,8,4,19,6,15,5,6]; // stride: page, feel, down, through, gone, back, hop up, settle
  const S0=STR.reduce((a,b)=>(a.push(a[a.length-1]+b),a),[0]);
  const throughX=k=>130-k*9.2,backX=k=>240-k*4.6;
  const ESC=[5,6,8,9,6,6,11,5,13,7,5,12],E0=ESC.reduce((a,b)=>(a.push(a[a.length-1]+b),a),[0]);
  const runX=k=>168+k*k*.7;
  MONSTERS.reader=boss4(readerDraw,R0,{
    // an empty plinth. Something green runs past. Something green runs back again. Then he strolls in, reading, and stands on it
    arrive:[[(k,u)=>({him:0,rise:16*(1-u),birdOn:0}),8],[k=>go(k,232-k*30,{per:5,r:15,lean:-14,p:{birdOn:0,sw:4}}),9],[{him:0,birdOn:0},4],[k=>go(k,-40+k*31,{per:5,r:15,lean:14,p:{turn:-1,birdOn:0,sw:4}}),9],[{him:0,birdOn:0},4],[k=>go(k,236-k*4.8,{per:8,p:{birdOn:0}}),14],[(k,u)=>({gx:168-18*u,h:TOP*Math.min(1,u*1.5)+Math.sin(u*3.14)*3,A:[-12,8*(1-u)],F:[8,2],lean:-3,snow:0,birdOn:0}),5],[(k,u)=>({snow:0,pg:u,bird:arc([206,0],HOME,Math.min(1,u*1.3),-4),bf:u<.77?flap(k):'look'}),9],[{bird:HOME,bf:'look'},2]],
    // nothing about him moves but the page. The sparrow tries his firewood, his head and his book
    idle:[[k=>{let b=HOME,f=k%12<6?'sit':'look',o={};if(k>=8&&k<13){b=arc(HOME,HEAD,(k-8)/5,2);f=flap(k)}else if(k>=13&&k<21){b=HEAD;f=k<17?'look':'sit'}else if(k>=21&&k<26){b=arc(HEAD,BOOK,(k-21)/5,6);f=flap(k)}else if(k>=26&&k<38){b=BOOK;f=[27,28,31,32,33].includes(k)?'peck':'sit'}
        else if(k>=38&&k<54){const u=(k-38)/16;b=u<.2?[124-u*30,44-u*130]:arc([118,15],HOME,(u-.2)/.8,4);f=k<41?'shock':flap(k)}else if(k>=54)f=k%10<4?'look':'sit';
        o.pg=k>=36&&k<43?(k-35)/8:k>=64&&k<71?(k-63)/8:0;const t=k>=52&&k<62&&k%4<2?1:0;return{bird:b,bf:f,...o,nod:-14+(k>=37&&k<41?-2:0)+(k>=65&&k<69?-2:0),hand:[-15,-30+(k>=27&&k<34&&k%4<2?1:0)],F:[8,t*2]}},72,1]],
    // off for a walk. He feels for the edge with one foot, and that is the last care he takes
    stride:[[(k,u)=>({pg:u,bf:'look'}),STR[0]],[k=>({A:[-20+wob(k,2),-2-(k%4<2?3:0)],F:[5,0],lean:-2,bf:'look'}),STR[1],2],[(k,u)=>({gx:150-20*u,h:TOP*(1-u*u),A:[-13,0],F:[10,5],lean:-7,snow:0,bird:[178,13+u*2],bf:'up'}),STR[2]],
      [k=>go(k,throughX(k),{per:7,r:14,lean:-7,p:{bird:[172+Math.sin(k*.5)*5,20+k*2.6>66?74:20+k*2.6],bf:20+k*2.6>66?'look':flap(k),pg:k>9&&k<16?(k-9)/7:0}}),STR[3]],[k=>({him:0,snow:0,bird:[158,82],bf:k<3?'sit':'look'}),STR[4]],[k=>go(k,backX(k),{per:8,p:{bird:k<9?[158,82]:[158+(k-9)*3.6,82-(k-9)*12],bf:k<6?'look':k<9?'shock':flap(k)}}),STR[5]],
      [(k,u)=>({gx:171-21*u,h:TOP*Math.min(1,u*1.6)+Math.sin(u*3.14)*3,A:[-12,8*(1-u)],F:[8,2],lean:-3,snow:0,bird:arc([184,4],HOME,u,2),bf:flap(k)}),STR[6]],[{},STR[7],3]],
    // the ropes creak, the firewood goes off like rockets, and he turns the page while it comes down
    logs:[[(k,u)=>({pg:u}),6],[k=>({swell:.4+k*.1+(k%2)*.5,bf:k<3?'look':'shock',bird:[HOME[0],HOME[1]-(k%2)*2],lean:wob(k,.8)}),9],[k=>({n:Math.max(0,8-Math.floor(k/1.7)),swell:.8,snow:0,h:TOP+(k%2),lean:wob(k,1.4),bird:[178+k,Math.max(-4,13-k*9)],bf:'shock'}),17],[k=>({n:0,snow:0,birdOn:0,pg:k>=3&&k<11?(k-2)/9:0}),24],
      [k=>({n:Math.min(9,Math.floor(k/1.4)),snow:0,h:TOP-(k%3===0?1:0),bird:[190-k*.8,-4+k*1.1],bf:flap(k)}),13],[(k,u)=>({snow:0,bird:arc([180,10],HOME,u,2),bf:flap(k)}),3],[{},3,2]],
    hurt:[[k=>({lean:8+wob(k,3),snow:0,bird:[180,k%2?10:11],bf:'shock',A:[-9,3]}),6,1],[k=>({lean:-3+wob(k,2),snow:0,bird:[178,10+k%2],bf:flap(k)}),4,3],[{},3,2]],
    // the last page. He looks for another. There is no other. So this is the world
    escape:[[k=>({lean:8+wob(k,3),snow:0,bird:[180,k%2?10:11],bf:'shock',A:[-9,3]}),ESC[0],1],[k=>({lean:wob(k,1.5),snow:0,bf:'look'}),ESC[1],3],[(k,u)=>({pg:u,snow:0,bf:'sit'}),ESC[2]],[k=>({snow:0,open:.9,hand:[-15+(k%4<2?1:0),-31],nod:-14+wob(k>>1,2),bf:'look'}),ESC[3],2],[(k,u)=>({snow:0,open:1-Math.min(1,u*1.6),bf:'look'}),ESC[4]],[(k,u)=>({snow:0,open:0,nod:-14+17*u,head:[0,-1],eyes:'shut',bf:'look'}),ESC[5]],
      [k=>({snow:0,open:0,nod:5,head:[2,-2],eyes:k<2?'up':'wide',mouth:k<4?'small':'o',hand:[-10,-29],lean:k>3?2:0,bf:k<4?'look':'shock',bird:[178,k<4?14:12]}),ESC[6],1],[(k,u)=>({snow:0,open:0,nod:8,eyes:'wide',mouth:'aah',hand:[-14,-40],h:TOP+Math.sin(u*3.14)*4,lean:4,gx:150+18*u*u,A:[-10,6],F:[10,6],bf:'shock',turn:u>.5?-1:1,bird:[178,6]}),ESC[7]],
      [k=>go(k,runX(k),{per:5,r:15,lean:12,p:{turn:-1,open:0,nod:6,eyes:'wide',mouth:'aah',hand:[-13,-38+(k%4<2?3:0)],bird:[168-k*1.5,18+wob(k,3)],bf:flap(k)}}),ESC[8]],[k=>({him:0,snow:0,bird:[150-k*.4,Math.min(82,24+k*10)],bf:k<6?flap(k):'look'}),ESC[9]],[(k,u)=>({him:0,snow:0,reach:1,bird:[148,82],bf:k<3?'look':'shock',px:0}),ESC[10]],[(k,u)=>({him:0,snow:0,reach:1,px:80*u*u,bird:[148+80*u*u,82],bf:k%4<2?'shock':'up'}),ESC[11]],[{off:1,dx:130},2]]
  },{hits:{stride:26,logs:38},shake:{arrive:49,stride:17,logs:38},gone:93});

  // ---- what flies about: snow under stone feet, firewood, feathers
  const XS=[HX+3,HX+24,HX-17,HX+40,HX-4,HX+55,HX+14,HX-26,HX+31],TILT=[-84,-102,-76,-95,-70,-110,-88,-98,-79],T1=i=>38+i*1.3;
  BOSS_FX.reader=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,G=GY;
    const wood=(x,y,l,a,seed)=>{for(const q of stick(Math.round(x),Math.round(y),l,a,4,seed,1))p(...q)};
    const run=(t,per,at,len)=>{for(let s=0;s<len;s+=per/2){const x=at(s);puff(p,t-s,x-6,G,8,BC.snow,s);ring(p,t-s,x-6,G+2,4,20,BC.snow,.24,6)}};
    const lines=(x,d,n=6)=>{for(let i=0;i<n;i++)for(let q=0;q<16+i%3*6;q++)p(x+d*(18+q+i%2*8),24+i*12,q<8?'#ffffff':'#9fdcc0')};
    if(mv==='arrive'){puff(p,k-2,132,G,9,BC.snow,1);puff(p,k-4,168,G,9,BC.snow,2);ring(p,k-3,PX,G+2,14,44,BC.snow,.22,8);if(k>=8&&k<17)lines(232-(k-8)*30,1);if(k>=21&&k<30)lines(-40+(k-21)*31,-1);run(k-8,5,s=>232-s*30,8);run(k-21,5,s=>-34+s*31,8);
      run(k-34,8,s=>236-s*4.8,14);puff(p,k-52,PX-18,G-TOP,7,BC.snow,3);puff(p,k-52,PX+18,G-TOP,7,BC.snow,4)}
    if(mv==='idle'){const q=k%72,s=q-37;bits(p,s,122,34,6,['#6a3a2c','#a8683c','#f8e6cc','#ffffff'],{sp:1.4,up:1.2,g:.08,seed:3,life:16})}
    if(mv==='stride'){const a=k-S0[2]-3;for(const X of[118,134])puff(p,a,X,G,12,BC.snow,X);ring(p,a,128,G+2,10,46,BC.snow,.24,8);run(k-S0[3],7,throughX,STR[3]);if(k>=S0[3]&&k<S0[4])lines(throughX(k-S0[3])+10,1,5);
      const s=k-26;star(p,s,HX+6,G-26,20,BC.gold);bits(p,s,HX+4,G-24,22,BC.snow,{sp:4.4,up:2,seed:5});ring(p,s,HX+4,G+2,8,50,BC.snow,.24,8);for(let i=0;i<3;i++){const u=s-3-i*2;if(u>=0&&u<22){const an=u*.4+i*2.1;glint(p,2,HX+Math.cos(an)*13,G-48+Math.sin(an)*4,2,BC.gold)}}
      run(k-S0[5],8,backX,STR[5]);puff(p,k-S0[7],PX-18,G-TOP,7,BC.snow,3);puff(p,k-S0[7],PX+18,G-TOP,7,BC.snow,4)}
    if(mv==='logs'){if(k>=6&&k<15)bits(p,(k-6)%4,176,40,6,ROPE,{sp:2,up:1,seed:k>>2});
      for(let i=0;i<9;i++){const t=k-15-i*1.7,x=166+(i*37%24);if(t>=0&&t<7){const y=44-t*17;if(y>-26)wood(x+t*(i%3-1)*2,y,40,-90+(i%3-1)*8,i+3);puff(p,t,x,34,7,BC.snow,i);for(let q=0;q<18;q++)p(x+(i%3-1)*t*2+fxRand(q+i,3)*5-2,y+22+q*1.6,q<7?'#fff2b0':q<12?'#ffc94a':'#d8e8f8')}
        const X=XS[i],d=k-T1(i);if(d>=-13&&d<0){const r=3+(d+13)*.8;for(let a=-r;a<=r;a++)for(let b=-1;b<=1;b++)if(Math.abs(a)<r-Math.abs(b)*2)p(X+a,G+2+b,'#6f8fc4')}
        if(d>=-4&&d<0)wood(X+Math.cos(rad(TILT[i]))*-d*-20,G-19+d*24,40,TILT[i],i+3);
        if(d>=0&&k<63){const sink=k>58?(k-58)*7:0,j=d<3?(d%2?1:-1):0;for(const q of stick(X+j,Math.round(G-17+sink),40,TILT[i],4,i+3,1))if(q[1]<=G+2)p(...q)}
        puff(p,d,X-5,G,9,BC.snow,i);puff(p,d,X+6,G,8,BC.snow,i+9);puff(p,k-60,X,G,6,BC.snow,i);
        const e=k-56-i*1.4;if(e>=-3&&e<0)wood(166+(i*37%24),34+e*18,42,-80,i+3);if(e>=0)puff(p,e,166+(i*37%24),20,4,BC.snow,i)}
      const s=k-38;star(p,s,HX+4,G-40,17,BC.gold);bits(p,s,HX+4,G-34,16,LOG,{sp:4,up:2,seed:7})}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){for(const t of[0,3,6]){const u=k-t;if(u>=0&&u<6)for(let i=0;i<60;i++){const a=i/60*TAU_,r=16+u*8;if((i>>2)%3)p(150+Math.cos(a)*r,46+Math.sin(a)*r*.9,u<3?'#fff2b0':'#9fdcc0')}}bits(p,k,150,14,16,BC.snow,{sp:2.4,up:1,seed:4,life:18});bits(p,k,178,8,5,['#6a3a2c','#a8683c','#f8e6cc','#ffffff'],{sp:1.6,up:.5,g:.08,seed:6,life:16})}
    if(mv==='escape'){puff(p,k-E0[4]-4,128,40,8,['#a8b8a8','#dce8d8','#f4fcec','#ffffff'],3);puff(p,k-E0[4]-5,122,34,6,['#a8b8a8','#dce8d8','#f4fcec','#ffffff'],5);
      const e=k-E0[6]-4;if(e>=0&&e<9){const y=e<2?2-e:0;for(let j=-1;j<=13;j++)for(let i=-1;i<=4;i++){const o=(a,b)=>a>=0&&a<=3&&(b>=0&&b<=8||b>=10&&b<=12);if(o(i,j))p(114+i,6+j-y,i?'#ffd348':'#fff6c8');else if(o(i-1,j)||o(i+1,j)||o(i,j-1)||o(i,j+1))p(114+i,6+j-y,ink)}}
      run(k-E0[8],5,runX,ESC[8]);const r=k-E0[8];if(r>=2&&r<11)lines(runX(r),-1,5);for(let i=0;i<5;i++)puff(p,k-E0[11]-i*2,138+i*i*5,G,7,BC.snow,i)}
  };
}
if(typeof module!=='undefined')module.exports={};
