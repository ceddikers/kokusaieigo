'use strict';
// The mythic pieces (12/26): the dearest things in the shop. Weapons, back pieces, armour and pets are drawn live, far bigger than the character's ordinary
// picture, about 30 times a second, and each has a special animation of its own (js/wear/legends.js shows them). One set in each file js/wear/myth-KEY.js,
// its pet in js/pets/myth-KEY.js. This file has the tools they share, and says how a piece is added.
// Every piece is one drawing in two sizes: full on the big picture and in fights, and small (snug) inside the character's own picture for lists and the square.
const Myth=(()=>{
  const{PI,rad,clamp,mix,ease,out,back,span,hash,noise,curve,turn,inside,dark}=LegendArt,W0=WARDROBE;
  const{sin,cos,abs,hypot:hyp,floor,round,max,min,atan2,sqrt,pow}=Math;
  const cyc=(n,m)=>(n%m+m)%m,sway=(t,s,a=1,o=0)=>sin(t*2*PI/s+o)*a; // sway: once every s seconds
  const tone=l=>l>.42?3:l>-.12?2:l>-.6?1:0;
  // a colour from a ramp for a brightness k from 0 to 1; the dots of (x,y) mix two neighbours, so a glow has no hard steps
  const heat=(r,k,x=0,y=0)=>{const q=k*(r.length-1)+((x+y)&1?.18:-.18);return r[clamp(round(q),0,r.length-1)]};
  const D4=[[0,-1],[-1,0],[1,0],[0,1]];

  // ---- light
  const glint=(S,x,y,c,big=0,o)=>{x=round(x);y=round(y);const l=[[x,y,'#ffffff',1]];for(const[a,b]of D4){l.push([x+a,y+b,c,.8]);if(big)l.push([x+a*2,y+b*2,c,.5]);if(big>1)l.push([x+a*3,y+b*3,c,.3])}S.part(l,{sep:0,bare:1,...o})};
  const dots=(S,l,o)=>S.part(l,{sep:0,bare:1,...o});
  // n small lights that live and die: f(i,q) with q from 0 to 1 gives [x,y,colour,light] or nothing
  const motes=(S,n,secs,f,o)=>{const l=[];for(let i=0;i<n;i++){const s=secs*(.75+.5*hash(i,31)),a=S.t/s+hash(i,17),q=f(i,a%1,floor(a));if(q)for(const p of Array.isArray(q[0])?q:[q])l.push(p)}dots(S,l,o)};
  // a ring of light that runs outwards: r its size, w how thick, k 0 (fresh) to 1 (gone)
  // shape(ramp,f): a ring in these colours is no circle. f(a,k) gives how far it reaches at the angle a, up to 1
  const SHAPES=new Map(),shape=(c,f)=>SHAPES.set(c,f),teeth=(a,n,o=0)=>abs(cyc(a*n/(2*PI)+o,1)-.5)*2;
  const shock=(S,cx,cy,r,w,k,c,flat=1,o)=>{if(k>=1||r<1)return;const f=SHAPES.get(c);S.part(S.scan(cx-r-1,cy-r*flat-1,cx+r+1,cy+r*flat+1,(x,y)=>{const d=hyp(x-cx,(y-cy)/flat),e=((f?r*f(atan2((y-cy)/flat,x-cx),k):r)-d)/(w*(1-k*.6));if(e<0||e>1)return null;if(k>.35&&noise(atan2(y-cy,x-cx)*4+9,r*.13)<(k-.35)*1.5)return null;return[c[e<.3?c.length-1:e<.65?c.length-2:c.length-3],1-k*.6]}),{sep:0,bare:1,...o})};
  // lightning from a to b
  const bolt=(S,a,b,seed,c,wild=4,o)=>{const n=max(2,round(hyp(b[0]-a[0],b[1]-a[1])/5)),p=[a];for(let i=1;i<n;i++){const q=i/n,w=wild*(1-abs(q-.5));p.push([mix(a[0],b[0],q)+(hash(seed,i)-.5)*2*w,mix(a[1],b[1],q)+(hash(seed+7,i)-.5)*2*w])}p.push(b);const l=[],m=[];
    for(let i=0;i<n;i++){const[x,y]=p[i],[u,v]=p[i+1],k=max(1,round(max(abs(u-x),abs(v-y))));for(let j=0;j<=k;j++){const X=round(mix(x,u,j/k)),Y=round(mix(y,v,j/k));l.push([X,Y,'#ffffff',1]);m.push([X+1,Y,c,.7],[X,Y+1,c,.7])}}dots(S,[...m,...l],o)};
  // rays from a point: n of them, from r0 to r1
  const rays=(S,x,y,n,r0,r1,turn_,c,o)=>{const l=[];for(let i=0;i<n;i++){const a=turn_+i*2*PI/n,e=r1*(i%2?.7:1);for(let r=r0;r<e;r++)l.push([x+cos(a)*r,y+sin(a)*r,r<mix(r0,e,.5)?'#ffffff':c,.9])}dots(S,l,o)};

  // ---- solid shapes, lit from the upper left. r: a ramp of 4 or more, dark to light
  const ball=(S,cx,cy,rx,ry,r,f,o)=>S.part(S.scan(cx-rx,cy-ry,cx+rx,cy+ry,(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;if(d>1)return null;const l=-.5*u-.75*v+.42*sqrt(1-d)-.12,c=f&&f(x,y,l,u,v);return c===0?null:c||r[tone(l)]}),o);
  const skin=(r,g=0,f)=>(s,v,l,x,y,d)=>{const c=f&&f(s,v,l,x,y,d);return c===0?null:c?(Array.isArray(c)?c:[c,g]):[r[tone(l+.12)],g]};
  const tube=(S,p,r,f,o,n=5)=>S.tube(p.length>2?curve(p,n):p,skin(r,0,f),o);
  // one feather from o at angle a: a light and a dark half, a shaft, and a tip of its own colour. bend: how far the point swings (degrees)
  const feather=(S,o,a,len,w,r,{tip=null,bend=0,glow=0,cut=0,seed=0}={},opt)=>{if(len<2)return;const c=cos(a*rad),s=sin(a*rad),B=bend*rad,n=len+w+2,side=c<0?-1:1;
    S.part(S.scan(o[0]+min(0,c*n)-w-abs(B)*len*.6,o[1]+min(0,s*n)-w-abs(B)*len*.6,o[0]+max(0,c*n)+w+abs(B)*len*.6,o[1]+max(0,s*n)+w+abs(B)*len*.6,(x,y)=>{const dx=x-o[0],dy=y-o[1],t=dx*c+dy*s,k=t/len;if(k<0||k>1)return null;
      const v=-dx*s+dy*c-B*len*.5*k*k,h=w/2*(k<.62?.5+k*.8:sqrt(max(0,1-pow((k-.62)/.38,2)))),q=v*side;if(abs(v)>h)return null;if(cut&&abs(v)>h*.45&&cyc(t*.9+abs(v)*.8+seed*3,7)<cut)return null;
      if(tip&&k>.74+abs(q/h)*.08)return[tip[q<0?1:0],glow];if(abs(v)<.42&&k<.85&&w>3.4)return[r[3],0];return[q<-h*.3?r[3]:q<h*.35?r[2]:r[1],0]}),opt)};
  // a body of one piece: balls ['b',x,y,rx,ry] and tubes ['t',[[x,y,r],...]] that melt into each other, lit as one. at: [x,y,size] of its own corner.
  // f(e) gives the colour: e.l light, e.i which shape, e.u e.v the place on the body, e.top e.left e.right e.bot whether the edge is there
  const form=(S,shapes,f,o,[X0,Y0,z]=[0,0,1])=>{const m=new Map(),put_=(x,y,h,l,i)=>{const k=(x+400)*1000+y+400,q=m.get(k);if(!q||h>q.h)m.set(k,{x,y,h,l,i})};
    shapes.forEach((s,i)=>{if(!s)return;if(s[0]==='b'){const cx=X0+s[1]*z,cy=Y0+s[2]*z,rx=s[3]*z,ry=(s[4]||s[3])*z;for(let y=floor(cy-ry);y<=cy+ry+1;y++)for(let x=floor(cx-rx);x<=cx+rx+1;x++){const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;if(d<=1)put_(x,y,sqrt(1-d)*min(rx,ry)+(s[5]||0),-.5*u-.75*v+.42*sqrt(1-d)-.12,i)}}
      else{const p=s[1].map(q=>[X0+q[0]*z,Y0+q[1]*z,max(.55,q[2]*z)]);for(let j=0;j<p.length-1;j++){const[a,b,r]=p[j],[c,d,q]=p[j+1],dx=c-a,dy=d-b,l2=dx*dx+dy*dy||1e-6,g=max(r,q);
        for(let y=floor(min(b,d)-g);y<=max(b,d)+g+1;y++)for(let x=floor(min(a,c)-g);x<=max(a,c)+g+1;x++){const k=clamp(((x-a)*dx+(y-b)*dy)/l2),ex=x-a-dx*k,ey=y-b-dy*k,w=mix(r,q,k),D=hyp(ex,ey)/w;if(D<=1)put_(x,y,sqrt(1-D*D)*w+(s[2]||0),(-ex*.5-ey*.86)/w+.3*sqrt(1-D*D)-.1,i)}}}});
    const has=(x,y)=>m.has((x+400)*1000+y+400),l=[];for(const e of m.values()){e.top=!has(e.x,e.y-1);e.left=!has(e.x-1,e.y);e.right=!has(e.x+1,e.y);e.bot=!has(e.x,e.y+1);e.u=(e.x-X0)/z;e.v=(e.y-Y0)/z;const c=f(e);if(c)l.push(Array.isArray(c)?[e.x,e.y,...c]:[e.x,e.y,c])}S.part(l,o)};
  // points of a body's own corner on the stage
  const seat=([x,y,z],p)=>p.map(([u,v,...q])=>[x+u*z,y+v*z,...q]);
  // a flame: a tongue of h high standing on (x,y), leaning with the wind. c: from the edge to the heart
  const flame=(S,x,y,h,w,c,seed=0,a=-90,o)=>{if(h<1)return;const k=S.t*9+seed*7,u0=cos(a*rad),v0=sin(a*rad),lean=(noise(k*.35,seed)-.5)*h*.55;
    S.part(S.scan(x-h-w,y-h-w,x+h+w,y+h+w,(X,Y)=>{const dx=X-x,dy=Y-y,q=(dx*u0+dy*v0)/h+.18;if(q<0||q>1)return null;const d=-dx*v0+dy*u0-lean*q*q-sin(q*6-k)*w*.18*q,r=q<.26?w*sqrt(1-pow((.26-q)/.26,2)):w*pow(1-(q-.26)/.74,1.1);if(abs(d)>r+.05)return null;const e=abs(d)/max(.7,r)*.8+q*.6;return[c[clamp(round((1.15-e)*(c.length-1)),0,c.length-1)],.9]}),{sep:0,bare:1,...o})};
  // a toothed wheel, turned by a (degrees)
  const gear=(S,cx,cy,r,n,a,c,{hole=.36,arms=4,glow=0}={},o)=>S.part(S.scan(cx-r-1,cy-r-1,cx+r+1,cy+r+1,(x,y)=>{const dx=x-cx,dy=y-cy,d=hyp(dx,dy),q=atan2(dy,dx)-a*rad,e=r-(cyc(q*n/(2*PI),1)<.5?0:max(1.1,r*.17));if(d>e)return null;const in_=r*.7;if(d<r*hole*.55)return null;if(d>r*hole&&d<in_&&cyc(q*arms/(2*PI),1)>.36)return null;const l=(-dx*.5-dy*.8)/r;return[c[d>r*.88?tone(l+.25):d>in_-.6&&d<in_+.5?tone(l-.5):tone(l)],glow]}),o);
  // cloth that hangs from two points and flies behind: f(u across, v down, s shade 0-3, x, y) gives a colour, [colour, light] or nothing.
  // len: how long, wide: how far the hem spreads to the left and to the right, wave: how much it ripples
  const cloth=(S,a,b,len,[wl,wr],f,{wave=1,lift=.5,seed=0,z=1,slow=1}={},o)=>{const m=new Map(),t=S.t*slow,lag=S.lag,N=round(len*2.1);
    for(let j=0;j<=N;j++){const v=j/N,p=pow(v,.85),L=a[0]-wl*p-lag*v*v*1.9*z-lag*v*.6*z,R=b[0]+wr*p-lag*v*1.1*z,w=max(1,R-L),n=ceil_(w*2.1);
      for(let i=0;i<=n;i++){const u=i/n,h=sin(v*5.2-t*2.9+u*4.4+seed)*v*wave*z,g=sin(v*3.4-t*1.7+u*7.5+seed*2);const x=L+w*u+h*1.6,y=mix(a[1],b[1],u)+len*v+(g*.9*wave*v-max(0,lag)*v*v*1.2*lift)*z-(wl?pow(1-u,2)*v*v*lift*2.2*z*wave:0);
        const X=round(x),Y=round(y),k=X*512+Y;if(m.has(k))continue;const F=cos(v*4.2-t*2.3+u*9.4+seed),s=clamp(round((u<.3?2.5:u<.68?1.8:1.1)+F*.95-(v>.93?.6:0)),0,3),c=f(u,v,s,X,Y);if(c)m.set(k,Array.isArray(c)?[X,Y,c[0],c[1]]:[X,Y,c])}}
    S.part([...m.values()],o)};
  const ceil_=Math.ceil;
  // a window into space: what is seen at (x,y). It does not move with the thing it is seen through
  const SPACE=['#05030d','#0b0720','#1a0f44','#33206e','#5a3aa8'];
  const space=(x,y,t,c=SPACE)=>{x=round(x);y=round(y);const h=hash(x*3+1,y*5+2);if(h>.968){const w=.5+.5*sin(t*3+h*900);return[w>.45?'#ffffff':'#a9c4ff',w*.7]}const n=noise(x*.13+t*.22,y*.13)*.62+noise(x*.31-t*.12,y*.31+9)*.38+((x+y)&1?.03:-.03);return[c[n>.7?4:n>.58?3:n>.46?2:n>.34?1:0],n>.7?.35:0]};
  // a mark on the ground round the feet of someone in mythic clothes: a circle of the size R, seen from the side. Behind everything else, and flat, so it hides nothing.
  // f(d, a, e, X, Y) gives the colour: d from the middle 0 to the edge 1, a the angle in turns 0 to 1, e(r) how many dots away the circle of the size r is
  const ground=(S,R,f,{x=14,y=39.4,flat=.25}={})=>{const T=S.T,cx=x+S.bx,r0=R*(T<0?1:1+.3*sin(PI*clamp(T/2.6)));S.part(S.scan(cx-r0,y-r0*flat-1,cx+r0,y+r0*flat+1,(X,Y)=>{const u=(X-cx)/r0,v=(Y-y)/(r0*flat),d=hyp(u,v);if(d>1)return null;const g=max(.02,hyp(u,v/flat))/(max(.02,d)*r0);return f(d,cyc(atan2(v,u)/(2*PI),1),r=>abs(d-r)/g,X,Y)}),{sep:0,bare:1,under:1})};
  // eases a value towards where it should be, so a live piece glides while the body moves in steps
  const glide=()=>{const v={};let was=null;return{step(S){v.d=was==null||S.t<was||S.t-was>.5?1e9:S.t-was;was=S.t},to(k,x,speed=12){return v['$'+k]=v['$'+k]==null||v.d>1e8?x:v['$'+k]+(x-v['$'+k])*(1-Math.exp(-speed*v.d))}}};

  // ---- the hand's own corner for a weapon: t from the hand towards the tip, d across it (d<0 is the lit side when it is held up), both in full-size dots.
  // z: how big it is drawn; len: how long it is, so that it never goes into the ground
  const hold=(S,H,z,len)=>{const[hx,hy]=H.hand,low=(37.4-hy)/(len*z);let{ux,uy}=H;if(uy>low){uy=max(-.999,low);ux=sqrt(1-uy*uy)*(ux<0?-1:1)}const at=(t,d=0)=>[hx+(t*ux-d*uy)*z,hy+(t*uy+d*ux)*z];
    return{z,ux,uy,at,px:1/z,a:atan2(uy,ux)/rad,draw(t0,t1,w,f,o){const c=[at(t0,-w),at(t0,w),at(t1,-w),at(t1,w)],X=c.map(q=>q[0]),Y=c.map(q=>q[1]);S.part(S.scan(min(...X)-1,min(...Y)-1,max(...X)+1,max(...Y)+1,(x,y)=>{const a=(x-hx)/z,b=(y-hy)/z,t=a*ux+b*uy,d=-a*uy+b*ux;return t<t0||t>t1||d<-w||d>w?null:f(t,d,x,y)}),o)}}};
  // the half width of a blade at t, from points [t,width]
  const width=p=>t=>{if(t<=p[0][0]||t>=p[p.length-1][0])return 0;let i=1;while(p[i][0]<t)i++;const[a,b]=p[i-1],[c,d]=p[i];return b+(d-b)*(t-a)/(c-a)};

  // ---- adding pieces
  const add=(part,key,o)=>LEGENDS[key]={part,wide:1,secs:o.secs||3,make:o.make};
  // o: {secs, sweep, z (full size), small, make(z,snug)}
  const weapon=(key,o)=>{add('weapon',key,{...o,make:(snug,n)=>o.make(snug?o.small||.56:(o.z||1)*(n>2?1.12:1),snug)});HERO_ARMS[key]={sweep:o.sweep,draw:K=>LegendArt.snugArm(key,{...K,bx:K.P.body[0],by:K.P.body[1]})};if(!HERO_WEAPONS.includes(key))HERO_WEAPONS.push(key)};
  const backs=(key,o)=>{add('back',key,o);W0.backs[key]=K=>LegendArt.snug(key,K)};
  // armour: the clothes are drawn with the character (top, collar, sleeve, skirt), what flies behind and in front of it is live.
  // o: {C: ramps of its own, top: {rows,c}, wear: the wardrobe's own fields, collar(K,ph), sleeve(K,elbow,hand,ph), skirt(K,ph), make(z,snug)}
  const suits={},suit=(key,o)=>{suits[key]=o;for(const k in o.C||{})WD_C['myth'+key+k]=o.C[k];const c=k=>o.C&&o.C[k]?'myth'+key+k:k,w=o.wear;W0.tops['myth'+key]=o.top.rows;
    W0.outfits[key]={mythset:key,collar:'myth-'+key,tail:'myth-'+key,wide:'myth-'+key,top:'myth'+key,topC:c(w.topC),c:o.top.c,legs:c(w.legs),upper:c(w.upper),shoe:c(w.shoe),sleeve:w.sleeve||5,...(o.skirt?{skirt:c(w.topC)}:{})};
    add('outfit',key,{...o,make:snug=>o.make(snug?o.small||.72:1,snug)})};
  const of=k=>typeof k==='string'&&k.startsWith('myth-')?k.slice(5):null,beat=P=>W0.sewing.beat(P);
  {const{collar,tail,sleeve,skirt}=W0;
    W0.collar=(K,W)=>{const k=of(W.collar);k?suits[k].collar&&suits[k].collar(K,beat(K.P)):collar(K,W)};
    W0.tail=(K,W)=>{const k=of(W.tail);if(!k)return tail(K,W);if(!K.P.live)LegendArt.snug(k,K)};
    W0.sleeve=(K,W,e,h)=>{const k=of(W.wide);k?suits[k].sleeve&&suits[k].sleeve(K,e,h,beat(K.P)):sleeve(K,W,e,h)};
    W0.skirt=(K,W)=>{W.mythset?suits[W.mythset].skirt(K,beat(K.P)):skirt(K,W)}}
  // a hat or a face in four pictures: draw(S,n) in front of the head, rear(S,n) behind it (a hat only). The corner (0,0) is the hair's own: the head's middle is about (9.5,7)
  const four=(draw,rear)=>{const pics=[],make=n=>pics[n]||(pics[n]={...W0.canvas(-12,-20,32,18,S=>draw(S,n)),...(rear?{rear:W0.canvas(-14,-20,34,24,S=>rear(S,n))}:{})});return{...make(0),pose:P=>make(W0.phase(P))}};
  const hat=(key,draw,rear,o)=>{W0.hats[key]={...o,...four(draw,rear)}},face=(key,draw,o)=>{W0.faces[key]={...o,...four(draw)}};
  // rows of pixels from a test, for the canvas of hats and faces
  const fill=(x0,y0,x1,y1,f)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return o},ln=(a,b,c)=>{const n=max(1,round(max(abs(b[0]-a[0]),abs(b[1]-a[1])))),o=[];for(let i=0;i<=n;i++)o.push([round(mix(a[0],b[0],i/n)),round(mix(a[1],b[1],i/n)),typeof c==='function'?c(i/n,i):c]);return o};
  // a pet: make(z,small) gives {draw(S,x,y,move,k)}, x its middle and y the ground. The small one fills the ordinary 28 by 24 picture
  const pet=(key,o)=>{add('pet',key,{...o,make:()=>o.make(1,false)});let st=null,tiny=null;const REST={body:[0,0],head:[0,0],cape:0,near:[0,0],far:[0,0],hand:[20,25],farHand:[21,25],blade:-45};
    PETS[key]={draw(m,k){st=st||LegendArt.stage();tiny=tiny||o.make(o.small||.62,true);st.begin(k/20,-1,REST);calm=.42;tiny.draw(st,o.x||0,38,m,k);calm=1;const g=PET_KIT.blank();for(const[x,y,c]of st.lined())PET_KIT.dot(g,x+14,y-15,c);return g}}};
  // the moves of a pet in one place: how high it is off the ground, how squashed, and whether it is happy. move and k as in js/pets.js, z its size
  let calm=1; // the small picture is low: jumps are lower there
  const bounce=(m,k)=>m==='hop'?{up:calm*7*sin(PI*k/12),sq:k<2||k>10?1:0,happy:0,run:k/12}:m==='cheer'?{up:calm*(k<3?0:k<13?10*sin(PI*(k-3)/10):k<18?4*sin(PI*(k-13)/5):0),sq:k<3?1.6:k===13||k>17?1:0,happy:k>2&&k<18?1:0,run:0}:{up:0,sq:0,happy:0,run:0};

  return{PI,rad,clamp,mix,ease,out,back_:back,span,hash,noise,curve,turn,inside,dark,sin,cos,abs,hyp,floor,round,max,min,atan2,sqrt,pow,cyc,sway,tone,heat,form,seat,D4,glint,dots,motes,shock,shape,teeth,bolt,rays,ball,skin,tube,feather,flame,gear,cloth,ground,space,SPACE,glide,hold,width,weapon,back:backs,suit,hat,face,fill,ln,pet,bounce,suits};
})();
if(typeof module!=='undefined')globalThis.Myth=Myth;
