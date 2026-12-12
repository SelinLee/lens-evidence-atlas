import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {load} from '../scripts/catalog.mjs';
import {validateDevices} from '../scripts/devices.mjs';
import {createWorkspace,groupRows,axisPoints,hasVisibleLight} from '../web/workspace-data.js';
const data=JSON.parse(readFileSync(new URL('../data/devices.json',import.meta.url))),domain=data.domains.metalens;
const ws=createWorkspace(load(),data),lens=ws.domains.find(d=>d.id==='metalens'),li=lens.rows.filter(r=>r.study_id==='li2021');
const added=li.filter(r=>r.id.startsWith('li2021_na03_patent_')),find=id=>added.find(r=>r.id==='li2021_na03_patent_'+id);
const a='device-li_rgb_vr_patent_a1_2021',b='device-li_rgb_vr_patent_b2_2023';

test('Li 2021 original inventor disclosure supports two additional unambiguous spectral FWHMs and explicitly retains the blue printed width',()=>{
 assert.equal(li.length,40);assert.equal(added.length,4);assert.equal(groupRows(li).length,1);
 assert.equal(groupRows(li)[0].paper,'device-li_rgb_vr_2021');
 assert.ok(added.every(r=>hasVisibleLight(lens,r)));
 assert.deepEqual(axisPoints(added,'wavelength_nm','fwhm_x_um').map(p=>[p.x,p.y]),[[548,.787],[648,.94]]);
 const blue=find('blue_470_480').values;
 assert.equal(blue.wavelength_nm.value,null);assert.deepEqual(blue.wavelength_nm.alternative_reports.map(x=>x.value),[470,480]);
 assert.equal(blue.fwhm_x_um.value,null);assert.equal(blue.fwhm_x_um.original_value,680);assert.equal(blue.fwhm_x_um.original_unit,'nm');assert.match(blue.fwhm_x_um.display,/680 nm/);
 for(const [wave,width,letter] of [[548,787,'E'],[648,940,'F']]){
  const r=find(String(wave)),v=r.values;assert.equal(r.specimen_id,'na03');assert.equal(v.diameter_um.value,2000);assert.equal(v.na.value,.3);
  assert.equal(v.fwhm_x_um.value,width/1000);assert.equal(v.fwhm_x_um.source,a);assert.equal(v.fwhm_x_um.basis,'measured');assert.match(v.fwhm_x_um.location,new RegExp('Fig.10'+letter));
  assert.equal(v.psf_protocol.focal_plane_selection,'common_plane');assert.deepEqual(v.psf_protocol.linewidth_bound_nm,{operator:'>',value:5});assert.equal(v.psf_protocol.sampling_um,null);
  assert.equal(v.measured_focal_um.value,null);assert.equal(v.focus_variation_um,undefined);assert.equal(v.efficiency_at_lambda_pct,undefined);
 }
 assert.equal(ws.sources.get(a).publication_source,'device-li_rgb_vr_2021');assert.equal(ws.sources.get(b).publication_source,'device-li_rgb_vr_2021');
 assert.equal(li.find(r=>r.id==='li2021_target_na03_target_647').values.wavelength_nm.value,647);
});

test('Li 532 nm patent MTF is an author curve with two directions and unspecified specimen identity, not a 2 mm or measured focal-shift result',()=>{
 const r=find('532_mtf'),v=r.values,m=v.mtf_curve;
 assert.equal(r.specimen_id,'na03_mtf_unconfirmed');assert.equal(v.na.value,.3);assert.equal(v.diameter_um,undefined);assert.equal(v.wavelength_nm.value,532);assert.equal(v.strehl.value,.95);assert.equal(v.strehl.basis,'derived_from_measurement');
 assert.equal(v.psf_protocol.illumination_linewidth_nm,1);assert.equal(v.psf_protocol.sampling_um,null);
 assert.equal(m.basis,'measured');assert.equal(m.frequency_unit,'lp/mm');assert.deepEqual(m.frequency_range,[0,700]);assert.deepEqual(m.directions,['tangential','sagittal']);assert.equal(m.ordinate_unit,'percent');assert.equal(m.field_point_deg,null);assert.equal(m.normalization,null);assert.equal(m.calculation_method,null);assert.equal(m.data_availability.raw_psf,null);assert.equal(m.data_availability.author_numeric_mtf,null);
 assert.equal(axisPoints(added,'wavelength_nm','measured_focal_um').length,0);assert.equal(axisPoints(added,'wavelength_nm','mtf_spatial_frequency_lpmm').length,0);
 assert.equal(validateDevices(data),true);
 for(const mutate of [x=>x.mtf_curve.frequency_unit='cycles/degree',x=>x.mtf_curve.directions=['sagittal'],x=>x.mtf_curve.data_availability.raw_psf='publication-plot.png',x=>x.mtf_curve.basis='derived_from_measurement']){
  const d=structuredClone(data);mutate(d.domains.metalens.rows.find(r=>r.id==='li2021_na03_patent_532_mtf').values);assert.throws(()=>validateDevices(d),/author directional MTF curve context/);
 }
});

