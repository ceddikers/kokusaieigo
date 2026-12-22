'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Chalk brothers: three sticks of chalk who practise their totem pole when school is out. White, the eldest, holds everybody
// up and says nothing. Pink, in the middle, could sleep anywhere and does. Yellow, on top, thinks he is the star.
{
  const RAMP=[['#8c93b4','#c9d0e2','#f0f3fa','#ffffff'],['#a8487c','#e67fac','#ffb3cf','#ffe3ee'],['#a87420','#e8b43a','#ffde6a','#fff7c4']];
  const WD=[18,15,14],HT=[25,20,18],LEG=2; // how wide and how tall each one is
  const EYES=[{ // White: heavy brows
      open:['kkkkk.kkkkk','...........','.kkk...kkk.','.kwk...kwk.','.kkk...kkk.'],strain:['kk.......kk','kkkk...kkkk','..kkk.kkk..','...........','kkkk...kkkk'],up:['.kkkk.kkkk.','k.........k','.wkk...wkk.','.kkk...kkk.','.kkk...kkk.'],wide:['kkkk...kkkk','...........','.kkk...kkk.','kwwwk.kwwwk','kwkwk.kwkwk','.kkk...kkk.'],
      shut:['kkkkk.kkkkk','...........','...........','k..k...k..k','.kk.....kk.'],hurt:['kkkkk.kkkkk','...........','.k.k...k.k.','..k.....k..','.k.k...k.k.'],angry:['kk.......kk','kkkk...kkkk','..kkk.kkk..','.kwkk.kkwk.','.kkk...kkk.']},
    { // Pink: long lashes, nearly always half shut
      open:['k..k...k..k','.kkk...kkk.','.kwk...kwk.','.kkk...kkk.'],half:['k.........k','.kkkk.kkkk.','..kk...kk..','..kk...kk..'],shut:['...........','...........','k..k...k..k','.kk.....kk.','k..k...k..k'],wide:['.kkk...kkk.','kwwwk.kwwwk','kwkwk.kwkwk','.kkk...kkk.'],hurt:['.k.k...k.k.','..k.....k..','.k.k...k.k.'],angry:['kk.......kk','.kkk...kkk.','.kwk...kwk.','.kkk...kkk.']},
    { // Yellow: one eyebrow up
      open:['......kkk','.........','kkkk..kk.','kwkk.kwkk','.kk..kkkk'],shut:['.........','.........','.kk...kk.','k..k.k..k'],wide:['.kkk.kkk.','kwwk.kwwk','kwkk.kwkk','.kk...kk.'],hurt:['k.k...k.k','.k.....k.','k.k...k.k'],angry:['kk.....kk','kkkk.kkkk','kwkk.kkwk','.kk...kk.'],aim:['kk.....kk','.kkk.kkk.','kkkk.kkkk','kwkk.kwkk','.kk...kk.']}];
  const MOUTH={line:['kkkkk'],strain:['.k.k.k.','k.k.k.k'],smile:['k...k','.kkk.'],o:['.kk.','kmmk','kmmk','.kk.'],shout:['kkkkkkk','kmmmmmk','kmtttmk','.kkkkk.'],grin:['kkkkkkk','kwwwwwk','.kkkkk.'],pout:['.kkk.','k...k'],zzz:['.kk.','kmmk','.kk.']};
  // one brother, standing at (32,52) on a little sheet of his own: B is him, A is his arms, which go on top of whoever he is holding
  function stick(n,o={}){
    const{eyes='open',mouth='line',arms='down',sq=0,snap=0,step=0,wave=0,gx=0}=o,r=RAMP[n],w=WD[n]+sq*.5,h=HT[n]-sq,B=pxSheet(64,66),A=pxSheet(64,66),x0=32,y0=52,hw=w/2,k={k:'#2b2140',w:'#ffffff',m:'#8a2446',t:'#ff8a9e'};
    for(const s of[-1,1]){const l=step*s>0?Math.abs(step):0;B.blob([[x0+s*hw*.5-1,y0-1.2-l,3.6,2.4,r]],1)}
    const slant=[.06,-.1,.34][n],o1=[],cut=y0-LEG-Math.round(h*.45);
    for(let i=-Math.ceil(hw);i<=hw;i++){const u=i/hw;if(Math.abs(u)>1)continue;const bot=y0-LEG+Math.sqrt(1-u*u)*1.6-1,top=y0-LEG-h+i*slant;
      for(let y=Math.round(top);y<=bot;y++){const v=y-top,q=(i*7+y*11+n*5+700)%23,t=u<-.62?3:u<.12?2:u<.68?1:0,b=snap&&y<cut+((i+40)%3)-1;
        o1.push([x0+i+(b?snap:0),y,r[q===0?Math.max(0,t-1):q===7&&t<3?t+1:t]])}}
    B.part(o1,1);
    // the flat end on top, worn at a slant, with a rubbed patch
    const e=[];for(let j=-3;j<=3;j++)for(let i=-Math.ceil(hw);i<=hw;i++){const d=(i/hw)**2+(j/2.5)**2;if(d<=1)e.push([x0+i+(snap||0),y0-LEG-h+i*slant+j,d>.62?r[2]:(i+j*2+30)%7===0?r[1]:r[3]])}B.part(e,1);
    if(snap)for(let i=-Math.floor(hw);i<=hw;i++)B.part([[x0+i,cut+((i+40)%3)-1,'#4a3f63']]);
    const fy=y0-LEG-h+[5,4,4][n],E=EYES[n][eyes]||EYES[n].open,fx=x0-Math.floor(E[0].length/2)-1+gx+(snap||0);
    B.map(E,k,fx,fy);const M=MOUTH[mouth];B.map(M,k,x0-Math.floor(M[0].length/2)-1+gx,fy+[7,6,6][n]);
    if(n===1)B.part([[fx-1,fy+5,'#f0568a'],[fx,fy+5,'#f0568a'],[fx+10,fy+5,'#f0568a'],[fx+11,fy+5,'#f0568a']]);
    // arms: stubby, of the same chalk
    const arm=(s,e1,h1)=>{const a=[x0+s*(hw-.6),y0-LEG-h*.45];A.limb(a,[x0+e1[0],y0+e1[1]],4.2,4,r,1).limb([x0+e1[0],y0+e1[1]],[x0+h1[0],y0+h1[1]],4,3.4,r,0);A.blob([[x0+h1[0],y0+h1[1],2.5,2.3,r]],0)},T=-LEG-h;
    const kinds={up:s=>arm(s,[s*(hw+4),T*.86],[s*(hw-1.5),T-4]),tada:s=>arm(s,[s*(hw+5),T*.62],[s*(hw+8),T*.98-(s<0?3:0)]),down:s=>arm(s,[s*(hw+2.4),T*.34],[s*(hw+1.6),T*.12]),hip:s=>arm(s,[s*(hw+5),T*.4],[s*(hw-.5),T*.2]),
      flail:s=>arm(s,[s*(hw+4),T*.6-Math.sin(wave+s)*3],[s*(hw+8),T*.6-Math.sin(wave+s)*8]),throw:s=>arm(s,[s*(hw+1)-7,T*.86],[s*(hw)-12,T*.8]),cock:s=>arm(s,[s*hw+5,T*.95],[s*(hw-3)+8,T-5]),
      point:s=>s<0?arm(s,[s*(hw+5),T*.5],[s*(hw+10),T*.55]):arm(s,[s*(hw+5),T*.4],[s*(hw-.5),T*.2]),pointR:s=>s>0?arm(s,[s*(hw+5),T*.5],[s*(hw+10),T*.55]):arm(s,[s*(hw+5),T*.4],[s*(hw-.5),T*.2]),fix:s=>arm(s,[s*(hw+4),T*.6],[s*(hw+1),T*.72])};
    if(arms!=='stiff')for(const s of[1,-1])(kinds[arms]||kinds.down)(s);
    return{B,A};
  }
  // put a little sheet down on a big one with its foot (32,52) at (X,Y), turned by a degrees
  const put=(S,T,a,X,Y,sep=1)=>{const q=a*Math.PI/180,c=Math.cos(q),s=Math.sin(q),o=[];for(let j=-58;j<=58;j++)for(let i=-58;i<=58;i++){const u=Math.round(32+i*c+j*s),v=Math.round(52-i*s+j*c),k=T.g[v]&&T.g[v][u];if(k)o.push([Math.round(X)+i,Math.round(Y)+j,k])}S.part(o,sep)};
  const CW=136,CH=124,CX=68,CG=108;
  // the pole: each stands on the one below, so a lean at the bottom carries the others with it
  const BASE={dx:0,rise:0,wl:0,pl:0,yl:0,pg:0,yg:0,px:0,yx:0,wsq:0,psq:0,ysq:0,wy:0,step:0,wave:0,we:'open',pe:'half',ye:'open',wm:'strain',pm:'smile',ym:'grin',wa:'up',pa:'up',ya:'tada',p:1,y:1,split:0,snap:0,gx:0,hide:0,mid:0,P:[0,0,0],W:[0,0,0],Y:[0,0,0],size:1};
  function draw(q){
    const p={...BASE,...q},S=pxSheet(CW,CH);if(p.hide)return S.g;const g=CG-1;
    const W=stick(0,{eyes:p.we,mouth:p.wm,arms:p.wa,sq:p.wsq,step:p.step,wave:p.wave,snap:p.snap}),Pk=stick(1,{eyes:p.pe,mouth:p.pm,arms:p.pa,sq:p.psq,wave:p.wave+1,step:p.split?p.step:0}),Y=stick(2,{eyes:p.ye,mouth:p.ym,arms:p.ya,sq:p.ysq,wave:p.wave+2,step:p.split?-p.step:0});
    if(p.split){for(const[T,[x,y,a]]of[[W,p.W],[Pk,p.P],[Y,p.Y]]){put(S,T.B,a,CX+x,g-y);put(S,T.A,a,CX+x,g-y)}return S.done()}
    const top=(x,y,a,n,sq,gap)=>{const l=HT[n]+LEG-sq+gap-1,r=a*Math.PI/180;return[x+Math.sin(r)*l,y-Math.cos(r)*l]};
    const w=[CX,g-p.wy],k=top(w[0],w[1],p.wl,0,p.wsq,p.pg),pk=[k[0]+p.px,k[1]],m=top(pk[0],pk[1],p.pl,1,p.psq,p.yg),r=p.yl*Math.PI/180,l=(HT[2]+LEG)/2,y=p.mid?[m[0]+p.yx-Math.sin(r)*l,m[1]-(p.mid>1?10:l)+Math.cos(r)*l]:[m[0]+p.yx,m[1]]; // mid: turned about his middle, not his feet
    put(S,W.B,p.wl,...w);if(p.p)put(S,Pk.B,p.pl,...pk);put(S,W.A,p.wl,...w);if(p.y)put(S,Y.B,p.yl,...y);if(p.p)put(S,Pk.A,p.pl,...pk);if(p.y)put(S,Y.A,p.yl,...y);
    return S.done();
  }

  const HURT={we:'hurt',pe:'hurt',ye:'hurt',wm:'strain',pm:'o',ym:'shout',ya:'flail'},sway=(k,a)=>Math.sin(k*.75)*a,ROW={split:1,wa:'down',pa:'down',ya:'down',wm:'line',pm:'pout',ym:'pout'};
  const hit=n=>tween(BASE,[[k=>({...HURT,dx:5,wl:4,pl:11,yl:20,yg:7,pg:1,wave:k}),2,1],[k=>({...HURT,dx:n>9?4:8,wl:6,pl:15,yl:27,yg:2,wave:k*.6}),n,2],[{dx:4,wl:-3,pl:-7,yl:-13,we:'wide',pe:'wide',ye:'wide',ya:'flail',ym:'o'},3,3],[{dx:1},2,2]]);
  // whose turn it is to shout in the quarrel: [who, from tick]
  const TURN=[[2,18],[1,24],[0,30],[2,36]],QUARREL=k=>{const who=TURN.filter(t=>t[1]<=k).pop(),n=who?who[0]:-1,u=who?k-who[1]:9,j=u<4?[3,5,3,0][u]:0;
    return{...ROW,snap:k<30?4:k<33?2:0,we:n===0?'angry':'strain',pe:n===1?'angry':n===0?'wide':'half',ye:n===2?'angry':n===0?'wide':'open',wm:n===0?'shout':'line',pm:n===1?'shout':'pout',ym:n===2?'shout':'pout',
      wa:n===0?(k%2?'tada':'flail'):k<33?'fix':'hip',pa:n===1?'pointR':'hip',ya:n===2?'point':'hip',W:[0,n===0?j:0,n===0?[-4,4][k>>1&1]:0],P:[-33,n===1?j:0,n===1?7:n===0?-7:0],Y:[31,n===2?j:0,n===2?-8:n===0?8:0]}};
  const M=MONSTERS.chalk={draw,w:CW,h:CH,x:CX,g:CG,land:19,gone:66,moves:{
    // they drop out of the night one after another, tak, tak, tak, each on the last one's head
    arrive:tween(BASE,[[k=>({p:0,y:0,wy:[112,72,40,14,0][k],we:'wide',wm:'o',wa:'flail',wave:k}),5],[{p:0,y:0,wsq:8,we:'shut',wa:'down'},2],[{p:0,y:0,we:'up',wa:'up',wm:'line'},4,2],
      [k=>({y:0,pg:[92,48,20,0][k],pe:'shut',pa:'down',pm:'zzz',we:'up',wm:'o'}),4],[{y:0,wsq:7,psq:6,we:'shut',pe:'shut',pa:'down',pm:'zzz'},2],[{y:0,pe:'half',pa:'up',pm:'line'},4,2],
      [k=>({mid:1,yg:[80,33,24,12,0][k],yl:-720+k*180,ya:'stiff',ye:'shut',pe:'half'}),5],[{wsq:7,psq:6,ysq:5,we:'shut',pe:'wide',ye:'shut',ya:'down',pm:'o'},2],
      [(k,u)=>({wl:sway(k,4*(1-u)),pl:sway(k-1,9*(1-u)),yl:sway(k-2,18*(1-u)),ye:'wide',ym:'o',ya:'flail',wave:k,pe:'wide'}),9],[{},6,3]]),
    // Pink drops off. The pole starts to go, Yellow panics, White shuffles underneath it, and Pink gets a telling-off
    idle:tween(BASE,[[{},8],[{pe:'shut',pm:'zzz',pl:-2,yl:-2},9,7],[{pe:'shut',pm:'zzz',wl:1,pl:5,yl:8,ye:'open',ym:'o'},7,7],[k=>({pe:'shut',pm:'zzz',wl:3,pl:11,yl:19,ye:'wide',ym:'shout',ya:'flail',wave:k*1.1,we:'up'}),8,6],
      [k=>({dx:Math.min(4,k),step:k%4<2?3:-3,wl:1,pl:5-k,yl:12-k*3,pe:'shut',pm:'zzz',ye:'wide',ym:'o',ya:'flail',wave:k,we:'strain'}),6,2],[k=>({dx:4,pe:'wide',pm:'o',pl:-1,yl:-6-(k%4<2?3:0),ye:'angry',ym:'shout',ya:'point'}),9,2],[k=>({dx:Math.max(0,4-k),step:k<5?(k%4<2?3:-3):0,pe:'half',ye:'shut',ym:'line',ya:'hip'}),6,2],[{},7,4]]),
    // Yellow makes himself stiff, Pink takes aim with him, and away he goes, drawing a chalk line behind him
    attack:tween(BASE,[[{wsq:6,psq:4,ye:'aim',ya:'down',pe:'open',we:'strain',ym:'line'},3,2],[k=>({wl:5,pl:13+(k>2?wob(k,.8):0),psq:2,mid:2,yx:5,yl:-90,ye:'aim',ya:'stiff',ym:'line',pe:'angry',pm:'line'}),9,3],[{wl:-7,pl:-24,y:0,pa:'throw',pe:'wide',pm:'shout'},2,1,'in'],[{wl:-6,pl:-28,y:0,pa:'throw',pe:'wide',pm:'shout'},5,2],
      [k=>({wl:0,pl:0,y:0,pe:'wide',pm:'o',we:'up',step:k>3&&k<9?(k%4<2?3:-3):0}),11,4],[{wsq:7,psq:6,ysq:6,ye:'shut',ya:'down',we:'shut',pe:'shut'},2,1],[{pl:2,yl:-3,ya:'tada',ye:'open'},5,2],[{},5,4]]),
    hurt:hit(4),stun:hit(18),
    // the pole comes down. White has snapped in the middle; everybody says it was somebody else; three ways to leave
    escape:[...tween(BASE,[[k=>({...HURT,dx:6,wl:4,pl:12,yl:22,yg:6+k*2,pg:1+k,wave:k}),3,1],[(k,u)=>({...ROW,dx:6,we:'hurt',pe:'hurt',ye:'hurt',wa:'flail',pa:'flail',ya:'flail',wave:k,snap:4,W:[0,0,(1-u)*6],P:[4-20*u,27*(1-u*u)+7*u,14-104*u],Y:[14+3*u,52*(1-u*u)+7*u,24+66*u]}),6],
        [{...ROW,dx:6,we:'shut',pe:'shut',ye:'hurt',snap:4,wsq:4,P:[-16,6,-90],Y:[17,6,90]},6]]),...tween({...BASE,...ROW,dx:6,snap:4,P:[-16,6,-90],Y:[17,6,90],pe:'shut',ye:'hurt'},[[(k,u)=>({...ROW,dx:6-u*12,snap:4,we:'wide',pe:'half',ye:'angry',P:[-16-17*u,6+Math.sin(u*3.1)*9-6*u,-90+90*u],Y:[17+14*u,6+Math.sin(u*3.1)*11-6*u,90-90*u]}),3]]),
      ...Array.from({length:24},(_,i)=>[{...QUARREL(i+18),dx:-6},1]),[{...ROW,dx:-6,we:'shut',pe:'shut',ye:'shut',wm:'pout',wa:'hip',pa:'hip',ya:'hip',W:[0,0,0],P:[-34,0,-6],Y:[32,0,6]},6],[{hide:1,dx:170},24]]},
    under(p,q,mx,G){if(q.split)for(const[x,y]of[q.P,q.Y]){const w=9-Math.min(5,y*.3);for(let i=-w;i<=w;i++)for(let j=0;j<3;j++)if((i/w)**2+((j-1)/1.6)**2<1)p(mx+x+i,G+j,'#9db4dc')}},
    fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint}=T;
      const stamp=(n,o,X,Y,a)=>{const S=pxSheet(64,64),{B,A}=stick(n,o);const F=pxSheet(64,66);F.part(B.g.flatMap((r,y)=>r.flatMap((c,i)=>c?[[i,y,c]]:[])),0).part(A.g.flatMap((r,y)=>r.flatMap((c,i)=>c?[[i,y,c]]:[])),1);
        const r=a*Math.PI/180,l=(HT[n]+LEG)/2;put(S,F,a,32-Math.sin(r)*l,32+Math.cos(r)*l,0);S.done().forEach((q,j)=>q.forEach((c,i)=>p(X-32+i,Y-32+j,c)))}; // about his middle
      // a line drawn in the air with the side of the chalk: gaps in it, and it crumbles from the old end
      const line=(pts,c,n,old=0)=>{for(let i=Math.floor(old);i<Math.min(n,pts.length);i++){const[X,Y]=pts[i];for(let j=-1;j<=1;j++)if(fxRand(i*3+j,7)>(j?.42:.12)+(i-old<14?.3-(i-old)*.02:0))p(X,Y+j,c[j?2:3])}};
      const dust=(s,X,Y,n,r=6)=>{puff(p,s,X,Y,r,RAMP[n],n+3);bits(p,s,X,Y-3,9,RAMP[n],{sp:2.2,up:1.6,seed:n+20,life:11})};
      if(mv==='arrive'){[[5,0,G,0],[15,0,G-27,1],[24,0,G-49,2]].forEach(([t,a,Y,n])=>{dust(k-t,x-7,Y,n);dust(k-t,x+7,Y,n,5);if(!n)ring(p,k-t,x,G+1,6,24,RAMP[0],.26,8)});glint(p,k-37,x+16,G-72,4)}
      if(mv==='idle'){if(k>=8&&k<36)for(let i=0;i<2;i++){const u=((k-8+i*8)%16)/16;glyph(p,u<.5?'z':'Z',x-17-u*6,G-44-u*14,'#ffb3cf')}if(k>=38&&k<46)for(let i=0;i<3;i++)p(x-14+i*3-(i===2?1:0),G-29+i%2-k%2,'#8fd8ff')} // Pink's snores, White's sweat
      const x0=x-22,y0=G-60,x1=H+50,y1=G-30,path=Array.from({length:82},(_,i)=>{const u=i/81;return[x0+(x1-x0)*u,y0+(y1-y0)*u*u]});
      if(mv==='attack'){puff(p,k-12,x,G,7);
        if(k>=12&&k<44)line(path,RAMP[2],k<19?(k-12.5)/6*82:82,k<25?0:(k-25)*4.8);
        if(k>=12&&k<19){const u=Math.min(1,(k-12)/6),[X,Y]=path[Math.round(u*81)];stamp(2,{eyes:'aim',mouth:'line',arms:'stiff'},X,Y,-93-u*9)}
        star(p,k-19,x1-3,y1,13,RAMP[2]);dust(k-19,x1-2,y1+4,2,8);bits(p,k-19,x1-2,y1,18,RAMP[2],{sp:3.4,seed:6});
        if(k>=19&&k<30){const u=(k-18)/12;stamp(2,{eyes:u<.3?'hurt':'shut',mouth:'o',arms:'flail',wave:k,sq:k<21?5:0},x1+6+(x-x1-6)*u,y1+(G-58-y1)*u-Math.sin(u*3.14)*30,-102+u*822)}
        dust(k-30,x,G-46,2,6)}
      if(mv==='hurt'||mv==='stun'){dust(k,x-10,G-20,0,5);dust(k,x-6,G-40,1,5);dust(k,x+2,G-56,2,5)}
      if(mv==='escape'){dust(k,x-10,G-20,0,5);dust(k,x-6,G-40,1,5);const X=x-6;star(p,k-4,x+6,G-16,8,RAMP[0]);dust(k-9,x-16,G,1,8);dust(k-9,x+30,G,2,8);dust(k-3,x+6,G-14,0);
        if(k>=9&&k<15)for(let i=0;i<3;i++){const a=k*.8+i*2.1;p(x+6+Math.cos(a)*11,G-32+Math.sin(a)*3,'#ffe27a');p(x+7+Math.cos(a)*11,G-32+Math.sin(a)*3,'#ffffff')}
        // "YOU!", in chalk, each in his own colour
        const YOU=[[[0,0],[2,3]],[[4,0],[2,3],[2,7]],[[7,1],[8,0],[10,0],[11,1],[11,6],[10,7],[8,7],[7,6],[7,1]],[[14,0],[14,6],[15,7],[17,7],[18,6],[18,0]],[[21,0],[21,4]],[[21,7],[21,7]]];
        TURN.forEach(([n,t],q)=>{const s=k-t;if(s<0||s>(q===3?6:7))return;const X1=X+[-11,-46,22][n],Y1=G-[44,38,36][n]-(s<2?2-s:0),r=RAMP[n];for(const l of YOU)for(let i=0;i<Math.max(1,l.length-1);i++){const a=l[i],b=l[i+1]||a,m=Math.max(1,Math.hypot(b[0]-a[0],b[1]-a[1]));
          for(let d=0;d<=m;d+=.8){const u=d/m,xx=X1+a[0]+(b[0]-a[0])*u+(s>>1&1),yy=Y1+a[1]+(b[1]-a[1])*u;p(xx+1,yy+1,'#23304e');p(xx,yy,r[2]);if(fxRand(Math.round(xx*3+yy*7),s>>1)>.45)p(xx+1,yy,r[3])}}});
        // three ways to leave: White goes end over end, Pink lies down and rolls off asleep, Yellow shoots himself at the sky
        const s=k-48;if(s>=0){
          {const w=Math.max(0,s-6),wx=X+w*5.2;if(wx<222)stamp(0,w?{eyes:'shut',mouth:'strain',arms:'stiff'}:{eyes:'shut',mouth:'pout',arms:'hip',sq:s>3?4:0},wx,G-13+(s>3&&!w?2:0)-Math.abs(Math.sin((w/4)*Math.PI))*5,(w/4)*90);for(let i=0;i<6;i++)puff(p,w-4-i*4,X+22+i*20,G,4,RAMP[0],i)}
          {const px=X-34-Math.max(0,s-3)*8.2;if(s<3)stamp(1,{eyes:'shut',mouth:'zzz',arms:'stiff'},X-34,G-9+s,-30*(s+1));else if(px>-24){for(let q=px+8;q<X-36;q++)if(fxRand(Math.round(q),3)>.35)p(q,G+8+(Math.round(q)%5===0?1:0),RAMP[1][1+Math.round(q)%2]); // the line he draws on the snow
              const S=pxSheet(48,40),a=-s*.75,r=6.6,ax=[13,-9];S.blob(Array.from({length:12},(_,i)=>[14+ax[0]*i/11,28+ax[1]*i/11,r,r,RAMP[1],-i*.6]),0);
              if(Math.cos(a)>-.05)for(const e of[-3.4,3.8])for(let d=-1;d<=1;d++)S.part([[21+(e+d)*.82-Math.sin(a)*3.6,23.5-(e+d)*.57-Math.sin(a)*5.2+(d?0:1),'#2b2140']]); // his shut eyes come round and go under again
              const cap=[];for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j);if(d<=6.6)cap.push([14+i,28+j,Math.abs(((Math.atan2(j,i)-a-d*.55)%(Math.PI*2)+Math.PI*2)%(Math.PI*2))<.8&&d>1.4?RAMP[1][1]:d>5.4?RAMP[1][2]:RAMP[1][3]])}S.part(cap,1);
              S.done().forEach((q,j)=>q.forEach((c,i)=>p(px-14+i,G+9-35+j,c)));if(s>4)puff(p,(s*2)%9,px+14,G+8,3,RAMP[1],s>>2);if(s%8<5)glyph(p,'z',px+4-(s%8)*.6,G-20-(s%8),'#ffb3cf')}}
          {const go=s-4;if(go<0)stamp(2,{eyes:'aim',mouth:'grin',arms:s<2?'tada':'stiff',sq:s<2?0:6},X+32+(s>1?wob(s,.6):0),G-10+(s>1?3:0),6);else{const P=Array.from({length:70},(_,i)=>[X+36+i*.55,G-12-i*1.6]);line(P,RAMP[2],go*14,Math.max(0,go-7)*8);const Y=G-14-go*17;if(Y>-26)stamp(2,{eyes:'aim',mouth:'shout',arms:'stiff'},X+34+go*6,Y,18);dust(go,X+32,G,2,8);star(p,go,X+33,G-4,8,RAMP[2])}}}}
    }};
  if(typeof module!=='undefined')module.exports={};
}
