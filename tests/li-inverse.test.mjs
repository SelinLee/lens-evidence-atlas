import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {load} from '../scripts/catalog.mjs';
import {createWorkspace,groupRows,filteredRows,axisPoints,valueSources} from '../web/workspace-data.js';
const data=JSON.parse(fs.readFileSync(new URL('../data/devices.json',import.meta.url)));
const atlas=createWorkspace(load(),data),domain=atlas.domains.find(d=>d.id==='metalens');
const rows=domain.rows.filter(r=>r.study_id==='li2022'),get=id=>rows.find(r=>r.id==='li2022_'+id);

test('Li 2022 keeps four physical configurations and discrete wavelengths under one publication',()=>{
 assert.equal(rows.length,46);assert.equal(new Set(rows.map(r=>r.specimen_id)).size,4);
 assert.equal(groupRows(rows).length,1);assert.equal(filteredRows(domain,{visible:true,models:null}).filter(r=>r.study_id==='li2022').length,46);
 for(const r of rows){
  for(const k of ['design_focal_um','measured_focal_um','lambda_min_nm','lambda_max_nm'])assert.equal(r.values[k],undefined);
  assert.equal(r.values.height_nm.value,600);
  for(const v of Object.values(r.values))for(const id of valueSources(v))assert.ok(atlas.sources.has(id));
 }
 assert.equal(atlas.sources.get('device-li_inverse_si_2022').publication_source,'device-li_inverse_2022');
 for(const [spec,diam,na]of [['rgb2_na07',2000,.7],['six2_na03',2000,.3],['six2_na07',2000,.7],['rgb10_na03',10000,.3]]){
  const v=get(spec+'_summary').values;assert.equal(v.diameter_um.value,diam);assert.equal(v.na.value,na);assert.equal(v.wavelength_nm.value,null);
 }
});

test('laser-diode Strehl and supercontinuum PSF widths remain separate measurements of one Li 2022 lens',()=>{
 for(const [wave,sr,fw]of [[488,.97,.450],[532,.96,.468],[658,.94,.520]]){
  const a=get('rgb2_na07_diode_'+wave),b=get('rgb2_na07_scl_'+wave);
  assert.equal(a.specimen_id,b.specimen_id);assert.notEqual(a.illumination_id,b.illumination_id);
  assert.equal(a.values.strehl.value,sr);assert.equal(a.values.strehl.basis,'derived_from_measurement');assert.equal(a.values.fwhm_um,undefined);
  assert.equal(b.values.fwhm_um.value,fw);assert.equal(b.values.fwhm_um.basis,'measured');assert.equal(b.values.strehl,undefined);
  assert.match(a.values.illumination.value,/0.5–1nm/);assert.match(b.values.illumination.value,/4–7nm/);
 }
 assert.match(get('rgb2_na07_summary').values.chromatic.note,/非设计波长/);
});

test('measured efficiencies come from S1 and S2 rather than simulated S3 or another NA',()=>{
 const six=[490,520,540,570,610,650],rgb=[488,532,658];
 for(const [i,w]of six.entries()){
  const v=get('six2_na03_scl_'+w).values;
  assert.equal(v.fwhm_um.value,[.873,.914,.936,.988,1.049,1.074][i]);assert.match(v.fwhm_um.location,new RegExp('Fig.4'+String.fromCharCode(101+i)));
  assert.equal(v.efficiency_at_lambda_pct.value,[8.7,7.8,8.3,8.2,8.1,7.2][i]);assert.match(v.efficiency_at_lambda_pct.location,/Table S1/);
 }
 for(const [i,w]of rgb.entries()){
  const v=get('rgb10_na03_rgb_'+w).values;
  assert.equal(v.strehl.value,[.90,.92,.84][i]);assert.equal(v.efficiency_at_lambda_pct.value,[16.1,13.6,15.8][i]);assert.match(v.efficiency_at_lambda_pct.location,/Table S2/);
 }
 const high=get('six2_na07_summary').values;for(const k of ['fwhm_um','strehl','efficiency_at_lambda_pct','focus_variation_um'])assert.equal(high[k],undefined);
 const eff=rows.filter(r=>r.values.efficiency_at_lambda_pct);assert.equal(eff.length,9);
 for(const r of eff){const v=r.values;assert.equal(v.efficiency_at_lambda_pct.basis,'measured');assert.equal(v.efficiency_lambda_nm.value,v.wavelength_nm.value);assert.match(v.efficiency_protocol.value,/焦斑功率\/入射功率/);assert.match(v.efficiency_protocol.note,/积分|积分区域/);}
 assert.equal(axisPoints(rows,'wavelength_nm','fwhm_um').length,9);assert.equal(axisPoints(rows,'wavelength_nm','strehl').length,6);
});

