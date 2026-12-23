'use strict';
// Cyber Tokyo (the fourth collection, 12/23): cyberninja, holohalo, glitchvisor, dronewings, beamkatana.
// Near-black indigo armour; every piece is lit from inside by the same cyan, magenta is the second light, and small yellow marks warn.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,max,min,sin,cos,PI,abs,hypot:hyp,sqrt}=Math,rad=PI/180,mod=(a,b)=>(a%b+b)%b;
  const AR=['#141030','#262052','#413a88','#8480dc'],CY=['#0a6cb8','#12b4f0','#5cf0ff','#d8ffff'],MG=['#8a1080','#f02ca8','#ff7cd4','#ffd8f4'],YE='#e8ff3a',W='#ffffff';
  const rnd=(x,y)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};

  // ================= the outfit
  {
    const{sew,BODICE,lag,beat,clamp,at,one,poly,line,flare,cuff,guard,soles,legs}=W0.sewing,kind=k=>typeof k==='string'&&k.startsWith('cyber-')?k.slice(6):null;
    // the breastplate: a V of light with a core in its point, ribs under it, a magenta belt
    const top=sew(BODICE,(x,y,s)=>{
      if(y===0)return AR[0];if(y===6)return x===8?YE:MG[clamp(s,0,2)];
      const v=4-abs(x-7);if(y===v)return x===7?W:CY[2];if(y===v+1&&y<5)return CY[0];
      if(y===5)return AR[x%2?0:clamp(s)];return y<v?AR[clamp(s+1)]:AR[s]});
    Object.assign(WD_C,{cyberarmor:AR,cyberunder:['#100d26','#1c183e','#2f2a64','#5a56a8'],cyberboot:['#141030','#241e50','#413a88','#8480dc']});
    Object.assign(W0.tops,{cybertop:top.rows});
    W0.outfits.cyberninja={top:'cybertop',topC:'cyberarmor',c:top.c,legs:'cyberunder',upper:'cyberarmor',shoe:'cyberboot',skirt:'cyberarmor',sleeve:4.8,stripe:CY[2],cyberset:'cyberninja',collar:'cyber-ninja',tail:'cyber-ninja',wide:'cyber-ninja'};

    const collar=W0.collar;W0.collar=(K,w)=>{if(!kind(w.collar))return collar(K,w);const{P,bx,by}=K,ph=beat(P);
      // shin plates with a line of light; a brighter bit of it runs down
      for(const[,foot,near]of legs(K)){const x=round(foot[0])+(near?1:0),y=near?P.near[1]:P.far[1];K.part([0,1,2].map(i=>[x,33+i+y,(i+ph)%4===0?W:CY[near?2:1]]))}
      soles(K,i=>i===ph*2||i===ph*2+1?W:CY[1],i=>i===ph+1?W:CY[0]);
      // the high collar: it stands up behind the neck, its edge lit
      K.part(poly([[5.5,11.5],[12,15],[21,16.5],[25,14.5],[22.5,20.6],[15,21],[9.5,20.4]].map(([x,y])=>[x+bx,y+by]),(x,y)=>x-bx<8.6+(y-by-12)*.42?AR[3]:x-bx>22?AR[1]:AR[2]),1);
      K.part([...line([5+bx,11+by],[9+bx,19+by],CY[2]),...line([25+bx,14+by],[22+bx,20+by],CY[1])]);
      // the scarf of light where it goes round the neck
      at(K,['.wWWccccc.','cWccccccCC','bcccccccbb','.bbbbbbb..'],{W,w:CY[3],c:CY[2],C:CY[1],b:CY[1]},11,18,1);
      // one great shoulder plate, three blades of it, with a light under each and a warning mark
      at(K,[
        'L............',
        'cL...........',
        '.cLL.........',
        '.dcLLLLL.....',
        '..dcclllLLL..',
        '..dllccccllL.',
        '.LddYdYdYdllL',
        '.clddddddddld',
        '..cbbbbbbbbc.',
        '..LLLllllldd.',
        '..dlllllddd..',
        '...cbbbbbc...',
        '....LLlld....'],{L:AR[3],l:AR[2],d:AR[1],c:CY[1],b:ph%2?CY[3]:CY[2],Y:YE},1,11,1);
      // the far shoulder has only a small guard
      at(K,['.LLl.','LlllD','cdddc'],{L:AR[3],l:AR[2],d:AR[1],D:AR[1],c:CY[1]},20,19,1)};

    // a ribbon of light: cyan on one side and magenta on the other, so it changes as it twists; at its end it breaks up into square bits
    const streamer=(K,a,b,c,w0,seed,ph,near)=>{const m=new Map(),N=90;
      for(let i=0;i<=N;i++){const t=i/N,u=1-t,wave=sin(t*7.4+seed-ph*PI/2)*2.2*t,X=u*u*a[0]+2*u*t*b[0]+t*t*c[0],Y=u*u*a[1]+2*u*t*b[1]+t*t*c[1]+wave,tw=cos(t*7+seed-ph*PI/2),w=w0*(.42+.58*abs(tw))*(1-t*.2),r=(tw>0)===near?CY:MG,x=round(X);
        for(let y=round(Y-w);y<=round(Y+w);y++){const v=(y-Y)/w;if(t>.62&&rnd((x+ph*2>>1)+seed*9,y>>1)<(t-.62)*2.3)continue;m.set(x+','+y,[x,y,v<-.55?(t<.7?W:r[3]):v<.1?r[2]:v<.62?r[1]:r[0]])}}
      K.part([...m.values()],1)};
    const tail=W0.tail;W0.tail=(K0,w)=>{if(!kind(w.tail))return tail(K0,w);
      const{P,bx,by}=K0,l=lag(P),ph=beat(P),low=max(P.near[1],P.far[1])<0?99:36,K={...K0,part:(q,s)=>K0.part(q.filter(p=>p[1]<=low&&p[0]>-16),s)},b=max(0,l);
      const p=(x,y)=>[x+bx,y+by];
      streamer(K,p(12,19),p(2-l*.4,11+b*.5),[max(-15,-14+bx*.6-l*.4),8+by*.7+b*1.2],3,2,ph,false);
      streamer(K,p(12,20),p(3-l*.8,31-b*1.6),[max(-15,-14+bx*.6-l*.5),29+by*.7-b*1.3],3.3,.4,ph,true);
      // loose bits of light
      for(const[x,y,c]of[[[-12,20,CY],[-4,6,MG]],[[-14,18,CY],[-7,4,MG]],[[-10,22,MG],[-10,3,CY]],[[-13,24,MG],[-2,8,CY]]][ph])K.part([[x+bx*.5,y+by,c[3]],[x+1+bx*.5,y+by,c[2]],[x+bx*.5,y+1+by,c[2]],[x+1+bx*.5,y+1+by,c[1]]].map(([a,q,k])=>[round(a),round(q),k]))};

    const sleeve=W0.sleeve;W0.sleeve=(K,w,e,h)=>{if(!kind(w.wide))return sleeve(K,w,e,h);const ph=beat(K.P);
      w.stripe=[CY[2],W,CY[2],CY[1]][ph]; // the light along the upper arm pulses (w is this picture's own copy)
      guard(K,e,h,5.8,AR,.15);cuff(K,e,h,5.2,[CY[1],ph%2?W:CY[2],CY[2],CY[3]],1.8)};

    const skirt=W0.skirt;W0.skirt=(K,w)=>{if(!w.cyberset)return skirt(K,w);const ph=beat(K.P); // plates that hang from the belt, cut to points
      flare(K,6,(u,v,s,x,y,j,i)=>{const q=u*3.2,f=q-floor(q),low=3.4+3*(1-abs(f-.42)*1.7);if(j===0)return MG[clamp(s,0,2)];if(f<.1||j>low)return null;
        return j>low-1.1?((floor(q)+ph)%3===0?CY[2]:AR[3]):f<.3?AR[2]:j===2&&floor(q)===1&&f>.4&&f<.75?YE:AR[clamp(s-1,0,1)]},2.4)};
  }

  // ================= the hat: a small projector in the hair, and over it a crown of light that turns. Every so often a slice of it slips
  W0.hats.holohalo=W0.hat({fit:1},(S,n)=>{
    const cx=9,cy=-3.4,rx=11,ry=1.9,px=[],T=n/4,shift=y=>n===2&&y===-5?2:0;
    const wall=(front)=>{const o=[];for(let x=-2;x<=20;x++){const u=(x-cx)/rx;if(abs(u)>1)continue;const s=sqrt(1-u*u),yb=cy+(front?1:-1)*ry*s,a=(front?Math.acos(u):2*PI-Math.acos(u))/(2*PI)*8+T,f=mod(a,1),k=1-abs(f-.5)*2,h=front?1.9+6*k**1.25:2.2;
        for(let y=Math.ceil(yb-h);y<=yb;y++){const e=y-(yb-h),b=yb-y,g=shift(y);let c;if(front)c=b<1?CY[3]:e<1?W:b>1.4&&b<3.2&&k>.7?(mod(floor(a),3)===0?YE:MG[1]):mod(y,2)?CY[1]:CY[2];else c=e<1?CY[0]:mod(y,2)?'#122a70':'#0d3f8c';
          if(g)c=front?(mod(y,2)?MG[2]:MG[1]):c;o.push([x+g,y,c])}}return S.part(o,front?1:0)};
    const bit=i=>{const a=(i*72+n*18)*rad,x=round(cx+cos(a)*14.4),y=round(cy+1+sin(a)*4.4),r=[CY,MG,CY,CY,MG][i];S.part(sin(a)>0?[[x,y,r[3]],[x+1,y,r[2]],[x,y+1,r[2]],[x+1,y+1,r[1]]]:[[x,y,r[1]],[x+1,y,r[1]]],0);return 0};
    for(let i=0;i<5;i++)if(sin((i*72+n*18)*rad)<=0)bit(i);
    wall(false);
    // light rising from the projector
    for(const[x,h]of[[6,2],[9,3],[12,2]])S.part(Array.from({length:h},(_,j)=>[x+(x-9)*j*.3,-j,(j+n)%2?CY[2]:CY[0]]));
    S.put(['.LLLl.','LdyydD','.dddd.'],{L:AR[3],l:AR[2],d:AR[1],D:AR[0],y:n%2?W:CY[2]},6,0,1);
    wall(true);
    for(let i=0;i<5;i++)if(sin((i*72+n*18)*rad)>0)bit(i);
  },1);

  // ================= the face: a thin dark visor. Two bright eyes on it do what your own eyes do, and now and then the picture jumps
  {
    const pics={},EYE={calm:['.X..X.','.X..X.','......'],blink:['......','.X..X.','......'],shout:['.X..X.','.X..X.','.X..X.'],happy:['.X..X.','X.XX.X','......'],hurt:['X..X..','.X..X.','X..X..']};
    const draw=(f,n)=>W0.canvas(-8,-9,16,12,S=>{
      const G=['#0c0a24','#161440'],jump=f!=='blink'&&n===2,hot=f==='shout'||f==='hurt';
      // what it reads, thrown on the air in front: three bars and a blinking mark
      [[-3,[3,2,4,2]],[-1,[2,4,3,3]],[1,[4,3,2,4]]].forEach(([y,l],i)=>S.part(Array.from({length:l[n]},(_,x)=>[11+x,y,x===0?(i===1?MG[2]:CY[3]):i===1?MG[1]:CY[1]])));
      // the glass: a long slab that comes to an edge in front
      S.part([-2,-1,0,1,2,3,4,5,6,7].map(x=>[x,-1,abs(x-[-1,2,5,7][n])<1.5?W:CY[2]]),1);
      const o=[];for(let y=0;y<3;y++)for(let x=-3;x<=(y===0?8:y===1?7:6);x++)o.push([x,y,x===-3?CY[0]:y===0&&x>6?CY[2]:y===1&&x===7?CY[1]:y===2?(x<-1?AR[1]:G[1]):G[y===0?1:0]]);S.part(o,1);
      S.part([-1,0,1,2,3,4,5].map(x=>[x,2,hot?MG[0]:'#0f4c94']));
      // its eyes; when the picture jumps, a magenta copy slips out beside them
      const E=EYE[f]||EYE.calm,eye=(dx,c)=>E.forEach((r,y)=>[...r].forEach((k,x)=>k==='X'&&S.part([[x+dx+(jump&&y===1?1:0),y,c]])));
      if(jump)eye(-1,MG[1]);if(jump)S.part([[8,1,MG[2]],[9,1,MG[1]],[-4,1,MG[1]]]);eye(0,hot?'#ffd8f4':'#e8ffff')});
    const get=(f,n)=>pics[f+n]||(pics[f+n]=draw(f,n));
    W0.faces.glitchvisor={hide:1,...get('calm',0),pose:P=>get(P.face,W0.phase(P))};
  }

  // ================= the back: a flight unit, and round it blades of laser light that hold their places in the air
  {
    const{scan,lag,along,tick,cyc,star}=W0.backTools;
    W0.backs.dronewings=K=>{const{bx,by}=K,l=lag(K.P),t=tick(K),q=cyc(t,4),open=[0,1,2,1][q],s=l*2+open*3.2,o=[max(8,10+bx),21+by];
      // one blade: a dark holder at the near end, then light with a white-hot edge, cut off on the slant
      const blade=(d,a,n,w,r,hot)=>{const c=cos(a*rad),z=sin(a*rad),p=[o[0]+c*d,o[1]+z*d];
        K.part(along(p,a,n,w,(u,v0)=>{if(u>n*.66&&u<n*.66+1.1)return null;const v=v0*(c<0?-1:1);if(u<0||u>n||abs(v)>w/2)return null;if(u>n-(v+w/2)*2.2)return null;if(u<w*.5&&abs(v)>w/2-(1+u)*.7)return null;
          if(u<4){return u>3?CY[3]:v<-.5?AR[3]:AR[1]}
          const e=v+w/2;const run=hot&&cyc(round(u)-q*5,20)<4;return e<1?(run||u>n*.82?W:r[3]):e<2.1?(run?W:r[2]):r[1]}),1);
        const m=[p[0]+c*1.6,p[1]+z*1.6];K.part([[round(m[0]),round(m[1]),YE]])};
      // the far wing, in magenta
      blade(15,-41-s*.4,23,4.6,MG,0);blade(15,-19+s*.3,21,4.4,MG,0);blade(14,3+s*.7,15,4,MG,0);
      // the near wing, long at the top
      blade(7,144-s*1.2,11,3.6,MG,0);blade(8,165-s*1.1,16,4.2,CY,1);blade(8.6,-174-s,20,4.4,CY,1);blade(9,-151-s*.7,25,4.8,CY,1);blade(9.4,-127-s*.4,27,4.8,CY,1);
      // the unit between them and its exhaust
      K.part(put(['.LLLl.','LllllD','LlccdD','lcWWcD','lcWWcD','dlccdD','.dddD.'],{L:AR[3],l:AR[2],d:AR[1],D:AR[0],c:CY[1],W:q%2?W:CY[3]},round(o[0])-5,round(o[1])-3),1);
      const f=[5,7,6,8][q]+max(0,-by)*.4,x0=round(o[0])-4,y0=round(o[1])+4;K.part(scan(x0-1,y0,x0+4,min(37,y0+f),(x,y)=>{const j=(y-y0)/f,h=2.2*(1-j*.8),d=abs(x-x0-1.5+l*j*.6);return d>h?null:j<.35?W:d<h*.5?CY[3]:j<.7?CY[2]:CY[1]}),1);
      // glints that come loose from the tips
      for(const[a,n,k]of[[-127-s*.4,35,0],[-174-s,29,2],[-19+s*.3,37,1]])if(cyc(t+k,4)===0){const x=o[0]+cos(a*rad)*n,y=o[1]+sin(a*rad)*n;if(x>-14&&y>-13)K.part(star(x,y,k===1?MG[2]:CY[2]))}};
  }

  // ================= the weapon: a black katana with a lit edge. It cuts twice: a cyan line, and a magenta one behind it
  {
    const{plot,beat,at,star,inside,cyc}=W0.armTools;
    const arm={sweep:(k,t,x,y)=>{if(k<.38)return k<.12?W:k<.22?CY[3]:k<.3?CY[2]:CY[1];if(k<.55)return null;if(t<.3&&cyc((x>>1)+(y>>1),2))return null;return k<.62?MG[3]:k<.78?MG[2]:k<.92?MG[1]:MG[0]},
      draw(K0){const len=26,low=36.5-K0.hand[1];let K=K0;if(len*K.uy>low){const uy=low/len;K={...K0,uy,ux:sqrt(1-uy*uy)*(K0.ux<0?-1:1)}}
        const n=beat(K,4);
        plot((t,d0)=>{const d=d0+max(0,t-3)**2*.0052; // it bends back a little towards the tip
          if(t>=4&&t<=27){const lo=-2,hi=1.8-(t>22?(t-22)*.66:0);if(d>=lo&&d<=hi+.1){const e=hi-d; // the edge is underneath, as you hold it
            if(e<.95)return[1,cyc(round(t)-n*5,20)<4?W:CY[3]];if(e<1.9)return[1,CY[2]];if(e<2.7&&t<21)return[1,CY[0]];return[1,d<lo+.95?AR[3]:t>6&&t<18&&cyc(round(t),4)===0?MG[1]:AR[1]]}}
          if(t>=2.4&&t<4.4&&abs(d)<=3.7)return[2,abs(d)>2.7?MG[2]:d<0?AR[3]:AR[2]];
          if(t>=-7&&t<2.6&&abs(d)<=1.35){if(t<-5.8)return[0,MG[1]];return[0,cyc(t+abs(d)*.9,2.6)<1.1?(d<0?YE:'#a8c41c'):AR[d<0?1:0]]}
        },3)(K);
        const s=[[27,3.4],[20,5],[12,4.6],[24,-5]][n],[x,y]=at(K,...s);K.part(inside(n===0?star(x,y,CY[2]):[[x,y,CY[3]],[x+1,y,CY[2]]]));const[a,b]=at(K,...[[9,-5],[16,-5.4],[22,-6],[6,5]][n]);K.part(inside([[a,b,MG[2]],[a+1,b,MG[1]]]))}};
    HERO_ARMS.beamkatana=arm;if(!HERO_WEAPONS.includes('beamkatana'))HERO_WEAPONS.push('beamkatana');
  }
})();
