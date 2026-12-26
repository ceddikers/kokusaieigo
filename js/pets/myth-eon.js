'use strict';
// Mythic pet: clockowl, an owl of brass and ivory. Its eyes are two clocks, the works turn behind a window in its chest, and the key in its back never stops.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,tone,sway}=M;
  const IV=['#6b5a52','#a8957c','#e2d3b0','#fffbe6'],BR=['#4a2814','#8e5a20','#d99a34','#ffe07a'],TL=['#0a3a44','#127c80','#2fd6c4','#a8fff0','#ffffff'],NV=['#0d1230','#1b2552','#2f4080','#4f69b4'];
  M.pet('clockowl',{secs:3.6,small:.6,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: it winds up, rises on open wings, and strikes twelve
    const fly=T<0?0:ease(span(T,.35,.95))*(1-ease(span(T,2.5,3.1))),wind=T<0?0:span(T,0,.4)*(1-span(T,2.6,3.2)),open=max(fly,B.up>1?.75:0),flap=open*sin((T>=0?T:t)*17)*22,br=small?0:sway(t,3.2,.5);
    const Y=y-B.up*z-fly*17*z,at=[x,Y,z],p=(u,v)=>[x+u*z,Y+v*z],q=B.sq;
    if(fly>.1){const[cx,cy]=p(0,-16),R=23*fly;S.lamp(cx,cy,34,TL[2],fly*.7);const n=floor(span(T,.95,2.3)*12.99);for(let i=0;i<12;i++){const a=(i*30-90)*rad,X=cx+cos(a)*R,V=cy+sin(a)*R;i<n?M.glint(S,X,V,i%3?TL[2]:BR[3],i%3?0:1):M.dots(S,[[X,V,TL[1],.6]])}const a=(span(T,.95,2.3)*360-90)*rad,l=[];for(let r=15;r<R-2;r+=.7)l.push([cx+cos(a)*r,cy+sin(a)*r,TL[3],1]);M.dots(S,l)}
    // the key in its back
    {const[a,b]=p(-10.5,-14+q),w=cos(t*2.6+wind*T*14)*4*z,l=[];M.tube(S,[[a,b,1.1*z],[a-3.4*z,b-.6*z,1.1*z]],BR);for(const s of[-1,1])M.ball(S,a-4.6*z,b-.8*z+s*(abs(w)*.7+.7),1.9*z,max(1,abs(w)*.75),BR,(X,Y_)=>hyp(X-(a-4.6*z),Y_-(b-.8*z+s*(abs(w)*.7+.7)))<.8*z?0:null);}
    // tail and feet
    for(let i=0;i<3;i++)M.feather(S,p(-4+i*1.5,-6),118-i*13+br*3,11*z,5*z,[NV[0],NV[1],NV[2],BR[2]],{tip:[BR[3],BR[2]]});
    for(const f of[-3.6,4.4])S.part([[-1.6,0],[0,0],[1.6,0],[0,-1],[0,-2]].map(([u,v],i)=>{const[a,b]=p(f+u,0);return[round(a),(fly>.1||B.up>1?round(b)+1:round(y))+v,BR[i<1?3:i<3?2:1]]}));
    // the far wing, the body, the works, the near wing
    const wing=(s)=>{const o=p(s*8.4,-16.5+q),n=5;for(let i=0;i<n;i++){const rest=s<0?104-i*7:76+i*7,up=(s<0?205+i*26-60:-25-i*26+60),a=mix(rest,up+(s<0?flap:-flap),open)+br*(s<0?3:-3);M.feather(S,o,a,(open>.1?mix(13,20-i*1.6,open):14-i*1.4)*z,5.4*z,s<0?[BR[0],BR[1],BR[2],BR[3]]:[BR[0],BR[0],BR[1],BR[2]],{tip:open>.3?[TL[3],TL[2]]:[IV[3],IV[2]],glow:open>.3?.8:0})}M.ball(S,o[0],o[1]+z,3.6*z,3.8*z,IV)};
    wing(1);
    M.form(S,[['b',0,-11+q*.6,9.6+q*.5,11-q*.6]],e=>e.bot||e.right?IV[0]:abs(e.v+4.5)<.7||abs(e.v+18.5)<.6?BR[tone(e.l+.2)]:cyc(e.u*1.05+(floor((e.v+20)/3)%2)*1.6,3.2)<.9&&cyc(e.v+20,3)<1.1&&e.v>-18?IV[max(0,tone(e.l+.1)-1)]:IV[tone(e.l+.22)],{},at);
    {const[a,b]=p(1.6,-10.6+q*.6),r=5.2*z;S.part(S.scan(a-r-1,b-r-1,a+r+1,b+r+1,(X,V)=>{const d=hyp(X-a,V-b);return d>r+.8?null:d>r-.5?BR[tone((-(X-a)*.5-(V-b)*.8)/r)]:[TL[0],.4]}));if(!small)M.gear(S,a-1.3,b+1,3.4*z,8,t*70+wind*T*300,BR,{hole:.45,arms:0},{sep:0});M.dots(S,[[a+1.8*z,b-1.6*z,'#ffffff',1],[a+1.8*z,b-.6*z,TL[2],1],[a+.8*z,b-1.6*z,TL[3],1],...(small?[]:[[a+2.8,b-1.6,TL[2],.8]])])}
    wing(-1);
    // the head turns, ears of two feathers, eyes that are clocks
    const tilt=fly>.2?0:cyc(t,6)<1.4?ease(span(cyc(t,6),0,.2))*(1-ease(span(cyc(t,6),1.1,1.4)))*2:0,hy=-22.5+br+q,H=(u,v)=>p(1+u,hy+v+u*tilt*.12);
    M.feather(S,H(-5.6,-4),-118,7.5*z,4*z,BR,{tip:[TL[3],TL[2]]});M.feather(S,H(5.8,-4),-62,7.5*z,4*z,BR,{tip:[TL[3],TL[2]]});
    M.form(S,[['b',1,hy,9.8,7.4]],e=>e.bot||e.right?IV[0]:e.v<hy-4.4&&abs(e.u-1)<2.6?NV[tone(e.l)]:abs(e.v-hy+4.4)<.6?BR[2]:IV[tone(e.l+.22)],{},at);
    const happy=B.happy;for(const[u,s]of[[-3.8,1],[4.4,-1]]){const[a,b]=H(u,-.2).map(round),r=4*z;S.part(S.scan(a-r-1,b-r-1,a+r+1,b+r+1,(X,V)=>{const d=hyp(X-a,V-b);return d>r+.5?null:d>r-.7?BR[tone((-(X-a)*.5-(V-b)*.8)/r+.1)]:happy?NV[0]:d<r-1.6||small?[TL[3],.7]:'#ffffff'}));
      if(happy)M.dots(S,[[a-1,b,TL[3],1],[a,b-1,TL[3],1],[a+1,b,TL[3],1],...(small?[]:[[a-2,b+1,TL[2],1],[a+2,b+1,TL[2],1]])]);else{const w=(t*50+wind*T*700)*s*rad,h=t*9*s*rad-1;S.part([[a,b,NV[0]],...[1,2].slice(0,small?1:2).map(r_=>[a+cos(w)*r_,b+sin(w)*r_,NV[0]]),[a+cos(h),b+sin(h),NV[0]]],{sep:0})}}
    {const[a,b]=H(.4,2.6).map(round);S.part([[a,b,BR[3]],[a+1,b,BR[2]],[a,b+1,BR[2]],...(small?[]:[[a+1,b+1,BR[1]],[a,b+2,BR[1]]])])}
    if(!small)M.motes(S,4,2.4,(i,g)=>[x+(hash(i,2)-.5)*30,Y-10-g*24,g<.4?'#ffffff':TL[2],1-g],{under:1});
  }}}});
})();
