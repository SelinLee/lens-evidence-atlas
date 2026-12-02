import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateDevices} from '../scripts/devices.mjs';
import {load} from '../scripts/catalog.mjs';
import {createWorkspace,groupRows,hasVisibleLight,axisPoints,valueSources} from '../web/workspace-data.js';
const data=JSON.parse(fs.readFileSync(new URL('../data/devices.json',import.meta.url)));
const rows=data.domains.metalens.rows;
const get=id=>rows.find(r=>r.id===id);

test('Chen 2019 keeps focal variation, fixed-plane PSFs and a separate imaging specimen distinct',()=>{
 const ach=get('chen2019_achromatic_na02'),control=get('chen2019_chromatic_control_na02'),image=get('chen2019_imaging120');
 assert.equal(new Set([ach,control,image].map(r=>r.specimen_id)).size,3);
 for(const [r,variation]of [[ach,6],[control,30]]){
  const v=r.values;assert.equal(v.diameter_um.value,26.4);assert.equal(v.na.value,.2);assert.equal(v.design_focal_um.value,67);
  assert.equal(v.focus_variation_um.value,variation);assert.equal(v.focus_variation_um.statistic,'author_reported_band_variation');
  assert.deepEqual(v.focus_variation_um.sample_wavelengths_nm,[460,490,520,550,580,610,640,670,700]);
  assert.equal(v.wavelength_nm.value,null);assert.equal(v.measured_focal_um,undefined);
  assert.match(v.focus_variation_protocol.value,/460nm焦面/);
 }
 assert.equal(ach.values.focus_variation_um.approximate,true);assert.match(ach.values.focus_variation_um.display,/约6/);
 assert.equal(image.values.diameter_um.value,120);assert.equal(image.values.na.value,.05);
 for(const k of ['design_focal_um','focus_variation_um','lambda_min_nm','lambda_max_nm','fwhm_um','strehl','efficiency_at_lambda_pct'])assert.equal(image.values[k],undefined);
 assert.equal(image.values.wavelength_nm.value,null);assert.match(image.values.wavelength_nm.display,/40nm/);
 assert.match(ach.values.efficiency_protocol.value,/圆孔透过功率/);
 assert.match(ach.values.strehl.note,/第二瓣/);assert.equal(ach.values.strehl.value,null);
 assert.ok(rows.filter(r=>r.study_id==='chen2019').every(r=>!r.values.efficiency_at_lambda_pct));
});

test('Li RGB measurements preserve printed directional widths and keep aggregate shift off spectral rows',()=>{
 const summary=get('li2021_na07_summary'),low=get('li2021_na03_summary');
 assert.equal(summary.values.focus_variation_um.value,1);assert.equal(summary.values.focus_variation_um.statistic,'maximum_pairwise_difference');
 assert.deepEqual(summary.values.focus_variation_um.sample_wavelengths_nm,[488,532,658]);
 assert.equal(summary.values.wavelength_nm.value,null);assert.equal(low.values.focus_variation_um,undefined);
 assert.match(low.values.wavelength_nm.display,/470\/548\/647/);
 for(const [wave,width,sr,panel]of [[488,.351,1,'F'],[532,.391,.98,'G'],[658,.485,.97,'H']]){
  const r=get('li2021_na07_'+wave),v=r.values;
  assert.equal(r.specimen_id,summary.specimen_id);assert.equal(v.fwhm_x_um.value,width);assert.equal(v.strehl.value,sr);
  assert.match(v.fwhm_x_um.location,new RegExp('Fig.2'+panel));assert.equal(v.fwhm_x_um.basis,'measured');
  assert.equal(v.strehl.basis,'derived_from_measurement');assert.equal(v.strehl.approximate,true);
  for(const k of ['fwhm_y_um','fwhm_um','measured_focal_um','design_focal_um','focus_variation_um','lambda_min_nm','lambda_max_nm'])assert.equal(v[k],undefined);
 }
 const li=rows.filter(r=>r.study_id==='li2021');
 assert.ok(li.filter(r=>['na03','na07'].includes(r.specimen_id)).every(r=>r.values.height_nm.value===600&&r.values.diameter_um.value===2000));
 assert.ok(li.every(r=>!r.values.efficiency_at_lambda_pct));
});

test('bandwise focus variation requires wavelengths and a method rather than masquerading as signed focal shift',()=>{
 assert.equal(validateDevices(data),true);
 for(const change of [
  r=>delete r.values.focus_variation_protocol,
  r=>r.values.focus_variation_um.value=-1,
  r=>r.values.focus_variation_um.sample_wavelengths_nm=[488,488],
  r=>r.values.focus_variation_um.sample_wavelengths_nm=[488],
  r=>r.values.wavelength_nm.value=488,
  r=>r.values.focus_variation_um.statistic='signed_shift',
  r=>r.values.focus_variation_um.calculation_origin='atlas',
  r=>r.values.focus_variation_um.basis='model'
 ]){
  const copy=structuredClone(data);change(copy.domains.metalens.rows.find(r=>r.id==='li2021_na07_summary'));
  assert.throws(()=>validateDevices(copy),/focal variation context/);
 }
});

test('visible-only summary records retain one publication while known infrared wavelengths still take precedence',()=>{
 const atlas=createWorkspace(load(),data),domain=atlas.domains.find(d=>d.id==='metalens');
 for(const study of ['chen2019','li2021']){
  const selected=domain.rows.filter(r=>r.study_id===study);assert.equal(groupRows(selected).length,1);
  assert.ok(selected.every(r=>hasVisibleLight(domain,r)));
  for(const r of selected)for(const v of Object.values(r.values))for(const id of valueSources(v))assert.ok(atlas.sources.has(id));
 }
 assert.equal(hasVisibleLight(domain,{visible_light_use:true,values:{}}),true);
 assert.equal(hasVisibleLight(domain,{visible_light_use:true,values:{wavelength_nm:{value:1000}}}),false);
 assert.equal(axisPoints(domain.rows,'na','focus_variation_um').length,13);
 assert.equal(axisPoints(domain.rows,'wavelength_nm','measured_focal_um').length,57);
 assert.equal(axisPoints(domain.rows.filter(r=>r.study_id==='li2021'),'wavelength_nm','fwhm_x_um').length,5);
});

