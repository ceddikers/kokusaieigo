'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- The music-box queen: a porcelain dancer on the stage of a lacquered music box. She is a real turning figure: every fold, button and
// eye has its own place round her, so she turns like a doll and not like a picture. Her head always comes round last. The lady in the mirror
// behind her does not turn at all when she thinks that nobody is looking.
{
  const C={lac:['#0a2434','#124652','#1f7678','#74d4c4'],gold:['#7c4414','#cc8420','#ffc848','#fff2b0'],vel:['#340c30','#5c1848','#8a2860','#c05484'],ivory:['#a08cb4','#dcccdc','#fbf2ee','#ffffff'],peri:['#30347c','#5460b8','#8c9ce4','#ccd8ff'],skin:['#b88ca4','#ecc8cc','#fdeae6','#ffffff'],hair:['#481428','#8c2c30','#cc583c','#f8a068'],rose:['#8a1c4c','#d8447a','#ff86a2','#ffd2d4'],
    steel:['#3e4270','#7c86b4','#bcc6e6','#f4f8ff'],glass:['#1a2050','#2c3a7c','#5068b4','#a8c4f4'],ink:'#170e22',eye:'#1c3c8c',mouth:'#b01c44'};
  const mod=(a,n)=>((a%n)+n)%n,sn=Math.sin,cs=Math.cos,D=Math.PI/180,OX=100,OY=94,X0=142,ease=u=>u*u*(3-2*u),cl=u=>Math.max(0,Math.min(1,u)),wrap=a=>mod(a+Math.PI,TAU_)-Math.PI;
  const lit=(nx,ny)=>{const l=-.45*nx-.68*ny+.58*Math.sqrt(Math.max(0,1-nx*nx-ny*ny));return l>.8?3:l>.3?2:l>-.12?1:0};
  function rod(T,pts,w0,w1,col,sep){const w=Math.max(w0,w1)/2+1,L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const all=L[L.length-1]||1,o=[],best=new Map();
    for(let i=0;i<pts.length-1;i++){const a=pts[i],c=pts[i+1],dx=c[0]-a[0],dy=c[1]-a[1],l2=dx*dx+dy*dy||1,X1=Math.max(a[0],c[0])+w,Y1=Math.max(a[1],c[1])+w;
      for(let y=Math.floor(Math.min(a[1],c[1])-w);y<=Y1;y++)for(let x=Math.floor(Math.min(a[0],c[0])-w);x<=X1;x++){const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l2)),ex=x-a[0]-dx*t,ey=y-a[1]-dy*t,s=L[i]+Math.sqrt(l2)*t,r=(w0+(w1-w0)*s/all)/2,d=Math.sqrt(ex*ex+ey*ey)/r;if(d>1)continue;const k=y*512+x,b=best.get(k);if(!b||d<b[0])best.set(k,[d,x,y,ex/r,ey/r,s])}}
    for(const b of best.values()){const t=lit(b[3],b[4]),q=typeof col==='function'?col(t,b[5],b[5]/all):col[t];if(q)o.push([b[1],b[2],q])}
    return T.part(o,sep)}
  const box=(T,x0,y0,x1,y1,f,sep)=>{const o=[];for(let y=Math.round(y0);y<=y1;y++)for(let x=Math.round(x0);x<=x1;x++){const c=typeof f==='function'?f(x,y):f;if(c)o.push([x,y,c])}return T.part(o,sep)};
  const KEEP={},once=(k,f)=>KEEP[k]||(KEEP[k]=(()=>{const T=bossSheet();f(T);const l=[];T.g.forEach((r,y)=>r.forEach((c,x)=>{if(c)l.push([x,y,c])}));return l})());

  // ---- the dancer. th: which way she faces (0 at us, 90 at the student, 180 away). Everything about her is given as
  // [out to her side, up from the waist, forward], turned by th, and seen from a little above
  const K=.16,LOW=[10,5,3,5,-2,9],OUT=[12,9,2,20,8,4],UP=[14,20,1,7,31,1],FWD=[7,9,7,5,11,16],WRAP=[9,5,4,-3,6,8],BACK=[11,8,-5,17,4,-9],LIMP=[7,3,0,7,-6,1],mix=(A,B,u)=>A.map((a,i)=>a+(B[i]-a)*u);
  let dolls=new Map();
  function doll(q){const key=JSON.stringify(q,(k,v)=>typeof v==='number'?Math.round(v*50)/50:v);let G=dolls.get(key);if(G)return G;if(dolls.size>260)dolls=new Map();G=dance(q);dolls.set(key,G);return G}
  function dance({th=50,hd=50,al=LOW,ar=LOW,eyes='shut',flare=0,sink=0,bow=0,lag=.3,t=0,tilt=0,rib=1}){
    const T=bossSheet(),x=OX,g=OY,A=th*D,H=hd*D,W=28-sink*17,sb=sn(bow),cb=cs(bow),lift=3.4+flare*8;
    // a point of hers: side, height above the waist, forward -> [x,y,depth]
    const J=(s,h,f,a=A)=>{const d=Math.max(0,h),hh=W+(h<0?h:d*cb-f*sb),ff=f+(h<0?0:d*sb),z=s*sn(a)+ff*cs(a);return[x+s*cs(a)-ff*sn(a)+tilt*(hh/40),g-hh+z*K,z]};
    // --- ribbons and arms, sorted to the back or the front of her
    const front=[],rear=[];
    const arm=(P,side)=>{const a=J(side*5.4,10.5,0),b=J(side*P[0],P[1],P[2]),c=J(side*P[3],P[4],P[5]),z=(b[2]+c[2])/2;(z<-1?rear:front).push([z,()=>{
        const pts=[0,1,2,3,4,5].map(i=>{const u=i/5,v=1-u;return[v*v*a[0]+2*v*u*(b[0]*1.25-(a[0]+c[0])*.125)+u*u*c[0],v*v*a[1]+2*v*u*(b[1]*1.25-(a[1]+c[1])*.125)+u*u*c[1]]});
        T.blob([[c[0],c[1],2.4,2.4,C.skin]],1);rod(T,pts.map((q,i)=>i===5?[q[0]*.86+pts[4][0]*.14,q[1]*.86+pts[4][1]*.14]:q),4.6,5.2,(t,s,u)=>u>.86?C.gold[t]:u>.74?C.ivory[t]:C.peri[t],1);T.blob([[a[0],a[1]+.4,3.4,3.2,C.ivory]],1)}]);
      // the ribbon at her wrist trails behind her own turning
      if(rib>0){const n=13,L=[],R0=Math.hypot(P[3],P[5]),az=Math.atan2(side*P[3],P[5]);for(let i=0;i<=n;i++){const u=i/n,aa=A+lag*i*.55,R=R0+flare*u*15+sn(t*.35+i*.8+side)*1.6*u*(1+lag),h=P[4]-u*rib*(19-flare*17)+sn(i*.9-t*.5+side)*(1.2+flare*2.4)*u;L.push(J(sn(az)*R,Math.max(-W+1,h),cs(az)*R,aa))}
        for(let i=0;i<n;){const back=L[i][2]+L[i+1][2]<-2,run=[L[i]];let z=0;while(i<n&&(L[i][2]+L[i+1][2]<-2)===back){run.push(L[i+1]);z+=L[i+1][2];i++}
          const u0=(i-run.length+1)/n;(back?rear:front).push([z/run.length-.5,()=>rod(T,run,3.6-u0,3-u0*.6,(t,d)=>C.rose[cs(d*.42+u0*9)>.2?Math.min(3,t+1):Math.max(1,t)],1)])}}};
    arm(ar,1);arm(al,-1);
    // the big bow at the back of her waist
    {const b=J(0,1.5,-6),z=b[2],c=cs(A);(z<0?rear:front).push([z,()=>{const w=Math.max(2.4,Math.abs(c)*7);T.blob([[b[0]-w,b[1]-1,w*.9,3.6,C.rose],[b[0]+w,b[1]-1,w*.9,3.6,C.rose]],1);for(const s of[-1,1])rod(T,[[b[0],b[1]],[b[0]+s*w*.6+sn(A)*3,b[1]+13-sink*8]],3.6,4.4,C.rose,1);T.blob([[b[0],b[1],2.2,2.4,C.rose]],1)}])}
    rear.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
    // --- the stand, the shoes, the petticoats
    rod(T,[[x,g+1],[x,g-8]],2.6,2.6,C.gold,1);T.blob([[x-2.6*cs(A)-1.4*sn(A),g-2.6,2.4,2,C.rose],[x+2.6*cs(A)-1.4*sn(A),g-2.4,2.4,2,C.rose]],1);
    const Rh=17+flare*10+sink*6,RR=(h,b)=>{const q=cl((h-lift)/(W-lift)),d=Math.pow(1-Math.pow(q,2.2),.8);return 4.4+(b-4.4)*(d*(1-flare)+Math.pow(1-q,.8)*flare)};
    const skirt=(b,l0,paint)=>{const o=[];for(let j=Math.floor(l0-b*K-2);j<=W;j++)for(let i=-Math.ceil(b);i<=b;i++){let h=j,R=1,c=0,ok=1;for(let n=0;n<4;n++){R=RR(Math.min(W,Math.max(lift,h)),b);if(Math.abs(i)>R){ok=0;break}c=Math.sqrt(1-(i/R)**2);h=j+R*K*c}if(!ok||h>W+1)continue;const a=Math.asin(i/R)+A;if(h<l0+cs(a*8)*1)continue;const q=cl((h-l0)/(W-l0)),v=paint(a,h-l0,q,lit(i/R*.96,-.12-.6*q*q-flare*.25),i/R);if(v)o.push([x+i+Math.round(tilt*(j/40)),g-j,v])}T.part(o,1)};
    if(flare>.15)skirt(Rh*.66,Math.max(1.5,lift-6.5),(a,h,q,t)=>C.ivory[h<1.4?3:cs(a*14)<-.3?Math.max(0,t-1):t]);
    skirt(Rh,lift,(a,h,q,t)=>{const p=Math.floor((a/D+22.5)/45),m=Math.abs(mod(a/D+22.5,45)-22.5),fold=cs(a*8)<-.55&&q<.75?1:0,T1=Math.max(0,t-fold),B=mod(p,2)?C.peri:C.ivory,w=wrap(a)/D;
      if(h<2)return C.gold[Math.min(3,T1+(h<1?0:1))];if(h>3.2&&h<4.4)return C.rose[Math.min(3,T1+1)];if(Math.abs(w)<11-q*2&&mod(h-7,5)<1.1&&h>6&&q<.93)return C.gold[Math.abs(w)<4?3:2];if(m>20.4&&q<.96)return C.gold[Math.min(3,T1)];
      if(mod(p,2)&&Math.abs(m)<4.5&&Math.abs(h-9)<1.4)return C.gold[3];return B[T1]});
    // --- the bodice, the ruff
    {const o=[];for(let u=0;u<=12.5;u+=.5){const r=u<1.6?4.7:4.3+sn(cl((u-1)/11)*2.5)*1.9,[cx,cy]=J(0,u,0);for(let i=-Math.ceil(r);i<=r;i++){if(Math.abs(i)>r)continue;const a=Math.asin(cl(i/r*.5+.5)*2-1)+A,w=wrap(a)/D,t=lit(i/r*.95,-.15);o.push([Math.round(cx+i),Math.round(cy),u<1.8?C.rose[Math.min(3,t+1)]:Math.abs(w)<13&&mod(u,3)<1.1?C.gold[3]:Math.abs(w)<30&&Math.abs(w)>17?C.ivory[Math.max(1,t)]:Math.abs(w)>164&&mod(u,2)<1?C.ivory[2]:C.peri[t]])}}T.part(o,1);
      const[a,b]=J(0,13.4,0);T.blob([[a,b,5.4,2.3,C.ivory]],1,(i,j,t)=>mod(i+Math.round(th/9),3)===0?C.ivory[Math.max(0,t-1)]:null)}
    // --- the head
    const hc=J(0,21.5,1),r=7.6,P=bow*cs(H)*.8,cp=cs(P),sp=sn(P);
    const at=(a,e,q=r)=>{const y=sn(e),c=cs(e),z=c*cs(a-H),X=c*sn(a-H),yy=y*cp-z*sp,zz=z*cp+y*sp;return[hc[0]+X*q,hc[1]-yy*q,zz]};
    const bun=()=>{const b=at(Math.PI,.42,9.4);T.blob([[b[0],b[1],4.3,4.1,C.hair]],1,(i,j,t)=>mod(i+j,4)===0&&t>0?C.hair[t-1]:null);const c=at(Math.PI,.3,7.6);if(cs(H)<0)T.blob([[b[0],b[1]+3.4,2.6,1.2,C.gold]],0)},isBack=cs(Math.PI-H)<0;if(isBack)bun();
    {const o=[];for(let j=-9;j<=9;j++)for(let i=-8;i<=8;i++){const nx=i/r,ny=-j/(r+.5);if(nx*nx+ny*ny>1)continue;const nz=Math.sqrt(1-nx*nx-ny*ny),e=ny*cp+nz*sp,z=nz*cp-ny*sp,a=wrap(Math.atan2(nx,z)+H)/D,aa=Math.abs(a),t=lit(nx,-ny);
        const line=.34-.3*Math.pow(cl(aa/76),1.3)+(aa<7?.12:0),h=e>line||aa>80-Math.max(0,-e)*26&&e>-.86;
        o.push([Math.round(hc[0])+i,Math.round(hc[1])+j,h?C.hair[mod(Math.round(a/9+e*3),4)===0&&t>0?t-1:t]:Math.abs(aa-43)<13&&e<-.3&&e>-.62?C.rose[t>1?3:2]:C.skin[Math.max(1,t)]])}T.part(o,1);
      // eyes, mouth, nose
      const nose=at(0,-.24,r+1);if(Math.abs(sn(H))>.8&&nose[2]>-.2)T.part([[Math.round(nose[0]),Math.round(nose[1]),C.skin[2]]]);
      for(const s of[-29,29]){const q=at(s*D,-.13),f=q[2];if(f<.24)continue;const X=Math.round(q[0]),Y=Math.round(q[1]),w=f>.62;if(eyes==='shut')T.part(w?[[X-1,Y,C.ink],[X,Y+1,C.ink],[X+1,Y+1,C.ink],[X+2,Y,C.ink]].map(([a,b,c])=>[a-(s<0?0:1),b,c]):[[X,Y+1,C.ink],[X,Y,C.ink]]);
        else{const d=s<0?-1:0;T.part(w?[[X+d,Y-1,C.ink],[X+d+1,Y-1,C.ink],[X+d,Y,C.eye],[X+d+1,Y,C.eye],[X+d,Y+1,C.eye],[X+d+1,Y+1,'#6ca4f0'],[X+d,Y,'#ffffff'],[X+d+(s<0?-1:2),Y-2,C.ink]]:[[X,Y-1,C.ink],[X,Y,'#ffffff'],[X,Y+1,C.eye]]);if(eyes==='glare')T.part(w?[[X+d+(s<0?1:0),Y-2,C.ink],[X+d+(s<0?-1:2),Y-2,C.skin[2]],[X+d+(s<0?0:1),Y-3,C.hair[1]],[X+d+(s<0?-1:2),Y-3,C.hair[1]]]:[[X,Y-2,C.hair[1]]])}}
      const m=at(0,-.62);if(m[2]>.16){const X=Math.round(m[0]),Y=Math.round(m[1]);T.part(eyes==='wide'?[[X,Y,C.mouth],[X,Y+1,C.mouth]]:m[2]>.6?[[X-1,Y,C.mouth],[X,Y,C.mouth],...(eyes==='glare'?[[X+1,Y-1,C.mouth]]:[])]:[[X,Y,C.mouth]])}}
    if(!isBack)bun();
    // --- the crown: six points round a ring
    {const pts=[0,1,2,3,4,5].map(i=>{const a=i*60*D,b=at(a,.86,8.6),c=at(a,1.0,12.4);return[b,c,cs(a-H)]}),pt=([b,c])=>{rod(T,[[b[0],b[1]],[c[0],c[1]]],2.8,1.3,C.gold,1);T.part([[Math.round(c[0]),Math.round(c[1]),C.gold[3]]])};pts.filter(q=>q[2]<0).forEach(pt);const a=at(H,1.5708,7.2);T.blob([[a[0],a[1]+1,5.6,2.2,C.gold]],1);pts.filter(q=>q[2]>=0).forEach(pt)}
    front.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
    return T.g}

  // ---- the box: 72 wide, 22 high, going back up and to the right
  const BW=36,BH=22,DV=[14,-7],LH=43,tint={},LIDS={};
  const ghost=c=>tint[c]||(tint[c]=(()=>{const n=parseInt(c.slice(1),16),m=(s,z)=>Math.round(((n>>s)&255)*.66+z*.34).toString(16).padStart(2,'0');return'#'+m(16,70)+m(8,96)+m(0,190)})());
  function key(T,x,y,kt){const w=cs(kt);rod(T,[[x-3,y],[x+5,y-1]],3.4,3.4,C.gold,1);const h=Math.max(1.6,Math.abs(w)*6);T.blob([[x+7,y-1-h*.95,3,h*.85+1,C.gold],[x+7,y-1+h*.95,3,h*.85+1,C.gold]],1);if(h>4)T.part([[x+7,y-1-h,C.ink],[x+7,y-2-h,C.ink],[x+7,y-1+h,C.ink],[x+7,y+h,C.ink]].map(([a,b,c])=>[Math.round(a),Math.round(b),c]));T.blob([[x+6,y-1,2,2,C.gold]],1)}
  function lidOf(T,p){const{lid=1,crack=0,re=60,look=1}=p,f=lid*102*D,hx=OX-BW+DV[0],hy=OY-4-BH+DV[1],vx=-DV[0]*cs(f),vy=-DV[1]*cs(f)-LH*sn(f),W=BW*2;
    const quad=(o)=>[[hx-o,hy+o*.0],[hx+W+o,hy],[hx+W+o+vx*(1+o*.02),hy+vy*(1+o*.03)],[hx-o+vx*(1+o*.02),hy+vy*(1+o*.03)]];
    if(vy>-4){// shut, or nearly
      const T0=5;pxPoly(T,[[hx+vx,hy+vy],[hx+W+vx,hy+vy],[hx+W,hy],[hx,hy]].map(([a,b])=>[a,b-T0]),(a,b)=>{const v=(b-hy+T0)/Math.max(1,vy),u=(a-hx-vx*v)/W;return v<.12||v>.86||u<.02||u>.98?C.gold[2]:Math.abs(u-.5)<.05*(1-Math.abs(v-.5)*1.6)*2?C.gold[3]:C.lac[u+v*.2<.4?3:2]},1);pxPoly(T,[[hx+vx,hy+vy-T0],[hx+W+vx,hy+vy-T0],[hx+W+vx,hy+vy],[hx+vx,hy+vy]],(a,b)=>b<hy+vy-T0+1.2?C.gold[3]:C.lac[a<hx+vx+W*.3?2:1],1);pxPoly(T,[[hx+W+vx,hy+vy-T0],[hx+W,hy-T0],[hx+W,hy],[hx+W+vx,hy+vy]],C.lac[0],1);return}
    // the thickness of it, then the quilted inside and the mirror, painted once; only the lady in the mirror is new each time
    const cx=W/2+13,id='lid'+Math.round(lid*200)+'/'+crack;let M=LIDS[id];
    if(!M){const seen=[];M=LIDS[id]={seen,list:once(id,T=>{pxPoly(T,quad(0).map(([a,b],i)=>[a+4,b-(i>1?2:0)]),(a,b)=>C.lac[b<hy+vy?2:0],1);const o=[];
      for(let y=Math.floor(hy+vy);y<=hy;y++){const v=(y-hy)/vy;for(let i=Math.floor(hx+vx*v);i<=hx+vx*v+W;i++){const u=i-hx-vx*v,q=(1-v)*LH,e=Math.min(u,W-u,(1-v)*LH),mx=(u-cx+4)/25,my=(v*LH-LH*.52)/18.5,m=mx*mx+my*my;let c;
        if(e<3)c=C.gold[e<1?3:e<2?2:1];else if(m<1){if(m>.86)c=C.gold[mx-my<0?3:1];else{c=C.glass[mod(u+q*.8,31)<3?3:mod(u+q*.8,31)<6?2:my>.2?2:1];const d=Math.abs(mx*1.1+my*.7+.1*sn(my*14)-.1),d2=Math.abs(mx*.8-my*1.1-.2+.1*sn(mx*12));if(crack&&(d<.03||d2<.026&&mx>-.1))c='#ffffff';else seen.push([i,y,Math.round(OX+(u-cx+4)/.6),Math.round(OY-(v*LH-3)/.6)])}}
        else c=mod(u+v*LH,9)<1||mod(u-v*LH,9)<1?C.vel[0]:mod(u+v*LH+4,9)<1&&mod(u-v*LH+4,9)<1?C.gold[3]:C.vel[v>.7?2:1];o.push([i,y,c])}}
      T.part(o,1)})}}
    T.part(M.list,1);if(look){const g=doll({th:re,hd:re,al:p.al,ar:p.ar,eyes:re>20&&re<100?'on':'shut',flare:p.flare||0,sink:p.sink||0,bow:p.bow||0,t:p.t||0,lag:p.lag,rib:.8}),o=[];for(const[i,y,X,Y]of M.seen){const z=g[Y]&&g[Y][X];if(z)o.push([i,y,ghost(z)])}T.part(o,0)}}
  function casket(p){const{lid=1,cyl=0,kt=0,rise=1,pins=1,ph=0,st=0,tail=0,glow=0}=p,T=bossSheet(),x=OX,g=OY-4;
    // little gold feet
    for(const[u,h,s]of[[BW+DV[0]-6,7,2],[-BW+DV[0]+4,7,1],[-BW+4,0,0],[BW-4,0,3]]){const w=st?sn(ph+s*1.6)*3:0,l=st?Math.max(0,cs(ph+s*1.6))*3:0;if(s===1)continue;T.blob([[x+u+w,OY-2-h*(s===2?.8:0)-l,3.4,2.6,C.gold]],1)}
    if(lid>.02)lidOf(T,p);
    if(lid>.02){pxPoly(T,[[x-BW,g-BH],[x+BW,g-BH],[x+BW+DV[0],g-BH+DV[1]],[x-BW+DV[0],g-BH+DV[1]]],(a,b)=>{const v=(g-BH-b)/7,u=a-x-v*14;return Math.abs(u)>BW-2||v<.16?C.gold[u<0?3:2]:C.lac[1]},1);T.blob([[x+7,g-BH-3.6,27,3.4,C.gold]],0).blob([[x+7,g-BH-3.8,25,2.6,C.glass]],0,(a,b,t)=>mod(a+b*3+Math.round(p.th/7),13)<3?C.glass[3]:C.glass[2]);
      if(glow>0){const o=[];for(let j=0;j<34*glow;j++)for(let i=-BW+3;i<=BW-3;i++)if(fxRand(i*3+j*57,Math.floor(p.t/2))>.3+j/50&&(i+j)%2===0)o.push([x+i+7,g-BH-3-j,j<10?C.gold[3]:C.gold[2]]);T.part(o,0)}
      if(rise>0){const G=doll(p),dy=Math.round((1-rise)*46),cy=g-BH-3,o=[];G.forEach((r,j)=>{const y=j-OY+cy+dy;if(rise<1&&y>cy+1)return;r.forEach((c,i)=>{if(c)o.push([i+7,y,c])})});T.part(o,1)}
      box(T,x-BW,g-BH-1,x+BW,g-BH,(a,b)=>C.gold[b<g-BH?3:2],0)}
    // the side, and the key in it
    T.part(once('front',T=>{pxPoly(T,[[x+BW,g],[x+BW+DV[0],g+DV[1]],[x+BW+DV[0],g+DV[1]-BH],[x+BW,g-BH]],(a,b)=>{const u=(a-x-BW)/14,h=g-b-u*7;return u<.1||u>.88||h<2||h>BH-2?C.gold[u<.1?2:1]:C.lac[Math.abs(u-.5)<.12&&Math.abs(h-11)<6?1:0]},1);
      box(T,x-BW,g-BH,x+BW,g,(a,b)=>{const u=a-x,h=g-b,e=Math.min(BW-Math.abs(u),h,BH-h);if(e<2)return C.gold[h>BH-1||u<-BW+1?3:e<1&&h<2?1:2];if(e===3&&mod(u,2)===0)return C.gold[1];return C.lac[h>17?3:u<-14?2:u<20?2:1]},1);
      // leaves and curls of gold
      const Q=[[-30,11,0],[-28,14,1],[-27,16,1],[-29,17,2],[-31,16,1],[-31,14,1],[-28,8,1],[-27,6,1],[-29,5,2],[-31,6,1],[-31,8,1],[-29,11,2]];for(const[u,h,t]of Q)T.part([[x+u,g-h,C.gold[t+1]],[x+u+1,g-h,C.gold[t]]]);T.blob([[x+28,g-11,5,6.4,C.gold]],1).blob([[x+28,g-11,3.4,4.8,C.rose]],0).part([[x+27,g-14,'#ffffff'],[x+26,g-13,'#ffffff']]);
      box(T,x-25,g-19,x+21,g-4,(a,b)=>a<x-23||a>x+19||b<g-17||b>g-6?C.gold[b<g-17||a<x-23?3:1]:C.ink,1)}),1);
    // behind the glass: the cylinder, its pins, and the comb they pluck
    {const o=[],r=5.6,cy=g-12;for(let j=-5;j<=5;j++)for(let i=-22;i<=18;i++){const t=lit(0,j/r*.98),ring=mod(i+22,10)===0;o.push([x+i,Math.round(cy+j),i<-19||i>15?C.gold[t]:C.gold[Math.max(0,t-(ring?2:1))]])}
      if(pins>0)for(let n=0;n<30;n++){if(fxRand(n,8)>pins)continue;const a=fxRand(n,2)*TAU_+cyl,i=-18+Math.floor(fxRand(n,3)*11)*3,z=cs(a);if(z<.12)continue;const Y=Math.round(cy+sn(a)*r);o.push([x+i,Y,sn(a)<.3?'#ffffff':C.gold[3]],[x+i+1,Y,C.gold[3]],[x+i,Y+1,C.ink],[x+i+1,Y+1,C.gold[0]])}
      for(let i=-22;i<=18;i++)o.push([x+i,g-7,C.ink]);for(let i=-20;i<=16;i+=2){const hit=mod(Math.floor(cyl*3+i*5),11)===0;for(let j=0;j<(hit?4:2);j++)o.push([x+i,g-6-j,C.steel[hit?3:2]])}for(let i=-22;i<=18;i++)o.push([x+i,g-5,C.steel[1]]);T.part(o,0);T.part([[x+14,g-16],[x+15,g-16],[x+16,g-16],[x+15,g-15],[x+16,g-15],[x+16,g-14]].map(q=>[...q,'#ffffff']))}
    if(lid<=.02){lidOf(T,p)}
    if(tail){const L=Array.from({length:9},(_,i)=>[x-24-i*(2.4+tail*1.6),g-BH-2+i*2.7+sn(i*1.1-ph*1.2)*2.4]);for(let i=0;i<8;i++)rod(T,[L[i],L[i+1]],4.4,4.4,t=>C.rose[cs(i*1.1-ph)>0?Math.min(3,t+1):t],1)}
    key(T,x+BW+9,g-13,kt);
    return T}
  function draw(p){const S=bossSheet();if(p.off)return S.done();const{x=0,up=0,a=0,sx=1,sy=1,lean=0}=p,G=casket(p).g,r=rad(a),c=cs(r),s=sn(r),P=a>0?34:-34,X=Math.round(X0+x+P-P*c),Y=Math.round(BG_-up-P*s),l=[];
    for(let j=-94;j<=16;j++)for(let i=-58;i<=66;i++){const u=i-Math.round(lean*-j/60),q=G[Math.round(OY+(-u*s+j*c)/sy)],w=q&&q[Math.round(OX+(u*c+j*s)/sx)];if(w&&Y+j<=BG_+2)l.push([X+i,Y+j,w])}
    S.part(l,1);return clipGround(S,BG_+2).done()}

  // ---- moves
  const BASE={dx:0,y:0,x:0,up:0,a:0,sx:1,sy:1,lean:0,lid:1,cyl:0,kt:0,rise:1,pins:1,ph:0,st:0,tail:0,glow:0,th:50,hd:50,al:LOW,ar:LOW,eyes:'shut',flare:0,sink:0,bow:0,lag:.12,t:0,tilt:0,rib:1,re:60,look:1,crack:0,off:0,size:1};
  const HIT={a:10,x:3,eyes:'wide',al:[13,13,2,18,20,2],ar:[13,8,2,21,14,4],tilt:8,hd:20,crack:1,lag:.5,cyl:1};
  const FOLD={sink:1,bow:1.35,al:WRAP,ar:WRAP,rib:.2};
  // her head stays with the student as long as it can, then flies round to be there first
  const spot=b=>b<90?0:b<270?360*ease((b-90)/180):360;
  const SPIN0=[0];for(let i=0;i<15;i++)SPIN0.push(SPIN0[i]+12+i*4.4);
  const M=MONSTERS.musicbox=boss4(draw,BASE,{
    // the box comes up through the snow like a theatre organ; it is wound; it opens; and she unfolds
    arrive:[[(k,u)=>({lid:0,rise:0,up:-34*(1-ease(u)),x:wob(k,.7),size:.3+.7*u}),12],[k=>({lid:0,rise:0,kt:k*1.3,x:k%3===0?1:0,sy:k%3===0?.96:1,cyl:k*.1}),9],[(k,u)=>({...FOLD,lid:u*u*1.06,rise:.25,kt:11.7,cyl:.9+k*.15,glow:u,t:k,look:0}),9],
      [(k,u)=>{const v=ease(u);return{lid:1,rise:Math.min(1,.25+u*1.6),sink:1-v,bow:1.35*(1-v),al:mix(WRAP,UP,ease(cl(u*1.5-.4))),ar:mix(WRAP,UP,ease(cl(u*1.5-.4))),th:50-540*(1-v),hd:50-540*(1-v),glow:1-u,t:9+k,kt:11.7+k*.2,cyl:2.2+k*.2,flare:Math.sin(u*3.14)*.4,lag:.5*(1-u)+.12,re:60}},16],
      [{al:OUT,ar:FWD,eyes:'on',th:62,hd:80,sink:0},8,4],[{},4,4]],
    // one turn, front, side, back and side. When her back is turned, look in the mirror
    idle:[[(k,u)=>{const b=u*360,W=[[0,0],[60,.5],[115,1],[165,1],[215,.5],[290,.5],[350,0],[361,0]],n=W.findIndex(q=>q[0]>b),s=W[n-1][1]+(W[n][1]-W[n-1][1])*ease((b-W[n-1][0])/(W[n][0]-W[n-1][0])),q=s<.5?mix(LOW,OUT,ease(s*2)):mix(OUT,UP,ease(s*2-1));
      return{th:50+b,hd:50+spot(b),al:q,ar:q,t:k,cyl:u*TAU_*2,kt:u*TAU_*2,eyes:k<4||k>=60?(k%72===70?'shut':'on'):'shut',re:b>70&&b<290?62:180-(50+b),flare:.1*s,lag:.16,sy:1+Math.sin(u*TAU_*2)*.008,up:0}},72]],
    // she winds herself up, spins until her ribbons stand out, and lets them go
    ribbons:[[{th:-10,hd:50,al:WRAP,ar:BACK,sink:.28,eyes:'glare',lag:-.3,a:6,x:2},5,4],[{th:-34,hd:50,al:WRAP,ar:BACK,sink:.34,eyes:'glare',lag:-.4,a:9,x:3},3,2],
      [(k,u)=>({th:-34+SPIN0[k],hd:50+360*Math.floor((SPIN0[k]+40)/360),al:mix(WRAP,OUT,u),ar:mix(BACK,OUT,u),sink:.3*(1-u),flare:u,lag:.5+u*.35,eyes:'glare',t:k*2,cyl:k*k*.05,kt:k*k*.06,x:3-3*u+wob(k,u*1.5),a:9*(1-u*1.2)+wob(k,u*1.4),re:60}),11],
      [(k,u)=>({th:300+k*74,hd:300+k*74,al:mix(OUT,UP,.12),ar:mix(OUT,UP,.12),flare:1.15-.1*(k%3),lag:.85,rib:k%4<2?.4:.8,eyes:'glare',t:k*3,cyl:k*.9,kt:k*1.1,x:wob(k,1.4),re:60,lean:wob(k>>1,2)}),12],
      [(k,u)=>({th:1130+360*(1-(1-u)*(1-u)),hd:1130+360*(1-(1-u)*(1-u)),al:mix(OUT,UP,.12*(1-u)),ar:mix(OUT,UP,.12*(1-u)),flare:1-u,lag:.8*(1-u)+.12,t:36+k,cyl:11+k*.2,re:60}),10],[{th:1482,hd:1500,al:BACK,ar:mix(LOW,OUT,.6),sink:.3,bow:.34,eyes:'shut'},9,4,'back'],[{th:1490,hd:1490},5,4]],
    // four beats, and on every one of them a row of pins comes off the cylinder
    notes:[[{th:50,hd:84,al:mix(UP,OUT,.3),ar:LOW,eyes:'on',a:7,x:1},5,4],[k=>({th:46,hd:84,al:[12,20,2,9,31,4],ar:mix(LOW,FWD,.5),eyes:'glare',x:1,a:10+wob(k,.8),cyl:k*.5,kt:k*.6}),6,2],
      ...[0,1,2,3].flatMap(i=>[[{th:i%2?62:26,hd:80,al:i%2?[13,19,2,10,30,3]:FWD,ar:i%2?FWD:[13,19,2,10,30,3],eyes:'glare',sink:.16,sy:.96,a:i%2?6:-6,tilt:i%2?3:-3,cyl:3+i*1.6,kt:4+i*1.6,pins:.9-i*.22,lag:i%2?.4:-.3,t:i*5},2,1,'in'],[{th:i%2?58:32,hd:80,al:i%2?[13,19,2,10,30,3]:mix(FWD,OUT,.3),ar:i%2?mix(FWD,OUT,.3):[13,19,2,10,30,3],eyes:'glare',a:i%2?7:-7,tilt:i%2?4:-4,cyl:4+i*1.6,kt:5+i*1.6,pins:.9-i*.22,lag:i%2?.24:-.2,t:i*5+3},3,2]]),
      [k=>({th:22,hd:64,al:UP,ar:UP,lag:-.12,eyes:'shut',cyl:9.8+k*.1,pins:.22,sy:1.02,t:k,x:0}),9,3],[k=>({th:60,hd:70,al:mix(LOW,OUT,.7),ar:mix(LOW,OUT,.7),eyes:'on',cyl:10.6+k*.3,pins:.25+k*.09,t:k}),8,4],[{},5,4]],
    hurt:[[HIT,5,1],[{a:-4,tilt:-4,eyes:'wide',hd:70,al:OUT,ar:mix(LOW,OUT,.5),crack:1,lag:.4},3,2],[{a:2,tilt:2,hd:40,eyes:'wide',al:mix(LOW,OUT,.4),crack:1},2,2],[{},3,2]],
    // the spring runs down
    escape:[[HIT,5,1],[{a:-4,x:0,tilt:-3,eyes:'wide',crack:1,al:OUT,ar:OUT},3,2],
      [k=>{const j=[0,28,34,32,32,62,68,66,66,66,92,98,96,96,96,96,96,118,122,120,120,120,120,120][k];return{th:50+j*2.6,hd:50+(j*2.6>150?360*ease(cl((j*2.6-150)/150)):0),al:k<10?mix(OUT,UP,.5+j/200):LIMP,ar:k<17?mix(OUT,UP,.4):LIMP,eyes:k<10?'on':'shut',crack:1,cyl:j*.05,kt:j*.05,tilt:k>=10?-2:0,a:0,x:[1,5,10,17].includes(k)?1:0,t:j*.3,bow:k>=17?.2:0,re:60}},24],
      [{th:410,hd:425,al:OUT,ar:mix(OUT,BACK,.5),eyes:'on',crack:1,t:36},4,4],[(k,u)=>({th:418,hd:420,al:mix(OUT,BACK,ease(u)),ar:mix(OUT,[8,2,6,4,-6,11],ease(u)),sink:.86*ease(u),bow:.95*ease(u),eyes:'shut',crack:1,t:36+k*.5}),10],[{th:418,hd:420,al:BACK,ar:[8,2,6,4,-6,11],sink:.86,bow:.95,eyes:'shut',crack:1,t:42},4],
      [(k,u)=>({...FOLD,th:418,hd:420,eyes:'shut',crack:1,rise:1-u*.75,lid:1-Math.max(0,u-.5)*.5,t:42}),7],[(k,u)=>({...FOLD,th:418,hd:420,rise:.2,lid:.75*(1-u*u),crack:1,look:0}),4],[{lid:0,rise:0,sy:.9,sx:1.03,tail:1},2,1],[{lid:0,rise:0,tail:1},3,2],
      // and then it winds itself up again, and goes home
      [k=>({lid:0,rise:0,tail:1,kt:k*1.4,sy:k%3===0?.95:1,x:k%3===0?1:0}),6],[(k,u)=>({lid:0,rise:0,tail:1.6,st:1,ph:k*1.5,kt:11-k*.7,dx:120*Math.pow(u,1.5),a:Math.sin(k*1.5)*5,up:Math.abs(Math.sin(k*.75))*4}),15],[{off:1,size:.01},2]]
  },{hits:{ribbons:26,notes:24},shake:{arrive:4,ribbons:19,escape:61},gone:82});

  // ---- ribbons, notes, a spring
  const band=(p,x,y,z,tw,R,back)=>{const w=1+Math.abs(tw)*3;for(let j=0;j<w;j++)p(x,y+j-w/2,R[back?(j<1?1:0):tw>0?(j<1?3:2):(j<1?2:1)])};
  function hoop(p,k,i,cx,cy){if(k<0||k>12)return;const r=14+k*12.8;for(let a=0;a<TAU_;a+=.75/r){const x=cx+cs(a)*r,back=sn(a)<0;if(back&&Math.abs(x-X0-4)<42)continue;if(k>8&&fxRand(Math.floor(a*r/5),i+k)<(k-8)/5)continue;const w=a*7+k*.6+i*2;band(p,x,cy+sn(a)*r*.17+sn(w)*(2+r*.03)+(cx-x)*(cx-x)*.0008,0,cs(w*.5+i),i%2?C.gold:C.rose,back)}}
  const NOTE={q:['....kk...','....kGk..','....kGGk.','....kGkGk','....kGkkk','....kGk..','.kkkkGk..','kGWGGGk..','kGGGGGk..','.kGGGk...','..kkk....'],b:['...kkkkkkkkk','...kWGGGGGGk','...kGGGGGGGk','...kGkkkkkGk','...kGk...kGk','...kGk...kGk','.kkkGk.kkkGk','kWGGGkkWGGGk','kGGGGkkGGGGk','.kGGk..kGGk.','..kk....kk..']};
  function note(p,x,y,w,R,s=1){const m=NOTE[w],W=m[0].length*s,H=m.length*s;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const c=m[Math.floor(j/s)][Math.floor(i/s)];if(c!=='.')p(Math.round(x-W/2)+i,Math.round(y-H/2)+j,c==='k'?C.ink:c==='W'?'#ffffff':R[j<H*.35?3:2])}}
  const wave=(x,k)=>58+sn(x*.055+k*.3)*7+(x-40)*.05;
  function spring(p,k,x,y,L,a){const at=s=>{const w=s*1.25;return[x+cs(a)*s-cs(w)*5*sn(a)+sn(w)*1.6*cs(a),y+sn(a)*s+cs(w)*5*cs(a)+sn(w)*1.6*sn(a),sn(w)]};
    for(const back of[1,0])for(const ink of[1,0])for(let s=0;s<L;s+=.12){const[X,Y,z]=at(s);if((z<0)!==!!back)continue;if(ink){for(const[i,j]of[[-1,0],[2,0],[0,-1],[1,-1],[0,2],[1,2],[-1,1],[2,1]])p(X+i,Y+j,C.ink)}else{const e=back?[1,0]:[3,2];p(X,Y,C.steel[e[0]]);p(X+1,Y,C.steel[e[0]]);p(X,Y+1,C.steel[e[1]]);p(X+1,Y+1,C.steel[e[1]])}}
    if(L>8){const[X,Y]=at(L);for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const d=i*i+j*j;if(d<12)p(X+i,Y+j,d>6?C.ink:C.gold[i+j<-1?3:i+j<2?2:1])}}}
  BOSS_FX.musicbox=function(p,mv,k,F){const{puff,star,bits,ring,glint}=F,X=X0+7;
    const tune=(k,x,y,i)=>{if(k<0||k>20)return;if(k>14&&k%2)return;note(p,x+sn(k*.3+i)*4+k*.6,y-k*1.5,i%2?'b':'q',i%3===1?C.rose:C.gold)};
    if(mv==='arrive'){for(let t=0;t<11;t+=2)for(const s of[-1,1])puff(p,k-t,X+s*(30+t),GY,7,BC.snow,t+s);bits(p,k-3,X,GY-4,16,BC.snow,{sp:3.4,up:2.4,seed:3,life:12});for(const t of[12,15,18])glint(p,k-t,X0+BW+16,GY-17,4);for(let i=0;i<5;i++)tune(k-25-i*5,X0-34-i%2*9,GY-32,i);for(let i=0;i<6;i++)glint(p,k-28-i*2,X-26+i*10,GY-36-i%3*12,3);star(p,k-47,X-24,GY-62,8,BC.gold)}
    if(mv==='idle'){const q=k%72;for(let i=0;i<2;i++)tune((k+i*36)%72-4,X0-30+i*8,GY-30,i);if(q>=30&&q<36)glint(p,q-30,X+20,GY-58,3)}
    if(mv==='ribbons'){for(let i=0;i<4;i++){const u=k-9-i*2;if(u>=0&&u<9)for(let a=0;a<4.4;a+=.09){const A=a+u*.9+i*1.6;if(sn(A)>0||a%.4<.2)p(X+cs(A)*(26+i*3),GY-34-i*8+sn(A)*5,'#ffffff')}}
      [19,23,28].forEach((t,i)=>{hoop(p,k-t,i,X,GY-46+i*7);star(p,k-t,X-26,GY-50,9,BC.gold)});
      // round and round the student, and a bow to finish
      const h=k-26;if(h>=0&&h<25){const pop=h>=21;if(!pop)for(let r=0;r<Math.min(4,h/2);r++){const y=GY-5-r*8,w=14-r*.8+(h<10?Math.max(0,3-h+r*2):0);for(let a=.05;a<3.1;a+=.05){const Q=r*3+a*2+h*.12;band(p,HX+cs(a)*w,y+sn(a)*4-cs(a)*2.4,0,cs(Q),r%2?C.gold:C.rose,0)}}
        const by=GY-37-(h<9?0:0),s=h<8?0:h<10?1.4:1;if(s&&!pop){for(let j=-5;j<=5;j++)for(let i=-11;i<=11;i++){const m=Math.abs(i),e=((m-6*s)/(5*s))**2+((j+m*.12)/(4*s))**2;if(e<=1)p(HX+i,by+j,e>.72?C.rose[0]:m<5&&Math.abs(j)<1.5?C.rose[1]:C.rose[j<-1?3:2])}for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<7)p(HX+i,by+j,C.rose[j<0?3:1])}
        star(p,h,HX+12,GY-20,11,BC.gold);star(p,h-5,HX-10,GY-26,9,BC.gold);star(p,h-9,HX,GY-36,9,BC.gold)}
      star(p,k-47,HX,GY-30,13,BC.gold);for(let i=0;i<8;i++){const u=k-47;if(u<0||u>13||u>9&&i%2)continue;const a=-.3-i*.36,v=3.2;for(let s=0;s<7;s++)band(p,HX+cs(a)*v*u+s,GY-22+sn(a)*v*u+u*u*.24+sn(s*.8+u*.6)*2,0,cs(s*.6+u*.7),i%2?C.gold:C.rose,0)}
      puff(p,k-26,HX-12,GY,7);puff(p,k-26,HX+18,GY,7,BC.snow,2)}
    if(mv==='notes'){const from=X0-34-Math.max(0,k-6)*15,to=k>44?X0-34-(k-44)*16:X0-34;if(k>=6&&to>0)for(let x=Math.max(0,from);x<to;x++)for(let i=0;i<5;i++)if((x+i)%7||k%2){const v=ease(cl((x-X0+66)/32));p(x,wave(x,k)*(1-v)+(GY-15)*v+(i-2)*(4-2.6*v),i===0||i===4?C.gold[2]:C.gold[3])}
      const beat=[11,16,21,26];beat.forEach((t,i)=>{for(let n=0;n<(i===3?3:2);n++){const u=k-t-n*(i===3?0:1);if(u<0)continue;const L=13,off=[-6,5,0][n]*(i===3?1.7:1);if(u<L){let x,y;if(u<5){const v=u/5;x=X0-14+n*8+(X0-48-X0+14-n*8)*v;y=GY-15+(wave(X0-48,k)+off-GY+15)*v-sn(v*3.14)*20;for(let q=0;q<4;q++)p(x,y+q,q<2?'#ffffff':C.gold[2]),p(x+1,y+q,C.gold[1]);if(u>2)note(p,x,y,'q',C.gold)}
            else{const v=(u-5)/(L-5);x=X0-48+(HX+6-X0+48)*v;y=wave(x,k)+off;note(p,x,y,(i+n)%2?'b':'q',i===3?C.rose:n?C.rose:C.gold,1)}}
          star(p,u-L,HX+6-n*8,wave(HX,k)+off,i===3?15:10,n%2?BC.snow:BC.gold)}
        glint(p,k-t,X0-10+i*6,GY-16,4);if(i===3)ring(p,k-t-13,HX+2,GY-20,14,44,BC.gold,1,7);bits(p,k-t-13,HX+2,GY-20,6,BC.gold,{sp:2.6,up:2,seed:i,life:9})});
      star(p,k-39,HX+2,GY-26,20,BC.gold);puff(p,k-39,HX-14,GY,8);puff(p,k-39,HX+18,GY,8,BC.snow,2)}
    if(mv==='hurt'||mv==='stun'||mv==='escape'){bits(p,k,X0-14,GY-16,14,BC.gold,{sp:3.4,up:2.6,seed:4,life:13});for(let i=0;i<3;i++){const u=k-i;if(u>=0&&u<13)note(p,X0-24-i*9-u*1.4,GY-40-i*9-u*2.2+u*u*.26,i%2?'b':'q',C.steel)}star(p,k,X+18,GY-54,9,BC.snow)}
    if(mv==='escape'){// something inside goes boing
      if(k>=10&&k<58){const u=k-10,L=(u<5?u*6.4:28+sn(u*1.3)*8*Math.exp(-u*.1))*cl((58-k)/5);spring(p,k,X0-29,GY-26,L,-2+sn(u*.9)*.4*Math.exp(-u*.06))}for(const t of[9,13,18,25])tune(k-t,X0-34-t*.3,GY-30,t);
      puff(p,k-61,X0-34,GY-24,7);puff(p,k-61,X0+44,GY-28,7,BC.snow,2);star(p,k-61,X0-36,GY-26,7,BC.gold);for(const t of[66,69])glint(p,k-t,X0+BW+16,GY-17,4);for(let i=0;i<7;i++)puff(p,k-73-i*2,X0-30+i*i*2.4,GY,5,BC.snow,i)}
  };
}
