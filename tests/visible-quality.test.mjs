import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateDevices} from '../scripts/devices.mjs';
import {load} from '../scripts/catalog.mjs';
import {createWorkspace,valueSources,axisPoints} from '../web/workspace-data.js';
const data=JSON.parse(fs.readFileSync(new URL('../data/devices.json',import.meta.url))),lens=data.domains.metalens;
const row=id=>lens.rows.find(r=>r.id===id);

test('Chen theory example, fabricated focusing lens and large imaging lens do not share invented geometry',()=>{
 const high=row('chen2018_na02').values,low=row('chen2018_na002').values;
 assert.equal(high.na.value,.2);assert.equal(high.design_focal_um.value,63);
 assert.equal(high.design_focal_um.basis,'reported_configuration');assert.equal(high.diameter_um,undefined);
 assert.match(high.design_focal_um.note,/理论/);assert.equal(high.measured_focal_um,undefined);
 assert.equal(low.na.value,.02);assert.equal(low.diameter_um.value,220);assert.equal(low.design_focal_um,undefined);
 assert.equal(high.strehl.value,null);assert.match(high.strehl.display,/>0.8/);
 assert.equal(high.efficiency_at_lambda_pct.value,null);assert.equal(high.efficiency_at_lambda_pct.basis,'unresolved');assert.match(high.efficiency_at_lambda_pct.display,/待消歧/);
 assert.equal(high.psnr_db,undefined);assert.equal(low.psnr_db,undefined);
 for(const diameter of [180,160]){const v=row('chen2018_na002_d'+diameter).values;assert.equal(v.diameter_um.value,diameter);assert.equal(v.na.value,.02);for(const id of ['fov_deg','efficiency_at_lambda_pct','efficiency_band_mean_pct','design_focal_um'])assert.equal(v[id],undefined);}
});

test('Wang band mean is scoped to NA .106 and never becomes a point, maximum or zero chromatic shift',()=>{
 const rows=lens.rows.filter(r=>r.study_id==='wang2018' && /^wang2018_na[0-9]+$/.test(r.id));assert.equal(rows.length,3);
 const v=row('wang2018_na0106').values;
 assert.equal(v.na.value,.106);assert.equal(v.design_focal_um.value,235);assert.equal(v.diameter_um,undefined);
 assert.equal(v.efficiency_band_mean_pct.value,40);assert.equal(v.efficiency_band_mean_pct.statistic,'band_mean');
 assert.equal(v.efficiency_band_mean_pct.approximate,true);assert.equal(v.efficiency_at_lambda_pct,undefined);
 for(const r of rows){assert.deepEqual([r.values.lambda_min_nm.value,r.values.lambda_max_nm.value],[400,660]);assert.match(r.values.chromatic.value,/残余焦移/);if(r.id!=='wang2018_na0106'){assert.equal(r.values.design_focal_um,undefined);assert.equal(r.values.efficiency_band_mean_pct,undefined);}}
});

test('point efficiency preserves wavelength, denominator, channel and aggregation instead of merging band means',()=>{
 const v=row('chen2018_na002').values;
 assert.equal(v.efficiency_at_lambda_pct.value,20);assert.equal(v.efficiency_at_lambda_pct.approximate,true);assert.equal(v.efficiency_lambda_nm.value,500);
 assert.match(v.efficiency_protocol.value,/同口径圆偏振入射/);assert.match(v.efficiency_protocol.value,/Airy/);
 assert.equal(v.efficiency_band_mean_pct,undefined);
 assert.equal(axisPoints(lens.rows.filter(r=>['wang2018','chen2018'].includes(r.study_id)),'efficiency_lambda_nm','efficiency_at_lambda_pct').length,1);
 assert.equal(axisPoints(lens.rows.filter(r=>['wang2018','chen2018'].includes(r.study_id)),'na','efficiency_band_mean_pct').length,1);
});

test('efficiency validation rejects missing measurement context, band definition and impossible percentage',()=>{
 assert.equal(validateDevices(data),true);
 for(const edit of [r=>delete r.values.efficiency_protocol,r=>delete r.values.efficiency_lambda_nm,r=>r.values.efficiency_lambda_nm.value=0,r=>r.values.efficiency_at_lambda_pct.value=120]){
  const copy=structuredClone(data);edit(copy.domains.metalens.rows.find(r=>r.id==='chen2018_na002'));assert.throws(()=>validateDevices(copy),/efficiency/);
 }
 for(const edit of [r=>delete r.values.lambda_min_nm,r=>r.values.lambda_max_nm.value=200,r=>r.values.efficiency_band_mean_pct.statistic='peak']){
  const copy=structuredClone(data);edit(copy.domains.metalens.rows.find(r=>r.id==='wang2018_na0106'));assert.throws(()=>validateDevices(copy),/efficiency/);
 }
});

