'use strict';
// Midnight circus (the fourth collection, 12/23): ballelephant, a baby elephant on a ball with a star on it.
// It balances, it wobbles, it nearly falls, it catches itself, and then it toots so that everybody knows.
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,C=Math.cos,PI=Math.PI,R=Math.round,hyp=Math.hypot;
  const{fill,ell,oval,px,eye,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx}=K.more;
  const EL=['#5c5a9c','#8c8ed0','#b6baf0','#e6eaff'],EP=['#c0588c','#f08cb4','#ffb8d0','#ffdcea'],CR=['#6a0f2c','#b01c3c','#e63c50','#ff8a80'],CM=['#d0a898','#f6e2cc','#fff8e8','#ffffff'],GD=['#8a4c18','#d08c28','#ffc83e','#fff0a4'],VI=['#2a1a52','#4c3490','#7c5cd0','#b49cf4'];
  // lean: how far the top of it hangs over; turn: how far the ball has rolled; up: height over the ball; trunk: 0 curled down, 1 straight out, 2 up in the air
  const elephant=({lean=0,turn=0,up=0,sq=0,st='open',trunk=0,ear=0,tail=0,step=0,arm=0,ball=0,toot=0,fx})=>{
    const g=K.blank(),e=K.blank(),bx=12.6-lean*.35,by=H-5.1-ball,r=5.1;
    // the ball: crimson, with a big pale star, rolling
    fill(g,ell(bx,by,r+.1,r+.1),bx,by,r,r,CR);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x+.5-bx,v=y+.5-by,d=hyp(u,v);if(d>r)continue;const a=Math.atan2(v,u)-turn+PI/2,q=((a%(2*PI/5))+2*PI/5)%(2*PI/5),k=Math.abs(q-PI/5)/(PI/5),L=u*-.5-v*.8;
      if(d<2+2.9*Math.pow(k,1.25))g[y][x]=L>1.2?'#ffffff':L>-1.8?'#fff0a4':GD[2]}
    const gb=K.outline(g);
    // the elephant, upright; it is pushed over by lean afterwards
    const o=sq*.7,fy=14.4;
    // tail and the far legs
    px(e,[[4,9+o],[3,8+o-tail],[2,7+o-tail]],EL[1]);px(e,[[1,7+o-tail],[2,6+o-tail]],EL[0]);
    for(const[x,q]of[[9.4,-step],[16.4,step]]){const X=R(x+q*.8),Y=R(fy)-(q>0?1:0);for(let y=10;y<Y;y++)px(e,[[X-1,y],[X,y],[X+1,y]],EL[y<Y-1?0:1])};
    // a round body
    oval(e,10,8.8+o,6.4,4.4-sq*.3,EL);
    // near legs, with pale toes
    for(const[x,q,f]of[[6,step,0],[13,-step,1]]){const h=q>0||f&&arm?1.6:0,X=R(x+q*.8+(f?arm:0)),Y=R(fy-h);for(let y=10;y<Y;y++)for(let i=-1;i<=2;i++)K.dot(e,X+i-(f&&arm?R((Y-y)*arm*.22):0),y,EL[i<0?3:i<1?2:1]);px(e,[[X-1,Y-1],[X+1,Y-1]],'#ffffff')}
    // the blanket: crimson, a gold edge, a star
    for(let y=4;y<=11;y++)for(let x=5;x<=12;x++){const u=(x+.5-9)/3.8,v=y+.5-8.8-o;if(Math.abs(u)>1||((x+.5-10)/6.4)**2+(v/4.4)**2>1||v>1.6-u*u*.6)continue;K.dot(e,x,y,v>.6-u*u*.6?((x+1)%2?GD[3]:GD[2]):Math.abs(u)>.76?GD[2]:u<-.2?CR[3]:CR[2])}
    px(e,[[8,7+o],[9,6+o],[9,7+o],[9,8+o],[10,7+o]],GD[3]);
    // trunk, behind the cheek: a curve out of the face
    const hx=17,hy=7.6+o*.8,T=[[[20.6,9],[23.4,10.4],[24.6,13.6],[22.4,14.6]],[[20.6,8.6],[23,8.8],[25.2,8],[26.4,7.4]],[[20.4,8.6],[24.6,9.6],[25.6,6],[24.4,2.6]]][trunk];
    for(let i=0;i<=14;i++){const t=i/14,u=1-t,b=[0,1].map(j=>u*u*u*T[0][j]+3*u*u*t*T[1][j]+3*u*t*t*T[2][j]+t*t*t*T[3][j]),w=2-t*.75;oval(e,b[0],b[1]+o*.8,w,w,EL);if(i%4===2&&i>3)px(e,[[R(b[0]-.4),R(b[1]+o*.8)]],EL[1])}
    {const q=T[3];px(e,[[Math.min(26,R(q[0]-.5)),R(q[1]-.6+o*.8)]],EP[1])}
    // head, a rosy cheek, a smile, a small white tusk
    oval(e,hx,hy,5,4.9,EL);px(e,[[18,R(hy+3)],[19,R(hy+3)]],toot||st==='happy'?'#c0406c':'#6a5ca4');px(e,[[20,R(hy+2.6)],[20,R(hy+3.4)]],'#ffffff');
    eye(e,18,R(hy-2),st,3,'#4c3aa0');px(e,[[16,R(hy+1.6)],[17,R(hy+1.6)]],'#ff9cc0');
    // the great ear
    oval(e,12.8-ear*.9,hy+.2,3.6-ear*.7,4.7+ear*.4,EL);oval(e,13-ear*.9,hy+.7,2.2-ear*.5,3.2+ear*.3,EP);
    // a tiny hat with a gold ball
    for(let j=0;j<4;j++)for(let i=-j*.6;i<=j*.6+.6;i++)K.dot(e,17+i,R(hy-7.4)+j+1,j%2?CM[2]:i<.2?CR[3]:CR[2]);px(e,[[15,R(hy-7.4)+5],[16,R(hy-7.4)+5],[17,R(hy-7.4)+5],[18,R(hy-7.4)+5],[19,R(hy-7.4)+5]],VI[2]);px(e,[[17,R(hy-7.4)]],GD[3]);
    const eo=K.outline(e),out=gb;
    for(let y=0;y<H;y++){const s=R(lean*Math.max(0,14-y)/11);for(let x=0;x<W;x++){const c=eo[y][x],X=x+s,Y=y-up-ball;if(c&&X>=0&&X<W&&Y>=0&&Y<H)out[Y][X]=c}}
    if(fx)fx(out);return out};
  const BITS=['#ffd84a','#ff6a8a','#8ae0ff','#b49cf4','#ffffff'];
  // the toot: rings of sound and confetti out of the trunk
  const blast=(g,k)=>{for(let i=0;i<9;i++){const t=(k-i%3*2)/18;if(t<0||t>1)continue;const x=R(23+(i<6?-(5+i*3.4):4)*t*1.1),y=R(2.4-S(t*2.6)*2.6+t*t*(8+i%4*4));if(g[y]&&g[y][x]===null)px(g,[[x,y]],BITS[i%5])}
    const y=1-(k>>3);if(k<18)K.put(g,k%8<4?['.nn','.n.','nn.','nn.']:['..n','.nn','nn.','nn.'],{n:'#ffe27a'},1,y)};
  PETS.ballelephant={draw(m,k){
    const F=2*PI/5;
    if(m==='hop')return elephant({turn:k/12*F,up:k>2&&k<9?1:0,sq:hopSquash(k),step:k<6?1:-1,ear:k>2&&k<8?1:0,trunk:1,tail:k<6?1:0});
    if(m==='cheer'){const air=cheerAir(k),l=cheerLift(k);return elephant({ball:R(l*.22),up:l>3?1:0,sq:cheerSquash(k),st:air?'happy':'open',trunk:air?2:1,ear:air?(k>>1)%2:0,arm:air?2:0,toot:air,tail:(k>>1)%2,turn:l*.12,fx:g=>{cheerFx(g,k,0,4);if(k>4&&k<20)for(const[x,y,c]of[[25,8,0],[26,12,1],[24,16,2],[21,19,3],[4,16,4]]){const Y=y+((k-4)>>2);if(g[Y]&&!g[Y][x])px(g,[[x,Y]],BITS[c])}}})}
    k%=96;
    if(k<34){const w=S(2*PI*k/34);return elephant({lean:w*1.1,turn:-w*.22,ear:k>=10&&k<14||k>=18&&k<22?1:0,tail:(k>>3)%2,trunk:0,st:k===7||k===8?'shut':'open'})}
    if(k<58){const q=(k-34)/24,w=S((k-34)*.72)*(1.2+q*2.6);return elephant({lean:w,turn:-w*.3,trunk:1,arm:w>0?2:0,ear:(k>>1)%2,tail:(k>>1)%2,step:w>0?0:1,fx:g=>{if(k%8<4)px(g,[[5,3],[4,4]],'#a4e4ff');else px(g,[[3,2],[2,3]],'#a4e4ff')}})}
    if(k<64)return elephant({sq:k<61?1:.5,st:'shut',trunk:0,ear:1});
    if(k<88)return elephant({st:'happy',trunk:2,toot:1,sq:k%8<3?-.5:0,ear:(k>>2)%2,arm:1.4,tail:(k>>2)%2,fx:g=>blast(g,k<76?k-64:k-73)});
    return elephant({trunk:k<92?1:0})}};
}
