'use strict';
// room pieces, the ten worlds (see js/room-more.js): walls and floors
// A wall is 76 to 200 or more high and 190 to 480 wide, its middle at x=480: what matters stands in the top 70 rows, and
// from there down it is calm, because that is where the furniture stands.
{
  const F=HOME_MORE.fill,V=HOME_MORE.view,{rnd,smo,md,dith,ramp,persp,row}=HOME_MORE.pat,T=HOME_MORE.tools;
  const abs=Math.abs,fl=Math.floor,sin=Math.sin,cos=Math.cos,hyp=Math.hypot,PI=Math.PI,max=Math.max,min=Math.min,sqrt=Math.sqrt;
  // a picture drawn once on a sheet the first time it is needed; then (x,y) looks a pixel up (null where it is empty)
  const still=(w,h,draw,edge=1)=>{let g;return(x,y)=>{if(!g){const S=pxSheet(w,h);draw(S);g=edge?S.done():S.g}const r=g[y];return r&&r[x]||null}};
  const near=(x,y,l)=>{for(const[a,b,r]of l)if(hyp(x-a,y-b)<r)return 1;return 0};
  // a round column lit from the left: u from -1 to 1, r of 5 tones, dark to light
  const round=(u,r)=>r[u<-.82?2:u<-.5?4:u<-.12?3:u<.35?2:u<.72?1:0];

  // ================= walls =================
  // ---- a cake shop: a striped awning, a shelf of cakes and jars, mugs on hooks, mint panelling
  const CK={berry:['#a01c38','#e03a52','#ff6a74','#ffc0b8'],cream:['#d9b8a4','#f6e3cf','#fffaf0','#ffffff'],pink:['#c85a80','#f08aa8','#ffb6c8','#ffe2e8'],mint:['#4f9f8a','#86d0b8','#b6ead6','#e8fff6'],choc:['#4a2620','#74402e','#a4623e','#d29a68'],
    cara:['#8a4f24','#c07c3c','#e8ac60','#ffdfa4'],lemon:['#d09a30','#f4ca54','#ffe88a','#fffad0'],glass:['#8fb8c8','#c4e2ea','#e4f6fa','#ffffff']};
  const shelf=still(124,36,S=>{
    const G=33,box=(x,y,w,h,r)=>{const o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)o.push([x+i,y+j,r[j===0||i===0?3:j===h-1||i===w-1?0:i>w*.65?1:2]]);S.part(o,1)};
    // the big cake on its stand, in the middle
    S.limb([62,G-1],[62,G-6],4,3,CK.glass,1);box(56,G-2,13,2,CK.glass);box(48,G-8,29,3,CK.glass);
    box(50,G-20,25,12,CK.cream);for(let i=0;i<25;i++){const d=3+[0,1,3,2,0,1,2,4,2,0][i%10];for(let j=0;j<d;j++)S.part([[50+i,G-20+j,CK.pink[j===0?3:i>17?1:2]]])}
    for(let i=0;i<25;i++)S.part([[50+i,G-12,'#f4b9a0'],[50+i,G-11,i%4?'#e03a52':'#ffd0c0']]);
    for(const a of[53,59,65,71]){S.blob([[a+.5,G-22,2.8,1.8,CK.cream]],1);S.blob([[a+.5,G-25,2.2,2.6,CK.berry]],1).part([[a,G-25,'#ffe2a0'],[a+1,G-24,'#ffe2a0'],[a,G-28,'#4fae58'],[a+1,G-28,'#4fae58']])}
    // left: a jar of cookies, a mint teapot
    const jar=(x,w,h,f)=>{const o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++){if((j===0||j===h-1)&&(i===0||i===w-1))continue;o.push([x+i,G-h+j,i===0?'#ffffff':i===w-1?'#9cc4d0':j<3?'#e4f6fa':i===2&&j<h-3?'#ffffff':f(i,j)])}S.part(o,1);box(x+1,G-h-3,w-2,3,CK.cara);S.blob([[x+w/2-.5,G-h-4.5,1.6,1.6,CK.cara]],1)};
    jar(28,15,17,(i,j)=>{const a=(j%5)-2,b=((i+(j/5|0)*4)%8)-3.5;return a*a*1.6+b*b<8?(rnd(i,j,3)>.72?'#74402e':a<0?'#eab468':'#c98840'):'#cfe4e4'});
    S.limb([10,G-9],[5,G-14],3,2.4,CK.mint,1).limb([20,G-12],[25,G-10],2,2,CK.mint,1).limb([25,G-10],[21,G-4],2,2,CK.mint,1).blob([[15,G-7,8,6.6,CK.mint]],1).blob([[15,G-14,2,1.8,CK.berry]],1);S.part([[11,G-13],[12,G-13],[13,G-13],[14,G-13],[15,G-13],[16,G-13],[17,G-13],[18,G-13]].map(([a,b])=>[a,b,CK.mint[3]]));
    S.part([[14,G-7],[16,G-7],[15,G-6],[15,G-8]].map(([a,b])=>[a,b,'#ff8aa4'])).part([[15,G-7,'#ffe88a']]);
    // right: a tower of macarons under a glass bell, a jar of sweets, a cupcake
    const mac=(x,y,r)=>{S.blob([[x,y,4.6,2,r]],1);S.part([-3,-2,-1,0,1,2,3].map(i=>[x+i,y+1,'#fff6e8']))};
    box(82,G-3,23,3,CK.cara);for(const[a,b,r]of[[88,-5,CK.pink],[98,-5,CK.mint],[93,-9,CK.lemon],[88,-9.2,CK.choc],[98,-9.2,CK.pink],[93,-13,CK.berry],[93,-17,CK.mint]])mac(a,G+b,r);
    jar(108,13,15,(i,j)=>{const k=rnd(i>>1,j>>1,5);return k<.2?'#ff7f9c':k<.4?'#ffd23f':k<.6?'#7fd6c0':k<.8?'#ff9f58':'#f4e8ff'});
  });
  F.cafewall=(x,y)=>{const X=x-480,i=md(X+62,124);
    if(y<20){const k=fl((X+709.5)/11),u=(md(X+709.5,11)-5.5)/5.5,low=11.5+5*sqrt(max(0,1-u*u)),odd=md(k,2);if(y<low){if(y<2)return'#b04a68';return odd?(y>low-1.3?'#e4c0ae':u<-.6?'#ffffff':u>.6?'#f2dccb':'#fff4e6'):(y>low-1.3?'#cc4f74':u<-.6?'#ffb0c4':u>.6?'#e06c8e':'#f4859f')}if(y<low+2.5)return'#eab4ba'}
    const s=y>12&&y<48?shelf(i,y-14):null;if(s)return s;
    if(y>46&&y<51)return y===47?'#ffdfa4':y===48?'#e2a45a':y===49?'#c07c3c':'#7c4424';
    if(y>50&&y<61){const m=md(X+8,20)-10,q=md(fl((X+8)/20),4),r=[CK.pink,CK.mint,CK.lemon,CK.glass][q],j=y-54;if(y<54&&m===0)return'#a4622e';
      if(j>=0&&j<6){if(m>-4&&m<4&&!(j===5&&abs(m)===3))return j===0?r[3]:m<-1?r[3]:m<2?r[2]:r[1];if((m===4||m===5)&&(j===1||j===3)||m===5&&j===2)return r[1];if(j===5||m===4&&j<5)return'#f0bcc2'}
      if(y<53)return'#eab4ba'}
    if(y>=66){if(y<71)return['#ffffff','#fff4e6','#f2dccb','#dcbca6','#8fc8b4'][y-66];const b=md(X,12);return b===0?'#86c6b0':b===1?'#d4f5e8':b===11?'#9fd6c2':'#b6e6d4'}
    const a=md(X,18),b=md(y+(md(fl(X/18),2)?9:0),18);return(b===7&&(a===8||a===10)||b===8&&a>6&&a<12||b===9&&a>7&&a<11||b===10&&a===9)?'#ffeef0':'#ffd3d8'};

  // ---- a haunted house: damask paper, a tall window with the moon, velvet curtains, candles that never go out
  const bat=[['X...X...X','XX.XXX.XX','XXXXXXXXX','.XX.X.XX.'],['.X.....X.','XXX.X.XXX','X.XXXXX.X','...X.X...']];
  const sconce=still(26,34,S=>{const I=['#1a1624','#34304a','#5a5478','#9a94bc'];
    S.limb([13,30],[13,20],3,3,I,1).limb([13,25],[6,25],2,2,I,1).limb([13,25],[20,25],2,2,I,1).limb([6,25],[6,21],2,2,I,1).limb([20,25],[20,21],2,2,I,1).blob([[13,31,2.4,2,I]],1);
    for(const[a,h]of[[6,20],[20,20],[13,17]]){S.part(Array.from({length:5},(_,k)=>[a-2+k,h,I[k<2?3:2]]),1);S.limb([a,h-1],[a,h-6],3,3,['#b89c86','#e2ceb0','#f8ecd2','#ffffff'],1);S.blob([[a,h-9,1.7,3,['#e0641e','#ffa636','#ffe27a','#ffffff']]],1)}});
  const oval=still(26,34,S=>{S.blob([[13,16,11.5,14.5,['#6a3a1a','#a8702a','#dca444','#ffe08a']]],1).blob([[13,16,8.4,11.2,['#141026','#1c1636','#2a2050','#3a2e68']]],1);
    // a cat who used to live here
    S.blob([[13,22,5,5.5,['#181424','#2c2640','#443c60','#6a6090']],[13,15,4.6,4,['#181424','#2c2640','#443c60','#6a6090'],3]],1);T.poly(S,[[8,13],[8.5,7],[12,11]],'#2c2640');T.poly(S,[[18,13],[17.5,7],[14,11]],'#2c2640');S.part([[11,15],[15,15]].flatMap(([a,b])=>[[a,b,'#c8ff6a'],[a,b-1,'#c8ff6a']])).part([[13,17,'#ff9ab0'],[13,19,'#e8842a'],[12,19,'#e8842a'],[14,19,'#e8842a'],[13,20,'#ffd25e']])});
  const damask=(X,y)=>{const o=md(fl(X/22),2),a=abs(md(X,22)-11),b=md(y+(o?15:0),30)-15; // a crowned bud on a leafy stem, the same left and right
    if(hyp(a/3.2,(b+5)/5.5)<1)return a<1.2&&b>-8&&b<-2?0:1;if(abs(a-4.6-sin((b-1)*.45)*1.6)<1&&b>-3&&b<8)return 1;if(a<1&&b>0&&b<11)return 1;if(hyp((a-3)/2.6,(b-9)/1.6)<1)return 1;return a<1.6&&abs(b+12.5)<1.6?1:0};
  V.hauntwall=1;F.hauntwall=(x,y)=>{const X=x-480,i=md(X+80,160)-80,a=abs(i),n=fl((X+80)/160);
    // curtains on a gold rod, tied back in the middle
    if(y>2&&y<6&&a<42)return a>38?(y<4?'#ffe08a':'#c98a2c'):y===3?'#ffd86a':y===4?'#c98a2c':'#6e4416';
    if(y>5&&y<72){const t=y<46?(46-y)/40:0,w=y<46?6+11*Math.pow(t,1.4):y<49?5.4:6+min(4.5,(y-49)*.45),c=33,d=(a-c+(y<46?3*t:0))/w;if(abs(d)<1){if(y>45&&y<49)return y===46?'#ffc46a':'#e8842a';const f=sin(d*7.5+(y<46?t*1.5:0)+(i<0?1:0));if(y>69)return f>0?'#d8a03c':'#8a5a1e';return f>.55?'#b8385e':f>-.1?'#8a2450':f>-.7?'#661a44':'#430f34'}}
    // the window: a pointed arch
    const e=y<30?hyp(a+6,y-30)-6:a;if(e<25&&y<70&&y>5){if(y>65)return y<68?'#6a6488':'#3c3658';if(e>21.5)return e>24?'#1d1830':i<0?'#8a84a8':'#565074';if(e>20.5)return'#16122a';
      if(i===0||i===-1||y===34||y===35)return i===-1||y===34?'#5a5478':'#2c2744';
      const m=hyp(i-9,y-21);for(const[bx,by,k]of n%2?[[-17,16,1]]:[[-18,24,0],[-10,14,1]]){const q=bat[k][y-by];if(q&&q[i-bx]==='X')return'#0c0a1c'}
      if(m<8.4)return near(i,y,[[6,18,1.7],[12,24,2],[11,17,1.1]])?'#e8d69a':'#fff6c8';
      // a bare tree and a crooked little house on the hill
      const hill=57-4*sin((i+30)/12);if(y>hill)return y<hill+1.4?'#34406e':'#141a3a';const tx=-12+2.2*sin(y/7);if(i<-1){if(abs(i-tx)<1.4+max(0,y-46)*.14&&y>38)return'#10132e';for(const[p,q,s]of[[-12,46,-.8],[-12,43,.9],[-11,40,-.5],[-12,50,.7]]){const u=i-p,v=y-q;if(u*s>0&&abs(u)<8&&abs(v+abs(u)*.8-(abs(u)>4?abs(u)-4:0)*.5)<.8)return'#10132e'}}
      if(i>9&&i<18&&y>45+max(0,abs(i-13)-1)*.9)return y>50&&y<54&&(i===12||i===15)?'#ffc04a':'#10132e';
      const cl=smo(X/11,y/3,301)*.8+smo(X/5,y/2,302)*.2;if(cl>.6&&y>12)return m<17?'#8b86c0':'#4a4a90';return m<12+dith(x,y)*3?'#5560a4':ramp(['#1b2050','#26306c','#364488','#4e5aa0'],(y-6)/54,x,y,1)}
    if(y>71){if(y<77)return['#7a4c7c','#5c3664','#472850','#2e1838','#231030'][min(4,y-72)];const p=md(X,34),j=y-80;if(p<3||j<0)return p===0?'#5c3664':'#3a2044';if(p===3||j===0)return'#1e0e2a';if(p===33||md(j,60)===58)return'#54305c';return smo(x/4,y/16,303)>.6?'#371e42':'#301a3a'}
    const s=a>43&&a<70?sconce(a-44,y-18):null;if(s)return s;const p=md(X,160)-67,v=p>=0&&p<26?oval(p,y-14):null;if(v)return v;
    const g=hyp(a-57,y-24);let c=damask(X,y)?2:1;if(g<20+dith(x,y)*8)c+=1;if(g<12+dith(x,y)*5)c+=1;return['#1f1440','#2b1b52','#3b2768','#573a80','#7c5490'][c]};

  // ---- a valley of dinosaurs: a smoking volcano, long-necks at the lake, giant ferns
  const LN=['#24506e','#3c7f9c','#74b8c0','#c8f0dc'],long=still(74,62,S=>{
    // one big long-neck and a little one behind it
    const G=58;S.limb([20,G-14],[2,G-8],4,1,LN).limb([22,G-1],[23,G-14],4,5,LN,1).limb([38,G-1],[37,G-14],4,5,LN,1);
    S.blob([[29,G-18,13.5,8.4,LN],[17,G-15,6,4,LN]],1);S.limb([28,G-1],[28,G-13],4.4,6,LN,1).limb([43,G-1],[42,G-14],4.4,6,LN,1);
    S.limb([39,G-20],[49,G-32],8,5.4,LN).limb([49,G-32],[52,G-46],5.4,4,LN).blob([[55,G-49,5,3.2,LN]],0);S.part([[56,G-50,'#fff6d0'],[57,G-50,'#1a2430'],[59,G-47,LN[0]],[58,G-47,LN[0]]]);
    S.part([[20,-24],[24,-26],[28,-26],[33,-25],[26,-22],[31,-21],[42,-28],[46,-34]].flatMap(([a,b])=>[[a,G+b,LN[1]],[a+1,G+b,LN[1]]]));
    S.limb([62,G-1],[62,G-6],2.4,3,LN,1).limb([68,G-1],[68,G-6],2.4,3,LN,1).blob([[65,G-8,5.4,3.8,LN]],1).limb([61,G-8],[56,G-5],2,1,LN).limb([68,G-10],[70,G-17],2.6,2.2,LN).blob([[71,G-18.5,2.6,1.8,LN]]).part([[72,G-19,'#fff6d0']])});
  // a fern leaf from (ox,oy): a curved rib with leaflets. gives 0 none, 1 dark, 2 middle, 3 light
  const frond=(x,y,ox,oy,dir,L,rise,drop)=>{const t=(x-ox)*dir/L;if(t<0||t>1)return 0;const e=y-(oy-rise*sin(t*2.4)+drop*t*t),w=(1-t)*5+1.5;if(abs(e)<.7)return 3;const c=md((x-ox)*dir+abs(e)*.9,3);return abs(e)<w&&c<2?(e<0?2:1):0};
  V.junglewall=1;F.junglewall=(x,y)=>{const X=x-480,i=md(X+150,300)-150,n=md(fl((X+150)/300),2),G=74;
    // leaves hanging in at the top, big ferns in front
    {const c=fl(X/38),u=X-c*38,q=rnd(c,311);for(const[o,d,k]of[[4+q*10,1,1],[30-q*8,-1,0]]){const f=frond(X,y,c*38+o,-3,d,26+q*8,2,12+q*9);if(f)return['','#174a40','#22604a','#3a8a56'][f]}if(y<3+3*sin(X/9)+2*sin(X/4))return'#1f5846'}
    if(y>G-14){const c=fl(X/30);for(const k of[0,-1,1]){const cc=c+k,q=rnd(cc,312),ox=cc*30+15+q*8,oy=G+15+q*4;for(const[d,L,r,dr]of[[1,24,30,14],[-1,24,30,14],[1,13,34,2],[-1,13,34,2]]){const f=frond(X,y,ox,oy,d,L,r*(.7+q*.4),dr);if(f)return q>.5?['','#1f6a3e','#3f9a4c','#7ccf62'][f]:['','#1a5a4a','#2f8462','#5cb884'][f]}}}
    if(y>G+2){const b=smo(x/9,y/5,313);return b>.62?'#1d5a44':b<.34?'#113c36':'#174a3e'}
    if(!n){const s=i>-80&&i<-4?long(i+79,y-G+61):null;if(s)return s}
    else{const s=i>8&&i<84?long(83-i,y-G+58):null;if(s)return s}
    // the lake, and a shore with small round trees
    const shore=62+1.5*sin(X/21);if(y>shore+5)return y>71?'#2a7058':md(y*3+sin(X/7+y)*2,7)<1.2?'#d8f4d0':'#6cc4b8';
    {const c=fl(X/13),q=rnd(c,314),u=X-c*13-6.5,h=7+q*8;if(y>shore-h&&y<=shore+5){const r=5+q*2,e=hyp(u,(y-shore+h-r)*1.1);if(e<r)return u+y-shore+h-r<-2?'#7cc486':e>r-1.2?'#2f7a62':'#4c9c74';if(abs(u)<1&&y>shore-h+r)return'#3a6050'}if(y>shore)return'#4c9c74'}
    // the volcano (or, further along, table mountains with a waterfall)
    if(!n){const v=i-44,top=26,w=7+(y-top)*.95+sin(y*.7)*1.2;if(y>=top+(abs(v)<6?1.5-abs(v)*.2:0)&&abs(v)<w){const la=abs(v-4*sin(y/6)-(y-top)*.16)<1.5+max(0,8-(y-top))*.35||y>36&&abs(v+8+(y-36)*.34+1.6*sin(y/3))<1.2;if(la)return y<top+7?'#ffe27a':(x+y)%3?'#ff8a3a':'#ffc04a';const l=(v+w)/(2*w)+(smo(x/4,y/3,315)-.5)*.3;return l<.28?'#b98490':l<.55?'#8c5f7c':l<.8?'#67466a':'#4c3458'}
      const s=y-2,cx=44+(top-y)*.55+3*sin(y/5),r=6+(top-y)*.34,k=smo((X-y)/6,y/4,316);if(y<top+1&&abs(i-cx)<r*(.7+k*.6))return y>top-5&&abs(v)<6?'#ffb070':k>.55?'#fff0dc':k>.35?'#f2cfc4':'#d2a8b4'}
    else{for(const[c,w,t]of[[-52,30,30],[-10,16,40],[66,22,36]]){const u=i-c;if(abs(u)<w+(y-t)*.18+rnd(fl(y/3),c,317)*2&&y>t){if(c===-52&&abs(u-10)<3)return md(y+(u>10?2:0),5)<2?'#ffffff':'#bff0f0';return y<t+2?'#8cc88a':u<-w*.5?'#c49a8c':md(y,7)<1?'#7c5a74':u>w*.5?'#6c4c6c':'#97708a'}}}
    const h2=52+5*sin(X/27+1)+2*sin(X/9);if(y>h2)return y<h2+1?'#b8e0a0':'#84c49a';
    // flying reptiles far away
    for(const[p,q]of n?[[-20,22],[14,30]]:[[-46,16],[-66,24],[4,13]]){const u=abs(i-p),v=y-q;if(u<6&&abs(v+(u<3?u*.7:3.5-u*.5))<.8)return'#4a6470'}
    const c=smo(X/24,y/4,318);if(c>.66&&y>8)return y<34?'#d6f2dc':'#fff2c0';return ramp(['#3fa0a4','#62bcb0','#94d4b4','#cce8b0','#ffeca8','#ffd088','#ffb070'],y/58,x,y,1.1)};

  // ---- a world of big square dots: a striped sun, towers, clouds and floating steps
  V.gamewall=1;F.gamewall=(x,y)=>{const X=x-480,g=fl(X/3),h=fl(y/3),i=md(g+34,68)-34,n=md(fl((g+34)/68),2),q=(a,b=0)=>rnd(a,b,331);
    const inner=md(X,3)===0||y%3===0; // the lit edge of a dot
    // steps in the air with gems and hearts over them
    for(const[a,b,w,k]of n?[[-24,13,8,0],[-6,9,6,1],[14,14,7,0]]:[[-28,12,7,1],[-13,8,6,0],[14,11,8,0]]){const u=i-a;if(u>=0&&u<w&&h>=b&&h<b+2){if(h===b)return inner?'#eaff9a':'#a8f04a';return(u+h)%2?'#ff5fb0':'#c0308a'}
      const m=u-(w>>1)+1,v=h-b+5;if(v>=0&&v<4){const r=(k?['.X.X','XXXX','XXXX','.XX.']:['.XX.','XXXX','XXXX','.XX.'])[v];if(!k){const R=['.WC.','WCCB','CCBB','.BB.'][v][m];if(R&&R!=='.')return{W:'#f0ffff',C:'#5ff0ff',B:'#2a9ae0'}[R]}else{const R=['A.A.','AAA.','.A..','....'][v][m];if(R==='A')return v===0&&m===0?'#ffd0e8':'#ff4f9c'}}}
    // the ground: lime on top, violet blocks under it
    const gr=21+(md(g+n*9,23)<9?-1:0)+(md(g+4,31)<6?-1:0);if(h>=gr){if(h===gr)return inner?'#eaff9a':'#a8f04a';if(h===gr+1)return md(g,3)===0?'#5cc040':'#7ad844';const e=md(X,24),f=md(y,12),o=md(fl(y/12),2)*12,e2=md(X+o,24);return f<2?'#5a3a9c':e2<2?'#4e3290':f>9||e2>21?'#2c1c62':'#3c2878'}
    // blocky hills
    const hl=[0,1,2,2,3,3,3,4,4,3,3,2,2,1,1,0,0,1,1,2,1,1,0,0][md(g+n*5,24)];if(h>=20-hl*1.4){const top=h<21-hl*1.4;return top?'#5cf0c0':md(g+h*2,5)===0?'#1f8a88':'#26a49a'}
    // towers with lit windows and a flag
    for(const[a,w,t]of n?[[-32,7,10],[4,9,6],[25,7,12]]:[[-34,8,7],[23,9,5]]){const u=i-a;if(u>=0&&u<w&&h>=t){if(h===t)return md(u,2)?null||'#1c1a52':'#5a4ac0';if(h===t+1)return'#5a4ac0';if(u===0)return'#5a4ac0';if(u===w-1)return'#1c1a52';if(u%2===0&&h%3===(t%3)&&u<w-1)return q(u+a*7,h)>.35?'#ffe25a':'#2a2470';return'#342e88'}if(u===(w>>1)&&h>=t-4&&h<t)return'#e0e8ff';if(h>=t-4&&h<t-1&&u>(w>>1)&&u<(w>>1)+4-(h===t-2?1:0))return n?'#5ff0ff':'#ff4f9c'}
    // the sun, cut by dark stripes
    if(!n){const r=hyp((i-3+.5),(h-13+.5));if(r<8.4&&!(h>11&&h%2===1))return h<8?'#fff48a':h<11?'#ffd84a':h<14?'#ffa04a':'#ff6a7a'}
    const cl=(a,b,s)=>{const u=i-a,v=h-b;if(v<0||v>2)return 0;const w=[s*.45,s*.8,s][v];return abs(u-(v===0?s*.15:0))<=w?(v===0||u<-w+1.5?2:1):0};for(const[a,b,s]of n?[[-14,3,5],[18,5,6],[30,2,4]]:[[-20,3,6],[19,2,5]]){const c=cl(a,b,s);if(c)return c>1?'#ffffff':'#a8dcff'}
    if(q(g,h)>.972&&h<15)return q(h,g)>.5?'#ffffff':'#ff9ae0';return['#121848','#171c58','#1f2068','#2a2478','#3a2a88','#4e3094','#6a369a','#8a3e9c','#aa4a9c','#c85a9c'][min(9,fl(h/2.1))]};

  // ---- the first sunrise of the year over Mount Fuji: gold clouds, cranes, pines and a red gate in the lake
  const pine=still(70,60,S=>{const L=['#164038','#22604a','#3f8c56','#8cc870'],B=['#3a221e','#5e3a2c','#8a583c','#b98658'];
    S.limb([8,58],[18,40],7,6,B,1).limb([18,40],[14,24],6,4,B,1).limb([18,38],[42,28],4,3,B,1).limb([14,26],[30,14],3,2,B,1).limb([12,46],[36,46],3,2,B,1);
    for(const l of[[[44,26,12,4.5],[54,29,9,3.6],[36,24,8,3.6]],[[30,12,11,4.4],[20,10,8,3.6],[40,15,7,3]],[[36,45,11,4],[46,47,8,3.2]],[[10,20,9,4.4],[4,24,6,3.4]]])S.blob(l.map(b=>[...b,L]),1,(x,y,t)=>rnd(x,y,341)>.8?L[min(3,t+1)]:null)});
  const craneBig=still(44,30,S=>{const W=['#9fb0cc','#d6e0ee','#ffffff','#ffffff'];
    T.poly(S,[[16,15],[8,2],[14,3],[20,6],[25,14]],(x,y)=>x+y<14?'#2c2a40':x<14&&y<5?'#2c2a40':'#ffffff',1);S.blob([[21,16,8,3.2,W]],1);T.poly(S,[[17,17],[12,28],[19,26],[26,20],[26,16]],(x,y)=>y>24?'#2c2a40':x>21?'#d6e0ee':'#f4f8fc',1);
    S.limb([28,15],[37,10],2.4,1.8,W,1).blob([[38,9,2,1.7,W]],1).part([[38,7,'#e0303c'],[39,7,'#e0303c'],[37,8,'#e0303c'],[40,9,'#d8a03c'],[41,10,'#d8a03c'],[42,10,'#d8a03c'],[33,12,'#2c2a40'],[34,12,'#2c2a40'],[35,11,'#2c2a40']]);S.limb([14,17],[4,20],1.6,1,['#2c2a40','#2c2a40','#44425c','#6a6884'])});
  V.fujiwall=1;F.fujiwall=(x,y)=>{const X=x-480,i=md(X+140,280)-140,n=md(fl((X+140)/280),2),j=n?-i:i;
    { const p=i>=-126&&i<-56?pine(i+126,y-20):i>70&&i<=140?pine(140-i,y-16):null;if(p)return p}
    {const c=j>-80&&j<-35?craneBig(j+80,y-4):j>28&&j<73?craneBig(j-28,y-12):null;if(c)return c}
    // gold clouds: long flat banks with round ends and a dark rim
    for(const[a,b,w,h]of[[4,11,24,4],[24,16,18,3.6],[96,14,24,4],[-104,12,24,4],[-70,57,30,4.4],[-42,62,24,3.8],[80,56,32,4.4],[104,61,30,4],[60,61,14,3.4],[-104,66,30,4]]){const dx=max(0,abs(j-a)-w+h),e=hyp(dx,(y-b))/h;if(e<1)return e>.8&&y>b?'#c07c24':y-b<-h*.3?'#fff2b8':y-b<h*.35?'#ffd868':'#eeb03e'}
    // the red gate standing in the lake
    {const u=j-28,v=y-50;if(v>=0&&v<25){if(v<2&&abs(u)<13+(v===0?1:0))return v===0?'#3a2a3c':'#e8503a';if(v===2&&abs(u)<12)return'#a82c2c';if(v>5&&v<8&&abs(u)<10)return v===6?'#f06a48':'#b8342e';if(abs(abs(u)-7)<1.6)return v>21?'#3a2a3c':abs(u)-7<0===u<0?'#c43a30':'#f06a48';if(v>2&&v<6&&abs(u)<1)return'#c43a30'}}
    const lake=70;if(y>lake){if(y>84+2*sin(X/13)){const e=md(X+md(fl(y/8),2)*8,16)-8,f=md(y,8),r=hyp(e,f-8);return y<86+2*sin(X/13)?'#f4d27a':r<7.6&&(r>6.4||r>3&&r<4.2)?'#2f4a7c':'#1f3260'}
      const s=j+30;if(abs(s)<5+(y-lake)*.7&&md(y+fl(sin(X)*1.2),3)<1.5)return'#ffe09a';const w=md(y*2.4+sin(X/9)*2,8);return w<1.3?'#e8a890':ramp(['#b8707c','#7c5a86','#4c4a80','#34406e'],(y-lake)/16,x,y,.8)}
    // the mountain
    const f=i<0?0:0,m=j-6,w=6+Math.pow(max(0,y-22),1.28)*.62;if(y>=22&&abs(m)<w){const snow=40+4*abs(sin(m*.42+1))+3*abs(sin(m*.19))+(m>0?2:0);const l=m<-w*.12+2*sin(y/4);if(y<snow)return y===22?'#ffffff':l?'#fff4ec':'#c4c0e4';return md(y+abs(m)*.2,9)<1?(l?'#6f6aa8':'#4a4684'):l?'#7c78b4':ramp(['#54508e','#48447f'],(y-40)/30,x,y,.8)}
    {const h=64+3*sin(X/19)+2*sin(X/7);if(y>h)return y<h+1.2?'#8f8abc':'#5f5a96'}
    const r=hyp(j+30,y-46);if(r<13)return r<8?'#fffbe4':r<11?'#fff0b0':'#ffd86a';if(r<17+dith(x,y)*4)return'#ffcf74';if(r<25+dith(x,y)*8)return'#ffb866';
    const c=smo(X/26,y/3.4,342);if(c>.68)return y<30?'#a878a8':'#ffc890';return ramp(['#33407c','#4c4c8c','#74589a','#a8689c','#dc7f8c','#f79a74','#ffb868'],y/66,x,y,1.1)};

  // ---- a palace of ice: columns, a throne-room window with northern lights, frozen banners
  const IC=['#6f8fc8','#9cbce6','#c6def6','#e8f6ff','#ffffff'],LI=['#7a78c0','#a4a0dc','#ccc8f2','#ece8ff','#ffffff'];
  const flake=(u,v,R)=>{const r=hyp(u,v);if(r>R)return 0;let a=Math.atan2(v,u)+PI/2;a=abs(md(a+PI/6,PI/3)-PI/6);const p=r*cos(a),q=r*sin(a);return q<.8||p>R*.45&&abs(q-(p-R*.45)*.9)<.7&&p<R*.78||p>R*.2&&p<R*.42&&q<R*.3&&abs(p+q*.5-R*.36)<.7?1:0};
  V.icepalace=1;F.icepalace=(x,y)=>{const X=x-480,i=md(X+66,132)-66,a=abs(i),n=fl((X+66)/132);
    // icicles along the top
    {const c=fl(X/5),q=rnd(c,401),L=7+q*11,u=md(X,5)-2,w=2.6*(1-(y-3)/L);if(y<4)return y<2?'#ffffff':'#c6def6';if(y<3+L&&abs(u)<w)return u<-.6?'#ffffff':u<1?'#cfe8fb':'#8db6e4'}
    // a column with a spiral of light round it
    if(a>51){const u=i<0?i+66:i-66,v=u/9.6;if(y<17){const w=11-(y>13?0:y>10?1.4:0);if(abs(u)<w)return y<13?IC[y<11?4:2]:round(u/w,LI)}if(abs(v)<1&&y<70){const s=md(y+u*1.1,15);return s<2?round(v,LI):s<3.2?'#8fa8dc':round(v,IC)}if(y>=64&&y<74&&abs(u)<11)return y<66?'#ffffff':y<72?round(u/11,LI):'#7a90cc'}
    // the lower wall: big polished blocks under a silver rail
    if(y>69){if(y<75)return['#ffffff','#e8f0fb','#b8c8e4','#8ea4d0','#7088bc'][y-70];const r=fl((y-75)/20),bx=md(X+(r&1)*22,44),by=md(y-75,20);if(by===19||bx===43)return'#7c9ed4';if(by===0||bx===0)return'#d8ecfc';const g=md(bx-by*1.3+rnd(fl((X+(r&1)*22)/44),r,402)*30,40);return g<4?'#bcdaf4':g>5&&g<7?'#bcdaf4':ramp(['#a8caee','#98bce6','#8cb0de'],by/20,x,y,.7)}
    // the great window
    const e=y<32?hyp(a,(y-32)*1.06):a;if(e<41&&y>5){if(e>38)return i<0||y<20?'#ffffff':'#a8bce4';if(e>36)return'#7c94cc';if(y>66)return'#e8f4ff';
      if(a<1||abs(a-19)<.8&&y>13)return'#b8cdf0';if(y===33)return'#b8cdf0';
            const mt=56-10*max(0,1-abs(i+17)/16)-15*max(0,1-abs(i-13)/19)+1.2*sin(i*1.1);if(y>mt){const p=i<-3?-17:13;return y<mt+4+abs(sin(i*.9))*2?'#ffffff':i<p?'#a4b8e8':'#6c7ec4'}
      for(const[b,k,w,h,C]of[[34,4,12,15,['#e4fff2','#86f0cc','#4fc4c0','#3c84b8']],[21,5,15,13,['#f4e4ff','#c8a0f4','#8c78e0','#5464bc']]]){const ray=.65+.35*smo(X/2.2,b,403),q=(b+k*sin(X/w+b)-y)/(h*ray)+.12;if(q>0&&q<1){const t=q+dith(x,y)*.22;return C[t<.16?0:t<.45?1:t<.75?2:3]}}
      if(rnd(x,y,404)>.985)return'#ffffff';return ramp(['#1c2560','#28367a','#354894','#4860ac'],y/56,x,y,1)}
    if(e<43)return'#8fa8dc';
    // facets of ice behind it all
    const fx=fl((X+y*.5)/17),fy=fl((X-y*.8)/23),q=rnd(fx,fy,405);if(md(X+y*.5,17)<.8)return'#e8f6ff';if(rnd(x,y,406)>.992)return'#ffffff';return ramp(['#d4eafb','#c0dcf6','#aeccf0'],q*.7+y/200,x,y,.7)};

  // ---- on stage: velvet, a rig of lamps, beams of light, and the crowd
  V.stagewall=1;F.stagewall=(x,y)=>{const X=x-480,i=md(X+110,220)-110,a=abs(i),n=md(fl((X+110)/220),2);
    // the valance: swags of velvet with gold fringe, and the side curtains
    {const m=md(X+18,36)-18,b=9+7*sqrt(max(0,1-(m/18)**2));if(y<b+3){if(y<2)return'#ffd86a';if(y>b)return md(X,2)?'#ffd86a':'#b8782a';if(y>b-1)return'#ffe9a0';const f=sin((y+abs(m)*.35)*1.15);return f>.5?'#e0407c':f>-.3?'#b0265e':'#7c1848'}if(abs(m)>16&&y<b+9)return y>b+6?'#b8782a':'#ffd86a'}
    const cw=70+5*sin(y/30)+max(0,y-50)*.1;if(a>cw){const f=sin(a*.62)+.3*sin(a*1.4+y/19);if(y>104&&y<108)return'#ffd86a';return a<cw+1.2?'#ff7aa8':f>.75?'#d63a76':f>.1?'#a82258':f>-.6?'#7a1648':'#4e0f36'}
    // the lower part: a dark panel with a row of bulbs
    if(y>77){if(y<80)return y===78?'#ff5fd0':'#7a2a9c';if(y<88){const b=md(X,10)-5;return hyp(b,y-84)<2.2?(b+y-84<-1?'#ffffff':'#ffe27a'):hyp(b,y-84)<3.6?'#6a3a4c':'#1c1430'}if(y===88)return'#4a2a78';return md(X,20)===0?'#120c22':md(y,30)===28?'#2e2050':'#1f1638'}
    // the crowd: heads, hands in the air and glow sticks
    for(const[w,t,s,c,l]of[[13,68,411,'#0c0818','#7a3a9c'],[10,63,412,'#22143e','#b04aa8']]){for(const k of[0,-1,1]){const c0=fl(X/w)+k,q=rnd(c0,s),hx=c0*w+w/2+(q-.5)*4,hy=t+q*4,u=X-hx,v=y-hy,R=w*.33;const e=hyp(u,v);if(e<R)return e>R-1.1&&v<R*.2?l:c;if(v>=R*.7&&abs(u)<R*1.35-max(0,2-v+R*.7))return c;
        if(q>.45){const ax=hx+(q>.7?1:-1)*(R+1)+(y-hy)*.12,top=hy-9-q*3;if(abs(X-ax)<1&&y>top+3&&y<hy+4)return c;if(q>.6&&abs(X-ax)<.8&&y>top-3&&y<=top+3)return['#7dffb0','#ff7ad0','#7ae8ff','#ffe27a'][fl(q*97)%4]}}}
    // the rig and its lamps
    if(y>20&&y<27){if(y===21||y===26)return'#8a86b0';if(md(X+y-21,6)<1||md(X-y+21,6)<1)return'#5e5a88'}
    let l=0,C=null;for(const[p,t,c]of n?[[-57,-.2,2],[-26,-.85,0],[26,.85,1],[57,.2,3]]:[[-57,-.2,0],[-26,-.85,1],[26,.85,2],[57,.2,3]]){const u=i-p,v=y-27;if(v>=0&&v<6&&abs(u-v*t*.4)<3-(v<2?1:0))return v===5?'#ffffff':u<-1?'#7a76a0':'#34304e';if(v>5){const d=abs(u-v*t)/(2.5+v*.3);if(d<1){l++;C=c;if(d<.35)l+=.6}}}
    if(l&&!(a<37&&y>30)){const L=[['#3a1a5c','#7a2a8c','#d050c0','#ff9ae8'],['#1c2a6c','#2a5ab0','#4fa8ec','#b0ecff'],['#4a2a3c','#9a6a30','#e0b040','#fff0a0'],['#2a2470','#5a48c0','#9a7cf0','#dcd0ff']][C],k=l*1.1-(y-32)/46;return L[k+dith(x,y)*.6>1.5?3:k+dith(x,y)*.6>.85?2:k+dith(x,y)*.6>.25?1:0]}
    // the big screen: a star, and bars that jump with the music
    if(a<37&&y>30&&y<64){if(a>35||y<33)return i<0||y<32?'#b8b4dc':'#5e5a88';const r=hyp(i,y-47),t=abs(md(Math.atan2(y-47,i)+PI/2,2*PI/5)-PI/5)/(PI/5),s=5+7.4*Math.pow(t,1.5);if(r<s)return i+y-47<-3?'#fffbe0':i+y-47<4?'#ffe27a':'#f2b43a';if(r<s+1.6)return'#7a2a6c';
      if(a>14){const k=fl((a-14)/4),h=6+rnd(k,n+(i<0?5:9),414)*17;if((a-14)%4<3&&y>62-h&&(y&1))return y<62-h*.7?'#ff7ad0':y<62-h*.35?'#b07cff':'#5fd0ff'}
      return l&&(x+y)%2?'#7a4ab0':ramp(['#3a1f78','#54289a','#7a34ae','#a844b4'],(y-32)/32,x,y,.9)}
    if(rnd(x,y,413)>.985)return'#a88af0';return ramp(['#140c26','#1c1236','#2a184c','#44206a'],(y-10)/58,x,y,1)};

  // ---- a fairy wood: old trees with tiny doors and lit windows, glowing mushrooms, fireflies
  const BK=['#2c2438','#4a3a4c','#6e5a5c','#947c6c','#b8a084'],MO=['#1f4a34','#33704a','#5a9c52','#9cd06a'];
  const home=still(64,66,S=>{ // what grows and glows on the big tree
    // a round window, a hanging lamp
    const win=(a,b,r)=>{S.blob([[a,b,r+1.8,r+1.8,['#4a2e28','#7a4c34','#a87048','#d8a468']]],1);S.part(Array.from({length:(2*r+1)**2},(_,k)=>{const u=k%(2*r+1)-r,v=fl(k/(2*r+1))-r;return u*u+v*v<=r*r+.6?[a+u,b+v,u===0||v===0?'#a8683a':u+v<0?'#fff8c0':'#ffd65a']:null}).filter(Boolean))};
    win(27,20,3);win(38,33,2);
    // the door, with steps and a lantern
    const o=[];for(let v=0;v<17;v++)for(let u=-6;u<=6;u++){const e=v<6?hyp(u,(v-6)*1.05):abs(u);if(e<=6)o.push([30+u,44+v,e>4.8?(u<0?'#d8a468':'#7a4c34'):(u+6)%3===0?'#8c2f4c':u<0?'#d8587c':'#b83e64'])}S.part(o,1).part([[33,53,'#ffe27a'],[33,54,'#c98a2c'],[29,49,'#fff0b0'],[30,49,'#ffd65a'],[29,50,'#ffd65a'],[30,50,'#ffd65a']]);
    S.blob([[30,62,9,2.4,['#6a6a80','#9494a8','#bcbccc','#e0e0ea']]],1);
    S.limb([39,47],[44,47],1.4,1.4,BK,1).blob([[44,51,2.4,2.8,['#e0a02e','#ffd65a','#fff0a0','#ffffff']]],1);
    // glowing shelf mushrooms up the bark
    for(const[a,b,w,c]of[[15,30,6,0],[17,38,5,1],[45,18,5.4,1],[46,25,4,0],[14,24,4,1]]){const r=c?['#8a4ab0','#b880e0','#dcb4ff','#f8ecff']:['#2f8f7a','#5cd0a4','#a4f4cc','#f0ffe8'];S.blob([[a,b,w,2.6,r]],1);S.part([-2,0,2].map(k=>[a+k,b+2,'#fff8d0']))}});
  const shroom=(u,v,s,c)=>{const r=s*.62,h=-v;if(h<0)return null;const cap=(u/r)**2+((h-s*.62)/(s*.42))**2;if(h>s*.58&&cap<1){if(near(u,h,[[-r*.4,s*.82,1.1],[r*.35,s*.75,1],[r*.02,s*.94,.9]]))return'#ffffff';return u<-r*.4?c[2]:u<r*.45?c[1]:c[0]}if(h<=s*.62&&abs(u)<s*.13+1)return u<0?'#fff6dc':'#d8c8b8';return null};
  V.fairywall=1;F.fairywall=(x,y)=>{const X=x-480,i=md(X+88,176)-88,n=fl((X+88)/176);
    // the leaves overhead
    {let t=9e9;for(const k of[0,1,-1]){const c=fl(X/15)+k,q=rnd(c,421),r=9+q*5;t=min(t,hyp(X-c*15-7,(y+1-q*3)*1.1)-r)}if(t<0){const v=rnd(X>>1,y>>1,422);return t>-1.4?'#173c34':v>.84?'#7cc05c':v>.5?'#33704a':'#255840'}}
    if(i>-84&&i<-20){const h=home(i+82,y-6);if(h)return h}
    // mushrooms and moss at the foot of the trees
    const gr=73+2*sin(X/14)+sin(X/5);{for(const[a,s,c]of[[-6,15,0],[4,10,1],[70,13,1],[78,8,0],[12,7,0]]){const m=shroom(i-a,y-gr-3,s,c?['#8a3a9c','#c874dc','#f0b4ff']:['#1f8a8a','#4fd4b8','#b4ffe0']);if(m)return m}}
    if(y>gr){const g=y-gr;if(g<2)return rnd(X,1,423)>.5?'#a8dc6c':'#5a9c52';if(y<92&&rnd(X>>1,y>>1,424)>.93)return rnd(X>>1,y>>1,425)>.5?'#ffd0ec':'#d8c0ff';const b=smo(X/9,y/5,426);return b>.6?'#2f6a44':b<.35?'#1c4434':'#265840'}
    // two great trunks
    for(const[c,w,s]of[[-52,20,431],[50,14,432]]){const u=i-c-1.6*sin(y/13+c),W=w+max(0,16-y)*.7+Math.pow(max(0,y-54)/19,2)*13,v=u/W;if(abs(v)<1){const g=smo(u/3+sin(y/9),y/19,s);if(v>.8&&rnd(X>>1,y>>1,433)>.4||v<-.86&&rnd(X>>1,y>>1,434)>.3)return v<0?MO[3]:MO[1];if(g>.7)return round(min(.8,v+.35),BK);if(g<.24&&v<.5)return round(max(-.6,v-.3),BK);return round(v,BK)}if(abs(v)<1+1.6/W)return'#1a1826'}
    // a string of tiny lanterns from tree to tree
    {const u=(i+32)/68;if(u>0&&u<1){const l=27+10*(1-(2*u-1)**2),m=md(i+32,11)-5;if(abs(y-l)<.6)return'#4a3a4c';const k=['#ffd65a','#ff9ac8','#a4f4cc'][md(fl((i+32)/11),3)];if(hyp(m,y-l-3.4)<2.3)return m+y-l-3.4<-1?'#ffffff':k}}
    // fireflies
    for(let k=0;k<2;k++){const bx=fl(X/27),by=fl(y/19),q=rnd(bx,by,435+k),r=hyp(X-bx*27-4-q*19,y-by*19-3-rnd(bx,by,437+k)*13);if(q>.45&&y>16){if(r<.8)return'#ffffff';if(r<1.7)return'#eaff8a';if(r<3.4&&(x+y)%2)return'#8cc878'}}
    // slim trees standing in the mist, lighter the further away
    for(const[w,c,s,t]of[[19,'#5a5a96',441,.4],[13,'#7f7cb8',442,.34]]){const k=fl(X/w),q=rnd(k,s),u=X-k*w-w/2-(q-.5)*6-sin(y/11+q*6);if(abs(u)<(w*.12+q*1.6)*(1+max(0,y-60)*.05)&&q>.25)return u<-.6?(w>15?'#706eac':'#9490ca'):c}
    const d=hyp(i-2,(y-50)*1.2);return ramp(['#fff6d0','#f6d8dc','#d8b8e0','#b4a0d8','#8c86c4','#6c6cae'],d/78+(smo(X/16,y/5,443)-.5)*.25,x,y,1)};

  // ---- a seat by the window on a train in the sky: varnished wood, brass, clouds and a long bridge
  const W5=['#4e2618','#74402a','#985a34','#bc7a44','#e0a86a'],BR=['#7a4c14','#b47c24','#e4b244','#ffe28a','#fff8d0'];
  const bags=still(60,14,S=>{const bag=(x,w,h,r,b)=>{const G=12,o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)o.push([x+i,G-h+j,r[j===0||i===0?3:j===h-1||i===w-1?0:2]]);S.part(o,1);for(const k of[x+2,x+w-4])S.part(Array.from({length:h*2},(_,q)=>[k+q%2,G-h+(q>>1),b]));S.part([[x+w/2-2,G-h-1,'#4e2618'],[x+w/2-1,G-h-2,'#4e2618'],[x+w/2,G-h-2,'#4e2618'],[x+w/2+1,G-h-1,'#4e2618']])};
    bag(3,20,9,['#6a1c2c','#a8303c','#d84a4a','#ff9a80'],'#ffe28a');bag(26,14,7,['#1c3a5c','#2f6090','#4f8cc0','#a8d4f4'],'#e0a86a');bag(43,13,8,['#5e3a1c','#96642c','#c8904a','#f0c884'],'#74402a')});
  V.trainwindow=1;F.trainwindow=(x,y)=>{const X=x-480,i=md(X+48,96)-48,a=abs(i),n=fl((X+48)/96),odd=md(n,2);
    // the luggage rack: a brass net with cases on it
    if(y<17){if(y>2&&a<31){const b=bags(odd?i+30:30-i,y-1);if(b)return b}if(y===13||y===16)return y===13?'#ffe28a':'#b47c24';if(y>13&&y<16)return md(X,4)===0?'#e4b244':'#5a2e1e';if(a>43&&a<46)return'#e4b244';return y<2?'#74402a':y%6===5?'#7a452c':smo(x/14,y/2,451)>.6?'#a2623a':'#8e5230'}
    // the window, with round corners
    const dx=max(0,a-30),dy=max(0,abs(y-41)-14),e=hyp(dx,dy);if(e<8){if(e>5)return i+(y-41)*1.6<0?(e>7?'#e0a86a':'#bc7a44'):(e>7?'#985a34':'#5c3020');if(e>4)return'#3a1c14';
      // curtains gathered at the sides
      const cw=9-max(0,min(1,(y-24)/12))*3.4;if(a>34-cw&&y<56){if(y===38||y===39)return'#ffe28a';const f=sin(a*1.9);return y>53?'#ffe28a':f>.4?'#f0604e':f>-.4?'#c93a3c':'#962838'}
      if(y===25)return i<0?'#fff8d0':'#e4b244';
      // outside
      const V0=y-52;{const m=md(X+4,26)-13,t=44+0*V0;if(y>=t&&y<t+3)return y===t?'#fff0dc':'#d8a88c';if(y>=t+3){const w=hyp(m,max(0,t+13-y));if(w>9)return m<0?'#e8bc9c':'#b8846c'}if(y===t-1&&md(X,4)===0)return'#b8846c'}
      if(y>=46){const w=md(y*2+sin(X/6)*2,6);return w<1.2?'#e4fbff':ramp(['#5cc0e0','#3fa0d4','#2f84c0'],(y-46)/14,x,y,.8)}
      for(const[c,b,s]of[[-28,40,1.1],[6,36,1.35],[40,41,.9],[74,37,1.2]]){const u=md(X-c+70,140)-70,v=y-b;let d=0;for(const[p,q,r]of[[0,0,7],[-8,2.4,5],[8,2,5.6],[-14,4,3],[15,4,3.4],[2,-3,5]])if(hyp(u/s-p,(v/s-q))<r&&v<5*s){d=max(d,1-(v/s-q+r)/(2*r)+.1)}if(d)return d+dith(x,y)*.2>.62?'#ffffff':d>.4?'#e8f2ff':'#bcd4f4'}
      if(hyp(X-30,y-30)<4.5)return'#fff8d0';return ramp(['#3f86d0','#5ca4e4','#8cc6f4','#c4e6fb'],(y-22)/26,x,y,1)}
    if(e<9)return'#4e2618';
    // between the windows: a brass lamp with a cream shade
    if(a>42){const u=i<0?i+48:i-48,v=y-28;if(v>=0&&v<8&&abs(u)<2+v*.55)return u<-1?'#ffffff':u<2?'#fff0c0':'#ecc878';if(v>=8&&v<10&&abs(u)<2)return'#e4b244';if(v>=10&&v<17&&abs(u)<1)return u<0?'#ffe28a':'#b47c24';if(v===17&&abs(u)<4)return'#e4b244';if(hyp(u,v-4)<9+dith(x,y)*4)return'#c88a50'}
    if(y>62){if(y<67)return[BR[3],BR[2],BR[1],'#3a1c14'][y-63];const p=md(X,48),j=y-70,k=min(p,47-p),l=min(k-3,j);if(k<1)return'#5c3020';if(l===0||l===3)return(l===0)===(p<24)?'#5c3020':'#b8784a';if(l>5&&l<7)return'#d09a50';const g=smo(x/3,y/17,452);return g>.62?'#8c5032':g<.36?'#74402a':'#80482e'}
    const g=smo(x/3,y/15,453);return g>.62?'#a2623a':g<.36?'#8a4e30':'#965830'};

  // ---- the palace of the sun: golden pillars, crimson silk, a great sun in gold over turquoise
  const GO=['#7a4a14','#b4761e','#e4a930','#ffd75a','#fff4b0'],DG=['#5c340e','#8c5816','#bc8424','#e0aa3a','#f8d470'];
  V.goldpalace=1;F.goldpalace=(x,y)=>{const X=x-480,i=md(X+66,132)-66,a=abs(i),u=i<0?i+66:i-66;
    // the cornice
    if(y<8)return y<2?'#fff4b0':y===2?'#b4761e':y<6?(md(X,8)<5?(md(X,8)<1?'#fff4b0':'#ffd75a'):'#8c5816'):y===6?'#ffd75a':'#7a4a14';
    // the pillars: a scrolled head, a fluted shaft, a ringed foot
    if(abs(u)<17){const w=y<14?16-(y-8)*.5:y<20?11.5:y>66?12+min(3,(y-66)*.7):10;if(abs(u)<w){const v=u/w;if(y<14){if(hyp(abs(u)-10,y-11)<3.4)return hyp(abs(u)-10,y-11)<1.2?'#7a4a14':abs(hyp(abs(u)-10,y-11)-2.2)<.6?'#b4761e':'#fff4b0';return round(v,GO)}
        if(y===14||y===19||y===66)return'#7a4a14';if(y<19)return y===16||y===17?(md(u,4)<2?'#4fd4cc':'#1f8a96'):round(v,GO);if(y>66&&y<77)return y===71?'#7a4a14':round(v,GO);if(y>=77){return y<80?(y===77?'#ffffff':'#d8c4a4'):round(v,DG)}
        const f=md(u+10,5);if((y===42||y===43)&&1)return y===42?'#fff4b0':'#b4761e';return f===4?round(min(.8,v+.4),DG):f===0?round(max(-.6,v-.35),GO):round(v,GO)}if(abs(u)<w+1.5)return'#5c1428'}
    // the lower wall: pale marble, gold lines, turquoise inlay
    if(y>69){if(y<75)return['#fff4b0','#ffd75a','#b4761e','#fffaf0','#d8c4a4'][y-70];const p=abs(i),j=y-79,d=min(48-p,j,1e9);if(d<0)return'#f0e4d4';if(d<1)return'#e4a930';if(d>3&&d<5&&y<150)return'#3fb4b4';const m=smo(X/12+y/7,y/11,461);return abs(m-.5)<.025?'#d4c0ae':m>.6?'#fdf6ec':'#f4eadc'}
    // the arch, and in it the sun
    const e=y<40?hyp(i,y-40):a;if(e>43)return e<44?'#7a4a14':(y<34&&hyp(abs(i)-42,y-14)<4.4)?(hyp(abs(i)-42,y-14)<2?'#e8405a':'#ffd75a'):md(X+y,7)===0||md(X-y,7)===0?'#c98a2c':'#e0a436';if(e>38)return e>42?'#fff4b0':e>40?(md(fl(Math.atan2(y-40,i)*13+(y>=40?y*.33:0)),2)?'#ffd75a':'#c02848'):'#b4761e';if(e>37)return'#3a0c1c';
    const r=hyp(i,y-38),t=Math.atan2(y-38,i);
    if(r<11.5){if(r>10.2)return i+y-38<0?'#fff4b0':'#b4761e';if(y===36&&(abs(abs(i)-3.5)<1.6)||y===35&&abs(abs(i)-3.5)<.8)return'#8c4a14';if(abs(i)>4&&abs(i)<8&&y>38&&y<41)return'#ff9a5a';if(y>40&&y<44&&abs(hyp(i,(y-39)*1.1)-4)<.8)return'#8c4a14';if(y===39&&i===0||y===38&&i===0)return'#c98a2c';return i*.6+(y-38)<-4?'#fff4b0':r>8.4&&i+y>40?'#e4a930':'#ffd75a'}
    {const k=md(t+PI/16,PI/8)-PI/16,m=md(Math.round(t/(PI/8)),2),L=m?23:28,b=(m?.17:.2)*(1-(r-11)/(L-11)),w=m?.05*sin((r-11)*.8):0;if(r>12&&r<L&&abs(k+w)<b)return(k+w<0)?'#ffe27a':'#d0902a'}
    if(abs(r-31)<1.2)return'#e4b03a';if(r>31){ // silk in folds beyond the ring
      const f=sin(i*.55+sin(y/12));return y>66?'#e4a930':f>.5?'#d8344e':f>-.3?'#b02040':'#801430'}
    const cx=fl((X+y)/4),cy=fl((X-y)/4),q=rnd(cx,cy,462);return md(X+y,4)===0||md(X-y,4)===0?'#176a7c':q>.8?'#7ae8dc':q>.45?'#35b0b4':'#2492a0'};

  // ================= floors ================= (d: rows from the back; persp gives a place on the ground)
  // small six-sided tiles: flowers of cream round a pink or mint middle
  F.cafetile=(x,y,d)=>{const p=persp(x,d),k=1.55,U=p.u*k+60,W=p.v*k*.9+60,c=fl(U),r=fl(W),i=U-c-.5,j=W-r-.5,gu=p.pu*k,gv=p.pv*k*.9,a=abs(i),b=abs(j),far=gv>.16,s=1-a-b; // s: how far from the corner, where the little tiles sit
    if(s<.27){const n=Math.round(U)+Math.round(W),o=i*(i>0?-1:1)*0+(U-Math.round(U))-(W-Math.round(W)),C=md(n,2)?['#d8547a','#f4809e','#ffc0d0']:['#4fae94','#84d2b8','#c8f4e4'];return s>.27-max(gu,gv)*.5?(far?C[1]:'#d8b49c'):far?C[1]:o<-.1?C[2]:o>.12?C[0]:C[1]}
    if(!far&&(s<.27+max(gu,gv)*.8||a>.5-gu*.55||b>.5-gv*.55)||far&&b>.5-gv*.5)return'#e2c2ac';
    const C=md(c+r,2)?['#f8d4d4','#ffe4e2','#fff4f2']:['#f6e6d4','#fff6ea','#ffffff'];if(!far){if(a>.5-gu*1.6&&i<0||b>.5-gv*1.6&&j>0)return C[2];if(a>.5-gu*1.6||b>.5-gv*1.6)return C[0];const g=md(i*1.2+j*.8+rnd(c,r,501),1);if(g<.1||g>.14&&g<.18)return C[2]}return C[1]};
  // old boards running away from us, green light in the gaps, and a trapdoor that will not stay shut
  F.creaky=(x,y,d)=>{const p=persp(x,d),U=p.u*1.5+60,c=fl(U),i=U-c,gu=p.pu*1.5,q=rnd(c,511),W=p.v*.5+q*3,r=fl(W),j=W-r,t=rnd(c,r,516);
    {const a=(p.u-2.25)/1.75,b=(p.v-6.6)/2.5;if(a>-.06&&a<1.06&&b>-.05&&b<1.05){ // the trapdoor
        const m=min(a,1-a)*1.75/p.pu,n=min(b,1-b)*2.5/p.pv;if(m<1.2||n<1.2)return'#1c1228';if(b>.72)return hyp((a-.36)*8,(b-.85)*9)<.62||hyp((a-.62)*8,(b-.85)*9)<.62?'#f4ffb0':b>.93?'#0e0a18':'#2c5a3a';if(b>.68)return'#a8f06a';
        if(m<2.4||n<2.4)return a<.5?'#8a6a8c':'#4a3450';if(abs(hyp((a-.5)*5,(b-.2)*8)-.75)<.24)return'#c8b8d8';const s=md(a*4,1);return s<.08?'#2c1c38':smo(a*20,b*3,512)>.55?'#6a4c70':'#5c4062'}}
    const glow=q>.8,g=smo(i*5+c*9,W*2.2,515);if(i<gu*1.1)return glow?(d>4?'#b4f47c':'#5cb85a'):'#1a1024';if(j<p.pv*.6)return'#1a1024';if(glow&&(i<gu*2.6||i>1-gu*1.6))return'#5a7c58';if(i<gu*2)return'#84648a';if(i>1-gu*1.1)return'#38243f';
    if(p.pv<.18&&j<p.pv*2.4&&j>p.pv*1.2&&(abs(i-.22)<gu*.6||abs(i-.78)<gu*.6))return'#8c7490';
    if(t>.84&&d>20){const e=hyp((i-.5)*2.2,(j-.55)*3.4);if(e<.42){if(e>.32)return'#38243f';if(t>.9&&abs(j-.55)<.035+p.pv*.3&&abs(abs(i-.5)-.06)<gu*.55)return'#c8ff8a';return'#120c1c'}if(e<.52)return'#7c5c80'} // a knothole, and somebody behind it
    return(t>.6?['#5a3e62','#6a4a70','#7a5a7e']:t>.3?['#4c3456','#5a4064','#6a4e72']:['#40294c','#4e365a','#5c4268'])[g>.62?2:g<.36?0:1]};
  // the ground of the jungle: earth and moss, stones, small ferns, and something with three toes was here
  F.junglefloor=(x,y,d)=>{const p=persp(x,d);
    // ferns and stones, further back first
    const[r0]=row(d,17,.23);for(const k of[1,0]){const r=r0+k,a=(Math.exp(r*.23)-1)*17/.23,h=(Math.exp((r+1)*.23)-1)*17/.23-a,w=h*2.7,X=x-480+r*29+4000,c=fl(X/w);for(const z of[0,1,-1]){const q=rnd(c+z,r,521);if(q<.44)continue;const cx=(c+z+.5+(rnd(c+z,r,522)-.5)*.5)*w,by=a+h*.8,u=(X-cx)/h,v=(d-by)/h;
        if(q>.8){for(const[t,L]of[[-1.15,.95],[-.62,1.15],[0,1.1],[.62,1.15],[1.15,.95]]){const s=hyp(u,v*1.35),g=Math.atan2(u,-v*1.35)-t*(.55+s*.5);if(s<L&&v<.08&&abs(g)*s<.15*(1-s/L)+.035)return abs(g)*s<.03?'#d2f08c':md(s*9,1)<.35?'#2c7440':g<0?'#6cc058':'#469a4c'}}
        else if(q>.66){const e=hyp(u/.42,(v+.12)/.26);if(e<1)return v<-.22&&u<.1?'#dcdccc':u-v*2<.35?'#aab0a4':'#7c8480';if(e<1.25&&v>-.1)return'#4a3a2c'}}}
    // the prints, in a line
    if(d>8)for(let k=0;k<9;k++){const V0=9.6-k*.98,U0=3.1-k*.62+(k%2?.46:-.46),a=-.3,dx=(p.u-U0)/.6,dy=(p.v-V0)/.6,s=dx*cos(a)-dy*sin(a),t=dx*sin(a)+dy*cos(a);if(abs(dx)>1.2||abs(dy)>1.2)continue;let e=hyp(s/.36,(t-.42)/.34)-1;for(const b of[-.72,0,.72]){const g=s*sin(b)-(t-.42)*cos(b),l=s*cos(b)+(t-.42)*sin(b);e=min(e,hyp((g-.62)/.46,l/.19)-1)}if(e<0)return e>-.16-p.pu*2?(s*.6+t>.1?'#c89a64':'#3e281e'):'#573828'}
    const n=smo(p.u*1.7+9,p.v*1.5+4,523)*.7+smo(x/7,d/4,524)*.3;if(n>.56){const t=rnd(x>>1,d,525);return t>.88?'#a4d868':t>.6?'#63a94e':n<.6?'#3d7a40':'#4c9446'}if(n>.53)return'#5a4a2e';
    if(rnd(x>>1,d,526)>.98)return rnd(x>>1,d,527)>.5?'#d8a45a':'#c8683c';return rnd(x,d,528)>.965?'#6a4630':n<.33?'#7c5236':'#8c6040'};

  // rows of square blocks, each a step lower than the last: lime on top, violet in front
  F.blockfloor=(x,y,d)=>{const X0=2*fl((x-480)/2),D=2*fl(d/2)+1,[r,f,h]=row(D,18,.2),w=2*Math.round(h*.62),X=X0+(r%2?w>>1:0)+w*50,c=fl(X/w),i=X-c*w,q=rnd(c,r,531),top=.55,J=2*fl(top*h/2);
    const C=md(c+r,2)?['#3f9a3a','#6cc83c','#92e44e','#d8ff86']:['#2c8c78','#3cb894','#62dcb0','#c0ffe0'];
    if(q<.09&&r>0){const j=2*fl(f*h/2);return j<4?'#1c1450':j<8?'#26207a':md(X0+D*2+fl(q*90)*4,18)<4&&md(D,6)<2?'#8cecff':md(D,8)<2?'#3fb4ec':'#2a86d8'} // a gap with water in it
    if(f*h<J){const j=2*fl(f*h/2);if(j<2)return C[3];if(i<2)return C[3];if(i>=w-2||j>=J-2)return C[1];
      const u=(i-w/2+1)/w,v=(f-top/2)/top;if(q>.84&&h>14){const e=max(abs(u)*2.6,abs(v)*1.5);if(e<.16)return'#ffe25a';if(e<.42&&!(abs(u)*2.6>.24&&abs(v)*1.5>.24))return u+v<0?'#ff9ad0':'#f0509c'}else if(q>.72&&h>14&&abs(u)*2.4+abs(v)*1.5<.46)return u+v<-.12?'#ffffff':u+v<.12?'#8cf4ff':'#3fbce8';
      return rnd(fl(X/4),fl(D/4),535)>.86?C[1]:rnd(fl(X/4),fl(D/4),536)>.9?C[3]:C[2]}
    const j=2*fl((f*h-J)/2),H=h-J,drip=2+2*fl(rnd(fl(X/4),r,532)*2.4);if(j<drip)return j===0?C[1]:C[0];if(j<drip+2)return'#24164e';if(i<2)return'#9a70f0';if(i>=w-2||j>H-3)return'#2a1a5e';
    const k=md(fl(X/2)+fl(D/2)*3,7);return k===0?'#7c54d8':rnd(fl(X/4),fl(D/4)+r*9,534)>.84?'#40288a':'#5c3cb0'};
  // the way to the shrine: big slabs between white gravel raked round mossy stones, and plum petals
  F.shrinepath=(x,y,d)=>{const p=persp(x,d),m=p.u/1.28;
    {const[r0,,h]=row(d,11,.2),X=x-480+r0*37+4000,w=h*3.6,c=fl(X/w),q=rnd(c,r0,541);if(q>.62){const a=(Math.exp(r0*.2)-1)*11/.2,u=(X-(c+.2+rnd(c,r0,542)*.6)*w)/h,v=(d-a-h*.5)/h*1.7,e=hyp(u,v),t=Math.atan2(v,u);if(q>.84){if(e<.42*(.66+.4*abs(cos(t*2.5+q*9))))return e<.12?'#ffe27a':v<0?'#ffb8c8':'#ee6c90'}else if(hyp(u+v*.5,v*1.3)<.17)return u<0?'#ffb8c8':'#ee6c90'}}
    // three mossy stones on each side, standing in the gravel
    let R=9;for(const[a,b,s]of[[-2.9,8,.6],[-3.5,4.7,.42],[2.6,6.3,.5],[-6.4,6.4,.7],[5.6,7.8,.8],[3.3,3.6,.36]]){const z=480/b,k=3.2/z,cx=480+a/k,cy=z-40,S=s/k,u=(x-cx)/S,v=(d-cy)/S;if(abs(u)<1.05&&v>-1&&v<.4){const t=.92*sqrt(max(0,1-Math.pow(abs(u+.12*(v<-.3?1:0)),2.4)))*(a<0?1-.25*u:1+.2*u);if(-v<t&&v<.3*sqrt(max(0,1-u*u))){const n=smo(u*4+a,v*4,548);if(-v>t-.2&&n>.35||n>.72)return u<.1?'#9cc870':'#64985a';return u-v*.8<-.2||n<.2&&u<0?'#b4b8c6':u<.45?'#8c91a4':'#626a80'}}
      R=min(R,hyp(p.u-a,(p.v-b)*.85)-s)}
    if(abs(m)<1){const W=p.v*.78+40,r=fl(W),j=W-r,cut=(rnd(r,543)-.5)*.9,left=m<cut,i=left?(m+1)/(cut+1):(m-cut)/(1-cut),gu=p.pu/1.28/(left?cut+1:1-cut),gv=p.pv*.78,l=min(i,1-i)/gu,t=min(j,1-j)/gv;if(l<1||t<.8)return'#4c5468';const q=rnd(r,left?1:2,544);if(l<2.2||t<1.9)return(i<.5&&l<2.2||j>.5&&t<1.9)?'#dce0e8':'#7c8498';
      const n=smo(x/9+r*9,d/5,545);if(n+max(0,1-min(l,t)/9)*.5>.92)return rnd(x,d,546)>.4?'#7ca068':'#94b478';return(q>.6?['#a0a6b6','#aeb4c2','#bec4d0']:q>.3?['#949aac','#a2a8b8','#b2b8c6']:['#9c9ca8','#aaaab4','#bcbcc4'])[n>.56?2:n<.36?0:1]}
    if(abs(m)<1.12)return m<0?(abs(m)<1.05?'#d8503c':'#f4806a'):abs(m)<1.05?'#c8402e':'#8c2430';
    const g=R<.75?md(R*4,1):md(p.u*2.2+.3*sin(p.v*1.3),1);if(R<.06)return'#a4aabc';return g<.2&&p.pu<.075?'#d4d9e4':g<.36?'#e8ebf1':rnd(x,d,549)>.96?'#dadee8':'#f8f8f6'};
  // clear black ice: the lake asleep under it, bubbles, white cracks, the curves of somebody's skates
  F.frozenlake=(x,y,d)=>{const p=persp(x,d),U=p.u,W=p.v,n=smo(x/21,d/8,551);
    const snow=5+3.4*sin(x/23)+2*sin(x/9)+max(0,abs(x-480)/(70+d*1.3)-1)*70;if(d<snow)return d<snow-2.2?(n>.6?'#ffffff':'#eef5fd'):d<snow-1?'#d4e4f6':'#a8c4e6';if(d<snow+1.6)return'#1a4a84';
    // a figure of eight and other curves, cut by skates
    for(const[a,b,r,o]of[[-1.62,5.2,1.3,0],[.98,5.2,1.3,3],[3.3,8.4,1.7,2],[-4,8.4,1.7,4]]){const e=abs(hyp(U-a,(W-b)*1.15)-r)/max(p.pu,p.pv),t=Math.atan2(W-b,U-a);if(e<.62&&sin(t+o)>-.8)return'#f0fbff';if(e<1.4&&sin(t+o)>-.8&&W-b<0)return'#174a80'}
    // cracks: two long ones that fork, not a net of them
    for(const[a,b,s,o]of[[-3.2,3.4,.5,0],[4.6,4.4,-.62,5]]){const c=(U-a)-s*(W-b)*2-.35*(smo(W*2.2+o,1,552)-.5)*2-.5*sin(W*1.3+o),e=abs(c)/p.pu;if(e<.7&&W>b-1.6&&W<b+3.4)return'#d4f0fc';if(e<2&&W>b-1.6&&W<b+3.4)return'#3f86bc';const c2=c-(W-b)*.9*(o?1:-1);if(W>b&&W<b+2&&abs(c2)/p.pu<.6)return'#a8d8f0'}
    // bubbles, one under another
    {const[r,,h]=row(d,13,.22),w=h*3,X=x-480+r*31+4000,c=fl(X/w),q=rnd(c,r,554);if(q>.6){const a=(Math.exp(r*.22)-1)*13/.22;for(let k=0;k<4;k++){const u=(X-(c+.3+q*.3)*w-(k%2?1:-1)*h*.13*k)/h,v=(d-a-h*(.25+k*.16))/h*1.9,e=hyp(u,v),s=.18-k*.03;if(e<s)return e>s*.62?'#a8dcf0':u+v<0?'#f0fcff':'#3f8cba'}}}
    // fish asleep, far below
    for(const[a,b,s]of[[-2.7,7,1],[2.2,4,-1],[-1.7,3.2,1],[5.2,6.4,-1]]){const u=(U-a)*s,v=(W-b)*1.3-.06*sin(u*6);if((u/.6)**2+(v/.2)**2<1||u<-.5&&u>-.92&&abs(v)<(-.38-u)*.6)return u>.3&&abs(v)<.04?'#0e3560':v<0?'#1f6394':'#2f80b0'}
    const sh=md(x*.5+d*1.3+n*22,86);if(sh<6||sh>9&&sh<11)return'#4a9cc6';return ramp(['#3a8cba','#2c78aa','#226496','#1b5284','#174474'],d/135+(n-.5)*.22,x,d,1.1)};
  // the stage: black boards, a row of bulbs at the back, pools of coloured light, confetti
  F.stagefloor=(x,y,d)=>{const X=x-480;if(d<8){const b=md(X,12)-6,e=hyp(b,(d-4)*1.1);return e<2?(b+d-4<-1?'#ffffff':'#ffe88a'):e<3.4?'#e09a3a':e<5.2&&(x+d)%2?'#6a3a5c':d>6?'#0e0a1c':'#241638'}
    if(d<13)return d<10?'#ff5fd0':d<11?'#8a2a9c':'#160e28';
    {const[r,,h]=row(d,8,.19),w=h*3.1,Y=X+r*23+4000,c=fl(Y/w),q=rnd(c,r,561);if(q>.6){const a=(Math.exp(r*.19)-1)*8/.19,u=(Y-(c+rnd(c,r,562))*w)/h,v=(d-a-h*.5)/h,t=q*31,s=u*cos(t)+v*2*sin(t),k=-u*sin(t)+v*2*cos(t);if(abs(s)<.2&&abs(k)<.11)return['#ff6fb8','#5fe0ff','#ffe25a','#8cf0a0','#ffffff'][fl(q*83)%5]}}
    const p=persp(x,d);let l=0,C=0;for(const[a,b,s,k]of[[-2.6,7.1,1.5,1],[1.7,8,1.35,2],[-.9,4.4,1.25,3],[2.35,4.6,1.2,4],[5,6.6,1.5,1],[-5.4,8.6,1.6,4],[-3.4,3.7,1.1,2],[.2,2.4,.9,1]]){const e=1-hyp((p.u-a)/s,(p.v-b)/(s*1.05));if(e>l){l=e;C=k}}
    const r=fl(sqrt(d)*2.1),edge=fl(sqrt(max(0,d-1))*2.1)!==r,n=md(x+r*61,88),g=smo(x/19,r*3+d/3,563),L=[['#1c1632','#241c3e','#2e244c'],['#7a2274','#b03a9c','#ee74cc'],['#1f4a94','#2f7cc8','#74ccf6'],['#80551f','#bc8a34','#f4d068'],['#4a2f9c','#7450cc','#b498f6']][C];
    if(edge)return l>0?L[0]:'#0e0a1c';if(n===0)return l>0?L[0]:'#120c22';if(l<=0)return L[(g>.62?2:g<.35?0:1)];const k=l*1.9+.35+(g-.5)*.7+dith(x,d)*.5;return k>1.55?L[2]:k>.8?L[1]:k>.42||(x+d)%2?L[0]:'#241c3e'};

  // a field of flowers, thick as a carpet
  const FL=[['#ffffff','#dfe6f4','#ffd23f'],['#ff9ac8','#e0609c','#ffe27a'],['#c8a4ff','#9468dc','#fff0b0'],['#ffe25a','#eeb02e','#e07a2a'],['#ff8a7a','#d84f56','#fff0b0'],['#a4d8ff','#5c9ce4','#ffffff']];
  F.flowerfield=(x,y,d)=>{const G=.15,S=7,[r0]=row(d,S,G);
    for(let r=r0+2;r>=r0&&r>=0;r--){const a=(Math.exp(r*G)-1)*S/G,h=((Math.exp((r+1)*G)-1)*S/G-a)*1.25,w=h*.98,X=x-480+r*r*13+r*29+6000,c=fl(X/w);
      for(const z of[0,1,-1]){const q=rnd(c+z,r,571);if(q<.17)continue;const cx=(c+z+.5+(rnd(c+z,r,572)-.5)*.6)*w,by=a+h*.9,H=h*(.6+rnd(c+z,r,573)*.5),u=(X-cx)/h,v=(d-by+H)/h,C=FL[fl(smo((X-x+480+(c+z)*w)/60,r/3,574)*3.2+rnd(c+z,r,575)*3)%6],k=md(fl(q*100),3);
        if(k===2){const e=hyp(u/.32,(v-.02)/.4);if(e<1&&(v>-.18||md(u*6.2+.5,1)>.3))return u<-.08?C[0]:u<.13?(v<0?C[0]:C[1]):C[1]} // a tulip
        else{const t=Math.atan2(v*1.25,u),e=hyp(u,v*1.25),R=.47*(.62+.42*abs(cos(t*(k?2.5:4)+q*9)));if(e<.15)return C[2];if(e<R)return v<.03||u<-.12?C[0]:C[1]}
        if(v>0&&d<by&&abs(u)<.05)return'#3f8a40';if(v>.3&&d<by&&(abs(u-.15)<.09-(v-.3)*.08||abs(u+.17)<.08))return u<0?'#7cc85a':'#4c9a44'}}
    const b=smo(x/3.2,d/6,576);return b>.7?'#62ae4c':b>.45?'#4a9444':b>.25?'#3a7e40':'#2f6c3c'};
  // the floor of the carriage: narrow boards, brass strips and a red runner down the middle
  F.traincar=(x,y,d)=>{const p=persp(x,d),m=p.u/1.42,a=abs(m);
    if(a<1){const g=p.pu/1.42;if(a>1-max(g*1.2,.03))return m<0?'#ffe9a0':'#d09a34';if(a>.9)return'#7a1c30';if(a>.84)return'#f4d88a';if(a>.74)return'#24386c';if(a>.71)return'#f4d88a';const W=p.v*.72+30,r=fl(W),j=W-r-.5,i=m/.7,e=abs(i)*.78+abs(j);
      if(e<.44){if(e>.37)return'#f4d88a';if(e>.31)return'#7a1c30';const t=min(abs(i)*2.6,abs(j)*2.6)+max(abs(i),abs(j))*.9;return t<.24?(i+j*-1<0?'#fff6cc':'#ffd86a'):e<.12?'#f4d88a':'#24386c'}
      if(hyp((abs(i)-.86)/.1,(abs(j)-.44)/.12)<1)return'#ffd86a';return rnd(x,d,581)>.88?'#a42a3c':smo(x/9,d/6,582)>.6?'#cc4250':'#bc3444'}
    if(a<1.05)return'#3a1e18';const U=p.u*2.3+60,c=fl(U),i=U-c,gu=p.pu*2.3,W=p.v*.36+rnd(c,583)*3,r=fl(W),j=W-r;
    {const B=p.v*.5+.2,b=(B-fl(B))/(p.pv*.5),w=max(1.6,d*.035);if(b<w)return b<w*.35?'#8c5a1c':b<w*.75?(md(p.u*5,1)<.18?'#8c5a1c':'#f0c04c'):'#fff0b0';if(b<w+1)return'#4a281c'}
    if(i<gu*.9)return'#4e2c1e';if(j<p.pv*.4)return'#4e2c1e';if(i<gu*1.9&&gu<.25)return'#c68a56';const n=smo(i*3+c*7,W*3,584),q=rnd(c,r,585);return(q>.6?['#a06640','#b0744a','#c08456']:q>.3?['#945c38','#a46a42','#b4784c']:['#885232','#98603c','#a86e46'])[n>.6?2:n<.36?0:1]};

  // gold and lapis: every stone a small tile, polished until the pillars stand in it upside down
  F.goldfloor=(x,y,d)=>{const p=persp(x,d),U=p.u*.72+50.5,W=p.v*.58+50,c=fl(U),r=fl(W),i=U-c-.5,j=W-r-.5,gu=p.pu*.72,gv=p.pv*.58,a=abs(i),b=abs(j),odd=(c+r)%2,m=max(a,b),far=gv>.075;
    const X=md(x-480+66,132)-66,wet=abs(abs(X)-66)<8+d*.05&&md(d+fl(sin(x)*1.5),6)<3; // the pillars, upside down in the polish
    if(a>.5-max(.02,gu*.9)||b>.5-max(.02,gv*.7))return far?'#b4761e':'#7a4a14';
    if(!far&&m>.42)return m>.42&&m<.42+max(.012,gv*.6)?'#7a4a14':a>.42&&b>.42?(i-j<0?'#ff9a8a':'#c8283e'):(a>b?i<0:j>0)?'#ffe88a':'#dca22c';
    const e=hyp(i,j),t=Math.atan2(j,i);
    if(odd){ // a sun set in gold on blue
      const k=abs(md(t+PI/12,PI/6)-PI/12)/(PI/12),L=md(Math.round(t/(PI/6)),2)?.25:.37;if(e<.13)return i-j<.02?'#fff4b8':'#ffd75a';if(e<.155&&!far)return'#7a4a14';if(e<L&&k<1.25*(1-(e-.1)/(L-.1)))return i-j<0?'#ffe27a':'#e4a930';
      return wet?'#5c98e4':!far&&(a+b>.68)?'#3f7cd0':i-j<-.3?'#3468bc':'#28559f'}
    // a ring and a star of turquoise on gold
    const k=abs(md(t+PI/8,PI/4)-PI/8)/(PI/8),s=md(Math.round(t/(PI/4)),2)?.19:.33;if(e<.08)return'#ff7a72';if(e<s&&k<1.3*(1-(e-.06)/(s-.06)))return i-j<0?'#5fe0d4':'#229aa4';if(!far&&abs(e-.37)<.014+gv*.25)return'#c0842a';
    return wet?'#fff4bc':i*.6-j<-.22?'#ffe07a':i*.6-j<.12?'#f8cc50':'#eab43a'};
}
