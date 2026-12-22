'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Rubber duck admiral: a very big bath duck in a bicorne, commander of a fleet of very small bath ducks. It never leaves the
// water, so the puddle goes with it. It squeaks when it salutes, and pretends that it did not.
{
  const W0=128,H0=98,X0=66,G0=90,sheet=()=>pxSheet(W0,H0); // it needs more room than most: a hat, a tail and a puddle
  const C={
    rub:['#c06c1c','#f0a922','#ffd843','#fff3a4'],bill:['#a8341e','#e8602a','#ff953e','#ffd294'],navy:['#141a3e','#25316a','#3b509a','#7a92d4'],
    gold:['#a05f1a','#e3a02b','#ffd75e','#fff6c8'],water:['#3179ad','#55aed8','#9fe0f0','#effdff'],foam:['#a9bfe6','#d5e4f8','#f4faff','#ffffff'],
    plug:['#1c1a2e','#3a3850','#66647e','#a5a5bd'],chain:['#7c86a6','#b8c3da','#eef3fb','#ffffff'],
  };
  const R=Math.round,EYES={
    stern:['kkkk..kkkkk','.wwk...wwwk','.kkw...kkww','.kkw...kkww','.ww....www.'],
    look:['kkkk..kkkkk','.wwk...wwwk','.wkk...wwkk','.wkk...wwkk','.ww....www.'],
    down:['kkkk..kkkkk','.wwk...wwwk','.www...wwww','.kkw...kkww','.kk....kkw.'],
    wide:['.ww....www.','.www..wwwww','.kww..wkkww','.www..wkkww','.ww....www.'],
    shut:['...........','...........','kkk...kkkk.','..k......k.'],
    proud:['...........','.kk....kkk.','k..k..k...k'],
    hurt:['k..k..k...k','.kk....k.k.','.kk.....k..','k..k...k.k.','......k...k'],
    dizzy:['.kkk..kkkk.','k..k..k...k','k.kk..k.k.k','k.....k.kk.','.kk...k....'],
  };
  const KID=['..yYy....','.yYYyy...','.yKyyy..y','oOyyyyyyy','.oyYyyyyd','.yYyyyydd','..dydddd.'];
  const sprite=(rows,k)=>pxSheet(rows[0].length+4,rows.length+4).map(rows,k,2,2).done();
  const kidK={y:C.rub[2],Y:C.rub[3],d:C.rub[1],K:'#2a0f1a',o:C.bill[1],O:C.bill[2]},kid=sprite(KID,kidK),kidR=kid.map(r=>r.slice().reverse());
  const put=(p,s,x,y)=>s.forEach((r,j)=>r.forEach((c,i)=>c&&p(x+i-6,y+j-9,c))); // x,y = the middle of its waterline

  // the hat: wide as a boat, gold along the top edge, a cockade and a tassel at each corner
  function hat(T,x,y,a=0){
    const H=sheet(),o=[];for(let i=-17;i<=17;i++){const t=Math.abs(i)/17,top=-12.5*(1-Math.pow(t,2.1)),bot=2-Math.pow(t,2)*1.4+t*2;
      for(let j=Math.floor(top);j<=bot;j++){const e=j-top;o.push([x+i,y+j,e<1.2?C.gold[i<-4?3:i<6?2:1]:e<2.2?C.navy[0]:C.navy[i<-9?2:i<-1&&j<-2?3:i<4?2:i<11?1:0]])}}
    H.part(o,0).limb([x-3,y-10],[x-5,y+1],2,2,C.gold,1).blob([[x-4,y-7,4,4,C.gold]],1).blob([[x-4,y-7,2.6,2.6,['#8a1d34','#d2324c','#f2657a','#ffb0b8']]],0).part([[x-4,y-7,'#ffffff'],[x-5,y-8,'#ffffff']]);
    for(const s of[-1,1])H.blob([[x+s*17,y+3,2.2,2,C.gold]],1).part([[x+s*17-1,y+5,C.gold[2]],[x+s*17,y+6,C.gold[1]],[x+s*17+1,y+5,C.gold[1]]]);
    T.lay(H,a,x,y,1);
  }
  // the puddle: back half before the duck, front half after it, with little rings running out and soap bubbles on the edge
  function puddle(T,x,y,w,half,ph){
    const o=[],h=5.4;for(let j=-6;j<=6;j++)for(let i=-Math.ceil(w)-1;i<=w+1;i++){const edge=1+Math.sin(i*.33+ph*.5)*.05+Math.sin(i*.8+7)*.03,d=(i/w)**2+(j/h)**2;if(d>edge*edge||(half>0?j<0:j>=0))continue;
      const r=Math.sqrt(d),run=(r*3-ph*.12+40)%1;o.push([x+i,y+j,d>.8?C.water[j<0?1:0]:r>.45&&run<.2?C.water[3]:run<.36&&r>.4?C.water[2]:j<-1?C.water[2]:C.water[1]])}
    T.part(o,0);
    if(half>0)for(const[a,r]of[[.72,2.6],[.86,1.8],[-.8,2.2],[-.66,1.6],[.2,1.4]]){const bx=x+a*w,by=y+Math.sqrt(Math.max(0,1-a*a))*h-1;T.blob([[bx,by,r,r,C.foam]],1)}
  }
  // everything on the duck is measured from the waterline under its middle, so it squashes in one piece
  function duck(B,X,base,p){
    const{sq=0,lean=0,eyes='stern',bill=0,wing='rest',hat:hh=[0,0,0],nod=0,plug=1,dent=0}=p,w=1+sq*.55,h=1-sq,Q=(a,b)=>[X+a*w+lean*(-b/36),base+b*h],bl=(a,b,rx,ry,r,z)=>{const q=Q(a,b);return[q[0],q[1],rx*w,ry*h,r,z]};
    // body, breast and the tail turned up behind
    B.blob([bl(26,-26,3.2,4.6,C.rub,-2),bl(22.5,-20,6.6,6.6,C.rub,-1),bl(4,-11,20.5,13.5,C.rub),bl(-8,-12,14,13,C.rub,1),bl(-8,-25,9.5,8,C.rub,-1)],0,(x,y,t,nx,ny)=>nx>.45&&ny>.35&&t<2&&(Math.round(x+y)%5===0)?C.rub[1]:null);
    const sh=Q(-15,-19);B.part([[sh[0],sh[1],'#ffffff'],[sh[0]-1,sh[1]+1,'#ffffff'],[sh[0]-1,sh[1]+2,'#ffffff']]);
    // the bath plug in its side, on a chain of beads
    const pq=Q(19,-9);if(plug)B.blob([[pq[0],pq[1],3.4,3.4,C.plug]],1).part([[pq[0],pq[1]-1,C.chain[2]],[pq[0]+1,pq[1],C.chain[1]]]).part([[4,-1],[5,1],[6,3],[6,5],[6,7]].map(([a,b],i)=>[pq[0]+a,pq[1]+b,C.chain[i%2?1:3]]),1);
    else B.blob([[pq[0],pq[1],2.6,2.6,['#5a2a14','#5a2a14','#7c3c18','#7c3c18']]],1);
    // a gold epaulette on the shoulder, and the wing
    const wr=(T,a,b,rx,ry,ang)=>{const q=Q(a,b),W=sheet();W.blob([[q[0],q[1],rx,ry,C.rub]],0);for(const[i,j]of[[rx-1,-2],[rx,1.4],[rx-2.6,3.6]])W.blob([[q[0]+i,q[1]+j,3,2.2,C.rub]],0);W.part([[q[0]+rx-5,q[1],C.rub[0]],[q[0]+rx-4,q[1],C.rub[0]],[q[0]+rx-6,q[1]+3,C.rub[0]],[q[0]+rx-5,q[1]+3,C.rub[0]]]);T.lay(W,ang,q[0]-rx+2,q[1],1)};
    const ep=T=>{const q=Q(1,-22);T.part([-5,-3,-1,1,3,5].flatMap(i=>[[q[0]+i,q[1]+3,'#ffffff'],[q[0]+i,q[1]+4,'#e3dbe8'],[q[0]+i+1,q[1]+3,'#b9a9bd']]),1).blob([[q[0],q[1],6.4,2.8,C.navy]],1).part([-3,-1,1,3].map(i=>[q[0]+i,q[1],C.gold[3]]))};
    if(wing==='rest'){wr(B,9,-13,10,6.6*h+.5,-14);ep(B)}
    if(wing==='up'){wr(B,12,-19,11,5.6,-62);ep(B)}
    if(wing==='flap'){wr(B,11,-16,11,5.6,-30);ep(B)}
    // the head, all in one piece with its face and hat
    const hq=Q(-10,-36),hx=hq[0],hy=hq[1]+nod,H=sheet(),hr=13.5*(1+sq*.3),hv=12.4*(1-sq*.55);
    H.blob([[hx,hy,hr,hv,C.rub]],1);H.part([[hx-4,hy-hv+4,'#ffffff'],[hx-5,hy-hv+4,'#ffffff'],[hx-6,hy-hv+5,'#ffffff'],[hx+9,hy+6,C.rub[0]],[hx+8,hy+7,C.rub[0]]]);
    const k={k:'#2a1420',w:'#ffffff',O:C.bill[2],o:C.bill[1],l:C.bill[3],d:C.bill[0],m:'#6e1428',r:'#ff8f8f'},ex=Math.round(hx-10),ey=Math.round(hy-4);
    H.map(EYES[eyes],k,ex,ey,/k/.test(EYES[eyes][0]+'')&&eyes!=='hurt'&&eyes!=='dizzy'?1:0);
    H.map(['rrr','rrr'],k,ex+11,ey+6);
    H.map(bill>1?['....lOOOo.','..lOOOOOOo','.lOOOOOOOo','lOOOOOOOOo','ommmmmmmmo','.ommrrmmo.','..OOOOOo..','...oooo...']:bill?['....lOOOo.','..lOOOOOOo','lOOOOOOOOo','dommmmmmoo','.dOOOOOo..','...oooo...']:['.....lOOo..','...lOOOOOo.','.lOOOOOOOOo','lOOOOOOOOOo','.dddddddoo.','...oooooo..'],k,ex-9,ey+4,1);
    hat(H,Math.round(hx+1+hh[0]),Math.round(hy-hv+4+hh[1]),hh[2]);
    B.lay(H,0,hx,hy,1);
    if(wing==='salute'){wr(B,15,-19,12,5,-99);ep(B)}
    if(wing==='point'){wr(B,-1,-17,13,5,-184);ep(B)}
  }
  // out of air: a yellow rubber rag floating on the water, its hat still on
  function rag(T,X,base,ph){
    const o=[];for(let i=-14;i<=29;i++){const t=Math.abs(i-6)/24,y=base-3+Math.sin(i*.34+ph)*1.2,h=Math.max(.6,(1-t*t)*3.4+1.2);for(let j=-h;j<=2;j++)o.push([X+i,y+j,C.rub[j<-h+1.2?3:j<0?2:(i+90)%7===0?0:1]])}
    T.part(o,1).limb([X+27,base-3],[X+32,base-9],4,2.4,C.rub,1);hat(T,X+11,R(base-6+Math.sin(ph)),9);
    const y=R(base-5+Math.sin(ph-3)*1.2);T.blob([[X-13,y,12,6,C.rub]],1).map(['k.k..k.k','.k....k.','k.k..k.k'],{k:'#2a1420'},X-20,y-3);T.map(['...lOOOo','.lOOOOOO','lOOOOOo.','.ddddd..'],{l:C.bill[3],O:C.bill[2],o:C.bill[1],d:C.bill[0]},X-29,y,1).part([[X-9,y+2,'#ff9d8a'],[X-8,y+2,'#ff9d8a']]);
  }
  function draw(p){
    const{x=0,y=0,tilt=0,sink=0,pud=1,ph=0,fly=0,size=1,flat=0,orbit=null,only=0}=p,S=sheet(),X=X0+x+2,base=G0-4;
    if(fly){const B=sheet();duck(B,X,base-7,p);S.lay(B,tilt,X-2,base-29,0,size);return S.done()}
    const kidAt=(front)=>{if(orbit===null)return;const a=orbit*Math.PI/180,fy=Math.sin(a);if(fy>=0!==front)return;const s=Math.cos(a+Math.PI/2)>0?kidR:kid;put((a1,b1,c)=>S.part([[a1,b1,c]]),s,Math.round(X+Math.cos(a)*30),Math.round(base+fy*4))};
    if(pud)puddle(S,X,base,35*pud,-1,ph);kidAt(false);
    if(flat)rag(S,X+2,base,ph*.4);
    else if(!only){const B=sheet();duck(B,X,base+sink-y,p);const T=sheet();T.lay(B,tilt,X,base);for(let r=base+1;r<H0;r++)T.g[r].fill(null);
      for(const i of[-1,1])for(let j=0;j<0;j++)T.g[j][i]=null;S.lay(T,0,X,base,pud?0:1)}
    else hat(S,X-7,base-5+Math.round(Math.sin(ph*.5)),Math.sin(ph*.4)*7);
    if(pud)puddle(S,X,base,35*pud,1,ph);
    // foam round its waterline
    if(pud&&!flat&&!only&&y<2)for(let i=-20;i<=22;i+=1)if(fxRand(i+50,3)>.35)S.part([[X+i,base+(Math.abs(i)<14?1:0),C.foam[(i+ph|0)%3?3:1]]]);
    kidAt(true);
    return S.done();
  }
  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/(n-1)));
  // the flight of a let-go balloon: up, right round the picture over the student's head, and back in a corkscrew
  const PATH=[[8,6],[-4,20],[-26,34],[-54,40],[-80,37],[-94,27],[-86,16],[-66,14],[-46,24],[-30,40],[-8,46],[14,41],[26,28],[16,14],[0,20],[4,32],[2,22],[-8,10]];
  const M=MONSTERS.duck={draw,w:W0,h:H0,x:X0,g:G0,land:19,gone:63,moves:{
    // a puddle comes gliding in with a hat floating on it; the rest of the admiral comes up underneath
    arrive:[...N(13,(i,u)=>[{dx:R(92*(1-u)**1.3),only:1,ph:i*2,pud:.75+u*.25},1]),[{only:1,ph:27},4],[{only:1,ph:31,pud:1.05},2],
      [{sink:26,eyes:'shut',hat:[0,-2,0],ph:34},1],[{y:7,sq:-.12,eyes:'wide',bill:1,wing:'up',hat:[0,-7,-8],ph:36},2],[{y:2,sq:-.04,eyes:'wide',wing:'up',hat:[0,-3,6],ph:38},2],[{sq:.2,sink:3,eyes:'shut',wing:'flap',ph:40},2],[{sq:-.05,eyes:'stern',ph:42},3],
      [{sq:.1,wing:'salute',eyes:'proud',bill:2,ph:44},3],[{sq:-.03,wing:'salute',eyes:'proud',ph:47},6],[{ph:50},3]],
    // bobs about; one of its fleet swims a lap round it, and it follows with its eyes, then salutes
    idle:N(24,i=>{const a=i*15-90,b=Math.sin(i/24*Math.PI*4);return[{ph:i*3,orbit:i<23?a:null,sink:1+R(b),lean:R(Math.sin(i/24*6.283)*1.5),nod:i%12===5||i%12===6?1:0,
      ...(i<5?{eyes:'stern'}:i<9?{eyes:'look'}:i<12?{eyes:'down',nod:1}:i<13?{eyes:'shut'}:i<14?{wing:'salute',eyes:'proud',bill:2,sq:.05}:i<18?{wing:'salute',eyes:'proud',sq:-.02}:i<19?{eyes:'shut'}:{eyes:i<22?'look':'stern'})},3]}),
    // squeezes itself flat, and lets go: SQUEAK. The bathwater leaps out in a wave with the whole fleet riding on it
    attack:[[{wing:'point',eyes:'stern',bill:2,ph:2},4],[{wing:'point',eyes:'stern',bill:1,lean:2,ph:5},2],[{sq:.3,sink:2,eyes:'shut',wing:'flap',hat:[0,-1,0],pud:1.05,ph:7},2],[{sq:.52,sink:2,eyes:'shut',wing:'flap',hat:[0,0,4],pud:1.12,ph:9},2],[{sq:.58,sink:2,eyes:'shut',wing:'flap',hat:[1,0,-4],pud:1.14,ph:11,lean:2},3],
      [{sq:-.2,y:6,eyes:'wide',bill:2,wing:'up',hat:[2,-8,10],pud:.8,ph:13,dx:-2},2],[{sq:-.1,y:2,eyes:'wide',bill:2,wing:'point',hat:[2,-3,6],pud:.72,ph:15,dx:-2},4],[{sq:.08,sink:2,eyes:'stern',bill:1,wing:'point',pud:.72,ph:19},6],[{eyes:'proud',wing:'point',pud:.78,ph:25},4],[{eyes:'proud',wing:'salute',pud:.88,ph:29},5],[{ph:34,pud:.96},3],[{ph:37,sink:1},2]],
    // rubber: it takes the shape of the blow, squeals, and pops back
    hurt:[[{dx:5,sq:.34,lean:-9,eyes:'hurt',bill:2,wing:'up',hat:[5,-10,24],ph:1},2],[{dx:9,sq:-.14,lean:-7,tilt:7,eyes:'hurt',bill:1,wing:'flap',hat:[3,-5,-16],ph:4},4],[{dx:5,sq:.12,lean:4,eyes:'wide',hat:[0,-1,8],ph:7},3],[{dx:1,sq:-.04,ph:9},2]],
    // the plug flies out of its side. It tears round the picture like a let-go balloon, comes down as a rag, and the fleet tows it home
    escape:[[{dx:5,sq:.34,lean:-9,eyes:'hurt',bill:2,wing:'up',hat:[5,-10,24],ph:1},2],[{dx:9,sq:-.14,lean:-5,tilt:7,eyes:'hurt',bill:1,wing:'flap',hat:[3,-5,-16],ph:4},3],[{dx:9,plug:0,sq:.06,eyes:'wide',bill:1,ph:6},4],[{dx:9,plug:0,sq:.2,eyes:'wide',bill:2,wing:'up',hat:[0,-4,0],ph:9},2],
      ...PATH.map(([a,b],i)=>{const n=PATH[Math.min(i+1,PATH.length-1)],q=PATH[Math.max(0,i-1)];return[{dx:a,rise:b,fly:1,plug:0,size:1-i*.026,tilt:R(Math.atan2(-(n[1]-q[1]),n[0]-q[0])*180/Math.PI/15)*15+(i%2?14:-14)+200,eyes:i%4<2?'dizzy':'hurt',bill:2,wing:i%2?'up':'flap',sq:i%2?.06:-.04},1]}),
      [{dx:-8,flat:1,pud:1.12,ph:2},2],[{dx:-8,flat:1,pud:.96,ph:6},3],[{dx:-8,flat:1,ph:9},3],[{dx:-8,flat:1,ph:12},4],[{dx:-9,flat:1,ph:14},3],...N(17,(i,u)=>[{dx:R(-8+u*u*74+u*32),flat:1,ph:14+i*3},1]),[{dx:140,flat:1},8]],
  },fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C}=T,W=C.water;
    const note=(k0,X,Y)=>{const u=k-k0;if(u<0||u>9)return;for(const[a,l]of[[-150,7],[-115,9],[-80,7]]){const q=a*Math.PI/180;for(let d=4+u*1.2;d<4+u*1.2+l*(1-u/11);d++)p(X+Math.cos(q)*d,Y+Math.sin(q)*d,u<4?'#ffffff':C.gold[2])}}; // the lines of a squeak
    const SOAP=[['.b.','b.v','.v.'],['.bb.','bw.v','b..v','.vv.'],['..bbb..','.b...v.','b.ww..v','b.w...v','b.....v','.v...v.','..vvv..']],soap=(X,Y,r)=>(r<1.7?SOAP[0]:r<2.4?SOAP[1]:SOAP[2]).forEach((q,j)=>[...q].forEach((c,i)=>c!=='.'&&p(R(X)+i-2,R(Y)+j-2,c==='w'?'#ffffff':c==='b'?'#d8f6ff':'#e8b8ea')));
    const splash=(s,X,n,r)=>{bits(p,s,X,G-4,n,W,{sp:r,up:3.2,seed:n,life:13});ring(p,s,X,G,8,30,W,.2,8)};
    if(mv==='arrive'){for(let i=0;i<6;i++)bits(p,k-i*2,x+70-i*13,G-1,4,W,{sp:1,up:1.2,seed:i,life:7});if(k>13&&k<19)for(let i=0;i<4;i++)soap(x-10+i*7,G-4-((k*2+i*3)%9),1.4);splash(k-20,x,30,3.4);puff(p,k-20,x-16,G,8,W,2);puff(p,k-20,x+20,G,8,W,3);note(29,x-22,G-40)}
    if(mv==='idle'){for(let i=0;i<3;i++){const u=((k+i*24)%72)/72;if(u<.62)soap(x+(i-1)*17+Math.sin(u*9+i)*3,G-8-u*62,u<.1?1.2:1.6+i%2*.8)}const s=k%72;if(s>=39&&s<52){const u=s-39;for(const[a,l]of[[-150,6],[-115,8],[-80,6]]){const q=a*Math.PI/180;if(u<7)for(let d=4+u*1.2;d<4+u*1.2+l*(1-u/9);d++)p(x-22+Math.cos(q)*d,G-42+Math.sin(q)*d,'#ffffff')}}}
    if(mv==='attack'){note(0,x-26,G-34);
      for(let i=0;i<7;i++)bits(p,k-7-i%3*2,x-30+i*10,G-2,3,W,{sp:1,up:1.6,seed:20+i,life:7});
      note(13,x-24,G-50);splash(k-13,x-4,20,3);
      // the wave: a long low swell with a white crest, the fleet standing on it in line
      const head=k<13?null:k<19?x-28-(k-12.5)*(x-28-H-46)/6.5:H+46,tall=X=>{const back=k<19?x-20:x-20-(k-19)*9,low=k>19?Math.max(0,1-(k-19)/11):1,d=(X-head)/Math.max(8,back-head);return d<0||d>1?0:(d<.1?.6+d*4:1-(d-.1)*.8)*(13+Math.sin(X*.35-k)*1.4)*low};
      if(head!==null&&k<34){const thin=k>26;for(let X=R(head);X<x-10;X++){const h=tall(X),d=(X-head)/(x-head);for(let j=0;j<=h;j++)if(h>0&&(!thin||(X+j)%2))p(X,G+2-j,j>h-1?C.navy[3]:j>h-2.6?W[3]:j<1.5?W[0]:(X+k*2+R(j*1.5))%13<6&&(R(h-j)===5||R(h-j)===8)?W[3]:h-j<5?W[2]:W[1])}
        // the crest curls over at the front
        if(k<19){for(const[a,b,c]of[[-1,12,3],[-2,12,3],[-3,11,3],[-4,10,3],[-4,9,2],[-3,8,2],[-2,10,1],[-1,10,1],[-1,7,1],[-2,3,2],[-3,1,3],[-5,0,3],[-7,2,3],[-6,6,3]])p(head+a,G+2-b+k%2,W[c])}}
      const n=5;for(let i=0;i<n;i++){const t0=13.2+i*1.05,u=(k-t0)/6.5,hop=k-t0-6.5;if(u<0)continue;
        if(hop<0){const X=x-26-u*(x-26-H-48),Y=G+2-Math.max(3,tall(X+2))+R(Math.sin(k*1.4+i));put(p,kid,R(X),R(Y))}
        else if(i===0){const s=Math.min(1,hop/5),X=H+48-s*15,Y=G-10-Math.sin(s*3.14)*26-s*23;if(hop<20)put(p,hop%8<4?kid:kidR,R(X),R(Y)+(hop>5&&hop%8<2?-1:0));else soap(X,Y-3,4)} // the first one ends up on top of the student's head
        else{const X=H+48+hop*(1.2+i*.9),Y=G-8-Math.sin(Math.min(1,hop/9)*3.14)*(12+i*7);if(hop<9)put(p,hop%4<2?kid:kidR,R(X),R(Y));else if(hop<19)put(p,kidR,R(X+(hop-9)*(2.4+i*.5)),G+1+i%2*2-(hop%4<2?1:0))}}
      star(p,k-19,H+44,G-18,12,W);bits(p,k-19,H+44,G-14,28,W,{sp:3.6,up:3.2,seed:6,life:14});for(let i=0;i<4;i++){const u=k-21-i*2;if(u>=0&&u<14)soap(H+34+i*8,G-12-u*2,2.2)}}
    if(mv==='hurt'||mv==='stun'){bits(p,k,x-6,G-22,12,W,{sp:2.4,seed:2});note(0,x-14,G-40);for(let i=0;i<3;i++){const u=k-i*2;if(u>=0&&u<12)soap(x+4+i*7,G-20-u*2.4,2+i%2)}}
    if(mv==='escape'){bits(p,k,x-6,G-22,12,W,{sp:2.4,seed:2});note(0,x-14,G-40);
      // the plug, turning over and over on its chain
      const s=k-5;if(s>=0&&s<16){const X=x+34+s*2.6,Y=G-12-s*4.4+s*s*.3,a=s*.9;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<10)p(X+i,Y+j,C.plug[i+j<-2?3:i+j<1?2:1]);for(let i=0;i<7;i++)p(X+Math.cos(a+i*.25)*(4+i*1.6),Y+Math.sin(a+i*.25)*(4+i*1.6),C.chain[i%2?1:3])}
      star(p,s,x+34,G-12,8,FX_C.snow);
      if(k>=5&&k<11)for(let i=0;i<9;i++){const u=((k*.3+i/9)%1);p(x+36+u*22,G-12+(i%3-1)*u*6,'#ffffff')}
      const fly=k-11;if(fly>=0&&fly<18)for(let q=Math.max(0,fly-7);q<fly;q++){const a=PATH[q],b=PATH[q+1]||a,old=fly-q;for(let i=0;i<4;i++){const u=i/4,X=x+a[0]+(b[0]-a[0])*u,Y=G-28-a[1]-(b[1]-a[1])*u,r=1+old*.45;for(let j=-r;j<=r;j++)for(let e=-r;e<=r;e++)if(e*e+j*j<=r*r&&fxRand(Math.round(X+e)*7+Math.round(Y+j)*3+i,5)>old*.13)p(X+e,Y+j,e+j<0?'#ffffff':'#d8e8f8')}}
      // its water waits for it, and then two of the fleet take the strain
      if(k>=11&&k<29){const u=(k-11)/17,X=R(x+(1-u)*(11+PATH[k-11][0]*.45)-6*u);for(let j=-5;j<=5;j++)for(let i=-35;i<=35;i++){const d=(i/35)**2+(j/5.4)**2;if(d<1)p(X+i,G+j-1,d>.86?C.navy[2]:d>.72?W[j<0?1:0]:(R(Math.hypot(i/35,j/5.4)*10-k*.6)+40)%4===0?W[3]:j<-1?W[2]:W[1])}
        for(let i=0;i<5;i++)p(X+(PATH[k-11][0]<PATH[Math.max(0,k-12)][0]?37:-37)+i%2*2,G-1+i%3,W[3])}
      splash(k-29,x-6,30,3.2);
      if(k>=34&&k<62){const q=M.moves.escape,at=(t)=>{for(const[a,d]of q){if(t<d)return a.dx;t-=d}return 130},X=x+at(k);for(const e of[0,1]){const a=X+44+e*8+(k<41?(41-k)*7:0),b=G+3-e*5;for(let i=0;i<a-X-36&&k>=41;i++)p(X+33+i,b-4+(k<44?Math.sin(i/(a-X-36)*3.1)*2:0),i%2?C.chain[1]:C.chain[3]);put(p,kidR,R(a),b+(k%4<2?0:-1))}}}
  }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
