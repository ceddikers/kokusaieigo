'use strict';
// The winter night behind the pages, the logo, and small pictures (stars). All drawn in code, in whole pixels.
const Scene=(()=>{
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const SKY=['#0a0f2c','#0e183f','#142555','#1d386f','#2c568f','#4a7fb5'];

  // night sky, stars, moon, mountains, pines, one warm cabin and snow. ground = rows of snow at the bottom
  function land(w,h,ground,seed){
    const c=make(w,h),g=c.getContext('2d'),r=QuizCore.rng(seed),top=h-ground;
    const px=(x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),a,b)};
    const band=top/SKY.length;
    SKY.forEach((col,i)=>{px(0,i*band,w,Math.ceil(band)+1,col);if(i)for(let x=(i%2)*2;x<w;x+=4){px(x,i*band-1,2,1,col);px(x+1,i*band-3,1,1,col)}});
    for(let i=0;i<w*top/260;i++){const x=Math.floor(r()*w),y=Math.floor(r()*top*.7),b=r();px(x,y,1,1,b<.5?'#6f86bd':'#c9dcff');if(b>.93){px(x-1,y,3,1,'#8fa9dd');px(x,y-1,1,3,'#8fa9dd');px(x,y,1,1,'#ffffff')}}
    // a jagged ridge with snow on its peaks
    function ridge(col,dark,snow,height,step){
      const pts=[];for(let x=-step;x<w+step*2;x+=step*(.6+r()*.6))pts.push([x,top-height*(pts.length%2?.35+r()*.25:.7+r()*.3)]);
      for(let k=1;k<pts.length;k++){const[a,ya]=pts[k-1],[b,yb]=pts[k],up=yb<ya;
        for(let x=Math.max(0,Math.ceil(a));x<Math.min(w,b);x++){const y=Math.round(ya+(yb-ya)*(x-a)/(b-a)),peak=Math.min(ya,yb),cap=peak+height*.3+(x%5<2?3:x%3)-y;
          px(x,y,1,top-y,up?dark:col);if(cap>0)px(x,y,1,Math.round(cap),up?'#9fb9dd':snow)}}
    }
    ridge('#24407a','#1c3367','#d8e6fa',Math.min(62,top*.5),26);
    ridge('#162a57','#10214a','#c3d5f0',Math.min(34,top*.3),17);
    const pine=(x,s)=>{const y=top+2,n=s*3;px(x-1,y-2,2,3,'#1c1830');
      for(let j=0;j<n;j++){const tier=j%s,wd=Math.round(1+tier*.8+j*.22);px(x-wd,y-2-n+j,wd*2+1,1,'#123a52');px(x+1,y-2-n+j,wd,1,'#0c2940');
        if(tier===0&&j)px(x-wd-1,y-2-n+j-1,wd+1,1,'#dfebfb');if(j<2)px(x-wd,y-2-n+j,wd+1,1,'#f1f7ff')}};
    const home=Math.round(w*.2);
    for(let x=3+r()*8;x<w;x+=9+r()*24)if(Math.abs(x-home)>17)pine(Math.round(x),4+Math.floor(r()*3));
    px(home-9,top-8,18,10,'#3b2740');px(home-9,top-8,18,1,'#2a1b30');px(home-6,top-5,4,4,'#ffc857');px(home+2,top-5,4,4,'#ffc857');px(home-4,top-5,1,4,'#8a5a3c');px(home+4,top-5,1,4,'#8a5a3c');
    for(let j=0;j<6;j++)px(home-11+j,top-9-j,22-j*2,1,j<1?'#b9cdec':'#eaf2fd');px(home+4,top-17,3,5,'#3b2740');px(home+4,top-18,3,1,'#eaf2fd');
    px(0,top,w,ground,'#c9daf2');px(0,top,w,2,'#f4f9ff');px(0,top+2,w,2,'#dde9f9');
    for(let x=0;x<w;x++){const y=top+Math.round(ground*(.5+.1*Math.sin(x/19+2)+.05*Math.sin(x/7)));px(x,y,1,h-y,'#b4c9e8');px(x,y,1,1,'#e6f0fc')}
    for(let i=0;i<w*ground/120;i++)px(r()*w,top+4+r()*(ground-5),r()<.4?2:1,1,r()<.5?'#f4f9ff':'#a3bbdf');
    return c;
  }
  function moon(){
    const c=make(19,19),g=c.getContext('2d');
    for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++){const d=x*x+y*y;if(d<=74){g.fillStyle=(x+3)**2+(y+2)**2<=62?'#f4f8ff':'#c3d3ee';g.fillRect(x+9,y+9,1,1)}}
    g.fillStyle='#d5e1f5';for(const[x,y]of[[6,6],[7,6],[10,11],[11,11],[10,12],[5,11],[12,5]])g.fillRect(x,y,1,1);
    return c;
  }
  // a canvas that shows the land, with northern lights moving
  function view(cls,w,h,ground,seed){
    const c=make(w,h),g=c.getContext('2d'),back=land(w,h,ground,seed),top=h-ground,disc=moon();
    c.className=cls;c.setAttribute('aria-hidden','true');
    let t=0;
    const paint=()=>{
      g.drawImage(back,0,0);
      for(const[col,at,len,amp,off]of[['#3ff2c0',.3,.2,.07,0],['#57b8ff',.2,.16,.06,40]]){g.fillStyle=col;
        for(let x=0;x<w;x++){const y=top*(at+amp*Math.sin((x+off)/27+t/60)+amp*.5*Math.sin(x/11-t/45)),n=top*len*(.8+.2*Math.sin(x/17+t/25+off));
          g.globalAlpha=.1;g.fillRect(x,Math.round(y-n),1,Math.round(n));g.globalAlpha=.13;g.fillRect(x,Math.round(y-n*.45),1,Math.round(n*.45));g.globalAlpha=.2;g.fillRect(x,Math.round(y)-2,1,2)}}
      g.globalAlpha=1;g.drawImage(disc,Math.round(w*.84)-9,Math.round(top*.2)-9);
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
      const s=innerWidth<800?3:4,w=Math.ceil(innerWidth/s),h=Math.ceil(Math.max(innerHeight,screen.height*.6)/s);
      if(old&&size.split('x')[0]===String(w)&&innerWidth<800)return; // phones: ignore the keyboard opening
      if(size===w+'x'+h)return;size=w+'x'+h;
      const c=view('world',w,h,Math.round(h*.16),'winter');c.style.width=w*s+'px';c.style.height=h*s+'px';
      if(old)old.replaceWith(c);else document.body.prepend(c);old=c;
    };
    fit();addEventListener('resize',fit);snow();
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
  const STAR=['.....X.....','....XXX....','....XXX....','XXXXXXXXXXX','.XXXXXXXXX.','..XXXXXXX..','..XXXXXXX..','.XXXX.XXXX.','.XX.....XX.'];
  function star(on,cls){
    const c=make(13,11),g=c.getContext('2d'),d=[];STAR.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='X')d.push([x+1,y+1])}));
    g.fillStyle='#0c1335';for(const[x,y]of d){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}
    for(const[x,y]of d){g.fillStyle=on?(y<4?'#fff0a0':y<7?'#ffd43f':'#f7a823'):(y<5?'#b9c4d6':'#9aa7bd');g.fillRect(x,y,1,1)}
    c.className=cls+(on?' lit':'');c.setAttribute('aria-hidden','true');return c;
  }
  return{page,logo,star};
})();
