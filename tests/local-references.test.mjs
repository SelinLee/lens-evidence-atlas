import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateDevices} from '../scripts/devices.mjs';
import {load} from '../scripts/catalog.mjs';
import {createWorkspace,axisPoints,valueSources} from '../web/workspace-data.js';
const data=JSON.parse(fs.readFileSync(new URL('../data/devices.json',import.meta.url)));
const lens=data.domains.metalens,studies=['balli2020','lin2025','chang2024','choi2025'];
const added=lens.rows.filter(r=>studies.includes(r.study_id));
const get=id=>lens.rows.find(r=>r.id===id).values;

test('four supplied studies are deduplicated across versions, supplements and spectral rows',()=>{
 assert.equal(added.length,158);assert.equal(new Set(added.map(r=>r.study_id)).size,4);
 assert.equal(new Set(added.map(r=>r.study_id+'/'+r.specimen_id)).size,30);
 assert.equal(lens.rows.length,2477);assert.equal(new Set(lens.rows.map(r=>r.study_id)).size,111);
 assert.ok(!added.some(r=>/arxiv|proxy/i.test(r.study_id)));
 assert.equal(data.sources.length,663);assert.ok(data.sources.filter(s=>/balli_|lin_spdc|chang_dispersion|choi_rgb/.test(s.id)&&!s.id.includes('_cloud')).every(s=>s.checked_on>=(s.id.startsWith('balli_haml_')?'2026-11-19':'2026-11-14')&&s.scope));
});

test('Lin measured x and y PSF widths and complete-device efficiency retain the original ordered sequences',()=>{
 for(const [spec,diam,na,x,y,e]of [['na09',40.2,.9,[401,458,495,524,656],[388,402,441,480,574],[8.43,8.08,13.15,10.07,15.18]],['na07',60,.7,[575,571,820,839,851],[549,524,748,785,848],[7.1,7.8,9.2,11.3,10.4]]]){
  const rows=added.filter(r=>r.study_id==='lin2025'&&r.specimen_id===spec&&r.values.fwhm_x_um);
  assert.deepEqual(rows.map(r=>r.values.wavelength_nm.value),[650,700,800,900,1000]);
  for(const [i,r]of rows.entries()){
   const v=r.values;assert.equal(v.diameter_um.value,diam);assert.equal(v.na.value,na);assert.equal(v.height_nm.value,500);
   assert.equal(v.fwhm_x_um.value,x[i]/1000);assert.equal(v.fwhm_y_um.value,y[i]/1000);assert.equal(v.efficiency_at_lambda_pct.value,e[i]);
   assert.equal(v.fwhm_um,undefined);assert.equal(v.strehl,undefined);assert.equal(v.measured_focal_um,undefined);assert.equal(v.psnr_db,undefined);
   assert.match(v.efficiency_protocol.value,/r=3/);assert.match(v.material.value,/c-Si/);
   if(spec==='na07')assert.equal(v.design_focal_um,undefined);else assert.equal(v.design_focal_um.value,9.7);
  }
 }
});

