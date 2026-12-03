import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateDevices} from '../scripts/devices.mjs';
import {load} from '../scripts/catalog.mjs';
import {createWorkspace,filteredRows,axisPoints} from '../web/workspace-data.js';
const d=JSON.parse(fs.readFileSync(new URL('../data/devices.json',import.meta.url)));
const lens=d.domains.metalens;

test('research entries require study identity, scope, per-cell provenance and evidence basis',()=>{
 assert.equal(validateDevices(d),true);
 for(const change of [r=>delete r.study_id,r=>delete r.measurement_scope,r=>delete r.values.diameter_um.basis,r=>r.values.diameter_um.source='missing',r=>r.values.diameter_um.location='']){
  const copy=structuredClone(d);change(copy.domains.metalens.rows[0]);assert.throws(()=>validateDevices(copy));
 }
});
test('Shrestha nominal geometry and reported NA conflicts remain distinct from measured curves',()=>{
 const rows=lens.rows.filter(r=>r.study_id==='shrestha2018' && ['m1a','m1b','m2','m3'].includes(r.specimen_id) && !r.values.wavelength_nm);assert.equal(rows.length,4);
 const byId=new Map(rows.map(r=>[r.id,r]));
 for(const [id,diameter,focal,lo,hi] of [['m1a',100,200,1300,1650],['m1b',100,200,1200,1650],['m2',200,800,1200,1650],['m3',100,30,1200,1400]]){
  const values=byId.get('shrestha2018_'+id).values;
  assert.deepEqual([values.diameter_um.value,values.design_focal_um.value,values.lambda_min_nm.value,values.lambda_max_nm.value],[diameter,focal,lo,hi]);
  assert.equal(values.design_focal_um.basis,'reported_configuration');
  assert.equal(values.measured_focal_um,undefined);assert.equal(values.psnr_db,undefined);
 }
 for(const id of ['m2','m3'])assert.equal(byId.get('shrestha2018_'+id).values.na.value,null);
 for(const id of ['m1b','m2']){const bound=byId.get('shrestha2018_'+id).values.strehl;assert.equal(bound.value,null);assert.match(bound.display,/>0.8/);}
});
test('eligibility follows original optical evidence when headings or index abstracts are incomplete',()=>{
 const active = new Set(lens.rows.map(row=>row.study_id));
 const excluded = [
  'tseng2021','engelberg2020','froch2025','colburn2018','yoon2026',
  'bayati2022','bayati2020','seong2026','colburn2020quartic',
 ];
 for(const id of excluded) assert.ok(!active.has(id),id);
 for(const id of ['li2022','arbabi2016metamolecule','zhang2025rgbimaging','sawant2021hybrid','eisenbach2015dualfzp','zhao2015geometricphase']){
  assert.ok(active.has(id),id);
 }
});
test('Kang spectral rows retain the two physical specimens and original measured sequences',()=>{
 const rows=lens.rows.filter(r=>r.study_id==='kang2026'&&Number.isFinite(r.values.measured_focal_um?.value));assert.equal(rows.length,15);assert.equal(new Set(rows.map(r=>r.specimen_id)).size,2);
 const si=rows.filter(r=>r.specimen_id==='kang_sinx'),zr=rows.filter(r=>r.specimen_id==='kang_zro2');
 assert.deepEqual(si.map(r=>r.values.wavelength_nm.value),[320,375,405,430,450]);
 assert.deepEqual(si.map(r=>r.values.measured_focal_um.value),[656,584,656,592,624]);
 assert.deepEqual(si.map(r=>r.values.fwhm_um.value),[4.0297,3.7392,3.6911,4.9220,4.9556]);
 assert.deepEqual(si.map(r=>r.values.strehl.value),[.67,.80,.94,.76,.79]);
 assert.deepEqual(zr.map(r=>r.values.measured_focal_um.value),[1320,1100,1100,1380,1440,1530,1380,1410,1350,1380]);
 const maxError=Math.max(...si.map(r=>Math.abs(r.values.measured_focal_um.value-626)/626*100));
 const meanError=zr.reduce((sum,r)=>sum+Math.abs(r.values.measured_focal_um.value-1400)/1400*100,0)/zr.length;
 assert.ok(Math.abs(maxError-6.7)<.05);assert.ok(Math.abs(meanError-6.9)<.05);
 for(const r of rows){assert.equal(r.values.na.value,null);assert.equal(r.values.strehl.basis,'derived_from_measurement');assert.equal(r.values.measured_focal_um.basis,'measured');}
});
test('external macro SNR means, SD and sample count are retained without contaminating native modules',()=>{
 const rows=d.domains.phone.rows.filter(r=>r.study_id==='vennela2026');assert.equal(rows.length,14);
 assert.ok(rows.every(r=>r.module==='external_macro'));assert.equal(new Set(rows.map(r=>r.specimen_id)).size,2);
 const i=rows.find(r=>r.id==='vennela_iphone15_frontal'),a=rows.find(r=>r.id==='vennela_a23_frontal');
 assert.equal(i.values.snr.value,4.74);assert.equal(i.values.snr_sd.value,2.50);assert.equal(a.values.snr.value,4.16);
 for(const r of rows){const v=r.values.snr;assert.equal(v.statistic,'mean');assert.deepEqual(v.uncertainty,{type:'SD',value:r.values.snr_sd.value,n:30});assert.match(v.note,/外接/);assert.match(v.display,/±/);}
 assert.ok(d.domains.phone.rows.filter(r=>r.module==='main').every(r=>r.values.snr===undefined));
 const bad=structuredClone(d);bad.domains.phone.rows.find(r=>r.id===i.id).values.snr.uncertainty.value=-1;assert.throws(()=>validateDevices(bad),/uncertainty/);
});
test('XR cutoff frequency is not MTF50, a dimensionless MTF value, display PPD or chromatic shift',()=>{
 for(const [id,redblue,white] of [['vive_2022_study',6,9],['vive_pro_2022_study',8,12]]){
  const v=d.domains.xr.rows.find(r=>r.id===id).values;assert.equal(v.cutoff_rb.value,redblue);assert.equal(v.cutoff_white.value,white);assert.equal(v.cutoff_white.approximate,true);assert.equal(v.mtf.value,null);assert.match(v.cutoff_white.note,/未给统一截止阈值/);
 }
 assert.equal(d.domains.xr.rows.find(r=>r.id==='vive_pro2_2022_study').values.cutoff_white,undefined);
});
test('literature domain and accessory selector use the shared data model and traceable unit-consistent points',()=>{
 const workspace=createWorkspace(load(),d),domain=workspace.domains.find(v=>v.id==='metalens');
 assert.equal(domain.name,'消色差超透镜与折超混合透镜（文献）');assert.equal(domain.category,'文献器件与计算成像');assert.equal(domain.rows.length,2249);
 const rows=filteredRows(domain,{module:'main',query:'',models:null,evidence:'research'});assert.equal(rows.length,1701);
 const ps=axisPoints(rows,'wavelength_nm','measured_focal_um');assert.equal(ps.length,30);
 for(const row of domain.rows)for(const value of Object.values(row.values)){assert.ok(workspace.sources.has(value.source));assert.ok(value.location);assert.ok(value.note);}
});

