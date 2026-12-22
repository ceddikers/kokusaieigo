'use strict';
// room pieces, the ten worlds (see js/room-more.js): rugs. null inside the circle shows the floor, so a rug can have a shape of its own.
// A rug lies flat, more than twice as wide as it is high on the screen, so marks that run across are drawn thicker.
{
  const R=HOME_MORE.rug,abs=Math.abs,fl=Math.floor,hyp=Math.hypot,sin=Math.sin,cos=Math.cos,sqrt=Math.sqrt,max=Math.max,min=Math.min,PI=Math.PI,md=(a,b)=>(a%b+b)%b,rnd=(...a)=>SquareArt.rand(...a),smo=(...a)=>SquareArt.smooth(...a);
  const oval=(u,v,a,b,p,q)=>((u-a)/p)**2+((v-b)/q)**2; // under 1 inside
  const line=(u,v,x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,t=max(0,min(1,((u-x0)*dx+(v-y0)*dy)/(dx*dx+dy*dy)));return[hyp(u-x0-dx*t,v-y0-dy*t),t]};

  // a pile of pancakes with butter, syrup running down, and berries
  R.pancakerug=(u,v,r,a)=>{const V=v*1.06,top=hyp(u/.93,(V+.12)/.86),e=top+.012*sin(a*7);
    if(e>1){for(const[k,c]of[[.1,0],[.22,1]]){const q=hyp(u/.93,(V+.12-k)/.86);if(q<1&&V>-.1)return q>.965?'#8a4a1e':c?'#c88440':'#e8b468'}return null}
    if(e>.95)return u+V<-.5?'#ffe0a0':'#a8602a';if(e>.86)return u*.6+V<-.35?'#f6c878':'#d08c44';
    for(const[x,y,c]of[[.5,-.42,0],[.64,-.28,1],[.42,-.24,1],[.56,-.12,0]]){const q=oval(u,V,x,y,.095,.13);if(q<1)return c?(q<.3&&u<x?'#a8b4f4':u<x?'#6470c8':'#3c4490'):(oval(u,V,x-.03,y-.05,.02,.03)<1?'#ffffff':(fl(u*40)+fl(V*26))%5===0?'#ffe2a0':u<x?'#f4545e':'#c02c44')}
    if(abs(u+.06+V*.2)<.25&&abs(V+.17-u*.12)<.2){const s=V+.17-u*.12;if(s>.12)return'#f0c040';if(u+.06+V*.2>.19)return'#e8b030';return s<-.12||u+.06+V*.2<-.19?'#fffbe0':'#fff09a'}
    const w=.5+.13*sin(a*3+.6)+.07*sin(a*5+2),drip=[[1.9,.2],[2.6,.14],[.75,.16],[-2.7,.13]].some(([t,k])=>abs(md(a-t+PI,2*PI)-PI)*r<k*.5&&top<.98);
    if(top<w||drip)return top>w-.05&&!drip?'#8c3f14':oval(u,V,-.36,-.38,.12,.05)<1||oval(u,V,-.3,.2,.2,.035)<1?'#ffcf80':u+V<-.25?'#d47c2c':'#b45c1c';
    return smo(u*9+5,V*6+5,601)>.6?'#ecb45c':'#f4c674'};

  // X: u stretched, so a shape is as wide as it is high on the screen
  const wide=u=>u*2.4;

  // a web on violet, with one small friendly spider
  R.webrug=(u,v,r,a)=>{const n=8,q=md(a,2*PI/n)-PI/n,sag=1-.13*(1-Math.pow(q*n/PI,2)),e=r/sag;if(e>1)return null;const X=wide(u),x=X-1.02,y=v-.2;
    // one small friendly spider on its thread
    if(oval(x,y,0,0,.33,.3)<1){for(const s of[-1,1]){const w=oval(x*s,y,.13,-.05,.1,.12);if(w<1)return oval(x*s,y,.1,-.02,.05,.07)<1?'#1a1024':'#ffffff';if(oval(x*s,y,.24,.08,.06,.04)<1)return'#ff8ab0'}if(y>.09&&y<.15&&abs(x)<.09)return'#ffd0dc';return x+y<-.2?'#c08cf0':oval(x,y,0,0,.33,.3)>.72?'#5c3490':'#8a58c4'}
    for(const s of[-1,1])for(const b of[-.2,-.05,.1,.24]){const l=min(line(x*s,y,.25,b*.6,.48,b-.13)[0],line(x*s,y,.48,b-.13,.58,b+.1)[0]);if(l<.032)return'#c08cf0'}
    if(abs(x)<.024&&y<0)return'#ffffff';
    if(e>.94)return'#ff9a3c';if(e>.88)return'#2a1640';
    for(let k=0;k<n;k++){const t=k*2*PI/n;if(line(X,v,0,0,wide(cos(t)),sin(t))[0]<.026)return'#f0e8ff'}
    for(const k of[.2,.42,.65])if(abs(e-k)<.009+.016*abs(sin(a)))return'#d0b8f4';
    return md(fl((a+4*PI)/(2*PI/n))+(e<.2?0:e<.42?1:e<.65?2:3),2)?'#4e2f80':'#40266c'};
  // something enormous stepped here: a print pressed into moss, with a ring of leaves
  const TOES=[[-1.02,1.18],[0,.9],[1.02,1.18]];
  R.footrug=(u,v,r,a)=>{if(r>.86){const n=22,q=md(a,2*PI/n)*n/(2*PI)-.5,t=(r-.86)/.14,w=.5*sin(PI*min(1,t*.8+.2));if(abs(q)<w)return abs(q)<.07?'#c8f08c':q*(cos(a)>0?1:-1)<0?'#5cb050':'#37843e';return r>.92?null:'#1f5a34'}
    if(r>.81)return'#ffb04a';
    // a heel and three fat toes, each with a claw
    const X=wide(u),V=v,F=(X,V)=>{let e=((X/.36)**2+((V-.5)/.22)**2)-1;for(const[b,L]of TOES){const g=X*sin(b)-(V-.45)*cos(b),l=X*cos(b)+(V-.45)*sin(b);e=min(e,((g-L*.68)/(L*.36))**2+(l/.165)**2-1,g>0&&g<L*.6?abs(l)/.085-1:9)}return e};
    for(const[b,L]of TOES){const g=X*sin(b)-(V-.45)*cos(b),l=X*cos(b)+(V-.45)*sin(b),t=(g-L*.98)/.27;if(t>=0&&t<1&&abs(l)<.115*(1-t)+.01)return l<0?'#fffbe8':'#f0d8a0'}
    const e=F(X,V);if(e<0)return F(X-.07,V-.07)>=0?'#ffb04a':F(X+.09,V+.09)>=0?'#7c2a14':smo(X*3+5,V*5+5,611)>.62?'#f0702e':'#d8541e';if(F(X-.08,V-.08)<0)return'#2f7440';
    const m=smo(u*7+9,v*5+9,612);return m>.62?'#7cc45c':m<.36?'#4a9a4a':'#5cb050'};
  // a game pad: a cross, two sticks and four round buttons
  R.padrug=(u,v)=>{const V=v*.98,x=abs(u),body=(x,V)=>{const a=oval(x,V,.5,-.06,.47,.6),b=oval(x,V,.68,.42,.27,.5);return min(a,b,x<.55&&V>-.56&&V<.36?.2:9)},b=body(x,V);if(b>1||hyp(u,v)>.995)return null;
    if(b>.84||x<.55&&(V<-.5&&V>-.56&&x<.4||V>.3&&V<.36&&x<.36))return V<-.1||u<-.5?'#8cf4ff':'#2a9ac8';
    const L=u+.5,M=V+.16;if(abs(L)<.24&&abs(M)<.1||abs(M)<.32&&abs(L)<.078){if(abs(L)<.05&&abs(M)<.07)return'#8a86c0';return L+M<-.16?'#ffffff':abs(L)<.24&&abs(L)>.2||abs(M)>.27?'#a09cd0':'#dcdcf8'}
    for(const[p,q,c]of[[.5,-.42,['#ffe98a','#f4b82e']],[.5,.12,['#8cf0a0','#3cb85c']],[.36,-.15,['#8ce4ff','#2f9ce4']],[.64,-.15,['#ff9ac4','#ec4488']]]){const e=oval(u,V,p,q,.075,.125);if(e<1)return u-p+V-q<-.03?'#ffffff':e<.75?c[0]:c[1];if(e<1.7)return'#1a1c4c'}
    for(const s of[-1,1]){const e=oval(u,V,s*.2,.2,.13,.2);if(e<1)return e>.62?'#12143a':u-s*.2+V-.2<-.04?'#a8a4e8':'#6a66b4';if(e<1.3)return'#4a4c9c'}
    if(abs(V+.22)<.04&&abs(x-.1)<.05)return'#ff6fb8';if(oval(u,V,0,-.03,.04,.06)<1)return'#ffe25a';
    return b>.7&&V<0?'#3a3e98':V>.3?'#22245c':'#2c2f78'};

  // two cranes turning round one another among gold clouds
  R.cranerug=(u,v,r)=>{if(r>.965)return'#ffe08a';if(r>.89)return'#d8402e';if(r>.86)return'#ffe08a';
    const x=-abs(wide(u)),y=v,left=u<0; // one crane, and its mirror image
    if(line(x,y,-.16,-.33,-.4,-.4)[0]<.028)return'#f0b83e';if(oval(x,y,-.47,-.41,.13,.1)<1)return y<-.42?'#f03040':x>-.42&&y>-.41&&x<-.37?'#22243c':'#ffffff';
    if(min(line(x,y,-.55,-.36,-.6,-.16)[0],line(x,y,-.6,-.16,-.5,.04)[0],line(x,y,-.5,.04,-.66,.2)[0])<.055)return y>-.3&&y<.08?'#22243c':'#ffffff'; // the neck
    {const p=x+.86,q=y-.2,t=Math.atan2(q,p),R=hyp(p,q);if(q<.04&&R<.98&&t<-1.25&&t>-3.0){const k=(t+3)/1.75,n=md(k*8,1),L=.72+.24*sin(PI*k*.9+.25)-.1*abs(n-.5);if(R<L){if(R>L-.2)return n<.14?'#5a6488':'#22243c';if(n<.16&&R>.34)return'#a8b8d8';return R<.4&&k>.5?'#ffffff':k<.35?'#dbe4f2':'#ffffff'}}} // the raised wing, black where the feathers end
    if(oval(x,y,-.86,.24,.38,.17)<1)return y>.31?'#b8c6e0':'#ffffff';if(line(x,y,-1.16,.27,-1.44,.38)[0]<.085)return x<-1.3||y>.33?'#22243c':'#3c4060'; // the body and its dark tail
    if(line(x,y,-.94,.4,-1.3,.6)[0]<.022||line(x,y,-.82,.4,-1.1,.64)[0]<.022)return'#5a6488';
    if(oval(wide(u),y,0,.1,.24,.24)<1)return u*2+y<.02?'#ffe898':'#f4c04a'; // the moon between them
    for(const[p,q,w]of[[-.28,.58,.34],[-.6,.66,.26],[0,.66,.4],[-1.66,-.1,.2],[-1.8,.0,.16]])if(oval(x,y,p,q,w,.09)<1)return y<q-.02?'#fff0b0':'#f0b83e';
    const X=wide(u)*3.4,c=fl(y*7),e=md(X+md(c,2)*.5,1)-.5,k=hyp(e,md(y*7,1)-1);return k<.52&&k>.4?'#3a5498':'#2a3f7c'};
  // a sleepy polar bear
  R.polarrug=(u,v)=>{const E=(s,p,q)=>oval(u*s,v,.62,-.55,p,q);const f=oval(u,v,0,.12,.93,.8);
    if(f>1){for(const s of[-1,1]){if(E(s,.24,.3)<1)return E(s,.14,.18)<1?'#c4b0e8':E(s,.24,.3)>.8?'#9cb8e0':'#eef5fd'}return null}
    if(f>.9)return u+v<-.3?'#d4e4f8':'#9cb8e0';
    for(const s of[-1,1]){const x=u*s;if(v>.0&&oval(x,v,.38,-.02,.15,.14)<1&&oval(x,v,.38,-.07,.15,.13)>.9)return'#2c3050';if(oval(x,v,.64,.26,.12,.1)<1)return'#ffb8cc'}
    if(oval(u,v,0,.14,.15,.12)<1)return v<.09&&u<.03?'#7c86b0':'#2c3050';if(v>.22&&v<.52&&(abs(u)<.016&&v<.36||abs(hyp(abs(u)-.12,(v-.34)*.9)-.12)<.03&&v>.35))return'#4a5078';
    // a flake of snow on its forehead
    {const x=u+.0,y=(v+.42)*.8,q=hyp(x,y),t=abs(md(Math.atan2(y,x)+PI/6,PI/3)-PI/6);if(q<.15&&q*sin(t)<.018||q<.1&&q>.055&&abs(q*sin(t)-(q-.055)*.8)<.018)return'#7cb4f0'}
    if(oval(u,v,0,.32,.4,.32)<1)return'#ffffff';return oval(u,v,-.3,-.36,.34,.18)<1?'#ffffff':v>.62?'#d4e4f8':'#e8f1fb'};

  // a record, still warm from the player
  R.recordrug=(u,v,r,a)=>{if(r<.045)return'#f4f4ff';if(r<.075)return'#2a1030';
    if(r<.37){const t=abs(md(a+PI/2,2*PI/5)-PI/5)/(PI/5);if(r>.345)return'#ffe27a';if(r<.12+.16*Math.pow(t,1.5))return u+v<0?'#fff6c0':'#ffd23f';return r>.3?'#a02a80':u+v<0?'#f060b8':'#d03c9c'}
    if(r<.395)return'#0c0a14';const s=abs(md(a+.62,PI)-PI/2),shine=max(0,1-abs(s-PI/2+0)/.34)+0*s,s2=max(0,1-abs(md(a+1.25,PI)-PI/2-0>PI/4?1:md(a+1.25,PI)/.16)),g=md(r*24,1);
    if(r>.965)return u+v<-.4?'#6a6484':'#2a2638';if(abs(r-.62)<.012||abs(r-.8)<.012)return'#0c0a14';
    if(shine>.15)return g<.34?(shine>.6?'#8f7ad0':'#4a3f78'):shine>.6?'#6a58a8':'#352d58';if(s2>.3)return g<.34?'#3f7ea0':'#284a66';return g<.34?'#2e2940':'#181424'};

  // four leaves, for luck
  R.cloverrug=(u,v,r,a)=>{if(r>.86){const n=26,q=md(a,2*PI/n)*n/(2*PI)-.5;if((q/.5)**2+((r-.9)/.09)**2>1&&r>.9)return null;return r>.955?'#8c60cc':(q/.26)**2+((r-.925)/.028)**2<1?'#fff0b0':'#b48ce8'}if(r>.82)return'#6c44a8';
    const X=u*1.5,V=v,leaf=(x,c)=>{c=abs(c);return min(((x-.45)**2+(c-.145)**2)/.0306,x>0&&x<.5?(c/(.335*Math.pow(x/.45,.8)))**2:9,9)};
    for(let k=0;k<4;k++){const t=k*PI/2+PI/4,g=(p,q)=>[p*cos(t)+q*sin(t),-p*sin(t)+q*cos(t)],[x,y]=g(X,V),e=leaf(x,y);if(x<-.02||e>1)continue; // a heart with its point in the middle
      if([[.05,0],[-.05,0],[0,.045],[0,-.045]].some(([p,q])=>{const[m,n]=g(X+p,V+q);return m<0||leaf(m,n)>1}))return X+V<-.12&&x>.2?'#c4f490':'#1f6438';
      if(abs(y)<.02)return'#c8f4a0';const w=x-.36+abs(y)*.55;return w>0&&w<.075?'#b4f08c':X*.6+V<-.14?'#64cc48':X*.6+V<.22?'#44b04c':'#33924a'}
    const s=line(X,V,.02,.06,.2,.74)[0];if(s<.05)return s<.028?'#7cd060':'#1f6438';
    const d=[[-.02,-.66],[.72,.0],[-.72,.02],[-.22,.68],[.56,.5],[-.52,-.52]].map(([p,q])=>[(u-p)*2.4,v-q]).find(([p,q])=>hyp(p,q)<.15);if(d){const q=hyp(...d);return q<.05?'#ffd23f':abs(sin(Math.atan2(d[1],d[0])*2.5))>.35?(d[0]<0?'#ffffff':'#ffd8ec'):'#ff9ac8'}
    return smo(u*9+5,v*6+5,621)>.55?'#f0e6ff':'#e2d2fa'};
  // the rose of a compass in brass on navy
  R.compassrug=(u,v,r,a)=>{if(r>.96)return'#fff0b0';if(r>.93)return'#a8701c';if(r>.8){const n=md(Math.round(a/(PI/12)),3)===0,q=abs(md(a+PI/24,PI/12)-PI/24)*r;return q<(n?.024:.012)?(n?'#a82434':'#8c5a14'):r>.9?'#ffdf80':'#e8b844'}if(r>.77)return'#8c5a14';if(r>.745)return'#ffe08a';
    if(r<.115)return r<.06?'#ff6a5a':r>.095?'#8c5a14':u+v<0?'#fff8d0':'#e0a83a';
    for(const[o,L,w]of[[0,.74,.17],[PI/4,.6,.15]]){const q=md(a+o+PI/4,PI/2)-PI/4,x=r*cos(q),y=r*sin(q),h=w*(x<.17?x/.17:(L-x)/(L-.17));if(x<L&&abs(y)<h+.008){if(o)return y>0?'#d8e8ff':'#6c8ccc';return v<0&&abs(u)<abs(v)?(y>0?'#ff8a78':'#c82c3c'):y>0?'#fff4c4':'#d09430'}} // the long points in brass, north in red
    if(abs(r-.45)<.012+.012*abs(sin(a)))return'#e8b844';const w=smo(u*7+3,v*12+3,631);return r>.48&&w>.64?'#35559c':r<.45?'#2c4a8c':'#22376f'};
  // the sun itself, smiling
  R.sunrug=(u,v,r,a)=>{if(r<.43){if(r>.4)return'#a85c14';if(r>.37)return u+v<0?'#fff6c0':'#e4a930';
      for(const s of[-1,1]){const x=u*s;if(v>-.1&&v<.0&&abs(hyp(x-.15,(v-.02)*1.0)-.075)<.022)return'#8c3f14';if(oval(x,v,.15,-.15,.09,.022)<1)return'#a85c14';if(oval(x,v,.25,.07,.06,.055)<1)return'#ff9458'}
      if(abs(u-.0)<.022&&v>-.08&&v<.08||oval(u,v,0,.08,.045,.03)<1)return'#d8922c';if(v>.13&&abs(hyp(u,(v-.1)*1.1)-.14)<.026)return'#8c3f14';return u*.6+v<-.18?'#fff0a0':u*.6+v<.16?'#ffdc64':'#f8c444'}
    const n=16,q=md(a+PI/n,2*PI/n)-PI/n,i=md(Math.round(a/(2*PI/n)),2),t=(r-.43)/(i?.33:.42),wave=i?.07*sin(t*PI*1.6):0,w=.092*(1-t)*(i?1.05:1.2);if(t<1&&abs(q*r+wave*.6)<w)return q*r+wave*.6<0?(i?'#ffb84a':'#ffe88a'):(i?'#e87c2c':'#e4a930');
    if(r>.96)return'#ffe88a';if(r>.9){const k=md(a,PI/20)<PI/40;return k?'#e4a930':'#fff0b0'}if(r>.875)return'#8c1430';if(r>.85)return'#ffd75a';return r>.8?'#2ca0a8':smo(u*8+3,v*6+3,641)>.6?'#c02c48':'#a81e3e'};
}
