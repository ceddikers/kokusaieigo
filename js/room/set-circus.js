'use strict';
// Midnight circus (the fourth collection, 12/23): circuswall, circusring, targetrug, circuswagon, marqueesign, cannon, circusposter, trapeze, toffeeapples.
// Deep crimson and midnight violet, cream stripes, gold; warm bulbs in everything, and the light runs from one to the next.
{
  const A=HOME_MORE.art,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,F=HOME_MORE.fill,V=HOME_MORE.view;
  const{fill,poly,dots,air,tube,twinkle,flame,rnd}=HOME_MORE.tools,{smo,dith,persp}=HOME_MORE.pat;
  const{PI,sin,cos,round:R,floor:fl,abs,hypot:hyp,sqrt,max,min,pow}=Math,md=(a,b)=>((a%b)+b)%b;
  const CR=['#5a0f2e','#a01c3c','#d83248','#ff8478'],VI=['#1c1238','#352260','#583f98','#9478d8'],CM=['#c49a90','#efd6be','#fff4de','#ffffff'],GD=['#80461a','#cc8826','#ffc640','#fff0a8'],
    WHITE=['#9a94c0','#d4d0ec','#f6f2ff','#ffffff'],LION=['#a85a1c','#e09434','#ffc058','#ffe49c'],TIG=['#a8401a','#f07c24','#ffa848','#ffd694'],INK='#24163a';
  // a light bulb, on or waiting
  const bulb=(S,x,y,on,big)=>{x=R(x);y=R(y);const o=on?['#ffffff','#fff0a0','#ffb840']:['#e8a050','#b46a2c','#7c421e'];S.part(big?[[x,y,o[0]],[x+1,y,o[1]],[x,y+1,o[1]],[x+1,y+1,o[1]],[x-1,y,o[1]],[x,y-1,o[1]],[x+1,y-1,o[2]],[x-1,y+1,o[2]],[x+2,y,o[2]],[x+2,y+1,o[2]],[x,y+2,o[2]],[x+1,y+2,o[2]]]:[[x,y,o[0]],[x-1,y,o[1]],[x,y-1,o[1]],[x+1,y,o[2]],[x,y+1,o[2]]],1)};
  // is (x,y) in a star with points r long? 1 at the edge, more outside
  const starR=(x,y,r,rot=0)=>{const q=PI/5,ri=r*.47,t=q-abs(md(Math.atan2(y,x)+PI/2+rot,2*q)-q),d=hyp(x,y);return(d*cos(t)*ri*sin(q)+d*sin(t)*(r-ri*cos(q)))/(r*ri*sin(q))};
  const star=(S,x,y,r,f,sep,rot)=>fill(S,x-r-1,y-r-1,x+r+1,y+r+1,(i,j)=>{const u=i-x,v=j-y,e=starR(u,v,r,rot);return e>1?null:f(u,v,e)},sep);
  // a wheel with spokes
  const wheel=(S,x,y,r,n,rim,sp,rot=0)=>{fill(S,x-r-1,y-r-1,x+r+1,y+r+1,(i,j)=>{const u=i-x,v=j-y,d=hyp(u,v),L=-u*.6-v*.8;if(d>r)return null;if(d>r-1.3)return L>0?GD[3]:GD[1];if(d>r-3.6)return rim[L>r*.45?3:L>-r*.4?2:1];if(d<3.4)return d<1.3?'#ffffff':L>0?GD[3]:GD[2];
      const a=md(Math.atan2(v,u)+rot,2*PI/n)-PI/n;return abs(a)*d<1.15?sp[a<0?3:1]:null},1)};

  // ================= the wall: inside the big top =================
  {
    // who is in the seats: heads against the dark, and their eyes
    const HEAD=[['..xxxx..','.xxxxxx.','xxxxxxxx','xoxxoxxx','xoxxoxxx','xxxxxxxx','.xxxxxx.','xxxxxxxx'],['x....x..','xx..xxx.','xxxxxxx.','xoxxoxx.','xoxxoxx.','xxxxxxx.','.xxxxx..','xxxxxxxx'],['.xx.xx..','.xx.xx..','.xx.xx..','.xxxxx..','xoxxoxx.','xoxxoxx.','xxxxxxx.','xxxxxxxx'],['.xxxxx..','.xxxxx..','.xxxxx..','xxxxxxx.','.oxxox..','.oxxox..','.xxxxx..','xxxxxxxx'],['xx...xx.','xxxxxxx.','xxxxxxx.','xoxxoxx.','xxxxxxx.','.xxxxx..','xxxxxxx.','xxxxxxxx']];
    V.circuswall=1;
    F.circuswall=(x,y)=>{const X=x-480;
      if(y>=67){ // the ring fence, quiet: violet boards, gold rails, a pale star now and then
        if(y<72)return['#fff0a8','#ffc640','#cc8826','#5a0f2e','#7a1836'][y-67];const p=md(X+30,60)-30,a=abs(p);
        if(a===29||a===30)return y>74?'#3a1230':'#8e2144';if(a===26&&y>76)return'#b4763a';if(y===77&&a<26)return'#b4763a';if(a>26||y<77)return'#8e2144';const e=starR(p+.5,y-85,8);return e<1?(e<.45?'#a83450':'#942a48'):md(p,13)===0?'#701632':'#7e1a38'}
      if(y>=42+3*abs(sin((X/(42+15)*1.05+.5)*PI))||y>46){ // the seats in the dark
        const row=y<57?0:1,q=X+(row?7:0)+7000,c=fl(q/13),i=q-c*13-2-fl(rnd(c,row,5)*3),j=y-(row?59:49),h=HEAD[fl(rnd(c,row,6)*5)],k=j>=0&&j<8&&i>=0&&i<8?h[j][i]:'.';
        if(k==='o'&&rnd(c,row,7)>.16)return['#ffe48a','#fff6d0','#ffc05a','#b8e8ff'][fl(rnd(c,row,8)*4)];if(k!=='.')return row?'#352355':'#271942';
        if(row&&j>5||!row&&j>6&&y<59)return row?'#352355':'#271942';
        const l=rnd(c,3,9)>.62&&abs(i-9)<1&&j<4&&j>0;if(l&&!row)return j===1?'#ffffff':j===2?'#ffc05a':'#a8602a'; // a light held up
        return y>57?'#1f1438':'#170e2c'}
      // the canvas: stripes that run together high up, and a lamp of gold where they meet
      const e=hyp(X*.8,y+3);if(e<15)return e<5?'#ffffff':e<8?'#fff0a8':e<9.5?'#cc8826':e<13?(md(Math.atan2(y+3,X)*10/PI,1)<.5?'#ffc640':'#80461a'):'#5a0f2e';
      const k=X/(y+15)*1.05+.5,c=fl(k),u=k-c,odd=md(c,2),edge=42+3*abs(sin(k*PI)),g=max(0,1-hyp(X*.55,y+4)/62),t=u<.1?0:u<.34?2:u<.75?1:0,fold=min(u,1-u)*(y+15);
      if(y>edge-1)return'#5a0f2e';if(y>edge-2.6)return md(X,3)?'#ffc640':'#cc8826';if(y>edge-3.7)return'#fff0a8';
      if(fold<.6)return odd?'#6a1230':'#a87888';
      const lit=(t+g*2.4+dith(x,y)*.7);
      // two swags of bulbs over the canvas
      const s=abs(X)<8?99:md(abs(X)-8,74)/74,by=17+13*(1-pow(2*s-1,2)),b=md(R(abs(X)-8),9)-4;if(s<9&&hyp(b,y-R(17+13*(1-pow(2*md(R(abs(X)-8)-b,74)/74-1,2)))-2)<1.7)return b<0||y<by+1?'#ffffff':'#ffd460';if(s<9&&abs(y-by)<.7)return'#3a1230';
      return odd?(lit>2.3?'#d83a50':lit>1.3?'#b82444':lit>.4?'#981c3c':'#7e1634'):lit>2.3?'#fff4de':lit>1.3?'#f2d8c4':lit>.4?'#dcb8b0':'#c09aa4'};

    // ---- the ring: sawdust in a red and cream kerb, a pool of light in the middle
    F.circusring=(x,y,d)=>{const p=persp(x,d),U=p.u/1.62,W=p.v-6.3,r=hyp(U,W)/3.15,a=Math.atan2(W,U),n=smo(x/13,d/5,701),m=rnd(x,d,702);
      const back=W>0,h=max(1,(d+40)*.055); // the kerb stands up a little: its side is seen below its top at the back
      const at=dd=>{const q=persp(x,dd);return hyp(q.u/1.62,q.v-6.3)/3.15};
      const topOf=(rr)=>rr>.93&&rr<1.03;
      if(topOf(r)){const s=md(fl(a*18/PI+.5),2),e=r>1.016||r<.944;return e?(back===(r<.98)?'#cc8826':'#fff0a8'):s?(m>.96?'#e04a5a':'#cc2e46'):m>.96?'#ffffff':'#f6e2cc'}
      if(d>h&&topOf(at(d-h)))return md(fl(Math.atan2(persp(x,d-h).v-6.3,persp(x,d-h).u/1.62)*18/PI+.5),2)?'#7c1836':'#b89098';
      if(d>h*1.9&&topOf(at(d-h*1.9)))return r<1?'#a8703c':'#1c1230';
      if(r>1){ // outside the ring: dark boards with a little straw
        const w=p.v*.9+40,j=md(w,1),g=p.pv*.9;if(j<g)return'#1f1430';const c=fl(w),b=md(p.u*.5+c*.37,1);if(b<p.pu*.5)return'#1f1430';if(m>.975)return'#a87c48';return n>.6?'#4a3258':n<.34?'#38244a':'#412b52'}
      // sawdust: soft drifts, flecks, and the round track of a horse
      const L=1-hyp(U/2.1,W/1.9),tr=abs(r-.72)<.035&&md(a*26/PI+(m>.5?.1:0),1)<.42;if(tr)return n>.5?'#b47c44':'#a87040';
      const v=.42+(n-.5)*.7+max(-.1,L)*.42+dith(x,d)*.28;if(m>.982)return'#fff0c0';if(m<.016)return'#b88448';return v>.86?'#fbdc9c':v>.62?'#f0c884':v>.36?'#e2b470':v>.16?'#d2a260':'#c29054'};

    // ---- the rug: the top of a star podium
    HOME_MORE.rug.targetrug=(u,v,r,a)=>{const q=a*18/PI;
      if(r>.975)return v<0?'#fff0a8':'#a8642a';if(r>.93)return v<.2?'#ffc640':'#cc8826';
      if(r>.72){const t=(r-.72)/.21,k=abs(md(q*.5+.5,1)-.5)*2;return k<t?(u+v<-.3?'#ff6a68':'#d02c46'):u+v>.7?'#ecd2c0':'#fff4de'} // a ring of red points
      if(r>.68)return'#cc8826';if(r>.55){const w=md(q*.5,1)-.5,e=hyp(w*1.3*r,(r-.615)*2.6);return e<.1?'#ffffff':e<.16?'#ffd460':e<.2?'#cc8826':'#2a1a50'} // bulbs in a dark ring
      if(r>.515)return'#ffc640';
      const e=starR(u,v*.98,.5);if(e<1){const f=md(a+PI/2,2*PI/5)<PI/5;return e<.3?'#fff8d8':e>.86?'#fff0a8':f?'#ffd04a':'#f0a830'}
      return md(a*10/PI+.5,2)<1?'#8a1a3c':'#a82444'};
  }

  // ================= the wagon: a bed on wheels, and a lion cub who should be asleep =================
  FR.circuswagon=6;PACE.circuswagon=5;TOY.circuswagon='music';GLOW.circuswagon={c:'#ffd890',y:44,r:52};
  A.circuswagon=[120,108,(S,X,G,room,K)=>{
    const{box}=K,f=K.f;
    // the chassis, the shaft with its curl, the steps at the back
    S.part(box(X-48,G-19,96,5,CR),1);S.part(Array.from({length:94},(_,i)=>[X-47+i,G-17,i%6<3?GD[2]:GD[1]]));
    tube(S,[[X-47,G-17],[X-53,G-20],[X-56,G-26],[X-53,G-31],[X-50,G-28]],3,GD);
    // the body: midnight violet boards, a little wider at the top
    fill(S,X-50,G-64,X+50,G-20,(x,y)=>{const t=(y-G+64)/44,w=48.5-t*3.5,u=x-X;if(abs(u)>w)return null;if(abs(u)>w-2.6)return u<0?GD[abs(u)>w-1?3:2]:GD[abs(u)>w-1?0:1];if(y>G-23)return GD[y>G-21?1:2];if(y>G-29)return(md(u,8)-4)**2/9+(y-G+29)**2/16<1?GD[y<G-26?3:2]:CR[1];return md(u,7)===0?VI[0]:u<-w*.7?VI[3]:y<G-60?VI[0]:md(u,7)===1?VI[2]:u>w*.6?VI[1]:VI[2]},1);
    // the window: a warm room with a bed in it
    const wx=X-15,win=(x,y)=>{const u=x-wx,v=y-G+48;return abs(u)<27&&y<=G-32&&(v>0||(u/27)**2+(v/11)**2<1)};
    fill(S,wx-29,G-62,wx+29,G-30,(x,y)=>{const u=x-wx,v=y-G+48;return abs(u)<29.5&&(v>0||(u/29.5)**2+(v/13.4)**2<1)?(u+v<-6?GD[3]:u+v<16?GD[2]:GD[1]):null},1);
    fill(S,wx-27,G-60,wx+27,G-32,(x,y)=>{if(!win(x,y))return null;const d=hyp(x-wx+2,(y-G+52)*1.2);return d<8?'#fff0b8':d<14||d<18&&(x+y)%2?'#ffc870':d<25?'#d8845c':'#8c4058'});
    dots(S,'#ffffff',[wx-2,G-56],[wx-2,G-55]);S.part([[wx-2,G-59,GD[1]],[wx-2,G-58,GD[1]],[wx-3,G-57,GD[2]],[wx-1,G-57,GD[2]],[wx-2,G-57,GD[3]]]);
    // pillow, and a quilt with stars that hangs out over the sill
    S.blob([[wx-14,G-37,9,4.6,WHITE]],1);
    // the cub: up on its paws, a round mane; it blinks, and its ears move
    const by=G-42-[0,0,1,1,0,0][f],bx=wx+4;
    fill(S,bx-12,by-12,bx+12,by+11,(x,y)=>{const u=x-bx,v=y-by,a=Math.atan2(v,u),d=hyp(u,v);return d>9.6+1.4*abs(sin(a*5))?null:['#7c3414','#a84a1c','#d86c28','#f49a48'][-u*.5-v*.8>4?3:-u*.5-v*.8>-2?2:1]},1);
    for(const s of[-1,1])S.blob([[bx+s*7,by-7+(f===2&&s>0?1:0),2.8,2.8,LION]],1).part([[bx+s*7,by-7+(f===2&&s>0?1:0),'#e8848c']]);
    S.blob([[bx,by+.6,7.4,6.6,LION]],1).blob([[bx,by+3.6,4,2.8,CM]]);
    dots(S,INK,...(f===4?[[bx-4,by+1],[bx-3,by+1],[bx+3,by+1],[bx+4,by+1]]:[[bx-3,by-1],[bx-3,by],[bx+3,by-1],[bx+3,by]]));if(f!==4)dots(S,'#ffffff',[bx-4,by-1],[bx+2,by-1]);
    dots(S,'#8c3444',[bx-1,by+2],[bx,by+2],[bx+1,by+2],[bx,by+3],[bx-1,by+4],[bx+1,by+4]);dots(S,'#ff9a8c',[bx-5,by+2],[bx+5,by+2]);
    S.part(box(wx-28,G-34,57,5,GD),1);
    fill(S,wx-6,G-35,wx+24,G-23,(x,y)=>{const u=x-wx+6,low=G-25+(md(u,6)<3?1:0);if(y>low||u===0&&y===G-35||u===30&&y===G-35)return null;const e=starR(md(u,10)-5,md(y-G+31+(fl(u/10)%2?0:0),12)-1,4);return y>low-1.5?GD[y>low-.8?1:3]:e<1?GD[3]:CR[y===G-35?3:u<8?2:u<24?1:0]},1);
    for(const s of[-1,1])S.blob([[bx+s*6,G-35,3.2,2.6,LION]],1).part([[bx+s*6-1,G-34,LION[0]],[bx+s*6+1,G-34,LION[0]]]);
    // curtains, striped, tied back with gold
    for(const s of[-1,1])fill(S,wx-28,G-61,wx+28,G-34,(x,y)=>{if(!win(x,y))return null;const u=(x-wx)*s,v=(y-G+61)/27,w=v<.62?15-v*v*21:6.6+(v-.62)*9;if(u<27-w)return null;if(abs(v-.62)<.045)return GD[3];const k=(u-27+w)/w*3.4,q=fl(k);return(q%2?CR:CM)[k-q<.3?3:k-q<.75?2:1]},1);
    // the door, with a round window and a star
    fill(S,X+22,G-58,X+42,G-23,(x,y)=>{const u=x-X-32,v=y-G+50;if(abs(u)>9||v<0&&(u/9)**2+(v/8)**2>1)return null;const w=hyp(u,y-G+48);if(w<5.4)return w>4?GD[u+y-G+48<0?3:1]:u===0||y===G-48?GD[2]:u+y-G+48<-1?'#fff4c0':'#ffc870';return abs(u)>7.6||v<-6.6?GD[u<0?3:1]:md(u,5)===0?CR[0]:CR[u<-3?3:u<4?2:1]},1);
    star(S,X+32,G-34,5.4,(u,v)=>u+v<0?GD[3]:GD[2],1);dots(S,'#ffffff',[X+38,G-40]);dots(S,GD[2],[X+38,G-39]);
    // the roof: canvas stripes over hoops, a scalloped edge
    fill(S,X-56,G-88,X+56,G-56,(x,y)=>{const u=(x-X)/55;if(abs(u)>1)return null;const top=G-66-19*pow(1-u*u,.62);if(y<top)return null;const k=(u+1)*5.5,q=fl(k),j=k-q,low=G-62+sqrt(max(0,1-(2*j-1)**2))*4.6;if(y>low)return null;if(y>low-1.4)return GD[u<.2?2:1];const c=md(q,2)?CM:CR,t=(y-top)/(G-62-top);return c[y>G-64?1:t<.16?3:u<-.5?3:u<.3?(t<.6?2:1):u<.75?1:0]},1);
    // a gold rail along the roof with bulbs, a star on top between two flags
    fill(S,X-55,G-68,X+55,G-65,(x,y)=>GD[y===G-68?3:y<G-65?2:0],1);
    for(let i=0;i<13;i++)bulb(S,X-51+i*8.5,G-67,md(i-f,3)!==0);
    for(const s of[-1,1]){S.part(Array.from({length:14},(_,i)=>[X+s*30,G-97+i,GD[i%2?2:3]]),1);const o=[];for(let i=1;i<=11;i++){const d=R(sin(i*.7-f/6*2*PI)*1.2*min(1,i/3));for(let j=0;j<7-i*.55;j++)o.push([X+s*30+i,G-97+j+R(i*.28)+d,(s<0?VI:CR)[j<1?3:cos(i*.7-f/6*2*PI)>0?2:1]])}S.part(o,1);S.blob([[X+s*30,G-98,1.7,1.7,GD]],1)}
    star(S,X,G-91,11.5,(u,v,e)=>e>.74?GD[u+v<0?3:1]:CR[u+v<-2?3:u+v<3?2:1],1);bulb(S,X,G-91,f%2===0,1);
    // wheels
    wheel(S,X-30,G-13,13,8,CR,CM,.2);wheel(S,X+30,G-13,13,8,CR,CM,.5);
    // a lantern at the corner
    S.part([[X+46,G-58,GD[1]],[X+47,G-57,GD[1]],[X+48,G-56,GD[1]]]);
    if(f<4)twinkle(S,...[[X-40,G-84],[X+14,G-98],[X+45,G-76],[X-14,G-96]][f],1,GD[2]);
  }];

  // ================= the light: a star and an arrow made of bulbs =================
  FR.marqueesign=6;TOY.marqueesign='sparkle';GLOW.marqueesign={c:['#ffd27a','#ffc05a'],y:58,r:62};
  A.marqueesign=[78,106,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,cy=G-70;
    // a drum to stand on, a striped pole
    fill(S,X-20,G-14,X+20,G,(x,y)=>{const u=(x-X)/(15+(y-G+14)*.22);if(abs(u)>1)return null;const j=y-G+14;if(j<2)return GD[u<0?3:2];if(j>11)return GD[u<.2?2:1];const k=md((u+1)*4,2)-1,q=(j-2)/9;return abs(k)<1-abs(q*2-1)*0-q?(CM[u<-.3?3:u<.5?2:1]):VI[u<-.4?3:u<.4?2:1]},1);
    S.blob([[X,G-14,15,3,CR]],1);
    fill(S,X-2,G-50,X+2,G-14,(x,y)=>(md(y+(x-X),8)<4?CR:CM)[x<X-1?3:x<X+1?2:1],1);
    // the star board
    star(S,X+1.5,cy+2,31,()=>VI[0],1);
    star(S,X,cy,31,(u,v,e)=>{if(e>.93)return u+v<-4?GD[3]:u+v<16?GD[2]:GD[1];if(e>.68)return CR[u+v<-14?3:u+v<12?2:1];if(e>.62)return GD[u+v<0?1:3];return VI[u+v<-6?2:1]},1);
    // the moon in the middle, it is midnight
    fill(S,X-10,cy-10,X+10,cy+10,(x,y)=>{const u=x-X+.5,v=y-cy-.5;return hyp(u,v)>8.4||hyp(u-3.8,v+2.2)<6.6?null:u+v<-5?'#ffffff':u<-2?GD[3]:GD[2]},1);
    dots(S,'#ffffff',[X+4,cy-3]);dots(S,GD[2],[X+3,cy-3],[X+5,cy-3],[X+4,cy-4],[X+4,cy-2]);dots(S,'#d8c8ff',[X+7,cy+3],[X-1,cy-11],[X-8,cy+7]);
    // bulbs round the star: corners and the places between
    const P=[];for(let i=0;i<10;i++){const p=i=>{const a=-PI/2+i*PI/5,q=(i%2?31*.47:31)*(i%2?.86:.8);return[X+cos(a)*q,cy+sin(a)*q]},a=p(i),b=p(i+1);P.push(a,[(a[0]+b[0])/2,(a[1]+b[1])/2])}
    P.forEach(([x,y],i)=>bulb(S,x,y,md(i-f,3)!==0));
    // the arrow: lights run along it, this way please
    const ay=G-29,AR=[[X-30,ay-7],[X+13,ay-7],[X+13,ay-14],[X+34,ay+.5],[X+13,ay+15],[X+13,ay+8],[X-30,ay+8],[X-23,ay+.5]],inner=(k)=>[[X-30+k*1.7,ay-7+k],[X+13+k,ay-7+k],[X+13+k,ay-14+k*2.3],[X+34-k*1.9,ay+.5],[X+13+k,ay+15-k*2.3],[X+13+k,ay+8-k],[X-30+k*1.7,ay+8-k],[X-23+k*1.2,ay+.5]];
    poly(S,AR.map(([x,y])=>[x+1,y+2]),VI[0],1);poly(S,AR,(x,y)=>y<ay-4||x<X-20&&y<ay?GD[3]:y<ay+6?GD[2]:GD[1],1);poly(S,inner(2),(x,y)=>CR[y<ay-2?2:y<ay+4?1:0]);
    for(let i=0;i<7;i++)bulb(S,X-17+i*7,ay,md(i-f,3)===0,1);for(const s of[-1,1])bulb(S,X+17,ay+s*7,md(5-f,3)===0);
    const o=[];for(let i=0;i<5;i++){const t=(f/6+i/5)%1,a=i*2.5+.4;o.push([X+cos(a)*(29+t*7),cy+sin(a)*(24+t*7)-2,t<.5?'#ffffff':'#ffd460'])}air(S,o,1);
    twinkle(S,...[[X-30,cy-16],[X+27,cy-22],[X+30,cy+14]][f>>1],1+f%2,'#fff0a0');
  }];

  // ================= the cannon: whoosh, a cloud of confetti, and a rabbit who can hardly wait =================
  FR.cannon=8;PACE.cannon=4;TOY.cannon='pop';
  A.cannon=[120,104,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,an=-37*PI/180,c=cos(an),s=sin(an),O=[X-12,G-36],at=(t,v)=>[O[0]+t*c-v*s,O[1]+t*s+v*c],loc=(x,y)=>[(x-O[0])*c+(y-O[1])*s,-(x-O[0])*s+(y-O[1])*c],kick=f===4?-2:f===5?-1:0;
    const END=40+kick,w=t=>t<-17?13.4*sqrt(max(0,1-((t+17)/8)**2)):t>END-5?15.4:13.6-(t+17)*.045;
    // the far wheel and the frame it lies on
    wheel(S,X+3,G-15,14,8,VI,CR,.3);
    poly(S,[[X-40,G-6],[X-20,G-30],[X+12,G-34],[X+22,G-6]],(x,y)=>md(x-X+y,9)===0?VI[0]:VI[y<G-26?3:x<X-10?2:1],1);S.part(box(X-44,G-8,72,6,VI),1);S.part(Array.from({length:68},(_,i)=>[X-42+i,G-6,i%5<3?GD[2]:GD[1]]));
    // the dark mouth
    const[mx,my]=at(END,0);fill(S,mx-18,my-18,mx+18,my+18,(x,y)=>{const[t,v]=loc(x,y),u=t-END,d=(u/5.6)**2+(v/15.4)**2;return d>1?null:d>.74?(v<0?GD[3]:GD[2]):d>.55?GD[0]:VI[0]},1);
    // the rabbit: helmet, goggles, ears in the wind. It goes down before the bang, and pops up after it
    const up=[8,9,9,6,-14,-5,3,7][f],[rx,ry]=at(END+up-1,-.5),ear=[0,1,0,1,4,3,1,0][f],keep=(x,y)=>loc(x,y)[0]>END-2-abs(loc(x,y)[1])*.1;
    const T=pxSheet(S.W,S.H),L=[-1,1];
    for(const q of L){const e0=[rx+q*3-1,ry-6],e1=[rx+q*4-3-ear,ry-14+ear*.8],e2=[rx+q*4.4-6-ear*1.4,ry-18+ear*1.6];T.limb(e0,e1,4.4,4.8,WHITE,1).limb(e1,e2,4.8,3,WHITE,1);T.limb([e0[0],e0[1]-2],e1,1.6,1.8,['#e88cac','#ffb0c8','#ffb0c8','#ffd0dc'])}
    T.blob([[rx,ry+7,8,7,CR]],1);T.blob([[rx,ry,8.4,7.6,WHITE]],1);
    T.blob([[rx,ry-1,8.8,7.6,CR]],1,(x,y,t)=>y>ry-2.4?'#00000':abs(x-rx)<1.2?GD[3]:null);
    const Tg=T.g.map(r=>r.map(v=>v==='#00000'?null:v)); // the helmet covers only the top of the head
    // (the face is put back where the helmet was cut away)
    const FC=pxSheet(S.W,S.H);FC.blob([[rx,ry,8.4,7.6,WHITE]],0);FC.g.forEach((r,y)=>r.forEach((v,x)=>{if(v&&Tg[y]&&Tg[y][x]===null)Tg[y][x]=v}));
    const pts=[];Tg.forEach((r,y)=>r.forEach((v,x)=>v&&keep(x,y)&&pts.push([x,y,v])));S.part(pts,1);
    const put=(col,...p)=>S.part(p.map(([a,b])=>[R(rx)+a,R(ry)+b,col]).filter(([x,y])=>keep(x,y)));
    put(GD[1],...Array.from({length:17},(_,i)=>[i-8,-2]));put(GD[3],[-5,-3],[-4,-3],[-3,-3],[-2,-3],[1,-3],[2,-3],[3,-3],[4,-3]);
    for(const q of[-4,3])put('#5cc8f0',[q-1,-2],[q,-2],[q+1,-2],[q-1,-1],[q,-1],[q+1,-1]);put('#e4faff',[-5,-2],[2,-2],[-4,-2],[3,-2]);put(GD[1],[-6,-1],[-2,-1],[1,-1],[5,-1]);
    put(INK,[-3,1],[-3,2],[3,1],[3,2]);put('#ff8aa8',[0,2],[-5,3],[-4,3],[4,3],[5,3]);put('#8a5a7c',[-1,4],[1,4],[0,3]);
    if(up>4)for(const q of[-1,1]){const[px,py]=at(END+2.4,q*9);S.blob([[px,py,2.8,2.6,WHITE]],1)}
    // the barrel, crimson with two cream hoops, gold rings and a star
    fill(S,X-52,G-92,X+48,G-10,(x,y)=>{const[t0,v]=loc(x,y),t=t0-kick,W=w(t0);const e=END-((v/15.4)**2<1?5.6*sqrt(1-(v/15.4)**2):0);if(t0<-25||abs(v)>W||t0>e+ (0))return null;
      const q=v/W,k=q<-.72?2:q<-.36?3:q<.2?2:q<.68?1:0;if(t0>END-7.4&&t0>e-5)return GD[k];if(abs(t+16)<2.2||abs(t-24)<1.7)return GD[k];if(abs(t+10)<2.6||abs(t-19)<2)return CM[k];
      const st=starR((t-5)*c-v*s*1,(t-5)*s+v*c,10.4);return st<1?(st<.5?'#ffffff':q<-.1?GD[3]:GD[2]):CR[k]},1);
    S.blob([[...at(-26.5,0),4,4,GD]],1);
    // the near wheel
    wheel(S,X-14,G-17,17,10,CR,CM,.15);
    // the fuse burns down
    const[bx,by]=at(-20,-13),fu=[[bx,by],[bx-3,by-6],[bx-9,by-8],[bx-13,by-4]],n=max(1,3-fl(f*.9));if(f<4){for(let i=0;i<n;i++)S.limb(fu[i],fu[i+1],1.4,1.4,['#8a6a50','#c8a888','#f0dcc0','#ffffff'],1);const p=fu[n];air(S,[[p[0],p[1],'#ffffff'],[p[0]-1,p[1],'#ffe27a'],[p[0]+1,p[1],'#ffe27a'],[p[0],p[1]-1,'#ffe27a'],[p[0],p[1]+1,'#ff9a2e'],...(f%2?[[p[0]-2,p[1]-2,'#ff9a2e'],[p[0]+2,p[1]-2,'#ffe27a'],[p[0]-2,p[1]+2,'#ffe27a']]:[[p[0]-3,p[1],'#ff9a2e'],[p[0],p[1]-3,'#ffe27a'],[p[0]+2,p[1]+1,'#ff9a2e']])])}
    // bang: smoke rolls out of the mouth, and confetti flies and comes down
    if(f>=4){const q=f-4;[[2,-7,6],[3,6,5.6],[9,0,7.4],[15,-5,4.4]].forEach(([t,v,r],i)=>{const rr=[r,r*.9,r*.5,0][q];if(rr<2)return;const[x,y]=at(END+t+q*2.6,v*(1+q*.5));S.blob([[x,y-q*2,rr,rr*.9,WHITE]],1)})}
    const BIT=['#ffd84a','#ff6a7c','#8ae0ff','#b49cf4','#ffffff','#8ce8a0'],o=[];for(let i=0;i<30;i++){const q=md(f-4,8);if(q>6)continue;const a=-.95+(rnd(i,1,31)-.5)*1.7,v=20+rnd(i,2,31)*24,t=(q+1)/7,z=1-(1-t)**3,x=mx+cos(a)*v*z,y=my+sin(a)*v*z*.95+t*t*(34+rnd(i,3,31)*34),k=BIT[i%6];o.push([x,y,k]);if((i+q)%3)o.push([x+1,y,k]);else o.push([x,y+1,k])}air(S,o);
    // some of it is still lying about
    S.part([[-50,-1],[-47,0],[30,0],[35,-1],[40,0],[44,-1],[49,0],[-53,0],[25,-1]].flatMap(([a,b],i)=>[[X+a,G+b,BIT[i%6]],[X+a+1,G+b,BIT[i%6]]]));
  }];

  // ================= the poster: a tiger, a hoop, one great leap =================
  FR.circusposter=4;PACE.circusposter=4;TOY.circusposter='drum';
  A.circusposter=[66,84,(S,X,G,room,K)=>{
    const{box}=K,f=K.f,cx=X-3,cy=G-38;
    // a gold frame with bulbs in the corners
    S.part(box(X-29,G-77,59,75,GD),1);S.part(box(X-27,G-75,55,71,CR));
    fill(S,X-25,G-73,X+25,G-6,(x,y)=>{const a=Math.atan2(y-cy,x-cx),k=md(a*12/PI,2)<1,d=hyp(x-cx,y-cy);return y>G-15?null:k?(d<20?'#7a3c9c':'#563284'):d<20?'#4c2a80':'#352062'});
    // the hoop: far side first
    const HX=10.5,HY=20,hoop=(left)=>{fill(S,cx-20,cy-32,cx+20,cy+27,(x,y)=>{const u=x-cx,v=y-cy;if(left!==undefined&&(u<0)!==left)return null;const a=Math.atan2(v/HY,u/HX),d=hyp(u/HX,v/HY),up=max(0,-v/HY),e=(d-1)*13;
        const L=2.4+2.2*abs(sin(a*5+f*PI/4))+up*3*abs(sin(x*.7-f*PI/2));if(abs(e)<1.7)return e<0?CR[1]:md(a*7/PI,1)<.5?CR[2]:GD[3];return e>0&&e<1.7+L?['#fff6c0','#ffd84a','#ff9a2c','#ec5420'][min(3,fl((e-1.7)/L*4))]:e<0&&e>-2.8-.8*sin(a*6+f*PI/2)?'#ff9a2c':null})};
    hoop();
    // the tiger: tail and hind legs still behind the hoop
    const str=(x,y)=>{const q=md(x*.92+y*.5+sin(y*.9)*.8,5.2);return q<1.5?'#5a1c1c':null};
    tube(S,[[cx-12,cy+5],[cx-18,cy+1],[cx-19,cy-6],[cx-15,cy-10]],3.2,TIG);S.part([[-18,1],[-17,1],[-19,-4],[-18,-4],[-15,-10],[-16,-10],[-15,-11]].map(([a,b])=>[cx+a,cy+b,'#5a1c1c']));
    S.limb([cx-9,cy+7],[cx-16,cy+12],6,4,TIG,1).limb([cx-16,cy+12],[cx-20,cy+16],4,3.6,TIG).limb([cx-6,cy+8],[cx-10,cy+14],6,4,TIG,1).limb([cx-10,cy+14],[cx-15,cy+19],4,3.6,TIG);
    S.blob([[cx-7,cy+4,8,6.4,TIG]],1,(x,y)=>y<cy+7?str(x,y):null);hoop(true);
    S.blob([[cx-4,cy+2.4,7,6,TIG],[cx+3,cy,8,6.8,TIG]],1,(x,y)=>y>cy+4.4?CM[2]:str(x,y));
    // front legs reach out
    S.limb([cx+7,cy+3],[cx+15,cy+9],5.4,4.6,TIG,1).blob([[cx+17,cy+10,3.4,2.8,CM]],1);S.limb([cx+8,cy+1],[cx+18,cy+3],5.4,4.6,TIG,1).blob([[cx+20.4,cy+3.4,3.4,2.8,CM]],1);S.part([[11,5],[13,7],[12,1],[14,2],[12,2]].map(([a,b])=>[cx+a,cy+b,'#5a1c1c']));dots(S,'#8c5a4c',[cx+21,cy+5],[cx+23,cy+4],[cx+17,cy+12],[cx+19,cy+11]);
    // the head, proud
    const hx=cx+10,hy=cy-8;for(const q of[-1,1])S.blob([[hx+q*5.6,hy-6,2.8,2.8,TIG]],1).part([[hx+q*5.6,hy-6,'#ffd0c0']]);
    S.blob([[hx,hy,8,7.2,TIG]],1).blob([[hx-3,hy+3,3.4,2.8,CM],[hx+3,hy+3,3.4,2.8,CM]]);for(const q of[-1,1])S.blob([[hx+q*7,hy+1.6,2,2.6,CM]]);
    dots(S,'#5a1c1c',[hx,hy-6],[hx,hy-5],[hx,hy-4],[hx-2,hy-6],[hx+2,hy-6],[hx-2,hy-5],[hx+2,hy-5],[hx-7,hy-1],[hx-6,hy-1],[hx+6,hy-1],[hx+7,hy-1],[hx-7,hy+2],[hx+7,hy+2]);
    dots(S,INK,...(f===3?[[hx-4,hy],[hx-3,hy],[hx+3,hy],[hx+4,hy]]:[[hx-3,hy-1],[hx-3,hy],[hx+3,hy-1],[hx+3,hy]]));if(f!==3)dots(S,'#fff0a0',[hx-4,hy-1],[hx+4,hy-1]);
    dots(S,'#e85a78',[hx-1,hy+2],[hx,hy+2],[hx+1,hy+2]);dots(S,'#8c2438',[hx,hy+3],[hx-1,hy+4],[hx+1,hy+4],[hx,hy+5]);dots(S,'#ffffff',[hx-2,hy+5],[hx+2,hy+5]);
    // sparks, and a ribbon with one word
    twinkle(S,...[[X-20,G-66],[X+21,G-64],[X+20,G-26],[X-21,G-30]][f],1,'#fff0a0');dots(S,'#c8b4ff',[X-22,G-52],[X+22,G-46],[X-14,G-70],[X+12,G-70],[X+22,G-22]);
    fill(S,X-29,G-19,X+29,G-5,(x,y)=>{const u=x-X,d=R(sin(u/29*PI*.5)**2*2.4),j=y-G+19-2+d-0;if(abs(u)>23){const q=abs(u)-23;return j>2&&j<13&&!(q>4&&abs(j-7.5)<q-3)?CR[u<0?1:0]:null}return j<0||j>10?null:j===0||j===10?GD[u<0?3:1]:CM[u<-12?3:u<14?2:1]},1);
    HOME_MORE.deco.text(S,'CIRCUS',X-11,G-15,CR[1]);
    [[X-27,G-75],[X+27,G-75],[X-27,G-24],[X+27,G-24],[X,G-75]].forEach(([x,y],i)=>bulb(S,x,y,(i+f)%2===0,0));
  }];

  // ================= the trapeze: a red panda without a net =================
  FR.trapeze=8;PACE.trapeze=3;TOY.trapeze='sparkle';
  A.trapeze=[96,52,(S,X,G,room,{f})=>{
    const th=sin(f/8*2*PI)*.42,lag=sin(f/8*2*PI-.7)*.5,L=15,RP=['#7a2414','#b8441c','#ec7434','#ffb070'],DK=['#2a1420','#442030','#64303c','#8c4a50'],B=[X+sin(th)*L*1.5,G+1+cos(th)*L];
    // hooks and ropes with a spiral of gold
    for(const q of[-1,1]){S.part([[X+q*9,G,GD[2]],[X+q*9+1,G,GD[1]],[X+q*9,G+1,GD[1]]]);const n=26,o=[];for(let i=0;i<=n;i++){const t=i/n;o.push([X+q*9+(B[0]-X)*t,G+(B[1]-G+q*sin(th)*3)*t,i%4<2?'#fff0dc':'#d08a94'])}S.part(o)}
    const bl=[B[0]-12,B[1]-sin(th)*3.6],br=[B[0]+12,B[1]+sin(th)*3.6];
    // the panda hangs by its hands; the body swings a little later than the bar
    const at=(d,v)=>[B[0]+sin(lag)*d+cos(lag)*v,B[1]+cos(lag)*d-sin(lag)*v];
    const tl=lag*1.6+.9,t0=at(21,-4);{const o=[],T=pxSheet(S.W,S.H);let p=t0;for(let i=0;i<9;i++){const a=PI/2+tl*.75+i*.09,q=[p[0]+cos(a)*2.1-1,p[1]+sin(a)*1.1];T.limb(p,q,5.6-(i>6?i-6:0)*1,5.6-(i>6?i-6:0)*1,i%3===2?['#c88a5c','#f4c48c','#ffe4b8','#fff6e0']:i>7?DK:RP);p=q}T.g.forEach((r,y)=>r.forEach((c,x)=>c&&o.push([x,y,c])));S.part(o,1)}
    for(const q of[-1,1])S.limb(at(20,q*3),at(27,q*3.6-1),4.4,3.6,DK,1);
    S.blob([[...at(16,0),6,6.6,VI]],1);{const[x,y]=at(16,0).map(R);S.map(['..y..','yyYyy','.yyy.','.y.y.'],{y:GD[2],Y:'#ffffff'},x-2,y-1);S.part([[-4,4],[-3,5],[-2,5],[-1,5],[0,5],[1,5],[2,5],[3,5],[4,4]].map(([a,b])=>[x+a,y+b,GD[2]]))}
    for(const q of[-1,1])S.limb(at(12,q*5),at(1,q*7),3.8,3.4,DK,1);
    S.limb(bl,br,2.6,2.6,GD,1);for(const e of[bl,br])S.blob([[...e,1.8,1.8,CR]],1);
    for(const q of[-1,1])S.blob([[...at(0,q*7),2.3,2.2,DK]],1);
    const[hx,hy]=at(7.6,0);for(const q of[-1,1])S.blob([[hx+q*6,hy-4.4,2.8,2.6,CM]],1).part([[hx+q*6,hy-4,DK[1]]]);
    S.blob([[hx,hy,7.6,5.8,RP]],1);for(const q of[-1,1])S.blob([[hx+q*4.6,hy+1.6,2.6,2.4,CM]]).part([[hx+q*3.6,hy-2.6,CM[2]],[hx+q*4.6,hy-2.6,CM[2]]]);S.blob([[hx,hy+2.6,2.8,2,CM]]);
    const E=f===2||f===6;S.part((E?[[-4,0],[-3,-1],[-2,0],[2,0],[3,-1],[4,0]]:[[-3,-1],[-3,0],[3,-1],[3,0]]).map(([a,b])=>[hx+a,hy+b,INK]));S.part([[hx,hy+1.6,INK],[hx-1,hy+3,'#b8445c'],[hx,hy+3.4,'#b8445c'],[hx+1,hy+3,'#b8445c']]);
    // two bulbs on the ceiling, and a glint where it has been
    bulb(S,X-20,G+2,f%4<2);bulb(S,X+20,G+2,f%4>1);const s=[[34,16],[30,8],[0,0],[-30,8],[-34,16],[-30,24],[0,0],[30,24]][f];if(s[0])twinkle(S,X+s[0],G+s[1],1,GD[2]);
  }];

  // ================= toffee apples on a little stand =================
  FR.toffeeapples=4;PACE.toffeeapples=6;TOY.toffeeapples='pop';
  A.toffeeapples=[36,36,(S,X,G,room,{f})=>{
    const TA=['#7a0c24','#c81c34','#f43c44','#ff9a88'];
    const TOF=['#8a4410','#d07c20','#f8b440','#ffe89c'],CH=['#381430','#5c2440','#8c4058','#d08c8c'];
    const apple=(x,y,k,c=TA)=>{S.part([-3,-4,-5,-6,-7].flatMap(j=>[[x,y+j-1,j<-6?'#ffffff':'#fff0d0'],[x+1,y+j-1,'#d8a878']]),1);S.blob([[x-1.4,y,3.4,3.8,c],[x+1.4,y,3.4,3.8,c]],1);dots(S,'#ffffff',[x-3,y-2],[x-2,y-2],[x-3,y-1]);
      if(k)S.part([[-2,2,'#ffe27a'],[0,1,'#8ae0ff'],[2,2,'#ffffff'],[1,-1,'#ffe27a'],[3,0,'#ff9ac0'],[-1,3,'#ffffff']].map(([a,b,q])=>[x+a,y+b,q]))};
    apple(X-6,G-21,0,TOF);apple(X+5,G-21,1,CH);
    fill(S,X-13,G-17,X+13,G-15,(x,y)=>GD[y===G-17?3:y===G-16?2:0],1);
    apple(X-11,G-13,0);apple(X,G-13,1);apple(X+10,G-13,0,TOF);
    // the tray, striped like the tent, with bulbs
    fill(S,X-16,G-11,X+16,G,(x,y)=>{const j=y-G+11,w=15.6-(j>2?(j-2)*.32:0),u=(x-X)/w;if(abs(u)>1)return null;if(j<2)return GD[j?1:3];if(j===11)return GD[0];if(j===10)return GD[2];const k=(u+1)*3.5,q=fl(k);return(q%2?CM:CR)[k-q<.25?3:k-q<.75?2:1]},1);
    for(let i=0;i<4;i++){const x=X-11+i*7+(i>1?1:0);bulb(S,x,G-5,(i+f)%2===0)}
    const s=[[X-8,G-26],[X+3,G-17],[X+8,G-27],[X-13,G-17]][f];twinkle(S,...s,1,'#ffe8c0');
  }];

  // the air: paper confetti turning as it falls, and glints from the bulbs
  {
    const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k]));
    HOME_MORE.airs.circus={way:'fall',n:20,t:240,a:.95,blink:1,pics:[pic(['aa','ab'],{a:'#ff6a7c',b:'#c02c48'}),pic(['..b..','..a..','bawab','..a..','..b..'],{a:'#fff0a0',b:'#ffb840',w:'#ffffff'}),pic(['aab'],{a:'#fff4de',b:'#e8c8b8'}),pic(['.a','ab','b.'],{a:'#ffd84a',b:'#e09a2c'}),pic(['aa','bb'],{a:'#b49cf4',b:'#7c5cd0'}),pic(['.a.','awa','.a.'],{a:'#ffc850',w:'#ffffff'}),pic(['ab','.a'],{a:'#8ae0ff',b:'#4aa8dc'})]};
  }
}
