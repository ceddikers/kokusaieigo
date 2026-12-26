'use strict';
// Mythic pet: voidcat, a panther cut out of the night sky. Its coat is a window into space, and a ring of burning matter turns round it.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,pow,heat,sway,space}=M;
  const AM=['#8a2410','#e4641a','#ffab3c','#ffe2a0','#ffffff'],IC=['#1c3c9c','#3f8cf0','#96d4ff','#e6f8ff','#ffffff'];
  M.pet('voidcat',{secs:3.6,small:.6,make(z0,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;let z=z0,up=B.up*z0,hole=0;
    // special: the floor opens, it drops in, and leaps out of a hole in the air
    if(T>=0){if(T<.35)up-=0;else if(T<.8){const q=span(T,.35,.8);up=6*sin(q*PI)*z0-26*q*q*z0;z=z0*(1-q*.75)}else if(T<1.5)z=0;else{const q=span(T,1.5,2.1);z=z0*min(1,.3+q);up=(1-q*q)*30*z0}hole=T<1.2?ease(span(T,.05,.35))*(1-ease(span(T,.85,1.2))):0}
    const sq=B.sq,br=small?0:sway(t,3.4,.5),run=B.run,at=[x,y-up,z],G=[x,y,z],blink=!small&&cyc(t,4.3)<.16,happy=B.happy;
    const cx=x-z0,cy=y-13*z0-(T>=0?0:up);
    const ring=(front)=>{if(T>=.3&&T<2.1)return;const R=21*z0,c=cos(-.32),s=sin(-.32),g=[];for(let i=0;i<190;i++){const a=i/190*2*PI,near=sin(a)>0;if(near!==front)continue;for(let j=0;j<(small?2:3);j++){const r=R-j*1.5*z0-1,u=cos(a)*r,v=sin(a)*r*.27,n=noise(a*3-t*2.6+j*9+30,j);if(n<.34+j*.08)continue;g.push([cx+u*c-v*s,cy+u*s+v*c,heat(u<0?IC:AM,clamp(n*1.15+(j?0:.15)),i,j),n])}}M.dots(S,g)};
    if(hole>0){M.dots(S,S.scan(x-20*hole,y-5,x+20*hole,y+5,(X,Y)=>{const d=hyp((X-x)/(19*hole),(Y-y+1)/(4.6*hole));return d>1?null:d>.8?[AM[3],1]:d>.62?[AM[1],.9]:['#04020a',0]}))}
    if(T>=1.25&&T<2.3){const q=ease(span(T,1.25,1.5))*(1-ease(span(T,1.9,2.3))),Y0=y-40*z0;M.dots(S,S.scan(x-17,Y0-5,x+17,Y0+5,(X,Y)=>{const d=hyp((X-x)/(17*q+.1),(Y-Y0)/(4.4*q+.1));return d>1?null:d>.78?[IC[4],1]:d>.6?[IC[1],.9]:['#04020a',0]}))}
    if(z<=.08)return;
    ring(false);
    const coat=e=>{if(e.top)return[e.u>4?AM[2]:IC[2],.8];if(e.left&&!e.bot)return[IC[1],.5];if(e.bot||e.right)return'#05030d';const c=space(e.x,e.y,t*.5);return e.l<-.35&&c[0]!=='#ffffff'?['#0b0720',0]:c};
    // the tail: a plume of nebula that comes apart into stars
    const w=t*2.1,tail=M.curve([[-11,-12,2],[-17,-11-br,2.3],[-21.5+sin(w)*1,-17,3],[-20+sin(w-.7)*2,-24,3.4],[-14+sin(w-1.3)*3,-29,2.4],[-10+sin(w-1.8)*3.6,-28,.8]],4);
    M.form(S,[['t',tail]],e=>{const q=span(-e.v,14,30),n=noise(e.x*.4,e.y*.4-t*2);if(n<q*.62-.12)return null;return e.left||e.top?[IC[q>.5?3:2],.9]:n>.56?['#b48cff',.8]:n>.38?['#6a44c8',.5]:['#33206e',.3]},{},at);
    if(!small)M.motes(S,7,1.7,(i,q)=>[at[0]+(-14+(hash(i,2)-.5)*12+sin(q*5+i)*2)*z,at[1]+(-26-q*13)*z,q<.5?'#ffffff':i%2?'#b48cff':IC[2],1-q],{under:1});
    // far legs, body, near legs: a cat that stands ready
    const st=run?sin(run*PI)*5:0,leg=(u,v,f,l,far)=>[['t',[[u,v,far?2.4:3],[u+(l||0)*.5+.6,v+5,far?1.9:2.2],[f,-1.4,1.8]]],['b',f+1,-1.2,2.5,1.5]];
    M.form(S,[...leg(8,-9,10+st,0,1),...leg(-5,-9,-3-st,-2,1)],e=>e.top||e.left?IC[0]:'#0b0720',{},at);
    const hx=11.5,hy=-21+br-(happy?1:0)+sq;
    M.form(S,[['b',-6,-11.5+br*.4+sq,8.2,6.4],['b',4,-12.5+br*.7+sq,7,6.6],['t',[[-6,-12+sq,6],[4,-13+sq,6]]],['t',[[5,-15+br+sq,5],[hx-1.5,hy+2,5]]],['b',-9,-9,5.6,5.6],...leg(-10,-7,-9.5-st*.7,-2),...leg(5,-9,5.5+st)],coat,{},at);
    // head: two ears, the face in front of them
    for(const[a,b,far]of[[hx+3.2,hy-4,1],[hx-3.6,hy-4,0]]){const tw=!small&&!far&&cyc(t,5.1)<.2?1:0;S.poly(M.seat(at,[[a-3,b+1.4],[a-1.2+(far?.8:-1)-tw,b-6.4],[a+2.8,b+.8]]),(X,Y)=>X<at[0]+(a-.8)*z?[IC[far?1:2],.5]:X>at[0]+(a+.9)*z?'#0b0720':['#e4641a',.5])}
    M.form(S,[['b',hx,hy,7.6,6.3],['b',hx+4.6,hy+2.4,3.6,2.7,2]],e=>e.top?[IC[3],.9]:e.left?[IC[1],.6]:e.right||e.bot?['#33206e',.3]:e.l<-.2?'#0b0720':e.l>.4?'#33206e':'#1a0f44',{},at);
    const P=(u,v)=>[round(at[0]+(hx+u)*z),round(at[1]+(hy+v)*z)],dot=(l,g=1)=>M.dots(S,l.map(([u,v,c,q=g])=>[...P(u,v),c,q]));
    if(blink||happy){const u=happy?-1:0;for(const a of[.6,5.6]){const[X,Y]=P(a,.6);M.dots(S,[[X-1,Y+(happy?0:0),AM[2],1],[X,Y+u,AM[3],1],[X+1,Y+(happy?0:0),AM[2],1]])}}
    else for(const a of[.4,5.4]){const[X,Y]=P(a,-.4);S.part([[X,Y-1,AM[3]],[X+1,Y-1,AM[2]],[X,Y,AM[2],1],[X+1,Y,'#04020a'],[X,Y+1,AM[1],1],[X+1,Y+1,AM[2],1],...(small?[]:[[X-1,Y-2,AM[1],1],[X-1,Y-1,AM[2],1],[X-1,Y,AM[2],1],[X,Y-2,AM[2],1],[X+1,Y-2,AM[1],1],[X-1,Y+1,AM[1],1],[X,Y-1,'#ffffff',1]])],{sep:0})}
    dot([[7.6,1.6,'#ffb0c4',0]]);if(!small)dot([[6.6,3.6,IC[2],.4],[5.6,3.4,IC[1],.3],[-2.2,3,AM[2],.5],[-3.4,3.8,AM[1],.5]]);
    // a small star on the forehead, and the near half of the ring
    {const[X,Y]=P(1.6,-3.6);if(small)M.dots(S,[[X,Y,'#ffffff',1]]);else M.glint(S,X,Y,IC[2])}
    ring(true);
    if(T>=1.95&&T<2.7){const q=span(T,1.95,2.7);M.shock(S,x,y-1,out(q)*30,6,q,AM,.26,{under:1})}
  }}}});
})();
