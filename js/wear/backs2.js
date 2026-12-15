'use strict';
// shop pieces (js/unlocks.js prices them): more backs, drawn like js/wear/backs.js.
// Each piece plots itself behind the body from the pose; loose parts lag with pose.cape, and flutter with a number taken from the pose.
(()=>{
  const rad=Math.PI/180,round=Math.round,put=WARDROBE.put;
  const scan=(x0,y0,x1,y1,f)=>{const o=[];for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return o};
  const turn=(p,o,a)=>{const c=Math.cos(a*rad),s=Math.sin(a*rad);return p.map(([x,y])=>[o[0]+x*c-y*s,o[1]+x*s+y*c])};
  const lag=P=>Math.max(-4,Math.min(7,P.cape));
  // later pixels win, so several shapes become one part
  const layer=l=>{const m=new Map();for(const q of l.flat())m.set(q[0]+','+q[1],q);return[...m.values()]};
  // a shape along an axis from o at angle a: f(u along, v across) gives a colour or nothing
  const along=(o,a,len,w,f)=>scan(o[0]-len-w-1,o[1]-len-w-1,o[0]+len+w+1,o[1]+len+w+1,(x,y)=>{const dx=x-o[0],dy=y-o[1],c=Math.cos(a*rad),s=Math.sin(a*rad);return f(dx*c+dy*s,-dx*s+dy*c)});
  // a number that changes from picture to picture of a move, for flicker and flutter
  const tick=K=>round(K.P.cape*3+K.by*2+K.bx+K.P.near[0]+K.P.far[1]*2+K.P.hand[1]+(K.P.face==='blink'?1:0));
  // a cycle position that never goes negative
  const cyc=(n,m)=>(n%m+m)%m;
  // a thin unbroken string along a curve from a through c to b
  const string=(a,c,b,col)=>{const m=new Map();for(let i=0;i<=60;i++){const t=i/60,x=round((1-t)*(1-t)*a[0]+2*t*(1-t)*c[0]+t*t*b[0]),y=round((1-t)*(1-t)*a[1]+2*t*(1-t)*c[1]+t*t*b[1]);m.set(x+','+y,[x,y,typeof col==='function'?col(t):col])}return[...m.values()]};

  Object.assign(WARDROBE.backs,{
    // a snowboard strapped across the back: a pink deck with yellow chevrons, steel edges and two black bindings
    board(K){const{bx,by}=K,l=lag(K.P),a=-118+l*1.5,o=[15+bx,35+by],L=31,ed=['#5c6179','#979fb5','#d3daea'],pk=['#8a1f5c','#d92e7f','#ff5fa2','#ffa6cf'],yl=['#c0761a','#ffc21f','#ffe066','#fff6c0'],k=['#14151f','#2b2d3c','#4a4d63'];
      const deck=along(o,a,L,5,(u,v)=>{if(u<0||u>L)return null;const e=Math.min(u,L-u),h=e<3.2?3.4*Math.sqrt(Math.max(0,1-((3.2-e)/3.2)**2))+.3:3.6+(e<9?0:-.25);if(Math.abs(v)>h)return null;
        if(h-Math.abs(v)<1)return ed[v<0?2:e<2?1:0];
        // the bindings, with a silver buckle
        for(const b of[9.5,20])if(Math.abs(u-b)<1.2)return Math.abs(v)<.8&&u>b?ed[2]:k[v<0?2:u<b?1:0];
        const c=(u+Math.abs(v)*1.3)%7.5;if(e>3.5&&c<2.2)return yl[v<-1.5?3:v<1?2:1];
        if(e<3.6)return pk[v<-1.5?3:1];return pk[v<-1.5?3:v<1.2?2:1]});
      K.part(deck,1);
      // the strap over the shoulder
      K.part(K.limb([8+bx,19+by],[12+bx,21+by],1.6,k.concat(k[2])))},

    // three balloons tied to the back; they lag behind a dash, drift down after a jump and bob from picture to picture
    balloons(K){const{bx,by}=K,l=lag(K.P),t=tick(K),knot=[10+bx,24+by];
      const all=[['#7c1424','#c0242f','#ee4048','#ffa09a',0,3.2],['#1d4f8a','#2f7fd0','#55b0f5','#c4ecff',5,-1.2],['#a8700f','#e0a10f','#ffd23a','#fff4b0',1.8,-6]];
      all.forEach(([c0,c1,c2,c3,x,y],i)=>{const bob=[0,-1,0,1][cyc(t+i*3,4)]*.6,cx=x+bx-l*(.55+i*.12)+(i===1?0:-.4),cy=y+by+Math.max(0,-by)*.45+Math.max(0,l)*.25*i+bob;
        const bot=[round(cx),round(cy+4.3)];K.part(string(knot,[(knot[0]+bot[0])/2-1-l*.3,(knot[1]+bot[1])/2+1.5],[bot[0],bot[1]+1],'#e8edf7'));
        K.part([...scan(cx-4,cy-5,cx+4,cy+5,(X,Y)=>{const dx=(X-cx)/3.35,dy=(Y-cy)/(Y>cy?4.1:3.8);if(dx*dx+dy*dy>1)return null;if(Math.hypot(X-(cx-1.3),Y-(cy-1.6))<.8)return'#ffffff';const q=dx*.75+dy*.8;return[c3,c2,c1,c0][q<-.55?0:q<.35?1:q<.85?2:3]}),
          [bot[0]-1,bot[1],c1],[bot[0],bot[1],c0],[bot[0]+1,bot[1],c1],[bot[0],bot[1]+1,c0]],1)})},

    // a square festival kite with a red dragon face, two ribbon tails that wave, flown from the back on a string
    kite(K){const{bx,by}=K,l=lag(K.P),t=tick(K),bob=[0,-1,0,1][cyc(t,4)],X=round(bx*.5-l*.6),Y=round(-8+by*.3+bob);
      const c={w:'#fff6e2',W:'#ecd7b0',s:'#c9ab82',r:'#e8383f',R:'#a81d2e',o:'#ff8a6a',k:'#2b2233',e:'#ffffff',y:'#ffd34a',Y:'#d99a1f',g:'#3fae6a',G:'#2b7a50'};
      K.part(put([
        'wwwwwwwwwwW',
        'wyYwwwwwYyW',
        'wwyYwwwYyWW',
        'wgrrrrrrrGW',
        'wrkkrrrkkRW',
        'wekkorokkeW',
        'wrrrrrrrrRW',
        'wrrkrrrkrRW',
        'wRkkkkkkkRW',
        'wRkekkkekRW',
        'wgRkkkkkRGW',
        'wwgRRRRRGWW',
        'WWWWWWWWWWs'],c,X,Y),1);
      // the tails: one red, one indigo, waving back and down
      const tails=[[X+1,'#7c1424','#e8383f','#ff8a7a'],[X+8,'#1c2442','#405188','#8fa9e6']];
      K.part(layer(tails.map(([x0,a,b,d],i)=>{const o=[];for(let j=0;j<=12;j++){const x=round(x0-j*(.25+Math.max(0,l)*.08)+Math.sin((j+t*1.7+i*2)*.9)*1.1),y=Y+13+j;o.push([x,y,j%4<2?b:d],[x+1,y,j%4<2?a:b])}return o})),1);
      // the string runs from the bridle to the back, sagging a little
      const br=[X+5,Y+7];K.part(string(br,[br[0]-2,br[1]+12],[10+bx,24+by],'#f2e6c8'))},

    // a red paper umbrella over the shoulder: a white ring round the canopy, bamboo ribs underneath
    wagasa(K){const{bx,by}=K,l=lag(K.P),t=tick(K),a=(47-l*2.5+[0,1,0,-1][cyc(t,4)])*rad,dir=[Math.cos(a),Math.sin(a)],pv=[15+bx,21+by],tip=[pv[0]-dir[0]*22,pv[1]-dir[1]*22],R=11.5,D=6.5,E=3;
      const r=['#6e0f22','#b51f2e','#e8383f','#ff8c7e'],w=['#e8c9b8','#fff4e6'],bam=['#8a5a26','#d9a45a','#f5d08a'],und=['#5a0c1c','#7a1420'];
      // the shaft and the wrapped handle behind the shoulder
      K.part(K.limb([tip[0]+dir[0]*D,tip[1]+dir[1]*D],[tip[0]+dir[0]*24,tip[1]+dir[1]*24],1.5,[bam[0],bam[0],bam[1],bam[2]]));
      K.part(scan(tip[0]-R-4,tip[1]-R-4,tip[0]+R+4,tip[1]+R+D+4,(x,y)=>{const dx=x-tip[0],dy=y-tip[1],u=dx*dir[0]+dy*dir[1],v=-dx*dir[1]+dy*dir[0],q=Math.abs(v)/R;if(q>1)return null;
        const top=D*Math.pow(q,1.35),rim=D+E*Math.sqrt(Math.max(0,1-q*q));if(u<top-.3||u>rim)return null;
        // underneath: dark paper with pale bamboo ribs fanning from the shaft
        if(u>D+.6){const f=Math.atan2(v,(u-D)*R/E)/Math.PI*9;return Math.abs(f-round(f))<.17&&u<rim-.6?bam[1]:und[u>rim-.9?0:1]}
        // the scalloped edge
        if(u>D-.6)return round(v+Math.sign(v)*.5)%3?r[1]:r[0];
        const k=u/D;if(k>.48&&k<.68)return w[v>2?0:1];
        // lit from the upper left, with faint ribs on top
        const f=Math.atan2(v,u*.9)/Math.PI*7;if(k>.2&&Math.abs(f-round(f))<.12)return r[1];
        return r[k<.25?(v<0?3:2):v<-3?3:v<4?2:1]}),1);
      // the finial on top
      K.part([[round(tip[0]-dir[0]),round(tip[1]-dir[1]),bam[2]],[round(tip[0]),round(tip[1]),bam[1]]])},

    // pastel fairy wings: glassy panels dithered so the light seems to come through them, white veins and a sparkle
    fairy(K){const s=-lag(K.P)*3,t=tick(K),fl=[0,5,0,-4][cyc(t,4)],o=[10+K.bx,21+K.by];
      const wing=(a,len,w,c)=>along(o,a,len,w,(u,v)=>{if(u<0||u>len)return null;const q=u/len,h=w/2*Math.sqrt(Math.sin(Math.PI*Math.pow(q,.72))),d=Math.abs(v);if(d>h)return null;
        const X=round(o[0]+u*Math.cos(a*rad)-v*Math.sin(a*rad)),Y=round(o[1]+u*Math.sin(a*rad)+v*Math.cos(a*rad)),e=Math.min(h-d,(1-q)*len);
        if(e<1.1)return c[0];
        // a white vein down the middle, a glint near the tip, a soft coloured band inside the rim
        if(Math.abs(v-q*q*h*.25)<.5&&q>.08&&q<.8||Math.hypot(u-len*.68,v+h*.4)<.75)return'#ffffff';
        if(e<2.1)return c[1];
        // the middle is dithered between two tints, so the wing looks thin enough to see through
        return q<.3?c[2]:q<.62?(cyc(X+Y,2)?c[2]:c[3]):c[3]});
      K.part(layer([wing(-134+s+fl,19,11.5,['#6f9fd8','#a8d4ff','#d4ecff','#f6fcff']),wing(-160+s*.8+fl,13,7.5,['#9a7ad6','#cdb8ff','#e6dbff','#fbf8ff'])]),1);
      K.part(layer([wing(164+s*.6-fl*.6,12,8,['#d06aa0','#ffb8da','#ffdcec','#fff5fa']),wing(138+s*.5-fl*.6,9.5,6,['#5fb894','#a8ecd0','#d6fbe8','#f4fffa'])]),1)},

    // blocky robot wings: steel blades with orange stripes on a jointed arm, and two thrusters that glow and roar when jumping
    mech(K){const{bx,by}=K,l=lag(K.P),t=tick(K),o=[10+bx,21+by],st=['#3b4560','#6b7a99','#a6b4cc','#e1e8f2'],dk=['#1d2236','#2f3650','#46506e','#5f6b8c'],or=['#a8460f','#ff8a1f','#ffc14a'],gl=['#2aa6c9','#5ff0e4','#d4fffb'];
      const T=p=>turn([p],o,-l*3.5)[0],J=T([-4,-8]),E=T([-8,-17]);
      // two thrusters on a pack, their flames longer when dashing or jumping
      const big=Math.max(0,l)*.5+Math.max(0,-by)*.8;
      K.part(layer([[6,0],[9.5,1]].map(([x,i])=>{const L=Math.min(9,2.5+big+(cyc(t+i,2)?1.3:0));return along([x+bx,30+by],97+l*8,L,3,(u,v)=>{if(u<0||u>L)return null;const q=u/L,h=1.6*Math.pow(1-q,.7)+.2;if(Math.abs(v)>h)return null;const k=q*1.2+Math.abs(v)/h*.4;return k<.3?'#ffffff':k<.6?gl[2]:k<.95?gl[1]:gl[0]})})),1);
      K.part(put(['.3333.','344432','343332','3g3332','343332','3y3y32','222221','11.11.','gG.gG.'],{1:dk[0],2:st[0],3:st[1],4:st[2],y:or[1],g:gl[0],G:gl[2]},5+bx,21+by),1);
      // panels hang from the arm, longer towards the tip; each has a lit edge, a shadowed edge and an orange stripe, the outer ones a glowing light
      const panel=(r,len,i)=>along(r,104-l*3.5+i*2,len,4,(u,v)=>{const w=1.9;if(u<0||u>len||Math.abs(v)>w||u>len-(w-v)*.7)return null;
        if(v>w-1)return st[3];if(v<-w+1)return st[0];if(Math.abs(u-len+3)<.6)return or[1];if(i<2&&u>len-2.2&&u<len-.8&&Math.abs(v)<.6)return gl[cyc(t+i,2)?2:1];if(round(u)===2)return st[1];return i%2?st[2]:'#c4d0e2'});
      const mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],roots=[[E,16],[mix(E,J,.33),15],[mix(E,J,.67),13.5],[J,11.5],[mix(J,o,.45),9]];
      K.part(layer(roots.map(([r,n],i)=>panel(r,n,i)).reverse()),1);
      // the jointed arm with glowing hubs at the joints
      K.part([...K.limb(o,J,3,dk),...K.limb(J,E,2.4,[st[0],st[1],st[2],st[3]])],1);
      for(const p of[J,E])K.part(put(['.1.','1g1','.1.'],{1:dk[1],g:cyc(t,2)?gl[2]:gl[1]},round(p[0])-1,round(p[1])-1))},

    // the rarest wings: long feathers of aurora light, green to teal to violet, whose bands slide and sparkle from picture to picture.
    // The far wing rises behind the shoulders too, so both are seen
    aurorawings(K){const l=lag(K.P),s=l*3,t=tick(K),sh=cyc(t,6)/6,o=[11.5+K.bx,21+K.by],o2=[16+K.bx,20+K.by];
      const band=['#0d4a5c','#11806e','#1fc48a','#5ff0a8','#7ff5e8','#6fc8ff','#8f7bff','#c47bff','#ff8fe8'];
      // one feather: its bands slide along it with sh, its upper edge is lit, a few pixels twinkle
      const plume=(o,a,len,w,i)=>along(o,a,len,w,(u,v)=>{if(u<0||u>len)return null;const q=u/len,h=w/2*(q<.6?.45+q*.9:Math.sqrt(Math.max(0,1-((q-.6)/.4)**2))*.99),d=v+q*q*1.6;
        if(Math.abs(d)>h)return null;const X=round(o[0]+u*Math.cos(a*rad)-v*Math.sin(a*rad)),Y=round(o[1]+u*Math.sin(a*rad)+v*Math.cos(a*rad));
        if(cyc(X*7+Y*13+t*5,37)===0&&q>.3)return'#ffffff';
        const k=Math.min(8,Math.max(0,q*7.2+(Math.sin(q*6-sh*6.3+i)*.9)+(d<-h+1.2?1.2:0)));
        if(d>h-1&&q>.15)return band[Math.max(0,Math.floor(k)-2)];return band[Math.floor(k)]});
      // the far wing first, then the near one: [root, angle, length, band shift]
      const near=[[-84,23,0],[-100,25,1],[-117,24,2],[-134,20,3],[-152,16,4],[-170,14,5],[168,12,6],[150,10.5,7],[132,8,8]].map(([a,n,i])=>[o,a-s*(n/16),n,i]);
      const far=[[-58,20,1],[-40,18,3],[-24,15,5],[-8,11,7]].map(([a,n,i])=>[o2,a+s*(n/16),n,i]);
      K.part(layer(far.map(([O,a,n,i])=>plume(O,a,n,5.4,i))),1);
      K.part(layer(near.map(([O,a,n,i])=>plume(O,a,n,5.8,i))),1);
      // four-pointed stars near the tips of a few feathers, taking turns to shine
      const star=(O,a,n,big)=>{const x=round(O[0]+Math.cos(a*rad)*n*.84),y=round(O[1]+Math.sin(a*rad)*n*.84),c=big?['#ffffff','#d4fffb','#c47bff']:['#ffffff','#bfeaff'];
        return[[x,y,c[0]],[x-1,y,c[1]],[x+1,y,c[1]],[x,y-1,c[1]],[x,y+1,c[1]],...big?[[x-2,y,c[2]],[x+2,y,c[2]],[x,y-2,c[2]],[x,y+2,c[2]]]:[]]};
      [...far,...near].forEach(([O,a,n],i)=>{if(cyc(i+t,3)===0)K.part(star(O,a,n,cyc(i+t,2)===0))});
      // a glowing gem where the wings meet the back
      K.part(put(['.c.','cWc','.c.'],{c:'#7ff5e8',W:'#ffffff'},o[0]-1,o[1]-1))},
  });
})();