test('Lin distinguishes the original and Retinex images, author resolution, and NA 0.9 efficiency model',()=>{
 const rows=added.filter(row=>row.study_id==='lin2025');
 const imaging=rows.filter(row=>row.specimen_id==='na07_imaging');
 assert.equal(imaging.length,11);
 for(const suffix of ['broadband',700,800,900,1000]){
  const raw=get(`lin2025_na07_usaf_captured_${suffix}`),enhanced=get(`lin2025_na07_usaf_retinex_${suffix}`);
  assert.equal(raw.chromatic.processing_stage,'captured');
  assert.equal(raw.chromatic.basis,'measured');
  assert.match(raw.chromatic.location,/Fig. S6.*word\/media\/image56.png/);
  assert.equal(enhanced.chromatic.processing_stage,'multi_scale_retinex');
  assert.equal(enhanced.chromatic.basis,'reconstruction');
  assert.match(enhanced.chromatic.location,/Fig. 4/);
  assert.equal(raw.chromatic.figure_scale_bar_um,2);
  assert.equal(enhanced.chromatic.figure_scale_bar_um,2);
  for(const values of [raw,enhanced]){
   assert.equal(values.resolved_test_line_width_um,undefined);
   assert.equal(values.measured_focal_um,undefined);
   if(typeof suffix==='number')assert.equal(values.wavelength_nm.value,suffix);
   else assert.equal(values.wavelength_nm,undefined);
  }
 }
 const summary=get('lin2025_na07_usaf_broadband_summary');
 assert.equal(summary.resolved_test_line_width_um.value,1.1);
 assert.equal(summary.resolved_test_line_width_um.display,'1.10');
 assert.equal(summary.resolved_test_line_width_um.processing_stage,'author_resolution_stage_unreported');
 assert.equal(summary.mtf_curve.value,null);
 const model=rows.filter(row=>row.id.startsWith('lin2025_na09_fdtd_'));
 assert.deepEqual(model.map(({values:v})=>[v.wavelength_nm.value,v.simulated_focusing_efficiency_pct.value]),[[650,22.4],[700,27.9],[800,29.1],[900,23.9],[1000,25.9]]);
 for(const {values:v} of model){
  assert.equal(v.wavelength_nm.basis,'model');
  assert.equal(v.simulated_focusing_efficiency_pct.calculation_origin,'authors');
  assert.equal(v.efficiency_protocol.integration_radius_fwhm_factor,3);
  assert.equal(v.efficiency_at_lambda_pct,undefined);
 }
 const focus=get('lin2025_na07_700').psf_protocol;
 assert.match(focus.note,/白线齐于 z 轴 30 μm 刻度/);
 assert.equal(focus.evaluation_plane_um,null);
 assert.equal(focus.sensor_pixel_pitch_um,5.5);
 assert.equal(focus.transverse_sampling_um,null);
 const workspace=createWorkspace(load(),data), lensDomain=workspace.domains.find(domain=>domain.id==='metalens');
 const rowsInPlot=lensDomain.rows.filter(row=>row.study_id==='lin2025');
 assert.deepEqual(axisPoints(rowsInPlot,'diameter_um','resolved_test_line_width_um').map(({x,y})=>[x,y]),[[60,1.1]]);
 assert.equal(axisPoints(rowsInPlot,'wavelength_nm','measured_focal_um').length,0);
});

test('Balli primary source data retain four measured devices, exact efficiency series and per-cell locators',()=>{
 for(const [spec,eff,fw]of [
  ['merged20',[39,53,42,64,72,68,63,70,78],[2.2,2.6,2.9,3.2,3.3,3.3,3.4,4,4.3]],
  ['merged40',[40,52,60,72,73,72,73,74,83],[4.4,4.9,5.5,5.8,6.1,6.3,6.9,7.3,7.6]],
  ['merged80',[48,51,61,69,70,71,73,72,75],[8.7,9.5,10.2,10.9,12,12.4,13.1,13.5,13.8]],
  ['air40',[23,25,31,34,32,27,26,18,26],[2,1.9,2.2,2.2,2.2,2.8,2.7,2.7,2.9]]]){
  const rows=added.filter(r=>r.study_id==='balli2020'&&r.specimen_id===spec&&r.values.efficiency_at_lambda_pct?.location.startsWith('Figure 4d!'));assert.equal(rows.length,9);
  assert.deepEqual(rows.map(r=>r.values.efficiency_at_lambda_pct.value),eff);assert.deepEqual(rows.map(r=>r.values.fwhm_um.value),fw);
  for(const r of rows){assert.match(r.values.efficiency_at_lambda_pct.location,/Figure 4d![C-K][4-7]/);assert.match(r.values.efficiency_protocol.value,/r=1.5/);assert.equal(r.values.measured_focal_um,undefined);assert.equal(r.values.height_nm.value,null);}
 }
 const conflict=get('balli2020_merged20_1000').efficiency_band_mean_pct;
 assert.equal(conflict.value,null);assert.equal(conflict.basis,'unresolved');assert.match(conflict.display,/61%.*67%/);
 assert.equal(get('balli2020_merged40_1000').efficiency_band_mean_pct.value,67);
 assert.equal(get('balli2020_air40_1000').efficiency_band_mean_pct.value,27);
 assert.equal(get('balli2020_merged40_1100').efficiency_band_mean_pct,undefined);
 assert.equal(get('balli2020_imaging').design_focal_um,undefined);
});

