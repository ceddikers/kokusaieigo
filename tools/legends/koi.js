'use strict';
// The koi that become a dragon. In the old story a koi that climbs the waterfall at the Dragon Gate turns into a dragon, which is why koi stand for
// passing exams. Two spirit koi, one white and red, one black and gold, swim through the air around the student, in front and behind, trailing water.
// Special: a waterfall comes down behind the student, both koi climb it, and a blue dragon comes down, winds round the student and roars.
const{PI,rad,clamp,mix,ease,out,span,hash,noise,curve,turn}=require('./stage.js'),sin=Math.sin,cos=Math.cos,abs=Math.abs,hyp=Math.hypot;
const LOOP=5,SEA=['#173a9c','#2f7fe6','#63c4fb','#b8f1ff','#ffffff'];
const KOI=[{base:['#a9a3cf','#dcdaf0','#ffffff'],mark:['#a31a33','#e23a31','#ff7d55'],fin:['#f3b9b4','#fff3f0']},{base:['#17163a','#2e2f6a','#6a72c4'],mark:['#b06a12','#ffbf34','#fff0a0'],fin:['#6a6fb8','#aab0ec']}];
const orbit=(S,a)=>[14+S.bx*.6+cos(a)*25,24.5+S.by*.6+sin(a)*8.5-cos(a)*3.5+sin(a*2+1)*1.2,sin(a)>0?1:0];
function path(S,at,len,n=22){const p=[];let a=at,[x,y,z]=orbit(S,a),d=0;p.push([x,y,z]);while(p.length<=n){a+=.02;const q=orbit(S,a);d+=hyp(q[0]-x,q[1]-y);[x,y]=q;if(d>=len/n){d-=len/n;p.push(q)}}return p}
const runs=p=>{const o=[];let s=0;for(let i=1;i<=p.length;i++)if(i===p.length||p[i][2]!==p[s][2]){o.push([s,Math.min(i,p.length-1),p[s][2]]);s=i}return o};
function koi(S,p,k,z,front){ // p: points from the nose back
  const c=KOI[k],n=p.length-1,w=s=>z*(s<.3?1.2+2*sin(s/.3*PI/2):s<.76?mix(3.2,.8,(s-.3)/.46):mix(.8,3.2,(s-.76)/.24)),wag=p.map(([x,y],i)=>{const s=i/n,[a,b]=p[Math.max(0,i-1)],[d,e]=p[Math.min(n,i+1)],l=hyp(d-a,e-b)||1,g=sin(S.t*7-s*4.2+k*2)*s*s*2.4*z;return[x-(e-b)/l*g,y+(d-a)/l*g,w(s)]});
  for(const[a,b,f]of runs(p)){if(f!==front)continue;
    // the side fins, beating slowly
    const m=Math.round(n*.3);if(a<=m&&b>=m)for(const e of[-1,1]){const[x,y]=wag[m],[X,Y]=wag[m+1],h=Math.atan2(Y-y,X-x)/rad+e*(62+12*sin(S.t*5+k)),o=[x+cos(h*rad)*1.5,y+sin(h*rad)*1.5];S.poly(turn([[0,-1],[4,-1.7],[4.8,.5],[3,1.7],[0,1]],o,h,z),(q,r)=>hyp(q-o[0],r-o[1])>2.6*z?c.fin[1]:c.fin[0])}
    S.tube(wag.slice(a,b+1),(s,v,l)=>{if(s>.79){const q=(s-.79)/.21;if(abs(v)<q*.55-.12)return null;return(Math.round(v*4+20)%2?c.fin[0]:c.fin[1])}
      if(s<.17&&s>.08&&abs(abs(v)-.72)<.26)return'#ffd23c';const g=l>.42?2:l>-.45?1:0;const e=(noise(s*9+k*31,v*1.6+5)-.5)*.09,m=s+e;return(k?m>.07&&m<.17||m>.36&&m<.5&&v<.35:m>.09&&m<.22||m>.31&&m<.5&&v>-.55||m>.61&&m<.72)?c.mark[g]:abs(v)<.16&&s>.25&&s<.6?c.base[Math.min(2,g+1)]:c.base[g]},{s0:a/n,s1:b/n})}}
