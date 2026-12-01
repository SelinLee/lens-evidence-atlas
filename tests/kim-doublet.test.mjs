import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateDevices} from '../scripts/devices.mjs';
import {load} from '../scripts/catalog.mjs';
import {createWorkspace,filteredRows,axisPoints} from '../web/workspace-data.js';

const devices=JSON.parse(fs.readFileSync(new URL('../data/devices.json',import.meta.url)));
const requirements=JSON.parse(fs.readFileSync(new URL('../data/application_requirements.json',import.meta.url)));
const domain=createWorkspace(load(),devices).domains.find(item=>item.id==='metalens');
const rows=filteredRows(domain,{visible:true,achromatic:'discrete',models:null}).filter(r=>r.study_id==='kim2020doublet');
const get=id=>rows.find(r=>r.id==='kim2020doublet_'+id).values;

test('Kim models separate back focal deviation, small-angle effective focal lengths and angle-dependent efficiency',()=>{
 assert.equal(rows.length,14);
 assert.deepEqual([...new Set(rows.map(r=>r.paper))],['device-kim_doublet_2020']);
 assert.deepEqual([...new Set(rows.map(r=>r.specimen_id))],['all','selected']);
 assert.deepEqual(axisPoints(rows,'diameter_um','simulated_back_focal_deviation_um').map(p=>[p.x,p.y]),[[300,5],[300,1]]);
 for(const [idx,n] of [445,532,660].entries()){
  const sample=get('selected_'+n);
  assert.equal(sample.reported_effective_focal_um.value,[425.2,370.3,284.6][idx]);
  assert.equal(sample.na.value,[.33,.38,.47][idx]);
  assert.equal(sample.diameter_um.rear_diameter_um,720);
  assert.deepEqual(sample.mtf_curve.directions,['x','y']);
  assert.equal(sample.mtf_curve.numeric_mtf,null);
  for(const [angle,values] of [[0,[9.27,24.8,52.6]],[30,[7.47,20,41.26]]]){
   const row=get('selected_eff_'+n+'_'+angle);
   assert.equal(row.simulated_focusing_efficiency_pct.value,values[idx]);
   assert.equal(row.simulated_incidence_deg.value,angle);
   assert.equal(row.efficiency_protocol.radius_or_diameter,null);
  }
 }
 for(const metric of ['measured_focal_um','efficiency_at_lambda_pct','simulated_focal_um','fwhm_x_um']){
  assert.equal(axisPoints(rows,'diameter_um',metric).length,0);
 }
 const readings=requirements.applications.flatMap(a=>a.tasks.flatMap(t=>t.metrics.flatMap(m=>m.results)))
  .filter(r=>r.study_id==='kim2020doublet');
 assert.equal(readings.length,16);
 assert.ok(readings.every(r=>rows.some(row=>row.id===r.record_id) && /^#page=\d+$/.test(r.anchor)));
});

test('model-only axes reject experimental labels and single-color back focal deviations',()=>{
 function reject(id,key,edits){
  const copy=structuredClone(devices);
  const cell=copy.domains.metalens.rows.find(r=>r.id==='kim2020doublet_'+id).values[key];
  Object.assign(cell,edits);
  assert.throws(()=>validateDevices(copy),/simulated incidence context|simulated back focal deviation context/);
 }
 reject('all_summary','simulated_back_focal_deviation_um',{sample_wavelengths_nm:[532]});
 reject('selected_summary','simulated_back_focal_deviation_um',{basis:'measured'});
 reject('selected_eff_660_30','simulated_incidence_deg',{value:100});
});
