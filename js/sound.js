'use strict';
// Every sound in the game, made from simple notes, so there is nothing to download. Nothing plays before the first tap,
// and the button at the top turns it all off. Try them one by one at tools/sounds.html.
const Sound=(()=>{
  // s.note(pitch in half steps from middle C, start, length, loudness, kind, slide to pitch), s.bell = a music-box note, s.air = wind or a thump
  const UP=[0,2,4,7,9,12,14,16,19,21]; // right answers climb this scale as the streak grows; every step sounds good with the last
  const SOUNDS={
    tap:s=>s.note(24,0,.07,.3,'triangle',19),
    go:s=>{s.note(12,0,.07,.16,'triangle',19);s.bell(24,.05,.25,.12)},
    right:(s,streak=1)=>{const n=12+UP[Math.min(streak,UP.length)-1];s.bell(n,0,.35,.26);s.bell(n+7,.07,.45,.2)},
    wrong:s=>{s.note(4,0,.16,.22,'triangle',3);s.note(-1,.13,.28,.22,'triangle',-3)}, // soft and low, not a buzzer
    late:s=>{s.note(7,0,.1,.18,'triangle');s.note(7,.13,.1,.18,'triangle');s.note(0,.26,.26,.2,'triangle',-2)},
    tick:s=>s.air(0,.07,3000,.12),
    hit:s=>{s.air(0,.16,2600,.5);s.note(9,0,.15,.4,'triangle',-8)},
    frost:s=>{s.air(0,.22,3600,.45);s.note(5,0,.2,.35,'triangle',-12);[31,36,28,33,24].forEach((n,i)=>s.bell(n,.04+i*.05,.3,.1))},
    heal:s=>[0,4,7,12].forEach((n,i)=>s.bell(n+12,i*.08,.4,.16)),
    bell:s=>{s.bell(19,0,.9,.26);s.bell(19,.2,.9,.18)},
    sparkle:s=>[24,28,31].forEach((n,i)=>s.bell(n,i*.045,.22,.1)),
    big:s=>{s.air(0,.5,500,.22,2400);[0,7,12,16,19].forEach((n,i)=>s.note(n,i*.07,.35,.12,'triangle'))},
    boom:s=>{s.air(0,.4,1500,.7);s.note(0,0,.35,.5,'triangle',-20)},
    thud:s=>{s.air(0,.13,1600,.45);s.note(2,0,.15,.35,'triangle',-12)},
    boss:s=>{[0,.22,.44].forEach(t=>{s.note(-2,t,.2,.4,'triangle',-19);s.air(t,.12,1100,.4)});s.note(-12,.66,.7,.18,'triangle');s.note(0,.66,.7,.14,'triangle');s.note(3,.66,.7,.12,'triangle');s.note(7,.66,.7,.1,'triangle')},
    gold:s=>{s.bell(28,0,.14,.14);s.bell(33,.07,.3,.16)},
    buy:s=>{s.note(12,0,.07,.18,'triangle');s.bell(19,.06,.12,.15);s.bell(24,.12,.3,.18)},
    level:s=>[0,4,7,12,16].forEach((n,i)=>{s.bell(n+12,i*.09,.45,.2);s.note(n,i*.09,.14,.09,'triangle')}),
    stage:s=>[7,12,16].forEach((n,i)=>s.bell(n+12,i*.08,.35,.15)),
    gear:s=>[12,16,19,24,28].forEach((n,i)=>s.bell(n,i*.06,.4,.16)),
    lost:s=>[7,4,0].forEach((n,i)=>s.note(n,i*.17,.28,.2,'triangle')),
    win:s=>{[[0,0],[0,.13],[0,.26],[5,.39],[4,.62],[7,.75]].forEach(([n,t],i)=>{s.bell(n+12,t,.4,.22);s.note(n,t,.16,.12,'triangle')});[12,16,19,24].forEach(n=>s.bell(n,.95,1,.13))},
    step:(s,k=0)=>s.bell(12+UP[Math.round(k*.6)%UP.length],0,.3,.16), // one quiz answer given: the same notes whether it was right or wrong
    star:(s,k=0)=>{s.air(0,.12,1800,.3);s.note(5,0,.14,.3,'triangle',-10);[12,16,19].forEach((n,i)=>s.bell(n+k*4,.03+i*.05,.5,.18))},
    coin:(s,k=0)=>s.bell(26+k%3*2,0,.12,.09),
    mastered:s=>[12,16,19,24,31].forEach((n,i)=>s.bell(n,i*.07,.5,.18)),
    // things in the rooms that answer a tap (HOME_MORE.toy in js/room/)
    pop:s=>{s.note(9,0,.09,.26,'sine',26);s.bell(28,.05,.14,.08)},
    drum:s=>{s.note(-5,0,.18,.45,'triangle',-20);s.air(.16,.09,2600,.3);s.note(-5,.3,.16,.35,'triangle',-20);s.air(.44,.22,6500,.16)},
    music:s=>[[12,0],[16,.12],[19,.24],[24,.36],[19,.5],[21,.62],[24,.76]].forEach(([n,t],i)=>{s.bell(n,t,.3,.16);if(i%2===0)s.note(n-24,t,.2,.14,'triangle')}),
    splash:s=>{s.air(0,.35,1400,.28,4200);[19,24,16,28].forEach((n,i)=>s.note(n,.04+i*.06,.09,.12,'sine',n+7))},
    engine:s=>{s.note(-22,0,.9,.22,'sawtooth',-8);s.air(0,.9,500,.25,1800);s.note(-10,.1,.7,.1,'triangle',4)},
    roar:s=>{s.note(-10,0,.6,.3,'sawtooth',-24);s.air(0,.6,900,.4,300);s.note(-3,.05,.45,.14,'triangle',-17)},
    zap:s=>{s.note(31,0,.16,.12,'square',7);s.note(24,.1,.2,.1,'square',36);s.bell(36,.24,.35,.1)},
    done:s=>[[7,0],[4,.15],[7,.3],[12,.45]].forEach(([n,t])=>s.bell(n+12,t,.5,.18)),
  };
  const hz=n=>261.63*Math.pow(2,n/12);
  let hiss=null;
  // the few tools the sounds are made with. at = when to start, out = where it goes
  function kit(c,out,at){
    function env(v,t,len,attack){const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.0005,t+len);g.gain.linearRampToValueAtTime(0,t+len+.01);g.connect(out);return g}
    function note(n,t,len,v,type='sine',to){const o=c.createOscillator();t+=at;o.type=type;o.frequency.setValueAtTime(hz(n),t);if(to!==undefined)o.frequency.exponentialRampToValueAtTime(hz(to),t+len);o.connect(env(v,t,len,.005));o.start(t);o.stop(t+len+.02)}
    return{note,
      bell(n,t,len,v){note(n,t,len,v);note(n+12,t,len*.5,v*.3);note(n+19,t,len*.25,v*.16)},
      air(t,len,tone,v,to){
        if(!hiss||hiss.sampleRate!==c.sampleRate){hiss=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
        const b=c.createBufferSource(),f=c.createBiquadFilter();t+=at;b.buffer=hiss;b.loop=true;f.type='lowpass';f.frequency.setValueAtTime(tone,t);if(to)f.frequency.exponentialRampToValueAtTime(to,t+len);b.connect(f);f.connect(env(v,t,len,.004));b.start(t);b.stop(t+len+.02)}};
  }
  function desk(c){const g=c.createGain(),l=c.createDynamicsCompressor();g.gain.value=1.5;l.threshold.value=-14;l.ratio.value=6;g.connect(l);l.connect(c.destination);return g}

  let ctx=null,out=null,on=Store.get('sound')!==false;const last={};
  const wake=()=>{if(!on||document.hidden)return;try{if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();out=desk(ctx)}if(ctx.state!=='running')ctx.resume().catch(()=>{})}catch(e){}};
  function play(name,x){
    if(!on||!ctx||ctx.state!=='running'||document.hidden||!SOUNDS[name])return;
    const t=ctx.currentTime;if(t-last[name]<.05)return;last[name]=t; // the same sound twice at once is only louder
    try{SOUNDS[name](kit(ctx,out,t+.005),x)}catch(e){}
  }
  for(const e of['pointerdown','pointerup','touchend','keydown'])document.addEventListener(e,wake,true);
  document.addEventListener('visibilitychange',()=>{if(ctx&&document.hidden)ctx.suspend().catch(()=>{})});
  // every button clicks softly; the ones with a sound of their own in practice don't
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled||b.matches('.practice .choice,.practice .skill,.practice .buy,.mute,.typed button'))return;wake();play(b.matches('.main,.row')?'go':'tap')},true);
  return{play,SOUNDS,kit,desk,isOn:()=>on,toggle(){on=!on;Store.set('sound',on);if(on){wake();setTimeout(()=>play('go'),60)}else if(ctx)ctx.suspend().catch(()=>{});return on}};
})();
