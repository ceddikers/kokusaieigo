'use strict';
// The winter night behind the pages, the logo, and small pictures (stars). All drawn in code, in whole pixels.
const Scene=(()=>{
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  // the night behind the pages, in two pictures: the sky with its stars, and in front of the northern lights the mountains, the forest, the
  // village and the snow. ground = rows of snow at the bottom. The painters are in js/winter-land.js
  const L=WinterLand,SKY=['#060922','#080d2c','#0b1338','#0f1b47','#142558','#1a326c','#224381','#2f5a98','#4678b0','#6699c6'];
  const rgb={},num=c=>rgb[c]||(rgb[c]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
  function sheet(w,h){
    const d=new ImageData(w,h),b=d.data;
    const p=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=w||y>=h)return;const k=(y*w+x)*4,n=num(c);b[k]=n[0];b[k+1]=n[1];b[k+2]=n[2];b[k+3]=255};
    // light falling on what is already there, in four even steps
    const glow=(x,y,rx,ry,c,much)=>{const n=num(c);for(let j=-Math.ceil(ry);j<=ry;j++)for(let i=-Math.ceil(rx);i<=rx;i++){const X=Math.round(x+i),Y=Math.round(y+j);if(X<0||Y<0||X>=w||Y>=h)continue;const u=1-Math.hypot(i/rx,j/ry);if(u<=0)continue;
      const s=Math.min(4,Math.floor(u*4)+(L.dots(X,Y,u*4%1)?1:0))/4*much,k=(Y*w+X)*4;if(!b[k+3])continue;for(let a=0;a<3;a++)b[k+a]+=(n[a]-b[k+a])*s}};
    return{p,glow,done:()=>{const c=make(w,h);c.getContext('2d').putImageData(d,0,0);return c}};
  }
  function land(w,h,ground,seed){
    const r=QuizCore.rng(seed),top=h-ground,back=sheet(w,h),front=sheet(w,h),size=Math.min(top,w*1.25),big=w>300;
    // the sky: darkest overhead, a cold glow above the mountains, and a pale river of stars across it
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=y/top;back.p(x,y,L.ramp(SKY,Math.pow(u,1.15)*1.02,x,y));
      const a=(y-top*.62+x*top*.62/w)/(top*.17)+L.wave(x/17,5)-.5,m=Math.max(0,1-a*a)*(.3+L.wave(x/9+y/13,6)*L.wave(y/7-x/15,7)*1.5);if(u<.7&&L.dots(x,y,m*.42))back.p(x,y,u<.3?'#141f50':'#1f3a78')}
    const twinkle=[];
    for(let i=0;i<w*top/150;i++){const x=Math.floor(r()*w),y=Math.floor(Math.pow(r(),1.2)*top*.72),b=r();back.p(x,y,b<.5?'#5a72b4':b<.85?'#9fb8ea':'#e8f1ff');
      if(b>.955){for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1]])back.p(x+i,y+j,'#6f8bcc');back.p(x,y,'#ffffff');if(b>.985)for(const[i,j]of[[-2,0],[2,0],[0,-2],[0,2]])back.p(x+i,y+j,'#3d559c');if(twinkle.length<14)twinkle.push([x,y,r()*9])}}
    // the moon's light around it
    const mx=Math.round(w*.84),my=Math.round(top*.2);for(const[a,c,m]of[[46,'#24408a',.55],[27,'#4a74bd',.5]])back.glow(mx,my,a,a,c,m);
    // three ranges, paler the farther they are, each standing in mist
    const f=front.p;
    L.range(f,{W:w,G:top,base:top-size*.1,high:size*.4,step:size*.36,seed:3,mist:size*.13,c:{rim:'#dcecff',lit:'#a9c6ea',mid:'#7fa3d3',shade:'#4d72ac',deep:'#3d5f99',rock:'#6d8fc2',mist:'#5f8abd'}});
    L.range(f,{W:w,G:top,base:top-size*.02,high:size*.27,step:size*.24,seed:11,mist:size*.08,c:{rim:'#c3d9f7',lit:'#7f9fd2',mid:'#5b7cb5',shade:'#31508d',deep:'#26417a',rock:'#4a6aa5',mist:'#3a6296'}});
    L.forest(f,{W:w,G:top-Math.round(size*.045),high:size*.075,seed:4,c:{dark:'#1c3c66',lit:'#2a5480',snow:'#7fa2d0'}});
    for(let x=0;x<w;x++)for(let y=top-Math.round(size*.05);y<top;y++)f(x,y,L.dots(x,y,(y-top+size*.05)/(size*.05))?'#8fb0dc':'#4a72a8');
    L.forest(f,{W:w,G:top,high:size*.115,seed:9,c:{dark:'#0b2238',lit:'#164059',snow:'#9fbfe6'}});
    // the snow: a bright edge under the trees, soft dunes in blue shadow, and glints
    const SNOW=['#eef6ff','#dce9fa','#cbdcf4','#b8cdec','#a3bce2'];
    for(let y=top-1;y<h;y++)for(let x=0;x<w;x++){const u=(y-top)/ground,e=top-1+Math.round(L.wave(x/21,31)*2);if(y<e)continue;
      const drift=(at,s,deep)=>{const d=u-at-(L.wave(x/47,s)-.5)*.34,k=Math.max(0,Math.min(1,(L.wave(x/31,s+1)-.32)*2.6));return d<0||d>deep?0:(1-d/deep)*k},low=drift(.2,33,.2)+drift(.55,36,.26)+drift(.86,39,.24);
      f(x,y,y===e?'#ffffff':L.ramp(SNOW,.08+u*.42+low*.42,x,y))}
    for(let i=0;i<w*ground/190;i++)f(r()*w,top+3+r()*(ground-4),r()<.6?'#ffffff':'#92aedb');
    // the village: farmhouses close together, lamps lit, and pines around it; the shrine is over on the right
    const s=big?1.25:1,lamps=[],hs=(x,y,q,o)=>{L.house(f,Math.round(x),top+y,Math.round(q*s),o);lamps.push([x,top+y,q*s])},home=big?w*.115:w*.27,pine=(x,y,q)=>{x=Math.round(x);for(let i=-Math.round(q*.3);i<q*.45;i++)for(let j=0;j<2;j++)if(L.dots(x+i,j,.75-Math.abs(i)/q))f(x+i,top+y+j,'#9ab5de');L.pine(f,x,top+y,Math.round(q*s),Math.round(x))};
    pine(home-26*s,1,25);if(big)hs(home+66,0,8,{dim:1});hs(home+33*s,1,9,{dim:1,flip:true});pine(home+17*s,1,21);hs(home,3,12);pine(home-37*s,3,34);
    if(big){pine(home+88,2,30);pine(home+100,3,22);for(let x=w*.36,k=0;x<w*.7;x+=16+L.hash(k,71)*34,k++)pine(x,1+k%3,16+L.hash(k,72)*18)}
    const tx=Math.round(big?w*.79:w*.73);pine(tx-24*s,1,24);pine(tx+25*s,2,31);L.gate(f,tx,top+3,Math.round(27*s));L.lantern(f,tx-15*s|0,top+5);L.lantern(f,(tx+16*s)|0,top+5);pine(w-6,3,38);pine(3,2,big?40:22);
    for(const[x,y,q]of lamps){front.glow(x,y+2,q*2,q*.5,'#ffc873',.55);front.glow(x,y-q*.6,q*1.7,q*1.3,'#ff9e4a',.2)}for(const k of[-15,16])front.glow(tx+k*s,top+1,9,6,'#ffc873',.4);
    return{back:back.done(),front:front.done(),twinkle,moon:[mx,my],smoke:lamps.slice(-1).map(([x,y,q])=>[Math.round(x-q),Math.round(y-q*2.2)])[0]};
  }
  function moon(){
    const c=make(25,25),g=c.getContext('2d'),seas=[[-4,-3,3.4],[2,3,2.6],[4,-4,1.8],[-5,4,1.6],[0,-8,1.5]];
    for(let y=-12;y<=12;y++)for(let x=-12;x<=12;x++){const d=Math.hypot(x,y);if(d>11.4)continue;const edge=Math.hypot(x+4,y+3.4);let k=edge>13.4?3:edge>11.2?2:edge>9?1:0;if(seas.some(([a,b,r])=>Math.hypot(x-a,y-b)<r))k=Math.min(3,k+1);g.fillStyle=['#ffffff','#eaf2ff','#cfdef6','#a3b9e0'][k];g.fillRect(x+12,y+12,1,1)}
    return c;
  }
  // one ray of the northern lights: bright along its lower edge, then green, blue and violet, thinning out as it goes up
  function ray(list){const c=make(1,48),g=c.getContext('2d');for(let y=0;y<48;y++){const u=1-y/47,[r,gg,b]=num(list[Math.min(list.length-1,Math.floor(u*list.length))]);g.fillStyle=`rgba(${r},${gg},${b},${(y===47?.12:y===46?.3:y===45?.62:u<.08?.9:Math.round(Math.pow(1-u,1.35)*9)/9*.8).toFixed(2)})`;g.fillRect(0,y,1,1)}return c}
  // a canvas that shows the land, with the northern lights moving
  function view(cls,w,h,ground,seed){
    const c=make(w,h),g=c.getContext('2d'),top=h-ground,{back,front,twinkle,moon:[mx,my],smoke}=land(w,h,ground,seed),disc=moon(),green=ray(['#5cffb4','#3ff0a8','#30dca4','#2ac0a8','#2a9bb8','#3f74cc','#5f55c8','#7a45b8']),blue=ray(['#46d8f0','#3cb4ee','#3a8ce0','#4a6ad4','#6a50c4','#7a45b0']);
    c.className=cls;c.setAttribute('aria-hidden','true');
    let t=0;
    const paint=()=>{
      g.globalAlpha=1;g.drawImage(back,0,0);
      for(const[x,y,k]of twinkle){const v=Math.sin(t/9+k*3);if(v>.55){g.fillStyle='#ffffff';g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);if(v>.9){g.globalAlpha=.5;g.fillRect(x-3,y,7,1);g.fillRect(x,y-3,1,7);g.globalAlpha=1}}}
      g.globalCompositeOperation='lighter';
      for(const[strip,at,tall,amp,off,much]of[[blue,.3,.27,.07,60,.42],[green,.47,.36,.1,0,.7]])for(let x=0;x<w;x+=2){
        const q=(x+off)/w*6.2,fold=Math.sin(q*1.3+t/70)+.5*Math.sin(q*2.9-t/52)+.18*Math.sin(q*8+t/31),y=Math.round(top*(at+amp*fold*.6)),s=.5+.3*Math.sin(q*2.1+t/44+off)+.2*Math.sin(q*13-t/17)+.16*L.wave(x*.9+t/6,off),n=Math.round(top*tall*(.55+.5*L.wave(x/5+t/19,off+3)));
        if(s<=.05)continue;g.globalAlpha=Math.min(1,s)*much;g.drawImage(strip,x,y-n,2,n)}
      g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(disc,mx-12,my-12);
      const u=t%190;if(u<9){g.fillStyle='#ffffff';const a=w*(.2+.5*L.hash(Math.floor(t/190),1)),b=top*(.05+.15*L.hash(Math.floor(t/190),2));for(let i=0;i<12;i++){g.globalAlpha=(1-i/12)*(1-u/9);g.fillRect(Math.round(a+u*7-i*2),Math.round(b+u*2.6-i*.75),2,1)}g.globalAlpha=1} // now and then, a falling star
      g.drawImage(front,0,0);
      if(smoke)for(let i=0;i<9;i++){const v=(t/5+i*2)%18;g.globalAlpha=.42*(1-v/18);g.fillStyle='#d5e4f8';const z=1+(v>6)+(v>12);g.fillRect(Math.round(smoke[0]+Math.sin(v/3+t/40)*v*.16+v*.35),Math.round(smoke[1]-v*1.3),z,z)}g.globalAlpha=1;
    };
    paint();
    if(!still){let off=0;const id=setInterval(()=>{if(!c.isConnected){if(++off>5)clearInterval(id);return}if(!document.hidden){t++;paint()}},110)}
    return c;
  }
  // snow falls on its own layer, moving a little on every frame of the screen, so it is smooth on any device
  function snow(){
    if(still)return;
    const c=make(1,1),g=c.getContext('2d');c.className='snow';c.setAttribute('aria-hidden','true');document.body.prepend(c);
    let fl=[],W,H,last=0,slowed=0;
    const fit=()=>{const w=innerWidth,h=innerHeight;if(W===w&&Math.abs(H-h)<200&&h<=H)return;W=c.width=w;H=c.height=h;
      fl=Array.from({length:Math.min(150,Math.round(w*h/8500))},()=>{const z=Math.random();return{x:Math.random()*w,y:Math.random()*h,z,s:z>.9?6:z>.55?4:3,v:22+z*58,p:Math.random()*6.3}})};
    const step=now=>{
      requestAnimationFrame(step);const dt=Math.min(.1,(now-last)/1000);last=now;if(document.hidden)return;
      if(dt>.04&&++slowed>60&&fl.length>30){fl.length=fl.length>>1;slowed=0} // a slow device gets less snow
      g.clearRect(0,0,W,H);
      for(const f of fl){f.y+=f.v*dt;f.x+=(Math.sin(now/1400+f.p)*14+9)*dt;if(f.y>H+8){f.y=-8;f.x=Math.random()*W}if(f.x>W+8)f.x=-8;
        g.globalAlpha=.35+f.z*.6;g.fillStyle='#eaf3ff';g.fillRect(f.x,f.y,f.s,f.s)}
    };
    fit();addEventListener('resize',fit);requestAnimationFrame(step);
  }
  // the whole page's background, redrawn to fit the window
  function page(){
    let old,size='';
    const fit=()=>{
      const s=innerWidth<800?2:3,w=Math.ceil(innerWidth/s),h=Math.ceil(Math.max(innerHeight,screen.height*.6)/s);
      if(old&&size.split('x')[0]===String(w)&&innerWidth<800)return; // phones: ignore the keyboard opening
      if(size===w+'x'+h)return;size=w+'x'+h;
      const c=view('world',w,h,Math.round(h*.16),'winter');c.style.width=w*s+'px';c.style.height=h*s+'px';
      if(old)old.replaceWith(c);else document.body.prepend(c);old=c;
    };
    fit();let wait=0;addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(fit,160)});snow(); // drawn once the window has stopped changing size
  }

  const FONT={E:['XXXXXX','XX....','XX....','XXXXX.','XX....','XX....','XXXXXX'],I:['XXXX','.XX.','.XX.','.XX.','.XX.','.XX.','XXXX'],G:['.XXXXX','XX....','XX....','XX.XXX','XX..XX','XX..XX','.XXXXX'],
    O:['.XXXX.','XX..XX','XX..XX','XX..XX','XX..XX','XX..XX','.XXXX.'],T:['XXXXXX','..XX..','..XX..','..XX..','..XX..','..XX..','..XX..'],A:['.XXXX.','XX..XX','XX..XX','XXXXXX','XX..XX','XX..XX','XX..XX'],N:['XX..XX','XXX.XX','XXXXXX','XX.XXX','XX..XX','XX..XX','XX..XX']};
  // each word climbs to the right, like the menus (the page leans the whole logo)
  function logo(cls,lines){
    const wide=s=>[...s].reduce((n,c)=>n+(c===' '?4:FONT[c][0].length+2),0),W=Math.max(...lines.map(wide))+12,climb=x=>Math.round((W-x)*(lines.length>1?.07:.04)),H=lines.length*12+5+climb(0),c=make(W,H),g=c.getContext('2d'),dots=[];
    lines.forEach((s,j)=>{let x=3+Math.floor((W-10-wide(s))/2)+(lines.length>1?j*3-1:0);[...s].forEach((ch,i)=>{if(ch===' '){x+=4;return}
      const hop=i%2,up=climb(x);FONT[ch].forEach((row,y)=>[...row].forEach((v,k)=>{if(v==='X')dots.push([x+k,2+j*12+y+hop+up,y,j])}));x+=FONT[ch][0].length+2})});
    const put=(x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)};
    for(const[x,y]of dots)for(let a=-1;a<=2;a++)for(let b=-1;b<=2;b++)put(x+a,y+b,'#060a20');
    const ice=['#ffffff','#f2faff','#dcf2ff','#b8e6ff','#8bd6fb','#5fc0f0','#3fa6de'],red=['#ffd5da','#ff9fac','#ff7186','#f94a66','#e92f50','#d02145','#b11a3c'];
    for(const[x,y,k,j]of dots)put(x,y,(j?red:ice)[k]);
    c.className=cls;c.setAttribute('role','img');c.setAttribute('aria-label','Eigo Tango');return c;
  }
  // the slab of ice and snow the big hero stands on. It has the hero's own height and place (.big-hero), wide enough for a pet and a little lower, so its top is under the feet
  function dais(){
    const c=make(72,58),g=c.getContext('2d'),px=(x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)},cx=35.5,cy=48.5,rx=35.5,ry=3.9;
    for(let x=0;x<72;x++){const u=(x-cx)/rx,e=Math.sqrt(Math.max(0,1-u*u))*ry;if(Math.abs(u)>1)continue;const y0=Math.round(cy-e),y1=Math.round(cy+e),hang=y1+3+Math.round(L.hash(x>>1,3)*2.4*(1-u*u));
      for(let y=y1;y<=hang;y++)px(x,y,y===hang?'#173a7a':y===y1+1?'#a9dcff':u>.45?'#2f6fbe':u<-.55?'#8fd0fb':L.hash(x>>1,5)>.55?'#6cb6f0':'#4a95dc');
      for(let y=y0;y<=y1;y++){const d=Math.hypot((x-37)/17,(y-cy-.4)/2.3);px(x,y,d<1?(L.dots(x,y,(1-d)*2.2)?'#8db6e2':'#c5ddf6'):y===y0?'#ffffff':y===y1?'#ffffff':L.dots(x,y,.25+u*.3)?'#dcebfb':'#f6fbff')}}
    c.className='big-hero dais';c.setAttribute('aria-hidden','true');return c;
  }
  const STAR=['.....X.....','....XXX....','....XXX....','XXXXXXXXXXX','.XXXXXXXXX.','..XXXXXXX..','..XXXXXXX..','.XXXX.XXXX.','.XX.....XX.'];
  function star(on,cls){
    const c=make(13,11),g=c.getContext('2d'),d=[];STAR.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='X')d.push([x+1,y+1])}));
    g.fillStyle='#0c1335';for(const[x,y]of d){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}
    for(const[x,y]of d){g.fillStyle=on?(y<4?'#fff0a0':y<7?'#ffd43f':'#f7a823'):(y<5?'#b9c4d6':'#9aa7bd');g.fillRect(x,y,1,1)}
    c.className=cls+(on?' lit':'');c.setAttribute('aria-hidden','true');return c;
  }
  return{page,logo,star,dais};
})();
