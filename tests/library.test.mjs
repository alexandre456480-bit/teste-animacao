import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog,defaults,validate} from '../library/catalog.mjs';
import {render} from '../library/render.mjs';
import {pose} from '../library/motion.mjs';
test('all asset IDs are unique within category and render without undefined/NaN',()=>{for(const [category,items] of Object.entries(catalog)){assert.equal(new Set(items.map(x=>x.id)).size,items.length);for(const item of items){const svg=render({...defaults,[category]:item.id},.34);assert.match(svg,/^<svg/);assert.doesNotMatch(svg,/undefined|NaN/);}}});
test('all poses remain finite across sample times',()=>{for(const m of catalog.motions)for(const t of [0,.1,1,3,10])for(const v of Object.values(pose(m.id,t)))if(typeof v==='number')assert.ok(Number.isFinite(v));});
test('unknown asset rejected',()=>assert.throws(()=>validate({props:'missing'})));
