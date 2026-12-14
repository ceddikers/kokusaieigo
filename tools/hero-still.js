// node tools/hero-still.js : art/hero-still.png, the character large with four colour mixes beside it.
const{heroPixels}=require('../js/hero-art.js'),png=require('./png.js');
const X0=20,Y0=16,W=36,H=42; // the part of the canvas the resting pose uses
const g=Array.from({length:H*3+6},()=>Array(W*5+4).fill(null));
const put=(look,X,Y,s)=>{const p=heroPixels(look);for(let y=0;y<H*s;y++)for(let x=0;x<W*s;x++){const c=(p[Y0+Math.floor(y/s)]||[])[X0+Math.floor(x/s)];if(c)g[Y+y][X+x]=c}};
put({},0,3,3);
[[1,'black'],[0,'gold'],[2,'black'],[3,'red']].forEach(([skin,hair],i)=>put({skin,hair},W*3+(i%2)*W,20+(i>>1)*(H+2),1));
png(__dirname+'/../art/hero-still.png',g,6,'#dcebf7');