test('three measured maximum focus differences remain aggregate values with their own wavelength sets',()=>{
 for(const [spec,value,approx,waves]of [['rgb2_na07',1.5,true,[488,532,658]],['six2_na03',.5,false,[490,520,540,570,610,650]],['rgb10_na03',4.5,true,[488,532,658]]]){
  const v=get(spec+'_summary').values,f=v.focus_variation_um;
  assert.equal(f.value,value);assert.equal(f.approximate,approx);assert.equal(f.statistic,'maximum_pairwise_difference');assert.deepEqual(f.sample_wavelengths_nm,waves);assert.equal(f.calculation_origin,'authors');assert.equal(v.wavelength_nm.value,null);
 }
 assert.ok(rows.filter(r=>Number.isFinite(r.values.wavelength_nm?.value)).every(r=>!r.values.focus_variation_um));
 assert.equal(axisPoints(rows,'na','focus_variation_um').length,3);
});

test('S10 resolves the five measured wavelengths without estimating axial peaks or absolute efficiencies',()=>{
 const scans=rows.filter(r=>r.id.includes('_scan_'));
 assert.deepEqual(scans.map(r=>r.values.wavelength_nm.value),[522,527,532,537,542]);
 for(const r of scans){
  const v=r.values;
  assert.equal(r.specimen_id,'rgb2_na07');
  assert.equal(r.achromatic_type,'discrete');
  assert.equal(v.wavelength_nm.design_wavelength,v.wavelength_nm.value===532);
  assert.equal(v.chromatic.reference_wavelength_nm,null);
  assert.equal(v.chromatic.peak_position_um,null);
  assert.equal(v.efficiency_protocol.normalization_wavelength_nm,532);
  assert.equal(v.efficiency_protocol.tabulated_values,null);
  assert.equal(v.efficiency_at_lambda_pct,undefined);
  assert.equal(v.focus_variation_um,undefined);
  assert.match(v.wavelength_nm.location,/S10A/);
 }
});

test('Li S8 pairs the printed reference and measured widths for supercontinuum illumination only',()=>{
 for(const [wave,measured,airy] of [[488,450,358],[532,468,391],[658,520,483]]){
  const v=get('rgb2_na07_scl_'+wave).values;
  assert.equal(v.fwhm_um.value,measured/1000);
  assert.equal(v.diffraction_limited_reference_fwhm_um.value,airy/1000);
  assert.equal(v.diffraction_limited_reference_fwhm_um.basis,'model');
  assert.equal(v.psf_fwhm_relative_to_model_pct.calculation_origin,'atlas');
  assert.equal(v.psf_fwhm_relative_to_model_pct.value,Math.round((measured/airy-1)*10000)/100);
  assert.equal(get('rgb2_na07_diode_'+wave).values.psf_fwhm_relative_to_model_pct,undefined);
 }
});

test('Li six-line foci and USAF photographs keep the correct apertures and measurement planes',()=>{
 const measured=[490,520,540,570,610,650];
 for(const w of measured){
  const v=get('six2_na07_profile_'+w).values;
  assert.equal(v.wavelength_nm.value,w);
  assert.equal(v.na.value,.7);
  assert.equal(v.psf_protocol.common_plane,null);
  assert.equal(v.fwhm_um.value,null);
  assert.equal(v.efficiency_at_lambda_pct,undefined);
  const low=get('six2_na03_scl_'+w).values;
  assert.equal(low.psf_protocol.common_plane,true);
  assert.deepEqual(low.psf_protocol.sample_wavelengths_nm,measured);
  assert.equal(low.psf_protocol.reference_wavelength_nm,null);
 }
 const targets=rows.filter(r=>r.id.includes('_na03_usaf_'));
 assert.equal(targets.length,9);
 assert.deepEqual(targets.slice(0,6).map(r=>r.values.wavelength_nm.value),measured);
 assert.deepEqual(targets.slice(6).map(r=>r.values.illumination.color_channel),['blue','green','red']);
 for (const r of targets){
  const v=r.values;
  assert.equal(v.na.value,.3);
  assert.equal(v.illumination.target_group,7);
  assert.equal(v.illumination.refocus_between_colors,null);
  assert.equal(v.resolved_test_line_width_um,undefined);
  assert.equal(v.mtf_curve.value,null);
  if(v.diameter_um.value===10000)assert.equal(v.wavelength_nm,undefined);
 }
 const tasks=load().applicationRequirements.applications.filter(a=>['beam','camera'].includes(a.id)).flatMap(a=>a.tasks);
 const linked=tasks.flatMap(t=>t.metrics).flatMap(m=>m.results).filter(r=>r.study_id==='li2022');
 for(const r of rows.filter(r=>r.id.includes('_scan_')||r.id.includes('_profile_')||targets.includes(r))){
  assert.ok(linked.some(x=>x.record_id===r.id&&x.anchor&&x.location));
 }
});

test('Li RGB polarization scan stays a reported approximation, separate from the green normalization and spectral means',()=>{
 const v=get('rgb2_na07_summary').values;
 assert.equal(v.efficiency_protocol.reported_approximate_pct,15);
 assert.deepEqual(v.efficiency_protocol.sample_wavelengths_nm,[488,532,658]);
 assert.equal(v.efficiency_protocol.denominator,'incident_power');
 assert.equal(v.efficiency_protocol.integration_radius_um,null);
 assert.equal(v.efficiency_protocol.per_angle_values,null);
 assert.equal(v.efficiency_at_lambda_pct,undefined);
 assert.equal(v.efficiency_band_mean_pct,undefined);
});