test('Shrestha retains the exact 33 measured wavelength labels without treating figures as raw focal data', () => {
 const workspace = createWorkspace(load(), d);
 const domain = workspace.domains.find(candidate => candidate.id === 'metalens');
 const rows = domain.rows.filter(row => row.study_id === 'shrestha2018' && ['m1a','m1b','m2','m3'].includes(row.specimen_id));
 assert.equal(rows.length, 37);
 assert.equal(new Set(rows.map(row => row.specimen_id)).size, 4);
 assert.equal(workspace.sources.get('device-shrestha_achromatic_si_2018').publication_source, 'device-shrestha_achromatic_2018');
 const common = [1200, 1250, 1300, 1350, 1400, 1450, 1500, 1550, 1600, 1650];
 const printed = {
  m1a: [1300, 1360, 1420, 1480, 1510, 1570, 1630, 1660],
  m1b: common, m2: common, m3: common.slice(0, 5),
 };
 const measured = rows.filter(row => row.values.wavelength_nm);
 for (const [specimen, wavelengths] of Object.entries(printed)) {
  const specimenRows = measured.filter(row => row.specimen_id === specimen);
  assert.deepEqual(specimenRows.map(row => row.values.wavelength_nm.value), wavelengths);
  assert.ok(specimenRows.every(row => row.values.wavelength_nm.basis === 'measured'));
  assert.ok(specimenRows.every(row => row.values.measured_focal_um.value === null && row.values.fwhm_um === undefined));
 }
 const m1a = rows.find(row => row.id === 'shrestha2018_m1a').values;
 assert.equal(m1a.lambda_max_nm.value, 1650);
 const m1b = measured.filter(row => row.specimen_id === 'm1b' && row.values.psf_protocol.xy_profile_directions.length);
 assert.deepEqual(m1b.map(row => row.values.wavelength_nm.value), [1200, 1300, 1400, 1500, 1600]);
 assert.ok(m1b.every(row => row.values.psf_protocol.target_evaluation_plane_um === 200));
 const m2 = rows.find(row => row.id === 'shrestha2018_m2').values;
 const m3 = rows.find(row => row.id === 'shrestha2018_m3').values;
 assert.deepEqual([m2.na.value, m2.na.table_s1_na, m2.na.figure_caption_na], [null, .13, .12]);
 assert.deepEqual([m3.na.value, m3.na.table_s1_na, m3.na.figure_caption_na], [null, .88, .85]);
 assert.equal(m3.efficiency_at_lambda_pct.value, null);
 assert.match(m3.efficiency_at_lambda_pct.note, /大于测量装置/);
 assert.equal(axisPoints(rows, 'wavelength_nm', 'design_focal_um').length, 33);
 assert.equal(axisPoints(rows, 'wavelength_nm', 'measured_focal_um').length, 0);
 assert.equal(axisPoints(rows, 'wavelength_nm', 'efficiency_at_lambda_pct').length, 0);
 assert.equal(filteredRows(domain, { visible:true, models:null }).filter(row => row.study_id === 'shrestha2018').length, 0);
});

