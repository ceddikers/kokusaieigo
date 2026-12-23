'use strict';
// pets (see js/pets.js), Moon palace (the fourth collection, 12/23): moonrabbit
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,PI=Math.PI,R=Math.round,F=Math.floor,max=Math.max,min=Math.min,abs=Math.abs;
  const{fill,ell,oval,px,eye,heart,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx,twinkle}=K.more;

  // ---------- moonrabbit: a rabbit of moonlight with a mallet as big as itself. It pounds, it stretches the rice cake, it has some for you ----------
  const FUR=['#9aa2d8','#d2d8f6','#f6f8ff','#ffffff'],EAR=['#e08ab0','#ffc4da'],WOOD=['#5e3a2a','#94603e','#c68e58','#f0c88c'],GOLD=['#a87424','#f0cc6c','#fff4c0'],MOCHI=['#d8d4ea','#fff8ee','#ffffff'],VEST=['#262c6c','#4450a8','#7c8cdc'];
  // arm: how high the mallet is (0 on the rice, 1 up behind the ears), or null when the paws are busy; pull: how far the rice is stretched; give: 0 to 1, a rice cake held out
  const moonrabbit=({lift=0,sq=0,st='open',arm=1,pull=0,give=0,mlift=null,ear=0,look=0,dent=0,tail=0,legs=0,shoulder=0,fx})=>{
    const g=K.blank(),o=-lift,m=-(mlift===null?lift:mlift),hx=9+look*.5,hy=11.8+o+sq*.6,by=19.4+o+sq*.4;
    const line=(x0,y0,x1,y1,f)=>{const n=max(1,R(max(abs(x1-x0),abs(y1-y0))));for(let i=0;i<=n;i++)f(R(x0+(x1-x0)*i/n),R(y0+(y1-y0)*i/n),i/n)};
    // the mortar: a cut log on a foot, two gold bands, the rice cake in it like a small moon
    const mx=21.5,my=H-8+m;
    for(let y=0;y<8;y++){const w=y<4?5:y===4?4:y===5?3.4:y===6?4:4.6;for(let x=-5;x<=5;x++){if(abs(x+.5)>w)continue;const u=(x+.5)/w;K.dot(g,mx+x,my+y,y===2?GOLD[u<-.2?2:u<.5?1:0]:WOOD[u<-.55?3:u<.1?2:u<.65?1:0])}}
    for(let x=-4;x<=3;x++)K.dot(g,mx+x,my,'#4a2c22');
    const top=my-(dent?0:1);for(let y=0;y<3;y++){const w=y===0?2.2:3.6;for(let x=-4;x<=4;x++)if(abs(x+.5)<=w&&!(dent&&y===0))K.dot(g,mx+x,top-1+y,x<-1?MOCHI[2]:x<2?MOCHI[1]:MOCHI[0])}
    if(shoulder){line(13,by-1,3,hy-5,(x,y)=>K.dot(g,x,y,WOOD[2]));for(let i=-3;i<=3;i++)for(let k=-2;k<=1;k++)for(const q of[0,.5])K.dot(g,3+i*.75+k*.7+q,hy-5.4-i*.7+k*.75+q,abs(i)===2?GOLD[k<0?2:1]:k<0?WOOD[3]:k<1?WOOD[2]:WOOD[1])} // the mallet carried behind the head
    // tail and body, a small night-blue coat with a gold hem
    oval(g,3.4-tail*.4,by+1.6,2,2,FUR);
    fill(g,ell(9,by,5,4.6-sq*.3),9,by,5,4.8,FUR);fill(g,(X,Y)=>ell(9,by-.4,4.9,4.2)(X,Y)&&Y<by+2&&Y>by-4,9,by-1,5.4,4,[VEST[0],VEST[0],VEST[1],VEST[2]]);
    for(let x=5;x<=13;x++)K.dot(g,x,by+2,GOLD[x<10?2:1]);
    for(const[x,d]of[[5,legs],[10,-legs]]){px(g,[[x+d,H-1+o],[x+1+d,H-1+o],[x+2+d,H-1+o],[x+3+d,H-1+o]],FUR[1]);px(g,[[x+d,H-2+o],[x+1+d,H-2+o],[x+2+d,H-2+o]],FUR[3])}
    // the far ear, the near ear: long, one of them folds
    const earAt=(x,h,lean,fold)=>{for(let i=0;i<h;i++){const t=i/h,X=x+lean*t*3,Y=hy-4.6-i+(fold&&i>h-3?2*(i-h+3):0),w=i<1||i===h-1?1:1.5;for(let k=-1;k<=1;k++)if(abs(k)<=w-.4)K.dot(g,X+k+(fold&&i>h-3?1:0),Y,k===0&&i>0&&i<h-1?EAR[t<.5?0:1]:k<0?FUR[3]:FUR[1])}};
    earAt(hx+2.2,7,.5+ear*.5,0);earAt(hx-2.4,7,-.5-ear*.6,ear>.5);
    // the head
    oval(g,hx,hy,6,5.2-sq*.2,FUR);
    const L=R(hx-2.6)+look,Q=R(hx+1.4)+look,ey=R(hy-1.6);eye(g,L,ey,st,3,'#7c4a9c');eye(g,Q,ey,st,3,'#7c4a9c');px(g,[[L-1,ey+3],[Q+2,ey+3]],'#ffb0cc');
    const n=R(hx-.4)+look;K.dot(g,n,ey+2,'#e8789c');if(st==='happy'){px(g,[[n-1,ey+3],[n+1,ey+3],[n,ey+4]],'#b0506c');K.dot(g,n,ey+3,'#ff9ab4')}else px(g,[[n-1,ey+3],[n+1,ey+3]],'#b8708c');
    // a crescent on its brow
    const cy=R(hy-4);px(g,[[n,cy],[n+1,cy+1],[n,cy+1]],GOLD[1]);K.dot(g,n+1,cy,'#ffffff');
    // paws and what is in them
    if(shoulder){oval(g,13.6,by-1,1.8,1.6,FUR);oval(g,11.6,by+.4,1.7,1.5,FUR)}else if(arm!==null){
      const px0=13.4,py0=by-1.4,a=(6-arm*70)*PI/180,len=9.4,X=px0+len*Math.cos(a)*(arm<.2?.86:.8),Y=py0-1+len*S(a)*(arm<.2?.4:1);
      line(px0-1,py0,X,Y,(x,y,t)=>{K.dot(g,x,y,WOOD[2]);});
      const c=Math.cos(a),d=S(a);for(let i=-3;i<=3;i++)for(let k=-2;k<=1;k++){const x=X+c*k-d*i,y=Y+d*k+c*i;for(const[p,q]of[[0,0],[.5,.5]])K.dot(g,x+p,y+q,abs(i)===2?GOLD[k<0?2:1]:k<0?WOOD[3]:k<1?WOOD[2]:WOOD[1])}
      oval(g,px0-.4,py0+.4,1.7,1.6,FUR);oval(g,px0+1.6+(arm<.5?1:0),py0-.6,1.6,1.5,FUR);
    }else if(pull>0){
      // it leans in and pulls: a soft white band from the mortar up to both paws
      const x1=mx-.6-pull*3.6,y1=my-1-pull*10.6;line(mx,my-1,x1,y1,(x,y,t)=>{const w=t<.2||t>.85?1.6:1.1-pull*.3;for(let k=-2;k<=2;k++)if(abs(k)<=w)K.dot(g,x+k,y,k<0?MOCHI[2]:k<1?MOCHI[1]:MOCHI[0])});
      line(12,by-2,x1-1.6,y1+1,(x,y)=>{K.dot(g,x,y,FUR[3]);K.dot(g,x,y+1,FUR[1])});oval(g,x1-1,y1+.4,1.7,1.5,FUR);
    }else{
      // the finished cake on both paws, steaming, for whoever is looking
      const x=14.4+give*3.4,y=by-1.8-give*5.4;line(11.6,by-1,x,y+1,(a,b)=>{K.dot(g,a,b,FUR[3]);K.dot(g,a,b+1,FUR[1])});oval(g,x+1.4,y-1.4,3.9,3.3,['#6c62a4','#6c62a4','#6c62a4','#6c62a4']);oval(g,x+1.4,y-1.6,3,2.4,['#d8d4ea','#fff4e4','#ffffff','#ffffff']);px(g,[[x+1,y-2],[x+2,y-2]],'#ffc4da');oval(g,x+.6,y+1,1.8,1.4,FUR);
    }
    if(fx)fx(g);return K.outline(g)};
  const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
  PETS.moonrabbit={draw(m,k){
    if(m==='hop')return moonrabbit({lift:hopLift(k),sq:hopSquash(k),mlift:R(2.4*S(PI*((k+9)%12)/12)),ear:k>=3&&k<9?.4:0,legs:k<6?1:-1,arm:1,shoulder:1,tail:k<6?1:0});
    if(m==='cheer'){const air=cheerAir(k);return moonrabbit({lift:R(cheerLift(k)*.45),sq:cheerSquash(k),mlift:air?R(2*S(PI*(k-3)/13)):0,st:air?'happy':'open',arm:null,give:air?1:.4,ear:air?.4:0,tail:(k>>1)%2,fx:g=>cheerFx(g,k,21,3)})}
    k%=120;let p={};
    if(k<56){const q=k%14,a=q<7?ease(q/6):q<9?1:q<10?.45:0;p={arm:a,dent:q>=10&&q<13?1:0,sq:q>=10&&q<12?.7:q>=5&&q<9?-.3:0,st:q>=9&&q<12?'happy':'open',ear:q>=10&&q<12?.5:0,fx:g=>{if(q>=10&&q<13)for(const[x,y]of[[16,-1],[26,-1],[17,-3],[25,-3]])K.dot(g,x+(x<20?-1:1)*(q-10)*.5,H-9+y-(q-10),q<12?'#fff4c0':'#c8d8ff')}}} // pound, four times
    else if(k<84){const t=k-56,s=t<14?ease(t/12):t<20?1-.12*S((t-14)*PI/3):t<24?1-ease((t-19)/5):0;p=t<24?{arm:null,pull:max(.08,s),look:1,st:t>=8&&t<22?'happy':'open',sq:-s*.4,ear:s*.4}:{arm:null,give:0,sq:.4}} // pull it long
    else{const t=k-84,s=ease(t/7)*(1-ease((t-28)/6));p={arm:null,give:s,st:t>=9&&t<27?((t>>2)%4===3?'open':'happy'):'open',look:s>.5?1:0,ear:t>=12&&t<15||t>=19&&t<22?.7:0,tail:(t>>2)%2,fx:g=>{if(t>=9&&t<28)heart(g,22,4-((t-9)>>3))}}} // and here you are
    const g=moonrabbit(p);twinkle(g,k,[[25,3,0],[1,8,30],[26,11,64]],['#fff4c0'],60);return g}};
}
