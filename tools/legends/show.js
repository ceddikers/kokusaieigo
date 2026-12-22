'use strict';
// node tools/legends/show.js OUTDIR KEY[,KEY] [strip|film|both] : the concepts of tools/legends as pictures (strip) and films.
const L=require('./stage.js'),fs=require('fs'),path=require('path'),[,,OUT,keys='fox',what='strip']=process.argv;fs.mkdirSync(OUT,{recursive:true});
const base={style:'ponytail',hair:'black',skin:0,eyes:'brown',shape:'round',outfit:'adventurer',tint:'base',hat:'none',face:'none',weapon:'sword',back:'none',pet:'none'},VIEW=[30,26,86,70]; // VIEW: the same room the character's own picture has in the game
(async()=>{for(const k of keys.split(',')){const I=require('./'+k+'.js'),look={...base,...I.look};
  if(what!=='film'){
    const idle=[0,.2,.4,.6,.8].map(q=>L.paint(L.frame(I,look,{t:q*I.LOOP}),4,{plain:true,crop:VIEW})),mv=[['attack',.2],['attack',.35],['hurt',.2],['victory',.3],['victory',.9]].map(([m,t])=>L.paint(L.frame(I,look,{t:1+t,move:m,mt:t}),4,{plain:true,crop:VIEW}));
    const sp=(process.argv[5]||'').split(',').filter(Boolean).concat(Array.from({length:10},(_,i)=>I.secs*(i+.5)/10)).slice(0,10).map(T=>L.paint(L.frame(I,look,{t:+T,u:T/I.secs,...(I.move?I.move(+T):{})}),2));
    const a=L.col([L.row(idle),L.row(mv),L.row(sp.slice(0,5)),L.row(sp.slice(5,10))]);await L.png(path.join(OUT,k+'.png'),a.w,a.h,a.buf)}
  if(what!=='strip'&&I.how){ // soft things: a longer film with a run, a jump and a blow, in 30 pictures a second, made in parts (part a of n: a/n)
    const fps=30,D=[['idle',3],['run',.9],['idle',2.2],['back',.7],['idle',1.6],['victory',1.4],['idle',1.2],['attack',.85],['idle',1.5]],E=[];let at=0;for(const[m,d]of D){E.push([m,at,at+d]);at+=d}const T1=at,ALL=T1+I.secs+1.5,script=t=>{const[m,a,b]=E.find(e=>t<e[2])||['idle',T1,1e9],q=(t-a)/(b-a),x=t<3?-22:m==='run'?-22+44*q:t<E[3][1]?22:m==='back'?22-22*q:0;return m==='run'?{run:q*b*0+(t-a)*5.4,shift:x}:m==='back'?{move:'idle',mt:0,shift:x,hop:Math.sin(q*Math.PI)*13}:{move:m,mt:Math.max(0,t-a),shift:x}};
    const[a,n]=(process.argv[5]||'0/1').split('/').map(Number),F=Math.round(ALL*fps),f0=Math.round(F*a/n),f1=Math.round(F*(a+1)/n),Z=5;await L.film(path.join(OUT,k+(n>1?'-'+a:'')+'.mp4'),L.W*Z,L.H*Z,fps,Array.from({length:f1-f0},(_,i)=>()=>{const t=(f0+i)/fps,T=t-T1;return L.paint(L.frame(I,look,{t,u:T>=0&&T<I.secs?T/I.secs:-1,script}),Z).buf}))}
  else if(what!=='strip'){const fps=20,n=Math.round(I.LOOP*fps),m=Math.round(I.secs*fps),Z=5,all=[...Array.from({length:n},(_,i)=>()=>L.paint(L.frame(I,look,{t:i/fps}),Z).buf),...Array.from({length:m},(_,i)=>()=>L.paint(L.frame(I,look,{t:I.LOOP+i/fps,u:i/m,...(I.move?I.move(i/fps):{})}),Z).buf),...Array.from({length:20},(_,i)=>()=>L.paint(L.frame(I,look,{t:i/fps}),Z).buf)];await L.film(path.join(OUT,k+'.mp4'),L.W*Z,L.H*Z,fps,all)}
  console.log(k,'done')}})();
