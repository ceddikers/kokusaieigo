'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Lava snail: other snails carry a house. This one carries a volcano, with two trees and some snow on it, and it is very careful,
// because it is a polite animal and the volcano is not. It goes slowly. It breathes slowly. And then, every time, in company: that.
{
  const C={skin:['#17566c','#2f9c9a','#7edcc0','#e2fff0'],red:['#7c1f3e','#d2465a','#ff8a78','#ffd4b4'],foot:['#8a4a3a','#e09a5e','#ffd48e','#fff4c8'],rock:['#33253f','#5e4a66','#94808f','#d9c8c4'],warm:['#5a2430','#96443c','#d8714a','#ffb070'],lava:['#8e2318','#e2511c','#ff9a2c','#ffd84e','#fffbd0'],snow:['#8f9fd6','#c9d8f4','#f2f7ff','#ffffff'],pine:['#12402f','#1f7248','#48ac60','#a8e48a'],white:['#a9b0d6','#e4e8f8','#ffffff','#ffffff'],ink:'#1c1030',blush:'#ff7f9e'};
  const W=150,H=106,CX=75,GR=90,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
  const hex=(a,b,u)=>'#'+[1,3,5].map(i=>Z(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),u)).toString(16).padStart(2,'0')).join(''),HOT=[C.skin,['#4c6a2a','#98ac40','#dcdc70','#fffbd0'],['#8a4a1e','#e08a34','#ffc05c','#ffecb4'],['#86301e','#e2663a','#ff9c64','#ffdcb0'],C.red],SOOT=C.skin.map((c,i)=>hex(c,['#1c1428','#34283e','#564660','#8a7a90'][i],.8));
  // each eye says its own thing
  const EYE={sleepy:['..LLLLL..','.lLLLLLL.','lLLLLLLLL','LLLLLLLLL','kkkkkkkkk','wkkkwwwww','wkkkwwwww','.wkwwwww.','..wwwww..'],open:['..wwwww..','.wwwwwww.','wkkkwwwww','kkkkkwwww','kgkkkwwww','kkkkkwwww','wkkkwwwww','.wwwwwww.','..wwwww..'],shut:['..LLLLL..','.lLLLLLL.','lLLLLLLLL','LLLLLLLLL','LLLLLLLLL','kLLLLLLLk','.kkLLLkk.','.LLkkkLL.','..LLLLL..'],joy:['..LLLLL..','.lLLLLLL.','lLLkkkLLL','LkkLLLkkL','kLLLLLLLk','LLLLLLLLL','LLLLLLLLL','.LLLLLLL.','..LLLLL..'],
    wide:['..wwwww..','.wwwwwww.','wwwwwwwww','wwwkkwwww','wwwkkwwww','wwwwwwwww','wwwwwwwww','.wwwwwww.','..wwwww..'],up:['..wwkkk..','.wwkkkkk.','wwwkkgkkw','wwwwkkkww','wwwwwwwww','wwwwwwwww','wwwwwwwww','.wwwwwww.','..wwwww..'],away:['..LLLLL..','.lLLLLLL.','lLLLLLLLL','kkkkkkkkk','wwwwwwwww','wwwwwwkkk','wwwwwkkkk','.wwwwkkk.','..wwwww..'],
    tight:['..LLLLL..','.lLLLLLL.','kkLLLLLLL','LLkkkLLLL','LLLLLkkkL','LLkkkLLLL','kkLLLLLLL','.LLLLLLL.','..LLLLL..'],tight2:['..LLLLL..','.lLLLLLL.','lLLLLLLkk','LLLLkkkLL','LkkkLLLLL','LLLLkkkLL','LLLLLLLkk','.LLLLLLL.','..LLLLL..'],dizzy:['..wwwww..','.wkkkkkw.','wkwwwwwkw','wkwkkkwkw','wkwkwkwkw','wkwwwkwkw','wwkkkwwkw','.wwwwwkw.','..wwwww..']};
  const MOUTH={line:['kkkkk','....k'],smile:['k....','kk..k','.kkk.'],o:['.kk.','kmmk','kmmk','.kk.'],hold:['.kkkkk.','k.k.k.k','.kkkkk.'],wave:['.kk..k','k..kk.'],yell:['.kkkkk.','kmmmmmk','kmmmmmk','kmtttmk','.kkkkk.'],shy:['k..k..','.kk.k.'],sad:['.kkk.','k...k']};
  // a soft tube along a line of [x,y,r], lit from the upper left
  function tube(S,P,ramp,sep,paint){const n=P.length,near=new Map();for(let j=0;j<n-1;j++){const[ax,ay,ar]=P[j],[bx,by,br]=P[j+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,w=Math.max(ar,br);
      for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/l2),ex=x-ax-dx*t,ey=y-ay-dy*t,R=ar+(br-ar)*t,d=(ex*ex+ey*ey)/(R*R);if(d>1)continue;const k=y*W+x,o=near.get(k);if(o&&o[0]<=d)continue;near.set(k,[d,-.45*ex/R-.68*ey/R+.58*Math.sqrt(1-d),(j+t)/(n-1),x,y])}}
    const o=[];for(const[,l,q,x,y]of near.values()){const t=l>.8?3:l>.32?2:l>-.12?1:0;o.push([x,y,paint&&paint(q,t,x,y)||ramp[t]])}return S.part(o,sep)}
  // the volcano. heat 0..1 = how much it glows; flow = how far the lava has run
  const SH=41;
  function volcano(heat,flow){const T=pxSheet(80,84),bx=40,ty=25,o=[],half=y=>{const u=y/SH;return 7.6+16.2*Math.pow(u,.82)+-1.4*(Math.max(0,u-.8)*8)**2+(fxRand(y>>2,3)-.5)*1.6};
    for(let y=0;y<=SH;y++){const h=half(y);for(let x=-Math.ceil(h);x<=h;x++){const v=x/h;if(Math.abs(v)>1)continue;const z=Math.sqrt(1-v*v),ph=(y+5.5*v-4.4*z+10)/12.2,f=ph-Math.floor(ph),d=Math.abs(f-.5)*12.2,wd=1.5+heat*.9+Math.sin(x*.7+Math.floor(ph)*2)*.45;
        const ca=Math.floor((x+y*.35+60)/5.5),cb=Math.floor((y-x*.25+60)/5),l=-v*.62+z*.4-.12+(fxRand(ca*7+cb*31,5)-.5)*.62-(f<.5&&f>.3?.25:0)+(f>.62&&f<.8?.3:0);let t=l>.52?3:l>.12?2:l>-.38?1:0,c=C.rock[t];
        if(d<wd+1.6)c=C.warm[f<.5?Math.min(3,t+1):Math.max(0,t-1)];if(d<wd){const g=((x*2+Math.floor(ph)*9-Z(flow)+200)%9)<3?1:0,k=(d<wd*.45?3:2)+g-(z<.45?1:0)-(heat<0?2:0);c=C.lava[cl(k,0,4)]}
        // snow lies on the steps, where the lava does not get to
        else if(heat<.55&&f>.66&&f<.66+.12*(1+Math.sin(x*.55+y)*.5)&&v<.72&&y>9)c=C.snow[v<-.2?3:v<.4?2:1];
        o.push([bx+x,ty+y,c])}}
    T.part(o,0);
    // the crater, a little from above, with a lip that has run over
    T.blob([[bx,ty,9.6,3.8,C.rock]],1);const q=[];for(let j=-2;j<=2;j++)for(let i=-7;i<=7;i++)if((i/7.4)**2+(j/2.5)**2<=1)q.push([bx+i,ty+j,(i/7.4)**2+((j-.7)/2.5)**2>1&&j<0?C.warm[0]:C.lava[j<0?2:(i+Z(flow/2)+40)%6<2?4:3]]);T.part(q,0);
    for(const[i,l]of[[-6,5],[-3,8],[1,4],[4,9],[6,5]])for(let j=0;j<l+heat*4;j++)T.part([[bx+i,ty+2+j,C.lava[j<2?3:j<l*.7?2:1]],[bx+i+1,ty+2+j,C.lava[j<l*.6?2:1]]],0);
    const tree=(x,y,n)=>{for(let j=0;j<n;j++){const w=(j%3)*.8+j*.3+.4;for(let i=-Math.floor(w);i<=w;i++)T.part([[x+i,y-n+j,j%3===0&&i<=0?C.snow[3]:i<0?C.pine[2]:C.pine[1]]],0)}T.part([[x,y,'#6a3c26'],[x,y+1,'#6a3c26']],0)};tree(bx-15,ty+26,9);tree(bx-10,ty+23,7);tree(bx+16,ty+31,8);
    return T}
  const KEEP=new Map(),kept=(h,f)=>{h=Z(h*4)/4;f=Z(f)%9;const k=h+'/'+f;if(!KEEP.has(k))KEEP.set(k,volcano(h,f));return KEEP.get(k)};
  function draw(p){
    const{out=1,sink=0,ph=0,sq=0,head=[0,0],hr=0,big=0,red=0,soot=0,stalk=[0,0],bend=[0,0],eyes=['sleepy','sleepy'],mouth='line',blush=0,heat=0,flow=0,st=0,kx=1,ky=1,sx=0,sy=0,lie=0}=p,S=pxSheet(W,H),X=CX,G=GR+sink,at=(a,b)=>[X+a,G+b],K=soot?SOOT:HOT[Z(cl(red)*4)];
    const hx=lerp(2,-27+head[0],out),hy=lerp(-9,-23+head[1],out)+sq*5,r=(8.8+big*2.4)*(.35+.65*Math.min(1,out*1.4));
    const eye=(i)=>{const s=i?1:0,L=(12+stalk[i])*out,a=(-100+s*26+bend[i])*D,b=[hx-5+s*8,hy-5-big],m=[b[0]+Math.cos(a)*L*.55+bend[i]*.05,b[1]+Math.sin(a)*L*.55],e=[b[0]+Math.cos(a)*L,b[1]+Math.sin(a)*L];tube(S,[[X+b[0],G+b[1],2.7],[X+m[0],G+m[1],2],[X+e[0],G+e[1]+3,2.3]],K,1);
        const ex=Z(X+e[0]),ey=Z(G+e[1]);S.blob([[ex,ey,5.6,5.4,C.white]],1).map(EYE[eyes[i]],{k:C.ink,w:'#ffffff',g:'#ffffff',L:K[2],l:K[3]},ex-4,ey-4)};
    if(out>.25)eye(1);
    // the volcano behind the neck, in front of the tail
    if(out>.06){const T=[[43,-1,.8],[34,-3,2.6],[24,-6,5.4],[10,-7,6.8],[-8,-7,7],[-19,-8,7],[-25,-14,6.6]].map(([a,b,q])=>[X+lerp(4,a,out),G+b+sq*2,q*(.5+.5*out)]);tube(S,[...T,[X+hx,G+hy+3,r*.8]],K,1,(q,t,x,y)=>y>G-4&&t<3?null:(Z(x)*3+Z(y)*7)%31===0&&t>0?K[t-1]:null);
      // the foot: a pale frill that ripples along the ground, lit from under
      const f=[],x0=lerp(4,-31,out),x1=lerp(4,42,out);for(let i=x0;i<=x1;i++){const w=Math.sin(i*.5+ph),u=(i-x0)/(x1-x0+.01),t=Math.min(1,u*9,(1-u)*5),h=1+3*t+(w>.2?1:0)*t;for(let j=-Z(h);j<=1;j++)f.push([X+i,G+j,j>0?C.lava[w>-.5?3:2]:j===0?K[1]:j===-Z(h)?K[3]:K[w>-.75?2:1]])}S.part(f,1)}
    {const V=kept(heat,flow),o=[],c=Math.cos(st*D),s=Math.sin(st*D),px=X+5+sx,py=G-10*Math.min(1,out)+sq*3+sy;for(let y=1;y<Math.min(H-1,GR+2);y++)for(let x=1;x<W-1;x++){const dx=x-px,dy=y-(py-lie),a=(dx*c+dy*s)/kx,b=(-dx*s+dy*c)/ky,q=V.g[Z(66+b)]&&V.g[Z(66+b)][Z(40+a)];if(q)o.push([x,y,q])}S.part(o,1)}
    // its collar, holding on to the mountain
    if(out>.5&&!lie){const n=[];for(let a=0;a<=10;a++){const u=a/5-1;n.push([X+5+sx*.6+u*22*kx,G-10.5+sq*2+(1-u*u)*2.6,2.7])}tube(S,n,K,1)}
    if(out>.25){// the head
      const E=pxSheet(W,H);E.blob([[X+hx,G+hy,r+.6,r,K],[X+hx+1,G+hy+4,r-1,r*.8,K]],0);
      const cx=Z(X+hx-2),cy=Z(G+hy+1);if(blush>0||red>.3)for(const a of[-6,5])E.blob([[cx+a,cy+1,2.4+blush*.6,1.7+blush*.4,[C.blush,C.blush,C.blush,'#ffb4c0']]],0);else for(const a of[-6,5])E.part([[cx+a,cy+1,K[1]],[cx+a+1,cy+1,K[1]]],0);
      if(big>.4)for(const a of[-6.5,5.5])E.blob([[cx+a,cy+2,4.4*big,3.6*big,K]],1);const m=MOUTH[mouth];E.map(m,{k:C.ink,m:'#701838',t:'#ff8a96'},cx-Z(m[0].length/2),cy+1-(m.length>3?1:0));
      // two small feelers, always moving a little
      for(const a of[-1,1]){const w=Math.sin(ph*.7+a)*1.4;E.limb([cx+a*4-1,cy+6],[cx+a*6-1+w*.6,cy+8.5],2.6,2.2,K,0)}
      S.lay(E,hr,X+hx,G+hy+4,1);eye(0)}
    if(sink)for(let y=GR+1;y<H;y++)S.g[y].fill(null);return S.done();
  }
  // ---- moves
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&a.length===b.length?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,out:1,sink:0,ph:0,sq:0,head:[0,0],hr:0,big:0,red:0,soot:0,stalk:[0,0],bend:[0,0],eyes:['sleepy','sleepy'],mouth:'line',blush:0,heat:0,flow:0,st:0,kx:1,ky:1,sx:0,sy:0,lie:0},SNAP='eyes mouth soot flow ph'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  const E=(a,b=a)=>[a,b],BOOM=20,LAND=28;
  const M=MONSTERS.lavasnail={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:72,moves:{
    // the snow bulges, cracks, and a mountain comes up. It smokes. It is a landscape. Then the landscape opens one eye
    arrive:track([[(k,u)=>({out:0,sink:62-10*u,sx:k%2,heat:.25}),8],[(k,u)=>({out:0,sink:52-52*u,sx:k%2?1.4:-1.4,ky:1.05,heat:.5}),9],[{out:0,ky:.88,kx:1.08,heat:.6},2,1],[{out:0,ky:1.04,kx:.98,heat:.4},3,2],[{out:0},8,2],[{out:.62,eyes:E('shut','shut'),stalk:[-4,-4]},4,4],[{out:.72,eyes:E('open','shut'),stalk:[3,-5]},7,2],[{out:.8,eyes:E('open','open'),stalk:[3,3]},5,2],[{out:1.06,eyes:E('open','sleepy'),head:[-2,1],mouth:'smile'},4,3],[{eyes:E('sleepy','sleepy'),mouth:'smile'},4,3]]),
    // one eye falls asleep. The other looks to see if anybody saw. And there: a small one got out
    idle:track([[k=>({ph:k*.5,flow:k*.6,bend:[Math.sin(k*.2)*3,Math.sin(k*.2+1)*3]}),16],[k=>({ph:8+k*.3,flow:9.6+k*.6,eyes:E('sleepy','shut'),bend:[0,14+k*1.4],stalk:[0,-1-k*.25],mouth:'line'}),10,3],[{eyes:E('up','shut'),bend:[4,28],stalk:[2,-4],flow:16},6,3],[{eyes:E('open','open'),stalk:[4,5],bend:[-4,4],big:.4,heat:.5,mouth:'hold',kx:1.04,ky:1.05,flow:18},4,2],[{eyes:E('wide','wide'),stalk:[6,7],mouth:'o',ky:.92,kx:1.05,heat:.6,flow:21,blush:.4},3,1],[{eyes:E('up','up'),stalk:[1,1],mouth:'wave',blush:1,flow:22},7,3],[k=>({eyes:E('away','away'),head:[1,2],bend:[10,16],stalk:[-3,-3],mouth:'shy',blush:1.6,flow:23+k*.5}),14,4],[k=>({eyes:E(k<3?'shut':'sleepy',k<3?'shut':'sleepy'),blush:.8*(1-k/6),flow:28}),6,4]]),
    // it holds it in. It holds it in. It goes red. It is not going to be able to hold it in
    attack:track([[{eyes:E('up','up'),stalk:[3,3],mouth:'wave',heat:.4,head:[0,-1]},4,2],[(k,u)=>({eyes:E('tight','tight2'),mouth:'hold',big:.5+u*.8,red:u,heat:.4+u*.6,flow:k*3,kx:1+u*.16,ky:1+u*.07+(k%2)*.02,sx:k%2?1.2:-1.2,head:[3+(k%2),5],stalk:[-4-u*3,-4-u*3],bend:[-6,8],sq:.4+u*.6}),12,3],[k=>({eyes:E('wide','wide'),mouth:'hold',big:1.5,red:1,heat:1,flow:40+k*4,kx:.9,ky:1.24,head:[1,3],stalk:[5,5],sx:k%2?1:-1}),4,1],
      [{eyes:E('tight','tight2'),mouth:'yell',red:.8,heat:1,kx:1.3,ky:.72,sq:1.5,head:[-4,3],stalk:[-3,-3],flow:60},2,1],[k=>({eyes:E('tight','tight2'),mouth:'yell',red:.6,heat:1,flow:62+k*4,kx:1.14+(k%2)*.05,ky:.86-(k%2)*.03,sq:1,head:[-3,2+(k%2)],stalk:[-1,-1],sx:k%2}),9,1],[{eyes:E('shut','shut'),mouth:'o',soot:1,heat:.5,ky:1.04,stalk:[2,2]},5,2],[{eyes:E('wide','shut'),mouth:'line',soot:1,heat:.3,stalk:[4,0]},4,1],[{eyes:E('wide','wide'),mouth:'line',soot:1,heat:.3,stalk:[4,4]},4,1],[{eyes:E('away','away'),head:[1,2],bend:[10,16],stalk:[-3,-3],mouth:'shy',blush:1.6,heat:.2},9,3],[{blush:.6},4,3]]),
    hurt:[[{...B0,dx:9,head:[7,-3],hr:22,eyes:E('tight','tight2'),mouth:'yell',stalk:[2,3],bend:[42,40],st:15,sx:3,heat:.75,ky:.95,kx:1.04},2],[{...B0,dx:12,head:[8,0],hr:16,eyes:E('dizzy','tight2'),mouth:'wave',stalk:[4,-3],bend:[52,22],st:10,sx:3,heat:.5},4],[{...B0,dx:7,head:[-2,4],hr:-8,eyes:E('dizzy','dizzy'),mouth:'wave',stalk:[-3,2],bend:[-22,-12],st:-7,sx:-1},3],[{...B0,dx:2,eyes:E('open','sleepy'),mouth:'sad',bend:[6,-4]},3]],
    // it runs for its life. You may watch it run. Then it thinks of something quicker, tips its house over, and holds it in no longer
    escape:track([[{dx:9,head:[7,-3],hr:22,eyes:E('tight','tight2'),mouth:'yell',bend:[42,40],stalk:[2,3],st:15,sx:3,heat:.75},3,1],[{dx:12,head:[8,0],hr:16,eyes:E('dizzy','wide'),mouth:'wave',stalk:[4,-3],bend:[52,22],st:9,sx:3,heat:.4},3,1],[(k,u)=>({dx:12+u*6,ph:-k*2.2,flow:k,eyes:E('open','open'),mouth:'yell',bend:[-4+Math.sin(k*1.3)*10,Math.sin(k*1.3)*10],stalk:[4,4],sq:Math.sin(k*1.6)*.5,head:[Math.sin(k*1.6)*1.4,0]}),14,2],[{dx:18,eyes:E('open','open'),mouth:'line',flow:14},5,2],[{dx:18,eyes:E('up','up'),mouth:'line',flow:15,heat:.4},5,1],[{dx:18,eyes:E('joy','joy'),mouth:'smile',blush:.8,heat:.4,stalk:[4,4]},4,1],
      [{dx:18,out:0,heat:.6,ky:.94,kx:1.05},3,3],[{dx:22,out:0,st:-84,lie:17,sx:10,heat:.8,sy:0},4,4,'in'],[k=>({dx:22+(k%2),out:0,st:-86,lie:17+(k%2),sx:10,heat:1,ky:.9-(k*.015),kx:1.08+k*.015,flow:k*3}),7,1],[(k,u)=>({dx:24+150*Math.pow(u,1.5),out:0,st:-88+Math.sin(k)*3,lie:18+u*7,sx:10,heat:1,ky:1.16,kx:.94,flow:k*4}),12,1],[{dx:200,out:0},3]]),
  },under(p,q,mx,G){// what it leaves on the snow: bright near its tail, then red, then a dark crust
      if(q.out<.3||q.rise)return;const n=34;for(let i=0;i<n;i++){const X=mx+20+i,h=1-i/n,w=1+(fxRand(i,4)>.4?1:0);for(let j=0;j<=w;j++)p(X,G+1+j,h>.72?C.lava[j?2:3]:h>.45?C.lava[(i+j)%3?1:2]:h>.2?((i*3+j)%5<2?C.lava[1]:'#6b2c3c'):(i+j)%3?'#7c6a8c':'#4c3a58')}},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,L=C.lava,FI=[L[1],L[2],L[3],L[4]],SM=['#4c405c','#7d6f8e','#b0a4bc','#e0d8e4'];
      const smoke=(t,X,Y,r,s,life=22)=>{if(t<0||t>life)return;const u=t/life,R=r*(.5+u*.9),cx=X+Math.sin(t*.25+s)*3+u*4,cy=Y-t*1.25;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++)if(i*i+j*j<=R*R&&fxRand(Z(cx+i)*31+Z(cy+j)*7,s)>(u-.3)*1.5)p(cx+i,cy+j,SM[i+j<-R*.6?3:i+j<R*.3?2:1])};
      // a molten stone with its tail
      const bomb=(X,Y,r,vx,vy,s)=>{const l=Math.hypot(vx,vy)||1;for(let q=11;q>=0;q--){const u=q/11,R=r*(1-u*.8);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++)if(i*i+j*j<=R*R&&(q<4||fxRand(q*9+i*3+j,s+k)>u*.6))p(X-vx/l*q*1.7+i,Y-vy/l*q*1.7+j,L[q<2?3:q<5?2:q<8?1:0])}for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+.6)p(X+i,Y+j,(i+1)*(i+1)+(j+1)*(j+1)<r*r*.3?L[4]:i*i+j*j<r*r*.55?L[3]:((i+j*3+s)%4===0)?'#7a2a2c':L[2])};
      const pool=(t,X,w)=>{if(t<0||t>26)return;for(let i=-w;i<=w;i++)for(let j=0;j<3;j++)if((i/w)**2+((j-1)/1.7)**2<=1&&fxRand(i+40,j)>(t-16)/10){const h=t+Math.abs(i)*1.1+j*2;p(X+i,G+1+j,h<7?L[4]:h<12?L[3]:h<17?L[2]:h<22?L[1]:'#6b2c3c')}};
      const top=(o=0)=>[x+5+o,G-51];
      if(mv==='arrive'){if(k<17){const w=10+Math.min(16,k*1.6);for(let i=-w;i<=w;i++){const e=(2+Math.min(7,k*.8))*(1-(i/w)**2)*(1+Math.sin(i+k)*.12);for(let j=-1;j<e;j++)p(x+5+i,G+1-j,fxRand(i+50,j+3)>.86?C.rock[1]:e-j<1.6?'#ffffff':i<0?'#e8eefc':'#b8c4e8')}
          for(const s of[-1,1])for(let i=0;i<Math.min(26,k*3);i++)p(x+5+s*(w+i),G+2+((i*7)%5>2?1:0),L[i<k?2:1])}for(let i=0;i<5;i++)puff(p,k-6-i*2,x+5+(i%2?1:-1)*(20+i*2),G,7,FX_C.snow,i);bits(p,k-8,x+5,G-8,16,C.rock,{sp:3,up:2.4,seed:3});bits(p,k-12,x+5,G-10,16,C.rock,{sp:3.4,up:2.6,seed:8});puff(p,k-17,x-18,G,9);puff(p,k-17,x+28,G,9,FX_C.snow,4);ring(p,k-17,x+5,G+1,18,56,FX_C.snow,.24,9);
        for(let i=0;i<5;i++)smoke(k-15-i*7,...top(),5.4,i);for(let i=0;i<9;i++){const t=k-11-i*2,X=x-18+i*5;if(t>=0&&t<7)p(X,G-30+t*5,'#ffffff'),p(X+1,G-30+t*5,'#c9d8f4')}}
      if(mv==='idle'){const n=M.moves.idle.length,t=k%n;for(let i=0;i<4;i++){const u=(k+i*16.5)%n;smoke(u,...top(),5,i,22)}const b=t-37;if(b>=0&&b<14){const X=x+5-b*2.2,Y=G-54-b*4.4+b*b*.62;if(Y<G)bomb(X,Y,1.6,-2.2,-4.4+b*1.24,2);bits(p,b,...top(),8,FI,{sp:2,up:2.4,seed:4,life:9})}pool(b-13,x-25,3);puff(p,b-13,x-25,G,3,SM)}
      if(mv==='attack'){for(let i=0;i<8;i++){const t=(k-4-i*1.7);if(k<BOOM)smoke(t,...top((i%3-1)*3),2.4+i*.3,i,10)}if(k>=6&&k<BOOM)for(let i=0;i<8;i++){const a=fxRand(i,k>>1)*3.14+3.14;for(let q=0;q<4;q++)p(x+5+Math.cos(a)*(30+q),G-26+Math.sin(a)*(30+q),q<2?'#ffffff':'#ffd84e')}
        if(k>=8&&k<BOOM)for(let i=0;i<5;i++){const u=((k*.2+i*.2)%1);p(x-32+i*4,G-26-u*10,'#a8e8ff');p(x-32+i*4,G-25-u*10,'#ffffff')}
        // the eruption
        const e=k-BOOM,[tx,ty]=top();if(e>=0&&e<13){const h=e<1?34:e<9?64:64*(1-(e-9)/5),w0=e<2?9:7-e*.15;for(let j=0;j<h;j++){const u=j/h,w=w0*(.75+u*.9)+Math.sin(j*.45-e*2.2)*1.6;for(let i=-w;i<=w;i++){if(e>8&&fxRand(Z(i)+40,j)>1.5-(e-7)*.22)continue;const d=Math.abs(i)/w+(fxRand(Z(i)+j*3,e)-.5)*.3;p(tx+i,ty+(e<2?14:8)-j,L[d<.38?4:d<.65?3:d<.88?2:1])}}
          for(let i=0;i<34;i++){const a=-1.57+(fxRand(i,2)-.5)*2.1,v=3+fxRand(i,3)*4,t=e-fxRand(i,4)*5;if(t<0)continue;const X=tx+Math.cos(a)*v*t,Y=ty-14+Math.sin(a)*v*t*1.15+t*t*.36;if(Y<G)for(const[c,d]of[[0,0],[1,0],[0,1]])p(X+c,Y+d,L[t<3?4:t<6?3:t<9?2:1])}}
        star(p,e,tx,ty-2,17,FI);for(let i=0;i<7;i++)smoke(e-3-i*1.6,tx+(i%3-1)*8,ty-18-(i%2)*9,5.5,i+3,20);ring(p,e,x+3,G+2,20,64,FX_C.snow,.22,9);for(const s of[-1,1])puff(p,e,x+s*28,G,9,FX_C.snow,s+4);
        [[LAND,hx+44,4.4,40],[LAND+2,hx+62,3,34],[LAND+3,hx+30,3.4,52],[LAND+5,hx+76,2.6,26],[LAND+6,hx+52,2.4,60]].forEach(([t,X,r,h],i)=>{const t0=BOOM+(i>2?1:0),u=(k-t0)/(t-t0),Y1=i?G:G-22;if(u>=0&&u<1){const f=v=>[lerp(tx,X,v),lerp(ty,Y1,v)-Math.sin(v*3.14)*h],a=f(u),b=f(u-.04);bomb(...a,r,a[0]-b[0],a[1]-b[1],i)}
          star(p,k-t,X,Y1-2,i?9:16,FI);bits(p,k-t,X,Y1-4,i?12:26,FI,{sp:i?2.4:3.8,up:2.4,seed:i+4});pool(k-t-(i?0:2),X,i?5:9);puff(p,k-t-1,X,G,i?5:9,['#9aa0c8','#d2d6ee','#f4f6ff','#ffffff'],i+2);for(let q=0;q<2;q++)smoke(k-t-3-q*4,X+q*3,G-3,3,i+q,14)});
        if(k>30&&k<44)for(let i=0;i<2;i++)smoke(k-31-i*5,x-28+i*4,G-34,2.6,i,10)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<18){bits(p,k,x+16,G-48,22,FI,{sp:3.4,up:2.6,seed:2,life:13});bits(p,k,x,G-20,12,C.rock,{sp:3,seed:7});for(const[a,t]of[[-14,9],[26,10],[38,12]]){pool(k-t,x+a,3);puff(p,k-t,x+a,G,3,SM,a)}for(let i=0;i<3;i++)smoke(k-2-i*3,x+18,G-52,3,i,14)}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<4;i++){const a=k*.45+i*TAU/4;star(p,k%2,x-6+Math.cos(a)*15,G-52+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){for(let i=0;i<3;i++)puff(p,k-7-i*4,x-8-i,G,4,FX_C.snow,i);if(k>=7&&k<20)for(let i=0;i<4;i++){const u=((k*.16+i*.25)%1);p(x+6-20-u*9,G-36-i*3-u*6,'#a8e8ff');p(x+6-19-u*9,G-35-i*3-u*6,'#ffffff')}
        if(k>=25&&k<30)glint(p,k-25,x+2,G-50,5,FX_C.gold);puff(p,k-41,x+20,G,9);puff(p,k-41,x+44,G,9,FX_C.snow,3);
        // the rocket
        const e=k-45,q=M.moves.escape[Math.min(k,M.moves.escape.length-1)][0];if(k>=40&&e<4)for(let i=0;i<4;i++)smoke((k+i*3)%8,x-14,G-20,3,i,9);if(e>=3&&e<17){const X=146+q.dx-32,Y=G-18-(q.lie-17),l=Math.min(70,16+(e-3)*16);for(let j=0;j<l;j++){const u=j/l,w=6*(1-u*.75)+Math.sin(j*.6+k*2)*1.3;for(let i=-w;i<=w;i++)if(fxRand(j*3+Z(i),k)>u*.75){const d=Math.abs(i)/w+u*.8;p(X-j,Y+i,L[d<.4?4:d<.75?3:d<1.1?2:1])}}star(p,e-3,X,Y,16,FI)}
        for(let i=0;i<9;i++){puff(p,k-48-i,x+2+i*i*1.5,G,8,FX_C.snow,i);smoke(k-49-i,x-20+i*i*1.7,G-14,5,i,16);pool(k-49-i,x-4+i*12,7)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
