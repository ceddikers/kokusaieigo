'use strict';
// Festival night (the fourth collection, 12/23): matsuriwall, matsuripath, goldfishrug, kingyostall, nebutalamp, yagura, maskshelf, hangingfireworks, rainbowice.
// Indigo night, vermilion, white rope and gold; the light is the orange of paper lanterns.
{
  const A=HOME_MORE.art,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,F=HOME_MORE.fill,V=HOME_MORE.view;
  const{fill,poly,dots,air,tube,twinkle,rnd}=HOME_MORE.tools,{smo,dith,persp}=HOME_MORE.pat;
  const{PI,sin,cos,round:R,floor:fl,abs,hypot:hyp,sqrt,max,min,pow}=Math,md=(a,b)=>((a%b)+b)%b;
  const IN=['#131a4a','#24358c','#3f5cc8','#86a6f6'],VR=['#8a1220','#d62a1c','#ff5c36','#ffb48a'],WH=['#a497b8','#dcd2e2','#fbf5f0','#ffffff'],GD=['#80481a','#cc8826','#ffc640','#fff0a8'],
    SEA=['#123078','#1f62c4','#46a4f2','#b4e8ff'],LAN=['#d8481c','#ff8a26','#ffc04a','#fff2b4'],WD=['#4a2030','#7c3a34','#b0603c','#dc9858'],INK='#24163a';
  // a paper lantern, brighter when its turn comes; c: its paper
  const lamp=(S,x,y,rx,ry,on,sep=1)=>{x=R(x);y=R(y);const cw=max(1,R(rx*.5));fill(S,x-rx-1,y-ry-2,x+rx+1,y+ry+2,(i,j)=>{const u=i-x,v=j-y;if(abs(v)>ry+.4)return abs(v)<=ry+1.4&&abs(u)<=cw?(v<0?GD[u<0?3:1]:GD[u<0?2:0]):null;const w=(rx+.4)*sqrt(max(0,1-(v/(ry+1.6))**2));if(abs(u)>w)return null;const d=hyp(u/rx+.12,v/ry+.05);
      if(abs(v)<=max(.5,ry*.2)&&ry>2)return u<w*.3?VR[2]:VR[1];return d<.42?(on?'#ffffff':LAN[3]):d<.78?LAN[on?3:2]:u>0||v>ry*.5?LAN[on?1:0]:LAN[on?2:1]},sep)};
  // a goldfish from above, r long; f swings the tail
  const kin=(u,v,f,r=1)=>{u/=r;v/=r;if((u/3.6)**2+(v/2.1)**2<1)return u>1.4&&abs(abs(v)-1.1)<.5?3:u>2.6?2:1;const t=-u-3;if(t>0&&t<4.6){const c=sin(f-t*.7)*t*.28,w=.5+t*.55;return abs(v-c)<w&&!(t>2.4&&abs(v-c)<(t-2.4)*.5)?2:0}return u<1.4&&u>-.6&&abs(v)<3.2&&abs(v)>1.4?2:0};
  // a wave with a white crest
  const wave=(S,x0,y0,r,T,low,sep=1)=>fill(S,x0-r*1.3,y0-r,x0+r*1.3,low,(x,y)=>{const u=x-x0,v=y-y0,d=hyp(u,v);if(v>0){if(abs(u)>r*(1+v*.03))return null;const k=md(u*.8-v*.5+T,4);return k<1?'#ffffff':k<2?SEA[1]:SEA[2]}if(d>r)return null;const e=hyp(u+r*.42,v-r*.1);return e<r*.4?null:d>r-1.4?'#ffffff':md(d*1.1+Math.atan2(v,u)*1.3+T*.3,2.4)<.9?SEA[3]:SEA[2]},sep);

  // ================= the wall: a street of stalls on the best night of the summer =================
  {
    const P=288,H=130;let T=null;
    const paint=()=>{const g=Array.from({length:H},()=>Array(P).fill('#101440')),set=(x,y,c)=>{x=R(x);y=R(y);if(c&&y>=0&&y<H)g[y][md(x,P)]=c},rect=(x0,y0,x1,y1,f)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)set(x,y,typeof f==='function'?f(x,y):f)};
      // the sky
      rect(0,0,P-1,H-1,(x,y)=>{const k=y/9+dith(x,y)*.8+smo(x/30,y/12,811)*.7;return['#0e1038','#141646','#1b1c56','#262366','#352a72','#48307a','#5c3a80'][max(0,min(6,fl(k)))]});
      for(let i=0;i<46;i++){const x=rnd(i,1,81)*P,y=rnd(i,2,81)*26;set(x,y,rnd(i,3,81)>.7?'#ffffff':'#8c9cec')}
      // fireworks far away
      const burst=(cx,cy,r,c,n)=>{for(let q=0;q<3;q++)for(let i=0;i<n;i++){const a=(i+(q%2)/2)*2*PI/n,rr=r*(1-q*.33);for(let s=rr*.35;s<=rr;s+=1){if(q&&s<rr*.7)continue;if(s<rr-3&&md(fl(s),3)===0)continue;set(cx+cos(a)*s,cy+sin(a)*s*.96+(s/r)**2*1.4,s>rr-1?'#ffffff':c[q][s>rr*.65?0:1])}}set(cx,cy,'#ffffff');set(cx+1,cy,'#ffffff')};
      burst(0,15,14,[['#ffb840','#b0582c'],['#ff6a4c','#a03048'],['#fff0a8','#cc8826']],18);burst(98,11,9,[['#6cc8ff','#3a58b8'],['#ffffff','#7a90e8'],['#b4e8ff','#4a78d0']],14);burst(196,13,10,[['#ff7a9c','#94307c'],['#ffd0a0','#b05070'],['#ffffff','#e06a90']],14);
      // hills and roofs with a few windows lit
      for(let x=0;x<P;x++){const h=33+sin(x*4*PI/P)*2.4+sin(x*10*PI/P+1)*1.6;for(let y=R(h);y<70;y++)set(x,y,'#1a1548')}
      for(let i=0;i<12;i++){const x=i*24+fl(rnd(i,5,81)*9),w=8+fl(rnd(i,6,81)*5),t=27+fl(rnd(i,7,81)*5);for(let j=0;j<5;j++)for(let k=-w+4-j;k<=w-4+j;k++)set(x+k,t+j,j===0?'#3c2f78':'#241b58');rect(x-w+4,t+5,x+w-4,60,'#1c1548');for(const d of[-3,2])if(rnd(i,d+9,81)>.35){set(x+d,t+7,'#ffc060');set(x+d+1,t+7,'#ffc060');set(x+d,t+8,'#e08838');set(x+d+1,t+8,'#e08838')}}
      // people between the stalls: only their shapes, and a fan or a toy in the hand
      const who=(x,y,k,c)=>{const M=[['..xx..','.xxxx.','.xxxx.','..xx..','.xxxx.','xxxxxxo','xxxxxxo','x.oo.x','.xxxx.','.xxxx.','.xxxx.','.xxxx.','.xxxx.'],['.xx.x..','.xxxxx.','.xxxx..','..xx...','.xxxx.o','xxxxxxo','xxxxx..','.ooo...','.xxxx..','.xxxx..','.xxxx..','xxxxxx.'],['.xxx.','xxxxx','.xxx.','.xxx.','xxxxx','xxxxx','.ooo.','.xxx.','.xxx.','xxxxx']][k];M.forEach((r,j)=>[...r].forEach((q,i)=>q!=='.'&&set(x+i,y-M.length+j,q==='o'?c:'#0e0c30')))};
      // three stalls: masks, sweets, toys
      const COL=[[VR[1],'#a01c24','#f4e8e4','#c8b4c4'],['#3f66d8','#2a4298','#f4f0f4','#b4b8dc'],['#ff9a30','#c86424','#fff2d4','#dcbc9c']];
      for(let s=0;s<3;s++){const cx=48+s*96,c=COL[s],W=33;
        rect(cx-W+3,42,cx+W-3,60,(x,y)=>{const d=min(...[-22,-7,8,23].map(q=>hyp((x-cx-q)*.8,y-47)));return d<4?'#ffe08c':d<7+dith(x,y)*3?'#ffb450':d<12+dith(x,y)*3?'#d8743c':'#8c3c48'});
        // what they sell
        const dark='#5a2038';
        if(s===0){for(let i=0;i<7;i++){const x=cx-24+i*8;if(i===3)continue;const m=i%3;set(x,52,m?'#ffffff':'#ff5c36');for(let a=-2;a<=2;a++)for(let b=0;b<5;b++)if(abs(a)+max(0,b-2)<=3)set(x+a,51+b,['#ff5c36','#ffffff','#ffc640'][m]);set(x-1,53,INK);set(x+1,53,INK);if(m!==2){set(x-2,50,['#ffc640','#ffffff'][m]);set(x+2,50,['#ffc640','#ffffff'][m])}else set(x,55,'#d62a1c')}}
        if(s===1){for(let i=0;i<7;i++){if(i===3)continue;const x=cx-24+i*8,k=['#ff7a9c','#fff4f0','#7cd4ff'][i%3];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(hyp(a,b)<3.1)set(x+a,52+b,a+b<-2?'#ffffff':k);set(x,56,'#fff0d0');set(x,57,'#fff0d0')}}
        if(s===2){for(let i=0;i<7;i++){if(i===3)continue;const x=cx-24+i*8,k=['#ff5c36','#46a4f2','#ffc640'][i%3];for(let a=0;a<8;a++){const q=a*PI/4;set(x+cos(q)*2.6,52+sin(q)*2.6,a%2?k:'#ffffff');set(x+cos(q)*1.3,52+sin(q)*1.3,k)}set(x,52,'#ffffff');for(let b=55;b<58;b++)set(x,b,'#fff0d0')}}
        // the one who sells it
        for(let j=0;j<12;j++)for(let i=-6;i<=6;i++){const y=48+j,hd=hyp(i,(y-50.4)*1.05)<3.7,bd=y>53&&abs(i)<3.4+(y-53)*.55;if(hd||bd)set(cx+i,y,dark)}for(let i=-3;i<=3;i++)set(cx+i,49,'#ffffff');set(cx+4,48,'#ffffff');
        // the counter with its cloth
        rect(cx-W,58,cx+W,66,(x,y)=>{const u=x-cx;return y===58?'#ffe0a0':y===59?'#b0603c':abs(u)>W-1?'#4a2030':md(u+W,11)===0?c[1]:(md(u+W,22)<11)?(y>65?c[1]:c[0]):(y>65?c[3]:c[2])});
        rect(cx-W,42,cx-W+2,58,(x)=>['#dc9858','#7c3a34','#4a2030'][x-cx+W]);rect(cx+W-2,42,cx+W,58,(x)=>['#dc9858','#7c3a34','#4a2030'][x-cx-W+2]);
        // the awning
        for(let y=31;y<=45;y++)for(let x=cx-W-6;x<=cx+W+6;x++){const u=x-cx,w=W-3+(y-31)*.62;if(abs(u)>w)continue;const k=(u/w+1)*5.5,q=fl(k),j=k-q,low=41+sqrt(max(0,1-(2*j-1)**2))*3.4;if(y>low)continue;set(x,y,y===31?(q%2?'#ffffff':'#ffb48a'):y>low-1.1?'#ffc640':y===41?(q%2?c[3]:c[1]):q%2?(j>.8?c[3]:c[2]):j>.8?c[1]:c[0])}
        for(const q of[-22,-7,8,23]){const x=cx+q;for(let a=-2;a<=2;a++)for(let b=-2;b<=3;b++)if(abs(a)<2||abs(b-.5)<2)set(x+a,46+b,b===-2||b===3?'#80481a':b===0||b===1?(a<1?'#ffffff':'#ffc04a'):a<1?'#ffe08c':'#ff8a26')}
      }
      who(-4,67,0,'#ffb450');who(4,67,2,'#ff7a5c');who(90,67,1,'#7cd4ff');who(98,67,0,'#ffe08c');who(186,67,2,'#ffc640');who(193,67,1,'#ff9ab0');
      // two strings of lanterns that cross the street
      const str=(x0,n,y0,sag,w)=>{for(let i=0;i<=w*n;i++){const t=(i%w)/w,y=y0+sag*(1-pow(2*t-1,2));set(x0+i,y,'#7c5a70')}for(let j=0;j<n;j++)for(let m=0;m<6;m++){const t=(m+.5)/6,x=x0+j*w+t*w,y=y0+sag*(1-pow(2*t-1,2))+1;for(let b=0;b<7;b++)for(let a=-2;a<=2;a++){if((b===0||b===6)&&abs(a)>1)continue;set(x+a,y+b,b===0||b===6?'#a8602a':b===3?'#ff5c36':a<0?(b<4?'#fff2b4':'#ffc04a'):a<1?'#ffd878':a<2?'#ffa838':'#e0601c')}}};
      str(48,3,12,9,96);
      // below: calm indigo boards, a rail of old red, and waves you see only when you look for them
      rect(0,67,P-1,H-1,(x,y)=>{if(y<72)return['#ffb48a','#d62a1c','#a81c24','#6c1428','#12123c'][y-67];const p=md(x,48),a=min(p,48-p);if(a<2)return a<1?'#12123c':'#26286a';if(y<74)return'#15164a';
        const q=fl((y-74)/6),d=min(hyp(md(x+(q%2)*8,16)-8,(y-74-q*6)-6),99),e=hyp(md(x+((q+1)%2)*8,16)-8,(y-74-q*6)-12);const k=e<8.6?e:d<8.6?d:9;return k>7.6&&k<8.7||k>3.6&&k<4.6?'#23256a':'#1c1d58'});
      T=g};
    V.matsuriwall=1;
    F.matsuriwall=(x,y)=>{if(!T)paint();return T[max(0,min(H-1,fl(y)))][md(fl(x)-480,P)]};

    // ---- the floor: wet flagstones, and the lanterns lie in them as warm patches
    F.matsuripath=(x,y,d)=>{const p=persp(x,d),vv=p.v*.62+40,row=fl(vv),j=vv-row,g=max(p.pv*.62*.9,.04),L=1.5+rnd(row,3,91)*.5,uu=p.u/L+rnd(row,1,91)*3+50,c=fl(uu),i=uu-c,gu=max(p.pu/L*.6,.018),n=smo(x/11,d/4,92),m=rnd(x,d,93),t=rnd(c,row,94);
      // warm light: pools that lie one behind the other
      const lx=p.u/3.4+(fl(p.v/3.2)%2?.5:0),pool=hyp((md(lx,1)-.5)*2,(md(p.v/3.2,1)-.5)*1.7),w=max(0,1-pool/.85);
      if(j<g||i<gu)return w>.55?'#5c3048':'#1c1840';
      const hi=j>1-g*1.3||i<gu*2.4,v=t*.9+(n-.5)*.7+dith(x,d)*.3;
      const l=w+dith(x,d)*.16;if(l>.92)return hi?'#f0b080':m>.97?'#ffd8a0':'#cc7c58';if(l>.66)return hi?'#cc8468':'#a0605c';if(l>.36)return hi?'#a86a78':v>.6?'#84506a':'#784864';
      return hi?'#5c5494':m>.985?'#6a62a4':v>.72?'#463e7c':v>.32?'#3e3670':'#363064'};

    // ---- the rug: a small pond with a ring of stones, and nobody in a hurry
    HOME_MORE.rug.goldfishrug=(u,v,r,a)=>{
      if(r>.97)return v<0?'#c8c0dc':'#3a3260';
      if(r>.83){const q=a*13/PI+.3,c=fl(q),i=q-c,t=rnd(c,1,97),k=(r-.83)/.14;if(i<.09||k<.08)return'#2c2450';return u+v<-.3&&k>.5?'#d4cce4':k>.7?(v>0?'#7c7298':'#b8aecc'):t>.6?'#a79cbe':t>.3?'#9488ae':'#867aa2'}
      if(r>.79)return v<0?'#123078':'#7cc4f4';
      const X=u*48,Y=v*27*1.5;
      // fish: red, white with red, black, and small ones
      const FS=[[-22,-8,.35,1.75,0],[14,-14,2.7,1.5,1],[22,9,-2.5,1.7,0],[-8,16,.1,1.55,2],[-27,12,-.9,1.05,3],[2,-2,-.4,1.2,3]];
      for(const[fx,fy,an,s,k]of FS){const dx=X-fx,dy=Y-fy,c=cos(an),n=sin(an),q=kin(dx*c+dy*n,-dx*n+dy*c,fx,s);if(q){const w=dx*c+dy*n;if(q===3)return'#24163a';if(k===1)return q===2?'#ffe4dc':w>0||w<-3?'#ff5c36':'#ffffff';if(k===2)return q===2?'#5a4c88':'#2c2250';if(k===3)return q===2?'#ffd890':'#ff9a30';return q===2?'#ffa074':dy<-.8?'#ff7a4c':'#e8301c'}
        const e=kin((dx-2)*c+(dy-3.6)*n,-(dx-2)*n+(dy-3.6)*c,fx,s);if(e)return'#14488c'}
      // two leaves with a flower
      for(const[lx,ly,s,o]of[[30,-9,8,2.4],[-3,-25,7,.6]]){const dx=X-lx,dy=Y-ly,d=hyp(dx,dy),b=Math.atan2(dy,dx);if(d<s&&abs(md(b-o+PI,2*PI)-PI)>.3)return d>s-1.3?(dy<0?'#a8ec8c':'#2c7c50'):md(b*8/PI,2)<.4?'#3c9c5c':dy<0?'#6cd070':'#4cb464';if(hyp(dx-1.5,dy-3)<s)return'#14488c'}
      // rings on the water
      for(const[cx,cy,s]of[[-14,3,15],[25,-2,12],[4,24,10]]){const d=hyp(X-cx,Y-cy);if(d<s&&(abs(d-s*.92)<.65||abs(d-s*.5)<.55))return md(Math.atan2(Y-cy,X-cx)*3/PI+cx,1.6)<.35?'#2a78d4':d<s*.7?'#dcf6ff':'#8ed4fa'}
      const n=smo(X/9,Y/4,98);return n>.7?'#3f94e8':n<.3?'#1c5cbc':'#2a78d4'};
  }

  // ================= the stall: scoop a goldfish, then sleep under the counter. The cat minds the shop =================
  // a goldfish from the side, 9 by 5; h: which way, n: the tail, c: body, fins, belly
  const fishy=(S,x,y,h,n,c,flat)=>S.part((md(n,2)?['..aaa..bb','.aaaaabb.','akaaaab..','.caaaabb.','..cb...bb']:['..aab....','.aaaaa.bb','akaaaabb.','.caaaabbb','..cb....b']).flatMap((r,j)=>[...r].flatMap((k,i)=>k==='.'?[]:[[x+(h>0?4-i:i-4),y+j-2,k==='k'?(flat?c[0]:INK):c[{a:0,b:1,c:2}[k]]]])));
  FR.kingyostall=6;PACE.kingyostall=5;TOY.kingyostall='splash';GLOW.kingyostall={c:'#ffc070',y:60,r:54};
  A.kingyostall=[120,110,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,FU=['#7c1a48','#c42c50','#f4586c','#ffa0a0'];
    // the back cloth, warm in the lantern light
    fill(S,X-45,G-84,X+45,G-34,(x,y)=>{const u=x-X,d=min(...[-30,-10,10,30].map(q=>hyp(u-q,(y-G+77)*1.1)));if(md(u,15)===0)return IN[0];return d<9?'#7a68d8':d<15+md(x+y,2)*2?'#4a48b0':md(u,15)===1?IN[2]:IN[1]});
    for(const[u,v]of[[-34,-58],[34,-60],[-18,-66],[20,-68]])fill(S,X+u-4,G+v-4,X+u+4,G+v+4,(x,y)=>{const p=x-X-u,q=y-G-v,d=hyp(p,q),e=Math.atan2(q,p);return d>3.9?null:d>2.2+abs(sin(e*2.5))*1.6?null:d<1.1?GD[2]:IN[3]});
    // the posts
    for(const q of[-1,1])fill(S,X+q*46-2,G-88,X+q*46+2,G-6,(x,y)=>WD[x-X-q*46<-1?3:x-X-q*46<1?2:1],1);
    // the cat: a towel round its head, a paper fan in its paw
    const by=G-58+[0,0,1,1,0,0][f],bx=X-2,CA=['#d8a48c','#f4dcc8','#fffaf0','#ffffff'];
    S.blob([[bx,by+15,13,10,IN]],1,(x,y)=>abs(x-bx+(y-by-6)*.4)<1.3&&y>by+7?WH[2]:abs(x-bx-(y-by-6)*.4)<1.3&&y>by+7?WH[1]:null);
    for(const q of[-1,1]){poly(S,[[bx+q*11,by-14-(f===3&&q>0?-1:0)],[bx+q*12,by-3],[bx+q*3,by-8]],(x,y)=>q>0?LAN[1]:CA[2],1);dots(S,'#ff9aa0',[bx+q*9,by-9],[bx+q*9,by-8],[bx+q*8,by-8])}
    S.blob([[bx,by,12.4,9.6,CA]],1,(x,y)=>{const u=x-bx,v=y-by;return u>4&&v<-1&&hyp(u-9,v+5)<8?LAN[u<9?2:1]:u<-7&&v<-2&&hyp(u+11,v+5)<6?'#54406c':null});
    fill(S,bx-12,by-9,bx+12,by-4,(x,y)=>{const u=x-bx,v=y-by+6.5+u*u*.012;return abs(v)>1.7||abs(u)>11.4?null:md(u+v,6)<2?IN[2]:WH[v<0?3:1]},1);S.blob([[bx-12,by-6,2.6,2,WH]],1);
    dots(S,INK,...(f===4?[[bx-5,by],[bx-4,by+1],[bx-3,by],[bx+3,by],[bx+4,by+1],[bx+5,by]]:[[bx-4,by-1],[bx-4,by],[bx-4,by+1],[bx+4,by-1],[bx+4,by],[bx+4,by+1]]));if(f!==4)dots(S,'#ffffff',[bx-5,by-1],[bx+3,by-1]);
    dots(S,'#e86a7c',[bx,by+2],[bx-1,by+2]);dots(S,'#8a4a60',[bx-3,by+3],[bx-2,by+4],[bx-1,by+4],[bx,by+3],[bx+1,by+4],[bx+2,by+4],[bx+3,by+3]);dots(S,'#ffb0a8',[bx-7,by+3],[bx-6,by+3],[bx+6,by+3],[bx+7,by+3]);dots(S,'#c89c8c',[bx-11,by+2],[bx-10,by+2],[bx-11,by+4],[bx-10,by+4],[bx+10,by+2],[bx+11,by+2],[bx+10,by+4],[bx+11,by+4]);
    { // the fan goes to and fro
      const an=[-.35,-.1,.2,.35,.2,-.1][f],hx=bx+19,hy=by+11,at=(t,v)=>[hx+sin(an)*t+cos(an)*v,hy-cos(an)*t+sin(an)*v];S.limb([bx+10,by+13],[hx,hy],5,4.4,IN,1);S.limb(at(0,0),at(7,0),1.6,1.6,WD,1);
      fill(S,hx-14,hy-24,hx+14,hy+2,(x,y)=>{const u=x-hx,v=y-hy,t=u*sin(an)-v*cos(an),w=u*cos(an)+v*sin(an),d=hyp(w,t-13);return d>7.4?null:d>6.4?GD[1]:hyp(w,t-13)<3.4?VR[2]:md(w,4)<.8?WH[1]:WH[3]},1);S.blob([[hx,hy,2.8,2.5,CA]],1)}
    // bags of water with a goldfish in each, on a string
    [[-34,0],[-22,2],[38,0]].forEach(([u,w],i)=>{const x=X+u+(f+i)%6/6*0,y=G-61+w,sw=R(sin((f/6+i/4)*2*PI)*.8);S.part(Array.from({length:14},(_,j)=>[x+R(sw*j/14),y-20+j,j%3?WH[2]:VR[1]]));S.part([[x+sw-1,y-6,VR[2]],[x+sw,y-6,VR[1]],[x+sw+1,y-6,VR[2]],[x+sw-2,y-7,VR[2]],[x+sw+2,y-7,VR[2]]]);
      fill(S,x-6,y-6,x+6,y+7,(a,b)=>{const p=a-x-sw,q=b-y-1,d=(p/(q<0?2+(q+6)*.55:5.4))**2+(q/5.8)**2;if(d>1)return null;if(q<-2.6)return p<0?'#e8fbff':'#a8dcf8';const k=kin((i%2?-1:1)*(p-sin(f/6*2*PI+i)*.8),q-1,f+i,.72);return k===3?INK:k?(k===2?VR[3]:VR[2]):q<-1.6?'#ffffff':d>.7?(p<0?'#e8fbff':SEA[2]):SEA[p<0?3:2]},1);dots(S,'#ffffff',[x+sw-3,y+1],[x+sw-3,y+2])});
    // the tank: goldfish going round in clear water
    fill(S,X-51,G-49,X+51,G-16,(x,y)=>{const u=(x-X)/50,v=(y-G+40)/7.6,e=u**4+v*v;if(e<=1){if(e>.8)return v<0?'#ffffff':'#9cc4f4';
          const X1=x-X,Y1=(y-G+40)*1.7;const w=md(X1*.5+Y1*1.6+f*2,17);return w<1.2&&abs(md(X1,26)-13)<7?'#dff8ff':v<-.35?SEA[1]:SEA[2]}
        if(y<G-40||abs(x-X)>50)return null;const s=u**4;const low=G-20+7.6*(pow(max(0,1-s),.5)-1)*0;if(y<G-40+7.6*sqrt(max(0,1-s))||y>low)return null;
        const j=y-G+33,k=md(x-X,20)-10;return j<0?(x<X?'#a4d0ff':'#5c94e4'):y>low-1.2?IN[1]:j>2&&j<10&&abs(j-6-sin((x-X)*PI/10)*2.2)<1.1?'#ffffff':IN[x<X-34?3:x<X+30?2:1]},1);
    // the goldfish go round, each at its own pace; under each one lies its shadow
    for(const[i,x0,y0,h,c]of[[0,-24,-43,1,0],[1,-3,-44,-1,1],[2,25,-42,1,0],[3,-33,-37,-1,2],[4,-11,-37,1,0],[5,7,-39,-1,3],[6,20,-36,1,1]]){const t=f/6*2*PI+i*2,x=X+x0+R(sin(t)*2),y=G+y0+(cos(t)>.6?1:0),C=[[VR[2],VR[3],VR[1]],['#ff9a30','#ffd890','#e06c1c'],['#ffffff','#ffd8d0',VR[2]],['#3c2f6c','#8474bc','#20184a']][c];fishy(S,x,y+2,h,f+i,[SEA[0],SEA[0],SEA[0]],1);fishy(S,x,y,h,f+i,C)}
    // paper scoops and a bowl on the edge
    [[X-36,G-44,-.5],[X+14,G-47,.4]].forEach(([x,y,q])=>{S.limb([x+3,y+2],[x+9,y+6],1.8,1.8,VR,1);S.blob([[x,y,4,2.8,WH]],1,(a,b)=>hyp((a-x)/4,(b-y)/2.8)>.72?VR[2]:null)});
    fill(S,X+32,G-47,X+45,G-38,(x,y)=>{const u=x-X-38.5,j=y-G+47,w=6.4-max(0,j-2)*.55;return abs(u)>w?null:j<1.5?'#ffffff':j<3?SEA[3]:j===5?VR[2]:WH[u<-2?3:u<3?2:1]},1);
    // a ripple where a fish came up
    if(f<4)air(S,Array.from({length:12},(_,i)=>[X-14+cos(i*PI/6)*(2+f*1.8),G-39+sin(i*PI/6)*(.8+f*.6),f<2?'#ffffff':'#bff0ff']).filter((_,i)=>(i+f)%3));
    // under the counter: dark, cosy, and a bed
    S.part(box(X-47,G-21,94,17,IN));fill(S,X-47,G-21,X+46,G-6,(x,y)=>y<G-19?IN[0]:md(x-X,16)===0?'#0e1038':IN[y<G-15?0:0]);
    S.part(box(X-49,G-6,98,6,WD),1);
    S.blob([[X-35,G-12,11,5.4,WH]],1);dots(S,VR[2],[X-38,G-13],[X-34,G-14],[X-31,G-12],[X-36,G-10]);
    fill(S,X-27,G-18,X+48,G-3,(x,y)=>{const u=x-X+27,top=G-15-3*pow(sin(min(1,(u+3)/79)*PI),.4)+sin(u*.22)*.5;if(y<top||u<1&&(y<top+1||y>G-4)||u>74&&(y<top+2||y>G-5))return null;const v=y-top;if(u<8)return u<1.5||u>6.5?GD[2]:WH[v<2?3:v<8?2:1];
        return v>10.6?GD[1]:v>9.6?GD[2]:abs(hyp(md(u,19)-10.5,v-13)-9)<.5?FU[3]:FU[v<1.6?3:v<8?2:1]},1);
    for(const[a,b,h]of[[-11,-11,1],[8,-12,-1],[27,-11,1]])fishy(S,X+a,G+b,h,a,['#ffffff','#ffe4dc','#ffd0cc']);
    // the awning, with waves of gold at its edge
    fill(S,X-57,G-107,X+57,G-80,(x,y)=>{const t=(y-G+107)/22,w=45+t*11,u=(x-X)/w;if(abs(u)>1||y<G-102)return null;const k=(u+1)*5.5,q=fl(k),j=k-q,low=G-86+sqrt(max(0,1-(2*j-1)**2))*4.6;if(y>low)return null;if(y>low-1.4)return GD[u<.2?3:2];const c=q%2?WH:VR;return y<G-100?c[3]:y>G-87?c[j>.7?0:1]:u<-.5?c[j<.3?3:2]:u<.4?c[t<.2?3:j>.85?1:2]:c[j>.6?1:2]},1);
    S.part(box(X-46,G-104,92,3,WD),1);
    // lanterns under it; the light goes from one to the next
    [-41,-14,13,42].forEach((u,i)=>lamp(S,X+u,G-77,4,4.6,md(i*1.5-f,6)<2));
    if(f%2===0)twinkle(S,...[[X-28,G-41],[X+24,G-37],[X-4,G-36]][f>>1],1,'#ffffff');
  }];

  // ================= the light: a fan as tall as you are, painted and lit from the inside =================
  {
    const FACE=[
      '........h...hh..h..........',
      '....hh.hHh.hHhh.hHh.hh.....',
      '..hhHHhhHhhhHhhhHhhhHhh.h..',
      '.hHhhhhhhHhhhhhHhhhhhhHhh..',
      'hhhHhhhhhhhhhhhhhhhhHhhhHh.',
      '.hhhhkkkkkkkkkkkkkkkkkhhhh.',
      'hHhkkWWrWWWrWWWrWWWrWWkkhh.',
      'hhkkrWWWrWWWrWWWrWWWrWWkkhh',
      '.hkssssssssssssssssssssskh.',
      'hhkskkksssssssssssssskkkskh',
      '.kkrkkkkkssssssssskkkkkrkk.',
      '.kssrkkkkkkssksskkkkkkrssk.',
      'ksskrrrkkkkkskskkkkkrrrkssk',
      'ksskrkWWWkkssssskkWWWkrkssk',
      'kosskWWkkWksssssWkkWWkssssk',
      'kosskWWkkWksssssWkkWWkssssk',
      '.kosrkWWWkrsssssrkWWWkrssk.',
      '.kosrrkkkrksssssskrkkkrrsk.',
      '..kosrrrrkssssssskrrrrssk..',
      '..kosrrssrkkssskkrsssrrsk..',
      '..koosrrssskrsrkssssrrssk..',
      '...kosskkkkkkkkkkkkksssk...',
      '...kookrWWkWWkWWkWWrkssk...',
      '....koskrrrrrrrrrrrkssk....',
      '....kookrWWkWWkWWkrksk.....',
      '.....kooskkkkkkkkkssk......',
      '......kkoooosssssssskk.....',
      '........kkkooooosskkk......',
      '...........kkkkkkk.........'];
    FR.nebutalamp=6;PACE.nebutalamp=5;TOY.nebutalamp='bell';GLOW.nebutalamp={c:['#ffbc5c','#ffa848'],y:64,r:64};
    A.nebutalamp=[88,110,(S,X,G,room,K)=>{
      const{box}=K,f=K.f,fk=[0,.05,.1,.06,.02,.08][f],Oy=G-20,cx=X,cy=G-64,H1=.61;
      // the fan: a dark rim, a band of peonies and gold, the picture
      fill(S,X-43,G-106,X+43,G-26,(x,y)=>{const u=x-X,v=Oy-y,r=hyp(u,v),a=Math.atan2(u,v);if(abs(a)>H1||r<13||r>84)return null;const e=min(r-13,84-r,(H1-abs(a))*r);if(e<1.3)return GD[a<.1?3:1];if(e<2.6)return VR[1];
        if(r>72){const k=md(a*r/9.6+.5,1)-.5,q=hyp(k*9.6,r-78.2),z=Math.atan2(r-78.2,k*9.6);return r<73.4?GD[2]:q<1.3?'#ffffff':q<2.6+abs(sin(z*2.5))*1.7?(fl(a*r/9.6+.5)%2?LAN[1]:VR[3]):q<3.6+abs(sin(z*2.5))*1.7?INK:IN[2]}
        if(r<25)return md(a*15/PI,1)<.5?VR[2]:LAN[3];if(r<26.4)return GD[2];
        // behind the warrior: a red sun and rays of paper
        const d=hyp(u,(y-cy)*1)/46-fk,z=md(Math.atan2(y-cy,u)*9/PI+.5,2)<1;if(e<3.6)return INK;return z?(d<.5?'#fff6c8':d<.72?'#ffd870':'#ffb040'):d<.55?'#ff9a50':d<.8?'#ff6a38':'#e4401c'},1);
      const inside=(x,y)=>{const u=x-X,v=Oy-y,r=hyp(u,v);return r>27&&r<72&&(H1-abs(Math.atan2(u,v)))*r>3.4};
      // the warrior: his hair stands up like fire
      fill(S,X-26,cy-27,X+26,cy+14,(x,y)=>{if(!inside(x,y))return null;const u=x-X,v=y-cy+2,r=hyp(u,v*.96),a=Math.atan2(v,u),w=md(a*7/PI+sin(r*.35+f*PI/3)*.16,1),k=16.5+(1-abs(w-.5)*2)*(v<4?9.5:5);if(r>k||v>14)return null;return r>k-1.5?INK:w>.42&&w<.58?'#8ca0ff':w<.5?'#4a48cc':'#2c2690'});
      S.part(FACE.flatMap((row,j)=>[...row].flatMap((c,i)=>{if(c==='.')return[];const x=cx-13+i,y=cy-16+j,d=hyp(i-13,j-15)/15-fk*2,P=['#ff9a3c','#ffc862','#ffe898','#fffbe0'];if(!inside(x,y))return[];
        return[[x,y,c==='s'?P[d<.5?3:d<.92?2:1]:c==='o'?P[d<.8?1:0]:c==='h'?(d<1?'#3a38b0':'#262078'):c==='H'?'#7288ff':{k:'#2a0c2c',W:'#ffffff',r:d<.7?'#ff5030':'#e02c1c'}[c]]]})));
      // painted water under his chin
      fill(S,X-26,G-54,X+26,G-44,(x,y)=>{if(!inside(x,y))return null;for(const[a,b,r]of[[-12,-46,6],[2,-45.4,6.4],[15,-46,6]]){const d=hyp(x-X-a,y-G-b);if(d<r)return d>r-1.2?'#ffffff':hyp(x-X-a+r*.4,y-G-b)<r*.36?INK:md(d+f*.35,2.2)<.9?'#c8f2ff':'#4cb0ff'}return y>G-48?'#1f6ce0':null});
      fill(S,X-9,G-34,X+9,G-27,(x,y)=>{const u=x-X,w=6.4+(y-G+34)*.3;return abs(u)>w?null:y<G-32?GD[u<0?3:1]:VR[u<-2?2:u<4?1:0]},1);
      // the stand: red lacquer, a white rope, paper waves
      fill(S,X-24,G-28,X+24,G-1,(x,y)=>{const j=y-G+28,u=x-X,w=j<4?21:j<9?17-(j-4)*.4:j<23?15+(j-9)*.42:23;if(abs(u)>w)return null;const k=u<-w*.5?3:u<w*.3?2:u<w*.75?1:0;if(j<4)return j<1?GD[3]:j===3?GD[1]:VR[k];if(j<9)return GD[k];if(j>=23)return j===23?GD[3]:VR[max(0,k-(j>25?1:0))];
        const q=hyp(u,j-16);return q<4.4?(q<1.3?VR[1]:q>3.6?GD[1]:GD[u<0?3:2]):IN[md(u,10)===0?0:k]},1);
      for(const q of[-1,1]){tube(S,[[X,G-24],[X+q*9,G-21],[X+q*18,G-24]],3,WH);S.limb([X+q*18,G-23],[X+q*(18.6+(f>2?.6:0)),G-13],2.4,4.4,VR,1);dots(S,GD[2],[X+q*18-1,G-22],[X+q*18,G-22],[X+q*18+1,G-22])}
      for(const[a,r]of[[-29,6],[29,6],[-37,4],[37,4]])wave(S,X+a,G-6,r,f/6*4*(a<0?1:1),G,1);
      lamp(S,X-34,G-22,3.4,4,f%3!==1);lamp(S,X+34,G-22,3.4,4,f%3!==2);S.part([[X-34,G-28,GD[1]],[X+34,G-28,GD[1]]]);for(const q of[-1,1])S.part(Array.from({length:13},(_,i)=>[X+q*(22+i),G-29,GD[i%3?1:2]]),1);
      const s=[[-32,-90],[30,-96],[36,-70],[-36,-66],[20,-34],[-22,-36]][f];twinkle(S,X+s[0],G+s[1],1,LAN[2]);
    }];
  }

  // ================= the tower: a tanuki on the big drum, and everybody dances round it =================
  FR.yagura=8;PACE.yagura=3;TOY.yagura='drum';GLOW.yagura={c:'#ffc070',y:62,r:50};
  A.yagura=[116,110,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,TN=['#54342c','#8a5a3c','#c08c58','#ecc890'],HIDE=['#d0a878','#f0d8ac','#fff2d8','#ffffff'];
    // ropes of lanterns from the roof to the ground, behind
    // the legs and the cross beams
    for(const q of[-1,1]){S.limb([X+q*24,G-46],[X+q*36,G-1],5,5.4,WD,1);S.limb([X+q*9,G-46],[X+q*13,G-1],4,4.4,WD,1)}
    S.limb([X-33,G-6],[X+20,G-26],2.6,2.6,WD,1);S.limb([X+33,G-6],[X-20,G-26],2.6,2.6,WD,1);S.part(box(X-37,G-7,74,4,WD),1);
    // the ladder
    for(const q of[0,8])S.limb([X-4+q,G-1],[X-3+q*.8,G-46],2,2,GD,1);for(let j=0;j<5;j++)S.part(Array.from({length:6},(_,i)=>[X-2+i,G-5-j*5,GD[2]]),1);
    // red and white cloth round the first floor
    fill(S,X-32,G-45,X+32,G-22,(x,y)=>{const t=(y-G+45)/20,w=26+t*4.6,u=(x-X)/w;if(abs(u)>1)return null;const k=(u+1)*4.5,q=fl(k),j=k-q,low=G-28+sqrt(max(0,1-(2*j-1)**2))*3+R(sin(f/8*2*PI+q)*.5);if(y>low)return null;const c=q%2?VR:WH;return y>low-1.2?GD[2]:t<.12?c[1]:j<.25?c[3]:j<.7?c[2]:c[1]},1);
    // the deck and its rail
    S.part(box(X-37,G-49,74,5,VR),1);S.part(Array.from({length:74},(_,i)=>[X-37+i,G-49,GD[i<40?3:2]]));
    for(let i=0;i<5;i++)lamp(S,X-26+i*13,G-84,3,3.4,md(i-f*.5,4)<1.1);
    // back posts and the night behind the drummer is left open
    for(const q of[-1,1])S.limb([X+q*31,G-50],[X+q*31,G-90],3.6,3.6,WD,1);
    // the big drum on its side, on a stand
    const dx=X+13,dy=G-67,hit=f===2||f===6,rr=hit?1:0;
    for(const q of[-1,1])S.limb([dx+q*3,dy+10],[dx+q*10,G-51],3.4,3.4,VR,1);
    fill(S,dx-14,dy-14,dx+16,dy+14,(x,y)=>{const u=x-dx-3,v=y-dy,d=hyp(u,v);return d>12.6?null:VR[-u-v>6?2:u+v>6?0:1]},1);
    fill(S,dx-15-rr,dy-14-rr,dx+15,dy+14+rr,(x,y)=>{const u=x-dx+1,v=y-dy,d=hyp(u,v);if(d>12.4+rr*.6)return null;if(d>10.6)return md(Math.atan2(v,u)*10/PI,1)<.5?GD[3]:GD[1];if(d>9.6)return VR[0];
      // three commas chasing each other
      for(let i=0;i<3;i++){const a=i*2*PI/3+.4,p=u-cos(a)*3.5,q=v-sin(a)*3.5;if(hyp(p,q)<2.4)return VR[1];const g=hyp(u,v),b=md(Math.atan2(v,u)-a,2*PI);if(b<1.5&&abs(g-5.6+b*.2)<1.4-b*.7)return VR[1]}
      return hit&&d>7?'#ffffff':HIDE[-u-v>5?3:u+v>8?1:2]},1);
    // the tanuki: one stick up, one stick down
    const tx=X-15,ty=G-70+(hit?1:0),_=0;
    { const o=pxSheet(S.W,S.H);o.limb([tx-7,G-55],[tx-16,G-58],7,8,TN,1).limb([tx-15,G-58],[tx-20,G-63],7.6,4,['#3a2430','#54342c','#6c4838','#8a5a3c'],1);const p=[];o.g.forEach((r,y)=>r.forEach((c,x)=>c&&p.push([x,y,c])));S.part(p,1) }
    S.blob([[tx,G-57,9.4,8,IN]],1,(x,y)=>y>G-55&&y<G-52?WH[x<tx?3:1]:abs(x-tx-4+(y-G+64)*.5)<1.4&&y<G-55?VR[2]:null);
    const arm=(sy,hx,hy,ex,ey)=>{S.limb([tx+(sy>G-59?4:11),sy],[hx,hy],4.4,3.8,TN,1);S.limb([hx-1,hy+.6],[ex,ey],2,2.2,HIDE,1);S.blob([[hx,hy,2.4,2.3,TN]],1)};
    const raise=()=>{const[ax,ay,sx,sy]=[[14,-10,19,-20],[13,-12,12,-23],[13,-1,20,2],[14,-6,21,-12]][f%4];S.limb([tx+6,G-58],[tx+12,ty+4],4.2,4,TN,1);S.limb([tx+12,ty+4],[tx+ax,ty+ay],4,3.6,TN,1);S.limb([tx+ax,ty+ay],[tx+sx,ty+sy],2,2.4,HIDE,1);S.blob([[tx+ax,ty+ay,2.4,2.3,TN]],1)};
    for(const q of[-1,1])S.blob([[tx+q*7,ty-7,3,3.2,TN]],1).part([[tx+q*7,ty-7,'#3a2430'],[tx+q*7,ty-6,'#3a2430']]);
    S.blob([[tx,ty,10,8.2,TN]],1,(x,y)=>{const u=x-tx-1,v=y-ty;return hyp(abs(u)-4.6,(v-1)*1.1)<3?'#4a2c34':hyp(u/4.4,(v-4.4)/3)<1?HIDE[2]:null});
    fill(S,tx-11,ty-8,tx+11,ty-3,(x,y)=>{const u=x-tx,v=y-ty+5.4+u*u*.014;return abs(v)>1.6||abs(u)>10?null:md(u-v,6)<2?VR[2]:WH[v<0?3:1]},1);S.limb([tx-9,ty-4],[tx-15,ty-6+(f%4<2?1:0)],3,2.4,WH,1);
    dots(S,'#ffffff',...(hit?[]:[[tx-4,ty],[tx+6,ty]]));dots(S,hit?'#ffffff':'#1a0c1c',...(hit?[[tx-5,ty+1],[tx-4,ty],[tx-3,ty+1],[tx+5,ty+1],[tx+6,ty],[tx+7,ty+1]]:[[tx-3,ty],[tx-3,ty+1],[tx-4,ty+1],[tx+7,ty],[tx+7,ty+1],[tx+6,ty+1]]));
    dots(S,INK,[tx,ty+2],[tx+1,ty+2],[tx+2,ty+2],[tx+1,ty+3]);dots(S,'#e0506c',...(hit?[[tx,ty+5],[tx+1,ty+5],[tx+2,ty+5],[tx+1,ty+6]]:[[tx,ty+5],[tx+1,ty+5]]));
    arm(G-58,tx+9,G-61+(hit?-1:0),tx+17,G-65+(hit?2:0));
    raise();
    // the sound flies off the drum
    if(hit||f===3||f===7){const r=hit?15:18,o=[];for(let i=0;i<9;i++){const a=-1.15+i*.3;if(i%3===1&&!hit)continue;o.push([dx+cos(a)*r,dy+sin(a)*r,'#fff2b4']);o.push([dx+cos(a)*(r+1),dy+sin(a)*(r+1),LAN[2]])}air(S,o.filter(p=>p[0]<X+36&&p[1]>G-90),1)}
    // the rail in front
    for(let i=0;i<7;i++)S.part([0,1,2,3,4,5,6].flatMap(j=>[[X-36+i*12,G-56+j,VR[2]],[X-35+i*12,G-56+j,VR[0]]]),1);S.part(box(X-39,G-58,78,3,VR),1);for(const q of[-1,0,1])S.blob([[X+q*37.5,G-59,2.3,2.3,GD]],1);
    // the roof
    fill(S,X-46,G-108,X+46,G-86,(x,y)=>{const u=abs(x-X),v=y-G+108,top=v<3?null:0,w=v<4?8:8+pow((v-4)/13,1.35)*36,c=u>w-2?1:0;if(v<3)return u<9-abs(v-1.5)?GD[x<X?3:1]:null;const low=17+(u>34?-(u-34)*.22:0);if(u>w||v>low+3)return null;if(v>low)return v>low+1.6?GD[1]:GD[x<X+8?3:2];return md((x-X)/(w/44)/6+.5,1)<.24?IN[0]:x<X-w*.35?IN[3]:x<X+w*.4?IN[2]:IN[1]},1);
    for(const q of[-1,1])S.blob([[X+q*43,G-92,2.2,2.2,GD]],1);
    // the lanterns: a row at the roof, and one string down each side
    for(const q of[-1,1]){const at=t=>[X+q*(42+sin(t*PI)*3+t*7),G-88+t*76];S.part(Array.from({length:70},(_,i)=>{const[x,y]=at(i/70);return[x,y,i%4<2?WH[1]:WH[0]]}),1);for(let i=0;i<4;i++){const[x,y]=at(.14+i*.25);lamp(S,x,y+5,3.4,4,md(i+(q>0?2:0)-f*.5,4)<1.1)}}
  }];

  // ================= the wall of masks: who do you want to be tonight? One of them is not only a mask =================
  FR.maskshelf=6;PACE.maskshelf=5;TOY.maskshelf='pop';
  A.maskshelf=[88,88,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,top=G-84;
    // bamboo lattice in a red frame with a little roof
    fill(S,X-37,top+8,X+37,G-3,(x,y)=>{const u=x-X,v=y-top;if(abs(u)>34.5||v>79||v<9)return u<0?VR[abs(u)>36?3:2]:VR[abs(u)>36?0:1];const a=md(u+2,8),b=md(v+1,8);return b<2?(b?WD[1]:WD[3]):a<2?(a?WD[0]:WD[2]):'#1c1c58'},1);
    fill(S,X-41,top+2,X+41,top+11,(x,y)=>{const u=x-X,v=y-top-2,w=36+v*.55;if(abs(u)>w||v>8)return null;return v<1?GD[3]:v>6.6?GD[u<10?2:1]:md(u,5)===0?IN[0]:IN[u<-14?3:u<18?2:1]},1);
    const at=(i,j)=>[X-23+i*23,top+24+j*22],B=(x,y,rx,ry,c,p)=>S.blob([[x,y,rx,ry,c]],1,p),D=(x,y,c,...p)=>dots(S,c,...p.map(([a,b])=>[x+a,y+b])),both=p=>[...p,...p.map(([a,b])=>[-a,b])];
    // each hangs from a cord, and moves a little when somebody goes by
    const hang=(i,j)=>{const[x,y]=at(i,j),s=md(i*2+j*3-f,6)===0?1:0;S.part([[x,y-10,VR[2]],[x,y-9,VR[1]],[x-1,y-11,GD[3]],[x,y-11,GD[1]]]);return[x+s*0,y+s]};
    let x,y;
    // fox
    [x,y]=hang(0,0);for(const q of[-1,1])poly(S,[[x+q*9,y-9],[x+q*8.6,y+1],[x+q*1.4,y-4]],(a,b)=>abs(a-x-q*7)<1.5&&b>y-6?VR[2]:WH[q<0?3:1],1);fill(S,x-9,y-6,x+9,y+9,(a,b)=>{const u=abs(a-x),v=b-y,w=v<1?8.6-max(0,-v-3)*1.6:8.6-(v-1)*.86;return u>w||v<-6?null:WH[a-x+v*.5<-4?3:a-x+v*.5<5?2:1]},1);
    D(x,y,INK,...both([[3,0],[4,-1],[5,-1]]),[0,6],[-1,6],[1,6]);D(x,y,VR[2],...both([[6,-2],[2,1],[6,3],[5,4]]),[0,-4],[0,-3],[-1,-5],[1,-5]);D(x,y,GD[2],[0,-1]);
    // red demon
    [x,y]=hang(1,0);for(const q of[-1,1])poly(S,[[x+q*3,y-5],[x+q*7,y-6],[x+q*6.4,y-11]],()=>GD[q<0?3:2],1);B(x,y,8.6,8,VR);D(x,y,'#ffffff',...both([[3,-1],[4,-1],[3,5],[3,4]]));D(x,y,INK,...both([[2,-3],[3,-3],[4,-4],[5,-4],[3,0],[2,3],[1,3],[4,3]]),[0,3]);D(x,y,VR[0],...both([[2,1],[6,2]]),[0,-5],[0,-6]);D(x,y,'#ffffff',[-1,4],[0,4],[1,4]);D(x,y,VR[3],[-1,1],[0,1]);
    // the funny man who blows the fire: his mouth is always on one side
    [x,y]=hang(2,0);const SK=['#c07850','#ecb488','#ffdcb4','#fff0d8'];B(x,y,7.8,8.4,SK);fill(S,x-9,y-10,x+9,y-3,(a,b)=>{const u=a-x,v=b-y;return hyp(u/8.4,(v+2)/7.4)>1?null:md(u,4)===0&&md(v,3)===0?'#ffffff':SEA[u<0?2:1]},1);D(x,y,INK,[-4,-1],[-3,-1],[3,-1],[4,-1],[-3,0],[4,0]);S.blob([[x+4,y+4,2.8,2.4,SK]],1);D(x,y,VR[1],[5,4],[6,4],[5,5]);D(x,y,'#ff9a90',[-5,2],[-4,2],[-5,3]);D(x,y,INK,[-5,-3],[-4,-3],[3,-3],[4,-3]);
    // the round lady
    [x,y]=hang(0,1);B(x,y-1.4,9,8.6,['#160c28','#2a1a48','#44306c','#6c54a0']);B(x,y+1.4,7.4,6.8,WH);D(x,y,INK,...both([[5,0],[4,-1],[3,-1],[2,0]]));D(x,y,'#7c6a94',...both([[3,-4],[2,-4]]));D(x,y,'#ff9a90',...both([[5,2],[4,2],[5,3],[4,3]]));D(x,y,VR[1],[-1,4],[0,4],[1,4],[0,5]);D(x,y,WH[1],[0,2]);
    // the wishing doll, red, with gold brows
    [x,y]=hang(1,1);B(x,y,9,8.6,VR);B(x,y+.6,6.8,5.4,SK);D(x,y,'#ffffff',...both([[3,-1],[4,-1],[3,0],[4,0],[2,0]]));D(x,y,INK,...both([[3,0],[5,-3],[4,-3],[3,-3],[2,-2],[2,3],[3,3],[4,2],[5,3]]),[0,4],[-1,4],[1,4]);D(x,y,GD[2],...both([[6,5],[5,6],[2,-7],[3,-7]]),[0,7],[0,-7]);
    // the long nose
    [x,y]=hang(2,1);B(x,y,8.4,8.4,['#6c1024','#a81c28','#d83a30','#ff8a68']);S.limb([x-1,y+1],[x-9,y+3],4.4,3.4,VR,1);D(x,y,'#ffffff',[-4,-2],[3,-2],[4,-2]);D(x,y,INK,[-3,-2],[3,-1],[-5,-3],[2,-3]);D(x,y,'#ffffff',[-5,-4],[-4,-5],[-3,-5],[-2,-4],[2,-4],[3,-5],[4,-5],[5,-4],[6,-4],[1,5],[2,6],[0,6],[3,5],[4,5],[-1,6],[1,7],[0,7],[2,7]);dots(S,INK,[x,y-10],[x+1,y-10],[x,y-9],[x+1,y-9]);
    // the cat, and it winks
    [x,y]=hang(0,2);for(const q of[-1,1])poly(S,[[x+q*8.4,y-9],[x+q*8.6,y],[x+q*2,y-5]],(a,b)=>abs(a-x-q*6.6)<1.4&&b>y-6?'#ff9aa0':q>0?LAN[1]:WH[3],1);B(x,y,8.6,7.6,WH,(a,b)=>a>x+2&&b<y-2?LAN[a>x+5?1:2]:null);const wk=f===3||f===4;D(x,y,INK,[-4,-1],[-4,0],[-4,1],...(wk?[[3,0],[4,1],[5,0]]:[[4,-1],[4,0],[4,1]]));D(x,y,GD[2],[-5,0],[-3,0],...(wk?[]:[[3,0],[5,0]]));D(x,y,'#ff7a8c',[0,2],[-1,2]);D(x,y,'#8a4a60',[-3,3],[-2,4],[-1,4],[0,3],[1,4],[2,4],[3,3]);D(x,y,VR[2],...both([[7,2],[6,3],[7,4]]));
    // blue demon, a little sad
    [x,y]=hang(1,2);poly(S,[[x-3,y-6],[x+3,y-6],[x,y-11]],a=>GD[a<x?3:2],1);B(x,y,8.6,8,SEA);D(x,y,'#ffffff',...both([[3,0],[4,0]]),[-3,5],[3,5]);D(x,y,INK,...both([[5,-1],[4,-2],[3,-3],[2,-3],[3,1]]),[-2,4],[-1,3],[0,3],[1,3],[2,4]);D(x,y,SEA[0],...both([[6,3],[2,1]]));D(x,y,GD[2],[0,-3]);
    // rabbit
    [x,y]=hang(2,2);for(const q of[-1,1]){const o=q>0&&f%6<2?1:0;S.limb([x+q*3,y-3],[x+q*(4.4+o),y-9.4],4.6,3.6,WH,1);S.limb([x+q*3.4,y-4],[x+q*(4.2+o),y-8.6],1.6,1.6,['#e88cac','#ffb0c8','#ffb0c8','#ffd0dc'])}B(x,y+1.6,8.2,6.8,WH);D(x,y,VR[1],...both([[3,0],[3,1],[4,0]]));D(x,y,'#ff8aa8',[0,3],...both([[5,3],[6,3]]));D(x,y,'#8a5a7c',[-1,5],[1,5],[0,4]);D(x,y,SEA[2],[0,-2],[-1,-1],[1,-1]);
    lamp(S,X-39,G-62,3,3.6,f<3);lamp(S,X+39,G-62,3,3.6,f>2);for(const q of[-1,1])S.part([1,2,3,4,5,6,7].map(j=>[X+q*39,G-75+j,WH[1]]));
  }];

  // ================= fireworks under the ceiling: one goes up when the last one falls =================
  FR.hangingfireworks=8;PACE.hangingfireworks=3;TOY.hangingfireworks='boom';GLOW.hangingfireworks={c:['#ffb060','#ff9a80'],y:28,r:50};
  A.hangingfireworks=[110,52,(S,X,G,room,{f})=>{
    // a white rope on gold hooks, small lanterns on it, paper that flutters
    const rope=t=>[X-49+98*t,G+1+5*(1-pow(2*md(t*2,1)-1,2))];
    S.part(Array.from({length:197},(_,i)=>{const[x,y]=rope(i/197);return[x,y,i%6<4?'#ffffff':GD[1]]}));S.part(Array.from({length:197},(_,i)=>{const[x,y]=rope(i/197);return[x,y+1,i%6<4?WH[0]:GD[0]]}));
    for(const u of[-49,0,49])S.part([[-1,0,3],[0,0,2],[1,0,1],[-1,1,2],[0,1,2],[1,1,1],[0,2,1]].map(([a,b,c])=>[X+u+a,G+b,GD[c]]),1);
    const C=[[['#ffffff','#fff0a8','#ffc640','#ff8a26','#b8481c'],['#ffffff','#ffb48a','#ff5c36','#d62a1c','#8a1220']],[['#ffffff','#d4f4ff','#6cc8ff','#3f7ce8','#24358c'],['#ffffff','#fff0a8','#ffc640','#cc8826','#80481a']],[['#ffffff','#ffd4e4','#ff7aa8','#d83a80','#7c1a58'],['#ffffff','#e8d4ff','#b08cff','#7050d8','#3a2890']]];
    // p: 0 a spark climbs, 1 it opens, 2-3 a flower of fire, 4-5 it falls as rain, 6 the last sparks, 7 dark
    [[0,27,17,0,14],[-34,24,12.6,5,12],[34,25,12.6,2,12]].forEach(([u,v,r0,o,n],i)=>{const p=md(f-o,8),x=X+u,y=G+v,[a1,a2]=C[i],q=[];
      if(p===7){for(let j=0;j<9;j++)q.push([x+sin(j*.9)*.8,y+18-j*1.0,a1[min(4,1+fl(j/2.2))]].map((k,z)=>z===1?y+20-(8-j)*1.2:k));air(S,q.filter(k=>k[1]<G+49),1);return}
      if(p===6)return void air(S,Array.from({length:7},(_,j)=>[x+(rnd(j,i,55)-.5)*r0*2,y+rnd(j,i,56)*r0*1.1,a1[3]]).filter(k=>k[1]<G+49),1);
      const r=r0*[.42,.8,1,1.04,1.05,1.04][p],sag=[0,.3,1,2.6,5,7.6][p],in0=[0,.12,.38,.6,.74,.86][p];
      for(const[m,c,k]of[[1,a1,0],[.62,a2,.5]])for(let j=0;j<n;j++){const a=(j+k)*2*PI/n;for(let s=in0;s<=1;s+=.8/r){const d=s*r*m,e=(s-in0)/(1-in0);if(p>2&&md(fl(s*r)+j,3)===0)continue;const X1=x+cos(a)*d,Y1=y+sin(a)*d*.96+sag*s*s*m;if(Y1>G+48||Y1<G+3)continue;q.push([X1,Y1,c[p<2?(e>.75?1:e>.35?2:3):p<4?(e>.88?0:e>.6?p-1:p===3?2:3):(e>.85?1:e>.5?2:3)]])}
        if(p>0&&p<4){const X1=x+cos(a)*r*m,Y1=y+sin(a)*r*m*.96+sag*m;for(const[g,h]of m===1?[[0,0],[1,0],[0,1]]:[[0,0]])if(Y1+h<G+48&&Y1>G+3)q.push([X1+g,Y1+h,g+h?c[1]:'#ffffff'])}}
      if(p<3)for(let g=-2;g<=2;g++)for(let h=-2;h<=2;h++)if(hyp(g,h)<[2.6,2.1,1.2][p])q.push([x+g,y+h,hyp(g,h)<1.3?'#ffffff':'#fff2b4']);
      const qq=q.map(([a,b,c])=>[R(a),R(b),c]);if(p>3)air(S,qq,1);else S.part(qq)});
    [-38,-24.5,-11,11,24.5,38].forEach((u,i)=>{const[x,y]=rope((u+49)/98);lamp(S,x,y+4,2.3,2.8,md(i-f,3)!==0)});
  }];

  // ================= shaved ice in all the colours: eat it before it falls =================
  FR.rainbowice=6;PACE.rainbowice=5;TOY.rainbowice='sparkle';
  A.rainbowice=[36,36,(S,X,G,room,{f})=>{
    // the little flag every ice shop has
    S.part(Array.from({length:32},(_,i)=>[X+12,G-31+i,i%2?WD[3]:WD[2]]),1);
    {const o=[],I=['.k.k...','..kk..k','...k.k.','kk.kk..','.k.k.k.','k..k..k','..kk...'];for(let i=0;i<9;i++)for(let j=0;j<11;j++){const w=i>7?R(sin(f/6*2*PI)*.8):0;o.push([X+13-i-1,G-32+j+w,j===0?SEA[2]:j>8?(md(i+f,4)<2?SEA[2]:SEA[1]):i>0&&i<8&&j>0&&j<8&&I[j-1][7-i]==='k'?VR[1]:i>7?WH[1]:'#ffffff'])}S.part(o,1)}
    // the glass and its foot
    S.blob([[X-3,G-1.6,8,2.2,SEA]],1);fill(S,X-5,G-7,X-1,G-2,(x,y)=>['#ffffff',SEA[3],SEA[2],SEA[2],SEA[1]][x-X+5],1);
    // a mountain of ice; syrup runs down it in bands
    fill(S,X-14,G-29,X+8,G-12,(x,y)=>{const u=x-X+3,v=y-G+29,w=1.6+pow(v/16,.72)*9.6+(rnd(x>X-3?1:0,y,61)>.6?.6:0);if(abs(u)>w)return null;const k=u/w*.5+.5+sin(v*.55)*.05,n=rnd(x,y,62),B=[['#ff5c6c','#ffa0a4'],['#ff9a30','#ffd08c'],['#ffd83c','#fff0a0'],['#5cd07c','#b4f0b8'],['#46a4f2','#a8dcff'],['#9a6cf0','#d0b4ff']][max(0,min(5,fl(k*6)))];
      const run=v>12+sin(u*1.3)*2.4;if(v<1.4)return'#ffffff';return run?(n>.6?'#ffffff':u<4?'#e4f4ff':'#b8d8f8'):n>.86?'#ffffff':n>.5&&u<3?B[1]:B[0]},1);
    // the bowl, cut glass with a gold line
    fill(S,X-15,G-15,X+9,G-6,(x,y)=>{const u=x-X+3,v=y-G+15,w=11.4-pow(v/8,2.2)*7;if(abs(u)>w||v>8)return null;return v<1?'#ffffff':v===2?GD[u<0?3:2]:md(u+v,5)===0||md(u-v,5)===0?'#dcf6ff':u<-4?SEA[3]:u<5?'#7cc8fa':SEA[2]},1);
    // a spoon in it, and two little rice balls on top of the ice
    S.limb([X-9,G-17],[X-13,G-25],1.8,1.8,WH,1);S.blob([[X-13.6,G-26.4,2,2,GD]],1);
    S.blob([[X+.6,G-25.4,2.3,2.2,['#e07c98','#ffb0c4','#ffd4dc','#ffffff']]],1);S.blob([[X-2.4,G-29,2.7,2.6,VR]],1);dots(S,'#ffffff',[X-3,G-30]);
    // one drop runs down and falls
    const d=[-14,-12,-10,-7,-3,99][f];if(d<9)dots(S,f%2?'#ff9aa8':'#ff5c6c',[X-14,G+d],[X-14,G+d-1]);
    twinkle(S,...[[X-10,G-20],[X+2,G-22],[X-5,G-11]][f>>1],f%2,'#ffffff');
  }];

  // the air: small lanterns let go into the night, and sparks from the fire
  {
    const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k]));
    const L={g:'#a8602a',w:'#fff2b4',y:'#ffc04a',o:'#ff8a26',r:'#e0481c'};
    HOME_MORE.airs.matsuri={way:'rise',n:18,t:300,a:.95,blink:1,pics:[pic(['.ww.','wwyy','wyyo','wyyo','.oo.','.rg.'],L),pic(['o'],L),pic(['.y.','ywy','.y.'],L),pic(['.w.','wyo','wyo','.g.'],L),pic(['y'],L),pic(['yo'],L)]};
  }
}
