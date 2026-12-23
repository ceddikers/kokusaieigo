'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The stone-oven tortoise: the oldest thing in the kitchen. Somebody built an oven on a rock three hundred years ago, and the rock got up.
// It has baked bread every morning since. It is slow, it is tired, and it has never once let the fire go out.
// arrive:  bricks come out of the air, row upon row, and build an oven. A spark; the fire takes. Then the oven gets up, and an old face looks out.
// idle:    it nods off over its beard. The bread is done, ping; one eye opens, it smells it, and it is happy.
// roar:    it breathes in and its shell turns round, stone on stone, like a tower, until the oven's mouth looks at you. Then the fire comes out.
// loaves:  it stands up tall, pulls in its legs, and drops. The whole counter jumps, and so does the bread: out of the chimney, hot, on your head.
// hurt:    a cloud of soot, bricks rattle, the spectacles jump.
// escape:  the fire has gone out. It looks a long time. Then it takes the last loaf and puts it down for you, turns round, and walks slowly home.
{
  const C={bk:[['#521a1c','#96342a','#cc5a3c','#f49468'],['#481822','#822a2c','#b84a3a','#e4805c'],['#62261a','#a84a28','#de7a42','#ffb47c']],mor:['#3a1a24','#6a3a3c','#a87864','#dcb898'],stone:['#4c4668','#837c9e','#beb8ce','#f2eef6'],skin:['#1e3c30','#3c6a44','#74a052','#bcd47c'],belly:['#5a4a2c','#94803e','#ccb860','#f2e6a0'],
    white:['#8c84b0','#c8c2e2','#f4f0fc','#ffffff'],gold:['#8a4a14','#dc8a20','#ffc83e','#fff2a6'],crust:['#6a2e14','#b0601f','#e49a3c','#ffd884'],wood:['#4a2214','#84451e','#bc7434','#eab06a'],fire:['#a81a1c','#ee5a1c','#ffa82c','#ffe468','#fffce0'],smoke:['#6a6288','#9c94b8','#ccc6de','#eeeaf6'],ink:'#170e20'};
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},fr=v=>v-Math.floor(v);
  const lit=(nx,ny,d)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-d));return l>.82?3:l>.32?2:l>-.12?1:0};
  const rod=(T,P,f,sep=1)=>{const M=new Map(),fn=typeof f==='function'?f:t=>f[t];let s=0;for(let i=0;i<P.length-1;i++){const[ax,ay,ar]=P[i],[bx,by,br]=P[i+1],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1,w=Math.max(ar,br);
    for(let y=Math.floor(Math.min(ay,by)-w);y<=Math.max(ay,by)+w+1;y++)for(let x=Math.floor(Math.min(ax,bx)-w);x<=Math.max(ax,bx)+w+1;x++){const t=cl(((x-ax)*dx+(y-ay)*dy)/L/L),R=ar+(br-ar)*t,ex=(x-ax-dx*t)/R,ey=(y-ay-dy*t)/R,d=ex*ex+ey*ey;if(d>1)continue;const k=y*400+x,q=M.get(k);if(q&&q[0]<=d)continue;M.set(k,[d,x,y,fn(lit(ex,ey,d),s+L*t,(ex*-dy+ey*dx)/L,x,y)])}s+=L}
    return T.part([...M.values()].map(v=>[v[1],v[2],v[3]]),sep)};
  const oval=(T,x,y,rx,ry,f,sep=1)=>{const o=[];for(let j=-Math.ceil(ry);j<=ry+1;j++)for(let i=-Math.ceil(rx);i<=rx+1;i++){const a=i/rx,b=j/ry,d=a*a+b*b;if(d<=1){const c=typeof f==='function'?f(lit(a,b,d),a,b,d,x+i,y+j):f[lit(a,b,d)];if(c)o.push([x+i,y+j,c])}}return T.part(o,sep)};
  const spin=(S,B,a,px,py,qx,qy,sx=1,sy=1,sep=0,R=200)=>{const r=rad(-a),c=Math.cos(r),s=Math.sin(r),o=[];for(let y=Math.max(1,Math.floor(qy-R));y<Math.min(111,qy+R);y++)for(let x=Math.max(1,Math.floor(qx-R));x<Math.min(199,qx+R);x++){const u=x-qx,v=y-qy,g=B.g[Math.round(py+(u*s+v*c)/sy)],k=g&&g[Math.round(px+(u*c-v*s)/sx)];if(k)o.push([x,y,k])}S.part(o,sep)};
  const bez=(a,b,c,r0,r1,n=14)=>Array.from({length:n+1},(_,i)=>{const u=i/n,v=1-u;return[v*v*a[0]+2*v*u*b[0]+u*u*c[0],v*v*a[1]+2*v*u*b[1]+u*u*c[1],mix(r0,r1,u)]});
  // bread. a: turned
  const loaf=(T,who,x,y,sep=1)=>{const K=C.crust;
    if(who==='round')oval(T,x,y,9,6.6,(t,a,b)=>(Math.abs(a*.9+b*.35)<.12||Math.abs(a*.55-b*.9-.1)<.13)&&b<.4?'#fff0c8':fxRand(Math.round(a*9+20)*31+Math.round(b*7+20),4)>.86?'#fff0d0':K[t],sep);
    if(who==='stick')rod(T,[[x-14,y,2.2],[x-9,y-.6,3.6],[x+9,y-.6,3.6],[x+14,y,2.2]],(t,s,o)=>fr(s/6+o*.35)<.3&&o<.35?'#fff0c8':K[t],sep);
    if(who==='moon'){const P=[];for(let i=0;i<=12;i++){const g=Math.PI*(1.08+i/12*.84);P.push([x+Math.cos(g)*8,y+5+Math.sin(g)*7.4,1.4+3.2*Math.sin(i/12*Math.PI)])}rod(T,P,(t,s)=>fr(s/4.4)<.24?K[0]:K[t],sep)}
    if(who==='melon')oval(T,x,y,8,6.4,(t,a,b)=>b>.62?K[2]:(fr((a+b*.8)*2.2)<.17||fr((a-b*.8)*2.2)<.17)?C.belly[1]:['#c8a83c','#e8d060','#fff08c','#fffcd4'][t],sep)};
  const CX=150,BY=80,RX=43,H=57,AW=.41,AH=31;
  const flame=(u,v,ft,heat)=>{const h=Math.min(1.25,heat*(.5+.17*Math.sin(u*5+ft*6)+.12*Math.sin(u*9-ft*10)+.09*Math.sin(u*2.6+ft*4)))*(1-.3*u*u),d=v/Math.max(.02,h);return heat<.06||d>1?-1:d<.3?(heat>1.3?4:3):d<.55?3:d<.8?2:d<.93?1:0};
  function draw(p){
    const{by,phi,heat,ft,h,ha,jaw,eyes,lk,brow,tilt,pv,sx,sy,build,face,cs,gone,bs,mouth,cap,soot}=p,S=bossSheet();if(gone)return S.done();
    const B=bossSheet(),g=BY+by,F=rad(phi);
    // ---- legs: old trees. far ones first
    const leg=(x,l,far)=>{if(by>9.5)return;const K=far?[C.skin[0],C.skin[0],C.skin[1],C.skin[1]]:C.skin,y1=93-l,x1=x-(l>0?1:0)*2;rod(B,[[x+2,g-2,10],[x+.5,mix(g,y1,.55),8.2],[x1,y1-3,7.6],[x1,y1-1.5,8]],(t,s,o,X,Y)=>{const q=fxRand(Math.floor(X/3)*7+Math.floor((Y-by)/3)*13,3);return(Math.abs(Y-g-3-Math.sin(X*.5)*1.2)<.7||Math.abs(Y-g-6.5-Math.sin(X*.4+1)*1.2)<.6)?K[Math.max(0,t-1)]:q>.8?K[Math.min(3,t+1)]:K[t]},1);
      if(!far)for(const a of[-6,-2,2.4])oval(B,x1+a,y1+1.4,2.1,2,C.white,1)};
    if(build>=1){leg(133,p.l1,1);leg(170,p.l3,1);oval(B,CX,g+1,38,7,[C.belly[0],C.belly[0],C.belly[1],C.belly[2]]);
      // ---- the neck and the old head
      if(h[0]<121){const q=[h[0],h[1]+by*.0],s=[116,g-4],m=[mix(s[0],q[0],.72)+3,mix(s[1],q[1],.18)+4];rod(B,bez(s,m,[q[0]+7,q[1]+4],10.5,7.4,14),(t,l,o)=>{const w=fr(l/5.2+Math.abs(o)*.18);return o>.35&&t<3?(w<.22?C.belly[0]:C.belly[Math.min(3,t+1)]):w<.2?C.skin[Math.max(0,t-1)]:w<.4?C.skin[Math.min(3,t+1)]:C.skin[t]},1);
        const T=bossSheet(),X=100,Y=60;
        // beard, behind the jaw
        for(let i=0;i<8;i++){const a=X-8+i*2.6,l=(i===2||i===3?19:i===1||i===4?16:i===0?11:12-(i-5)*2.4);rod(T,bez([a,Y+6+jaw*.5,3.1],[a-1,Y+7+l*.6,2.4],[a-2-bs*1.6+Math.sin(i*1.7+bs)*1,Y+6+l+jaw*.4,.7],3.1,.6,7),i>5?[C.white[0],C.white[0],C.white[1],C.white[2]]:C.white,.7)}
        // lower jaw, then the skull with its beak
        rod(T,[[X+6,Y+3,5],[X-5,Y+4.6+jaw*.8,4.2],[X-11,Y+3.6+jaw*1.1,2.4]],C.skin,1);if(jaw>1.5){const o=[];for(let x=-11;x<4;x++){const u=(x+11)/15;for(let y=0;y<jaw*(1-u*.7)+1;y++)o.push([X+x,Y+2+y,y>jaw*.6&&x>-7?'#e87078':'#5a1828'])}T.part(o,.5)}
        const o=[];for(let y=-13;y<=5;y++)for(let x=-14;x<=13;x++){const a=(x-1)/12.4,b=(y+3)/9.4,d=a*a+b*b,bk=x<-6&&y>-8&&y<5&&x>-14.5+Math.max(0,-y-3)*1.1+Math.max(0,y-2.5)*1.2;if(d>1&&!bk)continue;const t=d>1?(y<-1?3:y<3?2:1):lit(a,b,Math.min(1,d)),k=x<-9.4&&!(y<-6);o.push([X+x,Y+y,k?C.belly[Math.min(3,t+(y<0?1:0))]:fxRand((x>>1)*7+(y>>1)*31+900,5)>.84?C.skin[Math.min(3,t+1)]:C.skin[t]])}T.part(o,1);
        T.part([[X-13,Y-1.4,C.ink],[X-12,Y-1.4,C.belly[0]]],0);
        // the mouth line, and the corner that says how things are
        if(jaw<=1.5){const m=[];for(let x=-13;x<=3;x++)m.push([X+x,Y+3+(x>-1?-mouth*(x+1)*.45:0)+(x<-10?1:0),C.ink]);T.part(m,0)}
        for(const[a,b]of[[7,-3],[8,-1],[8,1],[7,3],[10,-4],[11,-2],[11,0]])T.part([[X+a,Y+b,C.skin[0]]],0);
        // eye, spectacles, eyebrow
        const ex=X-3,ey=Y-4;oval(T,ex,ey,5,5,C.white,.6);
        if(eyes==='shut'||eyes==='happy'){oval(T,ex,ey,5,5,C.skin,0);for(let n=-4;n<=4;n++){const u=n/4,d=eyes==='happy'?-(1-u*u)*2.6+1:(1-u*u)*2-.2;T.part([[ex+n,ey+d,C.ink],[ex+n,ey+d+1,C.skin[0]]],0)}}
        else if(eyes==='dizzy'){for(let n=0;n<16;n++){const z=n*.27,w=n*.62+p.dz*TAU_;T.part([[ex+Math.cos(w)*z,ey+Math.sin(w)*z,C.ink]],0)}}
        else{const r=eyes==='wide'?2:2.5,a=ex+lk[0]*2,b=ey+lk[1]*2+.4;oval(T,a,b,r,r,(t,i,j,d)=>d>.6?C.wood[1]:C.ink,0);T.part([[a-1,b-1,'#ffffff']],0);if(eyes==='half'||eyes==='glare'||eyes==='sleepy'){const c=[],lv=eyes==='sleepy'?1.4:eyes==='half'?-1:-1.6;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const l=lv+(eyes==='glare'?-i*.35:0);if(i*i+j*j<=25&&j<l)c.push([ex+i,ey+j,j>l-1.2?C.ink:C.skin[j<-2?2:1]])}T.part(c,0)}}
        {const c=[],y=ey+(p.sp||0);for(let i=0;i<40;i++){const w=i/40*TAU_;c.push([ex+Math.cos(w)*6.2,y+Math.sin(w)*6.2,w>3.3&&w<5?C.gold[3]:C.gold[2]])}for(let i=0;i<11;i++)c.push([ex+6.4+i,y-1.4+i*.1,C.gold[i<7?2:1]]);c.push([ex-7,y,C.gold[2]],[ex-8,y+1,C.gold[1]]);T.part(c,.35);T.part([[ex-3,y-4,'#ffffff'],[ex-4,y-3,'#ffffff']],0)}
        for(let i=0;i<6;i++){const u=i/5,x=ex-6+u*13,y=ey-7+brow*(u-.5)*3.4-Math.sin(u*3.14)*1.6-Math.max(0,-brow)*.6;rod(T,[[x,y,2.5],[x-2.4-(1-u)*2,y+2.6+(i%2)*1.2,.8]],C.white,.6)}
        // a loaf in the mouth
        if(p.bread)loaf(T,'round',X-13,Y+4+jaw*.3);
        spin(B,T,ha,X+7,Y+4,q[0]+7,q[1]+4,1,1,1,44)}
      // the last bit of neck goes under the shell
    }
    // ---- the chimney goes round with the shell
    const chx=CX+17*Math.cos(F*1.05),top=BY-H+by;if(build>=1){const w=6.5,y0=top-13-cs*4,o=[];for(let y=Math.round(y0);y<=top+12;y++){const r=Math.floor((y-y0)/4),e=(y-y0)%4<1;for(let x=-w;x<=w;x++){const u=x/w,t=u<-.55?3:u<.1?2:u<.65?1:0,j=fr((x+8+(r%2)*3.4)/6.6)<.16;o.push([chx+x*(1+cs*.12),y,e||j?C.mor[Math.max(0,t-1)]:C.bk[(r*3+(x>0?1:0))%3][t]])}}B.part(o,1);
      oval(B,chx,y0,9,3,C.stone);oval(B,chx,y0-2.4,9,3,C.stone);oval(B,chx,y0-3,5.6,1.6,(t,a,b)=>heat>.3?(b>0?C.fire[heat>1.3?3:1]:C.ink):C.ink,0);for(let i=0;i<6;i++)B.part([[chx-8+i,y0-4.6+(i>4?1:0),'#ffffff'],[chx-8+i*1.1,y0-3.6,'#ffffff']],0)}
    // ---- the shell: a dome of bricks with stone ribs, and an oven's mouth in it
    {const o=[],hb=build>=1?1:build,glow=cl(heat);for(let y=Math.ceil(g-H);y<=g;y++){const ny=(g-y)/H;if(ny>hb+.02)continue;const wv=Math.sqrt(Math.max(0,1-Math.pow(ny,2.15)))*RX;for(let x=Math.round(-wv);x<=wv;x++){const nx=x/RX,r2=nx*nx+ny*ny,nz=Math.sqrt(Math.max(.0001,1-Math.min(.9999,r2))),la=Math.atan2(nx,nz)-F,th=Math.asin(Math.min(1,ny)),L0=-.5*nx+.62*ny+.6*nz;
          let t=L0>.93?3:L0>.5?2:L0>.08?1:0;const row=Math.floor((ny*H)/4.3),nb=Math.max(5,Math.round(27*Math.cos(th*.93)))||5,cf=fr((la/TAU_+2)*nb+(row%2)*.5),ci=Math.floor((la/TAU_+2)*nb+(row%2)*.5);
          if(build<1&&row>=Math.floor(hb*H/4.3)-1&&fxRand(ci,row)>.5+(hb*H/4.3-row)*.5)continue;
          const LA=Math.atan2(Math.sin(la),Math.cos(la)),u=LA/AW,v=(ny*H)/AH,av=v<.5?Math.abs(u):Math.hypot(u,(v-.5)/.5);
          let c;
          if(av<1&&Math.abs(LA)<1){ // inside
            const fl=flame(u,v-.05,ft,heat);const lf=[[-.42,.44,.3],[.36,.5,.33]].map(([a,b,q])=>{const e=(u-a)/b,z=(v-.1)/q;return e*e+z*z<1&&v>.06?[e,z]:0}).find(Boolean);
            if(heat>1.6)c=C.fire[fl<0?3:4];
            else if(lf&&!p.nob){const[e,z]=lf,T=lit(e,-z,e*e+z*z);c=heat<.2?C.crust[Math.max(0,T-2)]:Math.abs(fr(e*1.4+z*.4)-.5)<.12&&z>0?'#fff0c8':C.crust[T]}
            else if(v<.07)c=heat>.2?C.fire[fr(u*3.1+ft*2)<.5?1:2]:C.stone[0];
            else if(fl>=0)c=C.fire[fl];
            else c=heat<.2?(av>.8?'#241626':'#170e20'):av>.84?'#7a2418':v>.72?'#30121e':(Math.floor(v*9)+Math.floor(u*4+9))%3===0?'#5e1c1a':'#481622'}
          else if((v<.5?Math.abs(u):av)<1.3&&v<1.28&&Math.abs(LA)<1){const s=v<.5?Math.floor(v*7):Math.floor(Math.atan2(v-.5,u)*3.2),q=v<.5?fr(v*7)<.14:fr(Math.atan2(v-.5,u)*3.2)<.12;c=q?C.stone[0]:C.stone[Math.min(3,t+((s&1)&&t<3?1:0))];if(av<1.07&&glow>.3)c=C.fire[2]}
          else{const rib=th<1.02&&th>.3&&Math.abs(fr((LA/TAU_)*6+.0+.5)-.5)*TAU_/6*Math.cos(th)<.055&&Math.abs(LA)>.3,rg=Math.abs(th-1.04)<.05||Math.abs(th-.27)<.035&&Math.abs(LA)>.62;
            if(rib||rg)c=C.stone[fr(la*7+th*5)<.12?Math.max(0,t-1):t];
            else{const b=C.bk[Math.floor(fxRand(ci,row+7)*3)],my=fr((ny*H)/4.3)<.22,mx=cf<.13;if(my||mx)c=C.mor[Math.max(0,t-1)];else{const hi=fr((ny*H)/4.3)>.74&&t<3&&t>0;c=b[Math.min(3,t+(hi?1:0))];if(fxRand(ci*3,row)>.9)c=C.stone[t]}
              // soot over the mouth, light around it
              if(Math.abs(LA)<.3&&v>1.28&&v<1.28+.5*fxRand(Math.round(LA*20)+40,2)+.12)c=t>1?C.mor[1]:C.mor[0];else if(glow>.3&&Math.hypot(u,v-.4)<1.75&&t<2&&!my)c=b[t+1]}}
          // flour has settled on top, as it does on everything here
          const sn=th-1.2-Math.sin(la*5)*.09-Math.sin(la*3+1)*.05;if(sn>0&&build>=1)c=sn<.05?C.white[1]:C.white[t>1?3:2];
          o.push([CX+x,y,c])}}B.part(o,1)}
    // ---- the rim: slabs of stone, and what is cooling on it
    {const o=[];for(let j=-2;j<=6;j++){const w=RX+4-(j<0?1.5:j>4?2:0);for(let x=-w;x<=w;x++){const u=x/w,la=Math.asin(u)-F,q=fr((la/TAU_+1)*15),t=j<0?3:u<-.62?3:u<.2?2:u<.7?1:0;o.push([CX+x,g+j+Math.round((1-u*u)*2),q<.07&&j>=0?C.stone[0]:j<0?(fxRand(Math.round(la*22)+90,3)>.45?C.white[3]:C.stone[3]):j>4?C.stone[Math.max(0,t-1)]:fxRand(Math.floor(la*17)+200,j)>.85?C.stone[Math.max(0,t-1)]:C.stone[t]])}}if(build>=1||build>.05)B.part(o,1);
      if(build>=1&&!cap)for(const[la,w]of[[-.86,'moon'],[.72,'round'],[2,'melon']]){const a=la+F;if(Math.cos(a)>.25)loaf(B,w,CX+(RX+1)*Math.sin(a),g-3+Math.cos(a)*1.5)}}
    if(build>=1){leg(119,p.l0,0);leg(180,p.l2,0);if(by<9.5){// a tail, of a kind
      rod(B,[[190,g+4,3.4],[196,g+7+p.tl*2,1]],C.skin,1)}}
    if(tilt||sx!==1||sy!==1||face!==1||p.ix){const q=CX-4+pv;spin(S,B,tilt,q,95,q+p.ix,95,sx*face,sy);return clipGround(S,BG_+3).done()}
    return clipGround(B,BG_+3).done()}
  const B0={by:0,phi:0,heat:1,ft:0,h:[101,46],ha:0,jaw:0,eyes:'half',lk:[-1,.1],brow:0,tilt:0,pv:0,sx:1,sy:1,build:1,face:1,cs:0,gone:0,bs:0,mouth:.3,cap:0,soot:0,l0:0,l1:0,l2:0,l3:0,tl:0,bread:0,nob:0,sp:0,dz:0,ix:0,dx:0,y:0,size:1};
  const flow=(k,keys,n)=>{let i=keys.length-1;while(i&&keys[i][0]>k)i--;const a={...B0,...keys[(i+keys.length-1)%keys.length][1]},b={...B0,...keys[i][1]},m=keys[i][2]||n,u=ss((k-keys[i][0]+1)/m),o={};for(const q in b)o[q]=typeof b[q]==='number'?mix(a[q],b[q],u):Array.isArray(b[q])?b[q].map((v,j)=>mix(a[q][j],v,u)):u<.35?a[q]:b[q];return o};
  const HIT={tilt:7,pv:22,h:[104,38],ha:22,jaw:7,eyes:'dizzy',brow:-2,sp:-4,l0:7,cs:.8,heat:.5,bs:-3,mouth:-1};
  const IN={by:11,h:[124,72],eyes:'shut'};
  const LIGHT=31,UP=38,HEAD=45,TURN=16,RO=29,RHIT=33,TALL=16,DROP=23,LHIT=30,SAD=17,GIVE=28,GO=48,WALK=65;
  MONSTERS.oventortoise=boss4(draw,B0,{
    arrive:[[(k,u)=>({...IN,build:Math.max(.02,u*.985),heat:0,cap:1,sy:1+wob(k,.012)}),LIGHT-4],[k=>({...IN,heat:0,cap:k<2?1:0,cs:[1.4,.6,-.3,0][k],sy:[.96,1.03,1,1][k]}),4],[(k,u)=>({...IN,heat:[.3,1.9,1.5,1.2,1,1,1][k],ft:k*.12,sy:[1,1.05,1.02,1,1,1,1][k]}),UP-LIGHT],[(k,u)=>({by:11-11*ss(u*1.1)+(k>4?wob(k,.7):0),h:[124,72],eyes:'shut',ft:.84+k*.08,tilt:Math.sin(u*6)*2,l0:0}),HEAD-UP],
      [(k,u)=>({h:[mix(120,100,ss(u*1.3)),mix(70,50,ss(u*1.3))],ha:-6,eyes:'shut',ft:1.4+k*.08}),6],[{h:[100,48],eyes:'sleepy',lk:[-1,.4],brow:-1,ft:2},5,3],[{h:[98,40],ha:7,eyes:'glare',brow:2,jaw:5,heat:1.45,cs:1,ft:2.6,sy:1.03,bs:-1.5},8,3,'back'],[{ft:3.1},5,5]],
    idle:[[k=>{const o=flow(k,[[0,{}],[12,{h:[101,52],ha:-9,eyes:'sleepy',mouth:0,bs:.4},14],[28,{h:[102,60],ha:-20,eyes:'shut',mouth:0,bs:.9},12],[42,{h:[101,44],ha:5,eyes:'wide',brow:-1.6,lk:[1,.3],heat:1.18,cs:.5},4],[50,{h:[103,43],ha:12,eyes:'shut',brow:-1,mouth:1},6],[60,{h:[102,45],ha:3,eyes:'happy',brow:-1,mouth:1.4},7],[71,{}]],8),s=k/80;o.ft=s*TAU_;o.h=[o.h[0],o.h[1]+Math.sin(s*TAU_*2)*.8];o.bs+=Math.sin(s*TAU_*2-1)*.5;o.tl=Math.sin(s*TAU_*4)*(k>58&&k<74?1.6:.3);o.sy=1+Math.sin(s*TAU_*2)*.008;if(k===5||k===6)o.eyes='shut';return o},80]],
    roar:[[{h:[100,43],ha:4,eyes:'glare',brow:2,ft:.3},5,4],[k=>({h:[mix(100,99,k/11),43+k*1.5],ha:3-k*1.2,eyes:'glare',brow:2.4,phi:-68*ss((k-1)/9),heat:1+k*.035,ft:.3+k*.09,by:wob(k,.7),cs:.3+(k%3===0?.5:0),bs:.4}),TURN-5],[k=>({phi:-68,h:[98,74],ha:-16,eyes:k<6?'shut':'glare',brow:2.6,heat:Math.min(2,1.4+k*.07),ft:1.4+k*.16,sx:1.02+k*.003,sy:1-k*.006,tilt:Math.min(5,k*.8),pv:26,dx:k%2?.8:-.8,cs:k%2?.6:-.2,mouth:-1}),RO-TURN,3],
      [k=>({phi:-68,h:[99,80],ha:-20,eyes:'shut',brow:2,heat:2.2,ft:k*.3,tilt:-3+wob(k,1.2),pv:26,dx:[2,5,6][k]??6+wob(k,1),sy:1.03,cs:.8+wob(k,.3),mouth:-1}),19],[(k,u)=>({phi:-68,h:[99,mix(78,68,u)],ha:-12,eyes:'half',lk:[-1,-.4],brow:-1,heat:mix(1.4,.45,u),ft:k*.1,dx:6*(1-u)}),7],[(k,u)=>({phi:-68*(1-ss(u)),h:[mix(99,101,u),mix(68,48,ss(u))],ha:-12*(1-u),eyes:'half',brow:0,heat:mix(.45,1,u),ft:.7+k*.09,by:wob(k,.6)}),12],[{ft:1.8},5,4]],
    loaves:[[{h:[101,42],ha:8,eyes:'wide',brow:-1,cs:-.3,ft:.3},5,4],[(k,u)=>({by:-ss(u*1.4)*7,h:[101,mix(42,33,ss(u*1.4))],ha:12,eyes:'glare',brow:2,heat:1+u*.5,cs:-.4-u*.5,ft:.3+k*.1,sy:1+u*.05,sx:1-u*.02,tilt:k>6?wob(k,.8):0}),TALL-5],[(k,u)=>({by:-7,y:Math.sin(u*1.57)*9,h:[mix(103,126,u*1.4),mix(36,70,u*1.4)],eyes:'shut',heat:1.6,cs:-1,ft:1.4+k*.1,sy:1.04,l0:u*8,l1:u*8,l2:u*8,l3:u*8}),4,1],[k=>({by:[2,8,11][k],y:[12,6,0][k],h:[126,72],eyes:'shut',heat:1.7,cs:-.6,ft:1.8,sy:[1.06,1.08,1.04][k]}),DROP-TALL-4],
      [k=>({...IN,heat:k<3?2:1.6-k*.04,ft:2+k*.12,sy:[.86,.9,1.05,1.03,.99,1][k]??1,sx:[1.08,1.05,.97,.98,1,1][k]??1,cs:k<14?[2,1.4,-.6][k%3]:0,cap:1}),19],[(k,u)=>({by:11-11*ss(u),h:[mix(122,101,ss(u*1.3-.3)),mix(72,52,ss(u*1.3-.3))],eyes:'sleepy',lk:[-1,.4],heat:.9,ft:4+k*.08,cap:1,tilt:Math.sin(u*6)*1.5}),12],[{eyes:'happy',mouth:1.4,brow:-1,jaw:0,h:[101,44],ha:4,ft:5,cap:1},8,4],[{ft:5.6},5,5]],
    hurt:[[HIT,5,1],[{tilt:-3,pv:-20,h:[101,54],ha:-14,eyes:'dizzy',dz:.4,brow:-2,sp:3,jaw:2,heat:.7,bs:2,mouth:-1,ft:.4},4,2],[{h:[101,50],eyes:'shut',ft:.6},1,1],[{ft:.9},4,3]],
    escape:[[HIT,5,1],[k=>({tilt:wob(k,1.4),h:[100,56],ha:-14,eyes:'dizzy',dz:k*.05,brow:-3,sp:2,heat:.6-k*.08,mouth:-1,ft:k*.1,by:3}),6],[(k,u)=>({by:3,h:[100,54],ha:-8,eyes:'half',brow:-2,lk:[-1,.4],heat:.12*(1-u),mouth:-1}),SAD-11],[k=>({by:2,h:[mix(100,106,ss(k/6)),mix(54,42,ss(k/6))],ha:16*ss(k/6),eyes:'wide',lk:[1,.6],brow:-3,mouth:-1.4,heat:0,bs:-.6}),GIVE-SAD],
      [(k,u)=>({by:2,h:[mix(106,96,ss(u)),mix(42,56,ss(u))],ha:mix(16,-6,u),bread:1,nob:1,jaw:4,eyes:'half',lk:[-1,.4],brow:-2,heat:0}),7],[(k,u)=>({by:4,tilt:-3*ss(u*2),pv:-20,h:[mix(96,91,ss(u*1.6)),mix(56,78,ss(u*1.6))],ha:-14,bread:k<7?1:0,nob:1,jaw:k<7?4:1,eyes:'half',brow:-2,heat:0}),8,1],[{h:[100,50],ha:0,nob:1,eyes:'happy',brow:-2,mouth:1.2,heat:0},GO-GIVE-15,4],
      [(k,u)=>({nob:1,heat:0,by:11*ss(u*1.2),h:[mix(101,124,u*1.3),mix(50,72,u*1.3)],eyes:'happy',brow:-2,mouth:1}),4],[(k,u)=>({...IN,nob:1,heat:0,cap:1,phi:u<.5?-180*u:-180*(1-u),face:u<.5?1:-1,pv:4,ix:-14*ss(u),by:11+wob(k,.7)}),8],[(k,u)=>({nob:1,heat:0,face:-1,pv:4,ix:-14,by:11-11*ss(u),h:[mix(120,101,ss(u*1.2)),mix(70,50,ss(u*1.2))],eyes:'half',mouth:.6}),5],[(k,u)=>({nob:1,heat:k>10?.55:0,ft:k*.12,face:-1,h:[101,50+Math.sin(k*.55)*1.6],eyes:k>10?'happy':'half',brow:-1,mouth:1,pv:4,ix:-14,dx:130*Math.pow(u,1.2),by:Math.abs(Math.sin(k*.55))*1.4,l0:Math.max(0,Math.sin(k*.55))*4,l3:Math.max(0,Math.sin(k*.55))*4,l1:Math.max(0,-Math.sin(k*.55))*4,l2:Math.max(0,-Math.sin(k*.55))*4,size:1-u*.2}),33],[{gone:1,size:.01},4]]
  },{hits:{roar:RHIT,loaves:LHIT},shake:{arrive:LIGHT,roar:RO,loaves:DROP},gone:98});
  const M=MONSTERS.oventortoise;M.base=B0;

  // ---- fire, smoke, bricks and bread
  const Mv=M.moves,FI=C.fire,SM=C.smoke;
  const kept={},stamp=(id,w,h,f)=>kept[id]||(kept[id]=(()=>{const T=pxSheet(w,h);f(T);return T.done()})());
  const put=(p,g,x,y,a=0)=>{const h=g.length,w=g[0].length,s=Math.sin(-a),c=Math.cos(-a),R=Math.ceil(Math.hypot(w,h)/2);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const q=g[Math.round(h/2+i*s+j*c)],k=q&&q[Math.round(w/2+i*c-j*s)];if(k&&y+j<=GY+4)p(x+i,y+j,k)}};
  const bread=(p,w,x,y,a=0)=>put(p,stamp(w,36,26,T=>loaf(T,w,18,13)),x,y,a);
  const brick=(p,x,y,a,n)=>put(p,stamp('b'+n%3,16,12,T=>{const o=[];for(let j=0;j<5;j++)for(let i=0;i<10;i++)o.push([3+i,3+j,C.bk[n%3][j<1?3:i>7||j>3?1:2]]);T.part(o,1)}),x,y,a);
  const cloud=(p,k,x,y,seed,n=5,up=1.4,K=SM,dr=.5)=>{if(k<0||k>24)return;for(let i=0;i<n;i++){const u=k-i*1.7;if(u<0)continue;const r=2.4+u*.3,X=x+Math.sin(u*.3+i+seed)*(1+u*.2)+u*dr,Y=y-u*up-i;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(a*a+b*b<=r*r&&fxRand((a|0)*7+(b|0)*13+i,seed)>u/21+.02)p(X+a,Y+b,a+b<-r*.5?K[3]:a+b<r*.5?K[2]:K[1])}};
  const spark=(p,x,y,c)=>{p(x,y,FI[4]);p(x+1,y,FI[c]);p(x,y+1,FI[c])};
  const steam=(p,k,x,y)=>{for(let i=0;i<9;i++){const u=(k*.7+i*2)%18;p(x+Math.sin(u*.6+i)*2+(i%3-1)*3,y-u,u<9?'#ffffff':C.white[1]);if(u<9)p(x+1+Math.sin(u*.6+i)*2+(i%3-1)*3,y-u,'#ffffff')}};
  // the smoke of the chimney goes up behind everything
  BOSS_BACK.oventortoise=function(p,mv,k){if(mv==='arrive'&&k<LIGHT+4||mv==='escape'||mv==='roar'&&k>8&&k<62)return;const P=(mv==='idle'?Mv.idle[((k%80)+80)%80]:Mv[mv]&&Mv[mv][Math.max(0,Math.min(Mv[mv].length-1,Math.floor(k)))]||[B0])[0];for(let i=0;i<4;i++)cloud(p,(k+i*20)%80,CX+17+(P.dx||0),9+(P.by||0),i+2,5,1,SM,.7)};
  BOSS_FX.oventortoise=function(p,mv,k,F){const{puff,star,bits,ring:hoop,glint}=F,P=(mv==='idle'?Mv.idle[((k%80)+80)%80]:Mv[mv][Math.max(0,Math.min(Mv[mv].length-1,Math.floor(k)))])[0],dx=P.dx||0,cx=CX+17;
    const embers=(n,q)=>{for(let i=0;i<n;i++){const u=(q+i*9)%26;if(u<16)spark(p,CX-10+i*7+Math.sin(u*.5+i)*3,72-u*1.5,1+(i&1))}};
    if(mv==='idle'){const q=k%80;embers(3,q+4);if(q>=40&&q<52){glint(p,q-40,CX-8,66,6);star(p,q-40,cx,8,8,BC.gold)}if(q>=42&&q<66)for(let i=0;i<14;i++){const u=(q-42)-i*.8;if(u>0&&u<17){const v=u/17;p(mix(CX-12,107,v),mix(62,46,v)-Math.sin(v*3.14)*12+Math.sin(v*9+i)*1.6,'#ffffff');p(mix(CX-12,107,v),mix(62,46,v)-Math.sin(v*3.14)*12+Math.sin(v*9+i)*1.6+1,C.crust[3])}}
      if(q>=24&&q<42)for(let i=0;i<2;i++){const u=(q-24-i*8);if(u>0&&u<13){const x=90-u*.5,y=44-u*1.6,s=2+Math.min(3,u*.4);for(let e=0;e<=s;e++){p(x+e,y,'#ffffff');p(x+e,y+s,'#ffffff');p(x+s-e,y+e,'#ffffff');p(x+e,y+s+1,C.white[0])}}}}
    if(mv==='arrive'){for(let i=0;i<40;i++){const t=1+i*.62,u=(k-t)/8;if(u<0||u>=1)continue;const row=i/40,w=Math.sqrt(Math.max(0,1-row*row))*RX,x1=CX+(fxRand(i,3)*2-1)*w*.85,y1=91-row*H,x0=x1+(fxRand(i,4)-.5)*150,y0=-14;brick(p,mix(x0,x1,u),mix(y0,y1,u*u),(1-u)*6*(i%2?1:-1),i)}
      for(let i=0;i<9;i++)puff(p,k-3-i*2.8,CX+(i%2?1:-1)*(44-i*3),GY-i*5,7,C.smoke,i);
      star(p,k-LIGHT+2,CX,78,12,FI);hoop(p,k-LIGHT-1,CX,72,14,84,[FI[1],FI[2],FI[3],FI[4]],.8,8);if(k>=LIGHT+1&&k<LIGHT+16){const u=k-LIGHT-1;for(let i=0;i<24;i++){const a=-3+i*.123,X=CX+Math.cos(a)*u*(3+i%4),Y=74+Math.sin(a)*u*(2.6+i%3)+u*u*.22;if(Y<GY+3)spark(p,X,Y,1+(i&1))}}
      for(let i=0;i<4;i++)puff(p,k-UP-i,CX-36+i*24,GY,10,BC.snow,i+3);puff(p,k-HEAD,108,72,8,C.smoke,3);if(k>58)for(let i=0;i<3;i++)cloud(p,k-58,cx,6,i,3,1.2);bits(p,k-57,cx,8,10,FI)}
    if(mv==='roar'){const mx=CX-38+dx,my=78;
      if(k>4&&k<TURN+1){for(let i=0;i<9;i++){const u=(k*2+i*3)%9,x=CX-44+fxRand(i,2)*88;p(x-u*1.4,84-u*.3,C.stone[2]);p(x-u*1.4+1,84-u*.3,C.stone[3])}for(const s of[-1,1])puff(p,(k%5),CX+s*44,86,5,C.smoke,k>>2)}
      if(k>=TURN&&k<RO){const u=k-TURN;for(let i=0;i<34;i++){const a=(fxRand(i,2)+u*.1)%1,b=a*a,X=mix(mx-74*fxRand(i,3)-14,mx,b),Y=mix(my+(fxRand(i,4)-.5)*66,my-8,b);for(let e=0;e<4+a*7;e++)if(Y<GY+3)p(X-e*(1-b),Y,e<2?'#ffffff':e<5?FI[3]:FI[2])}const r=4+u*.75;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const d=Math.hypot(a,b)/r;if(d<1&&(d<.5||(a+b+k)%2===0))p(mx-1+a*.6,my-9+b,d<.4?FI[4]:d<.7?FI[3]:FI[2])}}
      const u=k-RO;if(u>=0&&u<25){const on=u<18,front=Math.min(1,(u+1)/4),tail=on?0:(u-18)/7,Ln=mx+8;
        for(let i=0;i<Ln*1.02;i++){const t=i/Ln,X=mx-i;if(t>front||t<tail*1.1-.05)continue;const w=(6+t*t*5+t*18)*(on?1:(1-tail*.5)*Math.sqrt(cl((t-tail*1.1+.05)/.3)))*(t>front-.12?Math.sqrt(Math.max(0,(front-t)/.12))*.7+.3:1),cy=my-9-t*5+Math.sin(t*5-u*.5)*2.2,n1=Math.sin(i*.17+u*1.5)*.13+Math.sin(i*.31+u*2.3)*.1+Math.sin(i*.07+u*.9)*.1,n2=Math.sin(i*.19+u*1.7+2)*.13+Math.sin(i*.29+u*2.1+1)*.1;
          for(let j=-w*1.35;j<=w*1.2;j++){const Y=Math.round(cy+j);if(Y>GY+3)break;const d=j<0?-j/w/(1+n1):j/w/(1+n2),e=d+t*.18+Math.sin(j*.5+i*.22+u*1.9)*.09;if(d>1.12)continue;p(X,Y,e<.4?FI[4]:e<.64?FI[3]:e<.88?FI[2]:e<1.06?FI[1]:FI[0])}
          // tongues that let go
          if(i%9===0){const q=(u*1.3+i*.37)%6;for(let e=0;e<7-q;e++){const y=cy-w*(1.05+q*.1)-e-q*1.6;p(X-e*.7-q*2,y,FI[e<2?2:e<4?1:0]);p(X-e*.7-q*2+1,y,FI[e<2?3:1])}}}
        for(let i=0;i<26;i++){const a=(fxRand(i,7)+u*.1)%1;if(a<front&&a>tail)spark(p,mx-a*Ln*1.1,my-9-a*12+(fxRand(i,8)-.5)*(14+a*58),1+(i&1))}}
      const h=k-RHIT;star(p,h,HX+6,GY-24,26,[FI[1],FI[2],FI[3],FI[4]]);hoop(p,h,HX+4,GY-24,10,62,[FI[1],FI[2],FI[3],FI[4]],.9,8);if(h>=0&&h<30)for(let i=0;i<5;i++)cloud(p,h-8-i*2,HX-14+i*9,GY-4,i+5,4,1.5,['#2e2438','#4a3e58','#6e6280','#948aa6'],.2);if(h>12&&h<36)for(let i=0;i<7;i++){const x=6+i*12,r=2.6+Math.sin(h*.9+i*2)*1.2-(h-12)*.09;for(let e=0;e<r*2;e++){p(x,GY+3-e,FI[e<r?3:1]);if(e<r)p(x+1,GY+3-e,FI[2]),p(x-1,GY+3-e,FI[1])}}
      if(k>48&&k<62)for(let i=0;i<2;i++)cloud(p,k-48-i*3,mx-2,my-14,i+3,4,1.2)}
    if(mv==='loaves'){if(k>5&&k<TALL)embers(4,k*2);const u=k-DROP;star(p,u,CX,GY-6,34,[C.stone[2],C.stone[3],'#ffffff','#ffffff']);hoop(p,u,CX,GY+1,40,150,BC.snow,.2,11);hoop(p,u-2,CX,GY+1,36,130,C.stone,.2,11);for(const s of[-1,1])for(let i=0;i<4;i++)puff(p,u-i*1.3,CX+s*(38+i*14),GY,14-i*2,BC.snow,s+i*3+5);
      if(u>=0&&u<9)for(let i=0;i<8;i++){const x=6+i*13,hh=Math.max(0,Math.sin((u-(8-i)*.35)*.9))*7;for(let e=0;e<8;e++)p(x+e,GY+2-hh-(e%3),BC.snow[2]),p(x+e,GY+3-hh,BC.snow[1])}
      // the bread: each one has its own moment to leave, and its own place to land
      const L=[['round',0,46,7,54],['stick',1,24,8.4,60],['moon',3,62,8,50],['melon',4,36,9.6,62],['round',6,12,10,58],['stick',7,54,10.6,66],['melon',9,72,11,54],['moon',10,30,11.4,60]];
      L.forEach(([w,t,x1,T,hg],i)=>{const v=(u-t)/T;if(v<0)return;const x0=cx,y0=14,stick=w==='stick';if(v<1){const X=mix(x0,x1,v),Y=mix(y0,GY-3,v*v)-Math.sin(v*3.14)*hg*.42;for(let e=1;e<6;e++){const z=v-e*.03;if(z>0)spark(p,mix(x0,x1,z)+((e*7+i)%5-2),mix(y0,GY-3,z*z)-Math.sin(z*3.14)*hg*.42+((e*5+i)%5-2),e<3?2:1)}bread(p,w,X,Y,stick?mix(-2.4,-1.35,v):u*.5*(i%2?1:-1));return}
        const a=(v-1)*T;star(p,a,x1,GY-6,11,[C.crust[1],C.crust[2],C.crust[3],'#fff0c8']);puff(p,a,x1,GY,6,BC.snow,i);if(a>24)return;const b=stick?0:Math.abs(Math.sin(a*.55))*13*Math.exp(-a*.2),X=stick?x1:x1-Math.min(a,9)*1.6*(i%2?1:-1);if(a>18&&a%2>1)return;bread(p,w,X,stick?GY-9:GY-3-b,stick?-1.35+wob(a*2,.12)*Math.exp(-a*.3):a<9?a*.35*(i%2?-1:1)*Math.exp(-a*.25):0);if(a>6&&i%2===0)steam(p,a+i*3,X,GY-12)});
      for(let i=0;i<8;i++)star(p,u-i*1.45,cx,8,9,FI);const h=k-LHIT;star(p,h,HX+4,GY-34,18,BC.gold);hoop(p,h,HX+4,GY-34,6,40,[C.crust[1],C.crust[2],C.crust[3],'#fff0c8'],.8,7)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<16){star(p,k,110,64,20,BC.gold);for(let i=0;i<3;i++)cloud(p,k-i,cx-4+i*4,8,i+6,4,1.5,['#2e2438','#4a3e58','#6e6280','#948aa6'],.6);if(k<16)for(let i=0;i<7;i++){const a=-2.8+i*.4,v=4+i%3,X=118+i*5+Math.cos(a)*v*k,Y=50+Math.sin(a)*v*k+k*k*.42;if(Y<GY+2)brick(p,X,Y,k*.5+i,i)}for(let i=0;i<3;i++)puff(p,k-1,CX-20+i*18,74,7,['#4a3e58','#6e6280','#948aa6','#ccc6de'],i);
      if(mv==='stun'&&k>4&&k<24)for(let i=0;i<3;i++){const a=k*.34+i*2.09;bread(p,['moon','round','melon'][i],101+Math.cos(a)*22,(k<14?9:24)+Math.sin(a)*3,0)}}
    if(mv==='escape'){if(k>9&&k<GIVE)for(let i=0;i<2;i++)cloud(p,(k-9-i*8)%22,CX-4+i*10,70,i+1,3,1,SM,.2);
      // the last loaf stays here
      if(k>=GIVE+14&&k<116){const x=78-Math.min(12,(k-GIVE-14)*1.4);bread(p,'round',x,GY-3,0);if(k<108)steam(p,k,x,GY-11);if(k<GIVE+22)glint(p,k-GIVE-14,x-6,GY-9,5)}
      for(let i=0;i<8;i++){const t=WALK+4+i*4;puff(p,k-t,CX-48+130*Math.pow(i*4/33,1.2),GY,6,BC.snow,i)}
      if(k>GO+3&&k<GO+13)for(const q of[-1,1])puff(p,k%4,CX-6+q*44,86,5,C.smoke,k>>2);const g=k-WALK-10;star(p,g,CX+dx-14,74,12,FI);if(g>2&&g<20){const x=CX-17+dx-10,y=10-g*.35,r=1+Math.min(3,g*.35);['.##.##.','#######','#######','.#####.','..###..','...#...'].forEach((l,j)=>[...l].forEach((c,i)=>{if(c==='#'&&r>2)p(x+i-3,y+j+4,j<2&&i<3?'#ffffff':SM[3])}))}}
  };
}
