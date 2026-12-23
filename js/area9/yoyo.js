'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Water-balloon yo-yo: fished out of a paddling pool with a hook on a twist of paper, and it has been bouncing with joy ever since.
// It loves the going up. It does not love the coming down. It is sure that something terrible happens if it ever touches the ground.
{
  const C={skin:['#0d5570','#17a39c','#5fe3bd','#dcffe6'],air:['#1b7f96','#56cdbe','#a8f7dc','#ffffff'],pink:['#a3265e','#f0488c','#ff8fb8','#ffdcea'],sun:['#b0671a','#f7b42c','#ffe45e','#fffbd0'],white:['#7fa6c4','#d4ecf2','#ffffff','#ffffff'],rub:['#8a5a1c','#e2a838','#ffdc74','#fff6c0'],paper:['#8c94c0','#cfd6ee','#ffffff','#ffffff'],steel:['#4a5484','#95a2cc','#dbe6fa','#ffffff'],water:['#1c6fc4','#4fb2f2','#a4e6ff','#ffffff'],ink:'#1a1038'};
  const W=190,H=114,CX=62,GR=108,Z=Math.round,TAU=Math.PI*2,RAD=Math.PI/180,TOP=-GR+4;
  const EYE={open:['.kkkkk.','kwwwwwk','kkkwwwk','kwkkwwk','kkkkwwk','kkkkwwk','.kkkkk.'],down:['.kkkkk.','kwwwwwk','kwwwwwk','kwkkwwk','kkwkkwk','kkkkkwk','.kkkkk.'],wide:['.kkkkk.','kwwwwwk','kwwwwwk','kwwkwwk','kwwwwwk','kwwwwwk','.kkkkk.'],joy:['.......','..kkk..','.kkkkk.','kk...kk','k.....k','.......','.......'],up:['.kkkkk.','kkkwwwk','kwkkwwk','kkkkwwk','kwwwwwk','kwwwwwk','.kkkkk.'],shut:['.......','.......','k.....k','kk...kk','.kkkkk.','.......','.......'],dizzy:['.kkkkk.','kwwwwwk','kwkkkwk','kwkwkwk','kwkkwwk','kwwwwwk','.kkkkk.'],mad:['kk.....','kkkk...','kwkkkk.','kkkwwkk','kwkwwwk','kkkwwwk','.kkkkk.']},
    MAD2=['.....kk','...kkkk','.kkkkwk','kkkkwwk','kwkwwwk','kkkwwwk','.kkkkk.'],
    SQL=['k......','.kk....','...kk..','.....kk','...kk..','.kk....','k......'],flip=m=>m.map(r=>[...r].reverse().join(''));
  const MOUTH={smile:['k.....k','.kkkkk.'],grin:['kkkkkkkkk','kwwwwwwwk','kmmmmmmmk','.kmtttmk.','..kkkkk..'],o:['.kkk.','kmmmk','kmmmk','.kkk.'],wave:['.kk..kk.','k..kk..k'],yell:['..kkkkk..','.kmmmmmk.','kmmmmmmmk','kmmmmmmmk','kmtttttmk','.kkkkkkk.'],flat:['kkkkk'],teeth:['kkkkkkkk','kwwkwwkw','kkkkkkkk','kwwkwwkw','kkkkkkkk']};
  // the shape of a bag of water that hangs from its knot. t = from the knot (0) to the lowest point (1); sag = how far the water has gone down
  const wide=(t,sag)=>{const q=Math.pow(t,.86+sag*.75);return Math.pow(Math.max(0,Math.sin(Math.PI*Math.min(1,.055+q*.945))),.52-sag*.02)*(t<.1?.55+t*4.5:1)};
  const put=(T,o,a,ox,oy,x,y,sep=1)=>{const r=a*RAD,c=Math.cos(r),d=Math.sin(r),out=[];for(let j=-64;j<=64;j++)for(let i=-50;i<=50;i++){const q=o.g[Z(oy-i*d+j*c)]?.[Z(ox+i*c+j*d)];if(q)out.push([Z(x)+i,Z(y)+j,q])}return T.part(out,sep)};
  function draw(p){
    const{ky=58,L=36,w=18.5,al=[-17,-7],ar=[17,-7],fl=[-7,6],fr=[7,6],sag=0,tilt=0,spin=0,eyes='open',mouth='smile',ax=0,hook=-78,cut=0,tail=null,lvl=0,dent=0,body=1,hx=null,blush=1,thread=0,grip=0,mir=0,pool=0}=p,S=pxSheet(W,H),B=pxSheet(W,H),X=CX,K=[X,GR-ky];
    // the twist of paper, down to the hook; then the rubber, as long as it has to be
    const top=[X+ax,GR+TOP],len=Math.hypot(K[0]-top[0],K[1]-top[1])||1,hk=hx?[X+hx[0],GR+hx[1]]:cut?[X+ax,GR+hook]:(u=>[top[0]+(K[0]-top[0])*u,top[1]+(K[1]-top[1])*u])(Math.min(.8,Math.max(.12,(19+Math.max(0,len-46)*.18)/len)));
    if(!cut||hook>-98){const o=[],n=Z(Math.hypot(hk[0]-top[0],hk[1]-top[1]));for(let i=0;i<=n;i++){const u=i/n,a=top[0]+(hk[0]-top[0])*u,b=top[1]+(hk[1]-top[1])*u,q=(i+100)%5,th=thread&&u>.35&&u<.65;if(th){o.push([a,b,C.paper[1]]);if(i%3===0)o.push([a+(i%2?2:-2),b,C.paper[2]]);continue}for(let j=-1;j<=1;j++)o.push([a+j,b,q===(j+1)?C.paper[0]:C.paper[j<1?2:1]])}S.part(o,1);
      const h=[[0,0],[0,1],[0,2],[0,3],[-1,4],[-2,5],[-3,4],[-3,3],[1,4],[2,5],[3,4],[3,3]];if(!(cut&&!hx&&cut<2))S.part(h.flatMap(([a,b])=>[[hk[0]+a,hk[1]+b,C.steel[a<0?3:2]]]),1)}
    if(!body)return S.done();
    const rub=(a,b,sl)=>{const n=Z(Math.hypot(b[0]-a[0],b[1]-a[1])*1.4)+2,thin=len>70?0:1,o=[];for(let i=0;i<=n;i++){const u=i/n,s=Math.sin(u*Math.PI),q=Math.sin(u*TAU*2)*sl*s;for(const e of[-1,1]){const g=e*(1.2+thin*.8)*Math.min(1,s*2.4);for(let j=0;j<=thin;j++)o.push([a[0]+(b[0]-a[0])*u+q+g+j*.8,a[1]+(b[1]-a[1])*u,C.rub[e<0?3-j:1]])}}S.part(o,1)};
    if(!tail)rub([hk[0],hk[1]+3],K,Math.max(0,30-(K[1]-hk[1]))*.22);
    else{const o=[];let a=K[0],b=K[1];for(let i=0;i<26;i++){const g=(tail[0]+Math.sin(i*.35+tail[1])*28*(i/26))*RAD;a+=Math.cos(g);b+=Math.sin(g);o.push([a,b,C.rub[3]],[a,b+1,C.rub[2]],[a,b+2,C.rub[1]])}o.push([a+1,b-1,C.rub[3]],[a+2,b-1,C.rub[2]],[a+3,b,C.rub[2]],[a+3,b+2,C.rub[1]],[a+1,b+3,C.rub[1]]);S.part(o,1)}
    // small rubber legs, and boots that have never been used
    const o=[],kx=X,kyy=40,wl=.27+lvl*.01,LEG=(s,f)=>{const e=[kx+f[0],kyy+L+f[1]-1];B.limb([kx+s*6,kyy+L*.86],e,4.6,4,C.skin,1);B.blob([[e[0]-1.4,e[1]+1,4.2,2.8,C.pink],[e[0]+.6,e[1]-.6,2.8,2.8,C.pink]],1).part([[e[0]-2,e[1]-2,C.white[3]],[e[0]-1,e[1]-2,C.white[3]],[e[0],e[1]-2,C.white[3]],[e[0]+1,e[1]-2,C.white[1]],[e[0]+2,e[1]-2,C.white[1]]],0)};
    // two short arms. They say what the face has no room for
    const ARM=()=>{for(const[s,h]of[[1,ar],[-1,al]]){const a=[kx+s*w*wide(.36,sag)*(grip?.72:.86),kyy+L*.36],e=[kx+h[0],kyy+h[1]],m=[(a[0]+e[0])/2+s*(grip?4:2),(a[1]+e[1])/2+1];B.limb(a,m,5.6,5,C.skin,1).limb(m,e,5,4.4,C.skin,0).blob([[e[0],e[1],3.7,3.5,C.white]],1)}};if(!grip)ARM();
    LEG(1,fr);LEG(-1,fl);
    for(let j=0;j<=L;j++){const t=j/L,h=w*wide(t,sag);for(let i=-Math.ceil(h);i<=h;i++){const u=i/(h+.01),dn=dent?dent*Math.exp(-(((t-.55)/.2)**2))*6:0;if(Math.abs(u)>1||i<-h+dn)continue;
        const lon=Math.asin(u)+spin,ny=(t-.52)*1.9,nz=Math.sqrt(Math.max(0,1-u*u)),l=-u*.55-ny*.62+nz*.42,surf=wl+u*Math.tan(Math.max(-1,Math.min(1,tilt*RAD)))*.35+Math.sin(u*5+lvl)*.012;
        let k=l>.78?3:l>.24?2:l>-.2?1:0,c=(t<surf?C.air:C.skin)[k];if(Math.abs(t-surf)<.5/L*1.2)c=C.air[3];
        // what the stall painted on it
        const cr=.12+.075*Math.abs(Math.sin(lon*2.5));if(t<cr)c=C.pink[k];else if(t<cr+1.3/L)c=C.white[Math.min(3,k+1)];
        const wv=t-.80-.03*Math.sin(lon*5);if(Math.abs(wv)<1.7/L)c=C.white[Math.min(3,k+(k?1:0))];else if(wv>1.7/L&&wv<4.4/L)c=C.pink[k];else if(wv>=4.4/L)c=C.sun[k];
        const lz=((lon+.3+Math.PI)%TAU+TAU)%TAU-Math.PI,f=((lon/TAU*8)%1+1)%1;if(Math.abs(lz)>1.15&&(Math.abs(t-.48)<1.6/L&&Math.abs(f-.5)<.17||Math.abs(t-.63)<1.6/L&&(f<.17||f>.83)))c=C.sun[Math.min(3,k+1)];
        o.push([kx+i,kyy+j,c])}}
    B.part(o,0);
    // light on wet rubber
    for(const[a,b]of[[-.62,.26],[-.66,.3],[-.68,.34],[-.55,.22],[-.7,.4]])B.part([[kx+a*w,kyy+b*L,'#ffffff'],[kx+a*w+1,kyy+b*L,'#ffffff']]);
    B.part([[kx+.62*w,kyy+.68*L,C.air[2]],[kx+.56*w,kyy+.73*L,C.air[2]],[kx+.66*w,kyy+.62*L,C.air[2]]]);
    if(grip)ARM();
    // the knot: a tight neck, and a frill
    B.blob([[kx,kyy-.5,3.2,2.4,C.pink]],1);B.part([[kx-3,kyy-3,C.pink[3]],[kx-2,kyy-3,C.pink[2]],[kx-1,kyy-2,C.pink[2]],[kx+1,kyy-2,C.pink[2]],[kx+2,kyy-3,C.pink[1]],[kx+3,kyy-3,C.pink[1]],[kx,kyy-3,C.pink[1]]],1);
    put(S,B,tilt,kx,kyy,K[0],K[1]);
    // the face is painted on too: it goes round when the balloon does
    const cs=Math.cos(tilt*RAD),sn=Math.sin(tilt*RAD),on=(m,lon,t,keys)=>{const c=(m[0].length-1)/2,q=[],h=w*wide(Math.max(.05,Math.min(.97,t)),sag),wr=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI,z0=wr(lon-spin),a0=Math.sin(z0)*h,b0=t*L,px=Z(K[0]+a0*cs-b0*sn),py=Z(K[1]+a0*sn+b0*cs);m.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='.')return;const z=wr(lon-spin+(i-c)/h);if(Math.abs(z)>1.36)return;const e=spin?Z(Math.sin(z)*h-a0):Z((i-c)*1);q.push([px+e,py+j-Z((m.length-1)/2),keys[ch]])}));S.part(q,0)};
    const kk={k:C.ink,w:'#ffffff',m:'#8c1c4c',t:'#ff8fa8',p:'#ff7fa6'};
    if(eyes==='hurt'){on(SQL,-.72,.46,kk);on(flip(SQL),.12,.46,kk)}else{on(EYE[eyes],-.72,.46,kk);on(eyes==='mad'?MAD2:EYE[eyes],.12,.46,kk)}
    if(blush){on(['ppp','ppp'],-1.12,.6,kk);on(['ppp','ppp'],.5,.6,kk)}
    on(MOUTH[mouth],-.32,mouth==='grin'||mouth==='yell'?.655:.64,kk);
    if(pool)for(let y=GR+1;y<H;y++)S.g[y].fill(null);const D=S.done();if(pool&&D[GR+1])for(let y=GR+1;y<H;y++)D[y].fill(null);
    return mir?D.map(r=>r.map((_,a)=>r[2*CX-a]||null)):D}
  const B0={ky:58,L:36,w:19,al:[-17,-4],ar:[17,-4],fl:[-7,6],fr:[7,6],sag:.35,tilt:0,spin:0,eyes:'joy',mouth:'grin',ax:0,hook:-78,cut:0,tail:null,lvl:0,dent:0,body:1,hx:null,blush:1,thread:0,grip:0,mir:0,pool:0,dx:0,y:20};
  const mix=(a,b,u)=>typeof b==='number'&&typeof a==='number'?a+(b-a)*u:Array.isArray(b)&&Array.isArray(a)?b.map((v,i)=>mix(a[i],v,u)):b,SNAP='eyes mouth cut body blush thread grip mir pool spin'.split(' ');
  const track=keys=>{const out=[];let last=B0;for(const[q,n,e=1,how='out']of keys){const from=last,f=typeof q==='function';for(let k=0;k<n;k++){const to={...B0,...(f?q(k,(k+1)/n):q)},v=Math.min(1,(k+1)/e),u=v>=1?1:how==='in'?v*v:how==='back'?1+2.7*(v-1)**3+1.7*(v-1)**2:1-(1-v)**3,o={};for(const j in to)o[j]=u>=1||SNAP.includes(j)?to[j]:mix(from[j],to[j],u);o.dx=Z(o.dx);last=o;out.push([o,1])}}return out};
  // one bounce, as an angle: 0 is the top, PI the bottom. Going up is wonderful. Going down is not
  const UP={al:[-25,-3],ar:[25,-5],fl:[-11,4],fr:[12,5]},TUCK={fl:[-12,-6],fr:[10,-6]},HOLD={al:[-3,-8],ar:[3,-13],grip:1};
  const bounce=(a,A=13,c=58)=>{const q=Math.cos(a),s=((a%TAU)+TAU)%TAU,m=(u,v)=>[u[0]+(v[0]-u[0])*(q+1)/2,u[1]+(v[1]-u[1])*(q+1)/2],n=A/13;
    return{ky:c+A*q,L:37-4*q*n,w:18.7+1.5*q*n,sag:Math.max(0,.4-.4*q*n),fl:m(TUCK.fl,UP.fl),fr:m(TUCK.fr,UP.fr),...(v=>({grip:v>.5?1:0,al:mix([-20-5*q,-6],HOLD.al,v),ar:mix([20+5*q,-7],HOLD.ar,v)}))(Z(4*Math.max(0,Math.min(1,.5+(1.35-Math.abs(s-2.7))*1.1)))/4),eyes:s>1&&s<2.5?'shut':s>=2.5&&s<4.2?'down':'joy',mouth:s>1&&s<4?'wave':'grin',lvl:a*2,y:22+A*q}};
  const H1=Math.PI/2,HIT={dx:9,ax:-16,tilt:-26,ky:60,L:32,w:20,dent:1,eyes:'hurt',mouth:'yell',al:[-24,4],ar:[22,-9],fl:[-12,2],fr:[13,3],y:20};
  const LAND=20,KICK={fl:[-4,9],fr:[6,11],al:[-20,-9],ar:[20,-9]};
  const M=MONSTERS.yoyo={draw,w:W,h:H,x:CX,g:GR,land:LAND,gone:70,moves:{
    // a hook on a paper string comes down out of the dark, into a pool that is suddenly there. It has a bite
    arrive:track([[(k,u)=>({body:0,y:0,hx:[Math.sin(k*.7)*5,-94+94*u],size:.3}),9],[k=>({body:0,y:0,hx:[k%4<2?-3:3,2],size:.4}),6],[k=>({body:0,y:0,hx:[1,k%4<2?4:-3],size:.4}),7],[{body:0,y:0,hx:[0,5],size:.4},2],
      [(k,u)=>({pool:1,ky:-22+100*u**.8,L:45,w:14.5,sag:.9,...HOLD,eyes:'shut',mouth:'yell',fl:[-3,10],fr:[3,12],y:10}),4],[{ky:80,L:30,w:21,sag:0,...UP,al:[-26,-9],ar:[26,-11],eyes:'wide',mouth:'o',y:32},3,1],[(k,u)=>bounce(u*(TAU*2+H1),20-10*u,58),27]]),
    // down, up. Down, up. Then the rubber has had enough of being twisted, and round it goes
    idle:track([[(k,u)=>bounce(H1+u*TAU,10),28],[(k,u)=>({...bounce(H1+u*Math.PI,4),grip:0,al:[-22,2],ar:[22,2],fl:[-9,4],fr:[9,4],spin:TAU*2*u*u*(3-2*u),eyes:u<.3?'wide':'dizzy',mouth:'o',lvl:k*2}),18,3],[(k,u)=>({ky:55,al:[-20,8+Math.sin(k)*3],ar:[21,8-Math.sin(k)*3],fl:[-9,4],fr:[9,3],tilt:Math.sin(k*.75)*9*(1-u),eyes:'dizzy',mouth:'wave',lvl:k*2}),9,5],[{ky:50,L:39,w:17.6,sag:.6,al:[-15,1],ar:[16,-1],fl:[-10,-2],fr:[9,-2],eyes:'dizzy',mouth:'wave',y:14},4,4,'in'],[(k,u)=>bounce(Math.PI+u*(H1*3),10),20,4]]),
    // lower. Lower. Almost. And then all that rubber lets go
    attack:track([[{ky:49,L:40,w:17.6,sag:.7,...TUCK,...HOLD,eyes:'mad',mouth:'flat'},2,2],[{ky:62,L:33,w:20,sag:0,...UP,eyes:'mad',mouth:'teeth'},2,2],[{ky:45,L:42,w:17,sag:.9,fl:[-13,-9],fr:[11,-9],...HOLD,eyes:'mad',mouth:'flat'},3,2],[{dx:9,ax:-30,ky:52,L:42,w:16.6,sag:.9,tilt:-28,...TUCK,...HOLD,eyes:'mad',mouth:'teeth',y:14},3,2],[k=>({dx:12+(k%2),ax:-34-(k%2),ky:52,L:43,w:16.4,sag:1,tilt:-31,...TUCK,...HOLD,eyes:'mad',mouth:'teeth',y:14}),7,1],
      [{dx:12,ax:-14,ky:48,L:40,w:17,tilt:12,...KICK,eyes:'mad',mouth:'yell',y:8},1],[{dx:-18,ax:26,ky:42,L:42,w:16.4,tilt:52,...KICK,eyes:'mad',mouth:'yell',y:12},1],[{dx:-46,ax:66,ky:42,L:44,w:16,tilt:76,...KICK,eyes:'mad',mouth:'yell',y:16},1],[{dx:-52,ax:74,ky:41,L:29,w:23,tilt:74,sag:0,fl:[-9,2],fr:[9,3],al:[-26,0],ar:[24,-4],eyes:'joy',mouth:'yell',y:16},4,1],
      [{dx:-22,ax:30,ky:66,L:33,tilt:34,...UP,y:30},2,2],[{dx:14,ax:-20,ky:68,L:33,tilt:-26,...UP,y:30},3,2],[{dx:-6,ax:8,ky:50,L:40,tilt:10,...TUCK,...HOLD,eyes:'shut',mouth:'wave'},3,3],[(k,u)=>bounce(Math.PI+u*H1*3,10),13,2]]),
    hurt:[[{...B0,...HIT},2],[{...B0,...HIT,dx:17,ax:-28,ky:64,tilt:-44,dent:.3,L:39,w:17.5,mouth:'wave'},4],[{...B0,dx:4,ax:-7,ky:56,tilt:-8,eyes:'wide',mouth:'o',al:[-21,3],ar:[21,-2]},3],[{...B0,...bounce(H1,10)},2]],
    // paper gets wet, and wet paper breaks. The worst has happened. It lands on its feet. ...It has feet
    escape:track([[HIT,3,1],[{...HIT,dx:17,ax:-28,ky:64,tilt:-44,dent:.3,L:39,w:17.5,mouth:'wave'},4,2],[{dx:7,ky:57,eyes:'up',mouth:'flat',thread:1,al:[-19,6],ar:[19,6]},4,3],[k=>({dx:7,ky:54+(k%4<2?0:-1),eyes:'up',mouth:'wave',thread:1,al:[-19,5],ar:[19,5]}),7,1],[k=>({dx:7,ky:52,cut:1,hook:-84,tail:[-100,k],eyes:'wide',mouth:'o',al:[-22,k%2?-6:6],ar:[22,k%2?6:-6]}),4,1],
      [{dx:7,ky:46,L:40,w:17.5,cut:1,hook:-92,tail:[-92,2],eyes:'shut',mouth:'yell',al:[-22,-9],ar:[22,-9],y:4},2,2,'in'],[{dx:7,ky:33,L:25,w:23.5,sag:0,cut:1,hook:-100,tail:[-60,3],eyes:'shut',mouth:'wave',al:[-25,9],ar:[25,9],fl:[-11,3],fr:[11,3],y:0},2,1],[{dx:7,ky:58,L:39,w:17.5,cut:1,hook:-104,tail:[-20,4],eyes:'shut',mouth:'wave',y:12},4,3],[{dx:7,ky:38,L:30,w:21,cut:1,hook:-110,tail:[-80,5],eyes:'shut',mouth:'flat',al:[-23,8],ar:[23,8],fl:[-9,3],fr:[9,3],y:0},2,2,'in'],
      [k=>({dx:7,ky:44,cut:1,hook:-110,tail:[-10+k*3,k*.5],eyes:'shut',mouth:k%2?'wave':'flat',al:[-21,13],ar:[21,13],y:0,lvl:k*3}),6,2],[{dx:7,ky:44,cut:1,hook:-110,tail:[20,2],eyes:'down',mouth:'o',al:[-20,15],ar:[20,15],y:0},5],[k=>({dx:7,ky:44,cut:1,hook:-110,tail:[20,2],eyes:'down',mouth:'smile',al:[-20,15],ar:[20,15],fl:k%4<2?[-10,2]:[-7,6],y:0}),6],[{dx:7,ky:64,L:33,w:20,cut:1,hook:-110,tail:[60,3],...UP,al:[-26,-8],ar:[26,-10],y:18},4,3],[{dx:7,ky:37,L:29,w:21.5,cut:1,hook:-110,tail:[-60,3],al:[-24,4],ar:[24,4],fl:[-8,4],fr:[8,4],y:0},2,2,'in'],
      [(k,u)=>({mir:1,dx:9+122*u**1.3,ky:46+(k%6<3?7:0),L:k%6<3?35:32,w:k%6<3?18.5:20,cut:1,hook:-110,tail:[-8+(k%6<3?16:-6),k*.7],tilt:9,al:k%6<3?[-25,-5]:[-20,8],ar:k%6<3?[22,8]:[25,-5],fl:k%6<3?[-16,3]:[2,6],fr:k%6<3?[12,-2]:[6,4],y:4}),16,1]]),
  },fx(p,mv,k,T){const{x,G,H:hx,puff,star,bits,ring,glint,FX_C,fxRand}=T,Q=C.water;
      const drop=(X,Y)=>{p(X,Y-1,Q[3]);p(X,Y,Q[2]);p(X-1,Y,Q[1]);p(X,Y+1,Q[1])};
      // the pool from the stall: a blue tub with a white rim, seen from the side a little
      const pool=(X,w,t)=>{if(w<3)return;for(let j=-4;j<=5;j++)for(let i=-w-2;i<=w+2;i++){const d=(i/w)**2+(j/3.6)**2,e=(i/(w+2.4))**2+(j/5.2)**2;if(d<1)p(X+i,G+1+j,j<-2?'#1c4f9c':(i*2+j*5+t*2+200)%19<3?Q[3]:(i+j*3-t+200)%13<3?Q[2]:Q[1]);else if(e<1)p(X+i,G+1+j,j>1?((i+100)%8<4?'#e8506a':'#ffffff'):'#ffffff')}};
      if(mv==='arrive'){const w=k<6?k*4.4:k<34?26:26-(k-33)*4;if(w>0){pool(x,Z(w),k>>1);}for(const t of[9,13,16,20])ring(p,k-t,x,G+1,3,20,Q,.17,7);
        if(k>=9&&k<24){const Y=k%4<2?-1:0;for(let q=0;q<5;q++)p(x+(k%4<2?-3:3)*(k<15?1:.2),G-2-q+Y,C.paper[2])}bits(p,k-24,x,G-4,40,Q,{sp:4.2,up:3.6,seed:5,life:16});star(p,k-24,x,G-6,13,FX_C.ice);if(k>=25&&k<42)for(let i=0;i<7;i++){const s=(k-25+i*2)%9;drop(x-9+i*3,G-34+s*s*.5+i)}}
      if(mv==='idle'){const t=k%75;for(const s of[8,56]){const q=t-s;if(q>=0&&q<7)for(let i=0;i<3;i++)drop(x-7+i*6,G-6+q*.9-i%2)}if(t>=30&&t<45)for(let i=0;i<12;i++){const a=i*.52+t*1.2,r=21+(t%5)*2;p(x+Math.cos(a)*r,G-38+Math.sin(a)*r*.3,i%2?'#ffffff':Q[2])}
        if(t>=45&&t<57)for(let i=0;i<3;i++){const a=t*.5+i*2.1;star(p,1,x+Math.cos(a)*16,G-62+Math.sin(a)*4,2.4,FX_C.gold)}}
      if(mv==='attack'){puff(p,k-1,x,G,4);puff(p,k-6,x-10,G,6);puff(p,k-6,x+10,G,6,FX_C.snow,3);if(k>9&&k<17)for(let i=0;i<5;i++)p(x+48+((k+i)%3),G-60+i*9,'#ffffff');
        if(k>=17&&k<22)for(let i=0;i<6;i++){const a=(-.2-.16*(k-17))+i*.05;for(let q=0;q<15;q++)p(x+30-(k-17)*18+q+i*3,G-12-i*6+Math.sin(q*.2)*2,q<6?'#ffffff':Q[2])}
        star(p,k-LAND,hx+52,G-28,16,Q);bits(p,k-LAND,hx+52,G-28,40,Q,{sp:4.4,up:2.4,seed:6,life:14});ring(p,k-LAND,hx+50,G-28,5,24,Q,.95,6);ring(p,k-LAND-1,hx+44,G+1,8,38,Q,.22,9);
        const s=k-LAND-2;if(s>=0&&s<16)for(let i=0;i<8;i++){const u=s-i*.5;if(u>0&&u<11)drop(hx+30+i*5,G-46+u*u*.42-(i%3)*4)}}
      if(mv==='hurt'||mv==='stun'){star(p,k,x-8,G-34,10,Q);bits(p,k,x-8,G-34,24,Q,{sp:3.6,seed:2})}
      if(mv==='escape'){star(p,k,x-8,G-34,10,Q);bits(p,k,x-8,G-34,24,Q,{sp:3.6,seed:2});bits(p,k-8,x+7,G-84,6,C.paper,{sp:1,up:.2,seed:4,life:9});bits(p,k-18,x+7,G-82,14,C.paper,{sp:2.2,up:.6,seed:8});
        puff(p,k-24,x-6,G,9);puff(p,k-24,x+20,G,9,FX_C.snow,4);ring(p,k-24,x+7,G+1,10,36,FX_C.snow,.25,8);bits(p,k-24,x+7,G-6,12,Q,{sp:2.8,up:2,seed:9});puff(p,k-30,x,G,6);puff(p,k-30,x+14,G,6,FX_C.snow,2);for(const t of[43,47])puff(p,k-t,x-2,G,3,FX_C.snow,t);puff(p,k-53,x+7,G,8);
        if(k>=48&&k<54)for(const[a,b]of[[-24,-60],[-18,-68],[34,-62],[28,-70]])glint(p,k-48,x+a,G+b,2);for(let i=0;i<4;i++)puff(p,k-57-i*3,x+18+i*i*9+i*10,G,5,FX_C.snow,i)}
    }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
if(typeof module!=='undefined')module.exports={};
