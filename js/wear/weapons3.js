'use strict';
// shop pieces, the ten worlds (js/unlocks.js prices them): weapons, plotted with the tools of js/wear/weapons2.js:
// t runs from the hand towards the tip, d across it (d<0 is the lit, upper side when held up).
(()=>{
  const{plot,slim,beat,at,star,line,inside,cyc}=WARDROBE.armTools,hyp=Math.hypot,abs=Math.abs,sin=Math.sin,cos=Math.cos,PI=Math.PI,round=Math.round,floor=Math.floor;
  // a thing with a wide end points a little higher near the ground: its middle is len from the hand and it is r wide to each side
  const aim=(K,len,r)=>{const low=38.5-r-K.hand[1];if(len*K.uy<=low)return K;const uy=Math.max(-1,low/len);return{...K,uy,ux:Math.sqrt(1-uy*uy)*(K.ux<0?-1:1)}};
  // a typed picture that stays upright, its middle at (t,d)
  const pic=(K,t,d,rows,c,sep=1)=>{const[X,Y]=at(K,t,d),x0=X-(rows[0].length>>1),y0=Y-(rows.length>>1);K.part(rows.flatMap((r,j)=>[...r].flatMap((k,i)=>k==='.'?[]:[[x0+i,y0+j,c[k]]])),sep)};
  // is (t,d) inside the shape p?
  const within=(p,t,d)=>{let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,e]=p[j];if(b>d!==e>d&&t<(c-a)*(d-b)/(e-b)+a)n=!n}return n};

  const arms={
    // a silver fork as long as you are, with a slice of strawberry shortcake on it
    cakefork:{sweep:(k,t,x,y)=>cyc(x*5+y*7,15)===0?'#ff5a72':k<.3?'#ffffff':k<.66?'#ffe3ea':'#ff9fb8',draw(K0){const K=aim(K0,16,6);
      plot((t,d)=>{const a=abs(d);
        if(t>=12.6&&t<=26){const z=a<1.6?a:abs(a-3.4);if(z<=(t>24.6?.5:.85))return[1,d<-2?'#ffffff':d<1?'#d3dcee':'#9aa8c6']} // three tines
        if(t>=7&&t<12.6){const w=Math.min(4.2,1+(t-7)*1.05);if(a<=w)return[1,d<-w*.35?'#ffffff':d<w*.4?'#d3dcee':'#8f9dbd']}
        if(t>=-9.5&&t<7.4&&a<=(t<-6?1.7-abs(t+7.6)*.25:.95)){if(hyp(t+7.6,d)<.8)return[0,'#ff7f98'];return[0,d<-.1?'#f4f8ff':'#93a1c0']}
      })(K);
      pic(K,15.4,.4,[
        '....g......',
        '...grrg....',
        '..rRrrrd...',
        '.wrrryrdww.',
        'WWWrrrdWWWw',
        'WWWWWWWWWWw',
        'wpwwwwpwwpv',
        'YyYyyYyyYyo',
        'cPrccPrccPr',
        'yYyyYyyYyyo'],{g:'#4fae4c',r:'#f2304a',R:'#ff9aa4',d:'#b51834',y:'#ffcf72',W:'#ffffff',w:'#eaf0fb',v:'#c4cfe4',p:'#ffc4d2',Y:'#ffe6a8',o:'#d99a3e',c:'#fff4e4',P:'#ff8a9c'});
    }},
    // a witch's broom: a crooked handle, a purple ribbon, and sparks where it brushes the air
    broom:{sweep:(k,t,x,y)=>cyc(x*7+y*5,13)===0?'#fff2a0':k<.28?'#ffd98a':k<.62?'#ff9a2e':'#7a3fc0',draw(K){
      const n=beat(K,4),m=slim(K,19,5.4,.75),ST=['#fff0ac','#f7c85e','#d9932e','#f7c85e','#ffe08a','#d9932e','#b87022'];
      plot((t,D)=>{const d=D/m;
        // straw: tied at the ribbon, then sweeping out in long strands of uneven length
        if(t>=11&&t<=26.4){const q=(t-11)/15,w=1.7+4*Math.pow(q,.55)-(q>.72?(q-.72)*3:0),i=floor((d/w+1)*3.5),edge=[21.6,24.6,23,26.2,24,25,21.4][Math.max(0,Math.min(6,i))]+(cyc(n+i,3)===0?.8:0);
          if(abs(d)<=w&&t<=edge)return[1,q<.12?'#a8641c':t>edge-1.4?'#fff0ac':ST[Math.max(0,Math.min(6,i))]]}
        if(t>=9.4&&t<12.8&&abs(d)<=2.5)return[2,abs(t-11.1)<.6?'#5a2a98':d<-.6?'#d8acff':d<1?'#a062ea':'#6c34b0'];
        // the ribbon's two tails, blown about
        for(const[o,a]of[[0,0],[1.9,1.6]]){const v=d-1.6,s=10.4-o-v*.55+sin(v*.8+a+n*1.6)*.9;if(v>0&&v<7.4-o&&abs(t-s)<=1.2-v*.06)return[2,t-s>.3?'#d8acff':'#8a48d0']}
        const b=sin(t*.42+1)*.55;if(t>=-9.5&&t<11&&abs(d-b)<=1.05)return[0,cyc(round(t),7)===3&&d>b?'#4a2718':d-b<-.2?'#b57a4a':'#754526'];
      },3)(K);
      for(const i of[n,(n+1)%4,(n+2)%4]){const[x,y]=at(K,...[[17,-7.6],[22,7],[27,-4.6],[13,7.4]][i]);K.part(inside(i===n?star(x,y,'#ff9a2e'):[[x,y,'#ffd23a'],[x,y+1,'#ff7a1c']]))}
    }},
    // the best bone in the valley
    boneclub:{sweep:['#ffffff','#fff0cc','#d9a86a'],draw(K0){const K=aim(K0,17,6.6);plot((t,d)=>{
      const c=['#a8875e','#dcc296','#f8e9c8','#ffffff'],tone=(u,v)=>{const l=-v*.8+u*.25;return c[l>.55?3:l>-.2?2:l>-.7?1:0]};
      for(const[a,b,r]of[[19,-3.2,3.6],[18.6,3.3,3.7],[-6.4,-1.7,2.1],[-6.2,1.7,2.1]])if(hyp(t-a,d-b)<=r){if(a>0&&hyp(t-a,d-b)<r-.2&&t>18.4&&abs(d)<.6)return[1,c[1]];return[1,tone((t-a)/r,(d-b)/r)]}
      const w=t<4?1.5:1.5+(t-4)*.07+Math.max(0,t-13)*.25;
      if(t>=-6&&t<=18&&abs(d)<=w){
        if(t>-3.8&&t<3.6)return[2,cyc(t*.9+d*.7,2.6)<1?'#5a2c1a':d<-.3?'#c9824a':'#94532c']; // a leather grip
        const z=t-11-sin(d*2.2)*.7;if(abs(z)<.45&&d>-1.1)return[1,'#b08a5a'];if(abs(t-14.4-d*.9)<.4&&d>.2)return[1,'#b08a5a']; // cracks
        return[1,tone(0,d/w)]}
    },3)(K);
      // a red cord with a fang on it
      const[x,y]=at(K,4.4,1.6);K.part([[x,y,'#d8343c'],[x,y+1,'#d8343c'],[x+1,y+2,'#a81d2e'],[x,y+3,'#ffffff'],[x+1,y+3,'#ffffff'],[x,y+4,'#f0e4cc'],[x+1,y+4,'#d9c49a'],[x,y+5,'#f0e4cc']],1);
    }},
    // a sword out of an old game: every dot of it is two dots wide
    pixelblade:{sweep:(k,t,x,y)=>{const a=cyc(floor(x/2)+floor(y/2),2);return k<.26?'#ffffff':k<.6?(a?'#8ff6ff':'#2fd8f4'):a?'#ff8fd0':'#ff3f9c'},draw(K){
      const n=beat(K,4),block=(x,y)=>[floor(x/2)*2+.5,floor(y/2)*2+.5];
      plot((t0,d0,x,y)=>{const[X,Y]=block(x,y),t=X*K.ux+Y*K.uy,d=-X*K.uy+Y*K.ux,i=cyc(floor(x/2)+n*2,7);
        if(t>=5&&t<=23.6&&abs(d)<=(t>21?1.7:3.2)){if(t>21)return[1,'#ffffff'];if(d<-1.7)return[1,i<2?'#c8fbff':'#26d4f6'];if(d>1.7)return[1,i<2?'#ffc0e4':'#ff4aa6'];return[1,abs(d)<.8?'#ffffff':d<0?'#d6f7ff':'#ffdcf0']}
        if(t>=2.2&&t<5.4&&abs(d)<=6.4)return[2,abs(d)<1.5?'#7cff6a':abs(d)>4.6?'#ff9d1c':d<0?'#fff07a':'#ffd02a'];
        if(t>=-5&&t<2.4&&abs(d)<=1.5)return[0,cyc(floor(x/2)+floor(y/2),2)?'#5a3ad0':'#8f74f4'];
        if(t>=-8&&t<-4.6&&abs(d)<=2)return[0,'#ffd02a'];
      },3)(K);
      const sq=(t,d,c)=>{const[x,y]=at(K,t,d),X=round(K.hand[0])+floor((x-round(K.hand[0]))/2)*2,Y=round(K.hand[1])+floor((y-round(K.hand[1]))/2)*2;K.part(inside([[X,Y,c],[X+1,Y,c],[X,Y+1,c],[X+1,Y+1,c]]))};
      const P=[[11,-7.4,'#8ff6ff'],[19,6.6,'#ff8fd0'],[24,-5.6,'#fff07a'],[14,7.6,'#7cff6a'],[26,2.6,'#ffffff']];for(const i of[n,n+1,n+3])sq(...P[i%5]);
    }},
    // the mallet for pounding rice cakes, with a rice cake that will not let go
    kine:{sweep:['#ffffff','#fff6ea','#ffc9a8'],draw(K0){const K=aim(K0,16,9.6),n=beat(K,4);
      const W=['#94602e','#cb9552','#edc482','#ffe6b8'];
      plot((t,d)=>{
        if(t>=12.4&&t<=19.8&&abs(d)<=7.4){const k=(t-16.1)/3.7,a=abs(d);if(a>7&&abs(k)>.8)return null;
          if(a>=3.4&&a<5)return[1,cyc(t+d*.6,2.2)<1.1?'#ffffff':d<0?'#f04a52':'#c8242e']; // festival cord
          if(cyc(round(t*1.1)+(a>5?1:0),4)===0&&abs(k)<.8&&cyc(round(d),5)!==1)return[1,W[1]];return[1,k>.45?W[3]:k>-.5?W[2]:W[0]]}
        if(t>=19.6&&t<=21.8&&abs(d)<=1.3)return[0,d<0?'#d9995a':'#a86a34'];
        if(t>=-9.5&&t<12.6&&abs(d)<=1.1){if(t<-8.4)return[0,'#8a5228'];return[0,d<-.1?'#dfa264':'#9a5f2e']}
      })(K);
      // mochi: a soft lump on the striking face, two strings of it falling and springing back
      const[x,y]=at(K,16.1,7.6),o=[],drop=[2,4,6,4][n],lump=(cx,cy,rx,ry)=>{for(let j=-6;j<=6;j++)for(let i=-7;i<=7;i++){const u=(i-cx)/rx,v=(j-cy)/ry;if(u*u+v*v<=1)o.push([x+i,y+j,u*.5+v>.62?'#c6cfe6':u*.5+v>.2?'#e8edf8':'#ffffff'])}};
      lump(0,0,4.6,3.2);lump(-2.4,1.6,2.6,2.2);
      for(let j=2;j<=drop+2;j++){o.push([x+1,y+j,'#ffffff'],[x+2,y+j,'#dbe2f2']);if(j<drop-1)o.push([x-3,y+j,'#ffffff'])}
      o.push([x,y+drop+2,'#ffffff'],[x+1,y+drop+3,'#ffffff'],[x+2,y+drop+3,'#c6cfe6'],[x+3,y+drop+2,'#c6cfe6'],[x+3,y+drop+1,'#e8edf8'],[x,y+drop+1,'#ffffff']);K.part(o.filter(q=>q[1]<40),1);
    }},
    // a bow of clear ice with an arrow of frost on the string
    icebow:{sweep:(k,t,x,y)=>cyc(x*7+y*13,15)===0?'#ffffff':k<.24?'#ffffff':k<.55?'#c4f2ff':k<.8?'#6fc6f6':'#3a78d8',draw(K){
      const n=beat(K,4),shot=K.uy>-.35,I=['#2a68c8','#58aef2','#a4e2ff','#ffffff'],arc=q=>5.4-10*q*q+(abs(q)>.78?(abs(q)-.78)*9:0),end=arc(1)-.2;
      plot((t,d)=>{const v=t-8.4,q=v/12.8;
        // the arrow has flown once the blow lands: a head of snow crystal, a pale shaft, two feathers
        if(!shot){if(abs(v)<=.55&&d>=-3.6&&d<=11)return[2,'#fff3c4'];
          if(d>9.6&&d<=15.8&&abs(v)<=(d<11?(d-9.6)*1.9:(15.8-d)*.62))return[2,v<-.4?'#7fd4ff':v<.7?'#c8f4ff':'#ffffff'];
          if(d>=-5&&d<=-1.6&&abs(abs(v)-(-1.6-d)*.5-.7)<=.8)return[2,'#ff9ad0']}
        const a=abs(q);if(a<=1){const w=1.75-a*.75,e=d-arc(q);
          if(abs(e)<=w){if(abs(v+8)<2.6||a<.1)return[1,cyc(t+d,2)<1?'#f0bd48':'#ffe99a'];return[1,e>w*.3?I[3]:e>-w*.4?I[2]:I[1]]}
          if(abs(d-end)<=.6)return[0,cyc(round(t)+n*3,9)===0?'#ffffff':'#9ae8ff']}
        // a pointed crystal on each end
        for(const z of[-1,1]){const u=z*v-12,s=d-end-u*.5-.6;if(u>=0&&u<=4.4&&abs(s)<=(u<1.2?u+.6:(4.4-u)*.6))return[1,s<0?I[3]:I[2]]}
      },3)(K);
      const s=[[2,10],[17,10],[22,7],[13.6,12]][n],[x,y]=at(K,...s);K.part(inside(star(x,y,'#a8ecff',n%2===1)));const[a,b]=at(K,...[[20,9],[4,12],[14,11],[25,3]][n]);K.part(inside([[a,b,'#e8fbff']]));
    }},
    // an electric guitar cut like a bolt of lightning, played by the neck
    axeguitar:{sweep:(k,t,x,y)=>{const z=cyc(t*8+(cyc(floor(k*4),2)?.3:0),1);return k<.2||z<.12?'#ffffff':k<.48?'#fff07a':k<.74?'#ffb01f':'#e8308a'},draw(K0){const K=aim(K0,17,8.8),n=beat(K,4);
      const B=[[7.6,-2],[12.6,-7.8],[14.4,-6],[23.6,-9.6],[20,-2.2],[18.4,0],[20,2.2],[23.6,9.6],[14.4,6],[12.6,7.8],[7.6,2]];
      plot((t,d)=>{const a=abs(d);
        // a yellow body with two jagged wings, a pink heart to it, strings over two pickups
        if(t>=7.6&&t<=24&&within(B,t+.01,d+.01)){
          if(a<=1.6&&t<17){if(abs(t-11)<.7||abs(t-14)<.7)return[1,'#ffffff'];return[1,a<.5||t>15.6?'#fff0c8':'#3a2c5c']}
          if(a<=2.5&&t>8.6&&t<17.6)return[1,'#ff3f9c'];
          return[1,d>0?(within(B,t+.9,d+1.3)?'#ffc21a':'#ff8a1f'):within(B,t+.9,d-1.2)?'#ffdf2e':'#fff8b8']}
        if(t>=-6&&t<8.2&&a<=1.35){if(cyc(t+.4,2.8)<.7)return[0,'#fff0c8'];return[0,d<-.2?'#a8643a':'#6b3a20']} // neck and frets
        if(t>=-11.4&&t<-5.6&&abs(d-.2)<=1.5+(-5.6-t)*.2)return[0,cyc(round(t),2)===0&&abs(d-.2)>1.6?'#ffffff':d<0?'#ffe45a':'#ff9a1f']; // the head with its pegs
      })(K);
      const S=[[[10,-9.4],[12.4,-8.4],[13,-10.4],[15.6,-9]],[[21,3],[22.6,1],[23.4,3.4],[26,1.6]],[[20.4,-3.4],[22.4,-1.4],[23.4,-3.8],[26,-2]],[[9,7],[10.6,9],[12,7.4],[14,9.4]]];
      K.part(inside(line(K,S[n],'#a8f4ff')));const w=S[(n+2)%4],[a,b]=at(K,...w[1]);K.part(inside(star(a,b,'#ffffff')));
    }},
    // two branches wound round each other, and at the top a flower that opens as you move
    vinestaff:{sweep:(k,t,x,y)=>cyc(x*7+y*11,14)===0?'#ff9fd0':k<.26?'#ffffff':k<.6?'#c4f79a':'#4fbf6a',draw(K0){const K=aim(K0,18,6.6),n=beat(K,4),o=[.5,.78,1,.78][n];
      const V=['#5a3420','#8a5630','#c08a52','#ecc88c'],L=['#1a6a3c','#3fae4e','#a4ea6c'];
      plot((t,d)=>{const a=Math.atan2(d,t-18.4),r=hyp(t-18.4,d),A=abs(d);
        // the flower: five petals round a heart of light, held in three green sepals
        const p=Math.pow(abs(cos(a*2.5)),.6),R=2.2+4.8*o*(.45+.55*p);
        if(r<=R){if(r<1.7)return[3,r<.9?'#ffffff':'#fff39a'];if(r<2.6&&o>.6)return[3,'#ffd23f'];if(p<.42&&r>2.6)return[3,'#d8428e'];return[3,r>R-1.1?'#ffd6ea':r<3.6?'#ff6fb0':d<0?'#ffb0d6':'#ff8cc2']}
        if(t>10.4&&t<17&&A<=(t-10.4)*.75&&A>=(t-10.4)*.75-2.2&&A>.6)return[1,d<0?L[2]:L[1]];
        // a pale staff with a green shoot winding up it
        const w=t<-7?.8:1.15;if(t>=-10&&t<=12&&A<=w){if(cyc(t-d*1.5,4.4)<1.5)return[0,d<0?L[2]:L[1]];return[0,d<-.4?V[3]:d<.5?V[2]:V[1]]}
        // leaves on both sides, each with its vein
        for(const[T,D,S]of[[7,-1,-1],[4,1,1],[-1.6,-1,-1],[-5,1,1],[10,1,1]]){const u=(d-D)*S,v=t-T-u*.7,l=T>0?5.2:4;if(u>=0&&u<=l&&abs(v)<=2*sin(PI*Math.min(1,(u+.7)/(l+.7))))return[2,abs(v)<.45?L[0]:v>0?L[2]:L[1]]}
      },4)(K);
      const s=[[25.6,-3.4],[23.6,6.6],[26.4,2],[14.6,-8]];for(const i of[n,(n+2)%4]){const[x,y]=at(K,...s[i]);K.part(inside(i===n?star(x,y,'#d8ff9a'):[[x,y,'#fff39a']]))}
    }},
    // stop! a railway crossing, its two lamps flashing in turn
    crossing:{sweep:(k,t,x,y)=>k<.16?'#ffffff':cyc(t*9,1)<.5?(k<.6?'#ffe14a':'#ffb81f'):k<.6?'#4a4068':'#332a4a',draw(K0){const K=aim(K0,18,7),n=beat(K,2);
      plot((t,d)=>{const a=abs(d);
        if(t>=-10&&t<=17&&a<=1.45){const s=cyc(t+d*.55,4.8)<3;return[0,s?(d<-.4?'#fff08a':d<.7?'#ffd21f':'#d99a10'):d<-.4?'#8a6a34':'#5c431c']}
        for(const s of[-1,1]){const r=hyp(t-10.4,d-s*4.7),on=(s>0)===!!n;if(r<=2.9){if(r>2)return[1,'#7a70a4'];if(!on)return[1,r<.9?'#c86a74':'#94303f'];return[1,r<1?'#ffffff':'#ff4438']}}
      })(K);
      // the cross stays upright: two yellow boards, each arm with one dark stripe
      const[X,Y]=at(K,19,0),o=[];for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const u=(i+j)/1.414,v=(i-j)/1.414,A=abs(v)<=1.6&&abs(u)<=9.7,B=abs(u)<=1.6&&abs(v)<=9.7;if(!A&&!B)continue;
        const w=abs(A&&B?0:A?u:v),z=A?-v:v;o.push([X+i,Y+j,w>4.6&&w<5.9?'#6b4e1e':w<1.7?'#fff6b0':(A?z>.5:z<-.5)?'#fff08a':(A?z<-.9:z>.9)?'#e8a814':'#ffd92a'])}
      K.part(o,1);
      const q=n?1:-1;for(const[t,d]of[[10.4,q*8.8],[13.4,q*8],[7.4,q*8]]){const[a,b]=at(K,t,d);K.part(inside([[a,b,'#ff8a7a']]))} // light from the lamp that is on
    }},
    // the dearest one: a golden staff that carries a small sun; its rays turn, and the sky-blue stone in the middle gleams
    sunstaff:{sweep:(k,t,x,y)=>cyc(x*7+y*13,17)===0?'#7ffff0':k<.18?'#ffffff':k<.4?'#fff6b0':k<.66?'#ffd23a':k<.86?'#ff9a1f':'#e85a1a',draw(K0){const K=aim(K0,16.2,9),n=beat(K,4),G=['#9a5a10','#e09a1c','#ffce3a','#fff2a4','#ffffff'],T=['#0f7f8c','#22c4bc','#8ffff0'];
      plot((t,d,x,y)=>{const u=t-16.2,r=hyp(u,d),a=Math.atan2(y-16.2*K.uy,x-16.2*K.ux)+n*PI/16,lit=-(x-16.2*K.ux)*.6-(y-16.2*K.uy)*.8;
        // the stone, the disc with its ring of beads, and eight rays that turn
        if(r<=2.4)return[3,r<.8&&lit>-.4?'#ffffff':lit>.7?T[2]:lit>-1?T[1]:T[0]];
        if(r<=5.6){if(r>4.7)return[2,lit>1?G[4]:lit>-1.6?G[2]:G[1]];if(r<3.2)return[2,G[0]];return[2,cyc(a*4/PI,1)<.45?G[4]:lit>0?G[3]:G[2]]}
        const q=cyc(a*8/PI,2),v=abs(q-1),big=cyc(floor(a*4/PI),2)===0,R=big?9.8:8;if(r<=R&&v<(R-r)/(R-4.6)*.95)return[1,big?(v<.35?'#fff2a4':'#ffc02a'):v<.35?'#ffc02a':'#ff8a1c'];
        // two golden wings under it, turquoise bands on the staff
        const A=abs(d);if(t>=6&&t<=11.6&&A>.8&&A<=5.6-(11.6-t)*.4&&t>=6.4+(A-1)*.75&&t<=8.8+(A-1)*.55)return[1,cyc(A,1.9)<.6?G[1]:d<0?G[3]:G[2]];
        if(t>=-10&&t<11.4&&A<=(t<-8?1.7:t>9?1.7:1.1)){if(t<-8.6||t>4.4&&t<6||t>-5&&t<-3.6)return[0,d<0?T[2]:T[1]];return[0,d<-.4?G[3]:d<.5?G[2]:G[1]]}
      },4)(K);
      const s=[[24.8,-3],[20,8.6],[12.4,-9.4],[24,5.4],[8,8]];for(const i of[n,(n+2)%5,(n+3)%5]){const[x,y]=at(K,...s[i]);K.part(inside(i===n?star(x,y,'#fff2a4',1):[[x,y,'#fff2a4']]))}
    }},
  };
  Object.assign(HERO_ARMS,arms);
  for(const k of Object.keys(arms))if(!HERO_WEAPONS.includes(k))HERO_WEAPONS.push(k);
})();
