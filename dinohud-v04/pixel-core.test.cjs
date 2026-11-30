const test=require('node:test'),assert=require('node:assert/strict'),P=require('./pixel-core.js');
test('transparent image and bounds',()=>{const f=P.create(16);P.set(f,-1,0,'#ffffff');assert.equal(f.pixels.filter(Boolean).length,0);assert.equal(P.rgba(f).every(x=>x===0),true);assert.throws(()=>P.create(128));});
test('line covers endpoints',()=>{const f=P.create(8);P.line(f,0,0,7,7,'#123456');assert.equal(f.pixels.filter(Boolean).length,8);assert.equal(f.pixels[63],'#123456');});
test('fill respects barrier',()=>{const f=P.create(8);P.line(f,3,0,3,7,'#ffffff');P.fill(f,0,0,'#123456');assert.equal(f.pixels.filter(x=>x==='#123456').length,24);assert.equal(f.pixels[7],null);});
test('frame copies independent and RGBA correct',()=>{const f=P.create(8);P.set(f,1,0,'#abcdef');const g=P.clone(f);P.set(g,1,0,null);assert.equal(f.pixels[1],'#abcdef');assert.deepEqual([...P.rgba(f).slice(4,8)],[171,205,239,255]);});