function water(S,p,front,w0){const n=p.length-1;for(const[a,b,f]of runs(p)){if(f!==front||b-a<1)continue;
  S.tube(p.slice(a,b+1).map(([x,y],i)=>{const s=(a+i)/n;return[x,y,w0*Math.pow(sin(PI*Math.min(1,.12+s*.88)),.7)+.25]}),(s,v,l)=>{const g=noise(s*16-S.t*5,v*1.5+4);if(abs(v)>.55+g*.5||g<s*.62-.12)return null;return g>.72?[SEA[4],.5]:v<-.1?[SEA[3],.35]:g>.42?[SEA[2],.35]:[SEA[1],.35]},{s0:a/n,s1:b/n,bare:1,sep:front})}}
function swim(S,front,at,r=1){for(let k=0;k<2;k++){const a=at+k*PI+.0,[,,z]=orbit(S,a),head=path(S,a,20),tail=path(S,a+.7,44,34);water(S,tail,front,2.7*r);koi(S,head,k,1.08+.14*sin(a),front)}}
function falls(S,a,T){const cx=14,w=19*a;S.air(S.scan(cx-w-3,-55,cx+w+3,39,(x,y)=>{const e=(w-abs(x-cx))+noise(y*.13-T*9,x>cx?3:9)*4-2;if(e<0||y>-56+T*170)return null;const g=noise(x*.62,y*.085-T*8.5),h=noise(x*1.4+40,y*.16-T*13);if(e<1.4)return[SEA[4],.5];return g*.65+h*.35>.66?[SEA[4],.35]:g>.52?[SEA[3],.25]:g>.3?[SEA[2],.2]:g>.16?[SEA[1],.2]:[SEA[0],.2]}));
  S.air(S.scan(cx-w-10,26,cx+w+10,39,(x,y)=>{const n=noise(x*.28+T*2,y*.35+T*5),q=1-abs(x-cx)/(w+10);return n*q>(39-y)/15*.75?[n>.62?SEA[4]:SEA[3],.3]:null}))}
