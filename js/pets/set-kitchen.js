'use strict';
// pets (see js/pets.js), The giant's kitchen (12/23): chefmouse
{
  const K=PET_KIT,H=PET_H,S=Math.sin,PI=Math.PI,R=Math.round,max=Math.max;
  const{BLUSH,oval,px,eye,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx}=K.more;

  // ---------- chefmouse: stirs, tastes, thinks, adds salt; and then it is right ----------
  const MF=['#7c5a6c','#aa8894','#d8bfc0','#f8ece6'],EA=['#d8707c','#ff9ea4','#ffc8c4'],HT=['#b8a4b4','#e4d6dc','#fffaf2','#ffffff'],CU=['#5e1e24','#b24a36','#f08c5e','#ffcaa4'],TO=['#84142a','#cc2c30','#f4583e','#ffa07c'],FL=['#e8481c','#ff8c24','#ffc944','#fff6c4'],CH=['#d08418','#ffbe38','#ffe07c','#fff4b8'],WD=['#8a5230','#c8885a','#f0c088'],INK='#33203a';
  // arm: 0 stirring (stir: where the spoon is), 1 the spoon at the mouth, 2 the salt held over the pot
  const mouse=({lift=0,sq=0,st='open',look=0,arm=0,stir=1,puff=0,hat=0,ear=0,boil=0,tail=0,shake=0,jump=0,fx})=>{
    const g=K.blank(),o=-lift,cx=9.6,cy=13.2+o+sq*.6;
    // cheese, too good to put down for long
    {const j=jump?-1:0;for(let y=17;y<H;y++)for(let x=0;x<7;x++){if(y<20&&x<(20-y)*2-1)continue;K.dot(g,x,y+j,y===17||y<20&&x<=(20-y)*2?CH[3]:y<20?CH[2]:CH[1])}px(g,[[2,21+j],[5,20+j],[4,23+j],[1,23+j]],CH[0]);px(g,[[0,20+j],[1,20+j],[2,20+j],[3,20+j],[4,20+j],[5,20+j]].filter(p=>p[0]!==5),CH[3])}
    // the tail curls up behind
    px(g,[[4,21+o],[3,20+o],[2,19+o-tail],[2,18+o-tail],[2,17+o-tail],[3,16+o-tail]],EA[1]);
    // body: a white jacket, copper buttons, a red neckerchief; pink feet
    for(const x of[7,11])px(g,[[x,H-1+o],[x+1,H-1+o],[x+2,H-1+o]],EA[1]);
    oval(g,cx+.2,19.6+o,4.6+sq*.4,3.6,HT);px(g,[[11,19+o],[11,21+o],[13,19+o],[13,21+o]],CU[1]);
    // ears, round as plates
    const ey0=R(cy-6.2-ear*.6);
    oval(g,14.8,ey0+1.8,2.9,3,MF);oval(g,15,ey0+2,1.6,1.8,[EA[0],EA[0],EA[1],EA[1]]);
    oval(g,3.6-ear*.4,ey0+2,3.4,3.6,MF);oval(g,3.5-ear*.4,ey0+2.2,2,2.2,[EA[0],EA[1],EA[1],EA[2]]);
    // the head: a nose that is always first
    oval(g,cx,cy,6.3+sq*.5,4.9-sq*.4,MF);oval(g,cx+4.4,cy+1.4,3.6,2.8,['#d8bfc0','#f8ece6','#fff8f2','#ffffff']);
    const X=R(cx+look*.6),ey=R(cy-1.6);
    K.dot(g,R(cx+7.4),R(cy+.2),'#ff6c88');K.dot(g,R(cx+6.4),R(cy-.2),'#ff9cac');
    eye(g,X-1,ey-1,st,3,'#7a4a3a');eye(g,X+4,ey-1,st,3,'#7a4a3a');px(g,[[X-2,ey+2],[X-1,ey+2]],BLUSH);
    if(st==='happy')px(g,[[X+3,ey+3],[X+4,ey+3],[X+3,ey+4]],'#a83a50');else px(g,[[X+3,ey+3],[X+4,ey+4]].slice(0,arm===1?1:2),'#8a4a5c');
    // neckerchief
    for(let i=0;i<8;i++)K.dot(g,6+i,17+o+(i>1&&i<6?1:0),TO[i<3?3:i<6?2:1]);px(g,[[12,18+o],[13,18+o],[13,19+o]],TO[2]);K.dot(g,12,19+o,TO[1]);
    // the tall hat leans when he thinks
    const hx=9-hat,hy=R(cy-5.4);oval(g,hx-2.2,hy-3.4-puff,3,2.6,HT);oval(g,hx+3.4,hy-3.2-puff,2.8,2.5,HT);oval(g,hx+.6,hy-4.4-puff,3.4,2.5,HT);
    for(let y=hy-2-puff;y<=hy;y++)for(let x=6;x<13;x++)K.dot(g,x-(y<hy?hat:0),y,y===hy?(x<8?TO[3]:x<11?TO[2]:TO[1]):x===8||x===11?HT[1]:x<8?'#ffffff':HT[2]);
    // the copper pot on its little fire
    for(let y=16;y<22;y++)for(let x=18;x<27;x++){if(y>19&&(x===18||x===26))continue;K.dot(g,x,y,y===16?(x<22?'#fff0dc':CU[3]):y===17?CU[1]:x===19?'#fff0dc':x===20?CU[3]:x<23?CU[2]:x<25?CU[1]:CU[0])}
    px(g,[[27,18],[27,19]],CU[1]);px(g,[[19,15],[20,15],[21,15],[22,15],[23,15],[24,15],[25,15]],FL[1]);px(g,[[20+boil%3*2,14],[21+(boil+1)%3*2,15]],FL[3]);
    for(let x=19;x<26;x++){const h=(x*3+boil)%4;K.dot(g,x,23,h===0?FL[0]:FL[1]);K.dot(g,x,22,h<2?FL[2]:FL[1])}
    // arms: the spoon, or the salt
    const sy=R(18.4+o);
    if(arm===2){const y=9+(shake?1:0);px(g,[[21,y],[22,y],[23,y],[21,y+1],[22,y+1],[23,y+1]],'#ffffff');px(g,[[23,y],[23,y+1]],HT[1]);px(g,[[21,y+2],[22,y+2],[23,y+2]],'#98a4c0');px(g,[[21,y-1],[22,y-1],[23,y-1]],'#4cc4b0');px(g,[[14,sy-1],[15,sy-2],[16,sy-3],[17,sy-4]],HT[2]);px(g,[[14,sy],[15,sy-1],[16,sy-2],[17,sy-3]],HT[1]);px(g,[[18,sy-5],[19,sy-6],[18,sy-6],[19,sy-7],[20,sy-7]],MF[2])}
    else if(arm===1){px(g,[[14,sy],[15,sy],[16,sy-1]],HT[2]);px(g,[[14,sy+1],[15,sy+1]],HT[1]);px(g,[[17,sy-2],[17,sy-1]],MF[2]);px(g,[[21,sy+1],[20,sy],[19,sy-1],[18,sy-2]],WD[1]);px(g,[[17,sy-3],[16,sy-4],[17,sy-4]],WD[2]);K.dot(g,16,sy-4,FL[2])}
    else{const q=R(stir),y=12;px(g,[[14,sy],[15,sy-1],[16,sy-2]],HT[2]);px(g,[[14,sy+1],[15,sy],[16,sy-1]],HT[1]);px(g,[[18+q,y-3],[18+q,y-2],[19+q,y-1],[19+q,y],[20+q,y+1],[20+q,y+2]],WD[1]);px(g,[[18+q,y-4]],WD[2]);px(g,[[17+q,y+1],[18+q,y+1],[17+q,y+2]],MF[2])}
    if(fx)fx(g);return K.outline(g)};
  const steam=(g,k)=>{for(const[x,p]of[[21,0],[24,14]]){const t=(k+p)%28;if(t<18)px(g,[[x+S(t*.5),13-t*.6]],t<9?'#ffffff':'#dfe4f4')}};
  PETS.chefmouse={draw(m,k){
    if(m==='hop')return mouse({lift:R(hopLift(k)*.5),sq:hopSquash(k)*.6,ear:k>2&&k<9?1:0,puff:k>6&&k<10?1:0,jump:k>3&&k<9,stir:1,boil:k>>1,tail:(k>>2)%2,fx:g=>steam(g,k)});
    if(m==='cheer'){const air=cheerAir(k);return mouse({lift:R(cheerLift(k)*.4),sq:cheerSquash(k)*.7,st:air?'happy':'open',ear:air?1:0,jump:air,stir:air?1+(k>>1)%2:1,boil:k>>1,tail:(k>>1)%2,fx:g=>cheerFx(g,k,21,7)})}
    k%=144;const b=k>>2,br=S(2*PI*k/36)*.25;
    if(k<44)return mouse({sq:br,stir:S(k*PI/11)*1.2+1.5,boil:b,tail:(k>>3)%2,st:k===20||k===21?'shut':'open',look:1,fx:g=>steam(g,k)}); // stir
    if(k<60)return mouse({sq:br,arm:1,st:k>=50?'shut':'open',look:1,boil:b,fx:g=>steam(g,k)}); // taste
    if(k<78)return mouse({sq:br,arm:1,hat:1,look:-1,ear:k>70?1:0,boil:b,tail:(k>>2)%2,fx:g=>{steam(g,k);px(g,[[19,8],[21,7],[23,6]].slice(0,1+((k-60)>>2)),'#ffffff')}}); // hm.
    if(k<104)return mouse({sq:br,arm:2,shake:(k>>1)%2,look:1,boil:b,fx:g=>{for(let i=0;i<4;i++){const t=(k+i*3)%8;if(k-t>78)px(g,[[21+i%3,12+t*.5]],'#ffffff')}}}); // salt
    const t=k-104;return mouse({sq:t<4?.5:br,arm:0,stir:1,st:t<34?'happy':'open',ear:t<20&&(t>>2)%2?1:0,puff:t<4?1:0,boil:b,jump:t<4,fx:g=>{const y=11-(t>>2);if(t<28)px(g,[[22,y],[23,y-1],[24,y],[23,y+1]],FL[2]),K.dot(g,23,y,'#ffffff');if(t>4&&t<30)px(g,[[26,y+3],[20,y+4]],FL[3]);if(t>24)steam(g,k)}})}}; // yes!
}
