'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Oven-glove duo: a comedy act. The red one is the fool, and believes every word it says. The blue one is the straight man, and puts it right with
// a thumb. They are both left gloves; no oven has ever been able to use them, so they went on the stage. Every act ends with a clap.
{
  const C={red:['#74102e','#c8283c','#f85c54','#ffac94'],blue:['#122c68','#225cb0','#4892e6','#a0d8ff'],cuff:['#8c7ca0','#cfc4d6','#fbf4ea','#ffffff'],gold:['#8a4a12','#e09a1c','#ffd040','#fff4b0'],tie:['#1a1230','#30244c','#54447c','#a090d0'],ink:'#1c0c1c',w:'#ffffff',mouth:'#58101c',tongue:'#ff8a9c',pink:'#ff94a0',cheek:'#8cb4ff'};
  const W=210,H=150,CX=112,GR=128,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  const E={open:['.kkkk.','kwwwwk','kkkwwk','kkkwwk','kkkwwk','.kkkk.'],wide:['.kkkk.','kwwwwk','kwwwwk','kwkkwk','kwkkwk','kwwwwk','.kkkk.'],shut:['......','......','......','k....k','.kkkk.','......'],happy:['......','.kkkk.','k....k','......','......','......'],half:['......','kkkkkk','kBBBBk','kkkwwk','kkkwwk','.kkkk.'],xl:['kk....','..kk..','....kk','..kk..','kk....','......'],xr:['....kk','..kk..','kk....','..kk..','....kk','......'],up:['.kkkk.','kwkkwk','kwkkwk','kwwwwk','kwwwwk','.kkkk.'],side:['.kkkk.','kwwwwk','kwwkkk','kwwkkk','kwwkkk','.kkkk.'],down:['.kkkk.','kwwwwk','kwwwwk','kwkkwk','kwkkwk','.kkkk.'],love:['......','kk..kk','kkkkkk','.kkkk.','..kk..','......']};
  // one glove. who: 0 the fool, 1 the straight man. t: the thumb, [which way it points, how far]
  function glove(S,who,g){const{x=0,h=0,rot=0,sq=0,bend=0,t=[20,1],eyes='open',mo=0,brow=0,z=1,look=0,back=0}=g,w=84,B=pxSheet(w,w),cx=44,fy=74,ky=1-sq,kx=1+sq*.7,r=who?C.blue:C.red;
    const bx=v=>cx+bend*Math.pow(Math.max(0,v-6)/36,1.6)*9,P=(a,v)=>[bx(v)+a*kx,fy-v*ky],inv=(X,Y)=>{const v=(fy-Y)/ky;return[(X-bx(v))/kx,v]};
    // the loop it hangs by
    {const o=[],[a,b]=P(12.5,5);for(let i=0;i<22;i++){const q=i/22*TAU;o.push([a+2.6+Math.cos(q)*3,b+2+Math.sin(q)*3.6,C.gold[Math.sin(q)<0?2:1]])}B.part(o,1)}
    const cloth=(X,Y,k,nx)=>{const[a,v]=inv(X,Y);if(who){const m=Math.abs(((a+v+60)%10+10)%10-5),n=Math.abs(((a-v+100)%10+10)%10-5);if(m<.55||n<.55)return r[Math.max(0,k-1)];if(m>4.2&&n>4.2&&k===2)return r[3]}else{const j=Math.round((v-1)/9.5),i=Math.round((a+(j%2?5:0))/10),da=a-(i*10-(j%2?5:0)),dv=v-1-j*9.5;if(da*da+dv*dv<4.6&&!(Math.abs(a+1)<9&&v>18&&v<37))return k>0?(k>1?C.w:'#ffc4bc'):C.red[1]}return null};
    // thumb first: it is sewn on at the side
    {const a=[-8.5,17],q=t[0]*D,L=[];for(let i=0;i<=4;i++){const u=i/4,d=15*t[1]*u,c=q*(.45+u*.55);const[X,Y]=P(a[0]-Math.cos(c)*d,a[1]+Math.sin(c)*d);L.push([X,Y,5.8-u*.3,5.6-u*.2,r,u*2])}B.blob(L,1,cloth)}
    const M=[[0,14,12,9],[0,22,13,10],[.6,30,13.2,10],[-3.4,35.5,9.4,8.6],[4.6,35.5,9.4,8.6],[.8,37.5,10,8]].map(([a,v,p,q])=>[...P(a,v),p*kx,q*ky,r,1]);B.blob(M,1,cloth);
    // where the thumb is sewn: a seam, so that it belongs
    {const o=[];for(let i=0;i<9;i+=2){const[X,Y]=P(-9.6+i*.1+Math.sin(i/8*3)*1.6,12+i*1.3);o.push([X,Y,r[0]],[X,Y-1,r[0]])}B.part(o,0)}
    if(!back){const fx=look*1-1.2,put=(rows,a,v)=>{const[X,Y]=P(a,v);B.map(rows,{k:C.ink,w:C.w,B:r[1]},Z(X-rows[0].length/2),Z(Y-3),0)};
      const e=eyes==='x'?['xl','xr']:eyes==='goof'?['side','open']:[eyes,eyes];put(E[e[0]],-4.6+fx,31);put(E[e[1]],4.2+fx,31);
      if(who){const o=[];for(const s of[-1,1]){const[X,Y]=P(s*4.4-.2+fx,31);// spectacles
          for(let i=-4;i<=3;i++)o.push([X+i,Y-4,C.ink],[X+i,Y+4,C.ink]);for(let j=-3;j<=3;j++)o.push([X-5,Y+j,C.ink],[X+4,Y+j,C.ink]);
          for(let i=-4;i<=3;i++)for(const d of[0,1])o.push([X+i,Y-7+d-brow*(i*s<0?-.45:.45)*Math.abs(i),C.ink])}B.part(o,0)}
      else{const o=[];for(const s of[-1,1])for(let i=-2;i<=2;i++){const[X,Y]=P(s*4.4+fx+i,36.5+brow*1.4+(s>0?1:0)-Math.abs(i)*.4);o.push([X,Y,C.ink])}B.part(o,0)}
      const[mx,my]=P(-.4+fx,22.5),o=[];if(mo>.6){const w2=who?4:4.8;for(let j=0;j<=mo;j++)for(let i=-w2;i<=w2;i++){const n=(i/w2)**2+((j-(who?mo/2:0))/(who?mo/2+.8:mo+.6))**2;if(n<=1)o.push([mx+i,my-1+j,j>mo-2.2?C.tongue:C.mouth])}if(!who)o.push([mx-1,my-1,C.w],[mx,my-1,C.w],[mx-1,my,C.w],[mx,my,C.w])}
        else if(who)for(let i=-3;i<=3;i++)o.push([mx+i,my+(Math.abs(i)>2?1:0),C.ink]);else{for(let i=-4;i<=4;i++)o.push([mx+i,my-(Math.abs(i)>3?2:Math.abs(i)>2?1:0),C.ink]);for(const[a,b]of[[1,1],[2,1],[1,2],[2,2],[3,1]])o.push([mx+a,my+b,C.tongue])}
        for(const s of[-9,7])for(const[a,b]of[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]])o.push([mx+s+a,my-3+b,who?C.cheek:C.pink]);B.part(o,0)}
    // the cuff, and the bow tie of the profession
    {const o=[];for(let v=0;v<=9;v+=.5)for(let a=-13;a<=13;a+=.5){const e=12.2+(v<3?1:0)+Math.sin(v*.7)*.4;if(Math.abs(a)>e)continue;const[X,Y]=P(a,v+(v<1?Math.abs(Math.sin(a*.8)):0)),k=a<-8?3:a<5?2:a<10?1:0;o.push([X,Y,v>3.4&&v<6?r[Math.min(3,k)]:Math.abs((a+40)%5)<.5&&k>0?C.cuff[k-1]:C.cuff[k]])}B.part(o,1);
      const[a,b]=P(-1.4,11.4),c=who?C.tie:C.gold;for(const s of[-1,1])pxPoly(B,[[a,b],[a+s*7,b-4],[a+s*7,b+4]],(u,v)=>c[v<b-1?3:v<b+2?2:1],1);B.blob([[a,b,2.2,2.2,c]],1)}
    // set it on the stage
    const X0=CX+x,Y0=GR-h-20*z,q=-rot*D,c=Math.cos(q)/z,s=Math.sin(q)/z,R=52*z,pv=fy-20;
    if(!Z(rot)&&z===1){const dx=Z(X0-cx),dy=Z(GR-h-fy);B.g.forEach((l,j)=>{const y=j+dy;if(y>0&&y<H-1)l.forEach((v,i)=>{const X=i+dx;if(v&&X>0&&X<W-1)S.g[y][X]=v})})}
    else for(let j=Math.max(1,Z(Y0-R));j<Math.min(H-1,Y0+R);j++)for(let i=Math.max(1,Z(X0-R));i<Math.min(W-1,X0+R);i++){const u=i-X0,v=j-Y0,l=B.g[Z(pv+u*s+v*c)],k=l&&l[Z(cx+u*c-v*s)];if(k)S.g[j][i]=k}}
  function draw(p){const S=pxSheet(W,H);const l=[[1,p.S],[0,p.F]];if(p.order)l.reverse();for(const[w,g]of l)glove(S,w,g);return S.done()}
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const F0={x:-16,h:0,rot:0,sq:0,bend:0,t:[40,1.05],eyes:'open',mo:0,brow:0,z:1,look:0},S0={x:17,h:0,rot:0,sq:0,bend:0,t:[42,1],eyes:'open',mo:0,brow:0,z:1,look:0};
  // each keyframe says what the two of them do: [fool, straight man, the rest], ticks, ease
  const both=(a,b,u)=>{const o={};for(const j in b)o[j]=u>=1||j==='eyes'?b[j]:mix(a[j],b[j],u);return o};
  const track=keys=>{const out=[];let last={dx:0,F:F0,S:S0};for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const[a,b,c={}]=f?q(k,(k+1)/n):q,v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3;const o={dx:Z(lerp(from.dx,c.dx||0,u)),order:c.order||0,F:both(from.F,{...F0,...a},u),S:both(from.S,{...S0,...b},u)};last=o;out.push([o,1])}}return out};
  const hop=(k,n,hi=9)=>{const q=(k%n)/n,s=Math.sin(q*Math.PI);return{h:s*hi,sq:q<.12||q>.9?.14:-.07*s}};
  const br=(k,o=0)=>({sq:Math.sin((k+o)/24*TAU)*.022,bend:Math.sin((k+o)/24*TAU-.8)*.12});
  const LAND=24,SL=10,OVER=-(146-36),IDLE=74;
  const HF={x:-13,rot:16,h:5,eyes:'x',mo:5,t:[70,1.1],sq:-.05,bend:.5},HS={x:17,rot:24,h:3,eyes:'x',mo:5,t:[50,1.1],sq:.06,bend:.4,brow:-1};
  const M=MONSTERS.mittens={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:66,moves:{
    // on they come. One of them does not know where the stage stops
    arrive:track([[(k,u)=>[{...hop(k,6),eyes:'happy',mo:3,t:[40+k%6*8,1]},{...hop(k+3,6,7),eyes:'open',t:[-20,1]},{dx:88*(1-u)}],18],[(k,u)=>[{...hop(k,6),x:-15-30*u,eyes:'happy',mo:4,t:[60,1]},{sq:.04,eyes:'wide',brow:1,mo:k>2?3:0,t:[-10,1]}],8],[(k)=>[{x:-45,eyes:'up',t:[30,1]},{x:-14-k*2,rot:-14,eyes:'open',brow:2,t:[6,1.5]},{order:1}],3,2],[(k,u)=>[{x:-45+30*u,rot:24*Math.sin(u*3),eyes:'wide',mo:3,h:3*Math.sin(u*3)},{x:-18+33*u,rot:12*Math.sin(u*3),eyes:'shut',brow:2,t:[4,1.4]},{order:1}],6],[[{sq:.05},{sq:.05,brow:1}],2,1],[[{rot:-20,bend:-1.2,sq:.06,eyes:'shut',t:[-40,1]},{rot:-20,bend:-1.2,sq:.06,eyes:'shut',t:[-50,1]}],6,3],[[{...br(0),eyes:'happy'},{...br(6)}],4,3]]),
    // the fool explains something. It goes on. It is stopped
    idle:track([[k=>[{...br(k),eyes:k%24<3?'shut':'open'},{...br(k,6),eyes:'open'}],14,1],[k=>[{...br(k+14),t:[34+Math.sin(k*1.1)*26,1.05],mo:2.4+Math.sin(k*1.1)*2,eyes:k>12?'happy':'goof',rot:Math.sin(k*.55)*3,brow:.6},{...br(k+14,6),eyes:k<9?'side':'half',brow:k>13?1:0,look:k>4?-1:0}],22,3],[k=>[{...br(k+12),t:[82,1.15],mo:4,eyes:'love',rot:-7,brow:1,h:Math.abs(Math.sin(k*.8))*3},{sq:-.02,eyes:'half',brow:1.6,bend:.5,t:[62,1.1],rot:5}],8,3],
      [[{t:[78,1.15],mo:4,eyes:'love',rot:-5,brow:1,h:1},{x:16,rot:-5,bend:-.2,eyes:'shut',brow:2,mo:4,t:[8,1.5]},{order:1}],2,2],[[{x:-17,rot:-10,sq:.07,bend:-.8,eyes:'x',mo:3,t:[0,1]},{x:15,rot:-7,bend:-.4,eyes:'shut',brow:2,mo:4,t:[4,1.55]},{order:1}],5,4],[[{rot:-2,bend:.2,eyes:'wide',t:[24,1]},{eyes:'half',brow:1,rot:-1,t:[20,1.1]},{order:1}],6,6,'in'],[k=>[{...br(k+11),eyes:'happy'},{...br(k+11,6),eyes:k<6?'half':'open'}],17,6]]),
    // the best of their act; it needs one person from the audience
    attack:track([[k=>[{t:[50+Math.sin(k*1.6)*34,1.1],mo:4,eyes:'love',rot:-6,h:Math.abs(Math.sin(k))*3},{eyes:'half',brow:1.6,bend:.5,t:[64,1.1],rot:6}],6,2],[[{x:-18,rot:-16,sq:.12,bend:-1.2,eyes:'x',mo:3,t:[-20,1]},{x:11,rot:-10,bend:-.5,eyes:'shut',brow:2,mo:5,t:[2,1.6]},{order:1}],3,1],[[{sq:.24,eyes:'open',t:[-20,1]},{sq:.24,eyes:'open',brow:1,t:[-50,1]}],3,2],
      // up and over: one to each side of her
      [(k,u)=>[{x:lerp(-15,-24,u),h:Math.sin(u*2.9)*40,rot:-360*u,eyes:'wide',mo:4,sq:-.08,t:[60,1.1]},{x:lerp(15,33,u),h:Math.sin(u*3)*16,rot:-9,eyes:'open',brow:2,sq:-.06,t:[40,1.1]},{dx:lerp(0,OVER,u)}],7],[k=>[{x:-25,rot:-17,eyes:'happy',mo:4,z:1.12,t:[62,1.15],sq:k?-.05:.12},{x:35,rot:24,eyes:'open',brow:2,mo:2,z:1.12,t:[62,1.15],sq:k?-.05:.12},{dx:OVER}],4,1],[[{x:-18,rot:-4,z:1.16,eyes:'shut',mo:4,t:[50,1.1]},{x:26,rot:4,z:1.16,eyes:'shut',brow:2,t:[40,1.1]},{dx:OVER}],1],
      [k=>[{x:-13-(k<2?0:k%2),rot:5,bend:.35,z:1.2,sq:k<1?-.12:-.06,eyes:'shut',mo:3,t:[80,1]},{x:15+(k<2?0:k%2),rot:-5,bend:-.35,z:1.2,sq:k<1?-.12:-.06,eyes:'shut',brow:2,t:[80,.7]},{dx:OVER}],6,1],[[{x:-24,rot:-14,z:1.1,eyes:'happy',mo:4,t:[80,1.1]},{x:35,rot:16,z:1.1,eyes:'happy',t:[-30,1]},{dx:OVER}],3,2],
      [(k,u)=>[{x:lerp(-24,-16,u),h:Math.sin(u*3.1)*44,rot:360*u,eyes:'happy',mo:4,t:[70,1.1]},{x:lerp(35,15,u),h:Math.abs(Math.sin(u*6.2))*11,rot:4,eyes:'shut',t:[-20,1]},{dx:OVER*(1-u)}],8],[[{sq:.1,rot:-14,bend:-1,eyes:'shut',t:[-30,1]},{sq:.08,rot:-14,bend:-1,eyes:'shut',t:[-50,1]}],2,1],[[{...br(0),eyes:'happy'},{...br(6)}],2,2]]),
    hurt:track([[[HF,HS],2],[[{...HF,x:-8,rot:20,sq:.1,h:2},{...HS,x:14,rot:-6,sq:.08,h:0}],2,1],[[{...HF,x:-17,rot:-12,h:0,mo:2},{...HS,x:18,rot:9,h:0,mo:2}],3,2],[[{eyes:'goof',rot:5},{eyes:'wide',brow:-1}],2,1],[[{...br(0)},{...br(6)}],3,2]]).map(([q,n],i)=>[{...q,dx:[7,7,11,11,9,8,6,4,2,1,1,0][i]},n]),
    // whose fault was that? Then the bow, and the wrong way out
    escape:track([[[HF,HS,{dx:7}],3],[[{...HF,x:-9,rot:24,h:1,sq:.1},{...HS,x:14,rot:-8,h:0,sq:.1},{dx:9}],3,1],[k=>[{eyes:'shut',brow:-1,mo:k%4<2?4:1.5,t:[150,1.3],rot:4,bend:.3},{eyes:'open',brow:2,mo:k%4<2?1:4,t:[8+k%4*3,1.35],rot:-5},{dx:9}],10,3],[[{eyes:'side'},{eyes:'half',t:[-30,1]},{dx:9}],4,2],[[{rot:-20,bend:-1.2,sq:.06,eyes:'shut',t:[-40,1]},{rot:-20,bend:-1.2,sq:.06,eyes:'shut',t:[-50,1]},{dx:9}],7,3],[(k,u)=>[{...hop(k,5),x:-15-26*u,eyes:'happy',mo:4,t:[60+k%5*7,1.1]},{...hop(k,5,6),x:15+20*u,eyes:'open',t:[-20,1]},{dx:9}],10],[[{x:-41,eyes:'happy',mo:3,t:[76,1.1]},{x:35,eyes:'side',brow:1,sq:.05,t:[-20,1]},{dx:9}],3,1],
      [(k,u)=>[{x:-41,eyes:'happy',mo:3,t:[76,1.1]},{...hop(k,5),x:35-56*u,eyes:'open',brow:2,t:[10,1.3]},{dx:9,order:1}],5],[(k,u)=>[{x:-38+4*u,rot:26*u,h:2,eyes:'wide',mo:4,t:[60,1.1]},{x:-14+4*u,rot:14,eyes:'shut',brow:2,t:[4,1.45],...hop(k,5,5)},{dx:Z(9+20*u),order:1}],5],[(k,u)=>[{x:-34,rot:26+Math.sin(k*1.2)*5,h:2,eyes:'happy',mo:4,t:[60+Math.sin(k*1.5)*34,1.2]},{x:-10,rot:14,eyes:'shut',brow:2,t:[4,1.45],...hop(k,5,6)},{dx:Z(29+125*u**1.3),order:1}],15],[[{x:0},{x:20},{dx:240}],2]])
  },fx(p,mv,k,T){const{x,G,puff,star,bits,ring,glint,FX_C}=T,hx=36,pose=(m,t)=>{const l=M.moves[m];return l[clamp(t,0,l.length-1)][0]};
      const say=(X,Y,s,t,c='#ffffff')=>{for(let i=0;i<3;i++)for(let q=0;q<4;q++){const a=(i-1)*.55,d=q+(t%4<2?0:2);p(X+s*Math.cos(a)*d,Y+Math.sin(a)*d,c);p(X+s*Math.cos(a)*d,Y+Math.sin(a)*d+1,'#c0a8b8')}};
      // what the fool is talking about, in a balloon: a fish wearing a hat
      const FISH=['....rr.....','...rrrr....','..kkkkkk..k','.kbbbbbbkkb','kbwkbbbbbbk','kbkkbbbbkkb','.kbbbbbk..k','..kkkkk....'];
      const balloon=(X,Y,u)=>{const w=10*u,h=8*u;for(let j=-h-1;j<=h+1;j++)for(let i=-w-1;i<=w+1;i++){const d=(i/(w+1))**4+(j/(h+1))**4,e=(i/w)**4+(j/h)**4;if(d<=1)p(X+i,Y+j,e<=1?'#ffffff':'#4a3458')}if(u>.8){for(let i=0;i<5;i++){p(X+5-i*.2+i*.6,Y+h+i,'#ffffff');p(X+7+i*.4,Y+h+i,'#4a3458');p(X+4+i*.7,Y+h+1+i,'#4a3458')}FISH.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')p(X-5+i,Y-4+j,{k:'#1c3a6c',b:'#58b8f0',w:'#ffffff',r:'#e8384c'}[c])}))}};
      // thumb meets head
      const slap=(t,X,Y)=>{if(t<0||t>7)return;star(p,t,X,Y,11,C.gold);for(let i=0;i<5;i++){const a=2.2+i*.45,d=9+t*2.6;for(let q=0;q<5-t*.5;q++)p(X+Math.cos(a)*(d+q),Y-Math.sin(a)*(d+q)*.9,'#ffffff')}};
      const feet=(hops,t0,X)=>{};
      const fluff=(t,X,Y,n,s)=>{if(t<0||t>15)return;for(let i=0;i<n;i++){const a=fxRand(i,s)*TAU,v=(1.2+fxRand(i,s+1)*2.6)*(1-Math.exp(-t*.4))*4,X0=X+Math.cos(a)*v,Y0=Y+Math.sin(a)*v*.7+t*t*.05,c=i%3?C.cuff:i%2?C.red:C.blue;for(const[e,f]of t<9?[[0,0],[1,0],[0,1],[1,1],[-1,0],[0,-1]]:[[0,0],[1,0]])p(X0+e,Y0+f,c[e+f<0?3:e+f<1?2:1])}};
      if(mv==='arrive'){if(k<18&&k%6===5||k<18&&k%6===2)puff(p,0,x+88*(1-k/18)+(k%6===5?-15:15),G,5);for(const t of[5,11,17])puff(p,k-t,x+88*(1-t/18)-15,G,5,FX_C.snow,3);if(k===27||k===28)glint(p,k-26,x-20,G-30,3);if(k>=29&&k<35)for(let i=0;i<4;i++)for(let q=0;q<7;q++)p(x-52+30*(k-29)/6+q,G-12-i*8,'#ffffff');
        // applause: small paper stars
        if(k>=36)bits(p,k-36,x,G-56,14,['#ffd040','#f85c54','#4892e6','#ffffff'],{sp:2.4,up:2,seed:6,life:12})}
      if(mv==='idle'){const t=k%IDLE;if(t>=16&&t<44){const u=t<19?(t-15)/4:t>41?(44-t)/3:1;if(u>.2)balloon(x-29,G-60+Math.sin(t*.3)*1,u)}slap(t-46,x-16,G-32);if(t>=44&&t<48)for(let i=0;i<8;i++)for(let q=0;q<4;q++){const a=i/8*TAU,d=8+(t-44)*7+q;p(x-29+Math.cos(a)*d,G-60+Math.sin(a)*d*.8,q<2?'#ffffff':'#c8b8d8')}}
      if(mv==='attack'){const q=pose(mv,k);if(k<6)balloon(x-29,G-61,Math.min(1,(k+1)/2.5));slap(k-6,x-16,G-36);if(k>=6&&k<9)for(let i=0;i<8;i++)for(let j=0;j<4;j++){const a=i/8*TAU,d=8+(k-6)*7+j;p(x-29+Math.cos(a)*d,G-60+Math.sin(a)*d*.8,j<2?'#ffffff':'#c8b8d8')}
        puff(p,k-12,x-18,G,8);puff(p,k-12,x+16,G,8,FX_C.snow,3);if(k>=12&&k<19)for(let i=0;i<5;i++)for(let j=0;j<12;j++)p(x+q.dx+q.S.x+18+j+i,G-10-q.S.h-i*8,'#ffffff');
        puff(p,k-19,hx-34,G,8);puff(p,k-19,hx+38,G,8);
        // the two palms come in from both sides, so they stand before her
        if(k>=LAND-1&&k<LAND+6){const g=(M.kept=M.kept||new Map()).get(q)||M.kept.set(q,draw(q)).get(q);for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(g[j][i])p(x+q.dx-CX+i,G+2-GR+j,g[j][i])}
        if(k>=19&&k<LAND)for(const s of[-1,1])for(let i=0;i<4;i++)for(let j=0;j<6;j++)p(hx+s*(16-(k-19)*1.5+j),G-10-i*10,'#ffffff');
        const t=k-LAND;star(p,t,hx+1,G-30,22,C.gold);ring(p,t,hx+1,G-26,20,58,FX_C.snow,.6,8);if(t>=0&&t<7)for(let i=0;i<14;i++){const a=i/14*TAU,d=26+t*6;for(let j=0;j<9-t;j++){const X=hx+1+Math.cos(a)*(d+j),Y=G-28+Math.sin(a)*(d+j)*.8;if(Y<G+3){p(X,Y,i%2?'#ffffff':C.gold[2]);p(X+1,Y,i%2?'#ffffff':C.gold[1])}}}fluff(t,hx+1,G-28,26,14);
        if(k>=LAND+6&&k<LAND+16)for(let i=0;i<3;i++){const a=k*.5+i*TAU/3;star(p,(k+i)%3,hx+Math.cos(a)*12,G-46+Math.sin(a)*3,3,C.gold)}
        puff(p,k-LAND-17,x-15,G,8);puff(p,k-LAND-17,x+15,G,8,FX_C.snow,3)}
      if(mv==='hurt'||mv==='stun'){fluff(k,x-4,G-30,18,2);if(k>=2&&k<5)star(p,k-2,x+10,G-34,10,FX_C.snow);if(mv==='stun'&&k>3&&k<21)for(let i=0;i<4;i++){const a=k*.36+i*TAU/4,c=i%2?C.blue:C.red,X=x+8+Math.cos(a)*24,Y=G-60+Math.sin(a)*4;for(const[e,f]of[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2],[-1,1]])p(X+e,Y+f,c[e+f<2?3:2])}}
      if(mv==='escape'){fluff(k,x-4,G-30,20,2);star(p,k-3,x+12,G-34,10,FX_C.snow);if(k>=8&&k<16){say(x-8,G-24,-1,k);say(x+30,G-24,1,k+2)}if(k>=21&&k<30)bits(p,k-20,x+6,G-58,16,['#ffd040','#f85c54','#4892e6','#ffffff'],{sp:2.4,up:2,seed:6,life:12});slap(k-46,x-30,G-30);const q=pose(mv,k);if(k>=52&&k<66&&k%5<3)puff(p,k%5,x+q.dx-10,G,6);if(k>=50&&k<66)for(let i=0;i<3;i++)for(let j=0;j<8;j++)p(x+q.dx-54-j,G-6-i*8,'#ffffff')}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[4][0],dx:6,F:{...h[4][0].F,rot:-8},S:{...h[4][0].S,rot:8}},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
