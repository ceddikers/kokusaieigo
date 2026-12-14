// A tiny PNG writer: rows of '#rrggbb' -> file, each pixel drawn s times bigger.
const z=require('zlib'),fs=require('fs');
const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^c>>>8;return~c>>>0};
const chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),l=Buffer.alloc(4),e=Buffer.alloc(4);l.writeUInt32BE(d.length);e.writeUInt32BE(crc(b));return Buffer.concat([l,b,e])};
module.exports=(file,g,s,bg)=>{
  const h=g.length,w=g[0].length,rows=[];
  for(const r of g){const b=Buffer.alloc(1+w*s*3);r.forEach((c,x)=>{const n=parseInt((c||bg).slice(1),16);for(let k=0;k<s;k++)b.writeUIntBE(n,1+(x*s+k)*3,3)});for(let k=0;k<s;k++)rows.push(b)}
  const i=Buffer.alloc(13);i.writeUInt32BE(w*s,0);i.writeUInt32BE(h*s,4);i[8]=8;i[9]=2;
  fs.writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',i),chunk('IDAT',z.deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))]));
};
