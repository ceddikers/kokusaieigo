// node tools/test-pets.js : every pet the shop sells is drawn, every picture of every move is whole, and pets stand on the ground
const assert=require('assert');Object.assign(globalThis,require('../js/pets.js'));require('../js/pets/a.js');require('../js/pets/b.js');require('../js/pets/c.js');require('../js/pets/d.js');require('../js/pets/e.js');require('../js/pets/f.js');require('../js/pets/g.js');require('../js/pets/h.js');for(const k of['dream','circus','cyber','ryugu','moon','guard','garden','matsuri','kitchen','mine','ink'])require('../js/pets/set-'+k+'.js');require('../js/hero-art.js');for(const k of['void','eon','reaper','mecha','dusk','prism','lily','blade','cute'])require('../js/pets/myth-'+k+'.js');
const{UNLOCKS}=require('../js/unlocks.js');let n=0;
for(const u of UNLOCKS.filter(u=>u.part==='pet')){
  assert(PETS[u.key],'the shop sells '+u.key+' but nobody drew it');
  for(const m of['idle','hop','cheer'])for(let k=0;k<120;k++){const g=petPixels(u.key,m,k);n++;
    assert.equal(g.length,PET_H,u.key+' '+m+k+' rows');for(const r of g){assert.equal(r.length,PET_W,u.key+' '+m+k+' columns');for(const c of r)assert(c===null||/^#[0-9a-f]{6}$/.test(c),u.key+' '+m+k+' colour '+c)}
    assert(g.flat().some(Boolean),u.key+' '+m+k+' is empty')}
  // standing: something on the bottom two rows at rest (a floating sea angel leaves a shadow there)
  assert(petPixels(u.key,'idle',0).slice(-2).flat().some(Boolean),u.key+' floats off the ground at rest');
  for(const m of['hop','cheer'])assert(petPixels(u.key,m,0).slice(-2).flat().some(Boolean),u.key+' '+m+' does not start on the ground');
}
console.log('pets: '+n+' pictures checked');
