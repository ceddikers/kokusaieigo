'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Runaway lamp flame: it was tired of being carried about, so now it carries the lamp. It wears a miner's boots, much too big for it.
// Any draught puts it out; then there is only a puff of smoke with two eyes in a pair of boots, feeling about for the matches.
{
  const C={fire:['#c92a1c','#ff6a1e','#ffb02e','#ffe36a','#fffbe2'],blue:['#2a4fc4','#4f8cf4','#8fd0ff','#d8f6ff','#ffffff'],arm:['#d8401c','#ff7a22','#ffb63a','#ffe88a'],teal:['#0c4550','#1b8088','#4cc4ba','#c4f6e2'],brass:['#7a4316','#c8862a','#f8c850','#fff2ae'],boot:['#3a1c28','#6e3a32','#a5603e','#dc9a5e'],smoke:['#5c5a80','#8d8bb0','#c2c0da','#f2f0fb'],ink:'#2a0d1c',tongue:'#c22a44'};
  const W=150,H=150,CX=75,GR=126,Z=Math.round,TAU=Math.PI*2,D=Math.PI/180,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const two=(a,g=3)=>a.map(r=>r+'.'.repeat(g)+r),pair=(a,b,g=3)=>a.map((r,i)=>r+'.'.repeat(g)+b[i]);
  const EYES={open:two(['.kk.','wkkk','wkkk','kkkk','kkkk','.kk.']),shut:two(['....','....','....','k..k','.kk.','....']),wide:two(['wwww','wkkw','wkkw','wkkw','wwww','....']),tight:pair(['k...','.kk.','...k','.kk.','k...','....'],['...k','.kk.','k...','.kk.','...k','....']),mean:pair(['kk..','kkkk','wkkk','kkkk','.kk.','....'],['..kk','kkkk','wkkk','kkkk','.kk.','....']),happy:two(['....','.kk.','k..k','k..k','....','....']),side:two(['.kk.','kkkw','kkkw','kkkk','kkkk','.kk.']),up:two(['.wk.','wwkk','kkkk','kkkk','.kk.','....']),worry:pair(['..kk','.kkk','wkkk','kkkk','.kk.','....'],['kk..','kkk.','wkkk','kkkk','.kk.','....'])};
  const MOUTH={smile:['k...k','.kkk.'],o:['.kk.','kttk','.kk.'],grin:['kkkkkkk','kwwwwwk','.ktttk.','..kkk..'],roar:['.kkkkkkkk.','kwkwkwkwkk','kttttttttk','kttttttttk','kttttttttk','.kwkwkwkk.','..kkkkkk..'],wail:['.kkk.','kttttk'.slice(0,5),'kttk.'.padEnd(5,'.'),'.kkk.'].map(r=>r),line:['kkk'],wavy:['.k.k.','k.k.k']};
  MOUTH.wail=['.kkk.','ktttk','ktttk','.kkk.'];
  const face=(S,x,y,eyes,mouth,big=1)=>{const K={k:C.ink,w:'#ffffff',t:C.tongue},put=(m,X,Y)=>{if(big===1)S.map(m,K,Z(X-m[0].length/2),Z(Y));else S.part(m.flatMap((r,j)=>[...r].flatMap((c,i)=>{if(c==='.')return[];const o=[];for(let a=0;a<big;a++)for(let b=0;b<big;b++)o.push([X-m[0].length*big/2+i*big+a,Y+j*big+b,K[c]]);return o})),0)};put(EYES[eyes],x,y-3*big);if(mouth)put(MOUTH[mouth],x-.5*big,y+4.4*big)};
  // a flame: one great tongue that wanders, two small ones at its sides. (x,y) = the middle of its foot, h high, w half as wide
  function flame(S,x,y,h,w,o={}){const{lean=0,ph=0,ramp=C.fire,sep=1,side=1,wild=1,round=0}=o,T=[[0,1,1,0]];if(side)T.push([-.58,.62+Math.sin(ph*1.3)*.08,.55,-1.1],[.55,.7+Math.sin(ph*1.1+2)*.08,.55,1.1]);const px=new Map();
    for(const[ox,hh,ww,sp]of T){const hs=h*hh,ws=w*ww;for(let j=0;j<=hs;j+=.5){const v=j/hs,prof=v<.26&&round?Math.sqrt(Math.sin(v/.26*Math.PI/2)):v<.26?Math.sqrt(Math.sin(Math.min(1,v/.26+.28)*Math.PI/2)):Math.pow(1-(v-.26)/.74,.82)*(1+Math.sin(v*9-ph*1.4+ox*4)*.12*wild),hw=ws*prof,c=x+ox*w+sp*v*v*w*.34+lean*Math.pow(j/h,1.5)+Math.sin(v*4.4-ph+ox*5)*w*.17*v*wild;
        for(let i=-hw;i<=hw;i+=.5){const e=Math.abs(i)/Math.max(1,hw),q=1-(e**1.7*.62+Math.max(0,j/h-.2)*.95)-(ox?.16:0),X=Z(c+i),Y=Z(y-j),k=Y*4096+X,t=q>.7?4:q>.47?3:q>.22?2:q>-.02?1:0,p=px.get(k);if(!p||p[2]<t)px.set(k,[X,Y,t])}}}
    S.part([...px.values()].map(([X,Y,t])=>[X,Y,ramp[t]]),sep);return S}
  // the lamp, worked out for every point, so that it stays whole when it is turned. u,v = place in the lamp, its foot at 0,0. lit 0..1.3
  function lampAt(u,v,lit,flick){const cyl=(q,r)=>r[q<-.72?1:q<-.4?2:q<-.12?3:q<.34?2:q<.74?1:0];
    if(v<=0&&v>-9){const w=v>-1.6||v<-7.2?11:10.2,q=u/w;if(Math.abs(q)>1)return null;return cyl(q,v>-1.6||v<-7.2?C.brass:C.teal)}
    if(v<=-9&&v>-27){const w=8.4+Math.sin((-v-9)/18*Math.PI)*1.8,q=u/w;if(Math.abs(q)>1)return null;if(Math.abs(Math.abs(q)-.94)<.09||Math.abs(q-.42)<.075||Math.abs(q+.42)<.075||Math.abs(v+18)<.55)return cyl(q,C.brass);
      if(lit>.05){const d=Math.hypot(u*1.1,(v+15)*.62)/9.4/lit+flick;return d<.42?'#fffbe2':d<.72?'#ffe36a':d<1?'#ffb02e':d<1.35?'#e8622a':'#8a2f3c'}
      return q<-.55&&q>-.8?'#9fb8d8':q<-.1&&q>-.24?'#6f86b4':v<-20?'#2b3160':'#1f2448'}
    if(v<=-27&&v>-30){const q=u/10;return Math.abs(q)>1?null:cyl(q,C.brass)}
    if(v<=-30&&v>-38){const w=9*Math.sqrt(Math.max(0,1-((-30-v)/9.6)**2)),q=u/w;if(Math.abs(q)>1)return null;if(v<-32&&v>-35&&((u+40)%5)<1.7)return lit>.05?'#ffcf5a':'#10203c';return cyl(q,C.teal)}
    if(v<=-38&&v>-40.5)return Math.abs(u)<3?cyl(u/3,C.brass):null;
    const d=Math.hypot(u,v+44.6);return d<5.4&&d>3.5?C.brass[u<0||v<-47?3:1]:null}
  function lamp(S,x,y,a,lit,ph=0,sep=1){const o=[],c=Math.cos(a*D),s=Math.sin(a*D);const lo=c>.3?22:56,wd=Math.abs(s)<.6?38:54;for(let j=-54;j<=lo;j++)for(let i=-wd;i<=wd;i++){const u=i*c+j*s,v=-i*s+j*c,q=lampAt(u,v,lit,Math.sin(ph*2.1)*.05);if(q)o.push([x+i,y+j,q])}S.part(o,sep)}
  const boot=(S,x,l=0,a=0)=>{const y=GR-l,c=Math.cos(a*D),s=Math.sin(a*D),o=[];for(let j=-8;j<=0;j+=.5)for(let i=-7;i<=4;i+=.5){const top=j<-3.6;if(top?i<-3.4:Math.hypot((i+3.4)/3.8,(j+1)/3.4)>1&&i<-3.4)continue;const t=j>-1.2?0:top&&j<-6.6?3:i<-1.5?2:i<2?2:1;o.push([x+i*c-j*s,y+i*s+j*c,j>-1.2?C.boot[0]:C.boot[t]])}S.part(o,1);S.part([[x-3*c+4*s,y-3*s-4*c,C.brass[2]]],0)};
  const smoke=(S,x,y,r,ph)=>{const w=i=>Math.sin(ph*.8+i*2)*.7,o=[];for(let t=0;t<15;t+=.5){const a=x+3+Math.sin(t*.52+ph*.5)*(1+t*.2),b=y-r*.8-t;o.push([a,b,C.smoke[2]],[a+1,b,C.smoke[t<9?1:2]])}S.part(o,1);
    S.blob([[x-r*.95,y+r*.2,r*.62,r*.58+w(1)*.5,C.smoke],[x+r*.95,y+r*.16,r*.64,r*.6+w(2)*.5,C.smoke],[x-r*.5,y-r*.42+w(3),r*.62,r*.6,C.smoke],[x+r*.42,y-r*.5+w(4),r*.68,r*.64,C.smoke],[x,y+r*.1,r*1.05,r*.74,C.smoke,2],[x-r*.35,y+r*.5,r*.5,r*.4,C.smoke],[x+r*.4,y+r*.52,r*.55,r*.4,C.smoke]],1)};
  function draw(p){
    const{lx=10,ly=-7,la=15,lit=.5,fx=-8,fy=-6,h=43,w=12.5,lean=2,ph=0,kind='fire',eyes='open',mouth='smile',fc=[0,0],L=[-13,0,0],R=[-1,0,0],hand=null,hand2=null,peer=null,boots=1,cool=0,back=0}=p,S=pxSheet(W,H),G=GR;
    const X=CX+fx,Y=G+fy,body=()=>{
      if(kind==='fire'){if(boots){for(const[q,s]of[[R,2.6],[L,-2.6]])S.limb([X+s,Y+1],[CX+q[0],G-7-q[1]],4.4,3.6,C.arm,1)}flame(S,X,Y+2,h,w,{lean,ph,ramp:cool?C.blue:C.fire,round:!boots})}
      if(kind==='smoke')smoke(S,X,Y-h*.45,w,ph);
      if(boots){boot(S,CX+R[0],R[1],R[2]);boot(S,CX+L[0],L[1],L[2])}
      if(kind!=='none')face(S,X-2.5+fc[0]+lean*.12,Y-(kind==='smoke'?h*.45:Math.min(17,h*.36))+fc[1],eyes,mouth)};
    const arm=(q,s)=>{const a=[X+s*w*.62,Y-h*.3],e=[(a[0]+CX+q[0])/2+s*1.5,(a[1]+G+q[1])/2+2.5],r=kind==='smoke'?C.smoke:C.arm;S.limb(a,e,5,4.4,r,1).limb(e,[CX+q[0],G+q[1]],4.4,3.6,r,0).blob([[CX+q[0],G+q[1],3,2.8,r]],0)};
    if(hand2)arm(hand2,1);
    if(back)body();
    lamp(S,CX+lx,G+ly,la,lit,ph);
    if(peer){const c=Math.cos(la*D),s=Math.sin(la*D),q=[CX+lx+18*s-1.5*c,G+ly-18*c-1.5*s];S.map(EYES[peer],lit>.3?{k:C.ink,w:'#ffffff'}:{k:'#f4f8ff',w:'#141636'},Z(q[0]-5.5),Z(q[1]-3))}
    if(!back)body();
    if(hand)arm(hand,-1);
    return S.done();
  }
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)&&typeof b[0]==='number'?b.map((v,i)=>mix(a[i]??v,v,u)):b;
  const B0={dx:0,rise:0,lx:10,ly:-7,la:15,lit:.5,fx:-8,fy:-6,h:43,w:12.5,lean:2,ph:0,kind:'fire',eyes:'open',mouth:'smile',fc:[0,0],L:[-13,0,0],R:[-1,0,0],hand:null,hand2:[3,-38],peer:null,boots:1,cool:0,back:0},SNAP='ph kind eyes mouth peer boots cool back'.split(' ');
  const track=keys=>{const out=[];let last=B0,n0=0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);o.ph=(n0++>>1)*1.05;last=o;out.push([o,1])}}return out};
  // the lamp stands by itself, and nobody is at home yet
  const ALONE={kind:'none',boots:0,lx:4,ly:0,la:0,lit:0,hand2:null},SMOKE={kind:'smoke',h:34,w:9.4,lean:0,lit:0,hand2:null};
  const roll=(a,x,up)=>{const s=Math.sin(a*D),c=Math.cos(a*D);return{la:a,lx:x-24*s,ly:24*c-up-Math.max(11,11*Math.abs(s)+23*Math.abs(c))}};
  const M=MONSTERS.lampflame={draw,w:W,h:H,x:CX,g:GR,land:25,gone:62,moves:{
    // a cold lamp comes rolling along and stands up. Two eyes in the glass. Then somebody finds the matches
    arrive:track([[(k,u)=>{const d=1-(1-u)**1.7;return{...ALONE,dx:100*(1-d),...roll(-90+540*(1-d),0,Math.abs(Math.sin(u*8))*9*(1-u))}},15],[{...ALONE,la:-96,lx:23,ly:-9},2,1],[{...ALONE,la:-50,lx:16,ly:-8},2,1],[{...ALONE,la:14,lx:7,ly:-2},2,1],[{...ALONE,la:-7,lx:3},2,1],[{...ALONE,la:3},2,1],[{...ALONE},4,1],[{...ALONE,peer:'shut'},2],[{...ALONE,peer:'open'},5],[{...ALONE,peer:'side'},5],[{...ALONE,peer:'shut'},2],[k=>({...ALONE,peer:'wide',lit:k<2?.5:1.25,ly:k%2?-1:0,la:k%2?2:-2}),5],
      [{lx:7,ly:-3,la:4,lit:.8,fx:-3,fy:-10,h:30,w:9,eyes:'happy',L:[-10,4,-10],R:[2,3,0],hand:[-17,-40]},2,1],[{fy:-3,h:36,w:15,lean:-4,eyes:'shut',lx:11,ly:-5,la:19,hand2:[5,-30]},2,1],[{h:47,w:12,eyes:'open'},3,2],[{},3,2]]),
    // it is having a lovely time. Then there is a draught
    idle:track([[k=>({h:43+Math.sin(k*.55)*2,L:[-13,k%12<3?2:0,k%12<3?-12:0],lit:.5+(k%4<2?.05:0),lean:2+Math.sin(k*.4)*2}),18],[{eyes:'side',mouth:'o',lean:7,h:40},5,3],[k=>({eyes:'tight',mouth:'wavy',lean:17+(k%2)*3,h:33-k*1.8,w:12-k*.7,lit:.4,hand:[-19,-22+(k%2)*2],hand2:[4,-30+k]}),7,2],[{eyes:'shut',mouth:'',lean:9,h:17,w:7,lit:.15,hand2:[2,-19]},2,1],[{...SMOKE,w:7,h:26,eyes:'shut',mouth:''},2],[{...SMOKE,eyes:'wide',mouth:''},7,2],[k=>({...SMOKE,eyes:k<4?'side':'open',mouth:'wavy',fc:[k<4?1.5:-1.5,0],hand:[-21,-17]}),8,2],[k=>({...SMOKE,eyes:'mean',mouth:'line',hand:[-20,-12+(k%4<2?0:5)],hand2:[-12,-12-(k%4<2?0:4)]}),8,2],
      [{h:22,w:8,eyes:'happy',mouth:'',lit:.7,lean:0,hand:[-19,-20]},2],[{h:52,w:14,eyes:'happy',mouth:'grin',lit:.9,lean:0,hand:[-22,-36]},3,2],[{h:41,eyes:'happy',hand:[-20,-30]},5,2],[{},5,4]]),
    // off with the lamp; into the lamp; and out of the lamp, as big as it has always wanted to be
    attack:track([[{eyes:'mean',mouth:'line',h:36,w:14,lean:5,lx:12,ly:0,la:4},3,2],[{lx:6,ly:0,la:0,fx:3,fy:-18,h:25,w:8.4,fc:[2.5,0],eyes:'mean',mouth:'',boots:0,lit:.9,hand2:null},2,1],[k=>({...ALONE,boots:0,lit:.5+k*.09,peer:'mean',la:(k%2?3:-3)*(1+k*.12),ly:k%2?-1:0,lx:5}),9],[{...ALONE,lit:1.3,peer:'tight',la:0,ly:5},2,1],[{...ALONE,lit:1.1,la:0,ly:-7,lx:7},1],[{...ALONE,lit:0,la:9,lx:7,ly:-1},2,1],[{...ALONE,la:-5,lx:4},2,1],[{...ALONE},19,1],[{...ALONE,lit:.4,peer:'shut'},2],[{lx:7,ly:-3,la:6,lit:.7,fx:-4,fy:-8,h:26,w:9,eyes:'tight',mouth:'o',L:[-10,3,-8],R:[2,2,0]},2,1],[{h:36,w:13.5,eyes:'shut',mouth:'o',lean:4},3,2],[{},3,3]]),
    hurt:track([[{dx:8,lean:24,h:36,w:13,eyes:'tight',mouth:'wail',lx:13,ly:-10,la:32,L:[-15,6,-24],R:[3,1,10],hand:[-20,-34],fc:[3,-2]},2],[{dx:9,lean:15,h:29,w:13,hand2:[5,-30],eyes:'tight',mouth:'wail',lx:13,ly:-7,la:26,L:[-13,1,-6],R:[2,0,0],hand:[-20,-26],fc:[2,0],lit:.3},4,2],[{dx:7,lean:-6,h:35,w:14,eyes:'worry',mouth:'wavy',la:8,lx:9,ly:-4},3,2],[{dx:2,h:45,eyes:'worry',mouth:'line'},2,1]]),
    // out. Click. Click. Nothing. So it feels its way home in the dark and shuts the door; and then there is a light in the window after all
    escape:track([[{dx:8,lean:24,h:36,w:13,eyes:'tight',mouth:'wail',lx:13,ly:-10,la:32,L:[-15,6,-24],R:[3,1,10],hand:[-20,-34],fc:[3,-2]},3],[{dx:11,lean:18,h:20,w:9,eyes:'tight',mouth:'wavy',lx:20,ly:0,la:30,lit:.2,hand2:null},3,2],[{...SMOKE,dx:11,lx:19,ly:0,la:0,eyes:'shut',mouth:'',w:7,h:28},2],[{...SMOKE,dx:11,lx:19,ly:0,la:0,eyes:'wide',mouth:''},4,2],
      [k=>({...SMOKE,dx:11,lx:19,ly:0,la:0,eyes:k%8<4?'mean':'up',mouth:'line',hand:[-20,-12+(k%8<2?5:0)],hand2:[-12,-12-(k%8<2?4:0)]}),14,2],[{...SMOKE,dx:11,lx:19,ly:0,la:0,eyes:'worry',mouth:'wavy',h:30,fc:[1,1]},6,2],[(k,u)=>({...SMOKE,dx:11,lx:19,ly:0,la:0,eyes:'side',mouth:'',fx:-8+u*14,h:34-u*2,L:[-13+u*13,k%4<2?3:0,0],R:[-1+u*13,k%4<2?0:3,0]}),7],[(k,u)=>({...SMOKE,dx:11,lx:19,ly:0,la:0,fx:8+u*11,fy:-8-u*8,h:28,w:8.4-u*4,eyes:'shut',mouth:'',boots:0}),3],[{...ALONE,dx:11,lx:19},4],
      [k=>({...ALONE,dx:11,lx:19,lit:k<1?.3:.95,peer:k<2?null:'happy'}),7],[{...ALONE,dx:11,lx:19,ly:2,lit:1,peer:'happy'},1],[(k,u)=>({...ALONE,dx:11+118*u**1.15,lx:19,lit:1,peer:'happy',boots:1,L:[13,Math.max(0,Math.sin(k*1.3))*5,0],R:[25,Math.max(0,-Math.sin(k*1.3))*5,0],ly:-6-Math.abs(Math.sin(k*1.3))*3,la:Math.sin(k*1.3)*8}),17],[{...ALONE,dx:230},1]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C}=T,F=C.fire,SM=C.smoke,pose=(m,t)=>{const l=M.moves[m];return(l[clamp(t,0,l.length-1)]||l[0])[0]};
      const paste=(T1,X,Y)=>{const o=T1.done();o.forEach((r,j)=>r.forEach((c,i)=>{if(c)p(X-(T1.W>>1)+i,Y-T1.H+4+j,c)}))};
      // an ember: a hot point that goes up, wanders and goes out
      const ember=(X,Y,t,life,i)=>{if(t<0||t>life)return;const u=t/life,a=X+Math.sin(t*.5+i*2)*(2+u*4),b=Y-t*1.5-t*t*.02,c=F[u<.25?4:u<.5?3:u<.75?2:1];p(a,b,c);if(u<.5){p(a+1,b,F[2]);p(a,b+1,F[1])}};
      const wisp=(X,Y,t,n)=>{if(t<0||t>16)return;for(let i=0;i<n;i++){const v=t-i*1.2;if(v<0||v>13)continue;const a=X+Math.sin(v*.5+i)*(1+v*.35),b=Y-v*2,r=1+v*.16;for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++)if(q*q+j*j<=r*r&&fxRand(Z(q)+i*9+30,Z(j)+v+20)>v/13-.1)p(a+q,b+j,SM[q+j<0?3:2])}};
      const spark=(X,Y,t)=>{if(t<0||t>3)return;for(let i=0;i<7;i++){const a=i*.9+.3,r=2+t*2.4;p(X+Math.cos(a)*r,Y+Math.sin(a)*r,F[4-Math.min(3,t)]);if(t<2)p(X+Math.cos(a)*(r-1),Y+Math.sin(a)*(r-1),F[3])}p(X,Y,'#ffffff')};
      const shine=(X,Y,t,r)=>{if(t<0||t>7)return;for(let i=0;i<12;i++){const a=i*TAU/12+.2,l=r*(i%2?.7:1);for(let d=r*.5+t*2.4;d<l+t*2.4;d+=1)if((Z(d)+i)%3)p(X+Math.cos(a)*d,Y+Math.sin(a)*d,F[t<3?4:3])}};
      if(mv==='arrive'){for(const[t,d]of[[4,60],[8,28],[12,8]])puff(p,k-t,x+d-12,G+1,6,FX_C.snow,t);puff(p,k-17,x,G+1,7);if(k<43&&k>=41)spark(x+4,G-18,k-41);shine(x+4,G-18,k-43,18);for(let i=0;i<10;i++)ember(x+4+(i-5)*3,G-32,k-43-i*.6,12,i);puff(p,k-48,x-12,G+1,6);puff(p,k-48,x+4,G+1,6,FX_C.snow,3)}
      if(mv==='idle'){const t=k%M.moves.idle.length;for(let i=0;i<4;i++){const s=(t+i*8)%32;if(t<20||t>62)ember(x-8+(i-1.5)*5,G-38,s-(i*2),13,i)}
        if(t>=20&&t<32)for(let i=0;i<6;i++){const X=x-64+(t-20)*11-i*13,Y=G-14-i*7;for(let q=0;q<13;q++)if(q%5<4)p(X+q,Y+Math.sin(q*.35+i)*1.5,q>8?'#ffffff':'#c9d6f6');if(i%2)for(let a=0;a<5;a++)p(X+13+Math.sin(a*1.3)*2,Y-2-Math.cos(a*1.3)*2,'#ffffff')}
        wisp(x-4,G-34,t-31,5);if(t>=48&&t<56)spark(x-17,G-13,(t-48)%4);shine(x-10,G-24,t-55,16);for(let i=0;i<9;i++)ember(x-10+(i-4)*4,G-34,t-56-i*.5,12,i)}
      if(mv==='attack'){puff(p,k-3,x+4,G+1,6);if(k>=5&&k<15)for(let i=0;i<6;i++)ember(x+4+(i-2.5)*4,G-32,(k-5+i*2)%9,8,i+k);puff(p,k-14,x-8,G+1,6);puff(p,k-14,x+16,G+1,6,FX_C.snow,3);star(p,k-16,x+7,G-46,12,FX_C.warm);
        // the leap: up out of the top, over, and down on you with its mouth open; growing all the way
        const t=k-16;if(t>=0&&t<9){const u=(t+1)/9,X=x+6-(x+6-hx-44)*u,Y=G-38-Math.sin(u*Math.PI*.86)*12+u*u*u*40,S=pxSheet(100,112),h=28+u*44,w=9+u*18;for(let i=3;i>0;i--){const v=u-i*.09;if(v>0)for(let q=0;q<9;q++){const a=x+6-(x+6-hx-44)*v+(fxRand(q,i)-.5)*w,b=G-44-Math.sin(v*Math.PI*.86)*12+v*v*v*40-fxRand(q,i+4)*h*.5;p(a,b,F[4-i]);p(a+1,b,F[3-i])}}flame(S,50,104,h,w,{lean:16+u*6,ph:t*1.3,round:1});face(S,48,104-h*.36,'mean',t>2?'roar':'grin',t>3?2:1);paste(S,X,Y)}
        if(t>=9&&t<17){const v=t-9,h=[80,74,60,46,34,26,20,17][v],w=[36,36,30,22,16,11,8,7][v],S=pxSheet(100,112);flame(S,50,104,h,w,{lean:v<3?-6:0,ph:t*1.3});if(v<3)face(S,48,104-h*.34,'mean','roar',2);else face(S,49,104-Math.max(9,h*.36),v<6?'wide':'side',v<6?'o':'');paste(S,hx+44,G+5)}
        star(p,k-25,hx+44,G-20,17,FX_C.warm);bits(p,k-25,hx+44,G-22,34,F.slice(1),{sp:4.2,up:2.6,seed:5});ring(p,k-25,hx+44,G+1,12,40,FX_C.warm,.24,8);for(let i=0;i<12;i++)ember(hx+20+fxRand(i,3)*50,G-6-fxRand(i,4)*24,k-26-i*.7,14,i);for(let i=0;i<4;i++)wisp(hx+26+i*13,G-8,k-33-i,4);
        // the snow melts where it stood
        if(k>=25&&k<52)for(let i=-20;i<=20;i++){const e=2.6*(1-(i/21)**2);for(let j=-e;j<=e;j++)if(fxRand(i+50,Z(j)+9)>(k-40)/12)p(hx+44+i,G+4+j,j<-e+1.2?'#7f93c4':fxRand(i+50,3)>.85&&k<36?'#ff9a4a':'#9fb3dc')}
        // now it is very small, and it is a long way home
        const r=k-33;if(r>=0&&r<9){const u=Math.min(1,r/8),X=hx+44+(x+2-hx-44)*u,S=pxSheet(40,48),l=Math.abs(Math.sin(r*1.5))*4;for(const s of[-1,1])S.limb([20+s*2,36],[20+s*3+Math.sin(r*1.5)*3*s,41],2.4,1.6,C.arm,0);flame(S,20,38,15,6,{lean:-9,ph:r*1.7,side:0,round:1});face(S,21,31,'wide','');paste(S,X,G+2-l-(u>.8?(u-.8)*60:0));for(let i=0;i<3;i++)puff(p,r-i*2,hx+44+(x-hx-44)*(i*2/8),G+1,3.4,FX_C.snow,i)}
        shine(x+4,G-18,k-43,12)}
      if(mv==='hurt'||mv==='stun'||mv==='escape'&&k<14){for(let i=0;i<14;i++){const a=fxRand(i,2)*TAU,v=1.4+fxRand(i,3)*2.6;if(k<11)p(x-6+Math.cos(a)*v*k,G-28+Math.sin(a)*v*k*.7+k*k*.12,F[clamp(4-(k>>1),0,4)]),p(x-5+Math.cos(a)*v*k,G-28+Math.sin(a)*v*k*.7+k*k*.12,F[clamp(3-(k>>1),0,4)])}if(mv!=='escape')puff(p,k-6,x+2,G+1,6)}
      if(mv==='stun'&&k>3&&k<21)for(let i=0;i<3;i++){const a=k*.45+i*TAU/3;star(p,k%2,x+4+Math.cos(a)*14,G-56+Math.sin(a)*4,3,FX_C.gold)}
      if(mv==='escape'){puff(p,k-4,x+30,G+1,6);wisp(x+4,G-28,k-6,6);if(k>=12&&k<26)spark(x-6,G-13,(k-12)%8);if(k===20||k===21||k===22)wisp(x-6,G-14,k-19,2);
        shine(x+30,G-18,k-46,14);for(let i=0;i<5;i++)ember(x+30+(i-2)*4,G-34,k-46-i,11,i);if(k>54&&k<72)for(let i=0;i<6;i++){const s=55+i*2.6;puff(p,k-s,x+19+(pose('escape',Z(s)).dx-11),G+1,4,FX_C.snow,i)}
        // it has left the matches in the snow
        if(k>=31&&k<66){for(let i=0;i<6;i++)p(x-9+i,G+1,i<1?'#e0483c':'#f0cf96');for(let i=0;i<5;i++)p(x-3+i,G+3-(i>>1),i>3?'#5a3a44':'#f0cf96')}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[5][0],dx:8},18],...h.slice(6)];
}
if(typeof module!=='undefined')module.exports={};
