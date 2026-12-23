'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Sticky natto: twenty beans in one foam box, who do everything together because they cannot do anything else. They love whoever they meet and
// hold on. They have never once managed to leave a place at the first try.
{
  const C={foam:['#7486a8','#b4c4da','#e6eef6','#ffffff'],side:['#5c6c92','#8ea2c2','#b4c6dc','#d4e2ee'],bean:['#5a240e','#a45a1c','#dc9434','#ffd880'],lead:['#6a2c0e','#bc6c1c','#f0a838','#ffe89a'],dim:['#2c1018','#4a1e1c','#6a3220','#8a4a28'],in:['#8ea2c2','#b8c8dc','#d2deea','#e6eef6'],green:['#14503a','#1f7f4c','#38b060','#8ee08a'],red:'#d8302c',mus:['#a06a0c','#eab414','#ffdc3c','#fff6a4'],tare:['#40140e','#7c3018','#b45c28','#eaa45c'],str:['#a8742c','#e8c878','#fff6d4','#ffffff'],ink:'#2a0e14',w:'#ffffff',pink:'#ff8a7a',mouth:'#7c1420'};
  const KAN=[['............','..k....k....','.k.....k....','k...kkkkkkk.','.kk.k..k..k.','.k..k..k..k.','kkk.k.k.k.k.','..k.kk...kk.','k.k.k.....k.','k.k.k.....k.','k.k.k.....k.','..k.k....kk.'],['............','kkkkkkkkkkk.','............','............','.kkkkkkkkk..','.k.......k..','.k.......k..','.kkkkkkkkk..','............','..k.....k...','...k...k....','kkkkkkkkkkk.']];
  const W=184,H=164,CX=90,GR=138,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  const LE={open:['.kkk.','kwwwk','kkkwk','kkkwk','kkkwk','.kkk.'],shut:['.....','.....','.....','k...k','.kkk.','.....'],wide:['.kkk.','kwwwk','kwwwk','kkkwk','kkkwk','kwwwk','.kkk.'],happy:['.....','.kkk.','k...k','.....','.....','.....'],hurtL:['kk...','..kk.','...kk','..kk.','kk...','.....'],hurtR:['...kk','.kk..','kk...','.kk..','...kk','.....'],madL:['k....','kkk..','kkkkk','kkkwk','kkkwk','.kkk.'],madR:['....k','..kkk','kkkkk','kkkwk','kkkwk','.kkk.']};
  // back row, middle row, front row; then the one who speaks
  const PILE=[];for(let r=0;r<3;r++)for(let i=0;i<5+(r===1?1:0);i++)PILE.push({x:(i-(r===1?2.5:2))*(r===1?8.2:9.6)+(fxRand(i,r+3)-.5)*2,z:24-r*8,h:2.5+(1-Math.abs(i-(r===1?2.5:2))/2.6)*(5-r*1.2),r,e:(i*2+r)%3!==1||r===2});
  function draw(p){
    const{x=0,y=0,A=104,rot=0,sq=0,z=1,up=0,jump=0,seed=0,ph=0,eyes='open',look=0,mo=0,L=[0,0,0],R=[0,0,0],only=0,lean=0}=p,S=pxSheet(W,H),B=pxSheet(W,H),kx=z*(1+sq*.5),ky=z*(1-sq);
    const H0=20,DP=30,P=(a,h,d)=>[CX+(a+(d-15)*.3+lean*h/20)*kx,120-(h*.92+(d-4)*.36)*ky],q=v=>v.map(a=>P(...a)),dark=A<42;
    const strand=(a,b,sag,w=1)=>{const o=[],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*1.6)+2;for(let i=0;i<=n;i++){const u=i/n,X=lerp(a[0],b[0],u),Y=lerp(a[1],b[1],u)+Math.sin(u*Math.PI)*sag;o.push([X,Y+1,C.str[u>.2&&u<.8?1:0]],[X,Y,C.str[2]]);if(w>1||u<.14||u>.86)o.push([X+1,Y,C.str[2]],[X+1,Y+1,C.str[1]])}B.part(o,0)};
    // the lid: a slab of foam on a hinge, and a shallow tray inside it
    const co=Math.cos(A*D),si=Math.sin(A*D),LP=(a,t,n=0)=>P(a,H0+2+t*si+n*co,DP-t*co+n*si),open=A>22,IN=dark?['#2c1c3c','#43305a','#55406e','#6c5688']:C.in;
    const lid=()=>{const e=q([]);
      if(open){pxPoly(B,[LP(-26,0,4),LP(26,0,4),LP(27,31,4),LP(-27,31,4)],C.foam[1],1);pxPoly(B,[LP(-26,0),LP(26,0),LP(27,31),LP(-27,31)],(a,b)=>C.foam[b<LP(0,29)[1]?3:2],0);
        pxPoly(B,[LP(-22,3),LP(22,3),LP(22.5,27),LP(-22.5,27)],(a,b,)=>{const l=LP(-22,20),r=LP(22,20);return a<l[0]+2||b<LP(0,25)[1]?IN[0]:a>r[0]-2?IN[3]:fxRand(Z(a)>>1,(Z(b)>>1)+3)>.93?IN[3]:IN[2]},0);
        for(let i=0;i<7;i++){const[a,b]=LP(-17+i*5.6,8+fxRand(i,8)*14);B.blob([[a,b,2.2*z,1.5*z,C.str]],0)}}
      else{pxPoly(B,[LP(-27,31),LP(27,31),LP(27,31,4.5),LP(-27,31,4.5)],(a,b)=>C.foam[b>LP(0,31,1.4)[1]?1:2],1);pxPoly(B,[LP(-26,0,4.5),LP(26,0,4.5),LP(27,31,4.5),LP(-27,31,4.5)],(a,b)=>fxRand(Z(a)>>1,Z(b)>>1)>.92?C.foam[2]:C.foam[3],1);
        pxPoly(B,[LP(-15,3,4.6),LP(15,3,4.6),LP(16,31,4.6),LP(-16,31,4.6)],(a,b)=>C.green[a<CX+(-13)*kx?3:2],0);pxPoly(B,[LP(-16,31),LP(16,31),LP(16,31,4.5),LP(-16,31,4.5)],C.green[1],0);{const[a,b]=LP(0,17,4.6);B.blob([[a,b,9*z,Math.max(1.2,5.4*z*Math.abs(co)*.6),['#8c1420',C.red,C.red,'#ff7c5c']]],0)}}};
    // the box behind the beans
    pxPoly(B,q([[21,0,0],[21,0,DP-3],[25,H0,DP],[25,H0,0]]),(a,b)=>C.side[a>P(24,0,DP-6)[0]?3:b>P(0,3,0)[1]?0:1],1);
    pxPoly(B,q([[-26,H0+1,0],[26,H0+1,0],[26,H0+1,DP],[-26,H0+1,DP]]),C.foam[3],1);pxPoly(B,q([[-22,H0,2],[22,H0,2],[22,H0,DP-2],[-22,H0,DP-2]]),dark?C.dim[0]:C.bean[0],0);
    if(open&&only!==1)lid();
    const ramp=dark?C.dim:C.bean,tops=[],t0=ph*TAU,some=open||jump>2;
    const bean=(b,i)=>{const f=.35+fxRand(i,seed+20)*.8,j=jump*f,s=(fxRand(i,seed+40)-.5)*jump*.9,h=H0+.5+b.h+Math.sin(t0+i*1.9)*.8-(dark?2:0),a0=P(b.x,h,b.z),X=a0[0]+s*kx,Y=a0[1]-j*z;if(j>4){strand(P(b.x,H0,b.z),[X,Y+3],0)}
      B.blob([[X,Y,5.4*kx,4.5*ky,ramp]],1);tops.push([X,Y]);if(b.e&&!dark){const o=[],bl=(Z(ph*40)+i*7)%40<2&&!jump;for(const c of[-2,1]){const X0=Z(X+c+look*.6),Y0=Z(Y-1);if(bl)o.push([X0,Y0+1,C.ink],[X0+1,Y0+1,C.ink]);else o.push([X0,Y0,C.ink],[X0,Y0+1,C.ink],[X0+1,Y0,C.w],[X0+1,Y0+1,C.ink])}B.part(o,0)}};
    if(some)PILE.forEach((b,i)=>{if(b.r<2)bean(b,i)});
    // threads from lid to beans, thick when it is nearly shut and thin when it is wide open
    if(open&&!only)for(let i=0;i<7;i+=dark?3:1){const l0=LP(-17+i*5.6,14)[0],t=tops.slice(0,11).reduce((m,q)=>Math.abs(q[0]-l0)<Math.abs(m[0]-l0)?q:m,tops[0]);if(t)strand(LP(-17+i*5.6,8+fxRand(i,8)*14),[t[0],t[1]-2],(A<80?7:2)*(i%2?1:.5)+Math.sin(t0+i)*1,A<70||i%3===0?2:1)}
    // the one who speaks
    if(some){const j=up+jump*1.1,[a,b]=P(-3+look*.6,H0+11+Math.sin(t0)*.7-(dark?5:0),9),Y=b-j*z,r=dark?C.dim:C.lead;if(j>5)for(const s of[-6,-2,3,7])strand(P(-3+s*1.4,H0+1,8),[a+s*.8,Y+5],0,2);
      B.blob([[a,Y,9.4*kx,7.6*ky,r],[a+3*kx,Y+2*ky,6.6*kx,5.6*ky,r]],1,(u,v,t)=>u>a+6*kx&&v<Y-3?r[3]:null);
      const e=eyes==='mad'?[LE.madL,LE.madR]:eyes==='hurt'?[LE.hurtL,LE.hurtR]:[LE[eyes],LE[eyes]];e.forEach((g,i)=>B.map(g,{k:C.ink,w:C.w},Z(a-6*kx+i*7+look*.5),Z(Y-5*ky),0));
      {const o=[],mx=a-1+look*.4,my=Y+3*ky;if(mo>.5)for(let v=0;v<=mo;v++)for(let u=-3+(v===mo?1:0);u<=3-(v===mo?1:0);u++)o.push([mx+u,my-1+v,v>=mo-1&&mo>2?C.pink:C.mouth]);else for(const[u,v]of[[-2,-1],[-1,0],[0,0],[1,0],[2,-1]])o.push([mx+u,my+v,C.ink]);if(!dark)for(const s of[-7,6])o.push([mx+s,my-1,C.pink],[mx+s+1,my-1,C.pink]);B.part(o,0)}}
    if(some)PILE.forEach((b,i)=>{if(b.r===2&&(b.x<-8||b.x>6))bean(b,i)});
    // in the dark there is nothing of them but eyes
    if(dark&&open){const o=[];for(const v of[[-20,5,5],[-16,10.5,22],[8,4.5,5],[9,11,24],[19,6,8]]){const[a,b]=P(...v).map(Z);for(const c of[-3,1])for(let j=0;j<3;j++)for(let i=0;i<2;i++)o.push([a+c+i,b+j-18,j===1&&i===(look>0?1:0)?C.ink:C.w])}B.part(o,1)}
    if(!dark)for(let i=0;i<4;i++)strand(P(-21+i*11,H0+3+(i%2)*2,3),P(-11+i*11,H0+3+((i+1)%2)*2,4),2+Math.sin(t0+i*2)*.8);
    // the front of the box, and its paper band
    pxPoly(B,q([[-21,0,0],[21,0,0],[25,H0,0],[-25,H0,0]]),(a,b)=>{const u=(a-CX)/kx,v=(120-b)/ky;return u<-20?C.foam[3]:v<1?C.foam[0]:v<4?C.foam[1]:fxRand(Z(a)>>1,(Z(b)>>1)+9)>.9?C.foam[3]:u>19?C.foam[1]:C.foam[2]},1);
    pxPoly(B,q([[-15.5,0,0],[15.5,0,0],[17,H0,0],[-17,H0,0]]),(a,b)=>{const u=(a-CX)/kx+4.4,v=(120-b)/ky;return Math.abs(u)>15.2?C.mus[2]:v<2?C.green[0]:u<-12.4?C.green[2]:C.green[1]},0);
    if(!only||only===2||1)KAN.forEach((g,i)=>{const[a,b]=P(-13.5+i*13.5,16.6,0),o=[];g.forEach((r,j)=>[...r].forEach((c,k)=>{if(c==='k')o.push([a+k*kx,b+j*1.04*ky,C.w])}));B.part(o,0)});
    pxPoly(B,q([[-27,H0-1,0],[27,H0-1,0],[27,H0+2.4,0],[-27,H0+2.4,0]]),(a,b)=>C.foam[b<P(0,H0+1.2,0)[1]?3:b>P(0,H0,0)[1]?1:2],1);
    for(let i=0;i<3;i++){const a=[-20.5,.6,20][i],n=[6,2.5,5][i]+Math.sin(t0+i*2)*1;strand(P(a,H0+3,0),P(a+.6,H0-n,0),0,2);B.blob([[...P(a+.8,H0-n-1,0),1.7,1.9,C.str]],0)}
    if(!open)lid();
    // sauce and mustard: they came in the box, and they are the nearest thing to hands
    const pack=(s,o,ramp,mark)=>{const a=P(s*26,H0-1,4),c=[CX+(s*33+o[0])*kx,120-(9+o[1])*ky];strand(a,[c[0],c[1]-3],2,2);const t=(o[2]+s*8)*D,co2=Math.cos(t),si2=Math.sin(t),v=[];for(let j=-6.5;j<=6.5;j+=.5)for(let i=-5;i<=5;i+=.5){const crimp=Math.abs(j)>4.6;v.push([c[0]+i*co2-j*si2,c[1]+i*si2+j*co2,crimp?ramp[(Z(i)&1)?3:2]:mark(i,j)??ramp[i<-3?3:i>3?1:2]])}B.part(v,1)};
    if(only!==1){pack(-1,L,C.mus,(i,j)=>Math.abs(j)<2.2?(Math.abs(i)<3&&Math.abs(j)<1.2?'#ffffff':C.red):null);pack(1,R,C.tare,(i,j)=>i*i+j*j<6?C.tare[3]:null)}
    const X=CX+x,Y=GR-22-y,r=-rot*D,c=Math.cos(r),s=Math.sin(r),put=(i,j,v)=>{if(i>0&&j>0&&i<W-1&&j<H-1)S.g[j][i]=v};
    if(!Z(rot%360)){const dx=Z(X-CX),dy=Z(GR-y-120);B.g.forEach((g,j)=>g.forEach((v,i)=>{if(v)put(i+dx,j+dy,v)}))}else for(let j=2;j<H-2;j++)for(let i=2;i<W-2;i++){const u=i-X,v=j-Y;if(u*u+v*v>7000)continue;const g=B.g[Z(98+u*s+v*c)],w=g&&g[Z(CX+u*c-v*s)];if(w)put(i,j,w)}
    return S.done()}
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,x:0,y:0,A:104,rot:0,sq:0,z:1,up:0,jump:0,seed:0,ph:0,eyes:'open',look:0,mo:0,L:[0,0,0],R:[0,0,0],only:0,lean:0},SNAP='eyes seed only'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);o.rise=Z(o.rise);last=o;out.push([o,1])}}return out};
  const LAND=21,OFF=32,OVER=-(146-55),IDLE=74;
  const WAVE=(k,n=24)=>({ph:k/n,L:[0,Math.sin(k/n*TAU)*2,Math.sin(k/n*TAU)*10],R:[0,Math.cos(k/n*TAU)*2,Math.cos(k/n*TAU)*10],sq:Math.sin(k/n*TAU)*.025,A:104+Math.sin(k/n*TAU-1)*3});
  const HIT={A:58,rot:12,eyes:'hurt',mo:4,jump:16,seed:3,sq:.05,L:[-4,14,-50],R:[4,14,50]};
  const M=MONSTERS.natto={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:62,moves:{
    // only somebody's breakfast... with a great many eyes in it
    arrive:track([[(k,u)=>({dx:90*(1-u)**2,A:3,eyes:'shut',sq:.02,L:[4*(1-u),0,-20*(1-u)],R:[7*(1-u),2,-30*(1-u)]}),11],[{A:3,eyes:'shut',sq:-.06},2,2],[{A:3,eyes:'shut'},4,2],[{A:41,eyes:'wide',look:1},4,3],[{A:41,eyes:'wide',look:-1},7,2],[{A:41,eyes:'wide',look:1},4,2],[{A:1,eyes:'shut',sq:.08},3,1],[k=>({A:2,eyes:'shut',sq:.12,x:k%2?1:-1}),5,2],
      [{A:122,eyes:'wide',mo:5,jump:20,up:6,sq:-.12,seed:3,rise:5,L:[-7,22,-60],R:[7,22,60]},4,3],[{A:112,eyes:'happy',mo:4,jump:9,up:4,sq:-.03,rise:0,L:[-7,18,-70],R:[7,18,70]},4,3],[{eyes:'happy',mo:3,sq:.07,L:[-3,2,-10],R:[3,2,10]},3,2],[{...WAVE(0),eyes:'happy'},4,3]]),
    // breathing together; then the front one climbs out to see better, and is fetched back
    idle:track([[k=>({...WAVE(k),eyes:'open'}),24],[(k,u)=>({...WAVE(k),up:12*Math.sin(u*1.57),look:-3*u,eyes:'open',A:104+u*4}),13],[k=>({...WAVE(k+13),up:13+(k%2)*.6,look:-3,eyes:'wide',mo:k<4?0:3,A:108}),7,1],[{...WAVE(20),up:-3,sq:.05,eyes:'shut',A:101,L:[-2,6,-20],R:[2,6,20]},5,4],[{...WAVE(23),up:2,sq:-.02,eyes:'happy',A:106},3,3],[k=>({...WAVE(k),eyes:'happy'}),12,5],[k=>({...WAVE(k+12),eyes:'open'}),10,1]]),
    // it lets go of the floor, or thinks it does
    attack:track([[{A:80,sq:.14,eyes:'mad',up:-1,L:[-2,4,-30],R:[2,4,30]},5,4],[k=>({A:66,sq:.24,dx:5,eyes:'mad',up:-2,x:k%2?1:-1,L:[-4,10,-60],R:[4,10,60]}),9,4],[(k,u)=>({dx:lerp(2,OVER,u),rise:Math.sin(u*2.75)*25,rot:-8-60*u,A:80+30*u,eyes:'happy',mo:5,up:3,jump:4+4*u,sq:-.1*(1-u),L:[-6,20,-70],R:[-2,20,-60]}),7,1],
      [{dx:OVER,rise:13,rot:-68,A:74,sq:.2,eyes:'happy',up:0,L:[-4,16,-60],R:[4,16,50]},2,1],[k=>({dx:OVER+(k>5?k-5:0)*2,rise:13,rot:-68+(k>5?(k-5)*2:Math.sin(k*1.4)*3),A:66,sq:.05-(k>5?(k-5)*.02:0),eyes:k<6?'happy':'wide',mo:k<6?0:4,L:[-4,16,-60+k*4],R:[4,16,50-k*4]}),OFF-LAND-1,2],
      [(k,u)=>({dx:lerp(OVER+10,9,u**.8),rise:13+Math.sin(u*3.1)*6-13*u,rot:-56+56*u,A:120,eyes:'wide',mo:5,jump:5,sq:-.08,L:[-14,12,-80],R:[-9,12,-80]}),5],[{dx:10,A:122,lean:3,sq:.06,rot:7,eyes:'shut',jump:3,L:[6,8,40],R:[6,12,60]},3,1],[{dx:-4,A:92,lean:-2,sq:.04,rot:-3,eyes:'wide',L:[-4,4,-20],R:[-2,4,-20]},3,2],[{...WAVE(0),eyes:'happy'},7,4,'back']]),
    hurt:track([[HIT,2],[{...HIT,A:20,jump:0,sq:.12,rot:7},2,1],[{...HIT,A:126,jump:12,rot:0,sq:-.08,rise:3},3,1],[{A:112,jump:4,eyes:'wide',mo:3,sq:.04},2,1],[{...WAVE(0),eyes:'open'},3,2]]).map(([q,n],i)=>[{...q,dx:[7,7,11,11,9,8,6,4,2,1,1,0][i]},n]),
    // goodbye! ... goodbye! ... goodbye, then
    escape:track([[{...HIT,dx:7},3],[{...HIT,dx:10,A:20,jump:0,sq:.12,rot:6},2,1],[{dx:9,A:112,eyes:'wide',sq:-.03},4,2],[{dx:9,A:104,eyes:'happy',L:[-6,20,-60]},5,2],[{dx:5,sq:.16,A:92,eyes:'happy'},4,3],
      [(k,u)=>({dx:Z(5+38*(1-(1-u)**2)),rise:Math.sin(u*3.1)*15,rot:12*u,A:88,eyes:'happy',mo:3,L:[-10,10,-70]}),6],[k=>({dx:44+(k%2),rise:0,lean:3,rot:7,A:112,eyes:'wide',sq:-.04,L:[-12,8,-80]}),3,1],[(k,u)=>({dx:Z(44-41*u*u),rise:0,rot:-9*u,lean:-3,A:120,eyes:'hurt',jump:4*u,L:[8,12,60],R:[8,12,60]}),4],[{dx:0,A:70,sq:.16,eyes:'hurt',rot:-4},2,1],[{dx:4,A:106,eyes:'shut'},3,2],
      [k=>({dx:2-(k>2?3:0),sq:.24,A:62,eyes:'mad',x:k%2?1:-1,L:[-4,10,-60],R:[4,10,60]}),7,3],[(k,u)=>({dx:Z(2+52*(1-(1-u)**2.2)),rise:Math.sin(u*1.7)*24,rot:20*u,A:90,eyes:'mad',mo:4,sq:-.1,L:[-13,8,-80],R:[-8,12,-60]}),8],[k=>({dx:54+(k&1),rise:24,rot:20-(k&1)*3,A:98,eyes:'wide',mo:3,sq:-.12,L:[-14,6,-85],R:[-9,12,-70]}),4,1],
      [(k,u)=>({dx:Z(56+134*u),rise:24+Math.sin(u*2.4)*16,rot:20+250*u,A:118,eyes:'happy',mo:5,jump:12*u,L:[-8,20,-60],R:[8,20,60]}),7],[{dx:240,rise:60},3]])
  },fx(p,mv,k,T){const{x,G,puff,star,bits,ring,glint,FX_C}=T,hx=36,pose=(m,t)=>{const l=M.moves[m];return l[clamp(t,0,l.length-1)][0]};
      // a thread through the air: two tones, and beads that run along it
      const thread=(a,b,sag,w,i=0)=>{const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*1.4)+3,at=u=>[lerp(a[0],b[0],u),Math.min(G+2,lerp(a[1],b[1],u)+Math.sin(u*Math.PI)*sag)];for(let j=0;j<=n;j++){const u=j/n,[X,Y]=at(u),fat=w>1.5||u<.12||u>.88;p(X,Y+1,C.str[0]);p(X,Y,C.str[2]);if(fat){p(X,Y+2,C.str[0]);p(X,Y+1,C.str[1])}}if(w>.6)for(let q=0;q<2;q++){const[X,Y]=at((k*.045+q*.5+i*.23)%1);for(const[c,d]of[[0,0],[1,0],[0,1],[1,1],[0,-1],[1,-1]])p(X+c,Y+d,C.str[d<1?2:1]);p(X,Y-1,C.str[3])}};
      const blob=(X,Y,r)=>{for(let j=-r;j<=r;j++)for(let i=-r*1.6;i<=r*1.6;i++)if(i*i/2.56+j*j<=r*r)p(X+i,Y+j,C.str[j<-r*.3?3:j>r*.4?1:2])};
      const bean=(X,Y,s=1)=>{for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++){const d=i*i/14+j*j/8;if(d<=1.3)p(X+i,Y+j,d>.95?C.bean[0]:C.bean[i+j<-3?3:i+j<2?2:1])}if(s){p(X-2,Y-1,C.ink);p(X-2,Y,C.ink);p(X+1,Y-1,C.ink);p(X+1,Y,C.ink)}};
      // the floor holds on: from three spots under it to wherever the box is now
      const floor=(home,q,n=5,cut=1)=>{const a=(q.rot||0)*D,BX=x+q.dx,BY=G-(q.rise||0);for(let i=0;i<n;i++){const s=(i/(n-1)-.5)*2,fx=home+s*15,bx=BX+Math.cos(a)*s*16+Math.sin(-a)*-20*0,by=BY-22+Math.sin(a)*s*16+Math.cos(a)*20,d=Math.hypot(bx-fx,by-G);if(d<5)continue;blob(fx,G+1,1.4);const e=[lerp(fx,bx,cut),lerp(G,by,cut)];thread([fx,G],e,Math.max(0,14-d*.14)*(i%2?1:.6),d<55?2:1,i)}};
      const drip=(t,X,Y,n,s,v=3)=>{if(t<0||t>13)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,w=v*(.4+fxRand(i,s+1)),X0=X+Math.cos(a)*w*t,Y0=Y+Math.sin(a)*w*t*.7-t*1.7+t*t*.3;if(Y0>G+1)continue;if(i%4===0)bean(X0,Y0,t%4<3);else for(let q=0;q<4+(t<6?3:0);q++){p(X0-Math.cos(a)*q,Y0-Math.sin(a)*q*.7,C.str[q<2?2:1])}}};
      if(mv==='arrive'){if(k<11)for(let i=0;i<4;i++){const d=90*(1-(k+1)/11)**2;for(let q=0;q<8;q++)if(d>4)p(x+d+38+q+i*3,G-4-i*7,'#ffffff')}puff(p,k-9,x-22,G,6);if(k===21||k===22)glint(p,k-20,x-20,G-34,3);const s=k-40;ring(p,s,x+2,G-34,16,44,FX_C.snow,.5,6);drip(s,x,G-32,14,6,2.4);if(k>=40&&k<46)for(let i=0;i<7;i++)for(let q=0;q<6;q++){const a=-2.7+i*.38;p(x+Math.cos(a)*(44+(k-40)*3+q),G-34+Math.sin(a)*(40+(k-40)*3+q)*.8,'#ffffff')}}
      if(mv==='idle'){const t=k%IDLE;if(t>40&&t<45){for(let q=0;q<7;q++){p(x-17,G-88+q,q<5||q===6?C.red:'#ffffff');p(x-16,G-88+q,q<5||q===6?'#ff7c5c':'#ffffff')}}puff(p,t-45,x-20,G,5)}
      if(mv==='attack'){const q=pose(mv,k);if(k>6&&k<14)for(let i=0;i<5;i++)for(let j=0;j<5;j++){const u=(k*.13+i*.2)%1;p(x-34+i*17,G-62-u*0+u*14+j,'#ffffff')}
        if(k>=14&&k<OFF+9){floor(x,q,5)}
        if(k>=14&&k<LAND)for(let i=0;i<5;i++)for(let j=0;j<11;j++)p(x+q.dx+34+j+i*2,G-q.rise-44+i*9,'#ffffff');
        // she is in the arms of twenty beans
        if(k>=LAND-1&&k<OFF){const g=(M.kept=M.kept||new Map()).get(q)||M.kept.set(q,draw({...q,only:1})).get(q);for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(g[j][i])p(x+q.dx-CX+i,G+2-GR+j-q.rise,g[j][i]);
          for(let i=0;i<5;i++)thread([hx-14+i*3,G-6-i*7],[x+q.dx-6,G-12-i*9],4,2,i)}
        star(p,k-LAND,hx+2,G-26,17,C.str);ring(p,k-LAND,hx+4,G-24,14,44,FX_C.snow,.6,7);drip(k-LAND,hx+6,G-26,16,9,3);puff(p,k-LAND,hx-10,G,8);
        // and then it has to go, and the threads do not agree
        if(k>=OFF&&k<OFF+14){const t=k-OFF,bx=x+q.dx-24,by=G-(q.rise||0)-26;for(let i=0;i<6;i++){const a=[hx-8+i*4,G-40+i*7],b=[bx+i*3,by+i*3-6],br=t-6-i%3;if(br<0)thread(a,b,(i%2?1:.6)*(10-t),t<3?2:1,i);else if(br<7){const u=br/7;thread(a,[lerp(lerp(a[0],b[0],.5),a[0]+4,u),lerp(a[1],G,u)],6*u,1,i);thread(b,[lerp(lerp(a[0],b[0],.5),b[0]-2,u),lerp(b[1],G,u)],6*u,1,i)}}}
        if(k>=OFF&&k<OFF+15){const t=k-OFF,f=i=>t>9?(t-9)**2*1.1:0;[[-7,-44],[5,-37],[-5,-27],[7,-20]].forEach(([a,b],i)=>{const Y=Math.min(G-3,G+b+f(i));bean(hx+a-(t>9?(t-9)*(i%2?1:-1):0),Y,(k+i*3)%9>0);if(t<9)thread([hx+a-5,Y+1],[hx+a+7,Y+4+i%2*2],3,1,i)})}
        star(p,k-OFF-5,x+18,G-24,12,FX_C.snow);puff(p,k-OFF-5,x+14,G,8);puff(p,k-OFF-8,x-20,G,6,FX_C.snow,3)}
      if(mv==='hurt'||mv==='stun'){drip(k,x-6,G-34,16,2,2.8);if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.36+i*TAU/3;bean(x+8+Math.cos(a)*22,G-68+Math.sin(a)*5,1)}}
      if(mv==='escape'){drip(k,x-6,G-34,18,2,2.8);const q=pose(mv,k),home=x+7;if(k>=18&&k<33)floor(home,q,5);if(k>=36&&k<56)floor(home,q,5);puff(p,k-31,x-16,G,7);puff(p,k-31,x+22,G,7,FX_C.snow,3);star(p,k-31,x+4,G-10,11,FX_C.snow);
        if(k>=52&&k<56)for(let i=0;i<4;i++)for(let j=0;j<4;j++)p(x+34+i*7,G-36+i*4-j,'#ffffff');
        // twang
        const t=k-56;if(t>=0&&t<11){const u=t/11;for(let i=0;i<6;i++){const fx=home+(i/5-.5)*30,l=(1-u)*46,w=Math.sin(t*1.9+i)*9*(1-u);thread([fx,G],[fx+l*.8+w,G-l*.5-w*.4],0,1,i);blob(fx,G+1,1.4)}}star(p,t,x+38,G-20,12,C.str);ring(p,t,x+38,G-20,8,30,FX_C.snow,.6,5);if(t>=5&&t<8)glint(p,t-5,x+50,G-64,3)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[2][0],dx:6,A:84,jump:6,eyes:'hurt'},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
