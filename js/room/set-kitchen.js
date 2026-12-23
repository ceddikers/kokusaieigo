'use strict';
// The giant's kitchen (12/23): the room. kitchenwall, kitchenfloor, pizzarug, hotdogbed, stovelamp, stoneoven, spicerack, copperpans, jumpingtoast and the air.
// Colours as in js/wear/set-kitchen.js: cream and copper, tomato red, a little teal, and the amber of a stove flame for the glow.
{
  const art=HOME_MORE.art,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,WALL=HOME_MORE.fill,{PI,sin,cos,round:R,floor:F,ceil,abs,hypot:hyp,max,min,sqrt,pow,atan2}=Math,rad=PI/180;
  const{fill,poly,dots,air,tube,twinkle}=HOME_MORE.tools,{rnd,smo,md,dith,persp}=HOME_MORE.pat;
  const CR=['#b48a74','#e6ccac','#fff4de','#ffffff'],CU=['#5e1e24','#b24a36','#f08c5e','#ffcaa4'],TO=['#84142a','#cc2c30','#f4583e','#ffa07c'],TE=['#12505a','#1f8a88','#4cc4b0','#b4f4dc'],FL=['#e8481c','#ff8c24','#ffc944','#fff6c4'],
    WD=['#6a3c28','#a4683c','#d69c5c','#f8d498'],IR=['#1d1a2a','#34314a','#58557a','#a8a6c6'],ST=['#5c6484','#98a4c0','#d6deee','#ffffff'],LF=['#1c6a44','#36984c','#6cc858','#c8f08a'],BU=['#9c5428','#d48c44','#f4bc6c','#ffe6b0'],CH=['#d88a1c','#ffbe38','#ffe07c','#fff8d0'],BR=['#7e3030','#b4543e','#d87c58','#f4ac84'],INK='#33203a';
  // light on something round: u from -1 (left) to 1
  const lit=(r,u)=>u<-.84?r[1]:u<-.52?r[3]:u<.2?r[2]:u<.72?r[1]:r[0];
  // something turned on a wheel: prof [[0-1 down, half width],...]; paint(u,t,x,y) may give its own colour
  const lathe=(S,x,y0,y1,prof,r,paint,sep=1)=>{const m=max(...prof.map(p=>p[1]))+1;return fill(S,x-m,y0,x+m,y1,(i,j)=>{const t=(j-y0)/max(1,y1-y0);let k=0;while(k<prof.length-2&&t>prof[k+1][0])k++;const[a,b]=prof[k],[c,d]=prof[k+1],q=max(0,min(1,(t-a)/(c-a||1))),w=b+(d-b)*q*q*(3-2*q),u=(i-x)/max(.5,w);if(abs(u)>1)return null;const z=paint&&paint(u,t,i,j);return z===undefined||z===null||z===false?lit(r,u):z},sep)};
  // a fire standing on (x,y): tongues [offset, width, height]; f of n pictures
  const fire=(S,x,y,l,f,n,r=FL,sep=1)=>{const m=new Map(),w=f/n*2*PI;l.forEach(([a,wd,h0],i)=>{const h=h0*(1+.13*sin(w+i*1.9)),X=x+a;for(let j=0;j<h;j++){const t=j/h,hw=wd/2*(t<.28?.76+t*.86:pow((1-t)/.72,.8)),c=X+sin(w+i*2.3-t*3.2)*t*wd*.28;
      for(let p=ceil(c-hw);p<=c+hw;p++){const d=abs(p-c)/max(.6,hw),q=d*d*.7+t*.95,k=q<.36?3:q<.74?2:q<1.04?1:0,id=p+','+R(y-j),o=m.get(id);if(!o||o[3]<k)m.set(id,[p,R(y-j),r[k],k])}}});return S.part([...m.values()].map(q=>q.slice(0,3)),sep)};
  const still=(w,h,draw)=>{let g;return(x,y)=>{if(!g){const S=pxSheet(w,h);draw(S);g=S.done()}const r=g[y];return r&&r[x]||null}};
  const ging=(x,y,s=2)=>{const a=md(x,8)<4,b=md(y,6)<3;return a&&b?TO[s>1?2:1]:a||b?(s>1?'#ffb09c':'#e88880'):s>1?'#fff8ec':'#ecd8c4'};

  // ================= the wall: the giant's shelf. A plate is as high as a door =================
  const W=480,SH=60;
  const shelf=still(W,82,S=>{
    const glaze=(x,yb,w,h,r,f)=>lathe(S,x,yb-h,yb,[[0,w],[1,w]],r,f);
    // the window: frost in its corners, a village at night far below, no bigger than a matchbox
    {const x0=146,x1=228,y0=5,y1=SH-1,sky=['#223a78','#2f5496','#4878b4','#78a8d0','#b4d4e4'];fill(S,x0,y0,x1,y1,(x,y)=>{const e=min(x-x0,x1-x,y-y0,y1-y),tl=min(x-x0,y-y0)<=e;if(e<1)return tl?'#ffffff':CR[0];if(e<4)return tl?CR[2]:CR[1];if(e<5)return CR[0];
        const mx=abs(x-(x0+x1)/2);if(mx<2)return mx<1?CR[2]:x<187?CR[3]:CR[1];if(abs(y-29)<1.6)return y<29?CR[3]:y>29?CR[1]:CR[2];
        const px=x<187?x-x0-5:x1-5-x,py=y<29?y-y0-5:y1-5-y,fr=px+py*1.1+3*sin(px*1.7)+2*sin(py*2.1);if(fr<6)return'#ffffff';if(fr<9)return(x+y)%2?'#e8f8ff':'#c4e4f4';
        const hill=49+2.6*sin(x*.09+1)+1.4*sin(x*.21),h2=43+4*sin(x*.06+4);
        for(const[a,b,w,h]of[[159,51,6,5],[169,49,5,4],[178,51,6,5],[197,50,6,5],[207,48,5,4],[215,51,6,5]]){const u=x-a,v=b-y;if(v>=0&&v<h&&u>=0&&u<w)return u===2&&v>0&&v<3?FL[3]:u===3&&v>0&&v<3?FL[2]:'#8c5a5a';if(v>=h&&v<h+4&&abs(u-(w-1)/2)<=(w/2+1-(v-h)*.9))return v===h?'#d8e8f8':'#ffffff';if(u===w-2&&v>=h+2&&v<h+5)return'#6a4458'}
        if(y>hill)return y>hill+4?'#e4f0fa':'#ffffff';if(y>h2)return'#a8c4e0';if(hyp(x-214,y-15)<4.4)return hyp(x-212,y-14)<4?'#ffffff':'#fff0c0';if(rnd(x,y,91)>.985)return'#ffffff';return sky[max(0,min(4,F((y-8)/8+dith(x,y)*.7)))]},1);
      // a string of dried things over it
      }
    // plates that stand on their edge: cream with a teal picture, tomato red, cream with copper
    const plate=(x,r,c,mid)=>fill(S,x-r,SH-2*r,x+r,SH,(i,j)=>{const u=i-x,v=j-SH+r,d=hyp(u,v)/r;if(d>1)return null;const L=-u*.6-v*.8;if(d>.92)return L>0?'#ffffff':c[0];if(d>.84)return c[1];if(d>.7){const a=md(atan2(v,u)/PI*9,1);return a<.5&&d<.8&&d>.74?c[1]:L>0?'#ffffff':CR[2]}if(d>.64)return CR[1];return mid(u,v,d,L)||(L>-r*.2?'#fffaf0':CR[2])},1);
    plate(104,25,[TE[0],TE[1]],(u,v)=>{ // a fish on it
      const p=u+2,q=hyp(p/9,v/5.4);if(q<=1)return hyp(p+5,v+1.4)<1?INK:q>.8?TE[0]:md(p+abs(v)*.5,3)<1&&p>-3?TE[1]:TE[2];if(p>7&&p<13&&abs(v)<(p-6)*.8)return TE[1];return abs(v-10)<1&&md(u,6)<3||abs(v+10)<.6&&md(u,5)<2?TE[2]:null});
    plate(254,23,[TO[0],TO[2]],(u,v)=>{const a=atan2(v,u),q=hyp(u,v);return q<2.4?FL[2]:q<8.6*(.6+.4*abs(cos(a*2.5)))?TO[q<5?1:2]:q>11&&q<12.4&&md(a*4,1)<.5?LF[1]:null});
    // a tower of bowls and plates
    {let y=SH;for(const[w,h,r]of[[19,6,[CR[0],CR[1],CR[2],CR[3]]],[19,5,TE],[18,5,[CR[0],CR[1],CR[2],CR[3]]],[17,5,TO],[14,9,[CR[0],CR[1],CR[2],CR[3]]],[12,8,CU]]){const y0=y-h;lathe(S,296,y0,y,[[0,w],[.25,w],[1,w*.6]],r,(u,t)=>t<.2?(u<.3?'#ffffff':r[2]):t>.3&&t<.5&&w>13?r[1]:null);y=y0+1}
      // a mouse hole's owner looks over the top
      const my=y-4;S.blob([[296,my+1,5,4.4,['#7c5a6c','#aa8894','#d8bfc0','#f8ece6']],[291,my-3,2.6,2.8,['#7c5a6c','#aa8894','#d8bfc0','#f8ece6']],[301,my-3,2.6,2.8,['#7c5a6c','#aa8894','#d8bfc0','#f8ece6']]],1);S.part([[291,my-3,'#ff9ea4'],[301,my-3,'#ff9ea4'],[294,my,INK],[298,my,INK],[296,my+2,'#ff6c88']]);lathe(S,296,y,y+7,[[0,12],[.25,12],[1,8]],CU,(u,t)=>t<.2?'#fff0dc':null)}
    // the kettle, copper, as big as a hut
    {const x=42;tube(S,[[x-13,24],[x-11,12],[x,8],[x+11,12],[x+13,24]],3,IR);tube(S,[[x-7,9],[x,8],[x+7,9]],4.4,WD);tube(S,[[x+17,48],[x+25,40],[x+27,31],[x+32,28]],5.6,CU);
      lathe(S,x,22,SH,[[0,9],[.14,12],[.55,22],[.8,22],[1,18]],CU,(u,t)=>t>.95?CU[0]:t<.05?CU[3]:t>.13&&t<.17?CU[0]:u>-.66&&u<-.5&&t>.25&&t<.8?'#ffffff':t>.84&&t<.88?CU[u<0?2:1]:null);lathe(S,x,18,22,[[0,3],[1,9]],CU);S.blob([[x,16,2.6,2.6,TO]],1);
      S.part([[34,40],[46,36],[52,46],[40,50],[30,48]].map(([a,b])=>[a,b,CU[3]]))}
    // jars: long pasta, sweets, honey with the light behind it
    const jar=(x,w,h,inner,lid,lab)=>{lathe(S,x,SH-h,SH,[[0,w-2],[.08,w],[1,w]],ST,(u,t,i,j)=>u<-.94?'#e4f4f4':u>.94?'#8cb4bc':u>-.8&&u<-.66&&t>.1&&t<.9?'#ffffff':t<.16?'#d8ecec':t>.97?'#8cb4bc':inner(u,t,i,j)||'#cfe6e4');lathe(S,x,SH-h-6,SH-h,[[0,w-1],[1,w-1]],lid,(u,t)=>t<.2?lid[3]:t>.7?lid[0]:null);if(lab)fill(S,x-w*.55,SH-h*.5,x+w*.55,SH-h*.5+9,(i,j)=>j<SH-h*.5+1?'#ffffff':lab(i-x,j-R(SH-h*.5))||'#fff4de',1)};
    jar(338,11,44,(u,t,i)=>t>.24?[CH[1],CH[2],'#f0c868',CH[3]][md(i*7,4)]:t>.2&&md(i,3)?CH[2]:null,WD);
    jar(366,14,30,(u,t,i,j)=>{if(t<.28)return null;const a=md(i+(F(j/5)%2)*3,6)-3,b=md(j,5)-2.5,k=F(rnd(F((i+(F(j/5)%2)*3)/6),F(j/5),92)*4),c=[TO[2],TE[2],FL[2],'#ff9cb4'][k];return hyp(a,b)<2.6?(a+b<-2.9?'#ffffff':c):'#e8e0d8'},CU);
    jar(456,13,32,(u,t,i,j)=>t>.2?(hyp(u+.1,t-.62)<.5?FL[3]:t<.26?FL[3]:u>.4?FL[1]:FL[2]):null,TO,(a,b)=>['..kyk..','.w.kyk.','ww.yky.','...kyk.'][b-2]&&{k:INK,y:FL[2],w:'#a8d8e8'}[['..kyk..','.w.kyk.','ww.yky.','...kyk.'][b-2][R(a)+3]]||null);
    // the cook book, open like the roof of a house; its ribbon hangs down
    {const x=410;for(const s of[-1,1])poly(S,[[x,SH-37],[x+s*21,SH-33],[x+s*24,SH],[x,SH]],TO[s<0?2:1],1);for(const s of[-1,1])poly(S,[[x,SH-35],[x+s*19,SH-32],[x+s*22,SH-2],[x,SH-2]],(i,j)=>{const u=abs(i-x),b=j-SH+30;if(u<1.4)return CR[0];if(u<4)return CR[1];if(s<0){if(b>0&&b<12){const q=hyp((i-x+11)/6.4,(b-6)/5);return q<1?(q>.8?BU[0]:b<4?TO[2]:md(i*3+b*5,7)<2?LF[1]:CH[1]):null||'#fffaf0'}return b>14&&md(b,3)===0&&u<18&&u>5?'#c8a898':'#fffaf0'}return b>1&&md(b,3)===0&&u>5&&u<18-(b%2)*3?'#c8a898':'#fff4de'},1);S.part([0,1,2,3,4,5,6,7,8].map(j=>[x+1+(j>5?1:0),SH-1+j,TO[j%4===3?1:2]]))}
    // cups in a row, and a small teapot
    const cup=(x,r,c)=>{tube(S,[[x+7,SH-9],[x+11,SH-9],[x+11,SH-5],[x+6,SH-3]],1.6,r);lathe(S,x,SH-12,SH,[[0,8],[.3,8],[.8,6],[1,4]],r,(u,t)=>t<.09?'#ffffff':t>.3&&t<.45?c:null)};
    cup(76,CR,TO[2]);cup(132,TE,TE[3]);lathe(S,132,SH-22,SH-11,[[0,7.4],[.3,7.4],[1,4]],CR,(u,t)=>t<.1?'#ffffff':t>.35&&t<.5?TO[2]:null);cup(270+4,CR,TE[1]);
    {const x=8;for(const o of[0,W]){tube(S,[[x+o+12,SH-10],[x+o+18,SH-17],[x+o+20,SH-21]],3.4,TE);S.blob([[x+o,SH-11,13,11,TE]],1,(i,j)=>{const a=md(i-x-o+2,8)-3,b=md(j-SH,7)-3;return hyp(a,b)<1?'#ffffff':null});S.blob([[x+o,SH-22,7,3,TE],[x+o,SH-26,2,2,TO]],1)}}
    // the shelf: one plank, its edge lit, a paper frill, two copper brackets
    fill(S,0,SH,W-1,SH+6,(x,y)=>y===SH?WD[3]:y===SH+6?WD[0]:y===SH+5?WD[1]:md(x+(y*17),53)<9?WD[1]:md(x,120)===61?WD[0]:WD[2]);
    fill(S,0,SH+7,W-1,SH+14,(x,y)=>{const a=md(x,12)-5.5,e=4+3*sqrt(max(0,1-(a/6)**2)),j=y-SH-7;if(j>e)return null;return j>e-1.2?TO[2]:hyp(a,j-2.6)<1.3?'#e0b8a4':j===0?CR[1]:'#fffaf0'},1);
  });
  HOME_MORE.view.kitchenwall=1;
  WALL.kitchenwall=(x,y)=>{const i=md(x-480+W/2,W),s=y<82?shelf(max(2,min(W-3,i)),y):null;if(s)return s;
    // cream tiles; a few carry a small flower
    const a=md(i,20),b=md(y+3,16),I=F(i/20),J=F((y+3)/16),k=rnd(I,J,93);if(a===0||b===0)return y>74?'#d8bc9c':'#dcc4a6';if(a===1||b===1)return'#fff8e8';if(a===19||b===15)return'#e8d2b4';
    const u=a-10,v=b-8,q=hyp(u,v);if(k>.88){if(q<1.2)return'#f4b464';if(q<4.6*(.5+.5*abs(cos(atan2(v,u)*2))))return y>74?'#9cd0c0':'#8cccbc';if(abs(u)+abs(v)>12.4)return'#b8dccc'}
    if(a<5&&b<4&&a+b<7)return'#fffaf0';return y>74?(k>.5?'#f2e0c4':'#eedabc'):k>.5?'#f8e8ce':'#f4e2c6'};

  // ================= the floor: a counter of end-grain wood; flour lies on it like the first snow =================
  WALL.kitchenfloor=(x,y,d)=>{const p=persp(x,d),a=p.u*.62+40,b=p.v*.62+40,J=F(b),A=a+md(J,2)*.5,I=F(A),u=A-I,v=b-J,k=rnd(I,J,95),px=p.pu*.62,py=p.pv*.62;
    // flour, in drifts
    const f=smo(a*.9+3,b*.9,96)*.72+smo(a*3,b*3,97)*.28+dith(x,y)*.1;
    const base=k<.25?['#d8a468','#cc965a']:k<.5?['#e4b478','#d8a66a']:k<.75?['#dcac70','#d09e62']:['#e8bc84','#dcae74'];
    if(f>.76)return f>.84?'#fbeed8':'#f6e2c4';if(f>.71)return'#ecca9c';
    if(v<py*1.05||u<px*.9)return'#a86c40';if(v>1-py*1.1)return'#c08850';if(v<py*2.1)return'#f4cc94';
    const cx=rnd(I,J,98)*1.6-.3,cy=rnd(I,J,99)*1.6-.3,q=hyp(u-cx,v-cy)*5+smo(u*4+k*9,v*4,94)*.5;
    // now and then a crumb, a grain of rice
    const g=rnd(F(a*9),F(b*9),90);if(g>.994)return'#fffdf4';if(g<.004)return'#b4703c';
    return base[md(q,1)<.3?1:0]};

  // ================= the rug: a pizza on its board, one slice already on the way =================
  HOME_MORE.rug.pizzarug=(u,v,r,a)=>{
    if(r>.975)return u*.5+v<0?WD[3]:WD[0];
    const N=8,A0=.62,SL=2*PI/N,sx=cos(A0+SL/2)*.14,sy=sin(A0+SL/2)*.14,ins=(x,y)=>md(atan2(y,x)-A0,2*PI)<SL;
    const TOP=[[-.5,-.28,.125,0],[-.12,-.5,.125,0],[.34,-.46,.12,0],[-.58,.2,.12,0],[-.22,.5,.125,0],[.16,.56,.11,0],[-.2,.02,.12,0],[.52,-.12,.12,0],[.42,.27,.12,0],[-.36,-.6,.1,1],[.12,-.24,.12,1],[-.42,-.02,.09,1],[-.48,.5,.1,1],[.02,.3,.11,1],[.6,.38,.06,3],[.62,-.38,.05,3],[-.72,-.08,.05,3],[-.02,-.72,.05,3],[-.34,.26,.05,3],[.3,-.68,.09,2],[-.66,-.42,.09,2],[.24,.04,.1,2],[-.04,.72,.09,2],[-.7,.4,.08,2],[.28,.5,.07,2]];
    const pizza=(x,y)=>{x*=1.04;y*=1.04;const q=hyp(x,y),b=atan2(y,x),e=q+.014*sin(b*9)+.01*sin(b*17+1);if(e>.88)return null;
      if(e>.755){const L=x*.5+y,z=(e-.755)/.125;if(smo(x*9+7,y*9,87)>.76)return z<.7?'#a85a2c':'#8c4424';return z>.86?BU[L>0?0:1]:z>.62?BU[L>0?1:2]:z>.24?(L<-.1?BU[3]:BU[2]):BU[1]}
      if(e>.715)return TO[1];
      // the slices
      const s=md(b-A0,SL),cut=min(s,SL-s)*q;if(cut<.011&&q>.03)return'#c8641c';
      let t=null;for(const[tx,ty,R0,k]of TOP){const X=x-tx,Y=y-ty,h=hyp(X,Y)/R0;
        if(k===0&&h<1){t=h>.84?(X*.5+Y<0?TO[2]:TO[0]):hyp(X*9+tx*5,md(Y*22+X*7,1.4)-.7)<.5?'#ffa888':X*.5+Y<-R0*.4?TO[3]:TO[2]}
        if(k===1&&h<1){t=h>.8?'#ecd8a8':X+Y<0?'#ffffff':'#fff4dc'}
        if(k===2){const c=cos(tx*9),n=sin(tx*9),p=X*c+Y*n,m=-X*n+Y*c;if(abs(p)<R0&&abs(m)<R0*.42*(1-(p/R0)**2))t=abs(m)<.008?LF[3]:m<0?LF[2]:LF[1]}
        if(k===3&&h<1.1)t=h<.42?CH[1]:X+Y<-.02?'#6a5478':'#34284a'}
      if(t)return t;const c=smo(x*6+3,y*6+5,88);return c>.7?CH[3]:c>.42?CH[2]:c>.2?'#ffd058':'#f8b03c'};
    // the slice that has been pulled out
    const X=u-sx,Y=v-sy;if(ins(X,Y)){const c=pizza(X,Y);if(c)return c}
    if(ins(u,v)){ // threads of cheese over the gap
      const m=md(a-A0,SL),q=min(m,SL-m)*r;if(r>.24&&r<.62){const z=md(r*8+sin(m*9)*.25,1);if(z<.3&&(q<.07||z<.26&&r<.45))return z<.14?CH[3]:CH[1]}
      if(r<.76)return q<.03?'#7c4828':'#a8703f'}
    else{const c=pizza(u,v);if(c)return c}
    // the board
    return md(u*5+v*.8,1)<.06?WD[1]:u*.5+v<-.5?WD[3]:WD[2]};

  // ================= the bed: a hot dog, and in it a long sleeper =================
  FR.hotdogbed=6;PACE.hotdogbed=7;TOY.hotdogbed='pop';GLOW.hotdogbed={c:'#ffd070',y:66,r:46};
  art.hotdogbed=[118,104,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,br=sin(w)*.9;
    // a stick with an olive and a flag; another whose tomato is a lamp
    S.limb([X+44,G-20],[X+44,G-92],2,2,WD);{const o=[];for(let i=0;i<17;i++){const d=R(sin(i*.5-w)*1.3*min(1,i/5)),k=cos(i*.5-w);for(let j=0;j<11;j++)if(!(i>13&&abs(j-5)<i-13))o.push([X+42-i,G-95+j+d,j<1||j>9?(k>0?TE[2]:TE[1]):hyp(i-7,j-5)<2.6?FL[2]:k>.3?'#ffffff':CR[2]])}S.part(o,1)}S.blob([[X+44,G-94,2,2,FL]],1);
    S.blob([[X+44,G-78,6,5.4,['#3c6a2c','#6c9c34','#a4cc4c','#e0f48c']]],1);S.blob([[X+42,G-78,1.6,1.8,TO]]);
    S.limb([X-45,G-20],[X-45,G-86],2,2,WD);
    // the back half of the bun is the headboard
    fill(S,X-52,G-70,X+52,G-20,(x,y)=>{const u=(x-X)/52,t=G-68+9*pow(abs(u),3)+3*u*u,e=sqrt(max(0,1-pow(abs(u),7)));if(y<t+(1-e)*30||abs(u)>1)return null;const d=y-t-(1-e)*30;if(rnd(F(x/2),F(y/2),86)>.965&&d>3&&d<26)return'#fff4d0';return d<2?BU[2]:d<8+3*sin(x*.13)?(u<.5?BU[3]:BU[2]):d<18+2*sin(x*.1+2)?BU[2]:BU[1]},1);
    // salad
    const leaf=(y,h,r,p)=>fill(S,X-54,y-h-4,X+54,y+8,(x,j)=>{const u=(x-X)/54,e=y-h+3*sin(x*.52+p)+1.6*sin(x*1.3+p*2)+6*pow(abs(u),4);if(j<e||abs(u)>1)return null;return j<e+1.4?r[3]:cos(x*.52+p)>.35?r[1]:md(x*2+j,9)<1?r[3]:r[2]},1);
    leaf(G-40,8,LF,0);
    // the sausage is the mattress: it bends up at the ends
    const sy=x=>G-37-9*pow(abs((x-X)/57),2.6);
    fill(S,X-57,G-64,X+57,G-18,(x,y)=>{const u=(x-X)/57,c=sy(x),q=abs(u)>.8?sqrt(max(0,1-((abs(u)-.8)/.2)**2)):1,v=(y-c)/(12*q);if(!q||abs(v)>1)return null;const s=['#7c2226','#b83c2e','#e4643c','#ff9c68'];
      if(v<-.5&&v>-.72&&abs(u)<.93&&md(x,37)>3)return'#ffd8b0';if(md(x+y*.6,23)<2.4&&abs(v)<.8)return v<.2?'#9c2c28':s[0];return v<-.3?s[3]:v<.25?s[2]:v<.7?s[1]:s[0]},1);
    // pillow: a slice of white cheese bread
    {const P=['#d0a8a8','#f4dcd0','#fffaf2','#ffffff'];S.blob([[X-34,G-55,14,6,P],[X-38,G-58,8,5,P]],1)}
    // the sleeper: a dachshund, long as a sausage himself
    const DG=['#5c2c28','#8c4a34','#b8704a','#e4a470'],hx=X-28,hy=G-64-br*.5;
    S.limb([X+36,G-52],[X+48,G-56-(f===2||f===4?3:0)],4,1.6,DG,1);
    S.limb([X-14,G-55-br*.4],[X+34,G-53-br*.4],15+br,13,DG,1);
    // blanket: a slice of cheese, soft and warm, its corners hang over the edge
    fill(S,X-9,G-72,X+34,G-24,(x,y)=>{const u=(x-X-12)/21,t=G-63-br*.8+1.6*u*u+2*sin(u*3),h=u<-.05?G-41+(u+1)*14:G-27.4-(u+.05)*14;if(abs(u)>1||y<t||y>h)return null;for(const[a,b,r]of[[2,G-54,3.2],[20,G-50,3.8],[11,G-41,2.8],[27,G-57,2],[-3,G-48,2]]){const q=hyp(x-X-a,(y-b)*1.1);if(q<r)return q<r-1.1?'#d88a1c':x-X-a+(y-b)<0?'#c87818':CH[3]}if(y>h-1.6)return CH[0];if(y<t+1.6)return CH[3];return y>G-48+2*sin(x*.2)?CH[1]:CH[2]},1);
    // mustard, in one go from end to end
    {const o=[];for(let x=X-52;x<=X+52;x++){const u=x-X;if(u>-10&&u<33)continue;const y=sy(x)-1+R(4.4*(2*abs(md(u/13,1)*2-1)-1)*min(1,(54-abs(u))/8));for(let j=-2;j<=2;j++)o.push([x,y+j,j<-1?FL[3]:j<1?'#ffd42c':j<2?'#f4ac1c':'#c87818'])}S.part(o,1)}
    // his head, on the pillow: long nose, ears like slices of ham
    S.limb([hx-2,hy+4],[hx-14,hy+7],9,5.4,DG,1);S.blob([[hx,hy+2,8.4,7.6,DG]],1);S.blob([[hx-15,hy+6,2.4,2,['#1c1424','#33203a','#5c4460','#c8b8cc']]],1);
    S.part([[-7,2],[-6,3],[-5,3],[-4,2]].map(([a,b])=>[hx+a,R(hy)+b,INK]));S.part([[-12,9],[-11,10],[-10,10],[-9,10],[-8,9]].map(([a,b])=>[hx+a,R(hy)+b,'#5c2c28']));S.part([[-5,6],[-4,6],[-3,6]].map(([a,b])=>[hx+a,R(hy)+b,'#ff9c88']));S.part([[-6,-2],[-5,-3],[-4,-3]].map(([a,b])=>[hx+a,R(hy)+b,DG[3]]));
    S.blob([[hx+4,hy+5+(f===3?-1:0),5,8,['#4a2024','#6c342c','#94503a','#b8704a']]],1);
    // he sleeps in his chef's hat
    S.blob([[hx+1,hy-10,4.4,3.6,CR],[hx+7,hy-9,4,3.4,CR],[hx+4,hy-12,4.4,3.6,CR]],1);S.part(fillbox(hx,R(hy)-7,9,3).map(([x,y])=>[x,y,y===R(hy)-7?CR[2]:TO[x<hx+4?2:1]]),1);
    // the lamp: a cherry tomato with a light in it
    S.blob([[X-45,G-83,7,6.6,TO]],1,(x,y,t,u,v)=>{const q=hyp(u,v+.05);return q<.34+.06*sin(w)?'#fffbe0':q<.6?FL[2]:q<.8?FL[1]:null});S.part([[-3,-7],[-1,-8],[0,-7],[1,-8],[3,-7],[0,-9],[-2,-7],[2,-7],[-4,-6],[4,-6]].map(([a,b])=>[X-45+a,G-83+b,LF[abs(a)>2?1:2]]),1);
    leaf(G-23,5,LF,2);
    // the front half: its cut edge is pale and full of holes
    fill(S,X-54,G-34,X+54,G-3,(x,y)=>{const u=(x-X)/54,t=G-26-7*pow(abs(u),3),low=G-3-10*pow(abs(u),5);if(abs(u)>1||y<t||y>low)return null;const d=y-t,q=(y-t)/(low-t);if(d<4)return d<1?'#ffffff':rnd(x>>1,y,85)>.8?BU[2]:'#fff0c8';if(d<5)return BU[1];return q<.42+.05*sin(x*.14)?(u<.3?BU[3]:BU[2]):q<.72?BU[2]:q<.9?BU[1]:BU[0]},1);
    // and all of it lies in a paper boat
    fill(S,X-50,G-15,X+50,G,(x,y)=>{const j=y-G+15,u=(x-X)/(49-j*.5),t=2.4*pow(abs(u),2)*-1+2.4;if(abs(u)>1||j<t)return null;return j<t+1?'#ffffff':ging(x-X+j*(u<0?-.4:.4)+100,y-G+60,u<.45?2:1)},1);
    const z=[[0,0],[1,-3],[2,-6],[2,-9],[3,-12],[0,0]][f];if(f<5)air(S,['zzz','..z','.z.','zzz'].flatMap((r,j)=>[...r].flatMap((c,i)=>c==='z'?[[hx-15+z[0]+i,hy-8+z[1]+j,'#ffffff']]:[])));
    twinkle(S,...[[X-54,G-93],[X-34,G-90],[X+18,G-76]][f>>1],1+f%2,FL[2]);
  }];
  function fillbox(x,y,w,h){return Array.from({length:w*h},(_,i)=>[x+i%w,y+F(i/w)])}

  // ================= the light: a flame that lives on a gas ring, and toasts a marshmallow for you =================
  FR.stovelamp=6;PACE.stovelamp=4;TOY.stovelamp='sparkle';GLOW.stovelamp={c:['#ffc060','#ffb048'],y:58,r:54};
  art.stovelamp=[60,94,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,s=sin(w),blink=f===4;
    // the gas bottle: teal, a cream band with a flame on it
    lathe(S,X,G-38,G-3,[[0,5],[.12,10],[.24,13],[1,13]],TE,(u,t,x,y)=>{if(t>.36&&t<.8){const a=x-X,b=y-G+18;if(t<.39||t>.77)return TO[u<.2?2:1];return hyp(a,b-2)<3.4||b<0&&b>-6&&abs(a-b*.12)<(b+6)*.5?(hyp(a,b-3)<1.7?FL[3]:FL[1]):u<-.8?CR[1]:u<.4?CR[2]:CR[1]}return t>.94?TE[0]:null});
    lathe(S,X,G-4,G,[[0,11],[1,12]],IR);
    // valve and its red wheel, a copper pipe up to the burner
    lathe(S,X,G-48,G-37,[[0,3],[.5,3],[.7,5],[1,5]],CU);S.limb([X+4,G-42],[X+10,G-42],2.4,2.4,CU,1);S.blob([[X+12,G-42,2.6,5,TO]],1);
    // the burner: a copper bowl, an iron crown with holes, four arms
    lathe(S,X,G-55,G-47,[[0,17],[.35,16],[1,4]],CU,(u,t)=>t<.12?'#fff0dc':null);
    // the far flames, then himself, then the near flames
    const ring=(l,y)=>fire(S,X,y,l,f,6,['#1f8a88','#2cb4c0','#8cecdc','#ffffff']);ring([[-13,4,7],[-8,4,8],[8,4,8],[13,4,7]],G-55);
    const fx=X+s*.7;fire(S,fx,G-55,[[0,23,30],[-8,9,20],[8.4,9,22],[-3.4,8,28]],f,6);
    fill(S,fx-12,G-80,fx+12,G-54,(x,y)=>{const q=hyp((x-fx)/8.6,(y-G+65)/9);return q<1?(q<.72?'#fffbe4':FL[3]):null});
    const ex=R(fx),ey=G-67-(f%3===1?1:0);for(const d of[-4,3])S.part(blink?[[ex+d,ey+2,INK],[ex+d+1,ey+2,INK]]:[[ex+d,ey,INK],[ex+d+1,ey,INK],[ex+d,ey+1,INK],[ex+d+1,ey+1,INK],[ex+d,ey+2,INK],[ex+d+1,ey+2,INK],[ex+d,ey,'#ffffff']]);
    S.part([[-2,4],[-1,5],[0,5],[1,5],[2,4]].map(([a,b])=>[ex+a,ey+b,'#a83420']));S.part([[-1,4],[0,4],[1,4]].map(([a,b])=>[ex+a,ey+b,'#ff7a5c']));S.part([[-7,3],[-6,3],[-6,4],[6,3],[7,3],[6,4]].map(([a,b])=>[ex+a,ey+b,'#ffa060']));
    ring([[-10.6,4,6],[-5.4,4,5],[0,4,5],[5.4,4,5],[10.6,4,6]],G-54);
    fill(S,X-16,G-55,X+16,G-52,(x,y)=>abs(x-X)>16-(y-G+55)?null:y===G-55?IR[3]:md(x-X,5)===2&&y===G-54?FL[2]:IR[x<X?2:1],1);
    // the marshmallow on its stick, brown on the side of the fire; it stretches
    S.limb([X+13,G-49],[X+23,G-66],1.6,1.6,WD,1);{const d=f<3?0:1;fill(S,X+18,G-78,X+27,G-66+d,(x,y)=>{const u=(x-X-22.4)/4.6,v=(y-G+72-d*.5)/(6+d*.5);return pow(abs(u),3)+pow(abs(v),4)>1?null:u<-.5?'#d08a50':u<-.1?'#f8dcb0':v<-.6?'#ffffff':u<.6?'#fff8f0':'#e4d0d4'},1);S.part([[X+22,G-73+d,INK],[X+25,G-73+d,INK],[X+23,G-71+d,'#d86a70'],[X+24,G-71+d,'#d86a70']])}
    const o=[];for(let i=0;i<6;i++){const t=(f/6+i/6)%1;o.push([X+[-12,6,-3,12,-17,1][i]+sin(t*5+i*2)*3,G-76-t*13+(i%2)*9,t<.5?FL[3]:FL[1]])}air(S,o,1);
  }];

  // ================= the decoration: a stone oven for pizza. On its warm roof somebody has risen like a loaf =================
  FR.stoneoven=6;PACE.stoneoven=5;TOY.stoneoven='roar';GLOW.stoneoven={c:['#ffb050','#ffa03c'],y:46,r:58};
  art.stoneoven=[116,109,(S,X,G,room,K)=>{
    const f=K.f,w=f/6*2*PI,cy=G-36,SN=['#8c6c68','#c8a890','#ecd8b8','#fff6e0'];
    // the chimney, a little crooked, with a copper hood
    fill(S,X+12,G-98,X+27,G-62,(x,y)=>{const j=y-G+98,a=md(x-X+md(F(j/4),2)*4,8);if(x-X-12<0)return null;return md(j,4)===0||a===0?BR[0]:x<X+16?BR[3]:x<X+22?BR[2]:BR[1]},1);
    poly(S,[[X+10,G-96],[X+15,G-103],[X+24,G-103],[X+30,G-96]],(x,y)=>y>G-98?CU[1]:x<X+18?CU[3]:x<X+23?CU[2]:CU[1],1);
    // the dome: rough stones in plaster, a belt of teal mosaic
    fill(S,X-46,G-85,X+46,cy+1,(x,y)=>{const u=(x-X)/45,v=(y-cy)/47;if(u*u+v*v>1||y>cy)return null;const L=-.55*u-.75*v+.35*sqrt(max(0,1-u*u-v*v)),r=hyp(x-X,(y-cy)*.94);
      if(y>cy-7&&y<cy-1){const a=md(x-X,4);return a===0||y===cy-4?'#c8a890':(rnd(F((x-X)/4)+40,F((y-cy)/3)+9,84)>.72?FL[2]:rnd(F((x-X)/4)+40,F((y-cy)/3)+9,83)>.5?TE[u<.2?2:1]:TE[u<.2?3:2])}
      // stones: lines of the plaster
      const J=F((y-cy)/9),off=md(J,2)*7,a=md(x-X+off+u*u*u*6,15),b=md(y-cy+u*u*3,9),k=rnd(F((x-X+off+u*u*u*6)/15)+30,J+30,82);if(a<1||b<1)return L>.3?'#d8b898':SN[0];const t=L+(k-.5)*.28;if(a<2||b<2)return t>.35?SN[3]:SN[2];return t>.62?SN[3]:t>.16?SN[2]:t>-.22?SN[1]:SN[0]},1);
    // the mouth: a ring of bricks, inside it the glow, the fire and what it is for
    const mx=X-4,my=cy-1,IN=(x,y,r)=>{const u=x-mx,v=y-(my-11);return v<0?hyp(u,v)<=r:abs(u)<=r&&y<=my};
    fill(S,mx-27,my-40,mx+27,my,(x,y)=>{if(!IN(x,y,25))return null;if(IN(x,y,19)){const q=hyp((x-mx+6)/22,(y-my+2)/25);return q<.42?'#ffb43c':q<.62?'#f07c28':q<.85?'#b8401e':'#5c1c20'}const v=y-my+11,a=v<0?md(atan2(v,x-mx)/PI*11,1):md((y-my)/6.4,1);return a<.14?BR[0]:IN(x,y,20)?'#ffb070':IN(x,y,24)?(x+y<mx+my-26?BR[3]:x<mx+10?BR[2]:BR[1]):BR[x<mx?2:0]},1);
    const clip=(T,sep)=>{const o=[];T.g.forEach((r,y)=>r.forEach((c,x)=>c&&IN(x,y,18.4)&&o.push([x,y,c])));S.part(o,sep)};
    {const T=pxSheet(S.W,S.H);fire(T,mx-5,my-5,[[-9,9,15],[-2,11,24],[6,9,19],[12,7,12]],f,6);T.limb([mx-15,my-5],[mx+8,my-7],4.4,4.4,WD,1);T.limb([mx-10,my-8],[mx+13,my-5],4,4,WD,1);T.part([[mx-6,my-6,FL[1]],[mx-3,my-7,FL[2]],[mx+4,my-6,FL[1]],[mx+1,my-6,FL[0]]]);
      // the pizza, its cheese bubbling
      fill(T,mx-15,my-6,mx+17,my+1,(x,y)=>{const u=(x-mx-1)/15,v=(y-my+2)/3.6,q=u*u+v*v;if(q>1)return null;return q>.74?(v<0?BU[2]:BU[1]):md(x*3+y*7+(f>>1),17)<2?'#ffffff':md(x+y*5,9)<3&&abs(v)<.7?TO[2]:md(x*5+y*3,13)===0?LF[2]:CH[2]},1);clip(T)}
    // the stone shelf before it, the base with its store of wood
    fill(S,X-50,cy,X+50,cy+6,(x,y)=>{const j=y-cy;return abs(x-X)>50-(j>4?1:0)?null:j===0?'#ffffff':j<4?(x<mx-20||x>mx+20?SN[2]:'#ffe4b0'):j<5?SN[1]:SN[0]},1);
    fill(S,X-45,cy+7,X+45,G,(x,y)=>{const j=y-cy-7,J=F(j/8),a=md(x-X+md(J,2)*8,17),b=md(j,8),k=rnd(F((x-X+md(J,2)*8)/17)+20,J,81),u=(x-X)/45;if(a===0||b===0)return SN[0];const t=(u<-.5?.4:u<.4?.1:-.3)+k*.5;return a===1||b===1?SN[3]:t>.5?SN[3]:t>.05?SN[2]:SN[1]},1);
    fill(S,X-24,cy+10,X+16,G,(x,y)=>{const u=x-X+4,v=y-(G-9);if(v<0?hyp(u/20,v/14)>1:abs(u)>20)return null;const e=v<0?hyp(u/20,v/14):abs(u)/20;if(e>.86)return x+y<X+G-24?BR[3]:BR[1];
      // ends of logs
      const J=F((G-y)/7),a=md(u+md(J,2)*4,8)-4,b=md(G-y,7)-3.5,q=hyp(a,b);return q<3.4?(q>2.5?WD[0]:q<1?WD[1]:q>1.7&&q<2.2?WD[2]:WD[3]):'#3a1c2c'},1);
    // a bowl of dough under a cloth, a pot of basil
    {const x=X-38,y=cy;S.blob([[x,y-7,8.6,5.6,CR]],1);lathe(S,x,y-8,y,[[0,10],[.3,10],[1,5]],TO,(u,t)=>t<.12?'#ffffff':t>.4&&t<.55?CR[2]:null)}
    {const x=X+29,y=cy;S.blob([[x-5,y-14,4.4,3.6,LF],[x+4,y-15,4.6,3.8,LF],[x,y-19,4.8,4,LF],[x-1,y-12,5,3,LF]],1,(i,j)=>md(i*3+j*5,8)===0?LF[3]:null);lathe(S,x,y-9,y,[[0,7],[.25,7],[.26,6],[1,4.6]],BR,(u,t)=>t<.2?BR[u<0?3:2]:null)}
    // the peel leans against the side, with a slice on it for you
    S.limb([X+53,G-2],[X+46,G-44],2.6,2.6,WD,1);
    fill(S,X+34,G-69,X+56,G-42,(x,y)=>{const u=x-X-46-(y-G+42)*.13,v=(y-G+56)/12.6;return pow(abs(u)/8.4,3)+pow(abs(v),v>0?2:4)>1?null:u<-6.6?WD[3]:md(u,5)<1?WD[1]:u>5?WD[1]:WD[2]},1);
    // the cat: a loaf, risen and golden
    {const x=X-13,y=G-81,C=['#a85a28','#dc8c3c','#f8bc68','#ffe8b4'],b=sin(w)*.6;S.limb([x+12,y+4],[x+17,y+9],4,3,C,1);S.blob([[x+3,y-1-b*.5,13,8+b,C]],1,(i,j,t)=>j<y-2&&md(i-x-3+(j-y)*.5,6)<1.6?C[1]:null);
      S.blob([[x-8,y-3-b*.5,7,6,C]],1);for(const[a,e]of[[-12,0],[-5,f===2?-1:0]])S.part([[a,-9+e],[a-1,-8],[a,-8],[a+1,-8],[a-1,-7],[a,-7],[a+1,-7],[a+2,-7]].map(([p,q],i)=>[x+p,R(y-b*.5)+q,i===2||i===5?'#ff9c88':C[2]]),1);
      const yy=R(y-3-b*.5);S.part([[-12,0],[-11,1],[-10,0],[-7,0],[-6,1],[-5,0]].map(([p,q])=>[x+p,yy+q,INK]));S.part([[-9,2,'#e0586c'],[-8,2,'#e0586c'],[-10,3,INK],[-7,3,INK],[-12,2,'#ffb098'],[-5,2,'#ffb098']].map(([p,q,c])=>[x+p,yy+q,c]));S.part([[-8,-5],[-9,-5],[-8,-4]].map(([p,q])=>[x+p,yy+q,C[1]]))}
    const o=[];for(let i=0;i<5;i++){const t=(f/6+i/5)%1;o.push([mx+[-10,4,12,-3,8][i]+sin(t*6+i)*2,my-24-t*20,t<.5?FL[3]:FL[1]])}air(S,o);
  }];

  // ================= on the wall: the spice rack. The pepper has to sneeze =================
  FR.spicerack=8;PACE.spicerack=5;TOY.spicerack='pop';
  art.spicerack=[92,74,(S,X,G,room,K)=>{
    const f=K.f,L=X-34,Rr=X+34,T=G-52;
    // the back, warm wood, with a cut-out heart in its crown
    fill(S,L-3,G-68,Rr+3,G-4,(x,y)=>{const u=(x-X)/34,top=G-55-9*pow(max(0,cos(u*PI/2)),.7)-(abs(u)>.86?2:0);if(abs(x-X)>34||y<top)return null;const hx=x-X,hy=y-G+58;if(abs(hx)<4.6&&hyp(abs(hx)-2,hy)<2.4||hy>=0&&abs(hx)+hy<4.6)return null;
      if(y<top+1.4)return WD[3];if(abs(u)>.93)return u<0?WD[3]:WD[0];return md(x-X,14)===6?WD[0]:y>T+1&&y<G-6?(md(x*3+F(y/9)*7,31)===0?WD[1]:'#8c5636'):WD[2]},1);
    // jars: spice in every colour, a cork, a small label
    const jar=(x,yb,wd,h,c,o=0,face=0)=>{x+=o;lathe(S,x,yb-h,yb,[[0,wd-2],[.18,wd],[1,wd]],ST,(u,t,i,j)=>{if(u<-.8)return'#f4fcfc';if(u>.86)return'#7ca0b0';if(t<.24)return'#c8e0e4';if(u<-.4&&u>-.66&&t<.86)return'#ffffff';if(t>.94)return c[0];return t<.34?c[3]:md(i*5+j*3,7)===0?c[3]:u<.2?c[2]:c[1]});lathe(S,x,yb-h-4,yb-h,[[0,wd-1.6],[1,wd-2.4]],['#8c5a34','#c08850','#e4b47c','#fcdcac'],(u,t)=>t<.2?'#fcdcac':null);
      if(!face)fill(S,x-2,yb-h*.5,x+2,yb-h*.5+4,(i,j)=>i===R(x)&&j===F(yb-h*.5)+2?c[1]:'#fff8e8')};
    const RD=['#7c1c1c','#cc2c30','#f4583e','#ffa07c'],YE=['#b06c10','#eca420','#ffcc3c','#fff0a0'],GR=LF,OR=['#a03c14','#dc6c20','#ff9c3c','#ffd08c'],BN=['#4c2820','#7c4830','#a8704c','#d8a880'],PU=['#4c2058','#8c3c8c','#c06cb8','#f0b4e0'],WH=['#a890a0','#e0d0d8','#fff8f4','#ffffff'];
    const b1=G-31,b2=G-7;
    [[-27,7,15,RD],[-14,6,12,YE],[-1,7,16,GR],[13,6,13,OR],[26,7,15,PU]].forEach(([x,a,h,c])=>jar(X+x,b1-1,a,h,c));
    jar(X-27,b2-1,7,12,BN);jar(X-13,b2-1,6,15,TE.slice());jar(X+27,b2-1,7,13,YE);
    // the shelves, with a copper rail
    for(const y of[b1,b2]){fill(S,L-3,y,Rr+3,y+3,(x,j)=>j===y?WD[3]:j===y+3?WD[0]:x<X?WD[2]:WD[1],1);S.part(Array.from({length:65},(_,i)=>[X-32+i,y-4,CU[i<20?3:i<48?2:1]]),1)}
    // the pepper mill: it feels it coming, and
    const st=[0,0,0,1,2,3,4,0][f],hx=X+8+(st===4?2:st===3?-2:0),up=st===2?1:st===3?2:0;
    lathe(S,X+7,b2-9,b2,[[0,4.4],[.3,4],[.7,6],[1,6.4]],BR,(u,t)=>t>.84?CU[u<0?3:1]:null);
    S.blob([[hx,b2-15-up,6,5.6,BR]],1);S.part([[-1,-7],[0,-7],[0,-8],[1,-8],[1,-7],[0,-6]].map(([a,b],i)=>[hx+a,b2-14+b-up,i<3?FL[3]:FL[1]]),1);
    {const e=b2-16-up,I=INK,E=st===0?[[-3,0],[-3,1],[2,0],[2,1]]:st<3?[[-4,0],[-3,-1],[-2,0],[1,0],[2,-1],[3,0]]:[[-4,-1],[-3,0],[-4,1],[3,-1],[2,0],[3,1]];S.part(E.map(([a,b])=>[hx+a,e+b,I]));S.part((st===0?[[-1,3],[0,3]]:st<4?[[-1,3],[0,3],[-1,4],[0,4]]:[[-2,3],[-1,3],[0,3],[1,3],[-1,4],[0,4],[-2,4],[1,4]]).map(([a,b])=>[hx+a,e+b,st>2?'#5c1428':I]));S.part([[-5,2],[4,2]].map(([a,b])=>[hx+a,e+b,'#ff9c88']))}
    if(st===4||f===7){const k=f===7?5:0,o=[];for(let i=0;i<12;i++){const a=(-30+i*5.4)*rad,r=8+k+(i*5)%7;o.push([hx+cos(a)*r,b2-12+sin(a)*r,i%3?'#5c4456':'#ffffff'])}for(const[a,b]of[[9,-1],[10,1],[8,2],[12,0],[11,3]])o.push([hx+a+k,b2-12+b-(k?1:0),'#ffffff']);air(S,o)}
    // chillies on a string, and bay leaves tied with red
    const sw=sin(f/8*2*PI)*.8;S.part([[X+38,G-52,WD[3]],[X+37,G-52,WD[2]],[X-38,G-52,WD[2]],[X-37,G-52,WD[3]]],1);for(let i=0;i<8;i++){const s=i%2?1:-1,x=X+39+sw*i*.14,y=G-49+i*4.4;S.limb([x,y],[x+s*3.4,y+5.4],3,1.2,i%3===1?OR:RD,1);S.part([[x,y-1,LF[2]]])}
    for(const[a,b,c]of[[-3,8,1],[2,9,2],[-1,14,2],[-4,16,1],[2,17,1],[-1,22,2]])S.shard(X-39+sw*b*.05,G-50+b*.5,12,6,90+a*9,[LF[0],LF[c-1],LF[c],LF[3]],1);S.part([[-1,3],[0,3],[1,3],[-2,2],[2,2],[-2,4],[2,4]].map(([a,b])=>[X-39+a,G-50+b,TO[a<1?2:1]]),1);
  }];

  // ================= from the ceiling: copper pans, big as cartwheels =================
  FR.copperpans=6;PACE.copperpans=8;TOY.copperpans='bell';GLOW.copperpans={c:'#ffc890',y:-28,r:24};
  art.copperpans=[108,51,(S,X,G,room,{f})=>{
    const w=f/6*2*PI,y0=G+8;
    for(const s of[-1,1]){for(let j=0;j<8;j++)S.part([[X+s*36,G+j,j%3===2?CU[1]:CU[3]],...(j%3?[[X+s*36+1,G+j,CU[1]]]:[])]);S.part([-2,-1,0,1,2].map(a=>[X+s*36+a,G,CU[a<1?3:1]]))}
    // each hangs on its own hook and swings a little
    const hook=(x,p,draw)=>{const a=sin(w+p)*.05;S.part([[x,y0+3,IR[3]],[x+1,y0+4,IR[2]],[x,y0+5,IR[2]]],1);draw((d,l)=>[x+d*cos(a)-l*sin(a),y0+4+l+d*sin(a)])};
    const pan=(at,l,r,rp,hr=IR)=>{const[hx,hy]=at(0,1),[cx,cy]=at(0,l+r);S.limb([hx,hy],at(0,l+1),3,3.6,hr,1);S.part([[R(hx),R(hy)+1,'#2a1a2c']]);fill(S,cx-r-1,cy-r-1,cx+r+1,cy+r+1,(x,y)=>{const u=x-cx,v=y-cy,q=hyp(u,v)/r;if(q>1)return null;const L=-u*.6-v*.8;if(q>.88)return L>r*.2?'#fff0dc':L>-r*.4?rp[2]:rp[0];if(q>.78)return rp[L>0?1:0];
        const g=md(u+v+f*3+40,r*2.6+18);if(g<2&&q<.72)return'#ffffff';if(abs(q-.44)<.05)return rp[L>0?1:2];return L>r*.42?rp[3]:L>-r*.25?rp[2]:rp[1]},1);S.part([[cx-2,cy-r-0],[cx+2,cy-r-0]].map(([x,y])=>[x,y+1,CU[3]]))};
    hook(X-39,0,at=>pan(at,9,11.4,CU));
    hook(X-22,2,at=>pan(at,7,7,TE));
    // a ladle
    hook(X-9,1,at=>{S.limb(at(0,1),at(0,19),2.2,2.2,CU,1);const[cx,cy]=at(1,22);fill(S,cx-6,cy-2,cx+6,cy+6,(x,y)=>{const u=(x-cx)/5.6,v=(y-cy+1)/6;return v<0||u*u+v*v>1?null:v<.2?'#fff0dc':u<-.3?CU[3]:u<.35?CU[2]:CU[1]},1)});
    hook(X+6,3.4,at=>pan(at,9,9,CU,WD));
    // a whisk
    hook(X+20,.6,at=>{S.limb(at(0,1),at(0,11),3,3,TO,1);const[cx,cy]=at(0,12);fill(S,cx-7,cy,cx+7,cy+20,(x,y)=>{const t=(y-cy)/19,h=6*pow(sin(PI*pow(min(1,t),1.4)*.97),.7),u=x-cx;if(t>1)return null;return abs(abs(u)-h)<.8?(u<0?'#ffffff':ST[1]):abs(abs(u)-h*.4)<.5?ST[2]:null},1)});
    hook(X+37,4.4,at=>pan(at,7,10.4,CU));
    // the rail, over their hooks; a braid of garlic
    S.limb([X-46,y0+1],[X+46,y0+1],3,3,IR,1);for(const s of[-1,1])S.blob([[X+s*47,y0+1,2.4,2.4,CU]],1);
    {const x=X-30.5;S.limb([x,y0+2],[x+.5*sin(w+3),y0+14],1.4,1.4,WD);for(const[a,b]of[[-4,4],[0,7],[-4,11]])S.map(['..g..','..W..','.WwW.','WwWwp','WwWwp','.Wwp.'],{g:'#c8a878',W:'#ffffff',w:'#f0dce8',p:'#c49cc0'},R(x+a+.5*sin(w+3)),y0+b,1)}
    twinkle(S,...[[X-44,G+24],[X+3,G+25],[X+33,G+24]][f>>1],1+f%2,FL[2]);
  }];

  // ================= a small thing: the toaster, and two who enjoy it =================
  FR.jumpingtoast=8;PACE.jumpingtoast=3;TOY.jumpingtoast='pop';GLOW.jumpingtoast={c:'#ffb050',y:18,r:14};
  art.jumpingtoast=[36,36,(S,X,G,room,K)=>{
    const f=K.f,h1=[0,-1,7,11,12,10,5,0][f],h2=[0,0,-1,6,10,11,9,4][f],sq=f===1||f===7?1:0,CT=['#8c4a24','#c87c3c','#f0b464','#ffe0a4'];
    const toast=(x,h,k,back)=>{const y=G-13-h;fill(S,x-6,y-7,x+6,y+6,(i,j)=>{const u=i-x,v=j-y;const top=v<-1?hyp((abs(u)-2.4)/3.4,(v+3)/3.6)<=1||abs(u)<3&&v>-6:abs(u)<4.8;if(!top||v>6)return null;const e=!(v<-1?hyp((abs(u)-2.4)/2.4,(v+3)/2.6)<=1||abs(u)<3&&v>-5:abs(u)<3.8);return e?(u<0?CT[1]:CT[0]):u+v<-5?CT[3]:back?CT[2]:'#ffdc94'},1);
      const jo=h>5;S.part(jo?[[-3,0],[-2,-1],[2,-1],[3,0],[-1,1],[0,1],[1,1],[0,2]].map(([a,b],i)=>[x+a,y+b,i>3?'#a83a38':INK]):[[-2,-1],[-2,0],[2,-1],[2,0],[0,1]].map(([a,b])=>[x+a,y+b,INK]));S.part([[-3,1],[3,1]].map(([a,b])=>[x+a,y+b,'#ff9c78']));
      if(!back)S.part([[-1,-6],[0,-6],[1,-6],[-1,-5],[0,-5],[1,-5],[1,-4]].map(([a,b],i)=>[x+a,y+b,i<2?'#ffffff':i<6?'#ffe86c':'#f8c030']),1)};
    // light comes up out of the slot
    fill(S,X-11,G-18+sq,X+11,G-15+sq,(x,y)=>y<G-17+sq?IR[1]:md(x+f,3)?FL[1]:FL[2]);
    toast(X+5,max(0,h2),f,1);toast(X-5,max(0,h1),f,0);
    // body: teal enamel, a chrome foot and a cream front with a small red dial
    fill(S,X-15,G-16+sq,X+15,G,(x,y)=>{const j=y-G+16-sq,u=(x-X)/14,q=j<4?sqrt(max(0,1-((4-j)/4)**2))*.14+.86:1;if(abs(u)>q||j>15-sq)return null;if(j===0)return'#ffffff';if(j>12-sq)return ST[u<-.3?3:u<.4?2:1];return u<-.8?TE[1]:u<-.62?'#ffffff':u<.1?TE[2]:u<.74?TE[1]:TE[0]},1);
    fill(S,X-7,G-12+sq,X+5,G-6,(x,y)=>(x===X-7||x===X+5)&&(y===G-12+sq||y===G-6)?null:y<G-11+sq?'#ffffff':CR[2],1);
    S.part((f===2||f===3?[[-4,-10],[-3,-11],[-2,-10],[0,-10],[1,-11],[2,-10]]:[[-3,-10],[-3,-9],[1,-10],[1,-9]]).map(([a,b])=>[X+a,G+b+sq,INK]));S.part([[-1,-8,'#d8505c']].map(([a,b,c])=>[X+a,G+b+sq,c]));
    S.blob([[X+9,G-6,1.8,1.8,TO]],1);const lv=f===0||f>6||f===1?3:0;S.part([[X+14,G-12+lv,CU[3]],[X+15,G-12+lv,CU[2]],[X+16,G-12+lv,CU[1]],[X+14,G-11+lv,CU[1]],[X+15,G-11+lv,CU[1]]],1);
    // crumbs
    const o=[];if(f>1&&f<7)for(const[a,b]of[[-11,2],[11,4],[-3,6],[3,1],[13,8],[-13,7]])o.push([X+a+(a<0?-1:1)*(f-2)*.5,G-20-b+abs(f-4)*2,a%2?CT[2]:FL[3]]);air(S,o,1);
  }];

  // ================= the air: flour that falls like snow, a pinch of everything, sparks from the stove =================
  const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k])),DOT=['.a.','awa','.a.'];
  HOME_MORE.airs.kitchen={way:'fall',n:20,t:280,a:.95,pics:[pic(['aa','aa'],{a:'#fff8ea'}),pic(DOT,{a:'#ffc944',w:'#fffbe4'}),pic(['a'],{a:'#ffffff'}),pic(['.ba.','bcab','.ab.'],{a:'#6cc858',b:'#36984c',c:'#c8f08a'}),pic(DOT,{a:'#fff0d8',w:'#ffffff'}),pic(['.a.','aba','aab'],{a:'#ffffff',b:'#f0dcc0'}),
    pic(['..a..','aabaa','.aba.','.a.a.'],{a:'#ffdc7c',b:'#e8a83c'}),pic(['a'],{a:'#fff4de'}),pic(['.aa.','abba','.aa.'],{a:'#f4583e',b:'#ffb09c'})]};
}
