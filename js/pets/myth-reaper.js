'use strict';
// Mythic pet: bonepup, the youngest of the bone dragons. A heart of soul fire burns behind its ribs; now and then it falls to pieces, and thinks nothing of it.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,tone,sway}=M;
  const BV=['#0b0814','#1a1428','#30244a','#4c3c70'],BO=['#5a4a48','#98846c','#d6c49c','#fbf3d4'],JD=['#052a26','#0a6a4e','#1fcf86','#8affc0','#ffffff'],FI=JD.slice(1),FAR=[BO[0],BO[0],BO[1],BO[2]];
  M.pet('bonepup',{secs:4,small:.62,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T,q=B.sq,br=small?0:sway(t,3,.6);
    // special: it rattles, comes apart, and the fire gathers it up again
    const shake=T>=0&&T<.55?sin(T*60)*.9*T/.55:0,down=T<0?0:ease(span(T,.5,.85))*(1-ease(span(T,1.7,2.4))),fire=T<0?1:1-down*.55,roar=T<0?0:span(T,2.5,2.75)*(1-span(T,3.5,3.9));
    const at=(i,[u,v],lie)=>{const d=down>0?clamp(down*1.35-i*.05):0;return[x+(mix(u,lie[0],d)+shake*(i%2?1:-1))*z,y-(B.up*(1-d))*z+mix(v,lie[1],d)*z-(down>0&&T>1.5?sin(clamp(down)*PI)*4*z:0)]},
      tube=(i,p,lie,r=BO)=>{const o=at(i,[0,0],lie);M.tube(S,p.map(([u,v,w])=>[o[0]+u*z,o[1]+v*z,max(.6,w*z)]),r,null,{},4)},none=[0,0];
    if(!small)S.lamp(x+2,y-12,24,JD[2],.4*fire);
    // the far wing: two fingers of bone with fire between them
    const wing=(i,u,v,s,c,lie,ramp)=>{const o=at(i,[u,v],lie),a=(-118+sway(t,1.6,9)+(B.up>1||roar?sin(t*16)*20:0))*rad,p=(g,l)=>[o[0]+cos(a+g)*l*z*s,o[1]+sin(a+g)*l*z];if(down<.4)S.part(S.scan(o[0]-20*z,o[1]-20*z,o[0]+20*z,o[1]+12*z,(X,Y)=>{const dx=(X-o[0])*s/z,dy=(Y-o[1])/z,d=hyp(dx,dy),g=cyc(atan2(dy,dx)-a,2*PI)-2*PI,h=g<-PI?g+2*PI:g,w=-h;if(w<0||w>1.35)return null;const L=mix(17,11,w/1.35)*(1-.25*sin(cyc(w/.675,1)*PI)),n=noise(X*.3,Y*.3+t*3.5);if(d>L||d>L*.7&&n<(d/L-.7)*2)return null;return[JD[clamp(round(.6+d/L*2+(n-.5)*2.4),0,4)],.7]}),{sep:0,bare:1});
        for(const[g,l]of[[-1.35,11],[-.675,14],[0,17]])M.tube(S,[[...o,1.3*z],[...p(g,l*.5),1*z],[...p(g,l),.6]],ramp,null,{},3)};
    wing(1,2,-15,1,0,[-3,0],FAR);
    // the tail: a row of small bones and a flame at the end
    {const p=[];for(let i=0;i<8;i++){const a=i/7;p.push([-7-a*11-sin(a*3)*1.5,-6+sin(a*3.4)*3.4-a*a*9+sin(t*2.4-i*.6)*a*2.4])}p.forEach(([u,v],i)=>{const o=at(i,[u,v],[u*1.1,-1]);M.ball(S,o[0],o[1],mix(2.7,1.3,i/7)*z,mix(2.4,1.2,i/7)*z,BO)});const e=at(8,p[7],[-20,-1]);if(fire>.6)M.flame(S,e[0],e[1],9*z*fire,2.8*z,FI,2,-105)}
    // legs and body: ribs with a heart behind them
    const leg=(i,u,v,f,r,lie)=>tube(i,[[u,v,1.9],[u+.6,v+4,1.4],[f,-1.4,1.5],[f+3,-1,1.2]],lie,r);
    leg(2,5,-7,6.5,FAR,[4,1]);leg(3,-4,-7,-3.5,FAR,[-5,1]);
    const h=at(4,[1,-10+br*.5+q],[0,6]);if(down<.5){M.ball(S,h[0],h[1],5.8*z,5.2*z,JD,(X,Y,l,a,b)=>{const n=noise(X*.35,Y*.35+t*4),d=a*a+b*b;return d<.16*(1+.4*sin(t*5))?['#ffffff',1]:[JD[clamp(round(2.9-d*2.6+(n-.5)*2),0,3)],.8]},{sep:0,bare:1})}
    for(let i=0;i<4;i++){const u=-4.6+i*3.1;tube(5+i,[[u-.6,-15+br*.5+q,1.1],[u-1.9,-10.6+q,.9],[u-.2,-6+q,.8]],[u*.7,5])}
    {const p=[];for(let i=0;i<7;i++)p.push([-7+i*2.3,-14.4+br*.5+q-abs(i-3)*-.35-(i>4?(i-4)*1.2:0)]);p.forEach(([u,v],i)=>{const o=at(6+i%3,[u,v],[u*1.3,-1-(i%2)]);M.ball(S,o[0],o[1],1.9*z,1.8*z,BO)})}
    leg(4,-5.6,-6,-6.4,BO,[-7,1]);leg(5,4,-7,4,BO,[3,1]);
    wing(6,-1.5,-15,-1,0,[-8,1],BO);
    // the head: far too big for it, and proud of every horn
    const L=at(3,[8,-21.5+br+q-roar*2],[9,-5.4]),H=(u,v)=>[L[0]+u*z,L[1]+v*z],jaw=roar*3.4+(B.happy?1.2:0),T2=(p,r=BO)=>M.tube(S,p.map(([u,v,w])=>[...H(u,v),max(.6,w*z)]),r,null,{},4);
    T2([[1,-4,1.9],[-2,-9,1.6],[-6.6,-11.4,1],[-10,-10.6,.5]],FAR);
    T2([[-1,3.6,1.8],[4,5+jaw*.6,1.8],[9,4.4+jaw,1.1]],[BO[0],BO[1],BO[1],BO[2]]);if(roar>.1||B.happy)M.dots(S,[[...H(5,3.6),JD[2],1],[...H(6,3.6),JD[3],1],[...H(4,3.6),JD[2],1]]);
    M.form(S,[['b',0,0,7.4,6.6],['t',[[2,.8,4.6],[7,1.2,3.4],[10.4,1.4,2.5]]]],e=>e.bot||e.right&&e.u<8?BO[0]:BO[tone(e.l+.15)],{},[L[0],L[1],z]);
    T2([[-2.6,-3.6,2.1],[-6,-8.6,1.7],[-11,-10,1.1],[-14.4,-8,.5]]);T2([[-6,1,1.5],[-9.6,2.4,1],[-12,1.6,.5]]);
    const blink=!small&&cyc(t,4.1)<.14,E=H(1.6,-.2).map(round),N=H(10.4,-.4).map(round);
    if(blink||B.happy)S.part([[-2,1],[-1,0],[0,-1],[1,0],[2,1]].slice(small?1:0,small?4:5).map(([a,b])=>[E[0]+a,E[1]+(blink?0:b),BV[0]]),{sep:0});
    else{S.part(S.scan(E[0]-3,E[1]-3,E[0]+3,E[1]+3,(X,Y)=>{const d=hyp(X-E[0],(Y-E[1])*.9);return d>(small?1.9:2.9)?null:BV[0]}),{sep:0});const g=T>=0&&down>.3?0:1;if(g)M.dots(S,[[E[0],E[1],'#ffffff',1],[E[0]+1,E[1],JD[3],1],[E[0],E[1]+1,JD[2],1],...(small?[]:[[E[0]-1,E[1],JD[2],1],[E[0],E[1]-1,JD[3],1],[E[0]+1,E[1]-1,JD[2],1]])]);if(g&&!small)M.flame(S,E[0]-1,E[1]-2,6,1.7,FI,5,-128)}
    S.part([[N[0],N[1],BV[0]],...(small?[]:[[N[0]-3,N[1],BO[1]]])],{sep:0});S.part([[4.6,4],[7,4.1],[9.4,3.8]].slice(0,small?2:3).map(([a,b])=>[...H(a,b).map(round),'#ffffff']),{sep:0});
    if(roar>.05)for(let i=0;i<9;i++){const g=cyc(t*2.2+i/9,1),a=-1.35+hash(i,floor(t*2.2+i/9))*.5;M.flame(S,H(11,3)[0]+cos(a)*g*26*roar,H(11,3)[1]+sin(a)*g*26*roar,(4+g*8)*roar,1.4+g*3,FI,i,a/rad)}
    if(!small)M.motes(S,5,1.8,(i,g)=>[x+(hash(i,2)-.5)*26,y-12-g*20,g<.4?JD[3]:JD[2],1-g],{under:1});
  }}}});
})();
