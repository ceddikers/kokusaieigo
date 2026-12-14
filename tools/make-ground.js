// node tools/make-ground.js : draws the ground of the four rooms into art/ground-0.png ... so that phones need not work it out (it takes them
// seconds). Run it again after any change to ground(), sky() or the places in js/square-art.js; tools/test-square.js notices when it was forgotten.
const z=require('zlib'),fs=require('fs'),path=require('path'),{SquareArt}=require('../js/square-art.js');
const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0}),crc=b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^c>>>8;return~c>>>0};
const chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),l=Buffer.alloc(4),e=Buffer.alloc(4);l.writeUInt32BE(d.length);e.writeUInt32BE(crc(b));return Buffer.concat([l,b,e])};
const file=n=>path.join(__dirname,'../art/ground-'+n+'.png');
function parts(n){ // the colours, and one number for each dot
  const g=SquareArt.ground(n),list=[...new Set(g.flat())],at=new Map(list.map((c,i)=>[c,i]));if(list.length>256)throw Error('too many colours: '+list.length);
  return{w:g[0].length,h:g.length,colours:Buffer.from(list.map(c=>c.slice(1)).join(''),'hex'),dots:Buffer.concat(g.map(r=>Buffer.from([0,...r.map(c=>at.get(c))])))};
}
function png({w,h,colours,dots}){const i=Buffer.alloc(13);i.writeUInt32BE(w,0);i.writeUInt32BE(h,4);i[8]=8;i[9]=3;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',i),chunk('PLTE',colours),chunk('IDAT',z.deflateSync(dots,{level:9})),chunk('IEND',Buffer.alloc(0))])}
// is the picture on disk still what the code draws?
function fresh(n){const b=fs.readFileSync(file(n)),p=parts(n);let k=8,d=[],c=null;while(k<b.length){const l=b.readUInt32BE(k),t=b.toString('latin1',k+4,k+8),x=b.subarray(k+8,k+8+l);if(t==='PLTE')c=x;if(t==='IDAT')d.push(x);k+=12+l}return c.equals(p.colours)&&z.inflateSync(Buffer.concat(d)).equals(p.dots)}
module.exports={fresh};
if(require.main===module)for(let n=0;n<4;n++){fs.writeFileSync(file(n),png(parts(n)));console.log('art/ground-'+n+'.png',Math.round(fs.statSync(file(n)).size/1024)+' KB')}
