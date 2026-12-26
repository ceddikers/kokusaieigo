'use strict';
// Mythic pet: mechawolf. White plate, a plasma mane, and a tail that is a blade of light. It can fold its legs away and fly.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,tone,sway}=M;
  const WH=['#5a6478','#9aa6bc','#dfe6f0','#ffffff'],GR=['#14171f','#262b38','#414959','#6a7488'],LI=['#163c0e','#3f9c14','#8cf02c','#d8ff86','#ffffff'],OR=['#8a2c10','#e8581c','#ffa04a'],PF=LI.slice(1),FAR=[GR[0],GR[0],GR[1],GR[2]];
  M.pet('mechawolf',{secs:4.2,small:.56,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T,br=small?0:sway(t,2.8,.5),q=B.sq;
    // special: it folds its legs, opens its wings and circles above the ground
    const f=T<0?0:ease(span(T,.1,.7))*(1-ease(span(T,3.1,3.8))),loop=T<0?0:ease(span(T,.9,2.9)),fx=f*sin(loop*2*PI)*13,up=(B.up+f*(15+9*sin(loop*PI)))*z,tilt=T<0?0:f*-cos(loop*2*PI)*.16,cs=cos(tilt),sn=sin(tilt);
    const p=(u,v)=>{const a=u-4.5,b=v+12;return[x+fx+(a*cs-b*sn)*z,y-up-12*z+(a*sn+b*cs)*z]},pl=(l,c,o)=>S.poly(l.map(([u,v])=>p(u,v)),c,o),tube=(l,r,w=0)=>M.tube(S,l.map(([u,v,e])=>[...p(u,v),max(.6,e*z)]),r,null,{},4);
    const jet=(u,v,h,w,a=180)=>{if(h>1)M.flame(S,...p(u,v),h*z,w*z,PF,u,a+tilt/rad)};
    if(!small)S.lamp(...p(-4,-14),26,LI[2],.3+.5*f);
    // the tail: a blade of light on a joint
    {const w=sin(t*2.6)*3*(1-f),a=[[-11,-14,2],[-15,-16,1.7],[-17,-19+w*.3,1.3]];tube(a,GR);const e=[-17,-19+w*.3],g=mix(-126,-172,f)+w*3,L=15+f*6;const c=cos(g*rad),s=sin(g*rad),l=[];for(let i=0;i<L;i+=.6)for(let d=-1.6;d<=1.6;d+=.5){const h=1.7*(1-i/L)+.2;if(abs(d)<=h)l.push([...p(e[0]+c*i-s*d,e[1]+s*i+c*d),abs(d)<.6?'#ffffff':LI[2],1])}S.air(l)}
    // the far wing and legs. A leg has a thigh, a shin and a foot; folding draws the foot up
    const wing=(s,far)=>{if(f<.05)return;const o=[far?1:-2,-17],g=(far?-64:-150)-sin(t*3)*4;for(let i=0;i<3;i++){const a=(g+(far?i*16:-i*17))*rad,L=(20-i*3.4)*f,c=cos(a),e=sin(a);pl([[o[0],o[1]],[o[0]+c*L*.5-e*2.6,o[1]+e*L*.5+c*2.6],[o[0]+c*L,o[1]+e*L],[o[0]+c*L*.5+e*2,o[1]+e*L*.5-c*2]],(X,Y)=>far?GR[2]:cyc(X+Y,7)<1.4?[LI[2],.9]:WH[3-(i>1?1:0)]);if(!small)jet(o[0]+c*L,o[1]+e*L,7,1.6,a/rad)}};
    wing(1,true);
    const st=B.run?sin(B.run*PI)*5:0,leg=(u,v,ft,back,r,g)=>{const F=[mix(ft,u+(back?-5:4),f),mix(-1.2,v+4,f)],K=back?[u-2.6,v+3.4]:[u+1.8,v+3.6],A=back?[mix(u-3.4,F[0],.4)-1.4,mix(v+6,F[1],f)]:[mix(K[0],F[0],.6)-.8,mix(v+6,F[1],f)];tube([[u,v,back?3.2:2.8],[...K,1.9],[...A,1.4],[...F,1.6]],r);pl([[F[0]-2,F[1]-1],[F[0]+1,F[1]-1.6],[F[0]+4,F[1]+.4],[F[0]+4,F[1]+1.4],[F[0]-2,F[1]+1.4]],g?WH[2]:GR[2]);if(g)M.dots(S,[[...p(K[0]+.5,K[1]).map(round),LI[3],.9]])};
    leg(7,-11,10+st,0,FAR);leg(-6,-11,-5-st,1,FAR);
    // the body: graphite inside, white plates outside, a slot of light along the side
    M.form(S,[['b',5,-13.6+br+q,6.6,6.4],['b',-7,-12.6+br*.6+q,5.6,5],['t',[[-7,-13+q,4.4],[5,-14+q,5]]]].map(s=>s),e=>GR[tone(e.l+.1)],{},[...p(0,0),z].map((v,i)=>v));
    leg(-9,-11,-8.5-st,1,GR,1);leg(3.6,-10,4.6+st,0,GR,1);
    pl([[-13,-15],[-9,-19],[-2,-18.4],[-3,-13],[-8,-10.6],[-12.4,-11]].map(([a,b])=>[a,b+q+br*.6]),(X,Y)=>{const[a,b]=p(-8,-14.6+q);return Y<b-2.4*z?WH[3]:X>a+4*z?WH[1]:WH[2]});
    pl([[-1,-18.6],[5,-21],[11,-17.6],[11,-12],[6,-7.8],[1,-11]].map(([a,b])=>[a,b+q+br]),(X,Y)=>{const[a,b]=p(5,-14.4+q);return hyp(X-a,Y-b)<1.9*z?[hyp(X-a,Y-b)<1?'#ffffff':LI[2],1]:Y<b-3*z?WH[3]:X>a+3.4*z?WH[1]:WH[2]});
    {const l=[];for(let i=0;i<8;i++)l.push([...p(-11+i,-13.6+q+br*.6).map(round),cyc(i*.13-t*1.5,1)<.4?'#ffffff':LI[2],.9]);S.part(l,{sep:0});S.part([[...p(-6,-17+q).map(round),OR[1]],[...p(-5,-17+q).map(round),OR[1]]],{sep:0})}
    // drives on the shoulders
    pl([[-4,-21],[3,-22],[4,-19],[-3,-18]].map(([a,b])=>[a,b+q+br]),(X,Y)=>GR[2]);jet(-4,-19.8+q,4+f*13+sin(t*20)*1.2,2);
    wing(-1,false);
    // the mane, the neck and the head
    if(!small||1)for(let i=0;i<4;i++){const u=5.4-i*1.6,v=-26+i*2.9;M.flame(S,...p(u,v+br+q),(10+i*.5+f*4)*z,2.7*z,PF,i,-148-i*7+tilt/rad)}
    tube([[6,-17+br+q,4],[10,-23+br+q,3.6]],GR);
    const h=[12,-25.4+br+q-(B.happy?1:0)],H=l=>l.map(([u,v])=>[h[0]+u,h[1]+v]),jaw=B.happy||T>.8&&T<2.6?1.6:0;
    pl(H([[1.6,-3],[3,-10.4],[5.4,-2.8]]),GR[2]);
    pl(H([[-1,2.4+jaw*.5],[7.6,3.4+jaw],[6.8,5+jaw],[1,5.2+jaw*.6]]),GR[1]);
    pl(H([[-6,-1],[-3.4,-5],[2.8,-5.6],[5.8,-2.4],[9.4,-1.4],[10,2],[7,3.8],[-1,4.6],[-6,3.4]]),(X,Y)=>{const[a,b]=p(...h);const u=(X-a)/z,v=(Y-b)/z;return v<-3.4?WH[3]:u>5&&v>1.6||v>2.8?WH[0]:u<-3?WH[1]:u>8.4&&v<1?GR[0]:WH[v<.2?3:2]});
    pl(H([[-4.6,-3],[-6.4,-12],[-.4,-4.4]]),(X,Y)=>X>p(h[0]-3.2,0)[0]?GR[1]:WH[3]);
    pl(H([[-.4,-5.4],[3,-7.6],[4.4,-4],[1,-3.2]]),OR[1]);
    const blink=!small&&cyc(t,4.7)<.14,[ex,ey]=p(h[0]+2.6,h[1]-.9).map(round);S.part([[ex-2,ey-1,GR[0]],[ex-1,ey-1,GR[0]],[ex,ey-1,GR[0]],[ex+1,ey,GR[0]],[ex-1,ey,blink?GR[0]:LI[2],blink?0:1],[ex,ey,blink?GR[0]:'#ffffff',blink?0:1],...(small?[]:[[ex+2,ey+1,GR[0]],[ex+1,ey+1,blink?GR[0]:LI[3],blink?0:1],[ex,ey+1,GR[0]]])],{sep:0});
    if(!small){M.motes(S,5,1.2,(i,g)=>[...p(-6+(hash(i,2)-.5)*20,-22-g*12),g<.4?'#ffffff':LI[2],1-g],{under:1});if(T>.6&&T<1.4){const g=span(T,.6,1.3);M.shock(S,x,y-1,out(g)*28,5,g,LI,.26,{under:1})}}
  }}}});
})();
