'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Drill beetle: the hardest worker in the mine. The motor on its back is started with a cord, like an old lawn mower, and it never starts the
// first time. When it does start, the horn goes where the horn wants to go, and the beetle goes too.
{
  const C={case:['#4a1626','#8a2f2a','#c65a2e','#f5a45c'],neck:['#381228','#6a2434','#a5423a','#e08658'],leg:['#30102a','#642838','#9c4844','#dc8a6c'],far:['#241030','#421c3a','#64304a','#8a4c5c'],belly:['#8a4a34','#c98650','#efbe7c','#ffe6b4'],steel:['#3a4270','#7785b4','#c2cdec','#ffffff'],gold:['#94521a','#dd9628','#ffd24c','#fff4b0'],iron:['#262848','#4c5482','#8590be','#d0d9f4'],red:['#7c1a34','#c93a3a','#f56a4a','#ffb48a'],hot:['#a8261c','#f05a1e','#ffab34','#fff2b0'],brush:['#a84a18','#f08a2c','#ffc868'],ink:'#1c0c22',shine:'#ffe9c0'};
  const W=176,H=146,CX=98,GR=112,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const two=a=>a.map(r=>r+r),EYES={open:two(['.wwww.','wwwwww','wkkkww','wkwkww','wkkkww','wwwwww','.wwww.']),shut:two(['......','......','......','......','gggggg','.gggg.','......']),wide:two(['.wwww.','wwwwww','wwwwww','wwkkww','wwkkww','wwwwww','.wwww.']),mean:['bb........bb','bbbb....bbbb','wbbbbbbbbbbw','wkkkwwwkkkww','wkwkwwwkwkww','wkkkwwwkkkww','.wwww..wwww.'],up:two(['.wkkk.','wwkwkw','wwkkkw','wwwwww','wwwwww','wwwwww','.wwww.']),side:two(['.wwww.','wwwwww','wwwkkk','wwwkwk','wwwkkk','wwwwww','.wwww.']),happy:two(['......','..gg..','.gggg.','gg..gg','g....g','......','......']),tight:['g..........g','ggg......ggg','..ggg..ggg..','....gggg....'.replace('gggg','g..g'),'..ggg..ggg..','ggg......ggg','g..........g'],dizzy:two(['.wwww.','wkkkkw','kwwwwk','kwkkwk','kwwkwk','wkkwkw','.wwww.'])};
  const MOUTH={line:null,open:['kkkkk','kttttk'.slice(0,5),'.kkk.'],yell:['.kkkkk.','kwwwwwk','ktttttk','ktttttk','.kkkkk.']};
  const MOTOR=['......rrrr........','.....rRRssr.......','.....rssssrr......','..gGGGGGGGGGGi....','.giiiiiiiiiiikkk..','.gGGGGGGGGGGkGGik.','.giiiiiiiiikGyYikr','.gGGGGGGGGGkGYYikR','.giiiiiiiiikiiiikr','..gggggggggg.kkk..'];
  const MK={r:C.red[1],R:C.red[3],s:C.red[2],g:C.iron[0],G:C.iron[3],i:C.iron[2],k:C.iron[1],y:C.gold[3],Y:C.gold[2]};
  // everything is worked out in the beetle's own space (u back, v down, middle of the body at 0,0) and turned with it; the light stays where it is
  function shape(S,x,y,a,R,fn,sep){const o=[],c=Math.cos(a*D),s=Math.sin(a*D),[u0,u1,v0,v1]=R,q=[[u0,v0],[u1,v0],[u0,v1],[u1,v1]].map(([u,v])=>[u*c-v*s,u*s+v*c]),mn=i=>Math.floor(Math.min(...q.map(t=>t[i]))),mx=i=>Math.ceil(Math.max(...q.map(t=>t[i])));
    const i0=mn(0),i1=mx(0),j1=mx(1);for(let j=mn(1);j<=j1;j++)for(let i=i0;i<=i1;i++){const e=fn(i*c+j*s,-i*s+j*c);if(e)o.push([x+i,y+j,e])}return S.part(o,sep)}
  function mass(S,x,y,a,list,sep,paint){const c=Math.cos(a*D),s=Math.sin(a*D),lu=-.45*c-.68*s,lv=.45*s-.68*c;let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const b of list){u0=Math.min(u0,b[0]-b[2]);u1=Math.max(u1,b[0]+b[2]);v0=Math.min(v0,b[1]-b[3]);v1=Math.max(v1,b[1]+b[3])}
    return shape(S,x,y,a,[u0,u1,v0,v1],(u,v)=>{let best=-1e9,hit=null,sw=0,su=0,sv=0,sz=0;if(list.length===1){const b=list[0],n=(u-b[0])/b[2],m=(v-b[1])/b[3],d=n*n+m*m;if(d>1)return null;hit=b;sw=1;su=n;sv=m;sz=Math.sqrt(1-d)}else for(const b of list){const n=(u-b[0])/b[2],m=(v-b[1])/b[3],d=n*n+m*m;if(d>1)continue;const z=Math.sqrt(1-d),h=(b[5]||0)+z*Math.min(b[2],b[3]),k=Math.exp(h*.5);sw+=k;su+=n*k;sv+=m*k;sz+=z*k;if(h>best){best=h;hit=b}}
      if(!hit)return null;const n=su/sw,m=sv/sw,l=lu*n+lv*m+.58*sz/sw,t=l>.8?3:l>.32?2:l>-.12?1:0,r=paint&&paint(u,v,t,n,m,l);return r===undefined||r===0||r===false?hit[4][t]:r},sep)}
  // the horn. e = how far it points up, sp = turned so far, heat 0..1 from the tip
  function drill(S,x,y,e,L,sp,heat){const a=180+e;shape(S,x,y,a,[-5,L+1,-11,11],(t,d0)=>{const d=Math.cos(e*D)>=-.1?-d0:d0; // d<0 = the lit side
      if(t<4){const w=t<-2.5?6.5:t<2?8.6:7.4,q=d/w;if(t<-4||Math.abs(q)>1)return null;const n=q<-.45?3:q<.1?2:q<.6?1:0;return t>=2?C.iron[n]:((d*1.6+t+sp*20+400)%6)<1.3?C.gold[0]:C.gold[n]}
      if(t>L)return null;const k=(t-4)/(L-4),w0=8.2*Math.pow(1-k,.85)+.7,f=((t/7.6-d/Math.max(2,w0)*.34-sp)%1+1)%1,w=w0+(f>.3&&f<.8?.9:-.3);if(Math.abs(d)>w)return null;
      const q=d/w,r=k>1-heat*1.05?C.hot:k>.84?C.gold:C.steel;return f<.17?r[0]:f<.3?r[1]:q<-.35?r[f<.72?3:2]:q<.3?r[f<.5?3:2]:q<.68?r[f<.72?2:1]:r[1]},1)}
  function draw(p){
    const{bx=0,by=0,a=0,hn=32,sp=0,heat=0,L=42,eyes='open',mouth='line',feet='stand',wk=0,ph=0,hand=null,hand2=null,cord=0,cut=0,hd=[0,0],flap=0}=p,S=pxSheet(W,H),X=CX+bx,Y=GR-25-by,c=Math.cos(a*D),s=Math.sin(a*D),at=(u,v)=>[X+u*c-v*s,Y+u*s+v*c],G=GR-1;
    const HIP=[[-16,9],[-2,11],[13,10]],ST=[-27,-5,24];
    const leg=(i,far,to)=>{const h=at(HIP[i][0]+(far?5:0),HIP[i][1]-(far?2:0));let f,k;
      if(to){f=at(...to);k=[(h[0]+f[0])/2+(i===1?4:-3),(h[1]+f[1])/2+(i===1?-3:5)]}
      else if(feet==='stand'||feet==='brace'){const w=wk+i*.5+(far?.5:0),m=wk?Math.sin(w*TAU)*5:0,up=wk?Math.max(0,Math.cos(w*TAU))*4:0;f=[CX+bx*.35+ST[i]+(far?7:0)+m+(feet==='brace'?[-9,-8,-3][i]:0),G-up-(far?2:0)];k=[(h[0]*.45+f[0]*.55)+[-4,-3,5][i],Math.min(h[1]+3,(h[1]+f[1])/2-2)-up*.5]}
      else{const w=ph*.9+i*1.9+(far?1:0),q=feet==='trail'?[[17,8],[19,7],[20,5]][i]:feet==='kick'?[[-6,17],[-1,19],[7,17]][i]:[[3,15],[5,15],[8,13]][i],g=feet==='kick'?5:feet==='trail'?2:2.4;f=at(HIP[i][0]+q[0]+Math.sin(w)*g,HIP[i][1]+q[1]+Math.cos(w*1.3)*g*.6);k=at(HIP[i][0]+q[0]*.5+(feet==='trail'?0:[-5,-4,5][i]),HIP[i][1]+q[1]*.5+(feet==='trail'?4:0))}
      const r=far?C.far:C.leg;S.limb(h,k,6.6,5,r,1).limb(k,f,4.4,3,r,1);const n=[(k[0]*.45+f[0]*.55),(k[1]*.45+f[1]*.55)];S.part([[n[0]+2,n[1],r[0]],[n[0]+3,n[1]-1,r[0]],[n[0]-2,n[1]+1,r[3]],[f[0]-2,f[1],r[1]],[f[0]-3,f[1]+(to?-1:0),r[2]],[f[0]+2,f[1],r[0]],[f[0],f[1],r[2]],[f[0]-1,f[1],r[2]],[f[0]+1,f[1],r[1]]],0)};
    leg(2,1);leg(1,1);if(!hand)leg(0,1);else leg(0,1,[hand[0]-3,hand[1]+3]);
    // belly, in rings
    mass(S,X,Y,a,[[9,5,22,9.6,C.belly]],1,(u,v,t)=>((u+60)%6)<1.1?C.belly[Math.max(0,t-1)]:0);
    // exhaust pipe
    {const P=[at(21,-20),at(27,-23),at(29,-30)];S.limb(P[0],P[1],3.4,3.4,C.iron,1).limb(P[1],P[2],3.4,4.6,C.iron,0)}
    // wing cases with the band. flap = they stand open a little
    const open=flap*14;if(flap)mass(S,X,Y,a+open*.4,[[12,-4,24,13,['#8fa8e0','#bcd0f8','#e2eeff','#ffffff']]],1,(u,v,t)=>((u*2+v*3+200)%9)<1.3?'#9fb6ea':0);
    mass(S,X,Y,a+open,[[10,-3,24,17.4,C.case]],1,(u,v,t,n,m,l)=>{if(v>8+n*n*2)return null;const w=u-7+v*v*.013;
      if(Math.abs(w)<6.2)return Math.abs(w)>5.2?C.gold[0]:(((w+v*1.05+90)%8)+8)%8<3.6?(t>2?'#5c4258':'#2c1830'):C.gold[t];
      if(v>6+n*n*2)return C.case[0];const d=Math.hypot(n,m);if(l>.45&&d>.66&&d<.8&&!(u>30))return C.shine;if(t===0&&d>.9)return'#7c3a5c';return((u*3+Z(v)*7+300)%37)<1.4&&t<3?C.case[Math.max(0,t-1)]:0});
    // the motor, tied on by the band; the cord with its red handle
    {const q=at(9,-3),k=open*D;shape(S,X,Y,a+open,[0,19,-29,-18],(u,v)=>{const r=MOTOR[Math.floor(v+29)],e=r&&r[Math.floor(u-0)];return e&&MK[e]||null},1)}
    // neck shield, with the small second horn that every one of them has
    {const A=at(-15,-14),B=at(-21,-21),E=at(-27,-21.5);S.limb(A,B,7,4.4,C.neck,1).limb(B,E,4,1.6,C.neck,0)}
    mass(S,X,Y,a,[[-14,-1,12.6,14.6,C.neck]],1,(u,v,t,n,m,l)=>{const d=Math.hypot(n,m);if(l>.5&&d>.62&&d<.78)return C.shine;if(n>.55&&n<.72)return C.neck[Math.max(0,t-1)];if(t===0&&d>.88)return'#6c3458';return 0});
    // head and horn
    const hx=-29+hd[0],hy=2+hd[1],Q=at(hx,hy),J=at(hx-3.5,hy-8);
    drill(S,J[0],J[1],hn+a,L,sp,heat);
    mass(S,X,Y,a,[[hx,hy,11,10,C.neck],[hx-2,hy+4.5,8.4,6.4,C.neck]],1,(u,v,t,n,m,l)=>t===0&&Math.hypot(n,m)>.85?'#6c3458':0);
    leg(2,0);leg(1,0,hand2);if(cord){const A=at(17,-22.5),B=at(...hand2),n=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let i=0;i<=n;i++)S.part([[A[0]+(B[0]-A[0])*i/n,A[1]+(B[1]-A[1])*i/n,i%3?'#f0e2c8':'#a88a78']]);S.part([-2,-1,0,1,2].flatMap(j=>[[B[0],B[1]+j,C.red[2]],[B[0]+1,B[1]+j,C.red[1]],[B[0]-1,B[1]+j,C.red[3]]]),1)}
    leg(0,0,hand);
    // the face keeps upright, whichever way the head points
    {const F=Math.abs(((a%360)+540)%360-180)>120,K={w:'#ffffff',k:C.ink,g:'#ffe0b0',b:C.neck[0],t:'#e8506a'},put=(m,x,y)=>S.map(F?m.slice().reverse().map(r=>[...r].reverse().join('')):m,K,Z(x-m[0].length/2),Z(F?-y-m.length+2*Q[1]:y)),fx=Q[0]-1.5,fy=Q[1]-5.5;
      const e=EYES[eyes];if(!/tight|happy|shut/.test(eyes)){const o=[];for(let j=-1;j<=e.length;j++)for(let i=-1;i<=12;i++){let h=0;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++)if(e[j+v]&&e[j+v][i+u]&&e[j+v][i+u]!=='.')h=1;if(h)o.push([Z(fx-6)+i,(F?Z(2*Q[1]-fy)-1-j:Z(fy)+j),C.ink])}S.part(o,0)}
      put(e,fx,fy);const sg=F?-1:1,my=Q[1]+sg*5;
      if(MOUTH[mouth]){put(MOUTH[mouth],fx,Q[1]+4)}else{const o=[];for(let i=-5;i<=5;i++)for(let j=0;j<4-(i&1?1:0)-(Math.abs(i)>3?1:0);j++)o.push([Z(fx)+i,Z(my)+sg*j,C.brush[j?i%3?1:0:2]]);S.part(o,0)}}
    const out=S.done();if(cut)for(let y=GR-1;y<H;y++)out[y].fill(null);return out;
  }
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&typeof b[0]==='number'?b.map((v,i)=>mix(a[i]??v,v,u)):b;
  const B0={dx:0,rise:0,bx:0,by:0,a:0,hn:32,sv:0,heat:0,L:42,eyes:'open',mouth:'line',feet:'stand',wk:0,ph:0,hand:null,hand2:null,cord:0,cut:0,hd:[0,0],flap:0},SNAP='ph wk sv eyes mouth feet cord cut'.split(' ');
  const track=keys=>{const out=[];let last=B0,n0=0,sp=0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);o.ph=(n0++>>1)*1.1;o.sp=(sp+=o.sv)%1;last=o;out.push([o,1])}}return out};
  const GRIP=[17,-20],PULL=[33,-14],UP={a:55,hn:35,cut:1,feet:'dangle'},BACK={dx:-8,a:180,by:9,feet:'kick',eyes:'wide',hn:-48};
  const M=MONSTERS.drillbeetle={draw,w:W,h:H,x:CX,g:GR,land:24,gone:54,moves:{
    // the snow shakes; a point comes up; then a head that has the wrong address, or perhaps the right one
    arrive:track([[{...UP,by:-112},7],[k=>({...UP,by:-104+k*2.4,sv:.3}),7],[{...UP,by:-88,sv:0},4],[k=>({...UP,by:-82+k*6.4,sv:.36}),7],[{...UP,by:-40,eyes:'shut',hand:[-15,18]},3,2],[{...UP,by:-40,eyes:'open',hand:[-15,18]},4],[{...UP,by:-40,eyes:'side',hand:[-15,18]},4],[{...UP,by:-45,eyes:'shut',hand:[-15,18]},2,2],[(k,u)=>({a:55-u*42,by:-40+u*62,hn:33,feet:'dangle',eyes:'happy',sv:.2,cut:1}),5],[{a:-3,by:-6,eyes:'tight',hn:22,hd:[0,3]},3,2],[{a:3,by:1,hn:38,eyes:'happy'},3,2],[k=>({bx:k%2?1.4:-1.4,eyes:'tight',hn:32+(k%2?5:-5)}),5],[{},3,2]]),
    // it pulls the cord. Putt, putt, and nothing. It pulls again, and the horn takes hold of the head
    idle:track([[k=>({by:Math.sin(k*.35)*.9,hn:32+Math.sin(k*.35-1)*1.6}),16],[{hand2:GRIP,cord:1,eyes:'side'},4,3],[{hand2:PULL,cord:1,eyes:'tight',bx:1,hn:30,sv:.12},3,2],[k=>({hand2:[21,-18],cord:1,bx:k<4?1:0,eyes:'up',sv:[.1,.07,.05,.03,0,0,0][k]||0,hn:33}),9,3],[{hand2:GRIP,cord:1,eyes:'mean'},3,2],[{hand2:PULL,cord:1,eyes:'tight',bx:1,hn:30,sv:.16},3,2],[k=>({eyes:'wide',mouth:'open',sv:.34,hn:41+(k%4<2?2:-2),hd:[-2,-2],a:2,bx:0}),7,4],[k=>({eyes:'tight',sv:Math.max(0,.2-k*.05),hn:29,hd:[0,1],a:0,hand:[-37,-1]}),6,3],[{eyes:'shut',hn:32},3,2],[{},2]]),
    // the cord, once, twice. Slowly. Then not slowly. The feet hold on for as long as they can
    attack:track([[{hand2:GRIP,cord:1,eyes:'mean',a:2},2,1],[{hand2:PULL,cord:1,eyes:'mean',a:6,by:-2,bx:2,sv:.06,hn:26},2,1],[{hand2:GRIP,cord:1,eyes:'mean',a:2,sv:.08,hn:18},2,1],[{hand2:PULL,cord:1,eyes:'mean',a:6,by:-2,bx:2,sv:.12,hn:10},2,1],[k=>({dx:10,bx:4,eyes:'mean',a:3,hn:k%2?-3:-1,sv:.16+k*.03,heat:.15+k*.07,feet:'brace',by:-2+(k%2)*.8}),5,3],[k=>({dx:10,bx:-5-k,eyes:'wide',mouth:'open',a:0,hn:(k%2?3:-3),sv:.42,heat:.6+k*.1,feet:'brace',by:k%2?1.5:0,hd:[-3-k*.5,0]}),5,2],
      [(k,u)=>({dx:10-u*u*37,by:1-u*4+(k%2),eyes:'wide',mouth:'yell',a:2-k*1.4,hn:-3+(k%2?3:-3),sv:.45,heat:1,feet:'trail',hd:[-4,0]}),5],[k=>({dx:-28+(k%2?2:0)-k*.3,by:-4+(k%2)*2,eyes:'tight',mouth:'yell',a:(k%2?-2:-6),hn:(k%2?-7:-1),sv:.45-k*.03,heat:1,feet:'trail',hd:[-3+k%2,0]}),9],[{dx:-28,by:-3,eyes:'dizzy',mouth:'open',a:-4,hn:4,sv:.12,heat:.6,hd:[0,3]},3,2],[{dx:-28,by:0,eyes:'dizzy',hn:14,sv:.03,heat:.3},4,2],[(k,u)=>({dx:-28+u*28,eyes:k<4?'dizzy':k%6<2?'shut':'happy',hn:14+u*18,wk:1.01-k*.16,by:Math.abs(Math.sin(k*1))*1.4,heat:Math.max(0,.25-k*.04)}),13],[{},2]]),
    hurt:track([[{dx:7,a:17,by:3,hn:52,eyes:'tight',mouth:'open',hd:[3,-1],bx:3},2],[k=>({dx:11,a:9,by:-3,hn:32+(k%2?16:-13),eyes:'tight',mouth:'open',hd:[2,1],bx:2}),4,1],[k=>({dx:7,a:-3,by:-4,hn:30+(k%2?8:-7),eyes:'dizzy',hd:[0,2]}),4,2],[{dx:2,eyes:'shut'},2,1]]),
    // on its back, like all beetles in the end. It rocks, it rocks on the motor, and that is how you start a motor
    escape:track([[{dx:7,a:17,by:3,hn:52,eyes:'tight',mouth:'open',hd:[3,-1],bx:3},3],[(k,u)=>({dx:8-u*16,a:20+u*160,by:3+u*4,rise:Math.sin(u*Math.PI)*18,feet:'kick',eyes:'wide',mouth:'open',hn:20-u*68}),6],[{...BACK,by:6,eyes:'tight'},2,1],[k=>({...BACK,a:180+Math.sin(k*.75)*13,by:9-Math.abs(Math.sin(k*.75))*1.5,mouth:k%8<4?'open':'line'}),17],[k=>({...BACK,sv:.2+k*.05,eyes:'side',a:180+(k%2?3:-3),by:9+(k%2)}),5],[(k,u)=>({dx:-8+u*4,a:180-u*125,hn:-48+u*83,by:9,rise:u*5,sv:.45,feet:'kick',eyes:'wide',mouth:'yell'}),6],[(k,u)=>({dx:-4+Math.sin(k*.35)*5,a:55+Math.sin(k*.35)*6,hn:35,by:9,rise:5+142*u**1.9,sv:.45,feet:'dangle',eyes:k<6?'wide':'happy',mouth:k<6?'yell':'line',hand:k<6?null:[-30,14+Math.sin(k*1.2)*5]}),21],[{rise:200,dx:120},1]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,SM=['#ffffff','#d4d6ee','#9a9cc4'],pose=(m,t)=>{const l=M.moves[m];return(l[clamp(t,0,l.length-1)]||l[0])[0]};
      const tip=q=>{const c=Math.cos(q.a*D),s=Math.sin(q.a*D),u=-32.5+q.hd[0],v=-6+q.hd[1],e=(q.hn+q.a)*D;return[x+q.dx+q.bx+u*c-v*s-Math.cos(e)*q.L,G-24-q.by-q.rise+u*s+v*c-Math.sin(e)*q.L,e]};
      const pipe=q=>{const c=Math.cos(q.a*D),s=Math.sin(q.a*D);return[x+q.dx+q.bx+29*c+32*s,G-24-q.by-q.rise+29*s-32*c]};
      const cough=(X,Y,t,n=1)=>{if(t<0||t>13)return;for(let i=0;i<=n;i++){const r=(1.6+t*.34)*(1-i*.25),a=X+t*.8+i*3,b=Y-t*1.5-i*2;for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++)if(q*q+j*j<=r*r&&fxRand(Z(q)+30+i*7,Z(j)+t+20)>t/11-.25)p(a+q,b+j,SM[q+j<-r*.3?0:q+j<r*.6?1:2])}};
      const heap=(X,w,h,sh=0)=>{for(let i=-w;i<=w;i++){const y=h*(1-(i/w)**2)*(.8+.2*Math.sin(i*1.3))+(sh?fxRand(i+40,sh)*1.6:0);for(let j=0;j<=y;j++)p(X+i,G+1-j,j>y-1.3?'#ffffff':j>y-3?'#dfe8fb':i>w*.3?'#a9b6e0':'#c6d2f2')}};
      const chips=(X,Y,t,n,s,cols,dir=0)=>{if(t<0||t>12)return;for(let i=0;i<n;i++){const v=1.6+fxRand(i,s)*3.2,a=-Math.PI*(.15+fxRand(i,s+1)*.7),X1=X+(Math.cos(a)+dir)*v*t,Y1=Math.min(G+2,Y+Math.sin(a)*v*t+t*t*.2),c=cols[i%cols.length];p(X1,Y1,c);if(t<8)p(X1+1,Y1,c);if(t<4)p(X1,Y1+1,c)}};
      const RK=['#6b4c7c','#8a6690','#f2f6ff','#c9d4f6'];
      if(mv==='arrive'){const q=pose('arrive',k);if(k<9)heap(x,8+k*1.4,1.5+k*.35,k>>1);else if(k<34){heap(x-12,13,6.5,k<25?(k>>1):0);heap(x+13,12,6,k<25?(k>>1)+9:0)}else if(k<52){const v=(k-34)/18;heap(x-13-v*4,13+v*4,6.5*(1-v));heap(x+14+v*4,12+v*4,6*(1-v))}
        for(const t of[2,5,8,11,18,20,22,24])chips(x,G-1,k-t,8,t,RK);for(const t of[34,36])chips(x,G-2,k-t,12,t,RK);if(k>=7&&k<14)glint(p,k-9,...tip(q).slice(0,2));puff(p,k-41,x-24,G+1,7);puff(p,k-41,x+22,G+1,7,FX_C.snow,3);if(k>=46&&k<56)chips(x,G-36,k-46,16,3,['#ffffff','#dfe8fb'])}
      if(mv==='idle'||mv==='attack'){for(const t of mv==='idle'?[20,24,28,38,41,43]:[2,6,9,11,13,15,17,19]){const q=pose(mv,t),P=pipe(q);cough(...P,k-t,1)}if(mv==='idle'){puff(p,k-39,x+26,G+1,4);const q=pose(mv,k);if(k>=38&&k<45)for(let i=0;i<5;i++){const P=tip(q),a=i*1.3+k;p(P[0]+Math.cos(a)*5,P[1]+Math.sin(a)*5,'#fff2b0')}}}
      if(mv==='attack'){const q=pose('attack',k),P=tip(q);
        // the scream: thin arcs that jump away from the horn
        if(k>=11&&k<19)for(let n=0;n<3;n++){const r=6+((k*3+n*7)%21);for(let i=-7;i<=7;i++){const a=Math.PI+i*.08;p(P[0]+14+Math.cos(a)*r*1.3,P[1]+Math.sin(a)*r*2.2,r<13?'#fff2b0':'#ffab34')}}
        if(k>=8&&k<19){for(let i=0;i<5;i++)p(P[0]+fxRand(i,k)*34,P[1]+(fxRand(i,k+40)-.5)*20,i%2?'#ffe9a0':'#ffffff');puff(p,k-13,x-20,G+1,5);puff(p,k-15,x+4,G+1,5,FX_C.snow,2);puff(p,k-17,x+30,G+1,5,FX_C.snow,4);for(let i=0;i<20;i++)if(k>12){p(x-16-i*.6*(k-12)/3,G+2,'#8fa0d4');p(x+34-i*.6*(k-12)/3,G+2,'#8fa0d4')}}
        // its feet write two lines in the snow
        if(k>=19&&k<34){for(let i=0;i<7;i++){const Y=G-46+i*7.5,l=16+fxRand(i,5)*20;if(k<25)for(let j=0;j<l;j++)p(x+q.dx+36+j+fxRand(i,k)*8,Y,j<l*.5?'#ffffff':'#c9b6e8')}for(const t of[19,20,21,22,23])puff(p,k-t,x+8-(t-19)*9,G+1,6,FX_C.snow,t)}
        // at the target: sparks in a wheel, and curls of ice
        star(p,k-24,hx+46,G-24,17,FX_C.warm);star(p,k-27,hx+50,G-28,10,FX_C.warm);star(p,k-30,hx+44,G-20,12,FX_C.warm);
        for(let t=24;t<33;t++){const v=k-t;if(v>=0&&v<7)for(let i=0;i<7;i++){const a=fxRand(i,t)*TAU,r=5+v*(3+fxRand(i,t+9)*2.6),X=hx+48+Math.cos(a)*r,Y=G-25+Math.sin(a)*r*.8+v*v*.25;p(X,Y,C.hot[Math.max(0,3-(v>>1))]);p(X-Math.cos(a)*1.5,Y-Math.sin(a)*1.2,C.hot[Math.max(0,2-(v>>1))]);if(v<3)p(X-Math.cos(a)*3,Y-Math.sin(a)*2.4,C.hot[1])}}
        ring(p,k-24,hx+46,G+1,10,34,FX_C.warm,.24,8);bits(p,k-25,hx+46,G-22,18,['#ffffff','#c9d4f6','#ffd24c'],{sp:3.4,up:2.4,seed:8});puff(p,k-34,x-60,G+1,7);puff(p,k-34,x-20,G+1,7,FX_C.snow,3);if(k>33&&k<46)for(const t of[33,36,39]){const Q=tip(pose('attack',t));cough(Q[0]+6,Q[1]-2,k-t,0)}}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<12){chips(x-6,G-26,k,14,4,[C.case[2],C.gold[2],'#ffffff',C.steel[2]]);if(mv!=='escape')puff(p,k-4,x+30,G+1,6);if(k<8)for(let i=0;i<5;i++){const P=tip(pose('hurt',k)),r=5+k;if(k%2)p(P[0]+Math.cos(i*1.26)*r,P[1]+Math.sin(i*1.26)*r,'#ffffff')}}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x-16+Math.cos(a)*14,G-44+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){puff(p,k-9,x-24,G+1,8);puff(p,k-9,x+12,G+1,8,FX_C.snow,3);star(p,k-28,x-16,G+1,9,FX_C.warm);for(const t of[17,22,28,30,32])cough(x-36,G-4,k-t,1);
        // the wind from above drives the snow away on all sides
        if(k>=30&&k<54){const n=k-30;for(let i=0;i<16;i++){const u=((n*1.7+i*5)%26)/26,d=i%2?1:-1;p(x-6+d*(8+u*46),G+1-Math.sin(u*3)*4*(i%3),u<.6?'#ffffff':'#c9d4f6');p(x-5+d*(8+u*46),G+1-Math.sin(u*3)*4*(i%3),'#c9d4f6')}for(const t of[31,35,39,43]){puff(p,k-t,x-26-(t-31)*2,G+1,5,FX_C.snow,t);puff(p,k-t,x+18+(t-31)*2,G+1,5,FX_C.snow,t+1)}}
        // a horn that turns this fast is a propeller
        if(k>=36&&k<60){const P=tip(pose('escape',k)),n=k%3;for(let i=0;i<34;i++){const a=i/34*TAU;if((i+n*3)%9<5){const X=P[0]+Math.cos(a)*22,Y=P[1]+22+Math.sin(a)*4.5;p(X,Y,(i+n*3)%9<2?'#ffffff':'#b9c6ee')}}}
        for(const t of[40,44,48]){const q=pose('escape',t),P=pipe(q);cough(...P,k-t,1)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[5][0],dx:8},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
