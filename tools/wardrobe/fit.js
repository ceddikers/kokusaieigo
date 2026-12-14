// node tools/wardrobe/fit.js OUTDIR : every accessory (down) on every hairstyle (across), close up, for checking that they line up
const A=require('../../js/hero-art.js'),png=require('../png.js'),path=require('path'),W=globalThis.WARDROBE,st=Object.keys(A.HERO_HAIR),hc=['brown','gold','black','pink','silver','blue'];
const sheet=(name,list,x0,y0,w,h,base)=>{const g=Array.from({length:h*list.length},()=>Array(w*6).fill(null));list.forEach((l,j)=>st.forEach((style,i)=>A.heroPixels({outfit:'uniform',style,hair:hc[i],...base,...l}).forEach((r,y)=>{if(y>=y0&&y<y0+h)for(let x=0;x<w;x++)g[j*h+y-y0][i*w+x]=r[x+x0]})));png(path.join(process.argv[2],name),g,7,'#1f3370')};
const H=Object.keys(W.hats).map(hat=>({hat}));
sheet('fit-hats1.png',H.slice(0,5),16,2,30,34);sheet('fit-hats2.png',H.slice(5),16,2,30,34);
sheet('fit-faces.png',Object.keys(W.faces).map(face=>({face})),20,14,26,24);
sheet('fit-backs.png',Object.keys(W.backs).map(back=>({back})),11,12,34,46);
