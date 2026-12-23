'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Jumpy toaster: a good dog. It has guarded this kitchen for thirty years, and everything in it makes it jump: a spoon, a crumb, its own tail.
// When it jumps, so does the toast. It has never been taken for a walk, because nobody knew it wanted one.
{
  const C={sky:['#6f86ac','#a3bad6','#d2e2f0','#f4fbff'],dark:['#2a2c4c','#434a72'],warm:['#8a6a72','#c79a7c','#edcda2','#ffeccb'],coal:['#17152a','#2b2944','#4b4a6e','#8d90b8'],red:['#741a34','#b82c3c','#e8504a','#ff9c84'],gold:['#8a5a1c','#dca03a','#ffd873','#fff6c8'],
    crust:['#5e2e18','#9a5626','#cf8838','#f2b964'],crumb:['#d09a52','#edc47e','#fde0a6','#fff3cf'],butter:['#d8a63a','#f8d860','#fff0a0','#fffbe0'],cord:['#3a2430','#7a3a3c','#b8574a','#e89a78'],plug:['#8f86a4','#d4cddc','#f6f1ee','#ffffff'],ink:'#1c1430',tong:['#a8304c','#e8627c','#ff98a4','#ffd0cc']};
  const W=161,H=124,CX=80,GR=108;
  const Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,_h={},hex=(a,b,u)=>{const k=a+b+Z(u*32);return _h[k]||(_h[k]='#'+[1,3,5].map(i=>Z(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),Z(u*32)/32)).toString(16).padStart(2,'0')).join(''))},ramp=(a,b,u)=>a.map((c,i)=>hex(c,b[i],u));
  // a soft tube along a line of [x,y,r], lit from the upper left; paint(q,v,tone,x,y) may colour it: q runs along it, v across it (0 = leave a hole)
  function tube(S,P,r,sep,paint){const n=P.length,near=new Map();for(let j=0;j<n-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br),ll=Math.sqrt(l2);
      for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,R=ar+(br-ar)*t,d=(ex*ex+ey*ey)/(R*R);if(d>1)continue;const k=y*W+x,o=near.get(k);if(o&&o[0]<=d)continue;near.set(k,[d,-.45*ex/R-.68*ey/R+.58*Math.sqrt(1-d),(j+t)/(n-1),(ex*-dy+ey*dx)/ll/R,x,y])}}
    const o=[];for(const[,l,q,v,x,y]of near.values()){const t=l>.8?3:l>.32?2:l>-.12?1:0,c=paint&&paint(q,v,t,x,y,l);if(c!==0)o.push([x,y,c||r[t]])}return S.part(o,sep)}
  // one sheet on another, turned about a spot
  const put=(T,o,a,ox,oy,x=ox,y=oy,sep=1,k=1)=>{const c=Math.cos(a*D)/k,d=Math.sin(a*D)/k,out=[];for(let j=1;j<T.H-1;j++)for(let i=1;i<T.W-1;i++){const u=i-x,v=j-y,q=o.g[Z(oy-u*d+v*c)]?.[Z(ox+u*c+v*d)];if(q)out.push([i,j,q])}return T.part(out,sep)};
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  // [pose or (tick,part)=>pose, ticks, ticks to get there, how]
  const tracks=(B0,SNAP)=>keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // a slice of toast: v runs from its round top down. butter = the other side
  const toast=(u,v,b)=>{const w=v<6?7.2+Math.sin(Math.min(1,v/5)*2.2)*1.3-(v<1.2?3:v<2.2?1.2:0):v<8?6.9:7.2;if(Math.abs(u)>w||v<0||v>17)return 0;const e=Math.min(w-Math.abs(u),v+.6,17.6-v);if(v<1&&Math.abs(u)<1.4)return 0;if(e<1.1)return C.crust[u<0&&v<9?2:1];if(e<2.1)return C.crust[3];
    if(b)return u*u+(v-9)*(v-9)<34?C.butter[u+v<6?3:u+v<11?2:1]:C.crumb[2];const n=fxRand(Z(u+20)*7+Z(v)*31,3);return n>.86?C.crumb[0]:n>.7?C.crumb[1]:u+v*.6<3?C.crumb[3]:C.crumb[2]};
  const chrome=(u,v,h,x)=>{ // what a shiny thing shows: the window above, a dark edge in the middle, the counter below
    if(u<1)return C.sky[0];if(u<3)return C.sky[3];const g=(x+v*.8+400)%26,wv=Math.sin(x*.16)*1.1;if(h)return v<1?C.sky[3]:g<3?C.sky[3]:v<11+wv?C.sky[2]:v<15+wv?C.sky[1]:C.sky[2];
    return v<4+wv?C.sky[1]:v<5.5+wv?C.dark[1]:v<7+wv?C.dark[0]:v<8.4+wv?C.warm[0]:v<10+wv?C.warm[1]:g<4?C.warm[3]:C.warm[2]};
  function eye(T,x,y,kind,lx,ly,s){
    if(kind==='shut'||kind==='happy'||kind==='hurt'){const m={shut:['......','k....k','.kkkk.'],happy:['.kkkk.','k....k','k....k'],hurt:s<0?['kk....','..kk..','....kk','..kk..','kk....']:['....kk','..kk..','kk....','..kk..','....kk']}[kind];return T.map(m,{k:C.ink},Z(x-3),Z(y-2))}
    const big=kind==='big',rx=big?4.9:4.1,ry=big?5.8:4.9,o=[],q=[];for(let j=-7;j<=7;j++)for(let i=-6;i<=6;i++){const d=(i/rx)**2+(j/ry)**2;if(d<=1)o.push([x+i,y+j,j<-ry*.5?'#d5dcec':'#ffffff']);const pr=big?1.5:2.7;if((i/pr)**2+(j/(pr*1.15))**2<=1)q.push([x+i+lx,y+j+ly,C.ink])}
    T.part(o,1);T.part(q);if(!big)T.part([[x+lx-1,y+ly-1,'#ffffff'],[x+lx,y+ly-2,'#ffffff'],[x+lx-1,y+ly-2,'#ffffff']]);
    if(kind==='mad')T.part([-4,-3,-2,-1,0,1,2,3,4].flatMap(i=>[0,1,2].map(j=>[x+i,y-6+j-(i*s<0?-1:0)*0+Z(-i*s*.45),C.ink])));
    if(kind==='sad')T.part([-3,-2,-1,0,1,2,3].flatMap(i=>[0,1].map(j=>[x+i,y-8+j+Z(i*s*.45),C.ink])))}
  // the plug at the end of the lead: cream, two flat pins
  const plug=(T,x,y,a)=>{const o=[],c=Math.cos(a*D),s=Math.sin(a*D);for(let i=-1;i<=11;i+=.5)for(let j=-4;j<=4;j+=.5){let q=0;if(i<7&&Math.abs(j)<=(i<1.5?2.2:3.7))q=C.plug[j<-1.8?3:j<1.6?2:1];else if(i>=7&&Math.abs(Math.abs(j)-2)<=.75)q=C.gold[j<0?2:1];if(q)o.push([x+c*i-s*j,y+s*i+c*j,q])}T.part(o,1)};
  // the same as put, but it only looks where there is something: this monster is made of big sheets
  const turn=(T,o,a,ox,oy,x0,y0,x1,y1)=>{const c=Math.cos(a*D),d=Math.sin(a*D),q=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([i,j])=>[ox+(i-ox)*c-(j-oy)*d,oy+(i-ox)*d+(j-oy)*c]),X=q.map(v=>v[0]),Y=q.map(v=>v[1]),out=[];for(let j=Math.max(1,Z(Math.min(...Y))-1);j<=Math.min(T.H-2,Math.max(...Y)+1);j++)for(let i=Math.max(1,Z(Math.min(...X))-1);i<=Math.min(T.W-2,Math.max(...X)+1);i++){const u=i-ox,v=j-oy,k=o.g[Z(oy-u*d+v*c)]?.[Z(ox+u*c+v*d)];if(k)out.push([i,j,k])}return T.part(out,1)};
  function draw(p){
    const{x=0,y=0,sq=0,lean=0,open=8,e1=9,e2=9,t1=-6,t2=8,gone=0,eyes='open',look=-1,ly=0,tongue=1,lever=0,glow=0,ta=-34,wag=0,carry=0,F=[[0,0],[0,0],[0,0],[0,0]]}=p,S=pxSheet(W,H),B=lean?pxSheet(W,H):S,K=pxSheet(W,H),X=CX+x,by=GR-y,
      xl=X-25-sq*.7,xr=X+14+sq*.2,xs=xr+11+sq*.4,bb=by-5,ym=Z(by-20+sq*.45),yt=Z(by-40+sq),rot=(q,o,a)=>{const c=Math.cos(a*D),s=Math.sin(a*D),i=q[0]-o[0],j=q[1]-o[1];return[o[0]+i*c-j*s,o[1]+i*s+j*c]},PV=[X+10,by-5];
    const legs=[[X-18,0],[X+8,1],[X-6,2],[X+20,3]],leg=i=>{const q=legs[i],f=F[i],a=rot([q[0],bb-2],PV,lean),b=[q[0]+f[0],GR-2-f[1]-(p.air?y:0)-(i>1?2:0)];tube(S,[[...a,3.6],[(a[0]+b[0])/2+.8,(a[1]+b[1])/2,3],[b[0]+.6,b[1]-1,2.8]],i>1?[C.coal[0],C.coal[0],C.coal[1],C.coal[2]]:C.coal,1);S.blob([[b[0]-1.2,b[1],5,2.7,i>1?[C.coal[0],C.coal[1],C.coal[1],C.coal[2]]:C.coal]],1)};
    leg(2);leg(3);
    // the lead: it wags
    const tb=[xs,by-11];if(!carry){const P=[];let a=ta+wag*.35,[u,v]=tb;for(let i=0;i<=9;i++){P.push([u,v,1.7]);a+=wag*.12-(i<5?4:-3);u+=Math.cos(a*D)*2.6;v+=Math.sin(a*D)*2.6}tube(B,P,C.cord,1,(q,vv,t)=>Math.floor(q*18+vv*.7)%2?C.cord[Math.min(3,t+1)]:0||C.cord[t]);plug(B,u,v,a)}
    // ---- the lower jaw: the box, its collar and its tag
    const side=(T,y0,y1,h)=>{const o=[];for(let i=0;i<=xs-xr;i++){const up=i*.5;for(let j=y0;j<=y1;j++){const v=j-y0,cut=i>xs-xr-3&&(h?v<3-(xs-xr-i):y1-j<3-(xs-xr-i));if(cut)continue;o.push([xr+i,j-up,h?(v<2?C.sky[2]:v<12?C.sky[1]:C.sky[0]):v<4?(v<3?C.red[1]:C.red[0]):v<6?C.sky[0]:v<8?C.dark[0]:v<11?C.warm[0]:C.warm[1]])}}T.part(o,1)};
    side(B,ym+1,bb,0);
    {const o=[];for(let j=ym+1;j<=bb;j++)for(let i=Z(xl);i<=xr;i++){const u=i-Z(xl),v=j-ym-1,c=Math.max(0,3.4-u)**2+Math.max(0,j-bb+3.4)**2;if(c>13)continue;o.push([i,j,v<4?(v<1?C.red[3]:v<3?C.red[u<2?3:2]:C.red[1]):chrome(u,v-3,0,i-X)])}B.part(o,1)
      for(let i=Z(xl)+5;i<xr;i+=6)B.part([[i,ym+3,C.gold[2]],[i,ym+2,C.gold[3]]]);
      B.blob([[xl+21,ym+9,4.6,4.6,C.gold]],1);const n=-140+lever*200;B.part([0,1,2,3].map(i=>[xl+21+Math.cos(n*D)*i,ym+9+Math.sin(n*D)*i,C.red[0]]))}
    // ---- the mouth, and what glows in it
    const HG=[xr+6,ym-1],up=q=>rot(q,HG,open);if(open>1){const a=up([xl+1,ym]),b=up([xr,ym]);B.part([]);pxPoly(B,[[xl+1,ym+1],a,b,[xr+9,ym-5],[xr+9,ym-3],[xr,ym+1]],(i,j)=>{const d=ym+1-j,f=glow*(1.15-d*.05)+fxRand(i*3+j,4)*.12*glow,w=d>1&&(d%4===2)&&Math.abs((i+j)%6)>0;return f>.25&&w?(f>.85?'#fff0a0':f>.55?'#ffc04a':'#ff7a34'):f>.8?'#e2502c':f>.45?'#a83030':w&&d%4===2?'#5e3040':'#2c1226'})}
    if(tongue>.05){const l=3+tongue*8,o=[];for(let j=0;j<l;j++){const w=j>l-2?2.2:j>l-3?3.2:3.8;for(let i=-w;i<=w;i++)o.push([xl+9+i-j*.12,ym+j,Math.abs(i)<.6&&j>0&&j<l-2?C.tong[0]:C.tong[i<-1.4?3:i<1.6?2:1]])}B.part(o,1)}
    // ---- the upper jaw: the slots, the toast, the face
    pxPoly(K,[[xl+4,yt],[xr,yt],[xs,yt-6],[xl+14,yt-6]],(i,j)=>j<yt-4?C.sky[1]:C.sky[2],1);
    const SL=[[xl+16,e1,t1],[xl+34,e2,t2]];for(const[a]of SL)K.part(Array.from({length:17},(_,i)=>i-8).flatMap(i=>[2,3,4].map(j=>[a+i+(j-3),yt-j,glow>.4?(j<3?'#ff9a3c':'#b8402c'):C.coal[j>3?0:1]])));
    if(!gone)for(const[a,e,t]of SL){if(e<1)continue;const o=[],c=Math.cos(t*D),s=Math.sin(t*D);for(let j=-26;j<=0;j++)for(let i=-16;i<=16;i++){const u=i*c+j*s,v=-i*s+j*c,q=toast(u,v+e,0);if(q&&v<=.4)o.push([a+i,yt-2+j,q])}K.part(o,1)}
    side(K,yt,ym,1);
    {const o=[];for(let j=yt;j<=ym;j++)for(let i=Z(xl);i<=xr;i++){const u=i-Z(xl),v=j-yt,c=Math.max(0,5.4-u)**2+Math.max(0,5.4-v)**2;if(c>30)continue;o.push([i,j,j===ym?C.sky[0]:chrome(u,v,1,i-X)])}K.part(o,1)}
    // the lever at its side
    K.part(Array.from({length:14},(_,j)=>[xr+6,yt+1+j-2,C.dark[0]]));K.blob([[xr+7,yt+1+lever*10,3.6,2.6,C.red]],1);
    K.blob([[xl+14.5,ym-3.5,4.2,2.9,C.coal]],1);K.part([[xl+13,ym-5,'#ffffff'],[xl+12,ym-5,'#c8cce4']]);
    if(p.blush)for(const i of[2,3,4,31,32,33])K.part([[xl+i,ym-5,'#ff9c9c'],[xl+i,ym-4,'#ff9c9c']]);
    turn(B,K,open,...HG,xl-4,yt-30,xs+6,ym+1);
    // or it carries the lead itself
    if(carry){const m=[xl+3,ym+1],P=[];for(let i=0;i<=12;i++){const t=i/12;P.push([lerp(tb[0]+2,m[0]+3,t),lerp(tb[1],m[1]+1,t)+Math.sin(t*Math.PI)*(9+(p.sag||0)),1.7])}tube(B,P,C.cord,1,(q,v,t)=>Math.floor(q*24+v*.7)%2?C.cord[Math.min(3,t+1)]:C.cord[t]);plug(B,m[0]-1,m[1]+1,168)}
    if(lean)turn(S,B,lean,...PV,xl-16,yt-44,X+70,by+6);
    // his eyes stay round, however far the lid goes up
    for(const s of[-1,1]){const e=rot(up([xl+16.5+s*7.5,yt+8]),PV,lean);eye(S,Z(e[0]),Z(e[1]),eyes,look,ly,s)}
    leg(0);leg(1);
    return S.done()}
  const F0=[[0,0],[0,0],[0,0],[0,0]],B0={dx:0,rise:0,flip:0,x:0,y:0,sq:0,lean:0,open:8,e1:9,e2:9,t1:-6,t2:8,gone:0,eyes:'open',look:-1,ly:0,tongue:1,lever:0,glow:0,ta:-34,wag:0,carry:0,sag:0,air:0,blush:0,F:F0},track=tracks(B0,'flip eyes gone carry air blush wag'.split(' '));
  const mixF=(k,a,h=4)=>{const c=k%8/8*TAU,g=(o)=>[-Math.cos(c+o)*a,Math.max(0,Math.sin(c+o))*h];return[g(0),g(Math.PI),g(Math.PI*.9),g(Math.PI*1.9)]};
  const W1=k=>Math.sin(k*TAU/6)*34,SPLAY=[[-9,0],[9,0],[-6,0],[10,0]],PING={e1:20,e2:20,t1:-13,t2:14,eyes:'big',look:0,tongue:0,ta:-70,wag:0,open:20};
  const HIT={eyes:'hurt',tongue:1.2,open:46,lean:10,sq:-3,e1:19,e2:15,t1:-30,t2:26,ta:-30,wag:30,F:[[-8,6],[5,3],[-3,2],[3,0]]};
  const LAND=26;
  const M=MONSTERS.toaster={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:70,moves:{
    // nose to the ground, tail in the air: something smells of student. Ah! It is a student!
    arrive:track([[(k,u)=>({dx:Z(94-80*u),lean:-7,open:4,tongue:0,eyes:'open',ly:2,look:-1,F:mixF(k*1.6,7),y:k%5<2?1:0,wag:W1(k),e1:9+k%2,e2:10-k%2}),20],[{dx:14,lean:-9,open:3,tongue:0,ly:2,look:-2,ta:-70,e1:7,e2:7},4,2],[{dx:14,lean:0,open:3,tongue:0,ly:-1,look:-2,ta:-75,wag:0},4,2],
      [{...PING,dx:12,y:15,air:1,sq:-4,F:[[-7,-2],[7,-2],[-5,-2],[8,-2]]},4,1],[{...PING,dx:6,sq:6,open:12,F:SPLAY},3,1],[k=>({...PING,dx:6+(k%2),sq:3,open:9,F:SPLAY,e1:18,e2:18}),6,2],[(k,u)=>({dx:Z(6-6*u),e1:18-9*u,e2:18-9*u,wag:W1(k)*u,F:mixF(k,3*(1-u))}),9,3]]),
    // the tail wags, and wags, and touches its own side. WHO WAS THAT
    idle:track([[k=>({wag:W1(k)*Math.min(1,.5+k/24),open:8+Math.sin(k*TAU/12)*2.4,tongue:.8+Math.sin(k*TAU/6)*.3}),24],[{wag:-50,ta:-88,open:8,look:-1},2,1],[{...PING,open:9,t1:-10,t2:11},4,2],[{...PING,sq:0,open:8,t1:-9,t2:10},3,2],[{e1:18,e2:18,eyes:'big',look:2,tongue:0,open:6,ta:-60},7,3],
      [{e1:16,e2:16,look:2,ly:1,tongue:0,open:6,ta:-46,wag:10},6,3],[(k,u)=>({e1:16-7*u,e2:16-7*u,eyes:'happy',blush:1,open:8,wag:W1(k)*.6}),10,3],[k=>({eyes:k<2?'happy':'open',wag:W1(k)*.55,open:8}),6,2]]),
    // it pulls its own lever, and growls until it glows
    attack:track([[{lever:1,e1:1,e2:1,sq:2,open:4,tongue:0,eyes:'mad',look:-1,ta:-80},4,3,'in'],[(k,u)=>({lever:1,e1:0,e2:0,sq:3+u*2.5,open:9+u*6,tongue:0,glow:.35+u*.7,eyes:'mad',look:-1,ta:-88,x:k%2?1:-1,F:SPLAY.map(q=>[q[0]*.6,0]),wag:k%2?5:-5}),10,2],
      [{gone:1,y:9,air:1,sq:-7,open:34,glow:1,eyes:'big',look:-1,ly:-2,tongue:0,ta:-100,F:[[-3,-3],[3,-3],[-2,-3],[3,-3]]},3,1],[{gone:1,sq:4,open:12,glow:.5,eyes:'big',look:-1,ly:-3,tongue:0,ta:-70},3,1],[(k,u)=>({gone:1,sq:1,open:10,glow:.4-u*.4,eyes:'open',look:-2,ly:Z(-3+u*4),tongue:0,ta:-66,wag:k%4<2?6:-6}),6,2],
      [k=>({gone:1,eyes:'happy',blush:1,wag:W1(k),y:k%4<2?2:0,air:1,open:10,F:F0}),7,2],[(k,u)=>({e1:9*u,e2:9*u,wag:W1(k)*.6}),7,2]]),
    // somebody hit the dog. The lid goes up and the crumbs of thirty years come out
    hurt:track([[{...HIT,dx:15},1],[{...HIT,dx:12,open:36,lean:7,y:0},4,2],[{dx:6,open:2,sq:4,eyes:'shut',tongue:0,e1:4,e2:4,ta:-20,F:SPLAY},3,2],[{dx:2,eyes:'sad',look:-1,tongue:0,open:4,e1:5,e2:5,ta:-20},3,2],[{wag:0},2,2]]),
    // all right. Then it will take itself for a walk
    escape:track([[{...HIT,dx:15},1],[{...HIT,dx:12,open:36,lean:7},4,2],[{dx:9,open:2,sq:4,eyes:'shut',tongue:0,e1:3,e2:3,ta:-10,F:SPLAY},5,2],[{dx:9,eyes:'sad',look:-1,tongue:0,open:3,e1:4,e2:4,ta:10},7,3],[{dx:9,eyes:'open',look:2,ly:0,tongue:0,open:3,e1:11,e2:11,ta:-40},6,2],[{...PING,dx:9,y:4,air:1,open:10,ta:-70},3,1],
      [{dx:9,carry:1,eyes:'happy',blush:1,tongue:0,open:5,sq:2,e1:14,e2:14},2,1],[k=>({dx:9,carry:1,eyes:'happy',blush:1,tongue:0,open:5,e1:14,e2:14,y:k%4<2?3:0,sq:k%4<2?-1:1,air:1,sag:k%4<2?2:0}),8,1],
      [(k,u)=>({dx:9+Z(k*2.7+k*k*.06),flip:1,carry:1,eyes:'happy',blush:1,tongue:0,open:5,lean:4,e1:13+(k%4<2?2:0),e2:13+(k%4<2?0:2),y:k%4<2?2:0,F:mixF(k*1.6,8,5),sag:k%4<2?1:-1}),30],[{flip:1,carry:1,dx:210},4]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,pose=(m,t)=>{const l=M.moves[m];let q=l[0][0];for(const[a,n]of l){q=a;if(t<n)break;t-=n}return q};
      const ping=(t,X,Y,n=7)=>{if(t<0||t>4)return;for(let i=0;i<n;i++){const a=(-160+i*140/(n-1))*D;for(let r=7+t*4;r<13+t*3.4;r++){p(X+Math.cos(a)*r*1.3,Y+Math.sin(a)*r,t<2?'#ffffff':C.gold[2]);p(X+1+Math.cos(a)*r*1.3,Y+Math.sin(a)*r,C.gold[1])}}};
      const wisp=(t,X,Y,s)=>{if(t<0||t>13)return;const r=1.5+t*.32;for(let j=-5;j<=5;j++)for(let i=-6;i<=6;i++)if(i*i+j*j*1.4<=r*r&&(t<8||(i+j+t)%2===0))p(X+Math.sin(t*.5+s)*2.5+i,Y-t*2+j,i+j<-1?'#ffffff':i+j<2?'#e2dcea':'#b9b2cc')};
      const crumbs=(t,X,Y,n,s,v0=2.6)=>{for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=v0*(.4+fxRand(i,s+1)),w=Math.min(G+1+i%4,Y+Math.sin(a)*v*t*.6-1.9*t+t*t*.22);if(t<0||t>15+i%5)continue;const c=C.crust[1+i%3];p(X+Math.cos(a)*v*t,w,c);p(X+1+Math.cos(a)*v*t,w,c);if(i%2)p(X+Math.cos(a)*v*t,w-1,C.crust[3])}};
      const fly=(X,Y,a,f)=>{const g=pxSheet(44,44),o=[],c=Math.cos(a*D),s=Math.sin(a*D),z=Math.max(.13,Math.abs(f));for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){const u=i*c+j*s,v=(-i*s+j*c)/z,q=z<.2&&Math.abs(u)<8.2&&Math.abs(-i*s+j*c)<1.8?C.crust[-i*s+j*c<0?3:1]:toast(u,v+8.5,f<0);if(q)o.push([22+i,22+j,q])}g.part(o);const O=g.done();for(let j=0;j<44;j++)for(let i=0;i<44;i++)if(O[j][i])p(X-22+i,Y-22+j,O[j][i])};
      if(mv==='arrive'){for(const t of[3,8,13,18])puff(p,k-t,x+pose(mv,t).dx+22,G,4,FX_C.snow,t);for(const t of[4,12,21])if(k>=t&&k<t+4){const X=x+pose(mv,k).dx-31-(k-t)*2;for(let i=0;i<2;i++)for(let j=0;j<3;j++)p(X-j,G-16+i*5+(j===1?-1:0),'#8a7a94')}ping(k-28,x+22,G-80);puff(p,k-28,x+14,G,8);puff(p,k-32,x-14,G,7);puff(p,k-32,x+26,G,7,FX_C.snow,3);crumbs(k-28,x+14,G-46,12,5)}
      if(mv==='idle'){const t=k%M.moves.idle.length;star(p,t-25,x+22,G-30,7,FX_C.gold);ping(t-26,x+4,G-60,7);crumbs(t-26,x+4,G-46,8,9,1.8)}
      if(mv==='attack'){for(const t of[5,7,9,11,13])wisp(k-t,x+(t%4<2?-9:10),G-44,t);star(p,k-3,x+21,G-28,6,FX_C.gold);ping(k-14,x+12,G-72,9);crumbs(k-14,x+2,G-44,16,2,3);puff(p,k-14,x,G,9);puff(p,k-17,x-22,G,7);puff(p,k-17,x+24,G,7,FX_C.snow,3);
        // up, over, and down on the wrong side. It is always the wrong side
        const A=[[14,LAND,x-9,G-48,hx+32,G-35,0],[15,LAND+3,x+9,G-48,hx+62,G-2,1]];for(const[a,b,X0,Y0,X1,Y1,n]of A){if(k<a)continue;const u=(k-a+1)/(b-a+1);if(k<b){const X=lerp(X0,X1,Math.pow(u,1.15)),Y=lerp(Y0,Y1,u*u)-Math.sin(u*Math.PI)*(n?34:36);fly(X,Math.max(9,Y),-u*20,Math.cos(u*Math.PI*(n?5:3)));if(k>a+1)for(let i=0;i<3;i++)p(X+9+i*4,Y+3+(i%2)*4,C.crust[2])}
          else{const t=k-b,s=n?0:Math.max(0,t-7);if(t>13)continue;const X=X1+s*2.4,Y=Math.min(G-1,Y1+s*s*.9);if(t<11||t%2)fly(X,Y,n?0:s*9,.13);if(t<12)for(let i=-6;i<=6;i++){const l=[1,3,2,0,4,2,1,5,2,0,3,4,1][i+6];for(let j=0;j<Math.min(l,t*1.5);j++)if(!s&&!n)p(X+i,Y+2+j,C.butter[i<0?2:1])}}}
        star(p,k-LAND,hx+33,G-35,13,['#8a5a1c','#f8d860','#fff0a0','#ffffff']);bits(p,k-LAND,hx+33,G-35,16,C.butter,{sp:2.8,seed:4});crumbs(k-LAND,hx+33,G-35,18,12,3);puff(p,k-LAND-3,hx+62,G,7);crumbs(k-LAND-3,hx+62,G-4,8,21,2)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<20){crumbs(k,x-4,G-32,30,3,3);crumbs(k-1,x+8,G-40,14,33,2)}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x+12+Math.cos(a)*18,G-68+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){ping(k-23,x+12,G-66);star(p,k-26,x-18,G-20,7,FX_C.gold);for(let i=0;i<10;i++){const t=36+i*3;puff(p,k-t,x+pose(mv,t).dx-18,G,4,FX_C.snow,i)}
        for(const t of[27,33,40,48])if(k>=t&&k<t+11){const u=k-t,X=x+pose(mv,k).dx+Math.sin(u*.6)*2+(k>=36?-8:2),Y=G-66-u*1.4,h=['.rr.rr.','rwrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'];h.forEach((q,j)=>[...q].forEach((c,i)=>{if(c!=='.')p(X-3+i,Y+j,c==='w'?'#ffd8d8':'#f0606c')}))}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
