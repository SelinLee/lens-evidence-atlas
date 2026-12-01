import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from '../scripts/catalog.mjs';
import {validateDevices} from '../scripts/devices.mjs';
import {axisPoints,createWorkspace,hasVisibleLight} from '../web/workspace-data.js';

const read=file=>JSON.parse(readFileSync(new URL('../data/'+file,import.meta.url),'utf8'));
const db=read('devices.json'),catalog=load();
const lens=createWorkspace(catalog,db).domains.find(d=>d.id==='metalens');
const rows=lens.rows.filter(r=>r.study_id==='chen2023qaml');
const metric='simulated_polychromatic_mtf',f='mtf_spatial_frequency_lpmm';

test('Chen QAML design wavelengths follow the 24 printed panel labels and retain the gaps between them',()=>{
 const waves=[400,413,427,442,458,476,495,515,537,561,587,616,648,683,723,767,817,873,939,1015,1104,1211,1340,1500];
 assert.equal(rows.length,28);
 assert.deepEqual(rows.flatMap(r=>r.values.wavelength_nm?[r.values.wavelength_nm.value]:[]),waves);
 assert.equal(rows.filter(r=>hasVisibleLight(lens,r)).length,20);
 assert.ok(rows.every(r=>r.achromatic_type==='discrete'&&r.specimen_id==='qaml_model'));
 assert.ok(rows.every(r=>!r.values.measured_focal_um&&!r.values.focus_variation_um&&!r.values.efficiency_at_lambda_pct));
 const focus=read('application_requirements.json').applications.find(a=>a.id==='beam').tasks.find(t=>t.id==='comb-line-focus');
 assert.deepEqual(focus.metrics.find(m=>m.id==='axial').results.map(r=>r.record_id),waves.map(n=>'chen2023qaml_'+n));
 assert.match(focus.metrics.find(m=>m.id==='efficiency').results[0].value,/65% 以上/);
});

test('printed MTF values link to the simulated illumination and frequency, separately from device measurements',()=>{
 const images=rows.filter(r=>r.values[metric]);
 assert.deepEqual(images.map(r=>[r.values.illumination.illumination_spectrum,r.values[f].value,r.values[metric].value]),[['solar',500,.67],['led',500,.64],['comb',500,.70]]);
 assert.equal(axisPoints(rows,f,'system_slanted_edge_mtf').length,0);
 const app=read('application_requirements.json').applications.find(a=>a.id==='camera');
 const items=app.tasks.flatMap(t=>t.metrics).find(m=>m.id==='illumination-mtf').results;
 assert.deepEqual(items.map(r=>r.record_id),images.map(r=>r.id));
 const sourceRows=db.domains.metalens.rows,index=sourceRows.findIndex(r=>r.id===images[0].id);
 const wrong=structuredClone(sourceRows[index]);wrong.values.illumination.illumination_spectrum='led';
 assert.throws(()=>validateDevices({...db,domains:{...db.domains,metalens:{...db.domains.metalens,rows:sourceRows.with(index,wrong)}}},catalog),/modeled polychromatic MTF/);
});
