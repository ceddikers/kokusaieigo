// node tools/hero-options.js OUTDIR : art/hero-options.png (every choice, labelled) and OUTDIR/hair-strip.png (each hairstyle in key poses).
const path=require('path'),fs=require('fs'),{execFileSync}=require('child_process');
const A=require('../js/hero-art.js'),png=require('./png.js'),out=process.argv[2],BG='#eef4fb',S=4;
const CX=17,CY=8,CW=46,CH=50,LH=9,HEAD=12; // crop of one character, label height, row title height
const rows=[
  ['Hairstyle',Object.keys(A.HERO_HAIR).map(k=>[k,{style:k}])],
  ['Hair colour',Object.keys(A.HERO_COLOURS.hair).map(k=>[k,{hair:k}])],
  ['Skin and eyes',[...[0,1,2,3].map(k=>['skin '+(k+1),{skin:k,hair:'black'}]),...Object.keys(A.HERO_COLOURS.eyes).map(k=>[k+' eyes',{eyes:k}])]],
  ['Outfit, and some mixes',[...Object.keys(A.HERO_OUTFITS).map(k=>[k,{outfit:k}]),['mix 1',{outfit:'uniform',style:'ponytail',hair:'black'}],['mix 2',{outfit:'wizard',style:'long',hair:'silver',eyes:'violet'}],['mix 3',{outfit:'uniform',style:'curly',hair:'black',skin:2}],['mix 4',{outfit:'wizard',style:'spiky',hair:'blue',skin:1}],['mix 5',{style:'bob',hair:'pink',eyes:'green'}]]],
];
const RH=CH+LH+HEAD,g=Array.from({length:RH*rows.length+4},()=>Array(CW*8+8).fill(null)),text=[];
const put=(G,p,X,Y)=>{for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){const c=(p[CY+y]||[])[CX+x];if(c)G[Y+y][X+x]=c}};
rows.forEach(([title,list],j)=>{text.push([title,4,RH*j+3,30]);list.forEach(([n,l],i)=>{put(g,A.heroPixels(l),4+i*CW,RH*j+HEAD);text.push([n,4+i*CW+6,RH*j+HEAD+CH+1,22])})});
const raw=path.join(out,'options-raw.png');png(raw,g,S,BG);
const vf=text.map(([t,x,y,z])=>`drawtext=fontfile='C\\:/Windows/Fonts/segoeuib.ttf':text='${t}':x=${x*S}:y=${y*S}+26-ascent:fontsize=${z}:fontcolor=0x24324a`).join(',');
execFileSync('ffmpeg',['-y','-loglevel','error','-i',raw,'-vf',vf,path.join(__dirname,'../art/hero-options.png')]);
// check sheet: every hairstyle and outfit through the poses that move most
const M=A.HERO_MOVES,poses=[M.idle[0],M.attack[1],M.attack[2],M.attack[5],M.hurt[0],M.victory[2],M.victory[5]].map(x=>x[0]),outfits=Object.keys(A.HERO_OUTFITS);
const k=Object.keys(A.HERO_HAIR),h=Array.from({length:A.HERO_H*k.length},()=>Array(A.HERO_W*poses.length).fill(null));
k.forEach((s,j)=>poses.forEach((p,i)=>A.heroPixels({style:s,outfit:outfits[j%3]},p).forEach((r,y)=>r.forEach((c,x)=>{if(c)h[j*A.HERO_H+y][i*A.HERO_W+x]=c}))));
png(path.join(out,'hair-strip.png'),h,3,'#dcebf7');
