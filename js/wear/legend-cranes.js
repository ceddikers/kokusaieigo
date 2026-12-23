'use strict';
// The crane wings, for everyone in the class that wins the raid: long wings of folded white paper with gold creases and red ends, and three paper cranes
// that never stop circling them. A class folds a thousand cranes together to make a wish. Special: the wings burst into a flock that whirls around the
// student and folds itself into one giant crane.
(()=>{
const{PI,rad,clamp,mix,ease,out,back,span,hash,noise,turn}=LegendArt,SECS=7.4,sin=Math.sin,cos=Math.cos,abs=Math.abs,hyp=Math.hypot;
const LOOP=2.4,RAMP=[['#8f84bd','#c3bbe0','#ebe6f8','#ffffff'],['#a8764a','#e2b878','#ffe6ae','#fffdf2'],['#a04a34','#ea8c50','#ffc67e','#fff0c8'],['#8a2036','#de4a3c','#ff8a60','#ffd8b0'],['#561034','#ac2042','#e64658','#ff9f94']];
// one folded crane, facing left: far wing, tail, neck and beak, body, and the near wing in two folds. f: how high the wings are (1 up, -.7 down)
function crane(S,x,y,z,f,r,{flip=0,tilt=0,crown=0,glow=0}={}){const o=[x,y],P=(p,c)=>S.poly(turn(p.map(([a,b])=>[flip?-a:a,b]),o,flip?-tilt:tilt,z),glow?[c,glow]:c),h=f*9.5;
  P([[-2.6,0],[2,0],[-3.4,-h*.92-.5]],r[1]);P([[1,-.8],[4,1],[9,-6]],r[1]);P([[1.6,.6],[4,1],[9,-6]],r[2]);P([[-1,-1],[-4.2,1],[-7.8,-6.4],[-6.6,-6.6]],r[2]);P([[-3,1.2],[-4.4,1],[-7.8,-6.4]],r[1]);P([[-6.4,-7],[-7.9,-6.2],[-10.8,-3.8]],crown?'#ffd45e':r[3]);if(crown)P([[-6.2,-6.4],[-8,-6.3],[-7,-7.9]],'#ff3b48');
  P([[-4.4,.6],[0,-1.4],[4.4,.6],[0,3.6]],r[1]);P([[-4.4,.6],[4.4,.6],[0,3.6]],r[0]);P([[-3,.6],[.2,.8],[2.6,-h]],r[3]);P([[.2,.8],[3.4,.4],[2.6,-h]],r[2])}
// a small crane, three beats of its wings
const BIRD=[['......4......','......44.....','.....344.....','.44..3444....','4.34.33444..2','...34334443.2','...3433344322','....33333322.','....2222221..','.....2211....','......1......'],
 ['.............','.............','.............','.44..........','4.34........2','...34.44444.2','...3444433322','44433333322..','..3322222221.','.....2211....','......1......'],
 ['.............','.............','.44..........','4.34........2','...34......22','...34333.222.','....3333322..','....2344421..','....23443....','.....244.....','......4......']],BEATS=[0,1,2,1];
const bird=(S,x,y,c,flip,ph)=>{const r=RAMP[clamp(Math.floor(c*5),0,4)];S.put(BIRD[BEATS[Math.floor(S.t*9+ph*4)%4]],{1:r[0],2:r[1],3:r[2],4:[r[3],.2]},x-6,y-5,{},flip)};
// the wings: long folds of white paper, each a light and a dark half with a gold crease, red at the ends. [angle, length]
const NEAR=[[-206,23],[-187,33],[-168,41],[-149,46],[-131,47],[-114,42],[-98,33]],FAR=[[-20,22],[-37,30],[-54,34],[-71,31]];
const PAPER=['#8b84c4','#bdb8e4','#e4e2f8','#ffffff'],TIPS=['#7d1436','#bf2743','#ee4f4a','#ff8f78'];
const NUM=44,HOME=i=>{const[a,L]=i%4===3?FAR[(i>>2)%4]:NEAR[(i*3)%7];return[a,L*(.45+.55*hash(i,11)),i%4===3?1:0]};
let fit=1; // the small version's wings are shorter
const swing=(S,far)=>q=>(4+8*q)*sin(S.t*2*PI/LOOP-q*1.5)-S.lag*3.2*(far?-.6:1);
function wing(S,list,far,k,open){k*=fit;const o=[(far?17:11)+S.bx,21+S.by],sw=swing(S,far),pt=(a,d)=>{const q=d/47,A=(-90+(a+90)*open+(far?-1:1)*sw(q)*open)*rad;return[o[0]+cos(A)*d*k,o[1]+sin(A)*d*k+q*q*4]};
  const step=18,order=far?[0,1,2,3]:[0,1,6,2,5,3,4];for(const i of order){const[a,L]=list[i],e=far?-1:1,tip=pt(a,L),mid=pt(a,L*.5),up=pt(a+step*.5*e,L*.56),dn=pt(a-step*.5*e,L*.6),R=hyp(tip[0]-o[0],tip[1]-o[1]);
    const col=half=>(x,y)=>{const d=hyp(x-o[0],y-o[1])/R,red=d>.76+(half?.05:0),n=d<.32?-1:0;return red?TIPS[half?2+(d<.86?1:0):1]:PAPER[clamp((half?3:1)+n+(d>.62&&!half?1:0),0,3)]};
    S.poly([o,dn,tip],col(0));S.poly([o,up,tip],col(1),{sep:0});
    const c=[];for(let j=4;j<=Math.floor(R*.97);j++){const t=j/R;c.push([o[0]+(tip[0]-o[0])*t,o[1]+(tip[1]-o[1])*t,t>.76?'#ffe27a':'#e9b949',t>.76?.5:.15])}S.part(c,{sep:0})}}
  const place=(S,i,T)=>{const[a,d,far]=HOME(i),A=(a+(far?-1:1)*swing(S,far)(d/47))*rad,q=[(far?17:11)+S.bx+cos(A)*d,21+S.by+sin(A)*d];
    // out of the wings, round in a whirl, then in to where the giant one unfolds, and home again
    const dl=hash(i,5)*.4,go=ease(span(T,.7+dl,1.35+dl)),ga=Math.pow(span(T,2.75+dl*.7,3.45+dl*.7),2),home=ease(span(T,5.8+dl,6.5+dl)),an=hash(i,1)*2*PI+T*(3.2+hash(i,2)*1.2),r=(32+36*hash(i,3))*(1-ga),dp=sin(an);
    return{x:mix(mix(q[0],14+cos(an)*r,go),q[0],home),y:mix(mix(q[1],-6+dp*r*.32-34*(hash(i,4)-.4)*(1-ga)-ga*10,go),q[1],home),c:hash(i,6)*.98,flip:home>.05?far:dp<0?1:0,front:go>.4&&home<.1&&dp>.1?1:0,k:T>.72+dl&&T<3.45+dl*.7||T>5.7+dl&&T<6.5+dl?1:0}};
  const fly=(S,i,p)=>{if(p.k)bird(S,p.x,p.y,p.c,p.flip,hash(i,7))};
  const three=(S,front)=>{for(let i=0;i<3;i++){const a=S.t*2*PI/LOOP/2*1+i*2*PI/3,dp=sin(a);if((dp>.0?1:0)!==front)continue;bird(S,4+S.bx*.5+cos(a)*36,-6+S.by*.3+dp*5-6+i*3+sin(a*2+i)*2,[.45,.05,.95][i],dp>0?0:1,i*.3)}};
  LEGENDS.cranewings={secs:SECS,make(snug){let later=[];return{
    back(S){const T=S.T,all=[];later=[];fit=snug?.64:1;
    if(T>=0){S.flash=.7*Math.max(0,1-abs(T-3.72)/.1);const g=ease(span(T,3.5,3.9))*(1-ease(span(T,5.6,6)));if(g>0){S.lamp(14,-14,78,'#ffc27a',.6*g);
      // twelve rays of light turning behind it: [angle, length, half width]
      const rays=Array.from({length:12},(_,i)=>[(i/12*360+T*8+hash(i,3)*16)*rad,40+38*hash(i,1)+4*sin(T*5+i),.035+.05*hash(i,2)]);
      S.air(S.scan(-64,-54,92,48,(x,y)=>{if((x+y)%2)return null;const dx=x-14,dy=y+14,d=hyp(dx,dy);if(d<14||d>84)return null;const b=Math.atan2(dy,dx);for(const[a,L,w]of rays){if(d>L*g)continue;let q=b-a;q-=2*PI*Math.round(q/(2*PI));if(abs(q)<w)return[d<L*.6?'#ffe9b0':'#c8703a',.3]}return null}),{under:1})}}
    const fold=T<0?0:ease(span(T,.35,.75))*(1-ease(span(T,.75,1)))*.5,gone=T<0?0:span(T,.8,1.15)*(1-back(span(T,6.2,6.8)));if(gone<.98){wing(S,FAR,1,1-gone,1-fold);wing(S,NEAR,0,1-gone,1-fold)}
    if(T>=0)for(let i=0;i<NUM;i++)all.push([i,place(S,i,T)]);for(const q of all)q[1].front?later.push(q):fly(S,...q);
    // three cranes that never stop circling the wings
    if(!snug&&(T<.8||T>6.6))three(S,0);
    // the giant crane unfolds, rises and beats its wings twice
    if(T>3.6&&T<6){const u=back(span(T,3.6,4)),e=1-ease(span(T,5.55,5.95)),t=T-3.7,f=T<4?mix(-.3,1.1,u):.3+.85*cos((t-.3)*4.2);if(e>.05)crane(S,16+t*1.5,-9-t*2.2-3*(1-f)*-1,4.1*Math.min(1.08,.3+.7*u)*(e<1?.6+.4*e:1),f,e<.6?RAMP[2]:['#a9a0d4','#d9d2f0','#f4f0ff','#ffffff'],{flip:1,tilt:6*sin(t*4.2),crown:1,glow:.2+.5*(1-e)})}},
    front(S){const T=S.T;if(snug)return;for(const q of later)fly(S,...q);if(T<.8||T>6.6)three(S,1);
    for(let i=0;i<7;i++){const q=(S.t/LOOP+hash(i,3))%1,s=NEAR[i%7],x=11+cos(s[0]*rad)*s[1]-q*6,y=22+sin(s[0]*rad)*s[1]+q*20;if(q<.9)S.air([[x+sin(q*8+i)*2,y,q%.3<.15?'#fff2cc':'#ff8d62',.6]],{under:1})}
    if(T>5.6&&T<7)for(let i=0;i<50;i++){const t=T-5.6-hash(i,2)*.3;if(t<0||t>1.1)continue;S.air([[20+(hash(i,1)-.5)*80+sin(t*6+i)*3,-26+hash(i,4)*30+t*26,i%3?'#ffc67e':'#ffffff',1-t*.8]])}
    if(T>3.7&&T<4.5){const r=out((T-3.7)/.8)*70,a=1-(T-3.7)/.8;S.air(S.scan(14-r-2,-14-r-2,14+r+2,-14+r+2,(x,y)=>{const d=hyp(x-14,y+14),e=(r-d)/(1+4*a),an=Math.atan2(y+14,x-14);return e<0||e>1||noise(an*6+9,3)>a*1.5+.1?null:e<.35?['#ffffff',1]:e<.7?['#ffe9b0',1]:['#ff8d62',.8]}),{under:1})}}}}};
  WARDROBE.backs.cranewings=K=>LegendArt.snug('cranewings',K);
})();
