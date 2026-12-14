// node tools/wardrobe/sheet.js OUTDIR : every new piece on the character, labelled, and strips of every move for checking
const path=require('path'),{execFileSync}=require('child_process'),A=require('../../js/hero-art.js'),png=require('../png.js'),out=process.argv[2];
const W=globalThis.WARDROBE,BG='#1f3370',S=4,CX=9,CW=56,CH=58,LH=8,HEAD=11;
const hairs=['brown','black','gold','pink','black','silver','blue','brown','red','green'],styles=['bob','short','ponytail','long','curly','spiky'];
const NAMES={catears:'Cat ears',bunny:'Bunny ears',bow:'Big ribbon',catphones:'Cat headphones',beret:'Beret',halo:'Angel halo',flowers:'Flower crown',horns:'Little horns',foxmask:'Festival fox mask',glasses:'Glasses',shades:'Sunglasses',hearts:'Heart glasses',stars:'Star sticker',angel:'Angel wings',devil:'Little devil wings',butterfly:'Butterfly wings',cattail:'Cat tail',foxtail:'Ice fox tail',backpack:'Backpack and bear',sailor:'Sailor uniform',gakuran:'Gakuran',hoodie:'Big hoodie',jersey:'Gym jersey',kimono:'New Year kimono',dino:'Dinosaur pyjamas',shiba:'Shiba pyjamas'};
const row=(part,base)=>Object.keys(W[part]).map((k,i)=>[NAMES[k],{style:styles[i%6],hair:hairs[i%10],skin:i%4===3?1:i%7===4?2:0,...base,[{hats:'hat',faces:'face',backs:'back',outfits:'outfit'}[part]]:k}]);
const rows=[['Clothes',row('outfits')],['Ears and hats',row('hats',{outfit:'uniform'})],['Wings, tails and bags',row('backs',{outfit:'uniform'})],['Glasses and stickers',row('faces',{outfit:'uniform'})]];
module.exports={NAMES,rows};
if(require.main===module){
const cols=9,RH=CH+LH+HEAD,g=Array.from({length:RH*rows.length+2},()=>Array(CW*cols+4).fill(null)),text=[];
rows.forEach(([t,l],j)=>{text.push([t,4,RH*j+2,30]);l.forEach(([n,look],i)=>{A.heroPixels(look).forEach((r,y)=>{for(let x=0;x<CW;x++)if(r[CX+x])g[RH*j+HEAD+y][2+i*CW+x]=r[CX+x]});text.push([n,2+i*CW+6,RH*j+HEAD+CH+1,20])})});
const raw=path.join(out,'wardrobe-raw.png');png(raw,g,S,BG);
execFileSync('ffmpeg',['-y','-loglevel','error','-i',raw,'-vf',text.map(([t,x,y,z])=>`drawtext=fontfile='C\\:/Windows/Fonts/segoeuib.ttf':text='${t}':x=${x*S}:y=${y*S}+24-ascent:fontsize=${z}:fontcolor=white`).join(','),path.join(out,'wardrobe.png')]);
const M=A.HERO_MOVES,poses=[M.idle[0],M.attack[1],M.attack[2],M.attack[3],M.attack[6],M.hurt[0],M.hurt[1],M.victory[0],M.victory[2],M.victory[4]].map(x=>x[0]);
for(const[t,l]of rows){const h=Array.from({length:58*l.length},()=>Array(72*10).fill(null));l.forEach(([,k],j)=>poses.forEach((p,i)=>A.heroPixels(k,p).forEach((r,y)=>r.forEach((c,x)=>{if(c)h[j*58+y][i*72+x]=c}))));png(path.join(out,'strip-'+t.split(' ')[0].replace(',','')+'.png'),h,2,BG)}
}