test("Wang ANN spectral mean keeps the author's range and unknown measurement list", () => {
 const rows=lens.rows.filter(r=>r.study_id==='wang2022ann');
 assert.equal(rows.length,9);
 assert.equal(new Set(rows.map(r=>r.specimen_id)).size,1);
 const summary=rows.find(r=>r.id.endsWith('_summary')).values;
 assert.deepEqual([summary.diameter_um.value,summary.na.value,summary.measured_focal_band_mean_um.value,summary.efficiency_band_mean_pct.value],[20.8,.084,124,40]);
 assert.equal(summary.measured_focal_band_mean_um.sample_wavelengths_nm,null);
 assert.equal(summary.measured_focal_band_mean_um.spectral_sample_scope,'author_reported_range_only');
 assert.equal(summary.wavelength_nm.value,null);
 assert.equal(summary.measured_focal_um.value,null);
 assert.equal(summary.focus_variation_um.value,null);
 assert.equal(summary.efficiency_protocol.denominator,null);
 assert.equal(axisPoints(rows,'wavelength_nm','measured_focal_um').length,0);
 const selected={...d,domains:{metalens:{...lens,rows:structuredClone(rows)}}};
 assert.equal(validateDevices(selected),true);
 const chart = selected.domains.metalens.rows.find(row => row.id === 'wang2022ann_target_g5e1').values.test_pattern_frequency_lpmm;
 const supplier = chart.source;
 chart.source = 'wang_ann_fig5_2022';
 assert.throws(()=>validateDevices(selected),/study cell evidence/);
 chart.source = supplier;
 delete selected.domains.metalens.rows[0].values.measured_focal_band_mean_um.spectral_sample_scope;
 assert.throws(()=>validateDevices(selected),/spectral focal mean context/);
});

