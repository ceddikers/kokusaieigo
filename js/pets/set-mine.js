'use strict';
// pets (see js/pets.js), The ember mine (12/23): gemmole
{
  const K=PET_KIT,W=PET_W,H=PET_H,S=Math.sin,PI=Math.PI,R=Math.round,max=Math.max,min=Math.min,abs=Math.abs,hyp=Math.hypot;
  const{px,oval,hopLift,hopSquash,cheerLift,cheerSquash,cheerAir,cheerFx}=K.more;

  // ---------- gem mole: a small round mole in a brass helmet. It digs, finds a gem, polishes it, falls in love with it, and puts it away ----------
  const FU=['#3c2a4a','#5e4668','#86688c','#b89cb8'],PK=['#b8506c','#ee8a98','#ffb8b8','#ffe4dc'],BR=['#7a4418','#c8821e','#fabf3c','#fff0a4'],SO=['#4a3038','#7a5248','#a87a5c','#d4aa7c'],INK='#241a30',
    GEMS=[['#0c6ca0','#26b8ea','#8af2ff','#ffffff'],['#b01848','#f4406c','#ff9cb0','#ffffff'],['#1c8a50','#3cd07c','#b0ffc8','#ffffff']];
  const gem=(g,x,y,c,big)=>K.put(g,big?['.aab.','awabb','ababc','.abc.','..c..']:['.ab.','awbc','.bc.'],{a:c[2],w:c[3],b:c[1],c:c[0]},R(x),R(y));
  const heap=(g,h)=>{for(let y=0;y<h;y++)for(let x=15;x<27;x++){const u=(x-20.6)/6,t=(y+.6)/h;if(abs(u)<=Math.sqrt(max(0,1-(1-t)*(1-t))))K.dot(g,x,H-h+y,y===0||x<18&&y<2?SO[3]:(x*3+y*5)%7===0?SO[3]:x<21?SO[2]:SO[1])}};
  // y: how far up; lean: forwards; arm: 0 down, 1 digging, 2 digging (other paw), 3 holds something to its face, 4 up; lamp: how bright
  const mole=({y=0,sq=0,lean=0,st='open',arm=0,lamp=1,held=null,heldAt=[0,0],nose=0,back,fx,front})=>{
    const g=K.blank();if(back)back(g);const cx=11,by=H-7-y-sq*-.6,rx=7.4+sq*.6,ry=6.2-sq*.8,hx=13+lean,hy=H-10-y+sq*1.2+lean*.35;
    // the little tail, feet
    px(g,[[3,H-5-y],[2,H-6-y]],PK[1]);px(g,[[2,H-7-y]],PK[2]);
    for(const x of[8,14])px(g,[[x,H-1-y],[x+1,H-1-y],[x+2,H-1-y]],PK[1]),K.dot(g,x+2,H-1-y,PK[2]);
    oval(g,cx,by,rx,ry,FU);oval(g,cx+2.4,by+1.4,4.6,4.6,[FU[1],FU[2],FU[3],'#dcc8d8']); // body, and a paler tummy
    // velvet: short strokes
    px(g,[[5,R(by-1)],[6,R(by+2)],[5,R(by+3)]],FU[3]);px(g,[[8,R(by+4)],[6,R(by+5)]],FU[0]);
    // the far paw
    const paw=(x,q,f)=>{oval(g,x,q,2.7,2.5,f?[PK[0],PK[0],PK[1],PK[2]]:PK);px(g,[[R(x+1),R(q+1.6)],[R(x-.6),R(q+2)],[R(x+2),R(q)]],'#fff4e4')};
    const far=[[18,H-6],[21,H-4],[18.6,H-8],[19.4,H-9],[23.4,H-14],[21.6,H-18]][arm],near=[[13,H-5],[17,H-7],[20,H-3.4],[15,H-7.6],[3.6,H-13],[14.6,H-18.4]][arm];
    if(arm<4)paw(far[0]+lean*.5,far[1]-y,1);
    // the head: a long snout with a big pink nose
    oval(g,hx,hy,7,5.6,FU);oval(g,hx+5,hy+1.8,4.6,3.2,[FU[1],FU[2],FU[3],FU[3]]);
    oval(g,hx+9.4+nose*.5,hy+.8,2.2,2,PK);K.dot(g,hx+9+nose*.5,hy,'#ffffff');
    px(g,[[hx+7,hy+3.4],[hx+9,hy+3.8]],FU[0]);
    // small eyes: it hardly sees, and loves what shines
    const ex=R(hx+2.6),ey=R(hy-.4);if(st==='shut')px(g,[[ex-1,ey+1],[ex,ey+2],[ex+1,ey+1]],INK);else if(st==='happy')px(g,[[ex-1,ey+1],[ex,ey],[ex+1,ey+1]],INK);else if(st==='wow'){px(g,[[ex,ey-1],[ex+1,ey-1],[ex-1,ey],[ex,ey],[ex+1,ey],[ex+2,ey],[ex-1,ey+1],[ex,ey+1],[ex+1,ey+1],[ex+2,ey+1],[ex,ey+2],[ex+1,ey+2]],INK);px(g,[[ex,ey-1],[ex,ey]],'#ffffff');K.dot(g,ex+1,ey+1,'#7aeeff')}else{px(g,[[ex,ey],[ex+1,ey],[ex,ey+1],[ex+1,ey+1]],INK);K.dot(g,ex,ey,'#ffffff')}
    px(g,[[ex-1,ey+3],[ex,ey+3]],'#e88aa0');const m=R(hx+4.6),q=R(hy+4);if(st==='happy'||st==='wow')px(g,[[m,q],[m+1,q]],'#8a2848');else px(g,[[m,q]],FU[0]);
    // the helmet: brass, a rib along the top, a brim, and the lamp
    for(let j=-7;j<=-1;j++)for(let i=-8;i<=9;i++){const u=(i+.5)/6.8,v=(j+1.5)/5.4,d=u*u+v*v;if(j===-1){if(i>=-7&&i<=8)K.dot(g,hx+i,hy+j-2,i<0?BR[3]:i<5?BR[2]:BR[1]);continue}if(d>1)continue;const s=u*.6+v*.7;K.dot(g,hx+i,hy+j-2,abs(i+1-v*-1)<1&&j<-2?BR[3]:s<-.75?BR[3]:s<-.05?BR[2]:s<.4?BR[1]:BR[0])}
    for(let i=-7;i<=8;i++)K.dot(g,hx+i,hy-2,BR[i<3?1:0]);
    const lx=R(hx+4),ly=R(hy-6.6);for(const[a,b,c]of[[0,0,'#4c5878'],[1,0,'#4c5878'],[2,0,'#8797b4'],[0,1,'#8797b4'],[0,2,'#4c5878'],[1,3,'#4c5878'],[2,3,'#29304a']])K.dot(g,lx+a,ly+b,c);
    px(g,[[lx+1,ly+1],[lx+2,ly+1],[lx+1,ly+2],[lx+2,ly+2]],lamp?'#fffbe0':'#ffcf5a');px(g,[[lx+3,ly+1],[lx+3,ly+2]],lamp?'#ffe678':'#c8821e');
    if(front)front(g);
    if(held)gem(g,near[0]+heldAt[0],near[1]-y+heldAt[1],held,1);
    paw(near[0]+lean*.5,near[1]-y,0);if(arm>3)paw(far[0]+lean*.5,far[1]-y,0);
    K.outline(g).forEach((r,j)=>r.forEach((c,i)=>{g[j][i]=c}));
    // the light of the lamp: little dashes, no outline
    if(lamp>1)for(const[a,b]of[[5,0],[6,-1],[5,2],[6,3],[7,1]])if(!((g[ly+b]||[])[lx+a]))K.dot(g,lx+a,ly+b,'#ffe678');
    if(fx)fx(g);return g};
  const star=(g,x,y,k)=>{if(k%8<2)K.dot(g,x,y,'#ffffff');else if(k%8<6){K.dot(g,x,y,'#ffffff');px(g,[[x-1,y],[x+1,y],[x,y-1],[x,y+1]],'#9af4ff')}};
  PETS.gemmole={draw(m,k){
    if(m==='hop')return mole({y:hopLift(k)*.8,sq:hopSquash(k),arm:k<6?0:1,lean:k<6?1:0,nose:k%6<3?1:0});
    if(m==='cheer'){const air=cheerAir(k);return mole({y:cheerLift(k)*.7,sq:cheerSquash(k),st:air?'happy':'open',arm:air?4:0,lamp:air?2:1,fx:g=>{cheerFx(g,k,22,3);if(air)gem(g,1,3-((k-3)%14>6?1:0),GEMS[1])}})}
    k%=144;const c=GEMS[0];
    // it sniffs, and looks about
    if(k<20)return mole({nose:k%8<4?1:0,st:k>=12&&k<15?'shut':'open',lean:k>14?1:0});
    // it digs: earth flies back over its shoulder
    if(k<56){const t=k-20,a=(t>>2)%2,h=min(5,1+(t>>3));return mole({arm:1+a,lean:2,sq:a?.4:0,nose:a,st:'open',back:g=>heap(g,h),fx:g=>{for(let i=0;i<4;i++){const u=((t+i*4)%16)/16,x=17-u*(17+i*1.4),y=H-6-S(u*PI)*(11+i*2);if(u>.05&&x>1&&y>1)K.dot(g,x,y,SO[i%2?3:2]),i%2||K.dot(g,x+1,y,SO[1])}}})}
    // there! something shines in the heap
    if(k<68){const t=k-56;return mole({arm:0,st:'wow',lamp:2,sq:t<3?-.6:0,y:t<4?1:0,back:g=>{heap(g,5);gem(g,20,H-9,c,1)},fx:g=>star(g,24,H-11,t)})}
    // it polishes it, round and round
    if(k<104){const t=k-68,a=S(t*PI/4);return mole({arm:3,held:c,heldAt:[3,-2.6],st:t%18<9?'open':'shut',nose:0,sq:a*.25,back:g=>heap(g,max(1,5-(t>>1))),front:null,fx:g=>{const x=R(19.4+a*1.6),y=H-9+R(S(t*PI/4+1.6));px(g,[[x,y],[x+1,y],[x,y+1],[x+1,y+1],[x-1,y+1]],'#fff4e4');px(g,[[x+1,y+1]],'#e0b8a8');if(t>16)star(g,24,H-11,t)}})}
    // held up in the light of the lamp: how beautiful
    if(k<130){const t=k-104;return mole({arm:5,st:'happy',lamp:2,fx:g=>{gem(g,16,(t%12<6?0:1),c,1);star(g,24,2,t);star(g,12,2,t+4);if(t>4)px(g,[[2,8-(t>>3)],[4,8-(t>>3)],[1,9-(t>>3)],[2,9-(t>>3)],[3,9-(t>>3)],[4,9-(t>>3)],[5,9-(t>>3)],[2,10-(t>>3)],[3,10-(t>>3)],[4,10-(t>>3)],[3,11-(t>>3)]],'#ff6a8a')}})}
    // under the helmet with it
    const t=k-130;return mole({arm:t<8?5:0,st:t<8?'shut':'open',sq:t>=8&&t<11?.6:0,fx:g=>{if(t<5)gem(g,16-t*.4,1+t*.5,c)}})}};
}
