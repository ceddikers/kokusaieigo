'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Snow crab: a long-legged orange crab with a cap of snow on its shell, eyes on stalks and one claw much bigger
// than the other. Seen from the front, so it scuttles sideways at the student, which is how crabs like it.
const CRAB_C={
  shell:['#8a2414','#d4482a','#f4783a','#ffb070'],leg:['#7a2412','#c44a26','#ec7a3c','#ffb478'],belly:['#c4925e','#efcd9c','#fff0d6','#ffffff'],
  claw:['#9a2a16','#e65a30','#ff9a56','#ffd6a8'],snow:['#8fb3dc','#cfe3f6','#f2f9ff','#ffffff'],eye:['#6a1a10','#a8341c','#d4542e','#f47e4a'],
};
const CRAB_FACE={open:'#173064',shut:'shut',hurt:'hurt',wide:'wide',angry:'angry'};
const CRAB_MOUTH={smile:['m...m','.mmm.'],o:['.mm.','m..m','.mm.'],grin:['mmmmm','.mrm.'],wail:['.mmm.','mrrrm','.mmm.'],flat:['mmmm']};
// one walking leg: hip on the shell, knee up high, foot on the ice
function crabLeg(S,s,i,cx,cy,lift,flail){
  const hip=[cx+s*(9+i*2.2),cy+2+i*1.4],foot=[cx+s*(25+i*6.5),MON_G-1-lift],knee=[cx+s*(19+i*4.5)+(flail?s*Math.sin(flail+i*2)*4:0),cy-7+i*2.2-lift*.6+(flail?Math.cos(flail*1.3+i)*5:0)];
  if(flail)foot[1]=MON_G-6-Math.abs(Math.sin(flail*1.7+i*1.9))*12,foot[0]+=s*3;
  S.limb(hip,knee,3.6,3,CRAB_C.leg,1).limb(knee,foot,3,1.8,CRAB_C.leg,1);
  S.part([[knee[0],knee[1]-1,CRAB_C.snow[3]],[knee[0]+s,knee[1]-1,CRAB_C.snow[2]]]); // a little snow on each knee
}
// a claw: arm, a fat palm and two fingers that open by `open` (0 shut, 1 wide)
function crabClaw(S,s,cx,cy,size,reach,open,up){
  const sh=[cx+s*10,cy+5],el=[cx+s*(15+reach*.4),cy+12-up*.5],pm=[cx+s*(21+reach),cy+9-up],r=size;
  S.limb(sh,el,4.4,4,CRAB_C.leg,1).limb(el,pm,4,4.4,CRAB_C.leg,1);
  S.blob([[pm[0],pm[1],r*1.2,r*.95,CRAB_C.claw]],1);
  const a=s<0?180:0,o=open*28;
  const tip=['#8fb3dc','#ffffff','#f2f9ff','#ffffff'],q=a-s*(14+o),w=a+s*(18+o*.7),fx=pm[0]+s*r*.7;
  S.shard(fx,pm[1]-r*.35,r*1.7,r*1.05,q,CRAB_C.claw,1).shard(fx,pm[1]+r*.4,r*1.35,r*.85,w,CRAB_C.claw,1);
  for(const[g,l,yy]of[[q,r*1.7,pm[1]-r*.35],[w,r*1.35,pm[1]+r*.4]]){const G=g*Math.PI/180;S.part([[fx+Math.cos(G)*(l-.5),yy+Math.sin(G)*(l-.5),tip[1]],[fx+Math.cos(G)*(l-1.5),yy+Math.sin(G)*(l-1.5),tip[2]]])}
}
function crabDraw(p){
  const{x=0,y=0,sq=0,tilt=0,walk=null,flail=0,look=0,droop=0,face='open',mouth='smile',clawL=0,clawR=0,reach=0,up=0,snow=1,blush=1}=p;
  const S=pxSheet(),B=pxSheet(),X=MON_X+x,cy=MON_G-24-y+sq,K={k:'#2a1418',w:'#ffffff',m:'#6a1a20',r:'#ff6f7a'};
  for(const s of[1,-1])for(let i=3;i>=0;i--){const lift=walk!=null?Math.max(0,Math.sin(walk*Math.PI+i*Math.PI/2+(s>0?Math.PI:0)))*4:0;crabLeg(B,s,i,X,cy,lift,flail)}
  // eye stalks first, so the shell sits over their roots
  const eyes=[];for(const s of[-1,1]){const base=[X+s*4.5,cy-7],top=[X+s*(6+droop*3)+look*1.5,cy-17+droop*8+sq*.4];B.limb(base,top,2.6,2.2,CRAB_C.eye,1);eyes.push(top)}
  // the shell: wide, bumpy, a cap of snow
  B.blob([[X,cy,16.5+sq*.6,10.5-sq*.5,CRAB_C.shell],[X,cy+5,13,6,CRAB_C.belly,-2]],1,(px,py,t)=>{
    if(py>cy+4)return null;const n=(Math.round(px)*7+Math.round(py)*13+70)%17;return n===0&&t>=1?CRAB_C.shell[3]:n===5&&t>=1?CRAB_C.shell[1]:null});
  for(const s of[-1,1])B.shard(X+s*14,cy-3,5,4,s<0?200:-20,CRAB_C.shell,1); // spikes at the sides of the shell
  if(snow)B.blob([[X-1,cy-8.5+sq*.3,11*snow,3.2,CRAB_C.snow],[X-6,cy-6.5,4,2.4,CRAB_C.snow],[X+6,cy-7,3.4,2,CRAB_C.snow]],1);
  // eyes on the tips: shiny balls with pupils that look about
  for(const[ex,ey]of eyes){if(face==='shut'){B.part([[ex-1,ey,K.k],[ex,ey+.6,K.k],[ex+1,ey,K.k]]);continue}
    B.blob([[ex,ey,2.8,2.8,['#c9d3e6','#ffffff','#ffffff','#ffffff']]],1);
    if(face==='hurt')B.part([[ex-1,ey-1,K.k],[ex+1,ey+1,K.k],[ex+1,ey-1,K.k],[ex-1,ey+1,K.k],[ex,ey,K.k]]);
    else{const lx=Math.max(-1,Math.min(1,Math.round(look)))*(face==='wide'?0:1),ly=droop>.5?1:0;B.part([[ex+lx,ey+ly,K.k],[ex+lx-1,ey+ly,K.k],[ex+lx,ey+ly-1,K.k],[ex+lx-1,ey+ly-1,face==='wide'?K.k:'#5a6b8c']])}
    if(face==='angry')B.part([[ex-2,ey-3,K.k],[ex-1,ey-3,K.k],[ex,ey-2,K.k],[ex+1,ey-2,K.k]])}
  const mm=CRAB_MOUTH[mouth]||CRAB_MOUTH.smile;B.map(mm,K,Math.round(X-mm[0].length/2+.5),Math.round(cy+2));
  if(blush)B.part([[X-7,cy+1,K.r],[X-6,cy+1,K.r],[X+6,cy+1,K.r],[X+7,cy+1,K.r]]);
  // claws in front: the near one (towards the student) is the big one
  crabClaw(B,1,X,cy,4.8,0,clawR,0);crabClaw(B,-1,X,cy,6.8,reach,clawL,up);
  S.lay(B,tilt,X,MON_G-2);
  return S.done();
}
{
  // scuttle: n poses from dx a to b, one leg-step each, the body bobbing
  const scut=(a,b,n,t,o={})=>Array.from({length:n},(_,i)=>[{dx:Math.round(a+(b-a)*i/(n-1||1)),walk:i,y:i%2,...o},t]);
  const moves={
    arrive:[...scut(92,0,16,1,{face:'open',look:-1}),[{sq:2,y:0},2],[{sq:-1,face:'wide',clawL:1,clawR:1},3],[{clawL:0,clawR:0,mouth:'grin'},2],[{clawL:1,clawR:1},2],[{clawL:0,clawR:0,mouth:'grin',look:1},4],[{look:-1},5]],
    // click, click; the eyes look about; now and then it blows a bubble
    idle:Array.from({length:60},(_,k)=>[{look:k<20?-1:k<36?1:0,clawL:k>40&&k<52?(k%4<2?.9:0):0,clawR:k>44&&k<52?(k%4<2?.8:0):0,y:k%16<8?0:1,face:k>26&&k<29?'shut':'open',mouth:k>52?'o':'smile'},1]),
    // sideways at the student, the big claw up, snip, and back again
    attack:[[{clawL:1,up:6,face:'angry',mouth:'grin',sq:1},4],...scut(0,-40,6,1,{clawL:1,up:10,face:'angry',mouth:'grin'}),[{dx:-44,reach:8,up:16,clawL:1.3,face:'angry',mouth:'grin',tilt:-4},2],[{dx:-46,reach:14,up:3,clawL:0,face:'wide',mouth:'o',tilt:-6},3],[{dx:-44,reach:9,up:2,clawL:0,face:'open',mouth:'grin'},3],...scut(-40,-4,6,1,{face:'open',mouth:'smile'}),[{sq:1},3]],
    hurt:[[{dx:6,flail:1,face:'hurt',droop:1,mouth:'wail',clawL:1,clawR:1,tilt:6,y:3},2],[{dx:9,flail:3,face:'hurt',droop:1,mouth:'wail',clawL:.6,clawR:1,tilt:-4,y:2},4],[{dx:5,flail:5,face:'wide',droop:.5,tilt:2},3],[{dx:1},2]],
    // it backs off, then scuttles away sideways very fast
    escape:[[{dx:6,flail:1,face:'hurt',droop:1,mouth:'wail',clawL:1,clawR:1,tilt:6,y:3},3],[{dx:9,flail:3,face:'hurt',droop:1,mouth:'wail',clawL:.6,tilt:-4,y:2},3],[{dx:9,face:'wide',droop:.6,snow:.5,clawL:1,clawR:1,mouth:'o'},6],[{dx:9,face:'wide',look:1,snow:.5,sq:2},2],...scut(12,140,14,1,{face:'wide',look:1,snow:.5,mouth:'wail',clawL:1,clawR:1}),[{dx:150},6]],
  };
  const M={draw:crabDraw,land:15,gone:34,moves,
    fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,W=['#57a8e6','#a6e0ff','#e4f6ff','#ffffff'];
      const bubble=(X,Y,r=1)=>{if(r>1){for(const[a,b]of[[0,-2],[-1,-2],[1,-2],[-2,-1],[2,-1],[-2,0],[2,0],[-2,1],[2,1],[-1,2],[0,2],[1,2]])p(X+a,Y+b,'#8fc9f0');p(X-1,Y-1,'#ffffff')}else{p(X,Y-1,'#ffffff');p(X-1,Y,'#a6e0ff');p(X+1,Y,'#a6e0ff');p(X,Y+1,'#a6e0ff')}};
      const prints=(from,to,n,t0,fade=60)=>{for(let i=0;i<n;i++){const X=from+(to-from)*i/(n-1),age=k-t0-i;if(age<0||age>fade)continue;for(const d of[-24,-15,15,24])if((i+d)%2===0)p(X+d,G+2+(i%2),age>fade*.6&&(k+i)%2?null:'#9cbbe0')}};
      if(mv==='arrive'){prints(x+92,x,16,0,50);for(let i=0;i<6;i++)puff(p,k-i*2.5,x+86-i*15,G,3,FX_C.snow,i);puff(p,k-16,x,G,8);glint(p,k-20,x-12,G-38,3,FX_C.gold);glint(p,k-25,x+12,G-38,3,FX_C.gold)}
      if(mv==='idle'){const c=k%60;if(c>52||c<14){const u=((c+8)%60)/22;if(u<1)bubble(x-1+Math.sin(u*6)*2,G-23-u*18,u>.35?2:1)}if(c>40&&c<52&&c%4===0)glint(p,1,x-26,G-26,2)}
      if(mv==='attack'){prints(x,x-40,6,4,30);puff(p,k-4,x+10,G,6);const s=k-15;star(p,s,H+46,G-30,12,['#8a2414','#f4783a','#ffd27a','#ffffff']);bits(p,s,H+46,G-30,16,FX_C.warm,{sp:3,seed:4});
        if(s>=0&&s<5)for(let i=-6;i<=6;i++){p(H+46+i,G-30-i*.6,'#ffffff');p(H+46+i,G-30+i*.6,'#ffffff')}prints(x-40,x-4,6,21,30)}
      if(mv==='hurt'||mv==='stun')bits(p,k,x-6,G-28,12,FX_C.snow,{sp:2.6,seed:2});
      if(mv==='escape'){bits(p,k,x-6,G-28,14,FX_C.snow,{sp:2.6,seed:2});prints(x+12,x+140,14,14,70);for(let i=0;i<7;i++)puff(p,k-15-i*2,x+20+i*18,G,5,FX_C.snow,i);bits(p,k-6,x,G-34,10,FX_C.snow,{sp:2.2,up:1.5,seed:6,life:12})}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
  MONSTERS.crab=M;
}
if(typeof module!=='undefined')module.exports={crabDraw,CRAB_C};
