'use strict';
// Small celebrations: pixel sparks, confetti and numbers that count up. Everything is drawn on one see-through sheet over the
// page that can't be touched, so nothing here ever moves the screen or gets in the way of a button. Off when motion is turned off.
const Cheer=(()=>{
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GOLD=['#ffd23f','#ffe27a','#ffffff','#ffb52e'],PARTY=['#ffd23f','#ff4d6d','#62d3ff','#7dffa8','#ffffff','#ff9ed2'];
  let sheet=null,pen=null,bits=[],before=0;
  const rnd=(a,b)=>a+Math.random()*(b-a),pick=l=>l[Math.floor(Math.random()*l.length)];
  function start(){
    if(!sheet){sheet=document.createElement('canvas');sheet.className='cheer';sheet.setAttribute('aria-hidden','true');pen=sheet.getContext('2d')}
    if(!sheet.isConnected)document.body.append(sheet);
    if(sheet.width!==innerWidth||sheet.height!==innerHeight){sheet.width=innerWidth;sheet.height=innerHeight}
    if(!before){before=performance.now();requestAnimationFrame(tick)}
  }
  function tick(now){
    const dt=Math.min(.05,(now-before)/1000);before=now;pen.clearRect(0,0,sheet.width,sheet.height);
    bits=bits.filter(b=>(b.age+=dt)<b.life&&b.y<sheet.height+20);
    for(const b of bits){
      if(b.age<0)continue;
      b.vy+=b.g*dt;b.vx*=1-b.drag*dt;b.vy*=1-b.drag*dt;b.x+=(b.vx+(b.sway?Math.sin(b.age*b.sway+b.x0)*40:0))*dt;b.y+=b.vy*dt;
      const left=1-b.age/b.life;pen.globalAlpha=Math.min(1,left*4);pen.fillStyle=b.c;
      if(b.sway){const w=b.s*Math.abs(Math.cos(b.age*b.sway*1.3+b.x0));pen.fillRect(Math.round(b.x-w/2),Math.round(b.y),Math.max(2,Math.round(w)),b.s*.7)} // a turning slip of paper
      else{const s=Math.max(2,Math.round(b.s*Math.min(1,left*1.8)));pen.fillRect(Math.round(b.x-s/2),Math.round(b.y-s/2),s,s);if(b.plus&&left>.4){const a=Math.round(s*.4);pen.fillRect(Math.round(b.x-a/2),Math.round(b.y-s),a,s*2);pen.fillRect(Math.round(b.x-s),Math.round(b.y-a/2),s*2,a)}}
    }
    pen.globalAlpha=1;
    if(bits.length)requestAnimationFrame(tick);else{before=0;sheet.remove()}
  }
  const unit=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)/16||1;
  // sparks flying out of the middle of an element
  function sparks(e,o={}){
    if(still||!e||!e.isConnected)return;const r=e.getBoundingClientRect(),u=unit(),n=o.n||12;if(!r.width)return;
    for(let i=0;i<n&&bits.length<260;i++){const a=i/n*6.283+rnd(-.2,.2),v=rnd(120,260)*u*(o.power||1);
      bits.push({x:r.left+r.width/2+Math.cos(a)*r.width*(o.wide||.2),y:r.top+r.height/2+Math.sin(a)*r.height*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60*u,g:420*u,drag:2.2,age:0,life:rnd(.45,.8),s:rnd(4,8)*u,c:pick(o.colors||GOLD),plus:i%3===0})}
    start();
  }
  // paper falling from the top of the page
  function confetti(n=70){
    if(still)return;const u=unit(),k=Math.min(n,Math.round(n*Math.max(.7,Math.min(1.6,innerWidth/700))));
    for(let i=0;i<k&&bits.length<260;i++)bits.push({x:rnd(0,innerWidth),x0:rnd(0,6),y:rnd(-60,-10),vx:0,vy:rnd(110,230)*u,g:30,drag:0,age:-rnd(0,1.4),life:rnd(3,5),s:rnd(7,12)*u,c:pick(PARTY),sway:rnd(3,6)});
    start();
  }
  // a number counting up in its place. Its room is kept at full size, so the words around it never move
  function count(e,to,ms,o={}){
    const write=v=>{e.textContent=v.toLocaleString()};
    if(still||!e||!e.isConnected||to<1){return}
    e.style.minWidth=e.getBoundingClientRect().width/(+getComputedStyle(e).zoom||1)+'px';write(0);let t0=0,shown=0;const steps=Math.min(to,o.steps||to);let step=0;
    const go=now=>{t0=t0||now;const p=Math.min(1,(now-t0)/ms),v=p===1?to:Math.floor(to*p);if(!e.isConnected)return;
      if(v!==shown){shown=v;write(v)}const s=Math.floor(p*steps);if(s>step){step=s;if(o.each)o.each(s)}
      if(p<1)requestAnimationFrame(go);else if(o.done)o.done()};
    requestAnimationFrame(go);
  }
  return{sparks,confetti,count,still,GOLD,PARTY};
})();