const targetRows=li.filter(r=>/^li2021_target_na0[37]_(mix|band)_/.test(r.id));
const bandRows=targetRows.filter(r=>r.id.includes('_band_'));

test('Li two-colour photographs distinguish known low-NA pairs from unidentified high-NA panels',()=>{
 const mix=targetRows.filter(r=>r.id.includes('_mix_'));
 assert.equal(mix.length,6);
 assert.deepEqual(mix.map(r=>r.values.illumination.color_channels),[null,null,null,['green','red'],['blue','green'],['blue','red']]);
 for(const [i,row] of mix.entries()){
  const v=row.values;
  assert.equal(row.specimen_id,i<3?'na07_target':'na03_target');
  assert.equal(v.na.value,i<3?.7:.3);
  assert.equal(v.illumination.source,i<3?'device-li_rgb_vr_pdf_2021':a);
  assert.ok(v.illumination.location.includes(i<3?'Fig. 3'+'DEF'[i]:'Fig. 14'+'ABC'[i-3]));
  assert.equal(v.wavelength_nm.value,null);
  assert.equal(v.resolved_test_line_width_um,undefined);
 }
});

test('Li source bandwidth has its own axis and does not supply missing center wavelengths',()=>{
 assert.equal(bandRows.length,9);
 assert.deepEqual(bandRows.map(r=>r.values.illumination_bandwidth_nm.value),[5,5,5,15,15,15,30,30,30]);
 assert.deepEqual(axisPoints(bandRows,'wavelength_nm','illumination_bandwidth_nm').map(p=>[p.x,p.y]),[[470,5],[548,5],[648,5]]);
 assert.deepEqual(bandRows.map(r=>r.values.wavelength_nm.value),[470,548,648,null,null,null,null,null,null]);
 for(const [i,r] of bandRows.entries()){
  assert.equal(r.specimen_id,'na03_target');
  assert.equal(r.values.illumination_bandwidth_nm.source,a);
  assert.ok(r.values.illumination_bandwidth_nm.location.includes('Fig. 15'+'ABCDEFGHI'[i]));
  assert.equal(r.values.imaging_capture_protocol.refocus_between_colors,null);
  assert.equal(r.values.imaging_capture_protocol.illumination_objective_na,.28);
  assert.equal(r.values.na.value,.3);
 }
 const low=li.find(r=>r.id==='li2021_target_na03_target_647').values;
 assert.equal(low.illumination_bandwidth_nm.value,null);
 assert.deepEqual(low.illumination_bandwidth_nm.bound,{operator:'>',value:5});
 assert.ok(targetRows.every(r=>hasVisibleLight(lens,r)&&r.achromatic_type==='discrete'&&r.values.mtf_curve.value===null));
});

test('Li target and beam tasks link to the measured lens with no unassigned 532 nm comparison',()=>{
 const apps=JSON.parse(readFileSync(new URL('../data/application_requirements.json',import.meta.url)));
 const task=id=>apps.applications.flatMap(x=>x.tasks).find(t=>t.id===id);
 const results=(id,key)=>task(id).metrics.filter(m=>!key||m.id===key).flatMap(m=>m.results).filter(r=>r.study_id==='li2021');
 const camera=results('rgb-target-detail');
 for(const r of targetRows)assert.ok(camera.some(x=>x.record_id===r.id));
 assert.deepEqual(results('rgb-target-detail','source-linewidth').map(x=>x.record_id),bandRows.map(r=>r.id));
 for(const key of ['width','strehl'])assert.deepEqual(results('three-color-common-focus',key).map(r=>r.record_id),[488,532,658].map(w=>'li2021_na07_'+w));
 assert.deepEqual(results('three-color-common-focus','psf-mtf'),[]);
 assert.ok(task('three-color-common-focus').metrics.find(m=>m.id==='psf-mtf').basisRefs.some(r=>r.source_id===a&&r.anchor==='#page=22'));
 assert.ok(li.filter(r=>['li2021_na07_summary','li2021_na03_summary'].includes(r.id)).every(r=>r.values.efficiency_protocol.value===null));
});
