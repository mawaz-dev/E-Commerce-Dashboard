import test from 'node:test';import assert from 'node:assert/strict';import {sample,summarize,search} from './inventory.mjs';
test('sample totals match independent arithmetic',()=>{const s=summarize(sample);assert.equal(s.products,6);assert.equal(s.units,83);assert.equal(s.reorder,3);assert.equal(s.out,1);assert.equal(s.value,sample.reduce((t,r)=>t+r.stock*r.price,0))});
test('inclusive reorder and search',()=>{const s=summarize(sample);assert.deepEqual(search(s.rows,'electronics',true).map(r=>r.sku),['SKU-103','SKU-105']);assert.equal(s.rows.find(x=>x.sku==='SKU-105').needsReorder,true)});
test('empty inventory',()=>{assert.deepEqual(summarize([]),{products:0,units:0,value:0,reorder:0,out:0,rows:[]})});
test('invalid product boundaries and duplicate SKU',()=>{for(const items of [[sample[0],sample[0]],[{...sample[0],stock:-1}],[{...sample[0],price:Infinity}],[{...sample[0],reorder:1.5}],[{...sample[0],sku:'<x>'}]])assert.throws(()=>summarize(items))});
