'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Goldfish to go: somebody won it at the stall and somebody forgot it. It has fitted a steering wheel to its plastic bag and is driving
// home. Whatever happens to the bag, and a lot does, the goldfish itself stays level and quite calm.
{
  const C={water:['#1d5aa6','#3593da','#6cc8f2','#c2f2ff'],fish:['#a3261e','#e64a28','#ff8440','#ffcf86'],white:['#c98a86','#f6cfc0','#fff3ea','#ffffff'],cord:['#7a1228','#cf2c3a','#ff6a5c','#ffb8a0'],gold:['#7a4a1c','#c98a34','#f6c860','#fff0b0'],ice:['#4a86c8','#8cc8ee','#c8ecfb','#ffffff'],ink:'#26101c'};
  const W=128,H=118,CX=64,GR=98,Z=Math.round,RAD=Math.PI/180,PI=Math.PI,MID=-19,AIR='#00ff01',EDGE=pxEdge('#00ff01');
  const K={k:C.ink,w:'#ffffff',g:'#ffe08a',p:'#ff9a90'};
  const EYE={calm:['kkkkk','wkkkw','wkkkw','.www.'],shut:['.....','kkkkk','.....'],up:['wkkkw','wkkkw','kkkkk','.www.'],back:['kkkkk','wwkkk','wwkkk','.www.'],wide:['.www.','wwwww','wkkww','wkkww','.www.'],hurt:['k...k','.kkk.','k...k']};
  const BIG=['..kkkkkkkk..','.kkkkkkkkkk.','kkkkkkkkkkkk','wwkkkkkkkkww','wwkkwwkkkkww','wwkkwwkkkkww','.wwkkkkkkww.','..wwkkkkww..','....wwww....'];
  // half as wide as the bag is, v = 0 at the string and 1 at the bottom
  const SH=[[0,.15],[.08,.2],[.2,.46],[.32,.7],[.45,.88],[.58,.98],[.7,1],[.82,.96],[.92,.85],[.97,.8],[1,.86]],half=(v,w)=>{let i=0;while(i<SH.length-2&&v>SH[i+1][0])i++;const[a,b]=SH[i],[c,d]=SH[i+1];return w*(b+(d-b)*Math.max(0,Math.min(1,(v-a)/(c-a))))};
  function fish(S,x,y,p){
    const{t=0,eye='calm',mouth=0,fs=1,sw=0,wheel=0,plug=0}=p,w=Math.sin(t*.42)*1;
    // the veil of a tail, three long folds that never hurry
    for(const[a,l,q]of[[-36,13,5],[36,14,5.4],[2,11,4.6]])S.shard(x+6.5*fs,y+(a>20?1.5:a<0?-1.5:0),l*fs,q*fs*1.25,a+w*9*(a<0?1:-1)+sw,a>20?C.fish:a<0?[C.fish[0],C.fish[1],C.fish[2],C.white[2]]:C.white,1);
    S.shard(x+3*fs,y-6.4*fs,10*fs,6.6*fs,-148+w*4,C.fish,1); // the fin on its back
    S.blob([[x,y,9.2*fs,7.6*fs,C.fish,1],[x-4.6*fs,y+.6*fs,6*fs,5.8*fs,C.fish,1.6]],1,(X,Y,q,nx,ny)=>{const u=(X-x)/fs,v=(Y-y)/fs;if(v>2.4+Math.sin(u*.8)*1.2)return C.white[Math.min(3,q+1)];if(Math.hypot((u-4)/3,(v+3)/2.4)<1)return C.white[Math.min(3,q+1)];return u>-1&&(Z(u)+Z(v)*2+40)%5===0&&q>0&&q<3?C.fish[q-1]:null});
    if(fs>1.25)S.map(BIG,K,Z(x-11*fs*.75-3),Z(y-7)).part([[Z(x-13.6*fs*.8),Z(y+7),C.ink],[Z(x-13.6*fs*.8)+1,Z(y+7),C.ink],[Z(x-13.6*fs*.8)+2,Z(y+7),C.ink]]);
    else{S.map(EYE[eye],K,Z(x-8),Z(y-3-(eye==='wide'?1:0)));S.map(mouth>1?['.k','kk','.k']:mouth?['kk','kk']:['kk.'],K,Z(x-11),Z(y+2));S.part([[Z(x-6),Z(y+3),K.p],[Z(x-5),Z(y+3),K.p],[Z(x-7),Z(y+3),K.p]])}
    // the near fin holds the wheel, or stops the leak
    if(fs<1.25){if(plug)S.limb([x-1,y+4],[x-9,y+4-w*.5],4,3.4,C.fish,1).limb([x-9,y+4-w*.5],[x-13.5,y+4],3.4,2.6,C.white,0);}
  }
  const wheelAt=(S,x,y,a)=>{const o=[];for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j),g=Math.atan2(j,i)-a,s=Math.abs(Math.sin(g*2))*d;if(d<=1.2)o.push([x+i,y+j,C.gold[3]]);else if(d>3.6&&d<5.3)o.push([x+i,y+j,C.gold[i+j<-1?3:i+j<3?2:1]]);else if(d<=6.9&&s<.8)o.push([x+i,y+j,C.gold[d>5?1:2]]);else if(d<=3.6)o.push([x+i,y+j,'#153f80'])}S.part(o,1)};
  function draw(p){
    const{x=0,y=0,st=0,tilt=0,top=0,wa=0,lvl=-8,f=[0,0],loop=0,t=0,bag=1,ice=0,cord=1,wheel=0,hole=0,wav=1,fs=1}=p,S=pxSheet(W,H),X=CX+x,hgt=40+st*1.6,wid=20.5-st*.75,mid=-hgt*.48,cy=GR+mid-y,c=Math.cos(tilt*RAD),s=Math.sin(tilt*RAD),at=(u,v)=>{const d=v-mid;return[X+(u+top*Math.max(0,-v-hgt*.3)/hgt)*c-d*s,cy+(u+top*Math.max(0,-v-hgt*.3)/hgt)*s+d*c]};
    const n=Z(hgt*.62)+4,A=wa*RAD,sa=Math.sin(A),ca=Math.cos(A),R=ice?C.ice:C.water,o=[];
    // behind the bag: the cord goes up in a loop
    if(cord===1){const L=[];for(let i=0;i<=26;i++){const u=i/26,g=u*PI*2,a=at(Math.sin(g)*(3.4+loop*.1)+(1-Math.cos(g))*.5*loop,-hgt-3-(1-Math.cos(g))*7.4);L.push(a)}for(let i=0;i<26;i++)S.limb(L[i],L[i+1],2.2,2.2,C.cord,i?0:1)}
    const inside=(px,py)=>{const v=-px*s+py*c+mid,u0=px*c+py*s,u=u0-top*Math.max(0,-v-hgt*.3)/hgt,q=1+v/hgt;return[u,v,q]};
    const nn=n+6;for(let py=-nn;py<=nn;py++)for(let px=-nn;px<=nn;px++){const[u,v,q]=inside(px,py);if(q<0||q>1.02)continue;const hw=half(q,wid);if(Math.abs(u)>hw)continue;
      const e=hw-Math.abs(u),deep=px*sa+py*ca-lvl-(wav?Math.sin((px*ca-py*sa)*.42+t*.5)*wav*.8:0),r=u/hw;let col;
      if(ice){const g=(Math.floor((px*.8+py*.5+60)/7)+Math.floor((py*.9-px*.4+80)/8))%3,l=-r*.6-(q-.55)*.9+.02;col=R[l>.62?3:l>.1?2:l>-.4?1:0];if(g===0&&col!==R[3]&&(px+py)%7===0)col=R[3];if(e<1.2)col=R[r<0?3:2]}
      else if(deep>0){const l=-r*.55-(q-.6)*1.05+.18+(deep<5?.28:0);col=deep<1.3?'#f0ffff':deep<2.4?R[3]:R[l>.62?3:l>.12?2:l>-.42?1:0];if(!bag&&e<1.3)col=R[r<0?3:2]}
      else if(!bag)continue;else col=q<.16?(Math.abs(Z(u*1.4))%2?'#d6f0fb':'#8fc0e0'):AIR;
      if(bag){if(e<1.1)col=r<0?'#ffffff':deep>0?R[2]:'#a8d6ee';else if(r<-.62&&r>-.78&&q>.34&&q<.8&&!(q>.56&&q<.62))col=deep>0?'#eaffff':'#ffffff';else if(r>.7&&r<.82&&q>.62&&q<.86)col=R[3];else if(q<.44&&deep<=0&&Math.abs(((u/ (hw+2))*4+20)%2-1)<.16)col='#b9e2f4'}
      o.push([X+px,cy+py,col])}
    S.part(o,1);
    // the wheel, the fish in the middle of the bag, and light on the plastic in front of it
    const fx=X+f[0]-3,fy=cy+f[1]+1.6,T=pxSheet(W,H);if(fs>1.25)wheelAt(T,Z(fx-2),Z(fy+13),wheel);fish(T,fx,fy,{...p,wheel});if(fs<=1.25){wheelAt(T,Z(fx-7),Z(fy+11),wheel);if(!p.plug)T.limb([fx-1,fy+4],[fx-5+Math.sin(wheel)*1.6,fy+8+Math.cos(wheel)*1.2],4,2.8,C.fish,1)}
    {const o=[];T.g.forEach((r,b)=>r.forEach((q,a)=>{if(!q)return;const[u,v,k]=inside(a-X,b-cy);if(k>.12&&k<.985&&Math.abs(u)<half(k,wid)-1.2)o.push([a,b,q])}));S.part(o,1)}
    if(ice){const q=[];for(const[a,b,l]of[[-15,2,9],[-12,4,5],[9,-9,8],[12,-7,4]])for(let i=0;i<l;i++)q.push([X+a+i*.7,cy+b-i,'#ffffff']);S.part(q.filter(([a,b])=>S.g[Z(b)]&&S.g[Z(b)][Z(a)]))}
    if(hole){const q=at(-half(.62,wid)+.5,-hgt*.38);S.part([[q[0],q[1],C.ink],[q[0],q[1]+1,C.ink],[q[0]+1,q[1],C.ink]])}
    // the neck: plastic pulled together, a knot, a bow with two tails
    if(bag&&cord){const b=[];for(let j=0;j<=9;j++)for(let i=-9;i<=9;i++){const hw=2.4+j*.72+Math.sin(j*.9)*.3;if(Math.abs(i)>hw)continue;const edge=j>7&&(i+20)%4<2;if(edge&&j===9)continue;const q=at(i,-hgt-1-j);b.push([q[0],q[1],Math.abs(i)>hw-1||j>7?'#f2fcff':(i+20)%3===0?'#ffffff':(i+20)%3===1?'#a9d6ee':'#6fa8d2']);if(tilt%90)b.push([q[0]+.5,q[1]+.5,'#a9d6ee'])}S.part(b,1);
      for(const[a,b2,q]of[[-6,2.6,1],[6,2.2,-1]]){const e=at(a+loop*.2,-hgt+b2-3.4);S.blob([[e[0],e[1],3.6,2.4,C.cord]],1)}for(const a of[-3,3]){const e=at(a,-hgt+2),g=at(a*1.7-loop*.3,-hgt+9);S.limb(e,g,1.9,1.7,C.cord,1)}const k=at(0,-hgt-.5);S.blob([[k[0],k[1],3,2.5,C.cord,1]],1)}
    const D=S.done();for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(D[j][i]===EDGE)D[j][i]='#2a3a70';else if(D[j][i]===AIR)D[j][i]=(i+j*2)%6===0&&j%2?'#4c6aa8':null;
    return D}
  const mix=(a,b,u)=>typeof b==='number'?a+(b-a)*u:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,u)):b;
  const B0={dx:0,rise:0,flip:0,y:0,st:0,tilt:0,top:0,wa:0,lvl:-8,f:[0,0],loop:0,t:0,bag:1,ice:0,cord:1,wheel:0,hole:0,wav:1,fs:1,eye:'calm',mouth:0,sw:0,plug:0},SNAP='flip bag ice cord hole eye mouth plug'.split(' ');
  let clock=0;const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q),t:clock++},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||j==='t'||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);o.rise=Z(o.rise);last=o;out.push([o,1])}}return out};
  // a hop from a to b: down, up and over, down again. The top of the bag is late, and the water is later
  const hop=(a,b,h=15,q={})=>[[{dx:a,st:-3.4,wa:-5,top:0,loop:3,...q},2,2],[(k,u)=>({dx:a+(b-a)*u,y:Math.sin(u*PI)*h,st:u<.5?2.6:1,top:7*(1-u)+1,wa:20-u*14,f:[1.5,Math.cos(u*PI)*3],loop:7-u*9,wheel:-u*1.4,wav:1.6,...q}),6],[{dx:b,st:-3,top:-5,wa:-6,f:[0,2],loop:-6,wav:2.4,...q},1],[{dx:b,st:-1,top:-3,wa:-17,f:[-1,-1],loop:-3,wav:2.2,...q},1]];
  // the hammer: round a peg in the snow at PX, a string's length away. th = 0 on its right, 180 on its left
  const PX=-50,LEN=50,arc=(th,q={})=>{const a=th*RAD,cx=PX+Math.cos(a)*LEN,cz=Math.sin(a)*LEN+4;return{dx:cx,rise:Math.max(0,cz-(th<30?4:4)),y:0,tilt:-90-th,wa:-(th-90)*-1+180-0,f:[0,-2],...q}};
  const out=th=>({wa:180-(90-th)-0});
  const M=MONSTERS.goldfishbag={draw,w:W,h:H,x:CX,g:GR,land:18,gone:54,moves:{
    // hop, slosh, hop, slosh. It stops; the water does not, and stands the bag on one corner. The fish puts the wheel over, and it thinks better of it
    arrive:track([...hop(86,58),...hop(58,29),...hop(29,3,17),[{dx:0,tilt:-19,top:-4,wa:-24,f:[-4,-1],loop:-8,wav:2.6,wheel:0},4,3],[k=>({dx:0,tilt:-21+(k%2),top:-3,wa:-20,f:[-4,-1],loop:-7,wheel:k*.75,wav:1.6}),7],[{dx:0,tilt:9,top:5,wa:20,f:[3,0],loop:7,wheel:4,wav:2.4},3,2,'in'],[{tilt:-3,top:-2,wa:-9,loop:-3,wav:1.8,f:[-1,0]},3,2],[{},4,3]]),
    // it blows a bubble. It comes over to the plastic to look at you, and a bag of water is a magnifying glass
    idle:track([[k=>({f:[Math.sin(k*.3)*1.2,Math.sin(k*.4)],wa:Math.sin(k*.4)*3,loop:Math.sin(k*.3)*2,mouth:k>5&&k<11?2:0,wheel:Math.sin(k*.3)*.4}),16],[{f:[-2,-1],eye:'calm',wa:2,wheel:.5},4,4],[{f:[1,-1],fs:1.28,st:-.3,wa:-1},3,3],[{f:[4,-1],fs:1.6,st:-.6,wa:-3},4,4],[k=>({f:[4,-1+(k%12<6?0:1)],fs:1.6,st:-.6,wa:Math.sin(k*.4)*2,loop:Math.sin(k*.3)}),13],[{f:[4,-.5],fs:1.27,st:-.3,wa:3},3,3],[{f:[3,0],fs:1,eye:'back',wa:5},4,4],[k=>({f:[2,0],eye:k<4?'shut':'calm',wa:4-k*.3,mouth:0,wheel:-k*.16}),9],[{},6,5]]),
    // the loop flies out and catches; the string goes tight; and over the top it comes, bottom first. Inside, the fish is looking where it is going
    attack:track([[{st:-2,top:7,loop:12,wa:6,f:[1,0],wheel:-.6},4,3],[{dx:4,st:-4.4,top:6,loop:-10,cord:1,tilt:3,wa:10,f:[2,1],wheel:-1.2},4,3],[k=>({dx:7+(k%2),cord:k>1?2:1,st:-5.4,top:-7,tilt:9,loop:-16,wa:9,f:[3,1],wheel:-1.6,wav:2.4}),6,2],
      [k=>{const th=[34,72,112,143,158][k];return{...arc(th),wa:th+90>180?th+90-360:th+90,st:1.6,loop:0,cord:2,wav:0,wheel:-2-k}},5],[k=>({...arc(158-k),wa:-112,st:-5,loop:0,cord:2,wav:2.6,f:[-2,-2],eye:'calm'}),3],[(k,u)=>{const th=150-u*112;return{...arc(th),wa:th+90>180?th+90-360:th+90,st:1,cord:2,wav:0,f:[0,-2],eye:'calm'}},7],[{dx:0,st:-3.4,top:-5,tilt:0,wa:16,f:[0,2],loop:-6,wav:2.6},2,1],[{tilt:0,top:3,wa:-15,f:[-1,0],loop:5,wav:2.2},3,2],[{eye:'shut',wa:8,wav:1.4,f:[1,0]},4,3],[{},4,3]]),
    hurt:[[{...B0,dx:9,st:-3,tilt:16,top:10,wa:32,f:[6,-1],loop:-14,eye:'wide',mouth:1,hole:1,wav:3,t:2},2],[{...B0,dx:12,st:-1,tilt:8,top:5,wa:-19,f:[-1,-1],loop:7,eye:'calm',hole:1,wav:2.6,t:5},4],[{...B0,dx:6,tilt:-3,wa:10,f:[-1,0],hole:1,plug:1,wav:1.6,t:9},3],[{...B0,dx:2,wa:-4,f:[-1,0],plug:1,hole:1,t:11},2]],
    // the bag is gone, and the water has not noticed. It is a cold night: by the time it does notice, it is too late
    escape:track([[{dx:9,st:-3,tilt:16,top:10,wa:32,f:[6,-1],loop:-14,eye:'wide',mouth:1,hole:1,wav:3},3],[{dx:12,st:0,tilt:4,wa:-14,f:[-1,-1],hole:1,wav:2},3,2],[{dx:12,bag:0,cord:0,lvl:-9,st:-1,wav:2.4,eye:'wide'},2],[k=>({dx:12,bag:0,cord:0,lvl:-8,st:-1+Math.sin(k*1.1)*1.3,wav:2,eye:k<4?'wide':k<8?'back':'calm',f:[Math.sin(k)*1,0]}),10],[{dx:12,bag:0,cord:0,ice:1,st:-1,eye:'wide'},4],[k=>({dx:12,bag:0,cord:0,ice:1,st:-1,eye:k<4?'back':k<7?'shut':'calm'}),9],[{dx:12,bag:0,cord:0,ice:1,st:-1,tilt:-8,wheel:-1},4,3],[(k,u)=>({dx:12+112*u**1.7,bag:0,cord:0,ice:1,st:-1,tilt:u<.2?-4:9,wheel:-1-k*.5,flip:0,eye:'calm'}),21],[{dx:150,ice:1,bag:0,cord:0},3]])},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,WT=['#1d5aa6','#3593da','#6cc8f2','#e6fbff'];
      const q=((M.moves[mv]||[])[k]||[])[0],bub=(X,Y,r)=>{if(r<1.6){p(X,Y,'#e6fbff');p(X+1,Y,'#a6e0ff');return}for(let a=0;a<18;a++)p(X+Math.cos(a/2.86)*r,Y+Math.sin(a/2.86)*r,a>8&&a<15?'#ffffff':'#a6e8ff')};
      const line=(a,b,sag=0)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]));for(let i=0;i<=n;i++){const u=i/n,X=a[0]+(b[0]-a[0])*u,Y=a[1]+(b[1]-a[1])*u+Math.sin(u*PI)*sag;p(X,Y-1,C.cord[2]);p(X,Y,C.cord[1]);p(X,Y+1,'#4a1024')}};
      const neck=()=>{const h=40+q.st*1.6,m=-h*.48,a=q.tilt*RAD,d=-h-6-m;return[x+q.dx-d*Math.sin(a)+q.top*.7*Math.cos(a),G+2+m-q.y-q.rise+d*Math.cos(a)]};
      if(mv==='arrive'){for(const[t,X]of[[8,58],[18,29],[28,3]]){puff(p,k-t,x+X-9,G,6,FX_C.snow,X);puff(p,k-t,x+X+10,G,6,FX_C.snow,X+2);ring(p,k-t,x+X,G+1,8,24,FX_C.snow,.22,6);bits(p,k-t-1,x+X-4,G-42,7,WT,{sp:1.8,up:1.6,seed:X,dir:-1,life:10})}puff(p,k-43,x+12,G,7)}
      if(mv==='idle'){const t=k%62;for(let i=0;i<3;i++){const u=t-8-i*4;if(u>=0&&u<9)bub(x-11+Math.sin(u*.9+i)*1.4,G-14-u*1.6,1+i%2*.8)}if(t>=17&&t<27)bits(p,t-19,x-10,G-28,4,WT,{sp:.8,up:.9,seed:3,life:5})}
      if(mv==='attack'){
        // the loop, thrown out, and the peg of ice that it catches on
        const P=[x+PX,G-3];if(k>=8&&k<30){for(let j=0;j<9;j++)for(let i=-2;i<=2;i++)if(Math.abs(i)<=2.4-j*.25)p(P[0]+i,G+1-j,i<0?'#ffffff':i<1?'#a6e8ff':'#57a8e6')}
        if(q&&k>=8&&k<30){const n=neck();const u=k<11?(k-7)/4:1,a=[n[0]+(P[0]-n[0])*u,n[1]+(P[1]-n[1])*u-Math.sin(u*PI)*14];line(n,a,k<11?-6:k<14?4-(k-10)*1.2:0);for(let i=0;i<12;i++)p(a[0]+Math.cos(i/1.9)*3,a[1]+Math.sin(i/1.9)*2.4,C.cord[i%3?1:2])}
        puff(p,k-11,P[0],G,5);bits(p,k-11,P[0],G-4,8,FX_C.ice,{sp:1.8,up:1.6,seed:3,life:8});puff(p,k-14,x+8,G,9);ring(p,k-14,x+6,G+1,10,34,FX_C.snow,.22,7);
        // where the bag has been: a wide bow of water
        if(k>=15&&k<22)for(let i=13;i<56;i+=.45){const th=[34,72,112,143,158,158,158][k-14]-i*2.1;if(th<20)break;if(fxRand(i*3|0,k)<(i-20)/40)continue;const a=th*RAD;for(let d=0;d<9-i*.13;d+=1)p(x+PX+Math.cos(a)*(LEN+16-d),G-4-Math.sin(a)*(LEN+16-d),WT[d<1.2?3:d<4?2:1])}
        star(p,k-18,hx+44,G-34,17,FX_C.ice);bits(p,k-18,hx+42,G-34,40,WT,{sp:4.4,up:2.4,seed:5,life:15});ring(p,k-19,hx+40,G+1,10,40,FX_C.ice,.24,8);for(let i=0;i<3;i++)puff(p,k-19,hx+26+i*15,G-2,8,FX_C.ice,i);
        // drips
        if(k>=22&&k<40)for(let i=0;i<8;i++){const u=(k-22+i*3)%9;if(k>33&&i%2)continue;p(hx+22+i*4,G-40+u*4.2,WT[2]);p(hx+22+i*4,G-39+u*4.2,WT[3])}puff(p,k-29,x-8,G,7);puff(p,k-29,x+10,G,7,FX_C.snow,2);bits(p,k-30,x-4,G-40,9,WT,{sp:2,up:1.8,seed:9})}
      // the leak: a thin jet, and a fin in the hole
      const jet=(t,X,Y,l=20)=>{if(t<0)return;for(let i=0;i<l;i++){if((i+t*2)%7===0||i>l*.6&&(i+t)%2)continue;const Yy=Y-i*.35+i*i*.035;if(Yy>G)break;p(X-i,Yy,WT[i%3?2:3]);if(i<l*.6)p(X-i,Yy+1,WT[1])}};
      if(mv==='hurt'||mv==='stun'){bits(p,k,x-10,G-22,22,WT,{sp:3.2,seed:2});const s=mv==='stun'?20:6;if(k>=1&&k<s)jet(k,x-10+(q?q.dx:8)-4,G-15,mv==='stun'?16:20)}
      if(mv==='escape'){bits(p,k,x-10,G-22,22,WT,{sp:3.2,seed:2});if(k>=1&&k<6)jet(k,x-4,G-15);
        // the bag goes off like a balloon with its string behind it
        star(p,k-6,x+12,G-38,13,FX_C.ice);bits(p,k-6,x+12,G-36,16,FX_C.snow,{sp:3,up:1.6,seed:4});if(k>=6&&k<24){const u=(k-6)/18,X=x+12+Math.sin(u*9)*14*(1-u*.4)+u*20,Y=G-46-u*52,a=Math.cos(u*9);for(let j=0;j<8;j++)for(let i=-5+j*.4;i<=5-j*.4;i++){const A=X+i*Math.max(.4,Math.abs(a))+j*a,B=Y+j+i*a*.4;if(Math.abs(i)>3.6-j*.3||j===0)p(A,B,i<0?'#ffffff':'#a9d6ee');else if((Z(i)+j)%2)p(A,B,'#6fa8d2')}for(let i=0;i<13;i++)p(X+a*7+Math.sin(i*.6+k)*2,Y+7+i,C.cord[i%4?1:2])}
        const w=k-18;if(w>=0&&w<8){for(let i=0;i<14;i++)glint(p,w-(i%4),x+12-19+fxRand(i,4)*38,G-4-fxRand(i,5)*32,2+i%2,FX_C.ice);ring(p,w,x+12,G-18,22,34,FX_C.ice,.9,6)}
        if(k>=18&&k<34)for(let i=0;i<4;i++){const u=((k*.06+i*.27)%1);p(x+2+i*7+Math.sin(u*7+i)*2,G-36-u*12,'#ffffff');p(x+3+i*7+Math.sin(u*7+i)*2,G-36-u*12,'#c8ecfb')}
        if(q&&k>35){const X=x+q.dx;for(let a=x-4;a<X;a++){p(a,G+2,(a+k)%9<6?'#e6fbff':'#8cc8ee');if(a%3)p(a,G+3,'#97a6da')}if(k%2)for(let i=0;i<3;i++)puff(p,i*3,X-14-i*7,G,4,FX_C.ice,k+i);bits(p,k%4,X-14,G-1,5,FX_C.ice,{sp:2,up:1.6,seed:k>>2,dir:-1,life:5})}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