// ---- the dragon: the way it flies (x, y, 1 = in front of the student), and the part of it that its body fills
const WAY=curve([[70,-64,0],[52,-44,0],[22,-36,0],[-10,-30,0],[-31,-12,0],[-33,10,0],[-17,27,1],[10,32,1],[36,26,1],[46,8,0],[34,-9,0],[8,-13,0],[-13,-22,0],[-12,-38,0],[4,-42,0],[18,-36,0]],12),SKY=['#0d1c5a','#1c4bb4','#3a94ee','#8bdcff','#f2ffff'],GOLD=['#7a4410','#d08a1e','#ffcf4a','#fff6c0'];
const LEN=[0];for(let i=1;i<WAY.length;i++)LEN.push(LEN[i-1]+hyp(WAY[i][0]-WAY[i-1][0],WAY[i][1]-WAY[i-1][1]));const ALL=LEN[LEN.length-1];
const onWay=d=>{d=clamp(d,0,ALL);let i=1;while(i<LEN.length-1&&LEN[i]<d)i++;const k=(d-LEN[i-1])/(LEN[i]-LEN[i-1]);return[mix(WAY[i-1][0],WAY[i][0],k),mix(WAY[i-1][1],WAY[i][1],k),WAY[i][2]>.5?1:0]};
function dragon(S,T,front){const head=ALL*ease(span(T,0,1.9)),size=196,gone=span(T,3.5,4.4),n=98,p=[];
  for(let i=0;i<=n;i++){const d=head-size*i/n;if(d<-1)break;const q=onWay(d),w=sin(S.t*5-i*.16)*1.3;q[1]+=w;p.push(q)}if(p.length<6)return;
  const w=s=>s<.05?4:s<.5?mix(4.2,5.4,sin(s*2*PI/2)):mix(5.4,.9,Math.pow((s-.5)/.5,1.1)),fade=(x,y)=>gone>0&&hash(x,y)<gone*1.15;
  for(const[a,b,f]of runs(p)){if(f!==front||b-a<1)continue;
    // legs with claws, and the white mane that streams off its back like foam
    for(let i=a;i<=b;i+=3){const s=i/n;if(s<.03||s>.93)continue;const[x,y]=p[i],[X,Y]=p[Math.max(0,i-1)],h=Math.atan2(Y-y,X-x)/rad,L=(4+4.6*hash(i,2))*(1-s*.5),o=turn([[0,w(s)-.8]],[x,y],h)[0];S.poly(turn([[-1.8,0],[-L*1.05,L*.72+sin(S.t*8+i)*.8],[1.8,.4]],o,h),(q,r)=>fade(q,r)?null:[(q+r)%3?SKY[4]:SKY[3],.35])}
    for(const m of[24,58])if(m>=a&&m<=b&&m<p.length){const[x,y]=p[m],[X,Y]=p[m-1],h=Math.atan2(Y-y,X-x)/rad,o=turn([[0,-3]],[x,y],h)[0],k=turn([[-3,-5.4]],o,h)[0],e=turn([[3.4,-8.6-sin(S.t*6+m)]],o,h)[0];for(const[u,v,r]of[[o,k,2.2],[k,e,1.6]])S.tube([[...u,r],[...v,r*.8]],(s,v,l,q,r)=>fade(q,r)?null:l>.2?SKY[3]:l>-.4?SKY[2]:SKY[1]);S.part([[e[0]+1,e[1]],[e[0]+2,e[1]+1],[e[0],e[1]+1],[e[0],e[1]+2],[e[0]-1,e[1]+1]].map(q=>[...q,GOLD[3]]))}
    S.tube(p.slice(a,b+1).map(([x,y],i)=>[x,y,w((a+i)/n)]),(s,v,l,x,y)=>{if(fade(x,y))return null;const u=s*n*2;
      if(v>.4){return u%4<1.1?GOLD[1]:v>.78?GOLD[2]:GOLD[3]} // the belly, in plates
      const r=(u+(Math.round(v*3)&1?2:0))%4;return v<-.8?[SKY[4],.4]:r<1?(l>0?SKY[1]:SKY[0]):r<2?(l>.1?SKY[3]:SKY[2]):l>.1?SKY[2]:SKY[1]},{s0:a/n,s1:b/n})}
  const[hx,hy,hz]=p[0];if(hz===front){const[ax,ay]=p[4],end=span(T,1.7,2),h=mix(Math.atan2(hy-ay,hx-ax)/rad,8,end),flip=h>90||h<-90,H=flip?180+h:h,o=[hx,hy],M=f=>f.map(([x,y])=>[flip?-x:x,y]),jaw=26*ease(span(T,2,2.25))*(1-ease(span(T,3.1,3.4)))+4,z=1.08,g=(p,f,op)=>S.poly(turn(M(p),o,H,z),(x,y)=>fade(x,y)?null:typeof f==='function'?f(x,y):f,op);
    for(let i=0;i<7;i++){const a=150+i*15,L=13-abs(i-3)*1.4,q=turn([[0,-2.4],[L,sin(S.t*7+i)*1.4],[0,2.4]],[-4+i*.3,3-i*1.7],a);g(q,(x,y)=>(x+y)%2?[SKY[4],.4]:[SKY[3],.4])}
    g(turn([[-3,-1.5],[6,-1],[15,-.5],[17,1.6],[8,3.6],[-1,3.4]],[1,4],jaw),(x,y)=>SKY[2]);g(turn([[2,-2],[13,-1.6],[14,-.3],[2,.4]],[1,4],jaw),'#c8283c');for(const k of[6,10,14])g(turn([[k,-3.4],[k+1.2,-1],[k-1,-1]],[1,4],jaw),'#ffffff');
    g([[-9,-4],[-5,-8],[1,-9],[6,-7],[10,-4.6],[17,-5],[21,-2.6],[21,.4],[14,2],[5,3.6],[-2,7],[-8,5]],(x,y)=>{const v=(y-hy)/z+(noise(x*.55,y*.55)-.5)*2.6-(x-hx)*(flip?-.06:.06),q=(Math.round(x)+Math.round(y)*2)%4===0?.9:0;return v+q<-5.6?SKY[3]:v+q<-1.6?SKY[2]:v+q<1.6?SKY[1]:SKY[0]});g([[9,-4.6],[17,-5.2],[20,-3.6],[13,-3.2]],[SKY[3],.2]);g([[17.4,-4.4],[19.4,-3.4],[18.6,-2.2],[17.2,-3]],SKY[0]);
    for(const k of[9,13,17])g([[k-1,1.4],[k+1.3,1.2],[k+.3,4.6]],'#ffffff');
    for(const d of[0,3.4])S.tube(turn(M([[-3+d,-7],[-9+d,-13],[-17+d,-15],[-22+d,-13]]),o,H,z).map((q,i)=>[...q,[1.7,1.6,1.1,.5][i]]),(s,v,l,x,y)=>fade(x,y)?null:l>0?GOLD[3]:GOLD[2]);
    g([[3,-4.6],[7.6,-3.6],[7,-1.8],[3.4,-2.4]],['#ffe45a',1.5]);g([[5.6,-4.2],[6.9,-3.8],[6.4,-1.9],[5.4,-2.2]],'#a3101e');g([[1.6,-6.4],[8.4,-4.6],[8,-3.4],[2,-4.6]],SKY[0]);
    for(const e of[0,1]){const q=M([[19,-1+e*2]])[0],w=curve([q,[q[0]+(flip?-6:6),q[1]-3+e*7+sin(S.t*5+e)*1.5],[q[0]+(flip?-9:9),q[1]-8+e*17+sin(S.t*5+1)*2.5],[q[0]+(flip?-3:3),q[1]-14+e*28+sin(S.t*5+2+e)*3]],26);S.air(turn(w,o,H,z).filter(([x,y])=>!fade(Math.round(x),Math.round(y))).map(([x,y])=>[x,y,SKY[4],.7]))}
    if(T>2.05&&T<3.4){const m=turn(M([[20,5]]),o,H,z)[0];for(let i=0;i<3;i++){const q=((T-2.05)*1.7-i*.28);if(q<=0||q>1)continue;const r=q*58;S.air(S.scan(m[0]-4,m[1]-r,m[0]+r+2,m[1]+r,(x,y)=>{const d=hyp(x-m[0],y-m[1]),a=Math.atan2(y-m[1],x-m[0]);if(abs(a-.12)>.62)return null;const e=(r-d)/(4*(1-q)+1);return e<0||e>1||noise(a*9+i*4,q*6)<q*.7?null:e<.35?[SEA[4],1]:[SEA[3],1]}),{under:1})}S.lamp(m[0]+10,m[1]+4,46,'#4aa8ff',.5)}}}
