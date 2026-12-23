'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The ramen kraken: somebody once left a bowl of noodles for longer than three minutes. Much longer. It has two soy eggs to see with, it
// is a hundred years old, it is still hot, and it knows that it is delicious.
// arrive:  it makes itself. A bowl drops and wobbles, soup is poured, noodles fall in, egg, egg, fishcake. Then the eggs look at you.
// idle:    one arm wanders past its mouth, and it cannot help it: it slurps itself. It is very good. It is a little ashamed.
// whip:    the fishcake goes round and round overhead on its noodle like a sling, and then a long, long way; and is slurped back in.
// wave:    the whole bowl leans back, and back... and the sea comes over the edge. After that there is only a wet egg in an empty bowl.
// hurt:    everything jumps out of the soup, and most of it falls back in.
// escape:  it puts its own lid on, with a chopstick on top as one should, stands up on noodle legs and tiptoes home, to stay warm.
{
  const C={nood:['#a85f1c','#e6a434','#ffd66e','#fff3bc'],bowl:['#141d58','#22409c','#3f72d4','#8cc0fa'],gold:['#8a4a14','#dc8a20','#ffc83e','#fff2a6'],white:['#9a90b8','#d4cfe8','#f8f5fd','#ffffff'],soup:['#8a3e18','#c8702a','#eba148','#ffd890'],egg:['#b8743c','#e8b880','#fff0dc','#ffffff'],yolk:['#c8481a','#ff8a1e','#ffb838','#ffe890'],
    nori:['#0c1a1e','#16302c','#2a5042','#5a8a68'],pink:['#b03068','#f0609a','#ff96bc','#ffd0e0'],leek:['#1c6a3a','#48a848','#94dc5c','#e4ffb4'],pork:['#8a3a3c','#c8685a','#eca088','#ffd8bc'],lac:['#5a1028','#a81e34','#e2463e','#ff9a78'],ink:'#1a0f20'};
  const X0=146,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},fr=v=>v-Math.floor(v);
  const lit=(nx,ny,d)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-d));return l>.82?3:l>.32?2:l>-.12?1:0};
  // a round thing along a line of [x,y,radius]; f is a ramp, or (tone, how far along, which side -1..1)=>colour
  const rod=(T,P,f,sep=1)=>{const M=new Map(),fn=typeof f==='function'?f:t=>f[t];let s=0;for(let i=0;i<P.length-1;i++){const[ax,ay,ar]=P[i],[bx,by,br]=P[i+1],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w+1;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w+1;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/L/L),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=y*400+x,q=M.get(k);if(q&&q[0]<=d)continue;M.set(k,[d,x,y,fn(lit(ex,ey,d),s+L*t,(ex*-dy+ey*dx)/L,x,y)])}s+=L}
    return T.part([...M.values()].map(v=>[v[1],v[2],v[3]]),sep)};
  const oval=(T,x,y,rx,ry,f,sep=1)=>{const o=[];for(let j=-Math.ceil(ry);j<=ry+1;j++)for(let i=-Math.ceil(rx);i<=rx+1;i++){const a=i/rx,b=j/ry,d=a*a+b*b;if(d<=1){const c=typeof f==='function'?f(lit(a,b,d),a,b,d,x+i,y+j):f[lit(a,b,d)];if(c)o.push([x+i,y+j,c])}}return T.part(o,sep)};
  const spin=(S,B,a,px,py,qx,qy,sep=1,R=140)=>{const r=rad(-a),c=Math.cos(r),s=Math.sin(r),o=[];for(let y=Math.max(1,Math.floor(qy-R));y<Math.min(111,qy+R);y++)for(let x=Math.max(1,Math.floor(qx-R));x<Math.min(199,qx+R);x++){const u=x-qx,v=y-qy,g=B.g[Math.round(py+u*s+v*c)],k=g&&g[Math.round(px+u*c-v*s)];if(k)o.push([x,y,k])}S.part(o,sep)};
  const cub=(a,b,c,d,r,n=26)=>Array.from({length:n+1},(_,i)=>{const u=i/n,v=1-u;return[v**3*a[0]+3*v*v*u*b[0]+3*v*u*u*c[0]+u**3*d[0],v**3*a[1]+3*v*v*u*b[1]+3*v*u*u*c[1]+u**3*d[1],r(u)]});
  // a noodle arm is four noodles twisted together
  const twist=(t,s,q)=>{const z=fr((q*.5+.5)*2.6+s*.055);return z<.17?C.nood[0]:C.nood[z<.42?Math.min(3,t+1):z>.8?Math.max(0,t-1)||1:t]};
  const naruto=(T,x,y,r,a,sx=1)=>{const o=[];for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++){const u=i/sx,g=Math.atan2(j,u)-a,d=Math.hypot(u,j),R=r+Math.cos(g*9)*1.1;if(d>R)continue;const s=fr((g/TAU_)-d/r*1.25+4);o.push([x+i,y+j,d<r*.78&&d>.8&&s<.3?C.pink[i+j<0?2:1]:d>R-1.6?C.white[i+j<-r*.5?3:i+j>r*.5?0:1]:C.white[i+j<r*.7?3:2]])}T.part(o,1)};
  const spoon=(T,x,y,a)=>{const B=bossSheet();rod(B,[[100,56,2.4],[100,70,2.8]],C.white,1);B.part([[99,60],[100,60],[101,60],[99,62],[100,62],[101,62]].map(q=>[...q,C.bowl[2]]),0);oval(B,100,78,8,9.5,C.white);oval(B,100,79,6,7.4,(t,i,j,d)=>d>.7?C.white[j<0?0:3]:j>-.1?C.soup[j>.5?2:3]:C.white[1]);spin(T,B,a+180,100,54,x,y,1,34)};
  const sticks=(T,x,y,a,o)=>{for(const s of[-1,1]){const g=rad(a+s*o),c=Math.cos(g),n=Math.sin(g),w=[-n*s*1.8,c*s*1.8];rod(T,[[x-c*13+w[0],y-n*13+w[1],1.9],[x+c*31+w[0],y+n*31+w[1],1.1]],(t,q)=>q<5?C.gold[t]:q>5&&q<7?C.white[t]:q>36?C.lac[Math.max(0,t-1)]:C.lac[t],1)}};
  const MOUTH={flat:['.kkkk......kkkk.','kkkkkkkkkkkkkkkk','k...kkkkkkkk...k'],smile:['k..............k','kkk..........kkk','.kkkkkkkkkkkkkk.','..kwwwwwwwwwwk..','...kmmttttmmk...','....kkkkkkkk....'],open:['...kkkkkkkkkk...','.kkmmmmmmmmmmkk.','kmmmmmmmmmmmmmmk','kmmmmmmmmmmmmmmk','kmmmmttttttmmmmk','kmmmttttttttmmmk','.kkttttttttttkk.','...kkkkkkkkkk...'],slurp:['...kkkk...','..kwwwwk..','.kwkkkkwk.','.kwkmmkwk.','.kwkkkkwk.','..kwwwwk..','...kkkk...'],o:['...kkkk...','.kkmmmmkk.','.kmmmmmmk.','kmmmttmmmk','kmmttttmmk','.kttttttk.','..kkkkkk..'],wob:['..kkk....kkk...k','.kk.kk..kk.kk.kk','kk...kkkk...kkk.'],grit:['.kkkkkkkkkkkkkk.','kwwkwwkwwkwwkwwk','kwwkwwkwwkwwkwwk','kkkkkkkkkkkkkkkk','kwwkwwkwwkwwkwwk','.kkkkkkkkkkkkkk.']};
  const MK={k:C.ink,m:'#5c1420',t:'#ff8a78',w:C.nood[3]};
  // the bowl: how wide it is at height v (0 at the rim, 1 at the foot)
  const BW=v=>v<.86?47*Math.sqrt(1-Math.pow(v*.92,2.3))+1:20,RIM=59,FOOT=95;
  const KEY=['#######.','#.....#.','#.###.#.','#.#.#.#.','#.#...#.','#.#####.'];
  function draw(p){
    const{tilt,piv,sq,lvl,hh,hx,hr,eyes,lk,brow,mouth,e0,e1,a0,a1,a2,a3,na,sw,co,lid,leg,step,full,slop,gone,nood,loose}=p,S=bossSheet();if(gone)return S.done();
    const B=bossSheet(),X=X0,up=leg*13,ry=8.2,G=FOOT-up;
    const low=RIM+3+lvl*17,sr=43*(1-lvl*.34);
    // ---- the inside of the bowl, back to front
    oval(B,X,RIM-up,48,ry,(t,i,j,d)=>d>.86?C.gold[j<0?1:3]:C.white[j<-.3?0:1]);
    const arm=(T,b,a,n)=>{if(nood<.3)return;const f=[X+b[0]*(1-lvl*.4),low-up+b[1]],q=[X+a[0],94+a[1]-up*.6],g=rad(a[2]),L=Math.max(12,Math.hypot(q[0]-f[0],q[1]-f[1])*.42),w=Math.sin(sw*TAU_+n*1.9)*4;
      const P=cub(f,[f[0]+(q[0]-f[0])*.05+w+b[2],f[1]-L*1.15],[q[0]-Math.cos(g)*L*.8-w,q[1]-Math.sin(g)*L*.8],q,u=>mix(5.6,3.3,u)*Math.min(1,nood));rod(T,P,twist,1);return q};
    const curl=(T,q,a,s=1)=>{const g=rad(a),P=[];for(let i=0;i<=10;i++){const u=i/10,h=g+s*u*4.6,r=4.4*(1-u*.5);P.push([q[0]+Math.cos(g)*3+Math.cos(h-1.57*s)*r-Math.cos(g-1.57*s)*r,q[1]+Math.sin(g)*3+Math.sin(h-1.57*s)*r-Math.sin(g-1.57*s)*r,mix(3,1.5,u)])}rod(T,P,twist,1)};
    if(full){
      // behind the head: seaweed, the spoon, the fishcake
      if(lid<.7&&full>1){const h=hh*.9;B.part((()=>{const o=[];for(let j=0;j<38;j++)for(let i=0;i<21;i++){const x=X+20+i+j*.12+hx*.4,y=low-up-2-j*h;o.push([x,y,(i*5+j*3)%17===0?C.nori[3]:i<2||j>35?C.nori[2]:C.nori[(i+j*2)%7<2?2:1]])}return o})(),1)}
      if(lid<.7&&full>1&&loose<2.5){const q=arm(B,[27,-3,6],a1,1);if(loose!==1)spoon(B,q[0],q[1],a1[2]+90)}
      if(lid<.7&&full>1&&loose<2.5){if(a2[0]>-60){const q=arm(B,[-9,-5,-4],a2,2);curl(B,q,a2[2],1);if(p.fly<.5)naruto(B,q[0]+Math.cos(rad(a2[2]))*8,q[1]+Math.sin(rad(a2[2]))*8,9.5,rad(na))}}
      // soup
      oval(B,X,low-up,sr,ry*.82*(1-lvl*.2),(t,i,j,d,x,y)=>d>.9?C.soup[j<0?0:3]:Math.sin(i*9+j*14+sw*6.28)>.86?C.soup[3]:Math.hypot(i+.5,(j+.1)*1.2)<.16||Math.hypot(i-.62,(j-.2)*1.2)<.12?C.soup[3]:C.soup[j<-.35?1:2],0);
      for(const[a,b]of[[-34,1],[34,2],[-28,4],[27,-2],[38,-1]])if(Math.abs(a)<sr-4)oval(B,X+a,low-up+b,3.4,2,(t,i,j,d)=>d<.22?C.soup[1]:C.leek[d>.7?1:3]);
      // a slice of pork against the side
      if(full>1&&lid<.7)oval(B,X+31,low-up-6*hh,9,8,(t,i,j,d)=>{const g=Math.atan2(j,i);return d>.86?C.pork[0]:Math.abs(fr(g/TAU_+Math.sqrt(d)*.8)-.5)<.13?C.pork[3]:C.pork[t]});
      // ---- the head: a hill of noodles that looks at you
      if(lid<.7&&nood>.05){const cx=X-5+hx,cy=low-up+2,H=bossSheet(),rx=27*(1+sq*.4),h=39*hh*(1-sq)*nood,hy=cy-h;
        const o=[];for(let y=Math.floor(cy-h);y<=cy+3;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const u=(x-cx)/rx,v=(y-cy)/h,e=v>0?u*u:u*u+v*v*(1-.12*Math.cos(u*9));if(e>1)continue;const t=lit(u,v*.9,Math.min(1,e)),r=Math.hypot((x-cx-6)*.62,y-cy-7)+Math.sin(x*.3+y*.1)*1.4+Math.sin(x*.11)*2,z=fr(r/4.1);o.push([x,y,z<.2?C.nood[Math.max(0,t-2)]:z<.45?C.nood[Math.min(3,t+1)]:C.nood[t>2?2:t]])}H.part(o,1);
        // loops that will not lie flat
        for(const[a,b,r,s]of[[-13,-.97,5,1],[4,-1.02,6,-1],[15,-.86,5,1]]){const q=[cx+a,cy+b*h+4],P=[];for(let i=0;i<=14;i++){const g=Math.PI+i/14*Math.PI*1.25*1;P.push([q[0]+Math.cos(g)*r*s,q[1]+Math.sin(g)*r*1.1,1.7])}rod(H,P,C.nood,1)}
        for(const[a,b]of[[-19,.35],[17,.42],[20,.62],[-6,.94],[10,.86]])oval(H,cx+a,cy-b*h,2.6,2.2,(t,i,j,d)=>d<.2?C.leek[0]:C.leek[d>.7?1:3]);
        // the mouth, under the eyes, and noodles for a beard
        const M=MOUTH[mouth]||[''],my=cy-h*.31-M.length/2,mx=cx-7-M[0].length/2;
        for(const[a,l,f]of[[-23,9,0],[-18,13,1],[7,13,2],[12,10,3]]){const s=Math.sin(sw*TAU_*2+f)*1.6;rod(H,[[cx+a,cy-h*.24,1.8],[cx+a-1+s*.4,cy-h*.24+l*.5,1.8],[cx+a-1.6+s,cy-h*.24+l,1.4]],C.nood,1)}
        // an egg, cut in half, with an opinion. k = the pupil, lk where it looks
        const eye=(x,y,r,far)=>{if(eyes==='gone')return;const a=eyes==='shut'||eyes==='happy';rod(H,[[x+(far?5:-3),y+r+2,3.4],[x+1,y+3,3.8]],twist,1);oval(H,x,y,r,r*1.1,(t,i,j,d)=>d>.84?C.egg[i+j<0?1:0]:C.egg[t>1?3:2]);
          if(eyes==='hurt'||eyes==='dizzy'){const o=[];for(let i=0;i<34;i++){const g=i*.42+(far?1:0)+p.dz*TAU_,q=i*.17;o.push([x+Math.cos(g)*q,y+Math.sin(g)*q,C.yolk[i%9<4?0:1]])}H.part(o,0);return}
          if(a){for(let i=-r+2;i<=r-2;i++){const u=i/(r-2),d=eyes==='happy'?-(1-u*u)*3.4+1.4:(1-u*u)*2.6-.6;H.part([[x+i,y+d,C.ink],[x+i,y+d+1,C.ink]],0)}return}
          const R=r*(eyes==='wide'?.46:.6),px=x+lk[0]*r*.3,py=y+lk[1]*r*.3;oval(H,px,py,R+.6,R+.6,(t,i,j,d)=>d>.8?C.yolk[0]:C.yolk[t],0);const w=eyes==='wide'?1:1.9;for(let j=-w-.6;j<=w+.6;j++)for(let i=-w;i<=w;i++)if(i*i+j*j*.7<=w*w+.4)H.part([[px-.6+i,py+j,C.ink]],0);H.part([[px-R*.5-.4,py-R*.5,'#ffffff'],[px-R*.5+.6,py-R*.5,'#ffffff']],0);
          if(eyes==='half'||eyes==='glare'){const o=[];for(let j=-r*1.1;j<=r;j++)for(let i=-r;i<=r;i++){const d=(i/r)**2+(j/r/1.1)**2,l=eyes==='half'?-r*.12:-r*.3+(far?-1:1)*-i*.34;if(d<=1&&j<l)o.push([x+i,y+j,j>l-1.4?C.ink:d>.84?C.egg[0]:C.egg[1]])}H.part(o,0)}};
        const Y1=cy-h*.82+e0[1],Y2=cy-h*.86+e1[1];eye(cx+9+e1[0],Y2,8.4,1);eye(cx-13+e0[0],Y1,9.4,0);
        H.map(M,MK,Math.round(mx),Math.round(my),0);
        // brows: two strips of seaweed
        if(eyes!=='gone')for(const[x,y,s]of[[cx-13+e0[0],Y1-11,1],[cx+9+e1[0],Y2-10,-1]]){const n=brow*s,q=[];for(let i=-8;i<=8;i++)for(let j=0;j<4;j++)q.push([x+i,y+j+i*n*.055-Math.abs(i)*.05-Math.max(0,-brow)*.25,j===0?C.nori[3]:C.nori[(i+j)%5===0?2:1]]);H.part(q,1)}
        spin(B,H,hr,cx,cy,cx,cy,1,60)}
      if(lid<.7&&full>1&&loose<2.5){curl(B,arm(B,[35,1,5],a3,3),a3[2],-1);
        if(a2[0]<=-60){const q=arm(B,[-9,-1,-4],a2,2);if(p.fly<.5){naruto(B,q[0]+Math.cos(rad(a2[2]))*8,q[1]+Math.sin(rad(a2[2]))*8,9.5,rad(na))}}
        const q=arm(B,[-31,2,-4],a0,0);if(loose!==2)sticks(B,q[0]+Math.cos(rad(a0[2]))*3,q[1]+Math.sin(rad(a0[2]))*3,a0[2],co)}
    }
    // legs, when it has to
    if(leg>.02)for(const[a,f]of[[-17,0],[-6,2.1],[8,4.2],[18,1]]){const l=Math.max(0,Math.sin(step+f))*4,s=[X+a*.8,G-4],e=[X+a*1.15+Math.cos(step+f)*3,95-l];rod(B,cub(s,[s[0]+Math.sign(a)*7,mix(s[1],e[1],.4)],[e[0]-3,e[1]-7],e,u=>mix(3.8,2.6,u),12),twist,1);rod(B,[[e[0],e[1]-1,2.4],[e[0]-5,e[1],1.8]],twist,1)}
    // ---- the outside: dark blue, a gold lip, a Chinese key pattern, and a small dragon who has seen this before
    {const o=[],h=FOOT-RIM;for(let y=RIM;y<=FOOT;y++){const v=(y-RIM)/h,w=BW(v);for(let x=-w;x<=w;x++){const u=x/w,edge=RIM+Math.sqrt(Math.max(0,1-(x/48)**2))*ry;if(y<edge-.5)continue;
        const nz=Math.sqrt(1-u*u),l=-.55*u+.5*nz-.3*(v-.35),t=l>.72?3:l>.42?2:l>.02?1:0,dy=y-edge,lx=Math.asin(u)*30;
        let c=v>.86?C.bowl[Math.max(0,t-1)]:C.bowl[t];if(v>.83&&v<.88)c=C.bowl[0];if(dy<1.6)c=C.gold[Math.max(1,Math.min(3,t+1))];else if(dy>=4&&dy<10){const kx=Math.floor(lx+80)%8;if(KEY[Math.floor(dy-4)][kx]==='#')c=C.white[t>1?3:t]}else if(dy>=11.4&&dy<12.6)c=C.gold[t];
        o.push([X+x,y-up,c])}}B.part(o,1);
      const D=[];for(let i=0;i<=40;i++){const u=i/40,x=X-27+u*46,y=RIM-up+24.6+Math.sin(u*10)*3.2*(1-u*.3)-u*u*2,r=u<.12?2:2.1*(1-u*.62);for(let j=-r;j<=r;j++)D.push([x,y+j,j<-.6?C.gold[3]:C.gold[2]]);if(i%4===0)D.push([x,y-r-1,C.gold[1]],[x+1,y-r-1.6,C.gold[1]])}for(const[a,b]of[[-30,0],[-31,1],[-29,-2],[-30,-1],[-32,1],[-28,-3],[-31,-3],[-33,0],[-30,2]])D.push([X+a,RIM-up+25+b,C.gold[a%2?3:2]]);D.push([X-29,RIM-up+24,C.ink]);B.part(D,0)}
    // noodles that got out, over the edge
    if(full>1&&lid<.7)for(const[a,l,n]of[[-38,9,0],[-34,13,1],[24,10,2]]){const y=RIM-up+Math.sqrt(1-(a/48)**2)*ry-2,s=Math.sin(sw*TAU_+n)*1.2;rod(B,[[X+a,y-2,2],[X+a-1,y+l*.5,2],[X+a-1+s,y+l,1.7]],C.nood,1)}
    if(lid){const y=RIM-up-(1-lid)*64-1;oval(B,X,y+2,49,9,C.lac);oval(B,X,y-2,46,9,(t,i,j,d)=>d>.9?C.gold[2]:Math.abs(d-.42)<.05?C.gold[1]:C.lac[i+j*.6<-.55?3:i<.45?2:1]);oval(B,X,y-10,11,5,C.lac);oval(B,X,y-13,12,4,(t,i,j,d)=>d>.75?C.gold[2]:C.lac[t]);
      if(p.wt){for(const s of[0,1])rod(B,[[X-34+s*2,y-6-s*3,1.7],[X+30+s*3,y-13-s*2,1.4]],(t,q)=>q<5?C.gold[t]:C.lac[Math.min(3,t+1)],1)}
      if(p.peek){for(const[a,r]of[[-20,6],[-6,5.4]]){const x=X+a,z=RIM-up+6;oval(B,x,z,r,r*.8,(t,i,j,d)=>d>.84?C.egg[1]:C.egg[3]);oval(B,x-1.4+lk[0],z,r*.5,r*.5,(t,i,j,d)=>d<.3?C.ink:C.yolk[t],0)}}}
    const px=X+piv*20,py=FOOT-1;if(tilt||slop)spin(S,B,tilt,px,py,px,py,0);else return clipGround(B,BG_+3).done();
    return clipGround(S,BG_+3).done()}
  const B0={tilt:0,piv:1,sq:0,lvl:0,hh:1,hx:0,hr:0,eyes:'half',lk:[-1,0],brow:1,mouth:'flat',e0:[0,0],e1:[0,0],a0:[-51,-56,-118],a1:[40,-50,-84],a2:[-24,-74,-92],a3:[43,-40,-30],na:0,sw:0,co:3,lid:0,wt:0,peek:0,leg:0,step:0,full:2,slop:0,gone:0,nood:1,loose:0,fly:0,dz:0,dx:0,y:0,size:1};
  const flow=(k,len,keys,n)=>{let i=keys.length-1;while(i&&keys[i][0]>k)i--;const a={...B0,...keys[(i+keys.length-1)%keys.length][1]},b={...B0,...keys[i][1]},u=ss((k-keys[i][0]+1)/n),o={};for(const q in b)o[q]=typeof b[q]==='number'?mix(a[q],b[q],u):Array.isArray(b[q])?b[q].map((v,j)=>mix(a[q][j],v,u)):u<.35?a[q]:b[q];return o};
  const HIDE={a0:[-30,-34,-90],a1:[26,-34,-90],a2:[-9,-34,-90],a3:[33,-34,-90],loose:3,fly:1};
  const HIT={tilt:9,piv:1,hx:5,hr:10,eyes:'hurt',mouth:'open',brow:-3,e0:[-9,-9],e1:[7,-11],a0:[-50,-60,-84],a1:[38,-58,-60],a2:[-20,-74,-130],a3:[46,-60,-50],co:14,hh:1.05};
  const POUR=13,NOOD=25,EGG=[31,34,38],LOOK=45,ARMS=52,SLING=24,WHIT=28,LEAN=22,SEA=26,VHIT=33;
  // where the fishcake is while it is being swung
  const ring=k=>{const a=k*k*.022+k*.2-1.6;return[-16+Math.cos(a)*36,-84+Math.sin(a)*7,a]};
  MONSTERS.ramen=boss4(draw,B0,{
    arrive:[[(k,u)=>({full:0,y:120*(1-u*u),size:.5+u*.5}),5],[(k,u)=>({full:0,tilt:[7,-6,5,-4,3,-2,1,0][k]*1.6,piv:k%2?-1:1}),8],[(k,u)=>({full:1,nood:0,lvl:1-ss(u)*.98}),NOOD-POUR],[k=>({full:2.0,nood:Math.min(1,.35+k*.1),hh:.6,sq:Math.max(0,.4-k*.06),eyes:'gone',mouth:'gone',lid:0,lvl:0,...HIDE,tilt:k<2?-2:0}),LOOK-NOOD],
      [k=>({...HIDE,nood:1,hh:.6+.4*ss(k/5),eyes:k<4?'shut':'wide',mouth:'gone',brow:-2}),ARMS-LOOK],[{eyes:'glare',brow:4,mouth:'open',hh:1.1,a0:[-50,-60,-100],a1:[40,-60,-96],a2:[-22,-78,-60],a3:[47,-58,-70],co:16,na:200},9,5,'back'],[{},6,5]],
    idle:[[k=>{const o=flow(k,80,[[0,{}],[12,{lk:[-.2,.9],a3:[34,-56,-120]}],[24,{lk:[.6,.6],mouth:'o',eyes:'wide',brow:-2,a3:[12,-44,-172],hr:3}],[34,{mouth:'slurp',eyes:'shut',a3:[4,-44,-178],hx:-1,sq:.03}],[50,{mouth:'smile',eyes:'happy',brow:-1,hr:-4,a3:[36,-30,-60]}],[62,{lk:[1,-.6],mouth:'wob',brow:-2,a3:[42,-38,-40]}]],7),s=k/80;o.sw=s*2;o.na=Math.sin(s*TAU_*2)*26;for(const[q,n]of[['a0',0],['a1',2],['a2',4]])o[q]=[o[q][0]+Math.sin(s*TAU_*2+n)*1.6,o[q][1]+Math.sin(s*TAU_*2+n+1)*1.8,o[q][2]+Math.sin(s*TAU_*2+n)*5];o.co=3+(k>=3&&k<9?(k%3===0?9:0):0);if(k>=41&&k<50)o.sq+=k%2?.04:-.02;o.hh+=Math.sin(s*TAU_*3)*.014;if(k===8||k===9||k===74||k===75)o.eyes='shut';return o},80]],
    whip:[[{a2:[-16,-72,-80],eyes:'glare',brow:3,mouth:'grit',lk:[-1,0]},4,3],[k=>{const q=ring(k);return{a2:[q[0],q[1],q[2]*180/Math.PI+70],na:k*40,eyes:'glare',brow:4,mouth:k>12?'open':'grit',hx:Math.cos(q[2])*3,hr:Math.cos(q[2])*5,lk:[Math.cos(q[2])*.8,-1],sw:k*.05,a0:[-50,-50,-130],a1:[43,-56,-60],co:3+(k%2)*3,sq:.04}},SLING-7,3],[{a2:[34,-80,20],na:900,eyes:'glare',brow:5,mouth:'open',hx:6,hr:9,tilt:4,lk:[-1,0]},3,2],
      [(k,u)=>({a2:[mix(20,-104,ss(u)),mix(-86,-40,u*u),mix(-60,-188,u)],na:900+k*50,eyes:'wide',brow:5,mouth:'open',hx:6-13*u,hr:9-19*u,tilt:4-9*u,piv:u>.5?-1:1,a0:[-44,-50,-112],a1:[42,-56,-60]}),WHIT-SLING],[k=>({a2:[-104-(k%2)*2,-38,-188],na:1100+k*47,eyes:'glare',brow:4,mouth:'open',hx:-7,hr:-10,tilt:-5+wob(k,.8),piv:-1,a0:[-44,-50,-112],a1:[42,-56,-60],sw:k*.2}),7],
      [(k,u)=>({a2:[mix(-104,-34,ss(u)),mix(-38,-34,u),-180],na:1400-k*30,eyes:'shut',mouth:'slurp',brow:1,hx:-2,sq:k%2*.05,sw:k*.25}),11,2],[{a2:[-30,-50,-120],na:1080,mouth:'smile',eyes:'happy',brow:-1,hr:-3},7,4],[{na:720},6,6]],
    wave:[[{eyes:'glare',brow:3,mouth:'grit',a0:[-48,-56,-96],a1:[39,-54,-70],tilt:-3,piv:-1},5,4],[k=>({tilt:Math.min(22,k*2)+Math.sin(k)*1.2,piv:1,dx:-Math.min(20,k*1.8),hx:6,hr:-9,eyes:k<9?'glare':'wide',brow:k<9?4:-2,mouth:k<9?'grit':'o',lk:[-1,k<9?0:.7],a0:[-47,-50,-96],a1:[38,-44,-60],a2:[-20,-68,-70],a3:[42,-34,-20],sw:k*.06,co:9}),LEAN-5,3],
      [(k,u)=>({tilt:22-60*u*u,dx:-20+20*u,piv:u>.4?-1:1,lvl:u*.5,hx:-6*u,hr:9*u,eyes:'glare',brow:5,mouth:'open',a0:[-54,-52,-160],a1:[34,-58,-110],a2:[-34,-74,-150],a3:[42,-40,-50],co:12,fly:u>.6?1:0}),SEA-LEAN],[k=>({tilt:-38+wob(k,.7)*(k<6?1:0),piv:-1,lvl:Math.min(.95,.5+k*.09),hx:-6,hr:12,eyes:'glare',brow:4,mouth:'open',a0:[-54,-50,-160],a1:[34,-56,-110],a2:[-34,-70,-150],a3:[42,-38,-50],co:12,hh:1,fly:1}),12],
      [(k,u)=>({tilt:-38+38*ss(u),piv:-1,lvl:.95,eyes:'wide',lk:[0,1],brow:-3,mouth:'o',hh:.92,a0:[-45,-46,-70],a1:[38,-50,-50],a2:[-22,-58,-80],a3:[40,-34,0],fly:1}),6],[k=>({lvl:.95,eyes:k<8?'wide':'half',lk:[k<4?-1:k<8?1:-.4,k<8?.8:.4],brow:-4,mouth:'wob',hh:.86,sq:.06,a0:[-45,-42,-60],a1:[38,-44,-30],a2:[-24,-52,-120],a3:[42,-26,30],fly:1}),11,3],[(k,u)=>({lvl:.95*(1-u),eyes:'shut',mouth:'slurp',brow:1,sq:k%2*.05,sw:k*.2,fly:1}),9,2],[{mouth:'smile',eyes:'half',sw:2},6,5]],
    hurt:[[HIT,5,1],[{tilt:-5,piv:-1,eyes:'dizzy',dz:.4,mouth:'wob',brow:-2,e0:[-3,4],e1:[2,5],hr:-7,sq:.12,hh:.94,a0:[-49,-44,-90],a1:[42,-48,-40],a2:[-26,-60,-120],a3:[42,-28,10]},4,2],[{eyes:'shut',dz:.8},1,1],[{},4,3]],
    escape:[[HIT,5,1],[{eyes:'dizzy',dz:.7,mouth:'wob',brow:-3,sq:.14,a0:[-49,-42,-80],a1:[42,-46,-30],a2:[-26,-56,-130],a3:[42,-26,20]},7,3],[k=>({eyes:'wide',mouth:'wob',brow:-4,hx:wob(k,1),hh:.95,lk:[k<5?-1:1,.2],a0:[-49,-46,-100],sw:k*.06}),11,2],[{eyes:'half',mouth:'flat',brow:-2,lk:[0,-1],a0:[-40,-70,-60],a1:[36,-72,-120],a2:[-14,-78,-80],a3:[38,-60,-100],hh:.92},8,4],
      [(k,u)=>({lid:.02+u*u*.94,hh:.92-u*.5,sq:u*.12,eyes:'wide',lk:[0,-1],brow:-4,mouth:'o',...HIDE}),5],[k=>({lid:1,full:1,nood:0,sq:0,tilt:k<2?2:0}),4],[k=>({lid:1,wt:1,full:1,nood:0,tilt:k<2?-1.5:0}),6],[k=>({lid:.9,wt:1,peek:1,full:1,nood:0,lk:[k<5?-1.4:1.2,0]}),10,1],[(k,u)=>({lid:1,wt:1,full:1,nood:0,leg:ss(u*1.3),step:0}),7],[(k,u)=>({lid:1,wt:1,full:1,nood:0,leg:1,step:k*1.15,dx:112*Math.pow(u,1.35),tilt:Math.sin(k*1.15)*4,piv:0,y:Math.abs(Math.sin(k*1.15))*2,size:1-u*.2}),29],[{gone:1,size:.01},4]]
  },{hits:{whip:WHIT,wave:VHIT},shake:{arrive:5,whip:WHIT,wave:VHIT},gone:98});
  const M=MONSTERS.ramen;M.base=B0;

  // ---- soup, steam, and what floats in it
  const L=M.moves,SO=C.soup,STEAM=['#b8b0d0','#e2def0','#f8f6fd','#ffffff'];
  const top0=RIM-3,kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})());
  const put=(p,g,x,y,a=0,sx=1)=>{const h=g.length,w=g[0].length,s=Math.sin(-a),c=Math.cos(-a),R=Math.ceil(Math.hypot(w,h)/2);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const u=(i*c-j*s)/sx,v=i*s+j*c,q=g[Math.round(h/2+v)],k=q&&q[Math.round(w/2+u)];if(k)p(x+i,y+j,k)}};
  const eggAt=(p,x,y,a)=>put(p,stamp('egg',24,24,T=>{oval(T,12,12,8.4,9.6,(t,i,j,d)=>d>.84?C.egg[i+j<0?1:0]:C.egg[3]);oval(T,12,13,5,5,C.yolk,0)}),x,y,a);
  const cakeAt=(p,x,y,a,sx=1)=>put(p,stamp('cake',26,26,T=>naruto(T,13,13,9.5,0)),x,y,a,sx);
  const leekAt=(p,x,y)=>{for(const[a,b,c]of[[-1,-1,3],[0,-1,3],[1,-1,2],[-2,0,3],[2,0,1],[-1,1,2],[0,1,1],[1,1,1]])p(x+a,y+b,C.leek[c])};
  const splash=(p,k,x,y,n,seed,sp=1)=>{if(k<0||k>16)return;for(let i=0;i<n;i++){const a=-1.57+(fxRand(i,seed)-.5)*2.5,v=(2+fxRand(i,seed+1)*3.6)*sp,X=x+Math.cos(a)*v*k*.9,Y=y+Math.sin(a)*v*k*.9+.32*k*k,r=k<5&&i%2?1.6:i%3?1:.5;if(Y>GY+3)continue;if(i%7===3){leekAt(p,X,Y);continue}for(let b=-r;b<=r;b++)for(let q=-r;q<=r;q++)p(X+q,Y+b,q+b<0?SO[3]:SO[2]);p(X,Y+r,SO[1])}};
  const steam=(p,k,x,y,seed,n=5,up=1.5)=>{if(k<0||k>20)return;for(let i=0;i<n;i++){const u=k-i*1.6;if(u<0)continue;const r=2.2+u*.28,X=x+Math.sin(u*.4+i*1.4+seed)*(1.5+u*.35),Y=y-u*up-i;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(a*a+b*b<=r*r&&fxRand((a|0)*7+(b|0)*13+i,seed)>u/17+.1)p(X+a,Y+b,a+b<-r*.4?STEAM[3]:a+b<r*.6?STEAM[2]:STEAM[1])}};
  // the sea: a wave of soup. x is its front edge, h its height, len how long its back is
  const FOAM=['#ffd890','#fff0c4','#fffaf0'];
  const sea=(p,x,h,len,k,hole=0)=>{h*=1-hole*.6;const H0=Math.ceil(h)+3,back=v=>len*(1-Math.pow(v,.8))+3,front=v=>v<.46?-8+15*Math.sin(v/.46*1.9):6-21*Math.sin(Math.min(1,(v-.46)/.34)*1.57)+Math.max(0,v-.86)*60;
    for(let j=0;j<=H0;j++){const v=j/H0,Y=GY+3-j,a=front(v),b=back(v)+Math.sin(j*.5+k*.8)*1.4;for(let i=Math.round(a);i<=b;i++){const X=Math.round(x+i);if(X<0||X>199||hole&&fxRand(X*7+j,3)<hole)continue;const w=Math.sin(i*.15+v*3-k*.7),e=i-a,t=b-i;
      p(X,Y,v<.66&&e<2?SO[0]:v<.66&&e<5+v*4?SO[1]:v>.93||t<2.2?FOAM[2]:t<4.5||v>.86?FOAM[1]:v>.66?(w>.1?SO[3]:SO[2]):w>.72?SO[3]:w<-.72||v<.12?SO[1]:SO[2])}}
    // the lip breaks: balls of foam that fall forward
    if(hole<.5)for(let i=0;i<9;i++){const u=i/8,X=x-14+u*20,Y=GY+2-H0*(.68+.32*Math.sin(u*1.57)),r=(u<.3?3.4:2.6)+Math.sin(i*2.1+k*.8)*.8;for(let b=-r;b<=r+1;b++)for(let q=-r;q<=r;q++)if(q*q+b*b<=r*r)p(X+q,Y+b,FOAM[q+b>r*.6?0:q+b>-r*.3?1:2])}
    for(let i=0;i<10;i++)p(x-18-fxRand(i,k)*9,GY-h*.9+fxRand(i,k+3)*h*.7,FOAM[i%3])};
  // it steams, and the steam goes up behind it
  BOSS_BACK.ramen=function(p,mv,k){if(mv==='arrive'&&k<LOOK||mv==='escape'&&k>28||mv==='wave'&&k>LEAN-9&&k<70)return;for(let i=0;i<5;i++)steam(p,(k+i*11)%28,X0-46+[0,58,24,86,40][i],top0-[4,30,34,20,38][i],i+2,5,1.7)};
  BOSS_FX.ramen=function(p,mv,k,F){const{puff,star,bits,ring:hoop,glint}=F,P=(mv==='idle'?L.idle[((k%80)+80)%80]:L[mv][Math.max(0,Math.min(L[mv].length-1,Math.floor(k)))])[0],x=X0,top=RIM-3;
    
    if(mv==='arrive'){for(const s of[-1,1])puff(p,k-5,x+s*30,GY,13,BC.snow,s+2);hoop(p,k-5,x,GY+2,20,86,BC.snow,.2,9);for(const[t,s]of[[7,1],[9,-1],[11,1]])puff(p,k-t,x+s*22,GY,6,BC.snow,t);
      // soup, from as high as a good cook can hold it
      if(k>=POUR-3&&k<NOOD-1){const a=Math.max(-2,(k-POUR+3)*22-10),b=k>NOOD-5?(k-NOOD+5)*16:-1;for(let y=Math.max(0,b);y<Math.min(top+4,a+22);y++){const w=4.2+Math.sin(y*.25-k*1.3)*1;for(let i=-w;i<=w;i++)p(x-6+Math.sin(y*.06)*2+i,y,i<-w*.4?SO[3]:i<w*.4?SO[2]:SO[1])}if(k>=POUR)splash(p,k%4+1,x-6,top+2,9,k>>2,.5)}
      const n=k-NOOD;if(n<0&&n>-6)for(let i=0;i<9;i++)for(let j=0;j<26;j++){const X=x-18+i*3.4+Math.sin(j*.35+i)*1.6,Y=top+n*13-24+j;p(X,Y,C.nood[2]);p(X+1,Y,C.nood[j%5?1:3]);p(X+2,Y,C.nood[0])}splash(p,n,x-4,top,26,3,1);star(p,n,x-4,top-6,14,SO);
      EGG.forEach((t,i)=>{const u=t-k,X=x+[-20,8,24][i];if(u>0&&u<7){if(i<2)eggAt(p,X,top-u*u*1.3-4,u*.8);else cakeAt(p,X,top-u*u*1.3-4,u*.8)}splash(p,k-t,X,top,12,i+7,.7)});if(k>EGG[2]&&k<LOOK)for(let i=0;i<8;i++){const u=(k*.21+i*.37)%1,X=x-28+fxRand(i,2)*56,r=1+u*2;for(let a=0;a<9;a++)p(X+Math.cos(a*.7)*r,top+3-u*3+Math.sin(a*.7)*r*.8,SO[3])}
      splash(p,k-ARMS,x-28,top,18,11,1.1);splash(p,k-ARMS,x+28,top,18,12,1.1);hoop(p,k-ARMS-1,x-6,40,18,86,C.gold,.8,8);}
    if(mv==='idle'){const q=k%80;if(q>=36&&q<50)for(let i=0;i<4;i++){const a=(q*.7+i*1.57);p(x-12+Math.cos(a)*(9+q%3),GY-52+Math.sin(a)*7,'#ffffff')}for(const t of[37,43])splash(p,q-t,x-10,GY-52,6,t,.45);if(q>=52&&q<59)glint(p,q-52,x-34,GY-74,4)}
    if(mv==='whip'){const at=q=>{const a=L.whip[Math.max(0,Math.min(L.whip.length-1,q))][0].a2;return[x+a[0]+Math.cos(rad(a[2]))*8,94+a[1]+Math.sin(rad(a[2]))*8]};
      if(k>6&&k<WHIT+1)for(let q=1;q<7;q++){const[a,b]=at(Math.round(k-q*.5)),[c,d]=at(Math.round(k-q*.5-.5));for(let e=0;e<=6;e++)for(let w=-6+q;w<=6-q;w+=2)p(mix(a,c,e/6)+w*.3,mix(b,d,e/6)+w,(w+e+q)%3===0?(q<3?C.pink[3]:C.pink[2]):null)}
      if(k>9&&k<SLING)for(let i=0;i<3;i++){const a=k*.9+i*2.1;p(x-16+Math.cos(a)*44,12+Math.sin(a)*10,SO[3]);p(x-15+Math.cos(a)*44,12+Math.sin(a)*10,SO[2])}
      const h=k-WHIT;star(p,h,HX+4,GY-34,24,[C.pink[0],C.pink[1],C.pink[3],'#ffffff']);hoop(p,h,HX+4,GY-34,8,44,[C.pink[0],C.pink[1],C.pink[3],'#ffffff'],.9,7);splash(p,h,HX+4,GY-30,30,5,1);if(h>=0&&h<7)for(let i=0;i<8;i++){const a=i*.785+k*1.1;for(let q=11;q<16+h;q++)p(HX+4+Math.cos(a+q*.07)*q,GY-36+Math.sin(a+q*.07)*q,q%2?'#ffffff':C.pink[2])}for(const s of[-1,1])puff(p,h,HX+4+s*16,GY,11,BC.snow,s+3);
      if(k>=WHIT+8&&k<WHIT+18)for(const t of[0,3,6])splash(p,k-WHIT-8-t,x-20,GY-46,8,t,.5)}
    if(mv==='wave'){if(k>8&&k<LEAN)for(let i=0;i<3;i++)splash(p,(k+i*3)%8,x+38+i*3,RIM+4-k*.3,6,i+(k>>3),.6);
      const u=k-SEA;if(u>=-2&&u<8)for(let i=0;i<60;i++){const a=i/60,X=x-46-a*(38+Math.max(0,u)),Y=GY-24+a*a*28-a*8;for(let w=-8;w<8-a*2;w++)p(X+w*.5,Math.min(GY+3,Y+w*.9),w<-3?SO[3]:w<2?SO[2]:SO[1])}
      if(u>=0&&u<18){const f=Math.min(1,u/9),X=mix(x-68,-34,f),H=Math.min(40,16+u*6)*(u>11?1:1),hole=u>9?(u-9)/9:0;sea(p,X,H,70+u*4,k,hole);
        if(hole<.7){const ride=(o,d)=>[X+o,GY-H*(1-o/90)*(1-hole)-d+Math.sin(k*.6+o)*2];let q=ride(16,1);cakeAt(p,q[0],q[1],k*.22);q=ride(36,0);eggAt(p,q[0],q[1],Math.sin(k*.5)*.6);for(const o of[8,27,48,57]){q=ride(o,-3);leekAt(p,q[0],q[1])}q=ride(52,2);for(let i=0;i<14;i++){p(q[0]+i,q[1]-i*.3,C.lac[2]);p(q[0]+i,q[1]-i*.3+1,C.lac[0])}}}
      const h=k-VHIT;star(p,h,HX+10,GY-26,22,SO);splash(p,h,HX+8,GY-28,44,9,1.25);splash(p,h-2,HX-14,GY-14,24,14,1);for(let i=0;i<4;i++)puff(p,h-i,HX+30-i*18,GY,10,STEAM,i);
      // it was all of its soup. It wants it back
      if(k>=44&&k<70){const n=k-60;for(let i=0;i<26;i++){const X0a=6+fxRand(i,4)*96,o=n<0?0:ss((n-fxRand(i,5)*3)/7),X=mix(X0a,x-14,o),Y=mix(GY+2+fxRand(i,6)*4,GY-44,o)-Math.sin(o*3.14)*22;if(o>=1)continue;const w=n<0?3+fxRand(i,7)*4:2;for(let a=-w;a<=w;a++){p(X+a,Y,SO[a<0?3:2]);if(Math.abs(a)<w-1)p(X+a,Y+1,SO[1])}}}
      if(k>52&&k<60)for(const s of[0,1])steam(p,k-52-s*2,x-30+s*50,top,s,2,1)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<18){star(p,k,x-24,GY-50,17,BC.gold);splash(p,k,x-18,top,30,4,1.15);splash(p,k-1,x+22,top,18,6,1);if(k<14){const u=k/13;eggAt(p,x+14+u*20,top-Math.sin(u*3.14)*46,k*.6);for(let i=0;i<4;i++)leekAt(p,x-30+i*18+u*(i-2)*9,top-Math.sin(u*3.14)*(30+i*7))}
      if(mv==='stun'&&k>5&&k<24)for(let i=0;i<3;i++){const a=k*.34+i*2.094;cakeAt(p,x-8+Math.cos(a)*28,GY-82+Math.sin(a)*5,k*.3,.55)}}
    if(mv==='escape'){const l=36;star(p,k-l-4,x,top,12,BC.gold);for(const s of[-1,1])for(let i=0;i<2;i++)steam(p,k-l-4-i,x+s*(40+i*6),top,s+i+2,3,.8);star(p,k-l-9,x,top-14,6,BC.gold);if(k>=l+19&&k<l+26)puff(p,k-l-19,x,GY,12);
      for(let i=0;i<9;i++){const t=l+27+i*3;puff(p,k-t,x-6+112*Math.pow(i*3/29,1.35),GY,5,BC.snow,i)}if(k>l+26&&k<l+56)for(let i=0;i<3;i++)steam(p,(k-l-26-i*6)%18,x+30+(P.dx||0)-10,top-16,i,3,1)}
  };
}
