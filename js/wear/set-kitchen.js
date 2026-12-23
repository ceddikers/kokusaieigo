'use strict';
// The giant's kitchen (12/23): clothes. grandchef, stewpot, ricecheek, bentobox, firewok.
// Cream and copper, tomato red, a little teal; the amber of a stove flame is somewhere in every piece.
(()=>{
  const W0=WARDROBE,put=W0.put,{round,floor,ceil,max,min,sin,cos,abs,hypot:hyp,PI,sqrt,pow}=Math,rad=PI/180,md=(a,b)=>(a%b+b)%b;
  const CR=['#b48a74','#e6ccac','#fff4de','#ffffff'],CU=['#5e1e24','#b24a36','#f08c5e','#ffcaa4'],TO=['#84142a','#cc2c30','#f4583e','#ffa07c'],TE=['#12505a','#1f8a88','#4cc4b0','#b4f4dc'],
    FL=['#e8481c','#ff8c24','#ffc944','#fff6c4'],WD=['#6a3c28','#a4683c','#d69c5c','#f8d498'],IR=['#15131f','#2b2938','#4c4a62','#a8a6c6'],ST=['#5c6484','#98a4c0','#d6deee','#ffffff'],INK='#33203a';
  // a flame that stands on (x,y): tongues [offset, width, height], always burning upwards. n is the moving picture
  const fire=(x,y,l,n,top=-14)=>{const m=new Map();l.forEach(([a,w,h0],i)=>{const h=min(h0*(1+.16*sin(n*PI/2+i*1.9)),y-top),X=x+a;for(let j=0;j<h;j++){const t=j/h,hw=w/2*(t<.28?.76+t*.86:pow((1-t)/.72,.8)),c=X+sin(n*PI/2+i*2.3-t*3)*t*w*.3;
      for(let p=ceil(c-hw);p<=c+hw;p++){const d=abs(p-c)/max(.6,hw),q=d*d*.7+t*.95,k=q<.36?3:q<.74?2:q<1.04?1:0,id=p+','+round(y-j),o=m.get(id);if(!o||o[3]<k)m.set(id,[p,round(y-j),FL[k],k])}}});return[...m.values()].map(q=>q.slice(0,3))};

  // ================= the grand chef: tools stand behind the head like the feathers of a crest, a tablecloth is the cape =================
  {
    const{sew,COAT,BOX,lag,beat,clamp,at,one,poly,disc,line,cape,flare,twinkle,cuff,legs,soles}=W0.sewing,{along}=W0.backTools;
    const kind=k=>typeof k==='string'&&k.startsWith('kitchen-')?k.slice(8):null;
    const top=sew(BOX,(x,y,s)=>{
      if(y===6)return x===7?FL[3]:x===6||x===8?CU[2]:TE[clamp(s,0,2)]; // the apron string
      if(x===4&&y>0)return CR[1];if((x===5||x===9)&&(y===2||y===4))return CU[x<6?2:1];if((x===5||x===9)&&y===3)return CR[1];
      return CR[clamp(s,1,3)]});
    Object.assign(WD_C,{kitchencoat:CR,kitchenlegs:['#1c2a4a','#2f4468','#4a6488','#86a2c0'],kitchenclog:CU,kitchenred:TO});
    W0.tops.kitchencoat=top.rows;
    W0.outfits.grandchef={kitchenset:'grandchef',collar:'kitchen-c',tail:'kitchen-c',wide:'kitchen-c',top:'kitchencoat',topC:'kitchencoat',c:top.c,legs:'kitchenlegs',upper:'kitchenlegs',shoe:'kitchenclog',skirt:'kitchencoat',sleeve:5.2};

    const wrap=(name,key,f)=>{const old=W0[name];W0[name]=(K,W,...r)=>kind(W[key])?f(K,W,...r):old(K,W,...r)};
    wrap('collar','collar',K=>{const ph=beat(K.P),l=round(max(-1,min(2,lag(K.P)*.4)));
      soles(K,i=>i%3?WD[2]:WD[3],i=>i%3?WD[1]:WD[2]);
      // the neckerchief: a thick roll, a knot, two ends that blow back
      at(K,['.RRRRRRRR.','rTRRRRTRRr','.rrRRRRrr.'],{R:TO[2],T:TO[3],r:TO[1]},10,18,1);
      at(K,['RT.','rRT','.rR','..r'],{R:TO[2],T:TO[3],r:TO[1]},14-l,21,1);at(K,['TR','Rr','.r'],{R:TO[2],T:TO[3],r:TO[1]},18-round(l*.5),21+(ph%2),1);
      at(K,['TR','Rr'],{R:TO[2],T:'#ffd0b4',r:TO[1]},16,20,1)});

    // gingham, with a lace edge
    const ging=(a,b,s)=>{const p=md(a,6)<3,q=md(b,6)<3;return p&&q?TO[clamp(s-1,0,2)]:p||q?['#c8586a','#f08c84','#ffb09c','#ffc8b4'][s]:CR[clamp(s,1,3)]};
    // one tool of the crest; f(u along, v across) paints it
    const tool=(K,o,a,len,f)=>K.part(along(o,a,len,8,f),1);
    wrap('tail','tail',K0=>{const low=max(K0.P.near[1],K0.P.far[1])<0?99:37,K={...K0,part:(px,sep)=>K0.part(px.filter(q=>q[1]<=low&&q[0]>-16),sep)},{P,bx,by}=K,l=lag(P),ph=beat(P),w=[0,1,0,-1][ph],o=[13+bx,24+by];
      const wood=v=>v<-.4?WD[3]:v<.6?WD[2]:WD[1];
      // the tallest: a fork, straight up
      tool(K,o,-84+w,32,(u,v)=>{if(u<8)return null;if(u<21)return abs(v)<=1.1?(md(u,4)<1?CU[2]:v<0?TO[3]:TO[1]):null;if(u<25)return abs(v)<=3.6-max(0,23-u)*1.3?(v<-1?'#ffffff':v<1.6?ST[2]:ST[1]):null;return u<31&&abs(v)<=3.7&&md(v+3.7,2.8)<1.7?(v<-1?'#ffffff':v<1.6?ST[2]:ST[1]):null});
      // on the near side: a whisk, a wooden spoon
      tool(K,o,-113+w*.8,31,(u,v)=>{if(u<8)return null;if(u<17)return abs(v)<=1.2?(md(u,4)<1?CU[2]:v<0?TE[2]:TE[1]):null;const t=(u-16.4)/14,h=4.6*pow(sin(PI*pow(min(1,t),.72)),.7);if(t>1||abs(v)>h+.4)return null;return abs(abs(v)-h)<.85?(v<0?'#ffffff':ST[1]):abs(abs(v)-h*.42)<.55?ST[2]:null});
      tool(K,o,-141+w,30,(u,v)=>{if(u<8)return null;if(u<20.6)return abs(v)<=1.1?wood(v):null;const q=hyp((u-24.4)/5.4,v/4);return q>1?null:q<.62?(u+v<24?WD[1]:WD[2]):v-(u-24)*.4<-.4?WD[3]:WD[2]});
      // the ladle, held level: something in it is on fire
      {const a=-164+w*.6,e=[o[0]+cos(a*rad)*20,o[1]+sin(a*rad)*20+l*.3];tool(K,o,a,20,(u,v)=>u>7&&abs(v)<=1?(v<0?CU[1]:CU[3]):null);
        K.part(fire(e[0]-2,e[1]-.4,[[-1.8,4,7],[1.4,4,10],[3.6,2.6,5]],ph),1);
        K.part(W0.backTools.scan(e[0]-8,e[1]-1,e[0]+5,e[1]+6,(x,y)=>{const u=(x-e[0]+1.6)/5.4,v=(y-e[1])/4.6;return v<0||u*u+v*v>1?null:v<.2?CU[3]:u<-.35?CU[3]:u<.35?CU[2]:CU[1]}),1)}
      // the tablecloth
      cape(K,16.6,17,(u,v,s,x,y,d)=>{const a=(x-bx)*.95+(y-by)*.3+60+l*v,b=(y-by)*.95-(x-bx)*.3+60;if(v>.93)return md(x,3)===0?null:'#ffffff';if(v>.86)return md(x,3)===1?CR[1]:'#ffffff';return ging(a,b,s)});
      for(const[x,y,g]of[[[-12,2,1],[29,20,0]],[[-9,-2,0],[30,12,1]],[[-14,6,0],[27,24,0]],[[-7,-1,1],[29,16,0]]][ph])twinkle(K,x+bx,max(-13,y+by),g,['#ffffff',FL[2]])});

    // rolled cuffs, and a copper jelly mould for a shoulder plate
    wrap('sleeve','wide',(K,W,e,h)=>{const{bx,by,hx,hy}=K,ph=beat(K.P),face=px=>px.filter(([x,y])=>x<15+hx||x>24+hx||y<11+hy||y>16+hy);
      cuff(K,e,h,4.8,TO,2.4);
      const X=10.4+bx,Y=22.6+by;
      K.part(face(W0.backTools.scan(X-7,Y-7,X+7,Y+3,(x,y)=>{const v=(Y+1-y)/7.4,u=(x-X)/(6.2-max(0,v)*1.9);if(v<-.26||v>1||abs(u)>1||v>.8&&abs(u)>.72)return null;
        if(v<.06)return u<-.2?CU[3]:u<.6?CU[2]:CU[1];if(v<.2)return CU[0];const f=md(u*2+.5,1);return v>.84?'#fff0dc':f<.2?CU[1]:f<.42?(u<.3?'#fff0dc':CU[3]):CU[u>.4?1:2]})),1);
      K.part(face([[X-1,Y-7,FL[2]],[X,Y-7,FL[3]],[X+1,Y-7,FL[1]],[X,Y-8,ph%2?'#ffffff':FL[2]]].map(([x,y,c])=>[round(x),round(y),c])),1)});

    // a long apron, its pocket full of small things
    const skirt=W0.skirt;W0.skirt=(K,W)=>{if(W.kitchenset!=='grandchef')return skirt(K,W);const ph=beat(K.P);
      flare(K,8,(u,v,s,x,y,j,i)=>{if(u<.1&&j>1)return null;if(j===8)return TE[clamp(s,1,2)];if(j===6)return TE[clamp(s,1,2)];return u<.2||u>.94?CR[1]:CR[clamp(s,1,3)]},1);
      at(K,['.y...w.','yYy.w.w','.o..w.w','.o..www','.o...T.'],{y:WD[2],Y:WD[3],o:WD[1],w:ST[2],T:TE[1]},12,25+(ph===2?1:0),1);
      at(K,['RRRRRRR','rTrrrTr','rrrrrrr','.rrrrr.'],{R:TO[3],r:TO[2],T:'#ffd0b4'},12,29,1)};
  }

  // ================= the bubbling pot =================
  W0.hats.stewpot=W0.hat({clip:3},(S,n)=>{
    const cx=9.5,up=[.6,3,5,2][n],tilt=x=>round(up*max(0,x+1)/21);
    // what is in it: amber broth in the dark, seen under the lid, and somebody who looks out
    const broth=[];for(let x=0;x<=19;x++)for(let y=-3-tilt(x);y<=-1;y++)broth.push([x,y,y>-2?FL[3]:y===-2?FL[1]:'#4a1626']);S.part(broth);
    if(up>2)S.part([[11,-3,'#ffffff'],[12,-3,'#ffffff'],[11,-4,'#ffffff'],[12,-4,n===2?'#ffffff':INK],[12,-3,INK]]);
    // the lid: copper too, with a red knob
    const lid=[];for(let x=-1;x<=20;x++){const u=(x-cx)/10.6,h=4*sqrt(max(0,1-u*u));for(let j=0;j<=h;j++)lid.push([x,-2-j-tilt(x),j===0?(u<.3?'#fff0dc':CU[3]):j===1?CU[1]:u<-.1&&u>-.6&&j>h-1.3?'#ffffff':u<-.2?CU[3]:u<.35?CU[2]:CU[1]])}S.part(lid,1);
    const ky=-7-tilt(9);S.part([[8,ky,TO[3]],[9,ky,TO[2]],[10,ky,TO[2]],[11,ky,TO[1]],[8,ky-1,'#ffd0b4'],[9,ky-1,TO[3]],[10,ky-1,TO[2]],[11,ky-1,TO[1]]].filter(q=>q[1]>=-10),1);
    // the pot
    const pot=[];for(let y=-1;y<=6;y++)for(let x=-2;x<=21;x++){const u=(x-cx)/(y===-1?11.6:y>5?9.6:y>4?10.6:11);if(abs(u)>1)continue;
      const c=y===-1?(u<.1?'#fff0dc':u<.6?CU[3]:CU[2]):y===0?CU[0]:y===6?CU[0]:u<-.86?CU[1]:u<-.66?CU[2]:u<-.48?'#ffffff':u<-.3?CU[3]:u<.2?CU[2]:u<.5?CU[1]:u<.66?CU[3]:u<.86?CU[1]:CU[0];pot.push([x,y,c])}S.part(pot,1);
    // hammer marks, 
    S.part([[9,2],[11,4],[8,4]].map(([x,y])=>[x,y,CU[3]]));
    // handles: two loops; a red cloth is tied to the near one
    for(const s of[-1,1]){const X=cx+s*12.5;S.part([[X,1],[X+s*1.4,1],[X+s*2.4,2],[X+s*2.4,3],[X+s*1.4,4],[X,4]].map(([x,y],i)=>[round(x),round(y),i<2?CU[3]:i<4?CU[2]:CU[1]]),1)}
    S.put(['TRR','RTR','RRr','rR.','.r.'],{R:TO[2],T:'#ffe0c8',r:TO[1]},-6,4+(n%2),1);
    // a carrot, end up; its green is a small palm tree
    const c=[0,0,-1,-1][n];S.put(['G.g.G','.gGg.','.gg..'],{g:'#3f9a48',G:'#9ae070'},-1,-7+c,1).put(['.OO.','OYOo','OOOo','OYoo'],{O:'#ff9438',Y:'#ffd08a',o:'#d85c1c'},0,-4+c,1);
    S.part([-1,0,1,2,3,4].map(x=>[x,-1,'#fff0dc']),1);
    // an octopus arm comes over the edge, feels the outside, waves
    const OC=['#8c1c4a','#d83c5c','#ff7470','#ffc0a8'],P=[[[16,-1,2],[18,-5,1.9],[20.6,-3.4,1.7],[21,1,1.5],[19,3.6,1.2],[17.4,2,.8]],[[16,-1,2],[18,-5.6,1.9],[21,-5,1.6],[22,-1,1.4],[21,2.4,1.1],[19.2,2.4,.8]],[[16,-1,2],[18,-6,1.9],[21,-6.6,1.6],[22.4,-4,1.3],[21.4,-1.6,1],[19.8,-2.4,.7]],[[16,-1,2],[18,-5.6,1.9],[21,-5.4,1.6],[22.2,-2,1.4],[21.6,1,1.1],[19.8,1.6,.8]]][n];
    S.horn(P,OC,1);{const q=P.slice(1,5).map(([x,y])=>[x-1,y+1]);S.part(q.map(([x,y])=>[x,y,'#ffe6d8']))}
    // broth boils over
    for(const[x,l]of[[5,[1,2,3,2][n]],[6,[2,3,2,1][n]],[13,[2,1,2,3][n]]])for(let j=0;j<l;j++)S.part([[x,-1+j,j===l-1?FL[2]:FL[3]]]);
  },1);

  // ================= rice on the cheek =================
  {
    const{canvas,phase}=W0,pics=[];
    const make=n=>canvas(-8,-9,16,12,S=>{
      // warm cheeks, the near one round with food
      S.part([[-1,2],[0,2],[-1,3],[0,3],[5,3],[6,3]].map(([x,y])=>[x,y,'#ff9a90']));if(n%2)S.part([[-2,3,'#ff9a90'],[-1,2,'#ffc0b0']]);
      // a happy mouth, much too full: it chews
      if(n%2)S.put(['d..d','.dd.'],{d:'#a03448'},1,3);else S.put(['dddd','.Rr.'],{d:'#8c2038',R:'#e8606a',r:'#ff9494'},1,3);
      // the grain, and a second one at the corner of the mouth
      S.put(['.W','Wg'],{W:'#ffffff',g:'#e8d8cc'},-3,1,1);S.part([[5,4,'#ffffff']]);
      // it tastes like this
      if(n%2)S.part([[9,-3,'#ffffff'],[8,-3,FL[2]],[10,-3,FL[2]],[9,-4,FL[2]],[9,-2,FL[2]]]);else S.part([[9,-2,FL[2]]]);
    });
    W0.faces.ricecheek={...(pics[0]=make(0)),pose:P=>{const n=phase(P);return pics[n]||(pics[n]=make(n))}};
  }

  // ================= the giant lunch box =================
  {
    const{scan,lag,tick,cyc,star,along,string}=W0.backTools;
    W0.backs.bentobox=K=>{const{bx,by}=K,l=lag(K.P),T=cyc(tick(K),4),cx=round(max(-2.6,-2.4+bx*.7-l*.2)),Y=round(by*.95),W=11.4,top=round(9+Y+max(0,-by-5)*.8),b=[0,-1,0,1][T],h=[0,0,-1,-1][T];
      const P=(m,c,x,y,s=1)=>K.part(put(m,c,round(x),round(y)),s),ball=(x,y,rx,ry,r,f)=>K.part(scan(x-rx,y-ry,x+rx,y+ry,(i,j)=>{const u=(i-x)/rx,v=(j-y)/ry,d=u*u+v*v;if(d>1)return null;const L=-.5*u-.7*v,t=L>.5?3:L>-.12?2:L>-.6?1:0;return f&&f(i,j,u,v)||r[t]}),1);
      // the lid stands open behind
      K.part(scan(cx-14,-8+Y+max(0,-by-5),cx+13,top,(x,y)=>{const u=x-cx+(top-y)*.12,v=y-Y+8-max(0,-by-5);if(abs(u)>W||v<0||v<2&&abs(u)>W-2+v)return null;const e=min(W-abs(u),v);return e<1?(u<0?FL[3]:FL[2]):e<2?TO[1]:md(x*3+y*7,41)===0?FL[1]:u+v<4?'#4a2444':'#3a1a38'}),1);
      // at the back: broccoli, fried prawns with their tails up, a flag
      ball(cx-9.4,top-6.6+b*.5,4,3.6,['#1c6a44','#36984c','#6cc858','#c8f08a'],(i,j)=>md(i*3+j*5,7)===0?'#36984c':null);
      const FR=['#b05c1c','#e8982c','#ffc858','#fff0b0'],prawn=(x,y,a)=>{K.part(along([x,y],a,13,4,(u,v)=>{if(u<0||u>12.6)return null;if(u<8)return abs(v)<=2.4+.4*sin(u*2.3)?(md(round(u)*3+round(v)*5,7)===0?FR[3]:v<-.6?FR[2]:v<1.4?FR[1]:FR[0]):null;const w=.8+(u-8)*.75;return abs(v)<=w&&!(u>10.6&&abs(v)<(u-10.6)*.9)?(v<0?'#ff8a5c':'#e04c34'):null}),1)};
      prawn(cx+1,top+1,-84+b*2);prawn(cx+6.4,top+1,-66-b*2);
      K.part(string([cx-9,top-8],[cx-9,top-11],[cx-9,top-15],WD[3]),1);P(T%2?['TTTT.','RRRRR','TTTT.']:['TTT..','RRRRR','TTTTT'],{T:FL[2],R:'#ffffff'},cx-8,top-15);
      // in front: the rice ball, who is in charge
      const rx=cx-2.6,ry=top-4.4+h;K.part(scan(rx-7,ry-7,rx+7,ry+8,(x,y)=>{const v=(y-ry+6.4)/13,u=(x-rx)/(1.6+5.6*pow(max(0,min(1,v)),.8));if(v<0||v>1||abs(u)>1||v>.9&&abs(u)>.9)return null;if(v>.62&&abs(x-rx)<3)return IR[x<rx-1?2:1];return u<-.5?'#ffffff':u>.55?'#d8d0de':md(x*5+y*3,11)===0?'#e4dce4':'#fffaf2'}),1);
      K.part((T===3?[[-2,0],[-1,0],[2,0],[3,0]]:[[-2,-1],[-2,0],[2,-1],[2,0]]).map(([a,c])=>[round(rx)+a,round(ry)+c,INK]));K.part([[-3,1],[3,1]].map(([a,c])=>[round(rx)+a,round(ry)+c,'#ff9ca4']));K.part([[0,1,TO[1]]].map(([a,c,q])=>[round(rx)+a,round(ry)+c,q]));
      // a rolled omelette, a tomato, an octopus sausage that waves
      ball(cx+5,top-1.4,4.2,3.6,['#d88a1c','#ffc438','#ffe27a','#fff6c4'],(i,j,u,v)=>{const q=hyp(u,v),a=Math.atan2(v,u)/(2*PI);return md(q*2.2-a,1)<.3&&q<.95?'#e09a24':null});
      ball(cx+10,top-1,2.6,2.6,TO);K.part([[round(cx+10),top-4,'#5cb850'],[round(cx+9),top-3,'#3f9a48'],[round(cx+11),top-3,'#3f9a48']]);
      P(['.TRR.','TRRRr','RkRkr','RRRRr','rRrRr',T%2?'R.r.R':'.R.r.'],{T:'#ffc4a4',R:'#f8644c',r:'#c03438',k:INK},cx-11.6,top-6-(T===1?1:0));
      // three tiers of lacquer
      K.part(scan(cx-14,top,cx+13,32+Y,(x,y)=>{const j=y-top,k=min(2,floor(j/8)),v=j-k*8,u=x-cx,w=W+(v<2?.8:0)-(v>6?.6:0);if(j>24||abs(u)>w)return null;if(v===0)return u<2?FL[3]:FL[2];if(v===1)return CU[1];if(v>6)return TO[0];const e=u/W;return e<-.88?TO[1]:e<-.7?TO[3]:e<.2?TO[2]:e<.72?TO[1]:TO[0]}),1);
      // gold maple of the top tier: small flowers
      for(const[a,c]of[[-6,4],[7,5]])K.part([[0,0,FL[3]],[-1,0,FL[2]],[1,0,FL[2]],[0,-1,FL[2]],[0,1,FL[2]]].map(([p,q,z])=>[cx+a+p,top+c+q,z]));
      // the cloth: up from both corners, tied in the middle, waves of cream on teal
      const kx=cx-1,ky=top+12,cl=(x,y,s)=>{const a=md(x-cx+md(floor((y-ky)/4),2)*4,8),b=md(y-ky,4);return a===2&&b===2?'#fff4de':(a===1||a===3)&&b===2||a===2&&(b===1||b===3)?TE[3]:TE[s]};
      K.part(scan(cx-14,ky-6,cx+14,33+Y,(x,y)=>{const u=x-cx,j=y-ky;if(abs(u)>W+1.2-(y>30+Y?1.4:0)||y>32+Y)return null;const e=5.4-10.6*pow(abs(x-kx)/12.4,.85)+0;if(j<e&&j<8)return null;if(j<e+1&&j<8)return TE[3];return cl(x,y,u<-7?2:u<6?1:0)}),1);
      const lp=(s,q)=>K.part(scan(kx-13,ky-8,kx+13,ky+6,(x,y)=>{const u=(x-kx)*s,v=y-ky+1.4+u*.34*q;if(u<0||u>9.6)return null;const w=3.6*pow(sin(PI*min(1,u/9.9*.86+.1)),.7);if(abs(v)>w)return null;return abs(v)>w-.9&&v<0?TE[3]:v>w-1?TE[0]:u<4&&abs(v)<.7?TE[0]:v<0?TE[2]:TE[1]}),1);
      lp(-1,1+b*.2);lp(1,1-b*.2);
      for(const s of[-1,1])K.part(scan(kx-8,ky,kx+8,ky+9,(x,y)=>{const v=(y-ky)/8,u=(x-kx)*s-v*4.4+l*v*.5*s;return v>1||abs(u)>1+v*1.7||v>.8&&abs(u)<(v-.8)*9?null:u*s<-.4?TE[3]:TE[u*s<1?2:1]}),1);
      K.part(scan(kx-3,ky-3,kx+3,ky+3,(x,y)=>{const u=(x-kx)/2.8,v=(y-ky)/2.8;return u*u+v*v>1?null:u+v<-.5?TE[3]:u+v<.6?TE[2]:TE[0]}),1);
      const s=[[-14,-6],[9,-12],[-13,-11],[8,-8]][T];K.part(star(max(-14,cx+s[0]+2),max(-12,s[1]+Y),FL[2],0));
      // it is still warm
      K.part([[0,0],[1,-1],[1,-2],[0,-3]].map(([a,c],i)=>[cx+[3,-7,3,-7][T]+(T>1?1-a:a),max(-14,top-14+c-T%2),i<2?'#ffffff':'#e8e0f0']));
    };
  }

  // ================= the wok of fire =================
  {
    const{plot,beat,at,star,inside}=W0.armTools;
    HERO_ARMS.firewok={sweep:(k,t,x,y)=>{const c=md(x*5+y*3,31);return c===0||c===11?'#ffffff':c===5?'#7cd06a':c===20?'#ff8a70':k<.16+.1*sin(x*1.3)?FL[3]:k<.42+.1*sin(y*1.1)?FL[2]:k<.74?FL[1]:FL[0]},draw(K0){
      const n=beat(K0,4),P=K0.P,L=18,RX=8.6;
      let K=K0;{const lowY=31.4-K.hand[1];if(L*K.uy>lowY){const uy=max(-1,lowY/L);K={...K,uy,ux:sqrt(1-uy*uy)*(K.ux<0?-1:1)}}}
      const bk=max(0,K.hand[0]+K.ux*L-(50-RX))/max(.35,K.ux);const hi=min(5,max(0,-3.6-(K.hand[1]+K.uy*L))/max(.35,-K.uy));if(hi>0)K={...K,hand:[K.hand[0]-K.ux*hi,K.hand[1]-K.uy*hi]};if(bk>0)K={...K,hand:[K.hand[0]-K.ux*bk,K.hand[1]-K.uy*bk]};
      const[X,Y]=at(K,L,0),y0=Y-2;
      // the way it came is on fire
      if(P.slash){const big=P.slash.w>7;for(let i=0;i<(big?5:4);i++){const a=(big?-74+i*14:-50+i*15)*rad,x=16+P.body[0]+cos(a)*24.5,y=22+P.body[1]+sin(a)*24.5;K.part(fire(round(x),round(y)+5,[[-1.4,3,3+i*1.3],[1.6,3.4,4+i*1.6]],n+i,-13),1)}}
      // the fire comes out of it, and the rice goes up with it
      K.part(fire(X,y0+1,P.slash?[[-6,5,9],[-2,6,13],[2.4,6,15],[6,4.6,9]]:[[-5.4,4.6,8],[-1.6,6,13],[2.6,5.4,11],[6,3.6,6]],n,-13),1);
      plot((t,d)=>{if(t>=-9&&t<4.4&&abs(d)<=1.7)return[0,t<-7.6?CU[d<0?3:1]:md(t+d*.7,3)<1?TO[1]:d<-.5?TO[3]:d<.8?TO[2]:TO[1]];if(t>=4.4&&t<L-3&&abs(d)<=1.2)return[0,t<6?CU[2]:d<-.3?IR[3]:d<.7?IR[2]:IR[1]]},1)(K);
      const o=[];for(let y=-3;y<=8;y++)for(let x=-10;x<=10;x++){const v=y/2.6,u=x/RX,r=u*u+v*v; // the mouth: fried rice in the light of the fire
        if(r<=1&&y<=1){o.push([X+x,y0+y,r>.74?(y<0?IR[2]:null):md(x*3+y*5,7)===0?'#7cd06a':md(x*5+y*3,9)===0?'#ff7a5c':md(x+y*2,3)===0?FL[2]:'#fff4d0'])}
        if(y>=0){const a=u*u+(y/7.6)**2,e=2.6*sqrt(max(0,1-u*u));if(a<=1&&y>=e-.8)o.push([X+x,y0+y,y<e+.4?(u<.3?'#e0deF4'.toLowerCase():IR[3]):u<-.55&&a<.86?IR[2]:u<.1&&a<.5?IR[2]:a>.8&&u>.1?'#8a3420':IR[1]])}}
      K.part(o.filter(q=>q[2]),1);
      // light runs along the iron; a rivet
      K.part([[X-6,y0+3,IR[3]],[X-5,y0+4,IR[3]],[X-4,y0+5,IR[3]]]);
      // what flies: rice, a pea, a ring of leek, a prawn
      const up=P.slash?3:0,fly=[[-7,-9-n%2],[-3,-14+n%2],[3,-13-n%2],[7,-9+n%2],[9,-4-n%3],[-9,-4+n%2]].map(([a,b],i)=>[X+a,max(-13,y0+b-up),i]);
      for(const[x,y,i]of fly)K.part(inside(i===1?[[x,y,'#9ae070'],[x+1,y,'#4aa850'],[x,y+1,'#4aa850'],[x+1,y+1,'#3a8a48']]:i===3?[[x,y,'#ffc0a0'],[x+1,y,'#ff7a5c'],[x+1,y+1,'#ff7a5c'],[x,y+2,'#e04c34']]:[[x,y,'#ffffff'],[x+(i%2?1:0),y+(i%2?0:1),'#fff2d4']]))}};
    if(!HERO_WEAPONS.includes('firewok'))HERO_WEAPONS.push('firewok');
  }
})();
