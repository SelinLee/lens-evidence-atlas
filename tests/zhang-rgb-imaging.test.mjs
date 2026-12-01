import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {load} from '../scripts/catalog.mjs';
import {axisPoints,createWorkspace,filteredRows,valueSources} from '../web/workspace-data.js';

const data=JSON.parse(fs.readFileSync(new URL('../data/devices.json',import.meta.url)));
const atlas=createWorkspace(load(),data);
const domain=atlas.domains.find(candidate=>candidate.id==='metalens');
const studyRows=filteredRows(domain,{visible:true,achromatic:'discrete',models:null})
 .filter(row=>row.study_id==='zhang2025rgbimaging');
const paper='device-zhang_rgb_imaging_2025';

test('Zhang Fig. 2 identifies three experimental spectra and x/y curves without numerical MTF',()=>{
 assert.equal(studyRows.length,19);
 assert.deepEqual([...new Set(studyRows.map(row=>row.paper))],[paper]);
 assert.deepEqual([...new Set(studyRows.map(row=>row.specimen_id))],['rgb_d410','rgb_d410_projected_usaf','rgb_d410_image_recovery']);
 const optical=studyRows.filter(row=>row.id.includes('_psf_'));
 assert.deepEqual(axisPoints(optical,'wavelength_nm','diameter_um').map(({x,y})=>[x,y]),[[488,410],[550,410],[633,410]]);
 for(const [row,panel] of optical.map((row,index)=>[row,['c','b','a'][index]])){
  const values=row.values;
  const curve=values.mtf_curve;
  assert.equal(values.psf_protocol.polarization,'x_linear');
  assert.equal(values.psf_protocol.evaluation_plane,'focal_plane_selection_unreported');
  assert.equal(values.measured_focal_um.value,null);
  assert.equal(values.fwhm_um.value,null);
  assert.equal(curve.basis,'measured');
  assert.match(curve.location,new RegExp(`Fig\\. 2${panel}`));
  assert.deepEqual(curve.directions,['x','y']);
  assert.equal(curve.frequency_unit,'lp/mm');
  assert.deepEqual(curve.frequency_range_lpmm,[0,2000]);
  assert.equal(curve.calculation_method,null);
  assert.equal(curve.normalization,null);
  assert.equal(curve.field_point_deg,null);
  assert.deepEqual(curve.data_availability,{status:'curves_only',author_numeric_mtf:null,raw_psf:null,independently_recomputed_mtf:null});
  assert.equal(values.mtf_spatial_frequency_lpmm,undefined);
  assert.ok(valueSources(curve).every(source=>atlas.sources.get(source).publication_source===paper));
 }
});

test('Zhang Fig. 3 target feature width belongs to the RGB imaging system and carries processing limits',()=>{
 const chart=studyRows.find(row=>row.id==='zhang2025rgbimaging_usaf');
 const width=chart.values.resolved_test_line_width_um;
 assert.equal(width.value,.775);
 assert.equal(width.target_group,9);
 assert.equal(width.target_element,3);
 assert.equal(width.processing_stage,'capture_and_contrast_enhancement_displayed');
 assert.equal(width.contrast_threshold,null);
 assert.deepEqual(width.sample_wavelengths_nm,[633,550,488]);
 assert.equal(chart.values.wavelength_nm,undefined);
 assert.equal(chart.values.fwhm_um,undefined);
 assert.equal(chart.values.mtf_curve,undefined);
 assert.equal(axisPoints(studyRows,'diameter_um','resolved_test_line_width_um').length,1);
 assert.ok(valueSources(width).every(source=>atlas.sources.get(source).publication_source===paper));
});

test('Zhang retains optical capture and processing stages at their published figure conditions',()=>{
 const aperture=studyRows.find(row=>row.id==='zhang2025rgbimaging_aperture');
 assert.match(aperture.values.material.value,/c-Si.*蓝宝石/);
 assert.match(aperture.values.material.note,/模拟偏折效率/);
 const charts=studyRows.filter(row=>/usaf_(captured|contrast_enhanced)_/.test(row.id));
 assert.deepEqual(charts.map(row=>row.values.wavelength_nm.value),[488,488,550,550,633,633]);
 assert.deepEqual(charts.map(row=>row.values.chromatic.basis),['measured','reconstruction','measured','reconstruction','measured','reconstruction']);
 assert.ok(charts.every(row=>row.specimen_id==='rgb_d410_projected_usaf'&&row.values.chromatic.figure_scale_bar_um===2));
 const imagePairs=studyRows.filter(row=>row.specimen_id==='rgb_d410_image_recovery');
 assert.deepEqual(imagePairs.map(row=>row.values.chromatic.color_channel),['red','red','green','green','blue','blue','rgb','rgb']);
 for(const [index,row] of imagePairs.entries()){
  const {chromatic,wavelength_nm}=row.values;
  assert.equal(wavelength_nm.value,null);
  assert.equal(chromatic.processing_stage,index%2?'neural_network_restoration':'captured');
  assert.equal(chromatic.basis,index%2?'reconstruction':'measured');
  assert.equal(chromatic.figure_scale_bar_um,index%2?5:undefined);
  assert.ok(valueSources(chromatic).every(source=>atlas.sources.get(source).publication_source===paper));
 }
 for(const metric of ['measured_focal_um','efficiency_at_lambda_pct','mtf_value','psnr_db','ssim']){
  assert.equal(axisPoints([...charts,...imagePairs],'diameter_um',metric).length,0);
 }
});

test('Zhang application readings link the target width, optical curves and restored images to their own stages',()=>{
 const data=JSON.parse(fs.readFileSync(new URL('../data/application_requirements.json',import.meta.url)));
 const tasks=data.applications.flatMap(app=>app.tasks);
 function results(taskId,metricId){
  const task=tasks.find(item=>item.id===taskId);
  return task.metrics.find(metric=>metric.id===metricId).results.filter(r=>r.study_id==='zhang2025rgbimaging');
 }
 const rowFor=result=>studyRows.find(row=>row.id===result.record_id);
 const [width]=results('rgb-target-detail','line-width');
 assert.equal(rowFor(width).values.resolved_test_line_width_um.target_group,9);
 assert.match(width.value,/0\.775 μm/);
 for(const r of results('rgb-target-detail','target-elements')){
  const row=rowFor(r);
  assert.equal(row.values.chromatic.processing_stage,r.kind.includes('增强')?'contrast_enhanced':'captured');
  assert.ok(r.value.includes(row.values.wavelength_nm.value+' nm'));
 }
 for(const r of results('three-color-common-focus','psf-mtf')){
  assert.deepEqual(rowFor(r).values.mtf_curve.directions,['x','y']);
  assert.match(r.value,/曲线/);
 }
 for(const [metric,stage] of [['capture','captured'],['restoration','neural_network_restoration']]){
  const readings=results('rgb-image-restoration',metric);
  assert.deepEqual(readings.map(r=>rowFor(r).values.chromatic.color_channel),['red','green','blue','rgb']);
  assert.ok(readings.every(r=>rowFor(r).values.chromatic.processing_stage===stage));
 }
});
