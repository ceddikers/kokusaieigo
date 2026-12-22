'use strict';
// A small stage to try out special rewards (concepts, not in the game yet): the student's character with a piece that has its own clock, so every
// part of it moves by itself, a layer in front of the character as well as behind, and a special animation bigger than the character's picture.
// A piece is {name, back(S), front(S), light(S)}; S has the tools below, S.t (seconds), S.u (0 to 1 through the special animation, or -1) and the pose.
const A=require('../../js/hero-art.js'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
const PI=Math.PI,rad=PI/180,W=150,H=104,OX=61,OY=55; // OX, OY: where the character's own corner (0,0) is
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,ease=k=>{k=clamp(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-clamp(k),3),back=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const span=(u,a,b)=>clamp((u-a)/(b-a)); // how far u is between a and b
const hash=(x,y=0)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const noise=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,u=f*f*(3-2*f),v=g*g*(3-2*g);return(hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v};
const inside=(p,x,y)=>{let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)n=!n}return n};
// a smooth line through the given points (any number of values in each), n steps between two
const curve=(p,n=8)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n;o.push(b.map((v,j)=>.5*(2*v+(c[j]-a[j])*t+(2*a[j]-5*v+4*c[j]-d[j])*t*t+(3*v-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(p[p.length-1].slice());return o};
const turn=(p,o,a,z=1)=>{const c=Math.cos(a*rad)*z,s=Math.sin(a*rad)*z;return p.map(([x,y])=>[o[0]+x*c-y*s,o[1]+x*s+y*c])};
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
const dark=c=>hex(rgb(c).map((v,k)=>v*[.36,.3,.42][k]+[14,8,20][k]));
const IDLE=A.HERO_MOVES.idle,poseAt=(move,t)=>{const M=A.HERO_MOVES[move],all=M.reduce((a,m)=>a+m[1],0);let k=Math.floor(t*20+1e-6);k=move==='idle'?k%all:Math.min(all-1,k);for(const[p,n]of M){if(k<n)return p;k-=n}return{}};

// what the student is doing: {move,mt} from the game's own moves, or {run:phase}; shift: how far they have moved across the stage, hop: how high
const poseFor=q=>{let P={...A.HERO_REST,...(q.run==null?poseAt(q.move||'idle',q.mt||0):{body:[2,-Math.abs(Math.round(Math.sin(q.run*PI)*2))],hand:[21,25],farHand:[18,26],near:[Math.round(Math.cos(q.run*PI)*6),-Math.max(0,Math.round(Math.sin(q.run*PI)*3))],far:[-Math.round(Math.cos(q.run*PI)*6),-Math.max(0,Math.round(-Math.sin(q.run*PI)*3))],cape:4})};const x=Math.round(q.shift||0),y=-Math.round(q.hop||0);
  return x||y?{...P,body:[P.body[0]+x,P.body[1]+y],near:[P.near[0]+x,P.near[1]+y],far:[P.far[0]+x,P.far[1]+y],own:P,off:[x,y]}:P};
function frame(item,look,{t=0,u=-1,move='idle',mt=t,script=null}={}){if(!script)script=x=>x<t-mt?{move:'idle',mt:Math.max(0,x)}:{move,mt:x-(t-mt)};
  const col=Array(W*H).fill(null),glow=new Float32Array(W*H*3),soft=new Uint8Array(W*H),P=poseFor(script(t));
  // part: pixels [x,y,colour,light]. sep darkens the edge of what it covers. light: this pixel also glows by that much. bare: gets no outline
  const part=(px,{sep=1,bare=0,under=0,shade=dark,cast=null}={})=>{
    const own=new Map();for(const q of px){const X=Math.round(q[0])+OX,Y=Math.round(q[1])+OY;if(X>0&&Y>0&&X<W-1&&Y<H-1&&q[2]&&!(under&&col[Y*W+X]))own.set(Y*W+X,q)}
    if(sep){const e=new Set();for(const k of own.keys())for(const d of[-1,1,W,-W])if(!own.has(k+d))e.add(k+d);for(const k of e)if(col[k]&&!soft[k])col[k]=shade(col[k]);if(cast){const f=new Set();for(const k of e)for(const d of[-1,1,W,-W])if(!own.has(k+d)&&!e.has(k+d))f.add(k+d);for(const k of f)if(col[k]&&!soft[k])col[k]=cast(col[k])}}
    for(const[k,q]of own){col[k]=q[2];soft[k]=bare;for(let i=0;i<3;i++)glow[k*3+i]=0;if(q[3]){const c=rgb(q[2]);for(let i=0;i<3;i++)glow[k*3+i]=c[i]*q[3]}}};
  const lamp=(x,y,r,c,a)=>S.lamps.push([x+OX,y+OY,r,rgb(c),a]); // soft light in the air
  const scan=(x0,y0,x1,y1,f)=>{const o=[];for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){const c=f(x,y);if(c)o.push(Array.isArray(c)?[x,y,c[0],c[1]]:[x,y,c])}return o};
  const S={t,u,P,part,scan,lamp,lamps:[],bx:P.body[0],by:P.body[1],lag:clamp(P.cape,-4,7),dim:0,look,at:x=>poseFor(script(x))};
  // a soft tube along a line of points [x,y,half width]: f(s along 0-1, v across -1 to 1, l light -1 to 1, x, y) gives the colour
  S.tube=(p,f,o={})=>{const{s0=0,s1=1}=o;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y,r]of p){x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);y0=Math.min(y0,y-r);y1=Math.max(y1,y+r)}const n=p.length-1;
    part(scan(x0-1,y0-1,x1+1,y1+1,(x,y)=>{let best=1.0001,at=-1,V=0,L=0;for(let i=0;i<n;i++){const[a,b,r]=p[i],[c,d,q]=p[i+1],dx=c-a,dy=d-b,l2=dx*dx+dy*dy||1e-6,k=clamp(((x-a)*dx+(y-b)*dy)/l2),ex=x-a-dx*k,ey=y-b-dy*k,R=Math.max(.3,r+(q-r)*k),D=Math.hypot(ex,ey)/R;if(D<best){best=D;at=s0+(s1-s0)*(i+k)/n;const len=Math.sqrt(l2);V=(-ex*dy+ey*dx)/len/R;L=(-ex*.5-ey*.86)/R}}
      return at<0?null:f(at,V,L,x,y,best)}),o)};
  S.poly=(p,f,o)=>part(scan(Math.min(...p.map(q=>q[0]))-1,Math.min(...p.map(q=>q[1]))-1,Math.max(...p.map(q=>q[0]))+1,Math.max(...p.map(q=>q[1]))+1,(x,y)=>inside(p,x+.01,y+.01)?typeof f==='function'?f(x,y):f:null),o);
  S.put=(m,c,x,y,o,flip)=>part(m.flatMap((w,j)=>[...w].flatMap((k,i)=>k==='.'||!c[k]?[]:[[Math.round(x)+(flip?w.length-1-i:i),Math.round(y)+j,...(Array.isArray(c[k])?c[k]:[c[k]])]])),o);
  S.air=(px,o)=>part(px,{sep:0,bare:1,...o}); // light: no edge, no outline
  S.star=(x,y,c,n=1,a=1)=>S.air([[x,y,'#ffffff',a],...Array.from({length:n},(_,i)=>[[x-1-i,y,c,a],[x+1+i,y,c,a],[x,y-1-i,c,a],[x,y+1+i,c,a]]).flat()]);
  if(item.back)item.back(S);
  const own=item.weapon?item.weapon(S):null,hero=A.heroPixels({...look,back:'none',...(own?{weapon:own}:{})},{...(P.own||P),...(item.pose?item.pose(S):{})}),[mx,my]=P.off||[0,0];
  part(hero.flatMap((r,y)=>r.flatMap((c,x)=>c?[[x-A.HERO_X+mx,y-A.HERO_Y+my,c]]:[])),{sep:1});
  if(item.front)item.front(S);
  const o=col.slice();for(let k=W;k<W*H-W;k++)if(!col[k]){for(const d of[W,-1,1,-W])if(col[k+d]&&!soft[k+d]){o[k]=dark(col[k+d]);break}}
  return{col:o,glow,S};
}
// the picture: art pixels z times bigger, on the game's blue (plain) or on a night stage with light in the air
function paint(f,z,{plain=false,crop=[0,0,W,H],bg='#2a4580'}={}){
  const[cx,cy,cw,ch]=crop,w=cw*z,h=ch*z,buf=Buffer.alloc(w*h*3),{col,glow,S}=f,B=rgb(bg);let L=null;
  if(!plain){L=new Float32Array(W*H*3);const tmp=new Float32Array(W*H*3);
    for(const[R,g]of[[2,.55],[6,.5]]){const kern=Array.from({length:2*R+1},(_,i)=>Math.exp(-2.2*((i-R)/R)**2)),sum=kern.reduce((a,b)=>a+b,0);tmp.fill(0);const mid=new Float32Array(W*H*3);
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*W+x)*3;if(!glow[k]&&!glow[k+1]&&!glow[k+2])continue;for(let i=-R;i<=R;i++){const X=x+i;if(X>=0&&X<W)for(let j=0;j<3;j++)mid[(y*W+X)*3+j]+=glow[k+j]*kern[i+R]/sum}}
      for(let y=0;y<H;y++)for(let i=-R;i<=R;i++){const Y=y+i;if(Y>=0&&Y<H)for(let x=0;x<W*3;x++)tmp[Y*W*3+x]+=mid[y*W*3+x]*kern[i+R]/sum}
      for(let k=0;k<L.length;k++)L[k]+=tmp[k]*g*(R>3?1.6:1)}
    for(const[x,y,r,c,a]of S.lamps)for(let Y=Math.max(0,Math.floor(y-r));Y<Math.min(H,y+r);Y++)for(let X=Math.max(0,Math.floor(x-r));X<Math.min(W,x+r);X++){const d=Math.hypot(X-x,Y-y)/r;if(d<1){const q=(1-d)*(1-d)*a;for(let j=0;j<3;j++)L[(Y*W+X)*3+j]+=c[j]*q}}}
  const ground=OY+38;
  for(let y=0;y<h;y++){const Y=cy+Math.floor(y/z);for(let x=0;x<w;x++){const X=cx+Math.floor(x/z),k=Y*W+X;let c;
      if(col[k])c=rgb(col[k]);else if(plain)c=B;else if(Y>ground){const e=(Y-ground)/(H-ground);c=[mix(62,22,e),mix(74,28,e),mix(128,62,e)]}else{const e=Y/ground;c=[mix(10,26,e),mix(13,34,e),mix(38,84,e)];if(hash(X*7+3,Y*13+1)>.9962)c=[150,170,220]}
      if(L){const fx=cx+(x+.5)/z-.5,fy=cy+(y+.5)/z-.5,ax=clamp(Math.floor(fx),0,W-2),ay=clamp(Math.floor(fy),0,H-2),p=clamp(fx-ax),q=clamp(fy-ay),i=(ay*W+ax)*3,D=1-S.dim*(col[k]?0:.7);for(let j=0;j<3;j++){const l=(L[i+j]*(1-p)+L[i+3+j]*p)*(1-q)+(L[i+W*3+j]*(1-p)+L[i+W*3+3+j]*p)*q;c[j]=c[j]*D+l*(col[k]?.42:1)*(1-Math.min(.6,c[j]/420))}}
      if(S.flash)for(let j=0;j<3;j++)c[j]=mix(c[j],255,S.flash);
      const o=(y*w+x)*3;for(let j=0;j<3;j++)buf[o+j]=clamp(c[j],0,255)}}
  return{buf,w,h};
}
// frames -> a film (mp4 or gif)
function film(file,w,h,fps,list){return new Promise((ok,no)=>{const gif=/gif$/.test(file),p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-r',String(fps),'-i','-',...(gif?['-vf','split[a][b];[a]palettegen=max_colors=200[p];[b][p]paletteuse=dither=none']:['-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart']),file],{stdio:['pipe','inherit','inherit']});p.on('close',c=>c?no(Error('ffmpeg '+c)):ok());(async()=>{for(const b of list)if(!p.stdin.write(b()))await new Promise(r=>p.stdin.once('drain',r));p.stdin.end()})()})}
const png=(file,w,h,buf)=>new Promise((ok,no)=>{const p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-i','-',file],{stdio:['pipe','inherit','inherit']});p.on('close',c=>c?no(Error('ffmpeg '+c)):ok());p.stdin.end(buf)});
// several pictures side by side
const row=(l,gap=4,bg=[14,18,44])=>{const h=Math.max(...l.map(p=>p.h)),w=l.reduce((a,p)=>a+p.w+gap,-gap),b=Buffer.alloc(w*h*3);for(let i=0;i<w*h;i++)b.set(bg,i*3);let x=0;for(const p of l){for(let y=0;y<p.h;y++)p.buf.copy(b,(y*w+x)*3,y*p.w*3,(y+1)*p.w*3);x+=p.w+gap}return{buf:b,w,h}};
const col=(l,gap=4,bg=[14,18,44])=>{const w=Math.max(...l.map(p=>p.w)),h=l.reduce((a,p)=>a+p.h+gap,-gap),b=Buffer.alloc(w*h*3);for(let i=0;i<w*h;i++)b.set(bg,i*3);let y=0;for(const p of l){for(let j=0;j<p.h;j++)p.buf.copy(b,(y+j)*w*3,j*p.w*3,(j+1)*p.w*3);y+=p.h+gap}return{buf:b,w,h}};
module.exports={A,W,H,OX,OY,PI,rad,clamp,mix,ease,out,back,span,hash,noise,rgb,hex,dark,inside,curve,turn,frame,paint,film,png,row,col,poseAt};
