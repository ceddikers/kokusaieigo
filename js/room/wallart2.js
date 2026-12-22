'use strict';
// room pieces, second collection (see js/room-more.js): things on the wall
{
  const A=HOME_MORE.art,FR=HOME_MORE.frames,GL=HOME_MORE.glow,TOY=HOME_MORE.toy;
  const RED=['#7a1f34','#c02f3e','#ee5a52','#ffa48c'],STEEL=['#4b4f6e','#7d84a8','#b4bcd8','#eef2ff'],BRASS=['#8a5516','#c98a22','#f2bf45','#ffeaa0'],
    PINK=['#8a2a5c','#c94a86','#f07cb0','#ffc0dc'],LILAC=['#4a2f7a','#7350b0','#9c7ad8','#d0bcf4'],CREAM=['#c8a57e','#ecd3ae','#fff1d8','#ffffff'],
    YOLK=['#c47a10','#f2ac1e','#ffd23f','#fff0a0'],SKY=['#2a62a8','#4a90d8','#86c2f6','#d4ecff'],LEAF=['#1d5240','#2f7f50','#55b066','#a2e394'],
    CLAY=['#8c3f2c','#c4643e','#e98f5c','#ffc79a'],DARK=['#0f0c1a','#1c1830','#2e2848','#514a74'],INK='#1d1730',PI=Math.PI;
  const fill=(x,y,w,h,c)=>Array.from({length:w*h},(_,i)=>[x+i%w,y+Math.floor(i/w),c]);
  const scan=(x0,y0,x1,y1,f)=>{const o=[];for(let y=Math.ceil(y0);y<=y1;y++)for(let x=Math.ceil(x0);x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return o};
  const inside=(P,x,y)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
  const poly=(P,f)=>scan(Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1])),(x,y)=>inside(P,x+.01,y+.01)?typeof f==='function'?f(x,y):f:null);
  const twinkle=(S,x,y,c='#fff0b0',r=2)=>{const o=[[x,y,'#ffffff']];for(let k=1;k<=r;k++)o.push([x-k,y,c],[x+k,y,c],[x,y-k,c],[x,y+k,c]);return S.part(o)};
  const line=(a,b,c)=>{const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])))||1;return Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,c])};
  const mod=(a,b)=>((a%b)+b)%b;

  // a wreath of fir, berries and cones, with small lights that take turns, and a big red bow
  A.wreath=[54,56,(S,X,G,room,K)=>{
    const cy=G-28,f=K.f,L=['#ffe27a','#ff8fa6','#8fe0ff'];
    for(let q=0;q<3;q++)for(let i=0;i<22;i++){const a=i/22*PI*2+q*.13,r=[19,12.5,16][q],x=X+Math.cos(a)*r,y=cy+Math.sin(a)*r,t=a*180/PI+(q===1?200:50)+(i%3)*14;S.shard(x,y,8,3.6,t,q===2?LEAF:K.C.pine,1)}
    for(let i=0;i<9;i++){const a=i/9*PI*2-1.2,x=X+Math.cos(a)*16,y=cy+Math.sin(a)*16;if(Math.sin(a)>.85)continue;if(i%3===1)S.blob([[x,y,2.8,3.2,K.C.bark]],1).part([[x-1,y-1,K.C.bark[3]],[x+1,y,K.C.bark[3]],[x,y+1,K.C.bark[0]]]);else S.blob([[x-1.5,y,1.8,1.8,RED],[x+1.5,y-1,1.8,1.8,RED],[x,y+2,1.8,1.8,RED]],1)}
    for(let i=0;i<9;i++){const a=i/9*PI*2-.85,r=i%2?20:13,x=X+Math.cos(a)*r,y=cy+Math.sin(a)*r,on=(i+f)%3===0;S.part([[x,y,on?'#ffffff':L[i%3]],...(on?[[x+1,y,L[i%3]],[x-1,y,L[i%3]],[x,y+1,L[i%3]],[x,y-1,L[i%3]]]:[])])}
    // the bow, its tails, and two gold bells
    const by=G-12;S.part(poly([[X-1,by],[X-9,by+12],[X-6,by+11],[X-3,by+13],[X+1,by+2]],(x)=>RED[x<X-5?2:1]),1).part(poly([[X+1,by],[X+9,by+12],[X+6,by+11],[X+3,by+13],[X-1,by+2]],(x)=>RED[x<X+4?2:1]),1);
    S.blob([[X-7,by-1,6.5,4.5,RED]],1).blob([[X+7,by-1,6.5,4.5,RED]],1).part([...fill(X-9,by-1,4,1,RED[0]),...fill(X+6,by-1,4,1,RED[0])]).blob([[X,by,3,3,RED]],1);
    for(const s of[-1,1])S.blob([[X+s*4,by+6,3,3,BRASS]],1).part([[X+s*4,by+8,BRASS[0]],[X+s*4-1,by+7,BRASS[0]],[X+s*4+1,by+7,BRASS[0]]]);
  }];
  FR.wreath=3;TOY.wreath='bell';

  // a dartboard on a wooden square, one dart in the middle
  A.dartboard=[52,56,(S,X,G,room,K)=>{
    const{box,C}=K,cy=G-26,GR=['#1f6a48','#34965e','#5cc07c'],RD=['#a82a34','#d8443e','#f4776a'];
    S.part(box(X-23,G-49,46,46,C.wood),1);for(const y of[G-38,G-26,G-14])S.part(fill(X-22,y,44,1,C.wood[1]));for(const[a,b]of[[-21,-47],[20,-47],[-21,-6],[20,-6]])S.part([[X+a,G+b,BRASS[3]],[X+a+1,G+b,BRASS[1]]]);
    S.part(scan(X-21,cy-21,X+21,cy+21,(x,y)=>{const dx=x-X,dy=y-cy,r=Math.hypot(dx,dy);if(r>20.6)return null;const s=mod(Math.floor((Math.atan2(dy,dx)/PI+1)*7+.5),2),l=dx+dy<-10?2:dx+dy<12?1:0;
      if(r>18.4)return DARK[l+1];if(r<2.3)return RD[1];if(r<4.6)return GR[1];if(r>15.8||Math.abs(r-10)<1.2)return(s?RD:GR)[l];return s?['#2a2540','#38324f','#4a4366'][l]:['#dcc79a','#f2e2b8','#fff4d4'][l]}),1);
    // darts: a bright flight, a gold barrel, the point in the board
    for(const[x,y,c]of[[X,cy,SKY],[X+6,cy-13,PINK],[X-14,cy+6,YOLK]]){S.limb([x,y],[x+6,y+4],1.6,2,BRASS,1).limb([x+6,y+4],[x+9,y+6],1.4,1.4,STEEL,1).part(poly([[x+7,y+4],[x+11,y+4],[x+14,y+8],[x+12,y+10],[x+8,y+8]],(p,q)=>c[p-x+q-y<14?3:p-x+q-y<18?2:1]),1).part([[x,y,'#ffffff']])}
  }];
  TOY.dartboard='pop';

  // plants in clay pots, hung on ropes from a beam, trailing down
  A.hangplants=[74,66,(S,X,G,room,K)=>{
    const{box,C}=K,ROPE=['#8a6a46','#c49a68','#e2c08a','#f4dcae'],FERN=['#1f5c50','#38907a','#66c4a0','#b8f0d0'];
    S.part(box(X-34,G-57,68,4,C.wood),1);for(const x of[X-30,X+29])S.part(box(x-1,G-59,3,8,BRASS),1);
    const pot=(x,y,w,r)=>{S.limb([x-w,y],[x,G-52],1,1,ROPE).limb([x+w,y],[x,G-52],1,1,ROPE).blob([[x,G-52,1.6,1.6,BRASS]],1);
      S.part(scan(x-w,y,x+w,y+w*1.5,(p,q)=>{const t=(q-y)/(w*1.5),u=(p-x)/(w*(1-t*.4));return Math.abs(u)>1?null:t<.3?r[u<-.4?3:u<.5?2:1]:r[u<-.55?3:u<.25?2:u<.7?1:0]}),1).part(fill(x-w+1,y+Math.round(w*.45),w*2-1,1,r[0]))};
    // left: a pothos with long heart-leaved vines and a white-edged leaf here and there
    pot(X-22,G-33,7,CLAY);for(const[dx,n]of[[-8,9],[-6,6],[1,3],[7,7],[8,4]]){let x=X-22+dx,y=G-35;for(let i=0;i<n;i++){const nx=x+Math.sin(i*1.3+dx)*1.2+(i<2?dx*.12:0),ny=y+(i<1?-1:3.6);S.part(line([x,y],[nx,ny],LEAF[1]));x=nx;y=ny;S.blob([[x+(i%2?2:-2),y,2.5,1.9,(i+n)%4===0?FERN:LEAF]],1)}}
    for(const[a,b]of[[-6,-38],[0,-40],[6,-38],[-3,-36],[3,-36]])S.blob([[X-22+a,G+b,3.4,2.6,LEAF]],1);
    // middle: a fern, arching out on all sides
    pot(X+2,G-37,6,SKY);for(const[a,l]of[[-170,14],[-145,14],[-115,11],[-90,10],[-62,11],[-35,14],[-10,14]]){let x=X+2,y=G-38,g=a*PI/180;for(let i=0;i<l;i++){x+=Math.cos(g)*1.15;y+=Math.sin(g)*1.15;g+=Math.cos(g)>=0?.12:-.12;const w=i<2||i>l-3?1:2;S.part([[x,y,FERN[1]],...Array.from({length:w},(_,k)=>[[x+(i%2),y-k-1,FERN[i%3?2:3]],[x-(i%2),y+k+1,FERN[k?0:1]]]).flat()])}}
    // right: a string of pearls and pink flowers
    pot(X+24,G-31,6.5,LILAC);for(const[dx,n]of[[-8,6],[-5,8],[0,3],[5,7],[8,5]])for(let i=0;i<n;i++)S.blob([[X+24+dx+Math.round(Math.sin(i*.9+dx)*.8),G-30+i*3.1,1.7,1.7,LEAF]],1);
    S.blob([[X+18,G-34,3.5,2.6,LEAF],[X+24,G-36,4,3,LEAF],[X+30,G-34,3.5,2.6,LEAF]],1);for(const[a,b]of[[19,-36],[25,-39],[30,-36],[23,-35]])S.part([[X+a,G+b,YOLK[2]],[X+a-1,G+b,PINK[2]],[X+a+1,G+b,PINK[2]],[X+a,G+b-1,PINK[3]],[X+a,G+b+1,PINK[2]]],1);
  }];

  // a cuckoo clock: a carved wooden house, a swinging pendulum, and a small blue bird with a lot to say
  A.cuckoo=[52,66,(S,X,G,room,K)=>{
    const{box,C}=K,f=K.f,W=C.wood,sw=[-3,-1,2,3,1,-2][f],out=[0,0,0,1,2,1][f];
    // chains with pine-cone weights, and the pendulum
    for(const[x,l]of[[X-9,15],[X+9,11]]){for(let y=G-20;y<G-20+l;y++)S.part([[x,y,y%2?BRASS[2]:BRASS[0]]]);S.blob([[x,G-17+l,2.6,3.8,C.bark]],1).part([[x-1,G-18+l,C.bark[3]],[x+1,G-16+l,C.bark[0]],[x,G-20+l,C.bark[3]]])}
    S.limb([X,G-21],[X+sw,G-8],1.4,1.4,BRASS).blob([[X+sw*1.1,G-6,3.6,3.6,BRASS]],1).part([[X+Math.round(sw*1.1)-1,G-7,'#ffffff']]);
    // the house and its roof with snow on it
    S.part(scan(X-15,G-48,X+15,G-20,(x,y)=>x===X-15?W[3]:x===X+15||y===G-20?W[0]:(y-G+48)%6===0?W[1]:(x*3+y*5)%23===0?W[1]:W[2]),1);
    S.part(scan(X-22,G-62,X+22,G-40,(x,y)=>{const e=y-G+62-Math.abs(x-X)*.84;return e<0||e>5?null:e<2?(e<1?'#ffffff':'#d8e6fa'):e<4?C.red[x<X?2:1]:C.red[0]}),1);
    for(const x of[-18,-11,11,18])S.part([[X+x,G-55+Math.round(Math.abs(x)*.84),'#d8e6fa'],[X+x,G-54+Math.round(Math.abs(x)*.84),'#ffffff']]);
    S.part(scan(X-14,G-56,X+14,G-47,(x,y)=>y-G+56>Math.abs(x-X)*.84-.6&&y<G-46?W[2]:null));
    // leaves carved at the sides
    for(const s of[-1,1])for(const[a,b,g]of[[15,-24,60],[16,-30,30],[15,-36,-20]])S.shard(X+s*a,G+b,7,4,s>0?g:180-g,LEAF,1);
    // the little door, open when the bird comes out
    const dy=G-45;S.part(scan(X-5,dy-6,X+5,dy+5,(x,y)=>{const top=dy-6+Math.round(Math.abs(x-X)**2*.16);return y<top?null:out?'#2a1218':x===X?W[0]:W[3]}),1);
    if(!out)S.part([[X-2,dy,BRASS[2]],[X+2,dy,BRASS[2]]]);
    else{S.part([...fill(X-7,dy-4,2,9,W[3]),...fill(X+6,dy-4,2,9,W[1])],1);const o=out-1;S.part(fill(X-3-o,dy+4,7+o*2,2,BRASS[1]),1);S.blob([[X,dy+1,3.2+o,3.2+o*.8,SKY]],1).part([[X-1-o,dy-1,INK],[X+1+o,dy-1,INK],[X-2-o,dy+3,SKY[3]],[X+2+o,dy+3,SKY[1]]]).part(o?[[X,dy,YOLK[2]],[X-1,dy,YOLK[2]],[X+1,dy,YOLK[1]],[X,dy+1,RED[1]],[X-1,dy+2,YOLK[1]],[X,dy+2,YOLK[1]],[X+1,dy+2,YOLK[0]],[X,dy-4,SKY[3]],[X+1,dy-5,SKY[2]]]:[[X,dy,YOLK[2]],[X,dy+1,YOLK[1]]]);
      if(o)S.part([[X+9,dy-7,YOLK[3]],[X+10,dy-9,YOLK[3]],[X+12,dy-6,YOLK[3]],[X-9,dy-7,YOLK[3]],[X-10,dy-9,YOLK[3]],[X-12,dy-6,YOLK[3]]])}
    // the face
    S.blob([[X,G-30,8.5,8.5,C.bark]],1).blob([[X,G-30,6.8,6.8,CREAM]]);for(let i=0;i<12;i++){const a=i*PI/6;S.part([[X+Math.round(Math.cos(a)*5.6),G-30+Math.round(Math.sin(a)*5.6),i%3?'#c8a57e':INK]])}S.part([...line([X,G-30],[X,G-34],INK),...line([X,G-30],[X+3,G-29],INK),[X,G-30,RED[2]]]);
  }];
  FR.cuckoo=6;TOY.cuckoo='bell';

  // a sunburst electric guitar on a wooden hook
  A.guitarwall=[72,60,(S,X,G,room,K)=>{
    const C=K.C,a=-33*PI/180,ux=Math.cos(a),uy=Math.sin(a),ox=X-17,oy=G-20,at=(t,d)=>[ox+t*ux-d*uy,oy+t*uy+d*ux];
    const ax=(f,sep=1)=>S.part(scan(X-34,G-56,X+34,G,(x,y)=>{const dx=x-ox,dy=y-oy;return f(dx*ux+dy*uy,-dx*uy+dy*ux,x,y)}),sep);
    // the strap hanging behind, and the hook
    {const p=at(-13,0),q=at(12,-9);let l=null;for(let i=0;i<=22;i++){const t=i/22,n=[p[0]+(q[0]-p[0])*t-Math.sin(t*PI)*3,p[1]+(q[1]-p[1])*t-Math.sin(t*PI)*17];if(l)S.limb(l,n,3,3,i%4<2?PINK:LILAC);l=n}}
    {const[p,q]=at(30,0);S.part(K.box(Math.round(p)-5,Math.round(q)-6,10,10,C.wood),1)}
    // neck, frets, head and pegs
    ax((t,d)=>t<8||t>44||Math.abs(d)>2.4?null:d<-1.3?'#d8a06a':d<1.3?'#6a3c2a':'#4a261c');
    for(let i=0;i<8;i++)S.part(line(at(18+i*3.3,-2),at(18+i*3.3,2),STEEL[2]));for(const t of[23,29.6,36.2]){const[p,q]=at(t,0);S.part([[p,q,'#ffffff']])}
    ax((t,d)=>t<43.4||t>52.5+d*.7||Math.abs(d)>3.6+(t-43)*.08?null:RED[d<-1.8?3:d<1.4?2:1]);for(let i=0;i<3;i++)for(const s of[-1,1]){const[p,q]=at(45.2+i*2.7,s*5.6);S.blob([[p,q,1.4,1.4,STEEL]],1)}
    // the body: a round bottom, a waist, two horns; gold in the middle running to red at the edge
    const hw=t=>t<-14||t>12?0:t<-3?13.4*Math.sqrt(Math.max(0,1-((t+3)/11.4)**2)):t<4?10+3.4*((4-t)/7)**1.6:10+1.4*Math.min(1,(t-4)/4);
    ax((t,d)=>{const m=Math.abs(d),w=hw(t),horn=t>=8&&m>3.6&&m<11.4-(t-8)*.5&&t<17-(d>0?2.5:0)&&m>3.6+(t-8)*.28;if(!(m<=w&&t<8)&&!horn&&!(t>=8&&t<10&&m<=4))return null;const e=Math.min(w-m,t+14.5)/9;
      if(d<0&&w-m<1.7&&t<8||horn&&d<0&&m>10.2-(t-8)*.5)return'#ffd0a0';return e>.85?YOLK[3]:e>.6?YOLK[2]:e>.4?'#f9993c':e>.2&&!horn?RED[2]:RED[1]});
    // two pickups, the bridge, knobs, strings
    for(const t of[-2.4,4])ax((p,d)=>p>t&&p<t+3.2&&Math.abs(d)<4.2?(p<t+1.2?DARK[3]:DARK[1]):null);ax((p,d)=>p>-9&&p<-6.2&&Math.abs(d)<3.8?STEEL[p<-7.6?3:2]:null);
    for(const[t,d]of[[-9,8],[-4.6,9]]){const[p,q]=at(t,d);S.blob([[p,q,1.9,1.9,BRASS]],1)}for(const d of[-1.2,1])S.part(line(at(-7,d),at(44,d*.9),'#efe4d2'));
    for(const[p,q]of[[X+8,G-44],[X-24,G-34]])S.part([[p,q,'#ffe27a'],[p+1,q-1,'#ffe27a'],[p+1,q-2,'#ffe27a'],[p+1,q-3,'#ffe27a'],[p+1,q-4,'#ffe27a'],[p+2,q-3,'#ffe27a'],[p-1,q,'#ffe27a'],[p,q+1,'#ffe27a'],[p-1,q+1,'#ffe27a']],1);
  }];
  TOY.guitarwall='music';

  // a neon ice cream: three scoops and a cone in bent glass tubes, the light running through it (picture 0, the one in the menu, is fully lit)
  A.neonsign=[52,64,(S,X,G,room,K)=>{
    const f=(K.f+4)%6,B=['#0d0a1c','#17122e','#241c44','#3a2f68'];
    S.part(line([X-14,G-60],[X-12,G-55],STEEL[1])).part(line([X+14,G-60],[X+12,G-55],STEEL[1]));
    S.part(scan(X-22,G-56,X+22,G-3,(x,y)=>{const ex=Math.max(0,Math.abs(x-X)-17),ey=Math.max(0,Math.abs(y-G+29.5)-21.5);return ex*ex+ey*ey>26?null:x===X-22||y===G-56?B[3]:(x+y)%8===0?B[2]:B[1]}),1);
    // a tube: hot white core, colour round it, a soft halo on the board; sleeping tubes are dim
    const tube=(pts,c,on)=>{const m=new Map(),h=new Map();for(let i=0;i+1<pts.length;i++)for(const[x,y]of line(pts[i],pts[i+1],0)){const X0=Math.round(x),Y0=Math.round(y);m.set(X0+','+Y0,[X0,Y0]);for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){const q=(X0+j)+','+(Y0+k),d=j*j+k*k;if(d<=(on?5:2)&&!(h.has(q)&&h.get(q)[2]<=d))h.set(q,[X0+j,Y0+k,d])}}
      S.part([...h.values()].map(([x,y,d])=>[x,y,on?(d<=2?c[1]:c[0]):'#3c3560']));S.part([...m.values()].map(([x,y])=>[x,y,on?c[2]:'#6a6090']))};
    const arc=(cx,cy,r,a,b,ry=r)=>Array.from({length:15},(_,i)=>{const t=(a+(b-a)*i/14)*PI/180;return[cx+Math.cos(t)*r,cy+Math.sin(t)*ry]});
    const P=['#7a1a68','#ff4fb0','#ffd4ee'],Q=['#145a86','#2fc8ff','#d4f8ff'],Y=['#7a5210','#ffb52e','#fff2b8'],N=['#1a6a50','#3fe0a0','#d4ffe8'],R=['#7a1430','#ff4a5e','#ffd0d0'],on=i=>f===5?i%2===0:f<5;
    const lit=i=>f===4||f===5||i<=f; // it lights up from the bottom, then stays, then blinks
    tube([[X-9,G-24],[X,G-7],[X+9,G-24],[X-9,G-24]],Y,lit(0));tube([[X-5,G-23],[X+2,G-12]],Y,lit(0));tube([[X+5,G-23],[X-2,G-12]],Y,lit(0));
    tube([...arc(X-6,G-31,6,60,300),...arc(X-1,G-31,5,-70,70)],P,lit(1)&&on(1));tube([...arc(X+7,G-31,5.6,-130,110)],Q,lit(1)&&on(2));tube(arc(X,G-41,7.6,-205,25),N,lit(2)&&on(1));
    tube(arc(X+1,G-51,1.8,0,360),R,lit(3));tube([[X+3,G-53],[X+6,G-55]],N,lit(3));
    for(const[x,y]of[[X-16,G-44],[X+16,G-42],[X+15,G-14],[X-16,G-16]])if((x+y+f)%2)S.part([[x,y,'#ffffff'],[x-1,y,P[1]],[x+1,y,P[1]],[x,y-1,P[1]],[x,y+1,P[1]]]);else S.part([[x,y,'#6a3a78']]);
  }];
  FR.neonsign=6;GL.neonsign={c:['#ff8fd0','#8fe0ff'],y:30,r:34};TOY.neonsign='zap';

  // a big flat TV playing a jumping game: a rabbit runs over snowy hills for ever
  A.bigtv=[90,66,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,x0=X-38,y0=G-55,W=76,H=42;
    S.part(box(X-41,G-58,82,48,DARK),1).part(fill(X-40,G-57,80,1,DARK[3]));
    // everything on the screen repeats every 24 pixels and moves 4 a picture, so six pictures loop
    const s=f*4,hill=(x,a,w)=>a*(.5+.5*Math.sin((x+s)*2*PI/w));
    S.part(scan(x0,y0,x0+W-1,y0+H-1,(x,y)=>{const i=x-x0,j=y-y0,near=33-hill(i,3,24);
      if(j>=near)return j<near+1.5?'#ffffff':mod(i+s+j*2,12)<2&&j>near+3?'#c6d8f4':'#e2ecfb';
      const sx=i-60,sy=j-11,r=Math.hypot(sx,sy);if(r<6)return r<4.6?'#fff6c0':'#ffe27a';if(r<8)return'#ffc49a';
      if(j>=26-3*Math.sin(i*.19)-3*Math.sin(i*.07+1))return'#8d86d8';
      return j<8?'#5a58c0':j<15?'#8a6cd0':j<21?'#d484c0':'#ffb09a'}));
    // pines, coins and blocks going by
    for(let k=0;k<5;k++){const x=x0+k*24-s+4;if(x<x0+3||x>x0+W-5)continue;for(let j=0;j<9;j++){const w=Math.floor(j%5*.5+j*.28);S.part(scan(x-w,y0+22+j,x+w,y0+22+j,(p)=>p<x0||p>x0+W-1?null:p<x?'#4fa07a':'#2c7460'))}}
    for(let k=0;k<5;k++){const x=x0+k*24-s+16;if(x<x0+2||x>x0+W-6)continue;S.part([...fill(x,y0+14,4,4,f%2?'#ffd23f':'#ffe98a'),...fill(x+(f%2?1:0),y0+14,1,4,'#fff8d0')],1)}
    // the rabbit: up over the bumps and down again
    {const j=[0,3,6,7,5,2][f],x=x0+22,y=y0+28-j,up=j>2;S.part([...fill(x,y-3,7,5,'#ffffff'),...fill(x+5,y-6,4,4,'#ffffff'),[x-1,y-2,'#ffd4e0'],[x+5,y-9+(up?1:0),'#ffffff'],[x+5,y-8,'#ffffff'],[x+5,y-7,'#ffd4e0'],[x+7-(up?3:0),y-9+(up?2:0),'#ffffff'],[x+7-(up?1:0),y-8,'#ffffff'],[x+7,y-7,'#ffffff'],...(up?[[x-1,y+2,'#d8e2f4'],[x-2,y+2,'#d8e2f4'],[x+7,y+1,'#d8e2f4'],[x+8,y+1,'#d8e2f4']]:[[x+1,y+2,'#d8e2f4'],[x+5,y+2,'#d8e2f4']]),[x+8,y-5,INK],...fill(x+1,y-1,4,1,'#ff5a6e')],1)}
    // hearts and points
    for(let i=0;i<3;i++)S.part([[x0+3+i*6,y0+3],[x0+5+i*6,y0+3],[x0+2+i*6,y0+4],[x0+3+i*6,y0+4],[x0+4+i*6,y0+4],[x0+5+i*6,y0+4],[x0+6+i*6,y0+4],[x0+3+i*6,y0+5],[x0+4+i*6,y0+5],[x0+5+i*6,y0+5],[x0+4+i*6,y0+6]].map(q=>[...q,i<2?'#ff5a78':'#5a3a80']));
    S.map(['XX.XXX.XXX','.X.X.X.X.X','.X.X.X.X.X','XXXXXX.XXX'.slice(0,10)],{X:'#ffffff'},X-5,y0+3);
    for(let k=0;k<8;k++)S.part([[x0+W-12+k,y0+9-k,'#f0e8ff']]);
    // the speaker bar and a small light
    S.part(box(X-33,G-8,66,6,DARK),1);for(let i=0;i<29;i++)S.part([[X-29+i*2,G-6,DARK[3]],[X-28+i*2,G-5,DARK[3]]]);S.part([[X+36,G-12,'#7dff8a']]).part(fill(X-4,G-11,8,1,DARK[3]));
  }];
  FR.bigtv=6;GL.bigtv={c:['#b0a4ff','#ffb8c8','#a8d0ff'],y:32,r:48};TOY.bigtv='zap';

  // an arched window of coloured glass: a white crane before the sun, over a lake
  A.stainedglass=[60,68,(S,X,G,room,K)=>{
    const cy=G-38,R=25,LEAD='#2a2238',st=K.C.stone,rnd=K.A.rand;
    const edge=(x,y)=>y<cy?R-Math.hypot(x-X,(y-cy)*.98):Math.min(R-Math.abs(x-X),G-4-y);
    S.part(scan(X-R,cy-R-1,X+R,G-4,(x,y)=>{const e=edge(x,y);return e<0?null:e<3.4?st[x-X+(y-cy)*.6<-8?3:x<X+12?2:1]:null}),1).part(K.box(X-28,G-6,56,4,st),1);
    const sun=[X+3,G-44];
    S.part(scan(X-R,cy-R,X+R,G-7,(x,y)=>{const e=edge(x,y);if(e<3.4)return null;if(e<4.4)return LEAD;
      const dx=x-sun[0],dy=y-sun[1],r=Math.hypot(dx,dy),a=(Math.atan2(dy,dx)/PI+1)*7,lit=rnd(x>>2,y>>2,5);let c;
      if(Math.abs(r-9.5)<.6||Math.abs(r-17.5)<.55&&y<G-21)return LEAD;
      if(y>=G-21){const w=G-21+Math.sin(x*.42)*1.4,k=(y-w)/5;if(Math.abs(y-w)<.8||Math.abs(k-1-Math.sin(x*.3)*.16)<.15||Math.abs(k-2.1-Math.sin(x*.36+2)*.16)<.13)return LEAD;if(mod(x-X+(k>1?6:0)+(k>2?5:0)+3,14)===0&&y>w)return LEAD;c=k<1?['#3f9ad8','#6cc4f4']:k<2?['#2a74c0','#4a9ae0']:['#234f9c','#3a70c4']}
      else if(r<9.5)c=r<5?['#ffe27a','#fff6c4']:['#ffb83a','#ffd86a'];
      else{const s=mod(Math.floor(a),14);if(Math.abs(a-Math.round(a))*r*PI/7<.55)return LEAD;c=r<17.5?[['#f0605a','#ff948a'],['#f58a3c','#ffb878']][s%2]:[['#8a4ac0','#b47ae4'],['#d0509a','#f088c4']][s%2]}
      return lit>.62?c[1]:c[0]}));
    // the crane: wings up, black tips, a red crown, legs trailing
    S.map(['...........kk..................','..........kkkww................','..........kkwwww...............','...........kwwgww..............','............wwwgww.............','..kk........wwwwgww............','.kkkkw.......wwwgww............','..kkwwww.....wwwwgww...........','...kwwgwww....wwwwww...........','.....wwwgwwwwwwwwwwww..........','.......wwwwwwwwwwwwwwww....rr..','........gwwwwwwwwwwwwwwwwwwwwk..','.......kkggwwwwwwwww..wwwwwwooo','....kkkkk.ggggggww.............','.llll......ggg.................','ll.............................'].map(q=>q.padEnd(31,'.').slice(0,31)),{k:'#3a3454',w:'#ffffff',g:'#c4cee8',r:RED[2],o:'#e8a83a',l:'#4a4468'},X-17,G-43,1);
    // light catching the glass
    for(const[x,y]of[[X-14,G-50],[X+16,G-50],[X-17,G-14],[X+12,G-13]])S.part([[x,y,'#ffffff'],[x+1,y-1,'#ffffff'],[x+2,y-2,'#ffffff']]);
  }];
  GL.stainedglass={c:['#ffd8a0','#ffb8d8','#b8d8ff'],y:34,r:34};TOY.stainedglass='sparkle';

  // an aquarium set in the wall: schools of fish going by, a castle, a chest that lets out bubbles
  A.aquawall=[92,66,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,x0=X-39,y0=G-54,W=78,H=46,rnd=K.A.rand;
    S.part(box(X-43,G-58,86,54,STEEL),1).part(fill(X-42,G-57,84,1,'#ffffff')).part(box(X-40,G-55,80,48,DARK));for(const[a,b]of[[-42,-57],[41,-57],[-42,-6],[41,-6]])S.part([[X+a,G+b,STEEL[0]]]);
    S.part(scan(x0,y0,x0+W-1,y0+H-1,(x,y)=>{const i=x-x0,j=y-y0,ray=Math.sin((i-j*.7)*.17)+Math.sin((i-j*.6)*.09+2)>1.05&&j<34;const c=j<9?['#6fd4f0','#a8ecfa']:j<20?['#3aa8de','#66c4ec']:j<33?['#2a7ec8','#4a9cdc']:['#2360aa','#3a78c0'];return j===0?'#e8fcff':ray?c[1]:c[0]}));
    const rock=['#3a3466','#5a5490','#8480b8','#b8b4dc'];
    // far rocks, sand, the castle
    {const lump=(cx,rx,ry)=>S.part(scan(cx-rx,G-10-ry,cx+rx,G-9,(x,y)=>{const u=(x-cx)/rx,v=(y-G+10)/ry;return x<x0||x>x0+W-1||u*u+v*v>1?null:rock[u+v<-1?3:u+v<-.4?2:1]}));lump(X-29,10,13);lump(X-19,8,7);lump(X+32,9,12)}S.part(scan(x0,y0+H-9,x0+W-1,y0+H-1,(x,y)=>{const t=y0+H-5-Math.sin((x-x0)*.13)*1.8;return y<t?null:y<t+1?'#fff4cc':rnd(x,y,4)>.88?'#c49a5c':'#eccf94'}));
    const CA=['#8a5a8a','#c088b8','#ecb8dc','#ffe0f4'];S.part(box(X-9,G-24,18,13,CA),1);for(const x of[X-13,X+7]){S.part(box(x,G-31,7,20,CA),1).part(poly([[x-1,G-31],[x+3,G-40],[x+8,G-31]],(p)=>p<x+3?LILAC[3]:LILAC[2]),1).part(fill(x+3,G-28,1,3,'#fff0a0'))}
    for(let i=0;i<4;i++)S.part(fill(X-6+i*4,G-26,2,2,CA[2]));S.part(scan(X-3,G-19,X+3,G-12,(x,y)=>y<G-19+Math.abs(x-X)*.6?null:'#3a2050'),1);
    // weed leaning with the water, coral, an anemone
    for(const[x,n,c]of[[X-35,8,LEAF],[X-31,6,K.C.pine],[X+36,9,LEAF],[X+18,5,LEAF]])for(let k=0;k<n;k++){const d=q=>Math.sin(q*.8+f*PI/3+x)*(q*.32);S.limb([x+d(k),G-10-k*3.4],[x+d(k+1),G-13.4-k*3.4],2.6,2,c)}
    const COR=['#a82a4c','#e84c6a','#ff8a94','#ffc4c0'];for(const[a,b,c,d]of[[24,-10,24,-19],[24,-15,20,-21],[24,-16,29,-22],[29,-18,31,-17],[20,-18,18,-17]])S.limb([X+a,G+b],[X+c,G+d],2.6,2.2,COR);
    // schools: each fish follows the one in front, three pixels a picture, so six pictures loop
    const small=(x,y,s,c)=>{if(x<x0+5||x>x0+W-6)return;S.part([...fill(x-2,y-1,5,3,c[2]),[x-2*s,y-1,c[1]],[x-1,y-1,c[3]],[x,y-1,c[3]],[x+3*s,y,c[2]],[x-3*s,y,c[1]],[x-4*s,y-1,c[1]],[x-4*s,y+1,c[1]],[x+1*s,y-0,INK]])};
    for(let k=0;k<6;k++){const a=x0-4+k*18+f*3,b=x0+W+6-k*18-f*3,w=(x,m)=>Math.round(Math.sin(x*.21)*m);small(a,G-47+w(a,2),1,YOLK);small(a-8,G-42+w(a-8,2),1,YOLK);small(b,G-33+w(b,2),-1,PINK)}
    // a big striped angelfish and an orange one, hanging in the water
    const bob=Math.round(Math.sin(f*PI/3)*1.4),flick=f%3===0?1:0;
    {const x=X-21,y=G-29+bob,c=['#e8a83a','#ffd23f','#fff0a0','#ffffff'];S.part(poly([[x-6,y],[x-1,y-9],[x+4,y-4],[x+7,y],[x+4,y+4],[x-1,y+9]],(p)=>mod(p-x,5)<2?DARK[2]:p<x?c[1]:c[2]),1).part([[x-7,y,c[1]],[x-8,y-2+flick,c[1]],[x-9,y-3+flick,c[1]],[x-8,y+2-flick,c[1]],[x-9,y+3-flick,c[1]],[x-8,y,c[1]]],1).part([[x+4,y-1,INK],[x+4,y-2,'#ffffff']])}
    {const x=X+24+bob,y=G-39-bob,c=['#c4560f','#f08019','#ffa636','#ffd27a'];S.blob([[x,y,6,4,c]],1).part([...fill(x-1,y-3,2,7,'#ffffff'),[x-1,y-4,c[2]],[x,y-5,c[2]],[x+1,y-4,c[2]]]).part([[x+6,y,c[2]],[x+7,y-1+flick,c[2]],[x+8,y-2+flick,c[2]],[x+7,y+1-flick,c[2]],[x+8,y+2-flick,c[2]],[x+8,y,c[1]]],1).part([[x-4,y-1,INK],[x-4,y-2,'#ffffff']])}
    // the chest, open a little wider as the bubbles go
    S.part(box(X-27,G-16,12,6,K.C.wood),1).part(poly([[X-27,G-16],[X-28,G-20-flick],[X-15,G-20-flick],[X-15,G-16]],()=>K.C.wood[3]),1).part([[X-24,G-17,YOLK[3]],[X-22,G-17,YOLK[2]],[X-20,G-17,YOLK[3]],[X-18,G-17,YOLK[2]]]).part(fill(X-22,G-14,2,2,BRASS[2]));
    for(const[bx,o]of[[X-21,0],[X-19,3],[X+14,2],[X+34,5]])for(let k=0;k<3;k++){const m=mod(k*12+f*2+o*2,36),y=G-20-m,x=bx+Math.round(Math.sin(y*.5));if(y>y0+2)S.part(m<14?[[x,y,'#ffffff']]:[[x,y-1,'#ffffff'],[x-1,y,'#d4f6ff'],[x+1,y,'#a0dcf4'],[x,y+1,'#a0dcf4']])}
    // the glass
    for(let k=0;k<11;k++)S.part([[x0+3+k,y0+13-k,'#e8fcff'],[x0+4+k,y0+13-k,'#e8fcff']]);for(let k=0;k<5;k++)S.part([[x0+12+k,y0+10-k,'#c8f4ff']]);
  }];
  FR.aquawall=6;GL.aquawall={c:'#8fdcff',y:32,r:50};TOY.aquawall='splash';

  // a portal in a ring of rune stones: a slow whirl of stars, and somewhere far away inside it
  A.portal=[78,72,(S,X,G,room,K)=>{
    const f=K.f,cy=G-34,rnd=K.A.rand,ST=['#2c2a52','#4a4a84','#7276b4','#a8b0e0'],RX=33,RY=32,C6=['#160a3c','#2e1474','#5a28b8','#9a4ce8','#e08cff','#ffe4ff'],B6=['#0a1040','#123080','#2068c8','#3cb0f0','#9cecff','#ffffff'];
    S.part(scan(X-RX,cy-RY,X+RX,cy+RY,(x,y)=>{const dx=x-X,dy=(y-cy)*RX/RY,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
      if(r>RX)return null;
      if(r>25){const n=mod(Math.floor((a/PI+1)*6),12),e=mod((a/PI+1)*6,1);if(e*r*PI/6<1.1)return ST[0];const l=dx+dy<-20?3:dx+dy<16?2:1;return r>31.8?ST[Math.max(0,l-1)]:r<26.4?ST[l-1]:rnd(x,y,n)>.94?ST[l-1]:ST[l]}
      if(r>23.6)return f%2?'#f4d0ff':'#ffffff';
      // two arms of light winding in; a third of the way between them is a sixth of a turn
      const s=mod(a*3/(PI*2)+Math.log(r+2)*1.25+f/6,1),v=mod(a*3/(PI*2)+Math.log(r+2)*1.25+f/6+.5,1),k=r/24;
      if(r<5)return r<2.4?'#ffffff':'#ffe4ff';if(r<7)return s<.5?'#e08cff':'#9cecff';
      const h=Math.max(0,1-Math.abs(s-.5)*3.2),u=Math.max(0,1-Math.abs(v-.5)*3.6),d=((x+y)&1)*.06;
      return h>u?C6[Math.min(5,Math.floor((h*.75+(1-k)*.25+d)*5))]:B6[Math.min(5,Math.floor((u*.75+(1-k)*.2+d)*5))]}),1);
    // the runes light up one after another
    const RU=[['X.X','.X.','X.X'],['XXX','.X.','.X.'],['.X.','XXX','.X.'],['X..','XX.','X.X'],['XX.','.X.','.XX'],['X.X','XXX','..X']];
    for(let i=0;i<12;i++){const a=(i+.5)/12*PI*2+PI,x=Math.round(X+Math.cos(a)*29.2)-1,y=Math.round(cy+Math.sin(a)*29.2*RY/RX)-1,on=(i-f*2+24)%12<4||(i-f*2+30)%12<2;S.map(RU[i%6],{X:on?'#fff4c8':'#5a4a9c'},x,y)}
    // small stars and a ringed planet being drawn in
    for(let i=0;i<7;i++){const t=mod(i*.37+f/6,1),a=i*2.4+t*2.2,r=22-t*15,x=Math.round(X+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r*.96);S.part(i%2?[[x,y,'#ffffff']]:[[x,y,'#ffffff'],[x-1,y,'#fff0a0'],[x+1,y,'#fff0a0'],[x,y-1,'#fff0a0'],[x,y+1,'#fff0a0']])}
    // gems at the four points
    for(const[a,b,c]of[[0,-1,YOLK],[1,0,PINK],[0,1,SKY],[-1,0,PINK]])S.blob([[X+a*31,cy+b*30,3.4,3.4,BRASS]],1).blob([[X+a*31,cy+b*30,2,2,c]]);
  }];
  FR.portal=6;GL.portal={c:['#c89aff','#9ad4ff','#ffb0f0'],y:34,r:46};TOY.portal='zap';
}