module.exports={key:'koi',name:['Dragon Gate Koi','登竜門の鯉'],LOOP,secs:8.4,look:{style:'short',hair:'black',outfit:'gakuran',weapon:'katana'},
  back(S){const T=S.u<0?-1:S.u*this.secs,w=-S.t*2*PI/LOOP;if(T<0){swim(S,0,w);return}
    S.dim=ease(span(T,.2,1))*(1-ease(span(T,7.2,8.2)));const up=T>1.5&&T<7.3;
    const f=ease(span(T,.9,1.4))*(1-ease(span(T,3.3,3.8)));if(f>0){falls(S,f,T);S.lamp(14,34,44,'#2f7fe6',.4*f)}
    for(let k=0;k<2;k++){const q=span(T,1.5+k*.42,2.75+k*.42);if(q>0&&q<1){const y=30-Math.pow(q,1.25)*96,p=Array.from({length:23},(_,i)=>{const Y=y+i*.9;return[14+(k?6:-6)+sin(Y*.13+k*2)*4.5,Y,0]});koi(S,p,k,1.25,0);S.air(Array.from({length:12},(_,i)=>[p[8][0]+(hash(i,k)-.5)*15,y+6+hash(i,9)*20*(1+hash(Math.floor(T*14),i)),SEA[4],.6]))}}
    S.flash=.7*Math.max(0,1-abs(T-3.3)/.12);if(T>3)S.lamp(20,-50,70,'#9fe8ff',.8*(1-ease(span(T,3.3,4.6))));
    if(T>3.2)dragon(S,T-3.2,0);if(!up)swim(S,0,w-(T<1.5?6*T*T*.5:0),1)},
  front(S){const T=S.u<0?-1:S.u*this.secs,w=-S.t*2*PI/LOOP;if(T<0||T<1.5||T>7.3)swim(S,1,w-(T>0&&T<1.5?6*T*T*.5:0));if(T>3.2)dragon(S,T-3.2,1);
    if(T>6.7&&T<7.9){const q=T-6.7;S.air(Array.from({length:70},(_,i)=>{const s=i/70,[x,y]=onWay(ALL-196*s),v=hash(i,4)*8;return[x+(hash(i,1)-.5)*8+(hash(i,8)-.5)*14*q,y-v*q+50*q*q*(.6+hash(i,6)),i%3?SEA[3]:SEA[4],.7]}).filter(p=>p[1]<38))}
    for(let i=0;i<8;i++){const q=(S.t/LOOP*4+hash(i,7))%1,a=w+.4+q*.8+(i%2)*PI,[x,y,z]=orbit(S,a);if(up_(T)||q>.8)continue;S.air([[x+(hash(i,3)-.5)*6,y+2-9*q+16*q*q,q<.4?SEA[4]:SEA[2],.6]],{under:z?0:1})}}};
const up_=T=>T>1.5&&T<7.3;