test('Shrestha separates ten measured virtual foci from the nine modeled doublet fields', () => {
 const study = 'shrestha2018';
 const domain = createWorkspace(load(), d).domains.find(a => a.id === 'metalens');
 const rows = domain.rows.filter(row => row.study_id === study);
 const specimens = key => rows.filter(row => row.specimen_id === key);
 const waves = group => group.flatMap(row => row.values.wavelength_nm?.value ?? []);
 const virtual = specimens('diverging'), doublet = specimens('doublet_model');
 assert.deepEqual(waves(virtual), [1390,1420,1450,1480,1510,1540,1570,1600,1630,1660]);
 assert.deepEqual(waves(doublet), [1200,1250,1300,1350,1400,1450,1500,1550,1600]);
 assert.ok(virtual.every(r => r.values.design_virtual_focal_distance_um.value === 50 && !r.values.design_focal_um));
 assert.equal(doublet[0].values.reported_effective_focal_um.value, 412);
 assert.ok(doublet.slice(1).every(r => !r.values.reported_effective_focal_um && r.values.wavelength_nm.basis === 'model'));
 assert.ok(doublet.every(r => r.values.inter_lens_spacing_um.value === 50));
 assert.equal(axisPoints(rows, 'wavelength_nm', 'measured_focal_um').length, 0);
 assert.equal(axisPoints(rows, 'wavelength_nm', 'fixed_psf_plane_um').length, 18);
 assert.equal(axisPoints(rows, 'wavelength_nm', 'axial_scan_step_um').length, 33);
 assert.equal(new Set(rows.map(r => r.paper)).size, 1);
 assert.equal(filteredRows(domain,{visible:true,models:null}).filter(r => r.study_id === study).length, 0);
 const reqs = JSON.parse(fs.readFileSync(new URL('../data/application_requirements.json', import.meta.url)));
 const readings = reqs.applications.flatMap(a => a.tasks.flatMap(t => t.metrics.flatMap(m => m.results))).filter(r => r.study_id === study);
 assert.equal(readings.length, 79);
 assert.deepEqual(new Set(readings.map(r => r.record_id)), new Set(rows.map(r => r.id)));
 assert.match(specimens('m2')[0].values.strehl.note, /1.4 μm/);
});

test('Tang two-color offsets compare the same model series and field, preserving the table sign', () => {
 const rows = lens.rows.filter(row => row.study_id === 'tang2020doublet');
 const active = rows.filter(row => !row.comparison_exclusion);
 assert.deepEqual(active.map(row => row.id), ['tang2020doublet_rgb', 'tang2020doublet_rgb_473', 'tang2020doublet_rgb_532', 'tang2020doublet_rgb_632p8']);
 const byId = new Map(rows.map(row => [row.id, row]));
 for (const [series, offsets] of [['n', [0, 0.33, 0.48]], ['s', [0, 0.01, 0.02]]]) {
  for (const [index, angle] of [0, 10, 20].entries()) {
   const row = byId.get('tang2020doublet_amd_' + series + '_' + angle + '_532');
   assert.equal(row.values.simulated_lateral_color_offset_um.value, offsets[index]);
   assert.equal(row.values.simulated_focusing_efficiency_pct !== undefined, series === 'n');
   assert.equal(row.values.measured_focal_um, undefined);
  }
 }
 const draft = structuredClone(d);
 const target = draft.domains.metalens.rows.find(row => row.id === 'tang2020doublet_amd_n_20_532');
 target.values.simulated_lateral_color_offset_um.reference_record = 'tang2020doublet_amd_s_20_473';
 assert.throws(() => validateDevices(draft), /simulated lateral color context/);
 target.values.simulated_lateral_color_offset_um.reference_record = 'tang2020doublet_amd_n_10_473';
 assert.throws(() => validateDevices(draft), /simulated lateral color context/);
});

test('Sawant keeps the simulated 2019 maximum and the 2021 measured endpoint bound with their own controls', () => {
  const hybrid = lens.rows.find(row => row.id === 'sawant2019hybrid_corrected');
  const maximum = hybrid.values.simulated_dispersion_compensation_max_pct;
  assert.deepEqual([maximum.value, maximum.approximate, maximum.basis, maximum.statistic],
    [94, true, 'model', 'reported_maximum']);
  const control = lens.rows.find(row => row.id === maximum.reference_record);
  assert.equal(control.study_id, hybrid.study_id);
  assert.ok(control.comparison_exclusion);
  assert.equal(hybrid.values.measured_focal_um?.value ?? null, null);

  const measured = lens.rows.find(row => row.id === 'sawant2021hybrid_lcam_summary');
  const ratio = measured.values.focus_variation_protocol;
  assert.deepEqual(ratio.sample_wavelengths_nm, [600, 800]);
  assert.deepEqual(ratio.bound, {operator: 'lte', value: 0.2, unit: '1'});
  assert.equal(ratio.calculation_origin, 'atlas');
  assert.equal(ratio.basis, 'derived_from_measurement');
  assert.equal(ratio.control_specimen_id, measured.values.chromatic.control_specimen_id);
});
