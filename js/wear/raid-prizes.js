'use strict';
// The five prizes of the class bosses (PracticeCore.PRIZE): only the student who did the most damage to a boss gets its piece, so there is
// one a class. Each is a part of the boss itself. Drawn with the tools of js/wear/weapons2.js, hats3.js and backs3.js.
(()=>{
  const round=Math.round,floor=Math.floor,abs=Math.abs,sin=Math.sin,cos=Math.cos,hyp=Math.hypot,PI=Math.PI,max=Math.max,min=Math.min,rad=PI/180;
  const GOLD=['#80511c','#c08428','#f0bd48','#ffe99a'],ICE=['#2a7fc4','#57c1f0','#a6e8ff','#ffffff'];

  { // ---- weapons: t runs from the hand towards the tip, d across it (d<0 is the lit, upper side when held up)
    const{plot,slim,beat,at,star,inside,cyc}=WARDROBE.armTools;
    const arms={
      // the great mammoth: the end of its tusk, still frozen to a piece of the river it came out of
      rivertusk:{sweep:(k,t,x,y)=>cyc(x*7+y*11,13)===0?'#ffffff':k<.26?'#ffffff':k<.55?'#d9f6ff':k<.8?'#7fd0f5':'#3a86cc',draw(K){
        const n=beat(K,4),m=slim(K,19,7,.62),I=['#8f6248','#cf9f78','#f6ddb0','#fffaea'];
        const mid=t=>{const q=(t-3)/21;return 3.1*sin(q*PI*.62)-6.2*q*q*q},wide=t=>{const q=(t-3)/21;return q>1?-1:3.5*Math.pow(1-q,.62)+.25};
        plot((t,D)=>{const d=D/m,c=mid(t),w=wide(t),e=d-c;
          // clear ice along the underside, broken off in three points
          if(t>=6.6&&t<=17.4&&e>w-.6){const k=(t-6.6)/10.8,z=cyc(t*.92+1.2,3.6)/3.6,deep=w+(1-k*.55)*(1.2+3.5*(1-abs(z*2-1)));if(e<=deep)return[1,e>deep-.9?ICE[3]:z<.5?ICE[2]:ICE[1]]}
          if(t>=2.8&&t<=24.2&&abs(e)<=w){
            if(t<6.2)return[2,t<3.6||t>5.4?'#2f3650':e<-w*.35?'#a9b4d2':e<w*.4?'#66708f':'#424a68']; // the iron that binds it
            if(t>10.6&&t<11.8)return[2,e<-w*.2?GOLD[3]:e<w*.5?GOLD[2]:GOLD[1]];
            if(abs(t-15.2-e*.5)<.42&&e>-w*.3)return[1,I[1]];if(abs(t-8.6+e*.4)<.4&&e<w*.2)return[1,I[1]]; // old scratches
            return[1,e<-w*.42?I[3]:e<w*.3?I[2]:e<w*.75?I[1]:I[0]]}
          if(t>=-6.4&&t<3&&abs(D)<=1.6)return[0,cyc(t+D*.8,2.5)<1?'#7a1c2c':D<-.4?'#f0686a':D<.7?'#c8363f':'#8f2030'];
          if(t>=-8.6&&t<-6&&abs(D)<=2.1)return[0,D<-.6?'#a9b4d2':D<.8?'#66708f':'#3b4159'];
        },3)(K);
        const[x,y]=at(K,4.4,0);K.part([[x,y,GOLD[3]],[x+1,y,GOLD[2]]]);
        const s=[[20,3],[10,-6.4],[25.6,-6],[14.6,7.6]];K.part(inside(star(...at(K,...s[n]),ICE[2],n===2)));const[a,b]=at(K,...s[(n+2)%4]);K.part(inside([[a,b,'#e8fbff']]));
      }},
      // the eight-headed serpent: the old sword it swallowed a thousand years ago. A small jade serpent has not let go of it yet
      serpentblade:{sweep:(k,t,x,y)=>cyc(x*5+y*9,13)===0?'#fff0a8':k<.24?'#ffffff':k<.52?'#c8ffe4':k<.78?'#55d8ac':'#1c7a88',draw(K){
        const n=beat(K,4),J=['#0f4a56','#1f8a84','#4fcfa4','#c4ffdc'],B=['#4a6fa8','#9fc4e8','#e4f4ff','#ffffff'];
        const edge=t=>t<6?2.5:t<19?2.5+.75*sin((t-6)/13*PI):t<=26?2.5*Math.pow((26-t)/7,.72):-1;
        const coil=t=>3.7*sin(t*.56+.9),front=t=>cos(t*.56+.9)>-.15;
        plot((t,d)=>{
          // the serpent winds up the blade: only the turns that pass in front are drawn over it
          if(t>=1.6&&t<=17.6){const e=(d-coil(t))/Math.sqrt(1+pow2(2.07*cos(t*.56+.9)))*1.1,w=1.35-(t<5?(5-t)*.2:0);if(abs(e)<=w&&front(t))return[2,cyc(round(t*1.6),3)===0&&abs(e)<.9?J[1]:e<-w*.3?J[3]:e<w*.45?J[2]:J[1]];if(abs(e)<=w&&abs(d)>edge(t))return[0,e<0?J[1]:J[0]]}
          if(t>=4.2&&t<=26&&abs(d)<=edge(t)){const w=edge(t);if(abs(d)<.5&&t<21)return[1,cyc(round(t)+n*3,9)===0?'#ffffff':'#3f8fc0'];return[1,d<-w+.95?B[3]:d<0?B[2]:d>w-.9?B[2]:B[1]]}
          if(t>=2.2&&t<4.4&&abs(d)<=5-abs(t-3.3)*.8)return[1,abs(d)>3.8?GOLD[3]:d<-.5?GOLD[3]:d<1.6?GOLD[2]:GOLD[1]];
          if(t>=-5.6&&t<2.4&&abs(d)<=1.35)return[0,cyc(t*1.1-d*.9,2.4)<.95?'#fff0c0':d<0?'#3f5aa8':'#25356e'];
          const r=hyp(t+7.6,d);if(r<=2.7&&r>=1.15)return[0,t+d*-.7>-7.4?GOLD[3]:r>2?GOLD[1]:GOLD[2]]; // a ring at the end, as on swords that old
        },3)(K);
        // its head, looking up the blade, with a flickering tongue
        const h=at(K,19.2,coil(17.6)*.55),q=K.ux<0?-1:1,m=(l,c)=>K.part(l.map(([x,y,k])=>[h[0]+x*q,h[1]+y,c[k]]).filter(p=>p[1]<40),1);
        m([[-2,1,2],[-1,1,2],[0,1,1],[-2,0,3],[-1,0,2],[0,0,2],[1,0,2],[2,0,1],[-1,-1,3],[0,-1,3],[1,-1,3],[2,-1,2],[0,-2,3],[1,-2,2],[3,0,1],[3,-1,2]],J);K.part([[h[0]+q,h[1]-1,'#ffd43f'],...(n%2?[[h[0]+4*q,h[1],'#ff5a6e'],[h[0]+5*q,h[1]-1,'#ff5a6e'],[h[0]+5*q,h[1]+1,'#ff5a6e']]:[])]);
        const s=[[24,4],[12,-6.6],[28,-1],[8,6.4]];K.part(inside(star(...at(K,...s[n]),n%2?J[2]:ICE[2],n===2)));
      }},
    };
    Object.assign(HERO_ARMS,arms);for(const k of Object.keys(arms))if(!HERO_WEAPONS.includes(k))HERO_WEAPONS.push(k);
  }
  function pow2(x){return x*x}

  { // ---- the hat
    const{hat}=WARDROBE;
    const fill=(S,x0,y0,x1,y1,f,sep)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return S.part(o,sep)};
    Object.assign(WARDROBE.hats,{
      // the giant skeleton: a skull to wear as a helmet, with the blue foxfire that was its heart burning in it
      foxfireskull:hat({clip:4},(S,n)=>{
        const F=['#1f3fb0','#2f8cf0','#86e0ff','#f4ffff'],B=['#6a5c86','#b0a4b8','#e6dccb','#fffaea'];
        // three tongues of fire behind the crown, each on its own beat
        const tongue=(cx,base,h,w,k)=>fill(S,cx-6,base-h-2,cx+6,base,(x,y)=>{const q=(base-y)/h;if(q<0||q>1)return null;const c=cx+sin(q*3.4+k*1.571)*1.9*q-q*1.6,r=w*Math.pow(1-q,.7)*(1+.2*sin(q*7+k*1.571)),u=abs(x-c)/max(.62,r);return u>1?null:u<.32&&q<.6?F[3]:u<.66&&q<.8?F[2]:q>.82?F[2]:F[1]});
        tongue(2.6,-1,10+[0,1,1,-1][n],3.6,n+1);tongue(15,-2,9+[1,0,1,1][n],3.4,n+3);tongue(9,-3,9+[1,0,-1,1][n],4.2,n);
        fill(S,-3,-6,20,6,(x,y)=>{ // the skull, turned a little to the right
          const u=(x-8.6)/10.4,v=(y-.2)/6.1,r=u*u+v*v;if(y<=2){if(r>1)return null}else{const back=-.5+(y-2)*.7,front=19.2-(y-2)*.35;if(x<back||x>front)return null}
          const l=-.5*u-.72*v+.5*Math.sqrt(max(0,1-min(1,r)));return l>.86?B[3]:l>.3?B[2]:l>-.02?B[1]:B[0]},1);
        S.part([[3,-4],[4,-3],[4,-2],[5,-1],[4,0],[6,-2],[7,-3]].map(([x,y])=>[x,y,B[0]])); // an old crack
        for(const[cx,w]of[[9.4,2.7],[15.9,2.1]])fill(S,floor(cx-4),-3,floor(cx+4),3,(x,y)=>{const u=(x-cx)/w,v=(y-.1)/2.5,r=u*u+v*v;if(r>1.05)return null;const g=hyp(x-cx-.3,y-.6+[0,.5,0,-.4][n]);return g<.8?F[3]:g<1.5?F[2]:g<2.1?F[1]:'#1a1638'});
        S.part([[13,3,'#2a2148'],[13,2,'#4a3f6b'],[12,3,'#4a3f6b']]);
        fill(S,6,4,18,6,(x,y)=>{if(y===4)return x<7?null:B[x>16?1:2];if((x&1)===0)return y===5?B[0]:null;return y===5?B[3]:x>16?B[1]:B[2]},1); // its teeth rest on the forehead
        S.part([[-3,3,'#a83020'],[-3,4,'#f0702c'],[-4,4,'#a83020'],[-3,5,'#a83020'],[-4,5,'#f0702c']]); // a thread of the festival banner
        const s=[[1,-11],[17,-12],[-3,-7],[20,-7]][n];S.part([[s[0],s[1],F[3]],[s[0],s[1]+1,F[2]]]);
      },1),
    });
  }

  { // ---- worn on the back
    const{scan,lag,layer,along,tick,cyc,string,star}=WARDROBE.backTools,put=WARDROBE.put;
    Object.assign(WARDROBE.backs,{
      // the avalanche giant: some of its rocks, floating behind you round a piece of its ember. The lamp of the little shrine is still lit
      driftstones(K){const{bx,by}=K,l=lag(K.P),t=tick(K),R=['#2b2f58','#4b5486','#7b86b4','#d8c2c4'],N=['#a9b6e2','#e8ebfb','#ffffff'],E=['#a02c14','#f0641e','#ffb63e','#fff4b8'];
        const bob=(i,a=1.3)=>[0,-a,0,a][cyc(t+i,4)],X=(x,k)=>max(-9,x+bx-l*k),o=[X(-3.5,.5),20+by+bob(1,.7)];
        // threads of light between the ember and the stones
        const S=[[X(-5.4,.9),6.8+by*.7+bob(0),5.8,4.7,7],[X(5.4,.3),-.6+by*.8+bob(2),4.8,3.8,3],[X(-8.4,1.1),20.4+by*.6+bob(3),4.4,5.4,11],[X(-3.6,.8),33.2+by*.5+bob(1),5.6,4,5],[X(1.6,.4),26.6+by*.7+bob(2,.9),2.6,2.2,9]];
        for(const[x,y]of S)K.part(string(o,[(o[0]+x)/2-2,(o[1]+y)/2],[x,y],q=>q<.45?E[2]:q<.75?E[1]:'#b06a7a').filter((p,i)=>cyc(i+t,4)===0)); // sparks on their way, not a string
        const rock=([x,y,rx,ry,k],snow)=>K.part(scan(x-rx-1,y-ry-1,x+rx+1,y+ry+1,(a,b)=>{const u=(a-x)/rx,v=(b-y)/ry,g=Math.atan2(v,u),e=.92+.13*sin(g*3+k)+.07*sin(g*5+k*2),r=hyp(u,v);if(r>e)return null;
          const f=round((g+k)*1.4)/1.4,c=-.55*cos(f-k)*r-.8*v-.1*u;if(snow&&v<-.42+.12*sin(a*1.9+k))return N[u<-.1?2:u<.5?1:0];const w=(a-o[0])*-.02*0+((a-x)*(o[0]-x)+(b-y)*(o[1]-y))/(hyp(o[0]-x,o[1]-y)*max(rx,ry));if(w>.62)return'#ff9a4a';return c>.42?R[3]:c>.02?R[2]:c>-.45?R[1]:R[0]}),1);
        rock(S[2],0);rock(S[3],1);rock(S[1],1);rock(S[4],0);rock(S[0],1);
        // the shrine on the highest stone near the shoulder: a red gate and a lamp
        const[sx,sy]=[round(S[0][0])-2,round(S[0][1]-S[0][3])-5];K.part(put(['rrrrrr','.d..d.','.rrrr.','.d..d.','.d.yd.'],{r:'#f0484a',d:'#b0243a',y:t%2?'#fff4b8':'#ffd23f'},sx,sy),1);
        // the ember
        const g=[2.5,2.9,2.7,3.1][cyc(t,4)];K.part(scan(o[0]-4,o[1]-4,o[0]+4,o[1]+4,(x,y)=>{const r=hyp(x-o[0],y-o[1]);return r>g?null:r<g*.4?E[3]:r<g*.72?E[2]:E[1]}),1);
        for(const i of[0,1,2]){const q=cyc(t*2+i*5,15);K.part([[round(o[0]-3+i*3+sin(q+i)*1.5),round(o[1]-4-q*.9),q<6?E[3]:q<11?E[2]:E[1]]])}},

      // the Grand Dictionary: wings of its own pages, with a bookmark flying behind and three letters that got away
      wordwings(K){const{bx,by}=K,l=lag(K.P),t=tick(K),s=l*2.8+[0,2.5,0,-2.5][cyc(t,4)],o=[11+bx,22.5+by],P=['#a5745c','#e2be8a','#fbeac0','#fffdf0'],INK='#5a4a9c';
        K.part(layer([0,1].map(i=>string([o[0]-1,o[1]+2+i],[o[0]-9-l,o[1]+8+i],[max(-13,o[0]-15-l*1.4),o[1]+13+[0,2,1,-1][cyc(t+i,4)]+i],q=>q>.9?'#ff8f8c':i?'#a81b3c':'#e23f55'))),1); // the bookmark
        // a page: blank edges, lines of print, gold along its end. The near ones are shorter and lie on top
        const page=(a,len,w,far,k)=>K.part(along(o,a,len,w,(u,v)=>{const q=u/len,h=w/2*(q<.2?.45+q*2.75:1);if(u<1||u>len||abs(v)>h||(u>len-1.6&&abs(v)>h-1.2))return null;
          if(u>len-1.3)return GOLD[far?2:3];if(v<-h+1)return P[far?2:3];if(v>h-1)return P[far?0:1];
          const row=round(v+20);if(q>.3&&u<len-2.4&&row%2===0&&cyc(floor(u*.9)*5+row*3+k*7,9)>1)return far?'#8d7a9c':INK;return P[far?1:2]}),1);
        for(const[i,[a,n]]of[[130,10.5],[150,14.5],[171,18],[193,21.5],[215,24],[236,25]].entries())page(a-s*(n/14),n,7,1,i);
        for(const[i,[a,n]]of[[142,8.5],[166,11.5],[190,14.5],[214,17],[237,18]].entries())page(a-s*.6*(n/14),n,6.4,0,i+5);
        // the clasp of the book holds them together
        K.part(put(['.gGg.','gGYGg','gYkYg','gGkGg','.ggg.'],{g:GOLD[1],G:GOLD[2],Y:GOLD[3],k:'#5c0f2c'},round(o[0])-4,round(o[1])-2),1);
        const LET=[['.#.','#.#','###','#.#'],['##.','##.','#.#','##.'],['###','.#.','#..','###']],at=[[-11,2],[-3,-4],[-12,30]];
        for(const i of[0,1,2]){const[x,y]=at[i],c=cyc(t+i,3)===0?'#fff4ae':'#ffcf48';K.part(LET[i].flatMap((r,b)=>[...r].flatMap((q,a)=>q==='#'?[[max(-14,round(x+bx-l*.6))+a,round(y+by*.7+[0,-1,0,1][cyc(t+i*2,4)])+b,c]]:[])),1)}},
    });
  }
})();
