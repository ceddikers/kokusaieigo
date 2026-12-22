'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Stapler crocodile: it lies under the snow of the school yard with only its eyes out, and waits for homework.
// Its top arm is its top jaw, its teeth are staples and so is its tail. A paper crane cleans the teeth, and is quicker than it looks.
{
  const C={g:['#0d4636','#1a8550','#48c862','#c0f690'],b:['#5c7a24','#a4c444','#e2f080','#fbffc8'],m:['#4a5478','#97a5c8','#dbe5f6','#ffffff'],in:['#4a1034','#8c2448'],tongue:['#c43c60','#ff7a90'],ink:'#14102c',eye:'#ffe066'};
  const W=151,H=96,X=75,G=84,R0=Math.round,rd=d=>d*Math.PI/180,L=43;
  const EYES={open:['.kkkk.','kyyyyk','kkyyyk','kkyyyk','.yyyy.'],sly:['......','kkkkkk','kkkkkk','kkyyyk','.yyyy.'],shut:['......','......','kkkkkk','......','......'],wide:['.wwww.','wwwwww','wkkwww','wkkwww','.wwww.'],mad:['kk....','kkkk..','kkkkkk','kkyykk','.yyyy.'],hurt:['k...k.','.k.k..','..k...','.k.k..','k...k.'],happy:['......','.kkkk.','kk..kk','k....k','......'],up:['.kkyy.','ykkyyy','yyyyyy','yyyyyy','.yyyy.'],down:['......','kkkkkk','yyyyyy','ykkyyy','.kkyy.'],back:['.kkkk.','kyyyyk','kyyykk','kyyykk','.yyyy.']};
  const CRANE=[['........ll........','........lwd.......','.l......lwwd...ww.','.ww.....lwwd..wwdd','..ww....lwwdd.wd..','..www...lwwdd.wd..','...www.llwwdd.wd..','....wwwwwwwddwwd..','....dwwwwwwdwwd...','.....dwwwwwdwd....','......dddwddd.....','........dd........'],['..............ww..','.l...........wwdd.','.ww..........wd...','..ww........wwd...','..wwwlllwwwwwd....','...wwlwwwwwwdd....','....llwwwwddd.....','...lwwwddddwwd....','..lwwwd....dwwd...','.lwwd........ddd..','.dd...............'],
    ['........ll........','........lwd.......','.l......lwwd......','.ww.....lwwd......','..ww....lwwdd.....','..www...lwwdd.....','...www.llwwddwww..','....wwwwwwwddwwww.','....dwwwwwwdw..wwd','.....dwwwwwdd...wd','......dddwddd...d.','........dd........']]; // wings up, wings down, pecking
  function put(S,T,ox,oy,x,y,a,sep){const r=rd(-a),c=Math.cos(r),s=Math.sin(r),o=[];for(let j=-60;j<=40;j++)for(let i=-74;i<=74;i++){const u=R0(ox+i*c-j*s),v=R0(oy+i*s+j*c),k=T.g[v]&&T.g[v][u];if(k)o.push([x+i,y+j,k])}S.part(o,sep)}
  // a flat part that turns about a pin: s runs from the pin to the tip, v is the height above the biting edge
  function slab(S,o,a,s0,s1,v0,v1,f,sep){const c=Math.cos(rd(a)),n=Math.sin(rd(a)),P=[[s0,v0],[s1,v0],[s0,v1],[s1,v1]].map(([s,v])=>[o[0]-s*c+v*n,o[1]-s*n-v*c]),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),out=[];
    for(let y=Math.floor(Math.min(...ys))-1;y<=Math.max(...ys)+1;y++)for(let x=Math.floor(Math.min(...xs))-1;x<=Math.max(...xs)+1;x++){const i=x-o[0],j=y-o[1],s=-i*c-j*n,v=i*n-j*c,q=f(s,v);if(q)out.push([x,y,q])}S.part(out,sep)}
  const BASE={dx:0,rise:0,by:0,rot:0,open:7,low:0,eyes:'sly',lf:[-1,0],lb:[21,0],ff:[4,0],fb:[26,0],tail:0,tw:0,deep:0,tongue:0,cr:0,cx:-40,cy:-40,cf:0,flat:0};
  function draw(q){const p={...BASE,...q},S=pxSheet(W,H),y0=G+p.by+p.deep,hin=[X-3,y0-10],t4=l=>l>.62?3:l>.2?2:l>-.28?1:0;
    const leg=(hx,f,far)=>{const K=far?[C.g[0],C.g[0],C.g[1],C.g[1]]:C.g,a=[X+hx,y0-8],b=[X+f[0],G+p.deep+f[1]-2];S.limb(a,b,7,5,K,1).blob([[b[0]-1.5,b[1]+.3,4.4,2.6,K]],1);S.part([[b[0]-5.6,b[1]+1.4,C.m[far?1:3]],[b[0]-3.6,b[1]+2,C.m[far?1:3]],[b[0]-1.4,b[1]+2,C.m[far?1:3]]])};
    if(!p.flat){leg(5,p.ff,1);leg(24,p.fb,1)}
    // the tail: a strip of staples that nobody has used yet
    {let x=X+26,y=y0-12.5;const o=[],n=66;for(let i=0;i<n;i++){const u=i/n,a=rd(8-p.tail*.35-u*(56+p.tail)+Math.sin(u*6.4+p.tw)*13),c=Math.cos(a),q=Math.sin(a),w=4.9-u*2.2,st=i%5;x+=c*.52;y+=q*.52;for(let v=-w;v<=w+1.6;v+=.5){if(v>w-1.6&&st>1&&st<4)continue;o.push([x-q*v,y+c*v,st>3?C.m[0]:v<-w+1.6?C.m[3]:v<w*.2?C.m[2]:C.m[1]])}}S.part(o,1)}
    // the body
    const o=[],bx=X+11,byy=y0-12;for(let j=-10;j<=9;j++)for(let i=-19;i<=18;i++){const e=(i/18.5)**2+(j/(j<0?9.4:8.4))**2;if(e>1)continue;const l=-i/18*.45-j/9*.75+.3*Math.sqrt(1-e),belly=j>3+Math.sin(i*.3)*.5,g=!belly&&((i+40)%7===(j+20)%4)&&((j+20)%4===1);o.push([bx+i,byy+j,belly?C.b[l>-.2?2:l>-.42?1:0]:C.g[Math.max(0,t4(l)-(g?1:0))]])}S.part(o,1);
    for(let i=0;i<5;i++){const x=X-1+i*6.2,u=(x-bx)/18.5,y=byy-9.2*Math.sqrt(Math.max(0,1-u*u));S.part([[-2,0],[-1,0],[0,0],[1,0],[2,0],[-1,-1],[0,-1],[1,-1],[0,-2],[0,-3]].map(([a,b])=>[x+a,y+b,b<-1?C.g[3]:a<0?C.g[3]:C.g[1]]),0)}
    if(!p.flat){leg(-1+3,p.lf,0);leg(21,p.lb,0)}
    // what you see when it opens wide
    const open=p.open;if(open>9&&open<110){const lo=rd(-p.low),hi=rd(Math.min(open,120)),I=[],r=Math.min(24,8+open*.3);for(let j=-26;j<=8;j++)for(let i=-26;i<=2;i++){const d=Math.hypot(i,j),a=Math.atan2(-j,-i);if(d<r&&a>=lo-.05&&a<=hi+.05)I.push([hin[0]+i,hin[1]+j,d<r*.55?C.in[0]:C.in[1]])}S.part(I);
      if(p.tongue>0){const T=[hin[0]-6,hin[1]-2.5],E=[hin[0]-20-p.tongue*6,hin[1]-3.5-p.tongue*2];S.limb(T,E,5,3.4,[C.tongue[0],C.tongue[0],C.tongue[1],'#ffb0bc'],1)}
      const m=(lo+hi)/2,r0=17,sp=[];if(open>16&&!p.tongue)for(let i=0;i<=48;i++){const u=i/48,a=lo+(hi-lo)*u,r=r0+(Math.abs(((u*20)%4)-2)-1)*2.4;const c=(u*20)%4<2?C.m[3]:C.m[1];sp.push([hin[0]-r*Math.cos(a),hin[1]-r*Math.sin(a),c],[hin[0]-(r+1)*Math.cos(a),hin[1]-(r+1)*Math.sin(a),c])}S.part(sp)} // a spring, of course
    // the bottom jaw, with the little steel plate that bends the staples
    slab(S,hin,-p.low,-2,L+1,-7,3,(s,v)=>{const end=s>L-4?Math.sqrt(Math.max(0,1-((s-L+4)/5)**2)):1;if(v>1&&s>7&&s<33){const k=(s-7)%5.2;return v<4-Math.abs(k-1.6)*1.7?C.m[v>2?3:2]:null}if(v>1.2||v<-6.4*end||s<-1.5||s>L+1)return null;if(v>-.6&&s>33&&s<L-1)return C.m[s%4<1?0:3];return v>-1?C.g[3]:v>-3.2?C.g[2]:v>-4.4?C.g[1]:C.b[s%9<1?0:1]},1);
    // the top jaw: the arm, the steel rail under it, and the teeth
    const hgt=s=>s<9?12.5:s<21?12.5-(s-9)*.36:s<34?8.2-(s-21)*.03:s<39?7.8+(s-34)*.42:s<=L?10-((s-39)/4.4)**2*7:0,cs=Math.cos(rd(open)),sn=Math.sin(rd(open));
    slab(S,hin,open,-7,L+1,-6,14,(s,v)=>{if(v<0&&v>=-2.6&&s>1&&s<L-2)return C.m[v>-1?1:s>L-6?3:2];if(v<-2.6&&s>10&&s<L-2){const k=(s-10)%5.2;return v>-6+Math.abs(k-1.6)*1.9?C.m[k<1.6?3:2]:null}
      const h=s<0?12.5*Math.sqrt(Math.max(0,1-(s/7)**2)):hgt(s);if(v<0||v>h||s>L)return null;const q=v/h*2-1,l=q*(sn*-.6+cs*.7)+.3*Math.sqrt(Math.max(0,1-q*q))+(s>L-5?.12*cs:0);let t=t4(l);if(s>23&&s<35&&v>1.6&&v<3.4)return s>24&&s<34?C.b[2]:C.g[0];if(v<1)t=Math.min(t,1);return C.g[t]},1);
    const at=(s,v)=>[hin[0]-s*cs+v*sn,hin[1]-s*sn-v*cs],N=at(38.5,9.8),N2=at(40.5,8.2);S.blob([[N[0],N[1],2.6,2,C.g]],0);S.part([[N2[0],N2[1],C.ink],[N2[0]-1,N2[1],C.ink]]);
    // the eyes sit on top, so that it can lie in wait
    const E2=at(17,11.5),E1=at(9.5,13);S.blob([[E2[0],E2[1],4.4,4.4,C.g]],1);S.part([[-2,-1],[-1,-1],[-2,0],[-1,0],[0,0],[-1,1],[0,1]].map(([a,b])=>[E2[0]+a-1,E2[1]+b,p.eyes==='shut'||p.eyes==='happy'?C.g[1]:a<-1?C.ink:C.eye]));S.blob([[E1[0],E1[1],5.6,5.4,C.g]],1);S.map(EYES[p.eyes]||EYES.open,{k:C.ink,y:C.eye,w:'#ffffff'},R0(E1[0]-4),R0(E1[1]-2.4));
    // the pin that everything turns on
    S.blob([[hin[0],hin[1]-4,3.6,3.6,C.m]],1);S.part([[-1,-1],[0,0],[1,1],[1,-1],[-1,1]].map(([a,b])=>[hin[0]+a,hin[1]-4+b,C.m[0]]));
    if(p.cr)S.map(CRANE[p.cf]||CRANE[0],{w:'#fff2e8',d:'#ee6058',l:'#ffffff'},R0(X+p.cx-8),R0(G+p.cy-9),1);
    let O=S;if(p.rot){O=pxSheet(W,H);put(O,S,X,G-10,X,G-10,p.rot)}
    if(p.deep)for(let y=G;y<H;y++)O.g[y].fill(null);
    return O.done()}
  const lerp=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u)),out=u=>1-(1-Math.max(0,Math.min(1,u)))**2,list=(n,f)=>Array.from({length:n},(_,k)=>[{...BASE,...f(k)},1]);
  // where it is while it staples its way along the ground: five lurches, and a stitch at the end of each. The effects use this too
  const slide=k=>{if(k<7)return 8*out(k/5);const j=Math.min(14,k-7),n=Math.floor(j/3);return 8-13.4*(n+out((j%3+1)/3))},back=k=>-60*(1-Math.min(1,(k-29)/11)),paddle=(k,a=5)=>({lf:[-1+Math.sin(k*1.6)*a,-Math.max(0,Math.cos(k*1.6))*4],lb:[21-Math.sin(k*1.6)*a,-Math.max(0,-Math.cos(k*1.6))*4],ff:[4-Math.sin(k*1.6)*a,-Math.max(0,-Math.cos(k*1.6))*4],fb:[26+Math.sin(k*1.6)*a,-Math.max(0,Math.cos(k*1.6))*4]});
  const hop=(k,a,b,x0,x1,y=-13)=>{const u=(k-a)/(b-a);return[lerp(x0,x1,u),y-Math.sin(Math.max(0,Math.min(1,u))*3.14)*7]};
  const HURT={dx:7,open:138,rot:9,by:-3,eyes:'hurt',tail:26,tw:2,lf:[-6,-4]},hit=n=>list(n+8,k=>k<2?HURT:k<2+n?{dx:n>9?5:9,open:128+Math.sin(k*1.9)*12*(n>9?Math.max(.35,1-k/18):1),rot:wob(k,2),eyes:n>9&&k>9?'wide':'hurt',tail:14,tw:k*.8}:k<5+n?{dx:3,open:0,rot:-3,eyes:'wide',tail:24}:{dx:1,open:5,eyes:'back',tail:6});
  const LEN=80;
  const crane=k=>k>=17&&k<25?{cr:1,cx:-36,cy:-13,cf:k%4<2?0:2}:k>=25&&k<28?{cr:1,cf:1,cx:hop(k,24,28,-36,-27)[0],cy:hop(k,24,28,-36,-27)[1]}:k>=28&&k<35?{cr:1,cx:-27,cy:-13,cf:k%4<2?2:0}:k>=35&&k<38?{cr:1,cf:1,cx:hop(k,34,38,-27,-19)[0],cy:hop(k,34,38,-27,-19)[1]}:k>=38&&k<44?{cr:1,cx:-19,cy:-13,cf:k%4<2?0:2}:{};
  const flight=k=>k<4||k>66?null:k<17?[lerp(-104,-36,(k-3)/14),lerp(-84,-13,out((k-3)/14))+Math.sin(k*.9)*2]:k<44?null:k<50?[-19-(k-43)*6,-13-(k-43)*1.8]:[-55-(k-49)*2.2,-24-(k-49)*4.6+Math.sin(k*.9)*2];
  const esc=k=>k<6?8:k<21?8-6*Math.floor((k-6)/5)-((k-6)%5>1?6:0):-11+(k<50?0:(k-50)*5.1); // every cough throws it forwards
  const M=MONSTERS.stapler={draw,w:W,h:H,x:X,g:G,land:22,gone:70,moves:{
    // two eyes come gliding along the top of the snow. They go under. Nothing. Nothing... SNAP
    arrive:list(56,k=>k<25?{size:.01,dx:104*(1-k/25)+4,deep:15+Math.sin(k*.5),open:0,eyes:k>13&&k<17?'shut':'sly',tail:-8}:k<29?{size:.01,dx:4,deep:[17,21,27,33][k-25],open:0,eyes:'shut'}:k<35?{size:.01,dx:4,deep:40}:k<37?{dx:2,by:-15,rot:20,open:64,low:6,eyes:'mad',tongue:1,tail:20,lf:[-8,-20],lb:[21,-4],ff:[0,-18],fb:[26,-4]}:k<39?{by:-7,rot:9,open:58,low:4,eyes:'mad',tongue:1,tail:14,lf:[-4,-8],ff:[2,-7]}:k<41?{by:2,rot:-3,open:0,eyes:'mad',tail:30}:k<48?{open:0,by:k%2&&k<44?1:0,eyes:'mad',tail:12,tw:k*.6}:{open:lerp(0,7,(k-47)/5),eyes:'sly',tail:lerp(12,0,(k-47)/7)}),
    // a paper crane comes to clean its teeth. It would be wrong to close its mouth. It would be so easy, though
    idle:list(LEN,k=>({...crane(k),...(k<8?{by:k>2&&k<6?1:0,tw:k*.12}:k<17?{open:lerp(7,43,(k-7)/7),low:lerp(0,3,(k-7)/7),eyes:'up',tw:1}:k<34?{open:43+Math.sin(k*.35)*1.5,low:3,eyes:k<26?'happy':'down',tw:1+Math.sin(k*.4)*.4}:k<44?{open:45+(k-34)*.7+wob(k,1),low:3,eyes:'mad',tongue:Math.min(1,(k-33)/5),tail:(k-34)*1.6,tw:k*.5,by:k%2}:k<47?{open:52,low:4,eyes:'wide',tongue:.6,tail:18}:k<48?{open:30,low:2,eyes:'mad',tail:20}:k<49?{open:12,eyes:'mad',tail:20}:k<55?{open:0,by:k<50?2:0,eyes:'happy',tail:k<51?24:10}:k<60?{open:0,eyes:'wide',tail:4}:k<71?{open:2,eyes:k<66?'back':'up',tw:(k-60)*.12,tail:2}:{open:lerp(2,7,(k-70)/6),eyes:'sly',tw:lerp(1.2,0,(k-70)/8)})})),
    // ka-chak, ka-chak, ka-chak: it sews its way over the snow to you
    attack:list(44,k=>k<7?{dx:slide(k),open:lerp(7,20,k/4),by:Math.min(2,k*.5),eyes:'mad',tail:k*4,tw:k*.9,...(k>3?paddle(k,3):{})}:k<21?{dx:slide(k),open:[26,14,0][(k-7)%3],by:(k-7)%3===2?3:1,rot:(k-7)%3===2?-2:2,eyes:'mad',tail:8,tw:k*1.3,...paddle(k,6)}:k<22?{dx:-56,open:66,low:5,rot:9,by:-2,eyes:'mad',tongue:1,tail:20}:k<29?{dx:-60,open:k<24?0:k%2?2:0,by:k<24?3:1,rot:k<24?-3:0,eyes:k<25?'mad':'happy',tail:k<24?30:10,tw:k*.7}:k<40?{dx:back(k),open:6,eyes:'happy',tw:k*.8,...paddle(-k,6),by:k%3?0:-1}:{open:7,eyes:'sly'}),
    hurt:hit(4),stun:hit(18),
    // jammed. It coughs up everything it has, and the jaws stay open. There is somebody who thinks that is a very nice place to sit
    escape:list(78,k=>{const dx=esc(k);if(k<3)return HURT;if(k<6)return{dx,open:0,rot:-3,eyes:'wide',tail:24};
      if(k<21){const c=(k-6)%5;return c<2?{dx:dx+2,open:0,by:1,rot:5,eyes:'shut',tail:4}:{dx,open:c===2?30:14,by:-1,rot:-4,eyes:'hurt',tail:16,tongue:c===2?.7:0}}
      if(k<23)return{dx,open:52,low:5,eyes:'wide',rot:3,tail:24};if(k<33)return{dx,open:46+wob(k,3),low:5-wob(k,1),eyes:k<28?'mad':'shut',by:k%2,rot:wob(k>>1,1),tail:8,tw:k};if(k<37)return{dx,open:46,low:4,eyes:'back',tail:-6,by:1};
      const inn={dx,open:46,low:4,flip:1};if(k<50)return{...inn,by:k<39?-2:0,...(k>47?{cr:1,cx:-27,cy:-13}:{}),eyes:k<44?'up':k>=48?'happy':'down'};
      const t=k-50;return{...inn,cr:1,cx:-27,cy:-13+wob(t>>1,.6),cf:t%8<2?1:0,eyes:'happy',rot:Math.sin(t*.8)*4,by:Math.sin(t*1.6)>0?-1:0,tw:t*.8,...paddle(-t,5)}})},
    under(p,q,mx,G){if(q.deep>20)return;const f=q.flip?-1:1,a=q.deep?-30:-41,b=q.deep?24:31;if(!q.deep)for(let i=a;i<=b;i++)for(let j=0;j<3;j++)if(((i-(a+b)/2)/((b-a)/2))**2+((j-1)/1.6)**2<1)p(mx+i*f,G+j,'#9db4dc')},
    fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,glint,FX_C,fxRand}=T,S=FX_C.snow,GOLD=FX_C.gold,MET=['#4a5478','#97a5c8','#dbe5f6','#ffffff'];
      const pic=(r,K,X,Y)=>r.forEach((q,j)=>[...q].forEach((c,i)=>c!=='.'&&p(X-(q.length>>1)+i,Y-(r.length>>1)+j,K[c])));
      const fly=(X,Y,f,m=1)=>{const r=CRANE[f],K={w:'#fff2e8',d:'#ee6058',l:'#ffffff'};X=R0(X)-8*m;Y=R0(Y)-9;for(const o of[1,0])r.forEach((q,j)=>[...q].forEach((c,i)=>{if(c==='.')return;if(o)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p(X+i*m+a,Y+j+b,'#5a1c34');else p(X+i*m,Y+j,K[c])}))};
      const BENT=[['kkkkkkk','kwwwwwk','kwkkkwk','kwk.kwk','kwk.kkk','kkk....'],['..kkk..','.kwwwk.','.kwkkwk','kwk.kwk','kwk..k.','.k.....'],['kkk....','kwwkk..','.kkwwk.','.kwkkwk','kwk.kwk','.k...k.']],mk={k:'#3a4468',w:'#e8f0ff'};
      const clack=(at,X,Y,n=5)=>{const t=k-at;if(t>=0&&t<4)for(let i=0;i<n;i++){const a=Math.PI*(.75+i*.5/(n-1)*1),r=5+t*4;for(let d=0;d<5-t;d++)p(X+Math.cos(a)*(r+d),Y+Math.sin(a)*(r+d),d<2?'#ffffff':'#ffe27a')}};
      const stitch=(X,at,off,big)=>{const t=k-at;if(t<0||k>off+8)return;const w=big?9:4,u=k-off,y=u>0?G-u*3.2+u*u*.45:G+1,h=big?6:2;const l=big&&t<5?wob(k,1):0; // a staple in the snow; it springs out again when it is done
        for(let i=-w-1;i<=w+1;i++)for(let j=-h-1;j<=(u>0?4:1);j++){const a=Math.abs(i),leg=a>=w-1&&a<=w&&j>=-h,bar=a<=w&&j>=-h&&j<-h+2,ed=(a<=w+1&&j>=-h-1&&j<=-h+2)||(a>=w-2&&j<=1);if(leg||bar)p(X+i+l,y+j,bar&&j===-h?'#ffffff':i<0?'#dbe5f6':'#97a5c8');else if(ed)p(X+i+l,y+j,'#3a4468')}};
      if(mv==='arrive'){if(k<30)for(let i=0;i<54;i++){const X=x+104*(1-Math.min(k,25)/25)+4-46+i*1.9,s=i*.17;if(X<200&&k>i*.3-2&&(k<26||i%3>k-27)){p(X,G+1+s,i%5<3?'#ffffff':'#a9bfe0');p(X,G+2+s,'#a9bfe0');if(i>24)p(X+2,G-1,i%4<2?'#c4d6ee':'#ffffff')}} // a wake in the snow
        for(let i=0;i<6;i++)puff(p,k-i*4,x+104*(1-i*4/25)-42,G+2,3,S,i);if(k>=29&&k<35)for(let i=0;i<12;i++)if((i+k)%3===0)p(x-34+i*5,G-(k-29)*.6-fxRand(i,k)*2,'#ffffff');if(k>26&&k<30)for(let i=0;i<3;i++){const r=2+(k-26)*2;p(x-20+i*14-r,G+1,'#a9bfe0');p(x-20+i*14+r,G+1,'#a9bfe0')}
        const e=k-35;for(let i=0;i<7;i++)puff(p,e-(i%3),x-42+i*13,G-2-(i%2)*4,10-(i%3)*2,S,i);bits(p,e,x-20,G-4,34,S,{sp:4.4,up:3.6,seed:5,life:15});bits(p,e,x+16,G-4,16,S,{sp:3.4,up:3,seed:9,life:14});
        star(p,k-39,x-44,G-10,12,GOLD);clack(39,x-44,G-12,7);puff(p,k-39,x-34,G,7);puff(p,k-39,x+4,G,8,S,2)}
      if(mv==='idle'){const t=k%LEN,s=k;k=t;const c=flight(t);if(c)fly(x+c[0],G+c[1],(t>>1)%2);for(const a of[20,24,30,34,40])glint(p,t-a,x-(a<26?28:a<36?19:11),G-11,2,MET);if(t>=36&&t<48){const d=t-36;p(x-24,G-6+d,'#8fd0ff');p(x-24,G-7+d,'#dff3ff')}
        star(p,t-49,x-44,G-10,11,GOLD);clack(49,x-44,G-12,7);puff(p,t-49,x-38,G,5);const u=t-49;if(u>=0&&u<24&&(u<18||u%2)){const v=Math.min(u,9);pic(BENT[1+(v>>2)%2],mk,x-48-v*1.2,Math.min(G-1,G-12-v*2.6+v*v*.42))}k=s}
      if(mv==='attack'){for(let n=0;n<5;n++){const at=9+n*3,X=146+8-13.4*(n+1)-41;stitch(X,at,36+n,0);clack(at,X-2,G-8,4);puff(p,k-at,X+16,G+1,5,S,n);bits(p,k-at,X+30,G,5,S,{sp:2.2,up:1.6,seed:n})}
        star(p,k-22,hx+42,G-14,15,GOLD);star(p,k-26,hx+40,G-16,9,GOLD);clack(22,hx+38,G-16,8);bits(p,k-22,hx+42,G-6,20,S,{sp:3.6,up:2.6,seed:8});puff(p,k-22,hx+48,G,9);puff(p,k-22,hx+30,G,6,S,3);stitch(hx+30,23,37,1);glint(p,k-27,hx+38,G-6,5,MET);
        for(let i=0;i<4;i++)puff(p,k-30-i*3,x-60+i*16-34,G+1,5,S,i+6)}
      const cough=(at,n,dx=0)=>{const t=k-at;if(t<0||t>22||t>17&&t%2)return;const v=Math.min(t,13);for(let i=0;i<n;i++)pic(BENT[(i+at+(t<13?v>>1:0))%3],mk,x+dx-38-v*(1.4+i*1.1),Math.min(G-1-i%2,G-14-v*(2.4+i*.7)+v*v*.36))};
      if(mv==='hurt'||mv==='stun'||mv==='escape'){star(p,k-1,x-20,G-24,10,GOLD);cough(1,2)}
      if(mv==='escape'){clack(3,x-36,G-12,7);puff(p,k-3,x-30,G,5);for(const[a,n]of[[8,2],[13,1],[18,3]]){cough(a,n,esc(a));puff(p,k-a,x+esc(a)-46,G-13,4,['#8fa9d6','#c4d8f3','#eaf4ff','#ffffff'],a)}
        const j=k-21;if(j>=0&&j<5)for(let i=0;i<6;i++){const a=-2.6+i*.42,r=10+j*3;for(let d=0;d<3;d++)p(x-15+Math.cos(a)*(r+d),G-18+Math.sin(a)*(r+d),'#ffffff')}
        for(let i=0;i<3;i++){const t=(k-23-i*3);if(t>=0&&t<9&&k<34){const X=x-34+i*14,Y=G-46-t*1.2;pic(['.k.','kbk','kbk','.k.'],{k:'#2a5a9c',b:'#a8e0ff'},X+(i-1)*t*.8,Y)}}
        puff(p,k-37,x+12,G,7);puff(p,k-37,x-32,G,7,S,3);for(let i=0;i<5;i++)puff(p,k-51-i*4,x-34+i*20,G+1,5,S,i);if(k>37&&k<48){const u=(k-37)/10;fly(x+lerp(78,17,u),G+lerp(-88,-13,out(u))+Math.sin(k*.9)*2,(k>>1)%2,-1)}
        for(let i=0;i<4;i++){const t=k-49-i*6;if(t>=0&&t<14&&(t<11||t%2))pic(['.kkkk','.kyyk','.kkky','kkk.k','kyk..','kkk..'].map(r=>r),{k:'#7a4a10',y:'#ffd23c'},x+18+(k-t-50>0?(k-t-50)*5.1:0)+t*.6,G-30-t*1.6+Math.sin(t*.6)*1.5)}}
    }};
  if(typeof module!=='undefined')module.exports={};
}
