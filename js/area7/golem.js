'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Ice-block golem: somebody cut blocks out of a mountain lake, and left them in a heap round a small warm light. The blocks came with
// whatever had been frozen into them: a clock, a red mitten and a rather surprised fish. It is very strong, and it does not understand any of it.
{
  const I={edge:'#effcff',rim:'#aee4fb',mid:'#6ab9f0',deep:'#4a93e0',low:'#3a78cc',line:'#2c5cb4',side:'#3565bb',dark:'#24479a',glare:'#c4f0ff',snow:'#ffffff',snow2:'#cfdaf8',ink:'#131b48'};
  const W=190,H=106,CX=88,GR=98,RAD=Math.PI/180,Z=Math.round;
  const FISH=['...ooo....','..oOOOo..o','.oOOOOOooO','oeeOOyOoOO','oeeOOOyoOO','.oOOOOOooO','..oyOOo..o','...oo.....'],FK={o:'#d9562a',O:'#ff9a3c',y:'#ffd45e'};
  const MITT=['..rrrr..','.rRRRRr.','.rRRRRr.','.rRRRRrr','.rRRRRRr','.rRRRrr.','..rrrr..','.wwwwww.','.WWWWWW.'],MK={r:'#b82c48',R:'#f05a5e',w:'#fff2e0',W:'#d8c4d8'};
  const CLOCK=['...ggggg...','..gGGGGGg..','.gGccckcGg.','gGccckkccGg','gGccckccCGg','gkccckkkCkg','gGcccccccGg','gGccccccCGg','.gGcccCCGg.','..gGGkGGg..','...ggggg...'],CK={g:'#a86414',G:'#ffce4a',c:'#fff8e2',C:'#e8d4b4',k:'#3a2440'};
  const EYES={calm:['kkkkk','kwwkk','kwwkk','kkkkk','kkkkk'],left:['kkkkk','wwkkk','wwkkk','wkkkk','kkkkk'],right:['kkkkk','kkkww','kkkww','kkkkw','kkkkk'],up:['kwwkk','kwwkk','kkkkk','kkkkk','kkkkk'],down:['.....','kkkkk','kkkkk','kwwkk','kwwkk'],shut:['.....','.....','.....','kkkkk','.....'],hit:['k...k','.k.k.','..k..','.k.k.','k...k'],small:['.....','.kkk.','.kwk.','.kkk.','.....'],happy:['.....','.kkk.','k...k','.....','.....']};
  const MOUTH={flat:['kkkkkkkkk'],teeth:['kkkkkkkkkk','kwwkwwkwwk','kkkkkkkkkk'],o:['.kkk.','kmmmk','kmmmk','.kkk.'],wave:['.kk...kk.','k..kkk..k'],sad:['.kkkkk.','k.....k'],ouch:['kkkkkkkk','kmmmmmmk','.kwwkwwk','..kkkkk.'],smile:['k.....k','.kkkkk.']};
  // one block of clear ice, seen a little from above and from the left. o: what is frozen in it, how much snow lies on it
  function block(w,h,d,seed,o={}){
    const g=new Map(),put=(x,y,c)=>{if(c)g.set(x+','+y,c);else g.delete(x+','+y)},x0=-(w>>1),y0=-(h>>1);
    for(let i=1;i<=d;i++)for(let v=0;v<h;v++)put(x0+w-1+i,y0+v-i,i===1?I.low:v>h*.62?I.dark:I.side);
    for(let j=1;j<=d;j++)for(let u=(j===d?1:0);u<w-(j===d?1:0);u++)put(x0+u+j,y0-j,o.bare?(j<2?I.edge:I.rim):u>w-4?I.snow2:I.snow);
    if(!o.bare)for(let u=2;u<w-3;u++){const n=Z(1.5*Math.sin((u-1)/(w-3)*Math.PI)**.6+Math.sin(u*.55+seed)*.9);for(let j=0;j<n;j++)put(x0+u+d,y0-d-1-j,I.snow);if(w-u<9&&n>0)put(x0+u+d,y0-d-n,I.snow2)}
    for(let v=0;v<h;v++)for(let u=0;u<w;u++){const cu=Math.min(u,w-1-u),cv=Math.min(v,h-1-v),r=cu+cv,chip=(u<w/2?1:2)+(v<h/2?0:2),lim=chip===(seed%4)+1?4:v<h/2?1:2;if(r<lim){put(x0+u,y0+v,u>w/2&&v<h/2?I.low:null);continue}
      let c=v>h*.66?I.deep:I.mid;const inn=u>3&&v>3&&u<w-4&&v<h-4;if(inn)c=v>h*.6?I.low:I.deep;if(inn&&(u===4||v===4))c=I.mid;
      const s=u+v*1.0-(w*.34|0);if(s>=0&&s<3&&v<h-3)c=I.rim;else if(s>=5&&s<6&&v<h-4)c=I.mid;if(u===0||v===0)c=I.edge;else if(u===1||v===1)c=I.rim;else if(u===w-1||v===h-1)c=I.line;else if(u===w-2||v===h-2)c=I.low;if(r===lim&&c!==I.edge)c=v<h/2||u<w/2?I.edge:I.line;
      put(x0+u,y0+v,c)}
    for(let i=0;i<(w*h)/70;i++){const u=3+Z(fxRand(i,seed)*(w-7)),v=4+Z(fxRand(i,seed+3)*(h-8));put(x0+u,y0+v,I.glare);if(i%3===0)put(x0+u+1,y0+v,I.rim)}
    if(!o.bare)for(let u=0;u<w;u++){const n=Z(1.2+Math.sin(u*.8+seed)*1.1+fxRand(u,seed)*.9);for(let v=0;v<n;v++)if(u||v)put(x0+u,y0+v,v===n-1&&n>1?I.snow2:I.snow)}
    if(o.art)for(const[rows,keys,ax,ay]of o.art)rows.forEach((r,j)=>[...r].forEach((q,i)=>{const c=keys[q];if(c)put(ax+i,ay+j,(ax+i+ay+j-x0-y0-(w*.34|0)+60)%60===1&&!o.clear?I.rim:c)}));
    if(o.drip)for(const[u,l]of o.drip)for(let i=0;i<l;i++){put(x0+u,y0+h+i,i<l*.5?I.rim:I.edge);if(i<l-2)put(x0+u+1,y0+h+i,I.low)}
    if(o.more)o.more(put);return[...g].map(([k,c])=>{const[x,y]=k.split(',');return[+x,+y,c]});
  }
  // every block is cut once, and turned in steps; after that it is only stamped
  const cut=new Map(),turned=new Map();
  const get=(k,make)=>{if(!cut.has(k))cut.set(k,make());return cut.get(k)};
  function turnTo(k,make,r){r=((Z(r/10)*10)%360+360)%360;const id=k+'@'+r;let o=turned.get(id);if(!o){const src=get(k,make);if(!r)o=src;else{const m=new Map(src.map(([x,y,c])=>[x*1000+y,c])),R=Math.ceil(Math.max(...src.map(([x,y])=>Math.hypot(x,y))))+1,c=Math.cos(r*RAD),s=Math.sin(r*RAD);o=[];for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const q=m.get(Z(x*c+y*s)*1000+Z(y*c-x*s));if(q)o.push([x,y,q])}}turned.set(id,o)}return o}
  const eye=f=>({...FK,e:'#ffffff'}),fishArt=f=>{const E=f===1?[[-6,0,'w'],[-5,0,'w']]:0;return E};
  const make={
    chest:l=>()=>block(38,25,8,3,{art:[[CLOCK,CK,-11,-6]],drip:[[4,4],[8,6],[29,5],[33,3]],more:put=>{ // the light: a warm heart, and the ice round it lit up
      const cx=10,cy=1;for(let y=-10;y<=10;y++)for(let x=-10;x<=10;x++){const d=Math.hypot(x,y*1.05),R=[0,4,6.4,8.6][l];if(d<R)put(cx+x,cy+y,d<R*.34?'#fffbe0':d<R*.58?'#ffd76a':d<R*.8?'#f79a4a':(x+y)&1?'#c9708a':null||'#7a80c8')}
      if(!l)for(const[x,y]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]])put(cx+x,cy+y,'#8a6a8a')}}),
    hips:()=>block(24,11,6,8,{bare:1}),leg:()=>block(15,14,5,5),leg2:()=>block(14,14,5,9),arm:()=>{const o=[];for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const d=Math.abs(x)**2.6+Math.abs(y)**2.6;if(d>6.6**2.6)continue;const l=-x*.8-y;o.push([x,y,d>5.4**2.6&&l>2?I.edge:l>7?I.rim:l>0?I.mid:l>-5?I.deep:l>-9?I.low:I.line])}for(const[x,y]of[[-2,-2],[-1,-3],[0,-4],[2,1]])o.push([x,y,I.glare]);return o},
    fist:f=>()=>block(20,18,5,6,{art:[[FISH,{...FK,e:'#ffffff'},-6,-3]],more:put=>{const k=I.ink;if(f===0){put(-5,0,k);put(-5,1,k)}else if(f===1){put(-6,0,k);put(-6,1,k)}else if(f===2){put(-6,0,FK.O);put(-5,0,FK.O);put(-6,1,k);put(-5,1,k)}else{put(-5,0,k);put(-6,1,k)}}}),
    mitt:()=>block(18,17,5,11,{art:[[MITT,MK,-4,-4]]}),
    head:(e,m,t,b)=>()=>block(24,19,6,16,{more:put=>{for(let y=3;y<9;y++){for(const[x,c]of[[-13,I.rim],[-14,y===3||y===8?null:I.edge],[12,I.low]])if(c)put(x,y,c)}put(-13,8,I.low); // the face slides over the front as the head turns; from behind there is only a crack
      const F=(x,y,c)=>{const X=x+t*13;if(Math.abs(X+.5)<=11)put(Z(X),y,c)},E=EYES[e],M=MOUTH[m],pal={k:I.ink,w:'#ffffff',m:'#5a2458'};
      for(const[s,x]of[[0,-10],[1,2]])for(let j=-1;j<=5;j++)for(let i=-1;i<=5;i++)if((j>-1&&j<5)||(i>-1&&i<5))F(x+i,-4+j,j===5||i===5?I.low:I.mid);
      for(const x of[-10,2])E.forEach((r,j)=>[...r].forEach((q,i)=>{if(pal[q])F(x+i,-4+j,pal[q])}));
      if(b)for(const[x,g]of[[-11,b===2?.45:b===3?-.3:0],[1,b===2?-.45:b===3?.3:0]])for(let i=0;i<7;i++){const y=-7+Z((i-3)*g)-(x>0&&b===1?2:0);F(x+i,y,I.snow);F(x+i,y+1,I.snow2);F(x+i,y+2,I.line)}
      M.forEach((r,j)=>[...r].forEach((q,i)=>{if(pal[q])F(-6+Z((9-r.length)/2)+i,(M.length>2?4:5)+j,pal[q])}));
      if(t>=1.5)for(const[x,y]of[[-2,-4],[-1,-3],[-1,-2],[0,-1],[1,0],[0,1],[0,2],[1,3],[-2,-1],[-3,0],[2,1],[3,1]])put(x,y,I.edge);
      // a sprig of pine that was in the lake too
      for(const[x,y,c]of[[5,-11,'#6a4a3a'],[5,-12,'#6a4a3a'],[6,-13,'#6a4a3a'],[6,-14,'#6a4a3a'],[7,-15,'#2f9a62'],[7,-16,'#5ccf7e'],[7,-17,'#a8f0a0'],[5,-14,'#2f9a62'],[4,-15,'#5ccf7e'],[3,-16,'#5ccf7e'],[8,-13,'#1f6e52'],[9,-14,'#2f9a62'],[10,-15,'#5ccf7e'],[4,-13,'#1f6e52'],[3,-14,'#2f9a62'],[2,-14,'#5ccf7e'],[8,-15,'#2f9a62'],[9,-16,'#5ccf7e'],[6,-16,'#5ccf7e'],[8,-17,'#a8f0a0']])put(x,y,c)}}),
    cube:l=>()=>block(46,46,11,21,{art:[[FISH,{...FK,e:'#ffffff'},-17,7],[MITT,MK,9,-16],[CLOCK,CK,-16,-14]],more:put=>{put(-16,10,I.ink);put(-16,11,I.ink);const cx=6,cy=5;for(let y=-12;y<=12;y++)for(let x=-12;x<=12;x++){const d=Math.hypot(x,y),R=[0,4,7,11][l];if(d<R)put(cx+x,cy+y,d<R*.34?'#fffbe0':d<R*.58?'#ffd76a':d<R*.8?'#f79a4a':(x+y)&1?'#c9708a':'#7a80c8')}}}),
  };
  const headPics={},headPic=(e,m,t,b,r)=>{const k=[e,m,t,b,((Z(r/20)*20)%360+360)%360].join();if(!headPics[k]){const S=pxSheet(64,64);S.part(turnTo('head'+[e,m,t,b],make.head(e,m,t,b),Z(r/20)*20).map(([x,y,c])=>[x+32,y+34,c]),0);headPics[k]=S.done().flatMap((q,y)=>q.flatMap((c,x)=>c?[[x-32,y-34,c]]:[]))}return headPics[k]};
  // where every block belongs, from the middle of the feet: the middle of its front
  const REST={l1:[-11,-7],l2:[9,-7],hip:[-1,-18],chest:[-1,-34],head:[-5,-55],f1:[-31,-16],f2:[27,-17]};
  function draw(p){
    const{b=[0,0],c=[0,0],l1=[0,0,0],l2=[0,0,0],hip=[0,0,0],chest=[0,0,0],head=[0,0,0],f1=[0,0,0],f2=[0,0,0],light=2,eyes='calm',mouth='flat',brow=1,turn=0,fish=0,cube=0,no='',front=0,arms=1}=p,S=pxSheet(W,H);
    const at=(k,q,up)=>[CX+REST[k][0]+q[0]+(up?b[0]:0)+(up>1?c[0]:0),GR+REST[k][1]+q[1]+(up?b[1]:0)+(up>1?c[1]:0)];
    const stamp=(k,mk,[x,y],r=0,sep=1)=>S.part(turnTo(k,mk,r).map(([i,j,q])=>[Z(x)+i,Z(y)+j,q]),sep);
    if(cube){stamp('cube'+light,make.cube(light),[CX+cube-1,GR-24+(p.up||0)],p.spin||0,0);return S.done()}
    const C=at('chest',chest,2),has=k=>!no.includes(k),ar=(chest[2]||0)*RAD;
    const limb=(k,q,sx)=>{const F=at(k,q,2),s=[C[0]+Math.cos(ar)*sx+Math.sin(ar)*6,C[1]-6+Math.sin(ar)*sx],d=[F[0]-s[0],F[1]-s[1]],L=Math.hypot(...d),n=L>32?2:1;if(arms)for(let i=0;i<n;i++){const u=n>1?.24+i*.38:.42;stamp('arm',make.arm,[s[0]+d[0]*u,s[1]+d[1]*u])}return F};
    const HD=()=>has('h')&&stamp('head'+[eyes,mouth,turn,brow],()=>make.head(eyes,mouth,turn,brow)(),at('head',head,2),head[2]);
    if(has('2')){const F=limb('f2',f2,20);stamp('mitt',make.mitt,F,f2[2])}
    if(has('r'))stamp('leg2',make.leg2,at('l2',l2),l2[2]);if(has('l'))stamp('leg',make.leg,at('l1',l1),l1[2]);
    if(has('p'))stamp('hips',make.hips,at('hip',hip,1),hip[2]);if(!front&&has('h')&&p.back)HD();
    if(has('c'))stamp('chest'+light,make.chest(light),C,chest[2]);if(!front&&!p.back)HD();
    if(has('1')){const F=limb('f1',f1,-19);if(front)HD();stamp('fist'+fish,make.fist(fish),F,f1[2])}else if(front)HD();
    return S.done();
  }
  const mix=(a,b,u)=>typeof b==='number'?a+(b-a)*u:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,u)):b;
  const N3=[0,0,0],B0={dx:0,size:1,b:[0,0],c:[0,0],l1:N3,l2:N3,hip:N3,chest:N3,head:N3,f1:N3,f2:N3,light:2,eyes:'calm',mouth:'flat',brow:1,turn:0,fish:0,cube:0,no:'',front:0,arms:1,back:0,up:0,spin:0},SNAP='light brow fish cube front arms back size'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);last=o;out.push([o,1])}}return out};
  const HOLD={f1:[1,-35,0],f2:[-10,-36,0],front:1},GROPE=k=>({no:'h',f1:[10+(k>>1)%2*3,-27-(k>>1)%2*4,0],f2:[-11-(k>>1)%2*3,-31+(k>>1)%2*4,0],fish:k>7?1:3,light:k%5===0?1:2});
  // the head by itself: a square thing that rolls. [middle x, how high its middle is, how far it has turned]
  const roll=(x,r)=>[x,9.5*(Math.abs(Math.cos(r*RAD))+Math.abs(Math.sin(r*RAD)))+2,r];
  const headAt=k=>{ // ticks 15 to 33 of the attack; x is from the golem's own place
    if(k<22){const u=(k-14)/7;return roll(-34-u*66,-u*540)}
    if(k<28){const u=(k-21)/7;return[-100+u*52,24+Math.sin(u*Math.PI)*36-u*10,-540+u*360]}
    const u=(k-27)/6;return[-48+u*43,14+Math.sin(u*Math.PI)*30+u*41,-180+u*360]};
  // coming apart. at(t): ticks since something happened; drop: falls so far and gives one small bounce
  const drop=(t,h)=>t<=0?0:t*t*1.5<h?t*t*1.5:h-Math.max(0,Math.sin(Math.min(1,(t-Math.sqrt(h/1.5))/4)*Math.PI)*Math.min(4,h*.2)),glide=(t,a)=>t<=0?0:t*t*a;
  const apart=k=>{const t=k+7,q={eyes:'left',mouth:'flat',brow:1,light:t%3?1:2,fish:t<13?0:t<16?2:1,no:'',size:t<22?1:.55},hop=t-17;
    q.f1=[hop>0?glide(hop,.42)+hop*2:0,drop(t-6,7)-(hop>0?Math.abs(Math.sin(hop*.62))*11:0),hop>0?Z(Math.sin(hop*.62)*2)*10:0];q.f2=[glide(t-13,.62),drop(t-9,8),0];q.arms=t<7?1:0;
    const c=Math.max(0,t-15);q.chest=[Math.min(30,c*5)+glide(c-7,.6),drop(c,8)-(c>0&&c<5?3:0),Math.min(90,c*15)];q.head=[0,drop(t-17,21),0];if(t>=9&&t<17){q.eyes=t<13?'left':'right';q.mouth='o';q.brow=3}else if(t<29){q.eyes=t<21?'calm':'down';q.mouth=t<21?'ouch':'o'}
    const run=t-29;if(run>=0){const g=glide(run-3,1.5);q.hip=[g,run%2?-2:0,run>3?10:0];q.l1=[g+(run%2?-3:3),run%2?-5:0,run%2?-20:20];q.l2=[g+(run%2?3:-3),run%2?0:-5,run%2?20:-20];q.eyes=run<3?'down':run<7?'calm':'shut';q.mouth=run<7?'flat':'ouch';q.brow=run<3?1:3;q.head=[0,21+drop(t-35,25),0]}
    if(t>=9&&q.f1[0]>118)q.no+='1';if(q.f2[0]>80)q.no+='2';if(q.chest[0]>112)q.no+='c';if(run>=0&&q.hip[0]>108)q.no+='plr';return q};
  const ALONE={no:'12cplr',size:.55,head:[0,46,0]};
  const M=MONSTERS.golem={draw:p=>draw({...p,turn:Z((p.turn||0)*4)/4}),w:W,h:H,x:CX,g:GR,land:22,gone:66,moves:{
    // a big block of ice comes in over the snow like a curling stone. A light goes on in it; it cracks along straight lines; and it unpacks itself, head last and back to front
    arrive:track([[(k,u)=>({cube:1,light:0,dx:Z(96*(1-u)**2)}),15],[{cube:1,light:0,spin:-10,up:-3,dx:-2},2],[{cube:1,light:0},3],[{cube:1,light:1},2],[{cube:1,light:0},2],[{cube:1,light:2},3],[k=>({cube:1,light:k%2?3:2,dx:k%2}),6],[{b:[0,9],c:[0,3],head:[4,30,0],turn:2,back:1,f1:[13,0,0],f2:[-12,-2,0],light:3},2],[{b:[0,-3],c:[0,2],head:[4,28,0],turn:2,back:1,f1:[13,-2,0],f2:[-12,-6,0],light:3},3,2],[{c:[0,1],head:[4,26,0],turn:2,back:1,f1:[-4,-6,0],f2:[-12,-6,0]},2,1],[{head:[4,26,0],turn:2,back:1,f1:[0,1,0],f2:[4,-6,0]},2,1],[{head:[2,-7,0],turn:2,f2:[0,1,0]},2,1],[{head:[0,1,0],turn:2},4,1],[(k,u)=>({turn:2+u*2,eyes:'calm',brow:1}),1],[(k,u)=>({turn:-2+u*1.75,head:[0,0,0]}),5],[{eyes:'shut'},2],[{eyes:'left',brow:2,mouth:'teeth'},4],[{},3]]),
    // shifts its weight, one block after another. Then it finds a fish in its fist, again. They look at each other. It gives the fish a shake, and that does not help
    idle:track([[k=>({light:k===3||k===4?3:2}),7],[{l1:[-1,-5,-10],b:[2,-1],head:[1,0,0]},4,3],[{l1:[0,-1,0],b:[1,0]},1],[{b:[0,1]},1],[{b:[-1,1],c:[0,1]},2],[{l2:[1,-5,10],b:[-2,-1],head:[-1,0,0]},4,3],[{l2:[0,-1,0],b:[-1,0]},1],[{b:[0,1],c:[0,1]},1],[{eyes:'down',head:[0,1,0]},4,2],[{eyes:'down',f1:[-3,-10,0],mouth:'o'},3,3],[{eyes:'left',f1:[-4,-27,0],brow:3,mouth:'o'},4,3],[{eyes:'left',f1:[-4,-27,0],fish:2,brow:3,mouth:'o'},2],[{eyes:'left',f1:[-4,-27,0],fish:3,brow:3,mouth:'o'},3],[{eyes:'left',f1:[-4,-27,0],fish:3,head:[-1,1,-10],brow:1,mouth:'wave'},8],[k=>({eyes:'left',f1:[-4+(k%2?2:-1),-27+(k%2?-3:1),k%2?10:-10],fish:2,brow:2,mouth:'teeth'}),6],[{eyes:'left',f1:[-4,-27,0],fish:1,brow:3,mouth:'flat'},6],[{eyes:'calm',f1:[-4,-13,0],mouth:'wave'},3,3],[{f1:[0,1,0],b:[0,1],mouth:'wave'},2,1],[{},4]]),
    // takes off its own head, bowls it along the snow, and feels about for it until it comes back. It goes on upside down first
    attack:track([[{eyes:'left',brow:2,mouth:'teeth',c:[1,0]},2],[{...HOLD,eyes:'left',brow:2,mouth:'teeth'},3,2],[{f1:[1,-43,0],f2:[-10,-44,0],front:1,head:[0,-8,0],eyes:'up',brow:3,mouth:'o'},2,1],[{f1:[37,-29,0],front:1,f2:[2,-8,0],head:[27,-11,20],eyes:'left',brow:2,mouth:'teeth',c:[5,1],chest:[0,0,10],l1:[-3,-6,-10],b:[2,0]},7,4],
      [{no:'h',f1:[-13,5,0],f2:[5,-9,0],c:[-6,3],chest:[0,0,-10],l1:[-6,0,0],b:[-2,1]},5,1],[{no:'h',f1:[-8,-3,0],c:[-2,1],b:[-1,0]},3,3],[GROPE,11,2],[{eyes:'calm',mouth:'flat',head:[0,2,180],c:[0,2],b:[0,1],f1:[-6,-20,0],f2:[6,-22,0]},2,1],[{eyes:'left',mouth:'flat',brow:3,head:[0,0,180]},4],[{...HOLD,eyes:'shut',mouth:'ouch',head:[0,-3,90]},2,1],[{...HOLD,eyes:'happy',mouth:'smile',f1:[-2,-32,0]},3],[{},2]]),
    hurt:[[{...B0,b:[4,0],c:[6,-1],chest:[0,0,10],head:[-5,-7,-20],f1:[-6,-10,-20],f2:[8,-13,30],eyes:'hit',mouth:'ouch',brow:0,light:3,fish:2},2],[{...B0,b:[5,0],c:[5,1],head:[3,1,90],f1:[-2,-3,0],f2:[4,-4,10],eyes:'left',mouth:'ouch',brow:3,light:1,fish:2},4],[{...B0,b:[2,0],c:[2,1],...HOLD,head:[0,-1,40],eyes:'shut',mouth:'wave',light:1},2],[{...B0,head:[0,1,0],eyes:'shut',mouth:'wave',f1:[0,-4,0],f2:[0,-6,0]},2],[{...B0,eyes:'left'},2]],
    // block by block: a fist (the fish has had enough and hops off in it), the other, the chest; then the legs find out that they are free. The head has not understood yet
    escape:track([[{b:[4,0],c:[6,-1],chest:[0,0,10],head:[-5,-7,-20],f1:[-6,-10,-20],f2:[8,-13,30],eyes:'hit',mouth:'ouch',brow:0,light:3,fish:2},3],[{b:[3,0],c:[2,0],head:[0,1,20],eyes:'hit',mouth:'ouch',brow:3,light:1,fish:2},4,2],[apart,34],[{...ALONE,eyes:'left',mouth:'flat',brow:1},4],[{...ALONE,eyes:'right',mouth:'flat',brow:1},4],[{...ALONE,eyes:'calm',mouth:'wave',brow:3},5],[(k,u)=>({...ALONE,dx:Z(100*u*u),eyes:'calm',mouth:u<.4?'wave':'o',brow:3,turn:((k*.35+2)%4)-2}),20]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T;
      const HD=(e,m,t,b,X,Y,r)=>{for(const[i,j,c]of headPic(e,m,t,b,r))p(Z(X)+i,Z(Y)+j,c)};
      const mark=(X,Y,rows,c)=>rows.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.')p(X+i,Y+j,q==='o'?c:'#1c2350')})),ASK=['.kkkk..','kooook.','kokkook','.k.kook','..kook.','..kkk..','..kook.','..kkkk.'];
      if(mv==='arrive'){if(k<16){const d=M.moves.arrive[k][0].dx;for(let i=0;i<4;i++)puff(p,(k+i*3)%9,x+d-26+i*2,G,3+i%3,FX_C.snow,i);for(let i=0;i<60;i+=1)if(x+d+22+i<200)p(x+d+22+i,G+1+(i%7===0),i%3?'#aab2e2':'#ffffff');for(let i=0;i<5;i++)p(x+d+34+i*9,G-10-i*7,'#cfe6ff')}
        ring(p,k-15,x,G,16,38,FX_C.snow,.22,7);puff(p,k-15,x-26,G,8);if(k>=20&&k<27)glint(p,k%4,x+6,G-19,5,FX_C.warm);
        // cut lines, one after the other
        if(k>=27&&k<33){const n=k-27,L=[[-22,-33,20,-33],[-9,-46,-9,-2],[-22,-18,22,-18],[9,-46,9,-18],[2,-18,2,-2]];for(let i=0;i<=Math.min(4,n);i++){const[a,b,c,d]=L[i],m=Math.max(Math.abs(c-a),Math.abs(d-b));for(let j=0;j<=m;j++){const X=x+a+(c-a)*j/m,Y=G+b+(d-b)*j/m;p(X,Y,'#ffffff');p(X+1,Y+1,'#16307a')}if(i===n)star(p,n%2,x+c,G+d,7,FX_C.ice)}}
        bits(p,k-33,x,G-26,30,FX_C.ice,{sp:3.4,up:2,seed:3});puff(p,k-33,x-22,G,9);puff(p,k-33,x+22,G,9,FX_C.snow,3);puff(p,k-40,x-31,G,6);puff(p,k-42,x+28,G,6,FX_C.snow,5);star(p,k-44,x-5,G-45,8,FX_C.ice);bits(p,k-44,x-5,G-46,10,FX_C.snow,{sp:2,seed:7});puff(p,k-55,x-14,G,4)}
      if(mv==='idle'){const t=k%66;puff(p,t-11,x-14,G,4);puff(p,t-19,x+10,G,4,FX_C.snow,3);bits(p,t-11,x-2,G-60,6,FX_C.snow,{sp:1.2,up:.4,seed:4});bits(p,t-19,x+14,G-44,6,FX_C.snow,{sp:1.2,up:.4,seed:6});if(t>=35&&t<46)mark(x+12,G-86-(t<37?0:1),ASK,'#bff0ff');
        if(t>=46&&t<52&&t%2)for(const[a,b]of[[-52,-52],[-53,-44],[-25,-56]]){p(x+a,G+b,'#ffffff');p(x+a+(a<-30?-1:1),G+b-1,'#ffffff')}bits(p,t-47,x-38,G-34,7,FX_C.snow,{sp:1.4,up:.6,seed:8});puff(p,t-61,x-31,G,5)}
      if(mv==='attack'){star(p,k-5,x-5,G-46,9,FX_C.ice);bits(p,k-5,x-5,G-46,9,FX_C.ice,{sp:2.2,seed:4});puff(p,k-14,x-18,G,7);
        if(k>=14&&k<33){const[a,b,r]=headAt(k);for(let i=0;i<Math.min(66,(Math.min(k,21)-14)*9.6);i++)if(k<26||i%3)p(x-38-i,G+1,i%2?'#9aa4da':'#b4bce8');HD(k<22?'hit':k<28?'left':'up',k<22?'ouch':'o',0,3,x+a,G-b,r);
          if(k<22){for(let i=1;i<4;i++)puff(p,i,x+a+i*11,G,4.4-i*.6,FX_C.snow,k+i);for(let i=0;i<3;i++)for(let j=0;j<7;j++)p(x+a+16+i*3+j,G-6-i*7,'#d8f4ff')}}
        star(p,k-22,x-100+4,G-24,15,FX_C.ice);bits(p,k-22,hx+44,G-20,22,FX_C.ice,{sp:3.6,up:1.6,seed:5});puff(p,k-22,hx+44,G,9);ring(p,k-22,hx+44,G,8,26,FX_C.snow,.25,6);puff(p,k-27,x-48,G,4);star(p,k-33,x-5,G-44,8,FX_C.ice);bits(p,k-33,x-5,G-46,12,FX_C.snow,{sp:2.2,seed:9});if(k>=34&&k<39)mark(x+12,G-86,ASK,'#bff0ff');star(p,k-41,x+8,G-60,7,FX_C.gold)}
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-16,G-38,24,FX_C.ice,{sp:3.6,seed:2});bits(p,k,x,G-52,10,FX_C.snow,{sp:2,seed:3});puff(p,k,x-10,G,5);star(p,k-7,x-5,G-46,7,FX_C.ice)}
      if(mv==='escape'){bits(p,k,x-16,G-38,24,FX_C.ice,{sp:3.6,seed:2});puff(p,k-9,x-31,G,7);puff(p,k-12,x+28,G,7,FX_C.snow,2);puff(p,k-20,x+30,G,11,FX_C.snow,3);bits(p,k-20,x+26,G-4,16,FX_C.ice,{sp:2.8,up:1.4,seed:6});star(p,k-21,x-4,G-24,7,FX_C.ice);
        for(let i=0;i<5;i++)puff(p,k-33-i,x+4+i*14,G,4.5,FX_C.snow,i);if(k>=30&&k<33)for(let i=0;i<3;i++)puff(p,(k+i)%3,x+12+i*6,G,3,FX_C.snow,i+k);puff(p,k-39,x-4,G,9);bits(p,k-39,x-4,G-4,12,FX_C.snow,{sp:2.4,seed:8});ring(p,k-39,x-4,G,8,26,FX_C.snow,.22,6);
        if(k>=43&&k<54)mark(x+10,G-40-(k<45?0:1),ASK,'#bff0ff');if(k>=55){const d=(M.moves.escape[Math.min(k,73)]||[{dx:200}])[0].dx;for(let i=0;i<d&&x-14+i<200;i++)p(x-14+i,G+1,i%3?'#aab2e2':'#ffffff');if(k%2)puff(p,1+k%3,x+d-18,G,2.6,FX_C.snow,k)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
