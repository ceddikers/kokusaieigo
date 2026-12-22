'use strict';
// pets (see js/pets.js), the ten worlds: babyyeti, parrot, fawn, tinytrain, sunlion
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round,F=Math.floor;
  const{INK,BLUSH,MOUTH,fill,ell,oval,px,eye,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx,twinkle}=K.more;
  const any=l=>(X,Y)=>l.some(([x,y,r])=>Math.hypot(X-x,Y-y)<=r);

  // ---------- babyyeti: a snowball with a face, two stubby horns and a snow cone it will not share ----------
  const YF=['#8aa6d8','#bcd4f4','#e8f4ff','#ffffff'],YS=['#3f78c4','#5ca4e6','#84c8f8','#b4e6ff'],YH=['#8a5226','#d8913e','#ffcf70'];
  const babyyeti=({lift=0,sq=0,st='open',arm=0,bite=0,chew=0,look=0,legs=0,fx})=>{
    const g=K.blank(),o=-lift,cx=12.6,cy=13.6+o+sq*.7,rx=8.4+sq*.6,ry=8.6-sq*.6;
    // feet: big, blue and flat
    for(const[x,d]of[[7,legs],[14,-legs]]){for(let i=0;i<5;i++)px(g,[[x+i+d,H-1+o]],YS[i<3?1:0]);for(let i=0;i<4;i++)px(g,[[x+i+d,H-2+o]],YS[2]);px(g,[[x+d,H-1+o],[x+2+d,H-1+o]],YS[3])}
    // horns
    for(const s of[-1,1]){const x=R(cx-.5+s*5.6),y=R(cy-7.4);px(g,[[x,y+2],[x-s,y+2],[x,y+1],[x-s,y+1],[x+s,y+1]],YH[0]);px(g,[[x,y],[x+s,y],[x+s,y-1]],YH[1]);px(g,[[x+s,y-2],[x+2*s,y-1]],YH[2])}
    // the shaggy ball: tufts all round, longer at the bottom
    fill(g,(X,Y)=>{const dx=(X-cx)/rx,dy=(Y-cy)/ry,a=Math.atan2(dy,dx),f=.96+.1*Math.abs(S(a*6+.6));return Math.hypot(dx,dy)<=f},cx,cy,rx,ry,YF);
    for(const[x,y]of[[5,17],[8,20],[12,20],[16,20],[19,17],[6,9]])px(g,[[x,y+o],[x+1,y+1+o]],YF[1]);
    // a tuft of hair
    px(g,[[12,R(cy-9)],[13,R(cy-10)],[14,R(cy-9)],[13,R(cy-9)],[11,R(cy-10)]],YF[3]);
    // the bare blue face
    fill(g,(X,Y)=>ell(cx-2.6+look,cy-1.6,3.6,3.5)(X,Y)||ell(cx+3+look,cy-1.6,3.6,3.5)(X,Y)||ell(cx+.4+look,cy+.6,4.8,3)(X,Y),cx+look,cy-1,7,5,YS);
    const ey=R(cy-3.6),L=R(cx-4.2)+look,Q=R(cx+2.6)+look,m=R(cx-.6)+look;eye(g,L,ey,st,4,'#3a78d8');eye(g,Q,ey,st,4,'#3a78d8');px(g,[[L-1,ey+4],[L,ey+4],[Q+1,ey+4],[Q+2,ey+4]],'#ff9ac0');
    px(g,[[m,ey+3],[m+1,ey+3]],'#3a5ea8');
    if(bite){px(g,[[m,ey+5],[m+1,ey+5],[m,ey+6],[m+1,ey+6]],'#7a2a50');K.dot(g,m,ey+5,'#ffffff')}
    else if(st==='happy'){px(g,[[m-1,ey+4],[m+2,ey+4]],'#7a2a50');px(g,[[m-1,ey+5],[m,ey+5],[m+1,ey+5],[m+2,ey+5]],'#7a2a50');px(g,[[m,ey+6],[m+1,ey+6]],'#ff8aae');K.dot(g,m-1,ey+5,'#ffffff');K.dot(g,m+2,ey+5,'#ffffff')}
    else if(chew)px(g,[[m,ey+5],[m+1,ey+5]],'#3a5ea8');
    else{px(g,[[m-1,ey+4],[m,ey+5],[m+1,ey+5],[m+2,ey+4]],'#3a5ea8');K.dot(g,m-1,ey+5,'#ffffff')}
    // near arm resting, then the other holding the snow cone
    const ay=cy+3.4;oval(g,5.4,ay+(st==='happy'?-3.4:.4),2.2,2.9,YF);px(g,[[5,R(ay+(st==='happy'?-6:2))],[4,R(ay+(st==='happy'?-6:2))]],YS[1]);
    const hx=22-(bite?4:0),hy=R(cy+2.8-arm*3-(bite?1:0));
    // cone: a round of red, yellow and blue ice in a striped paper cup that comes to a point
    for(let y=hy-6;y<hy;y++)for(let x=hx-3;x<=hx+3;x++){const e=Math.hypot((x-hx)/3.5,(y-hy+2)/3.8);if(e>1)continue;const v=x-hx+(y-hy)*.35;K.dot(g,x,y,v<-2?(x-hx<-1&&y<hy-2?'#ffb0c0':'#ff5f7f'):v<.4?(y<hy-3?'#fff2a8':'#ffd23a'):y<hy-3?'#8ae0ff':'#3aa8f0')}
    px(g,[[hx-1,hy-5],[hx+1,hy-5]],'#ffffff');
    for(let j=0;j<6;j++){const w=j<1?3:j<3?2:j<5?1:0;for(let i=-w;i<=w;i++)K.dot(g,hx+i,hy+j,(i+8)%2?'#ffffff':'#f0506f')}
    oval(g,hx-2.4,hy+1.8,2.3,2,YF);px(g,[[hx-1,hy+1],[hx-1,hy+2]],YS[1]);
    if(fx)fx(g);return K.outline(g)};
  const flakes=(g,k,l)=>l.forEach(([x,p])=>{const t=(k+p)%40;if(t<30)px(g,[[x+R(S(t*.35)),R(t*.7)]],'#ffffff')});
  PETS.babyyeti={draw(m,k){let g;
    if(m==='hop')return babyyeti({lift:hopLift(k),sq:hopSquash(k),legs:k<6?1:-1,arm:k>=3&&k<9?1:0});
    if(m==='cheer'){const air=cheerAir(k);return babyyeti({lift:R(cheerLift(k)*.45),sq:cheerSquash(k),st:air?'happy':'open',arm:air?1.6:0,legs:air&&(k>>1)%2?1:0,fx:g=>cheerFx(g,k,0,4)})}
    k%=80;g=babyyeti({sq:S(2*PI*k/40)*.3,look:k>=8&&k<24?1:k>=62&&k<72?-1:0,bite:k>=30&&k<38,chew:k>=38&&k<54&&(k>>2)%2,st:k===6||k===7||k===60||k===61?'shut':k>=40&&k<54?'happy':'open'});flakes(g,k,[[1,0],[26,17]]);return g}};

  // ---------- parrot: every colour it could find, big headphones, and a beat it cannot sit still to ----------
  const PR=['#a81c34','#e63a3c','#ff6e52','#ffb08a'],PY=['#d8901a','#ffc62e','#ffe676'],PG=['#1f8a4a','#3cc464','#96ec7c'],PB=['#1f52b8','#3a86f0','#7cc4ff'],BK=['#3a3044','#5c4e68','#8c7c98'];
  const parrot=({lift=0,sq=0,st='open',bob=0,lean=0,wing=0,crest=0,tail=0,sing=0,step=0,fx})=>{
    const g=K.blank(),o=-lift,by=15.6+o+sq*.5,hx=14.6+lean,hy=8.8+o+bob+sq*.5;
    // long tail feathers: red, yellow, green, blue
    [[PR[1],0],[PY[1],1],[PG[1],2],[PB[1],3]].forEach(([c,i])=>{for(let j=0;j<7-i*.6;j++){const x=9-j+i*1.1,y=18+j*.62+i*.95-tail*j*.16+o;if(y<H-.4+o)px(g,[[F(x),R(y)],[F(x)+1,R(y)]],j>4?K.more.mix?K.more.mix(c,'#ffffff',.3):c:c)}});
    // feet
    px(g,[[12,H-2+o],[12-step,H-1+o],[13-step,H-1+o],[11-step,H-1+o],[17,H-2+o],[17+step,H-1+o],[18+step,H-1+o],[16+step,H-1+o]],'#8a7a92');
    // body: red breast into yellow
    oval(g,14.4,by,5.6,6.2-sq*.3,PR);fill(g,ell(16.4,by+2,3.2,4),16.4,by+2,3.4,4,['#e08a20','#ffc23a','#ffe06a','#fff4b0']);
    // wing in bands: red, yellow, green, blue. Raised when it dances
    const wx=10.8,wy=by-.6;
    if(wing<=.2){for(let y=F(wy-4);y<=wy+6;y++)for(let x=6;x<16;x++){const X=x+.5-wx,Y=y+.5-wy;if(!((X/3.6)**2+((Y-.6)/5.4)**2<=1))continue;const v=Y+X*-.35;K.dot(g,x,y,v<-2.4?PR[2]:v<-.6?PY[X<0?2:1]:v<1.8?PG[X<0?2:1]:PB[v>3.6?1:X<0?2:1]);if(v>-.6&&(x+y)%3===0)K.dot(g,x,y,v<1.8?PG[0]:PB[0])}}
    const lift2=(s,x0)=>{for(let i=0;i<=8;i++){const u=i/8,X=x0+s*i*.95,t=wy-1-wing*6.5*S(u*1.4)-u*1.2,l=6.4-u*2.6;for(let j=0;j<l;j++){const v=j/l+u*.25;K.dot(g,X,t+j,v<.24?PR[2]:v<.5?PY[1]:v<.78?PG[1]:PB[1])}K.dot(g,X,t+l,(i%2)?PB[2]:null)}};
    if(wing>.2){lift2(-1,10);lift2(1,18)}
    // head: white cheek, crest, hooked beak
    [[-3,-6.6,PB[1]],[-1.4,-7.4,PG[1]],[.4,-7.8,PY[1]],[-3.4,-7.6-crest,PB[2]],[-1.6,-8.6-crest,PG[2]],[.6,-9-crest,PY[2]],[-2,-6,PR[1]],[0,-6,PR[1]]].forEach(([x,y,c])=>px(g,[[R(hx-.5+x),Math.max(0,R(hy+y+1.6))],[R(hx+.5+x),Math.max(0,R(hy+y+1.6))]],c));
    oval(g,hx,hy,6.4,5.6,PR);fill(g,ell(hx+2.4,hy+.6,3.6,3.3),hx+2,hy,4,4,['#e8d0c8','#fff0e6','#ffffff','#ffffff']);
    const bx=R(hx+4.4),bz=R(hy-1);
    for(const[y,a,b]of[[0,0,3],[1,0,4],[2,0,5],[3,1,5]])for(let x=a;x<=b;x++)K.dot(g,bx+x,bz+y,y===0?BK[2]:x<b-1?BK[1]:BK[0]);px(g,[[bx+4,bz+4],[bx+5,bz+4]],BK[0]);px(g,[[bx+1,bz]],'#c8bcd0');
    if(sing){px(g,[[bx,bz+4],[bx+1,bz+4],[bx+2,bz+4]],'#ff7f9c');px(g,[[bx,bz+5],[bx+1,bz+5],[bx+2,bz+5]],BK[0])}else px(g,[[bx,bz+4],[bx+1,bz+4]],BK[0]);
    eye(g,R(hx+1),R(hy-2),st,4,'#c8781a');px(g,[[R(hx+1),R(hy+2.4)],[R(hx),R(hy+2.4)]],BLUSH);
    // headphones: a band over the head and a big cup
    for(let i=0;i<=16;i++){const a=PI+PI*i/16*.94;px(g,[[R(hx-.8+C(a)*5.4),R(hy+.2+S(a)*6.3)]],i<9?'#ffffff':'#c8d0e8')}
    oval(g,hx-3,hy+.4,2.7,3.2,['#6a2ab0','#a04af0','#c88aff','#f0d8ff']);oval(g,hx-3,hy+.4,1.3,1.7,['#2c1c50','#46307c','#5a4094','#8a70c4']);
    if(fx)fx(g);return K.outline(g)};
  const NT=['.nn','.n.n','.n..','nn..','nn..'].map(r=>r.padEnd(4,'.')),notes=(g,k,n,l)=>l.forEach(([x,y,p,c])=>{const t=(k+p)%n;if(t<n*.62)K.put(g,t%8<4?NT:NT.map(r=>r),{n:c},x+R(S(t*.5)),R(y-t*.28))});
  PETS.parrot={draw(m,k){let g;
    if(m==='hop')return parrot({lift:hopLift(k),sq:hopSquash(k),wing:k>1&&k<11?.35+.35*S(PI*k/6):0,tail:k>3&&k<9?1:0,crest:k>3&&k<9?0:1,sing:1});
    if(m==='cheer'){const air=cheerAir(k);g=parrot({lift:R(cheerLift(k)*.3),sq:cheerSquash(k),st:air?'happy':'open',wing:air?(k>>1)%2?.9:.45:0,tail:(k>>1)%2,sing:air,fx:g=>cheerFx(g,k,0,1)});return g}
    k%=48;const b=k%12;g=parrot({bob:b<3?1:b>=6&&b<9?.6:0,sq:b<3?.7:b>=6&&b<8?.3:-.1,lean:k<24?(b<6?0:1):(b<6?1:0),crest:b>=3&&b<6?1:0,tail:b<6?0:1,step:k%24>=12&&b<6?1:0,sing:k>=24&&k<44&&b<8?1:0,st:k===20||k===21?'shut':k>=24&&k<44?'happy':'open'});
    notes(g,k,24,[[1,10,0,'#ffe676'],[24,8,12,'#7ce8ff']]);return g}};

  // ---------- fawn: long legs it has only just learned to use, white spots and a wreath of flowers ----------
  const DF=['#9a5228','#cf7f3e','#f0ab64','#ffd496'],DC=['#e0c0a0','#fbe6cc','#fff6e8','#ffffff'];
  const fawn=({lift=0,sq=0,st='open',legs=0,ear=0,tail=0,look=0,nod=0,petal=0,fx})=>{
    const g=K.blank(),o=-lift,by=16+o+sq*.5,hx=18+look,hy=9.6+o+nod+sq*.4;
    // legs, thin with dark hooves; the far pair in shade
    for(const[x,d,c]of[[4,-legs,2],[11,legs,2],[7,legs,1],[14,-legs,1]])for(let y=17;y<H;y++){const q=y>19?d:0;px(g,[[x+q,y+o],[x+1+q,y+o]],y>21?(c<2?'#6a4034':'#46291f'):DF[c>1?0:1]);if(c<2&&y<=21)K.dot(g,x+q,y+o,DF[2])}
    // tail: a white puff that flicks up
    oval(g,2.8,by-2-tail*1.4,1.8,1.9+tail*.3,DC);px(g,[[3,R(by-3.4-tail)],[4,R(by-3)]],DF[2]);
    // body with spots, white belly, a proud chest
    oval(g,9,by,6.4,3.8-sq*.3,DF);fill(g,ell(9,by+2.8,4.6,1.5),9,by+2.4,5,2,DC);
    for(const[x,y]of[[5,-2],[7,-3],[9,-2],[11,-3],[4,0],[7,-1],[10,0],[12,-1]])px(g,[[x,R(by+y)]],'#fffaf0');
    fill(g,any([[14.4,by-1.4,3.1],[15.6,by-3.2,3]]),14.6,by-2,4,4,DF);fill(g,ell(16,by-.4,2,2.6),16,by-.8,2.4,3,DC);
    // ears: wide leaves, pink inside
    for(const s of[-1,1]){const d=ear*(s<0?1:.6),e=(X,Y,w,l)=>{const x=(X-hx)*s-4.6,y=Y-(hy-3.6)+x*.42-d*.8*x*.3,u=x/l;return u>=0&&u<=1&&Math.abs(y)<=w*S(PI*(.18+.82*u))};
      fill(g,(X,Y)=>e(X,Y,2.3,6),hx+s*7,hy-4.6,4,3,DF);fill(g,(X,Y)=>e(X-s*.8,Y,1.2,4.4),hx+s*7,hy-4.6,5,5,['#e88a90','#ffb0b0','#ffc8c4','#ffe0d8'])}
    // head
    oval(g,hx,hy,6.3,5.3,DF);fill(g,(X,Y)=>ell(hx+.6,hy+2.9,3.6,2.4)(X,Y)||ell(hx-3.4,hy+1.4,2,1.8)(X,Y)||ell(hx+4,hy+1.4,2,1.8)(X,Y),hx,hy+1.6,6,4,DC);
    const ey=R(hy-1.8),L=R(hx-4),Q=R(hx+2);eye(g,L,ey,st,4,'#8a4a2a');eye(g,Q,ey,st,4,'#8a4a2a');px(g,[[L-1,ey+4],[Q+2,ey+4]],BLUSH);
    if(st==='open')px(g,[[L-1,ey],[Q+2,ey]],INK);
    const n=R(hx-.4);px(g,[[n,ey+3],[n+1,ey+3]],'#5a2f3c');K.dot(g,n,ey+3,'#a0707c');px(g,st==='happy'?[[n-1,ey+4],[n,ey+5],[n+1,ey+5],[n+2,ey+4]]:[[n,ey+5],[n+1,ey+5],[n-1,ey+4]],MOUTH);
    // the wreath: leaves with five flowers
    for(let i=0;i<=10;i++){const x=hx-5.4+i*1.08,y=hy-3.3-S(PI*i/10)*1.9;px(g,[[R(x-.5),R(y)]],i%2?'#3fae4e':'#7fd860');if(i%3===1)px(g,[[R(x-.5),R(y-1)]],'#a4ea6c')}
    const fl=(x,y,c,d,z)=>{x=R(x);y=R(y);px(g,[[x-1,y],[x+1,y],[x,y-1],[x,y+1]],c);if(z)px(g,[[x-1,y-1],[x+1,y-1],[x-1,y+1],[x+1,y+1]],d);K.dot(g,x,y,'#ffe14a')};
    fl(hx-5,hy-3.6,'#ffffff','#e8e0ff');fl(hx+4.6,hy-3.8,'#8ad0ff','#5aa8f0');fl(hx-2.2,hy-5.2,'#ff8cc0','#f0609c',1);fl(hx+1.8,hy-5.2,'#ffffff','#ffe0ec',1);
    if(fx)fx(g);return K.outline(g)};
  PETS.fawn={draw(m,k){let g;
    if(m==='hop'){const a=S(2*PI*k/12);return fawn({lift:R(2.6*S(PI*k/12)),sq:hopSquash(k),legs:R(a*1.4),tail:1,ear:a>0?1:-1})}
    if(m==='cheer'){const air=cheerAir(k);return fawn({lift:R(cheerLift(k)*.35),sq:cheerSquash(k),st:air?'happy':'open',legs:air?((k>>1)%2?1:-1):0,tail:(k>>1)%2,ear:(k>>1)%2?1:-1,fx:g=>cheerFx(g,k,0,3)})}
    k%=72;g=fawn({sq:S(2*PI*k/36)*.3,tail:k>=10&&k<20&&(k>>1)%2||k>=50&&k<56&&(k>>1)%2?1:0,ear:k>=12&&k<16||k>=18&&k<21?1:k>=52&&k<56?-1:0,look:k>=26&&k<44?-1:0,nod:k>=58&&k<62||k>=65&&k<69?1:0,st:k===24||k===25||k===46||k===47?'shut':k>=56&&k<70?'happy':'open'});
    const t=k-8;if(t>=0&&t<34)px(g,[[R(25+S(t*.3)*1.5-t*.1),R(3+t*.58)]],t%8<4?'#ff9ac8':'#ffd0e4');return g}};

  // ---------- tinytrain: a very small tangerine engine; its lamp is its nose, and it thinks it can ----------
  const TR=['#b8481c','#f07a2c','#ffa64e','#ffd898'],TN=['#0f6a74','#1ea4a4','#56d4c4','#b4f6e4'],GD=['#b87818','#f2b428','#ffe26a'],CB=['#c8a888','#f4dcb8','#fff4dc'];
  const tinytrain=({lift=0,sq=0,st='open',turn=0,puff=0,rock=0,whistle=0,open=0,look=0,fx})=>{
    const g=K.blank(),o=-lift,b=R(sq)+rock,box=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)K.dot(g,x+i,y+j,typeof c==='function'?c(i,j):c)};
    // smoke: round puffs that grow and drift back
    for(const p of[0,8,16]){const t=(puff+p)%24,r=1+t*.11,x=17-t*.6,y=4-t*.12+o;if(t<20)oval(g,x,Math.max(1.4,y),r,r*.85,['#b8c4e0','#dce6f8','#ffffff','#ffffff'])}
    // a cream cab with a round-topped window and a teal roof
    box(1,8+o+b,8,11,(i,j)=>i<1?'#ffffff':i>6||j>9?CB[0]:i>5?CB[1]:CB[2]);box(3,10+o+b,4,5,(i,j)=>(i===0||i===3)&&j===0?null:i+j<4?'#7ad4f4':'#4aa8e0');px(g,[[3,12+o+b],[4,11+o+b]],'#e8fbff');px(g,[[3,15+o+b],[4,15+o+b],[5,15+o+b],[6,15+o+b]],GD[1]);
    box(0,6+o+b,10,2,(i,j)=>j?TN[1]:TN[2]);box(1,5+o+b,8,1,TN[3]);
    // boiler with two gold bands
    for(let y=9;y<=19;y++)for(let x=9;x<=20;x++){const v=(y-9)/10;K.dot(g,x,y+o+b,x===11||x===12?(v<.4?GD[2]:v<.8?GD[1]:GD[0]):v<.12?TR[2]:v<.32?TR[3]:v<.6?TR[2]:v<.86?TR[1]:TR[0])}
    // bell, and a funnel that opens at the top like a flower pot
    px(g,[[11,8+o+b],[12,8+o+b],[11,7+o+b],[12,7+o+b],[10,8+o+b]],GD[1]);px(g,[[11,7+o+b],[11,6+o+b]],GD[2]);
    box(16,6+o+b,3,4,(i)=>i<1?TN[2]:i<2?TN[1]:TN[0]);box(15,5+o+b-whistle,5,2,(i,j)=>j?TN[1]:i<3?TN[3]:TN[2]);
    // the round front: a cheerful face in its own colour, a lamp for a nose
    oval(g,20.6,14.2+o+b,6.2,5.9,TR);fill(g,ell(20.8,14.4+o+b,5,4.7),20.4,14+o+b,6,5.6,['#f08a3c','#ffb868','#ffd49a','#ffe8c0']);
    const ey=12+o+b,L=17+look,Q=22+look;eye(g,L,ey,st,4,'#8a4a2a');eye(g,Q,ey,st,4,'#8a4a2a');px(g,[[L-1,ey+4],[Q+2,ey+4]],'#ff7a7a');
    px(g,[[L+3,ey+2],[L+2,ey+2],[L+3,ey+3],[L+2,ey+3]],GD[2]);px(g,[[L+2,ey+2]],'#ffffff');K.dot(g,L+3,ey+3,GD[1]);
    if(open||st==='happy'){px(g,[[L+1,ey+4],[L+2,ey+5],[L+3,ey+5],[L+4,ey+4]],'#7a2440');px(g,[[L+2,ey+4],[L+3,ey+4]],'#7a2440');px(g,[[L+2,ey+5],[L+3,ey+5]],'#ff8aa4')}else px(g,[[L+1,ey+4],[L+2,ey+5],[L+3,ey+5],[L+4,ey+4]],'#9a3a34');
    // running board, a little cow-catcher, three wheels whose spokes turn, and the rod that joins two of them
    box(1,18+o+b,17,1,(i)=>i<12?TN[2]:TN[1]);px(g,[[24,20+o],[25,20+o],[25,21+o],[26,21+o],[26,22+o],[27,22+o]],GD[2]);px(g,[[24,21+o],[25,22+o],[24,22+o]],GD[1]);
    for(const x of[4,11,20])for(let j=-3;j<3;j++)for(let i=-3;i<3;i++){const X=i+.5,Y=j+.5,d=Math.hypot(X,Y);if(d>3)continue;const a=(((Math.atan2(Y,X)-turn)%(PI/2))+PI)%(PI/2);K.dot(g,x+i,H-3+j+o,d>2.1?(X+Y<-1?TN[3]:X+Y<2?TN[1]:TN[0]):d<1?GD[2]:Math.abs(a-PI/4)<.42?'#fff4d0':'#0d4a56')}
    const rx=C(turn)*1.2,ry=S(turn)*1.2;for(let x=4;x<=11;x++)K.dot(g,x+rx-.5,20.5+ry+o,x===4||x===11?'#ffffff':'#d0d8ea');
    if(fx)fx(g);return K.outline(g)};
  PETS.tinytrain={draw(m,k){
    if(m==='hop')return tinytrain({lift:R(1.6*S(PI*k/12)),sq:hopSquash(k)*.8,turn:k*PI/6,puff:k*2,open:1,rock:0});
    if(m==='cheer'){const air=cheerAir(k);return tinytrain({lift:R(cheerLift(k)*.4),sq:cheerSquash(k)*.6,st:air?'happy':'open',turn:k*PI/5,puff:k*1.2|0,whistle:(k>>1)%2,fx:g=>cheerFx(g,k,21,1)})}
    k%=72;return tinytrain({turn:k<48?k*PI/12:0,puff:k%24,rock:k<48&&k%6<2?1:0,sq:k>=48&&k<60&&k%6<3?.6:0,whistle:k>=48&&k<60&&k%6<3?1:0,st:k===20||k===21||k===66||k===67?'shut':k>=48&&k<62?'happy':'open',look:k>=26&&k<40?-1:0,open:k>=6&&k<16?1:0})}};

  // ---------- sunlion: a golden cub whose mane is a small sun: rays that turn and shimmer ----------
  const SL=['#c8741c','#f4a832','#ffd264','#fff0ae'],SM=['#d8381c','#ff6a1e','#ffa028','#ffe25a'];
  const sunlion=({lift=0,sq=0,st='open',ph=0,glow=0,tail=0,ear=0,look=0,nod=0,paw=0,legs=0,open=0,fx})=>{
    const g=K.blank(),o=-lift,by=18.4+o+sq*.5,hx=16.4+look*.6,hy=11+o+nod+sq*.5;
    // tail: a thin curl with a flame on its end
    for(let i=0;i<=9;i++){const u=i/9,x=6-u*3-S(u*PI)*1.8+tail*u*.8,y=by+2-u*6.4;px(g,[[R(x),R(y)],[R(x)+(u<.6?1:0),R(y)]],SL[u>.5?2:1])}
    {const x=3.4+tail*.8,y=by-6.4;fill(g,(X,Y)=>ell(x,y,2.1,1.9)(X,Y)||Math.abs(X-x-tail*.5)<(Y-y+4.6)*.42&&Y<y&&Y>y-4.6,x,y,2,3,SM);px(g,[[R(x-.5),R(y)],[R(x-.5),R(y-1)]],'#fff6b8')}
    // body: sitting up, round haunch, paws together
    oval(g,10.6,by,5.4,4.6-sq*.3,SL);oval(g,15.4,by-.2,4.2,4.6-sq*.3,SL);oval(g,8.8,by+2,3.6,3.2,SL);
    fill(g,ell(17,by-.6,2.4,3.6),17,by-.6,2.8,4,['#ecc07a','#ffe6b0','#fff6dc','#ffffff']);
    for(const[x,d]of[[7,legs],[13,-legs],[17,legs]]){const up=paw&&x===17?paw:0;px(g,[[x+d,H-1+o-up],[x+1+d,H-1+o-up],[x+2+d,H-1+o-up],[x+3+d,H-1+o-up]],SL[1]);px(g,[[x+d,H-2+o-up],[x+1+d,H-2+o-up],[x+2+d,H-2+o-up]],SL[2]);px(g,[[x+d,H-2+o-up],[x+1+d,H-1+o-up]],SL[3])}
    // the mane: twelve pointed rays that turn, long and short in turn, over a ring of flame; light runs round them
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x+.5-hx,Y=y+.5-hy,r=Math.hypot(X,Y);if(r>11.6)continue;const v=((Math.atan2(Y,X)-ph*PI/6)/(2*PI)*12+48)%12,i=F(v),d=Math.abs(v-i-.5)*2,low=Y>3.5&&X<6.5,top=low?8.6:(i%2?9.2:10.9)+glow*.7,q=(r-6.6)/(top-6.6);
      if(q>0&&(q>1||!low&&d>1.05-q))continue;const lit=.5+.5*S(2*PI*ph-i*PI);K.dot(g,x,y,low?(q>.62?SM[0]:d>.7?SM[1]:SM[lit>.5?3:2]):q<=0?(lit>.6?SM[2]:SM[1]):d>.8-q*.8?SM[lit>.7?1:0]:q>.55?SM[lit>.4?3:2]:SM[lit>.5?2:1])}
    // ears, then the face
    for(const s of[-1,1]){oval(g,hx+s*4.8,hy-4.6+ear*(s>0?1:0),2.2,2.2,['#e08a24','#ffc650','#ffe08c','#fff4c0']);px(g,[[R(hx-.5+s*4.8),R(hy-4.8+ear*(s>0?1:0))],[R(hx-.5+s*4.8),R(hy-3.8+ear*(s>0?1:0))]],'#ff8a7a')}
    oval(g,hx+look*.4,hy+.4,5.8,5.1,['#f0a03a','#ffd070','#ffe7a0','#fff8d4']);fill(g,(X,Y)=>ell(hx+.2+look*.6,hy+2.8,3.4,2.3)(X,Y),hx,hy+2,4,3,['#f4d49c','#fff0cc','#fffaea','#ffffff']);
    const ey=R(hy-1.8),L=R(hx-4)+look,Q=R(hx+2)+look,n=R(hx-.6)+look;eye(g,L,ey,st,4,'#e08a1c');eye(g,Q,ey,st,4,'#e08a1c');px(g,[[L-1,ey+4],[Q+2,ey+4]],'#ff9a86');
    px(g,[[n,ey+2],[n+1,ey+2]],'#a8443a');px(g,[[n,ey+3],[n+1,ey+3]],'#c8604a');
    if(open||st==='happy'){px(g,[[n-1,ey+4],[n,ey+4],[n+1,ey+4],[n+2,ey+4]],'#7a2430');px(g,[[n,ey+5],[n+1,ey+5]],'#ff8a94');K.dot(g,n-1,ey+4,'#ffffff');K.dot(g,n+2,ey+4,'#ffffff')}else px(g,[[n-1,ey+4],[n,ey+5],[n+1,ey+5],[n+2,ey+4]],MOUTH);
    // a small sun on its brow
    px(g,[[n,R(hy-4)],[n+1,R(hy-4)],[n,R(hy-3)],[n+1,R(hy-3)]],glow?'#ffffff':'#ff8a2a');
    if(fx)fx(g);return K.outline(g)};
  PETS.sunlion={draw(m,k){let g;
    if(m==='hop'){const a=S(2*PI*k/12);return sunlion({lift:R(2*S(PI*k/12)),sq:hopSquash(k),ph:k/6,legs:R(a),tail:a>0?1:0,open:1,glow:k>=3&&k<9?1:0})}
    if(m==='cheer'){const air=cheerAir(k);g=sunlion({lift:R(cheerLift(k)*.3),sq:cheerSquash(k),st:air?'happy':'open',ph:k/10,tail:(k>>1)%2,glow:air?1:0,paw:air?1+(k>>1)%2:0,fx:g=>cheerFx(g,k,0,2)});twinkle(g,k,[[26,3,0],[25,19,7],[3,20,12]],['#fff6b8'],20);return g}
    k%=80;g=sunlion({sq:S(2*PI*k/40)*.3,ph:k/20,tail:k%20<10?1:0,ear:k>=30&&k<33||k>=36&&k<39?1:0,look:k>=28&&k<44?1:k>=60&&k<70?-1:0,glow:k%40<8?1:0,open:k>=8&&k<20?1:0,paw:k>=46&&k<58?1+(k>>2)%2:0,st:k===24||k===25||k===72||k===73?'shut':k>=46&&k<58?'happy':'open'});
    twinkle(g,k,[[26,4,0],[2,5,14],[25,20,27]],['#fff6b8'],40);return g}};
}