test('Chang only imports an explicitly assigned efficiency point and an explicitly reported focal plane',()=>{
 for(const [diam,na]of [[16,.27],[66,.11],[200,.04],[400,.02]]){
  const v=get('chang2024_d'+diam);assert.equal(v.diameter_um.value,diam);assert.equal(v.na.value,na);assert.equal(v.height_nm.value,600);
  assert.equal(v.strehl.value,null);assert.equal(v.efficiency_band_mean_pct,undefined);assert.match(v.efficiency_protocol.value,/半径\/直径待核/);
  assert.equal(v.efficiency_at_lambda_pct,undefined);
  if(diam===66){
   const value=get('chang2024_d66_psf_550');
   assert.equal(value.efficiency_at_lambda_pct.value,88);assert.equal(value.efficiency_lambda_nm.value,550);
  }
  if(diam===400){
   assert.equal(v.design_focal_um.value,12500);assert.match(v.mtf_curve.value,/Fourier/);
   const a=v.mtf_curve.data_availability;
   assert.equal(a.status,'curves_only');
   for(const k of ['author_numeric_mtf','raw_psf','independently_recomputed_mtf','normalization_method','object_plane_pixel_size_um','field_angle_deg'])assert.equal(a[k],null);
   assert.deepEqual(a.wavelengths_nm,[400,450,500,550,600,650,700]);
   assert.equal(a.spatial_frequency_unit,'cycles/mm');
   assert.ok(v.mtf_curve.sourceIds.includes('chang_dispersion_2024'));
   assert.equal(v.mtf_curve.basis,'derived_from_measurement');
  }else assert.equal(v.design_focal_um,undefined);
 }
});

test('Choi lens data preserve RGB-only scope and distinct measured and simulated widths',()=>{
 for(const [wave,fw,sr,e,model,na]of [[450,.4821,.71,10.05,.336,.4798],[532,.4732,.83,10.64,.4029,.5779],[635,.5565,.75,9.51,.469,.5865]]){
  const v=get('choi2025_rgb_'+wave);assert.equal(v.diameter_um.value,10000);assert.equal(v.na.value,.7);assert.equal(v.height_nm.value,700);
  assert.equal(v.design_focal_um.value,5100);assert.equal(v.design_focal_um.approximate,true);
  assert.equal(v.fwhm_um.value,fw);assert.equal(v.strehl.value,sr);assert.equal(v.efficiency_at_lambda_pct.value,e);
  assert.equal(v.fwhm_um.basis,'measured');
  assert.equal(v.psf_fwhm_relative_to_model_pct.value, Math.round(10000 * (fw / model - 1)) / 100);
  assert.equal(v.psf_fwhm_relative_to_model_pct.calculation_origin, 'atlas');
  assert.equal(v.simulated_psf_fwhm_x_um.value,model);
  assert.equal(v.simulated_psf_fwhm_x_um.basis,'model');
  assert.equal(v.simulated_psf_fwhm_x_um.direction,'x');
  assert.equal(v.effective_na_from_psf.value,na);
  assert.equal(v.effective_na_from_psf.value,Math.round(1e4*.514*wave/1e3/fw)/1e4);
  assert.equal(v.effective_na_from_psf.calculation_origin,'atlas');
  assert.equal(v.effective_na_from_psf.basis,'derived_from_measurement');
  assert.deepEqual(v.effective_na_from_psf.sample_wavelengths_nm,[wave]);
  for(const id of ['lambda_min_nm','lambda_max_nm','fov_deg','psnr_db','focus_variation_um'])assert.equal(v[id],undefined);
  assert.equal(v.measured_focal_um.value,null);
  assert.equal(v.psf_protocol.axial_scan_step_um,.5);
  assert.equal(v.psf_protocol.evaluation_plane_kind,'per_wavelength_focus');
  assert.equal(v.efficiency_protocol.integration_window,null);
  assert.equal(v.efficiency_protocol.denominator,null);
  if(wave!==635)assert.equal(v.focus_error_um,undefined);
  assert.match(v.na.note,/有效NA/);assert.match(v.efficiency_protocol.value,/待补/);
 }
});

