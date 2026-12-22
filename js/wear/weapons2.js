'use strict';
// shop pieces, second collection (js/unlocks.js prices them): weapons, plotted like the ones in js/wear/weapons.js:
// t runs from the hand towards the tip, d across it (d<0 is the lit, upper side when held up).
(()=>{
  const C=HERO_COLOURS,hyp=Math.hypot,abs=Math.abs,sin=Math.sin,cos=Math.cos,PI=Math.PI,round=Math.round,cyc=(n,m)=>(n%m+m)%m;
  // loose sparks and stars are left out where they would be cut off by the edge of the picture
  const inside=l=>l.some(([x,y])=>x<-15||x>50||y<-13||y>38)?[]:l;
  // f(t,d) gives [layer, colour] or nothing; layers go down in order, each with a dark edge so parts read apart
  const plot=(f,n=2)=>({part,hand,ux,uy})=>{
    const L=Array.from({length:n},()=>[]),hx=round(hand[0]),hy=round(hand[1]);
    for(let y=-28;y<=28;y++)for(let x=-28;x<=28;x++){const q=f(x*ux+y*uy,-x*uy+y*ux,x,y);if(q)L[q[0]].push([hx+x,hy+y,q[1]])}
    for(const l of L)if(l.length)part(l,1);
  };
  // a wide thing turns away from us near the ground, so it is never cut off there: how much of its width D shows at T from the hand
  const slim=(K,T,D,least)=>Math.max(least,Math.min(1,K.ux>0?(39-K.hand[1]-T*K.uy)/(D*K.ux):1));
  // a number from the pose, 0 to m-1, so a thing can flicker or glow from picture to picture
  const beat=(K,m)=>cyc(round(K.P.blade/7+K.P.hand[0]+K.P.hand[1]*3+K.P.cape),m);
  // where (t,d) is in the picture
  const at=(K,t,d)=>[round(K.hand[0]+t*K.ux-d*K.uy),round(K.hand[1]+t*K.uy+d*K.ux)];
  const star=(x,y,c,big)=>[[x,y,'#ffffff'],[x-1,y,c],[x+1,y,c],[x,y-1,c],[x,y+1,c],...(big?[[x-2,y,c],[x+2,y,c],[x,y-2,c],[x,y+2,c]]:[])];
  // an unbroken line through points given as [t,d]
  const line=(K,pts,col)=>{const m=new Map();for(let i=0;i+1<pts.length;i++)for(let j=0;j<=12;j++){const q=j/12,[x,y]=at(K,pts[i][0]+(pts[i+1][0]-pts[i][0])*q,pts[i][1]+(pts[i+1][1]-pts[i][1])*q);m.set(x+','+y,[x,y,col])}return[...m.values()]};

  WARDROBE.armTools={plot,slim,beat,at,star,line,inside,cyc}; // js/wear/weapons3.js uses them too

  const x_=v=>v+20;
  // how far (t,d) lies from the two sides of a lightning sign, or nothing outside it
  const BOLT=[[8.4,-3.4],[8.4,1.6],[14.2,-.2],[14.2,4.6],[25.6,-1.2],[17.2,-.4],[17.2,-4.4]],boltEdge=(t,d)=>{const x=[];for(let i=0;i<7;i++){const a=BOLT[i],b=BOLT[(i+1)%7];if(a[0]>t!==b[0]>t)x.push(a[1]+(t-a[0])/(b[0]-a[0])*(b[1]-a[1]))}x.sort((p,q)=>p-q);for(let i=0;i+1<x.length;i+=2)if(d>=x[i]-.25&&d<=x[i+1]+.25)return[d-x[i],x[i+1]-d];return null};
  const arms={
    // breakfast is ready: a black iron pan with a fried egg in it
    fryingpan:{sweep:['#ffffff','#ffe9a0','#ffc23a'],draw(K){const X=round(14.6*K.ux),Y=Math.min(round(14.6*K.uy),33-round(K.hand[1]));plot((t,d,x,y)=>{
      const u=x-X,v=y-Y,r=hyp(u,v);
      if(r<=6.7){const lit=-u*.6-v*.8;if(r>5.3)return[1,lit>2.5?'#a4adc6':lit>-2?'#5c647f':'#3b4159']; // rim
        const a=Math.atan2(v,u);if(u===-1&&v===-1)return[1,'#fff6c0'];if(hyp(u,v)<2.3)return[1,u+v>1?'#f08a1a':'#ffc02a'];
        const w=4.3+.6*sin(a*3+1);if(r<w)return[1,r>w-.9&&u+v>0?'#d3daea':'#ffffff'];return[1,lit>1?'#363b52':'#272b3e']}
      if(t>=4&&t<9&&abs(d)<=1)return[0,d<0?'#8f98b4':'#4b526d'];
      if(t>=-5.5&&t<4&&abs(d)<=1.6){if(t<-4&&abs(d)<.6)return[0,'#4a1420'];return[0,d<-.6?'#ff8a72':d<.6?'#d8353f':'#8f1d2c']}
    })(K)}},
    // the folded paper fan of comedy shows: pleats, a red band and a loud "pan!"
    harisen:{sweep:['#ffffff','#fff2f0','#ff9a8a'],draw(K){const m=slim(K,21,7,.6);plot((t,D)=>{const d=D/m;
      if(t>=2.5&&t<=21.6){const w=1.5+(t-2.5)*.3,f=d/w*3.5,p=cyc(f+.5,1),edge=21.4-abs(p-.5)*2.6; // seven pleats fan out; the end is zigzag
        if(abs(d)>w||t>edge)return null;if(t>15.6&&t<17.6)return[1,p<.5?'#ff6a5e':'#c8262e'];if(t>edge-1)return[1,'#f0bd48'];
        return[1,p<.16?'#a9b2c9':p<.55?'#ffffff':'#dbe2ee']}
      if(t>=-6&&t<2.5&&abs(d)<=1.5)return[0,cyc(t*1.1+d*.8,2.4)<1.1?'#ffd9d0':d<0?'#e8404a':'#a81d2e'];
    })(K)}},
    // a biscuit stick as long as your leg, dipped in chocolate, with stripes of pink icing and sugar sprinkles
    chocostick:{sweep:['#fff0dc','#d99a66','#7a4128'],draw:plot((t,d)=>{
      if(t>=3&&t<=22){const w=t>20?Math.sqrt(Math.max(0,1-((t-20)/2)**2))*2.7:t<5?2.3+sin(t*3)*.4:2.7;if(abs(d)>w)return null;
        const s=cyc(t+d*1.1,5.2);if(t>5.5&&s<1.25)return[1,d<-.6?'#ffe0ec':d<1.2?'#ff9cc0':'#e0628f'];
        const h=cyc(round(t)*7+round(d)*5,13);if(t>5&&h===0)return[1,'#ffe066'];if(t>5&&h===6)return[1,'#7fe0ff'];
        return[1,d<-1.7?'#c98a62':d<-.7?'#8f5236':d<1.2?'#6b3622':'#4a2216']}
      if(t>=-7&&t<3.4&&abs(d)<=1.6)return[0,cyc(round(t)*3+round(d)*5,7)===0?'#a86a2c':d<-.6?'#ffe3ac':d<.7?'#eebb70':'#c08a44'];
    })},
    // a whole tuna, held by the tail: blue back, silver belly, yellow finlets
    tuna:{sweep:['#ffffff','#c4ecff','#4f9be0'],draw(K){const m=slim(K,13,7.4,.7);plot((t,D)=>{
      const d=t>2?D/m:D,q=(t-1)/22,h=q>0&&q<1?4.9*Math.pow(sin(PI*Math.pow(q,1.18)),.8):0,mid=.2;
      if(t>=1&&t<=22.4&&abs(d-mid)<=h){
        if(hyp(t-19.2,d+.4)<.8)return[1,'#141a30'];if(hyp(t-19.2,d+.4)<1.75)return[1,'#ffffff'];
        if(t>20&&abs(d-1.7)<.5)return[1,'#3b4a72']; // mouth
        if(abs(t-16.4+abs(d-mid)*.35)<.5&&abs(d-mid)<h-1)return[1,d<0?'#16224c':'#8a97b8']; // gill
        const k=(d-mid)/h;return[1,k<-.62?'#5d86dc':k<-.05?'#2b479c':k<.12?'#1c2f6e':k<.32?'#9db4d8':k<.75?'#e8effa':'#b4c2dc']}
      if(t>=12&&t<=15.6&&d<0&&d>=-h-3+(15.6-t)*.5)return[0,d<-h-1.4?'#5d86dc':'#2b479c']; // back fin
      if(t>=8&&t<=11&&d>0&&d<=h+3.2-(11-t)*.5)return[0,'#ffd23a'];
      if(t>=3&&t<9&&abs(d-mid)<=h+1.7&&cyc(t,2)<1.1)return[0,d<0?'#ffd23a':'#f0a51c']; // finlets
      if(t>=-6&&t<2){const u=2-t,w=u<3?.9:(u-3)*1.5+.9;if(abs(d-mid)<=w&&!(u>5.4&&abs(d-mid)<(u-5.4)*2))return[0,u>6.6?'#9cc0ff':d<0?'#6f9aec':'#3c62c4']}
    })(K)}},
    // a singer's microphone stand with a red scarf; the notes change from picture to picture
    micstand:{sweep:['#ffffff','#ffd0ec','#ff5fa8'],draw(K){
      const n=beat(K,3),sw=[0,.9,-.6][n];
      plot((T,d)=>{
        const t=T>0?T*1.07:T,u=t-19.6,r=hyp(u/3.7,d/3.1); // the microphone: a smooth silver head, a gold ring and a black body
        if(r<=1&&t>17.2){const lit=u*.3-d;if(hyp(u-.8,d+1.2)<.9)return[2,'#ffffff'];return[2,cyc(round(x_(u))+round(x_(d)),3)===0?'#8593b4':lit>1?'#e4ebf6':lit>-1.2?'#b9c5da':'#8593b4']}
        if(t>=16&&t<=17.2&&abs(d)<=2.6)return[2,d<0?'#ffe99a':'#e0a02c'];
        if(t>=12.2&&t<16&&abs(d)<=1.1+(t-12.2)*.3)return[2,d<-.7?'#6a6f8c':'#23252f'];
        if(t>=10.6&&t<12.4&&abs(d)<=1.7)return[1,d<0?'#ffe99a':'#c08428'];
        if(t>=-9&&t<10.6&&abs(d)<=.9)return[0,d<-.1?'#f2f6fc':'#8fa0bd'];
        if(t>=-11&&t<-9&&abs(d)<=5-(t+11)*.9)return[0,t>-10?'#6a6f8c':d<0?'#4a4d63':'#2b2d3c']; // foot
        // the scarf, tied under the microphone and streaming away
        for(const[o,w,a]of[[1.2,1.5,0],[2.6,1.2,1.4]]){const v=d-o,s=11.2-v*(.55+o*.12)+sin(v*.9+a+n*2)*.8+sw;if(v>=0&&v<=9-o&&abs(t-s)<=w-v*.05)return[1,t-s>.5?'#ff8a8a':t-s>-.4?'#e8383f':'#a81d2e']}
      },3)(K);
      const S=[[24,-5],[17,-7.4],[25.4,2.6]][n],[x,y]=at(K,...S),c=['#ff7fc0','#ffe066','#7fe0ff'][n];
      K.part(inside([[0,0],[1,0],[0,1],[1,1],[2,0],[2,-1],[2,-2],[2,-3],[3,-3],[4,-2]].map(([i,j])=>[x+i-1,y+j,j===0&&i===0?'#ffffff':c])),1);
    }},
    // the sea king's trident: gold prongs with barbs, a pearl in a shell, drops of water round it
    trident:{sweep:(k,t,x,y)=>cyc(x*7+y*11,17)===0?'#ffffff':k<.25?'#e4fdff':k<.6?'#7fe6f0':'#2f9fd0',draw(K){
      const n=beat(K,4),g=['#8a5a14','#d99a24','#ffd34a','#fff3b0'],m=slim(K,20,6.4,.6);
      plot((t,D)=>{
        const d=t>9?D/m:D,a=abs(d);
        if(t>=12&&t<=23.4){const w=t>20.6?(23.4-t)*.75:t>19.4?2.2-(t-19.4)*.1:.95;if(a<=w)return[1,d<-.3?g[3]:d<.5?g[2]:g[1]]} // middle prong, barbed
        const s=5.1-Math.max(0,14.6-t)**2*.42;if(t>=11.4&&t<=21.6){const v=a-s,w=t>19?(21.6-t)*.55:1.05;if(abs(v)<=w||t>17.6&&t<19&&v<0&&v>-1.9)return[1,(d<0?v<0:v>.2)?g[3]:t>15?g[2]:g[1]]}
        if(t>=11.2&&t<13.4&&a<=3.9)return[1,d<0?g[2]:g[1]];
        const r=hyp(t-10.4,d);if(r<=1.5)return[2,t+-d>10.9?'#ffffff':'#ffd0e4']; // the pearl
        if(r<=3.3)return[1,cyc(Math.atan2(d,t-10.4)*3.2,1)<.35?'#d0648f':'#ff9cbc'];
        if(t>=-9&&t<8&&a<=.95){if(t<-7.6||cyc(t+1,6)<1.2&&t>2)return[0,g[2]];return[0,d<-.1?'#7ff0e4':'#1f9a9c']}
      },3)(K);
      for(const i of[n,(n+2)%4]){const[x,y]=at(K,...[[17,-8.4],[23.6,-3.4],[24.4,4.6],[14,8.4]][i]);K.part(inside([[x,y,'#ffffff'],[x,y+1,'#7fe6f0'],[x+1,y+1,'#4fb8e8'],[x+1,y,'#b8f6ff']]))}
    }},
    // a blade of living fire: the edge licks and curls differently in every picture
    flamesword:{sweep:(k,t,x,y)=>cyc(x*5+y*7+(x*y>>2),13)===0?'#ffffff':k<.22?'#fffbd0':k<.45?'#ffd23a':k<.75?'#ff8a1f':'#e0381c',draw(K){
      const n=beat(K,4),g=['#80511c','#e0a02c','#ffe99a'];
      plot((t,d)=>{
        if(t>=2.8&&t<=23){const q=(t-2.8)/20.2,lick=sin(t*.95+n*1.57)*1.1+sin(t*1.9-n*1.57)*.5,c=sin(t*.45+n*1.57)*.7*q,w=(q<.15?2+q*8:3.2*(1-Math.pow((q-.15)/.85,2.2)))+lick*(d<0?1:-1)*.75*Math.min(1,q*4),e=abs(d-c);
          if(e<=w){const k=e/Math.max(.8,w)+q*.32;return[1,k<.3?'#ffffff':k<.52?'#fff2a0':k<.74?'#ffc02a':k<1?'#ff7a1c':'#d8301c']}}
        const e=Math.max(0,abs(d)-1.5);if(abs(d)<=5&&t>=1.2-e*.1+e*e*.12&&t<3.2+e*e*.12)return[0,hyp(t-2.2,d)<1.3?'#ff4a3a':d<0?g[2]:g[1]]; // guard: two gold horns and a ruby
        if(t>=-4.4&&t<1.4&&abs(d)<=1.05)return[0,cyc(t+d*.7,2)<1?'#5a2030':'#2c1420'];
        if(t>=-6.4&&t<-4.2&&hyp(t+5.2,d)<=1.4)return[0,d<0?g[2]:g[1]];
      })(K);
      // sparks flying off
      for(const i of[n,(n+1)%4,(n+2)%4]){const[x,y]=at(K,...[[9,-5.4],[16,5],[21.5,-4.2],[24.6,1.6]][i]);K.part(inside([[x,y,i%2?'#ffd23a':'#ff8a1f'],...(i===n?[[x,y-1,'#fff2a0']]:[])]))}
    }},
    // a spear whose head is a frozen bolt of lightning; small bolts jump round it, never the same twice
    thunderspear:{sweep:(k,t,x,y)=>{const z=cyc(t*9+(cyc(Math.floor(k*4),2)?.25:0),1);return k<.2||z<.14?'#ffffff':k<.5?'#fff27a':k<.78?'#ffc21f':'#7c5cff'},draw(K){
      const n=beat(K,4),y=['#c07a10','#ffc21f','#ffec6a','#ffffff'];
      plot((T,d)=>{const t=T>0?T*1.07:T;
        // the bolt: the sign everyone knows, point outwards
        const e=boltEdge(t,d);if(e)return[1,e[0]<1?y[3]:e[1]<1?y[0]:e[0]<2.6?y[2]:y[1]];
        const u=t-7.2;if(abs(u)<=1.5&&abs(d)<=3.4-abs(u)*.8)return[2,abs(d)<1&&abs(u)<1?'#d9c4ff':d<0?'#ffe99a':'#e0a02c'];
        const w=abs(d);if(t>=5.4&&t<9.5&&w>2.4&&w<=4.6&&abs(t-5.6-(w-2.4)*1.5)<=.9)return[2,'#f0bd48']; // little horns
        if(t>=-9.5&&t<6&&abs(d)<=1){if(t<-8||cyc(t+20,5)<1)return[0,'#f0bd48'];return[0,d<-.1?'#9a7cff':'#4a2fa8']}
      },3)(K);
      const Z=[[[14,-8],[16.4,-6.2],[17.4,-8.4],[20,-6.6]],[[17,6.6],[19,8.6],[20.4,6.4],[22.8,8]],[[20,-4.8],[22.4,-6.6],[23.4,-4.2],[26,-5.6]],[[9,6],[11,8],[12.2,6],[14.4,8.2]]];
      K.part(inside(line(K,Z[n],'#c4f4ff')));const w=Z[(n+2)%4],[a,b]=at(K,...w[1]);K.part(inside([[a,b,'#ffffff'],[a+1,b,'#8fdcff'],[a,b+1,'#8fdcff']]));
      const[x,Y]=at(K,23.8,-1.1);if(n%2)K.part(inside(star(x,Y,'#fff27a',n===1)));
    }},
    // a long scythe with a blade of cut crystal, ice blue to rose; a gleam runs round the curve
    crystalscythe:{sweep:(k,t,x,y)=>cyc(x*7+y*13,17)===0?'#ffffff':k<.2?'#ffffff':t<.33?(k<.6?'#b8f0ff':'#5fa8ff'):t<.66?(k<.6?'#d8ccff':'#8f7bff'):(k<.6?'#ffd0f0':'#f07cc8'),draw(K){
      const n=beat(K,5),gl=n/5,F=[['#2a5cc0','#5fb4ff','#b0f0ff'],['#4a3cc0','#8f8cff','#d4d0ff'],['#8a3ab4','#cf78f0','#f6ccff'],['#b03a88','#ff80b8','#ffd4e6']];
      // near the ground the blade turns away from us, so it never cuts into the floor
      const f=slim(K,14,14,.45);
      const shape=(t,D)=>{const d=D/f,q=d/16;if(q<-.1||q>1)return null;const top=22.4-11*Math.pow(Math.max(0,q),2),th=8.4*Math.pow(1-Math.max(0,q),.7)*(q<0?1+q*4:1)+.3;
        return t<=top&&t>=top-th?[q,(top-t)/Math.max(.7,th)]:null};
      plot((T,d)=>{const t=T>0?T*1.05:T;
        const s=shape(t,d);if(s&&t>10){const[q,k]=s,c=F[Math.max(0,Math.min(3,Math.floor(q*4+k*.6)))];
          if(abs(q-gl)<.05)return[1,'#ffffff'];if(k>.78)return[1,'#ffffff'];const m=cyc(q*4,1);return[1,k<.3?c[0]:m<.5-k*.4?c[1]:c[2]]}
        // a short spike at the back, and a gold collar with a pink stone
        const u=t-18.6;if(f>.7&&d<-1&&d>=-6.5&&abs(u+d*.3)<=2.1*(1+(d+1)/5.6))return[1,u+d*.3>0?'#e4faff':'#5fa8ff'];
        if(t>=15.4&&t<=21.4&&abs(d)<=1.8)return[2,hyp(t-18.4,d)<1.3?'#ff7fd0':d<0?'#ffe99a':'#d99a24'];
        if(t>=-10&&t<15.4&&abs(d)<=1){if(t<-8.4||t>4&&t<5.4)return[0,'#f0bd48'];return[0,cyc(t*.8+d,3)<.8?'#7a5cc8':d<-.1?'#5a4a9c':'#2f2560']}
      },3)(K);
      const spots=[[24,-6],[25,6],[21.6,14],[7,13],[26,0]],[a,b]=spots[n],[x,y]=at(K,a,b*f);K.part(inside(f>.8?star(x,y,n%2?'#ffd4f0':'#c8f4ff',1):[[x,y,'#ffffff']]));const[p,q]=at(K,spots[(n+2)%5][0],spots[(n+2)%5][1]*f);K.part([[p,q,'#ffffff']]);
    }},
    // the dearest one: a black greatsword of dragon scale, a dragon's head for a guard, and fire pulsing up the middle
    dragonsword:{sweep:(k,t,x,y)=>cyc(x*7+y*13,19)===0?'#ffffff':k<.16?'#ffffff':k<.36?'#ffe27a':k<.6?'#ff7a2a':k<.82?'#e0284a':'#5a1040',draw(K){
      const n=beat(K,5),pulse=5+n*3.8,g=['#8a4a10','#d98f1c','#ffc94a','#fff0b0'],s=['#130d1c','#241a33','#3d2d55','#6a5290'];
      plot((T,d)=>{const t=T>0?T*1.07:T;
        // the blade: broad, with four hooked scales along the back and a slanted point
        if(t>=6&&t<=25){const z=cyc(t-6,4.4)/4.4,back=t<21?-3.1-(1-z)*1.5*(t>7?1:0):-3.6+(t-21)*.9,edge=t<20?3.5:3.5-(t-20)*.75;
          if(d>=back&&d<=edge){
            const c=abs(d-.1+sin(t*1.3)*.35);if(t<21.5&&c<1.25){const p=abs(t-pulse);return[1,c<.6?(p<2.4?'#ffffff':p<5?'#ffe27a':'#ff9a2a'):p<3?'#ffb52e':'#d8302a']} // the fire
            if(t<20&&abs(cyc(t+(d<0?1:0),4.4)-2.2)<.42&&abs(d)<2.7)return[1,abs(t-pulse)<4?'#ff7a2a':'#8f1d34']; // cracks
            if(d>edge-1.05)return[1,t>pulse-2&&t<pulse+2?'#ffffff':'#d8cdf0'];if(d>edge-1.9)return[1,s[3]];if(d<back+1)return[1,s[3]];return[1,d<0?s[2]:s[1]]}}
        // the dragon's head: jaws open round the blade, horns swept back, one burning eye on each side
        const a=abs(d);if(t>=1.4&&t<=7.4&&a<=4-abs(t-3.6)*.5){if(hyp(t-4,a-2.2)<.85)return[2,n%2?'#ffffff':'#ffe27a'];if(t>5.6&&a<1.4)return[1,'#ff9a2a'];return[2,d<0?(t>4.6?g[3]:g[2]):t>3?g[2]:g[1]]}
        if(a>3&&a<=(d<0?4.8:6.2)&&abs(t-(2.4-(a-3)*1.1+(a-3)**2*.18))<=1.2-(a-3)*.24)return[2,d<0?g[3]:g[1]];
        if(t>=-6&&t<1.6&&a<=1.15)return[0,cyc(t+d*.7,2.2)<1.1?'#a81d3c':'#4a0f28'];
        if(hyp(t+7,d)<=1.8)return[0,hyp(t+6.7,d+.4)<.8?'#ffffff':'#ff6a2a'];
      },3)(K);
      // embers
      const spots=[[10,-7.4],[15,6.4],[20,-6.6],[25.4,3.4],[24.6,-4.4]];
      for(const i of[n,(n+1)%5,(n+3)%5]){const[x,y]=at(K,...spots[i]);K.part(inside(i===n?star(x,y,'#ffb52e'):[[x,y,'#ffe27a'],[x,y-1,'#ff7a2a']]))}
    }},
  };
  Object.assign(HERO_ARMS,arms);
  for(const k of Object.keys(arms))if(!HERO_WEAPONS.includes(k))HERO_WEAPONS.push(k);
})();
