'use strict';
// Evolving: a piece the student has can be made grander with gold, in three steps. 1: a gold trim. 2: the trim glows in the piece's own colour.
// 3: the light gets slim and sharp and runs along the edge, with a small wisp on each tip and a few sparks. It only changes how the piece looks. The levels travel in the look as one short word, look.evo = 'o1b3'
// (o outfit, h hat, b back, w weapon), so classmates see them, too. Prices and levels: js/practice-core.js (EVO).
// heroPixels (js/hero-art.js) says which pixel belongs to which piece: 1 to 4 as in TAG, 9 an outfit's near arm, 6 the hand, 0 the rest of the student.
// Light and flames are painted into empty places only, never over the character. (Pets cannot evolve: they fill their picture to its edges.)
const EVOLVE=(()=>{
  const CODE={outfit:'o',hat:'h',back:'b',weapon:'w',face:'f',pet:'p'},TAG=['','outfit','hat','back','weapon','face'];
  const levels=evo=>{const l=[0,0,0,0,0,0];let on=0;for(const[,k,n]of String(evo||'').matchAll(/([ohbwf])([1-3])/g)){l[' ohbwf'.indexOf(k)]=+n;on=1}return on?l:null};
  const GOLD={hi:'#fff6c4',top:'#ffdc5a',side:'#f0ac28',low:'#b8701a',dark:'#54270f'};
  const rnd=(a,b,c=0)=>{let h=Math.imul(a+11,374761393)^Math.imul(b+7,668265263)^Math.imul(c+3,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  const hex=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
  // the piece's own light: the strongest colour in it, as a ramp from deep to white. A white, grey or black piece shines gold
  const kept=new Map();
  function light(key,px){
    if(kept.has(key))return kept.get(key);const bins=Array(24).fill(0);let sum=0;
    for(const c of px){const[r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;sum++;if(d<.22||mx<.3)continue;
      const h=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4,skin=h<.9&&h>.2&&d/mx<.62;bins[Math.floor(h*4)%24]+=d*d*mx*(skin?.25:1)}
    let at=0,best=0;for(let i=0;i<24;i++){const v=bins[i]+.6*(bins[(i+1)%24]+bins[(i+23)%24]);if(v>best){best=v;at=i}}
    const h=best>sum*.012?at*15+7:46,lean=(to,k)=>{let d=((to-h+540)%360)-180;return(h+d*k+360)%360}; // shadows lean to violet, lights to yellow or ice
    const cold=h>150&&h<290,r=[hex(lean(275,.22),.72,.36),hex(h,.86,.54),hex(lean(cold?195:52,.2),.95,.7),hex(lean(cold?190:54,.3),1,.88)];
    if(px.length)kept.set(key,r);if(kept.size>300)kept.clear();return r;
  }
  // o: the finished picture with its outline, g: the same without it, T: whose pixel (0: nobody's), lv: the level of each piece, name(tag): its key, n: the moving picture, glow(tag): the light of a mythic piece
  function paint(o,g,T,lv,name,n,glow=()=>null){
    const H=o.length,W=o[0].length,own=Array.from({length:8},()=>[]),tagAt=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&g[y][x]?T[y*W+x]&7:0;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]&&lv[T[y*W+x]])own[T[y*W+x]].push(g[y][x]);
    // sparks and motes that float by themselves (under 14 pixels) are not part of the shape: they keep their own look
    const seen=new Uint8Array(W*H);for(let i=0;i<W*H;i++)if(!seen[i]&&lv[T[i]]&&g[i/W|0][i%W]){const l=[i];seen[i]=1;for(let k=0;k<l.length;k++){const c=l[k],x=c%W,y=c/W|0;for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]]){const X=x+a,Y=y+b,q=Y*W+X;if(X>=0&&Y>=0&&X<W&&Y<H&&!seen[q]&&g[Y][X]){seen[q]=1;l.push(q)}}}if(l.length<14)for(const c of l)T[c]=7}
    const ramp=lv.map((l,t)=>l>1&&own[t].length?glow(t)||light(TAG[t]+name(t),own[t]):null),ring=new Uint8Array(W*H),set=(x,y,c)=>{if(x>0&&y>0&&x<W-1&&y<H-1)o[y][x]=c};
    const beat=n&3,DIRS=[[0,1],[-1,0],[1,0],[0,-1]];
    // the trim: the outline itself turns to gold, bright above and dark below
    // level 3: a light that runs along the edge, up and over, so the outline itself is alive and nothing big has to be drawn round it
    const run=(x,y,q,d)=>{const p=((x-y)-beat*6+240)%24;return p<4?'#ffffff':p<8?q[3]:d===3?q[1]:q[2]};
    const edge=[];
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!g[y][x]){let t=0,d=0;for(let i=0;i<4;i++){const q=tagAt(x+DIRS[i][0],y+DIRS[i][1]);if(q&&lv[q]){t=q;d=i;break}if(q||g[y+DIRS[i][1]][x+DIRS[i][0]])if(!i)break}
      if(t){ring[y*W+x]=t;edge.push([x,y,t,d])}}
    for(const[x,y,t,d]of edge){const q=ramp[t],shine=(x+y*2+beat*9)%36<3;
      if(q&&lv[t]>2){set(x,y,run(x,y,q,d));continue}
      set(x,y,q?(d===0?'#ffffff':d===3?q[2]:q[3]):shine?GOLD.hi:d===0?GOLD.top:d===2?GOLD.top:d===1?GOLD.side:GOLD.low)}
    // in front of the body there is no outline: there the darkened edge of what a weapon or a hat covers takes the trim, but never the hand or the arm that holds it
    if(lv[4]||lv[2])for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const r=T[y*W+x];if(!g[y][x]||r>4||r===4)continue;let t=0;for(const[i,j]of DIRS){const q=tagAt(x+i,y+j);if((q===4||q===2&&r!==2)&&lv[q]){t=q;break}}if(t)set(x,y,ramp[t]?lv[t]>2?run(x,y,ramp[t],3):ramp[t][2]:tagAt(x,y+1)===t?GOLD.top:GOLD.side)}
    // round it: a dark line keeps a plain trim readable on any ground; from level 2 on it is light instead, and it breathes
    const far=[];
    for(const[x,y,t]of edge)for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i,Y=y+j;if(X<1||Y<1||X>=W-1||Y>=H-1||o[Y][X]||ring[Y*W+X])continue;const q=ramp[t];if((!q||lv[t]>2)&&i&&j)continue;ring[Y*W+X]=t+8;if(q&&lv[t]<3)far.push([X,Y,t]);set(X,Y,q?lv[t]>2?q[0]:q[1]:GOLD.dark)}
    for(const[x,y,t]of far)for(const[i,j]of DIRS){const X=x+i,Y=y+j;if(X<1||Y<1||X>=W-1||Y>=H-1||o[Y][X])continue;if((X+Y+(beat>>1))%2===0)set(X,Y,ramp[t][0])}
    if(!lv.some(l=>l>2))return o;
    // the aura: a thin wisp on each tip of the shape, 1 or 2 pixels, and now and then one spark. Kept small on purpose: a big one hides the piece (12/23)
    const roof=lv.map(()=>[]);for(const[x,y,t]of edge)if(!(roof[t][x]<=y))roof[t][x]=y; // the highest edge in each column of each piece
    const tips=edge.filter(([x,y,t,d])=>{if(lv[t]<3||d!==0)return false;for(let i=-4;i<=4;i++){const r=roof[t][x+i];if(r<y||r===y&&i<0)return false}return true});
    for(const[x,y,t]of tips){const q=ramp[t],h=1+((beat+(rnd(x,t)*4|0))&3)%2;for(let k=2;k<2+h;k++){const X=x,Y=y-k;if(X<1||Y<1||X>=W-1||g[Y][X])continue;set(X,Y,k===2?q[2]:q[1])}}
    lv.forEach((l,t)=>{if(l<3||!own[t].length)return;const e=edge.filter(p=>p[2]===t&&p[3]!==3);if(!e.length)return;const q=ramp[t];
      for(let i=0;i<2;i++){const[x,y]=e[Math.floor(rnd(i,t,5)*e.length)],r=(beat+i*2)&3,X=x+(i?2:-2),Y=y-4-r*2;if(X<2||Y<2||X>=W-2||g[Y][X]||o[Y][X])continue;set(X,Y,r<2?'#ffffff':q[2]);if(r===1)for(const[a,b]of DIRS)if(!o[Y+b][X+a])set(X+a,Y+b,q[2])}});
    return o;
  }
  return{CODE,TAG,levels,paint,light};
})();
if(typeof module!=='undefined')globalThis.EVOLVE=EVOLVE;
