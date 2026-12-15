'use strict';
// shop pieces: weapons (js/unlocks.js prices them)
// Like the built-in ones in js/hero-art.js, each is plotted along the arm's direction from the hand:
// t runs from the hand towards the tip, d across it (d<0 is the lit, upper side when held up).
(()=>{
  const C=HERO_COLOURS,hyp=Math.hypot,abs=Math.abs;
  // f(t,d) gives [layer, colour] or nothing; layers go down in order, each with a dark edge so parts read apart
  const plot=(f,n=2)=>({part,hand,ux,uy})=>{
    const L=Array.from({length:n},()=>[]),hx=Math.round(hand[0]),hy=Math.round(hand[1]);
    for(let y=-27;y<=27;y++)for(let x=-27;x<=27;x++){const q=f(x*ux+y*uy,-x*uy+y*ux);if(q)L[q[0]].push([hx+x,hy+y,q[1]])}
    for(const l of L)if(l.length)part(l,1);
  };
  const RAINBOW=[['#c81e4a','#ff3d6a','#ff8fa6'],['#d0601a','#ff8c2e','#ffc07a'],['#c79a12','#ffd93a','#fff3a0'],['#2a9a48','#4fd86c','#b0f5b8'],['#1f6fc8','#45a8ff','#a8dcff'],['#5236b8','#7c5cff','#c3b2ff'],['#9a2fb8','#d05cf0','#f0b8ff']];

  const arms={
    // a gently curved blade with a bright cutting edge, a round tsuba and a long hilt wrapped in a diamond pattern
    katana:{sweep:['#ffffff','#e3e9ff','#8f9fe6'],draw:plot((t,d)=>{
      const c=d+.011*Math.max(0,t-3)**2; // the blade bows back
      if(t>=3.6&&t<=19.8){const w=t>17.6?Math.max(0,(20-t)*.62):1.3;if(c>=-w-.2&&c<=w)return[1,c>.45?'#ffffff':c>-.55?C.steel[2]:C.steel[1]]}
      if(t>=2.8&&t<3.6&&abs(d)<=1.5)return[1,C.gold[2]]; // habaki collar
      const r=hyp((t-2.1)*2.2,d);if(t>=1.2&&t<2.8&&r<=3.4)return[1,r<2.4?C.gold[d<0?3:2]:'#3b2a22'];
      if(t>=-6.5&&t<1.2&&abs(d)<=1.05){if(t<-5.6)return[0,C.gold[2]];const k=((t*1.15+abs(d)*1.5)%2+2)%2;return[0,k<.9?'#f2f2f2':'#1c1a2e']}
    })},
    // the toy hammer that goes "piko!": a red accordion head with yellow ends on a yellow handle
    hammer:{sweep:['#ffffff','#fff07a','#ff6a4f'],draw:plot((t,d)=>{
      const u=t-13.8;
      if(abs(u)<=3.3&&abs(d)<=5.6){if(abs(u)>2.9&&abs(d)>5.2)return null;
        if(abs(d)>4)return[1,u<-1.4?'#e0a21c':u<1.2?'#ffd93a':'#fff2a0'];
        return[1,(Math.floor(d+20)%2?'#c8202f':(u<-1.6?'#e0303a':'#ff5a5a'))]}
      if(abs(u)<=2.3&&abs(d)<=6.3&&abs(d)>5.6)return[1,'#e0a21c'];
      if(t>=-4&&t<10.6&&abs(d)<=1.05)return[0,t<-2.8?'#e0a21c':d<-.2?'#fff2a0':'#ffd93a'];
    })},
    // a green onion: hairy root, a long white stalk, then green leaves, one flopping over
    leek:{sweep:['#ffffff','#dcf7a8','#6cc46f'],draw:plot((t,d)=>{
      if(t>=-6.8&&t<-5&&abs(d)<=1.9&&(Math.round(d*1.4)+Math.round(t))%2===0)return[0,'#cdb98a']; // roots
      if(t>=-5&&t<8.5&&abs(d)<=1.6){if(t<-4.2)return[0,'#e9e2c8'];return[0,t>5?(d<-.3?'#effad0':'#c6e88f'):d<-.5?'#ffffff':d<.6?'#f2f4e8':'#d3dac4']}
      if(t>=8.5&&t<=21){const a=-.12*(t-8.5),fl=t<13?.16*(t-8.5):.72+.42*(t-13)+.06*(t-13)**2;
        if(abs(d-a)<=1.25&&t<=20.6-abs(d-a)*.8)return[1,d-a<-.35?'#7fd36e':'#3d9a49'];
        if(abs(d-fl)<=1.15&&t<=19.2)return[1,d-fl<-.3?'#9be07e':'#4fb05a'];
        if(t<10.5&&abs(d)<=1.7)return[1,'#6cc46f']}
    })},
    // a beam of light from a ribbed metal hilt
    plasma:{sweep:['#ffffff','#a8f8ff','#2fd8f0'],draw:plot((t,d)=>{
      if(t>=3&&t<=20){const r=t>17.8?hyp(t-17.8,d):abs(d);if(r<=.6)return[1,'#ffffff'];if(r<=1.4)return[1,'#a8f8ff'];if(r<=2.2)return[1,'#2fd8f0']}
      if(t>=1.6&&t<3&&abs(d)<=1.8)return[0,d<0?'#c6d3e6':'#5a6784']; // emitter
      if(t>=-4.5&&t<1.6&&abs(d)<=1.25){if(t>=-1&&t<0&&d<-.3)return[0,'#ff4f6a'];if(t<-3.6)return[0,'#5a6784'];return[0,Math.floor(t*1.4+20)%2?'#2b2d3a':(d<0?'#c6d3e6':'#8fa0bd')]}
    })},
    // a silver staff topped with a big six-armed snowflake
    snowstaff:{sweep:['#ffffff','#dff4ff','#93b4ff'],draw:plot((t,d)=>{
      const u=t-15.6,r=hyp(u,d);
      if(r<=6.4){const a=(Math.atan2(d,u)*180/Math.PI+390)%60-30,s=r*Math.sin(abs(a)*Math.PI/180),along=r*Math.cos(a*Math.PI/180);
        if(r<=1.7)return[1,r<.9?'#ffffff':'#a6e8ff'];
        if(s<=.72)return[1,r>5.3?'#ffffff':'#d8f4ff'];
        for(const b of[3.1,4.7]){const bu=along-b;if(bu>=0&&abs(s-bu)<=.62&&bu<=(b>4?1.4:2))return[1,'#a6e8ff']}}
      if(t>=-6&&t<9.2&&abs(d)<=.95)return[0,t<-5||t>8.2?'#57c1f0':d<-.2?'#f2f6fc':'#949db8'];
    })},
  };
  // the super-rare one: a broad blade striped through the rainbow with a gleam running up it,
  // a gold winged guard with a pink jewel, and twinkles round it that change from picture to picture
  arms.rainbow={
    sweep:(k,t,x,y)=>(x*7+y*13)%19===0?'#ffffff':RAINBOW[Math.min(6,Math.floor(k*7))][k<.12?2:1],
    draw(K){
      const{P}=K,n=((Math.round(P.blade/7+P.hand[0]+P.hand[1]*3)%6)+6)%6;
      const glint=5.5+n*2.4; // the gleam runs up the blade from picture to picture
      plot((t,d)=>{
        if(t>=3.2&&t<=21.4){const w=t>15.4?(21.4-t)*.4:2.4;if(abs(d)<=w){
          if(abs(t-glint+d*.6)<.7)return[1,'#ffffff'];
          const band=RAINBOW[Math.min(6,Math.max(0,Math.floor((t-4)/2.1)))];return[1,d<-1.5&&t<20?'#ffffff':d<-.5?band[2]:d>1.3?band[0]:band[1]]}}
        const e=Math.max(0,abs(d)-1.6);if(abs(d)<=4.8&&t>=1.4+e*e*.18&&t<3.2+e*e*.18)return[1,abs(d)<1.3?(t+d*.5<2.3?'#ffb0dc':'#e0288a'):C.gold[d<0?3:2]];
        if(t>=-3.6&&t<1.4&&abs(d)<=.95)return[0,Math.floor(t*1.3+20)%2?'#7c5cff':'#c3b2ff'];
        if(t<-3.6&&hyp(t+4.3,d)<=1.3)return[0,t+d>-4.6?'#ffb0dc':'#e0288a']; // a jewel on the end
      })(K);
      // twinkles round the blade, moving from picture to picture
      const tx=[],spots=[[8,-5.2],[14,5.4],[19,-5],[24,1.5],[11,5.6],[22.5,-3.8]];
      for(const i of[n%6,(n+2)%6,(n+4)%6]){const[a,b]=spots[i],big=i===n,X=Math.round(K.hand[0]+a*K.ux-b*K.uy),Y=Math.round(K.hand[1]+a*K.uy+b*K.ux);
        for(const[p,q,c]of[[0,0,'#ffffff'],[1,0,'#fff6b8'],[-1,0,'#fff6b8'],[0,1,'#fff6b8'],[0,-1,'#fff6b8'],...(big?[[2,0,'#ffe066'],[-2,0,'#ffe066'],[0,2,'#ffe066'],[0,-2,'#ffe066']]:[])])tx.push([X+p,Y+q,c])}
      K.part(tx);
    }};
  Object.assign(HERO_ARMS,arms);
  for(const k of Object.keys(arms))if(!HERO_WEAPONS.includes(k))HERO_WEAPONS.push(k);
})();
