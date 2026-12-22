'use strict';
// shop pieces, the ten worlds (js/unlocks.js prices them): hats, plotted with the tools of js/wear/hats3.js.
// The hair fills columns 1 to 17 from row 1; the eyes are at columns 11 and 14, rows 9 to 11, so nothing hangs lower than row 8 in front.
(()=>{
  const{hat}=WARDROBE,round=Math.round,floor=Math.floor,abs=Math.abs,sin=Math.sin,cos=Math.cos,hyp=Math.hypot,PI=Math.PI,mod=(a,b)=>(a%b+b)%b;
  const GOLD=['#80511c','#c08428','#f0bd48','#ffe99a'];
  // every pixel of a box where f(x,y) gives a colour
  const fill=(S,x0,y0,x1,y1,f,sep)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=f(x,y);if(c)o.push([x,y,c])}return S.part(o,sep)};
  const spark=(S,x,y,c,big)=>S.part([[x,y,'#ffffff'],...(big?[[x-1,y,c],[x+1,y,c],[x,y-1,c],[x,y+1,c]]:[])]);

  Object.assign(WARDROBE.hats,{
    // a custard pudding on its plate: caramel running down, cream and a cherry on top. It wobbles
    puddinghat:hat({clip:3},(S,n)=>{
      const sh=[0,.9,0,-.9][n],Y=['#c9822a','#eeb040','#ffd766','#fff0ac'],K=['#451a10','#7c3214','#b3591e','#f0a852'],W=['#a9b2cb','#dfe6f2','#ffffff'];
      fill(S,-2,1,20,3,(x,y)=>{const a=[9,11,9][y-1];return abs(x-9)>a?null:y===3?W[0]:y===2?(abs(x-9)>8&&x<9?W[2]:(x+20)%4<2?'#6fa8e0':W[1]):W[2]}); // the plate
      fill(S,-1,-5,19,2,(x,y)=>{const t=(y+5)/7,c=9+sh*(1-t)*1.3,w=5.9+t*2.4-(y===-5?.7:0),u=(x-c)/w;if(abs(u)>1)return null;
        const drip=-2.6+[1.8,.2,2.6,.6,0,1.6,3.4,.8,.2,2.2][mod(round(x-sh),10)]*.95;
        if(y<drip)return u<-.72&&y>-5?K[3]:y===-5?(abs(u+.35)<.25?K[3]:K[2]):y<drip-1.2?K[u<.4?1:0]:K[u<.5?1:0];
        return Y[u<-.78?2:u<-.45?3:u<.35?2:u<.78?1:0]},1);
      S.part([[4+round(sh*.4),-1,'#ffffff'],[4+round(sh*.3),0,'#fffbe0'],[4+round(sh*.7),-3,'#ffd9a0']]);
      const c=round(sh*1.4);
      S.put(['...ww...','..wwWs..','.wwwwws.','wwWwwWss'],{w:'#ffffff',W:'#fff6ea',s:'#dcc8d8'},5+c,-8,1);
      S.put(['....g','...g.','.rrr.','rRrrd','rrrdd','.dd..'],{r:'#e0243c',R:'#ffc0c0',d:'#9a1230',g:'#4f9a3c'},7+c,-12+1,1);
    },1),

    // a fat white candle in a violet dish, worn like a top hat. Its flame is a small ghost, and it is having a good time
    candlehat:hat({clip:3},(S,n)=>{
      const V=['#2c1a56','#54329a','#8558d6','#c29cff'],W=['#9c8fb8','#cfc4e0','#f3ebf2','#ffffff'];
      S.part([[-3,2],[-4,1],[-5,1],[-6,2],[-6,3],[-5,4],[-4,4],[-3,4]].map(([x,y],i)=>[x,y,V[i<4?3:1]])); // the ring to carry it by
      fill(S,-2,3,20,5,(x,y)=>{const a=[11,10,7.6][y-3];return abs(x-9)>a?null:y===3?V[x<12?3:2]:V[x<4?3:x<12?2:x<16?1:0]},1);
      S.part([[1,4,GOLD[3]],[5,4,GOLD[3]],[9,4,GOLD[3]],[13,4,GOLD[2]],[17,4,GOLD[1]]]);
      // the wax: a straight column, three fat drips on it
      fill(S,4,-4,14,3,(x,y)=>{const u=x-9;return y===-4?(abs(u)>4.4?null:abs(u)<3?'#ffd878':'#fff6dc'):u<-3?W[3]:u<1?W[2]:u<4?W[1]:W[0]},1);
      for(const[x,y1]of[[3,1],[8,0],[13,2]]){S.part(Array.from({length:y1+4},(_,j)=>[[x,-3+j,W[3]],[x+1,-3+j,W[x>10?2:3]],[x+2,-3+j,W[x>10?0:1]]]).flat());S.part([[x,y1+1,W[2]],[x+1,y1+1,W[1]],[x+2,y1+1,W[0]]])}
      // the ghost: a round head that ends in a flickering tip, with two little arms
      S.put([['....m....','...mMm...','..mMWWm..','.MWkWkWM.','bMWkWkWMb','.MWpoWpM.','..MWWWM..'],
              ['.....m...','....Mm...','..mMWWm.b','.MWkWkWMb','bMWkWkWM.','.MWpoWpM.','..MWWWM..'],
              ['...m.....','...mMm...','..mWWMm..','.MWkWkWM.','bMWkWkWMb','.MWpoWpM.','..MWWWM..'],
              ['...m.....','...mM....','b.mWWMm..','bMWkWkWM.','.MWkWkWMb','.MWpoWpM.','..MWWWM..']][n],
        {W:'#ffffff',M:'#b4f8f2',m:'#6fe0ea',b:'#a4f2ee',k:'#2a2450',p:'#ffa3c0',o:'#6a4a90'},5,-10,1);
      if(n%2)S.part([[2,-7,'#9ff4ee'],[16,-6,'#9ff4ee']]);else S.part([[1,-5,'#9ff4ee'],[16,-8,'#c4a4ff']]);
    },1),

    // the head of a friendly triceratops: the frill stands up behind, three horns point the way
    trikehat:hat({clip:3},S=>{
      const G=['#1c5a58','#2c8c7c','#4fbf9a','#94e8bc'],F=['#a83a2c','#e8693c','#ffa04e','#ffd48a'],H=['#a8865c','#e6cc9a','#fff3d2','#ffffff'];
      // the frill: a shield with a scalloped rim and a sun-coloured pattern
      fill(S,-8,-10,14,12,(x,y)=>{const dx=x-6.4,dy=y-2.5,a=Math.atan2(dy,dx),r=hyp(dx/1.02,dy);if(y>3&&x>4)return null;const R=11.3+abs(sin(a*4.5))*1.5-(y>3?(y-3)*.32:0);if(r>R)return null;
        const lit=-dx*.6-dy*.8;if(r>R-1.7)return H[lit>3?2:lit>-4?1:0];if(r>R-3)return G[lit>2?2:1];const k=mod(a*4.5/PI+.5,1);return r>6.2&&r<9.3&&abs(k-.5)<.3-(r-6.2)*.05?F[lit>2?3:2]:F[lit>3?2:lit>-5?1:0]},1);
      // far horn, head, near horn
      S.horn([[14,-3,1.7],[17.6,-6,1.4],[20.6,-9.6,.5]],H,1);
      S.ball(11,2,8.6,7.2,G,1,(x,y,t)=>y>3?null:t);
      fill(S,15,-2,23,4,(x,y)=>{const top=-1.6+Math.max(0,x-19)*.75;if(y<top||y>3+(x>18?.6:0)-(x>21?1:0)||x>22.4)return null;return x>19.6?(y<top+1?H[2]:y<3?H[1]:H[0]):y<top+1?G[3]:y<2?G[2]:G[1]},1);
      S.part([[18,2,G[0]],[17,3,G[0]],[16,3,G[0]],[19,1,G[0]],[18,-1,G[0]]]); // mouth, nostril
      S.horn([[18,-1,1.4],[18.8,-3,1],[19.6,-4.6,.5]],H,1);
      S.horn([[9.4,-3,2],[12.4,-6.4,1.6],[14.6,-10,.6]],H,1);
      S.put(['.GG.','kwwk','kwkk','kkkb','.kk.'],{k:'#1c1a30',w:'#ffffff',b:'#7a7ac0',G:G[3]},11,-3);
      S.part([[14,2,'#ff9a8c'],[15,2,'#ff9a8c'],[5,0,G[3]],[6,1,G[3]],[4,2,G[3]],[7,-1,G[3]]]);
    }),

    // a box of light from an old game: LV UP! in fat gold letters, a star behind it, and sparks going up
    levelup:hat({clip:3},(S,n)=>{
      const L={L:['X..','X..','X..','X..','XXX'],V:['X...X','X...X','.X.X.','.X.X.','..X..'],U:['X.X','X.X','X.X','X.X','XXX'],P:['XXX','X.X','XXX','X..','X..'],'!':['X','X','X','.','X']};
      const C=['#ffffff','#fff2a0','#ffd43a','#ffab24','#ff8a3a'],B=['#1a1450','#2c2488','#4840c0'];
      for(let i=0;i<8;i++){const t=mod(i*3+n*2,8),x=[-5,22,-3,20,0,17,-7,23][i],y=-1-t*1.2;S.part((t<5?[[0,0],[1,0],[0,1],[1,1]]:[[0,0]]).map(([a,b])=>[x+a,round(y)+b,['#6ff4ff','#ff8fd8','#a4ff8a','#ffe45c'][i%4]]))}
      const sh=n===1||n===2; // the star shines a little brighter every other picture
      S.put(['.....X.....','....YXX....','....YXX....','YYYYYXXXXXo','.YYYXXXXXo.','..YXXXXXo..','..XXXXXXo..','.XXXX.Xooo.'],{Y:'#fffbd0',X:sh?'#ffe25a':'#ffce36',o:'#f0921c'},3.5,-11,1);
      // the box, its rim cyan
      fill(S,-2,-4,20,4,(x,y)=>{const e=(x===-2||x===20)&&(y===-4||y===4);if(e)return null;if(x===-2||x===20||y===-4||y===4)return y===-4||x===-2?'#a8fbff':'#38b8e8';return y<-1?B[1]:B[0]},1);
      let x=-1;[...'LV UP!'].forEach((c,i)=>{if(c===' ')return;const h=mod(i-n*1.6,6)<1.5?-1:0;S.part(L[c].flatMap((r,j)=>[...r].flatMap((q,k)=>q==='X'?[[x+k+1,-2+h+j,C[j]]]:[])));x+=L[c][0].length+1});
    },1),

    // a small shrine gate in the snow. A white fox has moved in
    toriihat:hat({clip:3},(S,n)=>{
      const R=['#7a1420','#c2281f','#f04a2c','#ff8c62'],K=['#171624','#2c2b44','#565a86'],sw=[0,1,0,-1][n];
      fill(S,-1,1,19,4,(x,y)=>{const e=y===1?1:y===4?1:0;if(x<e-1||x>19-e)return null;return y===4?'#5c6078':y===3?(x+1)%5===0?'#5c6078':'#8a90aa':y===2?(x*7)%11<3?'#cfdcf0':'#eef4fc':'#ffffff'}); // snow on stone
      for(const x of[0,16])fill(S,x,-6,x+2,2,(X,y)=>y>0?K[X===x?2:1]:R[X===x?3:X===x+1?2:1],1);
      fill(S,3,-4,15,1,(x,y)=>y<-2?'#1c1840':y<-1?'#2a2258':y<1?'#4a2f74':'#ffffff'); // evening behind it
      fill(S,-2,-6,20,-5,(x,y)=>R[y===-6?3:1],1); // the lower beam
      // the great beam: black on top, its ends turned up
      fill(S,-4,-10,22,-7,(x,y)=>{const e=Math.pow(abs(x-9)/13,3)*1.4,t=y+7.6+e;return t<-1.5||t>1?null:t<-.3?K[2]:t<.3?K[1]:R[x<9?3:2]},1);
      S.put(['GG','gk','gk'],{G:GOLD[3],g:GOLD[2],k:'#6a2a10'},8.5,-7,1);
      // the straw rope with its paper streamers
      S.part(Array.from({length:13},(_,i)=>[3+i,-4+(i>2&&i<10?1:0),i%2?'#c49a4a':'#f4dc94']));
      for(const x of[4,14])S.part([[x,-3],[x+(sw>0?1:0),-2],[x+(sw>0?0:x<9?-1:1),-1]].map(([a,b])=>[a,b,'#ffffff']));
      // the fox: he blinks, and his ears go up when he hears you
      S.put(['w.....w','wp...pw','wwwwwww',n===3?'wrrwrrw':'wkwwwkw','cwwwwwc','.wwkww.','..rrr..'],{w:'#ffffff',p:'#ff9fb0',c:'#ffd0d0',k:'#2a2036',r:'#e8343a'},6,-3,1);
      S.part([[9,3,GOLD[3]],[13,2,'#ffffff'],[13,1,'#ffffff'],[14,1-(n%2),'#ffd8b8']]);
    },1),

    // a crown that is a castle of ice: snow on the roofs, flags in the wind, a light in every window
    snowcastle:hat({clip:3},(S,n)=>{
      const I=['#3b78bc','#74b4e6','#b4e4fb','#f0fcff'],B=['#2c2f8a','#4d5ccc','#8096f4','#c4d0ff'],Q=['#ffcf4a','#fff0a0'],f=n%2;
      const tower=(x0,w,top,roof)=>{fill(S,x0,top,x0+w-1,2,(x,y)=>I[x===x0?3:x<x0+w*.55?2:x<x0+w-1?1:0],1);fill(S,x0-1,top,x0+w,top,(x)=>I[x<x0+w*.5?3:2]);
        fill(S,x0-1,top-roof,x0+w,top-1,(x,y)=>{const c=x0+(w-1)/2,h=(y-top+roof+1)/roof*(w/2+.6);return abs(x-c)>h?null:y===top-roof?'#ffffff':x-c<-h*.35?'#ffffff':x-c<h*.35?B[2]:B[1]},1)};
      const flag=(x,y,c)=>{S.part([[x,y,GOLD[2]],[x,y+1,GOLD[2]]]);S.part((f?[[1,0],[2,0],[1,1]]:[[1,0],[2,1],[1,1]]).map(([a,b])=>[x+a,y+b,c]))};
      tower(4,3,-4,3);tower(12,3,-4,3);
      tower(7,5,-5,4);flag(9,-10,'#ff5c8a');
      tower(-1,4,-2,4);tower(16,4,-2,4);flag(1,-7,'#ffd84a');flag(18,-7,'#5fe0d0');
      // the wall in front, with a gate
      fill(S,0,-1,18,3,(x,y)=>y===-1?(x%3===2?null:'#ffffff'):y===3?I[x<9?1:0]:(x*5+y*3)%13===0?I[3]:I[x<6?3:x<13?2:1],1);
      S.put(['.kk.','kook','kook'],{k:B[0],o:Q[1]},7.5,1);
      [[1,-1],[1,1],[17,-1],[17,1],[9,-3],[8,-3],[10,-3],[5,-3],[13,-3],[4,1],[14,1]].forEach(([x,y],i)=>S.part([[x,y,(i*3+n)%5===0?Q[1]:Q[0]],[x,y+1,i<7&&i!==4?'#f59a2e':null]]));
      if(n===1)spark(S,3,-8,'#a8ecff',1);if(n===3)spark(S,15,-8,'#a8ecff',1);
    },1),

    // a tall crest, gelled into one stiff wall of hair with a jagged edge, dyed from red at the front to violet at the back; a light runs through it
    mohawk:hat({fit:1},(S,n)=>{
      const C=[['#8a0f2c','#d81e3c','#ff5a50','#ffb8a4'],['#a03410','#f4601c','#ff9440','#ffd8a0'],['#a86c08','#f8ac18','#ffd848','#fff8c8'],['#4c7c10','#8cc824','#c8f05c','#f4ffcc'],['#12703c','#24b45c','#70ec94','#d8ffdc'],['#0c6494','#18a4dc','#70e0fc','#dcfcff'],['#1c3ca4','#3c6cf0','#84acff','#dce8ff'],['#48189a','#8038dc','#b884ff','#ecd8ff']];
      const cx=9.4,cy=11,A0=-46,A1=-160,N=7,st=(A0-A1)/N;
      fill(S,-8,-10,20,9,(x,y)=>{const dx=x-cx,dy=y-cy,r=hyp(dx,dy);let a=Math.atan2(dy,dx)*180/PI;if(a>60)a-=360;const p=(A0-a)/(A0-A1)-Math.max(0,r-9)*.012;if(p<0||p>=1||r<7.6)return null; // it leans back
        const q=p*N,f=q-floor(q),top=17+4.4*Math.sin(PI*Math.min(1,p*.86+.22)),R=top-3.6*(f<.3?1-f/.3:(f-.3)/.7);if(r>R)return null; // one solid wall: only its edge is jagged
        const i=floor(p*7.99),strand=mod(p*21+(r-9)*.05,1),c=C[i];let k=strand<.36?1:2;if(r<9.4)k=0;else if(r>R-1.3)k=3;if(mod(p*8-n*2-r*.08,8)<1.1)k=3;return c[k]},0);
    },1),

    // a small cherry tree in full bloom on a green hill, and a blue bird that likes it
    blossomtree:hat({clip:3},(S,n)=>{
      const B=['#4a2834','#7a4840','#a86c4c','#d0a070'],P=['#c4508a','#f083b2','#ffb4d2','#ffe0ec'],G=['#1f5c38','#2f8a44','#5cb856','#a4e078'];
      S.ball(9,5,10.4,6.4,G,0,(x,y,t)=>y>3?null:mod(x*5+y*3,7)===0&&t<3?t+1:t); // the hill
      S.part([[2,1,'#ffffff'],[5,2,'#ffe27a'],[15,2,'#ffffff'],[4,0,'#ffc0d8'],[13,1,'#ffe27a'],[17,3,'#ffc0d8'],[1,3,'#ffe27a']]);
      S.horn([[9,.8,2],[9.2,-1,1.3],[8.6,-3.4,1.2],[8,-6,1]],B,1);S.horn([[9,-2,1.3],[12.4,-3.4,1.1],[14,-6,.8]],B,0);S.horn([[10,-1.4,1],[14,-1.6,.8],[19,-1,.6]],B,0);
      const puff=(x,y,a,b)=>S.ball(x,y,a,b,P,1);
      puff(2.4,-5,3.8,2.8);puff(15,-5.4,4.4,3);puff(11.6,-7,4.6,3.2);puff(5.8,-7,4.8,3.3);puff(8.8,-5.8,4,2.4);
      for(const[x,y]of[[4,-8],[9,-8],[14,-7],[1,-5],[7,-6],[12,-5],[17,-5]])S.part([[x,y,'#ffd04a'],[x-1,y,'#ffffff'],[x+1,y,'#ffffff'],[x,y-1,'#ffffff'],[x,y+1,'#ffffff']]);
      // the bird on its branch
      const h=[0,0,1,0][n];S.put(['...bb.','..bBBk','bbBBBBy','.bbWWB.','...WW..'],{b:'#1f5cc0',B:'#4f9cf4',W:'#ffe6cc',k:'#14142a',y:'#ffb52e'},15,-5+h,1);
      // petals on the wind
      [[-3,-1],[22,3],[-5,6],[2,-2]].forEach(([x,y],i)=>{const t=mod(n+i*2,4),X=round(x-t*.8),Y=round(y+t*1.3);if(i===3&&t>1)return;S.part([[X,Y,P[3]],[X+1,Y+(t%2),P[1]]])});
    },1),

    // a steam engine at full speed: black boiler, red wheels, brass bands and puffs of white smoke
    locohat:hat({clip:3},(S,n)=>{
      const K=['#12131f','#262a3e','#454c68','#8490b0'],R=['#7a1420','#c02430','#ee4a40','#ff9478'],puff=(x,y,r)=>S.ball(x,y,r,r*.9,['#9aa4c4','#cdd6ea','#f6f9ff','#ffffff'],1);
      // smoke, rolling back over the roof and growing as it goes
      for(let i=2;i>=0;i--){const t=i+n/4,x=15.4-t*5.4;puff(x,-8.1+Math.min(.6,t*.2),1.1+t*.5)}
      // the cab
      fill(S,-3,-4,4,2,(x,y)=>x<-2?null:R[x===-2?3:x<2?2:1],1);fill(S,-4,-6,5,-4,(x,y)=>y===-6?(x>-4&&x<5?K[3]:null):y===-5?K[1]:null,1);
      S.put(['yyyy','oyyY','ooyy'],{y:'#ffe27a',Y:'#ffffff',o:'#ffb03a'},0,-3,1);S.part([[-1,1,GOLD[2]],[0,1,GOLD[2]],[1,1,GOLD[2]],[2,1,GOLD[2]],[3,1,GOLD[2]]]);
      // boiler with brass bands, dome and chimney
      fill(S,5,-3,18,2,(x,y)=>{const t=(y+3)/5,band=x===8||x===13;return band?GOLD[t<.2?3:t<.6?2:1]:K[t<.2?3:t<.45?2:t<.85?1:0]},1);
      S.ball(10.6,-3,2,2,GOLD,1,(x,y,t)=>y>-3?null:t);
      fill(S,14,-7,18,-3,(x,y)=>{const w=y<-5?2:1;return abs(x-16)>w?null:y===-7?GOLD[x<16?3:1]:y===-6?R[x<16?3:x<17?2:1]:K[x<16?3:x<17?2:0]},1);
      // the round front, its lamp
      fill(S,18,-5,21,3,(x,y)=>{const u=(x-18)/3.4,v=(y+.6)/3.6;return u*u+v*v>1?null:v*v+u*u>.72?R[y<0?3:1]:K[y<0?2:1]},1);
      S.ball(21.2,-1.2,1.6,1.6,['#ff9c1e','#ffd84a','#fff6b8','#ffffff'],1);
      if(n%2)S.part([[23,-2,'#fff0a0'],[24,-3,'#fff0a0'],[23,0,'#fff0a0'],[24,1,'#fff0a0']]);
      // running board, wheels, rod and cow-catcher
      fill(S,-3,3,21,3,x=>R[x<8?3:2],1);S.part([[19,4],[20,4],[21,4],[22,4],[20,5],[21,5],[22,5],[23,5],[21,6],[22,6],[23,6]].map(([x,y])=>[x,y,GOLD[y<5?3:y<6?2:1]]),1);
      for(const x of[1,7,13]){S.ball(x+.5,5,2.6,2.6,R,1,(X,Y,t,u,v)=>u*u+v*v>.62?K[v<0?2:1]:t);S.part([[x,5,GOLD[3]],[x+1,5,GOLD[2]]])}
      const ry=5+[-1,0,1,0][n],rx=[0,1,0,-1][n];S.part(Array.from({length:14},(_,i)=>[1+rx+i,ry,'#c4cce0']));
    },1),

    // the sun itself, as a crown: a burning disc with rays and jewels turns slowly behind it
    suncrown:hat({clip:3},(S,n)=>{
      const F=['#a8580c','#e08a14','#ffb722','#ffd94e','#fff2a4','#ffffff'],cx=9,cy=.4,X=1.4,T=n*9;
      const J=[['#a81238','#ff3a62','#ffb0c0'],['#0c5aa8','#2fa4ff','#b8ecff'],['#0c7a4a','#2fd888','#c0ffd8'],['#5a1ca8','#a85cff','#e4c8ff']];
      fill(S,-8,-10,24,9,(x,y)=>{const dx=(x-cx)/X,dy=y-cy,r=hyp(dx,dy),a=mod(Math.atan2(dy,dx)*180/PI-T,36)-18;if(y>3&&x>-1&&x<20)return null;
        if(r<6)return r<4.4?'#ff8a1e':'#ffab2e'; // the disc, seen between the points of the crown
        if(r<7.3)return r>6.7?F[1]:F[4];
        const w=abs(a)*PI/180*r,k=(11.4-r)/4;if(k>0&&w<k*2)return a<0?(w<k*.9?F[5]:F[4]):w<k*.9?F[3]:F[2]; // long rays, lit on one side
        const v=(18-abs(a))*PI/180*r,s=(9.3-r)/2;return s>0&&v<s*1.1?F[1]:null},0);
      for(let i=0;i<10;i++){const a=(i*36+18+T)*PI/180,x=round(cx+cos(a)*6.6*X),y=round(cy+sin(a)*6.6);if(y>4||y>1&&x>0&&x<19)continue;const j=J[i%4];S.part([[x,y,j[1]],[x-1,y,j[2]],[x,y+1,j[0]],[x-1,y+1,j[1]]],1)}
      // the crown: five points, each with a pearl, and the great sun stone in the middle
      S.put([
        '........w........',
        'w...w..YYY..w...w',
        'Y..YYy.YYy.YYy..y',
        'YY.YYyYYyyYYyy.yy',
        'YYYYyyYyyyyyyoyyo',
        'YWbyyWryyWryybyoO',
        'oyyyyyyyyyyyyyyoO',
        'YWYYYYYYYYyyyyyyo',
        '.OOOOOOOOOOOOOOO.'],{Y:F[4],y:F[3],o:F[2],O:F[0],w:'#ffffff',W:'#ffffff',b:J[1][1],r:J[0][1]},1,-4,1);
      S.put(['.oOOo.','oOWYOo','OWYYOr','OYYOor','oOOorR','.orrR.'],{W:'#ffffff',Y:'#ffe27a',O:'#ffb02e',o:'#f87a1e',r:'#d8481a',R:'#a82a1a'},6.5,-2,1);
      [[-6,-7],[24,-6],[1,-9],[18,-9]].forEach(([x,y],i)=>{const t=mod(n+i,4);if(t===0)spark(S,x,y,F[4],1);else if(t===1)spark(S,x,y,F[4])});
    },1),

  });
})();