test('Choi plots the author-reported red error relative to design and the separate RGB mean',()=>{
 const workspace=createWorkspace(load(),data);
 const lensDomain=workspace.domains.find(domain=>domain.id==='metalens');
 const rows=lensDomain.rows.filter(row=>row.study_id==='choi2025');
 assert.deepEqual(axisPoints(rows,'wavelength_nm','focus_error_um').map(({x,y})=>[x,y]),[[635,5.77]]);
 assert.deepEqual(axisPoints(rows,'wavelength_nm','focus_error_pct').map(({x,y})=>[x,y]),[[635,.11]]);
 assert.equal(axisPoints(rows,'wavelength_nm','measured_focal_um').length,0);
 assert.equal(axisPoints(rows,'wavelength_nm','focus_variation_um').length,0);
 const red=get('choi2025_rgb_635').focus_error_um;
 assert.equal(red.reference_kind,'design_focal_length');
 assert.equal(red.reference_plane_approximate,true);
 assert.equal(red.reference_wavelength_nm,null);
 const summary=get('choi2025_rgb_psf_summary');
 assert.equal(summary.wavelength_nm,undefined);
 assert.deepEqual(summary.effective_na_from_psf.sample_wavelengths_nm,[450,532,635]);
 assert.equal(summary.effective_na_from_psf.calculation_origin,'authors');
 assert.deepEqual(axisPoints(rows,'diameter_um','effective_na_from_psf').map(({x,y})=>[x,y]),[[10000,.4798],[10000,.5779],[10000,.5865],[10000,.55]]);
 assert.deepEqual(axisPoints(rows,'wavelength_nm','simulated_psf_fwhm_x_um').map(({x,y})=>[x,y]),[[450,.336],[532,.4029],[635,.469]]);
 assert.equal(workspace.sources.get('device-choi_rgb_ned_si_2025').publication_source,
  workspace.sources.get('device-choi_rgb_ned_2025').id);
});

test('Choi USAF line widths track three actual wavelengths and the separate finite-conjugate bench',()=>{
 const rows=lens.rows.filter(row=>row.study_id==='choi2025'&&row.specimen_id==='rgb_usaf_relay'&&row.values.resolved_test_line_width_um.target_group===6);
 assert.deepEqual(rows.map(row=>row.values.wavelength_nm.value),[450,532,635]);
 for(const [i,row] of rows.entries()){
  const v=row.values,w=v.resolved_test_line_width_um;
  assert.equal(row.achromatic_type,'discrete');
  assert.equal(row.visible_light_use,true);
  assert.equal(v.diameter_um.value,10000);
  assert.equal(v.na.value,.7);
  assert.equal(v.illumination.input_objective_na,.30);
  const abbe=v.input_objective_abbe_um;
  assert.equal(abbe.basis,'model');
  assert.equal(abbe.calculation_origin,'authors');
  assert.equal(abbe.value,[.75,.8867,1.0583][i]);
  assert.equal(abbe.value,Number((v.wavelength_nm.value/2000/v.illumination.input_objective_na).toFixed(4)));
  assert.equal(abbe.source,'choi_rgb_ned_si_2025');
  assert.equal(v.illumination.target_scale_divisor,6.4);
  assert.equal(w.value,[.8625,.96875,1.0875][i]);
  assert.equal(w.basis,'derived_from_measurement');
  assert.equal(w.calculation_origin,'authors');
  assert.equal(w.source,'choi_rgb_ned_si_2025');
  assert.match(w.location,/p\.22.*p\.21 Fig\. S10b/);
  assert.equal(w.target_group,6);
  assert.equal(w.target_element,null);
  assert.equal(w.contrast_threshold,null);
  assert.equal(w.field_point,null);
  assert.equal(v.mtf_curve.value,null);
  assert.equal(v.measured_focal_um,undefined);
  assert.equal(v.fwhm_um,undefined);
 }
 const workspace=createWorkspace(load(),data);
 const seen=workspace.domains.find(domain=>domain.id==='metalens').rows.filter(row=>row.specimen_id==='rgb_usaf_relay'&&row.values.resolved_test_line_width_um.target_group===6);
 assert.deepEqual(axisPoints(seen,'wavelength_nm','resolved_test_line_width_um').map(({x,y})=>[x,y]),[[450,.8625],[532,.96875],[635,1.0875]]);
 const relay=get('choi2025_rgb_450').psf_protocol;
 assert.equal(relay.relay_objective_na,.8);
 assert.equal(relay.sensor_pixel_pitch_um,4.65);
 assert.equal(relay.transverse_sampling_um,null);
 assert.equal(relay.detector_binning,null);
});

test('the near-eye prototype keeps diagonal FOV and author bar contrast separate from CPD, MTF50 and panel refresh',()=>{
 const r=data.domains.xr.rows.find(r=>r.id==='choi2025_holographic_ned'),v=r.values;
 assert.equal(v.dfov.value,60);assert.equal(v.mtf.value,null);assert.match(v.spatial_protocol.note,/Michelson/);assert.match(v.spatial_protocol.value,/cycles\/mm/);
 for(const id of ['hfov','vfov','ufov','hz','latency','width','height','cutoff_white','cutoff_rb','ppd'])assert.equal(v[id],undefined);
 assert.equal(v.eyebox.value,null);assert.match(r.measurement_scope,/450\/520\/638/);
});

