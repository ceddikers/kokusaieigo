'use strict';
// Mythic pet: lilyoni, a very small oni with a very big club. Two gold horns, a flower in white hair, a black happi coat with a red hem.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,cyc,sin,cos,abs,hyp,floor,round,max,min,tone,sway}=M;
  const BL=['#0c0709','#1e1116','#38222b','#6e4854'],CR=['#5a0614','#ae0e26','#f22e40','#ff9288','#fff0e6'],GO=['#7a4a14','#c88a2c','#ffd060','#fff2b8'],SK=['#a83c34','#de6a50','#ff9a74','#ffc49c'],HA=['#9a8ea8','#cfc6dc','#f2eef8','#ffffff'];
  M.pet('lilyoni',{secs:4,small:.56,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T,q=B.sq,br=small?0:sway(t,2.6,.5);
    // special: it whirls the club until the petals fly, leaps, and strikes the ground
    const whirl=T<0?0:span(T,.1,.3)*(1-span(T,1.45,1.5)),leap=T<0?0:T<1.45?0:sin(span(T,1.45,2.05)*PI)*16,hit=T>=2.05?1-span(T,2.9,3.5):0,air=T>=1.45&&T<2.05,Y=y-(B.up+leap+whirl*2)*z,p=(u,v)=>[x+u*z,Y+v*z],lean=T>=2.05?span(T,2.05,2.1)*(1-ease(span(T,2.9,3.4)))*3:0;
    const tube=(l,r)=>M.tube(S,l.map(([u,v,e])=>[...p(u,v),max(.6,e*z)]),r,null,{},4);
    // the club: iron, eight-sided, with gold studs. a: its direction from the hand
    const wa=T*22,rest=-108+sway(t,2.6,2)+(B.happy?-10*sin(t*9):0),a=whirl>0?wa*180/PI:air?mix(-150,30,ease(span(T,1.75,2.05))):T>=2.05?mix(30,-108,ease(span(T,2.8,3.5))):rest,back=!whirl&&!air&&T<2.05||T>3.3,hx=back?-9.6:9.5,hy=-10+br-(whirl?6:0)+(B.happy?-2:0);
    const club=()=>{const[hx_,hy_]=p(hx,hy),c=cos(a*rad),s=sin(a*rad),L=27;S.part(S.scan(hx_-(L+5)*z,hy_-(L+5)*z,hx_+(L+5)*z,hy_+(L+5)*z,(X,V)=>{const dx=(X-hx_)/z,dy=(V-hy_)/z,g=dx*c+dy*s,d=-dx*s+dy*c;if(g<-5||g>L)return null;if(g<-3.4)return abs(d)<1.9?GO[d<0?3:1]:null;if(g<5)return abs(d)<1.25?(cyc(g+d,2.6)<1.1?CR[2]:BL[1]):null;const w=2+(g-5)/(L-5)*2.7;if(abs(d)>w)return null;if(g<6.4||g>L-1.4)return GO[d<0?3:1];const u=cyc(g,5.2),row=floor(g/5.2)%2;if(u<1.9&&abs(abs(d)-(row?0:w*.62))<1)return u<.9?GO[3]:GO[1];const l=d*(-s*.5+c*.86)*-1;return BL[l>w*.3?3:l>-w*.35?2:1]}))};
    if(whirl>0){for(let i=1;i<8;i++){const b=wa-i*.3,l=[];for(let r=9;r<27;r+=.8)l.push([...p(hx+cos(b)*r,hy+sin(b)*r),i<3?CR[3]:CR[2],.8*(1-i/9)]);M.dots(S,l.filter((_,j)=>(j+i)%2),{under:1})}}
    if(back)club();
    // sandals and legs
    const st=B.run?sin(B.run*PI)*4:0;for(const[f,r]of[[4.2+st,[SK[0],SK[0],SK[1],SK[2]]],[-3.8-st,SK]]){tube([[f*.8,-7+q,2.4],[f,-2.4,2.1]],r);tube([[f-1,-1,1.5],[f+2.4,-1,1.4]],BL);if(!small)S.part([[...p(f+1,-2).map(round),CR[2]]],{sep:0})}
    // the far arm, the coat, the near arm
    const F2=whirl>0?[8,-15]:back?[-9.6,-11.4+br+(B.happy?-2:0)]:[-9.4,-9.4+br];
    M.form(S,[['b',0,-9.4+q*.6,6.8,5.6],['t',[[0,-14+q,4.6],[0,-8+q,6.4]]]],e=>e.v>-5.4?CR[max(1,tone(e.l+.3))]:e.v>-6.6?GO[2]:abs(e.u-1.4)<1.1?(e.v<-12?SK[2]:CR[2]):abs(e.u-1.4)<2.1?GO[1]:hyp(e.u+3.2,e.v+9.6)<1.7?[CR[2],.4]:BL[tone(e.l+.1)],{},p(0,0).concat(z));
    tube([[-6,-13+q+br,2.5],[-8.6,-11.6+br+(F2[1]+9)*.4,2.9],[F2[0],F2[1],2.6]],BL);M.ball(S,...p(F2[0]-.4,F2[1]+1.6),2*z,1.9*z,SK);
    // the head: white hair all over the place, a flower, horns
    const hy0=-20.4+br+q+lean*.4,H=(u,v)=>p(.6+u+lean*.4,hy0+v);
    for(const[a1,l,w]of[[196,13,6],[170,14,6.4],[142,13,6],[222,12,5.4],[118,10,5]])M.feather(S,H(-1,0),a1+sway(t,2.8,3,a1),l*z,w*z,HA,{});
    M.form(S,[['b',0,0,8.4,7.6]],e=>SK[tone(e.l+.24)],{},[...H(0,0),z]);
    for(const[u,v,a1,l,w]of[[-5.6,-3,-128,8,5],[-2.6,-5,-104,8,5],[1,-5.6,-82,7.6,5],[4.4,-4.8,-58,7,4.6],[-6.6,1,160,7,5]])M.feather(S,H(u,v),a1+sway(t,3,3,u),l*z,w*z,HA,{});
    M.form(S,[['b',-.4,-4.4,7.8,3.8],['t',[[-7,-2,2.2],[-7.4,3,1.4]]],['t',[[-3.4,-3,2.4],[-2.6,-.4,.8]]],['t',[[1.6,-3,2.4],[2.4,-.6,.8]]],['t',[[6,-3,1.8],[7,1.6,.8]]]],e=>HA[tone(e.l+.2)],{},[...H(0,0),z]);
    for(const s of[-1,1])M.tube(S,[[...H(.8+s*3.6,-6.6),1.8*z],[...H(.8+s*5,-9.6),1.4*z],[...H(.8+s*4.6,-13),.6]],GO);
    M.lily(S,...H(8.4,-5.4),(small?4:5)*z,1,20,t,{snug:1,g:.6,petals:5});{const[a1,b1]=H(8.4,-5.4);S.part([[a1,b1,GO[3],1],[a1+1,b1,GO[2],1]],{sep:0})}
    // the face: big eyes, one fang, red cheeks
    const blink=!small&&cyc(t,3.6)<.14,happy=B.happy||hit>.1,cross=whirl>0||air;for(const s of[-1,1]){const[ex,ey]=H(1.6+s*3.3,1.4).map(round);if(blink||happy)S.part([[ex-1,ey+(happy?1:0),BL[0]],[ex,ey,BL[0]],[ex+1,ey+(happy?1:0),BL[0]]],{sep:0});else S.part([[ex,ey-1,BL[0]],[ex+1,ey-1,BL[0]],[ex,ey,'#ffffff'],[ex+1,ey,BL[0]],[ex,ey+1,CR[1]],[ex+1,ey+1,CR[2]],...(cross&&!small?[[ex-s,ey-2,BL[0]],[ex+1-s*0,ey-2,BL[0]]]:[])],{sep:0})}
    if(!small){const[a1,b1]=H(2.2,4.4).map(round);S.part([[a1-1,b1,BL[0]],[a1,b1,BL[0]],[a1+1,b1,BL[0]],...(happy?[[a1-1,b1+1,CR[1]],[a1,b1+1,CR[2]]]:[]),[a1+1,b1+1,'#ffffff'],[a1-5,b1-1,CR[2]],[a1-4,b1-1,CR[2]],[a1+4,b1-1,CR[2]]],{sep:0})}
    if(!back)club();{const nx=back?7.6:hx,ny=back?-8.4+br+(B.happy?-6:0):hy;tube([[5.4,-13+q+br,2.4],[7.4,-11.4+br-(whirl?2:0),2.5],[nx,ny,2]],BL);M.ball(S,...p(nx,ny+(back?1:0)),2.1*z,2*z,SK)}
    if(whirl>0||T>=2.05&&T<3.4)for(let i=0;i<14;i++){const g=T<2?cyc(T*1.4+hash(i,1),1):span(T,2.05,3.1+hash(i,2)*.3);if(g>=1)continue;const b=i*2.4+T*(T<2?6:1),r=T<2?10+g*20:out(g)*(16+12*hash(i,3)),X=x+(T<2?hx*z:14)+cos(b)*r,V=(T<2?Y-14:y-2)+sin(b)*r*(T<2?.9:.5)-(T<2?0:sin(g*PI)*16);S.air([[X,V,CR[2],.8],[X+1,V,CR[3],.8],[X-1,V+1,CR[1],.6]])}
    if(T>=2.05&&T<3){const g=span(T,2.05,2.8),X=x+20*z;M.shock(S,X,y,out(g)*30,6,g,CR,.28,{under:1});S.flash=max(S.flash,.3*(1-span(T,2.05,2.2)))}
    if(hit>.05&&T>2.05){const X=x+20*z;for(const[i,s]of[-1,1,.3].entries())S.part(M.ln([X,y],[X+s*11*hit,y+1-(i===2?0:1)],CR[3]),{sep:0,bare:1});if(T<3.6)M.lily(S,X,y-6*hit,8*hit,hit,10,t,{snug:1,g:1,petals:7})}
  }}}});
})();
