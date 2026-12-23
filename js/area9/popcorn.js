'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Hot corn on the cob: the old man of the corn stall is a corn himself. He sits in his little charcoal stove as if it were a hot spring, and paints himself with soy sauce.
// He is happy all day. But there is one thing about corn and heat that you must know.
{
  const C={corn:['#b8660e','#f4a81c','#ffd848','#fff6a8'],roast:['#5e2a10','#a85618','#d98a2c','#ffd078'],red:['#a02414','#ec5a24','#ff9440','#ffe08c'],core:['#a88452','#dcc088','#f6e6b8','#fffbe4'],leaf:['#1f5a2c','#469a3c','#8cd454','#e0ffa0'],clay:['#7a4a3c','#c48c6c','#ecc6a0','#fff4d8'],steel:['#2c2c48','#5a5e84','#9aa2c8','#e4ecff'],wood:['#5a2e18','#a0602c','#d89c54','#ffdc9c'],silk:['#7c3c14','#c4702a','#eaa850','#ffe0a0'],cloth:['#2a4cb0','#e4ecff','#ffffff','#ffffff'],soy:['#2c0e0c','#5a2214','#94401c','#e08a4c'],ink:'#2c0c14'};
  const W=170,H=130,CX=80,GR=120,Z=Math.round,TAU=Math.PI*2,RAD=Math.PI/180,mx=(a,b,u)=>a+(b-a)*u;
  const EYE={joy:['.kkk.','k...k','.....'],open:['.kkk.','kwwwk','kkwwk','kkwwk','.kkk.'],up:['.kkk.','kkwwk','kwwwk','kwwwk','.kkk.'],wide:['.kkkk.','kwwwwk','kwkkwk','kwkkwk','kwwwwk','.kkkk.'],mad:['kk...','kkkk.','kwkkk','kwkwk','.kkk.'],shut:['.....','k...k','.kkk.'],hurt:['k...','.kk.','...k','.kk.','k...'],down:['.kkk.','kwwwk','kwwwk','kkkwk','.kkk.']};
  const MOUTH={grin:['kkkkkkk','kwwwwwk','kmmmmmk','.kmttk.','..kkk..'],smile:['k...k','.kkk.'],o:['.kk.','kmmk','kmmk','.kk.'],aah:['.kkkk.','kmmmmk','kmttmk','.kkkk.'],teeth:['kkkkkkkk','kwkwwkwk','kwkwwkwk','kkkkkkkk'],yell:['.kkkkk.','kmmmmmk','kmmmmmk','kmmmmmk','kmtttmk','.kkkkk.'],wave:['.kk.kk','k..k..']};
  function draw(p){
    const{by=0,bt=0,lean=15,sink=0,L=44,Rr=12,roll=0,pop=0,red=0,husk=0,eyes='joy',mouth='smile',brow=0,al=[-15,-30],ar=[25,-31],brush=1,ba=-60,fl=[-18,-26],fr=[-11,-27],feet=1,fire=.4,t=0,wl=0,wr=0,big=0,cx=5}=p,S=pxSheet(W,H),X=CX,G=GR+by,cs=Math.cos(bt*RAD),sn=Math.sin(bt*RAD);
    // everything turns with the stove when the stove tips
    const at=(a,b)=>[X+a*cs-b*sn,G+a*sn+b*cs],RIM=-23,P=(o,sep=1)=>S.part(o,sep);
    // legs of the stove. It can walk, when it has to
    for(const[a,h]of[[-15,wl],[14,wr],[-6,wr],[6,wl]]){const q=at(a,-4),back=Math.abs(a)<8,r=back?C.steel:C.steel;S.limb(q,[q[0]+(h?h*.4:0),Math.min(GR+by-1-Math.max(0,h),GR+3)],back?3:4,back?3:4.6,r,1)}
    // the inside: coals, and their light
    {const o=[];for(let j=-4;j<=4;j++)for(let i=-22;i<=22;i++){const e=(i/22.5)**2+(j/4.4)**2;if(e>1)continue;const n=Math.sin(i*1.3+t*.3)+Math.sin(i*.6-j*1.7+t*.17),h=j<1?0:1;o.push([...at(i,RIM+j),n>.9?'#ffe070':n>.1?'#ff8a28':n>-.9?'#d8401c':'#6e1a1c'])}P(o,1)}
    // flames behind him
    if(fire>.05){const o=[];for(let q=0;q<9;q++){const a=-19+q*4.7,h=fire*(7+5*Math.sin(t*.55+q*2.1)+3*Math.sin(t*.9+q*4)),w=2.6;for(let j=0;j<h;j++)for(let i=-3;i<=3;i++){const v=j/h,d=Math.abs(i-Math.sin(t*.5+j*.5+q)*v*1.6);if(d<w*(1-v*v))o.push([...at(a+i,RIM-1-j),d<w*(1-v)*.4&&v<.5?'#fff0a0':v<.55?'#ffb838':'#ff6a24'])}}P(o,0)}
    // the old man himself
    const b0=[cx,-16+sink],a0=lean*RAD,ux=Math.sin(a0),uy=-Math.cos(a0),R=Rr*(1-.24*pop),q=(i,v)=>at(b0[0]+i*-uy+v*ux,b0[1]+i*ux+v*uy),rad=v=>{const w=v/L;return R*(w<.55?1:Math.sqrt(Math.max(0,1-((w-.55)/.52)**2.4)))*(w<.15?.9+w*.66:1)};
    { // a tuft of corn silk
      const o=[];for(let k=0;k<9;k++){const g=(k-4)/4;for(let i=0;i<8;i++){const e=q(g*3+g*i*.75+Math.sin(t*.12+k)*i*.07,L-1.5+i*(1-Math.abs(g)*.45)-(i>5?(i-5)*.8:0));o.push([e[0],e[1],C.silk[k%3===0?1:i>5?3:2]])}}P(o,1)}
    {const o=[],seen={};for(let v=0;v<=L;v+=.7){const r=rad(v);for(let i=-r;i<=r;i+=.7){const e=q(i,v),x=Z(e[0]),y=Z(e[1]),k=x+','+y;if(seen[k])continue;seen[k]=1;
        const lon=Math.asin(Math.max(-1,Math.min(1,i/(r+.01))))+roll,ci=lon/(Math.PI/6)+.5,col=Math.floor(ci),fu=ci-col,cc=((col%12)+12)%12,ri=v/4.6+(cc%2)*.5,row=Math.floor(ri),fv=ri-row,h=fxRand(cc*31+row*7,5),l=-i/r*.62+.2+(v/L-.5)*.25;
        let c;if(h<pop){c=C.core[Math.hypot(fu-.5,fv-.5)<.3?0:l>.3?2:1]}else{const g=fxRand(cc*13+row*5,9),rp=red>g*.9+.05?C.red:Math.sin(row*1.1+cc*.5)+Math.sin(cc*1.3-row*.6)+g*.7>1.15?C.roast:C.corn;let m=l>-.12?2:l>-.6?1:0;if(fu<.2||fv<.2)m=Math.max(0,m-1);else if(fu<.6&&fv>.55&&l>-.35)m=Math.min(3,m+1);c=rp[m]}
        o.push([x,y,c])}}P(o,1)}
    const face=1-husk;
    if(face>.5){const F=(m,i,v,fl,sep)=>{const lon=Math.asin(i/13)-roll,z=((lon+Math.PI)%TAU+TAU)%TAU-Math.PI;if(Math.abs(z)>1.25)return;const e=q(Math.sin(z)*(R+.6),v),w=m[0].length;P(m.flatMap((r,j)=>[...r].flatMap((h,a)=>h==='.'?[]:[[Z(e[0]-(w-1)/2)+(fl?w-1-a:a),Z(e[1]-(m.length-1)/2)+j,h==='k'?C.ink:h==='w'?'#ffffff':h==='m'?'#8c1a2c':h==='t'?'#ff7a7a':h==='b'?C.silk[0]:h==='s'?C.silk[1]:'#ff6a4a']])),0)};
      F(EYE[eyes],-7,29.5);F(EYE[eyes],2.4,29.5,eyes==='mad'||eyes==='hurt');F(['ppp','ppp'],-9.8,24.5);F(['ppp','ppp'],6,24.5);F(MOUTH[mouth],-2.4,22);
      const B=brow>0?['bb...','bbbb.','..sbb']:brow<0?['...bb','.bbbb','bbs..']:['.bbb.','bbbbb','s...s'];F(B,-7.2,34.4+brow*-.6);F(B,2.6,34.4+brow*-.6,brow!==0);
      // a twisted cloth round the head, like every man at a festival
      const o=[];for(let i=-R*1.06;i<=R*1.06;i+=.6)for(let j=-2;j<=2;j+=.7){const r=rad(38.5)+1.2;if(Math.abs(i)>r)continue;const e=q(i,38.6+j-(i/r)**2*1.4),d=Math.floor((i+j*1.2+roll*9+60)/2.6)%2;o.push([Z(e[0]),Z(e[1]),d?C.cloth[i<r*.4?2:1]:i>r*.5?'#1c3486':C.cloth[0]])}P(o,1);const kz=Math.asin(.75)-roll,kk=((kz+Math.PI)%TAU+TAU)%TAU-Math.PI;if(Math.abs(kk)<1.7){const e=q(Math.sin(kk)*(R+1.4),39);S.limb(e,[e[0]+5,e[1]-4],2.4,3.4,C.cloth,1).limb(e,[e[0]+6,e[1]+2],2.4,3.4,C.cloth,1)}}
    // his leaves: a bath robe that he has let down. Or not
    {const leaf=(i0,ang,len,w,side)=>{const o=[],e0=q(i0,mx(9,2,husk)),a=(ang)*RAD;for(let k=0;k<=len;k+=.6){const u=k/len,bend=(1-husk)*side*u*u*1.25,aa=a+bend,x=e0[0]+Math.sin(a+bend*.5)*k,y=e0[1]-Math.cos(a+bend*.5)*k,ww=w*Math.sin(Math.PI*Math.min(1,.16+u*.84))**.7;for(let j=-ww;j<=ww;j+=.6){const l=-j/ww*(side<0?1:.8)*.7+.15;o.push([Z(x+Math.cos(aa)*j),Z(y+Math.sin(aa)*j),Math.abs(j)<.5?C.leaf[3]:C.leaf[Math.abs(j/ww)>.45&&Math.abs(j/ww)<.62?1:l>.35?3:l>-.1?2:1]])}}P(o,1)};
      const H1=husk;leaf(6+H1*.6,lean+mx(38,-1,H1),mx(20,L-2,H1),mx(4.4,6.4,H1),1);leaf(-6-H1*.6,lean+mx(-40,1,H1),mx(18,L-3,H1),mx(4.4,6.4,H1),-1);
      if(H1>.8){const e=q(0,L+2);S.part([[e[0],e[1]-2,C.silk[2]],[e[0]+1,e[1]-3,C.silk[3]],[e[0]-1,e[1]-3,C.silk[2]],[e[0]+2,e[1]-1,C.silk[1]]],1);if(H1<1.5&&eyes!=='joy'){const f=q(-1,29);S.part([[-4,-1],[-3,-1],[-2,-1],[1,-1],[2,-1],[3,-1],[-4,0],[-3,0],[-2,0],[1,0],[2,0],[3,0],[-4,1],[-3,1],[-2,1],[1,1],[2,1],[3,1]].map(([a,b])=>[f[0]+a,f[1]+b,(a===-4||a===1||a===-3||a===2)&&b>=0?C.ink:'#ffffff']),1)}}}
    // the stove in front of him: old clay, iron bands, a window for the coals
    {const o=[];for(let j=0;j<=18;j++){const w=22.6-j*.18-(j>15?(j-15)*.8:0),cy=RIM+j;for(let i=-w;i<=w;i+=.8){const c=Math.sqrt(Math.max(0,1-(i/w)**2)),y=cy+c*3.6-.6,l=-i/w*.7+.12-(j<2?-.5:0);let r=C.clay,m=l>.52?3:l>-.05?2:l>-.5?1:0;if(j<3){m=Math.min(3,m+(j<1?1:0));}if((j>=3&&j<=4)||(j>=14&&j<=15)){r=C.steel;m=l>.35?3:l>0?2:l>-.5?1:0}else if(fxRand(Z(i)*3+j*11,2)>.93)m=Math.max(0,m-1);
        const wn=Math.abs(i+4)<7.5&&j>6&&j<13;if(wn){const ed=Math.abs(i+4)>6.2||j===7||j===12;if(ed){r=C.clay;m=0}else{const n=Math.sin(i*1.1+t*.31)+Math.sin(j*1.9-t*.23+i);o.push([...at(i,y),n>.7?'#fff0a0':n>-.2?'#ffb030':n>-1?'#ff6420':'#a82818']);continue}}
        o.push([...at(i,y),r[m]])}}P(o.map(([a,b,c])=>[Z(a),Z(b),c]),1);
      for(const i of[-19,-9,3,14]){const c=Math.sqrt(1-(i/22.6)**2);S.part([[...at(i,RIM+3.4+c*3.6),C.steel[3]]],0)}}
    // his feet on the edge, as in a good bath
    if(feet&&husk<.6)for(const[f,far]of[[fr,1],[fl,0]]){const a=at(-3,-20),e=at(f[0],f[1]);S.limb([mx(a[0],e[0],.35),mx(a[1],e[1],.35)],e,4.6,4.2,C.leaf,1);S.blob([[e[0]-1,e[1]-2,3.2,4.2,C.corn]],1);S.part([[e[0]-3,e[1]-5,C.corn[3]],[e[0]-1,e[1]-6,C.corn[3]],[e[0]+1,e[1]-5,C.corn[2]]],0)}
    // a pot of soy sauce hangs on the side
    if(brush){const e=at(25,-16);S.blob([[e[0],e[1],4.4,4.6,C.soy]],1);S.part([-3,-2,-1,0,1,2,3].map(i=>[e[0]+i,e[1]-4,C.steel[i<0?3:2]]),1)}
    if(husk<.6){const arm=(s,h)=>{const a=q(s*(R-1),15),e=at(h[0],h[1]),m=[(a[0]+e[0])/2+s*3,(a[1]+e[1])/2+3];S.limb(a,m,4.8,4.4,C.leaf,1).limb(m,e,4.4,4,C.leaf,0);
        if(s<0&&brush){const g=ba*RAD,d=[Math.sin(g),-Math.cos(g)],n=[-d[1],d[0]];S.limb([e[0]-d[0]*5,e[1]-d[1]*5],[e[0]+d[0]*8,e[1]+d[1]*8],2.2,2.2,C.wood,1);const o=[];for(let k=8;k<16;k+=.6)for(let j=-3.4;j<=3.4;j+=.6)o.push([Z(e[0]+d[0]*k+n[0]*j),Z(e[1]+d[1]*k+n[1]*j),k<9.6?C.steel[2]:k>12.4?C.soy[j<0?2:1]:C.core[j<-1?3:j<1.6?2:1]]);S.part(o,1)}
        S.blob([[e[0],e[1],3.5,3.3,C.corn]],1)};arm(1,ar);arm(-1,al)}
    return S.done()}
  const B0={by:0,bt:0,lean:15,sink:0,L:44,Rr:12,roll:0,pop:0,red:0,husk:0,eyes:'joy',mouth:'smile',brow:0,al:[-15,-30],ar:[25,-31],brush:1,ba:-60,fl:[-18,-26],fr:[-11,-27],feet:1,fire:.4,t:0,wl:0,wr:0,big:0,cx:5,dx:0};
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)?b.map((v,i)=>mix(a[i],v,u)):b,SNAP='eyes mouth t brush feet'.split(' ');
  const track=(keys,t0=0)=>{const out=[];let last=B0,T=t0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,t:T,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;T++;out.push([o,1])}}return out};
  const LAND=22,ez=u=>u*u*(3-2*u),SIT={lean:3,brush:1},UPA={al:[-24,-50],ar:[27,-50],ba:-25};
  // the bath: he breathes, and his toes play
  const bath=k=>({lean:15+Math.sin(k*TAU/36)*1.2,fl:[-18,-26-Math.max(0,Math.sin(k*TAU/18))*2.2],fr:[-11,-27-Math.max(0,-Math.sin(k*TAU/18))*2.2]});
  // he paints himself: the brush goes up and down over his stomach
  const paint=k=>({lean:12,al:[-7+Math.sin(k*.9)*1.5,-29+Math.cos(k*.9)*4],ba:66+Math.sin(k*.9)*16,eyes:'down',mouth:'smile'});
  const trot=k=>({by:-Math.abs(Math.sin(k*.9))*4,wl:Math.max(0,Math.sin(k*.9))*4,wr:Math.max(0,-Math.sin(k*.9))*4,bt:Math.sin(k*.9)*4});
  const HIT={dx:6,bt:10,lean:28,eyes:'hurt',mouth:'yell',...UPA,fl:[-22,-34],fr:[-12,-36],brow:-1,pop:.12},NOB={brush:0,feet:0};
  const M=MONSTERS.popcorn={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:70,moves:{
    // somebody comes on a hot stove, in a green bath robe. The robe goes off. Aaah
    arrive:track([[(k,u)=>({...trot(k),...SIT,...NOB,husk:1,eyes:'open',dx:76*(1-u),fire:.2}),20],[{...SIT,...NOB,husk:1,L:41,eyes:'open',by:0},4,2],[{lean:3,...NOB,husk:1,L:38,Rr:13,sink:3,eyes:'open'},3,2],[{lean:0,feet:0,husk:0,L:47,sink:-3,eyes:'joy',mouth:'grin',...UPA,fire:.9},6,4,'back'],[{lean:7,sink:4,eyes:'hurt',mouth:'o',al:[-17,-40],ar:[26,-40],fire:.7,brow:-1},4,3],[{lean:19,sink:1,eyes:'shut',mouth:'aah',brow:-1,al:[-17,-28],ar:[27,-30]},10,6],[k=>({...bath(k),eyes:'joy',mouth:'grin'}),4,3]]),
    // a bath, a little soy sauce, and then the other side, or you burn. And something is not right on his forehead. Pop
    idle:track([[k=>({...bath(k),eyes:'shut',mouth:'smile'}),14,3],[k=>paint(k),15,4],[(k,u)=>({lean:12,roll:-TAU*ez(u),al:[-17,-33],eyes:'joy',mouth:'smile',by:-Math.sin(u*3.14)*1.5}),15,3],[k=>({...bath(k),eyes:'joy',mouth:'grin'}),6,3],[k=>({lean:10,eyes:'up',mouth:'o',brow:-1,pop:.02,Rr:12+(k%2)*.5}),6,3],[{lean:8,eyes:'wide',mouth:'o',brow:-1,al:[-19,-36],ar:[27,-38],pop:.05,L:45.5},6,2],[k=>({...bath(k),eyes:'joy',mouth:'grin',by:k%4<2?-1:0,pop:.03}),10,3]]),
    // he is getting hot. No: he is getting HOT. Everything he had flies at you, and he is a thin man for a while
    attack:track([[{lean:8,eyes:'mad',mouth:'teeth',brow:1,red:.3,fire:.8,al:[-19,-33]},4,3],[(k,u)=>({lean:3+(k%2)*2,sink:3+7*u,L:44-3*u,Rr:12+1.6*u,eyes:'mad',mouth:'teeth',brow:1.4,red:.3+.7*u,fire:.9+1.1*u,al:[-20,-30+(k%2)],ar:[25,-30-(k%2)],fl:[-15,-24],fr:[-8,-24],bt:(k%2)*2-1}),12],[{lean:-6,sink:-5,L:49,Rr:12.5,red:.8,eyes:'mad',mouth:'yell',brow:1,...UPA,fire:2.2,pop:.25,fl:[-25,-34],fr:[-16,-38],by:-3,bt:-4},2,1],[(k,u)=>({lean:-5+(k%2)*2,sink:-4,L:48,red:.7*(1-u),eyes:'mad',mouth:'yell',brow:1,...UPA,fire:2-u,pop:.25+.65*u,fl:[-25,-34],fr:[-16,-38],by:-(k%2)*2,bt:-3}),9],[{lean:4,eyes:'wide',mouth:'o',brow:-1,pop:.9,al:[-14,-36],ar:[24,-36],fire:.3},5,3],[{lean:6,eyes:'down',mouth:'wave',brow:-1,pop:.9,al:[-8,-32],ar:[14,-33],ba:-75,fire:.3},7,3],[(k,u)=>({lean:6+9*u,eyes:'shut',mouth:'wave',pop:.9-.87*u,Rr:12+Math.sin(u*3.14),al:[-15,-30]}),8,3]]),
    hurt:[[{...B0,...HIT},2],[{...B0,...HIT,dx:12,bt:15,lean:34,pop:.2,t:3},4],[{...B0,dx:3,bt:-4,lean:7,eyes:'wide',mouth:'o',brow:-1,pop:.12,t:7},3],[{...B0,dx:0,lean:13,eyes:'mad',mouth:'smile',pop:.05,t:10},2]],
    // too hot. It starts with one, and then they all go. What is left puts its bath robe on, and runs
    escape:track([[HIT,3,1],[{...HIT,dx:12,bt:15,lean:34,pop:.2},4,2],[k=>({dx:4,lean:4,eyes:'up',mouth:'o',brow:-1,pop:.2+(k>>1)*.04,red:.3,fire:1}),6,3],[(k,u)=>({dx:4+(k%2)*2,lean:(k%4<2?-6:8),sink:-2,eyes:'hurt',mouth:'yell',brow:-1,...(k%4<2?{al:[-24,-50],ar:[26,-36]}:{al:[-22,-36],ar:[27,-50]}),pop:.35+.65*u,red:.4,fire:1.4,by:-(k%2)*2,bt:(k%2)*4-2,fl:[-22,-32],fr:[-13,-34]}),13,2],[{dx:4,lean:3,eyes:'open',mouth:'smile',pop:1,fire:0},4,3],[{dx:4,lean:4,eyes:'down',mouth:'o',brow:-1,pop:1,fire:0,al:[-16,-36],ar:[25,-38]},6,3],[{dx:4,lean:2,eyes:'wide',mouth:'yell',brow:-1,pop:1,fire:0,al:[-5,-27],ar:[12,-27],brush:0},4,2],[{dx:4,...NOB,lean:3,husk:1,pop:1,sink:5,eyes:'open',fire:0,L:42},5,3,'back'],[(k,u)=>({...trot(k*1.25),dx:4+118*u**1.4,...NOB,lean:3-9*u,husk:1,pop:1,sink:5,eyes:'open',fire:0,L:42}),18]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T;
      // one popcorn: three or four white clouds round a yellow heart
      const pc=(X,Y,r,s)=>{const q=s*1.3;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){let b=9;for(let c=0;c<4;c++)b=Math.min(b,Math.hypot(i-Math.cos(q+c*1.57)*r*.5,j-Math.sin(q+c*1.57)*r*.5)-r*.62);if(b<0){const l=-i-j*1.3;p(X+i,Y+j,Math.hypot(i,j)<r*.32?'#f2b838':b>-.7&&l<0?'#c99a5c':l>r*.6?'#ffffff':l>-r*.7?'#fff6da':'#f0d8a0')}}};
      const pop=(X,Y,t)=>{if(t<0||t>3)return;for(let a=0;a<6;a++)for(let q=t*2;q<t*2+2;q++)p(X+Math.cos(a*1.05)*(3+q),Y+Math.sin(a*1.05)*(3+q),t<2?'#ffffff':'#ffd848')};
      const smoke=(X,Y,t,n)=>{for(let i=0;i<n;i++){const u=(t+i*7)%28;if(u>=22)continue;const r=1.4+u*.06;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(a*a+b*b<r*r&&(u<12||(a+b+t)%2))p(X+Math.sin(u*.32+i*2)*3+a,Y-u*1.5+b,a+b<-1?'#ffffff':u<9?'#fff0dc':u<16?'#d8cce0':'#8f8cb4')}};
      const tx=x+15;
      if(mv==='arrive'){for(let i=0;i<5;i++)puff(p,k-1-i*3.5|0,x+66-i*14,G,4,FX_C.snow,i);puff(p,k-20,x-14,G,5);puff(p,k-20,x+14,G,5,FX_C.snow,2);star(p,k-28,x+6,G-44,12,FX_C.gold);bits(p,k-28,x+5,G-44,18,[C.leaf[2],C.leaf[3],C.corn[2]],{sp:3.4,up:2,seed:4,life:15});if(k>34)smoke(tx,G-64,k,3)}
      if(mv==='idle'){const t=k%72;smoke(x-9,G-32,t,1);if(t>14&&t<44)smoke(x+4,G-46,t+3,3);if(t>=15&&t<29)for(let i=0;i<3;i++){const u=(t+i*3)%7;p(x-2-i*2+u*.3,G-36+u*1.4,C.soy[u<3?2:1])}
        const u=t-56;if(u>=0&&u<19){pop(tx-4,G-64,u);const X=tx-4-u*1.5,Y=G-66-u*3+u*u*.24;if(Y<G)pc(X,Y,3.2,Z(u/2))}}
      if(mv==='attack'){if(k>4&&k<17){smoke(x-14,G-30,k*2,2);smoke(x+24,G-34,k*2+5,2);for(let i=0;i<3;i++){const u=(k*2+i*5)%9;p(tx-15-u*1.2,G-56-i*4-u*.5,'#ffffff');p(tx+10+u*1.2,G-56-i*4-u*.5,'#ffffff')}}
        star(p,k-17,x+2,G-48,18,FX_C.gold);puff(p,k-17,x-14,G,6);puff(p,k-17,x+16,G,6,FX_C.snow,3);
        for(let i=0;i<34;i++){const d=17+(i*.27),u=k-d;if(u<0)continue;const T0=5.5+fxRand(i,3)*3,ex=hx+16+fxRand(i,7)*62,sx=x-4+fxRand(i,5)*10,sy=G-40-fxRand(i,6)*20,ey=G-1-fxRand(i,9)*(i%3?6:26),hh=26+fxRand(i,2)*26;let X,Y;
          if(u<=T0){const v=u/T0;X=mx(sx,ex,v);Y=mx(sy,ey,v)-hh*4*v*(1-v)}else{const w=u-T0,f=Math.min(1,w/5);X=ex+(fxRand(i,8)-.5)*16*f;Y=Math.min(G+1-(i%4)*2.2,ey-7*Math.sin(f*3.14)+w*2.2)}
          pop(sx,sy,Math.floor(u));if(u<24||(u<30&&(k+i)%2))pc(X,Y,3+fxRand(i,4)*1.2,u<T0?i+(u>>1):i)}
        for(let i=0;i<5;i++){const u=k-18-i*1.4;if(u>0&&u<16)pc(x+8+i*7+u*(.6+i*.5),G-56-u*4+u*u*.3,3.2,i+(u>>1))}
        star(p,k-LAND,hx+50,G-28,15,FX_C.gold);ring(p,k-LAND,hx+48,G-26,6,30,['#ffffff','#fff0c0','#ffd848','#ffffff'],1,6)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k,x-6,G-40,10,FX_C.gold);for(let i=0;i<6;i++){const u=k-i*.5;pop(tx-6+i*2,G-56+i*4,Math.floor(u));if(u>0&&u<16){const Y=G-52-u*(2.4+fxRand(i,3)*1.6)+u*u*.27;if(Y<G)pc(x+4+(fxRand(i,2)-.35)*u*5,Y,3,i+(u>>1))}}}
      if(mv==='escape'){for(let i=0;i<30;i++){const u=k-13-i*.45;if(u<0||u>20)continue;const sx=x+4+fxRand(i,5)*18,sy=G-30-fxRand(i,6)*32,Y=sy-u*(2.6+fxRand(i,3)*2.4)+u*u*.3;pop(sx,sy,Math.floor(u));pc(sx+(fxRand(i,2)-.5)*u*7,Math.min(G+2,Y),3+fxRand(i,4),u>14?i:i+(u>>1))}
        puff(p,k-43,x+8,G-30,6,C.leaf,3);for(let i=0;i<6;i++)puff(p,k-49-i*2,x-8+i*i*4+i*4,G,6,FX_C.snow,i)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
