'use strict';
// Mythic pet: gryphcub, the cub of a storm gryphon. Snow-white head and golden beak, wings whose long feathers are swords, and thunder when it lands.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,cyc,sin,cos,abs,hyp,floor,round,max,min,tone,sway}=M;
  const ST=['#3a4260','#7e8aac','#c6d0e4','#ffffff'],VI=['#280c56','#6420d0','#a262ff','#dcc2ff','#ffffff'],GO=['#6e4614','#bc8226','#f4c04c','#fff0ac'],WH=['#8c8cb0','#c4c6e0','#eceefa','#ffffff'],LI=['#5c3e64','#9a72a0','#d0aed0','#f4e2f4'],FL=[LI[0],LI[0],LI[1],LI[2]],NV=['#0f0c1e','#1f1838','#362a5c','#58488c'];
  M.pet('gryphcub',{secs:4,small:.6,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T,q=B.sq,br=small?0:sway(t,2.9,.5);
    // special: up out of sight, and down again with the lightning
    let up=B.up,fly=B.up>1?.8:0,dive=0;if(T>=0){fly=ease(span(T,.1,.45))*(1-ease(span(T,2.7,3.2)));if(T<1.1)up=ease(span(T,.35,1.1))*58;else if(T<1.55)up=58;else if(T<1.75){dive=1;up=58*(1-Math.pow(span(T,1.55,1.75),1.5))}else up=0}const land=T>=1.75?1-span(T,1.75,2.1):0,sit=q+land*2.4;
    const p=(u,v)=>[x+(u-3)*z,y+(v-up)*z],tube=(l,r)=>M.tube(S,l.map(([u,v,e])=>[...p(u,v),max(.6,e*z)]),r,null,{},4);
    if(!small)S.lamp(...p(0,-14),24,VI[2],.3+fly*.4);
    // the tail of a lion
    {const w=sin(t*2.3)*2.4,l=[[-10,-11+sit,1.6],[-15,-9,1.4],[-19,-12+w*.4,1.2],[-20,-17+w,1.1]];tube(l,LI);for(const[a,b]of[[-120,7],[-80,7.4],[-45,6]])M.feather(S,p(-20,-16+w),a+w*5,b*z,4*z,[NV[1],NV[2],VI[1],VI[2]],{tip:[VI[3],VI[2]],glow:.6})}
    const wing=(far)=>{const fl=T>=0&&T<1.1&&fly>.3||B.up>1?sin(t*20)*34:sway(t,3,3),o=p(far?3:-1.5,-17.6+br+sit),open=max(fly,.32),n=6;for(let i=n-1;i>=0;i--){const h=i/(n-1),a=(far?mix(-104,-62,open):mix(-150,-122,open))+(far?1:-1)*h*mix(34,74,open)+(far?fl*.7:-fl)*open+(dive?(far?-50:-10):0),l=(23-h*9)*(far?.88:1)*mix(.8,1.05,open);
        M.feather(S,o,a,l*z,4.4*z,far?[ST[0],ST[0],ST[1],ST[2]]:ST,{tip:[VI[3],VI[2]],glow:.7})}for(let i=4;i>=0;i--){const a=(far?mix(-104,-62,open):mix(-150,-122,open))+(far?1:-1)*(i+.5)*mix(7,15,open)+(far?fl*.7:-fl)*open;M.feather(S,o,a,8.6*z,4.6*z,far?[NV[0],NV[0],NV[1],VI[0]]:[NV[1],VI[0],VI[1],VI[2]],{})}M.ball(S,o[0],o[1],3*z,2.8*z,far?[ST[0],ST[0],ST[1],ST[2]]:GO)};
    wing(true);
    const st=B.run?sin(B.run*PI)*5:0,air=up>3?1:0,leg=(u,v,f,back,r,claw)=>{const F=[mix(f,f-2,air),mix(-1.4,-3.4,air)],K=back?[u-1.6,v+4]:[u+1,v+4];tube([[u,v,back?4:2.9],[...K,2.3],[...F,1.9]],r);tube([[F[0]-.6,F[1]+.2,1.6],[F[0]+2.6,F[1]+.5,1.5]],claw?GO:r);if(!small)S.part([[...p(F[0]+3.8,F[1]+1).map(round),claw?GO[0]:'#ffffff'],[...p(F[0]+2,F[1]+1.2).map(round),claw?GO[0]:LI[0]]],{sep:0})};
    leg(6.4,-10+sit,9+st,0,[GO[0],GO[0],GO[1],GO[2]],1);leg(-5,-8+sit,-3.4-st,1,FL,0);
    M.form(S,[['b',-5.4,-11+br*.5+sit,6.8,6],['b',4,-13+br+sit,6.2,6.4],['t',[[-5,-11.6+sit,5.4],[4,-13+sit,5.6]]]],e=>{if(e.u>1.6+abs(cyc(e.v,3)-1.5)*1.1)return WH[tone(e.l+.2)];return LI[tone(e.l+.12)]},{},[...p(0,0),z]);
    leg(-7.6,-8+sit,-7-st*.8,1,LI,0);leg(4,-9.6+sit,5+st*.8,0,GO,1);
    // the ruff, the head, tufted ears
    const h=[9.6,-24+br+sit-(B.happy?1:0)],H=(u,v)=>p(h[0]+u,h[1]+v);for(const[a,l]of[[150,10],[128,10.6],[106,10],[84,8.6],[172,9]])M.feather(S,H(-1,1),a+sway(t,3,2,a),l*z,5*z,WH,{});
    for(const[a,l]of[[-128,9.6],[-146,8]])M.feather(S,H(-2.6,-3.6),a+(cyc(t,4)<.2?8:0),l*z,3.8*z,[NV[1],NV[2],VI[1],VI[2]],{tip:[VI[3],VI[2]],glow:.6});
    M.form(S,[['b',0,0,7.4,6.6]],e=>WH[tone(e.l+.26)],{},[...H(0,0),z]);
    for(const[a,l]of[[-104,8],[-82,7]])M.feather(S,H(.6,-4.6),a+sway(t,2.6,4),l*z,3.8*z,WH,{tip:[VI[3],VI[2]],glow:.4});
    const open=B.happy||fly>.5&&T>0?1.6:0;if(open)tube([[...sub(H(5,3.6+open),p),1.6],[...sub(H(8.4,4+open),p),.8]],[GO[0],GO[0],GO[1],GO[2]]);
    M.form(S,[['t',[[4.8,.6,3],[8.6,1.2,2.4],[11.2,3.4,.9]]]],e=>GO[tone(e.l+.2)],{},[...H(0,0),z]);if(!small)S.part([[...H(7.4,.4).map(round),GO[0]]],{sep:0});
    const blink=!small&&cyc(t,4.2)<.14,[ex,ey]=H(2.4,-.6).map(round);if(blink||B.happy)S.part([[ex-1,ey+(B.happy?1:0),NV[0]],[ex,ey,NV[0]],[ex+1,ey+(B.happy?1:0),NV[0]]],{sep:0});else S.part([[ex-1,ey-1,VI[0]],[ex,ey-1,VI[0]],[ex+1,ey-1,VI[0]],[ex,ey,'#ffffff'],[ex+1,ey,NV[0]],...(small?[]:[[ex-1,ey,NV[0]],[ex,ey+1,VI[2]],[ex+1,ey+1,VI[1]],[ex-1,ey+1,NV[0]]])],{sep:0});
    wing(false);
    if(small)return;const n=floor(t*8);if(hash(n,1)>.62||fly>.4&&T<1.2)M.bolt(S,p(-8+16*hash(n,2),-24),p(-14+22*hash(n,3),-8),n,VI[2],3);
    if(T>=1.55&&T<1.8)M.bolt(S,[x,-54],p(0,-20),floor(T*40),VI[3],8);
    if(T>=1.75&&T<3){const g=span(T,1.75,2.5),m_=floor(T*18);M.shock(S,x,y-1,out(g)*40,7,g,VI,.28,{under:1});S.flash=max(S.flash,.5*(1-span(T,1.75,1.95)));S.lamp(x,y-10,44,VI[2],1-g);if(T<2.4)for(const s of[-1,1])M.bolt(S,[x+s*5,y-2],[x+s*(18+14*hash(m_,s+3)),y-1-8*hash(m_,s+5)],m_+s,VI[2],5)}
  }}}});
  const sub=(P,p)=>{const o=p(0,0),q=p(1,1);return[(P[0]-o[0])/(q[0]-o[0]),(P[1]-o[1])/(q[1]-o[1])]};
})();