test('multiple original sources survive namespacing and preserve both conflict references',()=>{
 const workspace=createWorkspace(load(),data),r=workspace.domains.find(d=>d.id==='metalens').rows.find(r=>r.id==='chen2018_na02');
 const ids=valueSources(r.values.efficiency_at_lambda_pct);
 assert.deepEqual(ids,['device-chen_visible_manuscript_2018','device-chen_visible_si_2018']);
 for(const id of ids)assert.ok(workspace.sources.has(id));
 const unresolved=structuredClone(data);unresolved.domains.metalens.rows.find(r=>r.id==='chen2018_na02').values.efficiency_at_lambda_pct.value=20;assert.throws(()=>validateDevices(unresolved),/unresolved/);
 for(const sources of [['missing'],['chen_visible_si_2018'],'bad']){
  const copy=structuredClone(data);copy.domains.metalens.rows.find(r=>r.id==='chen2018_na02').values.efficiency_at_lambda_pct.sourceIds=sources;assert.throws(()=>validateDevices(copy),/multiple sources/);
 }
});

test('Chen 2018 keeps axial scans, narrowband spots and fixed-distance target images on their measured specimens',()=>{
 const records=lens.rows.filter(r=>r.study_id==='chen2018');
 assert.equal(new Set(records.map(r=>r.specimen_id)).size,4);
 const wavelengths=Array.from({length:11},(_,i)=>470+20*i);
 for(const [series,specimen,band] of [['axial','focus_na02',undefined],['psf','image_d220',5],['target','image_d220',40]]){
  const samples=records.filter(r=>r.id.startsWith('chen2018_'+series+'_'));
  assert.deepEqual(samples.map(r=>r.values.wavelength_nm.value),wavelengths);
  for(const sample of samples){
   assert.equal(sample.specimen_id,specimen);
   assert.equal(sample.values.illumination_bandwidth_nm?.value,band);
   assert.equal(sample.values.measured_focal_um,undefined);
   assert.equal(sample.values.fwhm_um,undefined);
  }
 }
 assert.equal(row('chen2018_axial_470').values.psf_protocol.reference_wavelength_nm,470);
 assert.equal(row('chen2018_axial_490').values.psf_protocol,undefined);
 assert.equal(row('chen2018_psf_470').values.psf_protocol.reference_wavelength_nm,undefined);
 assert.equal(row('chen2018_white').values.illumination_bandwidth_nm.value,200);
 const apps=JSON.parse(fs.readFileSync(new URL('../data/application_requirements.json',import.meta.url)));
 const task=apps.applications.find(a=>a.id==='camera').tasks.find(t=>t.id==='fixed-plane-visible');
 const results=task.metrics.flatMap(m=>m.results).filter(r=>r.study_id==='chen2018');
 assert.equal(results.length,12);
 assert.equal(results.find(r=>r.value==='15.6 / 14 μm').record_id,'chen2018_target_670');
 assert.equal(results.find(r=>r.value==='在 5% 以内').record_id,'chen2018_na02');
});

test('Wang spectral scans preserve measured wavelengths while focal, spot and efficiency ordinates await data', () => {
 const waves = Array.from({length:14}, (_, i) => 400 + i * 20);
 for (const id of ['wang2018_na0106', 'wang2018_na0125', 'wang2018_na015']) {
  const scans = lens.rows.filter(r => r.specimen_id === id && r.values.wavelength_nm);
  assert.deepEqual(scans.map(r => r.values.wavelength_nm.value), waves);
  for (const r of scans) {
   for (const metric of ['measured_focal_um','fwhm_um','efficiency_at_lambda_pct']) assert.equal(r.values[metric].value,null);
   assert.equal(r.values.psf_protocol.axial_step_um,null);
   assert.match(r.values.wavelength_nm.location,/S6[abc].*列/);
  }
 }
 const study = lens.rows.filter(r => r.study_id === 'wang2018');
 assert.deepEqual(study.filter(r => r.values.resolved_test_line_width_um).map(r => r.id),['wang2018_chart_c']);
 assert.equal(row('wang2018_chart_c').values.resolved_test_line_width_um.value,2.19);
 assert.ok(row('wang2018_chart_control_b').comparison_exclusion);
 const factors = study.filter(r => r.values.color_channel_ratio_factor).map(r => r.values.color_channel_ratio_factor);
 assert.deepEqual(factors.map(f => [f.numerator_wavelength_nm,f.reference_wavelength_nm,f.value]),[[440,660,.75],[540,660,.83]]);
 const bad = structuredClone(data);
 bad.domains.metalens.rows.find(r => r.id === 'wang2018_color_blue_red').values.color_channel_ratio_factor.reference_channel = 'blue';
 assert.throws(() => validateDevices(bad),/color channel ratio context/);
});

test('Li plasmonic lens samples are model fields with a distinct phase sampling plane', () => {
 const records = lens.rows.filter(r => r.study_id === 'li2016plasmonic');
 assert.equal(records.length,4);
 const summary = row('li2016plasmonic_summary').values;
 assert.equal(summary.psf_protocol.phase_sampling_plane_nm,200);
 assert.equal(summary.material.slit_count,51);
 assert.deepEqual(records.slice(1).map(r => r.values.wavelength_nm.value),[1000,1500,2000]);
 for (const r of records) {
  assert.equal(r.visible_light_use,false);
  assert.equal(r.values.design_focal_um.value,5);
  assert.ok(Object.values(r.values).every(v => v.basis === 'model'));
  assert.equal(r.values.measured_focal_um,undefined);
 }
});
