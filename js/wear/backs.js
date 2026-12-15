'use strict';
// shop pieces: backs (js/unlocks.js prices them)
// Each piece plots itself behind the body from the pose, like the backs in js/wardrobe.js; loose parts lag with pose.cape.
{
  const rad=Math.PI/180,round=Math.round,put=WARDROBE.put;
  const scan=(x0,y0,x1,y1,f)=>{const o=[];for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return o};
  const inside=(p,x,y)=>{let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)n=!n}return n};
  const poly=(p,f)=>scan(Math.min(...p.map(q=>q[0]))-1,Math.min(...p.map(q=>q[1]))-1,Math.max(...p.map(q=>q[0]))+1,Math.max(...p.map(q=>q[1]))+1,(x,y)=>inside(p,x+.01,y+.01)?f(x,y):null);
  const turn=(p,o,a)=>{const c=Math.cos(a*rad),s=Math.sin(a*rad);return p.map(([x,y])=>[o[0]+x*c-y*s,o[1]+x*s+y*c])};
  const lag=P=>Math.max(-4,Math.min(7,P.cape));
  // later pixels win, so several shapes become one part
  const layer=l=>{const m=new Map();for(const q of l.flat())m.set(q[0]+','+q[1],q);return[...m.values()]};
  // a shape along an axis from o at angle a: f(u along, v across) gives a colour or nothing
  const along=(o,a,len,w,f)=>scan(o[0]-len-w-1,o[1]-len-w-1,o[0]+len+w+1,o[1]+len+w+1,(x,y)=>{const dx=x-o[0],dy=y-o[1],c=Math.cos(a*rad),s=Math.sin(a*rad);return f(dx*c+dy*s,-dx*s+dy*c)});
  // a number that changes from picture to picture of a move, for flicker
  const tick=K=>round(K.P.cape*3+K.by*2+K.bx+K.P.near[0]+K.P.far[1]*2+K.P.hand[1]+(K.P.face==='blink'?1:0));

  Object.assign(WARDROBE.backs,{
    // two silver tanks with red caps; the flames trail back and roar when jumping
    jetpack(K){const{bx,by}=K,l=lag(K.P),c={1:'#5a6784',2:'#8fa0bd',3:'#c6d3e6',4:'#ffffff',a:'#5c1420',b:'#a3222f',c:'#e03a3f',d:'#ff8a7a',k:'#2b2233',y:'#7df0ff'};
      K.part(put(['...cdc..ccb.','..cddcbbccba','..2443223321','..2y43223321','..2433223321','..cdddbbccca','..2433223321','.b2433223321','bc2433223321','bc2333212211','.b.bbb..aaa.','...k3k..k2k.','..k343kk232k'],c,-1+bx,18+by),1);
      const big=Math.max(0,K.P.cape)*.7+Math.max(0,-by)*.9,t=tick(K),fire=['#ffffff','#fff3a0','#ffc93a','#ff8a1f','#e8402a'];
      K.part(layer([[3,0],[8,1]].map(([x,i])=>{const L=Math.min(10,2.6+big+((t+i)&1?1.3:0)),ph=(t+i*2)%3;
        return along([x+bx,31+by-.5],90+l*9,L,3,(u,v)=>{if(u<0||u>L)return null;const q=u/L,w=1.9*Math.pow(1-q,.75)+.2,d=v-Math.sin(q*3+ph)*.5*q;if(Math.abs(d)>w)return null;
          const k=q*1.15+Math.abs(d)/w*.45;return fire[k<.2?0:k<.42?1:k<.66?2:k<.9?3:4]})})),1)},

    // a red electric guitar slung across the back, its neck up past the shoulder
    guitar(K){const{bx,by}=K,l=lag(K.P),a=-117+l*1.5,o=[8.5+bx,31.5+by],r=['#6a0f1f','#b51f2e','#e8383f','#ff8c7e'],w=['#9aa3bd','#e3e8f2','#ffffff'],nk=['#8a5a26','#d9a45a','#f5d08a'],k='#2b2233',ch='#c6d3e6';
      // the body: two bouts and two horns, a white guard, two black pickups and a silver bridge
      const half=u=>Math.max(u>=-.2&&u<=5.8?4.7*Math.sqrt(Math.max(0,1-((u-2.8)/3)**2)):0,u>=4.6&&u<=9.3?3.9*Math.sqrt(Math.max(0,1-((u-7)/2.3)**2)):0);
      const body=along(o,a,12,6,(u,v)=>{const h=half(u),horn=u>=7.5&&(v<0?u<10.6&&v>-3.9+(u-7.5)*.25&&v<-1.9+(u-7.5)*.1:u<9.6&&v<3.6-(u-7.5)*.35&&v>2);if(Math.abs(v)>h&&!horn)return null;
        const e=horn?1:h-Math.abs(v);if(e<1)return v<0?r[u>2.5?3:2]:r[0];
        if(u>1.3&&u<1.9&&v>-2&&v<1.2)return ch;
        if((u>2.7&&u<3.6||u>4.9&&u<5.8)&&v>-2.3&&v<.9)return k;
        if(v>-2.9&&v<1.4&&u>1&&u<6.8)return w[v>.7?1:2];
        return r[v>1.6?1:2]});
      // a maple neck with frets, and a red headstock with silver pegs
      const neck=along(o,a,24,3,(u,v)=>{if(u>=8.6&&u<20.5&&Math.abs(v)<1.05)return(round(u)%3===0&&v>0)?nk[0]:nk[v<0?2:1];
        if(u>=20.5&&u<24){const h=u<22.8?1.6:1.6-(u-22.8)*.9;if(Math.abs(v)>h)return null;return(u>21&&u<23.4&&round(u)%2===0&&Math.abs(v)>.9)?ch:r[v<0?2:1]}return null});
      K.part(body,1);K.part(neck,1);
      // the strap over the shoulder
      K.part(K.limb([7+bx,19+by],[12+bx,21+by],1.6,['#14151f','#232532','#373a4c','#373a4c']))},

    // big green dragon wings: scaly arm, ribs, teal membrane panels and ivory claws
    dragon(K){const s=-lag(K.P)*3,o=[10+K.bx,21+K.by],m=['#0c3d40','#17705f','#25a07e','#62d4a4'],g=['#173d24','#2f7a3a','#56ae4a','#a6e070'],cl=['#c9b27a','#fff6d8'];
      const T=p=>turn([p],o,s)[0],w=T([-6.5,-13]),F=[[-12.5,-16.5],[-13.5,-8],[-12.5,0],[-8,6.5]].map(T),e=T([-1,6]);
      // the membrane: scalloped between the finger tips, each panel lit just under its rib
      const ring=[o,w];F.forEach((f,i)=>{ring.push(f);const n=F[i+1]||e;ring.push([(f[0]+n[0])/2*.8+w[0]*.2,(f[1]+n[1])/2*.8+w[1]*.2])});ring.push(e);
      const ang=(x,y)=>Math.atan2(y-w[1],w[0]-x),A=F.map(f=>ang(f[0],f[1]));
      K.part(poly(ring,(x,y)=>{const t=ang(x,y);let i=0;while(i<3&&t>A[i+1])i++;const k=i===3?(t-A[3])/.6:(t-A[i])/(A[i+1]-A[i]);
        const r=Math.hypot(x-w[0],y-w[1]);return m[i%2?(r<5?2:1):(k<.3&&r<7?3:2)]}),1);
      // ribs, claws, and the scaly arm with its thumb claw
      for(const f of F){K.part(K.limb(w,f,1.1,[g[1],g[1],g[1],g[1]]));K.part(K.limb(f,f,1.7,[cl[0],cl[1],cl[1],cl[0]]))}
      const arm=K.limb(o,w,2.6,g).map(([x,y,c])=>[x,y,c===g[2]&&(x+2*y)%3===0?g[3]:c]);K.part(arm,1);
      const th=T([-3.5,-18]);K.part([...K.limb(w,th,1.8,[g[2],g[2],g[1],g[1]]),[round(th[0]),round(th[1]),cl[1]]],1)},

    // a little snowman riding on the back, waving
    snowpal(K){const{bx,by}=K,l=lag(K.P),hop=-Math.max(0,round(l/3)),t=tick(K),sn=['#6f86b8','#b4c6e8','#e6efff','#ffffff'],sc=['#7c1424','#c0242f','#ee4048','#ff8a7a'];
      const ball=(cx,cy,r)=>scan(cx-r-1,cy-r-1,cx+r+1,cy+r+1,(x,y)=>{const dx=x-cx,dy=y-cy;if(dx*dx+dy*dy>r*r)return null;const q=(dx+dy*1.1)/r;return sn[q<-.8?3:q<.25?2:q<.95?1:0]});
      const b=[5+bx,23+by+hop],h=[3+bx-l*.2,14.5+by+hop];
      // the waving twig arm
      const wave=-130+(t%3)*14-l*4,el=[b[0]-4,b[1]-2],hd=[el[0]+Math.cos(wave*rad)*5,el[1]+Math.sin(wave*rad)*5],tw=['#4d2a20','#774430','#774430','#a56a48'];
      K.part([...K.limb([b[0]-2,b[1]-1],el,1.2,tw),...K.limb(el,hd,1.2,tw),...K.limb(hd,[hd[0]-1.5,hd[1]-1],1,tw),...K.limb([(el[0]+hd[0])/2,(el[1]+hd[1])/2],[(el[0]+hd[0])/2+1.5,(el[1]+hd[1])/2-1.4],1,tw)],1);
      K.part(ball(b[0],b[1],5.4),1);
      K.part([[round(b[0])-1,round(b[1])-1,'#2b2233'],[round(b[0])-1,round(b[1])+2,'#2b2233']]);
      K.part(ball(h[0],h[1],3.9),1);
      const X=round(h[0]),Y=round(h[1]);
      // coal eyes, a carrot nose and rosy cheeks
      K.part([[X-1,Y-1,'#2b2233'],[X+2,Y-1,'#2b2233'],[X+1,Y+1,'#ff9a2e'],[X+2,Y+1,'#f07a1a'],[X+3,Y+1,'#e05a10'],[X+2,Y+2,'#ffc6da'],[X-2,Y+1,'#ffc6da']]);
      // a tiny red scarf with a tail that flaps back
      const sy=Y+4;K.part([...put(['bccccb','abbbba'],{a:sc[0],b:sc[1],c:sc[2]},X-3,sy),...K.limb([X-3,sy+1],[X-4-l*.3,sy+3-Math.max(0,l)*.25],1.6,sc)],1);
      // a little beanie with a pom
      K.part(put(['..w..','.bcc.','abccb','wwwww'],{a:sc[0],b:sc[1],c:sc[2],w:'#ffffff'},X-2,Y-6),1)},

    // a phoenix: feathers burning from red to gold, glowing tips and a long flame tail
    phoenix(K){const l=lag(K.P),s=l*3,o=[10+K.bx,21+K.by],t=tick(K);
      // one fiery feather: crimson at the root, orange, then gold, with a glowing tip; its lower edge is darker so feathers read apart
      const flame=(o,a,len,w,c,glow)=>along(o,a,len,w,(u,v)=>{if(u<0||u>len)return null;const q=u/len,h=w/2*(q<.62?.5+q*.8:Math.sqrt(Math.max(0,1-((q-.62)/.38)**2))),d=v+q*q*1.4;
        if(Math.abs(d)>h)return null;const k=q<.5?1:q<.72?2:q<.88?3:4;if(k===4)return d<-h+1?c[3]:glow;if(d<-h+1&&q>.2)return c[0];return c[d>h-1.2&&k<4?k+1:k]});
      const deep=['#6e0f22','#c4202e','#ee4a2a','#ff8f1f','#ffd04a'],gold=['#7a1420','#e0442a','#ff7a1f','#ffb22e','#ffe066'];
      const glow=i=>(t+i)%3?'#ffffff':'#fff3a0';
      K.part(layer([
        ...[[150,8,0],[171,11.5,1],[-169,13.5,2],[-149,15.5,3],[-129,18.5,4],[-112,19.5,5],[-98,17,6]].map(([a,n,i])=>flame(o,a-s*(n/15),n,5.4,deep,glow(i))),
        ...[[165,7,6],[-172,9,7],[-146,10.5,8],[-122,10,9]].map(([a,n,i])=>flame(o,a-s*.6,n,4.6,gold,(t+i)%3?"#fff3a0":"#ffe066"))]),1);
      // the tail streams down from the waist
      const tail=[[1,-.6],[-1,.6]].map(([k,bend],i)=>{const b=[11+K.bx,29+K.by],a=142+i*14+l*5;
        return along(b,a,11-i*2,3,(u,v)=>{const L=11-i*2;if(u<0||u>L)return null;const q=u/L,d=v-bend*q*q*2,h=1.3*(1-q*.4)+(q>.75?.6:0);if(Math.abs(d)>h)return null;return q>.86?glow(i+3):deep[Math.min(4,1+Math.floor(q*3.6))]})});
      K.part(layer(tail),1);
      // a gold crest where the wings meet the back
      K.part(put(['.y.','yYy','.y.'],{y:'#ffd34a',Y:'#ffffff'},o[0]-1,o[1]-1))},
  });
}
