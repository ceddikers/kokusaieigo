'use strict';
// room pieces (see js/room-more.js): walls, floors and rugs
{
  const F=HOME_MORE.fill,R=HOME_MORE.rug;
  const rnd=(...a)=>SquareArt.rand(...a),smo=(...a)=>SquareArt.smooth(...a);
  const md=(a,b)=>(a%b+b)%b;
  // floor perspective: d rows below the horizon -> world (u across, v deep), plus one pixel's size in each
  const PK=480,PC=40,PS=3.2;
  const persp=(x,d)=>{const z=d+PC;return{u:(x-480)*PS/z,v:PK/z,pu:PS/z,pv:PK/(z*z)}};

  // ---- walls ----
  F.brick=(x,y)=>{const row=Math.floor(y/7),off=row%2*8,col=Math.floor((x+off)/16),jx=md(x+off,16),jy=y%7;
    if(jy===6||jx===15)return'#cdb79c';const v=rnd(col,row,21);
    if(jy===0&&jx<14)return v>.5?'#bb6a50':'#b06048';if(rnd(x,y,22)>.93)return'#8e4334';
    return v>.72?'#a85a43':v>.36?'#9c513d':'#a4553f'};
  F.sakura=(x,y)=>{const W=22,H=18,cy=Math.floor(y/H),cx=Math.floor((x+cy%2*11)/W),
      ox=3+Math.floor(rnd(cx,cy,31)*(W-7)),oy=3+Math.floor(rnd(cx,cy,32)*(H-7)),i=md(x+cy%2*11,W)-ox,j=y%H-oy,show=rnd(cx,cy,33);
    if(show>.25){const r=Math.hypot(i,j),a=Math.atan2(j,i)+show*6;
      if(r<.8)return'#f7d96b';if(r<3.3*(.55+.45*Math.abs(Math.cos(a*2.5))))return r<1.8?'#ef9fb6':'#f5b8c9'}
    else if(show>.12&&(i===0&&j===0||i===1&&j===0||i===1&&j===1))return'#f2b0c2'; // a loose petal
    return(x+y)%4===0&&y%4===0?'#f3d1d8':'#f8dfe4'};
  F.waves=(x,y)=>{const Rr=16,W=32,H=8,j0=Math.ceil(y/H);let best=null;
    for(let j=j0+2;j>=j0;j--){const sx=md(j,2)*16,cx=Math.round((x-sx)/W)*W+sx,dd=Math.hypot(x-cx,y-j*H);if(dd<Rr){best=dd;break}} // lower rows sit in front
    if(best===null)return'#22366a';if(best<2.5)return'#9cbde2';if(best>=14.6)return'#182a58';return best%4<1.1?'#8fb4dd':best>=12?'#2c4380':'#22366a'};
  F.aurora=(x,y)=>{const sky=y<20?'#0a1330':y<45?'#0d173a':'#111d44';
    const c1=26+9*Math.sin(x*.045)+5*Math.sin(x*.013+1),c2=48+7*Math.sin(x*.032+2)+4*Math.sin(x*.009);
    const s=.55+.45*smo(x/3,0,41),g1=Math.exp(-(((y-c1)/(y<c1?9:4))**2))*s,g2=Math.exp(-(((y-c2)/(y<c2?7:3))**2))*(.5+.5*smo(x/4,1,42));
    if(g1>.75)return'#7ee6b4';if(g1>.5)return'#3fb88d';if(g1>.3)return'#257f74';if(g1>.15&&(x+y)%2)return'#1a4c5c';
    if(g2>.7)return'#9a7ee0';if(g2>.45)return'#6a52b2';if(g2>.25)return'#43357e';if(g2>.12&&(x+y)%2)return'#2a2860';
    const t=rnd(x,y,43);if(t>.996)return'#ffffff';if(t>.99)return'#8fa9dd';return sky};

  // ---- floors ----
  F.parquet=(x,y,d)=>{const t=Math.sqrt(d)*1.7,r=Math.floor(t),f=t-r,line=Math.floor(Math.sqrt(Math.max(0,d-1))*1.7)!==r,px=x+r*11,c=Math.floor(px/24),fx=md(px,24);
    if(line||fx===0)return'#6a4130';const across=(c+r)%2===0,k=across?Math.floor(f*3):Math.floor(fx/8),edge=across?Math.floor(Math.sqrt(Math.max(0,d-1))*1.7*3)!==Math.floor(t*3):fx%8===0;
    if(edge)return'#86573c';const v=rnd(c*3+k,r,51);return v>.66?'#b98653':v>.33?'#ad7a4b':'#a37044'};
  F.checker=(x,y,d)=>{const p=persp(x,d),U=p.u*1.05,V=p.v/1.6;const n=(Math.floor(U)+Math.floor(V))%2===0;
    if(n)return rnd(x,y,61)>.985?'#3d3943':'#322f38';return rnd(x,y,62)>.97?'#d9d3c6':'#e4ded2'};
  F.lawn=(x,y,d)=>{const L=2+d/28,seg=Math.floor((d+rnd(x,0,71)*9)/L),t=rnd(x,seg,72),top=(d+rnd(x,0,71)*9)%L<1;
    const cw=20,ch=Math.round(8+d/8),cx=Math.floor(x/cw),cy=Math.floor(d/ch),f=rnd(cx,cy,73);
    if(f>.8){const fx=cx*cw+4+Math.floor(rnd(cx,cy,74)*(cw-8)),fy=cy*ch+2+Math.floor(rnd(cx,cy,75)*Math.max(1,ch-4)),i=x-fx,j=d-fy;
      if(i===0&&j===0)return'#ffd25e';if(Math.abs(i)+Math.abs(j)===1)return f>.9?'#ffd6e6':'#ffffff'}
    if(t>.86)return top?'#8cc46a':'#76b057';if(t<.08)return'#4c8238';return(x+seg)%2?'#609c48':'#5a9443'};
  F.galaxy=(x,y,d)=>{const n=smo(x/26,d/9,81)*.7+smo(x/8,d/3.5,82)*.3,m=smo(x/34+7,d/11,83);
    const t=rnd(x,d,84);if(t>.996)return'#ffffff';if(t>.991)return n>.55?'#ffe9ff':'#9fb4ff';
    const cx=Math.floor(x/37),cy=Math.floor(d/15),s=rnd(cx,cy,85);if(s>.86){const i=x-cx*37-8-Math.floor(rnd(cx,cy,86)*20),j=d-cy*15-3-Math.floor(rnd(cx,cy,87)*9);
      if(i===0&&j===0)return'#ffffff';if(Math.abs(i)+Math.abs(j)===1)return'#c9b8ff'}
    if(n>.74)return(x+d)%2?'#47307c':'#3e2a72';if(n>.66)return(x+d)%2?'#3a2a6c':'#2c225c';if(m>.74&&(x+d)%2)return'#22306c';
    return'#1b1644'};

  // ---- rugs ----
  R.heart=(u,v,r)=>{if(r>.9)return'#fff0f4';if(r>.8&&r<.84)return'#f7c2d2';
    const X=u/.62,Y=-v/.6+.2,h=(X*X+Y*Y-1)**3-X*X*Y*Y*Y;if(h<0){const X2=(u+.12)/.62,Y2=-v/.6+.05;return X2*X2+(Y2-.55)**2<.04?'#e4698f':'#cf426f'}
    return'#ee97b2'};
  R.moon=(u,v,r)=>{if(r>.9)return'#c9d6f2';const inC=(u+.12)**2+v*v<.3,outC=(u-.08)**2+(v+.12)**2<.24;if(inC&&!outC)return'#ffe08a';
    for(const[a,b,s]of[[.46,-.38,1],[.58,.3,.7],[-.45,-.55,.7],[.22,.62,.6],[-.62,.35,.6]]){const q=Math.abs(u-a)/(.09*s)+Math.abs(v-b)/(.16*s);if(q<1)return q<.4?'#ffffff':'#ffe08a'}
    return'#22305e'};
  R.flower=(u,v,r,a)=>{if(r>.9)return'#fff3dc';if(r<.24)return r>.19?'#e8a72c':r<.12?'#ffd85e':'#ffc93c';
    const e=Math.abs(Math.cos(a*3)),p=.3+.52*Math.pow(e,.6);if(r<p)return r>p-.06?'#e27a9c':e>.97&&r>.3?'#ef8faf':'#f6a9c2';return'#5f9a6a'};
  const BOW=['#d9574f','#ec9442','#eecb4e','#6cb85b','#4b8ed1','#7a5bbf'];
  R.rainbow=(u,v,r)=>{if(r>.9)return'#ffffff';if(r<.24)return'#fff6e6';const b=Math.floor((.9-r)/.11);return BOW[Math.min(5,b)]};
}