test('measured directional widths require a physical wavelength and cannot silently contain simulation or invalid values',()=>{
 assert.equal(validateDevices(data),true);
 for(const edit of [r=>delete r.values.wavelength_nm,r=>r.values.fwhm_x_um.value=-.5,r=>r.values.fwhm_y_um.basis='model']){
  const copy=structuredClone(data);edit(copy.domains.metalens.rows.find(r=>r.id==='lin2025_na09_650'));assert.throws(()=>validateDevices(copy),/PSF FWHM/);
 }
 const conflict=structuredClone(data);conflict.domains.metalens.rows.find(r=>r.id==='balli2020_merged20_1000').values.efficiency_band_mean_pct.value=61;assert.throws(()=>validateDevices(conflict),/unresolved/);
});

test('new measurements and their original references use the existing shared scatter model without altering old spectral focus points',()=>{
 const workspace=createWorkspace(load(),data),domain=workspace.domains.find(d=>d.id==='metalens');
 assert.equal(axisPoints(domain.rows,'wavelength_nm','measured_focal_um').length,57);
 assert.equal(axisPoints(domain.rows.filter(r=>studies.includes(r.study_id)),'wavelength_nm','fwhm_x_um').length,10);
 assert.equal(axisPoints(domain.rows,'efficiency_lambda_nm','efficiency_at_lambda_pct').length,196);
 assert.equal(axisPoints(domain.rows,'na','efficiency_band_mean_pct').length,17);
 for(const r of domain.rows)for(const v of Object.values(r.values))for(const s of valueSources(v))assert.ok(workspace.sources.has(s));
 assert.equal(data.domains.phone.rows.length,37);assert.equal(data.domains.xr.rows.filter(r=>r.evidence_type!=='study').length,8);
});

test('Choi Fig. 3e separates five target captures from Fig. S10 and the display wavelengths',()=>{
 const rows=lens.rows.filter(r=>r.id.startsWith('choi2025_usaf_g4_'));
 assert.equal(rows.length,5);
 for(const [i,r] of rows.entries()){
  const v=r.values, width=v.resolved_test_line_width_um;
  assert.equal(r.specimen_id,'rgb_usaf_relay');
  assert.equal(r.study_id,'choi2025');
  assert.equal(r.achromatic_type,'discrete');
  assert.equal(r.visible_light_use,true);
  assert.deepEqual(v.illumination.sample_wavelengths_nm,[[450],[532],[635],[450,635],[450,532,635]][i]);
  assert.deepEqual(v.illumination.target_elements,[5,6]);
  assert.equal(v.illumination.target_group,4);
  assert.equal(v.illumination.refocus_between_colors,null);
  assert.equal(v.chromatic.reference_plane_um,null);
  assert.equal(v.mtf_curve.value,null);
  assert.equal(v.measured_focal_um,undefined);
  assert.equal(v.fwhm_um,undefined);
  if(i<3){
   assert.equal(v.wavelength_nm.value,[450,532,635][i]);
   assert.equal(width.value,Number((500/28.50/v.illumination.target_scale_divisor).toFixed(2)));
   assert.equal(width.report_scope,'shared_rgb_statement');
   assert.equal(width.resolution_limit,false);
   assert.equal(width.target_element_origin,'atlas');
   assert.ok(width.sourceIds.includes('choi_rgb_ned_fig3_2025'));
  }else{
   assert.equal(width.value,null);
   assert.equal(width.basis,'unresolved');
   assert.equal(v.wavelength_nm,undefined);
  }
 }
 assert.match(rows[3].values.chromatic.value,/红蓝/);
 assert.match(rows[4].values.chromatic.value,/彗差/);
 assert.deepEqual(axisPoints(rows,'wavelength_nm','resolved_test_line_width_um').map(({x,y})=>[x,y]),
   [[450,2.74],[532,2.74],[635,2.74]]);
});

test('Abbe references use the projection objective and cannot become experimental lens resolutions',()=>{
 for (const mutate of [
   v=>{v.input_objective_abbe_um.input_objective_na=v.na.value;},
   v=>{v.input_objective_abbe_um.basis='measured';},
   v=>{v.input_objective_abbe_um.wavelength_nm=635;},
   v=>{delete v.illumination.input_objective;}
 ]){
  const copy=structuredClone(data);
  mutate(copy.domains.metalens.rows.find(r=>r.id==='choi2025_rgb_usaf_450').values);
  assert.throws(()=>validateDevices(copy),/input objective Abbe context/);
 }
});
