'use strict';
// room pieces, second collection (see js/room-more.js): rugs. null inside the circle shows the floor, so a rug can have a shape of its own
{
  const R=HOME_MORE.rug,abs=Math.abs,hyp=Math.hypot,sin=Math.sin,cos=Math.cos,PI=Math.PI,md=(a,b)=>(a%b+b)%b,rnd=(...a)=>SquareArt.rand(...a);
  const oval=(u,v,a,b,p,q)=>((u-a)/p)**2+((v-b)/q)**2; // under 1 inside
  R.melon=(u,v,r,a)=>{if(r>.86)return sin(a*13+sin(r*40)*.5)>.25?'#1f6a3c':r>.95?'#3f9a4e':'#4fae58';if(r>.8)return'#d8f0b0';if(r>.75)return'#fff4e4';
    for(const[k,n,o]of[[.58,11,0],[.34,7,.4]]){const s=md(a+o,2*PI/n)-PI/n,x=r-k,y=s*k;if((x/.07)**2+(y/.036)**2<1)return x<-.02?'#5a3a44':'#2c1a26'}
    return r>.7?'#ff9a92':u*.5+v<-.35?'#ff7a7c':r>.2?'#f0535e':'#e4424f'};
  R.pizza=(u,v,r,a)=>{const e=r+.02*sin(a*9)+.012*sin(a*17);if(e>.985)return null;if(e>.85)return u*.5+v<-.3&&e<.95?'#f2c47e':e>.93?'#b0703a':'#d99a54';if(e>.8)return'#c8402c';
    for(let i=0;i<8;i++){const t=i*PI/4+.2,k=i%2?.58:.3,x=u-k*cos(t),y=v-k*sin(t),d=hyp(x,y);if(d<.13)return d>.105?'#8f2424':x+y<-.09?'#ec6a50':rnd(x*40|0,y*40|0,i)>.86?'#a02c2a':'#cf3f36'}
    for(let i=0;i<7;i++){const t=i*.9+.55,k=.44+.2*(i%2),x=u-k*cos(t),y=v-k*sin(t),x1=x*cos(t)+y*sin(t),y1=-x*sin(t)+y*cos(t);if((x1/.1)**2+(y1/.05)**2<1)return abs(y1)<.012?'#9ad07a':'#3f8a48'}
    for(let i=0;i<6;i++){const t=i*1.05+.1,k=.7,d=hyp(u-k*cos(t),v-k*sin(t));if(d<.055)return d<.02?'#f6d070':'#352a3c'}
    if(abs(sin(a*4))*r<.012&&r>.06)return'#d98a2c';const m=SquareArt.smooth(u*7+9,v*5+9,3);return m>.62?'#ffe9a0':m<.32?'#f2ab3c':'#ffcb58'};
  R.sunflower=(u,v,r,a)=>{if(r<.42){if(r>.37)return'#8a4f22';const g=hyp(md(u*9,1)-.5,md(v*7+Math.floor(u*9)%2*.5,1)-.5);return r<.16?(g<.32?'#7d9a48':'#4f6a34'):g<.34?'#a8662c':'#5a3420'}
    for(const[n,o,L,w,c]of[[13,0,.97,.36,['#ffe880','#ffd23f','#f0ac24','#d98a18']],[13,.24,.99,.36,['#f9c234','#eda321','#d6861a','#b96c14']]]){const s=md(a+o,2*PI/n)-PI/n,t=(r-.34)/(L-.34);if(t<1&&abs(s)*r<w*.55*Math.pow(sin(PI*Math.min(1,t*.8+.2)),.8)*.75)return abs(s)*r<.014&&t<.7?c[2]:t>.86?c[1]:s<0?c[0]:c[1]}
    return null};
  R.shibarug=(u,v)=>{ // a sleepy shiba's face
    const ear=s=>{const x=u*s-.55,y=v+.6;return y>-.3&&y<.45&&abs(x+y*.12)<.1+(y+.3)*.36?abs(x+y*.1+.02)<(y+.2)*.2-.01&&y>-.12?'#f2b9a0':'#c9783c':null};
    const face=oval(u,v,0,.14,.9,.78)<1;if(!face){const e=ear(1)||ear(-1);return hyp(u,v)<.995?e:null}
    if(oval(u,v,0,.14,.9,.78)>.9)return'#b5682f';
    for(const s of[-1,1]){const x=u*s;if(oval(x,v,.36,.02,.13,.14)<1&&v>.02&&oval(x,v,.36,-.02,.12,.12)>.8)return'#33202c';if(oval(x,v,.36,-.24,.09,.07)<1)return'#fff3dc';if(oval(x,v,.6,.3,.12,.09)<1)return'#ffa99a'}
    if(oval(u,v,0,.2,.1,.075)<1)return v<.17&&u<0?'#7a6070':'#33202c';if(v>.26&&v<.5&&(abs(u)<.014&&v<.36||abs(hyp(abs(u)-.1,v-.35)-.1)<.028&&v>.36))return'#5a3038';
    if(oval(u,v,0,.42,.46,.36)<1||oval(abs(u),v,.5,.5,.34,.36)<1)return v>.72?'#f0dcc0':'#fff6e6';return oval(u,v,-.22,-.42,.34,.13)<1?'#f2ae66':'#e2924a'};
  R.pandarug=(u,v)=>{for(const s of[-1,1])if(oval(u*s,v,.6,-.6,.25,.29)<1&&oval(u,v,0,.1,.9,.8)>1)return oval(u*s,v,.57,-.66,.13,.13)<1?'#5c5a78':'#2a2838';
    const f=oval(u,v,0,.1,.9,.8);if(f>1)return null;if(f>.9)return'#c4c8dc';
    for(const s of[-1,1]){const x=u*s;if(oval(x,v,.34,.03,.05,.06)<1)return'#ffffff';const r=.35,p=(x-.36)*cos(r)+(v-.04)*sin(r),q=-(x-.36)*sin(r)+(v-.04)*cos(r);if(oval(x,v,.33,.05,.1,.12)<1)return oval(x,v,.3,.01,.04,.05)<1?'#ffffff':'#17141f';if((p/.18)**2+(q/.25)**2<1)return'#3a374c';if(oval(x,v,.6,.38,.12,.09)<1)return'#ffb3c0'}
    if(oval(u,v,0,.28,.1,.07)<1)return v<.26&&u<0?'#6a6880':'#2a2838';if(v>.33&&v<.52&&(abs(u)<.014&&v<.42||abs(hyp(abs(u)-.09,v-.4)-.09)<.028&&v>.41))return'#3a374c';
    return v>.6?'#e2e5f0':oval(u,v,-.22,-.42,.36,.14)<1?'#ffffff':'#f0f2fa'};
  R.donut=(u,v,r,a)=>{if(r<.24)return null;if(r<.29)return'#a8683a';const w=.9+.045*sin(a*7+1)+.02*sin(a*12),i=.36+.03*sin(a*5);if(r>w)return u*.5+v<-.2?'#f0bd78':r>.96?'#b87640':'#d99a58';if(r<i)return'#d99a58';if(r>w-.035)return'#d9568c';if(r<i+.03)return'#ffd0e2';
    for(let n=0;n<22;n++){const t=n*2.4,k=.45+.38*rnd(n,1,5),x=u-k*cos(t),y=v-k*sin(t),q=n*1.7,p=x*cos(q)+y*sin(q),s=-x*sin(q)+y*cos(q);if(abs(p)<.055&&abs(s)<.022)return['#fff6b0','#7fe0ff','#ffffff','#9af0a0','#ffb05c'][n%5]}
    const g=-u*.55-v*.8;return abs(r-.63)<.05&&g>.38?'#ffe2ee':g>.3?'#ffa6c8':g>-.4?'#fb86b4':'#ec6c9f'};
  R.mandala=(u,v,r,a)=>{const pt=(n,o=0)=>abs(md(a+o,2*PI/n)-PI/n)*n/PI; // 0 in the middle of a petal, 1 between two
    if(r>.95)return'#f0c050';if(r>.92)return'#8a2438';if(r>.76){const p=pt(24);return p<.16?'#fff0c0':(r-.76)/.16<1-p?'#e4503e':'#2c5f8c'}if(r>.73)return'#f0c050';
    if(r>.44){const p=pt(12),q=(r-.44)/.29,e=1-Math.pow(p,1.5);if(q<e*.95){if(q>e*.95-.14)return'#ffe9a0';if(p<.3&&q>.2&&q<.5)return'#ffffff';return'#e2536e'}const s=pt(12,PI/12);return s<.35&&q>.62&&q<.86?'#ffd25e':'#29406e'}
    if(r>.41)return'#f0c050';if(r>.17){const p=pt(8,PI/8),q=(r-.17)/.24;return q<1-p*p?(p<.18&&q<.7?'#d8fff0':q>.82-p*p?'#c8f4e4':'#46a894'):'#8a2438'}return r>.13?'#f0c050':r>.06?'#fff6dc':'#e2536e'};
  const koi=(u,v,cx,cy,ang,sp)=>{const x0=u-cx,y0=v-cy,x=x0*cos(ang)+y0*sin(ang),y=(-x0*sin(ang)+y0*cos(ang))+.05*sin(x*9),w=x>-.3&&x<.32?.105*Math.pow(Math.max(0,1-((x-.06)/.32)**2),.55):0;
    if(x<-.2&&x>-.44&&abs(y)<(-.18-x)*.62&&abs(y)>(-.36-x)*.9)return sp==='#f2f4fa'?'#ffc0a0':'#ffd8c4';if(x>.02&&x<.16&&abs(y)>w&&abs(y)<w+.1*(1-(x-.02)/.16))return'#ffd8c4';if(abs(y)>=w||!w)return null;
    if(x>.2&&abs(abs(y)-.05)<.018&&x<.245)return'#2a2030';const s=rnd(Math.floor(x*8+20),1,sp.charCodeAt(1));return y<-w*.55?'#ffffff':sin(x*21+(sp==='#f2f4fa'?0:2))+s*.5>.35?(sp==='#f2f4fa'?'#ef5a34':'#f7a030'):'#fdf4ea'};
  R.koipond=(u,v,r,a)=>{if(r>.84){const n=17,q=md(a,2*PI/n)*n/(2*PI),id=Math.floor(md(a,2*PI)*n/(2*PI)),e=((q-.5)/.47)**4+((r-.92)/.078)**4;if(e>1)return r>.93?null:'#3a4a54';const s=rnd(id,2,6);return e<.5&&v<0||q<.3?(s>.5?'#c2c8d2':'#d0c8c0'):s>.5?'#8f98a8':'#a09890'}
    const k=koi(u,v,-.22,-.16,2.75,'#f2f4fa')||koi(u,v,.24,.2,-.4,'#fdc060');if(k)return k;if(koi(u-.03,v-.09,-.22,-.16,2.75,'#f2f4fa')||koi(u-.03,v-.09,.24,.2,-.4,'#fdc060'))return'#195a7a';
    for(const[x,y,s,t]of[[.5,-.34,.2,2.4],[-.52,.4,.17,-.6],[.34,-.6,.11,.4]]){const d=hyp(u-x,v-y);if(d<s&&!(abs(md(Math.atan2(v-y,u-x)-t+PI,2*PI)-PI)<.3))return d>s*.84?'#b0e080':u-x+v-y<0?'#6cba5e':'#4a9a54'}
    const w=md(hyp(u-.24,v-.2)*6,1);return r>.79?'#1c5a78':w<.1?'#8fdbe6':r<.5?'#3a9cba':'#2f88aa'};
  R.magiccircle=(u,v,r,a)=>{const near=(e,k)=>abs(e)<k,line=(x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,t=Math.max(0,Math.min(1,((u-x0)*dx+(v-y0)*dy)/(dx*dx+dy*dy)));return hyp(u-x0-dx*t,v-y0-dy*t)};
    if(near(r-.96,.022)||near(r-.72,.018))return'#8ff6ff';if(r>.92)return r>.98?null:'#2a5aa8';
    if(r>.74){const n=16,q=md(a,2*PI/n)*n/(2*PI),id=Math.floor(md(a,2*PI)*n/(2*PI)),x=Math.floor(q*6)-1,y=Math.floor((r-.76)/.032);if(x>=0&&x<4&&y>=0&&y<5&&((x===0||x===3)?rnd(id,y,7)>.42:rnd(id*4+x,y,8)>.6))return'#ffe27a';return'#1d2a66'} // runes of its own
    let d=9;for(let i=0;i<8;i++){const p=i*PI/4-PI/2,q=p+3*PI/4;d=Math.min(d,line(.7*cos(p),.7*sin(p),.7*cos(q),.7*sin(q)))}if(d<.016)return'#d8fbff';if(d<.036)return'#4a7ae0';
    for(let i=0;i<8;i++){const p=i*PI/4-PI/2,e=hyp(u-.7*cos(p),v-.7*sin(p));if(e<.07)return e<.035?'#ffffff':'#ff9ae0'}
    if(near(r-.36,.018))return'#8ff6ff';if(r<.34){const s=abs(md(a+PI/2,2*PI/5)-PI/5)/(PI/5);if(r<.1+.2*Math.pow(s,1.5))return r<.12?'#ffffff':'#ffd25e';return'#3a2a86'}
    return r<.5?'#33307f':'#262a6c'};
  R.blackhole=(u,v,r,a)=>{const t=a+3.4*Math.log(r+.06),arm=.5+.5*sin(t*2),g=rnd(Math.floor(u*60),Math.floor(v*28),9);
    if(r<.2)return'#06040e';if(r<.235)return'#fffbe8';if(r<.28)return'#ffe08a';
    const heat=(1-r)*1.15+arm*.42-.12+(g-.5)*.16;if(r>.86&&heat<.42&&g<(r-.8)*4)return null;if(g>.985)return'#ffffff';
    return heat>1.02?'#ffd070':heat>.86?'#ff9a4a':heat>.7?'#ec5a5c':heat>.55?'#b03a8c':heat>.4?'#6a2c98':heat>.26?'#3a1f72':'#1d1448'};
}
