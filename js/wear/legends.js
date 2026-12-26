'use strict';
// The great prizes of the class boss raid: back pieces that move by themselves, with a special animation of their own.
// On the student's big picture (heroCanvas, 'big-hero') a piece is drawn live, about 30 times a second, on a stage much bigger than the character's
// picture: LegendArt.live. Everywhere else (fights, the square, heads, the shop's pictures) it is an ordinary back piece, smaller, so that
// nothing is cut off: WARDROBE.backs, at the end of legend-fox.js and legend-cranes.js.
// A piece is {secs, back(S), front(S)}; S is the stage: its tools, S.t (seconds), S.T (seconds into the special animation, or -1) and the pose S.P.
// The mythic pieces (js/wear/myth.js) are drawn live, too, and not only on the back: part says where one belongs (back, outfit, weapon or pet).
// A weapon has draw(S,H), with H the hand that holds it, and may have front(S,H); a pet has draw(S,x,y,move,k).
const LEGENDS={}; // key: {part, secs: how long the special animation is, make(snug): a new piece, snug for the small version}
const LegendArt=(()=>{
  const PI=Math.PI,rad=PI/180,W=150,H=104,OX=61,OY=55; // OX, OY: where the character's own corner (0,0) is on the stage
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,ease=k=>{k=clamp(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-clamp(k),3),back=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
  const span=(u,a,b)=>clamp((u-a)/(b-a)); // how far u is between a and b
  const hash=(x,y=0)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  const noise=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,u=f*f*(3-2*f),v=g*g*(3-2*g);return(hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v};
  const inside=(p,x,y)=>{let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)n=!n}return n};
  // a smooth line through the given points (any number of values in each), n steps between two
  const curve=(p,n=8)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n;o.push(b.map((v,j)=>.5*(2*v+(c[j]-a[j])*t+(2*a[j]-5*v+4*c[j]-d[j])*t*t+(3*v-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(p[p.length-1].slice());return o};
  const turn=(p,o,a,z=1)=>{const c=Math.cos(a*rad)*z,s=Math.sin(a*rad)*z;return p.map(([x,y])=>[o[0]+x*c-y*s,o[1]+x*s+y*c])};
  const keep=f=>{const m=new Map();return c=>{let v=m.get(c);if(v===undefined)m.set(c,v=f(c));return v}}; // colours come back again and again
  const rgb=keep(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))),hex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
  const dark=keep(c=>hex(rgb(c).map((v,k)=>v*[.36,.3,.42][k]+[14,8,20][k])));

  const AROUND=[-1,1,W,-W];
  // the light a bright pixel throws on the air around it: [distance in the picture, how much]
  const HALO=[];for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.hypot(x,y);if(d&&d<4.4)HALO.push([y*W+x,.17*Math.pow(1-d/4.6,1.6)])}
  function stage(){
    const N=W*H,col=Array(N).fill(null),light=new Float32Array(N),soft=new Uint8Array(N),val=Array(N),mark=new Int32Array(N),rim=new Int32Array(N),aura=new Float32Array(N*4);let id=0,lit=false;
    // the biggest shape is a tail of about 60x60: for each of its pixels the nearest piece of the line
    const near=new Float32Array(N),at=new Float32Array(N),across=new Float32Array(N),shine=new Float32Array(N);
    const S={t:0,T:-1,P:null,lamps:[],flash:0,col,
      begin(t,T,P){col.fill(null);light.fill(0);soft.fill(0);S.t=t;S.T=T;S.P=P;S.bx=P.body[0];S.by=P.body[1];S.lag=clamp(P.cape||0,-4,7);S.lamps.length=0;S.flash=0;S.rich=false;return S},
      // pixels [x,y,colour,light]. sep darkens the edge of what it covers. light: this pixel also glows by that much. bare: gets no outline
      part(px,{sep=1,bare=0,under=0,shade=dark,cast=null}={}){
        id++;const own=[];for(const q of px){const X=Math.round(q[0])+OX,Y=Math.round(q[1])+OY,k=Y*W+X;if(!(X>0&&Y>0&&X<W-1&&Y<H-1&&q[2])||under&&col[k])continue;if(mark[k]!==id){mark[k]=id;own.push(k)}val[k]=q}
        if(sep){const e=[];for(const k of own)for(const d of AROUND){const n=k+d;if(mark[n]!==id&&rim[n]!==id){rim[n]=id;e.push(n)}}for(const k of e)if(col[k]&&!soft[k])col[k]=shade(col[k]);
          if(cast)for(let i=0,n=e.length;i<n;i++)for(const d of AROUND){const k=e[i]+d;if(k<0||k>=N||mark[k]===id||rim[k]===id)continue;rim[k]=id;if(col[k]&&!soft[k])col[k]=cast(col[k])}}
        for(const k of own){const q=val[k];col[k]=q[2];soft[k]=bare;light[k]=q[3]||0}},
      scan(x0,y0,x1,y1,f){const o=[];for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){const c=f(x,y);if(c)o.push(Array.isArray(c)?[x,y,c[0],c[1]]:[x,y,c])}return o},
      lamp(x,y,r,c,a){S.lamps.push([x+OX,y+OY,r,rgb(c),a])}, // soft light in the air
      // a soft tube along a line of points [x,y,half width]: f(s along 0-1, v across -1 to 1, l light -1 to 1, x, y, distance from the middle 0-1) gives the colour
      tube(p,f,o){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y,r]of p){x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);y0=Math.min(y0,y-r);y1=Math.max(y1,y+r)}
        x0=Math.max(1-OX,Math.floor(x0-1));y0=Math.max(1-OY,Math.floor(y0-1));x1=Math.min(W-2-OX,Math.ceil(x1+1));y1=Math.min(H-2-OY,Math.ceil(y1+1));const w=x1-x0+1,h=y1-y0+1,n=p.length-1;if(w<1||h<1)return;near.fill(1.0001,0,w*h);
        for(let i=0;i<n;i++){const[a,b,r]=p[i],[c,d,q]=p[i+1],dx=c-a,dy=d-b,l2=dx*dx+dy*dy||1e-6,len=Math.sqrt(l2),R=Math.max(r,q,.3)+.1;
          for(let y=Math.max(y0,Math.ceil(Math.min(b,d)-R)),Y=Math.min(y1,Math.floor(Math.max(b,d)+R));y<=Y;y++)for(let x=Math.max(x0,Math.ceil(Math.min(a,c)-R)),X=Math.min(x1,Math.floor(Math.max(a,c)+R));x<=X;x++){
            let k=((x-a)*dx+(y-b)*dy)/l2;k=k<0?0:k>1?1:k;const ex=x-a-dx*k,ey=y-b-dy*k,r_=Math.max(.3,r+(q-r)*k),D=Math.sqrt(ex*ex+ey*ey)/r_,j=(y-y0)*w+x-x0;if(D<near[j]){near[j]=D;at[j]=(i+k)/n;across[j]=(-ex*dy+ey*dx)/len/r_;shine[j]=(-ex*.5-ey*.86)/r_}}}
        const px=[];for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j++)if(near[j]<=1){const c=f(at[j],across[j],shine[j],x+x0,y+y0,near[j]);if(c)px.push([x+x0,y+y0,c[0],c[1]])}S.part(px,o)},
      poly(p,f,o){S.part(S.scan(Math.min(...p.map(q=>q[0]))-1,Math.min(...p.map(q=>q[1]))-1,Math.max(...p.map(q=>q[0]))+1,Math.max(...p.map(q=>q[1]))+1,(x,y)=>inside(p,x+.01,y+.01)?typeof f==='function'?f(x,y):f:null),o)},
      put(m,c,x,y,o,flip){S.part(m.flatMap((w,j)=>[...w].flatMap((k,i)=>k==='.'||!c[k]?[]:[[Math.round(x)+(flip?w.length-1-i:i),Math.round(y)+j,...(Array.isArray(c[k])?c[k]:[c[k]])]])),o)},
      air(px,o){S.part(px,{sep:0,bare:1,...o})}, // light: no edge, no outline
      // everything drawn so far as pixels, for the small version: heroPixels adds its own outline
      pixels(){const o=[];for(let k=0;k<N;k++)if(col[k])o.push([k%W-OX,Math.floor(k/W)-OY,col[k]]);return o},
      // the same with its outline, in colours: for a fight
      lined(){const o=[];for(let k=W;k<N-W;k++){let c=col[k];if(!c)for(const d of[W,-1,1,-W])if(col[k+d]&&!soft[k+d]){c=dark(col[k+d]);break}if(c)o.push([k%W-OX,Math.floor(k/W)-OY,c])}return o},
      // the finished picture as colour numbers: outline, a hard shadow like the other characters', and the light in the air
      paint(px){const flash=S.flash,num=flash?c=>colourNumber(hex(rgb(c).map(v=>mix(v,255,flash)))):colourNumber,SHADE=0xbf35130c;px.fill(0);
        for(let k=W;k<N-W;k++)if(col[k])px[k]=num(col[k]);else for(const d of[W,-1,1,-W])if(col[k+d]&&!soft[k+d]){px[k]=num(dark(col[k+d]));break}
        for(let k=N-W-2;k>W;k--)if(!px[k+W+1]&&px[k]>>>24===255&&!(col[k]&&soft[k]))px[k+W+1]=SHADE;
        if(lit)aura.fill(0);lit=false;const add=(k,c,a)=>{const j=k*4;aura[j]+=c[0]*a;aura[j+1]+=c[1]*a;aura[j+2]+=c[2]*a;aura[j+3]+=a;lit=true};
        for(let k=W*5;k<N-W*5;k++)if(light[k]>.25){const c=rgb(col[k]),x=k%W;if(x<5||x>W-6)continue;for(const[d,a]of HALO)if(!col[k+d])add(k+d,c,a*light[k])}
        if(S.rich){near.fill(0);const on=[];for(let k=W*5;k<N-W*5;k++)if(light[k]>.45){const x=k%W;if(x<5||x>W-6)continue;const l=light[k]*1.15;for(const[d,a]of HALO){const n=k+d;if(!col[n]||light[n]>.2||soft[n])continue;if(!near[n]){on.push(n);across[n]=0}near[n]+=a*l;if(a*l>across[n]){across[n]=a*l;at[n]=k}}}
          for(const n of on){const s=near[n],a=s>.62?.4:s>.34?.26:s>.16?.13:0;if(!a)continue;const c=rgb(col[at[n]]),v=px[n],lum=Math.min(1,.1+((v&255)+(v>>>8&255)+(v>>>16&255))/330),m=i=>{const o=v>>>i*8&255;return Math.round(o+(255-o)*c[i]/255*a*lum)};px[n]=(255<<24|m(2)<<16|m(1)<<8|m(0))>>>0}}
        for(const[x,y,r,c,a]of S.lamps)for(let Y=Math.max(0,Math.ceil(y-r));Y<Math.min(H,y+r);Y++)for(let X=Math.max(0,Math.ceil(x-r));X<Math.min(W,x+r);X++){const k=Y*W+X;if(col[k])continue;const d=Math.hypot(X-x,Y-y)/r,e=Math.min(1,X/10,(W-1-X)/10,Y/10,(H-1-Y)/10);if(d<1)add(k,c,(1-d)*(1-d)*a*e)}
        if(lit)for(let k=0;k<N;k++){const j=k*4,s=aura[j+3];if(s<.02)continue;const v=px[k],b=v>>>24;if(b===255)continue;const a=Math.min(.8,s),z=b/255*(1-a),o=a+z,m=i=>Math.round((aura[j+i]/s*a+(v>>>i*8&255)*z)/o);px[k]=(Math.round(o*255)<<24|m(2)<<16|m(1)<<8|m(0))>>>0}},
    };return S}

  // ---- a piece on a student's big picture. The canvas keeps its place and size on the page and is only shown bigger (scale), so nothing around it moves.
  // The picture must fill its box exactly (objectFit, maxWidth): a screen's own rule for these (.creator .big-hero) would squash the character
  const BOX=[-5,-16,54,58]; // the part of the stage that is the character's ordinary picture (HERO_CROP.full)
  let S=null,image=null,pix=null; // one stage for all: each picture is finished before the next begins
  const PARTS=['back','outfit','weapon','pet'],partOf=k=>LEGENDS[k].part||'back',worn=look=>PARTS.filter(p=>Object.hasOwn(LEGENDS,look[p])&&partOf(look[p])===p);
  // the character without what is drawn live: under is all of it, over what lies in front of a live weapon (the near arm; nearly everything while the blade is behind)
  function person(look,pose,live){const cut=live.includes('weapon')?{}:null,l=live.includes('back')?{...look,back:'none'}:look,q=heroPixels(l,cut||live.includes('outfit')?{...pose,live:1,cut}:pose),under=[],over=[];
    q.forEach((r,y)=>r.forEach((c,x)=>{if(!c)return;const p=[x-HERO_X,y-HERO_Y,c];under.push(p);if(cut&&cut.all&&cut.all[y][x]&&cut.all[y][x]!==cut.under[y][x])over.push(p)}));return{under,over}}
  const holds=P=>{const a=P.blade*rad;return{hand:[P.hand[0]+P.body[0],P.hand[1]+P.body[1]],ux:Math.cos(a),uy:Math.sin(a),a:P.blade,P}};
  // mythic pieces only: the light behind a character runs along its upper left edge, in the colour of the strongest lamp so far
  const shadow=keep(c=>hex(rgb(c).map((v,i)=>v*[.6,.56,.68][i]))),tints={};
  const rimmed=(S,px)=>{let best=null;for(const l of S.lamps)if(!best||l[4]*l[2]>best[4]*best[2])best=l;if(!best)return px;
    const has=new Set(px.map(q=>q[1]*512+q[0])),key=best[3].join(),tint=tints[key]||(tints[key]=keep(c=>{const a=rgb(c);return hex(a.map((v,i)=>v+(Math.max(v,best[3][i])-v)*.62))}));
    return px.map(q=>has.has(q[1]*512+q[0]-1)&&has.has((q[1]-1)*512+q[0])?q:[q[0],q[1],tint(q[2]),q[3]])};
  // one picture of a character with live pieces. on: {part:{piece,T}}, body: from person()
  function show(S,on,body,P,pet){const it=(p,f,...a)=>{const q=on[p];if(q&&q.piece[f]){S.T=q.T;q.piece[f](S,...a)}},H=on.weapon&&!P.bare&&!P.item?holds(P):null;
    const rich=S.rich=Object.keys(on).some(p=>LEGENDS[on[p].key]&&LEGENDS[on[p].key].wide);
    it('back','back');it('outfit','back');S.part(rich?rimmed(S,body.under):body.under,rich?{cast:shadow}:undefined);if(H){it('weapon','draw',H);S.part(body.over)}it('outfit','front');it('back','front');if(H)it('weapon','front',H);if(on.pet&&pet)it('pet','draw',pet.x,pet.y,pet.move,pet.k)}
  // draws a character with live pieces at the time t. T: how far into the special animation, for each part (or one number for all; -1: at rest).
  // px: where the finished picture goes, or null to let the pieces only live on
  function player(){const on={},bodies=new Map();let wore='';
    return{on,draw(px,look,pose,t,T,pet){const P={...HERO_REST,...pose},own=JSON.stringify(look),W0=worn(look);if(!S)S=stage();
      for(const p of PARTS){if(!W0.includes(p)){delete on[p];continue}if(!on[p]||on[p].key!==look[p])on[p]={key:look[p],piece:LEGENDS[look[p]].make(false)};const q=typeof T==='function'?T(p,on[p].key):T;on[p].T=q<LEGENDS[on[p].key].secs?q:-1}
      if(wore!==own){wore=own;bodies.clear()}let body=bodies.get(pose);if(!body){body=person(look,pose,W0);if(bodies.size>60)bodies.clear();bodies.set(pose,body)}
      S.begin(t,-1,P);show(S,on,body,P,pet&&{x:-14,y:PET_FOOT-HERO_Y,...pet});
      if(pet&&!on.pet){const q=petPixels(look.pet,pet.move,pet.k),top=PET_FOOT-(PET_H-1)-HERO_Y,o=[];q.forEach((r,y)=>r.forEach((c,x)=>{if(c)o.push([BOX[0]-PET_PAD+x,top+y,c])}));S.part(o)}
      if(px)S.paint(px)}}}
  function live(){
    const me=player(),began={};let shape='',due=null;const now=()=>performance.now()/1000,time=(p,key,t=now())=>t-(began[p+key]||-1e9);
    return{key:'live',busy:()=>PARTS.some(p=>me.on[p]&&time(p,me.on[p].key)<LEGENDS[me.on[p].key].secs),
      special(only){due=only||PARTS}, // from the next picture on
      draw(canvas,look,pose,pet){const t=now(),pad=pet?PET_PAD:0,w=BOX[2]+pad,h=BOX[3],g=canvas.getContext('2d');
        if(due)for(const p of worn(look))if(due.includes(p))began[p+look[p]]=t;due=null;
        if(!image){image=new ImageData(W,H);pix=new Uint32Array(image.data.buffer)}
        if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
        if(shape!==pad+'!'){shape=pad+'!';const s=canvas.style;s.aspectRatio=w+'/'+h;s.scale=W/w+' '+H/h;s.transformOrigin=100*(OX+BOX[0]-pad)/(W-w)+'% '+100*(OY+BOX[1])/(H-h)+'%';s.filter='none';s.objectFit='fill';s.maxWidth='none'}
        me.draw(pix,look,pose,t,(p,key)=>time(p,key,t),pet);g.putImageData(image,0,0)},
      // back to an ordinary picture
      free(canvas){for(const k of['aspectRatio','scale','transformOrigin','filter','objectFit','maxWidth'])canvas.style[k]=''}}}

  // ---- in a fight: mythic pieces in their full size, reaching out of the character's ordinary picture. Gives pixels [x,y,colour] counted from the character's
  // corner, or null for a look without any. Pieces keep moving from picture to picture; a slow device draws every second or third one only
  let arena=null;const cast_={},kept_={key:'',at:-1,px:null,cost:0,skip:0};
  const wide=look=>worn(look).some(p=>LEGENDS[look[p]].wide);
  function scene(look,pose,tick,pet,slash){
    const key=JSON.stringify(look)+(pose.blade||'')+(pose.body||'')+(pose.hand||'')+(pet?pet.move:'');if(kept_.key===key&&kept_.skip>0&&tick>=kept_.at&&tick-kept_.at<4){kept_.skip--;return kept_.px}
    const from=typeof performance!=='undefined'?performance.now():0,P={...HERO_REST,...pose},W0=worn(look),on={};arena=arena||stage();
    for(const p of W0){const k=look[p];if(!cast_[p]||cast_[p].key!==k)cast_[p]={key:k,piece:LEGENDS[k].make(!LEGENDS[k].wide)};on[p]={piece:cast_[p].piece,T:-1}}
    const body=person(look,{...pose,slash:null},W0);arena.begin(tick/20,-1,P);show(arena,on,body,P,pet);
    if(P.slash)sweep(arena,P,(HERO_ARMS[look.weapon]||{}).sweep,!!on.weapon);
    const px=arena.lined(),ms=(typeof performance!=='undefined'?performance.now():0)-from;kept_.cost+=(ms-kept_.cost)*.2;kept_.skip=kept_.cost>26?2:kept_.cost>13?1:0;kept_.key=key;kept_.at=tick;kept_.px=px;return px}
  // the sweep of the blade: as in heroPixels, and far bigger for a mythic weapon. Only where nothing else is
  function sweep(S,P,colours,big){const{from,to,r,w}=P.slash,z=big?1.55:1,R=r*z,cx=16+P.body[0],cy=22+P.body[1],c=colours||['#ffffff','#fff0a8','#ffc861'];
    S.part(S.scan(cx-R-1,cy-R-1,cx+R+1,cy+R+1,(x,y)=>{const d=Math.hypot(x-cx,y-cy),t=(Math.atan2(y-cy,x-cx)/rad-from)/(to-from);if(t<0||t>1)return null;const k=R-d,th=w*z*Math.sin(PI*Math.pow(t,1.6));if(th<=1.4||k<0||k>=th)return null;return typeof c==='function'?c(k/th,t,x+HERO_X,y+HERO_Y):c[k<th*.3?0:k<th*.65?1:2]}),{sep:0,bare:1,under:1})}
  // ---- the small version, inside the character's picture. With P.clock (seconds: a fight) it moves by itself; else each pose has its own moment
  let small=null;const snugs={};
  function small_(key,K,f){const P=K.P,on=P.clock!=null,t=on?P.clock:7+Math.abs(Math.round((P.cape||0)*3+K.by*2+K.bx+P.near[0]+P.far[1]*2+P.hand[1]))%16*.25,q=snugs[key]||(snugs[key]={});
    small=small||stage();const piece=on?q.live||(q.live=LEGENDS[key].make(true)):q.still||(q.still=LEGENDS[key].make(true));small.begin(t,-1,P);small.posed=!on;f(piece,small);K.part(small.pixels(),1)}
  const snug=(key,K)=>small_(key,K,(q,S)=>{q.back(S);if(q.front)q.front(S)}),snugArm=(key,K)=>small_(key,K,(q,S)=>q.draw(S,holds(S.P)));
  return{PI,rad,clamp,mix,ease,out,back,span,hash,noise,rgb,hex,dark,inside,curve,turn,stage,player,live,worn,wide,scene,snug,snugArm,W,H,OX,OY};
})();
if(typeof module!=='undefined')Object.assign(globalThis,{LEGENDS,LegendArt});
