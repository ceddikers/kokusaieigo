'use strict';
// The winter country, drawn in code: snowy mountains, a deep forest, steep-roofed farmhouses with their lamps lit, a shrine gate.
// One set of painters for the night behind every page (js/scene.js) and for the first fight area (js/fight-art.js), so they are the same place.
// Each takes a pen p(x,y,colour); the light comes from the moon, at the upper right. G is the row where the snow begins.
const WinterLand=(()=>{
  const hash=(i,s=0)=>{let h=Math.imul(i+1,374761393)^Math.imul(s+7,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  // smooth noise along a line, 0 to 1
  const wave=(x,s)=>{const i=Math.floor(x),f=x-i,k=f*f*(3-2*f);return hash(i,s)*(1-k)+hash(i+1,s)*k};
  const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
  // between two colours, a pattern of dots instead of a blend: u is how much of the second
  const dots=(x,y,u)=>u>BAYER[(y&3)*4+(x&3)];
  // a list of colours from the top (0) to the bottom (1)
  const ramp=(list,u,x,y)=>{const b=Math.max(0,Math.min(1,u))*(list.length-1),i=Math.floor(b);return list[Math.min(list.length-1,i+(dots(x,y,b-i)?1:0))]};

  // a range of mountains. c: rim, lit, mid, shade, deep, rock and mist
  function range(p,{W,G,base,high,step,seed,c,mist=0}){
    const peaks=[];for(let x=-step*.6,k=0;x<W+step;x+=step*(.75+hash(k,seed)*.6),k++)peaks.push([x,high*(k%2?.55+hash(k,seed+1)*.2:.8+hash(k,seed+1)*.2),step*(.85+hash(k,seed+2)*.5)]);
    for(let x=0;x<W;x++){
      let own=0,top=-1;peaks.forEach(([a,h,half],k)=>{const u=1-Math.abs(x-a)/half,v=u<=0?0:h*Math.pow(u,1.22);if(v>top){top=v;own=k}});
      const[a,h]=peaks[own],y0=Math.round(base-top-(wave(x/3.4,seed+5)-.5)*high*.09);
      for(let y=y0;y<G;y++){
        const d=Math.max(0,y-(base-h)),s=x-a-(wave(d/7,seed+20+own)-.5)*Math.min(d*.5,high*.16),q=x-a,r=wave((q-(s>0?d:-d)*.55+(wave(d/4,seed+40+own)-.5)*3)/(2.4+high*.03),seed+60+own),far=d/h;
        let col=s>0?(r>.74?c.mid:r>.26?c.lit:c.mid):(r>.8?c.mid:r>.3?c.shade:c.deep);
        if(y===y0)col=s>-1?c.rim:c.mid;else if(far>.18&&wave(x/2.3+y*.31,seed+90)*wave((x-y)/4,seed+91)>.5)col=s>0?c.rock:c.deep;
        if(mist&&dots(x,y,(y-(base-mist))/mist*.95))col=c.mist;
        p(x,y,col);
      }
    }
  }
  // the forest far off: rows of little pines with snow on them
  function forest(p,{W,G,high,seed,c}){
    for(let x=-2,k=0;x<W+4;k++,x+=2+hash(k,seed)*3){const h=high*(.55+hash(k,seed+1)*.45)*(.7+wave(x/23,seed+2)*.6);
      for(let j=0;j<h;j++){const w=j*.24+(j%4)*.45;for(let i=-Math.floor(w);i<=w;i++)p(x+i,G-h+j,j%4===0&&i>=0&&hash(k*31+j,seed+3)>.35?c.snow:i>w*.25?c.lit:c.dark)}}
  }
  // one pine close by, its branches loaded with snow
  function pine(p,x,G,h,seed=0,c={dark:'#0a1f33',mid:'#11314a',lit:'#1d4c62',snow:'#eaf4ff',fall:'#9dbde2',trunk:'#2a1c2c'}){
    const tier=Math.max(4,Math.round(h/6));for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)p(x+i,G-j,c.trunk);
    for(let j=0;j<h-1;j++){const f=j%tier,n=Math.floor(j/tier),w=.4+j*.2+f*(h*.013+.28),lean=(hash(n,seed+4)-.5)*1.2;
      for(let i=-Math.round(w);i<=Math.round(w);i++){const y=G-1-h+j+(Math.abs(i)>w*.7?1:0),edge=Math.abs(i)>w-1;
        if(edge&&hash(j*7+i,seed)>.7)continue;
        const load=f<1+tier*.22+(i>0?.7:0)-(hash(n*9+i,seed+2)>.72?1.4:0)&&j>1;
        p(x+i+lean,y,load?i>-w*.25?c.snow:c.fall:f===tier-1&&hash(i+n*5,seed+3)>.5?c.dark:i>w*.3?c.lit:i<-w*.35?c.dark:c.mid)}}
    p(x,G-h-1,c.snow);p(x,G-h,c.snow);
  }
  // a farmhouse with a steep thatched roof (gassho-zukuri) under thick snow, its paper windows lit. x: the middle of its front, r: half its width.
  // flip: the long side of the roof goes to the right instead. Returns where its lamps are, for the glow
  function house(p,x,G,r,{long=r*1.5,flip=false,dim=0,seed=0}={}){
    const q=(i,j,col)=>p(x+(flip?-i:i),G-j,col),wall=Math.max(3,Math.round(r*.5)),high=Math.round(r*1.75),W=dim?['#2b2540','#3a2f4c','#4a3a56']:['#33202f','#4a2f3c','#68434a'],
      win=dim?['#e0913f','#ffc766']:['#ffb648','#ffe9a8'],snow=dim?['#b9d0ee','#91afdb','#6d8dc2']:['#f3f9ff','#c6daf4','#92b1df'];
    // the long side: a wall in the dark, and the snow on the roof
    for(let i=0;i<=long;i++)for(let j=0;j<wall;j++)q(-r-i+1,j,j===wall-1?W[0]:i%5===2&&j>0?win[0]:W[0]);
    for(let j=0;j<=high;j++){const e=-r*(1-j/high);for(let i=0;i<=long;i++){const u=j/high;q(e-i-(j<2?1:0),wall+j,j<1?'#6e4a3c':u>.94?snow[0]:dots(Math.round(e-i),j,(1-u)*.9+(i/long)*.3)?snow[2]:snow[1])}}
    // the front: timber, and a window on each floor
    for(let j=0;j<wall+high;j++){const half=j<wall?r-1:(r-1)*(1-(j-wall)/high);for(let i=-Math.floor(half);i<=half;i++)q(i,j,j===wall?W[2]:i%4===0?W[0]:W[1])}
    const lamp=(i,j,w,h)=>{for(let a=0;a<w;a++)for(let b=0;b<h;b++)q(i+a,j+b,(a+1)%3===0&&w>3?win[0]:b===h-1?win[0]:win[1])};
    const n=Math.max(2,Math.round(r*.26));lamp(-r+2,1,Math.round(r*.55),n);lamp(Math.round(r*.35),1,Math.round(r*.55),n);for(let j=0;j<wall-1;j++)for(let i=-1;i<=1;i++)q(i,j,i?'#8a5a44':W[0]);
    lamp(-Math.round(r*.45),wall+Math.round(high*.16),Math.round(r*.4),n);lamp(Math.round(r*.1),wall+Math.round(high*.16),Math.round(r*.4),n);if(r>8)lamp(-1,wall+Math.round(high*.5),3,2);
    // the snow along both edges of the roof, thick, with the thatch under it
    for(let j=-2;j<=high+1;j++){const e=r*(1-j/high);for(const k of[-1,1])for(let t=0;t<4;t++)q(k*(e+t*.9-.6),wall+j,t===0?'#7d5643':t===3?snow[0]:k<0!==flip?snow[1]:snow[0])}
    for(let i=-2;i<=2;i++)q(i,wall+high+2-(Math.abs(i)>1?1:0),snow[0]);
    return[x,G];
  }
  // the red gate of a shrine, snow along its top. h: its height
  function gate(p,x,G,h,c={red:'#d8404c',dark:'#8a2036',cap:'#2a1a30',snow:'#f4faff'}){
    const w=Math.round(h*.42),over=Math.round(h*.68),thick=Math.max(2,Math.round(h/13));
    for(let j=0;j<h*.86;j++)for(const s of[-1,1])for(let i=0;i<thick;i++)p(x+s*(w+j*-.03)+i-(thick>>1),G-j,j<2?c.cap:i===thick-1?c.red:i?c.red:c.dark);
    for(let i=-Math.round(w*1.25);i<=w*1.25;i++)for(let t=0;t<thick;t++)p(x+i,G-Math.round(h*.62)+t,t===thick-1?c.dark:c.red);
    for(let j=0;j<h*.2;j++)for(let i=-1;i<=1;i++)p(x+i,G-Math.round(h*.62)-j,i?c.dark:'#f0c86a');
    for(let i=-over;i<=over;i++){const lift=Math.round(Math.pow(Math.abs(i)/over,3)*h*.09),y=G-Math.round(h*.86)-lift;for(let t=0;t<thick;t++)p(x+i,y+t,t===thick-1?c.dark:c.red);p(x+i,y-1,c.cap);p(x+i,y-2,c.snow);if(Math.abs(i)<over-1)p(x+i,y-3,c.snow)}
  }
  // a stone lantern with its light on
  function lantern(p,x,G,c=['#54678f','#7f95bf']){
    for(let j=0;j<4;j++){p(x,G-j,c[1]);p(x-1,G-j,c[0])}for(let i=-2;i<=1;i++)p(x+i,G-4,c[1]);for(let j=5;j<7;j++){p(x-2,G-j,c[0]);p(x-1,G-j,'#ffe9a8');p(x,G-j,'#ffc45c');p(x+1,G-j,c[1])}
    for(let i=-3;i<=2;i++)p(x+i,G-7,c[1]);for(let i=-3;i<=2;i++)p(x+i,G-8,'#f4faff');for(let i=-1;i<=0;i++)p(x+i,G-9,'#f4faff');
  }
  return{hash,wave,dots,ramp,range,forest,pine,house,gate,lantern};
})();
if(typeof module!=='undefined')module.exports={WinterLand};
