'use strict';
// Mythic pet: prismfoal, a small winged horse of opal. Its mane and tail are a rainbow, and where it runs, the rainbow stays for a while.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,tone,sway}=M,RB=M.RB;
  const OP=['#8a86b8','#c6c4ea','#ebe8fb','#ffffff'],SV=['#45456a','#8488b0','#c4cbe6','#ffffff'],FAR=[SV[0],OP[0],OP[1],OP[2]],hue=k=>RB[cyc(floor(k),7)];
  M.pet('prismfoal',{secs:4.2,small:.6,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T,br=small?0:sway(t,3,.5),q=B.sq;
    // special: it gallops a great loop in the sky on a road of seven colours
    const way=u=>{const a=u*2*PI;return[x+sin(a)*21-2*sin(u*PI),y-(1-cos(a))*17.5]},go=T<0?0:ease(span(T,.35,2.7)),air=T>=0?span(T,.3,.6)*(1-span(T,2.6,2.8)):0,W=air?way(go):[x,y],tilt=air?-sin(go*2*PI)*.35*(go<.5?1:-1)*air:0;
    if(T>=.35&&T<4.1){const tail=ease(span(T,1.3,4.1)),l=[];for(let u=tail;u<go;u+=.0035){const[a,b]=way(u),[c,d]=way(u+.01),n=hyp(c-a,d-b)||1,nx=-(d-b)/n,ny=(c-a)/n;for(let j=0;j<7;j++)for(const e of[0,.55]){const o=(j+e)*1.25-4;if(u<tail+.16&&hash(round(u*300),j)>(u-tail)/.16)continue;l.push([a+nx*o,b-9+ny*o,RB[j][2],.8])}}M.dots(S,l,{under:0})}
    const cs=cos(tilt),sn=sin(tilt),up=B.up*z,p=(u,v)=>{const a=u-3.6,b=v+12;return[W[0]+(a*cs-b*sn)*z,W[1]-up-12*z+(a*sn+b*cs)*z]},tube=(l,r,o)=>M.tube(S,l.map(([u,v,e])=>[...p(u,v),max(.6,e*z)]),r,null,o||{},4),HAIR=small?{sep:0}:{};
    if(!small){S.lamp(...p(0,-14),24,RB[4][2],.22);S.lamp(...p(-8,-16),20,RB[0][2],.22)}
    const gal=air?sin(t*15):0,run=B.run?sin(B.run*PI):0,st=run*5;
    // the tail: seven strands
    for(let i=6;i>=0;i--){const w=sin(t*2.2-i*.5)*2+(air?sin(t*9-i)*1.6:0);tube([[-9,-14.6+q,1.5],[-13-i*.35,-17+i*.5,1.7],[-17-i*.35,-13+i*.8+w*.4,1.7],[-19.4+i*.55-air*3,-6.6+i*.45+w-air*5,.7]],hue(i+t*.5),HAIR)}
    // the far wing
    const wing=(far)=>{const fl=(air||B.up>1?sin(t*15)*30:sway(t,3.2,4)),o=p(far?2:-1,-17.4+br+q);for(let i=5;i>=0;i--){const a=(far?-72:-126)+(far?-1:-1)*i*(air?13:12)-fl*(far?.8:1)*.8+tilt/rad,l=(18-i*1.9)*(far?.85:1);M.feather(S,o,a,l*z,4.4*z,far?FAR:OP,{tip:[hue(i+t*.5)[2],hue(i+t*.5)[1]],glow:.7})}if(!far)M.ball(S,o[0],o[1],2.8*z,2.6*z,OP)};wing(true);
    // legs: slim, with silver hooves
    const leg=(u,v,f,back,r,ph)=>{const F=air?[f+(back?-3:4)+gal*ph*4,-4.5+abs(gal)*1.4]:[f,-1.2],K=back?[u-1.8,v+4]:[u+1,v+4];tube([[u,v,2.5],[...K,1.7],[mix(K[0],F[0],.7),mix(K[1],F[1],.62),1.15],[...F,1.5]],r);const[a,b]=p(F[0]+.5,F[1]+.4);S.part([[a-1,b,SV[2]],[a,b,SV[3]],[a+1,b,SV[1]],...(small?[]:[[a-1,b+1,SV[1]],[a,b+1,SV[2]],[a+1,b+1,SV[0]],[a+2,b+1,SV[0]]])])};
    leg(5.6,-10,7.6+st,0,FAR,1);leg(-5,-10,-4-st,1,FAR,-1);
    M.form(S,[['b',-4.6,-13+br*.6+q,6,5.3],['b',3.6,-13.4+br+q,5.4,5],['t',[[-4,-13.4+q,4.8],[3,-13.6+q,4.6]]],['t',[[4.6,-15+br+q,4],[8,-20+br+q,3.2],[9.4,-24+br+q,3]]]],e=>{const s=hash(floor(e.u*1.1)+40,floor(e.v*1.1)+40);return s>.93&&e.u<2?hue(s*90+t*.5)[3]:OP[tone(e.l+.2)]},{},[...p(0,0),z]);
    leg(-7.4,-10,-7-st*.8,1,OP,1);leg(3,-9.6,4+st*.8,0,OP,-1);wing(false);
    // the head
    const h=[10,-26+br+q-(B.happy?1:0)],H=(u,v)=>[h[0]+u,h[1]+v];tube([[...H(1.6,-3.4),1.6],[...H(2.4,-8),.6]],FAR);
    M.form(S,[['b',...H(0,0),5.3,4.7],['t',[[...H(1,.6),3.6],[...H(5.6,2.6),2.6]]],['b',...H(6.4,2.8),2.6,2.2]],e=>e.u>h[0]+5&&e.l<.1?'#f4c8e0':OP[tone(e.l+.22)],{},[...p(0,0),z]);
    tube([[...H(-1.4,-3.4),1.9],[...H(-2.4,-8.6),.7]],OP);
    // the mane, from the brow down the neck
    for(let i=0;i<6;i++){const w=sin(t*2.4-i*.6)*1.4+(air?-2:0);tube([[...H(1.4-i*1,-4.6+i*.9),1.4],[...H(-3-i*1.05,-4.4+i*2.1),1.8],[...H(-6.6-i*.7+w*.5-air*3,-.6+i*2.5+w),.7]],hue(i+t*.5+1),HAIR)}
    tube([[...H(1.6,-4.6),1.4],[...H(4.2,-3.4),1.2],[...H(4.6,-1.4),.5]],hue(t*.5));
    const blink=!small&&cyc(t,4.4)<.14,[ex,ey]=p(...H(2.4,.2)).map(round);if(blink||B.happy)S.part([[ex-1,ey+(B.happy?1:0),SV[0]],[ex,ey,SV[0]],[ex+1,ey+(B.happy?1:0),SV[0]]],{sep:0});else S.part([[ex,ey-1,'#ffffff'],[ex+1,ey-1,'#2c2350'],[ex,ey,'#2c2350'],[ex+1,ey,'#2c2350'],...(small?[]:[[ex,ey+1,RB[5][1]],[ex+1,ey+1,RB[6][1]],[ex-1,ey-1,'#2c2350']])],{sep:0});
    {const[a,b]=p(...H(7.8,2.4)).map(round);S.part([[a,b,OP[0]]],{sep:0});if(!small)S.part([[...p(...H(3.2,3)).map(round),'#ffb8d2'],[...p(...H(2.2,3)).map(round),'#ffb8d2']],{sep:0});const[c,d]=p(...H(3.4,-2.6));S.part([[c,d,'#ffffff',1]],{sep:0})}
    if(!small){M.motes(S,7,1.9,(i,g)=>[W[0]-16+hash(i,2)*24,W[1]-6-hash(i,3)*14-g*12,g<.4?'#ffffff':hue(i+2)[2],1-g],{under:1});if(cyc(t,1.7)<.4)M.glint(S,W[0]-14+20*hash(floor(t/1.7),4),W[1]-26+16*hash(floor(t/1.7),5),hue(floor(t))[2],cyc(t,1.7)>.1&&cyc(t,1.7)<.28?2:0)}
  }}}});
})();
