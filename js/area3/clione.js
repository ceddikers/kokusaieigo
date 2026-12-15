'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'));
// ---- Sea angel: a tiny see-through clione with a glowing orange heart and two little wing-fins. It hovers over the
// ice, very pleased with itself. When it is hungry its head opens into six little feeding cones, like a flower.
const CLIONE_C={
  body:['#3a72c6','#78bff0','#b4e3fb','#e6f7ff'],fin:['#4a8ad6','#a6dcfa','#e2f7ff','#ffffff'],
  heart:['#9e1f1a','#e2402a','#ff8a3c','#ffd27a'],cone:['#b8342a','#f0663c','#ff9e5c','#ffd6a0'],
};
const CLIONE_EYES={open:['kw..kw','kk..kk'],shut:['......','kk..kk'],wide:['kww.kww','kwk.kwk','kkk.kkk'],hurt:['k.k.k.k','.k...k.','k.k.k.k'],happy:['.k...k.','k.k.k.k']};
const CLIONE_MOUTH={smile:['m..m','.mm.'],o:['.mm.','m..m','.mm.'],flat:['mmm'],open:['mmmm','mrrm','.mm.']};
const CLIONE_GLASS=new Set([...CLIONE_C.body,...CLIONE_C.fin]);
function clioneDraw(p){
  const{x=0,y=10,sq=0,tilt=0,flap=0,glow=0,open=0,see=0,eyes='open',mouth='smile'}=p;
  const B=pxSheet(),X=MON_X+x,bottom=MON_G-5-y,hy=bottom-27+sq*.6,K={k:'#173064',w:'#ffffff',m:'#173064',r:'#ff7f9c'};
  // the far fin, behind the body
  const fin=(s,T)=>{const a=[X+s*6,hy+8],u=flap*7;T.limb(a,[X+s*13,hy+7-u],5.5,3.2,CLIONE_C.fin,1).blob([[X+s*14,hy+7-u,2.6,2.2,CLIONE_C.fin]],0)};
  fin(1,B);
  // head, body and the long pointed tail, one see-through mass
  B.blob([[X,hy,9.4-sq*.3,8.6-sq*.4,CLIONE_C.body],[X+.5,hy+11,8-sq*.2,9.2-sq*.5,CLIONE_C.body,1]],1,(px,py,t)=>{
    const d=Math.hypot(px-X-.5,py-hy-11);if(t<3&&d>3.4&&d<6.2&&py>hy+5)return CLIONE_C.body[Math.min(3,t+1)];return null});
  B.shard(X+1,hy+17-sq*.5,13-sq,10,92,CLIONE_C.body,0);
  // the heart inside, which glows
  const hr=2.8+glow*1.2;B.blob([[X+.5,hy+11,hr,hr*1.08,CLIONE_C.heart]],0);
  if(glow>.5)B.part([[X-.5,hy+10,CLIONE_C.heart[3]],[X+.5,hy+9,CLIONE_C.heart[3]]]);
  // the orange tips of the folded cones on top of its head
  if(open<.15)B.part([[X-2,hy-7,CLIONE_C.cone[2]],[X-1,hy-8,CLIONE_C.cone[1]],[X+1,hy-8,CLIONE_C.cone[1]],[X+2,hy-7,CLIONE_C.cone[2]]]);
  // feeding: six little cones open out like petals towards the student
  if(open>=.15)for(let i=0;i<6;i++){const a=(-170+i*26)*Math.PI/180,l=2+open*6,b=[X-2+Math.cos(a)*5,hy-3+Math.sin(a)*5],e=[b[0]+Math.cos(a)*l,b[1]+Math.sin(a)*l];
    B.limb(b,e,3.6,2.4,CLIONE_C.cone,1).blob([[e[0],e[1],1.9,1.9,CLIONE_C.cone]],0)}
  fin(-1,B);
  const ex=Math.round(X-7),ey=Math.round(hy-2);B.map(CLIONE_EYES[eyes]||CLIONE_EYES.open,K,ex,ey-(eyes==='wide'||eyes==='hurt'?1:0));
  B.part([[ex-1,ey+3,K.r],[ex+7,ey+3,K.r]]);
  const mm=CLIONE_MOUTH[open>=.15?'open':mouth]||CLIONE_MOUTH.smile;B.map(mm,{m:K.m,r:'#ff7f9c'},ex+1,ey+4);
  const S=pxSheet();S.lay(B,tilt,X,hy+10);
  // under the ice: anything below the ground is hidden (it comes up through a crack)
  for(let r=MON_G;r<MON_H;r++)S.g[r].fill(null);
  const o=S.done();
  // hurt: it goes see-through, only its outline and heart left
  if(see>0)for(let r=0;r<MON_H;r++)for(let c=0;c<MON_W;c++)if(CLIONE_GLASS.has(o[r][c])&&(see>=.75?(r+c)%2===0:(r+c)%4===0))o[r][c]=null;
  return o;
}
{
  const F=(k,n=3)=>(Math.floor(k/n)%2?1:-1),bob=k=>Math.round(Math.sin(k*.3)*1.6);
  const moves={
    // up through a crack in the ice, flapping hard
    arrive:[[{y:-46,eyes:'shut'},8],...Array.from({length:16},(_,i)=>[{y:-46+i*3.7,flap:F(i,2),eyes:i<12?'shut':'wide',tilt:Math.round(Math.sin(i*.7)*6)},1]),[{y:17,flap:1,eyes:'wide',sq:-1},3],[{y:13,flap:-1,eyes:'open',sq:1},3],[{y:11,flap:1,eyes:'happy',glow:1},5],[{y:10},4]],
    idle:Array.from({length:48},(_,k)=>[{y:10+bob(k),flap:F(k,3)*.8,glow:(Math.sin(k*.26)+1)/2,eyes:k>30&&k<33?'shut':'open'},1]),
    // the head opens into six little cones, and it darts at the student
    attack:[[{y:12,flap:1,eyes:'wide',open:.3,mouth:'o'},3],[{dx:6,y:17,flap:-1,eyes:'wide',open:.5,tilt:12,glow:1},4],[{dx:-26,y:12,flap:1,eyes:'wide',open:1,tilt:-16,glow:1},1],[{dx:-56,y:10,flap:-1,eyes:'wide',open:1,tilt:-22,glow:1},2],[{dx:-74,y:10,flap:1,eyes:'wide',open:1,tilt:-16,glow:1},3],[{dx:-70,y:11,open:.5,eyes:'happy',flap:-1},3],[{dx:-44,y:12,open:.2,flap:1,eyes:'happy'},3],[{dx:-18,y:11,flap:-1},3],[{dx:-5,y:10,flap:1},3],[{y:10},3]],
    hurt:[[{dx:6,see:1,eyes:'hurt',tilt:16,sq:2,mouth:'o',flap:1},2],[{dx:9,see:1,eyes:'hurt',tilt:-12,mouth:'o',flap:-1},4],[{dx:5,see:.5,eyes:'wide',tilt:7,flap:1},3],[{dx:1,tilt:-2},2]],
    // it flutters down into a hole in the ice. Plop
    escape:[[{dx:6,see:1,eyes:'hurt',tilt:16,sq:2,mouth:'o'},3],[{dx:9,see:1,eyes:'hurt',tilt:-12,mouth:'o'},3],[{dx:9,eyes:'wide',see:.5,flap:1},6],[{dx:9,eyes:'happy',y:15,flap:1},3],...Array.from({length:14},(_,i)=>[{dx:9,y:15-i*4.4,flap:F(i,1),eyes:'shut',tilt:Math.round(Math.sin(i)*5)},1]),[{dx:9,y:-60},8]],
  };
  const M={draw:clioneDraw,land:13,gone:37,moves,
    fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T,W=['#2a6fb8','#57a8e6','#a6e0ff','#ffffff'];
      const hole=(X,w)=>{if(w<=0)return;for(let j=-1;j<=3;j++)for(let i=-w-1;i<=w+1;i++){const d=(i/w)**2+((j-1)/2.2)**2;if(d<1)p(X+i,G+j,d>.6?'#7fb4e0':'#1d3f73');else if(d<1.4&&j<=1)p(X+i,G+j,'#ffffff')}};
      const crack=(X,n)=>{for(const s of[-1,1]){let Y=G+1;for(let i=0;i<n;i++){Y+=fxRand(i,s+3)>.6?(fxRand(i,s+5)>.5?1:-1):0;Y=Math.max(G,Math.min(G+5,Y));p(X+s*(i+3),Y,'#5d8fc8')}}};
      const bubble=(X,Y)=>{p(X,Y-1,'#ffffff');p(X-1,Y,'#a6e0ff');p(X+1,Y,'#a6e0ff');p(X,Y+1,'#a6e0ff')};
      if(mv==='arrive'){if(k<8)crack(x,Math.min(14,k*3));const w=k<8?Math.min(9,k*1.4):k<30?9:Math.max(0,9-(k-30)*1.5);hole(x,w);if(k>=8&&k<30)crack(x,14);
        bits(p,k-10,x,G-2,14,W,{sp:2.4,up:2.4,seed:3,life:12});bits(p,k-22,x,G-4,10,W,{sp:2,up:2,seed:7,life:10});glint(p,k-30,x-10,G-50,4,FX_C.ice)}
      if(mv==='idle'){for(let i=0;i<2;i++){const u=((k+i*24)%48)/48;if(u<.8)bubble(x+8+i*5+Math.sin(u*9+i)*2,G-36-u*26)}}
      if(mv==='attack'){bits(p,k-4,x-4,G-40,8,FX_C.ice,{sp:1.6,seed:2,life:8});star(p,k-13,H+44,G-28,11,['#b8342a','#ff9e5c','#ffd6a0','#ffffff']);bits(p,k-13,H+44,G-28,16,['#c4560f','#f08019','#ffa636','#ffd27a'],{sp:3,seed:5});
        for(let i=0;i<3;i++){const u=k-15-i*3;if(u>=0&&u<16)bubble(H+40+i*6,G-30-u*1.6)}}
      if(mv==='hurt'||mv==='stun')bits(p,k,x-6,G-38,12,FX_C.ice,{sp:2.4,seed:2});
      if(mv==='escape'){bits(p,k,x-4,G-38,12,FX_C.ice,{sp:2.4,seed:2});const X=x+9;hole(X,k<10?0:k<14?(k-10)*2.2:k<34?9:Math.max(0,9-(k-34)*1.5));
        if(k>=12&&k<34)crack(X,14);const s=k-27;puff(p,s,X,G,8,FX_C.ice,4);bits(p,s,X,G-2,22,W,{sp:2.8,up:3,seed:9,life:13});ring(p,s,X,G+1,6,26,FX_C.ice,.25,8);
        for(let i=0;i<3;i++){const u=s-4-i*3;if(u>=0&&u<12)bubble(X-3+i*3,G-3-u*1.2)}}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
  MONSTERS.clione=M;
}
if(typeof module!=='undefined')module.exports={clioneDraw,CLIONE_C};
