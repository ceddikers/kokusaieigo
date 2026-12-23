'use strict';
// Moon palace (the fourth collection, 12/23), the Tale of Princess Kaguya: moonwall, moonfloor, moonphaserug, bamboothrone, bamboolamp,
// mooncarriage, moonscroll, mooncurtain, dangostand and the air. Colours as in js/wear/set-moon.js: night indigo, silver, pale gold, plum, young bamboo.
{
  const A=HOME_MORE.art,FR=HOME_MORE.frames,PACE=HOME_MORE.pace,GLOW=HOME_MORE.glow,TOY=HOME_MORE.toy,{PI,sin,cos,round:R,floor:F,abs,hypot:hyp,max,min,sqrt,pow,atan2}=Math,md=(a,b)=>(a%b+b)%b;
  const{fill,poly,dots,air,tube,twinkle}=HOME_MORE.tools,{rnd,smo,ramp,persp,row}=HOME_MORE.pat;
  const IN=['#14173f','#242a68','#3f4a9e','#8090dc'],SI=['#8088bc','#b4bee4','#e4eafb','#ffffff'],GO=['#8a662c','#c9a24e','#f2d888','#fff8d4'],PL=['#6c2456','#a83e7c','#e480b4','#ffcae2'],BA=['#1f5c48','#3c9668','#84d494','#dcfac0'],
    MO=['#a9aede','#ccd3f2','#efecec','#fff9e2','#ffffff'],LA=['#1a1838','#2e2a58','#4c4684','#8a84c4'],FUR=['#9aa2d8','#d2d8f6','#f6f8ff','#ffffff'];
  // the hare in the moon, at its mortar: (u,v) from -1 to 1 across the disc
  const HARE=[[.12,.42,.3,.34],[.16,.02,.2,.24],[.2,-.26,.2,.17],[.07,-.56,.07,.24],[.29,-.55,.075,.25],[-.08,.04,.22,.07],[-.3,.02,.045,.2],[-.32,-.14,.15,.09],[-.36,.44,.2,.12],[-.36,.62,.13,.12],[.02,.7,.24,.09]];
  const exp2=t=>Math.exp(-t*t);
  const hare=(u,v)=>HARE.some(([a,b,p,q])=>((u-a)/p)**2+((v-b)/q)**2<1);
  // a full moon as a colour for (u,v), or null outside it
  const disc=(u,v)=>{const r=hyp(u,v);if(r>1.0001)return null;const l=-u*.5-v*.62;if(hare(u,v))return l>.2?'#c3c5e8':'#b2b6e0';
    if(r>.93)return l>.1?MO[4]:MO[1];const m=smo(u*4+9,v*4+9,901);if(m>.72&&r<.88)return l>0?'#e4e2f0':'#d2d5ee';return l>.42?MO[4]:l>-.42?MO[3]:MO[2]};
  // clouds as on an old picture scroll: flat bands with round ends, joined, with a rim of gold. l: [from, to, row, half height]
  const bank=l=>(x,y)=>{let r=1e9,v=0;for(const[a,b,c,h]of l){const u=max(0,a+h-x,x-b+h),q=hyp(u,y-c)/h;if(q<r){r=q;v=(y-c)/h}}return[r,v]};
  const cloud=(f,x,y,c)=>{const[r,v]=f(x,y);if(r>1)return null;if(f(x,y-1)[0]>1||f(x-1,y)[0]>1)return GO[2];if(f(x,y+1)[0]>1||f(x+1,y)[0]>1)return GO[1];return c[v<-.34?3:v<.12?2:v<.6?1:0]};

  // ================= wall: the palace of the moon above the clouds =================
  const SKY=['#0f1238','#151a4e','#1e2768','#2b3a86','#40549f','#5f77bc','#8ba0d6'],CB=['#6474c0','#94a4e0','#c8d4fa','#f0f4ff'],CF=['#4454a4','#6678c4','#94a6e4','#c4d2fa'];
  let scene;const SW=480,SH=74;
  const paint=()=>{const g=Array.from({length:SH},()=>Array(SW).fill(null)),put=(x,y,c)=>{x=R(x);y=R(y);if(c&&g[y]&&x>=0&&x<SW)g[y][x]=c};
    // a tiled roof with lifted corners, brighter on the side of the moon; cx from the middle of the wall
    const T=[['#171c50','#2a3478','#46559f','#7f90d6'],['#121640','#212a66','#374788','#5f70b8']];
    const roof=(cx,y,w,h,far)=>{const c=T[far?1:0],to=cx<0?1:-1;for(let j=0;j<=h;j++){const t=j/h,hw=w*(.34+.66*pow(t,1.9));for(let i=-R(hw);i<=hw;i++){const e=abs(i)/hw,up=t>.45?pow(e,6)*3.4*t:0,l=i*to/w;put(cx+240+i,y+j-up,j===h?GO[l>.1?2:1]:j===h-1?c[0]:md(i,3)===0?c[l>.05?3:2]:c[l>.3?2:1])}}
      for(let i=-R(w*.34)-1;i<=w*.34+1;i++){put(cx+240+i,y-1,GO[i*to>0?2:1]);put(cx+240+i,y,c[0])}for(const s of[-1,1]){put(cx+240+s*(w*.34+1),y-2,GO[2]);put(cx+240+s*(w*.34+2),y-3,GO[3])}};
    // a floor of white walls, lacquered posts and lit paper windows, with a railing
    const story=(cx,y,w,h,far)=>{for(let j=0;j<h;j++)for(let i=-w;i<=w;i++){const m=md(i+w,8),post=m===0||i===w,rail=j>h-4;put(cx+240+i,y+j,j===0?'#1a1c4c':rail?(j===h-3?PL[2]:j===h-1?PL[1]:md(i,2)?null:PL[1])||'#2a2c66':post?(far?'#5c2a5e':PL[1]):m>1&&m<7&&j>1?(m===4||j===F(h/2)?'#d8a458':far?'#f0cc80':'#ffe9a8'):far?'#8c94c8':'#dfe4fa')}};
    // far towers, then the two halls and the pagoda
    for(const[x,y,n]of[[-52,34,2],[-206,26,3],[196,30,2],[58,38,1],[-150,40,1]])for(let k=0;k<n;k++){story(x,y+5+k*12,6+k*2,8,1);roof(x,y+k*12,11+k*3,5,1)}
    for(const[x,s]of[[-100,1],[150,-1]]){story(x,51,34,16);roof(x,38,45,13);story(x,29,17,9);roof(x,17,27,12);for(const d of[-1,1]){story(x+d*47,57,12,12);roof(x+d*47,49,17,8)}}
    for(let k=0;k<4;k++){story(92,17+k*13,7+k*2,9);roof(92,11+k*13,13+k*3,6)}for(let j=0;j<9;j++)put(332,9-j+1,GO[j%3?2:3]);
    return g};
  const back=bank([[-96,-30,60,3],[-70,-14,64,3.4],[34,84,61,3],[14,70,65,3.4],[-240,-168,58,3],[-216,-130,63,3.4],[112,190,60,3],[170,240,64,3.4]]),
    front=bank([[-132,-62,68,3.6],[-110,-40,73,3.8],[-34,36,70,3.4],[-14,58,75,3.8],[62,128,69,3.6],[84,160,74,3.8],[-240,-172,71,3.6],[-200,-140,76,3.8],[176,240,71,3.6]]),
    high=bank([[-66,-34,16,2.6],[-84,-48,20.6,2.8],[30,64,12,2.6],[44,80,16.6,2.8],[-226,-190,12,2.6],[178,214,15,2.6],[196,230,19.6,2.8]]);
  HOME_MORE.view.moonwall=1;
  HOME_MORE.fill.moonwall=(x,y)=>{const X=md(x-480+240,480)-240,r=hyp(X,y-35)/29;if(!scene)scene=paint();
    let c=y<82?cloud(front,X,y,CB):null;if(c)return c;
    if(y>=72){ // a calm sea of cloud, where the furniture stands
      const w=28,h=11,j0=Math.ceil((y-72)/h);let q=null;for(let j=j0+2;j>=j0;j--){const s=md(j,2)*14,cx=R((X-s)/w)*w+s,d=hyp(X-cx,(y-72-j*h)*1.05);if(d<15.4){q=d;break}}
      const v=min(1,(y-72)/70);return q!==null&&(q>14.2||q>9.4&&q<10.4)?(v<.4?'#4a5cac':'#42539f'):ramp(['#3a4a96','#33428a','#2d3a7e'],v,x,y,.9)}
    c=cloud(back,X,y,CF);if(c)return c;
    c=y<SH?scene[y][X+240]:null;if(c)return c;
    c=cloud(high,X,y,CF);if(c)return c;
    if(r<=1)return disc(X/29,(y-35)/29);
    if(r<1.07)return'#dfe6ff';const halo=max(0,1-(r-1)/1.1);
    const s=rnd(X,y,911);if(s>.9955)return'#ffffff';if(s>.989)return'#8fa4e4';if(md(X,53)===26&&md(y+F(X/53)*17,41)===9)return'#fff4c0';
    return ramp(SKY,min(.99,y/84+halo*halo*.62),x,y,1)};

  // ================= floor: a lake as still as silver =================
  HOME_MORE.fill.moonfloor=(x,y,d)=>{const X=x-480,p=persp(x,d);
    // lily pads with a flower, far to the sides
    for(const[a,b,s,f]of[[-3.6,6.6,.5,1],[-4.7,5.2,.42,0],[3.5,5,.42,1],[4.9,7,.6,0],[2.9,3.75,.3,0]]){const u=(p.u-a)/s,v=(p.v-b)/s*.8,q=hyp(u,v),t=atan2(v,u);if(q<1&&!(abs(t+.6)<.24)){
        if(f&&hyp(u+.1,v+.12)<.42){const k=hyp(u+.1,v+.12);return k<.13?'#fff0b0':k<.3?'#ffffff':sin(t*5)>-.3?'#f4c4e0':'#c8b0e0'}return q>.86?'#8fc8b0':md(t*3.2,1)<.16?'#3c8078':u+v<0?'#4f9c88':'#3f8a7e'}}
    const[r,f,h]=row(d,2.6,.085),n=rnd(r,3,921),far=min(1,d/118);
    // the moon laid down on the water: whole at the back, breaking up as it comes nearer
    const w=26*pow(max(0,1-d/150),.5)+d*.07,off=sin(r*2.1+n*3)*(1+d*.05),e=abs(X-off)/w;
    if(e<1){const gap=f>.72+.2*(1-far)||e>.55+n*.45;if(!gap)return e<.36?(f<.3?'#ffffff':'#fff6da'):f<.35?'#f4f2f4':'#ccd6f6'}
    // long quiet ripples
    const k=(X+rnd(r,7,922)*300)/(26+d*.62),c=F(k),q=rnd(c,r,923),i=k-c;if(q>.5&&i<.2+q*.6&&f<max(.24,1/h)){return e<2.6?'#b8c6f2':q>.8?'#93a5e2':'#6b7fc8'}
    // rings where something touched the water
    for(const[a,b]of[[-1.9,4.4],[2.1,8.2]]){const z=hyp(p.u-a,(p.v-b)*1.1)/max(p.pu,p.pv),s=.5/p.pu;for(const m of[.5,1.05])if(abs(z*max(p.pu,p.pv)-m*.62)<p.pv*.55)return'#a9b9ee'}
    // the palace upside down, close to the shore
    if(d<17&&abs(X)>46)for(const[a,w,h]of[[-100,34,9],[-58,9,15],[92,14,17],[150,34,9],[-206,14,15],[214,18,12]]){const k=abs(X-a-R(sin(d*1.3)*1.4));if(d<h&&k<w*(1-d/h*.55)&&md(d,4)!==3)return k<2&&d<h-3?'#a8a8d8':'#5667b2'}
    return ramp(['#8296da','#6a7fca','#5468b6','#4356a2','#37478e','#2f3d80'],min(.99,far*.92+(smo(X/40,d/7,924)-.5)*.16+min(.12,max(0,e-1)*.05)),x,d,.9)};

  // ================= rug: the phases of the moon in a ring =================
  HOME_MORE.rug.moonphaserug=(u,v,r,a)=>{const X=u*2.4,G=u+v<0?'#fff0b8':'#d0a850';
    if(r>.955)return G;if(r>.9)return'#1b2056';if(r>.87)return G;
    if(r>.8){const q=md(a*40/(2*PI),1);return abs(q-.5)<.2?'#e6ecfd':'#2c3478'}if(r>.785)return'#8a94d0';
    // the full moon in the middle, with its hare
    {const q=hyp(X,v)/.33;if(q<1)return disc(X/.33,v/.33);if(q<1.13)return'#d0a850';if(q<1.3)return'#1b2056'}
    for(let i=0;i<8;i++){const t=-PI/2+i*PI/4,cx=cos(t)*.57*2.4,cy=sin(t)*.57,s=.165,p=(X-cx)/s,q=(v-cy)/s,z=hyp(p,q);if(z>1.22)continue;if(z>1)return i===4?'#f2d888':'#5662ae';
      const e=sqrt(max(0,1-q*q)),k=cos(i*PI/4)*e,lit=i===0?0:i===4?1:i<4?p>k:p<-k;return lit?(p+q<-.3?'#ffffff':'#f4ecd8'):'#1b2056'}
    const c=F(X*13),b=F(v*13),s=rnd(c,b,931);if(s>.955&&abs(X*13-c-.5)<.3&&abs(v*13-b-.5)<.4)return'#f2d888';
    return smo(X*3+5,v*6+5,932)>.6?'#38428e':'#303a82'};

  // ---------- parts that several pieces share ----------
  const lin=(a,b,c)=>{const n=max(1,R(max(abs(b[0]-a[0]),abs(b[1]-a[1]))));return Array.from({length:n+1},(_,i)=>[R(a[0]+(b[0]-a[0])*i/n),R(a[1]+(b[1]-a[1])*i/n),c])};
  const LIT=['#5cb878','#a4e8a0','#ecffc8','#ffffff'],FAR=['#1b3a56','#2a5a6c','#3f8080','#6cb09a'];
  const sign=Math.sign,box2=(x,y,w,h,r)=>{const o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)o.push([x+i,y+j,r[j===0?3:i>w*.6?1:2]]);return o};
  // a crescent, horns up to the right (turn: degrees), radius r
  const crescent=(S,x,y,r,c,turn=0,sep=1)=>{const a=(-45+turn)*PI/180,ox=cos(a)*r*.42,oy=sin(a)*r*.42;return fill(S,x-r-1,y-r-1,x+r+1,y+r+1,(i,j)=>{const p=i-x,q=j-y;if(hyp(p,q)>r||hyp(p-ox,q-oy)<r*.8)return null;const l=-p*.6-q*.8;return hyp(p,q)>r-1.1?(l>0?c[3]:c[1]):l>r*.1?c[3]:c[2]},sep)};
  // a bamboo stalk from (x,y0) down to y1, bent by b at the top; lit(i) says how much joint i shines (0 to 2)
  const stalk=(S,x,y0,y1,w,r,b=0,lit=()=>0,gap=12)=>{const H=y1-y0;return fill(S,x-w-abs(b)-2,y0,x+w+abs(b)+2,y1,(i,j)=>{const t=(y1-j)/H,cx=x+b*t*t,u=(i-cx)/(w/2),k=(y1-j)/gap,n=F(k),q=k-n;if(abs(u)>1+(q<.09?.3:0))return null;const c=lit(n)>1?LIT:lit(n)>0?[r[1],r[2],r[3],'#ffffff']:r;
    if(q<.09)return r[u<0?1:0];if(q<.18)return c[u<.3?3:2];return c[u<-.45?2:u<-.05?3:u<.5?2:u<.8?1:0]},1)};
  // narrow leaves hanging from a point, in the directions given (degrees)
  const spray=(S,x,y,as,l,c)=>{for(const a of as){const p=a*PI/180;S.part([...lin([x,y],[x+cos(p)*l*.55,y+sin(p)*l*.5],c[2]),...lin([x,y+1],[x+cos(p)*l*.6,y+1+sin(p)*l*.55],c[1]),...lin([x+cos(p)*l*.5,y+sin(p)*l*.45],[x+cos(p)*l,y+sin(p)*l+l*.12],c[3])],1)}};
  // a stem of pampas grass from (x,y), h high, leaning by b, the plume falling to that side
  const pampas=(S,x,y,h,b,w=2)=>{const d=b<0?-1:1,o=[];for(let i=0;i<=h;i++){const t=i/h;o.push([R(x+b*t*t),y-i,t<.4?BA[1]:'#b89a5c'])}S.part(o,1);
    const n=R(h*.42),p=[];for(let i=0;i<n;i++){const t=i/n,cx=x+b+d*(1-t)*(1-t)*-1+d*pow(t,1.6)*w*1.4,k=w*sin(PI*min(1,.18+t*.86))*1.05;for(let j=-Math.ceil(k);j<=k;j++)p.push([R(cx+j-d*t),y-h+R(n*.62)-n+i+R(abs(j)*.7),j*d<-.5?'#ffffff':md(i+j,3)?'#f6e6c0':'#dcc08c'])}return S.part(p,1)};

  // ================= bed: a seat of the moon in a grove of shining bamboo =================
  FR.bamboothrone=6;PACE.bamboothrone=5;GLOW.bamboothrone={c:['#dfffc0','#fff0b8'],y:58,r:58};TOY.bamboothrone='sparkle';
  A.bamboothrone=[120,110,(S,X,G,room,K)=>{const{box}=K,f=K.f,up=(s,n=9)=>i=>{const q=md(i-f*1.5-s,n);return q<1?2:q<2||q>n-1?1:0};
    // the grove behind: dark far stalks, then green ones where a light climbs from joint to joint
    for(const[x,t,w,b]of[[-34,98,4,-2],[-22,103,4,1],[21,102,4,-1],[35,99,4,2]])stalk(S,X+x,G-t,G-8,w,FAR,b);
    for(const[x,t,w,b,s]of[[-46,103,6,-3,0],[46,104,6,4,4]])stalk(S,X+x,G-t,G-3,w,BA,b,up(s));
    spray(S,X-47,G-86,[160,196,28],11,BA);spray(S,X+49,G-88,[-14,20,150],9,BA);spray(S,X-22,G-94,[150,200],10,FAR);spray(S,X+21,G-93,[-18,28],10,FAR);
    // the back of the seat: a full moon in a gold ring
    const cy=G-52;fill(S,X-27,cy-27,X+27,cy+27,(x,y)=>{const u=x-X,v=y-cy,r=hyp(u,v);if(r>26)return null;if(r>23.6)return GO[u*.6+v*.8<-8?3:u*.6+v*.8<9?2:1];if(r>22.4)return IN[0];return disc(u/22.4,v/22.4)},1);
    for(let i=0;i<9;i++){const a=PI+i*PI/8;S.blob([[X+cos(a)*25,cy+sin(a)*25,1.7,1.7,i%2?SI:PL]],1)}
    // silk of moonlight, gathered under a crescent and falling on both sides
    for(const s of[-1,1]){const w=sin(f/6*2*PI+(s>0?1:0))*1.1;fill(S,X-52,G-101,X+52,G-9,(x,y)=>{const u=(x-X)*s,t=(y-(G-100))/90;if(t<0||t>1||u<0)return null;const pinch=t>.5?1-exp2((t-.62)*5)*.5:1,a=2+pow(min(1,t*2.1),.62)*24+(t>.62?(t-.62)*8:0)+(t>.7?w*(t-.7)*3:0),b=a+3+min(1,t*1.8)*11*pinch;if(u<a||u>b)return null;
        const q=(u-a)/(b-a),k=md(q*3.2+t*.6,1);if(u<a+1.2)return GO[2];if(t>.965)return GO[u>b-3?1:2];return t<.34&&k>.55?'#b4b8ea':k<.22?'#ffffff':k<.55?'#e6e6fc':k<.82?'#c8c8f2':'#a6a8e0'},1);
      // the cord that holds it, with a tassel
      S.blob([[X+s*32.5,G-44,5,2,PL]],1);S.part(box(X+s*32-1,G-42,3,3,GO),1);S.part(box(X+s*32-1,G-39,3,8,PL),1)}
    // the canopy: a gold crescent and a small roof of cloud
    S.blob([[X-9,G-97,7,3,SI],[X+9,G-97,7,3,SI],[X,G-98.5,8,3.6,SI]],1);S.part(box(X-15,G-95,31,2,GO),1);crescent(S,X,G-101,6.4,GO,-45);
    // the seat: black lacquer with gold, a silk edge, a thick plum cushion and an arm-rest
    const step=(w,y,h)=>{S.part(box(X-w,y,w*2+1,h,LA),1);S.part([...lin([X-w,y],[X+w,y],GO[3]),...lin([X-w,y+1],[X+w,y+1],GO[1])]);for(const s of[-1,1])S.part([...lin([X+s*w,y],[X+s*w,y+h-1],GO[2]),...lin([X+s*(w-1),y+h-1],[X+s*(w-5),y+h-1],GO[2]),...lin([X+s*(w-1),y+2],[X+s*(w-1),y+h-1],GO[1])])};
    step(42,G-10,10);step(35,G-20,10);
    fill(S,X-33,G-25,X+33,G-20,(x,y)=>{const j=y-(G-25),u=abs(x-X);return u>33?null:j<2?(j?'#b8d89c':'#dcf0c0'):md(x-X,11)===5&&j===3?GO[3]:md(x-X+2*(j&1),11)<1?GO[2]:md(x-X,11)>7?PL[2]:IN[2]},1);
    for(let i=0;i<5;i++)crescent(S,X-26+i*13,G-14,2.6,GO,0,0);for(let i=0;i<6;i++)S.part([...lin([X-32+i*13,G-4],[X-27+i*13,G-4],GO[1]),[X-30+i*13,G-5,GO[2]],[X-29+i*13,G-5,GO[2]],[X-30+i*13,G-3,GO[2]],[X-29+i*13,G-3,GO[2]]]);
    S.blob([[X,G-29,22,5.4,PL]],1,(x,y,t)=>{const u=abs(x-X);return u>19?GO[u>20.5?1:2]:md(x-X+99,9)===4&&md(y,3)===1?GO[3]:PL[min(3,t)]});
    fill(S,X-22,G-41,X-6,G-29,(x,y)=>{const u=x-X+14,v=y-G+35,k=pow(abs(u)/7.6,4)+pow(abs(v)/5.8,4);return k>1?null:k>.62?GO[u+v<0?3:1]:IN[u+v<-5?3:u+v<4?2:1]},1);crescent(S,X-14,G-35,3.2,GO,0,0);
    S.part([...lin([X+16,G-40],[X+27,G-40],GO[2]),...lin([X+16,G-39],[X+27,G-39],LA[3])],1);for(const x of[18,25])S.part(lin([X+x,G-38],[X+x,G-30],LA[2]),1);
    // two stout stalks in front, cut short, and shoots that glow
    for(const[x,h,w,s]of[[-52,40,8,2],[53,30,8,6]]){stalk(S,X+x,G-h,G-1,w,BA,0,up(s),11);fill(S,X+x-5,G-h-3,X+x+5,G-h+3,(i,j)=>{const d=hyp((i-X-x)/4.8,(j-G+h)/2.5);return d>1?null:d>.72?'#c8f0a4':d>.4?'#ffe494':'#ffffff'},1)}
    spray(S,X-49,G-28,[-28,18],10,BA);spray(S,X+49,G-22,[208,170],8,BA);
    for(const[x,h]of[[-41,11],[43,9]]){S.shard(X+x,G-1,h,6,-90,['#8a6440','#c49a5c','#f0d890','#fffbe0'],1)}
    S.blob([[X-50,G-2,7,2.4,BA],[X+50,G-2,7,2.4,BA]],1);
    // light rising out of the grove
    for(let i=0;i<7;i++){const t=md(f/6+i*.37,1),x=X-48+i*16+sin(t*5+i)*2,y=G-22-i%3*22-t*20;air(S,[[x,y,t<.7?'#f8ffd0':'#a8e0b0'],...(t>.2&&t<.5?[[x+1,y,'#d8f8b0'],[x,y-1,'#ffffff']]:[])])}
    twinkle(S,X-12+f*4,G-76+(f%3)*5,f%2+1,'#fff0b0');
  }];

  // ================= light: bamboo cut open, with someone tiny inside =================
  FR.bamboolamp=6;PACE.bamboolamp=5;GLOW.bamboolamp={c:'#ffeaa0',y:32,r:46};TOY.bamboolamp='sparkle';
  A.bamboolamp=[62,88,(S,X,G,room,K)=>{const f=K.f,b=sin(f/6*2*PI);
    // two thinner stalks behind, cut on the slant
    const cut=(x,h,w,g)=>{stalk(S,X+x,G-h,G-3,w,BA,0,i=>i===F((h-3)/g)||i===F((h-3)/g)-1?1:0,g);const r=w/2+.6;fill(S,X+x-r-1,G-h-r*1.7,X+x+r+1,G-h+r*1.4,(i,j)=>{const u=(i-X-x)/r,v=(j-(G-h)+u*r*.9)/(r*.62),d=hyp(u,v);if(d>1)return abs(u)<=1&&v>0&&v<2.2?BA[u<-.2?3:u<.4?2:1]:null;return d>.74?(u+v<0?'#f4ffd8':'#b8e098'):d>.4?'#ffe08a':'#fffbe0'},1)};
    cut(-16,58,9,13);cut(17,44,9,12);
    spray(S,X-13,G-66,[-30,6],10,BA);spray(S,X+21,G-35,[-24,20,60],9,BA);spray(S,X-20,G-34,[150,190],10,BA);
    // the great stalk in front
    const w=24,h=62;stalk(S,X,G-h,G-2,w,['#1f5c48','#3c9668','#72c888','#c8f4b0'],0,()=>0,31);
    {const r=w/2;fill(S,X-r-1,G-h-14,X+r+1,G-h+9,(i,j)=>{const u=(i-X)/r,v=(j-(G-h)+u*7)/5.2,d=hyp(u,v);if(d>1)return abs(u)<=1&&v>0&&j<G-h+9?['#c8f4b0','#c8f4b0','#72c888','#3c9668'][u<-.4?0:u<.1?1:u<.6?2:3]:null;return d>.8?(u+v<0?'#ffffff':'#c8e8a4'):d>.52?'#ffd878':d>.28+b*.06?'#fff0b0':'#ffffff'},1)}
    // the opening, and the light in it
    const oy=G-27;fill(S,X-10,oy-19,X+10,oy+15,(x,y)=>{const u=(x-X)/9.6,v=(y-oy+2)/17,d=pow(abs(u),2.3)+pow(abs(v),2.3);if(d>1)return null;if(d>.76)return u+v<-.1?'#f4ffd8':'#a8d88c';const q=hyp(u,(y-oy-2)/17);return q<.42+b*.05?'#ffffff':q<.62+b*.05?'#fff6c8':q<.84?'#ffe494':'#f4bc58'},1);
    // the child found in the bamboo: long black hair, robes one over another, no taller than a thumb
    const y=oy+10+(f===3||f===4?-0:0),nod=f===2||f===3?1:0;
    S.map(['...HHHH...','..HHhhHH..','.HHhhhhHH.','.HHsssshH.','.HsSsSssH.','.HspsspsH.','.HHsmmsHH.','.HHwPPwHH.','.HwPPPPwH.','.HPWPPWPH.','HHPPWWPPHH','HNPPPPPPNH','NNGGGGGGNN','WWWWWWWWWW'],{H:'#2a2440',h:'#5a5488',s:'#ffe0c8',S:nod&&f===3?'#e8b8a0':'#2a2030',p:'#ffa8b8',m:'#e07888',w:'#ffffff',P:PL[2],W:PL[3],N:IN[2],G:GO[2]},X-5,y-13);
    dots(S,GO[2],[X-1,y-14],[X,y-14]);dots(S,GO[3],[X+1,y-15],[X-2,y-15],[X,y-15]);
    // moss, a stone, and shoots
    S.blob([[X-17,G-3,11,3.4,BA],[X+16,G-3,12,3.4,BA],[X,G-2,16,3,BA]],1,(x,y,t)=>BA[max(0,min(3,t+(rnd(x>>1,y,5)>.8?1:0)))]);S.blob([[X+23,G-4,5,3.6,SI]],1);S.shard(X-24,G-3,10,6,-96,['#8a6440','#c49a5c','#f0d890','#fffbe0'],1);
    dots(S,'#ffffff',[X-12,G-5],[X+10,G-5]);dots(S,PL[3],[X-13,G-4],[X-11,G-4],[X+9,G-4],[X+11,G-4]);
    // sparks of light rise out of the cut
    for(let i=0;i<5;i++){const t=md(f/6+i*.41,1),x=X-7+i*3.6+sin(t*6+i*2)*2,yy=G-h-5-t*17;air(S,[[x,yy,t<.6?'#fff6c0':'#e8c870'],...(t<.35?[[x,yy-1,'#ffffff']]:[])])}
  }];

  // ================= decor: the carriage that came down from the moon, drawn by a white ox over the clouds =================
  FR.mooncarriage=6;PACE.mooncarriage=5;GLOW.mooncarriage={c:'#fff0c0',y:48,r:50};TOY.mooncarriage='bell';
  A.mooncarriage=[120,110,(S,X,G,room,K)=>{const{box}=K,f=K.f,a=f/6*2*PI,bob=R(sin(a)*1.2),cb=R(sin(a-.9)*1.1),LQ=['#141236','#242154','#3c3880','#6e6cb8'];
    // clouds behind
    const puff=(l,c)=>{const q=bank(l);fill(S,X-59,G-26,X+59,G-1,(x,y)=>cloud(q,x-X,y-G,c),1)},C0=['#6474c0','#94a4e0','#c8d4fa','#f0f4ff'],C1=['#94a4e0','#c0ccf6','#eaf0ff','#ffffff'],dr=R(sin(a)*1.5);
    puff([[-54+dr,8+dr,-12,4],[10-dr,56-dr,-15,4.4],[24-dr,57-dr,-9,4]],C0);
    // ---- the carriage
    const cx=X+22,by=G-23+cb;
    // the far wheel, just its rim
    fill(S,cx-20,by-14,cx+26,by+20,(x,y)=>{const r=hyp(x-cx-7,y-by-1);return r<17&&r>14?LQ[1]:null},1);
    // shafts to the ox's yoke
    tube(S,[[cx+26,by-3],[cx-20,by-3],[X-20,G-32+bob],[X-29,G-36+bob]],2.6,GO);
    // the box: indigo brocade with gold, a window with a blind, a crest
    fill(S,cx-24,by-42,cx+25,by-2,(x,y)=>{const u=x-cx,j=y-(by-42);if(u<-24||u>25)return null;const e=min(u+24,25-u);
      if(j>36)return GO[j===37?3:j===40?1:2];if(e<2)return GO[u<0?3-e:1];if(j<3)return GO[1];if(j===24||j===25)return GO[j===24?2:1];
      if(j>25)return md(u+99,6)<1?LQ[1]:md(u+j+99,6)===3&&j===31?GO[2]:LQ[2]; // the panel below
      return md(u,8)===md(j,8)||md(-u,8)===md(j,8)?'#4a56ac':u<-8?'#3a4498':'#2c3584'},1);
    // the window: warm light, a shadow of someone with long hair, a half-raised blind
    fill(S,cx-5,by-37,cx+19,by-19,(x,y)=>{const u=x-cx+5,j=y-by+37;if(u===0||u===24||j===0||j===18)return GO[u===24||j===18?1:3];if(j<7)return j===6?GO[2]:md(j,2)?'#8cc890':md(u,8)===4?PL[2]:'#5ca474';
      const q=hyp(u-12,j-12);const p=u-12;if(hyp(p,j-10.6)<3.3||p>-1.2&&p<3.6&&j>10)return'#4a2c5c';if(j>12.6&&abs(p)<2.6+(j-13)*1.3)return j>16?'#a8588c':'#7a3e74';return q<7?'#fff6d0':q<10?'#ffe49c':'#f4c468'},1);
    for(const[u,v]of[[-15,-31]]){S.blob([[cx+u,by+v,5.6,5.6,GO]],1);S.blob([[cx+u,by+v,4,4,IN]],1);crescent(S,cx+u,by+v,3.2,GO,0,0)}
    // the front: a bamboo blind with cords, and the many-coloured sleeves that show under it
    fill(S,cx-33,by-41,cx-23,by-3,(x,y)=>{const u=x-(cx-33),j=y-(by-41),s=(10-u)*.12;if(j<s||j>38-s)return null;if(j>28){const k=F((j-28)/1.9+u*.18+sin(u*.7+a)*.35);return['#ffffff',BA[2],PL[3],PL[2],PL[1],'#ffffff',IN[3]][max(0,min(6,k))]}if(u<1||u>9)return GO[2];if(j<4)return PL[2];return md(j,2)?(u===3||u===7?PL[2]:'#a8dca0'):(u===3||u===7?PL[1]:'#6cb482')},1);
    S.part(box(cx-37,by-3,16,3,GO),1);
    // the roof: a long bow of black lacquer with a gold rim, curling up at both ends
    const rt=x=>{const u=(x-cx+2)/38;return by-43-13*pow(max(0,cos(u*1.36)),.8)-pow(abs(u),7)*5};
    fill(S,cx-41,by-66,cx+37,by-34,(x,y)=>{const u=(x-cx+2)/38.5;if(abs(u)>1)return null;const t=rt(x),d=y-t,th=10-5.5*u*u;if(d<0||d>th)return null;if(d<1.6)return GO[u<-.1?3:u<.5?2:1];if(d>th-1.7)return GO[u<.2?2:1];return md(x-cx+80,8)<1?LQ[3]:d<4?LQ[u<.1?3:2]:LQ[u<.3?2:1]},1);
    S.part(box(cx-9,R(rt(cx-2))-2,15,3,GO),1);crescent(S,cx-2,R(rt(cx-2))-6,5,GO,-45);
    for(const s of[-1,1]){const x=cx-2+s*37,y=R(rt(x));S.blob([[x,y-1,2,2,GO]],1);
      // a bell and a tassel at each end of the roof
      const w=sin(a+s)*1.4;air(S,lin([x-s,y+4],[x-s+w*.4,y+9],'#e8c878'),1);S.blob([[x-s+w*.5,y+11,2.4,2.6,GO]],1);S.part([...lin([x-s+w*.6,y+14],[x-s+w,y+19],PL[2]),...lin([x-s+w*.6+1,y+14],[x-s+w+1,y+18],PL[1])],1)}
    // the great wheel: lacquer rim, gold spokes, a hub like a flower
    const wx=cx+3,wy=G-18+cb,wr=16;fill(S,wx-18,wy-18,wx+18,wy+18,(x,y)=>{const u=x-wx,v=y-wy,r=hyp(u,v),l=-(u*.6+v*.8);if(r>wr+.4||r<wr-4)return null;return r>wr-.9?GO[l>4?3:l>-6?2:1]:r<wr-3?GO[l>0?1:2]:md(atan2(v,u)*wr/2/PI*2-f*.67,4)<.7?GO[2]:LQ[l>6?3:l>-4?2:1]},1);
    for(let i=0;i<8;i++){const t=(i-f/6)*PI/4+.2;S.limb([wx+cos(t)*3,wy+sin(t)*3],[wx+cos(t)*(wr-4),wy+sin(t)*(wr-4)],2,1.8,GO,1)}S.blob([[wx,wy,4.4,4.4,GO]],1).blob([[wx,wy,2.2,2.2,PL]],1);dots(S,'#ffffff',[wx-1,wy-1]);
    // ---- the ox: white as the moon, in no hurry at all
    const ox=X-34,oy=G-25+bob,leg=(x,p,c)=>{const s=sin(a+p),up=max(0,cos(a+p))*2.4;S.limb([x,oy+3],[x+s*1.6,oy+9],6,4.6,c,1).limb([x+s*1.6,oy+9],[x+s*3,G-9-up],4.4,3.8,c,1);S.part(box(R(x+s*3)-3,R(G-10-up),5,3,LQ),1)};
    const DK=['#6e76b4','#9aa2d8','#c4ccf0','#e4e8fb'];leg(ox-8,2.6,DK);leg(ox+12,5.4,DK);
    tube(S,[[ox+17,oy-5],[ox+21,oy-1],[ox+20+sin(a)*1.5,oy+7]],2,FUR);S.blob([[ox+20+sin(a)*1.6,oy+9,2,3,PL]],1);
    S.blob([[ox+2,oy-2,16.5,9.6,FUR],[ox-8,oy-6,8,8,FUR]],1);
    leg(ox-6,0,FUR);leg(ox+14,3.4,FUR);
    // a saddle-cloth: plum and gold
    fill(S,ox-1,oy-13,ox+15,oy+3,(x,y)=>{const u=x-ox-7,v=y-oy+13;if(abs(u)>8||v<2-(u*u)*.02||v>14+abs(u)*.1)return null;return v>12.5?(md(x,2)?GO[3]:GO[1]):v>11||abs(u)>7?GO[2]:hyp(u,v-6.6)<2.8&&hyp(u-1.2,v-5.6)>2.2?GO[3]:v<4?PL[3]:u>3?PL[1]:PL[2]},1);
    // head, low and friendly, looking the way it goes
    const hx=ox-14,hy=oy-7+R(sin(a-.6)*.8);
    S.limb([hx+3,hy-5],[hx+9,hy-7],3,2.4,GO,1).limb([hx+9,hy-7],[hx+10.5,hy-14],2.4,1.2,GO,1);
    S.limb([hx+6,hy-2],[hx+13,hy],4,2.2,FUR,1);S.part([[hx+9,hy-1,'#ffc4da'],[hx+10,hy,'#ffc4da']]);
    S.blob([[hx,hy,8.4,7.4,FUR],[hx-4,hy+5,7,4.8,FUR]],1);S.blob([[hx-5,hy+6.4,5.4,3.6,['#b8709c','#e8a0c0','#ffcede','#fff0f4']]],1);dots(S,'#8a3a68',[hx-8,hy+6],[hx-4,hy+6]);S.part([[hx-7,hy+9,GO[3]],[hx-6,hy+10,GO[2]],[hx-5,hy+9,GO[1]]]);
    S.limb([hx-4,hy-5],[hx-9,hy-7],3,2.4,GO,1).limb([hx-9,hy-7],[hx-9.5,hy-14],2.4,1.2,GO,1);S.blob([[hx,hy-6,4,2.4,FUR]]);
    const shut=f===4,ey=hy-1;for(const e of[hx-5,hx+2])S.part(shut?[[e,ey+1,'#2a2040'],[e+1,ey+1,'#2a2040'],[e-1,ey,'#2a2040']]:[[e,ey-1,'#2a2040'],[e+1,ey-1,'#ffffff'],[e,ey,'#2a2040'],[e+1,ey,'#2a2040'],[e,ey+1,'#4a3a7c'],[e+1,ey+1,'#4a3a7c']]);dots(S,'#ffb0cc',[hx+3,hy+2],[hx+4,hy+2]);
    S.part([[hx-1,hy-4,GO[2]],[hx-1,hy-3,GO[2]],[hx,hy-3,GO[1]]]);
    // the yoke, its cords and a big gold bell
    S.limb([ox-3,oy-13],[ox-5,oy+4],2.6,2.6,PL,1);S.part(box(ox-6,oy-15,7,3,GO),1);S.blob([[ox-8+sin(a),oy+7,3.6,3.8,GO]],1);dots(S,GO[0],[ox-8+R(sin(a)),oy+9]);
    // clouds in front, under the hooves
    puff([[-58-dr,-14-dr,-7,3.8],[-46-dr,4-dr,-3.6,3.4],[-8+dr,58+dr,-4,3.8],[34+dr,56+dr,-9,3.2]],C1);
    // moonlight trailing off the wheel
    for(let i=0;i<6;i++){const t=md(f/6+i*.29,1);air(S,[[wx+15+t*18,G-14-i*7%26-t*4,t<.6?'#fff6c8':'#a8b8f0']])}
    twinkle(S,cx+30-f*2,by-50-(f%3)*3,f%2+1,'#fff0b0');twinkle(S,X-52+f,G-52+(f*5)%11,(f+1)%2+1,'#dce6ff');
  }];

  // ================= on the wall: a folding screen of gold leaf where the moon really crosses the sea =================
  FR.moonscroll=16;PACE.moonscroll=6;GLOW.moonscroll={c:'#fff0c0',y:34,r:34};TOY.moonscroll='splash';
  A.moonscroll=[104,64,(S,X,G,room,K)=>{const f=K.f,W=96,N=6,pw=W/N,x0=X-48,y0=G-58,h=50,t=f/16,mx=8+t*80,my=26-sin(t*PI)*15;
    // six panels, folded: every second one leans the other way
    const lean=(i,q)=>(i%2?1-q:q)*4;
    fill(S,x0-1,y0-1,x0+W,G-1,(x,y)=>{const u=x-x0,i=max(0,min(N-1,F(u/pw))),q=(u-i*pw)/pw,dy=R(lean(i,q)),j=y-y0-dy,e=min(u-i*pw,(i+1)*pw-1-u);if(u<0||u>=W||j<0||j>h)return null;const dim=i%2;
      if(j<2||j>h-2)return j===0||j===h-1?GO[dim?1:2]:LA[1];if(e<1)return LA[dim?1:2];if(j===2||j===h-2)return PL[dim?1:2];
      // the moon, silver in a thin ring, with its hare
      const r=hyp(u-mx,j-my);if(r<9.4){const a=u-mx,b=j-my;return hyp(a-2.5,b-2)<2.6||hyp(a+3,b+3.5)<1.6||hyp(a-3,b+4)<1.2?'#d4d6ee':a+b<-3?'#ffffff':a+b<6?'#f8f6fa':'#dfe2f6'}if(r<10.6)return'#c89a48';
      // the sea: scales of waves in ink blue, each with a white edge, a path of light under the moon
      const sw=k=>sin(u*.13+k*1.9+f/16*2*PI)*1.5,sea=31+sw(0);if(j>sea){const lit=abs(u-mx)<3.5+(j-sea)*.42;let k=0;while(k<4&&j>31+(k+1)*4.6+sw(k+1))k++;const d=j-(31+k*4.6+sw(k));
        return d<1?'#ffffff':lit?(d<2?'#fff4cc':k%2?'#ecd48c':'#f8e6ac'):d<2?'#a4b4ec':['#5866b8','#4452a6','#363f90','#2a317a','#20265f'][k]}
      // clouds of thicker gold, and the squares of the leaf
      const cl=[[4,30,10],[14,40,14],[58,88,20],[70,94,24],[40,60,7]].some(([a,b,c])=>j>=c-1.8&&j<=c+1.8&&hyp(max(0,a+2-u,u-b+2),j-c)<2.2);if(cl)return j%4===0?'#fff8d8':'#f8e6a4';
      return(u%8===0||j%8===2)?(dim?'#c49a48':'#d2aa56'):rnd(F(u/8),F((j-2)/8),951)>.6?(dim?'#d8b464':'#ecca78'):dim?'#ceaa58':'#e2be6a'},1);
    // autumn grass in front of the sea, painted on the last two panels
    for(const[u,l,b]of[[68,22,-9],[74,30,-4],[80,27,3],[86,20,8],[72,14,-7],[84,13,6]]){const P=[];for(let i=0;i<=l;i++){const q=i/l;P.push([R(x0+u+b*q*q),G-7-i,q>.6?'#4c9a70':'#256a54'],[R(x0+u+b*q*q)+1,G-7-i,q>.8?null:'#2f8060'])}S.part(P.filter(p=>p[2]));
      if(l>19){const x=R(x0+u+b),y=G-8-l;S.part([[x-1,y,PL[2]],[x,y-1,PL[3]],[x+1,y,PL[2]],[x,y+1,PL[1]],[x-1,y-1,PL[3]],[x+1,y-1,PL[2]],[x-1,y+1,PL[1]],[x+1,y+1,PL[1]],[x,y,GO[3]]])}else S.part([[R(x0+u+b),G-7-l,'#8ab8f0'],[R(x0+u+b)+1,G-7-l,'#dce8ff'],[R(x0+u+b),G-8-l,'#dce8ff']])}
    // gold fittings on the corners
    for(const x of[x0,x0+W-4])for(const y of[y0+(x===x0?0:0),y0+h-3])S.part([[x,y+(x===x0?0:0),GO[3]],[x+1,y,GO[2]],[x+2,y,GO[2]],[x,y+1,GO[2]],[x,y+2,GO[2]]]);
    twinkle(S,x0+mx+7,y0+my-6,f%4<2?1:0,'#ffffff');
  }];

  // ================= ceiling: a curtain of beads, stars and crescents =================
  FR.mooncurtain=8;PACE.mooncurtain=5;GLOW.mooncurtain={c:'#e6ecff',y:-24,r:44};TOY.mooncurtain='star';
  A.mooncurtain=[110,52,(S,X,G,room,K)=>{const f=K.f,a=f/8*2*PI;
    const n=15;for(let i=0;i<n;i++){const u=i-7,x=X+u*7,L=20+abs(u)*3.1-(abs(u)===7?3:0)+(i%2?0:-3),w=k=>sin(a-i*.55-k*.045)*1.9*pow(k/L,1.3);
      const pt=k=>[R(x+w(k)),R(G+4+k)],o=[];for(let k=0;k<=L;k++){const[p,q]=pt(k);o.push([p,q,k%3===2?'#ffffff':k%3?'#aebcec':'#d8e0fa'])}air(S,o,1);
      // beads on the way down, and at the end a star, a crescent or a drop
      for(let k=6+(i%3)*3;k<L-7;k+=9){const[p,q]=pt(k);S.blob([[p,q,1.7,1.7,[SI,GO,PL][(i+F(k/9))%3]]],1)}
      const[p,q]=pt(L);if(i%3===0)crescent(S,p,q,4.2,GO,sin(a-i)*14);
      else if(i%3===1){const lit=(f+i)%8<2;S.part([[0,-3],[0,-2],[-1,-1],[0,-1],[1,-1],[-3,0],[-2,0],[-1,0],[0,0],[1,0],[2,0],[3,0],[-1,1],[0,1],[1,1],[0,2],[0,3]].map(([c,d])=>[p+c,q+d,c===0&&d===0||lit?'#ffffff':c+d<0?'#eaf0ff':'#b4c4f4']),1);if(lit)twinkle(S,p,q-1,1,'#ffffff')}
      else S.blob([[p,q-1,2.4,3.2,i%2?PL:['#6a78c8','#a4b4f0','#dce6ff','#ffffff']]],1)}
    // the rod: lacquer with gold ends, a silk swag and a crescent in the middle
    S.part([...Array(103)].flatMap((_,i)=>{const x=X-51+i,u=min(i,102-i);return[[x,G,GO[u<5?2:1]],[x,G+1,u<5?GO[3]:'#6a62a8'],[x,G+2,u<5?GO[2]:LA[2]],[x,G+3,u<5?GO[1]:LA[0]]]}),1);
    fill(S,X-46,G+2,X+46,G+13,(x,y)=>{const u=md(x-X+46/3,46*2/3)/(46*2/3),b=G+3+sin(u*PI)*8;return y>b?null:y>b-1?GO[2]:md(u*5,1)<.24?'#a4a8e4':md(u*5,1)<.6?'#ffffff':'#d4d8f8'},1);
    for(const d of[-46+46/3,46-46/3,-46,46]){S.blob([[X+d,G+3,2.6,2.6,GO]],1);S.part([...lin([X+d,G+6],[X+d,G+11],PL[2]),...lin([X+d+1,G+6],[X+d+1,G+10],PL[1])],1)}
    crescent(S,X,G+7,5.6,GO,-45);
  }];

  // ================= small: dumplings for the moon =================
  FR.dangostand=6;PACE.dangostand=6;GLOW.dangostand={c:'#fff6dc',y:20,r:20};TOY.dangostand='pop';
  A.dangostand=[36,36,(S,X,G,room,K)=>{const f=K.f,D=['#b8b4dc','#e2def4','#fff8f0','#ffffff'],WD=['#a87c48','#d8b078','#f4d8a4','#fff2d0'],s=sin(f/6*2*PI);
    // pampas grass behind, in a small blue jar
    pampas(S,X+10,G-10,17,3+s*.6,1.7);pampas(S,X+9,G-10,13,-1+s*.6,1.5);S.blob([[X+10,G-6,4,5,IN]],1);S.part(box2(X+8,G-12,5,2,IN),1);dots(S,GO[2],[X+8,G-6],[X+10,G-5],[X+12,G-6]);
    // the stand: plain pale wood, a round window in the foot, white paper on the tray
    fill(S,X-12,G-9,X+4,G-1,(x,y)=>{const u=x-X+4,j=y-G+9,w=6.6+j*.12;if(abs(u)>w)return null;if(hyp(u,(j-3.6))<2.6)return'#6a4428';return j>6.6?WD[1]:u<-w+1.5?WD[3]:u>w-2?WD[1]:WD[2]},1);
    S.part([-11,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8].flatMap(i=>[[X+i-2,G-13,WD[3]],[X+i-2,G-12,WD[2]],[X+i-2,G-11,WD[1]]]),1);
    poly(S,[[X-11,G-13],[X+4,G-13],[X-3.5,G-8]],(x,y)=>x<X-3?'#ffffff':'#e4e4f6',1);
    // six dumplings; the one on top is a rabbit
    const ball=(x,y,r=3.1)=>S.blob([[x,y,r,r*.94,D]],1);ball(X-9.6,G-16);ball(X+2.4,G-16);ball(X-3.6,G-16);ball(X-6.6,G-20.6);ball(X-.6,G-20.6);
    const ty=G-26+(f===3?-1:0),ear=f===4?1:0;S.part([[-6,-6],[-6,-5],[-6,-4],[-2-0,-6+ear],[-2,-5],[-2,-4],[-5,-6],[-5,-5],[-5,-4],[-1,-6+ear],[-1,-5],[-1,-4]].map(([a,b])=>[X+a,ty+b,a===-5||a===-2?'#ffb8d0':'#ffffff']),1);ball(X-3.6,ty,3.6);
    S.part(f===4?[[X-5,ty,'#4a3a6c'],[X-2,ty,'#4a3a6c']]:[[X-5,ty-1,'#4a3a6c'],[X-2,ty-1,'#4a3a6c'],[X-5,ty,'#4a3a6c'],[X-2,ty,'#4a3a6c']]);dots(S,'#ffa8c4',[X-6,ty+1],[X-1,ty+1]);
    twinkle(S,X-13+(f>2?18:0),G-24-(f>2?8:0),[0,1,0,0,1,0][f],'#fff0b0');
  }];

  // ================= the air: small moons, dust of silver, light from above =================
  const pic=(rows,c)=>rows.map(r=>[...r].map(k=>k==='.'?null:c[k])),MOONLET=['.aa..','aw...','aw...','aww.a','.aaa.'],DOT=['.a.','awa','.a.'],FEATHER=['....a','..aw.','.aww.','aww..','b....'];
  HOME_MORE.airs.moon={way:'float',n:15,t:320,a:.95,blink:1,back:'rays',ray:['#dfe8ff','#fff4cc'],pics:[pic(MOONLET,{a:'#f2d888',w:'#ffffff'}),pic(DOT,{a:'#c4d2ff',w:'#ffffff'}),pic(DOT,{a:'#fff0b8',w:'#ffffff'}),pic(['a'],{a:'#ffffff'}),pic(FEATHER,{a:'#dce6ff',w:'#ffffff',b:'#a4b4ec'}),pic(['aa','aa'],{a:'#e6eeff'})]};
}