test('Chen spectral rows keep the axial scan, fixed-plane spot, target and broadband efficiency protocols distinct',()=>{
 const spectral = stem => rows.filter(r => r.id.startsWith('chen2019_'+stem));
 const centers = list => list.map(r => r.values.wavelength_nm.value);
 assert.deepEqual(centers(spectral('ach_axial_')), [460,490,520,550,580,610,640,670,700]);
 assert.deepEqual(centers(spectral('ach_spot_')), [460,500,540,580,620,660,700]);
 const images = spectral('imaging_chart_');
 assert.deepEqual(centers(images), [470,500,530,560,590,620,650,680]);
 assert.ok(images.every(r => r.specimen_id === 'imaging120' && r.values.illumination_bandwidth_nm.value === 40 &&
   r.values.illumination.refocus_between_wavelengths === null));
 assert.equal(get('chen2019_ach_power_broadband').values.wavelength_nm, undefined);
 assert.equal(get('chen2019_control_fixed_profiles').values.psf_protocol.individual_panel_wavelengths_nm, null);
});

test('Ji microwave lens preserves band mean and single-frequency peak without assigning an exact measured focus',()=>{
 const selected=rows.filter(r => r.study_id === 'ji2022microwave');
 assert.equal(groupRows(selected).length,1);
 assert.equal(new Set(selected.map(r => r.specimen_id)).size,1);
 assert.ok(selected.every(r => r.visible_light_use === false && !r.values.measured_focal_um));
 const band=get('ji2022microwave_band').values, peak=get('ji2022microwave_eff_peak').values;
 assert.equal(band.efficiency_band_mean_pct.value,78.9);
 assert.equal(band.cylindrical_aperture_width_um.value,324000);
 assert.equal(band.diameter_um,undefined);
 assert.equal(peak.efficiency_at_lambda_pct.value,82.3);
 assert.equal(peak.frequency_thz.original_frequency_ghz,11.2);
});

test('Lin 2016 separates the shared RGB branch, model widths, LCD image and lateral splitter',()=>{
 const study=rows.filter(r=>r.study_id==='lin2016interleaved');
 const included=study.filter(r=>!r.comparison_exclusion);
 assert.equal(included.length,6);
 assert.ok(included.every(r=>r.achromatic_type==='discrete'&&r.visible_light_use));
 assert.equal(study.filter(r=>r.comparison_exclusion).length,5);
 const waveRows=included.filter(r=>r.values.shared_axial_branch_plane_um);
 assert.deepEqual(waveRows.map(r=>r.values.wavelength_nm.value),[480,550,620]);
 for(const {values} of waveRows){
  assert.equal(values.shared_axial_branch_plane_um.value,100);
  assert.equal(values.shared_axial_branch_plane_um.approximate,true);
  for(const id of ['measured_focal_um','focus_variation_um','efficiency_at_lambda_pct','fwhm_y_um'])assert.equal(values[id],undefined);
 }
 const measured=waveRows[1].values,modeled=get('lin2016interleaved_axial_model_550').values;
 assert.equal(measured.fwhm_x_um.value,.683);
 assert.equal(measured.fwhm_x_um.basis,'measured');
 assert.equal(modeled.simulated_psf_fwhm_x_um.value,.640);
 assert.equal(modeled.simulated_psf_fwhm_x_um.basis,'model');
 assert.equal(modeled.fixed_psf_plane_um.value,measured.fixed_psf_plane_um.value);
 const lcd=get('lin2016interleaved_lcd').values;
 assert.equal(lcd.imaging_magnification_abs.value,1/6);
 assert.equal(lcd.wavelength_nm,undefined);
});

test('Li 2017 assigns the RGB focus, width and efficiency to the M1 model',()=>{
 const study=rows.filter(r=>r.study_id==='li2017dispersion');
 const eligible=study.filter(r=>!r.comparison_exclusion);
 assert.equal(eligible.length,4);
 assert.ok(eligible.every(r=>r.achromatic_type==='discrete'&&r.specimen_id==='m1'));
 const colors=eligible.filter(r=>r.values.wavelength_nm);
 const values=id=>colors.map(r=>r.values[id].value);
 assert.deepEqual(values('wavelength_nm'),[473,532,632.8]);
 assert.deepEqual(values('simulated_focal_um'),[10.19,10.19,9.89]);
 assert.deepEqual(values('simulated_focal_offset_from_design_um'),[.19,.19,-.11]);
 assert.deepEqual(values('simulated_fwhm_um'),[.38,.4374,.4906]);
 assert.deepEqual(values('simulated_focusing_efficiency_pct'),[21.13,54.66,31.49]);
 assert.equal(eligible[0].values.simulated_spectral_focus_span_um.value,.3);
 for(const r of study){
  for(const key of ['measured_focal_um','fwhm_um','efficiency_at_lambda_pct','axial_focus_offset_um'])assert.equal(r.values[key],undefined);
 }
 const row=colors[2];
 const modified=structuredClone(data);
 const same=modified.domains.metalens.rows.find(r=>r.id===row.id);
 same.values.simulated_focal_offset_from_design_um.value=.11;
 assert.throws(()=>validateDevices(modified),/simulated focal offset from design/);
});
