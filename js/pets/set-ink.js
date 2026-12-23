'use strict';
// pets (see js/pets.js), Paper and ink (12/23): papercrane
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,PI=Math.PI,R=Math.round,max=Math.max,min=Math.min,hyp=Math.hypot;
  const{px,hopLift,cheerLift,cheerAir,cheerFx,shadow}=K.more;

  // ---------- papercrane: one sheet of white paper with a red sun on it, folded into a crane. When it is bored it unfolds itself, looks at the sky, and folds itself again ----------
  // the faces of the folded paper, from the light to the deep shade; the back of the sheet is red
  const P=['#a89a94','#d4c4b0','#f6e8d0','#ffffff'],V=['#8c1a1c','#d2301c','#f65a38','#ffac8a'],GD=['#d09a30','#f8d470','#fff6c6'],INK='#221d2e';
  const poly=(g,p,c)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){let k=false;const a=x+.5,b=y+.5;for(let i=0,j=p.length-1;i<p.length;j=i++){const[u,v]=p[i],[s,t]=p[j];if(v>b!==t>b&&a<(s-u)*(b-v)/(t-v)+u)k=!k}if(k)g[y][x]=typeof c==='function'?c(x,y):c}};
  const line=(g,a,b,c)=>{const n=max(1,R(max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))));for(let i=0;i<=n;i++)K.dot(g,a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,c)};
  // the crane. y: how high it is off the ground; w: the wings, 1 straight up to -1 down; nod, look: the head; st: the eye
  const crane=({y=0,w=.7,nod=0,st='open',tail=0,sq=0,fx})=>{
    const g=K.blank(),b=21-y+sq,X=13;shadow(g,13,max(5,R(11-y*.7)));
    const q=(l,c)=>poly(g,l.map(([x,v])=>[x,v]),c),up=w*11.5,wx=(1-Math.abs(w))*3.4;
    // the far wing, in the shade
    q([[X-1,b-6],[X+5.4,b-6.6],[X+6+wx,b-7.6-up*.9]],w>0?P[1]:P[0]);
    // the tail: long and sharp, one side lit
    const ty=b-14.6+tail*1.6;q([[X-.4,b-1.6],[X-5,b-7],[X-12,ty],[X-11,ty-1]],P[1]);q([[X-4,b-4],[X-5.4,b-8],[X-11,ty-1.2],[X-12.4,ty-.2]],P[3]);
    // the neck, and the head folded down at the tip, red
    const hx=X+9.6+(nod?.6:0),hy=b-14+nod*1.8;
    q([[X+1,b-1.6],[X+5,b-6.4],[hx-1,hy],[hx+1.6,hy+.6]],P[2]);q([[X+3,b-4.4],[X+5,b-7],[hx-1.4,hy-.4],[hx,hy]],P[3]);
    q([[hx-2.2,hy-1.4],[hx,hy-2.2],[hx+2.2,hy-1],[hx+2,hy+2],[hx-1.6,hy+1.8]],P[3]);q([[hx+1.6,hy-1.6],[hx+2.8,hy-1],[hx+4.8,hy+4],[hx+1.6,hy+2]],V[1]);px(g,[[hx-1,hy-2],[hx,hy-2]],V[2]);
    px(g,st==='shut'?[[hx-1,hy+.4],[hx,hy+.4]]:[[hx,hy-.6],[hx,hy+.4]],INK);
    // the body: two triangles of paper that meet in a keel
    q([[X-6.4,b-6.4],[X,b-9],[X+6.4,b-6.4],[X+2.2,b+1],[X-2.2,b+1]],P[3]);q([[X+.4,b-6],[X+6.4,b-6.4],[X+2.2,b+1],[X+.4,b+1]],P[1]);q([[X-6.4,b-6.4],[X-3,b-6.4],[X-1,b+1],[X-2.2,b+1]],P[2]);
    // the near wing: a white triangle with a crease; its front edge is turned over and shows the red back of the sheet
    const T=[X-3-wx,b-6.6-up*1.06];
    q([[X-6.4,b-5.4],[X+4,b-5.4],T],w<0?P[2]:P[3]);q([[X-.6,b-5.4],[X+4,b-5.4],T],w<0?P[1]:P[2]);if(w>-.05)q([[X+2,b-5.4],[X+5,b-5.4],T],V[2]);else q([[X-6.4,b-5.4],[X-4.6,b-5.4],T],P[3]);
    line(g,[X-5,b-5.4],[X+4,b-5.4],P[1]);
    if(fx)fx(g);return K.outline(g)};
  // the sheet at each step of the folding: 1 half a crane (a kite with four points), 2 a triangle, 3 the whole sheet
  const sheet=(n,{y=0,look=0,st='open',wave=0,fx}={})=>{
    const g=K.blank(),b=22-y;shadow(g,13,n===3?13:11);
    if(n===1){ // the bird base: a tall diamond with two small ears
      poly(g,[[13,b-17],[19,b-7],[13,b+1],[7,b-7]],(x,v)=>x<13?P[3]:P[2]);poly(g,[[13,b-17],[15.4,b-7],[13,b+1]],P[1]);
      poly(g,[[7,b-7],[2.6,b-12],[10,b-9.6]],P[2]);poly(g,[[19,b-7],[23.6,b-12],[16,b-9.6]],V[2]);line(g,[8,b-7],[18,b-7],P[1])}
    if(n===2){poly(g,[[13,b-13],[25,b],[1,b]],(x,v)=>x<13?P[3]:P[2]);poly(g,[[13,b-13],[17,b],[13,b]],P[1]);poly(g,[[25,b],[18.4,b-7],[17,b]],V[2]);line(g,[13,b-12],[13,b-1],P[0])}
    if(n===3){const c=[[4+wave,b-16],[21+wave,b-17],[23,b],[3,b]];
      poly(g,c,(x,v)=>{const u=(x-3)/20,t=(v-b+17)/17,D=Math.abs(u-t)<.05||Math.abs(u+t-1)<.05,Q=Math.abs(u-.5)<.03||Math.abs(t-.5)<.035;if(hyp((x+.5-13-wave*.5),(v+.5-b+8.5))<4.3)return x+v<13+b-10?V[2]:V[1];return D?P[1]:Q?P[2]:(u<.5)===(t<.5)?P[3]:'#fbf2e2'});
      // the turned-up corner shows the red back
      poly(g,[[21+wave,b-17],[16.6+wave,b-16.8],[21.6+wave,b-12]],V[0]);poly(g,[[16.6+wave,b-16.8],[21.6+wave,b-12],[17.2+wave,b-12.4]],V[2]);
      // it still has its face, in the middle of the sun
      const e=b-10+(look<0?-1:0),d=look>0?1:0;if(st==='shut')px(g,[[10+d,e+1],[11+d,e+1],[14+d,e+1],[15+d,e+1]],INK);else px(g,[[11+d,e],[11+d,e+1],[14+d,e],[14+d,e+1]],INK);px(g,st==='shut'?[[12+d,e+3],[13+d,e+3]]:[[12+d,e+3]],V[0])}
    if(fx)fx(g);return K.outline(g)};
  // a puff of gold where the paper snaps into its new shape
  const snap=(g,t)=>{if(t>3)return;for(const[x,y]of[[2,6],[24,5],[1,15],[26,14]]){const a=x<13?-1:1;px(g,[[x+a*(t>>1),y-(t>>1)]],GD[1]);if(t<2)px(g,[[x-a,y+1]],GD[2])}};
  PETS.papercrane={draw(m,k){
    if(m==='hop'){const l=hopLift(k)*1.2;return crane({y:l,w:[-.1,.5,1,.7,.1,-.5,-.75,-.3,.3,.8,1,.5][k%12],tail:k>2&&k<9?1.6:0,sq:k===0?1:0})}
    if(m==='cheer'){const a=cheerAir(k);return crane({y:cheerLift(k),w:a?[.3,1,.5,-.6][(k>>1)%4]:.8,nod:k<3?1:0,st:a?'shut':'open',fx:g=>cheerFx(g,k,3,2)})}
    k%=150;
    // it stands, tries its wings, looks round
    if(k<60){const f=k>=24&&k<40?[.9,.4,-.3,-.6,-.2,.5][(k>>1)%6]:.86+.1*S(k*PI/10);return crane({y:k>=26&&k<40?R(1.5+1.2*S((k-26)*PI/7)):0,w:f,nod:k>=10&&k<18||k>=48&&k<56?1:0,st:k===5||k===6||k===50||k===51?'shut':'open',tail:k>=24&&k<40?1:0})}
    // it unfolds
    if(k<66)return sheet(1,{fx:g=>snap(g,k-60)});if(k<72)return sheet(2,{fx:g=>snap(g,k-66)});
    // a sheet of paper in the wind, that looks up at a grain of gold
    if(k<120){const t=k-72;return sheet(3,{wave:t<4?0:R(S(t*PI/8)*1.2),look:t<12?0:t<22?1:t<38?-1:0,st:t===8||t===9||t>=40?'shut':'open',fx:g=>{snap(g,t);if(t>=12&&t<38){const X=26-(t-12)*.62,Y=4-S((t-12)*.12)*2;px(g,[[X,Y]],'#ffffff');px(g,[[X-1,Y],[X+1,Y],[X,Y-1],[X,Y+1]],GD[1])}}})}
    if(k<125)return sheet(2,{fx:g=>snap(g,k-120)});if(k<130)return sheet(1,{fx:g=>snap(g,k-125)});
    const t=k-130;return crane({y:t<6?R(2.4*S(t*PI/6)):0,w:t<6?[-.6,-.2,.5,1,.6,.8][t]:.86+.1*S(t*PI/10),sq:t===6?1:0,st:t>9&&t<13?'shut':'open',fx:g=>snap(g,t)})}};
}
