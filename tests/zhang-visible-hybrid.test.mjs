import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {validateDevices} from '../scripts/devices.mjs';
import {axisPoints,createWorkspace,groupRows,hasVisibleLight} from '../web/workspace-data.js';

const data=JSON.parse(readFileSync(new URL('../data/devices.json',import.meta.url)));
const catalog=load();
const lens=createWorkspace(catalog,data).domains.find(domain=>domain.id==='metalens');
const rows=lens.rows.filter(row=>row.study_id==='zhang2025visiblehybrid');
const get=id=>rows.find(row=>row.id==='zhang2025visiblehybrid_'+id).values;
const metric='simulated_geometric_rms_spot_radius_um';

test('Zhang 8 mm study separates measured images and focus-curve evidence from nominal geometry',()=>{
 assert.equal(rows.length,70);
 assert.equal(new Set(rows.map(row=>row.specimen_id)).size,4);
 assert.deepEqual(groupRows(rows).map(group=>group.paper),['device-zhang_visible_hybrid_2025']);
 assert.ok(rows.every(row=>hasVisibleLight(lens,row)));
 const hybrid=get('hybrid_characterization');
 assert.deepEqual([hybrid.diameter_um.value,hybrid.na.value,hybrid.height_nm.value],[8000,.32,800]);
 assert.equal(hybrid.chromatic.author_abstract_chromatic_reduction_pct,83);
 assert.equal(hybrid.chromatic.author_reduction_metric,null);
 assert.equal(get('control_characterization').diameter_um,undefined);
 for(const spec of ['hybrid','control']){
  const optics=get(spec+'_characterization');
  assert.deepEqual(optics.psf_protocol.axial_coverage_nm,[420,680]);
  assert.equal(optics.psf_protocol.axial_sample_wavelengths_nm,null);
  assert.equal(optics.psf_protocol.evaluation_plane,'nominal_design_focus');
  assert.equal(optics.design_focal_um.value,null);
  assert.equal(optics.measured_focal_um.value,null);
  assert.equal(optics.focus_variation_um.value,null);
  assert.equal(optics.mtf_curve.data_availability.raw_psf,null);
  assert.equal(get(spec+'_usaf_white').wavelength_nm,undefined);
  for(const wave of [460,500,550,600,640]){
   const image=get(spec+'_usaf_'+wave);
   assert.equal(image.wavelength_nm.value,wave);
   assert.equal(image.wavelength_nm.basis,'measured');
   assert.equal(image.resolved_test_line_width_um.value,null);
  }
 }
 for(const key of ['measured_focal_um','fwhm_um','strehl','efficiency_at_lambda_pct']) assert.equal(axisPoints(rows,'wavelength_nm',key).length,0);
});

test('reproduced geometric RMS uses valid-ray spot radius in the model fixed plane',()=>{
 const waves=Array.from({length:27},(_,index)=>420+10*index);
 for(const spec of ['hybrid_model','control_model']){
  const points=rows.filter(row=>row.specimen_id===spec&&row.values[metric]);
  assert.deepEqual(points.map(row=>row.values.wavelength_nm.value),waves);
  for(const {values} of points){
   assert.equal(values[metric].basis,'model');
   assert.equal(values[metric].calculation_origin,'atlas');
   assert.equal(values[metric].evaluation_plane_um,16000);
   assert.equal(values.psf_protocol.ray_sampling_radius_mm,3.99);
   assert.equal(values.measured_focal_um,undefined);
  }
 }
 assert.deepEqual([get('hybrid_model_420')[metric].value,get('control_model_420')[metric].value],[13.6655,52.5105]);
 assert.equal(axisPoints(rows,'wavelength_nm',metric).length,54);
 assert.equal(validateDevices(data,catalog),true);
 const original=data.domains.metalens.rows;
 const index=original.findIndex(row=>row.id==='zhang2025visiblehybrid_hybrid_model_420');
 const changed=structuredClone(original[index]);
 changed.values[metric].evaluation_plane_um=15900;
 const invalid={...data,domains:{...data.domains,metalens:{...data.domains.metalens,rows:original.with(index,changed)}}};
 assert.throws(()=>validateDevices(invalid,catalog),/geometric ray spot RMS context/);
});

test('minimum-RMS model planes keep signed offsets and reproduce the within-model spectral span',()=>{
 const offset='simulated_geometric_best_plane_offset_um',minimum='simulated_geometric_min_rms_radius_um',span='simulated_geometric_best_plane_span_um';
 for(const [spec,width,extrema] of [['hybrid_model',67.0641,[420,540]],['control_model',358.8506,[420,680]]]){
  const summary=get(spec+'_summary')[span];
  assert.deepEqual([summary.value,summary.min_offset_wavelength_nm,summary.max_offset_wavelength_nm],[width,...extrema]);
  assert.equal(summary.sample_wavelengths_nm.length,27);
  for(const wave of summary.sample_wavelengths_nm){
   const v=get(spec+'_'+wave);
   assert.ok(v[minimum].value<=v[metric].value);
   assert.equal(v[minimum].valid_ray_count,31405);
   assert.equal(v[minimum].best_plane_offset_um,v[offset].value);
   assert.equal(v[offset].reference_plane_um,16000);
  }
 }
 assert.deepEqual([get('hybrid_model_420')[offset].value,get('hybrid_model_420')[minimum].value],[-55.4133,.6964]);
 assert.equal(get('hybrid_characterization')[span],undefined);
 const original=data.domains.metalens.rows;
 const index=original.findIndex(r=>r.id==='zhang2025visiblehybrid_hybrid_model_summary');
 const changed=structuredClone(original[index]);changed.values[span].max_offset_wavelength_nm=550;
 assert.throws(()=>validateDevices({...data,domains:{...data.domains,metalens:{...data.domains.metalens,rows:original.with(index,changed)}}},catalog),/spectral span/);
});

test('Aieta cylindrical lens has three modeled Airy diameters and four off-design field scans',()=>{
 const sample=lens.rows.filter(r=>r.study_id==='aieta2015');
 assert.equal(sample.length,8);
 assert.ok(sample.every(r=>r.specimen_id==='cylindrical_model'&&!hasVisibleLight(lens,r)&&r.values.cylindrical_aperture_width_um.value===600));
 const widths=sample.filter(r=>r.values.simulated_airy_spot_diameter_um);
 assert.deepEqual(widths.map(({values:v})=>[v.wavelength_nm.value,v.simulated_airy_spot_diameter_um.value,v.ideal_airy_spot_diameter_um.value]),[[1300,50,40],[1550,66,47],[1800,59,55]]);
 assert.equal(sample.filter(r=>r.values.wavelength_nm?.spectral_role==='off_design_evaluation').length,4);
 for(const k of ['fwhm_um','measured_focal_um','efficiency_at_lambda_pct'])assert.equal(axisPoints(sample,'wavelength_nm',k).length,0);
});
