'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Shaved-ice machine: a cast-iron hand-crank machine from an old summer stall. In winter nobody orders, so it has had time to become
// a lonely wanderer with syrup bottles on its belt, a spoon-straw in the corner of its mouth. It winds itself. It eats too fast, and pays for it.
{
  const C={iron:['#123067','#1f5ab8','#3c8fea','#aee2ff'],cold:['#4a66b0','#7fa8e6','#b8dcfb','#f2fcff'],gold:['#7e4a14','#cc8a24','#ffcb4c','#fff3b0'],ice:['#4a9ad8','#94d6f6','#d2f3ff','#ffffff'],snow:['#8f9fd6','#c6d6f4','#eef5ff','#ffffff'],glass:['#2f86b8','#6cc8e4','#b6f0f6','#ffffff'],red:['#861a34','#d8304c','#ff6a70','#ffc0b4'],lemon:['#a8641a','#f0b02a','#ffe25a','#fffbc0'],melon:['#12603c','#22a852','#6ee66a','#dcffb0'],hide:['#4a2418','#85452a','#bd7440','#e8ae70'],wood:['#5e2a20','#a4482e','#dc7a44','#ffbe7c'],white:['#a9b4dc','#dfe6f8','#ffffff','#ffffff'],ink:'#120e2c'};
  const W=160,H=170,CX=80,GR=158,Z=Math.round,TAU=Math.PI*2,RAD=Math.PI/180,SY=[C.red,C.lemon,C.melon];
  const mixC=(a,b,u)=>'#'+[1,3,5].map(i=>Z(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u).toString(16).padStart(2,'0')).join(''),ICY=[0,.25,.5,.75,1].map(u=>C.iron.map((c,i)=>mixC(c,C.cold[i],u)));
  const EYES={cool:['kkkkkkk..kkkkkkk','.kwkkwk...wkkwk.','..wkkwk...wkkw..','................'],open:['kkkkkk....kkkkkk','kwwwwk....kwwwwk','kkkwwk....kkkwwk','kkkwwk....kkkwwk','.kkkk......kkkk.'],down:['kkkkkk....kkkkkk','kwwwwk....kwwwwk','kwwwwk....kwwwwk','kkkwwk....kkkwwk','.kkkk......kkkk.'],shut:['................','................','kkkkkk....kkkkkk','.kkkk......kkkk.'],pain:['kk..........kk..','..kkk....kkk....','....kk..kk......','..kkk....kkk....','kk..........kk..'],happy:['................','..kk........kk..','.k..k......k..k.','k....k....k....k'],fierce:['kkk..........kkk','kkkkkk....kkkkkk','.wkkwk....kwkkw.','..wkkw....wkkw..'],wide:['.kkkk......kkkk.','kwwwwk....kwwwwk','kwkwwk....kwkwwk','kwwwwk....kwwwwk','.kkkk......kkkk.']};
  const KANJI=['.x..x....','..x.x...x','....x..x.','xxx.xxx..','..x.xx...','..x.x.x..','.x..x..x.','x...x...x','...xx....'];
  const FLAG=(S,x,y,sw,a,mir)=>{const top=[x+Math.sin(a*RAD)*27,y-Math.cos(a*RAD)*27];S.limb([x,y],top,1.9,1.9,C.wood,1).blob([[top[0],top[1]-1,1.8,1.8,C.gold]],1);const o=[];
    for(let i=0;i<16;i++){const w=Math.sin(i*.42-sw)*i*.13,X=top[0]+1+i;for(let j=0;j<20;j++){const g=KANJI[j-4]&&KANJI[j-4][mir?12-i:i-4]==='x',wave=j>15+Math.sin(i*1.15)*1.2;o.push([X,top[1]+1+j+w,g?C.red[1]:wave?(j>17?'#2f6fd8':'#6fb4f4'):Math.cos(i*.42-sw)>.55?'#d4def6':'#ffffff'])}}S.part(o,1)};
  const ik=(a,b,l,s)=>{const D=Math.hypot(b[0]-a[0],b[1]-a[1])||.01,z=Math.max(1,D/(2*l)),d=Math.min(D,2*l-.05),t=Math.atan2(b[1]-a[1],b[0]-a[0]),q=Math.acos(d/(2*l));return[[a[0]+Math.cos(t+s*q)*l*z,a[1]+Math.sin(t+s*q)*l*z],b]};
  // one sheet on another, turned about a spot
  const put=(T,o,a,ox,oy,x,y,sep=1)=>{const r=a*RAD,c=Math.cos(r),d=Math.sin(r),out=[];for(let j=-84;j<=22;j++)for(let i=-48;i<=60;i++){const q=o.g[Z(oy-i*d+j*c)]?.[Z(ox+i*c+j*d)];if(q)out.push([Z(x)+i,Z(y)+j,q])}return T.part(out,sep)};
  // a syrup bottle: round shoulders, a paper label, a thin spout. (x,y) is where it is held, a turns it
  function bottle(T,x,y,r,a=0){const B=pxSheet(40,40),o=[];for(let j=-9;j<=6;j++){const h=j<-6?1:j<-4?2:3.4;for(let i=-Math.floor(h);i<=h;i++)o.push([20+i,20+j,j<-6?C.white[i<0?3:0]:j<-4?C.gold[i<0?3:1]:j>0&&j<4?(i===-1&&j===2||i===1&&j===2?r[1]:'#fff6e4'):r[i<-2?3:i<1?2:i<3?1:0]])}B.part(o,0);put(T,B,a,20,20,x,y)}
  // the great wheel. Everything about him turns on it
  function wheel(T,x,y,a,r=14,sq=1){const o=[];for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i/sq,j);if(d>r+.3)continue;const l=(-i*.55-j*.75)/r,g=(Math.atan2(j,i/sq)-a)/TAU*5,f=Math.abs(((g%1)+1)%1-.5),bend=d*.012;
      if(d>r-3.4)o.push([x+i,y+j,d>r-1?C.iron[l>.35?2:l>-.3?1:0]:C.iron[l>.5?3:l>0?2:l>-.5?1:0]]);else if(d<3.2)o.push([x+i,y+j,C.gold[l*4>.5?3:l*4>-.4?2:1]]);else if(Math.abs(((g+bend*2)%1+1)%1-.5)<1.5/d*.6)o.push([x+i,y+j,C.iron[l>.1?2:1]])}
    return T.part(o,1)}
  const grip=(x,y,a,r=10.5,sq=1)=>[x+Math.cos(a)*r*sq,y+Math.sin(a)*r];
  const glass=(S,x,by,heap,syr,sq=0)=>{ // the bowl, its fluted sides and what is in it
    const o=[];for(let i=-17;i<=17;i++){const e=1-(i/17.6)**2,h=heap*Math.pow(e,.72)*(1+Math.sin(i*.9)*.05);for(let j=0;j<=h;j++){const l=-i/17*.6+j/heap*1.1-.2+((i*7+j*5+90)%11<2?-.45:0),t=l>.62?3:l>.1?2:l>-.35?1:0;const s=syr&&j>h-1.6-syr[1]*(3+2.4*fxRand(i>>1,4));o.push([x+i,by-14-j,s?syr[0][Math.min(3,t+(j>h-1.4?1:0))]:C.snow[t]])}}S.part(o,1);
    const g=[];for(let j=0;j<=13;j++){const hw=j<8?17.5-j*.55-(j>4?(j-4)*1.6:0):j<11?2.2:3+(j-10)*2.6;for(let i=-Math.floor(hw);i<=hw;i++){const u=i/hw,rib=j>1&&j<8&&(Z(u*5+20)%2===0);let c=C.glass[u<-.72?3:u<-.1?2:u<.6?1:0];if(rib)c=C.glass[u<-.3?3:2];if(j<2)c=(Z((i+40)/4)%2?C.glass[3]:C.glass[2]);g.push([x+i,by-13+j+(j===0&&(i+40)%4<1?1:0),c])}}S.part(g,1)};
  function draw(p){
    const{x=0,y=0,lean=0,ice=9,wa=.6,eyes='cool',heap=12,syr=1,hand=[-23,-26],hold=null,ha=0,ls=1,straw=[-14,168],lift=0,chill=0,sway=0,flag=8,bot=[1,1],sh=0,hat=0,rh=null,rs=-1,bowl=1,body=1,uni=0,strawOn=1,cap=0,flip=0}=p,S=pxSheet(W,H),B=pxSheet(W,H),X=CX+x,G=GR-y,R=ICY[Z(chill*4)];
    if(bowl)glass(S,X,GR,heap,syr?[C.red,syr]:null);if(!body)return S.done();
    const T=uni?-36:-27,hy=T-6-(uni?-1:ice)-lift,at=(a,b)=>[X+a,G+b]; // the table, and the bottom of the head
    const arm=(a,h,s,r)=>{const[e]=ik(a,h,r,s);B.limb(a,e,6,5.2,R,1).limb(e,h,5.2,4.4,R,0).blob([[e[0],e[1],2.6,2.6,C.gold]],1)};
    FLAG(B,X+13+sh,G+hy-6,sway,flag,flip);
    const wx=uni?X:X+22,wy=uni?G-14:G-36;
    if(uni){ // he sits on his own wheel, and his two posts are legs now
      const foot=a=>[X+Math.cos(a)*6.5,G-14+Math.sin(a)*6.5],leg=(q,dx)=>{const[e]=ik(at(dx,T+3),q,8.6,1);B.limb(at(dx,T+3),e,5,4.4,R,1).limb(e,q,4.4,4,R,0).blob([[q[0]-1,q[1]+1,3.6,2.2,C.gold]],1)};
      leg(foot(wa+Math.PI),5);wheel(B,wx,wy,wa);B.limb(at(0,T),[wx,wy],4,4,R,1).blob([[wx,wy,2.6,2.6,C.gold]],1);leg(foot(wa),-5);
    }else{
      pxPoly(B,[at(10,-50),at(18,-46),at(19,T),at(11,T)],a=>R[a<X+12?3:a<X+15?2:1],1);
      for(const s of[-13,12])B.limb(at(s,T+2),at(s,-13),4.6,4,R,1).blob([[X+s+.5,G-13,3.4,2.2,C.gold]],1);
      // the block of ice: clear, square, with a bright edge and a crack or two
      const o=[];for(let j=0;j<ice+2;j++)for(let i=-10;i<=9;i++){const c=(i+j*2+60)%17;o.push([X+i,G+T-5-j,i<-7||j>ice-1?C.ice[3]:i>6?C.ice[0]:c<2?C.ice[3]:c===7||i>2?C.ice[1]:C.ice[2]])}B.part(o,1);
    }
    if(lift>2)for(let j=0;j<=lift+1;j++)B.part([[X-2,G+hy+j,C.white[(j>>1)%2?0:1]],[X-1,G+hy+j,C.white[3]],[X,G+hy+j,C.white[2]],[X+1,G+hy+j,C.white[(j>>1)%2?1:0]]],0); // the screw that holds the ice down
    // the table, with the belt round it, and a buckle he polishes
    B.blob([[X,G+T-3.4,18.4,2.8,R]],1);pxPoly(B,[at(-19,T-3),at(19,T-3),at(18,T+3),at(-18,T+3)],(a,b)=>C.hide[b<G+T-1.6?3:a<X-8?2:a<X+9?1:0],1);for(const i of[-6,6])B.part([[X+i,G+T,C.gold[2]]]);B.blob([[X,G+T,3.6,3,C.gold]],1).part([[X,G+T,C.gold[0]],[X-1,G+T,C.gold[0]]]);
    // the head: a riveted iron drum
    const hx=X-1+sh,Y=G+hy;
    pxPoly(B,[[hx-15,Y-14],[hx+15,Y-14],[hx+16,Y-4],[hx+14,Y],[hx-14,Y],[hx-16,Y-4]],(a,b)=>{const u=(a-hx)/16,l=-u*.75-(b-Y+9)*.05;return R[l>.42?3:l>-.12?2:l>-.6?1:0]},1);
    pxPoly(B,[[hx-13,Y-1],[hx+13,Y-1],[hx+12,Y+2],[hx-12,Y+2]],a=>C.gold[a<hx-7?3:a<hx+4?2:1],1);
    for(const[a,b]of[[12,-12],[13,-5]])B.part([[hx+a,Y+b,C.gold[3]],[hx+a+1,Y+b,C.gold[1]],[hx+a,Y+b+1,C.gold[1]]]);
    // an iron lid with a brim, and it knows what it looks like
    const b0=Y-14-hat;B.blob([[hx,b0-5,11.4,7,R]],1,(a,b,t)=>Math.abs(a-hx+1)<1.6&&b<b0-9?R[Math.max(0,t-1)]:null);pxPoly(B,[[hx-12,b0-5],[hx+12,b0-5],[hx+12,b0-1],[hx-12,b0-1]],a=>C.red[a<hx-6?3:a<hx+4?2:1],0);
    {const q=[];for(let i=-20;i<=20;i++){const c=-Math.pow(Math.abs(i)/20,2.6)*4.4;for(let j=-1;j<=1;j++)q.push([hx+i,b0+c+j+.4,R[j<0?3:i<-2?2:j?0:1]])}B.part(q,1)}
    if(cap){const g=pxSheet(48,48);glass(g,24,34,0,null);const o=[];g.g.forEach((r,j)=>r.forEach((c,i)=>{if(c)o.push([hx-24+i,b0-9-(j-20),c])}));B.part(o,1)} // the bowl, upside down
    B.map(EYES[eyes],{k:C.ink,w:'#ffffff'},Z(hx-13),Z(Y-12));
    // a moustache of frost, with icicles
    const my=Y-4;B.blob([[hx-9,my,6.6,2.9,C.snow],[hx+2,my,6.6,2.9,C.snow]],1);for(const[a,l]of[[-15,6],[-12,8],[-8,4],[1,4],[5,8],[8,6]])B.shard(hx+a,my,l,3.4,92,C.snow,0);
    if(strawOn){const s0=[hx-9,my+2],n=straw[0],q=straw[1]*RAD,o=[];for(let i=0;i<=-n;i+=.5)for(let j=0;j<2;j++)o.push([s0[0]+Math.cos(q)*i,s0[1]+Math.sin(q)*i+j,Math.floor(i/2.4)%2?C.red[j?1:2]:'#ffffff']);B.part(o,1).blob([[s0[0]-Math.cos(q)*n,s0[1]-Math.sin(q)*n,2.6,1.7,C.red]],1)}
    // the wheel in front of the pillar, his right hand on its handle
    if(!uni)wheel(B,wx,wy,wa);const g=rh?at(rh[0],rh[1]):grip(wx,wy,wa),sr=at(12+sh*.5,hy-1);
    if(!uni){const q=grip(wx,wy,wa);B.limb(q,[q[0]+1,q[1]+3],4,4,C.wood,1)}
    arm(sr,g,rs,8.5);B.blob([[g[0],g[1],3.5,3.3,C.white]],1);
    // syrup in its holsters; one of them may be out
    [[-14,2],[13,0]].forEach(([a,c],i)=>{if(bot[i])bottle(B,X+a,G+T-3,SY[c],0);pxPoly(B,[at(a-4,T-1),at(a+4,T-1),at(a+3,T+9),at(a-3,T+9)],(q,w)=>w>G+T+7?C.gold[2]:C.hide[q<X+a-2?3:q<X+a+2?2:1],1)});
    const h=at(hand[0],hand[1]),sl=at(-14+sh*.5,hy-1);if(hold>0)bottle(B,h[0]+Math.sin(ha*RAD)*4,h[1]-Math.cos(ha*RAD)*4,SY[hold],ha);
    arm(sl,h,ls,9);B.blob([[h[0],h[1],3.7,3.4,C.white]],1);
    if(hold===-1){const o=[];for(let i=0;i<14;i++)for(let j=0;j<2;j++)o.push([h[0]+2+i*.5+j,h[1]+3-i,(i>>1)%2?C.red[j?1:2]:'#ffffff']);B.part(o,1).blob([[h[0]-2,h[1]+4,2.8,1.9,C.red],[h[0]-2,h[1]+2.6,2.4,1.4,C.snow,2]],1)} // the spoon end of the straw, with a mouthful on it
    if(lean)put(S,B,lean,X,G-14,X,G-14);else{const o=[];for(let b=0;b<H;b++)for(let a=0;a<W;a++)if(B.g[b][a])o.push([a,b,B.g[b][a]]);S.part(o,1)};return S.done()}
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,x:0,y:0,lean:0,ice:9,wa:.6,eyes:'cool',heap:12,syr:1,hand:[-23,-26],hold:null,ha:0,ls:1,straw:[-14,168],lift:0,chill:0,sway:0,flag:8,bot:[1,1],sh:0,hat:0,rh:null,rs:-1,bowl:1,body:1,uni:0,strawOn:1,cap:0,flip:0},SNAP='eyes hold ls bot rh rs bowl body uni strawOn cap flip'.split(' ');
  // [pose or (tick,part)=>pose, ticks, ticks to get there, how]
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const HEAD={rh:[17,-54],rs:1,hand:[-19,-54],ls:-1},BITE=k=>k%4<2?{hand:[-13,-18],eyes:'down',lean:-1}:{hand:[-13,-41],eyes:'happy',lean:0};
  const HIT={eyes:'wide',lean:13,lift:8,hat:6,hand:[-26,-55],ls:-1,rh:[26,-58],rs:1,straw:[-14,205],flag:26,wa:-.8,heap:9};
  const crank=k=>.6-(k*.12+k*k*.055),AIM={hand:[-29,-43],hold:2,ha:-88,bot:[0,1]},SP=20,LAND=24;
  const M=MONSTERS.kakigori={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:62,moves:{
    // an empty glass comes sliding along the snow, as along a bar, and stops on the spot. He drops into it, winding himself down like a helicopter
    arrive:track([[(k,u)=>({body:0,heap:0,syr:0,dx:96*(1-u)**2.2}),13],[{body:0,heap:0,syr:0},5],[(k,u)=>({y:76-76*u**1.4,heap:0,syr:0,wa:k*1.1,sway:k*1.6,flag:-14,eyes:'fierce',hand:[-28,-50],ls:-1,hat:5,lift:2}),8],
      [{heap:5,syr:0,ice:6,lift:-2,hand:[-29,-22],eyes:'shut',flag:20,hat:5,lean:2},2,1],[{heap:9,syr:0,ice:11,lift:3,hand:[-27,-30],eyes:'shut',flag:-4,hat:0},2,1],[{heap:12,syr:0,eyes:'shut',hand:[-19,-54],ls:-1,wa:1.2},5,2],[{syr:0,eyes:'open',hand:[-19,-56],ls:-1,hat:3,lean:2,wa:.6},4,2],[{eyes:'cool',hand:[-20,-54],ls:-1,lean:-2},4,1],[{},5,4]]),
    // a cool man does not eat his own ice. One spoon. Two. Three. And then his head
    idle:track([[(k,u)=>({wa:.6-u*TAU,sway:k*.35,heap:12+u,ice:9-u,straw:[-14,168-(k%6<3?0:7)]}),14],[{wa:.6,eyes:'open',heap:13,ice:8,sway:5,straw:[-14,182]},5,2],[{eyes:'down',heap:13,ice:8,sway:6.4,strawOn:0,hold:-1,hand:[-24,-34]},4,3],
      [k=>({...BITE(k),heap:13-k*.12,ice:8,sway:7+k*.3,strawOn:0,hold:-1}),12,2],[{eyes:'wide',heap:11.6,ice:8,sway:10.6,strawOn:0,hold:-1,hand:[-19,-40],sh:0,lift:1.6},6,1],[k=>({...HEAD,chill:Math.min(1,(k+1)/4),eyes:'pain',sh:k%2?1:-1,lift:k%4<2?1:0,heap:11.6,ice:8,sway:11+k*.35,flag:8+(k%2?3:-3),strawOn:0}),15,2],
      [{eyes:'shut',hand:[-22,-20],heap:12,ice:9,lean:-3,sway:17,strawOn:0,rh:[24,-24],lift:-1},6,4],[{eyes:'open',sway:18.4,hand:[-20,-54],ls:-1,hat:1,lean:-1},5,5],[{eyes:'cool',sway:18.85,hand:[-20,-53],ls:-1,lean:0},5,1],[{sway:18.85},4,4]]),
    // he winds until the air is white. Then, quicker than you can see, the green one
    attack:track([[{eyes:'fierce',lean:7,hand:[-28,-22],wa:.6},4,2],[k=>({eyes:k<10?'fierce':'shut',lean:-4+(k%2),sh:k%2?1:-1,ice:9-k*.5,heap:12+k*.2,hand:[-25-(k%2),-34],wa:crank(k),sway:k*1.5,flag:18+k,hat:k%2,straw:[-14,150]}),13,2],[{...AIM,hand:[-19,-30],ha:-20,ice:3,heap:14.6,eyes:'cool',lean:3,flag:22},2,1],[{...AIM,ice:3,heap:14.6,eyes:'cool',lean:-5,flag:-6},1],[k=>({...AIM,hand:[-30+k*.5,-43-k*.3],ha:-88+k*2,ice:3,heap:14.6,eyes:'cool',lean:-5+k*.4,sway:k*.5,flag:4}),9,1],
      [{hand:[-14,-32],hold:2,ha:-40,bot:[0,1],eyes:'shut',ice:5,heap:14,strawOn:0},6,2],[{hand:[-19,-34],hold:2,ha:25,bot:[0,1],ice:7,heap:13,eyes:'cool'},3,2],[{hand:[-16,-30],ice:8,heap:13,eyes:'cool'},2,2],[{},4,3]]),
    hurt:track([[HIT,2,1],[{...HIT,dx:3,lean:9,lift:4,hat:9,eyes:'pain',flag:-10,wa:-1.6},4,1],[{lean:-3,lift:-1,eyes:'open',hand:[-26,-30],flag:14,dx:2},3,2],[{eyes:'cool',dx:1},2,2]]).map(([q,n],i)=>[{...q,dx:[6,6,9,9,8,8,5,4,3,1,1][i]},n]),
    // the ice is finished. The bowl on his head, the wheel under him, and off into the sunset, if there were one
    escape:track([[{...HIT,dx:6},3,1],[{...HIT,dx:9,ice:7,lift:16,hat:11,eyes:'wide',lean:5},3,2],[{dx:9,ice:0,lift:0,eyes:'pain',flag:22,hand:[-28,-20]},3,2,'in'],[{dx:9,ice:0,eyes:'open',hand:[-24,-22]},5,2],[{dx:9,ice:0,eyes:'down',lean:-7,hand:[-22,-18],sh:-1},7,3],[{dx:9,ice:0,eyes:'shut',hat:7,hand:[-18,-54],ls:-1,lean:-6,strawOn:1},7,3],
      [{dx:9,ice:0,eyes:'fierce',hand:[-22,-20],lean:3,lift:-1,flag:14},3,2],[{dx:12,y:15,uni:1,flip:1,bowl:0,cap:1,eyes:'wide',hand:[-26,-62],ls:-1,rh:[26,-58],rs:1,wa:1},3,1],[k=>({dx:13+k,uni:1,flip:1,bowl:0,cap:1,eyes:'wide',hand:[-27,-50+(k%4<2?7:-7)],rh:[27,-50+(k%4<2?-7:7)],rs:1,ls:-1,lean:k%4<2?7:-7,wa:1-k*.3,y:0}),8,1],
      [(k,u)=>({dx:21+112*u**1.7,uni:1,flip:1,bowl:0,cap:1,eyes:'cool',lean:-9,hand:[-21,-34],rh:[21,-46],wa:-1.4-7*u**1.7,sway:k*1.3,flag:22,hat:0,y:k%6<2?1:0}),19,2]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,Y=C.snow,ME=C.melon;
      // shavings: thin curled flakes, not dots
      const shave=(X,Y0,i,t)=>{const c=i%4?'#ffffff':'#bfe6ff',a=t*.7+i;p(X,Y0,c);p(X+(Math.cos(a)>0?1:-1),Y0,c);if(i%3===0)p(X+(Math.cos(a)>0?2:-2),Y0+(Math.sin(a)>0?1:-1),c)};
      const fall=(X,h,n)=>{for(let i=0;i<n;i++){const u=((k*.16+i*.37)%1);shave(X-9+fxRand(i,3)*18,G-29+u*h,i,k>>1)}};
      // a mountain of it, with syrup coming down
      const mount=(X,w,h,syr,holes)=>{for(let i=-w;i<=w;i++){const e=h*(1-(i/w)**2)**.7*(1+Math.sin(i*.8)*.06),drip=syr*h*(.34+.3*fxRand((i+90)>>2,6))*(1-Math.abs(i)/w*.5);for(let j=-1;j<e;j++){if(holes>0&&fxRand(i+50,j)<holes)continue;const l=-i/w*.7+j/h*.9-.1+(fxRand(i+70,j)>.8?-.4:0),t=l>.5?3:l>.05?2:l>-.4?1:0;p(X+i,G+1-j,syr&&e-j<drip?ME[e-j<1.5?3:t]:Y[t])}}};
      if(mv==='arrive'){if(k<16)for(let i=0;i<4;i++)puff(p,(k+i)%5,x+96*(1-Math.min(1,k/13))**2.2+10+i*6,G,3,FX_C.snow,i+k);glint(p,k-13,x-15,G-13,4,FX_C.ice);if(k>=17&&k<26)for(let i=0;i<10;i++){const a=i*.63+k,r=30-(i%3)*8;p(x+22+Math.cos(a)*r,G-60+(k-18)*5+Math.sin(a)*r*.4,'#ffffff')}
        puff(p,k-26,x-14,G-12,9);puff(p,k-26,x+14,G-12,9,FX_C.snow,3);bits(p,k-26,x,G-20,28,FX_C.snow,{sp:3.4,up:2.4,seed:4});ring(p,k-26,x,G+1,12,44,FX_C.snow,.25,8);if(k>25&&k<38)fall(x,12,7);bits(p,k-38,x,G-24,8,C.red,{sp:1.4,up:.6,seed:7,life:7});glint(p,k-43,x-16,G-51,4)}
      if(mv==='idle'){const t=k%M.moves.idle.length;if(t<15)fall(x,12,6);if(t>=41&&t<56){for(const s of[-1,1])for(let q=0;q<3;q++){const f=(t+q*2)%5;for(let i=0;i<5;i++)p(x-1+s*(24+q*4+f)+(i%2?s:0),G-67+q*9+i-3,i%2?'#ffffff':'#8fd8ff')}}
        if(t===35||t===36)star(p,t-35,x-1,G-69,7,FX_C.ice);if(t>=56&&t<66)puff(p,t-56,x-24,G-40,5,FX_C.ice,3);glint(p,t-70,x-17,G-54,3)}
      if(mv==='attack'){const g=k-5; // the blizzard comes out from under him, and goes round and over
        if(g>=0&&g<26)for(let i=0;i<190;i++){const s=fxRand(i,1)*13,u=(g-s)/9;if(u<0||u>1)continue;const w=fxRand(i,2),X=x-16-u*(x-16-hx-22-w*34),Q=G-24-Math.sin(u*Math.PI)*(12+w*34)-w*16*u+Math.sin(u*8+i)*3;shave(X,Q,i,g);if(i%3)p(X+1,Q+1,i%2?'#ffffff':'#d2eaff');if(i%2)shave(X+5,Q+(i%5)-2,i+1,g)}
        if(g>=1&&g<15)for(let i=0;i<6;i++){const q=G-22-i*9+((g*7)%5);for(let j=0;j<16;j+=1)p(x-24-((g*23+i*17)%70)-j,q+Math.sin(j*.3+i),j%7<5?'#ffffff':'#bfe6ff')}
        const m=k-13;if(m>=0&&m<30){const h=m<9?6+m*2.6:m<17?29:Math.max(3,29-(m-17)*2.6),sy=k<LAND?0:Math.min(1,(k-LAND+1)/4);mount(hx+42,26+Math.max(0,m-17)*.6,h,sy,m>19?(m-19)/11:0)}
        const s=k-SP; // melon, extra melon
        if(s>=0&&s<9){const x0=x-46,y0=G-45,a=Math.min(1,(s+1)/4),b=Math.max(0,(s-4)/5);for(let u=b;u<=a;u+=.008){const X=x0+(hx+44-x0)*u,Q=y0-Math.sin(u*Math.PI)*13+(G-31-y0)*u,r=2.3-Math.abs(u-.5)+Math.sin(u*24-s*2)*.8;for(let j=-r;j<=r;j++)p(X,Q+j,ME[j<-r*.4?3:j<r*.4?2:1])}}
        star(p,k-LAND,hx+44,G-32,13,ME);bits(p,k-LAND,hx+44,G-32,30,ME,{sp:3.6,up:2,seed:5});puff(p,k-LAND,hx+26,G-8,9);puff(p,k-LAND,hx+58,G-8,9,FX_C.snow,3);puff(p,k-4,x,G-8,7);
        if(k>=30&&k<39)puff(p,k-30,x-20,G-47,4,FX_C.ice,2)}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x,G-44,16,FX_C.ice,{sp:3.2,seed:2});bits(p,k,x-6,G-20,14,FX_C.snow,{sp:2.6,seed:6});puff(p,k-1,x+4,G,7)}
      if(mv==='escape'){bits(p,k,x,G-44,16,FX_C.ice,{sp:3.2,seed:2});bits(p,k-3,x+9,G-52,26,FX_C.ice,{sp:3.6,up:3,seed:9});star(p,k-3,x+9,G-46,12,FX_C.ice);puff(p,k-8,x+9,G-14,8);
        const s=k-17;if(s>=0&&s<9){p(x-6,G-52+s*3,'#ffffff');p(x-6,G-51+s*3,'#8fd8ff');p(x-7,G-51+s*3,'#8fd8ff')} // it was only something in his eye
        puff(p,k-31,x+6,G,9);puff(p,k-31,x+20,G,8,FX_C.snow,3);puff(p,k-34,x+12,G,9,FX_C.snow,5);for(let i=0;i<8;i++)puff(p,k-42-i*2,x+14+i*i*2,G,5,FX_C.snow,i);
        if(k>=42)for(let X=x+20;X<x+Math.min(110,(k-41)*7);X++)if(fxRand(X,3)>(k-52)/14)p(X,G+2,X%3?'#a9b4dc':'#ffffff')}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[3][0],dx:4},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
