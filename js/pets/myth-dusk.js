'use strict';
// Mythic pet: twinpuffs. One has a halo and one has horns; they have never spent a day apart.
(()=>{
  const M=Myth,{PI,rad,clamp,mix,ease,out,span,hash,noise,cyc,sin,cos,abs,hyp,floor,round,max,min,atan2,tone,sway}=M;
  const LW=['#8d86b4','#c4c0de','#eeecf8','#ffffff'],GO=['#8a5a20','#d0963a','#ffd466','#fff4c4','#ffffff'],DK=['#0e0812','#241226','#40203c','#6c3a58'],CR=['#4c0818','#a81430','#ff3c58','#ffa8b0','#ffffff'];
  M.pet('twinpuffs',{secs:4.2,small:.62,make(z,small){return{draw(S,x,y,m,k){const B=M.bounce(m,k),t=S.t,T=S.T;
    // special: they chase each other round and round, become one light, and burst apart again
    const run=T<0?0:ease(span(T,0,2.1)),near=T<0?0:ease(span(T,.7,2))*(1-out(span(T,2.45,2.9))),one=T>1.95&&T<2.48;
    const w=t*1.1+run*10*PI,R=mix(small?8.5:10.5,0,near),cy=mix(-15,-22,near);
    const puff=i=>{const a=w*(T<0?0:1)+i*PI+(T<0?0:0),bob=sway(t,2.6,2.6,i*PI),rest=[i?6.4:-10,i?-26+bob:-9.6+bob*.6],f=T<0?0:ease(span(T,0,.4))*(1-ease(span(T,2.9,3.8)));return{i,u:mix(rest[0],cos(a)*R,f),v:mix(rest[1],cy+sin(a)*R*.62,f)-B.up*(i?.7:1.1),d:sin(a)*f}};
    if(one){const g=span(T,1.95,2.45),r=(5+g*7)*z,X=x,Y=y-22*z;S.lamp(X,Y,40,GO[3],1.2);S.air(S.scan(X-r-3,Y-r-3,X+r+3,Y+r+3,(a,b)=>{const d=hyp(a-X,b-Y)/r;return d>1.15?null:[d<.7?'#ffffff':a<X?GO[2]:CR[2],1]}));M.rays(S,X,Y,14,r+2,r+8+g*16,T*4,GO[3])}
    else for(const p of[puff(0),puff(1)].sort((a,b)=>a.d-b.d)){const i=p.i,X=x+p.u*z,Y=y+p.v*z,r=(small?7.6:8.2)*z,F=i?[DK[0],DK[1],DK[2],DK[3]]:LW,C=i?CR:GO,s=i?1:-1,sq=1+.05*sin(t*4+i*2)+B.sq*.12,rx=r*sq,ry=r/sq;
      if(!small)S.lamp(X,Y,16,C[2],.4);
      // wings, and the tail of the small imp
      const fl=sin(t*(B.up>1||T>=0?22:9)+i)*24;for(const q of[1,-1]){const o=[X+q*rx*.8,Y-1*z];if(i)for(const[a,l]of[[-52,8.6],[-22,8]])M.feather(S,o,q<0?180-(a+fl*.6):a+fl*.6,l*z,3.6*z,[DK[0],DK[1],CR[1],CR[2]],{tip:[CR[2],CR[2]],glow:.6});else for(const[a,l]of[[22,6],[-8,8],[-38,9]])M.feather(S,o,q<0?180-(a+fl*.6):a+fl*.6,l*z,3.8*z,LW,{tip:[GO[2],GO[2]],glow:.5})}
      if(i){const q=[];for(let j=0;j<=6;j++)q.push([X-rx*.7-j*1.5*z,Y+ry*.6+sin(j*.8-t*4)*1.6*z+j*.3*z,.7]);M.tube(S,q,[CR[0],CR[1],CR[2],CR[2]],null,{},2);const e=q[6];S.poly([[e[0]+.6,e[1]-2.4*z],[e[0]-4*z,e[1]],[e[0]+.6,e[1]+2.4*z]],[CR[2],.6])}
      // the fur: a ball whose edge is all small curls
      S.part(S.scan(X-rx-2,Y-ry-2,X+rx+2,Y+ry+2,(a,b)=>{const u=(a-X)/rx,v=(b-Y)/ry,d=hyp(u,v),g=atan2(v,u);if(d>1+.1*sin(g*9+t*1.4*(i?1:-1))+(v<0&&abs(u)<.3?.1:0))return null;const l=-.5*u-.75*v+.42*sqrt_(1-d*d)-.12;if(!small&&d>.55&&cyc(g*2.4+d*3,1)<.16)return F[max(0,tone(l)-1)];return F[tone(l+(i?.02:.16))]}));
      // halo or horns
      if(!i){const hy=Y-ry-3.4*z+sin(t*3)*.6,q=[];for(let j=0;j<40;j++){const a=j/40*2*PI;q.push([X+cos(a)*4.8*z,hy+sin(a)*1.7*z,j%9===floor(t*6)%9?'#ffffff':GO[2],1])}M.dots(S,q)}
      else for(const q of[1,-1])M.tube(S,[[X+q*3.2*z,Y-ry*.72,1.9*z],[X+q*5.6*z,Y-ry-1.6*z,1.4*z],[X+q*4.6*z,Y-ry-4.8*z,.5]],[CR[0],CR[1],CR[2],CR[3]],null,{},3);
      // the face
      const ex=round(X+.8*z),ey=round(Y+.4*z),D=small?2:3,blink=cyc(t+i*1.7,3.9)<.14,happy=B.happy||T>2.4&&T<3.8;for(const q of[-1,1]){const a=ex+(q<0?-D:D-1);if(blink||happy)S.part(small?[[a,ey,i?CR[2]:DK[1]],[a+1,ey,i?CR[2]:DK[1]]]:[[a-1,ey+(happy?1:0),i?GO[3]:DK[1]],[a,ey,i?GO[3]:DK[1]],[a+1,ey+(happy?1:0),i?GO[3]:DK[1]]],{sep:0});else S.part([[a,ey-1,'#ffffff'],[a+1,ey-1,i?GO[3]:DK[1]],[a,ey,i?GO[2]:DK[1]],[a+1,ey,i?CR[0]:DK[1]],...(small?[]:[[a,ey+1,GO[1]],[a+1,ey+1,i?GO[2]:DK[1]]])],{sep:0})}
      if(!small)S.part([[ex-5,ey+2,i?CR[1]:'#ffb8cc'],[ex-4,ey+2,i?CR[1]:'#ffb8cc'],[ex+4,ey+2,i?CR[1]:'#ffb8cc'],[ex+5,ey+2,i?CR[1]:'#ffb8cc'],...(i?[[ex-1,ey+2,CR[2]],[ex,ey+2,CR[2]],[ex+1,ey+2,CR[2]],[ex+1,ey+3,'#ffffff']]:[[ex-1,ey+2,DK[2]],[ex,ey+3,DK[2]],[ex+1,ey+2,DK[2]]])],{sep:0})}
    if(T>2.45&&T<3.8){const g=span(T,2.45,3.3);M.shock(S,x,y-22*z,out(g)*34,6,g,GO);for(let i=0;i<14;i++){const q=span(T,2.45,3.4+hash(i,1)*.4);if(q<1)M.feather(S,[x+cos(i*2.4)*out(q)*(14+16*hash(i,2)),y-22+sin(i*2.4)*out(q)*22+q*q*26],T*160+i*50,4.5,3,i%2?DK:LW,{tip:i%2?[CR[2],CR[1]]:[GO[2],GO[1]],glow:.6})}}
    if(small)M.dots(S,[-4,-3,-2,-1,0,1,2,3].map(i=>[x+i,y,'#7c86c0',0]),{under:1});
    if(!small)M.motes(S,6,2,(i,g)=>[x+(i%2?10:-9)+(hash(i,2)-.5)*16,y-14-g*20,g<.4?'#ffffff':i%2?CR[2]:GO[2],1-g],{under:1});
  }}}});
  const sqrt_=v=>Math.sqrt(max(0,v));
})();
